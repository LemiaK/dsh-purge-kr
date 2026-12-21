#!/usr/bin/env node
// Run on a clean extraction of an independently verified release (see sidecar-integrity.yml).
// The ASAR hash covers the archive only. Even valid module signatures cannot prove which
// release shipped those files. Review candidates against the original installer before pinning.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { parseArgs } from "node:util";
import { scanStaleUnpacked } from "../lib/extract-asar.js";
import { assertNoLinkedDescendants } from "../lib/path-boundary.js";

async function sha256File(file) {
  const hash = createHash("sha256");
  for await (const chunk of fs.createReadStream(file)) hash.update(chunk);
  return hash.digest("hex");
}

function checkWindowsSignature(file, signer) {
  const powershell = path.join(process.env.SystemRoot, "System32/WindowsPowerShell/v1.0/powershell.exe");
  // Do not load PowerShell 7 modules into Windows PowerShell 5.1.
  const command = String.raw`
    $ErrorActionPreference = 'Stop'
    $env:PSModulePath = "$PSHOME\Modules"
    $sig = Get-AuthenticodeSignature -LiteralPath $env:PURGE_SIGNATURE_FILE
    if ($sig.Status -ne 'Valid' -or $sig.SignerCertificate.GetNameInfo('SimpleName', $false) -cne $env:PURGE_SIGNATURE_SIGNER) { exit 1 }
  `;
  const result = spawnSync(powershell, ["-NoProfile", "-NonInteractive", "-Command", command], {
    env: { ...process.env, PURGE_SIGNATURE_FILE: file, PURGE_SIGNATURE_SIGNER: signer },
    windowsHide: true, stdio: "pipe",
  });
  if (result.status !== 0) throw new Error("Authenticode 검증에 실패했거나 게시자가 일치하지 않습니다");
}

function checkMacSignature(file, signer, deep = false) {
  execFileSync("/usr/bin/codesign", ["--verify", "--strict", ...(deep ? ["--deep"] : []), file], { stdio: "pipe" });
  const result = spawnSync("/usr/bin/codesign", ["-dv", "--verbose=4", file], { encoding: "utf8" });
  if (result.status !== 0 || !result.stderr.split(/\r?\n/).includes(`TeamIdentifier=${signer}`)) {
    throw new Error("TeamIdentifier 가 일치하지 않습니다");
  }
}

function checkBundle(asar, signer) {
  const root = path.dirname(path.dirname(asar));
  if (process.platform === "win32") {
    // The CI 7z extraction contains only resources. Check the shell too when present.
    const exe = ["DeepSeek Harness.exe", "DSH Desktop.exe"].map(name => path.join(root, name)).find(p => fs.existsSync(p));
    if (exe) checkWindowsSignature(exe, signer);
  } else if (process.platform === "darwin") {
    const app = path.dirname(root);
    if (!app.endsWith(".app") || path.join(app, "Contents/Resources/app.asar") !== asar) throw new Error("완전한 .app 번들이 필요합니다");
    checkMacSignature(app, signer, true);
  } else {
    throw new Error("현재 플랫폼은 --accept-signer 를 지원하지 않습니다");
  }
}

async function candidateDigest(file, signer) {
  if (!signer) return sha256File(file);
  if (!file.endsWith(".node")) throw new Error("네이티브 .node 모듈만 항목별로 서명 검증할 수 있습니다");
  // Give the Windows signature provider a recognized PE extension. Hash the very
  // same private copy that passed verification, never a second read of the source.
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "purge-signature-"));
  try {
    const copy = path.join(dir, process.platform === "win32" ? "module.dll" : "module.node");
    fs.copyFileSync(file, copy, fs.constants.COPYFILE_EXCL);
    if (process.platform === "win32") checkWindowsSignature(copy, signer);
    else checkMacSignature(copy, signer);
    return await sha256File(copy);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

async function main() {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    "source-sha256": { type: "string" }, "accept-signer": { type: "string" }, json: { type: "boolean" },
  } });
  const source = values["source-sha256"]?.toLowerCase();
  const signer = values["accept-signer"];
  if (positionals.length !== 1 || !source || !/^[0-9a-f]{64}$/.test(source)) {
    throw new Error("사용법: node scripts/gen-signed-sidecars.mjs <app.asar> --source-sha256 <검증된 ASAR 다이제스트> [--accept-signer <게시자 전체 이름 또는 Team ID>] [--json]");
  }
  if (!signer && (!values.json || signer !== undefined)) throw new Error("--accept-signer 가 없으면 --json 으로 서명 미확인 후보 다이제스트만 볼 수 있습니다");
  const asar = path.resolve(positionals[0]);
  if (!fs.lstatSync(asar).isFile() || await sha256File(asar) !== source) throw new Error("--source-sha256 이 아카이브와 일치하지 않습니다");
  if (signer) checkBundle(asar, signer);

  const { headerSha, stale } = scanStaleUnpacked(asar);
  const entries = Object.create(null);
  const root = `${asar}.unpacked`;
  for (const { rel, problem } of stale) {
    if (problem) throw new Error(`${rel} 의 다이제스트를 만들 수 없습니다: ${problem}`);
    const file = assertNoLinkedDescendants(root, path.join(root, rel));
    try {
      entries[rel] = await candidateDigest(file, signer);
    } catch (error) {
      throw new Error(`${rel} 을 읽거나 서명을 검증하지 못했습니다: ${error.message}`);
    }
  }

  const warning = "검토용입니다. 검증된 공식 설치 패키지로 각 후보 파일과 버전 귀속을 따로 확인하고, 그대로 등록하지 마세요.";
  if (values.json) {
    console.log(JSON.stringify({ candidateOnly: true, headerSha, asarSha: source, signer: signer ?? null, entries }, null, 2));
  } else if (stale.length) {
    console.log(`  // ${warning}`);
    console.log(`  ["${headerSha}", new Map(Object.entries({`);
    for (const [rel, digest] of Object.entries(entries)) console.log(`    ${JSON.stringify(rel)}: "${digest}",`);
    console.log("  }))],");
  }
  console.error(stale.length ? warning : "header 메타데이터와 다른 unpacked 항목이 없습니다.");
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

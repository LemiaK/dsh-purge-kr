// A running 1.7.33 host may have cached the unversioned module before the plugin update.
import { prepareWindowsUpgrade } from "./desktop-runtime.mjs?guard=280-1";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

// Missing/quarantined update components must stop the handoff before quit.
export function verifyUpdateHelpers(files) {
  for (const file of files) {
    try {
      const stat = fs.lstatSync(file);
      if (!stat.isFile() || !stat.size) throw Error("empty or non-regular file");
      fs.accessSync(file, fs.constants.R_OK);
    } catch (cause) {
      throw Error("공식 업데이트 구성 요소가 누락되었거나 읽을 수 없습니다(" + file + "). 인계를 중단했습니다. 플러그인 무결성과 보안 소프트웨어의 격리 기록을 확인해 주세요. 원본 오류: " + cause.message, {cause});
    }
  }
}

// Git and source ZIPs retain the marker. npm pack excludes it even when
// lifecycle scripts are disabled. A null digest alone cannot identify source.
export function installerWorker(dir, {handoff = false} = {}) {
  const manifest = path.join(dir, "official-installer.json");
  verifyUpdateHelpers([manifest]);
  const worker = path.join(dir, "official-installer.exe");
  let sha256, protocol;
  try {
    ({sha256, handoff:protocol} = JSON.parse(fs.readFileSync(manifest, "utf8")));
  } catch (cause) {
    throw Error("공식 업데이트 도우미 매니페스트를 읽지 못해 인계를 중지했습니다: " + manifest + ". " + cause.message, {cause});
  }
  if (sha256 === null) {
    if (fs.lstatSync(worker, {throwIfNoEntry:false})) {
      throw Error("공식 업데이트 도우미가 있지만 매니페스트에 SHA256이 없어 인계를 중지했습니다: " + manifest);
    }
    const marker = path.join(dir, "official-installer.source");
    if (!fs.lstatSync(marker, {throwIfNoEntry:false})?.isFile() ||
        fs.readFileSync(marker, "utf8").trim() !== "unbuilt-source") {
      throw Error("발행 패키지에 독립 업데이트 도우미 " + worker + " 와 유효한 SHA256 매니페스트가 없어 인계를 중지했습니다. 도우미가 포함된 완전한 발행 패키지를 설치해 주세요.");
    }
    if (handoff) return null; // Explicitly marked, unbuilt Git source only.
    const launcher = path.join(dir, "official-installer-launch.jsw");
    const script = path.join(dir, "official-installer.ps1");
    verifyUpdateHelpers([launcher, script]);
    return {
      command: path.join(process.env.SystemRoot, "System32", "wscript.exe"),
      args: ["//B", "//nologo", "//E:JScript", launcher],
      files: [launcher, script], env: {DSH_UPDATE_WORKER: script},
    };
  }
  if (typeof sha256 !== "string" || !/^[a-f0-9]{64}$/.test(sha256)) {
    throw Error("공식 업데이트 도우미 매니페스트의 SHA256이 유효하지 않아 인계를 중지했습니다: " + manifest);
  }
  verifyUpdateHelpers([worker]);
  if (createHash("sha256").update(fs.readFileSync(worker)).digest("hex") !== sha256) {
    throw Error("공식 업데이트 인계 도우미의 SHA256이 일치하지 않아 인계를 중지했습니다. 플러그인 무결성을 확인해 주세요. " + worker);
  }
  if (handoff && protocol !== 1) throw Error("패키지 교체 도우미와 플러그인 버전이 일치하지 않아 인계를 중단했습니다. 전체 발행 패키지를 다시 설치해 주세요.");
  return {command: worker, args: [], files: [worker, manifest], env: {}};
}

// The launcher can stop before the worker even creates its first record.
// Do not send users to a nonexistent log or infer the policy from exit code 1.
export function handoffError(reason, log, launcher, component) {
  verifyUpdateHelpers([launcher, component]);
  try {
    const info = fs.lstatSync(log);
    if (!info.isFile()) throw Error("일반 파일이 아닙니다");
    if (info.size) return new Error(reason + ". 인계 로그를 확인해 주세요: " + log);
  } catch (error) {
    if (error.code !== "ENOENT") return new Error(reason + ". 인계 로그를 읽을 수 없습니다: " + log + ". 원본 오류: " + error.message, {cause:error});
  }
  const policy = launcher.endsWith(".exe") ? "앱 제어 정책" : "스크립트 실행 정책";
  return new Error(reason + ". 인계 도우미가 아직 로그를 쓰지 않았고, DSH 종료도 확인되지 않았습니다. Windows " + policy + "과 보안 소프트웨어 기록을 확인하거나 같은 버전의 공식 서명 설치 관리자로 수동 업데이트해 주세요. 도우미 파일: " + launcher + ", " + component);
}

// All executable and release metadata come from the update that the host confirmed.
export async function handoffOfficialInstaller(owner, exe, home) {
  const download = owner.updater.downloadedUpdateHelper;
  const version = owner.candidate;
  const installer = owner.updater.installerPath;
  const sha512 = download?.fileInfo?.info?.sha512;
  if (!installer || !path.isAbsolute(installer) || download?.file !== installer ||
      !version || download.versionInfo?.version !== version || !/^[A-Za-z0-9+/]{86}==$/.test(sha512 ?? "")) {
    throw new Error("공식 업데이터에 확인된 설치 패키지, 버전 또는 SHA512가 없습니다. 업데이트를 다시 확인하고 다운로드해 주세요.");
  }
  // Validate the package before prepareWindowsUpgrade can detach runtime links.
  const useVendor = download.packageFile || download.downloadedFileInfo?.isAdminRightsRequired;
  const worker = useVendor ? null : installerWorker(fileURLToPath(new URL(".", import.meta.url)));
  const resources = path.join(path.dirname(exe), "resources");
  if (useVendor) {
    prepareWindowsUpgrade(resources);
    // The vendor updater owns split packages and elevation.
    owner.updater.quitAndInstall(true, false);
    return false;
  }
  // Both workers keep the installer open and check its hash and publisher
  // before waiting-for-exit. Pin the source now, but leave the CLI untouched
  // until that acknowledgement. Without .confirmed neither worker may install.
  const {windowsDesktopPaths} = await import("./windows-runtime-paths.mjs");
  const {exe:physicalExe, resources:physicalResources} = windowsDesktopPaths(resources,exe);
  const logDir = path.join(home, "logs", "official-installer");
  fs.mkdirSync(logDir, { recursive: true });
  const log = path.join(fs.mkdtempSync(path.join(logDir, "update-")), "result.jsonl");
  const child = spawn(worker.command, worker.args, {
    cwd: os.tmpdir(), windowsHide: true, detached: true, stdio: "ignore",
    env: { ...process.env, ...worker.env, DSH_UPDATE_EXE: physicalExe, DSH_UPDATE_FILE: installer,
      DSH_UPDATE_VERSION: version, DSH_UPDATE_HASH: sha512, DSH_UPDATE_LOG: log, DSH_UPDATE_PARENT: String(process.pid) },
  });
  let launchError;
  child.once("error", error => { launchError = error; });
  child.unref();
  const deadline = Date.now() + 120000;
  while (Date.now() < deadline) {
    if (launchError) throw handoffError(launchError.message, log, ...worker.files);
    if (fs.existsSync(log)) {
      const content = fs.readFileSync(log, "utf8");
      // Only complete records are published to the coordinator.
      const last = content.split(/\r?\n/).slice(0, -1).at(-1);
      if (last) {
        const state = JSON.parse(last);
        if (state.phase === "failed") throw new Error(state.detail + " (" + log + ")");
        if (state.phase === "waiting-for-exit" && child.exitCode === null && !child.signalCode) {
          if (state.expected !== version) throw Error("도우미가 확인한 대상 버전이 일치하지 않아 인계를 중지했습니다. 인계 로그를 확인해 주세요: " + log);
          const current = windowsDesktopPaths(resources,exe);
          if (path.relative(physicalExe,current.exe) || path.relative(physicalResources,current.resources))
            throw Error("설치기를 기다리는 동안 DSH 디렉터리가 바뀌어 업그레이드를 중지했습니다.");
          prepareWindowsUpgrade(physicalResources);
          fs.writeFileSync(log + ".confirmed", "", {flag: "wx"});
          return true;
        }
      }
    }
    if (child.exitCode !== null || child.signalCode) {
      throw handoffError(`공식 설치 관리자 인계 도우미가 조기 종료되었습니다(${child.exitCode ?? child.signalCode})`, log, ...worker.files);
    }
    await delay(150);
  }
  throw handoffError("공식 설치 관리자 인계 시간이 초과되었습니다", log, ...worker.files);
}

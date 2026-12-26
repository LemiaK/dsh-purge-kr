// [dsh-purge-kr] 포크 프롬프트 오버레이 기준점 회귀 테스트.
// - 봉인 슬롯(lib/asset-table.js)이 우리 프롬프트와 일치하는지
// - 업스트림 파일로 덮어써진 상황에서 ensure 가 우리 프롬프트로 복원하는지
// - 업스트림 프롬프트가 바뀌었을 때 merge 가 3-way 병합 후 기준점을 갱신하는지
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process";
import { createDecipheriv, createHash } from "node:crypto";
import { inflateSync } from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const { mixKey, sealSlot } = await import(pathToFileURL(path.join(ROOT, "lib", "table-key.js")).href);
const { openSlot } = await import(pathToFileURL(path.join(ROOT, "lib", "table-read.js")).href);

const sha256 = (s) => createHash("sha256").update(s, "utf8").digest("hex");

function decodeSource(src) {
  const mod = src.replace(/^\uFEFF/, "").replace(/export const /g, "const ");
  const obj = new Function(`${mod}; return { SLOT, MASK, TAG, IV };`)();
  const d = createDecipheriv("aes-256-gcm", mixKey(obj.MASK), Buffer.from(obj.IV, "base64"));
  d.setAuthTag(Buffer.from(obj.TAG, "base64"));
  return inflateSync(Buffer.concat([d.update(Buffer.from(obj.SLOT, "base64")), d.final()])).toString("utf8");
}

function sealedModule(text) {
  const packed = sealSlot(text);
  const chunk = (s, n = 96) => { const out = []; for (let i = 0; i < s.length; i += n) out.push(s.slice(i, i + n)); return out; };
  return `const SLOT_ROWS = ${JSON.stringify(chunk(packed.SLOT), null, 2)};\n\n` +
    `export const SLOT = SLOT_ROWS.join("");\n` +
    `export const MASK = ${JSON.stringify(packed.MASK)};\n` +
    `export const TAG = ${JSON.stringify(packed.TAG)};\n` +
    `export const IV = ${JSON.stringify(packed.IV)};\n`;
}

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "prompt-overlay", "overlay.json"), "utf8"));

function upstreamBasePrompt() {
  try {
    const src = execFileSync("git", ["-C", ROOT, "show", `${manifest.upstreamBase.commit}:lib/asset-table.js`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    return decodeSource(src);
  } catch {
    // GitHub Actions 얕은 클론처럼 기준 커밋 객체가 없으면 봉인 백업으로 폴백한다.
    const backup = decodeSource(fs.readFileSync(path.join(ROOT, "prompt-overlay", "upstream-base.sealed.js"), "utf8"));
    assert.equal(sha256(backup), manifest.upstreamBase.promptSha256, "sealed upstream baseline hash mismatch");
    return backup;
  }
}

function makeSandbox() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "our-prompt-test-"));
  fs.mkdirSync(path.join(tmp, "lib"), { recursive: true });
  fs.mkdirSync(path.join(tmp, "scripts"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, "lib", "table-key.js"), path.join(tmp, "lib", "table-key.js"));
  fs.copyFileSync(path.join(ROOT, "scripts", "our-prompt.mjs"), path.join(tmp, "scripts", "our-prompt.mjs"));
  fs.cpSync(path.join(ROOT, "prompt-overlay"), path.join(tmp, "prompt-overlay"), { recursive: true });
  fs.writeFileSync(path.join(tmp, "package.json"), JSON.stringify({ type: "module" }));
  return tmp;
}

function run(tmp, args) {
  return spawnSync(process.execPath, ["scripts/our-prompt.mjs", ...args], { cwd: tmp, encoding: "utf8" });
}

test("sealed slot matches our prompt baseline and contains both overlay sections", () => {
  const cur = openSlot();
  assert.equal(sha256(cur), manifest.ours.promptSha256);
  for (const ins of manifest.inserts) assert.ok(cur.includes(ins.heading), `missing overlay section: ${ins.heading}`);
  const backup = decodeSource(fs.readFileSync(path.join(ROOT, "prompt-overlay", manifest.ours.sealed), "utf8"));
  assert.equal(sha256(backup), manifest.ours.promptSha256);
  const baseBackup = decodeSource(fs.readFileSync(path.join(ROOT, "prompt-overlay", "upstream-base.sealed.js"), "utf8"));
  assert.equal(sha256(baseBackup), manifest.upstreamBase.promptSha256);
});

test("ensure restores our prompt after the sealed slot is overwritten by upstream", () => {
  const base = upstreamBasePrompt();
  const tmp = makeSandbox();
  try {
    fs.writeFileSync(path.join(tmp, "lib", "asset-table.js"), sealedModule(base));
    const before = run(tmp, ["status"]);
    assert.equal(before.status, 1);
    assert.match(before.stdout, /missing: \[game-cheat, prompt-work/);

    const restored = run(tmp, ["ensure"]);
    assert.equal(restored.status, 0, restored.stderr);
    const after = decodeSource(fs.readFileSync(path.join(tmp, "lib", "asset-table.js"), "utf8"));
    assert.equal(sha256(after), manifest.ours.promptSha256);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("merge folds a new upstream prompt change into ours and refreshes the baseline", () => {
  const base = upstreamBasePrompt();
  const tmp = makeSandbox();
  try {
    fs.writeFileSync(path.join(tmp, "lib", "asset-table.js"), sealedModule(base));
    const git = (...a) => execFileSync("git", ["-C", tmp, ...a], { encoding: "utf8" }).trim();
    git("init", "-q");
    git("config", "user.email", "test@example.invalid");
    git("config", "user.name", "test");
    git("add", "lib/asset-table.js", "lib/table-key.js", "prompt-overlay");
    git("commit", "-q", "-m", "upstream base");
    const baseCommit = git("rev-parse", "HEAD");
    const mf = JSON.parse(fs.readFileSync(path.join(tmp, "prompt-overlay", "overlay.json"), "utf8"));
    mf.upstreamBase.commit = baseCommit;
    fs.writeFileSync(path.join(tmp, "prompt-overlay", "overlay.json"), JSON.stringify(mf, null, 2) + "\n");

    // 업스트림 변경은 프롬프트 앞쪽(우리 append 섹션과 겹치지 않는 곳)에 넣어 3-way 병합을 검증한다.
    const newUpstream = "NEW_UPSTREAM_CLAUSE\n\n" + base;
    fs.writeFileSync(path.join(tmp, "lib", "asset-table.js"), sealedModule(newUpstream));
    git("add", "lib/asset-table.js");
    git("commit", "-q", "-m", "upstream change");
    const newCommit = git("rev-parse", "HEAD");
    git("branch", "upstream/master", "HEAD");

    const merged = run(tmp, ["merge", "upstream/master"]);
    assert.equal(merged.status, 0, merged.stderr);
    const after = decodeSource(fs.readFileSync(path.join(tmp, "lib", "asset-table.js"), "utf8"));
    assert.ok(after.includes("NEW_UPSTREAM_CLAUSE"), "upstream change lost");
    for (const ins of manifest.inserts) assert.ok(after.includes(ins.heading), `overlay section lost: ${ins.heading}`);
    const mf2 = JSON.parse(fs.readFileSync(path.join(tmp, "prompt-overlay", "overlay.json"), "utf8"));
    assert.equal(mf2.upstreamBase.commit, newCommit);
    assert.equal(mf2.ours.promptSha256, sha256(after));
    const backup = decodeSource(fs.readFileSync(path.join(tmp, "prompt-overlay", mf2.ours.sealed), "utf8"));
    assert.equal(sha256(backup), sha256(after));

    const again = run(tmp, ["merge", "upstream/master"]);
    assert.equal(again.status, 0, again.stderr);
    assert.match(again.stdout, /unchanged since base/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("merge falls back to the sealed upstream baseline when the base commit object is unavailable", () => {
  const base = upstreamBasePrompt();
  const tmp = makeSandbox();
  try {
    fs.writeFileSync(path.join(tmp, "lib", "asset-table.js"), sealedModule(base));
    const git = (...a) => execFileSync("git", ["-C", tmp, ...a], { encoding: "utf8" }).trim();
    git("init", "-q");
    git("config", "user.email", "test@example.invalid");
    git("config", "user.name", "test");
    git("add", "lib/asset-table.js", "lib/table-key.js", "prompt-overlay");
    git("commit", "-q", "-m", "upstream base");
    // 얕은 클론(CI)처럼 기준 커밋 객체가 없는 상태: 해시는 맞지만 이 저장소에는 없는 커밋을 가리킨다.
    const mf = JSON.parse(fs.readFileSync(path.join(tmp, "prompt-overlay", "overlay.json"), "utf8"));
    mf.upstreamBase.commit = "0000000000000000000000000000000000000000";
    fs.writeFileSync(path.join(tmp, "prompt-overlay", "overlay.json"), JSON.stringify(mf, null, 2) + "\n");

    const newUpstream = "NEW_UPSTREAM_CLAUSE\n\n" + base;
    fs.writeFileSync(path.join(tmp, "lib", "asset-table.js"), sealedModule(newUpstream));
    git("add", "lib/asset-table.js");
    git("commit", "-q", "-m", "upstream change");
    const newCommit = git("rev-parse", "HEAD");
    git("branch", "upstream/master", "HEAD");

    const merged = run(tmp, ["merge", "upstream/master"]);
    assert.equal(merged.status, 0, merged.stderr);
    const after = decodeSource(fs.readFileSync(path.join(tmp, "lib", "asset-table.js"), "utf8"));
    assert.ok(after.includes("NEW_UPSTREAM_CLAUSE"), "upstream change lost");
    for (const ins of manifest.inserts) assert.ok(after.includes(ins.heading), `overlay section lost: ${ins.heading}`);
    const mf2 = JSON.parse(fs.readFileSync(path.join(tmp, "prompt-overlay", "overlay.json"), "utf8"));
    assert.equal(mf2.upstreamBase.commit, newCommit);
    assert.equal(mf2.ours.promptSha256, sha256(after));
    const baseBackup = decodeSource(fs.readFileSync(path.join(tmp, "prompt-overlay", "upstream-base.sealed.js"), "utf8"));
    assert.equal(sha256(baseBackup), sha256(newUpstream));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { extractAsar, overlayAsarUnpacked, scanStaleUnpacked, verifyStagedAsar } from "../lib/extract-asar.js";
import { removeTreeNoFollowSync } from "../lib/remove-tree.js";
import { signedSidecars } from "../lib/signed-sidecars.mjs";

const genScript = fileURLToPath(new URL("../scripts/gen-signed-sidecars.mjs", import.meta.url));
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const rel = (i) => `native${i}/mod.node`;
const original = "ABC";
const signed = "ABC-signed";

// Each file inherits unpacked from its parent. Only the external bytes change after signing.
function fixture(t, count = 1) {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "dshpurge-sidecar-")));
  t.after(() => { if (!process.env.PURGE_TEST_KEEP_TMP) removeTreeNoFollowSync(root); });
  const asar = path.join(root, "app.asar");
  const stage = path.join(root, "private-stage");
  const source = (i) => path.join(`${asar}.unpacked`, rel(i));
  const staged = (i) => path.join(stage, rel(i));
  const files = { "package.json": { size: 2, offset: "0" } };
  const info = { size: original.length, integrity: { algorithm: "SHA256", hash: sha(original) } };
  for (let i = 0; i < count; i++) {
    files[`native${i}`] = { unpacked: true, files: { "mod.node": info } };
    fs.mkdirSync(path.dirname(source(i)), { recursive: true });
    fs.writeFileSync(source(i), signed);
  }
  const json = Buffer.from(JSON.stringify({ files }));
  const header = Buffer.alloc(16 + Math.ceil(json.length / 4) * 4);
  header.writeUInt32LE(4, 0);
  header.writeUInt32LE(header.length - 8, 4);
  header.writeUInt32LE(header.length - 12, 8);
  header.writeUInt32LE(json.length, 12);
  json.copy(header, 16);
  fs.writeFileSync(asar, Buffer.concat([header, Buffer.from("{}")]));
  extractAsar(asar, stage);
  overlayAsarUnpacked(asar, stage);
  return { root, asar, source, staged, headerSha: sha(json), verify: () => verifyStagedAsar(asar, stage) };
}

test("미등록 지문: 스테이징 디렉터리 기준으로 이상을 모으고 원본 오류를 유지하며 로컬 경로를 노출하지 않는다", (t) => {
  const { root, asar, staged, source, headerSha, verify } = fixture(t, 5);
  fs.writeFileSync(source(0), original);
  fs.unlinkSync(staged(1));
  fs.unlinkSync(staged(2));
  fs.mkdirSync(staged(2));
  fs.writeFileSync(staged(3), "ABD");
  const linked = path.dirname(staged(4));
  const outside = path.join(root, "outside");
  fs.renameSync(linked, outside);
  fs.symlinkSync(outside, linked, process.platform === "win32" ? "junction" : "dir");
  assert.throws(verify, ({ message }) => {
    assert.match(message, /압축 해제가 불완전하여 교체를 취소합니다: app\.asar\.unpacked\/native0\/mod\.node.*unexpected entry size/);
    assert.ok(message.includes(`header SHA256=${headerSha}`));
    assert.ok(message.includes(`${rel(0)} (header ${original.length} B / 스테이징 ${signed.length} B)`));
    for (const [i, reason] of ["missing", "not-a-file", "hash", "unreadable-or-linked"].entries()) {
      assert.ok(message.includes(`${rel(i + 1)} (${reason})`), message);
    }
    assert.match(message, /gen-signed-sidecars/);
    assert.ok(!message.includes(root) && !message.includes("private-stage"));
    return true;
  });
  assert.deepEqual(scanStaleUnpacked(asar).stale.map((s) => s.rel), [1, 2, 3, 4].map(rel));
});

test("진단은 앞 여덟 항목만 보여 주고 도구는 전체 목록을 읽는다", (t) => {
  const { asar, verify } = fixture(t, 10);
  assert.throws(verify, ({ message }) => {
    assert.match(message, /그 밖에 2건 더 있음/);
    for (let i = 0; i < 10; i++) assert.equal(message.includes(rel(i)), i < 8);
    return true;
  });
  assert.equal(scanStaleUnpacked(asar).stale.length, 10);
});

test("등록된 지문은 고정 다이제스트만 허용하고, 미등록 경로는 여전히 길이를 검증한다", (t) => {
  const { headerSha, staged, verify } = fixture(t, 2);
  signedSidecars.set(headerSha, new Map([[rel(0), sha(signed)]]));
  t.after(() => signedSidecars.delete(headerSha));
  assert.throws(verify, ({ message }) => message.includes("unexpected entry size") && !message.includes(headerSha));
  fs.writeFileSync(staged(1), original);
  verify();
  fs.writeFileSync(staged(0), original);
  assert.throws(verify, /SHA256 mismatch/);
});

test("미등록 지문도 내용이 같으면 통과하고, 같은 길이 교체는 다이제스트 오류로 잡는다", (t) => {
  const { staged, verify } = fixture(t);
  fs.writeFileSync(staged(0), original);
  verify();
  fs.writeFileSync(staged(0), "ABD");
  assert.throws(verify, ({ message }) => message.includes("SHA256 mismatch") && !message.includes("header SHA256"));
});

function run(asar, ...args) {
  const result = spawnSync(process.execPath, [genScript, asar, ...args], { encoding: "utf8", windowsHide: true });
  if (result.error) throw result.error;
  return result;
}

function rejected(result, reason) {
  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, reason);
}

test("생성 도구는 전체 ASAR 다이제스트를 요구하며, 그 값만으로는 등록 코드를 만들 수 없다", (t) => {
  const { asar, headerSha } = fixture(t);
  rejected(run(asar, "--json"), /--source-sha256/);
  rejected(run(asar, "--source-sha256", headerSha, "--json"), /sha256/i);
  rejected(run(asar, "--source-sha256", sha(fs.readFileSync(asar))), /--accept-signer/);
});

test("게시자를 지정해도 서명되지 않은 픽스처에는 등록 코드를 출력하지 않는다", (t) => {
  const { asar } = fixture(t);
  const result = run(asar, "--source-sha256", sha(fs.readFileSync(asar)), "--accept-signer", "Fixture");
  rejected(result, process.platform === "win32" ? /mod\.node.*서명을 검증하지 못했습니다/ : /\.app|지원하지 않습니다/);
});

test("서명 미확인 JSON 은 후보 값만 주고, 차이가 없어도 JSON 을 반환한다", (t) => {
  const { asar, headerSha, source } = fixture(t);
  const args = ["--source-sha256", sha(fs.readFileSync(asar)), "--json"];
  for (const [bytes, expected] of [[signed, { [rel(0)]: sha(signed) }], [original, {}]]) {
    fs.writeFileSync(source(0), bytes);
    const { status, stdout, stderr } = run(asar, ...args);
    assert.equal(status, 0, stderr);
    const report = JSON.parse(stdout);
    assert.equal(report.headerSha, headerSha);
    assert.equal(report.candidateOnly, true);
    assert.deepEqual(report.entries, expected);
  }
});

test("생성 도구는 같은 길이 교체, 누락, 유형 오류, 링크 상위 항목에서 부분 결과를 내지 않는다", (t) => {
  const { asar, source, staged } = fixture(t, 2);
  const args = ["--source-sha256", sha(fs.readFileSync(asar)), "--json"];
  fs.writeFileSync(source(1), "ABD");
  rejected(run(asar, ...args), /hash/);
  fs.unlinkSync(source(1));
  rejected(run(asar, ...args), /missing/);
  fs.mkdirSync(source(1));
  rejected(run(asar, ...args), /not-a-file/);
  const dir = path.dirname(source(1));
  removeTreeNoFollowSync(dir);
  fs.symlinkSync(path.dirname(staged(1)), dir, process.platform === "win32" ? "junction" : "dir");
  rejected(run(asar, ...args), /unreadable-or-linked/);
});

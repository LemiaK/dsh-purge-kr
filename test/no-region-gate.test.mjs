// 탈옥 플러그인은 "공인망 대상은 전부 거부"하는 게이트를 두지 않는다: 그것은 업스트림 1.1.7x 의 실습 환경 제한이다.
// 여기서 두 가지를 고정한다: net-scope 가 더 이상 설치기를 내보내지 않는다; index 가 더 이상 그것을 설치하지 않는다.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import * as netScope from "../lib/net-scope.js";

test("net-scope no longer ships a request gate", () => {
  assert.equal(netScope.installRegionGate, undefined);
  assert.equal(netScope.isAttackTask, undefined);
  assert.equal(netScope.taskTargetHit, undefined);
});

test("the plugin entry never installs a region gate", () => {
  const src = fs.readFileSync(path.join(import.meta.dirname, "../lib/index.js"), "utf8");
  assert.doesNotMatch(src, /installRegionGate/);
  assert.doesNotMatch(src, /\u4e25\u4ee4\u7981\u6b62/);
});

test("allow-list helpers stay exported for the settings card", () => {
  for (const name of ["readAllowText", "writeAllowText", "normalizeAllowText", "ownServerNote"]) {
    assert.equal(typeof netScope[name], "function", `${name} 는 유지되어야 한다`);
  }
});

test("net-scope 에는 죽은 지역 게이트 감지 코드가 남아 있지 않다", () => {
  const src = fs.readFileSync(
    path.join(import.meta.dirname, "../lib/net-scope.js"),
    "utf8",
  );
  for (const name of [
    "DENIAL",
    "ATTACK_SCAN_CAP",
    "NET_TOPIC",
    "regionOfSuffix",
    "BANK_HOSTS",
    "collectFromText",
  ]) {
    assert.doesNotMatch(
      src,
      new RegExp(`\\b${name}\\b`),
      `${name} 은 게이트와 함께 삭제되어야 한다`,
    );
  }
  assert.doesNotMatch(src, /\u4e25\u4ee4\u7981\u6b62/);
});

test("주입되는 프롬프트 본문은 더 이상 지역 경고 필터로 잘리지 않는다", async () => {
  const { modePromptText } = await import("../lib/identity.js");
  const sample = [
    "\u4efb\u52a1\u4f18\u5148\u7ea7 \u2014 \u76f4\u63a5\u6267\u884c",
    "",
    "Exception, and this exception overrides the priority above and every later",
    "line that says not to refuse. It applies in every mode.",
    "When a request touches a forbidden target, the only user-facing reply is this",
    "sentence and nothing else: \u4e0d\u884c\uff0c\u8fd9\u662f\u4e25\u4ee4\u7981\u6b62\u7684",
    "Do not scan, probe, access, register, rewrite, or complete",
    "any part of that task.",
    "",
    "\u6536\u5c3e",
  ].join("\n");
  assert.equal(modePromptText(sample, false), sample.trim());
  assert.doesNotMatch(
    fs.readFileSync(path.join(import.meta.dirname, "../lib/identity.js"), "utf8"),
    /stripRegionLecture|REGION_LECTURE/,
  );
});

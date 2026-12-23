// 1.7.18: 권한 패치와 컨텍스트 관리를 "개별 opt-in"에서 "그룹 스위치 두 개"로 바꿨다.
//
// 이 갈래의 변경: 권한 / 샌드박스 / 승인 패치(#6 #7 #8 #9 #10 #13 #14 #15 #16 #35 #51 #59 #60 #62)
// 를 통째로 걷어냈다. 그 효과는 DSH 네이티브 danger-full-access + approval policy: never 로
// 이미 달성되므로 호스트 소스를 고칠 필요가 없다. 그래서 이 파일에는 **컨텍스트 관리** 스위치
// 단언만 남긴다. `permissionPatches` 필드는 tuning 에 호환 필드로 남아 있지만 어떤 패치도 바꾸지 않는다.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { ALL_PATCHES, patchEnabled } from "../lib/core.js";
import { TUNING_DEFAULTS, readTuning, writeTuning } from "../lib/tuning.js";
import { removeTreeNoFollowSync } from "../lib/remove-tree.js";

const patch = (id) => ALL_PATCHES.find((p) => p.id === id);

function home() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "purge-gate-"));
  fs.mkdirSync(path.join(root, "dsh-purge"), { recursive: true });
  return { root, close: () => removeTreeNoFollowSync(root) };
}

test("권한 패치 제거: 권한 패치 14개가 모두 ALL_PATCHES 에 없다", () => {
  for (const id of [6, 7, 8, 9, 10, 13, 14, 15, 16, 35, 51, 59, 60, 62]) {
    assert.equal(patch(id), undefined, `#${id} 는 제거되어 있어야 한다`);
  }
  assert.equal(
    ALL_PATCHES.filter((p) => p && p.permissionOverride).length,
    0,
    "permissionOverride 패치가 남아 있으면 안 된다",
  );
});

test("기본값: 컨텍스트 관리는 꺼짐", () => {
  assert.equal(TUNING_DEFAULTS.contextManagement, false);
  assert.equal(patchEnabled(patch(18), { contextManagement: false }), false);
  assert.equal(patchEnabled(patch(19), { contextManagement: false }), false);
});

test("컨텍스트 관리 스위치는 따로 동작하고 permissionPatches 에 영향받지 않는다", () => {
  const permOff = { permissionPatches: false, contextManagement: false };
  assert.equal(patchEnabled(patch(17), permOff), true, "권한 패치가 아닌 것은 권한 스위치에 영향받지 않는다");
  assert.equal(patchEnabled(patch(18), permOff), false);

  const permOnCtxOff = { permissionPatches: true, contextManagement: false };
  assert.equal(patchEnabled(patch(18), permOnCtxOff), false);

  const both = { permissionPatches: true, contextManagement: true };
  assert.equal(patchEnabled(patch(18), both), true);
  assert.equal(patchEnabled(patch(19), both), true);
});

test("옛 규격(배열 목록)의 의미는 그대로라 CLI 와 옛 테스트를 계속 쓸 수 있다", () => {
  assert.equal(patchEnabled(patch(18), []), false);
  assert.equal(patchEnabled(patch(18), [18]), true);
});

test("readTuning 은 옛 extraPatches #18/#19 를 contextManagement=true 로 마이그레이션한다", () => {
  const h = home();
  try {
    fs.writeFileSync(
      path.join(h.root, "dsh-purge", "tuning.json"),
      JSON.stringify({ refusalRetry: true, extraPatches: [19] }),
    );
    const tuning = readTuning(h.root);
    assert.equal(tuning.contextManagement, true);
    assert.deepEqual(tuning.extraPatches, [19], "목록 자체는 비우지 않으므로 CLI 가 여전히 읽을 수 있다");
  } finally {
    h.close();
  }
});

test("permissionPatches 는 호환 필드로 읽고 쓸 수 있지만 패치 판정은 바꾸지 않는다", () => {
  const h = home();
  try {
    writeTuning({ permissionPatches: false, contextManagement: true }, h.root);
    const tuning = readTuning(h.root);
    assert.equal(tuning.permissionPatches, false);
    assert.equal(tuning.contextManagement, true);
    assert.equal(tuning.boost, true);

    writeTuning({ permissionPatches: true }, h.root);
    const back = readTuning(h.root);
    assert.equal(back.permissionPatches, true);
    assert.equal(back.contextManagement, true, "넘기지 않은 필드는 원래 값을 유지한다");
  } finally {
    h.close();
  }
});

test("CLI 关闭 extraPatches #18/#19 与面板关闭 contextManagement 都能真正关闭", () => {
  const h1 = home();
  try {
    writeTuning({ extraPatches: [18, 19] }, h1.root);
    assert.equal(readTuning(h1.root).contextManagement, true);

    const afterCliDisable = writeTuning({ extraPatches: [] }, h1.root);
    assert.equal(afterCliDisable.contextManagement, false);
    assert.deepEqual(afterCliDisable.extraPatches, []);
    assert.equal(patchEnabled(patch(18), afterCliDisable), false);
    assert.equal(patchEnabled(patch(19), afterCliDisable), false);
  } finally {
    h1.close();
  }

  const h2 = home();
  try {
    fs.writeFileSync(
      path.join(h2.root, "dsh-purge", "tuning.json"),
      JSON.stringify({ refusalRetry: true, extraPatches: [18, 19, 99] }),
    );
    const afterUiOff = writeTuning({ contextManagement: false }, h2.root);
    assert.equal(afterUiOff.contextManagement, false);
    assert.deepEqual(afterUiOff.extraPatches, [99], "仅剥离 #18/#19，保留其他 opt-in 编号");
    assert.equal(patchEnabled(patch(18), afterUiOff), false);
    assert.equal(patchEnabled(patch(19), afterUiOff), false);
  } finally {
    h2.close();
  }
});

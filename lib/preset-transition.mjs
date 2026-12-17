// A profile edit reloads the plugin. Host files must be verified before the
// editor commits. The editor has its own rollback on a rejected hot reload.
import { atomicWriteSync } from "./atomic-files.js";
import { manualApplyProfileError } from "./manual-apply-profile.js";
import { resolveInstance } from "./instance.js";
import { shellStatus } from "./preset-files.mjs";
import { scopePatch } from "./preset-scope.mjs";
import { writeInjectConfig } from "./inject-config.js?scope=1";
import * as core from "./core.js";

// Survives a panel refresh or Cordis reload, never a process restart.
const pending = Symbol.for("dsh-purge.preset-pending-restart.v1");
function restartSet() {
  return (globalThis[pending] ??= new Set());
}
export function presetRestartRequired(host) {
  return !!host && !!globalThis[pending]?.has(host);
}

export async function commitPresetRestore(plan, save, write = atomicWriteSync) {
  if (plan.errors.length)
    throw Error(
      "사전 점검에 실패해 기록하지 않았습니다. " +
        plan.errors.map(([file, error]) => file + " · " + error).join("\n"),
    );
  for (const row of plan.writes) row.check();
  const completed = [];
  try {
    for (const row of plan.writes) {
      write(row.target, row.baseline, undefined, {
        mode: row.mode,
        beforeRename: () => row.check(),
      });
      completed.push(row);
    }
    for (const row of completed) row.check(row.baseline);
    const result = await save();
    if (!result?.ok) throw Error(result?.error || "DSH에서 프리셋 범위 저장이 확인되지 않았습니다.");
    return result;
  } catch (error) {
    const failed = [];
    for (const row of completed.reverse()) {
      try {
        write(row.target, row.current, undefined, {
          beforeRename: () => row.check(row.baseline),
        });
        row.check();
      } catch (cause) {
        failed.push(row.file + " · " + cause.message);
      }
    }
    if (failed.length)
      throw Error(
        error.message + ". 파일 되돌리기가 완전히 이루어지지 않아 백업을 보존했습니다.\n" + failed.join("\n"),
        { cause: error },
      );
    throw error;
  }
}

export async function savePresetSelection(ctx, cfg, body, presets) {
  // Validate against the displayed roster before doing any work. The editor
  // compares again under its lock, including concurrent changes from another UI.
  const scope = scopePatch(cfg, body, presets);
  const save = () => writeInjectConfig(ctx, body, presets);
  if (scope.presetMode !== "allowlist") return save();
  if (body.applyScope !== true)
    throw Error("새로고침해 새 버전의 프리셋 페이지를 불러온 뒤 '저장 및 적용'을 확인해 주세요.");
  const target = resolveInstance();
  if (!target.resolved)
    throw Error(target.reason || core.missingAiBaseMessage());
  const state = await core.gatherState({
    aiBase: target.host,
    surface: target.surface,
  });
  const guard = manualApplyProfileError(state);
  if (guard) throw Error(guard);
  if (!state.ai_base || state.ai_base !== target.host)
    throw Error("호스트 경로가 변경되었습니다. 새로고침한 뒤 다시 시도해 주세요.");
  if (typeof core.planPresetRestore !== "function")
    throw Error("호스트에서 아직 이전 버전 플러그인이 실행 중입니다. DSH를 완전히 종료하고 다시 열어 주세요.");
  const plan = await core.planPresetRestore(state);
  const result = await commitPresetRestore(plan, save);
  if (plan.writes.length) restartSet().add(target.host);
  return {
    ...result,
    transition: {
      restored: plan.writes.length,
      shell: shellStatus(state),
      restart_required: presetRestartRequired(target.host),
      surface: target.surface,
    },
  };
}

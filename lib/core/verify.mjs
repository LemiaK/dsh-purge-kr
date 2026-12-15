// [dsh-purge] 패치 상태 판정 묶음: 이 패치가 이 파일에서 완료로 볼 수 있는지 판단한다; core.js 에서 그대로 옮겨 왔고 export 만 보강했다.
import { patchStateCategory, summarizePatchRows } from "../patch-state.mjs";
import { ALL_PATCHES } from "../patches/index.mjs";
import { adapterFor, detectSurface } from "../surface.js";
import { nativeSteeringRestored } from "../steering.js";
import { asLf, isYamlPath, collapseDuplicateLegacyApplyPath, rewriteStaleLegacyApplyCall, modernSettingsApi, modernSettingsPatch, patchApplied, cloneRegExp, isLayoutSoftPatch, patchReplacements, isBareIdentityNeedle, yamlJsCommentsToHash } from "./shared.mjs";

/** expect 를 선언한 교체가 이미 완료된 파일인지: 원문은 0회이고 산출물만 기대 횟수만큼 남아 있어야 한다. */
function expectAlreadyReplaced(out, written, expect) {
  if (!written) return false;
  return out.split(written).length - 1 === expect;
}

export function applyReplacementsToText(text, patch, fp = "") {
  let source = text;
  let preChanged = false;
  if (patch?.id === 42 && modernSettingsApi(asLf(source))) return modernSettingsPatch(source, patch);
  if (patch?.id === 42) {
    const collapsed = collapseDuplicateLegacyApplyPath(source);
    if (collapsed !== source) {
      source = collapsed;
      preChanged = true;
    }
    const rewritten = rewriteStaleLegacyApplyCall(source);
    if (rewritten !== source) {
      source = rewritten;
      preChanged = true;
    }
  }
  // 삽입형 패치는 앵커가 남아 있고, 표식이 이미 있으면 replaceAll 을 다시 하지 않는다.
  if (patch.skipIfMarked && patchApplied(source, patch)) {
    return { text: source, changed: preChanged };
  }
  const crlf = typeof source === "string" && source.includes("\r\n");
  const yaml = isYamlPath(fp);
  let out = asLf(source);
  let changed = false;
  for (const rep of patchReplacements(patch)) {
    const { pattern, replace } = rep;
    if (!pattern || typeof replace !== "string") continue;
    // YAML 블록 스칼라의 줄 앞에는 들여쓰기가 있다; 들여쓰기 없는 identity+\n\n 는 6칸을 남기고 다음 구간과 합쳐져 12칸이 된다.
    if (yaml && isBareIdentityNeedle(pattern)) continue;
    const written = yaml ? yamlJsCommentsToHash(asLf(replace)) : asLf(replace);
    // 정규식 pattern: 자기 매칭형 교체에 쓴다(산출물이 원 pattern 을 포함, 예: timeoutMs 에 0 추가).
    if (pattern instanceof RegExp) {
      // 적중 수 계약은 정규식에도 똑같이 적용된다: 공식이 같은 코드를 복제하면 정규식이 두 곳을 함께 바꿔 버린다.
      if (typeof rep.expect === "number") {
        const hits = (out.match(cloneRegExp(pattern, true)) || []).length;
        if (hits !== rep.expect) {
          return { text: source, changed: preChanged, hitMismatch: { patch_id: patch?.id, expected: rep.expect, actual: hits, file: fp } };
        }
      }
      const re = cloneRegExp(pattern, true);
      re.lastIndex = 0;
      if (!re.test(out)) continue;
      re.lastIndex = 0;
      // 문자열 형태로 호출한다: $1..$9 확장 의미를 유지하기 위해서다(콜백 형태는 "$1" 을 리터럴로 파일에 쓴다).
      const next = out.replace(re, written);
      if (next === out) continue;
      out = next;
      changed = true;
      continue;
    }
    const needle = asLf(pattern);
    // 적중 수 계약: expect 를 선언하면 적중 수가 정확히 일치해야만 쓸 수 있다; 0 회도 불일치로 본다.
    // 이것은 동시에 "업스트림이 또 바뀌었다"를 알려 주는 프로브다 — 한 곳이 늘거나 줄면 즉시 드러나고, 무관한 두 번째 곳을 함께 바꾸지 않는다.
    if (typeof rep.expect === "number") {
      const hits = needle ? out.split(needle).length - 1 : 0;
      if (hits !== rep.expect) {
        // 재적용: 산출물이 기대 횟수만큼 그 자리에 있으면 원문 0회는 드리프트가 아니라 이미 끝난 교체다.
        // 원문과 산출물이 섞여 있거나 산출물마저 없으면 아래에서 진짜 불일치로 돌려준다.
        if (hits === 0 && expectAlreadyReplaced(out, written, rep.expect)) continue;
        return { text: source, changed: preChanged, hitMismatch: { patch_id: patch?.id, expected: rep.expect, actual: hits, file: fp } };
      }
    }
    if (!out.includes(needle)) continue;
    const next = out.split(needle).join(written);
    if (next === out) continue;
    out = next;
    changed = true;
  }
  // A stale reanchor override changes only the pattern. Its older #74
  // replacement would remove the IDs needed by dsh-go's inbox.settle().
  if (patch?.id === 74 && changed) {
    const ids = "const claimedIds = claimed.map((message) => message.id);";
    const expected = source.split(ids).length - 1;
    const actual = out.split(ids).length - 1;
    if (actual !== expected) {
      return { text: source, changed: false, hitMismatch: { patch_id: 74, expected, actual, file: fp, reason: "claimedIds" } };
    }
  }
  // Do not partially migrate an unrecognized steering implementation.
  if (patch?.id === 90 && changed && !nativeSteeringRestored(out)) {
    // 조용히 버리면 패널은 계속 pending 만 보여 주고 "앵커가 일부만 적중했다"를 알 수 없다.
    console.warn(
      `[dsh-purge] #90 steering 마이그레이션 포기: ${fp || "알 수 없는 파일"} 이 일부만 적중해 재작성하지 않고 원문을 그대로 둡니다`,
    );
    return { text, changed: false };
  }
  // Preserve the existing host backup on repeated apply: otherwise the generic
  // upgrade detector treats a fully restored file as new vendor code.
  if (patch?.id === 90 && changed && !out.includes("// [dsh-purge] native steering restored (#90)")) {
    out = "// [dsh-purge] native steering restored (#90)\n" + out;
  }
  if (crlf) out = out.replace(/\n/g, "\r\n");
  return { text: out, changed: changed || preChanged };
}

export function rollupPatchStatus({ applied, already, missing, notFound, lastError, keyCount, layoutSoft, strictFiles, requireAllTargets }) {
  if (strictFiles && lastError) return lastError;
  if (strictFiles && notFound > 0) return "pattern_not_found";
  if (requireAllTargets && missing > 0 && missing < keyCount) return "partial";
  if (applied > 0) return "applied";
  if (already > 0 && (notFound === 0 || layoutSoft)) return "already";
  if (missing === keyCount) return "missing_file";
  if (lastError) return lastError;
  // 파일은 있지만 이 원문은 없다: 목록에서 원래 건너뛰는 항목이므로 전체 적용을 실패로 만들면 안 된다.
  if (notFound === 0) return "skipped";
  return "pattern_not_found";
}

export const ALWAYS_SOFT_STATUSES = new Set(["applied", "already", "missing_file", "skipped", "na", "off", "disabled"]);

export function patchAppliesHere(patch, surface = detectSurface(), family) {
  if ((family === "next" || family === "community-cli") && patch?.officialShellOnly) return false;
  const want = patch?.surfaces;
  if (!Array.isArray(want) || want.length === 0) return true;
  const adapter = adapterFor(surface);
  return want.includes(adapter) || want.includes(surface);
}

export function isPatchResultSoftOk(row, patch = null) {
  if (!row) return false;
  if (ALWAYS_SOFT_STATUSES.has(row.status)) return true;
  const p = patch || ALL_PATCHES.find((x) => x.id === row.patch_id || x.id === row.id);
  if (p?.id === 76 && row.status === "not_needed") return true;
  if (p?.strictFiles && row.status === "pattern_not_found") return false;
  if (p?.optional && row.status === "pattern_not_found") return true;
  if (isLayoutSoftPatch(p) && row.status === "pattern_not_found") return true;
  return false;
}

export function summarizeApplyReport(report, patches = ALL_PATCHES) {
  const byId = new Map(patches.map((p) => [p.id, p]));
  const failed = [];
  const soft = [];
  for (const row of report) {
    const patch = byId.get(row.patch_id) || byId.get(row.id);
    if (isPatchResultSoftOk(row, patch)) soft.push(row);
    else failed.push(row);
  }
  return {
    failed,
    soft,
    applied: report.filter((r) => r.status === "applied").length,
    already: report.filter((r) => r.status === "already").length,
  };
}

export const DISPLAY_GROUP_BY_ID = new Map();

export function rollupDisplayStatus(statuses) {
  const list = (statuses || []).map(status => status || "unknown");
  if (!list.length) return "unknown";
  if (list.every(status => status === list[0])) return list[0];
  for (const state of ["unreadable", "unknown", "unlocated", "partial", "missing_file", "unmatched", "drifted"])
    if (list.includes(state)) return state;
  if (list.includes("pending")) return "pending";
  // Unknown future states and unsupported skips must remain visible.
  const unresolved = list.find(status => patchStateCategory(null, status) === "broken");
  if (unresolved) return unresolved;
  if (list.some(status => status === "applied" || status === "already")) return "applied";
  return "na";
}

export function groupPatchesForDisplay(patches = ALL_PATCHES, patch_status = {}, surface) {
  const buckets = new Map();
  for (const p of patches) {
    if (!patchAppliesHere(p, surface)) continue;
    const st = patch_status[p.id] || "unknown";
    if (st === "na") continue;
    const key = DISPLAY_GROUP_BY_ID.get(p.id) || `solo:${p.id}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { lead: p, ids: [], statuses: [], members: [] };
      buckets.set(key, bucket);
    }
    bucket.ids.push(p.id);
    bucket.statuses.push(st);
    bucket.members.push({ id:p.id, status:st, optional:!!p.optional, settleWhenAbsent:!!p.settleWhenAbsent });
    if (p.id < bucket.lead.id) bucket.lead = p;
  }
  return [...buckets.values()]
    .sort((a, b) => a.lead.id - b.lead.id)
    .map((bucket) => ({
      id: bucket.lead.id,
      ids: bucket.ids,
      layer: bucket.lead.layer || "",
      status: rollupDisplayStatus(bucket.statuses),
      optional: !!bucket.lead.optional,
      settleWhenAbsent: !!bucket.lead.settleWhenAbsent,
      ...(bucket.ids.length > 1 ? { members: bucket.members } : {}),
    }));
}

export function tallyDisplayPatches(rows) {
  const counts = summarizePatchRows((rows || []).flatMap(row => row.members || [row]));
  return {
    applied: counts.applied, pending: counts.pending,
    unmatched: counts.broken + counts.unknown,
    skipped: counts.skipped, total: counts.total, ready: counts.applied,
  };
}

export function patchStatusReady(status, patch = null) {
  const category = patchStateCategory(patch, status);
  return category === "applied" || category === "inactive";
}

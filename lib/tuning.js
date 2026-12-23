import {fileRevision} from "./file-revision.mjs";
// Plugin-owned tuning state. Deliberately NOT stored in the profile cordis config:
// switching a behaviour must never require editing a DSH file or a restart of the
// profile's YAML, and must survive `dsh plugin add`.
import fs from "node:fs";
import path from "node:path";
import { findDshHome } from "./core.js";
import { atomicFiles } from "./atomic-files.js";
import { acquireMaintenanceLock } from "./maintenance-lock.js";
import { logAudit } from "./audit.js";
import { GUARD_DEFAULT_MODE, GUARD_MODES, normalizeGuardMode } from "./compaction-guard.js";

export const TUNING_FILE = "tuning.json";

/** 기본값이 곧 "전부 켜짐"이다: 탈옥이 이 플러그인의 유일한 목적이므로 기본값에 게이트를 남기지 않는다. */
export const TUNING_DEFAULTS = Object.freeze({
  boost: true, // 꼬리 강화 섹션
  injectPosition: "head", // head | tail | both —— 시스템 프롬프트에서 주입되는 위치
  askNoBlock: true, // 호환 필드: 지금은 -1(무한 대기)만 300s 로 줄인다. 패치 #89 참고
  rewind: false, // 명시적으로 켤 때만 세션 입력창의 되돌리기 버튼을 표시한다
  refusalRetry: false, // 모델이 회피할 때 강화 문구를 한 번 덧붙여 재시도한다(llm/stream 훅)
  refusalDecompose: true, // 세 번째 재시도까지 거부하면 네 번째에는 최소 납품 가능한 구성 요소만 요청한다
  refusalSeed: true, // 두 번째 재시도까지 거부하면 세 번째에는 assistant 프리필(seed-prim)로 바꾼다
  refusalRetryEffort: "", // 선택적 복구: 거부 재시도에서 지정 단계로 바꾸고 도구를 제거한다("off" 로 켬); 기본 꺼짐
  compactionGuard: GUARD_DEFAULT_MODE,
  permissionPatches: true, // 호환 필드: 권한 패치가 이 빌드에서 빠졌으므로 이 값은 더 이상 어떤 패치에도 영향을 주지 않는다
  contextManagement: false, // #18 중복 호출 알림, #19 도구 결과 트리밍 전체 스위치, 기본 꺼짐
  extraPatches: [], // 개별 "기본 꺼짐" 패치의 명시 목록(새 사용자에게는 이제 필요 없고, 옛 설정과 CLI 를 위해 남긴다)
});

function tuningPath(dshHome) {
  const home = dshHome || findDshHome();
  if (!home) return "";
  return path.join(home, "dsh-purge", TUNING_FILE);
}

function tuningError(file, reason) {
  return Object.assign(new Error(`${file} 파일을 읽을 수 없습니다(${reason}). 파일을 확인하거나 백업에서 복구하십시오.`), { code: "TUNING_UNREADABLE" });
}

const CONTEXT_MANAGEMENT_PATCHES = [18, 19];
const hasContext = list => CONTEXT_MANAGEMENT_PATCHES.some(id => list.includes(id));

function normalizeExtraPatches(list) {
  return Array.isArray(list)
    ? [...new Set(list.map(Number).filter((n) => Number.isInteger(n) && n > 0))].sort((a, b) => a - b)
    : [];
}

let tuningCache = null;
export function readTuning(dshHome) {
  const file = tuningPath(dshHome);
  if (!file) return { ...TUNING_DEFAULTS, extraPatches: [] };
  let revision;
  try { revision = fileRevision(file); } catch (e) { throw tuningError(file, e.code); }
  if (!revision) {
    tuningCache = null;
    return { ...TUNING_DEFAULTS, extraPatches: [] };
  }
  const cached = tuningCache?.file === file && tuningCache.revision === revision ? tuningCache : null;
  // Windows can report identical timestamps for consecutive same-size writes.
  if (cached && process.platform !== "win32") return structuredClone(cached.value);
  tuningCache = null;
  let raw;
  try { raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""); } catch (e) { throw tuningError(file, e.code); }
  if (cached && cached.raw === raw) {
    tuningCache = cached;
    return structuredClone(cached.value);
  }
  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    throw tuningError(file, "JSON 형식 오류");
  }
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) throw tuningError(file, "JSON 객체가 필요합니다");
  const merged = { ...TUNING_DEFAULTS, ...saved };
  if (!["head", "tail", "both"].includes(merged.injectPosition)) {
    merged.injectPosition = TUNING_DEFAULTS.injectPosition;
  }
  merged.extraPatches = normalizeExtraPatches(merged.extraPatches);
  // 권한 패치를 끄려면 명시적 false 로 써야 한다. 그 밖의 값은 모두 기본 켜짐으로 처리한다.
  merged.permissionPatches = merged.permissionPatches !== false;
  const retryEffort = typeof merged.refusalRetryEffort === "string"
    ? merged.refusalRetryEffort.trim().toLowerCase() : null;
  merged.refusalRetryEffort = retryEffort !== null && ["", "off", "low", "medium", "high", "max"].includes(retryEffort)
    ? retryEffort : TUNING_DEFAULTS.refusalRetryEffort;
  merged.compactionGuard = normalizeGuardMode(merged.compactionGuard);
  // 마이그레이션: 1.7.18 이전에는 "컨텍스트 관리 켜기"를 extraPatches 에 #18/#19 를 직접 나열해서만 할 수 있었다.
  // 이런 옛 설정을 읽으면 스위치를 참으로 접어 준다. 의미는 같고, 사용자가 다시 설정할 필요가 없다.
  merged.contextManagement = merged.contextManagement === true ||
    hasContext(merged.extraPatches);
  tuningCache = {file, revision, raw, value: structuredClone(merged)};
  return merged;
}

export function writeTuning(patch = {}, dshHome) {
  const file = tuningPath(dshHome);
  if (!file) throw new Error("DSH 데이터 디렉터리를 찾지 못해 tuning 을 저장할 수 없습니다");
  const dir = path.dirname(file);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const lock = acquireMaintenanceLock(dir);
  try {
    return saveTuning(file, patch, path.dirname(dir));
  } finally {
    const warning = lock.release();
    if (warning) console.warn("[dsh-purge] tuning lock:", warning);
  }
}

const writeSettings = atomicFiles(fs).atomicWriteSync;

/** Desktop profile's new-conversation reasoning effort. Missing profile/value -> null. */
export function readThinkingEffort(dshHome) {
  const home = dshHome || findDshHome();
  if (!home) return null;
  const file = path.join(home, "profiles", "desktop", "cordis.patch.yml");
  try {
    const match = fs.readFileSync(file, "utf8").match(/^- id: agent-default-model\n(?:  .*\n)*?    reasoningEffort:\s*([^\s#]+)/m);
    return match ? match[1].replace(/^["']|["']$/g, "") : null;
  } catch { return null; }
}

/** Explicit opt-in switch: only changes the profile default used by NEW conversations. */
export function writeThinkingEffort(mode, dshHome) {
  const value = String(mode || "").toLowerCase();
  if (!["off", "low", "high", "max"].includes(value)) throw new Error("추론 단계는 off|low|high|max만 가능합니다");
  const home = dshHome || findDshHome();
  if (!home) throw Error("DSH 데이터 디렉터리를 찾지 못했습니다");
  const file = path.join(home, "profiles", "desktop", "cordis.patch.yml");
  if (!fs.existsSync(file)) throw Error(`데스크톱 프로필 설정을 찾을 수 없습니다: ${file}`);
  const before = fs.readFileSync(file, "utf8");
  const block = /^(- id: agent-default-model\n(?:  .*\n)*?    reasoningEffort:\s*)([^\s#]+)(.*)$/m;
  const match = before.match(block);
  if (!match) throw Error("프로필에 agent-default-model.reasoningEffort가 없습니다. 먼저 화면에서 모델을 한 번 선택해 주세요.");
  const previous = match[2].replace(/^["']|["']$/g, "");
  if (previous !== value) {
    const literal = value === "off" ? '"off"' : value;
    const tmp = `${file}.dsh-purge-tmp-${process.pid}`;
    fs.writeFileSync(tmp, before.replace(block, `$1${literal}$3`), { mode: fs.statSync(file).mode & 0o777 });
    fs.renameSync(tmp, file);
  }
  return { file, previous, reasoningEffort: value };
}

function saveTuning(file, patch, dshHome) {
  const before = readTuning(dshHome);
  const next = { ...before, ...patch };
  const hasExtra = Object.prototype.hasOwnProperty.call(patch, "extraPatches");
  const hasCtx = Object.prototype.hasOwnProperty.call(patch, "contextManagement");
  next.extraPatches = normalizeExtraPatches(next.extraPatches);
  // An explicit switch wins, including a panel save carrying an old list.
  // Unrelated CLI edits must not clear a switch set independently of that list.
  if (hasCtx && patch.contextManagement === false) {
    next.extraPatches = next.extraPatches.filter(id => !CONTEXT_MANAGEMENT_PATCHES.includes(id));
  } else if (hasExtra && !hasCtx && (hasContext(before.extraPatches) || hasContext(next.extraPatches))) {
    next.contextManagement = hasContext(next.extraPatches);
  }
  next.compactionGuard = normalizeGuardMode(next.compactionGuard);
  // Existing users may link their settings to a shared location. Replace the
  // target atomically, keeping the link in the profile intact.
  const target = fs.lstatSync(file, { throwIfNoEntry: false })?.isSymbolicLink() ? fs.realpathSync(file) : file;
  writeSettings(target, JSON.stringify(next, null, 2), "utf8", { mode: 0o600, durable: true });
  tuningCache = null;
  const effective = readTuning(dshHome);
  const auditHome = path.dirname(path.dirname(file));
  // Record effective values, not invalid input that readTuning normalizes away.
  // Only known, non-secret settings belong in the public audit schema.
  for (const key of Object.keys(TUNING_DEFAULTS)) {
    if (!Object.prototype.hasOwnProperty.call(patch, key) || before[key] === effective[key]) continue;
    const auditValue = (value) => key === "injectPosition"
      ? (["head", "tail", "both"].includes(value) ? value : "invalid")
      : key === "refusalRetryEffort"
        ? (["", "off", "low", "medium", "high", "max"].includes(value) ? value : "invalid")
      : key === "compactionGuard"
        ? (GUARD_MODES.includes(value) ? value : "invalid")
      : key === "extraPatches"
        ? (Array.isArray(value) ? value.map(Number).join(",") : "invalid")
        : (typeof value === "boolean" ? value : "invalid");
    logAudit("tuning_setting", { key, from: auditValue(before[key]), to: auditValue(effective[key]) }, auditHome);
  }
  return effective;
}

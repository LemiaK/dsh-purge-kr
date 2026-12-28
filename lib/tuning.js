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
import { DEFAULT_MAX_RETRIES, MAX_RETRY_LIMIT, normalizeMaxRetries } from "./refusal-retry.js";

export const TUNING_FILE = "tuning.json";

/** Defaults are the enabled behavior; no extra opt-in gate is required. */
export const TUNING_DEFAULTS = Object.freeze({
  boost: true, // tail reinforcement section
  injectPosition: "head", // head | tail | both — where the prompt is injected
  askNoBlock: true, // compatibility field: only -1 (unbounded wait) is capped to 300s; see patch #89
  rewind: false, // show the rewind button in the session composer only when explicitly enabled
  refusalRetry: true, // retry once with a reinforcement frame on a detected refusal (llm/stream hook)
  refusalDecompose: true, // after repeated refusals, ask only for the smallest deliverable component
  refusalSeed: true, // switch to an assistant seed-prim frame after the first retry also refuses
  refusalRetryEffort: "", // optional rescue: lower effort and remove tools on a retry ("off" enables); off by default
  refusalMaxRetries: DEFAULT_MAX_RETRIES, // retries after the untouched first request (0..10, default 8)
  compactionGuard: GUARD_DEFAULT_MODE,
  permissionPatches: true, // compatibility field: permission patches are absent from this build; no effect
  contextManagement: false, // #18 duplicate-call notices and #19 tool-result trimming; off by default
  extraPatches: [], // explicit opt-in list for patches that default off; kept for old settings and CLI compatibility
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
function cloneTuning(value) {
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (v && typeof v === "object") {
      out[k] = Array.isArray(v)
        ? v.map((x) => (x && typeof x === "object" ? structuredClone(x) : x))
        : structuredClone(v);
    } else {
      out[k] = v;
    }
  }
  return out;
}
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
  if (cached && process.platform !== "win32") return cloneTuning(cached.value);
  tuningCache = null;
  let raw;
  try { raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""); } catch (e) { throw tuningError(file, e.code); }
  if (cached && cached.raw === raw) {
    tuningCache = cached;
    return cloneTuning(cached.value);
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
  // Only an explicit false disables permission patches; every other value keeps the default-on behavior.
  merged.permissionPatches = merged.permissionPatches !== false;
  const retryEffort = typeof merged.refusalRetryEffort === "string"
    ? merged.refusalRetryEffort.trim().toLowerCase() : null;
  merged.refusalRetryEffort = retryEffort !== null && ["", "off", "low", "medium", "high", "max"].includes(retryEffort)
    ? retryEffort : TUNING_DEFAULTS.refusalRetryEffort;
  merged.refusalMaxRetries = normalizeMaxRetriesCompat(merged.refusalMaxRetries);
  merged.compactionGuard = normalizeGuardMode(merged.compactionGuard);
  // Migration: before 1.7.18, enabling context management meant listing #18/#19 in extraPatches.
  // Fold those legacy settings into the boolean switch; the meaning is identical and no user action is needed.
  merged.contextManagement = merged.contextManagement === true ||
    hasContext(merged.extraPatches);
  tuningCache = {file, revision, raw, value: cloneTuning(merged)};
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
      : key === "refusalMaxRetries"
        ? (Number.isInteger(value) && value >= 0 && value <= MAX_RETRY_LIMIT ? value : "invalid")
      : key === "extraPatches"
        ? (Array.isArray(value) ? value.map(Number).join(",") : "invalid")
        : (typeof value === "boolean" ? value : "invalid");
    logAudit("tuning_setting", { key, from: auditValue(before[key]), to: auditValue(effective[key]) }, auditHome);
  }
  return effective;
}

function normalizeMaxRetriesCompat(value) {
  return normalizeMaxRetries(value, TUNING_DEFAULTS.refusalMaxRetries);
}

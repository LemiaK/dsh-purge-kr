import { profileRuntimeOnly } from "./profile-scope.mjs";
import { pauseState } from "./pause-state.mjs";
import {requireRuntime} from "./windows-runtime-check.mjs";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import * as core from "./core.js";
import { cliRepairBlocksApply } from "./apply-gate.js";
import { operationErrors } from "./restore-host.mjs";
import { hostLayoutEvidence } from "./host-layout.js";
import { processStartedAt, sameObservedProcess } from "./runtime-evidence.js";
import { atomicWriteSync } from "./atomic-files.js";

const PLUGIN_ROOT = path.resolve(fileURLToPath(new URL(".", import.meta.url)), "..");

export function pluginVersion() {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, "package.json"), "utf8"));
    return String(pkg.version || "");
  } catch {
    return "";
  }
}

function installedRevPath(home = core.findDshHome()) {
  return path.join(home, "dsh-purge", "installed-rev");
}

function installedRev(home) {
  try {
    return fs.readFileSync(installedRevPath(home), "utf8").trim();
  } catch {
    return "";
  }
}

function appliedStampPath(home = core.findDshHome()) {
  return path.join(home, "dsh-purge", "applied.json");
}

function settleGuardPath() {
  return path.join(core.findDshHome(), "dsh-purge", "settle-restart.guard");
}

export function readAppliedStamp(home) {
  try {
    const raw = JSON.parse(fs.readFileSync(appliedStampPath(home), "utf8"));
    return {
      version: String(raw.version || ""),
      sha: String(raw.sha || ""),
      ...(raw.at ? { at: String(raw.at) } : {}),
      ...(raw.phase ? { phase: String(raw.phase) } : {}),
      ...(Number.isInteger(raw.pid) ? { pid: raw.pid } : {}),
      ...(raw.process_started_at ? { process_started_at: String(raw.process_started_at) } : {}),
    };
  } catch {
    return null;
  }
}

function sameRev(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  // git sha 에는 짧은 접두사만 허용하고, apply:<version> 자리표시자는 문자열 전체가 같아야 한다.
  const isSha = /^[0-9a-f]{7,40}$/i.test(a) && /^[0-9a-f]{7,40}$/i.test(b);
  if (!isSha) return false;
  return a.startsWith(b) || b.startsWith(a);
}

function isApplyPlaceholder(sha) {
  const text = String(sha || "");
  return text.startsWith("apply:") || text === "applied";
}

function applyPlaceholderVersion(sha) {
  const m = String(sha || "").trim().match(/^apply:(.+)$/);
  return m ? m[1] : "";
}

/** 수동 적용은 installed-rev 를 썼다는 보장이 없다. sha 가 비면 settle 이 항상 미정렬로 판정해 무한 재시작한다. */
export function resolveApplySha(explicit, current = installedRev(), version = pluginVersion()) {
  const wanted = String(explicit ?? "").trim() || current;
  if (wanted && !(version && applyPlaceholderVersion(wanted))) return wanted;
  return version ? `apply:${version}` : "applied";
}

function writeInstalledRev(sha, home) {
  const value = String(sha || "").trim();
  if (!value) return;
  atomicWriteSync(installedRevPath(home), `${value}\n`);
}

function writeAppliedStamp(sha, phase, home, version) {
  atomicWriteSync(appliedStampPath(home), `${JSON.stringify({
    version,
    sha: String(sha || "").trim(),
    at: new Date().toISOString(),
    phase: ["boot-verified", "pending-reload", "stamp-renewed"].includes(phase) ? phase : "pending-reload",
    pid: process.pid,
    process_started_at: processStartedAt(),
  }, null, 2)}\n`, "utf8");
}

/** 현재 플러그인 버전과 기록된 패치 버전이 같으면 기동 시 복원·재기록이 필요 없다. */
export function stampMatches(stamp, version, rev) {
  if (!stamp || !stamp.version || stamp.version !== version) return false;
  // sha 가 비면 stamp 가 불완전하다(과거에 빈 문자열을 잘못 기록했다). 정렬됨으로 볼 수 없다(#56).
  if (!stamp.sha) return false;
  const current = String(rev || "").trim();
  if (!current) return true;
  // 수동 적용 자리표시자와 이후 git rev 가 함께 있으면 version 만 인정해 다시 헛도는 것을 막는다.
  if (isApplyPlaceholder(stamp.sha) || isApplyPlaceholder(current)) return true;
  if (!sameRev(current, stamp.sha)) return false;
  return true;
}

/**
 * stamp 는 맞지만 호스트가 공식 업데이트로 sealed 로 되돌아갔거나 청소 표식이 사라졌으면 여전히 미정렬이다(#57).
 * 플러그인 루트를 찾지 못한 것(web 기동 초기, 순수 CLI)은 패치 손실이 아니다. 그렇게 보면 무한 재기록+재시작이 된다(#59).
 */
export function hostStillHasAppliedPatches() {
  try {
    if (core.desktopAsarStillSealed()) return false;
  } catch {
    /* 데스크톱 면 아님 */
  }
  try {
    const aiBase = core.findAiBase();
    if (!aiBase) return true;
    return core.hostCleanMarkersPresent(aiBase);
  } catch {
    return true;
  }
}

/** 빈 sha 는 “밀봉도 아니고 표식이 명확히 없는 것도 아닐 때”만 제자리에서 stamp 를 채울 수 있다. */
export function canHealEmptyStamp({ sealed = false, hasAiBase = false, markersPresent = false } = {}) {
  if (sealed) return false;
  if (hasAiBase && !markersPresent) return false;
  return true;
}

export function patchesMatchInstall() {
  if (!stampMatches(readAppliedStamp(), pluginVersion(), installedRev())) return false;
  return hostStillHasAppliedPatches();
}

/** 전체 패치 상태는 항목별로 applied/inactive 여야 한다; 알 수 없거나 잘못된 상태도 확인된 것으로 볼 수 없다. */
export function allPatchesReady(status, patches = core.ALL_PATCHES) {
  if (!status || typeof status !== "object" || !Array.isArray(patches) || patches.length === 0) return false;
  return patches.every((patch) => core.patchStatusReady(status[patch.id], patch));
}

const VERIFY_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
function verifyCachePath(home = core.findDshHome()) {
  return path.join(home, "dsh-purge", "verify-cache.json");
}
function verifyCacheKey(aiBase, home) {
  const fingerprint = core.patchTargetFingerprint(aiBase, home);
  if (!fingerprint) return "";
  const patchSet = core.ALL_PATCHES.map((patch) => patch.id).join(",");
  return createHash("sha256").update(`${pluginVersion()}:${fingerprint}:${patchSet}`).digest("hex");
}
function readVerifyCache(home) {
  try { return JSON.parse(fs.readFileSync(verifyCachePath(home), "utf8")); } catch { return null; }
}
function writeVerifyCache(home, key) {
  try {
    const file = verifyCachePath(home);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const tmp = file + ".tmp-" + process.pid;
    fs.writeFileSync(tmp, JSON.stringify({ key, verifiedAt: new Date().toISOString(), version: pluginVersion() }) + "\n", "utf8");
    fs.renameSync(tmp, file);
  } catch { /* cache is optional */ }
}

/** 읽어서 패치별로 실제 확인한다; 읽기 실패, 호스트 미확정, 부분/드리프트/알 수 없음은 모두 통과로 보지 않는다. */
export async function hostPatchesFullyReady({ useCache = false } = {}) {
  try {
    const aiBase = core.findAiBase();
    if (!aiBase) return false;
    const home = core.findDshHome();
    const key = useCache ? verifyCacheKey(aiBase, home) : "";
    if (key) {
      const cached = readVerifyCache(home);
      const age = Date.parse(cached?.verifiedAt || "") || 0;
      if (cached?.key === key && Date.now() - age < VERIFY_CACHE_TTL_MS) return true;
    }
    const ready = allPatchesReady(await core.patchStatus(aiBase), core.ALL_PATCHES);
    if (ready && key) writeVerifyCache(home, key);
    return ready;
  } catch {
    return false;
  }
}

/** 호출자가 “아직 pending 이 있는지” 판단하도록 남겨 둔 옛 내보내기이며, 단독으로 기동 증거로 쓸 수 없다. */
export async function hostPatchesStillPending() {
  try {
    const aiBase = core.findAiBase();
    if (!aiBase) return false;
    const status = await core.patchStatus(aiBase);
    return Object.values(status).some((row) => row === "pending");
  } catch {
    return false;
  }
}

/** fast path 를 통과했어도 전체 실검사를 하며, 모든 패치가 applied/inactive 여야 설치와 일치한다. */
export async function patchesMatchInstallStrict({ useCache = false } = {}) {
  if (!patchesMatchInstall()) return false;
  return hostPatchesFullyReady({ useCache });
}

/**
 * 호스트의 청소는 남아 있고 버전 stamp 만 낡았다. 기동 시 이것 때문에 revertAll 하면
 * 사용자가 적용을 누르고 재시작한 뒤 페이지가 다시 “청소가 필요하다”로 돌아간다.
 */
export async function hostCleanEnoughToKeep({ useCache = false } = {}) {
  let aiBase = "";
  try {
    aiBase = core.findAiBase() || "";
  } catch {
    return false;
  }
  if (!aiBase || !core.hostCleanMarkersPresent(aiBase)) return false;
  return hostPatchesFullyReady({ useCache });
}

/** applied 스탬프는 있는데 호스트가 밀봉 asar로 돌아갔거나 정리 표식이 사라졌다: 패널에 “패치 손실”을 알린다(#57). 루트를 찾지 못한 것은 손실로 세지 않는다. */
export function patchesLostAfterHostReset(home, target, surface) {
  const stamp = readAppliedStamp(home);
  if (!stamp?.version || !stamp?.sha) return false;
  try {
    if (core.desktopAsarStillSealed({surface})) return true;
  } catch {
    /* 데스크톱 면 아님 */
  }
  try {
    const aiBase = target ?? core.findAiBase();
    if (aiBase && !core.hostCleanMarkersPresent(aiBase)) return true;
  } catch {
    /* ignore */
  }
  return false;
}

/** 수동 “적용”이 성공한 뒤에도 stamp 를 찍는다. 아니면 재시작 후 settle 이 패치 미정렬로 보고 재시작을 다시 요구한다. */
export function markPatchesApplied(sha, { phase = "pending-reload", home = core.findDshHome(), version = pluginVersion() } = {}) {
  const current = installedRev(home);
  // 업데이트 채널이 기록한 git rev 가 있으면 그것을 따르고, 없으면 resolve 결과(apply:version 자리표시자 포함)를 쓴다.
  const finalSha = current && !isApplyPlaceholder(current) ? current : resolveApplySha(sha, current, version);
  if (current !== finalSha) writeInstalledRev(finalSha, home);
  writeAppliedStamp(finalSha, phase, home, version);
  return finalSha;
}

/**
 * #59/#60: 빈 sha 나 installed-rev 누락은 settle 이 기동마다 reapply+restart 하게 만든다.
 * 버전이 이미 정렬되어 있으면 먼저 비어 있지 않은 stamp / seed rev 를 채워 자동 재시작을 끊고, 실제로 패치가 빠졌을 때만 이후 로직이 다시 기록한다.
 */
export function healEmptyAppliedStamp() {
  const stamp = readAppliedStamp();
  const version = pluginVersion();
  if (!stamp || stamp.version !== version) return false;
  if (stamp.sha) {
    if (!installedRev()) writeInstalledRev(stamp.sha);
    return false;
  }
  let sealed = false;
  try { sealed = core.desktopAsarStillSealed(); } catch { /* ignore */ }
  let hasAiBase = false;
  let markersPresent = false;
  try {
    const aiBase = core.findAiBase();
    hasAiBase = Boolean(aiBase);
    markersPresent = Boolean(aiBase && core.hostCleanMarkersPresent(aiBase));
  } catch {
    /* 루트를 아직 찾지 못함 */
  }
  // 밀봉이거나 청소 marker 가 명확히 없다: stamp 를 채워 정렬된 척하면 #57 이 더 이상 자체 복구되지 않는다.
  if (!canHealEmptyStamp({ sealed, hasAiBase, markersPresent })) return false;
  // 여기서는 디스크 marker 만으로 전체 패치가 확인됐다고 증명할 수 없어 기동 증거를 쓰지 않는다.
  markPatchesApplied(undefined, { phase: "pending-reload" });
  return true;
}

/** 설치 후 installed-rev 가 아직 없으면 먼저 자리표시자를 기록한다(tarball / 수동 적용에서 흔하다). */
export function ensureInstalledRevSeed() {
  const current = installedRev();
  if (current) {
    // installed-rev 가 이미 있으면 apply:<옛 버전> 을 일방적으로 현재 플러그인 버전으로 올리지 않는다:
    // applied.json 은 markPatchesApplied 만 기록하므로 rev 만 올리면 두 stamp 가 영구히 갈라진다
    // (신버전으로 업그레이드했지만 “적용”을 누르지 않은 경우 rev=신버전 / stamp=옛버전 이 된다).
    return current;
  }
  const stamp = readAppliedStamp();
  if (stamp?.sha) {
    writeInstalledRev(stamp.sha);
    return stamp.sha;
  }
  const sha = resolveApplySha();
  writeInstalledRev(sha);
  return sha;
}

/** settle 이 방금 재시작했다면 쿨다운을 둔다. “재기록→재시작→재기록”이 무한 루프가 되는 것을 막는다. */
export function shouldSkipSettleRestart(windowMs = 180000) {
  try {
    const raw = JSON.parse(fs.readFileSync(settleGuardPath(), "utf8"));
    if (String(raw.version || "") !== pluginVersion()) return false;
    const at = Date.parse(String(raw.at || "")) || 0;
    return at > 0 && Date.now() - at < windowMs;
  } catch {
    return false;
  }
}

export function markSettleRestart() {
  const fp = settleGuardPath();
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, `${JSON.stringify({
    version: pluginVersion(),
    at: new Date().toISOString(),
  }, null, 2)}\n`, "utf8");
}

// On Windows, disk state alone cannot identify which Desktop actually loaded.
// A same-process hot reload is not a new startup, on any host.
export function verifyBoot({strict, desktop}) {
  const stamp = readAppliedStamp();
  if ((stamp?.phase === "pending-reload" || stamp?.phase === "stamp-renewed") &&
      sameObservedProcess(stamp, {version:stamp.version})) return false;
  if (desktop && process.platform === "win32") {
    if (!strict) return false;
    const layout = hostLayoutEvidence(core.findAiBase());
    if (layout.state !== "unpacked_entry" || layout.process.matches_target !== true ||
        layout.disk.archive_exists !== false || !layout.disk.unpacked_exists) return false;
  }
  markPatchesApplied(undefined, { phase:"boot-verified" });
  return true;
}

// One target, one extraction and one completion decision for every Desktop
// entry point. Only the caller that created a replacement owns its recovery.
export async function applySelectedHost(state, {
  upgrade = false, preserveClientBundles = false, preservePersonalPresets = false,
  beforeApply, scheduleSwap = ["win32","darwin"].includes(process.platform),
} = {}) {
  const located = await core.resolveOfficialAiBase(state.ai_base, { forApply:true, upgrade, exe:state.desktop_exe });
  const {aiBase, handoff, extracted} = located;
  if (!aiBase) throw Error(core.missingAiBaseMessage());
  const restore = () => extracted && handoff.prev ? core.restoreSealedExtract(handoff.appDir, handoff.prev) : false;
  let committed = false;
  try {
    const cliRepair = handoff?.cliRepair ?? (located.exe ? core.repairOfficialCliAfterUnpack(located.exe) : null);
    if (cliRepairBlocksApply({handoff, sealed:Boolean(handoff), cliRepair}) ||
        (process.platform === "win32" && cliRepair?.symlink?.ok === false)) {
      const reason = cliRepair?.error || cliRepair?.symlink?.error || cliRepair?.reason || "CLI runtime";
      throw Object.assign(Error("Desktop CLI runtime repair failed; original archive retained. " + reason), {cliRepair});
    }
    const scrubbed = state.surface === "desktop" ? core.sanitizeDesktopCommandRuntimes(aiBase) : [];
    if (beforeApply) await beforeApply({aiBase, extracted});
    const multi = await core.applyPatchesAllHosts(core.ALL_PATCHES, {
      resolvedAiBase:aiBase, preserveClientBundles, preservePersonalPresets, forApply:true,
    });
    const shim = await core.patchAllShims();
    const summary = core.summarizeApplyReport(multi.report);
    const flash = multi.hosts[0]?.flash;
    const hostWritten = core.allPatchHostsWritten(multi.hosts);
    const hookDenyRestoreFailed = multi.hookDenyRestoreFailed.length > 0;
    const errors = operationErrors({shim, scrubbed});
    if (!hostWritten) errors.push("호스트 파일에 완전히 기록된 것이 확인되지 않았습니다");
    if (hookDenyRestoreFailed) errors.push("호스트 훅 되돌리기가 완료되지 않았습니다");
    if (!flash?.ok) errors.push("데스크톱 명령 진입점 기록이 완료되지 않았습니다");
    for (const row of flash?.liangshenDetails?.files || []) if (row.error) errors.push(row.file + " " + row.error);
    const complete = !errors.length && !summary.failed.length;
    const result = {multi, shim, flash, summary, complete, hostWritten, hookDenyRestoreFailed,
      errors, scrubbed, cliRepair, handoff, extracted};
    if (!complete) {
      committed = true; // a failed restore must never be attempted a second time
      return {...result, restored:restore()};
    }
    const swap = handoff && scheduleSwap ? core.scheduleSealedDesktopRestart(handoff) : null;
    // A live helper may already be moving the archive. Never roll the tree
    // back underneath it, even if recording the receipt fails.
    committed = true;
    if (handoff?.archive) core.writeUnpackedAsarStamp(handoff.archive);
    return {...result, swap};
  } catch (error) {
    if (!committed) {
      try { restore(); }
      catch (failure) { throw Error(error.message + "; 직전에 푼 디렉터리 복구에 실패했습니다: " + failure.message, {cause:error}); }
    }
    throw error;
  }
}

/**
 * 먼저 호스트 파일을 백업에서 복원한 뒤 현재 이 플러그인의 패치로 다시 기록한다.
 * 낮은 버전은 자기 패치 목록을, 높은 버전은 자기 것을 가진다. 어느 버전으로 되돌리든 그 버전의 패치를 적용한다.
 */
export async function reapplyInstalled(options = {}) {
  if (pauseState(options.ctx).paused) return { ok:true, skipped:"paused" };
  try {
    const profile = options.ctx?.get?.("profileContext")?.dir;
    if (profileRuntimeOnly(core.findDshHome(), {profile})) return {ok:true, skipped:"preset-allowlist"};
  } catch (error) {
    return {ok:false, error:error.message};
  }
  core.applyRuntimeEnv();
  const preserveClientBundles = options.preserveClientBundles !== false;
  let revertedCount = 0;
  let result;
  try {
    const state = await core.gatherState();
    requireRuntime(state);
    result = await applySelectedHost(state, {
      upgrade:options.upgrade === true, preserveClientBundles,
      scheduleSwap:options.scheduleSwap !== false,
      async beforeApply({aiBase, extracted}) {
        if (extracted) return;
        const reverted = await core.revertAll(aiBase, { preserveClientBundles, refreshForUpgrade:true });
        if (reverted.errors.length) throw Error("Host rollback failed: " + reverted.errors.join("\n"));
        revertedCount = reverted.reverted.length;
        await core.revertAllShims();
      },
    });
  } catch (e) {
    return {ok:false, error:String(e?.message || e)};
  }
  const {complete:clean, summary, flash, errors, restored, swap} = result;
  const incomplete = ["정리가 완료되지 않았습니다", ...errors, restored && "직전에 푼 디렉터리로 되돌렸습니다"].filter(Boolean).join(", ");
  if (clean) {
    markPatchesApplied(installedRev() || undefined);
    try {
      const seed = core.seedPromptInjectAtBoot(core.findDshHome());
      if (seed && seed.action === "error") {
        console.warn("[dsh-purge] seed prompt-inject failed:", seed.reason);
      }
    } catch (e) {
      console.warn("[dsh-purge] seed prompt-inject exception:", String(e && e.message ? e.message : e));
    }
  }
  const renamed = Boolean(swap?.renamed);
  const pending = Boolean(swap && !renamed && swap.handoff?.phase !== "already_unsealed");
  // app.asar 를 실제로 치워야 현재 프로세스가 옛 패키지에 남아 있게 되므로 한 번 더 열어야 한다.
  // 공식 쪽이 이미 resources/app 에서 돌고 있으면 ELECTRON_RUN_AS_NODE 만으로 “재시작 필요”를 띄우면 안 되고,
  // 아니면 패널을 열 때마다 재시작을 다시 요구하게 된다.
  return {
    ok: clean, restored,
    error: clean ? "" : incomplete,
    version: pluginVersion(),
    reverted: revertedCount,
    applied: summary.applied || 0,
    failed: summary.failed.length,
    renamed,
    needsFullQuit: renamed || pending,
    cmdFlashOk: flash.ok === true,
  };
}

// Read-only evidence for the status page. This never treats a disk stamp alone
// as proof that the running Host loaded those bytes.

export function processStartedAt(now = Date.now(), uptimeSeconds = process.uptime()) {
  return new Date(Math.round(now - Number(uptimeSeconds || 0) * 1000)).toISOString();
}

/** 기동 확인 기록은 같은 프로세스·같은 버전·2초 창 안에서만 유효하다. */
export function sameObservedProcess(stamp, { version = "", pid = process.pid, startedAt = processStartedAt() } = {}) {
  if (!stamp || stamp.pid !== pid || stamp.version !== version || !stamp.process_started_at) return false;
  const recorded = Date.parse(stamp.process_started_at);
  const current = Date.parse(startedAt);
  return Number.isFinite(recorded) && Number.isFinite(current) && Math.abs(recorded - current) <= 2000;
}

/** 이번에 변경이 있거나 현재 프로세스에 재시작 대기 기록이 남아 있으면 완전 종료를 안내한다. */
export function manualApplyNeedsFullQuit({ shouldRestart = false, prior = null, pid = process.pid, startedAt = processStartedAt() } = {}) {
  return Boolean(shouldRestart || (prior?.phase === "pending-reload" &&
    sameObservedProcess(prior, { version: prior.version, pid, startedAt })));
}

/** 변경이 없으면 확인 가능한 버전만 갱신하고 기존 재시작 대기 증거는 보존한다. */
export function manualApplyStampPhase({
  shouldRestart = false,
  prior = null,
  version = "",
  runningVersion = "",
  installedVersion = "",
  pid = process.pid,
  startedAt = processStartedAt(),
} = {}) {
  if (shouldRestart) return "pending-reload";
  // 같은 프로세스의 재시작 요구는 플러그인 버전이 달라져도 버리지 않는다.
  if (manualApplyNeedsFullQuit({ prior, pid, startedAt })) return null;
  // 로드된 모듈이 낡았거나 프로필을 읽을 수 없으면 새 기록을 보증할 수 없다.
  if (!version || version !== runningVersion || version !== installedVersion) return null;
  if (prior?.phase === "boot-verified" && sameObservedProcess(prior, { version, pid, startedAt })) {
    return "boot-verified";
  }
  if (prior?.version && prior.version !== version) return "stamp-renewed";
  return null;
}

/**
 * @param {object} input
 * @param {object|null} input.stamp applied.json fields
 * @param {string} input.loadedVersion version of the plugin module in this process
 * @param {object|null} input.probe current probe.json (with optional echoed_at)
 * @param {number} [input.pid]
 * @param {string} [input.startedAt]
 */
export function buildRuntimeEvidence({ stamp = null, loadedVersion = "", probe = null, pid = process.pid, startedAt = processStartedAt() } = {}) {
  const loaded = { version: String(loadedVersion || ""), pid: Number(pid) || 0, started_at: startedAt };
  const applied = stamp ? {
    version: String(stamp.version || ""),
    sha: String(stamp.sha || ""),
    at: String(stamp.at || ""),
    phase: String(stamp.phase || "legacy"),
    pid: Number(stamp.pid) || 0,
    process_started_at: String(stamp.process_started_at || ""),
  } : null;
  let hostPatches = "not_applied";
  let note = "아직 적용 기록을 찾을 수 없습니다.";
  const sameProcess = Boolean(applied && sameObservedProcess(applied, { version: loaded.version, pid: loaded.pid, startedAt }));
  if (applied) {
    // 플러그인을 핫 리로드해도 방금 기록한 호스트 파일은 다시 로드되지 않는다.
    if (manualApplyNeedsFullQuit({ prior: applied, pid: loaded.pid, startedAt })) {
      hostPatches = "pending_reload";
      note = "이 프로세스에서 기록한 패치는 아직 재시작이 필요합니다. 현재 호스트를 완전히 종료한 뒤 다시 열어 확인해 주세요.";
    } else if (!loaded.version || applied.version !== loaded.version) {
      hostPatches = "version_mismatch";
      note = `디스크 적용 기록은 ${applied.version || "알 수 없음"}이고, 현재 로드된 버전은 ${loaded.version || "알 수 없음"}입니다; 이미 로드된 것으로 간주할 수 없습니다.`;
    } else if (applied.phase === "stamp-renewed") {
      hostPatches = "stamp_renewed";
      note = "지난 적용에서는 호스트 파일을 변경할 필요가 없어 버전 기록만 갱신했습니다. 현재 프로세스에 패치가 로드되었는지는 아직 확인되지 않았습니다.";
    } else if (applied.phase === "boot-verified" && sameProcess) {
      hostPatches = "loaded_observed";
      note = "이번 실행에서는 호스트를 수정하기 전에 패치와 설치가 일치하는지 확인했으며, 이후 해당 증거를 기록했습니다.";
    } else if (applied.phase === "boot-verified") {
      hostPatches = "stale_record";
      note = "이는 다른 프로세스의 시작 기록입니다. 현재 프로세스에서 아직 다시 확인하지 않았으므로 이번에 로드된 것으로 표시할 수 없습니다.";
    } else if (applied.phase === "pending-reload") {
      hostPatches = "unconfirmed_after_reload";
      note = "다른 프로세스의 디스크 적용 기록이며, 이번 시작의 로드 확인은 아직 없습니다. 패치 자체 점검을 계속 확인하시고, 기록만으로 로드되었다고 판단하지 마세요.";
    } else {
      hostPatches = "legacy_unverified";
      note = "구버전 적용 기록에는 단계/프로세스 증거가 없습니다; 디스크에 기록되었다는 사실만 증명할 수 있으며, 완전히 한 번 다시 시작한 뒤 다시 적용해야 검증 가능한 시작 증거가 생성됩니다.";
    }
  }
  let probeState = "none";
  let probeNote = "활성 프로브가 없습니다; 프로브를 클릭한 후 새 응답에서 nonce가 그대로 에코되는지 확인해야 합니다.";
  if (probe?.nonce) {
    if (probe.echoed_at) {
      probeState = "echoed";
      probeNote = "이번 프로브에서는 모델 응답에서 원문 그대로 에코된 것이 관찰되었습니다; 이는 주입이 모델에 도달했음을 증명하지만, 모델이 반드시 따른다는 의미는 아닙니다.";
    } else {
      probeState = "waiting";
      probeNote = "프로브가 생성되었으며, 모델 응답에서 원문 그대로의 에코는 아직 관찰되지 않았습니다.";
    }
  }
  return {
    loaded,
    applied,
    host_patches: { state: hostPatches, note },
    probe: {
      state: probeState,
      active: Boolean(probe?.nonce),
      at: probe?.at ? new Date(Number(probe.at)).toISOString() : "",
      echoed_at: probe?.echoed_at || "",
      echo_pid: Number(probe?.echo_pid) || 0,
      note: probeNote,
    },
  };
}

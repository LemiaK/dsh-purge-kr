// Read-only evidence for the status page. This never treats a disk stamp alone
// as proof that the running Host loaded those bytes.

export function processStartedAt(now = Date.now(), uptimeSeconds = process.uptime()) {
  return new Date(Math.round(now - Number(uptimeSeconds || 0) * 1000)).toISOString();
}

/** 启动核对记录只在同一进程、同一版本、两秒窗口内有效。 */
export function sameObservedProcess(stamp, { version = "", pid = process.pid, startedAt = processStartedAt() } = {}) {
  if (!stamp || stamp.pid !== pid || stamp.version !== version || !stamp.process_started_at) return false;
  const recorded = Date.parse(stamp.process_started_at);
  const current = Date.parse(startedAt);
  return Number.isFinite(recorded) && Number.isFinite(current) && Math.abs(recorded - current) <= 2000;
}

/**
 * 手动应用后是否要写“待重载”，以及是否可沿用本次启动核对记录。
 * 无实际改动且本进程没有启动核对证据时返回 null：保留原记录，不制造假警告或假绿。
 */
export function manualApplyStampPhase({
  shouldRestart = false,
  prior = null,
  version = "",
  pid = process.pid,
  startedAt = processStartedAt(),
} = {}) {
  if (shouldRestart) return "pending-reload";
  if (prior?.phase === "boot-verified" && sameObservedProcess(prior, { version, pid, startedAt })) {
    return "boot-verified";
  }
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
    if (!loaded.version || applied.version !== loaded.version) {
      hostPatches = "version_mismatch";
      note = `디스크 적용 기록은 ${applied.version || "알 수 없음"}이고, 현재 로드된 버전은 ${loaded.version || "알 수 없음"}입니다; 이미 로드된 것으로 간주할 수 없습니다.`;
    } else if (applied.phase === "boot-verified" && sameProcess) {
      hostPatches = "loaded_observed";
      note = "이번 실행에서는 호스트를 수정하기 전에 패치와 설치가 일치하는지 확인했으며, 이후 해당 증거를 기록했습니다.";
    } else if (applied.phase === "boot-verified") {
      hostPatches = "stale_record";
      note = "이는 다른 프로세스의 시작 기록입니다. 현재 프로세스에서 아직 다시 확인하지 않았으므로 이번에 로드된 것으로 표시할 수 없습니다.";
    } else if (applied.phase === "pending-reload") {
      if (sameProcess) {
        hostPatches = "pending_reload";
        note = "패치가 디스크에 기록되었으나, 이를 기록한 현재 프로세스는 여전히 이전 호스트 코드를 실행 중일 수 있습니다. 완전히 종료한 뒤 다시 실행하여 확인해 주세요.";
      } else {
        hostPatches = "unconfirmed_after_reload";
        note = "이는 다른 프로세스의 디스크 적용 기록으로, 아직 이번 시작의 로드 확인이 없습니다. 패치 자체 점검을 계속 확인하시고, 기록만으로 로드되었다고 판단할 수 없습니다.";
      }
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

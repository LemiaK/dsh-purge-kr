// DSH exposes the live agent registry on the current host. A long-running tool
// can leave session files untouched for minutes. Never infer idleness from disk.
export function webRestartDeferral(ctx) {
  const unavailable = {
    ok: false, restarting: false, deferred: true, reason: "turn-status-unavailable",
    error: "현재 DSH Web 세션이 유휴 상태인지 확인할 수 없어 재시작을 취소했습니다. 작업이 끝난 뒤 직접 재시작해 주세요.",
  };
  try {
    const registry = typeof ctx?.get === "function" ? ctx.get("agents") : ctx?.agents;
    const agents = registry?.list?.();
    if (!Array.isArray(agents)) {
      // Unsupported async implementations must not leave unhandled rejections.
      if (typeof agents?.then === "function") Promise.resolve(agents).catch(() => {});
      return unavailable;
    }
    for (const agent of agents) {
      const status = agent?.status;
      if (status === "running") {
        return {
          ok: false, restarting: false, deferred: true, reason: "turn-in-flight",
          error: "DSH Web에서 아직 작업을 실행 중인 세션이 있어 재시작을 취소했습니다. 작업이 끝난 뒤 다시 재시작을 눌러 주세요.",
        };
      }
      if (status !== "idle") return unavailable;
    }
    return null;
  } catch {
    return unavailable;
  }
}

/** 공식 데스크톱 기동 중에는 Fiber._reload 가 아직 desktop-office 를 붙이고 있으므로 settle 은 언팩/프로세스 종료를 해서는 안 된다. */

export const DESKTOP_SETTLE_DELAY_MS = 4000;

export function isInactiveContextError(error) {
  if (!error) return false;
  if (error.code === "INACTIVE_EFFECT") return true;
  return /inactive context/i.test(String(error.message || error));
}

export function watchContextLife(ctx) {
  const life = { alive: true };
  if (!ctx || typeof ctx.effect !== "function") return life;
  try {
    ctx.effect(() => () => {
      life.alive = false;
    });
  } catch (error) {
    if (isInactiveContextError(error)) {
      life.alive = false;
      return life;
    }
    throw error;
  }
  return life;
}

export function settleDelayMs(surface) {
  return surface === "desktop" ? DESKTOP_SETTLE_DELAY_MS : 0;
}

/** 데스크톱 기동 자가 복구는 requestRestart / taskkill 하지 않는다. 그러면 Cordis 가 INACTIVE_EFFECT 를 낸다. */
export function settleMayRestart({ surface, sealed = false } = {}) {
  if (surface === "desktop") return false;
  if (sealed) return false;
  return true;
}

/** 밀봉 asar 에서 제자리 extract/swap 은 공식 Host 의 Fiber._reload 와 잠금을 다툰다. */
export function settleMayReapply({ surface, sealed = false } = {}) {
  if (surface === "desktop" && sealed) return false;
  return true;
}

// A clean report is not a write. Preserve pending handoffs even on a
// second click, when the extracted tree may already be fully patched.
export function applyShouldRestart({
  appliedCount = 0,
  promptAction,
  extracted = false,
  handoff = false,
  multi,
  scrubbed = [],
} = {}) {
  if (handoff || extracted || Number(appliedCount) > 0) return true;
  if (["saved_user", "seed_default", "refresh_default"].includes(promptAction)) return true;
  if (multi?.hookDenyRestoreChanged?.length || scrubbed.length) return true;
  return Boolean(multi?.hosts?.some(host =>
    host.restored > 0 || host.report?.some(row => row.applied > 0 || row.restored?.length) ||
    Object.values(host.flash || {}).some(value => ["patched", "injected", "updated"].includes(value))
  ));
}

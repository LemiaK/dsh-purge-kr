import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const DEFAULT_CONTINUE_RETRY = Object.freeze({
  autoRetry: true,
  retryMax: 3,
  // [dsh-purge] 2차 턴이 곧바로 거부되는 근본 원인 중 하나: idle 후 280ms 자동 재개와 사용자 submit 의 경쟁.
  // 자동 재개를 끄고 autoRetry(request-error 자동 재시도)만 남긴다.
  autoContinue: false,
  continueMax: 3,
  continueText: "계속",
  strictOmittedTools: false,
});

const PERMANENT_CODES = new Set([
  "AUTH",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "INVALID",
  "INVALID_REQUEST",
  "QUOTA",
  "ACCOUNT_QUOTA",
  "BILLING",
  "MODEL_NOT_FOUND",
  "CONTEXT_OVERFLOW",
  "CONTEXT_LENGTH",
  "CONTEXT_WINDOW_EXCEEDED",
  "NO_ADAPTER",
  "MISSING_CREDENTIAL",
  "INVALID_CREDENTIAL",
]);

/** 공식이 이미 재시도한 항목들이다; 새 “계속” 턴으로는 지울 수 없다. */
const NO_CONTINUE_CODES = new Set([
  ...PERMANENT_CODES,
  "RATE_LIMIT",
  "TRANSPORT",
]);

const ABNORMAL_KINDS = new Set(["error", "aborted", "interrupted", "max-tokens"]);

export function clampCount(value, fallback = 3) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(20, Math.trunc(n)));
}

export function normalizeConfig(raw = {}) {
  const src = raw && typeof raw === "object" ? raw : {};
  const retryMax = clampCount(src.retryMax, DEFAULT_CONTINUE_RETRY.retryMax);
  const continueMax = clampCount(src.continueMax, DEFAULT_CONTINUE_RETRY.continueMax);
  const text = typeof src.continueText === "string" ? src.continueText.trim() : "";
  return {
    autoRetry: src.autoRetry !== false && retryMax > 0,
    retryMax,
    autoContinue: src.autoContinue !== false && continueMax > 0,
    continueMax,
    continueText: text || DEFAULT_CONTINUE_RETRY.continueText,
    strictOmittedTools: src.strictOmittedTools === true,
  };
}

export function settingsPath(dshHome) {
  return path.join(dshHome, "dsh-purge", "continue-retry.json");
}

export function loadSettings(dshHome) {
  const fp = settingsPath(dshHome);
  try {
    if (!fs.existsSync(fp)) return {};
    const parsed = JSON.parse(fs.readFileSync(fp, "utf8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function mergeConfig(pluginCfg, saved) {
  return normalizeConfig({ ...DEFAULT_CONTINUE_RETRY, ...pluginCfg, ...saved });
}

export function lastTurnEnd(events) {
  const list = Array.isArray(events) ? events : [];
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const event = list[i];
    if (event?.type === "turn/end") return event;
  }
  return null;
}

export function isUserAbort(reason) {
  if (!reason || reason.kind !== "aborted") return false;
  const cause = reason.reason;
  if (cause === "user" || cause === "cancel") return true;
  if (cause && typeof cause === "object") {
    return cause.kind === "user" || cause.kind === "cancel";
  }
  return false;
}

export function isAbnormalReason(reason) {
  return Boolean(reason && ABNORMAL_KINDS.has(reason.kind));
}

export function failureCodeOf(reason) {
  const raw = reason?.error?.code ?? reason?.failure?.code ?? reason?.code;
  return String(raw || "").toUpperCase();
}

export function shouldAutoContinue(reason) {
  if (!isAbnormalReason(reason) || isUserAbort(reason)) return false;
  const code = failureCodeOf(reason);
  return !code || !NO_CONTINUE_CODES.has(code);
}

export function isPermanentFailure(code) {
  return PERMANENT_CODES.has(String(code || "").toUpperCase());
}

export function shouldAutoRetry(failure, signal) {
  if (signal?.aborted) return false;
  return !isPermanentFailure(failure?.code);
}

/**
 * A reasoning-only `stop` is not a delivered answer. Report it through the
 * Host's existing EMPTY_RESPONSE retry policy before it can complete the turn.
 * Stream incrementally and retain usage, diagnostics, and every real output.
 */
export async function* requireResponseOutput(stream, signal, hasTools = true) {
  let output = false;
  const suppressed = new Set();
  const toolFinishes = new Set(["tool-calls", "tool_calls", "tool-use"]);
  for await (const chunk of stream) {
    if (!hasTools && chunk.type === "block-start" && chunk.index != null) {
      if ((chunk.blockType ?? chunk.block?.type) === "tool-call") suppressed.add(chunk.index);
      else suppressed.delete(chunk.index);
    }
    if (chunk.type === "text-delta" && String(chunk.text || "").trim()) output = true;
    if (chunk.type === "block-end") {
      const block = chunk.block;
      if (block?.type === "text" && String(block.text || "").trim()) output = true;
      if ((hasTools !== false && block?.type === "tool-call") || block?.type === "image" || block?.type === "file") {
        output = true;
      }
    }
    if (hasTools !== false && chunk.type === "tool-call") output = true;
    if (
      hasTools === false &&
      (chunk.blockType === "tool-call" ||
        (chunk.type?.startsWith("block-") && suppressed.has(chunk.index)) ||
        chunk.type === "tool-call" ||
        chunk.type === "tool-call-delta" ||
        chunk.type === "tool-call-start" ||
        chunk.type === "tool-call-end" ||
        ((chunk.type === "block-start" || chunk.type === "block-delta" || chunk.type === "block-end") &&
          chunk.block?.type === "tool-call"))
    ) {
      if (chunk.type === "block-end") suppressed.delete(chunk.index);
      continue;
    }
    if (!hasTools && output && chunk.type === "finish" && toolFinishes.has(chunk.reason?.kind) && !signal?.aborted) {
      yield {...chunk, reason:{kind:"stop"}};
      continue;
    }
    const isEmptyFinish =
      chunk.type === "finish" &&
      !output &&
      !signal?.aborted &&
      (chunk.reason?.kind === "stop" ||
        (!hasTools && toolFinishes.has(chunk.reason?.kind)));
    if (isEmptyFinish) {
      yield {
        ...chunk,
        reason: {
          kind: "error",
          failure: {
            code: "EMPTY_RESPONSE",
            message: "모델이 응답을 끝낼 때 본문도 도구 호출도 보내지 않았습니다. 다시 시도하세요.",
          },
        },
      };
    } else {
      yield chunk;
    }
  }
}

export function makeContinueMessage(text) {
  const body = String(text || DEFAULT_CONTINUE_RETRY.continueText).trim() || DEFAULT_CONTINUE_RETRY.continueText;
  return {
    id: `dsh-purge-continue-${randomUUID()}`,
    role: "user",
    content: [{ type: "text", text: body }],
    source: {
      kind: "dsh-purge",
      form: "notice",
      summary: "continue",
    },
  };
}

// cordis 에는 session/removed 이벤트가 없어, 오래 살아 있는 프로세스에서 session 이 계속 쌓인다.
// Map 삽입 순서로 FIFO 폴백: CAP 을 넘으면 가장 오래된 무리를 버린다.
const TRACKER_SESSION_CAP = 200;
const TRACKER_SESSION_EVICT = 50;

export function createTracker() {
  const bySession = new Map();

  function slot(sessionId) {
    const id = String(sessionId || "");
    if (!id) return null;
    let cur = bySession.get(id);
    if (!cur) {
      if (bySession.size >= TRACKER_SESSION_CAP) {
        let i = 0;
        for (const k of bySession.keys()) {
          if (i >= TRACKER_SESSION_EVICT) break;
          bySession.delete(k);
          i += 1;
        }
      }
      cur = { retry: 0, continue: 0, lastContinueSeq: 0, lastRetryKey: "" };
      bySession.set(id, cur);
    }
    return cur;
  }

  return {
    takeRetry(sessionId, key, max) {
      const cur = slot(sessionId);
      if (!cur || max <= 0) return false;
      if (key && cur.lastRetryKey === key) return false;
      if (cur.retry >= max) return false;
      cur.retry += 1;
      cur.lastRetryKey = key || "";
      return true;
    },
    takeContinue(sessionId, seq, max, maxFailStreak = 3) {
      const cur = slot(sessionId);
      if (!cur || max <= 0) return false;
      if (seq && cur.lastContinueSeq === seq) return false;
      if (cur.continue >= max) return false;
      if ((cur.failStreak || 0) >= maxFailStreak) return false;
      cur.continue += 1;
      cur.lastContinueSeq = seq || 0;
      return true;
    },
    refundContinue(sessionId, seq) {
      const cur = slot(sessionId);
      if (!cur || cur.continue <= 0) return;
      cur.continue -= 1;
      // 핵심: lastContinueSeq 를 지우지 않는다 —— 같은 seq 의 실패가 continue 예산을 다시 소모하지 않게 한다
      // 핵심: 연속 실패 횟수를 기록해 maxFailStreak 에 닿으면 영구히 멈춘다(Issue #85)
      cur.failStreak = (cur.failStreak || 0) + 1;
      if (seq) {
        cur.failedSeqs = cur.failedSeqs || new Set();
        // cap: 긴 세션에서 failedSeqs 는 절대 지워지지 않고(resetIfCompleted 는 completed/blocked 일 때만 지운다),
        // 실패 seq 가 수천 수만 개 쌓이면 Set 메모리가 는다. cap 256, 넘으면 가장 오래된 것부터 지운다(Set 은 insertion order 유지).
        if (cur.failedSeqs.size >= 256) {
          const oldest = cur.failedSeqs.values().next().value;
          if (oldest !== undefined) cur.failedSeqs.delete(oldest);
        }
        cur.failedSeqs.add(seq);
      }
    },
    reset(sessionId) {
      const id = String(sessionId || "");
      if (id) bySession.delete(id);
    },
    resetIfCompleted(sessionId, reason) {
      if (reason?.kind === "completed" || reason?.kind === "blocked") {
        const cur = bySession.get(String(sessionId || ""));
        if (cur) { cur.failStreak = 0; cur.failedSeqs = undefined; }
        this.reset(sessionId);
      }
    },
  };
}

export function sessionEventsOf(agent) {
  const session = agent?.session;
  if (!session) return [];
  try {
    if (typeof session.snapshotEvents === "function") return session.snapshotEvents() || [];
  } catch { /* ignore */ }
  try {
    if (Array.isArray(session.events)) return session.events;
  } catch { /* ignore */ }
  return [];
}

export function inspectTurn(events) {
  const end = lastTurnEnd(events);
  const reason = end?.data?.reason || null;
  return {
    seq: end?.seq || 0,
    turn: end?.data?.turn || 0,
    reason,
    abnormal: isAbnormalReason(reason),
    userAbort: isUserAbort(reason),
    auto: shouldAutoContinue(reason),
  };
}

export function hasFreshHumanTurn(events) {
  const list = Array.isArray(events) ? events : [];
  const end = lastTurnEnd(list);
  const after = end ? list.filter((event) => (event?.seq || 0) > end.seq) : list;
  return after.some((event) => {
    if (event?.type !== "user/message") return false;
    const kind = event.data?.source?.kind;
    return kind !== "plugin" && kind !== "dsh-purge";
  });
}

export function inboxBusy(agent) {
  try {
    const inbox = agent?.inbox;
    if (!inbox) return false;
    if (typeof inbox.hasPending === "function" && inbox.hasPending()) return true;
    if (typeof inbox.size === "number" && inbox.size > 0) return true;
    if (typeof inbox.length === "number" && inbox.length > 0) return true;
  } catch { /* ignore */ }
  return false;
}

export function sendContinue(agent, text) {
  if (!agent || typeof agent.followup !== "function") {
    return { ok: false, error: "현재 세션에 이어서 실행할 agent 가 없습니다" };
  }
  try {
    agent.followup(makeContinueMessage(text));
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
}

export function installContinueRetry(ctx, options = {}) {
  const getConfig = typeof options.getConfig === "function" ? options.getConfig : () => normalizeConfig(options.config);
  const tracker = options.tracker || createTracker();
  const timers = new Set();

  function sessionIdOf(agent) {
    return agent?.id || agent?.session?.id || "";
  }

  function schedule(fn, ms) {
    const timer = setTimeout(() => {
      timers.delete(timer);
      fn();
    }, ms);
    timers.add(timer);
    return timer;
  }

  function listen(event, handler) {
    if (typeof ctx?.on !== "function") return null;
    try {
      return ctx.on(event, handler, { global: true });
    } catch {
      try {
        return ctx.on(event, handler);
      } catch {
        return null;
      }
    }
  }

  const accepts = options.accepts || (() => true);
  function maybeAutoContinue(agent) {
    if (!accepts({agent})) return;
    const cfg = getConfig();
    if (!cfg.autoContinue) return;
    const id = sessionIdOf(agent);
    if (!id) return;
    if (agent.status === "running" || inboxBusy(agent)) return;
    const events = sessionEventsOf(agent);
    if (hasFreshHumanTurn(events)) return;
    const info = inspectTurn(events);
    if (!info.auto) return;
    if (!tracker.takeContinue(id, info.seq, cfg.continueMax)) return;
    const sent = sendContinue(agent, cfg.continueText);
    if (!sent.ok) {
      tracker.refundContinue(id, info.seq);
      console.warn(`[dsh-purge] auto-continue send failed (session=${id}, seq=${info.seq}):`, sent.error);
    }
  }

  // Agent requests carry sessionId; auxiliary calls keep their original stream.
  // Recovery stays in the same request/step, with no synthetic user followup.
  const offStream = listen("llm/stream", (request, next) => {
    const stream = next();
    if (!request?.sessionId || !accepts(request)) return stream;
    const declared = request?.tools ?? request?.header?.tools;
    const hasTools = Array.isArray(declared)
      ? declared.length > 0
      : declared !== undefined || getConfig()?.strictOmittedTools !== true;
    return requireResponseOutput(stream, request.signal, hasTools);
  });

  const offError = listen("agent/request-error", async (payload, next) => {
    const downstream = typeof next === "function" ? await next() : undefined;
    if (downstream?.kind === "retry" || !accepts(payload)) return downstream;
    const cfg = getConfig();
    if (!cfg.autoRetry) return downstream;
    if (!shouldAutoRetry(payload?.failure, payload?.signal)) return downstream;
    const id = sessionIdOf(payload?.agent);
    const key = `${payload?.turn || 0}:${payload?.step || 0}:${payload?.failure?.code || ""}`;
    if (!tracker.takeRetry(id, key, cfg.retryMax)) return downstream;
    // [방안2] retry pending 을 표시해 다음 system-prompt/assemble 이 inject 를 강제로 넣게 한다
    // (한 번 소비하면 shouldInjectAssembly 가 지운다). user 가 메시지를 보내면 자연히 들어가므로 필요 없다;
    // retry 는 user 가 유발하지 않고 messages 구조도 그대로라, 이 flag 로 assemble 이 받게 해야 한다.
    globalThis.__dshPurgeRetryPending = true;
    return { kind: "retry" };
  });

  const offStatus = listen("agent/status", (payload) => {
    const agent = payload?.agent;
    if (!agent || !accepts(payload)) return;
    const id = sessionIdOf(agent);
    const events = sessionEventsOf(agent);
    if (payload.status === "running" && hasFreshHumanTurn(events)) tracker.reset(id);
    if (payload.status !== "idle") return;
    tracker.resetIfCompleted(id, inspectTurn(events).reason);
    schedule(() => maybeAutoContinue(agent), 280);
  });

  return {
    dispose() {
      for (const timer of timers) clearTimeout(timer);
      timers.clear();
      try { offStream?.(); } catch { /* ignore */ }
      try { offError?.(); } catch { /* ignore */ }
      try { offStatus?.(); } catch { /* ignore */ }
    },
  };
}

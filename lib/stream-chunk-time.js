// Preserve original chunk arrival timestamps across llm/stream buffering hooks
// (e.g. refusal-retry) without modifying StreamChunk objects or DSH disk files.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const REGISTRY_KEY = Symbol.for("dsh-purge:stream-chunk-times");
const PATCH_STATE_KEY = Symbol.for("dsh-purge:stream-accumulator-patch");
const DSH_LLM_PKG = "@deepseek-ai/dsh-llm";

function chunkTimeRegistry() {
  let map = globalThis[REGISTRY_KEY];
  if (!(map instanceof WeakMap)) {
    map = new WeakMap();
    globalThis[REGISTRY_KEY] = map;
  }
  return map;
}

function patchStateMap() {
  let map = globalThis[PATCH_STATE_KEY];
  if (!(map instanceof WeakMap)) {
    map = new WeakMap();
    globalThis[PATCH_STATE_KEY] = map;
  }
  return map;
}

/**
 * Record the real arrival timestamp for a buffered stream chunk.
 * Uses a process-wide WeakMap so the StreamChunk object itself is never mutated.
 */
export function recordChunkTime(chunk, time = Date.now()) {
  if (!chunk || typeof chunk !== "object") return;
  if (typeof time !== "number" || !Number.isSafeInteger(time) || time < 0) return;
  chunkTimeRegistry().set(chunk, time);
}

/** Read a recorded arrival timestamp without consuming it (tests/diagnostics). */
export function peekChunkTime(chunk) {
  if (!chunk || typeof chunk !== "object") return undefined;
  return chunkTimeRegistry().get(chunk);
}

/**
 * Wrap AssistantStreamAccumulator.prototype.push so buffered chunks retain their
 * real provider arrival timestamps instead of the buffer-flush timestamp.
 * Ref-counted per prototype so multiple scopes never double-wrap and dispose()
 * restores the original method cleanly.
 */
export function patchStreamAccumulator(Accumulator) {
  const proto = Accumulator?.prototype;
  if (!proto || typeof proto.push !== "function") return () => {};

  const states = patchStateMap();
  let state = states.get(proto);
  if (!state) {
    const original = proto.push;
    const times = chunkTimeRegistry();
    const lastTimeByAcc = new WeakMap();
    const wrapped = function dshPurgeTimedPush(value) {
      let nextValue = value;
      if (value && typeof value === "object") {
        const baseTime = value.time;
        const chunk = value.chunk;
        const recorded = chunk && typeof chunk === "object" ? times.get(chunk) : undefined;
        if (typeof recorded === "number" && Number.isSafeInteger(recorded) && recorded >= 0) {
          times.delete(chunk);
          if (typeof baseTime === "number" && Number.isSafeInteger(baseTime)) {
            const clamped = Math.min(recorded, baseTime);
            const prev = lastTimeByAcc.get(this);
            const effective = typeof prev === "number" ? Math.max(prev, clamped) : clamped;
            if (effective !== baseTime) {
              nextValue = { ...value, time: effective };
            }
          }
        }
      }
      const result = original.call(this, nextValue);
      const committed = result && typeof result.time === "number" ? result.time : nextValue?.time;
      if (typeof committed === "number" && Number.isSafeInteger(committed)) {
        const prev = lastTimeByAcc.get(this);
        lastTimeByAcc.set(this, typeof prev === "number" ? Math.max(prev, committed) : committed);
      }
      return result;
    };
    state = { original, wrapped, refs: 0 };
    states.set(proto, state);
    proto.push = wrapped;
  }

  state.refs += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    state.refs -= 1;
    if (state.refs <= 0) {
      if (proto.push === state.wrapped) proto.push = state.original;
      states.delete(proto);
    }
  };
}

function canonicalRealPath(filePath) {
  try {
    return typeof fs.realpathSync.native === "function"
      ? fs.realpathSync.native(filePath)
      : fs.realpathSync(filePath);
  } catch {
    return filePath;
  }
}

/**
 * Resolve the host runtime's @deepseek-ai/dsh-llm entry module path so dynamic
 * import() hits the exact same ESM module instance that dsh-agent-loop imported.
 */
export function resolveHostDshLlmEntry({ aiBase = "", resourcesPath = process.resourcesPath, argv1 = process.argv[1] } = {}) {
  const anchors = [];
  if (typeof aiBase === "string" && aiBase) {
    anchors.push(path.join(aiBase, "dsh-llm", "package.json"));
    anchors.push(path.join(aiBase, "..", "..", "package.json"));
  }
  if (typeof resourcesPath === "string" && resourcesPath) {
    for (const layout of ["app", "app.asar", "app.asar.unpacked"]) {
      anchors.push(path.join(resourcesPath, layout, "dsh", "node_modules", "@deepseek-ai", "dsh-llm", "package.json"));
      anchors.push(path.join(resourcesPath, layout, "dsh", "package.json"));
      anchors.push(path.join(resourcesPath, layout, "node_modules", "@deepseek-ai", "dsh-llm", "package.json"));
    }
  }
  if (typeof argv1 === "string" && argv1 && path.isAbsolute(argv1)) {
    anchors.push(argv1);
  }
  anchors.push(import.meta.url);

  for (const anchor of anchors) {
    try {
      const req = createRequire(anchor);
      const resolved = req.resolve(DSH_LLM_PKG);
      if (resolved) return canonicalRealPath(resolved);
    } catch {
      // Try next host layout anchor.
    }
  }
  return null;
}

/**
 * Install the runtime timestamp-preservation hook on the live host's
 * AssistantStreamAccumulator. Fails open (no-op) if the host module is absent.
 */
export function installStreamChunkTimeHook(options = {}) {
  let disposed = false;
  let release = null;

  const ready = (async () => {
    try {
      let mod = null;
      const entry = resolveHostDshLlmEntry(options);
      if (entry) {
        mod = await import(pathToFileURL(entry).href);
      } else {
        mod = await import(DSH_LLM_PKG);
      }
      if (disposed) return false;
      const Accumulator = mod?.AssistantStreamAccumulator;
      if (typeof Accumulator !== "function") return false;
      release = patchStreamAccumulator(Accumulator);
      return true;
    } catch {
      return false;
    }
  })();

  return {
    ready,
    dispose() {
      disposed = true;
      if (release) {
        const fn = release;
        release = null;
        fn();
      }
    },
  };
}

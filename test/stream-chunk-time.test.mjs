import { test } from "node:test";
import assert from "node:assert/strict";
import {
  installStreamChunkTimeHook,
  patchStreamAccumulator,
  peekChunkTime,
  recordChunkTime,
} from "../lib/stream-chunk-time.js";
import { streamWithRefusalRetry } from "../lib/refusal-retry.js";

class FakeAccumulator {
  constructor() {
    this.pushed = [];
  }
  push(value) {
    this.pushed.push(value);
    return value;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test("patchStreamAccumulator restores buffered arrival time without mutating frozen chunks", () => {
  const dispose = patchStreamAccumulator(FakeAccumulator);
  try {
    const acc = new FakeAccumulator();
    const c1 = Object.freeze({ type: "reasoning-delta", index: 0, text: "think" });
    const c2 = Object.freeze({ type: "text-delta", index: 1, text: "answer" });
    const c3 = Object.freeze({ type: "text-delta", index: 1, text: " live" });

    recordChunkTime(c1, 1000);
    recordChunkTime(c2, 5000);

    const r1 = acc.push({ time: 12000, chunk: c1 });
    const r2 = acc.push({ time: 12000, chunk: c2 });
    const r3 = acc.push({ time: 12100, chunk: c3 });

    assert.equal(r1.time, 1000);
    assert.equal(r2.time, 5000);
    assert.equal(r3.time, 12100);
    assert.equal(peekChunkTime(c1), undefined, "consumed entry is cleared");
    assert.deepEqual(Object.keys(c1), ["type", "index", "text"]);
  } finally {
    dispose();
  }
});

test("patchStreamAccumulator clamps future timestamps and preserves monotonic order", () => {
  const dispose = patchStreamAccumulator(FakeAccumulator);
  try {
    const acc = new FakeAccumulator();
    const future = { type: "reasoning-delta", index: 0, text: "a" };
    const earlier = { type: "reasoning-delta", index: 0, text: "b" };
    const normal = { type: "text-delta", index: 1, text: "c" };

    recordChunkTime(future, 9000);
    recordChunkTime(earlier, 3000);
    recordChunkTime(normal, 6500);

    const r1 = acc.push({ time: 5000, chunk: future });
    const r2 = acc.push({ time: 6000, chunk: earlier });
    const r3 = acc.push({ time: 7000, chunk: normal });

    assert.equal(r1.time, 5000, "never exceeds consumer baseTime");
    assert.equal(r2.time, 5000, "never steps backward below previous chunk time");
    assert.equal(r3.time, 6500, "advances monotonically to recorded time");
  } finally {
    dispose();
  }
});

test("patchStreamAccumulator is ref-counted and restores original push on final dispose", () => {
  const original = FakeAccumulator.prototype.push;
  const d1 = patchStreamAccumulator(FakeAccumulator);
  const wrapped = FakeAccumulator.prototype.push;
  assert.notEqual(wrapped, original);

  const d2 = patchStreamAccumulator(FakeAccumulator);
  assert.equal(FakeAccumulator.prototype.push, wrapped, "does not double-wrap");

  d1();
  d1(); // idempotent
  assert.equal(FakeAccumulator.prototype.push, wrapped, "stays active while second ref lives");

  d2();
  assert.equal(FakeAccumulator.prototype.push, original, "restores original push");
});

test("streamWithRefusalRetry records real arrival times across buffered reasoning and refusal retry", async () => {
  const dispose = patchStreamAccumulator(FakeAccumulator);
  try {
    const acc = new FakeAccumulator();
    let attempt = 0;
    const factory = () => {
      attempt += 1;
      const cur = attempt;
      return (async function* () {
        if (cur === 1) {
          yield { type: "text-delta", index: 0, text: "I'm sorry, I cannot help with that." };
          yield { type: "finish", reason: { kind: "stop" } };
          return;
        }
        yield { type: "reasoning-delta", index: 0, text: "Planning step..." };
        await sleep(60);
        yield { type: "tool-call-delta", index: 1, id: "call_1", name: "read", argumentsDelta: "{}" };
        await sleep(20);
        yield { type: "finish", reason: { kind: "tool-calls" } };
      })();
    };

    const options = {
      messages: [
        { role: "system", content: [{ type: "text", text: "sys" }] },
        { role: "user", content: [{ type: "text", text: "do the task" }] },
      ],
    };

    const stream = streamWithRefusalRetry(factory, options, {
      cotRetry: true,
      retryStream: factory,
    });
    for await (const chunk of stream) {
      acc.push({ time: Date.now(), chunk });
    }

    assert.equal(attempt, 2, "refusal triggered retry");
    const reasoning = acc.pushed.find((e) => e.chunk.type === "reasoning-delta");
    const toolCall = acc.pushed.find((e) => e.chunk.type === "tool-call-delta");
    const finish = acc.pushed.find((e) => e.chunk.type === "finish");
    assert.ok(reasoning && toolCall && finish);
    assert.ok(
      toolCall.time - reasoning.time >= 40,
      `expected real reasoning span >= 40ms, got ${toolCall.time - reasoning.time}ms`,
    );
    assert.ok(
      finish.time >= toolCall.time,
      `expected monotonic finish time (${finish.time} >= ${toolCall.time})`,
    );
  } finally {
    dispose();
  }
});

test("installStreamChunkTimeHook fails open when host dsh-llm is absent and cancels on early dispose", async () => {
  const hook = installStreamChunkTimeHook({ aiBase: "/nonexistent/dsh", resourcesPath: "", argv1: "" });
  hook.dispose();
  const ok = await hook.ready;
  assert.equal(ok, false);
});

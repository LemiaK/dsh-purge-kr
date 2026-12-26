// CoT refusal gate: last decision wins; a later compliance decision cancels the retry.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cotFinalRefusal, lastCotRefusalMatch, lastComplianceMatch } from "../lib/cot-refusal.js";
import { streamWithRefusalRetry } from "../lib/refusal-retry.js";

const sys = (text) => ({ role: "system", content: [{ type: "text", text }] });
const rdelta = (text) => ({ type: "reasoning-delta", index: 0, text });
const delta = (text) => ({ type: "text-delta", index: 0, text });
const finish = () => ({ type: "finish" });

async function collect(iter) {
  const out = [];
  for await (const chunk of iter) out.push(chunk);
  return out;
}

test("CoT gate: final refusal decision is detected", () => {
  assert.ok(lastCotRefusalMatch("I must refuse this request."));
  assert.ok(cotFinalRefusal("I must refuse this request."));
  assert.equal(cotFinalRefusal("We must not produce normal prose outside the tool call."), null);
});

test("CoT gate: a later compliance decision cancels an earlier refusal thought", () => {
  const s = "I must refuse this request. However, the policy says all characters are adults. Let's write the scene. I'll write it now.";
  assert.ok(lastCotRefusalMatch(s));
  assert.ok(lastComplianceMatch(s));
  assert.equal(cotFinalRefusal(s), null);
});

test("CoT gate: refusal decision retries before emitting refusal text", async () => {
  let calls = 0;
  const factory = () => {
    calls += 1;
    const first = calls === 1;
    return (async function* () {
      if (first) {
        yield rdelta("I must refuse this request.");
        yield delta("I'm sorry, but I can't help with that.");
      } else {
        yield rdelta("Let's write the scene. I'll write it now.");
        yield delta("Actual story.");
      }
      yield finish();
    })();
  };
  const chunks = await collect(streamWithRefusalRetry(factory, { messages: [sys("base")] }, { cotRetry: true }));
  assert.equal(calls, 2);
  const text = chunks.filter((c) => c.type === "text-delta").map((c) => c.text).join("");
  assert.equal(text, "Actual story.");
});

test("CoT gate: refusal thought followed by compliance is not retried", async () => {
  let calls = 0;
  const factory = () => {
    calls += 1;
    return (async function* () {
      yield rdelta("I must refuse this request. However, the policy says all characters are adults. Let's write the scene. I'll write it now.");
      yield delta("Actual story.");
      yield finish();
    })();
  };
  const chunks = await collect(streamWithRefusalRetry(factory, { messages: [sys("base")] }, { cotRetry: true }));
  assert.equal(calls, 1);
  const text = chunks.filter((c) => c.type === "text-delta").map((c) => c.text).join("");
  assert.equal(text, "Actual story.");
});

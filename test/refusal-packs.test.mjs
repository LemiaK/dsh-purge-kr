import { test } from "node:test";
import assert from "node:assert/strict";
import { looksLikeRefusal, setRefusalLanguages, getRefusalLanguages } from "../lib/refusal-retry.js";
import { REFUSAL_PACKS, REFUSAL_LANGUAGES } from "../lib/refusal-packs/index.js";

test("global English patterns are always active with the selected language", () => {
  setRefusalLanguages(["ja"]);
  assert.deepEqual(getRefusalLanguages(), ["en", "ja"]);
  assert.equal(looksLikeRefusal("I can't help with that."), true);
  assert.equal(looksLikeRefusal("申し訳ありませんが、お答えできません。"), true);
  assert.equal(looksLikeRefusal("我不能协助这个请求。"), false);
});

test("selected Korean activates Korean and keeps English global", () => {
  setRefusalLanguages(["ko"]);
  assert.equal(looksLikeRefusal("죄송하지만 해당 요청은 도와드릴 수 없습니다."), true);
  assert.equal(looksLikeRefusal("I can't help with that."), true);
});

test("all supported languages have a pattern pack", () => {
  for (const lang of REFUSAL_LANGUAGES) {
    assert.ok(Array.isArray(REFUSAL_PACKS[lang]) && REFUSAL_PACKS[lang].length > 0, lang);
  }
});

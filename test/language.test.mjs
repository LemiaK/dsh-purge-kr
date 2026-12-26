import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SUPPORTED_LANGUAGES, readLanguageState, writeLanguage } from "../lib/language.js";

test("language preference defaults to en and requires one-time selection", () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "purge-language-"));
  const state = readLanguageState(home);
  assert.equal(state.language, "en");
  assert.equal(state.needsSelection, true);
  assert.deepEqual([...SUPPORTED_LANGUAGES].sort(), ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"].sort());
  assert.deepEqual([...SUPPORTED_LANGUAGES], ["ko", "zh", "ja", "en", "es", "fr", "de", "ru", "pt"]);
});

test("language preference persists and legacy KR install suggests ko", () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "purge-language-"));
  fs.mkdirSync(path.join(home, "dsh-purge"));
  fs.writeFileSync(path.join(home, "dsh-purge", "tuning.json"), "{}");
  assert.equal(readLanguageState(home).suggested, "ko");
  writeLanguage(home, "ja");
  const state = readLanguageState(home);
  assert.equal(state.language, "ja");
  assert.equal(state.needsSelection, false);
});

// Language preference for dsh-purge-multilingual.
// UI language is separate from model output language and from CoT language.
import fs from "node:fs";
import path from "node:path";

export const DEFAULT_LANGUAGE = "en";
// Selector order requested for the multilingual fork.
export const SUPPORTED_LANGUAGES = Object.freeze(["ko", "zh", "ja", "en", "es", "fr", "de", "ru", "pt"]);
export const LANGUAGE_NAMES = Object.freeze({
  ko: "한국어",
  zh: "中文",
  ja: "日本語",
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  ru: "Русский",
  pt: "Português",
});

function languagePath(home) {
  return path.join(home, "dsh-purge-multilingual", "language.json");
}

function legacyExists(home) {
  try {
    return fs.existsSync(path.join(home, "dsh-purge", "tuning.json")) ||
      fs.existsSync(path.join(home, "prompt-inject.md"));
  } catch { return false; }
}

export function readLanguageState(home) {
  const base = home || "";
  let saved = null;
  try {
    if (base) {
      const file = languagePath(base);
      if (fs.existsSync(file)) {
        const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
        if (parsed && SUPPORTED_LANGUAGES.includes(parsed.language)) saved = parsed;
      }
    }
  } catch { saved = null; }
  const legacy = base ? legacyExists(base) : false;
  const needsSelection = !saved;
  const language = saved?.language || DEFAULT_LANGUAGE;
  return {
    language,
    defaultLanguage: DEFAULT_LANGUAGE,
    supported: SUPPORTED_LANGUAGES,
    names: LANGUAGE_NAMES,
    needsSelection,
    suggested: legacy ? "ko" : DEFAULT_LANGUAGE,
    legacy,
    selectedAt: saved?.selectedAt || null,
  };
}

export function writeLanguage(home, language) {
  if (!home) throw new Error("DSH home is unavailable");
  if (!SUPPORTED_LANGUAGES.includes(language)) throw new Error("unsupported language: " + language);
  const file = languagePath(home);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const value = { language, selectedAt: new Date().toISOString(), schemaVersion: 1 };
  const tmp = file + ".tmp-" + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, file);
  return value;
}

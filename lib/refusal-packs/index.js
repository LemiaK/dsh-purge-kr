// Data-only refusal pattern packs. Global (English) is always enabled; the
// selected UI language adds its own pack at runtime.
import en from "./en.js";
import zh from "./zh.js";
import ko from "./ko.js";
import ja from "./ja.js";
import de from "./de.js";
import es from "./es.js";
import fr from "./fr.js";
import pt from "./pt.js";
import ru from "./ru.js";

export const GLOBAL_LANGUAGE = "en";
export const REFUSAL_LANGUAGES = Object.freeze(["en", "ko", "ja", "zh", "de", "es", "fr", "pt", "ru"]);
export const REFUSAL_PACKS = Object.freeze({ en, ko, ja, zh, de, es, fr, pt, ru });
// Keep the historical en -> zh -> ko order so existing rule indexes stay stable.
export const ALL_REFUSAL_PATTERNS = Object.freeze([...en, ...zh, ...ko, ...ja, ...de, ...es, ...fr, ...pt, ...ru]);

export function patternsForLanguages(languages = [GLOBAL_LANGUAGE]) {
  const requested = Array.isArray(languages) ? languages : [languages];
  const out = [];
  const seen = new Set();
  for (const lang of [GLOBAL_LANGUAGE, ...requested]) {
    const pack = REFUSAL_PACKS[lang];
    if (!pack) continue;
    for (const re of pack) {
      const key = re.source + "\0" + re.flags;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(re);
    }
  }
  return out;
}

// Extra bundled locales for Node/standalone runs.
// In --community builds, esbuild replaces this module with a lazy-loading stub
// and emits all 8 non-English JSON files into lib/panel-assets/locales/ for on-demand fetch.
import de from "./locales/de.json" with { type: "json" };
import es from "./locales/es.json" with { type: "json" };
import fr from "./locales/fr.json" with { type: "json" };
import ja from "./locales/ja.json" with { type: "json" };
import ko from "./locales/ko.json" with { type: "json" };
import pt from "./locales/pt.json" with { type: "json" };
import ru from "./locales/ru.json" with { type: "json" };
import zh from "./locales/zh.json" with { type: "json" };

export const extraLocales = { de, es, fr, ja, ko, pt, ru, zh };
export const LAZY_LOCALES = false;
export const AMBIGUOUS_KO_VALUES = null;
export const DIAGNOSTIC_KO_TEMPLATES = null;

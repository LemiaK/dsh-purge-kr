// UI derived from YuJunZhiXue/dsh-purge 1.1.71 (MIT). See LICENSE.
import enLocale from "./locales/en.json" with { type: "json" };
import {
  extraLocales,
  LAZY_LOCALES,
  AMBIGUOUS_KO_VALUES,
  DIAGNOSTIC_KO_TEMPLATES,
} from "./locales-extra.js";

export const NS = "settings.dsh-purge-panel";

// Selector order requested for the multilingual fork.
export const PANEL_LANGUAGES = [
  "ko",
  "zh",
  "ja",
  "en",
  "es",
  "fr",
  "de",
  "ru",
  "pt",
];
export const PANEL_LANGUAGE_NAMES = {
  ko: "한국어",
  zh: "中文",
  ja: "日本語",
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  ru: "Русский",
  pt: "Português",
};

export const ko = extraLocales.ko || {};
export const en = enLocale;

const panelLocales = {
  en: enLocale,
  ...extraLocales,
};

const localeListeners = new Set();
const pendingLocaleFetches = new Map();
let localeFetcher = null;

function localeCacheKey(lang) {
  const ver =
    typeof __PANEL_VERSION__ !== "undefined" ? __PANEL_VERSION__ : "dev";
  return `dsh-purge-locale:${ver}:${lang}`;
}

function hydrateCachedLocale(lang) {
  if (!LAZY_LOCALES || panelLocales[lang]) return Boolean(panelLocales[lang]);
  try {
    const raw = languageStore?.getItem(localeCacheKey(lang));
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      panelLocales[lang] = parsed;
      return true;
    }
  } catch {}
  return false;
}

function notifyLocaleListeners() {
  for (const fn of localeListeners) {
    try {
      fn(panelLanguage);
    } catch {}
  }
}

export function subscribeLanguage(fn) {
  localeListeners.add(fn);
  return () => localeListeners.delete(fn);
}

export function setLocaleFetcher(fn) {
  localeFetcher = typeof fn === "function" ? fn : null;
  if (LAZY_LOCALES && !panelLocales[panelLanguage]) {
    ensureLanguageLoaded(panelLanguage).catch(() => {});
  }
}

export async function ensureLanguageLoaded(language) {
  const lang = PANEL_LANGUAGES.includes(language) ? language : "en";
  if (panelLocales[lang]) return panelLocales[lang];
  if (hydrateCachedLocale(lang)) {
    notifyLocaleListeners();
    return panelLocales[lang];
  }
  if (!LAZY_LOCALES || !localeFetcher) return null;
  if (pendingLocaleFetches.has(lang)) return pendingLocaleFetches.get(lang);
  const task = Promise.resolve()
    .then(() => localeFetcher(lang))
    .then((dict) => {
      if (dict && typeof dict === "object" && !Array.isArray(dict)) {
        panelLocales[lang] = dict;
        try {
          languageStore?.setItem(localeCacheKey(lang), JSON.stringify(dict));
        } catch {}
        notifyLocaleListeners();
        return dict;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      pendingLocaleFetches.delete(lang);
    });
  pendingLocaleFetches.set(lang, task);
  return task;
}

const forcedLanguage =
  globalThis.__PURGE_LANGUAGE_OVERRIDE__ ??
  globalThis.window?.__PURGE_LANGUAGE_OVERRIDE__;
let storedLanguage = null;
const languageStore =
  globalThis.window?.localStorage ?? globalThis.localStorage;
try {
  storedLanguage = languageStore?.getItem("dsh-purge-language");
} catch {}
let panelLanguage = PANEL_LANGUAGES.includes(forcedLanguage)
  ? forcedLanguage
  : PANEL_LANGUAGES.includes(storedLanguage)
    ? storedLanguage
    : "en";

hydrateCachedLocale(panelLanguage);

export function setLanguage(language) {
  panelLanguage = PANEL_LANGUAGES.includes(language) ? language : "en";
  try {
    languageStore?.setItem("dsh-purge-language", panelLanguage);
  } catch {}
  hydrateCachedLocale(panelLanguage);
  if (LAZY_LOCALES && !panelLocales[panelLanguage] && localeFetcher) {
    ensureLanguageLoaded(panelLanguage).catch(() => {});
  }
  notifyLocaleListeners();
}
export function getLanguage() {
  return panelLanguage;
}

function interpolate(text, vars) {
  if (!vars) return text;
  return String(text).replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? String(vars[name]) : match,
  );
}

// 안내 문구를 만들 때 알려진 서버 오류만 먼저 현지화한다. 알 수 없는 원문 오류는 그대로 둔다.
function withDiagnosticErrors(bind, key, vars) {
  if (
    typeof vars?.error === "string" &&
    Object.hasOwn(en, key) &&
    en[key].includes("{error}")
  )
    vars = { ...vars, error: diagnosticText(vars.error) };
  return bind(key, vars);
}

// 호스트가 넘긴 번역이 없거나 키를 그대로 돌려주면 패널 사전으로 돌아간다.
let bound;

function render(key, vars) {
  const hit = bound?.(key, vars);
  if (hit && hit !== key)
    // 호스트가 이미 값을 채워 돌려줬으면 두 번 펼치지 않는다.
    return hit === bound(key) ? interpolate(hit, vars) : hit;
  const dict = panelLocales[panelLanguage] || panelLocales.en;
  return interpolate(
    dict[key] ?? panelLocales.en[key] ?? ko[key] ?? en[key] ?? key,
    vars,
  );
}

export function translate(key, vars) {
  return withDiagnosticErrors(render, key, vars);
}

export let currentTranslate = translate;

export function setTranslate(t) {
  // 우리 기본 번역기를 다시 넘기는 호출은 이미 걸린 호스트 바인딩을 지우지 않는다.
  if (t === translate || t === currentTranslate) return;
  bound = typeof t === "function" ? t : undefined;
  currentTranslate = translate;
}

export function useT() {
  return translate;
}

export function compatibilityLevelText(t, level) {
  const key = "compat.level." + (level || "unknown");
  const hit = t(key);
  const dict = panelLocales[panelLanguage] || panelLocales.en;
  return hit && hit !== key
    ? hit
    : dict[key] || panelLocales.en[key] || ko[key] || level || t("unknown");
}

// 알려진 서버 메시지만 맞춘다. 경로·오류 상세·새 진단 문구는 그대로 둔다.
const diagnosticSource = DIAGNOSTIC_KO_TEMPLATES || ko;
const diagnosticKeys = Object.keys(diagnosticSource).filter((key) =>
  key.startsWith("diagnostic."),
);
const exactDiagnostics = new Map();
const koValueKeys = new Map();
for (const [key, value] of Object.entries(ko)) {
  if (typeof value !== "string" || !value) continue;
  const keys = koValueKeys.get(value);
  if (!keys) koValueKeys.set(value, [key]);
  else if (!keys.includes(key)) keys.push(key);
}
function bundledLocaleValue(language, key) {
  const dict = panelLocales[language] || panelLocales.en;
  return dict[key] ?? panelLocales.en[key] ?? ko[key] ?? en[key] ?? key;
}
function sameInEveryLocale(value, keys) {
  if (AMBIGUOUS_KO_VALUES) return !AMBIGUOUS_KO_VALUES.has(value);
  for (const language of Object.keys(panelLocales)) {
    const first = bundledLocaleValue(language, keys[0]);
    if (keys.some((key) => bundledLocaleValue(language, key) !== first))
      return false;
  }
  return true;
}
// A Korean value can belong to several keys (for example "읽기 실패" is both
// diagnostic.readFailed and file.unreadable). Diagnostic keys always win so
// server messages keep their established wording. Other collisions are mapped
// only when every candidate renders identically in every bundled locale;
// ambiguous UI labels stay untouched instead of guessing a wrong key.
const koValueToKey = new Map();
for (const [value, keys] of koValueKeys) {
  const diagnostic = keys.find((key) => key.startsWith("diagnostic."));
  if (diagnostic) koValueToKey.set(value, diagnostic);
  else if (keys.length === 1 || sameInEveryLocale(value, keys))
    koValueToKey.set(value, keys[0]);
}
const diagnosticPatterns = [];
// 임의 텍스트가 들어갈 수 있는 자리는 불투명 경로와 오류 상세뿐이다.
const literal = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const unknownVersionText =
  diagnosticSource["diagnostic.unknownVersion"] || "누락/미확인";
const unknownVersion = literal(unknownVersionText);
const diagnosticFields = {
  dir: "runtime/(?:cli/)?bin",
  code: "[A-Za-z0-9_-]+",
  modes: "[a-z_]+(?:\\|[a-z_]+)*",
  path: "[\\s\\S]+",
  detail: "[\\s\\S]+",
  reason: "[\\s\\S]+",
  agent: "(?:" + unknownVersion + "|[\\w.+-]+)",
  prompt: "(?:" + unknownVersion + "|[\\w.+-]+)",
};
// A separately updated panel can still receive the older backend wording.
const diagnosticTemplates = diagnosticKeys.map((key) => [
  key,
  diagnosticSource[key],
]);
diagnosticTemplates.push(
  [
    "diagnostic.mixed",
    "호스트 컴포넌트 버전이 일치하지 않습니다(agent-loop와 system-prompt 버전 다름): 패치 표대로 기록하며 항목별 상태를 기준으로 합니다. 설치를 고치는 편이 좋습니다.",
  ],
  [
    "diagnostic.missing",
    "호스트 디렉터리를 찾지 못했습니다. 진단에서 데스크톱 배포 방식, 실행 진입점 및 profile을 확인하세요. Tauri 관리형 코어와 Electron 아카이브는 서로 다른 레이아웃을 사용합니다.",
  ],
  [
    "diagnostic.kernel",
    "DSH {version} 커널 버전은 항목별 회귀를 통과했습니다. 다만 {family} 호스트 계열의 전체 설치와 패키지 교체 경로는 검증되지 않아 회귀 완료 버전으로 보고하지 않습니다. 적용은 가능하며 쓰기 전에 백업하고 결과는 항목별 진단으로 확인합니다.",
  ],
  [
    "diagnostic.untested",
    "DSH {version} 은 검증 목록에 없습니다: 적용할 수 있으며 쓰기 전에 백업합니다. 적용 후 항목별 진단에서 앵커 드리프트를 확인하세요.",
  ],
  [
    "diagnostic.archive",
    "현재 서비스가 app.asar 아카이브에서 실행 중입니다; 이 증거만으로는 언팩 디렉터리의 내용이 로드되었다고 볼 수 없습니다.",
  ],
);
for (const [key, template] of diagnosticTemplates) {
  if (!template.includes("{")) {
    exactDiagnostics.set(template, key);
    continue;
  }
  const parts = template.split(/\{(\w+)\}/);
  const source = parts
    .map((part, i) => {
      if (i % 2 === 0) return literal(part);
      return "(?<" + part + ">" + (diagnosticFields[part] ?? "[\\w.+-]+") + ")";
    })
    .join("");
  diagnosticPatterns.push([key, new RegExp("^" + source + "$")]);
}

const cliReasons = new Set([
  "diagnostic.invalidJson",
  "diagnostic.readFailed",
  "diagnostic.wrongPackage",
  "diagnostic.noVersion",
  "diagnostic.incomplete",
]);

// 호스트가 언어를 바꿔도 같은 문구를 다시 만들 수 있어야 한다. 번역이 없으면 원문 규약으로 돌아간다.
function diagnosticLabel(key, params) {
  return render(key, params);
}

function diagnosticPart(message) {
  const exact = exactDiagnostics.get(message);
  if (exact) return diagnosticLabel(exact);
  for (const [key, pattern] of diagnosticPatterns) {
    const params = pattern.exec(message)?.groups;
    if (!params) continue;
    const reasonKey = exactDiagnostics.get(params.reason);
    if (cliReasons.has(reasonKey)) params.reason = diagnosticLabel(reasonKey);
    for (const field of ["agent", "prompt"]) {
      if (params[field] === unknownVersionText)
        params[field] = diagnosticLabel("diagnostic.unknownVersion");
    }
    return diagnosticLabel(key, params);
  }
}

const layoutKeys = new Set([
  "diagnostic.unreadable",
  "diagnostic.different",
  "diagnostic.target",
  "diagnostic.runtime",
  "diagnostic.archive",
  "diagnostic.unpacked",
]);

// host-layout 은 진입점 안내와 선택적 런타임 경고를 공백으로 이어 붙인다.
const joinedNotice =
  / (?=runtime\/(?:cli\/)?bin |이전 app\/runtime |app\/runtime 정션을 )/;

export function diagnosticText(message) {
  if (typeof message !== "string") return message;
  const exactKey = koValueToKey.get(message);
  if (exactKey) return render(exactKey);
  const parts = message.split(joinedNotice);
  if (parts.length > 1 && layoutKeys.has(exactDiagnostics.get(parts[0]))) {
    const translated = parts.map(diagnosticPart);
    return translated.includes(undefined) ? message : translated.join(" ");
  }
  return diagnosticPart(message) ?? message;
}

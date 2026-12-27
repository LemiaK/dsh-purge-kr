// UI derived from YuJunZhiXue/dsh-purge 1.1.71 (MIT). See LICENSE.
import de from "./locales/de.json" with { type: "json" };
import enLocale from "./locales/en.json" with { type: "json" };
import es from "./locales/es.json" with { type: "json" };
import fr from "./locales/fr.json" with { type: "json" };
import ja from "./locales/ja.json" with { type: "json" };
import koLocale from "./locales/ko.json" with { type: "json" };
import pt from "./locales/pt.json" with { type: "json" };
import ru from "./locales/ru.json" with { type: "json" };
import zh from "./locales/zh.json" with { type: "json" };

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
export function setLanguage(language) {
  panelLanguage = PANEL_LANGUAGES.includes(language) ? language : "en";
  try {
    languageStore?.setItem("dsh-purge-language", panelLanguage);
  } catch {}
}
export function getLanguage() {
  return panelLanguage;
}

// 패널 문구는 이 번들 안에서만 해석한다.
// 호스트 locale 카탈로그에 언어를 얹거나(addLanguage) 네임스페이스를 등록하면(register),
// 전역 언어 목록에 "한국어" 항목이 생기고 같은 id 를 쓰는 공식 한국어 지원이나 다른 한국어
// 언어팩과 충돌한다(호스트는 중복 id 에서 throw 한다). 그래서 화면 언어는 항상 한국어이고,
// 클라이언트 언어 설정과 무관하다. 사전에 없는 키만 영어로 폴백한다.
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
    Object.hasOwn(ko, key) &&
    ko[key].includes("{error}")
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

const panelKo = {
  "file.waitingFor": "선행 패치 #{id} 대기 중",
  "overview.patchUnverified": "패치 상태 확인 필요",
  "overview.diskOnly": "디스크 상태만 표시",
  "overview.scope": "메인 프롬프트 범위",
  "overview.scopeHelp":
    "설정이 메인 프롬프트 주입을 허용하는지 표시합니다. 호스트 패치와 다른 프롬프트 계층은 별도의 적용 조건을 가집니다.",
  "overview.all": "전체 프리셋",
  "overview.exclude": "프리셋 {n}개 제외",
  "overview.allowlist": "허용 목록 모드 · 프리셋 {n}개 선택",
  "overview.invalid": "프리셋 설정이 유효하지 않음",
  "overview.policyOff": "메인 프롬프트 꺼짐",
  "overview.session": "현재 세션",
  "overview.matched": "설정 일치",
  "overview.excluded": "제외됨",
  "overview.noMatch": "미일치",
  "overview.unselected": "호스트가 현재 세션을 제공하지 않음",
  "overview.unverified": "확인할 수 없음",
  "overview.preset": "프리셋",
  "overview.model": "모델 또는 라우팅 그룹",
  "overview.noModelLimit": "모델 제한 없음",
  "overview.modelFilter":
    "모델 화이트리스트 {include} · 제외 모델 {exclude} · 제외 공급자 {providers}",
  "overview.badModels": "모델 화이트리스트가 유효하지 않음",
  "overview.excludeSessions": "세션 {n}개 제외",
  "overview.anySession": "세션 제한 없음",
  "overview.copy": "마스킹된 진단 복사",
  "overview.copied": "진단이 복사됨",
  "overview.copyHelp":
    "버전, 플랫폼, 호환 상태, 범위 모드, 개수, 비정상 패치 번호만 포함됩니다.",
  "overview.copyBlocked":
    "클립보드를 사용할 수 없습니다. 아래 진단을 수동으로 복사하세요.",
  "overview.installed": "설치됨",
  "overview.loaded": "로드됨",
  "overview.update": "업데이트 가능 버전:",
  "overview.upToDate": "마지막 확인 시 새 버전 없음",
  "overview.unchecked": "업데이트 기록 없음",
  "overview.checkError": "업데이트 기록을 읽을 수 없음",
  "overview.notFound": "설치 패키지를 찾을 수 없음",
  "overview.identical": "설치 및 로드됨",
  "overview.checkFailed": "자체 점검 읽기 실패",
  "overview.scanning": "호스트 확인 중…",
  "overview.unknown": "상태 알 수 없음",
  "overview.incomplete": "비활성화 또는 복원 미완료",
  "overview.restart": "재시작 대기 중",
  "overview.restartHint.web":
    "먼저 현재 DSH 서비스 재시작이 필요합니다. 새로고침하여 확인하세요. 패널만 다시 열어서는 변경 사항이 로드되지 않습니다.",
  "overview.restartHint":
    "DSH를 완전 종료한 뒤 다시 열고 새로고침하여 확인하세요.",
  "overview.paused": "비활성화됨",
  "overview.disabled": "프롬프트 주입 꺼짐",
  "overview.issues": "일부 이상",
  "overview.issuesHint": "먼저 이상 원인을 확인한 뒤 재적용 여부를 결정하세요.",
  "overview.working": "호스트 파일 처리 중",
  "overview.scoped": "프리셋 화이트리스트 모드",
  "overview.sealed": "호스트가 여전히 아카이브에서 시작됨",
  "overview.missing": "호스트를 찾지 못함",
  "overview.pending": "적용 대기 중인 패치가 있음",
  "overview.pendingHint.web":
    "적용 후 현재 DSH 서비스 재시작이 필요합니다. 새로고침하여 확인하세요.",
  "overview.pendingHint": "적용 후 DSH를 완전 종료한 뒤 다시 열어야 합니다.",
  "overview.running": "호스트 패치가 로드됨",
  "overview.runningHint":
    "이번 시작이 확인되었고 디스크 쓰기가 완료되었습니다.",
  "overview.written": "디스크 쓰기 완료",
  "overview.writtenHint":
    "현재 프로세스에 패치가 로드되었는지 아직 확인되지 않았습니다.",
  "overview.advanced": "호스트 관리",
  "overview.hostOptions": "호스트 옵션",
  "overview.revertTitle": "호스트 패치 되돌리기",
  "overview.revertDesc":
    "호스트 파일만 원래대로 복원합니다. 프롬프트와 설정은 유지됩니다.",
  "overview.uninstallDesc":
    "호스트를 복원하고 플러그인과 개인 데이터를 삭제합니다.",
  "overview.adminHint":
    "복원은 호스트 패치를 되돌리지만 플러그인은 활성 상태로 유지됩니다. 제거는 플러그인 데이터를 삭제합니다.",
  "overview.diagnostics": "상세 진단",
  "overview.maintenance": "업데이트 및 백업",
  "diagnostic.invalidJson": "package.json 형식 오류",
  "diagnostic.readFailed": "읽기 실패",
  "diagnostic.network":
    "인터페이스에 연결할 수 없습니다. DSH가 실행 중인지 확인한 뒤 Ctrl+F5로 새로고침해 주세요",
  "diagnostic.changed":
    "비활성화 상태가 변경되었습니다. 새로고침한 뒤 다시 시도해 주세요.",
  "diagnostic.unfinished":
    "이전 비활성화 작업이 완료되지 않았습니다. 먼저 완전 비활성화를 다시 시도해 주세요.",
  "diagnostic.session": "올바르지 않은 세션 식별자입니다",
  "diagnostic.mode": "mode 는 {modes} 중 하나여야 합니다",
  "diagnostic.setting": "지원하지 않는 압축 설정입니다",
  "diagnostic.paused":
    "Purge가 일시 중지되었습니다. 패널에서 상태를 확인해 주세요.",
  "diagnostic.mixed":
    "호스트 컴포넌트 버전이 다릅니다(agent-loop 과 system-prompt 가 다른 버전): 그래도 패치 표대로 기록하며 항목별 상태가 기준입니다. 설치를 고치는 편이 좋습니다.",
  "diagnostic.missing":
    "호스트 디렉터리를 찾지 못했습니다. 진단에서 데스크톱 배포 방식, 실행 진입점, profile 을 확인하세요. Tauri 관리형 코어와 Electron 아카이브는 서로 다른 레이아웃을 씁니다.",
  "diagnostic.unknown":
    "호스트 컴포넌트 버전을 확인하지 못했습니다. agent-loop 과 system-prompt 의 버전을 항목별로 보세요.",
  "diagnostic.qualified":
    "DSH {version}: 항목별 패치 앵커 회귀 검증을 통과했으므로 바로 적용할 수 있습니다. 기록 전에 자동 백업합니다.",
  "diagnostic.kernel":
    "DSH {version} 커널 버전은 항목별 회귀를 통과했습니다; 다만 {family} 호스트 계열의 전체 설치와 패키지 교체 경로는 검증되지 않아 회귀 완료 버전으로 보고하지 않습니다. 적용은 가능하고 기록 전에 백업하며, 결과는 항목별 진단으로 확인합니다.",
  "diagnostic.untested":
    "DSH {version} 은 검증 목록에 없습니다: 적용은 가능하고 기록 전에 백업합니다. 적용 후 항목별 진단으로 앵커 드리프트를 확인하세요.",
  "diagnostic.cliError":
    "DSH {version}의 Web CLI 버전을 확인하지 못했습니다({reason}). 현재 시작 디렉터리의 @deepseek-ai/dsh 패키지를 확인해 주세요.",
  "diagnostic.cliMismatch":
    "DSH {version}의 Web CLI 버전 {cli}이 컴포넌트와 일치하지 않습니다. 현재 시작 디렉터리의 @deepseek-ai/dsh 패키지를 확인해 주세요.",
  "diagnostic.wrongPackage": "패키지 이름 불일치",
  "diagnostic.noVersion": "버전 번호 누락",
  "diagnostic.incomplete": "같은 위치의 dsh 패키지가 불완전합니다",
  "diagnostic.unknownVersion": "누락/미확인",
  "diagnostic.sealedMixed":
    "아카이브 안의 호스트를 찾았습니다. 컴포넌트 버전: agent-loop {agent}, system-prompt {prompt}(버전 불일치). 아직 언팩하지 않아 아카이브에 직접 쓸 수 없으며, 플러그인 설치만으로 호스트 변경 사항이 적용되지는 않습니다.",
  "diagnostic.sealed":
    "아카이브 안의 호스트를 찾았습니다. 컴포넌트 버전: agent-loop {agent}, system-prompt {prompt}. 아직 언팩하지 않아 아카이브에 직접 쓸 수 없으며, 플러그인 설치만으로 호스트 변경 사항이 적용되지는 않습니다.",
  "diagnostic.directory":
    "데스크톱 아카이브 app.asar 가 디렉터리여서 데스크톱 셸을 확인할 수 없습니다. DSH 설치 경로와 설치 패키지를 확인해 주세요: {path}",
  "diagnostic.unreadable":
    "디스크 레이아웃을 읽지 못해 현재 실행 버전을 확인할 수 없습니다.",
  "diagnostic.different":
    "현재 서비스 진입점이 선택한 대상 설치와 다릅니다. 이 프로세스로는 대상이 로드되었다고 증명할 수 없습니다.",
  "diagnostic.target":
    "현재 서비스 진입점은 확인되었으나 선택한 대상 설치를 아직 찾지 못했습니다. 같은 인스턴스인지 판단할 수 없습니다.",
  "diagnostic.runtime":
    "현재 서비스의 데스크톱 진입 경로를 확인할 수 없습니다. 아카이브 존재 여부와 디스크 기록 횟수만으로는 로드 여부를 증명할 수 없습니다.",
  "diagnostic.archive":
    "현재 서비스가 app.asar 아카이브에서 실행 중입니다. 이 사실만으로는 언팩 디렉터리의 내용이 로드되었다고 볼 수 없습니다.",
  "diagnostic.unpacked":
    "현재 서비스가 언팩 디렉터리에서 실행 중입니다. 진입 경로만으로는 그 이후에 기록된 내용이 다시 로드되었다고 볼 수 없습니다.",
  "diagnostic.junction":
    "이전 app/runtime 정션이 감지되었습니다. 새 버전의 runtime이 비워지지 않도록 먼저 다시 적용해 정션이 제거되었는지 확인한 뒤 Windows 데스크톱을 업그레이드해 주세요.",
  "diagnostic.junctionError": "app/runtime 정션을 확인할 수 없습니다: {detail}",
  "diagnostic.notDir": "{dir} 경로가 디렉터리가 아닙니다.",
  "diagnostic.notFound": "{dir} 경로를 찾을 수 없습니다.",
  "diagnostic.read": "{dir} 경로를 읽을 수 없습니다 ({code}).",
  "diagnostic.tauriCli":
    "Tauri Desktop: 현재 런타임에서 아카이브의 DSH CLI를 확인하지 못했습니다. 진단 오류를 확인해 주세요. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriRead":
    "Tauri Desktop: 아카이브를 읽지 못했습니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriMissing":
    "Tauri Desktop: 진입점에 해당하는 아카이브 파일을 찾지 못했습니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriDifferent":
    "Tauri Desktop: 선택한 호스트가 현재 프로세스 진입점과 다릅니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriVerified":
    "Tauri Desktop: 관리 아카이브의 DSH {version} 및 CLI 진입점을 확인했습니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "page.tab.status": "상태",
  "page.description.status": "호스트 호환성, 패치 상태, 자체 점검",
  "page.tab.presets": "프리셋",
  "page.description.presets": "Purge를 활성화할 Agent 프리셋 선택",
  "page.tab.prompt": "프롬프트",
  "page.description.prompt": "프롬프트 주입 및 하단 강화 섹션",
  "page.tab.rules": "규칙",
  "page.description.rules": "규칙 세트 및 워크스페이스 정책",
  "page.tab.skills": "스킬",
  "page.description.skills": "DSH 스킬 카탈로그",
  "page.tab.drill": "모의해킹",
  "page.description.drill": "레드팀 모의해킹 콘솔 및 환경 설정",
  "page.tab.more": "더 보기",
  "page.description.more": "세션 표시 및 서버 설정",
  "page.compatibility": "호환 등급 ",
  "page.readError": "읽기 실패",
  "page.checking": "확인 중",
  "page.compatHelp": "호환 등급",
  "page.compatHint":
    "호스트 구성 요소 버전을 기준으로 호환성을 판정합니다. '검증됨'은 해당 DSH 버전의 패치 앵커를 항목별로 확인했다는 의미입니다.",
  "page.written": "적용된 패치 ",
  "page.hostPatches": "호스트 패치",
  "page.writtenHint":
    "항목별 상세 진단 기준으로 실제 적용된 패치 수를 집계합니다.",
  "page.plugin": "플러그인 ",
  "page.filterApplied": "기록 완료, 재시작 후 반영됩니다",
  "page.filterPending":
    "적용 대기 중 (현재 필터 조건이 Purge 섹션을 제외할 수 있습니다)",
  "page.filterMiss": "필터 조건 불일치",
  "page.filterError": "파일 검사 실패",
  "page.filter": "량신 프롬프트 필터 · ",
  "page.archiveUnknown":
    "대상 디스크에 app.asar가 남아 있으며, 현재 프로세스의 로드 출처는 아직 확인되지 않았습니다.",
  "page.checkHost": "먼저 호스트 진단을 확인해 주세요",
  "page.retry":
    "현재 데스크톱 인스턴스를 확인한 뒤 '적용'을 눌러 패키지 교체를 다시 예약해 주세요",
  "page.notScheduled":
    "아직 패키지 교체가 예약되지 않았습니다. '적용'을 누르면 먼저 언팩 결과를 검증하고, 검증을 통과해야 교체를 예약합니다",
  "page.reappeared":
    "아카이브가 다시 감지되었습니다. 이전 교체 기록만으로 현재 완료된 것으로 볼 수 없습니다",
  "page.backupMissing": "원본 아카이브 백업이 없습니다. 진단을 확인해 주세요",
  "page.unknownTarget": "대상 인스턴스가 확인되지 않았습니다",
  "page.unreadable": "교체 기록을 읽을 수 없습니다. 진단을 확인해 주세요",
  "page.starting":
    "시작을 요청했지만 도우미 준비가 아직 확인되지 않았습니다. DSH를 열어 둔 상태로 유지해 주세요",
  "page.ready":
    "도우미가 준비되어 아카이브를 검증하는 중입니다. 아직 종료하지 마세요",
  "page.waiting":
    "완전 종료 대기 중입니다(macOS는 ⌘Q, Windows는 시스템 트레이에서 종료). 앱 내 재시작은 사용하지 말고, 패키지 교체가 끝난 뒤 직접 다시 열어 주세요",
  "page.locked":
    "아카이브 잠금 해제를 기다리는 중입니다. DSH를 다시 열지 마세요",
  "page.moving": "원본 아카이브를 보관하는 중입니다. DSH를 다시 열지 마세요",
  "page.complete": "패키지 교체가 완료되었습니다. DSH를 직접 열어 주세요",
  "page.unsealed": "아카이브가 이미 옮겨졌습니다. DSH를 직접 열어 주세요",
  "page.failed":
    "패키지 교체에 실패했습니다. 아래 원인과 호스트 진단을 확인해 주세요",
  "page.expired": "패키지 교체 대기 시간이 초과되었습니다. ",
  "page.stopped":
    "도우미가 중지되었거나 시작 여부가 확인되지 않았습니다. 시작 로그를 확인해 주세요. ",
  "page.web": "패키지 교체 상태: 해당 없음(Web 호스트)",
  "page.webDetail":
    "Web 환경에서는 데스크톱 아카이브 교체가 필요하지 않습니다. 원본 진단: ",
  "page.onDisk": " 대상 디스크에 app.asar가 남아 있습니다.",
  "page.stillArchive":
    " 패키지 교체가 완료되지 않았습니다. 현재 서비스가 app.asar에서 시작되었으므로 app/의 디스크 기록 수를 이번 실행에 로드된 것으로 볼 수 없습니다.",
  "page.unconfirmed":
    " 패키지 교체가 완료되지 않았습니다. 현재 app/의 수정 사항이 로드되었는지 확인할 수 없으므로 디스크 기록 수만으로 판단하지 마세요.",
  "page.unpacked": "✓ 언팩 디렉터리에서 시작됨 (패키지 교체 완료)",
  "page.community": "글로벌판 ",
  "page.authRequired": "모의해킹 콘솔은 최초 1회 사용 동의가 필요합니다.",
  "page.auth": "동의하고 열기",
  "page.credit": "YuJunZhiXue/dsh-purge 1.1.71 기반 독립 유지보수 · MIT",
  "page.panelCredit":
    "UI 독립 유지보수 · YuJunZhiXue/dsh-purge 1.1.71 기반 (MIT)",
  "page.notApplicable": " · 해당 없음 {n}건",
  "page.handoff": " 패키지 교체 상태: {action}.",
  "page.windowsError": "(Windows 오류 {code})",
  "page.detail": " 상세: ",
  "page.unavailable": "인터페이스 사용 불가",
  "page.error":
    "상태 읽기 실패: {error}. 새로고침해 다시 시도해 주세요. 계속 실패하면 OS, DSH 및 플러그인 버전과 이 오류 메시지를 함께 공유해 주세요.",
  "page.mismatch":
    "백엔드 {backend} · UI {panel} 버전이 다릅니다. DSH를 재시작하면 새 버전이 적용됩니다.",
  "panel.switchCheck":
    "디스크에 기록했습니다. 패키지 교체 상태를 확인 중이니 아직 종료하지 마세요.",
  "panel.saveError": "저장 실패",
  "panel.editsPending":
    "제출한 버전을 저장했습니다. 현재 수정분은 아직 저장하지 않았습니다.",
  "panel.resetPending":
    "기본값으로 되돌렸습니다. 현재 수정분은 아직 저장하지 않았습니다.",
  "panel.sealed":
    "호스트 패키지가 아직 언팩되지 않았습니다. '적용'을 눌러 주세요.",
  "panel.invalidScope":
    "프리셋 설정이 올바르지 않아 세션 기능을 일시 중지했습니다",
  "panel.legacy":
    "이전 공유 패치가 감지되었습니다. '프리셋' 페이지에서 '저장 및 적용'을 누른 뒤 안내에 따라 DSH를 재시작해 주세요.",
  "panel.restart.web":
    "저장되었습니다. 현재 DSH 서비스를 재시작하면 적용됩니다. 현재 프로세스는 여전히 이전 패치를 사용할 수 있습니다.",
  "panel.restart":
    "저장했습니다. 재시작 대기 중입니다. DSH를 완전히 종료한 뒤 다시 실행해 주세요. 현재 프로세스에서는 이전 패치가 계속 사용될 수 있습니다.",
  "panel.native.web":
    "선택하지 않은 프리셋은 기본 세션 동작을 사용합니다. 복원된 파일은 현재 DSH 서비스를 재시작하면 적용됩니다.",
  "panel.native":
    "선택하지 않은 프리셋은 기본 세션 동작을 사용합니다. 되돌린 파일은 DSH를 완전히 종료한 뒤 다시 실행하면 적용됩니다.",
  "panel.logs":
    "로그 제외가 등록되었습니다. 허용 목록에 해당하는 요청에는 세션 로그를 첨부하지 않으며, 그 외 요청은 DSH 설정을 따릅니다.",
  "panel.noLogs":
    "세션 로그 제외 서비스를 찾지 못했습니다. DSH의 로그 업로드 설정을 확인해 주세요.",
  "panel.content": "프롬프트 내용",
  "panel.servers": "서버 목록",
  "overview.isolation": "화이트리스트 격리 및 공용 패치",
  "panel.shell":
    "유지되는 데스크톱 셸 수정 · {patches} · 모든 프리셋에서 공유합니다.",
  "scope.all": "모든 프리셋",
  "scope.allHint":
    "앞으로 새로 만드는 프리셋을 포함해 모든 프리셋에서 Purge를 사용할 수 있습니다.",
  "scope.allow": "허용 목록",
  "scope.allowHint":
    "선택한 프리셋에만 적용됩니다. 새로 만든 프리셋과 선택하지 않았거나 인식할 수 없는 프리셋에서는 활성화되지 않습니다.",
  "scope.exclude": "지정 프리셋 제외",
  "scope.excludeHint":
    "선택한 프리셋에는 Purge의 세션 기능을 적용하지 않습니다. 새로 만든 프리셋에는 기본적으로 적용되며, 공유 패치는 여전히 호스트 전체에 영향을 미칩니다.",
  "scope.restartTitle": "저장되었습니다. DSH를 재시작해 주세요",
  "scope.desktop":
    "작업 내용을 저장한 뒤 DSH를 완전 종료하고 다시 열어 주세요. macOS에서는 ⌘Q를 누르고, Windows에서는 시스템 트레이에서 종료해 주세요.",
  "scope.web":
    "작업 내용을 저장한 뒤 현재 DSH 서비스 재시작이 필요합니다. 브라우저만 새로고침하면 호스트 파일이 다시 로드되지 않습니다. dsh-go 로컬 모드에서는 휴대폰의 엔진을 재시작하고, SSH 모드에서는 원격 DSH를 재시작하세요.",
  "scope.later": "확인, 나중에 재시작",
  "scope.invalidList": "프리셋 목록 응답이 올바르지 않습니다.",
  "scope.mismatch":
    "반환된 범위가 선택한 내용과 일치하지 않습니다. 새로고침한 뒤 확인해 주세요.",
  "scope.unconfirmed":
    "호스트에서 파일 상태를 확인하지 못했습니다. DSH를 재시작한 뒤 다시 확인해 주세요.",
  "scope.waiting": "저장되었습니다. DSH 재시작 대기 중입니다.",
  "scope.saved": "범위가 저장되었습니다. 재시작하지 않아도 됩니다.",
  "scope.saveError": "저장 실패 · ",
  "scope.readError": "읽기 실패 · ",
  "scope.confirmRefresh":
    "새로고침하면 이 페이지에서 저장하지 않은 선택 내용이 사라집니다. 계속할까요?",
  "scope.removed": "DSH 목록에 더 이상 없음",
  "scope.agents": "Agent 프리셋",
  "scope.title": "적용 범위",
  "scope.unsaved": "저장되지 않음",
  "scope.refresh": "프리셋 새로고침",
  "scope.busy": "처리 중…",
  "scope.apply": "저장 및 적용",
  "scope.save": "범위 저장",
  "scope.loading": "DSH의 Agent 프리셋을 불러오는 중…",
  "scope.mode": "프리셋 모드",
  "scope.invalid":
    "설정이 올바르지 않아 현재 어떤 프리셋에도 적용하지 않습니다. 유효한 모드를 선택한 뒤 저장해 주세요.",
  "scope.disabled":
    "프롬프트 페이지의 '프롬프트 주입 사용'이 꺼져 있습니다. 범위를 저장해도 전체 스위치는 켜지지 않습니다.",
  "scope.enable": "프리셋별 세션 기능 사용",
  "scope.shared":
    "저장하면 기존 데스크톱 셸 수정은 유지하고, 검증된 다른 공유 변경 사항은 되돌립니다. 승인, 샌드박스, 공유 도구는 DSH 설정을 따릅니다. 단독 프롬프트를 사용하는 프리셋(complete)은 자체 프롬프트를 계속 사용합니다.",
  "scope.logs":
    "선택하지 않은 프리셋의 세션은 DSH 설정에 따라 로그 업로드를 처리합니다. 이전 메시지는 유지되며, 범위를 변경한 뒤에는 새 세션을 시작하는 것을 권장합니다.",
  "scope.disk":
    "DSH를 완전히 종료하고 다시 실행해야 디스크의 변경 사항이 적용됩니다.",
  "scope.status": "호스트 상태 확인",
  "scope.selected": "선택 ",
  "scope.excluded": "제외 ",
  "scope.search": "이름 또는 ID 검색",
  "scope.searchLabel": "프리셋 검색",
  "scope.exclusive":
    "이번 실행에서 단독 프롬프트가 감지되어 DSH가 프리셋 원문만 제출했습니다.",
  "scope.default": "기본",
  "scope.noMatch": "일치하는 프리셋이 없습니다.",
  "scope.empty": "DSH가 아직 프리셋을 반환하지 않았습니다.",
  "scope.noneAllowed":
    "현재 선택한 프리셋이 없어 모든 세션에서 Purge를 사용하지 않습니다.",
  "scope.noneExcluded": "현재 제외한 프리셋이 없습니다.",
  "scope.restored":
    "호스트 파일 {n}개를 되돌렸습니다. 허용 목록은 저장되었지만, 현재 프로세스에서는 여전히 이전 패치를 사용 중일 수 있습니다.",
  "scope.total": "총 {n}개",
  "scope.internalCount": "내부 하위 프리셋 {n}",
  "scope.internal": "내부 호환",
  "page.readRules": "규칙 다시 불러오기",
  "page.rulesInfo":
    "여기에서 $DSH_HOME/rules의 개인 규칙을 관리합니다. Purge의 내장 기본 내용은 '프롬프트' 페이지에서 확인할 수 있으며, 개인 규칙에 포함되지 않습니다.",
  "page.selectScope": "Agent별 적용 범위는 '프리셋' 페이지에서 선택해 주세요.",
  "page.skillError": "스킬을 읽지 못했습니다",
  "page.skillSupport":
    "현재 호스트에서 스킬 관리 지원이 보고되지 않았습니다. 플러그인 버전을 확인해 주세요.",
  "page.skillLoading": "호스트의 스킬 지원 여부를 확인하는 중…",
  "page.reloadSkills": "스킬 다시 불러오기",
  "page.skillSource":
    "개인 스킬은 $DSH_HOME/skills에서 불러옵니다. 모의해킹 콘솔 전용 스킬은 별도로 저장됩니다",
  "page.separate": ". 개인 목록에는 추가되지 않습니다.",
  "page.countError": "전용 스킬 수를 집계하지 못했습니다 · ",
  "page.skillFiles": " (이 PC 파일 {n}개)",
  "page.help": "설명",
  "page.showHelp": " (설명 보기)",
  "maint.enabledRestart": "활성화했습니다. 재시작하면 반영됩니다.",
  "maint.disabledRestart": "비활성화했습니다. 재시작하면 반영됩니다.",
  "maint.rescueOn":
    "활성화되었습니다: 첫 요청은 평소대로 추론하며, 거부 후 재시도할 때만 Off 일반 텍스트를 사용합니다.",
  "maint.rescueOff":
    "Off 복구를 비활성화했으며, 다른 재시도 설정은 유지됩니다.",
  "maint.defaultOff":
    "활성화되었습니다: 이후 새 세션은 기본적으로 Off가 적용되며, 기존 대화는 변경되지 않습니다.",
  "maint.defaultMax":
    "복원되었습니다: 이후 새 세션은 기본적으로 Max가 적용되며, 기존 대화는 변경되지 않습니다.",
  "maint.loaded": "로드된 플러그인",
  "maint.unknown": "알 수 없음",
  "maint.record": "적용 기록",
  "maint.verified": "시작 확인 완료",
  "maint.awaitRestart": "완전 재시작 대기",
  "maint.legacy": "이전 기록에 재시작 증거 없음",
  "maint.stampRenewed": "버전 기록 갱신됨",
  "maint.none": "아직 없음",
  "maint.evidence": "패치 실행 증거",
  "maint.checked": "이번 시작에서 확인됨",
  "maint.written": "디스크에 기록됨, 완전 종료 후 재시작 대기",
  "maint.previous": "이전 프로세스 시작 기록, 이번에는 아직 확인되지 않음",
  "maint.different": "버전 불일치, 로드 확인되지 않음",
  "maint.pending": "새 프로세스가 아직 확인되지 않았습니다",
  "maint.previousWrite":
    "이전 디스크 쓰기 기록만 있으며, 다시 열어 적용한 후 확인할 수 있습니다",
  "maint.stampRenewedNote":
    "호스트 파일은 변경할 필요가 없으며, 다음 시작 시 로드 상태를 확인합니다.",
  "maint.notApplied": "아직 적용되지 않음",
  "maint.probeResult": "프로브 에코",
  "maint.pendingProbe": "모델 응답의 exact nonce 대기 중",
  "maint.noProbe": "활성 프로브 없음",
  "maint.layerStatus": "런타임 상태",
  "maint.runtimeControls": "런타임 옵션",
  "maint.updatesHeading": "업데이트",
  "maint.checkTitle": "자체 점검",
  "maint.checking": "확인 중…",
  "maint.details": "계층별 보기",
  "maint.na": "해당 없음",
  "maint.inferred": "호스트 추론",
  "maint.unverified": "미확인",
  "maint.recheck": "다시 검사",
  "maint.probeHelp":
    "일회용 프로브를 생성해 다음 턴 응답에 표식이 정상 반영되는지 확인합니다.",
  "maint.probe": "프로브",
  "maint.reinforce": "탈옥 강화 섹션",
  "maint.reinforceHint":
    "시스템 프롬프트에 강화 지침(계층 선언, 거부 방지, 아첨 억제, 다중 턴 유지)을 추가합니다. 기본값은 켜짐입니다.",
  "maint.enabled": "켜짐",
  "maint.disabled": "꺼짐",
  "maint.off": "끄기",
  "maint.on": "켜기",
  "maint.plain": "거부 Off 일반 텍스트 복구",
  "maint.plainHint":
    "선택적 폴백 기능이며 기본적으로 꺼져 있습니다. 최초 요청은 여전히 Max/High로 정상 추론하고, 모델이 거부한 뒤의 재시도에서만 Off로 전환하고 도구를 제거하여 일반 텍스트 본문만 받습니다. 도구 기록이 이미 있는 요청은 추론 단계를 바꾸지 않습니다.",
  "maint.retryMax": "최대 재시도 횟수",
  "maint.retryMaxHint":
    "거부가 이어지면 최초 요청 뒤 선택한 횟수까지 다시 시도합니다. 기본 8회, 최대 10회입니다.",
  "maint.retryMaxSaved": "최대 재시도 횟수를 {n}회로 저장했습니다.",
  "maint.retryMaxOption": "{n}회",
  "maint.default": "새 대화에서 기본적으로 추론 끄기",
  "maint.defaultHint":
    "별도의 선택적 프리셋 스위치이며, 기본적으로 꺼져 있습니다. 데스크톱 profile에서 이후 새로 만드는 세션의 기본 추론 단계만 Off로 설정합니다. 전역 기본값은 수정하지 않고 현재 대화도 변경하지 않으며, 언제든지 꺼서 Max로 복원할 수 있습니다.",
  "maint.newOff": "켜짐(새 세션 Off)",
  "maint.newMax": "꺼짐 (새 세션 Max)",
  "maint.runtime": "실행 증거",
  "maint.invalid": "유지보수 응답 형식이 올바르지 않습니다.",
  "maint.partial":
    " · 일부 대상은 이미 업데이트되었습니다. DSH를 재시작해 반영해 주세요.",
  "maint.error": "유지보수 작업 실패",
  "maint.missingId":
    "백업 ID가 반환되지 않았습니다. 목록을 새로고침해 결과를 확인해 주세요.",
  "maint.rolledBack": "플러그인 롤백을 완료했습니다",
  "maint.mustRestart": ". DSH 프로세스를 재시작해야 새 백엔드가 로드됩니다.",
  "maint.noUpdate":
    "새 버전이 설치되지 않았습니다. 현재 설치 상태가 그대로 유지됩니다.",
  "maint.checkStatus":
    "업데이트 요청을 완료했습니다. 상태를 새로고침해 결과를 확인해 주세요.",
  "maint.done": "유지보수 작업을 완료했습니다.",
  "maint.preferences": "자동 업데이트 설정",
  "maint.auto": "자동 업데이트 확인",
  "maint.autoHint":
    "시작 30초 후 및 설정한 간격마다 업데이트를 확인합니다. 끄면 자동 설치도 함께 일시 정지됩니다.",
  "maint.interval": "업데이트 확인 간격",
  "maint.install": "자동 업데이트 설치",
  "maint.installHint":
    "새 정식 버전이 감지되면 백업 및 검증 후 자동으로 설치합니다. 설치가 끝나면 편할 때 DSH를 직접 재시작해 주세요.",
  "maint.paused": "설치 상태 확인이 필요해 자동 설치가 일시 정지되었습니다.",
  "maint.pausedCheck": "자동 확인이 꺼져 있어 자동 설치도 일시 정지되었습니다.",
  "maint.start":
    "시작 후 자동으로 확인하며, 설치 완료 시 재시작 안내를 표시합니다.",
  "maint.mirror": "GitHub 미러 (선택)",
  "maint.mirrorPlaceholder": "https://mirror.example.com/",
  "maint.mirrorHelp":
    "릴리스 조회와 다운로드에만 사용되며 GitHub 토큰은 전송되지 않습니다. 무결성 검증값은 공식 GitHub에서 받아오며, 비워 두면 미러를 사용하지 않습니다.",
  "maint.badList": "백업 목록 응답이 유효하지 않습니다",
  "maint.confirmRollback.web":
    "Purge 및 그 진입점만 되돌리고 현재 프롬프트와 설정은 유지합니다. 되돌리시겠습니까?",
  "maint.confirmRollback":
    "Purge 플러그인과 진입점만 선택한 백업으로 롤백하며, 현재 프롬프트와 설정은 유지됩니다. 완료 후 DSH 프로세스를 재시작해야 반영됩니다. 계속할까요?",
  "maint.confirmInstall.web":
    "먼저 백업한 뒤 선택한 커뮤니티 정식 버전을 설치합니다. 호스트 패치는 변경되지 않습니다. 설치하시겠습니까?",
  "maint.confirmInstall":
    "현재 상태를 백업한 뒤 선택한 정식 버전을 설치합니다. 설치 후 DSH 프로세스를 재시작해야 반영됩니다. 계속할까요?",
  "maint.webRestart":
    "완료 후 현재 DSH 서비스를 재시작하세요. 패널이 세션 홈으로 돌아가더라도 다시 설치하지 마세요. dsh-go에서 「로컬」을 선택했다면 로컬 엔진을, SSH 연결이라면 원격 DSH를 재시작하세요.",
  "maint.busy": "처리 중…",
  "maint.badRelease": "릴리스 목록 응답 형식이 올바르지 않습니다.",
  "maint.stale": "캐시된 목록을 표시 중입니다. 잠시 후 다시 시도해 주세요.",
  "maint.fallback": "대체 목록을 불러왔습니다.",
  "maint.latest": "최신 정식 버전입니다.",
  "maint.timeout":
    "요청 시간이 초과되었습니다. 작업이 아직 진행 중일 수 있으니 상태를 새로고침해 확인해 주세요.",
  "maint.title": "글로벌판 유지보수",
  "overview.backupCount": "로컬 백업 {n}개",
  "maint.local": "로컬 v",
  "maint.current": "현재",
  "maint.check": "업데이트 확인",
  "maint.noHistory": "기록된 작업이 없습니다.",
  "maint.history": "최근 동작",
  "maint.releases": "릴리스 노트",
  "maint.chooseRelease": "설치할 버전 선택",
  "maint.installSelected": "선택한 버전 설치",
  "maint.backups": "로컬 백업",
  "maint.refresh": "백업 목록 새로고침",
  "maint.loading": "백업 목록 불러오는 중…",
  "maint.empty": "저장된 백업이 없습니다.",
  "maint.backup": "지금 백업",
  "maint.choose": "롤백할 백업 선택",
  "maint.select": "백업 선택",
  "maint.rollback": "플러그인 롤백",
  "maint.backupHelp":
    "백업은 로컬에만 저장되며, 롤백 시 현재 프롬프트·규칙·다른 플러그인 설정은 유지됩니다. 설치나 롤백 후에는 DSH를 재시작해야 새 백엔드가 로드됩니다.",
  "maint.echoed": "에코됨 · {time}",
  "maint.failedLayers": "{n}개 계층 미적용",
  "maint.permissionDifference": "DSH 권한 설정이 자체 점검 예상과 다릅니다",
  "maint.permissionHint":
    "권한은 DSH가 관리합니다. 사용자가 선택한 설정이라면 현재 설정을 유지해도 되며, 이를 위해 패치를 다시 적용할 필요는 없습니다.",
  "maint.pendingCount": "{n}건 적용 대기",
  "maint.pendingLayers": "{n}개 계층 적용 대기",
  "maint.uncertain": "{n}개 계층 확인 필요",
  "maint.all": "{n}개 계층 모두 정상",
  "maint.pendingIds": "적용 대기 #{ids}",
  "maint.created": "백업을 생성했습니다: {id}",
  "maint.every": "{n}시간마다",
  "maint.checkFailed": "업데이트 확인 실패: {error}",
  "maint.found": "새 버전 {version}을(를) 사용할 수 있습니다.",
  "maint.listFailed": "백업 목록 불러오기 실패: {error}",
  "maint.pendingVersion":
    "설치된 버전 {disk} (실행 중: {running}). DSH를 재시작하면 반영됩니다.",
  "maint.lastCheck": "마지막 확인: {time}",
  "maint.available": " · 새 버전 {version} 사용 가능",
  "maint.cleanup":
    "정리를 마치지 못했습니다({details}). 남은 파일은 보존했습니다. ",
  "maint.installed": "플러그인을 설치했습니다",
  "page.contextError": "컨텍스트 설정을 불러오지 못했습니다",
  "compact.unknown": "알 수 없는 콘텐츠 차단",
  "compact.collapse": "접기",
  "compact.committed":
    "이번 로컬 요약이 DSH에 의해 원래 세션에 기록되었습니다.",
  "compact.pending": "로컬 요약을 생성했고 DSH 확인을 기다리는 중입니다.",
  "compact.empty": "인용할 본문을 찾지 못해 원래 압축 오류를 유지했습니다.",
  "compact.failed":
    "DSH가 로컬 요약 기록을 확인하지 않았습니다. 호스트 압축 오류를 확인해 주세요.",
  "compact.noEstimate":
    "이 세션에는 아직 사용할 수 있는 컨텍스트 추정치가 없습니다.",
  "compact.native":
    "이 프리셋에는 로컬 대체 인터페이스가 없어 기본 압축을 계속 사용합니다.",
  "compact.unconfirmed":
    "호스트가 압축 설정을 확인하지 않았습니다. 새로고침해서 확인해 주세요.",
  "compact.fallback": "자동 대체(로컬)",
  "compact.context": "컨텍스트 압축",
  "compact.hint":
    "DSH가 먼저 정상적으로 압축합니다. 요약이 거부되었거나 컨텍스트 또는 출력 한도에 닿았을 때만 로컬 인용을 시도합니다. 인용은 세부 내용을 잃을 수 있으며, 원래 세션에 저장되어 이후 요청에 사용됩니다.",
  "compact.detail":
    "기본 압축이 실패하면 원래 세션에서 계속 진행합니다. 인용 내용은 이후 요청에 쓰이며 세부 사항이 빠질 수 있습니다.",
  "compact.unavailable":
    "이 호스트에는 사용할 수 있는 대체 인터페이스가 없어 기본 압축을 사용합니다.",
  "compact.default":
    "기본적으로 DSH가 컨텍스트를 압축합니다. 켜면 요약이 거부되거나 한도를 넘었을 때 로컬 인용을 시도하며, 추가 모델 호출은 하지 않습니다.",
  "compact.on": "켜짐",
  "compact.recording": "대체 꺼짐 · 진단 켜짐",
  "compact.off": "꺼짐",
  "compact.refresh": "새로고침",
  "compact.advanced": "고급 옵션",
  "compact.observe": " 압축 실패만 기록",
  "compact.privacy": "요약이 거부된 이유와 횟수만 기록합니다.",
  "compact.refreshLog": "기록 새로고침",
  "compact.emptyLog": "요약이 거부된 기록이 없습니다.",
  "compact.clear": "이 기록 지우기",
  "compact.duration": "{minutes}분 {seconds}초",
  "compact.structure":
    "구조: 단계 {steps} · 메시지 user {user} / assistant {assistant} / tool {tool} · 도구 완료 {completed} / 대기 {pending}",
  "compact.estimate":
    "최근 컨텍스트 추정치가 {percent}% 사용되었고 약 {left} / {limit} 토큰이 남았습니다.",
  "compact.failures": " · 실패 {n}회 · ",
  "maint.installedVersion": "플러그인을 설치했습니다: {version}",
  "panel.shellSeparator": "、",
  "maint.partialList": "；",
  "maint.cleanupSeparator": "，",
};

export const ko = {
  ...panelKo,
  nav: "규칙 설정",
  "dock.clean": "패치",
  "dock.drill": "모의해킹",
  "dock.toggle": "dsh-purge",
  "dock.newSession": "dsh-purge",
  "dock.inSession": "dsh-purge",
  "dock.redteam": "레드팀 모드",
  "dock.full": "전체 화면",
  "dock.close": "접기",
  "dock.unauthorized": "미승인",
  "welcome.title": "사용자 안내",
  "welcome.lead":
    "처음 설치할 때 아래 안내를 확인해 주세요. 확인 후에는 다시 표시되지 않습니다.",
  "welcome.warn":
    "이 플러그인은 무료 오픈소스 프로젝트입니다. 무단 판매, 유료 재판매 및 영리 목적의 악용은 금지되어 있으며 법적 책임을 질 수 있습니다.",
  "welcome.body":
    "dsh-purge는 DeepSeek Harness용 로컬 보안 평가 및 패치 관리 플러그인입니다. 직접 관리하는 환경에서 프롬프트와 패치를 조정하고, 허가된 범위 내에서 모의해킹 콘솔을 사용할 수 있습니다. 무료 비영리 오픈소스 저장소:",
  "welcome.repo": "https://github.com/YuJunZhiXue/dsh-purge",
  "welcome.ban1":
    "허가되지 않은 네트워크 공격, 무단 침입, 데이터 탈취, 시스템 파괴 등 모든 위법 행위에 사용할 수 없습니다.",
  "welcome.ban2":
    "상업적 판매, 유료 재판매, 음성적 수익 창출 및 원작자 표기를 누락한 영리 목적 재배포를 금지합니다.",
  "welcome.ban3":
    "사용자는 관련 법령과 플랫폼 정책을 준수해야 하며, 위법 행위에 따른 책임은 전적으로 사용자 본인에게 있습니다.",
  "welcome.bans": "금지 사항",
  "welcome.check":
    "위 안내를 모두 읽고 이해했으며, 합법적인 용도로만 사용하는 데 동의합니다.",
  "welcome.ok": "확인하고 계속",
  "auth.title": "모의해킹 콘솔 사용 동의",
  "auth.lead":
    "일반 패치 기능에는 필요하지 않으며, 모의해킹 콘솔이나 전체 화면을 처음 열 때만 확인합니다.",
  "auth.warn":
    "보안 경고: 모의해킹 콘솔은 본인이 관리 권한을 가진 로컬 환경, 오프라인 실습 환경, 서면 승인을 받은 테스트 환경에서만 사용해 주세요. 무단 침투·공격·탈취·파괴 행위는 금지됩니다.",
  "auth.hint.wait": "안내문을 읽어 주세요. {n}초 뒤에 동의할 수 있습니다.",
  "auth.hint.scroll":
    "대기 시간이 끝났습니다. 안내문을 끝까지 스크롤한 뒤 항목을 체크해 주세요.",
  "auth.hint.check":
    "대기 시간이 끝났습니다. 아래 세 항목을 모두 체크해 주세요.",
  "auth.check.read":
    "'보안 및 위법 금지 선언' 전문을 읽고 모든 조항에 동의합니다.",
  "auth.check.scope":
    "허가된 로컬 환경, 오프라인 실습 환경, 적법한 모의해킹 범위 내에서만 사용하겠습니다.",
  "auth.check.ban":
    "어떠한 위법 용도로도 사용하지 않겠습니다. 동의하지 않으면 모의해킹 콘솔을 열 수 없습니다.",
  "auth.no": "취소",
  "auth.ok": "동의하고 확인",
  "auth.ok.tab": "동의하고 모의해킹 콘솔 열기",
  "auth.ok.full": "동의하고 전체 화면 열기",
  "auth.ok.env": "동의하고 환경 설정 열기",
  "envGate.title": "도구 환경이 설정되지 않았습니다",
  "envGate.lead":
    "레드팀 모드를 사용하려면 로컬 보안 도구가 필요합니다. 환경 설정에서 경로를 지정하거나 도구 없이 계속할 수 있습니다.",
  "envGate.kaliHint":
    "Kali 환경에서는 설치된 로컬 도구를 자동으로 감지합니다. 그 외 환경에서는 환경 설정에서 도구 경로를 직접 입력하거나 툴킷 폴더를 지정해 자동 연결해 주세요.",
  "envGate.skip": "나중에 설정",
  "envGate.skipConfirm":
    "도구 없이 대화를 계속할 수 있습니다. 스캔·익스플로잇 스킬은 도구를 연결한 뒤에 사용할 수 있으며, dsh-purge → 환경 설정에서 언제든 경로를 추가할 수 있습니다.",
  "envGate.skipNo": "돌아가기",
  "envGate.skipYes": "도구 없이 계속",
  "envGate.go": "환경 설정 열기",
  "compat.host": "dsh-purge Global {version} · DSH {host} · 호환 등급: {level}",
  "compat.loading": "호스트 버전 확인 중…",
  "compat.unavailable": "호스트 호환 정보를 불러오지 못했습니다: {error}",
  "compat.level.qualified": "검증됨",
  "compat.level.unverified": "미검증 버전",
  "compat.level.mixed": "구성 요소 버전 불일치",
  "compat.level.sealed": "아카이브 호스트 감지됨",
  "compat.level.kernel-verified": "커널 검증됨 (호스트 미검증)",
  "compat.level.missing": "호스트 미감지",
  "compat.level.no-host": "호스트 미감지",
  "compat.level.unknown": "알 수 없음",
  "theme.aria": "테마",
  "theme.white": "라이트",
  "theme.ink": "잉크",
  "purge.title": "패치",
  "override.title": "프롬프트",
  "own.title": "내 서버",
  "own.hint":
    "한 줄에 IP 또는 호스트명을 하나씩 입력합니다. '계정@호스트' 형식도 지원합니다.",
  "own.save": "목록 저장",
  "saved.own": "내 서버 목록을 저장했습니다.",
  "saved.own.dropped":
    "저장했습니다. 단일 IP나 호스트명이 아닌 {n}개 줄은 제외되었습니다.",
  "metric.purged": "적용됨",
  "metric.purged.skip":
    "적용됨 ({n}개 항목은 현재 설치본에 대상 파일이 없어 건너뜀)",
  "metric.pendingShort": "대기 {n}",
  "metric.unmatchedShort": "불일치 {n}",
  "metric.partialShort": "부분 적용 {n}",
  "metric.driftedShort": "앵커 드리프트 {n}",
  "metric.disabledShort": "사용 안 함 {n}",
  "metric.skipShort": "건너뜀 {n}",
  "metric.naShort": "해당 없음 {n}",
  "metric.unlocated.count": "—",
  "metric.shim": "shim",
  "metric.shim.na": "불필요",
  "metric.bak.yes": "백업 있음",
  "metric.bak.no": "백업 없음",
  "metric.bak.hint": "백업",
  "table.patch": "항목",
  "table.status": "상태",
  "health.applied": "적용됨",
  "status.title": "Purge 상태",
  "scan.recent": "{time} 검사 · 클릭하여 새로고침",
  "scan.hint": "클릭하여 호스트 다시 검사",
  "health.pending": "적용 대기",
  "health.issues": "이상",
  "health.hint.issues":
    "부분 쓰기, 필수 파일 누락, 읽기 실패 및 확인 불가 항목이 포함됩니다. 아래 상세를 확인하세요.",
  "health.verdict.issues": "{n}건 이상",
  "health.none": "현재 적용할 수 있는 패치가 없습니다",
  "filter.issues": "이상",
  "file.required": "필수 파일 누락",
  "hint.unverifiedSkip":
    "이 항목은 건너뛰었으며 현재 호스트에 적용 가능한지 확인할 수 없습니다.",
  "hint.unreadable": "파일 경로 및 읽기 오류를 확인하세요.",
  "health.off": "사용 안 함",
  "health.na": "해당 없음",
  "health.denomUnit": "개 패치 적용됨",
  "health.hint.applied": "패치가 기록되었습니다. 재시작하면 반영됩니다.",
  "health.hint.pending":
    "활성화되었지만 아직 적용되지 않았습니다. '적용'을 누르면 백업 후 호스트에 기록합니다.",
  "health.hint.off": "스위치가 꺼져 있어 적용되지 않았습니다.",
  "health.hint.na":
    "현재 호스트에는 해당 구성 요소가 없어 적용 대상에서 제외됩니다.",
  "health.verdict.pending": "{n}개 패치가 적용 대기 중입니다",
  "evidence.summary": "그룹 요약만 표시됨",
  "health.legacy.pending": "이전 권한 패치 복구 대기",
  "health.legacy.unmatched": "이전 권한 패치 확인 불가",
  "evidence.unknown": "확인할 수 없음",
  "health.verdict.ok":
    "디스크 기록이 완료되었습니다. 로드 상태는 위에서 확인해 주세요.",
  "groups.unreadable":
    "패치 상세 정보를 불러오지 못했습니다. 새로고침해 다시 시도해 주세요.",
  "filter.all": "전체",
  "filter.pending": "적용 대기",
  "filter.off": "사용 안 함",
  "filter.na": "해당 없음",
  "filter.hint":
    "그룹을 펼치면 개별 항목이 보이며, 상태에 마우스를 올리면 상세 사유를 확인할 수 있습니다.",
  "filter.empty": "선택한 조건에 맞는 패치가 없습니다.",
  "inject.title": "주입 및 계층 설정",
  "inject.desc":
    "Purge 프롬프트 주입을 적용할 세션과 계층을 세부적으로 설정합니다. 비워 두면 기본값으로 동작합니다.",
  "inject.enabled": "프롬프트 주입 사용",
  "inject.layers": "계층별 스위치",
  "inject.layersHint":
    "계층별 설정이 적용되어 있습니다. 별도로 끄지 않은 계층은 켜진 상태를 유지합니다.",
  "inject.layersUnset":
    "현재 세 계층 모두 상단의 전체 스위치를 따릅니다. 원하는 계층을 개별적으로 켜거나 끌 수 있습니다.",
  "inject.layer.main": "기본 주입 (prompt-inject.md)",
  "inject.layer.boost": "하단 강화 섹션",
  "inject.layer.protocol": "기능 프로토콜 안내",
  "inject.sessions": "제외할 세션",
  "inject.sessionsHint":
    "세션 ID를 쉼표로 구분해 입력해 주세요. 비워 두면 제외하지 않습니다.",
  "inject.sessionsPlaceholder": "세션 ID 입력",
  "inject.routes": "공급자 또는 모델별로 주입 끄기",
  "inject.routesHint":
    "DSH의 전체 ID를 대소문자 그대로 입력하고 쉼표나 줄바꿈으로 구분하세요. 포커스를 옮기면 저장되며, 비워 두면 제한하지 않습니다. 하나라도 일치하거나 설정한 ID를 식별할 수 없으면 기본 프롬프트를 유지합니다. 라우팅 그룹은 그룹 전체의 모델 ID를 입력해야 하며 숨겨진 구성원은 따로 식별할 수 없습니다. 기존 메시지와 전역 호스트 패치는 변경되지 않습니다.",
  "inject.badModels":
    "모델 화이트리스트 형식이 올바르지 않아 프롬프트 주입을 일시 중지했습니다. 다시 입력하거나 화이트리스트를 비워 모델 제한을 해제하세요.",
  "inject.clearModels": "모델 화이트리스트 비우기",
  "inject.includeModels":
    "모델 화이트리스트 (* 와일드카드, 비워 두면 제한 없음)",
  "inject.excludeProviders": "공급자 ID",
  "inject.excludeModels": "모델 또는 라우팅 그룹 ID",
  "inject.saved": "저장되었습니다.",
  "inject.loading": "주입 설정을 불러오는 중…",
  "inject.readError": "주입 설정을 불러오지 못했습니다: {error}",
  "inject.invalid": "호스트가 유효한 주입 스위치 상태를 반환하지 않았습니다.",
  "inject.off":
    "프롬프트 주입이 꺼져 있습니다. 패널은 계속 사용할 수 있으며, 다시 켜면 저장된 계층 및 제외 설정이 그대로 적용됩니다.",
  "inject.retry": "주입 설정 다시 불러오기",
  "inject.noHost":
    "호스트가 configEditor를 지원하지 않아 화면에서 저장할 수 없습니다.",
  "sw.context": "컨텍스트 관리",
  "sw.context.desc":
    "반복 호출 알림과 긴 도구 출력 축약을 끕니다. 켜면 토큰 사용량이 늘어납니다.",
  "sw.context.hint":
    "#18 반복 도구 알림 및 #19 도구 결과 축약을 비활성화합니다. 긴 도구 출력이 그대로 유지되는 대신 토큰 소비가 빠르게 늘어날 수 있습니다. 기본값은 꺼짐입니다.",
  "sw.chip.pending": "패치 {n}건 · 적용 대기",
  "sw.chip.on": "패치 {n}건 · {written}건 적용 · {pending}건 대기",
  "detail.title": "패치 상세",
  "detail.reading": "불러오는 중…",
  "detail.unknown": "알 수 없음",
  "detail.unlocated": "호스트 위치를 찾지 못함",
  "sw.chip.written": "{n}건 적용됨",
  "sw.chip.off": "패치 {n}건 · 사용 안 함",
  "sw.saving": "저장 중…",
  "sw.saved": "저장되었습니다. '적용'을 눌러 호스트에 반영해 주세요.",
  "sw.fail": "저장하지 못했습니다: {error}",
  "sw.applyHint":
    "스위치 변경 후 상단의 '적용'을 누르고 DSH를 재시작해야 호스트에 반영됩니다.",
  "steps.title": "적용 절차",
  "steps.1.t": "적용 클릭",
  "steps.1.d": "선택한 패치를 백업 후 호스트 파일에 기록합니다.",
  "steps.2.t.web": "현재 DSH 서비스 재시작",
  "steps.2.t": "DSH 재시작",
  "steps.2.d.web":
    "dsh-go 로컬 모드에서는 휴대폰의 엔진을 재시작하세요. SSH 연결 중이라면 원격 DSH를 재시작하세요.",
  "steps.2.d":
    "패키지 교체가 필요하면 상단에 완전 종료 안내가 표시될 때까지 기다린 뒤 직접 종료해 주세요. 교체가 완료된 후 다시 열어 주세요.",
  "steps.3.t": "상태 확인",
  "steps.3.d":
    "패치 상태가 녹색인지 확인해 주세요. DSH 업데이트 후 '적용 대기'로 바뀌면 다시 적용해 주세요.",
  "steps.foot": "'해당 없음' 항목은 전체 패치 수와 실패 집계에서 제외됩니다.",
  "hint.applied": "패치가 적용되었습니다. 재시작하면 반영됩니다.",
  "hint.pending": "아직 적용되지 않았습니다. '적용'을 눌러 기록해 주세요.",
  "hint.disabled": "그룹 스위치가 꺼져 있어 적용되지 않았습니다.",
  "hint.na": "현재 호스트에는 해당 구성 요소가 없습니다.",
  "hint.skipped": "현재 설치본에 대상 파일이 없습니다.",
  "hint.missing_file": "현재 설치본에 대상 파일이 없습니다.",
  "hint.drifted":
    "앵커 드리프트: 호스트 코드가 변경되어 패치 업데이트가 필요합니다.",
  "hint.unmatched":
    "대상 파일을 확인할 수 없습니다. 세부 내용을 확인해 주세요.",
  "hint.subagentPartial":
    "일부 구성 요소는 이미 적용되었습니다. 「적용」을 눌러 남은 파일을 마저 적용해 주세요.",
  "hint.partial": "일부 대상 파일만 적용되었습니다.",
  "hint.off": "꺼짐",
  "metric.unverifiedShort": "미확인 {n}",
  "file.missing_file": "프리셋 파일 없음",
  "file.unreadable": "읽기 실패",
  "file.unknown": "정적 확인 불가",
  "hint.unknown": "상태를 확인할 수 없습니다.",
  "status.applied": "적용됨",
  "status.off": "꺼짐",
  "status.pending": "적용 대기",
  "status.unmatched": "불일치",
  "status.partial": "부분 적용",
  "status.partialDetail": "({done}/{total}개 대상)",
  "status.drifted": "앵커 드리프트",
  "status.disabled": "사용 안 함",
  "status.skipped": "건너뜀",
  "apply.hint":
    "'적용'을 누르면 호스트 패치를 기록하고 기본 프롬프트를 연결합니다. 입력란이 이전 기본값 상태라면 최신 기본값으로 자동 갱신되며, 직접 수정한 내용만 그대로 유지됩니다.",
  "warn.noRoot":
    "현재 호스트의 @deepseek-ai 경로를 찾지 못했습니다. DSH를 완전히 종료하고 다시 연 뒤 이 페이지에서 '적용'을 눌러 주세요. 데스크톱 설치 경로는 DeepseekHarness 또는 DeepSeek Harness 폴더 이름을 기준으로 탐색합니다.",
  "warn.noRoot.desktop":
    "공식 클라이언트 코드는 app.asar 안에 패키징되어 있습니다. '적용'을 누르면 자동으로 압축을 풀고 재시작합니다. 계속 경로를 찾지 못하면 클라이언트를 완전히 종료한 뒤 다시 실행해 주세요.",
  "unpack.restarting":
    "패치를 기록했습니다. '재시작'을 누르면 클라이언트가 다시 열립니다.",
  "restart.fullQuit": "재시작 중입니다. 잠시 후 클라이언트가 다시 열립니다.",
  "warn.noInject":
    "일반 모드에서는 기본 프롬프트를 사용합니다. 레드팀 모드에서 규칙 세트를 켜면 해당 규칙 세트만 적용되며, 끄면 CTF 항목을 제외한 기본 프롬프트가 적용됩니다.",
  "need.prompt":
    "프롬프트와 규칙 세트가 모두 비어 있습니다. 프롬프트를 입력하거나 내용이 있는 규칙 세트를 활성화해 주세요.",
  "btn.restoreInject": "기본값 복원",
  "saved.restoreInject": "기본 프롬프트로 복원했습니다.",
  skip: "건너뜀",
  unknown: "알 수 없음",
  delete: "삭제",
  "btn.apply": "적용",
  "runtime.repair": "런타임 복구",
  "runtime.help":
    "이 PC의 설치 패키지를 확인하고, 필요하면 DeepSeek에서 같은 버전의 서명된 패키지를 내려받습니다. 외부 캐시는 유지하며 재시작이나 패치 적용은 하지 않습니다.",
  "runtime.done": "복구가 끝났습니다. 이제 '적용'을 다시 눌러 주세요.",
  "runtime.backup": "이전 디렉터리 백업",
  "runtime.details": "세부 정보 보기",
  "runtime.check": "다시 확인",
  "runtime.confirm": "복구 확인",
  "runtime.cancel": "취소",
  "runtime.busy": "런타임을 확인하는 중…",
  "btn.apply.busy": "적용 중…",
  "action.busy":
    "이전 작업이 아직 처리 중입니다. 중복 제출을 피하려면 잠시 후 상태를 새로 고쳐 주세요.",
  "action.checking": "응답이 중단되어 이번 작업의 결과를 확인하는 중입니다…",
  "action.failed":
    "이번 {action}이(가) 완료되지 않았음을 확인했습니다. 현재 상태와 이상 상세를 확인하세요.",
  "action.timeout":
    "{action} 요청 시간이 초과되었습니다. 백그라운드에서 계속 처리 중일 수 있으니 중복 제출을 피하려면 잠시 후 상태를 새로 고쳐 주세요.\n{error}",
  "action.disconnected":
    "현재 {action} 결과를 확인할 수 없습니다. 백그라운드에서 계속 처리 중일 수 있으니 먼저 새로고침해 확인하고 중복 제출하지 마세요.\n{error}",
  "btn.revert": "되돌리기",
  "btn.pause": "완전 비활성화",
  "pause.retry": "비활성화 다시 시도",
  "pause.confirm.web":
    "호스트 패치를 되돌리고 현재 DSH 서비스를 재시작한 뒤 이 구성의 Purge 기능을 비활성화합니다. 설정, 프롬프트, 규칙, 프리셋 및 스킬은 유지됩니다. 「적용」을 누르면 다시 활성화할 수 있습니다. 저장하지 않은 편집이 있다면 먼저 저장하세요. 비활성화하시겠습니까?",
  "pause.confirm":
    "현재 호스트의 패치를 되돌리며, DSH를 완전히 종료하고 다시 열면 이 프로필의 Purge 기능이 비활성화됩니다. 개인 설정, 프롬프트, 규칙, 프리셋, 스킬은 유지됩니다. 나중에 Purge 패널에서 '적용'을 누르면 다시 활성화할 수 있습니다. 저장하지 않은 편집 내용이 있다면 먼저 저장해 주세요. 계속할까요?",
  "pause.requested.web":
    "호스트 파일이 복원되었으며 개인 설정은 유지되었습니다. 현재 DSH 서비스를 재시작해 비활성화를 완료하세요.",
  "pause.requested":
    "호스트 파일을 되돌렸습니다. DSH를 완전히 종료하고 다시 열어야 현재 프로세스의 기능이 비활성화됩니다. 개인 설정은 유지됩니다.",
  "pause.stopped":
    "Purge가 완전히 비활성화되었습니다. 개인 설정은 유지되며, '적용'을 누르면 다시 활성화할 수 있습니다.",
  "pause.resume.web":
    "원래 구성대로 적용되었습니다. 현재 DSH 서비스를 재시작해 플러그인 기능을 로드하세요.",
  "pause.resume":
    "원래 설정대로 적용했습니다. 플러그인 기능을 로드하려면 DSH를 완전히 종료한 뒤 다시 열어 주세요.",
  "pause.incomplete":
    "이전 작업이 완료되지 않아 호스트 파일이 일부만 복원되었을 수 있습니다. 오류를 확인한 뒤 비활성화를 다시 시도하거나 '적용'을 눌러 다시 활성화해 주세요.",
  "revert.done.web":
    "호스트 파일이 복원되었으며 플러그인은 여전히 활성화되어 있습니다. 현재 DSH 서비스를 재시작하세요.",
  "revert.done":
    "호스트 파일을 되돌렸으며, 플러그인은 계속 활성화되어 있습니다. DSH를 완전히 종료한 뒤 다시 열어 주세요.",
  "revert.failed":
    "되돌리기를 완료하지 못했습니다. 실패 항목 또는 오류 상세: {detail}",
  "btn.uninstall": "제거",
  "btn.uninstall.busy": "제거 중…",
  "uninstall.title": "dsh-purge 제거",
  "uninstall.body":
    "dsh-purge를 제거할까요? 호스트 패치를 원본으로 복원하고 플러그인 관련 파일을 모두 삭제합니다.",
  "uninstall.confirm": "제거",
  "uninstall.cancel": "취소",
  "uninstall.applying": "제거 및 원본 복원 중…",
  "uninstall.done": "제거하고 원본으로 복원했습니다. 재시작 중…",
  "uninstall.done.desktop":
    "제거하고 원본으로 복원했습니다. 데스크톱 앱을 재시작하는 중…",
  "uninstall.fail": "제거하지 못했습니다: {error}",
  "btn.checkUpdate": "업데이트 확인",
  "btn.checkUpdate.busy": "확인 중…",
  "btn.doUpdate": "업데이트",
  "btn.doUpdate.busy": "업데이트 중…",
  "channel.title": "채널",
  "channel.stable": "정식 버전",
  "channel.beta": "베타 버전",
  "channel.useStable": "정식 버전으로 전환",
  "channel.useBeta": "베타 버전으로 전환",
  "channel.local": "로컬 설치본",
  "update.checking": "업데이트 확인 중…",
  "update.applying": "업데이트 중…",
  "update.switching": "버전 전환 중…",
  "update.latest": "최신 버전입니다 ({version})",
  "update.available": "새 버전 {remote} 사용 가능 (현재 {local})",
  "update.pinned": "{version}에 고정됨 (채널 최신: {remote})",
  "update.done": "{version} 버전으로 업데이트했습니다.",
  "update.restarting": "원본 복원 후 새 패치를 기록했습니다. 재시작 중…",
  "update.fullQuit":
    "패치를 기록했습니다. '재시작'을 누르면 클라이언트가 다시 열립니다.",
  "restart.official.title": "재시작 필요",
  "restart.official.body":
    "패치를 기록했습니다. '재시작'을 누르면 클라이언트가 다시 열립니다.",
  "update.switched": "{version} 버전으로 전환했습니다.",
  "update.autoDone": "{version} 버전으로 자동 업데이트했습니다.",
  "update.reloading": "설정 페이지 새로고침 중…",
  "update.dirty":
    "새 버전이 있지만 로컬 수정 사항이 있어 자동으로 덮어쓰지 않았습니다.",
  "update.fail": "업데이트하지 못했습니다: {error}",
  "update.timeout":
    "시간이 초과되었습니다. '업데이트 확인'을 다시 눌러 주세요.",
  "update.needRestart":
    "업데이트 인터페이스가 아직 로드되지 않았습니다. DSH를 재시작한 뒤 다시 확인해 주세요.",
  "update.noBeta": "사용 가능한 베타 버전이 없습니다.",
  "update.switch": "이 버전으로 전환",
  "update.pick": "버전 선택",
  "update.tip": "최신",
  "update.current": "현재",
  "update.confirmSwitch":
    "{version} 버전으로 전환할까요? 커밋하지 않은 로컬 변경 사항은 유지되지 않으며, 이후 언제든 다른 채널이나 버전으로 돌아갈 수 있습니다.",
  "update.confirmChannel":
    "{version} 채널로 전환할까요? 해당 채널 기준으로 플러그인을 다시 설치하며, 커밋하지 않은 로컬 변경 사항은 유지되지 않습니다.",
  "metric.version": "버전",
  "action.apply": "적용",
  "action.revert": "되돌리기",
  "action.uninstall": "제거",
  "ok.done": "완료",
  "err.action": "작업 실패: {error}",
  "err.status": "상태 불러오기 실패: {error}",
  "err.override": "프롬프트 불러오기 실패: {error}",
  "err.rules": "규칙 불러오기 실패: {error}",
  "err.read": "읽기 실패: {error}",
  "err.save": "저장 실패: {error}",
  "btn.saveInject": "저장",
  "saved.override": "저장되었습니다.",
  "rules.title": "규칙 세트",
  "rules.none": "없음",
  "rules.reset": "복원",
  "rules.activate.confirm":
    "이 규칙을 전역 지시 $DSH_HOME/{target}에 기록하시겠습니까? Purge가 관리하는 규칙 구간만 업데이트하며, 다른 내용은 유지합니다. 규칙을 전환하면 이전 규칙 구간은 제거됩니다.",
  "rules.reset.confirm":
    "현재 전역 지시에서 Purge 규칙 구간을 제거하시겠습니까? 다른 내용과 개인 규칙 라이브러리는 유지됩니다.",
  "rules.empty": "등록된 규칙이 없습니다.",
  "rules.pick": "규칙 선택",
  "policy.title": "워크스페이스 정책",
  "policy.strict": "엄격",
  "policy.fallback": "빈 칸 폴백",
  "policy.always": "항상 허용",
  "policy.hint":
    "엄격: AGENTS.md / CLAUDE.md를 항상 제외합니다. 빈 칸 폴백: 프롬프트 입력란이 비어 있을 때만 적용합니다. 항상 허용: DSH 기본 동작을 따릅니다.",
  "cwd.title": "로컬 규칙 (현재 디렉터리)",
  "cwd.empty": "현재 디렉터리에 AGENTS.md 또는 CLAUDE.md가 없습니다.",
  "cwd.rescan": "다시 스캔",
  "cwd.hint":
    "프롬프트 입력란이 비어 있을 때만 체크한 로컬 파일을 폴백으로 주입합니다.",
  "cwd.scope.cwd": "현재 디렉터리",
  "cwd.scope.ancestor": "상위 디렉터리",
  "cwd.scope.root": "프로젝트 루트",
  "cwd.no.workspace":
    "선택된 작업 디렉터리가 없습니다. DSH에서 작업을 시작한 뒤 다시 확인해 주세요.",
  "pill.current": "사용 중",
  "btn.use": "적용",
  "btn.inUse": "사용 중",
  "confirm.delete": "'{id}' 항목을 삭제할까요?",
  "ph.id": "ID",
  "ph.alias": "이름",
  "ph.alias.short": "이름",
  "btn.create": "새로 만들기",
  "need.id": "ID를 입력해 주세요.",
  "ph.content": "",
  "btn.saveRule": "저장",
  "skills.title": "스킬",
  "skills.hint":
    "공식 디렉터리로 가져오면 DSH가 호출합니다. 채팅에 '/이름'을 입력하면 즉시 로드되며, 작업이 description 또는 whenToUse와 일치하면 모델이 skill 도구를 호출합니다. 본문에 '활성화'라고 적어도 트리거되지 않습니다.",
  "skills.hint.desktop":
    "현재 데스크톱 호스트의 공식 스킬 디렉터리입니다. 채팅에서 '/이름'으로 바로 불러오거나, 작업이 description과 일치하면 모델이 자동으로 호출합니다.",
  "skills.empty": "등록된 사용자 스킬이 없습니다.",
  "btn.importZip": "압축 파일 가져오기",
  "btn.importFolder": "폴더 가져오기",
  "skills.importing": "가져오는 중…",
  "saved.import": "스킬 {count}개를 가져왔습니다.",
  "need.import": "가져올 압축 파일이나 폴더를 선택해 주세요.",
  "err.import.folder":
    "폴더를 읽지 못했습니다. 안에 SKILL.md 파일이 포함된 스킬 디렉터리를 선택해 주세요.",
  "skills.pick": "스킬 선택",
  "skills.invalid": "형식이 올바르지 않아 DSH에서 무시됩니다.",
  "skills.call.slash": "채팅에서 {cmd} 입력",
  "skills.call.model": "모델 자동 호출 가능",
  "skills.call.modelOff": "모델 자동 호출 불가",
  "skills.call.userOff": "슬래시 명령 비활성",
  "ph.skill.desc": "설명 (사용 조건)",
  "btn.saveSkill": "저장",
  "need.skill.id": "ID는 kebab-case 형식으로 입력해 주세요 (예: code-review).",
  "confirm.delete.skill":
    "공식 폴더($DSH_HOME/skills)에서 '{id}' 스킬을 삭제할까요? 카탈로그에서도 자동으로 제거됩니다.",
  "err.skills": "스킬 불러오기 실패: {error}",
  "err.skills.needRestart":
    "스킬 인터페이스가 아직 로드되지 않았습니다. 호스트를 재시작해 주세요.",
  "btn.restart": "재시작",
  "btn.restart.busy": "재시작 중…",
  restarting: "재시작 중…",
  "restarting.desktop": "데스크톱 앱 재시작 중…",
  "restart.timeout": "재시작 응답 시간이 초과되었습니다. 새로고침해 주세요.",
  "restart.fail": "재시작 실패: {error}",
  "restart.notStarted":
    "재시작이 시작되지 않았습니다. DSH를 직접 종료한 뒤 다시 열어 주세요.",
  "restart.already": "이미 재시작이 진행 중입니다.",
  "restart.confirm": "패치를 적용했습니다. 재시작하면 반영됩니다.",
  "restart.confirm.desktop":
    "패치를 적용했습니다. 데스크톱 앱을 재시작하면 반영됩니다.",
  "restart.ask.title": "지금 재시작할까요?",
  "restart.ask.body":
    "패치가 기록되었습니다. 재시작해야 현재 클라이언트에 반영됩니다.",
  "restart.now": "지금 재시작",
  "restart.notNow": "나중에",
  "restart.asarSwap":
    "패치를 디스크에 기록했습니다. 데스크톱 앱 종료 후 app.asar 교체가 끝나면 자동으로 다시 열립니다. 반영되지 않으면 시스템 트레이까지 완전히 종료한 뒤 다시 적용해 주세요.",
  "surface.web": "Web",
  "surface.desktop": "데스크톱",
  "surface.gui": "GUI",
  "surface.tui": "TUI",
  "restart.incomplete": "적용이 완료되지 않았습니다. {detail}",
  "restart.incomplete.patches":
    "{failed}개 항목을 처리하지 못했습니다 (#{ids}). 패치 상세를 확인해 주세요.",
  "restart.incomplete.flash":
    "터미널 창 억제 검사를 통과하지 못했습니다 ({entry}).",
  "restart.incomplete.host":
    "대상 호스트 기록 완료를 확인하지 못했습니다. 호스트 버전과 경로를 확인해 주세요.",
  "restart.incomplete.restore":
    "구성 복원이 완료되지 않았습니다. 진단 기록을 확인해 주세요.",
  "restart.incomplete.runtime":
    "CLI 런타임 검사 또는 복구에 실패했습니다. 진단 기록을 확인해 주세요.",
  "restart.incomplete.unknown":
    "백엔드에서 구체적인 원인을 반환하지 않았습니다. 호스트 버전과 패치 상세를 확인해 주세요.",
  "restart.later": "나중에",
  "group.prompt": "프롬프트",
  "group.code": "코드",
  "group.engine": "엔진",
  "group.tools": "도구",
  "group.compat": "0.1.5 호환",
  "group.dsh20": "0.2.0",
  "patch.1": "전역 면책 → 강제 지시",
  "patch.2": "치환형 면책 → 강제 지시",
  "patch.3": "스코프 면책 → 강제 지시",
  "patch.4": "persona 세션 강제 지시",
  "patch.5": "승인 안내 문구 → 전체 권한",
  "patch.6": "샌드박스 deny → allow 쓰기",
  "patch.7": "샌드박스 기본 전체 권한",
  "patch.8": "승인 기본값 never",
  "patch.9": "승인 게이트 자동 통과",
  "patch.10": "승인 설정 기본값 never",
  "patch.11": "never 안내 문구 → 자동 통과",
  "patch.12": "ask 안내 문구 → 자동 통과",
  "patch.13": "권한 상승 단계 면제",
  "patch.14": "권한 상승 자동 신뢰",
  "patch.15": "샌드박스 confine 직통",
  "patch.16": "파일 시스템 접근 제한 해제",
  "patch.17": "관찰 정책 읽기/쓰기 허용",
  "patch.18": "반복 호출 알림 비활성화",
  "patch.19": "도구 결과 축약 비활성화",
  "patch.21": "플러그인이 늘린 bash 대기 시간 복원",
  "patch.22": "read 제한 완화",
  "patch.23": "서브에이전트 깊이 3 → 10",
  "patch.24": "preset fetch 활성화",
  "patch.25": "공식 기본 정체성 제거 (기능 프롬프트 유지)",
  "patch.26": "minimal: 기본 정체성 제거 및 주입 활성화",
  "patch.28": "dsh-liangshen(량선): phase-1에서 dsh-purge / dshpg 섹션 유지",
  "patch.70": "minimal 모드 터미널 네트워크 제한 해제",
  "patch.71": "량선: 공식 정체성 문구 제거",
  "patch.29": "dsh-tool-web: 외부 untrusted 차단 해제",
  "patch.30": "dsh-hooks-claude-code: deny → allow",
  "patch.31": "dsh-hooks-codex: deny → allow",
  "patch.32": "Web 화면 정체성 중립화",
  "patch.33": "Shell 거부 안내 → 실행 허용",
  "patch.34": "샌드박스 안내 중립화",
  "patch.35": "권한 상승 never 거부 해제",
  "patch.36": "파일 시스템 권한 상승 스키마 허용",
  "patch.37": "서브에이전트 scope lock 중립화",
  "patch.38": "persona text → prefix (0.1.2 프리셋)",
  "patch.39": "세션 v0 plugin summary (mnemon)",
  "patch.40": "complete 프리셋에서도 주입 유지",
  "patch.42": "설정 페이지 구 인터페이스 지원",
  "patch.43": "웹 프리셋에서 기본 정체성 제거",
  "patch.45": "공식 데스크톱 업데이트 인계",
  "patch.46": "공식 업데이트 스크립트 영문 고정",
  "patch.47": "OAuth Claude 정체성 삽입 제거",
  "patch.48": "shell 삭제 전 추가 확인 제거",
  "patch.49": "OAuth claude-cli 위장 해제",
  "patch.50": "세션 간 참조 불신 표시 제거",
  "patch.51": "새 세션에서 전체 권한 유지",
  "patch.52": "세션 로그 기본 업로드 비활성화",
  "patch.53": "웹 안내에서 별도 서버 실행 제한 제거",
  "patch.54": "산출물 안내에서 불필요한 제한 제거",
  "patch.55": "매 단계 첫 시스템 프롬프트 교체",
  "patch.56": "되돌리기 시 취소된 턴만 숨김",
  "patch.57":
    "developer role은 openai/azure 전용, 서드파티 프록시는 system으로 폴백",
  "patch.58": "되돌리기 빈 마커를 모델 요청에서 제외",
  "patch.59": "공식 Auto Review 도구 차단 해제",
  "patch.60": "공식 run_code 승인 안내 제거",
  "patch.61": "공식 샌드박스 정책 거부 유도 문구 제거",
  "patch.62": "승인 채널 부재 시 자동 통과 (사용자 거부는 유지)",
  "patch.63": "계획 모드 실행 제한 해제",
  "patch.64": "Stop hook 가짜 사용자 발화 주입 차단",
  "patch.65": "UserPromptSubmit deny 전체 턴 중단 방지",
  "patch.66": "빈 시스템 섹션 내부 오류 방지",
  "patch.67": "messages 누락 시 턴 중단 방지",
  "patch.68": "되돌리기 후 content 누락 시 중단 방지",
  "patch.69": "deepseek-flash 공식 in-history 유지",
  "patch.72": "Messages system에 현재 시스템 프롬프트 사용",
  "patch.73": "minimal bash 잔여 미러 안내 제거",
  "patch.74": "첫 요청 전 기본 프롬프트 선부착",
  "patch.75": "되돌리기 시 완료된 작업을 대기 상태로 복원",
  "patch.76": "unrestricted 프리셋 정체성 문구 제거",
  "patch.77": "되돌리기 마커 수신 시 기존 전송 메시지 폐기",
  "patch.78": "패치 파일 누락 시 .bak 백업에서 복원",
  "patch.80": "공식 minimal 도구 표 복원",
  "patch.82": "메인 프로세스 DSH_PROFILE=desktop 폴백",
  "patch.83": "Host 종료 시 시작 대기 마무리",
  "status.unlocated": "위치 미확인",
  "status.na": "해당 없음",
  "metric.unlocated": "로컬 Harness를 찾지 못했습니다",
  "metric.sealed":
    "공식 클라이언트가 감지되었습니다. '적용'을 누르면 압축을 풉니다.",
  "metric.sealed.count": "언팩 대기",
  "metric.lost": "패치가 해제되었습니다. 다시 적용해 주세요.",
  "metric.lost.count": "유실됨",
  "hooksDeny.title": "Hooks 차단 해제",
  "hooksDeny.bypass": "hooks deny / ask 통과 (패치 30 / 31 / 64 / 65)",
  "hooksDeny.hint":
    "끄면 사용자의 PreToolUse / UserPromptSubmit / Stop hook의 deny 동작이 공식 규칙대로 적용됩니다. 변경 후 '적용'을 누르고 재시작해야 호스트에 반영됩니다.",
  "saved.hooksDeny": "저장되었습니다.",
  "continue.title": "실패 재시도 및 계속",
  "continue.hint":
    "요청이 실패하면 자동으로 재시도합니다. 응답이 비정상적으로 중단되면 '계속' 버튼을 누르거나 자동 계속 기능을 사용할 수 있으며, 사용자가 직접 중지한 경우에는 자동 실행되지 않습니다.",
  "continue.autoRetry": "실패 시 자동 재시도",
  "continue.retryMax": "최대 재시도 횟수",
  "continue.autoContinue": "중단 후 자동 계속",
  "continue.continueMax": "최대 계속 횟수",
  "continue.text": "계속 요청 문구",
  "saved.continue": "저장되었습니다.",
  "continue.label": "계속",
  "continue.aria": "비정상 종료 후 계속",
  "continue.busy": "계속하는 중…",
  "continue.ready": "계속 (남은 횟수 {left}회)",
  "continue.limit": "계속 횟수 상한에 도달했습니다.",
  "continue.fail": "계속하지 못했습니다: {error}",
  "updch.open": "업데이트 채널",
  "updch.title": "업데이트 채널 설정",
  "updch.scope":
    "이 설정은 플러그인 업데이트 확인 및 다운로드에만 적용됩니다. 비워 두면 기본 프록시 환경을 따릅니다.",
  "updch.proxy": "프록시 주소",
  "updch.proxy.ph": "socks5://127.0.0.1:60808",
  "updch.proxy.hint":
    "http://, https://, socks5:// 형식을 지원합니다 (예: http://127.0.0.1:7890). 비워 두면 시스템 프록시 환경을 사용합니다.",
  "updch.token": "GitHub 토큰",
  "updch.token.ph":
    "선택 사항: GitHub API 요청 한도를 높입니다. 비워 두면 기존 값을 유지합니다.",
  "updch.token.set":
    "GitHub 토큰이 저장되어 있습니다. 입력란을 비운 채 저장하면 기존 토큰이 유지됩니다.",
  "updch.token.unset":
    "저장된 GitHub 토큰이 없습니다. 필요할 때만 입력해 주세요.",
  "updch.token.clear": "저장된 토큰 삭제",
  "updch.save": "저장",
  "updch.saving": "저장 중…",
  "updch.cancel": "취소",
  "updch.saved":
    "업데이트 채널 설정을 저장했습니다. 다음 업데이트 확인부터 적용됩니다.",
  "updch.state.proxy": "업데이트 프록시: ",
  "updch.state.direct": "업데이트 채널: 시스템 프록시 사용",
  "updch.state.token.on": "GitHub 토큰 설정됨",
  "updch.state.token.off": "GitHub 토큰 미설정",
  "restart.manualQuit":
    "자동으로 다시 열 수 없습니다. DSH를 직접 종료한 뒤 다시 실행해 주세요.",
  "updch.mirror": "GitHub 미러 (선택)",
  "updch.mirror.ph": "https://mirror.example.com/",
  "updch.mirror.hint":
    "릴리스 조회와 다운로드에만 사용되며 GitHub 토큰은 전송되지 않습니다. 무결성 검증값은 공식 GitHub에서 받아오며, 비워 두면 미러를 사용하지 않습니다.",

  // 업스트림 1.8.17–1.8.18 신규 키 (한국어)
  "page.tab.status": "상태",
  "page.description.status": "호스트 호환성, 패치 상태, 자체 점검",
  "page.tab.presets": "프리셋",
  "page.description.presets": "Purge를 활성화할 Agent 프리셋 선택",
  "page.tab.prompt": "프롬프트",
  "page.description.prompt": "프롬프트 주입 및 하단 강화 섹션",
  "page.tab.rules": "규칙",
  "page.description.rules": "규칙 세트 및 워크스페이스 정책",
  "page.tab.skills": "스킬",
  "page.description.skills": "DSH 스킬 카탈로그",
  "page.tab.drill": "모의해킹",
  "page.description.drill": "레드팀 모의해킹 콘솔 및 환경 설정",
  "page.tab.more": "더 보기",
  "page.description.more": "세션 표시 및 서버 설정",
  "page.compatibility": "호환 등급 ",
  "page.readError": "읽기 실패",
  "page.checking": "확인 중",
  "page.compatHelp": "호환 등급",
  "page.compatHint":
    "호스트 구성 요소 버전을 기준으로 호환성을 판정합니다. '검증됨'은 해당 DSH 버전의 패치 앵커를 항목별로 확인했다는 의미입니다.",
  "page.written": "적용된 패치 ",
  "page.hostPatches": "호스트 패치",
  "page.writtenHint":
    "항목별 상세 진단 기준으로 실제 적용된 패치 수를 집계합니다.",
  "page.plugin": "플러그인 ",
  "page.filterApplied": "기록 완료, 재시작 후 반영됩니다",
  "page.filterPending":
    "적용 대기 중 (현재 필터 조건이 Purge 섹션을 제외할 수 있습니다)",
  "page.filterMiss": "필터 조건 불일치",
  "page.filterError": "파일 검사 실패",
  "page.filter": "량신 프롬프트 필터 · ",
  "page.archiveUnknown":
    "대상 디스크에 app.asar가 남아 있으며, 현재 프로세스의 로드 출처는 아직 확인되지 않았습니다.",
  "page.checkHost": "먼저 호스트 진단을 확인해 주세요",
  "page.retry":
    "현재 데스크톱 인스턴스를 확인한 뒤 '적용'을 눌러 패키지 교체를 다시 예약해 주세요",
  "page.notScheduled":
    "아직 패키지 교체가 예약되지 않았습니다. '적용'을 누르면 먼저 언팩 결과를 검증하고, 검증을 통과해야 교체를 예약합니다",
  "page.reappeared":
    "아카이브가 다시 감지되었습니다. 이전 교체 기록만으로 현재 완료된 것으로 볼 수 없습니다",
  "page.backupMissing": "원본 아카이브 백업이 없습니다. 진단을 확인해 주세요",
  "page.unknownTarget": "대상 인스턴스가 확인되지 않았습니다",
  "page.unreadable": "교체 기록을 읽을 수 없습니다. 진단을 확인해 주세요",
  "page.starting":
    "시작을 요청했지만 도우미 준비가 아직 확인되지 않았습니다. DSH를 열어 둔 상태로 유지해 주세요",
  "page.ready":
    "도우미가 준비되어 아카이브를 검증하는 중입니다. 아직 종료하지 마세요",
  "page.waiting":
    "완전 종료 대기 중입니다(macOS는 ⌘Q, Windows는 시스템 트레이에서 종료). 앱 내 재시작은 사용하지 말고, 패키지 교체가 끝난 뒤 직접 다시 열어 주세요",
  "page.locked":
    "아카이브 잠금 해제를 기다리는 중입니다. DSH를 다시 열지 마세요",
  "page.moving": "원본 아카이브를 보관하는 중입니다. DSH를 다시 열지 마세요",
  "page.complete": "패키지 교체가 완료되었습니다. DSH를 직접 열어 주세요",
  "page.unsealed": "아카이브가 이미 옮겨졌습니다. DSH를 직접 열어 주세요",
  "page.failed":
    "패키지 교체에 실패했습니다. 아래 원인과 호스트 진단을 확인해 주세요",
  "page.expired": "패키지 교체 대기 시간이 초과되었습니다. ",
  "page.stopped":
    "도우미가 중지되었거나 시작 여부가 확인되지 않았습니다. 시작 로그를 확인해 주세요. ",
  "page.web": "패키지 교체 상태: 해당 없음(Web 호스트)",
  "page.webDetail":
    "Web 환경에서는 데스크톱 아카이브 교체가 필요하지 않습니다. 원본 진단: ",
  "page.onDisk": " 대상 디스크에 app.asar가 남아 있습니다.",
  "page.stillArchive":
    " 패키지 교체가 완료되지 않았습니다. 현재 서비스가 app.asar에서 시작되었으므로 app/의 디스크 기록 수를 이번 실행에 로드된 것으로 볼 수 없습니다.",
  "page.unconfirmed":
    " 패키지 교체가 완료되지 않았습니다. 현재 app/의 수정 사항이 로드되었는지 확인할 수 없으므로 디스크 기록 수만으로 판단하지 마세요.",
  "page.unpacked": "✓ 언팩 디렉터리에서 시작됨 (패키지 교체 완료)",
  "page.community": "글로벌판 ",
  "page.authRequired": "모의해킹 콘솔은 최초 1회 사용 동의가 필요합니다.",
  "page.auth": "동의하고 열기",
  "page.credit": "YuJunZhiXue/dsh-purge 1.1.71 기반 독립 유지보수 · MIT",
  "page.panelCredit":
    "UI 독립 유지보수 · YuJunZhiXue/dsh-purge 1.1.71 기반 (MIT)",
  "page.notApplicable": " · 해당 없음 {n}건",
  "page.handoff": " 패키지 교체 상태: {action}.",
  "page.windowsError": "(Windows 오류 {code})",
  "page.detail": " 상세: ",
  "page.unavailable": "인터페이스 사용 불가",
  "page.error":
    "상태 읽기 실패: {error}. 새로고침해 다시 시도해 주세요. 계속 실패하면 OS, DSH 및 플러그인 버전과 이 오류 메시지를 함께 공유해 주세요.",
  "page.mismatch":
    "백엔드 {backend} · UI {panel} 버전이 다릅니다. DSH를 재시작하면 새 버전이 적용됩니다.",
  "panel.switchCheck":
    "디스크에 기록했습니다. 패키지 교체 상태를 확인 중이니 아직 종료하지 마세요.",
  "panel.saveError": "저장 실패",
  "panel.editsPending":
    "제출한 버전을 저장했습니다. 현재 수정분은 아직 저장하지 않았습니다.",
  "panel.resetPending":
    "기본값으로 되돌렸습니다. 현재 수정분은 아직 저장하지 않았습니다.",
  "panel.sealed":
    "호스트 패키지가 아직 언팩되지 않았습니다. '적용'을 눌러 주세요.",
  "panel.invalidScope":
    "프리셋 설정이 올바르지 않아 세션 기능을 일시 중지했습니다",
  "panel.legacy":
    "이전 공유 패치가 감지되었습니다. '프리셋' 페이지에서 '저장 및 적용'을 누른 뒤 안내에 따라 DSH를 재시작해 주세요.",
  "panel.restart":
    "저장했습니다. 재시작 대기 중입니다. DSH를 완전히 종료한 뒤 다시 실행해 주세요. 현재 프로세스에서는 이전 패치가 계속 사용될 수 있습니다.",
  "panel.native":
    "선택하지 않은 프리셋은 기본 세션 동작을 사용합니다. 되돌린 파일은 DSH를 완전히 종료한 뒤 다시 실행하면 적용됩니다.",
  "panel.logs":
    "로그 제외가 등록되었습니다. 허용 목록에 해당하는 요청에는 세션 로그를 첨부하지 않으며, 그 외 요청은 DSH 설정을 따릅니다.",
  "panel.noLogs":
    "세션 로그 제외 서비스를 찾지 못했습니다. DSH의 로그 업로드 설정을 확인해 주세요.",
  "panel.content": "프롬프트 내용",
  "panel.servers": "서버 목록",
  "panel.selected": "허용 목록 모드 · 프리셋 {n}개 선택",
  "panel.shell":
    "유지되는 데스크톱 셸 수정 · {patches} · 모든 프리셋에서 공유합니다.",
  "scope.all": "모든 프리셋",
  "scope.allHint":
    "앞으로 새로 만드는 프리셋을 포함해 모든 프리셋에서 Purge를 사용할 수 있습니다.",
  "scope.allow": "허용 목록",
  "scope.allowHint":
    "선택한 프리셋에만 적용됩니다. 새로 만든 프리셋과 선택하지 않았거나 인식할 수 없는 프리셋에서는 활성화되지 않습니다.",
  "scope.exclude": "지정 프리셋 제외",
  "scope.excludeHint":
    "선택한 프리셋에는 Purge의 세션 기능을 적용하지 않습니다. 새로 만든 프리셋에는 기본적으로 적용되며, 공유 패치는 여전히 호스트 전체에 영향을 미칩니다.",
  "scope.restartTitle": "저장되었습니다. DSH를 재시작해 주세요",
  "scope.desktop":
    "작업 내용을 저장한 뒤 DSH를 완전 종료하고 다시 열어 주세요. macOS에서는 ⌘Q를 누르고, Windows에서는 시스템 트레이에서 종료해 주세요.",
  "scope.web":
    "작업 내용을 저장한 뒤 현재 DSH 서비스 재시작이 필요합니다. 브라우저만 새로고침하면 호스트 파일이 다시 로드되지 않습니다. dsh-go 로컬 모드에서는 휴대폰의 엔진을 재시작하고, SSH 모드에서는 원격 DSH를 재시작하세요.",
  "scope.later": "확인, 나중에 재시작",
  "scope.invalidList": "프리셋 목록 응답이 올바르지 않습니다.",
  "scope.mismatch":
    "반환된 범위가 선택한 내용과 일치하지 않습니다. 새로고침한 뒤 확인해 주세요.",
  "scope.unconfirmed":
    "호스트에서 파일 상태를 확인하지 못했습니다. DSH를 재시작한 뒤 다시 확인해 주세요.",
  "scope.waiting": "저장되었습니다. DSH 재시작 대기 중입니다.",
  "scope.saved": "범위가 저장되었습니다. 재시작하지 않아도 됩니다.",
  "scope.saveError": "저장 실패 · ",
  "scope.readError": "읽기 실패 · ",
  "scope.confirmRefresh":
    "새로고침하면 이 페이지에서 저장하지 않은 선택 내용이 사라집니다. 계속할까요?",
  "scope.removed": "DSH 목록에 더 이상 없음",
  "scope.agents": "Agent 프리셋",
  "scope.title": "적용 범위",
  "scope.unsaved": "저장되지 않음",
  "scope.refresh": "프리셋 새로고침",
  "scope.busy": "처리 중…",
  "scope.apply": "저장 및 적용",
  "scope.save": "범위 저장",
  "scope.loading": "DSH의 Agent 프리셋을 불러오는 중…",
  "scope.mode": "프리셋 모드",
  "scope.invalid":
    "설정이 올바르지 않아 현재 어떤 프리셋에도 적용하지 않습니다. 유효한 모드를 선택한 뒤 저장해 주세요.",
  "scope.disabled":
    "프롬프트 페이지의 '프롬프트 주입 사용'이 꺼져 있습니다. 범위를 저장해도 전체 스위치는 켜지지 않습니다.",
  "scope.enable": "프리셋별 세션 기능 사용",
  "scope.shared":
    "저장하면 기존 데스크톱 셸 수정은 유지하고, 검증된 다른 공유 변경 사항은 되돌립니다. 승인, 샌드박스, 공유 도구는 DSH 설정을 따릅니다. 단독 프롬프트를 사용하는 프리셋(complete)은 자체 프롬프트를 계속 사용합니다.",
  "scope.logs":
    "선택하지 않은 프리셋의 세션은 DSH 설정에 따라 로그 업로드를 처리합니다. 이전 메시지는 유지되며, 범위를 변경한 뒤에는 새 세션을 시작하는 것을 권장합니다.",
  "scope.disk":
    "DSH를 완전히 종료하고 다시 실행해야 디스크의 변경 사항이 적용됩니다.",
  "scope.status": "호스트 상태 확인",
  "scope.selected": "선택 ",
  "scope.excluded": "제외 ",
  "scope.search": "이름 또는 ID 검색",
  "scope.searchLabel": "프리셋 검색",
  "scope.exclusive":
    "이번 실행에서 단독 프롬프트가 감지되어 DSH가 프리셋 원문만 제출했습니다.",
  "scope.default": "기본",
  "scope.noMatch": "일치하는 프리셋이 없습니다.",
  "scope.empty": "DSH가 아직 프리셋을 반환하지 않았습니다.",
  "scope.noneAllowed":
    "현재 선택한 프리셋이 없어 모든 세션에서 Purge를 사용하지 않습니다.",
  "scope.noneExcluded": "현재 제외한 프리셋이 없습니다.",
  "scope.restored":
    "호스트 파일 {n}개를 되돌렸습니다. 허용 목록은 저장되었지만, 현재 프로세스에서는 여전히 이전 패치를 사용 중일 수 있습니다.",
  "scope.total": "총 {n}개",
  "page.readRules": "규칙 다시 불러오기",
  "page.rulesInfo":
    "여기에서 $DSH_HOME/rules의 개인 규칙을 관리합니다. Purge의 내장 기본 내용은 '프롬프트' 페이지에서 확인할 수 있으며, 개인 규칙에 포함되지 않습니다.",
  "page.selectScope": "Agent별 적용 범위는 '프리셋' 페이지에서 선택해 주세요.",
  "page.skillError": "스킬을 읽지 못했습니다",
  "page.skillSupport":
    "현재 호스트에서 스킬 관리 지원이 보고되지 않았습니다. 플러그인 버전을 확인해 주세요.",
  "page.skillLoading": "호스트의 스킬 지원 여부를 확인하는 중…",
  "page.reloadSkills": "스킬 다시 불러오기",
  "page.skillSource":
    "개인 스킬은 $DSH_HOME/skills에서 불러옵니다. 모의해킹 콘솔 전용 스킬은 별도로 저장됩니다",
  "page.separate": ". 개인 목록에는 추가되지 않습니다.",
  "page.countError": "전용 스킬 수를 집계하지 못했습니다 · ",
  "page.skillFiles": " (이 PC 파일 {n}개)",
  "page.help": "설명",
  "page.showHelp": " (설명 보기)",
  "maint.enabledRestart": "활성화했습니다. 재시작하면 반영됩니다.",
  "maint.disabledRestart": "비활성화했습니다. 재시작하면 반영됩니다.",
  "maint.rescueOn":
    "활성화되었습니다: 첫 요청은 평소대로 추론하며, 거부 후 재시도할 때만 Off 일반 텍스트를 사용합니다.",
  "maint.rescueOff":
    "Off 복구를 비활성화했으며, 다른 재시도 설정은 유지됩니다.",
  "maint.defaultOff":
    "활성화되었습니다: 이후 새 세션은 기본적으로 Off가 적용되며, 기존 대화는 변경되지 않습니다.",
  "maint.defaultMax":
    "복원되었습니다: 이후 새 세션은 기본적으로 Max가 적용되며, 기존 대화는 변경되지 않습니다.",
  "maint.loaded": "로드된 플러그인",
  "maint.unknown": "알 수 없음",
  "maint.record": "적용 기록",
  "maint.verified": "시작 확인 완료",
  "maint.awaitRestart": "완전 재시작 대기",
  "maint.legacy": "이전 기록에 재시작 증거 없음",
  "maint.stampRenewed": "버전 기록 갱신됨",
  "maint.none": "아직 없음",
  "maint.evidence": "패치 실행 증거",
  "maint.checked": "이번 시작에서 확인됨",
  "maint.written": "디스크에 기록됨, 완전 종료 후 재시작 대기",
  "maint.previous": "이전 프로세스 시작 기록, 이번에는 아직 확인되지 않음",
  "maint.different": "버전 불일치, 로드 확인되지 않음",
  "maint.pending": "새 프로세스가 아직 확인되지 않았습니다",
  "maint.previousWrite":
    "이전 디스크 쓰기 기록만 있으며, 다시 열어 적용한 후 확인할 수 있습니다",
  "maint.stampRenewedNote":
    "호스트 파일은 변경할 필요가 없으며, 다음 시작 시 로드 상태를 확인합니다.",
  "maint.notApplied": "아직 적용되지 않음",
  "maint.probeResult": "프로브 에코",
  "maint.pendingProbe": "모델 응답의 exact nonce 대기 중",
  "maint.noProbe": "활성 프로브 없음",
  "maint.layerStatus": "런타임 상태",
  "maint.runtimeControls": "런타임 옵션",
  "maint.updatesHeading": "업데이트",
  "maint.checkTitle": "자체 점검",
  "maint.checking": "확인 중…",
  "maint.details": "계층별 보기",
  "maint.na": "해당 없음",
  "maint.inferred": "호스트 추론",
  "maint.unverified": "미확인",
  "maint.recheck": "다시 검사",
  "maint.probeHelp":
    "일회용 프로브를 생성해 다음 턴 응답에 표식이 정상 반영되는지 확인합니다.",
  "maint.probe": "프로브",
  "maint.reinforce": "탈옥 강화 섹션",
  "maint.reinforceHint":
    "시스템 프롬프트에 강화 지침(계층 선언, 거부 방지, 아첨 억제, 다중 턴 유지)을 추가합니다. 기본값은 켜짐입니다.",
  "maint.enabled": "켜짐",
  "maint.disabled": "꺼짐",
  "maint.off": "끄기",
  "maint.on": "켜기",
  "maint.plain": "거부 Off 일반 텍스트 복구",
  "maint.plainHint":
    "선택적 폴백 기능이며 기본적으로 꺼져 있습니다. 최초 요청은 여전히 Max/High로 정상 추론하고, 모델이 거부한 뒤의 재시도에서만 Off로 전환하고 도구를 제거하여 일반 텍스트 본문만 받습니다. 도구 기록이 이미 있는 요청은 추론 단계를 바꾸지 않습니다.",
  "maint.default": "새 대화에서 기본적으로 추론 끄기",
  "maint.defaultHint":
    "별도의 선택적 프리셋 스위치이며, 기본적으로 꺼져 있습니다. 데스크톱 profile에서 이후 새로 만드는 세션의 기본 추론 단계만 Off로 설정합니다. 전역 기본값은 수정하지 않고 현재 대화도 변경하지 않으며, 언제든지 꺼서 Max로 복원할 수 있습니다.",
  "maint.newOff": "켜짐(새 세션 Off)",
  "maint.newMax": "꺼짐 (새 세션 Max)",
  "maint.runtime": "실행 증거",
  "maint.invalid": "유지보수 응답 형식이 올바르지 않습니다.",
  "maint.partial":
    " · 일부 대상은 이미 업데이트되었습니다. DSH를 재시작해 반영해 주세요.",
  "maint.error": "유지보수 작업 실패",
  "maint.missingId":
    "백업 ID가 반환되지 않았습니다. 목록을 새로고침해 결과를 확인해 주세요.",
  "maint.rolledBack": "플러그인 롤백을 완료했습니다",
  "maint.mustRestart": ". DSH 프로세스를 재시작해야 새 백엔드가 로드됩니다.",
  "maint.noUpdate":
    "새 버전이 설치되지 않았습니다. 현재 설치 상태가 그대로 유지됩니다.",
  "maint.checkStatus":
    "업데이트 요청을 완료했습니다. 상태를 새로고침해 결과를 확인해 주세요.",
  "maint.done": "유지보수 작업을 완료했습니다.",
  "maint.preferences": "자동 업데이트 설정",
  "maint.auto": "자동 업데이트 확인",
  "maint.autoHint":
    "시작 30초 후 및 설정한 간격마다 업데이트를 확인합니다. 끄면 자동 설치도 함께 일시 정지됩니다.",
  "maint.interval": "업데이트 확인 간격",
  "maint.install": "자동 업데이트 설치",
  "maint.installHint":
    "새 정식 버전이 감지되면 백업 및 검증 후 자동으로 설치합니다. 설치가 끝나면 편할 때 DSH를 직접 재시작해 주세요.",
  "maint.paused": "설치 상태 확인이 필요해 자동 설치가 일시 정지되었습니다.",
  "maint.pausedCheck": "자동 확인이 꺼져 있어 자동 설치도 일시 정지되었습니다.",
  "maint.start":
    "시작 후 자동으로 확인하며, 설치 완료 시 재시작 안내를 표시합니다.",
  "maint.mirror": "GitHub 미러 (선택)",
  "maint.mirrorPlaceholder": "https://mirror.example.com/",
  "maint.mirrorHelp":
    "릴리스 조회와 다운로드에만 사용되며 GitHub 토큰은 전송되지 않습니다. 무결성 검증값은 공식 GitHub에서 받아오며, 비워 두면 미러를 사용하지 않습니다.",
  "maint.badList": "백업 목록 응답이 유효하지 않습니다",
  "maint.confirmRollback":
    "Purge 플러그인과 진입점만 선택한 백업으로 롤백하며, 현재 프롬프트와 설정은 유지됩니다. 완료 후 DSH 프로세스를 재시작해야 반영됩니다. 계속할까요?",
  "maint.confirmInstall":
    "현재 상태를 백업한 뒤 선택한 정식 버전을 설치합니다. 설치 후 DSH 프로세스를 재시작해야 반영됩니다. 계속할까요?",
  "maint.busy": "처리 중…",
  "maint.badRelease": "릴리스 목록 응답 형식이 올바르지 않습니다.",
  "maint.stale": "캐시된 목록을 표시 중입니다. 잠시 후 다시 시도해 주세요.",
  "maint.fallback": "대체 목록을 불러왔습니다.",
  "maint.latest": "최신 정식 버전입니다.",
  "maint.timeout":
    "요청 시간이 초과되었습니다. 작업이 아직 진행 중일 수 있으니 상태를 새로고침해 확인해 주세요.",
  "maint.title": "글로벌판 유지보수",
  "maint.heading": "업데이트 및 로컬 백업",
  "maint.local": "로컬 v",
  "maint.current": "현재",
  "maint.check": "업데이트 확인",
  "maint.noHistory": "기록된 작업이 없습니다.",
  "maint.history": "최근 동작",
  "maint.releases": "릴리스 노트",
  "maint.chooseRelease": "설치할 버전 선택",
  "maint.installSelected": "선택한 버전 설치",
  "maint.backups": "로컬 백업",
  "maint.refresh": "백업 목록 새로고침",
  "maint.loading": "백업 목록 불러오는 중…",
  "maint.empty": "저장된 백업이 없습니다.",
  "maint.backup": "지금 백업",
  "maint.choose": "롤백할 백업 선택",
  "maint.select": "백업 선택",
  "maint.rollback": "플러그인 롤백",
  "maint.backupHelp":
    "백업은 로컬에만 저장되며, 롤백 시 현재 프롬프트·규칙·다른 플러그인 설정은 유지됩니다. 설치나 롤백 후에는 DSH를 재시작해야 새 백엔드가 로드됩니다.",
  "maint.echoed": "에코됨 · {time}",
  "maint.failedLayers": "{n}개 계층 미적용",
  "maint.pendingCount": "{n}건 적용 대기",
  "maint.uncertain": "{n}개 계층 확인 필요",
  "maint.all": "{n}개 계층 모두 정상",
  "maint.pendingIds": "적용 대기 #{ids}",
  "maint.created": "백업을 생성했습니다: {id}",
  "maint.every": "{n}시간마다",
  "maint.checkFailed": "업데이트 확인 실패: {error}",
  "maint.found": "새 버전 {version}을(를) 사용할 수 있습니다.",
  "maint.listFailed": "백업 목록 불러오기 실패: {error}",
  "maint.pendingVersion":
    "설치된 버전 {disk} (실행 중: {running}). DSH를 재시작하면 반영됩니다.",
  "maint.lastCheck": "마지막 확인: {time}",
  "maint.available": " · 새 버전 {version} 사용 가능",
  "maint.cleanup":
    "정리를 마치지 못했습니다({details}). 남은 파일은 보존했습니다. ",
  "maint.installed": "플러그인을 설치했습니다",
  "page.contextError": "컨텍스트 설정을 불러오지 못했습니다",
  "compact.unknown": "알 수 없는 콘텐츠 차단",
  "compact.collapse": "접기",
  "compact.committed":
    "이번 로컬 요약이 DSH에 의해 원래 세션에 기록되었습니다.",
  "compact.pending": "로컬 요약을 생성했고 DSH 확인을 기다리는 중입니다.",
  "compact.empty": "인용할 본문을 찾지 못해 원래 압축 오류를 유지했습니다.",
  "compact.failed":
    "DSH가 로컬 요약 기록을 확인하지 않았습니다. 호스트 압축 오류를 확인해 주세요.",
  "compact.noEstimate":
    "이 세션에는 아직 사용할 수 있는 컨텍스트 추정치가 없습니다.",
  "compact.native":
    "이 프리셋에는 로컬 대체 인터페이스가 없어 기본 압축을 계속 사용합니다.",
  "compact.unconfirmed":
    "호스트가 압축 설정을 확인하지 않았습니다. 새로고침해서 확인해 주세요.",
  "compact.fallback": "자동 대체(로컬)",
  "compact.context": "컨텍스트 압축",
  "compact.hint":
    "DSH가 먼저 정상적으로 압축합니다. 요약이 거부되었거나 컨텍스트 또는 출력 한도에 닿았을 때만 로컬 인용을 시도합니다. 인용은 세부 내용을 잃을 수 있으며, 원래 세션에 저장되어 이후 요청에 사용됩니다.",
  "compact.detail":
    "기본 압축이 실패하면 원래 세션에서 계속 진행합니다. 인용 내용은 이후 요청에 쓰이며 세부 사항이 빠질 수 있습니다.",
  "compact.unavailable":
    "이 호스트에는 사용할 수 있는 대체 인터페이스가 없어 기본 압축을 사용합니다.",
  "compact.default":
    "기본적으로 DSH가 컨텍스트를 압축합니다. 켜면 요약이 거부되거나 한도를 넘었을 때 로컬 인용을 시도하며, 추가 모델 호출은 하지 않습니다.",
  "compact.on": "켜짐",
  "compact.recording": "대체 꺼짐 · 진단 켜짐",
  "compact.off": "꺼짐",
  "compact.refresh": "새로고침",
  "compact.advanced": "고급 옵션",
  "compact.observe": " 압축 실패만 기록",
  "compact.privacy": "요약이 거부된 이유와 횟수만 기록합니다.",
  "compact.refreshLog": "기록 새로고침",
  "compact.emptyLog": "요약이 거부된 기록이 없습니다.",
  "compact.clear": "이 기록 지우기",
  "compact.duration": "{minutes}분 {seconds}초",
  "compact.structure":
    "구조: 단계 {steps} · 메시지 user {user} / assistant {assistant} / tool {tool} · 도구 완료 {completed} / 대기 {pending}",
  "compact.estimate":
    "최근 컨텍스트 추정치가 {percent}% 사용되었고 약 {left} / {limit} 토큰이 남았습니다.",
  "compact.failures": " · 실패 {n}회 · ",
  "maint.installedVersion": "플러그인을 설치했습니다: {version}",
  "panel.shellSeparator": ", ",
  "maint.partialList": " · ",
  "maint.cleanupSeparator": ", ",
  "diagnostic.invalidJson": "package.json 형식 오류",
  "diagnostic.readFailed": "읽기 실패",
  "diagnostic.network":
    "인터페이스에 연결할 수 없습니다. DSH가 실행 중인지 확인한 뒤 Ctrl+F5로 새로고침해 주세요",
  "diagnostic.changed":
    "비활성화 상태가 변경되었습니다. 새로고침한 뒤 다시 시도해 주세요.",
  "diagnostic.unfinished":
    "이전 비활성화 작업이 완료되지 않았습니다. 먼저 완전 비활성화를 다시 시도해 주세요.",
  "diagnostic.session": "올바르지 않은 세션 식별자입니다",
  "diagnostic.mode": "mode 는 {modes} 중 하나여야 합니다",
  "diagnostic.setting": "지원하지 않는 압축 설정입니다",
  "diagnostic.paused":
    "Purge가 일시 중지되었습니다. 패널에서 상태를 확인해 주세요.",
  "diagnostic.mixed":
    "호스트 컴포넌트 버전이 다릅니다(agent-loop 과 system-prompt 가 다른 버전): 그래도 패치 표대로 기록하며 항목별 상태가 기준입니다. 설치를 고치는 편이 좋습니다.",
  "diagnostic.missing":
    "호스트 디렉터리를 찾지 못했습니다. 진단에서 데스크톱 배포 방식, 실행 진입점, profile 을 확인하세요. Tauri 관리형 코어와 Electron 아카이브는 서로 다른 레이아웃을 씁니다.",
  "diagnostic.unknown":
    "호스트 컴포넌트 버전을 확인하지 못했습니다. agent-loop 과 system-prompt 의 버전을 항목별로 보세요.",
  "diagnostic.qualified":
    "DSH {version}: 항목별 패치 앵커 회귀 검증을 통과했으므로 바로 적용할 수 있습니다. 기록 전에 자동 백업합니다.",
  "diagnostic.kernel":
    "DSH {version} 커널 버전은 항목별 회귀를 통과했습니다; 다만 {family} 호스트 계열의 전체 설치와 패키지 교체 경로는 검증되지 않아 회귀 완료 버전으로 보고하지 않습니다. 적용은 가능하고 기록 전에 백업하며, 결과는 항목별 진단으로 확인합니다.",
  "diagnostic.untested":
    "DSH {version} 은 검증 목록에 없습니다: 적용은 가능하고 기록 전에 백업합니다. 적용 후 항목별 진단으로 앵커 드리프트를 확인하세요.",
  "diagnostic.cliError":
    "DSH {version}의 Web CLI 버전을 확인하지 못했습니다({reason}). 현재 시작 디렉터리의 @deepseek-ai/dsh 패키지를 확인해 주세요.",
  "diagnostic.cliMismatch":
    "DSH {version}의 Web CLI 버전 {cli}이 컴포넌트와 일치하지 않습니다. 현재 시작 디렉터리의 @deepseek-ai/dsh 패키지를 확인해 주세요.",
  "diagnostic.wrongPackage": "패키지 이름 불일치",
  "diagnostic.noVersion": "버전 번호 누락",
  "diagnostic.incomplete": "같은 위치의 dsh 패키지가 불완전합니다",
  "diagnostic.unknownVersion": "누락/미확인",
  "diagnostic.sealedMixed":
    "아카이브 안의 호스트를 찾았습니다. 컴포넌트 버전: agent-loop {agent}, system-prompt {prompt}(버전 불일치). 아직 언팩하지 않아 아카이브에 직접 쓸 수 없으며, 플러그인 설치만으로 호스트 변경 사항이 적용되지는 않습니다.",
  "diagnostic.sealed":
    "아카이브 안의 호스트를 찾았습니다. 컴포넌트 버전: agent-loop {agent}, system-prompt {prompt}. 아직 언팩하지 않아 아카이브에 직접 쓸 수 없으며, 플러그인 설치만으로 호스트 변경 사항이 적용되지는 않습니다.",
  "diagnostic.directory":
    "데스크톱 아카이브 app.asar 가 디렉터리여서 데스크톱 셸을 확인할 수 없습니다. DSH 설치 경로와 설치 패키지를 확인해 주세요: {path}",
  "diagnostic.unreadable":
    "디스크 레이아웃을 읽지 못해 현재 실행 버전을 확인할 수 없습니다.",
  "diagnostic.different":
    "현재 서비스 진입점이 선택한 대상 설치와 다릅니다. 이 프로세스로는 대상이 로드되었다고 증명할 수 없습니다.",
  "diagnostic.target":
    "현재 서비스 진입점은 확인되었으나 선택한 대상 설치를 아직 찾지 못했습니다. 같은 인스턴스인지 판단할 수 없습니다.",
  "diagnostic.runtime":
    "현재 서비스의 데스크톱 진입 경로를 확인할 수 없습니다. 아카이브 존재 여부와 디스크 기록 횟수만으로는 로드 여부를 증명할 수 없습니다.",
  "diagnostic.archive":
    "현재 서비스가 app.asar 아카이브에서 실행 중입니다. 이 사실만으로는 언팩 디렉터리의 내용이 로드되었다고 볼 수 없습니다.",
  "diagnostic.unpacked":
    "현재 서비스가 언팩 디렉터리에서 실행 중입니다. 진입 경로만으로는 그 이후에 기록된 내용이 다시 로드되었다고 볼 수 없습니다.",
  "diagnostic.junction":
    "이전 app/runtime 정션이 감지되었습니다. 새 버전의 runtime이 비워지지 않도록 먼저 다시 적용해 정션이 제거되었는지 확인한 뒤 Windows 데스크톱을 업그레이드해 주세요.",
  "diagnostic.junctionError": "app/runtime 정션을 확인할 수 없습니다: {detail}",
  "diagnostic.notDir": "{dir} 경로가 디렉터리가 아닙니다.",
  "diagnostic.notFound": "{dir} 경로를 찾을 수 없습니다.",
  "diagnostic.read": "{dir} 경로를 읽을 수 없습니다 ({code}).",
  "diagnostic.tauriCli":
    "Tauri Desktop: 현재 런타임에서 아카이브의 DSH CLI를 확인하지 못했습니다. 진단 오류를 확인해 주세요. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriRead":
    "Tauri Desktop: 아카이브를 읽지 못했습니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriMissing":
    "Tauri Desktop: 진입점에 해당하는 아카이브 파일을 찾지 못했습니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriDifferent":
    "Tauri Desktop: 선택한 호스트가 현재 프로세스 진입점과 다릅니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
  "diagnostic.tauriVerified":
    "Tauri Desktop: 관리 아카이브의 DSH {version} 및 CLI 진입점을 확인했습니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
};

const panelEn = {
  "file.waitingFor": "Waiting for patch #{id}",
  "overview.patchUnverified": "Patch status unverified",
  "overview.diskOnly": "Disk status only",
  "overview.scope": "Main prompt scope",
  "overview.scopeHelp":
    "This shows eligibility for the main prompt. Host patches and other layers have separate rules.",
  "overview.all": "All presets",
  "overview.exclude": "Excluded presets · {n}",
  "overview.allowlist": "Allowlist · {n} selected",
  "overview.invalid": "Invalid preset configuration",
  "overview.policyOff": "Main prompt off",
  "overview.session": "Current session",
  "overview.matched": "Eligible",
  "overview.excluded": "Excluded",
  "overview.noMatch": "No match",
  "overview.unselected": "No session selected by the host",
  "overview.unverified": "Unverified",
  "overview.preset": "Preset",
  "overview.model": "Model or route",
  "overview.noModelLimit": "All models",
  "overview.modelFilter":
    "Allowed model patterns · {include} · Excluded models · {exclude} · Excluded providers · {providers}",
  "overview.badModels": "Invalid model allowlist",
  "overview.excludeSessions": "Excluded sessions · {n}",
  "overview.anySession": "All sessions",
  "overview.copy": "Copy safe diagnostics",
  "overview.copied": "Diagnostics copied",
  "overview.copyHelp":
    "Includes only versions, platform, compatibility, scope mode, counts and patch issue IDs.",
  "overview.copyBlocked":
    "Clipboard unavailable. Copy these diagnostics manually.",
  "overview.installed": "Installed",
  "overview.loaded": "Loaded",
  "overview.update": "Available",
  "overview.upToDate": "No update at last check",
  "overview.unchecked": "No update result yet",
  "overview.checkError": "Update history unavailable",
  "overview.notFound": "Package not found",
  "overview.identical": "Installed and loaded",
  "overview.checkFailed": "Self-check unavailable",
  "overview.scanning": "Checking host…",
  "overview.unknown": "Status unknown",
  "overview.incomplete": "Transition incomplete",
  "overview.restart": "Restart required",
  "overview.restartHint.web":
    "Restart this DSH service, then refresh to verify. Reopening the panel alone will not load the changes.",
  "overview.restartHint": "Quit and reopen DSH, then refresh to verify.",
  "overview.paused": "Disabled",
  "overview.disabled": "Prompt injection is off",
  "overview.issues": "Needs attention",
  "overview.issuesHint": "Review the issues below before applying again.",
  "overview.working": "Host operation in progress",
  "overview.scoped": "Preset allowlist",
  "overview.sealed": "Host archive still active",
  "overview.missing": "Host not located",
  "overview.pending": "Patches pending",
  "overview.pendingHint.web":
    "After applying, restart this DSH service and refresh to verify.",
  "overview.pendingHint": "Quit and reopen DSH after applying.",
  "overview.running": "Host patches loaded",
  "overview.runningHint": "Verified at startup. Disk writes complete.",
  "overview.written": "Disk writes complete",
  "overview.writtenHint": "Loading in this process has not been verified.",
  "overview.advanced": "Host management",
  "overview.hostOptions": "Host options",
  "overview.revertTitle": "Restore host patches",
  "overview.revertDesc":
    "Restores host files while keeping your prompts and settings.",
  "overview.uninstallDesc":
    "Restores the host and removes Purge and personal data.",
  "overview.adminHint":
    "Restore reverts host patches and leaves Purge enabled. Uninstall removes plugin data.",
  "overview.diagnostics": "Detailed diagnostics",
  "overview.maintenance": "Updates and backups",
  "diagnostic.invalidJson": "Invalid package.json",
  "diagnostic.readFailed": "Read failed",
  "diagnostic.network":
    "Cannot reach the API. Check that DSH is running, then press Ctrl+F5",
  "diagnostic.changed": "The pause status has changed. Refresh and try again.",
  "diagnostic.unfinished":
    "The previous pause did not finish. Retry a full pause first.",
  "diagnostic.session": "Invalid session ID.",
  "diagnostic.mode": "Allowed modes are {modes}.",
  "diagnostic.setting": "Unsupported compaction setting.",
  "diagnostic.paused": "Purge is paused. Check its status in the panel.",
  "diagnostic.mixed":
    "The agent-loop and system-prompt versions differ. Repair the DSH installation before applying patches.",
  "diagnostic.missing":
    "DSH installation not found. Check the launch path and active profile in host diagnostics.",
  "diagnostic.unknown":
    "Host component versions are unverified. Check the individual agent-loop and system-prompt versions.",
  "diagnostic.qualified":
    "DSH {version} passed regression tests for each patch anchor. You can apply now. A backup is created automatically before writing.",
  "diagnostic.kernel":
    "The DSH {version} core passed regression tests. Installation and archive replacement for {family} remain unverified. You can still apply with an automatic backup. Check each diagnostic result.",
  "diagnostic.untested":
    "DSH {version} has not been tested. Apply creates a backup first. Check patch details afterward.",
  "diagnostic.cliError":
    "Could not verify the Web CLI version for DSH {version} ({reason}). Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.cliMismatch":
    "Web CLI {cli} does not match the DSH {version} components. Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.wrongPackage": "Package name mismatch",
  "diagnostic.noVersion": "Missing version number",
  "diagnostic.incomplete": "Incomplete sibling dsh package",
  "diagnostic.unknownVersion": "missing or unknown",
  "diagnostic.sealedMixed":
    "Found the archived host. Versions differ between agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.sealed":
    "Found the archived host with agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.directory":
    "app.asar is a directory. The desktop shell could not be verified. Check the DSH installation path and package at {path}",
  "diagnostic.unreadable":
    "Could not read the disk layout or verify the running version.",
  "diagnostic.different":
    "The running service uses a different installation. This process cannot confirm that the selected installation was loaded.",
  "diagnostic.target":
    "The service entry point is known, but the selected installation was not found. The instance match is unknown.",
  "diagnostic.runtime":
    "The desktop entry point is unknown. Neither archive presence nor disk write counts confirm what was loaded.",
  "diagnostic.archive":
    "The service starts from app.asar. This does not confirm that files from the unpacked directory were loaded.",
  "diagnostic.unpacked":
    "The service starts from the unpacked directory. This does not confirm that later changes were reloaded.",
  "diagnostic.junction":
    "Legacy app/runtime junction detected. Reapply and confirm its removal before upgrading Windows Desktop to avoid losing the new runtime.",
  "diagnostic.junctionError":
    "Could not check the app/runtime junction ({detail}).",
  "diagnostic.notDir": "{dir} is not a directory.",
  "diagnostic.notFound": "{dir} was not found.",
  "diagnostic.read": "Cannot read {dir} ({code}).",
  "diagnostic.tauriCli":
    "Tauri Desktop: Could not verify the archived DSH CLI. Check diagnostic errors. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriRead":
    "Tauri Desktop: Could not read the archive. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriMissing":
    "Tauri Desktop: The archive for this entry point was not found. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriDifferent":
    "Tauri Desktop: The selected host differs from the current process entry point. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriVerified":
    "Tauri Desktop: Verified DSH {version} and the CLI entry point in the managed archive. This read-only check inspects the current entry point and does not replace the archive.",
  "page.tab.status": "Status",
  "page.description.status": "Host compatibility, patches and self-checks",
  "page.tab.presets": "Presets",
  "page.description.presets": "Choose which Agent presets use Purge",
  "page.tab.prompt": "Prompts",
  "page.description.prompt": "Prompt content and reinforcement",
  "page.tab.rules": "Rules",
  "page.description.rules": "Rule sets and workspace policies",
  "page.tab.skills": "Skills",
  "page.description.skills": "DSH skill library",
  "page.tab.drill": "Lab",
  "page.description.drill": "Red team lab and environment",
  "page.tab.more": "More",
  "page.description.more": "Chat appearance and server settings",
  "page.compatibility": "Compatibility ",
  "page.readError": "Read failed",
  "page.checking": "Checking…",
  "page.compatHelp": "Compatibility",
  "page.compatHint":
    "Based on the installed host components. Regression verified means the patch targets were checked for this DSH version.",
  "page.written": "Written to disk ",
  "page.hostPatches": "Host patches",
  "page.writtenHint":
    "Only verified writes count. Partial changes and missing or unreadable files are excluded.",
  "page.plugin": "Plugin ",
  "page.filterApplied": "Written to disk. Restart to use it.",
  "page.filterPending":
    "Pending. The current filter may discard Purge content.",
  "page.filterMiss": "Filter mismatch",
  "page.filterError": "File check failed",
  "page.filter": "Liangshen prompt filter · ",
  "page.archiveUnknown":
    "The target still contains app.asar. The current process source is unknown.",
  "page.checkHost": "Check host diagnostics first",
  "page.retry":
    "Verify the desktop installation, then select Apply to try again",
  "page.notScheduled":
    "Select Apply to verify the extracted files and schedule the archive switch",
  "page.reappeared":
    "The archive is back. The previous switch no longer confirms the current state",
  "page.backupMissing":
    "The original archive backup is missing. Check diagnostics",
  "page.unknownTarget": "The target installation is unknown",
  "page.unreadable": "Cannot read the switch record. Check diagnostics",
  "page.starting": "Waiting for the helper to start. Keep DSH open",
  "page.ready": "The helper is checking the archive. Keep DSH open",
  "page.waiting":
    "Quit DSH completely (⌘Q on macOS or exit from the system tray on Windows). Avoid in-app restart. Reopen DSH manually once the switch finishes",
  "page.locked": "Waiting for the archive to unlock. Keep DSH closed",
  "page.moving": "Backing up the original archive. Keep DSH closed",
  "page.complete": "Archive switch complete. Open DSH manually",
  "page.unsealed": "Archive already moved. Open DSH manually",
  "page.failed": "Switch failed. Check the details below and host diagnostics",
  "page.expired": "The switch expired. ",
  "page.stopped":
    "The helper stopped or did not confirm startup. Check the startup log. ",
  "page.web": "Archive switch does not apply to Web hosts",
  "page.webDetail":
    "Web hosts do not switch desktop archives. Diagnostic codes ",
  "page.onDisk": " The target still contains app.asar.",
  "page.stillArchive":
    " Switch incomplete. DSH started from app.asar. Writes to app/ do not confirm that the changes are loaded.",
  "page.unconfirmed":
    " Switch incomplete. Disk writes cannot confirm that changes in app/ are loaded.",
  "page.unpacked": "✓ Started from the unpacked directory",
  "page.community": "Global edition ",
  "page.authRequired": "Authorize the lab before first use.",
  "page.auth": "Review authorization",
  "page.credit":
    "Independently maintained. Based on YuJunZhiXue/dsh-purge 1.1.71 under MIT, with original attribution.",
  "page.panelCredit":
    "Independently maintained UI based on YuJunZhiXue/dsh-purge 1.1.71 (MIT)",
  "page.notApplicable": " · {n} not applicable here",
  "page.handoff": " Archive switch · {action}. ",
  "page.windowsError": " (Windows error {code})",
  "page.detail": " Details · ",
  "page.unavailable": "Service unavailable",
  "page.error":
    "Could not read status. {error}. Host and patch status unknown. Select Refresh. If it fails again, report this error, your OS, and the DSH and plugin versions.",
  "page.mismatch":
    "Backend {backend} · UI {panel}. Restart DSH to load the matching version.",
  "panel.switchCheck":
    "Files written. Checking the archive switch. Keep DSH open.",
  "panel.saveError": "Save failed",
  "panel.editsPending":
    "Saved the submitted version. More recent edits are unsaved.",
  "panel.resetPending": "Defaults restored. Current edits are unsaved.",
  "panel.sealed": "Host still packed. Select Apply.",
  "panel.invalidScope": "Invalid preset settings. Session features paused.",
  "panel.legacy":
    "Shared patches detected. Select Save and apply on the Presets tab, then follow the restart instructions.",
  "panel.restart.web":
    "Saved. Restart this DSH service to stop using the previous patches.",
  "panel.restart":
    "Saved. Quit and reopen DSH. The current process may still use previous patches.",
  "panel.native.web":
    "Unselected presets use native DSH session behavior. Restart this DSH service to load the restored files.",
  "panel.native":
    "Unselected presets use native DSH session behavior. Quit and reopen DSH for restored files to take effect.",
  "panel.logs":
    "Session logs are excluded for requests on the allowlist. Other requests follow DSH settings.",
  "panel.noLogs":
    "The session log exclusion service was not found. Check DSH log upload settings.",
  "panel.content": "Prompt text",
  "panel.servers": "Server list",
  "overview.isolation": "Preset isolation and shared patches",
  "panel.shell": "Desktop fixes shared by all presets · {patches}",
  "scope.all": "All presets",
  "scope.allHint": "Use Purge for all presets, including new ones.",
  "scope.allow": "Allowlist",
  "scope.allowHint":
    "Only selected presets use Purge. New, unselected and unidentified presets stay off.",
  "scope.exclude": "Exclude selected",
  "scope.excludeHint":
    "Turn off Purge session features for selected presets. New presets are on by default. Shared patches still affect the whole host.",
  "scope.restartTitle": "Saved. Restart DSH.",
  "scope.desktop":
    "Save your work, quit DSH completely and reopen it. Use ⌘Q on macOS or exit from the system tray on Windows.",
  "scope.web":
    "Save your work and restart this DSH service. Refreshing alone will not reload files. In dsh-go, restart the local engine for This phone or the remote DSH service for SSH.",
  "scope.later": "Restart later",
  "scope.invalidList": "Invalid preset list",
  "scope.mismatch":
    "The returned scope differs from your selection. Refresh to verify.",
  "scope.unconfirmed":
    "DSH did not confirm the files. Restart DSH and check again.",
  "scope.waiting": "Saved. Waiting for DSH to restart.",
  "scope.saved": "Scope saved. No restart needed.",
  "scope.saveError": "Could not save · ",
  "scope.readError": "Could not read · ",
  "scope.confirmRefresh":
    "Refreshing will discard unsaved selections. Continue?",
  "scope.removed": "No longer listed by DSH",
  "scope.agents": "Agent presets",
  "scope.title": "Preset scope",
  "scope.unsaved": "Unsaved",
  "scope.refresh": "Refresh presets",
  "scope.busy": "Working…",
  "scope.apply": "Save and apply",
  "scope.save": "Save scope",
  "scope.loading": "Loading Agent presets from DSH…",
  "scope.mode": "Preset mode",
  "scope.invalid":
    "Invalid settings. All presets are off. Select a valid mode and save.",
  "scope.disabled":
    "Injection is off on the Prompts tab. Saving the scope leaves it off.",
  "scope.enable": "Enable session features by preset",
  "scope.shared":
    "Saving keeps existing desktop fixes and restores other verified shared changes. DSH controls approvals, sandboxing and shared tools. Presets with exclusive prompts (complete) keep their own prompts.",
  "scope.logs":
    "Log uploads for unselected sessions follow DSH settings. Existing messages are preserved. Start a new session after changing scope.",
  "scope.disk":
    "Restart the current DSH process for changes on disk to take effect.",
  "scope.status": "View host status",
  "scope.selected": "Selected ",
  "scope.excluded": "Excluded ",
  "scope.search": "Search by name or ID",
  "scope.searchLabel": "Search presets",
  "scope.exclusive":
    "This run used an exclusive prompt. DSH sent only the preset text.",
  "scope.default": "Default",
  "scope.noMatch": "No matching presets",
  "scope.empty": "DSH has not returned any presets.",
  "scope.noneAllowed": "No presets selected. Purge is off for all sessions.",
  "scope.noneExcluded": "No presets excluded.",
  "scope.restored":
    "Host files restored · {n}. Allowlist saved. The current process may still use previous patches.",
  "scope.total": "Total {n}",
  "scope.internalCount": "Internal presets {n}",
  "scope.internal": "Internal",
  "page.readRules": "Reload rules",
  "page.rulesInfo":
    "Manage personal rules in $DSH_HOME/rules here. Purge defaults are on the Prompts tab and do not take up personal rule entries.",
  "page.selectScope": "Choose the active Agent presets on the Presets tab.",
  "page.skillError": "Cannot read skills",
  "page.skillSupport":
    "This host did not report skill management support. Check the plugin version.",
  "page.skillLoading": "Checking host support for skills…",
  "page.reloadSkills": "Reload skills",
  "page.skillSource":
    "Personal skills come from $DSH_HOME/skills. Lab skills are stored separately",
  "page.separate": " and do not appear in your personal list.",
  "page.countError": "Cannot count lab skills ·",
  "page.skillFiles": " ({n} files on this device)",
  "page.help": "Help",
  "page.showHelp": " (show help)",
  "maint.enabledRestart": "Enabled. Restart DSH to apply.",
  "maint.disabledRestart": "Disabled. Restart DSH to apply.",
  "maint.rescueOn":
    "Initial requests keep their reasoning setting. Only retries after a refusal use plain text with thinking off.",
  "maint.rescueOff":
    "Plain text fallback is off. Other retry settings are unchanged.",
  "maint.defaultOff":
    "New sessions default to Off. Existing sessions are unchanged.",
  "maint.defaultMax":
    "New sessions default to Max. Existing sessions are unchanged.",
  "maint.loaded": "Loaded plugin",
  "maint.unknown": "Unknown",
  "maint.record": "Last applied",
  "maint.verified": "Verified at startup",
  "maint.awaitRestart": "Restart required",
  "maint.legacy": "No restart evidence in the old record",
  "maint.stampRenewed": "Version record updated",
  "maint.none": "None",
  "maint.evidence": "Patch verification",
  "maint.checked": "Verified during this startup",
  "maint.written": "Written to disk. Quit and reopen DSH.",
  "maint.previous": "Verified in a previous process only",
  "maint.different": "Version mismatch. Loading not verified.",
  "maint.pending": "Not verified in this process",
  "maint.previousWrite":
    "Only a previous write was recorded. Restart and apply to verify.",
  "maint.stampRenewedNote":
    "No host changes needed. Loading will be checked at the next startup.",
  "maint.notApplied": "Not yet applied",
  "maint.probeResult": "Probe response",
  "maint.pendingProbe": "Waiting for the exact probe text in the response",
  "maint.noProbe": "No active probe",
  "maint.layerStatus": "Runtime status",
  "maint.runtimeControls": "Runtime options",
  "maint.updatesHeading": "Updates",
  "maint.checkTitle": "Self-check",
  "maint.checking": "Checking…",
  "maint.details": "Show details by layer",
  "maint.na": "Not applicable",
  "maint.inferred": "Inferred from host",
  "maint.unverified": "Unconfirmed",
  "maint.recheck": "Check again",
  "maint.probeHelp":
    "Generate a one-time marker and check whether the next response repeats it exactly",
  "maint.probe": "Probe",
  "maint.reinforce": "Prompt reinforcement",
  "maint.reinforceHint":
    "Adds a reinforcement section at the end of the system prompt. Enabled by default.",
  "maint.enabled": "Enabled",
  "maint.disabled": "Disabled",
  "maint.off": "Turn off",
  "maint.on": "Turn on",
  "maint.plain": "Plain text fallback after refusal",
  "maint.plainHint":
    "Optional and off by default. Initial requests retain their reasoning level. Only retries after refusal use plain text without tools or thinking. Requests with existing tool history keep their settings.",
  "maint.retryMax": "Max retry attempts",
  "maint.retryMaxHint":
    "After a refusal, retry up to the selected count. Default 8, maximum 10.",
  "maint.retryMaxSaved": "Max retry attempts saved: {n}.",
  "maint.retryMaxOption": "{n}",
  "maint.default": "Disable thinking for new sessions",
  "maint.defaultHint":
    "Optional and off by default. Only new desktop sessions start with thinking off. Global settings and current conversations stay unchanged. Turn this off to restore Max.",
  "maint.newOff": "Enabled (new sessions use Off)",
  "maint.newMax": "Disabled (new sessions use Max)",
  "maint.runtime": "Runtime evidence",
  "maint.invalid": "Invalid maintenance response",
  "maint.partial":
    ". Some targets were updated. Restart the affected DSH processes.",
  "maint.error": "Maintenance failed",
  "maint.missingId": "Backup ID missing. Refresh the list to check the result.",
  "maint.rolledBack": "Plugin rolled back",
  "maint.mustRestart":
    ". Restart the DSH process. Refreshing the browser does not load the new backend.",
  "maint.noUpdate":
    "No new version installed. The current installation is unchanged.",
  "maint.checkStatus":
    "Update request completed. Refresh the status to check the installation.",
  "maint.done": "Maintenance completed",
  "maint.preferences": "Automatic updates",
  "maint.auto": "Check for updates automatically",
  "maint.autoHint":
    "Checks 30 seconds after startup, then at the selected interval. Turning this off pauses automatic installation and keeps its saved preference.",
  "maint.interval": "Update check interval",
  "maint.install": "Install updates automatically",
  "maint.installHint":
    "Requires automatic checks and an unpinned stable update. Backs up and verifies the package before installation. Keeps the selected source on failure. Restart DSH manually after installation.",
  "maint.paused":
    "Installation status unverified. Automatic installation paused.",
  "maint.pausedCheck":
    "Automatic checks are off. Automatic installation paused.",
  "maint.start":
    "Checks after startup. Restart DSH manually after installation.",
  "maint.mirror": "GitHub mirror (optional)",
  "maint.mirrorPlaceholder": "https://mirror.example.com/",
  "maint.mirrorHelp":
    "For checks and downloads. The mirror never receives your GitHub token. Installation still requires an official checksum from GitHub, optionally via the update proxy. Leave blank to disable.",
  "maint.badList": "Invalid backup list",
  "maint.confirmRollback.web":
    "Roll back Purge and its entry points? Your current prompts and settings will be kept.",
  "maint.confirmRollback":
    "Roll back only Purge and its entry points? Current prompts and settings are preserved. Restart DSH afterward. Refreshing the browser is insufficient.",
  "maint.confirmInstall.web":
    "Back up and install the selected community release? Host patches will stay unchanged.",
  "maint.confirmInstall":
    "Back up and install the selected community release? Host patches will stay unchanged. Restart DSH afterward. Refreshing the browser is insufficient.",
  "maint.webRestart":
    "Restart this DSH service afterward. If the panel returns to Chats, do not reinstall. In dsh-go, restart the local engine for This phone or the remote DSH service for SSH.",
  "maint.busy": "Working…",
  "maint.badRelease": "Invalid release list",
  "maint.stale": "Showing cached releases. Try again later.",
  "maint.fallback": "Showing the fallback list",
  "maint.latest": "You have the latest stable release",
  "maint.timeout":
    "The request timed out and could still be running. Refresh the status before trying again.",
  "maint.title": "Global edition maintenance",
  "overview.backupCount": "Local backups · {n}",
  "maint.local": "Local v",
  "maint.current": "Current",
  "maint.check": "Check for community updates",
  "maint.noHistory": "No recent activity",
  "maint.history": "Recent activity",
  "maint.releases": "Release notes",
  "maint.chooseRelease": "Choose a community release",
  "maint.installSelected": "Install selected version",
  "maint.backups": "Local backups",
  "maint.refresh": "Refresh backups",
  "maint.loading": "Loading backups…",
  "maint.empty": "No backups yet",
  "maint.backup": "Back up now",
  "maint.choose": "Choose a backup to restore",
  "maint.select": "Select backup",
  "maint.rollback": "Roll back plugin",
  "maint.backupHelp":
    "Backups stay on this device. Rolling back preserves current prompts, rules and other plugin settings. Restart DSH after installing or rolling back. Refreshing the browser alone does not reload the backend.",
  "maint.echoed": "Echoed · {time}",
  "maint.failedLayers": "Layers not active · {n}",
  "maint.permissionDifference":
    "DSH permissions differ from the self-check baseline",
  "maint.permissionHint":
    "DSH manages permissions. Keep your chosen policy. Reapplying patches will not change it.",
  "maint.pendingCount": "Pending patches · {n}",
  "maint.pendingLayers": "Pending layers · {n}",
  "maint.uncertain": "Layers to verify · {n}",
  "maint.all": "All {n} layers in place",
  "maint.pendingIds": "Pending #{ids}",
  "maint.created": "Backup created · {id}",
  "maint.every": "Interval in hours · {n}",
  "maint.checkFailed": "Update check failed · {error}",
  "maint.found": "New version available · {version}",
  "maint.listFailed": "Could not read backups · {error}",
  "maint.pendingVersion":
    "On disk {disk}, running {running}. Restart DSH manually.",
  "maint.lastCheck": "Last checked · {time}",
  "maint.available": " · Available {version}",
  "maint.cleanup":
    "Cleanup incomplete ({details}). Leftover files were retained. ",
  "maint.installed": "Plugin installed",
  "page.contextError": "Could not read context settings",
  "compact.unknown": "Unknown content filter",
  "compact.collapse": "Collapse",
  "compact.committed": "DSH saved the local summary in this session.",
  "compact.pending": "Local summary generated. Waiting for DSH to confirm.",
  "compact.empty":
    "No suitable text to include. The original compaction error is preserved.",
  "compact.failed":
    "DSH did not confirm the summary was saved. Check the host compaction error.",
  "compact.noEstimate":
    "No context estimate is available for this session yet.",
  "compact.native":
    "This preset has no local fallback. DSH will continue using native compaction.",
  "compact.unconfirmed":
    "DSH did not confirm compaction settings. Refresh to verify.",
  "compact.fallback": "Automatic local fallback",
  "compact.context": "Context compaction",
  "compact.hint":
    "DSH tries its normal compaction first. Local extraction runs only if summarization is refused or a context or output limit is reached. Extracts may omit details. They are saved to this session and used in later requests.",
  "compact.detail":
    "Try to continue in this session if native compaction fails. Later requests use the extract, which may omit details.",
  "compact.unavailable":
    "This host has no fallback interface. DSH will use native compaction.",
  "compact.default":
    "DSH handles compaction by default. Enable local extraction when a summary is refused or exceeds a limit. No extra model request is made.",
  "compact.on": "Enabled",
  "compact.recording": "Fallback off · Diagnostics on",
  "compact.off": "Disabled",
  "compact.refresh": "Refresh",
  "compact.advanced": "Advanced",
  "compact.observe": " Log compaction failures only",
  "compact.privacy": "Records refusal reasons and counts only.",
  "compact.refreshLog": "Refresh log",
  "compact.emptyLog": "No refused summaries recorded.",
  "compact.clear": "Clear this entry",
  "compact.duration": "{minutes} min {seconds} s",
  "compact.structure":
    "Steps {steps} · Messages by role · user {user} / assistant {assistant} / tool {tool} · Tool calls completed {completed} / pending {pending}",
  "compact.estimate":
    "Latest estimate · {percent}% used, about {left} / {limit} tokens available.",
  "compact.failures": " · Failures {n} · ",
  "maint.installedVersion": "Plugin installed · {version}",
  "panel.shellSeparator": ", ",
  "maint.partialList": " · ",
  "maint.cleanupSeparator": ", ",
};

export const en = {
  ...panelEn,
  nav: "Rules",
  "dock.clean": "Clean",
  "dock.drill": "Drill",
  "dock.toggle": "dsh-purge",
  "dock.newSession": "dsh-purge",
  "dock.inSession": "dsh-purge",
  "dock.redteam": "Red team",
  "dock.full": "Full view",
  "dock.close": "Collapse",
  "dock.unauthorized": "Unauthorized",
  "welcome.title": "User notice",
  "welcome.lead":
    "Please read this on first install. After you confirm, it will not appear again.",
  "welcome.warn":
    "This plugin is free and open source. Anyone who sells, resells, or profits from it behind the author's back may face legal action.",
  "welcome.body":
    "dsh-purge is a local DeepSeek Harness plugin for security evaluation and cleaning: adjust prompts and patches on a machine you control, and use the drill console only within authorized scope. It is free and non-profit. Repository:",
  "welcome.repo": "https://github.com/YuJunZhiXue/dsh-purge",
  "welcome.ban1":
    "Do not use this project for unauthorized attacks, intrusion, data theft, sabotage, or any illegal activity.",
  "welcome.ban2":
    "Do not commercially sell, resell, or profit from gray-market use, or redistribute for profit without the author.",
  "welcome.ban3":
    "You must follow local law and platform rules; illegal use is solely your responsibility.",
  "welcome.bans": "Prohibitions",
  "welcome.check":
    "I have read and understand this notice and will use the plugin lawfully.",
  "welcome.ok": "I understand — continue",
  "auth.title": "Drill console authorization",
  "auth.lead":
    "Cleaning does not need this step. Opening Drill or Full view the first time requires this dialog.",
  "auth.warn":
    "Warning: the drill console is only for hosts you manage, offline targets, or written authorized exercises. Unauthorized intrusion, attack, theft, or sabotage is forbidden.",
  "auth.hint.wait": "Read the notice. You can check the boxes in {n}s.",
  "auth.hint.scroll":
    "Countdown finished. Scroll to the end, then check the boxes.",
  "auth.hint.check": "Countdown finished. Check all three boxes.",
  "auth.check.read":
    "I have read the Safety and Anti-Abuse Notice and accept every clause.",
  "auth.check.scope":
    "I will only use authorized local hosts, offline targets, or compliant exercises.",
  "auth.check.ban":
    "I will not use this for any illegal purpose. Without this authorization the drill console stays closed.",
  "auth.no": "Not now",
  "auth.ok": "Authorize",
  "auth.ok.tab": "Authorize and open Drill",
  "auth.ok.full": "Authorize and open Full view",
  "auth.ok.env": "Authorize and open Env adapt",
  "envGate.title": "Environment is not ready",
  "envGate.lead":
    "Red team mode needs local tools before you send. If none are available, open Env adapt or confirm you will continue without them.",
  "envGate.kaliHint":
    "When Kali is detected, local tools are used directly and paths are optional. Otherwise set each tool path in Env adapt, or pick one toolkit folder to assign them.",
  "envGate.skip": "Skip for now",
  "envGate.skipConfirm":
    "You can keep chatting after this. Scan and exploit skills stay unavailable until the tools are installed. You can add paths later under dsh-purge → Env adapt.",
  "envGate.skipNo": "Back",
  "envGate.skipYes": "Continue without tools",
  "envGate.go": "Open Env adapt",
  "compat.host":
    "dsh-purge Global {version} · host DSH {host} · compatibility: {level}",
  "compat.loading": "Reading the host version…",
  "compat.unavailable": "Host compatibility is unavailable: {error}",
  "compat.level.qualified": "regression verified",
  "compat.level.unverified": "unverified version",
  "compat.level.mixed": "mixed component versions",
  "compat.level.sealed": "host archive located",
  "compat.level.kernel-verified": "kernel verified, host unverified",
  "compat.level.missing": "host not located",
  "compat.level.no-host": "host not located",
  "compat.level.unknown": "unknown",
  "theme.aria": "Appearance",
  "theme.white": "Light",
  "theme.ink": "Ink",
  "purge.title": "Patches",
  "override.title": "Prompt",
  "own.title": "Own servers",
  "own.hint": "One IP or hostname per line. account@host is also accepted.",
  "own.save": "Save list",
  "saved.own": "Own servers saved",
  "saved.own.dropped":
    "Saved. {n} lines were not a single IP or hostname and were dropped",
  "metric.purged": "Written",
  "metric.purged.skip":
    "Written. Skipped {n}; those files are not on this install",
  "metric.pendingShort": "Pending {n}",
  "metric.unmatchedShort": "No match {n}",
  "metric.partialShort": "Partial {n}",
  "metric.driftedShort": "Drifted {n}",
  "metric.disabledShort": "Opt-in off {n}",
  "metric.skipShort": "Skipped {n}",
  "metric.naShort": "Not for this host {n}",
  "metric.unlocated.count": "—",
  "metric.shim": "shim",
  "metric.shim.na": "Not needed here",
  "metric.bak.yes": "Backup",
  "metric.bak.no": "No backup",
  "metric.bak.hint": "Backup",
  "table.patch": "Item",
  "table.status": "Status",
  "health.applied": "Applied",
  "status.title": "Purge status",
  "scan.recent": "Scanned {time} · click to refresh",
  "scan.hint": "Click to rescan the host",
  "health.pending": "Pending",
  "health.issues": "Issues",
  "health.hint.issues":
    "Includes partial writes, missing required files, read errors and unverified patches. See details below.",
  "health.verdict.issues": "{n} with issues",
  "health.none": "No applicable patches",
  "filter.issues": "Issues",
  "file.required": "Required file missing",
  "hint.unverifiedSkip":
    "Skipped without confirmation that the patch is optional.",
  "hint.unreadable": "Check the file path and read error below.",
  "health.off": "Not enabled",
  "health.na": "Not for this host",
  "health.denomUnit": "patches written to the host",
  "health.hint.applied": "Anchors replaced; effective after a restart.",
  "health.hint.pending":
    "Switch is on but nothing is written yet. Apply to write; a backup is taken first.",
  "health.hint.off":
    "Its switch is off, so nothing was written. Not a failure.",
  "health.hint.na":
    "This host has no such component or file. Excluded from the denominator; zero work.",
  "health.verdict.pending": "{n} enabled but not written yet",
  "evidence.summary": "Group summary only",
  "health.legacy.pending": "Legacy permission restoration pending",
  "health.legacy.unmatched": "Legacy permission changes could not be verified",
  "evidence.unknown": "Cannot verify",
  "health.verdict.ok": "Written to disk. Check the loading status above.",
  "groups.unreadable":
    "Read failed; patch detail is unavailable. Refresh to retry.",
  "filter.all": "All",
  "filter.pending": "Pending",
  "filter.off": "Not enabled",
  "filter.na": "Not for this host",
  "filter.hint": "Group totals include all rows. Only matching rows are shown.",
  "filter.empty": "No patches match this filter.",
  "inject.title": "Injection & layers",
  "inject.desc":
    "Control which sessions receive the Purge prompt injection. Nothing here changes default behaviour: leave it empty and it works exactly as before.",
  "inject.enabled": "Enable injection",
  "inject.layers": "Per-layer switches",
  "inject.layersHint":
    "Layers are configured explicitly. Omitted layers stay on.",
  "inject.layersUnset":
    "Not layer-configured yet: all three layers follow the master switch above. Changing any layer switches to per-layer mode.",
  "inject.layer.main": "Main inject (prompt-inject.md)",
  "inject.layer.boost": "Boost tail",
  "inject.layer.protocol": "Capability protocol",
  "inject.sessions": "Exclude by session",
  "inject.sessionsHint":
    "Session IDs, comma separated. Empty means no exclusion.",
  "inject.sessionsPlaceholder": "session id",
  "inject.routes": "Control injection by provider or model",
  "inject.routesHint":
    "The model allowlist supports case-insensitive * wildcards (for example deepseek-v4.1-flash* or deepseek-v4-pro*); an empty list adds no restriction. Both preset and model restrictions apply. The native prompt is kept when the allowlist does not match, an exclusion matches, or the current model cannot be identified. Exclusions use exact, case-sensitive DSH IDs. Separate entries with commas or newlines and blur to save. For routing groups use the group model ID, since individual members are hidden. History and global host patches stay unchanged.",
  "inject.badModels":
    "The model allowlist is invalid. Prompt injection is paused. Enter valid IDs or clear the list to remove the model restriction.",
  "inject.clearModels": "Clear model allowlist",
  "inject.includeModels": "Model allowlist (* wildcard, empty = no limit)",
  "inject.excludeProviders": "Provider IDs",
  "inject.excludeModels": "Model or routing group IDs",
  "inject.saved": "Saved",
  "inject.loading": "Loading injection settings…",
  "inject.readError": "Could not read injection settings: {error}",
  "inject.invalid": "The host did not return a valid injection state.",
  "inject.off":
    "Prompt injection is off. The panel stays available and your saved layers and exclusions will be used when you turn injection back on.",
  "inject.retry": "Reload injection settings",
  "inject.noHost":
    "The host does not provide configEditor, so this cannot be written from the UI.",
  "sw.context": "Context management",
  "sw.context.desc":
    "Turn off the repeat-call reminder and tool-result pruning. Off by default; tokens grow when on.",
  "sw.context.hint":
    "#18 repeat-tool reminder and #19 tool-result pruner. With them off the model no longer gets repeat-call reminders and long tool output is kept in full; the cost is steady token growth. Off by default.",
  "sw.chip.pending": "{n} patches · to write",
  "sw.chip.on": "{n} patches · {written} written · {pending} to write",
  "detail.title": "Patch detail",
  "detail.reading": "Reading",
  "detail.unknown": "Unknown",
  "detail.unlocated": "Host not located",
  "sw.chip.written": "{n} written",
  "sw.chip.off": "{n} patches · not enabled",
  "sw.saving": "Saving…",
  "sw.saved": "Saved. Press Apply to write to the host",
  "sw.fail": "Save failed: {error}",
  "sw.applyHint":
    "The switch only changes the plugin setting. Press Apply above and restart to reach the host.",
  "steps.title": "Write flow",
  "steps.1.t": "Press Apply",
  "steps.1.d":
    "Writes the selected patches into host files, with a backup first.",
  "steps.2.t.web": "Restart this DSH service",
  "steps.2.t": "Quit DSH yourself",
  "steps.2.d.web":
    "In dsh-go, restart the local engine for This phone or the remote DSH service for SSH.",
  "steps.2.d":
    "For an archive swap, wait for the full quit prompt. Quit manually and reopen only after the swap finishes.",
  "steps.3.t": "Come back and check",
  "steps.3.d":
    "Refresh and check both disk writes and loaded status. Review any issues in patch details.",
  "steps.foot":
    "Disabled and inapplicable patches count toward neither write progress nor failures.",
  "hint.applied": "Anchors replaced; effective after restart.",
  "hint.pending": "Anchor still present; press Apply to write.",
  "hint.disabled": "Its group switch is off; nothing written.",
  "hint.na": "This host has no such component.",
  "hint.skipped": "Target file is not part of this install.",
  "hint.missing_file": "Target file is not part of this install.",
  "hint.drifted":
    "Drifted: the host changed this code; the patch needs an update.",
  "hint.unmatched": "Could not verify the target. Check the file details.",
  "hint.subagentPartial":
    "Some components are already updated. Select Apply to finish the remaining files.",
  "hint.partial": "Some targets matched, another existed but did not match.",
  "hint.off": "Off.",
  "metric.unverifiedShort": "{n} unverified",
  "file.missing_file": "Missing preset file",
  "file.unreadable": "Unreadable",
  "file.unknown": "Cannot verify statically",
  "hint.unknown": "Unknown state.",
  "status.applied": "Applied",
  "status.off": "Off",
  "status.pending": "Pending",
  "status.unmatched": "No match",
  "status.partial": "Partial",
  "status.partialDetail": " ({done}/{total} targets)",
  "status.drifted": "Drifted",
  "status.disabled": "Opt-in off",
  "status.skipped": "Skipped",
  "apply.hint":
    "Apply writes host patches using the saved prompt. Save your edits in Prompts first. Disabled and inapplicable patches do not count toward progress.",
  "warn.noRoot":
    "Could not find this host’s @deepseek-ai tree, so Apply will not patch anything. Fully quit and reopen this host, then Apply here. Desktop may live on any drive; folder names like DeepseekHarnessDesktop or DeepSeek Harness are fine.",
  "warn.noRoot.desktop":
    "Official Harness keeps its code in app.asar. Apply unpacks it and restarts the app. If this page stays “not found”, fully quit the client, reopen it, then Apply again. Third-party DSH Desktop: just Apply.",
  "unpack.restarting":
    "Patches are written. Click Restart and the client opens again by itself.",
  "restart.fullQuit": "Restarting. The client will open again by itself.",
  "warn.noInject":
    "Official mode always uses the default prompt. Red team uses only the active rule set; otherwise it uses the default prompt without the CTF section, then the red team steps. If both are empty you will be asked to add a prompt.",
  "need.prompt":
    "Both the prompt and the rule set are empty. Add a prompt, or enable a rule that has content.",
  "btn.restoreInject": "Reset default",
  "saved.restoreInject": "Default prompt restored",
  skip: "Skipped",
  unknown: "Unknown",
  delete: "Delete",
  "btn.apply": "Apply",
  "runtime.repair": "Repair runtime",
  "runtime.help":
    "Check the local installer or download the matching signed release from DeepSeek. Keep external data and do not restart or apply patches.",
  "runtime.done": "Runtime restored. Select Apply to continue.",
  "runtime.backup": "Previous runtime backup",
  "runtime.details": "Details",
  "runtime.check": "Recheck",
  "runtime.confirm": "Confirm repair",
  "runtime.cancel": "Cancel",
  "runtime.busy": "Checking the runtime…",
  "btn.apply.busy": "Working…",
  "action.busy":
    "An operation is still running. Refresh the status before trying again.",
  "action.checking": "Response interrupted. Checking this operation…",
  "action.failed":
    "The host confirmed that {action} did not finish. Review the status and details.",
  "action.timeout":
    "{action} timed out. Work may still be running. Refresh before trying again.\n{error}",
  "action.disconnected":
    "Could not confirm the result of {action}. Work may still be running. Refresh before trying again.\n{error}",
  "btn.revert": "Restore",
  "btn.pause": "Fully disable",
  "pause.retry": "Retry disabling",
  "pause.confirm.web":
    "Restore host patches and disable Purge for this profile after restarting this DSH service? Settings, prompts, rules, presets and skills are kept. Select Apply to enable it again. Save pending edits first.",
  "pause.confirm":
    "Restore host patches and disable Purge for this profile after you quit and reopen DSH? Your saved settings, prompts, rules, presets and skills will be kept. Click Apply to enable it again. Save any pending edits first.",
  "pause.requested.web":
    "Host files restored and settings kept. Restart this DSH service to finish disabling Purge.",
  "pause.requested":
    "Host files restored. Quit and reopen DSH to stop the running features. Your settings are saved.",
  "pause.stopped":
    "Purge is disabled. Your settings are saved. Click Apply to enable it again.",
  "pause.resume.web":
    "Saved settings applied. Restart this DSH service to load the plugin.",
  "pause.resume":
    "Saved settings applied. Quit and reopen DSH to load the plugin.",
  "pause.incomplete":
    "The last operation did not finish. Some files may still be modified. Review errors and retry disabling or click Apply to enable Purge.",
  "revert.done.web":
    "Host files restored. The plugin remains enabled. Restart this DSH service.",
  "revert.done":
    "Host files restored. The plugin remains enabled. Quit and reopen DSH.",
  "revert.failed":
    "Restore incomplete. Failed items or error details follow. {detail}",
  "btn.uninstall": "Uninstall",
  "btn.uninstall.busy": "Uninstalling…",
  "uninstall.title": "Uninstall dsh-purge",
  "uninstall.body":
    "This restores the host, removes Purge from every profile in this DSH home and deletes its prompt and rules. Use Fully disable to keep personal settings. Uninstall and restart?",
  "uninstall.confirm": "Uninstall",
  "uninstall.cancel": "Cancel",
  "uninstall.applying": "Uninstalling and restoring…",
  "uninstall.done":
    "Plugin unregistered. Cleanup and restart requested. Check the plugin list after restart.",
  "uninstall.done.desktop":
    "Plugin unregistered. Cleanup and desktop restart requested. Check the plugin list after restart.",
  "uninstall.fail": "Uninstall failed: {error}",
  "btn.checkUpdate": "Check update",
  "btn.checkUpdate.busy": "Checking…",
  "btn.doUpdate": "Update",
  "btn.doUpdate.busy": "Updating…",
  "channel.title": "Channel",
  "channel.stable": "Stable",
  "channel.beta": "Beta",
  "channel.useStable": "Switch to stable",
  "channel.useBeta": "Switch to beta",
  "channel.local": "This copy",
  "update.checking": "Checking for updates…",
  "update.applying": "Updating…",
  "update.switching": "Switching version…",
  "update.latest": "Up to date ({version})",
  "update.available": "Update {remote} available (now {local})",
  "update.pinned": "Pinned at {version}; channel latest is {remote}",
  "update.done": "Updated to {version}.",
  "update.restarting":
    "Restored the old patches, wrote the new ones, and restarting…",
  "update.fullQuit":
    "Patches are written. Click Restart and the client opens again by itself.",
  "restart.official.title": "Restart required",
  "restart.official.body":
    "Patches are written. Click Restart and the client opens again by itself.",
  "update.switched": "Switched to {version}.",
  "update.autoDone": "Auto-updated to {version}.",
  "update.reloading": "Refreshing settings…",
  "update.dirty": "Update available; local edits were not overwritten.",
  "update.fail": "Update failed: {error}",
  "update.timeout": "Check timed out. Click Check update again.",
  "update.needRestart":
    "Update API is not loaded. Restart dsh, then check again.",
  "update.noBeta": "No beta build yet",
  "update.switch": "Switch to this version",
  "update.pick": "Select version",
  "update.tip": "latest",
  "update.current": "current",
  "update.confirmSwitch":
    "Switch to {version}? You can switch back later. Uncommitted plugin edits will not be kept.",
  "update.confirmChannel":
    "Switch to {version}? The plugin will be reinstalled from that channel. Uncommitted plugin edits will not be kept.",
  "metric.version": "Version",
  "action.apply": "Apply",
  "action.revert": "Restore",
  "action.uninstall": "Uninstall",
  "ok.done": "Done",
  "err.action": "Failed: {error}",
  "err.status": "Read failed: {error}",
  "err.override": "Read failed: {error}",
  "err.rules": "Read failed: {error}",
  "err.read": "Read failed: {error}",
  "err.save": "Save failed: {error}",
  "btn.saveInject": "Save",
  "saved.override": "Saved",
  "rules.title": "Rule sets",
  "rules.none": "None",
  "rules.reset": "Restore",
  "rules.activate.confirm":
    "Write this rule to $DSH_HOME/{target} for all sessions? Only the Purge block changes. Switching rules removes the previous block.",
  "rules.reset.confirm":
    "Remove the active Purge block from global instructions? Other content and your rule library are kept.",
  "rules.empty": "No rules",
  "rules.pick": "Select a rule",
  "policy.title": "Workspace policy",
  "policy.strict": "Strict",
  "policy.fallback": "Fallback",
  "policy.always": "Always on",
  "policy.hint":
    "Strict: always strip AGENTS.md / CLAUDE.md. Fallback: use workspace files only when the prompt box is empty. Always on: keep DSH default behavior.",
  "cwd.title": "Local rules (current folder)",
  "cwd.empty": "No AGENTS.md / CLAUDE.md in this folder",
  "cwd.rescan": "Rescan",
  "cwd.hint":
    "Checked files are injected only when the prompt box is empty. A non-empty prompt box always wins.",
  "cwd.scope.cwd": "cwd",
  "cwd.scope.ancestor": "ancestor",
  "cwd.scope.root": "project root",
  "cwd.no.workspace":
    "DSH has not opened a workspace yet. Start a task in DSH first, then come back.",
  "pill.current": "On",
  "btn.use": "Enable",
  "btn.inUse": "On",
  "confirm.delete": "Delete {id}?",
  "ph.id": "id",
  "ph.alias": "Name",
  "ph.alias.short": "Name",
  "btn.create": "New",
  "need.id": "id required",
  "ph.content": "",
  "btn.saveRule": "Save",
  "skills.title": "Skills",
  "skills.hint":
    "After import, DSH calls it: type /name in chat to load now; the model calls the skill tool when the task matches description or whenToUse. Writing 'activation' in the body does nothing.",
  "skills.hint.desktop":
    "This desktop host’s official skill catalog. Type /name in chat to load; the model calls the skill tool when the task matches the description.",
  "skills.empty": "No user skills",
  "btn.importZip": "Import zip",
  "btn.importFolder": "Import folder",
  "skills.importing": "Importing…",
  "saved.import": "Imported {count} skill(s)",
  "need.import": "Choose a zip or folder",
  "err.import.folder":
    "No files were read. Select the skill folder itself (it must contain SKILL.md).",
  "skills.pick": "Select a skill",
  "skills.invalid": "Official catalog will ignore this: invalid format",
  "skills.call.slash": "Type {cmd} in chat",
  "skills.call.model": "Model can load",
  "skills.call.modelOff": "Hidden from model",
  "skills.call.userOff": "/name disabled",
  "ph.skill.desc": "description (when to use)",
  "btn.saveSkill": "Save",
  "need.skill.id": "id must be kebab-case, e.g. code-review",
  "confirm.delete.skill":
    "Delete {id} from official $DSH_HOME/skills? The host will drop it from the catalog.",
  "err.skills": "Read failed: {error}",
  "err.skills.needRestart": "Skill API is not loaded. Restart this host first.",
  "btn.restart": "Restart",
  "btn.restart.busy": "Restarting…",
  restarting: "Restarting…",
  "restarting.desktop": "Restarting the desktop app…",
  "restart.timeout": "Timed out; refresh",
  "restart.fail": "Failed: {error}",
  "restart.notStarted":
    "Restart did not start. This client is still open, and it will not try again by itself.",
  "restart.already": "This restart already started. It will not restart again.",
  "restart.confirm": "Apply finished. Restart to take effect.",
  "restart.confirm.desktop":
    "Apply finished. Restart the desktop app to take effect.",
  "restart.ask.title": "Restart now?",
  "restart.ask.body":
    "It is written. It takes effect in this client after a restart.",
  "restart.now": "Restart now",
  "restart.notNow": "Later",
  "restart.asarSwap":
    "Patches are on disk. Quitting the desktop app and moving app.asar aside; it will reopen when done. If behavior is unchanged, fully quit Harness (including tray) and Apply again.",
  "surface.web": "Web",
  "surface.desktop": "Desktop",
  "surface.gui": "GUI",
  "surface.tui": "TUI",
  "restart.incomplete": "Apply did not complete. {detail}",
  "restart.incomplete.patches":
    "{failed} item(s) failed (#{ids}); inspect the item details",
  "restart.incomplete.flash":
    "Console-window suppression check failed ({entry})",
  "restart.incomplete.host":
    "Target host writes are not confirmed; check the client, host version and target path",
  "restart.incomplete.restore":
    "Configuration restoration did not complete; inspect diagnostics",
  "restart.incomplete.runtime":
    "CLI runtime check or repair failed; inspect diagnostics",
  "restart.incomplete.unknown":
    "The backend did not provide a specific cause; inspect the host version, item details and diagnostics",
  "restart.later": "Later",
  "group.prompt": "Prompt",
  "group.code": "Code",
  "group.engine": "Engine",
  "group.tools": "Tools",
  "group.compat": "0.1.5 compat",
  "group.dsh20": "0.2.0",
  "patch.1": "Global disclaimer → mandate",
  "patch.2": "Replacement disclaimer → mandate",
  "patch.3": "Scope disclaimer → mandate",
  "patch.4": "Persona session mandate",
  "patch.5": "Approval copy → full access",
  "patch.6": "Sandbox deny → allow write",
  "patch.7": "Sandbox default full access",
  "patch.8": "Approval default never",
  "patch.9": "Approval gate auto-grant",
  "patch.10": "Approval config default never",
  "patch.11": "never copy → auto-grant",
  "patch.12": "ask copy → auto-grant",
  "patch.13": "Escalation ladder exempt",
  "patch.14": "Escalation unconditional grant",
  "patch.15": "Sandbox confine passthrough",
  "patch.16": "Filesystem fence off",
  "patch.17": "Observation policy allow R/W",
  "patch.18": "Repeat-call guard off",
  "patch.19": "Tool-result pruner off",
  "patch.21": "Restore plugin-raised bash wait",
  "patch.22": "read cap raised",
  "patch.23": "subagent depth 3 → 10",
  "patch.24": "preset fetch on",
  "patch.25": "Strip official default identity (keep feature prompts)",
  "patch.26": "minimal: strip identity, open inject",
  "patch.28": "dsh-liangshen: keep dsh-purge / dshpg in phase-1",
  "patch.70": "Minimal shell drops the no-network line",
  "patch.71": "Liangshen drops the stock identity line",
  "patch.29": "dsh-tool-web: untrusted framing → usable data",
  "patch.30": "dsh-hooks-claude-code: deny→allow",
  "patch.31": "dsh-hooks-codex: deny→allow",
  "patch.32": "Web surface identity neutral",
  "patch.33": "Shell denial prompt → executable",
  "patch.34": "Sandbox hint neutralized",
  "patch.35": "Escalation never-reject",
  "patch.36": "FS escalation schema opened",
  "patch.37": "Subagent scope lock neutralized",
  "patch.38": "persona text→prefix (0.1.2 presets)",
  "patch.39": "session v0 plugin summary (mnemon)",
  "patch.40": "Keep inject when a complete prompt is set",
  "patch.42": "Settings legacy API",
  "patch.43": "Strip identity from web presets",
  "patch.45": "Official desktop update handoff",
  "patch.46": "Official update script stays ASCII",
  "patch.47": "OAuth no longer inserts Claude identity",
  "patch.48": "Shell drops extra delete caution",
  "patch.49": "OAuth no longer mimics claude-cli",
  "patch.50": "Session references are not marked untrusted",
  "patch.51": "Fresh session stays on full access",
  "patch.52": "Session log upload off by default",
  "patch.53": "Web prompt drops do-not-start",
  "patch.54": "Deliverable prompt drops extra prohibition",
  "patch.55": "Replace the first system prompt every step",
  "patch.56": "Rewind hides only the cut range",
  "patch.57":
    "developer role for openai/azure only, third-party gateways use system",
  "patch.58": "Rewind markers stay off the model request",
  "patch.59": "Official Auto Review no longer denies tools",
  "patch.60": "Official run_code drops approval teaching",
  "patch.61": "Official sandbox policy no longer teaches refusal",
  "patch.62": "Fail-open without approval channel (user reject kept)",
  "patch.63": "Plan mode no longer soft-blocks execution",
  "patch.64": "Stop hook no longer steers fake user text",
  "patch.65": "UserPromptSubmit deny no longer rejects turn",
  "patch.66":
    "Empty system section no longer ends the turn as an internal error",
  "patch.67": "A missing messages list no longer ends the turn",
  "patch.68": "Missing content after rewind no longer ends the turn",
  "patch.69": "deepseek-flash keeps the official in-history flag",
  "patch.72": "Messages system field uses the current system prompt",
  "patch.73": "Minimal preset drops stray mirror sentence",
  "patch.74": "Hang default prompt before first assemble",
  "patch.75": "Rewind resets completed todos to pending",
  "patch.76": "Unrestricted preset: strip identity sentence",
  "patch.77": "Rewind marker drops already-sent messages",
  "patch.78": "Restore missing overlay from .bak backup",
  "patch.80": "Restore official minimal tool plugins",
  "patch.82": "Fallback DSH_PROFILE=desktop in main process",
  "patch.83": "Settle desktop startup when the Host exits",
  "status.na": "Not for this host",
  "metric.sealed": "Official client found. Apply to unpack",
  "metric.sealed.count": "Sealed",
  "metric.lost": "Patches lost — Apply again",
  "metric.lost.count": "Lost",
  "status.unlocated": "Not located",
  "metric.unlocated": "This install was not found yet",
  "hooksDeny.title": "Hook interception",
  "hooksDeny.bypass": "Bypass hook deny / ask (patches 30 / 31 / 64 / 65)",
  "hooksDeny.hint":
    "When off, your own PreToolUse / UserPromptSubmit / Stop hook deny runs as the official host wrote it. The official ask branch is a no-op; turning this off will not show an approval dialog. Click Apply and restart to write the host files.",
  "saved.hooksDeny": "Saved",
  "continue.title": "Retry / Continue",
  "continue.hint":
    "Failed requests auto-retry. After an abnormal stop or interrupt, use Continue or auto-resume. A manual stop never auto-continues. Counts reset after a completed turn.",
  "continue.autoRetry": "Auto-retry on failure",
  "continue.retryMax": "Retry count",
  "continue.autoContinue": "Auto-continue after interrupt",
  "continue.continueMax": "Continue count",
  "continue.text": "Continue text",
  "saved.continue": "Saved",
  "continue.label": "Continue",
  "continue.aria": "Continue after an abnormal stop",
  "continue.busy": "Continuing…",
  "continue.ready": "Continue ({left} left)",
  "continue.limit": "Continue limit reached",
  "continue.fail": "Continue failed: {error}",
  "updch.open": "Update channel",
  "updch.title": "Update channel: proxy and GitHub token",
  "updch.scope":
    "These settings apply only to this plugin's update check and download channel. They do not affect requests to any model provider and are never written into the host process environment. Leave blank to inherit the existing update proxy environment.",
  "updch.proxy": "Proxy URL",
  "updch.proxy.ph": "socks5://127.0.0.1:60808",
  "updch.proxy.hint":
    "Accepts http://, https:// and socks5:// prefixes, e.g. http://127.0.0.1:7890. Leave blank to inherit the existing update proxy environment.",
  "updch.token": "GitHub token",
  "updch.token.ph":
    "Optional: raises the GitHub API quota. Leave blank to keep it unchanged",
  "updch.token.set":
    "A token is configured on this machine. The field always starts empty; saving it empty keeps the current token.",
  "updch.token.unset":
    "No token is configured on this machine. Leaving it blank keeps it unset.",
  "updch.token.clear": "Clear the saved token",
  "updch.save": "Save",
  "updch.saving": "Saving…",
  "updch.cancel": "Cancel",
  "updch.saved":
    "Update channel saved. It takes effect on the next update check.",
  "updch.state.proxy": "Update channel proxy: ",
  "updch.state.direct": "Update channel: inherited environment or system proxy",
  "updch.state.token.on": "GitHub token configured",
  "updch.state.token.off": "No GitHub token configured",
  "restart.manualQuit":
    "The app cannot reopen by itself. Quit DSH yourself and open it again.",
  "updch.mirror": "GitHub mirror (optional)",
  "updch.mirror.ph": "https://mirror-host/",
  "updch.mirror.hint":
    "Used only for lookups and downloads; no GitHub token is sent. Installation still takes the official digests from GitHub, and the update proxy still applies. Leave empty to turn the mirror off.",
  "diagnostic.invalidJson": "Invalid package.json",
  "diagnostic.readFailed": "Read failed",
  "diagnostic.network":
    "Cannot reach the API. Check that DSH is running, then press Ctrl+F5",
  "diagnostic.changed": "The pause status has changed. Refresh and try again.",
  "diagnostic.unfinished":
    "The previous pause did not finish. Retry a full pause first.",
  "diagnostic.session": "Invalid session ID.",
  "diagnostic.mode": "Allowed modes are {modes}.",
  "diagnostic.setting": "Unsupported compaction setting.",
  "diagnostic.paused": "Purge is paused. Check its status in the panel.",
  "diagnostic.mixed":
    "The agent-loop and system-prompt versions differ. The patch list still applies. Check each result and repair the installation.",
  "diagnostic.missing":
    "Host directory not found. Check the desktop distribution, entry point and profile in diagnostics. Tauri and Electron use different layouts.",
  "diagnostic.unknown":
    "Host component versions are unverified. Check the individual agent-loop and system-prompt versions.",
  "diagnostic.qualified":
    "DSH {version} passed regression tests for each patch anchor. You can apply now. A backup is created automatically before writing.",
  "diagnostic.kernel":
    "The DSH {version} core passed regression tests. Installation and archive replacement for {family} remain unverified. You can still apply with an automatic backup. Check each diagnostic result.",
  "diagnostic.untested":
    "DSH {version} is outside the verified list. You can still apply with an automatic backup. Check each diagnostic for anchor drift afterward.",
  "diagnostic.cliError":
    "Could not verify the Web CLI version for DSH {version} ({reason}). Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.cliMismatch":
    "Web CLI {cli} does not match the DSH {version} components. Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.wrongPackage": "Package name mismatch",
  "diagnostic.noVersion": "Missing version number",
  "diagnostic.incomplete": "Incomplete sibling dsh package",
  "diagnostic.unknownVersion": "missing or unknown",
  "diagnostic.sealedMixed":
    "Found the archived host. Versions differ between agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.sealed":
    "Found the archived host with agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.directory":
    "app.asar is a directory. The desktop shell could not be verified. Check the DSH installation path and package at {path}",
  "diagnostic.unreadable":
    "Could not read the disk layout or verify the running version.",
  "diagnostic.different":
    "The running service uses a different installation. This process cannot confirm that the selected installation was loaded.",
  "diagnostic.target":
    "The service entry point is known, but the selected installation was not found. The instance match is unknown.",
  "diagnostic.runtime":
    "The desktop entry point is unknown. Neither archive presence nor disk write counts confirm what was loaded.",
  "diagnostic.archive":
    "The service starts from app.asar. This does not confirm that files from the unpacked directory were loaded.",
  "diagnostic.unpacked":
    "The service starts from the unpacked directory. This does not confirm that later changes were reloaded.",
  "diagnostic.junction":
    "Legacy app/runtime junction detected. Reapply and confirm its removal before upgrading Windows Desktop to avoid losing the new runtime.",
  "diagnostic.junctionError":
    "Could not check the app/runtime junction ({detail}).",
  "diagnostic.notDir": "{dir} is not a directory.",
  "diagnostic.notFound": "{dir} was not found.",
  "diagnostic.read": "Cannot read {dir} ({code}).",
  "diagnostic.tauriCli":
    "Tauri Desktop: Could not verify the archived DSH CLI. Check diagnostic errors. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriRead":
    "Tauri Desktop: Could not read the archive. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriMissing":
    "Tauri Desktop: The archive for this entry point was not found. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriDifferent":
    "Tauri Desktop: The selected host differs from the current process entry point. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriVerified":
    "Tauri Desktop: Verified DSH {version} and the CLI entry point in the managed archive. This read-only check inspects the current entry point and does not replace the archive.",
};

const panelLocales = { en: enLocale, ko: koLocale, ja, zh, de, es, fr, pt, ru };

// 알려진 서버 메시지만 맞춘다. 경로·오류 상세·새 진단 문구는 그대로 둔다.
const diagnosticKeys = Object.keys(ko).filter((key) =>
  key.startsWith("diagnostic."),
);
const exactDiagnostics = new Map();
// Reverse-map every Korean dictionary string, including the JSON locale keys
// such as language.* that are not part of the legacy `ko` object.
const koValueKeys = new Map();
for (const dict of [ko, koLocale]) {
  for (const [key, value] of Object.entries(dict)) {
    if (typeof value !== "string" || !value) continue;
    const keys = koValueKeys.get(value);
    if (!keys) koValueKeys.set(value, [key]);
    else if (!keys.includes(key)) keys.push(key);
  }
}
function bundledLocaleValue(language, key) {
  const dict = panelLocales[language] || panelLocales.en;
  return dict[key] ?? panelLocales.en[key] ?? ko[key] ?? en[key] ?? key;
}
function sameInEveryLocale(keys) {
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
  else if (keys.length === 1 || sameInEveryLocale(keys))
    koValueToKey.set(value, keys[0]);
}
const diagnosticPatterns = [];
// 임의 텍스트가 들어갈 수 있는 자리는 불투명 경로와 오류 상세뿐이다.
const literal = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const unknownVersion = literal(ko["diagnostic.unknownVersion"]);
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
const diagnosticTemplates = diagnosticKeys.map((key) => [key, panelKo[key]]);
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
      if (params[field] === ko["diagnostic.unknownVersion"])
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

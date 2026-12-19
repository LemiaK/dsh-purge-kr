// Full-page shell for the left sidebar entry. Replaces the old right-sidebar
// drawer: same components, but laid out like a DSH settings page (host font,
// host tokens, one column, explanations in "?" tips instead of paragraphs).
import { h, useState, useCallback } from "../shared/react.js";
import { PURGE_CSS, NATIVE_CSS, PAGE_CSS } from "../styles/index.js";
import { compatibilityLevelText, useT } from "../shared/locale.js";
import { PresetSettings } from "./preset-settings.js";
import { InjectSettings } from "./inject-settings.js";
import { Btn, HelpTip } from "./primitives.js";
import { patchEvidence, patchGroupCounts } from "./patch-status.js";
import { PurgifySection } from "./settings-form.js";
import { RulesSection } from "./rules.js";
import { SkillsSection } from "./skills.js";
import { CommunityMaintenance, StatusExtras } from "./maintenance.js";
import { __dshPurgeDrill } from "../vendor/drill.js";
import { readDrillAuth, setDock, requestDrill } from "../state/dock.js";

const TABS = [
  ["status", "상태", "호스트 호환성, 패치 상태, 자체 점검"],
  ["presets", "프리셋", "Purge를 활성화할 Agent 프리셋 선택"],
  ["prompt", "프롬프트", "프롬프트 주입 및 하단 강화 섹션"],
  ["rules", "규칙", "규칙 세트 및 워크스페이스 정책"],
  ["skills", "스킬", "DSH 스킬 카탈로그"],
  ["drill", "모의해킹", "레드팀 모의해킹 콘솔 및 환경 설정"],
  ["more", "더 보기", "세션 표시 및 서버 설정"],
];

function PurgeGlyph({ size = 18 } = {}) {
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.6,
      "aria-hidden": true,
    },
    h("path", { d: "M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6l7-3z" }),
    h("path", { d: "M9.5 12.2l1.8 1.8 3.4-3.6" }),
  );
}

export function StatusStrip({ info }) {
  const t = useT();
  const evidence = patchEvidence(info);
  const counts =
    evidence.kind === "detail" ? patchGroupCounts(evidence.rows) : null;
  const compat = info?.compatibility || {};
  const level = compat.level || "";
  const ok = level === "qualified";
  return h(
    "div",
    { className: "dshpp-strip" },
    h(
      "span",
      { className: "dshpp-strip-item" },
      h("i", {
        className: "dshpp-dot " + (ok ? "is-ok" : level ? "is-warn" : ""),
      }),
      "DSH ",
      h("b", null, compat.host_version || "…"),
      compat.cli_version &&
        compat.cli_version !== "unknown" &&
        compat.cli_version !== compat.host_version
        ? h("small", null, " · CLI ", compat.cli_version)
        : null,
    ),
    h(
      "span",
      { className: "dshpp-strip-item" },
      "호환 등급 ",
      h(
        "b",
        null,
        level
          ? compatibilityLevelText(t, level)
          : info?.ok === false
            ? "읽기 실패"
            : "확인 중",
      ),
      h(
        HelpTip,
        { title: "호환 등급" },
        compat.message ||
          "호스트 구성 요소 버전을 기준으로 호환성을 판정합니다. '검증됨'은 해당 DSH 버전의 패치 앵커를 항목별로 확인했다는 의미입니다.",
      ),
    ),
    h(
      "span",
      { className: "dshpp-strip-item" },
      "적용된 패치 ",
      h(
        "b",
        null,
        counts
          ? `${counts.applied}/${counts.denom}`
          : t("evidence." + evidence.kind),
        counts?.na > 0 ? ` · 해당 없음 ${counts.na}건` : "",
      ),
      h(
        HelpTip,
        { title: "호스트 패치" },
        "항목별 상세 진단 기준으로 실제 적용된 패치 수를 집계합니다.",
      ),
    ),
    h(
      "span",
      { className: "dshpp-strip-item" },
      "플러그인 ",
      h("b", null, info?.plugin_version || __PANEL_VERSION__),
    ),
  );
}

/** 디스크 아카이브와 프로세스 진입점은 따로 표시한다. 디스크 기록만으로 런타임 로드를 추론하면 안 된다. */
export function LiangshenNotice({ info }) {
  const result = info?.liangshen_prompt;
  if (!result?.files?.length) return null;
  const labels = {
    already: "기록 완료, 재시작 후 반영됩니다",
    pending: "적용 대기 중 (현재 필터 조건이 Purge 섹션을 제외할 수 있습니다)",
    pattern_miss: "필터 조건 불일치",
    error: "파일 검사 실패",
  };
  return h(
    "details",
    {
      className:
        result.status === "already" ? "dshpp-layout-details" : "dshpp-warn",
      open: result.ok === false,
    },
    h(
      "summary",
      null,
      "량신 프롬프트 필터 · ",
      labels[result.status] || result.status,
    ),
    result.files.map((row) =>
      h(
        "p",
        { className: "dshpp-note", key: row.file },
        [labels[row.status] || row.status, row.file, row.error]
          .filter(Boolean)
          .join(" · "),
      ),
    ),
  );
}

export function LayoutNotice({ info }) {
  if (
    !info ||
    (!info.asar_still_sealed && !info.host_layout && !info.asar_handoff)
  )
    return null;
  if (info.host_layout?.family === "tauri") {
    return h(
      "p",
      { className: "dshpp-note", role: "status" },
      info.host_layout.note,
    );
  }
  const sealed = info.asar_still_sealed === true;
  const note =
    info.host_layout?.note ||
    "대상 디스크에 app.asar가 남아 있으며, 현재 프로세스의 로드 출처는 아직 확인되지 않았습니다.";
  const phase = info.asar_handoff?.phase;
  const retry =
    info.paused || info.runtime_only || info.resume_restart_required
      ? "먼저 호스트 진단을 확인해 주세요"
      : "현재 데스크톱 인스턴스를 확인한 뒤 '적용'을 눌러 패키지 교체를 다시 예약해 주세요";
  const action = {
    not_scheduled:
      "아직 패키지 교체가 예약되지 않았습니다. '적용'을 누르면 먼저 언팩 결과를 검증하고, 검증을 통과해야 교체를 예약합니다",
    archive_reappeared:
      "아카이브가 다시 감지되었습니다. 이전 교체 기록만으로 현재 완료된 것으로 볼 수 없습니다",
    backup_missing: "원본 아카이브 백업이 없습니다. 진단을 확인해 주세요",
    unknown_target: "대상 인스턴스가 확인되지 않았습니다",
    unreadable: "교체 기록을 읽을 수 없습니다. 진단을 확인해 주세요",
    starting:
      "시작을 요청했지만 도우미 준비가 아직 확인되지 않았습니다. DSH를 열어 둔 상태로 유지해 주세요",
    ready:
      "도우미가 준비되어 아카이브를 검증하는 중입니다. 아직 종료하지 마세요",
    waiting_for_quit:
      "완전 종료 대기 중입니다(macOS는 ⌘Q, Windows는 시스템 트레이에서 종료). 앱 내 재시작은 사용하지 말고, 패키지 교체가 끝난 뒤 직접 다시 열어 주세요",
    waiting_for_unlock:
      "아카이브 잠금 해제를 기다리는 중입니다. DSH를 다시 열지 마세요",
    moving: "원본 아카이브를 보관하는 중입니다. DSH를 다시 열지 마세요",
    complete: "패키지 교체가 완료되었습니다. DSH를 직접 열어 주세요",
    already_unsealed: "아카이브가 이미 옮겨졌습니다. DSH를 직접 열어 주세요",
    failed:
      "패키지 교체에 실패했습니다. 아래 원인과 호스트 진단을 확인해 주세요",
    expired: "패키지 교체 대기 시간이 초과되었습니다. " + retry,
    helper_stopped:
      "도우미가 중지되었거나 시작 여부가 확인되지 않았습니다. 시작 로그를 확인해 주세요. " +
      retry,
  }[phase];
  const handoff = phase ? ` 패키지 교체 상태: ${action || phase}.` : "";
  const failure = info.asar_handoff?.error;
  const detail = info.asar_handoff?.detail
    ? ` 상세: ${info.asar_handoff.detail}${failure?.win32_code != null ? ` (Windows 오류 ${failure.win32_code})` : ""}`
    : "";
  const layout = info.host_layout;
  if (
    info.ok !== false &&
    info.surface === "web" &&
    layout?.disk?.surface === "web" &&
    layout.state === "unknown_runtime" &&
    layout.process?.entry_layout === "unknown" &&
    layout.process.matches_target === null &&
    layout.disk.archive_exists === null &&
    layout.disk.unpacked_exists === null &&
    !info.desktop_exe &&
    !info.desktop_install &&
    !sealed &&
    !layout.errors?.length &&
    info.asar_handoff?.phase === "unknown_target" &&
    !info.asar_handoff.error &&
    !info.asar_handoff.detail
  ) {
    return h(
      "details",
      { className: "dshpp-layout-details" },
      h("summary", null, "패키지 교체 상태: 해당 없음(Web 호스트)"),
      h(
        "p",
        { className: "dshpp-note" },
        "Web 환경에서는 데스크톱 아카이브 교체가 필요하지 않습니다. 원본 진단: ",
        layout.state,
        " / ",
        info.asar_handoff.phase,
      ),
    );
  }
  const confirmed =
    info.host_layout?.state === "unpacked_entry" &&
    info.host_layout?.process?.matches_target === true &&
    info.host_layout?.disk?.archive_exists === false;
  const diskNote =
    info.host_layout?.disk?.archive_exists === true
      ? " 대상 디스크에 app.asar가 남아 있습니다."
      : "";
  const failed = [
    "failed",
    "expired",
    "helper_stopped",
    "unreadable",
    "backup_missing",
  ].includes(phase);
  const warning =
    failed && (sealed || layout?.disk?.archive_exists)
      ? layout?.state === "archive_entry" &&
        layout.process?.matches_target === true
        ? " 패키지 교체가 완료되지 않았습니다. 현재 서비스가 app.asar에서 시작되었으므로 app/의 디스크 기록 수를 이번 실행에 로드된 것으로 볼 수 없습니다."
        : " 패키지 교체가 완료되지 않았습니다. 현재 app/의 수정 사항이 로드되었는지 확인할 수 없으므로 디스크 기록 수만으로 판단하지 마세요."
      : "";
  if (
    sealed ||
    failed ||
    !confirmed ||
    (layout?.disk?.runtime_link !== undefined &&
      layout.disk.runtime_link !== false)
  ) {
    return h(
      "p",
      { className: "dshpp-warn", role: "status" },
      handoff,
      note,
      diskNote,
      warning,
      detail,
    );
  }
  // 패키지 교체가 정상이면 확인 한 줄만 남기고 설명은 details 로 접는다. "진입점이 곧 재로드"는
  // 상시 설명이라 매번 한 줄을 차지할 이유가 없다.
  return h(
    "details",
    { className: "dshpp-layout-details" },
    h("summary", null, "✓ 언팩 디렉터리에서 시작됨 (패키지 교체 완료)"),
    h("p", { className: "dshpp-note" }, note, diskNote, handoff, detail),
  );
}

/** UI 와 백엔드가 같은 패키지가 아니면 눈에 띄게 알린다. 그렇지 않으면 사용자는 설정이 적용되지 않았다고 여긴다. */
export function VersionNotice({ info }) {
  if (info && info.ok === false) {
    return h(
      "p",
      { className: "dshpp-warn", role: "status" },
      `상태 읽기 실패: ${info.error || "인터페이스 사용 불가"}. 새로고침해 다시 시도해 주세요. 계속 실패하면 OS, DSH 및 플러그인 버전과 이 오류 메시지를 함께 공유해 주세요.`,
    );
  }
  const backend = info?.plugin_version;
  if (!backend || backend === __PANEL_VERSION__) return null;
  return h(
    "p",
    { className: "dshpp-warn", role: "status" },
    `백엔드 버전 ${backend}, UI 버전 ${__PANEL_VERSION__}. 버전이 다르면 설정이 정상 반영되지 않을 수 있으니 같은 버전으로 업데이트한 뒤 DSH를 재시작해 주세요.`,
  );
}

export function PurgePage() {
  const t = useT();
  const [tab, setTab] = useState("status");
  const [visited, setVisited] = useState({ status: true });
  const [info, setInfo] = useState(null);
  const limited = info?.paused || info?.resume_restart_required;
  const select = (id) => {
    setTab(id);
    setVisited((v) => Object.assign({}, v, { [id]: true }));
  };
  const mergeInfo = useCallback((s) => {
    if (!s) return;
    setInfo(s);
    if (s.paused || s.resume_restart_required) {
      setTab("status");
      setVisited({ status: true });
    }
  }, []);
  const active = TABS.find((row) => row[0] === tab) || TABS[0];
  return h(
    "div",
    { className: "dshpp-page" },
    h("style", null, PURGE_CSS + NATIVE_CSS + PAGE_CSS),
    h(
      "header",
      { className: "dshpp-page-head" },
      h("span", { className: "dshpp-page-glyph" }, h(PurgeGlyph, { size: 20 })),
      h(
        "div",
        { className: "dshpp-page-title" },
        h("h1", null, "Purge"),
        h(
          "p",
          null,
          active[2],
          __COMMUNITY__
            ? h(
                "span",
                { className: "dshpp-page-ver" },
                "한국어판 " + __PANEL_VERSION__,
              )
            : null,
        ),
      ),
    ),
    h(VersionNotice, { info }),
    h(LayoutNotice, { info }),
    !limited && tab === "status" && h(LiangshenNotice, { info }),
    h(
      "nav",
      { className: "dshpp-page-tabs", role: "tablist" },
      (limited ? TABS.slice(0, 1) : TABS).map(([id, label]) =>
        h(
          "button",
          {
            key: id,
            type: "button",
            role: "tab",
            "aria-selected": tab === id ? "true" : "false",
            className: tab === id ? "is-on" : "",
            onClick: () => select(id),
          },
          label,
        ),
      ),
    ),
    h(
      "div",
      { className: "dshpp-page-body" },
      h(
        "div",
        { hidden: tab !== "status", className: "dshpp-sec" },
        !limited && !info?.runtime_only && h(StatusStrip, { info }),
        h(PurgifySection, {
          page: "status",
          community: __COMMUNITY__,
          active: tab === "status",
          onStatus: mergeInfo,
        }),
        info?.ok &&
          !limited &&
          !info?.runtime_only &&
          h(StatusExtras, { status: info, onStatus: mergeInfo }),
        info?.ok &&
          !limited &&
          h(CommunityMaintenance, { localVersion: info?.plugin_version || "" }),
      ),
      !limited &&
        visited.presets &&
        h(
          "div",
          { hidden: tab !== "presets", className: "dshpp-sec" },
          h(PresetSettings, {
            active: tab === "presets",
            onStatus: () => select("status"),
          }),
        ),
      h(
        "div",
        { hidden: tab !== "prompt", className: "dshpp-sec" },
        visited.prompt ? h(PurgifySection, { page: "prompt" }) : null,
        visited.prompt ? h(InjectSettings) : null,
      ),
      h(
        "div",
        { hidden: tab !== "rules", className: "dshpp-sec" },
        visited.rules ? h(RulesSection) : null,
      ),
      h(
        "div",
        { hidden: tab !== "skills", className: "dshpp-sec" },
        visited.skills ? h(SkillsSection) : null,
      ),
      h(
        "div",
        { hidden: tab !== "more", className: "dshpp-sec" },
        visited.more ? h(PurgifySection, { page: "more" }) : null,
      ),
      tab === "drill"
        ? h(
            "div",
            { className: "dshpp-sec dshpp-page-drill" },
            __dshPurgeDrill && __dshPurgeDrill.CSS
              ? h("style", { "data-dsh-purge-drill": "1" }, __dshPurgeDrill.CSS)
              : null,
            readDrillAuth()
              ? h(__dshPurgeDrill.Panel, { embedded: true })
              : h(
                  "div",
                  { className: "dshpp-card" },
                  h(
                    "p",
                    { className: "dshpp-muted" },
                    "모의해킹 콘솔은 최초 1회 사용 동의가 필요합니다.",
                  ),
                  h(
                    Btn,
                    {
                      kind: "primary",
                      onClick: () => {
                        setDock({ tab: "drill", authOpen: true });
                        requestDrill("auth");
                      },
                    },
                    "동의하고 열기",
                  ),
                ),
          )
        : null,
    ),
    h(
      "footer",
      { className: "dshpp-page-foot" },
      __COMMUNITY__
        ? "YuJunZhiXue/dsh-purge 1.1.71 기반 독립 유지보수 · MIT"
        : "UI 독립 유지보수 · YuJunZhiXue/dsh-purge 1.1.71 기반 (MIT)",
    ),
  );
}

export { PurgeGlyph };

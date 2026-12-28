// Full-page shell for Purge. Flat layout, clear hierarchy, no disclosure soup.
import {
  h,
  react,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "../shared/react.js";
import { PURGE_CSS, NATIVE_CSS, PAGE_CSS } from "../styles/index.js";
import {
  compatibilityLevelText,
  diagnosticText,
  useT,
  setLanguage,
  getLanguage,
  ensureLanguageLoaded,
  subscribeLanguage,
  PANEL_LANGUAGES,
  PANEL_LANGUAGE_NAMES,
} from "../shared/locale.js";
import { apiJson } from "../api/client.js";
import { PresetSettings } from "./preset-settings.js";
import { InjectSettings } from "./inject-settings.js";
import { Btn } from "./primitives.js";
import {
  plainWebLayout,
  patchEvidence,
  patchGroupCounts,
} from "./patch-status.js";
import { PurgifySection } from "./settings-form.js";
import { VersionSummary } from "./status-overview.js";
import { listedVersionNewer } from "../shared/versions.js";
import { RulesSection } from "./rules.js";
import { SkillsSection } from "./skills.js";
import { CommunityMaintenance, StatusExtras } from "./maintenance.js";
import { useDrillModule } from "../vendor/drill-loader.js";
import {
  readDrillAuth,
  setDock,
  requestDrill,
  useDock,
} from "../state/dock.js";

const PAGE_STYLES = PURGE_CSS + "\n" + NATIVE_CSS + "\n" + PAGE_CSS;
const PageStyleTag = react.memo(function PageStyleTag() {
  return h("style", null, PAGE_STYLES);
});

const tabsFor = (t) => [
  ["status", t("page.tab.status")],
  ["presets", t("page.tab.presets")],
  ["prompt", t("page.tab.prompt")],
  ["rules", t("page.tab.rules")],
  ["skills", t("page.tab.skills")],
  ["drill", t("page.tab.drill")],
  ["more", t("page.tab.more")],
];

function PurgeGlyph({ size = 20 } = {}) {
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.65,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("path", { d: "M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6l7-3z" }),
    h("path", { d: "M9.5 12.2l1.8 1.8 3.4-3.6" }),
  );
}

function PanelLanguageSetting() {
  const t = useT();
  const [language, setLocal] = useState(() => getLanguage());
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const change = async (event) => {
    const next = event.target.value;
    if (next === language || busy) return;
    setBusy(true);
    setNotice(null);
    try {
      const saved = await apiJson("/dsh-purge/language", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ language: next }),
      });
      if (!saved?.ok || !PANEL_LANGUAGES.includes(saved.language))
        throw new Error(saved?.error || t("inject.invalid"));
      await ensureLanguageLoaded(saved.language);
      setLanguage(saved.language);
      setLocal(saved.language);
      setNotice({ text: t("inject.saved") });
      if (typeof window !== "undefined" && window.location?.reload)
        window.location.reload();
    } catch (error) {
      setNotice({
        error: true,
        text: t("err.action", {
          error: (error && error.message) || String(error),
        }),
      });
    } finally {
      setBusy(false);
    }
  };
  return h(
    "section",
    {
      className: "pg-sec",
      "aria-labelledby": "pg-language-title",
      "aria-busy": busy ? "true" : "false",
    },
    h(
      "div",
      { className: "pg-row" },
      h(
        "div",
        { className: "pg-row-body" },
        h(
          "div",
          { className: "pg-row-title", id: "pg-language-title" },
          t("language.settings"),
        ),
      ),
      h(
        "div",
        { className: "pg-row-ctrl" },
        h(
          "select",
          {
            id: "dshpp-language-main",
            value: language,
            disabled: busy,
            "aria-label": t("language.settings"),
            onChange: change,
          },
          PANEL_LANGUAGES.map((code) =>
            h(
              "option",
              { key: code, value: code },
              PANEL_LANGUAGE_NAMES[code] || code,
            ),
          ),
        ),
      ),
    ),
    notice
      ? h(
          "p",
          {
            className: "dshpp-notice " + (notice.error ? "is-bad" : "is-ok"),
            role: notice.error ? "alert" : "status",
          },
          notice.text,
        )
      : null,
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
      h(
        "b",
        null,
        level
          ? compatibilityLevelText(t, level)
          : info?.ok === false
            ? t("page.readError")
            : t("page.checking"),
      ),
    ),
    !info?.paused &&
      !info?.resume_restart_required &&
      counts &&
      h(
        "span",
        { className: "dshpp-strip-item" },
        t("page.written"),
        h(
          "b",
          null,
          `${counts.applied}/${counts.denom}`,
          counts.na > 0 ? t("page.notApplicable", { n: counts.na }) : "",
        ),
      ),
    !info?.paused &&
      !info?.resume_restart_required &&
      !counts &&
      h(
        "span",
        { className: "dshpp-strip-item" },
        t("page.written"),
        h("b", null, t("evidence." + evidence.kind)),
      ),
    info?.versions
      ? h(VersionSummary, { info })
      : info?.plugin_version &&
          h(
            "span",
            { className: "dshpp-strip-item" },
            t("overview.loaded"),
            h("b", null, info.plugin_version),
          ),
  );
}

/** Quiet when healthy (unpacked or plain web). Direct banner when attention is needed. */
export function LayoutNotice({ info }) {
  const t = useT();
  if (
    !info ||
    (!info.asar_still_sealed && !info.host_layout && !info.asar_handoff)
  )
    return null;
  if (info.host_layout?.family === "tauri") {
    return h(
      "p",
      { className: "pg-banner is-info", role: "status" },
      diagnosticText(info.host_layout.note),
    );
  }
  const sealed = info.asar_still_sealed === true;
  const note =
    diagnosticText(info.host_layout?.note) || t("page.archiveUnknown");
  const phase = info.asar_handoff?.phase;
  const retry =
    info.paused || info.resume_restart_required
      ? t("page.checkHost")
      : t("page.retry");
  const action = {
    not_scheduled: t("page.notScheduled"),
    archive_reappeared: t("page.reappeared"),
    backup_missing: t("page.backupMissing"),
    unknown_target: t("page.unknownTarget"),
    unreadable: t("page.unreadable"),
    starting: t("page.starting"),
    ready: t("page.ready"),
    waiting_for_quit: t("page.waiting"),
    waiting_for_unlock: t("page.locked"),
    moving: t("page.moving"),
    complete: t("page.complete"),
    already_unsealed: t("page.unsealed"),
    failed: t("page.failed"),
    expired: t("page.expired") + retry,
    helper_stopped: t("page.stopped") + retry,
  }[phase];
  const handoff = phase ? t("page.handoff", { action: action || phase }) : "";
  const failure = info.asar_handoff?.error;
  const detail = info.asar_handoff?.detail
    ? t("page.detail") +
      info.asar_handoff.detail +
      (failure?.win32_code != null
        ? t("page.windowsError", { code: failure.win32_code })
        : "")
    : "";
  const layout = info.host_layout;
  if (phase === "unknown_target" && plainWebLayout(info)) return null;

  const confirmed =
    info.host_layout?.state === "unpacked_entry" &&
    info.host_layout?.process?.matches_target === true &&
    info.host_layout?.disk?.archive_exists === false;
  const diskNote =
    info.host_layout?.disk?.archive_exists === true ? t("page.onDisk") : "";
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
        ? t("page.stillArchive")
        : t("page.unconfirmed")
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
      {
        className: "dshpp-warn pg-banner" + (failed ? " is-bad" : ""),
        role: "status",
      },
      handoff,
      note,
      diskNote,
      warning,
      detail,
    );
  }
  return null;
}

export function VersionNotice({ info }) {
  const t = useT();
  if (info && info.ok === false) {
    return h(
      "p",
      { className: "dshpp-warn pg-banner is-bad", role: "status" },
      t("page.error", { error: info.error || t("page.unavailable") }),
    );
  }
  const backend = info?.plugin_version;
  if (!backend || backend === __PANEL_VERSION__) return null;
  return h(
    "p",
    { className: "dshpp-warn pg-banner", role: "status" },
    t("page.mismatch", { backend, panel: __PANEL_VERSION__ }),
  );
}

export function PurgePage() {
  const t = useT();
  const [, setLocaleTick] = useState(0);
  useEffect(() => subscribeLanguage(() => setLocaleTick((n) => n + 1)), []);
  useDock();
  const [tab, setTab] = useState("status");
  const drill = useDrillModule(tab === "drill");
  const [visited, setVisited] = useState(() => ({
    status: true,
    prompt: !__COMMUNITY__,
    more: !__COMMUNITY__,
  }));
  const [info, setInfo] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastCheck, setLastCheck] = useState(null);
  const tabRefs = useRef(new Map());
  const scrollRef = useRef(null);

  const installed = info?.versions?.installed;
  const manual =
    installed &&
    lastCheck &&
    lastCheck.owner === info?.draft_namespace &&
    installed === lastCheck.installed &&
    lastCheck.previousCheck === info.versions.checkedAt;
  const header = manual
    ? {
        ...info,
        versions: {
          ...info.versions,
          available: lastCheck.available,
          error: lastCheck.available === undefined ? "check" : undefined,
        },
      }
    : info;

  function recordCheck(result) {
    const remote = result?.remoteVersion;
    const available =
      !result || (!remote && result.hasUpdate)
        ? undefined
        : listedVersionNewer(remote, installed)
          ? remote
          : "";
    setLastCheck({
      owner: info.draft_namespace,
      installed,
      previousCheck: info.versions?.checkedAt,
      available,
    });
  }

  const refresh = useCallback(() => setRefreshKey((key) => key + 1), []);
  const limited = info?.paused || info?.resume_restart_required;
  const select = (id) => {
    if (id !== tab && scrollRef.current) scrollRef.current.scrollTop = 0;
    setTab(id);
    setVisited((v) => Object.assign({}, v, { [id]: true }));
  };

  const mergeInfo = useCallback((s) => {
    if (!s) return;
    setInfo(s);
    if (s.paused || s.resume_restart_required) {
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      setTab("status");
      setVisited({ status: true });
    }
  }, []);

  const TABS = tabsFor(t);
  const active = TABS.find((row) => row[0] === tab) || TABS[0];
  const visibleTabs = limited ? TABS.slice(0, 1) : TABS;
  const activeIndex = Math.max(
    0,
    visibleTabs.findIndex((row) => row[0] === active[0]),
  );

  const focusTab = (id) => {
    requestAnimationFrame(() => {
      const node = tabRefs.current.get(id);
      if (node) node.focus();
    });
  };
  const onTabKey = (event, index) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % visibleTabs.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + visibleTabs.length) % visibleTabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = visibleTabs.length - 1;
    else return;
    event.preventDefault();
    const id = visibleTabs[next][0];
    select(id);
    focusTab(id);
  };

  const viewProps = (id) => ({
    hidden: tab !== id,
    id: "dshpp-panel-" + id,
    role: "tabpanel",
    "aria-labelledby": "dshpp-tab-" + id,
    className: "pg-view",
  });

  const compat = header?.compatibility || {};
  const level = compat.level || "";
  const hostOk = level === "qualified";

  return h(
    "div",
    { className: "purge dshpp-page" },
    h(PageStyleTag),
    h(
      "div",
      { className: "pg-scroll", ref: scrollRef },
      h(
        "div",
        { className: "pg-shell" },
        h(
          "header",
          { className: "pg-topbar" },
          h(
            "div",
            { className: "pg-brand" },
            h(
              "span",
              { className: "pg-brand-mark", "aria-hidden": "true" },
              h(PurgeGlyph, { size: 20 }),
            ),
            h(
              "div",
              { className: "pg-brand-copy" },
              h(
                "div",
                { className: "pg-brand-title" },
                h("h1", null, "Purge"),
                h("span", { className: "pg-ver" }, __PANEL_VERSION__),
              ),
              __COMMUNITY__
                ? h("p", { className: "pg-edition" }, "Global Edition")
                : null,
            ),
          ),
          h(
            "div",
            { className: "pg-host-pill" },
            h("i", {
              className:
                "dshpp-dot " + (hostOk ? "is-ok" : level ? "is-warn" : ""),
            }),
            "DSH ",
            h("b", null, compat.host_version || "…"),
            level ? " · " + compatibilityLevelText(t, level) : null,
          ),
        ),
        h(
          "nav",
          { className: "pg-nav", "aria-label": "Purge" },
          h(
            "div",
            {
              className: "pg-segments",
              role: "tablist",
              style: {
                "--purge-count": visibleTabs.length,
                "--purge-at": activeIndex,
              },
            },
            h("span", {
              className: "pg-segment-pill is-ready",
              "aria-hidden": "true",
            }),
            visibleTabs.map(([id, label], index) =>
              h(
                "button",
                {
                  key: id,
                  id: "dshpp-tab-" + id,
                  ref: (node) => {
                    if (node) tabRefs.current.set(id, node);
                    else tabRefs.current.delete(id);
                  },
                  type: "button",
                  role: "tab",
                  "aria-selected": active[0] === id ? "true" : "false",
                  "aria-controls": "dshpp-panel-" + id,
                  tabIndex: active[0] === id ? 0 : -1,
                  "data-label": label,
                  onClick: () => select(id),
                  onKeyDown: (event) => onTabKey(event, index),
                },
                label,
              ),
            ),
          ),
        ),
        h(
          "div",
          { className: "pg-notices" },
          h(VersionNotice, { info }),
          h(LayoutNotice, { info }),
        ),
        h(
          "main",
          { className: "pg-main" },
          h(
            "div",
            viewProps("status"),
            h(PurgifySection, {
              page: "status",
              community: __COMMUNITY__,
              active: tab === "status",
              onStatus: mergeInfo,
              displayVersions: manual ? header.versions : undefined,
              refreshKey,
            }),
            info?.ok &&
              !limited &&
              h(StatusExtras, {
                key: info.draft_namespace,
                status: info,
                onStatus: refresh,
              }),
          ),
          !limited &&
            h(
              "div",
              viewProps("presets"),
              visited.presets
                ? h(PresetSettings, {
                    active: tab === "presets",
                  })
                : null,
            ),
          h(
            "div",
            viewProps("prompt"),
            visited.prompt
              ? h(PurgifySection, { page: "prompt", community: __COMMUNITY__ })
              : null,
            visited.prompt ? h(InjectSettings) : null,
          ),
          h(
            "div",
            viewProps("rules"),
            visited.rules
              ? h(RulesSection, {
                  namespace: __COMMUNITY__ ? info?.draft_namespace : undefined,
                })
              : null,
          ),
          h(
            "div",
            viewProps("skills"),
            visited.skills ? h(SkillsSection) : null,
          ),
          h(
            "div",
            viewProps("more"),
            visited.more &&
              info?.ok &&
              !limited &&
              h(CommunityMaintenance, {
                key: info.draft_namespace,
                namespace: info.draft_namespace,
                surface: info.surface,
                onRefresh: refresh,
                onCheck: recordCheck,
              }),
            visited.more ? h(PanelLanguageSetting) : null,
            visited.more
              ? h(PurgifySection, {
                  page: "more",
                  community: __COMMUNITY__,
                  hostState: info,
                  onHostRefresh: refresh,
                })
              : null,
          ),
          h(
            "div",
            Object.assign(viewProps("drill"), {
              className: "pg-view pg-drill",
            }),
            tab === "drill"
              ? [
                  drill.mod && drill.mod.CSS
                    ? h(
                        "style",
                        { key: "css", "data-dsh-purge-drill": "1" },
                        drill.mod.CSS,
                      )
                    : null,
                  readDrillAuth()
                    ? drill.mod
                      ? h(drill.mod.Panel, {
                          key: "panel",
                          embedded: true,
                        })
                      : h(
                          "section",
                          { key: "drill-loading", className: "pg-drill-gate" },
                          h(
                            "p",
                            null,
                            drill.error
                              ? t("err.action", { error: drill.error })
                              : t("compat.loading"),
                          ),
                          drill.error
                            ? h(
                                Btn,
                                { kind: "primary", onClick: drill.reload },
                                t("btn.refresh"),
                              )
                            : null,
                        )
                    : h(
                        "section",
                        { key: "gate", className: "pg-drill-gate" },
                        h("p", null, t("page.authRequired")),
                        h(
                          Btn,
                          {
                            kind: "primary",
                            onClick: () => {
                              setDock({ tab: "drill", authOpen: true });
                              requestDrill("auth");
                            },
                          },
                          t("page.auth"),
                        ),
                      ),
                ]
              : null,
          ),
        ),
        h(
          "footer",
          { className: "pg-foot" },
          __COMMUNITY__ ? t("page.credit") : t("page.panelCredit"),
        ),
      ),
    ),
  );
}

export { PurgeGlyph };

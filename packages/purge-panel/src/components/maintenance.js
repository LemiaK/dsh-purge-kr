import {
  h,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "../shared/react.js";
import { apiJson, hostText } from "../api/client.js";
import { useT, translate as t } from "../shared/locale.js";
import { Btn, HelpTip } from "./primitives.js";
import { Switch } from "./patch-status.js";

function useText() {
  const t = useT();
  return (key, fallback) => {
    const hit = t(key);
    return hit && hit !== key ? hit : fallback;
  };
}

/**
 * Status tab runtime controls (boost / rescue / thinkingOff) and flat self-check view.
 * No nested disclosures: failing layers surface immediately, and full layer details toggle inline.
 */
export function StatusExtras({ status = null, onStatus = () => {} }) {
  const [check, setCheck] = useState(null);
  const [showAllLayers, setShowAllLayers] = useState(false);
  const checkRequest = useRef(0);
  const readCheck = async () => {
    const id = ++checkRequest.current;
    try {
      const result = await apiJson("/dsh-purge/selfcheck");
      if (
        !Array.isArray(result?.layers) ||
        !result.layers.length ||
        result.layers.some(
          (layer) =>
            typeof layer?.title !== "string" ||
            typeof layer.ok !== "boolean" ||
            (layer.pending != null && !Array.isArray(layer.pending)),
        )
      )
        throw Error(result?.error || t("overview.checkFailed"));
      if (id === checkRequest.current) setCheck(result);
    } catch (error) {
      if (id === checkRequest.current) setCheck({ readError: error.message });
    }
  };
  const [boost, setBoost] = useState(null);
  const [rescue, setRescue] = useState(null);
  const [retryMax, setRetryMax] = useState(null);
  const [thinkingOff, setThinkingOff] = useState(null);
  const [busy, setBusy] = useState(false);
  const [toggleNotice, setToggleNotice] = useState("");
  const [probeNotice, setProbeNotice] = useState("");
  const patchStates = JSON.stringify(status?.patch_status);

  useEffect(() => {
    readCheck();
    return () => {
      checkRequest.current++;
    };
  }, [patchStates]);

  useEffect(() => {
    apiJson("/dsh-purge/boost")
      .then((r) => {
        setBoost(!!r.enabled);
        setRescue(r.refusalRetryEffort === "off");
        setRetryMax(
          Number.isInteger(r.refusalMaxRetries) ? r.refusalMaxRetries : 8,
        );
        setThinkingOff(r.thinkingEffort === "off");
      })
      .catch((e) => {
        setBoost(null);
        setToggleNotice(e.message);
      });
  }, []);

  async function toggleBoost() {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: !boost }),
      });
      setBoost(!!r.enabled);
      setToggleNotice(
        r.enabled ? t("maint.enabledRestart") : t("maint.disabledRestart"),
      );
    } catch (e) {
      setToggleNotice(e.message);
    }
  }

  async function rerun() {
    setBusy(true);
    try {
      await readCheck();
      onStatus();
    } catch (e) {
      setProbeNotice(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function switchSetting(field) {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          [field]: !(field === "rescue" ? rescue : thinkingOff),
        }),
      });
      if (field === "rescue") {
        setRescue(r.refusalRetryEffort === "off");
        setToggleNotice(
          r.refusalRetryEffort === "off"
            ? t("maint.rescueOn")
            : t("maint.rescueOff"),
        );
      } else {
        setThinkingOff(r.thinkingEffort === "off");
        setToggleNotice(
          r.thinkingEffort === "off"
            ? t("maint.defaultOff")
            : t("maint.defaultMax"),
        );
      }
    } catch (e) {
      setToggleNotice(e.message);
    }
  }

  async function saveRetryMax(value) {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ refusalMaxRetries: Number(value) }),
      });
      const saved = Number(r.refusalMaxRetries);
      if (!Number.isInteger(saved)) throw new Error(t("maint.invalid"));
      setRetryMax(saved);
      setToggleNotice(t("maint.retryMaxSaved", { n: saved }));
    } catch (e) {
      setToggleNotice(e.message);
    }
  }

  const layers = check && Array.isArray(check.layers) ? check.layers : [];
  const permissionDiff = (layer) =>
    layer.kind === "config" &&
    layer.state === "broken" &&
    layer.detail?.scope === "profile-default" &&
    !layer.detail.error;
  const permission = layers.find(permissionDiff);
  const failed = layers.filter(
    (l) => !permissionDiff(l) && (l.state === "broken" || (!l.state && !l.ok)),
  );
  const warning = (layer) =>
    permissionDiff(layer) ||
    ["pending", "inferred", "unknown"].includes(layer.state);
  const pendingLayers = layers.filter((l) => l.state === "pending");
  const uncertain = layers.filter((l) =>
    ["inferred", "unknown"].includes(l.state),
  );
  const pendingPatches = pendingLayers.reduce(
    (n, l) => n + (l.pending?.length || 0),
    0,
  );
  const total = layers.filter((layer) => layer.applicable !== false).length;
  const unconfirmed =
    check &&
    (check.ok === false || !total || (check.state && check.state !== "ok"));

  function verdict() {
    if (!check) return t("maint.checking");
    if (check.readError) return t("overview.checkFailed");
    if (failed.length) return t("maint.failedLayers", { n: failed.length });
    if (permission) return t("maint.permissionDifference");
    if (pendingPatches) return t("maint.pendingCount", { n: pendingPatches });
    if (pendingLayers.length)
      return t("maint.pendingLayers", { n: pendingLayers.length });
    if (uncertain.length) return t("maint.uncertain", { n: uncertain.length });
    if (unconfirmed) return t("maint.unverified");
    return t("maint.all", { n: total });
  }

  const checkSummary = verdict();
  const flaggedLayers = layers.filter(
    (l) => warning(l) || (!l.ok && l.applicable !== false),
  );
  const visibleLayers = showAllLayers ? layers : flaggedLayers;

  const evidence = status?.runtime_evidence;
  const evidenceRows = evidence
    ? [
        [
          t("maint.loaded"),
          `${evidence.loaded?.version || t("maint.unknown")} · PID ${evidence.loaded?.pid || "?"}`,
        ],
        [
          t("maint.record"),
          evidence.applied
            ? `${evidence.applied.version || t("maint.unknown")} · ${evidence.applied.phase === "boot-verified" ? t("maint.verified") : evidence.applied.phase === "pending-reload" ? t("maint.awaitRestart") : evidence.applied.phase === "stamp-renewed" ? t("maint.stampRenewed") : t("maint.legacy")}`
            : t("maint.none"),
        ],
        [
          t("maint.evidence"),
          evidence.host_patches?.state === "loaded_observed"
            ? t("maint.checked")
            : evidence.host_patches?.state === "pending_reload"
              ? t("maint.written")
              : evidence.host_patches?.state === "stale_record"
                ? t("maint.previous")
                : evidence.host_patches?.state === "version_mismatch"
                  ? t("maint.different")
                  : evidence.host_patches?.state === "stamp_renewed"
                    ? t("maint.stampRenewedNote")
                    : evidence.host_patches?.state ===
                        "unconfirmed_after_reload"
                      ? t("maint.pending")
                      : evidence.host_patches?.state === "legacy_unverified"
                        ? t("maint.previousWrite")
                        : t("maint.notApplied"),
        ],
        [
          t("maint.probeResult"),
          evidence.probe?.state === "echoed"
            ? t("maint.echoed", { time: evidence.probe.echoed_at })
            : evidence.probe?.state === "waiting"
              ? t("maint.pendingProbe")
              : t("maint.noProbe"),
        ],
      ]
    : [];

  const dotClass =
    "dshpp-dot " +
    (check
      ? check.readError || failed.length
        ? "is-bad"
        : pendingLayers.length || uncertain.length || permission || unconfirmed
          ? "is-warn"
          : "is-ok"
      : "");

  return h(
    "div",
    { className: "pg-sec", "aria-label": t("maint.layerStatus") },
    h(
      "div",
      { className: "pg-sec" },
      h(
        "div",
        { className: "pg-sec-head" },
        h("h3", { className: "pg-sec-title" }, t("maint.runtimeControls")),
        toggleNotice
          ? h(
              "span",
              { className: "dshpp-notice is-ok", role: "status" },
              toggleNotice,
            )
          : null,
      ),
      h(
        "div",
        { className: "pg-list" },
        h(Switch, {
          on: !!boost,
          busy: boost === null,
          label: t("maint.reinforce"),
          desc: t("maint.reinforceHint"),
          onToggle: toggleBoost,
        }),
        h(Switch, {
          on: !!rescue,
          busy: rescue === null,
          label: t("maint.plain"),
          desc: t("maint.plainHint"),
          onToggle: () => switchSetting("rescue"),
        }),
        h(
          "div",
          { className: "pg-row" },
          h(
            "div",
            { className: "pg-row-body" },
            h("div", { className: "pg-row-title" }, t("maint.retryMax")),
            h("p", { className: "pg-row-desc" }, t("maint.retryMaxHint")),
          ),
          h(
            "div",
            { className: "pg-row-ctrl" },
            h(
              "select",
              {
                value: retryMax ?? 8,
                disabled: retryMax === null,
                "aria-label": t("maint.retryMax"),
                onChange: (e) => saveRetryMax(e.target.value),
              },
              ...[...new Set([3, 5, 6, 8, 10, retryMax ?? 8])]
                .sort((a, b) => a - b)
                .map((n) =>
                  h("option", { value: n }, t("maint.retryMaxOption", { n })),
                ),
            ),
          ),
        ),
        h(Switch, {
          on: !!thinkingOff,
          busy: thinkingOff === null,
          label: t("maint.default"),
          desc: t("maint.defaultHint"),
          chip:
            thinkingOff === null
              ? null
              : thinkingOff
                ? t("maint.newOff")
                : t("maint.newMax"),
          onToggle: () => switchSetting("thinkingOff"),
        }),
      ),
    ),
    h(
      "div",
      { className: "pg-sec" },
      h(
        "div",
        { className: "pg-sec-head" },
        h(
          "div",
          { className: "pg-actions-row" },
          h("i", { className: dotClass }),
          h("h3", { className: "pg-sec-title" }, t("maint.checkTitle")),
          h("span", { className: "pg-muted" }, checkSummary),
        ),
        h(
          "div",
          { className: "pg-actions-row" },
          h(
            Btn,
            {
              tiny: true,
              disabled: busy,
              onClick: async () => {
                if (busy) return;
                setBusy(true);
                try {
                  const r = await apiJson("/dsh-purge/probe", {
                    method: "POST",
                    headers: { "content-type": "application/json" },
                    body: "{}",
                  });
                  setProbeNotice(r.message || "");
                  onStatus();
                } catch (e) {
                  setProbeNotice(e.message);
                } finally {
                  setBusy(false);
                }
              },
            },
            t("maint.probe"),
          ),
          h(
            Btn,
            { tiny: true, disabled: busy, onClick: rerun },
            busy ? "…" : t("maint.recheck"),
          ),
          layers.length > 0 &&
            h(
              "button",
              {
                type: "button",
                className: "pg-text-btn",
                onClick: () => setShowAllLayers((v) => !v),
              },
              showAllLayers ? t("compact.collapse") : t("maint.details"),
            ),
        ),
      ),
      check?.readError &&
        h(
          "p",
          { className: "pg-banner is-bad", role: "alert" },
          check.readError,
        ),
      permission &&
        h("p", { className: "pg-muted" }, t("maint.permissionHint")),
      probeNotice &&
        h("p", { className: "pg-log-box", role: "status" }, probeNotice),
      visibleLayers.length > 0 &&
        h(
          "div",
          { className: "dshpp-checks" },
          visibleLayers.map((layer) =>
            h(
              "div",
              {
                key: layer.title,
                className:
                  "dshpp-check" +
                  (warning(layer) ? " is-warn" : layer.ok ? "" : " is-bad"),
              },
              h("i", {
                className:
                  "dshpp-dot " +
                  (warning(layer) ? "is-warn" : layer.ok ? "is-ok" : "is-bad"),
              }),
              h("span", { className: "dshpp-check-name" }, layer.title),
              h(
                "span",
                { className: "dshpp-check-val" },
                layer.applicable === false
                  ? t("maint.na")
                  : permissionDiff(layer)
                    ? t("maint.permissionDifference")
                    : layer.state === "pending"
                      ? layer.pending?.length
                        ? t("maint.pendingIds", {
                            ids: layer.pending.join("/#"),
                          })
                        : t("health.pending")
                      : layer.state === "inferred"
                        ? t("maint.inferred")
                        : layer.state === "unknown"
                          ? t("maint.unverified")
                          : `${layer.applied}/${layer.required ?? layer.total}`,
              ),
              layer.note
                ? h(HelpTip, { title: layer.title }, layer.note)
                : null,
            ),
          ),
        ),
      showAllLayers &&
        evidence &&
        h(
          "div",
          { className: "pg-evidence", "aria-label": t("maint.runtime") },
          evidenceRows.map(([label, value]) =>
            h("span", { key: label }, label, h("b", null, value)),
          ),
        ),
    ),
  );
}

export function assertMaintenanceResult(result) {
  if (!result || typeof result !== "object")
    throw new Error(t("maint.invalid"));
  if (result.ok === false) {
    const errors = Array.isArray(result.errors)
      ? result.errors.filter(Boolean).join(t("maint.partialList"))
      : "";
    const partial = result.applied ? t("maint.partial") : "";
    throw new Error((result.error || errors || t("maint.error")) + partial);
  }
}

export function maintenanceNotice(op, result) {
  if (op === "backup") {
    if (!result.id) throw new Error(t("maint.missingId"));
    return t("maint.created", { id: result.id });
  }
  if (op === "rollback")
    return (result.note || t("maint.rolledBack")) + t("maint.mustRestart");
  if (op === "update") {
    if (result.applied === false || result.skipped)
      return result.note || t("maint.noUpdate");
    if (result.applied || result.needRestart || result.restart_required) {
      const version =
        result.release?.version || result.localVersion || result.remoteVersion;
      const warnings = result.cleanup_warnings || [];
      const cleanup = warnings.length
        ? t("maint.cleanup", {
            details: warnings
              .map((w) => `${w.stage}:${w.code}`)
              .join(t("maint.cleanupSeparator")),
          })
        : "";
      return (
        cleanup +
        (version
          ? t("maint.installedVersion", { version })
          : t("maint.installed")) +
        t("maint.mustRestart")
      );
    }
    return result.note || t("maint.checkStatus");
  }
  return result.note || t("maint.done");
}

export function UpdatePreferences({
  value,
  status = {},
  onSaved,
  onOpenChannel,
}) {
  const tr = useText();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const locked = useRef(false);
  if (!value) return null;

  async function save(patch) {
    if (locked.current) return;
    locked.current = true;
    setSaving(true);
    setError("");
    try {
      const result = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op: "preferences", value: patch }),
      });
      assertMaintenanceResult(result);
      onSaved(result.update_preferences);
    } catch (e) {
      setError(e.message);
    } finally {
      locked.current = false;
      setSaving(false);
    }
  }

  return h(
    "div",
    { className: "pg-sec", "aria-label": t("maint.preferences") },
    h(
      "div",
      { className: "pg-list" },
      h(
        "div",
        { className: "pg-row" },
        h(
          "div",
          { className: "pg-row-body" },
          h("div", { className: "pg-row-title" }, t("maint.auto")),
          h("p", { className: "pg-row-desc" }, t("maint.autoHint")),
        ),
        h(
          "div",
          { className: "pg-row-ctrl" },
          h(
            "select",
            {
              "aria-label": t("maint.interval"),
              value: value.intervalHours,
              disabled: saving || !value.autoCheck,
              onChange: (e) => save({ intervalHours: Number(e.target.value) }),
            },
            [...new Set([1, 6, 12, 24, value.intervalHours])]
              .sort((a, b) => a - b)
              .map((v) =>
                h("option", { key: v, value: v }, t("maint.every", { n: v })),
              ),
          ),
          onOpenChannel
            ? h(
                Btn,
                {
                  tiny: true,
                  disabled: saving,
                  onClick: () => onOpenChannel(),
                },
                tr("updch.open", "업데이트 채널"),
              )
            : null,
          h("input", {
            type: "checkbox",
            className: "pg-switch",
            checked: value.autoCheck,
            disabled: saving,
            onChange: (e) => save({ autoCheck: e.target.checked }),
            "aria-label": t("maint.auto"),
          }),
        ),
      ),
      h(
        "div",
        { className: "pg-row" },
        h(
          "div",
          { className: "pg-row-body" },
          h("div", { className: "pg-row-title" }, t("maint.install")),
          h("p", { className: "pg-row-desc" }, t("maint.installHint")),
        ),
        h(
          "div",
          { className: "pg-row-ctrl" },
          h("input", {
            type: "checkbox",
            className: "pg-switch",
            checked: value.autoInstall,
            disabled: saving,
            onChange: (e) => save({ autoInstall: e.target.checked }),
            "aria-label": t("maint.install"),
          }),
        ),
      ),
    ),
    h(
      "p",
      { className: "pg-muted" },
      status.reconciliationError
        ? t("maint.paused")
        : status.restartRequired
          ? t("maint.pendingVersion", {
              disk: status.pendingVersion,
              running: status.runningVersion || t("maint.unknown"),
            })
          : !value.autoCheck
            ? t("maint.pausedCheck")
            : status.checkedAt
              ? t("maint.lastCheck", {
                  time: new Date(status.checkedAt).toLocaleString(),
                }) +
                (status.hasUpdate
                  ? t("maint.available", { version: status.availableVersion })
                  : "")
              : t("maint.start"),
    ),
    [
      ...new Set(
        [
          status.reconciliationError,
          status.error,
          status.installError,
          error,
        ].filter(Boolean),
      ),
    ].map((message) =>
      h(
        "p",
        { key: message, className: "pg-banner is-bad", role: "alert" },
        message,
      ),
    ),
  );
}

export function UpdateChannelDialog({ value, onClose, onSaved }) {
  const tr = useText();
  const [proxy, setProxy] = useState(value?.proxyUrl || "");
  const [mirror, setMirror] = useState(value?.mirrorUrl || "");
  const [token, setToken] = useState("");
  const [clearToken, setClearToken] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const proxyRef = useRef(null);
  const hasToken = !!value?.hasGithubToken;

  useEffect(() => {
    try {
      proxyRef.current?.focus?.();
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof document === "undefined" || !document.addEventListener)
      return undefined;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onClose();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  async function save() {
    if (saving) return;
    const next = {};
    if (mirror.trim() !== (value?.mirrorUrl || ""))
      next.mirrorUrl = mirror.trim();
    if (proxy.trim() !== (value?.proxyUrl || "")) next.proxyUrl = proxy.trim();
    if (clearToken) next.clearGithubToken = true;
    else if (token.trim()) next.githubToken = token.trim();
    setSaving(true);
    setError("");
    try {
      const result = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op: "preferences", value: next }),
      });
      assertMaintenanceResult(result);
      onSaved(result.update_preferences);
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return h(
    "div",
    {
      className: "dshpp-updch-mask",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": tr("updch.title", "업데이트 채널 설정"),
      onClick: (e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      },
    },
    h(
      "div",
      { className: "dshpp-updch-card" },
      h(
        "h4",
        { className: "dshpp-updch-title" },
        tr("updch.title", "업데이트 채널 설정"),
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        tr("updch.scope", "플러그인 업데이트 확인과 다운로드에만 사용합니다."),
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, t("maint.mirror")),
        h("input", {
          type: "text",
          value: mirror,
          placeholder: t("maint.mirrorPlaceholder"),
          onChange: (e) => setMirror(e.target.value),
          disabled: saving,
        }),
        h("small", null, t("maint.mirrorHelp")),
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.proxy", "프록시 주소")),
        h("input", {
          ref: proxyRef,
          type: "text",
          "aria-label": tr("updch.proxy", "프록시 주소"),
          value: proxy,
          disabled: saving,
          placeholder: tr("updch.proxy.ph", "socks5://127.0.0.1:60808"),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setProxy(e.target.value),
        }),
        h(
          "small",
          null,
          tr(
            "updch.proxy.hint",
            "http://, https://, socks5:// 지원. 비워 두면 시스템 프록시를 사용합니다.",
          ),
        ),
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.token", "GitHub 토큰")),
        h("input", {
          type: "password",
          "aria-label": tr("updch.token", "GitHub 토큰"),
          value: token,
          disabled: saving || clearToken,
          placeholder: hasToken
            ? tr("updch.token.set", "저장됨 · 비워 두면 기존 토큰 유지")
            : tr("updch.token.ph", "선택 사항 (API 한도 확장)"),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setToken(e.target.value),
        }),
      ),
      hasToken
        ? h(
            "label",
            { className: "dshpp-updch-check" },
            h("input", {
              type: "checkbox",
              checked: clearToken,
              disabled: saving,
              "aria-label": tr("updch.token.clear", "저장된 토큰 삭제"),
              onChange: (e) => setClearToken(!!e.target.checked),
            }),
            h("span", null, tr("updch.token.clear", "저장된 토큰 삭제")),
          )
        : null,
      error
        ? h("p", { className: "pg-banner is-bad", role: "alert" }, error)
        : null,
      h(
        "div",
        { className: "dshpp-updch-ops" },
        h(
          Btn,
          { disabled: saving, onClick: onClose },
          tr("updch.cancel", "취소"),
        ),
        h(
          Btn,
          { kind: "primary", disabled: saving, onClick: save },
          saving ? tr("updch.saving", "저장 중…") : tr("updch.save", "저장"),
        ),
      ),
    ),
  );
}

const preferenceListeners = new Set();

export function CommunityMaintenance({
  namespace,
  surface,
  onRefresh,
  onCheck,
} = {}) {
  const publishPreferences = (next) => {
    for (const receive of preferenceListeners) receive(next, namespace);
  };
  const [value, setValue] = useState(null);
  const [notice, setNotice] = useState("");
  const [historyLog, setHistoryLog] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState("");
  const [releases, setReleases] = useState(null);
  const [release, setRelease] = useState("");
  const [listState, setListState] = useState("loading");
  const [listError, setListError] = useState("");
  const [channelOpen, setChannelOpen] = useState(false);
  const tr = useText();
  const mounted = useRef(false);
  const generation = useRef(0);
  const running = useRef(false);
  const latestSave = useRef(null);

  const load = useCallback(async () => {
    const previousSave = latestSave.current;
    const request = ++generation.current;
    setListState("loading");
    setListError("");
    try {
      const result = await apiJson("/dsh-purge/community");
      assertMaintenanceResult(result);
      if (!Array.isArray(result.backups)) throw new Error(t("maint.badList"));
      if (!mounted.current || request !== generation.current) return;
      setValue(
        previousSave === latestSave.current
          ? result
          : { ...result, update_preferences: latestSave.current },
      );
      setSelected((current) =>
        result.backups.some((b) => b.id === current) ? current : "",
      );
      setListState("ready");
    } catch (e) {
      if (!mounted.current || request !== generation.current) return;
      setListError(e.message);
      setListState("error");
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    const receive = (next, owner) => {
      if (owner !== namespace) return;
      latestSave.current = next;
      setValue(
        (current) => current && { ...current, update_preferences: next },
      );
    };
    preferenceListeners.add(receive);
    load();
    return () => {
      preferenceListeners.delete(receive);
      mounted.current = false;
      generation.current++;
    };
  }, [load, namespace]);

  async function run(op) {
    if (running.current) return;
    if (op === "rollback" || op === "update") {
      const key =
        op === "rollback" ? "maint.confirmRollback" : "maint.confirmInstall";
      const message = hostText(t, key, surface);
      const recovery = surface === "web" ? "\n\n" + t("maint.webRestart") : "";
      if (!window.confirm(message + recovery)) return;
    }
    running.current = true;
    setBusy(true);
    setNotice(t("maint.busy"));
    setHistoryLog("");
    try {
      const r = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op, id: selected, ref: release }),
      });
      assertMaintenanceResult(r);
      if (!mounted.current) return;
      if (op === "check") {
        if (!Array.isArray(r.versions)) throw new Error(t("maint.badRelease"));
        onCheck?.(
          r.error || r.degraded || r.stale || typeof r.hasUpdate !== "boolean"
            ? null
            : r,
        );
        setReleases(r.versions.filter((v) => v.asset));
        setRelease(r.versions.find((v) => v.asset)?.ref || "");
        setNotice(
          r.degraded
            ? `${r.degraded}${t("maint.partialList")}${r.stale ? t("maint.stale") : t("maint.fallback")}`
            : r.error
              ? t("maint.checkFailed", { error: r.error })
              : r.hasUpdate
                ? t("maint.found", { version: r.remoteVersion })
                : t("maint.latest"),
        );
      } else {
        setNotice(maintenanceNotice(op, r));
      }
    } catch (e) {
      if (mounted.current) {
        if (op === "check") onCheck?.(null);
        setNotice(e.message === "timeout" ? t("maint.timeout") : e.message);
      }
    } finally {
      if (op !== "check" && mounted.current) await load();
      if (mounted.current && ["update", "rollback"].includes(op)) onRefresh?.();
      running.current = false;
      if (mounted.current) setBusy(false);
    }
  }

  return h(
    "div",
    { className: "pg-sec", "aria-label": t("maint.title") },
    h(
      "div",
      { className: "pg-sec" },
      h(
        "div",
        { className: "pg-sec-head" },
        h(
          "div",
          { className: "pg-sec-title-group" },
          h("h3", { className: "pg-sec-title" }, t("maint.updatesHeading")),
          value &&
            h(
              "p",
              { className: "pg-muted" },
              (value.update_preferences?.proxyUrl
                ? tr("updch.state.proxy", "업데이트 프록시: ") +
                  value.update_preferences.proxyUrl
                : tr("updch.state.direct", "시스템 프록시 사용")) +
                " · " +
                (value.update_preferences?.hasGithubToken
                  ? tr("updch.state.token.on", "GitHub 토큰 설정됨")
                  : tr("updch.state.token.off", "GitHub 토큰 미설정")),
            ),
        ),
        h(
          "div",
          { className: "pg-actions-row" },
          h(
            Btn,
            { tiny: true, disabled: busy, onClick: () => run("check") },
            t("maint.check"),
          ),
          h(
            "a",
            {
              className: "dshpp-btn dshpp-btn-tiny",
              href: "https://github.com/wnduddld0513/dsh-purge-global/releases",
              target: "_blank",
              rel: "noreferrer",
            },
            t("maint.releases"),
          ),
        ),
      ),
      releases?.length
        ? h(
            "div",
            { className: "pg-actions-row" },
            h(
              "select",
              {
                "aria-label": t("maint.chooseRelease"),
                value: release,
                onChange: (e) => setRelease(e.target.value),
                disabled: busy,
              },
              releases.map((r) =>
                h("option", { key: r.ref, value: r.ref }, r.label),
              ),
            ),
            h(
              Btn,
              {
                tiny: true,
                kind: "primary",
                disabled: busy || !release,
                onClick: () => run("update"),
              },
              t("maint.installSelected"),
            ),
          )
        : null,
      h(UpdatePreferences, {
        value: value?.update_preferences,
        status: value?.update_status,
        onSaved: publishPreferences,
        onOpenChannel: () => setChannelOpen(true),
      }),
    ),
    h(
      "div",
      { className: "pg-sec" },
      h(
        "div",
        { className: "pg-sec-head" },
        h(
          "div",
          { className: "pg-actions-row" },
          h("h3", { className: "pg-sec-title" }, t("maint.backups")),
          listState === "ready" &&
            h(
              "span",
              { className: "dshpp-chip" },
              String(value.backups.length),
            ),
        ),
        h(
          "div",
          { className: "pg-actions-row" },
          h(
            Btn,
            { tiny: true, disabled: busy, onClick: () => run("backup") },
            t("maint.backup"),
          ),
          h(
            Btn,
            {
              tiny: true,
              disabled: busy || listState === "loading",
              onClick: load,
            },
            t("maint.refresh"),
          ),
          h(
            Btn,
            {
              tiny: true,
              disabled: busy,
              onClick: async () => {
                try {
                  const r = await apiJson("/dsh-purge/audit?limit=10");
                  const lines = (r.entries || []).map(
                    (x) =>
                      `${new Date(x.at).toLocaleString()}  ${x.event}  ${JSON.stringify(
                        Object.fromEntries(
                          Object.entries(x).filter(
                            ([k]) => !["at", "event", "pid"].includes(k),
                          ),
                        ),
                      )}`,
                  );
                  setHistoryLog(
                    lines.length ? lines.join("\n") : t("maint.noHistory"),
                  );
                } catch (e) {
                  setNotice(e.message);
                }
              },
            },
            t("maint.history"),
          ),
        ),
      ),
      listState === "loading"
        ? h("p", { className: "pg-muted", role: "status" }, t("maint.loading"))
        : null,
      listState === "error"
        ? h(
            "p",
            { className: "pg-banner is-bad", role: "alert" },
            t("maint.listFailed", { error: listError }),
          )
        : null,
      listState === "ready" && !value.backups.length
        ? h("p", { className: "pg-muted", role: "status" }, t("maint.empty"))
        : null,
      h(
        "div",
        { className: "pg-actions-row" },
        h(
          "select",
          {
            "aria-label": t("maint.choose"),
            value: selected,
            onChange: (e) => setSelected(e.target.value),
            disabled: busy || listState !== "ready",
          },
          h("option", { value: "" }, t("maint.select")),
          ...(value?.backups || []).map((b) =>
            h(
              "option",
              { key: b.id, value: b.id },
              `${new Date(b.created_at).toLocaleString()} · ${b.plugins.map((p) => p.version).join(" / ")}`,
            ),
          ),
        ),
        h(
          Btn,
          {
            tiny: true,
            disabled: busy || !selected || listState !== "ready",
            onClick: () => run("rollback"),
          },
          t("maint.rollback"),
        ),
      ),
      h("p", { className: "pg-muted" }, t("maint.backupHelp")),
      notice
        ? h("p", { className: "dshpp-notice is-ok", role: "status" }, notice)
        : null,
      historyLog
        ? h("pre", { className: "pg-log-box", role: "status" }, historyLog)
        : null,
    ),
    channelOpen && value
      ? h(UpdateChannelDialog, {
          value: value.update_preferences,
          onClose: () => setChannelOpen(false),
          onSaved: (next) => {
            publishPreferences(next);
            setNotice(
              tr(
                "updch.saved",
                "업데이트 채널을 저장했습니다. 다음 확인부터 적용됩니다.",
              ),
            );
          },
        })
      : null,
  );
}

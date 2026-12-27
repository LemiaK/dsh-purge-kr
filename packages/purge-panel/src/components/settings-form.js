import { apiUrl } from "../api/client.js";
// UI derived from YuJunZhiXue/dsh-purge 1.1.71 (MIT). See LICENSE.
import {
  incompleteApplyDetail,
  restoreFailure,
} from "../shared/apply-result.js";
import { runtimeRepairDetails } from "../shared/runtime-error.js";
import {
  h,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "../shared/react.js";
import { useT } from "../shared/locale.js";
import {
  clientGuessSurface,
  hostSurfaceOf,
  hostText,
  apiJson,
  hostAction,
  unavailableStatus,
  promptBoxEmpty,
  responseNeedsPrompt,
  bothInjectEmpty,
} from "../api/client.js";
import {
  patchEvidence,
  patchGroupCounts,
  PatchGroups,
  PatchHealth,
  StatusHeadline,
  PatchGroupSwitches,
} from "./patch-status.js";
import { noticeNode, Btn } from "./primitives.js";
import { ScopeSummary, CopyDiagnostics } from "./status-overview.js";
import { CompactionGuardSection } from "./compaction-guard.js";
import { HooksDenySection } from "./advanced.js";
import { RestartAsk, restartDsh, detectHostTheme } from "./restart.js";

const activeHandoffs = [
  "starting",
  "ready",
  "waiting_for_quit",
  "waiting_for_unlock",
  "moving",
];
const stoppedHandoffs = ["expired", "failed", "helper_stopped", "unreadable"];

export function PurgifySection({
  page = "status",
  active = true,
  community = false,
  onStatus,
  hostState = null,
  onHostRefresh,
  displayVersions,
  refreshKey = 0,
} = {}) {
  const t = useT();
  const tRef = useRef(t);
  tRef.current = t;
  const [localState, setState] = useState(null);
  const state = page === "status" ? localState : (hostState ?? localState);
  const [scannedAt, setScannedAt] = useState(null);
  const [showPatches, setShowPatches] = useState(false);
  useEffect(() => {
    if (onStatus && page === "status") onStatus(localState);
  }, [localState, onStatus, page]);

  const [override, setOverride] = useState("");
  const [defaultOverride, setDefaultOverride] = useState("");
  const [overrideLoaded, setOverrideLoaded] = useState(false);
  const [ownServers, setOwnServers] = useState("");
  const [ownLoaded, setOwnLoaded] = useState(false);
  const [ownBusy, setOwnBusy] = useState(false);
  const ownPending = useRef(false);
  const promptPending = useRef(false);
  const ownRef = useRef("");
  ownRef.current = ownServers;
  const [repair, setRepair] = useState(null);
  const [confirmRepair, setConfirmRepair] = useState(false);
  const [pendingAction, setPatchBusy] = useState(false);
  const patchBusy = !!pendingAction;
  const [askRestart, setAskRestart] = useState(false);
  const suppressRestartAsk = useRef(false);
  const [askUninstall, setAskUninstall] = useState(false);
  const [uninstallBusy, setUninstallBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const actionTicket = useRef(0);
  const writing = useRef(false);

  useEffect(
    () => () => {
      actionTicket.current++;
    },
    [],
  );

  const checkAction = useCallback(
    (action, body, ticket) =>
      hostAction(
        action,
        body,
        state,
        () => ticket === actionTicket.current,
        () =>
          setNotice({
            kind: "waiting",
            source: action,
            text: tRef.current("action.checking"),
          }),
      ),
    [state],
  );

  const overrideRef = useRef("");
  const defaultOverrideRef = useRef("");
  const promptSeededRef = useRef(false);
  const ownSeededRef = useRef(false);
  const promptAreaRef = useRef(null);
  overrideRef.current = override;
  defaultOverrideRef.current = defaultOverride;

  const readPromptBox = () => {
    const node = promptAreaRef.current;
    const live =
      node && typeof node.value === "string" ? node.value : overrideRef.current;
    overrideRef.current = live || "";
    return overrideRef.current;
  };

  const generation = useRef(0);
  const refreshStatus = useCallback(
    (poll = false) => {
      if (page !== "status") {
        onHostRefresh?.();
        return;
      }
      const ticket = ++generation.current;
      const tr = tRef.current;
      const request = apiJson("/dsh-purge/status")
        .then((d) => {
          if (ticket !== generation.current) return;
          if (d && d.ok) {
            setState(d);
            setRepair(d.runtime_repair || null);
            if (poll !== true) setConfirmRepair(false);
            try {
              setScannedAt(
                new Date().toLocaleTimeString("ko-KR", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                }),
              );
            } catch {}
            setNotice((previous) =>
              previous?.source === "status" || previous?.source === "handoff"
                ? { kind: "idle", text: "" }
                : previous,
            );
            const nextPhase = d.asar_handoff?.phase;
            if (
              activeHandoffs.includes(nextPhase) ||
              stoppedHandoffs.includes(nextPhase)
            ) {
              setAskRestart(false);
            } else if (
              d.boot_full_quit &&
              !d.paused &&
              !d.runtime_only &&
              !d.resume_restart_required &&
              !suppressRestartAsk.current
            )
              setAskRestart(true);
          } else {
            setState(unavailableStatus(d?.error || "bad response"));
            setNotice((previous) =>
              previous.source === "unconfirmed"
                ? previous
                : {
                    kind: "error",
                    source: "status",
                    text: tr("err.status", {
                      error: (d && d.error) || "bad response",
                    }),
                  },
            );
          }
        })
        .catch((e) => {
          if (ticket !== generation.current) return;
          setState(unavailableStatus(e));
          setNotice((previous) =>
            previous.source === "unconfirmed"
              ? previous
              : {
                  kind: "error",
                  source: "status",
                  text: tr("err.status", { error: e.message }),
                },
          );
        });
      if (poll === true) return request;
    },
    [page, onHostRefresh],
  );

  useEffect(() => {
    if (page !== "status") return;
    if (active) refreshStatus();
    const events = active
      ? ["purge-preset-saved", "purge-injection-saved"]
      : [];
    for (const name of events)
      globalThis.window?.addEventListener?.(name, refreshStatus);
    return () => {
      for (const name of events)
        globalThis.window?.removeEventListener?.(name, refreshStatus);
      generation.current++;
    };
  }, [active, refreshStatus, page, refreshKey]);

  const repairBusy = !!repair?.running;
  useEffect(() => {
    if (!repairBusy || !active || page !== "status") return;
    let stopped = false;
    let timer;
    const poll = async () => {
      try {
        const { job } = await apiJson("/dsh-purge/runtime-repair");
        if (stopped) return;
        setRepair(job);
        if (!job?.running) refreshStatus();
        else timer = setTimeout(poll, 1500);
      } catch (error) {
        if (!stopped) {
          setRepair({ error: error.message });
          refreshStatus();
        }
      }
    };
    timer = setTimeout(poll, 1500);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [active, repairBusy, refreshStatus, page]);

  const beginRepair = async () => {
    setConfirmRepair(false);
    setNotice({ kind: "idle", text: "" });
    generation.current++;
    setPatchBusy(true);
    try {
      const data = await apiJson("/dsh-purge/runtime-repair", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-purge-repair": "confirm",
        },
        body: JSON.stringify({ version: state.runtime_issue.version }),
      });
      setRepair(data.job);
    } catch (error) {
      setNotice({ kind: "error", text: error.message });
      refreshStatus();
    } finally {
      setPatchBusy(false);
    }
  };

  const phase = state?.asar_handoff?.phase;
  useEffect(() => {
    if (page !== "status" || !active || patchBusy || repairBusy) return;
    const stopped = stoppedHandoffs.includes(phase);
    if (!stopped && !activeHandoffs.includes(phase)) return;
    let polling = false;
    const timer = setInterval(
      async () => {
        if (polling || globalThis.document?.hidden) return;
        polling = true;
        try {
          await refreshStatus(true);
        } finally {
          polling = false;
        }
      },
      stopped ? 15000 : 2000,
    );
    return () => clearInterval(timer);
  }, [page, active, phase, patchBusy, repairBusy, refreshStatus]);

  const settingsRequested = useRef(false);
  const readSettings =
    !community ||
    page !== "status" ||
    (state?.ok === true && !state.paused && !state.resume_restart_required);

  useEffect(() => {
    if (!readSettings || settingsRequested.current) return;
    settingsRequested.current = true;
    const tr = tRef.current;
    if (page === "prompt")
      apiJson("/dsh-purge/override")
        .then((d) => {
          if (d && d.ok) {
            const packed =
              typeof d.defaultContent === "string" ? d.defaultContent : "";
            const shown = typeof d.content === "string" ? d.content : packed;
            if (packed) setDefaultOverride(packed);
            if (!promptSeededRef.current) {
              promptSeededRef.current = true;
              setOverride(shown || packed);
            }
            setOverrideLoaded(true);
          } else
            setNotice({
              kind: "error",
              text: tr("err.override", { error: (d && d.error) || "" }),
            });
        })
        .catch((e) =>
          setNotice({
            kind: "error",
            text: tr("err.override", { error: e.message }),
          }),
        );
    if (page === "more")
      apiJson("/dsh-purge/own-servers")
        .then((d) => {
          if (d && d.ok) {
            if (!ownSeededRef.current) {
              ownSeededRef.current = true;
              setOwnServers(typeof d.content === "string" ? d.content : "");
            }
            setOwnLoaded(true);
          }
        })
        .catch(() => {});
  }, [readSettings, page]);

  const rejectNeedPrompt = useCallback((tr) => {
    setAskRestart(false);
    setNotice({ kind: "error", text: tr("need.prompt") });
    setTimeout(() => window.alert(tr("need.prompt")), 0);
  }, []);

  const doAction = useCallback(
    (action, actionKey) => {
      const tr = tRef.current;
      if (writing.current) return;
      writing.current = true;
      const label = tr(actionKey);
      const ticket = ++actionTicket.current;
      setPatchBusy(action);
      setAskRestart(false);
      setNotice({ kind: "idle", text: "" });
      const resume = action === "apply" && state?.paused;
      const useEditor =
        action === "apply" && !resume && !community && page === "prompt";
      generation.current++;
      checkAction(
        action,
        resume
          ? { resume: true }
          : useEditor
            ? { content: readPromptBox() }
            : {},
        ticket,
      )
        .then((d) => {
          if (ticket !== actionTicket.current) return;
          if (!resume && responseNeedsPrompt(d)) {
            rejectNeedPrompt(tr);
            return;
          }
          if (action !== "apply") {
            const failure = restoreFailure(d, tr);
            if (failure) throw Error(failure);
            setNotice({
              kind: "ok",
              text: hostText(
                tr,
                action === "pause" ? "pause.requested" : "revert.done",
                state?.surface,
              ),
              source: action,
            });
            refreshStatus();
            return;
          }
          if (!d?.ok) {
            if (resume) refreshStatus();
            setNotice({
              kind: "error",
              text: tr("err.action", {
                action: label,
                error: [
                  d?.error || "bad response",
                  ...runtimeRepairDetails(d?.cli_repair),
                ].join("\n"),
              }),
            });
            return;
          }
          if (typeof d.defaultContent === "string")
            setDefaultOverride(d.defaultContent);
          if (typeof d.override_content === "string") {
            setOverride(d.override_content);
            setOverrideLoaded(true);
          }
          if (
            d.complete === false ||
            d.failed > 0 ||
            d.host_written === false ||
            d.hook_restore_failed === true
          ) {
            setNotice({
              kind: "error",
              text: tr("restart.incomplete", {
                detail: incompleteApplyDetail(d, tr),
              }),
            });
            refreshStatus();
            if (!d.manualQuit && (d.restarting || d.needs_full_quit)) {
              suppressRestartAsk.current = false;
              setAskRestart(true);
            }
            return;
          }
          if (d.resumed && !d.manualQuit) {
            setNotice({
              kind: "ok",
              text: hostText(tr, "pause.resume", state?.surface),
              source: "resume",
            });
            refreshStatus();
            return;
          }
          if (d.manualQuit) {
            setNotice({
              kind: "ok",
              source: "handoff",
              text: tr("panel.switchCheck"),
            });
            setAskRestart(false);
            refreshStatus();
            return;
          }
          setNotice({ kind: "ok", text: tr("ok.done") });
          refreshStatus();
          if (d.restarting || d.needs_full_quit) {
            suppressRestartAsk.current = false;
            setAskRestart(true);
          } else {
            setAskRestart(false);
          }
        })
        .catch((e) => {
          if (ticket !== actionTicket.current) return;
          if (e.needPrompt) return rejectNeedPrompt(tr);
          if (
            e.status === 409 ||
            e.unconfirmed ||
            e.confirmedFailure ||
            resume ||
            action !== "apply"
          )
            refreshStatus();
          const text = e.hostBusy
            ? tr("action.busy")
            : e.confirmedFailure
              ? tr("action.failed", { action: label })
              : e.unconfirmed
                ? tr(
                    e.disconnected && e.message !== "timeout"
                      ? "action.disconnected"
                      : "action.timeout",
                    { action: label, error: e.message },
                  )
                : tr("err.action", { action: label, error: e.message });
          setNotice({
            kind: "error",
            text,
            action,
            source: e.unconfirmed ? "unconfirmed" : action,
          });
        })
        .finally(() => {
          writing.current = false;
          if (ticket === actionTicket.current) setPatchBusy(false);
        });
    },
    [checkAction, refreshStatus, rejectNeedPrompt, state, community, page],
  );

  const saveOverride = useCallback(async () => {
    if (promptPending.current) return;
    promptPending.current = true;
    const ticket = ++actionTicket.current;
    const content = readPromptBox();
    setPatchBusy(true);
    setNotice({ kind: "idle", text: "" });
    try {
      if (await bothInjectEmpty(content, defaultOverrideRef.current)) {
        rejectNeedPrompt(t);
        return;
      }
      const d = await apiJson("/dsh-purge/override", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (ticket !== actionTicket.current) return;
      if (responseNeedsPrompt(d)) {
        rejectNeedPrompt(t);
        return;
      }
      if (!d || !d.ok) throw new Error((d && d.error) || t("panel.saveError"));
      const unchanged = readPromptBox() === content;
      if (unchanged && typeof d.content === "string") {
        overrideRef.current = d.content;
        setOverride(d.content);
      }
      setNotice({
        kind: "ok",
        text: unchanged ? t("saved.override") : t("panel.editsPending"),
      });
    } catch (e) {
      if (ticket === actionTicket.current)
        setNotice({ kind: "error", text: t("err.save", { error: e.message }) });
    } finally {
      promptPending.current = false;
      if (ticket === actionTicket.current) setPatchBusy(false);
    }
  }, [t, rejectNeedPrompt]);

  const saveOwnServers = async () => {
    if (ownPending.current || !ownLoaded) return;
    ownPending.current = true;
    setOwnBusy(true);
    const content = ownRef.current;
    try {
      const d = await apiJson("/dsh-purge/own-servers", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (!d || !d.ok) throw new Error((d && d.error) || t("panel.saveError"));
      const unchanged = ownRef.current === content;
      if (unchanged && typeof d.content === "string") {
        ownRef.current = d.content;
        setOwnServers(d.content);
      }
      setNotice({
        kind: "ok",
        text: !unchanged
          ? t("panel.editsPending")
          : d.dropped > 0
            ? t("saved.own.dropped", { n: d.dropped })
            : t("saved.own"),
      });
    } catch (e) {
      setNotice({ kind: "error", text: t("err.save", { error: e.message }) });
    } finally {
      ownPending.current = false;
      setOwnBusy(false);
    }
  };

  const restoreOverride = useCallback(() => {
    if (!defaultOverride) return;
    const tr = t;
    const ticket = ++actionTicket.current;
    overrideRef.current = defaultOverride;
    setOverride(defaultOverride);
    setPatchBusy(true);
    setNotice({ kind: "idle", text: "" });
    apiJson("/dsh-purge/override", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ content: defaultOverride }),
    })
      .then((d) => {
        if (ticket !== actionTicket.current) return;
        if (!d || !d.ok) {
          setNotice({
            kind: "error",
            text: tr("err.save", { error: (d && d.error) || "" }),
          });
          return;
        }
        const unchanged = readPromptBox() === defaultOverride;
        if (typeof d.content === "string" && unchanged) {
          overrideRef.current = d.content;
          setOverride(d.content);
        }
        setNotice({
          kind: "ok",
          text: unchanged ? tr("saved.restoreInject") : t("panel.resetPending"),
        });
      })
      .catch((e) => {
        if (ticket !== actionTicket.current) return;
        setNotice({
          kind: "error",
          text: tr("err.save", { error: e.message }),
        });
      })
      .finally(() => {
        if (ticket === actionTicket.current) setPatchBusy(false);
      });
  }, [defaultOverride, t]);

  const waitHostAfterUninstall = useCallback((tr, ticket) => {
    const started = Date.now();
    const ping = () => {
      if (ticket !== actionTicket.current) return;
      fetch(apiUrl("/"), { cache: "no-store", credentials: "same-origin" })
        .then((r) => {
          if (ticket !== actionTicket.current) return;
          if (r.ok) {
            try {
              window.localStorage.removeItem("dshpp-theme");
              window.localStorage.removeItem("dshpp-theme-mode");
            } catch {}
            window.location.reload();
            return;
          }
          retry();
        })
        .catch(retry);
    };
    const retry = () => {
      if (ticket !== actionTicket.current) return;
      if (Date.now() - started > 90000) {
        setNotice({
          kind: "error",
          source: "uninstall",
          text: tr("restart.timeout"),
        });
        setUninstallBusy(false);
        return;
      }
      setTimeout(ping, 500);
    };
    setTimeout(ping, 800);
  }, []);

  const doUninstall = useCallback(async () => {
    if (writing.current || uninstallBusy) return;
    writing.current = true;
    const ticket = ++actionTicket.current;
    generation.current++;
    setUninstallBusy(true);
    setAskUninstall(false);
    setAskRestart(false);
    const tr = tRef.current;
    setNotice({
      kind: "waiting",
      source: "uninstall",
      text: tr("uninstall.applying"),
    });
    try {
      const d = await checkAction("uninstall", {}, ticket);
      if (ticket !== actionTicket.current) return;
      const failure = restoreFailure(d, tr);
      if (failure) throw Error(failure);
      setNotice({
        kind: "ok",
        source: "uninstall",
        text: hostText(tr, "uninstall.done", d.surface || hostSurfaceOf(state)),
      });
      if (!d.fullApp && (d.surface || hostSurfaceOf(state)) !== "desktop")
        waitHostAfterUninstall(tr, ticket);
    } catch (e) {
      if (ticket !== actionTicket.current) return;
      const action = tr("btn.uninstall");
      setNotice({
        kind: "error",
        action: "uninstall",
        source: e.unconfirmed ? "unconfirmed" : "uninstall",
        text: e.unconfirmed
          ? tr(
              e.disconnected && e.message !== "timeout"
                ? "action.disconnected"
                : "action.timeout",
              { action, error: e.message },
            )
          : e.confirmedFailure
            ? tr("action.failed", { action })
            : tr("uninstall.fail", { error: e.message }),
      });
      setUninstallBusy(false);
      if (e.unconfirmed || e.confirmedFailure) refreshStatus();
    } finally {
      writing.current = false;
    }
  }, [
    checkAction,
    refreshStatus,
    state,
    uninstallBusy,
    waitHostAfterUninstall,
  ]);

  const s = state;
  const scoped = !!s?.runtime_only;
  const paused = s?.paused;
  const limited = paused || s?.resume_restart_required;
  const incomplete = paused && s.pause_phase !== "paused";
  const located = !!(s && s.ai_base);
  const hostSurface = hostSurfaceOf(s);
  const desktopLikely =
    hostSurface === "desktop" || clientGuessSurface() === "desktop";
  const sealedReady =
    !located &&
    desktopLikely &&
    !!(s && (s.asar_still_sealed || s.desktop_exe || s.desktop_install));
  const evidence = patchEvidence(s);
  const counts =
    evidence.kind === "detail" ? patchGroupCounts(evidence.rows) : null;

  const uninstallDialog = askUninstall
    ? h(
        "div",
        {
          className: "dshpp-modal-bg",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "dshpp-uninstall-title",
          onClick: (e) => {
            if (e.target === e.currentTarget && !uninstallBusy)
              setAskUninstall(false);
          },
        },
        h(
          "div",
          { className: "dshpp-modal" },
          h("h4", { id: "dshpp-uninstall-title" }, t("uninstall.title")),
          h("p", null, t("uninstall.body")),
          h(
            "div",
            { className: "dshpp-modal-ops" },
            h(
              Btn,
              {
                disabled: uninstallBusy,
                onClick: () => setAskUninstall(false),
              },
              t("uninstall.cancel"),
            ),
            h(
              Btn,
              {
                kind: "solid-danger",
                disabled: uninstallBusy,
                onClick: doUninstall,
              },
              t("uninstall.confirm"),
            ),
          ),
        ),
      )
    : null;

  if (page === "prompt") {
    return h(
      "section",
      { className: "pg-sec", "aria-label": t("override.title") },
      h(
        "div",
        { className: "pg-sec-head" },
        h("h3", { className: "pg-sec-title" }, t("override.title")),
        h(
          "div",
          { className: "pg-actions-row" },
          h(
            Btn,
            {
              tiny: true,
              disabled: patchBusy || !overrideLoaded || !defaultOverride,
              onClick: restoreOverride,
            },
            t("btn.restoreInject"),
          ),
          h(
            Btn,
            {
              kind: "primary",
              tiny: true,
              disabled: patchBusy || !overrideLoaded,
              onClick: saveOverride,
            },
            t("btn.saveInject"),
          ),
        ),
      ),
      h("textarea", {
        className: "dshpp-area",
        ref: promptAreaRef,
        "aria-label": t("panel.content"),
        disabled: !overrideLoaded,
        value: override,
        onChange: (e) => {
          overrideRef.current = e.target.value;
          setOverride(e.target.value);
        },
        spellCheck: false,
        placeholder: "",
      }),
      noticeNode(notice),
      promptBoxEmpty(override)
        ? h("p", { className: "pg-banner is-bad" }, t("need.prompt"))
        : null,
    );
  }

  if (page === "more") {
    return h(
      "div",
      { className: "pg-sec" },
      h(
        "section",
        { className: "pg-sec", "aria-label": t("own.title") },
        h(
          "div",
          { className: "pg-sec-head" },
          h(
            "div",
            { className: "pg-sec-title-group" },
            h("h3", { className: "pg-sec-title" }, t("own.title")),
            h("p", { className: "pg-muted" }, t("own.hint")),
          ),
          h(
            Btn,
            {
              kind: "primary",
              tiny: true,
              disabled: !ownLoaded || ownBusy,
              onClick: saveOwnServers,
            },
            t("own.save"),
          ),
        ),
        h("textarea", {
          className: "dshpp-area",
          "aria-label": t("panel.servers"),
          disabled: !ownLoaded,
          value: ownServers,
          onChange: (e) => {
            ownRef.current = e.target.value;
            setOwnServers(e.target.value);
          },
          spellCheck: false,
          rows: 3,
          style: { minHeight: 84 },
        }),
        notice.source !== "revert" && notice.source !== "uninstall"
          ? noticeNode(notice)
          : null,
      ),
      h(
        "section",
        { className: "pg-sec", "aria-label": t("overview.advanced") },
        h(
          "h3",
          { className: "pg-sec-title pg-danger-title" },
          t("overview.advanced"),
        ),
        h(
          "div",
          { className: "pg-list" },
          !limited &&
            h(
              "div",
              { className: "pg-row" },
              h(
                "div",
                { className: "pg-row-body" },
                h(
                  "div",
                  { className: "pg-row-title" },
                  t("overview.revertTitle"),
                ),
                h("p", { className: "pg-row-desc" }, t("overview.revertDesc")),
              ),
              h(
                "div",
                { className: "pg-row-ctrl" },
                h(
                  Btn,
                  {
                    kind: "danger",
                    disabled:
                      !s?.ok || repairBusy || patchBusy || uninstallBusy,
                    onClick: () => doAction("revert", "action.revert"),
                  },
                  pendingAction === "revert"
                    ? t("btn.apply.busy")
                    : t("btn.revert"),
                ),
              ),
            ),
          h(
            "div",
            { className: "pg-row" },
            h(
              "div",
              { className: "pg-row-body" },
              h("div", { className: "pg-row-title" }, t("uninstall.title")),
              h("p", { className: "pg-row-desc" }, t("overview.uninstallDesc")),
            ),
            h(
              "div",
              { className: "pg-row-ctrl" },
              h(
                Btn,
                {
                  kind: "solid-danger",
                  disabled: !s?.ok || repairBusy || patchBusy || uninstallBusy,
                  onClick: () => setAskUninstall(true),
                },
                uninstallBusy ? t("btn.uninstall.busy") : t("btn.uninstall"),
              ),
            ),
          ),
        ),
        (notice.source === "revert" ||
          notice.source === "uninstall" ||
          notice.action === "revert" ||
          notice.action === "uninstall") &&
          noticeNode(notice),
      ),
      uninstallDialog,
    );
  }

  const patchesVisible =
    !limited && (showPatches || (!scoped && !!counts?.issues));

  return h(
    "section",
    { className: "dshpp-status-body", "aria-label": t("purge.title") },
    h(
      "div",
      { className: "dshpp-status-head" },
      h(StatusHeadline, { state: s, counts }),
      h(
        "div",
        { className: "dshpp-status-ops" },
        (!scoped || paused) &&
          h(
            Btn,
            {
              kind: "primary",
              className: "dshpp-btn-apply",
              disabled:
                !s?.ok ||
                repairBusy ||
                !!s?.runtime_issue ||
                patchBusy ||
                uninstallBusy ||
                !!s?.resume_restart_required ||
                !!s?.pause_error,
              onClick: () => doAction("apply", "action.apply"),
            },
            pendingAction === "apply"
              ? t("btn.apply.busy")
              : t("btn.apply") +
                  (!limited && counts?.pending ? " " + counts.pending : ""),
          ),
        community &&
          typeof s?.paused === "boolean" &&
          (!limited || incomplete) &&
          h(
            Btn,
            {
              disabled:
                repairBusy ||
                !!patchBusy ||
                uninstallBusy ||
                !!s?.pause_error ||
                s?.ok !== true,
              onClick: () => {
                if (window.confirm(hostText(t, "pause.confirm", s?.surface)))
                  doAction("pause", "btn.pause");
              },
            },
            pendingAction === "pause"
              ? t("btn.apply.busy")
              : t(incomplete ? "pause.retry" : "btn.pause"),
          ),
        limited &&
          h(
            Btn,
            {
              kind: "solid-danger",
              disabled: !s?.ok || repairBusy || patchBusy || uninstallBusy,
              onClick: () => setAskUninstall(true),
            },
            uninstallBusy ? t("btn.uninstall.busy") : t("btn.uninstall"),
          ),
        h(
          "button",
          {
            type: "button",
            className: "dshpp-scan",
            onClick: refreshStatus,
            disabled: repairBusy || patchBusy || uninstallBusy,
            title: t("scan.hint"),
          },
          scannedAt ? t("scan.recent", { time: scannedAt }) : t("scan.hint"),
        ),
      ),
    ),
    s?.ok && sealedReady
      ? h("p", { className: "pg-banner" }, t("panel.sealed"))
      : null,
    limited &&
      h(
        "p",
        {
          className: "pg-banner" + (incomplete ? " is-bad" : " is-info"),
          role: incomplete ? "alert" : "status",
        },
        s.pause_error ||
          hostText(
            t,
            incomplete
              ? "pause.incomplete"
              : s.pause_restart_required
                ? "pause.requested"
                : s.resume_restart_required
                  ? "pause.resume"
                  : "pause.stopped",
            s.surface,
          ),
      ),
    !(
      limited &&
      notice.kind !== "error" &&
      ["pause", "resume"].includes(notice.source)
    ) && noticeNode(notice),
    (s?.runtime_issue || repair) &&
      h(
        "section",
        {
          className:
            "pg-banner pg-banner-stack" +
            (repair?.error || s?.runtime_issue ? " is-bad" : " is-info"),
          "aria-live": "polite",
        },
        repairBusy
          ? h("p", null, repair.step || t("runtime.busy"))
          : h(
              "div",
              { className: "pg-banner-stack" },
              repair?.error && h("p", { role: "alert" }, repair.error),
              repair?.result &&
                !s.runtime_issue &&
                h(
                  "p",
                  null,
                  t("runtime.done"),
                  repair.result.backup &&
                    h(
                      "span",
                      null,
                      " · ",
                      t("runtime.backup"),
                      " ",
                      repair.result.backup,
                    ),
                  ...(repair.result.warnings || []),
                ),
              s?.runtime_issue &&
                h(
                  "div",
                  { className: "pg-banner-stack" },
                  h("p", { role: "alert" }, s.runtime_issue.error),
                  h(
                    "code",
                    null,
                    `DSH ${s.runtime_issue.version} · ${s.runtime_issue.code} · ${s.runtime_issue.path}${s.runtime_issue.target ? " → " + s.runtime_issue.target : ""}`,
                  ),
                  h(
                    "div",
                    { className: "pg-actions-row" },
                    s.runtime_issue.repairable &&
                      (confirmRepair
                        ? [
                            h(
                              Btn,
                              {
                                key: "ok",
                                tiny: true,
                                kind: "primary",
                                onClick: beginRepair,
                                disabled: patchBusy || uninstallBusy,
                              },
                              t("runtime.confirm"),
                            ),
                            h(
                              Btn,
                              {
                                key: "cancel",
                                tiny: true,
                                onClick: () => setConfirmRepair(false),
                              },
                              t("runtime.cancel"),
                            ),
                          ]
                        : h(
                            Btn,
                            {
                              tiny: true,
                              kind: "primary",
                              onClick: () => setConfirmRepair(true),
                              disabled: patchBusy || uninstallBusy,
                            },
                            t("runtime.repair"),
                          )),
                    h(
                      Btn,
                      {
                        tiny: true,
                        onClick: refreshStatus,
                        disabled: patchBusy || uninstallBusy,
                      },
                      t("runtime.check"),
                    ),
                  ),
                ),
            ),
      ),
    h(
      "div",
      { className: "dshpp-snapshot" },
      !limited && s?.ok && h(ScopeSummary, { state: s, active }),
      h(CopyDiagnostics, { state: s, versions: displayVersions }),
    ),
    !limited &&
      scoped &&
      h(
        "div",
        {
          className:
            "pg-banner pg-banner-stack" +
            (s.shared_patch_error || s.preset_mode === "invalid"
              ? " is-bad"
              : s.shared_patch_detected || s.preset_restart_required
                ? ""
                : " is-info"),
        },
        h(
          "strong",
          null,
          s.preset_mode === "invalid"
            ? t("panel.invalidScope")
            : t("overview.isolation"),
        ),
        h(
          "p",
          null,
          s.shared_patch_error ||
            (s.shared_patch_detected
              ? t("panel.legacy")
              : s.preset_restart_required
                ? hostText(t, "panel.restart", s.surface)
                : hostText(t, "panel.native", s.surface)),
        ),
        s.session_log_exclusion === false && h("p", null, t("panel.noLogs")),
        s.shell_patches?.length > 0 &&
          h(
            "p",
            null,
            t("panel.shell", {
              patches: s.shell_patches
                .map((id) => "#" + id)
                .join(t("panel.shellSeparator")),
            }),
          ),
      ),
    !limited &&
      !scoped &&
      h(PatchHealth, {
        state: s,
        action:
          s?.ai_base && evidence.kind !== "unknown"
            ? h(
                "button",
                {
                  type: "button",
                  className: "pg-text-btn",
                  onClick: () => setShowPatches((v) => !v),
                },
                patchesVisible ? t("compact.collapse") : t("detail.title"),
              )
            : null,
      }),
    patchesVisible &&
      h(PatchGroups, {
        state: s,
        key: !scoped && counts?.issues ? "issues" : "normal",
        focusIssues: !scoped && !showPatches,
      }),
    !limited &&
      h(
        "div",
        { className: "pg-sec" },
        h("h3", { className: "pg-sec-title" }, t("overview.hostOptions")),
        h(
          "div",
          { className: "pg-list" },
          readSettings &&
            !scoped &&
            h(PatchGroupSwitches, { state: s, onSaved: refreshStatus }),
          h(
            CompactionGuardSection,
            { active, namespace: s?.draft_namespace ?? null },
            readSettings &&
              !scoped &&
              h(HooksDenySection, { onSaved: refreshStatus }),
          ),
        ),
      ),
    s?.ok === true && !s.ai_base
      ? h(
          "p",
          { className: "pg-banner is-bad" },
          hostText(t, "warn.noRoot", hostSurface),
        )
      : null,
    !limited && s && s.ai_base && s.override_status === "missing"
      ? h("p", { className: "pg-muted" }, t("warn.noInject"))
      : null,
    uninstallDialog,
    askRestart
      ? h(RestartAsk, {
          t: t,
          theme: detectHostTheme(),
          onLater: () => {
            suppressRestartAsk.current = true;
            setAskRestart(false);
          },
          onRestart: () => {
            suppressRestartAsk.current = true;
            setAskRestart(false);
            restartDsh(
              setNotice,
              function () {},
              t,
              hostSurface,
              refreshStatus,
            );
          },
        })
      : null,
  );
}

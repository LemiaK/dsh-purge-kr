import {
  patchNotApplicable,
  patchStateCategory,
  summarizePatchRows,
} from "../../../../lib/patch-state.mjs";
// UI derived from YuJunZhiXue/dsh-purge 1.1.71 (MIT). See LICENSE.
import { h, useEffect, useState } from "../shared/react.js";
import { useT } from "../shared/locale.js";
import { Pill } from "./primitives.js";
import { apiJson, hostText } from "../api/client.js";

export function statusKind(st) {
  if (st === "applied" || st === "already") return "ok";
  if (st === "pending") return "wait";
  if (st === "unmatched") return "bad";
  if (st === "partial") return "bad";
  if (st === "drifted") return "bad";
  if (st === "disabled") return "muted";
  if (st === "na") return "ok";
  if (
    st === "missing_file" ||
    st === "skipped" ||
    st === "unlocated" ||
    st === "off"
  )
    return "miss";
  return "bad";
}

export function statusLabel(st, t) {
  if (st === "applied" || st === "already") return t("status.applied");
  if (st === "off") return t("status.skipped");
  if (st === "pending") return t("status.pending");
  if (st === "unmatched") return t("status.unmatched");
  if (st === "partial") return t("status.partial");
  if (st === "drifted") return t("status.drifted");
  if (st === "disabled") return t("status.disabled");
  if (st === "skipped") return t("health.na");
  if (st === "missing_file") return t("file.missing_file");
  if (st === "unknown" || st === "unreadable") return t("file." + st);
  if (st === "unlocated") return t("status.unlocated");
  if (st === "na") return t("health.na");
  return st || t("unknown");
}

export function shimKind(v) {
  if (v === "patched" || v === "n/a") return "ok";
  if (v === "original") return "wait";
  if (v === "missing" || !v) return "miss";
  return "bad";
}

export const LAYER_GROUP = {
  프롬프트: "prompt",
  코드: "code",
  도구: "tools",
  "0.1.5 호환": "compat",
  "0.2.0 호환": "dsh20",
};

export const GROUP_ORDER = ["prompt", "code", "tools", "compat", "dsh20"];

export const CONTEXT_PATCH_IDS = [18, 19];
export const NA_PATCH_IDS = [54, 76, 80];

const CONTEXT_SET = new Set(CONTEXT_PATCH_IDS);

export function patchGroupOf(id) {
  const n = Number(id);
  if (CONTEXT_SET.has(n)) return "context";
  return "normal";
}

// Only individual rows or a legacy per-ID map can support a patch count.
export function patchEvidence(state) {
  const empty = { kind: "unknown", rows: [], groups: [] };
  if (!state?.ai_base || state.ok === false) return empty;
  const validId = (id) =>
    (typeof id === "number" || (typeof id === "string" && /^\d+$/.test(id))) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) >= 0;
  const status = (st) => (typeof st === "string" && st ? st : "unknown");
  const rows = Array.isArray(state.patch_rows) ? state.patch_rows : [];
  const map = state.patch_status;
  const source = rows.length
    ? rows
    : map && typeof map === "object" && !Array.isArray(map)
      ? Object.entries(map).map(([id, st]) => ({
          id,
          status: st,
          name: state.patch_names?.[id],
        }))
      : [];
  if (
    source.length &&
    source.every((p) => validId(p?.id)) &&
    new Set(source.map((p) => Number(p.id))).size === source.length
  )
    return {
      kind: "detail",
      groups: [],
      rows: source.map((p) => ({
        id: Number(p.id),
        st: status(p.status),
        layer: p.layer || "",
        name: p.name || "",
        optional: p.optional === true,
        settleWhenAbsent: p.settleWhenAbsent === true,
      })),
    };
  const groups = Array.isArray(state.patches)
    ? state.patches.filter(
        (p) => p && typeof p === "object" && !Array.isArray(p),
      )
    : [];
  return groups.length ? { kind: "summary", rows: [], groups } : empty;
}

export function patchRowsAll(state) {
  return patchEvidence(state).rows;
}

export function patchRowsOf(state) {
  return patchRowsAll(state).filter((r) => r.st !== "na");
}

function isNaRow(row) {
  return (
    row.st !== "disabled" && row.st !== "off" && patchNotApplicable(row, row.st)
  );
}

export function patchGroupCounts(rows) {
  const counts = summarizePatchRows(rows);
  return {
    applied: counts.applied,
    pending: counts.pending,
    issues: counts.broken + counts.unknown,
    off: counts.disabled + counts.off,
    na: counts.not_applicable - counts.disabled - counts.off,
    total: counts.all,
    denom: counts.total,
  };
}

export function tallyPatches(rows) {
  const counts = summarizePatchRows(rows);
  return {
    applied: counts.applied,
    pending: counts.pending,
    unmatched: counts.unmatched,
    partial: counts.partial,
    drifted: counts.drifted,
    disabled: counts.disabled + counts.off,
    skipped: counts.skipped,
    unverified:
      counts.unknown +
      (rows || []).filter(
        (row) => row.st === "missing_file" && !patchNotApplicable(row, row.st),
      ).length,
    total: counts.all,
  };
}

function Tile({ kind, label, value }) {
  return h(
    "div",
    { className: "dshpp-tile is-" + kind },
    h("div", { className: "dshpp-tile-k" }, label),
    h("div", { className: "dshpp-tile-v" }, String(value)),
  );
}

export function plainWebLayout(info) {
  const layout = info?.host_layout;
  return (
    info?.ok !== false &&
    info?.surface === "web" &&
    layout?.disk?.surface === "web" &&
    layout.state === "unknown_runtime" &&
    layout.process?.entry_layout === "unknown" &&
    layout.process.matches_target === null &&
    layout.disk.archive_exists === null &&
    layout.disk.unpacked_exists === null &&
    !info.desktop_exe &&
    !info.desktop_install &&
    !info.asar_still_sealed &&
    !layout.errors?.length &&
    !info.asar_handoff?.error &&
    !info.asar_handoff?.detail
  );
}

// Disk counts alone do not prove what the running process loaded.
export function statusConclusion(state, counts) {
  if (!state) return "scanning";
  if (!state.ok) return "unknown";
  if (state.pause_error || (state.paused && state.pause_phase !== "paused"))
    return "incomplete";
  if (state.paused) return state.pause_restart_required ? "restart" : "paused";
  if (state.resume_restart_required) return "restart";
  if (
    state.runtime_issue ||
    state.runtime_repair?.error ||
    state.shared_patch_error ||
    state.shared_patch_detected ||
    state.preset_mode === "invalid" ||
    state.liangshen_prompt?.ok === false ||
    state.compatibility?.level === "mixed" ||
    state.host_layout?.process?.matches_target === false ||
    !!state.host_layout?.errors?.length ||
    (state.asar_handoff?.phase === "unknown_target" &&
      !plainWebLayout(state)) ||
    [
      "failed",
      "expired",
      "helper_stopped",
      "unreadable",
      "backup_missing",
      "archive_reappeared",
    ].includes(state.asar_handoff?.phase) ||
    (!state.runtime_only && counts?.issues)
  )
    return "issues";
  if (
    state.runtime_repair?.running ||
    ["starting", "moving", "waiting_for_unlock"].includes(
      state.asar_handoff?.phase,
    )
  )
    return "working";
  const runtime = state.runtime_evidence?.host_patches?.state;
  if (
    state.preset_restart_required ||
    state.boot_full_quit ||
    state.versions?.restart_required ||
    ["ready", "waiting_for_quit"].includes(state.asar_handoff?.phase) ||
    (!state.runtime_only && runtime === "pending_reload")
  )
    return "restart";
  if (state.enabled === false) return "disabled";
  if (state.runtime_only) return "scoped";
  if (!state.ai_base) return state.asar_still_sealed ? "sealed" : "missing";
  if (counts?.pending) return "pending";
  if (!counts?.denom || state.legacyPermissions || state.patches_lost)
    return "unverified";
  return runtime === "loaded_observed" ? "running" : "written";
}

export function StatusHeadline({ state, counts }) {
  const t = useT();
  const status = statusConclusion(state, counts);
  const tone = ["issues", "incomplete", "missing"].includes(status)
    ? "bad"
    : status === "running"
      ? "ok"
      : ["restart", "pending", "sealed", "unknown", "written"].includes(status)
        ? "warn"
        : "muted";
  const showHint = ["restart", "written", "pending", "issues"].includes(status);
  return h(
    "div",
    { className: "dshpp-verdict", role: "status" },
    h(
      "h2",
      { className: "dshpp-status-title" },
      h("i", { className: "dshpp-dot is-" + tone }),
      t(
        status === "unverified"
          ? "overview.patchUnverified"
          : "overview." + status,
      ),
    ),
    showHint &&
      h("p", null, hostText(t, "overview." + status + "Hint", state?.surface)),
  );
}

export function PatchHealth({ state, action = null }) {
  const t = useT();
  if (!state || !state.ai_base) return null;
  const evidence = patchEvidence(state);
  if (evidence.kind !== "detail")
    return h(
      "p",
      { className: "pg-muted", role: "status" },
      t("evidence." + evidence.kind),
    );
  const counts = patchGroupCounts(evidence.rows);
  const denom = Math.max(counts.denom, 1);
  const pct = (n) => (n / denom) * 100;
  const legacy = state.legacyPermissions;
  const grouped = new Map();
  for (const row of evidence.rows) {
    const key = LAYER_GROUP[row.layer] || "code";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(row);
  }
  const categories = GROUP_ORDER.filter((key) => grouped.has(key)).map(
    (key) => {
      const c = patchGroupCounts(grouped.get(key));
      return { key, ...c };
    },
  );
  return h(
    "div",
    { className: "pg-band dshpp-health" },
    h(
      "div",
      { className: "pg-band-head" },
      h(
        "div",
        { className: "pg-band-title" },
        t("page.hostPatches"),
        h(
          "span",
          { className: "dshpp-chip" },
          `${counts.applied} / ${counts.denom}`,
        ),
        counts.na > 0 &&
          h(
            "span",
            { className: "pg-muted" },
            t("metric.naShort", { n: counts.na }),
          ),
      ),
      action,
    ),
    legacy &&
      h(
        "p",
        { className: "pg-banner", role: "status" },
        legacy.message || t("health.legacy." + legacy.status),
      ),
    !counts.denom && h("p", { className: "pg-muted" }, t("health.none")),
    h(
      "div",
      { className: "dshpp-tiles" },
      h(Tile, {
        kind: "ok",
        label: t("health.applied"),
        value: counts.applied,
      }),
      h(Tile, {
        kind: counts.pending ? "wait" : "off",
        label: t("health.pending"),
        value: counts.pending,
      }),
      h(Tile, {
        kind: counts.issues ? "bad" : "off",
        label: t("health.issues"),
        value: counts.issues,
      }),
      h(Tile, {
        kind: "off",
        label: t("health.off"),
        value: counts.off,
      }),
    ),
    counts.denom > 0 &&
      h(
        "div",
        { className: "dshpp-bar", "aria-hidden": "true" },
        h("i", {
          className: "is-ok",
          style: { width: pct(counts.applied) + "%" },
        }),
        h("i", {
          className: "is-wait",
          style: { width: pct(counts.pending) + "%" },
        }),
        h("i", {
          className: "is-bad",
          style: { width: pct(counts.issues) + "%" },
        }),
      ),
    categories.length > 0 &&
      h(
        "div",
        { className: "pg-cat-strip" },
        categories.map((cat) =>
          h(
            "span",
            {
              key: cat.key,
              className: "pg-cat-item" + (cat.issues ? " has-issue" : ""),
            },
            t("group." + cat.key),
            h("code", null, `${cat.applied}/${cat.denom}`),
          ),
        ),
      ),
  );
}

export function Switch({ on, busy, label, desc, chip, onToggle }) {
  const t = useT();
  return h(
    "div",
    { className: "pg-row dshpp-sw" + (on ? " is-on" : "") },
    h(
      "div",
      { className: "pg-row-body" },
      h(
        "div",
        { className: "pg-row-title" },
        label,
        chip ? h("span", { className: "dshpp-chip" }, chip) : null,
        busy ? h("span", { className: "dshpp-chip" }, t("sw.saving")) : null,
      ),
      desc ? h("p", { className: "pg-row-desc" }, desc) : null,
    ),
    h(
      "div",
      { className: "pg-row-ctrl" },
      h(
        "button",
        {
          type: "button",
          className: "dshpp-track" + (on ? " is-on" : ""),
          role: "switch",
          "aria-checked": on ? "true" : "false",
          "aria-label": label,
          disabled: busy,
          onClick: onToggle,
        },
        h("span", { className: "dshpp-knob" }),
      ),
    ),
  );
}

export function PatchGroupSwitches({ state, onSaved }) {
  const t = useT();
  const [flags, setFlags] = useState(null);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState(null);
  useEffect(() => {
    let alive = true;
    apiJson("/dsh-purge/boost")
      .then((d) => {
        if (!alive) return;
        if (!d?.ok) throw Error(d?.error || t("page.contextError"));
        setFlags({
          contextManagement: d.contextManagement === true,
        });
      })
      .catch((error) => {
        if (alive) setNote({ kind: "error", text: error.message });
      });
    return () => {
      alive = false;
    };
  }, []);
  const { kind, rows } = patchEvidence(state);
  const contextCounts = patchGroupCounts(
    rows.filter((r) => patchGroupOf(r.id) === "context"),
  );
  const toggle = (key) => {
    if (!flags || busy) return;
    const next = !flags[key];
    setBusy(key);
    setNote(null);
    apiJson("/dsh-purge/boost", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ [key]: next }),
    })
      .then((d) => {
        if (!d || !d.ok) throw new Error((d && d.error) || "save failed");
        setFlags({
          contextManagement: d.contextManagement === true,
        });
        setNote({ kind: "ok", text: t("sw.saved") });
        if (typeof onSaved === "function") onSaved();
      })
      .catch((e) =>
        setNote({ kind: "error", text: t("sw.fail", { error: String(e) }) }),
      )
      .then(() => setBusy(""));
  };
  const ctxOn = flags ? flags.contextManagement : false;
  const chip =
    kind !== "detail"
      ? null
      : ctxOn
        ? contextCounts.total !== CONTEXT_PATCH_IDS.length
          ? null
          : contextCounts.pending
            ? t("sw.chip.on", {
                n: contextCounts.total,
                written: contextCounts.applied,
                pending: contextCounts.pending,
              })
            : t("sw.chip.written", { n: contextCounts.applied })
        : null;
  if (!flags && !note) return null;
  return h(
    "div",
    null,
    flags &&
      h(Switch, {
        on: ctxOn,
        busy: busy === "contextManagement",
        label: t("sw.context"),
        desc: t("sw.context.desc"),
        chip,
        onToggle: () => toggle("contextManagement"),
      }),
    note
      ? h(
          "p",
          {
            className:
              "dshpp-notice " + (note.kind === "error" ? "is-bad" : "is-ok"),
            role: "status",
          },
          note.text,
        )
      : null,
  );
}

/** Flat filterable patch table grouped by subtle category labels — zero nested accordions. */
export function PatchGroups({ state, focusIssues = false }) {
  const t = useT();
  const [filter, setFilter] = useState(null);
  if (state?.ok === false)
    return h(
      "p",
      { className: "pg-muted", role: "status" },
      t("groups.unreadable"),
    );
  if (!state)
    return h("div", { className: "dshpp-skel", style: { height: 100 } });
  const located = !!state.ai_base;
  if (!located) return null;

  const { kind, rows: allRows, groups } = patchEvidence(state);
  if (kind === "unknown")
    return h(
      "p",
      { className: "pg-muted", role: "status" },
      t("evidence.unknown"),
    );
  if (kind === "summary")
    return h(
      "ul",
      { "aria-label": t("evidence.summary") },
      groups.map((g, i) =>
        h(
          "li",
          { key: i },
          [
            g.layer,
            g.name,
            Array.isArray(g.ids)
              ? g.ids.map((id) => "#" + id).join(", ")
              : g.id != null
                ? "#" + g.id
                : "",
          ]
            .filter(Boolean)
            .join(" · "),
          ": ",
          statusLabel(typeof g.status === "string" ? g.status : "unknown", t),
          Array.isArray(g.members) &&
            h(
              "ul",
              null,
              g.members
                .filter((m) => m && typeof m.status === "string")
                .map((m, j) =>
                  h(
                    "li",
                    { key: j },
                    "#" + m.id + ": " + statusLabel(m.status, t),
                  ),
                ),
            ),
        ),
      ),
    );
  const counts = patchGroupCounts(allRows);
  const filters = [
    "all",
    ...(counts.issues ? ["issues"] : []),
    ...(counts.pending || !counts.issues ? ["pending"] : []),
    "off",
    "na",
  ];
  const selected = filters.includes(filter)
    ? filter
    : focusIssues && counts.issues
      ? "issues"
      : "all";
  const visible = (row) => {
    const category = patchStateCategory(row, row.st);
    if (selected === "issues")
      return category === "unknown" || category === "broken";
    if (selected === "pending") return category === "pending";
    if (selected === "off") return row.st === "disabled" || row.st === "off";
    if (selected === "na") return isNaRow(row);
    return true;
  };

  const grouped = new Map();
  for (const row of allRows) {
    const key = LAYER_GROUP[row.layer] || "code";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(row);
  }

  const visibleGroups = GROUP_ORDER.filter((key) =>
    grouped.get(key)?.some(visible),
  );
  return h(
    "div",
    { className: "pg-patch-list" },
    h(
      "div",
      { className: "dshpp-filter" },
      filters.map((f) =>
        h(
          "button",
          {
            key: f,
            type: "button",
            className: "dshpp-fbtn" + (selected === f ? " is-cur" : ""),
            "aria-pressed": selected === f,
            onClick: () => setFilter(f),
          },
          t("filter." + f),
          h(
            "span",
            { className: "dshpp-fbtn-n" },
            String(f === "all" ? counts.total : counts[f]),
          ),
        ),
      ),
    ),
    visibleGroups.map((key) => {
      const group = grouped.get(key);
      const rows = group.filter(visible).sort((a, b) => a.id - b.id);
      const tally = tallyPatches(group);
      const groupCounts = patchGroupCounts(group);
      const notes = [];
      if (tally.pending)
        notes.push(t("metric.pendingShort", { n: tally.pending }));
      if (tally.unmatched)
        notes.push(t("metric.unmatchedShort", { n: tally.unmatched }));
      if (tally.partial)
        notes.push(t("metric.partialShort", { n: tally.partial }));
      if (tally.unverified)
        notes.push(t("metric.unverifiedShort", { n: tally.unverified }));
      if (tally.drifted)
        notes.push(t("metric.driftedShort", { n: tally.drifted }));
      if (tally.disabled)
        notes.push(t("metric.disabledShort", { n: tally.disabled }));
      return h(
        "div",
        { key, className: "pg-group-block" },
        h(
          "div",
          { className: "pg-group-label" },
          h(
            "span",
            null,
            h("strong", null, t("group." + key)),
            notes.length ? " · " + notes.join(" · ") : null,
          ),
          h("code", null, `${groupCounts.applied} / ${groupCounts.denom || 0}`),
        ),
        h(
          "table",
          { className: "dshpp-table" },
          h(
            "tbody",
            null,
            rows.map((r) =>
              h(
                "tr",
                { key: r.id },
                h("td", { className: "dshpp-id" }, "#" + r.id),
                h(
                  "td",
                  null,
                  (t("patch." + r.id) !== "patch." + r.id
                    ? t("patch." + r.id)
                    : r.name) || "patch." + r.id,
                  r.name && t("patch." + r.id) !== "patch." + r.id
                    ? h("span", { className: "dshpp-row-en" }, r.name)
                    : null,
                  r.st === "applied" || r.st === "already"
                    ? null
                    : h(
                        "span",
                        { className: "dshpp-row-note" },
                        r.st === "missing_file" && !isNaRow(r)
                          ? t(
                              r.id === 71
                                ? "file.missing_file"
                                : "file.required",
                            )
                          : r.st === "skipped" && !isNaRow(r)
                            ? t("hint.unverifiedSkip")
                            : r.id === 37 && r.st === "partial"
                              ? t("hint.subagentPartial")
                              : t("hint." + r.st) === "hint." + r.st
                                ? t("hint.unknown")
                                : t("hint." + r.st),
                      ),
                ),
                h(
                  "td",
                  null,
                  isNaRow(r)
                    ? h(Pill, { value: "skipped", label: t("health.na") })
                    : r.st === "missing_file" || r.st === "skipped"
                      ? h(Pill, {
                          value: "unmatched",
                          label:
                            r.st === "skipped"
                              ? t("file.unknown")
                              : t(
                                  r.id === 71
                                    ? "file.missing_file"
                                    : "file.required",
                                ),
                        })
                      : h(Pill, { value: r.st }),
                  (r.id === 71 || !["applied", "already"].includes(r.st)) &&
                    (state.patch_files?.[r.id] || []).map((file) =>
                      h(
                        "div",
                        {
                          key: file.path,
                          className: "dshpp-row-note",
                        },
                        (["missing_file", "unreadable", "unknown"].includes(
                          file.status,
                        )
                          ? t(
                              file.status === "missing_file" && r.id !== 71
                                ? "file.required"
                                : "file." + file.status,
                            )
                          : file.waitingFor
                            ? t("file.waitingFor", { id: file.waitingFor })
                            : statusLabel(file.status, t)) +
                          " · " +
                          file.path,
                        typeof file.error === "string" &&
                          h("div", null, file.error),
                      ),
                    ),
                  r.st === "partial" && state.patch_files?.[r.id]?.length
                    ? h(
                        "span",
                        { className: "dshpp-row-note" },
                        t("status.partialDetail", {
                          done: (state.patch_files?.[r.id] || []).filter(
                            (f) => f.status === "applied",
                          ).length,
                          total: (state.patch_files?.[r.id] || []).length,
                        }),
                      )
                    : null,
                ),
              ),
            ),
          ),
        ),
      );
    }),
    !visibleGroups.length
      ? h("p", { className: "pg-muted" }, t("filter.empty"))
      : null,
  );
}

export function PatchApplySteps() {
  return null;
}

import { h, useState, useEffect, useRef } from "../shared/react.js";
import { apiJson } from "../api/client.js";
import { Btn } from "./primitives.js";
import { useT } from "../shared/locale.js";

const path = "/dsh-purge/presets";

export function PresetSettings({ active }) {
  const t = useT();
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [query, setQuery] = useState("");
  const ticket = useRef(0);

  const mode = draft?.presetMode === "exclude" ? "exclude" : "all";
  const isAll = mode === "all";
  const excluded = draft?.excludePresets || [];
  const savedMode = saved?.config?.presetMode === "exclude" ? "exclude" : "all";
  const savedExcluded = saved?.config?.excludePresets || [];
  const dirty =
    !!saved &&
    (mode !== savedMode ||
      (!isAll &&
        JSON.stringify([...excluded].sort()) !==
          JSON.stringify([...savedExcluded].sort())));
  const pending = useRef(false);
  pending.current = dirty || busy;

  async function sync(submit = false) {
    const id = ++ticket.current;
    setBusy(true);
    setNotice(null);
    try {
      const response = await apiJson(
        path,
        submit
          ? {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                base: saved.base,
                presetMode: mode,
                ...(!isAll ? { excludePresets: excluded } : {}),
              }),
            }
          : undefined,
      );
      if (id !== ticket.current) return;
      if (
        !response?.ok ||
        !Array.isArray(response.presets) ||
        !response.config ||
        typeof response.base !== "string"
      )
        throw Error(response?.error || t("scope.invalidList"));
      if (
        submit &&
        (response.config.presetMode !== mode ||
          (!isAll &&
            JSON.stringify(response.config.excludePresets) !==
              JSON.stringify(excluded)))
      )
        throw Error(t("scope.mismatch"));
      setSaved(response);
      setDraft(response.config);
      setQuery("");
      if (submit) {
        setNotice({ text: t("scope.saved") });
        window.dispatchEvent(new Event("purge-preset-saved"));
      }
    } catch (e) {
      if (id === ticket.current)
        setNotice({
          error: true,
          text:
            (submit ? t("scope.saveError") : t("scope.readError")) + e.message,
        });
    } finally {
      if (id === ticket.current) setBusy(false);
    }
  }

  useEffect(() => {
    function reload() {
      if (active && !pending.current) sync();
    }
    reload();
    window.addEventListener("purge-preset-saved", reload);
    return () => window.removeEventListener("purge-preset-saved", reload);
  }, [active]);

  function refresh() {
    if (!dirty || window.confirm(t("scope.confirmRefresh"))) sync();
  }
  function change(values) {
    setDraft({ ...draft, ...values });
    setNotice(null);
  }

  const roster = saved?.presets || [];
  const isInternalPreset = (row) =>
    /-child-|:child:/.test(String(row.id || ""));
  const idOf = (row) => row.id.toLowerCase();
  const primaryRows = roster.filter((row) => !isInternalPreset(row));
  const internalRows = roster.filter(isInternalPreset);
  const activePrimary = primaryRows.filter(
    (row) => !excluded.includes(idOf(row)) && !row.broken,
  ).length;
  const activeInternal = internalRows.filter(
    (row) => !excluded.includes(idOf(row)) && !row.broken,
  ).length;
  const available = new Set(roster.map(idOf));
  const missing = (!isAll ? excluded : [])
    .filter((id) => !available.has(id))
    .map((id) => ({ id, name: id, broken: t("scope.removed") }));
  const matches = [...roster, ...missing].filter((row) =>
    [row.name, row.id].some((v) =>
      v.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );

  return h(
    "section",
    { className: "pg-sec dshpp-presets", "aria-label": t("scope.agents") },
    h(
      "div",
      { className: "pg-sec-head" },
      h("h3", { className: "pg-sec-title" }, t("scope.title")),
      h(
        "div",
        { className: "pg-actions-row" },
        dirty &&
          h("span", { className: "dshpp-pill is-wait" }, t("scope.unsaved")),
        h(
          Btn,
          { tiny: true, disabled: busy, onClick: refresh },
          t("scope.refresh"),
        ),
        h(
          Btn,
          {
            kind: "primary",
            tiny: true,
            disabled: busy || !dirty,
            onClick: () => sync(true),
          },
          busy && saved ? t("scope.busy") : t("scope.save"),
        ),
      ),
    ),
    notice &&
      h(
        "div",
        {
          role: notice.error ? "alert" : "status",
          className: notice.error ? "pg-banner is-bad" : "dshpp-scope-ok",
        },
        notice.text,
      ),
    !saved &&
      busy &&
      h("p", { className: "pg-muted", role: "status" }, t("scope.loading")),
    saved &&
      h(
        "div",
        { className: "dshpp-scope-body", "aria-busy": busy },
        saved.config.enabled === false &&
          h("p", { className: "pg-banner" }, t("scope.disabled")),
        h(
          "div",
          { className: "pg-list" },
          h(
            "label",
            { className: "pg-row" },
            h(
              "div",
              { className: "pg-row-body" },
              h("div", { className: "pg-row-title" }, t("scope.all")),
              h("p", { className: "pg-row-desc" }, t("scope.allHint")),
            ),
            h(
              "div",
              { className: "pg-row-ctrl" },
              h("input", {
                type: "checkbox",
                className: "pg-switch",
                checked: isAll,
                disabled: busy,
                "aria-label": t("scope.all"),
                onChange: (e) => {
                  change({
                    presetMode: e.target.checked ? "all" : "exclude",
                  });
                  setQuery("");
                },
              }),
            ),
          ),
        ),
        h(
          "div",
          {
            className: "pg-disclosure" + (!isAll ? " is-open" : ""),
            "aria-hidden": isAll ? "true" : undefined,
          },
          h(
            "div",
            { className: "pg-disclosure-inner" },
            h(
              "div",
              { className: "dshpp-scope-expand" },
              h(
                "div",
                { className: "dshpp-scope-toolbar" },
                h("strong", null, t("scope.agents")),
                h(
                  "span",
                  { className: "dshpp-scope-muted" },
                  `${activePrimary} / ${primaryRows.length}`,
                  internalRows.length > 0 &&
                    " · " +
                      t("scope.internalCount", {
                        n: `${activeInternal} / ${internalRows.length}`,
                      }),
                ),
                h("input", {
                  type: "search",
                  value: query,
                  disabled: isAll,
                  placeholder: t("scope.search"),
                  "aria-label": t("scope.searchLabel"),
                  onChange: (e) => setQuery(e.target.value),
                }),
              ),
              h(
                "div",
                { className: "pg-list" },
                matches.map((row) => {
                  const id = idOf(row);
                  const enabled = !excluded.includes(id);
                  return h(
                    "label",
                    {
                      key: row.id,
                      className: "pg-row",
                    },
                    h(
                      "div",
                      { className: "pg-row-body" },
                      h(
                        "div",
                        { className: "pg-row-title" },
                        row.name,
                        row.name !== row.id && h("code", null, row.id),
                        row.isDefault &&
                          h(
                            "span",
                            { className: "dshpp-chip" },
                            t("scope.default"),
                          ),
                        isInternalPreset(row) &&
                          h(
                            "span",
                            { className: "dshpp-chip" },
                            t("scope.internal"),
                          ),
                      ),
                      row.broken &&
                        h("p", { className: "pg-row-desc" }, row.broken),
                    ),
                    h(
                      "div",
                      { className: "pg-row-ctrl" },
                      h("input", {
                        type: "checkbox",
                        className: "pg-switch",
                        checked: enabled,
                        disabled: isAll || busy || (!!row.broken && enabled),
                        "aria-label": row.name + " (" + row.id + ")",
                        value: row.id,
                        onChange: () =>
                          change({
                            excludePresets: enabled
                              ? [...excluded, id]
                              : excluded.filter((v) => v !== id),
                          }),
                      }),
                    ),
                  );
                }),
                !matches.length &&
                  h(
                    "p",
                    { className: "dshpp-empty" },
                    query ? t("scope.noMatch") : t("scope.empty"),
                  ),
              ),
            ),
          ),
        ),
      ),
  );
}

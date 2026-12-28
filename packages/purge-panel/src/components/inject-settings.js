import { h, useEffect, useRef, useState } from "../shared/react.js";
import { useT } from "../shared/locale.js";
import { apiJson } from "../api/client.js";
import { noticeNode, Btn } from "./primitives.js";

const LAYERS = ["main", "boost", "protocol"];

function parseList(text) {
  return String(text || "")
    .split(/[\n,，]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function listText(list) {
  return Array.isArray(list) ? list.join(", ") : "";
}

function applyConfig(cfg, setters) {
  const sessions = listText(cfg.excludeSessions);
  setters.setEnabled(cfg.enabled !== false);
  setters.setSessionsText(sessions);
  setters.setInvalidModels(cfg.includeModels === null);
  setters.setRoutes({
    includeModels: listText(cfg.includeModels),
    excludeProviders: listText(cfg.excludeProviders),
    excludeModels: listText(cfg.excludeModels),
  });
  setters.setLayered(!!cfg.layers);
  setters.setLayers(
    cfg.layers
      ? {
          main: cfg.layers.main !== false,
          boost: cfg.layers.boost !== false,
          protocol: cfg.layers.protocol !== false,
        }
      : { main: true, boost: true, protocol: true },
  );
  setters.lastSavedSessions.current = sessions;
}

export function InjectSettings() {
  const t = useT();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const [enabled, setEnabled] = useState(false);
  const [sessionsText, setSessionsText] = useState("");
  const [invalidModels, setInvalidModels] = useState(false);
  const [routes, setRoutes] = useState({});
  const [layers, setLayers] = useState({
    main: true,
    boost: true,
    protocol: true,
  });
  const [layered, setLayered] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const lastSavedSessions = useRef("");
  const revision = useRef();

  const setters = {
    setEnabled,
    setSessionsText,
    setRoutes,
    setInvalidModels,
    setLayers,
    setLayered,
    lastSavedSessions,
  };

  useEffect(() => {
    let active = true;
    setNotice({ kind: "idle", text: "" });
    apiJson("/dsh-purge/inject-config")
      .then((d) => {
        if (!active) return;
        applyConfig(verifiedConfig(d), setters);
        setReady(true);
      })
      .catch((e) => {
        if (!active) return;
        setNotice({
          kind: "error",
          text: t("inject.readError", { error: e.message || String(e) }),
        });
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  function verifiedConfig(result) {
    if (result?.ok !== true || typeof result.config?.enabled !== "boolean")
      throw new Error(result?.error || t("inject.invalid"));
    revision.current = result.config.revision;
    return result.config;
  }

  async function save(patch) {
    setBusy(true);
    setNotice({ kind: "idle", text: "" });
    try {
      const d = await apiJson("/dsh-purge/inject-config", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...patch, expectedRevision: revision.current }),
      });
      const confirmed = verifiedConfig(d);
      for (const field of [
        "includeModels",
        "excludeProviders",
        "excludeModels",
      ]) {
        if (
          patch[field] &&
          (!Array.isArray(confirmed[field]) ||
            listText(confirmed[field]) !== listText([...new Set(patch[field])]))
        )
          throw new Error(t("inject.invalid"));
      }
      applyConfig(confirmed, setters);
      if (typeof patch.enabled === "boolean")
        window.dispatchEvent?.(new Event("purge-injection-saved"));
      setNotice({ kind: "ok", text: t("inject.saved") });
    } catch (e) {
      const msg = String(e && e.message ? e.message : e);
      const hint = /configEditor service unavailable/i.test(msg)
        ? " " + t("inject.noHost")
        : "";
      setReady(false);
      setNotice({ kind: "error", text: msg + hint });
    } finally {
      setBusy(false);
    }
  }

  if (!ready)
    return h(
      "section",
      { className: "dshpp-composer-settings" },
      h("h3", { className: "pg-sec-title" }, t("inject.title")),
      notice.kind === "error"
        ? h(
            "div",
            { className: "pg-banner-stack", role: "alert" },
            noticeNode(notice),
            h(
              "div",
              null,
              h(
                Btn,
                {
                  tiny: true,
                  onClick: () => {
                    setNotice({ kind: "idle", text: "" });
                    setAttempt((n) => n + 1);
                  },
                },
                t("inject.retry"),
              ),
            ),
          )
        : h(
            "p",
            { className: "pg-muted", role: "status" },
            t("inject.loading"),
          ),
    );

  const disabled = busy;

  return h(
    "section",
    { className: "pg-sec dshpp-composer-settings" },
    h(
      "div",
      { className: "pg-sec-head" },
      h("h3", { className: "pg-sec-title" }, t("inject.title")),
      notice.text ? noticeNode(notice) : null,
    ),
    h(
      "div",
      { className: "pg-list" },
      h(
        "label",
        { className: "dshpp-setting-row" },
        t("inject.enabled"),
        h("input", {
          type: "checkbox",
          role: "switch",
          checked: enabled,
          disabled,
          onChange: (e) => save({ enabled: e.target.checked }),
        }),
      ),
      ...LAYERS.map((layer) =>
        h(
          "label",
          { className: "dshpp-setting-row", key: layer },
          t("inject.layer." + layer),
          h("input", {
            type: "checkbox",
            role: "switch",
            checked: layers[layer],
            disabled,
            onChange: (e) => save({ layers: { [layer]: e.target.checked } }),
          }),
        ),
      ),
    ),
    !enabled ? h("p", { className: "pg-muted" }, t("inject.off")) : null,
    h(
      "div",
      { className: "pg-sec" },
      h(
        "div",
        { className: "pg-sec-title-group" },
        h("h4", { className: "pg-sec-title" }, t("inject.routes")),
        h("p", { className: "pg-muted" }, t("inject.routesHint")),
      ),
      invalidModels &&
        h(
          "div",
          { className: "pg-banner is-bad pg-actions-row", role: "alert" },
          h("span", null, t("inject.badModels")),
          h(
            Btn,
            {
              tiny: true,
              disabled,
              onClick: () => save({ includeModels: [] }),
            },
            t("inject.clearModels"),
          ),
        ),
      h(
        "div",
        { className: "pg-grid-2" },
        h(
          "label",
          { className: "pg-field-group" },
          t("inject.sessions"),
          h("textarea", {
            rows: 2,
            value: sessionsText,
            disabled,
            placeholder: t("inject.sessionsPlaceholder"),
            onChange: (e) => setSessionsText(e.target.value),
            onBlur: () => {
              const next = parseList(sessionsText);
              if (listText(next) !== lastSavedSessions.current)
                save({ excludeSessions: next });
            },
          }),
        ),
        ...Object.entries(routes).map(([field, value]) =>
          h(
            "label",
            { key: field, className: "pg-field-group" },
            t("inject." + field),
            h("textarea", {
              key: JSON.stringify([field, value]),
              rows: 2,
              disabled,
              defaultValue: value,
              placeholder: field === "includeModels" ? "deepseek-v4*" : "",
              onBlur: (event) => {
                const next = parseList(event.target.value);
                if (listText(next) !== value) save({ [field]: next });
              },
            }),
          ),
        ),
      ),
    ),
  );
}

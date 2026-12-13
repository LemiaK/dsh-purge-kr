import { h, useEffect, useRef, useState } from "../shared/react.js";
import { useT } from "../shared/locale.js";
import { apiJson } from "../api/client.js";
import { noticeNode } from "./primitives.js";

const LAYERS = ["main", "boost", "protocol"];

// 쉼표나 줄바꿈으로 나눈 텍스트 -> 문자열 배열
function parseList(text) {
  return String(text || "")
    .split(/[\n,，]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function listText(list) {
  return Array.isArray(list) ? list.join(", ") : "";
}

// 서버가 돌려준 config 를 폼 상태에 채운다
function applyConfig(cfg, setters) {
  const presets = listText(cfg.excludePresets);
  const sessions = listText(cfg.excludeSessions);
  setters.setEnabled(cfg.enabled !== false);
  setters.setPresetsText(presets);
  setters.setSessionsText(sessions);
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
  setters.lastSavedPresets.current = presets;
  setters.lastSavedSessions.current = sessions;
}

/**
 * 주입 계층 설정.
 *
 * 저장은 호스트 configEditor(공식 Loader 경로)로만 한다. 파일을 직접 쓰는 대체 경로는 두지 않는다.
 * 호스트가 이 서비스를 제공하지 않으면 조용히 실패하지 않고 분명히 알린다.
 */
export function InjectSettings() {
  const t = useT();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const [enabled, setEnabled] = useState(false);
  const [presetsText, setPresetsText] = useState("");
  const [sessionsText, setSessionsText] = useState("");
  const [layers, setLayers] = useState({
    main: true,
    boost: true,
    protocol: true,
  });
  const [layered, setLayered] = useState(false);
  const [attempt, setAttempt] = useState(0);
  // 마지막으로 저장에 성공한 목록 값을 기억해, 포커스만 옮겨도 Loader 조정이 돌지 않게 한다.
  const lastSavedPresets = useRef("");
  const lastSavedSessions = useRef("");

  const setters = {
    setEnabled,
    setPresetsText,
    setSessionsText,
    setLayers,
    setLayered,
    lastSavedPresets,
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
    return result.config;
  }

  async function save(patch) {
    setBusy(true);
    setNotice({ kind: "idle", text: "" });
    try {
      const d = await apiJson("/dsh-purge/inject-config", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(patch),
      });
      applyConfig(verifiedConfig(d), setters);
      setNotice({ kind: "ok", text: t("inject.saved") });
    } catch (e) {
      const msg = String(e && e.message ? e.message : e);
      // configEditor 를 쓸 수 없는 것은 호스트 기능 부재이지 사용자 조작 실수가 아니므로 따로 알린다.
      const hint = /configEditor service unavailable/i.test(msg)
        ? " " + t("inject.noHost")
        : "";
      // Re-read after an ambiguous save. Never retry the POST or guess the value.
      setReady(false);
      setNotice({ kind: "error", text: msg + hint });
    } finally {
      setBusy(false);
    }
  }

  // A disabled checked switch used to imply that injection was on even
  // when the host rejected the very first read. Only show confirmed values.
  if (!ready)
    return h(
      "section",
      { className: "dshpp-composer-settings" },
      h("h3", null, t("inject.title")),
      notice.kind === "error"
        ? h(
            "div",
            { role: "alert" },
            noticeNode(notice),
            h(
              "button",
              {
                type: "button",
                className: "dshpp-btn dshpp-btn-ghost",
                onClick: () => {
                  setNotice({ kind: "idle", text: "" });
                  setAttempt((n) => n + 1);
                },
              },
              t("inject.retry"),
            ),
          )
        : h("p", { role: "status" }, t("inject.loading")),
    );

  const disabled = busy;

  return h(
    "section",
    { className: "dshpp-composer-settings" },
    h("h3", null, t("inject.title")),
    h("p", { style: { opacity: 0.8, margin: "0 0 10px" } }, t("inject.desc")),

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

    notice.text ? noticeNode(notice) : null,
    !enabled ? h("p", { className: "dshpp-note" }, t("inject.off")) : null,
    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.layers")),
    h(
      "p",
      { style: { opacity: 0.75, margin: "0 0 8px", fontSize: "0.9em" } },
      layered ? t("inject.layersHint") : t("inject.layersUnset"),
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

    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.presets")),
    h(
      "p",
      { style: { opacity: 0.75, margin: "0 0 6px", fontSize: "0.9em" } },
      t("inject.presetsHint"),
    ),
    h("textarea", {
      className: "dshpp-textarea",
      rows: 2,
      value: presetsText,
      disabled,
      placeholder: "roleplay, minimal",
      onChange: (e) => setPresetsText(e.target.value),
      onBlur: () => {
        const next = parseList(presetsText);
        if (listText(next) !== lastSavedPresets.current)
          save({ excludePresets: next });
      },
    }),

    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.sessions")),
    h(
      "p",
      { style: { opacity: 0.75, margin: "0 0 6px", fontSize: "0.9em" } },
      t("inject.sessionsHint"),
    ),
    h("textarea", {
      className: "dshpp-textarea",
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
  );
}

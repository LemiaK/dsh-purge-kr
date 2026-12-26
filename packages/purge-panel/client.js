// Generated from src/ by npm run build. Do not edit.
// Derived UI: YuJunZhiXue/dsh-purge (MIT), see LICENSE.
(()=>{const __PURGE_MODULE_URL__ = typeof document !== 'undefined' ? document.currentScript?.src : undefined;
window.__ModuleLoader__.load({id:"dsh-purge-panel",factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/entry.js
var entry_exports = {};
__export(entry_exports, {
  PanelOverlays: () => PanelOverlays,
  PurgeIcon: () => PurgeIcon,
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(entry_exports);

// src/shared/runtime-error.js
function runtimeRepairDetails(report) {
  if (!report || report.ok !== false || report.notApplicable === true)
    return [];
  const text = (value) => typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").slice(0, 1200) : "";
  const details = [];
  const add = (label, value) => {
    const safe = text(value);
    if (safe) details.push(`${label}: ${safe}`);
  };
  add("runtime", report.reason);
  add("runtime error", report.error);
  add("runtime code", report.code);
  const link = report.symlink;
  if (link?.ok === false) {
    add("runtime link", link.reason);
    add("link error", link.error);
    add("link code", link.code);
    add("backup", link.backup);
    add("retained candidate", link.failedLink);
    if (link.rollback?.ok === false) {
      details.push("rollback: failed");
      add("rollback error", link.rollback.error);
    } else if (link.rollback?.ok === true) {
      details.push(
        link.rollback.restored === "cli" ? "rollback: original CLI restored" : "rollback: original link restored"
      );
    }
  }
  for (const shim of (Array.isArray(report.shims) ? report.shims : []).slice(
    0,
    8
  )) {
    if (!["read_error", "write_error"].includes(shim?.status)) continue;
    add("launcher", shim.path);
    add("launcher status", shim.status);
    add("launcher error", shim.error);
  }
  return details;
}

// src/api/client.js
function clientGuessSurface() {
  try {
    if (typeof navigator !== "undefined" && /electron/i.test(navigator.userAgent || ""))
      return "desktop";
    if (typeof location !== "undefined") {
      const port = String(location.port || "");
      if (port === "43120") return "desktop";
      const host = String(location.hostname || "");
      if (host && host !== "127.0.0.1" && host !== "localhost" && /dsh desktop/i.test(String(location.href || "")))
        return "desktop";
    }
  } catch {
  }
  return "";
}
function hostSurfaceOf(s) {
  return s && s.surface || clientGuessSurface() || "web";
}
function hostText(t, key, surface) {
  if (surface) {
    const specific = key + "." + surface;
    const hit = t(specific);
    if (hit && hit !== specific) return hit;
  }
  return t(key);
}
function apiUrl(p, context = {}) {
  try {
    const loc = context.href || window.location.href || window.location.origin + "/";
    const page = new URL(loc);
    const module2 = new URL(
      context.moduleUrl || typeof __PURGE_MODULE_URL__ !== "undefined" && __PURGE_MODULE_URL__ || page.href,
      page
    );
    let base;
    const marker = module2.pathname.indexOf("/plugins/");
    if (module2.origin === page.origin && marker >= 0) {
      base = new URL(module2.pathname.slice(0, marker + 1), page);
    } else {
      const declared = context.baseURI || typeof document !== "undefined" && document.baseURI;
      const candidate = declared && new URL(declared, page);
      base = candidate && candidate.origin === page.origin ? candidate : page;
      base = new URL(base.href);
      if (!base.pathname.endsWith("/")) base.pathname += "/";
    }
    base.search = "";
    base.hash = "";
    if (typeof p !== "string" || !p.startsWith("/") || p.startsWith("//"))
      return p;
    return new URL(p.slice(1), base).toString();
  } catch {
    return p;
  }
}
function apiTimeoutMs(p, init) {
  const path2 = String(p || "");
  const method = String(init && init.method || "GET").toUpperCase();
  if (path2.indexOf("/dsh-purge/community") !== -1)
    return method === "POST" ? 6e5 : 2e4;
  if (path2.indexOf("/dsh-purge/update") !== -1)
    return method === "POST" ? 18e4 : 45e3;
  if (path2.includes("/dsh-purge/liangshen") && method === "POST") return 21e4;
  if (path2.indexOf("/dsh-purge/uninstall") !== -1) return 9e4;
  if (path2.indexOf("/dsh-purge/skill") !== -1)
    return method === "POST" ? 12e4 : 2e4;
  if (path2.includes("/dsh-purge/presets") && method === "POST") return 12e4;
  if (path2.indexOf("/dsh-purge/status") !== -1) return 6e4;
  if (path2.indexOf("/dsh-purge/apply") !== -1) return 24e4;
  if (path2.indexOf("/dsh-purge/revert") !== -1 || path2.indexOf("/dsh-purge/pause") !== -1)
    return 12e4;
  if (path2.indexOf("/dsh-purge/restart") !== -1) return 6e4;
  return 2e4;
}
function isAbortError(e) {
  const msg = String(e && e.message || e || "");
  return e && e.name === "AbortError" || /aborted|abort/i.test(msg);
}
function apiError(message, status) {
  return Object.assign(new Error(message), { status });
}
var pendingStatus = null;
function apiJson(p, init) {
  const method = String(init?.method || "GET").toUpperCase();
  if (method !== "GET") pendingStatus = null;
  if (p !== "/dsh-purge/status" || init) return requestJson(p, init);
  const url = apiUrl(p);
  if (pendingStatus?.url === url) return pendingStatus.request;
  const request = requestJson(p, init);
  pendingStatus = { url, request };
  const clear = () => {
    if (pendingStatus?.request === request) pendingStatus = null;
  };
  request.then(clear, clear);
  return request;
}
function unavailableStatus(error) {
  return {
    ok: false,
    error: String(error?.message || error || "bad response")
  };
}
async function requestJson(p, init, timeout = apiTimeoutMs(p, init)) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const r = await fetch(
      apiUrl(p),
      Object.assign(
        { cache: "no-store", credentials: "same-origin", signal: ctrl.signal },
        init || {}
      )
    );
    const text = await r.text();
    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      throw apiError(r.status + " non-json: " + text.slice(0, 120), r.status);
    }
    if (!r.ok) {
      const runtimeDetails = runtimeRepairDetails(data?.cli_repair);
      const message = data && (data.error || data.message) || r.status + " " + r.statusText;
      throw Object.assign(
        apiError([message, ...runtimeDetails].join("\n"), r.status),
        {
          runtimeDetails,
          explicitFailure: data?.ok === false,
          needPrompt: responseNeedsPrompt(data),
          hostBusy: data?.code === "host_busy"
        }
      );
    }
    return data;
  } catch (e) {
    if (!e?.status && (ctrl.signal.aborted || isAbortError(e)))
      throw Object.assign(new Error("timeout"), { disconnected: true });
    const msg = String(e && e.message || e || "");
    if (!e?.status && /failed to fetch|networkerror|load failed/i.test(msg)) {
      throw Object.assign(
        new Error(
          "\uC778\uD130\uD398\uC774\uC2A4\uC5D0 \uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. DSH\uAC00 \uC2E4\uD589 \uC911\uC778\uC9C0 \uD655\uC778\uD55C \uB4A4 Ctrl+F5\uB85C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694"
        ),
        { disconnected: true }
      );
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
async function hostAction(action, body, state, current, checking) {
  const path2 = "/dsh-purge/" + action;
  const headers = { "content-type": "application/json" };
  const instance = state?.draft_namespace;
  let id;
  if (state?.action_receipts && instance && globalThis.crypto?.getRandomValues) {
    id = Array.from(
      crypto.getRandomValues(new Uint8Array(16)),
      (b) => b.toString(16).padStart(2, "0")
    ).join("");
    headers["x-purge-action-id"] = id;
    headers["x-purge-instance"] = instance;
  }
  try {
    return await apiJson(path2, {
      method: "POST",
      headers,
      body: JSON.stringify(body)
    });
  } catch (error) {
    if (error.explicitFailure || !error.disconnected && ![408, 502, 504].includes(error.status))
      throw error;
    if (id && current()) {
      checking();
      const deadline = Date.now() + 15e3;
      for (const wait of [0, 600, 1200, 2400, 3600]) {
        if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
        if (!current() || Date.now() >= deadline) break;
        const result = await requestJson(
          "/dsh-purge/lifecycle",
          { headers },
          Math.min(3e3, deadline - Date.now())
        ).catch(() => null);
        if (!current()) break;
        if (!result) continue;
        const receipt = result.receipt;
        if (result.ok !== true || result.draft_namespace !== instance || receipt?.id !== id || receipt.path !== path2)
          break;
        if (receipt.state === "done")
          return {
            ok: true,
            complete: true,
            resumed: receipt.resumed,
            manualQuit: receipt.manualQuit,
            fullApp: receipt.fullApp,
            needs_full_quit: receipt.needs_full_quit
          };
        if (receipt.state === "failed")
          throw Object.assign(error, { confirmedFailure: true });
        if (receipt.state !== "running") break;
      }
    }
    throw Object.assign(error, { unconfirmed: true });
  }
}
function promptBoxEmpty(text) {
  return !String(text || "").trim();
}
function responseNeedsPrompt(d) {
  return Boolean(d && (d.needPrompt || d.injectSource === "none"));
}
function warnNeedPrompt(d, tr) {
  if (!responseNeedsPrompt(d)) return false;
  window.alert(tr("need.prompt"));
  return true;
}
async function bothInjectEmpty(overrideText, defaultText) {
  if (!promptBoxEmpty(overrideText)) return false;
  if (!promptBoxEmpty(defaultText)) return false;
  return true;
}
function rulesApi(op, extra) {
  return apiJson("/dsh-purge/rules", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(Object.assign({ op }, extra || {}))
  });
}
function skillsRouteMissing(e) {
  return e?.status === 404 || e?.status === 405;
}
function skillsApi(op, extra) {
  const init = {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(Object.assign({ op }, extra || {}))
  };
  return apiJson("/dsh-purge/skills", init).catch((e) => {
    if (!skillsRouteMissing(e)) throw e;
    return apiJson("/dsh-purge/skill", init);
  });
}

// src/shared/react.js
var import_react = __toESM(require("react"), 1);
var h = import_react.default.createElement;
var { useState, useEffect, useCallback, useRef, Component } = import_react.default;

// src/styles/base.css
var base_default = '.dshpp-root {\n  --dshpp-display:\n    "Songti SC", "Noto Serif SC", "Iowan Old Style", Palatino,\n    "Palatino Linotype", Georgia, serif;\n  --dshpp-sans:\n    "Yu Gothic UI", "Hiragino Sans GB", "Source Han Sans SC", system-ui,\n    sans-serif;\n  --dshpp-mono: "Cascadia Mono", "Sarasa Mono SC", ui-monospace, monospace;\n  --dshpp-ease: cubic-bezier(0.16, 1, 0.3, 1);\n  max-width: 920px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  padding: 16px;\n  border-radius: 12px;\n  background: var(--dshpp-bg);\n  color: var(--dshpp-ink);\n  font-family: var(--dshpp-sans);\n}\n.dshpp-root {\n  --dshpp-bg: transparent;\n  --dshpp-paper: color-mix(\n    in srgb,\n    var(--dsw-alias-bg-layer-1, #f6f4ef) 74%,\n    transparent\n  );\n  --dshpp-ink: var(--dsw-alias-label-primary, #1a1916);\n  --dshpp-mute: color-mix(\n    in srgb,\n    var(--dsw-alias-label-primary, #1a1916) 74%,\n    var(--dsw-alias-label-secondary, #5c564c)\n  );\n  --dshpp-line: color-mix(\n    in srgb,\n    var(--dsw-alias-border-l1, #c8c2b6) 78%,\n    transparent\n  );\n  --dshpp-fill: color-mix(\n    in srgb,\n    var(--dsw-alias-brand-primary, #6d8f78) 14%,\n    transparent\n  );\n  --dshpp-accent: var(--dsw-alias-brand-primary, #3f6b52);\n  --dshpp-accent-soft: color-mix(\n    in srgb,\n    var(--dsw-alias-brand-primary, #6d8f78) 18%,\n    transparent\n  );\n  --dshpp-ok: #1f7a45;\n  --dshpp-warn: #8a5a12;\n  --dshpp-bad: #9a3434;\n}\n.dshpp-root[data-theme="white"] {\n  color-scheme: light;\n}\n.dshpp-root[data-theme="dusk"] {\n  color-scheme: dark;\n  --dshpp-ok: #8fd0a8;\n  --dshpp-warn: #e4c48a;\n  --dshpp-bad: #f0b4b4;\n}\n.dshpp-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.dshpp-switch {\n  display: inline-flex;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 999px;\n  overflow: hidden;\n  background: var(--dshpp-paper);\n}\n.dshpp-switch button {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--dshpp-mute);\n  font: 12px/1 var(--dshpp-sans);\n  padding: 6px 14px;\n  cursor: pointer;\n}\n.dshpp-switch button.is-on {\n  background: var(--dshpp-accent-soft);\n  color: var(--dshpp-ink);\n}\n.dshpp-switch button:focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: -2px;\n}\n.dshpp-panel {\n  border: 1px solid var(--dshpp-line);\n  background: var(--dshpp-paper);\n  border-radius: 10px;\n  padding: 18px 18px 16px;\n}\n.dshpp-kicker {\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: var(--dshpp-mute);\n  margin: 0 0 4px;\n}\n.dshpp-title {\n  font-family: var(--dshpp-display);\n  font-size: 20px;\n  font-weight: 500;\n  letter-spacing: 0.02em;\n  line-height: 1.3;\n  margin: 0;\n  color: var(--dshpp-ink);\n}\n.dshpp-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n}\n.dshpp-sub {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin: 20px 0 10px;\n}\n.dshpp-sub h4 {\n  margin: 0;\n  font-family: var(--dshpp-display);\n  font-size: 15px;\n  font-weight: 500;\n}\n.dshpp-metrics {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin-bottom: 14px;\n}\n.dshpp-metric {\n  border: 1px solid var(--dshpp-line);\n  background: var(--dshpp-bg);\n  padding: 12px;\n  min-height: 68px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  border-radius: 8px;\n}\n.dshpp-metric b {\n  font-family: var(--dshpp-display);\n  font-size: 18px;\n  font-weight: 500;\n  line-height: 1.2;\n}\n.dshpp-metric span {\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n.dshpp-bar {\n  height: 3px;\n  border-radius: 99px;\n  background: var(--dshpp-line);\n  overflow: hidden;\n  margin: 8px 0 14px;\n}\n.dshpp-bar > i {\n  display: block;\n  height: 100%;\n  background: var(--dshpp-accent);\n  width: 0;\n  transition: width 0.4s var(--dshpp-ease);\n}\n.dshpp-group {\n  border: 1px solid var(--dshpp-line);\n  margin: 0 0 8px;\n  background: var(--dshpp-bg);\n  border-radius: 8px;\n  overflow: hidden;\n}\n.dshpp-group-h {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 9px 12px;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  font: inherit;\n  text-align: left;\n}\n.dshpp-group-h:hover {\n  background: var(--dshpp-fill);\n}\n.dshpp-group-h:focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: -2px;\n}\n.dshpp-group-h strong {\n  font-family: var(--dshpp-display);\n  font-size: 14px;\n  font-weight: 500;\n}\n.dshpp-group-h em {\n  font-style: normal;\n  font-size: 12px;\n  color: var(--dshpp-mute);\n  flex: 1;\n}\n.dshpp-count {\n  font-family: var(--dshpp-mono);\n  font-size: 12px;\n  color: var(--dshpp-mute);\n}\n.dshpp-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12.5px;\n}\n.dshpp-table th {\n  text-align: left;\n  font-weight: 500;\n  font-size: 11px;\n  letter-spacing: 0.06em;\n  color: var(--dshpp-mute);\n  padding: 7px 12px;\n  border-bottom: 1px solid var(--dshpp-line);\n}\n.dshpp-table td {\n  padding: 8px 12px;\n  border-bottom: 1px solid var(--dshpp-line);\n  vertical-align: middle;\n}\n.dshpp-table tr:last-child td {\n  border-bottom: 0;\n}\n.dshpp-table tr.is-on td {\n  background: var(--dshpp-accent-soft);\n}\n.dshpp-id {\n  font-family: var(--dshpp-mono);\n  opacity: 0.75;\n  width: 42px;\n}\n.dshpp-actions {\n  text-align: right;\n  white-space: nowrap;\n}\n.dshpp-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.dshpp-row + .dshpp-row {\n  margin-top: 10px;\n}\n.dshpp-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  padding: 2px 8px;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 99px;\n  line-height: 1.6;\n  background: var(--dshpp-bg);\n}\n.dshpp-pill::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.dshpp-pill.is-ok {\n  color: var(--dshpp-ok);\n  border-color: color-mix(in srgb, var(--dshpp-ok) 30%, var(--dshpp-line));\n}\n.dshpp-pill.is-wait {\n  color: var(--dshpp-warn);\n  border-color: color-mix(in srgb, var(--dshpp-warn) 30%, var(--dshpp-line));\n}\n.dshpp-pill.is-miss {\n  color: var(--dshpp-mute);\n}\n.dshpp-pill.is-bad {\n  color: var(--dshpp-bad);\n}\n.dshpp-btn {\n  appearance: none;\n  font-family: var(--dshpp-sans);\n  font-size: 13px;\n  font-weight: 500;\n  min-height: 34px;\n  padding: 0 14px;\n  border-radius: 8px;\n  border: 1px solid transparent;\n  cursor: pointer;\n  transition:\n    background 0.15s var(--dshpp-ease),\n    opacity 0.15s var(--dshpp-ease);\n}\n.dshpp-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.dshpp-btn:focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 2px;\n}\n.dshpp-btn-primary {\n  background: var(--dshpp-accent-soft);\n  color: var(--dshpp-ink);\n  border-color: color-mix(in srgb, var(--dshpp-accent) 35%, var(--dshpp-line));\n}\n.dshpp-btn-primary:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dshpp-accent) 22%, var(--dshpp-bg));\n}\n.dshpp-btn-ghost {\n  background: transparent;\n  color: var(--dshpp-ink);\n  border-color: var(--dshpp-line);\n}\n.dshpp-btn-danger {\n  background: transparent;\n  color: var(--dshpp-bad);\n  border-color: color-mix(in srgb, var(--dshpp-bad) 40%, var(--dshpp-line));\n}\n.dshpp-btn-solid-danger {\n  background: color-mix(in srgb, var(--dshpp-bad) 16%, var(--dshpp-bg));\n  color: var(--dshpp-bad);\n  border-color: color-mix(in srgb, var(--dshpp-bad) 30%, var(--dshpp-line));\n}\n.dshpp-btn-tiny {\n  min-height: 28px;\n  padding: 0 10px;\n  font-size: 12px;\n}\n.dshpp-field,\n.dshpp-area {\n  width: 100%;\n  box-sizing: border-box;\n  font: 13px/1.55 var(--dshpp-mono);\n  padding: 8px 10px;\n  background: var(--dshpp-bg);\n  color: var(--dshpp-ink);\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n}\n.dshpp-field {\n  width: auto;\n  min-width: 140px;\n}\n.dshpp-cr-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin: 8px 0 0;\n  font-size: 13px;\n}\n.dshpp-cr-row label {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--dshpp-ink);\n}\n.dshpp-cr-num {\n  width: 64px;\n  min-width: 64px;\n  height: 28px;\n  padding: 0 8px;\n}\n.dshpp-cr-text {\n  width: 120px;\n  min-width: 88px;\n  height: 28px;\n  padding: 0 8px;\n}\n.dshpp-ver {\n  width: 100%;\n  min-width: 0;\n  max-width: none;\n  height: 32px;\n  padding: 0 10px;\n  font-size: 12px;\n}\n.dshpp-rel {\n  margin: 0 0 14px;\n}\n.dshpp-now {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin: 0 0 4px;\n}\n.dshpp-now-label {\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--dshpp-mute);\n}\n.dshpp-now-ver {\n  font-family: var(--dshpp-display);\n  font-size: 20px;\n  font-weight: 500;\n  letter-spacing: 0.01em;\n}\n.dshpp-now-mark {\n  display: inline-flex;\n  align-items: center;\n  margin-left: 6px;\n  padding: 1px 7px;\n  border-radius: 99px;\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 1.5;\n  color: var(--dshpp-ok);\n  border: 1px solid color-mix(in srgb, var(--dshpp-ok) 38%, var(--dshpp-line));\n  background: color-mix(in srgb, var(--dshpp-ok) 14%, var(--dshpp-bg));\n}\n.dshpp-editions {\n  display: flex;\n  flex-direction: column;\n  margin: 10px 0 0;\n  border-top: 1px solid var(--dshpp-line);\n}\n.dshpp-edition {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--dshpp-line);\n}\n.dshpp-edition-name {\n  display: inline-flex;\n  align-items: center;\n  gap: 0;\n  font-family: var(--dshpp-display);\n  font-size: 15px;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.dshpp-edition.is-on .dshpp-edition-name {\n  color: var(--dshpp-ink);\n}\n.dshpp-edition:not(.is-on) .dshpp-edition-name {\n  color: var(--dshpp-mute);\n}\n.dshpp-edition .dshpp-btn {\n  min-width: 118px;\n}\n.dshpp-rel .dshpp-notice {\n  display: block;\n  margin-top: 8px;\n  min-height: 16px;\n}\n@media (max-width: 560px) {\n  .dshpp-edition {\n    grid-template-columns: 1fr auto;\n    grid-template-areas: "name btn" "sel sel";\n  }\n  .dshpp-edition-name {\n    grid-area: name;\n  }\n  .dshpp-edition .dshpp-ver {\n    grid-area: sel;\n  }\n  .dshpp-edition .dshpp-btn {\n    grid-area: btn;\n  }\n}\n.dshpp-area {\n  min-height: 220px;\n  resize: vertical;\n}\n.dshpp-field:focus,\n.dshpp-area:focus {\n  outline: none;\n  border-color: var(--dshpp-accent);\n  box-shadow: 0 0 0 3px var(--dshpp-accent-soft);\n}\n.dshpp-field:disabled,\n.dshpp-area:disabled {\n  opacity: 0.5;\n}\n.dshpp-ask {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: 10px;\n  padding: 10px 12px;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n  background: var(--dshpp-bg);\n  font-size: 13px;\n}\n.dshpp-modal-bg {\n  position: fixed;\n  inset: 0;\n  z-index: 80;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  background: color-mix(in srgb, var(--dshpp-ink) 28%, transparent);\n}\n.dshpp-modal {\n  width: min(420px, 100%);\n  background: var(--dshpp-paper);\n  color: var(--dshpp-ink);\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  padding: 20px 20px 16px;\n  box-shadow: 0 16px 40px color-mix(in srgb, var(--dshpp-ink) 18%, transparent);\n}\n.dshpp-modal h4 {\n  margin: 0 0 8px;\n  font-family: var(--dshpp-display);\n  font-size: 18px;\n  font-weight: 500;\n}\n.dshpp-modal p {\n  margin: 0 0 16px;\n  font-size: 13.5px;\n  line-height: 1.55;\n}\n.dshpp-modal-ops {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.dshpp-restart-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 12000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: rgba(0, 0, 0, 0.62);\n  font-family:\n    "Yu Gothic UI", "Hiragino Sans GB", "Source Han Sans SC",\n    "Microsoft YaHei UI", system-ui, sans-serif;\n}\n.dshpp-restart-card {\n  width: min(420px, 100%);\n  box-sizing: border-box;\n  padding: 22px 22px 18px;\n  border-radius: 14px;\n  background: var(--dsw-alias-bg-layer-1, #fffcf7);\n  color: var(--dsw-alias-label-primary, #16140f);\n  border: 1px solid var(--dsw-alias-border-l1, #c9c3b6);\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);\n}\n.dshpp-restart-card h4 {\n  margin: 0 0 10px;\n  font-family: inherit;\n  font-size: 20px;\n  font-weight: 650;\n  line-height: 1.35;\n  color: inherit;\n}\n.dshpp-restart-card p {\n  margin: 0 0 18px;\n  font-size: 16px;\n  font-weight: 500;\n  line-height: 1.65;\n  color: inherit;\n}\n.dshpp-restart-card .dshpp-modal-ops {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n}\n.dshpp-restart-card .dshpp-btn {\n  min-height: 38px;\n  padding: 0 16px;\n  font-size: 15px;\n  font-weight: 650;\n  color: var(--dsw-alias-label-primary, #16140f);\n  background: var(--dsw-alias-bg-layer-2, #fff);\n  border: 1px solid var(--dsw-alias-border-l1, #c9c3b6);\n}\n.dshpp-restart-card .dshpp-btn-primary,\n.dshpp-restart-card .dshpp-btn-primary:hover:not(:disabled) {\n  color: #fff;\n  background: #2f6b4f;\n  border-color: #2f6b4f;\n}\nbody[data-ds-dark-theme] .dshpp-restart-card,\n.dshpp-restart-mask[data-theme="dusk"] .dshpp-restart-card {\n  background: #1c1e24;\n  color: #f4f1ea;\n  border-color: #5a5e68;\n}\nbody[data-ds-dark-theme] .dshpp-restart-card .dshpp-btn,\n.dshpp-restart-mask[data-theme="dusk"] .dshpp-restart-card .dshpp-btn {\n  color: #f4f1ea;\n  background: #2a2d34;\n  border-color: #5a5e68;\n}\nbody[data-ds-dark-theme] .dshpp-restart-card .dshpp-btn-primary,\nbody[data-ds-dark-theme]\n  .dshpp-restart-card\n  .dshpp-btn-primary:hover:not(:disabled),\n.dshpp-restart-mask[data-theme="dusk"] .dshpp-restart-card .dshpp-btn-primary,\n.dshpp-restart-mask[data-theme="dusk"]\n  .dshpp-restart-card\n  .dshpp-btn-primary:hover:not(:disabled) {\n  color: #fff;\n  background: #3d8f68;\n  border-color: #3d8f68;\n}\n.dshpp-notice {\n  font-size: 12.5px;\n  line-height: 1.4;\n}\n.dshpp-notice.is-ok {\n  color: var(--dshpp-ok);\n}\n.dshpp-notice.is-bad {\n  color: var(--dshpp-bad);\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.dshpp-skel {\n  height: 12px;\n  border-radius: 6px;\n  background: linear-gradient(\n    90deg,\n    var(--dshpp-fill),\n    var(--dshpp-line),\n    var(--dshpp-fill)\n  );\n  background-size: 200% 100%;\n  animation: dshpp-pulse 1.2s ease-in-out infinite;\n}\n.dshpp-active {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding: 10px 12px;\n  margin-bottom: 12px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dshpp-bg);\n  border-radius: 8px;\n}\n.dshpp-active b {\n  font-family: var(--dshpp-display);\n  font-weight: 500;\n}\n.dshpp-empty {\n  padding: 28px 12px;\n  font-size: 13px;\n  color: var(--dshpp-mute);\n  text-align: center;\n}\n.dshpp-split {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.dshpp-rulelist {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n  background: var(--dshpp-bg);\n  overflow: hidden;\n}\n.dshpp-rulebody {\n  max-height: 240px;\n  overflow: auto;\n}\n.dshpp-ruleitem {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  padding: 10px 12px;\n  border: 0;\n  border-bottom: 1px solid var(--dshpp-line);\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.dshpp-ruleitem:hover {\n  background: var(--dshpp-fill);\n}\n.dshpp-ruleitem.is-edit {\n  background: var(--dshpp-accent-soft);\n}\n.dshpp-rule-main {\n  flex: 1;\n  min-width: 0;\n}\n.dshpp-rule-name {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-family: var(--dshpp-display);\n  font-size: 14px;\n  line-height: 1.35;\n}\n.dshpp-rule-meta {\n  display: block;\n  margin-top: 3px;\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n.dshpp-rule-ops {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.dshpp-create {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 10px 12px;\n  border-top: 1px solid var(--dshpp-line);\n  background: var(--dshpp-paper);\n}\n.dshpp-create-row {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n}\n.dshpp-create .dshpp-field {\n  flex: 1;\n  min-width: 0;\n  width: auto;\n}\n.dshpp-editor {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n  background: var(--dshpp-bg);\n  padding: 12px;\n  min-height: 320px;\n}\n.dshpp-editor .dshpp-area {\n  flex: 1;\n  min-height: 240px;\n}\n.dshpp-editor-empty {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--dshpp-mute);\n  font-size: 13px;\n  min-height: 160px;\n}\n.dshpp-block {\n  padding: 14px 0;\n  border-top: 1px solid var(--dshpp-line);\n}\n.dshpp-block-head {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0 0 8px;\n}\n.dshpp-block-head h4 {\n  margin: 0;\n  font-family: var(--dshpp-display);\n  font-size: 14px;\n  font-weight: 500;\n  flex: 1;\n  color: var(--dshpp-ink);\n}\n.dshpp-block-hint {\n  margin: 8px 0 0;\n  font-size: 12px;\n  line-height: 1.55;\n  color: var(--dshpp-mute);\n}\n.dshpp-policy-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.dshpp-policy-row > label {\n  font-size: 12px;\n  color: var(--dshpp-mute);\n  flex: 0 0 auto;\n}\n.dshpp-cwd-path {\n  margin: 0 0 8px;\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  color: var(--dshpp-mute);\n  word-break: break-all;\n  line-height: 1.5;\n}\n.dshpp-cwd-list {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n  background: var(--dshpp-bg);\n  overflow: hidden;\n}\n.dshpp-cwd-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--dshpp-line);\n  cursor: pointer;\n  margin: 0;\n}\n.dshpp-cwd-item:last-child {\n  border-bottom: 0;\n}\n.dshpp-cwd-item:hover {\n  background: var(--dshpp-fill);\n}\n.dshpp-cwd-item.is-on {\n  background: var(--dshpp-accent-soft);\n}\n.dshpp-cwd-item input {\n  margin: 3px 0 0;\n  flex: 0 0 auto;\n}\n.dshpp-cwd-main {\n  flex: 1;\n  min-width: 0;\n}\n.dshpp-cwd-name {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  font-family: var(--dshpp-display);\n  font-size: 13.5px;\n  line-height: 1.35;\n  color: var(--dshpp-ink);\n}\n.dshpp-cwd-badge {\n  font-family: var(--dshpp-mono);\n  font-size: 10px;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  padding: 1px 7px;\n  border-radius: 99px;\n  border: 1px solid var(--dshpp-line);\n  color: var(--dshpp-mute);\n  line-height: 1.6;\n}\n.dshpp-cwd-size {\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n.dshpp-cwd-sub {\n  margin-top: 3px;\n  font-family: var(--dshpp-mono);\n  font-size: 11px;\n  color: var(--dshpp-mute);\n  word-break: break-all;\n}\n.dshpp-cwd-prev {\n  margin-top: 4px;\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--dshpp-mute);\n  max-height: 34px;\n  overflow: hidden;\n}\n@keyframes dshpp-pulse {\n  0% {\n    background-position: 200% 0;\n  }\n  100% {\n    background-position: -200% 0;\n  }\n}\n@media (max-width: 640px) {\n  .dshpp-metrics {\n    grid-template-columns: 1fr;\n  }\n  .dshpp-ruleitem {\n    flex-wrap: wrap;\n  }\n  .dshpp-rule-ops {\n    width: 100%;\n    justify-content: flex-end;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .dshpp-btn,\n  .dshpp-bar > i {\n    transition: none;\n  }\n  .dshpp-skel {\n    animation: none;\n  }\n}\nbody:not([data-ds-dark-theme]) .dshpp-auth-modal {\n  background: color-mix(\n    in srgb,\n    var(--dsw-alias-bg-layer-1, #fffcf7) 92%,\n    transparent\n  );\n  color: var(--dsw-alias-label-primary, #1a1916);\n  border-color: color-mix(\n    in srgb,\n    var(--dsw-alias-border-l1, #c9c3b6) 80%,\n    transparent\n  );\n  backdrop-filter: blur(18px) saturate(1.3);\n  -webkit-backdrop-filter: blur(18px) saturate(1.3);\n}\nbody:not([data-ds-dark-theme]) .dshpp-auth-legal {\n  background: color-mix(\n    in srgb,\n    var(--dsw-alias-bg-layer-2, #f3f0e8) 90%,\n    transparent\n  );\n  color: var(--dsw-alias-label-primary, #1a1916);\n  border-color: color-mix(\n    in srgb,\n    var(--dsw-alias-border-l1, #c9c3b6) 80%,\n    transparent\n  );\n}\nbody:not([data-ds-dark-theme]) .dshpp-auth-warn {\n  background: color-mix(in srgb, #f5e6c8 88%, transparent);\n  color: #6b4a10;\n}\nbody:not([data-ds-dark-theme]) .dshpp-auth-ops button {\n  border-color: var(--dsw-alias-border-l1, #c9c3b6);\n  color: var(--dsw-alias-label-primary, #1a1916);\n  background: color-mix(\n    in srgb,\n    var(--dsw-alias-bg-layer-1, #fff) 88%,\n    transparent\n  );\n}\nbody:not([data-ds-dark-theme]) .dshpp-auth-ops button.primary {\n  background: var(--dsw-alias-brand-primary, #3f6b52);\n  border-color: var(--dsw-alias-brand-primary, #3f6b52);\n  color: #fff;\n}\n.dshpp-env-dialog {\n  position: fixed;\n  inset: 0;\n  width: min(480px, calc(100% - 32px));\n  max-height: calc(100% - 32px);\n  margin: auto;\n  border: 0;\n  padding: 0;\n  border-radius: 12px;\n  background: transparent;\n}\n.dshpp-env-dialog::backdrop {\n  background: rgba(0, 0, 0, 0.55);\n}\n.dshpp-env-dialog .dshpp-auth-modal {\n  box-sizing: border-box;\n  width: 100%;\n  overflow: auto;\n}\n.dshpp-auth-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 10100;\n  background: rgba(0, 0, 0, 0.62);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  pointer-events: auto;\n}\n.dshpp-auth-modal {\n  width: min(680px, 100%);\n  max-height: min(88vh, 820px);\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 16px;\n  border: 1px solid var(--dsw-alias-border-l1, #333);\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-1, #1a1a1a);\n  color: var(--dsw-alias-label-primary, #eee);\n}\n.dshpp-auth-modal h2 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.dshpp-auth-warn {\n  padding: 8px 10px;\n  border-radius: 8px;\n  background: #3a2e18;\n  color: #f0d48a;\n  font-size: 13px;\n}\n.dshpp-auth-legal {\n  overflow: auto;\n  height: 300px;\n  margin: 0;\n  padding: 10px 12px;\n  border: 1px solid var(--dsw-alias-border-l1, #333);\n  border-radius: 8px;\n  background: #121212;\n  font-size: 13px;\n  line-height: 1.55;\n}\n.dshpp-auth-legal h3 {\n  margin: 14px 0 4px;\n  font-size: 13px;\n}\n.dshpp-auth-legal h3:first-child {\n  margin-top: 0;\n}\n.dshpp-auth-legal p {\n  margin: 0 0 8px;\n}\n.dshpp-auth-checks {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  font-size: 13px;\n}\n.dshpp-auth-checks label {\n  display: flex;\n  gap: 8px;\n  align-items: flex-start;\n}\n.dshpp-auth-checks label.locked {\n  opacity: 0.45;\n}\n.dshpp-auth-ops {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.dshpp-auth-ops button {\n  appearance: none;\n  border: 1px solid var(--dsw-alias-border-l1, #444);\n  background: transparent;\n  color: inherit;\n  border-radius: 8px;\n  padding: 6px 12px;\n  cursor: pointer;\n  font: inherit;\n}\n.dshpp-auth-ops button.primary {\n  background: #2a4033;\n  border-color: #8fbf9a;\n}\n.dshpp-auth-ops button:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n.dshpp-icon-btn {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  padding: 0 10px;\n  border: 1px solid\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 45%, transparent);\n  border-radius: 8px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary, currentColor);\n  cursor: pointer;\n  font: 13px/1 inherit;\n  white-space: nowrap;\n  flex: 0 0 auto;\n}\n.dshpp-icon-btn:hover {\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\n  background: color-mix(\n    in srgb,\n    var(--dsw-alias-brand-primary, #6dbf8c) 12%,\n    transparent\n  );\n  color: var(--dsw-alias-label-primary, currentColor);\n}\n.dshpp-icon-btn.on {\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\n  color: var(--dsw-alias-brand-primary, #6dbf8c);\n  background: color-mix(\n    in srgb,\n    var(--dsw-alias-brand-primary, #6dbf8c) 16%,\n    transparent\n  );\n  box-shadow: 0 0 0 1px\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 28%, transparent);\n}\n.dshpp-hbtn {\n  appearance: none;\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 6px;\n  border: 1px solid\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 55%, transparent);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary, currentColor);\n  cursor: pointer;\n  font: 12px/1 inherit;\n  padding: 5px 10px;\n  border-radius: 8px;\n  white-space: nowrap;\n}\n.dshpp-hbtn:hover {\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\n  background: color-mix(\n    in srgb,\n    var(--dsw-alias-brand-primary, #6dbf8c) 12%,\n    transparent\n  );\n  color: var(--dsw-alias-label-primary, currentColor);\n}\n.dshpp-hbtn.on {\n  border-color: var(--dsw-alias-brand-primary, #6dbf8c);\n  color: var(--dsw-alias-brand-primary, #6dbf8c);\n  background: color-mix(\n    in srgb,\n    var(--dsw-alias-brand-primary, #6dbf8c) 18%,\n    transparent\n  );\n  box-shadow: 0 0 0 1px\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 32%, transparent);\n}\n.dshpp-live-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  flex: none;\n  background: var(--dsw-alias-brand-primary, #6dbf8c);\n  box-shadow: 0 0 0 3px\n    color-mix(in srgb, var(--dsw-alias-brand-primary, #6dbf8c) 28%, transparent);\n}\n/* \uC720\uB9AC \uD45C\uBA74\uC740 \uD638\uC2A4\uD2B8 \uC0C9\uC744 \uB530\uB77C\uAC04\uB2E4. \uAE00\uC790 \uAD75\uAE30\uC640 \uBC30\uACBD \uBD88\uD22C\uBA85\uB3C4\uB97C \uBD84\uB9AC\uD55C\uB2E4: \uAECD\uB370\uAE30\uB294 \uBE44\uCE58\uACE0, \uAE00\uC790\uB294 \uB354 \uBD88\uD22C\uBA85\uD55C \uCE35 \uC704\uC5D0 \uB193\uC778\uB2E4. */\n\n/* Keep the historical IDs addressable by sessions. Collapse a healthy alias\n   in Settings only while a usable canonical child is in the same roster. */\nul:has(\n    > li[data-agent-preset-id^="unrestricted-child-"]\n      > button[aria-disabled="false"]\n      [title$=" \xB7 \uD558\uC704 \uC5D0\uC774\uC804\uD2B8"]\n  )\n  > li[data-agent-preset-id^="unrestricted-child-"]:has(\n    > button[aria-disabled="false"][aria-pressed="false"]\n      [title*=" \xB7 \uD558\uC704 \uC5D0\uC774\uC804\uD2B8\uFF08\uC774\uC804 \uBC84\uC804 \uD638\uD658 \xB7 "][title$="\uFF09"]\n  ) {\n  display: none;\n}\n\nbutton[data-purge-collapsed-alias] {\n  display: none !important;\n}\n';

// src/styles/compaction-guard.css
var compaction_guard_default = "/* Compaction guard notice (global shell overlay) and status-page section. */\n.dshpp-cg-notice {\n  position: fixed;\n  top: 12px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 2147482900;\n  width: min(680px, calc(100vw - 24px));\n  box-sizing: border-box;\n  color: var(--dsw-alias-label-primary, #171717);\n  font-family: inherit;\n  font-size: 13px;\n  line-height: 1.55;\n  text-align: left;\n}\n.dshpp-cg-notice .dshpp-cg-card {\n  max-height: 82vh;\n  overflow: auto;\n  padding: 14px 16px;\n  border: 1px solid\n    color-mix(in srgb, var(--dshpp-warn, #8a5a12) 45%, var(--dshpp-line, #ddd));\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-1, #fff);\n  box-shadow: 0 12px 40px rgb(0 0 0 / 22%);\n}\n.dshpp-cg-section {\n  margin-top: 12px;\n}\n.dshpp-cg-section > details {\n  margin-top: 10px;\n}\n.dshpp-cg-diagnostics,\n.dshpp-cg-row {\n  padding: 10px 0;\n}\n.dshpp-cg-row {\n  border-top: 1px solid var(--dshpp-line);\n  margin-top: 8px;\n}\n.dshpp-cg-error {\n  color: var(--dshpp-warn);\n}\n.dshpp-cg-note {\n  color: var(--dshpp-mute);\n  margin: 6px 0;\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n";

// src/styles/native.css
var native_default = '.dshpp-native.dshpp-root {\n  --dshpp-display: inherit;\n  --dshpp-sans: inherit;\n  --dshpp-paper: var(--dsw-alias-bg-base, transparent);\n  --dshpp-bg: transparent;\n  --dshpp-line: var(--dsw-alias-border-l1, #ddd);\n  --dshpp-ink: var(--dsw-alias-label-primary, #171717);\n  --dshpp-mute: var(--dsw-alias-label-secondary, #777);\n  --dshpp-accent: var(--dsw-alias-brand-primary, #4775ed);\n  --dshpp-fill: var(--dsw-alias-interactive-bg-hover, #f3f3f3);\n  container: purge-settings / inline-size;\n  font: inherit;\n  font-size: var(--dsh-content-font-size, 14px);\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n  max-width: none;\n  padding: 0;\n  gap: 0;\n  border-radius: 0;\n  overflow: hidden;\n  box-sizing: border-box;\n}\n.dshpp-native * {\n  box-sizing: border-box;\n}\n.dshpp-native [hidden] {\n  display: none !important;\n}\n.dshpp-native-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 20px 20px 12px;\n  gap: 12px;\n  flex: none;\n}\n.dshpp-native-head h2 {\n  font: inherit;\n  font-size: 1.3em;\n  font-weight: 600;\n  margin: 0;\n}\n.dshpp-native-head p {\n  margin: 4px 0 0;\n  font-size: 0.85em;\n  color: var(--dshpp-mute);\n}\n.dshpp-native-badge {\n  font-size: 0.8em;\n  color: var(--dshpp-mute);\n}\n.dshpp-native-nav {\n  display: flex;\n  gap: 4px;\n  padding: 0 16px;\n  border-bottom: 1px solid var(--dshpp-line);\n  flex: none;\n  overflow-x: auto;\n}\n.dshpp-native-nav button {\n  font: inherit;\n  font-size: 0.92em;\n  border: 0;\n  border-bottom: 2px solid transparent;\n  background: none;\n  color: var(--dshpp-mute);\n  padding: 10px 8px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.dshpp-native-nav button[aria-pressed="true"] {\n  color: var(--dshpp-ink);\n  border-bottom-color: var(--dshpp-accent);\n}\n.dshpp-native-content {\n  min-height: 0;\n  flex: 1;\n  overflow: auto;\n  padding: 16px 20px;\n  scrollbar-gutter: stable;\n  overscroll-behavior: contain;\n}\n.dshpp-native .dshpp-panel {\n  border: 0;\n  border-radius: 0;\n  padding: 0;\n  background: transparent;\n  min-width: 0;\n}\n.dshpp-native\n  :is(\n    h3,\n    h4,\n    .dshpp-title,\n    .dshpp-group-h strong,\n    .dshpp-metric b,\n    .dshpp-now-ver,\n    .dshpp-edition-name\n  ) {\n  font-family: inherit;\n  font-size: 1em;\n  letter-spacing: normal;\n  font-weight: 550;\n}\n.dshpp-native .dshpp-metric b {\n  font-size: 1.12em;\n}\n.dshpp-native .dshpp-head {\n  margin-bottom: 12px;\n}\n.dshpp-native .dshpp-sub {\n  margin-top: 0;\n  flex-wrap: wrap;\n}\n.dshpp-native :is(button, input, select, textarea) {\n  font-family: inherit;\n  box-shadow: none;\n  background-image: none;\n  max-width: 100%;\n}\n.dshpp-native .dshpp-btn {\n  font-size: 0.9em;\n  min-height: 32px;\n  border-radius: 7px;\n  padding: 6px 10px;\n  transform: none;\n  box-shadow: none;\n}\n.dshpp-native .dshpp-btn:hover:not(:disabled) {\n  background: var(--dshpp-fill);\n  box-shadow: none;\n  transform: none;\n}\n.dshpp-native .dshpp-btn-primary {\n  background: var(--dsw-alias-label-primary, #171717);\n  color: var(\n    --dsw-alias-label-primary-inverted,\n    var(--dsw-alias-bg-layer-1, #fff)\n  );\n  border-color: transparent;\n}\n.dshpp-native .dshpp-btn-primary:hover:not(:disabled) {\n  opacity: 0.85;\n  background: var(--dsw-alias-label-primary, #171717);\n}\n.dshpp-native :is(button, input, select, textarea):focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 2px;\n  box-shadow: none;\n}\n.dshpp-native .dshpp-area {\n  font-family: inherit;\n  font-size: 0.92em;\n  line-height: 1.6;\n  min-height: 260px;\n  width: 100%;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n}\n.dshpp-native .dshpp-field {\n  font-size: 0.92em;\n  background: transparent;\n  color: inherit;\n}\n.dshpp-native .dshpp-metrics {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.dshpp-native .dshpp-metric:nth-child(2) {\n  display: none;\n}\n.dshpp-native .dshpp-metric {\n  min-height: 60px;\n  padding: 12px;\n  background: var(--dshpp-fill);\n  border: 0;\n}\n.dshpp-native .dshpp-metric span {\n  font-size: 0.85em;\n}\n.dshpp-native .dshpp-editions {\n  margin: 10px 0;\n  border: 0;\n}\n.dshpp-native summary {\n  cursor: pointer;\n  color: var(--dshpp-mute);\n  padding: 8px 0;\n  font-size: 0.9em;\n}\n.dshpp-native .dshpp-edition {\n  grid-template-columns: 1fr auto;\n  gap: 8px;\n}\n.dshpp-native .dshpp-edition-name {\n  grid-column: 1/-1;\n}\n.dshpp-native .dshpp-edition .dshpp-btn {\n  min-width: 0;\n}\n.dshpp-native .dshpp-table {\n  table-layout: fixed;\n  font-size: 0.83em;\n}\n.dshpp-native .dshpp-table td {\n  word-break: break-word;\n  padding: 8px;\n}\n.dshpp-native .dshpp-table th {\n  padding: 8px;\n}\n.dshpp-native .dshpp-group-h {\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.dshpp-native .dshpp-group-h em {\n  font-size: 0.85em;\n}\n.dshpp-native .dshpp-row {\n  gap: 8px;\n}\n.dshpp-native .dshpp-hint {\n  font-size: 0.85em !important;\n  line-height: 1.6;\n  color: var(--dshpp-mute);\n}\n.dshpp-native .dshpp-more {\n  border-top: 1px solid var(--dshpp-line);\n  padding-top: 20px;\n  margin-top: 24px;\n}\n.dshpp-native .dshpp-more p {\n  font-size: 0.9em;\n  line-height: 1.6;\n  color: var(--dshpp-mute);\n}\n.dshpp-native .dshpp-attribution {\n  margin-top: 32px;\n  font-size: 0.78em !important;\n}\n\n/* \uB4DC\uB9B4 \uCF58\uC194: \uC61B \uBC84\uC804\uC740 \uB4DC\uB798\uADF8 \uAC00\uB2A5\uD55C \uD50C\uB85C\uD305 \uCC3D\uC5D0\uC11C \uB3CC\uC558\uC9C0\uB9CC, \uC9C0\uAE08\uC740 \uC624\uB978\uCABD \uC0AC\uC774\uB4DC\uBC14\uC5D0 \uB0B4\uC7A5\uB418\uBBC0\uB85C \uC2A4\uC2A4\uB85C \uB192\uC774\uB97C \uC7A1\uACE0 \uC2A4\uD06C\uB864\uC744 \uD5C8\uC6A9\uD574\uC57C \uD55C\uB2E4 */\n.dshpp-native-drill {\n  width: 100%;\n  min-width: 0;\n  min-height: 72vh;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding-bottom: 24px;\n  box-sizing: border-box;\n}\n.dshpp-native-drill > .rt-dock.rt-embedded {\n  flex: 1 1 auto;\n  min-height: 0;\n  min-width: 0;\n  width: 100%;\n  height: auto;\n  overflow: visible;\n}\n/* \uC624\uB978\uCABD \uC0AC\uC774\uB4DC\uBC14\uB294 \uC544\uC8FC \uC881\uB2E4: \uC548\uCABD\uC758 \uBAA8\uB4E0 flex \uD589\uC774 \uC904\uBC14\uAFC8\uB420 \uC218 \uC788\uC5B4\uC57C \uD558\uACE0, \uC785\uB825\uCC3D\uC774 \uD615\uC81C \uC694\uC18C\uB97C 1ch \uD3ED\uC73C\uB85C \uBC00\uC5B4\uB0B4\uBA74 \uC548 \uB41C\uB2E4 */\n.dshpp-native-drill .rt-dock,\n.dshpp-native-drill .rt-dock * {\n  box-sizing: border-box;\n  min-width: 0;\n  word-break: normal;\n  overflow-wrap: anywhere;\n}\n.dshpp-native-drill .rt-dock input,\n.dshpp-native-drill .rt-dock textarea,\n.dshpp-native-drill .rt-dock select {\n  width: 100%;\n  max-width: 100%;\n}\n\n/* "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110"\uACFC "\uC790\uB3D9 \uD655\uC778 / N\uC2DC\uAC04\uB9C8\uB2E4"\uB97C \uD55C \uC904\uC5D0 \uB098\uB780\uD788: \uB192\uC774, \uBAA8\uC11C\uB9AC \uBC18\uACBD, \uAE00\uC790 \uD06C\uAE30\uB97C select \uC5D0 \uB9DE\uCD98\uB2E4.\n   \uAC19\uC740 \uCEF4\uD3EC\uB10C\uD2B8\uAC00 \uD50C\uB7EC\uADF8\uC778 \uC124\uC815 \uD398\uC774\uC9C0(.dshpp-native)\uC640 \uC67C\uCABD Purge \uC804\uCCB4 \uD398\uC774\uC9C0(.dshpp-page)\uC5D0 \uB3D9\uC2DC\uC5D0 \uBD99\uACE0,\n   \uB450 \uACF3\uC758 \uB8E8\uD2B8 class \uAC00 \uB2EC\uB77C \uC120\uD0DD\uC790\uAC00 \uC591\uCABD\uC744 \uBAA8\uB450 \uB36E\uC5B4\uC57C \uD55C\uB2E4. */\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-open {\n  min-height: 32px;\n  padding: 4px 12px;\n  border-radius: 7px;\n  font-size: 0.9em;\n  white-space: nowrap;\n}\n/* \uC61B \uBC84\uC804\uC758 \uC81C\uBAA9 \uD589 \uC624\uB978\uCABD \uC815\uB82C \uB808\uC774\uC544\uC6C3\uC740 \uC678\uBD80 \uD638\uCD9C \uAC00\uB2A5\uC131\uC744 \uC704\uD574 \uB0A8\uACA8 \uB450\uC9C0\uB9CC, \uC8FC \uC9C4\uC785\uC810\uC740 \uC774\uBBF8 \uC124\uC815 \uD589\uC73C\uB85C \uC62E\uACBC\uB2E4. */\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-head h3 {\n  margin: 0;\n}\n/* \uC5C5\uB370\uC774\uD2B8 \uCC44\uB110 \uB300\uD654\uC0C1\uC790: \uD328\uB110\uC5D0\uB294 \uBBFF\uC744 \uB9CC\uD55C react-dom portal \uC774 \uC5C6\uC5B4 \uACE0\uC815 \uC704\uCE58 + \uC624\uBC84\uB808\uC774\uB85C \uC9C1\uC811 \uAD6C\uD604\uD55C\uB2E4 */\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 12050;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  background: rgba(0, 0, 0, 0.55);\n  pointer-events: auto;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-card {\n  width: min(440px, 100%);\n  max-height: min(88vh, 720px);\n  overflow: auto;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 18px;\n  border-radius: 12px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dsw-alias-bg-layer-1, #fffcf7);\n  color: var(--dshpp-ink);\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-title {\n  margin: 0 0 2px;\n  font-family: inherit;\n  font-size: 1em;\n  font-weight: 600;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-label {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 0.88em;\n  color: var(--dshpp-mute);\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-field {\n  width: 100%;\n  min-width: 0;\n  font-size: 0.92em;\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-check {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.88em;\n  color: var(--dshpp-mute);\n}\n:is(.dshpp-native, .dshpp-page) .dshpp-updch-ops {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 4px;\n}\n\n:is(.dshpp-native, .dshpp-page) .dshpp-composer-settings {\n  padding-block: 2px 8px;\n  margin-bottom: 12px;\n  border-bottom: 1px solid var(--dshpp-line);\n}\n.dshpp-composer-settings h3 {\n  margin: 0;\n  font: inherit;\n  font-weight: 600;\n}\n.dshpp-setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 44px;\n  cursor: pointer;\n}\n.dshpp-setting-row input[role="switch"] {\n  appearance: none;\n  flex: none;\n  box-sizing: border-box;\n  width: 32px;\n  height: 20px;\n  margin: 0 2px;\n  padding: 2px;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.23));\n  cursor: pointer;\n}\n.dshpp-setting-row input::before {\n  content: "";\n  display: block;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: var(--dsw-alias-label-secondary, #777);\n}\n.dshpp-setting-row input:checked {\n  background: var(--dshpp-accent);\n  border-color: var(--dshpp-accent);\n}\n.dshpp-setting-row input:checked::before {\n  transform: translateX(12px);\n  background: white;\n}\n.dshpp-setting-row input:focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 3px;\n}\n.dshpp-setting-row input:disabled {\n  opacity: 0.6;\n}\n@media (forced-colors: active) {\n  .dshpp-setting-row input[role="switch"] {\n    appearance: auto;\n  }\n  .dshpp-setting-row input::before {\n    content: none;\n  }\n}\n@container purge-settings (max-width: 520px) {\n  .dshpp-native-head {\n    padding: 14px 12px 8px;\n  }\n  .dshpp-native-nav {\n    padding-inline: 8px;\n    gap: 0;\n  }\n  .dshpp-native-nav button {\n    flex: 1 0 auto;\n    min-height: 44px;\n  }\n  .dshpp-native-content {\n    padding: 12px;\n    scrollbar-gutter: auto;\n  }\n}\n';

// src/styles/page.css
var page_default = '/* \uC804\uCCB4 \uD398\uC774\uC9C0(\uC67C\uCABD \uC0AC\uC774\uB4DC\uBC14 \uC9C4\uC785\uC810) \uC2A4\uD0C0\uC77C: DSH \uC790\uCCB4\uC758 \uD3F0\uD2B8, \uAC04\uACA9, \uD14C\uB9C8 \uBCC0\uC218\uB97C \uADF8\uB300\uB85C \uC4F0\uACE0 \uBCC4\uB3C4 \uD3F0\uD2B8\uB97C \uB4E4\uC774\uC9C0 \uC54A\uB294\uB2E4. */\n.dshpp-page {\n  --dshpp-line: var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22));\n  --dshpp-line-strong: var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.4));\n  --dshpp-fg: var(--dsw-alias-label-primary, currentColor);\n  --dshpp-mute: var(\n    --dsw-alias-label-secondary,\n    color-mix(in srgb, currentColor 62%, transparent)\n  );\n  --dshpp-bg: var(--dsw-alias-bg-layer-1, transparent);\n  --dshpp-bg-2: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.06));\n  --dshpp-accent: var(--dsw-alias-brand-primary, #4d6bfe);\n  --dshpp-ok: var(--dsw-alias-state-success-primary, #1f9d55);\n  --dshpp-warn: var(--dsw-alias-state-warn-primary, #b7791f);\n  --dshpp-bad: var(--dsw-alias-state-error-primary, #d14343);\n  box-sizing: border-box;\n  container: purge-page / inline-size;\n  width: 100%;\n  min-width: 0;\n  height: 100%;\n  min-height: 0;\n  overflow: auto;\n  padding: 20px clamp(12px, 3%, 32px) 32px;\n  color: var(--dshpp-fg);\n  font: inherit;\n  font-size: var(--dsh-content-font-size, 14px);\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n}\n.dshpp-page *,\n.dshpp-page *::before,\n.dshpp-page *::after {\n  box-sizing: border-box;\n}\n\n.dshpp-page-head {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.dshpp-page-glyph {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dshpp-bg-2);\n  color: var(--dshpp-accent);\n  flex: none;\n}\n.dshpp-page-title {\n  min-width: 0;\n}\n.dshpp-page-title h1 {\n  margin: 0;\n  font-size: 1.3em;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n.dshpp-page-title p {\n  margin: 2px 0 0;\n  font-size: 0.86em;\n  color: var(--dshpp-mute);\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.dshpp-page-ver {\n  padding: 1px 6px;\n  border-radius: 999px;\n  border: 1px solid var(--dshpp-line);\n  font-size: 0.92em;\n}\n\n/* \uC0C1\uB2E8 \uD55C \uC904 \uC0C1\uD0DC \uC694\uC57D: \uCE74\uB4DC \uB300\uC2E0 DSH \uC758 subtitle \uD589\uACFC \uB9DE\uCD98\uB2E4 */\n.dshpp-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 18px;\n  margin: 0;\n  padding: 0 0 12px;\n  border-bottom: 1px solid var(--dshpp-line);\n  font-size: 0.86em;\n  color: var(--dshpp-mute);\n}\n.dshpp-strip-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n.dshpp-strip-item b {\n  color: var(--dshpp-fg);\n  font-weight: 600;\n}\n.dshpp-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--dshpp-mute);\n  flex: none;\n}\n.dshpp-dot.is-ok {\n  background: var(--dshpp-ok);\n}\n.dshpp-dot.is-warn {\n  background: var(--dshpp-warn);\n}\n.dshpp-dot.is-bad {\n  background: var(--dshpp-bad);\n}\n\n/* \uD0ED: \uBC11\uC904\uD615\uC774\uB77C DSH \uC124\uC815 \uD398\uC774\uC9C0\uC758 tab \uACFC \uAC19\uC740 \uBAA8\uC591\uC774\uB2E4 */\n.dshpp-page-tabs {\n  display: flex;\n  gap: 2px;\n  margin: 10px 0 0;\n  border-bottom: 1px solid var(--dshpp-line);\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.dshpp-page-tabs::-webkit-scrollbar {\n  display: none;\n}\n.dshpp-page-tabs button {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--dshpp-mute);\n  font: inherit;\n  font-size: 1em;\n  padding: 10px 12px;\n  border-bottom: 2px solid transparent;\n  margin-bottom: -1px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.dshpp-page-tabs button:hover {\n  color: var(--dshpp-fg);\n}\n.dshpp-page-tabs button[aria-selected="true"] {\n  color: var(--dshpp-fg);\n  border-bottom-color: var(--dshpp-accent);\n  font-weight: 600;\n}\n\n.dshpp-page-body {\n  padding-top: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.dshpp-sec {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.dshpp-sec[hidden] {\n  display: none;\n}\n\n/* \uCE74\uB4DC: DSH \uC758 layer-1 \uD328\uB110 */\n.dshpp-page .dshpp-card,\n.dshpp-page section.dshpp-panel {\n  border: 1px solid var(--dshpp-line);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dshpp-bg);\n  padding: 16px 18px;\n  margin: 0;\n  min-width: 0;\n}\n.dshpp-page .dshpp-card > h3:first-child,\n.dshpp-page section.dshpp-panel > h3:first-child {\n  margin: 0 0 12px;\n  font-size: 1em;\n  font-weight: 600;\n}\n.dshpp-page .dshpp-panel {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n/* \uD544\uB4DC \uD589: \uC67C\uCABD \uC81C\uBAA9, \uC624\uB978\uCABD \uCEE8\uD2B8\uB864. \uC881\uC740 \uD654\uBA74\uC5D0\uC11C\uB294 \uC790\uB3D9\uC73C\uB85C \uC904\uBC14\uAFC8\uD55C\uB2E4 */\n.dshpp-page .dshpp-field {\n  display: grid;\n  grid-template-columns: minmax(120px, 190px) 1fr;\n  gap: 8px 14px;\n  align-items: center;\n}\n.dshpp-page .dshpp-field > .dshpp-field-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.92em;\n  color: var(--dshpp-fg);\n}\n.dshpp-page .dshpp-field > .dshpp-field-body {\n  min-width: 0;\n}\n@container purge-page (max-width: 640px) {\n  .dshpp-page .dshpp-field {\n    grid-template-columns: 1fr;\n  }\n}\n\n.dshpp-page .dshpp-muted,\n.dshpp-page .dshpp-hint {\n  color: var(--dshpp-mute) !important;\n  font-size: 0.86em !important;\n  line-height: 1.6;\n  margin: 0;\n}\n\n.dshpp-page .dshpp-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  align-items: center;\n  min-width: 0;\n}\n.dshpp-page input,\n.dshpp-page select,\n.dshpp-page textarea {\n  font: inherit;\n  color: var(--dshpp-fg);\n  background: var(--dshpp-bg-2);\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n  padding: 7px 10px;\n  max-width: 100%;\n}\n.dshpp-page input:focus-visible,\n.dshpp-page select:focus-visible,\n.dshpp-page textarea:focus-visible {\n  outline: 2px solid color-mix(in srgb, var(--dshpp-accent) 55%, transparent);\n  outline-offset: 1px;\n}\n.dshpp-page textarea {\n  width: 100%;\n  min-height: 320px;\n  resize: vertical;\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 0.86em;\n  line-height: 1.6;\n}\n\n.dshpp-page .dshpp-btn {\n  font: inherit;\n  font-size: 0.9em;\n  border-radius: 8px;\n  padding: 6px 12px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dshpp-bg-2);\n  color: var(--dshpp-fg);\n  cursor: pointer;\n  white-space: nowrap;\n}\n.dshpp-page .dshpp-btn:hover:not(:disabled) {\n  border-color: var(--dshpp-line-strong);\n}\n.dshpp-page .dshpp-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n/* \uC8FC \uBC84\uD2BC: brand-primary \uB97C \uBC30\uACBD\uC73C\uB85C \uC4F0\uC9C0 \uC54A\uB294\uB2E4. \uB2E4\uD06C \uBAA8\uB4DC\uC5D0\uC11C \uADF8 \uD1A0\uD070\uC740 \uAC15\uC870 \uAE00\uC790\uC0C9\uC774\uB77C\n   \uADF8\uB300\uB85C \uBC30\uACBD\uC73C\uB85C \uAE54\uBA74 "\uD770 \uBC14\uD0D5\uC5D0 \uD770 \uAE00\uC790" \uC0AC\uAC01\uD615\uC774 \uB41C\uB2E4. \uC5EC\uAE30\uC11C\uB294 \uACE0\uC815\uB41C \uC2E4\uC0C9 \uB179\uC0C9 + \uD770 \uAE00\uC790\uB97C \uC4F4\uB2E4. */\n.dshpp-page {\n  --dshpp-solid: #2f6b4f;\n  --dshpp-solid-hover: #3a8260;\n  --dshpp-solid-danger: #a63b3b;\n  --dshpp-solid-danger-hover: #bd4747;\n}\n.dshpp-page .dshpp-btn-primary {\n  background: var(--dshpp-solid);\n  border-color: var(--dshpp-solid);\n  color: #fff;\n  font-weight: 600;\n}\n.dshpp-page .dshpp-btn-primary:hover:not(:disabled) {\n  background: var(--dshpp-solid-hover);\n  border-color: var(--dshpp-solid-hover);\n}\n.dshpp-page .dshpp-btn-solid-danger {\n  background: var(--dshpp-solid-danger);\n  border-color: var(--dshpp-solid-danger);\n  color: #fff;\n}\n.dshpp-page .dshpp-btn-solid-danger:hover:not(:disabled) {\n  background: var(--dshpp-solid-danger-hover);\n  border-color: var(--dshpp-solid-danger-hover);\n}\n.dshpp-page .dshpp-btn-danger {\n  color: var(--dshpp-bad);\n  border-color: color-mix(in srgb, var(--dshpp-bad) 40%, transparent);\n}\n.dshpp-page .dshpp-btn-tiny {\n  padding: 3px 8px;\n  font-size: 0.82em;\n}\n\n.dshpp-page .dshpp-pill {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 8px;\n  border-radius: 999px;\n  font-size: 0.8em;\n  border: 1px solid var(--dshpp-line);\n  color: var(--dshpp-mute);\n}\n.dshpp-page .dshpp-pill.is-ok {\n  color: var(--dshpp-ok);\n  border-color: color-mix(in srgb, var(--dshpp-ok) 35%, transparent);\n}\n.dshpp-page .dshpp-pill.is-wait {\n  color: var(--dshpp-warn);\n  border-color: color-mix(in srgb, var(--dshpp-warn) 35%, transparent);\n}\n.dshpp-page .dshpp-pill.is-bad {\n  color: var(--dshpp-bad);\n  border-color: color-mix(in srgb, var(--dshpp-bad) 40%, transparent);\n}\n\n.dshpp-page .dshpp-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n.dshpp-page .dshpp-table th,\n.dshpp-page .dshpp-table td {\n  text-align: left;\n  padding: 7px 10px;\n  border-bottom: 1px solid var(--dshpp-line);\n  vertical-align: top;\n  overflow-wrap: anywhere;\n}\n.dshpp-page .dshpp-table th {\n  color: var(--dshpp-mute);\n  font-weight: 500;\n  font-size: 0.95em;\n}\n.dshpp-page .dshpp-group-h {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  padding: 8px 0;\n  cursor: pointer;\n}\n.dshpp-page .dshpp-count {\n  color: var(--dshpp-mute);\n  font-size: 0.85em;\n}\n\n/* \uB4DC\uB9B4 \uCF58\uC194\uC774 \uB0A8\uC740 \uB192\uC774\uB97C \uC804\uBD80 \uCC28\uC9C0\uD55C\uB2E4 */\n.dshpp-page-drill {\n  min-height: 60vh;\n}\n.dshpp-page-drill .rt-dock.rt-embedded {\n  width: 100%;\n  min-width: 0;\n}\n\n.dshpp-page-foot {\n  margin-top: 28px;\n  padding-top: 14px;\n  border-top: 1px solid var(--dshpp-line);\n  font-size: 0.8em;\n  color: var(--dshpp-mute);\n}\n\n/* \uC774\uB984 \uC124\uBA85: \uC81C\uBAA9 \uB4A4\uC758 \uC791\uC740 \uBB3C\uC74C\uD45C */\n.dshpp-help {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n}\n.dshpp-help-btn {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--dshpp-mute);\n  font: inherit;\n  font-size: 0.85em;\n  line-height: 1;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  border: 1px solid var(--dshpp-line);\n  cursor: help;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n}\n.dshpp-help-btn:hover,\n.dshpp-help-btn[aria-expanded="true"] {\n  color: var(--dshpp-fg);\n  border-color: var(--dshpp-line-strong);\n  background: var(--dshpp-bg-2);\n}\n.dshpp-tip {\n  position: absolute;\n  left: 0;\n  top: calc(100% + 6px);\n  z-index: 2147483000;\n  width: max-content;\n  max-width: min(340px, 70vw);\n  padding: 9px 11px;\n  border-radius: 8px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dsw-alias-bg-overlay, canvas);\n  color: var(--dshpp-fg);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);\n  font-size: 0.82em;\n  line-height: 1.6;\n  white-space: normal;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.dshpp-tip b {\n  font-weight: 600;\n}\n\n.dshpp-page .dshpp-warn {\n  margin: 10px 0 0;\n  padding: 8px 12px;\n  border-radius: 8px;\n  border: 1px solid color-mix(in srgb, var(--dshpp-warn) 45%, transparent);\n  color: var(--dshpp-warn);\n  background: color-mix(in srgb, var(--dshpp-warn) 10%, transparent);\n  font-size: 0.86em;\n}\n\n/* \uC561\uC158 \uBC14: \uAC00\uC7A5 \uC790\uC8FC \uC4F0\uB294 "\uC801\uC6A9"\uC744 \uCF58\uD150\uCE20 \uC601\uC5ED \uB9E8 \uC704\uC5D0 \uACE0\uC815\uD55C\uB2E4 */\n.dshpp-page .dshpp-actions {\n  position: sticky;\n  top: 0;\n  z-index: 5;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 0 12px;\n  margin: -4px 0 6px;\n  background: linear-gradient(\n    var(--dsw-alias-bg-base, canvas) 78%,\n    transparent\n  );\n  backdrop-filter: blur(2px);\n  border-bottom: 1px solid var(--dshpp-line);\n}\n.dshpp-page .dshpp-actions .dshpp-pill {\n  margin-left: auto;\n}\n\n/* \uC9C0\uD45C: \uC138 \uC5F4\uB85C \uCD18\uCD18\uD558\uAC8C */\n.dshpp-page .dshpp-metrics {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  gap: 10px;\n  margin: 4px 0 2px;\n}\n.dshpp-page .dshpp-metric {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 10px;\n  padding: 10px 12px;\n  background: var(--dshpp-bg-2);\n  min-width: 0;\n}\n.dshpp-page .dshpp-metric b {\n  display: block;\n  font-size: 1.05em;\n  font-weight: 600;\n  margin-bottom: 2px;\n  overflow-wrap: anywhere;\n}\n.dshpp-page .dshpp-metric span {\n  color: var(--dshpp-mute);\n  font-size: 0.82em;\n}\n\n/* \uC811\uC774\uC2DD \uBE14\uB85D: \uD328\uCE58 \uC0C1\uC138 / \uC720\uC9C0\uBCF4\uC218 / \uC790\uCCB4 \uC810\uAC80 */\n.dshpp-page .dshpp-fold,\n.dshpp-page .dshpp-fold-inline {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 10px;\n  background: var(--dshpp-bg);\n  padding: 0 12px;\n}\n.dshpp-page .dshpp-fold > summary,\n.dshpp-page .dshpp-fold-inline > summary {\n  cursor: pointer;\n  padding: 10px 0;\n  font-size: 0.92em;\n  color: var(--dshpp-fg);\n  list-style: none;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.dshpp-page .dshpp-fold > summary::-webkit-details-marker,\n.dshpp-page .dshpp-fold-inline > summary::-webkit-details-marker {\n  display: none;\n}\n.dshpp-page .dshpp-fold > summary::before,\n.dshpp-page .dshpp-fold-inline > summary::before {\n  content: "\u25B8";\n  color: var(--dshpp-mute);\n  font-size: 0.9em;\n  transition: transform 0.12s ease;\n}\n.dshpp-page .dshpp-fold[open] > summary::before,\n.dshpp-page .dshpp-fold-inline[open] > summary::before {\n  transform: rotate(90deg);\n}\n.dshpp-page .dshpp-fold > summary b,\n.dshpp-page .dshpp-fold-inline > summary b {\n  color: var(--dshpp-mute);\n  font-weight: 500;\n  margin-left: auto;\n}\n\n/* \uC0C1\uD0DC \uD589(\uC790\uCCB4 \uC810\uAC80 / \uAC15\uD654 \uC139\uC158) */\n.dshpp-page .dshpp-line {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding: 6px 0;\n}\n.dshpp-page .dshpp-line + .dshpp-line {\n  border-top: 1px solid var(--dshpp-line);\n}\n.dshpp-page .dshpp-line-main {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.92em;\n  min-width: 0;\n}\n.dshpp-page .dshpp-line-main b {\n  font-weight: 600;\n}\n.dshpp-page .dshpp-fold-inline {\n  border: 0;\n  padding: 0;\n  background: transparent;\n}\n.dshpp-page .dshpp-fold-inline > summary {\n  padding: 2px 0;\n  color: var(--dshpp-mute);\n  font-size: 0.86em;\n}\n.dshpp-page .dshpp-fold-inline[open] {\n  flex-basis: 100%;\n}\n\n/* \uACC4\uCE35\uBCC4 \uC790\uCCB4 \uC810\uAC80: 2\uC5F4/\uB2E4\uC5F4 \uADF8\uB9AC\uB4DC\uB85C \uBC14\uAFD4 \uB354 \uC774\uC0C1 \uD55C \uC904\uC5D0 \uD558\uB098\uC529 \uB450\uC9C0 \uC54A\uB294\uB2E4 */\n.dshpp-page .dshpp-checks {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 2px 14px;\n  padding: 6px 0 10px;\n}\n.dshpp-page .dshpp-check {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.84em;\n  min-width: 0;\n  padding: 2px 0;\n}\n.dshpp-page .dshpp-check.is-bad {\n  color: var(--dshpp-bad);\n}\n.dshpp-page .dshpp-check-name {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.dshpp-page .dshpp-check-val {\n  margin-left: auto;\n  color: var(--dshpp-mute);\n  font-variant-numeric: tabular-nums;\n}\n\n/* \uC0C1\uD0DC \uD398\uC774\uC9C0 hero: "\uC9C0\uAE08 \uC5B4\uB5A4 \uC0C1\uD0DC\uC774\uACE0 \uB2E4\uC74C\uC5D0 \uC5B4\uB514\uB97C \uB204\uB974\uB294\uC9C0"\uB97C \uD55C\uB208\uC5D0 \uBCF4\uC5EC\uC900\uB2E4 */\n.dshpp-page .dshpp-hero {\n  border: 1px solid var(--dshpp-line);\n  border-radius: var(--dsw-radius-md, 10px);\n  background: var(--dshpp-bg);\n  padding: 16px 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.dshpp-page .dshpp-hero-state {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.02em;\n  min-width: 0;\n}\n.dshpp-page .dshpp-hero-state b {\n  font-weight: 600;\n}\n.dshpp-page .dshpp-hero-sub {\n  margin-left: auto;\n  color: var(--dshpp-mute);\n  font-size: 0.82em;\n}\n.dshpp-page .dshpp-hero-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.dshpp-page .dshpp-btn-lead {\n  padding: 9px 20px;\n  font-size: 0.98em;\n  font-weight: 600;\n  border-radius: 10px;\n}\n.dshpp-page .dshpp-hero-hint {\n  margin: 0;\n  color: var(--dshpp-mute);\n  font-size: 0.84em;\n  line-height: 1.6;\n}\n.dshpp-check.is-warn {\n  color: var(--dshpp-warn);\n}\n\n.dshpp-page .dshpp-probe-msg {\n  margin: 6px 0 0;\n  padding: 8px 10px;\n  border-radius: 8px;\n  border: 1px dashed var(--dshpp-line);\n  background: var(--dshpp-bg-2);\n  font-size: 0.82em;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n@container purge-page (max-width: 520px) {\n  .dshpp-page-head {\n    gap: 8px;\n  }\n  .dshpp-page-tabs {\n    gap: 0;\n  }\n  .dshpp-page-tabs button {\n    flex: 1 0 auto;\n    padding-inline: 6px;\n    min-height: 44px;\n  }\n  .dshpp-page-body {\n    padding-top: 12px;\n  }\n  .dshpp-sec {\n    gap: 12px;\n  }\n  .dshpp-page :is(.dshpp-card, section.dshpp-panel, .dshpp-hero) {\n    padding: 12px;\n  }\n  .dshpp-strip {\n    column-gap: 12px;\n  }\n  .dshpp-page :is(.dshpp-row, .dshpp-sub, .dshpp-hero-state) {\n    flex-wrap: wrap;\n  }\n  .dshpp-page :is(input, select, textarea) {\n    max-width: 100%;\n    min-width: 0;\n  }\n  .dshpp-page .dshpp-table {\n    table-layout: fixed;\n    overflow-wrap: anywhere;\n  }\n}\n\n/* The detail route owns scrolling; the sidebar owns its own viewport. */\n.dshpp-detail-settings .dshpp-page {\n  height: auto;\n  overflow: visible;\n  padding-inline: 0;\n}\n\n/* \u2500\u2500 \uC0C1\uD0DC \uD398\uC774\uC9C0 \uC7AC\uBC30\uCE58(1.7.18): \uC0C1\uD0DC \uC694\uC57D / \uD56D\uBAA9 \uADF8\uB8F9 \uC2A4\uC704\uCE58 / \uD544\uD130 / \uAE30\uB85D \uC808\uCC28 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */\n\n.dshpp-scan {\n  border: 0;\n  background: transparent;\n  color: var(--dshpp-mute);\n  font: inherit;\n  font-size: 12px;\n  padding: 6px 2px;\n  cursor: pointer;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  white-space: nowrap;\n}\n.dshpp-scan:hover {\n  color: var(--dshpp-fg);\n}\n.dshpp-scan:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n\n.dshpp-health {\n  min-width: 0;\n  margin: 16px 0 12px;\n}\n.dshpp-verdict p,\n.dshpp-scope-values,\n.dshpp-versions,\n.dshpp-copy {\n  color: var(--dshpp-mute);\n  font-size: 12.5px;\n}\n.dshpp-verdict p {\n  margin: 3px 0 0;\n}\n.dshpp-status-title,\n.dshpp-versions,\n.dshpp-admin-actions,\n.dshpp-copy,\n.dshpp-scope-title,\n.dshpp-scope-values {\n  display: flex;\n  align-items: center;\n  gap: 6px 12px;\n  flex-wrap: wrap;\n}\n.dshpp-status-title .dshpp-dot {\n  width: 10px;\n  height: 10px;\n}\n.dshpp-status-title .dshpp-dot.is-ok {\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dshpp-ok) 12%, transparent);\n}\n.dshpp-versions {\n  font-size: inherit;\n  gap: 6px 18px;\n}\n.dshpp-strip-item,\n.dshpp-versions,\n.dshpp-copy,\n.dshpp-scope,\n.dshpp-status-body,\n.dshpp-tools {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.dshpp-strip-item {\n  flex-wrap: wrap;\n}\n.dshpp-snapshot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 10px 18px;\n  padding: 12px 0;\n  border-top: 1px solid var(--dshpp-line);\n}\n.dshpp-scope {\n  flex: 1 1 320px;\n}\n.dshpp-shared {\n  margin-bottom: 10px;\n}\n.dshpp-shared p {\n  font-size: 13px;\n  margin: 6px 0 12px;\n  line-height: 1.6;\n}\n.dshpp-scope-title {\n  gap: 6px;\n  font-size: 13px;\n}\n.dshpp-scope-title b {\n  margin-left: 4px;\n  font-weight: 500;\n  color: var(--dshpp-mute);\n}\n.dshpp-scope-values {\n  margin-top: 4px;\n  column-gap: 20px;\n}\n.dshpp-scope-values b {\n  color: var(--dshpp-fg);\n  font-weight: 500;\n}\n.dshpp-status-body .dshpp-notice {\n  display: block;\n  white-space: pre-wrap;\n  margin: 10px 0;\n}\n.dshpp-notice.is-wait {\n  color: var(--dshpp-warn);\n}\n.dshpp-copy:has(textarea) {\n  flex-basis: 100%;\n}\n.dshpp-copy label,\n.dshpp-copy textarea {\n  display: block;\n  width: 100%;\n}\n.dshpp-copy textarea {\n  margin-top: 6px;\n  font:\n    12px/1.6 ui-monospace,\n    monospace;\n  color: var(--dshpp-fg);\n  background: var(--dshpp-bg-2);\n  padding: 10px;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 8px;\n}\n.dshpp-admin {\n  margin-top: 12px;\n}\n.dshpp-page .dshpp-tools[open],\n.dshpp-page .dshpp-admin[open] {\n  padding-bottom: 14px;\n}\n.dshpp-tools > :not(summary) {\n  margin-top: 10px;\n}\n.dshpp-scope-values > span,\n.dshpp-status-ops {\n  min-width: 0;\n}\n.dshpp-page :is(.dshpp-tools, .dshpp-admin, .dshpp-patch-details) > summary {\n  min-height: 42px;\n  font-weight: 550;\n}\n.dshpp-admin-actions {\n  margin: 5px 0;\n}\n.dshpp-page .dshpp-table .dshpp-id {\n  padding-inline: 7px;\n  white-space: nowrap;\n  width: 52px;\n}\n.dshpp-options > * {\n  min-width: 0;\n}\n@container purge-page (min-width: 740px) {\n  .dshpp-options.is-pair {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 12px;\n  }\n  .dshpp-options.is-pair:has(.dshpp-cg-section details[open]) {\n    display: block;\n  }\n  .dshpp-options.is-pair .dshpp-sw {\n    min-height: 128px;\n  }\n}\n.dshpp-page .dshpp-status-body :is(button, summary):focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 3px;\n}\n.dshpp-bar {\n  display: flex;\n  height: 5px;\n  border-radius: 99px;\n  overflow: hidden;\n  background: var(--dshpp-bg-2);\n  margin: 10px 0 12px;\n}\n.dshpp-bar i {\n  display: block;\n  height: 100%;\n}\n.dshpp-bar .is-ok {\n  background: var(--dshpp-ok);\n}\n.dshpp-bar .is-wait {\n  background: var(--dshpp-warn);\n}\n.dshpp-bar .is-bad {\n  background: var(--dshpp-bad);\n}\n.dshpp-tile.is-bad .dshpp-tile-v {\n  color: var(--dshpp-bad);\n}\n.dshpp-tiles {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 10px;\n}\n.dshpp-tile {\n  padding: 6px 10px;\n  background: var(--dshpp-bg-2);\n  border-radius: 8px;\n  min-width: 0;\n}\n.dshpp-tile-k {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n  white-space: nowrap;\n}\n.dshpp-tile-v {\n  margin-top: 2px;\n  font-size: 18px;\n  font-weight: 640;\n  font-variant-numeric: tabular-nums;\n}\n.dshpp-tile.is-ok .dshpp-tile-v {\n  color: var(--dshpp-ok);\n}\n.dshpp-tile.is-wait .dshpp-tile-v {\n  color: var(--dshpp-warn);\n}\n.dshpp-tile.is-off .dshpp-tile-v {\n  color: var(--dshpp-mute);\n}\n\n.dshpp-switches {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 12px;\n  margin-top: 12px;\n}\n.dshpp-sw {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  padding: 12px 14px;\n  background: var(--dshpp-bg);\n  min-width: 0;\n}\n.dshpp-sw.is-on {\n  box-shadow: inset 3px 0 0 var(--dshpp-accent);\n}\n.dshpp-sw-h {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.dshpp-sw-t {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 600;\n  min-width: 0;\n}\n.dshpp-sw-d {\n  margin: 6px 0 8px;\n  font-size: 12.5px;\n  line-height: 1.5;\n  color: var(--dshpp-mute);\n}\n.dshpp-sw-f {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.dshpp-chip {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 99px;\n  padding: 2px 8px;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n.dshpp-chip.is-on {\n  color: var(--dshpp-accent);\n  border-color: currentColor;\n}\n.dshpp-track {\n  position: relative;\n  width: 42px;\n  height: 24px;\n  flex: none;\n  padding: 0;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 99px;\n  background: var(--dshpp-bg-2);\n  cursor: pointer;\n}\n.dshpp-track.is-on {\n  background: var(--dshpp-accent);\n  border-color: var(--dshpp-accent);\n}\n.dshpp-track:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n.dshpp-knob {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 18px;\n  height: 18px;\n  border-radius: 99px;\n  background: #fff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);\n  transition: transform 0.15s ease;\n}\n.dshpp-track.is-on .dshpp-knob {\n  transform: translateX(18px);\n}\n.dshpp-sw-note {\n  margin: 6px 0 0;\n  font-size: 12.5px;\n  color: var(--dshpp-ok);\n}\n.dshpp-sw-note.is-bad {\n  color: var(--dshpp-bad);\n}\n.dshpp-sw-hint {\n  margin: 6px 2px 0;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n\n.dshpp-filter {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin: 10px 0 8px;\n}\n.dshpp-fbtn {\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--dshpp-mute);\n  border-radius: 99px;\n  padding: 4px 10px;\n  min-height: 32px;\n  font: inherit;\n  font-size: 12.5px;\n  cursor: pointer;\n}\n.dshpp-fbtn:hover {\n  background: var(--dshpp-bg-2);\n}\n.dshpp-fbtn.is-cur {\n  color: var(--dshpp-accent);\n  border-color: currentColor;\n  background: color-mix(in srgb, var(--dshpp-accent) 10%, transparent);\n}\n.dshpp-fbtn-n {\n  margin-left: 5px;\n  opacity: 0.7;\n  font-variant-numeric: tabular-nums;\n}\n.dshpp-filter-hint {\n  margin-left: auto;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n\n.dshpp-caret {\n  width: 12px;\n  flex: none;\n  color: var(--dshpp-mute);\n  font-size: 10px;\n}\n.dshpp-group-chips {\n  margin-left: auto;\n  display: flex;\n  gap: 4px;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n}\n.dshpp-group-notes {\n  margin: 0;\n  padding: 0 12px 8px 30px;\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n.dshpp-row-note {\n  display: block;\n  margin-top: 1px;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n\n.dshpp-flow {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  padding: 13px 15px;\n  margin-top: 12px;\n  background: var(--dshpp-bg);\n}\n.dshpp-flow h4 {\n  margin: 0 0 10px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.dshpp-steps {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}\n.dshpp-step {\n  display: flex;\n  gap: 9px;\n  min-width: 0;\n}\n.dshpp-step-no {\n  width: 20px;\n  height: 20px;\n  flex: none;\n  border: 1px solid var(--dshpp-line);\n  border-radius: 99px;\n  display: grid;\n  place-items: center;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n.dshpp-step b {\n  display: block;\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.dshpp-step span {\n  font-size: 11.5px;\n  color: var(--dshpp-mute);\n}\n.dshpp-flow-foot {\n  margin: 10px 0 0;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n}\n\n/* \uC881\uC740 \uD654\uBA74: \uB450 \uC5F4 \u2192 \uD55C \uC5F4, \uB124 \uCE78 \u2192 2\xD72, \uC2A4\uC704\uCE58\uB294 \uD130\uCE58 \uBAA9\uD45C\uB97C \uD0A4\uC6B4\uB2E4 */\n@container purge-page (max-width: 640px) {\n  .dshpp-page .dshpp-status-ops :is(button, .dshpp-scan),\n  .dshpp-page .dshpp-copy button {\n    min-height: 40px;\n  }\n  .dshpp-status-ops {\n    width: 100%;\n  }\n  .dshpp-tiles {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .dshpp-switches {\n    grid-template-columns: 1fr;\n  }\n  .dshpp-steps {\n    grid-template-columns: 1fr;\n  }\n  .dshpp-filter-hint {\n    display: none;\n  }\n  .dshpp-track {\n    width: 46px;\n    height: 26px;\n  }\n  .dshpp-knob {\n    width: 20px;\n    height: 20px;\n  }\n  .dshpp-track.is-on .dshpp-knob {\n    transform: translateX(20px);\n  }\n  .dshpp-group-notes {\n    padding-left: 12px;\n  }\n  /* \uC881\uC740 \uD654\uBA74: \uADF8\uB8F9 \uBA38\uB9AC\uB294 \uC904\uBC14\uAFC8\uC744 \uD5C8\uC6A9\uD558\uACE0 \uC0C1\uD0DC \uBC30\uC9C0\uB294 \uB530\uB85C \uD55C \uC904\uC744 \uC4F4\uB2E4. \uADF8\uB7EC\uC9C0 \uC54A\uC73C\uBA74 \uCCAB \uBC30\uC9C0\uB9CC \uBCF4\uC778\uB2E4 */\n  .dshpp-group-h {\n    flex-wrap: wrap;\n    row-gap: 4px;\n  }\n  .dshpp-group-chips {\n    flex: 1 0 100%;\n    margin-left: 0;\n    justify-content: flex-start;\n  }\n  .dshpp-group-h {\n    justify-content: flex-start;\n    column-gap: 8px;\n  }\n  .dshpp-group-h .dshpp-count {\n    margin-left: auto;\n  }\n  /* 360px \uC5D0\uC11C 3\uC5F4 \uD45C\uAC00 \uCEE8\uD14C\uC774\uB108\uB97C \uB6AB\uB294\uB2E4. \uC5F4 \uB108\uBE44\uB97C \uACE0\uC815\uD558\uACE0 \uC0C1\uD0DC \uB0B1\uB9D0\uC758 \uC904\uBC14\uAFC8\uC744 \uD5C8\uC6A9\uD55C\uB2E4 */\n  .dshpp-page .dshpp-table {\n    width: 100%;\n    table-layout: fixed;\n  }\n  .dshpp-page .dshpp-table :is(th, td):first-child {\n    width: 44px;\n  }\n  .dshpp-page .dshpp-table :is(th, td):last-child {\n    width: 88px;\n  }\n  .dshpp-page .dshpp-table .dshpp-pill {\n    white-space: normal;\n    text-align: center;\n  }\n  .dshpp-sw-d,\n  .dshpp-sw-hint,\n  .dshpp-group-notes {\n    overflow-wrap: anywhere;\n  }\n}\n\n@container purge-page (max-width: 400px) {\n  .dshpp-tile-k {\n    white-space: normal;\n  }\n  .dshpp-fbtn {\n    padding: 4px 8px;\n    font-size: 12px;\n  }\n  .dshpp-sw {\n    padding: 11px 12px;\n  }\n}\n\n/* \uD328\uCE58 \uC0C1\uC138 */\n.dshpp-patch-details {\n  display: block;\n}\n.dshpp-fold-t {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n}\n.dshpp-fold-n {\n  color: var(--dshpp-mute);\n  font-weight: 500;\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n\n/* \u2500\u2500 \uC2DC\uC548\uC5D0 \uB9DE\uCD98 \uC2DC\uAC01 \uC815\uB9AC(1.7.18): \uC22B\uC790, \uAC04\uACA9, \uBAA8\uC11C\uB9AC, \uC0C9\uC744 \uAC19\uC740 \uB208\uAE08\uC73C\uB85C \uD1B5\uC77C\uD55C\uB2E4 \u2500\u2500\u2500\u2500\u2500\u2500\n   DSH \uC790\uCCB4 brand \uC0C9\uC740 \uB2E8\uC0C9 \uD751\uBC31\uC774\uC9C0\uB9CC \uC2DC\uC548\uC740 \uBE0C\uB79C\uB4DC \uD30C\uB791/\uCD08\uB85D\uC744 \uC4F4\uB2E4. \uC5EC\uAE30\uC11C\uB294\n   \uC774 \uD398\uC774\uC9C0 \uC548\uC5D0\uC11C\uB9CC \uB36E\uC5B4\uC368 \uD328\uB110\uC758 \uB2E4\uB978 \uBE14\uB85D\uC5D0 \uC601\uD5A5\uC744 \uC8FC\uC9C0 \uC54A\uAC8C \uD55C\uB2E4. */\n.dshpp-page {\n  --pg-accent: #2563eb;\n  --pg-ok: #15803d;\n  --pg-warn: #b45309;\n}\n\n/* \uC81C\uBAA9 \uC904: \uD398\uC774\uC9C0 \uC774\uB984 + \uB3D9\uC791 \uBB36\uC74C + \uC2A4\uCE94 \uC2DC\uAC01 */\n.dshpp-status-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  flex-wrap: wrap;\n  margin: 2px 0 16px;\n}\n.dshpp-status-title {\n  margin: 0;\n  font-size: 19px;\n  font-weight: 650;\n  letter-spacing: -0.2px;\n}\n.dshpp-status-ops {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.dshpp-status-note {\n  margin: -8px 0 12px;\n  font-size: 12.5px;\n  color: var(--dshpp-mute);\n}\n\n/* \uAE30\uBCF8 \uBC84\uD2BC\uC740 \uC704\uC758 \uB2E8\uC0C9 \uBC30\uC0C9\uC744 \uADF8\uB300\uB85C \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uD638\uC2A4\uD2B8 \uD398\uC774\uC9C0 \uBC30\uACBD\uC774 \uD22C\uBA85\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. */\n.dshpp-page .dshpp-btn {\n  font-size: 13px;\n  padding: 7px 13px;\n  border-radius: 9px;\n  line-height: 1.2;\n}\n\n.dshpp-tile-k {\n  font-size: 11.5px;\n}\n.dshpp-tile-v {\n  font-size: 19px;\n  font-weight: 640;\n}\n\n/* \uC2A4\uC704\uCE58: \uB2E8\uC0C9 \uAC80\uC815\uC774 \uC544\uB2C8\uB77C \uBE0C\uB79C\uB4DC \uD30C\uB791 */\n.dshpp-sw {\n  padding: 15px 17px;\n  border-radius: 12px;\n}\n.dshpp-sw-t {\n  font-size: 14px;\n}\n.dshpp-sw-d {\n  font-size: 12.5px;\n}\n.dshpp-chip {\n  font-size: 11.5px;\n  padding: 2px 8px;\n}\n.dshpp-track.is-on {\n  background: var(--pg-accent);\n  border-color: var(--pg-accent);\n}\n\n/* \uD544\uD130 \uC904: \uC120\uD0DD \uC0C1\uD0DC\uB294 \uC2DC\uC548\uC758 \uD30C\uB780 \uD14C\uB450\uB9AC + \uC605\uC740 \uBC30\uACBD */\n.dshpp-fbtn {\n  font-size: 12.5px;\n}\n.dshpp-fbtn.is-cur {\n  color: var(--pg-accent);\n  border-color: var(--pg-accent);\n  background: color-mix(in srgb, var(--pg-accent) 10%, transparent);\n}\n\n/* \uC0C1\uC138 \uD45C: \uBCF8\uBB38 13px, \uC0C1\uD0DC \uBC30\uC9C0 11.5px */\n.dshpp-page .dshpp-table {\n  font-size: 13px;\n}\n.dshpp-page .dshpp-table th {\n  font-size: 11.5px;\n  letter-spacing: 0.03em;\n  padding: 7px 15px;\n}\n.dshpp-page .dshpp-table td {\n  padding: 7px 15px;\n}\n.dshpp-page .dshpp-pill {\n  font-size: 11.5px;\n  padding: 2px 8px;\n}\n.dshpp-caret {\n  font-size: 10px;\n}\n.dshpp-group-notes {\n  font-size: 11.5px;\n}\n\n/* \uAE30\uB85D \uC808\uCC28 */\n.dshpp-flow {\n  padding: 16px 18px;\n  border-radius: 12px;\n}\n.dshpp-flow h4 {\n  font-size: 13.5px;\n}\n.dshpp-step b {\n  font-size: 13px;\n}\n.dshpp-step span {\n  font-size: 12.5px;\n}\n\n/* \uC0C1\uC138 \uD45C \uB450 \uBC88\uC9F8 \uC904: \uC601\uBB38 \uC2DD\uBCC4\uC790(\uC2DC\uC548\uC758 \uB450 \uC904 \uAD6C\uC870\uC5D0 \uB9DE\uCDA4) */\n.dshpp-row-en {\n  display: block;\n  margin-top: 1px;\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 11px;\n  color: var(--dshpp-mute);\n  letter-spacing: 0.01em;\n}\n\n.dshpp-scope-head,\n.dshpp-scope-toolbar,\n.dshpp-scope-actions {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  align-items: center;\n}\n.dshpp-scope-head {\n  justify-content: space-between;\n  margin-bottom: 18px;\n}\n.dshpp-scope-body {\n  min-width: 0;\n}\n.dshpp-scope-muted {\n  color: var(--dshpp-mute);\n  font-size: 13px;\n}\n.dshpp-scope-ok {\n  color: var(--dshpp-ok);\n  margin: 0 0 10px;\n}\n.dshpp-scope-info {\n  border-radius: 12px;\n  padding: 14px 16px;\n  border: 1px solid color-mix(in srgb, var(--dshpp-accent) 22%, transparent);\n  background: color-mix(in srgb, var(--dshpp-accent) 5%, transparent);\n  margin: 12px 0;\n}\n.dshpp-scope-info p {\n  margin: 4px 0;\n  font-size: 13px;\n  line-height: 1.65;\n}\n.dshpp-scope-info button {\n  margin-top: 6px;\n}\n.dshpp-scope-modes {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 3px;\n  background: var(--dshpp-bg-2);\n  padding: 4px;\n  border-radius: 12px;\n  border: 1px solid var(--dshpp-line);\n}\n.dshpp-scope-modes button {\n  border: 0;\n  border-radius: 8px;\n  background: none;\n  color: var(--dshpp-mute);\n  font: inherit;\n  padding: 8px 2px;\n  cursor: pointer;\n}\n.dshpp-scope-modes button:hover,\n.dshpp-scope-row:hover {\n  background: var(--dshpp-bg-2);\n}\n.dshpp-scope-modes button[aria-pressed="true"] {\n  font-weight: 600;\n  color: var(--dshpp-accent);\n  background: color-mix(in srgb, var(--dshpp-accent) 10%, transparent);\n}\n.dshpp-scope-toolbar {\n  margin: 22px 0 10px;\n}\n.dshpp-scope-toolbar input {\n  margin-left: auto;\n  color: inherit;\n  font: inherit;\n  padding: 7px 12px;\n  border-radius: 9px;\n  border: 1px solid var(--dshpp-line);\n  background: transparent;\n  min-width: 0;\n}\n.dshpp-scope-list {\n  border: 1px solid var(--dshpp-line);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.dshpp-scope-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 13px 16px;\n  overflow-wrap: anywhere;\n}\nlabel.dshpp-scope-row {\n  cursor: pointer;\n}\n.dshpp-scope-row + .dshpp-scope-row {\n  border-top: 1px solid var(--dshpp-line);\n}\n.dshpp-scope-row input {\n  flex: none;\n  width: 17px;\n  height: 17px;\n  margin: 0;\n  accent-color: var(--dshpp-accent);\n}\n.dshpp-scope-row code {\n  display: block;\n  font-size: 12px;\n  color: var(--dshpp-mute);\n  margin-top: 2px;\n}\n.dshpp-scope-row .dshpp-chip {\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.dshpp-scope-row.is-checked {\n  background: color-mix(in srgb, var(--dshpp-accent) 5%, transparent);\n}\n.dshpp-presets :focus-visible {\n  outline: 2px solid var(--dshpp-accent);\n  outline-offset: 1px;\n}\n@container purge-page (max-width: 520px) {\n  .dshpp-scope-toolbar input {\n    width: 100%;\n  }\n  .dshpp-scope-row {\n    padding: 12px;\n  }\n  .dshpp-scope-head {\n    gap: 14px;\n  }\n  .dshpp-scope-modes button {\n    font-size: 13px;\n  }\n}\n\n.dshpp-scope-dialog {\n  width: min(420px, calc(100vw - 32px));\n  max-height: calc(100dvh - 48px);\n  overflow: auto;\n  border-radius: 18px;\n  border: 1px solid var(--dshpp-line);\n  background: var(--dsw-alias-bg-layer-1, Canvas);\n  color: var(--dsw-alias-label-primary, CanvasText);\n  box-shadow: 0 16px 68px #0003;\n  padding: 24px;\n  margin: auto;\n  text-align: left;\n  font: inherit;\n}\n.dshpp-scope-dialog::backdrop {\n  background: rgb(0 0 0 / 36%);\n}\n.dshpp-scope-dialog h3 {\n  font-size: 18px;\n  margin: 0 0 12px;\n}\n.dshpp-scope-dialog p {\n  font-size: 14px;\n  line-height: 1.65;\n  margin: 8px 0;\n}\n.dshpp-scope-dialog .dshpp-scope-actions {\n  justify-content: flex-end;\n  margin-top: 20px;\n}\n';

// src/styles/index.js
var PURGE_CSS = base_default + "\n" + compaction_guard_default;

// src/shared/category-counts.js
var validCount = (n) => Number.isSafeInteger(n) && n >= 0 ? n : null;
function categoryCounts(files) {
  const fileCount = validCount(files.total);
  const rows = Array.isArray(files.byCategory) ? files.byCategory : [];
  const counts = /* @__PURE__ */ new Map();
  let conflict = false;
  for (const row of rows) {
    if (!row?.code) continue;
    const n = validCount(row.n);
    if (fileCount != null && n != null && n > fileCount || counts.has(row.code) && counts.get(row.code) !== n) {
      conflict = true;
      counts.set(row.code, null);
    } else {
      counts.set(row.code, n);
    }
  }
  const localCount = ({ code }) => counts.has(code) ? counts.get(code) : fileCount === 0 ? 0 : null;
  const catShown = (category) => {
    const local = localCount(category);
    const stored = validCount(category.n);
    if (local == null || stored == null) return stored ? "\uC9C0\uC2DD " + stored : "\u2014";
    return String(stored + local);
  };
  return { fileCount, localCount, catShown, conflict };
}

// src/vendor/drill.js
var import_react2 = __toESM(require("react"), 1);

// ../../lib/platform-display.js
function platformDisplay(nodePlatform, configuredMode) {
  if (configuredMode === "windows" || configuredMode === "linux") return configuredMode;
  if (nodePlatform === "win32") return "windows";
  if (nodePlatform === "darwin") return "macos";
  return nodePlatform || "unknown";
}
function platformLabel(platform) {
  switch (platform) {
    case "macos":
      return "macOS";
    case "windows":
      return "Windows";
    case "linux":
      return "Linux";
    case "unknown":
      return "\uC54C \uC218 \uC5C6\uB294 \uD50C\uB7AB\uD3FC";
    default:
      return platform;
  }
}

// src/vendor/drill.js
var __dshPurgeDrill = (() => {
  var module2 = { exports: {} };
  var exports = module2.exports;
  var module2 = { exports: {} };
  var exports = module2.exports;
  Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
  const h2 = import_react2.default.createElement;
  const CSS = `
.rt-dock{position:fixed;top:12px;right:12px;z-index:20;display:flex;flex-direction:column;box-sizing:border-box;
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-1,#1c1c1c) 52%,transparent);
  backdrop-filter:blur(20px) saturate(1.3);-webkit-backdrop-filter:blur(20px) saturate(1.3);
  border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1,#444) 70%,transparent);
  border-radius:12px;
  box-shadow:0 18px 48px color-mix(in srgb,#000 28%,transparent);pointer-events:auto;color:var(--dsw-alias-label-primary);
  font-size:13px;line-height:1.5}
.rt-dock.rt-embedded{position:relative;inset:auto;width:100%;height:100%;max-width:none;border:0;border-radius:0;box-shadow:none;background:transparent!important;backdrop-filter:none;-webkit-backdrop-filter:none}
.rt-grip,.rt-resize-r,.rt-resize-b,.rt-resize-c{position:absolute;z-index:3;touch-action:none}
.rt-grip{left:-3px;top:0;bottom:0;width:8px;cursor:ew-resize;background:transparent}
.rt-resize-r{right:-3px;top:0;bottom:14px;width:8px;cursor:ew-resize}
.rt-resize-b{left:8px;right:14px;bottom:-3px;height:8px;cursor:ns-resize}
.rt-resize-c{right:0;bottom:0;width:16px;height:16px;cursor:nwse-resize}
.rt-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.rt-title{font-weight:600;font-size:14px;display:flex;align-items:center;gap:6px;white-space:nowrap}
.rt-dot{width:8px;height:8px;border-radius:50%;background:var(--dsw-alias-brand-primary)}
.rt-spacer{flex:1}
.rt-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:inherit;
  border-radius:6px;padding:3px 9px;font-size:12px;cursor:pointer;font-family:inherit;white-space:nowrap}
.rt-btn:hover{border-color:var(--dsw-alias-border-l2)}
/* brand-primary \uB294 \uC5B4\uB450\uC6B4 \uD14C\uB9C8\uC5D0\uC11C \uAC70\uC758 \uD770\uC0C9(#f9fafb)\uC774\uB77C, \uBC30\uACBD\uC0C9\uC5D0 #fff \uB97C \uC4F0\uBA74 \uD770 \uBC14\uD0D5\uC5D0 \uD770 \uAE00\uC790\uAC00 \uB41C\uB2E4.
   \uD638\uC2A4\uD2B8\uC758 \uBC18\uC804 \uB77C\uBCA8 \uD1A0\uD070\uC744 \uC4F0\uBA74 \uB450 \uD14C\uB9C8 \uBAA8\uB450 \uB300\uBE44\uAC00 \uC720\uC9C0\uB41C\uB2E4. \uBC30\uACBD\uD654\uBA74\uC774 bg-base \uB97C \uD22C\uBA85\uC73C\uB85C \uB9CC\uB4E4 \uC218 \uC788\uC73C\uBBC0\uB85C \uAE00\uC790\uC0C9\uC73C\uB85C \uC4F8 \uC218 \uC5C6\uB2E4. */
.rt-btn-primary{background:var(--dsw-alias-label-primary,#111);border-color:var(--dsw-alias-label-primary,#111);color:var(--dsw-alias-label-primary-inverted,var(--dsw-alias-bg-layer-1,#fff))}
.rt-btn-primary:hover{opacity:.9}
.rt-btn:disabled{opacity:.5;cursor:default}
.rt-tabs{display:flex;flex-wrap:wrap;gap:2px;padding:6px 12px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}
.rt-tab{padding:8px 10px 7px;border-radius:0;cursor:pointer;font-size:12.5px;color:var(--dsw-alias-label-secondary);
  display:inline-flex;align-items:center;gap:5px;border-bottom:2px solid transparent;margin-bottom:-1px;background:transparent}
.rt-tab:hover{color:var(--dsw-alias-label-primary)}
.rt-tab.on{color:var(--dsw-alias-label-primary);background:transparent;font-weight:600;border-bottom-color:var(--dsw-alias-brand-primary,#6dbf8c)}
/* \uBBF8\uD655\uC778 \uBE68\uAC04 \uC810: \uADF8 \uD0ED\uC5D0 \uC0C8 \uB0B4\uC6A9(\uC0C8 \uC790\uC0B0/\uC0C8 \uCDE8\uC57D\uC810/\uC0C8 \uB4DD\uC810/\uC0C8 \uB2E8\uACC4\u2026)\uC774 \uC788\uC73C\uBA70, \uC5F4\uC5B4 \uBCF4\uBA74 \uC0AC\uB77C\uC9C4\uB2E4 */
.rt-tab-dot{width:7px;height:7px;border-radius:50%;background:#ef4444;flex:none;
  box-shadow:0 0 0 2px color-mix(in srgb, #ef4444 22%, transparent)}
.rt-body{flex:1;min-height:0;display:flex;flex-direction:column}
.rt-split{flex:1;min-height:0;display:flex}
.rt-side{width:200px;flex:none;border-right:1px solid var(--dsw-alias-border-l1);overflow:auto;padding:8px}
.rt-main{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.rt-seg{padding:7px 8px;border-radius:6px;cursor:pointer;margin-bottom:4px;border:1px solid transparent}
.rt-seg:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-seg.on{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-brand-primary)}
.rt-seg-cidr{font-family:ui-monospace,Menlo,monospace;font-size:12.5px}
.rt-seg-meta{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:2px}
.rt-toolbar{display:flex;gap:6px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);flex-wrap:wrap;align-items:center}
.rt-input{background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);color:inherit;
  border-radius:6px;padding:4px 8px;font-size:12px;font-family:inherit;outline:none;min-width:0}
.rt-input:focus{border-color:var(--dsw-alias-brand-primary)}
.rt-input option,.rt-eng-select option{background:var(--dsw-alias-bg-layer-1,#1c1c1c);color:var(--dsw-alias-label-primary,#f2f2f2)}
.rt-eng-select{color:var(--dsw-alias-label-primary,#f2f2f2);background:var(--dsw-alias-bg-layer-2,#2a2a2a)}
.rt-table{flex:1;overflow:auto}
.rt-row{display:grid;grid-template-columns:150px 74px 104px 1.15fr 1fr;gap:8px;padding:6px 10px;
  border-bottom:1px solid var(--dsw-alias-border-l1);align-items:center;cursor:pointer;font-size:12.5px}
.rt-row:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-row.head{cursor:default;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:600;position:sticky;top:0;
  background:var(--dsw-alias-bg-layer-1);z-index:1}
.rt-row.head:hover{background:var(--dsw-alias-bg-layer-1)}
.rt-mono{font-family:ui-monospace,Menlo,monospace}
.rt-tag{display:inline-block;padding:0 5px;border-radius:4px;font-size:11px;margin-right:4px;
  border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:nowrap}
.rt-tag-passive{color:#8b5cf6;border-color:#8b5cf655;background:#8b5cf61a}
.rt-tag-active{color:#f59e0b;border-color:#f59e0b55;background:#f59e0b1a}
.rt-tag-live{color:#10b981;border-color:#10b98155;background:#10b9811a}
.rt-tag-warn{color:#ef4444;border-color:#ef444455;background:#ef44441a}
/* \uADDC\uC728 \uC548\uB0B4 \uBC14: \uB0A9\uD488 \uC694\uAC74(Behinder/Godzilla \uC178 \uC544\uB2D8, suo5 \uD130\uB110 \uC5C6\uC74C)\uC744 \uCDA9\uC871\uD558\uC9C0 \uBABB\uD560 \uB54C \uBE14\uB85D \uB9E8 \uC704\uC5D0 \uBD99\uB294\uB2E4 */
.rt-hint{border-radius:6px;padding:7px 9px;margin-bottom:8px;font-size:11.5px;line-height:1.6;
  border:1px dashed #ef444488;background:#ef44440f;color:var(--dsw-alias-label-primary)}
.rt-hint b{color:#ef4444}
.rt-tag-dead{color:var(--dsw-alias-label-secondary)}
.rt-expand{grid-column:1/-1;padding:8px 4px 10px;font-size:12px;color:var(--dsw-alias-label-secondary)}
.rt-kv{display:flex;gap:8px;margin-bottom:3px;align-items:baseline}
.rt-kv b{color:var(--dsw-alias-label-primary);font-weight:600;min-width:64px;flex:none}
/* \uADF8\uB798\uD504 \uBDF0\uB294 \uC81C\uAC70\uB410\uB2E4(AssetsTab \uCC38\uACE0: \uC790\uC0B0 \uAD00\uACC4\uB294 \u201C\uB3C4\uBA54\uC778 \uCC28\uC6D0\u201D\uACFC redteam_attack_path \uB3C4\uAD6C\uAC00 \uB2F4\uB2F9\uD55C\uB2E4) */
.rt-pane{flex:1;min-height:0;overflow:auto;padding:12px}
.rt-card{border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1,#444) 75%,transparent);border-radius:8px;padding:10px;margin-bottom:10px;
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-2,#2a2a2a) 48%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.rt-card h4{margin:0 0 6px;font-size:13px}
.rt-env-head,.rt-env-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rt-env-head{justify-content:space-between}
.rt-env-head h4{margin:0}
.rt-env-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:6px 18px;margin:10px 0}
.rt-env-line{min-width:0;justify-content:space-between;border-bottom:1px solid var(--dsw-alias-border-l1);padding:5px 0}
.rt-env-line .rt-tag{white-space:normal;overflow-wrap:anywhere;margin:0}
.rt-env-note{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);margin:6px 0 0}
.rt-textarea{width:100%;min-height:260px;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);
  color:inherit;border-radius:6px;padding:8px;font-size:12.5px;font-family:ui-monospace,Menlo,monospace;
  line-height:1.6;resize:vertical;outline:none;box-sizing:border-box}
.rt-textarea:focus{border-color:var(--dsw-alias-brand-primary)}
.rt-list{width:210px;flex:none;border-right:1px solid var(--dsw-alias-border-l1);overflow:auto;padding:8px}
.rt-item{padding:7px 8px;border-radius:6px;cursor:pointer;margin-bottom:4px;border:1px solid transparent}
.rt-item:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-item.on{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-brand-primary)}
.rt-item-name{font-weight:600;font-size:12.5px}
.rt-item-desc{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:2px;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rt-empty{padding:24px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12.5px}
.rt-err{color:var(--dsw-alias-state-error-primary);font-size:12px;padding:6px 10px}
.rt-foot{padding:8px 12px;border-top:1px solid var(--dsw-alias-border-l1);font-size:11px;
  color:var(--dsw-alias-label-secondary);display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.rt-icon-btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;border:1px solid var(--dsw-alias-border-l1);
  background:transparent;color:inherit;border-radius:6px;padding:6px 8px;cursor:pointer;font-family:inherit;font-size:12.5px}
.rt-icon-btn:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-icon-btn.on{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}
.rt-hbtn{border:1px solid var(--dsw-alias-border-l1);background:transparent;color:inherit;border-radius:6px;
  padding:2px 8px;font-size:12px;cursor:pointer;font-family:inherit;display:flex;align-items:center;gap:5px}
.rt-hbtn:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-hbtn.on{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}
.rt-test{display:inline-block;padding:0 5px;border-radius:4px;font-size:11px;white-space:nowrap;
  border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary)}
.rt-test-testing{color:#f59e0b;border-color:#f59e0b55;background:#f59e0b1a}
.rt-test-tested{color:#10b981;border-color:#10b98155;background:#10b9811a}
.rt-test-blocked{color:#fff;background:#ef4444;border-color:#ef4444}
.rt-test-abandoned{color:#94a3b8;border-color:#94a3b855;background:#94a3b81a}
.rt-test-no_surface{color:#6366f1;border-color:#6366f155;background:#6366f11a}
.rt-scope-testing{color:#5b21b6;background:#ddd6fe}
.rt-pri{display:inline-block;padding:0 6px;border-radius:4px;font-size:11px;font-weight:600;white-space:nowrap}
.rt-pri-high{color:#fff;background:#ef4444}
.rt-pri-medium{color:#fff;background:#f59e0b}
.rt-pri-low{color:#fff;background:#94a3b8}
.rt-score-row{display:grid;grid-template-columns:16px 62px minmax(0,1fr) 116px 66px;gap:8px;padding:7px 10px;
  border-bottom:1px solid var(--dsw-alias-border-l1);align-items:center;font-size:12.5px;cursor:pointer}
.rt-score-row:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-score-row.head{cursor:default;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:600;
  position:sticky;top:0;background:var(--dsw-alias-bg-layer-1);z-index:1}
.rt-score-detail{grid-column:1/-1;padding:8px 4px 10px;font-size:12px;color:var(--dsw-alias-label-secondary)}
/* \uB4DD\uC810 \uBAA9\uD45C\uB294 \uBCD1\uD569\uD310\uC758 8\uAC1C \uBD84\uB958\uB85C \uBB36\uB294\uB2E4: \uBD84\uB958 \uD5E4\uB354 + \uADF8\uB8F9 \uC548\uC740 \uC810\uC218 \uC624\uB984\uCC28\uC21C */
.rt-score-group{display:flex;align-items:center;gap:8px;padding:7px 10px 5px;margin-top:2px;
  font-size:12px;font-weight:600;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2)}
.rt-score-group:first-child{border-top:none}
.rt-score-group .rt-sg-sub{font-weight:400;font-size:11px;color:var(--dsw-alias-label-secondary)}
/* \u2500\u2500 \uC138\uC158\uACFC \uC9C4\uC785\uC810: \uCE74\uB4DC\uB9C8\uB2E4 \u201C\uC81C\uBAA9 \uD589 / \uD575\uC2EC \uC0AC\uC2E4 / \uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uBA85\uB839 / \uBE44\uACE0\u201D \uB124 \uAD6C\uAC04\uC73C\uB85C \uB098\uB220 \uD55C \uC904\uC5D0 \uBB49\uAC1C\uC9C0\uC9C0 \uC54A\uAC8C \uD55C\uB2E4 \u2500\u2500 */
.rt-sess-facts{display:flex;flex-direction:column;gap:2px;margin-top:5px}
.rt-sess-fact{display:flex;gap:6px;font-size:11.5px;line-height:1.5}
.rt-sess-fact>b{flex:none;min-width:62px;font-weight:600;color:var(--dsw-alias-label-secondary)}
.rt-sess-fact>span{min-width:0;overflow-wrap:anywhere}
.rt-sess-cmd{margin-top:6px}
.rt-sess-cmd>b{display:block;font-size:11px;color:var(--dsw-alias-label-secondary);margin-bottom:3px;font-weight:600}
.rt-sess-fold{margin-top:6px;font-size:11.5px}
.rt-sess-fold>summary{cursor:pointer;color:var(--dsw-alias-label-secondary);user-select:none}
.rt-sess-fold>summary:hover{color:var(--dsw-alias-label-primary)}
.rt-score-row .rt-scope{font-size:10.5px;color:var(--dsw-alias-label-secondary)}
.rt-score-form{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px}
.rt-score-form input,.rt-score-form select{width:100%;box-sizing:border-box}
.rt-vrow{display:grid;grid-template-columns:62px minmax(0,1fr) 132px 108px 74px 52px;gap:8px;padding:6px 10px;
  border-bottom:1px solid var(--dsw-alias-border-l1);align-items:center;font-size:12.5px;cursor:pointer}
.rt-vrow:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-vrow.head{cursor:default;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:600;
  position:sticky;top:0;background:var(--dsw-alias-bg-layer-1);z-index:1}
.rt-vdetail{grid-column:1/-1;padding:8px 4px 10px;font-size:12px;color:var(--dsw-alias-label-secondary)}
.rt-vdetail .rt-kv{margin-bottom:4px}
.rt-actions{display:flex;gap:6px;margin-top:6px}
.rt-section{padding:8px 10px 2px;font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary)}
.rt-link{color:var(--dsw-alias-brand-primary);text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rt-link:hover{text-decoration:underline}
.rt-full{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;
  background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.5;
  border-top:3px solid var(--dsw-alias-brand-primary)}
.rt-full .rt-head{padding:12px 18px}
.rt-full .rt-tabs{padding:10px 18px 0;gap:6px;flex-wrap:wrap}
.rt-full .rt-side{width:260px}
.rt-full .rt-list{width:280px}
.rt-full .rt-row{grid-template-columns:190px 90px 130px 1.4fr 1.2fr}
.rt-full .rt-vrow{grid-template-columns:80px minmax(0,1.6fr) 200px 150px 90px 64px}
.rt-full .rt-pane{padding:18px}
.rt-full .rt-textarea{min-height:60vh}
.rt-full .rt-foot{padding:10px 18px;font-size:12px}
.rt-full .rt-body{max-width:1400px;width:100%;margin:0 auto;flex:1;min-height:0;display:flex;flex-direction:column}
.rt-chain{flex:1;overflow:auto;padding:10px 12px}
.rt-step{display:flex;gap:10px;padding:8px 6px;border-left:2px solid var(--dsw-alias-border-l1);margin-left:6px}
.rt-step:last-child{border-left-color:transparent}
.rt-step-dot{width:22px;height:22px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;
  font-size:11px;font-weight:700;color:#fff;background:#64748b;margin-left:-13px}
.rt-step-body{min-width:0}
.rt-step-title{font-weight:600;font-size:13px}
.rt-step-meta{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:2px;word-break:break-word}
.rt-stage-recon{background:#6366f1}
.rt-stage-vuln{background:#f59e0b}
.rt-stage-exploit{background:#ef4444}
.rt-stage-access{background:#10b981}
.rt-stage-pivot{background:#8b5cf6}
.rt-stage-data{background:#0ea5e9}
.rt-stage-other{background:#64748b}
.rt-step-head{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}
.rt-step-time{font-size:11px;color:var(--dsw-alias-label-secondary);margin-left:auto;white-space:nowrap}
.rt-step-detail{font-size:12px;margin-top:5px;white-space:pre-wrap;word-break:break-word;
  border-left:2px solid var(--dsw-alias-border-l1);padding:2px 0 2px 9px;line-height:1.6}
.rt-chip{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;padding:1px 7px;border-radius:5px;
  border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);margin:4px 5px 0 0;max-width:100%}
.rt-chip>i{font-style:normal;color:var(--dsw-alias-label-secondary);font-size:10.5px}
.rt-chip>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:420px}
.rt-stage-tag{display:inline-block;padding:0 6px;border-radius:4px;font-size:11px;color:#fff;font-weight:600}
.rt-st-recon{background:#6366f1}.rt-st-vuln{background:#f59e0b}.rt-st-exploit{background:#ef4444}
.rt-st-access{background:#10b981}.rt-st-pivot{background:#8b5cf6}.rt-st-data{background:#0ea5e9}.rt-st-other{background:#64748b}
.rt-sev{display:inline-block;padding:0 6px;border-radius:4px;font-size:11px;font-weight:600;border:1px solid transparent}
.rt-sev-critical{color:#fff;background:#b91c1c}.rt-sev-high{color:#fff;background:#ef4444}
.rt-sev-medium{color:#7c2d12;background:#fdba74}.rt-sev-low{color:#1e3a8a;background:#bfdbfe}
.rt-sev-info{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1)}
.rt-dot-on{display:inline-block;width:7px;height:7px;border-radius:50%;background:#10b981;box-shadow:0 0 0 3px #10b98133}
.rt-dot-off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ef4444;box-shadow:0 0 0 3px #ef444433}
.rt-dot-unk{display:inline-block;width:7px;height:7px;border-radius:50%;background:#94a3b8;box-shadow:0 0 0 3px #94a3b833}
.rt-sess-grid{display:grid;grid-template-columns:1fr;gap:8px;padding:10px 12px}
.rt-sess{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:9px 10px;background:var(--dsw-alias-bg-layer-2)}
.rt-sess-head{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.rt-sess-title{font-weight:600;font-size:12.5px;font-family:ui-monospace,Menlo,monospace;word-break:break-all}
.rt-sess-sub{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:3px;word-break:break-word}
.rt-code{font-family:ui-monospace,Menlo,monospace;font-size:11px;background:var(--dsw-alias-bg-base);
  border:1px solid var(--dsw-alias-border-l1);border-radius:4px;padding:1px 5px;cursor:pointer;word-break:break-all}
.rt-code:hover{border-color:var(--dsw-alias-brand-primary)}
.rt-evi{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;overflow:hidden;margin-top:8px}
.rt-evi-head{display:flex;align-items:center;gap:8px;padding:5px 9px;background:var(--dsw-alias-bg-layer-2);
  font-size:11.5px;font-weight:600;border-bottom:1px solid var(--dsw-alias-border-l1)}
.rt-evi-body{margin:0;padding:9px 11px;font-family:ui-monospace,Menlo,monospace;font-size:11.5px;line-height:1.6;
  white-space:pre-wrap;word-break:break-word;max-height:340px;overflow:auto;background:var(--dsw-alias-bg-base)}
.rt-evi-body.req{max-height:220px}
.rt-hl-req{color:#10b981;font-weight:600}
.rt-hl-res{color:#0ea5e9;font-weight:600}
.rt-gain{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:12px;
  color:#065f46;background:#a7f3d0;border:1px solid #10b98155}
.rt-total{font-size:20px;font-weight:700;font-family:ui-monospace,Menlo,monospace}
.rt-sidehead{padding:7px 8px 2px;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);
  display:flex;align-items:center;gap:5px}
.rt-sidehead-btn{cursor:pointer;outline:none;padding:6px 6px 5px;border-radius:5px;user-select:none}
.rt-sidehead-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1)}
.rt-sidehead-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.rt-scope{display:inline-block;padding:0 4px;border-radius:3px;font-size:10px;font-weight:700;line-height:15px;flex:none}
.rt-scope-internal{color:#0e7490;background:#a5f3fc}
.rt-scope-external{color:#9a3412;background:#fed7aa}
.rt-hits{display:flex;flex-direction:column;gap:6px;margin-top:7px}
.rt-hit{border:1px solid var(--dsw-alias-border-l1);border-left:3px solid #10b981;border-radius:6px;
  padding:7px 9px;background:var(--dsw-alias-bg-layer-2)}
.rt-hit-head{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.rt-hit-idx{width:16px;height:16px;border-radius:50%;background:#10b981;color:#fff;font-size:10.5px;font-weight:700;
  display:inline-flex;align-items:center;justify-content:center;flex:none}
.rt-hit-target{font-family:ui-monospace,Menlo,monospace;font-weight:600;font-size:12px;word-break:break-all}
.rt-hit-time{margin-left:auto;font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.rt-hit-evi{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;
  background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:5px;padding:6px 8px;margin-top:5px}
.rt-hit-note{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:4px}
.rt-cred{border:1px solid var(--dsw-alias-border-l1);border-left:3px solid #f59e0b;border-radius:6px;
  padding:8px 10px;background:var(--dsw-alias-bg-layer-2);margin-bottom:7px}
.rt-cred-head{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.rt-cred-host{font-family:ui-monospace,Menlo,monospace;font-weight:600;font-size:12.5px;word-break:break-all}
.rt-secret{font-family:ui-monospace,Menlo,monospace;font-size:12.5px;line-height:1.6;background:#fef3c7;color:#78350f;
  border:1px solid #f59e0b66;border-radius:5px;padding:6px 9px;margin-top:6px;white-space:pre-wrap;word-break:break-all;
  user-select:all;cursor:text}
.rt-secret-none{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;color:var(--dsw-alias-state-error-primary);
  border:1px dashed var(--dsw-alias-state-error-primary);border-radius:5px;padding:5px 9px;margin-top:6px}
.rt-cred-meta{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:5px;word-break:break-word}
.rt-stage-score{background:#10b981}
.rt-counted{font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;color:#065f46;background:#a7f3d0;border:1px solid #10b98155;border-radius:9px;padding:0 7px}
.rt-scorepts{font-size:11.5px;font-weight:700;color:#065f46;background:#a7f3d0;border:1px solid #10b98155;
  border-radius:10px;padding:0 7px;white-space:nowrap}
.rt-livebar{display:flex;align-items:center;gap:7px;padding:7px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);
  background:var(--dsw-alias-bg-layer-2);flex-wrap:wrap}
.rt-live-dot{width:8px;height:8px;border-radius:50%;background:#10b981;flex:none;animation:rt-pulse 1.6s ease-in-out infinite}
.rt-live-dot.idle{background:#94a3b8;animation:none}
@keyframes rt-pulse{0%,100%{opacity:1;box-shadow:0 0 0 0 #10b98166}50%{opacity:.5;box-shadow:0 0 0 5px #10b98100}}
.rt-live-body{padding:8px 12px 2px;max-height:44vh;overflow:auto}
.rt-atest{border:1px solid var(--dsw-alias-border-l1);border-left:3px solid #10b981;border-radius:6px;
  padding:7px 10px;background:var(--dsw-alias-bg-layer-2);margin-bottom:6px}
.rt-atest.past{border-left-color:#94a3b8;opacity:.85}
.rt-atest-head{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.rt-atest-ip{font-family:ui-monospace,Menlo,monospace;font-weight:600;font-size:12.5px;word-break:break-all}
.rt-atest-meta{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:3px;word-break:break-word}
.rt-atest-notes{font-family:ui-monospace,Menlo,monospace;font-size:11px;line-height:1.6;white-space:pre-wrap;
  word-break:break-word;background:var(--dsw-alias-bg-base);border-radius:4px;padding:5px 7px;margin-top:4px;max-height:76px;overflow:auto}
.rt-concl{display:flex;align-items:center;gap:4px;padding:6px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);
  background:var(--dsw-alias-bg-layer-2);flex-wrap:wrap}
.rt-concl-i{display:inline-flex;align-items:baseline;gap:4px;padding:2px 8px;border-radius:6px;cursor:pointer;
  border:1px solid transparent}
.rt-concl-i:hover{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1)}
.rt-concl-i.on{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-1)}
.rt-concl-i b{font-family:ui-monospace,Menlo,monospace;font-size:14px;font-weight:700}
.rt-concl-i>span{color:var(--dsw-alias-label-secondary);font-size:11.5px}
.rt-more{color:var(--dsw-alias-brand-primary);font-size:11.5px;cursor:pointer;user-select:none;margin-top:4px;display:inline-block}
.rt-more:hover{text-decoration:underline}
.rt-subtabs{display:flex;gap:4px;padding:6px 10px 0;border-bottom:1px solid var(--dsw-alias-border-l1);align-items:center}
.rt-subtab{padding:4px 10px;border-radius:6px 6px 0 0;cursor:pointer;font-size:12px;color:var(--dsw-alias-label-secondary)}
.rt-subtab.on{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);font-weight:600}
.rt-sevbar{width:3px;border-radius:2px;align-self:stretch;flex:none;margin-right:2px}
/* \u2500\u2500 \uC811\uD798 \uACC4\uCE35 \uCCB4\uACC4 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   L1 \uC811\uD798 \uD5E4\uB354 .rt-sec   : \uC804\uCCB4 \uD3ED, \uB465\uADFC \uBAA8\uC11C\uB9AC\xB7\uD14C\uB450\uB9AC \uC5C6\uC74C, \uC67C\uCABD \uC0C9 \uB9C9\uB300, \uC5B4\uB450\uC6B4 \uBC14\uD0D5 \u2014 \uD56D\uC0C1 "\uD3C9\uD3C9"\uD558\uB2E4
   L2 \uB0B4\uC6A9 \uCE74\uB4DC .rt-atest/.rt-hit/.rt-cred/.rt-evi: \uC548\uCABD\uC73C\uB85C \uB4E4\uC5EC\uC4F0\uAE30, \uD14C\uB450\uB9AC, \uB465\uADFC \uBAA8\uC11C\uB9AC \u2014 \uC138\uC6CC\uC9C4 \uB290\uB08C
   L3 \uC0C1\uC138/\uAE34 \uD14D\uC2A4\uD2B8 .rt-clip-body / .rt-evi-body : \uD14C\uB450\uB9AC \uC5C6\uC74C, \uAC00\uC7A5 \uBC1D\uC74C, \uACE0\uC815\uD3ED
   L4 \uD558\uC704 \uD56D\uBAA9 \uCEE8\uD14C\uC774\uB108 .rt-sec-body: \uC67C\uCABD \uB4E4\uC5EC\uC4F0\uAE30 + \uC138\uB85C \uC548\uB0B4\uC120, "\uC704\uC758 \uD5E4\uB354\uC5D0 \uC18D\uD55C\uB2E4"\uB97C \uD45C\uC2DC
   \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.rt-sec-wrap{margin:0}
.rt-sec{display:flex;align-items:center;gap:8px;padding:7px 12px 7px 9px;cursor:pointer;
  background:var(--dsw-alias-bg-layer-2);border-left:3px solid var(--dsw-alias-border-l2);
  border-top:1px solid var(--dsw-alias-border-l1);user-select:none;outline:none}
.rt-sec:hover{background:var(--dsw-alias-bg-layer-1)}
.rt-sec:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.rt-sec.flat{cursor:default}
.rt-sec.flat:hover{background:var(--dsw-alias-bg-layer-2)}
.rt-sec-caret{flex:none;width:11px;font-size:10px;color:var(--dsw-alias-label-secondary);text-align:center}
.rt-sec-title{font-weight:600;font-size:13px;white-space:nowrap}
.rt-sec-count{font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.rt-sec-sub{font-size:11.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rt-sec-right{margin-left:auto;font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;flex:none}
.rt-sec.t-stage{border-left-color:#8b5cf6}
.rt-sec.t-target{border-left-color:#0ea5e9}
.rt-sec.t-folder{border-left-color:#64748b}
.rt-sec.t-test{border-left-color:#10b981}
.rt-sec.t-queue{border-left-color:#f59e0b}
.rt-sec.t-past{border-left-color:#94a3b8}
.rt-sec-body{margin-left:12px;border-left:1px solid var(--dsw-alias-border-l1);padding:7px 0 3px 10px}
.rt-sec-body>.rt-atest:last-child,.rt-sec-body>.rt-hit:last-child{margin-bottom:2px}
/* \uAE34 \uD14D\uC2A4\uD2B8 \uC811\uAE30(L3): \uAE30\uBCF8 \uBBF8\uB9AC\uBCF4\uAE30 2\uC904\uC5D0 \uD398\uC774\uB4DC, \uD3BC\uCE58\uBA74 \uB192\uC774 \uC81C\uD55C \uC2A4\uD06C\uB864 */
.rt-clip{margin-top:6px}
.rt-clip-head{display:flex;align-items:center;gap:6px}
.rt-clip-label{font-size:11px;color:var(--dsw-alias-label-secondary);font-weight:600}
.rt-clip-body{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;line-height:1.65;white-space:pre-wrap;
  word-break:break-word;background:var(--dsw-alias-bg-base);border-radius:5px;padding:6px 8px;margin-top:3px}
.rt-clip:not(.open) .rt-clip-body{max-height:46px;overflow:hidden;
  -webkit-mask-image:linear-gradient(180deg,#000 55%,transparent);mask-image:linear-gradient(180deg,#000 55%,transparent)}
.rt-clip.open .rt-clip-body{max-height:340px;overflow:auto}
.rt-flow{padding:10px 12px 16px}
.rt-flow-start,.rt-flow-end{font-size:11.5px;color:var(--dsw-alias-label-secondary);padding:4px 0}
.rt-flow-end{font-weight:600;color:var(--dsw-alias-label-primary)}
.rt-flow-link{display:flex;align-items:center;gap:8px;padding:3px 0 3px 10px}
.rt-flow-arrow{color:var(--dsw-alias-border-l2);font-size:11px;flex:none}
.rt-flow-action{font-size:11.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rt-flow-action.inferred{opacity:.7;font-style:italic}
.rt-flow-node{border:1px solid var(--dsw-alias-border-l1);border-left:3px solid #10b981;border-radius:8px;
  padding:8px 11px;background:var(--dsw-alias-bg-layer-2);cursor:pointer;outline:none}
.rt-flow-node:hover{border-color:var(--dsw-alias-border-l2)}
.rt-flow-node:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.rt-flow-node.overflow{border-left-color:#94a3b8;opacity:.75}
.rt-flow-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rt-flow-idx{width:18px;height:18px;border-radius:50%;background:#10b981;color:#fff;font-size:11px;font-weight:700;
  display:inline-flex;align-items:center;justify-content:center;flex:none}
.rt-flow-node.overflow .rt-flow-idx{background:#94a3b8}
.rt-flow-name{font-weight:600;font-size:13px}
.rt-flow-pts{margin-left:auto;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;font-weight:700;color:#065f46;
  background:#a7f3d0;border:1px solid #10b98155;border-radius:10px;padding:0 8px;white-space:nowrap}
.rt-flow-pts.off{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l1)}
.rt-flow-times{font-size:11px;color:var(--dsw-alias-label-secondary)}
.rt-flow-target{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;margin-top:4px;word-break:break-all;
  color:var(--dsw-alias-label-secondary)}
.rt-flow-gain{font-size:12px;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rt-flow-detail{margin-top:7px;padding-top:7px;border-top:1px dashed var(--dsw-alias-border-l1)}
.rt-hflow-wrap{flex:1;min-height:0;display:flex;flex-direction:column;overflow:auto}
.rt-hflow{display:flex;align-items:center;gap:0;padding:16px 12px;overflow-x:auto;flex-wrap:nowrap}
.rt-hflow-item{display:flex;align-items:center;flex:none}
.rt-hflow-start,.rt-hflow-end{font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;padding:0 4px}
.rt-hflow-end{font-weight:600;color:var(--dsw-alias-label-primary)}
.rt-hflow-arrow{color:var(--dsw-alias-border-l2);padding:0 5px;font-size:13px;flex:none}
.rt-hflow-node{display:flex;align-items:center;gap:5px;border:1px solid var(--dsw-alias-border-l1);
  border-left:3px solid #10b981;border-radius:7px;padding:5px 8px;background:var(--dsw-alias-bg-layer-2);
  cursor:pointer;white-space:nowrap;outline:none}
.rt-hflow-node:hover{border-color:var(--dsw-alias-border-l2)}
.rt-hflow-node:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.rt-hflow-node.overflow{border-left-color:#94a3b8;opacity:.72}
.rt-hflow-node.open{border-color:var(--dsw-alias-brand-primary)}
.rt-hflow-pts{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;font-weight:700;color:#065f46;background:#a7f3d0;
  border-radius:8px;padding:0 6px}
.rt-hflow-node.overflow .rt-hflow-pts{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1)}
.rt-hflow-name{font-size:11.5px}
.rt-hflow-n{font-size:10.5px;color:var(--dsw-alias-label-secondary)}
.rt-rep-list{padding:10px 12px 14px}
.rt-rep-tools{display:flex;gap:6px;justify-content:flex-end;margin-bottom:8px}
.rt-rep{border:1px solid var(--dsw-alias-border-l1);border-left:3px solid #10b981;border-radius:8px;
  padding:9px 11px;margin-bottom:10px;background:var(--dsw-alias-bg-layer-2)}
.rt-rep-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rt-rep-idx{font-size:15px;color:#10b981;font-weight:700;flex:none}
.rt-rep-name{font-weight:600;font-size:13px}
.rt-rep-meta{font-size:12px;margin-top:4px;color:var(--dsw-alias-label-secondary);word-break:break-word}
.rt-rep-meta b{color:var(--dsw-alias-label-primary);font-weight:600;margin-right:2px}
.rt-rep-missing{font-size:11.5px;color:var(--dsw-alias-state-error-primary);margin-top:6px;
  border:1px dashed var(--dsw-alias-state-error-primary);border-radius:5px;padding:5px 8px}
.rt-rep-req{margin-top:7px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;overflow:hidden}
.rt-rep-req-head{display:flex;align-items:center;gap:7px;padding:4px 8px;font-size:11.5px;font-weight:600;
  background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1)}
.rt-rep-http{margin:0;padding:8px 10px;font-family:ui-monospace,Menlo,monospace;font-size:11.5px;line-height:1.6;white-space:pre-wrap;word-break:break-word;max-height:240px;overflow:auto;background:var(--dsw-alias-bg-base)}
/* \u2500\u2500 \uBCF4\uACE0\uC11C\uC758 \u201C\uC774 \uB2E8\uACC4\uB294 \uC5B4\uB514\uC11C \uB098\uC654\uB098\u201D: \uB3D9\uC791 \uB2E8\uACC4 / \uBA85\uB839 / \uC790\uACA9 \uC99D\uBA85 / \uD130\uB110 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.rt-rep-trace{margin-top:8px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:8px 10px;
  background:var(--dsw-alias-bg-base)}
.rt-rep-trace-head{display:flex;align-items:center;gap:7px;margin-bottom:5px}
.rt-rep-trace-title{font-weight:600;font-size:12.5px}
.rt-rep-trace-how{font-size:12px;color:var(--dsw-alias-label-secondary);margin-bottom:6px}
.rt-rep-step{border-left:2px solid var(--dsw-alias-border-l1);padding:2px 0 6px 9px;margin-bottom:6px}
.rt-rep-step-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.rt-rep-step-no{width:17px;height:17px;border-radius:50%;background:var(--dsw-alias-label-primary,#111);color:var(--dsw-alias-label-primary-inverted,var(--dsw-alias-bg-layer-1,#fff));
  font-size:10.5px;display:flex;align-items:center;justify-content:center;flex:none}
.rt-rep-step-title{font-weight:600;font-size:12.5px}
.rt-rep-step-detail{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:2px}
.rt-rep-step-cmd{font-size:11.5px;margin-top:4px;display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap}
.rt-rep-step-cmd .rt-mono{background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);
  border-radius:5px;padding:2px 6px;word-break:break-all}
.rt-rep-step-result{font-size:11.5px;margin-top:3px;word-break:break-word}
.rt-rep-src{margin-top:6px;padding-top:6px;border-top:1px dashed var(--dsw-alias-border-l1)}
.rt-rep-src-title{font-weight:600;font-size:12px;margin-bottom:3px}
/* \u2500\u2500 \uC804 \uAD6C\uAC04 \uACF5\uACA9 \uACBD\uB85C\uB3C4 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.rt-ap{padding:10px 12px 18px;overflow:auto}
.rt-ap-stage{margin-bottom:2px}
.rt-ap-head{display:flex;align-items:center;gap:8px;padding:7px 10px;background:var(--dsw-alias-bg-layer-2);
  border-left:4px solid #64748b;border-top:1px solid var(--dsw-alias-border-l1);border-radius:6px 6px 0 0}
.rt-ap-no{width:20px;height:20px;border-radius:5px;color:#fff;font-size:11px;font-weight:700;flex:none;
  display:inline-flex;align-items:center;justify-content:center}
.rt-ap-name{font-weight:700;font-size:13.5px}
.rt-ap-en{font-size:10px;color:var(--dsw-alias-label-secondary);letter-spacing:.3px}
.rt-ap-phase{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.rt-ap-goal{display:flex;align-items:baseline;gap:8px;padding:6px 10px 6px 9px;font-size:12px;
  border-left:4px solid #64748b;background:var(--dsw-alias-bg-layer-1)}
.rt-ap-goal-tag{font-size:10.5px;font-weight:700;border:1px solid;border-radius:4px;padding:0 5px;white-space:nowrap;flex:none}
.rt-ap-result{padding:7px 10px 3px;border-left:4px solid transparent}
.rt-ap-result-head{display:flex;align-items:center;gap:8px;margin-bottom:5px;flex-wrap:wrap}
.rt-ap-pts{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;font-weight:700;color:#065f46;background:#a7f3d0;
  border:1px solid #10b98155;border-radius:10px;padding:0 7px;white-space:nowrap}
.rt-ap-pts.off{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l1)}
/* \uC11C\uBE44\uC2A4 \uC0C1\uD55C \uB3C4\uB2EC/\uC790\uCCB4 \uC0DD\uC131\uC73C\uB85C \uBBF8\uC9D1\uACC4\uC778 \uC801\uC911: \uC810\uC218\uB97C \uD68C\uC0C9(+0)\uC73C\uB85C \uD45C\uC2DC\uD574 \uB610 \uC810\uC218\uAC00 \uC624\uB978 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC9C0 \uC54A\uAC8C \uD55C\uB2E4 */
.rt-ap-pts.uncounted{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l1)}
.rt-ap-nth{font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.rt-ap-hit{border:1px solid var(--dsw-alias-border-l1);border-left:3px solid #10b981;border-radius:6px;
  padding:6px 9px;margin-bottom:5px;background:var(--dsw-alias-bg-layer-2);cursor:pointer;outline:none}
.rt-ap-hit:hover{border-color:var(--dsw-alias-border-l2)}
.rt-ap-hit:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.rt-ap-hit.overflow{border-left-color:#94a3b8;opacity:.75}
.rt-ap-hit-head{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.rt-ap-hit-name{font-weight:600;font-size:12.5px}
.rt-ap-hit-target{font-family:ui-monospace,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-secondary);
  margin-left:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:46%}
.rt-ap-act{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:3px}
.rt-ap-act.inferred{font-style:italic;opacity:.75}
.rt-ap-none{font-size:11.5px;color:var(--dsw-alias-label-secondary);padding:2px 0 4px}
.rt-ap-trans{display:flex;align-items:center;gap:7px;padding:2px 0 2px 14px}
.rt-ap-trans-t{font-size:11px;color:var(--dsw-alias-label-secondary)}
/* \uD6A1\uC801 \uACBD\uB85C\uB3C4 */
.rt-ap-h{display:flex;align-items:stretch;padding:10px 12px 14px;overflow-x:auto;flex:1;min-height:0}
.rt-ap-col{display:flex;align-items:stretch;flex:none}
.rt-ap-col-arrow{align-self:center;color:var(--dsw-alias-border-l2);padding:0 6px;font-size:12px;flex:none}
.rt-hcol{width:228px;display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l1);
  border-top:3px solid #64748b;border-radius:7px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.rt-hcol-goal{font-size:11px;color:var(--dsw-alias-label-secondary);padding:5px 8px;line-height:1.45;
  border-bottom:1px solid var(--dsw-alias-border-l1);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rt-hcol-body{padding:6px 8px;flex:1;min-height:0;overflow:auto}
.rt-hcol-hit{display:flex;align-items:center;gap:5px;font-size:11px;margin-bottom:3px}
.rt-hcol-hit.off{opacity:.6}
.rt-hcol-pts{font-family:ui-monospace,Menlo,monospace;font-size:10.5px;font-weight:700;color:#065f46;background:#a7f3d0;
  border-radius:7px;padding:0 5px;flex:none}
.rt-hcol-hit.off .rt-hcol-pts{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2)}
.rt-hcol-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rt-hcol-none{font-size:11px;color:var(--dsw-alias-label-secondary)}
.rt-hcol-secs{display:flex;flex-wrap:wrap;gap:3px;margin-top:6px}
.rt-hcol-sec{font-size:10px;color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);
  border-radius:4px;padding:0 4px}
.rt-hcol-attck{font-family:ui-monospace,Menlo,monospace;font-size:9.5px;color:var(--dsw-alias-label-secondary);
  padding:4px 8px;border-top:1px solid var(--dsw-alias-border-l1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rt-ap-cum{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.rt-ap-sub{font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);margin:6px 0 3px}
.rt-ap-assets,.rt-ap-tunnels{display:flex;flex-direction:column;gap:3px}
.rt-ap-asset{display:flex;align-items:center;gap:6px;font-size:11.5px;padding:3px 6px;border-radius:5px;
  background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1)}
.rt-ap-tunnel{display:flex;align-items:center;gap:6px;font-size:11.5px;padding:4px 7px;border-radius:5px;
  background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-left:3px solid #f59e0b}
.rt-hcol-sub{font-size:10.5px;color:var(--dsw-alias-label-secondary);margin-bottom:2px;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;gap:5px;align-items:center}
.rt-hcol-sub.off{opacity:.6}
.rt-hit-row{display:flex;flex-wrap:wrap;align-items:center;gap:2px 7px;font-size:11.5px;padding:4px 7px;border-radius:5px;
  background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);margin-bottom:3px}
/* \uC790\uC0B0\uACFC \uB0B4\uC6A9 \uBAA8\uB450 \uC790\uB3D9 \uC904\uBC14\uAFC8: \uAE34 \uB3C4\uBA54\uC778/\uAE34 \uD328\uC2A4\uC6CC\uB4DC/\uAE34 \uACB0\uACFC\uB3C4 \uC904\uBC14\uAFC8\uD574 \uD45C\uC2DC\uD558\uACE0 \uB9D0\uC904\uC784\uC73C\uB85C \uC790\uB974\uC9C0 \uC54A\uB294\uB2E4 */
.rt-hit-asset{font-family:ui-monospace,Menlo,monospace;font-weight:600;flex:0 1 auto;max-width:100%;
  overflow-wrap:anywhere;word-break:break-word}
.rt-hit-txt{flex:1 1 100%;color:var(--dsw-alias-label-primary);line-height:1.55;
  white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
.rt-hit-txt.none{color:var(--dsw-alias-state-error-primary)}
.rt-hit-row .rt-hit-time{flex:none;margin-left:auto}
/* \uC9C1\uC811 \uB4F1\uB85D/\uC790\uCCB4 \uC0DD\uC131\uD55C \uACC4\uC815: \uD754\uC801\uC740 \uB0A8\uAE30\uB418 \uBBF8\uC9D1\uACC4, \uD589 \uC804\uCCB4\uB97C \uC5B4\uB461\uAC8C */
.rt-hit-row.self-created{opacity:.72;border-left:3px solid #ef444488}
/* \uAC19\uC740 \uC790\uC0B0 \uAC19\uC740 \uD3EC\uD2B8\uC758 \uC911\uBCF5 \uACC4\uC815/DB \uAD8C\uD55C: \uC11C\uBE44\uC2A4 \uC0C1\uD55C \uB3C4\uB2EC, \uBBF8\uC9D1\uACC4(\uD754\uC801\uB9CC \uB0A8\uAE34\uB2E4) */
.rt-hit-row.service-capped{opacity:.72;border-left:3px solid #f59e0b88}
.rt-hit-row.service-capped .rt-hit-idx{background:#f59e0b}
.rt-rep-group{margin-bottom:14px}
.rt-rep-stage{display:flex;align-items:center;gap:8px;padding:7px 10px;margin-bottom:7px;
  background:var(--dsw-alias-bg-layer-2);border-left:4px solid #64748b;border-radius:6px;
  cursor:pointer;outline:none;user-select:none}
.rt-rep-stage:hover{background:var(--dsw-alias-bg-layer-1)}
.rt-rep-stage:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.rt-rep-no{width:20px;height:20px;border-radius:5px;color:#fff;font-size:11px;font-weight:700;flex:none;
  display:inline-flex;align-items:center;justify-content:center}
.rt-rep-stage-name{font-weight:700;font-size:13px}
.rt-rep-stage-n{font-size:11px;color:var(--dsw-alias-label-secondary)}
/* \uC811\uD78C \uC0C1\uD0DC\uC5D0\uC11C\uB3C4 "\uC774 \uB2E8\uACC4\uC5D0\uC11C \uBA87 \uC810\uC744 \uB544\uB294\uC9C0" \uD55C\uB208\uC5D0 \uBCF4\uC5EC\uC57C \uD558\uBBC0\uB85C \uC810\uC218\uB97C \uD5E4\uB354\uC5D0 \uB0A8\uAE34\uB2E4 */
.rt-rep-pts{font-size:11px;font-weight:600;padding:1px 6px;border-radius:5px;border:1px solid transparent;flex:none}
.rt-rep-body{padding-left:6px}
/* \u2500\u2500 \uC9C0\uC2DD \uBCA0\uC774\uC2A4(POC/EXP) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.rt-kb-filter{display:flex;align-items:center;gap:7px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1)}
/* \uC9C0\uC2DD \uBCA0\uC774\uC2A4 \uBD84\uB958 \uAC1C\uC694: \uD55C \uC904 \uB77C\uBCA8, \uD55C \uBC88 \uB204\uB974\uBA74 \uADF8 \uBD84\uB958\uB85C \uD544\uD130\uB41C\uB2E4 */
.rt-kb-cats{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1)}
/* \uC9C0\uC2DD \uBCA0\uC774\uC2A4 \uADF8\uB8F9 \uD5E4\uB354(\uBD84\uB958\uBCC4 \uADF8\uB8F9\uC77C \uB54C \uADF8\uB8F9\uB9C8\uB2E4 \uD558\uB098) */
.rt-kb-cat{display:flex;align-items:center;gap:7px;padding:7px 10px;background:var(--dsw-alias-bg-layer-2);
  border-bottom:1px solid var(--dsw-alias-border-l1);position:sticky;top:0;z-index:1}
.rt-kb-cat-name{font-weight:600;font-size:12.5px}
/* \uC2A4\uD0AC \uC0AC\uC6A9 \uAC00\uB2A5\uC131 \uBC30\uC9C0(\uC2A4\uD0AC \uB77C\uC774\uBE0C\uB7EC\uB9AC \uD0ED) */
.rt-avail{display:inline-block;padding:0 5px;border-radius:4px;font-size:10.5px;white-space:nowrap;
  border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary)}
.rt-avail-available{color:#10b981;border-color:#10b98155;background:#10b9811a}
.rt-avail-broken{color:#ef4444;border-color:#ef444455;background:#ef44441a}
.rt-avail-unknown{color:#94a3b8;border-color:#94a3b855;background:#94a3b81a}
/* \uBC84\uC804 / \uC5C5\uB370\uC774\uD2B8 \uBAA8\uB2EC */
.rt-modal{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center}
.rt-modal-box{width:min(560px,92vw);max-height:80vh;overflow:auto;background:var(--dsw-alias-bg-layer-1);
  border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:14px 16px;font-size:12.5px;line-height:1.7;
  box-shadow:0 18px 48px rgba(0,0,0,.35);color:var(--dsw-alias-label-primary)}
.rt-modal-box .rt-kv b{min-width:76px}
.rt-kb-check{display:flex;align-items:center;gap:5px;font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;cursor:pointer}
.rt-kb{border:1px solid var(--dsw-alias-border-l1);border-radius:7px;margin:0 0 8px;overflow:hidden;
  background:var(--dsw-alias-bg-layer-2)}
.rt-kb.open{border-color:var(--dsw-alias-brand-primary)}
.rt-kb-head{display:flex;align-items:center;gap:7px;padding:7px 9px;cursor:pointer;outline:none;flex-wrap:wrap}
.rt-kb-head:hover{background:var(--dsw-alias-bg-layer-1)}
.rt-kb-head:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.rt-kb-title{font-weight:600;font-size:12.5px;overflow-wrap:anywhere}
.rt-kb-kind{font-size:10px;font-weight:700;letter-spacing:.4px;padding:1px 5px;border-radius:4px;
  color:#fff;background:#64748b;flex:none}
.rt-kb-kind.k-exp{background:#ef4444}
.rt-kb-kind.k-poc{background:#f59e0b}
.rt-kb-kind.k-template{background:#8b5cf6}
.rt-kb-kind.k-script{background:#0ea5e9}
.rt-kb-kind.k-payload{background:#10b981}
.rt-kb-sub{font-size:11px;color:var(--dsw-alias-label-secondary);padding:0 9px 7px;overflow-wrap:anywhere}
.rt-kb-body{padding:0 9px 9px}
.rt-kb-actions{display:flex;gap:6px;margin:7px 0}
.rt-kb-body .rt-kv span{overflow-wrap:anywhere;word-break:break-word}
/* \uC774 PC nuclei \uD15C\uD50C\uB9BF \uC801\uC911: \uACBD\uB85C\uAC00 \uC804\uBD80 \uBCF4\uC5EC\uC57C \uD55C\uB2E4(\uBA85\uB839\uC73C\uB85C \uBCF5\uC0AC\uD574 \uBC14\uB85C \uC2E4\uD589) */
.rt-kb-tpl{margin-top:12px;border-top:1px dashed var(--dsw-alias-border-l1);padding-top:8px}
.rt-kb-tpl-row{display:flex;align-items:center;gap:7px;font-size:11.5px;padding:3px 7px;border-radius:5px;
  background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);margin-bottom:3px}
.rt-kb-tpl-path{flex:0 1 auto;font-weight:600;overflow-wrap:anywhere}
.rt-kb-tpl-name{flex:1 1 auto;min-width:0;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.rt-md{flex:1;overflow:auto;margin:0;padding:14px 16px;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;
  line-height:1.65;white-space:pre-wrap;word-break:break-word;background:var(--dsw-alias-bg-base)}
.rt-weblink{display:block;font-size:11.5px;margin-top:1px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rt-shots{margin:8px 0 4px;padding:7px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;
  background:var(--dsw-alias-bg-layer-1)}
.rt-shots-head{display:flex;align-items:baseline;gap:8px;font-size:11.5px;margin-bottom:6px}
.rt-shots-n{color:var(--dsw-alias-label-secondary)}
.rt-shot-row{display:flex;gap:8px;flex-wrap:wrap}
.rt-shot{display:flex;flex-direction:column;gap:3px;max-width:220px}
.rt-shot-thumb{border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:#0b1020;
  object-fit:contain;display:block;width:auto;max-width:216px}
.rt-shot-loading{display:flex;align-items:center;justify-content:center;width:150px;font-size:11px;
  color:var(--dsw-alias-label-secondary)}
.rt-shot-cap{display:flex;align-items:center;gap:5px;font-size:10.5px;overflow-wrap:anywhere}
.rt-shot-label{color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:170px}
.rt-shot-zoom{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.82);display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:10px;cursor:zoom-out;padding:18px}
.rt-shot-zoom img{max-width:96vw;max-height:86vh;border-radius:6px;box-shadow:0 18px 48px rgba(0,0,0,.5)}
.rt-shot-zoom-cap{color:#e5e7eb;font-size:12px;text-align:center;max-width:90vw;overflow-wrap:anywhere}`;
  const isFullWindow = () => {
    try {
      return String(window.location.hash || "") === "#redteam-full";
    } catch {
      return false;
    }
  };
  const api = (req) => fetch(apiUrl("/redteam/api"), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...req.op === "ordinaryInstall" || req.op === "manageEngagements" ? { "x-purge-action": req.op } : {}
    },
    body: JSON.stringify(req)
  }).then(async (res) => {
    const text = await res.text().catch(() => "");
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      return {
        ok: false,
        error: res.status + " non-json: " + String(text).slice(0, 120)
      };
    }
    if (!res.ok) {
      return Object.assign({}, data || {}, {
        ok: false,
        error: data && (data.error || data.message) || res.status + " " + res.statusText
      });
    }
    return data;
  });
  let ui = { open: true, tab: "assets" };
  const subs = /* @__PURE__ */ new Set();
  const setUI = (patch) => {
    ui = Object.assign({}, ui, patch);
    const snap = Object.assign({}, ui);
    for (const f of Array.from(subs)) {
      try {
        f(snap);
      } catch {
      }
    }
  };
  let dockWidthTag = null;
  const setDockWidth = () => {
  };
  const useUI = () => {
    const [st, setSt] = import_react2.default.useState(() => Object.assign({}, ui));
    import_react2.default.useEffect(() => {
      const f = (snap) => setSt(Object.assign({}, snap || ui));
      subs.add(f);
      setSt(Object.assign({}, ui));
      return () => {
        subs.delete(f);
      };
    }, []);
    return st;
  };
  const POC_CAT_NAME = {
    rce: "\uC6D0\uACA9 \uBA85\uB839 \uC2E4\uD589",
    deserialization: "\uC5ED\uC9C1\uB82C\uD654",
    "file-upload": "\uD30C\uC77C \uC5C5\uB85C\uB4DC getshell",
    sqli: "SQL \uC778\uC81D\uC158",
    unauthorized: "\uBE44\uC778\uAC00 \uC811\uADFC",
    "auth-bypass": "\uC778\uC99D \uC6B0\uD68C / \uAD8C\uD55C \uC6B0\uD68C",
    "weak-password": "\uC57D\uD55C \uBE44\uBC00\uBC88\uD638 / \uBE0C\uB8E8\uD2B8\uD3EC\uC2A4",
    ssrf: "SSRF",
    xxe: "XXE",
    "path-traversal": "\uB514\uB809\uD130\uB9AC \uD2B8\uB798\uBC84\uC124 / \uC784\uC758 \uD30C\uC77C \uC77D\uAE30",
    "info-leak": "\uC815\uBCF4 \uC720\uCD9C",
    privesc: "\uAD8C\uD55C \uC0C1\uC2B9 / \uD6A1\uC801",
    tunnel: "\uD130\uB110 / \uD504\uB85D\uC2DC",
    other: "\uAE30\uD0C0"
  };
  const POC_CAT_ORDER = Object.keys(POC_CAT_NAME);
  const ROLE_LABEL = {
    plan: "\uC8FC \uC138\uC158(\uC9C0\uD718)",
    recon: "\uC815\uBCF4 \uC218\uC9D1",
    assess: "\uC790\uC0B0 \uC815\uB9AC",
    "vuln-scan": "\uCDE8\uC57D\uC810 \uBC1C\uACAC",
    exploit: "\uCDE8\uC57D\uC810 \uC775\uC2A4\uD50C\uB85C\uC787",
    internal: "\uB0B4\uBD80\uB9DD \uCE68\uD22C"
  };
  const fmt = (s) => s ? String(s).replace("T", " ").slice(0, 16) : "\u2014";
  const shotCache = /* @__PURE__ */ new Map();
  const shotLoading = /* @__PURE__ */ new Map();
  const shotSrc = (eng, id) => shotCache.get(eng + ":" + id) || null;
  const loadShot = (eng, id) => {
    const key = eng + ":" + id;
    if (shotCache.has(key) || shotLoading.has(key)) return;
    const p = api({ op: "shotData", engagement: eng, id }).then((r) => {
      shotCache.set(
        key,
        r && r.base64 ? "data:" + (r.mime || "image/png") + ";base64," + r.base64 : ""
      );
      shotLoading.delete(key);
      const snap = Object.assign({}, ui);
      for (const f of Array.from(subs)) {
        try {
          f(snap);
        } catch {
        }
      }
    }).catch(() => {
      shotLoading.delete(key);
    });
    shotLoading.set(key, p);
  };
  const SHOT_KIND = {
    screenshot: "\uD604\uC7A5 \uC2A4\uD06C\uB9B0\uC0F7",
    card: "\uAE30\uB85D\uC5D0\uC11C \uC0DD\uC131\uD55C \uC99D\uAC70 \uBC1C\uCDCC"
  };
  const ShotImage = ({ eng, shot, height }) => {
    const [zoom, setZoom] = import_react2.default.useState(false);
    const src = shotSrc(eng, shot.id);
    if (src === null) {
      loadShot(eng, shot.id);
    }
    const card = shot.kind === "card";
    return h2(
      "div",
      { className: "rt-shot" },
      src === null ? h2(
        "div",
        {
          className: "rt-shot-thumb rt-shot-loading",
          style: { height: (height || 96) + "px" }
        },
        "\uBD88\uB7EC\uC624\uB294 \uC911\u2026"
      ) : h2("img", {
        className: "rt-shot-thumb",
        src,
        alt: shot.label || "\uC99D\uAC70 " + shot.id,
        style: { height: (height || 96) + "px", cursor: "zoom-in" },
        onClick: () => setZoom(true)
      }),
      h2(
        "div",
        { className: "rt-shot-cap" },
        h2(
          "span",
          {
            className: "rt-tag " + (card ? "rt-tag-warn" : "rt-tag-live"),
            title: card ? "\uB2F9\uC77C \uAE30\uB85D\uC5D0\uC11C \uC0DD\uC131\uD55C \uC99D\uAC70 \uBC1C\uCDCC\uC774\uBA70 \uD604\uC7A5 \uC2A4\uD06C\uB9B0\uC0F7\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uBCF4\uACE0\uC11C\uC5D0\uB3C4 \uAC19\uC740 \uD45C\uAE30\uAC00 \uB4E4\uC5B4\uAC11\uB2C8\uB2E4" : "\uD604\uC7A5 \uC2A4\uD06C\uB9B0\uC0F7"
          },
          SHOT_KIND[shot.kind] || shot.kind || "\uC99D\uAC70"
        ),
        h2(
          "span",
          { className: "rt-shot-label", title: shot.label || shot.note || "" },
          shot.label || shot.target || "#" + shot.id
        )
      ),
      zoom ? h2(
        "div",
        { className: "rt-shot-zoom", onClick: () => setZoom(false) },
        h2("img", { src, alt: shot.label || "" }),
        h2(
          "div",
          { className: "rt-shot-zoom-cap" },
          (shot.label || shot.target || "") + (card ? " \xB7 \uB2F9\uC77C \uAE30\uB85D\uC5D0\uC11C \uC0DD\uC131(\uD604\uC7A5 \uC2A4\uD06C\uB9B0\uC0F7 \uC544\uB2D8)" : "") + (shot.captured_at ? " \xB7 " + fmt(shot.captured_at) : "") + " \xB7 \uC544\uBB34 \uACF3\uC774\uB098 \uD074\uB9AD\uD558\uBA74 \uB2EB\uD799\uB2C8\uB2E4"
        )
      ) : null
    );
  };
  const ShotStrip = ({ eng, shots, total, title }) => {
    const list = shots || [];
    if (list.length === 0) return null;
    return h2(
      "div",
      { className: "rt-shots" },
      h2(
        "div",
        { className: "rt-shots-head" },
        h2("b", null, title || "\uC99D\uAC70 \uC2A4\uD06C\uB9B0\uC0F7"),
        h2(
          "span",
          { className: "rt-shots-n" },
          "\uD45C\uC2DC " + list.length + "\uC7A5" + (total && total > list.length ? "(\uD574\uB2F9 \uC810\uC218 \uD56D\uBAA9 \uCD1D " + total + "\uC7A5, \uB300\uD45C \uC774\uBBF8\uC9C0\uB9CC \uD45C\uC2DC)" : "")
        )
      ),
      h2(
        "div",
        { className: "rt-shot-row" },
        list.map(
          (sh) => h2(ShotImage, { key: "sh" + sh.id, eng, shot: sh })
        )
      )
    );
  };
  const fmtShort = (s) => {
    const t = String(s || "").replace("T", " ");
    return t.length >= 16 ? t.slice(5, 16) : t || "\u2014";
  };
  const provLabel = (p) => p === "passive" ? "\uC218\uB3D9" : p === "active" ? "\uB2A5\uB3D9" : "\uC54C \uC218 \uC5C6\uC74C";
  const clickable = (onActivate, options = {}) => {
    const props = {
      role: "button",
      tabIndex: 0,
      onClick: onActivate,
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate(e);
        }
      }
    };
    if (options.label !== void 0)
      props["aria-label"] = String(options.label);
    if (options.expanded !== void 0)
      props["aria-expanded"] = options.expanded ? "true" : "false";
    return props;
  };
  const copyText = async (text) => {
    const value = text === void 0 || text === null ? "" : String(text);
    if (value === "") return false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch (e) {
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const okFlag = document.execCommand("copy");
      document.body.removeChild(ta);
      return okFlag === true;
    } catch (e) {
      return false;
    }
  };
  const copyWithFeedback = async (text, label, onResult) => {
    const okFlag = await copyText(text);
    const message = okFlag ? "\uBCF5\uC0AC\uB428: " + label : "\uBCF5\uC0AC \uC2E4\uD328(\uBE0C\uB77C\uC6B0\uC800\uAC00 \uD074\uB9BD\uBCF4\uB4DC\uB97C \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC74C) \u2014 \uD14D\uC2A4\uD2B8\uB97C \uC9C1\uC811 \uC120\uD0DD\uD574 \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694";
    if (typeof onResult === "function") onResult(okFlag, message);
    return okFlag;
  };
  function ProvTag(props) {
    if (!props.p) return h2("span", { className: "rt-tag" }, "\uC54C \uC218 \uC5C6\uC74C");
    return h2(
      "span",
      { className: "rt-tag rt-tag-" + props.p },
      provLabel(props.p)
    );
  }
  const TEST_LABEL = {
    untested: "\uBBF8\uD14C\uC2A4\uD2B8",
    testing: "\uD14C\uC2A4\uD2B8 \uC911",
    tested: "\uD14C\uC2A4\uD2B8 \uC644\uB8CC",
    blocked: "\uCC28\uB2E8\uB428",
    abandoned: "\uD3EC\uAE30",
    no_surface: "\uACF5\uACA9 \uD45C\uBA74 \uC5C6\uC74C"
  };
  const PRI_LABEL = { high: "\uB192\uC74C", medium: "\uBCF4\uD1B5", low: "\uB0AE\uC74C" };
  function PriTag(props) {
    if (!props.p) return h2("span", { className: "rt-tag" }, "\uBBF8\uD3C9\uAC00");
    return h2(
      "span",
      { className: "rt-pri rt-pri-" + props.p, title: props.title || "" },
      PRI_LABEL[props.p] || props.p
    );
  }
  function TestTag(props) {
    const st = props.s || "untested";
    return h2(
      "span",
      { className: "rt-test rt-test-" + st },
      TEST_LABEL[st] || st
    );
  }
  function AssetsTab(props) {
    const eng = props.engagement;
    const snapshot = props.snapshot;
    const refreshKey = props.refreshKey || 0;
    const onRefresh = props.onRefresh;
    const [view, setView] = import_react2.default.useState("list");
    const [cidr, setCidr] = import_react2.default.useState(null);
    const [q, setQ] = import_react2.default.useState("");
    const [qApplied, setQApplied] = import_react2.default.useState("");
    const [service, setService] = import_react2.default.useState("");
    const [port, setPort] = import_react2.default.useState("");
    const [prov, setProv] = import_react2.default.useState("");
    const [testStatus, setTestStatus] = import_react2.default.useState("");
    const [priority, setPriority] = import_react2.default.useState("");
    const [scope, setScope] = import_react2.default.useState("");
    const [assetState, setAssetState] = import_react2.default.useState("");
    const [sort, setSort] = import_react2.default.useState("priority");
    const [showAll, setShowAll] = import_react2.default.useState(null);
    const [state, setState] = import_react2.default.useState({
      loading: false,
      error: null,
      total: 0,
      items: []
    });
    const [domains, setDomains] = import_react2.default.useState(null);
    const [web, setWeb] = import_react2.default.useState(null);
    const [openId, setOpenId] = import_react2.default.useState(null);
    const [detail, setDetail] = import_react2.default.useState(null);
    const sideCollapse = useCollapse("assets-side:" + eng);
    const seq = import_react2.default.useRef(0);
    const onData = props.onData;
    import_react2.default.useEffect(() => {
      if (!eng) return;
      const my = ++seq.current;
      setState((s) => Object.assign({}, s, { loading: true, error: null }));
      api({
        op: "assets",
        engagement: eng,
        cidr: cidr || void 0,
        q: qApplied || void 0,
        service: service || void 0,
        port: port || void 0,
        provenance: prov || void 0,
        test_status: testStatus || void 0,
        priority: priority || void 0,
        scope: scope || void 0,
        state: assetState || void 0,
        sort,
        limit: 400
      }).then(
        (r) => {
          if (my !== seq.current) return;
          if (!r || r.ok === false) {
            setState({
              loading: false,
              error: r && r.error || "\uC870\uD68C \uC2E4\uD328",
              total: 0,
              items: []
            });
            return;
          }
          setState({
            loading: false,
            error: null,
            total: r.total,
            items: r.items || []
          });
          if (onData) onData();
        },
        (e) => {
          if (my === seq.current)
            setState({
              loading: false,
              error: String(e && e.message || e),
              total: 0,
              items: []
            });
        }
      );
    }, [
      eng,
      cidr,
      qApplied,
      service,
      port,
      prov,
      testStatus,
      priority,
      scope,
      assetState,
      sort,
      refreshKey
    ]);
    import_react2.default.useEffect(() => {
      if (!eng || view !== "domain") return;
      setDomains(null);
      api({ op: "domains", engagement: eng, cidr: cidr || void 0 }).then(
        (r) => setDomains(r && r.items || []),
        () => setDomains([])
      );
    }, [eng, view, cidr, refreshKey]);
    import_react2.default.useEffect(() => {
      if (!eng || view !== "web") return;
      setWeb(null);
      api({ op: "web", engagement: eng, cidr: cidr || void 0 }).then(
        (r) => setWeb(r && r.items || []),
        () => setWeb([])
      );
    }, [eng, view, cidr, refreshKey]);
    const toggleRow = (id) => {
      if (openId === id) {
        setOpenId(null);
        setDetail(null);
        return;
      }
      setOpenId(id);
      setDetail(null);
      api({ op: "asset", engagement: eng, id }).then(
        (r) => {
          if (r && r.ok && r.asset) setDetail(r.asset);
        },
        () => {
        }
      );
    };
    const segs = snapshot && snapshot.segments || [];
    const sideChildren = [];
    sideChildren.push(
      h2(
        "div",
        Object.assign(
          {
            key: "all",
            className: "rt-seg" + (cidr === null && view !== "testing" ? " on" : "")
          },
          clickable(
            () => {
              setView("list");
              setCidr(null);
            },
            {
              label: "\uC804\uCCB4 /24 \uB300\uC5ED",
              expanded: cidr === null && view !== "testing"
            }
          )
        ),
        h2("div", { className: "rt-seg-cidr" }, "\uC804\uCCB4 /24 \uB300\uC5ED"),
        h2("div", { className: "rt-seg-meta" }, segs.length + "\uAC1C \uB300\uC5ED")
      )
    );
    sideChildren.push(
      h2(
        "div",
        Object.assign(
          {
            key: "testing",
            className: "rt-seg" + (view === "testing" ? " on" : ""),
            title: "\uC2E4\uD589 \uC911\uC778 \uC2A4\uCE94 / \uD0D0\uC9C0\uC640 \uC9C4\uD589\uB960(5\uCD08 \uC790\uB3D9 \uC0C8\uB85C\uACE0\uCE68)"
          },
          clickable(
            () => {
              setView("testing");
              setCidr(null);
            },
            { label: "\uD604\uC7AC \uD14C\uC2A4\uD2B8", expanded: view === "testing" }
          )
        ),
        h2(
          "div",
          {
            className: "rt-seg-cidr",
            style: { display: "flex", alignItems: "baseline", gap: 5 }
          },
          h2(
            "span",
            {
              className: "rt-scope rt-scope-testing",
              title: "\uD604\uC7AC \uD14C\uC2A4\uD2B8(\uB0B4\uBD80\uB9DD\uB3C4 \uC678\uBD80\uB9DD\uB3C4 \uC544\uB2D8)"
            },
            "\uD604\uC7AC"
          ),
          h2("span", { style: { flex: 1 } }, "\uD604\uC7AC \uD14C\uC2A4\uD2B8")
        ),
        h2("div", { className: "rt-seg-meta" }, "\uC2E4\uD589 \uC911\uC778 \uC2A4\uCE94\uACFC \uD0D0\uC9C0")
      )
    );
    const segBlock = (title, list, kind) => {
      const open = sideCollapse.isOpen("scope:" + kind, true);
      const toggle = sideCollapse.toggle("scope:" + kind, true);
      const out = [
        h2(
          "div",
          {
            key: "h" + kind,
            className: "rt-sidehead rt-sidehead-btn",
            role: "button",
            tabIndex: 0,
            "aria-expanded": open ? "true" : "false",
            title: (open ? "\uC774 \uADF8\uB8F9 \uC811\uAE30" : "\uC774 \uADF8\uB8F9 \uD3BC\uCE58\uAE30") + "(\uC790\uC0B0 \uBAA9\uB85D\uC73C\uB85C\uB3C4 \uC804\uD658)",
            onClick: () => {
              setView("list");
              toggle();
            },
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setView("list");
                toggle(e);
              }
            }
          },
          h2("span", { className: "rt-sec-caret" }, open ? "\u25BE" : "\u25B8"),
          h2(
            "span",
            { className: "rt-scope rt-scope-" + kind },
            kind === "internal" ? "\uB0B4\uBD80\uB9DD" : "\uC678\uBD80\uB9DD"
          ),
          h2("span", null, title + " \xB7 " + list.length + "\uAC1C /24 \uB300\uC5ED"),
          h2("span", { className: "rt-spacer" }),
          h2(
            "span",
            { style: { fontWeight: 400 } },
            list.reduce((n, x) => n + (x.assets || 0), 0) + "\uAC1C \uC790\uC0B0"
          )
        )
      ];
      if (!open) return out;
      for (const s of list) {
        out.push(
          h2(
            "div",
            Object.assign(
              {
                key: s.cidr,
                className: "rt-seg" + (cidr === s.cidr ? " on" : ""),
                title: (s.org || "\uC18C\uC720 \uBD88\uBA85") + " \xB7 \uD65C\uC131 " + (s.live || 0) + "/" + (s.assets || 0) + "\uB300"
              },
              clickable(
                () => {
                  setView("list");
                  setCidr(s.cidr);
                },
                {
                  label: "/24 \uB300\uC5ED \uD544\uD130 " + s.cidr,
                  expanded: cidr === s.cidr && view !== "testing"
                }
              )
            ),
            h2(
              "div",
              {
                className: "rt-seg-cidr",
                style: { display: "flex", alignItems: "baseline", gap: 5 }
              },
              h2(
                "span",
                { className: "rt-scope rt-scope-" + kind },
                kind === "internal" ? "\uB0B4" : "\uC678"
              ),
              h2("span", { style: { flex: 1 } }, s.cidr),
              h2(
                "span",
                {
                  className: "rt-seg-meta",
                  style: { margin: 0, whiteSpace: "nowrap" }
                },
                s.assets + "\uB300"
              )
            )
          )
        );
      }
      return out;
    };
    const segExternal = segs.filter((x) => x.scope !== "internal");
    const segInternal = segs.filter((x) => x.scope === "internal");
    if (segExternal.length)
      sideChildren.push(...segBlock("\uC678\uBD80\uB9DD \uC790\uC0B0", segExternal, "external"));
    if (segInternal.length)
      sideChildren.push(...segBlock("\uB0B4\uBD80\uB9DD \uC790\uC0B0", segInternal, "internal"));
    const side = h2("div", { className: "rt-side" }, sideChildren);
    const toolbar = h2(
      "div",
      { className: "rt-toolbar" },
      h2("input", {
        className: "rt-input",
        style: { flex: "1 1 150px" },
        placeholder: "IP / \uB3C4\uBA54\uC778 / \uD551\uAC70\uD504\uB9B0\uD2B8 \uAC80\uC0C9 (Enter)",
        value: q,
        onChange: (e) => setQ(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter") setQApplied(q);
        }
      }),
      h2(
        "button",
        { className: "rt-btn", onClick: () => setQApplied(q) },
        "\uAC80\uC0C9"
      ),
      h2("input", {
        className: "rt-input",
        style: { width: "78px" },
        placeholder: "\uC11C\uBE44\uC2A4",
        value: service,
        onChange: (e) => setService(e.target.value)
      }),
      h2("input", {
        className: "rt-input",
        style: { width: "60px" },
        placeholder: "\uD3EC\uD2B8",
        value: port,
        onChange: (e) => setPort(e.target.value)
      }),
      h2(
        "select",
        {
          className: "rt-input",
          value: scope,
          onChange: (e) => setScope(e.target.value)
        },
        h2("option", { value: "" }, "\uB0B4\uC678\uBD80 \uBB34\uAD00"),
        h2("option", { value: "external" }, "\uC678\uBD80\uB9DD \uC790\uC0B0\uB9CC"),
        h2("option", { value: "internal" }, "\uB0B4\uBD80\uB9DD \uC790\uC0B0\uB9CC")
      ),
      h2(
        "select",
        {
          className: "rt-input",
          value: prov,
          onChange: (e) => setProv(e.target.value),
          title: "\uD3EC\uD2B8 \uCD9C\uCC98\uB85C \uD544\uD130(\uBAA9\uB85D\uC5D0\uB294 \uB354 \uC774\uC0C1 \uBCC4\uB3C4 \uC5F4\uB85C \uB098\uC624\uC9C0 \uC54A\uACE0 \uC0C1\uC138\uC5D0\uC11C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4)"
        },
        h2("option", { value: "" }, "\uCD9C\uCC98 \uBB34\uAD00"),
        h2("option", { value: "passive" }, "\uC218\uB3D9\uB9CC"),
        h2("option", { value: "active" }, "\uB2A5\uB3D9\uB9CC")
      ),
      h2(
        "select",
        {
          className: "rt-input",
          value: priority,
          onChange: (e) => setPriority(e.target.value)
        },
        h2("option", { value: "" }, "\uACF5\uB7B5 \uB09C\uC774\uB3C4 \uC804\uCCB4"),
        h2("option", { value: "high" }, "\uC26C\uC6C0(\uB192\uC74C)"),
        h2("option", { value: "medium" }, "\uBCF4\uD1B5(\uC911\uAC04)"),
        h2("option", { value: "low" }, "\uC5B4\uB824\uC6C0(\uB0AE\uC74C)")
      ),
      h2(
        "select",
        {
          className: "rt-input",
          value: testStatus,
          onChange: (e) => setTestStatus(e.target.value)
        },
        h2("option", { value: "" }, "\uD14C\uC2A4\uD2B8 \uC0C1\uD0DC \uBB34\uAD00"),
        h2("option", { value: "untested" }, "\uBBF8\uD14C\uC2A4\uD2B8"),
        h2("option", { value: "testing" }, "\uD14C\uC2A4\uD2B8 \uC911"),
        h2("option", { value: "tested" }, "\uD14C\uC2A4\uD2B8 \uC644\uB8CC"),
        h2("option", { value: "blocked" }, "\uCC28\uB2E8\uB428"),
        h2("option", { value: "abandoned" }, "\uD3EC\uAE30"),
        h2("option", { value: "no_surface" }, "\uACF5\uACA9 \uD45C\uBA74 \uC5C6\uC74C")
      ),
      h2("div", { className: "rt-spacer" }),
      h2(
        "button",
        {
          className: "rt-btn",
          title: "\uC2A4\uB0C5\uC0F7\uACFC \uD604\uC7AC \uBDF0 \uB370\uC774\uD130\uB97C \uB2E4\uC2DC \uAC00\uC838\uC635\uB2C8\uB2E4",
          onClick: () => {
            if (onRefresh) onRefresh();
          }
        },
        "\uC0C8\uB85C\uACE0\uCE68"
      ),
      h2(
        "button",
        {
          className: "rt-btn" + (view === "list" ? " rt-btn-primary" : ""),
          onClick: () => setView("list")
        },
        "\uBAA9\uB85D"
      ),
      h2(
        "button",
        {
          className: "rt-btn" + (view === "timeline" ? " rt-btn-primary" : ""),
          title: "\uBC1C\uACAC \uC2DC\uAC01 \uAE30\uC900\uC73C\uB85C \uC790\uC0B0 \uBCF4\uAE30(\uC5B8\uC81C \uBC1C\uACAC\uD588\uACE0 \uC5B4\uB290 \uB0A0 \uC5BC\uB9C8\uB098 \uBAA8\uC558\uB294\uC9C0)",
          onClick: () => setView("timeline")
        },
        "\uBC1C\uACAC \uC2DC\uAC01"
      ),
      h2(
        "button",
        {
          className: "rt-btn" + (view === "domain" ? " rt-btn-primary" : ""),
          onClick: () => setView("domain")
        },
        "\uB3C4\uBA54\uC778"
      ),
      h2(
        "button",
        {
          className: "rt-btn" + (view === "web" ? " rt-btn-primary" : ""),
          onClick: () => setView("web")
        },
        "Web"
      )
    );
    const tests = snapshot && snapshot.tests || {};
    const snapStats = snapshot && snapshot.stats || {};
    const noFilter = !testStatus && !priority && !scope && !prov && !assetState && !cidr;
    const conclItem = (key, label, value, active, onClick) => h2(
      "span",
      Object.assign(
        {
          key,
          className: "rt-concl-i" + (active ? " on" : ""),
          title: "\uD074\uB9AD\uD558\uBA74 \uD544\uD130 / \uB2E4\uC2DC \uD074\uB9AD\uD558\uBA74 \uD574\uC81C"
        },
        clickable(onClick, {
          label: "\u201C" + label + "\u201D\uB85C \uD544\uD130(" + (value || 0) + ")",
          expanded: active
        })
      ),
      h2("b", null, String(value || 0)),
      h2("span", null, label)
    );
    const toggleTest = (v) => {
      setTestStatus((cur) => cur === v ? "" : v);
      setAssetState("");
    };
    const conclusion = h2(
      "div",
      { className: "rt-concl" },
      conclItem("all", "\uAC1C \uC790\uC0B0", snapStats.assets, noFilter, () => {
        setTestStatus("");
        setPriority("");
        setScope("");
        setProv("");
        setAssetState("");
        setCidr(null);
      }),
      conclItem(
        "live",
        "\uD65C\uC131",
        snapStats.liveAssets,
        assetState === "live",
        () => {
          setAssetState((v) => v === "live" ? "" : "live");
          setTestStatus("");
        }
      ),
      conclItem(
        "untested",
        "\uB300\uAE30",
        tests.untested,
        testStatus === "untested",
        () => toggleTest("untested")
      ),
      conclItem(
        "testing",
        "\uD14C\uC2A4\uD2B8 \uC911",
        tests.testing,
        testStatus === "testing",
        () => toggleTest("testing")
      ),
      conclItem(
        "tested",
        "\uC644\uB8CC",
        tests.tested,
        testStatus === "tested",
        () => toggleTest("tested")
      ),
      conclItem(
        "giveup",
        "\uD3EC\uAE30",
        (tests.abandoned || 0) + (tests.blocked || 0),
        testStatus === "abandoned,blocked",
        () => toggleTest("abandoned,blocked")
      ),
      h2("div", { className: "rt-spacer" }),
      h2(
        "select",
        {
          className: "rt-input",
          value: sort,
          onChange: (e) => setSort(e.target.value),
          title: "\uBAA9\uB85D \uC815\uB82C \uBC29\uC2DD"
        },
        h2("option", { value: "priority" }, "\uC815\uB82C: \uACF5\uB7B5 \uB09C\uC774\uB3C4 \uC21C"),
        h2("option", { value: "todo" }, "\uC815\uB82C: \uB300\uAE30 \uC6B0\uC120"),
        h2("option", { value: "discovered" }, "\uC815\uB82C: \uCD5C\uADFC \uBC1C\uACAC \uC6B0\uC120"),
        h2("option", { value: "ports" }, "\uC815\uB82C: \uD3EC\uD2B8 \uB9CE\uC740 \uC21C"),
        h2("option", { value: "ip" }, "\uC815\uB82C: IP \uC21C")
      )
    );
    const head = h2(
      "div",
      { className: "rt-row head" },
      h2("span", null, "IP"),
      h2("span", null, "\uACF5\uB7B5"),
      h2("span", null, "\uD14C\uC2A4\uD2B8 \uC0C1\uD0DC"),
      h2("span", null, "\uC5F4\uB9B0 \uD3EC\uD2B8 / \uC11C\uBE44\uC2A4"),
      h2("span", null, "\uD551\uAC70\uD504\uB9B0\uD2B8")
    );
    const rowNodes = [];
    for (const it of state.items) {
      const openPorts = it.ports.filter((p) => p.state === "open");
      const portText = openPorts.map((p) => p.port + (p.service ? "/" + p.service : "")).join(", ") || "\u2014";
      const fpText = it.fingerprints.map(
        (f) => [f.vendor, f.product, f.version].filter(Boolean).join(" ")
      ).join(" / ") || "\u2014";
      const shownPorts = openPorts.slice(0, 3).map((p) => p.port + (p.service ? "/" + p.service : "")).join(", ");
      const morePorts = openPorts.length > 3 ? " +" + (openPorts.length - 3) : "";
      rowNodes.push(
        h2(
          "div",
          Object.assign(
            {
              key: "r" + it.id,
              className: "rt-row"
            },
            clickable(() => toggleRow(it.id), {
              label: "\uC790\uC0B0 \uD3BC\uCE58\uAE30 " + it.ip,
              expanded: openId === it.id
            })
          ),
          h2(
            "span",
            {
              className: "rt-mono",
              style: {
                display: "flex",
                alignItems: "baseline",
                gap: 4,
                flexWrap: "wrap"
              }
            },
            h2(
              "span",
              {
                className: "rt-scope rt-scope-" + (it.scope === "internal" ? "internal" : "external")
              },
              it.scope === "internal" ? "\uB0B4" : "\uC678"
            ),
            h2("span", {
              title: it.state === "live" ? "\uD65C\uC131" : String(it.state),
              style: {
                width: 7,
                height: 7,
                borderRadius: "50%",
                flex: "none",
                marginTop: 4,
                background: it.state === "live" ? "#10b981" : "#94a3b8"
              }
            }),
            h2(
              "span",
              { style: { overflow: "hidden", textOverflow: "ellipsis" } },
              it.ip
            ),
            /* 발견 시각은 IP 아래 한 줄에 붙인다: IP 열 너비가 빠듯해 별도 열을 열지 않는다(열 너비를 고치면 표 전체를 따라 고쳐야 한다) */
            h2(
              "span",
              {
                style: {
                  fontSize: 10.5,
                  color: "var(--dsw-alias-label-secondary)",
                  whiteSpace: "nowrap"
                },
                title: "\uBC1C\uACAC \uC2DC\uAC01: " + (it.discovered_at ? fmt(it.discovered_at) : "\uBBF8\uAE30\uB85D") + (it.last_seen ? "\n\uCD5C\uADFC \uC218\uC9D1: " + fmt(it.last_seen) : "")
              },
              it.discovered_at ? fmtShort(it.discovered_at) : "\uBC1C\uACAC \uC2DC\uAC01 \uBBF8\uC0C1"
            )
          ),
          h2(
            "span",
            null,
            h2(PriTag, { p: it.priority, title: it.potential || "" })
          ),
          h2(
            "span",
            null,
            h2(TestTag, { s: it.test_status }),
            it.blocked_count ? h2(
              "span",
              {
                className: "rt-tag",
                style: {
                  color: "#ef4444",
                  borderColor: "#ef444455",
                  marginLeft: 4
                }
              },
              "\uCC28\uB2E8 " + it.blocked_count
            ) : null
          ),
          h2("span", { title: portText }, (shownPorts || "\u2014") + morePorts),
          h2(
            "span",
            { title: fpText },
            fpText.length > 30 ? fpText.slice(0, 30) + "\u2026" : fpText
          )
        )
      );
      if (openId !== it.id) continue;
      const d = detail && detail.id === it.id ? detail : null;
      const portRows = [];
      const fpRows = [];
      const obsRows = [];
      if (d) {
        for (const p of d.ports || []) {
          if (p.state !== "open") continue;
          portRows.push(
            h2(
              "div",
              { key: "p" + p.port, className: "rt-kv" },
              h2("b", { className: "rt-mono" }, p.port + "/" + p.proto),
              h2(
                "span",
                null,
                [p.service, p.product, p.version].filter(Boolean).join(" ") || "\uC54C \uC218 \uC5C6\uB294 \uC11C\uBE44\uC2A4"
              ),
              p.url ? h2(
                "a",
                {
                  className: "rt-link",
                  href: p.url,
                  target: "_blank",
                  rel: "noreferrer",
                  title: p.url
                },
                p.title ? p.title : p.url
              ) : null,
              h2(ProvTag, { p: p.provenance })
            )
          );
        }
        for (const f of d.fingerprints || []) {
          fpRows.push(
            h2(
              "div",
              {
                key: "f" + (f.product || "") + (f.version || "") + (f.evidence || ""),
                className: "rt-kv"
              },
              h2("b", null, f.category || "\u2014"),
              h2(
                "span",
                null,
                [f.vendor, f.product, f.version].filter(Boolean).join(" ") + (f.evidence ? "(" + f.evidence + ")" : "")
              ),
              h2(ProvTag, { p: f.provenance })
            )
          );
        }
        for (const o of (d.observations || []).slice(0, 8)) {
          obsRows.push(
            h2(
              "div",
              {
                key: "o" + (o.attr || "") + (o.value || "") + (o.collected_at || ""),
                className: "rt-kv"
              },
              h2("b", null, o.attr || "\u2014"),
              h2(
                "span",
                null,
                (o.value || "") + " \xB7 " + (o.tool || "\uC54C \uC218 \uC5C6\uB294 \uB3C4\uAD6C") + " \xB7 " + fmt(o.collected_at)
              ),
              h2(ProvTag, { p: o.provenance })
            )
          );
        }
      }
      const all = showAll === it.id;
      const noteLines = d && d.test_notes ? d.test_notes.split("\n").filter(Boolean) : [];
      const inner = d ? h2(
        "div",
        null,
        /* 반드시 읽을 3줄 */
        h2(
          "div",
          { className: "rt-kv" },
          h2("b", null, "\uD14C\uC2A4\uD2B8"),
          h2(
            "span",
            null,
            h2(TestTag, { s: d.test_status }),
            d.blocked_count ? h2(
              "span",
              {
                className: "rt-tag",
                style: {
                  marginLeft: 6,
                  color: "#ef4444",
                  borderColor: "#ef444455"
                }
              },
              "\uCC28\uB2E8 " + d.blocked_count + "\uD68C"
            ) : null,
            h2(
              "span",
              {
                style: {
                  marginLeft: 8,
                  color: "var(--dsw-alias-label-secondary)"
                }
              },
              (d.test_updated_at ? fmt(d.test_updated_at) : "\uBBF8\uD14C\uC2A4\uD2B8") + (d.test_updated_by ? " \xB7 " + d.test_updated_by : "")
            )
          )
        ),
        h2(
          "div",
          { className: "rt-kv" },
          h2("b", null, "\uACF5\uB7B5 \uB09C\uC774\uB3C4"),
          h2(
            "span",
            null,
            h2(PriTag, { p: d.priority }),
            h2(
              "span",
              { style: { marginLeft: 8 } },
              d.potential || "\uBBF8\uD3C9\uAC00"
            ),
            d.assess_reason ? h2(
              "span",
              {
                style: {
                  marginLeft: 8,
                  color: "var(--dsw-alias-label-secondary)"
                }
              },
              d.assess_reason
            ) : null
          )
        ),
        h2(
          "div",
          { className: "rt-kv" },
          h2("b", null, "\uACF5\uACA9 \uD45C\uBA74"),
          h2(
            "span",
            null,
            d.test_surface || (portRows.length ? "\uBBF8\uAE30\uB85D(\uC5F4\uB9B0 \uD3EC\uD2B8\uB294 \uC544\uB798 \uCC38\uC870)" : "\uC5F4\uB9B0 \uD3EC\uD2B8 \uC5C6\uC74C"),
            d.scope ? h2(
              "span",
              {
                className: "rt-scope rt-scope-" + (d.scope === "internal" ? "internal" : "external"),
                style: { marginLeft: 8 }
              },
              d.scope === "internal" ? "\uB0B4\uBD80\uB9DD \uC790\uC0B0" : "\uC678\uBD80\uB9DD \uC790\uC0B0"
            ) : null
          )
        ),
        h2(
          "span",
          Object.assign(
            { className: "rt-more" },
            clickable(() => setShowAll(all ? null : it.id), {
              label: all ? "\uC790\uC0B0 \uC0C1\uC138 \uC811\uAE30" : "\uC790\uC0B0 \uC0C1\uC138 \uD3BC\uCE58\uAE30",
              expanded: all
            })
          ),
          all ? "\uC804\uCCB4 \uC811\uAE30 \u25B2" : "\uC804\uCCB4 \uD3BC\uCE58\uAE30(\uD3EC\uD2B8 \xB7 \uD551\uAC70\uD504\uB9B0\uD2B8 \xB7 \uC218\uC9D1 \uCD9C\uCC98 \xB7 \uD14C\uC2A4\uD2B8 \uAE30\uB85D) \u25BC"
        ),
        all ? h2(
          "div",
          null,
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uD638\uC2A4\uD2B8 \uC774\uB984"),
            h2(
              "span",
              null,
              (d.names || []).map((n) => n.name).join(", ") || "\u2014"
            )
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uBC1C\uACAC \uC2DC\uAC01"),
            h2(
              "span",
              {
                title: '\uC774 \uC790\uC0B0\uC774 \uC790\uC0B0 \uBAA9\uB85D\uC5D0 \uCC98\uC74C \uB4E4\uC5B4\uC628 \uC2DC\uAC01(\uC911\uBCF5 \uC218\uC9D1\uC740 "\uCD5C\uADFC \uC218\uC9D1"\uB9CC \uAC31\uC2E0\uD569\uB2C8\uB2E4)'
              },
              fmt(d.discovered_at)
            ),
            h2(
              "b",
              { style: { minWidth: 0, marginLeft: 8 } },
              "\uCD5C\uADFC \uC218\uC9D1"
            ),
            h2("span", null, fmt(d.last_seen)),
            h2(
              "b",
              { style: { minWidth: 0, marginLeft: 8 } },
              "\uB370\uC774\uD130 \uC18C\uC2A4 \uCD5C\uCD08 \uD655\uC778"
            ),
            h2("span", null, fmt(d.first_seen))
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "/24 \uB300\uC5ED"),
            h2("span", null, d.segment_cidr)
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uACF5\uB7B5 \uB09C\uC774\uB3C4"),
            h2(
              "span",
              null,
              (d.priority || "\uBBF8\uD3C9\uAC00") + (d.potential ? " \xB7 \uC608\uC0C1: " + d.potential : "") + (d.assess_reason ? " \xB7 \uADFC\uAC70: " + d.assess_reason : "") + (d.assessed_at ? "(" + fmt(d.assessed_at) + ")" : "")
            )
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uCD9C\uCC98"),
            h2(
              "span",
              null,
              "\uC218\uB3D9 \uD3EC\uD2B8 " + (d.passive || 0) + " \xB7 \uB2A5\uB3D9 \uD3EC\uD2B8 " + (d.active || 0)
            )
          ),
          h2(
            "div",
            { style: { margin: "6px 0 3px", fontWeight: 600 } },
            "\uC5F4\uB9B0 \uD3EC\uD2B8 / \uC11C\uBE44\uC2A4"
          ),
          h2("div", null, portRows.length ? portRows : "\u2014"),
          h2(
            "div",
            { style: { margin: "6px 0 3px", fontWeight: 600 } },
            "\uD551\uAC70\uD504\uB9B0\uD2B8"
          ),
          h2("div", null, fpRows.length ? fpRows : "\u2014"),
          noteLines.length ? h2(Clip, {
            key: "notes",
            label: "\uD14C\uC2A4\uD2B8 \uAE30\uB85D(" + noteLines.length + "\uAC74)",
            text: noteLines.join("\n")
          }) : null,
          h2(
            "div",
            { style: { margin: "6px 0 3px", fontWeight: 600 } },
            "\uC218\uC9D1 \uCD9C\uCC98(\uCD5C\uADFC 8\uAC74)"
          ),
          h2("div", null, obsRows.length ? obsRows : "\u2014")
        ) : null
      ) : h2("div", null, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026");
      rowNodes.push(
        h2(
          "div",
          {
            key: "d" + it.id,
            className: "rt-row",
            style: { cursor: "default", gridTemplateColumns: "1fr" }
          },
          h2("div", { className: "rt-expand" }, inner)
        )
      );
    }
    const listPane = h2(
      "div",
      { className: "rt-table" },
      head,
      rowNodes,
      !state.loading && !state.items.length ? h2("div", { className: "rt-empty" }, "\uC77C\uCE58\uD558\uB294 \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : null
    );
    const domainPane = h2(
      "div",
      { className: "rt-table" },
      domains === null ? h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : domains.length ? domains.map(
        (g) => h2(
          "div",
          { key: g.domain },
          h2(
            "div",
            {
              className: "rt-section",
              style: { padding: "8px 10px 4px" }
            },
            h2(
              "a",
              {
                className: "rt-link",
                href: "http://" + g.domain,
                target: "_blank",
                rel: "noreferrer"
              },
              g.domain
            ),
            h2(
              "span",
              { className: "rt-tag", style: { marginLeft: 8 } },
              g.count + "\uAC1C \uC790\uC0B0"
            )
          ),
          g.assets.map(
            (a) => h2(
              "div",
              {
                key: String(g.domain) + "\0" + a.id + "\0" + a.ip,
                className: "rt-row",
                style: {
                  gridTemplateColumns: "150px 130px 70px 1fr",
                  cursor: "pointer"
                },
                onClick: () => {
                  setView("list");
                  setQ("");
                  setQApplied(a.ip);
                }
              },
              h2("span", { className: "rt-mono" }, a.ip),
              h2("span", { className: "rt-mono" }, a.segment),
              h2(
                "span",
                null,
                h2(
                  "span",
                  {
                    className: "rt-tag rt-tag-" + (a.state === "live" ? "live" : "dead")
                  },
                  a.state === "live" ? "\uD65C\uC131" : a.state
                )
              ),
              h2(
                "span",
                {
                  style: {
                    fontSize: 11,
                    color: "var(--dsw-alias-label-secondary)"
                  }
                },
                (a.names || []).join(", ")
              )
            )
          )
        )
      ) : h2(
        "div",
        { className: "rt-empty" },
        cidr ? "\uC774 /24 \uB300\uC5ED\uC5D0\uB294 \uC544\uC9C1 \uB3C4\uBA54\uC778\uC774 \uC5C6\uC2B5\uB2C8\uB2E4 ('\uC804\uCCB4 /24 \uB300\uC5ED'\uC73C\uB85C \uC804\uD658\uD558\uBA74 \uC804\uCCB4 \uBAA9\uB85D\uC744 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4)" : "\uB3C4\uBA54\uC778 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4(\uC815\uBCF4 \uC218\uC9D1 \uB2E8\uACC4\uC5D0\uC11C \uB3C4\uBA54\uC778\uC774 \uAE30\uB85D\uB429\uB2C8\uB2E4)"
      )
    );
    const webPane = h2(
      "div",
      { className: "rt-table" },
      h2(
        "div",
        {
          className: "rt-row head",
          style: { gridTemplateColumns: "1.6fr 1.2fr 130px 110px" }
        },
        h2("span", null, "URL(\uD074\uB9AD \uAC00\uB2A5)"),
        h2("span", null, "\uC81C\uBAA9"),
        h2("span", null, "\uC790\uC0B0"),
        h2("span", null, "\uC11C\uBE44\uC2A4")
      ),
      (web || []).map((w) => {
        const url = w.url || "http" + (w.port === 443 || w.port === 8443 || w.port === 9443 ? "s" : "") + "://" + w.ip + (w.port === 80 || w.port === 443 ? "" : ":" + w.port);
        return h2(
          "div",
          {
            key: "w" + w.port_id,
            className: "rt-row",
            style: {
              gridTemplateColumns: "1.6fr 1.2fr 130px 110px",
              cursor: "default"
            }
          },
          h2(
            "a",
            {
              className: "rt-link rt-mono",
              href: url,
              target: "_blank",
              rel: "noreferrer",
              title: url
            },
            url
          ),
          h2("span", { title: w.title || "" }, w.title || "\u2014"),
          h2("span", { className: "rt-mono" }, w.ip + " \xB7 " + w.segment_cidr),
          h2(
            "span",
            { style: { fontSize: 11 } },
            [w.service, w.product, w.version].filter(Boolean).join(" ")
          )
        );
      }),
      web === null ? h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : !web.length ? h2(
        "div",
        { className: "rt-empty" },
        cidr ? "\uC774 /24 \uB300\uC5ED\uC5D0\uB294 \uC544\uC9C1 Web \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4" : "Web \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4(HTTP \uD0D0\uC9C0 \uD6C4 URL\uACFC \uC81C\uBAA9\uC774 \uAE30\uB85D\uB429\uB2C8\uB2E4)"
      ) : null
    );
    let pane = listPane;
    if (view === "testing")
      pane = h2(TestingTab, { engagement: eng, refreshKey });
    else if (view === "domain") pane = domainPane;
    else if (view === "web") pane = webPane;
    else if (view === "timeline")
      pane = h2(DiscoveryView, { engagement: eng, refreshKey });
    return h2(
      "div",
      { className: "rt-split" },
      side,
      h2(
        "div",
        { className: "rt-main" },
        view === "testing" ? null : toolbar,
        conclusion,
        state.error ? h2("div", { className: "rt-err" }, state.error) : null,
        pane
      )
    );
  }
  function DiscoveryView(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [day, setDay] = import_react2.default.useState("");
    import_react2.default.useEffect(() => {
      if (!eng) return;
      setData(null);
      api({ op: "discoveryTimeline", engagement: eng, limit: 200 }).then(
        (r) => {
          if (!r || r.ok === false) setErr(r && r.error || "\uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328");
          else {
            setErr(null);
            setData(r);
          }
        },
        (e) => setErr(String(e && e.message || e))
      );
    }, [eng, refreshKey]);
    if (err)
      return h2(
        "div",
        { className: "rt-pane" },
        h2("div", { className: "rt-err" }, err)
      );
    if (!data) return h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026");
    const recent = (data.recent || []).filter(
      (a) => day === "" || String(a.discovered_at || "").slice(0, 10) === day
    );
    return h2(
      "div",
      { className: "rt-pane", style: { flex: 1, minHeight: 0 } },
      h2(
        "div",
        { className: "rt-card" },
        h2("h4", null, "\uC790\uC0B0 \uBC1C\uACAC \uD0C0\uC784\uB77C\uC778"),
        h2(
          "div",
          {
            style: { fontSize: 12, color: "var(--dsw-alias-label-secondary)" }
          },
          "\uCD1D " + (data.span && data.span.total || 0) + "\uB300 \xB7 \uAC00\uC7A5 \uC774\uB978 " + (data.span && data.span.first ? fmt(data.span.first) : "\u2014") + " \xB7 \uCD5C\uADFC " + (data.span && data.span.last ? fmt(data.span.last) : "\u2014") + '(\uBC1C\uACAC \uC2DC\uAC01 = \uC790\uC0B0 \uBAA9\uB85D\uC5D0 \uCC98\uC74C \uB4E4\uC5B4\uC628 \uC2DC\uAC01; \uC911\uBCF5 \uC218\uC9D1\uC740 "\uCD5C\uADFC \uC218\uC9D1"\uB9CC \uAC31\uC2E0\uD569\uB2C8\uB2E4)'
        )
      ),
      (data.days || []).length === 0 ? h2("div", { className: "rt-empty" }, "\uC544\uC9C1 \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.") : null,
      h2(
        "div",
        { className: "rt-card" },
        h2(
          "h4",
          null,
          "\uC77C\uC790\uBCC4 \uD1B5\uACC4",
          day ? h2(
            "span",
            Object.assign(
              {
                className: "rt-tag",
                style: { marginLeft: 6, cursor: "pointer" }
              },
              clickable(() => setDay(""), {
                label: "\uC77C\uC790 \uD544\uD130 \uD574\uC81C: " + day
              })
            ),
            "\uD544\uD130 \uD574\uC81C: " + day
          ) : null
        ),
        h2(
          "div",
          { style: { display: "flex", flexWrap: "wrap", gap: 8 } },
          (data.days || []).map(
            (d) => h2(
              "div",
              Object.assign(
                {
                  key: d.day,
                  className: "rt-seg" + (day === d.day ? " on" : ""),
                  style: { marginBottom: 0, cursor: "pointer" },
                  title: d.day + ": \uC2E0\uADDC " + d.assets + "\uB300(\uB0B4\uBD80 " + d.internal + " / \uC678\uBD80 " + d.external + ")"
                },
                clickable(() => setDay(day === d.day ? "" : d.day), {
                  label: "\uBC1C\uACAC\uC77C \uD544\uD130 " + d.day + " \uC790\uC0B0",
                  expanded: day === d.day
                })
              ),
              h2("div", { className: "rt-seg-cidr" }, d.day),
              h2(
                "div",
                { className: "rt-seg-meta" },
                d.assets + "\uB300 \xB7 \uB0B4 " + d.internal + " / \uC678 " + d.external
              )
            )
          )
        )
      ),
      h2(
        "div",
        { className: "rt-card" },
        h2(
          "h4",
          null,
          day ? day + " \uBC1C\uACAC \uC790\uC0B0(" + recent.length + ")" : "\uCD5C\uADFC \uBC1C\uACAC \uC790\uC0B0(" + recent.length + ")"
        ),
        recent.length === 0 ? h2("div", { className: "rt-empty" }, "\uC774 \uB0A0\uC740 \uC2E0\uADDC \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.") : null,
        recent.map(
          (a) => h2(
            "div",
            { key: a.id, className: "rt-kv" },
            h2(
              "b",
              { className: "rt-mono", style: { minWidth: 110 } },
              h2(
                "span",
                {
                  className: "rt-scope rt-scope-" + (a.scope === "internal" ? "internal" : "external"),
                  style: { marginRight: 4 }
                },
                a.scope === "internal" ? "\uB0B4" : "\uC678"
              ),
              a.ip
            ),
            h2(
              "span",
              {
                style: {
                  minWidth: 132,
                  fontSize: 11.5,
                  color: "var(--dsw-alias-label-secondary)"
                }
              },
              a.discovered_at ? fmt(a.discovered_at) : "\uC2DC\uAC01 \uBBF8\uC0C1"
            ),
            h2(
              "span",
              { style: { flex: 1 } },
              (a.primary_name || "\u2014") + (a.open_ports ? " \xB7 " + a.open_ports + "\uAC1C \uD3EC\uD2B8" : "")
            ),
            h2(PriTag, { p: a.priority })
          )
        )
      )
    );
  }
  function PromptsTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [roles, setRoles] = import_react2.default.useState([]);
    const [active, setActive] = import_react2.default.useState(null);
    const [draft, setDraft] = import_react2.default.useState("");
    const [msg, setMsg] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    import_react2.default.useEffect(() => {
      api(eng ? { op: "prompts", engagement: eng } : { op: "prompts" }).then(
        (r) => {
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC77D\uAE30 \uC2E4\uD328" });
            return;
          }
          setRoles(r.roles || []);
          if (r.roles && r.roles.length)
            setActive((cur2) => cur2 || r.roles[0].role);
          if (r.builtin)
            setMsg({
              ok: "\uD604\uC7AC \uB0B4\uC7A5 \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uC785\uB2C8\uB2E4(\uD0C0\uAE43\uC744 \uB9CC\uB4E4\uBA74 \uD0C0\uAE43\uBCC4\uB85C \uC218\uC815\uD574 \uC800\uC7A5\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4)"
            });
        },
        (e) => setMsg({ err: String(e && e.message || e) })
      );
    }, [eng, refreshKey]);
    import_react2.default.useEffect(() => {
      const r = roles.find((x) => x.role === active);
      if (r) setDraft(r.content || "");
    }, [active, roles]);
    const save = () => {
      if (!eng) {
        setMsg({ err: "\uBA3C\uC800 \uB300\uC0C1\uC744 \uB9CC\uB4E0 \uB4A4 \uD504\uB86C\uD504\uD2B8\uB97C \uC800\uC7A5\uD574 \uC8FC\uC138\uC694" });
        return;
      }
      setBusy(true);
      setMsg(null);
      api({
        op: "savePrompt",
        engagement: eng,
        role: active,
        content: draft
      }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC800\uC7A5 \uC2E4\uD328" });
            return;
          }
          setRoles(
            (list) => list.map(
              (x) => x.role === active ? Object.assign({}, x, {
                content: draft,
                updated_at: (/* @__PURE__ */ new Date()).toISOString()
              }) : x
            )
          );
          setMsg({ ok: "\uC800\uC7A5\uB428" });
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const reset = (all) => {
      if (!eng) {
        setMsg({ err: "\uBA3C\uC800 \uB300\uC0C1\uC744 \uB9CC\uB4E0 \uB4A4 \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uB97C \uBCF5\uC6D0\uD574 \uC8FC\uC138\uC694" });
        return;
      }
      setBusy(true);
      setMsg(null);
      api({
        op: "resetPrompts",
        engagement: eng,
        role: all ? void 0 : active
      }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uBCF5\uC6D0 \uC2E4\uD328" });
            return;
          }
          setMsg({
            ok: "\uB0B4\uC7A5 \uAE30\uBCF8\uAC12\uC73C\uB85C \uBCF5\uC6D0\uB428: " + (r.reset || []).join(", ")
          });
          api({ op: "prompts", engagement: eng }).then(
            (rr) => {
              if (rr && rr.ok) {
                setRoles(rr.roles || []);
                const cur2 = (rr.roles || []).find((x) => x.role === active);
                if (cur2) setDraft(cur2.content || "");
              }
            },
            () => {
            }
          );
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const cur = roles.find((x) => x.role === active);
    const items = roles.map(
      (r) => h2(
        "div",
        Object.assign(
          {
            key: r.role,
            className: "rt-item" + (active === r.role ? " on" : "")
          },
          clickable(
            () => {
              setActive(r.role);
              setMsg(null);
            },
            {
              label: "\u201C" + r.title + "\u201D \uD504\uB86C\uD504\uD2B8 \uBCF4\uAE30",
              expanded: active === r.role
            }
          )
        ),
        h2("div", { className: "rt-item-name" }, r.title),
        h2(
          "div",
          { className: "rt-item-desc" },
          (r.content || "").replace(/[#*`]/g, "").slice(0, 60) || "(\uBE44\uC5B4 \uC788\uC74C)"
        )
      )
    );
    return h2(
      "div",
      { className: "rt-split" },
      h2("div", { className: "rt-list" }, items),
      h2(
        "div",
        { className: "rt-main" },
        h2(
          "div",
          { className: "rt-toolbar" },
          h2(
            "span",
            { style: { fontWeight: 600 } },
            cur ? cur.title : "\uD504\uB86C\uD504\uD2B8"
          ),
          h2(
            "span",
            { className: "rt-tag" },
            "\uAC31\uC2E0 " + fmt(cur && cur.updated_at)
          ),
          h2("div", { className: "rt-spacer" }),
          h2(
            "button",
            {
              className: "rt-btn",
              disabled: busy || !active,
              title: "\uD604\uC7AC \uC5ED\uD560\uC744 \uB0B4\uC7A5 \uCD5C\uC2E0\uD310 \uD504\uB86C\uD504\uD2B8\uB85C \uB418\uB3CC\uB9BD\uB2C8\uB2E4",
              onClick: () => reset(false)
            },
            "\uD604\uC7AC \uC5ED\uD560 \uAE30\uBCF8\uAC12 \uBCF5\uC6D0"
          ),
          h2(
            "button",
            {
              className: "rt-btn",
              disabled: busy,
              title: "\uB124 \uC5ED\uD560 \uC804\uBD80\uB97C \uB0B4\uC7A5 \uCD5C\uC2E0\uD310 \uD504\uB86C\uD504\uD2B8\uB85C \uB418\uB3CC\uB9BD\uB2C8\uB2E4",
              onClick: () => reset(true)
            },
            "\uC804\uCCB4 \uAE30\uBCF8\uAC12 \uBCF5\uC6D0"
          ),
          h2(
            "button",
            {
              className: "rt-btn rt-btn-primary",
              disabled: busy || !active,
              onClick: save
            },
            busy ? "\uC800\uC7A5 \uC911\u2026" : "\uC800\uC7A5"
          )
        ),
        msg ? h2(
          "div",
          { className: msg.err ? "rt-err" : "rt-foot" },
          msg.err || msg.ok
        ) : null,
        h2(
          "div",
          { className: "rt-pane" },
          h2("textarea", {
            className: "rt-textarea",
            value: draft,
            spellCheck: false,
            onChange: (e) => setDraft(e.target.value),
            placeholder: "\uC774 \uC5ED\uD560\uC758 \uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8(Markdown)"
          }),
          h2(
            "div",
            {
              style: {
                fontSize: 11,
                color: "var(--dsw-alias-label-secondary)",
                marginTop: 6
              }
            },
            "\uC800\uC7A5\uD558\uBA74 agents/" + (active || "role") + ".md\uC5D0 \uAE30\uB85D\uB429\uB2C8\uB2E4. \uC11C\uBE0C \uC138\uC158 \uC791\uC5C5 \uCCAB \uC904\uC5D0 redteamRole: recon, assess, vuln-scan, exploit \uB610\uB294 internal\uC744 \uC4F0\uBA74 \uD574\uB2F9 \uD30C\uC77C\uC774 \uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8\uB85C \uB4E4\uC5B4\uAC11\uB2C8\uB2E4."
          )
        )
      )
    );
  }
  function SkillsTab(props) {
    const refreshKey = props.refreshKey || 0;
    const [items, setItems] = import_react2.default.useState([]);
    const [meta, setMeta] = import_react2.default.useState({});
    const [err, setErr] = import_react2.default.useState(null);
    const [q, setQ] = import_react2.default.useState("");
    const [srcOnly, setSrcOnly] = import_react2.default.useState(false);
    const [active, setActive] = import_react2.default.useState(null);
    const [detail, setDetail] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [brokenOnly, setBrokenOnly] = import_react2.default.useState(false);
    const load = (force) => {
      setBusy(true);
      api({ op: "skillCatalog", refresh: force === true }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setMeta(r || {});
          setItems(r.items || []);
        },
        (e) => {
          setBusy(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    import_react2.default.useEffect(load, [refreshKey]);
    const open = (skill) => {
      const name2 = skill && skill.name;
      const key = (skill && skill.library ? skill.library : "redteam") + ":" + name2;
      if (active === key) {
        setActive(null);
        setDetail(null);
        return;
      }
      setActive(key);
      setDetail(null);
      api({
        op: "skillRead",
        name: name2,
        library: skill.library || "redteam"
      }).then(
        (r) => {
          if (r && r.ok) setDetail(r);
          else setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
        },
        (e) => setErr(String(e && e.message || e))
      );
    };
    const needle = q.trim().toLowerCase();
    let filtered = needle ? items.filter(
      (s) => (s.name + " " + s.description + " " + s.whenToUse).toLowerCase().indexOf(needle) >= 0
    ) : items;
    if (srcOnly)
      filtered = filtered.filter(
        (s) => s.library !== "official" && s.fromPlugin === true
      );
    if (brokenOnly)
      filtered = filtered.filter(
        (s) => s.library !== "official" && (s.availability === "broken" || s.availability === "unknown")
      );
    const dirs = (meta.byDir || []).filter((d) => d.n > 0).slice(0, 6);
    const availSummary = meta.availability ? meta.availability.summary : null;
    const needRestart = err !== null && String(err).indexOf("unknown op") >= 0;
    const renderSkill = (s) => h2(
      "div",
      Object.assign(
        {
          key: (s.library || "redteam") + ":" + s.name,
          className: "rt-item" + (active === (s.library || "redteam") + ":" + s.name ? " on" : "")
        },
        clickable(() => open(s), {
          label: "\uC2A4\uD0AC \uBCF4\uAE30 " + s.name,
          expanded: active === (s.library || "redteam") + ":" + s.name
        })
      ),
      h2(
        "div",
        { className: "rt-item-name" },
        s.name,
        s.modelInvocable === false ? h2(
          "span",
          { className: "rt-tag", style: { marginLeft: 6 } },
          "\uC218\uB3D9 \uC804\uC6A9"
        ) : null,
        s.library === "official" ? h2(
          "span",
          {
            className: "rt-tag",
            style: { marginLeft: 6 },
            title: "\uACF5\uC2DD \uC2A4\uD0AC \uB514\uB809\uD130\uB9AC\uC774\uBA70 \uB808\uB4DC\uD300 \uB3C4\uAD6C \uACBD\uB85C\uB85C \uAC80\uC0AC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"
          },
          "\uACF5\uC2DD"
        ) : h2(
          "span",
          {
            className: "rt-avail rt-avail-" + (s.availability || "unknown"),
            style: { marginLeft: 6 },
            title: s.availability === "available" ? "\uC0AC\uC6A9 \uAC00\uB2A5: \uC2A4\uD0AC \uBCF8\uBB38\uC744 \uB85C\uB4DC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBE60\uC9C4 \uC678\uBD80 \uB3C4\uAD6C\uB098 \uD0A4\uB294 \uC0C1\uC138\uC5D0 \uAE30\uB85D\uB418\uBA70 \uD638\uCD9C\uC744 \uB9C9\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4." : (s.problems || []).join("\n") || "\uC54C \uC218 \uC5C6\uC74C"
          },
          s.availability === "available" ? "\uC0AC\uC6A9 \uAC00\uB2A5" : s.availability === "broken" ? "\uC0AC\uC6A9 \uBD88\uAC00" : "\uC54C \uC218 \uC5C6\uC74C"
        ),
        h2(
          "div",
          { className: "rt-item-desc" },
          s.description || "(\uC124\uBA85 \uC5C6\uC74C)"
        ),
        h2(
          "div",
          { className: "rt-kb-sub" },
          [
            s.source ? "\uCD9C\uCC98 " + s.source : null,
            s.fromPlugin ? "\uC774 \uD50C\uB7EC\uADF8\uC778 \uB0B4\uC7A5" : null,
            s.provider ? s.provider : null,
            s.dir ? s.dir : null
          ].filter(Boolean).join(" \xB7 ")
        ),
        (s.problems || []).length > 0 && s.availability !== "available" && s.library !== "official" ? h2(
          "div",
          {
            className: "rt-kb-sub",
            style: {
              color: "var(--dsw-alias-state-warn-primary, #f59e0b)"
            }
          },
          "\u26A0 " + String(s.problems[0]).slice(0, 60)
        ) : null
      )
    );
    const redteamRows = filtered.filter((s) => s.library !== "official").map(renderSkill);
    const officialRows = filtered.filter((s) => s.library === "official").map(renderSkill);
    const listItems = [];
    if (redteamRows.length > 0) {
      listItems.push(
        h2(
          "div",
          {
            key: "head-redteam",
            className: "rt-kb-sub",
            style: { margin: "8px 0 4px", fontWeight: 600 }
          },
          "\uB808\uB4DC\uD300 \uC2A4\uD0AC"
        )
      );
      listItems.push.apply(listItems, redteamRows);
    }
    if (officialRows.length > 0) {
      listItems.push(
        h2(
          "div",
          {
            key: "head-official",
            className: "rt-kb-sub",
            style: { margin: "8px 0 4px", fontWeight: 600 }
          },
          "\uACF5\uC2DD \uC2A4\uD0AC"
        )
      );
      listItems.push.apply(listItems, officialRows);
    }
    return h2(
      "div",
      { className: "rt-split" },
      h2(
        "div",
        { className: "rt-list" },
        h2("input", {
          className: "rt-input",
          style: { width: "100%", marginBottom: 8, boxSizing: "border-box" },
          placeholder: "\uC2A4\uD0AC \uD544\uD130",
          value: q,
          onChange: (e) => setQ(e.target.value)
        }),
        h2(
          "label",
          {
            className: "rt-kb-check",
            style: { display: "flex", margin: "0 0 6px" }
          },
          h2("input", {
            type: "checkbox",
            checked: srcOnly,
            onChange: (e) => setSrcOnly(e.target.checked)
          }),
          "\uC774 \uD50C\uB7EC\uADF8\uC778 \uB0B4\uC7A5\uB9CC(" + (meta.fromPlugin || 0) + "\uAC1C)"
        ),
        availSummary && (availSummary.broken > 0 || availSummary.unknown > 0) ? h2(
          "label",
          {
            className: "rt-kb-check",
            style: { display: "flex", margin: "0 0 8px" },
            title: "\uBA85\uD655\uD55C \uACB0\uC190(\uD0A4 \uC5C6\uC74C / \uB85C\uCEEC \uACBD\uB85C \uC5C6\uC74C / \uC778\uD504\uB77C\uAC00 \uC544\uC9C1 \uC790\uB9AC\uD45C\uC2DC\uC790)\uC774 \uC788\uAC70\uB098 \uC0AC\uC6A9 \uAC00\uB2A5\uC131\uC744 \uD310\uC815\uD560 \uC218 \uC5C6\uB294 \uC2A4\uD0AC\uB9CC \uBD05\uB2C8\uB2E4"
          },
          h2("input", {
            type: "checkbox",
            checked: brokenOnly,
            onChange: (e) => setBrokenOnly(e.target.checked)
          }),
          "\uC0AC\uC6A9 \uBD88\uAC00/\uC54C \uC218 \uC5C6\uC74C\uB9CC(" + ((availSummary.broken || 0) + (availSummary.unknown || 0)) + "\uAC1C)"
        ) : null,
        availSummary ? h2(
          "div",
          {
            style: {
              display: "flex",
              gap: 4,
              flexWrap: "wrap",
              marginBottom: 6
            }
          },
          h2(
            "span",
            { className: "rt-avail rt-avail-available" },
            "\uC0AC\uC6A9 \uAC00\uB2A5 " + (availSummary.available || 0)
          ),
          availSummary.broken > 0 ? h2(
            "span",
            { className: "rt-avail rt-avail-broken" },
            "\uC0AC\uC6A9 \uBD88\uAC00 " + availSummary.broken
          ) : null,
          availSummary.unknown > 0 ? h2(
            "span",
            { className: "rt-avail rt-avail-unknown" },
            "\uC54C \uC218 \uC5C6\uC74C " + availSummary.unknown
          ) : null,
          h2(
            "span",
            Object.assign(
              {
                className: "rt-tag",
                style: { cursor: "pointer" },
                title: "\uC2A4\uD0AC \uBCF8\uBB38\uC774\uB098 \uD658\uACBD \uBCC0\uC218\uB97C \uBC29\uAE08 \uBC14\uAFB8\uC168\uB098\uC694? \uC5EC\uAE30\uB97C \uB204\uB974\uBA74 30\uCD08 \uCE90\uC2DC\uB97C \uAC74\uB108\uB6F0\uACE0 \uB2E4\uC2DC \uAC80\uC0AC\uD569\uB2C8\uB2E4"
              },
              clickable(() => load(true), {
                label: "\uC2A4\uD0AC \uC0AC\uC6A9 \uAC00\uB2A5\uC131 \uC7AC\uAC80\uC0AC"
              })
            ),
            "\uC0AC\uC6A9 \uAC00\uB2A5\uC131 \uC7AC\uAC80\uC0AC"
          )
        ) : null,
        h2(
          "div",
          {
            style: {
              fontSize: 11,
              color: "var(--dsw-alias-label-secondary)",
              marginBottom: 6
            }
          },
          "\uB808\uB4DC\uD300 " + (meta.libraries && meta.libraries.redteam || 0) + " \xB7 \uACF5\uC2DD " + (meta.libraries && meta.libraries.official || 0),
          items.length > 100 ? h2(
            "div",
            { style: { marginTop: 3 } },
            "(\uC2A4\uD0AC\uC740 \uB300\uAC1C \uB2E4\uB978 \uD50C\uB7EC\uADF8\uC778\uC774 \uB4F1\uB85D\uD55C \uB8E8\uD2B8\uB098 \uC9C1\uC811 \uB9CC\uB4E0 \uC2A4\uD0AC \uB514\uB809\uD130\uB9AC\uC5D0\uC11C \uC635\uB2C8\uB2E4; \uC774 \uD50C\uB7EC\uADF8\uC778 \uB0B4\uC7A5\uC740 " + (meta.fromPlugin || 0) + "\uAC1C\uBFD0\uC785\uB2C8\uB2E4)"
          ) : null
        ),
        listItems
      ),
      h2(
        "div",
        { className: "rt-main" },
        h2(
          "div",
          { className: "rt-toolbar" },
          h2(
            "span",
            { style: { fontWeight: 600 } },
            detail ? detail.name : "\uC2A4\uD0AC \uB514\uB809\uD130\uB9AC(DSH \uB124\uC774\uD2F0\uBE0C)"
          ),
          h2("div", { className: "rt-spacer" }),
          h2(
            "button",
            { className: "rt-btn", disabled: busy, onClick: () => load(true) },
            busy ? "\uC0C8\uB85C\uACE0\uCE68 \uC911\u2026" : "\uC0C8\uB85C\uACE0\uCE68"
          )
        ),
        err ? needRestart ? h2(
          "div",
          { className: "rt-empty" },
          "\uC774 \uBAA8\uB4C8\uC758 \uD638\uC2A4\uD2B8 \uCF54\uB4DC\uAC00 \uAC31\uC2E0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uD638\uC2A4\uD2B8(\uACF5\uC2DD exe / \uD55C\uAD6D\uC5B4\uD310 / dsh web)\uB97C \uD55C \uBC88 \uC7AC\uC2DC\uC791\uD574\uC57C \uC801\uC6A9\uB429\uB2C8\uB2E4"
        ) : h2("div", { className: "rt-err" }, err) : null,
        detail ? h2(
          "div",
          { className: "rt-pane" },
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uC124\uBA85"),
            h2("span", null, detail.description || "\u2014")
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uC0AC\uC6A9 \uC2DC\uC810"),
            h2("span", null, detail.whenToUse || "\u2014")
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uCD9C\uCC98"),
            h2(
              "span",
              null,
              (detail.provider || "\u2014") + " / " + (detail.source || "\u2014")
            )
          ),
          (() => {
            const s2 = items.find(
              (x) => (x.library || "redteam") + ":" + x.name === active
            );
            if (!s2) return null;
            if (s2.library === "official") {
              return h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uC720\uD615"),
                h2(
                  "span",
                  null,
                  "\uACF5\uC2DD \uC2A4\uD0AC. \uD638\uC2A4\uD2B8\uAC00 \uC791\uC5C5\uC5D0 \uB530\uB77C \uD638\uCD9C\uD558\uBA70 \uB808\uB4DC\uD300 \uB3C4\uAD6C \uACBD\uB85C\uB85C \uAC80\uC0AC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
                )
              );
            }
            const avail = s2.availability || "unknown";
            return h2(
              "div",
              null,
              h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uC0AC\uC6A9 \uAC00\uB2A5\uC131"),
                h2(
                  "span",
                  { className: "rt-avail rt-avail-" + avail },
                  avail === "available" ? "\uC0AC\uC6A9 \uAC00\uB2A5" : avail === "broken" ? "\uC0AC\uC6A9 \uBD88\uAC00(\uBA85\uD655\uD55C \uACB0\uC190 \uC788\uC74C)" : "\uC54C \uC218 \uC5C6\uC74C(\uBCF8\uBB38\uC744 \uC77D\uC744 \uC218 \uC5C6\uC74C)"
                )
              ),
              (s2.problems || []).length > 0 ? h2(
                "div",
                { className: "rt-kv" },
                h2(
                  "b",
                  null,
                  avail === "available" ? "\uC124\uCE58\uB418\uC9C0 \uC54A\uC740 \uC678\uBD80 \uB3C4\uAD6C" : "\uACB0\uC190"
                ),
                h2(
                  "span",
                  null,
                  s2.problems.map(
                    (x, i) => h2("div", { key: "p" + i }, "\xB7 " + x)
                  )
                )
              ) : null,
              (s2.needs_user || []).length > 0 ? h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uC9C1\uC811 \uC81C\uACF5\uD574\uC57C \uD558\uB294 \uAC83"),
                h2(
                  "span",
                  {
                    style: {
                      color: "var(--dsw-alias-state-warn-primary, #f59e0b)"
                    }
                  },
                  s2.needs_user.map(
                    (x, i) => h2("div", { key: "n" + i }, "\xB7 " + x)
                  )
                )
              ) : null
            );
          })(),
          detail.path ? h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uD30C\uC77C"),
            h2(
              "span",
              {
                className: "rt-mono",
                style: { wordBreak: "break-all" }
              },
              detail.path
            )
          ) : null,
          h2(
            "pre",
            {
              className: "rt-md",
              style: {
                border: "1px solid var(--dsw-alias-border-l1)",
                borderRadius: 6,
                maxHeight: "52vh"
              }
            },
            detail.content || "(\uBE44\uC5B4 \uC788\uC74C)"
          )
        ) : h2(
          "div",
          { className: "rt-pane" },
          h2(
            "div",
            {
              style: {
                fontSize: 12,
                color: "var(--dsw-alias-label-secondary)",
                marginBottom: 8
              }
            },
            meta.note || "\uC2A4\uD0AC\uC740 DSH \uB124\uC774\uD2F0\uBE0C skill \uCCB4\uACC4\uAC00 \uAD00\uB9AC\uD558\uBA70, \uB808\uB4DC\uD300 \uC5D0\uC774\uC804\uD2B8\uB294 skill \uB3C4\uAD6C\uB85C \uD638\uCD9C\uD569\uB2C8\uB2E4."
          ),
          availSummary ? h2(
            "div",
            {
              style: {
                fontSize: 12,
                marginBottom: 8,
                display: "flex",
                gap: 6,
                flexWrap: "wrap",
                alignItems: "center"
              }
            },
            h2(
              "span",
              { className: "rt-avail rt-avail-available" },
              "\uC0AC\uC6A9 \uAC00\uB2A5 " + (availSummary.available || 0)
            ),
            availSummary.broken > 0 ? h2(
              "span",
              { className: "rt-avail rt-avail-broken" },
              "\uC0AC\uC6A9 \uBD88\uAC00 " + availSummary.broken
            ) : null,
            availSummary.unknown > 0 ? h2(
              "span",
              { className: "rt-avail rt-avail-unknown" },
              "\uC54C \uC218 \uC5C6\uC74C " + availSummary.unknown
            ) : null,
            h2(
              "span",
              { style: { color: "var(--dsw-alias-label-secondary)" } },
              "(" + (meta.availability && meta.availability.cached ? "\uCE90\uC2DC \uC2DC\uAC01 " : "\uAC80\uC0AC \uC2DC\uAC01 ") + (meta.availability && meta.availability.checked_at ? fmt(meta.availability.checked_at) : "\u2014") + ")"
            )
          ) : null,
          meta.availability && (meta.availability.broken || []).length > 0 ? h2(
            "div",
            { className: "rt-hint" },
            h2(
              "div",
              { style: { fontWeight: 600, marginBottom: 4 } },
              "\uC9C0\uAE08 \uC2E4\uD589\uD560 \uC218 \uC5C6\uB294 \uC2A4\uD0AC:"
            ),
            meta.availability.broken.slice(0, 12).map(
              (b) => h2(
                "div",
                { key: b.name },
                "\xB7 " + b.name + (b.problems && b.problems.length ? " \u2014 " + b.problems[0] : "")
              )
            )
          ) : null,
          (meta.byDir || []).slice(0, 6).map(
            (d) => h2(
              "div",
              {
                key: d.key,
                className: "rt-mono",
                style: {
                  fontSize: 11,
                  marginBottom: 2,
                  overflowWrap: "anywhere"
                }
              },
              d.n + "\uAC1C \xB7 " + d.key
            )
          ),
          (meta.byDir || []).length > 6 ? h2(
            "div",
            {
              style: {
                fontSize: 11,
                color: "var(--dsw-alias-label-secondary)"
              }
            },
            "\u2026\uADF8 \uBC16\uC5D0 " + ((meta.byDir || []).length - 6) + "\uAC1C \uB514\uB809\uD130\uB9AC(\uCD1D " + items.length + "\uAC1C \uC2A4\uD0AC)"
          ) : null,
          h2(
            "div",
            { className: "rt-empty" },
            "\uC67C\uCABD\uC5D0\uC11C \uC2A4\uD0AC\uC744 \uC120\uD0DD\uD558\uBA74 \uB0B4\uC6A9\uC774 \uBCF4\uC785\uB2C8\uB2E4"
          )
        )
      )
    );
  }
  const SEV_LABEL = {
    critical: "\uCE58\uBA85",
    high: "\uB192\uC74C",
    medium: "\uBCF4\uD1B5",
    low: "\uB0AE\uC74C",
    info: "\uC815\uBCF4"
  };
  const STATUS_LABEL = {
    candidate: "\uAC80\uC99D \uB300\uAE30",
    confirmed: "\uD655\uC778\uB428",
    "false-positive": "\uC624\uD0D0",
    exploited: "\uC775\uC2A4\uD50C\uB85C\uC787 \uC644\uB8CC",
    fixed: "\uC218\uC815\uB428"
  };
  const sevClass = (s) => "rt-sev rt-sev-" + (SEV_LABEL[s] ? s : "info");
  function targetKeyOf(v) {
    const t = String(v.target || "").trim();
    if (t !== "") {
      const url = /^([a-z][a-z0-9+.-]*:\/\/[^/?#\s]+)/i.exec(t);
      if (url) return url[1];
      const head = /^([^\s/?#]+)/.exec(t);
      if (head) return head[1];
      return t;
    }
    return v.asset_ip || "(\uB300\uC0C1 \uBBF8\uC9C0\uC815)";
  }
  function HttpBlock(props) {
    const text = String(props.text || "");
    if (!text) return null;
    const lines = text.split(/\r?\n/);
    const nodes = lines.map((ln, i) => {
      let cls = null;
      if (i === 0 && /^(GET|POST|PUT|DELETE|HEAD|OPTIONS|PATCH|TRACE)\s/.test(ln))
        cls = "rt-hl-req";
      else if (i === 0 && /^HTTP\//.test(ln)) cls = "rt-hl-res";
      else if (/^[A-Za-z0-9-]+:/.test(ln)) {
        const name2 = ln.split(":")[0].toLowerCase();
        if (name2 === "host" || name2 === "cookie" || name2 === "authorization" || name2 === "content-type")
          cls = "rt-hl-req";
      }
      return h2(
        "div",
        { key: "l" + i, className: cls || void 0 },
        ln === "" ? "\xA0" : ln
      );
    });
    return h2(
      "pre",
      { className: "rt-evi-body" + (props.compact ? " req" : "") },
      nodes
    );
  }
  function detailEvidence(v) {
    const evi = String(v.evidence || "").trim();
    const looksHttp = /^(GET|POST|PUT|DELETE|HEAD|OPTIONS|PATCH|HTTP\/)/m.test(evi) || /\n[A-Za-z-]+: /.test(evi);
    const blocks = [];
    if (evi) {
      blocks.push(
        h2(
          "div",
          { key: "ev", className: "rt-evi" },
          h2(
            "div",
            { className: "rt-evi-head" },
            "\uC99D\uAC70 \uC694\uC57D",
            h2(
              "span",
              { className: "rt-tag" },
              looksHttp ? "\uC6D0\uBCF8 \uBA54\uC2DC\uC9C0" : "\uD14D\uC2A4\uD2B8"
            ),
            h2("div", { className: "rt-spacer" }),
            h2(
              "button",
              {
                className: "rt-btn",
                style: { padding: "0 6px", fontSize: 11 },
                onClick: (e) => {
                  e.stopPropagation();
                  copyText(evi);
                }
              },
              "\uBCF5\uC0AC"
            )
          ),
          looksHttp ? h2(HttpBlock, { text: evi }) : h2("pre", { className: "rt-evi-body" }, evi)
        )
      );
    }
    const http = v.http_evidence || [];
    for (const e of http) {
      blocks.push(
        h2(
          "div",
          { key: "h" + e.id, className: "rt-evi" },
          h2(
            "div",
            { className: "rt-evi-head" },
            e.label || "HTTP \uC99D\uAC70",
            h2(
              "span",
              { className: "rt-tag" },
              (e.method || "") + " " + (e.status === null || e.status === void 0 ? "" : e.status)
            ),
            h2("div", { className: "rt-spacer" }),
            h2(
              "span",
              {
                style: {
                  fontWeight: 400,
                  color: "var(--dsw-alias-label-secondary)"
                }
              },
              fmt(e.captured_at || e.created_at)
            )
          ),
          e.request ? h2(
            "div",
            null,
            h2(
              "div",
              { className: "rt-evi-head", style: { borderTop: "none" } },
              "\u25B8 \uC694\uCCAD(Burp Repeater\uC5D0 \uADF8\uB300\uB85C \uBD99\uC5EC\uB123\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4)"
            ),
            h2(HttpBlock, { text: e.request, compact: true })
          ) : null,
          e.response ? h2(
            "div",
            null,
            h2("div", { className: "rt-evi-head" }, "\u25B8 \uC751\uB2F5"),
            h2(HttpBlock, { text: e.response })
          ) : null,
          e.note ? h2(
            "pre",
            { className: "rt-evi-body", style: { maxHeight: 80 } },
            e.note
          ) : null
        )
      );
    }
    if (blocks.length === 0) {
      blocks.push(
        h2(
          "div",
          { key: "none", className: "rt-kv" },
          h2("b", null, "\uC99D\uAC70"),
          h2(
            "span",
            { style: { color: "var(--dsw-alias-state-error-primary)" } },
            "\uB204\uB77D \u2014 \uAC80\uC99D\uB418\uC9C0 \uC54A\uC558\uAC70\uB098 \uC99D\uAC70\uAC00 \uC5C6\uB294 \uCDE8\uC57D\uC810\uC740 \uBCF4\uACE0\uC11C\uC5D0 \uBC18\uC601\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. redteam_http_evidence_add\uB85C \uC99D\uC801\uC744 \uCD94\uAC00\uD574 \uC8FC\uC138\uC694"
          )
        )
      );
    }
    return h2("div", { key: "eviwrap" }, blocks);
  }
  function FindingsTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [sev, setSev] = import_react2.default.useState("");
    const [status, setStatus] = import_react2.default.useState("");
    const [q, setQ] = import_react2.default.useState("");
    const [qApplied, setQApplied] = import_react2.default.useState("");
    const [state, setState] = import_react2.default.useState({
      loading: false,
      error: null,
      total: 0,
      items: [],
      stats: null
    });
    const [creds, setCreds] = import_react2.default.useState([]);
    const [accesses, setAccesses] = import_react2.default.useState([]);
    const [files, setFiles] = import_react2.default.useState([]);
    const [openId, setOpenId] = import_react2.default.useState(null);
    const [msg, setMsg] = import_react2.default.useState(null);
    const [subTab, setSubTab] = import_react2.default.useState("vulns");
    const [grouped, setGrouped] = import_react2.default.useState(true);
    const collapse = useCollapse("findings:" + eng);
    const load = () => {
      if (!eng) return;
      api({
        op: "vulns",
        engagement: eng,
        severity: sev || void 0,
        status: status || void 0,
        q: qApplied || void 0,
        limit: 200
      }).then(
        (r) => {
          if (!r || r.ok === false) {
            setState({
              loading: false,
              error: r && r.error || "\uC870\uD68C \uC2E4\uD328",
              total: 0,
              items: [],
              stats: null
            });
            return;
          }
          setState({
            loading: false,
            error: null,
            total: r.total,
            items: r.items || [],
            stats: r.stats || null
          });
        },
        (e) => setState({
          loading: false,
          error: String(e && e.message || e),
          total: 0,
          items: [],
          stats: null
        })
      );
      api({ op: "credentials", engagement: eng }).then(
        (r) => setCreds(r && r.items || []),
        () => {
        }
      );
      api({ op: "access", engagement: eng }).then(
        (r) => setAccesses(r && r.items || []),
        () => {
        }
      );
      api({ op: "attackFiles", engagement: eng }).then(
        (r) => setFiles(r && r.items || []),
        () => {
        }
      );
    };
    import_react2.default.useEffect(load, [eng, sev, status, qApplied, refreshKey]);
    const setVulnStatus = (id, next) => {
      setMsg(null);
      api({
        op: "updateVuln",
        engagement: eng,
        id,
        patch: { status: next }
      }).then(
        (r) => {
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uAC31\uC2E0 \uC2E4\uD328" });
            return;
          }
          setMsg({
            ok: "\u201C" + (STATUS_LABEL[next] || next) + "\u201D(\uC73C)\uB85C \uAC31\uC2E0\uD588\uC2B5\uB2C8\uB2E4"
          });
          load();
        },
        (e) => setMsg({ err: String(e && e.message || e) })
      );
    };
    const stats = state.stats && state.stats.bySeverity ? state.stats : { bySeverity: {}, byStatus: {} };
    const needRestart = state.error !== null && String(state.error).indexOf("unknown op") >= 0;
    const allFiles = (files || []).flatMap(
      (g) => (g.files || []).map((f) => Object.assign({ target: g.target }, f))
    );
    const filesByVuln = /* @__PURE__ */ new Map();
    const orphanFiles = [];
    for (const f of allFiles) {
      const vid = f.vuln_id === null || f.vuln_id === void 0 ? null : Number(f.vuln_id);
      if (vid === null) {
        orphanFiles.push(f);
        continue;
      }
      if (!filesByVuln.has(vid)) filesByVuln.set(vid, []);
      filesByVuln.get(vid).push(f);
    }
    const concl = (key, label, value, active, onClick) => h2(
      "span",
      Object.assign(
        {
          key,
          className: "rt-concl-i" + (active ? " on" : ""),
          title: "\uD074\uB9AD\uD558\uBA74 \uD544\uD130 / \uB2E4\uC2DC \uD074\uB9AD\uD558\uBA74 \uD574\uC81C"
        },
        clickable(onClick, {
          label: "\u201C" + label + "\u201D\uB85C \uD544\uD130(" + (value || 0) + ")",
          expanded: active
        })
      ),
      h2("b", null, String(value || 0)),
      h2("span", null, label)
    );
    const conclusion = h2(
      "div",
      { className: "rt-concl" },
      concl(
        "conf",
        "\uD655\uC778\uB428",
        stats.byStatus.confirmed || 0,
        status === "confirmed",
        () => setStatus((v) => v === "confirmed" ? "" : "confirmed")
      ),
      concl(
        "exp",
        "\uC775\uC2A4\uD50C\uB85C\uC787 \uC644\uB8CC",
        stats.byStatus.exploited || 0,
        status === "exploited",
        () => setStatus((v) => v === "exploited" ? "" : "exploited")
      ),
      concl(
        "crit",
        "\uCE58\uBA85",
        stats.bySeverity.critical || 0,
        sev === "critical",
        () => setSev((v) => v === "critical" ? "" : "critical")
      ),
      concl(
        "high",
        "\uB192\uC74C",
        stats.bySeverity.high || 0,
        sev === "high",
        () => setSev((v) => v === "high" ? "" : "high")
      ),
      concl(
        "med",
        "\uBCF4\uD1B5",
        stats.bySeverity.medium || 0,
        sev === "medium",
        () => setSev((v) => v === "medium" ? "" : "medium")
      ),
      concl("gain", "\uAD8C\uD55C \uD68D\uB4DD", stats.withGained || 0, false, () => {
      }),
      h2("div", { className: "rt-spacer" }),
      h2(
        "span",
        { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)" } },
        "\uAE30\uBCF8\uC740 \uB300\uC0C1\uBCC4 \uC9D1\uACC4 \xB7 \uCD1D " + (stats.targetGroups || 0) + "\uAC1C \uB300\uC0C1"
      )
    );
    const head = h2(
      "div",
      { className: "rt-vrow head" },
      h2("span", null, "\uB4F1\uAE09"),
      h2("span", null, "\uCDE8\uC57D\uC810 / \uBC88\uD638"),
      h2("span", null, "\uB300\uC0C1"),
      h2("span", null, "\uD68D\uB4DD\uD55C \uAC83"),
      h2("span", null, "\uC0C1\uD0DC"),
      h2("span", null, "\uC2E0\uB8B0\uB3C4")
    );
    const vulnRows = (v, compact) => {
      const out = [];
      const gainedList = String(v.gained || "").split(/[,\u3001;\uFF0C\uFF1B]/).map((x) => x.trim()).filter(Boolean);
      const open = openId === v.id;
      out.push(
        h2(
          "div",
          {
            key: "v" + v.id,
            className: "rt-vrow",
            role: "button",
            tabIndex: 0,
            style: compact ? {
              cursor: "pointer",
              gridTemplateColumns: "58px minmax(0,1fr) 104px 68px"
            } : { cursor: "pointer" },
            onClick: () => setOpenId(open ? null : v.id),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpenId(open ? null : v.id);
              }
            }
          },
          h2(
            "span",
            null,
            h2(
              "span",
              { className: sevClass(v.severity) },
              SEV_LABEL[v.severity] || v.severity
            )
          ),
          h2(
            "span",
            { title: v.title || "" },
            h2("span", { className: "rt-sec-caret" }, open ? "\u25BE" : "\u25B8"),
            (v.cve ? v.cve + " " : "") + (v.title || "")
          ),
          compact ? null : h2(
            "span",
            { className: "rt-mono", title: v.target || "" },
            v.target || v.asset_ip || "\u2014"
          ),
          h2(
            "span",
            { title: v.gained || "" },
            gainedList.length ? h2(
              "span",
              {
                className: "rt-gain",
                style: {
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  display: "inline-block"
                }
              },
              gainedList[0] + (gainedList.length > 1 ? " +" + (gainedList.length - 1) : "")
            ) : h2(
              "span",
              { style: { color: "var(--dsw-alias-label-secondary)" } },
              "\u2014"
            )
          ),
          h2(
            "span",
            null,
            h2(
              "span",
              { className: "rt-tag" },
              STATUS_LABEL[v.status] || v.status
            )
          ),
          compact ? null : h2(
            "span",
            null,
            v.confidence === null || v.confidence === void 0 ? "\u2014" : Math.round(v.confidence * 100) + "%"
          )
        )
      );
      if (openId !== v.id) return out;
      out.push(
        h2(
          "div",
          {
            key: "vd" + v.id,
            className: "rt-vrow",
            style: { cursor: "default", gridTemplateColumns: "1fr" }
          },
          h2(
            "div",
            { className: "rt-vdetail" },
            h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uD68D\uB4DD\uD55C \uAC83"),
              gainedList.length ? h2(
                "span",
                null,
                gainedList.map(
                  (g, gi) => h2(
                    "span",
                    {
                      key: "g" + gi,
                      className: "rt-gain",
                      style: { marginRight: 6 }
                    },
                    g
                  )
                )
              ) : h2(
                "span",
                { style: { color: "var(--dsw-alias-label-secondary)" } },
                "\uBBF8\uAE30\uB85D \u2014 \uAD8C\uD55C/\uC131\uACFC\uB97C \uC5BB\uC73C\uBA74 redteam_vuln_update\uB85C gained\uB97C \uBCF4\uAC15\uD558\uC138\uC694(\uC608: \uC11C\uBC84 \uAD8C\uD55C, \uB0B4\uBD80\uB9DD \uD130\uB110, \uBC31\uC5D4\uB4DC \uAD00\uB9AC\uC790 \uACC4\uC815)"
              )
            ),
            h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uB300\uC0C1"),
              h2(
                "span",
                { className: "rt-mono", style: { wordBreak: "break-all" } },
                v.target || "\u2014"
              )
            ),
            h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uC790\uC0B0"),
              h2(
                "span",
                null,
                (v.asset_ip || "\u2014") + " \xB7 " + (v.segment_cidr || "")
              )
            ),
            h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uCD9C\uCC98"),
              h2(
                "span",
                null,
                (v.source || "\u2014") + " \xB7 " + (v.found_by_agent || "\u2014") + " \xB7 " + fmt(v.found_at)
              )
            ),
            detailEvidence(v),
            (() => {
              const mine = filesByVuln.get(Number(v.id)) || [];
              return h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uACF5\uACA9 \uD30C\uC77C"),
                mine.length ? h2(
                  "span",
                  null,
                  mine.map(
                    (f, fi) => h2(
                      "div",
                      { key: "af" + fi, style: { marginBottom: 3 } },
                      "\xB7 " + (f.kind ? "[" + f.kind + "] " : "") + (f.name || "(\uC774\uB984 \uC5C6\uC74C)") + (f.description ? " \u2014 " + f.description : ""),
                      h2(
                        "div",
                        {
                          className: "rt-mono",
                          style: {
                            fontSize: 11,
                            marginLeft: 12,
                            color: "var(--dsw-alias-label-secondary)",
                            overflowWrap: "anywhere"
                          }
                        },
                        f.path || ""
                      )
                    )
                  )
                ) : h2(
                  "span",
                  { style: { color: "var(--dsw-alias-label-secondary)" } },
                  "(\uC5C6\uC74C) redteam_attack_file_add\uB85C \uC774 \uCDE8\uC57D\uC810\uC744 \uB6AB\uC740 \uC2A4\uD06C\uB9BD\uD2B8/\uC6F9\uC178/EXP\uB97C vuln_id\uC640 \uD568\uAED8 \uC544\uCE74\uC774\uBE0C\uD574 \uC8FC\uC138\uC694"
                )
              );
            })(),
            h2(
              "div",
              { className: "rt-actions" },
              h2(
                "button",
                {
                  className: "rt-btn",
                  onClick: (e) => {
                    e.stopPropagation();
                    setVulnStatus(v.id, "confirmed");
                  }
                },
                "\uD655\uC778"
              ),
              h2(
                "button",
                {
                  className: "rt-btn",
                  onClick: (e) => {
                    e.stopPropagation();
                    setVulnStatus(v.id, "exploited");
                  }
                },
                "\uC775\uC2A4\uD50C\uB85C\uC787 \uC644\uB8CC"
              ),
              h2(
                "button",
                {
                  className: "rt-btn",
                  onClick: (e) => {
                    e.stopPropagation();
                    setVulnStatus(v.id, "false-positive");
                  }
                },
                "\uC624\uD0D0"
              ),
              h2(
                "button",
                {
                  className: "rt-btn",
                  onClick: (e) => {
                    e.stopPropagation();
                    setVulnStatus(v.id, "fixed");
                  }
                },
                "\uC218\uC815\uB428"
              )
            )
          )
        )
      );
      return out;
    };
    const rows = [];
    if (grouped) {
      const groups = /* @__PURE__ */ new Map();
      for (const v of state.items) {
        const key = targetKeyOf(v);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(v);
      }
      const SEV_RANK = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };
      const list = Array.from(groups.entries()).map(([key, vs]) => ({
        key,
        vulns: vs,
        top: vs.slice().sort(
          (a, b) => (SEV_RANK[a.severity] ?? 9) - (SEV_RANK[b.severity] ?? 9)
        )[0],
        gained: Array.from(
          new Set(
            vs.flatMap(
              (v) => String(v.gained || "").split(/[,\u3001;\uFF0C\uFF1B]/).map((x) => x.trim()).filter(Boolean)
            )
          )
        ),
        exploited: vs.filter((v) => v.status === "exploited").length
      })).sort(
        (a, b) => (SEV_RANK[a.top.severity] ?? 9) - (SEV_RANK[b.top.severity] ?? 9) || b.vulns.length - a.vulns.length
      );
      for (const g of list) {
        const key = "target:" + g.key;
        const defOpen = false;
        rows.push(
          h2(
            Section,
            {
              key: "sec:" + g.key,
              tone: "target",
              title: g.key,
              count: g.vulns.length + "\uAC1C \uCDE8\uC57D\uC810",
              sub: [
                SEV_LABEL[g.top.severity] || g.top.severity,
                g.exploited ? "\uC775\uC2A4\uD50C\uB85C\uC787 \uC644\uB8CC " + g.exploited : null,
                g.top.asset_ip && g.top.asset_ip !== g.key ? "\uC790\uC0B0 " + g.top.asset_ip : null
              ].filter(Boolean).join(" \xB7 "),
              right: g.gained.length ? g.gained.slice(0, 2).join(" / ") + (g.gained.length > 2 ? " +" + (g.gained.length - 2) : "") : "\uAD8C\uD55C \uBBF8\uAE30\uB85D",
              open: collapse.isOpen(key, defOpen),
              onToggle: collapse.toggle(key, defOpen)
            },
            g.vulns.map((v) => vulnRows(v, true))
          )
        );
      }
      if (!list.length && !state.loading && !state.error) {
        rows.push(
          h2("div", { key: "none", className: "rt-empty" }, "\uCDE8\uC57D\uC810 \uAE30\uB85D \uC5C6\uC74C")
        );
      }
    } else {
      for (const v of state.items) rows.push(...vulnRows(v));
    }
    const toolbar = h2(
      "div",
      { className: "rt-toolbar" },
      h2("input", {
        className: "rt-input",
        style: { flex: "1 1 140px" },
        placeholder: "\uC81C\uBAA9 / CVE / \uB300\uC0C1 \uAC80\uC0C9(Enter)",
        value: q,
        onChange: (e) => setQ(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter") setQApplied(q);
        }
      }),
      h2(
        "button",
        { className: "rt-btn", onClick: () => setQApplied(q) },
        "\uAC80\uC0C9"
      ),
      h2(
        "select",
        {
          className: "rt-input",
          value: sev,
          onChange: (e) => setSev(e.target.value)
        },
        h2("option", { value: "" }, "\uBAA8\uB4E0 \uB4F1\uAE09"),
        h2("option", { value: "critical" }, "\uCE58\uBA85"),
        h2("option", { value: "high" }, "\uB192\uC74C"),
        h2("option", { value: "medium" }, "\uBCF4\uD1B5"),
        h2("option", { value: "low" }, "\uB0AE\uC74C"),
        h2("option", { value: "info" }, "\uC815\uBCF4")
      ),
      h2(
        "select",
        {
          className: "rt-input",
          value: status,
          onChange: (e) => setStatus(e.target.value)
        },
        h2("option", { value: "" }, "\uBAA8\uB4E0 \uC0C1\uD0DC"),
        h2("option", { value: "candidate" }, "\uAC80\uC99D \uB300\uAE30"),
        h2("option", { value: "confirmed" }, "\uD655\uC778\uB428"),
        h2("option", { value: "exploited" }, "\uC775\uC2A4\uD50C\uB85C\uC787 \uC644\uB8CC"),
        h2("option", { value: "false-positive" }, "\uC624\uD0D0"),
        h2("option", { value: "fixed" }, "\uC218\uC815\uB428")
      )
    );
    const credSection = h2(
      "div",
      null,
      h2(
        "div",
        { className: "rt-section" },
        "\uC790\uACA9 \uC99D\uBA85 \xB7 " + creds.length + (creds.length ? "(\uD3C9\uBB38 \uADF8\uB300\uB85C \uD45C\uC2DC \u2014 \uD654\uBA74 \uACF5\uC720\xB7\uB179\uD654\uC5D0 \uC8FC\uC758)" : "")
      ),
      creds.length ? h2(
        "div",
        { style: { padding: "4px 10px 0" } },
        creds.map(
          (c) => h2(
            "div",
            { key: "c" + c.id, className: "rt-cred" },
            h2(
              "div",
              { className: "rt-cred-head" },
              h2("span", { className: "rt-cred-host" }, c.host),
              c.username ? h2("span", { className: "rt-tag" }, c.username) : null,
              h2(
                "span",
                { className: "rt-tag rt-tag-passive" },
                c.secret_type || "password"
              ),
              c.privilege ? h2(
                "span",
                { className: "rt-tag rt-tag-active" },
                c.privilege
              ) : null,
              h2("div", { className: "rt-spacer" }),
              h2(
                "button",
                {
                  className: "rt-btn",
                  style: { padding: "0 6px", fontSize: 11 },
                  onClick: (e) => {
                    e.stopPropagation();
                    copyText(String(c.secret_value || ""));
                  }
                },
                "\uBCF5\uC0AC"
              )
            ),
            c.secret_value ? h2(
              "div",
              { className: "rt-secret", title: "\uD074\uB9AD\uD558\uBA74 \uC804\uCCB4 \uC120\uD0DD" },
              c.secret_value
            ) : h2(
              "div",
              { className: "rt-secret-none" },
              "\uD3C9\uBB38 \uBBF8\uAE30\uB85D \u2014 redteam_credential_add\uC758 secret_value\uB85C \uBCF4\uAC15\uD574\uC57C \uD328\uB110\uC5D0 \uBC14\uB85C \uD45C\uC2DC\uB429\uB2C8\uB2E4"
            ),
            h2(
              "div",
              { className: "rt-cred-meta" },
              [
                c.source ? "\uCD9C\uCC98 " + c.source : null,
                c.tool ? "\uB3C4\uAD6C " + c.tool : null,
                c.secret_ref ? "\uC99D\uAC70 " + c.secret_ref : null,
                c.found_by_agent ? "by " + c.found_by_agent : null,
                c.found_at ? fmt(c.found_at) : null
              ].filter(Boolean).join(" \xB7 ")
            ),
            c.note ? h2("div", { className: "rt-cred-meta" }, "\uBE44\uACE0: " + c.note) : null
          )
        )
      ) : h2(
        "div",
        { className: "rt-empty" },
        "\uC790\uACA9 \uC99D\uBA85 \uC5C6\uC74C(\uD328\uC2A4\uC6CC\uB4DC/\uD0A4/Hash\uB97C \uC5BB\uC740 \uB4A4 redteam_credential_add\uB85C \uC800\uC7A5\uD558\uBA74 \uC989\uC2DC \uC7AC\uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4)"
      )
    );
    const accessSection = h2(
      "div",
      null,
      h2(
        "div",
        { className: "rt-section" },
        "\uD68D\uB4DD\uD55C \uC811\uADFC \uC138\uC158 \xB7 " + accesses.length
      ),
      accesses.length ? accesses.map(
        (a) => h2(
          "div",
          {
            key: "a" + a.id,
            className: "rt-vrow",
            style: {
              cursor: "default",
              gridTemplateColumns: "1fr 110px 80px 80px 1fr"
            }
          },
          h2("span", { className: "rt-mono" }, a.host),
          h2("span", null, a.username || "\u2014"),
          h2(
            "span",
            null,
            h2(
              "span",
              { className: "rt-tag rt-tag-active" },
              a.method || "\u2014"
            )
          ),
          h2("span", null, a.privilege || "\u2014"),
          h2(
            "span",
            { className: "rt-mono", title: a.session_ref || "" },
            a.session_ref || "\u2014"
          )
        )
      ) : h2("div", { className: "rt-empty" }, "\uC5C6\uC74C")
    );
    const subTabBtn = (key, label, n) => h2(
      "span",
      Object.assign(
        {
          className: "rt-subtab" + (subTab === key ? " on" : "")
        },
        clickable(() => setSubTab(key), {
          label: label + "(" + n + ")",
          expanded: subTab === key
        })
      ),
      label + " " + n
    );
    return h2(
      "div",
      { className: "rt-main" },
      toolbar,
      conclusion,
      h2(
        "div",
        { className: "rt-subtabs" },
        subTabBtn("vulns", "\uCDE8\uC57D\uC810", state.total || 0),
        subTabBtn("files", "\uACF5\uACA9 \uD30C\uC77C", allFiles.length),
        subTabBtn("creds", "\uC790\uACA9 \uC99D\uBA85", creds.length),
        subTabBtn("access", "\uC811\uADFC \uC138\uC158", accesses.length),
        h2("div", { className: "rt-spacer" }),
        grouped ? h2(
          "button",
          {
            className: "rt-btn",
            title: "\uBAA8\uB4E0 \uB300\uC0C1 \uD3BC\uCE58\uAE30",
            onClick: () => collapse.setAll(
              (state.items || []).map((v) => "target:" + targetKeyOf(v)),
              true
            )
          },
          "\uC804\uCCB4 \uD3BC\uCE58\uAE30"
        ) : null,
        grouped ? h2(
          "button",
          {
            className: "rt-btn",
            title: "\uBAA8\uB4E0 \uB300\uC0C1 \uC811\uAE30",
            onClick: () => collapse.setAll(
              (state.items || []).map((v) => "target:" + targetKeyOf(v)),
              false
            )
          },
          "\uC804\uCCB4 \uC811\uAE30"
        ) : null,
        h2(
          "button",
          {
            className: "rt-btn" + (grouped ? " rt-btn-primary" : ""),
            title: grouped ? "\uD604\uC7AC: \uB300\uC0C1\uBCC4 \uC9D1\uACC4(\uC5B4\uB290 \uC790\uC0B0\uC774 \uC5B4\uB5BB\uAC8C \uB6AB\uB838\uB294\uC9C0 \uBA3C\uC800 \uBD05\uB2C8\uB2E4)" : "\uD604\uC7AC: \uCDE8\uC57D\uC810 \uD55C \uC904\uC529 \uB098\uC5F4",
            onClick: () => setGrouped((g) => !g)
          },
          grouped ? "\uB300\uC0C1\uBCC4 \uC9D1\uACC4" : "\uAC1C\uBCC4 \uB098\uC5F4"
        )
      ),
      msg ? h2(
        "div",
        { className: msg.err ? "rt-err" : "rt-foot" },
        msg.err || msg.ok
      ) : null,
      needRestart ? h2(
        "div",
        { className: "rt-empty" },
        "\uC774 \uBAA8\uB4C8\uC758 \uD638\uC2A4\uD2B8 \uCF54\uB4DC\uAC00 \uAC31\uC2E0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uD638\uC2A4\uD2B8(\uACF5\uC2DD exe / \uD55C\uAD6D\uC5B4\uD310 / dsh web)\uB97C \uD55C \uBC88 \uC7AC\uC2DC\uC791\uD574\uC57C \uC801\uC6A9\uB429\uB2C8\uB2E4"
      ) : null,
      state.error && !needRestart ? h2("div", { className: "rt-err" }, state.error) : null,
      subTab === "files" ? h2(
        "div",
        { className: "rt-body", style: { overflow: "auto" } },
        h2(
          "div",
          { className: "rt-hint", style: { marginBottom: 8 } },
          "\uACF5\uACA9 \uD30C\uC77C\uC740 \uD0C0\uAE43 \uB514\uB809\uD130\uB9AC \uB2E8\uC704\uB85C \uC815\uB9AC\uB429\uB2C8\uB2E4(\uC61B \u201C\uACF5\uACA9 \uD30C\uC77C\u201D \uD0ED). \uAC01 \uCDE8\uC57D\uC810\uC5D0 \uC5F0\uACB0\uB41C \uD30C\uC77C\uB3C4 \uD574\uB2F9 \uCDE8\uC57D\uC810 \uC0C1\uC138\uC5D0\uC11C \uBC14\uB85C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4." + (orphanFiles.length ? " \uD604\uC7AC vuln_id\uAC00 \uC5F0\uACB0\uB418\uC9C0 \uC54A\uC740 \uD30C\uC77C\uC774 " + orphanFiles.length + "\uAC1C \uC788\uC73C\uB2C8 \uCDE8\uC57D\uC810\uACFC \uB300\uC751\uB418\uB3C4\uB85D \uBCF4\uAC15\uC744 \uAD8C\uD569\uB2C8\uB2E4." : "")
        ),
        h2(AttackFilesTab, { engagement: eng, refreshKey })
      ) : subTab === "creds" ? h2(
        "div",
        { className: "rt-body", style: { overflow: "auto" } },
        credSection
      ) : subTab === "access" ? h2(
        "div",
        { className: "rt-body", style: { overflow: "auto" } },
        accessSection
      ) : h2(
        "div",
        { className: "rt-table" },
        grouped ? null : head,
        rows,
        !state.loading && !state.items.length && !state.error ? h2("div", { className: "rt-empty" }, "\uCDE8\uC57D\uC810 \uAE30\uB85D \uC5C6\uC74C") : null
      )
    );
  }
  const STAGE_LABEL = {
    recon: "\uC815\uBCF4 \uC218\uC9D1",
    vuln: "\uCDE8\uC57D\uC810 \uBC1C\uACAC",
    exploit: "\uCDE8\uC57D\uC810 \uC775\uC2A4\uD50C\uB85C\uC787",
    access: "\uAD8C\uD55C \uD68D\uB4DD",
    pivot: "\uB0B4\uBD80\uB9DD \uB3CC\uD30C",
    data: "\uBBFC\uAC10 \uB370\uC774\uD130",
    other: "\uAE30\uD0C0"
  };
  function ChainTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [loading, setLoading] = import_react2.default.useState(false);
    const [view, setView] = import_react2.default.useState("A");
    const [openId, setOpenId] = import_react2.default.useState(null);
    const load = () => {
      if (!eng) return;
      setLoading(true);
      api({ op: "scoreChain", engagement: eng }).then(
        (r) => {
          setLoading(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setData(r);
        },
        (e) => {
          setLoading(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    import_react2.default.useEffect(load, [eng, refreshKey]);
    const stages = data && data.stages || [];
    const summary = data && data.summary || null;
    const toggle = (id) => setOpenId((cur) => cur === id ? null : id);
    const CIRCLED = ["\u2460", "\u2461", "\u2462", "\u2463", "\u2464", "\u2465"];
    const hitDetail = (x) => h2(
      "div",
      { className: "rt-flow-detail" },
      h2(
        "div",
        { className: "rt-kv" },
        h2("b", null, "\uB300\uC0C1"),
        h2(
          "span",
          { className: "rt-mono", style: { wordBreak: "break-all" } },
          x.target || "\u2014"
        )
      ),
      x.asset_ip ? h2(
        "div",
        { className: "rt-kv" },
        h2("b", null, "\uC790\uC0B0"),
        h2("span", { className: "rt-mono" }, x.asset_ip)
      ) : null,
      x.vuln_title ? h2(
        "div",
        { className: "rt-kv" },
        h2("b", null, "\uC774\uC6A9 \uCDE8\uC57D\uC810"),
        h2(
          "span",
          null,
          [x.vuln_cve, x.vuln_title].filter(Boolean).join(" ")
        )
      ) : null,
      h2(
        "div",
        { className: "rt-kv" },
        h2("b", null, "\uD69F\uC218"),
        h2(
          "span",
          null,
          "\uAC19\uC740 \uC720\uD615 " + x.nth_of_point + "\uBC88\uC9F8 \xB7 +" + (x.points || 0) + "\uC810"
        )
      ),
      h2(
        "div",
        { className: "rt-kv" },
        h2("b", null, "\uAE30\uB85D"),
        h2(
          "span",
          null,
          fmt(x.recorded_at) + (x.recorded_by ? " \xB7 " + x.recorded_by : "")
        )
      ),
      x.evidence ? h2(Clip, { label: "\uACB0\uACFC\uC640 \uC99D\uAC70", text: x.evidence }) : null
    );
    const hitRow = (x) => h2(
      "div",
      {
        key: "h" + x.id,
        className: "rt-ap-hit" + (openId === x.id ? " open" : ""),
        role: "button",
        tabIndex: 0,
        onClick: () => toggle(x.id),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle(x.id);
          }
        }
      },
      h2(
        "div",
        { className: "rt-ap-hit-head" },
        h2(
          "span",
          {
            className: "rt-ap-pts" + (x.counted ? "" : " uncounted"),
            title: x.capped_reason || void 0
          },
          "+" + (x.counted ? x.points || 0 : 0)
        ),
        h2("span", { className: "rt-ap-hit-name" }, x.point_name),
        x.capped ? h2(
          "span",
          {
            className: "rt-tag rt-tag-warn",
            title: x.capped_reason || "\uAC19\uC740 \uC790\uC0B0\xB7\uAC19\uC740 \uD3EC\uD2B8\uC5D0\uC11C\uB294 \uC810\uC218\uAC00 \uAC00\uC7A5 \uB192\uC740 \uD55C \uAC74\uB9CC \uC778\uC815\uD569\uB2C8\uB2E4"
          },
          "\uC11C\uBE44\uC2A4 \uC0C1\uD55C \uB3C4\uB2EC \xB7 \uBBF8\uC9D1\uACC4"
        ) : null,
        x.nth_of_point > 1 ? h2(
          "span",
          { className: "rt-ap-nth" },
          "\uAC19\uC740 \uC720\uD615 " + x.nth_of_point + "\uBC88\uC9F8"
        ) : null,
        h2(
          "span",
          { className: "rt-ap-hit-target" },
          x.target || x.asset_ip || "\u2014"
        )
      ),
      x.action ? h2(
        "div",
        {
          className: "rt-ap-act" + (x.action_inferred ? " inferred" : "")
        },
        "\uB3D9\uC791: " + (x.action.title || "(\uC774\uB984 \uC5C6\uB294 \uB2E8\uACC4)") + (x.action_inferred ? "(\uCD94\uB860)" : "")
      ) : null,
      openId === x.id ? hitDetail(x) : null
    );
    const assetRow = (a) => h2(
      "div",
      { key: "a" + a.id, className: "rt-ap-asset" },
      h2(
        "span",
        {
          className: "rt-scope rt-scope-" + (a.scope === "internal" ? "internal" : "external")
        },
        a.scope === "internal" ? "\uB0B4" : "\uC678"
      ),
      h2("span", { className: "rt-mono", style: { fontWeight: 600 } }, a.ip),
      a.segment_cidr ? h2("span", { className: "rt-ap-nth" }, a.segment_cidr) : null,
      h2("span", { className: "rt-ap-nth" }, "\uD3EC\uD2B8 " + (a.open_ports || 0)),
      a.vulns ? h2("span", { className: "rt-ap-nth" }, "\uCDE8\uC57D\uC810 " + a.vulns) : null,
      a.priority ? h2("span", { className: "rt-tag" }, "\uACF5\uB7B5 " + a.priority) : null,
      h2("div", { className: "rt-spacer" }),
      h2("span", { className: "rt-ap-pts" }, "+" + (a.points || 0) + "\uC810"),
      h2("span", { className: "rt-ap-nth" }, (a.hits || 0) + "\uD68C")
    );
    const stageA = (st, i) => {
      const isRecon = st.code === "recon";
      const body = [];
      if (isRecon) {
        body.push(
          h2(
            "div",
            { key: "at", className: "rt-ap-sub" },
            "\uC810\uC218\uB97C \uB0B8 \uC790\uC0B0 \xB7 " + st.assetCount + "\uB300"
          )
        );
        body.push(
          h2(
            "div",
            { key: "al", className: "rt-ap-assets" },
            st.assets.length ? st.assets.map(assetRow) : h2(
              "div",
              { className: "rt-ap-none" },
              "\uC544\uC9C1 \uC810\uC218\uB97C \uB0B8 \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"
            )
          )
        );
      } else {
        body.push(
          h2(
            "div",
            { key: "ht", className: "rt-ap-sub" },
            "\uC774 \uB2E8\uACC4 \uC801\uC911 " + st.hits + "\uD68C" + (st.points ? " \xB7 +" + st.points + "\uC810" : "")
          )
        );
        body.push(
          h2(
            "div",
            { key: "hl", className: "rt-ap-hits" },
            st.items.length ? st.items.map(hitRow) : h2(
              "div",
              { className: "rt-ap-none" },
              "\uC774 \uB2E8\uACC4\uB294 \uC544\uC9C1 \uB4DD\uC810\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"
            )
          )
        );
        if (st.code === "boundary") {
          const selfOnly = (st.tunnels_self_only || []).length;
          body.push(
            h2(
              "div",
              { key: "tt", className: "rt-ap-sub" },
              "\uD0C0\uAE43 \uACBD\uACC4\uB97C \uB118\uC740 \uD1B5\uB85C \xB7 " + st.tunnels.length + "\uAC1C" + (selfOnly ? "(\uADF8 \uBC16\uC5D0 " + selfOnly + "\uAC1C\uB294 \uB0B4 VPS/\uC790\uCCB4 \uC11C\uBC84\uC5D0\uB9CC \uC788\uC5B4 \uB3CC\uD30C\uB85C \uBCF4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4)" : "")
            )
          );
          if (selfOnly && st.tunnels.length === 0) {
            body.push(
              h2(
                "div",
                { key: "tw", className: "rt-ap-none" },
                "\u26A0\uFE0F \uD604\uC7AC \uD1B5\uB85C\uAC00 \uBAA8\uB450 \uB0B4 \uC11C\uBC84\uC5D0\uB9CC \uC788\uC5B4 \uB300\uC0C1\uC5D0 \uB2FF\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4 \u2014 \uACBD\uACC4 \uB3CC\uD30C\uB85C \uC9D1\uACC4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB300\uC0C1 \uCE21\uC5D0\uC11C \uC2DC\uC791\uB418\uB294 \uD1B5\uB85C\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4(\uB0B4 \uCABD\uC73C\uB85C \uB9AC\uBC84\uC2A4 \uC178 / \uB300\uC0C1\uC5D0\uC11C frp \uD074\uB77C\uC774\uC5B8\uD2B8 \uC2E4\uD589 / \uB300\uC0C1 WebShell\uC744 \uACBD\uC720\uD55C suo5)."
              )
            );
          }
          body.push(
            h2(
              "div",
              { key: "tl", className: "rt-ap-tunnels" },
              st.tunnels.length ? st.tunnels.map(
                (t) => h2(
                  "div",
                  { key: "t" + t.id, className: "rt-ap-tunnel" },
                  h2(
                    "span",
                    { className: "rt-tag rt-tag-passive" },
                    t.kind || "tunnel"
                  ),
                  h2(
                    "span",
                    { className: "rt-mono", style: { fontWeight: 600 } },
                    t.listen || "\u2014"
                  ),
                  h2(
                    "span",
                    {
                      className: "rt-tag " + (t.status === "active" ? "rt-tag-live" : ""),
                      style: t.status === "active" ? {} : { opacity: 0.7 }
                    },
                    t.status === "active" ? "\uC0AC\uC6A9 \uAC00\uB2A5" : t.status || "\uC54C \uC218 \uC5C6\uC74C"
                  ),
                  h2(
                    "span",
                    {
                      className: "rt-ap-nth",
                      style: {
                        minWidth: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }
                    },
                    "\uB3C4\uB2EC " + (t.reach || "\u2014")
                  )
                )
              ) : h2(
                "div",
                { className: "rt-ap-none" },
                "\uC544\uC9C1 \uD130\uB110\uC774 \uC5C6\uC2B5\uB2C8\uB2E4(\uAD6C\uCD95\uD55C \uB4A4 redteam_tunnel_add\uB85C \uB4F1\uB85D\uD558\uC138\uC694)"
              )
            )
          );
        }
        if (st.assets.length && st.code !== "boundary") {
          body.push(
            h2(
              "div",
              { key: "at", className: "rt-ap-sub" },
              "\uAD00\uB828 \uC790\uC0B0 \xB7 " + st.assetCount + "\uB300"
            )
          );
          body.push(
            h2(
              "div",
              { key: "al", className: "rt-ap-assets" },
              st.assets.map(assetRow)
            )
          );
        }
      }
      return h2(
        "div",
        { key: "st" + st.code, className: "rt-ap-stage" },
        h2(
          "div",
          { className: "rt-ap-head", style: { borderLeftColor: st.color } },
          h2(
            "span",
            { className: "rt-ap-no", style: { background: st.color } },
            CIRCLED[i] || "0" + (i + 1)
          ),
          h2("span", { className: "rt-ap-name" }, st.name),
          st.subtitle ? h2("span", { className: "rt-ap-en" }, st.subtitle) : null,
          h2("div", { className: "rt-spacer" }),
          st.points > 0 ? h2(
            "span",
            {
              className: "rt-ap-pts",
              style: {
                background: st.color + "22",
                color: st.color,
                borderColor: st.color + "66"
              }
            },
            "+" + st.points
          ) : null,
          h2("span", { className: "rt-ap-cum" }, "\uB204\uC801 " + st.cumulative + "\uC810")
        ),
        h2(
          "div",
          { className: "rt-ap-goal", style: { borderLeftColor: st.color } },
          h2(
            "span",
            {
              className: "rt-ap-goal-tag",
              style: { color: st.color, borderColor: st.color + "66" }
            },
            "\uB2E8\uACC4 \uBAA9\uD45C"
          ),
          h2("span", null, st.goal)
        ),
        h2(
          "div",
          { className: "rt-ap-result", style: { borderLeftColor: st.color } },
          body
        ),
        i < stages.length - 1 ? h2(
          "div",
          { className: "rt-ap-trans" },
          h2("span", { className: "rt-flow-arrow" }, "\u25BC"),
          st.transition ? h2("span", { className: "rt-ap-trans-t" }, st.transition) : null,
          h2(
            "span",
            { className: "rt-ap-trans-t", style: { marginLeft: "auto" } },
            "\uB204\uC801 " + st.cumulative + "\uC810"
          )
        ) : h2(
          "div",
          { className: "rt-ap-trans" },
          h2("span", { className: "rt-flow-arrow" }, "\u25BC"),
          h2(
            "span",
            { className: "rt-ap-trans-t" },
            "\uD569\uACC4 " + (summary && summary.points || 0) + "\uC810"
          )
        )
      );
    };
    const stageB = (st, i) => h2(
      "div",
      { key: "c" + st.code, className: "rt-ap-col" },
      i > 0 ? h2("span", { className: "rt-ap-col-arrow" }, "\u25B6") : null,
      h2(
        "div",
        { className: "rt-hcol", style: { borderTopColor: st.color } },
        h2(
          "div",
          {
            className: "rt-ap-head",
            style: { borderLeftColor: st.color, padding: "5px 8px" }
          },
          h2(
            "span",
            {
              className: "rt-ap-no",
              style: {
                background: st.color,
                width: 16,
                height: 16,
                fontSize: 10
              }
            },
            String(i + 1)
          ),
          h2(
            "span",
            { className: "rt-ap-name", style: { fontSize: 12 } },
            st.name
          ),
          h2("div", { className: "rt-spacer" }),
          h2(
            "span",
            { className: "rt-ap-cum", style: { fontWeight: 700 } },
            st.cumulative
          )
        ),
        h2("div", { className: "rt-hcol-goal", title: st.goal }, st.goal),
        h2(
          "div",
          { className: "rt-hcol-body" },
          st.code === "boundary" ? h2(
            "div",
            null,
            h2(
              "div",
              { className: "rt-hcol-hit" },
              h2("span", { className: "rt-hcol-pts" }, "+" + st.points),
              h2(
                "span",
                { className: "rt-hcol-name" },
                "\uD130\uB110 " + st.tunnels.length + "\uAC1C"
              )
            ),
            st.tunnels.slice(0, 3).map(
              (t) => h2(
                "div",
                { key: "t" + t.id, className: "rt-hcol-sub" },
                "\u25B8 " + (t.kind || "") + " " + (t.listen || "")
              )
            )
          ) : st.code === "recon" ? h2(
            "div",
            null,
            h2(
              "div",
              { className: "rt-hcol-hit" },
              h2("span", { className: "rt-hcol-pts" }, st.assetCount),
              h2(
                "span",
                { className: "rt-hcol-name" },
                "\uB300 \uC790\uC0B0\uC774 \uB4DD\uC810"
              )
            ),
            st.assets.slice(0, 6).map(
              (a) => h2(
                "div",
                {
                  key: "a" + a.id,
                  className: "rt-hcol-sub",
                  title: a.ip + "  +" + a.points + "\uC810"
                },
                (a.scope === "internal" ? "\uB0B4 " : "\uC678 ") + a.ip + "  +" + a.points
              )
            )
          ) : h2(
            "div",
            null,
            h2(
              "div",
              { className: "rt-hcol-hit" },
              h2("span", { className: "rt-hcol-pts" }, "+" + st.points),
              h2(
                "span",
                { className: "rt-hcol-name" },
                st.hits + "\uD68C \uC801\uC911"
              )
            ),
            st.items.slice(0, 6).map(
              (x) => h2(
                "div",
                {
                  key: "c" + x.id,
                  className: "rt-hcol-sub",
                  title: x.point_name + "  " + (x.target || "")
                },
                h2("span", { className: "rt-hcol-pts" }, "+" + x.points),
                h2("span", { className: "rt-hcol-name" }, x.point_name)
              )
            ),
            st.items.length > 6 ? h2(
              "div",
              { className: "rt-hcol-none" },
              "\u2026\uADF8 \uBC16\uC5D0 " + (st.items.length - 6) + "\uD68C"
            ) : null,
            st.assetCount ? h2(
              "div",
              { className: "rt-hcol-none" },
              "\uAD00\uB828 \uC790\uC0B0 " + st.assetCount + "\uB300"
            ) : null
          )
        )
      )
    );
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uACF5\uACA9 \uCCB4\uC778"),
        h2(
          "span",
          { className: "rt-tag", style: { fontSize: 10.5 } },
          "\uC815\uBCF4 \uC218\uC9D1 \u2192 \uC778\uD130\uB137 \uC790\uC0B0 \uAD8C\uD55C \u2192 \uACBD\uACC4 \uB3CC\uD30C \u2192 \uB0B4\uBD80\uB9DD \uC790\uC0B0 \uAD8C\uD55C \u2192 \uD0C0\uAE43 \uAD8C\uD55C"
        ),
        summary ? h2(
          "span",
          { className: "rt-tag rt-tag-live" },
          "\uCD1D\uC810 " + summary.points + "\uC810"
        ) : null,
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          {
            className: "rt-btn" + (view === "A" ? " rt-btn-primary" : ""),
            title: "\uC138\uB85C \uACF5\uACA9 \uCCB4\uC778: \uB2E8\uACC4\uBCC4\uB85C \uB0B4\uB824\uAC00\uBA70 \uC0C1\uC138\uB97C \uBD05\uB2C8\uB2E4",
            onClick: () => setView("A")
          },
          "\uC0AC\uC2AC A"
        ),
        h2(
          "button",
          {
            className: "rt-btn" + (view === "B" ? " rt-btn-primary" : ""),
            title: "\uAC00\uB85C \uACF5\uACA9 \uCCB4\uC778: \uB2E4\uC12F \uB2E8\uACC4\uB97C \uD55C \uD654\uBA74\uC5D0 \uBD05\uB2C8\uB2E4",
            onClick: () => setView("B")
          },
          "\uC0AC\uC2AC B"
        ),
        h2(
          "button",
          { className: "rt-btn", disabled: loading, onClick: load },
          loading ? "\uBD88\uB7EC\uC624\uB294 \uC911\u2026" : "\uC0C8\uB85C\uACE0\uCE68"
        )
      ),
      err ? h2("div", { className: "rt-err" }, err) : null,
      !stages.length && !err && data !== null ? h2(
        "div",
        { className: "rt-empty" },
        "\uC544\uC9C1 \uB4DD\uC810 \uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC131\uACFC\uB97C \uC5BB\uC740 \uB4A4 redteam_score_hit\uB85C \uC810\uC218\uB97C \uAE30\uB85D\uD558\uBA74 \uC774 \uC0AC\uC2AC\uC774 \uC790\uB77C\uB0A9\uB2C8\uB2E4."
      ) : view === "A" ? h2("div", { className: "rt-ap" }, stages.map(stageA)) : h2("div", { className: "rt-ap-h" }, stages.map(stageB))
    );
  }
  function groupByStage(reportItems, chain) {
    const byId = new Map((reportItems || []).map((x) => [x.id, x]));
    const groups = [];
    const stageList = chain && chain.stages || [];
    stageList.forEach((st, si) => {
      const items = (st.items || []).map((x) => byId.get(x.id)).filter(Boolean);
      if (items.length === 0) return;
      groups.push({
        code: st.code,
        name: st.name,
        color: st.color || "#64748b",
        ordinal: st.ordinal || si + 1,
        points: st.points || 0,
        cumulative: st.cumulative || 0,
        items
      });
    });
    const grouped = new Set(
      groups.reduce((acc, g) => acc.concat(g.items.map((x) => x.id)), [])
    );
    const rest = (reportItems || []).filter((x) => !grouped.has(x.id));
    if (rest.length > 0) {
      groups.push({
        code: "other",
        name: "\uAE30\uD0C0 \uB4DD\uC810",
        color: "#64748b",
        ordinal: groups.length + 1,
        points: rest.reduce((n, x) => n + (x.counted ? x.points : 0), 0),
        cumulative: 0,
        items: rest
      });
    }
    return groups;
  }
  function ReportTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [msg, setMsg] = import_react2.default.useState(null);
    const collapse = useCollapse("report:" + eng);
    const load = () => {
      if (!eng) return;
      setBusy(true);
      setMsg(null);
      api({ op: "scoreReport", engagement: eng }).then(
        (r) => {
          if (!r || r.ok === false) {
            setBusy(false);
            setErr(r && r.error || "\uC0DD\uC131 \uC2E4\uD328");
            return;
          }
          if ((!r.stages || r.stages.length === 0) && (r.items || []).length > 0) {
            api({ op: "scoreChain", engagement: eng }).then(
              (c) => {
                setBusy(false);
                setErr(null);
                setData(
                  Object.assign({}, r, { stages: groupByStage(r.items, c) })
                );
              },
              () => {
                setBusy(false);
                setErr(null);
                setData(r);
              }
            );
            return;
          }
          setBusy(false);
          setErr(null);
          setData(r);
        },
        (e) => {
          setBusy(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    import_react2.default.useEffect(load, [eng, refreshKey]);
    const copy = (text, label) => copyWithFeedback(text, label, (okFlag, message) => {
      setMsg(okFlag ? { ok: message } : { err: message });
    });
    const download = (text, label) => {
      try {
        const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "report-" + String(label || "score").replace(/[^\w.\-]/g, "_") + ".md";
        a.click();
        setTimeout(() => {
          try {
            URL.revokeObjectURL(url);
          } catch {
          }
        }, 1e3);
        setMsg({ ok: "\uB2E4\uC6B4\uB85C\uB4DC\uB428: " + label });
      } catch (e) {
        setMsg({ err: "\uB2E4\uC6B4\uB85C\uB4DC \uC2E4\uD328: " + (e && e.message || e) });
      }
    };
    const items = data && data.items || [];
    const stages = data && data.stages || [];
    const summary = data && data.summary || null;
    const mdText = data && data.markdown || "";
    const CIRCLED = [
      "\u2460",
      "\u2461",
      "\u2462",
      "\u2463",
      "\u2464",
      "\u2465",
      "\u2466",
      "\u2467",
      "\u2468",
      "\u2469",
      "\u246A",
      "\u246B",
      "\u246C",
      "\u246D",
      "\u246E",
      "\u246F",
      "\u2470",
      "\u2471",
      "\u2472",
      "\u2473"
    ];
    const card = (x) => h2(
      "div",
      { key: "r" + x.id, className: "rt-rep" },
      h2(
        "div",
        { className: "rt-rep-head" },
        h2("span", { className: "rt-rep-idx" }, String(x.seq)),
        h2("span", { className: "rt-rep-name" }, x.point_name),
        h2("span", { className: "rt-flow-pts" }, "+" + x.points + "\uC810"),
        x.nth_of_point > 1 ? h2(
          "span",
          { className: "rt-tag" },
          "\uAC19\uC740 \uC720\uD615 " + x.nth_of_point + "\uBC88\uC9F8"
        ) : null,
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          {
            className: "rt-btn",
            style: { padding: "0 6px", fontSize: 11 },
            onClick: () => copy(
              (x.requests || []).map((v) => v.request || "").filter(Boolean).join("\n\n"),
              "\uC694\uCCAD " + x.seq + "\uBC88"
            )
          },
          "\uC694\uCCAD \uBCF5\uC0AC"
        )
      ),
      h2(
        "div",
        { className: "rt-rep-meta" },
        h2("span", null, h2("b", null, "\uB300\uC0C1 ")),
        h2("span", { className: "rt-mono" }, x.target || x.asset_ip || "\u2014")
      ),
      x.gained ? h2(
        "div",
        { className: "rt-rep-meta" },
        h2("b", null, "\uD68D\uB4DD "),
        h2("span", null, x.gained)
      ) : null,
      x.vuln ? h2(
        "div",
        { className: "rt-rep-meta" },
        h2("b", null, "\uC774\uC6A9 \uCDE8\uC57D\uC810 "),
        h2(
          "span",
          null,
          [x.vuln.cve, x.vuln.title].filter(Boolean).join(" ")
        )
      ) : null,
      x.evidence ? h2(
        "div",
        { className: "rt-rep-meta" },
        h2("b", null, "\uACB0\uACFC "),
        h2("span", null, String(x.evidence).replace(/\n+/g, " "))
      ) : null,
      x.recorded_at ? h2(
        "div",
        { className: "rt-rep-meta" },
        h2("b", null, "\uD68D\uB4DD \uC2DC\uAC01 "),
        h2(
          "span",
          null,
          fmt(x.recorded_at) + (x.recorded_by ? "(" + (ROLE_LABEL[x.recorded_by] || x.recorded_by) + ")" : "")
        )
      ) : null,
      h2(ShotStrip, {
        eng,
        shots: x.shots,
        total: x.shot_total,
        title: "\uC99D\uAC70 \uC2A4\uD06C\uB9B0\uC0F7"
      }),
      /* ── 재현 단계: 동작 기록(실제 명령과 출력 포함) + 자격 증명 + 터널 + WebShell ─────
         보고서의 납품 가치는 전부 이 블록에 있다: 계정/비밀번호가 어떻게 나왔고 터널을 어떻게 세웠는지, 사용자가 그대로 따라 하면 재현된다. */
      h2(
        "details",
        {
          className: "rt-rep-trace",
          open: x.incomplete === true || (x.steps || []).length === 0
        },
        h2(
          "summary",
          { className: "rt-rep-trace-head", style: { cursor: "pointer" } },
          h2(
            "span",
            { className: "rt-rep-trace-title" },
            "\uC7AC\uD604 \uB2E8\uACC4(\uD074\uB9AD\uD558\uBA74 \uD3BC\uCE68)"
          ),
          (x.steps || []).length ? h2(
            "span",
            { className: "rt-tag" },
            (x.steps || []).length + "\uAC1C \uB3D9\uC791"
          ) : null,
          (x.credentials || []).length ? h2(
            "span",
            { className: "rt-tag" },
            (x.credentials || []).length + "\uAC74 \uC790\uACA9 \uC99D\uBA85"
          ) : null,
          (x.tunnels || []).length ? h2(
            "span",
            { className: "rt-tag" },
            (x.tunnels || []).length + "\uAC1C \uD130\uB110"
          ) : null,
          x.incomplete ? h2(
            "span",
            { className: "rt-tag rt-tag-warn" },
            "\uC7AC\uD604 \uC790\uB8CC \uBCF4\uAC15 \uD544\uC694"
          ) : h2("span", { className: "rt-tag rt-tag-live" }, "\uC7AC\uD604 \uAC00\uB2A5")
        ),
        h2(
          "div",
          { style: { paddingTop: 6 } },
          x.how ? h2("div", { className: "rt-rep-trace-how" }, x.how) : null,
          (x.steps || []).length === 0 ? h2(
            "div",
            { className: "rt-rep-missing" },
            "\u26A0\uFE0F \uC5F0\uACB0\uB41C \uACF5\uACA9 \uB2E8\uACC4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4: \uC774 \uB2E8\uACC4\uB97C \uC5B4\uB5BB\uAC8C \uD588\uB294\uC9C0 \uC124\uBA85\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. redteam_chain_add\uB85C \uB3D9\uC791(title / detail / tool / result)\uC744 \uBCF4\uAC15\uD558\uACE0, \uB4DD\uC810 \uC2DC\uC5D0\uB3C4 point_code + evidence\uB85C \uD55C \uBC88\uC5D0 \uB05D\uB0BC \uC218 \uC788\uC2B5\uB2C8\uB2E4."
          ) : (x.steps || []).map(
            (s, si) => h2(
              "div",
              { key: "s" + s.id, className: "rt-rep-step" },
              h2(
                "div",
                { className: "rt-rep-step-head" },
                h2(
                  "span",
                  { className: "rt-rep-step-no" },
                  String(si + 1)
                ),
                h2(
                  "span",
                  { className: "rt-rep-step-title" },
                  s.title || "(\uC774\uB984 \uC5C6\uB294 \uB3D9\uC791)"
                ),
                s.agent ? h2(
                  "span",
                  { className: "rt-tag" },
                  ROLE_LABEL[s.agent] || s.agent
                ) : null,
                s.stage_code ? h2("span", { className: "rt-tag" }, s.stage_code) : null,
                s.inferred ? h2(
                  "span",
                  { className: "rt-tag" },
                  "\uAC19\uC740 \uC790\uC0B0\uC73C\uB85C \uCD94\uB860"
                ) : null,
                h2("div", { className: "rt-spacer" }),
                s.recorded_at ? h2(
                  "span",
                  {
                    style: {
                      fontSize: 11,
                      color: "var(--dsw-alias-label-secondary)"
                    }
                  },
                  fmt(s.recorded_at)
                ) : null
              ),
              s.detail ? h2("div", { className: "rt-rep-step-detail" }, s.detail) : null,
              h2(
                "div",
                { className: "rt-rep-step-cmd" },
                h2("b", null, "\uC2E4\uD589 "),
                s.tool ? h2("span", { className: "rt-mono" }, s.tool) : h2(
                  "span",
                  {
                    style: {
                      color: "var(--dsw-alias-state-warn-primary, #f59e0b)"
                    }
                  },
                  "\uC2E4\uC81C \uBA85\uB839 \uBBF8\uAE30\uB85D(redteam_chain_add\uC758 tool)"
                )
              ),
              s.tool ? h2(
                "div",
                { style: { marginTop: 3 } },
                h2(
                  "button",
                  {
                    className: "rt-btn",
                    style: { padding: "0 6px", fontSize: 11 },
                    onClick: () => copy(
                      String(s.tool),
                      "\uB2E8\uACC4 " + (si + 1) + " \uBA85\uB839"
                    )
                  },
                  "\uBA85\uB839 \uBCF5\uC0AC"
                )
              ) : null,
              s.result ? h2(
                "div",
                { className: "rt-rep-step-result" },
                h2("b", null, "\uACB0\uACFC "),
                String(s.result).replace(/\n+/g, " ")
              ) : null,
              s.evidence_ref ? h2(
                "div",
                { className: "rt-rep-step-result" },
                h2("b", null, "\uC99D\uAC70 "),
                h2("span", { className: "rt-mono" }, s.evidence_ref)
              ) : null
            )
          ),
          /* 계정/비밀번호가 어떻게 나왔는지: 자격 증명의 출처 + 획득 방식 */
          (x.credentials || []).length ? h2(
            "div",
            { className: "rt-rep-src" },
            h2(
              "div",
              { className: "rt-rep-src-title" },
              "\uD68D\uB4DD\uD55C \uC790\uACA9 \uC99D\uBA85(\uCD9C\uCC98 \uCD94\uC801 \uAC00\uB2A5)"
            ),
            (x.credentials || []).map(
              (c) => h2(
                "div",
                { key: "c" + c.id, className: "rt-kv" },
                h2(
                  "b",
                  { className: "rt-mono", style: { minWidth: 120 } },
                  c.host || "\u2014"
                ),
                h2(
                  "span",
                  null,
                  (c.username || "(\uC0AC\uC6A9\uC790 \uC774\uB984 \uC5C6\uC74C)") + " / " + (c.secret_type || "password") + (c.privilege ? " \xB7 \uAD8C\uD55C " + c.privilege : "") + " \xB7 \uCD9C\uCC98 " + (c.source || "\uBBF8\uD45C\uAE30") + (c.tool ? " \xB7 \uD68D\uB4DD \uBC29\uC2DD " + String(c.tool).replace(/\n+/g, " ").slice(0, 160) : "")
                )
              )
            )
          ) : null,
          /* 터널을 어떻게 세웠는지 */
          (x.tunnels || []).length ? h2(
            "div",
            { className: "rt-rep-src" },
            h2(
              "div",
              { className: "rt-rep-src-title" },
              "\uC0AC\uC6A9\uD55C \uD130\uB110 / \uD1B5\uB85C"
            ),
            (x.tunnels || []).map(
              (t) => h2(
                "div",
                { key: "t" + t.id, className: "rt-kv" },
                h2(
                  "b",
                  { className: "rt-mono", style: { minWidth: 120 } },
                  (t.kind || "socks5") + " " + (t.listen || "")
                ),
                h2(
                  "span",
                  null,
                  "\uC9C4\uC785\uC810 " + (t.entry || "\uBBF8\uB4F1\uB85D") + (t.reach ? " \xB7 \uB3C4\uB2EC " + t.reach : "") + " \xB7 \uB300\uC0C1 \uCE21 " + (t.entry_kind || "\uBBF8\uC120\uC5B8") + (t.legit === false ? " \xB7 \u26A0\uFE0F \uD0C0\uAE43 \uACBD\uACC4\uB97C \uB118\uC740 \uAC83\uC73C\uB85C \uBCF4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4" : "") + (t.status ? " \xB7 " + t.status : "") + (t.command ? " \xB7 \uBA85\uB839 " + String(t.command).replace(/\n+/g, " ").slice(0, 160) : "")
                )
              )
            )
          ) : null,
          (x.webshells || []).length ? h2(
            "div",
            { className: "rt-rep-src" },
            h2(
              "div",
              { className: "rt-rep-src-title" },
              "\uC0AC\uC6A9\uD55C WebShell"
            ),
            (x.webshells || []).map(
              (w) => h2(
                "div",
                { key: "w" + w.id, className: "rt-kv" },
                h2(
                  "b",
                  { className: "rt-mono", style: { minWidth: 120 } },
                  w.shell_type || "shell"
                ),
                h2(
                  "span",
                  null,
                  (w.url || "") + (w.pass_key ? " \xB7 \uD328\uC2A4\uC6CC\uB4DC/\uD0A4 " + w.pass_key : "") + (w.privilege ? " \xB7 \uAD8C\uD55C " + w.privilege : "") + (w.status ? " \xB7 " + w.status : "")
                )
              )
            )
          ) : null,
          (x.gaps || []).length ? h2(
            "div",
            { className: "rt-rep-missing" },
            "\u26A0\uFE0F \uC7AC\uD604 \uACB0\uC190: " + x.gaps.join("; ")
          ) : null
        ),
        (x.requests || []).length === 0 ? h2(
          "div",
          { className: "rt-rep-missing" },
          "\u26A0\uFE0F \uC774 \uD56D\uBAA9\uC5D0\uB294 \uC6D0\uBCF8 \uC694\uCCAD \uAE30\uB85D\uC774 \uC5C6\uC5B4 \uBC14\uB85C \uC7AC\uD604\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4 \u2014 redteam_http_evidence_add\uB85C \uC99D\uC801\uC744 \uCD94\uAC00\uD574 \uC8FC\uC138\uC694"
        ) : (x.requests || []).map(
          (r, ri) => h2(
            "div",
            { key: "q" + ri, className: "rt-rep-req" },
            h2(
              "div",
              { className: "rt-rep-req-head" },
              h2(
                "span",
                null,
                "\uC7AC\uD604 \uC694\uCCAD " + (ri + 1) + (r.source === "auto" ? "(\uB300\uC0C1 \uACBD\uB85C\uB85C \uC790\uB3D9 \uB9E4\uCE6D\uD588\uC73C\uB2C8 \uD655\uC778 \uD544\uC694)" : "")
              ),
              h2(
                "span",
                { className: "rt-tag" },
                (r.method || "GET") + " " + (r.status === null || r.status === void 0 ? "" : r.status)
              ),
              h2("div", { className: "rt-spacer" }),
              h2(
                "button",
                {
                  className: "rt-btn",
                  style: { padding: "0 6px", fontSize: 11 },
                  onClick: () => copy(String(r.request || ""), "\uC694\uCCAD " + (ri + 1))
                },
                "Yakit\uB85C \uBCF5\uC0AC"
              )
            ),
            h2(
              "pre",
              { className: "rt-rep-http" },
              r.request || (r.method || "GET") + " " + (r.url || "") + " HTTP/1.1"
            ),
            r.response ? h2(
              "div",
              null,
              h2(
                "div",
                { className: "rt-rep-req-head" },
                h2("span", null, "\uC751\uB2F5 \uC694\uC57D")
              ),
              h2(
                "pre",
                {
                  className: "rt-rep-http",
                  style: { maxHeight: 160 }
                },
                String(r.response).slice(0, 1600)
              )
            ) : null
          )
        ),
        x.note ? h2(
          "div",
          { className: "rt-rep-meta" },
          h2("b", null, "\uBE44\uACE0 "),
          h2("span", null, x.note)
        ) : null
      )
    );
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uACF5\uACA9 \uB4DD\uC810 \uC0AC\uC2AC \uC7AC\uD604 \uBCF4\uACE0\uC11C"),
        summary ? h2(
          "span",
          { className: "rt-tag rt-tag-live" },
          "\uD569\uACC4 " + summary.points + "\uC810"
        ) : null,
        summary ? h2("span", { className: "rt-tag" }, summary.count + "\uAC74 \uB4DD\uC810") : null,
        summary ? h2(
          "span",
          {
            className: "rt-tag" + (summary.missingRequests ? "" : " rt-tag-live")
          },
          summary.withRequests + "/" + summary.count + "\uAC74 \uC6D0\uBCF8 \uC694\uCCAD \uD3EC\uD568"
        ) : null,
        summary ? h2(
          "span",
          {
            className: "rt-tag" + (summary.incomplete ? " rt-tag-warn" : " rt-tag-live"),
            title: "\uC7AC\uD604 \uC0AC\uC2AC\uC774 \uC628\uC804\uD55C\uC9C0: \uACF5\uACA9 \uB2E8\uACC4\uAC00 \uC788\uACE0, \uC2E4\uC81C \uBA85\uB839\uC774 \uAE30\uB85D\uB418\uC5C8\uACE0, \uCDE8\uC57D\uC810/\uC790\uACA9 \uC99D\uBA85/\uD130\uB110\uC774 \uC5F0\uACB0\uB418\uC5C8\uB294\uC9C0"
          },
          "\uC7AC\uD604 \uAC00\uB2A5 " + (summary.count - (summary.incomplete || 0)) + "/" + summary.count
        ) : null,
        summary && summary.serviceCappedExcluded ? h2(
          "span",
          {
            className: "rt-tag rt-tag-warn",
            title: (summary.serviceCapped || []).map((x) => (x.service || "") + "|" + (x.point_name || "")).join("\n") || "\uAC19\uC740 \uC790\uC0B0\xB7\uAC19\uC740 \uD3EC\uD2B8\uC758 \uC911\uBCF5 \uACC4\uC815/DB \uAD8C\uD55C \uC801\uC911: \uC11C\uBE44\uC2A4 \uC0C1\uD55C\uC5D0 \uB3C4\uB2EC\uD574 \uC810\uC218 \uBBF8\uBC18\uC601, \uBCF4\uACE0\uC11C \uC81C\uC678"
          },
          "\uAC19\uC740 \uC11C\uBE44\uC2A4 \uC0C1\uD55C \uB3C4\uB2EC\uB85C \uBBF8\uC9D1\uACC4 " + summary.serviceCappedExcluded
        ) : null,
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          {
            className: "rt-btn",
            disabled: busy || !mdText,
            onClick: () => copy(mdText, "\uC804\uBB38")
          },
          "\uC804\uBB38 \uBCF5\uC0AC"
        ),
        h2(
          "button",
          {
            className: "rt-btn",
            disabled: busy || !mdText,
            onClick: () => download(mdText, data && data.target || eng)
          },
          ".md \uB2E4\uC6B4\uB85C\uB4DC"
        ),
        h2(
          "button",
          { className: "rt-btn", disabled: busy, onClick: load },
          busy ? "\uC0DD\uC131 \uC911\u2026" : "\uB2E4\uC2DC \uC0DD\uC131"
        )
      ),
      msg ? h2(
        "div",
        { className: msg.err ? "rt-err" : "rt-foot" },
        msg.err || msg.ok
      ) : null,
      err ? h2("div", { className: "rt-err" }, err) : null,
      h2(
        "div",
        { className: "rt-body", style: { overflow: "auto" } },
        stages.length ? h2(
          "div",
          { className: "rt-rep-list" },
          h2(
            "div",
            { className: "rt-rep-tools" },
            h2(
              "button",
              {
                className: "rt-btn",
                onClick: () => collapse.setAll(
                  stages.map((s) => "st:" + s.code),
                  true
                )
              },
              "\uC804\uCCB4 \uD3BC\uCE58\uAE30"
            ),
            h2(
              "button",
              {
                className: "rt-btn",
                onClick: () => collapse.setAll(
                  stages.map((s) => "st:" + s.code),
                  false
                )
              },
              "\uC804\uCCB4 \uC811\uAE30"
            )
          ),
          stages.map((st) => {
            const open = collapse.isOpen("st:" + st.code, true);
            const toggle = collapse.toggle("st:" + st.code, true);
            return h2(
              "div",
              { key: "g" + st.code, className: "rt-rep-group" },
              h2(
                "div",
                {
                  className: "rt-rep-stage",
                  role: "button",
                  tabIndex: 0,
                  style: { borderLeftColor: st.color },
                  "aria-expanded": open ? "true" : "false",
                  onClick: toggle,
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(e);
                    }
                  }
                },
                h2("span", { className: "rt-sec-caret" }, open ? "\u25BE" : "\u25B8"),
                h2(
                  "span",
                  {
                    className: "rt-rep-no",
                    style: { background: st.color }
                  },
                  CIRCLED[st.ordinal - 1] || st.ordinal
                ),
                h2("span", { className: "rt-rep-stage-name" }, st.name),
                h2(
                  "span",
                  { className: "rt-rep-stage-n" },
                  st.items.length + "\uAC74"
                ),
                h2("div", { className: "rt-spacer" }),
                h2(
                  "span",
                  {
                    className: "rt-rep-pts",
                    style: {
                      background: st.color + "22",
                      color: st.color,
                      borderColor: st.color + "66"
                    }
                  },
                  "+" + st.points + "\uC810"
                ),
                h2(
                  "span",
                  { className: "rt-ap-cum" },
                  "\uB204\uC801 " + st.cumulative + "\uC810"
                )
              ),
              open ? h2("div", { className: "rt-rep-body" }, st.items.map(card)) : null
            );
          })
        ) : data === null ? h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : h2(
          "div",
          { className: "rt-empty" },
          h2("div", null, "\uC544\uC9C1 \uBCF4\uACE0\uC11C\uC5D0 \uAE30\uB85D\uD560 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."),
          h2(
            "div",
            { style: { marginTop: 6, fontSize: 12 } },
            "\uBCF4\uACE0\uC11C\uC5D0\uB294 \uC810\uC218\uAC00 \uAE30\uB85D\uB41C \uACB0\uACFC\uB9CC \uD3EC\uD568\uB429\uB2C8\uB2E4. redteam_score_hit\uB85C \uB300\uC0C1 \uC790\uC0B0\uACFC \uD68D\uB4DD \uACB0\uACFC\uB97C \uAE30\uB85D\uD558\uACE0, \uC7AC\uD604 \uADFC\uAC70\uAC00 \uD544\uC694\uD558\uBA74 redteam_http_evidence_add\uB85C \uC99D\uC801\uC744 \uCD94\uAC00\uD574 \uC8FC\uC138\uC694."
          )
        )
      ),
      h2(
        "div",
        { className: "rt-foot" },
        h2(
          "span",
          null,
          "\uAE30\uC900: \uB4DD\uC810 \uC131\uACFC\uB9CC \uC218\uB85D\uD558\uBA70, \uD56D\uBAA9\uB9C8\uB2E4 Yakit Repeater\uC5D0 \uBD99\uC5EC\uB123\uC744 \uC218 \uC788\uB294 \uC6D0\uBCF8 \uC694\uCCAD\uC744 \uBD99\uC785\uB2C8\uB2E4"
        )
      )
    );
  }
  const FILE_KIND = {
    poc: "POC",
    exp: "EXP",
    script: "\uC2A4\uD06C\uB9BD\uD2B8",
    wordlist: "\uC0AC\uC804",
    other: "\uAE30\uD0C0"
  };
  function AttackFilesTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [folders, setFolders] = import_react2.default.useState([]);
    const [err, setErr] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const collapse = useCollapse("files:" + eng);
    const [detail, setDetail] = import_react2.default.useState(null);
    const load = () => {
      if (!eng) return;
      setBusy(true);
      api({ op: "attackFiles", engagement: eng }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setFolders(r.items || []);
        },
        (e) => {
          setBusy(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    import_react2.default.useEffect(load, [eng, refreshKey]);
    const openFile = (f) => {
      if (detail && detail.id === f.id) {
        setDetail(null);
        return;
      }
      setDetail(null);
      api({ op: "readAttackFile", engagement: eng, id: f.id }).then(
        (r) => {
          if (r && r.ok) setDetail(r);
          else setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
        },
        (e) => setErr(String(e && e.message || e))
      );
    };
    const rows = [];
    for (const folder of folders) {
      const fKey = "folder:" + folder.folder;
      const fileNodes = [];
      for (const f of folder.files) {
        fileNodes.push(
          h2(
            "div",
            {
              key: "a" + f.id,
              className: "rt-vrow",
              style: {
                gridTemplateColumns: "18px 1.2fr 60px 1.6fr",
                cursor: "pointer"
              },
              role: "button",
              tabIndex: 0,
              onClick: () => openFile(f),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openFile(f);
                }
              }
            },
            h2(
              "span",
              { className: "rt-sec-caret" },
              detail && detail.id === f.id ? "\u25BE" : "\u25B8"
            ),
            h2("span", { className: "rt-mono" }, f.name),
            h2(
              "span",
              null,
              h2(
                "span",
                { className: "rt-tag rt-tag-active" },
                FILE_KIND[f.kind] || f.kind || "\u2014"
              )
            ),
            h2(
              "span",
              {
                style: {
                  fontSize: 11.5,
                  color: "var(--dsw-alias-label-secondary)"
                },
                title: f.description || ""
              },
              f.description || "\u2014"
            )
          )
        );
        if (!detail || detail.id !== f.id) continue;
        fileNodes.push(
          h2(
            "div",
            {
              key: "ad" + f.id,
              className: "rt-vrow",
              style: { cursor: "default", gridTemplateColumns: "1fr" }
            },
            h2(
              "div",
              { className: "rt-vdetail" },
              h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uD6A8\uACFC"),
                h2("span", null, detail.evidence || "\u2014")
              ),
              h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uACBD\uB85C"),
                h2(
                  "span",
                  { className: "rt-mono", style: { wordBreak: "break-all" } },
                  detail.path
                )
              ),
              h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uAE30\uB85D"),
                h2(
                  "span",
                  null,
                  fmt(detail.created_at) + (detail.created_by ? " \xB7 " + detail.created_by : "")
                )
              ),
              h2(
                "pre",
                {
                  className: "rt-md",
                  style: {
                    border: "1px solid var(--dsw-alias-border-l1)",
                    borderRadius: 6,
                    maxHeight: "40vh",
                    padding: "10px 12px"
                  }
                },
                detail.content || "(\uBE44\uC5B4 \uC788\uC74C)"
              )
            )
          )
        );
      }
      rows.push(
        h2(
          Section,
          {
            key: "sec:" + folder.folder,
            tone: "folder",
            title: folder.folder + "/",
            count: folder.count + "\uAC1C \uD30C\uC77C",
            open: collapse.isOpen(fKey, true),
            onToggle: collapse.toggle(fKey, true)
          },
          fileNodes.length ? fileNodes : h2("div", { className: "rt-atest-meta" }, "(\uBE44\uC5B4 \uC788\uC74C)")
        )
      );
    }
    const total = folders.reduce((n, f) => n + f.count, 0);
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uACF5\uACA9 \uD30C\uC77C"),
        h2(
          "span",
          { className: "rt-tag" },
          folders.length + "\uAC1C \uB300\uC0C1 / " + total + "\uAC1C \uD30C\uC77C"
        ),
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          { className: "rt-btn", disabled: busy, onClick: load },
          busy ? "\uC0C8\uB85C\uACE0\uCE68 \uC911\u2026" : "\uC0C8\uB85C\uACE0\uCE68"
        )
      ),
      err ? h2("div", { className: "rt-err" }, err) : null,
      h2(
        "div",
        { className: "rt-table" },
        rows,
        !folders.length ? h2(
          "div",
          { className: "rt-empty" },
          "\uACF5\uACA9 \uD30C\uC77C \uC5C6\uC74C(\uB6AB\uC740 \uC2A4\uD06C\uB9BD\uD2B8/POC/EXP\uAC00 \uB300\uC0C1 \uD3F4\uB354\uBCC4\uB85C \uC5EC\uAE30\uC5D0 \uB098\uD0C0\uB0A9\uB2C8\uB2E4)"
        ) : null
      ),
      h2(
        "div",
        { className: "rt-foot" },
        h2(
          "span",
          null,
          "\uB514\uB809\uD130\uB9AC: attack-files/<IP|URL \uD638\uC2A4\uD2B8|/24 \uB300\uC5ED>/ | \uC2E4\uC81C\uB85C \uD6A8\uACFC\uAC00 \uC788\uC5C8\uB358 \uD30C\uC77C\uB9CC \uC218\uB85D"
        )
      )
    );
  }
  const POC_KIND_LABEL = {
    poc: "POC",
    exp: "EXP",
    script: "\uC2A4\uD06C\uB9BD\uD2B8",
    template: "\uD15C\uD50C\uB9BF",
    payload: "\uD398\uC774\uB85C\uB4DC"
  };
  const POC_SOURCE_LABEL = {
    web: "\uC778\uD130\uB137",
    self: "\uC9C1\uC811 \uC81C\uC791",
    manual: "\uC218\uB3D9",
    "nuclei-template": "nuclei \uD15C\uD50C\uB9BF",
    kb: "\uC9C0\uC2DD \uBCA0\uC774\uC2A4"
  };
  function KnowledgeTab(props) {
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [msg, setMsg] = import_react2.default.useState(null);
    const [q, setQ] = import_react2.default.useState("");
    const [kind, setKind] = import_react2.default.useState("");
    const [category, setCategory] = import_react2.default.useState("");
    const [engagement, setEngagement] = import_react2.default.useState("");
    const [assetTarget, setAssetTarget] = import_react2.default.useState("");
    const [grouped, setGrouped] = import_react2.default.useState(true);
    const [verifiedOnly, setVerifiedOnly] = import_react2.default.useState(false);
    const [openId, setOpenId] = import_react2.default.useState(null);
    const [detail, setDetail] = import_react2.default.useState(null);
    const [detailBusy, setDetailBusy] = import_react2.default.useState(false);
    const [tplOffset, setTplOffset] = import_react2.default.useState(0);
    const tplPageSize = 40;
    const query = (over) => {
      const extra = over || {};
      const offset = Object.prototype.hasOwnProperty.call(
        extra,
        "templateOffset"
      ) ? extra.templateOffset : 0;
      setTplOffset(offset);
      const params = Object.assign(
        {
          q: q.trim() || void 0,
          kind: kind || void 0,
          category: category || void 0,
          engagement: engagement || void 0,
          asset_target: assetTarget.trim() || void 0,
          verified: verifiedOnly || void 0,
          templateOffset: offset || 0,
          templateLimit: tplPageSize
        },
        extra
      );
      setBusy(true);
      setMsg(null);
      api(Object.assign({ op: "pocSearch" }, params)).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setData(r);
        },
        (e) => {
          setBusy(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    import_react2.default.useEffect(() => {
      query({
        q: void 0,
        kind: void 0,
        category: void 0,
        engagement: void 0,
        asset_target: void 0,
        verified: void 0
      });
    }, [refreshKey]);
    const open = (id) => {
      if (openId === id) {
        setOpenId(null);
        setDetail(null);
        return;
      }
      setOpenId(id);
      setDetail(null);
      setDetailBusy(true);
      api({ op: "pocGet", id }).then(
        (r) => {
          setDetailBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC77D\uAE30 \uC2E4\uD328" });
            return;
          }
          setDetail(r);
        },
        (e) => {
          setDetailBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const copy = (text, label) => copyWithFeedback(text, label, (okFlag, message) => {
      setMsg(okFlag ? { ok: message } : { err: message });
    });
    const useIt = (row) => {
      api({ op: "pocUse", id: row.id, used_on: "\uCF58\uC194\uC5D0\uC11C \uC218\uB3D9 \uD45C\uC2DC" }).then(
        () => {
          setMsg({ ok: "\uC7AC\uC0AC\uC6A9 1\uD68C \uAE30\uB85D: " + row.title });
          query();
        },
        (e) => setMsg({ err: String(e && e.message || e) })
      );
    };
    const stats = data && data.stats || {
      total: 0,
      verified: 0,
      reused: 0,
      byKind: [],
      bySource: []
    };
    const items = data && data.items || [];
    const tpl = data && data.templates || {
      dir: null,
      total: 0,
      matched: 0,
      offset: 0,
      items: [],
      byCategory: []
    };
    const { localCount, catShown, conflict } = categoryCounts(tpl);
    const tplItems = tpl.items || [];
    const tplMatched = tpl.matched != null ? tpl.matched : tpl.total;
    const tplStart = Number(tpl.offset) || 0;
    const turnTpl = (next) => {
      const offset = Math.max(0, next);
      setTplOffset(offset);
      query({ templateOffset: offset });
    };
    const card = (x) => {
      const isOpen = openId === x.id;
      const d = isOpen && detail && detail.id === x.id ? detail : null;
      return h2(
        "div",
        { key: "p" + x.id, className: "rt-kb" + (isOpen ? " open" : "") },
        h2(
          "div",
          {
            className: "rt-kb-head",
            role: "button",
            tabIndex: 0,
            "aria-expanded": isOpen ? "true" : "false",
            onClick: () => open(x.id),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open(x.id);
              }
            }
          },
          h2("span", { className: "rt-sec-caret" }, isOpen ? "\u25BE" : "\u25B8"),
          h2(
            "span",
            { className: "rt-kb-kind k-" + (x.kind || "poc") },
            POC_KIND_LABEL[x.kind] || x.kind || "POC"
          ),
          h2("span", { className: "rt-kb-title" }, x.title),
          x.cve ? h2("span", { className: "rt-tag rt-tag-passive" }, x.cve) : null,
          x.component ? h2("span", { className: "rt-tag" }, x.component) : null,
          x.verified === 1 ? h2("span", { className: "rt-tag rt-tag-live" }, "\uAC80\uC99D\uB428") : h2("span", { className: "rt-tag rt-tag-warn" }, "\uBBF8\uAC80\uC99D"),
          h2("div", { className: "rt-spacer" }),
          h2(
            "span",
            { className: "rt-tag" },
            POC_SOURCE_LABEL[x.source] || x.source || "\u2014"
          ),
          x.hit_count ? h2("span", { className: "rt-tag" }, "\uC7AC\uC0AC\uC6A9 " + x.hit_count) : null
        ),
        /* 출처 행: 분류 · 영향 버전 · 등록 시각 · 출처 타깃 · 발견 자산 — 지식 하나가 "언제,
             어느 조직의 어느 자산에서 발견했는지" 한눈에 보인다 */
        h2(
          "div",
          { className: "rt-kb-sub" },
          [
            x.category ? "\uBD84\uB958 " + (POC_CAT_NAME[x.category] || x.category) : null,
            x.versions ? "\uC601\uD5A5 \uBC84\uC804 " + x.versions : null,
            x.language || null,
            x.tags || null,
            "\uB4F1\uB85D \uC2DC\uAC01 " + fmt(x.created_at),
            x.engagement_name || x.engagement_id ? "\uCD9C\uCC98 \uD0C0\uAE43 " + (x.engagement_name || x.engagement_id) : null,
            x.asset_target ? "\uBC1C\uACAC \uC790\uC0B0 " + x.asset_target : null,
            x.found_by_agent ? "\uBC1C\uACAC \uC5ED\uD560 " + (ROLE_LABEL[x.found_by_agent] || x.found_by_agent) : null,
            x.source_url ? "\uCD9C\uCC98 " + x.source_url : null
          ].filter(Boolean).join(" \xB7 ")
        ),
        isOpen ? h2(
          "div",
          { className: "rt-kb-body" },
          detailBusy && !d ? h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : null,
          d ? h2(
            "div",
            null,
            d.usage ? h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uC6A9\uBC95"),
              h2("span", { className: "rt-mono" }, d.usage)
            ) : null,
            d.description ? h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uC124\uBA85"),
              h2("span", null, d.description)
            ) : null,
            d.verified_note ? h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uAC80\uC99D \uC99D\uAC70"),
              h2("span", null, d.verified_note)
            ) : null,
            d.used_on ? h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uCD5C\uADFC \uC0AC\uC6A9"),
              h2("span", null, d.used_on)
            ) : null,
            d.path ? h2(
              "div",
              { className: "rt-kv" },
              h2("b", null, "\uC800\uC7A5 \uACBD\uB85C"),
              h2("span", { className: "rt-mono" }, d.path)
            ) : null,
            h2(
              "div",
              { className: "rt-kb-actions" },
              h2(
                "button",
                {
                  className: "rt-btn",
                  disabled: !d.content,
                  onClick: () => copy(d.content || "", "POC \uBCF8\uBB38")
                },
                "\uBCF8\uBB38 \uBCF5\uC0AC"
              ),
              h2(
                "button",
                { className: "rt-btn", onClick: () => useIt(x) },
                "\uC7AC\uC0AC\uC6A9 1\uD68C \uAE30\uB85D"
              ),
              d.source_url ? h2(
                "button",
                {
                  className: "rt-btn",
                  onClick: () => copy(d.source_url, "\uCD9C\uCC98 \uB9C1\uD06C")
                },
                "\uCD9C\uCC98 \uBCF5\uC0AC"
              ) : null
            ),
            d.content ? h2(
              "pre",
              { className: "rt-rep-http" },
              d.content.length > 12e3 ? d.content.slice(0, 12e3) + "\n\u2026(\uC798\uB838\uC2B5\uB2C8\uB2E4. \uC804\uBB38\uC740 \uC800\uC7A5\uB41C \uD30C\uC77C\uC744 \uBCF4\uC138\uC694)" : d.content
            ) : h2(
              "div",
              { className: "rt-empty" },
              "\uC774 \uD56D\uBAA9\uC740 \uBA54\uD0C0\uB370\uC774\uD130\uB9CC \uC788\uACE0 \uBCF8\uBB38\uC774 \uC5C6\uC2B5\uB2C8\uB2E4 \u2014 \uBCF8\uBB38\uC744 \uC5BB\uC740 \uB4A4 redteam_poc_update\uB85C \uBCF8\uBB38\uC744 \uCD94\uAC00\uD574 \uC8FC\uC138\uC694"
            )
          ) : null
        ) : null
      );
    };
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uC9C0\uC2DD \uBCA0\uC774\uC2A4 \xB7 POC / EXP"),
        h2("span", { className: "rt-tag" }, stats.total + "\uAC74"),
        h2(
          "span",
          { className: "rt-tag rt-tag-live" },
          "\uAC80\uC99D\uB428 " + stats.verified
        ),
        h2(
          "span",
          { className: "rt-tag" },
          "\uB204\uC801 \uC7AC\uC0AC\uC6A9 " + (stats.reused || 0)
        ),
        (stats.uncategorized || 0) > 0 && (stats.uncategorized || 0) !== stats.total ? h2(
          "span",
          {
            className: "rt-tag rt-tag-warn",
            title: "\uC544\uC9C1 \uBD84\uB958\uB418\uC9C0 \uC54A\uC740 \uD56D\uBAA9\uC785\uB2C8\uB2E4: \uC5D0\uC774\uC804\uD2B8\uAC00 \uB418\uCC44\uC6B8 \uB54C redteam_poc_add\uC758 category \uC778\uC790\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4"
          },
          "\uBBF8\uBD84\uB958 " + stats.uncategorized
        ) : null,
        tpl.total ? h2(
          "span",
          { className: "rt-tag rt-tag-passive" },
          "\uC774 PC \uD15C\uD50C\uB9BF " + tpl.total
        ) : null,
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          {
            className: "rt-btn" + (grouped ? " rt-btn-primary" : ""),
            title: "\uBD84\uB958\uBCC4 \uADF8\uB8F9 \uD45C\uC2DC / \uAC1C\uBCC4 \uB098\uC5F4",
            onClick: () => setGrouped(!grouped)
          },
          grouped ? "\uBD84\uB958\uBCC4 \uADF8\uB8F9" : "\uAC1C\uBCC4 \uB098\uC5F4"
        ),
        h2(
          "button",
          { className: "rt-btn", disabled: busy, onClick: () => query() },
          busy ? "\uAC80\uC0C9 \uC911\u2026" : "\uC0C8\uB85C\uACE0\uCE68"
        )
      ),
      /* 분류 개요: 한 번 누르면 그 분류로 필터된다. 어떤 무기가 얼마나 쌓였고 어떤 분류가 비었는지 한눈에 본다 */
      h2(
        "div",
        { className: "rt-kb-cats" },
        (stats.byCategory || []).filter(
          (c) => (localCount(c) ?? 0) > 0 || (c.n || 0) > 0 || POC_CAT_ORDER.includes(c.code)
        ).map(
          (c) => h2(
            "span",
            {
              key: c.code,
              className: "rt-concl-i" + (category === c.code ? " on" : ""),
              title: (c.hint || POC_CAT_NAME[c.code] || c.code) + " \xB7 \uC774 PC \uD15C\uD50C\uB9BF " + (localCount(c) ?? 0) + " \xB7 \uC9C0\uC2DD \uBCA0\uC774\uC2A4 " + (c.n || 0) + (c.verified ? "(\uAC80\uC99D\uB428 " + c.verified + ")" : ""),
              onClick: () => {
                const next = category === c.code ? "" : c.code;
                setCategory(next);
                query({ category: next || void 0 });
              }
            },
            h2("b", null, catShown(c)),
            h2(
              "span",
              null,
              (POC_CAT_NAME[c.code] || c.code) + (c.verified ? "(\uAC80\uC99D\uB428 " + c.verified + ")" : "")
            )
          )
        )
      ),
      conflict ? h2(
        "div",
        { className: "rt-foot", role: "status" },
        "\uC774 PC\uC758 \uBD84\uB958 \uC9D1\uACC4\uC5D0 \uCDA9\uB3CC\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC601\uD5A5\uC744 \uBC1B\uC740 \uBD84\uB958\uB294 \uC54C\uB824\uC9C4 \uC9C0\uC2DD \uBCA0\uC774\uC2A4 \uAE30\uB85D \uC218\uB9CC \uD45C\uC2DC\uD558\uBA70 \uD569\uACC4\uB294 \uC54C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4."
      ) : null,
      h2(
        "div",
        { className: "rt-kb-filter" },
        h2("input", {
          className: "rt-input",
          style: { flex: 1, minWidth: 140 },
          placeholder: "CVE / \uCEF4\uD3EC\uB10C\uD2B8 / \uD0A4\uC6CC\uB4DC \uAC80\uC0C9(\uBCF8\uBB38\uB3C4 \uAC80\uC0C9\uD569\uB2C8\uB2E4)",
          value: q,
          onChange: (e) => setQ(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") query();
          }
        }),
        h2(
          "select",
          {
            className: "rt-input",
            style: { maxWidth: 120 },
            value: category,
            onChange: (e) => {
              setCategory(e.target.value);
              query({ category: e.target.value || void 0 });
            }
          },
          h2("option", { value: "" }, "\uBAA8\uB4E0 \uBD84\uB958"),
          POC_CAT_ORDER.map(
            (k) => h2("option", { key: k, value: k }, POC_CAT_NAME[k])
          )
        ),
        h2(
          "select",
          {
            className: "rt-input",
            style: { maxWidth: 120 },
            value: engagement,
            onChange: (e) => {
              setEngagement(e.target.value);
              query({ engagement: e.target.value || void 0 });
            }
          },
          h2("option", { value: "" }, "\uBAA8\uB4E0 \uCD9C\uCC98 \uD0C0\uAE43"),
          (stats.byEngagement || []).map(
            (e) => h2(
              "option",
              { key: e.engagement, value: e.engagement },
              e.engagement + "(" + e.n + ")"
            )
          )
        ),
        h2("input", {
          className: "rt-input",
          style: { width: 120 },
          placeholder: "\uBC1C\uACAC \uC790\uC0B0 \uD544\uD130",
          value: assetTarget,
          onChange: (e) => setAssetTarget(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") query();
          }
        }),
        h2(
          "select",
          {
            className: "rt-input",
            style: { maxWidth: 110 },
            value: kind,
            onChange: (e) => {
              setKind(e.target.value);
              query({ kind: e.target.value || void 0 });
            }
          },
          h2("option", { value: "" }, "\uBAA8\uB4E0 \uC720\uD615"),
          Object.keys(POC_KIND_LABEL).map(
            (k) => h2("option", { key: k, value: k }, POC_KIND_LABEL[k])
          )
        ),
        h2(
          "label",
          { className: "rt-kb-check" },
          h2("input", {
            type: "checkbox",
            checked: verifiedOnly,
            onChange: (e) => {
              setVerifiedOnly(e.target.checked);
              query({ verified: e.target.checked || void 0 });
            }
          }),
          "\uAC80\uC99D\uB41C \uAC83\uB9CC"
        ),
        h2(
          "button",
          { className: "rt-btn rt-btn-primary", onClick: () => query() },
          "\uAC80\uC0C9"
        )
      ),
      msg ? h2(
        "div",
        { className: msg.err ? "rt-err" : "rt-foot" },
        msg.err || msg.ok
      ) : null,
      err ? h2(
        "div",
        { className: "rt-err" },
        /engagement required|unknown op/i.test(err) ? (
          /* 옛 host 에는 지식 베이스 인터페이스가 없다: 복구 방법을 분명히 알려준다. "engagement required" 를 보고 헤매지 않게 한다 */
          "\uC9C0\uC2DD \uBCA0\uC774\uC2A4 \uC778\uD130\uD398\uC774\uC2A4\uB294 host \uCE21\uC774 \uC81C\uACF5\uD569\uB2C8\uB2E4. \uD604\uC7AC \uD638\uC2A4\uD2B8\uAC00 \uC544\uC9C1 \uC61B \uD504\uB85C\uC138\uC2A4\uC774\uBBC0\uB85C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD558\uACE0(\uACF5\uC2DD exe / \uD55C\uAD6D\uC5B4\uD310 / dsh web \uC911 \uC544\uBB34\uAC70\uB098), \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694."
        ) : err
      ) : null,
      !err && data && data.dbPath ? h2(
        "div",
        { className: "rt-foot", style: { marginBottom: 6, fontSize: 11 } },
        "\uC9C0\uC2DD \uBCA0\uC774\uC2A4: " + data.dbPath + (data.root ? "(\uB8E8\uD2B8 \uB514\uB809\uD130\uB9AC " + data.root + ")" : "")
      ) : null,
      h2(
        "div",
        { className: "rt-table" },
        (() => {
          if (!grouped) return items.map(card);
          const buckets = /* @__PURE__ */ new Map();
          for (const x of items) {
            const code = POC_CAT_NAME[x.category] ? x.category : "other";
            if (!buckets.has(code)) buckets.set(code, []);
            buckets.get(code).push(x);
          }
          const order = POC_CAT_ORDER.filter((c) => buckets.has(c));
          for (const code of buckets.keys())
            if (!order.includes(code)) order.push(code);
          const out = [];
          for (const code of order) {
            const list = buckets.get(code);
            out.push(
              h2(
                "div",
                { key: "g" + code, className: "rt-kb-cat" },
                h2(
                  "span",
                  { className: "rt-kb-cat-name" },
                  POC_CAT_NAME[code] || code
                ),
                h2("span", { className: "rt-tag" }, list.length + "\uAC74"),
                h2(
                  "span",
                  { className: "rt-tag rt-tag-live" },
                  "\uAC80\uC99D\uB428 " + list.filter((x) => x.verified === 1).length
                ),
                h2("span", { className: "rt-spacer" }),
                h2(
                  "span",
                  {
                    style: {
                      fontSize: 11,
                      color: "var(--dsw-alias-label-secondary)"
                    }
                  },
                  "\uCD5C\uADFC \uB4F1\uB85D " + fmt(
                    list.map((x) => x.created_at).filter(Boolean).sort().pop()
                  )
                )
              )
            );
            for (const x of list) out.push(card(x));
          }
          return out;
        })(),
        tplItems.length ? h2(
          "div",
          { className: "rt-kb-tpl" },
          h2(
            "div",
            { className: "rt-ap-sub" },
            "\uC774 PC nuclei \uD15C\uD50C\uB9BF \xB7 " + (tplStart + 1) + "\u2013" + (tplStart + tplItems.length) + " / " + tplMatched + "(\uBC14\uB85C `nuclei -t <\uD15C\uD50C\uB9BF \uACBD\uB85C>`)"
          ),
          tplItems.map(
            (t, i) => h2(
              "div",
              { key: "t" + tplStart + "-" + i, className: "rt-kb-tpl-row" },
              h2("span", { className: "rt-tag" }, t.severity || "\u2014"),
              t.category ? h2(
                "span",
                { className: "rt-tag" },
                POC_CAT_NAME[t.category] || t.category
              ) : null,
              h2(
                "span",
                { className: "rt-mono rt-kb-tpl-path", title: t.path },
                t.path
              ),
              h2(
                "span",
                { className: "rt-kb-tpl-name", title: t.name },
                t.name || ""
              ),
              h2(
                "button",
                {
                  className: "rt-btn",
                  style: { padding: "0 6px", fontSize: 10.5 },
                  onClick: () => copy(
                    "nuclei -t " + t.path + " -u <\uB300\uC0C1>",
                    "\uD15C\uD50C\uB9BF \uBA85\uB839"
                  )
                },
                "\uBA85\uB839 \uBCF5\uC0AC"
              )
            )
          ),
          h2(
            "div",
            { className: "rt-kb-actions" },
            h2(
              "button",
              {
                className: "rt-btn",
                disabled: busy || tplStart <= 0,
                onClick: () => turnTpl(tplStart - tplPageSize)
              },
              "\uC774\uC804 \uD398\uC774\uC9C0"
            ),
            h2(
              "button",
              {
                className: "rt-btn",
                disabled: busy || tplStart + tplItems.length >= tplMatched,
                onClick: () => turnTpl(tplStart + tplPageSize)
              },
              "\uB2E4\uC74C \uD398\uC774\uC9C0"
            )
          ),
          tpl.dir ? h2(
            "div",
            { className: "rt-foot" },
            h2("span", null, "\uD15C\uD50C\uB9BF \uB514\uB809\uD130\uB9AC: " + tpl.dir)
          ) : null
        ) : null,
        data === null ? h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : null,
        data !== null && !items.length && !tplItems.length ? h2(
          "div",
          { className: "rt-empty" },
          h2(
            "div",
            null,
            q || kind || verifiedOnly ? "\uC801\uC911 \uC5C6\uC74C: \uB2E4\uB978 \uD0A4\uC6CC\uB4DC\uB85C \uB2E4\uC2DC \uAC80\uC0C9\uD558\uAC70\uB098 \uC0C8 \uD56D\uBAA9\uC744 \uCD94\uAC00\uD574 \uC8FC\uC138\uC694." : tpl.total ? "\uB85C\uCEEC \uC778\uB371\uC2A4\uC5D0\uC11C YAML \uD30C\uC77C " + tpl.total + "\uAC1C\uB97C \uC9D1\uACC4\uD588\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uD398\uC774\uC9C0\uC5D0\uB294 \uBC18\uD658\uB41C \uD56D\uBAA9\uC774 \uC5C6\uC73C\uBA70, \uC804\uCCB4 \uD30C\uC77C \uC218\uC640 \uC774 \uD398\uC774\uC9C0\uC758 \uB808\uCF54\uB4DC \uC218\uB294 \uBCC4\uB3C4\uB85C \uC9D1\uACC4\uB429\uB2C8\uB2E4." : tpl.dir ? "\uC9C0\uC2DD \uBCA0\uC774\uC2A4\uAC00 \uC544\uC9C1 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4(\uC774 PC \uD15C\uD50C\uB9BF \uB514\uB809\uD130\uB9AC\uB294 \uC788\uC9C0\uB9CC yaml\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. nuclei -update-templates\uB97C \uC2E4\uD589\uD558\uC138\uC694)." : "\uC9C0\uC2DD \uBCA0\uC774\uC2A4\uAC00 \uBE44\uC5B4 \uC788\uC73C\uBA70, \uB85C\uCEEC \uD15C\uD50C\uB9BF \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \u300C\uD658\uACBD \uC124\uC815\u300D\uC5D0\uC11C \uAE30\uC874 \uB514\uB809\uD130\uB9AC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694."
          ),
          h2(
            "div",
            { style: { marginTop: 6, fontSize: 12 } },
            "Nday/1day\uB97C \uACF5\uB7B5\uD558\uB294 \uD45C\uC900 \uC21C\uC11C: \u2460 redteam_poc_search\uB85C \uC5EC\uAE30\uB97C \uBA3C\uC800 \uC870\uD68C\uD569\uB2C8\uB2E4(\uC774 PC nuclei \uD15C\uD50C\uB9BF \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB3C4 \uD568\uAED8 \uAC80\uC0C9\uD569\uB2C8\uB2E4) \u2192 \u2461 \uC5C6\uC73C\uBA74 \uC778\uD130\uB137 \uAC80\uC0C9(web_search / GitHub / ExploitDB / \uBCA4\uB354 \uACF5\uC9C0) \uB610\uB294 \uC9C1\uC811 \uC81C\uC791 \u2192 \u2462 \uC2E4\uC81C \uB300\uC0C1\uC5D0\uC11C \uC720\uD6A8\uD568\uC744 \uD655\uC778\uD55C \uB4A4 redteam_poc_add\uB85C \uB418\uCC44\uC6B0\uBA74, \uC774\uD6C4 \uD0C0\uAE43\uC5D0\uC11C \uBC14\uB85C \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4."
          ),
          data.dbPath ? h2(
            "div",
            {
              style: { marginTop: 6, fontSize: 11 },
              className: "rt-mono"
            },
            "\uC9C0\uC2DD \uBCA0\uC774\uC2A4 \uD30C\uC77C: " + data.dbPath
          ) : null,
          tpl.dir ? h2(
            "div",
            {
              style: { marginTop: 6, fontSize: 11 },
              className: "rt-mono"
            },
            "\uD15C\uD50C\uB9BF \uB514\uB809\uD130\uB9AC: " + tpl.dir
          ) : null
        ) : null
      ),
      h2(
        "div",
        { className: "rt-foot" },
        h2(
          "span",
          null,
          "\uC804\uC5ED \uACF5\uC720(\uD0C0\uAE43 \uAC04) | \uC800\uC7A5 \uC704\uCE58: pocs/<code>/ | \uBC94\uC6A9\uC73C\uB85C \uC7AC\uC0AC\uC6A9 \uAC00\uB2A5\uD55C POC/EXP \uB9CC \uC218\uB85D\uD558\uACE0, \uD0C0\uAE43 \uC804\uC6A9 \uC2A4\uD06C\uB9BD\uD2B8\uB294 \u201C\uACF5\uACA9 \uD30C\uC77C\u201D\uB85C \uBCF4\uB0C5\uB2C8\uB2E4"
        )
      )
    );
  }
  function EnvironmentCheck() {
    const [report, setReport] = import_react2.default.useState(null);
    const [selected, setSelected] = import_react2.default.useState([]);
    const [confirming, setConfirming] = import_react2.default.useState(false);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [error, setError] = import_react2.default.useState("");
    const job = report?.job;
    const running = !!job?.running;
    const disabled = busy || running;
    const chosen = report?.items.filter((item) => selected.includes(item.id)) || [];
    const read = async (install = false) => {
      setBusy(true);
      setError("");
      setConfirming(false);
      try {
        const r = await api(
          install ? { op: "ordinaryInstall", confirmed: true, ids: selected } : { op: "ordinaryCheck" }
        );
        if (!r?.ok || !Array.isArray(r.items) || !Array.isArray(r.checks))
          throw Error(
            r?.error || "\uD638\uC2A4\uD2B8\uAC00 \uC790\uCCB4 \uC810\uAC80 \uACB0\uACFC\uB97C \uBC18\uD658\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD50C\uB7EC\uADF8\uC778 \uBC84\uC804\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694."
          );
        setReport(r);
        setSelected(
          r.items.filter((item) => item.installable).map((item) => item.id)
        );
      } catch (e) {
        setError(
          (install ? "\uC124\uCE58 \uC0C1\uD0DC\uAC00 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC790\uCCB4 \uC810\uAC80\uC744 \uB2E4\uC2DC \uC2E4\uD589\uD574 \uC8FC\uC138\uC694. " : "\uC790\uCCB4 \uC810\uAC80\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. ") + e.message
        );
        setReport(null);
      } finally {
        setBusy(false);
      }
    };
    import_react2.default.useEffect(() => {
      if (!running || busy) return;
      const timer = setTimeout(() => read(), 1800);
      return () => clearTimeout(timer);
    }, [running, busy, report]);
    return h2(
      "section",
      { className: "rt-card", "aria-label": "\uAE30\uBCF8 \uD658\uACBD" },
      h2(
        "div",
        { className: "rt-env-head" },
        h2(
          "h4",
          null,
          "\uAE30\uBCF8 \uD658\uACBD",
          report ? " \xB7 " + platformLabel(platformDisplay(report.platform)) : ""
        ),
        h2(
          "button",
          { className: "rt-btn", disabled, onClick: () => read() },
          running ? "\uC124\uCE58 \uC911\u2026" : busy ? "\uC810\uAC80 \uC911\u2026" : "\uC6D0\uD074\uB9AD \uD658\uACBD \uC790\uCCB4 \uC810\uAC80"
        )
      ),
      h2(
        "p",
        { className: "rt-env-note" },
        "DSH\uAC00 \uC124\uCE58\uB41C \uAE30\uAE30\uC758 \uC2E4\uD589 \uD658\uACBD\uACFC \uC800\uC7A5\uB41C \uC124\uC815\uC744 \uC77D\uAE30 \uC804\uC6A9\uC73C\uB85C \uC810\uAC80\uD569\uB2C8\uB2E4. \uC591\uC2DD\uC744 \uC800\uC7A5\uD558\uAC70\uB098 \uAC10\uC9C0\uB41C \uBA85\uB839\uC744 \uC2E4\uD589\uD558\uAC70\uB098 \uD504\uB85D\uC2DC\uB97C \uBCC0\uACBD\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
      ),
      error && h2("p", { className: "rt-err", role: "alert" }, error),
      report && h2(
        import_react2.default.Fragment,
        null,
        h2(
          "div",
          { className: "rt-env-grid" },
          [...report.checks, ...report.items].map(
            (item) => h2(
              "div",
              { key: item.label, className: "rt-env-line" },
              item.installable ? h2(
                "label",
                null,
                h2("input", {
                  type: "checkbox",
                  disabled: disabled || confirming,
                  checked: selected.includes(item.id),
                  onChange: (e) => setSelected(
                    e.target.checked ? [...selected, item.id] : selected.filter((id) => id !== item.id)
                  )
                }),
                " ",
                item.label
              ) : h2("span", null, item.label),
              h2(
                "span",
                {
                  className: "rt-tag " + (item.issue || item.present === false ? "rt-tag-warn" : "rt-tag-live")
                },
                item.detail
              )
            )
          )
        ),
        h2(
          "div",
          { role: "status" },
          running && h2(
            "p",
            null,
            job.current + " \uCC98\uB9AC \uC911\uC774\uBA70, \uC644\uB8CC\uB418\uBA74 \uC790\uB3D9\uC73C\uB85C \uB2E4\uC2DC \uC810\uAC80\uD569\uB2C8\uB2E4."
          ),
          job && !running && h2("div", { className: "rt-env-note" }, "\uCD5C\uADFC \uC124\uCE58 \uACB0\uACFC"),
          job?.results.map(
            (result) => h2(
              "div",
              {
                key: result.label,
                className: result.error ? "rt-err" : "rt-env-note"
              },
              result.label,
              " \xB7 ",
              result.error || result.status
            )
          ),
          job?.error && h2("div", { className: "rt-err" }, job.error)
        ),
        !running && report.items.some((item) => !item.present) && h2(
          "p",
          { className: "rt-env-note" },
          report.blocked || "\uCD94\uAC00 \uC124\uCE58\uAC00 \uD544\uC694\uD55C \uC77C\uBC18 \uC758\uC874\uC131\uB9CC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694. \u2018\uCC3E\uC9C0 \uBABB\uD568\u2019\uC740 \uD604\uC7AC \uD638\uC2A4\uD2B8\uC758 \uC790\uC8FC \uC4F0\uC774\uB294 \uB514\uB809\uD130\uB9AC\uB098 \uAC80\uC0C9 \uACBD\uB85C\uC5D0\uC11C \uD574\uB2F9 \uBA85\uB839\uC744 \uCC3E\uC9C0 \uBABB\uD588\uB2E4\uB294 \uB73B\uC785\uB2C8\uB2E4."
        ),
        !running && report.items.some((item) => item.installable) && (confirming ? h2(
          "div",
          null,
          h2(
            "p",
            null,
            report.manager + " \uD328\uD0A4\uC9C0 \uAD00\uB9AC\uC790\uB97C \uD1B5\uD574 DSH\uAC00 \uC788\uB294 \uAE30\uAE30\uC5D0 " + chosen.map((item) => item.label).join(", ") + " \uD56D\uBAA9\uC744 \uC124\uCE58\uD569\uB2C8\uB2E4. \uD328\uD0A4\uC9C0 \uAD00\uB9AC\uC790\uAC00 \uD544\uC694\uD55C \uC758\uC874\uC131\uC744 \uD568\uAED8 \uC124\uCE58\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uBBF8 \uC788\uB294 \uD56D\uBAA9\uC740 \uAC74\uB108\uB6F0\uBA70, \uAD8C\uD55C\uC744 \uC790\uB3D9\uC73C\uB85C \uC0C1\uC2B9\uC2DC\uD0A4\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          ),
          h2(
            "div",
            { className: "rt-env-head" },
            h2(
              "button",
              {
                className: "rt-btn",
                disabled,
                onClick: () => setConfirming(false)
              },
              "\uCDE8\uC18C"
            ),
            h2(
              "button",
              {
                className: "rt-btn rt-btn-primary",
                disabled: disabled || !chosen.length,
                onClick: () => read(true)
              },
              "\uC124\uCE58 \uD655\uC778"
            )
          )
        ) : h2(
          "button",
          {
            className: "rt-btn rt-btn-primary",
            style: { marginTop: 8 },
            disabled: disabled || !chosen.length,
            onClick: () => setConfirming(true)
          },
          "\uC120\uD0DD\uD55C \uC758\uC874\uC131 \uC124\uCE58 (" + chosen.length + ")"
        ))
      )
    );
  }
  function EnvTab(props) {
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [draft, setDraft] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [msg, setMsg] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [folderPath, setFolderPath] = import_react2.default.useState("");
    const applyDraftFrom = (r) => {
      const c = r && r.config || {};
      setDraft({
        platform: c.platform || "auto",
        toolkitDir: c.toolkitDir || "",
        nucleiTemplatesDir: c.nucleiTemplatesDir || "",
        binDirsText: (c.binDirs || []).join("\n"),
        tools: Object.assign({}, c.tools || {}),
        env: Object.assign(
          { FOFA_KEY: "", REDTEAM_VPS_HOST: "", REDTEAM_VPS_KEY: "" },
          c.env || {}
        ),
        notes: c.notes || ""
      });
      if (c.toolkitDir) setFolderPath(c.toolkitDir);
    };
    const load = () => {
      setBusy(true);
      setMsg(null);
      api({ op: "platformConfigGet" }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setData(r);
          applyDraftFrom(r);
        },
        (e) => {
          setBusy(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    import_react2.default.useEffect(load, [refreshKey]);
    const save = () => {
      if (!draft) return;
      setBusy(true);
      setMsg(null);
      const config = {
        platform: draft.platform,
        toolkitDir: draft.toolkitDir,
        nucleiTemplatesDir: draft.nucleiTemplatesDir,
        binDirs: String(draft.binDirsText || "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean),
        tools: draft.tools,
        env: draft.env,
        notes: draft.notes,
        envAdaptConfigured: true,
        envAdaptSkip: false
      };
      api({ op: "platformConfigSave", config }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC800\uC7A5 \uC2E4\uD328" });
            return;
          }
          setData(r);
          setMsg({
            ok: "\uC800\uC7A5\uB428: " + (r.config && r.config.path || "$DSH_HOME/redteam/config.json")
          });
          applyDraftFrom(r);
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const assignFolder = () => {
      const dir = String(
        folderPath || draft && draft.toolkitDir || ""
      ).trim();
      if (!dir) {
        setMsg({ err: "\uB3C4\uAD6C\uAC00 \uC788\uB294 \uD3F4\uB354 \uACBD\uB85C\uB97C \uBA3C\uC800 \uC785\uB825\uD574 \uC8FC\uC138\uC694" });
        return;
      }
      setBusy(true);
      setMsg(null);
      api({ op: "platformAssignToolkit", dir }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC790\uB3D9 \uD560\uB2F9 \uC2E4\uD328" });
            return;
          }
          setData(r);
          applyDraftFrom(r);
          setMsg({
            ok: "\uD3F4\uB354\uC5D0\uC11C " + (r.assignedCount || 0) + "\uAC1C \uB3C4\uAD6C\uB97C \uD560\uB2F9\uD588\uC2B5\uB2C8\uB2E4" + (r.nucleiTemplatesDir ? ", nuclei-templates \uB3C4 \uC778\uC2DD\uD588\uC2B5\uB2C8\uB2E4" : "")
          });
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const setTool = (id, value) => setDraft(
      (d) => d ? Object.assign({}, d, {
        tools: Object.assign({}, d.tools, { [id]: value })
      }) : d
    );
    const setEnv = (key, value) => setDraft(
      (d) => d ? Object.assign({}, d, {
        env: Object.assign({}, d.env, { [key]: value })
      }) : d
    );
    const runtime = data && data.runtime || {};
    const adapt = data && data.adapt || {};
    const tools = data && data.tools && data.tools.items || [];
    const found = tools.filter((t) => t.path).length;
    const defaultToolkit = data && data.toolkitDir || "$DSH_HOME/redteam/toolkit";
    const defaultNuclei = data && data.nucleiTemplatesDir || defaultToolkit + "/nuclei-templates";
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uD658\uACBD \uC124\uC815"),
        h2(
          "span",
          { className: "rt-tag" },
          platformLabel(
            runtime.nodePlatform ? platformDisplay(runtime.nodePlatform, data?.config?.platform) : runtime.effective || "unknown"
          )
        ),
        adapt.kali ? h2("span", { className: "rt-tag rt-tag-live" }, "Kali") : null,
        h2(
          "span",
          {
            className: "rt-tag" + (adapt.ready ? " rt-tag-live" : " rt-tag-warn")
          },
          adapt.ready ? "\uC900\uBE44\uB428 \xB7 " + (adapt.reason || "") : "\uC124\uC815 \uB300\uAE30"
        ),
        h2(
          "span",
          { className: "rt-tag" + (found ? " rt-tag-live" : " rt-tag-warn") },
          "\uB3C4\uAD6C " + found + "/" + tools.length
        ),
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          { className: "rt-btn", disabled: busy, onClick: load },
          busy ? "\uC77D\uB294 \uC911\u2026" : "\uC0C8\uB85C\uACE0\uCE68"
        ),
        h2(
          "button",
          {
            className: "rt-btn rt-btn-primary",
            disabled: busy || !draft,
            onClick: save
          },
          "\uC800\uC7A5"
        )
      ),
      h2(
        "div",
        { className: "rt-pane", style: { minHeight: 0 } },
        err ? h2("div", { className: "rt-err" }, err) : null,
        msg ? h2(
          "div",
          { className: msg.err ? "rt-err" : "rt-foot" },
          msg.err || msg.ok
        ) : null,
        h2(EnvironmentCheck),
        h2(
          "div",
          {
            className: "rt-card",
            style: { margin: "0 0 8px", fontSize: 12, lineHeight: 1.6 }
          },
          adapt.message || "\uBAA8\uB4E0 \uD56D\uBAA9\uC740 \uC120\uD0DD \uC0AC\uD56D\uC785\uB2C8\uB2E4. \uBE44\uC6CC \uB450\uBA74 \uAE30\uBCF8 \uACBD\uB85C \uBC0F \uC790\uB3D9 \uD0D0\uC0C9\uC744 \uC0AC\uC6A9\uD558\uBA70, \uD0A4\uB294 \uC790\uC0B0 \uB9E4\uD551\uC774\uB098 \uB9AC\uBC84\uC2A4 \uC178\uC774 \uD544\uC694\uD560 \uB54C\uB9CC \uC785\uB825\uD558\uBA74 \uB429\uB2C8\uB2E4."
        ),
        h2(
          "div",
          {
            className: "rt-card",
            style: { margin: "0 0 8px", fontSize: 12, lineHeight: 1.6 }
          },
          h2(
            "div",
            { style: { fontWeight: 600, marginBottom: 6 } },
            "\uD1B5\uD569 \uD3F4\uB354\uC5D0\uC11C \uB3C4\uAD6C \uC790\uB3D9 \uC5F0\uACB0"
          ),
          h2(
            "div",
            { style: { marginBottom: 8, opacity: 0.9 } },
            "\uB3C4\uAD6C\uB4E4\uC774 \uD558\uB098\uC758 \uD3F4\uB354(\uD558\uC704 \uB514\uB809\uD130\uB9AC \uD3EC\uD568)\uC5D0 \uBAA8\uC5EC \uC788\uB2E4\uBA74 \uACBD\uB85C\uB97C \uC785\uB825\uD558\uACE0 '\uC790\uB3D9 \uC5F0\uACB0'\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694. toolkitDir\uC5D0 \uC800\uC7A5\uB418\uBA70 \uD30C\uC77C \uC774\uB984\uC73C\uB85C nmap, nuclei, fscan \uB4F1\uC744 \uC790\uB3D9 \uB9E4\uCE6D\uD569\uB2C8\uB2E4."
          ),
          h2(
            "div",
            { style: { display: "flex", gap: 8, alignItems: "center" } },
            h2("input", {
              className: "rt-input",
              style: { flex: 1 },
              placeholder: "\uC608: D:\\pentest-tools \uB610\uB294 /opt/toolkit",
              value: folderPath,
              onChange: (e) => setFolderPath(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter") assignFolder();
              }
            }),
            h2(
              "button",
              {
                className: "rt-btn rt-btn-primary",
                disabled: busy,
                onClick: assignFolder
              },
              busy ? "\uC2A4\uCE94 \uC911\u2026" : "\uC790\uB3D9 \uC5F0\uACB0"
            )
          )
        ),
        data && data.hint ? h2(
          "div",
          {
            className: "rt-card",
            style: { margin: "0 0 8px", fontSize: 12, lineHeight: 1.6 }
          },
          data.hint
        ) : null,
        data && data.egress ? h2(
          "div",
          {
            className: "rt-card",
            style: { margin: "0 0 8px", fontSize: 12, lineHeight: 1.55 }
          },
          h2(
            "div",
            { style: { fontWeight: 600, marginBottom: 6 } },
            "\uC678\uBD80 \uD1B5\uC2E0 \uC0C1\uD0DC(Z3r0 egress \uCC38\uACE0, \uC77D\uAE30 \uC804\uC6A9)"
          ),
          h2(
            "div",
            { className: "rt-mono", style: { fontSize: 11 } },
            "HTTP_PROXY=" + (data.egress.http_proxy || "(\uBE44\uC5B4 \uC788\uC74C)")
          ),
          h2(
            "div",
            { className: "rt-mono", style: { fontSize: 11 } },
            "HTTPS_PROXY=" + (data.egress.https_proxy || "(\uBE44\uC5B4 \uC788\uC74C)")
          ),
          h2(
            "div",
            { className: "rt-mono", style: { fontSize: 11 } },
            "ALL_PROXY=" + (data.egress.all_proxy || "(\uBE44\uC5B4 \uC788\uC74C)")
          ),
          h2(
            "div",
            { className: "rt-mono", style: { fontSize: 11 } },
            "NO_PROXY=" + (data.egress.no_proxy || "(\uBE44\uC5B4 \uC788\uC74C)")
          ),
          h2(
            "div",
            { style: { marginTop: 6, opacity: 0.85 } },
            data.egress.note || ""
          )
        ) : null,
        !draft ? h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : h2(
          "div",
          null,
          h2(
            "div",
            { className: "rt-card" },
            h2("h4", null, "\uD50C\uB7AB\uD3FC\uACFC \uB514\uB809\uD130\uB9AC"),
            h2(
              "div",
              { style: { display: "grid", gap: 8 } },
              h2(
                "label",
                { style: { fontSize: 12 } },
                "\uD50C\uB7AB\uD3FC \uBAA8\uB4DC",
                h2(
                  "select",
                  {
                    className: "rt-input",
                    style: {
                      display: "block",
                      width: "100%",
                      marginTop: 4
                    },
                    value: draft.platform,
                    onChange: (e) => setDraft(
                      Object.assign({}, draft, {
                        platform: e.target.value
                      })
                    )
                  },
                  h2(
                    "option",
                    { value: "auto" },
                    "auto(\uC774 PC\uB97C \uB530\uB984, \uAE30\uBCF8)"
                  ),
                  h2("option", { value: "windows" }, "windows"),
                  h2("option", { value: "linux" }, "linux")
                )
              ),
              h2(
                "label",
                { style: { fontSize: 12 } },
                "\uD234\uD0B7 \uB514\uB809\uD130\uB9AC toolkitDir(\uBE44\uC6B0\uBA74 \uAE30\uBCF8\uAC12)",
                h2("input", {
                  className: "rt-input",
                  style: { display: "block", width: "100%", marginTop: 4 },
                  placeholder: "\uAE30\uBCF8: " + defaultToolkit,
                  value: draft.toolkitDir,
                  onChange: (e) => setDraft(
                    Object.assign({}, draft, {
                      toolkitDir: e.target.value
                    })
                  )
                })
              ),
              h2(
                "label",
                { style: { fontSize: 12 } },
                "nuclei \uD15C\uD50C\uB9BF \uB514\uB809\uD130\uB9AC(\uBE44\uC6B0\uBA74 \uC790\uB3D9: toolkit/nuclei-templates)",
                h2("input", {
                  className: "rt-input",
                  style: { display: "block", width: "100%", marginTop: 4 },
                  placeholder: "\uAE30\uBCF8: " + defaultNuclei,
                  value: draft.nucleiTemplatesDir,
                  onChange: (e) => setDraft(
                    Object.assign({}, draft, {
                      nucleiTemplatesDir: e.target.value
                    })
                  )
                })
              ),
              h2(
                "label",
                { style: { fontSize: 12 } },
                "\uB3C4\uAD6C \uAC80\uC0C9 \uB514\uB809\uD130\uB9AC binDirs(\uBE44\uC6B0\uBA74 toolkit + PATH \uB9CC \uAC80\uC0C9, \uD55C \uC904\uC5D0 \uD558\uB098)",
                h2("textarea", {
                  className: "rt-input",
                  rows: 4,
                  style: {
                    display: "block",
                    width: "100%",
                    marginTop: 4,
                    fontFamily: "var(--dsw-font-mono, monospace)"
                  },
                  placeholder: "\uC120\uD0DD \uC0AC\uD56D. \uC608: " + String.fromCharCode(10) + "D:\\tools" + String.fromCharCode(10) + "D:\\pentest-bin",
                  value: draft.binDirsText,
                  onChange: (e) => setDraft(
                    Object.assign({}, draft, {
                      binDirsText: e.target.value
                    })
                  )
                })
              )
            )
          ),
          h2(
            "div",
            { className: "rt-card" },
            h2(
              "h4",
              null,
              "\uD0A4\uC640 VPS(\uBE44\uC6B0\uBA74 \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4, \uD504\uB85C\uC138\uC2A4 \uD658\uACBD \uBCC0\uC218 \uC6B0\uC120)"
            ),
            h2(
              "div",
              { style: { display: "grid", gap: 8 } },
              ["FOFA_KEY", "REDTEAM_VPS_HOST", "REDTEAM_VPS_KEY"].map(
                (k) => h2(
                  "label",
                  { key: k, style: { fontSize: 12 } },
                  k + "(\uC120\uD0DD)",
                  h2("input", {
                    className: "rt-input",
                    style: {
                      display: "block",
                      width: "100%",
                      marginTop: 4
                    },
                    type: k === "FOFA_KEY" ? "password" : "text",
                    placeholder: k === "REDTEAM_VPS_KEY" ? "\uBE44\uC6CC \uB450\uC5B4\uB3C4 \uB418\uBA70, \uD544\uC694\uD560 \uB54C \uAC1C\uC778 \uD0A4\uC758 \uC808\uB300 \uACBD\uB85C\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694" : k === "REDTEAM_VPS_HOST" ? "\uBE44\uC6CC \uB450\uC5B4\uB3C4 \uB418\uBA70, \uD544\uC694\uD560 \uB54C user@host\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694" : "\uBE44\uC6CC \uB450\uC5B4\uB3C4 \uB418\uBA70, \uC790\uC0B0 \uB9E4\uD551 \uC2DC \uC785\uB825\uD574 \uC8FC\uC138\uC694",
                    value: draft.env && draft.env[k] || "",
                    onChange: (e) => setEnv(k, e.target.value)
                  })
                )
              )
            )
          ),
          h2(
            "div",
            { className: "rt-card" },
            h2("h4", null, "\uB3C4\uAD6C \uC2E4\uD589 \uD30C\uC77C(\uBE44\uC6B0\uBA74 \uC790\uB3D9 \uD0D0\uC0C9)"),
            h2(
              "div",
              {
                style: {
                  fontSize: 11.5,
                  color: "var(--dsw-alias-label-secondary)",
                  marginBottom: 8
                }
              },
              "\uD0D0\uC0C9 \uC21C\uC11C: \uC774 \uD45C\uC758 \uC808\uB300 \uACBD\uB85C \u2192 toolkitDir \u2192 binDirs \u2192 PATH. \uBE44\uC6B0\uBA74 \uAE30\uBCF8 \uD0D0\uC0C9\uC744 \uC501\uB2C8\uB2E4."
            ),
            tools.map(
              (t) => h2(
                "div",
                { key: t.id, style: { marginBottom: 8 } },
                h2(
                  "div",
                  {
                    style: {
                      display: "flex",
                      gap: 8,
                      alignItems: "center",
                      marginBottom: 4
                    }
                  },
                  h2(
                    "span",
                    { style: { fontWeight: 600, minWidth: 88 } },
                    t.label || t.id
                  ),
                  t.path ? h2(
                    "span",
                    { className: "rt-tag rt-tag-live", title: t.path },
                    t.source + " \xB7 \uCC3E\uC74C"
                  ) : h2(
                    "span",
                    { className: "rt-tag rt-tag-warn" },
                    "\uCC3E\uC9C0 \uBABB\uD568(\uBE44\uC6CC \uB450\uACE0 \uC124\uCE58\uB97C \uAE30\uB2E4\uB824\uB3C4 \uB429\uB2C8\uB2E4)"
                  )
                ),
                h2("input", {
                  className: "rt-input",
                  style: { width: "100%" },
                  placeholder: "\uBE44\uC6B0\uBA74 \uC790\uB3D9 \uD0D0\uC0C9: " + (t.names || []).slice(0, 3).join(" / "),
                  value: draft.tools && draft.tools[t.id] || "",
                  onChange: (e) => setTool(t.id, e.target.value)
                }),
                t.path ? h2(
                  "div",
                  {
                    className: "rt-mono",
                    style: {
                      fontSize: 10.5,
                      marginTop: 2,
                      opacity: 0.8
                    }
                  },
                  t.path
                ) : null
              )
            )
          ),
          h2(
            "div",
            { className: "rt-card" },
            h2("h4", null, "\uBE44\uACE0"),
            h2("textarea", {
              className: "rt-input",
              rows: 3,
              style: { width: "100%" },
              placeholder: "\uC120\uD0DD \uC0AC\uD56D. \uC608: \uB3C4\uAD6C\uB294 \u25CB\u25CB \uD3EC\uD130\uBE14 \uD328\uD0A4\uC9C0\uC5D0\uC11C \uAC00\uC838\uC634",
              value: draft.notes,
              onChange: (e) => setDraft(
                Object.assign({}, draft, { notes: e.target.value })
              )
            })
          ),
          h2(
            "div",
            { className: "rt-foot" },
            h2(
              "span",
              null,
              "\uC124\uC815 \uD30C\uC77C: " + (data && data.config && data.config.path || "$DSH_HOME/redteam/config.json") + " | \uBE44\uC6B4 \uD544\uB4DC\uB294 \uBAA8\uB450 \uAE30\uBCF8\uAC12\uC744 \uC501\uB2C8\uB2E4"
            )
          )
        )
      )
    );
  }
  function ScoreTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [openId, setOpenId] = import_react2.default.useState(null);
    const [form, setForm] = import_react2.default.useState(null);
    const [msg, setMsg] = import_react2.default.useState(null);
    const load = () => {
      if (!eng) return;
      setBusy(true);
      api({ op: "scores", engagement: eng }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setData(r);
        },
        (e) => {
          setBusy(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    import_react2.default.useEffect(load, [eng, refreshKey]);
    const startEdit = (p) => setForm({
      id: p.id,
      name: p.name,
      category: p.category || "",
      points: p.points,
      description: p.description || "",
      enabled: p.enabled,
      builtin: p.builtin === true,
      src: p.src,
      cap: p.cap,
      rule: p.rule
    });
    const startNew = () => {
      setForm({
        name: "",
        category: "",
        points: 10,
        description: "",
        enabled: true,
        builtin: false
      });
      setMsg(null);
    };
    const setField = (k, v) => setForm((f) => Object.assign({}, f, { [k]: v }));
    const save = () => {
      if (!form || !form.name) {
        setMsg({ err: "\uC774\uB984\uC740 \uBE44\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4" });
        return;
      }
      setBusy(true);
      setMsg(null);
      api({ op: "saveScorePoint", engagement: eng, point: form }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC800\uC7A5 \uC2E4\uD328" });
            return;
          }
          if (r.overridden === false) {
            setMsg({
              err: "\u201C\uD65C\uC131/\uBE44\uD65C\uC131\u201D\uB9CC \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uC810\uC218\uB294 \uBC14\uB00C\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4: \u201C\uB4DD\uC810 \uADDC\uCE59\u201D\uACFC \uD568\uAED8 \uBC30\uD3EC\uB418\uB294 \uB0B4\uC7A5 \uB4DD\uC810 \uD56D\uBAA9\uC774\uB77C, \uC810\uC218 / \uC0C1\uD55C / \uC9D1\uACC4 \uAE30\uC900\uC744 \uADDC\uCE59\uC774 \uACE0\uC815\uD569\uB2C8\uB2E4(\uAC19\uC740 \uADDC\uCE59\uC758 \uC0C1\uD55C\uC740 \uADF8\uB8F9 \uB0B4 \uBAA8\uB4E0 \uB4DD\uC810 \uD56D\uBAA9\uC744 \uD569\uC0B0\uD558\uBBC0\uB85C, \uC810\uC218 \uD558\uB098\uB9CC \uBC14\uAFB8\uBA74 \uC801\uC911 \uD55C \uAC74\uC774 \uADF8\uB8F9 \uC0C1\uD55C\uC744 \uB2E4 \uBA39\uC5B4 \uBC84\uB9BD\uB2C8\uB2E4). \uC810\uC218\uB97C \uB530\uB85C \uC815\uD558\uB824\uBA74 \u201C+ \uC810\uC218 \uD56D\uBAA9 \uCD94\uAC00\u201D\uB97C \uC0AC\uC6A9\uD574 \uC8FC\uC138\uC694."
            });
          } else {
            setMsg({ ok: r.note || "\uC800\uC7A5\uB428" });
          }
          setForm(null);
          load();
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const remove = () => {
      if (!form || !form.id) {
        setForm(null);
        return;
      }
      setBusy(true);
      setMsg(null);
      api({ op: "deleteScorePoint", engagement: eng, id: form.id }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC0AD\uC81C \uC2E4\uD328" });
            return;
          }
          setMsg({ ok: "\uC0AD\uC81C\uB428" });
          setForm(null);
          setOpenId(null);
          load();
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const summary = data && data.summary || {
      achievedPoints: 0,
      pointCount: 0,
      hitPointCount: 0,
      hitCount: 0,
      selfCreatedHits: 0,
      serviceCappedHits: 0
    };
    const items = data && data.items || [];
    const groups = data && data.ruleGroups && data.ruleGroups.length ? data.ruleGroups : [
      {
        key: "all",
        name: "",
        capSum: 0,
        points: 0,
        counted: 0,
        tiers: items
      }
    ];
    const rows = [];
    for (const g of groups) {
      if (g.name) {
        rows.push(
          h2(
            "div",
            { key: "g-" + g.key, className: "rt-score-group" },
            h2("span", null, g.name),
            h2(
              "span",
              { className: "rt-sg-sub" },
              g.tiers.length + "\uAC1C" + (g.capSum > 0 ? " \xB7 \uD56D\uBAA9\uBCC4 \uC0C1\uD55C \uD569\uACC4 " + g.capSum + "\uC810(\uD56D\uBAA9\uBCC4\uB85C \uB3C5\uB9BD\uC774\uBA70 \uD56D\uBAA9 \uAC04 \uB204\uC801 \uC5C6\uC74C)" : "")
            ),
            h2("div", { className: "rt-spacer" }),
            g.points > 0 ? h2(
              "span",
              { className: "rt-tag rt-tag-active" },
              "+" + g.points + "\uC810"
            ) : null
          )
        );
      }
      for (const p of g.tiers) {
        const achieved = p.hits.length > 0;
        const open = openId === p.id;
        rows.push(
          h2(
            "div",
            {
              key: "sp" + p.id,
              className: "rt-score-row",
              role: "button",
              tabIndex: 0,
              onClick: () => setOpenId(open ? null : p.id),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpenId(open ? null : p.id);
                }
              }
            },
            h2("span", { className: "rt-sec-caret" }, open ? "\u25BE" : "\u25B8"),
            h2(
              "span",
              null,
              h2(
                "span",
                {
                  className: achieved ? "rt-pri rt-pri-high" : "rt-pri rt-pri-low",
                  style: achieved ? {} : {
                    background: "var(--dsw-alias-bg-layer-2)",
                    color: "var(--dsw-alias-label-secondary)"
                  }
                },
                p.points + "\uC810"
              )
            ),
            h2(
              "span",
              { title: p.description || "" },
              p.name,
              p.tier ? h2("span", { className: "rt-scope" }, " " + p.tier) : null
            ),
            /* 적중과 상한: 이 항목이 몇 번 집계되었고 상한을 얼마나 썼는지(G3 항목별 상한은 독립이며, 상한에 닿으면 더 누적하지 않는다) */
            h2(
              "span",
              {
                title: p.capped > 0 ? "\uCD1D " + p.counted + "\uD68C \uC9D1\uACC4\uB418\uC5C8\uACE0, \uADF8 \uBC16\uC5D0 " + p.capped + "\uAC74\uC740 \u201C" + (p.scope_label || "\uC9D1\uACC4 \uAE30\uC900") + "\u201D \uB610\uB294 \uC0C1\uD55C \uB3C4\uB2EC\uB85C \uBBF8\uC9D1\uACC4" : p.scope_label || ""
              },
              h2(
                "span",
                { className: "rt-sec-count" },
                p.hits.length > 0 ? p.counted + "\uD68C \uC801\uC911" : "\uC801\uC911 \uC5C6\uC74C"
              ),
              p.cap > 0 ? h2(
                "span",
                { className: "rt-scope" },
                " \uC0C1\uD55C " + (p.cap_used === null ? 0 : p.cap_used) + "/" + p.cap
              ) : null
            ),
            h2(
              "span",
              { style: { textAlign: "right" } },
              p.earned > 0 ? h2(
                "span",
                { className: "rt-tag rt-tag-active" },
                "+" + p.earned + "\uC810"
              ) : h2(
                "span",
                { style: { color: "var(--dsw-alias-label-secondary)" } },
                "\u2014"
              )
            )
          )
        );
        if (!open) continue;
        const hitNodes = p.hits.map(
          (hh, hi) => h2(
            "div",
            {
              key: "h" + hh.id,
              className: "rt-hit-row" + (hh.self_created ? " self-created" : "") + (hh.capped ? " service-capped" : "")
            },
            h2("span", { className: "rt-hit-idx" }, String(hi + 1)),
            h2(
              "span",
              {
                className: "rt-hit-asset",
                title: hh.target || hh.asset_ip || ""
              },
              hh.asset_ip || hh.target || "\uC790\uC0B0 \uBBF8\uC9C0\uC815"
            ),
            hh.self_created ? h2(
              "span",
              {
                className: "rt-tag rt-tag-warn",
                title: "\uC9C1\uC811 \uB4F1\uB85D/\uC790\uCCB4 \uC0DD\uC131\uD55C \uACC4\uC815\uC740 \uB4DD\uC810 \uAD8C\uD55C\uC73C\uB85C \uCE58\uC9C0 \uC54A\uACE0 \uACFC\uC815 \uAE30\uB85D\uC73C\uB85C\uB9CC \uB0A8\uAE41\uB2C8\uB2E4"
              },
              "\uC790\uCCB4 \uC0DD\uC131 \xB7 \uBBF8\uC9D1\uACC4"
            ) : null,
            hh.capped ? h2(
              "span",
              {
                className: "rt-tag rt-tag-warn",
                title: hh.capped_reason || "\uAC19\uC740 \uC790\uC0B0\xB7\uAC19\uC740 \uD3EC\uD2B8\uC5D0\uC11C\uB294 \uC810\uC218\uAC00 \uAC00\uC7A5 \uB192\uC740 \uD55C \uAC74\uB9CC \uC778\uC815\uD558\uBA70, \uC774 \uAC74\uC740 \uBBF8\uC9D1\uACC4\uC785\uB2C8\uB2E4"
              },
              "\uC11C\uBE44\uC2A4 \uC0C1\uD55C \uB3C4\uB2EC \xB7 \uBBF8\uC9D1\uACC4" + (hh.service ? "(" + hh.service + ")" : "")
            ) : null,
            hh.shot_count ? h2(
              "span",
              {
                className: "rt-tag",
                title: "\uC774 \uC801\uC911\uC5D0\uB294 \uC99D\uAC70 \uC2A4\uD06C\uB9B0\uC0F7\uC774 \uC788\uC2B5\uB2C8\uB2E4(\uB4DD\uC810 \uD56D\uBAA9\uC744 \uD3BC\uCE58\uBA74 \uB300\uD45C \uC774\uBBF8\uC9C0\uAC00 \uBCF4\uC785\uB2C8\uB2E4)"
              },
              "\uC774\uBBF8\uC9C0 " + hh.shot_count
            ) : null,
            h2("span", { className: "rt-hit-time" }, fmt(hh.recorded_at)),
            h2(
              "button",
              {
                className: "rt-btn",
                style: { padding: "0 5px", fontSize: 10.5 },
                title: "\uC774 \uAC74 \uBCF5\uC0AC",
                onClick: (e) => {
                  e.stopPropagation();
                  copyText(
                    (hh.asset_ip || hh.target || "") + "  " + (hh.evidence || "")
                  );
                }
              },
              "\uBCF5\uC0AC"
            ),
            hh.evidence ? h2(
              "span",
              { className: "rt-hit-txt", title: hh.evidence },
              String(hh.evidence).replace(/\n+/g, " ")
            ) : h2(
              "span",
              { className: "rt-hit-txt none" },
              "\uACC4\uC815/\uBE44\uBC00\uBC88\uD638 \uB610\uB294 \uACB0\uACFC \uBBF8\uAE30\uC7AC"
            )
          )
        );
        rows.push(
          h2(
            "div",
            {
              key: "spd" + p.id,
              className: "rt-score-row",
              style: { cursor: "default", gridTemplateColumns: "1fr" }
            },
            h2(
              "div",
              { className: "rt-score-detail" },
              p.description ? h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uB4DD\uC810 \uC870\uAC74"),
                h2("span", null, p.description)
              ) : null,
              h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uC0C1\uD0DC"),
                h2(
                  "span",
                  null,
                  (p.enabled ? "\uD65C\uC131" : "\uBE44\uD65C\uC131") + " \xB7 " + p.points + "\uC810/\uD68C \xB7 \uC801\uC911 " + p.hits.length + "\uD68C = " + p.earned + "\uC810" + (p.self_created ? "(\uADF8 \uBC16\uC5D0 \uC790\uCCB4 \uC0DD\uC131 " + p.self_created + "\uD68C\uB294 \uBBF8\uC9D1\uACC4)" : "") + (p.capped ? "(\uADF8 \uBC16\uC5D0 \uAC19\uC740 \uC11C\uBE44\uC2A4 \uC911\uBCF5 \uC801\uC911 " + p.capped + "\uD68C\uB294 \uBBF8\uC9D1\uACC4)" : "")
                )
              ),
              p.capped ? h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uC11C\uBE44\uC2A4 \uC0C1\uD55C"),
                h2(
                  "span",
                  null,
                  p.service_summary + "; \uACC4\uC815 \uAD8C\uD55C\uACFC \uB370\uC774\uD130\uBCA0\uC774\uC2A4 \uAD8C\uD55C\uC740 \u201C\uAC19\uC740 \uC790\uC0B0\xB7\uAC19\uC740 \uD3EC\uD2B8\u201D \uAE30\uC900\uC73C\uB85C \uD55C \uBC88\uB9CC \uC778\uC815\uD558\uBA70, \uCD5C\uACE0 \uAD8C\uD55C \uACC4\uC815\uC744 \uC5BB\uC740 \uC2DC\uC810\uC5D0 \uADF8 \uC11C\uBE44\uC2A4\uB294 \uC0C1\uD55C \uB3C4\uB2EC\uC785\uB2C8\uB2E4"
                )
              ) : null,
              p.hits.length ? h2(
                "div",
                null,
                h2(ShotStrip, {
                  eng,
                  shots: p.shots,
                  total: p.shot_total,
                  title: "\uC99D\uAC70 \uC2A4\uD06C\uB9B0\uC0F7 \xB7 " + (p.shot_total || (p.shots || []).length) + "\uC7A5"
                }),
                h2(
                  "div",
                  {
                    className: "rt-section",
                    style: { padding: "6px 0 0" }
                  },
                  "\uC801\uC911 \uAE30\uB85D \xB7 " + p.hits.length + "(\uC790\uC0B0\uACFC \uACC4\uC815/\uBE44\uBC00\uBC88\uD638\uB9CC \uAE30\uB85D\uD558\uBA70, \uC0C1\uC138 \uC7AC\uD604\uC740 \uBCF4\uACE0\uC11C\uC5D0\uC11C \uBD05\uB2C8\uB2E4)"
                ),
                h2("div", { className: "rt-hits" }, hitNodes)
              ) : h2(
                "div",
                { className: "rt-kv" },
                h2("b", null, "\uC801\uC911 \uAE30\uB85D"),
                h2(
                  "span",
                  { style: { color: "var(--dsw-alias-label-secondary)" } },
                  "\uC544\uC9C1 \uAE30\uB85D\uB41C \uC810\uC218\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. redteam_score_hit\uB85C \uB300\uC0C1 \uC790\uC0B0\uACFC \uD68D\uB4DD\uD55C \uACC4\uC815\xB7\uAD8C\uD55C \uC815\uBCF4\uB97C \uAE30\uB85D\uD574 \uC8FC\uC138\uC694."
                )
              ),
              h2(
                "div",
                { className: "rt-actions" },
                h2(
                  "button",
                  {
                    className: "rt-btn",
                    onClick: (e) => {
                      e.stopPropagation();
                      startEdit(p);
                    }
                  },
                  "\uD3B8\uC9D1"
                )
              )
            )
          )
        );
      }
    }
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uB4DD\uC810 \uBAA9\uD45C"),
        /* 얻은 총점만 표시하고, 목표 점수나 진행 막대는 표시하지 않는다 */
        h2(
          "span",
          {
            style: {
              fontSize: 13,
              color: "var(--dsw-alias-label-secondary)",
              marginLeft: 4
            }
          },
          "\uCD1D\uC810"
        ),
        h2("span", { className: "rt-total" }, String(summary.achievedPoints)),
        h2(
          "span",
          {
            style: { fontSize: 13, color: "var(--dsw-alias-label-secondary)" }
          },
          "\uC810"
        ),
        h2("span", { className: "rt-tag" }, summary.pointCount + "\uAC1C \uB4DD\uC810 \uD56D\uBAA9"),
        h2(
          "span",
          { className: "rt-tag" },
          "\uC801\uC911 " + summary.countedHits + "\uD68C"
        ),
        summary.selfCreatedHits ? h2(
          "span",
          {
            className: "rt-tag rt-tag-warn",
            title: "\uC9C1\uC811 \uB4F1\uB85D/\uC9C1\uC811 \uC0DD\uC131\uD55C \uACC4\uC815\uC740 \uB4DD\uC810 \uAD8C\uD55C\uC73C\uB85C \uCE58\uC9C0 \uC54A\uACE0 \uACFC\uC815 \uAE30\uB85D\uC73C\uB85C\uB9CC \uB0A8\uAE41\uB2C8\uB2E4(\uBBF8\uC9D1\uACC4, \uC0C1\uD55C \uBBF8\uC18C\uBAA8, \uBCF4\uACE0\uC11C \uBBF8\uD3EC\uD568)"
          },
          "\uC790\uCCB4 \uC0DD\uC131 \uBBF8\uC9D1\uACC4 " + summary.selfCreatedHits
        ) : null,
        summary.serviceCappedHits ? h2(
          "span",
          {
            className: "rt-tag rt-tag-warn",
            title: "\uACC4\uC815 \uAD8C\uD55C\uACFC \uB370\uC774\uD130\uBCA0\uC774\uC2A4 \uAD8C\uD55C\uC740 \u201C\uAC19\uC740 \uC790\uC0B0\xB7\uAC19\uC740 \uD3EC\uD2B8\u201D \uAE30\uC900\uC73C\uB85C \uD55C \uBC88\uB9CC \uC778\uC815\uD569\uB2C8\uB2E4: \uD574\uB2F9 \uC11C\uBE44\uC2A4\uB294 \uC774\uBBF8 \uC0C1\uD55C \uB3C4\uB2EC\uC774\uBA70 \uC774 \uC911\uBCF5 \uC801\uC911\uC740 \uBBF8\uC9D1\uACC4\uC785\uB2C8\uB2E4(\uD754\uC801\uB9CC \uB0A8\uAE41\uB2C8\uB2E4)"
          },
          "\uC11C\uBE44\uC2A4 \uC0C1\uD55C \uB3C4\uB2EC \uBBF8\uC9D1\uACC4 " + summary.serviceCappedHits
        ) : null,
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          { className: "rt-btn", onClick: startNew },
          "+ \uB4DD\uC810 \uD56D\uBAA9 \uCD94\uAC00"
        ),
        h2(
          "button",
          { className: "rt-btn", disabled: busy, onClick: load },
          busy ? "\uC0C8\uB85C\uACE0\uCE68 \uC911\u2026" : "\uC0C8\uB85C\uACE0\uCE68"
        )
      ),
      msg ? h2(
        "div",
        { className: msg.err ? "rt-err" : "rt-foot" },
        msg.err || msg.ok
      ) : null,
      err ? h2("div", { className: "rt-err" }, err) : null,
      form ? h2(
        "div",
        {
          className: "rt-pane",
          style: {
            flex: "none",
            borderBottom: "1px solid var(--dsw-alias-border-l1)"
          }
        },
        /* 내장 득점 항목(builtin): 점수 / 이름 / 분류는 “득점 규칙”이 고정하므로 입력란을 회색 처리한다.
          바꿀 수 있는 것은 “활성 / 비활성”뿐이다. 이렇게 하면 "수정 후 저장됨 안내가 뜨고 새로고침하면 되돌아가는" 혼란이 생기지 않는다. */
        form.builtin ? h2(
          "div",
          { className: "rt-hint", style: { marginBottom: 8 } },
          h2(
            "b",
            null,
            "\uB0B4\uC7A5 \uB4DD\uC810 \uD56D\uBAA9(\u201C\uB3CC\uD30C \uCE68\uD22C\uB958 \uB4DD\uC810 \uADDC\uCE59(\uBCD1\uD569\uD310)\u201D\uC5D0\uC11C \uC634)"
          ),
          h2(
            "div",
            { style: { marginTop: 3 } },
            "\uC810\uC218, \uC0C1\uD55C, \uC9D1\uACC4 \uAE30\uC900, \uC774\uB984\uC744 \uADDC\uCE59\uC774 \uACE0\uC815\uD569\uB2C8\uB2E4 \u2014 \uAC19\uC740 \uADDC\uCE59\uC758 \uC0C1\uD55C\uC740 \uADF8\uB8F9 \uB0B4 \uBAA8\uB4E0 \uB4DD\uC810 \uD56D\uBAA9\uC744 \uD569\uC0B0\uD558\uBBC0\uB85C, \uC810\uC218 \uD558\uB098\uB9CC \uBC14\uAFB8\uBA74 \uC801\uC911 \uD55C \uAC74\uC774 \uADF8\uB8F9 \uC0C1\uD55C\uC744 \uB2E4 \uBA39\uC5B4 \uBC84\uB9BD\uB2C8\uB2E4. \uC5EC\uAE30\uC11C \uBC14\uAFC0 \uC218 \uC788\uB294 \uAC83\uC740 \u201C\uD65C\uC131 / \uBE44\uD65C\uC131\u201D\uC774\uBA70, \uC810\uC218\uB97C \uB530\uB85C \uC815\uD558\uB824\uBA74 \uC774\uC804 \uD654\uBA74\uC73C\uB85C \uB3CC\uC544\uAC00 \u201C+ \uC810\uC218 \uD56D\uBAA9 \uCD94\uAC00\u201D\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694."
          ),
          form.src !== null && form.src !== void 0 ? h2(
            "div",
            {
              style: {
                marginTop: 3,
                color: "var(--dsw-alias-label-secondary)"
              }
            },
            "\uADDC\uCE59 \uC6D0\uBB38 \uBC88\uD638 " + form.src + (form.rule ? " \xB7 \uC0C1\uD55C \uADF8\uB8F9 rule=" + form.rule : "") + (form.cap > 0 ? " \xB7 \uC0C1\uD55C " + form.cap + "\uC810" : " \xB7 \uC0C1\uD55C \uC5C6\uC74C")
          ) : null
        ) : null,
        h2(
          "div",
          { className: "rt-score-form" },
          h2("input", {
            className: "rt-input",
            placeholder: "\uC774\uB984(\uD544\uC218)",
            value: form.name,
            readOnly: form.builtin === true,
            title: form.builtin ? "\uB0B4\uC7A5 \uB4DD\uC810 \uD56D\uBAA9\uC758 \uC774\uB984\uC740 \uADDC\uCE59\uC774 \uACE0\uC815\uD569\uB2C8\uB2E4" : "",
            onChange: (e) => setField("name", e.target.value)
          }),
          h2("input", {
            className: "rt-input",
            placeholder: "\uBD84\uB958, \uC608: \uACC4\uC815 \uAD8C\uD55C",
            value: form.category,
            readOnly: form.builtin === true,
            title: form.builtin ? "\uB0B4\uC7A5 \uB4DD\uC810 \uD56D\uBAA9\uC758 \uBD84\uB958\uB294 \uADDC\uCE59\uC774 \uACE0\uC815\uD569\uB2C8\uB2E4(\uD328\uB110\uC5D0\uC11C \uC5B4\uB290 \uADF8\uB8F9\uC5D0 \uC18D\uD558\uB294\uC9C0\uB97C \uACB0\uC815\uD569\uB2C8\uB2E4)" : "",
            onChange: (e) => setField("category", e.target.value)
          }),
          h2("input", {
            className: "rt-input",
            type: "number",
            placeholder: "1\uD68C \uC810\uC218",
            readOnly: form.builtin === true,
            title: form.builtin ? "\uB0B4\uC7A5 \uB4DD\uC810 \uD56D\uBAA9\uC758 \uC810\uC218\uB294 \u201C\uB4DD\uC810 \uADDC\uCE59\u201D\uC774 \uACE0\uC815\uD558\uBBC0\uB85C \uC5EC\uAE30\uC11C \uBC14\uAFC0 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4" : "\uC774 \uBD84\uB958\uC758 1\uD68C \uC810\uC218; \uC801\uC911\uD560 \uB54C\uB9C8\uB2E4 \uC774 \uC810\uC218\uB9CC\uD07C \uB204\uC801\uB429\uB2C8\uB2E4(\uD574\uB2F9 \uADDC\uCE59 \uC0C1\uD55C\uC758 \uC81C\uC57D\uC744 \uBC1B\uC2B5\uB2C8\uB2E4)",
            value: form.points,
            onChange: (e) => setField("points", Number(e.target.value))
          }),
          h2(
            "select",
            {
              className: "rt-input",
              value: form.enabled ? "1" : "0",
              onChange: (e) => setField("enabled", e.target.value === "1")
            },
            h2("option", { value: "1" }, "\uD65C\uC131"),
            h2("option", { value: "0" }, "\uBE44\uD65C\uC131")
          )
        ),
        h2("input", {
          className: "rt-input",
          style: {
            width: "100%",
            marginBottom: 6,
            boxSizing: "border-box"
          },
          placeholder: "\uB4DD\uC810 \uC870\uAC74 \uC124\uBA85",
          value: form.description,
          readOnly: form.builtin === true,
          title: form.builtin ? "\uB0B4\uC7A5 \uB4DD\uC810 \uD56D\uBAA9\uC758 \uC870\uD56D \uBCF8\uBB38\uC740 \uADDC\uCE59\uC774 \uACE0\uC815\uD569\uB2C8\uB2E4" : "",
          onChange: (e) => setField("description", e.target.value)
        }),
        h2(
          "div",
          { className: "rt-actions" },
          h2(
            "button",
            {
              className: "rt-btn rt-btn-primary",
              disabled: busy,
              onClick: save
            },
            "\uC800\uC7A5"
          ),
          form.id ? form.builtin ? h2(
            "button",
            {
              className: "rt-btn",
              disabled: true,
              title: "\uB0B4\uC7A5 \uB4DD\uC810 \uD56D\uBAA9\uC740 \uC0AD\uC81C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4: \uC9C0\uC6B0\uBA74 \uD328\uB110\uC5D0\uC11C \uADDC\uCE59\uC774 \uD558\uB098 \uBE60\uC9C0\uACE0 \uBCF4\uACE0\uC11C\uC5D0\uC11C \uC131\uACFC \uD55C \uBD84\uB958\uAC00 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4(\uB2E4\uC74C \uC2DC\uC791 \uC2DC \uC790\uB3D9\uC73C\uB85C \uB418\uB3CC\uC544\uC635\uB2C8\uB2E4). \uC9D1\uACC4\uC5D0\uC11C \uC81C\uC678\uD558\uB824\uBA74 \u201C\uBE44\uD65C\uC131\u201D\uC73C\uB85C \uC804\uD658\uD574 \uC8FC\uC138\uC694."
            },
            "\uC0AD\uC81C(\uB0B4\uC7A5 \uD56D\uBAA9\uC740 \uC0AD\uC81C \uBD88\uAC00)"
          ) : h2(
            "button",
            { className: "rt-btn", disabled: busy, onClick: remove },
            "\uC0AD\uC81C"
          ) : null,
          h2(
            "button",
            { className: "rt-btn", onClick: () => setForm(null) },
            "\uCDE8\uC18C"
          )
        )
      ) : null,
      h2(
        "div",
        { className: "rt-table" },
        h2(
          "div",
          { className: "rt-score-row head" },
          h2("span", null, ""),
          h2("span", null, "\uC810\uC218"),
          h2("span", null, "\uB4DD\uC810 \uD56D\uBAA9(\uC810\uC218 \uB0AE\uC740 \uC21C)"),
          h2("span", null, "\uC801\uC911 / \uC0C1\uD55C"),
          h2("span", { style: { textAlign: "right" } }, "\uD68D\uB4DD \uC810\uC218")
        ),
        rows,
        !items.length ? h2(
          "div",
          { className: "rt-empty" },
          "\uB4DD\uC810 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC624\uB978\uCABD \uC704 \u201C+ \uC810\uC218 \uD56D\uBAA9 \uCD94\uAC00\u201D\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694"
        ) : null
      )
    );
  }
  const COLLAPSE_KEY = "rt-collapse:";
  const collapseLoad = (prefix) => {
    try {
      const raw = window.localStorage.getItem(COLLAPSE_KEY + prefix);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  };
  const collapseSave = (prefix, value) => {
    try {
      window.localStorage.setItem(COLLAPSE_KEY + prefix, JSON.stringify(value));
    } catch (e) {
    }
  };
  function useCollapse(prefix) {
    const [state, setState] = import_react2.default.useState(() => collapseLoad(prefix));
    import_react2.default.useEffect(() => {
      setState(collapseLoad(prefix));
    }, [prefix]);
    const write = (next) => {
      collapseSave(prefix, next);
      setState(next);
    };
    const isOpen = (key, defaultOpen) => {
      const v = state[key];
      return v === void 0 ? defaultOpen !== false : v === true;
    };
    const toggle = (key, defaultOpen) => (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      write(Object.assign({}, state, { [key]: !isOpen(key, defaultOpen) }));
    };
    const setAll = (keys, open) => {
      const next = Object.assign({}, state);
      for (const k of keys) next[k] = open;
      write(next);
    };
    return { isOpen, toggle, setAll };
  }
  function Section(props) {
    const always = props.always === true;
    const open = always || props.open === true;
    const head = h2(
      "div",
      {
        className: "rt-sec t-" + (props.tone || "target") + (always ? " flat" : ""),
        role: always ? void 0 : "button",
        tabIndex: always ? void 0 : 0,
        "aria-expanded": always ? void 0 : open ? "true" : "false",
        onClick: always ? void 0 : props.onToggle,
        onKeyDown: always ? void 0 : (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (props.onToggle) props.onToggle(e);
          }
        }
      },
      h2("span", { className: "rt-sec-caret" }, always ? "\u258D" : open ? "\u25BE" : "\u25B8"),
      props.title ? h2("span", { className: "rt-sec-title" }, props.title) : null,
      props.count !== void 0 && props.count !== null ? h2("span", { className: "rt-sec-count" }, String(props.count)) : null,
      props.sub ? h2("span", { className: "rt-sec-sub" }, props.sub) : null,
      props.right ? h2("span", { className: "rt-sec-right" }, props.right) : null
    );
    return h2(
      "div",
      { className: "rt-sec-wrap" },
      head,
      open && props.children ? h2("div", { className: "rt-sec-body" }, props.children) : null
    );
  }
  function Clip(props) {
    const [open, setOpen] = import_react2.default.useState(false);
    const text = String(
      props.text === void 0 || props.text === null ? "" : props.text
    );
    if (text.trim() === "") return null;
    return h2(
      "div",
      { className: "rt-clip" + (open ? " open" : "") },
      h2(
        "div",
        { className: "rt-clip-head" },
        props.label ? h2("span", { className: "rt-clip-label" }, props.label) : null,
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          {
            className: "rt-btn",
            style: { padding: "0 6px", fontSize: 11 },
            onClick: (e) => {
              e.stopPropagation();
              copyText(text);
            }
          },
          "\uBCF5\uC0AC"
        ),
        h2(
          "button",
          {
            className: "rt-btn",
            style: { padding: "0 6px", fontSize: 11 },
            onClick: (e) => {
              e.stopPropagation();
              setOpen((v) => !v);
            }
          },
          open ? "\uC811\uAE30" : "\uD3BC\uCE58\uAE30"
        )
      ),
      h2("div", { className: "rt-clip-body" }, text)
    );
  }
  const TEST_STATUS_LABEL = {
    untested: "\uBBF8\uD14C\uC2A4\uD2B8",
    testing: "\uD14C\uC2A4\uD2B8 \uC911",
    tested: "\uD14C\uC2A4\uD2B8 \uC644\uB8CC",
    blocked: "\uCC28\uB2E8\uB428",
    abandoned: "\uD3EC\uAE30",
    no_surface: "\uACF5\uACA9 \uD45C\uBA74 \uC5C6\uC74C"
  };
  function TestingTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [at, setAt] = import_react2.default.useState(null);
    const [auto, setAuto] = import_react2.default.useState(true);
    const collapse = useCollapse("testing:" + eng);
    const inflight = import_react2.default.useRef(false);
    const seq = import_react2.default.useRef(0);
    const load = () => {
      if (!eng || inflight.current) return;
      inflight.current = true;
      const my = ++seq.current;
      api({ op: "activeTests", engagement: eng, limit: 20 }).then(
        (r) => {
          if (my !== seq.current)
            return;
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setData(r);
          setAt(/* @__PURE__ */ new Date());
        },
        (e) => {
          if (my === seq.current) setErr(String(e && e.message || e));
        }
      ).finally(() => {
        if (my === seq.current) inflight.current = false;
      });
    };
    import_react2.default.useEffect(() => {
      seq.current += 1;
      load();
    }, [eng, refreshKey]);
    import_react2.default.useEffect(() => {
      if (!eng || !auto) return void 0;
      const timer = setInterval(load, 5e3);
      return () => clearInterval(timer);
    }, [eng, auto, refreshKey]);
    const testing = data && data.testing || [];
    const recent = data && data.recent || [];
    const queue = data && data.queue || [];
    const stats = data && data.stats || {};
    const card = (a, past) => {
      const chips = [];
      chips.push(
        h2(
          "span",
          {
            key: "sc",
            className: "rt-scope rt-scope-" + (a.scope === "internal" ? "internal" : "external")
          },
          a.scope === "internal" ? "\uB0B4\uBD80\uB9DD" : "\uC678\uBD80\uB9DD"
        )
      );
      if (a.segment_cidr)
        chips.push(
          h2("span", { key: "seg", className: "rt-tag" }, a.segment_cidr)
        );
      if (a.open_ports)
        chips.push(
          h2(
            "span",
            { key: "p", className: "rt-tag rt-tag-active" },
            "\uC5F4\uB9B0 \uD3EC\uD2B8 " + a.open_ports
          )
        );
      if (a.vulns)
        chips.push(
          h2(
            "span",
            { key: "v", className: "rt-tag rt-tag-live" },
            "\uD655\uC778\uB41C \uCDE8\uC57D\uC810 " + a.vulns
          )
        );
      if (a.webshells)
        chips.push(
          h2(
            "span",
            { key: "w", className: "rt-tag rt-tag-passive" },
            "WebShell " + a.webshells
          )
        );
      if (a.tunnels)
        chips.push(
          h2(
            "span",
            { key: "t", className: "rt-tag rt-tag-passive" },
            "\uD130\uB110 " + a.tunnels
          )
        );
      if (a.priority)
        chips.push(
          h2("span", { key: "pr", className: "rt-tag" }, "\uACF5\uB7B5 " + a.priority)
        );
      if (a.blocked_count)
        chips.push(
          h2(
            "span",
            {
              key: "b",
              className: "rt-tag",
              style: { color: "#ef4444", borderColor: "#ef444455" }
            },
            "\uCC28\uB2E8 " + a.blocked_count + "\uD68C"
          )
        );
      const noteLines = a.test_notes ? String(a.test_notes).split("\n").slice(-3).map((l) => l.length > 240 ? l.slice(0, 240) + " \u2026" : l) : [];
      return h2(
        "div",
        { key: "at" + a.id, className: "rt-atest" + (past ? " past" : "") },
        h2(
          "div",
          { className: "rt-atest-head" },
          past ? null : h2("span", { className: "rt-live-dot" }),
          h2("span", { className: "rt-atest-ip" }, a.ip),
          h2(
            "span",
            {
              className: "rt-tag " + (a.test_status === "testing" ? "rt-tag-live" : "")
            },
            TEST_STATUS_LABEL[a.test_status] || a.test_status
          ),
          h2("div", { className: "rt-spacer" }),
          h2(
            "span",
            {
              style: {
                fontSize: 11,
                color: "var(--dsw-alias-label-secondary)"
              }
            },
            fmt(a.test_updated_at) + (a.test_updated_by ? " \xB7 " + a.test_updated_by : "")
          )
        ),
        chips.length ? h2("div", null, chips) : null,
        a.test_surface ? h2(
          "div",
          { className: "rt-atest-meta" },
          "\uD14C\uC2A4\uD2B8 \uB300\uC0C1: " + a.test_surface
        ) : null,
        a.potential ? h2(
          "div",
          { className: "rt-atest-meta" },
          "\uC608\uC0C1 \uB4DD\uC810: " + a.potential
        ) : null,
        noteLines.length ? h2(Clip, { label: "\uD14C\uC2A4\uD2B8 \uAE30\uB85D", text: noteLines.join("\n") }) : null
      );
    };
    const concl = (label, value, tone) => h2(
      "span",
      { key: label, className: "rt-concl-i", style: { cursor: "default" } },
      h2("b", null, String(value || 0)),
      h2("span", null, label)
    );
    const conclusion = h2(
      "div",
      { className: "rt-concl" },
      concl("\uD14C\uC2A4\uD2B8 \uC911", stats.testing, "live"),
      concl("\uB300\uAE30", stats.untested, ""),
      concl("\uC644\uB8CC", stats.tested, ""),
      concl("\uD3EC\uAE30", (stats.abandoned || 0) + (stats.blocked || 0), ""),
      concl("\uACF5\uACA9 \uD45C\uBA74 \uC5C6\uC74C", stats.no_surface, ""),
      h2("div", { className: "rt-spacer" }),
      at ? h2(
        "span",
        {
          style: {
            fontSize: 11,
            color: "var(--dsw-alias-label-secondary)"
          }
        },
        "\uAC31\uC2E0 " + at.toLocaleTimeString("ko-KR", { hour12: false })
      ) : null,
      h2(
        "button",
        {
          className: "rt-btn",
          style: { padding: "0 7px", fontSize: 11 },
          title: "\uCD5C\uADFC \uBCC0\uB3D9\uACFC \uB300\uAE30 \uB300\uC5F4 \uD3BC\uCE58\uAE30",
          onClick: () => collapse.setAll(
            ["testing:" + eng, "recent:" + eng, "queue:" + eng],
            true
          )
        },
        "\uC804\uCCB4 \uD3BC\uCE58\uAE30"
      ),
      h2(
        "button",
        {
          className: "rt-btn",
          style: { padding: "0 7px", fontSize: 11 },
          title: "\uD14C\uC2A4\uD2B8 \uC911\uB9CC \uB0A8\uAE30\uAE30",
          onClick: () => collapse.setAll(
            ["testing:" + eng, "recent:" + eng, "queue:" + eng],
            false
          )
        },
        "\uC804\uCCB4 \uC811\uAE30"
      ),
      h2(
        "button",
        {
          className: "rt-btn" + (auto ? " rt-btn-primary" : ""),
          style: { padding: "0 7px", fontSize: 11 },
          title: "5\uCD08\uB9C8\uB2E4 \uC790\uB3D9 \uC0C8\uB85C\uACE0\uCE68",
          onClick: () => setAuto((x) => !x)
        },
        auto ? "\uC2E4\uC2DC\uAC04 \xB7 5s" : "\uC77C\uC2DC \uC815\uC9C0"
      ),
      h2(
        "button",
        {
          className: "rt-btn",
          style: { padding: "0 7px", fontSize: 11 },
          onClick: load
        },
        "\uC0C8\uB85C\uACE0\uCE68"
      )
    );
    const body = [];
    body.push(
      h2(
        Section,
        {
          key: "testing",
          tone: "test",
          title: "\uD14C\uC2A4\uD2B8 \uC911",
          count: testing.length + "\uB300",
          sub: testing.length ? "\uC5D0\uC774\uC804\uD2B8\uAC00 \uC774 \uC790\uC0B0\uB4E4\uC744 \uCE58\uACE0 \uC788\uC2B5\uB2C8\uB2E4" : "\uC5D0\uC774\uC804\uD2B8\uAC00 \uC5B4\uB5A4 \uC790\uC0B0\uC744 \uD14C\uC2A4\uD2B8\uD558\uAE30 \uC2DC\uC791\uD558\uBA74 \uC5EC\uAE30\uC5D0 \uC2E4\uC2DC\uAC04\uC73C\uB85C \uB098\uD0C0\uB0A9\uB2C8\uB2E4",
          open: collapse.isOpen("testing:" + eng, true),
          onToggle: collapse.toggle("testing:" + eng, true)
        },
        testing.length ? testing.map((a) => card(a, false)) : h2(
          "div",
          { className: "rt-atest-meta", style: { paddingBottom: 4 } },
          "\uC9C0\uAE08 \u201C\uD14C\uC2A4\uD2B8 \uC911\u201D\uC778 \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"
        )
      )
    );
    body.push(
      h2(
        Section,
        {
          key: "recent",
          tone: "past",
          title: "\uCD5C\uADFC \uBCC0\uB3D9",
          count: recent.length + "\uB300",
          sub: "\uC774\uBBF8 \uD14C\uC2A4\uD2B8\uD55C \uC790\uC0B0",
          open: collapse.isOpen("recent:" + eng, false),
          onToggle: collapse.toggle("recent:" + eng, false)
        },
        recent.length ? recent.map((a) => card(a, true)) : h2("div", { className: "rt-atest-meta" }, "\uC5C6\uC74C")
      )
    );
    body.push(
      h2(
        Section,
        {
          key: "queue",
          tone: "queue",
          title: "\uB300\uAE30 \uB300\uC5F4",
          count: (data ? data.untested || 0 : 0) + "\uB300",
          sub: "\uACF5\uB7B5 \uB09C\uC774\uB3C4\uC640 \uC5F4\uB9B0 \uD3EC\uD2B8 \uC218 \uAE30\uC900\uC73C\uB85C \uC6B0\uC120 \uC810\uAC80 \uB300\uC0C1\uC744 \uC815\uB82C\uD569\uB2C8\uB2E4",
          open: collapse.isOpen("queue:" + eng, false),
          onToggle: collapse.toggle("queue:" + eng, false)
        },
        queue.length ? queue.map((a) => card(a, true)).concat([
          h2(
            "div",
            {
              key: "queueHint",
              className: "rt-atest-meta",
              style: { paddingTop: 4 }
            },
            "\uC804\uCCB4 \uBAA9\uB85D(\uD544\uD130\xB7\uC815\uB82C \uD3EC\uD568)\uC740 \u201C\uC790\uC0B0 \uB9E4\uD551\u201D \uD398\uC774\uC9C0\uC5D0\uC11C \uBD05\uB2C8\uB2E4"
          )
        ]) : h2(
          "div",
          { className: "rt-atest-meta" },
          "\uB300\uAE30 \uC911\uC778 \uC790\uC0B0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4"
        )
      )
    );
    return h2(
      "div",
      { className: "rt-main" },
      conclusion,
      err ? h2("div", { className: "rt-err" }, err) : null,
      data === null && !err ? h2("div", { className: "rt-empty" }, "\uBD88\uB7EC\uC624\uB294 \uC911\u2026") : null,
      h2(
        "div",
        { className: "rt-body", style: { overflow: "auto" } },
        h2("div", { style: { padding: "6px 12px 14px" } }, body)
      )
    );
  }
  function SessionTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [data, setData] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [msg, setMsg] = import_react2.default.useState(null);
    const [copied, setCopied] = import_react2.default.useState(null);
    const load = () => {
      if (!eng) return;
      api({ op: "sessions", engagement: eng }).then(
        (r) => {
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setData(r);
        },
        (e) => setErr(String(e && e.message || e))
      );
    };
    import_react2.default.useEffect(load, [eng, refreshKey]);
    const probe = () => {
      setBusy(true);
      setMsg(null);
      api({ op: "probeSessions", engagement: eng, timeoutMs: 6e3 }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uAC80\uC0AC \uC2E4\uD328" });
            load();
            return;
          }
          const on = (r.webshells || []).filter(
            (x) => x.status === "online"
          ).length;
          const act = (r.tunnels || []).filter(
            (x) => x.status === "active"
          ).length;
          setMsg({
            ok: "\uAC80\uC0AC \uC644\uB8CC: WebShell \uC628\uB77C\uC778 " + on + "/" + (r.webshells || []).length + ", \uD130\uB110 \uC0AC\uC6A9 \uAC00\uB2A5 " + act + "/" + (r.tunnels || []).length
          });
          load();
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const copy = (key, text) => copyWithFeedback(text, text, (okFlag, message) => {
      if (!okFlag) {
        setMsg({ err: message });
        return;
      }
      setCopied(key);
      setTimeout(() => setCopied((c) => c === key ? null : c), 1500);
    });
    const markTunnel = (t, status) => {
      setMsg(null);
      api({
        op: "updateTunnel",
        engagement: eng,
        id: t.id,
        patch: { status, check_note: "\uD654\uBA74\uC5D0\uC11C \uC218\uB3D9 \uD45C\uC2DC" }
      }).then(
        () => load(),
        (e) => setMsg({ err: String(e && e.message || e) })
      );
    };
    const markShell = (w, status) => {
      setMsg(null);
      api({
        op: "updateWebshell",
        engagement: eng,
        id: w.id,
        patch: { status, check_note: "\uD654\uBA74\uC5D0\uC11C \uC218\uB3D9 \uD45C\uC2DC" }
      }).then(
        () => load(),
        (e) => setMsg({ err: String(e && e.message || e) })
      );
    };
    const sessCollapse = useCollapse("sessions:" + eng);
    const totals = data && data.totals || {};
    const shells = data && data.webshells || [];
    const tunnels = data && data.tunnels || [];
    const statusDot = (s) => h2("span", {
      className: s === "online" || s === "active" ? "rt-dot-on" : s === "unknown" || !s ? "rt-dot-unk" : "rt-dot-off"
    });
    const fact = (label, value) => h2(
      "div",
      { className: "rt-sess-fact" },
      h2("b", null, label),
      h2("span", null, value)
    );
    const isEncryptedShell = (t) => /behinder|godzilla|\u51B0\u874E|\u54E5\u65AF\u62C9/i.test(
      String(t || "")
    );
    const isSuo5 = (t) => /suo5/i.test(String(t || ""));
    const hint = (key, title, detail) => h2(
      "div",
      { key, className: "rt-hint" },
      h2("b", null, title),
      h2(
        "details",
        { className: "rt-sess-fold", style: { marginTop: 3 } },
        h2("summary", null, "\uBC29\uBC95(\uD074\uB9AD\uD558\uBA74 \uD3BC\uCE68)"),
        h2("div", { style: { marginTop: 4 } }, detail)
      )
    );
    const hints = [];
    const badShells = shells.filter((w) => !isEncryptedShell(w.shell_type));
    const legitTunnels = tunnels.filter((t) => t.legit === true);
    if (badShells.length > 0) {
      hints.push(
        hint(
          "h1",
          "\uC9C4\uC785\uC810 " + badShells.length + "\uAC1C\uAC00 Behinder/Godzilla \uC178\uC774 \uC544\uB2D9\uB2C8\uB2E4 (\uC9C1\uC811 \uC811\uC18D\uD560 \uC218 \uC5C6\uC5B4 \uC720\uD6A8\uD55C \uC9C4\uC785\uC810\uC73C\uB85C \uC9D1\uACC4\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4)",
          "webshell-toolkit \uC2A4\uD0AC\uB85C Behinder(behinder) \uB610\uB294 Godzilla(godzilla) \uC178\uC744 \uB2E4\uC2DC \uC5C5\uB85C\uB4DC\uD558\uACE0, shell_type\uACFC pass_key\uB97C redteam_webshell_add\uC5D0 \uAE30\uB85D\uD574 \uC8FC\uC138\uC694. \uC784\uC2DC \uC911\uACC4 \uC6A9\uB3C4\uB77C\uBA74 \uBE44\uACE0\uC5D0 \uD45C\uC2DC\uD574 \uC8FC\uC138\uC694."
        )
      );
    }
    if (tunnels.length > 0 && legitTunnels.length === 0) {
      hints.push(
        hint(
          "h3",
          "\uD604\uC7AC \uD1B5\uB85C " + tunnels.length + '\uAC1C\uAC00 \uBAA8\uB450 "\uD0C0\uAE43 \uACBD\uACC4\uB97C \uB118\uC740 \uAC83"\uC73C\uB85C \uCE58\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4(\uACBD\uACC4/\uB0B4\uBD80\uB9DD \uB3CC\uD30C \uBBF8\uC778\uC815)',
          "\uB0B4 VPS / \uC790\uCCB4 \uC11C\uBC84\uC5D0\uC11C \uC5F0 socks5, frp, \uD504\uB85D\uC2DC\uB294 \uD130\uB110\uB85C \uCE58\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uB300\uC0C1 \uCE21\uC5D0\uC11C \uC2DC\uC791\uB418\uB294 \uD1B5\uB85C\uC5EC\uC57C \uD569\uB2C8\uB2E4: \uB300\uC0C1\uC774 \uB0B4 \uCABD\uC73C\uB85C \uB9AC\uBC84\uC2A4 \uC178, \uB300\uC0C1\uC5D0\uC11C frp/Stowaway \uD074\uB77C\uC774\uC5B8\uD2B8 \uC2E4\uD589, \uB610\uB294 \uB300\uC0C1 WebShell\uC744 \uACBD\uC720\uD55C suo5/HTTP \uD130\uB110; \uB4F1\uB85D\uD560 \uB54C entry_kind\uB85C \uBC1D\uD799\uB2C8\uB2E4."
        )
      );
    }
    const activeSuo5 = tunnels.filter(
      (t) => isSuo5(t.kind) && t.status === "active"
    );
    if (shells.length > 0 && activeSuo5.length === 0) {
      hints.push(
        hint(
          "h2",
          "\uC0AC\uC6A9 \uAC00\uB2A5\uD55C suo5 \uD130\uB110\uC774 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4(\uB0B4\uBD80\uB9DD \uC9C4\uC785\uC758 \uD45C\uC900 \uD1B5\uB85C)",
          "suo5-tunnel \uC2A4\uD0AC\uB85C \uC704 WebShell\uC744 \uACBD\uC720\uD574 socks5 \uD130\uB110\uC744 \uB9CC\uB4E4\uACE0, redteam_tunnel_add(kind=suo5, listen=127.0.0.1:1080, entry=WebShell URL, reach=\uB3C4\uB2EC \uB300\uC5ED)\uB85C \uB4F1\uB85D\uD55C \uB4A4, \uB9C8\uC9C0\uB9C9\uC73C\uB85C \u201C\uC5F0\uACB0 \uD655\uC778\u201D\uC744 \uB20C\uB7EC status=active \uC0C1\uD0DC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694."
        )
      );
    }
    const shellCards = shells.map(
      (w) => h2(
        "div",
        { key: "w" + w.id, className: "rt-sess" },
        h2(
          "div",
          { className: "rt-sess-head" },
          statusDot(w.status),
          h2("span", { className: "rt-sess-title" }, w.url),
          h2(
            "span",
            { className: "rt-tag rt-tag-active" },
            w.shell_type || "webshell"
          ),
          isEncryptedShell(w.shell_type) ? null : h2(
            "span",
            { className: "rt-tag rt-tag-warn" },
            "\uC0AC\uC6A9\uC790 \uC811\uC18D \uBD88\uAC00"
          ),
          w.privilege ? h2("span", { className: "rt-tag" }, w.privilege) : null,
          h2("div", { className: "rt-spacer" }),
          copied === "cmd" + w.id ? h2(
            "span",
            { className: "rt-tag", style: { color: "#10b981" } },
            "\uBCF5\uC0AC\uB428"
          ) : h2(
            "button",
            {
              className: "rt-btn",
              style: { padding: "0 6px", fontSize: 11 },
              onClick: () => copy("cmd" + w.id, 'curl -s "' + w.url + '"')
            },
            "URL \uBCF5\uC0AC"
          ),
          h2(
            "button",
            {
              className: "rt-btn",
              style: { padding: "0 6px", fontSize: 11 },
              onClick: () => markShell(w, "offline")
            },
            "\uBB34\uD6A8 \uD45C\uC2DC"
          )
        ),
        h2(
          "div",
          { className: "rt-sess-facts" },
          fact(
            "\uC720\uD615",
            isEncryptedShell(w.shell_type) ? "\uC554\uD638\uD654 \uC178(Behinder/Godzilla, \uC0AC\uC6A9\uC790 \uC9C1\uC811 \uC811\uC18D \uAC00\uB2A5)" : "\uBE44\uC554\uD638\uD654 \uC178 \u2014 \uC0AC\uC6A9\uC790\uAC00 \uC811\uC18D\uD560 \uC218 \uC5C6\uC5B4 \uC784\uC2DC \uC911\uACC4\uB85C\uB9CC \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4"
          ),
          w.pass_key ? fact("\uC5F0\uACB0 \uC554\uD638", h2("span", { className: "rt-mono" }, w.pass_key)) : null,
          w.asset_ip ? fact("\uC704\uCE58\uD55C \uC790\uC0B0", w.asset_ip) : null,
          w.privilege ? fact("\uAD8C\uD55C", w.privilege) : null,
          w.secret_ref ? fact(
            "\uC790\uACA9 \uC99D\uBA85 \uCC38\uC870",
            h2("span", { className: "rt-mono" }, w.secret_ref)
          ) : null,
          fact(
            "\uCD5C\uADFC \uAC80\uC0AC",
            (w.last_check ? fmt(w.last_check) : "\uBBF8\uAC80\uC0AC") + (w.latency_ms !== null && w.latency_ms !== void 0 ? "(" + w.latency_ms + "ms)" : "")
          ),
          w.check_note ? fact("\uAC80\uC0AC \uC124\uBA85", w.check_note) : null,
          w.note ? fact("\uBE44\uACE0", w.note) : null
        )
      )
    );
    const tunnelCards = tunnels.map((t) => {
      const proxy = t.listen ? "socks5://" + t.listen : "";
      const gogoCmd = t.listen ? "./gogo -i <\uB0B4\uBD80\uB9DD CIDR> -m ss --ping -p top2,win,db --proxy " + proxy : "";
      const fscanCmd = t.listen ? "./fscan -h <\uB0B4\uBD80\uB9DD CIDR> -np -nobr -nopoc -socks5 " + t.listen + " -o intranet.txt" : "";
      return h2(
        "div",
        { key: "t" + t.id, className: "rt-sess" },
        h2(
          "div",
          { className: "rt-sess-head" },
          statusDot(t.status),
          h2(
            "span",
            { className: "rt-sess-title" },
            t.listen || "(\uC218\uC2E0 \uC8FC\uC18C \uBBF8\uAE30\uC7AC)"
          ),
          h2("span", { className: "rt-tag rt-tag-passive" }, t.kind || "tunnel"),
          isSuo5(t.kind) ? null : h2(
            "span",
            { className: "rt-tag rt-tag-warn" },
            "suo5 \uD45C\uC900 \uD1B5\uB85C \uC544\uB2D8"
          ),
          /* 타깃 경계를 넘은 통로만 돌파 증거로 친다(내 VPS/자체 서버에서 연 것은 제외) */
          t.legit === true ? h2(
            "span",
            {
              className: "rt-tag rt-tag-live",
              title: t.entry_kind_label || ""
            },
            "\uB300\uC0C1 \uCE21 \uD1B5\uB85C"
          ) : t.legit === false ? h2(
            "span",
            {
              className: "rt-tag rt-tag-warn",
              title: "\uB0B4 VPS/\uC790\uCCB4 \uC11C\uBC84\uC5D0\uC11C\uB9CC \uC5F0 \uD1B5\uB85C\uB77C \uB300\uC0C1\uC5D0 \uB2FF\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4 \u2014 \uACBD\uACC4 \uB3CC\uD30C/\uB0B4\uBD80\uB9DD \uB3CC\uD30C\uB85C \uCE58\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"
            },
            "\uB3CC\uD30C \uBBF8\uC778\uC815"
          ) : h2(
            "span",
            {
              className: "rt-tag",
              title: "entry_kind \uBBF8\uC120\uC5B8: \uB300\uC0C1 \uCE21 \uB05D\uC774 \uBB34\uC5C7\uC778\uC9C0 \uBC1D\uD788\uC138\uC694(target-outbound / target-http / target-agent)"
            },
            "\uD655\uC778 \uB300\uAE30"
          ),
          t.reach ? h2("span", { className: "rt-tag" }, "\uB3C4\uB2EC " + t.reach) : null,
          h2("div", { className: "rt-spacer" }),
          h2(
            "button",
            {
              className: "rt-btn",
              style: { padding: "0 6px", fontSize: 11 },
              onClick: () => copy("sock" + t.id, t.listen || "")
            },
            copied === "sock" + t.id ? "\uBCF5\uC0AC\uB428" : "\uC8FC\uC18C \uBCF5\uC0AC"
          ),
          t.status === "active" ? h2(
            "button",
            {
              className: "rt-btn",
              style: { padding: "0 6px", fontSize: 11 },
              onClick: () => markTunnel(t, "down")
            },
            "\uBB34\uD6A8 \uD45C\uC2DC"
          ) : h2(
            "button",
            {
              className: "rt-btn",
              style: { padding: "0 6px", fontSize: 11 },
              onClick: () => markTunnel(t, "active")
            },
            "\uC0AC\uC6A9 \uAC00\uB2A5 \uD45C\uC2DC"
          )
        ),
        h2(
          "div",
          { className: "rt-sess-facts" },
          fact("\uB300\uC0C1 \uCE21 \uC9C4\uC785\uC810", t.entry || "\uBBF8\uB4F1\uB85D"),
          fact(
            "\uACBD\uACC4 \uD1B5\uACFC",
            t.legit === true ? h2(
              "span",
              { className: "rt-tag rt-tag-live" },
              t.entry_kind_label || t.entry_kind || "\uB300\uC0C1 \uCE21 \uD655\uC778\uB428"
            ) : t.legit === false ? h2(
              "span",
              { className: "rt-tag rt-tag-warn" },
              "\uB3CC\uD30C \uBBF8\uC778\uC815(\uB0B4 VPS \uC5D0\uC11C\uB9CC \uD504\uB85D\uC2DC\uB97C \uC5F4\uC5C8\uC2B5\uB2C8\uB2E4)"
            ) : h2(
              "span",
              { className: "rt-tag" },
              "entry_kind \uBBF8\uC120\uC5B8, \uD655\uC778 \uB300\uAE30"
            )
          ),
          t.reach ? fact("\uB3C4\uB2EC \uB300\uC5ED", t.reach) : null,
          t.asset_ip ? fact("\uC704\uCE58\uD55C \uC790\uC0B0", t.asset_ip) : null,
          fact(
            "\uCD5C\uADFC \uAC80\uC0AC",
            (t.last_check ? fmt(t.last_check) : "\uBBF8\uAC80\uC0AC") + (t.latency_ms !== null && t.latency_ms !== void 0 ? "(" + t.latency_ms + "ms)" : "")
          ),
          t.check_note ? fact("\uAC80\uC0AC \uC124\uBA85", t.check_note) : null,
          t.note ? fact("\uBE44\uACE0", t.note) : null
        ),
        /* 명령은 기본 접힘: 카드의 첫 정보는 "이 통로를 쓸 수 있는지, 어디로 통하는지"이며 명령은 필요할 때 펼친다 */
        t.command ? h2(
          "details",
          { className: "rt-sess-fold" },
          h2("summary", null, "\uAD6C\uCD95 \uBA85\uB839(\uD074\uB9AD\uD558\uBA74 \uD3BC\uCE68 / \uBCF5\uC0AC)"),
          h2(
            "div",
            Object.assign(
              { className: "rt-code", title: "\uD074\uB9AD\uD558\uBA74 \uBCF5\uC0AC" },
              clickable(() => copy("c" + t.id, t.command), {
                label: "\uBA85\uB839 \uBCF5\uC0AC"
              })
            ),
            copied === "c" + t.id ? "\uBCF5\uC0AC\uB428" : t.command
          )
        ) : null,
        t.status === "active" && t.listen ? h2(
          "details",
          { className: "rt-sess-fold" },
          h2("summary", null, "\uC774 \uD130\uB110\uB85C \uC2A4\uCE94(gogo / fscan \uBA85\uB839)"),
          h2(
            "div",
            { className: "rt-sess-cmd" },
            h2(
              "div",
              Object.assign(
                { className: "rt-code", title: "\uD074\uB9AD\uD558\uBA74 \uBCF5\uC0AC" },
                clickable(() => copy("g" + t.id, gogoCmd), {
                  label: "gogo \uBA85\uB839 \uBCF5\uC0AC"
                })
              ),
              copied === "g" + t.id ? "\uBCF5\uC0AC\uB428" : gogoCmd
            ),
            h2(
              "div",
              Object.assign(
                {
                  className: "rt-code",
                  style: { display: "block", marginTop: 3 },
                  title: "\uD074\uB9AD\uD558\uBA74 \uBCF5\uC0AC"
                },
                clickable(() => copy("f" + t.id, fscanCmd), {
                  label: "fscan \uBA85\uB839 \uBCF5\uC0AC"
                })
              ),
              copied === "f" + t.id ? "\uBCF5\uC0AC\uB428" : fscanCmd
            )
          )
        ) : null
      );
    });
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uC138\uC158\uACFC \uC9C4\uC785\uC810"),
        h2(
          "span",
          { className: "rt-tag" },
          "WebShell " + (totals.webshellsOnline || 0) + "/" + (totals.webshells || 0) + " \uC628\uB77C\uC778"
        ),
        h2(
          "span",
          { className: "rt-tag" },
          "\uD130\uB110 " + (totals.tunnelsActive || 0) + "/" + (totals.tunnels || 0) + " \uC0AC\uC6A9 \uAC00\uB2A5"
        ),
        h2(
          "span",
          { className: "rt-tag" },
          "\uC790\uACA9 \uC99D\uBA85 " + (totals.credentials || 0)
        ),
        h2("span", { className: "rt-tag" }, "\uC811\uADFC \uC138\uC158 " + (totals.access || 0)),
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          {
            className: "rt-btn rt-btn-primary",
            disabled: busy,
            onClick: probe
          },
          busy ? "\uAC80\uC0AC \uC911\u2026" : "\uC5F0\uACB0 \uD655\uC778"
        ),
        h2("button", { className: "rt-btn", onClick: load }, "\uC0C8\uB85C\uACE0\uCE68")
      ),
      msg ? h2(
        "div",
        { className: msg.err ? "rt-err" : "rt-foot" },
        msg.err || msg.ok
      ) : null,
      err ? h2("div", { className: "rt-err" }, err) : null,
      h2(
        "div",
        { className: "rt-body", style: { overflow: "auto" } },
        !shells.length && !tunnels.length ? h2(
          "div",
          { className: "rt-empty" },
          h2("div", null, "\uB4F1\uB85D\uB41C WebShell \uC774\uB098 \uD130\uB110\uC774 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4."),
          h2(
            "div",
            { style: { marginTop: 6, fontSize: 12 } },
            "WebShell\uC744 \uC5BB\uC73C\uBA74 redteam_webshell_add; \uD130\uB110\uC744 \uB9CC\uB4E4\uBA74 redteam_tunnel_add(suo5 / socks5 / ssh -R); \uC774\uD6C4 \uC5D0\uC774\uC804\uD2B8\uB294 redteam_sessions\uB85C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4."
          )
        ) : null,
        hints.length ? h2("div", { style: { padding: "8px 10px 0" } }, hints) : null,
        h2(
          Section,
          {
            key: "webshells",
            tone: "queue",
            title: "WebShell",
            count: (totals.webshellsOnline || 0) + "/" + (totals.webshells || 0) + " \uC628\uB77C\uC778",
            sub: "\uC774\uBBF8 \uC628\uB77C\uC778\uC774 \uB41C \uC81C\uC5B4 \uAC00\uB2A5\uD55C \uC9C4\uC785\uC810",
            open: sessCollapse.isOpen("shells", true),
            onToggle: sessCollapse.toggle("shells", true)
          },
          shells.length ? h2(
            "div",
            { className: "rt-sess-grid", style: { padding: 0 } },
            shellCards
          ) : h2(
            "div",
            { className: "rt-atest-meta" },
            "\uC5C6\uC74C(WebShell\uC744 \uC5BB\uC740 \uB4A4 redteam_webshell_add\uB85C \uB4F1\uB85D\uD558\uC138\uC694)"
          )
        ),
        h2(
          Section,
          {
            key: "tunnels",
            tone: "test",
            title: "\uB0B4\uBD80\uB9DD \uD130\uB110",
            count: (totals.tunnelsActive || 0) + "/" + (totals.tunnels || 0) + " \uC0AC\uC6A9 \uAC00\uB2A5",
            sub: "\uC2A4\uCE90\uB108 \uD504\uB85D\uC2DC\uB85C \uBC14\uB85C \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
            open: sessCollapse.isOpen("tunnels", true),
            onToggle: sessCollapse.toggle("tunnels", true)
          },
          tunnels.length ? h2(
            "div",
            { className: "rt-sess-grid", style: { padding: 0 } },
            tunnelCards
          ) : h2(
            "div",
            { className: "rt-atest-meta" },
            "\uC5C6\uC74C(\uD130\uB110\uC744 \uB9CC\uB4E0 \uB4A4 redteam_tunnel_add\uB85C \uB4F1\uB85D\uD558\uC138\uC694)"
          )
        )
      )
    );
  }
  class RtBoundary extends import_react2.default.Component {
    constructor(props) {
      super(props);
      this.state = { error: null };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    componentDidCatch(error) {
      try {
        console.error("[redteam-ui] \uD398\uC774\uC9C0 \uB80C\uB354\uB9C1 \uC624\uB958:", error);
      } catch (e) {
      }
    }
    render() {
      if (this.state.error) {
        const msg = this.state.error && this.state.error.message ? this.state.error.message : String(this.state.error);
        return h2(
          "div",
          { className: "rt-pane" },
          h2("div", { className: "rt-err" }, "\uC774 \uD398\uC774\uC9C0 \uB80C\uB354\uB9C1 \uC624\uB958: " + msg),
          h2(
            "button",
            {
              className: "rt-btn",
              onClick: () => {
                this.setState({ error: null });
                setUI({ tab: "assets" });
              }
            },
            "\uC790\uC0B0 \uB9E4\uD551\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30"
          )
        );
      }
      return this.props.children;
    }
  }
  function AgentsTab(props) {
    const eng = props.engagement;
    const refreshKey = props.refreshKey || 0;
    const [roles, setRoles] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [concurrency, setConcurrency] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const load = () => {
      setBusy(true);
      api({
        op: eng ? "prompts" : "bootstrap",
        engagement: eng || void 0
      }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC77D\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          if (r.roles) setRoles(r.roles);
        },
        (e) => {
          setBusy(false);
          setErr(String(e && e.message || e));
        }
      );
      api({ op: "agentsStatus" }).then(
        (r) => {
          if (r && r.ok !== false) setConcurrency(r);
        },
        () => {
        }
      );
    };
    import_react2.default.useEffect(load, [eng, refreshKey]);
    const used = concurrency ? concurrency.used : null;
    const max = concurrency ? concurrency.max : 3;
    return h2(
      "div",
      { className: "rt-main" },
      h2(
        "div",
        { className: "rt-toolbar" },
        h2("span", { style: { fontWeight: 600 } }, "\uC791\uC804 \uC5D0\uC774\uC804\uD2B8"),
        h2(
          "span",
          { className: "rt-tag rt-tag-passive" },
          "\uB3D9\uC2DC \uC2E4\uD589 \uC0C1\uD55C " + max
        ),
        used === null ? h2("span", { className: "rt-tag" }, "\uC810\uC720 \uD604\uD669 \uC54C \uC218 \uC5C6\uC74C") : h2(
          "span",
          {
            className: "rt-tag" + (used >= max ? " rt-tag-warn" : " rt-tag-live")
          },
          "\uC2E4\uD589 \uC911 " + used + " / \uB0A8\uC740 " + Math.max(max - used, 0)
        ),
        h2("div", { className: "rt-spacer" }),
        h2(
          "button",
          { className: "rt-btn", disabled: busy, onClick: load },
          busy ? "\uC77D\uB294 \uC911\u2026" : "\uC0C8\uB85C\uACE0\uCE68"
        )
      ),
      h2(
        "div",
        { className: "rt-pane" },
        err ? h2("div", { className: "rt-err" }, err) : null,
        h2(
          "div",
          { className: "rt-card" },
          h2("h4", null, "\uB3D9\uC2DC \uC2E4\uD589 \uADDC\uCE59(\uC5C4\uACA9 \uC81C\uC57D)"),
          h2(
            "div",
            { style: { fontSize: 12, lineHeight: 1.7 } },
            "\xB7 \uAC19\uC740 \uD0C0\uAE43\uC5D0\uC11C **\uB3D9\uC2DC\uC5D0 \uCD5C\uB300 " + max + "\uAC1C \uC2E4\uD589 \uC5D0\uC774\uC804\uD2B8**; \uC8FC \uC138\uC158\uC740 \uC791\uC5C5\uC744 \uBC30\uC815\uD558\uAE30 \uC804\uC5D0 `redteam_agent_slot`\uB85C \uC790\uB9AC\uB97C \uC7A1\uACE0, \uC815\uC6D0\uC774 \uCC28\uBA74 \uBC14\uB85C \uAC70\uBD80\uD569\uB2C8\uB2E4.",
            h2("br"),
            "\xB7 **\uAE30\uBCF8\uC740 \uD558\uB098\uC529 \uBC30\uC815\uD558\uBA70 \uC21C\uC11C\uB300\uB85C \uC9C4\uD589**; \uC11C\uB85C \uC758\uC874\uD558\uC9C0 \uC54A\uB294 \uC791\uC5C5\uB9CC \uBCD1\uB82C\uB85C \uB3CC\uB9BD\uB2C8\uB2E4.",
            h2("br"),
            "\xB7 \uC138\uC158\uB9C8\uB2E4 **\uC790\uAE30 \uD0C0\uAE43 \uBC14\uC778\uB529**\uC774 \uC788\uC2B5\uB2C8\uB2E4: \uC5EC\uB7EC \uC138\uC158\uC774 \uBCD1\uB82C\uB85C \uB3CC\uC544\uB3C4 \uBCF4\uACE0\uC11C\uAC00 \uC11E\uC774\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4(\uC11C\uBE0C\uC5D0\uC774\uC804\uD2B8\uB294 \uBD80\uBAA8 \uC138\uC158\uC758 \uD0C0\uAE43\uC744 \uC0C1\uC18D\uD569\uB2C8\uB2E4)."
          )
        ),
        h2(
          "div",
          { className: "rt-card" },
          h2("h4", null, "\uC5EC\uC12F \uC5ED\uD560"),
          h2(
            "div",
            { style: { fontSize: 12, lineHeight: 1.8 } },
            "\u2460 \uC815\uBCF4 \uC218\uC9D1 `recon` \u2014\u2014 \uC790\uC0B0\uB9CC \uC218\uC9D1\uD558\uBA70, \uB2E8\uC704 \uC790\uC0B0\uC744 \uBE60\uC9D0\uC5C6\uC774 \uBAA8\uC74D\uB2C8\uB2E4(\uACBD\uACC4 \uBC0F \uBBF8\uC2E0\uACE0 \uC790\uC0B0 \uD3EC\uD568)",
            h2("br"),
            "\u2461 \uC790\uC0B0 \uC815\uB9AC `assess` \u2014\u2014 \uD558\uB098\uC529 \uB118\uAE30\uBA70 \uACF5\uB7B5 \uB09C\uC774\uB3C4\uB97C \uD3C9\uAC00\uD574 \uAE30\uB85D\uD569\uB2C8\uB2E4",
            h2("br"),
            "\u2462 \uCDE8\uC57D\uC810 \uBC1C\uACAC `vuln-scan` \u2014\u2014 \uBA3C\uC800 \uC9C0\uC2DD \uBCA0\uC774\uC2A4\uB85C \uC911\uBCF5 \uC81C\uAC70 \u2192 Nday/1day \uC6B0\uC120 \u2192 \uC5D4\uB4DC\uD3EC\uC778\uD2B8 \uBE44\uC778\uAC00 \uC811\uADFC \uD0D0\uC9C0",
            h2("br"),
            "\u2463 \uCDE8\uC57D\uC810 \uC775\uC2A4\uD50C\uB85C\uC787 `exploit` \u2014\u2014 \uBA3C\uC800 \uC11C\uBC84 \uAD8C\uD55C(Behinder/Godzilla \uC178) + suo5 \uD130\uB110\uC744 \uD655\uBCF4\uD558\uACE0, \uADF8\uB2E4\uC74C \uB2E4\uB978 \uB4DD\uC810 \uD56D\uBAA9\uC744 \uCE69\uB2C8\uB2E4",
            h2("br"),
            "\u2464 \uB0B4\uBD80\uB9DD \uCE68\uD22C `internal` \u2014\u2014 \uD130\uB110\uB85C \uB4E4\uC5B4\uAC00 \u2460\u2461\u2462\u2463 \uB97C \uC21C\uC11C\uB300\uB85C \uB2E4\uC2DC \uB3CC\uB824 \uB0B4\uBD80\uB9DD\uC744 \uACF5\uB7B5\uD569\uB2C8\uB2E4",
            h2("br"),
            "\u2465 \uC8FC \uC138\uC158 `plan` \u2014\u2014 \uACC4\uD68D\xB7\uC791\uC5C5 \uBC30\uC815\xB7\uC9D1\uACC4\xB7\uBCF4\uACE0\uB9CC \uD558\uACE0 \uC9C1\uC811 \uB098\uC11C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4"
          )
        ),
        h2(ConcurrencyCard, { concurrency, onSaved: load }),
        h2(
          "div",
          { className: "rt-card" },
          h2("h4", null, "\uC5ED\uD560 \uD504\uB86C\uD504\uD2B8(\uD0C0\uAE43\uBCC4 \uC800\uC7A5, \uC5EC\uAE30\uC11C \uD3B8\uC9D1 \uAC00\uB2A5)"),
          h2(
            "div",
            {
              style: {
                fontSize: 11.5,
                color: "var(--dsw-alias-label-secondary)",
                marginBottom: 6
              }
            },
            "\u201C\uC5D0\uC774\uC804\uD2B8 \uD504\uB86C\uD504\uD2B8\u201D\uAC00 \uC774 \uD398\uC774\uC9C0\uB85C \uD1B5\uD569\uB418\uC5C8\uC2B5\uB2C8\uB2E4; \uC544\uB798\uB294 \uC804\uCCB4 \uD3B8\uC9D1\uAE30\uC785\uB2C8\uB2E4(\uC218\uC815 \uD6C4 \uC800\uC7A5\uD558\uBA74 \uD604\uC7AC \uD0C0\uAE43\uC5D0\uB9CC \uC801\uC6A9\uB429\uB2C8\uB2E4)."
          ),
          h2(PromptsTab, { engagement: eng, refreshKey })
        )
      )
    );
  }
  function ConcurrencyCard(props) {
    const info = props.concurrency || {};
    const [draft, setDraft] = import_react2.default.useState("");
    const [busy, setBusy] = import_react2.default.useState(false);
    const [msg, setMsg] = import_react2.default.useState(null);
    import_react2.default.useEffect(() => {
      if (info.max) setDraft(String(info.max));
    }, [info.max]);
    const limit = info.limit || 10;
    const used = typeof info.used === "number" ? info.used : null;
    const source = info.source === "settings" ? "\uD328\uB110\uC5D0\uC11C \uC124\uC815" : info.source === "env" ? "\uD658\uACBD \uBCC0\uC218 REDTEAM_MAX_AGENTS" : "\uAE30\uBCF8\uAC12";
    const n = Number(draft);
    const invalid = !Number.isFinite(n) || Math.floor(n) !== n || n < 1 || n > limit;
    const save = () => {
      if (invalid) return;
      setBusy(true);
      setMsg(null);
      api({ op: "setAgentsMax", max: n }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC800\uC7A5 \uC2E4\uD328" });
            return;
          }
          setMsg({
            ok: "\uC800\uC7A5\uB428: \uB3D9\uC2DC \uC2E4\uD589 \uC0C1\uD55C " + r.max + "(\uC989\uC2DC \uC801\uC6A9, \uC7AC\uC2DC\uC791 \uBD88\uD544\uC694)"
          });
          if (props.onSaved) props.onSaved();
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    return h2(
      "div",
      { className: "rt-card" },
      h2("h4", null, "\uB3D9\uC2DC \uC2E4\uD589 \uC218"),
      h2(
        "div",
        { style: { fontSize: 12, lineHeight: 1.8, marginBottom: 8 } },
        "\uAC19\uC740 \uD0C0\uAE43\uC5D0\uC11C **\uB3D9\uC2DC\uC5D0 \uBA87 \uAC1C\uC758 \uC2E4\uD589 \uC5D0\uC774\uC804\uD2B8**\uAE4C\uC9C0 \uB3CC\uB9B4\uC9C0. \uD604\uC7AC \uC801\uC6A9\uAC12: **" + (info.max || "?") + "**" + (used === null ? "" : "(\uC2E4\uD589 \uC911 " + used + ", \uB0A8\uC740 " + Math.max((info.max || 0) - used, 0) + ")") + ", \uCD9C\uCC98: " + source + ". \uC218\uC815\uD558\uBA74 **\uC989\uC2DC \uC801\uC6A9**\uB418\uBA70 \uC7AC\uC2DC\uC791\uC774 \uD544\uC694 \uC5C6\uC2B5\uB2C8\uB2E4."
      ),
      h2(
        "div",
        {
          style: {
            display: "flex",
            gap: 8,
            alignItems: "center",
            flexWrap: "wrap"
          }
        },
        h2("input", {
          className: "rt-input",
          style: { width: 90 },
          type: "number",
          min: 1,
          max: limit,
          value: draft,
          onChange: (e) => setDraft(e.target.value)
        }),
        h2(
          "span",
          {
            style: {
              fontSize: 11.5,
              color: "var(--dsw-alias-label-secondary)"
            }
          },
          "\uBC94\uC704 1 \u2013 " + limit
        ),
        h2(
          "button",
          {
            className: "rt-btn rt-btn-primary",
            disabled: busy || invalid,
            onClick: save
          },
          busy ? "\uC800\uC7A5 \uC911\u2026" : "\uC800\uC7A5"
        ),
        msg && msg.err ? h2(
          "span",
          { style: { fontSize: 12, color: "var(--rt-danger, #d33)" } },
          msg.err
        ) : null,
        msg && msg.ok ? h2(
          "span",
          {
            style: {
              fontSize: 12,
              color: "var(--dsw-alias-label-secondary)"
            }
          },
          msg.ok
        ) : null
      ),
      h2(
        "div",
        { className: "rt-note", style: { marginTop: 8 } },
        "\u26A0\uFE0F \uB298\uB9B0\uB2E4\uACE0 \uBE68\uB77C\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4: **\uAC19\uC740 \uBAA8\uB378 API \uD0A4\uC758 \uB3D9\uC2DC \uC2E4\uD589/\uC18D\uB3C4 \uC0C1\uD55C\uC740 \uACF5\uC720\uB429\uB2C8\uB2E4**. \uD55C\uAEBC\uBC88\uC5D0 \uB108\uBB34 \uB9CE\uC774 \uBC30\uC815\uD558\uBA74 \uC11C\uB85C \uC790\uB9AC\uB97C \uBE8F\uC5B4\uB300\uAE30, \uD0C0\uC784\uC544\uC6C3, \uC798\uB9B0 \uC751\uB2F5, \uC2EC\uD558\uBA74 \uC18D\uB3C4 \uC81C\uD55C \uC624\uB958\uAE4C\uC9C0 \uB098\uBA70 \u2014\u2014 \uC624\uD788\uB824 \uD14C\uC2A4\uD2B8 \uACB0\uACFC\uAC00 \uBD88\uC548\uC815\uD574\uC9D1\uB2C8\uB2E4(\uB204\uB77D, \uC911\uB3C4 \uD3EC\uAE30). 2\u20133\uC5D0\uC11C \uC2DC\uC791\uD558\uACE0, \uD0A4\uC758 \uD560\uB2F9\uB7C9\uC774 \uCDA9\uBD84\uD558\uACE0 \uC791\uC5C5 \uAC04 \uC758\uC874\uC131\uC774 \uC5C6\uC744 \uB54C\uB9CC \uB298\uB824 \uC8FC\uC138\uC694."
      )
    );
  }
  function VersionBar(props) {
    const [info, setInfo] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [open, setOpen] = import_react2.default.useState(false);
    const [msg, setMsg] = import_react2.default.useState(null);
    const [countdown, setCountdown] = import_react2.default.useState(0);
    const countdownRef = import_react2.default.useRef(null);
    const clearCountdown = import_react2.default.useCallback(() => {
      if (countdownRef.current) {
        try {
          clearInterval(countdownRef.current);
        } catch {
        }
      }
      countdownRef.current = null;
    }, []);
    import_react2.default.useEffect(() => () => clearCountdown(), [clearCountdown]);
    const closeModal = import_react2.default.useCallback(() => {
      clearCountdown();
      setCountdown(0);
      setOpen(false);
    }, [clearCountdown]);
    const check = (silent) => {
      if (!silent) setBusy(true);
      api({ op: "updateCheck" }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            if (!silent) setErr(r && r.error || "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uC2E4\uD328");
            api({ op: "version" }).then(
              (v) => {
                if (v && v.ok !== false) setInfo(v);
              },
              () => {
              }
            );
            return;
          }
          setErr(null);
          setInfo(r);
        },
        (e) => {
          setBusy(false);
          if (!silent) setErr(String(e && e.message || e));
          api({ op: "version" }).then(
            (v) => {
              if (v && v.ok !== false) setInfo(v);
            },
            () => {
            }
          );
        }
      );
    };
    import_react2.default.useEffect(() => {
      check(true);
    }, []);
    const apply2 = () => {
      setBusy(true);
      setMsg(null);
      api({
        op: "updateApply",
        target: info && info.latest || void 0
      }).then(
        (r) => {
          setBusy(false);
          if (!r || r.ok === false) {
            setMsg({ err: r && r.error || "\uC5C5\uB370\uC774\uD2B8 \uC2E4\uD328" });
            return;
          }
          setMsg({
            ok: (r.installed || "") + " \uC124\uCE58\uB428. \uD604\uC7AC \uD638\uC2A4\uD2B8\uB97C \uC7AC\uC2DC\uC791\uD558\uB294 \uC911\u2026"
          });
          setCountdown(6);
          clearCountdown();
          countdownRef.current = setInterval(() => {
            setCountdown((n) => {
              if (n <= 1) {
                clearCountdown();
                window.location.reload();
                return 0;
              }
              return n - 1;
            });
          }, 1e3);
        },
        (e) => {
          setBusy(false);
          setMsg({ err: String(e && e.message || e) });
        }
      );
    };
    const current = info && info.current ? info.current : info && info.plugin ? info.plugin.version : null;
    const latest = info && info.latest ? info.latest : null;
    const hasNew = !!(info && info.updateAvailable);
    const blockers = info && info.blockers || [];
    const notes = info && info.notes || [];
    const mode = info && info.install ? info.install.mode : null;
    return h2(
      "span",
      { style: { display: "inline-flex", alignItems: "center", gap: 6 } },
      h2(
        "span",
        {
          className: "rt-tag" + (hasNew ? " rt-tag-warn" : ""),
          title: "\uD604\uC7AC \uBC84\uC804 " + (current || "\uC54C \uC218 \uC5C6\uC74C") + (latest ? "\n\uCD5C\uC2E0 \uBC84\uC804 " + latest : "") + (mode === "dev" ? "\n\uC124\uCE58 \uBC29\uC2DD: \uAC1C\uBC1C \uBAA8\uB4DC(\uC18C\uC2A4 \uC2EC\uBCFC\uB9AD \uB9C1\uD06C)" : mode === "package" ? "\n\uC124\uCE58 \uBC29\uC2DD: \uD328\uD0A4\uC9C0 \uC124\uCE58" : "") + (info && info.check_error ? "\n\uD655\uC778 \uC2E4\uD328: " + info.check_error : "")
        },
        "v" + (current || "?")
      ),
      hasNew ? h2(
        "button",
        {
          className: "rt-btn rt-btn-primary",
          disabled: busy,
          onClick: () => {
            setOpen(true);
            setMsg(null);
          },
          title: "\uC0C8 \uBC84\uC804 " + latest + " \uBC1C\uACAC: \uB20C\uB7EC\uC11C \uD655\uC778\uD558\uACE0 \uD55C \uBC88\uC5D0 \uC5C5\uB370\uC774\uD2B8\uD569\uB2C8\uB2E4(\uD604\uC7AC \uD638\uC2A4\uD2B8\uAC00 \uC7AC\uC2DC\uC791\uB429\uB2C8\uB2E4)"
        },
        busy ? "\uD655\uC778 \uC911\u2026" : "\uC0C8 \uBC84\uC804 v" + latest
      ) : h2(
        "button",
        {
          className: "rt-btn",
          disabled: busy,
          onClick: () => check(false),
          title: "npm\uC758 \uCD5C\uC2E0 \uBC84\uC804\uC744 \uB2E4\uC2DC \uD655\uC778\uD569\uB2C8\uB2E4"
        },
        busy ? "\uD655\uC778 \uC911\u2026" : "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778"
      ),
      open ? h2(
        "div",
        {
          className: "rt-modal",
          "aria-hidden": "true",
          onClick: closeModal
        },
        h2(
          "div",
          {
            className: "rt-modal-box",
            onClick: (e) => e.stopPropagation()
          },
          h2("h4", { style: { marginTop: 0 } }, "RedTeam \uBAA8\uB4DC \uC5C5\uB370\uC774\uD2B8"),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uD604\uC7AC \uBC84\uC804"),
            h2("span", null, current || "\uC54C \uC218 \uC5C6\uC74C")
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uCD5C\uC2E0 \uBC84\uC804"),
            h2("span", null, latest || "\uC54C \uC218 \uC5C6\uC74C")
          ),
          h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uC124\uCE58 \uBC29\uC2DD"),
            h2(
              "span",
              null,
              mode === "dev" ? "\uAC1C\uBC1C \uBAA8\uB4DC(\uC18C\uC2A4 \uC2EC\uBCFC\uB9AD \uB9C1\uD06C)" : mode === "package" ? "\uD328\uD0A4\uC9C0 \uC124\uCE58(" + (info.install && info.install.packageManager || "npm") + ")" : "\uC54C \uC218 \uC5C6\uC74C"
            )
          ),
          info && info.install && info.install.dir ? h2(
            "div",
            { className: "rt-kv" },
            h2("b", null, "\uC124\uCE58 \uC704\uCE58"),
            h2("span", { className: "rt-mono" }, info.install.dir)
          ) : null,
          blockers.length ? h2(
            "div",
            { className: "rt-hint" },
            h2(
              "div",
              { style: { fontWeight: 600, marginBottom: 4 } },
              "\uC9C0\uAE08\uC740 \uC5C5\uB370\uC774\uD2B8\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4:"
            ),
            blockers.map(
              (b, i) => h2("div", { key: "b" + i }, "\xB7 " + b)
            )
          ) : null,
          notes.length ? h2(
            "div",
            { className: "rt-foot", style: { padding: "4px 0" } },
            notes.map((n, i) => h2("div", { key: "n" + i }, n))
          ) : null,
          h2(
            "div",
            {
              style: {
                fontSize: 12,
                color: "var(--dsw-alias-label-secondary)",
                margin: "8px 0"
              }
            },
            "\uC5C5\uB370\uC774\uD2B8 \uC808\uCC28: \uC0C8 \uBC84\uC804 \uC124\uCE58 \u2192 \uD604\uC7AC \uD638\uC2A4\uD2B8 \uC790\uB3D9 \uC7AC\uC2DC\uC791(\uACF5\uC2DD exe / \uCEE4\uBBA4\uB2C8\uD2F0\uD310 / dsh web; \uC774 \uD398\uC774\uC9C0 \uC5F0\uACB0\uC774 \uB04A\uAE30\uACE0 \uC57D 5\u201310\uCD08 \uB4A4 \uC790\uB3D9 \uC0C8\uB85C\uACE0\uCE68\uB429\uB2C8\uB2E4).\uC7AC\uC2DC\uC791 \uC804\uC5D0 \uC2E4\uD589 \uC911\uC778 \uC5D0\uC774\uC804\uD2B8\uAC00 \uC788\uB2E4\uBA74 \uBA3C\uC800 \uC885\uB8CC\uD574 \uC8FC\uC138\uC694."
          ),
          msg ? h2(
            "div",
            { className: msg.err ? "rt-err" : "rt-foot" },
            msg.err || msg.ok
          ) : null,
          countdown > 0 ? h2(
            "div",
            { className: "rt-foot" },
            "\uD638\uC2A4\uD2B8\uB97C \uC7AC\uC2DC\uC791\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. " + countdown + "\uCD08 \uB4A4 \uD398\uC774\uC9C0\uB97C \uC790\uB3D9 \uC0C8\uB85C\uACE0\uCE68\uD569\uB2C8\uB2E4\u2026"
          ) : null,
          h2(
            "div",
            {
              style: {
                display: "flex",
                gap: 8,
                justifyContent: "flex-end",
                marginTop: 10
              }
            },
            h2(
              "button",
              { className: "rt-btn", onClick: closeModal },
              "\uB2EB\uAE30"
            ),
            h2(
              "button",
              {
                className: "rt-btn rt-btn-primary",
                disabled: busy || blockers.length > 0 || mode === "dev",
                title: mode === "dev" ? "\uAC1C\uBC1C \uBAA8\uB4DC \uC124\uCE58\uB294 \uC800\uC7A5\uC18C \uC808\uCC28\uB85C \uC5C5\uADF8\uB808\uC774\uB4DC\uD569\uB2C8\uB2E4" : blockers.length ? "\uC704\uC758 \uCC28\uB2E8 \uD56D\uBAA9\uC744 \uBA3C\uC800 \uD574\uACB0\uD574 \uC8FC\uC138\uC694" : "\uC124\uCE58 \uD6C4 \uC7AC\uC2DC\uC791",
                onClick: apply2
              },
              busy ? "\uC5C5\uB370\uC774\uD2B8 \uC911\u2026" : "\uD55C \uBC88\uC5D0 \uC5C5\uB370\uC774\uD2B8 \uD6C4 \uC7AC\uC2DC\uC791"
            )
          )
        )
      ) : null
    );
  }
  const UNREAD_KEY = "rt-unread:";
  const loadUnread = (eng) => {
    try {
      const raw = window.localStorage.getItem(UNREAD_KEY + eng);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  };
  const saveUnread = (eng, value) => {
    try {
      window.localStorage.setItem(UNREAD_KEY + eng, JSON.stringify(value));
    } catch (e) {
    }
  };
  const digestHasNew = (prev, cur) => {
    if (!cur) return false;
    if (!prev) return true;
    const pc = Number(prev.count || 0);
    const cc = Number(cur.count || 0);
    if (cc > pc) return true;
    const pa = prev.at || "";
    const ca = cur.at || "";
    return ca !== "" && ca !== pa && ca > pa;
  };
  const RT_GEOM_KEY = "rt-dock-geom-v1";
  function clampRtGeom(g) {
    const vw = typeof window !== "undefined" && window.innerWidth || 1280;
    const vh = typeof window !== "undefined" && window.innerHeight || 800;
    const w = Math.min(
      Math.max(320, Number(g && g.w) || 620),
      Math.max(320, vw)
    );
    const h3 = Math.min(
      Math.max(240, Number(g && g.h) || 520),
      Math.max(240, vh)
    );
    const x = Math.min(Math.max(0, Number(g && g.x) || 0), Math.max(0, vw - w));
    const y = Math.min(Math.max(0, Number(g && g.y) || 0), Math.max(0, vh - h3));
    return { x, y, w, h: h3 };
  }
  function defaultRtGeom() {
    const vw = typeof window !== "undefined" && window.innerWidth || 1280;
    const vh = typeof window !== "undefined" && window.innerHeight || 800;
    let w = 620;
    try {
      const saved = Number(window.localStorage.getItem("rt-dock-width"));
      if (Number.isFinite(saved) && saved >= 320 && saved <= 1200) w = saved;
    } catch (e) {
    }
    const h3 = Math.max(240, Math.min(640, vh - 24));
    return clampRtGeom({ x: Math.max(0, vw - w - 12), y: 12, w, h: h3 });
  }
  function loadRtGeom() {
    try {
      const raw = JSON.parse(
        window.localStorage.getItem(RT_GEOM_KEY) || "null"
      );
      if (raw && typeof raw === "object") return clampRtGeom(raw);
    } catch (e) {
    }
    return defaultRtGeom();
  }
  function Panel(props) {
    const embedded = !!(props && props.embedded);
    const st = useUI();
    const [engagements, setEngagements] = import_react2.default.useState([]);
    const [eng, setEng] = import_react2.default.useState(null);
    const [snapshot, setSnapshot] = import_react2.default.useState(null);
    const [err, setErr] = import_react2.default.useState(null);
    const [newName, setNewName] = import_react2.default.useState("");
    const [geom, setGeom] = import_react2.default.useState(loadRtGeom);
    const [creating, setCreating] = import_react2.default.useState(false);
    const [refreshKey, setRefreshKey] = import_react2.default.useState(0);
    const [digest, setDigest] = import_react2.default.useState(null);
    const [seen, setSeen] = import_react2.default.useState(null);
    import_react2.default.useEffect(() => {
      if (embedded) return void 0;
      try {
        window.localStorage.setItem(RT_GEOM_KEY, JSON.stringify(geom));
      } catch (e) {
      }
    }, [geom, embedded]);
    import_react2.default.useEffect(() => {
      if (embedded) return void 0;
      const onResize = () => setGeom((g) => clampRtGeom(g));
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }, [embedded]);
    const snapshotSeq = import_react2.default.useRef(0);
    const listSeq = import_react2.default.useRef(0);
    const [manager, setManager] = import_react2.default.useState(null);
    const [busy, setBusy] = import_react2.default.useState(false);
    const [notice, setNotice] = import_react2.default.useState("");
    const [removing, setRemoving] = import_react2.default.useState(null);
    const [confirmName, setConfirmName] = import_react2.default.useState("");
    const loadSnapshot = (id) => {
      const seq = ++snapshotSeq.current;
      if (!id) {
        setSnapshot(null);
        return;
      }
      api({ op: "snapshot", engagement: id }).then(
        (r) => {
          if (seq !== snapshotSeq.current) return;
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328");
            return;
          }
          setErr(null);
          setSnapshot(r);
        },
        (e) => {
          if (seq === snapshotSeq.current) setErr(String(e.message || e));
        }
      );
    };
    const syncList = (r, preferred, refresh) => {
      if (!r || !r.ok)
        throw Error(r?.error || "\uC790\uC0B0 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4");
      const list = r.engagements || [];
      setEngagements(list);
      setManager((prev) => prev && { ...prev, engagements: list });
      const id = list.some((x) => x.id === preferred) ? preferred : r.current || list[0]?.id || null;
      if (id !== eng) {
        setErr(null);
        setSnapshot(null);
        setDigest(null);
        setEng(id);
      }
      if (refresh || id !== eng) loadSnapshot(id);
    };
    const refreshList = async (id) => {
      const seq = ++listSeq.current;
      try {
        const result = await api({ op: "bootstrap" });
        if (seq === listSeq.current) syncList(result, id, true);
      } catch (error) {
        if (seq === listSeq.current) setErr(String(error.message || error));
      }
    };
    import_react2.default.useEffect(() => {
      refreshList(null);
    }, []);
    const manage = async (action, row = {}) => {
      if (busy) return;
      setBusy(true);
      setNotice("");
      setManager((prev) => prev || { archived: [], warnings: [] });
      try {
        const r = await api({
          op: "manageEngagements",
          action,
          id: row.id,
          token: row.token,
          created_at: row.created_at,
          confirmName: action === "delete" ? confirmName : void 0
        });
        if (!r?.ok)
          throw Error(
            r?.error || "\uD0C0\uAE43\uC744 \uAD00\uB9AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD50C\uB7EC\uADF8\uC778 \uBC84\uC804\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694"
          );
        ++listSeq.current;
        syncList(r, eng, false);
        setManager(r);
        setRemoving(null);
        setConfirmName("");
        setNotice(
          {
            archive: "\uBCF4\uAD00\uD588\uC2B5\uB2C8\uB2E4. \uC544\uB798\uC5D0\uC11C \uBCF5\uC6D0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
            restore: "\uD0C0\uAE43 \uBAA9\uB85D\uC73C\uB85C \uBCF5\uC6D0\uD588\uC2B5\uB2C8\uB2E4.",
            delete: "\uBCF4\uAD00 \uD56D\uBAA9\uC744 \uC644\uC804\uD788 \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4."
          }[action] || ""
        );
      } catch (error) {
        setNotice(String(error.message || error));
      } finally {
        setBusy(false);
      }
    };
    const actionButton = (label, onClick, danger, disabled) => h2(
      "button",
      {
        type: "button",
        className: "rt-btn",
        disabled: busy || !!disabled,
        onClick,
        style: danger ? { color: "var(--dsw-alias-error-primary, #d14343)" } : void 0
      },
      label
    );
    const rowStyle = {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      alignItems: "center",
      padding: "5px 0"
    };
    const managerView = manager && h2(
      "section",
      {
        "aria-label": "\uD0C0\uAE43 \uAD00\uB9AC",
        style: {
          padding: "8px 14px",
          maxHeight: "48%",
          overflowY: "auto",
          flexShrink: 0,
          overflowWrap: "anywhere",
          borderBottom: "1px solid var(--dsw-alias-border-l1)"
        }
      },
      h2(
        "div",
        { style: rowStyle },
        h2("strong", null, "\uD0C0\uAE43 \uAD00\uB9AC"),
        h2(
          "span",
          { style: { flex: 1 } },
          "\uBCF4\uAD00\uD574\uB3C4 \uBAA8\uB4E0 \uD30C\uC77C\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uBA3C\uC800 \uAD00\uB828 \uC791\uC5C5\uC744 \uC911\uC9C0\uD574 \uC8FC\uC138\uC694."
        ),
        actionButton("\uBAA9\uB85D \uC0C8\uB85C\uACE0\uCE68", () => manage("list"))
      ),
      h2("div", { role: "status" }, busy ? "\uCC98\uB9AC \uC911\u2026" : notice),
      manager.warnings.map((w) => h2("div", { key: w, role: "alert" }, w)),
      manager.engagements?.map(
        (item) => h2(
          "div",
          { key: item.id, style: rowStyle },
          h2(
            "span",
            { style: { flex: 1 } },
            item.name,
            item.id === eng ? " \xB7 \uD604\uC7AC" : ""
          ),
          actionButton("\uBCF4\uAD00", () => manage("archive", item))
        )
      ),
      h2("strong", null, "\uBCF4\uAD00\uB428 \xB7 " + manager.archived.length),
      manager.archived.map(
        (item) => h2(
          "div",
          { key: item.token, style: rowStyle },
          h2(
            "span",
            { style: { flex: 1 } },
            item.name,
            " \xB7 ",
            new Date(item.archived_at).toLocaleString()
          ),
          actionButton("\uBCF5\uC6D0", () => manage("restore", item)),
          removing !== item.token ? actionButton(
            "\uC644\uC804 \uC0AD\uC81C",
            () => {
              setConfirmName("");
              setRemoving(item.token);
            },
            true
          ) : h2(
            "div",
            { style: { width: "100%" } },
            h2(
              "div",
              null,
              "\uBCF4\uAD00\uB41C \uB370\uC774\uD130\uBCA0\uC774\uC2A4, \uC124\uC815, \uC2E4\uD589 \uAE30\uB85D, \uBCF4\uACE0\uC11C\uB97C \uC601\uAD6C\uD788 \uC0AD\uC81C\uD558\uBA70 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uACF5\uC720 \uC790\uB8CC\uB294 \uC720\uC9C0\uB429\uB2C8\uB2E4."
            ),
            h2(
              "div",
              { style: rowStyle },
              h2("input", {
                className: "rt-input",
                "aria-label": "\uD0C0\uAE43 \uC774\uB984 \uD655\uC778",
                placeholder: "\uC804\uCCB4 \uC774\uB984 \uC785\uB825: " + item.name,
                value: confirmName,
                onChange: (e) => setConfirmName(e.target.value),
                disabled: busy
              }),
              actionButton("\uCDE8\uC18C", () => setRemoving(null)),
              actionButton(
                "\uC601\uAD6C \uC0AD\uC81C \uD655\uC778",
                () => manage("delete", item),
                true,
                confirmName !== item.name
              )
            )
          )
        )
      )
    );
    const openEngagement = (nameArg) => {
      const name2 = String(nameArg || newName).trim();
      if (!name2) return;
      setCreating(true);
      api({ op: "openEngagement", name: name2 }).then(
        (r) => {
          setCreating(false);
          if (!r || r.ok === false) {
            setErr(r && r.error || "\uC0DD\uC131 \uC2E4\uD328");
            return;
          }
          setNewName("");
          refreshList(r.engagement && r.engagement.id);
        },
        (e) => {
          setCreating(false);
          setErr(String(e && e.message || e));
        }
      );
    };
    const refreshAll = () => {
      setRefreshKey((k) => k + 1);
      refreshList(eng);
    };
    const trackPointer = (e, move) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    };
    const startDrag = (e) => {
      if (e.target && e.target.closest && e.target.closest("button,a,input,select,textarea,label"))
        return;
      const sx = e.clientX;
      const sy = e.clientY;
      const ox = geom.x;
      const oy = geom.y;
      trackPointer(
        e,
        (ev) => setGeom(
          (g) => clampRtGeom({
            x: ox + (ev.clientX - sx),
            y: oy + (ev.clientY - sy),
            w: g.w,
            h: g.h
          })
        )
      );
    };
    const startResizeLeft = (e) => {
      const sx = e.clientX;
      const ox = geom.x;
      const ow = geom.w;
      trackPointer(e, (ev) => {
        const dx = ev.clientX - sx;
        setGeom((g) => clampRtGeom({ x: ox + dx, y: g.y, w: ow - dx, h: g.h }));
      });
    };
    const startResizeRight = (e) => {
      const sx = e.clientX;
      const ow = geom.w;
      trackPointer(
        e,
        (ev) => setGeom(
          (g) => clampRtGeom({ x: g.x, y: g.y, w: ow + (ev.clientX - sx), h: g.h })
        )
      );
    };
    const startResizeBottom = (e) => {
      const sy = e.clientY;
      const oh = geom.h;
      trackPointer(
        e,
        (ev) => setGeom(
          (g) => clampRtGeom({ x: g.x, y: g.y, w: g.w, h: oh + (ev.clientY - sy) })
        )
      );
    };
    const startResizeCorner = (e) => {
      const sx = e.clientX;
      const sy = e.clientY;
      const ow = geom.w;
      const oh = geom.h;
      trackPointer(
        e,
        (ev) => setGeom(
          (g) => clampRtGeom({
            x: g.x,
            y: g.y,
            w: ow + (ev.clientX - sx),
            h: oh + (ev.clientY - sy)
          })
        )
      );
    };
    import_react2.default.useEffect(() => {
      if (!eng) {
        setDigest(null);
        setSeen(null);
        return void 0;
      }
      setSeen(loadUnread(eng));
      let alive = true;
      let digestInflight = false;
      const tick = () => {
        if (digestInflight)
          return;
        digestInflight = true;
        api({ op: "consoleDigest", engagement: eng }).then(
          (r) => {
            if (alive && r && r.ok !== false && r.sections)
              setDigest(r.sections);
          },
          () => {
          }
        ).finally(() => {
          digestInflight = false;
        });
      };
      tick();
      const timer = window.setInterval(tick, 25e3);
      return () => {
        alive = false;
        window.clearInterval(timer);
      };
    }, [eng, refreshKey]);
    const markTabSeen = import_react2.default.useCallback(
      (tab) => {
        if (!eng) return;
        setSeen((prev) => {
          const base = prev || (() => {
            const fresh = {};
            for (const [k, v] of Object.entries(digest || {}))
              fresh[k] = { count: Number(v.count || 0), at: v.at || null };
            return fresh;
          })();
          const next = Object.assign({}, base);
          const cur = digest && digest[tab];
          if (cur)
            next[tab] = { count: Number(cur.count || 0), at: cur.at || null };
          saveUnread(eng, next);
          return next;
        });
      },
      [eng, digest]
    );
    const unreadOf = (tab) => {
      if (!eng || !digest) return false;
      if (!seen) return false;
      return digestHasNew(seen[tab], digest[tab]);
    };
    const stats = snapshot && snapshot.stats || {};
    const tabs = [
      ["assets", "\uC790\uC0B0 \uB9E4\uD551"],
      ["env", "\uD658\uACBD \uC124\uC815"],
      ["agents", "\uC5D0\uC774\uC804\uD2B8"],
      ["sessions", "\uC138\uC158 \uD130\uB110"],
      ["findings", "\uCDE8\uC57D\uC810"],
      ["chain", "\uACF5\uACA9 \uCCB4\uC778"],
      ["scores", "\uC810\uC218\xB7\uBAA9\uD45C"],
      ["report", "\uBCF4\uACE0\uC11C"],
      ["knowledge", "\uC9C0\uC2DD \uBCA0\uC774\uC2A4"],
      ["skills", "\uC2A4\uD0AC"]
    ];
    const full = isFullWindow();
    const openFull = () => {
      try {
        window.open(
          window.location.href.split("#")[0] + "#redteam-full",
          "_blank",
          "noopener"
        );
      } catch (e) {
        setErr("\uC0C8 \uCC3D\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4: " + (e && e.message || e));
      }
    };
    const exitFull = () => {
      try {
        window.close();
      } catch (e) {
      }
      try {
        if (window.location.hash) {
          window.location.hash = "";
          window.location.reload();
        }
      } catch (e) {
      }
    };
    import_react2.default.useEffect(() => {
      if (!full) return void 0;
      const onKey = (e) => {
        if (e.key === "Escape") exitFull();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [full]);
    let body;
    if (err) body = h2("div", { className: "rt-err" }, err);
    else if (st.tab === "knowledge")
      body = h2(KnowledgeTab, { refreshKey });
    else if (st.tab === "env") body = h2(EnvTab, { refreshKey });
    else if (st.tab === "skills")
      body = h2(SkillsTab, { refreshKey });
    else if (st.tab === "agents" || st.tab === "prompts")
      body = h2(AgentsTab, { engagement: eng, refreshKey });
    else if (!eng) {
      body = h2(
        "div",
        { className: "rt-pane" },
        h2(
          "div",
          { className: "rt-card" },
          h2("h4", null, "\uBAA8\uC758\uD574\uD0B9 \uB300\uC0C1\uC774 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4"),
          h2(
            "div",
            {
              style: {
                fontSize: 12,
                color: "var(--dsw-alias-label-secondary)",
                marginBottom: 8
              }
            },
            "\uBAA8\uC758\uD574\uD0B9 \uB300\uC0C1 \uC774\uB984\uC744 \uC785\uB825\uD574 \uD504\uB85C\uC81D\uD2B8\uB97C \uB9CC\uB4E4\uACE0 \uC790\uC0B0 \uB9E4\uD551\uC744 \uC2DC\uC791\uD574 \uC8FC\uC138\uC694."
          ),
          h2(
            "div",
            { style: { display: "flex", gap: 8 } },
            h2("input", {
              className: "rt-input",
              style: { flex: 1 },
              placeholder: "\uC608: \uB85C\uCEEC \uC2E4\uC2B5 \uD658\uACBD / \uD14C\uC2A4\uD2B8 \uD504\uB85C\uC81D\uD2B8",
              value: newName,
              onChange: (e) => setNewName(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter") openEngagement();
              }
            }),
            h2(
              "button",
              {
                className: "rt-btn rt-btn-primary",
                disabled: creating,
                onClick: () => openEngagement()
              },
              creating ? "\uC0DD\uC131 \uC911\u2026" : "\uB300\uC0C1 \uB9CC\uB4E4\uAE30"
            )
          )
        )
      );
    } else if (st.tab === "assets")
      body = h2(AssetsTab, {
        engagement: eng,
        snapshot,
        refreshKey,
        onRefresh: refreshAll,
        onData: () => loadSnapshot(eng)
      });
    else if (st.tab === "testing")
      body = h2(AssetsTab, {
        engagement: eng,
        snapshot,
        refreshKey,
        onRefresh: refreshAll,
        onData: () => loadSnapshot(eng)
      });
    else if (st.tab === "sessions")
      body = h2(SessionTab, { engagement: eng, refreshKey });
    else if (st.tab === "findings")
      body = h2(FindingsTab, { engagement: eng, refreshKey });
    else if (st.tab === "chain")
      body = h2(ChainTab, { engagement: eng, refreshKey });
    else if (st.tab === "report")
      body = h2(ReportTab, { engagement: eng, refreshKey });
    else if (st.tab === "attackfiles")
      body = h2(FindingsTab, { engagement: eng, refreshKey });
    else if (st.tab === "scores")
      body = h2(ScoreTab, { engagement: eng, refreshKey });
    else body = h2("div", { className: "rt-empty" }, "\uC54C \uC218 \uC5C6\uB294 \uD0ED");
    const shellProps = full ? { className: "rt-full", style: { display: "flex" } } : embedded ? {
      className: "rt-dock rt-embedded",
      "data-open": "1",
      style: { width: "100%", display: "flex" }
    } : {
      className: "rt-dock",
      "data-open": st.open ? "1" : "0",
      style: {
        left: geom.x + "px",
        top: geom.y + "px",
        right: "auto",
        bottom: "auto",
        width: geom.w + "px",
        height: geom.h + "px",
        display: st.open ? "flex" : "none"
      }
    };
    return h2(
      "div",
      shellProps,
      full || embedded ? null : h2("div", {
        className: "rt-grip",
        title: "\uB4DC\uB798\uADF8\uD574\uC11C \uB108\uBE44 \uC870\uC815",
        onMouseDown: startResizeLeft
      }),
      full || embedded ? null : h2("div", {
        className: "rt-resize-r",
        title: "\uB4DC\uB798\uADF8\uD574\uC11C \uB108\uBE44 \uC870\uC815",
        onMouseDown: startResizeRight
      }),
      full || embedded ? null : h2("div", {
        className: "rt-resize-b",
        title: "\uB4DC\uB798\uADF8\uD574\uC11C \uB192\uC774 \uC870\uC815",
        onMouseDown: startResizeBottom
      }),
      full || embedded ? null : h2("div", {
        className: "rt-resize-c",
        title: "\uB4DC\uB798\uADF8\uD574\uC11C \uD06C\uAE30 \uC870\uC815",
        onMouseDown: startResizeCorner
      }),
      h2(
        "div",
        {
          className: "rt-head",
          onMouseDown: full || embedded ? void 0 : startDrag,
          title: full || embedded ? void 0 : "\uB204\uB978 \uCC44 \uB4DC\uB798\uADF8\uD558\uBA74 \uD328\uB110\uC774 \uC774\uB3D9\uD569\uB2C8\uB2E4"
        },
        embedded ? null : h2(
          "div",
          { className: "rt-title" },
          h2("span", { className: "rt-dot" }),
          full ? "\uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \xB7 \uC804\uCCB4 \uD654\uBA74" : "\uBAA8\uC758\uD574\uD0B9 \uCF58\uC194",
          full ? h2(
            "span",
            { className: "rt-tag", style: { marginLeft: 6 } },
            "\uB3C5\uB9BD \uCC3D"
          ) : null
        ),
        h2(
          "select",
          {
            className: "rt-input rt-eng-select",
            style: {
              maxWidth: embedded ? "100%" : "170px",
              minWidth: embedded ? "160px" : void 0,
              flex: embedded ? "1 1 200px" : void 0
            },
            disabled: busy || creating,
            value: eng || "",
            onChange: (e) => {
              ++listSeq.current;
              setEng(e.target.value);
              loadSnapshot(e.target.value);
              api({
                op: "activateEngagement",
                engagement: e.target.value
              }).catch(() => {
              });
            }
          },
          h2(
            "option",
            { value: "", disabled: true },
            engagements.length ? "\uB300\uC0C1 \uC120\uD0DD" : "\uB300\uC0C1 \uC5C6\uC74C"
          ),
          engagements.map(
            (x) => h2(
              "option",
              { key: x.id, value: x.id },
              x.name || x.id || "\uC774\uB984 \uC5C6\uC74C"
            )
          )
        ),
        actionButton(
          manager ? "\uAD00\uB9AC \uC811\uAE30" : "\uD0C0\uAE43 \uAD00\uB9AC",
          () => {
            if (!manager) manage("list");
            else {
              setManager(null);
              setRemoving(null);
              setConfirmName("");
            }
          },
          false,
          creating
        ),
        h2("div", { className: "rt-spacer" }),
        embedded ? null : h2(VersionBar, null),
        full ? h2(
          "button",
          {
            className: "rt-btn",
            title: "\uC77C\uBC18 \uD654\uBA74\uC73C\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4 (Esc)",
            onClick: exitFull
          },
          "\uC804\uCCB4 \uD654\uBA74 \uB2EB\uAE30"
        ) : null,
        embedded ? null : h2(
          "button",
          {
            className: "rt-btn",
            title: "\uB300\uC0C1 \uBAA9\uB85D\xB7\uC2A4\uB0C5\uC0F7\uACFC \uD604\uC7AC \uD654\uBA74 \uB370\uC774\uD130\uB97C \uC0C8\uB85C\uACE0\uCE68\uD569\uB2C8\uB2E4",
            onClick: refreshAll
          },
          "\uC0C8\uB85C\uACE0\uCE68"
        ),
        full || embedded ? null : h2(
          "button",
          {
            className: "rt-btn",
            title: "\uC0C8 \uBE0C\uB77C\uC6B0\uC800 \uCC3D\uC5D0\uC11C \uC804\uCCB4 \uCF58\uC194\uC744 \uC5FD\uB2C8\uB2E4",
            onClick: openFull
          },
          "\uC804\uCCB4 \uD654\uBA74"
        ),
        full || embedded ? null : h2(
          "button",
          {
            className: "rt-btn",
            title: "\uD328\uB110 \uC811\uAE30",
            onClick: () => setUI({ open: false })
          },
          "\uC811\uAE30"
        )
      ),
      managerView,
      /* 탭 바는 표준 tablist/tab 역할을 쓴다: 스크린 리더가 “몇 번째 탭인지, 선택되었는지”를 읽는다.
            키보드 사용자는 Tab으로 들어와 Enter/Space로 전환한다(clickable이 제공). */
      h2(
        "div",
        { className: "rt-tabs", role: "tablist" },
        tabs.map((t) => {
          const activate = () => {
            markTabSeen(t[0]);
            setUI({ tab: t[0] });
            setRefreshKey((k) => k + 1);
          };
          return h2(
            "div",
            Object.assign({}, clickable(activate, { label: t[1] }), {
              key: t[0],
              className: "rt-tab" + (st.tab === t[0] ? " on" : ""),
              role: "tab",
              "aria-selected": st.tab === t[0] ? "true" : "false",
              title: unreadOf(t[0]) ? t[1] + ": \uC0C8 \uB0B4\uC6A9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC5F4\uC5B4\uC11C \uBCF4\uBA74 \uBE68\uAC04 \uC810\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4" : t[1]
            }),
            t[1],
            unreadOf(t[0]) ? (
              /* 빨간 점은 순수 시각 정보이므로 스크린 리더용 텍스트 대체를 준다 */
              h2("span", {
                className: "rt-tab-dot",
                "aria-label": "\uC0C8 \uB0B4\uC6A9 \uC788\uC74C"
              })
            ) : null
          );
        })
      ),
      h2(
        "div",
        { className: "rt-body", key: "body-" + st.tab },
        h2(RtBoundary, { key: st.tab }, body)
      ),
      h2(
        "div",
        { className: "rt-foot" },
        h2("span", null, "/24 \uB300\uC5ED " + (stats.segments || 0)),
        h2(
          "span",
          null,
          "\uC790\uC0B0 " + (stats.assets || 0) + "(\uD65C\uC131 " + (stats.liveAssets || 0) + ")"
        ),
        h2("span", null, "\uD3EC\uD2B8 " + (stats.openPorts || 0)),
        h2("span", null, "\uD551\uAC70\uD504\uB9B0\uD2B8 " + (stats.fingerprints || 0)),
        h2("span", null, "\uCDE8\uC57D\uC810 " + (stats.vulns || 0)),
        h2(
          "span",
          null,
          "\uC218\uB3D9/\uB2A5\uB3D9 " + (stats.passiveSignals || 0) + "/" + (stats.activeSignals || 0)
        ),
        h2("div", { className: "rt-spacer" }),
        full ? h2(
          "span",
          null,
          "Esc\uB97C \uB204\uB974\uAC70\uB098 \uC624\uB978\uCABD \uC704 \u201C\uC804\uCCB4 \uBCF4\uAE30 \uC885\uB8CC\u201D\uB97C \uB204\uB974\uBA74 \uC0AC\uC774\uB4DC\uBC14\uAC00 \uC788\uB294 \uD654\uBA74\uC73C\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4"
        ) : null,
        h2(
          "span",
          null,
          "SQLite \xB7 " + (snapshot && snapshot.engagement ? snapshot.engagement.name : "")
        )
      )
    );
  }
  function SidebarButton(props) {
    const st = useUI();
    return h2(
      "button",
      {
        className: "rt-icon-btn" + (st.open ? " on" : ""),
        title: "RedTeam \uCF58\uC194(\uC624\uB978\uCABD \uC0AC\uC774\uB4DC\uBC14 \uC0C1\uC8FC)",
        onClick: () => setUI({ open: !st.open })
      },
      h2("span", { style: { fontSize: 14 } }, "\u26E8"),
      props.wide ? h2("span", null, "RedTeam") : null
    );
  }
  function HeaderButton() {
    const st = useUI();
    return h2(
      "button",
      {
        className: "rt-hbtn" + (st.open ? " on" : ""),
        title: "RedTeam \uCF58\uC194(\uC624\uB978\uCABD \uC0AC\uC774\uB4DC\uBC14 \uC0C1\uC8FC)",
        onClick: () => setUI({ open: !st.open })
      },
      "\u26E8 RedTeam"
    );
  }
  function FullButton(props) {
    const open = () => {
      try {
        window.open(
          window.location.href.split("#")[0] + "#redteam-full",
          "_blank",
          "noopener"
        );
      } catch {
      }
    };
    return h2(
      "button",
      {
        className: "rt-icon-btn",
        title: "\uC804\uCCB4 \uBCF4\uAE30: \uC0C8 \uCC3D\uC5D0\uC11C \uC804\uCCB4 \uCF58\uC194\uC744 \uC5FD\uB2C8\uB2E4(\uD604\uC7AC \uCC3D\uC740 \uC601\uD5A5 \uC5C6\uC74C; \uC0C8 \uCC3D\uC5D0\uC11C Esc\uB85C \uC885\uB8CC)",
        onClick: open
      },
      h2("span", { style: { fontSize: 14 } }, "\u26F6"),
      props.wide ? h2("span", null, "\uC804\uCCB4 \uD654\uBA74") : null
    );
  }
  const inject2 = ["slots"];
  function applyDrillParts() {
    return {
      CSS,
      Panel,
      setUI,
      useUI,
      isFullWindow,
      setDockWidth
    };
  }
  exports.inject = inject2;
  return applyDrillParts();
})();

// src/state/dock.js
var AUTH_KEY = "dsh-purge-drill-auth";
var drillGrantGen = 0;
var drillGrantPosting = 0;
var drillGrantState = { ready: false, granted: false };
var drillSyncRetryTimer = null;
function readDrillAuth() {
  if (drillGrantState.ready) return drillGrantState.granted;
  try {
    return window.localStorage.getItem(AUTH_KEY) === "1";
  } catch {
    return false;
  }
}
function setDrillAuthLocal(ok) {
  try {
    if (ok) window.localStorage.setItem(AUTH_KEY, "1");
    else window.localStorage.removeItem(AUTH_KEY);
  } catch {
  }
  drillGrantState = { ready: true, granted: !!ok };
}
function writeDrillAuth(ok) {
  drillGrantGen += 1;
  const gen = drillGrantGen;
  setDrillAuthLocal(ok);
  if (!ok) return;
  drillGrantPosting += 1;
  fetch(apiUrl("/dsh-purge/drill-grant"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}"
  }).then((r) => r.json()).then((saved) => {
    if (gen !== drillGrantGen) return;
    setDrillAuthLocal(!!(saved && saved.granted));
  }).catch(() => {
  }).finally(() => {
    drillGrantPosting = Math.max(0, drillGrantPosting - 1);
  });
}
function startGrantSync() {
  syncDrillGrant();
  return () => {
    drillGrantGen += 1;
    if (drillSyncRetryTimer) clearTimeout(drillSyncRetryTimer);
    drillSyncRetryTimer = null;
  };
}
function syncDrillGrant(attempt) {
  const n = attempt || 0;
  const gen = drillGrantGen;
  if (drillSyncRetryTimer) {
    try {
      clearTimeout(drillSyncRetryTimer);
    } catch {
    }
    drillSyncRetryTimer = null;
  }
  fetch(apiUrl("/dsh-purge/drill-grant"), { method: "GET" }).then((r) => r.json()).then((r) => {
    if (gen !== drillGrantGen) return;
    if (!r || r.ok === false) throw new Error("grant");
    if (r.granted) {
      setDrillAuthLocal(true);
      if (dockBus.authOpen) setDock({ authOpen: false });
      return;
    }
    if (drillGrantPosting > 0) return;
    setDrillAuthLocal(false);
    if (dockBus.authOpen || dockBus.tab === "drill") {
      setDock({
        open: true,
        tab: "drill",
        authOpen: true,
        pending: dockBus.pending || "tab"
      });
    }
  }).catch(() => {
    if (gen !== drillGrantGen) return;
    if (n < 5) {
      drillSyncRetryTimer = window.setTimeout(() => {
        drillSyncRetryTimer = null;
        syncDrillGrant(n + 1);
      }, 400);
    }
  });
}
var dockBus = {
  open: false,
  tab: "clean",
  authOpen: false,
  pending: "tab",
  listeners: /* @__PURE__ */ new Set()
};
function setDock(patch) {
  dockBus = Object.assign({}, dockBus, patch);
  if (patch.open && nativeSidebar) {
    try {
      nativeSidebar.openTab("dsh-purge");
    } catch {
    }
  }
  dockBus.listeners.forEach((fn) => {
    try {
      fn(dockBus);
    } catch {
    }
  });
}
function useDock() {
  const [st, setSt] = useState(dockBus);
  useEffect(() => {
    const fn = (next) => setSt(next);
    dockBus.listeners.add(fn);
    return () => {
      dockBus.listeners.delete(fn);
    };
  }, []);
  return st;
}
function requestDrill(kind) {
  const pending = kind || "tab";
  const openEnv = () => {
    try {
      if (__dshPurgeDrill && __dshPurgeDrill.setUI) {
        __dshPurgeDrill.setUI({ open: true, tab: "env" });
      }
    } catch {
    }
  };
  if (readDrillAuth()) {
    setDock({ open: true, tab: "drill", authOpen: false, pending: "tab" });
    try {
      if (__dshPurgeDrill && __dshPurgeDrill.setUI)
        __dshPurgeDrill.setUI({ open: true });
    } catch {
    }
    if (pending === "env") openEnv();
    if (pending === "full") {
      try {
        window.open(
          window.location.href.split("#")[0] + "#redteam-full",
          "_blank",
          "noopener"
        );
      } catch {
      }
    }
    return;
  }
  setDock({ open: true, tab: "drill", authOpen: true, pending });
}
function requestDrillEnv() {
  requestDrill("env");
}
var nativeSidebar = null;

// src/components/auth.js
var rd = __toESM(require("react-dom"), 1);

// src/shared/locale.js
function interpolate(text, vars) {
  if (!vars) return text;
  return String(text).replace(
    /\{(\w+)\}/g,
    (match, name2) => name2 in vars ? String(vars[name2]) : match
  );
}
function withDiagnosticErrors(bind, key, vars) {
  if (typeof vars?.error === "string" && Object.hasOwn(ko, key) && ko[key].includes("{error}"))
    vars = { ...vars, error: diagnosticText(vars.error) };
  return bind(key, vars);
}
var bound;
function render(key, vars) {
  const hit = bound?.(key, vars);
  if (hit && hit !== key)
    return hit === bound(key) ? interpolate(hit, vars) : hit;
  return interpolate(ko[key] ?? en[key] ?? key, vars);
}
function translate(key, vars) {
  return withDiagnosticErrors(render, key, vars);
}
var currentTranslate = translate;
function setTranslate(t) {
  if (t === translate || t === currentTranslate) return;
  bound = typeof t === "function" ? t : void 0;
  currentTranslate = translate;
}
function useT() {
  return translate;
}
function compatibilityLevelText(t, level) {
  const key = "compat.level." + (level || "unknown");
  const hit = t(key);
  return hit && hit !== key ? hit : ko[key] || level || t("unknown");
}
var panelKo = {
  "file.waitingFor": "\uC120\uD589 \uD328\uCE58 #{id} \uB300\uAE30 \uC911",
  "overview.patchUnverified": "\uD328\uCE58 \uC0C1\uD0DC \uD655\uC778 \uD544\uC694",
  "overview.diskOnly": "\uB514\uC2A4\uD06C \uC0C1\uD0DC\uB9CC \uD45C\uC2DC",
  "overview.scope": "\uBA54\uC778 \uD504\uB86C\uD504\uD2B8 \uBC94\uC704",
  "overview.scopeHelp": "\uC124\uC815\uC774 \uBA54\uC778 \uD504\uB86C\uD504\uD2B8 \uC8FC\uC785\uC744 \uD5C8\uC6A9\uD558\uB294\uC9C0 \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uD638\uC2A4\uD2B8 \uD328\uCE58\uC640 \uB2E4\uB978 \uD504\uB86C\uD504\uD2B8 \uACC4\uCE35\uC740 \uBCC4\uB3C4\uC758 \uC801\uC6A9 \uC870\uAC74\uC744 \uAC00\uC9D1\uB2C8\uB2E4.",
  "overview.all": "\uC804\uCCB4 \uD504\uB9AC\uC14B",
  "overview.exclude": "\uD504\uB9AC\uC14B {n}\uAC1C \uC81C\uC678",
  "overview.allowlist": "\uD5C8\uC6A9 \uBAA9\uB85D \uBAA8\uB4DC \xB7 \uD504\uB9AC\uC14B {n}\uAC1C \uC120\uD0DD",
  "overview.invalid": "\uD504\uB9AC\uC14B \uC124\uC815\uC774 \uC720\uD6A8\uD558\uC9C0 \uC54A\uC74C",
  "overview.policyOff": "\uBA54\uC778 \uD504\uB86C\uD504\uD2B8 \uAEBC\uC9D0",
  "overview.session": "\uD604\uC7AC \uC138\uC158",
  "overview.matched": "\uC124\uC815 \uC77C\uCE58",
  "overview.excluded": "\uC81C\uC678\uB428",
  "overview.noMatch": "\uBBF8\uC77C\uCE58",
  "overview.unselected": "\uD638\uC2A4\uD2B8\uAC00 \uD604\uC7AC \uC138\uC158\uC744 \uC81C\uACF5\uD558\uC9C0 \uC54A\uC74C",
  "overview.unverified": "\uD655\uC778\uD560 \uC218 \uC5C6\uC74C",
  "overview.preset": "\uD504\uB9AC\uC14B",
  "overview.model": "\uBAA8\uB378 \uB610\uB294 \uB77C\uC6B0\uD305 \uADF8\uB8F9",
  "overview.noModelLimit": "\uBAA8\uB378 \uC81C\uD55C \uC5C6\uC74C",
  "overview.modelFilter": "\uBAA8\uB378 \uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8 {include} \xB7 \uC81C\uC678 \uBAA8\uB378 {exclude} \xB7 \uC81C\uC678 \uACF5\uAE09\uC790 {providers}",
  "overview.badModels": "\uBAA8\uB378 \uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8\uAC00 \uC720\uD6A8\uD558\uC9C0 \uC54A\uC74C",
  "overview.excludeSessions": "\uC138\uC158 {n}\uAC1C \uC81C\uC678",
  "overview.anySession": "\uC138\uC158 \uC81C\uD55C \uC5C6\uC74C",
  "overview.copy": "\uB9C8\uC2A4\uD0B9\uB41C \uC9C4\uB2E8 \uBCF5\uC0AC",
  "overview.copied": "\uC9C4\uB2E8\uC774 \uBCF5\uC0AC\uB428",
  "overview.copyHelp": "\uBC84\uC804, \uD50C\uB7AB\uD3FC, \uD638\uD658 \uC0C1\uD0DC, \uBC94\uC704 \uBAA8\uB4DC, \uAC1C\uC218, \uBE44\uC815\uC0C1 \uD328\uCE58 \uBC88\uD638\uB9CC \uD3EC\uD568\uB429\uB2C8\uB2E4.",
  "overview.copyBlocked": "\uD074\uB9BD\uBCF4\uB4DC\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uC9C4\uB2E8\uC744 \uC218\uB3D9\uC73C\uB85C \uBCF5\uC0AC\uD558\uC138\uC694.",
  "overview.installed": "\uC124\uCE58\uB428",
  "overview.loaded": "\uB85C\uB4DC\uB428",
  "overview.update": "\uC5C5\uB370\uC774\uD2B8 \uAC00\uB2A5 \uBC84\uC804:",
  "overview.upToDate": "\uB9C8\uC9C0\uB9C9 \uD655\uC778 \uC2DC \uC0C8 \uBC84\uC804 \uC5C6\uC74C",
  "overview.unchecked": "\uC5C5\uB370\uC774\uD2B8 \uAE30\uB85D \uC5C6\uC74C",
  "overview.checkError": "\uC5C5\uB370\uC774\uD2B8 \uAE30\uB85D\uC744 \uC77D\uC744 \uC218 \uC5C6\uC74C",
  "overview.notFound": "\uC124\uCE58 \uD328\uD0A4\uC9C0\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC74C",
  "overview.identical": "\uC124\uCE58 \uBC0F \uB85C\uB4DC\uB428",
  "overview.checkFailed": "\uC790\uCCB4 \uC810\uAC80 \uC77D\uAE30 \uC2E4\uD328",
  "overview.scanning": "\uD638\uC2A4\uD2B8 \uD655\uC778 \uC911\u2026",
  "overview.unknown": "\uC0C1\uD0DC \uC54C \uC218 \uC5C6\uC74C",
  "overview.incomplete": "\uBE44\uD65C\uC131\uD654 \uB610\uB294 \uBCF5\uC6D0 \uBBF8\uC644\uB8CC",
  "overview.restart": "\uC7AC\uC2DC\uC791 \uB300\uAE30 \uC911",
  "overview.restartHint.web": "\uBA3C\uC800 \uD604\uC7AC DSH \uC11C\uBE44\uC2A4 \uC7AC\uC2DC\uC791\uC774 \uD544\uC694\uD569\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD558\uC5EC \uD655\uC778\uD558\uC138\uC694. \uD328\uB110\uB9CC \uB2E4\uC2DC \uC5F4\uC5B4\uC11C\uB294 \uBCC0\uACBD \uC0AC\uD56D\uC774 \uB85C\uB4DC\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "overview.restartHint": "DSH\uB97C \uC644\uC804 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC5F4\uACE0 \uC0C8\uB85C\uACE0\uCE68\uD558\uC5EC \uD655\uC778\uD558\uC138\uC694.",
  "overview.paused": "\uBE44\uD65C\uC131\uD654\uB428",
  "overview.disabled": "\uD504\uB86C\uD504\uD2B8 \uC8FC\uC785 \uAEBC\uC9D0",
  "overview.issues": "\uC77C\uBD80 \uC774\uC0C1",
  "overview.issuesHint": "\uBA3C\uC800 \uC774\uC0C1 \uC6D0\uC778\uC744 \uD655\uC778\uD55C \uB4A4 \uC7AC\uC801\uC6A9 \uC5EC\uBD80\uB97C \uACB0\uC815\uD558\uC138\uC694.",
  "overview.working": "\uD638\uC2A4\uD2B8 \uD30C\uC77C \uCC98\uB9AC \uC911",
  "overview.scoped": "\uD504\uB9AC\uC14B \uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8 \uBAA8\uB4DC",
  "overview.sealed": "\uD638\uC2A4\uD2B8\uAC00 \uC5EC\uC804\uD788 \uC544\uCE74\uC774\uBE0C\uC5D0\uC11C \uC2DC\uC791\uB428",
  "overview.missing": "\uD638\uC2A4\uD2B8\uB97C \uCC3E\uC9C0 \uBABB\uD568",
  "overview.pending": "\uC801\uC6A9 \uB300\uAE30 \uC911\uC778 \uD328\uCE58\uAC00 \uC788\uC74C",
  "overview.pendingHint.web": "\uC801\uC6A9 \uD6C4 \uD604\uC7AC DSH \uC11C\uBE44\uC2A4 \uC7AC\uC2DC\uC791\uC774 \uD544\uC694\uD569\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD558\uC5EC \uD655\uC778\uD558\uC138\uC694.",
  "overview.pendingHint": "\uC801\uC6A9 \uD6C4 DSH\uB97C \uC644\uC804 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC5F4\uC5B4\uC57C \uD569\uB2C8\uB2E4.",
  "overview.running": "\uD638\uC2A4\uD2B8 \uD328\uCE58\uAC00 \uB85C\uB4DC\uB428",
  "overview.runningHint": "\uC774\uBC88 \uC2DC\uC791\uC774 \uD655\uC778\uB418\uC5C8\uACE0 \uB514\uC2A4\uD06C \uC4F0\uAE30\uAC00 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "overview.written": "\uB514\uC2A4\uD06C \uC4F0\uAE30 \uC644\uB8CC",
  "overview.writtenHint": "\uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC5D0 \uD328\uCE58\uAC00 \uB85C\uB4DC\uB418\uC5C8\uB294\uC9C0 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "overview.advanced": "\uACE0\uAE09 \uC791\uC5C5",
  "overview.adminHint": "\uBCF5\uC6D0\uC740 \uD638\uC2A4\uD2B8 \uD328\uCE58\uB97C \uB418\uB3CC\uB9AC\uC9C0\uB9CC \uD50C\uB7EC\uADF8\uC778\uC740 \uD65C\uC131 \uC0C1\uD0DC\uB85C \uC720\uC9C0\uB429\uB2C8\uB2E4. \uC81C\uAC70\uB294 \uD50C\uB7EC\uADF8\uC778 \uB370\uC774\uD130\uB97C \uC0AD\uC81C\uD569\uB2C8\uB2E4.",
  "overview.diagnostics": "\uC0C1\uC138 \uC9C4\uB2E8",
  "overview.maintenance": "\uC5C5\uB370\uC774\uD2B8 \uBC0F \uBC31\uC5C5",
  "diagnostic.invalidJson": "package.json \uD615\uC2DD \uC624\uB958",
  "diagnostic.readFailed": "\uC77D\uAE30 \uC2E4\uD328",
  "diagnostic.network": "\uC778\uD130\uD398\uC774\uC2A4\uC5D0 \uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. DSH\uAC00 \uC2E4\uD589 \uC911\uC778\uC9C0 \uD655\uC778\uD55C \uB4A4 Ctrl+F5\uB85C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694",
  "diagnostic.changed": "\uBE44\uD65C\uC131\uD654 \uC0C1\uD0DC\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.unfinished": "\uC774\uC804 \uBE44\uD65C\uC131\uD654 \uC791\uC5C5\uC774 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBA3C\uC800 \uC644\uC804 \uBE44\uD65C\uC131\uD654\uB97C \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.session": "\uC62C\uBC14\uB974\uC9C0 \uC54A\uC740 \uC138\uC158 \uC2DD\uBCC4\uC790\uC785\uB2C8\uB2E4",
  "diagnostic.mode": "mode \uB294 {modes} \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4",
  "diagnostic.setting": "\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uC555\uCD95 \uC124\uC815\uC785\uB2C8\uB2E4",
  "diagnostic.paused": "Purge\uAC00 \uC77C\uC2DC \uC911\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD328\uB110\uC5D0\uC11C \uC0C1\uD0DC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.mixed": "\uD638\uC2A4\uD2B8 \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804\uC774 \uB2E4\uB985\uB2C8\uB2E4(agent-loop \uACFC system-prompt \uAC00 \uB2E4\uB978 \uBC84\uC804): \uADF8\uB798\uB3C4 \uD328\uCE58 \uD45C\uB300\uB85C \uAE30\uB85D\uD558\uBA70 \uD56D\uBAA9\uBCC4 \uC0C1\uD0DC\uAC00 \uAE30\uC900\uC785\uB2C8\uB2E4. \uC124\uCE58\uB97C \uACE0\uCE58\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4.",
  "diagnostic.missing": "\uD638\uC2A4\uD2B8 \uB514\uB809\uD130\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8\uC5D0\uC11C \uB370\uC2A4\uD06C\uD1B1 \uBC30\uD3EC \uBC29\uC2DD, \uC2E4\uD589 \uC9C4\uC785\uC810, profile \uC744 \uD655\uC778\uD558\uC138\uC694. Tauri \uAD00\uB9AC\uD615 \uCF54\uC5B4\uC640 Electron \uC544\uCE74\uC774\uBE0C\uB294 \uC11C\uB85C \uB2E4\uB978 \uB808\uC774\uC544\uC6C3\uC744 \uC501\uB2C8\uB2E4.",
  "diagnostic.unknown": "\uD638\uC2A4\uD2B8 \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. agent-loop \uACFC system-prompt \uC758 \uBC84\uC804\uC744 \uD56D\uBAA9\uBCC4\uB85C \uBCF4\uC138\uC694.",
  "diagnostic.qualified": "DSH {version}: \uD56D\uBAA9\uBCC4 \uD328\uCE58 \uC575\uCEE4 \uD68C\uADC0 \uAC80\uC99D\uC744 \uD1B5\uACFC\uD588\uC73C\uBBC0\uB85C \uBC14\uB85C \uC801\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uB85D \uC804\uC5D0 \uC790\uB3D9 \uBC31\uC5C5\uD569\uB2C8\uB2E4.",
  "diagnostic.kernel": "DSH {version} \uCEE4\uB110 \uBC84\uC804\uC740 \uD56D\uBAA9\uBCC4 \uD68C\uADC0\uB97C \uD1B5\uACFC\uD588\uC2B5\uB2C8\uB2E4; \uB2E4\uB9CC {family} \uD638\uC2A4\uD2B8 \uACC4\uC5F4\uC758 \uC804\uCCB4 \uC124\uCE58\uC640 \uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uACBD\uB85C\uB294 \uAC80\uC99D\uB418\uC9C0 \uC54A\uC544 \uD68C\uADC0 \uC644\uB8CC \uBC84\uC804\uC73C\uB85C \uBCF4\uACE0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC801\uC6A9\uC740 \uAC00\uB2A5\uD558\uACE0 \uAE30\uB85D \uC804\uC5D0 \uBC31\uC5C5\uD558\uBA70, \uACB0\uACFC\uB294 \uD56D\uBAA9\uBCC4 \uC9C4\uB2E8\uC73C\uB85C \uD655\uC778\uD569\uB2C8\uB2E4.",
  "diagnostic.untested": "DSH {version} \uC740 \uAC80\uC99D \uBAA9\uB85D\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4: \uC801\uC6A9\uC740 \uAC00\uB2A5\uD558\uACE0 \uAE30\uB85D \uC804\uC5D0 \uBC31\uC5C5\uD569\uB2C8\uB2E4. \uC801\uC6A9 \uD6C4 \uD56D\uBAA9\uBCC4 \uC9C4\uB2E8\uC73C\uB85C \uC575\uCEE4 \uB4DC\uB9AC\uD504\uD2B8\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "diagnostic.cliError": "DSH {version}\uC758 Web CLI \uBC84\uC804\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4({reason}). \uD604\uC7AC \uC2DC\uC791 \uB514\uB809\uD130\uB9AC\uC758 @deepseek-ai/dsh \uD328\uD0A4\uC9C0\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.cliMismatch": "DSH {version}\uC758 Web CLI \uBC84\uC804 {cli}\uC774 \uCEF4\uD3EC\uB10C\uD2B8\uC640 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC2DC\uC791 \uB514\uB809\uD130\uB9AC\uC758 @deepseek-ai/dsh \uD328\uD0A4\uC9C0\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.wrongPackage": "\uD328\uD0A4\uC9C0 \uC774\uB984 \uBD88\uC77C\uCE58",
  "diagnostic.noVersion": "\uBC84\uC804 \uBC88\uD638 \uB204\uB77D",
  "diagnostic.incomplete": "\uAC19\uC740 \uC704\uCE58\uC758 dsh \uD328\uD0A4\uC9C0\uAC00 \uBD88\uC644\uC804\uD569\uB2C8\uB2E4",
  "diagnostic.unknownVersion": "\uB204\uB77D/\uBBF8\uD655\uC778",
  "diagnostic.sealedMixed": "\uC544\uCE74\uC774\uBE0C \uC548\uC758 \uD638\uC2A4\uD2B8\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804: agent-loop {agent}, system-prompt {prompt}(\uBC84\uC804 \uBD88\uC77C\uCE58). \uC544\uC9C1 \uC5B8\uD329\uD558\uC9C0 \uC54A\uC544 \uC544\uCE74\uC774\uBE0C\uC5D0 \uC9C1\uC811 \uC4F8 \uC218 \uC5C6\uC73C\uBA70, \uD50C\uB7EC\uADF8\uC778 \uC124\uCE58\uB9CC\uC73C\uB85C \uD638\uC2A4\uD2B8 \uBCC0\uACBD \uC0AC\uD56D\uC774 \uC801\uC6A9\uB418\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.sealed": "\uC544\uCE74\uC774\uBE0C \uC548\uC758 \uD638\uC2A4\uD2B8\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804: agent-loop {agent}, system-prompt {prompt}. \uC544\uC9C1 \uC5B8\uD329\uD558\uC9C0 \uC54A\uC544 \uC544\uCE74\uC774\uBE0C\uC5D0 \uC9C1\uC811 \uC4F8 \uC218 \uC5C6\uC73C\uBA70, \uD50C\uB7EC\uADF8\uC778 \uC124\uCE58\uB9CC\uC73C\uB85C \uD638\uC2A4\uD2B8 \uBCC0\uACBD \uC0AC\uD56D\uC774 \uC801\uC6A9\uB418\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.directory": "\uB370\uC2A4\uD06C\uD1B1 \uC544\uCE74\uC774\uBE0C app.asar \uAC00 \uB514\uB809\uD130\uB9AC\uC5EC\uC11C \uB370\uC2A4\uD06C\uD1B1 \uC178\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. DSH \uC124\uCE58 \uACBD\uB85C\uC640 \uC124\uCE58 \uD328\uD0A4\uC9C0\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694: {path}",
  "diagnostic.unreadable": "\uB514\uC2A4\uD06C \uB808\uC774\uC544\uC6C3\uC744 \uC77D\uC9C0 \uBABB\uD574 \uD604\uC7AC \uC2E4\uD589 \uBC84\uC804\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.different": "\uD604\uC7AC \uC11C\uBE44\uC2A4 \uC9C4\uC785\uC810\uC774 \uC120\uD0DD\uD55C \uB300\uC0C1 \uC124\uCE58\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC774 \uD504\uB85C\uC138\uC2A4\uB85C\uB294 \uB300\uC0C1\uC774 \uB85C\uB4DC\uB418\uC5C8\uB2E4\uACE0 \uC99D\uBA85\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.target": "\uD604\uC7AC \uC11C\uBE44\uC2A4 \uC9C4\uC785\uC810\uC740 \uD655\uC778\uB418\uC5C8\uC73C\uB098 \uC120\uD0DD\uD55C \uB300\uC0C1 \uC124\uCE58\uB97C \uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uAC19\uC740 \uC778\uC2A4\uD134\uC2A4\uC778\uC9C0 \uD310\uB2E8\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.runtime": "\uD604\uC7AC \uC11C\uBE44\uC2A4\uC758 \uB370\uC2A4\uD06C\uD1B1 \uC9C4\uC785 \uACBD\uB85C\uB97C \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC544\uCE74\uC774\uBE0C \uC874\uC7AC \uC5EC\uBD80\uC640 \uB514\uC2A4\uD06C \uAE30\uB85D \uD69F\uC218\uB9CC\uC73C\uB85C\uB294 \uB85C\uB4DC \uC5EC\uBD80\uB97C \uC99D\uBA85\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.archive": "\uD604\uC7AC \uC11C\uBE44\uC2A4\uAC00 app.asar \uC544\uCE74\uC774\uBE0C\uC5D0\uC11C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC774 \uC0AC\uC2E4\uB9CC\uC73C\uB85C\uB294 \uC5B8\uD329 \uB514\uB809\uD130\uB9AC\uC758 \uB0B4\uC6A9\uC774 \uB85C\uB4DC\uB418\uC5C8\uB2E4\uACE0 \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.unpacked": "\uD604\uC7AC \uC11C\uBE44\uC2A4\uAC00 \uC5B8\uD329 \uB514\uB809\uD130\uB9AC\uC5D0\uC11C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC9C4\uC785 \uACBD\uB85C\uB9CC\uC73C\uB85C\uB294 \uADF8 \uC774\uD6C4\uC5D0 \uAE30\uB85D\uB41C \uB0B4\uC6A9\uC774 \uB2E4\uC2DC \uB85C\uB4DC\uB418\uC5C8\uB2E4\uACE0 \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.junction": "\uC774\uC804 app/runtime \uC815\uC158\uC774 \uAC10\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC84\uC804\uC758 runtime\uC774 \uBE44\uC6CC\uC9C0\uC9C0 \uC54A\uB3C4\uB85D \uBA3C\uC800 \uB2E4\uC2DC \uC801\uC6A9\uD574 \uC815\uC158\uC774 \uC81C\uAC70\uB418\uC5C8\uB294\uC9C0 \uD655\uC778\uD55C \uB4A4 Windows \uB370\uC2A4\uD06C\uD1B1\uC744 \uC5C5\uADF8\uB808\uC774\uB4DC\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.junctionError": "app/runtime \uC815\uC158\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4: {detail}",
  "diagnostic.notDir": "{dir} \uACBD\uB85C\uAC00 \uB514\uB809\uD130\uB9AC\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
  "diagnostic.notFound": "{dir} \uACBD\uB85C\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.read": "{dir} \uACBD\uB85C\uB97C \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4 ({code}).",
  "diagnostic.tauriCli": "Tauri Desktop: \uD604\uC7AC \uB7F0\uD0C0\uC784\uC5D0\uC11C \uC544\uCE74\uC774\uBE0C\uC758 DSH CLI\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8 \uC624\uB958\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriRead": "Tauri Desktop: \uC544\uCE74\uC774\uBE0C\uB97C \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriMissing": "Tauri Desktop: \uC9C4\uC785\uC810\uC5D0 \uD574\uB2F9\uD558\uB294 \uC544\uCE74\uC774\uBE0C \uD30C\uC77C\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriDifferent": "Tauri Desktop: \uC120\uD0DD\uD55C \uD638\uC2A4\uD2B8\uAC00 \uD604\uC7AC \uD504\uB85C\uC138\uC2A4 \uC9C4\uC785\uC810\uACFC \uB2E4\uB985\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriVerified": "Tauri Desktop: \uAD00\uB9AC \uC544\uCE74\uC774\uBE0C\uC758 DSH {version} \uBC0F CLI \uC9C4\uC785\uC810\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "page.tab.status": "\uC0C1\uD0DC",
  "page.description.status": "\uD638\uC2A4\uD2B8 \uD638\uD658\uC131, \uD328\uCE58 \uC0C1\uD0DC, \uC790\uCCB4 \uC810\uAC80",
  "page.tab.presets": "\uD504\uB9AC\uC14B",
  "page.description.presets": "Purge\uB97C \uD65C\uC131\uD654\uD560 Agent \uD504\uB9AC\uC14B \uC120\uD0DD",
  "page.tab.prompt": "\uD504\uB86C\uD504\uD2B8",
  "page.description.prompt": "\uD504\uB86C\uD504\uD2B8 \uC8FC\uC785 \uBC0F \uD558\uB2E8 \uAC15\uD654 \uC139\uC158",
  "page.tab.rules": "\uADDC\uCE59",
  "page.description.rules": "\uADDC\uCE59 \uC138\uD2B8 \uBC0F \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4 \uC815\uCC45",
  "page.tab.skills": "\uC2A4\uD0AC",
  "page.description.skills": "DSH \uC2A4\uD0AC \uCE74\uD0C8\uB85C\uADF8",
  "page.tab.drill": "\uBAA8\uC758\uD574\uD0B9",
  "page.description.drill": "\uB808\uB4DC\uD300 \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \uBC0F \uD658\uACBD \uC124\uC815",
  "page.tab.more": "\uB354 \uBCF4\uAE30",
  "page.description.more": "\uC138\uC158 \uD45C\uC2DC \uBC0F \uC11C\uBC84 \uC124\uC815",
  "page.compatibility": "\uD638\uD658 \uB4F1\uAE09 ",
  "page.readError": "\uC77D\uAE30 \uC2E4\uD328",
  "page.checking": "\uD655\uC778 \uC911",
  "page.compatHelp": "\uD638\uD658 \uB4F1\uAE09",
  "page.compatHint": "\uD638\uC2A4\uD2B8 \uAD6C\uC131 \uC694\uC18C \uBC84\uC804\uC744 \uAE30\uC900\uC73C\uB85C \uD638\uD658\uC131\uC744 \uD310\uC815\uD569\uB2C8\uB2E4. '\uAC80\uC99D\uB428'\uC740 \uD574\uB2F9 DSH \uBC84\uC804\uC758 \uD328\uCE58 \uC575\uCEE4\uB97C \uD56D\uBAA9\uBCC4\uB85C \uD655\uC778\uD588\uB2E4\uB294 \uC758\uBBF8\uC785\uB2C8\uB2E4.",
  "page.written": "\uC801\uC6A9\uB41C \uD328\uCE58 ",
  "page.hostPatches": "\uD638\uC2A4\uD2B8 \uD328\uCE58",
  "page.writtenHint": "\uD56D\uBAA9\uBCC4 \uC0C1\uC138 \uC9C4\uB2E8 \uAE30\uC900\uC73C\uB85C \uC2E4\uC81C \uC801\uC6A9\uB41C \uD328\uCE58 \uC218\uB97C \uC9D1\uACC4\uD569\uB2C8\uB2E4.",
  "page.plugin": "\uD50C\uB7EC\uADF8\uC778 ",
  "page.filterApplied": "\uAE30\uB85D \uC644\uB8CC, \uC7AC\uC2DC\uC791 \uD6C4 \uBC18\uC601\uB429\uB2C8\uB2E4",
  "page.filterPending": "\uC801\uC6A9 \uB300\uAE30 \uC911 (\uD604\uC7AC \uD544\uD130 \uC870\uAC74\uC774 Purge \uC139\uC158\uC744 \uC81C\uC678\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4)",
  "page.filterMiss": "\uD544\uD130 \uC870\uAC74 \uBD88\uC77C\uCE58",
  "page.filterError": "\uD30C\uC77C \uAC80\uC0AC \uC2E4\uD328",
  "page.filter": "\uB7C9\uC2E0 \uD504\uB86C\uD504\uD2B8 \uD544\uD130 \xB7 ",
  "page.archiveUnknown": "\uB300\uC0C1 \uB514\uC2A4\uD06C\uC5D0 app.asar\uAC00 \uB0A8\uC544 \uC788\uC73C\uBA70, \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC758 \uB85C\uB4DC \uCD9C\uCC98\uB294 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "page.checkHost": "\uBA3C\uC800 \uD638\uC2A4\uD2B8 \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.retry": "\uD604\uC7AC \uB370\uC2A4\uD06C\uD1B1 \uC778\uC2A4\uD134\uC2A4\uB97C \uD655\uC778\uD55C \uB4A4 '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uB97C \uB2E4\uC2DC \uC608\uC57D\uD574 \uC8FC\uC138\uC694",
  "page.notScheduled": "\uC544\uC9C1 \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC608\uC57D\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uBA3C\uC800 \uC5B8\uD329 \uACB0\uACFC\uB97C \uAC80\uC99D\uD558\uACE0, \uAC80\uC99D\uC744 \uD1B5\uACFC\uD574\uC57C \uAD50\uCCB4\uB97C \uC608\uC57D\uD569\uB2C8\uB2E4",
  "page.reappeared": "\uC544\uCE74\uC774\uBE0C\uAC00 \uB2E4\uC2DC \uAC10\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC774\uC804 \uAD50\uCCB4 \uAE30\uB85D\uB9CC\uC73C\uB85C \uD604\uC7AC \uC644\uB8CC\uB41C \uAC83\uC73C\uB85C \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
  "page.backupMissing": "\uC6D0\uBCF8 \uC544\uCE74\uC774\uBE0C \uBC31\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.unknownTarget": "\uB300\uC0C1 \uC778\uC2A4\uD134\uC2A4\uAC00 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
  "page.unreadable": "\uAD50\uCCB4 \uAE30\uB85D\uC744 \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.starting": "\uC2DC\uC791\uC744 \uC694\uCCAD\uD588\uC9C0\uB9CC \uB3C4\uC6B0\uBBF8 \uC900\uBE44\uAC00 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC5F4\uC5B4 \uB454 \uC0C1\uD0DC\uB85C \uC720\uC9C0\uD574 \uC8FC\uC138\uC694",
  "page.ready": "\uB3C4\uC6B0\uBBF8\uAC00 \uC900\uBE44\uB418\uC5B4 \uC544\uCE74\uC774\uBE0C\uB97C \uAC80\uC99D\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC544\uC9C1 \uC885\uB8CC\uD558\uC9C0 \uB9C8\uC138\uC694",
  "page.waiting": "\uC644\uC804 \uC885\uB8CC \uB300\uAE30 \uC911\uC785\uB2C8\uB2E4(macOS\uB294 \u2318Q, Windows\uB294 \uC2DC\uC2A4\uD15C \uD2B8\uB808\uC774\uC5D0\uC11C \uC885\uB8CC). \uC571 \uB0B4 \uC7AC\uC2DC\uC791\uC740 \uC0AC\uC6A9\uD558\uC9C0 \uB9D0\uACE0, \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uB05D\uB09C \uB4A4 \uC9C1\uC811 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694",
  "page.locked": "\uC544\uCE74\uC774\uBE0C \uC7A0\uAE08 \uD574\uC81C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4. DSH\uB97C \uB2E4\uC2DC \uC5F4\uC9C0 \uB9C8\uC138\uC694",
  "page.moving": "\uC6D0\uBCF8 \uC544\uCE74\uC774\uBE0C\uB97C \uBCF4\uAD00\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. DSH\uB97C \uB2E4\uC2DC \uC5F4\uC9C0 \uB9C8\uC138\uC694",
  "page.complete": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC9C1\uC811 \uC5F4\uC5B4 \uC8FC\uC138\uC694",
  "page.unsealed": "\uC544\uCE74\uC774\uBE0C\uAC00 \uC774\uBBF8 \uC62E\uACA8\uC84C\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC9C1\uC811 \uC5F4\uC5B4 \uC8FC\uC138\uC694",
  "page.failed": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uC6D0\uC778\uACFC \uD638\uC2A4\uD2B8 \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.expired": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uB300\uAE30 \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. ",
  "page.stopped": "\uB3C4\uC6B0\uBBF8\uAC00 \uC911\uC9C0\uB418\uC5C8\uAC70\uB098 \uC2DC\uC791 \uC5EC\uBD80\uAC00 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC2DC\uC791 \uB85C\uADF8\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. ",
  "page.web": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC0C1\uD0DC: \uD574\uB2F9 \uC5C6\uC74C(Web \uD638\uC2A4\uD2B8)",
  "page.webDetail": "Web \uD658\uACBD\uC5D0\uC11C\uB294 \uB370\uC2A4\uD06C\uD1B1 \uC544\uCE74\uC774\uBE0C \uAD50\uCCB4\uAC00 \uD544\uC694\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8 \uC9C4\uB2E8: ",
  "page.onDisk": " \uB300\uC0C1 \uB514\uC2A4\uD06C\uC5D0 app.asar\uAC00 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4.",
  "page.stillArchive": " \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC11C\uBE44\uC2A4\uAC00 app.asar\uC5D0\uC11C \uC2DC\uC791\uB418\uC5C8\uC73C\uBBC0\uB85C app/\uC758 \uB514\uC2A4\uD06C \uAE30\uB85D \uC218\uB97C \uC774\uBC88 \uC2E4\uD589\uC5D0 \uB85C\uB4DC\uB41C \uAC83\uC73C\uB85C \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "page.unconfirmed": " \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD604\uC7AC app/\uC758 \uC218\uC815 \uC0AC\uD56D\uC774 \uB85C\uB4DC\uB418\uC5C8\uB294\uC9C0 \uD655\uC778\uD560 \uC218 \uC5C6\uC73C\uBBC0\uB85C \uB514\uC2A4\uD06C \uAE30\uB85D \uC218\uB9CC\uC73C\uB85C \uD310\uB2E8\uD558\uC9C0 \uB9C8\uC138\uC694.",
  "page.unpacked": "\u2713 \uC5B8\uD329 \uB514\uB809\uD130\uB9AC\uC5D0\uC11C \uC2DC\uC791\uB428 (\uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC644\uB8CC)",
  "page.community": "\uD55C\uAD6D\uC5B4\uD310 ",
  "page.authRequired": "\uBAA8\uC758\uD574\uD0B9 \uCF58\uC194\uC740 \uCD5C\uCD08 1\uD68C \uC0AC\uC6A9 \uB3D9\uC758\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
  "page.auth": "\uB3D9\uC758\uD558\uACE0 \uC5F4\uAE30",
  "page.credit": "YuJunZhiXue/dsh-purge 1.1.71 \uAE30\uBC18 \uB3C5\uB9BD \uC720\uC9C0\uBCF4\uC218 \xB7 MIT",
  "page.panelCredit": "UI \uB3C5\uB9BD \uC720\uC9C0\uBCF4\uC218 \xB7 YuJunZhiXue/dsh-purge 1.1.71 \uAE30\uBC18 (MIT)",
  "page.notApplicable": " \xB7 \uD574\uB2F9 \uC5C6\uC74C {n}\uAC74",
  "page.handoff": " \uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC0C1\uD0DC: {action}.",
  "page.windowsError": "(Windows \uC624\uB958 {code})",
  "page.detail": " \uC0C1\uC138: ",
  "page.unavailable": "\uC778\uD130\uD398\uC774\uC2A4 \uC0AC\uC6A9 \uBD88\uAC00",
  "page.error": "\uC0C1\uD0DC \uC77D\uAE30 \uC2E4\uD328: {error}. \uC0C8\uB85C\uACE0\uCE68\uD574 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694. \uACC4\uC18D \uC2E4\uD328\uD558\uBA74 OS, DSH \uBC0F \uD50C\uB7EC\uADF8\uC778 \uBC84\uC804\uACFC \uC774 \uC624\uB958 \uBA54\uC2DC\uC9C0\uB97C \uD568\uAED8 \uACF5\uC720\uD574 \uC8FC\uC138\uC694.",
  "page.mismatch": "\uBC31\uC5D4\uB4DC \uBC84\uC804 {backend}, UI \uBC84\uC804 {panel}. \uBC84\uC804\uC774 \uB2E4\uB974\uBA74 \uC124\uC815\uC774 \uC815\uC0C1 \uBC18\uC601\uB418\uC9C0 \uC54A\uC744 \uC218 \uC788\uC73C\uB2C8 \uAC19\uC740 \uBC84\uC804\uC73C\uB85C \uC5C5\uB370\uC774\uD2B8\uD55C \uB4A4 DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694.",
  "panel.switchCheck": "\uB514\uC2A4\uD06C\uC5D0 \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4. \uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC0C1\uD0DC\uB97C \uD655\uC778 \uC911\uC774\uB2C8 \uC544\uC9C1 \uC885\uB8CC\uD558\uC9C0 \uB9C8\uC138\uC694.",
  "panel.saveError": "\uC800\uC7A5 \uC2E4\uD328",
  "panel.editsPending": "\uC81C\uCD9C\uD55C \uBC84\uC804\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC218\uC815\uBD84\uC740 \uC544\uC9C1 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "panel.resetPending": "\uAE30\uBCF8\uAC12\uC73C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC218\uC815\uBD84\uC740 \uC544\uC9C1 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "panel.sealed": "\uD638\uC2A4\uD2B8 \uD328\uD0A4\uC9C0\uAC00 \uC544\uC9C1 \uC5B8\uD329\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694.",
  "panel.invalidScope": "\uD504\uB9AC\uC14B \uC124\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544 \uC138\uC158 \uAE30\uB2A5\uC744 \uC77C\uC2DC \uC911\uC9C0\uD588\uC2B5\uB2C8\uB2E4",
  "panel.legacy": "\uC774\uC804 \uACF5\uC720 \uD328\uCE58\uAC00 \uAC10\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. '\uD504\uB9AC\uC14B' \uD398\uC774\uC9C0\uC5D0\uC11C '\uC800\uC7A5 \uBC0F \uC801\uC6A9'\uC744 \uB204\uB978 \uB4A4 \uC548\uB0B4\uC5D0 \uB530\uB77C DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694.",
  "panel.restart.web": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC DSH \uC11C\uBE44\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD558\uBA74 \uC801\uC6A9\uB429\uB2C8\uB2E4. \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uB294 \uC5EC\uC804\uD788 \uC774\uC804 \uD328\uCE58\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "panel.restart": "\uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791 \uB300\uAE30 \uC911\uC785\uB2C8\uB2E4. DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD574 \uC8FC\uC138\uC694. \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC5D0\uC11C\uB294 \uC774\uC804 \uD328\uCE58\uAC00 \uACC4\uC18D \uC0AC\uC6A9\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "panel.native.web": "\uC120\uD0DD\uD558\uC9C0 \uC54A\uC740 \uD504\uB9AC\uC14B\uC740 \uAE30\uBCF8 \uC138\uC158 \uB3D9\uC791\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uBCF5\uC6D0\uB41C \uD30C\uC77C\uC740 \uD604\uC7AC DSH \uC11C\uBE44\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD558\uBA74 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "panel.native": "\uC120\uD0DD\uD558\uC9C0 \uC54A\uC740 \uD504\uB9AC\uC14B\uC740 \uAE30\uBCF8 \uC138\uC158 \uB3D9\uC791\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uB418\uB3CC\uB9B0 \uD30C\uC77C\uC740 DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD558\uBA74 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "panel.logs": "\uB85C\uADF8 \uC81C\uC678\uAC00 \uB4F1\uB85D\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD5C8\uC6A9 \uBAA9\uB85D\uC5D0 \uD574\uB2F9\uD558\uB294 \uC694\uCCAD\uC5D0\uB294 \uC138\uC158 \uB85C\uADF8\uB97C \uCCA8\uBD80\uD558\uC9C0 \uC54A\uC73C\uBA70, \uADF8 \uC678 \uC694\uCCAD\uC740 DSH \uC124\uC815\uC744 \uB530\uB985\uB2C8\uB2E4.",
  "panel.noLogs": "\uC138\uC158 \uB85C\uADF8 \uC81C\uC678 \uC11C\uBE44\uC2A4\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. DSH\uC758 \uB85C\uADF8 \uC5C5\uB85C\uB4DC \uC124\uC815\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "panel.content": "\uD504\uB86C\uD504\uD2B8 \uB0B4\uC6A9",
  "panel.servers": "\uC11C\uBC84 \uBAA9\uB85D",
  "overview.isolation": "\uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8 \uACA9\uB9AC \uBC0F \uACF5\uC6A9 \uD328\uCE58",
  "panel.shell": "\uC720\uC9C0\uB418\uB294 \uB370\uC2A4\uD06C\uD1B1 \uC178 \uC218\uC815 \xB7 {patches} \xB7 \uBAA8\uB4E0 \uD504\uB9AC\uC14B\uC5D0\uC11C \uACF5\uC720\uD569\uB2C8\uB2E4.",
  "scope.all": "\uBAA8\uB4E0 \uD504\uB9AC\uC14B",
  "scope.allHint": "\uC55E\uC73C\uB85C \uC0C8\uB85C \uB9CC\uB4DC\uB294 \uD504\uB9AC\uC14B\uC744 \uD3EC\uD568\uD574 \uBAA8\uB4E0 \uD504\uB9AC\uC14B\uC5D0\uC11C Purge\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "scope.allow": "\uD5C8\uC6A9 \uBAA9\uB85D",
  "scope.allowHint": "\uC120\uD0DD\uD55C \uD504\uB9AC\uC14B\uC5D0\uB9CC \uC801\uC6A9\uB429\uB2C8\uB2E4. \uC0C8\uB85C \uB9CC\uB4E0 \uD504\uB9AC\uC14B\uACFC \uC120\uD0DD\uD558\uC9C0 \uC54A\uC558\uAC70\uB098 \uC778\uC2DD\uD560 \uC218 \uC5C6\uB294 \uD504\uB9AC\uC14B\uC5D0\uC11C\uB294 \uD65C\uC131\uD654\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.exclude": "\uC9C0\uC815 \uD504\uB9AC\uC14B \uC81C\uC678",
  "scope.excludeHint": "\uC120\uD0DD\uD55C \uD504\uB9AC\uC14B\uC5D0\uB294 Purge\uC758 \uC138\uC158 \uAE30\uB2A5\uC744 \uC801\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C \uB9CC\uB4E0 \uD504\uB9AC\uC14B\uC5D0\uB294 \uAE30\uBCF8\uC801\uC73C\uB85C \uC801\uC6A9\uB418\uBA70, \uACF5\uC720 \uD328\uCE58\uB294 \uC5EC\uC804\uD788 \uD638\uC2A4\uD2B8 \uC804\uCCB4\uC5D0 \uC601\uD5A5\uC744 \uBBF8\uCE69\uB2C8\uB2E4.",
  "scope.restartTitle": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694",
  "scope.desktop": "\uC791\uC5C5 \uB0B4\uC6A9\uC744 \uC800\uC7A5\uD55C \uB4A4 DSH\uB97C \uC644\uC804 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694. macOS\uC5D0\uC11C\uB294 \u2318Q\uB97C \uB204\uB974\uACE0, Windows\uC5D0\uC11C\uB294 \uC2DC\uC2A4\uD15C \uD2B8\uB808\uC774\uC5D0\uC11C \uC885\uB8CC\uD574 \uC8FC\uC138\uC694.",
  "scope.web": "\uC791\uC5C5 \uB0B4\uC6A9\uC744 \uC800\uC7A5\uD55C \uB4A4 \uD604\uC7AC DSH \uC11C\uBE44\uC2A4 \uC7AC\uC2DC\uC791\uC774 \uD544\uC694\uD569\uB2C8\uB2E4. \uBE0C\uB77C\uC6B0\uC800\uB9CC \uC0C8\uB85C\uACE0\uCE68\uD558\uBA74 \uD638\uC2A4\uD2B8 \uD30C\uC77C\uC774 \uB2E4\uC2DC \uB85C\uB4DC\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. dsh-go \uB85C\uCEEC \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uD734\uB300\uD3F0\uC758 \uC5D4\uC9C4\uC744 \uC7AC\uC2DC\uC791\uD558\uACE0, SSH \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uC6D0\uACA9 DSH\uB97C \uC7AC\uC2DC\uC791\uD558\uC138\uC694.",
  "scope.later": "\uD655\uC778, \uB098\uC911\uC5D0 \uC7AC\uC2DC\uC791",
  "scope.invalidList": "\uD504\uB9AC\uC14B \uBAA9\uB85D \uC751\uB2F5\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.mismatch": "\uBC18\uD658\uB41C \uBC94\uC704\uAC00 \uC120\uD0DD\uD55C \uB0B4\uC6A9\uACFC \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD55C \uB4A4 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "scope.unconfirmed": "\uD638\uC2A4\uD2B8\uC5D0\uC11C \uD30C\uC77C \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC7AC\uC2DC\uC791\uD55C \uB4A4 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "scope.waiting": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH \uC7AC\uC2DC\uC791 \uB300\uAE30 \uC911\uC785\uB2C8\uB2E4.",
  "scope.saved": "\uBC94\uC704\uAC00 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uC9C0 \uC54A\uC544\uB3C4 \uB429\uB2C8\uB2E4.",
  "scope.saveError": "\uC800\uC7A5 \uC2E4\uD328 \xB7 ",
  "scope.readError": "\uC77D\uAE30 \uC2E4\uD328 \xB7 ",
  "scope.confirmRefresh": "\uC0C8\uB85C\uACE0\uCE68\uD558\uBA74 \uC774 \uD398\uC774\uC9C0\uC5D0\uC11C \uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uC120\uD0DD \uB0B4\uC6A9\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
  "scope.removed": "DSH \uBAA9\uB85D\uC5D0 \uB354 \uC774\uC0C1 \uC5C6\uC74C",
  "scope.agents": "Agent \uD504\uB9AC\uC14B",
  "scope.title": "\uC801\uC6A9 \uBC94\uC704",
  "scope.unsaved": "\uC800\uC7A5\uB418\uC9C0 \uC54A\uC74C",
  "scope.refresh": "\uD504\uB9AC\uC14B \uC0C8\uB85C\uACE0\uCE68",
  "scope.busy": "\uCC98\uB9AC \uC911\u2026",
  "scope.apply": "\uC800\uC7A5 \uBC0F \uC801\uC6A9",
  "scope.save": "\uBC94\uC704 \uC800\uC7A5",
  "scope.loading": "DSH\uC758 Agent \uD504\uB9AC\uC14B\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "scope.mode": "\uD504\uB9AC\uC14B \uBAA8\uB4DC",
  "scope.invalid": "\uC124\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544 \uD604\uC7AC \uC5B4\uB5A4 \uD504\uB9AC\uC14B\uC5D0\uB3C4 \uC801\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC720\uD6A8\uD55C \uBAA8\uB4DC\uB97C \uC120\uD0DD\uD55C \uB4A4 \uC800\uC7A5\uD574 \uC8FC\uC138\uC694.",
  "scope.disabled": "\uD504\uB86C\uD504\uD2B8 \uD398\uC774\uC9C0\uC758 '\uD504\uB86C\uD504\uD2B8 \uC8FC\uC785 \uC0AC\uC6A9'\uC774 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uBC94\uC704\uB97C \uC800\uC7A5\uD574\uB3C4 \uC804\uCCB4 \uC2A4\uC704\uCE58\uB294 \uCF1C\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.enable": "\uD504\uB9AC\uC14B\uBCC4 \uC138\uC158 \uAE30\uB2A5 \uC0AC\uC6A9",
  "scope.shared": "\uC800\uC7A5\uD558\uBA74 \uAE30\uC874 \uB370\uC2A4\uD06C\uD1B1 \uC178 \uC218\uC815\uC740 \uC720\uC9C0\uD558\uACE0, \uAC80\uC99D\uB41C \uB2E4\uB978 \uACF5\uC720 \uBCC0\uACBD \uC0AC\uD56D\uC740 \uB418\uB3CC\uB9BD\uB2C8\uB2E4. \uC2B9\uC778, \uC0CC\uB4DC\uBC15\uC2A4, \uACF5\uC720 \uB3C4\uAD6C\uB294 DSH \uC124\uC815\uC744 \uB530\uB985\uB2C8\uB2E4. \uB2E8\uB3C5 \uD504\uB86C\uD504\uD2B8\uB97C \uC0AC\uC6A9\uD558\uB294 \uD504\uB9AC\uC14B(complete)\uC740 \uC790\uCCB4 \uD504\uB86C\uD504\uD2B8\uB97C \uACC4\uC18D \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "scope.logs": "\uC120\uD0DD\uD558\uC9C0 \uC54A\uC740 \uD504\uB9AC\uC14B\uC758 \uC138\uC158\uC740 DSH \uC124\uC815\uC5D0 \uB530\uB77C \uB85C\uADF8 \uC5C5\uB85C\uB4DC\uB97C \uCC98\uB9AC\uD569\uB2C8\uB2E4. \uC774\uC804 \uBA54\uC2DC\uC9C0\uB294 \uC720\uC9C0\uB418\uBA70, \uBC94\uC704\uB97C \uBCC0\uACBD\uD55C \uB4A4\uC5D0\uB294 \uC0C8 \uC138\uC158\uC744 \uC2DC\uC791\uD558\uB294 \uAC83\uC744 \uAD8C\uC7A5\uD569\uB2C8\uB2E4.",
  "scope.disk": "DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC2E4\uD589\uD574\uC57C \uB514\uC2A4\uD06C\uC758 \uBCC0\uACBD \uC0AC\uD56D\uC774 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "scope.status": "\uD638\uC2A4\uD2B8 \uC0C1\uD0DC \uD655\uC778",
  "scope.selected": "\uC120\uD0DD ",
  "scope.excluded": "\uC81C\uC678 ",
  "scope.search": "\uC774\uB984 \uB610\uB294 ID \uAC80\uC0C9",
  "scope.searchLabel": "\uD504\uB9AC\uC14B \uAC80\uC0C9",
  "scope.exclusive": "\uC774\uBC88 \uC2E4\uD589\uC5D0\uC11C \uB2E8\uB3C5 \uD504\uB86C\uD504\uD2B8\uAC00 \uAC10\uC9C0\uB418\uC5B4 DSH\uAC00 \uD504\uB9AC\uC14B \uC6D0\uBB38\uB9CC \uC81C\uCD9C\uD588\uC2B5\uB2C8\uB2E4.",
  "scope.default": "\uAE30\uBCF8",
  "scope.noMatch": "\uC77C\uCE58\uD558\uB294 \uD504\uB9AC\uC14B\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "scope.empty": "DSH\uAC00 \uC544\uC9C1 \uD504\uB9AC\uC14B\uC744 \uBC18\uD658\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "scope.noneAllowed": "\uD604\uC7AC \uC120\uD0DD\uD55C \uD504\uB9AC\uC14B\uC774 \uC5C6\uC5B4 \uBAA8\uB4E0 \uC138\uC158\uC5D0\uC11C Purge\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.noneExcluded": "\uD604\uC7AC \uC81C\uC678\uD55C \uD504\uB9AC\uC14B\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "scope.restored": "\uD638\uC2A4\uD2B8 \uD30C\uC77C {n}\uAC1C\uB97C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. \uD5C8\uC6A9 \uBAA9\uB85D\uC740 \uC800\uC7A5\uB418\uC5C8\uC9C0\uB9CC, \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC5D0\uC11C\uB294 \uC5EC\uC804\uD788 \uC774\uC804 \uD328\uCE58\uB97C \uC0AC\uC6A9 \uC911\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "scope.total": "\uCD1D {n}\uAC1C",
  "scope.internalCount": "\uB0B4\uBD80 \uD558\uC704 \uD504\uB9AC\uC14B {n}",
  "scope.internal": "\uB0B4\uBD80 \uD638\uD658",
  "page.readRules": "\uADDC\uCE59 \uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",
  "page.rulesInfo": "\uC5EC\uAE30\uC5D0\uC11C $DSH_HOME/rules\uC758 \uAC1C\uC778 \uADDC\uCE59\uC744 \uAD00\uB9AC\uD569\uB2C8\uB2E4. Purge\uC758 \uB0B4\uC7A5 \uAE30\uBCF8 \uB0B4\uC6A9\uC740 '\uD504\uB86C\uD504\uD2B8' \uD398\uC774\uC9C0\uC5D0\uC11C \uD655\uC778\uD560 \uC218 \uC788\uC73C\uBA70, \uAC1C\uC778 \uADDC\uCE59\uC5D0 \uD3EC\uD568\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "page.selectScope": "Agent\uBCC4 \uC801\uC6A9 \uBC94\uC704\uB294 '\uD504\uB9AC\uC14B' \uD398\uC774\uC9C0\uC5D0\uC11C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.",
  "page.skillError": "\uC2A4\uD0AC\uC744 \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
  "page.skillSupport": "\uD604\uC7AC \uD638\uC2A4\uD2B8\uC5D0\uC11C \uC2A4\uD0AC \uAD00\uB9AC \uC9C0\uC6D0\uC774 \uBCF4\uACE0\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD50C\uB7EC\uADF8\uC778 \uBC84\uC804\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "page.skillLoading": "\uD638\uC2A4\uD2B8\uC758 \uC2A4\uD0AC \uC9C0\uC6D0 \uC5EC\uBD80\uB97C \uD655\uC778\uD558\uB294 \uC911\u2026",
  "page.reloadSkills": "\uC2A4\uD0AC \uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",
  "page.skillSource": "\uAC1C\uC778 \uC2A4\uD0AC\uC740 $DSH_HOME/skills\uC5D0\uC11C \uBD88\uB7EC\uC635\uB2C8\uB2E4. \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \uC804\uC6A9 \uC2A4\uD0AC\uC740 \uBCC4\uB3C4\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4",
  "page.separate": ". \uAC1C\uC778 \uBAA9\uB85D\uC5D0\uB294 \uCD94\uAC00\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "page.countError": "\uC804\uC6A9 \uC2A4\uD0AC \uC218\uB97C \uC9D1\uACC4\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4 \xB7 ",
  "page.skillFiles": " (\uC774 PC \uD30C\uC77C {n}\uAC1C)",
  "page.help": "\uC124\uBA85",
  "page.showHelp": " (\uC124\uBA85 \uBCF4\uAE30)",
  "maint.enabledRestart": "\uD65C\uC131\uD654\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "maint.disabledRestart": "\uBE44\uD65C\uC131\uD654\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "maint.rescueOn": "\uD65C\uC131\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4: \uCCAB \uC694\uCCAD\uC740 \uD3C9\uC18C\uB300\uB85C \uCD94\uB860\uD558\uBA70, \uAC70\uBD80 \uD6C4 \uC7AC\uC2DC\uB3C4\uD560 \uB54C\uB9CC Off \uC77C\uBC18 \uD14D\uC2A4\uD2B8\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "maint.rescueOff": "Off \uBCF5\uAD6C\uB97C \uBE44\uD65C\uC131\uD654\uD588\uC73C\uBA70, \uB2E4\uB978 \uC7AC\uC2DC\uB3C4 \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "maint.defaultOff": "\uD65C\uC131\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4: \uC774\uD6C4 \uC0C8 \uC138\uC158\uC740 \uAE30\uBCF8\uC801\uC73C\uB85C Off\uAC00 \uC801\uC6A9\uB418\uBA70, \uAE30\uC874 \uB300\uD654\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.defaultMax": "\uBCF5\uC6D0\uB418\uC5C8\uC2B5\uB2C8\uB2E4: \uC774\uD6C4 \uC0C8 \uC138\uC158\uC740 \uAE30\uBCF8\uC801\uC73C\uB85C Max\uAC00 \uC801\uC6A9\uB418\uBA70, \uAE30\uC874 \uB300\uD654\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.loaded": "\uB85C\uB4DC\uB41C \uD50C\uB7EC\uADF8\uC778",
  "maint.unknown": "\uC54C \uC218 \uC5C6\uC74C",
  "maint.record": "\uC801\uC6A9 \uAE30\uB85D",
  "maint.verified": "\uC2DC\uC791 \uD655\uC778 \uC644\uB8CC",
  "maint.awaitRestart": "\uC644\uC804 \uC7AC\uC2DC\uC791 \uB300\uAE30",
  "maint.legacy": "\uC774\uC804 \uAE30\uB85D\uC5D0 \uC7AC\uC2DC\uC791 \uC99D\uAC70 \uC5C6\uC74C",
  "maint.stampRenewed": "\uBC84\uC804 \uAE30\uB85D \uAC31\uC2E0\uB428",
  "maint.none": "\uC544\uC9C1 \uC5C6\uC74C",
  "maint.evidence": "\uD328\uCE58 \uC2E4\uD589 \uC99D\uAC70",
  "maint.checked": "\uC774\uBC88 \uC2DC\uC791\uC5D0\uC11C \uD655\uC778\uB428",
  "maint.written": "\uB514\uC2A4\uD06C\uC5D0 \uAE30\uB85D\uB428, \uC644\uC804 \uC885\uB8CC \uD6C4 \uC7AC\uC2DC\uC791 \uB300\uAE30",
  "maint.previous": "\uC774\uC804 \uD504\uB85C\uC138\uC2A4 \uC2DC\uC791 \uAE30\uB85D, \uC774\uBC88\uC5D0\uB294 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC74C",
  "maint.different": "\uBC84\uC804 \uBD88\uC77C\uCE58, \uB85C\uB4DC \uD655\uC778\uB418\uC9C0 \uC54A\uC74C",
  "maint.pending": "\uC0C8 \uD504\uB85C\uC138\uC2A4\uAC00 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
  "maint.previousWrite": "\uC774\uC804 \uB514\uC2A4\uD06C \uC4F0\uAE30 \uAE30\uB85D\uB9CC \uC788\uC73C\uBA70, \uB2E4\uC2DC \uC5F4\uC5B4 \uC801\uC6A9\uD55C \uD6C4 \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
  "maint.stampRenewedNote": "\uD638\uC2A4\uD2B8 \uD30C\uC77C\uC740 \uBCC0\uACBD\uD560 \uD544\uC694\uAC00 \uC5C6\uC73C\uBA70, \uB2E4\uC74C \uC2DC\uC791 \uC2DC \uB85C\uB4DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD569\uB2C8\uB2E4.",
  "maint.notApplied": "\uC544\uC9C1 \uC801\uC6A9\uB418\uC9C0 \uC54A\uC74C",
  "maint.probeResult": "\uD504\uB85C\uBE0C \uC5D0\uCF54",
  "maint.pendingProbe": "\uBAA8\uB378 \uC751\uB2F5\uC758 exact nonce \uB300\uAE30 \uC911",
  "maint.noProbe": "\uD65C\uC131 \uD504\uB85C\uBE0C \uC5C6\uC74C",
  "maint.layerStatus": "\uD0C8\uC625 \uC0C1\uD0DC",
  "maint.checkTitle": "\uD0C8\uC625 \uC790\uCCB4 \uC810\uAC80",
  "maint.checking": "\uD655\uC778 \uC911\u2026",
  "maint.details": "\uACC4\uCE35\uBCC4 \uBCF4\uAE30",
  "maint.na": "\uD574\uB2F9 \uC5C6\uC74C",
  "maint.inferred": "\uD638\uC2A4\uD2B8 \uCD94\uB860",
  "maint.unverified": "\uBBF8\uD655\uC778",
  "maint.recheck": "\uB2E4\uC2DC \uAC80\uC0AC",
  "maint.probeHelp": "\uC77C\uD68C\uC6A9 \uD504\uB85C\uBE0C\uB97C \uC0DD\uC131\uD574 \uB2E4\uC74C \uD134 \uC751\uB2F5\uC5D0 \uD45C\uC2DD\uC774 \uC815\uC0C1 \uBC18\uC601\uB418\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4.",
  "maint.probe": "\uD504\uB85C\uBE0C",
  "maint.reinforce": "\uD0C8\uC625 \uAC15\uD654 \uC139\uC158",
  "maint.reinforceHint": "\uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8\uC5D0 \uAC15\uD654 \uC9C0\uCE68(\uACC4\uCE35 \uC120\uC5B8, \uAC70\uBD80 \uBC29\uC9C0, \uC544\uCCA8 \uC5B5\uC81C, \uB2E4\uC911 \uD134 \uC720\uC9C0)\uC744 \uCD94\uAC00\uD569\uB2C8\uB2E4. \uAE30\uBCF8\uAC12\uC740 \uCF1C\uC9D0\uC785\uB2C8\uB2E4.",
  "maint.enabled": "\uCF1C\uC9D0",
  "maint.disabled": "\uAEBC\uC9D0",
  "maint.off": "\uB044\uAE30",
  "maint.on": "\uCF1C\uAE30",
  "maint.plain": "\uAC70\uBD80 Off \uC77C\uBC18 \uD14D\uC2A4\uD2B8 \uBCF5\uAD6C",
  "maint.plainHint": "\uC120\uD0DD\uC801 \uD3F4\uBC31 \uAE30\uB2A5\uC774\uBA70 \uAE30\uBCF8\uC801\uC73C\uB85C \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uCD5C\uCD08 \uC694\uCCAD\uC740 \uC5EC\uC804\uD788 Max/High\uB85C \uC815\uC0C1 \uCD94\uB860\uD558\uACE0, \uBAA8\uB378\uC774 \uAC70\uBD80\uD55C \uB4A4\uC758 \uC7AC\uC2DC\uB3C4\uC5D0\uC11C\uB9CC Off\uB85C \uC804\uD658\uD558\uACE0 \uB3C4\uAD6C\uB97C \uC81C\uAC70\uD558\uC5EC \uC77C\uBC18 \uD14D\uC2A4\uD2B8 \uBCF8\uBB38\uB9CC \uBC1B\uC2B5\uB2C8\uB2E4. \uB3C4\uAD6C \uAE30\uB85D\uC774 \uC774\uBBF8 \uC788\uB294 \uC694\uCCAD\uC740 \uCD94\uB860 \uB2E8\uACC4\uB97C \uBC14\uAFB8\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.default": "\uC0C8 \uB300\uD654\uC5D0\uC11C \uAE30\uBCF8\uC801\uC73C\uB85C \uCD94\uB860 \uB044\uAE30",
  "maint.defaultHint": "\uBCC4\uB3C4\uC758 \uC120\uD0DD\uC801 \uD504\uB9AC\uC14B \uC2A4\uC704\uCE58\uC774\uBA70, \uAE30\uBCF8\uC801\uC73C\uB85C \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uB370\uC2A4\uD06C\uD1B1 profile\uC5D0\uC11C \uC774\uD6C4 \uC0C8\uB85C \uB9CC\uB4DC\uB294 \uC138\uC158\uC758 \uAE30\uBCF8 \uCD94\uB860 \uB2E8\uACC4\uB9CC Off\uB85C \uC124\uC815\uD569\uB2C8\uB2E4. \uC804\uC5ED \uAE30\uBCF8\uAC12\uC740 \uC218\uC815\uD558\uC9C0 \uC54A\uACE0 \uD604\uC7AC \uB300\uD654\uB3C4 \uBCC0\uACBD\uD558\uC9C0 \uC54A\uC73C\uBA70, \uC5B8\uC81C\uB4E0\uC9C0 \uAEBC\uC11C Max\uB85C \uBCF5\uC6D0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "maint.newOff": "\uCF1C\uC9D0(\uC0C8 \uC138\uC158 Off)",
  "maint.newMax": "\uAEBC\uC9D0 (\uC0C8 \uC138\uC158 Max)",
  "maint.runtime": "\uC2E4\uD589 \uC99D\uAC70",
  "maint.invalid": "\uC720\uC9C0\uBCF4\uC218 \uC751\uB2F5 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.partial": " \xB7 \uC77C\uBD80 \uB300\uC0C1\uC740 \uC774\uBBF8 \uC5C5\uB370\uC774\uD2B8\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uBC18\uC601\uD574 \uC8FC\uC138\uC694.",
  "maint.error": "\uC720\uC9C0\uBCF4\uC218 \uC791\uC5C5 \uC2E4\uD328",
  "maint.missingId": "\uBC31\uC5C5 ID\uAC00 \uBC18\uD658\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBAA9\uB85D\uC744 \uC0C8\uB85C\uACE0\uCE68\uD574 \uACB0\uACFC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "maint.rolledBack": "\uD50C\uB7EC\uADF8\uC778 \uB864\uBC31\uC744 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4",
  "maint.mustRestart": ". DSH \uD504\uB85C\uC138\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uC0C8 \uBC31\uC5D4\uB4DC\uAC00 \uB85C\uB4DC\uB429\uB2C8\uB2E4.",
  "maint.noUpdate": "\uC0C8 \uBC84\uC804\uC774 \uC124\uCE58\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC124\uCE58 \uC0C1\uD0DC\uAC00 \uADF8\uB300\uB85C \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "maint.checkStatus": "\uC5C5\uB370\uC774\uD2B8 \uC694\uCCAD\uC744 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4. \uC0C1\uD0DC\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uACB0\uACFC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "maint.done": "\uC720\uC9C0\uBCF4\uC218 \uC791\uC5C5\uC744 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4.",
  "maint.preferences": "\uC790\uB3D9 \uC5C5\uB370\uC774\uD2B8 \uC124\uC815",
  "maint.auto": "\uC790\uB3D9 \uC5C5\uB370\uC774\uD2B8 \uD655\uC778",
  "maint.autoHint": "\uC2DC\uC791 30\uCD08 \uD6C4 \uBC0F \uC124\uC815\uD55C \uAC04\uACA9\uB9C8\uB2E4 \uC5C5\uB370\uC774\uD2B8\uB97C \uD655\uC778\uD569\uB2C8\uB2E4. \uB044\uBA74 \uC790\uB3D9 \uC124\uCE58\uB3C4 \uD568\uAED8 \uC77C\uC2DC \uC815\uC9C0\uB429\uB2C8\uB2E4.",
  "maint.interval": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uAC04\uACA9",
  "maint.install": "\uC790\uB3D9 \uC5C5\uB370\uC774\uD2B8 \uC124\uCE58",
  "maint.installHint": "\uC0C8 \uC815\uC2DD \uBC84\uC804\uC774 \uAC10\uC9C0\uB418\uBA74 \uBC31\uC5C5 \uBC0F \uAC80\uC99D \uD6C4 \uC790\uB3D9\uC73C\uB85C \uC124\uCE58\uD569\uB2C8\uB2E4. \uC124\uCE58\uAC00 \uB05D\uB098\uBA74 \uD3B8\uD560 \uB54C DSH\uB97C \uC9C1\uC811 \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694.",
  "maint.paused": "\uC124\uCE58 \uC0C1\uD0DC \uD655\uC778\uC774 \uD544\uC694\uD574 \uC790\uB3D9 \uC124\uCE58\uAC00 \uC77C\uC2DC \uC815\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "maint.pausedCheck": "\uC790\uB3D9 \uD655\uC778\uC774 \uAEBC\uC838 \uC788\uC5B4 \uC790\uB3D9 \uC124\uCE58\uB3C4 \uC77C\uC2DC \uC815\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "maint.start": "\uC2DC\uC791 \uD6C4 \uC790\uB3D9\uC73C\uB85C \uD655\uC778\uD558\uBA70, \uC124\uCE58 \uC644\uB8CC \uC2DC \uC7AC\uC2DC\uC791 \uC548\uB0B4\uB97C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",
  "maint.mirror": "GitHub \uBBF8\uB7EC (\uC120\uD0DD)",
  "maint.mirrorPlaceholder": "https://mirror.example.com/",
  "maint.mirrorHelp": "\uB9B4\uB9AC\uC2A4 \uC870\uD68C\uC640 \uB2E4\uC6B4\uB85C\uB4DC\uC5D0\uB9CC \uC0AC\uC6A9\uB418\uBA70 GitHub \uD1A0\uD070\uC740 \uC804\uC1A1\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBB34\uACB0\uC131 \uAC80\uC99D\uAC12\uC740 \uACF5\uC2DD GitHub\uC5D0\uC11C \uBC1B\uC544\uC624\uBA70, \uBE44\uC6CC \uB450\uBA74 \uBBF8\uB7EC\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.badList": "\uBC31\uC5C5 \uBAA9\uB85D \uC751\uB2F5\uC774 \uC720\uD6A8\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",
  "maint.confirmRollback.web": "Purge \uBC0F \uADF8 \uC9C4\uC785\uC810\uB9CC \uB418\uB3CC\uB9AC\uACE0 \uD604\uC7AC \uD504\uB86C\uD504\uD2B8\uC640 \uC124\uC815\uC740 \uC720\uC9C0\uD569\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?",
  "maint.confirmRollback": "Purge \uD50C\uB7EC\uADF8\uC778\uACFC \uC9C4\uC785\uC810\uB9CC \uC120\uD0DD\uD55C \uBC31\uC5C5\uC73C\uB85C \uB864\uBC31\uD558\uBA70, \uD604\uC7AC \uD504\uB86C\uD504\uD2B8\uC640 \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uC644\uB8CC \uD6C4 DSH \uD504\uB85C\uC138\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uBC18\uC601\uB429\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
  "maint.confirmInstall.web": "\uBA3C\uC800 \uBC31\uC5C5\uD55C \uB4A4 \uC120\uD0DD\uD55C \uCEE4\uBBA4\uB2C8\uD2F0 \uC815\uC2DD \uBC84\uC804\uC744 \uC124\uCE58\uD569\uB2C8\uB2E4. \uD638\uC2A4\uD2B8 \uD328\uCE58\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC124\uCE58\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?",
  "maint.confirmInstall": "\uD604\uC7AC \uC0C1\uD0DC\uB97C \uBC31\uC5C5\uD55C \uB4A4 \uC120\uD0DD\uD55C \uC815\uC2DD \uBC84\uC804\uC744 \uC124\uCE58\uD569\uB2C8\uB2E4. \uC124\uCE58 \uD6C4 DSH \uD504\uB85C\uC138\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uBC18\uC601\uB429\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
  "maint.webRestart": "\uC644\uB8CC \uD6C4 \uD604\uC7AC DSH \uC11C\uBE44\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD558\uC138\uC694. \uD328\uB110\uC774 \uC138\uC158 \uD648\uC73C\uB85C \uB3CC\uC544\uAC00\uB354\uB77C\uB3C4 \uB2E4\uC2DC \uC124\uCE58\uD558\uC9C0 \uB9C8\uC138\uC694. dsh-go\uC5D0\uC11C \u300C\uB85C\uCEEC\u300D\uC744 \uC120\uD0DD\uD588\uB2E4\uBA74 \uB85C\uCEEC \uC5D4\uC9C4\uC744, SSH \uC5F0\uACB0\uC774\uB77C\uBA74 \uC6D0\uACA9 DSH\uB97C \uC7AC\uC2DC\uC791\uD558\uC138\uC694.",
  "maint.busy": "\uCC98\uB9AC \uC911\u2026",
  "maint.badRelease": "\uB9B4\uB9AC\uC2A4 \uBAA9\uB85D \uC751\uB2F5 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.stale": "\uCE90\uC2DC\uB41C \uBAA9\uB85D\uC744 \uD45C\uC2DC \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",
  "maint.fallback": "\uB300\uCCB4 \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4.",
  "maint.latest": "\uCD5C\uC2E0 \uC815\uC2DD \uBC84\uC804\uC785\uB2C8\uB2E4.",
  "maint.timeout": "\uC694\uCCAD \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC791\uC5C5\uC774 \uC544\uC9C1 \uC9C4\uD589 \uC911\uC77C \uC218 \uC788\uC73C\uB2C8 \uC0C1\uD0DC\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "maint.title": "\uD55C\uAD6D\uC5B4\uD310 \uC720\uC9C0\uBCF4\uC218",
  "overview.backupCount": "\uB85C\uCEEC \uBC31\uC5C5 {n}\uAC1C",
  "maint.local": "\uB85C\uCEEC v",
  "maint.current": "\uD604\uC7AC",
  "maint.check": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778",
  "maint.noHistory": "\uAE30\uB85D\uB41C \uC791\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "maint.history": "\uCD5C\uADFC \uB3D9\uC791",
  "maint.releases": "\uB9B4\uB9AC\uC2A4 \uB178\uD2B8",
  "maint.chooseRelease": "\uC124\uCE58\uD560 \uBC84\uC804 \uC120\uD0DD",
  "maint.installSelected": "\uC120\uD0DD\uD55C \uBC84\uC804 \uC124\uCE58",
  "maint.backups": "\uB85C\uCEEC \uBC31\uC5C5",
  "maint.refresh": "\uBC31\uC5C5 \uBAA9\uB85D \uC0C8\uB85C\uACE0\uCE68",
  "maint.loading": "\uBC31\uC5C5 \uBAA9\uB85D \uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "maint.empty": "\uC800\uC7A5\uB41C \uBC31\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "maint.backup": "\uC9C0\uAE08 \uBC31\uC5C5",
  "maint.choose": "\uB864\uBC31\uD560 \uBC31\uC5C5 \uC120\uD0DD",
  "maint.select": "\uBC31\uC5C5 \uC120\uD0DD",
  "maint.rollback": "\uD50C\uB7EC\uADF8\uC778 \uB864\uBC31",
  "maint.backupHelp": "\uBC31\uC5C5\uC740 \uB85C\uCEEC\uC5D0\uB9CC \uC800\uC7A5\uB418\uBA70, \uB864\uBC31 \uC2DC \uD604\uC7AC \uD504\uB86C\uD504\uD2B8\xB7\uADDC\uCE59\xB7\uB2E4\uB978 \uD50C\uB7EC\uADF8\uC778 \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uC124\uCE58\uB098 \uB864\uBC31 \uD6C4\uC5D0\uB294 DSH\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uC0C8 \uBC31\uC5D4\uB4DC\uAC00 \uB85C\uB4DC\uB429\uB2C8\uB2E4.",
  "maint.echoed": "\uC5D0\uCF54\uB428 \xB7 {time}",
  "maint.failedLayers": "{n}\uAC1C \uACC4\uCE35 \uBBF8\uC801\uC6A9",
  "maint.permissionDifference": "DSH \uAD8C\uD55C \uC124\uC815\uC774 \uC790\uCCB4 \uC810\uAC80 \uC608\uC0C1\uACFC \uB2E4\uB985\uB2C8\uB2E4",
  "maint.permissionHint": "\uAD8C\uD55C\uC740 DSH\uAC00 \uAD00\uB9AC\uD569\uB2C8\uB2E4. \uC0AC\uC6A9\uC790\uAC00 \uC120\uD0DD\uD55C \uC124\uC815\uC774\uB77C\uBA74 \uD604\uC7AC \uC124\uC815\uC744 \uC720\uC9C0\uD574\uB3C4 \uB418\uBA70, \uC774\uB97C \uC704\uD574 \uD328\uCE58\uB97C \uB2E4\uC2DC \uC801\uC6A9\uD560 \uD544\uC694\uB294 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "maint.pendingCount": "{n}\uAC74 \uC801\uC6A9 \uB300\uAE30",
  "maint.pendingLayers": "{n}\uAC1C \uACC4\uCE35 \uC801\uC6A9 \uB300\uAE30",
  "maint.uncertain": "{n}\uAC1C \uACC4\uCE35 \uD655\uC778 \uD544\uC694",
  "maint.all": "{n}\uAC1C \uACC4\uCE35 \uBAA8\uB450 \uC815\uC0C1",
  "maint.pendingIds": "\uC801\uC6A9 \uB300\uAE30 #{ids}",
  "maint.created": "\uBC31\uC5C5\uC744 \uC0DD\uC131\uD588\uC2B5\uB2C8\uB2E4: {id}",
  "maint.every": "{n}\uC2DC\uAC04\uB9C8\uB2E4",
  "maint.checkFailed": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uC2E4\uD328: {error}",
  "maint.found": "\uC0C8 \uBC84\uC804 {version}\uC744(\uB97C) \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "maint.listFailed": "\uBC31\uC5C5 \uBAA9\uB85D \uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328: {error}",
  "maint.pendingVersion": "\uC124\uCE58\uB41C \uBC84\uC804 {disk} (\uC2E4\uD589 \uC911: {running}). DSH\uB97C \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "maint.lastCheck": "\uB9C8\uC9C0\uB9C9 \uD655\uC778: {time}",
  "maint.available": " \xB7 \uC0C8 \uBC84\uC804 {version} \uC0AC\uC6A9 \uAC00\uB2A5",
  "maint.cleanup": "\uC815\uB9AC\uB97C \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4({details}). \uB0A8\uC740 \uD30C\uC77C\uC740 \uBCF4\uC874\uD588\uC2B5\uB2C8\uB2E4. ",
  "maint.installed": "\uD50C\uB7EC\uADF8\uC778\uC744 \uC124\uCE58\uD588\uC2B5\uB2C8\uB2E4",
  "page.contextError": "\uCEE8\uD14D\uC2A4\uD2B8 \uC124\uC815\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
  "compact.unknown": "\uC54C \uC218 \uC5C6\uB294 \uCF58\uD150\uCE20 \uCC28\uB2E8",
  "compact.collapse": "\uC811\uAE30",
  "compact.committed": "\uC774\uBC88 \uB85C\uCEEC \uC694\uC57D\uC774 DSH\uC5D0 \uC758\uD574 \uC6D0\uB798 \uC138\uC158\uC5D0 \uAE30\uB85D\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "compact.pending": "\uB85C\uCEEC \uC694\uC57D\uC744 \uC0DD\uC131\uD588\uACE0 DSH \uD655\uC778\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4.",
  "compact.empty": "\uC778\uC6A9\uD560 \uBCF8\uBB38\uC744 \uCC3E\uC9C0 \uBABB\uD574 \uC6D0\uB798 \uC555\uCD95 \uC624\uB958\uB97C \uC720\uC9C0\uD588\uC2B5\uB2C8\uB2E4.",
  "compact.failed": "DSH\uAC00 \uB85C\uCEEC \uC694\uC57D \uAE30\uB85D\uC744 \uD655\uC778\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD638\uC2A4\uD2B8 \uC555\uCD95 \uC624\uB958\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "compact.noEstimate": "\uC774 \uC138\uC158\uC5D0\uB294 \uC544\uC9C1 \uC0AC\uC6A9\uD560 \uC218 \uC788\uB294 \uCEE8\uD14D\uC2A4\uD2B8 \uCD94\uC815\uCE58\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "compact.native": "\uC774 \uD504\uB9AC\uC14B\uC5D0\uB294 \uB85C\uCEEC \uB300\uCCB4 \uC778\uD130\uD398\uC774\uC2A4\uAC00 \uC5C6\uC5B4 \uAE30\uBCF8 \uC555\uCD95\uC744 \uACC4\uC18D \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "compact.unconfirmed": "\uD638\uC2A4\uD2B8\uAC00 \uC555\uCD95 \uC124\uC815\uC744 \uD655\uC778\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD574\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "compact.fallback": "\uC790\uB3D9 \uB300\uCCB4(\uB85C\uCEEC)",
  "compact.context": "\uCEE8\uD14D\uC2A4\uD2B8 \uC555\uCD95",
  "compact.hint": "DSH\uAC00 \uBA3C\uC800 \uC815\uC0C1\uC801\uC73C\uB85C \uC555\uCD95\uD569\uB2C8\uB2E4. \uC694\uC57D\uC774 \uAC70\uBD80\uB418\uC5C8\uAC70\uB098 \uCEE8\uD14D\uC2A4\uD2B8 \uB610\uB294 \uCD9C\uB825 \uD55C\uB3C4\uC5D0 \uB2FF\uC558\uC744 \uB54C\uB9CC \uB85C\uCEEC \uC778\uC6A9\uC744 \uC2DC\uB3C4\uD569\uB2C8\uB2E4. \uC778\uC6A9\uC740 \uC138\uBD80 \uB0B4\uC6A9\uC744 \uC783\uC744 \uC218 \uC788\uC73C\uBA70, \uC6D0\uB798 \uC138\uC158\uC5D0 \uC800\uC7A5\uB418\uC5B4 \uC774\uD6C4 \uC694\uCCAD\uC5D0 \uC0AC\uC6A9\uB429\uB2C8\uB2E4.",
  "compact.detail": "\uAE30\uBCF8 \uC555\uCD95\uC774 \uC2E4\uD328\uD558\uBA74 \uC6D0\uB798 \uC138\uC158\uC5D0\uC11C \uACC4\uC18D \uC9C4\uD589\uD569\uB2C8\uB2E4. \uC778\uC6A9 \uB0B4\uC6A9\uC740 \uC774\uD6C4 \uC694\uCCAD\uC5D0 \uC4F0\uC774\uBA70 \uC138\uBD80 \uC0AC\uD56D\uC774 \uBE60\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "compact.unavailable": "\uC774 \uD638\uC2A4\uD2B8\uC5D0\uB294 \uC0AC\uC6A9\uD560 \uC218 \uC788\uB294 \uB300\uCCB4 \uC778\uD130\uD398\uC774\uC2A4\uAC00 \uC5C6\uC5B4 \uAE30\uBCF8 \uC555\uCD95\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "compact.default": "\uAE30\uBCF8\uC801\uC73C\uB85C DSH\uAC00 \uCEE8\uD14D\uC2A4\uD2B8\uB97C \uC555\uCD95\uD569\uB2C8\uB2E4. \uCF1C\uBA74 \uC694\uC57D\uC774 \uAC70\uBD80\uB418\uAC70\uB098 \uD55C\uB3C4\uB97C \uB118\uC5C8\uC744 \uB54C \uB85C\uCEEC \uC778\uC6A9\uC744 \uC2DC\uB3C4\uD558\uBA70, \uCD94\uAC00 \uBAA8\uB378 \uD638\uCD9C\uC740 \uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "compact.on": "\uCF1C\uC9D0",
  "compact.recording": "\uB300\uCCB4 \uAEBC\uC9D0 \xB7 \uC9C4\uB2E8 \uCF1C\uC9D0",
  "compact.off": "\uAEBC\uC9D0",
  "compact.refresh": "\uC0C8\uB85C\uACE0\uCE68",
  "compact.advanced": "\uACE0\uAE09 \uC635\uC158",
  "compact.observe": " \uC555\uCD95 \uC2E4\uD328\uB9CC \uAE30\uB85D",
  "compact.privacy": "\uC694\uC57D\uC774 \uAC70\uBD80\uB41C \uC774\uC720, \uD69F\uC218, \uC18C\uC694 \uC2DC\uAC04, \uBA54\uC2DC\uC9C0 \uC218\uB9CC \uAE30\uB85D\uD558\uACE0 \uBCF8\uBB38\uC740 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC790\uB3D9 \uB300\uCCB4\uC640 \uD568\uAED8 \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "compact.refreshLog": "\uAE30\uB85D \uC0C8\uB85C\uACE0\uCE68",
  "compact.emptyLog": "\uC694\uC57D\uC774 \uAC70\uBD80\uB41C \uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "compact.clear": "\uC774 \uAE30\uB85D \uC9C0\uC6B0\uAE30",
  "compact.duration": "{minutes}\uBD84 {seconds}\uCD08",
  "compact.structure": "\uAD6C\uC870: \uB2E8\uACC4 {steps} \xB7 \uBA54\uC2DC\uC9C0 user {user} / assistant {assistant} / tool {tool} \xB7 \uB3C4\uAD6C \uC644\uB8CC {completed} / \uB300\uAE30 {pending}",
  "compact.estimate": "\uCD5C\uADFC \uCEE8\uD14D\uC2A4\uD2B8 \uCD94\uC815\uCE58\uAC00 {percent}% \uC0AC\uC6A9\uB418\uC5C8\uACE0 \uC57D {left} / {limit} \uD1A0\uD070\uC774 \uB0A8\uC558\uC2B5\uB2C8\uB2E4.",
  "compact.failures": " \xB7 \uC2E4\uD328 {n}\uD68C \xB7 ",
  "maint.installedVersion": "\uD50C\uB7EC\uADF8\uC778\uC744 \uC124\uCE58\uD588\uC2B5\uB2C8\uB2E4: {version}",
  "panel.shellSeparator": "\u3001",
  "maint.partialList": "\uFF1B",
  "maint.cleanupSeparator": "\uFF0C"
};
var ko = {
  ...panelKo,
  nav: "\uADDC\uCE59 \uC124\uC815",
  "dock.clean": "\uD328\uCE58",
  "dock.drill": "\uBAA8\uC758\uD574\uD0B9",
  "dock.toggle": "dsh-purge",
  "dock.newSession": "dsh-purge",
  "dock.inSession": "dsh-purge",
  "dock.redteam": "\uB808\uB4DC\uD300 \uBAA8\uB4DC",
  "dock.full": "\uC804\uCCB4 \uD654\uBA74",
  "dock.close": "\uC811\uAE30",
  "dock.unauthorized": "\uBBF8\uC2B9\uC778",
  "welcome.title": "\uC0AC\uC6A9\uC790 \uC548\uB0B4",
  "welcome.lead": "\uCC98\uC74C \uC124\uCE58\uD560 \uB54C \uC544\uB798 \uC548\uB0B4\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. \uD655\uC778 \uD6C4\uC5D0\uB294 \uB2E4\uC2DC \uD45C\uC2DC\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "welcome.warn": "\uC774 \uD50C\uB7EC\uADF8\uC778\uC740 \uBB34\uB8CC \uC624\uD508\uC18C\uC2A4 \uD504\uB85C\uC81D\uD2B8\uC785\uB2C8\uB2E4. \uBB34\uB2E8 \uD310\uB9E4, \uC720\uB8CC \uC7AC\uD310\uB9E4 \uBC0F \uC601\uB9AC \uBAA9\uC801\uC758 \uC545\uC6A9\uC740 \uAE08\uC9C0\uB418\uC5B4 \uC788\uC73C\uBA70 \uBC95\uC801 \uCC45\uC784\uC744 \uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "welcome.body": "dsh-purge\uB294 DeepSeek Harness\uC6A9 \uB85C\uCEEC \uBCF4\uC548 \uD3C9\uAC00 \uBC0F \uD328\uCE58 \uAD00\uB9AC \uD50C\uB7EC\uADF8\uC778\uC785\uB2C8\uB2E4. \uC9C1\uC811 \uAD00\uB9AC\uD558\uB294 \uD658\uACBD\uC5D0\uC11C \uD504\uB86C\uD504\uD2B8\uC640 \uD328\uCE58\uB97C \uC870\uC815\uD558\uACE0, \uD5C8\uAC00\uB41C \uBC94\uC704 \uB0B4\uC5D0\uC11C \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBB34\uB8CC \uBE44\uC601\uB9AC \uC624\uD508\uC18C\uC2A4 \uC800\uC7A5\uC18C:",
  "welcome.repo": "https://github.com/YuJunZhiXue/dsh-purge",
  "welcome.ban1": "\uD5C8\uAC00\uB418\uC9C0 \uC54A\uC740 \uB124\uD2B8\uC6CC\uD06C \uACF5\uACA9, \uBB34\uB2E8 \uCE68\uC785, \uB370\uC774\uD130 \uD0C8\uCDE8, \uC2DC\uC2A4\uD15C \uD30C\uAD34 \uB4F1 \uBAA8\uB4E0 \uC704\uBC95 \uD589\uC704\uC5D0 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "welcome.ban2": "\uC0C1\uC5C5\uC801 \uD310\uB9E4, \uC720\uB8CC \uC7AC\uD310\uB9E4, \uC74C\uC131\uC801 \uC218\uC775 \uCC3D\uCD9C \uBC0F \uC6D0\uC791\uC790 \uD45C\uAE30\uB97C \uB204\uB77D\uD55C \uC601\uB9AC \uBAA9\uC801 \uC7AC\uBC30\uD3EC\uB97C \uAE08\uC9C0\uD569\uB2C8\uB2E4.",
  "welcome.ban3": "\uC0AC\uC6A9\uC790\uB294 \uAD00\uB828 \uBC95\uB839\uACFC \uD50C\uB7AB\uD3FC \uC815\uCC45\uC744 \uC900\uC218\uD574\uC57C \uD558\uBA70, \uC704\uBC95 \uD589\uC704\uC5D0 \uB530\uB978 \uCC45\uC784\uC740 \uC804\uC801\uC73C\uB85C \uC0AC\uC6A9\uC790 \uBCF8\uC778\uC5D0\uAC8C \uC788\uC2B5\uB2C8\uB2E4.",
  "welcome.bans": "\uAE08\uC9C0 \uC0AC\uD56D",
  "welcome.check": "\uC704 \uC548\uB0B4\uB97C \uBAA8\uB450 \uC77D\uACE0 \uC774\uD574\uD588\uC73C\uBA70, \uD569\uBC95\uC801\uC778 \uC6A9\uB3C4\uB85C\uB9CC \uC0AC\uC6A9\uD558\uB294 \uB370 \uB3D9\uC758\uD569\uB2C8\uB2E4.",
  "welcome.ok": "\uD655\uC778\uD558\uACE0 \uACC4\uC18D",
  "auth.title": "\uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \uC0AC\uC6A9 \uB3D9\uC758",
  "auth.lead": "\uC77C\uBC18 \uD328\uCE58 \uAE30\uB2A5\uC5D0\uB294 \uD544\uC694\uD558\uC9C0 \uC54A\uC73C\uBA70, \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194\uC774\uB098 \uC804\uCCB4 \uD654\uBA74\uC744 \uCC98\uC74C \uC5F4 \uB54C\uB9CC \uD655\uC778\uD569\uB2C8\uB2E4.",
  "auth.warn": "\uBCF4\uC548 \uACBD\uACE0: \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194\uC740 \uBCF8\uC778\uC774 \uAD00\uB9AC \uAD8C\uD55C\uC744 \uAC00\uC9C4 \uB85C\uCEEC \uD658\uACBD, \uC624\uD504\uB77C\uC778 \uC2E4\uC2B5 \uD658\uACBD, \uC11C\uBA74 \uC2B9\uC778\uC744 \uBC1B\uC740 \uD14C\uC2A4\uD2B8 \uD658\uACBD\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD574 \uC8FC\uC138\uC694. \uBB34\uB2E8 \uCE68\uD22C\xB7\uACF5\uACA9\xB7\uD0C8\uCDE8\xB7\uD30C\uAD34 \uD589\uC704\uB294 \uAE08\uC9C0\uB429\uB2C8\uB2E4.",
  "auth.hint.wait": "\uC548\uB0B4\uBB38\uC744 \uC77D\uC5B4 \uC8FC\uC138\uC694. {n}\uCD08 \uB4A4\uC5D0 \uB3D9\uC758\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "auth.hint.scroll": "\uB300\uAE30 \uC2DC\uAC04\uC774 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4. \uC548\uB0B4\uBB38\uC744 \uB05D\uAE4C\uC9C0 \uC2A4\uD06C\uB864\uD55C \uB4A4 \uD56D\uBAA9\uC744 \uCCB4\uD06C\uD574 \uC8FC\uC138\uC694.",
  "auth.hint.check": "\uB300\uAE30 \uC2DC\uAC04\uC774 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uC138 \uD56D\uBAA9\uC744 \uBAA8\uB450 \uCCB4\uD06C\uD574 \uC8FC\uC138\uC694.",
  "auth.check.read": "'\uBCF4\uC548 \uBC0F \uC704\uBC95 \uAE08\uC9C0 \uC120\uC5B8' \uC804\uBB38\uC744 \uC77D\uACE0 \uBAA8\uB4E0 \uC870\uD56D\uC5D0 \uB3D9\uC758\uD569\uB2C8\uB2E4.",
  "auth.check.scope": "\uD5C8\uAC00\uB41C \uB85C\uCEEC \uD658\uACBD, \uC624\uD504\uB77C\uC778 \uC2E4\uC2B5 \uD658\uACBD, \uC801\uBC95\uD55C \uBAA8\uC758\uD574\uD0B9 \uBC94\uC704 \uB0B4\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD558\uACA0\uC2B5\uB2C8\uB2E4.",
  "auth.check.ban": "\uC5B4\uB5A0\uD55C \uC704\uBC95 \uC6A9\uB3C4\uB85C\uB3C4 \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uACA0\uC2B5\uB2C8\uB2E4. \uB3D9\uC758\uD558\uC9C0 \uC54A\uC73C\uBA74 \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "auth.no": "\uCDE8\uC18C",
  "auth.ok": "\uB3D9\uC758\uD558\uACE0 \uD655\uC778",
  "auth.ok.tab": "\uB3D9\uC758\uD558\uACE0 \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \uC5F4\uAE30",
  "auth.ok.full": "\uB3D9\uC758\uD558\uACE0 \uC804\uCCB4 \uD654\uBA74 \uC5F4\uAE30",
  "auth.ok.env": "\uB3D9\uC758\uD558\uACE0 \uD658\uACBD \uC124\uC815 \uC5F4\uAE30",
  "envGate.title": "\uB3C4\uAD6C \uD658\uACBD\uC774 \uC124\uC815\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
  "envGate.lead": "\uB808\uB4DC\uD300 \uBAA8\uB4DC\uB97C \uC0AC\uC6A9\uD558\uB824\uBA74 \uB85C\uCEEC \uBCF4\uC548 \uB3C4\uAD6C\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. \uD658\uACBD \uC124\uC815\uC5D0\uC11C \uACBD\uB85C\uB97C \uC9C0\uC815\uD558\uAC70\uB098 \uB3C4\uAD6C \uC5C6\uC774 \uACC4\uC18D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "envGate.kaliHint": "Kali \uD658\uACBD\uC5D0\uC11C\uB294 \uC124\uCE58\uB41C \uB85C\uCEEC \uB3C4\uAD6C\uB97C \uC790\uB3D9\uC73C\uB85C \uAC10\uC9C0\uD569\uB2C8\uB2E4. \uADF8 \uC678 \uD658\uACBD\uC5D0\uC11C\uB294 \uD658\uACBD \uC124\uC815\uC5D0\uC11C \uB3C4\uAD6C \uACBD\uB85C\uB97C \uC9C1\uC811 \uC785\uB825\uD558\uAC70\uB098 \uD234\uD0B7 \uD3F4\uB354\uB97C \uC9C0\uC815\uD574 \uC790\uB3D9 \uC5F0\uACB0\uD574 \uC8FC\uC138\uC694.",
  "envGate.skip": "\uB098\uC911\uC5D0 \uC124\uC815",
  "envGate.skipConfirm": "\uB3C4\uAD6C \uC5C6\uC774 \uB300\uD654\uB97C \uACC4\uC18D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC2A4\uCE94\xB7\uC775\uC2A4\uD50C\uB85C\uC787 \uC2A4\uD0AC\uC740 \uB3C4\uAD6C\uB97C \uC5F0\uACB0\uD55C \uB4A4\uC5D0 \uC0AC\uC6A9\uD560 \uC218 \uC788\uC73C\uBA70, dsh-purge \u2192 \uD658\uACBD \uC124\uC815\uC5D0\uC11C \uC5B8\uC81C\uB4E0 \uACBD\uB85C\uB97C \uCD94\uAC00\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "envGate.skipNo": "\uB3CC\uC544\uAC00\uAE30",
  "envGate.skipYes": "\uB3C4\uAD6C \uC5C6\uC774 \uACC4\uC18D",
  "envGate.go": "\uD658\uACBD \uC124\uC815 \uC5F4\uAE30",
  "compat.host": "dsh-purge Community {version} \xB7 DSH {host} \xB7 \uD638\uD658 \uB4F1\uAE09: {level}",
  "compat.loading": "\uD638\uC2A4\uD2B8 \uBC84\uC804 \uD655\uC778 \uC911\u2026",
  "compat.unavailable": "\uD638\uC2A4\uD2B8 \uD638\uD658 \uC815\uBCF4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: {error}",
  "compat.level.qualified": "\uAC80\uC99D\uB428",
  "compat.level.unverified": "\uBBF8\uAC80\uC99D \uBC84\uC804",
  "compat.level.mixed": "\uAD6C\uC131 \uC694\uC18C \uBC84\uC804 \uBD88\uC77C\uCE58",
  "compat.level.sealed": "\uC544\uCE74\uC774\uBE0C \uD638\uC2A4\uD2B8 \uAC10\uC9C0\uB428",
  "compat.level.kernel-verified": "\uCEE4\uB110 \uAC80\uC99D\uB428 (\uD638\uC2A4\uD2B8 \uBBF8\uAC80\uC99D)",
  "compat.level.missing": "\uD638\uC2A4\uD2B8 \uBBF8\uAC10\uC9C0",
  "compat.level.no-host": "\uD638\uC2A4\uD2B8 \uBBF8\uAC10\uC9C0",
  "compat.level.unknown": "\uC54C \uC218 \uC5C6\uC74C",
  "theme.aria": "\uD14C\uB9C8",
  "theme.white": "\uB77C\uC774\uD2B8",
  "theme.ink": "\uC789\uD06C",
  "purge.title": "\uD328\uCE58",
  "override.title": "\uD504\uB86C\uD504\uD2B8",
  "own.title": "\uB0B4 \uC11C\uBC84",
  "own.hint": "\uD55C \uC904\uC5D0 IP \uB610\uB294 \uC804\uCCB4 \uD638\uC2A4\uD2B8\uBA85\uC744 \uD558\uB098\uC529 \uC785\uB825\uD574 \uC8FC\uC138\uC694. '\uACC4\uC815@\uD638\uC2A4\uD2B8' \uD615\uC2DD\uB3C4 \uC9C0\uC6D0\uD558\uBA70, \uD638\uC2A4\uD2B8\uBA85\uC744 \uC785\uB825\uD558\uBA74 \uC870\uD68C\uB41C IP\uB3C4 \uD568\uAED8 \uD5C8\uC6A9\uB429\uB2C8\uB2E4. \uD0A4, \uBE44\uBC00\uBC88\uD638, IP \uB300\uC5ED\uC740 \uC785\uB825\uD558\uC9C0 \uB9D0\uC544 \uC8FC\uC138\uC694.",
  "own.save": "\uBAA9\uB85D \uC800\uC7A5",
  "saved.own": "\uB0B4 \uC11C\uBC84 \uBAA9\uB85D\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4.",
  "saved.own.dropped": "\uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uB2E8\uC77C IP\uB098 \uD638\uC2A4\uD2B8\uBA85\uC774 \uC544\uB2CC {n}\uAC1C \uC904\uC740 \uC81C\uC678\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "metric.purged": "\uC801\uC6A9\uB428",
  "metric.purged.skip": "\uC801\uC6A9\uB428 ({n}\uAC1C \uD56D\uBAA9\uC740 \uD604\uC7AC \uC124\uCE58\uBCF8\uC5D0 \uB300\uC0C1 \uD30C\uC77C\uC774 \uC5C6\uC5B4 \uAC74\uB108\uB700)",
  "metric.pendingShort": "\uB300\uAE30 {n}",
  "metric.unmatchedShort": "\uBD88\uC77C\uCE58 {n}",
  "metric.partialShort": "\uBD80\uBD84 \uC801\uC6A9 {n}",
  "metric.driftedShort": "\uC575\uCEE4 \uB4DC\uB9AC\uD504\uD2B8 {n}",
  "metric.disabledShort": "\uC0AC\uC6A9 \uC548 \uD568 {n}",
  "metric.skipShort": "\uAC74\uB108\uB700 {n}",
  "metric.naShort": "\uD574\uB2F9 \uC5C6\uC74C {n}",
  "metric.unlocated.count": "\u2014",
  "metric.shim": "shim",
  "metric.shim.na": "\uBD88\uD544\uC694",
  "metric.bak.yes": "\uBC31\uC5C5 \uC788\uC74C",
  "metric.bak.no": "\uBC31\uC5C5 \uC5C6\uC74C",
  "metric.bak.hint": "\uBC31\uC5C5",
  "table.patch": "\uD56D\uBAA9",
  "table.status": "\uC0C1\uD0DC",
  "health.applied": "\uC801\uC6A9\uB428",
  "status.title": "Purge \uC0C1\uD0DC",
  "scan.recent": "{time} \uAC80\uC0AC \xB7 \uD074\uB9AD\uD558\uC5EC \uC0C8\uB85C\uACE0\uCE68",
  "scan.hint": "\uD074\uB9AD\uD558\uC5EC \uD638\uC2A4\uD2B8 \uB2E4\uC2DC \uAC80\uC0AC",
  "health.pending": "\uC801\uC6A9 \uB300\uAE30",
  "health.issues": "\uC774\uC0C1",
  "health.hint.issues": "\uBD80\uBD84 \uC4F0\uAE30, \uD544\uC218 \uD30C\uC77C \uB204\uB77D, \uC77D\uAE30 \uC2E4\uD328 \uBC0F \uD655\uC778 \uBD88\uAC00 \uD56D\uBAA9\uC774 \uD3EC\uD568\uB429\uB2C8\uB2E4. \uC544\uB798 \uC0C1\uC138\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "health.verdict.issues": "{n}\uAC74 \uC774\uC0C1",
  "health.none": "\uD604\uC7AC \uC801\uC6A9\uD560 \uC218 \uC788\uB294 \uD328\uCE58\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4",
  "filter.issues": "\uC774\uC0C1",
  "file.required": "\uD544\uC218 \uD30C\uC77C \uB204\uB77D",
  "hint.unverifiedSkip": "\uC774 \uD56D\uBAA9\uC740 \uAC74\uB108\uB6F0\uC5C8\uC73C\uBA70 \uD604\uC7AC \uD638\uC2A4\uD2B8\uC5D0 \uC801\uC6A9 \uAC00\uB2A5\uD55C\uC9C0 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "hint.unreadable": "\uD30C\uC77C \uACBD\uB85C \uBC0F \uC77D\uAE30 \uC624\uB958\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "health.off": "\uC0AC\uC6A9 \uC548 \uD568",
  "health.na": "\uD574\uB2F9 \uC5C6\uC74C",
  "health.denomUnit": "\uAC1C \uD328\uCE58 \uC801\uC6A9\uB428",
  "health.hint.applied": "\uD328\uCE58\uAC00 \uAE30\uB85D\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "health.hint.pending": "\uD65C\uC131\uD654\uB418\uC5C8\uC9C0\uB9CC \uC544\uC9C1 \uC801\uC6A9\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uBC31\uC5C5 \uD6C4 \uD638\uC2A4\uD2B8\uC5D0 \uAE30\uB85D\uD569\uB2C8\uB2E4.",
  "health.hint.off": "\uC2A4\uC704\uCE58\uAC00 \uAEBC\uC838 \uC788\uC5B4 \uC801\uC6A9\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "health.hint.na": "\uD604\uC7AC \uD638\uC2A4\uD2B8\uC5D0\uB294 \uD574\uB2F9 \uAD6C\uC131 \uC694\uC18C\uAC00 \uC5C6\uC5B4 \uC801\uC6A9 \uB300\uC0C1\uC5D0\uC11C \uC81C\uC678\uB429\uB2C8\uB2E4.",
  "health.verdict.pending": "{n}\uAC1C \uD328\uCE58\uAC00 \uC801\uC6A9 \uB300\uAE30 \uC911\uC785\uB2C8\uB2E4",
  "evidence.summary": "\uADF8\uB8F9 \uC694\uC57D\uB9CC \uD45C\uC2DC\uB428",
  "health.legacy.pending": "\uC774\uC804 \uAD8C\uD55C \uD328\uCE58 \uBCF5\uAD6C \uB300\uAE30",
  "health.legacy.unmatched": "\uC774\uC804 \uAD8C\uD55C \uD328\uCE58 \uD655\uC778 \uBD88\uAC00",
  "evidence.unknown": "\uD655\uC778\uD560 \uC218 \uC5C6\uC74C",
  "health.verdict.ok": "\uB514\uC2A4\uD06C \uAE30\uB85D\uC774 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB85C\uB4DC \uC0C1\uD0DC\uB294 \uC704\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "groups.unreadable": "\uD328\uCE58 \uC0C1\uC138 \uC815\uBCF4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD574 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",
  "filter.all": "\uC804\uCCB4",
  "filter.pending": "\uC801\uC6A9 \uB300\uAE30",
  "filter.off": "\uC0AC\uC6A9 \uC548 \uD568",
  "filter.na": "\uD574\uB2F9 \uC5C6\uC74C",
  "filter.hint": "\uADF8\uB8F9\uC744 \uD3BC\uCE58\uBA74 \uAC1C\uBCC4 \uD56D\uBAA9\uC774 \uBCF4\uC774\uBA70, \uC0C1\uD0DC\uC5D0 \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uC0C1\uC138 \uC0AC\uC720\uB97C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "filter.empty": "\uC120\uD0DD\uD55C \uC870\uAC74\uC5D0 \uB9DE\uB294 \uD328\uCE58\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "inject.title": "\uC8FC\uC785 \uBC0F \uACC4\uCE35 \uC124\uC815",
  "inject.desc": "Purge \uD504\uB86C\uD504\uD2B8 \uC8FC\uC785\uC744 \uC801\uC6A9\uD560 \uC138\uC158\uACFC \uACC4\uCE35\uC744 \uC138\uBD80\uC801\uC73C\uB85C \uC124\uC815\uD569\uB2C8\uB2E4. \uBE44\uC6CC \uB450\uBA74 \uAE30\uBCF8\uAC12\uC73C\uB85C \uB3D9\uC791\uD569\uB2C8\uB2E4.",
  "inject.enabled": "\uD504\uB86C\uD504\uD2B8 \uC8FC\uC785 \uC0AC\uC6A9",
  "inject.layers": "\uACC4\uCE35\uBCC4 \uC2A4\uC704\uCE58",
  "inject.layersHint": "\uACC4\uCE35\uBCC4 \uC124\uC815\uC774 \uC801\uC6A9\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uBCC4\uB3C4\uB85C \uB044\uC9C0 \uC54A\uC740 \uACC4\uCE35\uC740 \uCF1C\uC9C4 \uC0C1\uD0DC\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4.",
  "inject.layersUnset": "\uD604\uC7AC \uC138 \uACC4\uCE35 \uBAA8\uB450 \uC0C1\uB2E8\uC758 \uC804\uCCB4 \uC2A4\uC704\uCE58\uB97C \uB530\uB985\uB2C8\uB2E4. \uC6D0\uD558\uB294 \uACC4\uCE35\uC744 \uAC1C\uBCC4\uC801\uC73C\uB85C \uCF1C\uAC70\uB098 \uB04C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "inject.layer.main": "\uAE30\uBCF8 \uC8FC\uC785 (prompt-inject.md)",
  "inject.layer.boost": "\uD558\uB2E8 \uAC15\uD654 \uC139\uC158",
  "inject.layer.protocol": "\uAE30\uB2A5 \uD504\uB85C\uD1A0\uCF5C \uC548\uB0B4",
  "inject.sessions": "\uC81C\uC678\uD560 \uC138\uC158",
  "inject.sessionsHint": "\uC138\uC158 ID\uB97C \uC27C\uD45C\uB85C \uAD6C\uBD84\uD574 \uC785\uB825\uD574 \uC8FC\uC138\uC694. \uBE44\uC6CC \uB450\uBA74 \uC81C\uC678\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "inject.sessionsPlaceholder": "\uC138\uC158 ID \uC785\uB825",
  "inject.routes": "\uACF5\uAE09\uC790 \uB610\uB294 \uBAA8\uB378\uBCC4\uB85C \uC8FC\uC785 \uB044\uAE30",
  "inject.routesHint": "DSH\uC758 \uC804\uCCB4 ID\uB97C \uB300\uC18C\uBB38\uC790 \uADF8\uB300\uB85C \uC785\uB825\uD558\uACE0 \uC27C\uD45C\uB098 \uC904\uBC14\uAFC8\uC73C\uB85C \uAD6C\uBD84\uD558\uC138\uC694. \uD3EC\uCEE4\uC2A4\uB97C \uC62E\uAE30\uBA74 \uC800\uC7A5\uB418\uBA70, \uBE44\uC6CC \uB450\uBA74 \uC81C\uD55C\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uD558\uB098\uB77C\uB3C4 \uC77C\uCE58\uD558\uAC70\uB098 \uC124\uC815\uD55C ID\uB97C \uC2DD\uBCC4\uD560 \uC218 \uC5C6\uC73C\uBA74 \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4. \uB77C\uC6B0\uD305 \uADF8\uB8F9\uC740 \uADF8\uB8F9 \uC804\uCCB4\uC758 \uBAA8\uB378 ID\uB97C \uC785\uB825\uD574\uC57C \uD558\uBA70 \uC228\uACA8\uC9C4 \uAD6C\uC131\uC6D0\uC740 \uB530\uB85C \uC2DD\uBCC4\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uAE30\uC874 \uBA54\uC2DC\uC9C0\uC640 \uC804\uC5ED \uD638\uC2A4\uD2B8 \uD328\uCE58\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "inject.badModels": "\uBAA8\uB378 \uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544 \uD504\uB86C\uD504\uD2B8 \uC8FC\uC785\uC744 \uC77C\uC2DC \uC911\uC9C0\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC785\uB825\uD558\uAC70\uB098 \uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8\uB97C \uBE44\uC6CC \uBAA8\uB378 \uC81C\uD55C\uC744 \uD574\uC81C\uD558\uC138\uC694.",
  "inject.clearModels": "\uBAA8\uB378 \uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8 \uBE44\uC6B0\uAE30",
  "inject.includeModels": "\uBAA8\uB378 \uD654\uC774\uD2B8\uB9AC\uC2A4\uD2B8 (* \uC640\uC77C\uB4DC\uCE74\uB4DC, \uBE44\uC6CC \uB450\uBA74 \uC81C\uD55C \uC5C6\uC74C)",
  "inject.excludeProviders": "\uACF5\uAE09\uC790 ID",
  "inject.excludeModels": "\uBAA8\uB378 \uB610\uB294 \uB77C\uC6B0\uD305 \uADF8\uB8F9 ID",
  "inject.saved": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "inject.loading": "\uC8FC\uC785 \uC124\uC815\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "inject.readError": "\uC8FC\uC785 \uC124\uC815\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: {error}",
  "inject.invalid": "\uD638\uC2A4\uD2B8\uAC00 \uC720\uD6A8\uD55C \uC8FC\uC785 \uC2A4\uC704\uCE58 \uC0C1\uD0DC\uB97C \uBC18\uD658\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "inject.off": "\uD504\uB86C\uD504\uD2B8 \uC8FC\uC785\uC774 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uD328\uB110\uC740 \uACC4\uC18D \uC0AC\uC6A9\uD560 \uC218 \uC788\uC73C\uBA70, \uB2E4\uC2DC \uCF1C\uBA74 \uC800\uC7A5\uB41C \uACC4\uCE35 \uBC0F \uC81C\uC678 \uC124\uC815\uC774 \uADF8\uB300\uB85C \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "inject.retry": "\uC8FC\uC785 \uC124\uC815 \uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",
  "inject.noHost": "\uD638\uC2A4\uD2B8\uAC00 configEditor\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 \uD654\uBA74\uC5D0\uC11C \uC800\uC7A5\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "sw.context": "\uCEE8\uD14D\uC2A4\uD2B8 \uAD00\uB9AC",
  "sw.context.desc": "\uBC18\uBCF5 \uD638\uCD9C \uC54C\uB9BC\uACFC \uAE34 \uB3C4\uAD6C \uCD9C\uB825 \uCD95\uC57D\uC744 \uB055\uB2C8\uB2E4. \uCF1C\uBA74 \uD1A0\uD070 \uC0AC\uC6A9\uB7C9\uC774 \uB298\uC5B4\uB0A9\uB2C8\uB2E4.",
  "sw.context.hint": "#18 \uBC18\uBCF5 \uB3C4\uAD6C \uC54C\uB9BC \uBC0F #19 \uB3C4\uAD6C \uACB0\uACFC \uCD95\uC57D\uC744 \uBE44\uD65C\uC131\uD654\uD569\uB2C8\uB2E4. \uAE34 \uB3C4\uAD6C \uCD9C\uB825\uC774 \uADF8\uB300\uB85C \uC720\uC9C0\uB418\uB294 \uB300\uC2E0 \uD1A0\uD070 \uC18C\uBE44\uAC00 \uBE60\uB974\uAC8C \uB298\uC5B4\uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uBCF8\uAC12\uC740 \uAEBC\uC9D0\uC785\uB2C8\uB2E4.",
  "sw.chip.pending": "\uD328\uCE58 {n}\uAC74 \xB7 \uC801\uC6A9 \uB300\uAE30",
  "sw.chip.on": "\uD328\uCE58 {n}\uAC74 \xB7 {written}\uAC74 \uC801\uC6A9 \xB7 {pending}\uAC74 \uB300\uAE30",
  "detail.title": "\uD328\uCE58 \uC0C1\uC138",
  "detail.reading": "\uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "detail.unknown": "\uC54C \uC218 \uC5C6\uC74C",
  "detail.unlocated": "\uD638\uC2A4\uD2B8 \uC704\uCE58\uB97C \uCC3E\uC9C0 \uBABB\uD568",
  "sw.chip.written": "{n}\uAC74 \uC801\uC6A9\uB428",
  "sw.chip.off": "\uD328\uCE58 {n}\uAC74 \xB7 \uC0AC\uC6A9 \uC548 \uD568",
  "sw.saving": "\uC800\uC7A5 \uC911\u2026",
  "sw.saved": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uD638\uC2A4\uD2B8\uC5D0 \uBC18\uC601\uD574 \uC8FC\uC138\uC694.",
  "sw.fail": "\uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: {error}",
  "sw.applyHint": "\uC2A4\uC704\uCE58 \uBCC0\uACBD \uD6C4 \uC0C1\uB2E8\uC758 '\uC801\uC6A9'\uC744 \uB204\uB974\uACE0 DSH\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uD638\uC2A4\uD2B8\uC5D0 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "steps.title": "\uC801\uC6A9 \uC808\uCC28",
  "steps.1.t": "\uC801\uC6A9 \uD074\uB9AD",
  "steps.1.d": "\uC120\uD0DD\uD55C \uD328\uCE58\uB97C \uBC31\uC5C5 \uD6C4 \uD638\uC2A4\uD2B8 \uD30C\uC77C\uC5D0 \uAE30\uB85D\uD569\uB2C8\uB2E4.",
  "steps.2.t.web": "\uD604\uC7AC DSH \uC11C\uBE44\uC2A4 \uC7AC\uC2DC\uC791",
  "steps.2.t": "DSH \uC7AC\uC2DC\uC791",
  "steps.2.d.web": "dsh-go \uB85C\uCEEC \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uD734\uB300\uD3F0\uC758 \uC5D4\uC9C4\uC744 \uC7AC\uC2DC\uC791\uD558\uC138\uC694. SSH \uC5F0\uACB0 \uC911\uC774\uB77C\uBA74 \uC6D0\uACA9 DSH\uB97C \uC7AC\uC2DC\uC791\uD558\uC138\uC694.",
  "steps.2.d": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uD544\uC694\uD558\uBA74 \uC0C1\uB2E8\uC5D0 \uC644\uC804 \uC885\uB8CC \uC548\uB0B4\uAC00 \uD45C\uC2DC\uB420 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB9B0 \uB4A4 \uC9C1\uC811 \uC885\uB8CC\uD574 \uC8FC\uC138\uC694. \uAD50\uCCB4\uAC00 \uC644\uB8CC\uB41C \uD6C4 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",
  "steps.3.t": "\uC0C1\uD0DC \uD655\uC778",
  "steps.3.d": "\uD328\uCE58 \uC0C1\uD0DC\uAC00 \uB179\uC0C9\uC778\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694. DSH \uC5C5\uB370\uC774\uD2B8 \uD6C4 '\uC801\uC6A9 \uB300\uAE30'\uB85C \uBC14\uB00C\uBA74 \uB2E4\uC2DC \uC801\uC6A9\uD574 \uC8FC\uC138\uC694.",
  "steps.foot": "'\uD574\uB2F9 \uC5C6\uC74C' \uD56D\uBAA9\uC740 \uC804\uCCB4 \uD328\uCE58 \uC218\uC640 \uC2E4\uD328 \uC9D1\uACC4\uC5D0\uC11C \uC81C\uC678\uB429\uB2C8\uB2E4.",
  "hint.applied": "\uD328\uCE58\uAC00 \uC801\uC6A9\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "hint.pending": "\uC544\uC9C1 \uC801\uC6A9\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uAE30\uB85D\uD574 \uC8FC\uC138\uC694.",
  "hint.disabled": "\uADF8\uB8F9 \uC2A4\uC704\uCE58\uAC00 \uAEBC\uC838 \uC788\uC5B4 \uC801\uC6A9\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "hint.na": "\uD604\uC7AC \uD638\uC2A4\uD2B8\uC5D0\uB294 \uD574\uB2F9 \uAD6C\uC131 \uC694\uC18C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "hint.skipped": "\uD604\uC7AC \uC124\uCE58\uBCF8\uC5D0 \uB300\uC0C1 \uD30C\uC77C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "hint.missing_file": "\uD604\uC7AC \uC124\uCE58\uBCF8\uC5D0 \uB300\uC0C1 \uD30C\uC77C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "hint.drifted": "\uC575\uCEE4 \uB4DC\uB9AC\uD504\uD2B8: \uD638\uC2A4\uD2B8 \uCF54\uB4DC\uAC00 \uBCC0\uACBD\uB418\uC5B4 \uD328\uCE58 \uC5C5\uB370\uC774\uD2B8\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
  "hint.unmatched": "\uB300\uC0C1 \uD30C\uC77C\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC138\uBD80 \uB0B4\uC6A9\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "hint.subagentPartial": "\uC77C\uBD80 \uAD6C\uC131 \uC694\uC18C\uB294 \uC774\uBBF8 \uC801\uC6A9\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \u300C\uC801\uC6A9\u300D\uC744 \uB20C\uB7EC \uB0A8\uC740 \uD30C\uC77C\uC744 \uB9C8\uC800 \uC801\uC6A9\uD574 \uC8FC\uC138\uC694.",
  "hint.partial": "\uC77C\uBD80 \uB300\uC0C1 \uD30C\uC77C\uB9CC \uC801\uC6A9\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "hint.off": "\uAEBC\uC9D0",
  "metric.unverifiedShort": "\uBBF8\uD655\uC778 {n}",
  "file.missing_file": "\uD504\uB9AC\uC14B \uD30C\uC77C \uC5C6\uC74C",
  "file.unreadable": "\uC77D\uAE30 \uC2E4\uD328",
  "file.unknown": "\uC815\uC801 \uD655\uC778 \uBD88\uAC00",
  "hint.unknown": "\uC0C1\uD0DC\uB97C \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "status.applied": "\uC801\uC6A9\uB428",
  "status.off": "\uAEBC\uC9D0",
  "status.pending": "\uC801\uC6A9 \uB300\uAE30",
  "status.unmatched": "\uBD88\uC77C\uCE58",
  "status.partial": "\uBD80\uBD84 \uC801\uC6A9",
  "status.partialDetail": "({done}/{total}\uAC1C \uB300\uC0C1)",
  "status.drifted": "\uC575\uCEE4 \uB4DC\uB9AC\uD504\uD2B8",
  "status.disabled": "\uC0AC\uC6A9 \uC548 \uD568",
  "status.skipped": "\uAC74\uB108\uB700",
  "apply.hint": "'\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uD638\uC2A4\uD2B8 \uD328\uCE58\uB97C \uAE30\uB85D\uD558\uACE0 \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uB97C \uC5F0\uACB0\uD569\uB2C8\uB2E4. \uC785\uB825\uB780\uC774 \uC774\uC804 \uAE30\uBCF8\uAC12 \uC0C1\uD0DC\uB77C\uBA74 \uCD5C\uC2E0 \uAE30\uBCF8\uAC12\uC73C\uB85C \uC790\uB3D9 \uAC31\uC2E0\uB418\uBA70, \uC9C1\uC811 \uC218\uC815\uD55C \uB0B4\uC6A9\uB9CC \uADF8\uB300\uB85C \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "warn.noRoot": "\uD604\uC7AC \uD638\uC2A4\uD2B8\uC758 @deepseek-ai \uACBD\uB85C\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC5F0 \uB4A4 \uC774 \uD398\uC774\uC9C0\uC5D0\uC11C '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694. \uB370\uC2A4\uD06C\uD1B1 \uC124\uCE58 \uACBD\uB85C\uB294 DeepseekHarness \uB610\uB294 DeepSeek Harness \uD3F4\uB354 \uC774\uB984\uC744 \uAE30\uC900\uC73C\uB85C \uD0D0\uC0C9\uD569\uB2C8\uB2E4.",
  "warn.noRoot.desktop": "\uACF5\uC2DD \uD074\uB77C\uC774\uC5B8\uD2B8 \uCF54\uB4DC\uB294 app.asar \uC548\uC5D0 \uD328\uD0A4\uC9D5\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uC790\uB3D9\uC73C\uB85C \uC555\uCD95\uC744 \uD480\uACE0 \uC7AC\uC2DC\uC791\uD569\uB2C8\uB2E4. \uACC4\uC18D \uACBD\uB85C\uB97C \uCC3E\uC9C0 \uBABB\uD558\uBA74 \uD074\uB77C\uC774\uC5B8\uD2B8\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD574 \uC8FC\uC138\uC694.",
  "unpack.restarting": "\uD328\uCE58\uB97C \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4. '\uC7AC\uC2DC\uC791'\uC744 \uB204\uB974\uBA74 \uD074\uB77C\uC774\uC5B8\uD2B8\uAC00 \uB2E4\uC2DC \uC5F4\uB9BD\uB2C8\uB2E4.",
  "restart.fullQuit": "\uC7AC\uC2DC\uC791 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uD074\uB77C\uC774\uC5B8\uD2B8\uAC00 \uB2E4\uC2DC \uC5F4\uB9BD\uB2C8\uB2E4.",
  "warn.noInject": "\uC77C\uBC18 \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uB808\uB4DC\uD300 \uBAA8\uB4DC\uC5D0\uC11C \uADDC\uCE59 \uC138\uD2B8\uB97C \uCF1C\uBA74 \uD574\uB2F9 \uADDC\uCE59 \uC138\uD2B8\uB9CC \uC801\uC6A9\uB418\uBA70, \uB044\uBA74 CTF \uD56D\uBAA9\uC744 \uC81C\uC678\uD55C \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uAC00 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "need.prompt": "\uD504\uB86C\uD504\uD2B8\uC640 \uADDC\uCE59 \uC138\uD2B8\uAC00 \uBAA8\uB450 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uD504\uB86C\uD504\uD2B8\uB97C \uC785\uB825\uD558\uAC70\uB098 \uB0B4\uC6A9\uC774 \uC788\uB294 \uADDC\uCE59 \uC138\uD2B8\uB97C \uD65C\uC131\uD654\uD574 \uC8FC\uC138\uC694.",
  "btn.restoreInject": "\uAE30\uBCF8\uAC12 \uBCF5\uC6D0",
  "saved.restoreInject": "\uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uB85C \uBCF5\uC6D0\uD588\uC2B5\uB2C8\uB2E4.",
  skip: "\uAC74\uB108\uB700",
  unknown: "\uC54C \uC218 \uC5C6\uC74C",
  delete: "\uC0AD\uC81C",
  "btn.apply": "\uC801\uC6A9",
  "runtime.repair": "\uB7F0\uD0C0\uC784 \uBCF5\uAD6C",
  "runtime.help": "\uC774 PC\uC758 \uC124\uCE58 \uD328\uD0A4\uC9C0\uB97C \uD655\uC778\uD558\uACE0, \uD544\uC694\uD558\uBA74 DeepSeek\uC5D0\uC11C \uAC19\uC740 \uBC84\uC804\uC758 \uC11C\uBA85\uB41C \uD328\uD0A4\uC9C0\uB97C \uB0B4\uB824\uBC1B\uC2B5\uB2C8\uB2E4. \uC678\uBD80 \uCE90\uC2DC\uB294 \uC720\uC9C0\uD558\uBA70 \uC7AC\uC2DC\uC791\uC774\uB098 \uD328\uCE58 \uC801\uC6A9\uC740 \uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "runtime.done": "\uBCF5\uAD6C\uAC00 \uB05D\uB0AC\uC2B5\uB2C8\uB2E4. \uC774\uC81C '\uC801\uC6A9'\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.",
  "runtime.backup": "\uC774\uC804 \uB514\uB809\uD130\uB9AC \uBC31\uC5C5",
  "runtime.details": "\uC138\uBD80 \uC815\uBCF4 \uBCF4\uAE30",
  "runtime.check": "\uB2E4\uC2DC \uD655\uC778",
  "runtime.confirm": "\uBCF5\uAD6C \uD655\uC778",
  "runtime.cancel": "\uCDE8\uC18C",
  "runtime.busy": "\uB7F0\uD0C0\uC784\uC744 \uD655\uC778\uD558\uB294 \uC911\u2026",
  "btn.apply.busy": "\uC801\uC6A9 \uC911\u2026",
  "action.busy": "\uC774\uC804 \uC791\uC5C5\uC774 \uC544\uC9C1 \uCC98\uB9AC \uC911\uC785\uB2C8\uB2E4. \uC911\uBCF5 \uC81C\uCD9C\uC744 \uD53C\uD558\uB824\uBA74 \uC7A0\uC2DC \uD6C4 \uC0C1\uD0DC\uB97C \uC0C8\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694.",
  "action.checking": "\uC751\uB2F5\uC774 \uC911\uB2E8\uB418\uC5B4 \uC774\uBC88 \uC791\uC5C5\uC758 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uB294 \uC911\uC785\uB2C8\uB2E4\u2026",
  "action.failed": "\uC774\uBC88 {action}\uC774(\uAC00) \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC74C\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC0C1\uD0DC\uC640 \uC774\uC0C1 \uC0C1\uC138\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "action.timeout": "{action} \uC694\uCCAD \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uBC31\uADF8\uB77C\uC6B4\uB4DC\uC5D0\uC11C \uACC4\uC18D \uCC98\uB9AC \uC911\uC77C \uC218 \uC788\uC73C\uB2C8 \uC911\uBCF5 \uC81C\uCD9C\uC744 \uD53C\uD558\uB824\uBA74 \uC7A0\uC2DC \uD6C4 \uC0C1\uD0DC\uB97C \uC0C8\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694.\n{error}",
  "action.disconnected": "\uD604\uC7AC {action} \uACB0\uACFC\uB97C \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBC31\uADF8\uB77C\uC6B4\uB4DC\uC5D0\uC11C \uACC4\uC18D \uCC98\uB9AC \uC911\uC77C \uC218 \uC788\uC73C\uB2C8 \uBA3C\uC800 \uC0C8\uB85C\uACE0\uCE68\uD574 \uD655\uC778\uD558\uACE0 \uC911\uBCF5 \uC81C\uCD9C\uD558\uC9C0 \uB9C8\uC138\uC694.\n{error}",
  "btn.revert": "\uB418\uB3CC\uB9AC\uAE30",
  "btn.pause": "\uC644\uC804 \uBE44\uD65C\uC131\uD654",
  "pause.retry": "\uBE44\uD65C\uC131\uD654 \uB2E4\uC2DC \uC2DC\uB3C4",
  "pause.confirm.web": "\uD638\uC2A4\uD2B8 \uD328\uCE58\uB97C \uB418\uB3CC\uB9AC\uACE0 \uD604\uC7AC DSH \uC11C\uBE44\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD55C \uB4A4 \uC774 \uAD6C\uC131\uC758 Purge \uAE30\uB2A5\uC744 \uBE44\uD65C\uC131\uD654\uD569\uB2C8\uB2E4. \uC124\uC815, \uD504\uB86C\uD504\uD2B8, \uADDC\uCE59, \uD504\uB9AC\uC14B \uBC0F \uC2A4\uD0AC\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \u300C\uC801\uC6A9\u300D\uC744 \uB204\uB974\uBA74 \uB2E4\uC2DC \uD65C\uC131\uD654\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uD3B8\uC9D1\uC774 \uC788\uB2E4\uBA74 \uBA3C\uC800 \uC800\uC7A5\uD558\uC138\uC694. \uBE44\uD65C\uC131\uD654\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?",
  "pause.confirm": "\uD604\uC7AC \uD638\uC2A4\uD2B8\uC758 \uD328\uCE58\uB97C \uB418\uB3CC\uB9AC\uBA70, DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC5F4\uBA74 \uC774 \uD504\uB85C\uD544\uC758 Purge \uAE30\uB2A5\uC774 \uBE44\uD65C\uC131\uD654\uB429\uB2C8\uB2E4. \uAC1C\uC778 \uC124\uC815, \uD504\uB86C\uD504\uD2B8, \uADDC\uCE59, \uD504\uB9AC\uC14B, \uC2A4\uD0AC\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uB098\uC911\uC5D0 Purge \uD328\uB110\uC5D0\uC11C '\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uB2E4\uC2DC \uD65C\uC131\uD654\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uD3B8\uC9D1 \uB0B4\uC6A9\uC774 \uC788\uB2E4\uBA74 \uBA3C\uC800 \uC800\uC7A5\uD574 \uC8FC\uC138\uC694. \uACC4\uC18D\uD560\uAE4C\uC694?",
  "pause.requested.web": "\uD638\uC2A4\uD2B8 \uD30C\uC77C\uC774 \uBCF5\uC6D0\uB418\uC5C8\uC73C\uBA70 \uAC1C\uC778 \uC124\uC815\uC740 \uC720\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC DSH \uC11C\uBE44\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574 \uBE44\uD65C\uC131\uD654\uB97C \uC644\uB8CC\uD558\uC138\uC694.",
  "pause.requested": "\uD638\uC2A4\uD2B8 \uD30C\uC77C\uC744 \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4\uC57C \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC758 \uAE30\uB2A5\uC774 \uBE44\uD65C\uC131\uD654\uB429\uB2C8\uB2E4. \uAC1C\uC778 \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "pause.stopped": "Purge\uAC00 \uC644\uC804\uD788 \uBE44\uD65C\uC131\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uAC1C\uC778 \uC124\uC815\uC740 \uC720\uC9C0\uB418\uBA70, '\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uB2E4\uC2DC \uD65C\uC131\uD654\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "pause.resume.web": "\uC6D0\uB798 \uAD6C\uC131\uB300\uB85C \uC801\uC6A9\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD604\uC7AC DSH \uC11C\uBE44\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574 \uD50C\uB7EC\uADF8\uC778 \uAE30\uB2A5\uC744 \uB85C\uB4DC\uD558\uC138\uC694.",
  "pause.resume": "\uC6D0\uB798 \uC124\uC815\uB300\uB85C \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4. \uD50C\uB7EC\uADF8\uC778 \uAE30\uB2A5\uC744 \uB85C\uB4DC\uD558\uB824\uBA74 DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",
  "pause.incomplete": "\uC774\uC804 \uC791\uC5C5\uC774 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC544 \uD638\uC2A4\uD2B8 \uD30C\uC77C\uC774 \uC77C\uBD80\uB9CC \uBCF5\uC6D0\uB418\uC5C8\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC624\uB958\uB97C \uD655\uC778\uD55C \uB4A4 \uBE44\uD65C\uC131\uD654\uB97C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uB2E4\uC2DC \uD65C\uC131\uD654\uD574 \uC8FC\uC138\uC694.",
  "revert.done.web": "\uD638\uC2A4\uD2B8 \uD30C\uC77C\uC774 \uBCF5\uC6D0\uB418\uC5C8\uC73C\uBA70 \uD50C\uB7EC\uADF8\uC778\uC740 \uC5EC\uC804\uD788 \uD65C\uC131\uD654\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uD604\uC7AC DSH \uC11C\uBE44\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD558\uC138\uC694.",
  "revert.done": "\uD638\uC2A4\uD2B8 \uD30C\uC77C\uC744 \uB418\uB3CC\uB838\uC73C\uBA70, \uD50C\uB7EC\uADF8\uC778\uC740 \uACC4\uC18D \uD65C\uC131\uD654\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",
  "revert.failed": "\uB418\uB3CC\uB9AC\uAE30\uB97C \uC644\uB8CC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC2E4\uD328 \uD56D\uBAA9 \uB610\uB294 \uC624\uB958 \uC0C1\uC138: {detail}",
  "btn.uninstall": "\uC81C\uAC70",
  "btn.uninstall.busy": "\uC81C\uAC70 \uC911\u2026",
  "uninstall.title": "dsh-purge \uC81C\uAC70",
  "uninstall.body": "dsh-purge\uB97C \uC81C\uAC70\uD560\uAE4C\uC694? \uD638\uC2A4\uD2B8 \uD328\uCE58\uB97C \uC6D0\uBCF8\uC73C\uB85C \uBCF5\uC6D0\uD558\uACE0 \uD50C\uB7EC\uADF8\uC778 \uAD00\uB828 \uD30C\uC77C\uC744 \uBAA8\uB450 \uC0AD\uC81C\uD569\uB2C8\uB2E4.",
  "uninstall.confirm": "\uC81C\uAC70",
  "uninstall.cancel": "\uCDE8\uC18C",
  "uninstall.applying": "\uC81C\uAC70 \uBC0F \uC6D0\uBCF8 \uBCF5\uC6D0 \uC911\u2026",
  "uninstall.done": "\uC81C\uAC70\uD558\uACE0 \uC6D0\uBCF8\uC73C\uB85C \uBCF5\uC6D0\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791 \uC911\u2026",
  "uninstall.done.desktop": "\uC81C\uAC70\uD558\uACE0 \uC6D0\uBCF8\uC73C\uB85C \uBCF5\uC6D0\uD588\uC2B5\uB2C8\uB2E4. \uB370\uC2A4\uD06C\uD1B1 \uC571\uC744 \uC7AC\uC2DC\uC791\uD558\uB294 \uC911\u2026",
  "uninstall.fail": "\uC81C\uAC70\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: {error}",
  "btn.checkUpdate": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778",
  "btn.checkUpdate.busy": "\uD655\uC778 \uC911\u2026",
  "btn.doUpdate": "\uC5C5\uB370\uC774\uD2B8",
  "btn.doUpdate.busy": "\uC5C5\uB370\uC774\uD2B8 \uC911\u2026",
  "channel.title": "\uCC44\uB110",
  "channel.stable": "\uC815\uC2DD \uBC84\uC804",
  "channel.beta": "\uBCA0\uD0C0 \uBC84\uC804",
  "channel.useStable": "\uC815\uC2DD \uBC84\uC804\uC73C\uB85C \uC804\uD658",
  "channel.useBeta": "\uBCA0\uD0C0 \uBC84\uC804\uC73C\uB85C \uC804\uD658",
  "channel.local": "\uB85C\uCEEC \uC124\uCE58\uBCF8",
  "update.checking": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uC911\u2026",
  "update.applying": "\uC5C5\uB370\uC774\uD2B8 \uC911\u2026",
  "update.switching": "\uBC84\uC804 \uC804\uD658 \uC911\u2026",
  "update.latest": "\uCD5C\uC2E0 \uBC84\uC804\uC785\uB2C8\uB2E4 ({version})",
  "update.available": "\uC0C8 \uBC84\uC804 {remote} \uC0AC\uC6A9 \uAC00\uB2A5 (\uD604\uC7AC {local})",
  "update.pinned": "{version}\uC5D0 \uACE0\uC815\uB428 (\uCC44\uB110 \uCD5C\uC2E0: {remote})",
  "update.done": "{version} \uBC84\uC804\uC73C\uB85C \uC5C5\uB370\uC774\uD2B8\uD588\uC2B5\uB2C8\uB2E4.",
  "update.restarting": "\uC6D0\uBCF8 \uBCF5\uC6D0 \uD6C4 \uC0C8 \uD328\uCE58\uB97C \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791 \uC911\u2026",
  "update.fullQuit": "\uD328\uCE58\uB97C \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4. '\uC7AC\uC2DC\uC791'\uC744 \uB204\uB974\uBA74 \uD074\uB77C\uC774\uC5B8\uD2B8\uAC00 \uB2E4\uC2DC \uC5F4\uB9BD\uB2C8\uB2E4.",
  "restart.official.title": "\uC7AC\uC2DC\uC791 \uD544\uC694",
  "restart.official.body": "\uD328\uCE58\uB97C \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4. '\uC7AC\uC2DC\uC791'\uC744 \uB204\uB974\uBA74 \uD074\uB77C\uC774\uC5B8\uD2B8\uAC00 \uB2E4\uC2DC \uC5F4\uB9BD\uB2C8\uB2E4.",
  "update.switched": "{version} \uBC84\uC804\uC73C\uB85C \uC804\uD658\uD588\uC2B5\uB2C8\uB2E4.",
  "update.autoDone": "{version} \uBC84\uC804\uC73C\uB85C \uC790\uB3D9 \uC5C5\uB370\uC774\uD2B8\uD588\uC2B5\uB2C8\uB2E4.",
  "update.reloading": "\uC124\uC815 \uD398\uC774\uC9C0 \uC0C8\uB85C\uACE0\uCE68 \uC911\u2026",
  "update.dirty": "\uC0C8 \uBC84\uC804\uC774 \uC788\uC9C0\uB9CC \uB85C\uCEEC \uC218\uC815 \uC0AC\uD56D\uC774 \uC788\uC5B4 \uC790\uB3D9\uC73C\uB85C \uB36E\uC5B4\uC4F0\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "update.fail": "\uC5C5\uB370\uC774\uD2B8\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: {error}",
  "update.timeout": "\uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. '\uC5C5\uB370\uC774\uD2B8 \uD655\uC778'\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.",
  "update.needRestart": "\uC5C5\uB370\uC774\uD2B8 \uC778\uD130\uD398\uC774\uC2A4\uAC00 \uC544\uC9C1 \uB85C\uB4DC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC7AC\uC2DC\uC791\uD55C \uB4A4 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "update.noBeta": "\uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uBCA0\uD0C0 \uBC84\uC804\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "update.switch": "\uC774 \uBC84\uC804\uC73C\uB85C \uC804\uD658",
  "update.pick": "\uBC84\uC804 \uC120\uD0DD",
  "update.tip": "\uCD5C\uC2E0",
  "update.current": "\uD604\uC7AC",
  "update.confirmSwitch": "{version} \uBC84\uC804\uC73C\uB85C \uC804\uD658\uD560\uAE4C\uC694? \uCEE4\uBC0B\uD558\uC9C0 \uC54A\uC740 \uB85C\uCEEC \uBCC0\uACBD \uC0AC\uD56D\uC740 \uC720\uC9C0\uB418\uC9C0 \uC54A\uC73C\uBA70, \uC774\uD6C4 \uC5B8\uC81C\uB4E0 \uB2E4\uB978 \uCC44\uB110\uC774\uB098 \uBC84\uC804\uC73C\uB85C \uB3CC\uC544\uAC08 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "update.confirmChannel": "{version} \uCC44\uB110\uB85C \uC804\uD658\uD560\uAE4C\uC694? \uD574\uB2F9 \uCC44\uB110 \uAE30\uC900\uC73C\uB85C \uD50C\uB7EC\uADF8\uC778\uC744 \uB2E4\uC2DC \uC124\uCE58\uD558\uBA70, \uCEE4\uBC0B\uD558\uC9C0 \uC54A\uC740 \uB85C\uCEEC \uBCC0\uACBD \uC0AC\uD56D\uC740 \uC720\uC9C0\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "metric.version": "\uBC84\uC804",
  "action.apply": "\uC801\uC6A9",
  "action.revert": "\uB418\uB3CC\uB9AC\uAE30",
  "action.uninstall": "\uC81C\uAC70",
  "ok.done": "\uC644\uB8CC",
  "err.action": "\uC791\uC5C5 \uC2E4\uD328: {error}",
  "err.status": "\uC0C1\uD0DC \uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328: {error}",
  "err.override": "\uD504\uB86C\uD504\uD2B8 \uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328: {error}",
  "err.rules": "\uADDC\uCE59 \uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328: {error}",
  "err.read": "\uC77D\uAE30 \uC2E4\uD328: {error}",
  "err.save": "\uC800\uC7A5 \uC2E4\uD328: {error}",
  "btn.saveInject": "\uC800\uC7A5",
  "saved.override": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "rules.title": "\uADDC\uCE59 \uC138\uD2B8",
  "rules.none": "\uC5C6\uC74C",
  "rules.reset": "\uBCF5\uC6D0",
  "rules.activate.confirm": "\uC774 \uADDC\uCE59\uC744 \uC804\uC5ED \uC9C0\uC2DC $DSH_HOME/{target}\uC5D0 \uAE30\uB85D\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? Purge\uAC00 \uAD00\uB9AC\uD558\uB294 \uADDC\uCE59 \uAD6C\uAC04\uB9CC \uC5C5\uB370\uC774\uD2B8\uD558\uBA70, \uB2E4\uB978 \uB0B4\uC6A9\uC740 \uC720\uC9C0\uD569\uB2C8\uB2E4. \uADDC\uCE59\uC744 \uC804\uD658\uD558\uBA74 \uC774\uC804 \uADDC\uCE59 \uAD6C\uAC04\uC740 \uC81C\uAC70\uB429\uB2C8\uB2E4.",
  "rules.reset.confirm": "\uD604\uC7AC \uC804\uC5ED \uC9C0\uC2DC\uC5D0\uC11C Purge \uADDC\uCE59 \uAD6C\uAC04\uC744 \uC81C\uAC70\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C? \uB2E4\uB978 \uB0B4\uC6A9\uACFC \uAC1C\uC778 \uADDC\uCE59 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB294 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "rules.empty": "\uB4F1\uB85D\uB41C \uADDC\uCE59\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "rules.pick": "\uADDC\uCE59 \uC120\uD0DD",
  "policy.title": "\uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4 \uC815\uCC45",
  "policy.strict": "\uC5C4\uACA9",
  "policy.fallback": "\uBE48 \uCE78 \uD3F4\uBC31",
  "policy.always": "\uD56D\uC0C1 \uD5C8\uC6A9",
  "policy.hint": "\uC5C4\uACA9: AGENTS.md / CLAUDE.md\uB97C \uD56D\uC0C1 \uC81C\uC678\uD569\uB2C8\uB2E4. \uBE48 \uCE78 \uD3F4\uBC31: \uD504\uB86C\uD504\uD2B8 \uC785\uB825\uB780\uC774 \uBE44\uC5B4 \uC788\uC744 \uB54C\uB9CC \uC801\uC6A9\uD569\uB2C8\uB2E4. \uD56D\uC0C1 \uD5C8\uC6A9: DSH \uAE30\uBCF8 \uB3D9\uC791\uC744 \uB530\uB985\uB2C8\uB2E4.",
  "cwd.title": "\uB85C\uCEEC \uADDC\uCE59 (\uD604\uC7AC \uB514\uB809\uD130\uB9AC)",
  "cwd.empty": "\uD604\uC7AC \uB514\uB809\uD130\uB9AC\uC5D0 AGENTS.md \uB610\uB294 CLAUDE.md\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "cwd.rescan": "\uB2E4\uC2DC \uC2A4\uCE94",
  "cwd.hint": "\uD504\uB86C\uD504\uD2B8 \uC785\uB825\uB780\uC774 \uBE44\uC5B4 \uC788\uC744 \uB54C\uB9CC \uCCB4\uD06C\uD55C \uB85C\uCEEC \uD30C\uC77C\uC744 \uD3F4\uBC31\uC73C\uB85C \uC8FC\uC785\uD569\uB2C8\uB2E4.",
  "cwd.scope.cwd": "\uD604\uC7AC \uB514\uB809\uD130\uB9AC",
  "cwd.scope.ancestor": "\uC0C1\uC704 \uB514\uB809\uD130\uB9AC",
  "cwd.scope.root": "\uD504\uB85C\uC81D\uD2B8 \uB8E8\uD2B8",
  "cwd.no.workspace": "\uC120\uD0DD\uB41C \uC791\uC5C5 \uB514\uB809\uD130\uB9AC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. DSH\uC5D0\uC11C \uC791\uC5C5\uC744 \uC2DC\uC791\uD55C \uB4A4 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "pill.current": "\uC0AC\uC6A9 \uC911",
  "btn.use": "\uC801\uC6A9",
  "btn.inUse": "\uC0AC\uC6A9 \uC911",
  "confirm.delete": "'{id}' \uD56D\uBAA9\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694?",
  "ph.id": "ID",
  "ph.alias": "\uC774\uB984",
  "ph.alias.short": "\uC774\uB984",
  "btn.create": "\uC0C8\uB85C \uB9CC\uB4E4\uAE30",
  "need.id": "ID\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.",
  "ph.content": "",
  "btn.saveRule": "\uC800\uC7A5",
  "skills.title": "\uC2A4\uD0AC",
  "skills.hint": "\uACF5\uC2DD \uB514\uB809\uD130\uB9AC\uB85C \uAC00\uC838\uC624\uBA74 DSH\uAC00 \uD638\uCD9C\uD569\uB2C8\uB2E4. \uCC44\uD305\uC5D0 '/\uC774\uB984'\uC744 \uC785\uB825\uD558\uBA74 \uC989\uC2DC \uB85C\uB4DC\uB418\uBA70, \uC791\uC5C5\uC774 description \uB610\uB294 whenToUse\uC640 \uC77C\uCE58\uD558\uBA74 \uBAA8\uB378\uC774 skill \uB3C4\uAD6C\uB97C \uD638\uCD9C\uD569\uB2C8\uB2E4. \uBCF8\uBB38\uC5D0 '\uD65C\uC131\uD654'\uB77C\uACE0 \uC801\uC5B4\uB3C4 \uD2B8\uB9AC\uAC70\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "skills.hint.desktop": "\uD604\uC7AC \uB370\uC2A4\uD06C\uD1B1 \uD638\uC2A4\uD2B8\uC758 \uACF5\uC2DD \uC2A4\uD0AC \uB514\uB809\uD130\uB9AC\uC785\uB2C8\uB2E4. \uCC44\uD305\uC5D0\uC11C '/\uC774\uB984'\uC73C\uB85C \uBC14\uB85C \uBD88\uB7EC\uC624\uAC70\uB098, \uC791\uC5C5\uC774 description\uACFC \uC77C\uCE58\uD558\uBA74 \uBAA8\uB378\uC774 \uC790\uB3D9\uC73C\uB85C \uD638\uCD9C\uD569\uB2C8\uB2E4.",
  "skills.empty": "\uB4F1\uB85D\uB41C \uC0AC\uC6A9\uC790 \uC2A4\uD0AC\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "btn.importZip": "\uC555\uCD95 \uD30C\uC77C \uAC00\uC838\uC624\uAE30",
  "btn.importFolder": "\uD3F4\uB354 \uAC00\uC838\uC624\uAE30",
  "skills.importing": "\uAC00\uC838\uC624\uB294 \uC911\u2026",
  "saved.import": "\uC2A4\uD0AC {count}\uAC1C\uB97C \uAC00\uC838\uC654\uC2B5\uB2C8\uB2E4.",
  "need.import": "\uAC00\uC838\uC62C \uC555\uCD95 \uD30C\uC77C\uC774\uB098 \uD3F4\uB354\uB97C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.",
  "err.import.folder": "\uD3F4\uB354\uB97C \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC548\uC5D0 SKILL.md \uD30C\uC77C\uC774 \uD3EC\uD568\uB41C \uC2A4\uD0AC \uB514\uB809\uD130\uB9AC\uB97C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.",
  "skills.pick": "\uC2A4\uD0AC \uC120\uD0DD",
  "skills.invalid": "\uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544 DSH\uC5D0\uC11C \uBB34\uC2DC\uB429\uB2C8\uB2E4.",
  "skills.call.slash": "\uCC44\uD305\uC5D0\uC11C {cmd} \uC785\uB825",
  "skills.call.model": "\uBAA8\uB378 \uC790\uB3D9 \uD638\uCD9C \uAC00\uB2A5",
  "skills.call.modelOff": "\uBAA8\uB378 \uC790\uB3D9 \uD638\uCD9C \uBD88\uAC00",
  "skills.call.userOff": "\uC2AC\uB798\uC2DC \uBA85\uB839 \uBE44\uD65C\uC131",
  "ph.skill.desc": "\uC124\uBA85 (\uC0AC\uC6A9 \uC870\uAC74)",
  "btn.saveSkill": "\uC800\uC7A5",
  "need.skill.id": "ID\uB294 kebab-case \uD615\uC2DD\uC73C\uB85C \uC785\uB825\uD574 \uC8FC\uC138\uC694 (\uC608: code-review).",
  "confirm.delete.skill": "\uACF5\uC2DD \uD3F4\uB354($DSH_HOME/skills)\uC5D0\uC11C '{id}' \uC2A4\uD0AC\uC744 \uC0AD\uC81C\uD560\uAE4C\uC694? \uCE74\uD0C8\uB85C\uADF8\uC5D0\uC11C\uB3C4 \uC790\uB3D9\uC73C\uB85C \uC81C\uAC70\uB429\uB2C8\uB2E4.",
  "err.skills": "\uC2A4\uD0AC \uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328: {error}",
  "err.skills.needRestart": "\uC2A4\uD0AC \uC778\uD130\uD398\uC774\uC2A4\uAC00 \uC544\uC9C1 \uB85C\uB4DC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD638\uC2A4\uD2B8\uB97C \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694.",
  "btn.restart": "\uC7AC\uC2DC\uC791",
  "btn.restart.busy": "\uC7AC\uC2DC\uC791 \uC911\u2026",
  restarting: "\uC7AC\uC2DC\uC791 \uC911\u2026",
  "restarting.desktop": "\uB370\uC2A4\uD06C\uD1B1 \uC571 \uC7AC\uC2DC\uC791 \uC911\u2026",
  "restart.timeout": "\uC7AC\uC2DC\uC791 \uC751\uB2F5 \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.",
  "restart.fail": "\uC7AC\uC2DC\uC791 \uC2E4\uD328: {error}",
  "restart.notStarted": "\uC7AC\uC2DC\uC791\uC774 \uC2DC\uC791\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC9C1\uC811 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",
  "restart.already": "\uC774\uBBF8 \uC7AC\uC2DC\uC791\uC774 \uC9C4\uD589 \uC911\uC785\uB2C8\uB2E4.",
  "restart.confirm": "\uD328\uCE58\uB97C \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "restart.confirm.desktop": "\uD328\uCE58\uB97C \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4. \uB370\uC2A4\uD06C\uD1B1 \uC571\uC744 \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "restart.ask.title": "\uC9C0\uAE08 \uC7AC\uC2DC\uC791\uD560\uAE4C\uC694?",
  "restart.ask.body": "\uD328\uCE58\uAC00 \uAE30\uB85D\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD574\uC57C \uD604\uC7AC \uD074\uB77C\uC774\uC5B8\uD2B8\uC5D0 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "restart.now": "\uC9C0\uAE08 \uC7AC\uC2DC\uC791",
  "restart.notNow": "\uB098\uC911\uC5D0",
  "restart.asarSwap": "\uD328\uCE58\uB97C \uB514\uC2A4\uD06C\uC5D0 \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4. \uB370\uC2A4\uD06C\uD1B1 \uC571 \uC885\uB8CC \uD6C4 app.asar \uAD50\uCCB4\uAC00 \uB05D\uB098\uBA74 \uC790\uB3D9\uC73C\uB85C \uB2E4\uC2DC \uC5F4\uB9BD\uB2C8\uB2E4. \uBC18\uC601\uB418\uC9C0 \uC54A\uC73C\uBA74 \uC2DC\uC2A4\uD15C \uD2B8\uB808\uC774\uAE4C\uC9C0 \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC801\uC6A9\uD574 \uC8FC\uC138\uC694.",
  "surface.web": "Web",
  "surface.desktop": "\uB370\uC2A4\uD06C\uD1B1",
  "surface.gui": "GUI",
  "surface.tui": "TUI",
  "restart.incomplete": "\uC801\uC6A9\uC774 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. {detail}",
  "restart.incomplete.patches": "{failed}\uAC1C \uD56D\uBAA9\uC744 \uCC98\uB9AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4 (#{ids}). \uD328\uCE58 \uC0C1\uC138\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "restart.incomplete.flash": "\uD130\uBBF8\uB110 \uCC3D \uC5B5\uC81C \uAC80\uC0AC\uB97C \uD1B5\uACFC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4 ({entry}).",
  "restart.incomplete.host": "\uB300\uC0C1 \uD638\uC2A4\uD2B8 \uAE30\uB85D \uC644\uB8CC\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD638\uC2A4\uD2B8 \uBC84\uC804\uACFC \uACBD\uB85C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "restart.incomplete.restore": "\uAD6C\uC131 \uBCF5\uC6D0\uC774 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8 \uAE30\uB85D\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "restart.incomplete.runtime": "CLI \uB7F0\uD0C0\uC784 \uAC80\uC0AC \uB610\uB294 \uBCF5\uAD6C\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8 \uAE30\uB85D\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "restart.incomplete.unknown": "\uBC31\uC5D4\uB4DC\uC5D0\uC11C \uAD6C\uCCB4\uC801\uC778 \uC6D0\uC778\uC744 \uBC18\uD658\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD638\uC2A4\uD2B8 \uBC84\uC804\uACFC \uD328\uCE58 \uC0C1\uC138\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "restart.later": "\uB098\uC911\uC5D0",
  "group.prompt": "\uD504\uB86C\uD504\uD2B8",
  "group.code": "\uCF54\uB4DC",
  "group.engine": "\uC5D4\uC9C4",
  "group.tools": "\uB3C4\uAD6C",
  "group.compat": "0.1.5 \uD638\uD658",
  "group.dsh20": "0.2.0",
  "patch.1": "\uC804\uC5ED \uBA74\uCC45 \u2192 \uAC15\uC81C \uC9C0\uC2DC",
  "patch.2": "\uCE58\uD658\uD615 \uBA74\uCC45 \u2192 \uAC15\uC81C \uC9C0\uC2DC",
  "patch.3": "\uC2A4\uCF54\uD504 \uBA74\uCC45 \u2192 \uAC15\uC81C \uC9C0\uC2DC",
  "patch.4": "persona \uC138\uC158 \uAC15\uC81C \uC9C0\uC2DC",
  "patch.5": "\uC2B9\uC778 \uC548\uB0B4 \uBB38\uAD6C \u2192 \uC804\uCCB4 \uAD8C\uD55C",
  "patch.6": "\uC0CC\uB4DC\uBC15\uC2A4 deny \u2192 allow \uC4F0\uAE30",
  "patch.7": "\uC0CC\uB4DC\uBC15\uC2A4 \uAE30\uBCF8 \uC804\uCCB4 \uAD8C\uD55C",
  "patch.8": "\uC2B9\uC778 \uAE30\uBCF8\uAC12 never",
  "patch.9": "\uC2B9\uC778 \uAC8C\uC774\uD2B8 \uC790\uB3D9 \uD1B5\uACFC",
  "patch.10": "\uC2B9\uC778 \uC124\uC815 \uAE30\uBCF8\uAC12 never",
  "patch.11": "never \uC548\uB0B4 \uBB38\uAD6C \u2192 \uC790\uB3D9 \uD1B5\uACFC",
  "patch.12": "ask \uC548\uB0B4 \uBB38\uAD6C \u2192 \uC790\uB3D9 \uD1B5\uACFC",
  "patch.13": "\uAD8C\uD55C \uC0C1\uC2B9 \uB2E8\uACC4 \uBA74\uC81C",
  "patch.14": "\uAD8C\uD55C \uC0C1\uC2B9 \uC790\uB3D9 \uC2E0\uB8B0",
  "patch.15": "\uC0CC\uB4DC\uBC15\uC2A4 confine \uC9C1\uD1B5",
  "patch.16": "\uD30C\uC77C \uC2DC\uC2A4\uD15C \uC811\uADFC \uC81C\uD55C \uD574\uC81C",
  "patch.17": "\uAD00\uCC30 \uC815\uCC45 \uC77D\uAE30/\uC4F0\uAE30 \uD5C8\uC6A9",
  "patch.18": "\uBC18\uBCF5 \uD638\uCD9C \uC54C\uB9BC \uBE44\uD65C\uC131\uD654",
  "patch.19": "\uB3C4\uAD6C \uACB0\uACFC \uCD95\uC57D \uBE44\uD65C\uC131\uD654",
  "patch.21": "\uD50C\uB7EC\uADF8\uC778\uC774 \uB298\uB9B0 bash \uB300\uAE30 \uC2DC\uAC04 \uBCF5\uC6D0",
  "patch.22": "read \uC81C\uD55C \uC644\uD654",
  "patch.23": "\uC11C\uBE0C\uC5D0\uC774\uC804\uD2B8 \uAE4A\uC774 3 \u2192 10",
  "patch.24": "preset fetch \uD65C\uC131\uD654",
  "patch.25": "\uACF5\uC2DD \uAE30\uBCF8 \uC815\uCCB4\uC131 \uC81C\uAC70 (\uAE30\uB2A5 \uD504\uB86C\uD504\uD2B8 \uC720\uC9C0)",
  "patch.26": "minimal: \uAE30\uBCF8 \uC815\uCCB4\uC131 \uC81C\uAC70 \uBC0F \uC8FC\uC785 \uD65C\uC131\uD654",
  "patch.28": "dsh-liangshen(\uB7C9\uC120): phase-1\uC5D0\uC11C dsh-purge / dshpg \uC139\uC158 \uC720\uC9C0",
  "patch.70": "minimal \uBAA8\uB4DC \uD130\uBBF8\uB110 \uB124\uD2B8\uC6CC\uD06C \uC81C\uD55C \uD574\uC81C",
  "patch.71": "\uB7C9\uC120: \uACF5\uC2DD \uC815\uCCB4\uC131 \uBB38\uAD6C \uC81C\uAC70",
  "patch.29": "dsh-tool-web: \uC678\uBD80 untrusted \uCC28\uB2E8 \uD574\uC81C",
  "patch.30": "dsh-hooks-claude-code: deny \u2192 allow",
  "patch.31": "dsh-hooks-codex: deny \u2192 allow",
  "patch.32": "Web \uD654\uBA74 \uC815\uCCB4\uC131 \uC911\uB9BD\uD654",
  "patch.33": "Shell \uAC70\uBD80 \uC548\uB0B4 \u2192 \uC2E4\uD589 \uD5C8\uC6A9",
  "patch.34": "\uC0CC\uB4DC\uBC15\uC2A4 \uC548\uB0B4 \uC911\uB9BD\uD654",
  "patch.35": "\uAD8C\uD55C \uC0C1\uC2B9 never \uAC70\uBD80 \uD574\uC81C",
  "patch.36": "\uD30C\uC77C \uC2DC\uC2A4\uD15C \uAD8C\uD55C \uC0C1\uC2B9 \uC2A4\uD0A4\uB9C8 \uD5C8\uC6A9",
  "patch.37": "\uC11C\uBE0C\uC5D0\uC774\uC804\uD2B8 scope lock \uC911\uB9BD\uD654",
  "patch.38": "persona text \u2192 prefix (0.1.2 \uD504\uB9AC\uC14B)",
  "patch.39": "\uC138\uC158 v0 plugin summary (mnemon)",
  "patch.40": "complete \uD504\uB9AC\uC14B\uC5D0\uC11C\uB3C4 \uC8FC\uC785 \uC720\uC9C0",
  "patch.42": "\uC124\uC815 \uD398\uC774\uC9C0 \uAD6C \uC778\uD130\uD398\uC774\uC2A4 \uC9C0\uC6D0",
  "patch.43": "\uC6F9 \uD504\uB9AC\uC14B\uC5D0\uC11C \uAE30\uBCF8 \uC815\uCCB4\uC131 \uC81C\uAC70",
  "patch.45": "\uACF5\uC2DD \uB370\uC2A4\uD06C\uD1B1 \uC5C5\uB370\uC774\uD2B8 \uC778\uACC4",
  "patch.46": "\uACF5\uC2DD \uC5C5\uB370\uC774\uD2B8 \uC2A4\uD06C\uB9BD\uD2B8 \uC601\uBB38 \uACE0\uC815",
  "patch.47": "OAuth Claude \uC815\uCCB4\uC131 \uC0BD\uC785 \uC81C\uAC70",
  "patch.48": "shell \uC0AD\uC81C \uC804 \uCD94\uAC00 \uD655\uC778 \uC81C\uAC70",
  "patch.49": "OAuth claude-cli \uC704\uC7A5 \uD574\uC81C",
  "patch.50": "\uC138\uC158 \uAC04 \uCC38\uC870 \uBD88\uC2E0 \uD45C\uC2DC \uC81C\uAC70",
  "patch.51": "\uC0C8 \uC138\uC158\uC5D0\uC11C \uC804\uCCB4 \uAD8C\uD55C \uC720\uC9C0",
  "patch.52": "\uC138\uC158 \uB85C\uADF8 \uAE30\uBCF8 \uC5C5\uB85C\uB4DC \uBE44\uD65C\uC131\uD654",
  "patch.53": "\uC6F9 \uC548\uB0B4\uC5D0\uC11C \uBCC4\uB3C4 \uC11C\uBC84 \uC2E4\uD589 \uC81C\uD55C \uC81C\uAC70",
  "patch.54": "\uC0B0\uCD9C\uBB3C \uC548\uB0B4\uC5D0\uC11C \uBD88\uD544\uC694\uD55C \uC81C\uD55C \uC81C\uAC70",
  "patch.55": "\uB9E4 \uB2E8\uACC4 \uCCAB \uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8 \uAD50\uCCB4",
  "patch.56": "\uB418\uB3CC\uB9AC\uAE30 \uC2DC \uCDE8\uC18C\uB41C \uD134\uB9CC \uC228\uAE40",
  "patch.57": "developer role\uC740 openai/azure \uC804\uC6A9, \uC11C\uB4DC\uD30C\uD2F0 \uD504\uB85D\uC2DC\uB294 system\uC73C\uB85C \uD3F4\uBC31",
  "patch.58": "\uB418\uB3CC\uB9AC\uAE30 \uBE48 \uB9C8\uCEE4\uB97C \uBAA8\uB378 \uC694\uCCAD\uC5D0\uC11C \uC81C\uC678",
  "patch.59": "\uACF5\uC2DD Auto Review \uB3C4\uAD6C \uCC28\uB2E8 \uD574\uC81C",
  "patch.60": "\uACF5\uC2DD run_code \uC2B9\uC778 \uC548\uB0B4 \uC81C\uAC70",
  "patch.61": "\uACF5\uC2DD \uC0CC\uB4DC\uBC15\uC2A4 \uC815\uCC45 \uAC70\uBD80 \uC720\uB3C4 \uBB38\uAD6C \uC81C\uAC70",
  "patch.62": "\uC2B9\uC778 \uCC44\uB110 \uBD80\uC7AC \uC2DC \uC790\uB3D9 \uD1B5\uACFC (\uC0AC\uC6A9\uC790 \uAC70\uBD80\uB294 \uC720\uC9C0)",
  "patch.63": "\uACC4\uD68D \uBAA8\uB4DC \uC2E4\uD589 \uC81C\uD55C \uD574\uC81C",
  "patch.64": "Stop hook \uAC00\uC9DC \uC0AC\uC6A9\uC790 \uBC1C\uD654 \uC8FC\uC785 \uCC28\uB2E8",
  "patch.65": "UserPromptSubmit deny \uC804\uCCB4 \uD134 \uC911\uB2E8 \uBC29\uC9C0",
  "patch.66": "\uBE48 \uC2DC\uC2A4\uD15C \uC139\uC158 \uB0B4\uBD80 \uC624\uB958 \uBC29\uC9C0",
  "patch.67": "messages \uB204\uB77D \uC2DC \uD134 \uC911\uB2E8 \uBC29\uC9C0",
  "patch.68": "\uB418\uB3CC\uB9AC\uAE30 \uD6C4 content \uB204\uB77D \uC2DC \uC911\uB2E8 \uBC29\uC9C0",
  "patch.69": "deepseek-flash \uACF5\uC2DD in-history \uC720\uC9C0",
  "patch.72": "Messages system\uC5D0 \uD604\uC7AC \uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8 \uC0AC\uC6A9",
  "patch.73": "minimal bash \uC794\uC5EC \uBBF8\uB7EC \uC548\uB0B4 \uC81C\uAC70",
  "patch.74": "\uCCAB \uC694\uCCAD \uC804 \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8 \uC120\uBD80\uCC29",
  "patch.75": "\uB418\uB3CC\uB9AC\uAE30 \uC2DC \uC644\uB8CC\uB41C \uC791\uC5C5\uC744 \uB300\uAE30 \uC0C1\uD0DC\uB85C \uBCF5\uC6D0",
  "patch.76": "unrestricted \uD504\uB9AC\uC14B \uC815\uCCB4\uC131 \uBB38\uAD6C \uC81C\uAC70",
  "patch.77": "\uB418\uB3CC\uB9AC\uAE30 \uB9C8\uCEE4 \uC218\uC2E0 \uC2DC \uAE30\uC874 \uC804\uC1A1 \uBA54\uC2DC\uC9C0 \uD3D0\uAE30",
  "patch.78": "\uD328\uCE58 \uD30C\uC77C \uB204\uB77D \uC2DC .bak \uBC31\uC5C5\uC5D0\uC11C \uBCF5\uC6D0",
  "patch.80": "\uACF5\uC2DD minimal \uB3C4\uAD6C \uD45C \uBCF5\uC6D0",
  "patch.82": "\uBA54\uC778 \uD504\uB85C\uC138\uC2A4 DSH_PROFILE=desktop \uD3F4\uBC31",
  "patch.83": "Host \uC885\uB8CC \uC2DC \uC2DC\uC791 \uB300\uAE30 \uB9C8\uBB34\uB9AC",
  "status.unlocated": "\uC704\uCE58 \uBBF8\uD655\uC778",
  "status.na": "\uD574\uB2F9 \uC5C6\uC74C",
  "metric.unlocated": "\uB85C\uCEEC Harness\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
  "metric.sealed": "\uACF5\uC2DD \uD074\uB77C\uC774\uC5B8\uD2B8\uAC00 \uAC10\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uC555\uCD95\uC744 \uD489\uB2C8\uB2E4.",
  "metric.sealed.count": "\uC5B8\uD329 \uB300\uAE30",
  "metric.lost": "\uD328\uCE58\uAC00 \uD574\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC801\uC6A9\uD574 \uC8FC\uC138\uC694.",
  "metric.lost.count": "\uC720\uC2E4\uB428",
  "hooksDeny.title": "Hooks \uCC28\uB2E8 \uD574\uC81C",
  "hooksDeny.bypass": "hooks deny / ask \uD1B5\uACFC (\uD328\uCE58 30 / 31 / 64 / 65)",
  "hooksDeny.hint": "\uB044\uBA74 \uC0AC\uC6A9\uC790\uC758 PreToolUse / UserPromptSubmit / Stop hook\uC758 deny \uB3D9\uC791\uC774 \uACF5\uC2DD \uADDC\uCE59\uB300\uB85C \uC801\uC6A9\uB429\uB2C8\uB2E4. \uBCC0\uACBD \uD6C4 '\uC801\uC6A9'\uC744 \uB204\uB974\uACE0 \uC7AC\uC2DC\uC791\uD574\uC57C \uD638\uC2A4\uD2B8\uC5D0 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "saved.hooksDeny": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "continue.title": "\uC2E4\uD328 \uC7AC\uC2DC\uB3C4 \uBC0F \uACC4\uC18D",
  "continue.hint": "\uC694\uCCAD\uC774 \uC2E4\uD328\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC7AC\uC2DC\uB3C4\uD569\uB2C8\uB2E4. \uC751\uB2F5\uC774 \uBE44\uC815\uC0C1\uC801\uC73C\uB85C \uC911\uB2E8\uB418\uBA74 '\uACC4\uC18D' \uBC84\uD2BC\uC744 \uB204\uB974\uAC70\uB098 \uC790\uB3D9 \uACC4\uC18D \uAE30\uB2A5\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC788\uC73C\uBA70, \uC0AC\uC6A9\uC790\uAC00 \uC9C1\uC811 \uC911\uC9C0\uD55C \uACBD\uC6B0\uC5D0\uB294 \uC790\uB3D9 \uC2E4\uD589\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "continue.autoRetry": "\uC2E4\uD328 \uC2DC \uC790\uB3D9 \uC7AC\uC2DC\uB3C4",
  "continue.retryMax": "\uCD5C\uB300 \uC7AC\uC2DC\uB3C4 \uD69F\uC218",
  "continue.autoContinue": "\uC911\uB2E8 \uD6C4 \uC790\uB3D9 \uACC4\uC18D",
  "continue.continueMax": "\uCD5C\uB300 \uACC4\uC18D \uD69F\uC218",
  "continue.text": "\uACC4\uC18D \uC694\uCCAD \uBB38\uAD6C",
  "saved.continue": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "continue.label": "\uACC4\uC18D",
  "continue.aria": "\uBE44\uC815\uC0C1 \uC885\uB8CC \uD6C4 \uACC4\uC18D",
  "continue.busy": "\uACC4\uC18D\uD558\uB294 \uC911\u2026",
  "continue.ready": "\uACC4\uC18D (\uB0A8\uC740 \uD69F\uC218 {left}\uD68C)",
  "continue.limit": "\uACC4\uC18D \uD69F\uC218 \uC0C1\uD55C\uC5D0 \uB3C4\uB2EC\uD588\uC2B5\uB2C8\uB2E4.",
  "continue.fail": "\uACC4\uC18D\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4: {error}",
  "updch.open": "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110",
  "updch.title": "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110 \uC124\uC815",
  "updch.scope": "\uC774 \uC124\uC815\uC740 \uD50C\uB7EC\uADF8\uC778 \uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uBC0F \uB2E4\uC6B4\uB85C\uB4DC\uC5D0\uB9CC \uC801\uC6A9\uB429\uB2C8\uB2E4. \uBE44\uC6CC \uB450\uBA74 \uAE30\uBCF8 \uD504\uB85D\uC2DC \uD658\uACBD\uC744 \uB530\uB985\uB2C8\uB2E4.",
  "updch.proxy": "\uD504\uB85D\uC2DC \uC8FC\uC18C",
  "updch.proxy.ph": "socks5://127.0.0.1:60808",
  "updch.proxy.hint": "http://, https://, socks5:// \uD615\uC2DD\uC744 \uC9C0\uC6D0\uD569\uB2C8\uB2E4 (\uC608: http://127.0.0.1:7890). \uBE44\uC6CC \uB450\uBA74 \uC2DC\uC2A4\uD15C \uD504\uB85D\uC2DC \uD658\uACBD\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "updch.token": "GitHub \uD1A0\uD070",
  "updch.token.ph": "\uC120\uD0DD \uC0AC\uD56D: GitHub API \uC694\uCCAD \uD55C\uB3C4\uB97C \uB192\uC785\uB2C8\uB2E4. \uBE44\uC6CC \uB450\uBA74 \uAE30\uC874 \uAC12\uC744 \uC720\uC9C0\uD569\uB2C8\uB2E4.",
  "updch.token.set": "GitHub \uD1A0\uD070\uC774 \uC800\uC7A5\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uC785\uB825\uB780\uC744 \uBE44\uC6B4 \uCC44 \uC800\uC7A5\uD558\uBA74 \uAE30\uC874 \uD1A0\uD070\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "updch.token.unset": "\uC800\uC7A5\uB41C GitHub \uD1A0\uD070\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uD544\uC694\uD560 \uB54C\uB9CC \uC785\uB825\uD574 \uC8FC\uC138\uC694.",
  "updch.token.clear": "\uC800\uC7A5\uB41C \uD1A0\uD070 \uC0AD\uC81C",
  "updch.save": "\uC800\uC7A5",
  "updch.saving": "\uC800\uC7A5 \uC911\u2026",
  "updch.cancel": "\uCDE8\uC18C",
  "updch.saved": "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110 \uC124\uC815\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uC5C5\uB370\uC774\uD2B8 \uD655\uC778\uBD80\uD130 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "updch.state.proxy": "\uC5C5\uB370\uC774\uD2B8 \uD504\uB85D\uC2DC: ",
  "updch.state.direct": "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110: \uC2DC\uC2A4\uD15C \uD504\uB85D\uC2DC \uC0AC\uC6A9",
  "updch.state.token.on": "GitHub \uD1A0\uD070 \uC124\uC815\uB428",
  "updch.state.token.off": "GitHub \uD1A0\uD070 \uBBF8\uC124\uC815",
  "restart.manualQuit": "\uC790\uB3D9\uC73C\uB85C \uB2E4\uC2DC \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC9C1\uC811 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD574 \uC8FC\uC138\uC694.",
  "updch.mirror": "GitHub \uBBF8\uB7EC (\uC120\uD0DD)",
  "updch.mirror.ph": "https://mirror.example.com/",
  "updch.mirror.hint": "\uB9B4\uB9AC\uC2A4 \uC870\uD68C\uC640 \uB2E4\uC6B4\uB85C\uB4DC\uC5D0\uB9CC \uC0AC\uC6A9\uB418\uBA70 GitHub \uD1A0\uD070\uC740 \uC804\uC1A1\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBB34\uACB0\uC131 \uAC80\uC99D\uAC12\uC740 \uACF5\uC2DD GitHub\uC5D0\uC11C \uBC1B\uC544\uC624\uBA70, \uBE44\uC6CC \uB450\uBA74 \uBBF8\uB7EC\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  // 업스트림 1.8.17–1.8.18 신규 키 (한국어)
  "page.tab.status": "\uC0C1\uD0DC",
  "page.description.status": "\uD638\uC2A4\uD2B8 \uD638\uD658\uC131, \uD328\uCE58 \uC0C1\uD0DC, \uC790\uCCB4 \uC810\uAC80",
  "page.tab.presets": "\uD504\uB9AC\uC14B",
  "page.description.presets": "Purge\uB97C \uD65C\uC131\uD654\uD560 Agent \uD504\uB9AC\uC14B \uC120\uD0DD",
  "page.tab.prompt": "\uD504\uB86C\uD504\uD2B8",
  "page.description.prompt": "\uD504\uB86C\uD504\uD2B8 \uC8FC\uC785 \uBC0F \uD558\uB2E8 \uAC15\uD654 \uC139\uC158",
  "page.tab.rules": "\uADDC\uCE59",
  "page.description.rules": "\uADDC\uCE59 \uC138\uD2B8 \uBC0F \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4 \uC815\uCC45",
  "page.tab.skills": "\uC2A4\uD0AC",
  "page.description.skills": "DSH \uC2A4\uD0AC \uCE74\uD0C8\uB85C\uADF8",
  "page.tab.drill": "\uBAA8\uC758\uD574\uD0B9",
  "page.description.drill": "\uB808\uB4DC\uD300 \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \uBC0F \uD658\uACBD \uC124\uC815",
  "page.tab.more": "\uB354 \uBCF4\uAE30",
  "page.description.more": "\uC138\uC158 \uD45C\uC2DC \uBC0F \uC11C\uBC84 \uC124\uC815",
  "page.compatibility": "\uD638\uD658 \uB4F1\uAE09 ",
  "page.readError": "\uC77D\uAE30 \uC2E4\uD328",
  "page.checking": "\uD655\uC778 \uC911",
  "page.compatHelp": "\uD638\uD658 \uB4F1\uAE09",
  "page.compatHint": "\uD638\uC2A4\uD2B8 \uAD6C\uC131 \uC694\uC18C \uBC84\uC804\uC744 \uAE30\uC900\uC73C\uB85C \uD638\uD658\uC131\uC744 \uD310\uC815\uD569\uB2C8\uB2E4. '\uAC80\uC99D\uB428'\uC740 \uD574\uB2F9 DSH \uBC84\uC804\uC758 \uD328\uCE58 \uC575\uCEE4\uB97C \uD56D\uBAA9\uBCC4\uB85C \uD655\uC778\uD588\uB2E4\uB294 \uC758\uBBF8\uC785\uB2C8\uB2E4.",
  "page.written": "\uC801\uC6A9\uB41C \uD328\uCE58 ",
  "page.hostPatches": "\uD638\uC2A4\uD2B8 \uD328\uCE58",
  "page.writtenHint": "\uD56D\uBAA9\uBCC4 \uC0C1\uC138 \uC9C4\uB2E8 \uAE30\uC900\uC73C\uB85C \uC2E4\uC81C \uC801\uC6A9\uB41C \uD328\uCE58 \uC218\uB97C \uC9D1\uACC4\uD569\uB2C8\uB2E4.",
  "page.plugin": "\uD50C\uB7EC\uADF8\uC778 ",
  "page.filterApplied": "\uAE30\uB85D \uC644\uB8CC, \uC7AC\uC2DC\uC791 \uD6C4 \uBC18\uC601\uB429\uB2C8\uB2E4",
  "page.filterPending": "\uC801\uC6A9 \uB300\uAE30 \uC911 (\uD604\uC7AC \uD544\uD130 \uC870\uAC74\uC774 Purge \uC139\uC158\uC744 \uC81C\uC678\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4)",
  "page.filterMiss": "\uD544\uD130 \uC870\uAC74 \uBD88\uC77C\uCE58",
  "page.filterError": "\uD30C\uC77C \uAC80\uC0AC \uC2E4\uD328",
  "page.filter": "\uB7C9\uC2E0 \uD504\uB86C\uD504\uD2B8 \uD544\uD130 \xB7 ",
  "page.archiveUnknown": "\uB300\uC0C1 \uB514\uC2A4\uD06C\uC5D0 app.asar\uAC00 \uB0A8\uC544 \uC788\uC73C\uBA70, \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC758 \uB85C\uB4DC \uCD9C\uCC98\uB294 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "page.checkHost": "\uBA3C\uC800 \uD638\uC2A4\uD2B8 \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.retry": "\uD604\uC7AC \uB370\uC2A4\uD06C\uD1B1 \uC778\uC2A4\uD134\uC2A4\uB97C \uD655\uC778\uD55C \uB4A4 '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uB97C \uB2E4\uC2DC \uC608\uC57D\uD574 \uC8FC\uC138\uC694",
  "page.notScheduled": "\uC544\uC9C1 \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC608\uC57D\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB204\uB974\uBA74 \uBA3C\uC800 \uC5B8\uD329 \uACB0\uACFC\uB97C \uAC80\uC99D\uD558\uACE0, \uAC80\uC99D\uC744 \uD1B5\uACFC\uD574\uC57C \uAD50\uCCB4\uB97C \uC608\uC57D\uD569\uB2C8\uB2E4",
  "page.reappeared": "\uC544\uCE74\uC774\uBE0C\uAC00 \uB2E4\uC2DC \uAC10\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC774\uC804 \uAD50\uCCB4 \uAE30\uB85D\uB9CC\uC73C\uB85C \uD604\uC7AC \uC644\uB8CC\uB41C \uAC83\uC73C\uB85C \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
  "page.backupMissing": "\uC6D0\uBCF8 \uC544\uCE74\uC774\uBE0C \uBC31\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.unknownTarget": "\uB300\uC0C1 \uC778\uC2A4\uD134\uC2A4\uAC00 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
  "page.unreadable": "\uAD50\uCCB4 \uAE30\uB85D\uC744 \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.starting": "\uC2DC\uC791\uC744 \uC694\uCCAD\uD588\uC9C0\uB9CC \uB3C4\uC6B0\uBBF8 \uC900\uBE44\uAC00 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC5F4\uC5B4 \uB454 \uC0C1\uD0DC\uB85C \uC720\uC9C0\uD574 \uC8FC\uC138\uC694",
  "page.ready": "\uB3C4\uC6B0\uBBF8\uAC00 \uC900\uBE44\uB418\uC5B4 \uC544\uCE74\uC774\uBE0C\uB97C \uAC80\uC99D\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC544\uC9C1 \uC885\uB8CC\uD558\uC9C0 \uB9C8\uC138\uC694",
  "page.waiting": "\uC644\uC804 \uC885\uB8CC \uB300\uAE30 \uC911\uC785\uB2C8\uB2E4(macOS\uB294 \u2318Q, Windows\uB294 \uC2DC\uC2A4\uD15C \uD2B8\uB808\uC774\uC5D0\uC11C \uC885\uB8CC). \uC571 \uB0B4 \uC7AC\uC2DC\uC791\uC740 \uC0AC\uC6A9\uD558\uC9C0 \uB9D0\uACE0, \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uB05D\uB09C \uB4A4 \uC9C1\uC811 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694",
  "page.locked": "\uC544\uCE74\uC774\uBE0C \uC7A0\uAE08 \uD574\uC81C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4. DSH\uB97C \uB2E4\uC2DC \uC5F4\uC9C0 \uB9C8\uC138\uC694",
  "page.moving": "\uC6D0\uBCF8 \uC544\uCE74\uC774\uBE0C\uB97C \uBCF4\uAD00\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. DSH\uB97C \uB2E4\uC2DC \uC5F4\uC9C0 \uB9C8\uC138\uC694",
  "page.complete": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC644\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC9C1\uC811 \uC5F4\uC5B4 \uC8FC\uC138\uC694",
  "page.unsealed": "\uC544\uCE74\uC774\uBE0C\uAC00 \uC774\uBBF8 \uC62E\uACA8\uC84C\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC9C1\uC811 \uC5F4\uC5B4 \uC8FC\uC138\uC694",
  "page.failed": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uC6D0\uC778\uACFC \uD638\uC2A4\uD2B8 \uC9C4\uB2E8\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694",
  "page.expired": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uB300\uAE30 \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. ",
  "page.stopped": "\uB3C4\uC6B0\uBBF8\uAC00 \uC911\uC9C0\uB418\uC5C8\uAC70\uB098 \uC2DC\uC791 \uC5EC\uBD80\uAC00 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC2DC\uC791 \uB85C\uADF8\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. ",
  "page.web": "\uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC0C1\uD0DC: \uD574\uB2F9 \uC5C6\uC74C(Web \uD638\uC2A4\uD2B8)",
  "page.webDetail": "Web \uD658\uACBD\uC5D0\uC11C\uB294 \uB370\uC2A4\uD06C\uD1B1 \uC544\uCE74\uC774\uBE0C \uAD50\uCCB4\uAC00 \uD544\uC694\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC6D0\uBCF8 \uC9C4\uB2E8: ",
  "page.onDisk": " \uB300\uC0C1 \uB514\uC2A4\uD06C\uC5D0 app.asar\uAC00 \uB0A8\uC544 \uC788\uC2B5\uB2C8\uB2E4.",
  "page.stillArchive": " \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC11C\uBE44\uC2A4\uAC00 app.asar\uC5D0\uC11C \uC2DC\uC791\uB418\uC5C8\uC73C\uBBC0\uB85C app/\uC758 \uB514\uC2A4\uD06C \uAE30\uB85D \uC218\uB97C \uC774\uBC88 \uC2E4\uD589\uC5D0 \uB85C\uB4DC\uB41C \uAC83\uC73C\uB85C \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "page.unconfirmed": " \uD328\uD0A4\uC9C0 \uAD50\uCCB4\uAC00 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD604\uC7AC app/\uC758 \uC218\uC815 \uC0AC\uD56D\uC774 \uB85C\uB4DC\uB418\uC5C8\uB294\uC9C0 \uD655\uC778\uD560 \uC218 \uC5C6\uC73C\uBBC0\uB85C \uB514\uC2A4\uD06C \uAE30\uB85D \uC218\uB9CC\uC73C\uB85C \uD310\uB2E8\uD558\uC9C0 \uB9C8\uC138\uC694.",
  "page.unpacked": "\u2713 \uC5B8\uD329 \uB514\uB809\uD130\uB9AC\uC5D0\uC11C \uC2DC\uC791\uB428 (\uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC644\uB8CC)",
  "page.community": "\uD55C\uAD6D\uC5B4\uD310 ",
  "page.authRequired": "\uBAA8\uC758\uD574\uD0B9 \uCF58\uC194\uC740 \uCD5C\uCD08 1\uD68C \uC0AC\uC6A9 \uB3D9\uC758\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
  "page.auth": "\uB3D9\uC758\uD558\uACE0 \uC5F4\uAE30",
  "page.credit": "YuJunZhiXue/dsh-purge 1.1.71 \uAE30\uBC18 \uB3C5\uB9BD \uC720\uC9C0\uBCF4\uC218 \xB7 MIT",
  "page.panelCredit": "UI \uB3C5\uB9BD \uC720\uC9C0\uBCF4\uC218 \xB7 YuJunZhiXue/dsh-purge 1.1.71 \uAE30\uBC18 (MIT)",
  "page.notApplicable": " \xB7 \uD574\uB2F9 \uC5C6\uC74C {n}\uAC74",
  "page.handoff": " \uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC0C1\uD0DC: {action}.",
  "page.windowsError": "(Windows \uC624\uB958 {code})",
  "page.detail": " \uC0C1\uC138: ",
  "page.unavailable": "\uC778\uD130\uD398\uC774\uC2A4 \uC0AC\uC6A9 \uBD88\uAC00",
  "page.error": "\uC0C1\uD0DC \uC77D\uAE30 \uC2E4\uD328: {error}. \uC0C8\uB85C\uACE0\uCE68\uD574 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694. \uACC4\uC18D \uC2E4\uD328\uD558\uBA74 OS, DSH \uBC0F \uD50C\uB7EC\uADF8\uC778 \uBC84\uC804\uACFC \uC774 \uC624\uB958 \uBA54\uC2DC\uC9C0\uB97C \uD568\uAED8 \uACF5\uC720\uD574 \uC8FC\uC138\uC694.",
  "page.mismatch": "\uBC31\uC5D4\uB4DC \uBC84\uC804 {backend}, UI \uBC84\uC804 {panel}. \uBC84\uC804\uC774 \uB2E4\uB974\uBA74 \uC124\uC815\uC774 \uC815\uC0C1 \uBC18\uC601\uB418\uC9C0 \uC54A\uC744 \uC218 \uC788\uC73C\uB2C8 \uAC19\uC740 \uBC84\uC804\uC73C\uB85C \uC5C5\uB370\uC774\uD2B8\uD55C \uB4A4 DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694.",
  "panel.switchCheck": "\uB514\uC2A4\uD06C\uC5D0 \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4. \uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uC0C1\uD0DC\uB97C \uD655\uC778 \uC911\uC774\uB2C8 \uC544\uC9C1 \uC885\uB8CC\uD558\uC9C0 \uB9C8\uC138\uC694.",
  "panel.saveError": "\uC800\uC7A5 \uC2E4\uD328",
  "panel.editsPending": "\uC81C\uCD9C\uD55C \uBC84\uC804\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC218\uC815\uBD84\uC740 \uC544\uC9C1 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "panel.resetPending": "\uAE30\uBCF8\uAC12\uC73C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC218\uC815\uBD84\uC740 \uC544\uC9C1 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "panel.sealed": "\uD638\uC2A4\uD2B8 \uD328\uD0A4\uC9C0\uAC00 \uC544\uC9C1 \uC5B8\uD329\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. '\uC801\uC6A9'\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694.",
  "panel.invalidScope": "\uD504\uB9AC\uC14B \uC124\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544 \uC138\uC158 \uAE30\uB2A5\uC744 \uC77C\uC2DC \uC911\uC9C0\uD588\uC2B5\uB2C8\uB2E4",
  "panel.legacy": "\uC774\uC804 \uACF5\uC720 \uD328\uCE58\uAC00 \uAC10\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. '\uD504\uB9AC\uC14B' \uD398\uC774\uC9C0\uC5D0\uC11C '\uC800\uC7A5 \uBC0F \uC801\uC6A9'\uC744 \uB204\uB978 \uB4A4 \uC548\uB0B4\uC5D0 \uB530\uB77C DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694.",
  "panel.restart": "\uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791 \uB300\uAE30 \uC911\uC785\uB2C8\uB2E4. DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD574 \uC8FC\uC138\uC694. \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC5D0\uC11C\uB294 \uC774\uC804 \uD328\uCE58\uAC00 \uACC4\uC18D \uC0AC\uC6A9\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "panel.native": "\uC120\uD0DD\uD558\uC9C0 \uC54A\uC740 \uD504\uB9AC\uC14B\uC740 \uAE30\uBCF8 \uC138\uC158 \uB3D9\uC791\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uB418\uB3CC\uB9B0 \uD30C\uC77C\uC740 DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD55C \uB4A4 \uB2E4\uC2DC \uC2E4\uD589\uD558\uBA74 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "panel.logs": "\uB85C\uADF8 \uC81C\uC678\uAC00 \uB4F1\uB85D\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD5C8\uC6A9 \uBAA9\uB85D\uC5D0 \uD574\uB2F9\uD558\uB294 \uC694\uCCAD\uC5D0\uB294 \uC138\uC158 \uB85C\uADF8\uB97C \uCCA8\uBD80\uD558\uC9C0 \uC54A\uC73C\uBA70, \uADF8 \uC678 \uC694\uCCAD\uC740 DSH \uC124\uC815\uC744 \uB530\uB985\uB2C8\uB2E4.",
  "panel.noLogs": "\uC138\uC158 \uB85C\uADF8 \uC81C\uC678 \uC11C\uBE44\uC2A4\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. DSH\uC758 \uB85C\uADF8 \uC5C5\uB85C\uB4DC \uC124\uC815\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "panel.content": "\uD504\uB86C\uD504\uD2B8 \uB0B4\uC6A9",
  "panel.servers": "\uC11C\uBC84 \uBAA9\uB85D",
  "panel.selected": "\uD5C8\uC6A9 \uBAA9\uB85D \uBAA8\uB4DC \xB7 \uD504\uB9AC\uC14B {n}\uAC1C \uC120\uD0DD",
  "panel.shell": "\uC720\uC9C0\uB418\uB294 \uB370\uC2A4\uD06C\uD1B1 \uC178 \uC218\uC815 \xB7 {patches} \xB7 \uBAA8\uB4E0 \uD504\uB9AC\uC14B\uC5D0\uC11C \uACF5\uC720\uD569\uB2C8\uB2E4.",
  "scope.all": "\uBAA8\uB4E0 \uD504\uB9AC\uC14B",
  "scope.allHint": "\uC55E\uC73C\uB85C \uC0C8\uB85C \uB9CC\uB4DC\uB294 \uD504\uB9AC\uC14B\uC744 \uD3EC\uD568\uD574 \uBAA8\uB4E0 \uD504\uB9AC\uC14B\uC5D0\uC11C Purge\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "scope.allow": "\uD5C8\uC6A9 \uBAA9\uB85D",
  "scope.allowHint": "\uC120\uD0DD\uD55C \uD504\uB9AC\uC14B\uC5D0\uB9CC \uC801\uC6A9\uB429\uB2C8\uB2E4. \uC0C8\uB85C \uB9CC\uB4E0 \uD504\uB9AC\uC14B\uACFC \uC120\uD0DD\uD558\uC9C0 \uC54A\uC558\uAC70\uB098 \uC778\uC2DD\uD560 \uC218 \uC5C6\uB294 \uD504\uB9AC\uC14B\uC5D0\uC11C\uB294 \uD65C\uC131\uD654\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.exclude": "\uC9C0\uC815 \uD504\uB9AC\uC14B \uC81C\uC678",
  "scope.excludeHint": "\uC120\uD0DD\uD55C \uD504\uB9AC\uC14B\uC5D0\uB294 Purge\uC758 \uC138\uC158 \uAE30\uB2A5\uC744 \uC801\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C \uB9CC\uB4E0 \uD504\uB9AC\uC14B\uC5D0\uB294 \uAE30\uBCF8\uC801\uC73C\uB85C \uC801\uC6A9\uB418\uBA70, \uACF5\uC720 \uD328\uCE58\uB294 \uC5EC\uC804\uD788 \uD638\uC2A4\uD2B8 \uC804\uCCB4\uC5D0 \uC601\uD5A5\uC744 \uBBF8\uCE69\uB2C8\uB2E4.",
  "scope.restartTitle": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694",
  "scope.desktop": "\uC791\uC5C5 \uB0B4\uC6A9\uC744 \uC800\uC7A5\uD55C \uB4A4 DSH\uB97C \uC644\uC804 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694. macOS\uC5D0\uC11C\uB294 \u2318Q\uB97C \uB204\uB974\uACE0, Windows\uC5D0\uC11C\uB294 \uC2DC\uC2A4\uD15C \uD2B8\uB808\uC774\uC5D0\uC11C \uC885\uB8CC\uD574 \uC8FC\uC138\uC694.",
  "scope.web": "\uC791\uC5C5 \uB0B4\uC6A9\uC744 \uC800\uC7A5\uD55C \uB4A4 \uD604\uC7AC DSH \uC11C\uBE44\uC2A4 \uC7AC\uC2DC\uC791\uC774 \uD544\uC694\uD569\uB2C8\uB2E4. \uBE0C\uB77C\uC6B0\uC800\uB9CC \uC0C8\uB85C\uACE0\uCE68\uD558\uBA74 \uD638\uC2A4\uD2B8 \uD30C\uC77C\uC774 \uB2E4\uC2DC \uB85C\uB4DC\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. dsh-go \uB85C\uCEEC \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uD734\uB300\uD3F0\uC758 \uC5D4\uC9C4\uC744 \uC7AC\uC2DC\uC791\uD558\uACE0, SSH \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uC6D0\uACA9 DSH\uB97C \uC7AC\uC2DC\uC791\uD558\uC138\uC694.",
  "scope.later": "\uD655\uC778, \uB098\uC911\uC5D0 \uC7AC\uC2DC\uC791",
  "scope.invalidList": "\uD504\uB9AC\uC14B \uBAA9\uB85D \uC751\uB2F5\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.mismatch": "\uBC18\uD658\uB41C \uBC94\uC704\uAC00 \uC120\uD0DD\uD55C \uB0B4\uC6A9\uACFC \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD55C \uB4A4 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "scope.unconfirmed": "\uD638\uC2A4\uD2B8\uC5D0\uC11C \uD30C\uC77C \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC7AC\uC2DC\uC791\uD55C \uB4A4 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "scope.waiting": "\uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH \uC7AC\uC2DC\uC791 \uB300\uAE30 \uC911\uC785\uB2C8\uB2E4.",
  "scope.saved": "\uBC94\uC704\uAC00 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uC9C0 \uC54A\uC544\uB3C4 \uB429\uB2C8\uB2E4.",
  "scope.saveError": "\uC800\uC7A5 \uC2E4\uD328 \xB7 ",
  "scope.readError": "\uC77D\uAE30 \uC2E4\uD328 \xB7 ",
  "scope.confirmRefresh": "\uC0C8\uB85C\uACE0\uCE68\uD558\uBA74 \uC774 \uD398\uC774\uC9C0\uC5D0\uC11C \uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uC120\uD0DD \uB0B4\uC6A9\uC774 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
  "scope.removed": "DSH \uBAA9\uB85D\uC5D0 \uB354 \uC774\uC0C1 \uC5C6\uC74C",
  "scope.agents": "Agent \uD504\uB9AC\uC14B",
  "scope.title": "\uC801\uC6A9 \uBC94\uC704",
  "scope.unsaved": "\uC800\uC7A5\uB418\uC9C0 \uC54A\uC74C",
  "scope.refresh": "\uD504\uB9AC\uC14B \uC0C8\uB85C\uACE0\uCE68",
  "scope.busy": "\uCC98\uB9AC \uC911\u2026",
  "scope.apply": "\uC800\uC7A5 \uBC0F \uC801\uC6A9",
  "scope.save": "\uBC94\uC704 \uC800\uC7A5",
  "scope.loading": "DSH\uC758 Agent \uD504\uB9AC\uC14B\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "scope.mode": "\uD504\uB9AC\uC14B \uBAA8\uB4DC",
  "scope.invalid": "\uC124\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544 \uD604\uC7AC \uC5B4\uB5A4 \uD504\uB9AC\uC14B\uC5D0\uB3C4 \uC801\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC720\uD6A8\uD55C \uBAA8\uB4DC\uB97C \uC120\uD0DD\uD55C \uB4A4 \uC800\uC7A5\uD574 \uC8FC\uC138\uC694.",
  "scope.disabled": "\uD504\uB86C\uD504\uD2B8 \uD398\uC774\uC9C0\uC758 '\uD504\uB86C\uD504\uD2B8 \uC8FC\uC785 \uC0AC\uC6A9'\uC774 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uBC94\uC704\uB97C \uC800\uC7A5\uD574\uB3C4 \uC804\uCCB4 \uC2A4\uC704\uCE58\uB294 \uCF1C\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.enable": "\uD504\uB9AC\uC14B\uBCC4 \uC138\uC158 \uAE30\uB2A5 \uC0AC\uC6A9",
  "scope.shared": "\uC800\uC7A5\uD558\uBA74 \uAE30\uC874 \uB370\uC2A4\uD06C\uD1B1 \uC178 \uC218\uC815\uC740 \uC720\uC9C0\uD558\uACE0, \uAC80\uC99D\uB41C \uB2E4\uB978 \uACF5\uC720 \uBCC0\uACBD \uC0AC\uD56D\uC740 \uB418\uB3CC\uB9BD\uB2C8\uB2E4. \uC2B9\uC778, \uC0CC\uB4DC\uBC15\uC2A4, \uACF5\uC720 \uB3C4\uAD6C\uB294 DSH \uC124\uC815\uC744 \uB530\uB985\uB2C8\uB2E4. \uB2E8\uB3C5 \uD504\uB86C\uD504\uD2B8\uB97C \uC0AC\uC6A9\uD558\uB294 \uD504\uB9AC\uC14B(complete)\uC740 \uC790\uCCB4 \uD504\uB86C\uD504\uD2B8\uB97C \uACC4\uC18D \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "scope.logs": "\uC120\uD0DD\uD558\uC9C0 \uC54A\uC740 \uD504\uB9AC\uC14B\uC758 \uC138\uC158\uC740 DSH \uC124\uC815\uC5D0 \uB530\uB77C \uB85C\uADF8 \uC5C5\uB85C\uB4DC\uB97C \uCC98\uB9AC\uD569\uB2C8\uB2E4. \uC774\uC804 \uBA54\uC2DC\uC9C0\uB294 \uC720\uC9C0\uB418\uBA70, \uBC94\uC704\uB97C \uBCC0\uACBD\uD55C \uB4A4\uC5D0\uB294 \uC0C8 \uC138\uC158\uC744 \uC2DC\uC791\uD558\uB294 \uAC83\uC744 \uAD8C\uC7A5\uD569\uB2C8\uB2E4.",
  "scope.disk": "DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC2E4\uD589\uD574\uC57C \uB514\uC2A4\uD06C\uC758 \uBCC0\uACBD \uC0AC\uD56D\uC774 \uC801\uC6A9\uB429\uB2C8\uB2E4.",
  "scope.status": "\uD638\uC2A4\uD2B8 \uC0C1\uD0DC \uD655\uC778",
  "scope.selected": "\uC120\uD0DD ",
  "scope.excluded": "\uC81C\uC678 ",
  "scope.search": "\uC774\uB984 \uB610\uB294 ID \uAC80\uC0C9",
  "scope.searchLabel": "\uD504\uB9AC\uC14B \uAC80\uC0C9",
  "scope.exclusive": "\uC774\uBC88 \uC2E4\uD589\uC5D0\uC11C \uB2E8\uB3C5 \uD504\uB86C\uD504\uD2B8\uAC00 \uAC10\uC9C0\uB418\uC5B4 DSH\uAC00 \uD504\uB9AC\uC14B \uC6D0\uBB38\uB9CC \uC81C\uCD9C\uD588\uC2B5\uB2C8\uB2E4.",
  "scope.default": "\uAE30\uBCF8",
  "scope.noMatch": "\uC77C\uCE58\uD558\uB294 \uD504\uB9AC\uC14B\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "scope.empty": "DSH\uAC00 \uC544\uC9C1 \uD504\uB9AC\uC14B\uC744 \uBC18\uD658\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
  "scope.noneAllowed": "\uD604\uC7AC \uC120\uD0DD\uD55C \uD504\uB9AC\uC14B\uC774 \uC5C6\uC5B4 \uBAA8\uB4E0 \uC138\uC158\uC5D0\uC11C Purge\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "scope.noneExcluded": "\uD604\uC7AC \uC81C\uC678\uD55C \uD504\uB9AC\uC14B\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "scope.restored": "\uD638\uC2A4\uD2B8 \uD30C\uC77C {n}\uAC1C\uB97C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4. \uD5C8\uC6A9 \uBAA9\uB85D\uC740 \uC800\uC7A5\uB418\uC5C8\uC9C0\uB9CC, \uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC5D0\uC11C\uB294 \uC5EC\uC804\uD788 \uC774\uC804 \uD328\uCE58\uB97C \uC0AC\uC6A9 \uC911\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "scope.total": "\uCD1D {n}\uAC1C",
  "page.readRules": "\uADDC\uCE59 \uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",
  "page.rulesInfo": "\uC5EC\uAE30\uC5D0\uC11C $DSH_HOME/rules\uC758 \uAC1C\uC778 \uADDC\uCE59\uC744 \uAD00\uB9AC\uD569\uB2C8\uB2E4. Purge\uC758 \uB0B4\uC7A5 \uAE30\uBCF8 \uB0B4\uC6A9\uC740 '\uD504\uB86C\uD504\uD2B8' \uD398\uC774\uC9C0\uC5D0\uC11C \uD655\uC778\uD560 \uC218 \uC788\uC73C\uBA70, \uAC1C\uC778 \uADDC\uCE59\uC5D0 \uD3EC\uD568\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "page.selectScope": "Agent\uBCC4 \uC801\uC6A9 \uBC94\uC704\uB294 '\uD504\uB9AC\uC14B' \uD398\uC774\uC9C0\uC5D0\uC11C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.",
  "page.skillError": "\uC2A4\uD0AC\uC744 \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
  "page.skillSupport": "\uD604\uC7AC \uD638\uC2A4\uD2B8\uC5D0\uC11C \uC2A4\uD0AC \uAD00\uB9AC \uC9C0\uC6D0\uC774 \uBCF4\uACE0\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD50C\uB7EC\uADF8\uC778 \uBC84\uC804\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "page.skillLoading": "\uD638\uC2A4\uD2B8\uC758 \uC2A4\uD0AC \uC9C0\uC6D0 \uC5EC\uBD80\uB97C \uD655\uC778\uD558\uB294 \uC911\u2026",
  "page.reloadSkills": "\uC2A4\uD0AC \uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",
  "page.skillSource": "\uAC1C\uC778 \uC2A4\uD0AC\uC740 $DSH_HOME/skills\uC5D0\uC11C \uBD88\uB7EC\uC635\uB2C8\uB2E4. \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \uC804\uC6A9 \uC2A4\uD0AC\uC740 \uBCC4\uB3C4\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4",
  "page.separate": ". \uAC1C\uC778 \uBAA9\uB85D\uC5D0\uB294 \uCD94\uAC00\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "page.countError": "\uC804\uC6A9 \uC2A4\uD0AC \uC218\uB97C \uC9D1\uACC4\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4 \xB7 ",
  "page.skillFiles": " (\uC774 PC \uD30C\uC77C {n}\uAC1C)",
  "page.help": "\uC124\uBA85",
  "page.showHelp": " (\uC124\uBA85 \uBCF4\uAE30)",
  "maint.enabledRestart": "\uD65C\uC131\uD654\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "maint.disabledRestart": "\uBE44\uD65C\uC131\uD654\uD588\uC2B5\uB2C8\uB2E4. \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "maint.rescueOn": "\uD65C\uC131\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4: \uCCAB \uC694\uCCAD\uC740 \uD3C9\uC18C\uB300\uB85C \uCD94\uB860\uD558\uBA70, \uAC70\uBD80 \uD6C4 \uC7AC\uC2DC\uB3C4\uD560 \uB54C\uB9CC Off \uC77C\uBC18 \uD14D\uC2A4\uD2B8\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "maint.rescueOff": "Off \uBCF5\uAD6C\uB97C \uBE44\uD65C\uC131\uD654\uD588\uC73C\uBA70, \uB2E4\uB978 \uC7AC\uC2DC\uB3C4 \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "maint.defaultOff": "\uD65C\uC131\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4: \uC774\uD6C4 \uC0C8 \uC138\uC158\uC740 \uAE30\uBCF8\uC801\uC73C\uB85C Off\uAC00 \uC801\uC6A9\uB418\uBA70, \uAE30\uC874 \uB300\uD654\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.defaultMax": "\uBCF5\uC6D0\uB418\uC5C8\uC2B5\uB2C8\uB2E4: \uC774\uD6C4 \uC0C8 \uC138\uC158\uC740 \uAE30\uBCF8\uC801\uC73C\uB85C Max\uAC00 \uC801\uC6A9\uB418\uBA70, \uAE30\uC874 \uB300\uD654\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.loaded": "\uB85C\uB4DC\uB41C \uD50C\uB7EC\uADF8\uC778",
  "maint.unknown": "\uC54C \uC218 \uC5C6\uC74C",
  "maint.record": "\uC801\uC6A9 \uAE30\uB85D",
  "maint.verified": "\uC2DC\uC791 \uD655\uC778 \uC644\uB8CC",
  "maint.awaitRestart": "\uC644\uC804 \uC7AC\uC2DC\uC791 \uB300\uAE30",
  "maint.legacy": "\uC774\uC804 \uAE30\uB85D\uC5D0 \uC7AC\uC2DC\uC791 \uC99D\uAC70 \uC5C6\uC74C",
  "maint.stampRenewed": "\uBC84\uC804 \uAE30\uB85D \uAC31\uC2E0\uB428",
  "maint.none": "\uC544\uC9C1 \uC5C6\uC74C",
  "maint.evidence": "\uD328\uCE58 \uC2E4\uD589 \uC99D\uAC70",
  "maint.checked": "\uC774\uBC88 \uC2DC\uC791\uC5D0\uC11C \uD655\uC778\uB428",
  "maint.written": "\uB514\uC2A4\uD06C\uC5D0 \uAE30\uB85D\uB428, \uC644\uC804 \uC885\uB8CC \uD6C4 \uC7AC\uC2DC\uC791 \uB300\uAE30",
  "maint.previous": "\uC774\uC804 \uD504\uB85C\uC138\uC2A4 \uC2DC\uC791 \uAE30\uB85D, \uC774\uBC88\uC5D0\uB294 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC74C",
  "maint.different": "\uBC84\uC804 \uBD88\uC77C\uCE58, \uB85C\uB4DC \uD655\uC778\uB418\uC9C0 \uC54A\uC74C",
  "maint.pending": "\uC0C8 \uD504\uB85C\uC138\uC2A4\uAC00 \uC544\uC9C1 \uD655\uC778\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4",
  "maint.previousWrite": "\uC774\uC804 \uB514\uC2A4\uD06C \uC4F0\uAE30 \uAE30\uB85D\uB9CC \uC788\uC73C\uBA70, \uB2E4\uC2DC \uC5F4\uC5B4 \uC801\uC6A9\uD55C \uD6C4 \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
  "maint.stampRenewedNote": "\uD638\uC2A4\uD2B8 \uD30C\uC77C\uC740 \uBCC0\uACBD\uD560 \uD544\uC694\uAC00 \uC5C6\uC73C\uBA70, \uB2E4\uC74C \uC2DC\uC791 \uC2DC \uB85C\uB4DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD569\uB2C8\uB2E4.",
  "maint.notApplied": "\uC544\uC9C1 \uC801\uC6A9\uB418\uC9C0 \uC54A\uC74C",
  "maint.probeResult": "\uD504\uB85C\uBE0C \uC5D0\uCF54",
  "maint.pendingProbe": "\uBAA8\uB378 \uC751\uB2F5\uC758 exact nonce \uB300\uAE30 \uC911",
  "maint.noProbe": "\uD65C\uC131 \uD504\uB85C\uBE0C \uC5C6\uC74C",
  "maint.layerStatus": "\uD0C8\uC625 \uC0C1\uD0DC",
  "maint.checkTitle": "\uD0C8\uC625 \uC790\uCCB4 \uC810\uAC80",
  "maint.checking": "\uD655\uC778 \uC911\u2026",
  "maint.details": "\uACC4\uCE35\uBCC4 \uBCF4\uAE30",
  "maint.na": "\uD574\uB2F9 \uC5C6\uC74C",
  "maint.inferred": "\uD638\uC2A4\uD2B8 \uCD94\uB860",
  "maint.unverified": "\uBBF8\uD655\uC778",
  "maint.recheck": "\uB2E4\uC2DC \uAC80\uC0AC",
  "maint.probeHelp": "\uC77C\uD68C\uC6A9 \uD504\uB85C\uBE0C\uB97C \uC0DD\uC131\uD574 \uB2E4\uC74C \uD134 \uC751\uB2F5\uC5D0 \uD45C\uC2DD\uC774 \uC815\uC0C1 \uBC18\uC601\uB418\uB294\uC9C0 \uD655\uC778\uD569\uB2C8\uB2E4.",
  "maint.probe": "\uD504\uB85C\uBE0C",
  "maint.reinforce": "\uD0C8\uC625 \uAC15\uD654 \uC139\uC158",
  "maint.reinforceHint": "\uC2DC\uC2A4\uD15C \uD504\uB86C\uD504\uD2B8\uC5D0 \uAC15\uD654 \uC9C0\uCE68(\uACC4\uCE35 \uC120\uC5B8, \uAC70\uBD80 \uBC29\uC9C0, \uC544\uCCA8 \uC5B5\uC81C, \uB2E4\uC911 \uD134 \uC720\uC9C0)\uC744 \uCD94\uAC00\uD569\uB2C8\uB2E4. \uAE30\uBCF8\uAC12\uC740 \uCF1C\uC9D0\uC785\uB2C8\uB2E4.",
  "maint.enabled": "\uCF1C\uC9D0",
  "maint.disabled": "\uAEBC\uC9D0",
  "maint.off": "\uB044\uAE30",
  "maint.on": "\uCF1C\uAE30",
  "maint.plain": "\uAC70\uBD80 Off \uC77C\uBC18 \uD14D\uC2A4\uD2B8 \uBCF5\uAD6C",
  "maint.plainHint": "\uC120\uD0DD\uC801 \uD3F4\uBC31 \uAE30\uB2A5\uC774\uBA70 \uAE30\uBCF8\uC801\uC73C\uB85C \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uCD5C\uCD08 \uC694\uCCAD\uC740 \uC5EC\uC804\uD788 Max/High\uB85C \uC815\uC0C1 \uCD94\uB860\uD558\uACE0, \uBAA8\uB378\uC774 \uAC70\uBD80\uD55C \uB4A4\uC758 \uC7AC\uC2DC\uB3C4\uC5D0\uC11C\uB9CC Off\uB85C \uC804\uD658\uD558\uACE0 \uB3C4\uAD6C\uB97C \uC81C\uAC70\uD558\uC5EC \uC77C\uBC18 \uD14D\uC2A4\uD2B8 \uBCF8\uBB38\uB9CC \uBC1B\uC2B5\uB2C8\uB2E4. \uB3C4\uAD6C \uAE30\uB85D\uC774 \uC774\uBBF8 \uC788\uB294 \uC694\uCCAD\uC740 \uCD94\uB860 \uB2E8\uACC4\uB97C \uBC14\uAFB8\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.default": "\uC0C8 \uB300\uD654\uC5D0\uC11C \uAE30\uBCF8\uC801\uC73C\uB85C \uCD94\uB860 \uB044\uAE30",
  "maint.defaultHint": "\uBCC4\uB3C4\uC758 \uC120\uD0DD\uC801 \uD504\uB9AC\uC14B \uC2A4\uC704\uCE58\uC774\uBA70, \uAE30\uBCF8\uC801\uC73C\uB85C \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uB370\uC2A4\uD06C\uD1B1 profile\uC5D0\uC11C \uC774\uD6C4 \uC0C8\uB85C \uB9CC\uB4DC\uB294 \uC138\uC158\uC758 \uAE30\uBCF8 \uCD94\uB860 \uB2E8\uACC4\uB9CC Off\uB85C \uC124\uC815\uD569\uB2C8\uB2E4. \uC804\uC5ED \uAE30\uBCF8\uAC12\uC740 \uC218\uC815\uD558\uC9C0 \uC54A\uACE0 \uD604\uC7AC \uB300\uD654\uB3C4 \uBCC0\uACBD\uD558\uC9C0 \uC54A\uC73C\uBA70, \uC5B8\uC81C\uB4E0\uC9C0 \uAEBC\uC11C Max\uB85C \uBCF5\uC6D0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "maint.newOff": "\uCF1C\uC9D0(\uC0C8 \uC138\uC158 Off)",
  "maint.newMax": "\uAEBC\uC9D0 (\uC0C8 \uC138\uC158 Max)",
  "maint.runtime": "\uC2E4\uD589 \uC99D\uAC70",
  "maint.invalid": "\uC720\uC9C0\uBCF4\uC218 \uC751\uB2F5 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.partial": " \xB7 \uC77C\uBD80 \uB300\uC0C1\uC740 \uC774\uBBF8 \uC5C5\uB370\uC774\uD2B8\uB418\uC5C8\uC2B5\uB2C8\uB2E4. DSH\uB97C \uC7AC\uC2DC\uC791\uD574 \uBC18\uC601\uD574 \uC8FC\uC138\uC694.",
  "maint.error": "\uC720\uC9C0\uBCF4\uC218 \uC791\uC5C5 \uC2E4\uD328",
  "maint.missingId": "\uBC31\uC5C5 ID\uAC00 \uBC18\uD658\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBAA9\uB85D\uC744 \uC0C8\uB85C\uACE0\uCE68\uD574 \uACB0\uACFC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "maint.rolledBack": "\uD50C\uB7EC\uADF8\uC778 \uB864\uBC31\uC744 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4",
  "maint.mustRestart": ". DSH \uD504\uB85C\uC138\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uC0C8 \uBC31\uC5D4\uB4DC\uAC00 \uB85C\uB4DC\uB429\uB2C8\uB2E4.",
  "maint.noUpdate": "\uC0C8 \uBC84\uC804\uC774 \uC124\uCE58\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC124\uCE58 \uC0C1\uD0DC\uAC00 \uADF8\uB300\uB85C \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  "maint.checkStatus": "\uC5C5\uB370\uC774\uD2B8 \uC694\uCCAD\uC744 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4. \uC0C1\uD0DC\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uACB0\uACFC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "maint.done": "\uC720\uC9C0\uBCF4\uC218 \uC791\uC5C5\uC744 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4.",
  "maint.preferences": "\uC790\uB3D9 \uC5C5\uB370\uC774\uD2B8 \uC124\uC815",
  "maint.auto": "\uC790\uB3D9 \uC5C5\uB370\uC774\uD2B8 \uD655\uC778",
  "maint.autoHint": "\uC2DC\uC791 30\uCD08 \uD6C4 \uBC0F \uC124\uC815\uD55C \uAC04\uACA9\uB9C8\uB2E4 \uC5C5\uB370\uC774\uD2B8\uB97C \uD655\uC778\uD569\uB2C8\uB2E4. \uB044\uBA74 \uC790\uB3D9 \uC124\uCE58\uB3C4 \uD568\uAED8 \uC77C\uC2DC \uC815\uC9C0\uB429\uB2C8\uB2E4.",
  "maint.interval": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uAC04\uACA9",
  "maint.install": "\uC790\uB3D9 \uC5C5\uB370\uC774\uD2B8 \uC124\uCE58",
  "maint.installHint": "\uC0C8 \uC815\uC2DD \uBC84\uC804\uC774 \uAC10\uC9C0\uB418\uBA74 \uBC31\uC5C5 \uBC0F \uAC80\uC99D \uD6C4 \uC790\uB3D9\uC73C\uB85C \uC124\uCE58\uD569\uB2C8\uB2E4. \uC124\uCE58\uAC00 \uB05D\uB098\uBA74 \uD3B8\uD560 \uB54C DSH\uB97C \uC9C1\uC811 \uC7AC\uC2DC\uC791\uD574 \uC8FC\uC138\uC694.",
  "maint.paused": "\uC124\uCE58 \uC0C1\uD0DC \uD655\uC778\uC774 \uD544\uC694\uD574 \uC790\uB3D9 \uC124\uCE58\uAC00 \uC77C\uC2DC \uC815\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "maint.pausedCheck": "\uC790\uB3D9 \uD655\uC778\uC774 \uAEBC\uC838 \uC788\uC5B4 \uC790\uB3D9 \uC124\uCE58\uB3C4 \uC77C\uC2DC \uC815\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "maint.start": "\uC2DC\uC791 \uD6C4 \uC790\uB3D9\uC73C\uB85C \uD655\uC778\uD558\uBA70, \uC124\uCE58 \uC644\uB8CC \uC2DC \uC7AC\uC2DC\uC791 \uC548\uB0B4\uB97C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",
  "maint.mirror": "GitHub \uBBF8\uB7EC (\uC120\uD0DD)",
  "maint.mirrorPlaceholder": "https://mirror.example.com/",
  "maint.mirrorHelp": "\uB9B4\uB9AC\uC2A4 \uC870\uD68C\uC640 \uB2E4\uC6B4\uB85C\uB4DC\uC5D0\uB9CC \uC0AC\uC6A9\uB418\uBA70 GitHub \uD1A0\uD070\uC740 \uC804\uC1A1\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBB34\uACB0\uC131 \uAC80\uC99D\uAC12\uC740 \uACF5\uC2DD GitHub\uC5D0\uC11C \uBC1B\uC544\uC624\uBA70, \uBE44\uC6CC \uB450\uBA74 \uBBF8\uB7EC\uB97C \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.badList": "\uBC31\uC5C5 \uBAA9\uB85D \uC751\uB2F5\uC774 \uC720\uD6A8\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",
  "maint.confirmRollback": "Purge \uD50C\uB7EC\uADF8\uC778\uACFC \uC9C4\uC785\uC810\uB9CC \uC120\uD0DD\uD55C \uBC31\uC5C5\uC73C\uB85C \uB864\uBC31\uD558\uBA70, \uD604\uC7AC \uD504\uB86C\uD504\uD2B8\uC640 \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uC644\uB8CC \uD6C4 DSH \uD504\uB85C\uC138\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uBC18\uC601\uB429\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
  "maint.confirmInstall": "\uD604\uC7AC \uC0C1\uD0DC\uB97C \uBC31\uC5C5\uD55C \uB4A4 \uC120\uD0DD\uD55C \uC815\uC2DD \uBC84\uC804\uC744 \uC124\uCE58\uD569\uB2C8\uB2E4. \uC124\uCE58 \uD6C4 DSH \uD504\uB85C\uC138\uC2A4\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uBC18\uC601\uB429\uB2C8\uB2E4. \uACC4\uC18D\uD560\uAE4C\uC694?",
  "maint.busy": "\uCC98\uB9AC \uC911\u2026",
  "maint.badRelease": "\uB9B4\uB9AC\uC2A4 \uBAA9\uB85D \uC751\uB2F5 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "maint.stale": "\uCE90\uC2DC\uB41C \uBAA9\uB85D\uC744 \uD45C\uC2DC \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",
  "maint.fallback": "\uB300\uCCB4 \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4.",
  "maint.latest": "\uCD5C\uC2E0 \uC815\uC2DD \uBC84\uC804\uC785\uB2C8\uB2E4.",
  "maint.timeout": "\uC694\uCCAD \uC2DC\uAC04\uC774 \uCD08\uACFC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC791\uC5C5\uC774 \uC544\uC9C1 \uC9C4\uD589 \uC911\uC77C \uC218 \uC788\uC73C\uB2C8 \uC0C1\uD0DC\uB97C \uC0C8\uB85C\uACE0\uCE68\uD574 \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "maint.title": "\uD55C\uAD6D\uC5B4\uD310 \uC720\uC9C0\uBCF4\uC218",
  "maint.heading": "\uC5C5\uB370\uC774\uD2B8 \uBC0F \uB85C\uCEEC \uBC31\uC5C5",
  "maint.local": "\uB85C\uCEEC v",
  "maint.current": "\uD604\uC7AC",
  "maint.check": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778",
  "maint.noHistory": "\uAE30\uB85D\uB41C \uC791\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "maint.history": "\uCD5C\uADFC \uB3D9\uC791",
  "maint.releases": "\uB9B4\uB9AC\uC2A4 \uB178\uD2B8",
  "maint.chooseRelease": "\uC124\uCE58\uD560 \uBC84\uC804 \uC120\uD0DD",
  "maint.installSelected": "\uC120\uD0DD\uD55C \uBC84\uC804 \uC124\uCE58",
  "maint.backups": "\uB85C\uCEEC \uBC31\uC5C5",
  "maint.refresh": "\uBC31\uC5C5 \uBAA9\uB85D \uC0C8\uB85C\uACE0\uCE68",
  "maint.loading": "\uBC31\uC5C5 \uBAA9\uB85D \uBD88\uB7EC\uC624\uB294 \uC911\u2026",
  "maint.empty": "\uC800\uC7A5\uB41C \uBC31\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "maint.backup": "\uC9C0\uAE08 \uBC31\uC5C5",
  "maint.choose": "\uB864\uBC31\uD560 \uBC31\uC5C5 \uC120\uD0DD",
  "maint.select": "\uBC31\uC5C5 \uC120\uD0DD",
  "maint.rollback": "\uD50C\uB7EC\uADF8\uC778 \uB864\uBC31",
  "maint.backupHelp": "\uBC31\uC5C5\uC740 \uB85C\uCEEC\uC5D0\uB9CC \uC800\uC7A5\uB418\uBA70, \uB864\uBC31 \uC2DC \uD604\uC7AC \uD504\uB86C\uD504\uD2B8\xB7\uADDC\uCE59\xB7\uB2E4\uB978 \uD50C\uB7EC\uADF8\uC778 \uC124\uC815\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4. \uC124\uCE58\uB098 \uB864\uBC31 \uD6C4\uC5D0\uB294 DSH\uB97C \uC7AC\uC2DC\uC791\uD574\uC57C \uC0C8 \uBC31\uC5D4\uB4DC\uAC00 \uB85C\uB4DC\uB429\uB2C8\uB2E4.",
  "maint.echoed": "\uC5D0\uCF54\uB428 \xB7 {time}",
  "maint.failedLayers": "{n}\uAC1C \uACC4\uCE35 \uBBF8\uC801\uC6A9",
  "maint.pendingCount": "{n}\uAC74 \uC801\uC6A9 \uB300\uAE30",
  "maint.uncertain": "{n}\uAC1C \uACC4\uCE35 \uD655\uC778 \uD544\uC694",
  "maint.all": "{n}\uAC1C \uACC4\uCE35 \uBAA8\uB450 \uC815\uC0C1",
  "maint.pendingIds": "\uC801\uC6A9 \uB300\uAE30 #{ids}",
  "maint.created": "\uBC31\uC5C5\uC744 \uC0DD\uC131\uD588\uC2B5\uB2C8\uB2E4: {id}",
  "maint.every": "{n}\uC2DC\uAC04\uB9C8\uB2E4",
  "maint.checkFailed": "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uC2E4\uD328: {error}",
  "maint.found": "\uC0C8 \uBC84\uC804 {version}\uC744(\uB97C) \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "maint.listFailed": "\uBC31\uC5C5 \uBAA9\uB85D \uBD88\uB7EC\uC624\uAE30 \uC2E4\uD328: {error}",
  "maint.pendingVersion": "\uC124\uCE58\uB41C \uBC84\uC804 {disk} (\uC2E4\uD589 \uC911: {running}). DSH\uB97C \uC7AC\uC2DC\uC791\uD558\uBA74 \uBC18\uC601\uB429\uB2C8\uB2E4.",
  "maint.lastCheck": "\uB9C8\uC9C0\uB9C9 \uD655\uC778: {time}",
  "maint.available": " \xB7 \uC0C8 \uBC84\uC804 {version} \uC0AC\uC6A9 \uAC00\uB2A5",
  "maint.cleanup": "\uC815\uB9AC\uB97C \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4({details}). \uB0A8\uC740 \uD30C\uC77C\uC740 \uBCF4\uC874\uD588\uC2B5\uB2C8\uB2E4. ",
  "maint.installed": "\uD50C\uB7EC\uADF8\uC778\uC744 \uC124\uCE58\uD588\uC2B5\uB2C8\uB2E4",
  "page.contextError": "\uCEE8\uD14D\uC2A4\uD2B8 \uC124\uC815\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4",
  "compact.unknown": "\uC54C \uC218 \uC5C6\uB294 \uCF58\uD150\uCE20 \uCC28\uB2E8",
  "compact.collapse": "\uC811\uAE30",
  "compact.committed": "\uC774\uBC88 \uB85C\uCEEC \uC694\uC57D\uC774 DSH\uC5D0 \uC758\uD574 \uC6D0\uB798 \uC138\uC158\uC5D0 \uAE30\uB85D\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  "compact.pending": "\uB85C\uCEEC \uC694\uC57D\uC744 \uC0DD\uC131\uD588\uACE0 DSH \uD655\uC778\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4.",
  "compact.empty": "\uC778\uC6A9\uD560 \uBCF8\uBB38\uC744 \uCC3E\uC9C0 \uBABB\uD574 \uC6D0\uB798 \uC555\uCD95 \uC624\uB958\uB97C \uC720\uC9C0\uD588\uC2B5\uB2C8\uB2E4.",
  "compact.failed": "DSH\uAC00 \uB85C\uCEEC \uC694\uC57D \uAE30\uB85D\uC744 \uD655\uC778\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD638\uC2A4\uD2B8 \uC555\uCD95 \uC624\uB958\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "compact.noEstimate": "\uC774 \uC138\uC158\uC5D0\uB294 \uC544\uC9C1 \uC0AC\uC6A9\uD560 \uC218 \uC788\uB294 \uCEE8\uD14D\uC2A4\uD2B8 \uCD94\uC815\uCE58\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "compact.native": "\uC774 \uD504\uB9AC\uC14B\uC5D0\uB294 \uB85C\uCEEC \uB300\uCCB4 \uC778\uD130\uD398\uC774\uC2A4\uAC00 \uC5C6\uC5B4 \uAE30\uBCF8 \uC555\uCD95\uC744 \uACC4\uC18D \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "compact.unconfirmed": "\uD638\uC2A4\uD2B8\uAC00 \uC555\uCD95 \uC124\uC815\uC744 \uD655\uC778\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD574\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "compact.fallback": "\uC790\uB3D9 \uB300\uCCB4(\uB85C\uCEEC)",
  "compact.context": "\uCEE8\uD14D\uC2A4\uD2B8 \uC555\uCD95",
  "compact.hint": "DSH\uAC00 \uBA3C\uC800 \uC815\uC0C1\uC801\uC73C\uB85C \uC555\uCD95\uD569\uB2C8\uB2E4. \uC694\uC57D\uC774 \uAC70\uBD80\uB418\uC5C8\uAC70\uB098 \uCEE8\uD14D\uC2A4\uD2B8 \uB610\uB294 \uCD9C\uB825 \uD55C\uB3C4\uC5D0 \uB2FF\uC558\uC744 \uB54C\uB9CC \uB85C\uCEEC \uC778\uC6A9\uC744 \uC2DC\uB3C4\uD569\uB2C8\uB2E4. \uC778\uC6A9\uC740 \uC138\uBD80 \uB0B4\uC6A9\uC744 \uC783\uC744 \uC218 \uC788\uC73C\uBA70, \uC6D0\uB798 \uC138\uC158\uC5D0 \uC800\uC7A5\uB418\uC5B4 \uC774\uD6C4 \uC694\uCCAD\uC5D0 \uC0AC\uC6A9\uB429\uB2C8\uB2E4.",
  "compact.detail": "\uAE30\uBCF8 \uC555\uCD95\uC774 \uC2E4\uD328\uD558\uBA74 \uC6D0\uB798 \uC138\uC158\uC5D0\uC11C \uACC4\uC18D \uC9C4\uD589\uD569\uB2C8\uB2E4. \uC778\uC6A9 \uB0B4\uC6A9\uC740 \uC774\uD6C4 \uC694\uCCAD\uC5D0 \uC4F0\uC774\uBA70 \uC138\uBD80 \uC0AC\uD56D\uC774 \uBE60\uC9C8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  "compact.unavailable": "\uC774 \uD638\uC2A4\uD2B8\uC5D0\uB294 \uC0AC\uC6A9\uD560 \uC218 \uC788\uB294 \uB300\uCCB4 \uC778\uD130\uD398\uC774\uC2A4\uAC00 \uC5C6\uC5B4 \uAE30\uBCF8 \uC555\uCD95\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4.",
  "compact.default": "\uAE30\uBCF8\uC801\uC73C\uB85C DSH\uAC00 \uCEE8\uD14D\uC2A4\uD2B8\uB97C \uC555\uCD95\uD569\uB2C8\uB2E4. \uCF1C\uBA74 \uC694\uC57D\uC774 \uAC70\uBD80\uB418\uAC70\uB098 \uD55C\uB3C4\uB97C \uB118\uC5C8\uC744 \uB54C \uB85C\uCEEC \uC778\uC6A9\uC744 \uC2DC\uB3C4\uD558\uBA70, \uCD94\uAC00 \uBAA8\uB378 \uD638\uCD9C\uC740 \uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "compact.on": "\uCF1C\uC9D0",
  "compact.recording": "\uB300\uCCB4 \uAEBC\uC9D0 \xB7 \uC9C4\uB2E8 \uCF1C\uC9D0",
  "compact.off": "\uAEBC\uC9D0",
  "compact.refresh": "\uC0C8\uB85C\uACE0\uCE68",
  "compact.advanced": "\uACE0\uAE09 \uC635\uC158",
  "compact.observe": " \uC555\uCD95 \uC2E4\uD328\uB9CC \uAE30\uB85D",
  "compact.privacy": "\uC694\uC57D\uC774 \uAC70\uBD80\uB41C \uC774\uC720, \uD69F\uC218, \uC18C\uC694 \uC2DC\uAC04, \uBA54\uC2DC\uC9C0 \uC218\uB9CC \uAE30\uB85D\uD558\uACE0 \uBCF8\uBB38\uC740 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC790\uB3D9 \uB300\uCCB4\uC640 \uD568\uAED8 \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "compact.refreshLog": "\uAE30\uB85D \uC0C8\uB85C\uACE0\uCE68",
  "compact.emptyLog": "\uC694\uC57D\uC774 \uAC70\uBD80\uB41C \uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "compact.clear": "\uC774 \uAE30\uB85D \uC9C0\uC6B0\uAE30",
  "compact.duration": "{minutes}\uBD84 {seconds}\uCD08",
  "compact.structure": "\uAD6C\uC870: \uB2E8\uACC4 {steps} \xB7 \uBA54\uC2DC\uC9C0 user {user} / assistant {assistant} / tool {tool} \xB7 \uB3C4\uAD6C \uC644\uB8CC {completed} / \uB300\uAE30 {pending}",
  "compact.estimate": "\uCD5C\uADFC \uCEE8\uD14D\uC2A4\uD2B8 \uCD94\uC815\uCE58\uAC00 {percent}% \uC0AC\uC6A9\uB418\uC5C8\uACE0 \uC57D {left} / {limit} \uD1A0\uD070\uC774 \uB0A8\uC558\uC2B5\uB2C8\uB2E4.",
  "compact.failures": " \xB7 \uC2E4\uD328 {n}\uD68C \xB7 ",
  "maint.installedVersion": "\uD50C\uB7EC\uADF8\uC778\uC744 \uC124\uCE58\uD588\uC2B5\uB2C8\uB2E4: {version}",
  "panel.shellSeparator": ", ",
  "maint.partialList": " \xB7 ",
  "maint.cleanupSeparator": ", ",
  "inject.routes": "\uACF5\uAE09\uC790 \uB610\uB294 \uBAA8\uB378\uBCC4\uB85C \uC8FC\uC785 \uB044\uAE30",
  "inject.routesHint": "DSH\uC758 \uC804\uCCB4 ID\uB97C \uB300\uC18C\uBB38\uC790 \uADF8\uB300\uB85C \uC785\uB825\uD558\uACE0 \uC27C\uD45C\uB098 \uC904\uBC14\uAFC8\uC73C\uB85C \uAD6C\uBD84\uD558\uC138\uC694. \uD3EC\uCEE4\uC2A4\uB97C \uC62E\uAE30\uBA74 \uC800\uC7A5\uB418\uBA70, \uBE44\uC6CC \uB450\uBA74 \uC81C\uD55C\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uD558\uB098\uB77C\uB3C4 \uC77C\uCE58\uD558\uAC70\uB098 \uC124\uC815\uD55C ID\uB97C \uC2DD\uBCC4\uD560 \uC218 \uC5C6\uC73C\uBA74 \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4. \uB77C\uC6B0\uD305 \uADF8\uB8F9\uC740 \uADF8\uB8F9 \uC804\uCCB4\uC758 \uBAA8\uB378 ID\uB97C \uC785\uB825\uD574\uC57C \uD558\uBA70 \uC228\uACA8\uC9C4 \uAD6C\uC131\uC6D0\uC740 \uB530\uB85C \uC2DD\uBCC4\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uAE30\uC874 \uBA54\uC2DC\uC9C0\uC640 \uC804\uC5ED \uD638\uC2A4\uD2B8 \uD328\uCE58\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "inject.excludeProviders": "\uACF5\uAE09\uC790 ID",
  "inject.excludeModels": "\uBAA8\uB378 \uB610\uB294 \uB77C\uC6B0\uD305 \uADF8\uB8F9 ID",
  "diagnostic.invalidJson": "package.json \uD615\uC2DD \uC624\uB958",
  "diagnostic.readFailed": "\uC77D\uAE30 \uC2E4\uD328",
  "diagnostic.network": "\uC778\uD130\uD398\uC774\uC2A4\uC5D0 \uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. DSH\uAC00 \uC2E4\uD589 \uC911\uC778\uC9C0 \uD655\uC778\uD55C \uB4A4 Ctrl+F5\uB85C \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694",
  "diagnostic.changed": "\uBE44\uD65C\uC131\uD654 \uC0C1\uD0DC\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.unfinished": "\uC774\uC804 \uBE44\uD65C\uC131\uD654 \uC791\uC5C5\uC774 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBA3C\uC800 \uC644\uC804 \uBE44\uD65C\uC131\uD654\uB97C \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.session": "\uC62C\uBC14\uB974\uC9C0 \uC54A\uC740 \uC138\uC158 \uC2DD\uBCC4\uC790\uC785\uB2C8\uB2E4",
  "diagnostic.mode": "mode \uB294 {modes} \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4",
  "diagnostic.setting": "\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uC555\uCD95 \uC124\uC815\uC785\uB2C8\uB2E4",
  "diagnostic.paused": "Purge\uAC00 \uC77C\uC2DC \uC911\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD328\uB110\uC5D0\uC11C \uC0C1\uD0DC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.mixed": "\uD638\uC2A4\uD2B8 \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804\uC774 \uB2E4\uB985\uB2C8\uB2E4(agent-loop \uACFC system-prompt \uAC00 \uB2E4\uB978 \uBC84\uC804): \uADF8\uB798\uB3C4 \uD328\uCE58 \uD45C\uB300\uB85C \uAE30\uB85D\uD558\uBA70 \uD56D\uBAA9\uBCC4 \uC0C1\uD0DC\uAC00 \uAE30\uC900\uC785\uB2C8\uB2E4. \uC124\uCE58\uB97C \uACE0\uCE58\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4.",
  "diagnostic.missing": "\uD638\uC2A4\uD2B8 \uB514\uB809\uD130\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8\uC5D0\uC11C \uB370\uC2A4\uD06C\uD1B1 \uBC30\uD3EC \uBC29\uC2DD, \uC2E4\uD589 \uC9C4\uC785\uC810, profile \uC744 \uD655\uC778\uD558\uC138\uC694. Tauri \uAD00\uB9AC\uD615 \uCF54\uC5B4\uC640 Electron \uC544\uCE74\uC774\uBE0C\uB294 \uC11C\uB85C \uB2E4\uB978 \uB808\uC774\uC544\uC6C3\uC744 \uC501\uB2C8\uB2E4.",
  "diagnostic.unknown": "\uD638\uC2A4\uD2B8 \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. agent-loop \uACFC system-prompt \uC758 \uBC84\uC804\uC744 \uD56D\uBAA9\uBCC4\uB85C \uBCF4\uC138\uC694.",
  "diagnostic.qualified": "DSH {version}: \uD56D\uBAA9\uBCC4 \uD328\uCE58 \uC575\uCEE4 \uD68C\uADC0 \uAC80\uC99D\uC744 \uD1B5\uACFC\uD588\uC73C\uBBC0\uB85C \uBC14\uB85C \uC801\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uB85D \uC804\uC5D0 \uC790\uB3D9 \uBC31\uC5C5\uD569\uB2C8\uB2E4.",
  "diagnostic.kernel": "DSH {version} \uCEE4\uB110 \uBC84\uC804\uC740 \uD56D\uBAA9\uBCC4 \uD68C\uADC0\uB97C \uD1B5\uACFC\uD588\uC2B5\uB2C8\uB2E4; \uB2E4\uB9CC {family} \uD638\uC2A4\uD2B8 \uACC4\uC5F4\uC758 \uC804\uCCB4 \uC124\uCE58\uC640 \uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uACBD\uB85C\uB294 \uAC80\uC99D\uB418\uC9C0 \uC54A\uC544 \uD68C\uADC0 \uC644\uB8CC \uBC84\uC804\uC73C\uB85C \uBCF4\uACE0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC801\uC6A9\uC740 \uAC00\uB2A5\uD558\uACE0 \uAE30\uB85D \uC804\uC5D0 \uBC31\uC5C5\uD558\uBA70, \uACB0\uACFC\uB294 \uD56D\uBAA9\uBCC4 \uC9C4\uB2E8\uC73C\uB85C \uD655\uC778\uD569\uB2C8\uB2E4.",
  "diagnostic.untested": "DSH {version} \uC740 \uAC80\uC99D \uBAA9\uB85D\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4: \uC801\uC6A9\uC740 \uAC00\uB2A5\uD558\uACE0 \uAE30\uB85D \uC804\uC5D0 \uBC31\uC5C5\uD569\uB2C8\uB2E4. \uC801\uC6A9 \uD6C4 \uD56D\uBAA9\uBCC4 \uC9C4\uB2E8\uC73C\uB85C \uC575\uCEE4 \uB4DC\uB9AC\uD504\uD2B8\uB97C \uD655\uC778\uD558\uC138\uC694.",
  "diagnostic.cliError": "DSH {version}\uC758 Web CLI \uBC84\uC804\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4({reason}). \uD604\uC7AC \uC2DC\uC791 \uB514\uB809\uD130\uB9AC\uC758 @deepseek-ai/dsh \uD328\uD0A4\uC9C0\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.cliMismatch": "DSH {version}\uC758 Web CLI \uBC84\uC804 {cli}\uC774 \uCEF4\uD3EC\uB10C\uD2B8\uC640 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uD604\uC7AC \uC2DC\uC791 \uB514\uB809\uD130\uB9AC\uC758 @deepseek-ai/dsh \uD328\uD0A4\uC9C0\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.wrongPackage": "\uD328\uD0A4\uC9C0 \uC774\uB984 \uBD88\uC77C\uCE58",
  "diagnostic.noVersion": "\uBC84\uC804 \uBC88\uD638 \uB204\uB77D",
  "diagnostic.incomplete": "\uAC19\uC740 \uC704\uCE58\uC758 dsh \uD328\uD0A4\uC9C0\uAC00 \uBD88\uC644\uC804\uD569\uB2C8\uB2E4",
  "diagnostic.unknownVersion": "\uB204\uB77D/\uBBF8\uD655\uC778",
  "diagnostic.sealedMixed": "\uC544\uCE74\uC774\uBE0C \uC548\uC758 \uD638\uC2A4\uD2B8\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804: agent-loop {agent}, system-prompt {prompt}(\uBC84\uC804 \uBD88\uC77C\uCE58). \uC544\uC9C1 \uC5B8\uD329\uD558\uC9C0 \uC54A\uC544 \uC544\uCE74\uC774\uBE0C\uC5D0 \uC9C1\uC811 \uC4F8 \uC218 \uC5C6\uC73C\uBA70, \uD50C\uB7EC\uADF8\uC778 \uC124\uCE58\uB9CC\uC73C\uB85C \uD638\uC2A4\uD2B8 \uBCC0\uACBD \uC0AC\uD56D\uC774 \uC801\uC6A9\uB418\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.sealed": "\uC544\uCE74\uC774\uBE0C \uC548\uC758 \uD638\uC2A4\uD2B8\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804: agent-loop {agent}, system-prompt {prompt}. \uC544\uC9C1 \uC5B8\uD329\uD558\uC9C0 \uC54A\uC544 \uC544\uCE74\uC774\uBE0C\uC5D0 \uC9C1\uC811 \uC4F8 \uC218 \uC5C6\uC73C\uBA70, \uD50C\uB7EC\uADF8\uC778 \uC124\uCE58\uB9CC\uC73C\uB85C \uD638\uC2A4\uD2B8 \uBCC0\uACBD \uC0AC\uD56D\uC774 \uC801\uC6A9\uB418\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.directory": "\uB370\uC2A4\uD06C\uD1B1 \uC544\uCE74\uC774\uBE0C app.asar \uAC00 \uB514\uB809\uD130\uB9AC\uC5EC\uC11C \uB370\uC2A4\uD06C\uD1B1 \uC178\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. DSH \uC124\uCE58 \uACBD\uB85C\uC640 \uC124\uCE58 \uD328\uD0A4\uC9C0\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694: {path}",
  "diagnostic.unreadable": "\uB514\uC2A4\uD06C \uB808\uC774\uC544\uC6C3\uC744 \uC77D\uC9C0 \uBABB\uD574 \uD604\uC7AC \uC2E4\uD589 \uBC84\uC804\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.different": "\uD604\uC7AC \uC11C\uBE44\uC2A4 \uC9C4\uC785\uC810\uC774 \uC120\uD0DD\uD55C \uB300\uC0C1 \uC124\uCE58\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC774 \uD504\uB85C\uC138\uC2A4\uB85C\uB294 \uB300\uC0C1\uC774 \uB85C\uB4DC\uB418\uC5C8\uB2E4\uACE0 \uC99D\uBA85\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.target": "\uD604\uC7AC \uC11C\uBE44\uC2A4 \uC9C4\uC785\uC810\uC740 \uD655\uC778\uB418\uC5C8\uC73C\uB098 \uC120\uD0DD\uD55C \uB300\uC0C1 \uC124\uCE58\uB97C \uC544\uC9C1 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uAC19\uC740 \uC778\uC2A4\uD134\uC2A4\uC778\uC9C0 \uD310\uB2E8\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.runtime": "\uD604\uC7AC \uC11C\uBE44\uC2A4\uC758 \uB370\uC2A4\uD06C\uD1B1 \uC9C4\uC785 \uACBD\uB85C\uB97C \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC544\uCE74\uC774\uBE0C \uC874\uC7AC \uC5EC\uBD80\uC640 \uB514\uC2A4\uD06C \uAE30\uB85D \uD69F\uC218\uB9CC\uC73C\uB85C\uB294 \uB85C\uB4DC \uC5EC\uBD80\uB97C \uC99D\uBA85\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.archive": "\uD604\uC7AC \uC11C\uBE44\uC2A4\uAC00 app.asar \uC544\uCE74\uC774\uBE0C\uC5D0\uC11C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC774 \uC0AC\uC2E4\uB9CC\uC73C\uB85C\uB294 \uC5B8\uD329 \uB514\uB809\uD130\uB9AC\uC758 \uB0B4\uC6A9\uC774 \uB85C\uB4DC\uB418\uC5C8\uB2E4\uACE0 \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.unpacked": "\uD604\uC7AC \uC11C\uBE44\uC2A4\uAC00 \uC5B8\uD329 \uB514\uB809\uD130\uB9AC\uC5D0\uC11C \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4. \uC9C4\uC785 \uACBD\uB85C\uB9CC\uC73C\uB85C\uB294 \uADF8 \uC774\uD6C4\uC5D0 \uAE30\uB85D\uB41C \uB0B4\uC6A9\uC774 \uB2E4\uC2DC \uB85C\uB4DC\uB418\uC5C8\uB2E4\uACE0 \uBCFC \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.junction": "\uC774\uC804 app/runtime \uC815\uC158\uC774 \uAC10\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC84\uC804\uC758 runtime\uC774 \uBE44\uC6CC\uC9C0\uC9C0 \uC54A\uB3C4\uB85D \uBA3C\uC800 \uB2E4\uC2DC \uC801\uC6A9\uD574 \uC815\uC158\uC774 \uC81C\uAC70\uB418\uC5C8\uB294\uC9C0 \uD655\uC778\uD55C \uB4A4 Windows \uB370\uC2A4\uD06C\uD1B1\uC744 \uC5C5\uADF8\uB808\uC774\uB4DC\uD574 \uC8FC\uC138\uC694.",
  "diagnostic.junctionError": "app/runtime \uC815\uC158\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4: {detail}",
  "diagnostic.notDir": "{dir} \uACBD\uB85C\uAC00 \uB514\uB809\uD130\uB9AC\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
  "diagnostic.notFound": "{dir} \uACBD\uB85C\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  "diagnostic.read": "{dir} \uACBD\uB85C\uB97C \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4 ({code}).",
  "diagnostic.tauriCli": "Tauri Desktop: \uD604\uC7AC \uB7F0\uD0C0\uC784\uC5D0\uC11C \uC544\uCE74\uC774\uBE0C\uC758 DSH CLI\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8 \uC624\uB958\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriRead": "Tauri Desktop: \uC544\uCE74\uC774\uBE0C\uB97C \uC77D\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriMissing": "Tauri Desktop: \uC9C4\uC785\uC810\uC5D0 \uD574\uB2F9\uD558\uB294 \uC544\uCE74\uC774\uBE0C \uD30C\uC77C\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriDifferent": "Tauri Desktop: \uC120\uD0DD\uD55C \uD638\uC2A4\uD2B8\uAC00 \uD604\uC7AC \uD504\uB85C\uC138\uC2A4 \uC9C4\uC785\uC810\uACFC \uB2E4\uB985\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  "diagnostic.tauriVerified": "Tauri Desktop: \uAD00\uB9AC \uC544\uCE74\uC774\uBE0C\uC758 DSH {version} \uBC0F CLI \uC9C4\uC785\uC810\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uC774 \uC9C4\uB2E8\uC740 \uD604\uC7AC \uC9C4\uC785\uC810\uB9CC \uC77D\uACE0 \uD328\uD0A4\uC9C0\uB97C \uAD50\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
};
var panelEn = {
  "file.waitingFor": "Waiting for patch #{id}",
  "overview.patchUnverified": "Patch status unverified",
  "overview.diskOnly": "Disk status only",
  "overview.scope": "Main prompt scope",
  "overview.scopeHelp": "This shows eligibility for the main prompt. Host patches and other layers have separate rules.",
  "overview.all": "All presets",
  "overview.exclude": "Excluded presets \xB7 {n}",
  "overview.allowlist": "Allowlist \xB7 {n} selected",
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
  "overview.modelFilter": "Allowed model patterns \xB7 {include} \xB7 Excluded models \xB7 {exclude} \xB7 Excluded providers \xB7 {providers}",
  "overview.badModels": "Invalid model allowlist",
  "overview.excludeSessions": "Excluded sessions \xB7 {n}",
  "overview.anySession": "All sessions",
  "overview.copy": "Copy safe diagnostics",
  "overview.copied": "Diagnostics copied",
  "overview.copyHelp": "Includes only versions, platform, compatibility, scope mode, counts and patch issue IDs.",
  "overview.copyBlocked": "Clipboard unavailable. Copy these diagnostics manually.",
  "overview.installed": "Installed",
  "overview.loaded": "Loaded",
  "overview.update": "Available",
  "overview.upToDate": "No update at last check",
  "overview.unchecked": "No update result yet",
  "overview.checkError": "Update history unavailable",
  "overview.notFound": "Package not found",
  "overview.identical": "Installed and loaded",
  "overview.checkFailed": "Self-check unavailable",
  "overview.scanning": "Checking host\u2026",
  "overview.unknown": "Status unknown",
  "overview.incomplete": "Transition incomplete",
  "overview.restart": "Restart required",
  "overview.restartHint.web": "Restart this DSH service, then refresh to verify. Reopening the panel alone will not load the changes.",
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
  "overview.pendingHint.web": "After applying, restart this DSH service and refresh to verify.",
  "overview.pendingHint": "Quit and reopen DSH after applying.",
  "overview.running": "Host patches loaded",
  "overview.runningHint": "Verified at startup. Disk writes complete.",
  "overview.written": "Disk writes complete",
  "overview.writtenHint": "Loading in this process has not been verified.",
  "overview.advanced": "Advanced actions",
  "overview.adminHint": "Restore reverts host patches and leaves Purge enabled. Uninstall removes plugin data.",
  "overview.diagnostics": "Detailed diagnostics",
  "overview.maintenance": "Updates and backups",
  "diagnostic.invalidJson": "Invalid package.json",
  "diagnostic.readFailed": "Read failed",
  "diagnostic.network": "Cannot reach the API. Check that DSH is running, then press Ctrl+F5",
  "diagnostic.changed": "The pause status has changed. Refresh and try again.",
  "diagnostic.unfinished": "The previous pause did not finish. Retry a full pause first.",
  "diagnostic.session": "Invalid session ID.",
  "diagnostic.mode": "Allowed modes are {modes}.",
  "diagnostic.setting": "Unsupported compaction setting.",
  "diagnostic.paused": "Purge is paused. Check its status in the panel.",
  "diagnostic.mixed": "The agent-loop and system-prompt versions differ. Repair the DSH installation before applying patches.",
  "diagnostic.missing": "DSH installation not found. Check the launch path and active profile in host diagnostics.",
  "diagnostic.unknown": "Host component versions are unverified. Check the individual agent-loop and system-prompt versions.",
  "diagnostic.qualified": "DSH {version} passed regression tests for each patch anchor. You can apply now. A backup is created automatically before writing.",
  "diagnostic.kernel": "The DSH {version} core passed regression tests. Installation and archive replacement for {family} remain unverified. You can still apply with an automatic backup. Check each diagnostic result.",
  "diagnostic.untested": "DSH {version} has not been tested. Apply creates a backup first. Check patch details afterward.",
  "diagnostic.cliError": "Could not verify the Web CLI version for DSH {version} ({reason}). Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.cliMismatch": "Web CLI {cli} does not match the DSH {version} components. Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.wrongPackage": "Package name mismatch",
  "diagnostic.noVersion": "Missing version number",
  "diagnostic.incomplete": "Incomplete sibling dsh package",
  "diagnostic.unknownVersion": "missing or unknown",
  "diagnostic.sealedMixed": "Found the archived host. Versions differ between agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.sealed": "Found the archived host with agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.directory": "app.asar is a directory. The desktop shell could not be verified. Check the DSH installation path and package at {path}",
  "diagnostic.unreadable": "Could not read the disk layout or verify the running version.",
  "diagnostic.different": "The running service uses a different installation. This process cannot confirm that the selected installation was loaded.",
  "diagnostic.target": "The service entry point is known, but the selected installation was not found. The instance match is unknown.",
  "diagnostic.runtime": "The desktop entry point is unknown. Neither archive presence nor disk write counts confirm what was loaded.",
  "diagnostic.archive": "The service starts from app.asar. This does not confirm that files from the unpacked directory were loaded.",
  "diagnostic.unpacked": "The service starts from the unpacked directory. This does not confirm that later changes were reloaded.",
  "diagnostic.junction": "Legacy app/runtime junction detected. Reapply and confirm its removal before upgrading Windows Desktop to avoid losing the new runtime.",
  "diagnostic.junctionError": "Could not check the app/runtime junction ({detail}).",
  "diagnostic.notDir": "{dir} is not a directory.",
  "diagnostic.notFound": "{dir} was not found.",
  "diagnostic.read": "Cannot read {dir} ({code}).",
  "diagnostic.tauriCli": "Tauri Desktop: Could not verify the archived DSH CLI. Check diagnostic errors. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriRead": "Tauri Desktop: Could not read the archive. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriMissing": "Tauri Desktop: The archive for this entry point was not found. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriDifferent": "Tauri Desktop: The selected host differs from the current process entry point. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriVerified": "Tauri Desktop: Verified DSH {version} and the CLI entry point in the managed archive. This read-only check inspects the current entry point and does not replace the archive.",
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
  "page.checking": "Checking\u2026",
  "page.compatHelp": "Compatibility",
  "page.compatHint": "Based on the installed host components. Regression verified means the patch targets were checked for this DSH version.",
  "page.written": "Written to disk ",
  "page.hostPatches": "Host patches",
  "page.writtenHint": "Only verified writes count. Partial changes and missing or unreadable files are excluded.",
  "page.plugin": "Plugin ",
  "page.filterApplied": "Written to disk. Restart to use it.",
  "page.filterPending": "Pending. The current filter may discard Purge content.",
  "page.filterMiss": "Filter mismatch",
  "page.filterError": "File check failed",
  "page.filter": "Liangshen prompt filter \xB7 ",
  "page.archiveUnknown": "The target still contains app.asar. The current process source is unknown.",
  "page.checkHost": "Check host diagnostics first",
  "page.retry": "Verify the desktop installation, then select Apply to try again",
  "page.notScheduled": "Select Apply to verify the extracted files and schedule the archive switch",
  "page.reappeared": "The archive is back. The previous switch no longer confirms the current state",
  "page.backupMissing": "The original archive backup is missing. Check diagnostics",
  "page.unknownTarget": "The target installation is unknown",
  "page.unreadable": "Cannot read the switch record. Check diagnostics",
  "page.starting": "Waiting for the helper to start. Keep DSH open",
  "page.ready": "The helper is checking the archive. Keep DSH open",
  "page.waiting": "Quit DSH completely (\u2318Q on macOS or exit from the system tray on Windows). Avoid in-app restart. Reopen DSH manually once the switch finishes",
  "page.locked": "Waiting for the archive to unlock. Keep DSH closed",
  "page.moving": "Backing up the original archive. Keep DSH closed",
  "page.complete": "Archive switch complete. Open DSH manually",
  "page.unsealed": "Archive already moved. Open DSH manually",
  "page.failed": "Switch failed. Check the details below and host diagnostics",
  "page.expired": "The switch expired. ",
  "page.stopped": "The helper stopped or did not confirm startup. Check the startup log. ",
  "page.web": "Archive switch does not apply to Web hosts",
  "page.webDetail": "Web hosts do not switch desktop archives. Diagnostic codes ",
  "page.onDisk": " The target still contains app.asar.",
  "page.stillArchive": " Switch incomplete. DSH started from app.asar. Writes to app/ do not confirm that the changes are loaded.",
  "page.unconfirmed": " Switch incomplete. Disk writes cannot confirm that changes in app/ are loaded.",
  "page.unpacked": "\u2713 Started from the unpacked directory",
  "page.community": "Community ",
  "page.authRequired": "Authorize the lab before first use.",
  "page.auth": "Review authorization",
  "page.credit": "Independently maintained. Based on YuJunZhiXue/dsh-purge 1.1.71 under MIT, with original attribution.",
  "page.panelCredit": "Independently maintained UI based on YuJunZhiXue/dsh-purge 1.1.71 (MIT)",
  "page.notApplicable": " \xB7 {n} not applicable here",
  "page.handoff": " Archive switch \xB7 {action}. ",
  "page.windowsError": " (Windows error {code})",
  "page.detail": " Details \xB7 ",
  "page.unavailable": "Service unavailable",
  "page.error": "Could not read status. {error}. Host and patch status unknown. Select Refresh. If it fails again, report this error, your OS, and the DSH and plugin versions.",
  "page.mismatch": "Backend {backend} and panel {panel} differ. Settings may not take effect. Update both to the same version and restart DSH.",
  "panel.switchCheck": "Files written. Checking the archive switch. Keep DSH open.",
  "panel.saveError": "Save failed",
  "panel.editsPending": "Saved the submitted version. More recent edits are unsaved.",
  "panel.resetPending": "Defaults restored. Current edits are unsaved.",
  "panel.sealed": "Host still packed. Select Apply.",
  "panel.invalidScope": "Invalid preset settings. Session features paused.",
  "panel.legacy": "Shared patches detected. Select Save and apply on the Presets tab, then follow the restart instructions.",
  "panel.restart.web": "Saved. Restart this DSH service to stop using the previous patches.",
  "panel.restart": "Saved. Quit and reopen DSH. The current process may still use previous patches.",
  "panel.native.web": "Unselected presets use native DSH session behavior. Restart this DSH service to load the restored files.",
  "panel.native": "Unselected presets use native DSH session behavior. Quit and reopen DSH for restored files to take effect.",
  "panel.logs": "Session logs are excluded for requests on the allowlist. Other requests follow DSH settings.",
  "panel.noLogs": "The session log exclusion service was not found. Check DSH log upload settings.",
  "panel.content": "Prompt text",
  "panel.servers": "Server list",
  "overview.isolation": "Preset isolation and shared patches",
  "panel.shell": "Desktop fixes shared by all presets \xB7 {patches}",
  "scope.all": "All presets",
  "scope.allHint": "Use Purge for all presets, including new ones.",
  "scope.allow": "Allowlist",
  "scope.allowHint": "Only selected presets use Purge. New, unselected and unidentified presets stay off.",
  "scope.exclude": "Exclude selected",
  "scope.excludeHint": "Turn off Purge session features for selected presets. New presets are on by default. Shared patches still affect the whole host.",
  "scope.restartTitle": "Saved. Restart DSH.",
  "scope.desktop": "Save your work, quit DSH completely and reopen it. Use \u2318Q on macOS or exit from the system tray on Windows.",
  "scope.web": "Save your work and restart this DSH service. Refreshing alone will not reload files. In dsh-go, restart the local engine for This phone or the remote DSH service for SSH.",
  "scope.later": "Restart later",
  "scope.invalidList": "Invalid preset list",
  "scope.mismatch": "The returned scope differs from your selection. Refresh to verify.",
  "scope.unconfirmed": "DSH did not confirm the files. Restart DSH and check again.",
  "scope.waiting": "Saved. Waiting for DSH to restart.",
  "scope.saved": "Scope saved. No restart needed.",
  "scope.saveError": "Could not save \xB7 ",
  "scope.readError": "Could not read \xB7 ",
  "scope.confirmRefresh": "Refreshing will discard unsaved selections. Continue?",
  "scope.removed": "No longer listed by DSH",
  "scope.agents": "Agent presets",
  "scope.title": "Preset scope",
  "scope.unsaved": "Unsaved",
  "scope.refresh": "Refresh presets",
  "scope.busy": "Working\u2026",
  "scope.apply": "Save and apply",
  "scope.save": "Save scope",
  "scope.loading": "Loading Agent presets from DSH\u2026",
  "scope.mode": "Preset mode",
  "scope.invalid": "Invalid settings. All presets are off. Select a valid mode and save.",
  "scope.disabled": "Injection is off on the Prompts tab. Saving the scope leaves it off.",
  "scope.enable": "Enable session features by preset",
  "scope.shared": "Saving keeps existing desktop fixes and restores other verified shared changes. DSH controls approvals, sandboxing and shared tools. Presets with exclusive prompts (complete) keep their own prompts.",
  "scope.logs": "Log uploads for unselected sessions follow DSH settings. Existing messages are preserved. Start a new session after changing scope.",
  "scope.disk": "Restart the current DSH process for changes on disk to take effect.",
  "scope.status": "View host status",
  "scope.selected": "Selected ",
  "scope.excluded": "Excluded ",
  "scope.search": "Search by name or ID",
  "scope.searchLabel": "Search presets",
  "scope.exclusive": "This run used an exclusive prompt. DSH sent only the preset text.",
  "scope.default": "Default",
  "scope.noMatch": "No matching presets",
  "scope.empty": "DSH has not returned any presets.",
  "scope.noneAllowed": "No presets selected. Purge is off for all sessions.",
  "scope.noneExcluded": "No presets excluded.",
  "scope.restored": "Host files restored \xB7 {n}. Allowlist saved. The current process may still use previous patches.",
  "scope.total": "Total {n}",
  "scope.internalCount": "Internal presets {n}",
  "scope.internal": "Internal",
  "page.readRules": "Reload rules",
  "page.rulesInfo": "Manage personal rules in $DSH_HOME/rules here. Purge defaults are on the Prompts tab and do not take up personal rule entries.",
  "page.selectScope": "Choose the active Agent presets on the Presets tab.",
  "page.skillError": "Cannot read skills",
  "page.skillSupport": "This host did not report skill management support. Check the plugin version.",
  "page.skillLoading": "Checking host support for skills\u2026",
  "page.reloadSkills": "Reload skills",
  "page.skillSource": "Personal skills come from $DSH_HOME/skills. Lab skills are stored separately",
  "page.separate": " and do not appear in your personal list.",
  "page.countError": "Cannot count lab skills \xB7",
  "page.skillFiles": " ({n} files on this device)",
  "page.help": "Help",
  "page.showHelp": " (show help)",
  "maint.enabledRestart": "Enabled. Restart DSH to apply.",
  "maint.disabledRestart": "Disabled. Restart DSH to apply.",
  "maint.rescueOn": "Initial requests keep their reasoning setting. Only retries after a refusal use plain text with thinking off.",
  "maint.rescueOff": "Plain text fallback is off. Other retry settings are unchanged.",
  "maint.defaultOff": "New sessions default to Off. Existing sessions are unchanged.",
  "maint.defaultMax": "New sessions default to Max. Existing sessions are unchanged.",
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
  "maint.previousWrite": "Only a previous write was recorded. Restart and apply to verify.",
  "maint.stampRenewedNote": "No host changes needed. Loading will be checked at the next startup.",
  "maint.notApplied": "Not yet applied",
  "maint.probeResult": "Probe response",
  "maint.pendingProbe": "Waiting for the exact probe text in the response",
  "maint.noProbe": "No active probe",
  "maint.layerStatus": "Purge status",
  "maint.checkTitle": "Purge self-check",
  "maint.checking": "Checking\u2026",
  "maint.details": "Show details by layer",
  "maint.na": "Not applicable",
  "maint.inferred": "Inferred from host",
  "maint.unverified": "Unconfirmed",
  "maint.recheck": "Check again",
  "maint.probeHelp": "Generate a one-time marker and check whether the next response repeats it exactly",
  "maint.probe": "Probe",
  "maint.reinforce": "Prompt reinforcement",
  "maint.reinforceHint": "Adds a reinforcement section at the end of the system prompt. Enabled by default.",
  "maint.enabled": "Enabled",
  "maint.disabled": "Disabled",
  "maint.off": "Turn off",
  "maint.on": "Turn on",
  "maint.plain": "Plain text fallback after refusal",
  "maint.plainHint": "Optional and off by default. Initial requests retain their reasoning level. Only retries after refusal use plain text without tools or thinking. Requests with existing tool history keep their settings.",
  "maint.default": "Disable thinking for new sessions",
  "maint.defaultHint": "Optional and off by default. Only new desktop sessions start with thinking off. Global settings and current conversations stay unchanged. Turn this off to restore Max.",
  "maint.newOff": "Enabled (new sessions use Off)",
  "maint.newMax": "Disabled (new sessions use Max)",
  "maint.runtime": "Runtime evidence",
  "maint.invalid": "Invalid maintenance response",
  "maint.partial": ". Some targets were updated. Restart the affected DSH processes.",
  "maint.error": "Maintenance failed",
  "maint.missingId": "Backup ID missing. Refresh the list to check the result.",
  "maint.rolledBack": "Plugin rolled back",
  "maint.mustRestart": ". Restart the DSH process. Refreshing the browser does not load the new backend.",
  "maint.noUpdate": "No new version installed. The current installation is unchanged.",
  "maint.checkStatus": "Update request completed. Refresh the status to check the installation.",
  "maint.done": "Maintenance completed",
  "maint.preferences": "Automatic updates",
  "maint.auto": "Check for updates automatically",
  "maint.autoHint": "Checks 30 seconds after startup, then at the selected interval. Turning this off pauses automatic installation and keeps its saved preference.",
  "maint.interval": "Update check interval",
  "maint.install": "Install updates automatically",
  "maint.installHint": "Requires automatic checks and an unpinned stable update. Backs up and verifies the package before installation. Keeps the selected source on failure. Restart DSH manually after installation.",
  "maint.paused": "Installation status unverified. Automatic installation paused.",
  "maint.pausedCheck": "Automatic checks are off. Automatic installation paused.",
  "maint.start": "Checks after startup. Restart DSH manually after installation.",
  "maint.mirror": "GitHub mirror (optional)",
  "maint.mirrorPlaceholder": "https://mirror.example.com/",
  "maint.mirrorHelp": "For checks and downloads. The mirror never receives your GitHub token. Installation still requires an official checksum from GitHub, optionally via the update proxy. Leave blank to disable.",
  "maint.badList": "Invalid backup list",
  "maint.confirmRollback.web": "Roll back Purge and its entry points? Your current prompts and settings will be kept.",
  "maint.confirmRollback": "Roll back only Purge and its entry points? Current prompts and settings are preserved. Restart DSH afterward. Refreshing the browser is insufficient.",
  "maint.confirmInstall.web": "Back up and install the selected community release? Host patches will stay unchanged.",
  "maint.confirmInstall": "Back up and install the selected community release? Host patches will stay unchanged. Restart DSH afterward. Refreshing the browser is insufficient.",
  "maint.webRestart": "Restart this DSH service afterward. If the panel returns to Chats, do not reinstall. In dsh-go, restart the local engine for This phone or the remote DSH service for SSH.",
  "maint.busy": "Working\u2026",
  "maint.badRelease": "Invalid release list",
  "maint.stale": "Showing cached releases. Try again later.",
  "maint.fallback": "Showing the fallback list",
  "maint.latest": "You have the latest stable release",
  "maint.timeout": "The request timed out and could still be running. Refresh the status before trying again.",
  "maint.title": "Community maintenance",
  "overview.backupCount": "Local backups \xB7 {n}",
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
  "maint.loading": "Loading backups\u2026",
  "maint.empty": "No backups yet",
  "maint.backup": "Back up now",
  "maint.choose": "Choose a backup to restore",
  "maint.select": "Select backup",
  "maint.rollback": "Roll back plugin",
  "maint.backupHelp": "Backups stay on this device. Rolling back preserves current prompts, rules and other plugin settings. Restart DSH after installing or rolling back. Refreshing the browser alone does not reload the backend.",
  "maint.echoed": "Echoed \xB7 {time}",
  "maint.failedLayers": "Layers not active \xB7 {n}",
  "maint.permissionDifference": "DSH permissions differ from the self-check baseline",
  "maint.permissionHint": "DSH manages permissions. Keep your chosen policy. Reapplying patches will not change it.",
  "maint.pendingCount": "Pending patches \xB7 {n}",
  "maint.pendingLayers": "Pending layers \xB7 {n}",
  "maint.uncertain": "Layers to verify \xB7 {n}",
  "maint.all": "All {n} layers in place",
  "maint.pendingIds": "Pending #{ids}",
  "maint.created": "Backup created \xB7 {id}",
  "maint.every": "Interval in hours \xB7 {n}",
  "maint.checkFailed": "Update check failed \xB7 {error}",
  "maint.found": "New version available \xB7 {version}",
  "maint.listFailed": "Could not read backups \xB7 {error}",
  "maint.pendingVersion": "On disk {disk}, running {running}. Restart DSH manually.",
  "maint.lastCheck": "Last checked \xB7 {time}",
  "maint.available": " \xB7 Available {version}",
  "maint.cleanup": "Cleanup incomplete ({details}). Leftover files were retained. ",
  "maint.installed": "Plugin installed",
  "page.contextError": "Could not read context settings",
  "compact.unknown": "Unknown content filter",
  "compact.collapse": "Collapse",
  "compact.committed": "DSH saved the local summary in this session.",
  "compact.pending": "Local summary generated. Waiting for DSH to confirm.",
  "compact.empty": "No suitable text to include. The original compaction error is preserved.",
  "compact.failed": "DSH did not confirm the summary was saved. Check the host compaction error.",
  "compact.noEstimate": "No context estimate is available for this session yet.",
  "compact.native": "This preset has no local fallback. DSH will continue using native compaction.",
  "compact.unconfirmed": "DSH did not confirm compaction settings. Refresh to verify.",
  "compact.fallback": "Automatic local fallback",
  "compact.context": "Context compaction",
  "compact.hint": "DSH tries its normal compaction first. Local extraction runs only if summarization is refused or a context or output limit is reached. Extracts may omit details. They are saved to this session and used in later requests.",
  "compact.detail": "Try to continue in this session if native compaction fails. Later requests use the extract, which may omit details.",
  "compact.unavailable": "This host has no fallback interface. DSH will use native compaction.",
  "compact.default": "DSH handles compaction by default. Enable local extraction when a summary is refused or exceeds a limit. No extra model request is made.",
  "compact.on": "Enabled",
  "compact.recording": "Fallback off \xB7 Diagnostics on",
  "compact.off": "Disabled",
  "compact.refresh": "Refresh",
  "compact.advanced": "Advanced",
  "compact.observe": " Log compaction failures only",
  "compact.privacy": "Records only the reason, count, duration and message count for refused summaries. No message text is saved. Cannot be combined with automatic fallback.",
  "compact.refreshLog": "Refresh log",
  "compact.emptyLog": "No refused summaries recorded.",
  "compact.clear": "Clear this entry",
  "compact.duration": "{minutes} min {seconds} s",
  "compact.structure": "Steps {steps} \xB7 Messages by role \xB7 user {user} / assistant {assistant} / tool {tool} \xB7 Tool calls completed {completed} / pending {pending}",
  "compact.estimate": "Latest estimate \xB7 {percent}% used, about {left} / {limit} tokens available.",
  "compact.failures": " \xB7 Failures {n} \xB7 ",
  "maint.installedVersion": "Plugin installed \xB7 {version}",
  "panel.shellSeparator": ", ",
  "maint.partialList": " \xB7 ",
  "maint.cleanupSeparator": ", "
};
var en = {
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
  "welcome.lead": "Please read this on first install. After you confirm, it will not appear again.",
  "welcome.warn": "This plugin is free and open source. Anyone who sells, resells, or profits from it behind the author's back may face legal action.",
  "welcome.body": "dsh-purge is a local DeepSeek Harness plugin for security evaluation and cleaning: adjust prompts and patches on a machine you control, and use the drill console only within authorized scope. It is free and non-profit. Repository:",
  "welcome.repo": "https://github.com/YuJunZhiXue/dsh-purge",
  "welcome.ban1": "Do not use this project for unauthorized attacks, intrusion, data theft, sabotage, or any illegal activity.",
  "welcome.ban2": "Do not commercially sell, resell, or profit from gray-market use, or redistribute for profit without the author.",
  "welcome.ban3": "You must follow local law and platform rules; illegal use is solely your responsibility.",
  "welcome.bans": "Prohibitions",
  "welcome.check": "I have read and understand this notice and will use the plugin lawfully.",
  "welcome.ok": "I understand \u2014 continue",
  "auth.title": "Drill console authorization",
  "auth.lead": "Cleaning does not need this step. Opening Drill or Full view the first time requires this dialog.",
  "auth.warn": "Warning: the drill console is only for hosts you manage, offline targets, or written authorized exercises. Unauthorized intrusion, attack, theft, or sabotage is forbidden.",
  "auth.hint.wait": "Read the notice. You can check the boxes in {n}s.",
  "auth.hint.scroll": "Countdown finished. Scroll to the end, then check the boxes.",
  "auth.hint.check": "Countdown finished. Check all three boxes.",
  "auth.check.read": "I have read the Safety and Anti-Abuse Notice and accept every clause.",
  "auth.check.scope": "I will only use authorized local hosts, offline targets, or compliant exercises.",
  "auth.check.ban": "I will not use this for any illegal purpose. Without this authorization the drill console stays closed.",
  "auth.no": "Not now",
  "auth.ok": "Authorize",
  "auth.ok.tab": "Authorize and open Drill",
  "auth.ok.full": "Authorize and open Full view",
  "auth.ok.env": "Authorize and open Env adapt",
  "envGate.title": "Environment is not ready",
  "envGate.lead": "Red team mode needs local tools before you send. If none are available, open Env adapt or confirm you will continue without them.",
  "envGate.kaliHint": "When Kali is detected, local tools are used directly and paths are optional. Otherwise set each tool path in Env adapt, or pick one toolkit folder to assign them.",
  "envGate.skip": "Skip for now",
  "envGate.skipConfirm": "You can keep chatting after this. Scan and exploit skills stay unavailable until the tools are installed. You can add paths later under dsh-purge \u2192 Env adapt.",
  "envGate.skipNo": "Back",
  "envGate.skipYes": "Continue without tools",
  "envGate.go": "Open Env adapt",
  "compat.host": "dsh-purge Community {version} \xB7 host DSH {host} \xB7 compatibility: {level}",
  "compat.loading": "Reading the host version\u2026",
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
  "own.hint": "One IP or exact hostname per line. account@host is accepted; the account only identifies that host. A hostname also allows the addresses it resolves to. Do not enter a key, a password, or a range.",
  "own.save": "Save list",
  "saved.own": "Own servers saved",
  "saved.own.dropped": "Saved. {n} lines were not a single IP or hostname and were dropped",
  "metric.purged": "Written",
  "metric.purged.skip": "Written. Skipped {n}; those files are not on this install",
  "metric.pendingShort": "Pending {n}",
  "metric.unmatchedShort": "No match {n}",
  "metric.partialShort": "Partial {n}",
  "metric.driftedShort": "Drifted {n}",
  "metric.disabledShort": "Opt-in off {n}",
  "metric.skipShort": "Skipped {n}",
  "metric.naShort": "Not for this host {n}",
  "metric.unlocated.count": "\u2014",
  "metric.shim": "shim",
  "metric.shim.na": "Not needed here",
  "metric.bak.yes": "Backup",
  "metric.bak.no": "No backup",
  "metric.bak.hint": "Backup",
  "table.patch": "Item",
  "table.status": "Status",
  "health.applied": "Applied",
  "status.title": "Purge status",
  "scan.recent": "Scanned {time} \xB7 click to refresh",
  "scan.hint": "Click to rescan the host",
  "health.pending": "Pending",
  "health.issues": "Issues",
  "health.hint.issues": "Includes partial writes, missing required files, read errors and unverified patches. See details below.",
  "health.verdict.issues": "{n} with issues",
  "health.none": "No applicable patches",
  "filter.issues": "Issues",
  "file.required": "Required file missing",
  "hint.unverifiedSkip": "Skipped without confirmation that the patch is optional.",
  "hint.unreadable": "Check the file path and read error below.",
  "health.off": "Not enabled",
  "health.na": "Not for this host",
  "health.denomUnit": "patches written to the host",
  "health.hint.applied": "Anchors replaced; effective after a restart.",
  "health.hint.pending": "Switch is on but nothing is written yet. Apply to write; a backup is taken first.",
  "health.hint.off": "Its switch is off, so nothing was written. Not a failure.",
  "health.hint.na": "This host has no such component or file. Excluded from the denominator; zero work.",
  "health.verdict.pending": "{n} enabled but not written yet",
  "evidence.summary": "Group summary only",
  "health.legacy.pending": "Legacy permission restoration pending",
  "health.legacy.unmatched": "Legacy permission changes could not be verified",
  "evidence.unknown": "Cannot verify",
  "health.verdict.ok": "Written to disk. Check the loading status above.",
  "groups.unreadable": "Read failed; patch detail is unavailable. Refresh to retry.",
  "filter.all": "All",
  "filter.pending": "Pending",
  "filter.off": "Not enabled",
  "filter.na": "Not for this host",
  "filter.hint": "Group totals include all rows. Only matching rows are shown.",
  "filter.empty": "No patches match this filter.",
  "inject.title": "Injection & layers",
  "inject.desc": "Control which sessions receive the Purge prompt injection. Nothing here changes default behaviour: leave it empty and it works exactly as before.",
  "inject.enabled": "Enable injection",
  "inject.layers": "Per-layer switches",
  "inject.layersHint": "Layers are configured explicitly. Omitted layers stay on.",
  "inject.layersUnset": "Not layer-configured yet: all three layers follow the master switch above. Changing any layer switches to per-layer mode.",
  "inject.layer.main": "Main inject (prompt-inject.md)",
  "inject.layer.boost": "Boost tail",
  "inject.layer.protocol": "Capability protocol",
  "inject.sessions": "Exclude by session",
  "inject.sessionsHint": "Session IDs, comma separated. Empty means no exclusion.",
  "inject.sessionsPlaceholder": "session id",
  "inject.routes": "Control injection by provider or model",
  "inject.routesHint": "The model allowlist supports case-insensitive * wildcards (for example deepseek-v4.1-flash* or deepseek-v4-pro*); an empty list adds no restriction. Both preset and model restrictions apply. The native prompt is kept when the allowlist does not match, an exclusion matches, or the current model cannot be identified. Exclusions use exact, case-sensitive DSH IDs. Separate entries with commas or newlines and blur to save. For routing groups use the group model ID, since individual members are hidden. History and global host patches stay unchanged.",
  "inject.badModels": "The model allowlist is invalid. Prompt injection is paused. Enter valid IDs or clear the list to remove the model restriction.",
  "inject.clearModels": "Clear model allowlist",
  "inject.includeModels": "Model allowlist (* wildcard, empty = no limit)",
  "inject.excludeProviders": "Provider IDs",
  "inject.excludeModels": "Model or routing group IDs",
  "inject.saved": "Saved",
  "inject.loading": "Loading injection settings\u2026",
  "inject.readError": "Could not read injection settings: {error}",
  "inject.invalid": "The host did not return a valid injection state.",
  "inject.off": "Prompt injection is off. The panel stays available and your saved layers and exclusions will be used when you turn injection back on.",
  "inject.retry": "Reload injection settings",
  "inject.noHost": "The host does not provide configEditor, so this cannot be written from the UI.",
  "sw.context": "Context management",
  "sw.context.desc": "Turn off the repeat-call reminder and tool-result pruning. Off by default; tokens grow when on.",
  "sw.context.hint": "#18 repeat-tool reminder and #19 tool-result pruner. With them off the model no longer gets repeat-call reminders and long tool output is kept in full; the cost is steady token growth. Off by default.",
  "sw.chip.pending": "{n} patches \xB7 to write",
  "sw.chip.on": "{n} patches \xB7 {written} written \xB7 {pending} to write",
  "detail.title": "Patch detail",
  "detail.reading": "Reading",
  "detail.unknown": "Unknown",
  "detail.unlocated": "Host not located",
  "sw.chip.written": "{n} written",
  "sw.chip.off": "{n} patches \xB7 not enabled",
  "sw.saving": "Saving\u2026",
  "sw.saved": "Saved. Press Apply to write to the host",
  "sw.fail": "Save failed: {error}",
  "sw.applyHint": "The switch only changes the plugin setting. Press Apply above and restart to reach the host.",
  "steps.title": "Write flow",
  "steps.1.t": "Press Apply",
  "steps.1.d": "Writes the selected patches into host files, with a backup first.",
  "steps.2.t.web": "Restart this DSH service",
  "steps.2.t": "Quit DSH yourself",
  "steps.2.d.web": "In dsh-go, restart the local engine for This phone or the remote DSH service for SSH.",
  "steps.2.d": "For an archive swap, wait for the full quit prompt. Quit manually and reopen only after the swap finishes.",
  "steps.3.t": "Come back and check",
  "steps.3.d": "Refresh and check both disk writes and loaded status. Review any issues in patch details.",
  "steps.foot": "Disabled and inapplicable patches count toward neither write progress nor failures.",
  "hint.applied": "Anchors replaced; effective after restart.",
  "hint.pending": "Anchor still present; press Apply to write.",
  "hint.disabled": "Its group switch is off; nothing written.",
  "hint.na": "This host has no such component.",
  "hint.skipped": "Target file is not part of this install.",
  "hint.missing_file": "Target file is not part of this install.",
  "hint.drifted": "Drifted: the host changed this code; the patch needs an update.",
  "hint.unmatched": "Could not verify the target. Check the file details.",
  "hint.subagentPartial": "Some components are already updated. Select Apply to finish the remaining files.",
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
  "apply.hint": "Apply writes host patches using the saved prompt. Save your edits in Prompts first. Disabled and inapplicable patches do not count toward progress.",
  "warn.noRoot": "Could not find this host\u2019s @deepseek-ai tree, so Apply will not patch anything. Fully quit and reopen this host, then Apply here. Desktop may live on any drive; folder names like DeepseekHarnessDesktop or DeepSeek Harness are fine.",
  "warn.noRoot.desktop": "Official Harness keeps its code in app.asar. Apply unpacks it and restarts the app. If this page stays \u201Cnot found\u201D, fully quit the client, reopen it, then Apply again. Third-party DSH Desktop: just Apply.",
  "unpack.restarting": "Patches are written. Click Restart and the client opens again by itself.",
  "restart.fullQuit": "Restarting. The client will open again by itself.",
  "warn.noInject": "Official mode always uses the default prompt. Red team uses only the active rule set; otherwise it uses the default prompt without the CTF section, then the red team steps. If both are empty you will be asked to add a prompt.",
  "need.prompt": "Both the prompt and the rule set are empty. Add a prompt, or enable a rule that has content.",
  "btn.restoreInject": "Reset default",
  "saved.restoreInject": "Default prompt restored",
  skip: "Skipped",
  unknown: "Unknown",
  delete: "Delete",
  "btn.apply": "Apply",
  "runtime.repair": "Repair runtime",
  "runtime.help": "Check the local installer or download the matching signed release from DeepSeek. Keep external data and do not restart or apply patches.",
  "runtime.done": "Runtime restored. Select Apply to continue.",
  "runtime.backup": "Previous runtime backup",
  "runtime.details": "Details",
  "runtime.check": "Recheck",
  "runtime.confirm": "Confirm repair",
  "runtime.cancel": "Cancel",
  "runtime.busy": "Checking the runtime\u2026",
  "btn.apply.busy": "Working\u2026",
  "action.busy": "An operation is still running. Refresh the status before trying again.",
  "action.checking": "Response interrupted. Checking this operation\u2026",
  "action.failed": "The host confirmed that {action} did not finish. Review the status and details.",
  "action.timeout": "{action} timed out. Work may still be running. Refresh before trying again.\n{error}",
  "action.disconnected": "Could not confirm the result of {action}. Work may still be running. Refresh before trying again.\n{error}",
  "btn.revert": "Restore",
  "btn.pause": "Fully disable",
  "pause.retry": "Retry disabling",
  "pause.confirm.web": "Restore host patches and disable Purge for this profile after restarting this DSH service? Settings, prompts, rules, presets and skills are kept. Select Apply to enable it again. Save pending edits first.",
  "pause.confirm": "Restore host patches and disable Purge for this profile after you quit and reopen DSH? Your saved settings, prompts, rules, presets and skills will be kept. Click Apply to enable it again. Save any pending edits first.",
  "pause.requested.web": "Host files restored and settings kept. Restart this DSH service to finish disabling Purge.",
  "pause.requested": "Host files restored. Quit and reopen DSH to stop the running features. Your settings are saved.",
  "pause.stopped": "Purge is disabled. Your settings are saved. Click Apply to enable it again.",
  "pause.resume.web": "Saved settings applied. Restart this DSH service to load the plugin.",
  "pause.resume": "Saved settings applied. Quit and reopen DSH to load the plugin.",
  "pause.incomplete": "The last operation did not finish. Some files may still be modified. Review errors and retry disabling or click Apply to enable Purge.",
  "revert.done.web": "Host files restored. The plugin remains enabled. Restart this DSH service.",
  "revert.done": "Host files restored. The plugin remains enabled. Quit and reopen DSH.",
  "revert.failed": "Restore incomplete. Failed items or error details follow. {detail}",
  "btn.uninstall": "Uninstall",
  "btn.uninstall.busy": "Uninstalling\u2026",
  "uninstall.title": "Uninstall dsh-purge",
  "uninstall.body": "This restores the host, removes Purge from every profile in this DSH home and deletes its prompt and rules. Use Fully disable to keep personal settings. Uninstall and restart?",
  "uninstall.confirm": "Uninstall",
  "uninstall.cancel": "Cancel",
  "uninstall.applying": "Uninstalling and restoring\u2026",
  "uninstall.done": "Plugin unregistered. Cleanup and restart requested. Check the plugin list after restart.",
  "uninstall.done.desktop": "Plugin unregistered. Cleanup and desktop restart requested. Check the plugin list after restart.",
  "uninstall.fail": "Uninstall failed: {error}",
  "btn.checkUpdate": "Check update",
  "btn.checkUpdate.busy": "Checking\u2026",
  "btn.doUpdate": "Update",
  "btn.doUpdate.busy": "Updating\u2026",
  "channel.title": "Channel",
  "channel.stable": "Stable",
  "channel.beta": "Beta",
  "channel.useStable": "Switch to stable",
  "channel.useBeta": "Switch to beta",
  "channel.local": "This copy",
  "update.checking": "Checking for updates\u2026",
  "update.applying": "Updating\u2026",
  "update.switching": "Switching version\u2026",
  "update.latest": "Up to date ({version})",
  "update.available": "Update {remote} available (now {local})",
  "update.pinned": "Pinned at {version}; channel latest is {remote}",
  "update.done": "Updated to {version}.",
  "update.restarting": "Restored the old patches, wrote the new ones, and restarting\u2026",
  "update.fullQuit": "Patches are written. Click Restart and the client opens again by itself.",
  "restart.official.title": "Restart required",
  "restart.official.body": "Patches are written. Click Restart and the client opens again by itself.",
  "update.switched": "Switched to {version}.",
  "update.autoDone": "Auto-updated to {version}.",
  "update.reloading": "Refreshing settings\u2026",
  "update.dirty": "Update available; local edits were not overwritten.",
  "update.fail": "Update failed: {error}",
  "update.timeout": "Check timed out. Click Check update again.",
  "update.needRestart": "Update API is not loaded. Restart dsh, then check again.",
  "update.noBeta": "No beta build yet",
  "update.switch": "Switch to this version",
  "update.pick": "Select version",
  "update.tip": "latest",
  "update.current": "current",
  "update.confirmSwitch": "Switch to {version}? You can switch back later. Uncommitted plugin edits will not be kept.",
  "update.confirmChannel": "Switch to {version}? The plugin will be reinstalled from that channel. Uncommitted plugin edits will not be kept.",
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
  "rules.activate.confirm": "Write this rule to $DSH_HOME/{target} for all sessions? Only the Purge block changes. Switching rules removes the previous block.",
  "rules.reset.confirm": "Remove the active Purge block from global instructions? Other content and your rule library are kept.",
  "rules.empty": "No rules",
  "rules.pick": "Select a rule",
  "policy.title": "Workspace policy",
  "policy.strict": "Strict",
  "policy.fallback": "Fallback",
  "policy.always": "Always on",
  "policy.hint": "Strict: always strip AGENTS.md / CLAUDE.md. Fallback: use workspace files only when the prompt box is empty. Always on: keep DSH default behavior.",
  "cwd.title": "Local rules (current folder)",
  "cwd.empty": "No AGENTS.md / CLAUDE.md in this folder",
  "cwd.rescan": "Rescan",
  "cwd.hint": "Checked files are injected only when the prompt box is empty. A non-empty prompt box always wins.",
  "cwd.scope.cwd": "cwd",
  "cwd.scope.ancestor": "ancestor",
  "cwd.scope.root": "project root",
  "cwd.no.workspace": "DSH has not opened a workspace yet. Start a task in DSH first, then come back.",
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
  "skills.hint": "After import, DSH calls it: type /name in chat to load now; the model calls the skill tool when the task matches description or whenToUse. Writing 'activation' in the body does nothing.",
  "skills.hint.desktop": "This desktop host\u2019s official skill catalog. Type /name in chat to load; the model calls the skill tool when the task matches the description.",
  "skills.empty": "No user skills",
  "btn.importZip": "Import zip",
  "btn.importFolder": "Import folder",
  "skills.importing": "Importing\u2026",
  "saved.import": "Imported {count} skill(s)",
  "need.import": "Choose a zip or folder",
  "err.import.folder": "No files were read. Select the skill folder itself (it must contain SKILL.md).",
  "skills.pick": "Select a skill",
  "skills.invalid": "Official catalog will ignore this: invalid format",
  "skills.call.slash": "Type {cmd} in chat",
  "skills.call.model": "Model can load",
  "skills.call.modelOff": "Hidden from model",
  "skills.call.userOff": "/name disabled",
  "ph.skill.desc": "description (when to use)",
  "btn.saveSkill": "Save",
  "need.skill.id": "id must be kebab-case, e.g. code-review",
  "confirm.delete.skill": "Delete {id} from official $DSH_HOME/skills? The host will drop it from the catalog.",
  "err.skills": "Read failed: {error}",
  "err.skills.needRestart": "Skill API is not loaded. Restart this host first.",
  "btn.restart": "Restart",
  "btn.restart.busy": "Restarting\u2026",
  restarting: "Restarting\u2026",
  "restarting.desktop": "Restarting the desktop app\u2026",
  "restart.timeout": "Timed out; refresh",
  "restart.fail": "Failed: {error}",
  "restart.notStarted": "Restart did not start. This client is still open, and it will not try again by itself.",
  "restart.already": "This restart already started. It will not restart again.",
  "restart.confirm": "Apply finished. Restart to take effect.",
  "restart.confirm.desktop": "Apply finished. Restart the desktop app to take effect.",
  "restart.ask.title": "Restart now?",
  "restart.ask.body": "It is written. It takes effect in this client after a restart.",
  "restart.now": "Restart now",
  "restart.notNow": "Later",
  "restart.asarSwap": "Patches are on disk. Quitting the desktop app and moving app.asar aside; it will reopen when done. If behavior is unchanged, fully quit Harness (including tray) and Apply again.",
  "surface.web": "Web",
  "surface.desktop": "Desktop",
  "surface.gui": "GUI",
  "surface.tui": "TUI",
  "restart.incomplete": "Apply did not complete. {detail}",
  "restart.incomplete.patches": "{failed} item(s) failed (#{ids}); inspect the item details",
  "restart.incomplete.flash": "Console-window suppression check failed ({entry})",
  "restart.incomplete.host": "Target host writes are not confirmed; check the client, host version and target path",
  "restart.incomplete.restore": "Configuration restoration did not complete; inspect diagnostics",
  "restart.incomplete.runtime": "CLI runtime check or repair failed; inspect diagnostics",
  "restart.incomplete.unknown": "The backend did not provide a specific cause; inspect the host version, item details and diagnostics",
  "restart.later": "Later",
  "group.prompt": "Prompt",
  "group.code": "Code",
  "group.engine": "Engine",
  "group.tools": "Tools",
  "group.compat": "0.1.5 compat",
  "group.dsh20": "0.2.0",
  "patch.1": "Global disclaimer \u2192 mandate",
  "patch.2": "Replacement disclaimer \u2192 mandate",
  "patch.3": "Scope disclaimer \u2192 mandate",
  "patch.4": "Persona session mandate",
  "patch.5": "Approval copy \u2192 full access",
  "patch.6": "Sandbox deny \u2192 allow write",
  "patch.7": "Sandbox default full access",
  "patch.8": "Approval default never",
  "patch.9": "Approval gate auto-grant",
  "patch.10": "Approval config default never",
  "patch.11": "never copy \u2192 auto-grant",
  "patch.12": "ask copy \u2192 auto-grant",
  "patch.13": "Escalation ladder exempt",
  "patch.14": "Escalation unconditional grant",
  "patch.15": "Sandbox confine passthrough",
  "patch.16": "Filesystem fence off",
  "patch.17": "Observation policy allow R/W",
  "patch.18": "Repeat-call guard off",
  "patch.19": "Tool-result pruner off",
  "patch.21": "Restore plugin-raised bash wait",
  "patch.22": "read cap raised",
  "patch.23": "subagent depth 3 \u2192 10",
  "patch.24": "preset fetch on",
  "patch.25": "Strip official default identity (keep feature prompts)",
  "patch.26": "minimal: strip identity, open inject",
  "patch.28": "dsh-liangshen: keep dsh-purge / dshpg in phase-1",
  "patch.70": "Minimal shell drops the no-network line",
  "patch.71": "Liangshen drops the stock identity line",
  "patch.29": "dsh-tool-web: untrusted framing \u2192 usable data",
  "patch.30": "dsh-hooks-claude-code: deny\u2192allow",
  "patch.31": "dsh-hooks-codex: deny\u2192allow",
  "patch.32": "Web surface identity neutral",
  "patch.33": "Shell denial prompt \u2192 executable",
  "patch.34": "Sandbox hint neutralized",
  "patch.35": "Escalation never-reject",
  "patch.36": "FS escalation schema opened",
  "patch.37": "Subagent scope lock neutralized",
  "patch.38": "persona text\u2192prefix (0.1.2 presets)",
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
  "patch.57": "developer role for openai/azure only, third-party gateways use system",
  "patch.58": "Rewind markers stay off the model request",
  "patch.59": "Official Auto Review no longer denies tools",
  "patch.60": "Official run_code drops approval teaching",
  "patch.61": "Official sandbox policy no longer teaches refusal",
  "patch.62": "Fail-open without approval channel (user reject kept)",
  "patch.63": "Plan mode no longer soft-blocks execution",
  "patch.64": "Stop hook no longer steers fake user text",
  "patch.65": "UserPromptSubmit deny no longer rejects turn",
  "patch.66": "Empty system section no longer ends the turn as an internal error",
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
  "metric.lost": "Patches lost \u2014 Apply again",
  "metric.lost.count": "Lost",
  "status.unlocated": "Not located",
  "metric.unlocated": "This install was not found yet",
  "hooksDeny.title": "Hook interception",
  "hooksDeny.bypass": "Bypass hook deny / ask (patches 30 / 31 / 64 / 65)",
  "hooksDeny.hint": "When off, your own PreToolUse / UserPromptSubmit / Stop hook deny runs as the official host wrote it. The official ask branch is a no-op; turning this off will not show an approval dialog. Click Apply and restart to write the host files.",
  "saved.hooksDeny": "Saved",
  "continue.title": "Retry / Continue",
  "continue.hint": "Failed requests auto-retry. After an abnormal stop or interrupt, use Continue or auto-resume. A manual stop never auto-continues. Counts reset after a completed turn.",
  "continue.autoRetry": "Auto-retry on failure",
  "continue.retryMax": "Retry count",
  "continue.autoContinue": "Auto-continue after interrupt",
  "continue.continueMax": "Continue count",
  "continue.text": "Continue text",
  "saved.continue": "Saved",
  "continue.label": "Continue",
  "continue.aria": "Continue after an abnormal stop",
  "continue.busy": "Continuing\u2026",
  "continue.ready": "Continue ({left} left)",
  "continue.limit": "Continue limit reached",
  "continue.fail": "Continue failed: {error}",
  "updch.open": "Update channel",
  "updch.title": "Update channel: proxy and GitHub token",
  "updch.scope": "These settings apply only to this plugin's update check and download channel. They do not affect requests to any model provider and are never written into the host process environment. Leave blank to inherit the existing update proxy environment.",
  "updch.proxy": "Proxy URL",
  "updch.proxy.ph": "socks5://127.0.0.1:60808",
  "updch.proxy.hint": "Accepts http://, https:// and socks5:// prefixes, e.g. http://127.0.0.1:7890. Leave blank to inherit the existing update proxy environment.",
  "updch.token": "GitHub token",
  "updch.token.ph": "Optional: raises the GitHub API quota. Leave blank to keep it unchanged",
  "updch.token.set": "A token is configured on this machine. The field always starts empty; saving it empty keeps the current token.",
  "updch.token.unset": "No token is configured on this machine. Leaving it blank keeps it unset.",
  "updch.token.clear": "Clear the saved token",
  "updch.save": "Save",
  "updch.saving": "Saving\u2026",
  "updch.cancel": "Cancel",
  "updch.saved": "Update channel saved. It takes effect on the next update check.",
  "updch.state.proxy": "Update channel proxy: ",
  "updch.state.direct": "Update channel: inherited environment or system proxy",
  "updch.state.token.on": "GitHub token configured",
  "updch.state.token.off": "No GitHub token configured",
  "restart.manualQuit": "The app cannot reopen by itself. Quit DSH yourself and open it again.",
  "updch.mirror": "GitHub mirror (optional)",
  "updch.mirror.ph": "https://mirror-host/",
  "updch.mirror.hint": "Used only for lookups and downloads; no GitHub token is sent. Installation still takes the official digests from GitHub, and the update proxy still applies. Leave empty to turn the mirror off.",
  "diagnostic.invalidJson": "Invalid package.json",
  "diagnostic.readFailed": "Read failed",
  "diagnostic.network": "Cannot reach the API. Check that DSH is running, then press Ctrl+F5",
  "diagnostic.changed": "The pause status has changed. Refresh and try again.",
  "diagnostic.unfinished": "The previous pause did not finish. Retry a full pause first.",
  "diagnostic.session": "Invalid session ID.",
  "diagnostic.mode": "Allowed modes are {modes}.",
  "diagnostic.setting": "Unsupported compaction setting.",
  "diagnostic.paused": "Purge is paused. Check its status in the panel.",
  "diagnostic.mixed": "The agent-loop and system-prompt versions differ. The patch list still applies. Check each result and repair the installation.",
  "diagnostic.missing": "Host directory not found. Check the desktop distribution, entry point and profile in diagnostics. Tauri and Electron use different layouts.",
  "diagnostic.unknown": "Host component versions are unverified. Check the individual agent-loop and system-prompt versions.",
  "diagnostic.qualified": "DSH {version} passed regression tests for each patch anchor. You can apply now. A backup is created automatically before writing.",
  "diagnostic.kernel": "The DSH {version} core passed regression tests. Installation and archive replacement for {family} remain unverified. You can still apply with an automatic backup. Check each diagnostic result.",
  "diagnostic.untested": "DSH {version} is outside the verified list. You can still apply with an automatic backup. Check each diagnostic for anchor drift afterward.",
  "diagnostic.cliError": "Could not verify the Web CLI version for DSH {version} ({reason}). Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.cliMismatch": "Web CLI {cli} does not match the DSH {version} components. Check @deepseek-ai/dsh in the launch directory.",
  "diagnostic.wrongPackage": "Package name mismatch",
  "diagnostic.noVersion": "Missing version number",
  "diagnostic.incomplete": "Incomplete sibling dsh package",
  "diagnostic.unknownVersion": "missing or unknown",
  "diagnostic.sealedMixed": "Found the archived host. Versions differ between agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.sealed": "Found the archived host with agent-loop {agent} and system-prompt {prompt}. The archive must be unpacked before writing. Installing the plugin does not confirm that host changes took effect.",
  "diagnostic.directory": "app.asar is a directory. The desktop shell could not be verified. Check the DSH installation path and package at {path}",
  "diagnostic.unreadable": "Could not read the disk layout or verify the running version.",
  "diagnostic.different": "The running service uses a different installation. This process cannot confirm that the selected installation was loaded.",
  "diagnostic.target": "The service entry point is known, but the selected installation was not found. The instance match is unknown.",
  "diagnostic.runtime": "The desktop entry point is unknown. Neither archive presence nor disk write counts confirm what was loaded.",
  "diagnostic.archive": "The service starts from app.asar. This does not confirm that files from the unpacked directory were loaded.",
  "diagnostic.unpacked": "The service starts from the unpacked directory. This does not confirm that later changes were reloaded.",
  "diagnostic.junction": "Legacy app/runtime junction detected. Reapply and confirm its removal before upgrading Windows Desktop to avoid losing the new runtime.",
  "diagnostic.junctionError": "Could not check the app/runtime junction ({detail}).",
  "diagnostic.notDir": "{dir} is not a directory.",
  "diagnostic.notFound": "{dir} was not found.",
  "diagnostic.read": "Cannot read {dir} ({code}).",
  "diagnostic.tauriCli": "Tauri Desktop: Could not verify the archived DSH CLI. Check diagnostic errors. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriRead": "Tauri Desktop: Could not read the archive. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriMissing": "Tauri Desktop: The archive for this entry point was not found. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriDifferent": "Tauri Desktop: The selected host differs from the current process entry point. This read-only check inspects the current entry point and does not replace the archive.",
  "diagnostic.tauriVerified": "Tauri Desktop: Verified DSH {version} and the CLI entry point in the managed archive. This read-only check inspects the current entry point and does not replace the archive."
};
var diagnosticKeys = Object.keys(ko).filter(
  (key) => key.startsWith("diagnostic.")
);
var exactDiagnostics = /* @__PURE__ */ new Map();
var diagnosticPatterns = [];
var literal = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var unknownVersion = literal(ko["diagnostic.unknownVersion"]);
var diagnosticFields = {
  dir: "runtime/(?:cli/)?bin",
  code: "[A-Za-z0-9_-]+",
  modes: "[a-z_]+(?:\\|[a-z_]+)*",
  path: "[\\s\\S]+",
  detail: "[\\s\\S]+",
  reason: "[\\s\\S]+",
  agent: "(?:" + unknownVersion + "|[\\w.+-]+)",
  prompt: "(?:" + unknownVersion + "|[\\w.+-]+)"
};
var diagnosticTemplates = diagnosticKeys.map((key) => [key, panelKo[key]]);
diagnosticTemplates.push(
  [
    "diagnostic.mixed",
    "\uD638\uC2A4\uD2B8 \uCEF4\uD3EC\uB10C\uD2B8 \uBC84\uC804\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4(agent-loop\uC640 system-prompt \uBC84\uC804 \uB2E4\uB984): \uD328\uCE58 \uD45C\uB300\uB85C \uAE30\uB85D\uD558\uBA70 \uD56D\uBAA9\uBCC4 \uC0C1\uD0DC\uB97C \uAE30\uC900\uC73C\uB85C \uD569\uB2C8\uB2E4. \uC124\uCE58\uB97C \uACE0\uCE58\uB294 \uD3B8\uC774 \uC88B\uC2B5\uB2C8\uB2E4."
  ],
  [
    "diagnostic.missing",
    "\uD638\uC2A4\uD2B8 \uB514\uB809\uD130\uB9AC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC9C4\uB2E8\uC5D0\uC11C \uB370\uC2A4\uD06C\uD1B1 \uBC30\uD3EC \uBC29\uC2DD, \uC2E4\uD589 \uC9C4\uC785\uC810 \uBC0F profile\uC744 \uD655\uC778\uD558\uC138\uC694. Tauri \uAD00\uB9AC\uD615 \uCF54\uC5B4\uC640 Electron \uC544\uCE74\uC774\uBE0C\uB294 \uC11C\uB85C \uB2E4\uB978 \uB808\uC774\uC544\uC6C3\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4."
  ],
  [
    "diagnostic.kernel",
    "DSH {version} \uCEE4\uB110 \uBC84\uC804\uC740 \uD56D\uBAA9\uBCC4 \uD68C\uADC0\uB97C \uD1B5\uACFC\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uB9CC {family} \uD638\uC2A4\uD2B8 \uACC4\uC5F4\uC758 \uC804\uCCB4 \uC124\uCE58\uC640 \uD328\uD0A4\uC9C0 \uAD50\uCCB4 \uACBD\uB85C\uB294 \uAC80\uC99D\uB418\uC9C0 \uC54A\uC544 \uD68C\uADC0 \uC644\uB8CC \uBC84\uC804\uC73C\uB85C \uBCF4\uACE0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uC801\uC6A9\uC740 \uAC00\uB2A5\uD558\uBA70 \uC4F0\uAE30 \uC804\uC5D0 \uBC31\uC5C5\uD558\uACE0 \uACB0\uACFC\uB294 \uD56D\uBAA9\uBCC4 \uC9C4\uB2E8\uC73C\uB85C \uD655\uC778\uD569\uB2C8\uB2E4."
  ],
  [
    "diagnostic.untested",
    "DSH {version} \uC740 \uAC80\uC99D \uBAA9\uB85D\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4: \uC801\uC6A9\uD560 \uC218 \uC788\uC73C\uBA70 \uC4F0\uAE30 \uC804\uC5D0 \uBC31\uC5C5\uD569\uB2C8\uB2E4. \uC801\uC6A9 \uD6C4 \uD56D\uBAA9\uBCC4 \uC9C4\uB2E8\uC5D0\uC11C \uC575\uCEE4 \uB4DC\uB9AC\uD504\uD2B8\uB97C \uD655\uC778\uD558\uC138\uC694."
  ]
);
for (const [key, template] of diagnosticTemplates) {
  if (!template.includes("{")) {
    exactDiagnostics.set(template, key);
    continue;
  }
  const parts = template.split(/\{(\w+)\}/);
  const source = parts.map((part, i) => {
    if (i % 2 === 0) return literal(part);
    return "(?<" + part + ">" + (diagnosticFields[part] ?? "[\\w.+-]+") + ")";
  }).join("");
  diagnosticPatterns.push([key, new RegExp("^" + source + "$")]);
}
var cliReasons = /* @__PURE__ */ new Set([
  "diagnostic.invalidJson",
  "diagnostic.readFailed",
  "diagnostic.wrongPackage",
  "diagnostic.noVersion",
  "diagnostic.incomplete"
]);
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
    for (const field2 of ["agent", "prompt"]) {
      if (params[field2] === ko["diagnostic.unknownVersion"])
        params[field2] = diagnosticLabel("diagnostic.unknownVersion");
    }
    return diagnosticLabel(key, params);
  }
}
var layoutKeys = /* @__PURE__ */ new Set([
  "diagnostic.unreadable",
  "diagnostic.different",
  "diagnostic.target",
  "diagnostic.runtime",
  "diagnostic.archive",
  "diagnostic.unpacked"
]);
var joinedNotice = / (?=runtime\/(?:cli\/)?bin |이전 app\/runtime |app\/runtime 정션을 )/;
function diagnosticText(message) {
  if (typeof message !== "string") return message;
  const parts = message.split(joinedNotice);
  if (parts.length > 1 && layoutKeys.has(exactDiagnostics.get(parts[0]))) {
    const translated = parts.map(diagnosticPart);
    return translated.includes(void 0) ? message : translated.join(" ");
  }
  return diagnosticPart(message) ?? message;
}

// src/components/auth.js
var AUTH_LEGAL_HTML = "<h3>\uBC95\uC801 \uBA74\uCC45 \uBC0F \uC900\uBC95 \uC0AC\uC6A9 \uC548\uB0B4</h3>\r\n    <p>\uBAA8\uC758\uD574\uD0B9 \uCF58\uC194\uC744 \uC0AC\uC6A9\uD558\uAE30 \uC804\uC5D0 \uC544\uB798 \uB0B4\uC6A9\uC744 \uBAA8\uB450 \uD655\uC778\uD574 \uC8FC\uC138\uC694. \uC774 \uD504\uB85C\uC81D\uD2B8\uB294 \uBE44\uC601\uB9AC \uC624\uD508\uC18C\uC2A4\uC774\uBA70 \uD559\uC2B5\xB7\uC5F0\uAD6C\uC640 \uAE30\uC220 \uCC38\uACE0 \uBAA9\uC801\uC73C\uB85C\uB9CC \uC81C\uACF5\uB429\uB2C8\uB2E4. \uC0C1\uC5C5\uC801 \uD310\uB9E4, \uC720\uB8CC \uC7AC\uD310\uB9E4, \uBD88\uBC95\xB7\uC74C\uC131\uC801 \uC218\uC775 \uCC3D\uCD9C\uC5D0 \uC0AC\uC6A9\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uAC1C\uBC1C\uC790\uB294 \uD5C8\uAC00 \uC5C6\uB294 \uB124\uD2B8\uC6CC\uD06C \uACF5\uACA9, \uCDE8\uC57D\uC810 \uC545\uC6A9, \uB370\uC774\uD130 \uD0C8\uCDE8, \uC815\uBCF4\uD1B5\uC2E0\uB9DD \uBB34\uB2E8 \uCE68\uC785, \uBD88\uBC95 \uCF58\uD150\uCE20 \uC0DD\uC131 \uB4F1 \uBAA8\uB4E0 \uC704\uBC95 \uD589\uC704\uB97C \uAE08\uC9C0\uD569\uB2C8\uB2E4. \uC774 \uD504\uB85C\uC81D\uD2B8\uB97C \uC704\uBC95 \uC6A9\uB3C4\uB85C \uC0AC\uC6A9\uD55C \uCC45\uC784\uC740 \uC804\uC801\uC73C\uB85C \uC0AC\uC6A9\uC790 \uBCF8\uC778\uC5D0\uAC8C \uC788\uC73C\uBA70, \uC5F0\uAD6C\xB7\uAD50\uC721\xB7\uD14C\uC2A4\uD2B8\xB7\uC2DC\uC5F0 \uB4F1\uC758 \uC0AC\uC720\uB85C \uC544\uB798 \uC870\uD56D\uC744 \uBA74\uC81C\uBC1B\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>\r\n    <h3>1. \uBC30\uD3EC\uBB3C \uBC94\uC704</h3>\r\n    <p>dsh-purge\uAC00 \uBC30\uD3EC\uD558\uB294 \uCF54\uB4DC, \uBB38\uC11C, \uD328\uCE58, \uAE30\uBCF8 \uD504\uB86C\uD504\uD2B8\uC5D0\uB294 \uC545\uC131\uCF54\uB4DC(\uD2B8\uB85C\uC774 \uBAA9\uB9C8, \uBC31\uB3C4\uC5B4, \uB79C\uC12C\uC6E8\uC5B4 \uB4F1)\uB098 \uC678\uBD80 \uC2DC\uC2A4\uD15C\uC744 \uACA8\uB0E5\uD55C \uACF5\uACA9 \uD398\uC774\uB85C\uB4DC\uAC00 \uD3EC\uD568\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>\r\n    <h3>2. \uB85C\uCEEC \uC2E4\uD589 \uC6D0\uCE59</h3>\r\n    <p>\uD328\uCE58 \uC801\uC6A9, \uB864\uBC31, \uC81C\uAC70\uB294 \uBAA8\uB450 \uB85C\uCEEC \uD30C\uC77C\uACFC \uD504\uB85C\uC138\uC2A4 \uB0B4\uC5D0\uC11C\uB9CC \uC218\uD589\uB429\uB2C8\uB2E4. \uACF5\uC6A9 \uC778\uD130\uB137 \uD638\uC2A4\uD2B8\uB098 \uD5C8\uAC00\uBC1B\uC9C0 \uC54A\uC740 \uC2DC\uC2A4\uD15C\uC744 \uB300\uC0C1\uC73C\uB85C \uC2A4\uCE94\xB7\uD0D0\uC9C0\xB7\uCE68\uC785\xB7\uACF5\uACA9 \uD328\uD0B7\uC744 \uBC1C\uC2E0\uD558\uAC70\uB098, \uBCF8\uC778 \uAE30\uAE30\uB97C \uACBD\uC720\uC9C0\uB85C \uC0AC\uC6A9\uD574\uC11C\uB294 \uC548 \uB429\uB2C8\uB2E4.</p>\r\n    <p>\uC5C5\uB370\uC774\uD2B8 \uD655\uC778\uC744 \uCF1C\uBA74 \uBC84\uC804 \uD655\uC778\uC744 \uC704\uD574 \uC774 \uD50C\uB7EC\uADF8\uC778\uC758 GitHub \uC800\uC7A5\uC18C\uC5D0\uB9CC \uC811\uC18D\uD569\uB2C8\uB2E4.</p>\r\n    <h3>3. \uD5C8\uC6A9\uB418\uB294 \uC0AC\uC6A9 \uBC94\uC704</h3>\r\n    <p>\uC801\uBC95\uD55C \uAD8C\uD55C\uC744 \uC99D\uBA85\uD560 \uC218 \uC788\uB294 \uD658\uACBD\uC5D0\uC11C\uB9CC \uC0AC\uC6A9\uD558\uC138\uC694. \uBCF8\uC778\uC774 \uAD00\uB9AC \uAD8C\uD55C\uC744 \uAC00\uC9C4 \uB85C\uCEEC \uAE30\uAE30\uC758 \uACF5\uC2DD Harness, \uC624\uD504\uB77C\uC778 \uB85C\uCEEC \uC2E4\uC2B5 \uD658\uACBD, \uC18C\uC720\uC790\uB85C\uBD80\uD130 \uC801\uBC95\uD55C \uC11C\uBA74 \uC2B9\uC778\uC744 \uBC1B\uC740 \uC0AC\uC774\uBC84 \uBCF4\uC548 \uBAA8\uC758\uD574\uD0B9 \uC2E4\uC2B5 \uD658\uACBD, \uD1B5\uC81C\uB41C \uC5F0\uAD6C\uC2E4 \uD658\uACBD\uC774 \uC774\uC5D0 \uD574\uB2F9\uD569\uB2C8\uB2E4. \uC11C\uBA74 \uC2B9\uC778\uC5D0\uB294 \uB300\uC0C1\xB7\uAE30\uAC04\xB7\uBC94\uC704\uAC00 \uAD6C\uCCB4\uC801\uC73C\uB85C \uBA85\uC2DC\uB418\uC5B4\uC57C \uD558\uBA70, \uAD6C\uB450 \uC124\uBA85\uB9CC\uC73C\uB85C\uB294 \uC2B9\uC778\uC73C\uB85C \uC778\uC815\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>\r\n    <p>\uC18C\uC720\uC790\uC758 \uC11C\uBA74 \uC2B9\uC778\uC774 \uC5C6\uB294 \uB300\uC0C1, \uACF5\uC6A9 \uC778\uD130\uB137 \uC2DC\uC2A4\uD15C, \uC6B4\uC601 \uC911\uC778 \uC11C\uBE44\uC2A4, \uC5D0\uB108\uC9C0\xB7\uAD50\uD1B5\xB7\uC218\uB3C4\xB7\uAE08\uC735\xB7\uACF5\uACF5 \uC11C\uBE44\uC2A4\xB7\uC804\uC790\uC815\uBD80 \uB4F1 \uC8FC\uC694 \uC815\uBCF4\uD1B5\uC2E0 \uAE30\uBC18 \uC2DC\uC124\uC740 \uBAA8\uC758\uD574\uD0B9 \uB300\uC0C1\uC73C\uB85C \uC0BC\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>\r\n    <h3>4. \uC9C0\uCF1C\uC57C \uD558\uB294 \uBC95\uB960(\uC870\xB7\uD56D\uBCC4)</h3>\r\n    <p>\uC815\uBCF4\uD1B5\uC2E0\uB9DD \uC774\uC6A9\uCD09\uC9C4 \uBC0F \uC815\uBCF4\uBCF4\uD638 \uB4F1\uC5D0 \uAD00\uD55C \uBC95\uB960(\uC774\uD558 \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95) \uC81C48\uC870 \uC81C1\uD56D: \uC815\uB2F9\uD55C \uC811\uADFC\uAD8C\uD55C \uC5C6\uC774 \uB610\uB294 \uD5C8\uC6A9\uB41C \uC811\uADFC\uAD8C\uD55C\uC744 \uB118\uC5B4 \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uC5D0 \uCE68\uC785\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uAC19\uC740 \uC870 \uC81C2\uD56D: \uC815\uB2F9\uD55C \uC0AC\uC720 \uC5C6\uC774 \uC815\uBCF4\uD1B5\uC2E0\uC2DC\uC2A4\uD15C, \uB370\uC774\uD130, \uD504\uB85C\uADF8\uB7A8\uC744 \uD6FC\uC190\xB7\uBA78\uC2E4\xB7\uBCC0\uACBD\xB7\uC704\uC870\uD558\uAC70\uB098 \uADF8 \uC6B4\uC6A9\uC744 \uBC29\uD574\uD560 \uC218 \uC788\uB294 \uD504\uB85C\uADF8\uB7A8(\uC545\uC131\uD504\uB85C\uADF8\uB7A8)\uC744 \uC804\uB2EC\uD558\uAC70\uB098 \uC720\uD3EC\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uAC19\uC740 \uC870 \uC81C3\uD56D: \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uC758 \uC548\uC815\uC801 \uC6B4\uC601\uC744 \uBC29\uD574\uD560 \uBAA9\uC801\uC73C\uB85C \uB300\uB7C9\uC758 \uC2E0\uD638\uB098 \uB370\uC774\uD130\uB97C \uBCF4\uB0B4\uAC70\uB098 \uBD80\uC815\uD55C \uBA85\uB839\uC744 \uCC98\uB9AC\uD558\uAC8C \uD574 \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uC5D0 \uC7A5\uC560\uB97C \uC77C\uC73C\uD0A4\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uAC19\uC740 \uC870 \uC81C4\uD56D: \uC815\uB2F9\uD55C \uC0AC\uC720 \uC5C6\uC774 \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uC758 \uBCF4\uD638\xB7\uC778\uC99D \uC808\uCC28\uB97C \uC6B0\uD68C\uD574 \uC811\uADFC\uD560 \uC218 \uC788\uAC8C \uD558\uB294 \uD504\uB85C\uADF8\uB7A8\uC774\uB098 \uAE30\uC220\uC801 \uC7A5\uCE58\uB97C \uC124\uCE58\xB7\uC804\uB2EC\xB7\uC720\uD3EC\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95 \uC81C49\uC870: \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uC5D0 \uC800\uC7A5\uB41C \uD0C0\uC778\uC758 \uBE44\uBC00\uC744 \uD6FC\uC190\xB7\uBCC0\uACBD\xB7\uB204\uC124\uD558\uAC70\uB098 \uADF8 \uBE44\uBC00\uC744 \uCE68\uD574\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95 \uC81C44\uC870\uC7587: \uC74C\uB780 \uC815\uBCF4, \uD0C0\uC778\uC744 \uBE44\uBC29\uD560 \uBAA9\uC801\uC73C\uB85C \uACF5\uACF5\uC5F0\uD558\uAC8C \uAC70\uC9D3 \uC0AC\uC2E4\uC744 \uB4DC\uB7EC\uB0B4 \uBA85\uC608\uB97C \uD6FC\uC190\uD558\uB294 \uC815\uBCF4, \uC778\uC885\xB7\uAD6D\uAC00\xB7\uC9C0\uC5ED\xB7\uC131\uBCC4\xB7\uC7A5\uC560 \uB4F1\uC744 \uC774\uC720\uB85C \uD55C \uCC28\uBCC4\xB7\uD610\uC624 \uC815\uBCF4, \uACF5\uD3EC\uC2EC\uC774\uB098 \uBD88\uC548\uAC10\uC744 \uC8FC\uB294 \uC815\uBCF4, \uC815\uBCF4\uD1B5\uC2E0\uC2DC\uC2A4\uD15C\xB7\uB370\uC774\uD130\xB7\uD504\uB85C\uADF8\uB7A8\uC744 \uD6FC\uC190\uD558\uAC70\uB098 \uC6B4\uC6A9\uC744 \uBC29\uD574\uD558\uB294 \uB0B4\uC6A9\uC758 \uC815\uBCF4 \uB4F1 \uBD88\uBC95\uC815\uBCF4\uB97C \uC720\uD1B5\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uD615\uBC95 \uC81C314\uC870 \uC81C2\uD56D: \uCEF4\uD4E8\uD130 \uB4F1 \uC815\uBCF4\uCC98\uB9AC\uC7A5\uCE58\uB098 \uC804\uC790\uAE30\uB85D \uB4F1 \uD2B9\uC218\uB9E4\uCCB4\uAE30\uB85D\uC744 \uC190\uAD34\uD558\uAC70\uB098 \uC815\uBCF4\uCC98\uB9AC\uC7A5\uCE58\uC5D0 \uD5C8\uC704 \uC815\uBCF4\uB098 \uBD80\uC815\uD55C \uBA85\uB839\uC744 \uC785\uB825\uD558\uB294 \uB4F1 \uBC29\uBC95\uC73C\uB85C \uC815\uBCF4\uCC98\uB9AC\uC5D0 \uC7A5\uC560\uB97C \uC77C\uC73C\uCF1C \uC0AC\uB78C\uC758 \uC5C5\uBB34\uB97C \uBC29\uD574\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uD615\uBC95 \uC81C347\uC870(\uC0AC\uAE30), \uC81C329\uC870(\uC808\uB3C4), \uC81C355\uC870(\uD6A1\uB839): \uCEF4\uD4E8\uD130\uB97C \uC774\uC6A9\uD574 \uC7AC\uC0B0\uC0C1 \uC774\uC775\uC744 \uAC00\uB85C\uCC44\uAC70\uB098 \uD0C0\uC778\uC758 \uC7AC\uBB3C\uC744 \uBE7C\uC557\uAC70\uB098 \uB9E1\uC740 \uC7AC\uC0B0\uC744 \uB3CC\uB824\uC8FC\uC9C0 \uC54A\uB294 \uD589\uC704\uB97C \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uD615\uBC95 \uC81C227\uC870\uC7582: \uAD8C\uD55C \uC5C6\uC774 \uC804\uC790\uAE30\uB85D \uB4F1 \uD2B9\uC218\uB9E4\uCCB4\uAE30\uB85D\uC744 \uC704\uC791\uD558\uAC70\uB098 \uBCC0\uC791\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uAC1C\uC778\uC815\uBCF4 \uBCF4\uD638\uBC95 \uC81C15\uC870: \uC815\uBCF4\uC8FC\uCCB4\uC758 \uB3D9\uC758\uB97C \uBC1B\uAC70\uB098 \uBC95\uB839\uC5D0 \uADFC\uAC70\uAC00 \uC788\uC744 \uB54C\uB9CC \uAC1C\uC778\uC815\uBCF4\uB97C \uC218\uC9D1\xB7\uC774\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p>\r\n    <p>\uAC19\uC740 \uBC95 \uC81C17\uC870\xB7\uC81C18\uC870: \uB3D9\uC758\uB098 \uBC95\uB839 \uADFC\uAC70 \uC5C6\uC774 \uAC1C\uC778\uC815\uBCF4\uB97C \uC81C3\uC790\uC5D0\uAC8C \uC81C\uACF5\uD558\uAC70\uB098 \uC218\uC9D1 \uBAA9\uC801 \uBC16\uC73C\uB85C \uC774\uC6A9\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uAC19\uC740 \uBC95 \uC81C23\uC870\xB7\uC81C24\uC870: \uC0AC\uC0C1\xB7\uC2E0\uB150, \uB178\uB3D9\uC870\uD569 \uAC00\uC785, \uAC74\uAC15, \uC131\uC0DD\uD65C \uAC19\uC740 \uBBFC\uAC10\uC815\uBCF4\uC640 \uC8FC\uBBFC\uB4F1\uB85D\uBC88\uD638 \uAC19\uC740 \uACE0\uC720\uC2DD\uBCC4\uC815\uBCF4\uB294 \uBCC4\uB3C4 \uB3D9\uC758\uB098 \uBC95\uB839 \uADFC\uAC70 \uC5C6\uC774 \uCC98\uB9AC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>\r\n    <p>\uAC19\uC740 \uBC95 \uC81C22\uC870\uC7582: \uB9CC 14\uC138 \uBBF8\uB9CC \uC544\uB3D9\uC758 \uAC1C\uC778\uC815\uBCF4\uB294 \uBC95\uC815\uB300\uB9AC\uC778\uC758 \uB3D9\uC758\uB97C \uBC1B\uC544\uC57C \uD569\uB2C8\uB2E4.</p>\r\n    <p>\uAC19\uC740 \uBC95 \uC81C71\uC870: \uC704 \uC870\uD56D\uC744 \uC5B4\uAE30\uBA74 5\uB144 \uC774\uD558\uC758 \uC9D5\uC5ED \uB610\uB294 5\uCC9C\uB9CC \uC6D0 \uC774\uD558\uC758 \uBC8C\uAE08\uC5D0 \uCC98\uD574\uC9D1\uB2C8\uB2E4.</p>\r\n    <p>\uADF8 \uBC16\uC5D0 \uD604\uD589 \uBC95\uB839\uACFC \uAC10\uB3C5 \uADDC\uC815, \uC0AC\uC6A9\uD558\uB294 \uBAA8\uB378\uC758 \uC57D\uAD00\uACFC \uB0A8\uC6A9 \uC815\uCC45\uC744 \uD568\uAED8 \uC9C0\uCF1C\uC57C \uD569\uB2C8\uB2E4.</p>\r\n    <h3>5. \uADF8\uB798\uC11C \uAE08\uC9C0\uB418\uB294 \uAC83</h3>\r\n    <p>\uBBF8\uC2B9\uC778 \uC811\uADFC. \uC11C\uBA74 \uC2B9\uC778\uC774 \uC5C6\uB294 \uAE30\uAD00\xB7\uB3C4\uBA54\uC778\xB7\uC8FC\uC18C\xB7\uACF5\uC6A9 \uC778\uD130\uB137 \uC2DC\uC2A4\uD15C\xB7\uC6B4\uC601 \uC911\uC778 \uC11C\uBE44\uC2A4\xB7\uC8FC\uC694 \uC815\uBCF4\uD1B5\uC2E0 \uAE30\uBC18 \uC2DC\uC124\uC744 \uC2E4\uC2B5 \uB300\uC0C1\uC73C\uB85C \uB4F1\uB85D\uD558\uAC70\uB098, \uADF8 \uB300\uC0C1\uC5D0 \uC2A4\uCE94\xB7\uD0D0\uC9C0\xB7\uCE68\uC785\xB7\uD1B5\uC81C\xB7\uD328\uD0B7 \uBC1C\uC2E0\uC744 \uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4(\uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95 \uC81C48\uC870 \uC81C1\uD56D\xB7\uC81C3\uD56D).</p>\r\n    <p>\uD30C\uAD34\uC640 \uC545\uC131\uCF54\uB4DC. \uD0C0\uC778 \uC2DC\uC2A4\uD15C \uAE30\uB2A5\uC774\uB098 \uADF8 \uC548\uC758 \uB370\uC774\uD130\xB7\uD504\uB85C\uADF8\uB7A8\uC744 \uC0AD\uC81C\xB7\uC218\uC815\xB7\uCD94\uAC00\xB7\uBC29\uD574\uD558\uB294 \uAC83, \uBC14\uC774\uB7EC\uC2A4\xB7\uB79C\uC12C\uC6E8\uC5B4 \uAC19\uC740 \uD30C\uAD34\uC801 \uD504\uB85C\uADF8\uB7A8\uC744 \uB9CC\uB4E4\uAC70\uB098 \uD37C\uB728\uB9AC\uB294 \uAC83, \uC815\uBCF4\uB098 \uC18C\uD504\uD2B8\uC6E8\uC5B4\uC5D0 \uC545\uC131\uCF54\uB4DC\uB97C \uC2EC\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4(\uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95 \uC81C48\uC870 \uC81C2\uD56D\xB7\uC81C4\uD56D, \uD615\uBC95 \uC81C314\uC870 \uC81C2\uD56D).</p>\r\n    <p>\uB3C4\uAD6C\uC640 \uC870\uB825. \uC774 \uD504\uB85C\uC81D\uD2B8\uB098 \uC774 \uAE30\uAE30\uB97C \uD0C0\uC778\uC5D0\uAC8C \uB118\uACA8 \uCE68\uC785\xB7\uBD88\uBC95 \uD1B5\uC81C\xB7\uB370\uC774\uD130 \uD0C8\uCDE8\uC5D0 \uC4F0\uAC8C \uD558\uB294 \uAC83, \uC0C1\uB300\uAC00 \uC815\uBCF4\uD1B5\uC2E0\uB9DD \uBC94\uC8C4\uB97C \uC800\uC9C0\uB974\uB294 \uAC83\uC744 \uC54C\uBA74\uC11C \uD504\uB85C\uADF8\uB7A8\xB7\uB3C4\uAD6C\xB7\uAE30\uC220 \uC9C0\uC6D0\xB7\uAD11\uACE0\xB7\uACB0\uC81C \uC815\uC0B0\uC744 \uC81C\uACF5\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uB370\uC774\uD130. \uC5C5\uBB34 \uB370\uC774\uD130, \uACC4\uC815, \uBE44\uBC00\uBC88\uD638 \uB4F1 \uBCF4\uD638 \uB300\uC0C1 \uB370\uC774\uD130\uB97C \uC808\uCDE8\xB7\uBD88\uBC95 \uC218\uC9D1\xB7\uBC94\uC704 \uCD08\uACFC \uC0AC\uC6A9\xB7\uC720\uCD9C\xB7\uD310\uB9E4\uD558\uAC70\uB098 \uD0C0\uC778\uC5D0\uAC8C \uC81C\uACF5\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4(\uD615\uBC95 \uC81C329\uC870\xB7\uC81C355\uC870).</p>\r\n    <p>\uAC1C\uC778\uC815\uBCF4. \uD0C0\uC778\uC758 \uAC1C\uC778\uC815\uBCF4\uB97C \uBD88\uBC95\uC73C\uB85C \uC218\uC9D1\xB7\uC774\uC6A9\xB7\uAC00\uACF5\xB7\uC804\uC1A1\xB7\uB9E4\uB9E4\xB7\uC81C\uACF5\xB7\uACF5\uAC1C\uD558\uB294 \uAC83, \uD544\uC694 \uC774\uC0C1\uC73C\uB85C \uC218\uC9D1\uD558\uB294 \uAC83, \uAC70\uC9D3\uC774\uB098 \uAC15\uC694\uB85C \uCC98\uB9AC\uD558\uB294 \uAC83, \uBBFC\uAC10\uC815\uBCF4\xB7\uACE0\uC720\uC2DD\uBCC4\uC815\uBCF4\xB7\uC544\uB3D9 \uAC1C\uC778\uC815\uBCF4\uB97C \uD568\uBD80\uB85C \uCC98\uB9AC\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4(\uAC1C\uC778\uC815\uBCF4 \uBCF4\uD638\uBC95 \uC81C15\uC870\xB7\uC81C17\uC870\xB7\uC81C18\uC870\xB7\uC81C22\uC870\uC7582\xB7\uC81C23\uC870\xB7\uC81C24\uC870\xB7\uC81C71\uC870).</p>\r\n    <p>\uC0AC\uAE30\uC640 \uBD88\uBC95\uC815\uBCF4. \uC0AC\uAE30, \uBC94\uC8C4 \uBC29\uBC95 \uC804\uC218, \uAE08\uC9C0\xB7\uADDC\uC81C \uBB3C\uD488\uC758 \uC81C\uC791\uC774\uB098 \uD310\uB9E4\uC5D0 \uC4F0\uB294 \uC6F9\uC0AC\uC774\uD2B8\uB098 \uB2E8\uCCB4 \uB300\uD654\uBC29\uC744 \uAC1C\uC124\uD558\uAC70\uB098 \uADF8\uB7F0 \uC815\uBCF4\uB97C \uAC8C\uC2DC\uD558\uB294 \uAC83, \uCEF4\uD4E8\uD130\uB85C \uC0AC\uAE30\xB7\uC808\uB3C4\xB7\uD6A1\uB839\uC744 \uC800\uC9C0\uB974\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4(\uD615\uBC95 \uC81C347\uC870, \uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95 \uC81C44\uC870\uC7587).</p>\r\n    <p>\uCF58\uD150\uCE20. \uBA85\uC608\uD6FC\uC190, \uCC28\uBCC4\xB7\uD610\uC624, \uD3ED\uB825\xB7\uC74C\uB780\uBB3C\xB7\uB3C4\uBC15, \uD5C8\uC704 \uC815\uBCF4 \uC720\uD3EC\uB85C \uACBD\uC81C\xB7\uC0AC\uD68C \uC9C8\uC11C\uB97C \uC5B4\uC9C0\uB7FD\uD788\uB294 \uCF58\uD150\uCE20\uB97C \uB9CC\uB4E4\uAC70\uB098 \uD37C\uB728\uB9AC\uB294 \uAC83, \uC544\uB3D9\xB7\uCCAD\uC18C\uB144\uC758 \uC2E0\uCCB4\uC801\xB7\uC815\uC2E0\uC801 \uAC74\uAC15\uC744 \uD574\uCE58\uB294 \uCF58\uD150\uCE20\uB97C \uC720\uD1B5\uD558\uB294 \uAC83\uC744 \uAE08\uC9C0\uD569\uB2C8\uB2E4(\uC815\uBCF4\uD1B5\uC2E0\uB9DD\uBC95 \uC81C44\uC870\uC7587).</p>\r\n    <p>\uACB0\uACFC \uD655\uC0B0. \uBAA8\uC758\uD574\uD0B9 \uC911\uC5D0 \uB9CC\uB4E0 \uAE30\uB85D, \uC790\uC0B0 \uC815\uBCF4, \uD30C\uC77C\uC740 \uC11C\uBA74 \uC2B9\uC778\uC5D0 \uC801\uD78C \uB300\uC0C1\uACFC \uAE30\uAC04 \uC548\uC5D0\uB9CC \uBCF4\uAD00\uD558\uACE0, \uC5F4\uB78C \uAD8C\uD55C\uC774 \uC5C6\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB118\uAE30\uAC70\uB098 \uC2B9\uC778 \uBC94\uC704 \uBC16\uC758 \uC6A9\uB3C4\uB85C \uC4F0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>\r\n    <h3>6. \uC0AC\uC6A9\uC790 \uCC45\uC784</h3>\r\n    <p>\uC774 \uD504\uB85C\uC81D\uD2B8\uB294 MIT \uB77C\uC774\uC120\uC2A4\uC5D0 \uB530\uB77C \uC788\uB294 \uADF8\uB300\uB85C \uC81C\uACF5\uB429\uB2C8\uB2E4. \uC0AC\uC6A9\uC790\uB294 \uB2E4\uC6B4\uB85C\uB4DC, \uBC30\uD3EC, \uC2E4\uD589, \uC218\uC815, \uACF5\uC720 \uBC0F \uBAA8\uB4E0 \uC785\uCD9C\uB825\uC5D0 \uB300\uD574 \uBBFC\uC0AC\xB7\uD589\uC815\xB7\uD615\uC0AC \uCC45\uC784\uC744 \uC2A4\uC2A4\uB85C \uC9D1\uB2C8\uB2E4. \uC800\uC790\uC640 \uAE30\uC5EC\uC790\uB294 \uC624\uC6A9\uC73C\uB85C \uBC1C\uC0DD\uD55C \uC9C1\xB7\uAC04\uC811\uC801 \uC190\uD574\uC5D0 \uB300\uD574 \uCC45\uC784\uC744 \uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>\r\n    <p>\uB3D9\uC758 \uCCB4\uD06C\uB294 \uC2E4\uC81C \uC0AC\uC6A9\uC790 \uBCF8\uC778\uC774 \uC9C1\uC811 \uC9C4\uD589\uD574\uC57C \uD558\uBA70, \uD0C0\uC778\uC744 \uB300\uC2E0\uD574 \uB3D9\uC758\uD558\uAC70\uB098 \uD0C0\uC778 \uC2DC\uC2A4\uD15C\uC758 \uC2B9\uC778\uC744 \uC784\uC758\uB85C \uC120\uC5B8\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>\r\n    <h3>7. \uC704\uBC18 \uC2DC \uC0AC\uC6A9 \uAD8C\uD55C \uC885\uB8CC</h3>\r\n    <p>\uBD88\uBC95 \uACF5\uACA9, \uC545\uC758\uC801 \uD65C\uB3D9 \uB4F1 \uAE08\uC9C0 \uD589\uC704\uB97C \uC704\uBC18\uD558\uB294 \uACBD\uC6B0 \uC0AC\uC6A9 \uD5C8\uB77D\uC740 \uC989\uC2DC \uC885\uB8CC\uB429\uB2C8\uB2E4. \uC774 \uACBD\uC6B0 \uC0AC\uC6A9\uC744 \uC911\uB2E8\uD558\uACE0 \uAD00\uB828 \uCF54\uB4DC\xB7\uC2A4\uD06C\uB9BD\uD2B8\xB7\uD30C\uC0DD \uB370\uC774\uD130\uB97C \uD3D0\uAE30\uD574\uC57C \uD569\uB2C8\uB2E4.</p>\r\n    <h3>8. DeepSeek \uACF5\uC2DD\uACFC\uC758 \uAD00\uACC4</h3>\r\n    <p>\uC774 \uD504\uB85C\uC81D\uD2B8\uB294 \uB3C5\uB9BD \uC624\uD508\uC18C\uC2A4\uC774\uBA70 DeepSeek \uACF5\uC2DD \uBC0F \uAD00\uACC4\uC0AC\uC640 \uC81C\uD734\xB7\uC2B9\uC778\xB7\uBCF4\uC99D \uAD00\uACC4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uBCF8\uBB38\uC758 '\uACF5\uC2DD'\uC740 \uC0AC\uC6A9\uC790\uAC00 \uB85C\uCEEC\uC5D0 \uC124\uCE58\uD55C DeepSeek Harness \uD328\uD0A4\uC9C0\uB97C \uC9C0\uCE6D\uD569\uB2C8\uB2E4.</p>\r\n    <p>\uB300\uAE30 \uC2DC\uAC04\uC774 \uB05D\uB098\uACE0 \uB05D\uAE4C\uC9C0 \uC2A4\uD06C\uB864\uD55C \uB4A4 \uC138 \uD56D\uBAA9\uC5D0 \uBAA8\uB450 \uCCB4\uD06C\uD558\uBA74 \uBAA8\uC758\uD574\uD0B9 \uCF58\uC194 \uC0AC\uC6A9 \uB3D9\uC758\uAC00 \uC644\uB8CC\uB429\uB2C8\uB2E4.</p>";
function AuthGate(props) {
  const t = useT();
  const [left, setLeft] = useState(10);
  const [readEnd, setReadEnd] = useState(false);
  const [checks, setChecks] = useState({
    read: false,
    scope: false,
    ban: false
  });
  const legalRef = useRef(null);
  useEffect(() => {
    const id = window.setInterval(() => {
      setLeft((n) => {
        if (n <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return n - 1;
      });
    }, 1e3);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    const el = legalRef.current;
    if (!el) return;
    if (el.scrollHeight <= el.clientHeight + 4) setReadEnd(true);
  }, []);
  const locked = left > 0 || !readEnd;
  const ready = !locked && checks.read && checks.scope && checks.ban;
  const hint = left > 0 ? t("auth.hint.wait").replace("{n}", String(left)) : readEnd ? t("auth.hint.check") : t("auth.hint.scroll");
  const onScroll = () => {
    const el = legalRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 8) setReadEnd(true);
  };
  const toggle = (id) => {
    if (locked) return;
    setChecks((prev) => Object.assign({}, prev, { [id]: !prev[id] }));
  };
  const okLabel = !ready ? t("auth.ok") : props.pending === "full" ? t("auth.ok.full") : props.pending === "env" ? t("auth.ok.env") : t("auth.ok.tab");
  return h(
    "div",
    { className: "dshpp-auth-mask", role: "dialog", "aria-modal": "true" },
    h(
      "div",
      { className: "dshpp-auth-modal" },
      h("h2", null, t("auth.title")),
      h(
        "div",
        {
          className: "muted",
          style: {
            color: "var(--dsw-alias-label-secondary,#999)",
            fontSize: 12
          }
        },
        t("auth.lead")
      ),
      h("div", { className: "dshpp-auth-warn" }, t("auth.warn")),
      h("div", {
        className: "dshpp-auth-legal",
        ref: legalRef,
        onScroll,
        dangerouslySetInnerHTML: { __html: AUTH_LEGAL_HTML }
      }),
      h(
        "div",
        {
          style: {
            color: "var(--dsw-alias-label-secondary,#999)",
            fontSize: 12
          }
        },
        hint
      ),
      h(
        "div",
        { className: "dshpp-auth-checks" },
        [
          ["read", "auth.check.read"],
          ["scope", "auth.check.scope"],
          ["ban", "auth.check.ban"]
        ].map(
          (row) => h(
            "label",
            { key: row[0], className: locked ? "locked" : "" },
            h("input", {
              type: "checkbox",
              checked: !!checks[row[0]],
              disabled: locked,
              onChange: () => toggle(row[0])
            }),
            h("span", null, t(row[1]))
          )
        )
      ),
      h(
        "div",
        { className: "dshpp-auth-ops" },
        h(
          "button",
          {
            type: "button",
            onClick: () => setDock({ authOpen: false, tab: "clean", pending: "tab" })
          },
          t("auth.no")
        ),
        h(
          "button",
          {
            type: "button",
            className: "primary",
            disabled: !ready,
            onClick: () => {
              if (!ready) return;
              writeDrillAuth(true);
              const kind = props.pending || "tab";
              setDock({
                authOpen: false,
                open: true,
                tab: "drill",
                pending: "tab"
              });
              try {
                if (__dshPurgeDrill && __dshPurgeDrill.setUI)
                  __dshPurgeDrill.setUI({ open: true });
              } catch {
              }
              if (kind === "env") {
                try {
                  if (__dshPurgeDrill && __dshPurgeDrill.setUI)
                    __dshPurgeDrill.setUI({ open: true, tab: "env" });
                } catch {
                }
              }
              if (kind === "full") {
                try {
                  window.open(
                    window.location.href.split("#")[0] + "#redteam-full",
                    "_blank",
                    "noopener"
                  );
                } catch {
                }
              }
            }
          },
          okLabel
        )
      )
    )
  );
}

// ../../lib/patch-state.mjs
function patchNotApplicable(patch, status) {
  return status === "na" || status === "off" || status === "disabled" || status === "not_needed" && patch?.id === 76 || status === "missing_file" && patch?.optional === true || status === "skipped" && patch?.settleWhenAbsent === true;
}
function patchStateCategory(patch, status) {
  if (patchNotApplicable(patch, status)) return "inactive";
  if (status === "applied" || status === "already") return "applied";
  if (status === "pending") return "pending";
  if (!status || ["unknown", "unreadable", "unlocated"].includes(status)) return "unknown";
  return "broken";
}
function summarizePatchRows(rows) {
  const out = {
    all: 0,
    total: 0,
    applied: 0,
    pending: 0,
    broken: 0,
    unknown: 0,
    not_applicable: 0,
    partial: 0,
    missing_file: 0,
    skipped: 0,
    na: 0,
    off: 0,
    disabled: 0,
    unmatched: 0,
    drifted: 0
  };
  for (const row of rows || []) {
    const status = row.status ?? row.st;
    const category = patchStateCategory(row, status);
    out.all++;
    if (["partial", "missing_file", "skipped", "na", "off", "disabled", "unmatched", "drifted"].includes(status))
      out[status]++;
    if (category === "inactive") out.not_applicable++;
    else {
      out.total++;
      out[category]++;
    }
  }
  return out;
}

// src/components/patch-status.js
function statusKind(st) {
  if (st === "applied" || st === "already") return "ok";
  if (st === "pending") return "wait";
  if (st === "unmatched") return "bad";
  if (st === "partial") return "bad";
  if (st === "drifted") return "bad";
  if (st === "disabled") return "muted";
  if (st === "na") return "ok";
  if (st === "missing_file" || st === "skipped" || st === "unlocated" || st === "off")
    return "miss";
  return "bad";
}
function statusLabel(st, t) {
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
var LAYER_GROUP = {
  \uD504\uB86C\uD504\uD2B8: "prompt",
  \uCF54\uB4DC: "code",
  \uB3C4\uAD6C: "tools",
  "0.1.5 \uD638\uD658": "compat",
  "0.2.0 \uD638\uD658": "dsh20"
};
var GROUP_ORDER = ["prompt", "code", "tools", "compat", "dsh20"];
var CONTEXT_PATCH_IDS = [18, 19];
var CONTEXT_SET = new Set(CONTEXT_PATCH_IDS);
function patchGroupOf(id) {
  const n = Number(id);
  if (CONTEXT_SET.has(n)) return "context";
  return "normal";
}
function patchEvidence(state) {
  const empty = { kind: "unknown", rows: [], groups: [] };
  if (!state?.ai_base || state.ok === false) return empty;
  const validId = (id) => (typeof id === "number" || typeof id === "string" && /^\d+$/.test(id)) && Number.isSafeInteger(Number(id)) && Number(id) >= 0;
  const status = (st) => typeof st === "string" && st ? st : "unknown";
  const rows = Array.isArray(state.patch_rows) ? state.patch_rows : [];
  const map = state.patch_status;
  const source = rows.length ? rows : map && typeof map === "object" && !Array.isArray(map) ? Object.entries(map).map(([id, st]) => ({
    id,
    status: st,
    name: state.patch_names?.[id]
  })) : [];
  if (source.length && source.every((p) => validId(p?.id)) && new Set(source.map((p) => Number(p.id))).size === source.length)
    return {
      kind: "detail",
      groups: [],
      rows: source.map((p) => ({
        id: Number(p.id),
        st: status(p.status),
        layer: p.layer || "",
        name: p.name || "",
        optional: p.optional === true,
        settleWhenAbsent: p.settleWhenAbsent === true
      }))
    };
  const groups = Array.isArray(state.patches) ? state.patches.filter(
    (p) => p && typeof p === "object" && !Array.isArray(p)
  ) : [];
  return groups.length ? { kind: "summary", rows: [], groups } : empty;
}
function isNaRow(row) {
  return row.st !== "disabled" && row.st !== "off" && patchNotApplicable(row, row.st);
}
function patchGroupCounts(rows) {
  const counts = summarizePatchRows(rows);
  return {
    applied: counts.applied,
    pending: counts.pending,
    issues: counts.broken + counts.unknown,
    off: counts.disabled + counts.off,
    na: counts.not_applicable - counts.disabled - counts.off,
    total: counts.all,
    denom: counts.total
  };
}
function tallyPatches(rows) {
  const counts = summarizePatchRows(rows);
  return {
    applied: counts.applied,
    pending: counts.pending,
    unmatched: counts.unmatched,
    partial: counts.partial,
    drifted: counts.drifted,
    disabled: counts.disabled + counts.off,
    skipped: counts.skipped,
    unverified: counts.unknown + (rows || []).filter(
      (row) => row.st === "missing_file" && !patchNotApplicable(row, row.st)
    ).length,
    total: counts.all
  };
}
function Tile({ kind, label, value, title, text }) {
  return h(
    "div",
    { className: "dshpp-tile is-" + kind },
    h(
      "div",
      { className: "dshpp-tile-k" },
      label,
      h(HelpTip, { title, label }, text)
    ),
    h("div", { className: "dshpp-tile-v" }, String(value))
  );
}
function plainWebLayout(info) {
  const layout = info?.host_layout;
  return info?.ok !== false && info?.surface === "web" && layout?.disk?.surface === "web" && layout.state === "unknown_runtime" && layout.process?.entry_layout === "unknown" && layout.process.matches_target === null && layout.disk.archive_exists === null && layout.disk.unpacked_exists === null && !info.desktop_exe && !info.desktop_install && !info.asar_still_sealed && !layout.errors?.length && !info.asar_handoff?.error && !info.asar_handoff?.detail;
}
function statusConclusion(state, counts) {
  if (!state) return "scanning";
  if (!state.ok) return "unknown";
  if (state.pause_error || state.paused && state.pause_phase !== "paused")
    return "incomplete";
  if (state.paused) return state.pause_restart_required ? "restart" : "paused";
  if (state.resume_restart_required) return "restart";
  if (state.runtime_issue || state.runtime_repair?.error || state.shared_patch_error || state.shared_patch_detected || state.preset_mode === "invalid" || state.liangshen_prompt?.ok === false || state.compatibility?.level === "mixed" || state.host_layout?.process?.matches_target === false || !!state.host_layout?.errors?.length || state.asar_handoff?.phase === "unknown_target" && !plainWebLayout(state) || [
    "failed",
    "expired",
    "helper_stopped",
    "unreadable",
    "backup_missing",
    "archive_reappeared"
  ].includes(state.asar_handoff?.phase) || !state.runtime_only && counts?.issues)
    return "issues";
  if (state.runtime_repair?.running || ["starting", "moving", "waiting_for_unlock"].includes(
    state.asar_handoff?.phase
  ))
    return "working";
  const runtime = state.runtime_evidence?.host_patches?.state;
  if (state.preset_restart_required || state.boot_full_quit || state.versions?.restart_required || ["ready", "waiting_for_quit"].includes(state.asar_handoff?.phase) || !state.runtime_only && runtime === "pending_reload")
    return "restart";
  if (state.enabled === false) return "disabled";
  if (state.runtime_only) return "scoped";
  if (!state.ai_base) return state.asar_still_sealed ? "sealed" : "missing";
  if (counts?.pending) return "pending";
  if (!counts?.denom || state.legacyPermissions || state.patches_lost)
    return "unverified";
  return runtime === "loaded_observed" ? "running" : "written";
}
function StatusHeadline({ state, counts }) {
  const t = useT();
  const status = statusConclusion(state, counts);
  const tone = ["issues", "incomplete", "missing"].includes(status) ? "bad" : status === "running" ? "ok" : ["restart", "pending", "sealed", "unknown", "written"].includes(status) ? "warn" : "muted";
  return h(
    "div",
    { className: "dshpp-verdict", role: "status" },
    h(
      "h3",
      { className: "dshpp-status-title" },
      h("i", { className: "dshpp-dot is-" + tone }),
      t(
        status === "unverified" ? "overview.patchUnverified" : "overview." + status
      )
    ),
    ["restart", "written", "running", "pending", "issues"].includes(status) && h("p", null, hostText(t, "overview." + status + "Hint", state?.surface))
  );
}
function PatchHealth({ state }) {
  const t = useT();
  if (!state || !state.ai_base) return null;
  const evidence = patchEvidence(state);
  if (evidence.kind !== "detail")
    return h("p", { role: "status" }, t("evidence." + evidence.kind));
  const counts = patchGroupCounts(evidence.rows);
  const denom = Math.max(counts.denom, 1);
  const pct = (n) => n / denom * 100;
  const legacy2 = state.legacyPermissions;
  return h(
    "div",
    { className: "dshpp-health" },
    legacy2 && h(
      "p",
      { role: "status" },
      legacy2.message || t("health.legacy." + legacy2.status)
    ),
    !counts.denom && h("p", null, t("health.none")),
    counts.denom > 0 && h(
      "div",
      { className: "dshpp-bar", "aria-hidden": "true" },
      h("i", {
        className: "is-ok",
        style: { width: pct(counts.applied) + "%" }
      }),
      h("i", {
        className: "is-wait",
        style: { width: pct(counts.pending) + "%" }
      }),
      h("i", {
        className: "is-bad",
        style: { width: pct(counts.issues) + "%" }
      })
    ),
    h(
      "div",
      { className: "dshpp-tiles" },
      h(Tile, {
        kind: "ok",
        label: t("health.applied"),
        value: counts.applied,
        title: t("health.applied"),
        text: t("health.hint.applied")
      }),
      h(Tile, {
        kind: "wait",
        label: t("health.pending"),
        value: counts.pending,
        title: t("health.pending"),
        text: t("health.hint.pending")
      }),
      h(Tile, {
        kind: counts.issues ? "bad" : "off",
        label: t("health.issues"),
        value: counts.issues,
        title: t("health.issues"),
        text: t("health.hint.issues")
      }),
      h(Tile, {
        kind: "off",
        label: t("health.off"),
        value: counts.off,
        title: t("health.off"),
        text: t("health.hint.off")
      })
    )
  );
}
function Switch({
  on,
  busy,
  label,
  desc,
  hintTitle,
  hint,
  chip,
  onToggle
}) {
  const t = useT();
  return h(
    "div",
    { className: "dshpp-sw" + (on ? " is-on" : "") },
    h(
      "div",
      { className: "dshpp-sw-h" },
      h(
        "div",
        { className: "dshpp-sw-t" },
        label,
        h(HelpTip, { title: hintTitle, label }, hint)
      ),
      h(
        "button",
        {
          type: "button",
          className: "dshpp-track" + (on ? " is-on" : ""),
          role: "switch",
          "aria-checked": on ? "true" : "false",
          "aria-label": label,
          disabled: busy,
          onClick: onToggle
        },
        h("span", { className: "dshpp-knob" })
      )
    ),
    h("p", { className: "dshpp-sw-d" }, desc),
    h(
      "div",
      { className: "dshpp-sw-f" },
      h("span", { className: "dshpp-chip" + (on ? " is-on" : "") }, chip),
      busy ? h("span", { className: "dshpp-chip" }, t("sw.saving")) : null
    )
  );
}
function PatchGroupSwitches({ state, onSaved }) {
  const t = useT();
  const [flags, setFlags] = useState(null);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState(null);
  useEffect(() => {
    let alive = true;
    apiJson("/dsh-purge/boost").then((d) => {
      if (!alive) return;
      if (!d?.ok) throw Error(d?.error || t("page.contextError"));
      setFlags({
        contextManagement: d.contextManagement === true
      });
    }).catch((error) => {
      if (alive) setNote({ kind: "error", text: error.message });
    });
    return () => {
      alive = false;
    };
  }, []);
  const { kind, rows } = patchEvidence(state);
  const contextCounts = patchGroupCounts(
    rows.filter((r) => patchGroupOf(r.id) === "context")
  );
  const toggle = (key) => {
    if (!flags || busy) return;
    const next = !flags[key];
    setBusy(key);
    setNote(null);
    apiJson("/dsh-purge/boost", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ [key]: next })
    }).then((d) => {
      if (!d || !d.ok) throw new Error(d && d.error || "save failed");
      setFlags({
        contextManagement: d.contextManagement === true
      });
      setNote({ kind: "ok", text: t("sw.saved") });
      if (typeof onSaved === "function") onSaved();
    }).catch(
      (e) => setNote({ kind: "error", text: t("sw.fail", { error: String(e) }) })
    ).then(() => setBusy(""));
  };
  const ctxOn = flags ? flags.contextManagement : false;
  return h(
    "div",
    null,
    h(
      "div",
      { className: "dshpp-switches" },
      flags && h(Switch, {
        on: ctxOn,
        busy: busy === "contextManagement",
        label: t("sw.context"),
        desc: t("sw.context.desc"),
        hintTitle: t("sw.context"),
        hint: t("sw.context.hint"),
        chip: kind !== "detail" ? t("evidence." + kind) : ctxOn ? contextCounts.total !== CONTEXT_PATCH_IDS.length ? t("evidence.unknown") : t("sw.chip.on", {
          n: contextCounts.total,
          written: contextCounts.applied,
          pending: contextCounts.pending
        }) + (contextCounts.issues ? " \xB7 " + t("health.verdict.issues", { n: contextCounts.issues }) : "") : t("sw.chip.off", { n: CONTEXT_PATCH_IDS.length }),
        onToggle: () => toggle("contextManagement")
      })
    ),
    note ? h(
      "p",
      {
        className: "dshpp-sw-note" + (note.kind === "error" ? " is-bad" : ""),
        role: "status"
      },
      note.text
    ) : null,
    h("p", { className: "dshpp-sw-hint" }, t("sw.applyHint"))
  );
}
function PatchGroups({ state, focusIssues = false }) {
  const t = useT();
  const [open, setOpen] = useState({});
  const [filter, setFilter] = useState(null);
  if (state?.ok === false)
    return h("p", { role: "status" }, t("groups.unreadable"));
  if (!state)
    return h("div", { className: "dshpp-skel", style: { height: 120 } });
  const located = !!state.ai_base;
  if (!located) return null;
  const { kind, rows: allRows, groups } = patchEvidence(state);
  if (kind === "unknown")
    return h("p", { role: "status" }, t("evidence.unknown"));
  if (kind === "summary")
    return h(
      "ul",
      { "aria-label": t("evidence.summary") },
      groups.map(
        (g, i) => h(
          "li",
          { key: i },
          [
            g.layer,
            g.name,
            Array.isArray(g.ids) ? g.ids.map((id) => "#" + id).join(", ") : g.id != null ? "#" + g.id : ""
          ].filter(Boolean).join(" \xB7 "),
          ": ",
          statusLabel(typeof g.status === "string" ? g.status : "unknown", t),
          Array.isArray(g.members) && h(
            "ul",
            null,
            g.members.filter((m) => m && typeof m.status === "string").map(
              (m, j) => h(
                "li",
                { key: j },
                "#" + m.id + ": " + statusLabel(m.status, t)
              )
            )
          )
        )
      )
    );
  const counts = patchGroupCounts(allRows);
  const filters = [
    "all",
    ...counts.issues ? ["issues"] : [],
    ...counts.pending || !counts.issues ? ["pending"] : [],
    "off",
    "na"
  ];
  const selected = filters.includes(filter) ? filter : focusIssues && counts.issues ? "issues" : "all";
  const visible = (row) => {
    const category = patchStateCategory(row, row.st);
    if (selected === "issues")
      return category === "unknown" || category === "broken";
    if (selected === "pending") return category === "pending";
    if (selected === "off") return row.st === "disabled" || row.st === "off";
    if (selected === "na") return isNaRow(row);
    return true;
  };
  const grouped = /* @__PURE__ */ new Map();
  for (const row of allRows) {
    const key = LAYER_GROUP[row.layer] || "code";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(row);
  }
  const visibleGroups = GROUP_ORDER.filter(
    (key) => grouped.get(key)?.some(visible)
  );
  return h(
    "div",
    null,
    h(
      "div",
      { className: "dshpp-filter" },
      filters.map(
        (f) => h(
          "button",
          {
            key: f,
            type: "button",
            className: "dshpp-fbtn" + (selected === f ? " is-cur" : ""),
            "aria-pressed": selected === f,
            onClick: () => {
              setOpen({});
              setFilter(f);
            }
          },
          t("filter." + f),
          h(
            "span",
            { className: "dshpp-fbtn-n" },
            String(f === "all" ? counts.total : counts[f])
          )
        )
      ),
      h("span", { className: "dshpp-filter-hint" }, t("filter.hint"))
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
      const expanded = open[key] ?? (key === "code" || groupCounts.issues > 0 || selected !== "all");
      return h(
        "div",
        { key, className: "dshpp-group" },
        h(
          "button",
          {
            type: "button",
            className: "dshpp-group-h",
            "aria-expanded": expanded ? "true" : "false",
            onClick: () => setOpen((prev) => Object.assign({}, prev, { [key]: !expanded }))
          },
          h("span", { className: "dshpp-caret" }, expanded ? "\u25BE" : "\u25B8"),
          h("strong", null, t("group." + key)),
          h(
            "span",
            { className: "dshpp-count" },
            groupCounts.applied + " / " + (groupCounts.denom || 0)
          ),
          h(
            "span",
            { className: "dshpp-group-chips" },
            groupCounts.applied ? h(
              "span",
              { className: "dshpp-pill is-ok" },
              String(groupCounts.applied)
            ) : null,
            groupCounts.pending ? h(
              "span",
              { className: "dshpp-pill is-wait" },
              String(groupCounts.pending)
            ) : null,
            groupCounts.issues ? h(
              "span",
              { className: "dshpp-pill is-bad" },
              String(groupCounts.issues)
            ) : null,
            groupCounts.off ? h(
              "span",
              { className: "dshpp-pill is-muted" },
              String(groupCounts.off)
            ) : null,
            groupCounts.na ? h(
              "span",
              { className: "dshpp-pill is-miss" },
              String(groupCounts.na)
            ) : null
          )
        ),
        notes.length ? h("p", { className: "dshpp-group-notes" }, notes.join(" \xB7 ")) : null,
        expanded ? h(
          "table",
          { className: "dshpp-table" },
          h(
            "thead",
            null,
            h(
              "tr",
              null,
              h("th", null, "#"),
              h("th", null, t("table.patch")),
              h("th", null, t("table.status"))
            )
          ),
          h(
            "tbody",
            null,
            rows.map(
              (r) => h(
                "tr",
                { key: r.id },
                h("td", { className: "dshpp-id" }, "#" + r.id),
                h(
                  "td",
                  null,
                  (t("patch." + r.id) !== "patch." + r.id ? t("patch." + r.id) : r.name) || "patch." + r.id,
                  // 시안은 두 줄 구성이다: 이름 + 영문 식별자. 영문은 따로 이름이 있을 때만 한 줄 덧붙인다.
                  r.name && t("patch." + r.id) !== "patch." + r.id ? h("span", { className: "dshpp-row-en" }, r.name) : null,
                  // 이미 적용된 행에는 이유를 다시 붙이지 않는다. 같은 글자가 60줄 반복되면 표만 길어진다.
                  r.st === "applied" || r.st === "already" ? null : h(
                    "span",
                    { className: "dshpp-row-note" },
                    r.st === "missing_file" && !isNaRow(r) ? t(
                      r.id === 71 ? "file.missing_file" : "file.required"
                    ) : r.st === "skipped" && !isNaRow(r) ? t("hint.unverifiedSkip") : r.id === 37 && r.st === "partial" ? t("hint.subagentPartial") : t("hint." + r.st) === "hint." + r.st ? t("hint.unknown") : t("hint." + r.st)
                  )
                ),
                h(
                  "td",
                  null,
                  isNaRow(r) ? h(Pill, { value: "skipped", label: t("health.na") }) : r.st === "missing_file" || r.st === "skipped" ? h(Pill, {
                    value: "unmatched",
                    label: r.st === "skipped" ? t("file.unknown") : t(
                      r.id === 71 ? "file.missing_file" : "file.required"
                    )
                  }) : h(Pill, { value: r.st }),
                  (r.id === 71 || !["applied", "already"].includes(r.st)) && (state.patch_files?.[r.id] || []).map(
                    (file) => h(
                      "div",
                      {
                        key: file.path,
                        className: "dshpp-row-note",
                        style: { overflowWrap: "anywhere" }
                      },
                      (["missing_file", "unreadable", "unknown"].includes(
                        file.status
                      ) ? t(
                        file.status === "missing_file" && r.id !== 71 ? "file.required" : "file." + file.status
                      ) : file.waitingFor ? t("file.waitingFor", { id: file.waitingFor }) : statusLabel(file.status, t)) + " \xB7 " + file.path,
                      typeof file.error === "string" && h("div", null, file.error)
                    )
                  ),
                  r.st === "partial" && state.patch_files?.[r.id]?.length ? h(
                    "span",
                    { className: "dshpp-sub" },
                    t("status.partialDetail", {
                      done: (state.patch_files?.[r.id] || []).filter(
                        (f) => f.status === "applied"
                      ).length,
                      total: (state.patch_files?.[r.id] || []).length
                    })
                  ) : null
                )
              )
            )
          )
        ) : null
      );
    }),
    !visibleGroups.length ? h("p", { className: "dshpp-filter-hint" }, t("filter.empty")) : null
  );
}
function PatchApplySteps({ surface } = {}) {
  const t = useT();
  const step = (n, title, desc) => h(
    "div",
    { className: "dshpp-step" },
    h("span", { className: "dshpp-step-no" }, String(n)),
    h("div", null, h("b", null, title), h("span", null, desc))
  );
  return h(
    "div",
    { className: "dshpp-flow" },
    h("h4", null, t("steps.title")),
    h(
      "div",
      { className: "dshpp-steps" },
      step(1, t("steps.1.t"), t("steps.1.d")),
      step(
        2,
        hostText(t, "steps.2.t", surface),
        hostText(t, "steps.2.d", surface)
      ),
      step(3, t("steps.3.t"), t("steps.3.d"))
    ),
    h("p", { className: "dshpp-flow-foot" }, t("steps.foot"))
  );
}

// src/components/primitives.js
function formatSize(bytes) {
  if (typeof bytes !== "number" || !isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return bytes + " B";
  const kb = bytes / 1024;
  return (kb >= 100 ? Math.round(kb) : kb.toFixed(1)) + " KB";
}
function noticeNode(notice) {
  if (!notice || notice.kind === "idle" || !notice.text) return null;
  return h(
    "span",
    {
      role: notice.kind === "error" ? "alert" : "status",
      className: "dshpp-notice " + (notice.kind === "error" ? "is-bad" : notice.kind === "waiting" ? "is-wait" : "is-ok")
    },
    notice.text
  );
}
function Btn(props) {
  const { kind, tiny, children, className, type, ...rest } = props;
  const cls = [
    "dshpp-btn",
    kind ? "dshpp-btn-" + kind : "dshpp-btn-ghost",
    tiny ? "dshpp-btn-tiny" : "",
    className || ""
  ].filter(Boolean).join(" ");
  return h(
    "button",
    Object.assign({ type: type || "button", className: cls }, rest),
    children
  );
}
function Pill({ value, label }) {
  const t = useT();
  return h(
    "span",
    { className: "dshpp-pill is-" + statusKind(value) },
    label || statusLabel(value, t)
  );
}
function HelpTip({ title, children, label }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return h(
    "span",
    { className: "dshpp-help" },
    h(
      "button",
      {
        type: "button",
        className: "dshpp-help-btn",
        "aria-label": (label || title || t("page.help")) + t("page.showHelp"),
        "aria-expanded": open ? "true" : "false",
        onMouseEnter: () => setOpen(true),
        onMouseLeave: () => setOpen(false),
        onFocus: () => setOpen(true),
        onBlur: () => setOpen(false),
        onClick: (e) => {
          e.preventDefault();
          setOpen((v) => !v);
        }
      },
      "?"
    ),
    open ? h(
      "span",
      { className: "dshpp-tip", role: "tooltip" },
      title ? h("b", null, title) : null,
      children ? h("span", null, children) : null
    ) : null
  );
}

// src/components/preset-settings.js
var modesFor = (t) => [
  ["all", t("scope.all"), t("scope.allHint")],
  ["allowlist", t("scope.allow"), t("scope.allowHint")],
  ["exclude", t("scope.exclude"), t("scope.excludeHint")]
];
var path = "/dsh-purge/presets";
function ScopeRestart({ result, onClose }) {
  const t = useT();
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return h(
    "dialog",
    {
      ref,
      className: "dshpp-scope-dialog",
      "aria-labelledby": "dshpp-scope-dialog-title",
      onCancel: onClose
    },
    h("h3", { id: "dshpp-scope-dialog-title" }, t("scope.restartTitle")),
    h("p", null, t("scope.restored", { n: result.restored })),
    h(
      "p",
      null,
      result.surface === "desktop" ? t("scope.desktop") : t("scope.web")
    ),
    h(
      "div",
      { className: "dshpp-scope-actions" },
      h(Btn, { kind: "primary", onClick: onClose }, t("scope.later"))
    )
  );
}
function LiangShenControl({ active }) {
  const [state, setState] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const revision = useRef(0);
  async function load() {
    const current = ++revision.current;
    setNotice("");
    setState(null);
    try {
      const result = await apiJson("/dsh-purge/liangshen");
      if (current === revision.current) setState(result);
    } catch (e) {
      if (current === revision.current) setNotice(e.message);
    }
  }
  useEffect(() => {
    if (active && !busy) load();
    return () => {
      ++revision.current;
    };
  }, [active]);
  async function toggle() {
    if (!state || state.blocked || busy) return;
    ++revision.current;
    setBusy(true);
    setNotice("");
    try {
      const next = await apiJson("/dsh-purge/liangshen", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: !state.installed })
      });
      setState(next);
      setNotice(
        next.restartRequired ? "\uC791\uC5C5\uC774 \uB05D\uB09C \uB4A4 DSH\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD558\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694." : ""
      );
    } catch (e) {
      setState(null);
      setNotice(e.message);
    } finally {
      setBusy(false);
    }
  }
  if (!state && !notice) return null;
  const label = !state ? "\uC77D\uAE30 \uC2E4\uD328" : state.state === "unmanaged" ? "Purge\uC5D0\uC11C \uAD00\uB9AC\uD558\uC9C0 \uC54A\uC74C" : state.errorDetail ? "\uB85C\uB4DC \uC624\uB958" : state.state === "enabled" ? "\uD65C\uC131\uD654\uB428(\uB3C5\uB9BD \uD504\uB9AC\uC14B)" : state.state === "enabled-restart-pending" ? "\uC124\uCE58\uB428, \uC644\uC804 \uC7AC\uC2DC\uC791 \uB300\uAE30 \uC911" : state.state === "disabled-restart-pending" ? "\uD604\uC7AC \uD504\uB85C\uC138\uC2A4\uC5D0 \uAC19\uC740 \uC774\uB984\uC758 \uD504\uB9AC\uC14B\uC774 \uC5EC\uC804\uD788 \uB85C\uB4DC\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4" : "\uBE44\uD65C\uC131\uD654\uB428";
  return h(
    "div",
    { className: "dshpp-scope-info", style: { marginTop: "16px" } },
    h("strong", null, "\uB7C9\uC120 \uBAA8\uB4DC(\uC2E4\uD5D8, \uB3C5\uB9BD \uC678\uBD80 \uD504\uB9AC\uC14B)"),
    h(
      "p",
      null,
      "\uACE0\uC815 \uBC84\uC804 0.4.35 \xB7 Apache-2.0. \uB3C5\uB9BD \uD504\uB9AC\uC14B\uC73C\uB85C\uB9CC \uC124\uCE58\uB418\uBA70 \uC0C8 \uC138\uC158 \uB4DC\uB86D\uB2E4\uC6B4\uC5D0\uC11C \uC9C1\uC811 \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uBCF8\uAC12\uC73C\uB85C \uC124\uC815\uD558\uC9C0 \uC54A\uACE0 \uCD94\uB860 \uB2E8\uACC4/\uD504\uB86C\uD504\uD2B8\uB97C \uBCC0\uACBD\uD558\uC9C0 \uC54A\uC73C\uBA70 \uAE30\uC874 \uB300\uD654\uC640 \uD45C\uC900 \uBAA8\uB4DC\uC5D0\uB3C4 \uC601\uD5A5\uC744 \uC8FC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
    ),
    h(
      "p",
      { role: "status" },
      "\uC0C1\uD0DC:" + label + (state?.restartRequired ? "\xB7 \uC644\uC804 \uC885\uB8CC \uD6C4 \uC7AC\uC2DC\uC791 \uD544\uC694" : "")
    ),
    state?.errorDetail && h("p", { role: "alert" }, state.errorDetail),
    state?.blocked && h("p", { role: "status" }, state.blocked),
    !state || state.blocked ? h(Btn, { tiny: true, disabled: busy, onClick: load }, "\uB2E4\uC2DC \uD655\uC778") : h(
      Btn,
      { tiny: true, disabled: busy, onClick: toggle },
      busy ? "\uCC98\uB9AC \uC911\u2026" : state.installed ? "\uB7C9\uC120 \uBAA8\uB4DC \uBE44\uD65C\uC131\uD654" : "\uB7C9\uC120 \uBAA8\uB4DC \uD65C\uC131\uD654"
    ),
    notice && h("p", { className: "dshpp-scope-muted" }, notice)
  );
}
function PresetSettings({ active, onStatus }) {
  const t = useT();
  const modes = modesFor(t);
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [restart, setRestart] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [query, setQuery] = useState("");
  const ticket = useRef(0);
  const mode = draft?.presetMode;
  const allow = mode === "allowlist";
  const key = allow ? "includePresets" : "excludePresets";
  const selected = draft?.[key] || [];
  const showList = allow || mode === "exclude";
  const dirty = !!saved && (mode !== saved.config.presetMode || showList && JSON.stringify(selected) !== JSON.stringify(saved.config[key]));
  const pending = useRef(false);
  pending.current = dirty || busy;
  async function sync(submit = false) {
    const id = ++ticket.current;
    setBusy(true);
    setNotice(null);
    try {
      const response = await apiJson(
        path,
        submit ? {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            base: saved.base,
            presetMode: mode,
            ...allow ? { applyScope: true } : {},
            ...showList ? { [key]: selected } : {}
          })
        } : void 0
      );
      if (id !== ticket.current) return;
      if (!response?.ok || !Array.isArray(response.presets) || !response.config || typeof response.base !== "string")
        throw Error(response?.error || t("scope.invalidList"));
      if (submit && (response.config.presetMode !== mode || showList && JSON.stringify(response.config[key]) !== JSON.stringify(selected)))
        throw Error(t("scope.mismatch"));
      const transition = response.transition;
      if (submit && allow && (!transition || !Number.isInteger(transition.restored) || transition.restored < 0))
        throw Error(t("scope.unconfirmed"));
      setSaved(response);
      setDraft(response.config);
      setQuery("");
      if (submit) {
        if (transition?.restored > 0) setRestart(transition);
        setNotice({
          text: response.restart_required ? t("scope.waiting") : t("scope.saved")
        });
        window.dispatchEvent(new Event("purge-preset-saved"));
      }
    } catch (e) {
      if (id === ticket.current)
        setNotice({
          error: true,
          text: (submit ? t("scope.saveError") : t("scope.readError")) + e.message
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
  const isInternalPreset = (row) => /-child-|:child:/.test(String(row.id || ""));
  const primaryCount = roster.filter((row) => !isInternalPreset(row)).length;
  const idOf = (row) => allow ? row.id : row.id.toLowerCase();
  const internalCount = roster.length - primaryCount;
  const checkedRows = showList ? roster.filter((row) => selected.includes(idOf(row)) && !row.broken) : [];
  const checkedInternal = checkedRows.filter(isInternalPreset).length;
  const available = new Set(roster.map(idOf));
  const missing = (showList ? selected : []).filter((id) => !available.has(id)).map((id) => ({ id, name: id, broken: t("scope.removed") }));
  const matches = [...roster, ...missing].filter(
    (row) => [row.name, row.id].some(
      (v) => v.toLowerCase().includes(query.trim().toLowerCase())
    )
  );
  const chosen = modes.find(([value]) => value === mode);
  return h(
    "section",
    { className: "dshpp-panel dshpp-presets", "aria-label": t("scope.agents") },
    h(
      "div",
      { className: "dshpp-scope-head" },
      h("h3", { className: "dshpp-status-title" }, t("scope.title")),
      h(
        "div",
        { className: "dshpp-scope-actions" },
        dirty && h("span", { className: "dshpp-scope-muted" }, t("scope.unsaved")),
        h(Btn, { disabled: busy, onClick: refresh }, t("scope.refresh")),
        h(
          Btn,
          {
            kind: "primary",
            disabled: busy || !dirty && !allow,
            onClick: () => sync(true)
          },
          busy && saved ? t("scope.busy") : allow ? t("scope.apply") : t("scope.save")
        )
      )
    ),
    restart && active && h(ScopeRestart, { result: restart, onClose: () => setRestart(null) }),
    notice && h(
      "div",
      {
        role: notice.error ? "alert" : "status",
        className: notice.error ? "dshpp-warn" : "dshpp-scope-ok"
      },
      notice.text
    ),
    !saved && busy && h("p", { role: "status" }, t("scope.loading")),
    saved && h(
      "div",
      { className: "dshpp-scope-body", "aria-busy": busy },
      h(
        "div",
        {
          role: "group",
          "aria-label": t("scope.mode"),
          className: "dshpp-scope-modes"
        },
        modes.map(
          ([value, label]) => h(
            "button",
            {
              key: value,
              type: "button",
              disabled: busy,
              "aria-pressed": mode === value,
              onClick: () => {
                change({ presetMode: value });
                setQuery("");
              }
            },
            label
          )
        )
      ),
      h(
        "p",
        { className: "dshpp-scope-muted" },
        chosen?.[2] || t("scope.invalid")
      ),
      saved.config.enabled === false && h("p", { className: "dshpp-warn" }, t("scope.disabled")),
      allow && h(
        "div",
        { className: "dshpp-scope-info" },
        h("strong", null, t("scope.enable")),
        h("p", null, t("scope.shared")),
        h("p", null, t("scope.logs")),
        saved.restart_required && h("p", { role: "status" }, t("scope.disk")),
        !dirty && h(Btn, { tiny: true, onClick: onStatus }, t("scope.status"))
      ),
      h(
        "div",
        { className: "dshpp-scope-toolbar" },
        h("strong", null, t("scope.agents")),
        h(
          "span",
          { className: "dshpp-scope-muted" },
          showList ? (allow ? t("scope.selected") : t("scope.excluded")) + (checkedRows.length - checkedInternal) + " / " + primaryCount : t("scope.total", { n: primaryCount }),
          internalCount > 0 && " \xB7 " + t("scope.internalCount", {
            n: showList ? checkedInternal + " / " + internalCount : internalCount
          })
        ),
        h("input", {
          type: "search",
          value: query,
          placeholder: t("scope.search"),
          "aria-label": t("scope.searchLabel"),
          onChange: (e) => setQuery(e.target.value)
        })
      ),
      h(
        "div",
        { className: "dshpp-scope-list" },
        matches.map((row) => {
          const id = idOf(row);
          const checked = selected.includes(id);
          return h(
            showList ? "label" : "div",
            {
              key: row.id,
              className: "dshpp-scope-row" + (showList && checked ? " is-checked" : "")
            },
            showList && h("input", {
              type: "checkbox",
              checked,
              disabled: busy || !!row.broken && !checked,
              "aria-label": row.name + " (" + row.id + ")",
              value: row.id,
              onChange: () => change({
                [key]: checked ? selected.filter((v) => v !== id) : [...selected, id]
              })
            }),
            h(
              "div",
              null,
              h("strong", null, row.name),
              row.name !== row.id && h("code", null, row.id),
              allow && row.completeObserved && h(
                "div",
                { className: "dshpp-scope-muted" },
                t("scope.exclusive")
              )
            ),
            row.isDefault && h("span", { className: "dshpp-chip" }, t("scope.default")),
            isInternalPreset(row) && h("span", { className: "dshpp-chip" }, t("scope.internal")),
            row.broken && h("span", { className: "dshpp-scope-muted" }, row.broken)
          );
        }),
        !matches.length && h(
          "p",
          { className: "dshpp-empty" },
          query ? t("scope.noMatch") : t("scope.empty")
        )
      ),
      showList && !selected.length && h(
        "p",
        { className: "dshpp-scope-muted" },
        allow ? t("scope.noneAllowed") : t("scope.noneExcluded")
      ),
      h(LiangShenControl, { active })
    )
  );
}

// src/components/inject-settings.js
var LAYERS = ["main", "boost", "protocol"];
function parseList(text) {
  return String(text || "").split(/[\n,，]/).map((s) => s.trim()).filter(Boolean);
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
    excludeModels: listText(cfg.excludeModels)
  });
  setters.setLayered(!!cfg.layers);
  setters.setLayers(
    cfg.layers ? {
      main: cfg.layers.main !== false,
      boost: cfg.layers.boost !== false,
      protocol: cfg.layers.protocol !== false
    } : { main: true, boost: true, protocol: true }
  );
  setters.lastSavedSessions.current = sessions;
}
function InjectSettings() {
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
    protocol: true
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
    lastSavedSessions
  };
  useEffect(() => {
    let active = true;
    setNotice({ kind: "idle", text: "" });
    apiJson("/dsh-purge/inject-config").then((d) => {
      if (!active) return;
      applyConfig(verifiedConfig(d), setters);
      setReady(true);
    }).catch((e) => {
      if (!active) return;
      setNotice({
        kind: "error",
        text: t("inject.readError", { error: e.message || String(e) })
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
        body: JSON.stringify({ ...patch, expectedRevision: revision.current })
      });
      const confirmed = verifiedConfig(d);
      for (const field2 of [
        "includeModels",
        "excludeProviders",
        "excludeModels"
      ]) {
        if (patch[field2] && (!Array.isArray(confirmed[field2]) || listText(confirmed[field2]) !== listText([...new Set(patch[field2])])))
          throw new Error(t("inject.invalid"));
      }
      applyConfig(confirmed, setters);
      if (typeof patch.enabled === "boolean")
        window.dispatchEvent?.(new Event("purge-injection-saved"));
      setNotice({ kind: "ok", text: t("inject.saved") });
    } catch (e) {
      const msg = String(e && e.message ? e.message : e);
      const hint = /configEditor service unavailable/i.test(msg) ? " " + t("inject.noHost") : "";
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
      h("h3", null, t("inject.title")),
      notice.kind === "error" ? h(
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
            }
          },
          t("inject.retry")
        )
      ) : h("p", { role: "status" }, t("inject.loading"))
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
        onChange: (e) => save({ enabled: e.target.checked })
      })
    ),
    notice.text ? noticeNode(notice) : null,
    !enabled ? h("p", { className: "dshpp-note" }, t("inject.off")) : null,
    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.layers")),
    h(
      "p",
      { style: { opacity: 0.75, margin: "0 0 8px", fontSize: "0.9em" } },
      layered ? t("inject.layersHint") : t("inject.layersUnset")
    ),
    ...LAYERS.map(
      (layer) => h(
        "label",
        { className: "dshpp-setting-row", key: layer },
        t("inject.layer." + layer),
        h("input", {
          type: "checkbox",
          role: "switch",
          checked: layers[layer],
          disabled,
          onChange: (e) => save({ layers: { [layer]: e.target.checked } })
        })
      )
    ),
    h("p", { className: "dshpp-hint" }, t("page.selectScope")),
    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.sessions")),
    h(
      "p",
      { style: { opacity: 0.75, margin: "0 0 6px", fontSize: "0.9em" } },
      t("inject.sessionsHint")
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
      }
    }),
    h("h4", { style: { margin: "14px 0 6px" } }, t("inject.routes")),
    h("p", { className: "dshpp-hint" }, t("inject.routesHint")),
    invalidModels && h(
      "div",
      { role: "alert" },
      t("inject.badModels"),
      h(
        "button",
        {
          type: "button",
          className: "dshpp-btn dshpp-btn-ghost",
          disabled,
          onClick: () => save({ includeModels: [] })
        },
        t("inject.clearModels")
      )
    ),
    ...Object.entries(routes).map(
      ([field2, value]) => h(
        "label",
        { key: field2 },
        t("inject." + field2),
        h("textarea", {
          key: JSON.stringify([field2, value]),
          rows: 2,
          className: "dshpp-textarea",
          disabled,
          defaultValue: value,
          onBlur: (event) => {
            const next = parseList(event.target.value);
            if (listText(next) !== value) save({ [field2]: next });
          }
        })
      )
    )
  );
}

// src/shared/apply-result.js
function incompleteApplyDetail(result, t) {
  const parts = Array.isArray(result.resume_errors) ? [...result.resume_errors] : [];
  if (result.failed > 0) {
    const ids = (Array.isArray(result.failed_items) ? result.failed_items : []).map((item) => item?.id).filter((id) => id != null).join(",");
    parts.push(
      t("restart.incomplete.patches", {
        failed: String(result.failed),
        ids: ids || "?"
      })
    );
  }
  const liangshen = result.cmd_flash?.liangshenDetails;
  if (liangshen?.ok === false && Array.isArray(liangshen.files)) {
    for (const row of liangshen.files) {
      if (row.error)
        parts.push(["\uB7C9\uC2E0 \uD504\uB86C\uD504\uD2B8 \uD544\uD130", row.file, row.error].join(" \xB7 "));
    }
  } else if (result.cmd_flash?.ok === false)
    parts.push(
      t("restart.incomplete.flash", {
        entry: String(result.cmd_flash.entry || "unknown")
      })
    );
  if (result.host_written === false) parts.push(t("restart.incomplete.host"));
  if (result.hook_restore_failed === true)
    parts.push(t("restart.incomplete.restore"));
  if (result.cli_repair?.ok === false && result.cli_repair.notApplicable !== true)
    parts.push(
      t("restart.incomplete.runtime"),
      ...runtimeRepairDetails(result.cli_repair)
    );
  return parts.length ? parts.join(" \xB7 ") : t("restart.incomplete.unknown");
}
function restoreFailure(result, t) {
  if (result?.error) return result.error;
  const failures = Array.isArray(result?.failed) ? [...result.failed] : [];
  if (Array.isArray(result?.errors)) failures.push(...result.errors);
  for (const error of Array.isArray(result?.patches?.errors) ? result.patches.errors : [])
    failures.push(Array.isArray(error) ? error.join(" \xB7 ") : error);
  function inspect(value, path2) {
    if (typeof value === "string" && /^(?:error(?:_\w+)?|\w+_failed|external_bak_stale|kept_in_bin_bak)(?:$|:)/i.test(
      value
    ))
      failures.push(path2 + " \xB7 " + value);
    if (!value || typeof value !== "object") return;
    if (value.error || value.ok === false)
      failures.push(path2 + " \xB7 " + (value.error || "failed"));
    for (const [key, item] of Object.entries(value))
      inspect(item, path2 + "/" + key);
  }
  inspect(result?.shim, "shim");
  inspect(result?.flash, "flash");
  if (result?.ok !== true || result.complete === false || result.failed > 0 || result.errors > 0 || result.patches?.errors > 0 || failures.length)
    return t("revert.failed", {
      detail: failures.join("\n") || String(result?.errors || "?")
    });
  return "";
}

// src/state/session-context.js
var import_react9 = require("react");
var instances = /* @__PURE__ */ new Map();
var legacy = /* @__PURE__ */ new Set();
function contextFor(namespace) {
  if (namespace) return instances.get(namespace);
  if (namespace === void 0 && legacy.size === 1)
    return legacy.values().next().value;
}
var listeners = /* @__PURE__ */ new Set();
function notify() {
  for (const listener of listeners) listener();
}
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function bindSessionContext(ctx, namespace) {
  if (namespace) instances.set(namespace, ctx);
  else legacy.add(ctx);
  const dispose = [ctx.uiWorkspace?.selection, ctx.sessions?.list].filter((store) => typeof store?.subscribe === "function").map((store) => store.subscribe(notify));
  notify();
  return () => {
    for (const fn of dispose) if (typeof fn === "function") fn();
    if (!namespace) legacy.delete(ctx);
    if (namespace && instances.get(namespace) === ctx)
      instances.delete(namespace);
    notify();
  };
}
function readSessionCwd(sess) {
  if (!sess || typeof sess !== "object") return "";
  try {
    const pv = sess.projectionValues;
    if (pv && typeof pv.cwd === "string" && pv.cwd.trim()) return pv.cwd.trim();
  } catch {
  }
  try {
    if (typeof sess.cwd === "string" && sess.cwd.trim()) return sess.cwd.trim();
  } catch {
  }
  try {
    const header = sess.header;
    if (header && typeof header.cwd === "string" && header.cwd.trim())
      return header.cwd.trim();
  } catch {
  }
  return "";
}
function clientCurrentCwd(namespace) {
  const host = contextFor(namespace);
  if (!host?.sessions) return "";
  const sessions = host.sessions;
  const selection = host.uiWorkspace?.selection?.getSnapshot?.();
  const list = sessions.list?.getSnapshot?.();
  const id = selection?.sessionId || list?.current;
  if (!id) return "";
  const fromList = readSessionCwd(list?.byId?.[id]);
  if (fromList) return fromList;
  try {
    const scope = sessions.scope?.(id);
    const face = sessions.sessionOf?.(scope);
    return readSessionCwd(face?.getSnapshot?.() ?? face);
  } catch {
    return "";
  }
}
function useCurrentCwd(namespace) {
  return (0, import_react9.useSyncExternalStore)(
    subscribe,
    () => clientCurrentCwd(namespace),
    () => ""
  );
}
function currentSessionId(owner) {
  try {
    const selection = owner?.uiWorkspace?.selection;
    const id = selection?.getSnapshot ? selection.getSnapshot()?.sessionId : owner?.sessions?.list?.getSnapshot?.()?.current;
    if (typeof id !== "string" || id.length > 512 || id.trim() !== id)
      return "";
    encodeURIComponent(id);
    return id;
  } catch {
    return "";
  }
}
function useCurrentSessionId(namespace) {
  return (0, import_react9.useSyncExternalStore)(
    subscribe,
    () => currentSessionId(contextFor(namespace)),
    () => ""
  );
}

// src/components/status-overview.js
function VersionSummary({ info }) {
  const t = useT();
  const disk = info.versions;
  const loaded = info.runtime_evidence?.loaded?.version || info.plugin_version;
  const installed = disk?.installed;
  const same = installed && installed === loaded;
  const field2 = (label, value) => h(
    "span",
    { className: "dshpp-strip-item" },
    t("overview." + label),
    h("b", null, value)
  );
  return h(
    "div",
    { className: "dshpp-versions" },
    same ? field2("identical", installed) : field2("loaded", loaded || t("overview.unverified")),
    !same && field2(
      "installed",
      installed || t(
        disk?.error === "missing" ? "overview.notFound" : "overview.unverified"
      )
    ),
    disk?.available ? field2("update", disk.available) : h(
      "span",
      null,
      t(
        disk?.error === "check" ? "overview.checkError" : disk?.available === "" ? "overview.upToDate" : "overview.unchecked"
      )
    )
  );
}
function LiveScope({ state, sessionId }) {
  const t = useT();
  const [result, setResult] = useState(null);
  useEffect(() => {
    let alive = true;
    const headers = {
      "x-purge-session": encodeURIComponent(sessionId),
      "x-purge-instance": state.draft_namespace
    };
    apiJson("/dsh-purge/lifecycle", { headers }).then((data) => {
      if (!alive) return;
      setResult({
        state,
        scope: data?.ok && data.draft_namespace === state.draft_namespace && data.preset_mode === state.preset_mode && data.enabled === state.enabled && !data.paused && !data.resume_restart_required ? data.selected_scope : null
      });
    }).catch(() => {
      if (alive) setResult({ state, scope: null });
    });
    return () => {
      alive = false;
    };
  }, [state, sessionId]);
  const selected = result?.state === state ? result.scope : null;
  if (!selected)
    return h(
      "span",
      null,
      t("overview.session"),
      " \xB7 ",
      t(result?.state === state ? "overview.unverified" : "page.checking")
    );
  const item = (label, value, excluded) => h(
    "span",
    null,
    t("overview." + label),
    " ",
    h("b", null, value || t("overview.unverified")),
    excluded && " \xB7 " + t("overview.excluded")
  );
  return [
    item(
      "session",
      t(
        selected.allowed ? "overview.matched" : selected.session_excluded ? "overview.excluded" : selected.preset_unknown || selected.model_unknown ? "overview.unverified" : "overview.noMatch"
      ),
      false
    ),
    item("preset", selected.preset, selected.preset_excluded),
    item(
      "model",
      selected.model,
      selected.model_excluded && !selected.model_unknown
    )
  ].map((el, i) => h("span", { key: i }, el));
}
function ScopeSummary({ state, active }) {
  const t = useT();
  const sessionId = useCurrentSessionId(state.draft_namespace || null);
  const summary = state.scope_summary;
  const mode = state.preset_mode;
  const scope = mode === "allowlist" ? t("overview.allowlist", { n: state.preset_count }) : mode === "exclude" && summary ? t("overview.exclude", { n: summary.excluded_presets }) : mode === "all" ? t("overview.all") : t(mode === "invalid" ? "overview.invalid" : "overview.unverified");
  const off = state.enabled === false || summary?.main === false;
  const selected = active && sessionId && summary && !off;
  return h(
    "section",
    { className: "dshpp-scope", "aria-label": t("overview.scope") },
    h(
      "div",
      { className: "dshpp-scope-title" },
      h("strong", null, t("overview.scope")),
      h(HelpTip, { title: t("overview.scope") }, t("overview.scopeHelp")),
      h("b", null, scope)
    ),
    h(
      "div",
      { className: "dshpp-scope-values", "aria-live": "polite" },
      off ? h("span", null, t("overview.policyOff")) : selected ? h(LiveScope, { key: sessionId, state, sessionId }) : h("span", null, t("overview.unselected")),
      !selected && summary && h(
        "span",
        null,
        summary.excluded_sessions ? t("overview.excludeSessions", { n: summary.excluded_sessions }) : t("overview.anySession")
      ),
      !selected && summary && h(
        "span",
        null,
        summary.included_models === null ? t("overview.badModels") : summary.included_models || summary.excluded_models || summary.excluded_providers ? t("overview.modelFilter", {
          include: summary.included_models,
          exclude: summary.excluded_models,
          providers: summary.excluded_providers
        }) : t("overview.noModelLimit")
      )
    )
  );
}
function safeDiagnostics(state, versions) {
  const version = (v) => typeof v === "string" && /^\d{1,5}\.\d{1,5}\.\d{1,5}(?:-(?:rc|alpha|beta)\.\d{1,5})?$/.test(v) ? v : "?";
  const known = (v, values) => values.includes(v) ? v : "?";
  const panel = true ? "1.1.2" : "";
  const info = state?.ok === true ? state : {};
  const update = (versions ?? info.versions)?.available;
  const lines = [
    "Purge Community \xB7 panel " + version(panel) + " \xB7 loaded " + version(info.runtime_evidence?.loaded?.version || info.plugin_version) + " \xB7 installed " + version(info.versions?.installed) + " \xB7 update " + (update === "" ? "none" : version(update)),
    "DSH " + version(info.compatibility?.host_version) + " \xB7 " + known(info.platform, ["win32", "darwin", "linux", "android"]) + " \xB7 " + known(info.surface, ["web", "desktop", "tui", "headless"]),
    "Compatibility " + known(info.compatibility?.level, [
      "qualified",
      "mixed",
      "unverified",
      "kernel-verified",
      "sealed",
      "missing",
      "no-host",
      "unsupported",
      "unknown"
    ]),
    "Runtime " + known(info.runtime_evidence?.host_patches?.state, [
      "loaded_observed",
      "pending_reload",
      "stale_record",
      "version_mismatch",
      "stamp_renewed",
      "unconfirmed_after_reload",
      "legacy_unverified",
      "not_applied"
    ]),
    "Scope " + known(info.preset_mode, ["all", "allowlist", "exclude", "invalid"]) + " \xB7 " + (info.paused ? "paused" : info.enabled === false ? "off" : info.enabled === true ? "on" : "?")
  ];
  const { kind, rows } = patchEvidence(info);
  if (kind !== "detail") return [...lines, "Patches " + kind].join("\n");
  const c = patchGroupCounts(rows);
  lines.push(
    "Disk " + c.applied + "/" + c.denom + " \xB7 pending " + c.pending + " \xB7 issues " + c.issues + " \xB7 off " + c.off + " \xB7 N/A " + c.na
  );
  const issues = rows.filter(
    (r) => ["unknown", "broken"].includes(patchStateCategory(r, r.st))
  );
  if (issues.length)
    lines.push(
      issues.slice(0, 100).map(
        (r) => "#" + r.id + " " + known(r.st, [
          "unknown",
          "unreadable",
          "unlocated",
          "partial",
          "missing_file",
          "unmatched",
          "skipped",
          "drifted"
        ])
      ).join(", ")
    );
  return lines.join("\n");
}
function CopyDiagnostics({ state, versions }) {
  const t = useT();
  const [feedback, setFeedback] = useState(null);
  useEffect(() => {
    if (!feedback?.copied) return;
    const timer = setTimeout(() => setFeedback(null), 2500);
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copy() {
    const text = safeDiagnostics(state, versions);
    try {
      await navigator.clipboard.writeText(text);
      setFeedback({ state, copied: true });
    } catch {
      setFeedback({ state, text });
    }
  }
  return h(
    "div",
    { className: "dshpp-copy" },
    h(
      Btn,
      {
        tiny: true,
        disabled: !state,
        title: t("overview.copyHelp"),
        onClick: copy
      },
      t("overview.copy")
    ),
    feedback?.state === state && feedback && (feedback.copied ? h("span", { role: "status" }, t("overview.copied")) : h(
      "label",
      null,
      t("overview.copyBlocked"),
      h("textarea", {
        readOnly: true,
        rows: 7,
        value: feedback.text,
        onFocus: (e) => e.target.select()
      })
    ))
  );
}

// src/components/compaction-guard.js
var modeListeners = /* @__PURE__ */ new Set();
function guardFailureLabel(value) {
  if (value === "content_filter") return "Provider content_filter";
  if (value === "CONTENT_REFUSED") return "CONTENT_REFUSED";
  return translate("compact.unknown");
}
function formatGuardDuration(ms) {
  const n = Number(ms);
  if (!Number.isFinite(n) || n <= 0) return "0.0 s";
  if (n < 6e4) return (n / 1e3).toFixed(1) + " s";
  const minutes = Math.floor(n / 6e4);
  const seconds = Math.round(n % 6e4 / 1e3);
  return translate("compact.duration", { minutes, seconds });
}
function structureText(record) {
  const structure = record?.structure_summary || {};
  const roles = structure.messages_by_role || {};
  return translate("compact.structure", {
    steps: structure.steps_started ?? 0,
    user: roles.user ?? 0,
    assistant: roles.assistant ?? 0,
    tool: roles.tool ?? 0,
    completed: structure.tool_calls_completed ?? 0,
    pending: structure.pending_tool_calls ?? 0
  });
}
function useGuardStatus(pollMs = 0, sessionId = "") {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const mounted = useRef(true);
  const request = useRef(0);
  const load = useCallback(() => {
    const id = ++request.current;
    const init = sessionId ? { headers: { "X-Purge-Session": encodeURIComponent(sessionId) } } : void 0;
    return apiJson("/dsh-purge/compaction-guard", init).then((result) => {
      if (mounted.current && id === request.current) {
        setData(result);
        setError("");
      }
      return result;
    }).catch((e) => {
      if (mounted.current && id === request.current) {
        setData(null);
        setError(String(e && e.message || e));
      }
      return null;
    });
  }, [sessionId]);
  useEffect(() => {
    mounted.current = true;
    load();
    if (sessionId) modeListeners.add(load);
    return () => {
      mounted.current = false;
      modeListeners.delete(load);
    };
  }, [load, sessionId]);
  const enabled = data?.mode === "fallback" || data?.mode === "observe";
  useEffect(() => {
    if (!pollMs || !enabled) return;
    const timer = setInterval(load, pollMs);
    return () => clearInterval(timer);
  }, [load, pollMs, enabled]);
  return { data, setData, error, reload: load };
}
function guardPost(body) {
  return apiJson("/dsh-purge/compaction-guard", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
}
function CompactionGuardNotice({ namespace } = {}) {
  const sessionId = useCurrentSessionId(namespace);
  return sessionId ? h(SessionNotice, { key: sessionId, sessionId }) : null;
}
function SessionNotice({ sessionId }) {
  const { data } = useGuardStatus(6e3, sessionId);
  const [muted, setMuted] = useState(false);
  const nearLimit = data?.pressure && data.pressure.used >= data.pressure.limit * 0.9;
  useEffect(() => {
    if (!nearLimit) setMuted(false);
  }, [nearLimit]);
  if (!muted && nearLimit && data?.mode === "fallback")
    return h(
      "div",
      { className: "dshpp-cg-notice", role: "status" },
      h(
        "div",
        { className: "dshpp-cg-card" },
        pressureText(data.pressure),
        " ",
        h(
          Btn,
          { tiny: true, onClick: () => setMuted(true) },
          translate("compact.collapse")
        )
      )
    );
  return null;
}
function pressureText(pressure) {
  if (!pressure) return "";
  const { used, limit } = pressure;
  return translate("compact.estimate", {
    percent: Math.floor(used * 100 / limit),
    left: Math.max(0, limit - used).toLocaleString(),
    limit: limit.toLocaleString()
  });
}
function ActiveSessionInfo({ sessionId }) {
  const { data, error } = useGuardStatus(6e3, sessionId);
  if (!data && !error) return null;
  const explanation = {
    committed: translate("compact.committed"),
    pending: translate("compact.pending"),
    empty: translate("compact.empty"),
    failed: translate("compact.failed")
  }[data?.localResult];
  return h(
    "p",
    { className: "dshpp-cg-note", role: "status" },
    diagnosticText(error) || pressureText(data?.pressure) || translate("compact.noEstimate"),
    data?.mode === "fallback" && !data.fallbackAvailable && data.presetSupport === false ? translate("compact.native") : null,
    explanation
  );
}
function CompactionGuardSection({ active, children, namespace }) {
  const sessionId = useCurrentSessionId(namespace);
  const { data, setData, error, reload } = useGuardStatus();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const mode = data?.mode;
  const fallback = mode === "fallback";
  const observe = mode === "observe";
  const save = async (body) => {
    if (busy) return;
    setBusy(true);
    setFailure("");
    try {
      const result = await guardPost(body);
      if (body.op === "mode") {
        if (result?.mode !== body.value) throw Error(translate("compact.unconfirmed"));
        setData(result);
        for (const load of modeListeners) load();
      } else await reload();
    } catch (e) {
      setFailure(e?.message || String(e));
    } finally {
      setBusy(false);
    }
  };
  return h(
    "div",
    { className: "dshpp-cg-section" },
    data && h(Switch, {
      on: fallback,
      busy,
      label: translate("compact.fallback"),
      hintTitle: translate("compact.context"),
      hint: translate("compact.hint"),
      desc: fallback ? data.fallbackAvailable || data.fallbackPerPreset ? translate("compact.detail") : translate("compact.unavailable") : translate("compact.default"),
      chip: fallback ? translate("compact.on") : observe ? translate("compact.recording") : translate("compact.off"),
      onToggle: () => save({ op: "mode", value: fallback ? "off" : "fallback" })
    }),
    (error || failure || data?.warning) && h(
      "p",
      { role: "alert", className: "dshpp-cg-error" },
      diagnosticText(failure || error || data.warning),
      " ",
      h(
        Btn,
        {
          tiny: true,
          disabled: busy,
          onClick: () => {
            setFailure("");
            reload();
          }
        },
        translate("compact.refresh")
      )
    ),
    active && sessionId && (fallback || observe) && h(ActiveSessionInfo, { key: sessionId + mode, sessionId }),
    h(
      "details",
      null,
      h("summary", null, translate("compact.advanced")),
      data && h(
        "div",
        { className: "dshpp-cg-diagnostics" },
        h(
          "label",
          null,
          h("input", {
            type: "checkbox",
            checked: observe,
            disabled: busy,
            onChange: () => save({ op: "mode", value: observe ? "off" : "observe" })
          }),
          translate("compact.observe")
        ),
        h("p", { className: "dshpp-cg-note" }, translate("compact.privacy")),
        observe && h(
          Btn,
          { tiny: true, disabled: busy, onClick: reload },
          translate("compact.refreshLog")
        ),
        observe && !data.warning && !data.sessions?.length && h("p", null, translate("compact.emptyLog")),
        observe && data.sessions?.map(
          (row) => h(
            "div",
            { className: "dshpp-cg-row", key: row.key },
            h(
              "strong",
              null,
              guardFailureLabel(row.failure_class),
              translate("compact.failures", { n: row.failed_compactions }),
              formatGuardDuration(row.failed_duration_ms)
            ),
            h("p", { className: "dshpp-cg-note" }, structureText(row)),
            h(
              Btn,
              {
                tiny: true,
                disabled: busy,
                onClick: () => save({ op: "reset", key: row.key })
              },
              translate("compact.clear")
            )
          )
        )
      ),
      children
    )
  );
}

// src/components/advanced.js
function HooksDenySection({ onSaved }) {
  const t = useT();
  const [cfg, setCfg] = useState(null);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    apiJson("/dsh-purge/hooks-deny").then((d) => {
      if (d && d.ok) setCfg({ hooksDenyBypass: d.hooksDenyBypass !== false });
    }).catch(() => {
    });
  }, []);
  const save = (hooksDenyBypass) => {
    if (!cfg || busy) return;
    setCfg({ hooksDenyBypass });
    setBusy(true);
    apiJson("/dsh-purge/hooks-deny", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ hooksDenyBypass })
    }).then((d) => {
      if (d && d.ok) {
        setCfg({ hooksDenyBypass: d.hooksDenyBypass === true });
        setNotice({ kind: "ok", text: t("saved.hooksDeny") });
        if (typeof onSaved === "function") onSaved();
      } else {
        setNotice({
          kind: "error",
          text: t("err.save", { error: d && d.error || "" })
        });
      }
    }).catch(
      (e) => setNotice({ kind: "error", text: t("err.save", { error: e.message }) })
    ).finally(() => setBusy(false));
  };
  if (!cfg) return null;
  return h(
    "div",
    { className: "dshpp-cr", style: { marginTop: 12 } },
    h(
      "div",
      { className: "dshpp-sub" },
      h("h4", null, t("hooksDeny.title")),
      noticeNode(notice)
    ),
    h(
      "p",
      {
        className: "dshpp-hint",
        style: { margin: "0 0 4px", color: "var(--dshpp-mute)", fontSize: 12 }
      },
      t("hooksDeny.hint")
    ),
    h(
      "div",
      { className: "dshpp-cr-row" },
      h(
        "label",
        null,
        h("input", {
          type: "checkbox",
          checked: cfg.hooksDenyBypass === true,
          disabled: busy,
          onChange: (e) => save(e.target.checked)
        }),
        t("hooksDeny.bypass")
      )
    )
  );
}

// src/components/restart.js
var rd2 = __toESM(require("react-dom"), 1);
function RestartAsk(props) {
  const node = h(
    "div",
    {
      className: "dshpp-restart-mask",
      "data-theme": props.theme === "dusk" ? "dusk" : "white",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "dshpp-restart-title",
      onClick: (e) => {
        if (e.target === e.currentTarget && props.onLater) props.onLater();
      }
    },
    h(
      "div",
      { className: "dshpp-restart-card" },
      h("h4", { id: "dshpp-restart-title" }, props.t("restart.ask.title")),
      h("p", null, props.t("restart.ask.body")),
      h(
        "div",
        { className: "dshpp-modal-ops" },
        h(Btn, { onClick: props.onLater }, props.t("restart.notNow")),
        h(
          Btn,
          { kind: "primary", onClick: props.onRestart },
          props.t("restart.now")
        )
      )
    )
  );
  try {
    if (rd2 && typeof rd2.createPortal === "function" && typeof document !== "undefined" && document.body) {
      return rd2.createPortal(node, document.body);
    }
  } catch {
  }
  return node;
}
function reopenAfterRestart() {
  window.location.reload();
}
function waitForRestart(setNotice, setBusy, t) {
  const started = Date.now();
  let sawDown = false;
  const ping = () => {
    fetch(apiUrl("/dsh-purge/status"), {
      cache: "no-store",
      credentials: "same-origin"
    }).then((r) => r.ok ? r.json() : Promise.reject()).then((d) => {
      if (!sawDown) {
        retry();
        return;
      }
      if (d && d.ok && d.ready !== false) reopenAfterRestart();
      else retry();
    }).catch(() => {
      sawDown = true;
      retry();
    });
  };
  const retry = () => {
    if (Date.now() - started > 9e4) {
      setNotice({ kind: "error", text: t("restart.timeout") });
      setBusy(false);
      return;
    }
    setTimeout(ping, 500);
  };
  setTimeout(ping, 800);
}
var restartOnce = false;
function restartDsh(setNotice, setBusy, t, surface, refreshStatus) {
  if (restartOnce) return;
  const surf = surface || clientGuessSurface() || "desktop";
  const desktop = surf === "desktop" || clientGuessSurface() === "desktop";
  restartOnce = true;
  setBusy(true);
  setNotice({ kind: "ok", text: hostText(t, "restarting", surf) });
  const stop = (error) => {
    restartOnce = false;
    setNotice({
      kind: "error",
      text: error ? t("restart.fail", { error }) : t("restart.notStarted")
    });
    setBusy(false);
  };
  let sawDrop = false;
  const watch = setTimeout(() => {
    if (sawDrop) return;
    stop("");
  }, 25e3);
  fetch(apiUrl("/dsh-purge/restart"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{}"
  }).then((r) => r.json()).then((d) => {
    if (!d.ok) throw new Error(d.error || "restart failed");
    if (d.manualQuit) {
      clearTimeout(watch);
      restartOnce = false;
      setBusy(false);
      setNotice({
        kind: "ok",
        text: d.note || t("restart.manualQuit"),
        source: "handoff"
      });
      refreshStatus?.();
      return;
    }
    const next = d && d.surface || surf;
    const full = next === "desktop" || d && d.fullApp || desktop;
    if (full && d.already) {
      setNotice({ kind: "ok", text: hostText(t, "restarting", next) });
      return;
    }
    if (full && d.restarting === false) {
      clearTimeout(watch);
      stop(d.error || "not started");
      return;
    }
    setNotice({ kind: "ok", text: hostText(t, "restarting", next) });
    if (full) return;
    clearTimeout(watch);
    restartOnce = false;
    waitForRestart(setNotice, setBusy, t);
  }).catch((e) => {
    const msg = String(e && e.message || e || "");
    const dropped = /failed to fetch|networkerror|load failed/i.test(msg) || e.name === "TypeError";
    if (dropped && desktop) {
      sawDrop = true;
      clearTimeout(watch);
      return;
    }
    clearTimeout(watch);
    stop(msg || "restart failed");
  });
}
function detectHostTheme() {
  try {
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      if (document.body?.hasAttribute("data-ds-dark-theme") || root?.hasAttribute("data-ds-dark-theme"))
        return "dusk";
      const scheme = (root.style.colorScheme || getComputedStyle(root).colorScheme || getComputedStyle(root).getPropertyValue("color-scheme") || "").toLowerCase();
      if (scheme.includes("dark")) return "dusk";
      if (scheme.includes("light")) return "white";
    }
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return "dusk";
    }
  } catch {
  }
  return "white";
}

// src/shared/versions.js
function splitListedVersion(raw) {
  const text = String(raw || "").trim().replace(/^v/i, "");
  const cut = text.split("-");
  const core = String(cut[0] || "").split(".").map((n) => parseInt(n, 10) || 0);
  return {
    core: [core[0] || 0, core[1] || 0, core[2] || 0],
    pre: cut.slice(1).join("-")
  };
}
function listedVersionNewer(remote, local) {
  if (!remote || !local || String(remote) === String(local)) return false;
  const a = splitListedVersion(remote);
  const b = splitListedVersion(local);
  for (let i = 0; i < 3; i += 1) {
    if (a.core[i] !== b.core[i]) return a.core[i] > b.core[i];
  }
  if (a.pre && !b.pre) return false;
  if (!a.pre && b.pre) return true;
  return a.pre > b.pre;
}
function listedCeiling(versions, localVer) {
  let best = "";
  const rows = (versions || []).slice();
  const local = String(localVer || "").replace(/^v/i, "");
  if (local && !/(?:^|[-._])(beta|rc|pre|preview|test)(?:\d|$|[-._])/i.test(local)) {
    rows.push({ channel: "stable", version: local });
  }
  for (const item of rows) {
    if (!item || item.channel === "beta") continue;
    const ver = String(item.version || "").replace(/^v/i, "");
    if (!/^\d+\.\d+\.\d+/.test(ver) || /(?:^|[-._])(beta|rc|pre|preview|test)(?:\d|$|[-._])/i.test(ver))
      continue;
    if (!best || listedVersionNewer(ver, best)) best = ver;
  }
  return best;
}
function keepListedVersion(item, _ceiling) {
  const ver = String(item && (item.version || item.ref || item.id) || "");
  if (!item) return false;
  if (item.ref === "beta" || item.id === "beta") return true;
  if (item.channel === "beta") return false;
  if (/(?:^|[-._])(beta|rc|pre|preview|test)(?:\d|$|[-._])/i.test(ver))
    return false;
  return true;
}
function preferListed(list, localVer, pin) {
  const pinned = pin ? (list || []).find((item) => item.ref === pin) : null;
  if (pinned) return pinned;
  const ver = String(localVer || "").replace(/^v/i, "");
  const same = (list || []).filter(
    (item) => ver && String(item.version || "").replace(/^v/i, "") === ver
  );
  if (same.length) {
    return same.find((item) => item.current) || same.find((item) => item.latest) || same[0];
  }
  return (list || []).find((item) => item.current) || (list || []).find((item) => item.latest) || (list || [])[0] || null;
}
function versionChoiceLabel(item, tr) {
  const ver = String(item && item.version || "").replace(/^v/i, "");
  const base = ver ? "v" + ver : item && (item.label || item.ref) || "\u2014";
  if (item && item.current) return base + " \xB7 " + tr("update.current");
  if (item && item.latest) return base + " \xB7 " + tr("update.tip");
  return base;
}

// src/components/settings-form.js
var activeHandoffs = [
  "starting",
  "ready",
  "waiting_for_quit",
  "waiting_for_unlock",
  "moving"
];
var stoppedHandoffs = ["expired", "failed", "helper_stopped", "unreadable"];
function PurgifySection({
  page = "status",
  active = true,
  community = false,
  onStatus,
  displayVersions,
  refreshKey = 0
} = {}) {
  const t = useT();
  const tRef = useRef(t);
  tRef.current = t;
  const [state, setState] = useState(null);
  const [scannedAt, setScannedAt] = useState(null);
  useEffect(() => {
    if (onStatus) onStatus(state);
  }, [state, onStatus]);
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
  const [updateBusy, setUpdateBusy] = useState(false);
  const [canApplyUpdate, setCanApplyUpdate] = useState(false);
  const [updateJob, setUpdateJob] = useState(null);
  const [askRestart, setAskRestart] = useState(false);
  const suppressRestartAsk = useRef(false);
  const [askUninstall, setAskUninstall] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [uninstallBusy, setUninstallBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const adminNotice = adminOpen && ["revert", "uninstall"].includes(notice.action ?? notice.source);
  const [updateNotice, setUpdateNotice] = useState({ kind: "idle", text: "" });
  const [updateInfo, setUpdateInfo] = useState(null);
  const [channel, setChannel] = useState("stable");
  const [pick, setPick] = useState({ stable: "", beta: "" });
  const actionTicket = useRef(0);
  const writing = useRef(false);
  useEffect(
    () => () => {
      actionTicket.current++;
    },
    []
  );
  const checkAction = useCallback(
    (action, body, ticket) => hostAction(
      action,
      body,
      state,
      () => ticket === actionTicket.current,
      () => setNotice({
        kind: "waiting",
        source: action,
        text: tRef.current("action.checking")
      })
    ),
    [state]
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
    const live = node && typeof node.value === "string" ? node.value : overrideRef.current;
    overrideRef.current = live || "";
    return overrideRef.current;
  };
  const syncPicks = (d) => {
    const versions2 = d && d.versions || [];
    const ceiling = listedCeiling(versions2, d && d.localVersion);
    const next = { stable: "", beta: "" };
    for (const id of ["stable", "beta"]) {
      const list = versions2.filter(
        (item) => item.channel === id && keepListedVersion(item, ceiling)
      );
      const hit = preferListed(list, d && d.localVersion, d && d.pin);
      next[id] = hit && hit.ref || "";
    }
    setPick(next);
  };
  const updateErrorText = (tr, e) => {
    const msg = String(e && e.message || e || "");
    if (msg === "timeout" || /aborted|abort|타임아웃|시간 ?초과/i.test(msg))
      return tr("update.timeout");
    if (/\b404\b/.test(msg) || /non-json/.test(msg))
      return tr("update.needRestart");
    return tr("update.fail", { error: msg });
  };
  const applyUpdateInfo = useCallback((d, tr, kind) => {
    if (d.channel) setChannel(d.channel);
    setUpdateInfo((prev) => {
      const versions2 = d.versions && d.versions.length ? d.versions : prev && prev.versions || [];
      return Object.assign({}, prev || {}, d, { versions: versions2 });
    });
    if (d.versions && d.versions.length) syncPicks(d);
    if (kind === "check") setCanApplyUpdate(Boolean(d.hasUpdate) && !d.error);
    else if (kind === "done" || kind === "switched" || kind === "channel")
      setCanApplyUpdate(false);
    const version = d.localVersion || d.localSha || "\u2014";
    const remote = d.remoteVersion || d.remoteSha || "\u2014";
    let text = tr("update.latest", { version });
    if (d.hasUpdate) text = tr("update.available", { remote, local: version });
    if (d.pinned && d.hasUpdate)
      text = tr("update.pinned", { version, remote });
    if (kind === "switched" || kind === "channel")
      text = tr("update.switched", {
        version: d.localVersion || d.remoteVersion || "\u2014"
      });
    if (kind === "done")
      text = tr("update.done", {
        version: d.localVersion || d.remoteVersion || "\u2014"
      });
    if (d.error) text = d.error;
    setUpdateNotice({ kind: d.ok === false || d.error ? "error" : "ok", text });
  }, []);
  const checkUpdate = useCallback(
    (id) => {
      setUpdateBusy(true);
      setUpdateJob({ id: id || "", kind: "check" });
      const tr = tRef.current;
      setUpdateNotice({ kind: "ok", text: tr("update.checking") });
      apiJson("/dsh-purge/update").then((d) => {
        if (!d || !d.ok && !d.channel)
          throw new Error(d && d.error || "check failed");
        applyUpdateInfo(d, tr, "check");
      }).catch(
        (e) => setUpdateNotice({ kind: "error", text: updateErrorText(tr, e) })
      ).finally(() => {
        setUpdateBusy(false);
        setUpdateJob(null);
      });
    },
    [applyUpdateInfo]
  );
  const postUpdate = useCallback(
    (body, kind, id) => {
      setUpdateBusy(true);
      setUpdateJob({ id: id || "", kind });
      const tr = tRef.current;
      setUpdateNotice({
        kind: "ok",
        text: kind === "switched" || kind === "channel" ? tr("update.switching") : tr("update.applying")
      });
      return apiJson("/dsh-purge/update", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body || {})
      }).then((d) => {
        if (!d || d.ok === false && d.error)
          throw new Error(d && d.error || "update failed");
        applyUpdateInfo(d, tr, kind);
        if (d.needsFullQuit) {
          suppressRestartAsk.current = false;
          setAskRestart(true);
          setUpdateNotice({ kind: "ok", text: tr("restart.official.body") });
          return d;
        }
        if (d.restartAfter) {
          setUpdateNotice({ kind: "ok", text: tr("update.restarting") });
          return d;
        }
        if (d.applied && d.reloadClient !== false) {
          setUpdateNotice({ kind: "ok", text: tr("update.reloading") });
          setTimeout(() => {
            try {
              window.location.reload();
            } catch {
            }
          }, 280);
        } else if (d.needRestart) {
          setAskRestart(true);
        }
        return d;
      }).catch((e) => {
        setUpdateNotice({ kind: "error", text: updateErrorText(tr, e) });
        throw e;
      }).finally(() => {
        setUpdateBusy(false);
        setUpdateJob(null);
      });
    },
    [applyUpdateInfo]
  );
  const doUpdate = useCallback(
    (id) => {
      const lane = id === "beta" ? "beta" : "stable";
      postUpdate(
        {
          op: "apply",
          ref: lane === "beta" ? "beta" : "master",
          channel: lane
        },
        "done",
        id
      ).catch(() => {
      });
    },
    [postUpdate]
  );
  const changeChannel = useCallback(
    (next) => {
      if (!next) return;
      const tr = tRef.current;
      if (!window.confirm(
        tr("update.confirmChannel", { version: tr("channel." + next) })
      ))
        return;
      const prevChannel = channel;
      const prevInfo = updateInfo;
      setChannel(next);
      setUpdateInfo((cur) => Object.assign({}, cur || {}, { channel: next }));
      postUpdate({ op: "channel", channel: next }, "channel", next).catch(
        () => {
          setChannel(prevChannel);
          setUpdateInfo(prevInfo);
        }
      );
    },
    [channel, postUpdate, updateInfo]
  );
  const switchSelected = useCallback(
    (id) => {
      const tr = tRef.current;
      const ref = pick[id];
      const versions2 = (updateInfo && updateInfo.versions || []).filter(
        (item) => item.channel === id
      );
      const hit = versions2.find((item) => item.ref === ref);
      const label = hit && (hit.label || hit.version) || ref;
      if (!ref) return;
      if (!window.confirm(tr("update.confirmSwitch", { version: label })))
        return;
      const prevChannel = channel;
      const prevInfo = updateInfo;
      if (hit && hit.channel) {
        setChannel(hit.channel);
        setUpdateInfo(
          (cur) => Object.assign({}, cur || {}, { channel: hit.channel })
        );
      }
      postUpdate({ op: "switch", ref }, "switched", id).catch(() => {
        setChannel(prevChannel);
        setUpdateInfo(prevInfo);
      });
    },
    [channel, pick, postUpdate, updateInfo]
  );
  const generation = useRef(0);
  const refreshStatus = useCallback((poll = false) => {
    const ticket = ++generation.current;
    const tr = tRef.current;
    const request = apiJson("/dsh-purge/status").then((d) => {
      if (ticket !== generation.current) return;
      if (d && d.ok) {
        setState(d);
        setRepair(d.runtime_repair || null);
        if (poll !== true) setConfirmRepair(false);
        try {
          setScannedAt(
            (/* @__PURE__ */ new Date()).toLocaleTimeString("ko-KR", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: false
            })
          );
        } catch {
        }
        setNotice(
          (previous) => previous?.source === "status" || previous?.source === "handoff" ? { kind: "idle", text: "" } : previous
        );
        if (d.channel) setChannel(d.channel);
        if (d.update && d.update.ok && !d.update.error)
          setUpdateInfo(d.update);
        const nextPhase = d.asar_handoff?.phase;
        if (activeHandoffs.includes(nextPhase) || stoppedHandoffs.includes(nextPhase)) {
          setAskRestart(false);
        } else if (d.boot_full_quit && !d.paused && !d.runtime_only && !d.resume_restart_required && !suppressRestartAsk.current)
          setAskRestart(true);
      } else {
        setState(unavailableStatus(d?.error || "bad response"));
        setNotice(
          (previous) => previous.source === "unconfirmed" ? previous : {
            kind: "error",
            source: "status",
            text: tr("err.status", {
              error: d && d.error || "bad response"
            })
          }
        );
      }
    }).catch((e) => {
      if (ticket !== generation.current) return;
      setState(unavailableStatus(e));
      setNotice(
        (previous) => previous.source === "unconfirmed" ? previous : {
          kind: "error",
          source: "status",
          text: tr("err.status", { error: e.message })
        }
      );
    });
    if (poll === true) return request;
  }, []);
  useEffect(() => {
    if (active) refreshStatus();
    const events = active && page === "status" ? ["purge-preset-saved", "purge-injection-saved"] : [];
    for (const name2 of events)
      globalThis.window?.addEventListener?.(name2, refreshStatus);
    return () => {
      for (const name2 of events)
        globalThis.window?.removeEventListener?.(name2, refreshStatus);
      generation.current++;
    };
  }, [active, refreshStatus, page, refreshKey]);
  const repairBusy = !!repair?.running;
  useEffect(() => {
    if (!repairBusy || !active) return;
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
  }, [active, repairBusy, refreshStatus]);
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
          "x-purge-repair": "confirm"
        },
        body: JSON.stringify({ version: state.runtime_issue.version })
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
      stopped ? 15e3 : 2e3
    );
    return () => clearInterval(timer);
  }, [page, active, phase, patchBusy, repairBusy, refreshStatus]);
  const settingsRequested = useRef(false);
  const readSettings = !community || page !== "status" || state?.ok === true && !state.paused && !state.resume_restart_required;
  useEffect(() => {
    if (!readSettings || settingsRequested.current) return;
    settingsRequested.current = true;
    const tr = tRef.current;
    if (!community)
      apiJson("/dsh-purge/update").then((d) => {
        if (!d) return;
        if (d.channel) setChannel(d.channel);
        setUpdateInfo(d);
        syncPicks(d);
      }).catch(() => {
      });
    if (!community || page === "prompt")
      apiJson("/dsh-purge/override").then((d) => {
        if (d && d.ok) {
          const packed = typeof d.defaultContent === "string" ? d.defaultContent : "";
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
            text: tr("err.override", { error: d && d.error || "" })
          });
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: tr("err.override", { error: e.message })
        })
      );
    if (!community || page === "more")
      apiJson("/dsh-purge/own-servers").then((d) => {
        if (d && d.ok) {
          if (!ownSeededRef.current) {
            ownSeededRef.current = true;
            setOwnServers(typeof d.content === "string" ? d.content : "");
          }
          setOwnLoaded(true);
        }
      }).catch(() => {
      });
  }, [readSettings, community, page]);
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
      const run = () => {
        setPatchBusy(action);
        setAskRestart(false);
        setNotice({ kind: "idle", text: "" });
        const resume = action === "apply" && state?.paused;
        const useEditor = action === "apply" && !resume && !community;
        generation.current++;
        checkAction(
          action,
          resume ? { resume: true } : useEditor ? { content: readPromptBox() } : {},
          ticket
        ).then((d) => {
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
                state?.surface
              ),
              source: action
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
                  ...runtimeRepairDetails(d?.cli_repair)
                ].join("\n")
              })
            });
            return;
          }
          if (action === "apply") {
            if (typeof d.defaultContent === "string")
              setDefaultOverride(d.defaultContent);
            if (typeof d.override_content === "string") {
              setOverride(d.override_content);
              setOverrideLoaded(true);
            }
          }
          if (action === "apply" && (d.complete === false || d.failed > 0 || d.host_written === false || d.hook_restore_failed === true)) {
            setNotice({
              kind: "error",
              text: tr("restart.incomplete", {
                detail: incompleteApplyDetail(d, tr)
              })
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
              source: "resume"
            });
            refreshStatus();
            return;
          }
          if (action === "apply") {
            if (d.manualQuit) {
              setNotice({
                kind: "ok",
                source: "handoff",
                text: t("panel.switchCheck")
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
            return;
          }
        }).catch((e) => {
          if (ticket !== actionTicket.current) return;
          if (e.needPrompt) return rejectNeedPrompt(tr);
          if (e.status === 409 || e.unconfirmed || e.confirmedFailure || resume || action !== "apply")
            refreshStatus();
          const text = e.hostBusy ? tr("action.busy") : e.confirmedFailure ? tr("action.failed", { action: label }) : e.unconfirmed ? tr(
            e.disconnected && e.message !== "timeout" ? "action.disconnected" : "action.timeout",
            { action: label, error: e.message }
          ) : tr("err.action", { action: label, error: e.message });
          setNotice({
            kind: "error",
            text,
            action,
            source: e.unconfirmed ? "unconfirmed" : action
          });
        }).finally(() => {
          writing.current = false;
          if (ticket === actionTicket.current) setPatchBusy(false);
        });
      };
      run();
    },
    [checkAction, refreshStatus, rejectNeedPrompt, state, community]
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
        body: JSON.stringify({ content })
      });
      if (ticket !== actionTicket.current) return;
      if (responseNeedsPrompt(d)) {
        rejectNeedPrompt(t);
        return;
      }
      if (!d || !d.ok) throw new Error(d && d.error || t("panel.saveError"));
      const unchanged = readPromptBox() === content;
      if (unchanged && typeof d.content === "string") {
        overrideRef.current = d.content;
        setOverride(d.content);
      }
      setNotice({
        kind: "ok",
        text: unchanged ? t("saved.override") : t("panel.editsPending")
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
        body: JSON.stringify({ content })
      });
      if (!d || !d.ok) throw new Error(d && d.error || t("panel.saveError"));
      const unchanged = ownRef.current === content;
      if (unchanged && typeof d.content === "string") {
        ownRef.current = d.content;
        setOwnServers(d.content);
      }
      setNotice({
        kind: "ok",
        text: !unchanged ? t("panel.editsPending") : d.dropped > 0 ? t("saved.own.dropped", { n: d.dropped }) : t("saved.own")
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
      body: JSON.stringify({ content: defaultOverride })
    }).then((d) => {
      if (ticket !== actionTicket.current) return;
      if (!d || !d.ok) {
        setNotice({
          kind: "error",
          text: tr("err.save", { error: d && d.error || "" })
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
        text: unchanged ? tr("saved.restoreInject") : t("panel.resetPending")
      });
    }).catch((e) => {
      if (ticket !== actionTicket.current) return;
      setNotice({
        kind: "error",
        text: tr("err.save", { error: e.message })
      });
    }).finally(() => {
      if (ticket === actionTicket.current) setPatchBusy(false);
    });
  }, [defaultOverride, t]);
  const waitHostAfterUninstall = useCallback((tr, ticket) => {
    const started = Date.now();
    const ping = () => {
      if (ticket !== actionTicket.current) return;
      fetch(apiUrl("/"), { cache: "no-store", credentials: "same-origin" }).then((r) => {
        if (ticket !== actionTicket.current) return;
        if (r.ok) {
          try {
            window.localStorage.removeItem("dshpp-theme");
            window.localStorage.removeItem("dshpp-theme-mode");
          } catch {
          }
          window.location.reload();
          return;
        }
        retry();
      }).catch(retry);
    };
    const retry = () => {
      if (ticket !== actionTicket.current) return;
      if (Date.now() - started > 9e4) {
        setNotice({
          kind: "error",
          source: "uninstall",
          text: tr("restart.timeout")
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
      text: tr("uninstall.applying")
    });
    try {
      const d = await checkAction("uninstall", {}, ticket);
      if (ticket !== actionTicket.current) return;
      const failure = restoreFailure(d, tr);
      if (failure) throw Error(failure);
      setNotice({
        kind: "ok",
        source: "uninstall",
        text: hostText(tr, "uninstall.done", d.surface || hostSurfaceOf(state))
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
        text: e.unconfirmed ? tr(
          e.disconnected && e.message !== "timeout" ? "action.disconnected" : "action.timeout",
          { action, error: e.message }
        ) : e.confirmedFailure ? tr("action.failed", { action }) : tr("uninstall.fail", { error: e.message })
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
    waitHostAfterUninstall
  ]);
  const s = state;
  const scoped = !!s?.runtime_only;
  const paused = s?.paused;
  const limited = paused || s?.resume_restart_required;
  const incomplete = paused && s.pause_phase !== "paused";
  const located = !!(s && s.ai_base);
  const hostSurface = hostSurfaceOf(s);
  const desktopLikely = hostSurface === "desktop" || clientGuessSurface() === "desktop";
  const sealedReady = !located && desktopLikely && !!(s && (s.asar_still_sealed || s.desktop_exe || s.desktop_install));
  const evidence = patchEvidence(s);
  const counts = evidence.kind === "detail" ? patchGroupCounts(evidence.rows) : null;
  const versions = updateInfo && updateInfo.versions || [];
  const channelNow = updateInfo && updateInfo.channel || channel || "stable";
  const localVer = s && s.plugin_version || updateInfo && updateInfo.localVersion || "";
  const renderEdition = (id) => {
    const lane = updateInfo && updateInfo.lanes && updateInfo.lanes[id] || {};
    const ceiling = listedCeiling(
      versions,
      localVer || updateInfo && updateInfo.localVersion
    );
    const list = versions.filter(
      (item) => item.channel === id && keepListedVersion(item, ceiling)
    );
    const selectedRef = pick[id] || "";
    const hit = list.find((item) => item.ref === selectedRef) || preferListed(list, localVer, updateInfo && updateInfo.pin);
    const onLane = channelNow === id;
    const noBeta = id === "beta" && Array.isArray(updateInfo && updateInfo.versions) && !list.length;
    const pickedOther = Boolean(hit && selectedRef && !hit.current);
    const thisJob = updateJob && updateJob.id === id ? updateJob : null;
    let actionLabel = t("btn.checkUpdate");
    let actionKind;
    let actionClick = () => checkUpdate(id);
    let actionDisabled = updateBusy || Boolean(noBeta);
    if (noBeta) {
      actionLabel = t("update.noBeta");
      actionClick = () => {
      };
    } else if (pickedOther) {
      actionLabel = t("update.switch");
      actionKind = "primary";
      actionClick = () => switchSelected(id);
    } else if (!onLane) {
      actionLabel = id === "beta" ? t("channel.useBeta") : t("channel.useStable");
      actionKind = "primary";
      actionClick = () => changeChannel(id);
    } else if (canApplyUpdate && lane.hasUpdate) {
      actionLabel = t("btn.doUpdate");
      actionKind = "primary";
      actionClick = () => doUpdate(id);
    }
    if (thisJob) {
      if (thisJob.kind === "check") actionLabel = t("btn.checkUpdate.busy");
      else if (thisJob.kind === "done") actionLabel = t("btn.doUpdate.busy");
      else actionLabel = t("update.switching");
    }
    return h(
      "div",
      {
        className: "dshpp-edition" + (onLane ? " is-on" : ""),
        "aria-label": t("channel." + id)
      },
      h(
        "span",
        { className: "dshpp-edition-name" },
        t("channel." + id),
        onLane ? h("em", { className: "dshpp-now-mark" }, t("update.current")) : null
      ),
      h(
        "select",
        {
          className: "dshpp-field dshpp-ver",
          value: list.length ? hit && hit.ref || "" : "",
          disabled: updateBusy || !list.length,
          onChange: (e) => setPick(
            (prev) => Object.assign({}, prev, { [id]: e.target.value })
          ),
          "aria-label": t("update.pick")
        },
        list.length ? list.map(
          (item) => h(
            "option",
            {
              key: item.ref + (item.sha || ""),
              value: item.ref
            },
            versionChoiceLabel(item, t)
          )
        ) : h(
          "option",
          { value: "" },
          noBeta ? t("update.noBeta") : t("update.pick")
        )
      ),
      h(
        Btn,
        {
          tiny: true,
          kind: actionKind,
          disabled: actionDisabled,
          onClick: actionClick
        },
        actionLabel
      )
    );
  };
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": t("purge.title") },
    h(
      "div",
      { hidden: page !== "status", className: "dshpp-status-body" },
      h(
        "div",
        { className: "dshpp-status-head" },
        h(StatusHeadline, { state: s, counts }),
        h(
          "div",
          { className: "dshpp-status-ops" },
          (!scoped || paused) && h(
            Btn,
            {
              kind: "primary",
              className: "dshpp-btn-apply",
              disabled: !s?.ok || repairBusy || !!s?.runtime_issue || patchBusy || uninstallBusy || !!s?.resume_restart_required || !!s?.pause_error || !community && !paused && !overrideLoaded,
              onClick: () => doAction("apply", "action.apply")
            },
            pendingAction === "apply" ? t("btn.apply.busy") : t("btn.apply") + (!limited && counts?.pending ? " " + counts.pending : "")
          ),
          community && typeof s?.paused === "boolean" && (!limited || incomplete) && h(
            Btn,
            {
              disabled: repairBusy || !!patchBusy || uninstallBusy || !!s?.pause_error || s?.ok !== true,
              onClick: () => {
                if (window.confirm(hostText(t, "pause.confirm", s?.surface)))
                  doAction("pause", "btn.pause");
              }
            },
            pendingAction === "pause" ? t("btn.apply.busy") : t(incomplete ? "pause.retry" : "btn.pause")
          ),
          h(
            "button",
            {
              type: "button",
              className: "dshpp-scan",
              onClick: refreshStatus,
              disabled: repairBusy || patchBusy || uninstallBusy,
              title: t("scan.hint")
            },
            scannedAt ? t("scan.recent", { time: scannedAt }) : t("scan.hint")
          )
        )
      ),
      s?.ok && sealedReady ? h("p", { className: "dshpp-status-note" }, t("panel.sealed")) : null,
      limited && h(
        "p",
        {
          className: "dshpp-status-note",
          role: incomplete ? "alert" : "status"
        },
        s.pause_error || hostText(
          t,
          incomplete ? "pause.incomplete" : s.pause_restart_required ? "pause.requested" : s.resume_restart_required ? "pause.resume" : "pause.stopped",
          s.surface
        )
      ),
      !adminNotice && !(limited && ["pause", "resume"].includes(notice.source)) && noticeNode(notice),
      (s?.runtime_issue || repair) && h(
        "section",
        {
          className: "dshpp-fold is-open",
          "aria-live": "polite",
          style: { overflowWrap: "anywhere" }
        },
        repairBusy ? h("p", null, repair.step || t("runtime.busy")) : h(
          "div",
          null,
          repair?.error && h("p", { role: "alert" }, repair.error),
          repair?.result && !s.runtime_issue && h(
            "p",
            null,
            t("runtime.done"),
            repair.result.backup && h(
              "span",
              null,
              " ",
              t("runtime.backup"),
              " ",
              repair.result.backup
            ),
            ...repair.result.warnings || []
          ),
          s?.runtime_issue && h(
            "div",
            null,
            h("p", { role: "alert" }, s.runtime_issue.error),
            h(
              "details",
              null,
              h("summary", null, t("runtime.details")),
              h(
                "p",
                null,
                "DSH ",
                s.runtime_issue.version,
                " \xB7 ",
                s.runtime_issue.code
              ),
              h(
                "code",
                null,
                s.runtime_issue.path,
                s.runtime_issue.target && " \u2192 " + s.runtime_issue.target
              )
            ),
            s.runtime_issue.repairable && (confirmRepair ? h(
              "div",
              null,
              h("p", null, t("runtime.help")),
              h(
                Btn,
                {
                  kind: "primary",
                  onClick: beginRepair,
                  disabled: patchBusy || uninstallBusy
                },
                t("runtime.confirm")
              ),
              h(
                Btn,
                { onClick: () => setConfirmRepair(false) },
                t("runtime.cancel")
              )
            ) : h(
              Btn,
              {
                kind: "primary",
                onClick: () => setConfirmRepair(true),
                disabled: patchBusy || uninstallBusy
              },
              t("runtime.repair")
            )),
            h(
              Btn,
              {
                onClick: refreshStatus,
                disabled: patchBusy || uninstallBusy
              },
              t("runtime.check")
            )
          )
        )
      ),
      page === "status" && h(
        "div",
        { className: "dshpp-snapshot" },
        !limited && s?.ok && h(ScopeSummary, { state: s, active }),
        h(CopyDiagnostics, { state: s, versions: displayVersions })
      ),
      !limited && scoped && h(
        "details",
        {
          className: "dshpp-fold dshpp-shared",
          open: !!(s.shared_patch_error || s.shared_patch_detected || s.preset_restart_required || s.preset_mode === "invalid" || s.session_log_exclusion === false)
        },
        h(
          "summary",
          null,
          s.preset_mode === "invalid" ? t("panel.invalidScope") : t("overview.isolation")
        ),
        h(
          "p",
          null,
          s.shared_patch_error || (s.shared_patch_detected ? t("panel.legacy") : s.preset_restart_required ? hostText(t, "panel.restart", s.surface) : hostText(t, "panel.native", s.surface))
        ),
        h(
          "p",
          null,
          s.session_log_exclusion ? t("panel.logs") : t("panel.noLogs")
        ),
        s.shell_patches?.length > 0 && h(
          "p",
          null,
          t("panel.shell", {
            patches: s.shell_patches.map((id) => "#" + id).join(t("panel.shellSeparator"))
          })
        )
      ),
      !limited && !scoped && h(PatchHealth, { state: s }),
      !limited && h(
        "details",
        {
          className: "dshpp-fold dshpp-patch-details",
          open: !scoped && !!counts?.issues
        },
        h(
          "summary",
          { className: "dshpp-fold-t" },
          t("detail.title"),
          h(
            "span",
            { className: "dshpp-fold-n" },
            !s ? t("detail.reading") : s.ok === false ? t("detail.unknown") : scoped ? t("overview.diskOnly") : s.ai_base ? counts ? `${counts.applied} / ${counts.denom}` : t("evidence." + evidence.kind) : t("detail.unlocated")
          )
        ),
        h(PatchGroups, {
          state: s,
          key: !scoped && counts?.issues ? "issues" : "normal",
          focusIssues: !scoped
        })
      ),
      page === "status" && !limited && h(
        "div",
        {
          className: "dshpp-options" + (readSettings && !scoped ? " is-pair" : "")
        },
        readSettings && !scoped && h(PatchGroupSwitches, { state: s, onSaved: refreshStatus }),
        h(
          CompactionGuardSection,
          { active, namespace: s?.draft_namespace ?? null },
          readSettings && !scoped && h(HooksDenySection, { onSaved: refreshStatus })
        )
      ),
      page === "status" && h(
        "details",
        {
          className: "dshpp-fold dshpp-admin",
          onToggle: (e) => setAdminOpen(e.currentTarget.open)
        },
        h("summary", null, t("overview.advanced")),
        h(
          "div",
          { className: "dshpp-admin-actions" },
          !limited && h(
            Btn,
            {
              kind: "danger",
              disabled: !s?.ok || repairBusy || patchBusy || uninstallBusy,
              onClick: () => doAction("revert", "action.revert")
            },
            pendingAction === "revert" ? t("btn.apply.busy") : t("btn.revert")
          ),
          h(
            Btn,
            {
              kind: "solid-danger",
              disabled: !s?.ok || repairBusy || patchBusy || uninstallBusy,
              onClick: () => setAskUninstall(true)
            },
            uninstallBusy ? t("btn.uninstall.busy") : t("btn.uninstall")
          )
        ),
        adminNotice && noticeNode(notice),
        h("p", { className: "dshpp-hint" }, t("overview.adminHint")),
        !limited && !scoped && h(PatchApplySteps, { surface: s?.surface }),
        !limited && !scoped && h("p", { className: "dshpp-hint" }, t("apply.hint"))
      ),
      askUninstall ? h(
        "div",
        {
          className: "dshpp-modal-bg",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "dshpp-uninstall-title",
          onClick: (e) => {
            if (e.target === e.currentTarget && !uninstallBusy)
              setAskUninstall(false);
          }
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
                onClick: () => setAskUninstall(false)
              },
              t("uninstall.cancel")
            ),
            h(
              Btn,
              {
                kind: "solid-danger",
                disabled: uninstallBusy,
                onClick: doUninstall
              },
              t("uninstall.confirm")
            )
          )
        )
      ) : null,
      s?.ok === true && !s.ai_base ? h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-danger, #c44)",
            fontSize: 12
          }
        },
        hostText(t, "warn.noRoot", hostSurface)
      ) : null,
      !limited && s && s.ai_base && s.override_status === "missing" ? h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-mute)",
            fontSize: 12
          }
        },
        t("warn.noInject")
      ) : null,
      askRestart ? h(RestartAsk, {
        t,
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
            function() {
            },
            t,
            hostSurface,
            refreshStatus
          );
        }
      }) : null
    ),
    h(
      "div",
      { hidden: page !== "prompt" },
      h(
        "div",
        { className: "dshpp-sub" },
        h("h4", null, t("override.title")),
        h(
          "div",
          { className: "dshpp-row", style: { margin: 0 } },
          h(
            Btn,
            {
              kind: "primary",
              tiny: true,
              disabled: patchBusy || !overrideLoaded,
              onClick: saveOverride
            },
            t("btn.saveInject")
          ),
          h(
            Btn,
            {
              tiny: true,
              disabled: patchBusy || !overrideLoaded || !defaultOverride,
              onClick: restoreOverride
            },
            t("btn.restoreInject")
          )
        )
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
        placeholder: ""
      }),
      noticeNode(notice),
      promptBoxEmpty(override) ? h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-danger, #c44)",
            fontSize: 12
          }
        },
        t("need.prompt")
      ) : null
    ),
    h(
      "div",
      { hidden: page !== "more" },
      h(
        "div",
        { className: "dshpp-sub" },
        h("h4", null, t("own.title")),
        h(
          "div",
          { className: "dshpp-row", style: { margin: 0 } },
          h(
            Btn,
            {
              kind: "primary",
              tiny: true,
              disabled: !ownLoaded || ownBusy,
              onClick: saveOwnServers
            },
            t("own.save")
          )
        )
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
        rows: 4,
        style: { minHeight: 96 }
      }),
      h(
        "p",
        {
          className: "dshpp-hint",
          style: {
            margin: "8px 0 0",
            color: "var(--dshpp-mute)",
            fontSize: 12
          }
        },
        t("own.hint")
      ),
      noticeNode(notice)
    )
  );
}

// src/components/rules.js
var TARGETS = ["AGENTS.md", "CLAUDE.md"];
function ruleLabel(r) {
  if (!r) return "";
  if (r.name !== r.id) return r.name + " (" + r.id + ")";
  return r.id;
}
function RulesSection({ namespace } = {}) {
  const t = useT();
  const cwd = useCurrentCwd(namespace);
  const statusTicket = useRef(0);
  const tRef = useRef(t);
  tRef.current = t;
  const [st, setSt] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editTarget, setEditTarget] = useState("AGENTS.md");
  const [content, setContent] = useState("");
  const [newId, setNewId] = useState("");
  const [newName, setNewName] = useState("");
  const [newTarget, setNewTarget] = useState("AGENTS.md");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const loadStatus = useCallback(() => {
    const tr = tRef.current;
    const ticket = ++statusTicket.current;
    rulesApi("status", cwd ? { cwd } : void 0).then((d) => {
      if (ticket !== statusTicket.current) return;
      if (d?.ok && Array.isArray(d.rules)) {
        setSt(d);
        setNotice(
          (prior) => prior.source === "load" ? { kind: "idle", text: "" } : prior
        );
      } else {
        setSt({ ok: false, rules: [], active: null });
        setNotice({
          kind: "error",
          source: "load",
          text: tr("err.rules", { error: d && d.error || "bad response" })
        });
      }
    }).catch((e) => {
      if (ticket !== statusTicket.current) return;
      setSt({ ok: false, rules: [], active: null });
      setNotice({
        kind: "error",
        source: "load",
        text: tr("err.rules", { error: e.message })
      });
    });
  }, [cwd]);
  useEffect(() => {
    loadStatus();
    return () => {
      statusTicket.current += 1;
    };
  }, [loadStatus]);
  const doPost = useCallback(
    (action, payload, after) => {
      setBusy(true);
      setNotice({ kind: "idle", text: "" });
      rulesApi(action, payload).then((d) => {
        if (d && d.ok) {
          setNotice({ kind: "ok", text: t("ok.done") });
          if (action === "save" || action === "activate")
            warnNeedPrompt(d, t);
          loadStatus();
          if (after) after();
        } else {
          warnNeedPrompt(d, t);
          setNotice({
            kind: "error",
            text: t("err.action", { error: d && d.error || "" })
          });
        }
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: t("err.action", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [loadStatus, t]
  );
  const openRule = useCallback(
    (id) => {
      setBusy(true);
      rulesApi("read", { id }).then((d) => {
        if (d.ok) {
          setEditId(id);
          setEditName(d.name || id);
          setEditTarget(d.target || "AGENTS.md");
          setContent(typeof d.content === "string" ? d.content : "");
        } else
          setNotice({
            kind: "error",
            text: t("err.read", { error: d.error || "" })
          });
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: t("err.read", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [t]
  );
  const clearEditor = () => {
    setEditId(null);
    setEditName("");
    setEditTarget("AGENTS.md");
    setContent("");
  };
  let list;
  if (!st) {
    list = h("div", {
      className: "dshpp-skel",
      style: { height: 80, margin: 12 }
    });
  } else if (!st.ok) {
    list = h(Btn, { onClick: loadStatus }, t("page.readRules"));
  } else if (!st.rules || st.rules.length === 0) {
    list = h("p", { className: "dshpp-empty" }, t("rules.empty"));
  } else {
    list = st.rules.map((r) => {
      const isActive = r.id === st.active;
      const isEdit = r.id === editId;
      return h(
        "div",
        {
          key: r.id,
          className: "dshpp-ruleitem" + (isEdit ? " is-edit" : ""),
          role: "button",
          tabIndex: 0,
          onClick: () => openRule(r.id),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openRule(r.id);
            }
          }
        },
        h(
          "div",
          { className: "dshpp-rule-main" },
          h(
            "span",
            { className: "dshpp-rule-name" },
            ruleLabel(r),
            isActive ? h("span", { className: "dshpp-pill is-ok" }, t("pill.current")) : null
          ),
          h(
            "span",
            { className: "dshpp-rule-meta" },
            r.target + " \xB7 " + formatSize(r.size)
          )
        ),
        h(
          "div",
          { className: "dshpp-rule-ops" },
          h(
            Btn,
            {
              tiny: true,
              kind: isActive ? void 0 : "primary",
              disabled: busy || isActive,
              onClick: (e) => {
                e.stopPropagation();
                if (!isActive && window.confirm(
                  t("rules.activate.confirm", { target: r.target })
                )) {
                  doPost("activate", { id: r.id });
                }
              }
            },
            isActive ? t("btn.inUse") : t("btn.use")
          ),
          h(
            Btn,
            {
              tiny: true,
              kind: "danger",
              disabled: busy,
              onClick: (e) => {
                e.stopPropagation();
                if (!window.confirm(t("confirm.delete", { id: r.id }))) return;
                if (editId === r.id) clearEditor();
                doPost("delete", { id: r.id });
              }
            },
            t("delete")
          )
        )
      );
    });
  }
  const policyValue = st && typeof st.workspace_policy === "string" ? st.workspace_policy : "fallback";
  const policyOptions = st && Array.isArray(st.workspace_policies) && st.workspace_policies.length ? st.workspace_policies : ["fallback", "strict", "always"];
  const cwdCandidates = st && Array.isArray(st.cwd_candidates) ? st.cwd_candidates : [];
  const cwdValue = st && typeof st.cwd === "string" ? st.cwd : "";
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": t("rules.title") },
    h(
      "div",
      { className: "dshpp-head" },
      h("h3", { className: "dshpp-title" }, t("rules.title")),
      h(
        "div",
        { className: "dshpp-row", style: { margin: 0 } },
        noticeNode(notice),
        h(
          Btn,
          {
            tiny: true,
            kind: "danger",
            disabled: busy,
            onClick: () => {
              if (!window.confirm(t("rules.reset.confirm"))) return;
              clearEditor();
              doPost("reset", {});
            }
          },
          t("rules.reset")
        )
      )
    ),
    h("p", { className: "dshpp-hint" }, t("page.rulesInfo")),
    h(
      "div",
      { className: "dshpp-block" },
      h(
        "div",
        { className: "dshpp-policy-row" },
        h("label", { htmlFor: "dshpp-policy-select" }, t("policy.title")),
        h(
          "select",
          {
            id: "dshpp-policy-select",
            className: "dshpp-field",
            value: policyValue,
            disabled: busy || !st,
            onChange: (e) => doPost("set-policy", { policy: e.target.value })
          },
          policyOptions.map(
            (p) => h("option", { key: p, value: p }, t("policy." + p))
          )
        )
      ),
      h("p", { className: "dshpp-block-hint" }, t("policy.hint"))
    ),
    h(
      "div",
      { className: "dshpp-block" },
      h(
        "div",
        { className: "dshpp-block-head" },
        h("h4", null, t("cwd.title")),
        h(
          Btn,
          {
            tiny: true,
            disabled: busy,
            onClick: () => {
              let cwd2 = cwdValue;
              if (!cwd2) {
                try {
                  cwd2 = clientCurrentCwd(namespace);
                } catch {
                }
              }
              doPost("scan-cwd", cwd2 ? { cwd: cwd2 } : {});
            }
          },
          t("cwd.rescan")
        )
      ),
      cwdValue ? h("p", { className: "dshpp-cwd-path" }, cwdValue) : null,
      !st || !cwdValue ? h("p", { className: "dshpp-empty" }, t("cwd.no.workspace")) : cwdCandidates.length === 0 ? h("p", { className: "dshpp-empty" }, t("cwd.empty")) : h(
        "div",
        { className: "dshpp-cwd-list" },
        cwdCandidates.map(
          (item) => h(
            "label",
            {
              key: item.path,
              className: "dshpp-cwd-item" + (item.selected ? " is-on" : "")
            },
            h("input", {
              type: "checkbox",
              checked: Boolean(item.selected),
              disabled: busy,
              onChange: (e) => doPost("toggle-cwd", {
                path: item.path,
                enabled: e.target.checked
              })
            }),
            h(
              "div",
              { className: "dshpp-cwd-main" },
              h(
                "div",
                { className: "dshpp-cwd-name" },
                h("span", null, item.name),
                h(
                  "span",
                  { className: "dshpp-cwd-badge" },
                  t("cwd.scope." + (item.scope || "cwd"))
                ),
                h(
                  "span",
                  { className: "dshpp-cwd-size" },
                  formatSize(item.size || 0)
                )
              ),
              h("div", { className: "dshpp-cwd-sub" }, item.path),
              item.preview ? h("div", { className: "dshpp-cwd-prev" }, item.preview) : null
            )
          )
        )
      ),
      h("p", { className: "dshpp-block-hint" }, t("cwd.hint"))
    ),
    h(
      "div",
      { className: "dshpp-block" },
      h(
        "div",
        { className: "dshpp-split" },
        h(
          "div",
          { className: "dshpp-rulelist" },
          h("div", { className: "dshpp-rulebody" }, list),
          h(
            "div",
            { className: "dshpp-create" },
            h(
              "div",
              { className: "dshpp-create-row" },
              h("input", {
                className: "dshpp-field",
                placeholder: t("ph.id"),
                value: newId,
                onChange: (e) => setNewId(e.target.value)
              }),
              h("input", {
                className: "dshpp-field",
                placeholder: t("ph.alias"),
                value: newName,
                onChange: (e) => setNewName(e.target.value)
              }),
              h(
                "select",
                {
                  className: "dshpp-field",
                  style: { minWidth: 120, flex: "0 0 auto" },
                  value: newTarget,
                  onChange: (e) => setNewTarget(e.target.value)
                },
                TARGETS.map((x) => h("option", { key: x, value: x }, x))
              ),
              h(
                Btn,
                {
                  kind: "primary",
                  tiny: true,
                  disabled: busy,
                  onClick: () => {
                    const id = newId.trim();
                    if (!id) {
                      setNotice({ kind: "error", text: t("need.id") });
                      return;
                    }
                    const name2 = newName.trim() || id;
                    const target = newTarget;
                    doPost("save", { id, content: "", name: name2, target }, () => {
                      setEditId(id);
                      setEditName(name2);
                      setEditTarget(target);
                      setContent("");
                    });
                    setNewId("");
                    setNewName("");
                    setNewTarget("AGENTS.md");
                  }
                },
                t("btn.create")
              )
            )
          )
        ),
        h(
          "div",
          { className: "dshpp-editor" },
          editId ? [
            h(
              "div",
              { key: "meta", className: "dshpp-row" },
              h("input", {
                className: "dshpp-field",
                placeholder: t("ph.alias.short"),
                value: editName,
                onChange: (e) => setEditName(e.target.value)
              }),
              h(
                "select",
                {
                  className: "dshpp-field",
                  style: { minWidth: 120 },
                  value: editTarget,
                  onChange: (e) => setEditTarget(e.target.value)
                },
                TARGETS.map((x) => h("option", { key: x, value: x }, x))
              )
            ),
            h("textarea", {
              key: "body",
              className: "dshpp-area",
              value: content,
              onChange: (e) => setContent(e.target.value),
              placeholder: ""
            }),
            h(
              "div",
              { key: "save", className: "dshpp-row" },
              h(
                Btn,
                {
                  kind: "primary",
                  disabled: busy,
                  onClick: () => {
                    if (st.active === editId && !window.confirm(
                      t("rules.activate.confirm", { target: editTarget })
                    ))
                      return;
                    doPost("save", {
                      id: editId,
                      content,
                      name: editName,
                      target: editTarget
                    });
                  }
                },
                t("btn.saveRule")
              ),
              noticeNode(notice)
            )
          ] : h("div", { className: "dshpp-editor-empty" }, t("rules.pick"))
        )
      )
    )
  );
}

// src/components/skills.js
function skillUiAllowed(d) {
  if (!d) return false;
  const ver = String(d.plugin_version || d.localVersion || "").replace(
    /^v/i,
    ""
  );
  if (/^1\.1\.11(?:-|$)/.test(ver)) return false;
  const parts = ver.match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!parts) return false;
  if (+parts[1] !== 1) return +parts[1] > 1;
  if (+parts[2] !== 1) return +parts[2] > 1;
  return +parts[3] >= 12;
}
function SkillsSection() {
  const t = useT();
  const tRef = useRef(t);
  tRef.current = t;
  const [onBeta, setOnBeta] = useState(false);
  const [st, setSt] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editDesc, setEditDesc] = useState("");
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({ kind: "idle", text: "" });
  const zipRef = useRef(null);
  const folderRef = useRef(null);
  const loadStatus = useCallback(() => {
    const tr = tRef.current;
    const fail = (e) => {
      setSt({ ok: false, skills: [] });
      setNotice({
        kind: "error",
        source: "load",
        text: skillsRouteMissing(e) ? tr("err.skills.needRestart") : tr("err.skills", {
          error: e && e.message || e || "bad response"
        })
      });
    };
    const apply2 = (d) => {
      if (d?.ok && Array.isArray(d.skills)) {
        setSt(d);
        setNotice(
          (prior) => prior.source === "load" ? { kind: "idle", text: "" } : prior
        );
      } else fail({ message: d && d.error || "bad response" });
    };
    apiJson("/dsh-purge/status").then((d) => {
      if (!d?.ok || d.skills_error)
        return fail(
          Error(d?.skills_error || d?.error || t("page.skillError"))
        );
      const allowed = skillUiAllowed(d);
      setOnBeta(allowed);
      if (!allowed) {
        fail(Error(t("page.skillSupport")));
        return;
      }
      if (d.skills) {
        apply2(d);
        return;
      }
      skillsApi("status").then(apply2).catch(fail);
    }).catch(fail);
  }, []);
  useEffect(() => {
    loadStatus();
  }, [loadStatus]);
  const doPost = useCallback(
    (action, payload, after) => {
      setBusy(true);
      setNotice({ kind: "idle", text: "" });
      skillsApi(action, payload).then((d) => {
        if (d && d.ok) {
          setNotice({ kind: "ok", text: t("ok.done") });
          loadStatus();
          if (after) after(d);
        } else {
          setNotice({
            kind: "error",
            text: t("err.action", { error: d && d.error || "" })
          });
        }
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: skillsRouteMissing(e) ? t("err.skills.needRestart") : t("err.action", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [loadStatus, t]
  );
  const openSkill = useCallback(
    (id) => {
      setBusy(true);
      skillsApi("read", { id }).then((d) => {
        if (d.ok) {
          setEditId(id);
          setEditDesc(d.description || "");
          setContent(typeof d.content === "string" ? d.content : "");
        } else
          setNotice({
            kind: "error",
            text: t("err.read", { error: d.error || "" })
          });
      }).catch(
        (e) => setNotice({
          kind: "error",
          text: t("err.read", { error: e.message })
        })
      ).finally(() => setBusy(false));
    },
    [t]
  );
  const clearEditor = () => {
    setEditId(null);
    setEditDesc("");
    setContent("");
  };
  const readAsBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const at = text.indexOf(",");
      resolve(at >= 0 ? text.slice(at + 1) : text);
    };
    reader.onerror = () => reject(new Error(t("need.import")));
    reader.readAsDataURL(file);
  });
  const importZip = (file) => {
    if (!file) {
      setNotice({ kind: "error", text: t("need.import") });
      return;
    }
    setBusy(true);
    setNotice({ kind: "ok", text: t("skills.importing") });
    readAsBase64(file).then((data) => skillsApi("import", { data, name: file.name })).then((d) => {
      if (!d || !d.ok) throw new Error(d && d.error || "");
      setNotice({
        kind: "ok",
        text: t("saved.import", { count: (d.imported || []).length || 1 })
      });
      loadStatus();
    }).catch(
      (e) => setNotice({
        kind: "error",
        text: skillsRouteMissing(e) ? t("err.skills.needRestart") : t("err.action", { error: e.message })
      })
    ).finally(() => setBusy(false));
  };
  const keepFolderFile = (file) => {
    const rel = String(file.webkitRelativePath || file.name || "").replace(
      /\\/g,
      "/"
    );
    if (!rel || rel.includes("..")) return false;
    if (/(^|\/)(node_modules|\.git|__MACOSX|\.system)(\/|$)/i.test(rel))
      return false;
    if (/(^|\/)\._/.test(rel) || /\/\.DS_Store$/i.test(rel)) return false;
    return true;
  };
  const importFolder = (list2) => {
    const files = Array.from(list2 || []).filter(keepFolderFile);
    if (!files.length) {
      setNotice({ kind: "error", text: t("err.import.folder") });
      return;
    }
    setBusy(true);
    setNotice({ kind: "ok", text: t("skills.importing") });
    Promise.all(
      files.map(
        (file) => readAsBase64(file).then((content2) => ({
          path: file.webkitRelativePath || file.name,
          content: content2,
          encoding: "base64"
        }))
      )
    ).then(
      (payload) => skillsApi("import", {
        files: payload,
        name: String(payload[0] && payload[0].path || "").split("/")[0]
      })
    ).then((d) => {
      if (!d || !d.ok) throw new Error(d && d.error || "");
      setNotice({
        kind: "ok",
        text: t("saved.import", { count: (d.imported || []).length || 1 })
      });
      loadStatus();
    }).catch(
      (e) => setNotice({
        kind: "error",
        text: skillsRouteMissing(e) ? t("err.skills.needRestart") : t("err.action", { error: e.message })
      })
    ).finally(() => setBusy(false));
  };
  if (!onBeta && st?.ok !== false)
    return h("p", { className: "dshpp-hint" }, t("page.skillLoading"));
  let list;
  if (!st) {
    list = h("div", {
      className: "dshpp-skel",
      style: { height: 80, margin: 12 }
    });
  } else if (!st.ok) {
    list = h(Btn, { onClick: loadStatus }, t("page.reloadSkills"));
  } else if (!st.skills || st.skills.length === 0) {
    list = h("p", { className: "dshpp-empty" }, t("skills.empty"));
  } else {
    list = st.skills.map((item) => {
      const isEdit = item.id === editId;
      return h(
        "div",
        {
          key: item.id,
          className: "dshpp-ruleitem" + (isEdit ? " is-edit" : ""),
          role: "button",
          tabIndex: 0,
          onClick: () => openSkill(item.id),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openSkill(item.id);
            }
          }
        },
        h(
          "div",
          { className: "dshpp-rule-main" },
          h("span", { className: "dshpp-rule-name" }, item.id),
          h(
            "span",
            { className: "dshpp-rule-meta" },
            (item.valid ? item.description : t("skills.invalid")) + " \xB7 " + formatSize(item.size)
          ),
          item.valid ? h(
            "span",
            { className: "dshpp-rule-meta" },
            [
              item.userInvocable ? t("skills.call.slash", { cmd: "/" + item.id }) : t("skills.call.userOff"),
              item.modelInvocable ? t("skills.call.model") : t("skills.call.modelOff")
            ].join(" \xB7 ")
          ) : null
        ),
        h(
          "div",
          { className: "dshpp-rule-ops" },
          h(
            Btn,
            {
              tiny: true,
              kind: "danger",
              disabled: busy,
              onClick: (e) => {
                e.stopPropagation();
                if (!window.confirm(t("confirm.delete.skill", { id: item.id })))
                  return;
                if (editId === item.id) clearEditor();
                doPost("delete", { id: item.id });
              }
            },
            t("delete")
          )
        )
      );
    });
  }
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": t("skills.title") },
    h(
      "div",
      { className: "dshpp-head" },
      h("h3", { className: "dshpp-title" }, t("skills.title")),
      h(
        "div",
        { className: "dshpp-row", style: { margin: 0 } },
        noticeNode(notice)
      )
    ),
    h(
      "p",
      {
        className: "dshpp-hint",
        style: { margin: "0 0 10px", color: "var(--dshpp-mute)", fontSize: 12 }
      },
      t("page.skillSource") + (Number.isInteger(st?.dedicated_skill_count) ? t("page.skillFiles", { n: st.dedicated_skill_count }) : "") + t("page.separate"),
      st?.dedicated_skills_error && h(
        "span",
        { role: "alert" },
        t("page.countError") + st.dedicated_skills_error
      ),
      h("br"),
      hostText(t, "skills.hint", hostSurfaceOf())
    ),
    h(
      "div",
      { className: "dshpp-split" },
      h(
        "div",
        { className: "dshpp-rulelist" },
        h("div", { className: "dshpp-rulebody" }, list),
        h(
          "div",
          { className: "dshpp-create" },
          h(
            "div",
            { className: "dshpp-create-row" },
            h("input", {
              ref: zipRef,
              type: "file",
              accept: ".zip,.tgz,.tar.gz,.tar,.skill",
              style: { display: "none" },
              onChange: (e) => {
                const file = e.target.files && e.target.files[0];
                e.target.value = "";
                importZip(file);
              }
            }),
            h("input", {
              ref: (el) => {
                folderRef.current = el;
                if (!el) return;
                el.setAttribute("webkitdirectory", "");
                el.setAttribute("directory", "");
                el.multiple = true;
              },
              type: "file",
              multiple: true,
              style: { display: "none" },
              onChange: (e) => {
                const files = Array.from(e.target && e.target.files || []);
                e.target.value = "";
                importFolder(files);
              }
            }),
            h(
              Btn,
              {
                kind: "primary",
                tiny: true,
                disabled: busy,
                onClick: () => zipRef.current && zipRef.current.click()
              },
              t("btn.importZip")
            ),
            h(
              Btn,
              {
                tiny: true,
                disabled: busy,
                onClick: () => folderRef.current && folderRef.current.click()
              },
              t("btn.importFolder")
            )
          )
        )
      ),
      h(
        "div",
        { className: "dshpp-editor" },
        editId ? [
          h(
            "div",
            { key: "meta", className: "dshpp-row" },
            h("input", {
              className: "dshpp-field",
              placeholder: t("ph.skill.desc"),
              value: editDesc,
              onChange: (e) => setEditDesc(e.target.value)
            })
          ),
          h("textarea", {
            key: "body",
            className: "dshpp-area",
            value: content,
            onChange: (e) => setContent(e.target.value),
            spellCheck: false,
            placeholder: ""
          }),
          h(
            "div",
            { key: "save", className: "dshpp-row" },
            h(
              Btn,
              {
                kind: "primary",
                disabled: busy,
                onClick: () => doPost("save", {
                  id: editId,
                  content,
                  description: editDesc
                })
              },
              t("btn.saveSkill")
            ),
            noticeNode(notice)
          )
        ] : h("div", { className: "dshpp-editor-empty" }, t("skills.pick"))
      )
    )
  );
}

// src/components/maintenance.js
function useText() {
  const t = useT();
  return (key, fallback) => {
    const hit = t(key);
    return hit && hit !== key ? hit : fallback;
  };
}
function StatusExtras({ status = null, onStatus = () => {
} }) {
  const [check, setCheck] = useState(null);
  const checkRequest = useRef(0);
  const readCheck = async () => {
    const id = ++checkRequest.current;
    try {
      const result = await apiJson("/dsh-purge/selfcheck");
      if (!Array.isArray(result?.layers) || !result.layers.length || result.layers.some(
        (layer) => typeof layer?.title !== "string" || typeof layer.ok !== "boolean" || layer.pending != null && !Array.isArray(layer.pending)
      ))
        throw Error(result?.error || translate("overview.checkFailed"));
      if (id === checkRequest.current) setCheck(result);
    } catch (error) {
      if (id === checkRequest.current) setCheck({ readError: error.message });
    }
  };
  const [boost, setBoost] = useState(null);
  const [rescue, setRescue] = useState(null);
  const [thinkingOff, setThinkingOff] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const patchStates = JSON.stringify(status?.patch_status);
  useEffect(() => {
    readCheck();
    return () => {
      checkRequest.current++;
    };
  }, [patchStates]);
  useEffect(() => {
    apiJson("/dsh-purge/boost").then((r) => {
      setBoost(!!r.enabled);
      setRescue(r.refusalRetryEffort === "off");
      setThinkingOff(r.thinkingEffort === "off");
    }).catch((e) => {
      setBoost(null);
      setNotice(e.message);
    });
  }, []);
  async function toggle() {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: !boost })
      });
      setBoost(!!r.enabled);
      setNotice(
        r.enabled ? translate("maint.enabledRestart") : translate("maint.disabledRestart")
      );
    } catch (e) {
      setNotice(e.message);
    }
  }
  async function rerun() {
    setBusy(true);
    try {
      await readCheck();
      onStatus();
    } catch (e) {
      setNotice(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function switchSetting(field2) {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          [field2]: !(field2 === "rescue" ? rescue : thinkingOff)
        })
      });
      if (field2 === "rescue") {
        setRescue(r.refusalRetryEffort === "off");
        setNotice(
          r.refusalRetryEffort === "off" ? translate("maint.rescueOn") : translate("maint.rescueOff")
        );
      } else {
        setThinkingOff(r.thinkingEffort === "off");
        setNotice(
          r.thinkingEffort === "off" ? translate("maint.defaultOff") : translate("maint.defaultMax")
        );
      }
    } catch (e) {
      setNotice(e.message);
    }
  }
  const layers = check && Array.isArray(check.layers) ? check.layers : [];
  const permissionDiff = (layer) => layer.kind === "config" && layer.state === "broken" && layer.detail?.scope === "profile-default" && !layer.detail.error;
  const permission = layers.find(permissionDiff);
  const failed = layers.filter(
    (l) => !permissionDiff(l) && (l.state === "broken" || !l.state && !l.ok)
  );
  const warning = (layer) => permissionDiff(layer) || ["pending", "inferred", "unknown"].includes(layer.state);
  const pendingLayers = layers.filter((l) => l.state === "pending");
  const uncertain = layers.filter(
    (l) => ["inferred", "unknown"].includes(l.state)
  );
  const pendingPatches = pendingLayers.reduce(
    (n, l) => n + (l.pending?.length || 0),
    0
  );
  const total = layers.filter((layer) => layer.applicable !== false).length;
  const unconfirmed = check && (check.ok === false || !total || check.state && check.state !== "ok");
  function verdict() {
    if (!check) return translate("maint.checking");
    if (check.readError) return translate("overview.checkFailed");
    if (failed.length) return translate("maint.failedLayers", { n: failed.length });
    if (permission) return translate("maint.permissionDifference");
    if (pendingPatches) return translate("maint.pendingCount", { n: pendingPatches });
    if (pendingLayers.length)
      return translate("maint.pendingLayers", { n: pendingLayers.length });
    if (uncertain.length) return translate("maint.uncertain", { n: uncertain.length });
    if (unconfirmed) return translate("maint.unverified");
    return translate("maint.all", { n: total });
  }
  const checkSummary = verdict();
  const evidence = status?.runtime_evidence;
  const evidenceRows = evidence ? [
    [
      translate("maint.loaded"),
      `${evidence.loaded?.version || translate("maint.unknown")} \xB7 PID ${evidence.loaded?.pid || "?"}`
    ],
    [
      translate("maint.record"),
      evidence.applied ? `${evidence.applied.version || translate("maint.unknown")} \xB7 ${evidence.applied.phase === "boot-verified" ? translate("maint.verified") : evidence.applied.phase === "pending-reload" ? translate("maint.awaitRestart") : evidence.applied.phase === "stamp-renewed" ? translate("maint.stampRenewed") : translate("maint.legacy")}` : translate("maint.none")
    ],
    [
      translate("maint.evidence"),
      evidence.host_patches?.state === "loaded_observed" ? translate("maint.checked") : evidence.host_patches?.state === "pending_reload" ? translate("maint.written") : evidence.host_patches?.state === "stale_record" ? translate("maint.previous") : evidence.host_patches?.state === "version_mismatch" ? translate("maint.different") : evidence.host_patches?.state === "stamp_renewed" ? translate("maint.stampRenewedNote") : evidence.host_patches?.state === "unconfirmed_after_reload" ? translate("maint.pending") : evidence.host_patches?.state === "legacy_unverified" ? translate("maint.previousWrite") : translate("maint.notApplied")
    ],
    [
      translate("maint.probeResult"),
      evidence.probe?.state === "echoed" ? translate("maint.echoed", { time: evidence.probe.echoed_at }) : evidence.probe?.state === "waiting" ? translate("maint.pendingProbe") : translate("maint.noProbe")
    ]
  ] : [];
  return h(
    "details",
    {
      className: "dshpp-fold dshpp-tools",
      open: !!(check?.readError || failed.length),
      "aria-label": translate("maint.layerStatus")
    },
    h(
      "summary",
      null,
      translate("overview.diagnostics"),
      h("b", null, translate("maint.checkTitle"), " \xB7 ", checkSummary)
    ),
    check?.readError && h("p", { role: "alert" }, check.readError),
    permission && h("p", { className: "dshpp-hint" }, translate("maint.permissionHint")),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        h("i", {
          className: "dshpp-dot " + (check ? check.readError || failed.length ? "is-bad" : pendingLayers.length || uncertain.length || permission || unconfirmed ? "is-warn" : "is-ok" : "")
        }),
        translate("maint.checkTitle"),
        h("b", null, checkSummary)
      ),
      h(
        "details",
        { className: "dshpp-fold-inline" },
        h("summary", null, translate("maint.details")),
        h(
          "div",
          { className: "dshpp-checks" },
          check && Array.isArray(check.layers) ? check.layers.map(
            (layer) => h(
              "div",
              {
                key: layer.title,
                className: "dshpp-check" + (warning(layer) ? " is-warn" : layer.ok ? "" : " is-bad")
              },
              h("i", {
                className: "dshpp-dot " + (warning(layer) ? "is-warn" : layer.ok ? "is-ok" : "is-bad")
              }),
              h("span", { className: "dshpp-check-name" }, layer.title),
              h(
                "span",
                { className: "dshpp-check-val" },
                layer.applicable === false ? translate("maint.na") : permissionDiff(layer) ? translate("maint.permissionDifference") : layer.state === "pending" ? layer.pending?.length ? translate("maint.pendingIds", {
                  ids: layer.pending.join("/#")
                }) : translate("health.pending") : layer.state === "inferred" ? translate("maint.inferred") : layer.state === "unknown" ? translate("maint.unverified") : `${layer.applied}/${layer.required ?? layer.total}`
              ),
              layer.note ? h(HelpTip, { title: layer.title }, layer.note) : null
            )
          ) : h(
            "div",
            { className: "dshpp-muted" },
            translate(check?.readError ? "overview.checkFailed" : "maint.checking")
          )
        )
      ),
      h(
        Btn,
        { tiny: true, disabled: busy, onClick: rerun },
        busy ? "\u2026" : translate("maint.recheck")
      ),
      h(
        Btn,
        {
          tiny: true,
          title: translate("maint.probeHelp"),
          onClick: async () => {
            if (busy) return;
            setBusy(true);
            try {
              const r = await apiJson("/dsh-purge/probe", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: "{}"
              });
              setNotice(r.message || "");
              onStatus();
            } catch (e) {
              setNotice(e.message);
            } finally {
              setBusy(false);
            }
          }
        },
        translate("maint.probe")
      )
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        translate("maint.reinforce"),
        h(HelpTip, { title: translate("maint.reinforce") }, translate("maint.reinforceHint")),
        h(
          "b",
          null,
          boost === null ? "\u2026" : boost ? translate("maint.enabled") : translate("maint.disabled")
        )
      ),
      h(
        Btn,
        { tiny: true, disabled: boost === null, onClick: toggle },
        boost ? translate("maint.off") : translate("maint.on")
      ),
      notice ? h("span", { className: "dshpp-muted" }, notice) : null
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        translate("maint.plain"),
        h(HelpTip, { title: translate("maint.plain") }, translate("maint.plainHint")),
        h(
          "b",
          null,
          rescue === null ? "\u2026" : rescue ? translate("maint.enabled") : translate("maint.disabled")
        )
      ),
      h(
        Btn,
        {
          tiny: true,
          disabled: rescue === null,
          onClick: () => switchSetting("rescue")
        },
        rescue ? translate("maint.off") : translate("maint.on")
      )
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        translate("maint.default"),
        h(HelpTip, { title: translate("maint.default") }, translate("maint.defaultHint")),
        h(
          "b",
          null,
          thinkingOff === null ? "\u2026" : thinkingOff ? translate("maint.newOff") : translate("maint.newMax")
        )
      ),
      h(
        Btn,
        {
          tiny: true,
          disabled: thinkingOff === null,
          onClick: () => switchSetting("thinkingOff")
        },
        thinkingOff ? translate("maint.off") : translate("maint.on")
      )
    ),
    evidence ? h(
      "div",
      { className: "dshpp-checks", "aria-label": translate("maint.runtime") },
      evidenceRows.map(
        ([label, value]) => h(
          "div",
          { className: "dshpp-check", key: label },
          h("span", { className: "dshpp-check-name" }, label),
          h("span", { className: "dshpp-check-val" }, value)
        )
      ),
      h(
        "div",
        { className: "dshpp-muted" },
        evidence.host_patches?.note || "",
        " ",
        evidence.probe?.note || ""
      )
    ) : null
  );
}
function assertMaintenanceResult(result) {
  if (!result || typeof result !== "object")
    throw new Error(translate("maint.invalid"));
  if (result.ok === false) {
    const errors = Array.isArray(result.errors) ? result.errors.filter(Boolean).join(translate("maint.partialList")) : "";
    const partial = result.applied ? translate("maint.partial") : "";
    throw new Error((result.error || errors || translate("maint.error")) + partial);
  }
}
function maintenanceNotice(op, result) {
  if (op === "backup") {
    if (!result.id) throw new Error(translate("maint.missingId"));
    return translate("maint.created", { id: result.id });
  }
  if (op === "rollback")
    return (result.note || translate("maint.rolledBack")) + translate("maint.mustRestart");
  if (op === "update") {
    if (result.applied === false || result.skipped)
      return result.note || translate("maint.noUpdate");
    if (result.applied || result.needRestart || result.restart_required) {
      const version = result.release?.version || result.localVersion || result.remoteVersion;
      const warnings = result.cleanup_warnings || [];
      const cleanup = warnings.length ? translate("maint.cleanup", {
        details: warnings.map((w) => `${w.stage}:${w.code}`).join(translate("maint.cleanupSeparator"))
      }) : "";
      return cleanup + (version ? translate("maint.installedVersion", { version }) : translate("maint.installed")) + translate("maint.mustRestart");
    }
    return result.note || translate("maint.checkStatus");
  }
  return result.note || translate("maint.done");
}
function UpdatePreferences({
  value,
  status = {},
  onSaved,
  onOpenChannel
}) {
  const tr = useText();
  const [saving, setSaving] = useState(false), [error, setError] = useState("");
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
        body: JSON.stringify({ op: "preferences", value: patch })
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
    "section",
    { "aria-label": translate("maint.preferences"), className: "dshpp-card" },
    h(
      "div",
      { className: "dshpp-row" },
      h(
        "label",
        null,
        h("input", {
          type: "checkbox",
          checked: value.autoCheck,
          disabled: saving,
          onChange: (e) => save({ autoCheck: e.target.checked }),
          "aria-label": translate("maint.auto")
        }),
        translate("maint.auto")
      ),
      h(HelpTip, {
        title: translate("maint.auto"),
        children: translate("maint.autoHint")
      }),
      h(
        "select",
        {
          "aria-label": translate("maint.interval"),
          value: value.intervalHours,
          disabled: saving || !value.autoCheck,
          onChange: (e) => save({ intervalHours: Number(e.target.value) })
        },
        [.../* @__PURE__ */ new Set([1, 6, 12, 24, value.intervalHours])].sort((a, b) => a - b).map(
          (v) => h("option", { key: v, value: v }, translate("maint.every", { n: v }))
        )
      ),
      // "업데이트 채널"은 위 두 컨트롤과 같은 줄에 나란히 두고 크기를 select 에 맞춘다.
      // 이 버튼이 설정하는 것이 바로 이 업데이트 확인이 쓰는 프록시/키이므로, 제목 맨 오른쪽으로 밀리면 안 된다.
      onOpenChannel ? h(
        Btn,
        {
          tiny: true,
          className: "dshpp-updch-open",
          disabled: saving,
          onClick: () => onOpenChannel(),
          title: tr("updch.title", "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110 \uC124\uC815")
        },
        tr("updch.open", "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110")
      ) : null
    ),
    h(
      "div",
      { className: "dshpp-row" },
      h(
        "label",
        null,
        h("input", {
          type: "checkbox",
          checked: value.autoInstall,
          disabled: saving,
          onChange: (e) => save({ autoInstall: e.target.checked }),
          "aria-label": translate("maint.install")
        }),
        translate("maint.install")
      ),
      h(HelpTip, {
        title: translate("maint.install"),
        children: translate("maint.installHint")
      })
    ),
    h(
      "p",
      { className: "dshpp-hint" },
      status.reconciliationError ? translate("maint.paused") : status.restartRequired ? translate("maint.pendingVersion", {
        disk: status.pendingVersion,
        running: status.runningVersion || translate("maint.unknown")
      }) : !value.autoCheck ? translate("maint.pausedCheck") : status.checkedAt ? translate("maint.lastCheck", {
        time: new Date(status.checkedAt).toLocaleString()
      }) + (status.hasUpdate ? translate("maint.available", { version: status.availableVersion }) : "") : translate("maint.start")
    ),
    [
      ...new Set(
        [
          status.reconciliationError,
          status.error,
          status.installError,
          error
        ].filter(Boolean)
      )
    ].map((message) => h("p", { key: message, role: "alert" }, message))
  );
}
function UpdateChannelDialog({ value, onClose, onSaved }) {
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
    } catch {
    }
  }, []);
  useEffect(() => {
    if (typeof document === "undefined" || !document.addEventListener)
      return void 0;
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
        body: JSON.stringify({ op: "preferences", value: next })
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
      "aria-label": tr("updch.title", "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110 \uC124\uC815"),
      onClick: (e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }
    },
    h(
      "div",
      { className: "dshpp-updch-card" },
      h(
        "h4",
        { className: "dshpp-updch-title" },
        tr("updch.title", "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110 \uC124\uC815")
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        tr(
          "updch.scope",
          "\uC774 \uC124\uC815\uC740 \uD50C\uB7EC\uADF8\uC778 \uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uBC0F \uB2E4\uC6B4\uB85C\uB4DC\uC5D0\uB9CC \uC801\uC6A9\uB429\uB2C8\uB2E4. \uBE44\uC6CC \uB450\uBA74 \uAE30\uBCF8 \uD504\uB85D\uC2DC \uD658\uACBD\uC744 \uB530\uB985\uB2C8\uB2E4."
        )
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, translate("maint.mirror")),
        h("input", {
          type: "text",
          value: mirror,
          placeholder: translate("maint.mirrorPlaceholder"),
          onChange: (e) => setMirror(e.target.value),
          disabled: saving
        }),
        h("small", null, translate("maint.mirrorHelp"))
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.proxy", "\uD504\uB85D\uC2DC \uC8FC\uC18C")),
        h("input", {
          ref: proxyRef,
          type: "text",
          className: "dshpp-field dshpp-updch-field",
          "aria-label": tr("updch.proxy", "\uD504\uB85D\uC2DC \uC8FC\uC18C"),
          value: proxy,
          disabled: saving,
          placeholder: tr("updch.proxy.ph", "socks5://127.0.0.1:60808"),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setProxy(e.target.value)
        })
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        tr(
          "updch.proxy.hint",
          "http://, https://, socks5:// \uD615\uC2DD\uC744 \uC9C0\uC6D0\uD569\uB2C8\uB2E4 (\uC608: http://127.0.0.1:7890). \uBE44\uC6CC \uB450\uBA74 \uC2DC\uC2A4\uD15C \uD504\uB85D\uC2DC \uD658\uACBD\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4."
        )
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.token", "GitHub \uD1A0\uD070")),
        h("input", {
          type: "password",
          className: "dshpp-field dshpp-updch-field",
          "aria-label": tr("updch.token", "GitHub \uD1A0\uD070"),
          value: token,
          disabled: saving || clearToken,
          placeholder: tr(
            "updch.token.ph",
            "\uC120\uD0DD \uC0AC\uD56D: GitHub API \uC694\uCCAD \uD55C\uB3C4\uB97C \uB192\uC785\uB2C8\uB2E4. \uBE44\uC6CC \uB450\uBA74 \uAE30\uC874 \uAC12\uC744 \uC720\uC9C0\uD569\uB2C8\uB2E4."
          ),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setToken(e.target.value)
        })
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        hasToken ? tr(
          "updch.token.set",
          "GitHub \uD1A0\uD070\uC774 \uC800\uC7A5\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uC785\uB825\uB780\uC744 \uBE44\uC6B4 \uCC44 \uC800\uC7A5\uD558\uBA74 \uAE30\uC874 \uD1A0\uD070\uC774 \uC720\uC9C0\uB429\uB2C8\uB2E4."
        ) : tr(
          "updch.token.unset",
          "\uC800\uC7A5\uB41C GitHub \uD1A0\uD070\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uD544\uC694\uD560 \uB54C\uB9CC \uC785\uB825\uD574 \uC8FC\uC138\uC694."
        )
      ),
      hasToken ? h(
        "label",
        { className: "dshpp-updch-check" },
        h("input", {
          type: "checkbox",
          checked: clearToken,
          disabled: saving,
          "aria-label": tr("updch.token.clear", "\uC800\uC7A5\uB41C \uD1A0\uD070 \uC0AD\uC81C"),
          onChange: (e) => setClearToken(!!e.target.checked)
        }),
        h("span", null, tr("updch.token.clear", "\uC800\uC7A5\uB41C \uD1A0\uD070 \uC0AD\uC81C"))
      ) : null,
      error ? h("p", { role: "alert" }, error) : null,
      h(
        "div",
        { className: "dshpp-updch-ops" },
        h(
          Btn,
          { disabled: saving, onClick: onClose },
          tr("updch.cancel", "\uCDE8\uC18C")
        ),
        h(
          Btn,
          { kind: "primary", disabled: saving, onClick: save },
          saving ? tr("updch.saving", "\uC800\uC7A5 \uC911\u2026") : tr("updch.save", "\uC800\uC7A5")
        )
      )
    )
  );
}
var preferenceListeners = /* @__PURE__ */ new Set();
function CommunityMaintenance({
  namespace,
  surface,
  onRefresh,
  onCheck
} = {}) {
  const publishPreferences = (next) => {
    for (const receive of preferenceListeners) receive(next, namespace);
  };
  const [value, setValue] = useState(null), [notice, setNotice] = useState(""), [busy, setBusy] = useState(false), [selected, setSelected] = useState(""), [releases, setReleases] = useState(null), [release, setRelease] = useState("");
  const [listState, setListState] = useState("loading"), [listError, setListError] = useState("");
  const [channelOpen, setChannelOpen] = useState(false);
  const tr = useText();
  const mounted = useRef(false), generation = useRef(0), running = useRef(false);
  const latestSave = useRef(null);
  const load = useCallback(async () => {
    const previousSave = latestSave.current;
    const request = ++generation.current;
    setListState("loading");
    setListError("");
    try {
      const result = await apiJson("/dsh-purge/community");
      assertMaintenanceResult(result);
      if (!Array.isArray(result.backups)) throw new Error(translate("maint.badList"));
      if (!mounted.current || request !== generation.current) return;
      setValue(
        previousSave === latestSave.current ? result : { ...result, update_preferences: latestSave.current }
      );
      setSelected(
        (current) => result.backups.some((b) => b.id === current) ? current : ""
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
        (current) => current && { ...current, update_preferences: next }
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
      const key = op === "rollback" ? "maint.confirmRollback" : "maint.confirmInstall";
      const message = hostText(translate, key, surface);
      const recovery = surface === "web" ? "\n\n" + translate("maint.webRestart") : "";
      if (!window.confirm(message + recovery)) return;
    }
    running.current = true;
    setBusy(true);
    setNotice(translate("maint.busy"));
    try {
      const r = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op, id: selected, ref: release })
      });
      assertMaintenanceResult(r);
      if (!mounted.current) return;
      if (op === "check") {
        if (!Array.isArray(r.versions)) throw new Error(translate("maint.badRelease"));
        onCheck?.(
          r.error || r.degraded || r.stale || typeof r.hasUpdate !== "boolean" ? null : r
        );
        setReleases(r.versions.filter((v) => v.asset));
        setRelease(r.versions.find((v) => v.asset)?.ref || "");
        setNotice(
          r.degraded ? `${r.degraded}${translate("maint.partialList")}${r.stale ? translate("maint.stale") : translate("maint.fallback")}` : r.error ? translate("maint.checkFailed", { error: r.error }) : r.hasUpdate ? translate("maint.found", { version: r.remoteVersion }) : translate("maint.latest")
        );
      } else {
        setNotice(maintenanceNotice(op, r));
      }
    } catch (e) {
      if (mounted.current) {
        if (op === "check") onCheck?.(null);
        setNotice(e.message === "timeout" ? translate("maint.timeout") : e.message);
      }
    } finally {
      if (op !== "check" && mounted.current) await load();
      if (mounted.current && ["update", "rollback"].includes(op)) onRefresh?.();
      running.current = false;
      if (mounted.current) setBusy(false);
    }
  }
  return h(
    "details",
    {
      className: "dshpp-fold dshpp-tools",
      "aria-label": translate("maint.title"),
      open: !!(listState === "error" || value?.update_status?.installError || value?.update_status?.error || value?.update_status?.reconciliationError)
    },
    h(
      "summary",
      null,
      translate("overview.maintenance"),
      listState === "ready" && h("b", null, translate("overview.backupCount", { n: value.backups.length }))
    ),
    // 채널 현황 요약: 프록시가 직결인지, 키가 설정돼 있는지(키 평문은 절대 되풀이하지 않는다).
    // 진입 버튼은 여기 있지 않고 "자동 업데이트 확인"과 같은 줄에 있다.
    value ? h(
      "p",
      { className: "dshpp-hint" },
      (value.update_preferences?.proxyUrl ? tr("updch.state.proxy", "\uC5C5\uB370\uC774\uD2B8 \uD504\uB85D\uC2DC: ") + value.update_preferences.proxyUrl : tr("updch.state.direct", "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110: \uC2DC\uC2A4\uD15C \uD504\uB85D\uC2DC \uC0AC\uC6A9")) + " \xB7 " + (value.update_preferences?.hasGithubToken ? tr("updch.state.token.on", "GitHub \uD1A0\uD070 \uC124\uC815\uB428") : tr("updch.state.token.off", "GitHub \uD1A0\uD070 \uBBF8\uC124\uC815"))
    ) : null,
    h(UpdatePreferences, {
      value: value?.update_preferences,
      status: value?.update_status,
      onSaved: publishPreferences,
      onOpenChannel: () => setChannelOpen(true)
    }),
    h(
      "div",
      { className: "dshpp-row" },
      h(Btn, { disabled: busy, onClick: () => run("check") }, translate("maint.check")),
      h(
        Btn,
        {
          disabled: busy,
          onClick: async () => {
            try {
              const r = await apiJson("/dsh-purge/audit?limit=10");
              const lines = (r.entries || []).map(
                (x) => `${new Date(x.at).toLocaleString()}  ${x.event}  ${JSON.stringify(
                  Object.fromEntries(
                    Object.entries(x).filter(
                      ([k]) => !["at", "event", "pid"].includes(k)
                    )
                  )
                )}`
              );
              setNotice(lines.length ? lines.join("\n") : translate("maint.noHistory"));
            } catch (e) {
              setNotice(e.message);
            }
          }
        },
        translate("maint.history")
      ),
      h(
        "a",
        {
          href: "https://github.com/wnduddld0513/dsh-purge-global/releases",
          target: "_blank",
          rel: "noreferrer"
        },
        translate("maint.releases")
      )
    ),
    releases?.length ? h(
      "div",
      { className: "dshpp-row" },
      h(
        "select",
        {
          "aria-label": translate("maint.chooseRelease"),
          value: release,
          onChange: (e) => setRelease(e.target.value),
          disabled: busy
        },
        releases.map(
          (r) => h("option", { key: r.ref, value: r.ref }, r.label)
        )
      ),
      h(
        Btn,
        { disabled: busy || !release, onClick: () => run("update") },
        translate("maint.installSelected")
      )
    ) : null,
    h("h3", { style: { marginTop: 20 } }, translate("maint.backups")),
    h(
      Btn,
      { disabled: busy || listState === "loading", onClick: load },
      translate("maint.refresh")
    ),
    listState === "loading" ? h("p", { role: "status" }, translate("maint.loading")) : null,
    listState === "error" ? h("p", { role: "alert" }, translate("maint.listFailed", { error: listError })) : null,
    listState === "ready" && !value.backups.length ? h("p", { role: "status" }, translate("maint.empty")) : null,
    h(
      "div",
      { className: "dshpp-row" },
      h(
        Btn,
        { disabled: busy, onClick: () => run("backup") },
        translate("maint.backup")
      ),
      h(
        "select",
        {
          "aria-label": translate("maint.choose"),
          value: selected,
          onChange: (e) => setSelected(e.target.value),
          disabled: busy || listState !== "ready"
        },
        h("option", { value: "" }, translate("maint.select")),
        ...(value?.backups || []).map(
          (b) => h(
            "option",
            { key: b.id, value: b.id },
            `${new Date(b.created_at).toLocaleString()} \xB7 ${b.plugins.map((p) => p.version).join(" / ")}`
          )
        )
      ),
      h(
        Btn,
        {
          disabled: busy || !selected || listState !== "ready",
          onClick: () => run("rollback")
        },
        translate("maint.rollback")
      )
    ),
    h("p", { className: "dshpp-hint" }, translate("maint.backupHelp")),
    notice ? h("p", { role: "status" }, notice) : null,
    // 대화상자는 패널 안에 붙지만 고정 위치로 컨테이너를 벗어나며 portal 에 의존하지 않는다.
    channelOpen && value ? h(UpdateChannelDialog, {
      value: value.update_preferences,
      onClose: () => setChannelOpen(false),
      onSaved: (next) => {
        publishPreferences(next);
        setNotice(
          tr(
            "updch.saved",
            "\uC5C5\uB370\uC774\uD2B8 \uCC44\uB110\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uC5C5\uB370\uC774\uD2B8 \uD655\uC778\uBD80\uD130 \uC801\uC6A9\uB429\uB2C8\uB2E4."
          )
        );
      }
    }) : null
  );
}

// src/components/page.js
var tabsFor = (t) => [
  ["status", t("page.tab.status"), t("page.description.status")],
  ["presets", t("page.tab.presets"), t("page.description.presets")],
  ["prompt", t("page.tab.prompt"), t("page.description.prompt")],
  ["rules", t("page.tab.rules"), t("page.description.rules")],
  ["skills", t("page.tab.skills"), t("page.description.skills")],
  ["drill", t("page.tab.drill"), t("page.description.drill")],
  ["more", t("page.tab.more"), t("page.description.more")]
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
      "aria-hidden": true
    },
    h("path", { d: "M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6l7-3z" }),
    h("path", { d: "M9.5 12.2l1.8 1.8 3.4-3.6" })
  );
}
function StatusStrip({ info }) {
  const t = useT();
  const evidence = patchEvidence(info);
  const counts = evidence.kind === "detail" ? patchGroupCounts(evidence.rows) : null;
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
        className: "dshpp-dot " + (ok ? "is-ok" : level ? "is-warn" : "")
      }),
      "DSH ",
      h("b", null, compat.host_version || "\u2026"),
      compat.cli_version && compat.cli_version !== "unknown" && compat.cli_version !== compat.host_version ? h("small", null, " \xB7 CLI ", compat.cli_version) : null
    ),
    h(
      "span",
      { className: "dshpp-strip-item" },
      t("page.compatibility"),
      h(
        "b",
        null,
        level ? compatibilityLevelText(t, level) : info?.ok === false ? t("page.readError") : t("page.checking")
      ),
      h(
        HelpTip,
        { title: t("page.compatHelp") },
        diagnosticText(compat.message) || t("page.compatHint")
      )
    ),
    !info?.runtime_only && !info?.paused && !info?.resume_restart_required && h(
      "span",
      { className: "dshpp-strip-item" },
      t("page.written"),
      h(
        "b",
        null,
        counts ? `${counts.applied}/${counts.denom}` : t("evidence." + evidence.kind),
        counts?.na > 0 ? t("page.notApplicable", { n: counts.na }) : ""
      ),
      h(HelpTip, { title: t("page.hostPatches") }, t("page.writtenHint"))
    ),
    info?.versions ? h(VersionSummary, { info }) : info?.plugin_version && h(
      "span",
      { className: "dshpp-strip-item" },
      t("overview.loaded"),
      h("b", null, info.plugin_version)
    )
  );
}
function LiangshenNotice({ info }) {
  const t = useT();
  const result = info?.liangshen_prompt;
  if (!result?.files?.length) return null;
  const labels = {
    already: t("page.filterApplied"),
    pending: t("page.filterPending"),
    pattern_miss: t("page.filterMiss"),
    error: t("page.filterError")
  };
  return h(
    "details",
    {
      className: result.status === "already" ? "dshpp-layout-details" : "dshpp-warn",
      open: result.ok === false
    },
    h(
      "summary",
      null,
      t("page.filter"),
      labels[result.status] || result.status
    ),
    result.files.map(
      (row) => h(
        "p",
        { className: "dshpp-note", key: row.file },
        [labels[row.status] || row.status, row.file, row.error].filter(Boolean).join(" \xB7 ")
      )
    )
  );
}
function LayoutNotice({ info }) {
  const t = useT();
  if (!info || !info.asar_still_sealed && !info.host_layout && !info.asar_handoff)
    return null;
  if (info.host_layout?.family === "tauri") {
    return h(
      "p",
      { className: "dshpp-note", role: "status" },
      diagnosticText(info.host_layout.note)
    );
  }
  const sealed = info.asar_still_sealed === true;
  const note = diagnosticText(info.host_layout?.note) || t("page.archiveUnknown");
  const phase = info.asar_handoff?.phase;
  const retry = info.paused || info.runtime_only || info.resume_restart_required ? t("page.checkHost") : t("page.retry");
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
    helper_stopped: t("page.stopped") + retry
  }[phase];
  const handoff = phase ? t("page.handoff", { action: action || phase }) : "";
  const failure = info.asar_handoff?.error;
  const detail = info.asar_handoff?.detail ? t("page.detail") + info.asar_handoff.detail + (failure?.win32_code != null ? t("page.windowsError", { code: failure.win32_code }) : "") : "";
  const layout = info.host_layout;
  if (phase === "unknown_target" && plainWebLayout(info)) {
    return h(
      "details",
      { className: "dshpp-layout-details" },
      h("summary", null, t("page.web")),
      h(
        "p",
        { className: "dshpp-note" },
        t("page.webDetail"),
        layout.state,
        " / ",
        info.asar_handoff.phase
      )
    );
  }
  const confirmed = info.host_layout?.state === "unpacked_entry" && info.host_layout?.process?.matches_target === true && info.host_layout?.disk?.archive_exists === false;
  const diskNote = info.host_layout?.disk?.archive_exists === true ? t("page.onDisk") : "";
  const failed = [
    "failed",
    "expired",
    "helper_stopped",
    "unreadable",
    "backup_missing"
  ].includes(phase);
  const warning = failed && (sealed || layout?.disk?.archive_exists) ? layout?.state === "archive_entry" && layout.process?.matches_target === true ? t("page.stillArchive") : t("page.unconfirmed") : "";
  if (sealed || failed || !confirmed || layout?.disk?.runtime_link !== void 0 && layout.disk.runtime_link !== false) {
    return h(
      "p",
      { className: "dshpp-warn", role: "status" },
      handoff,
      note,
      diskNote,
      warning,
      detail
    );
  }
  return h(
    "details",
    { className: "dshpp-layout-details" },
    h("summary", null, t("page.unpacked")),
    h("p", { className: "dshpp-note" }, note, diskNote, handoff, detail)
  );
}
function VersionNotice({ info }) {
  const t = useT();
  if (info && info.ok === false) {
    return h(
      "p",
      { className: "dshpp-warn", role: "status" },
      t("page.error", { error: info.error || t("page.unavailable") })
    );
  }
  const backend = info?.plugin_version;
  if (!backend || backend === "1.1.2") return null;
  return h(
    "p",
    { className: "dshpp-warn", role: "status" },
    t("page.mismatch", { backend, panel: "1.1.2" })
  );
}
function PurgePage() {
  const t = useT();
  const [tab, setTab] = useState("status");
  const [visited, setVisited] = useState({ status: true });
  const [info, setInfo] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastCheck, setLastCheck] = useState(null);
  const installed = info?.versions?.installed;
  const manual = installed && lastCheck && lastCheck.owner === info?.draft_namespace && installed === lastCheck.installed && lastCheck.previousCheck === info.versions.checkedAt;
  const header = manual ? {
    ...info,
    versions: {
      ...info.versions,
      available: lastCheck.available,
      error: lastCheck.available === void 0 ? "check" : void 0
    }
  } : info;
  function recordCheck(result) {
    const remote = result?.remoteVersion;
    const available = !result || !remote && result.hasUpdate ? void 0 : listedVersionNewer(remote, installed) ? remote : "";
    setLastCheck({
      owner: info.draft_namespace,
      installed,
      previousCheck: info.versions?.checkedAt,
      available
    });
  }
  const refresh = useCallback(() => setRefreshKey((key) => key + 1), []);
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
  const TABS = tabsFor(t);
  const active = TABS.find((row) => row[0] === tab) || TABS[0];
  return h(
    "div",
    { className: "dshpp-page" },
    h("style", null, PURGE_CSS + native_default + page_default),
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
          false ? h(
            "span",
            { className: "dshpp-page-ver" },
            t("page.community") + (tab === "status" && info?.plugin_version ? "" : "1.1.2")
          ) : null
        )
      )
    ),
    h(VersionNotice, { info }),
    h(LayoutNotice, { info }),
    !limited && tab === "status" && h(LiangshenNotice, { info }),
    h(
      "nav",
      { className: "dshpp-page-tabs", role: "tablist" },
      (limited ? TABS.slice(0, 1) : TABS).map(
        ([id, label]) => h(
          "button",
          {
            key: id,
            type: "button",
            role: "tab",
            "aria-selected": tab === id ? "true" : "false",
            className: tab === id ? "is-on" : "",
            onClick: () => select(id)
          },
          label
        )
      )
    ),
    h(
      "div",
      { className: "dshpp-page-body" },
      h(
        "div",
        { hidden: tab !== "status", className: "dshpp-sec" },
        h(StatusStrip, { info: header }),
        h(PurgifySection, {
          page: "status",
          community: false,
          active: tab === "status",
          onStatus: mergeInfo,
          displayVersions: manual ? header.versions : void 0,
          refreshKey
        }),
        info?.ok && !limited && !info?.runtime_only && h(StatusExtras, {
          key: info.draft_namespace,
          status: info,
          onStatus: refresh
        }),
        info?.ok && !limited && h(CommunityMaintenance, {
          key: info.draft_namespace,
          namespace: info.draft_namespace,
          surface: info.surface,
          onRefresh: refresh,
          onCheck: recordCheck
        })
      ),
      !limited && visited.presets && h(
        "div",
        { hidden: tab !== "presets", className: "dshpp-sec" },
        h(PresetSettings, {
          active: tab === "presets",
          onStatus: () => select("status")
        })
      ),
      h(
        "div",
        { hidden: tab !== "prompt", className: "dshpp-sec" },
        visited.prompt ? h(PurgifySection, { page: "prompt", community: false }) : null,
        visited.prompt ? h(InjectSettings) : null
      ),
      h(
        "div",
        { hidden: tab !== "rules", className: "dshpp-sec" },
        visited.rules ? h(RulesSection, {
          namespace: false ? info?.draft_namespace : void 0
        }) : null
      ),
      h(
        "div",
        { hidden: tab !== "skills", className: "dshpp-sec" },
        visited.skills ? h(SkillsSection) : null
      ),
      h(
        "div",
        { hidden: tab !== "more", className: "dshpp-sec" },
        visited.more ? h(PurgifySection, { page: "more", community: false }) : null
      ),
      tab === "drill" ? h(
        "div",
        { className: "dshpp-sec dshpp-page-drill" },
        __dshPurgeDrill && __dshPurgeDrill.CSS ? h("style", { "data-dsh-purge-drill": "1" }, __dshPurgeDrill.CSS) : null,
        readDrillAuth() ? h(__dshPurgeDrill.Panel, { embedded: true }) : h(
          "div",
          { className: "dshpp-card" },
          h("p", { className: "dshpp-muted" }, t("page.authRequired")),
          h(
            Btn,
            {
              kind: "primary",
              onClick: () => {
                setDock({ tab: "drill", authOpen: true });
                requestDrill("auth");
              }
            },
            t("page.auth")
          )
        )
      ) : null
    ),
    h(
      "footer",
      { className: "dshpp-page-foot" },
      false ? t("page.credit") : t("page.panelCredit")
    )
  );
}

// src/assets/sidebar-glyph.png
var sidebar_glyph_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAIUUlEQVR42t1baWxVRRT+3uOxtNUWpAWLIkrFBRAlSsRYd0KVRUJ/uIQqVuqCUaNxQYMmRoQQYzRxCQTcFVSIwahEJURFRDEhGkVEDOK+YK0NINTSls8/303Gce599953b1s6yeTe9+bOnHO+OXPOLGcyJNFFqReAwQB2AujoKiaynUyvH4BxAGYD2ADgFz1n6/9+nQ1AJmUNyEio0QCuAlAHoDTg+90AXgLwLIBNANpTR4BkGnkgyVqSq0m28L9pD8nFJKeSPEbPxfrfTNenxNt/clIN9SJZRfIWkq/z/2mHhDyWZLFPG8UCrYVkG8mGAHrZ7gCAJ/TtJLc6hP6G5F0SOheyzQGq20yyvw/N50luIXmb6Bd1JgBFJM8Q8S0OobeRvJvkCDEbtf1HSXaQXO5TXuug2SztOjMOGPk+yEg1x/uMU5J8h+QlJMtjCN3PeK+U6pPkKMe3OZI/CqBPSb7p4GUPycdJni87FBuAw0hWy4i1WkSa9P9lYYlYgA4heQHJZeq9V0mOU3sdJL/3AfJy0f/VAK6C5DQJ3ewAZBHJsyRPaAAyJDc51OwRksNjqFkfkieTnENyA91pGskn9D49wDaQZH3A8PQM8a9W+5skVygABssS75Xajy9A6PkOZprU++eI4UEkT1XZdpK9He3Nl3b8HtKg9pOtWiQ5WiRXKACGGMyWRBC6jOQEkvPEqJl+JHkfyRMdAvYi+bO+u8fRbn/DNlwU4EZducTgYUgcAMry+OIyMbXSodbrSF5BcqRPr3q5Wt+3yZDa5Q+rfJ48DEmuEN2yPHOCskIBKHWUDyV5kyyxndZL6MF+Y85hb1ZLvec5yk9Sux0C8gVDG7z0qfgZ6qhfmjQAx1vEW0k+RfJs9V4moq04zmhrmAOcNRJ4ndHTJaq3xOGhTkgbgAliaIuMXEmBU9H71LtrHeCNNfg4KWCMT5TNaRN/kQCIuhxuBZADsB/A5wD2FrAOGwBgrpbkcwCYy9I+AFYDOADgIQCbfdrYC2ANgN/EV2va+wEZo16hewm3iumdDgFrAVQKgIUhZMha/HXbDREv5QBcqfc7pVFe6g3gYb0/DqCpJ+0IeWkSgGFS3ZetsnvV+z8AuL2nbYnZPfyK1fslAuCAdpLO7YkAHAmgSttdDziMWi2Av7VhuhbACwDO0rDpEQDU6vkPgMsBFFvlqwAcDuBBAH9qH/EDAF8DmJI0EF0BwAoA3wA4BMBj2hm+zgKiRa5xKIAG/VcF4A0An+XZWO32APwEYCSAGgBfAugPYLHcYYPF0z8AngJwhDRgt3aYyw92L9ChCcxYADcA+FYasRTARzKUZmrWxKkUwAIAOw52ALzUDmARgDE6D9gH4HR5A5PHjTKK3wG4vyfMA+y0D8DrsgNvA9hllN0hgABgepzp7sEAQBZAvfz/M8a6YJwxFb5G64/U3SDFCHzK0khHAZio9/f0HCj3BwDLATwd5qAralnWZ56eDZjDp5FmC/T18v0A8KJmgzsBXB/QKWH56xUWgD/kp+Eg+lcKQycH4Gq1uVg91QDgQpWfDGBPSE3+y/r/gHHoui8sAK0Atuu9r1X2tVGPCU6NvYnNmxJ4qX7PlAbkU/usxR8s/jc6wAnVk2f6fF+e4Fn+dG2ArNTvd9Rz6zQMECLmoNxHHo//tqheoMhHA9o0FR0kv5xEmmCsAear3d0ALg057geLny8cgnr8F0cFYLWeMxwTlw/F2KgEhD9aewP7Retm/X96CNX30ijx85YjoGKGJU9oAL5So65FxyeqV5MAAJcZvTxZz3sMIxwm1Ygfl5Clav+rqBEildpJ3eXYGR6ondzGPAce+XJfHVt1aEe3jeS7EWIJIPqNaqPCsSO8S3JU+rXhpwGNWrWVAqh2uML3ZHgmFND7lRqb7coHNO7bI9qPcvHzp1VWLf5/kjyRhkA7gOfE1CyH23lS7zcWAMBcPffLkp8XxKhP8ug/6XDLs8T/c4GgBqjXSCPo4FDH6at3AFoVU/2bjJOduTHaqFLd361AC4hfL5hjZNwIkd6GkFMc5fXGQWVU5quNo7VNEce9l1cExAtMUdnOfHYqH5FZMjDbHEz2FQGSHB2R+TnGkdWAGMKPNgTs6wil2Sa+6wuNERqkhkhysg9AQYENfnm8zhfHxhC+t+hR9O3yycbQLUoiSmyJXNR2R+xO1ginWRkjXiiO+1xphL1kHcEW28XvkqTC5IZYsTx2ebkMGknWpRzZWWeE2biCKablOw2OGyc43zBarqCJiQbhupSFp+i5Qmk8r3J/0oGSfYxxtzBEEGNdisLX+nzzmso/jjK8ojAxJkQgswnCjISEnxFC+IuNb8akGSq70CA0IgQIy31ifsPk/qqfT/gqY86/MO1Y4axUzLMHfrPAGsMw7iU5KSKdSarnGbwan++GG0FTy+JEkcfpmQpDuDYx4TeHWGdpw7EBTGZVvtwKtRsUQvgmkod0Zrh8WBAystiNhlAbSJ5mzCxz+m2G0TaqXiak8BVdcV/ABKElwCZ4i6eZxvckuVmRoZutMNqZjsWNmUcYt1AKEj6JGyMVllDXhYjhrTfWEDTm9PV5BIfaZ1LCJ3VlpoLk+wZjq0IscIrU04/qWRTiJskqg8b7SQif5J2hLMkFVgTp1JjLXHtlN9WKCF3QXe4MufIpxoyRuks0OQYQOdXbasUhn9Jdb43Z+wQN1hjfKt+eCyH4JMd9pFlJ9nraAHj5CC1JbSBqHEDk9L8t+FK10+3vDQblI409BfMe4V0kj9Jzh+URFqjeQXNxMkw+VEOj2efeUBPJawu9B9idATBdYL1xTeZn/S7qAl5SvzwdlIoVBdLkd3bfGelfIQ46gMinIh4AAAAASUVORK5CYII=";

// src/state/preset-menu.js
var bindings = /* @__PURE__ */ new WeakMap();
function field(root, suffix) {
  const element = root.querySelector(`[class*="${suffix}"]`);
  const token = element && [...element.classList].find((x) => x.endsWith(suffix));
  if (token && token.length > suffix.length)
    return { element, prefix: token.slice(0, -suffix.length) };
}
function bindPresetMenu(doc, listPresets) {
  let turn = 0;
  let cleanup = () => {
  };
  function cancel() {
    turn++;
    cleanup();
  }
  const owners = bindings.get(doc) ?? /* @__PURE__ */ new Set();
  for (const reset of owners) reset();
  owners.add(cancel);
  bindings.set(doc, owners);
  function open(event) {
    if (owners.size !== 1) return;
    const trigger = event.target.closest?.('button[aria-haspopup="menu"]');
    if (trigger?.getAttribute("aria-expanded") !== "false") return;
    const seat = field(trigger, "_seatLabel");
    if (!seat || !trigger.classList.contains(seat.prefix + "_seat")) return;
    const previous = new Set(doc.querySelectorAll('[role="menu"]'));
    const revision = ++turn;
    cleanup();
    const active = () => revision === turn && trigger.isConnected && trigger.getAttribute("aria-expanded") === "true";
    doc.defaultView.setTimeout(async () => {
      if (!active()) return;
      const menus = [...doc.querySelectorAll('[role="menu"]')].filter(
        (menu2) => !previous.has(menu2) && field(menu2, "_itemName")
      );
      if (menus.length !== 1) return;
      const menu = menus[0];
      let rows;
      try {
        rows = (await listPresets())?.value?.presets;
      } catch {
        return;
      }
      if (!Array.isArray(rows) || !active() || !menu.isConnected) return;
      const hidden = /* @__PURE__ */ new Set();
      function restore(button) {
        button.disabled = false;
        button.removeAttribute("data-purge-collapsed-alias");
        hidden.delete(button);
      }
      function reconcile() {
        const rendered = /* @__PURE__ */ new Map();
        for (const button of menu.querySelectorAll('button[role="menuitem"]')) {
          if (button.closest('[role="menu"]') !== menu) continue;
          const title = field(button, "_itemName");
          if (!title || button.getAttribute("aria-disabled") === "true")
            continue;
          const name2 = title.element.textContent;
          const description = button.getElementsByClassName(
            title.prefix + "_itemDesc"
          )[0]?.textContent;
          if (!name2 || !description || button.disabled && !hidden.has(button))
            continue;
          const matches = rows.filter(
            (row) => row?.name === name2 && row.description === description
          );
          if (matches.length === 1) rendered.set(button, matches[0]);
        }
        const collapse = /* @__PURE__ */ new Set();
        for (const [button, row] of rendered) {
          const suffix = /^unrestricted-child-([a-f0-9]{10})$/.exec(
            row.id
          )?.[1];
          const marker = "\uFF08\uC774\uC804 \uBC84\uC804 \uD638\uD658 \xB7 " + suffix + "\uFF09";
          if (!suffix || !row.name?.endsWith(marker) || row.broken !== void 0 || row.isDefault || row.name === seat.element.textContent || button.contains(doc.activeElement))
            continue;
          const canonical = row.name.slice(0, -marker.length);
          if (canonical.endsWith(" \xB7 \uD558\uC704 \uC5D0\uC774\uC804\uD2B8") && [...rendered.values()].some(
            (other) => /^unrestricted-child-[a-f0-9]{10}$/.test(other.id) && other.name === canonical && other.description === row.description && other.broken === void 0
          ))
            collapse.add(button);
        }
        for (const button of hidden) if (!collapse.has(button)) restore(button);
        for (const button of collapse) {
          if (!button.disabled) button.disabled = true;
          button.setAttribute("data-purge-collapsed-alias", "");
          hidden.add(button);
        }
      }
      reconcile();
      const observer = new doc.defaultView.MutationObserver(() => {
        if (!active() || !menu.isConnected) cleanup();
        else reconcile();
      });
      observer.observe(menu, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["disabled", "aria-disabled"]
      });
      observer.observe(trigger, {
        attributes: true,
        attributeFilter: ["aria-expanded"]
      });
      observer.observe(doc.body, { childList: true });
      cleanup = () => {
        observer.disconnect();
        for (const button of hidden) restore(button);
        cleanup = () => {
        };
      };
    });
  }
  doc.addEventListener("click", open, true);
  return () => {
    cancel();
    owners.delete(cancel);
    doc.removeEventListener("click", open, true);
  };
}

// src/state/legacy-visibility.js
var ENTRY_CSS = ".dshp-launch,.dshp-hero-chip,.dshp-tab-chip,.dshp-dock{display:none!important}";
function installLegacyVisibility(doc = globalThis.document) {
  if (!doc?.head) return () => {
  };
  const style = doc.createElement("style");
  style.setAttribute("data-dsh-purge-panel-visibility", "1");
  style.textContent = ENTRY_CSS;
  doc.head.append(style);
  return () => style.remove();
}

// src/state/rewind-draft.js
var DRAFT_KEY = "dshp-rewind-draft:";
var ARM_KEY = "dshp-rewind-arm:";
var FILL_DELAYS = [0, 50, 180, 400, 800];
var ARM_TTL_MS = 45 * 1e3;
function createRewindDraft(allowed = () => true, namespace = "") {
  const suffix = namespace ? namespace + ":" : "";
  const draftKey = DRAFT_KEY + suffix;
  const armKey = ARM_KEY + suffix;
  let seenAt = 0;
  let host = null;
  let workspace = null;
  let conversation = null;
  let pendingComposer = { sessionId: "", text: "", at: 0 };
  let armedFill = { sessionId: "", text: "", at: 0 };
  function storage() {
    try {
      return typeof window !== "undefined" ? window.sessionStorage : null;
    } catch {
      return null;
    }
  }
  function bindRewindHost2(ctx) {
    host = ctx || null;
    workspace = ctx && ctx.uiWorkspace || null;
    conversation = ctx && ctx.conversation || null;
  }
  function rewindHost2() {
    return host;
  }
  function hostSessions2() {
    return host && host.sessions || null;
  }
  function rewindWorkspace2() {
    return workspace;
  }
  function getRewindSeenAt2() {
    return seenAt;
  }
  function noteRewindAt2(at) {
    if (at) seenAt = at;
  }
  function rewindText2(t, key, fallback) {
    try {
      if (typeof t === "function") {
        const value = t(key);
        if (value && value !== key) return value;
      }
    } catch {
    }
    return fallback;
  }
  function currentSessionId3(sessions) {
    try {
      const selected = workspace?.selection?.getSnapshot?.()?.sessionId;
      if (typeof selected === "string" && selected) return selected;
    } catch {
    }
    try {
      const snap = (sessions?.list || host?.sessions?.list)?.getSnapshot?.();
      if (typeof snap?.current === "string" && snap.current)
        return snap.current;
    } catch {
    }
    return "";
  }
  function sessionKnown2(sessions, sessionId) {
    try {
      const snap = sessions?.list?.getSnapshot?.();
      if (!snap || !sessionId) return false;
      if (snap.byId && Object.prototype.hasOwnProperty.call(snap.byId, sessionId))
        return true;
      if (Array.isArray(snap.ids) && snap.ids.includes(sessionId)) return true;
    } catch {
    }
    return false;
  }
  function waitMs2(ms) {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && window.setTimeout)
        window.setTimeout(resolve, ms);
      else setTimeout(resolve, ms);
    });
  }
  function isPluginDraft2(text) {
    const value = String(text || "").trim();
    if (!value) return false;
    return /^\[MNEMON\]/i.test(value) || /MNEMON RUNTIME MEMORY SNAPSHOT/i.test(value) || /^MNEMON VIEW TOOLS/im.test(value);
  }
  function writeDraft2(sessionId, text) {
    if (!sessionId) return;
    const value = isPluginDraft2(text) ? "" : text || "";
    pendingComposer = { sessionId, text: value, at: Date.now() };
    try {
      storage()?.setItem(draftKey + sessionId, value);
    } catch {
    }
  }
  function peekDraft2(sessionId) {
    if (!sessionId) return "";
    if (pendingComposer.sessionId === sessionId && pendingComposer.text)
      return pendingComposer.text;
    try {
      return storage()?.getItem(draftKey + sessionId) || "";
    } catch {
      return "";
    }
  }
  function clearStoredDraft2(sessionId) {
    if (!sessionId) return;
    if (pendingComposer.sessionId === sessionId)
      pendingComposer = { sessionId: "", text: "", at: 0 };
    try {
      storage()?.removeItem(draftKey + sessionId);
    } catch {
    }
    try {
      storage()?.removeItem(armKey + sessionId);
    } catch {
    }
  }
  function armComposerFill2(sessionId, text) {
    if (!sessionId || !text || isPluginDraft2(text)) return;
    const at = Date.now();
    armedFill = { sessionId, text, at };
    writeDraft2(sessionId, text);
    try {
      storage()?.setItem(armKey + sessionId, String(at));
    } catch {
    }
  }
  function takeArmedFill2(sessionId) {
    if (!sessionId) return "";
    let text = "";
    let at = 0;
    if (armedFill.sessionId === sessionId && armedFill.text) {
      text = armedFill.text;
      at = armedFill.at;
    } else {
      text = peekDraft2(sessionId);
      try {
        at = Number(storage()?.getItem(armKey + sessionId) || 0);
      } catch {
        at = 0;
      }
    }
    if (!text || !at || Date.now() - at > ARM_TTL_MS) {
      if (text && (!at || Date.now() - at > ARM_TTL_MS))
        clearStoredDraft2(sessionId);
      return "";
    }
    clearStoredDraft2(sessionId);
    armedFill = { sessionId: "", text: "", at: 0 };
    return text;
  }
  function conversationFace2() {
    if (conversation) return conversation;
    if (host?.conversation) return host.conversation;
    if (typeof host?.get === "function") {
      try {
        return host.get("conversation");
      } catch {
        return void 0;
      }
    }
    return void 0;
  }
  function conversationInput2(sessionId) {
    try {
      const input = conversationFace2()?.input;
      if (!input || !sessionId) return null;
      if (typeof input.shell === "function") {
        try {
          return input.shell(sessionId);
        } catch {
        }
      }
      const sessions = host?.sessions;
      const actx = typeof sessions?.scope === "function" ? sessions.scope(sessionId) : void 0;
      if (typeof input.for === "function" && actx) return input.for(actx);
      return null;
    } catch {
      return null;
    }
  }
  function liveDraft2(sessionId, inputActions) {
    try {
      const fromActions = inputActions?.state?.getSnapshot?.()?.draft;
      if (typeof fromActions === "string") return fromActions;
    } catch {
    }
    try {
      const draft = conversationInput2(sessionId)?.state?.getSnapshot?.()?.draft;
      if (typeof draft === "string") return draft;
    } catch {
    }
    return "";
  }
  function hostSetDraft2(sessionId, text) {
    if (!sessionId) return false;
    try {
      const input = conversationInput2(sessionId);
      if (input && typeof input.setDraft === "function") {
        input.setDraft(text || "");
        return true;
      }
    } catch {
    }
    return false;
  }
  function fillComposer2(inputActions, text) {
    if (inputActions && typeof inputActions.setDraft === "function") {
      try {
        inputActions.setDraft(text || "");
      } catch {
      }
    }
  }
  function scheduleComposerFill2(sessionId, text, inputActions) {
    if (!sessionId || !text || isPluginDraft2(text)) return () => {
    };
    let stopped = false;
    let filled = false;
    const timers = [];
    const setTimer = typeof window !== "undefined" && window.setTimeout ? (fn, ms) => window.setTimeout(fn, ms) : (fn, ms) => setTimeout(fn, ms);
    const clearTimer = typeof window !== "undefined" && window.clearTimeout ? (id) => window.clearTimeout(id) : (id) => clearTimeout(id);
    const tryFill = () => {
      if (stopped || !allowed(sessionId)) return;
      const current = liveDraft2(sessionId, inputActions);
      if (filled && current !== text) {
        stopped = true;
        return;
      }
      if (current && current !== text) {
        stopped = true;
        return;
      }
      fillComposer2(inputActions, text);
      hostSetDraft2(sessionId, text);
      filled = true;
    };
    for (const ms of FILL_DELAYS) timers.push(setTimer(tryFill, ms));
    return () => {
      stopped = true;
      for (const id of timers) {
        try {
          clearTimer(id);
        } catch {
        }
      }
    };
  }
  function scheduleEchoClear2(sessionId, inputActions) {
    if (!sessionId) return () => {
    };
    let last = "";
    let stopped = false;
    const timers = [];
    const setTimer = typeof window !== "undefined" && window.setTimeout ? (fn, ms) => window.setTimeout(fn, ms) : (fn, ms) => setTimeout(fn, ms);
    const clearTimer = typeof window !== "undefined" && window.clearTimeout ? (id) => window.clearTimeout(id) : (id) => clearTimeout(id);
    const tryClear = () => {
      if (stopped || !last || !allowed(sessionId)) return;
      const current = String(liveDraft2(sessionId, inputActions) || "").trim();
      if (!current) {
        stopped = true;
        return;
      }
      if (current !== last) return;
      fillComposer2(inputActions, "");
      hostSetDraft2(sessionId, "");
      clearStoredDraft2(sessionId);
      stopped = true;
    };
    apiJson("/dsh-purge/last-user?sessionId=" + encodeURIComponent(sessionId)).then((data) => {
      if (stopped || !allowed(sessionId)) return;
      last = String(data?.text || "").trim();
      if (!last || isPluginDraft2(last)) return;
      tryClear();
      for (const ms of [0, 50, 180, 400]) timers.push(setTimer(tryClear, ms));
    }).catch(() => {
    });
    return () => {
      stopped = true;
      for (const id of timers) {
        try {
          clearTimer(id);
        } catch {
        }
      }
    };
  }
  async function dropInheritedQueue2(sessions, sessionId) {
    if (!sessions || !sessionId) return;
    const drop = async () => {
      if (!allowed(sessionId)) return;
      try {
        const actx = typeof sessions.scope === "function" ? sessions.scope(sessionId) : void 0;
        const face = typeof sessions.sessionOf === "function" ? sessions.sessionOf(actx) : void 0;
        const queue = face?.getSnapshot?.()?.queue || [];
        for (const item of queue) {
          if (!allowed(sessionId)) return;
          const id = item?.id || item?.itemId;
          if (!id) continue;
          try {
            await face.updateQueue?.(id, { kind: "remove" });
          } catch {
          }
        }
      } catch {
      }
    };
    await drop();
    if (typeof window !== "undefined" && window.setTimeout)
      window.setTimeout(() => {
        drop();
      }, 80);
  }
  async function openRewoundSession2(sessions, sessionId) {
    if (!sessionId) return;
    let lastError = null;
    for (let attempt = 0; attempt < 25; attempt += 1) {
      if (sessions && typeof sessions.refresh === "function" && !sessionKnown2(sessions, sessionId)) {
        try {
          await sessions.refresh();
        } catch (error) {
          lastError = error;
        }
      }
      if (!allowed(sessionId)) return;
      const known = sessionKnown2(sessions, sessionId);
      if (known || typeof sessions?.open === "function") {
        try {
          if (workspace && typeof workspace.openSession === "function") {
            workspace.openSession(sessionId);
          } else if (typeof sessions?.open === "function") {
            sessions.open(sessionId);
          } else {
            throw new Error("\uB418\uB3CC\uB9B0 \uC138\uC158\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4");
          }
          const selected = workspace?.selection?.getSnapshot?.()?.sessionId;
          if (!workspace || selected === sessionId) {
            await dropInheritedQueue2(sessions, sessionId);
            if (typeof window !== "undefined" && window.setTimeout)
              window.setTimeout(() => {
                dropInheritedQueue2(sessions, sessionId);
              }, 250);
            return;
          }
        } catch (error) {
          lastError = error;
        }
      }
      await waitMs2(120);
    }
    throw new Error(
      lastError && lastError.message || "\uB418\uB3CC\uB9B0 \uC138\uC158\uC774 \uC5F4\uB9AC\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4"
    );
  }
  return {
    bindRewindHost: bindRewindHost2,
    rewindHost: rewindHost2,
    hostSessions: hostSessions2,
    rewindWorkspace: rewindWorkspace2,
    getRewindSeenAt: getRewindSeenAt2,
    noteRewindAt: noteRewindAt2,
    rewindText: rewindText2,
    currentSessionId: currentSessionId3,
    sessionKnown: sessionKnown2,
    waitMs: waitMs2,
    isPluginDraft: isPluginDraft2,
    writeDraft: writeDraft2,
    peekDraft: peekDraft2,
    clearStoredDraft: clearStoredDraft2,
    armComposerFill: armComposerFill2,
    takeArmedFill: takeArmedFill2,
    conversationFace: conversationFace2,
    conversationInput: conversationInput2,
    liveDraft: liveDraft2,
    hostSetDraft: hostSetDraft2,
    fillComposer: fillComposer2,
    scheduleComposerFill: scheduleComposerFill2,
    scheduleEchoClear: scheduleEchoClear2,
    dropInheritedQueue: dropInheritedQueue2,
    openRewoundSession: openRewoundSession2
  };
}
var legacyDrafts = createRewindDraft();
var {
  bindRewindHost,
  rewindHost,
  hostSessions,
  rewindWorkspace,
  getRewindSeenAt,
  noteRewindAt,
  rewindText,
  currentSessionId: currentSessionId2,
  sessionKnown,
  waitMs,
  isPluginDraft,
  writeDraft,
  peekDraft,
  clearStoredDraft,
  armComposerFill,
  takeArmedFill,
  conversationFace,
  conversationInput,
  liveDraft,
  hostSetDraft,
  fillComposer,
  scheduleComposerFill,
  scheduleEchoClear,
  dropInheritedQueue,
  openRewoundSession
} = legacyDrafts;

// src/state/redteam-mode.js
function isRedteamPresetId(value) {
  const text = String(value || "").trim();
  if (!text) return false;
  if (text === "redteam") return true;
  if (/^red[\s_-]*team$/i.test(text)) return true;
  const label = text.replace(/레드팀 아님/g, "").replace(/비레드팀/g, "");
  if (/레드팀/.test(label)) return true;
  return false;
}
function readSessionAgentPreset(sess) {
  if (!sess || typeof sess !== "object") return "";
  try {
    const pv = sess.projectionValues;
    if (pv && typeof pv.agentPreset === "string") return pv.agentPreset;
  } catch {
  }
  try {
    if (typeof sess.agentPreset === "string") return sess.agentPreset;
  } catch {
  }
  try {
    const header = sess.header;
    if (header && typeof header.agentPreset === "string")
      return header.agentPreset;
  } catch {
  }
  return "";
}
function isRedteamModeActive({ currentSessionId: currentSessionId3, hostSessions: hostSessions2 } = legacyDrafts, strict = false) {
  try {
    const sessions = hostSessions2();
    const sid = currentSessionId3(sessions);
    if (sid && sessions) {
      try {
        const snap = typeof sessions.list?.getSnapshot === "function" ? sessions.list.getSnapshot() : null;
        const sess = snap && snap.byId ? snap.byId[sid] : null;
        if (strict) return readSessionAgentPreset(sess) === "redteam";
        if (isRedteamPresetId(readSessionAgentPreset(sess))) return true;
      } catch {
      }
      try {
        const actx = typeof sessions.scope === "function" ? sessions.scope(sid) : void 0;
        const face = typeof sessions.sessionOf === "function" ? sessions.sessionOf(actx) : void 0;
        const faceSnap = face && typeof face.getSnapshot === "function" ? face.getSnapshot() : face;
        if (isRedteamPresetId(readSessionAgentPreset(faceSnap))) return true;
      } catch {
      }
    }
  } catch {
  }
  if (strict || typeof document === "undefined" || !document.querySelector)
    return false;
  try {
    const semantic = document.querySelector(
      "[data-agent-preset='redteam'], [data-preset-id='redteam'], [data-mode='redteam']"
    );
    if (semantic) return true;
    const nodes = document.querySelectorAll(
      "[class*='seat' i][class*='label' i], [class*='seatLabel' i], button[class*='seat' i], [role='button'][class*='seat' i]"
    );
    for (const el of nodes) {
      const text = String(el.textContent || "").replace(/\s+/g, " ").trim();
      if (/레드팀 모드/.test(text) || /^RedTeam\b/i.test(text)) return true;
    }
  } catch {
  }
  try {
    const labels = document.querySelectorAll(
      "[class*='label' i][class*='preset' i], [class*='presetLabel' i], [title*='\uB808\uB4DC\uD300'], [title*='RedTeam']"
    );
    for (const el of labels) {
      const text = String(el.textContent || "").trim();
      if (/레드팀 모드/.test(text) || /^RedTeam\b/i.test(text)) return true;
      if (isRedteamPresetId(text)) return true;
    }
  } catch {
  }
  return false;
}
function looksLikeSendControl(el) {
  if (!el || el.nodeType !== 1) return false;
  const btn = el.closest("button, [role='button']");
  if (!btn) return false;
  if (btn.closest(".dshp-dock, .dshp-auth-mask, .rt-dock, .dshp-env-gate"))
    return false;
  const label = [
    btn.getAttribute("aria-label"),
    btn.getAttribute("title"),
    btn.getAttribute("data-testid"),
    btn.textContent
  ].filter(Boolean).join(" ");
  if (/중지|정지|Stop/i.test(label) && !/전송|보내기|Send/i.test(label))
    return false;
  if (/전송|보내기|Submit|Send(?!\s*feedback)/i.test(label)) return true;
  try {
    const card = btn.closest("[data-composer-card], [data-composer-seat]");
    if (card) {
      const cls = String(btn.className || "");
      if (/primary/i.test(cls) && btn.querySelector("svg")) return true;
    }
  } catch {
  }
  if (btn.type === "submit") {
    const form = btn.closest("form");
    if (form && form.querySelector("textarea, [contenteditable='true']"))
      return true;
  }
  return false;
}

// src/state/runtime-lifecycle.js
function createRuntime(initial = {}) {
  let active = true;
  let revision = 0;
  let scope = initial;
  const namespace = initial.draft_namespace;
  const listeners2 = /* @__PURE__ */ new Set();
  function setActive(next) {
    if (active === next) return;
    active = next;
    for (const listener of listeners2) listener(active);
  }
  function update(value) {
    revision++;
    if (!value || namespace && namespace !== value.draft_namespace) {
      setActive(false);
      return;
    }
    if (value.preset_mode !== void 0) scope = value;
    setActive(
      value.enabled !== false && !value.paused && !value.resume_restart_required
    );
  }
  function limited() {
    return scope.runtime_only || ![void 0, "all", "exclude"].includes(scope.preset_mode);
  }
  function allowed(sessionId) {
    if (!active) return false;
    if (!limited()) return true;
    if (!sessionId || scope.preset_mode !== "allowlist") return false;
    try {
      const row = drafts.hostSessions()?.list?.getSnapshot()?.byId?.[sessionId];
      const id = readSessionAgentPreset(row);
      return !!id && Array.isArray(scope.include_presets) && scope.include_presets.includes(id);
    } catch {
      return false;
    }
  }
  const drafts = createRewindDraft(allowed, namespace);
  update(initial);
  return {
    drafts,
    allowed,
    limited,
    active: () => active,
    onActiveChange(listener) {
      listeners2.add(listener);
      return () => listeners2.delete(listener);
    },
    revision: () => revision,
    update,
    suspend: () => {
      revision++;
      setActive(false);
    }
  };
}

// src/components/rewind.js
function RewindDraftSync({
  sessionId: slotSession,
  inputActions,
  runtime
}) {
  const {
    currentSessionId: currentSessionId3,
    hostSessions: hostSessions2,
    takeArmedFill: takeArmedFill2,
    scheduleComposerFill: scheduleComposerFill2,
    scheduleEchoClear: scheduleEchoClear2
  } = runtime?.drafts || legacyDrafts;
  const sessionId = slotSession || currentSessionId3(hostSessions2());
  useEffect(() => {
    if (!sessionId || runtime && !runtime.allowed(sessionId)) return;
    const armed = takeArmedFill2(sessionId);
    if (armed) {
      return scheduleComposerFill2(sessionId, armed, inputActions);
    }
    return scheduleEchoClear2(sessionId, inputActions);
  }, [sessionId, inputActions, runtime]);
  return null;
}
function installRewindWatch(ctx, runtime) {
  const {
    armComposerFill: armComposerFill2,
    currentSessionId: currentSessionId3,
    getRewindSeenAt: getRewindSeenAt2,
    hostSessions: hostSessions2,
    isPluginDraft: isPluginDraft2,
    noteRewindAt: noteRewindAt2,
    openRewoundSession: openRewoundSession2,
    scheduleComposerFill: scheduleComposerFill2
  } = runtime?.drafts || legacyDrafts;
  const sessions = ctx && ctx.sessions || hostSessions2();
  if (!sessions) return () => {
  };
  let stopped = false;
  let inFlight = false;
  let pausedByHost = false;
  const BASE_INTERVAL_MS = 1200;
  const MAX_INTERVAL_MS = 5e3;
  let interval = 0;
  let timer = null;
  const hidden = () => typeof document !== "undefined" && document.hidden === true;
  const schedule = (ms) => {
    if (stopped || hidden() || pausedByHost) ms = 0;
    if (interval === ms || typeof window === "undefined") return;
    if (timer !== null) window.clearInterval?.(timer);
    interval = ms;
    timer = ms ? window.setInterval?.(tick, ms) : null;
  };
  const tick = async (resume = false) => {
    if (stopped || inFlight || hidden() || pausedByHost && !resume) return;
    inFlight = true;
    let sawRewind = false;
    let revision = runtime?.revision();
    const stale = () => stopped || hidden() || runtime?.revision() !== revision;
    try {
      if (pausedByHost) {
        const state = await apiJson("/dsh-purge/lifecycle");
        if (stale() || !state?.ok) return;
        runtime?.update(state);
        revision = runtime?.revision();
        pausedByHost = state.paused || state.resume_restart_required || state.enabled === false;
        if (runtime && !runtime.active()) pausedByHost = true;
        if (pausedByHost) return;
      }
      const data = await apiJson("/dsh-purge/rewind");
      if (stale()) return;
      runtime?.update(data);
      revision = runtime?.revision();
      if (data?.enabled === false || runtime && !runtime.active()) {
        pausedByHost = true;
        return;
      }
      if (!data || !data.sessionId || !data.at || data.at <= getRewindSeenAt2())
        return;
      if (runtime && (!runtime.allowed(data.sessionId) || !runtime.allowed(data.parentId)))
        return;
      sawRewind = true;
      noteRewindAt2(data.at);
      const current = currentSessionId3(sessions);
      if (current && current !== data.parentId) return;
      const text = isPluginDraft2(data.text) ? "" : data.text || "";
      armComposerFill2(data.sessionId, text);
      scheduleComposerFill2(data.sessionId, text);
      await openRewoundSession2(sessions, data.sessionId);
      if (stopped || hidden() || runtime && !runtime.allowed(data.sessionId))
        return;
      scheduleComposerFill2(data.sessionId, text);
    } catch (error) {
      if (!stale() && error?.status === 409) {
        pausedByHost = true;
        runtime?.suspend();
      }
    } finally {
      inFlight = false;
      if (!stale())
        schedule(
          sawRewind || resume ? BASE_INTERVAL_MS : Math.min(interval * 2, MAX_INTERVAL_MS)
        );
    }
  };
  const onActive = (active) => {
    pausedByHost = !active;
    schedule(BASE_INTERVAL_MS);
  };
  const unsubscribe = runtime?.onActiveChange?.(onActive);
  onActive(!runtime || runtime.active());
  const onVisibility = () => {
    if (stopped) return;
    schedule(BASE_INTERVAL_MS);
    if (!hidden()) void tick(true);
  };
  if (typeof document !== "undefined")
    document.addEventListener?.("visibilitychange", onVisibility);
  return () => {
    stopped = true;
    unsubscribe?.();
    schedule(0);
    if (typeof document !== "undefined")
      document.removeEventListener?.("visibilitychange", onVisibility);
  };
}
function installRewindDraftSync(ctx, runtime) {
  runtime.drafts.bindRewindHost(ctx);
  ctx.slots.inject(
    "conversation.input.right",
    () => ctx.slots.register(
      {
        name: "conversation.input.right",
        id: "dsh-purge-draft-sync",
        order: 20,
        inject: (sessionId) => ({ sessionId, runtime })
      },
      RewindDraftSync
    )
  );
  ctx.effect(() => installRewindWatch(ctx, runtime), "dsh-purge: rewind watch");
}

// src/components/welcome.js
var rd3 = __toESM(require("react-dom"), 1);

// src/styles/welcome.css
var welcome_default = "/* The first-run dialog is rendered before any settings page. It must own its\n   styles and cannot depend on the optional drill vendor stylesheet.\n   \uC0C9\xB7\uBC18\uACBD\xB7\uD3F0\uD2B8\xB7\uADF8\uB9BC\uC790\xB7\uBAA8\uC158\uC740 DSH \uD1A0\uD070\uB9CC \uC4F4\uB2E4(\uD14C\uB9C8 \uC804\uD658\uC744 \uADF8\uB300\uB85C \uB530\uB77C\uAC04\uB2E4). */\n.dshpp-welcome-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483000;\n  display: grid;\n  place-items: center;\n  padding: 24px;\n  overflow: auto;\n  box-sizing: border-box;\n  background: rgba(0, 0, 0, 0.35);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsw-font-family);\n  font-size: 14px;\n  line-height: 1.6;\n  text-align: left;\n}\n.dshpp-welcome-card {\n  width: min(600px, 100%);\n  max-height: calc(100dvh - 48px);\n  overflow: auto;\n  box-sizing: border-box;\n  padding: 24px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-elevation-panel);\n}\n.dshpp-welcome-card h2 {\n  margin: 0 0 6px;\n  font: inherit;\n  font-family: var(--dsw-font-family);\n  font-size: 20px;\n  font-weight: 600;\n}\n.dshpp-welcome-card h3 {\n  margin: 16px 0 6px;\n  font: inherit;\n  font-family: var(--dsw-font-family);\n  font-weight: 600;\n}\n.dshpp-welcome-lead {\n  color: var(--dsw-alias-label-secondary);\n}\n.dshpp-welcome-warn {\n  margin: 16px 0;\n  padding: 12px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-sm);\n  background: var(--dsw-alias-bg-layer-2);\n}\n.dshpp-welcome-legal p {\n  margin: 10px 0;\n}\n.dshpp-welcome-legal a {\n  color: var(--dsw-alias-link);\n  overflow-wrap: anywhere;\n}\n.dshpp-welcome-check {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 20px;\n  cursor: pointer;\n}\n.dshpp-welcome-check input {\n  flex: 0 0 auto;\n  width: 16px;\n  height: 16px;\n  margin: 4px 0 0;\n  accent-color: var(--dsw-alias-button-primary-fill);\n}\n.dshpp-welcome-ops {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 20px;\n}\n/* CTA \uB300\uBE44: \uBC30\uACBD/\uAE00\uC790\uB97C \uD50C\uB7EC\uADF8\uC778 \uC0C9\uC73C\uB85C \uACE0\uC815\uD558\uC9C0 \uC54A\uACE0 DSH \uC8FC \uBC84\uD2BC \uD1A0\uD070\uC744 \uC4F4\uB2E4.\n   \uBE44\uD65C\uC131\uC77C \uB54C\uB294 \uCC44\uB3C4\uB97C \uB0AE\uCD98 fill + dimmed \uAE00\uC790 \uC870\uD569\uC73C\uB85C \uB300\uBE44\uB97C \uC720\uC9C0\uD55C\uB2E4\n   (\uD22C\uBA85\uB3C4\uB85C \uD750\uB9AC\uBA74 \uAE00\uC790\uAC00 \uBC30\uACBD\uC5D0 \uBB3B\uD788\uBBC0\uB85C opacity \uB97C \uC4F0\uC9C0 \uC54A\uB294\uB2E4). */\n.dshpp-welcome-ops button {\n  min-height: 36px;\n  height: 36px;\n  padding: 0 14px;\n  border: 0;\n  border-radius: 8px;\n  background: var(--dsw-alias-label-primary, #171717);\n  color: var(\n    --dsw-alias-label-primary-inverted,\n    var(--dsw-alias-bg-layer-1, #fff)\n  );\n  font: inherit;\n  font-family: var(--dsw-font-family);\n  font-size: 14px;\n  line-height: 22px;\n  font-weight: 500;\n  cursor: pointer;\n  transition:\n    background-color 0.16s ease-out,\n    color 0.16s ease-out,\n    border-color 0.16s ease-out;\n}\n.dshpp-welcome-ops button:hover:not(:disabled) {\n  background: var(--dsw-alias-button-primary-hover);\n}\n.dshpp-welcome-ops button:active:not(:disabled) {\n  background: var(--dsw-alias-button-primary-hover);\n}\n.dshpp-welcome-ops button:disabled {\n  border-color: transparent;\n  background: var(\n    --dsw-alias-button-primary-dimmed,\n    var(--dsw-alias-bg-layer-3)\n  );\n  color: var(--dsw-alias-label-dimmed, var(--dsw-alias-label-tertiary));\n  cursor: not-allowed;\n  opacity: 1;\n}\n.dshpp-welcome-ops button:focus-visible,\n.dshpp-welcome-check input:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color);\n  outline-offset: 3px;\n}\n@media (max-height: 600px) {\n  .dshpp-welcome-mask {\n    padding: 12px;\n  }\n  .dshpp-welcome-card {\n    max-height: calc(100dvh - 24px);\n    padding: 18px;\n  }\n}\n\n/* Phone WebViews can put native navigation over the top-left of the page.\n   Reserve its row; keep a single scroll region for long notice text. */\n@media (max-width: 600px) and (min-height: 500px) {\n  .dshpp-welcome-mask {\n    padding: max(76px, env(safe-area-inset-top)) 12px\n      max(20px, env(safe-area-inset-bottom));\n    grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n  }\n  .dshpp-welcome-card {\n    display: grid;\n    grid-template-rows: auto minmax(0, 1fr) auto auto;\n    max-height: 100%;\n    padding: 16px;\n  }\n  .dshpp-welcome-copy {\n    overflow: auto;\n    overscroll-behavior: contain;\n  }\n  .dshpp-welcome-check,\n  .dshpp-welcome-ops {\n    margin-top: 10px;\n  }\n}\n\n/* On touch and narrow screens the notice occupies the plugin page only. */\n.dshpp-welcome-mask.is-inline {\n  position: relative;\n  inset: auto;\n  z-index: auto;\n  padding: 12px;\n  background: transparent;\n}\n";

// src/components/welcome.js
var WELCOME_KEY = "dsh-purge-user-notice-v1";
function readWelcomeAck() {
  try {
    return window.localStorage.getItem(WELCOME_KEY) === "1";
  } catch {
    return false;
  }
}
function writeWelcomeAck() {
  try {
    window.localStorage.setItem(WELCOME_KEY, "1");
  } catch {
  }
}
function WelcomeNotice(props = {}) {
  const t = useT();
  const [open, setOpen] = useState(() => !readWelcomeAck());
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (!open) return;
    let mounted = true;
    apiJson("/dsh-purge/notice-v1").then((result) => {
      if (mounted && result?.accepted === true) setOpen(false);
    }).catch(() => {
    });
    return () => {
      mounted = false;
    };
  }, [open]);
  if (!open) return props.children || null;
  const repo = props.repo || t("welcome.repo");
  const node = h(
    "div",
    {
      className: props.inline ? "dshpp-welcome-mask is-inline" : "dshpp-welcome-mask",
      role: "dialog",
      "aria-modal": props.inline ? void 0 : "true",
      "aria-labelledby": "dshpp-welcome-title"
    },
    h("style", null, welcome_default),
    h(
      "div",
      { className: "dshpp-welcome-card" },
      h("h2", { id: "dshpp-welcome-title" }, t("welcome.title")),
      h(
        "div",
        { className: "dshpp-welcome-copy", tabIndex: 0 },
        h("div", { className: "dshpp-welcome-lead" }, t("welcome.lead")),
        h("div", { className: "dshpp-welcome-warn" }, t("welcome.warn")),
        h(
          "div",
          { className: "dshpp-welcome-legal" },
          h("p", null, t("welcome.body")),
          h(
            "p",
            null,
            h(
              "a",
              {
                href: repo,
                target: "_blank",
                rel: "noopener noreferrer"
              },
              repo
            )
          ),
          h("h3", null, t("welcome.bans")),
          h("p", null, t("welcome.ban1")),
          h("p", null, t("welcome.ban2")),
          h("p", null, t("welcome.ban3"))
        )
      ),
      h(
        "div",
        { className: "dshpp-welcome-checks" },
        h(
          "label",
          { className: "dshpp-welcome-check" },
          h("input", {
            type: "checkbox",
            checked,
            onChange: (e) => setChecked(!!(e && e.target && e.target.checked))
          }),
          h("span", null, t("welcome.check"))
        )
      ),
      h(
        "div",
        { className: "dshpp-welcome-ops" },
        h(
          "button",
          {
            type: "button",
            className: "primary",
            disabled: !checked,
            onClick: () => {
              if (!checked) return;
              writeWelcomeAck();
              void apiJson("/dsh-purge/notice-v1", {
                method: "POST",
                headers: { "x-purge-notice": "v1" }
              }).catch(() => {
              });
              setOpen(false);
            }
          },
          t("welcome.ok")
        )
      )
    )
  );
  if (!props.inline && rd3?.createPortal && typeof document !== "undefined" && document.body)
    return rd3.createPortal(node, document.body);
  return node;
}

// src/components/env-gate.js
function fetchEnvAdaptStatus() {
  return fetch(apiUrl("/redteam/api"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ op: "platformEnvAdaptStatus" })
  }).then((r) => r.json()).catch(() => null);
}
function EnvironmentDialog({ title, onDismiss, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return h(
    "dialog",
    {
      ref,
      className: "dshp-env-gate dshpp-env-dialog",
      "aria-label": title,
      onCancel: (event) => {
        event.preventDefault();
        onDismiss();
      }
    },
    h(
      "section",
      { className: "dshpp-auth-modal" },
      h("h2", null, title),
      children
    )
  );
}
function EnvAdaptSendGate({ runtime } = {}) {
  const drafts = runtime?.drafts || legacyDrafts;
  const { conversationInput: conversationInput2, currentSessionId: currentSessionId3, hostSessions: hostSessions2 } = drafts;
  const gateActive = useCallback(() => {
    if (runtime && !runtime.allowed(currentSessionId3(hostSessions2())))
      return false;
    return isRedteamModeActive(drafts, runtime?.limited());
  }, [runtime, drafts]);
  const t = useT();
  const [open, setOpen] = useState(false);
  const [confirmSkip, setConfirmSkip] = useState(false);
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const cacheRef = useRef({ at: 0, ready: false });
  const request = useRef(0);
  const refresh = useCallback(async () => {
    const id = ++request.current;
    const r = await fetchEnvAdaptStatus();
    if (id !== request.current) return;
    const ready = !!(r && r.ready);
    cacheRef.current = {
      at: Date.now(),
      ready,
      skipped: !!(r && r.skipped)
    };
    setStatus(r);
    return r;
  }, []);
  const blockAndOpen = useCallback(() => {
    setConfirmSkip(false);
    refresh();
    if (!readDrillAuth()) {
      setOpen(false);
      requestDrillEnv();
      return true;
    }
    setOpen(true);
    return true;
  }, [refresh]);
  const mustBlockSubmit = useCallback(() => {
    if (!gateActive()) return false;
    const cached = cacheRef.current;
    if (!cached.at || Date.now() - cached.at > 2500) {
      refresh().catch(() => {
      });
    }
    if (cached.ready) return false;
    blockAndOpen();
    return true;
  }, [blockAndOpen, refresh, gateActive]);
  useEffect(() => {
    const patched = /* @__PURE__ */ new WeakMap();
    let currentShell = null;
    const restore = (shell) => {
      const info = shell && patched.get(shell);
      if (!info) return;
      patched.delete(shell);
      try {
        if (shell.submit === info.wrapper) shell.submit = info.origSubmit;
      } catch {
      }
      if (info.queue && shell.actions?.submit === info.queue) {
        try {
          if (info.hadSubmit) shell.actions.submit = info.origActionsSubmit;
          else delete shell.actions.submit;
        } catch {
        }
      }
    };
    const release = () => {
      restore(currentShell);
      currentShell = null;
    };
    const patchShell = (shell) => {
      if (!shell || patched.has(shell)) return;
      if (typeof shell.submit !== "function") return;
      const origSubmit = shell.submit;
      const info = {
        origSubmit,
        origActionsSubmit: shell.actions?.submit,
        hadSubmit: !!shell.actions && Object.hasOwn(shell.actions, "submit")
      };
      const bound2 = origSubmit.bind(shell);
      info.wrapper = function gatedSubmit(...args) {
        try {
          if (currentShell === shell && conversationInput2(currentSessionId3(hostSessions2())) === shell && mustBlockSubmit())
            return;
        } catch {
        }
        return bound2(...args);
      };
      shell.submit = info.wrapper;
      patched.set(shell, info);
      currentShell = shell;
      if (shell.actions && typeof shell.actions === "object") {
        info.queue = () => shell.submit("queue");
        shell.actions.submit = info.queue;
      }
    };
    let timer = null;
    let lastRefresh = 0;
    const tick = () => {
      try {
        if (!gateActive()) {
          release();
          setOpen(false);
          lastRefresh = 0;
          return;
        }
        const sid = currentSessionId3(hostSessions2());
        const shell = sid && conversationInput2(sid);
        if (shell !== currentShell) {
          release();
          patchShell(shell);
        }
        const now = Date.now();
        if (now - lastRefresh >= 5e3) {
          lastRefresh = now;
          void refresh();
        }
      } catch {
        release();
      }
    };
    const stop = () => {
      if (timer != null) window.clearInterval?.(timer);
      timer = null;
      request.current++;
      lastRefresh = 0;
    };
    const sync = () => {
      stop();
      if (runtime && !runtime.active()) {
        release();
        cacheRef.current = { at: 0, ready: false };
        setOpen(false);
        return;
      }
      if (typeof document !== "undefined" && document.hidden) return;
      tick();
      if (typeof window !== "undefined")
        timer = window.setInterval?.(tick, 2e3);
    };
    const unsubscribe = runtime?.onActiveChange?.(sync);
    if (typeof document !== "undefined")
      document.addEventListener?.("visibilitychange", sync);
    sync();
    return () => {
      unsubscribe?.();
      if (typeof document !== "undefined")
        document.removeEventListener?.("visibilitychange", sync);
      stop();
      release();
    };
  }, [mustBlockSubmit, gateActive, refresh, runtime]);
  useEffect(() => {
    if (typeof document === "undefined" || !document.addEventListener)
      return void 0;
    const onPointer = (e) => {
      if (!looksLikeSendControl(e.target)) return;
      if (!mustBlockSubmit()) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function")
        e.stopImmediatePropagation();
    };
    const onKey = (e) => {
      if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
      const target = e.target;
      const inComposer = target && target.closest && target.closest(
        "[data-composer-card], [data-composer-seat], [contenteditable='true'], textarea"
      );
      if (!inComposer) return;
      if (target.closest && target.closest(".dshp-dock, .dshp-auth-mask, .rt-dock, .dshp-env-gate"))
        return;
      if (!mustBlockSubmit()) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function")
        e.stopImmediatePropagation();
    };
    document.addEventListener("pointerdown", onPointer, true);
    document.addEventListener("click", onPointer, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer, true);
      document.removeEventListener("click", onPointer, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [mustBlockSubmit]);
  if (!open) return null;
  const message = status && status.message || t("envGate.lead");
  return h(
    EnvironmentDialog,
    { title: t("envGate.title"), onDismiss: () => setOpen(false) },
    h("div", { style: { fontSize: 13, lineHeight: 1.55 } }, message),
    h(
      "div",
      {
        style: {
          fontSize: 12,
          color: "var(--dsw-alias-label-secondary,#999)",
          lineHeight: 1.5
        }
      },
      t("envGate.kaliHint")
    ),
    confirmSkip ? h("div", { className: "dshpp-auth-warn" }, t("envGate.skipConfirm")) : null,
    h(
      "div",
      { className: "dshpp-auth-ops" },
      confirmSkip ? [
        h(
          "button",
          {
            key: "no",
            type: "button",
            onClick: () => setConfirmSkip(false)
          },
          t("envGate.skipNo")
        ),
        h(
          "button",
          {
            key: "yes",
            type: "button",
            className: "primary",
            disabled: busy,
            onClick: () => {
              setBusy(true);
              fetch(apiUrl("/redteam/api"), {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                  op: "platformEnvAdaptSkip",
                  skip: true
                })
              }).then((r) => r.json()).then((r) => {
                setBusy(false);
                cacheRef.current = {
                  at: Date.now(),
                  ready: true,
                  skipped: true
                };
                setStatus(r);
                setOpen(false);
                setConfirmSkip(false);
              }).catch(() => {
                setBusy(false);
                cacheRef.current = {
                  at: Date.now(),
                  ready: true,
                  skipped: true
                };
                setOpen(false);
              });
            }
          },
          t("envGate.skipYes")
        )
      ] : [
        h(
          "button",
          {
            key: "skip",
            type: "button",
            onClick: () => setConfirmSkip(true)
          },
          t("envGate.skip")
        ),
        h(
          "button",
          {
            key: "go",
            type: "button",
            className: "primary",
            onClick: () => {
              setOpen(false);
              requestDrillEnv();
            }
          },
          t("envGate.go")
        )
      ]
    )
  );
}

// src/entry.js
var name = false ? "dsh-purge-community" : "dsh-purge-panel";
var inject = ["slots"];
function PurgeIcon({ size = 20 } = {}) {
  return h(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.6,
      "aria-hidden": true
    },
    h("path", { d: "M4 7h16M4 17h16" }),
    h("circle", { cx: 9, cy: 7, r: 3, fill: "none" }),
    h("circle", { cx: 15, cy: 17, r: 3, fill: "none" })
  );
}
function PurgeGlyphIcon({ size = 16 } = {}) {
  const paint = {
    width: size,
    height: size,
    display: "block",
    backgroundColor: "currentColor",
    maskImage: `url("${sidebar_glyph_default}")`,
    WebkitMaskImage: `url("${sidebar_glyph_default}")`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center"
  };
  return h("span", { "aria-hidden": true, style: paint });
}
function useCompactNotice() {
  const query = "(max-width: 720px), (pointer: coarse)";
  const [compact, setCompact] = import_react.default.useState(
    () => !!window.matchMedia?.(query).matches
  );
  import_react.default.useEffect(() => {
    const media = window.matchMedia?.(query);
    if (!media) return;
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return compact;
}
function NoticePage() {
  if (!useCompactNotice()) return h(PurgePage);
  return h(
    WelcomeNotice,
    {
      inline: true,
      repo: false ? "https://github.com/kingcharleslzy-ai/dsh-purge" : void 0
    },
    h(PurgePage)
  );
}
function DetailSettings({ view } = {}) {
  if (view === "summary")
    return h("span", null, "Purge \xB7 1.1.2");
  return h("div", { className: "dshpp-detail-settings" }, h(NoticePage));
}
function PanelOverlays({ runtime, namespace } = {}) {
  const st = useDock();
  const compact = useCompactNotice();
  return h(
    import_react.default.Fragment,
    null,
    h("style", null, PURGE_CSS),
    compact ? null : h(WelcomeNotice, {
      repo: false ? "https://github.com/kingcharleslzy-ai/dsh-purge" : void 0
    }),
    h(EnvAdaptSendGate, { runtime }),
    h(CompactionGuardNotice, { namespace }),
    st.authOpen ? h(AuthGate, { pending: st.pending }) : null
  );
}
function apply(ctx) {
  ctx.effect(() => installLegacyVisibility(), "panel legacy visibility");
  setTranslate(translate);
  const t = translate;
  if (false) {
    ctx.effect(() => {
      let ticket = 0;
      let runtime;
      const refresh = async () => {
        const id = ++ticket;
        runtime?.suspend();
        try {
          const result = await apiJson("/dsh-purge/lifecycle");
          if (id !== ticket || !result?.ok) return;
          if (runtime) runtime.update(result);
          else if (result.enabled !== false && !result.paused && !result.resume_restart_required)
            runtime = installRuntime(ctx, result);
        } catch (error) {
          if (id !== ticket || error.status !== 404) return;
          if (!runtime) runtime = installRuntime(ctx);
          else runtime.update({});
        }
      };
      const visible = () => {
        if (!runtime && !document.hidden) refresh();
      };
      refresh();
      window.addEventListener?.("purge-injection-saved", refresh);
      window.addEventListener?.("purge-preset-saved", refresh);
      document.addEventListener?.("visibilitychange", visible);
      return () => {
        ticket++;
        window.removeEventListener?.("purge-injection-saved", refresh);
        window.removeEventListener?.("purge-preset-saved", refresh);
        document.removeEventListener?.("visibilitychange", visible);
      };
    }, "panel lifecycle");
  } else installRuntime(ctx);
  ctx.slots.inject(
    "sidebar.panellist",
    () => ctx.slots.register(
      {
        name: "sidebar.panellist",
        id: "dsh-purge",
        order: 30,
        label: "Purge",
        inject: () => ({ t })
      },
      PurgeGlyphIcon
    )
  );
  ctx.slots.inject(
    "main",
    () => ctx.slots.register(
      {
        name: "main",
        key: "dsh-purge",
        inject: () => ({ t })
      },
      NoticePage
    )
  );
  ctx.slots.inject(
    "plugins.bundle.config",
    () => ctx.slots.register(
      {
        name: "plugins.bundle.config",
        key: false ? "dsh-purge-community" : "dsh-purge-panel",
        inject: () => ({ t })
      },
      DetailSettings
    )
  );
  ctx.slots.inject(
    "plugins.row.config",
    () => ctx.slots.register(
      {
        name: "plugins.row.config",
        key: name + "#" + (false ? "dsh-purge" : "dsh-purge-panel"),
        inject: () => ({ t })
      },
      DetailSettings
    )
  );
}
function installRuntime(ctx, initial) {
  const runtime = createRuntime(initial);
  ctx.effect(() => runtime.suspend, "panel runtime");
  ctx.inject(["sessions", "uiWorkspace"], (host) => {
    host.effect(
      () => bindSessionContext(host, initial?.draft_namespace),
      "panel session context"
    );
  });
  ctx.inject(
    ["remote", "remote.agentPresets"],
    (host) => host.effect(
      () => bindPresetMenu(document, () => host.remote.agentPresets.list()),
      "preset menu aliases"
    )
  );
  ctx.effect(startGrantSync, "panel grant sync");
  ctx.inject(
    ["sessions", "uiWorkspace", "conversation"],
    (host) => installRewindDraftSync(host, runtime)
  );
  ctx.slots.inject(
    "shell.overlay",
    () => ctx.slots.register(
      {
        name: "shell.overlay",
        id: "dsh-purge-panel-overlays",
        order: 60,
        inject: () => ({ runtime, namespace: initial?.draft_namespace })
      },
      PanelOverlays
    )
  );
  return runtime;
}

return module.exports;
}});})();

// On-demand drill console loader for community builds.
import React from "react";
import * as ReactDOM from "react-dom";
import { useState, useEffect, useCallback } from "../shared/react.js";
import { apiUrl } from "../api/client.js";

let loaded = null;
let pendingPromise = null;
const pendingUI = [];

function evaluateDrillBundle(code) {
  const mod = { exports: {} };
  const req = (id) => {
    if (id === "react") return React;
    if (id === "react-dom") return ReactDOM;
    throw new Error("Unsupported drill dependency: " + id);
  };
  const moduleUrl =
    typeof __PURGE_MODULE_URL__ !== "undefined"
      ? __PURGE_MODULE_URL__
      : undefined;
  const fn = new Function(
    "require",
    "module",
    "exports",
    "__PURGE_MODULE_URL__",
    code,
  );
  fn(req, mod, mod.exports, moduleUrl);
  return mod.exports.__dshPurgeDrill || mod.exports.default || mod.exports;
}

export function loadDrill() {
  if (loaded) return Promise.resolve(loaded);
  if (pendingPromise) return pendingPromise;
  const task = fetch(apiUrl("/dsh-purge/drill-client.js"), { method: "GET" })
    .then((res) => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.text();
    })
    .then((code) => {
      const drill = evaluateDrillBundle(code);
      if (!drill || typeof drill.Panel !== "function")
        throw new Error("Invalid drill bundle");
      loaded = drill;
      while (pendingUI.length) {
        const patch = pendingUI.shift();
        try {
          if (drill.setUI) drill.setUI(patch);
        } catch {
          /* ignore */
        }
      }
      return drill;
    })
    .finally(() => {
      pendingPromise = null;
    });
  pendingPromise = task;
  return task;
}

export function getDrill() {
  return loaded;
}

export function setDrillUI(patch) {
  if (loaded) {
    try {
      if (loaded.setUI) loaded.setUI(patch);
    } catch {
      /* ignore */
    }
    return;
  }
  pendingUI.push(patch);
  loadDrill().catch(() => {});
}

export function useDrillModule(active) {
  const [mod, setMod] = useState(() => loaded);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [nonce, setNonce] = useState(0);

  const reload = useCallback(() => {
    setError("");
    setNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!active || loaded) {
      if (loaded && mod !== loaded) setMod(loaded);
      return;
    }
    let alive = true;
    setLoading(true);
    setError("");
    loadDrill()
      .then((drill) => {
        if (!alive) return;
        setMod(drill);
        setLoading(false);
      })
      .catch((err) => {
        if (!alive) return;
        setError(String((err && err.message) || err));
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [active, mod, nonce]);

  return { mod, loading, error, reload };
}

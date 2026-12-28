// Synchronous drill loader for standalone builds and tests.
// In --community builds, esbuild swaps this for drill-loader-lazy.js so the
// ~220 KB drill console is fetched on demand from /dsh-purge/drill-client.js.
import { __dshPurgeDrill } from "./drill.js";

export function getDrill() {
  return __dshPurgeDrill;
}

export function setDrillUI(patch) {
  try {
    if (__dshPurgeDrill && __dshPurgeDrill.setUI) __dshPurgeDrill.setUI(patch);
  } catch {
    /* ignore */
  }
}

export function useDrillModule() {
  return { mod: __dshPurgeDrill, loading: false, error: "", reload: () => {} };
}

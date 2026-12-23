import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { transformSync } from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { act, create } from "react-test-renderer";
import * as locale from "../src/shared/locale.js";

// Transform one component file at a time. Never resolve the panel dependency
// tree or load the host. Only the supplied stubs and real locale are available.
function isolated(name, stubs) {
  const file = new URL("../src/components/" + name + ".js", import.meta.url);
  const { code } = transformSync(readFileSync(file, "utf8"), { format: "cjs" });
  const module = { exports: {} };
  const imports = new Map(
    Object.entries({
      "../shared/locale.js": locale,
      "../shared/react.js": { ...React, h: React.createElement },
      ...stubs,
    }),
  );
  runInNewContext(
    code,
    {
      module,
      require: (id) => imports.get(id) ?? {},
      __PANEL_VERSION__: "test",
    },
    { filename: name },
  );
  return module.exports;
}

afterEach(() => locale.setTranslate(undefined));
const { StatusStrip, LayoutNotice, VersionNotice } = isolated("page", {
  "./primitives.js": { HelpTip: ({ children }) => children },
  "./patch-status.js": { patchEvidence: () => ({ kind: "unknown" }) },
});
const render = (component, info) =>
  renderToStaticMarkup(React.createElement(component, { info }));

test("host language switches refresh the compatibility tip and layout notices", () => {
  let lang = locale.en;
  locale.setTranslate((key) => lang[key]);
  const compat = {
    compatibility: {
      level: "qualified",
      message:
        "DSH 0.3.0-rc.4: 항목별 패치 앵커 회귀 검증을 통과했으므로 바로 적용할 수 있습니다. 기록 전에 자동 백업합니다.",
    },
  };
  const electron = {
    host_layout: {
      note: "현재 서비스가 app.asar 아카이브에서 실행 중입니다; 이 증거만으로는 언팩 디렉터리의 내용이 로드되었다고 볼 수 없습니다. runtime/bin 경로를 찾을 수 없습니다.",
    },
  };
  const tauri = {
    host_layout: {
      family: "tauri",
      note: "Tauri Desktop: 관리 아카이브의 DSH 1.2 및 CLI 진입점을 확인했습니다. 이 진단은 현재 진입점만 읽고 패키지를 교체하지 않습니다.",
    },
  };
  for (lang of [locale.en, locale.ko, locale.en]) {
    const english = lang === locale.en;
    assert.match(
      render(StatusStrip, compat),
      english ? /0\.3\.0-rc\.4 passed regression/ : /항목별 패치 앵커/,
    );
    assert.match(
      render(LayoutNotice, electron),
      english
        ? /app\.asar.*does not confirm.*runtime\/bin was not found/
        : /로드되었다고 볼 수 없습니다/,
    );
    assert.match(
      render(LayoutNotice, tauri),
      english ? /Verified DSH 1\.2/ : /관리 아카이브의 DSH/,
    );
  }
});

test("status failures show translated notices and escape unknown dynamic details", () => {
  locale.setTranslate((key) => locale.en[key]);
  assert.match(
    render(VersionNotice, {
      ok: false,
      error:
        "인터페이스에 연결할 수 없습니다. DSH가 실행 중인지 확인한 뒤 Ctrl+F5로 새로고침해 주세요",
    }),
    /press Ctrl\+F5\. Host/,
  );
  assert.match(
    render(VersionNotice, { ok: false, error: "<file> & {error}" }),
    /&lt;file&gt; &amp; \{error\}/,
  );
});

test("compaction alert translates a mock warning again when the locale changes", async () => {
  let lang = locale.en;
  locale.setTranslate((key) => lang[key]);
  const { CompactionGuardSection } = isolated("compaction-guard", {
    "../api/client.js": {
      apiJson: async () => ({
        warning: "올바르지 않은 세션 식별자입니다",
        mode: "off",
      }),
    },
    "../state/session-context.js": { useCurrentSessionId: () => null },
    "./patch-status.js": { Switch: () => null },
    "./primitives.js": { Btn: () => null },
  });
  let tree;
  const view = () =>
    React.createElement(CompactionGuardSection, { active: false });
  try {
    await act(async () => {
      tree = create(view());
    });
    const alert = () => tree.root.findByProps({ role: "alert" }).children[0];
    assert.equal(alert(), "Invalid session ID.");
    lang = locale.ko;
    act(() => tree.update(view()));
    assert.equal(alert(), "올바르지 않은 세션 식별자입니다");
  } finally {
    act(() => tree?.unmount());
  }
});

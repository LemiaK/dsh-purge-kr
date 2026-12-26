process.env.PANEL_CLIENT = require("path").join(__dirname, "..", "client.js");
const fs = require("fs"),
  vm = require("vm"),
  assert = require("assert");
const React = require("react"),
  { create, act } = require("react-test-renderer");
const calls = [],
  writes = [],
  seats = [],
  definitions = [];
const headStyles = [],
  lifecycle = [];
const doc = {
  head: {
    append(node) {
      headStyles.push(node);
    },
  },
  createElement(tag) {
    assert.equal(tag, "style");
    return {
      setAttribute() {},
      textContent: "",
      remove() {
        const index = headStyles.indexOf(this);
        if (index >= 0) headStyles.splice(index, 1);
      },
    };
  },
};
let plugin,
  dict = {};
const responses = {
  "/dsh-purge/status": {
    ok: true,
    surface: "desktop",
    ai_base: "/fixture",
    patches_total: 68,
    patches_applied: 66,
    patches_skipped: 2,
    patches_pending: 0,
    patch_status: {},
    patches: [],
    plugin_version: "1.1.71",
    has_backup: true,
  },
  "/dsh-purge/update": { versions: [], channel: "stable" },
  "/dsh-purge/override": {
    ok: true,
    content: "Existing test prompt",
    defaultContent: "Default test prompt",
  },
  "/dsh-purge/own-servers": { ok: true, content: "example.test" },
  "/dsh-purge/hooks-deny": { ok: true, hooksDenyBypass: false },
  "/dsh-purge/drill-grant": { ok: true, granted: false },
};
const storage = {
  getItem: (key) => (key === "dsh-purge-language" ? "ko" : null),
  setItem: () => {},
  removeItem: () => {},
};
const win = {
  location: { origin: "http://test", href: "http://test" },
  localStorage: storage,
  sessionStorage: storage,
  setTimeout,
  clearTimeout,
  addEventListener() {},
  removeEventListener() {},
  __ModuleLoader__: {
    load: ({ factory }) => {
      plugin = factory((n) => (n === "react" ? React : require(n)));
    },
  },
};
const sandbox = {
  window: win,
  document: doc,
  localStorage: storage,
  __PURGE_LANGUAGE_OVERRIDE__: "ko",
  console,
  AbortController,
  URL,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  fetch: async (url, init = {}) => {
    const path = new URL(url, "http://test").pathname;
    calls.push(path);
    if (init.method === "POST") writes.push(path);
    return {
      ok: true,
      status: 200,
      text: async () => JSON.stringify(responses[path] || { ok: true }),
      json: async () => responses[path] || { ok: true },
    };
  },
};
vm.runInNewContext(
  fs.readFileSync(
    process.env.PANEL_CLIENT || "../dsh-purge-ui/client.js",
    "utf8",
  ),
  sandbox,
);
const ctx = {
  locale: {
    register: (_, v) => {
      dict = v.ko;
      return () => {};
    },
    bind: () => (k) => dict[k] || k,
  },
  effect: (fn, name) => {
    const dispose = fn();
    lifecycle.push({ name, dispose });
    return dispose;
  },
  slots: {
    inject: (_, fn) => fn(),
    register: (spec, body) => {
      seats.push({ spec, body });
      return () => {};
    },
  },
  sidebarRight: { openTab() {} },
  sidebarRightTabs: {
    register: (d) => {
      definitions.push(d);
      return () => {};
    },
  },
  inject: (deps, fn) => {
    if (deps[0] === "sidebarRightTabs" || deps[0] === "sessions") fn(ctx);
  },
};
plugin.apply(ctx);
assert.equal(
  headStyles.length,
  1,
  "Legacy visibility must install before any overlay is rendered",
);
assert(
  headStyles[0].textContent.includes(".dshp-dock{display:none!important}"),
);
if (process.env.PANEL_CLIENT) {
  assert.equal(plugin.name, "dsh-purge-panel");
  assert(!seats.some((seat) => seat.spec.id === "dsh-purge-rewind"));
}
const railSeat = seats.find((x) => x.spec.name === "sidebar.panellist");
assert(railSeat, "left rail entry is registered");
assert.equal(railSeat.spec.id, "dsh-purge");
const pageSeat = seats.find((x) => x.spec.name === "main");
assert(pageSeat, "full page is registered on the main slot");
assert.equal(pageSeat.spec.key, "dsh-purge");
const body = pageSeat.body;
const test = async () => {
  let tree;
  await act(async () => {
    tree = create(React.createElement(body, { t: ctx.locale.bind() }));
    await new Promise((r) => setTimeout(r, 10));
  });
  const root = tree.root;
  const btn = (text) =>
    root.findAllByType("button").find((x) => x.children.join("") === text);
  const area = (label) =>
    root.findAllByType("textarea").find((x) => x.props["aria-label"] === label);
  // 1.7.18 부터 상태 페이지에는 '새로 고침' 버튼이 없고, 오른쪽 위 "마지막 스캔 · 눌러서 새로 고침" 텍스트 스위치로 바뀌었다.
  const scan = () =>
    root
      .findAllByType("button")
      .find((x) => String(x.props.className || "").includes("dshpp-scan"));
  assert.equal(area("프롬프트 내용").props.value, "Existing test prompt");
  await act(async () => btn("프롬프트").props.onClick());
  await act(async () =>
    area("프롬프트 내용").props.onChange({
      target: { value: "UNSAVED prompt" },
    }),
  );
  await act(async () => btn("더 보기").props.onClick());
  await act(async () =>
    area("서버 목록").props.onChange({
      target: { value: "unsaved.example.test" },
    }),
  );
  await act(async () => btn("상태").props.onClick());
  await act(async () => {
    scan().props.onClick();
    await new Promise((r) => setTimeout(r, 10));
  });
  assert.equal(area("프롬프트 내용").props.value, "UNSAVED prompt");
  assert.equal(area("서버 목록").props.value, "unsaved.example.test");
  responses["/dsh-purge/status"].plugin_version = "2.0.0";
  await act(async () => {
    scan().props.onClick();
    await new Promise((r) => setTimeout(r, 10));
  });
  assert(
    root
      .findAll((x) => x.props.role === "status")
      .some((x) => x.children.join("").includes("백엔드 버전 2.0.0")),
    "Compatibility banner must follow refreshed status",
  );
  assert.equal(
    writes.length,
    0,
    "Opening, changing tabs and refreshing must not write configuration",
  );
  assert(
    !root
      .findAllByType("button")
      .some((x) =>
        /dshp-launch|hero-chip|tab-btn/.test(x.props.className || ""),
      ),
  );
  await act(async () => tree.unmount());
  if (process.env.PANEL_CLIENT) {
    const overlay = seats.find(
      (x) => x.spec.id === "dsh-purge-panel-overlays",
    ).body;
    let o;
    await act(async () => {
      o = create(React.createElement(overlay));
    });
    const dialogs = () => o.root.findAll((x) => x.props.role === "dialog");
    assert.equal(
      dialogs().length,
      1,
      "first-run welcome notice is restored into the overlay",
    );
    assert(JSON.stringify(o.toJSON()).includes("사용자 안내"));
    assert(
      !o.root
        .findAllByType("button")
        .some((x) =>
          /dshp-launch|hero-chip|tab-btn/.test(x.props.className || ""),
        ),
      "no legacy launcher buttons in the overlay",
    );
    await act(async () => {
      o.root.findByType("input").props.onChange({ target: { checked: true } });
    });
    await act(async () => {
      o.root
        .findAllByType("button")
        .find((x) => x.children.join("") === "확인하고 계속")
        .props.onClick();
    });
    assert.equal(dialogs().length, 0, "acknowledging closes the notice");
    await act(async () => o.unmount());
    assert.equal(
      headStyles.length,
      1,
      "Unmounting an overlay must not expose the legacy dock",
    );
    lifecycle.find((x) => x.name === "panel legacy visibility").dispose();
    assert.equal(
      headStyles.length,
      0,
      "Disabling the plugin must remove only its owned visibility style",
    );
    responses["/dsh-purge/status"].plugin_version = "2.0.0";
    await act(async () => {
      tree = create(React.createElement(body, { t: ctx.locale.bind() }));
      await new Promise((r) => setTimeout(r, 10));
    });
    assert(
      tree.root
        .findAll((x) => x.props.role === "status")
        .some((x) => x.children.join("").includes("백엔드 버전 2.0.0")),
    );
    await act(async () => tree.unmount());
    responses["/dsh-purge/status"] = { ok: false, error: "unavailable" };
    await act(async () => {
      tree = create(React.createElement(body, { t: ctx.locale.bind() }));
      await new Promise((r) => setTimeout(r, 10));
    });
    assert(
      tree.root
        .findAll((x) => x.props.role === "status")
        .some((x) =>
          x.children.join("").includes("상태 읽기 실패: unavailable"),
        ),
    );
    await act(async () => tree.unmount());
    assert.deepEqual(
      writes,
      ["/dsh-purge/notice-v1"],
      "only explicit acknowledgement writes",
    );
    win.matchMedia = () => ({
      matches: true,
      addEventListener() {},
      removeEventListener() {},
    });
    await act(async () => {
      o = create(React.createElement(overlay));
    });
    assert.equal(
      dialogs().length,
      0,
      "compact host navigation remains accessible",
    );
    await act(async () => o.unmount());
    await act(async () => {
      o = create(React.createElement(body));
    });
    assert.equal(dialogs().length, 1);
    assert.ok(dialogs()[0].props.className.includes("is-inline"));
    await act(async () => o.unmount());
    responses["/dsh-purge/notice-v1"] = { accepted: true };
    await act(async () => {
      o = create(React.createElement(body));
    });
    assert.equal(
      dialogs().length,
      0,
      "server receipt survives lost local storage",
    );
    await act(async () => o.unmount());
    console.log(
      "PASS: isolated overlay, first-run welcome notice, upstream version warning, unavailable service warning, retired composer slot absent",
    );
  }
  console.log(
    "PASS: native registry, persistent tab, loaded values, draft preservation across tabs and refresh, no implicit writes, no legacy launchers",
  );
  // 드릴 콘솔: 옛 버전은 바깥 dock 이 .rt-* CSS 를 <head> 에 주입했는데 리팩터링 때 사라져서, 패널이 오른쪽 사이드바에서
  // 완전히 스타일 없이 떴다. 이 검사는 "CSS 가 컴포넌트와 함께 나가야 한다"와 "컨테이너가 늘어나야 한다"를 지킨다.
  const bundleText = fs.readFileSync(process.env.PANEL_CLIENT, "utf8");
  assert(
    bundleText.includes("data-dsh-purge-drill"),
    "drill stylesheet must be attached by the panel",
  );
  assert(
    bundleText.includes(".rt-dock.rt-embedded"),
    "the drill CSS itself must ship in the bundle",
  );
  assert(
    /\.dshpp-native-drill\s*\{[^}]*min-height:\s*72vh/.test(bundleText),
    "the drill container must reserve height inside the narrow sidebar",
  );
  console.log(
    "PASS: drill stylesheet is attached and the container reserves space in the sidebar",
  );
};
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

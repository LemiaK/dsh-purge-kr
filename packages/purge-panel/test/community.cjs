process.env.PANEL_CLIENT = require("path").join(
  __dirname,
  "../../..",
  "client.js",
);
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
    paused: false,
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
    compatibility: {
      host_version: "0.2.1-rc.1",
      level: "qualified",
      message: "qualified fixture",
    },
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
  "/dsh-purge/boost": { ok: true, enabled: true },
  "/dsh-purge/locale": JSON.parse(
    fs.readFileSync(
      require("node:path").resolve(__dirname, "../src/shared/locales/ko.json"),
      "utf8",
    ),
  ),
  "/dsh-purge/selfcheck": {
    ok: true,
    host: "/fixture",
    host_version: "0.2.1-rc.1",
    qualified: true,
    level: "qualified",
    patch: { applied: 74, total: 82 },
    layers: [
      {
        title: "샌드박스 confine 직통",
        kind: "host",
        ids: [15],
        ok: true,
        applied: 1,
        required: 1,
        total: 1,
      },
      {
        title: "파일 시스템 울타리 비활성화",
        kind: "host",
        ids: [16],
        ok: false,
        applied: 0,
        required: 1,
        total: 1,
      },
    ],
    summary: {
      host: { ok: false, passed: 1, total: 2 },
      runtime: { ok: true, passed: 1, total: 1 },
      config: { ok: true, passed: 1, total: 1 },
      layout: { ok: true, passed: 1, total: 1 },
    },
    hints: [],
  },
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
    if (init.method === "POST")
      writes.push({ path, body: JSON.parse(init.body) });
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
    bind:
      () =>
      (k, args = {}) =>
        String(dict[k] || k).replace(/\{(\w+)\}/g, (_, n) => args[n] ?? ""),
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
  assert.equal(plugin.name, "dsh-purge-community");
  assert(!seats.some((seat) => seat.spec.id === "dsh-purge-rewind"));
}
const railSeat = seats.find((x) => x.spec.name === "sidebar.panellist");
assert(railSeat, "left rail entry is registered");
assert.equal(railSeat.spec.id, "dsh-purge");
const pageSeat = seats.find((x) => x.spec.name === "main");
assert(pageSeat, "full page is registered on the main slot");
assert.equal(pageSeat.spec.key, "dsh-purge");
const body = pageSeat.body;

responses["/dsh-purge/community"] = {
  version: "1.2.0",
  compatibility: {
    host_version: "0.2.1-rc.1",
    message: "Runtime tested; binary patches disabled",
  },
  backups: [
    {
      id: "backup-fixture",
      created_at: "2026-10-17T00:00:00Z",
      reason: "manual",
      plugins: [{ version: "1.1.71" }],
    },
  ],
};
win.confirm = () => true;
(async () => {
  let tree;
  await act(async () => {
    tree = create(React.createElement(body, { t: ctx.locale.bind() }));
    await new Promise((r) => setTimeout(r, 15));
  });
  const root = tree.root,
    button = (text) =>
      root.findAllByType("button").find((x) => x.children.join("") === text);
  assert(
    root
      .findAllByType("h1")
      .some((x) =>
        x.children.some(
          (child) => typeof child === "string" && child.trim() === "Purge",
        ),
      ),
    "page title renders",
  );
  assert(
    root
      .findAllByProps({ className: "pg-edition" })
      .some((x) => x.children.join("") === "Global Edition"),
    "shell renders Global Edition as the title subtitle",
  );
  assert(
    root
      .findAllByProps({ className: "pg-brand-mark" })
      .some((x) => x.findAllByType("svg").length === 1),
    "shell renders the clean Purge glyph to the left of the title",
  );
  const tablist = root.findByProps({ role: "tablist" });
  assert(
    String(tablist.props.className || "").includes("pg-segments"),
    "segmented pill tablist renders",
  );
  assert.equal(
    tablist.findAllByProps({ className: "pg-segment-pill is-ready" }).length,
    1,
    "sliding segmented pill indicator renders inside the tablist",
  );
  assert.equal(
    tablist.props.style["--purge-at"],
    0,
    "initial active segment index is 0",
  );
  assert(
    root
      .findAllByType("button")
      .some(
        (x) => x.props.role === "tab" && x.props["data-label"] === "모의해킹",
      ),
    "the drill tab keeps the 모의해킹 label",
  );
  const navTabs = root
    .findAllByType("button")
    .filter((x) => x.props.role === "tab");
  assert.equal(navTabs.length, 7, "shell renders all seven tabs");
  for (const tab of navTabs)
    assert.equal(
      root.findAllByProps({ id: tab.props["aria-controls"] }).length,
      1,
      "every tab points at one existing tabpanel",
    );
  assert.equal(
    root.findAllByType("details").length,
    0,
    "status view uses no collapsible details disclosures",
  );
  assert(
    JSON.stringify(tree.toJSON()).includes("0.2.1-rc.1"),
    "the top bar reports the host version from the backend",
  );
  assert(
    root
      .findAllByType("button")
      .some((x) => String(x.props.className || "").includes("dshpp-scan")),
    "status page scan action renders in the community build",
  );
  assert(
    JSON.stringify(tree.toJSON()).includes("Hooks 차단"),
    "hooks deny section renders in the community build",
  );
  const selfcheckTree = JSON.stringify(tree.toJSON());
  assert(selfcheckTree.includes("자체 점검"), "self-check block renders");
  assert(
    selfcheckTree.includes("강화 섹션"),
    "boost toggle renders directly on the status page",
  );
  assert(
    selfcheckTree.includes("파일 시스템 울타리 비활성화"),
    "failing self-check layer surfaces immediately without clicking",
  );
  assert(
    selfcheckTree.includes("#16") || selfcheckTree.includes("1개 계층 미적용"),
    "self-check surfaces the failing layer summary",
  );
  await act(async () => {
    button("계층 보기").props.onClick();
    await new Promise((r) => setTimeout(r, 15));
  });
  assert(
    JSON.stringify(tree.toJSON()).includes("샌드박스 confine 직통"),
    "toggling layer view shows passing layers too",
  );
  assert.equal(writes.length, 0, "opening never writes configuration");
  assert.equal(
    button("적용").props.disabled,
    false,
    "community build keeps 적용 usable on status tab",
  );
  const click = async (label) =>
    act(async () => {
      button(label).props.onClick();
      await new Promise((r) => setTimeout(r, 15));
    });
  await click("설정");
  assert.equal(
    root.findByProps({ role: "tablist" }).props.style["--purge-at"],
    6,
    "segmented pill index tracks the active tab",
  );
  assert.equal(
    root.findAllByType("details").length,
    0,
    "settings tab uses no collapsible details disclosures",
  );
  assert(root.findAllByProps({ "aria-label": "글로벌판 유지보수" }).length);
  for (const label of ["되돌리기", "제거"])
    assert.equal(
      button(label).props.disabled,
      false,
      "community build keeps " + label + " usable on settings tab",
    );
  await act(async () => {
    button("지금 백업").props.onClick();
    await new Promise((r) => setTimeout(r, 15));
  });
  assert.deepEqual(
    writes.map((x) => x.body.op),
    ["backup"],
  );
  await act(async () => {
    root
      .findByProps({ "aria-label": "롤백할 백업 선택" })
      .props.onChange({ target: { value: "backup-fixture" } });
  });
  await act(async () => {
    button("플러그인 롤백").props.onClick();
    await new Promise((r) => setTimeout(r, 15));
  });
  assert.equal(writes[1].body.id, "backup-fixture");
  assert.equal(writes[1].body.op, "rollback");
  assert(
    !writes.some((x) => /apply|restart|revert/.test(x.path)),
    "maintenance never applies host patches or restarts DSH",
  );
  // Simulate rejection of the first read after a host reload. Unknown
  // settings must not become a checked, disabled switch or a silent write.
  const cfg = "/dsh-purge/inject-config";
  const originalFetch = sandbox.fetch;
  let reads = 0;
  sandbox.fetch = async (url, init = {}) => {
    if (
      new URL(url, "http://test").pathname === cfg &&
      init.method !== "POST"
    ) {
      reads++;
      if (reads === 1)
        return {
          ok: false,
          status: 503,
          text: async () =>
            JSON.stringify({ error: "owner service unavailable" }),
        };
    }
    return originalFetch(url, init);
  };
  const injection = () =>
    root
      .findAllByType("label")
      .find((x) => x.children.includes("프롬프트 주입 사용"))
      ?.findByType("input");
  const before = writes.length;
  await click("프롬프트");
  assert.equal(injection(), undefined);
  assert.match(JSON.stringify(tree.toJSON()), /owner service unavailable/);
  responses[cfg] = { ok: true, config: {} };
  await click("주입 설정 다시 불러오기");
  assert.equal(injection(), undefined, "missing boolean is not a default");
  responses[cfg] = { ok: true, config: { enabled: false } };
  await click("주입 설정 다시 불러오기");
  assert.equal(writes.length, before);
  assert.equal(injection().props.checked, false);
  assert.equal(injection().props.disabled, false);
  for (const enabled of [true, false]) {
    responses[cfg] = { ok: true, config: { enabled } };
    await act(async () => {
      await injection().props.onChange({ target: { checked: enabled } });
    });
    assert.equal(injection().props.checked, enabled);
    assert.equal(injection().props.disabled, false);
    assert.deepEqual(writes.at(-1), { path: cfg, body: { enabled } });
  }
  assert.equal(writes.length, before + 2);
  const allowlistLabel =
    "모델 화이트리스트 (* 와일드카드, 비워 두면 제한 없음)";
  const allowlistBox = () =>
    root
      .findAllByType("label")
      .find((x) => x.children.includes(allowlistLabel))
      ?.findByType("textarea");
  assert(allowlistBox(), "allowlist field is rendered");
  assert.equal(allowlistBox().props.defaultValue, "");
  responses[cfg] = {
    ok: true,
    config: {
      enabled: true,
      includeModels: ["deepseek-v4.1-flash*", "deepseek-v4-pro*"],
    },
  };
  await act(async () => {
    allowlistBox().props.onBlur({
      target: { value: "deepseek-v4.1-flash*, deepseek-v4-pro*" },
    });
    await new Promise((r) => setTimeout(r, 15));
  });
  assert.deepEqual(writes.at(-1), {
    path: cfg,
    body: {
      includeModels: ["deepseek-v4.1-flash*", "deepseek-v4-pro*"],
    },
  });
  assert.equal(
    allowlistBox().props.defaultValue,
    "deepseek-v4.1-flash*, deepseek-v4-pro*",
    "saved allowlist is shown again after the round trip",
  );
  await click("설정");
  assert.doesNotMatch(JSON.stringify(tree.toJSON()), /상태 읽기 실패/);
  const visible = () => JSON.stringify(tree.toJSON());
  const restore = "/dsh-purge/revert";
  const status = responses["/dsh-purge/status"];
  responses[restore] = { ok: true, errors: 2 };
  await click("되돌리기");
  assert.match(visible(), /되돌리기를 완료하지 못했습니다.*2/);
  assert.doesNotMatch(visible(), /"완료"|호스트 파일을 되돌렸습니다/);
  responses[restore] = {
    ok: true,
    errors: 0,
    shim: { runtime: { cmd: "error:EACCES" } },
  };
  await click("되돌리기");
  assert.match(visible(), /runtime.*cmd.*EACCES/);
  responses[restore] = { ok: true, complete: true, errors: 0 };
  await click("되돌리기");
  assert.match(visible(), /플러그인은 계속 활성화/);
  await click("상태");
  const beforePause = writes.length;
  win.confirm = () => false;
  await click("완전 비활성화");
  assert.equal(writes.length, beforePause);
  win.confirm = () => true;
  const pause = "/dsh-purge/pause";
  responses[pause] = {
    ok: false,
    complete: false,
    error: "index.js · bad backup",
  };
  Object.assign(status, { paused: true, pause_phase: "restoring" });
  await click("완전 비활성화");
  assert.match(visible(), /index.js · bad backup/);
  assert.match(visible(), /이전 작업이 완료되지 않아/);
  assert.doesNotMatch(visible(), /Purge가 완전히 비활성화되었습니다/);
  responses[pause] = { ok: true, complete: true, paused: true };
  Object.assign(status, {
    pause_phase: "paused",
    pause_restart_required: true,
  });
  await click("비활성화 다시 시도");
  assert.match(visible(), /DSH를 완전히 종료하고 다시 열어야/);
  assert.equal(button("프롬프트"), undefined);
  assert.equal(button("되돌리기"), undefined);
  assert.equal(button("적용").props.disabled, false);
  assert.deepEqual(writes.at(-1), { path: pause, body: {} });
  assert.doesNotMatch(visible(), /Purge가 완전히 비활성화되었습니다/);
  status.pause_restart_required = false;
  await act(async () => {
    root.findByProps({ className: "dshpp-scan" }).props.onClick();
    await new Promise((r) => setTimeout(r, 15));
  });
  assert.match(visible(), /Purge가 완전히 비활성화되었습니다/);
  const apply = "/dsh-purge/apply";
  responses[apply] = {
    ok: true,
    complete: false,
    resume_errors: ["runtime/dsh.cmd · EACCES"],
  };
  status.pause_phase = "applying";
  await click("적용");
  assert.match(visible(), /runtime\/dsh.cmd · EACCES/);
  assert.equal(button("적용").props.disabled, false);
  responses[apply] = { ok: true, complete: true, resumed: true };
  Object.assign(status, { paused: false, resume_restart_required: true });
  await click("적용");
  assert.deepEqual(writes.at(-1), { path: apply, body: { resume: true } });
  assert.match(visible(), /원래 설정대로 적용했습니다/);
  assert.equal(button("적용").props.disabled, true);
  assert.deepEqual(
    writes.slice(beforePause).map((x) => x.path),
    [pause, pause, apply, apply],
  );
  await act(async () => tree.unmount());
  for (const life of lifecycle.reverse())
    if (typeof life.dispose === "function") life.dispose();
  console.log(
    "PASS: Community bundled UI, single native entry, backup and rollback contracts",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

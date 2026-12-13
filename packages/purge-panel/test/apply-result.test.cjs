const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const vm = require("node:vm");
const React = require("react");
const { create, act } = require("react-test-renderer");
const { buildSync } = require("esbuild");
const code = buildSync({
  stdin: {
    contents:
      'export { PurgifySection } from "./src/components/settings-form.js"; export { incompleteApplyDetail } from "./src/shared/apply-result.js"; export { ko, en, setTranslate } from "./src/shared/locale.js";',
    resolveDir: path.join(__dirname, ".."),
  },
  bundle: true,
  write: false,
  format: "cjs",
  platform: "browser",
  external: ["react", "react-dom"],
}).outputFiles[0].text;
function harness(result, applyStatus = 200) {
  const calls = [];
  const context = {
    module: { exports: {} },
    require,
    console,
    URL,
    AbortController,
    setTimeout,
    clearTimeout,
    window: {
      location: { origin: "http://test" },
      alert(message) {
        if (result?.needPrompt && /프롬프트/.test(message)) return;
        throw Error("unexpected alert");
      },
    },
    fetch: async (url, init = {}) => {
      calls.push({ url: String(url), method: init.method || "GET" });
      if (String(url).endsWith("/apply") && result instanceof Error)
        throw result;
      const body = String(url).endsWith("/apply")
        ? result
        : String(url).endsWith("/override")
          ? { ok: true, content: "User draft", defaultContent: "Default" }
          : String(url).endsWith("/status")
            ? {
                ok: true,
                surface: "desktop",
                ai_base: "/fixture",
                patches: [],
                patch_status: {},
              }
            : { ok: true, content: "", versions: [] };
      return {
        ok: !String(url).endsWith("/apply") || applyStatus < 400,
        status: String(url).endsWith("/apply") ? applyStatus : 200,
        text: async () => JSON.stringify(body),
        json: async () => body,
      };
    },
  };
  context.exports = context.module.exports;
  vm.runInNewContext(code, context);
  const exports = context.module.exports;
  const tr = (key, values = {}) =>
    (exports.ko[key] || key).replace(/\{(\w+)\}/g, (_, k) =>
      String(values[k] ?? ""),
    );
  exports.setTranslate(tr);
  return { ...exports, calls, tr };
}
test("legacy incomplete response never invents a CMD failure or claims prompt persistence", () => {
  const h = harness();
  const message = h.incompleteApplyDetail(
    { ok: true, complete: false, failed: 0, cmd_flash: { ok: true } },
    h.tr,
  );
  assert.match(message, /구체적인 원인을 반환하지 않았습니다/);
  assert.doesNotMatch(message, /CMD|터미널 창 억제|프롬프트를 기록/);
  assert.match(
    h.incompleteApplyDetail({ complete: false }, h.tr),
    /구체적인 원인을 반환하지 않았습니다/,
  );
});
test("explicit host, restoration and runtime failures remain distinct and visible", () => {
  const h = harness();
  const message = h.incompleteApplyDetail(
    {
      host_written: false,
      hook_restore_failed: true,
      cli_repair: { ok: false },
    },
    h.tr,
  );
  assert.match(message, /대상 호스트/);
  assert.match(message, /구성 복원/);
  assert.match(message, /CLI/);
  assert.doesNotMatch(message, /터미널 창 억제/);
});
test("actual terminal check failures and failed item IDs are retained together", () => {
  const h = harness();
  const message = h.incompleteApplyDetail(
    {
      failed: 2,
      failed_items: [{ id: 12 }, { id: 13 }],
      cmd_flash: { ok: false, entry: "missing" },
    },
    h.tr,
  );
  assert.match(message, /#12,13/);
  assert.match(
    message,
    /터미널 창 억제 검사를 통과하지 못했습니다 \(missing\)/,
  );
  assert.match(
    h.incompleteApplyDetail({ failed: 1, failed_items: "bad" }, h.tr),
    /#\?/,
  );
});
test("new diagnostic strings have Korean and English translations", () => {
  const h = harness();
  for (const key of ["host", "restore", "runtime", "unknown", "flash"])
    for (const dict of [h.ko, h.en])
      assert.equal(typeof dict["restart.incomplete." + key], "string");
});
for (const [name, result, expected, status = 200] of [
  [
    "timeout",
    Object.assign(new Error("aborted"), { name: "AbortError" }),
    /요청 시간이 초과되었습니다.*백그라운드에서 계속 처리 중일 수 있/,
  ],
  [
    "gateway timeout",
    { error: "gateway" },
    /요청 시간이 초과되었습니다.*중복 제출을 피하려면/,
    504,
  ],
  [
    "concurrent action",
    { code: "host_busy" },
    /이전 작업이 아직 처리 중입니다/,
    409,
  ],
  ["prompt required", { needPrompt: true }, /프롬프트/, 400],
  [
    "legacy unknown",
    { ok: true, complete: false, failed: 0, cmd_flash: { ok: true } },
    /구체적인 원인을 반환하지 않았습니다/,
  ],
  [
    "confirmed host condition",
    {
      ok: true,
      complete: false,
      failed: 0,
      cmd_flash: { ok: true },
      host_written: false,
    },
    /대상 호스트/,
  ],
])
  test(`actual Apply interaction renders ${name} as an error without restart or extra writes`, async () => {
    const h = harness(result, status);
    let tree;
    const flush = () => new Promise((r) => setImmediate(r));
    await act(async () => {
      tree = create(React.createElement(h.PurgifySection));
      await flush();
    });
    try {
      const apply = tree.root
        .findAllByType("button")
        .find((b) => b.children.join("") === "적용");
      assert(apply);
      await act(async () => {
        apply.props.onClick();
        await flush();
        await flush();
      });
      const notice = tree.root.findAll(
        (n) =>
          n.type === "span" &&
          n.props.className === "dshpp-notice is-bad" &&
          expected.test(n.children.join("")),
      );
      assert(notice.length > 0);
      assert(
        notice.every(
          (n) => n.children.join("") === notice[0].children.join(""),
        ),
      );
      assert.match(notice[0].children.join(""), expected);
      assert.doesNotMatch(
        notice[0].children.join(""),
        /CMD 창 없이|프롬프트를 기록/,
      );
      assert.deepEqual(
        h.calls
          .filter((c) => c.method === "POST")
          .map((c) => new URL(c.url, "http://test").pathname),
        ["/dsh-purge/apply"],
      );
      assert(!h.calls.some((c) => c.url.includes("/restart")));
    } finally {
      await act(async () => tree.unmount());
    }
  });

test("runtime reason is visible for HTTP-success incomplete results too", () => {
  const h = harness();
  const message = h.incompleteApplyDetail(
    {
      complete: false,
      cli_repair: {
        ok: false,
        symlink: {
          ok: false,
          reason: "runtime_conflict",
          error: "different link retained",
        },
      },
    },
    h.tr,
  );
  assert.match(message, /runtime_conflict/);
  assert.match(message, /different link retained/);
});

test("Apply HTTP 500 displays runtime details without restart or leaking response fields", async () => {
  const h = harness(
    {
      ok: false,
      error: "Desktop CLI runtime repair failed; original archive retained.",
      cli_repair: {
        ok: false,
        symlink: {
          ok: false,
          reason: "rollback_failed",
          error: "EPERM create",
          rollback: { ok: false, error: "restore denied" },
        },
      },
      prompt: "PRIVATE PROMPT",
    },
    500,
  );
  let tree;
  const flush = () => new Promise((r) => setImmediate(r));
  await act(async () => {
    tree = create(React.createElement(h.PurgifySection));
    await flush();
  });
  try {
    const apply = tree.root
      .findAllByType("button")
      .find((b) => b.children.join("") === "적용");
    await act(async () => {
      apply.props.onClick();
      await flush();
      await flush();
    });
    const text = JSON.stringify(tree.toJSON());
    assert.match(text, /rollback_failed/);
    assert.match(text, /restore denied/);
    assert.doesNotMatch(text, /PRIVATE PROMPT/);
    assert.deepEqual(
      h.calls
        .filter((c) => c.method === "POST")
        .map((c) => new URL(c.url, "http://test").pathname),
      ["/dsh-purge/apply"],
    );
    assert(!h.calls.some((c) => c.url.includes("/restart")));
  } finally {
    await act(async () => tree.unmount());
  }
});

test("an inapplicable NEXT runtime does not obscure an independent failure", () => {
  const h = harness({});
  const detail = h.incompleteApplyDetail(
    {
      failed: 1,
      failed_items: [{ id: 45 }],
      cli_repair: { ok: false, notApplicable: true },
    },
    h.tr,
  );
  assert.match(detail, /45/);
  assert.doesNotMatch(detail, /CLI/);
});

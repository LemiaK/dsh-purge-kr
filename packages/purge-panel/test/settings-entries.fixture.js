import React from "react";
import * as ReactDOM from "react-dom";
import { createRoot } from "react-dom/client";
import { ko } from "../src/shared/locale.js";

const slots = new Map();
window.__ModuleLoader__ = {
  load({ factory }) {
    const plugin = factory((name) => (name === "react" ? React : ReactDOM));
    plugin.apply({
      locale: { register() {}, bind: () => (key) => key },
      slots: {
        inject: (_, fn) => fn(),
        register: (spec, component) =>
          slots.set(spec.name + ":" + (spec.key || spec.id), component),
      },
      inject() {},
      effect() {},
    });
  },
};

const pause = () => new Promise((resolve) => setTimeout(resolve, 20));
async function until(check, label) {
  for (let i = 0; i < 200; i++) {
    if (check()) return;
    await pause();
  }
  throw Error(typeof label === "function" ? label() : label);
}

window.testEntries = async () => {
  const root = createRoot(document.querySelector("main"));
  const select = (id) =>
    document.querySelector(
      "#" + id + ' select[aria-label="업데이트 확인 간격"]',
    );
  const entry = (id, key) =>
    React.createElement(
      "div",
      { id, key: id },
      React.createElement(slots.get(key), { view: "page" }),
    );
  if (!slots.get("sidebar.panellist:dsh-purge"))
    throw Error("missing sidebar link");
  const sidebar = entry("sidebar", "main:dsh-purge");
  const bundle = entry("bundle", "plugins.bundle.config:dsh-purge-community");
  const row = entry("row", "plugins.row.config:dsh-purge-community#dsh-purge");
  // Narrow WebViews and touch PCs must accept the inline notice before settings mount.
  if (__PHONE_WEB__ && !matchMedia("(max-width: 720px)").matches)
    throw Error("dsh-go check requires a narrow viewport");
  if (matchMedia("(max-width: 720px), (pointer: coarse)").matches) {
    root.render(sidebar);
    const notice = () =>
      document.querySelector("#sidebar .dshpp-welcome-mask.is-inline");
    await until(notice, "first-use notice");
    const confirm = notice().querySelector("button");
    if (!confirm.disabled) throw Error("missing first-use consent");
    notice().querySelector("input").click();
    await until(() => !confirm.disabled, "enable confirmation");
    confirm.click();
    await until(() => !notice(), "dismiss first-use notice");
  }
  function tab(entry, label) {
    return [...document.querySelectorAll("#" + entry + " [role=tab]")].find(
      (el) => el.textContent === label,
    );
  }
  const statusLoaded = (id) => {
    const v = document.querySelector("#" + id + " .dshpp-verdict")?.textContent;
    return Boolean(v) && !v.includes("확인 중");
  };
  root.render([sidebar, bundle]);
  await until(
    () =>
      statusLoaded("sidebar") &&
      statusLoaded("bundle") &&
      tab("sidebar", "설정") &&
      tab("bundle", "설정"),
    "tabs ready",
  );
  tab("sidebar", "설정").click();
  tab("bundle", "설정").click();
  await until(
    () => select("sidebar")?.value === "6" && select("bundle")?.value === "6",
    "initial load",
  );
  async function change(from, to, hours) {
    select(from).value = hours;
    select(from).dispatchEvent(new Event("change", { bubbles: true }));
    await until(
      () => select(to)?.value === hours && !select(from)?.disabled,
      from + " → " + to,
    );
  }
  await change("sidebar", "bundle", "12");
  await change("bundle", "sidebar", "24");
  function button(entry, label) {
    return [
      ...document.querySelectorAll("#" + entry + " .dshpp-presets button"),
    ].find((el) => el.textContent === label);
  }
  const preset = (entry, id) =>
    document.querySelector(
      "#" + entry + ' .dshpp-presets input[value="' + id + '"]',
    );
  for (const entry of ["sidebar", "bundle"]) {
    const names = [
      ...document.querySelectorAll("#" + entry + " [role=tab]"),
    ].map((el) => el.textContent);
    if (names.slice(0, 3).join("/") !== "상태/프리셋/프롬프트")
      throw Error("preset tab order");
    tab(entry, "프리셋").click();
  }
  await until(
    () => button("sidebar", "허용 목록") && button("bundle", "허용 목록"),
    "preset roster",
  );
  button("sidebar", "허용 목록").click();
  await until(() => preset("sidebar", "work"), "allowlist");
  if (preset("sidebar", "work").checked)
    throw Error("unexpected auto-selection");
  preset("sidebar", "work").click();
  await until(
    () => !button("sidebar", "저장 및 적용").disabled,
    "save on sidebar",
  );
  button("sidebar", "저장 및 적용").click();
  const dialog = () => document.querySelector(".dshpp-scope-dialog[open]");
  await until(dialog, "restart prompt");
  if (
    !dialog().textContent.includes("호스트 파일 2개") ||
    !dialog().textContent.includes(
      __PHONE_WEB__ ? "현재 DSH 서비스 재시작" : "⌘Q",
    )
  )
    throw Error("restart instructions for the current host");
  dialog().querySelector("button").click();
  await until(() => !dialog(), "dismiss restart");
  await until(
    () =>
      preset("bundle", "work")?.checked && !preset("bundle", "work").disabled,
    "sidebar → bundle",
  );
  if (preset("bundle", "new").checked) throw Error("new preset auto-selected");
  const counts = () =>
    document.querySelector("#bundle .dshpp-scope-toolbar").textContent;
  preset("bundle", "work-child-123").click();
  await until(
    () => counts().includes("선택 1 / 3 · 내부 하위 프리셋 1 / 1"),
    "separate internal preset count",
  );
  preset("bundle", "work-child-123").click();
  await until(
    () => counts().includes("내부 하위 프리셋 0 / 1"),
    "deselect internal preset",
  );
  if (
    !document
      .querySelector("#bundle .dshpp-presets")
      .textContent.includes("단독 프롬프트가 감지")
  )
    throw Error("missing complete preset explanation");
  preset("bundle", "play").click();
  await until(
    () => !button("bundle", "저장 및 적용").disabled,
    "save on bundle",
  );
  button("bundle", "저장 및 적용").click();
  await until(() => preset("sidebar", "play")?.checked, "bundle → sidebar");
  if (dialog()) throw Error("repeated restart prompt");
  root.render(row);
  await until(
    () => statusLoaded("row") && tab("row", "설정"),
    "row tabs ready",
  );
  tab("row", "설정").click();
  await until(() => select("row")?.value === "24", "row detail after remount");
  // Exercise the shipped page, not just the count helpers. Tab return and
  // manual refresh must update both displays from the same request.
  const originalFetch = window.fetch;
  let second = "pending";
  let editableReads = 0;
  let restoreCalls = 0;
  window.fetch = (input, init) => {
    const path = new URL(input, location.href).pathname;
    if (path.endsWith("/dsh-purge/revert")) {
      restoreCalls++;
      return Promise.resolve(
        Response.json(
          { ok: false, error: "fixture-restore-error" },
          { status: 500 },
        ),
      );
    }
    if (path.endsWith("/override") || path.endsWith("/own-servers"))
      editableReads++;
    if (!path.endsWith("/dsh-purge/status")) return originalFetch(input, init);
    return Promise.resolve(
      Response.json(
        second === "error"
          ? { ok: false, error: "test-read-failure" }
          : {
              ok: true,
              ai_base: "fixture",
              surface: __PHONE_WEB__ ? "web" : "desktop",
              patch_status: {
                1: "applied",
                2: second,
                18: "disabled",
                82: "na",
              },
            },
      ),
    );
  };
  try {
    tab("row", "상태").click();
    await until(
      () =>
        tab("row", "상태").getAttribute("aria-selected") === "true" &&
        document.querySelector("#row .dshpp-scan"),
      "status tab ready",
    );
    const tabs = document.querySelectorAll("#row [role=tab]");
    const scan = () => document.querySelector("#row .dshpp-scan").click();
    const both = (n) =>
      document.querySelector("#row")?.textContent.includes(n + " / 2");
    scan();
    await until(() => both(1), "initial 1/2");
    const hint = document.querySelector("#row .dshpp-verdict")?.textContent;
    if (!hint?.includes(__PHONE_WEB__ ? "DSH 서비스를 재시작" : "완전히 종료"))
      throw Error("wrong restart target for pending patches");
    tab("row", "규칙").click();
    await until(
      () => tab("row", "규칙").getAttribute("aria-selected") === "true",
      "left status",
    );
    second = "applied";
    tabs[0].click();
    await until(() => both(2), "return refreshed header and detail together");
    second = "partial";
    scan();
    await until(() => both(1), "refresh partial host changes");
    second = "error";
    scan();
    await until(
      () =>
        document
          .querySelector("#row")
          ?.textContent.includes("test-read-failure"),
      "failed refresh invalidates status view",
    );
    second = "pending";
    scan();
    await until(() => both(1), "successful retry");
    tab("row", "설정").click();
    await until(
      () =>
        document.querySelector(
          '#row [aria-label="' + ko["overview.advanced"] + '"] button',
        ),
      "advanced actions ready",
    );
    const admin = document.querySelector(
      '#row [aria-label="' + ko["overview.advanced"] + '"]',
    );
    admin.querySelector("button").click();
    const error = ".dshpp-notice[role=alert]";
    await until(
      () =>
        document
          .querySelector("#row " + error)
          ?.textContent.includes("fixture-restore-error"),
      "restore failure next to button",
    );
    if (restoreCalls !== 1) throw Error("restore was replayed");
    if (editableReads !== 0)
      throw Error("status refresh reloaded editable fields");
  } finally {
    window.fetch = originalFetch;
  }
  root.unmount();
};

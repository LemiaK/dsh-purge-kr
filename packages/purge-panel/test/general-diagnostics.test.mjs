import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import {
  diagnosticText as display,
  en,
  ko,
  setLanguage,
  setTranslate,
  translate,
  useT,
} from "../src/shared/locale.js";

afterEach(() => {
  setTranslate(undefined);
  setLanguage("en");
});

const fill = (template, params = {}) =>
  template?.replace(/\{(\w+)\}/g, (token, name) => params[name] ?? token);
const bind = (dict) => setTranslate((key, params) => fill(dict[key], params));
const keys = (dict) =>
  Object.keys(dict)
    .filter((k) => k.startsWith("diagnostic."))
    .sort();
const tokens = (s) => (s.match(/\{\w+\}/g) || []).sort();
const path = String.raw`C:\사용자\A B\{error}\$&\app.asar`;
const archive =
  "데스크톱 아카이브 app.asar 가 디렉터리여서 데스크톱 셸을 확인할 수 없습니다. DSH 설치 경로와 설치 패키지를 확인해 주세요: " +
  path;
const changed =
  "비활성화 상태가 변경되었습니다. 새로고침한 뒤 다시 시도해 주세요.";
const layout =
  "현재 서비스가 언팩 디렉터리에서 실행 중입니다. 진입 경로만으로는 그 이후에 기록된 내용이 다시 로드되었다고 볼 수 없습니다.";

test("all diagnostic templates retain their placeholders in both directions", () => {
  const values = {
    dir: "runtime/cli/bin",
    code: "EACCES",
    version: "0.3.0-rc.4",
    family: "bundled-host",
    agent: "1.2.3",
    prompt: "2.0.0",
    cli: "1.0.2",
    reason: "ENOENT",
    detail: "EPERM {code} $1",
    path,
    modes: "off|fallback|observe",
  };
  assert.deepEqual(keys(ko), keys(en));
  for (const key of keys(ko)) {
    assert.deepEqual(tokens(ko[key]), tokens(en[key]), key);
    assert.doesNotMatch(en[key], /\p{Script=Han}/u, key);
    const raw = fill(ko[key], values);
    for (const dict of [en, ko, en]) {
      bind(dict);
      assert.equal(display(raw), fill(dict[key], values), key);
    }
  }
});

test("a stable host binding follows language changes without mutating input", () => {
  let current = en;
  setTranslate((k, p) => fill(current[k], p));
  const t = useT();
  const params = Object.freeze({ error: changed });
  for (current of [en, ko, en]) {
    assert.equal(
      t("err.action", params),
      fill(current["err.action"], { error: current["diagnostic.changed"] }),
    );
    assert.ok(t("err.status", { error: archive }).endsWith(path));
  }
});

test("older hosts returning templates still expand error notices exactly once", () => {
  setTranslate((k) => en[k]);
  assert.equal(
    translate("err.action", { error: changed }),
    fill(en["err.action"], { error: en["diagnostic.changed"] }),
  );
  assert.ok(translate("err.status", { error: archive }).endsWith(path));
});

test("unbound hosts fall back to the bundled default language without partial rewrites", () => {
  for (const host of [undefined, (k) => k, () => undefined, () => ""]) {
    setTranslate(host);
    assert.equal(
      display(archive),
      fill(en["diagnostic.directory"], { path }),
    );
    assert.equal(
      translate("err.action", { error: changed }),
      fill(en["err.action"], { error: en["diagnostic.changed"] }),
    );
    assert.equal(
      translate("err.save", { error: "EIO" }),
      fill(en["err.save"], { error: "EIO" }),
    );
  }
});

test("unknown messages and near matches are not partially rewritten", () => {
  bind(en);
  for (const raw of [
    null,
    undefined,
    "",
    "ENOENT 오류",
    "새 메시지 " + layout,
    layout + " runtime/bin 새 메시지",
    changed + " runtime/bin 경로를 찾을 수 없습니다.",
    "mode 는 off|observe 중 하나여야 합니다(새 제한)",
    "DSH 1.2 추가 정보: 항목별 패치 앵커 회귀 검증을 통과했으므로 바로 적용할 수 있습니다. 기록 전에 자동 백업합니다.",
    "runtime/log 경로를 찾을 수 없습니다.",
    "runtime/bin 경로를 읽을 수 없습니다 (EIO). (추가 정보)",
  ]) {
    assert.equal(display(raw), raw);
  }
});

test("combined runtime diagnostics retain both directories and OS codes", () => {
  const raw =
    layout +
    " runtime/bin 경로를 찾을 수 없습니다. runtime/cli/bin 경로를 읽을 수 없습니다 (EACCES).";
  bind(en);
  assert.equal(
    display(raw),
    en["diagnostic.unpacked"] +
      " runtime/bin was not found. Cannot read runtime/cli/bin (EACCES).",
  );
  bind(ko);
  assert.equal(display(raw), raw);
});

test("nested CLI reasons and version labels are translated only where applicable", () => {
  bind(en);
  const cli = (reason) =>
    "DSH 0.3.0-rc.4의 Web CLI 버전을 확인하지 못했습니다(" +
    reason +
    "). 현재 시작 디렉터리의 @deepseek-ai/dsh 패키지를 확인해 주세요.";
  assert.match(display(cli("패키지 이름 불일치")), /Package name mismatch/);
  assert.ok(display(cli(changed)).includes(changed));
  const message =
    "아카이브 안의 호스트를 찾았습니다. 컴포넌트 버전: agent-loop 누락/미확인, system-prompt 1.0.0. 아직 언팩하지 않아 아카이브에 직접 쓸 수 없으며, 플러그인 설치만으로 호스트 변경 사항이 적용되지는 않습니다.";
  assert.match(
    display(message),
    /agent-loop missing or unknown and system-prompt 1\.0\.0/,
  );
});

test("network failure in the status notice has one sentence terminator", () => {
  bind(en);
  const notice = translate("page.error", {
    error:
      "인터페이스에 연결할 수 없습니다. DSH가 실행 중인지 확인한 뒤 Ctrl+F5로 새로고침해 주세요",
  });
  assert.match(notice, /press Ctrl\+F5\. Host/);
});

test("reverse-mapped server strings prefer diagnostic wording over shared UI labels", () => {
  setTranslate(undefined);
  setLanguage("en");
  assert.equal(display("읽기 실패"), en["diagnostic.readFailed"]);
  assert.equal(display("읽기 실패"), "Read failed");
  setLanguage("ko");
  assert.equal(display("읽기 실패"), ko["diagnostic.readFailed"]);
  setLanguage("ja");
  assert.equal(display("읽기 실패"), "読み取りに失敗");
});

test("language dictionary values reverse-map into the selected language", () => {
  setTranslate(undefined);
  setLanguage("en");
  assert.equal(display("언어를 선택하세요"), "Choose your language");
  setLanguage("ja");
  assert.equal(display("언어를 선택하세요"), "言語を選択");
  setLanguage("ko");
  assert.equal(display("언어를 선택하세요"), "언어를 선택하세요");
});

test("unambiguous dictionary values translate while ambiguous UI labels stay untouched", () => {
  setTranslate(undefined);
  setLanguage("en");
  assert.equal(display("규칙 설정"), "Rules");
  assert.equal(display("적용"), "적용");
});

import { h, useState, useEffect, useRef } from "../shared/react.js";
import { apiJson } from "../api/client.js";
import { Btn } from "./primitives.js";

const modes = [
  [
    "all",
    "모든 프리셋",
    "앞으로 새로 만드는 프리셋을 포함해 모든 프리셋에서 Purge를 사용할 수 있습니다.",
  ],
  [
    "allowlist",
    "허용 목록",
    "선택한 프리셋에만 적용합니다. 새로 만들었거나 선택하지 않았거나 인식할 수 없는 프리셋에는 적용하지 않습니다.",
  ],
  [
    "exclude",
    "지정 프리셋 제외",
    "선택한 프리셋에는 Purge의 세션 기능을 적용하지 않습니다. 새 프리셋은 기본으로 적용되며, 공유 패치는 계속 호스트 전체에 영향을 줍니다.",
  ],
];
const path = "/dsh-purge/presets";

function ScopeRestart({ result, onClose }) {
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
      onCancel: onClose,
    },
    h(
      "h3",
      { id: "dshpp-scope-dialog-title" },
      "저장했습니다. DSH를 재시작해 주세요",
    ),
    h(
      "p",
      null,
      "호스트 파일 " +
        result.restored +
        "개를 되돌렸습니다. 허용 목록을 저장했지만, 현재 프로세스는 이전 패치를 계속 사용할 수 있습니다.",
    ),
    h(
      "p",
      null,
      result.surface === "desktop"
        ? "작업 중인 내용을 저장한 뒤 DSH를 완전히 종료하고 다시 열어 주세요. macOS에서는 ⌘Q를, Windows에서는 시스템 트레이에서 종료해 주세요."
        : "작업 중인 내용을 저장한 뒤 현재 DSH 서비스를 중지했다가 다시 시작해 주세요. 브라우저만 새로고침하면 호스트 파일이 다시 로드되지 않습니다.",
    ),
    h(
      "div",
      { className: "dshpp-scope-actions" },
      h(Btn, { kind: "primary", onClick: onClose }, "확인, 나중에 재시작"),
    ),
  );
}

export function PresetSettings({ active, onStatus }) {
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
  const dirty =
    !!saved &&
    (mode !== saved.config.presetMode ||
      (showList &&
        JSON.stringify(selected) !== JSON.stringify(saved.config[key])));
  const pending = useRef(false);
  pending.current = dirty || busy;

  async function sync(submit = false) {
    const id = ++ticket.current;
    setBusy(true);
    setNotice(null);
    try {
      const response = await apiJson(
        path,
        submit
          ? {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                base: saved.base,
                presetMode: mode,
                ...(allow ? { applyScope: true } : {}),
                ...(showList ? { [key]: selected } : {}),
              }),
            }
          : undefined,
      );
      if (id !== ticket.current) return;
      if (
        !response?.ok ||
        !Array.isArray(response.presets) ||
        !response.config ||
        typeof response.base !== "string"
      )
        throw Error(response?.error || "프리셋 목록 응답이 올바르지 않습니다");
      if (
        submit &&
        (response.config.presetMode !== mode ||
          (showList &&
            JSON.stringify(response.config[key]) !== JSON.stringify(selected)))
      )
        throw Error(
          "반환된 범위가 선택 내용과 일치하지 않습니다. 새로고침한 뒤 확인해 주세요.",
        );
      const transition = response.transition;
      if (
        submit &&
        allow &&
        (!transition ||
          !Number.isInteger(transition.restored) ||
          transition.restored < 0)
      )
        throw Error(
          "호스트가 파일 상태를 확인하지 못했습니다. DSH를 재시작한 뒤 다시 확인해 주세요.",
        );
      setSaved(response);
      setDraft(response.config);
      setQuery("");
      if (submit) {
        if (transition?.restored > 0) setRestart(transition);
        setNotice({
          text: response.restart_required
            ? "저장했습니다. DSH 재시작을 기다리는 중입니다"
            : "범위를 저장했습니다. 재시작이 필요하지 않습니다",
        });
        window.dispatchEvent(new Event("purge-preset-saved"));
      }
    } catch (e) {
      if (id === ticket.current)
        setNotice({
          error: true,
          text: (submit ? "저장 실패 · " : "읽기 실패 · ") + e.message,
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
    if (
      !dirty ||
      window.confirm(
        "새로고침하면 이 페이지에서 저장하지 않은 선택이 사라집니다. 계속할까요?",
      )
    )
      sync();
  }
  function change(values) {
    setDraft({ ...draft, ...values });
    setNotice(null);
  }
  const roster = saved?.presets || [];
  const idOf = (row) => (allow ? row.id : row.id.toLowerCase());
  const available = new Set(roster.map(idOf));
  const missing = (showList ? selected : [])
    .filter((id) => !available.has(id))
    .map((id) => ({ id, name: id, broken: "DSH 목록에 더 이상 없음" }));
  const matches = [...roster, ...missing].filter((row) =>
    [row.name, row.id].some((v) =>
      v.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
  const chosen = modes.find(([value]) => value === mode);
  return h(
    "section",
    { className: "dshpp-panel dshpp-presets", "aria-label": "Agent 프리셋" },
    h(
      "div",
      { className: "dshpp-scope-head" },
      h("h3", { className: "dshpp-status-title" }, "적용 범위"),
      h(
        "div",
        { className: "dshpp-scope-actions" },
        dirty &&
          h("span", { className: "dshpp-scope-muted" }, "변경 사항 미저장"),
        h(Btn, { disabled: busy, onClick: refresh }, "프리셋 새로고침"),
        h(
          Btn,
          {
            kind: "primary",
            disabled: busy || (!dirty && !allow),
            onClick: () => sync(true),
          },
          busy && saved ? "처리 중…" : allow ? "저장 및 적용" : "범위 저장",
        ),
      ),
    ),
    restart &&
      active &&
      h(ScopeRestart, { result: restart, onClose: () => setRestart(null) }),
    notice &&
      h(
        "div",
        {
          role: notice.error ? "alert" : "status",
          className: notice.error ? "dshpp-warn" : "dshpp-scope-ok",
        },
        notice.text,
      ),
    !saved &&
      busy &&
      h("p", { role: "status" }, "DSH의 Agent 프리셋을 읽는 중…"),
    saved &&
      h(
        "div",
        { className: "dshpp-scope-body", "aria-busy": busy },
        h(
          "div",
          {
            role: "group",
            "aria-label": "프리셋 모드",
            className: "dshpp-scope-modes",
          },
          modes.map(([value, label]) =>
            h(
              "button",
              {
                key: value,
                type: "button",
                disabled: busy,
                "aria-pressed": mode === value,
                onClick: () => {
                  change({ presetMode: value });
                  setQuery("");
                },
              },
              label,
            ),
          ),
        ),
        h(
          "p",
          { className: "dshpp-scope-muted" },
          chosen?.[2] ||
            "구성이 올바르지 않아 현재 어떤 프리셋에도 적용하지 않습니다. 올바른 모드를 선택하고 저장해 주세요.",
        ),
        saved.config.enabled === false &&
          h(
            "p",
            { className: "dshpp-warn" },
            "프롬프트 페이지의 '프롬프트 주입 사용'이 꺼져 있습니다. 범위를 저장해도 전체 스위치는 켜지지 않습니다.",
          ),
        allow &&
          h(
            "div",
            { className: "dshpp-scope-info" },
            h("strong", null, "프리셋별 세션 기능 사용"),
            h(
              "p",
              null,
              "저장하면 기존 데스크톱 셸 수정은 유지하고, 검증된 나머지 공유 변경 사항은 되돌립니다. 승인, 샌드박스 및 공유 도구는 DSH 설정을 따릅니다. 단독 프롬프트를 사용하는 프리셋(complete)은 자체 프롬프트를 계속 사용합니다.",
            ),
            h(
              "p",
              null,
              "선택하지 않은 프리셋의 세션은 DSH 설정에 따라 로그를 업로드합니다. 이전 메시지는 유지되며, 범위를 바꾼 뒤에는 새 세션을 여는 것을 권장합니다.",
            ),
            saved.restart_required &&
              h(
                "p",
                { role: "status" },
                "DSH를 완전히 종료하고 다시 연 뒤에야 디스크의 변경 사항이 적용됩니다.",
              ),
            !dirty &&
              h(Btn, { tiny: true, onClick: onStatus }, "호스트 상태 확인"),
          ),
        h(
          "div",
          { className: "dshpp-scope-toolbar" },
          h("strong", null, "Agent 프리셋"),
          h(
            "span",
            { className: "dshpp-scope-muted" },
            showList
              ? (allow ? "선택 " : "제외 ") +
                  roster.filter(
                    (row) => selected.includes(idOf(row)) && !row.broken,
                  ).length +
                  " / " +
                  roster.length
              : "전체 " + roster.length + "개",
          ),
          h("input", {
            type: "search",
            value: query,
            placeholder: "이름 또는 ID 검색",
            "aria-label": "프리셋 검색",
            onChange: (e) => setQuery(e.target.value),
          }),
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
                className:
                  "dshpp-scope-row" +
                  (showList && checked ? " is-checked" : ""),
              },
              showList &&
                h("input", {
                  type: "checkbox",
                  checked,
                  disabled: busy || (!!row.broken && !checked),
                  "aria-label": row.name + " (" + row.id + ")",
                  value: row.id,
                  onChange: () =>
                    change({
                      [key]: checked
                        ? selected.filter((v) => v !== id)
                        : [...selected, id],
                    }),
                }),
              h(
                "div",
                null,
                h("strong", null, row.name),
                row.name !== row.id && h("code", null, row.id),
                allow &&
                  row.completeObserved &&
                  h(
                    "div",
                    { className: "dshpp-scope-muted" },
                    "이번 실행에서 단독 프롬프트가 감지되어 DSH가 프리셋 원문만 제출했습니다.",
                  ),
              ),
              row.isDefault && h("span", { className: "dshpp-chip" }, "기본"),
              row.broken &&
                h("span", { className: "dshpp-scope-muted" }, row.broken),
            );
          }),
          !matches.length &&
            h(
              "p",
              { className: "dshpp-empty" },
              query
                ? "검색과 일치하는 프리셋이 없습니다"
                : "DSH가 아직 프리셋을 반환하지 않았습니다.",
            ),
        ),
        showList &&
          !selected.length &&
          h(
            "p",
            { className: "dshpp-scope-muted" },
            allow
              ? "현재 선택한 프리셋이 없어 모든 세션에서 Purge를 사용하지 않습니다."
              : "현재 제외한 프리셋이 없습니다.",
          ),
      ),
  );
}

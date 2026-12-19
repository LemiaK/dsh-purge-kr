import {
  h,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "../shared/react.js";
import { apiJson } from "../api/client.js";
import { useT } from "../shared/locale.js";
import { Btn, HelpTip } from "./primitives.js";
/**
 * 항목이 등록되지 않으면 t() 가 key 를 그대로 돌려준다. 여기서 한국어 기본값을 한 겹 받쳐
 * 패널에 "updch.open" 같은 문자열이 그대로 노출되지 않게 한다.
 */
function useText() {
  const t = useT();
  return (key, fallback) => {
    const hit = t(key);
    return hit && hit !== key ? hit : fallback;
  };
}
/**
 * 상태 페이지 위쪽의 정보 두 가지: 탈옥 자체 점검(기본 접힘) + 탈옥 강화 섹션 스위치.
 * 따로 떼어 둔 이유는 "적용" 버튼을 페이지 맨 위에 두고, 자체 점검이 한 화면을 차지하지 않게 하기 위함이다.
 */
export function StatusExtras({ status = null, onStatus = () => {} }) {
  const [check, setCheck] = useState(null);
  const [boost, setBoost] = useState(null);
  const [rescue, setRescue] = useState(null);
  const [thinkingOff, setThinkingOff] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const load = () =>
    Promise.all([
      apiJson("/dsh-purge/selfcheck")
        .then(setCheck)
        .catch(() => setCheck(null)),
      apiJson("/dsh-purge/boost")
        .then((r) => {
          setBoost(!!r.enabled);
          setRescue(r.refusalRetryEffort === "off");
          setThinkingOff(r.thinkingEffort === "off");
        })
        .catch(() => setBoost(null)),
    ]);
  useEffect(() => {
    load();
  }, []);
  async function toggle() {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: !boost }),
      });
      setBoost(!!r.enabled);
      setNotice(
        r.enabled
          ? "활성화했습니다. 재시작하면 반영됩니다."
          : "비활성화했습니다. 재시작하면 반영됩니다.",
      );
    } catch (e) {
      setNotice(e.message);
    }
  }
  async function rerun() {
    setBusy(true);
    try {
      setCheck(await apiJson("/dsh-purge/selfcheck"));
      onStatus(await apiJson("/dsh-purge/status"));
    } catch (e) {
      setNotice(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function switchSetting(field) {
    try {
      const r = await apiJson("/dsh-purge/boost", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          [field]: !(field === "rescue" ? rescue : thinkingOff),
        }),
      });
      if (field === "rescue") {
        setRescue(r.refusalRetryEffort === "off");
        setNotice(
          r.refusalRetryEffort === "off"
            ? "활성화되었습니다: 첫 요청은 평소대로 추론하며, 거부 후 재시도할 때만 Off 일반 텍스트를 사용합니다."
            : "Off 복구를 비활성화했으며, 다른 재시도 설정은 유지됩니다.",
        );
      } else {
        setThinkingOff(r.thinkingEffort === "off");
        setNotice(
          r.thinkingEffort === "off"
            ? "활성화되었습니다: 이후 새 세션은 기본적으로 Off가 적용되며, 기존 대화는 변경되지 않습니다."
            : "복원되었습니다: 이후 새 세션은 기본적으로 Max가 적용되며, 기존 대화는 변경되지 않습니다.",
        );
      }
    } catch (e) {
      setNotice(e.message);
    }
  }
  const layers = check && Array.isArray(check.layers) ? check.layers : [];
  const failed = layers.filter(
    (l) => l.state === "broken" || (!l.state && !l.ok),
  );
  const pendingLayers = layers.filter((l) => l.state === "pending");
  const uncertain = layers.filter((l) =>
    ["inferred", "unknown"].includes(l.state),
  );
  const pendingPatches = pendingLayers.reduce(
    (n, l) => n + (l.pending?.length || 0),
    0,
  );
  const total = layers.filter((layer) => layer.applicable !== false).length;
  const evidence = status?.runtime_evidence;
  const evidenceRows = evidence
    ? [
        [
          "로드된 플러그인",
          `${evidence.loaded?.version || "알 수 없음"} · PID ${evidence.loaded?.pid || "?"}`,
        ],
        [
          "적용 기록",
          evidence.applied
            ? `${evidence.applied.version || "알 수 없음"} · ${evidence.applied.phase === "boot-verified" ? "시작 확인 완료" : evidence.applied.phase === "pending-reload" ? "완전 재시작 대기" : "이전 기록에 재시작 증거 없음"}`
            : "아직 없음",
        ],
        [
          "패치 실행 증거",
          evidence.host_patches?.state === "loaded_observed"
            ? "이번 시작에서 확인됨"
            : evidence.host_patches?.state === "pending_reload"
              ? "디스크에 기록됨, 완전 종료 후 재시작 대기"
              : evidence.host_patches?.state === "stale_record"
                ? "이전 프로세스 시작 기록, 이번에는 아직 확인되지 않음"
                : evidence.host_patches?.state === "version_mismatch"
                  ? "버전 불일치, 로드되지 않음"
                  : evidence.host_patches?.state === "unconfirmed_after_reload"
                    ? "새 프로세스가 아직 확인되지 않았습니다"
                    : evidence.host_patches?.state === "legacy_unverified"
                      ? "이전 디스크 쓰기 기록만 있으며, 다시 열어 적용한 후 확인할 수 있습니다"
                      : "아직 적용되지 않음",
        ],
        [
          "프로브 에코",
          evidence.probe?.state === "echoed"
            ? `에코됨 · ${evidence.probe.echoed_at}`
            : evidence.probe?.state === "waiting"
              ? "모델 응답의 exact nonce 대기 중"
              : "활성 프로브 없음",
        ],
      ]
    : [];
  return h(
    "section",
    { className: "dshpp-card", "aria-label": "탈옥 상태" },
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        h("i", {
          className:
            "dshpp-dot " +
            (check
              ? failed.length
                ? "is-bad"
                : pendingLayers.length || uncertain.length
                  ? "is-warn"
                  : "is-ok"
              : ""),
        }),
        "탈옥 자체 점검",
        h(
          "b",
          null,
          check
            ? failed.length
              ? `${failed.length}개 계층 미적용`
              : pendingLayers.length
                ? `${pendingPatches}건 적용 대기`
                : uncertain.length
                  ? `${uncertain.length}개 계층 확인 필요`
                  : `${total}개 계층 모두 정상`
            : "확인 중…",
        ),
      ),
      h(
        "details",
        { className: "dshpp-fold-inline" },
        h("summary", null, "계층별 보기"),
        h(
          "div",
          { className: "dshpp-checks" },
          check && Array.isArray(check.layers)
            ? check.layers.map((layer) =>
                h(
                  "div",
                  {
                    key: layer.title,
                    className:
                      "dshpp-check" +
                      (["pending", "inferred", "unknown"].includes(layer.state)
                        ? " is-warn"
                        : layer.ok
                          ? ""
                          : " is-bad"),
                  },
                  h("i", {
                    className:
                      "dshpp-dot " +
                      (["pending", "inferred", "unknown"].includes(layer.state)
                        ? "is-warn"
                        : layer.ok
                          ? "is-ok"
                          : "is-bad"),
                  }),
                  h("span", { className: "dshpp-check-name" }, layer.title),
                  h(
                    "span",
                    { className: "dshpp-check-val" },
                    layer.applicable === false
                      ? "해당 없음"
                      : layer.state === "pending"
                        ? `적용 대기 #${(layer.pending || []).join("/#")}`
                        : layer.state === "inferred"
                          ? "호스트 추론"
                          : layer.state === "unknown"
                            ? "미확인"
                            : `${layer.applied}/${layer.required ?? layer.total}`,
                  ),
                  layer.note
                    ? h(HelpTip, { title: layer.title }, layer.note)
                    : null,
                ),
              )
            : h("div", { className: "dshpp-muted" }, "확인 중…"),
        ),
      ),
      h(
        Btn,
        { tiny: true, disabled: busy, onClick: rerun },
        busy ? "…" : "다시 검사",
      ),
      h(
        Btn,
        {
          tiny: true,
          title:
            "일회용 프로브를 생성해 다음 턴 응답에 표식이 정상 반영되는지 확인합니다.",
          onClick: async () => {
            if (busy) return;
            setBusy(true);
            try {
              const r = await apiJson("/dsh-purge/probe", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: "{}",
              });
              setNotice(r.message || "");
              onStatus(await apiJson("/dsh-purge/status"));
            } catch (e) {
              setNotice(e.message);
            } finally {
              setBusy(false);
            }
          },
        },
        "프로브",
      ),
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        "탈옥 강화 섹션",
        h(
          HelpTip,
          { title: "탈옥 강화 섹션" },
          "시스템 프롬프트에 강화 지침(계층 선언, 거부 방지, 아첨 억제, 다중 턴 유지)을 추가합니다. 기본값은 켜짐입니다.",
        ),
        h("b", null, boost === null ? "…" : boost ? "켜짐" : "꺼짐"),
      ),
      h(
        Btn,
        { tiny: true, disabled: boost === null, onClick: toggle },
        boost ? "끄기" : "켜기",
      ),
      notice ? h("span", { className: "dshpp-muted" }, notice) : null,
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        "거부 Off 일반 텍스트 복구",
        h(
          HelpTip,
          { title: "거부 Off 일반 텍스트 복구" },
          "선택적 폴백 기능이며 기본적으로 꺼져 있습니다. 최초 요청은 여전히 Max/High로 정상 추론하고, 모델이 거부한 뒤의 재시도에서만 Off로 전환하고 도구를 제거하여 일반 텍스트 본문만 받습니다. 도구 기록이 이미 있는 요청은 추론 단계를 바꾸지 않습니다.",
        ),
        h("b", null, rescue === null ? "…" : rescue ? "켜짐" : "꺼짐"),
      ),
      h(
        Btn,
        {
          tiny: true,
          disabled: rescue === null,
          onClick: () => switchSetting("rescue"),
        },
        rescue ? "끄기" : "켜기",
      ),
    ),
    h(
      "div",
      { className: "dshpp-line" },
      h(
        "span",
        { className: "dshpp-line-main" },
        "새 대화에서 기본적으로 추론 끄기",
        h(
          HelpTip,
          { title: "새 대화에서 기본적으로 추론 끄기" },
          "별도의 선택적 프리셋 스위치이며, 기본적으로 꺼져 있습니다. 데스크톱 profile에서 이후 새로 만드는 세션의 기본 추론 단계만 Off로 설정합니다. 전역 기본값은 수정하지 않고 현재 대화도 변경하지 않으며, 언제든지 꺼서 Max로 복원할 수 있습니다.",
        ),
        h(
          "b",
          null,
          thinkingOff === null
            ? "…"
            : thinkingOff
              ? "켜짐(새 세션 Off)"
              : "꺼짐 (새 세션 Max)",
        ),
      ),
      h(
        Btn,
        {
          tiny: true,
          disabled: thinkingOff === null,
          onClick: () => switchSetting("thinkingOff"),
        },
        thinkingOff ? "끄기" : "켜기",
      ),
    ),
    evidence
      ? h(
          "div",
          { className: "dshpp-checks", "aria-label": "실행 증거" },
          evidenceRows.map(([label, value]) =>
            h(
              "div",
              { className: "dshpp-check", key: label },
              h("span", { className: "dshpp-check-name" }, label),
              h("span", { className: "dshpp-check-val" }, value),
            ),
          ),
          h(
            "div",
            { className: "dshpp-muted" },
            evidence.host_patches?.note || "",
            " ",
            evidence.probe?.note || "",
          ),
        )
      : null,
  );
}

export function assertMaintenanceResult(result) {
  if (!result || typeof result !== "object")
    throw new Error("유지보수 응답 형식이 올바르지 않습니다.");
  if (result.ok === false) {
    const errors = Array.isArray(result.errors)
      ? result.errors.filter(Boolean).join(" · ")
      : "";
    const partial = result.applied
      ? " · 일부 대상은 이미 업데이트되었습니다. DSH를 재시작해 반영해 주세요."
      : "";
    throw new Error((result.error || errors || "유지보수 작업 실패") + partial);
  }
}
export function maintenanceNotice(op, result) {
  if (op === "backup") {
    if (!result.id)
      throw new Error(
        "백업 ID가 반환되지 않았습니다. 목록을 새로고침해 결과를 확인해 주세요.",
      );
    return `백업을 생성했습니다: ${result.id}`;
  }
  if (op === "rollback")
    return (
      (result.note || "플러그인 롤백을 완료했습니다") +
      ". DSH 프로세스를 재시작해야 새 백엔드가 로드됩니다."
    );
  if (op === "update") {
    if (result.applied === false || result.skipped)
      return (
        result.note ||
        "새 버전이 설치되지 않았습니다. 현재 설치 상태가 그대로 유지됩니다."
      );
    if (result.applied || result.needRestart || result.restart_required) {
      const version =
        result.release?.version || result.localVersion || result.remoteVersion;
      const warnings = result.cleanup_warnings || [];
      const cleanup = warnings.length
        ? `정리를 마치지 못했습니다(${warnings.map((w) => `${w.stage}:${w.code}`).join(", ")}). 남은 파일은 보존했습니다. `
        : "";
      return `${cleanup}플러그인을 설치했습니다${version ? ": " + version : ""}. DSH 프로세스를 재시작해야 새 백엔드가 로드됩니다.`;
    }
    return (
      result.note ||
      "업데이트 요청을 완료했습니다. 상태를 새로고침해 결과를 확인해 주세요."
    );
  }
  return result.note || "유지보수 작업을 완료했습니다.";
}

export function UpdatePreferences({
  value,
  status = {},
  onSaved,
  onOpenChannel,
}) {
  const tr = useText();
  const [saving, setSaving] = useState(false),
    [error, setError] = useState("");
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
        body: JSON.stringify({ op: "preferences", value: patch }),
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
    { "aria-label": "자동 업데이트 설정", className: "dshpp-card" },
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
          "aria-label": "자동 업데이트 확인",
        }),
        "자동 업데이트 확인",
      ),
      h(HelpTip, {
        title: "자동 업데이트 확인",
        children:
          "시작 30초 후 및 설정한 간격마다 업데이트를 확인합니다. 끄면 자동 설치도 함께 일시 정지됩니다.",
      }),
      h(
        "select",
        {
          "aria-label": "업데이트 확인 간격",
          value: value.intervalHours,
          disabled: saving || !value.autoCheck,
          onChange: (e) => save({ intervalHours: Number(e.target.value) }),
        },
        [...new Set([1, 6, 12, 24, value.intervalHours])]
          .sort((a, b) => a - b)
          .map((v) => h("option", { key: v, value: v }, `${v}시간마다`)),
      ),
      // "업데이트 채널"은 위 두 컨트롤과 같은 줄에 나란히 두고 크기를 select 에 맞춘다.
      // 이 버튼이 설정하는 것이 바로 이 업데이트 확인이 쓰는 프록시/키이므로, 제목 맨 오른쪽으로 밀리면 안 된다.
      onOpenChannel
        ? h(
            Btn,
            {
              tiny: true,
              className: "dshpp-updch-open",
              disabled: saving,
              onClick: () => onOpenChannel(),
              title: tr("updch.title", "업데이트 채널 설정"),
            },
            tr("updch.open", "업데이트 채널"),
          )
        : null,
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
          "aria-label": "자동 업데이트 설치",
        }),
        "자동 업데이트 설치",
      ),
      h(HelpTip, {
        title: "자동 업데이트 설치",
        children:
          "새 정식 버전이 감지되면 백업 및 검증 후 자동으로 설치합니다. 설치가 끝나면 편할 때 DSH를 직접 재시작해 주세요.",
      }),
    ),
    h(
      "p",
      { className: "dshpp-hint" },
      status.reconciliationError
        ? "설치 상태 확인이 필요해 자동 설치가 일시 정지되었습니다."
        : status.restartRequired
          ? `설치된 버전 ${status.pendingVersion} (실행 중: ${status.runningVersion || "알 수 없음"}). DSH를 재시작하면 반영됩니다.`
          : !value.autoCheck
            ? "자동 확인이 꺼져 있어 자동 설치도 일시 정지되었습니다."
            : status.checkedAt
              ? `마지막 확인: ${new Date(status.checkedAt).toLocaleString()}${status.hasUpdate ? ` · 새 버전 ${status.availableVersion} 사용 가능` : ""}`
              : "시작 후 자동으로 확인하며, 설치 완료 시 재시작 안내를 표시합니다.",
    ),
    [
      ...new Set(
        [
          status.reconciliationError,
          status.error,
          status.installError,
          error,
        ].filter(Boolean),
      ),
    ].map((message) => h("p", { key: message, role: "alert" }, message)),
  );
}

/**
 * 업데이트 채널: 프록시 주소 + GitHub 키.
 * GET /dsh-purge/community 가 돌려주는 update_preferences 의 githubToken 은 항상 빈 문자열이고,
 * hasGithubToken 만으로 이 컴퓨터에 설정돼 있는지 알 수 있다. 그래서 입력창은 항상 비어 있고 평문을 되돌려 채우지 않는다.
 * 저장 규칙: value.proxyUrl 은 항상 보낸다(빈 문자열 = 상속). 키를 실제로 입력했을 때만 githubToken 을 보내고,
 * 비워 두면 기존 키를 유지한다. 지우려면 clearGithubToken:true 를 보낸다.
 * 패널에는 믿을 만한 react-dom portal 이 없어 고정 위치 + 오버레이 div 로 대화상자를 직접 구현한다.
 */
export function UpdateChannelDialog({ value, onClose, onSaved }) {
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
      /* 호스트 환경에 실제 DOM 이 없을 수 있다. 포커스 실패는 저장에 영향이 없다 */
    }
  }, []);
  useEffect(() => {
    if (typeof document === "undefined" || !document.addEventListener)
      return undefined;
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
    // 지우기를 체크했다면 입력창 내용을 보내지 않는다. 두 동작이 서로를 덮지 않게 하기 위함이다.
    if (clearToken) next.clearGithubToken = true;
    else if (token.trim()) next.githubToken = token.trim();
    setSaving(true);
    setError("");
    try {
      const result = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op: "preferences", value: next }),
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
      "aria-label": tr("updch.title", "업데이트 채널 설정"),
      onClick: (e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      },
    },
    h(
      "div",
      { className: "dshpp-updch-card" },
      h(
        "h4",
        { className: "dshpp-updch-title" },
        tr("updch.title", "업데이트 채널 설정"),
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        tr(
          "updch.scope",
          "이 설정은 플러그인 업데이트 확인 및 다운로드에만 적용됩니다. 비워 두면 기본 프록시 환경을 따릅니다.",
        ),
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.mirror", "GitHub 미러 (선택)")),
        h("input", {
          type: "text",
          value: mirror,
          placeholder: tr("updch.mirror.ph", "https://mirror.example.com/"),
          onChange: (e) => setMirror(e.target.value),
          disabled: saving,
        }),
        h(
          "small",
          null,
          tr(
            "updch.mirror.hint",
            "릴리스 조회와 다운로드에만 사용되며 GitHub 토큰은 전송되지 않습니다. 무결성 검증값은 공식 GitHub에서 받아오며, 비워 두면 미러를 사용하지 않습니다.",
          ),
        ),
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.proxy", "프록시 주소")),
        h("input", {
          ref: proxyRef,
          type: "text",
          className: "dshpp-field dshpp-updch-field",
          "aria-label": tr("updch.proxy", "프록시 주소"),
          value: proxy,
          disabled: saving,
          placeholder: tr("updch.proxy.ph", "socks5://127.0.0.1:60808"),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setProxy(e.target.value),
        }),
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        tr(
          "updch.proxy.hint",
          "http://, https://, socks5:// 형식을 지원합니다 (예: http://127.0.0.1:7890). 비워 두면 시스템 프록시 환경을 사용합니다.",
        ),
      ),
      h(
        "label",
        { className: "dshpp-updch-label" },
        h("span", null, tr("updch.token", "GitHub 토큰")),
        h("input", {
          type: "password",
          className: "dshpp-field dshpp-updch-field",
          "aria-label": tr("updch.token", "GitHub 토큰"),
          value: token,
          disabled: saving || clearToken,
          placeholder: tr(
            "updch.token.ph",
            "선택 사항: GitHub API 요청 한도를 높입니다. 비워 두면 기존 값을 유지합니다.",
          ),
          spellCheck: false,
          autoComplete: "off",
          onChange: (e) => setToken(e.target.value),
        }),
      ),
      h(
        "p",
        { className: "dshpp-hint" },
        hasToken
          ? tr(
              "updch.token.set",
              "GitHub 토큰이 저장되어 있습니다. 입력란을 비운 채 저장하면 기존 토큰이 유지됩니다.",
            )
          : tr(
              "updch.token.unset",
              "저장된 GitHub 토큰이 없습니다. 필요할 때만 입력해 주세요.",
            ),
      ),
      hasToken
        ? h(
            "label",
            { className: "dshpp-updch-check" },
            h("input", {
              type: "checkbox",
              checked: clearToken,
              disabled: saving,
              "aria-label": tr("updch.token.clear", "저장된 토큰 삭제"),
              onChange: (e) => setClearToken(!!e.target.checked),
            }),
            h("span", null, tr("updch.token.clear", "저장된 토큰 삭제")),
          )
        : null,
      error ? h("p", { role: "alert" }, error) : null,
      h(
        "div",
        { className: "dshpp-updch-ops" },
        h(
          Btn,
          { disabled: saving, onClick: onClose },
          tr("updch.cancel", "취소"),
        ),
        h(
          Btn,
          { kind: "primary", disabled: saving, onClick: save },
          saving ? tr("updch.saving", "저장 중…") : tr("updch.save", "저장"),
        ),
      ),
    ),
  );
}

// A successful save updates any other mounted settings entry in this client.
const preferenceListeners = new Set();
function publishPreferences(next) {
  for (const receive of preferenceListeners) receive(next);
}

export function CommunityMaintenance({ localVersion = "" } = {}) {
  const [value, setValue] = useState(null),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false),
    [selected, setSelected] = useState(""),
    [releases, setReleases] = useState(null),
    [release, setRelease] = useState("");
  const [listState, setListState] = useState("loading"),
    [listError, setListError] = useState("");
  const [channelOpen, setChannelOpen] = useState(false);
  const tr = useText();
  const mounted = useRef(false),
    generation = useRef(0),
    running = useRef(false);
  const latestSave = useRef(null);
  const load = useCallback(async () => {
    const previousSave = latestSave.current;
    const request = ++generation.current;
    setListState("loading");
    setListError("");
    try {
      const result = await apiJson("/dsh-purge/community");
      assertMaintenanceResult(result);
      if (!Array.isArray(result.backups))
        throw new Error("백업 목록 응답이 유효하지 않습니다");
      if (!mounted.current || request !== generation.current) return;
      setValue(
        previousSave === latestSave.current
          ? result
          : { ...result, update_preferences: latestSave.current },
      );
      setSelected((current) =>
        result.backups.some((b) => b.id === current) ? current : "",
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
    const receive = (next) => {
      latestSave.current = next;
      setValue(
        (current) => current && { ...current, update_preferences: next },
      );
    };
    preferenceListeners.add(receive);
    load();
    return () => {
      preferenceListeners.delete(receive);
      mounted.current = false;
      generation.current++;
    };
  }, [load]);
  async function run(op) {
    if (running.current) return;
    if (
      op === "rollback" &&
      !window.confirm(
        "Purge 플러그인과 진입점만 선택한 백업으로 롤백하며, 현재 프롬프트와 설정은 유지됩니다. 완료 후 DSH 프로세스를 재시작해야 반영됩니다. 계속할까요?",
      )
    )
      return;
    if (
      op === "update" &&
      !window.confirm(
        "현재 상태를 백업한 뒤 선택한 정식 버전을 설치합니다. 설치 후 DSH 프로세스를 재시작해야 반영됩니다. 계속할까요?",
      )
    )
      return;
    running.current = true;
    setBusy(true);
    setNotice("처리 중…");
    try {
      const r = await apiJson("/dsh-purge/community", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ op, id: selected, ref: release }),
      });
      assertMaintenanceResult(r);
      if (!mounted.current) return;
      if (op === "check") {
        if (!Array.isArray(r.versions))
          throw new Error("릴리스 목록 응답 형식이 올바르지 않습니다.");
        setReleases(r.versions.filter((v) => v.asset));
        setRelease(r.versions.find((v) => v.asset)?.ref || "");
        setNotice(
          r.degraded
            ? `${r.degraded} · ${r.stale ? "캐시된 목록을 표시 중입니다. 잠시 후 다시 시도해 주세요." : "대체 목록을 불러왔습니다."}`
            : r.error
              ? `업데이트 확인 실패: ${r.error}`
              : r.hasUpdate
                ? `새 버전 ${r.remoteVersion}을(를) 사용할 수 있습니다.`
                : "최신 정식 버전입니다.",
        );
      } else {
        setNotice(maintenanceNotice(op, r));
      }
    } catch (e) {
      if (mounted.current)
        setNotice(
          e.message === "timeout"
            ? "요청 시간이 초과되었습니다. 작업이 아직 진행 중일 수 있으니 상태를 새로고침해 확인해 주세요."
            : e.message,
        );
    } finally {
      // A failed write may already have created a recovery snapshot. Read once;
      // never replay the mutation to discover whether it succeeded.
      if (op !== "check" && mounted.current) await load();
      running.current = false;
      if (mounted.current) setBusy(false);
    }
  }
  return h(
    "section",
    { className: "dshpp-panel", "aria-label": "한국어판 유지보수" },
    h(
      "div",
      { className: "dshpp-maint-head" },
      h("h3", null, "업데이트 및 로컬 백업"),
      localVersion
        ? h(
            "span",
            { className: "dshpp-maint-ver" },
            "v" + localVersion,
            h("b", null, "현재"),
          )
        : null,
    ),
    // 채널 현황 요약: 프록시가 직결인지, 키가 설정돼 있는지(키 평문은 절대 되풀이하지 않는다).
    // 진입 버튼은 여기 있지 않고 "자동 업데이트 확인"과 같은 줄에 있다.
    value
      ? h(
          "p",
          { className: "dshpp-hint" },
          (value.update_preferences?.proxyUrl
            ? tr("updch.state.proxy", "업데이트 프록시: ") +
              value.update_preferences.proxyUrl
            : tr("updch.state.direct", "업데이트 채널: 시스템 프록시 사용")) +
            " · " +
            (value.update_preferences?.hasGithubToken
              ? tr("updch.state.token.on", "GitHub 토큰 설정됨")
              : tr("updch.state.token.off", "GitHub 토큰 미설정")),
        )
      : null,
    h(UpdatePreferences, {
      value: value?.update_preferences,
      status: value?.update_status,
      onSaved: publishPreferences,
      onOpenChannel: () => setChannelOpen(true),
    }),
    h(
      "div",
      { className: "dshpp-row" },
      h(Btn, { disabled: busy, onClick: () => run("check") }, "업데이트 확인"),
      h(
        Btn,
        {
          disabled: busy,
          onClick: async () => {
            try {
              const r = await apiJson("/dsh-purge/audit?limit=10");
              const lines = (r.entries || []).map(
                (x) =>
                  `${new Date(x.at).toLocaleString()}  ${x.event}  ${JSON.stringify(
                    Object.fromEntries(
                      Object.entries(x).filter(
                        ([k]) => !["at", "event", "pid"].includes(k),
                      ),
                    ),
                  )}`,
              );
              setNotice(
                lines.length ? lines.join("\n") : "기록된 작업이 없습니다.",
              );
            } catch (e) {
              setNotice(e.message);
            }
          },
        },
        "최근 동작",
      ),
      h(
        "a",
        {
          href: "https://github.com/wnduddld0513/dsh-purge-kr/releases",
          target: "_blank",
          rel: "noreferrer",
        },
        "릴리스 노트",
      ),
    ),
    releases?.length
      ? h(
          "div",
          { className: "dshpp-row" },
          h(
            "select",
            {
              "aria-label": "설치할 버전 선택",
              value: release,
              onChange: (e) => setRelease(e.target.value),
              disabled: busy,
            },
            releases.map((r) =>
              h("option", { key: r.ref, value: r.ref }, r.label),
            ),
          ),
          h(
            Btn,
            { disabled: busy || !release, onClick: () => run("update") },
            "선택한 버전 설치",
          ),
        )
      : null,
    h("h3", { style: { marginTop: 20 } }, "로컬 백업"),
    h(
      Btn,
      { disabled: busy || listState === "loading", onClick: load },
      "백업 목록 새로고침",
    ),
    listState === "loading"
      ? h("p", { role: "status" }, "백업 목록 불러오는 중…")
      : null,
    listState === "error"
      ? h("p", { role: "alert" }, `백업 목록 불러오기 실패: ${listError}`)
      : null,
    listState === "ready" && !value.backups.length
      ? h("p", { role: "status" }, "저장된 백업이 없습니다.")
      : null,
    h(
      "div",
      { className: "dshpp-row" },
      h(Btn, { disabled: busy, onClick: () => run("backup") }, "지금 백업"),
      h(
        "select",
        {
          "aria-label": "롤백할 백업 선택",
          value: selected,
          onChange: (e) => setSelected(e.target.value),
          disabled: busy || listState !== "ready",
        },
        h("option", { value: "" }, "백업 선택"),
        ...(value?.backups || []).map((b) =>
          h(
            "option",
            { key: b.id, value: b.id },
            `${new Date(b.created_at).toLocaleString()} · ${b.plugins.map((p) => p.version).join(" / ")}`,
          ),
        ),
      ),
      h(
        Btn,
        {
          disabled: busy || !selected || listState !== "ready",
          onClick: () => run("rollback"),
        },
        "플러그인 롤백",
      ),
    ),
    h(
      "p",
      { className: "dshpp-hint" },
      "백업은 로컬에만 저장되며, 롤백 시 현재 프롬프트·규칙·다른 플러그인 설정은 유지됩니다. 설치나 롤백 후에는 DSH를 재시작해야 새 백엔드가 로드됩니다.",
    ),
    notice ? h("p", { role: "status" }, notice) : null,
    // 대화상자는 패널 안에 붙지만 고정 위치로 컨테이너를 벗어나며 portal 에 의존하지 않는다.
    channelOpen && value
      ? h(UpdateChannelDialog, {
          value: value.update_preferences,
          onClose: () => setChannelOpen(false),
          onSaved: (next) => {
            publishPreferences(next);
            setNotice(
              tr(
                "updch.saved",
                "업데이트 채널을 저장했습니다. 다음 업데이트 확인부터 적용됩니다.",
              ),
            );
          },
        })
      : null,
  );
}

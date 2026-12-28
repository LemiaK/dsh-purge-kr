// Only identifiers are saved. Names and order belong to the live DSH registry.
const modes = new Set(["all", "exclude"]);

export function scopeMode(config) {
  const mode = config?.presetMode;
  if (mode === undefined || mode === "allowlist") {
    return ids(config?.excludePresets).length ? "exclude" : "all";
  }
  // Never turn an unreadable selection into "all".
  return modes.has(mode) ? mode : "invalid";
}

function ids(value, lower = false) {
  const items = Array.isArray(value) ? value : [];
  const names = items
    .filter((id) => typeof id === "string" && id.trim())
    .map((id) => id.trim());
  return [...new Set(lower ? names.map((id) => id.toLowerCase()) : names)];
}

export function presetScope(config) {
  return {
    presetMode: scopeMode(config),
    excludePresets: ids(config?.excludePresets, true),
  };
}

export function scopeRevision(config) {
  const { presetMode, excludePresets } = presetScope(config);
  return JSON.stringify([presetMode, excludePresets.sort()]);
}

export function presetDecision(config, raw) {
  const mode = scopeMode(config);
  const preset = String(raw || "").trim().toLowerCase();
  if (mode === "invalid") {
    return { preset, unknown: !preset, excluded: true };
  }
  const ignored = mode === "exclude" ? ids(config?.excludePresets, true) : [];
  return {
    preset,
    unknown: !preset && ignored.length > 0,
    excluded: !!preset && ignored.includes(preset),
  };
}

function label(value) {
  if (typeof value === "string") return value.trim();
  if (value && typeof value === "object")
    return label(value["zh-CN"] || value.zh || value.en);
  return "";
}

export async function listPresets(ctx) {
  const registry =
    typeof ctx.get === "function" ? ctx.get("agentPresets") : ctx.agentPresets;
  if (!registry) throw Error("DSH의 Agent 프리셋 서비스가 아직 준비되지 않았습니다. 잠시 후 새로고침해 주세요.");
  const result =
    typeof registry.remoteExportList === "function"
      ? await registry.remoteExportList()
      : await registry.list?.();
  const rows = Array.isArray(result) ? result : result?.presets;
  if (!Array.isArray(rows)) throw Error("DSH가 올바른 Agent 프리셋 목록을 반환하지 않았습니다.");
  const seen = new Set();
  return rows.map((row) => {
    const id = typeof row?.id === "string" ? row.id.trim() : "";
    if (!id || seen.has(id))
      throw Error("DSH가 반환한 프리셋 ID가 누락되었거나 중복되었습니다. 새로고침한 뒤 다시 시도해 주세요.");
    seen.add(id);
    return {
      id,
      name: label(row.name) || id,
      isDefault: row.isDefault === true || registry.defaultId === id,
      broken: row.broken
        ? label(row.broken?.message || row.broken) || "DSH가 이 프리셋을 로드하지 못했습니다"
        : "",
    };
  });
}

// Check the saved revision again inside configEditor.edit. An older page
// must not implicitly undo a selection saved by another open settings page.
export function scopePatch(current, body, rows) {
  if (!modes.has(body?.presetMode) || typeof body.base !== "string")
    throw Error("프리셋 모드가 올바르지 않습니다. 새로고침해 주세요.");
  if (scopeRevision(current) !== body.base)
    throw Error("다른 페이지에서 프리셋 범위를 변경했습니다. 새로고침한 뒤 다시 시도해 주세요.");
  const mode = body.presetMode;
  if (mode === "all") return { presetMode: mode, excludePresets: [] };
  const selected = ids(body.excludePresets, true);
  if (!Array.isArray(body.excludePresets) || selected.length !== body.excludePresets.length)
    throw Error("선택한 항목에 올바르지 않거나 중복된 프리셋 ID가 있어 저장하지 않았습니다.");
  const saved = new Set(presetScope(current).excludePresets);
  const available = new Set(
    ids(
      rows.filter((row) => !row.broken).map((row) => row.id),
      true,
    ),
  );
  if (selected.some((id) => !saved.has(id) && !available.has(id)))
    throw Error("선택한 프리셋이 제거되었거나 로드에 실패했습니다. 목록을 새로고침한 뒤 다시 시도해 주세요.");
  return { presetMode: mode, excludePresets: selected };
}

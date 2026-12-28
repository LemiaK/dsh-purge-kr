// 주입 계층 설정의 읽기와 쓰기(공식 configEditor 서비스를 거친다).
//
// profile 파일을 직접 쓰지 않는 이유:
//   configEditor 는 호스트가 제공하는 정규 진입점이고, "검증 + 저장 + Loader 조정" 세 가지를 맡는다.
//   이를 우회해 JSON 을 직접 고치면 Loader 와 실제 설정이 어긋나고 검증도 잃는다.
//
// 다시 로드할 때의 안전성: systemPrompt.section(section) 의 호스트 계약은 () => void(disposer)를
// 돌려주는 것이고, index.js 의 addPromptSection 이 이미 ctx.effect 로 그 disposer 를 등록해 두었다.
// 그래서 entry 를 다시 로드할 때 옛 section 이 제대로 철회되고 두 번 등록되지 않는다.
import { createHash } from 'node:crypto';
import { presetScope, scopePatch } from './preset-scope.mjs';
import { excludedSessionIds, modelPatterns } from './preset-injection.js?scope=2';

/** 이 필드들만 씁니다. 나머지는 모두 무시해 UI 가 사용자가 손으로 쓴 다른 설정을 덮지 않게 합니다. */
const EDITABLE_LAYER_FIELDS = ['main', 'boost', 'protocol'];

function cleanList(value, { lower = false } = {}) {
  if (!Array.isArray(value)) return null;
  const out = [];
  for (const item of value) {
    if (typeof item !== 'string') continue;
    let s = item.trim();
    if (!s) continue;
    if (lower) s = s.toLowerCase();
    if (!out.includes(s)) out.push(s);
  }
  return out;
}

function cleanLayers(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const out = {};
  for (const key of EDITABLE_LAYER_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      out[key] = value[key] !== false;
    }
  }
  return out;
}

/**
 * UI 가 보낸 패치를 현재 config 에 합치고, 허용 목록 필드만 바꾼다.
 * 새 config 를 돌려준다. 잘못된 입력은 옛 값을 그대로 두고 예외를 던지지 않는다.
 */
export function mergeInjectConfig(current, patch) {
  const next = { ...(current && typeof current === 'object' ? current : {}) };
  if (!patch || typeof patch !== 'object') return next;

  if (Object.hasOwn(patch, 'enabled') && typeof patch.enabled === 'boolean') next.enabled = patch.enabled;
  const presets = cleanList(patch.excludePresets, { lower: true });
  if (presets) next.excludePresets = presets;

  const sessions = cleanList(patch.excludeSessions);
  if (sessions) next.excludeSessions = sessions;
  // includeModels is an allowlist; patterns are case-insensitive and support
  // `*` wildcards (see preset-injection.js). Exclusions remain exact IDs.
  if (Object.hasOwn(patch, 'includeModels')) {
    const patterns = modelPatterns(patch.includeModels);
    if (patterns !== null) next.includeModels = patterns;
  }
  for (const field of ['excludeProviders', 'excludeModels']) {
    const ids = cleanList(patch[field]);
    if (ids && patch[field].every(id => typeof id === 'string')) next[field] = ids;
  }

  const layers = cleanLayers(patch.layers);
  if (layers) next.layers = { ...(next.layers && typeof next.layers === 'object' ? next.layers : {}), ...layers };

  return next;
}

/** GET 이 돌려줄 현재 주입 설정(정규화했고 관계없는 필드는 뺐다). */
export function describeInjectConfig(config, { preset } = {}) {
  const layers = config?.layers && typeof config.layers === 'object' ? config.layers : null;
  const form = {
    enabled: config?.enabled !== false,
    ...presetScope(config),
    excludeSessions: excludedSessionIds(config),
    excludeProviders: cleanList(config?.excludeProviders) || [],
    excludeModels: cleanList(config?.excludeModels) || [],
    includeModels: modelPatterns(config?.includeModels),
    // null 은 "계층별 설정 없음"을 뜻한다. 이때 세 계층 모두 enabled 를 따른다
    layers: layers
      ? {
          main: layers.main !== false,
          boost: layers.boost !== false,
          protocol: layers.protocol !== false,
        }
      : null,
    preset: typeof preset === 'string' ? preset : '',
    // 현재 세션의 실제 판정
    layersActive: {
      main: config?.enabled !== false && (!layers || layers.main !== false),
      boost: config?.enabled !== false && (!layers || layers.boost !== false),
      protocol: config?.enabled !== false && (!layers || layers.protocol !== false),
    },
  };
  // Optimistic concurrency for this form only. Never hash or expose private
  // profile fields, and never persist a UI revision into Cordis overrides.
  const revision = createHash('sha256').update(JSON.stringify([
    form.enabled, form.layers, form.excludeSessions, form.excludeProviders, form.excludeModels, form.includeModels,
  ])).digest('hex');
  return { ...form, revision };
}

/**
 * Loader 안에서 이 플러그인의 entry 를 찾는다.
 * 같은 root Include 안에서만 찾고(profileOwnsPreset 과 같은 기준),
 * 다른 profile 을 넘나들거나 표시 이름으로 추측하지 않는다.
 */
export function findPluginEntry(ctx, packageName = 'dsh-purge-community', addressable) {
  const loader = typeof ctx?.get === 'function' ? ctx.get('loader') : ctx?.loader;
  // New hosts expose the active profile via ConfigEditor. A loader may
  // enumerate other profiles, and need not be exposed by a future host.
  const entries = typeof loader?.entries === 'function' ? loader.entries() : addressable;
  if (!entries) return undefined;
  const names = new Set([packageName, 'dsh-purge']);
  const candidates = [...entries].filter(entry =>
    names.has(entry?.options?.name) && !entry.disabled);
  // Modern Cordis binds the route context to the exact loader entry.
  const owner = ctx?.fiber?.entry;
  if (owner) return candidates.includes(owner) ? owner : undefined;
  // A legacy host without an owner can only identify a unique active entry.
  return candidates.length === 1 ? candidates[0] : undefined;
}

/**
 * 공식 API 로 설정을 쓴다.
 * configEditor 나 entry 를 얻지 못하면 { ok:false, error } 를 돌려주고, 어떻게 보여 줄지는
 * 호출자가 정한다. 파일 직접 쓰기로 되돌아가지 않는다.
 */
export async function writeInjectConfig(ctx, patch, roster) {
  if (!roster && Object.hasOwn(patch || {}, 'includeModels') && modelPatterns(patch.includeModels) === null) {
    return { ok: false, error: '모델 허용 목록 형식이 올바르지 않아 기존 설정을 변경하지 않았습니다. 모델 ID 목록을 입력하거나 명시적으로 비워 주세요.' };
  }
  const editor = typeof ctx?.get === 'function' ? ctx.get('configEditor') : ctx?.configEditor;
  const edit = typeof editor?.edit === 'function' ? editor.edit : editor?.editRow;
  if (typeof edit !== 'function') {
    return { ok: false, error: 'host configEditor service unavailable' };
  }
  const addressable = typeof editor.entries === 'function' ? new Set(editor.entries()) : undefined;
  const entry = findPluginEntry(ctx, undefined, addressable);
  if (!entry) {
    return { ok: false, error: '이 플러그인 설정을 하나로 특정하지 못해 저장하지 않았습니다' };
  }
  if (addressable && !addressable.has(entry)) {
    return { ok: false, error: 'loader entry is not addressable by configEditor' };
  }
  let result = null;
  await edit.call(editor, entry, (current) => {
    if (!roster && patch?.expectedRevision !== undefined &&
        patch.expectedRevision !== describeInjectConfig(current).revision) {
      throw Object.assign(Error('다른 진입점에서 설정이 변경되었습니다. 다시 읽은 뒤 저장해 주세요.'), {code: 'PURGE_SETTINGS_CONFLICT'});
    }
    if (roster) {
      result = { ...current, ...scopePatch(current, patch, roster) };
      delete result.includePresets;
    } else {
      result = mergeInjectConfig(current, patch);
    }
    return result;
  });
  if (!result) return { ok: false, error: 'configEditor did not apply the edit' };
  return { ok: true, config: describeInjectConfig(result) };
}

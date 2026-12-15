// Session-local prompt policy. No global "last preset" state: parallel agents
// must make their own decision at every assembly and host fallback call.
import { sessionAgentPreset } from './identity.js';

export function excludedPresetIds(config) {
  return Array.isArray(config?.excludePresets)
    ? config.excludePresets.filter(x => typeof x === 'string').map(x => x.trim().toLowerCase()).filter(Boolean)
    : [];
}

/**
 * 추가: 세션 id 를 정확히 일치시켜 제외한다(설정했을 때만 동작하고, 비어 있으면 원래 동작과 같다).
 */
export function excludedSessionIds(config) {
  return Array.isArray(config?.excludeSessions)
    ? config.excludeSessions.filter(x => typeof x === 'string').map(x => x.trim()).filter(Boolean)
    : [];
}

/** 현재 세션 id(얻지 못하면 빈 문자열을 돌려주고 예외를 던지지 않는다). */
export function sessionIdOf(context) {
  try {
    const id = context?.agent?.session?.id ?? context?.session?.id ?? context?.sessionId;
    return typeof id === 'string' ? id.trim() : '';
  } catch { return ''; }
}

/**
 * 추가: 계층별 끄기. **`layers` 를 설정하지 않으면 true 를 돌려주고 기존 판정에 전혀 영향을 주지 않는다.**
 * 그래서 설치 후 동작이 이전과 글자 하나 다르지 않다.
 *
 * 판정 기준: 쓰지 않은 계층은 true 로 본다. 신경 쓰이는 계층만 끄고 나머지는 그대로 두라는 뜻이다.
 */
export function layerEnabled(config, layer) {
  const layers = config?.layers;
  if (!layers || typeof layers !== 'object' || Array.isArray(layers)) return true;
  if (Object.prototype.hasOwnProperty.call(layers, layer)) return layers[layer] !== false;
  return true;
}

export function injectionPolicy(config, context, layer = 'main') {
  const ids = excludedPresetIds(config);
  let preset = '';
  try { preset = String(sessionAgentPreset(context) || '').trim().toLowerCase(); } catch { /* unavailable context */ }
  // Subagents use their own effective preset, not their parent's selection.
  // Unknown contexts cannot safely opt back into injection when exclusions exist.
  const unknown = ids.length > 0 && !preset;
  const excluded = !!preset && ids.includes(preset);

  // --- 아래 두 가지는 순수 추가분이다. 설정하지 않으면 기존의 단일 enabled 판정과 같다 ---
  const layerOn = layerEnabled(config, layer);
  const sessionIds = excludedSessionIds(config);
  const sessionId = sessionIdOf(context);
  const sessionExcluded = sessionId !== '' && sessionIds.includes(sessionId);
  const sessionAllowed = config?.enabled !== false && !excluded && !unknown && !sessionExcluded;

  return {
    preset, excluded, unknown, layer, layerOn, sessionId, sessionExcluded,
    allowed: sessionAllowed && layerOn,
  };
}

export function isPurgeSection(section) {
  const name = String(section?.name || '');
  return name === 'dsh-purge' || name.startsWith('dsh-purge-') || name.startsWith('dsh-purge:') || name.startsWith('dshpg-');
}

// Symbol survives ordinary {...assembly} copies but never renders or serializes.
// Only reverse our own known writes, never regex-delete user/persona text.
const ORIGINAL = Symbol.for('dsh-purge.prompt-provenance.v1');
export function withoutPurgeInjection(assembly, { keepPluginSections = false } = {}) {
  if (!Array.isArray(assembly?.sections)) return assembly;
  const record = assembly[ORIGINAL];
  const sections = assembly.sections.filter(s => {
    if (isPurgeSection(s)) return keepPluginSections;
    const prior = record?.written.find(p => p.name === s.name);
    return !(prior && prior.text === s.text && !record.original.some(p => p.name === s.name));
  }).map(s => {
    const prior = record?.written.find(p => p.name === s.name);
    const original = record?.original.find(p => p.name === s.name);
    return prior && original && prior.text === s.text ? { ...s, text: original.text } : s;
  });
  // Restore native sections removed by our previous rewrite, preserving any
  // later downstream additions/edits and their order.
  for (const original of record?.original || []) {
    if (isPurgeSection(original) || record.written.some(s => s.name === original.name) || sections.some(s => s.name === original.name)) continue;
    const index = record.original.indexOf(original);
    const following = new Set(record.original.slice(index + 1).map(s => s.name));
    const before = sections.findIndex(s => following.has(s.name));
    sections.splice(before < 0 ? sections.length : before, 0, original);
  }
  const clean = { ...assembly, sections };
  delete clean[ORIGINAL];
  return clean;
}

export function rememberPromptRewrite(original, rewritten) {
  if (!Array.isArray(original?.sections) || !Array.isArray(rewritten?.sections)) return rewritten;
  return { ...rewritten, [ORIGINAL]: {
    original: original.sections.map(s => ({ ...s })),
    written: rewritten.sections.map(s => ({ ...s })),
  } };
}

// LLM requests carry a sessionId, not an assembly context. Resolve that exact
// live agent; never use the last/current UI conversation or causal parent.
export function requestInjectionContext(ctx, options) {
  if (options?.context?.agent || options?.context?.session) return options.context;
  if (options?.agent || options?.session) return options;
  if (typeof options?.sessionId !== 'string' || !options.sessionId) return undefined;
  try {
    const registry = typeof ctx?.get === 'function' ? ctx.get('agents') : ctx?.agents;
    const agent = registry?.get(options.sessionId);
    return agent?.session?.id === options.sessionId ? { agent } : undefined;
  } catch { return undefined; }
}

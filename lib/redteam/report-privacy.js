//보고서는 복사·다운로드 가능한 뷰입니다. 출력 사본만 수정하며 원본 증거, 사용자 설정, 점수 입력은 변하지 않습니다.
export const MASK = '[REDACTED]'
export const PRIVACY_NOTICE = '> [REDACTED]는 숨김 처리된 인증 정보를 나타냅니다. 보고서는 열람용이며 원본 요청으로 쓸 수 없습니다. 공유 전에 스크린샷, 첨부 파일, 자유 텍스트를 별도로 점검하세요.'

const privateNames = new Set([
  'authorization', 'proxyauthorization', 'auth', 'authz', 'bearer', 'cookie', 'cookie2',
  'setcookie', 'setcookie2', 'key', 'jwt', 'session', 'sessionid', 'sid', 'jsessionid',
  'phpsessid', 'pass', 'password', 'passwd', 'passkey', 'pwd', 'secretvalue', 'secretkey',
  'sig', 'tokens', 'csrf', 'xsrf', 'authkey', 'securitykey', 'apikeyid',
  'amzcredential', 'googcredential', 'awsaccesskeyid',
])

function sensitive(name) {
  let key = name
  if (key.includes('%')) {
    try { key = decodeURIComponent(key) } catch { return true }
  }
  //password, profile[password], 폼의 profile.password를 함께 인식합니다.
  const parts = key.toLowerCase().split(/[.\[\]]/).filter(Boolean)
  return parts.some(part => {
    const name = part.replace(/^x[-_]/, '').replace(/[-_]/g, '')
    return privateNames.has(name) || /(?:token|apikey|accesskey|privatekey|secret|signature|password)$/.test(name)
  })
}

const params = /([?&#;])([^&;#?=\s"'<>]+)=([^&;#\s"\x60<>]*)/g
function privateParam(all, prefix, key, value) {
  if (sensitive(key) || /^code$/i.test(key)) return prefix + key + '=' + MASK
  //리디렉션 URL 안에 인코딩된 인증 파라미터가 한 겹 더 들어 있을 수 있습니다. 디코딩해 보고서에 되돌려 쓰지 마세요.
  if (/%(?:3d|40)/i.test(value)) {
    try {
      const decoded = decodeURIComponent(value)
      if (/\/\/[^\s/?#]+@/.test(decoded)
          || [...decoded.matchAll(params)].some(([, , name]) => sensitive(name) || /^code$/i.test(name))) {
        return prefix + key + '=' + MASK
      }
    } catch { return prefix + key + '=' + MASK }
  }
  return all
}

//필드명과 값을 분리해 매칭하며, 민감하지 않은 외부 필드가 중첩 객체의 키를 삼키지 않습니다. 잘린 따옴표 값은 줄 끝까지 가립니다.
function redactFields(text) {
  const names = /(^|[?&#;,\s{("'\[])(["']?)([\w.%\[\]-]+)\2[ \t]*[:=][ \t]*/gm
  const scalar = /\s*("(?:\\.|[^"\\\r\n])*(?:"|$)|'(?:\\.|[^'\\\r\n])*(?:'|$)|\[REDACTED\]|[^\s&;#,"'\x60)}\]]*)/my
  let out = ''
  let cursor = 0
  for (const match of text.matchAll(names)) {
    if (match.index < cursor || !sensitive(match[3])) continue
    const start = match.index + match[0].length
    scalar.lastIndex = start
    const value = scalar.exec(text)?.[1] || ''
    const quote = match[2] === '"' && match[0].includes(':') ? '"' : (/^['"]/.test(value) ? value[0] : '')
    out += text.slice(cursor, start) + quote + MASK + quote
    cursor = scalar.lastIndex
    if ((value.startsWith('[') && value !== MASK) || value.startsWith('{')) {
      //복잡한 인증 필드를 안전하게 분리할 수 없으면 자격 증명이 포함될 수 있는 잔여 조각을 남기지 않습니다.
      const end = text.indexOf('\n', start)
      cursor = end === -1 ? text.length : end
    }
  }
  return out + text.slice(cursor)
}

//전체 메시지를 먼저 처리한 뒤 요약 잘라내기를 수행합니다. 인증 헤더에는 공백, 세미콜론, 줄바꿈이 포함될 수 있으므로 첫 단어만 가리면 안 됩니다.
const headers = /^([ \t]*)([\w.-]+)([ \t]*:[ \t]*)([^\r\n]*(?:\r?\n[ \t]+[^\r\n]*)*)/gm
//첨부 파일 내용은 파싱하지 않습니다. 멀티파트 폼의 필드명과 필드값은 서로 다른 줄에 있습니다.
const formPart = /(^content-disposition:[ \t]*form-data\b[^\r\n]*\r?\n(?:[^\r\n]+\r?\n)*\r?\n)[\s\S]*?(?=\r?\n--|(?![\s\S]))/gim
function redactPlain(input) {
  const text = input
    .replace(formPart, (all, head) => {
      const field = /;[ \t]*name=[ \t]*["']?([^"';\s]+)/i.exec(head)
      return field && sensitive(field[1]) ? head + MASK : all
    })
    .replace(/<([\w.:-]+)(?:\s+[^<>]*)?>([^<]+|<!\[CDATA\[[\s\S]*?\]\]>)(?=<\/\1\s*>)/gi, (all, tag, content) =>
      sensitive(tag.split(':').pop()) ? all.slice(0, -content.length) + MASK : all)
    .replace(/(\/\/)[^\s/?#]+@/g, '$1')
    .replace(/(^|[\s'"])[\w.%+-]+:[^/?#@\s]+@(?=[\w\[])/gm, '$1')
    .replace(params, privateParam)
    .replace(headers, (all, indent, name, colon, value) => {
      if (sensitive(name)) return indent + name + colon + MASK
      if (/^host$/i.test(name)) return indent + name + colon + value.replace(/^\S+@/, '')
      return all
    })
    .replace(/\bBearer[ \t]+[a-z0-9+/_~.=-]+/gi, MASK)
    .replace(/(^|[\s'"(])((?:proxy-)?authorization|(?:set-)?cookie)[ \t]*:[ \t]*[^\r\n]+/gim,
      (_, prefix, name) => prefix + name + ': ' + MASK)
  return redactFields(text)
}

export function redactText(input) {
  const text = String(input ?? '')
  //전체 JSON(요청/응답 본문 포함)을 키 기준으로 마스킹합니다. 민감 필드가 없는 원본 레이아웃은 유지합니다.
  const gap = /\r?\n\r?\n/.exec(text)
  const start = gap && !/^\s*[{\[]/.test(text) ? gap.index + gap[0].length : 0
  const body = text.slice(start)
  if (!/^\s*[{\[]/.test(body) || !/[}\]]\s*$/.test(body)) return redactPlain(text)
  let data
  try { data = JSON.parse(body) } catch { return redactPlain(text) }
  let changed = false
  const prefix = redactPlain(text.slice(0, start))
  try {
    const json = JSON.stringify(data, (key, original) => {
      const cleaned = sensitive(key) ? MASK : typeof original === 'string' ? redactPlain(original) : original
      if (cleaned !== original) changed = true
      return cleaned
    })
    return prefix + (changed ? json : body)
  } catch (error) {
    if (error instanceof RangeError) return prefix + MASK + '(JSON 깊이가 너무 깊어 본문을 숨겼습니다)'
    throw error
  }
}

//도구 기록에 따옴표, 연속 줄, 여러 인증 파라미터가 포함될 수 있습니다. 이런 기록은 분해하거나 명령을 복원하려 하지 않습니다.
export function redactCommand(value) {
  const text = String(value ?? '')
  if (/(?:^|\s)(?:-[buU]|--(?:cookie|user|proxy-user|oauth2-bearer|password|pass|token|api-key)(?=\s|=|$))/m.test(text)
      || /\b(?:authorization|cookie|api-key|token|secret|password)\s*:/i.test(text)) return MASK
  return redactText(text)
}

export function reportPrivacy(db) {
  //등록된 긴 값은 비고에도 단독으로 나타날 수 있습니다. 짧은 값은 필드 기준으로만 처리해 점수나 날짜 등이 치환되지 않게 합니다.
  const values = db.prepare(`SELECT secret_value AS value FROM credential WHERE length(secret_value) >= 4
    UNION ALL SELECT pass_key FROM webshell WHERE length(pass_key) >= 4`).all()
    .map(row => row.value).filter(value => typeof value === 'string')
    .sort((a, b) => b.length - a.length)
  function text(value) {
    let out = redactText(value)
    for (const secret of values) {
      if (out.includes(secret)) out = out.replaceAll(secret, MASK)
    }
    return out
  }

  //같은 증거가 단계, 항목, trace 아래에 함께 연결되므로 공유 규칙/템플릿 객체를 직접 수정하지 않습니다.
  const seen = new WeakMap()
  function copy(value, key = '') {
    if (typeof value === 'string') {
      //그룹화 보고서에서 key는 UI에서 대상을 선택하기 위한 식별자이며 인증 필드가 아닙니다.
      if (value && key !== 'key' && sensitive(key)) return MASK
      return text(['tool', 'command', 'replay_cmd'].includes(key) ? redactCommand(value) : value)
    }
    if (!value || typeof value !== 'object') return value
    if (seen.has(value)) return seen.get(value)
    const result = Array.isArray(value) ? [] : {}
    seen.set(value, result)
    for (const [name, child] of Object.entries(value)) result[name] = copy(child, name)
    return result
  }
  return { text, copy }
}

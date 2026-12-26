#!/usr/bin/env node
/**
 * [dsh-purge-global] 글로벌판 프롬프트 기준점 관리.
 *
 * 글로벌판의 기본 프롬프트는 업스트림과 분리된 독립 기준점(standalone)이다.
 * 업스트림 프롬프트는 참고용일 뿐 자동으로 병합하지 않는다. 이 스크립트는
 * lib/asset-table.js 의 봉인 슬롯이 실수로 덮이면 글로벌판 프롬프트로 복원한다.
 *
 * 기준점(prompt-overlay/):
 *   overlay.json    - 마지막으로 동기화한 업스트림 커밋/프롬프트 해시, 우리 프롬프트 해시, 오버레이 앵커
 *   ours.sealed.js  - 글로벌판 프롬프트의 봉인 백업(평문 아님). apply/ensure 가 여기서 복원한다.
 *   upstream-base.sealed.js - 업스트림 기준 프롬프트의 봉인 백업(평문 아님). 기준 커밋 객체가 없는
 *                    얕은 클론(CI)에서 merge 가 git 대신 여기서 기준점을 복호화한다.
 *   섹션 원문은 별도 평문 파일로 두지 않는다 — 봉인 백업 안에만 들어 있다.
 *
 * 사용법:
 *   node scripts/our-prompt.mjs status            # 봉인 슬롯이 글로벌 기준점과 같은지 확인
 *   node scripts/our-prompt.mjs apply             # 글로벌 프롬프트(봉인 백업)로 재봉인
 *   node scripts/our-prompt.mjs ensure [--stage]  # 훅용: 슬롯이 바뀌었으면 글로벌 프롬프트로 복원
 *   merge [ref]                                   # standalone 모드에서는 업스트림 병합을 거부한다
 *   공통 옵션: --to-home  (결과를 ~/.dsh/prompt-inject.md 에도 백업 후 기록)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createDecipheriv, createHash } from 'node:crypto';
import { inflateSync } from 'node:zlib';
import { mixKey, sealSlot } from '../lib/table-key.js';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ASSET = path.join(ROOT, 'lib', 'asset-table.js');
const OVERLAY_DIR = path.join(ROOT, 'prompt-overlay');
const MANIFEST = path.join(OVERLAY_DIR, 'overlay.json');
const BASE_BACKUP = path.join(OVERLAY_DIR, 'upstream-base.sealed.js');

const sha256 = (s) => createHash('sha256').update(s, 'utf8').digest('hex');

function readManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
}

function git(args, opts = {}) {
  return execFileSync('git', ['-C', ROOT, ...args], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, ...opts });
}

function decodeSource(src) {
  // 업스트림은 한 줄 압축 형식(`...;export const SLOT = ...`), 우리는 여러 줄 형식 — 둘 다 받는다.
  const mod = src.replace(/^\uFEFF/, '').replace(/export const /g, 'const ');
  const obj = new Function(`${mod}; return { SLOT, MASK, TAG, IV };`)();
  const decipher = createDecipheriv('aes-256-gcm', mixKey(obj.MASK), Buffer.from(obj.IV, 'base64'));
  decipher.setAuthTag(Buffer.from(obj.TAG, 'base64'));
  const raw = Buffer.concat([decipher.update(Buffer.from(obj.SLOT, 'base64')), decipher.final()]);
  return inflateSync(raw).toString('utf8');
}

function decodeAsset() {
  return decodeSource(fs.readFileSync(ASSET, 'utf8'));
}

function sealedModule(text, header = '// [dsh-purge-global] 글로벌판 프롬프트의 봉인 백업. 평문이 아니다 — scripts/our-prompt.mjs apply 로 복원한다.') {
  const packed = sealSlot(text);
  const chunk = (s, n = 96) => {
    const out = [];
    for (let i = 0; i < s.length; i += n) out.push(s.slice(i, i + n));
    return out;
  };
  return `${header}\n` +
    `const SLOT_ROWS = ${JSON.stringify(chunk(packed.SLOT), null, 2)};\n\n` +
    `export const SLOT = SLOT_ROWS.join("");\n` +
    `export const MASK = ${JSON.stringify(packed.MASK)};\n` +
    `export const TAG = ${JSON.stringify(packed.TAG)};\n` +
    `export const IV = ${JSON.stringify(packed.IV)};\n`;
}

function writeAsset(text) {
  fs.writeFileSync(ASSET, sealedModule(text).replace(/^\/\/ \[dsh-purge-(?:kr|global)\].*\n/, ''), 'utf8');
  const back = decodeAsset();
  if (back !== text) throw new Error('round-trip failed after sealing lib/asset-table.js');
}

function gitShowPrompt(ref) {
  return decodeSource(git(['show', `${ref}:lib/asset-table.js`]));
}

/** 업스트림 기준 프롬프트의 봉인 백업(없으면 null). 매니페스트 해시와 다르면 오래됐거나 편집된 것이다. */
function sealedBaseBackup(m) {
  if (!fs.existsSync(BASE_BACKUP)) return null;
  const text = decodeSource(fs.readFileSync(BASE_BACKUP, 'utf8'));
  if (sha256(text) !== m.upstreamBase.promptSha256) {
    throw new Error(`${path.basename(BASE_BACKUP)} hash mismatch: backup is stale or edited (got ${sha256(text).slice(0, 16)})`);
  }
  return text;
}

function writeBaseBackup(text) {
  fs.writeFileSync(BASE_BACKUP, sealedModule(text, '// [dsh-purge-global] 업스트림 기준 프롬프트의 봉인 백업. 평문이 아니다 — 얕은 클론(CI)처럼 기준 커밋 객체가 없을 때 scripts/our-prompt.mjs 와 test/prompt-overlay.test.mjs 가 여기서 기준점을 복호화한다.'), 'utf8');
  const back = decodeSource(fs.readFileSync(BASE_BACKUP, 'utf8'));
  if (back !== text) throw new Error(`round-trip failed after sealing ${path.basename(BASE_BACKUP)}`);
}

/**
 * 업스트림 기준 프롬프트를 돌려준다. git 객체가 있으면 그것을 먼저 쓰고, 얕은 클론처럼
 * 기준 커밋 객체가 없으면 봉인 백업으로 폴백한다(해시는 어느 쪽이든 매니페스트와 대조).
 */
function upstreamBasePrompt(m) {
  let text;
  try {
    text = gitShowPrompt(m.upstreamBase.commit);
  } catch (e) {
    text = sealedBaseBackup(m);
    if (text === null) {
      throw new Error(`upstream base ${m.upstreamBase.commit.slice(0, 12)} is unavailable in this clone and ${path.basename(BASE_BACKUP)} is missing: ${e.message}`);
    }
  }
  if (sha256(text) !== m.upstreamBase.promptSha256) throw new Error('upstreamBase hash mismatch: manifest is stale');
  return text;
}

function oursFromBackup(m) {
  const text = decodeSource(fs.readFileSync(path.join(OVERLAY_DIR, m.ours.sealed), 'utf8'));
  if (sha256(text) !== m.ours.promptSha256) {
    throw new Error(`${m.ours.sealed} hash mismatch: backup is stale or edited (got ${sha256(text).slice(0, 16)})`);
  }
  return text;
}

/** 봉인 백업을 복호화한 우리 프롬프트에서 해당 섹션 블록을 꺼낸다(평문 파일 없이 삽입하기 위함). */
function sectionBlock(oursText, ins) {
  const start = oursText.indexOf(ins.heading);
  if (start < 0) throw new Error(`section not found in sealed backup: ${ins.heading}`);
  const next = oursText.indexOf('\n## ', start + ins.heading.length);
  return oursText.slice(start, next < 0 ? undefined : next).replace(/\s+$/, '');
}

/** 오버레이 섹션을 앵커 앞에 끼워 넣는다. 이미 있으면 건드리지 않는다(멱등). */
function applyOverlay(text, manifest, oursText) {
  let out = text;
  const applied = [];
  for (const ins of manifest.inserts) {
    if (out.includes(ins.heading)) continue;
    if (ins.append) {
      out = out.replace(/\s+$/, '') + '\n\n' + sectionBlock(oursText, ins) + '\n';
      applied.push(ins.id);
      continue;
    }
    const idx = out.indexOf(ins.before);
    if (idx < 0) throw new Error(`anchor not found for "${ins.id}": ${ins.before}`);
    out = out.slice(0, idx) + sectionBlock(oursText, ins) + '\n\n' + out.slice(idx);
    applied.push(ins.id);
  }
  return { text: out, applied };
}

function maybeToHome(text, args) {
  if (!args.includes('--to-home')) return;
  const home = path.join(os.homedir(), '.dsh', 'prompt-inject.md');
  if (fs.existsSync(home)) {
    const cur = fs.readFileSync(home, 'utf8');
    if (cur === text) return;
    fs.copyFileSync(home, `${home}.bak-our-prompt-${Date.now()}`);
  }
  fs.mkdirSync(path.dirname(home), { recursive: true });
  fs.writeFileSync(home, text, 'utf8');
  console.log('[our-prompt] wrote %s', home);
}

function upstreamDrift(m) {
  try {
    const refCommit = git(['rev-parse', 'upstream/master^{commit}']).trim();
    const upText = gitShowPrompt('upstream/master');
    if (sha256(upText) === m.upstreamBase.promptSha256) return { ref: 'upstream/master', refCommit, changed: false };
    return { ref: 'upstream/master', refCommit, changed: true, chars: upText.length };
  } catch {
    return null;
  }
}

const [cmd = 'status', ...args] = process.argv.slice(2);

if (cmd === 'status') {
  const m = readManifest();
  const cur = decodeAsset();
  const present = m.inserts.filter((i) => cur.includes(i.heading)).map((i) => i.id);
  const missing = m.inserts.filter((i) => !cur.includes(i.heading)).map((i) => i.id);
  const standalone = m.mode === 'standalone';
  let bad = false;
  console.log('asset-table.js  : %d chars  sha256=%s', cur.length, sha256(cur));
  console.log('manifest ours   : %d chars  sha256=%s', m.ours.promptChars, m.ours.promptSha256);
  if (standalone && m.inserts.length === 0) {
    console.log('overlay present : standalone global prompt (no upstream inserts)');
  } else {
    console.log('overlay present : [%s]  missing: [%s]', present.join(', '), missing.join(', '));
  }
  console.log('matches baseline: %s', sha256(cur) === m.ours.promptSha256);
  if (sha256(cur) !== m.ours.promptSha256) bad = true;
  try {
    const backup = oursFromBackup(m);
    console.log('sealed backup   : OK (%d chars)', backup.length);
  } catch (e) {
    bad = true;
    console.log('sealed backup   : BROKEN — %s', e.message);
  }
  try {
    const baseBackup = sealedBaseBackup(m);
    console.log('upstream base   : %s', baseBackup === null ? 'no sealed backup (git only)' : 'sealed backup OK');
  } catch (e) {
    bad = true;
    console.log('upstream base   : BROKEN — %s', e.message);
  }
  const home = path.join(os.homedir(), '.dsh', 'prompt-inject.md');
  if (fs.existsSync(home)) {
    const h = fs.readFileSync(home, 'utf8');
    console.log('~/.dsh/prompt-inject.md: %s', h === cur ? 'same as sealed slot' : 'differs from sealed slot');
  }
  const drift = upstreamDrift(m);
  if (drift) {
    if (standalone) {
      console.log('upstream/master : reference only — standalone global prompt is never merged automatically (%s)',
        drift.changed ? `upstream differs, ${drift.chars} chars` : `same hash as historical baseline ${m.upstreamBase.commit.slice(0, 12)}`);
    } else {
      console.log('upstream/master : %s', drift.changed
        ? `CHANGED since baseline ${m.upstreamBase.commit.slice(0, 12)} (${drift.chars} chars) — run: node scripts/our-prompt.mjs merge upstream/master`
        : `same as baseline ${m.upstreamBase.commit.slice(0, 12)}`);
      if (drift.changed) bad = true;
    }
  } else {
    console.log('upstream/master : (ref 없음 — git fetch upstream 후 다시 확인)');
  }
  if (missing.length) bad = true;
  if (bad) process.exitCode = 1;
} else if (cmd === 'apply') {
  const m = readManifest();
  const text = oursFromBackup(m);
  writeAsset(text);
  console.log('[our-prompt] resealed our prompt from %s -> %d chars sha256=%s', m.ours.sealed, text.length, sha256(text).slice(0, 16));
  maybeToHome(text, args);
} else if (cmd === 'merge') {
  const m = readManifest();
  if (m.mode === 'standalone') {
    console.error('[our-prompt] standalone global prompt: upstream is reference only and is never merged automatically. Update the global baseline explicitly instead.');
    process.exit(1);
  }
  const ref = args.find((a) => !a.startsWith('--')) || 'upstream/master';
  const refCommit = git(['rev-parse', `${ref}^{commit}`]).trim();
  const base = upstreamBasePrompt(m);
  const theirs = gitShowPrompt(refCommit);
  const ours = oursFromBackup(m);
  if (sha256(theirs) === m.upstreamBase.promptSha256) {
    console.log('[our-prompt] upstream prompt unchanged since base %s — nothing to merge', m.upstreamBase.commit.slice(0, 12));
    const cur = decodeAsset();
    if (sha256(cur) !== m.ours.promptSha256) {
      writeAsset(ours);
      console.log('[our-prompt] sealed slot differed from our baseline — restored from %s (%d chars)', m.ours.sealed, ours.length);
      maybeToHome(ours, args);
    } else {
      console.log('[our-prompt] sealed slot matches our baseline (%d chars)', ours.length);
    }
    process.exit(0);
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'our-prompt-merge-'));
  const f = { ours: path.join(tmp, 'ours.txt'), base: path.join(tmp, 'base.txt'), theirs: path.join(tmp, 'theirs.txt') };
  fs.writeFileSync(f.ours, ours);
  fs.writeFileSync(f.base, base);
  fs.writeFileSync(f.theirs, theirs);
  let merged;
  let conflict = false;
  try {
    merged = execFileSync('git', ['merge-file', '-p', '--marker-size=7', f.ours, f.base, f.theirs], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  } catch (e) {
    if (typeof e.status === 'number' && e.status > 0) { conflict = true; merged = String(e.stdout || ''); }
    else throw e;
  }
  if (conflict) {
    const out = path.join(ROOT, '.git', 'our-prompt-merge.conflicts.txt');
    fs.writeFileSync(out, merged, 'utf8');
    console.error('[our-prompt] 3-way merge conflict against %s — resolve manually, conflict text: %s', refCommit.slice(0, 12), out);
    process.exit(1);
  }
  const final = applyOverlay(merged, m, ours).text;
  writeAsset(final);
  fs.writeFileSync(path.join(OVERLAY_DIR, m.ours.sealed), sealedModule(final), 'utf8');
  writeBaseBackup(theirs);
  m.upstreamBase = { commit: refCommit, promptSha256: sha256(theirs), promptChars: theirs.length };
  m.ours = { promptSha256: sha256(final), promptChars: final.length, sealed: m.ours.sealed };
  fs.writeFileSync(MANIFEST, JSON.stringify(m, null, 2) + '\n', 'utf8');
  console.log('[our-prompt] merged upstream prompt %s into ours -> %d chars sha256=%s', refCommit.slice(0, 12), final.length, sha256(final).slice(0, 16));
  console.log('[our-prompt] updated %s and prompt-overlay/overlay.json — commit lib/asset-table.js + prompt-overlay/', m.ours.sealed);
  maybeToHome(final, args);
  fs.rmSync(tmp, { recursive: true, force: true });
} else if (cmd === 'ensure') {
  const m = readManifest();
  const cur = decodeAsset();
  const missing = m.inserts.filter((i) => !cur.includes(i.heading));
  const drifted = sha256(cur) !== m.ours.promptSha256;
  if (!missing.length && !drifted) {
    console.log('[our-prompt] overlay present (%d chars)', cur.length);
  } else {
    console.log('[our-prompt] %s — restoring our prompt from %s', missing.length ? `overlay missing [${missing.map((i) => i.id).join(', ')}]` : 'sealed slot hash differs from baseline', m.ours.sealed);
    const ours = oursFromBackup(m);
    writeAsset(ours);
    console.log('[our-prompt] restored sealed slot: %d -> %d chars sha256=%s', cur.length, ours.length, sha256(ours).slice(0, 16));
    console.log('[our-prompt] if upstream prompt changed, run: node scripts/our-prompt.mjs merge upstream/master');
    if (args.includes('--stage')) {
      try { git(['add', 'lib/asset-table.js']); console.log('[our-prompt] staged lib/asset-table.js — commit this restore'); }
      catch (e) { console.log('[our-prompt] could not stage (merge in progress?): %s', e.message); }
    }
    maybeToHome(ours, args);
  }
} else {
  console.error('usage: node scripts/our-prompt.mjs status|apply|merge [ref]|ensure [--stage] [--to-home]');
  process.exit(2);
}

// Generate panel locale dictionaries using `agy -p` with Gemini Helium (Medium).
// Source: English panel dictionary. Korean uses the existing native Korean dictionary.
// Windows argv is limited (~32k chars), so translate in chunks and merge.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const srcEn = JSON.parse(fs.readFileSync(path.join(root, '..', '..', 'purge-test', 'panel-en.json'), 'utf8'));
const srcKo = JSON.parse(fs.readFileSync(path.join(root, '..', '..', 'purge-test', 'panel-ko.json'), 'utf8'));
const outDir = path.join(root, 'packages', 'purge-panel', 'src', 'shared', 'locales');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'en.json'), JSON.stringify(srcEn, null, 2));
fs.writeFileSync(path.join(outDir, 'ko.json'), JSON.stringify(srcKo, null, 2));

const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['de', 'es', 'fr', 'ja', 'pt', 'ru', 'zh'];
const names = { de: 'German', es: 'Spanish', fr: 'French', ja: 'Japanese', pt: 'Portuguese', ru: 'Russian', zh: 'Simplified Chinese' };
const placeholder = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');
const entries = Object.entries(srcEn);
const CHUNK = 140;

for (const lang of targets) {
  console.error(`[translate] ${lang} ${names[lang]} ...`);
  const merged = {};
  let missing = 0, placeholderMismatch = 0;
  for (let start = 0; start < entries.length; start += CHUNK) {
    const slice = entries.slice(start, start + CHUNK);
    const input = Object.fromEntries(slice);
    const prompt = `Translate the following JSON object of UI strings into ${names[lang]}. Return ONLY a valid JSON object with exactly the same keys and the same number of entries. Preserve all placeholders like {id}, {n}, {version} exactly. Do not add markdown fences or commentary. Keep translations natural and concise for a software settings panel. Input JSON:\n${JSON.stringify(input)}`;
    const r = spawnSync('agy', ['--model', 'gemini-helium-medium', '--disable-slash-commands', '--print', prompt], { encoding: 'utf8', cwd: process.env.TEMP, timeout: 300000, maxBuffer: 50 * 1024 * 1024 });
    if (r.error) { console.error(`[translate] ${lang} chunk ${start}: spawn error ${r.error.message}`); for (const [k,v] of slice) merged[k]=v; missing += slice.length; continue; }
    let out = (r.stdout || '').trim();
    const first = out.indexOf('{');
    const last = out.lastIndexOf('}');
    if (first < 0 || last < first) { console.error(`[translate] ${lang} chunk ${start}: no JSON; head=${out.slice(0,120)}`); for (const [k,v] of slice) merged[k]=v; missing += slice.length; continue; }
    let obj;
    try { obj = JSON.parse(out.slice(first, last + 1)); }
    catch (e) { console.error(`[translate] ${lang} chunk ${start}: parse failed ${e.message}`); for (const [k,v] of slice) merged[k]=v; missing += slice.length; continue; }
    for (const [k,v] of slice) {
      const got = obj[k];
      if (typeof got !== 'string') { merged[k]=v; missing++; continue; }
      if (placeholder(v) !== placeholder(got)) { merged[k]=v; placeholderMismatch++; continue; }
      merged[k]=got;
    }
    console.error(`[translate] ${lang} chunk ${start}-${Math.min(start+CHUNK, entries.length)-1} done`);
  }
  fs.writeFileSync(path.join(outDir, `${lang}.json`), JSON.stringify(merged, null, 2));
  console.error(`[translate] ${lang}: keys=${Object.keys(merged).length} fallback=${missing} placeholderFallback=${placeholderMismatch}`);
}

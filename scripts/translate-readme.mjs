// Translate the concise README.md with `agy -p` using Gemini Helium (Medium).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const source = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const targets = {
  ko: 'Korean', zh: 'Simplified Chinese', ja: 'Japanese', es: 'Spanish',
  fr: 'French', de: 'German', ru: 'Russian', pt: 'Portuguese',
};
const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(targets);
for (const lang of langs) {
  const prompt = `Translate this complete README into ${targets[lang]} for a global open-source audience. Translate all prose, headings, notes, tables and list items. Preserve the full original length and detail; do not summarize or omit sections. Keep the Markdown and HTML structure, links, image URLs, badges, product names, code blocks, inline code identifiers, paths, version numbers and language names intact. Return only the translated Markdown, no code fence around the whole answer and no commentary.\n\n${source}`;
  console.error(`[readme] ${lang} ${targets[lang]} ...`);
  const r = spawnSync('agy', ['--model', 'gemini-helium-medium', '--disable-slash-commands', '--print', prompt], { encoding: 'utf8', cwd: process.env.TEMP, timeout: 300000, maxBuffer: 20 * 1024 * 1024 });
  if (r.error) { console.error(`[readme] ${lang} spawn error ${r.error.message}`); continue; }
  let out = (r.stdout || '').trim();
  if (out.startsWith('```')) out = out.replace(/^```[a-zA-Z]*\n/, '').replace(/\n```\s*$/, '');
  if (!out) { console.error(`[readme] ${lang} empty`); continue; }
  fs.writeFileSync(path.join(root, `README.${lang}.md`), out + '\n');
  console.error(`[readme] ${lang} written ${out.length} chars`);
}

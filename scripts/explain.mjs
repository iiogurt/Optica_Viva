#!/usr/bin/env node
// The English blocks of a laboratory's explanation, as the page passes them to x() (js/lib/explain.js),
// and their translations in js/locales/labs/<id>.js.
//   node scripts/explain.mjs <id>               every block with its fingerprint; ✓ translated, ✗ missing
//   node scripts/explain.mjs <id> --sheet       worksheet of the missing blocks (--all: of every block)
//   node scripts/explain.mjs <id> --merge FILE  puts a filled-in worksheet into js/locales/labs/<id>.js
//   node scripts/explain.mjs <id> --check       formulas, tags, links, placeholders, glossary terms
//
// A worksheet block is
//   @@ <fingerprint> <where>
//   English text
//   @de
//   German text      (then @fr and @es)
// In it, a displayed equation without words stands as [[1]], [[2]] … and is filled in when merging
// (with decimal commas); one with words is written out, to be translated.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { elements, matchEnd, decode } from '../test/lib/strings.mjs';
import { fingerprint } from '../js/lib/explain.js';
import { CHECKS } from '../js/lib/misconceptions.js';
import { EXERCISES } from '../js/lib/exercises.js';
import { TOURS } from '../js/lib/tours.js';
import { GALLERY } from '../js/lib/gallery.js';
import { GLOSSARY, markTerms, notHere } from '../js/lib/glossary.js';

export const LANGS = ['de', 'fr', 'es'];
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const fileOf = (id) => fileURLToPath(new URL(`../js/locales/labs/${id}.js`, import.meta.url));

// [{ where, text, of }], in page order, each text once
export function explanationBlocks(id) {
  const out = [], add = (where, text) => { const of = fingerprint(text); if (!out.some((b) => b.of === of)) out.push({ where, text, of }); };
  const src = read(`js/modules/${id}.js`);
  for (const m of src.matchAll(/\bappend\((idea|rule|theory)\(|\bexpl\((?=['S])/g)) {
    const i = m.index + m[0].length - 1;
    const raw = elements(src.slice(i, matchEnd(src, i)));
    if (!m[1]) { add('text', decode(raw[0].trim())); continue; }
    const args = raw.slice(0, 2).map((a) => decode(a.trim()));
    if (m[1] === 'idea') { add('idea', args[0]); (args[1] || []).forEach((s, k) => add(`try ${k + 1}`, s)); }
    if (m[1] === 'rule') { add('rule', args[0]); if (args[1]) add('rule, limits', args[1]); }
    if (m[1] === 'theory') { add('theory, title', args[0]); add('theory', args[1]); }
  }
  if (id === 'gallery') {
    for (const g of GALLERY) {
      add(`${g.id}, title`, g.title); add(`${g.id}, alt text`, g.alt); add(`${g.id}, what you see`, g.see); add(`${g.id}, physics`, g.physics);
      g.labs.forEach(([, label]) => add(`${g.id}, link`, label));
    }
  }
  const c = CHECKS[id];
  if (c) { add('check, question', c.q); c.options.forEach((o, k) => add(`check, option ${k + 1}`, o)); add('check, why', c.why); }
  for (const tour of TOURS.filter((t) => t.lab === id)) tour.steps.forEach((s, k) => add(`tour ${tour.id}, step ${k + 1}`, s.say));
  if (EXERCISES[id]) {
    // titles, hints and units are plain strings; questions and solutions pass their templates to x('…')
    const ex = read('js/lib/exercises.js'), at = ex.search(new RegExp(`\\n  ['"]?${id}['"]?: \\[`)) + 1, list = ex.slice(at, matchEnd(ex, ex.indexOf('[', at)));
    for (const e of EXERCISES[id]) {
      add(`exercise ${e.id}, title`, e.title); add(`exercise ${e.id}, hint`, e.hint);
      if (/^[a-z-]{4,}$/.test(e.unit)) add(`exercise ${e.id}, unit`, e.unit);
    }
    for (const m of list.matchAll(/\bx\(('(?:[^'\\]|\\.)*')/g)) add('exercise text', decode(m[1]));
  }
  return out;
}

export async function translations(id) {
  if (!existsSync(fileOf(id))) return [];
  return (await import(pathToFileURL(fileOf(id)).href)).default;
}

const DISPLAY = /\\\[[^]*?\\\]/g;
const UNIT = /^(?:[~\s,.()/·⁻⁰¹²³]|\\,|[kKMGmµnpd]?(?:m|s|rad|sr|W|J|K|Hz|Pa|V|A|C|cd|lx|lm|e|eV|sd|N|g|as|px|bit|B|L|T)|arcsec|mas|dB|ISO|MTF|OTF|PSF|SNR|EV|RMS|for|mod|sinc|erf|lx·s)+$/;
// words to translate; labels in a subscript stay as they are, like the symbols of the live calculation
const words = (eq) => [...eq.matchAll(/(?<!_|_\{|,\\?)\\(?:text|mathrm|textrm|textbf)\{([^}]*)\}/g)].map((m) => m[1]).filter((w) => /\p{L}{2}/u.test(w) && !UNIT.test(w));
const commas = (eq) => eq.replace(/(\d)\.(\d)/g, '$1{,}$2');

// Mathematics without its words and with decimal commas as points.
const math = (s) => [...s.matchAll(/\\\([^]*?\\\)|\\\[[^]*?\\\]/g)].map((m) => m[0]
  .replace(/\\(?:text|mathrm|textrm|textbf|operatorname)\{[^}]*\}/g, '¤').replaceAll('{,}', '.').replace(/\\[,;:! ]|\s+/g, '')).sort();
const count = (list) => { const m = new Map(); for (const v of list) m.set(v, (m.get(v) || 0) + 1); return m; };
const differ = (a, b) => { const A = count(a), B = count(b); return [...[...A].filter(([k, n]) => n > (B.get(k) || 0)).map(([k]) => '−' + k), ...[...B].filter(([k, n]) => n > (A.get(k) || 0)).map(([k]) => '+' + k)]; };
const tags = (s) => [...s.matchAll(/<\/?(\w+)/g)].map((m) => m[0]).filter((t) => !/^<\/?(?:em|i)$/.test(t));
const links = (s) => [...s.matchAll(/(?:href|class)="([^"]+)"/g)].map((m) => m[1]);
const holes = (s) => [...new Set([...s.matchAll(/(?<![\w}^_])\{([a-z]\w*)\}/gi)].map((m) => m[1]))];
const bare = (s) => s.replace(/\\\([^]*?\\\)|\\\[[^]*?\\\]/g, ' ');
const plain = (s) => bare(s.replace(/<h\d>[^]*?<\/h\d>|<a [^]*?<\/a>/g, ' ')).replace(/<[^>]+>/g, ' ');

// Problems of a laboratory's translations, as sentences; empty when all is well.
export async function problems(id) {
  const out = [], blocks = explanationBlocks(id), have = await translations(id), by = new Map(have.map((b) => [b.of, b]));
  const known = new Set(blocks.map((b) => b.of));
  if (by.size !== have.length) out.push('a fingerprint is listed twice');
  for (const b of have) if (!known.has(b.of)) out.push(`${b.of}: unused, no English block has this fingerprint`);
  for (const { of, text, where } of blocks) for (const l of LANGS) {
    const s = by.get(of)?.[l], at = `${of} ${where} (${l})`;
    if (!s?.trim()) { out.push(`${at}: missing; the English text is new or has changed`); continue; }
    for (const [name, f] of [['formulas', math], ['tags', tags], ['links or classes', links], ['placeholders', holes]]) {
      const d = differ(f(text), f(s));
      if (d.length) out.push(`${at}: ${name} differ from the English: ${d.slice(0, 4).join('  ')}`);
    }
    if (/—|\$|\[\[/.test(s) && !/—|\$/.test(text)) out.push(`${at}: em dash, $ or [[ in the text`);
    const point = bare(s).replace(/<[^>]*>/g, ' ').match(/.{0,20}(?<![\w.,/§-])\d+\.\d+(?![\w.]*\.\d).{0,10}/);
    if (point && !/arXiv|CIE \d|\bv\d/.test(point[0])) out.push(`${at}: decimal point in "${point[0].trim()}"`);
  }
  const page = blocks.filter((b) => /^(idea|try|rule|theory)/.test(b.where) && !/title/.test(b.where));
  const seen = (l) => { const s = notHere(id); for (const b of page) markTerms(plain(l === 'en' ? b.text : by.get(b.of)?.[l] ?? ''), s, l); return s; };
  const en = seen('en');
  if (have.length) for (const l of LANGS) { const got = seen(l); for (const i of en) if (!got.has(i)) out.push(`${l}: the glossary term "${GLOSSARY[i].term}" is marked in the English page but not in the translation`); }
  return out;
}

function sheet(blocks) {
  return blocks.map(({ of, where, text }) => {
    let n = 0;
    const s = text.replace(DISPLAY, (eq) => (n++, words(eq).length ? eq : `[[${n}]]`)).trim();
    return `@@ ${of} ${where}\n${s}\n`;
  }).join('\n');
}

const literal = (s) => (/[\\\n<]/.test(s) && !/`|\$\{/.test(s) ? 'r`' + s + '`' : `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`);
async function merge(id, file) {
  const blocks = explanationBlocks(id), by = new Map((await translations(id)).map((b) => [b.of, { ...b }]));
  for (const part of readFileSync(file, 'utf8').split(/^@@ /m).slice(1)) {
    const of = part.slice(0, 8), en = blocks.find((b) => b.of === of);
    if (!en) { console.error(`${of}: not a block of ${id}`); process.exitCode = 1; continue; }
    const eqs = en.text.match(DISPLAY) || [], entry = by.get(of) || { of };
    for (const m of part.matchAll(/^@(de|fr|es)\n([^]*?)(?=^@(?:de|fr|es)\n|(?![^]))/gm)) {
      entry[m[1]] = m[2].trim().replace(/\[\[(\d+)\]\]/g, (all, k) => (eqs[k - 1] ? commas(eqs[k - 1]) : all));
    }
    by.set(of, entry);
  }
  const name = read('js/app.js').match(new RegExp(`\\{ id: '${id}', group: '[^']*', title: (['"])(.*?)\\1`))?.[2] || id;
  const body = blocks.filter((b) => by.has(b.of)).map((b) => { const e = by.get(b.of); return `// ${b.where}\n{ of: '${b.of}',\n${LANGS.filter((l) => e[l]).map((l) => `  ${l}: ${literal(e[l])}`).join(',\n')} },\n`; }).join('');
  writeFileSync(fileOf(id), `// ${name}: the explanation in German, French and Spanish (js/lib/explain.js).\n${/: r`/.test(body) ? 'const r = String.raw;\n' : ''}export default [\n${body}];\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [id, mode, arg] = process.argv.slice(2);
  if (!id) { console.error('usage: node scripts/explain.mjs <laboratory id> [--sheet [--all] | --merge FILE | --check]'); process.exit(2); }
  if (mode === '--merge') { await merge(id, arg); console.log(`${id}: merged`); }
  else if (mode === '--check') { const p = await problems(id); console.log(p.length ? p.join('\n') : `${id}: ok`); process.exitCode = p.length ? 1 : 0; }
  else {
    const have = new Map((await translations(id)).map((b) => [b.of, b])), blocks = explanationBlocks(id), done = (b) => LANGS.every((l) => have.get(b.of)?.[l]);
    if (mode === '--sheet') console.log(sheet(arg === '--all' ? blocks : blocks.filter((b) => !done(b))));
    else for (const b of blocks) console.log(`${done(b) ? '✓' : '✗'} ${b.of}  ${b.where}: ${b.text.replace(/\s+/g, ' ').trim().slice(0, 90)}`);
  }
}

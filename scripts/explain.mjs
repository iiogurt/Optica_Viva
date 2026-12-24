#!/usr/bin/env node
// The English blocks of a laboratory's explanation, as the page passes them to x() (js/lib/explain.js).
//   node scripts/explain.mjs <id>          every block with its fingerprint; ✓ translated, ✗ missing
//   node scripts/explain.mjs <id> --full   with the English text in full
// test/explain.test.mjs uses explanationBlocks() to check the translations.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { elements, matchEnd, decode } from '../test/lib/strings.mjs';
import { fingerprint } from '../js/lib/explain.js';
import { CHECKS } from '../js/lib/misconceptions.js';
import { EXERCISES } from '../js/lib/exercises.js';
import { TOURS } from '../js/lib/tours.js';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

// [{ where, text, of }], in page order
export function explanationBlocks(id) {
  const out = [], add = (where, text) => out.push({ where, text, of: fingerprint(text) });
  const src = read(`js/modules/${id}.js`);
  for (const m of src.matchAll(/\bappend\((idea|rule|theory)\(/g)) {
    const i = m.index + m[0].length - 1;
    const args = elements(src.slice(i, matchEnd(src, i))).map((a) => decode(a.trim()));
    if (m[1] === 'idea') { add('idea', args[0]); (args[1] || []).forEach((s, k) => add(`try ${k + 1}`, s)); }
    if (m[1] === 'rule') { add('rule', args[0]); if (args[1]) add('rule, limits', args[1]); }
    if (m[1] === 'theory') { add('theory, title', args[0]); add('theory', args[1]); }
  }
  const c = CHECKS[id];
  if (c) { add('check, question', c.q); c.options.forEach((o, k) => add(`check, option ${k + 1}`, o)); add('check, why', c.why); }
  for (const tour of TOURS.filter((x) => x.lab === id)) tour.steps.forEach((s, k) => add(`tour ${tour.id}, step ${k + 1}`, s.say));
  if (EXERCISES[id]) {
    // titles and hints are plain strings; questions and solutions pass their templates to x('…')
    const ex = read('js/lib/exercises.js'), at = ex.search(new RegExp(`\\n  ['"]?${id}['"]?: \\[`)) + 1, list = ex.slice(at, matchEnd(ex, ex.indexOf('[', at)));
    for (const e of EXERCISES[id]) { add(`exercise ${e.id}, title`, e.title); add(`exercise ${e.id}, hint`, e.hint); }
    for (const m of list.matchAll(/\bx\(('(?:[^'\\]|\\.)*')/g)) add('exercise text', decode(m[1]));
  }
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [id, full] = process.argv.slice(2);
  if (!id) { console.error('usage: node scripts/explain.mjs <laboratory id> [--full]'); process.exit(2); }
  let have = new Set();
  try { have = new Set((await import(`../js/locales/labs/${id}.js`)).default.map((b) => b.of)); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
  for (const b of explanationBlocks(id)) console.log(`${have.has(b.of) ? '✓' : '✗'} ${b.of}  ${b.where}: ${full ? b.text : b.text.replace(/\s+/g, ' ').trim().slice(0, 90)}`);
}

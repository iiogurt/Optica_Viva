// Translated explanations: every block of a translated laboratory exists in German, French and
// Spanish, belongs to the current English text, and keeps its mathematics, links and placeholders.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { EXPLAINED, fingerprint } from '../js/lib/explain.js';
import { explanationBlocks } from '../scripts/explain.mjs';
import { GLOSSARY, markTerms } from '../js/lib/glossary.js';
import { TERMS } from '../js/locales/glossary.js';

const LANGS = ['de', 'fr', 'es'];
const load = async (id) => (await import(`../js/locales/labs/${id}.js`)).default;
// Mathematics without its words (\text{…}, \mathrm{MTF|FTM}) and with decimal commas as points.
const math = (s) => [...s.matchAll(/\\\([^]*?\\\)|\\\[[^]*?\\\]/g)].map((m) => m[0]
  .replace(/_?\\text\{[^}]*\}/g, '').replace(/\\mathrm\{(?:MTF|FTM)\}/g, 'MTF').replaceAll('{,}', '.').replace(/\s+/g, '')).sort();
const tags = (s) => [...s.matchAll(/<\/?(\w+)/g)].map((m) => m[0]).filter((t) => !/^<\/?em$/.test(t)).sort();
const links = (s) => [...s.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).sort();
const holes = (s) => [...new Set([...s.matchAll(/(?<![\w}^_])\{(\w+)\}/g)].map((m) => m[1]))].sort();

test('the declared laboratories are the ones with a translation file', () => {
  const files = readdirSync(new URL('../js/locales/labs/', import.meta.url)).map((f) => f.replace(/\.js$/, ''));
  assert.deepEqual(files.sort(), [...EXPLAINED].sort());
});

test('the fingerprint ignores white space and nothing else', () => {
  assert.equal(fingerprint(' a  b\n c '), fingerprint('a b c'));
  assert.notEqual(fingerprint('a b c'), fingerprint('a b d'));
  assert.equal(fingerprint('a'), 'e40c292c'); // published FNV-1a value
});

for (const id of EXPLAINED) {
  test(`${id}: every block is translated and current`, async () => {
    const blocks = explanationBlocks(id), have = await load(id);
    const ofs = have.map((b) => b.of), want = new Set(blocks.map((b) => b.of));
    assert.deepEqual(blocks.filter((b) => !ofs.includes(b.of)).map((b) => `${b.of} ${b.where}`), [], 'missing: the English text is new or has changed');
    assert.deepEqual(ofs.filter((o) => !want.has(o)), [], 'unused: no English block has this fingerprint');
    assert.equal(new Set(ofs).size, ofs.length, 'a fingerprint is listed twice');
    for (const b of have) for (const l of LANGS) assert.ok(b[l]?.trim(), `${b.of}: no ${l}`);
  });

  test(`${id}: translations keep formulas, tags, links and placeholders`, async () => {
    const by = new Map((await load(id)).map((b) => [b.of, b]));
    for (const { of, text, where } of explanationBlocks(id)) for (const l of LANGS) {
      const s = by.get(of)?.[l];
      if (!s) continue;
      const at = `${where} (${l})`;
      assert.deepEqual(math(s), math(text), `${at}: mathematics`);
      assert.deepEqual(tags(s), tags(text), `${at}: tags`);
      assert.deepEqual(links(s), links(text), `${at}: links`);
      if (where === 'exercise text') assert.deepEqual(holes(s), holes(text), `${at}: placeholders`);
      assert.doesNotMatch(s, /\$|—/, `${at}: no $ or em dash`);
      assert.doesNotMatch(s.replace(/\\\([^]*?\\\)|\\\[[^]*?\\\]/g, ''), /\d\.\d/, `${at}: decimal comma`);
    }
  });

  test(`${id}: glossary terms marked in English are also marked in the translations`, async () => {
    const by = new Map((await load(id)).map((b) => [b.of, b]));
    const plain = (s) => s.replace(/<h\d>[^]*?<\/h\d>|<a [^]*?<\/a>|\\\([^]*?\\\)|\\\[[^]*?\\\]|<[^>]+>/g, ' ');
    const page = explanationBlocks(id).filter((b) => /^(idea|try|rule|theory)/.test(b.where) && !/title/.test(b.where));
    const seen = (l) => { const s = new Set(); for (const b of page) markTerms(plain(l === 'en' ? b.text : by.get(b.of)?.[l] ?? ''), s, l); return s; };
    const en = seen('en');
    for (const l of LANGS) assert.deepEqual([...en].filter((i) => !seen(l).has(i)).map((i) => GLOSSARY[i].term), [], l);
  });
}

test('translated glossary terms belong to the glossary and stay short', () => {
  const names = new Set(GLOSSARY.map((g) => g.term));
  for (const [en, by] of Object.entries(TERMS)) {
    assert.ok(names.has(en), `${en} is not a glossary term`);
    for (const l of LANGS) {
      const g = by[l];
      assert.ok(g?.term && g.match?.length && /\.$/.test(g.def), `${en}: ${l}`);
      assert.ok(g.def.split(/\s+/).length <= 40, `${en}: ${l} is too long`);
      assert.ok(markTerms(g.term, new Set(), l).some((p) => typeof p === 'object'), `${en}: ${l} matches its own name`);
    }
  }
});

test('the page toolkit passes every block through the lookup', () => {
  const src = readFileSync(new URL('../js/lib/page.js', import.meta.url), 'utf8');
  for (const call of ['x(html)', 'x(s)', 'x(limits)', 'x(title)', 'x(c.q)', 'x(c.why)']) assert.ok(src.includes(call), call);
});

// Translated explanations: every block of a translated laboratory exists in German, French and
// Spanish, belongs to the current English text, and keeps its mathematics, links and placeholders.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { EXPLAINED, fingerprint } from '../js/lib/explain.js';
import { explanationBlocks, problems, LANGS } from '../scripts/explain.mjs';
import { GLOSSARY, markTerms } from '../js/lib/glossary.js';
import { TERMS } from '../js/locales/glossary.js';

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
  test(`${id}: every block is translated and current, with its formulas, links and glossary terms`, async () => {
    assert.deepEqual(await problems(id), []);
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
  for (const call of ['x(html)', 'x(html, vars)', 'x(s)', 'x(limits, vars)', 'x(title)', 'x(c.q)', 'x(c.why)']) assert.ok(src.includes(call), call);
});

test('every page of the sidebar has readable blocks', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const ready = [...app.match(/READY = new Set\(\[([^\]]*)\]/)[1].matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
  for (const id of ready.filter((i) => !['home', 'catalogue'].includes(i))) assert.ok(explanationBlocks(id).length >= 6, id);
});

// Translated explanations. The page toolkit passes every block of a laboratory's explanation (idea,
// things to try, rule of thumb, derivation, intuition check, tour steps, exercises) through x().
// js/locales/labs/<id>.js holds the translations as [{ of, de, fr, es }], where `of` is the
// fingerprint of the English block. When the English changes, the fingerprint no longer matches:
// the page shows the new English block, and test/explain.test.mjs fails until it is translated again.
//   node scripts/explain.mjs <id>   lists a laboratory's blocks, their fingerprints and what is missing
import { lang, fill } from './i18n.js';

// laboratories whose explanation is translated
export const EXPLAINED = new Set(['dof']);

// FNV-1a (32 bits) of the text with runs of white space collapsed, so re-indenting changes nothing
export function fingerprint(s) {
  let a = 0x811c9dc5;
  for (const c of new TextEncoder().encode(s.replace(/\s+/g, ' ').trim())) a = Math.imul(a ^ c, 0x01000193) >>> 0;
  return a.toString(16).padStart(8, '0');
}

let dict = new Map();
// Called by the router before a page mounts. Returns true when the page's explanation is translated.
export async function loadExplanation(id) {
  dict = new Map();
  if (lang === 'en' || !EXPLAINED.has(id)) return false;
  const { default: blocks } = await import(`../locales/labs/${id}.js`);
  dict = new Map(blocks.map((b) => [b.of, b[lang]]));
  return true;
}

// A block in the chosen language, or in English when it has no translation; {name} is filled from vars.
export const x = (s, vars) => fill((dict.size && dict.get(fingerprint(s))) || s, vars);

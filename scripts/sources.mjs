#!/usr/bin/env node
// Checks the DOIs of the catalogue's primary sources (js/lib/phenomena-sources.js) against
// Crossref's records: the DOI exists, and its first author, year, volume and title agree with the
// citation. Needs the network and is slow (one request at a time), so it is not part of `npm run check`.
//   node scripts/sources.mjs [text]   only entries whose name contains the text
import { execFileSync } from 'node:child_process';
import { SOURCES } from '../js/lib/phenomena-sources.js';

const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').toLowerCase().trim();
const want = (process.argv[2] || '').toLowerCase(), todo = new Map();
for (const [name, list] of Object.entries(SOURCES)) if (name.toLowerCase().includes(want)) for (const [cite, url] of list) if (url.startsWith('https://doi.org/')) todo.set(url.slice(16), [name, cite]);
let bad = 0;
for (const [doi, [name, cite]] of todo) {
  let r = null;
  for (let i = 0; i < 4 && !r; i++) {
    // curl follows the session's proxy settings, which fetch does not
    try { r = JSON.parse(execFileSync('curl', ['-s', '--max-time', '20', 'https://api.crossref.org/works/' + encodeURIComponent(doi)], { encoding: 'utf8' })).message; } catch { /* rate limited: wait and try again */ }
    await new Promise((f) => setTimeout(f, r ? 500 : 3000 * (i + 1)));
  }
  if (!r) { console.log(`?  ${doi} (${name}): no answer`); bad++; continue; }
  const c = plain(cite), wrong = [], years = ['issued', 'published-print', 'published-online'].map((k) => r[k]?.['date-parts']?.[0]?.[0]).filter(Boolean);
  const author = plain(r.author?.[0]?.family || '').split(' ').at(-1);
  // old journals number their articles in the title: “XXV. On copying …”
  const words = plain((r.title?.[0] || '').trim().replace(/^[IVXLC]+\.\s+/, '')).split(' ');
  // a title cut short with “…” is compared over its first words only
  const title = (cite.includes(' …”') ? words.slice(0, 8) : words).filter((w) => w.length > 3);
  if (author && !c.includes(author)) wrong.push(`author ${author}`);
  if (years.length && !years.some((y) => c.includes(String(y)))) wrong.push(`year ${years}`);
  if (r.volume && !c.split(' ').includes(plain(r.volume.replace(/^0+/, '')))) wrong.push(`volume ${r.volume}`);
  if (title.filter((w) => c.includes(w)).length < 0.8 * title.length) wrong.push(`title ${r.title[0]}`);
  if (wrong.length) bad++;
  console.log(`${wrong.length ? '✗' : '✓'}  ${doi} (${name})${wrong.length ? ': record has ' + wrong.join('; ') : ''}`);
}
console.log(`${todo.size - bad} of ${todo.size} DOIs agree with Crossref`);
process.exit(bad ? 1 : 0);

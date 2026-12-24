# Translating a laboratory's explanation

The interface is translated string by string (`js/locales/de.js`, `fr.js`, `es.js`). The longer texts of a laboratory (idea, things to try, rule of thumb, derivation, intuition check, tour, exercises) are translated block by block in `js/locales/labs/<id>.js`, each block tied to a fingerprint of its English text. When the English changes, the page shows the new English block and `npm test` fails until it is translated again.

## Steps

1. `node scripts/explain.mjs <id> --sheet > sheet.txt` writes the untranslated blocks.
2. Below each English block add `@de`, `@fr` and `@es`, each alone on a line and followed by its text. The English text may stay or go; the `@@ <fingerprint>` line must stay.
3. `node scripts/explain.mjs <id> --merge sheet.txt` writes `js/locales/labs/<id>.js`.
4. `node scripts/explain.mjs <id> --check` compares formulas, tags, links, placeholders and glossary terms with the English. Correct the sheet and merge again until it says `ok`.
5. For a new laboratory, add its id to `EXPLAINED` in `js/lib/explain.js` and run `node scripts/precache.mjs --write`.

## Meaning and tone

- Translate the meaning, sentence by sentence, into text that a native science writer would have written. Do not follow English word order, and do not add, drop or soften statements, numbers or conditions.
- The idea, the things to try and the intuition check are for readers with about nine years of schooling: short sentences, everyday words. The derivation is for physicists and engineers.
- Address: German "du", Spanish "tú", French "vous". In derivations prefer the impersonal form ("Setzt man …", "On pose …", "Se iguala …").
- No em dashes. Quotation marks: German „…“, French « … », Spanish «…». French has a normal space before `: ; ? ! %` and typographic apostrophes (’).
- Decimal commas everywhere: `f/1,8`, `0,55 µm`, and `2{,}44` inside mathematics. Thousands as in the English text, with a thin or normal space. ISO speeds, model names, catalogue numbers, version numbers and arXiv numbers keep their form.
- Names of people, telescopes, missions, products and glass types stay. Units stay.

## Terms

- Technical terms come from `js/locales/glossary.js`. Where the English page uses a glossary term, the translation must use the same term at least once, since readers can tap it for its definition.
- Names of controls, options, readouts, buttons and laboratories appear exactly as in the interface: look them up in `js/locales/<language>.js` by their English text.
- Settled words: sharp scharf/net/nítido; blur Unschärfe/flou/desenfoque; lens Objektiv/objectif/objetivo (photographic) and Linse/lentille/lente (one element); full frame Vollformat/plein format/formato completo; stop down abblenden/fermer/cerrar; exposure Belichtung/exposition/exposición; noise Rauschen/bruit/ruido; stop (exposure) Blendenstufe/cran/paso; star image Sternbild is a constellation, so use Bild des Sterns; laboratory Labor/laboratoire/laboratorio; page Seite/page/página.

## Formulas and markup

- `[[1]]`, `[[2]]` … stand for the displayed equations; keep each once, on its own line and in the same place. An equation written out in the sheet contains words: translate the words in `\text{…}` and leave the rest.
- Labels in subscripts (`_\text{max}`) and symbols such as `\mathrm{SNR}` or `\mathrm{DoF}` stay as in the English formula, because the live calculation shows the same symbols. Exception: `\mathrm{MTF}` is `\mathrm{FTM}` in French. In French running text write FTM, FEP (point-spread function), RSB (signal-to-noise ratio); German and Spanish keep MTF and PSF.
- Keep every inline formula `\( … \)`, exactly as it is apart from decimal commas, and every HTML tag, link target and class. Keep the order of paragraphs. Never use `$`.
- `{name}` stands for a value filled in by the page; keep it.

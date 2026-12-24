// Phenomena in the wild: real photographs, each explained and linked to the laboratories that
// simulate what it shows.
import { h } from '../lib/ui.js';
import { header } from '../lib/page.js';
import { x } from '../lib/explain.js';
import { t } from '../lib/i18n.js';
import { GALLERY } from '../lib/gallery.js';

export default function mount(root, meta) {
  root.append(header({ ...meta, lede: t('Real photographs in which the physics of this site is plain to see. Each one says what you are looking at, why it looks that way, and which laboratories let you reproduce it.'), domains: ['photo', 'space'] }));
  root.append(h('section.block.gallery', {}, ...GALLERY.map((g) => h('article.gcard', { id: 'g-' + g.id },
    h('figure', {}, h('img', { src: g.img, alt: x(g.alt), loading: 'lazy' }),
      h('figcaption', {}, `${g.credit} · ${g.licence} · `, h('a', { href: g.source, target: '_blank', rel: 'noopener' }, t('source')))),
    h('div.gtext', {},
      h('h2', {}, x(g.title)),
      h('div.gk', {}, t('What you see')), h('p', {}, x(g.see)),
      h('div.gk', {}, t('The physics')), h('p', {}, x(g.physics)),
      h('div.glabs', {}, ...g.labs.map(([href, label]) => h('a.btn', { href: '#/' + href }, x(label) + ' →')))),
  ))));
  return () => {};
}

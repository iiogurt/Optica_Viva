// Page scaffolding shared by every module.
import { h, prose, section, copyLink, download, allSettings, embedCode, withEmbed } from './ui.js';
import { t, N_ } from './i18n.js';
import { x } from './explain.js';

const TAG = { photo: N_('Photography'), video: N_('Cinematography'), space: N_('Astronomy & space') };

// The page's settings (every control, plus extra URL state) with the page, time and app version, as JSON.
export async function settingsJSON(meta) {
  let version = '';
  try { version = (await (await fetch('package.json')).json()).version; } catch { /* offline file or no server */ }
  const params = Object.fromEntries(new URLSearchParams(location.hash.split('?')[1] || ''));
  const id = location.hash.replace(/^#\/?/, '').split('?')[0] || 'home';
  return { app: 'Optica Viva', version, page: id, title: meta.title, saved: new Date().toISOString(), link: location.href, settings: { ...params, ...allSettings() } };
}
async function saveSettings(meta) {
  const j = await settingsJSON(meta);
  download(new Blob([JSON.stringify(j, null, 2) + '\n'], { type: 'application/json' }), `${j.page}-settings.json`);
}

// Comparison mode: two embedded copies of this laboratory side by side, both starting from the
// current settings and adjusted independently ("f/2 against f/8"). Closing removes both copies,
// with their workers.
// A native modal <dialog>: the browser keeps focus inside it and makes the page behind inert.
// Escape (also inside either copy) or Close removes it, and focus returns to the Compare button.
function compare(meta, opener) {
  const src = withEmbed(location.href, true);
  const esc = (e) => { if (e.key === 'Escape') { e.preventDefault?.(); close(); } };
  const frame = (label) => {
    const f = h('iframe', { src, title: t('{title}, copy {k}', { title: meta.title, k: label }), loading: 'eager' });
    f.addEventListener('load', () => { try { f.contentWindow.addEventListener('keydown', esc); } catch { /* not same-origin */ } });
    return f;
  };
  const A = frame('A'), B = frame('B');
  const copy = (from, to) => { try { to.src = withEmbed(from.contentWindow.location.href, true); } catch { to.src = src; } };
  let open = true;
  const close = () => { if (open) { open = false; overlay.close(); } };
  const closeBtn = h('button.btn', { type: 'button', onClick: close }, t('Close'));
  const overlay = h('dialog.compare-overlay', { 'aria-label': t('Compare: {title}', { title: meta.title }) },
    h('div.compare-bar', {},
      h('strong', {}, t('Compare: {title}', { title: meta.title })),
      h('span.note', {}, t('Two copies of this laboratory, each with its own settings.')),
      h('span.compare-gap'),
      h('button.btn', { type: 'button', onClick: () => copy(A, B) }, t('Copy A → B')),
      h('button.btn', { type: 'button', onClick: () => copy(B, A) }, t('Copy B → A')),
      closeBtn),
    h('div.compare-panes', {},
      h('div.compare-pane', {}, h('span.compare-label', {}, 'A'), A),
      h('div.compare-pane', {}, h('span.compare-label', {}, 'B'), B)));
  overlay.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  overlay.addEventListener('close', () => {
    open = false;
    overlay.remove(); document.removeEventListener('keydown', esc); document.body.classList.remove('comparing');
    if (opener?.isConnected) opener.focus();
  });
  document.body.append(overlay);
  document.body.classList.add('comparing');
  document.addEventListener('keydown', esc);
  overlay.showModal();
  closeBtn.focus();
}

// The page head: group, the fields the page serves, title and summary on the left; the page tools in
// one row on the right (they wrap below the title on narrow screens).
export function header(meta) {
  return h('header.mod-head', {},
    h('div.head-main', {},
      h('div.head-top', {}, h('div.eyebrow', {}, meta.group),
        h('div.tags.domains', {}, ...(meta.domains || []).map((d) => h('span.tag.' + d, {}, t(TAG[d] || d))))),
      h('h1', {}, meta.title),
      meta.lede ? h('p.lede', {}, meta.lede) : null),
    h('div.tags.tools', {},
      h('button.tag.share', { type: 'button', title: t('Copy a link to this page with the current settings'), onClick: (e) => copyLink(e.currentTarget.querySelector('span')),
        html: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 10a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg><span>' + t('Copy link') + '</span>' }),
      h('button.tag.share', { type: 'button', title: t('Save the current settings of this page as a JSON file'), onClick: () => saveSettings(meta) }, t('Save settings')),
      h('button.tag.share.compare-btn', { type: 'button', title: t('Open two copies of this laboratory side by side to compare two settings'), onClick: (e) => compare(meta, e.currentTarget) }, t('Compare')),
      h('button.tag.share.embed-code', { type: 'button', title: t('Copy HTML that embeds this laboratory, with its current settings, in a course page or blog'), onClick: (e) => copyLink(e.currentTarget, embedCode(location.href, meta.title), t('Embed code copied ✓')) }, t('Embed'))),
  );
}

// Standard lab: main column (stages) + sticky side column (controls, readouts, live calc).
// On phones the card holding the controls becomes a bottom sheet (see .ctl-sheet in CSS), shown only
// while its own lab is on screen. Opening it pins the lab's first picture to the top of the screen
// and fits the sheet below it, so the sliders and the picture they change are seen together.
export function lab(main, side, wide = false) {
  const mainEl = h('div.lab-main', {}, ...main);
  const card = side.find((n) => n.querySelector && n.querySelector('.controls'));
  if (card) {
    card.classList.add('ctl-sheet');
    const handle = h('button.sheet-handle', { type: 'button', 'aria-expanded': 'false' }, h('span', {}, t('⚙ Controls')), h('span.chev', { 'aria-hidden': 'true' }, '▲'));
    // the first picture is fixed to the top of the screen while the sheet is open; a placeholder
    // of its height keeps the page from jumping (placed again when the screen turns)
    const place = () => {
      const open = card.classList.contains('open');
      mainEl.querySelectorAll('.pin-hold').forEach((x) => x.remove());
      const pin = mainEl.querySelector('figure.stage');
      if (pin) { pin.classList.remove('pinned'); pin.style.removeProperty('left'); pin.style.removeProperty('width'); }
      card.style.removeProperty('--pin-h');
      if (!open || !pin || typeof matchMedia !== 'function' || !matchMedia('(max-width: 860px)').matches) return;
      const r = pin.getBoundingClientRect();
      pin.before(h('div.pin-hold', { style: { height: r.height + 'px' } }));
      Object.assign(pin.style, { left: r.left + 'px', width: r.width + 'px' });
      pin.classList.add('pinned');
      card.style.setProperty('--pin-h', Math.min(r.height, innerHeight * 0.6) + 'px');
    };
    handle.addEventListener('click', () => { handle.setAttribute('aria-expanded', String(card.classList.toggle('open'))); place(); });
    const onResize = () => { if (!card.isConnected) removeEventListener('resize', onResize); else if (card.classList.contains('open')) place(); };
    if (typeof addEventListener === 'function') addEventListener('resize', onResize);
    card.prepend(handle);
    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(([e]) => card.classList.toggle('in-view', e.isIntersecting), { rootMargin: '-35% 0px -35% 0px' }).observe(mainEl);
    } else card.classList.add('in-view');
  }
  return h('div.lab' + (wide ? '.wide-ctl' : ''), { 'data-rung': 'sim' }, mainEl, h('div.lab-side', {}, ...side));
}

// ── Explanation ladder ───────────────────────────────────────────────────────────────────
// A page reads from simple to exact: ① the idea in plain words (with things to try), the
// simulation, ② a rule of thumb that says where it stops working, ③ the full model, ④ references.
// Every rung is visible; ladder() adds the numbers and a strip to jump between them.
// The idea is kept short so the simulation starts on the first screen: the text on the left, and on
// the right the things to try, then the intuition check and the guided tours (added by the router).
// On very wide screens the whole section becomes a column beside the simulation (see CSS).
export function idea(html, tries = []) {
  return h('section.block.rung-idea', { 'data-rung': 'idea' },
    h('div.idea', {},
      h('div.idea-main', {}, h('h2', {}, t('The idea')), prose(x(html), 'idea-text')),
      h('div.idea-side', {},
        tries.length ? h('div.try', {}, h('div.calc-title', {}, t('Try it')), h('ol', {}, ...tries.map((s) => h('li', { html: x(s) })))) : null)));
}

export function rule(html, limits, vars) {
  return h('section.block.rung-rule', { 'data-rung': 'rule' }, h('h2', {}, t('Rule of thumb')),
    prose(x(html, vars) + (limits ? `<div class="callout blue"><strong>${t('Where it stops working.')}</strong> ${x(limits, vars)}</div>` : '')));
}

export function theory(title, html, vars) {
  const el = section(x(title), prose(x(html, vars)));
  el.dataset.rung = 'full';
  return el;
}

export function references(items) {
  const el = section(t('References'), h('ol.refs', {}, ...items.map((r) => h('li', { html: r }))));
  el.dataset.rung = 'refs';
  return el;
}

const RUNGS = { idea: N_('The idea'), sim: N_('Simulation'), rule: N_('Rule of thumb'), full: N_('Full model'), refs: N_('References') };
// Numbers the rungs and inserts the jump strip under the header. Returns a cleanup function.
export function ladder(page) {
  const seen = new Set();
  const rungs = [...page.querySelectorAll('[data-rung]')].filter((el) => !seen.has(el.dataset.rung) && seen.add(el.dataset.rung));
  if (!rungs.some((el) => el.dataset.rung === 'idea')) return () => {};
  let n = 0;
  const items = rungs.map((el) => {
    const k = el.dataset.rung, num = k === 'sim' ? null : String(++n);
    const h2 = el.querySelector(':scope > h2, :scope > .idea > .idea-main > h2');
    if (num && h2) h2.prepend(h('span.rung-n', { 'aria-hidden': 'true' }, num));
    const b = h('button', { type: 'button', onClick: () => el.scrollIntoView({ behavior: 'smooth', block: 'start' }) },
      num ? h('span.rung-n', { 'aria-hidden': 'true' }, num) : h('span.rung-n.sim', { 'aria-hidden': 'true' }, '▶'), t(RUNGS[k]));
    return { el, b };
  });
  const nav = h('nav.ladder', { 'aria-label': t('From the simple idea to the full model') },
    h('span.ladder-k', {}, t('Simple → exact')), ...items.map((i) => i.b));
  page.querySelector('.mod-head')?.after(nav);
  if (typeof IntersectionObserver !== 'function') return () => {};
  const vis = new Map();
  const io = new IntersectionObserver((es) => {
    for (const e of es) vis.set(e.target, e.isIntersecting);
    const cur = items.find((i) => vis.get(i.el));
    for (const i of items) i.b.classList.toggle('on', i === cur);
  }, { rootMargin: '-20% 0px -55% 0px' });
  for (const i of items) io.observe(i.el);
  return () => io.disconnect();
}

// Live-calculation card: returns {el, set(tex)}
import { setTex } from './ui.js';
// say(html) puts the result in plain words above the equations.
// The equations are typeset 80 ms after the last set(): KaTeX costs tens of milliseconds per set,
// so while a slider is dragged only the sentence updates, and the equations follow when it pauses.
export function liveCalc(title = N_('Live calculation')) {
  const words = h('p.calc-say'), body = h('div');
  const el = h('div.card.calc', {}, h('div.calc-title', {}, t(title)), words, body);
  let src = null, timer = 0;
  const set = (s) => { src = s; clearTimeout(timer); timer = setTimeout(() => setTex(body, src, true), 80); };
  return { el, set, say: (html) => { words.innerHTML = html; } };
}

// ── Missions ─────────────────────────────────────────────────────────────────────────────
// One step of a mission: the answer first, then why, the formula it comes from and the
// laboratory that explores it. Returns {el, set({answer, why, tex})}.
export function missionStep(n, title, lab, labTitle) {
  const answer = h('div.mstep-answer'), why = h('p.mstep-why'), eq = h('div.mstep-eq');
  const el = h('section.mstep', {}, h('div.mstep-head', {}, h('span.mstep-n', { 'aria-hidden': 'true' }, String(n)), h('h3', {}, title)),
    answer, why, eq, lab ? h('a.mstep-lab', { href: '#/' + lab }, t('Explore: {lab} →', { lab: t(labTitle) })) : null);
  return { el, set: ({ answer: a, why: w, tex: t }) => { answer.innerHTML = a; why.innerHTML = w; if (t) setTex(eq, t, true); else eq.replaceChildren(); } };
}

// Misconception check: a question answered before the explanation is shown. Placed beside the
// idea on laboratories listed in misconceptions.js.
export function misconception(page, id, checks) {
  const c = checks[id];
  const idea = page.querySelector('.rung-idea');
  if (!c || !idea) return;
  const why = h('p.check-why'), list = h('div.check-options');
  c.options.forEach((o, i) => list.append(h('button.check-option', { type: 'button', onClick: (e) => {
    list.querySelectorAll('button').forEach((b, j) => { b.disabled = true; b.classList.toggle('right', j === c.answer); });
    if (i !== c.answer) e.currentTarget.classList.add('wrong');
    why.innerHTML = `<strong>${i === c.answer ? t('Right.') : t('Not quite.')}</strong> ` + x(c.why);
  } }, x(o))));
  // folded: the question shows, the options open on demand, so the simulation stays on the first screen
  const box = h('details.check', {},
    h('summary', {}, h('span.check-k', {}, t('Check your intuition')), h('span.check-q', {}, x(c.q))), list, why);
  (idea.querySelector('.idea-side') || idea).append(box);
}

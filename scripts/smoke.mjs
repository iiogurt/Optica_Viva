#!/usr/bin/env node
// Load every page in real-time headless Chrome. Fails on uncaught errors, console errors,
// error panels, or a laboratory that never produced results (empty readouts). Also checks
// that a shared URL restores its controls. Runs against the deployable site (scripts/site.mjs),
// assembled into a temporary directory, so it tests what GitHub Pages serves. Usage: npm run smoke
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { launch, serve, sleep } from './lib/browser.mjs';
import { assemble, verify } from './site.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ids = [...readFileSync(resolve(ROOT, 'js/app.js'), 'utf8').matchAll(/\{ id: '([a-z0-9-]+)'/g)].map((m) => m[1]);
const SETTLE = 1200; // ms each page is watched at least (it was a fixed 2.5 s)
// open a page and wait until `sel` is in it (at most 15 s), then `after` ms more; returns its errors
async function open(url, sel, after = 300) {
  await page.goto(url, 300);
  for (let k = 0; k < 75 && !(await page.eval(`!!document.querySelector(${JSON.stringify(sel)})`)); k++) await sleep(200);
  await sleep(after);
  return page.errors();
}
const REFERENCE = new Set(['home', 'foundations', 'catalogue', 'gallery']); // pages without readouts
const DIST = assemble(mkdtempSync(join(tmpdir(), 'optica-site-')));
const incomplete = verify(DIST);
if (incomplete.length) { console.error(incomplete.map((p) => `✗ site: ${p}`).join('\n')); rmSync(DIST, { recursive: true, force: true }); process.exit(1); }
const site = await serve(DIST);
// a fake camera (a moving test pattern) with permission granted, for the live-camera check, and
// WebGPU on SwiftShader (a CPU implementation: correct, not fast) for the GPU checks
const page = await launch({ flags: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader'] });
let failed = 0;
const probe = `(() => ({
  alert: document.querySelectorAll('[role=alert]').length,
  // laboratories show readouts; missions show the answers of their steps
  readouts: document.querySelectorAll('dl.readouts dd').length + [...document.querySelectorAll('.mstep-answer')].filter((d) => d.textContent.trim()).length,
  emptyReadouts: [...document.querySelectorAll('dl.readouts dd')].filter((d) => d.textContent.trim() === '…').length,
  // equations that scroll sideways can be reached with the keyboard (#204)
  mathScroll: [...document.querySelectorAll('.calc, .katex-display, .entry-body .eq, .mstep-eq, .table-scroll')].filter((el) => { const ox = getComputedStyle(el).overflowX; return (ox === 'auto' || ox === 'scroll') && el.scrollWidth > el.clientWidth + 1 && el.querySelector('.katex, table') && el.tabIndex < 0 && !el.querySelector('[tabindex="0"]'); }).length,
  // every drawing has its own accessible name, not just "Chart", and none repeats on the page (#205)
  charts: (() => { const n = [...document.querySelectorAll('canvas[role=img]')].map((c) => c.getAttribute('aria-label')); return { generic: n.filter((x) => !x || x === 'Chart').length, dup: n.length - new Set(n).size }; })(),
  // KaTeX renders unknown commands as a red box instead of throwing (throwOnError: false)
  tex: [...document.querySelectorAll('.katex-error')].map((e) => (e.title || e.textContent).slice(0, 90)),
  // readouts must stay native description lists: dt/dd pairs only, no role overriding the dl (#200)
  dl: [...document.querySelectorAll('dl')].filter((d) => d.hasAttribute('role') || [...d.children].some((c) => !['DT', 'DD', 'DIV'].includes(c.tagName))).length,
  // every slider announces its physical value and unit, the same text as its visible output (#201)
  sliders: [...document.querySelectorAll('input[type=range]')].filter((i) => { const o = i.closest('label')?.querySelector('output'); return o && i.getAttribute('aria-valuetext') !== o.textContent; }).length,
  // links in running text carry an underline, not colour alone (#203)
  bareLinks: [...document.querySelectorAll('main a[href]')].filter((a) => a.closest('p, li, dd, td, figcaption, .note, .callout') && !a.closest('nav') && getComputedStyle(a).display === 'inline' && !a.className && a.textContent.trim() && !getComputedStyle(a).textDecorationLine.includes('underline')).map((a) => a.textContent.trim().slice(0, 30)),
}))()`;
try {
  for (const id of ids) {
    // poll instead of a fixed wait: worker-backed labs can need several seconds on a cold CI runner;
    // every page is watched for at least SETTLE ms, and errors count until the checks are done
    const t0 = Date.now();
    await page.goto(site.url + '#/' + (id === 'home' ? '' : id), 400);
    let s = await page.eval(probe);
    for (let t = 0; t < 110 && !REFERENCE.has(id) && !s.alert && s.readouts === 0; t++) { await sleep(200); s = await page.eval(probe); }
    if (Date.now() - t0 < SETTLE) { await sleep(SETTLE - (Date.now() - t0)); s = await page.eval(probe); }
    const problems = page.errors();
    if (s.alert) problems.push('error panel shown');
    if (!REFERENCE.has(id) && s.readouts === 0) problems.push('no results rendered');
    if (s.mathScroll) { await sleep(1500); s.mathScroll = (await page.eval(probe)).mathScroll; } // busy pages check a frame later
    if (s.mathScroll) problems.push(`${s.mathScroll} scrolling equations not reachable by keyboard`);
    if (s.charts.generic || s.charts.dup) { await sleep(2500); s.charts = (await page.eval(probe)).charts; } // charts drawn late
    if (s.charts.generic) problems.push(`${s.charts.generic} drawings named only "Chart"`);
    if (s.charts.dup) problems.push(`${s.charts.dup} drawings sharing a name`);
    if (s.tex.length) problems.push('TeX errors: ' + s.tex.join(' | '));
    if (s.dl) problems.push(`${s.dl} description lists without dt/dd semantics`);
    if (s.sliders) problems.push(`${s.sliders} sliders without their value as aria-valuetext`);
    if (s.bareLinks.length) problems.push('links without underline: ' + s.bareLinks.join(' | '));
    console.log(`${problems.length ? '✗' : '✓'} ${id}${problems.length ? '  ' + problems.join(' | ').slice(0, 300) : ''}`);
    if (problems.length) failed++;
  }
  // 3-D views: WebGL 2 starts (SwiftShader in headless Chromium) and the ray tracer's scene is drawn
  {
    await page.goto(site.url + '#/raytracer', 1000);
    const drawn = `!!document.querySelector('figure.v3d canvas') && !document.querySelector('.v3d-none')`;
    let r = await page.eval(drawn);
    for (let k = 0; k < 25 && !r; k++) { await sleep(200); r = await page.eval(drawn); }
    await sleep(1000);
    r = await page.eval(drawn);
    const errors = page.errors();
    console.log(`${r && !errors.length ? '✓' : '✗'} 3-D view (WebGL 2)${errors.length ? '  ' + errors.join(' | ').slice(0, 300) : ''}`);
    if (!r || errors.length) failed++;
  }
  // shareable state: a URL with parameters must restore the controls
  await page.goto(site.url + '#/psf?preset=hubble&band=white', 4000);
  const ok = await page.eval(`document.querySelector('.controls select').value === 'hubble' && [...document.querySelectorAll('.seg button')].some((b) => b.classList.contains('on') && /White/.test(b.textContent))`);
  console.log(`${ok ? '✓' : '✗'} URL state restores controls`);
  if (!ok) failed++;
  // embed mode: no sidebar, results still render, and the page's own settings survive in the link
  {
    const errors = await page.goto(site.url + '#/dof?N=4&embed=1', 3000);
    const r = await page.eval(`(() => getComputedStyle(document.querySelector('.sidebar')).display === 'none' && document.querySelectorAll('dl.readouts dd').length > 0 && /N=4/.test(location.hash) && /embed=1/.test(location.hash))()`);
    console.log(`${r && !errors.length ? '✓' : '✗'} embed mode${errors.length ? '  ' + errors.join(' | ').slice(0, 300) : ''}`);
    if (!r || errors.length) failed++;
  }
  // live camera on the rolling-shutter, sampling, seeing and bokeh pages: starts, feeds the views, stops
  for (const camPage of ['motion', 'sampling', 'seeing', 'bokeh']) {
    const errors = await page.goto(site.url + '#/' + camPage, 3000);
    const r = await page.eval(`(async () => {
      const b = [...document.querySelectorAll('button')].find((x) => x.textContent === 'Use my camera');
      if (!b) return 'no camera button';
      b.click();
      await new Promise((res) => setTimeout(res, 2500));
      const ok = b.textContent === 'Stop camera';
      b.click();
      return ok ? '' : 'camera did not start: ' + document.querySelector('[role=status]').textContent;
    })()`);
    const problems = [...errors, ...(r ? [r] : [])];
    console.log(`${problems.length ? '✗' : '✓'} live camera (${camPage})${problems.length ? '  ' + problems.join(' | ').slice(0, 300) : ''}`);
    if (problems.length) failed++;
  }
  // security: a prescription file with HTML in a glass name must show a text error and run nothing (#188)
  {
    const errors = await page.goto(site.url + '#/raytracer', 3000);
    const r = await page.eval(`(async () => {
      const bad = { name: 'audit', epd: 10, field: 5, surfaces: [{ R: 50, t: 5, glass: '<img src=x onerror="window.__xss=1">', stop: true }, { R: -50, t: 40, glass: 'air' }] };
      const input = document.querySelector('input[type=file][accept*="json"]') || document.querySelector('input[type=file]');
      const dt = new DataTransfer(); dt.items.add(new File([JSON.stringify(bad)], 'bad.json', { type: 'application/json' }));
      input.files = dt.files; input.dispatchEvent(new Event('change'));
      await new Promise((res) => setTimeout(res, 800));
      const imgs = [...document.querySelectorAll('main img')].filter((i) => i.getAttribute('src') === 'x').length;
      const shown = document.body.textContent.includes('unknown glass');
      return window.__xss ? 'script ran' : imgs ? 'img injected' : shown ? '' : 'no readable error';
    })()`);
    const problems = [...errors, ...(r ? [r] : [])];
    console.log(`${problems.length ? '✗' : '✓'} lens import is safe${problems.length ? '  ' + problems.join(' | ').slice(0, 300) : ''}`);
    if (problems.length) failed++;
  }
  // comparison mode: two embedded copies of the page with its settings, in a modal dialog that keeps
  // the keyboard inside it; Escape and Close return focus to the Compare button (#202)
  {
    const errors = await page.goto(site.url + '#/dof?N=4', 3000);
    const press = async (key, shift = false) => {
      const code = { Tab: 9, Escape: 27, Enter: 13 }[key];
      for (const type of ['keyDown', 'keyUp']) await page.cdp('Input.dispatchKeyEvent', { type, key, code: key, windowsVirtualKeyCode: code, modifiers: shift ? 8 : 0, ...(key === 'Enter' && type === 'keyDown' ? { text: '\r' } : {}) });
      await sleep(120);
    };
    // where the focus is: inside the dialog, on the Compare button, or elsewhere in the page
    const where = () => page.eval(`(() => { const a = document.activeElement; if (a?.closest('dialog.compare-overlay')) return 'dialog'; if (a?.classList.contains('compare-btn')) return 'opener'; return a === document.body || !a ? 'body' : 'page:' + a.tagName; })()`);
    const problems = [...errors];
    for (let k = 0; k < 30 && !(await page.eval(`!!document.querySelector('.compare-btn')`)); k++) await sleep(500);
    await page.eval(`document.querySelector('.compare-btn').focus()`);
    await press('Enter');
    await sleep(500);
    const frames = await page.eval(`[...document.querySelectorAll('.compare-overlay iframe')].filter((x) => /embed=1/.test(x.src) && /N=4/.test(x.src)).length`);
    if (frames !== 2) problems.push(`${frames} copies`);
    if ((await where()) !== 'dialog') problems.push('focus not in the dialog on opening');
    for (const shift of [true, false]) for (let i = 0; i < 10; i++) { await press('Tab', shift); const w = await where(); if (w.startsWith('page')) { problems.push(`${shift ? 'Shift+' : ''}Tab left the dialog (${w})`); break; } }
    await page.eval(`document.querySelector('dialog.compare-overlay button')?.focus()`);
    await press('Escape');
    if (await page.eval(`!!document.querySelector('.compare-overlay')`)) problems.push('Escape did not close');
    if ((await where()) !== 'opener') problems.push('focus not returned after Escape');
    await page.eval(`document.querySelector('.compare-btn').click()`);
    await sleep(300);
    await page.eval(`[...document.querySelectorAll('.compare-overlay button')].find((b) => b.textContent === 'Close')?.click()`);
    if ((await where()) !== 'opener' || (await page.eval(`!!document.querySelector('.compare-overlay')`))) problems.push('Close did not close and return focus');
    console.log(`${problems.length ? '✗' : '✓'} comparison mode${problems.length ? '  ' + problems.join(' | ').slice(0, 300) : ''}`);
    if (problems.length) failed++;
  }
  // sliders announce physical values: restored from the URL, then after Arrow, End and Home (#201)
  {
    const errors = await page.goto(site.url + '#/dof?f=50', 2500);
    for (let k = 0; k < 30 && !(await page.eval(`!!document.querySelector('input[type=range][aria-label="Focal length"]')`)); k++) await sleep(500);
    const read = () => page.eval(`(() => { const i = document.querySelector('input[type=range][aria-label="Focal length"]'); return { v: i.getAttribute('aria-valuetext'), o: i.closest('label').querySelector('output').textContent }; })()`);
    const key = async (k) => {
      await page.eval(`document.querySelector('input[type=range][aria-label="Focal length"]').focus()`);
      for (const type of ['keyDown', 'keyUp']) await page.cdp('Input.dispatchKeyEvent', { type, key: k, code: k, windowsVirtualKeyCode: { ArrowRight: 39, End: 35, Home: 36 }[k] });
      await sleep(150);
      return read();
    };
    const seen = [await read(), await key('ArrowRight'), await key('End'), await key('Home')];
    const ok = seen[0].v === '50 mm' && seen.every((x) => x.v && x.v === x.o) && new Set(seen.map((x) => x.v)).size === 4;
    console.log(`${ok && !errors.length ? '✓' : '✗'} slider values announced (${seen.map((x) => x.v).join(' → ')})`);
    if (!ok || errors.length) failed++;
  }
  // on a phone-sized screen, wide equations scroll and are keyboard-reachable (#204)
  {
    await page.size(375, 812);
    let focusable = 0, bad = 0;
    for (const id of ['mission-jupiter', 'raytracer', 'foundations']) {
      await page.goto(site.url + '#/' + id, 3500);
      await sleep(800);
      let r = await page.eval(probe);
      if (r.mathScroll) { await sleep(1500); r = await page.eval(probe); }
      bad += r.mathScroll;
      focusable += await page.eval(`document.querySelectorAll('[data-scrolls][tabindex="0"]').length`);
    }
    await page.size(1440, 1200);
    console.log(`${!bad ? '✓' : '✗'} scrolling equations at 375 px (${focusable} focusable, ${bad} unreachable)`);
    if (bad) failed++;
  }
  // reduced motion: the FDTD waves start still (one computed frame, no stepping) until Run (#207)
  {
    await page.cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    const errors = await page.goto(site.url + '#/waves?gpu=0', 2500);
    const steps = () => page.eval(`+(document.querySelector('p.note[role=status]')?.textContent.match(/(\\d+) time steps/)?.[1] || 0)`);
    let s0 = 0;
    for (let k = 0; k < 40 && !(s0 = await steps()); k++) await sleep(500);
    await sleep(2000);
    const s1 = await steps(), label = await page.eval(`[...document.querySelectorAll('button')].find((b) => /^(Run|Pause)$/.test(b.textContent))?.textContent`);
    await page.eval(`[...document.querySelectorAll('button')].find((b) => b.textContent === 'Run')?.click()`);
    await sleep(2500);
    const s2 = await steps();
    await page.cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
    await page.goto(site.url + '#/', 1000);
    const ok = s0 > 0 && s1 === s0 && label === 'Run' && s2 > s1 && !errors.length && !page.errors().length;
    console.log(`${ok ? '✓' : '✗'} reduced motion: waves still at ${s0} steps, then running (${s2}) after Run${errors.length ? '  ' + errors.join(' | ') : ''}`);
    if (!ok) failed++;
  }
  // the GPU path (js/lib/fdtdgpu.js): the same FDTD fields as the CPU's step() within single-precision
  // tolerance, and the waves page running on the GPU
  {
    await page.goto(site.url + '#/', 800);
    const r = await page.eval(`(async () => {
      const { gpuDevice } = await import('./js/lib/gpu.js');
      const { gpuSim } = await import('./js/lib/fdtdgpu.js');
      const { makeSim, step } = await import('./js/lib/fdtd.js');
      const dev = await gpuDevice();
      if (!dev) return { err: 'no WebGPU adapter' };
      const out = [];
      for (const [scene, source] of [['double', 'plane'], ['lens', 'point']]) {
        const o = { nx: 160, ny: 110, lam: 10, x0: 50, scene, source, p: { w: 15, d: 40, n: 1.5, f: 60, tilt: 30 } };
        const cpu = makeSim(o), g = gpuSim(dev, makeSim(o));
        step(cpu, 900);
        const f = await g.step(900, true);
        g.destroy();
        let mE = 0, dE = 0, mI = 0, dI = 0;
        for (let k = 0; k < cpu.Ez.length; k++) { mE = Math.max(mE, Math.abs(cpu.Ez[k])); dE = Math.max(dE, Math.abs(cpu.Ez[k] - f.ez[k])); mI = Math.max(mI, cpu.I[k]); dI = Math.max(dI, Math.abs(cpu.I[k] - f.I[k])); }
        out.push({ scene, dE: dE / mE, dI: dI / mI, same: cpu.nI === f.nI && cpu.t === f.t });
      }
      return { out };
    })()`);
    const bad = r.err || r.out.filter((q) => !(q.dE < 1e-5 && q.dI < 1e-5 && q.same)).map((q) => `${q.scene}: ΔE ${q.dE.toExponential(1)}, ΔI ${q.dI.toExponential(1)}`).join(' | ');
    console.log(`${bad ? '✗' : '✓'} GPU FDTD matches the CPU${bad ? '  ' + bad : r.out.map((q) => `  ${q.scene} ${q.dE.toExponential(1)}`).join('')}`);
    if (bad) failed++;
    // the black-hole picture (js/lib/bhgpu.js) against diskImage
    const bh = await page.eval(`(async () => {
      const { gpuDevice } = await import('./js/lib/gpu.js');
      const { gpuDisk } = await import('./js/lib/bhgpu.js');
      const { orbitTable, diskImage } = await import('./js/lib/blackhole.js');
      const dev = await gpuDevice(); if (!dev) return 'no WebGPU adapter';
      const table = orbitTable(), g = gpuDisk(dev, table), bad = [];
      for (const [incl, ss, maxOrder] of [[0.3, 1, 3], [1.4, 2, 2]]) {
        const o = { N: 160, fov: 25, incl, rOut: 20, maxOrder, ss }, cpu = diskImage({ ...o, table }), gp = await g.render(o);
        let s = 0, d = 0;
        for (let k = 0; k < cpu.length; k++) { s += cpu[k]; d += Math.abs(cpu[k] - gp[k]); }
        if (!(d / s < 1e-4)) bad.push('incl ' + incl + ': L1 ' + (d / s).toExponential(1));
      }
      g.destroy();
      return bad.join(' | ');
    })()`);
    console.log(`${bh ? '✗' : '✓'} GPU black-hole image matches diskImage${bh ? '  ' + bh : ''}`);
    if (bh) failed++;
    // the lensed image plane (js/lib/lensgpu.js) against lensRows, byte by byte
    const le = await page.eval(`(async () => {
      const { gpuDevice } = await import('./js/lib/gpu.js');
      const { gpuLens } = await import('./js/lib/lensgpu.js');
      const { lensRows } = await import('./js/lib/lensing.js');
      const dev = await gpuDevice(); if (!dev) return 'no WebGPU adapter';
      const g = gpuLens(dev), bad = [];
      for (const P of [{ model: 'sie', b: 1.2, q: 0.7, pa: 0.5, gamma: 0.05, gpa: 1.7 }, { model: 'point', b: 1, q: 1, pa: 0, gamma: 0, gpa: 0 }, { model: 'sis', b: 1.1, q: 1, pa: 0, gamma: 0, gpa: 0 }]) {
        const o = { P, src: [0.1, -0.05], R: 0.6, light: true, N: 160, ss: 2 }, cpu = lensRows(o, 0, 160), gp = await g.render(o);
        // near the critical curves the magnification amplifies 32-bit rounding, and the source's
        // knots switch on at a threshold: a few pixels there may differ, none elsewhere
        let off = 0; for (let k = 0; k < cpu.length; k++) if (Math.abs(cpu[k] - gp[k]) > 2) off++;
        if (off > 5e-4 * cpu.length) bad.push(P.model + ': ' + off + ' bytes off by more than 2 levels');
      }
      g.destroy();
      return bad.join(' | ');
    })()`);
    console.log(`${le ? '✗' : '✓'} GPU lensed image matches lensRows${le ? '  ' + le : ''}`);
    if (le) failed++;
    await page.goto(site.url + '#/waves', 1000);
    const on = `[...document.querySelectorAll('dl.readouts dd')].some((d) => d.textContent === 'the GPU (WebGPU)')`;
    const steps = () => page.eval(`+(document.querySelector('p.note[role=status]')?.textContent.match(/(\\d+) time steps/)?.[1] || 0)`);
    let gpu = false;
    for (let k = 0; k < 40 && !(gpu = await page.eval(on)); k++) await sleep(250);
    const a = await steps();
    await sleep(3000);
    const b = await steps(), errors = page.errors(), ok = gpu && b > a && !errors.length;
    console.log(`${ok ? '✓' : '✗'} waves on the GPU (${a} → ${b} steps)${gpu ? '' : '  not on the GPU'}${errors.length ? '  ' + errors.join(' | ').slice(0, 300) : ''}`);
    if (!ok) failed++;
  }
  // phones and 400 % zoom: pages reflow without sideways panning; only wide equations, tables and
  // charts scroll inside their own boxes (#199). Mounted at desktop width, then resized.
  {
    const wide = [];
    for (const id of ['raytracer', 'fieldpsf', 'zernike', 'waves', 'foundations', 'panorama', 'dof', 'catalogue']) {
      await page.size(1440, 1200);
      await open(site.url + '#/' + id, id === 'catalogue' || id === 'foundations' ? 'main h1' : 'dl.readouts dd', 800);
      for (const w of [375, 320]) {
        await page.size(w, 812);
        await sleep(700);
        const sw = await page.eval(`document.documentElement.scrollWidth`);
        if (sw > w + 3) wide.push(`${id} ${sw}px at ${w}`);
      }
    }
    await page.size(1440, 1200);
    console.log(`${wide.length ? '✗' : '✓'} no page-wide overflow at 375 and 320 px${wide.length ? '  ' + wide.join(' | ') : ''}`);
    if (wide.length) failed++;
  }
  // printing a catalogue group (print or save as PDF): every entry opened with its equation, no site
  // chrome, dark text on white
  {
    await open(site.url + '#/catalogue?g=geometrical-image-formation', '.entry', 500);
    await page.cdp('Emulation.setEmulatedMedia', { media: 'print' });
    const r = await page.eval(`(() => {
      window.dispatchEvent(new Event('beforeprint'));
      const es = [...document.querySelectorAll('.entry')], shown = es.filter((e) => e.querySelector('.entry-body').offsetHeight > 0 && e.querySelector('.entry-body .katex'));
      return { n: es.length, shown: shown.length, sidebar: getComputedStyle(document.querySelector('.sidebar')).display, bg: getComputedStyle(document.body).backgroundColor, nav: getComputedStyle(document.querySelector('.cat-nav')).display };
    })()`);
    await page.cdp('Emulation.setEmulatedMedia', { media: '' });
    const ok = r.n > 10 && r.shown === r.n && r.sidebar === 'none' && r.nav === 'none' && r.bg === 'rgb(255, 255, 255)' && !page.errors().length;
    console.log(`${ok ? '✓' : '✗'} catalogue print: ${r.shown}/${r.n} entries opened, chrome hidden, white paper${ok ? '' : '  ' + JSON.stringify(r)}`);
    if (!ok) failed++;
  }
  // the simulation starts on the first screen: beside the idea on wide screens, under a short idea otherwise
  {
    const bad = [];
    const at = `(() => { const r = (q) => document.querySelector(q)?.getBoundingClientRect(); const l = r('.lab'), i = r('.rung-idea'); return l && i ? { top: Math.round(l.top + scrollY), beside: i.right <= l.left && Math.abs(i.top - l.top) < 40 } : null; })()`;
    for (const id of ['psf', 'dof', 'flare', 'blackhole']) {
      for (const [w, h, max, beside] of [[1920, 1080, 260, true], [1440, 900, 600, false]]) {
        await page.size(w, h);
        await open(site.url + '#/' + id, '.lab', 500);
        const r = await page.eval(at);
        if (!r || r.top > max || r.beside !== beside) bad.push(`${id} at ${w}: ${JSON.stringify(r)}`);
      }
    }
    await page.size(1440, 1200);
    console.log(`${bad.length ? '✗' : '✓'} the simulation starts on the first screen at 1920 and 1440 px${bad.length ? '  ' + bad.join(' | ') : ''}`);
    if (bad.length) failed++;
  }
  // phones: opening the controls sheet pins the lab's first picture to the top of the screen, above
  // the sheet, and it stays there when the page scrolls; closing it puts the picture back
  {
    const bad = [];
    await page.size(390, 844);
    for (const id of ['psf', 'blackhole', 'dof']) {
      await open(site.url + '#/' + id, '.sheet-handle', 800);
      const r = await page.eval(`(async () => {
        const wait = (ms) => new Promise((res) => setTimeout(res, ms));
        document.querySelector('.lab').scrollIntoView(); await wait(400);
        document.querySelector('.sheet-handle').click(); await wait(500);
        scrollBy(0, 700); await wait(400);
        const p = document.querySelector('.lab-main figure.stage').getBoundingClientRect(), s = document.querySelector('.ctl-sheet').getBoundingClientRect();
        const pinned = Math.abs(p.top) < 2 && p.bottom <= s.top + 2 && p.height > 120;
        document.querySelector('.sheet-handle').click(); await wait(300);
        const back = !document.querySelector('.pinned, .pin-hold');
        return pinned && back ? '' : JSON.stringify({ pin: [Math.round(p.top), Math.round(p.bottom)], sheet: Math.round(s.top), back });
      })()`);
      if (r) bad.push(`${id} ${r}`);
    }
    await page.size(1440, 1200);
    console.log(`${bad.length ? '✗' : '✓'} phones: the picture stays above the open controls sheet${bad.length ? '  ' + bad.join(' | ') : ''}`);
    if (bad.length) failed++;
  }
  // guided tours: each one starts from its link and plays to the end; every select it sets must hold the value
  const { TOURS } = await import('../js/lib/tours.js');
  for (const t of TOURS) {
    const errors = await open(site.url + `#/${t.lab}?tour=${t.id}`, '.tour', 500); // polled: a slow first load
    const r = await page.eval(`(async () => {
      const bad = [];
      for (let i = 0; i < ${t.steps.length}; i++) {
        if (!document.querySelector('.tour')) return 'tour did not start';
        for (const s of document.querySelectorAll('.controls select')) if (s.value === '') bad.push(s.closest('label').textContent.slice(0, 30));
        document.querySelector('.tour .tour-btn.primary').click();
        await new Promise((res) => setTimeout(res, 250));
      }
      const tex = [...document.querySelectorAll('.katex-error')].map((e) => e.title.slice(0, 90));
      return document.querySelector('.tour') ? 'tour did not finish' : [...bad, ...tex.map((x) => 'TeX error: ' + x)].join(', ');
    })()`);
    const problems = [...errors, ...page.errors().slice(errors.length), ...(r ? [r] : [])];
    console.log(`${problems.length ? '✗' : '✓'} tour ${t.id}${problems.length ? '  ' + problems.join(' | ').slice(0, 300) : ''}`);
    if (problems.length) failed++;
  }
  // exercises: each one's solution shows and "Set it up in the lab" moves real controls
  const { EXERCISES } = await import('../js/lib/exercises.js');
  for (const [lab, list] of Object.entries(EXERCISES)) {
    const errors = await open(site.url + '#/' + lab, '.ex', 500);
    const r = await page.eval(`(async () => {
      const cards = document.querySelectorAll('.ex');
      if (cards.length !== ${list.length}) return 'exercises missing';
      for (const e of cards) {
        for (const b of e.querySelectorAll('button')) if (/Show solution|Set it up/.test(b.textContent) && !b.hidden) b.click();
        if (!e.querySelector('.ex-sol').textContent) return 'no solution';
        await new Promise((res) => setTimeout(res, 300));
      }
      return '';
    })()`);
    const problems = [...errors, ...page.errors().slice(errors.length), ...(r ? [r] : [])];
    console.log(`${problems.length ? '✗' : '✓'} exercises ${lab}${problems.length ? '  ' + problems.join(' | ').slice(0, 300) : ''}`);
    if (problems.length) failed++;
  }
  // the deployed files: gallery photographs load, saved settings carry the app's version, the
  // service worker registers
  {
    const errors = await page.goto(site.url + '#/gallery', 2500);
    const version = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf8')).version;
    for (let t = 0; t < 30 && !(await page.eval(`document.querySelectorAll('figure img').length`)); t++) await sleep(500);
    const r = await page.eval(`(async () => {
      const imgs = [...document.querySelectorAll('figure img')];
      for (const i of imgs) i.loading = 'eager';
      await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((res) => { i.onload = i.onerror = res; }))));
      const broken = imgs.filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src'));
      const saved = await (await import('./js/lib/page.js')).settingsJSON({ title: 'x' });
      const sw = !!(await navigator.serviceWorker.getRegistration());
      return { n: imgs.length, broken, version: saved.version, sw };
    })()`);
    const problems = [...errors];
    if (!r.n) problems.push('no gallery images');
    if (r.broken.length) problems.push('broken: ' + r.broken.join(', '));
    if (r.version !== version) problems.push(`saved settings version "${r.version}", expected ${version}`);
    if (!r.sw) problems.push('service worker not registered');
    console.log(`${problems.length ? '✗' : '✓'} deployed files (${r.n} gallery images, version ${r.version})${problems.length ? '  ' + problems.join(' | ').slice(0, 300) : ''}`);
    if (problems.length) failed++;
  }
  // offline: once the service worker has cached the app, a reload with the server stopped still works
  {
    await page.goto(site.url + '#/dof', 1500);
    let cached = false;
    for (let t = 0; t < 60 && !cached; t++) { await sleep(500); cached = await page.eval(`caches.open('optica-viva').then((c) => c.match('precache-version')).then((r) => !!r)`); }
    site.stop();
    const errors = await page.goto(site.url + '?offline#/dof', 4000);
    let s = await page.eval(probe);
    for (let t = 0; t < 30 && !s.alert && s.readouts === 0; t++) { await sleep(500); s = await page.eval(probe); }
    const ok = cached && s.readouts > 0 && !s.alert;
    console.log(`${ok ? '✓' : '✗'} offline after install${cached ? '' : '  (app never cached)'}${errors.length ? '  ' + errors.join(' | ').slice(0, 300) : ''}`);
    if (!ok) failed++;
  }
} finally {
  await page.close(); site.stop(); rmSync(DIST, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);

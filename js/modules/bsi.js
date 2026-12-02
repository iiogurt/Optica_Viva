// Back-side illumination: front- and back-illuminated pixels, the silicon's absorption depth, surface
// reflection and anti-reflection, the near-infrared fringes of thinned silicon, and the angle at which
// a pixel stops collecting light.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode, keyOf } from '../lib/pixels.js';
import { wavelengthRGB } from '../lib/color.js';
import { alphaSi, nSi, siQEband, siQEincoherent, layersFor, profile, collection, GEOM, fringeSpacing, thicknessMap } from '../lib/bsi.js';
import { t, N_ } from '../lib/i18n.js';

const KINDS = [['fsi', N_('Front-illuminated CMOS')], ['bsi', N_('Back-illuminated CMOS')], ['deep', N_('Thick back-illuminated CCD')]];
const COLS = { fsi: '#ffb547', bsi: '#6aa8ff', deep: '#7fd68f' };
// near-infrared light, which has no colour, is drawn deep red
const rgbOf = (l, g) => (l > 700 ? [0.9, 0.08, 0.06] : wavelengthRGB(l, g));
const FSI_D = 3000, FW = 150, FH = 110, LMIN = 350, LMAX = 1100, DEG = Math.PI / 180;

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'video', 'space'] }));
  root.append(idea(String.raw`<p>Light makes a signal only where the silicon of a pixel absorbs it. In an ordinary, front-illuminated sensor it first passes layers of metal wiring, which block part of each pixel and cast shadows when light arrives at a slant. A back-illuminated sensor is turned over and ground thin, so light enters the bare silicon from the back. Violet light is absorbed in the first tenth of a micrometre, red light micrometres deep; near-infrared light can cross a thin chip and bounce between its faces, making fringes like a soap film's colours, except that here they are bands of sensitivity across the chip, not colours.</p>`, [
    'Slant the light to 20°: which sensor loses its signal, and where does the light go in the other?',
    'The flat field shows rings at 850 nm: will they survive a band of light 50 nm wide, and on the thick CCD?',
    'Thicken the dead layer at the back surface: which colours suffer first, blue or red?',
  ]));

  const ctl = controls({
    kind: { type: 'seg', label: 'Sensor', options: KINDS, value: 'bsi' },
    lam: { type: 'range', label: 'Wavelength', min: LMIN, max: LMAX, step: 1, value: 850, fmt: (v) => `${Math.round(v)} nm` },
    bw: { type: 'range', label: 'Width of the band of light', min: 0.5, max: 100, log: true, value: 2, fmt: (v) => `${fmt(v, 2)} nm` },
    dB: { type: 'range', label: 'Silicon thickness', min: 1, max: 10, step: 0.1, value: 3, fmt: (v) => `${fmt(v, 2)} µm`, when: (st) => st.kind === 'bsi' },
    dD: { type: 'range', label: 'Silicon thickness', min: 10, max: 200, log: true, value: 40, fmt: (v) => `${fmt(v, 3)} µm`, when: (st) => st.kind === 'deep' },
    ar: { type: 'toggle', label: 'Anti-reflection coating on the back', value: true, when: (st) => st.kind !== 'fsi' },
    dead: { type: 'range', label: 'Dead layer at the back surface', min: 0, max: 300, step: 1, value: 5, fmt: (v) => `${Math.round(v)} nm`, when: (st) => st.kind !== 'fsi' },
    amp: { type: 'range', label: 'Thickness variation across the chip', min: 0, max: 1000, step: 10, value: 300, fmt: (v) => `±${Math.round(v)} nm`, when: (st) => st.kind !== 'fsi' },
    p: { type: 'range', label: 'Pixel pitch', min: 0.8, max: 6, step: 0.1, value: 1.4, fmt: (v) => `${fmt(v, 2)} µm`, when: (st) => st.kind !== 'deep' },
    th: { type: 'range', label: 'Angle of the light', min: 0, max: 35, step: 0.5, value: 0, fmt: (v) => `${fmt(v, 3)}°`, when: (st) => st.kind !== 'deep' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 2.1, label: 'Two pixels in cross-section; right, an even light as the chip records it (±20 % contrast)', draw: drawPic, minH: 240 });
  const qeSt = stage({ aspect: 1.45, label: '', name: N_('Quantum efficiency against wavelength'), draw: drawQE, cls: 'plain', minH: 200 });
  const angSt = stage({ aspect: 1.45, label: '', name: N_('Where the light lands against its angle'), draw: drawAng, cls: 'plain', minH: 200 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, h('div.grid-2', {}, card(qeSt), card(angSt))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const dOf = (st, kind = st.kind) => (kind === 'fsi' ? FSI_D : kind === 'bsi' ? st.dB * 1000 : st.dD * 1000);
  const oOf = (st, kind = st.kind) => ({ d: dOf(st, kind), dead: kind === 'fsi' ? 0 : st.dead, ar: st.ar });
  const geomShare = (st, kind = st.kind, th = st.th) => (kind === 'deep' ? { own: 1, cross: 0, lost: 0, shift: 0 } : collection(th * DEG, GEOM[kind](st.p)));
  const curveCache = new Map();
  let S = null;

  function update() {
    const st = ctl.state, kind = st.kind, o = oOf(st), d = o.d;
    const q = siQEband(kind, st.lam, st.bw, o), g = geomShare(st), a = alphaSi(st.lam), Labs = 1e4 / a;
    // flat field: QE against thickness on a fine grid, then looked up per pixel
    let flat = null, pv = 0;
    if (kind !== 'fsi') {
      const tm = thicknessMap(FW, FH, d, Math.min(st.amp, 0.9 * d - st.dead)), lo = d - st.amp, hi = d + st.amp, M = Math.max(2, Math.ceil((hi - lo) / 5) + 1);
      const tab = Float64Array.from({ length: M }, (_, i) => siQEband(kind, st.lam, st.bw, { ...o, d: Math.max(10, lo + ((hi - lo) * i) / (M - 1)) }).qe);
      flat = new Float64Array(FW * FH); let mn = Infinity, mx = -Infinity, sum = 0;
      for (let k = 0; k < flat.length; k++) {
        const x = M === 1 || hi === lo ? 0 : ((tm[k] - lo) / (hi - lo)) * (M - 1), i = Math.min(M - 2, Math.max(0, Math.floor(x))), f = x - i;
        const v = tab[i] * (1 - f) + tab[i + 1] * f; flat[k] = v; sum += v; mn = Math.min(mn, v); mx = Math.max(mx, v);
      }
      const mean = sum / flat.length; for (let k = 0; k < flat.length; k++) flat[k] /= mean;
      pv = (mx - mn) / mean;
    }
    const prof = (() => { const L = layersFor(kind, st.lam, o), j = L.layers.findIndex((x) => x.active); return profile(L.layers, L.n0, L.ns, st.lam, j, 240); })();
    S = { q, g, a, Labs, flat, pv, prof, d };
    const qeTot = q.qe * g.own;
    ro.replaceChildren(readouts([
      ['Quantum efficiency (silicon × geometry)', `${fmt(100 * qeTot, 3)} %`],
      ['Reflected / absorbed in the dead layer / passing through', `${fmt(100 * q.R, 3)} % / ${fmt(100 * q.dead, 3)} % / ${fmt(100 * q.T, 3)} %`],
      ['Absorption length in silicon, 1/α', `${fmt(Labs, 3)} µm`],
      ...(kind !== 'fsi' ? [[N_('Fringe spacing λ²/2nd / flat-field peak-to-valley'), `${fmt(fringeSpacing(st.lam, d), 3)} nm / ${fmt(100 * pv, 3)} %`]] : []),
      ...(kind !== 'deep' ? [[N_('Light on its own photodiode / neighbours / metal'), `${fmt(100 * g.own, 3)} % / ${fmt(100 * g.cross, 3)} % / ${fmt(100 * g.lost, 3)} %`]] : []),
    ]));
    const single = (1 - q.Rf) * (Math.exp(-(a * 1e-7) * o.dead) - Math.exp(-(a * 1e-7) * (o.dead + d)));
    const head = t('At {l} nm silicon absorbs half the light within {h} µm; this sensor collects from {d} µm of silicon, so a single pass keeps {k} % of what enters.', { l: Math.round(st.lam), h: fmt(Labs * Math.LN2, 3), d: fmt(d / 1000, 3), k: fmt(100 * (1 - Math.exp(-a * 1e-7 * d)), 3) });
    const mid = kind === 'fsi' ? t('The light first crosses the wiring stack, and its surfaces reflect {r} %.', { r: fmt(100 * q.Rf, 3) })
      : t('The back surface reflects {r} %{ar}, and the dead layer just inside it absorbs {dl} % without signal.', { r: fmt(100 * q.Rf, 3), ar: st.ar ? t(' through its anti-reflection coating') : t(' (no coating)'), dl: fmt(100 * q.dead, 3) });
    const geo = kind === 'deep' ? '' : t(' At {th}° the spot under the microlens moves {s} µm sideways: {o} % lands on its own photodiode.', { th: fmt(st.th, 3), s: fmt(g.shift, 3), o: fmt(100 * g.own, 3) });
    calc.say(`${head} ${mid}${geo} ${t('Quantum efficiency: <strong>{q} %</strong>.', { q: fmt(100 * qeTot, 3) })}`);
    calc.set(String.raw`\begin{aligned}
    \eta &\approx (1{-}R)(e^{-\alpha\delta}{-}e^{-\alpha(\delta+d)})G\\
    e^{-\alpha\delta} &= ${texNum(Math.exp(-a * 1e-7 * o.dead), 4)}\\
    e^{-\alpha(\delta+d)} &= ${texNum(Math.exp(-a * 1e-7 * (o.dead + d)), 3)}\\
    \eta &\approx ${texNum(1 - q.Rf, 3)}\times ${texNum(Math.exp(-a * 1e-7 * o.dead) - Math.exp(-a * 1e-7 * (o.dead + d)), 3)}\times ${texNum(g.own, 3)} = ${texNum(single * g.own, 3)}\\
    \eta_\text{coherent} &= ${texNum(qeTot, 3)}\\
    1/\alpha &= ${texNum(Labs, 3)}\ \mu\text{m}
    \end{aligned}`);
    [pic, qeSt, angSt].forEach((x) => x.redraw());
  }

  // ---- the picture ----
  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!S) return;
    const st = ctl.state, kind = st.kind, top = 40, H = hh - top - 8;
    const lw = Math.min(w * 0.56, H * 1.35), fx0 = lw + 24, fw = Math.min(w - fx0 - 6, (H * FW) / FH), fh = (fw * FH) / FW;
    drawSection(ctx, 4, top + 8, lw - 8, H - 8, st, kind);
    // the flat field
    ctx.font = '12px system-ui, sans-serif'; ctx.fillStyle = '#c9d1e0'; ctx.textBaseline = 'top';
    ctx.fillText(t('Flat field at {l} nm', { l: Math.round(st.lam) }), fx0, top - 16);
    if (S.flat) {
      const F = S.flat, [r, g, b] = rgbOf(st.lam, false), mx = Math.max(r, g, b) || 1;
      paint(pic, { x: fx0, y: top, w: fw, h: fh }, (u, v, o) => {
        const val = F[Math.min(FH - 1, (v * FH) | 0) * FW + Math.min(FW - 1, (u * FW) | 0)], L = Math.max(0, Math.min(1, 0.5 + (val - 1) * 2.5));
        o[0] = encode((L * r) / mx); o[1] = encode((L * g) / mx); o[2] = encode((L * b) / mx);
      }, `${keyOf(S)}`);
    } else {
      const [cr, cg, cb] = rgbOf(st.lam, true); ctx.fillStyle = `rgba(${Math.round(255 * cr)},${Math.round(255 * cg)},${Math.round(255 * cb)},0.5)`; ctx.fillRect(fx0, top, fw, fh);
      ctx.fillStyle = '#c9d1e0'; ctx.fillText(t('No fringes: light past the photodiode is lost in the thick substrate'), fx0, top + fh + 4, fw);
    }
  }

  function drawSection(ctx, x0, y0, W, H, st, kind) {
    const p = kind === 'deep' ? 15 : st.p, G = kind === 'deep' ? { p, h: 0, a: p, w: p } : GEOM[kind](p);
    const sx = W / (2 * p), cx = x0 + 0.5 * p * sx; // the light falls on the left pixel
    const stackH = H * (kind === 'fsi' ? 0.42 : 0.22), lensH = H * 0.08, siH = H * (kind === 'fsi' ? 0.42 : 0.55), wireH = H - lensH - stackH - siH;
    const yL = y0, yS = yL + lensH, ySi = yS + stackH, yW = ySi + siH;
    // silicon, painted with the absorbed light at each depth
    const P = S.prof, pm = P.reduce((m, v) => Math.max(m, v), 0) || 1, [r, g, b] = rgbOf(st.lam, false), mx = Math.max(r, g, b) || 1;
    const sh = kind === 'deep' ? 0 : S.g.shift * sx, half = (kind === 'deep' ? G.w : G.w) * sx * 0.5, thSi = Math.asin(Math.sin(st.th * DEG) / nSi(st.lam));
    const dScale = S.d / siH; // nm per drawn pixel of depth
    paint(pic, { x: x0, y: ySi, w: W, h: siH }, (u, v, o) => {
      const xx = x0 + u * W, z = v * siH, c = cx + sh + (kind === 'deep' ? 0 : (z * dScale * 1e-3) * Math.tan(thSi) * sx);
      const inPD = kind !== 'fsi' || Math.abs((((xx - x0) / sx) % p) - p / 2) <= G.a / 2;
      const inBeam = inPD && Math.abs(xx - c) <= half ? 1 : 0, dens = P[Math.min(P.length - 1, (v * P.length) | 0)] / pm;
      const L = inBeam * Math.pow(dens, 0.5);
      o[0] = encode(0.07 + (0.9 * L * r) / mx); o[1] = encode(0.075 + (0.9 * L * g) / mx); o[2] = encode(0.09 + (0.9 * L * b) / mx);
    }, `${keyOf(S)}|${kind}|${st.th}|${p}`, 1);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1;
    for (let k = 0; k <= 2; k++) { const xx = x0 + k * p * sx; ctx.beginPath(); ctx.moveTo(xx, ySi); ctx.lineTo(xx, yW); ctx.stroke(); }
    // dead layer (bsi) or photodiode openings (fsi)
    if (kind !== 'fsi' && st.dead > 0) { ctx.fillStyle = 'rgba(255,90,80,0.55)'; ctx.fillRect(x0, ySi, W, Math.max(2, (st.dead / S.d) * siH)); }
    // dielectric stack, microlenses, light cone
    ctx.fillStyle = 'rgba(120,150,200,0.12)'; ctx.fillRect(x0, yS, W, stackH);
    ctx.strokeStyle = 'rgba(200,220,255,0.6)';
    if (kind !== 'deep') for (let k = 0; k < 2; k++) { const c0 = x0 + (k + 0.5) * p * sx; ctx.beginPath(); ctx.ellipse(c0, yS, (p * sx) / 2, lensH * 0.9, 0, Math.PI, 2 * Math.PI); ctx.stroke(); }
    const [lr, lg, lb] = rgbOf(st.lam, true);
    ctx.fillStyle = `rgba(${Math.round(255 * lr)},${Math.round(255 * lg)},${Math.round(255 * lb)},0.35)`;
    const tw = Math.tan(st.th * DEG) * lensH, topHalf = kind === 'deep' ? half : (p * sx) / 2 * 0.9;
    ctx.beginPath(); ctx.moveTo(cx - topHalf - tw, yL); ctx.lineTo(cx + topHalf - tw, yL); ctx.lineTo(cx + sh + half, ySi); ctx.lineTo(cx + sh - half, ySi); ctx.closePath(); ctx.fill();
    // metal wiring: over the silicon between the photodiodes (fsi), or behind the silicon (bsi)
    ctx.fillStyle = '#8a8f99';
    if (kind === 'fsi') {
      const gap = (p - G.a) * sx;
      for (let lev = 0; lev < 3; lev++) {
        const yy = yS + stackH * (0.25 + 0.25 * lev), hgt = Math.max(3, stackH * 0.06);
        for (let k = 0; k <= 2; k++) { const xx = x0 + k * p * sx, a0 = Math.max(x0, xx - gap / 2), a1 = Math.min(x0 + W, xx + gap / 2); ctx.fillRect(a0, yy, a1 - a0, hgt); }
      }
    } else {
      for (let lev = 0; lev < 3; lev++) { const yy = yW + wireH * (0.2 + 0.25 * lev); for (let k = 0; k < 6; k++) ctx.fillRect(x0 + ((k + 0.15) * W) / 6, yy, W / 9, Math.max(2, wireH * 0.08)); }
    }
    // labels
    ctx.font = '11px system-ui, sans-serif'; ctx.fillStyle = '#c9d1e0'; ctx.textBaseline = 'top';
    ctx.fillText(kind === 'fsi' ? t('wiring and insulation, {h} µm', { h: fmt(G.h, 2) }) : kind === 'deep' ? t('anti-reflection coating') : t('colour filter and planarising layer, {h} µm', { h: fmt(G.h, 2) }), x0 + 4, yS + 3);
    ctx.fillText(t('silicon, {d} µm (not to scale)', { d: fmt(S.d / 1000, 3) }), x0 + 4, ySi + 4);
    if (kind !== 'fsi') ctx.fillText(t('wiring'), x0 + 4, yW + 2);
  }

  // ---- charts ----
  function curve(st, kind) {
    const o = oOf(st, kind), key = `${kind}|${o.d}|${o.dead}|${o.ar}|${Math.max(2, st.bw)}`;
    if (!curveCache.has(key)) {
      if (curveCache.size > 24) curveCache.clear();
      // at least 2 nm wide; where the fringes are closer than 1 nm apart, a chart step, the curve shows
      // their incoherent average instead of aliasing them
      const pts = [], bw = Math.max(2, st.bw);
      for (let l = LMIN; l <= LMAX + 1e-9; l += 1) pts.push([l, (kind !== 'fsi' && fringeSpacing(l, o.d) < 1 ? siQEincoherent(kind, l, o) : siQEband(kind, l, bw, o)).qe]);
      curveCache.set(key, pts);
    }
    return curveCache.get(key);
  }
  function drawQE(ctx, w, hh) {
    if (!S) return;
    const st = ctl.state;
    plot(ctx, w, hh, {
      title: N_('QE of bare silicon at the set angle'), x: { min: LMIN, max: LMAX, label: N_('wavelength (nm)') }, y: { min: 0, max: 1, label: N_('electrons per photon') },
      series: KINDS.map(([k, lab]) => { const g = geomShare(st, k).own; return { data: curve(st, k).map(([l, v]) => [l, v * g]), color: COLS[k], width: k === st.kind ? 2.2 : 1.1, label: lab }; }),
      vlines: [{ x: st.lam, color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }
  function drawAng(ctx, w, hh) {
    const st = ctl.state, ths = Array.from({ length: 71 }, (_, i) => i * 0.5);
    const ser = (k, f) => ths.map((th) => [th, geomShare(st, k, th)[f]]);
    plot(ctx, w, hh, {
      title: N_('Where the light lands against its angle'), x: { min: 0, max: 35, label: N_('angle of the light (°)') }, y: { min: 0, max: 1, label: N_('share of the light') },
      series: [
        { data: ser('fsi', 'own'), color: COLS.fsi, width: 2, label: N_('front-illuminated: own photodiode') },
        { data: ths.map((th) => [th, 1 - geomShare(st, 'fsi', th).own]), color: COLS.fsi, width: 1.2, dash: [5, 4], label: N_('front-illuminated: on the metal or the neighbours') },
        { data: ser('bsi', 'own'), color: COLS.bsi, width: 2, label: N_('back-illuminated: own photodiode') },
        { data: ser('bsi', 'cross'), color: COLS.bsi, width: 1.2, dash: [5, 4], label: N_('back-illuminated: neighbours') },
      ],
      vlines: [{ x: st.th, color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[\eta \approx (1-R)\left(e^{-\alpha\delta}-e^{-\alpha(\delta+d)}\right)G\]
<p>Of the light reaching the silicon, a share \(R\) is reflected at the surface, the dead layer \(\delta\) absorbs some without signal, and the collecting depth \(d\) keeps the rest that it absorbs; \(G\) is the share of the microlens's spot that lands on the photodiode. For the back-illuminated sensor on this page at 600 nm, silicon's absorption length \(1/\alpha\) is 2.4 µm, the coated surface reflects 0.9 %, and 3 µm of silicon keeps \((1-0.009)(e^{-0.002}-e^{-1.25}) = 0.71\); the full calculation, which also counts the light reflected back from the far face, gives 0.74.</p>`,
    String.raw`A single pass: when the far face reflects, thin silicon gives back part of what passed (fringes in the near infrared), which only the coherent calculation includes. No colour filter, microlens losses or charge lost by diffusion between the pixels; real colour pixels of 1.4 µm reach 50–60 % at their peaks. The geometric share \(G\) is a sketch with chosen dimensions, and real sensors shift their microlenses towards the lens axis to follow the light's angle across the frame.`));
  root.append(theory('Light from the back', String.raw`
<div class="theory-cols"><div>
<h3>Where silicon absorbs</h3>
<p>A photon with more energy than silicon's band gap (1.12 eV, 1.1 µm) can free an electron, and the light decays as \(e^{-\alpha z}\). Silicon's absorption coefficient falls by four orders of magnitude across the visible and near infrared: violet light at 400 nm is absorbed within 0.1 µm, green at 550 nm within about 1.6 µm, red at 700 nm within 5 µm and near-infrared light at 1000 nm only after 160 µm. The page uses Green's (2008) self-consistent table of silicon's refractive index \(n\) and extinction coefficient \(k\) at 300 K, with \(\alpha = 4\pi k/\lambda\).</p>
<h3>Front against back</h3>
<p>A front-illuminated pixel has its transistors and several levels of metal wiring above the photodiode, a stack some micrometres tall. The metal blocks part of the pixel, and the microlens on top has to focus the light through a deep, narrow opening: when the light arrives at a slant, from a wide-aperture lens or near the corner of the frame, its spot walks off the photodiode onto the metal. A back-illuminated sensor is made the same way, then bonded face-down to a handle wafer and thinned until the photodiodes lie a few micrometres from the back, which becomes the light-facing side (Rhodes et al. describe the process for 1.4 µm pixels). The whole pixel area collects light, only the colour filter and microlens sit above the silicon, and the walk-off at a slant is small; light that strays then lands in the neighbouring pixel instead (optical crosstalk), which the pixel's design has to limit.</p>
<h3>The back surface</h3>
<p>The thinned back surface must be passivated so that the electrons freed by blue light close to it are not lost and the dark current stays low: in the CMOS sensors of Rhodes et al. by an implanted layer annealed with a laser, in the thick CCDs of Groom et al. by a thin film of doped polysilicon, which itself absorbs some light. On this page whatever absorbs without signal at that surface is a "dead layer". Silicon's high index reflects 30–50 % of visible light at a bare surface; a coating a quarter-wavelength thick, of index near \(\sqrt{n_\text{Si}}\), removes most of that at its design wavelength.</p>
</div><div>
<h3>Fringes</h3>
<p>Near-infrared light that crosses thin silicon reflects at the far face and returns, interfering with itself as in a soap film: the absorbed fraction rises and falls with wavelength, the maxima \(\Delta\lambda = \lambda^2/2nd\) apart, and with thickness, every \(\lambda/2n\) (about 0.12 µm at 900 nm). Across a chip whose thickness varies by a fraction of a micrometre, a uniform light then records a contour map of the thickness. Narrow sources such as the night sky's emission lines show it strongly; a band many fringes wide averages it away, and the page then adds intensities instead of waves. Astronomical CCDs are made tens to hundreds of micrometres thick, fully depleted by a bias voltage so that charge is still collected from deep in the silicon: they absorb more of the near infrared and fringe less, because little light survives the double pass. For a 200 µm device the fringes at 1000 nm are only 0.7 nm apart.</p>
<h3>Model</h3>
<p>Normal incidence through a transfer matrix of absorbing layers: an optional quarter-wave coating of index 2.0 designed for 550 nm, the dead layer and the collecting silicon, on oxide (back-illuminated) or on more silicon whose charge is lost (front-illuminated, whose oxide stack counts as one air/oxide and one oxide/silicon surface). Each charge freed in the collecting depth counts; none is lost by diffusion or recombination there. Bands are averaged with enough samples per fringe, or by intensities once they span ten fringes. The flat field uses an invented, smooth thickness map. The angle model moves a square spot, 0.6 of the pitch wide, sideways by \(h\tan\theta'\) in a dielectric of index 1.5 over a stack of height \(h\) (3.5 µm front-illuminated, 1 µm back-illuminated), onto an opening half the pitch wide (front) or the whole pixel (back).</p>
</div></div>`));
  root.append(references([
    'M. A. Green, "Self-consistent optical parameters of intrinsic silicon at 300 K including temperature coefficients", <i>Sol. Energy Mater. Sol. Cells</i> <b>92</b>, 1305–1310 (2008).',
    'D. E. Groom, S. Haque, S. E. Holland &amp; W. F. Kolbe, "Quantum efficiency modeling for a thick back-illuminated astronomical CCD", <i>J. Appl. Phys.</i> <b>122</b>, 055301 (2017).',
    'H. Rhodes et al., "The mass production of BSI CMOS image sensors", <i>Proc. International Image Sensor Workshop</i>, Bergen (2009): QE and acceptance angle of 1.4 µm BSI pixels.',
    'J. R. Janesick, <i>Scientific Charge-Coupled Devices</i>, SPIE Press (2001).',
  ]));

  return () => [pic, qeSt, angSt].forEach((x) => x.destroy());
}

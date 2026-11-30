// Aspheres and the Abbe sine condition: a spherical lens, a conic lens that is perfect on the axis
// but has coma, and an aplanat with two conics; zonal spherical aberration, Conrady's offence
// against the sine condition, traced coma, spot diagrams, and the aplanatic points of a sphere.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { trace, paraxial, aimRay, surfaceSag, vertices } from '../lib/raytrace.js';
import { SYSTEMS, LAM, zone, osc, sagittalComa, spot, bestFocus, aplanaticSphere } from '../lib/aplanat.js';
import { t, N_ } from '../lib/i18n.js';

const NAMES = { pcx: N_('Sphere, curved side first'), pcxr: N_('Sphere, flat side first'), hyp: N_('Hyperbola, flat side first'), apl: N_('Bent, one conic: aplanatic') };
const COL = { pcx: '#ffb547', pcxr: '#c18cff', hyp: '#ff6a5a', apl: '#7fd68f' };

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>A lens with spherical surfaces brings the rays through its edge to a focus closer than the rays through its middle, so it never makes a perfectly sharp point. Reshape a surface into a non-spherical curve (an <em>asphere</em>) and every ray of a distant star on the axis meets in one point. Stars beside the axis need more: each ring of the lens must enlarge the image equally, or they grow comet tails. Ernst Abbe put this into one rule, the <em>sine condition</em>. The asphere does not fix it; the lens's shape and which way round it faces do. A lens free of both errors is called <em>aplanatic</em>.</p>`, [
    'Compare the <strong>sphere, flat side first</strong> with the <strong>hyperbola, flat side first</strong>: which is sharp on the axis, and how do their comet tails 2° off it compare?',
    'Switch to the <strong>bent lens with one conic</strong>: what is left of the star 2° off the axis?',
  ]));

  const ctl = controls({
    sys: { type: 'seg', label: 'Lens (f = 100 mm, f/2.5, N-BK7)', value: 'hyp', options: Object.entries(NAMES) },
    th: { type: 'range', label: 'Field angle of the star', min: 0, max: 5, step: 0.1, value: 2, unit: '°' },
    ap: { type: 'range', label: 'Aperture used', min: 0.2, max: 1, step: 0.05, value: 1, fmt: (v) => `f/${fmt(2.5 / v, 2)}` },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const side = stage({ aspect: 2.6, label: 'Rays through the lens to the focus (not to scale)', draw: drawSide, minH: 170 });
  const spots = stage({ aspect: 2.2, label: 'Spot diagrams at the best axial focus: on the axis and at the field angle (rings: the Airy disc)', draw: drawSpots, minH: 220 });
  const la = stage({ aspect: 1.5, label: '', draw: drawLA, cls: 'plain', minH: 210 });
  const os = stage({ aspect: 1.5, label: '', draw: drawOSC, cls: 'plain', minH: 210 });
  const sph = stage({ aspect: 2.4, label: 'The aplanatic points of a glass sphere (n = 1.5): rays from inside leave as if from one point, with no aberration', draw: drawSphere, minH: 170 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([side.el, spots.el, h('div.grid-2', {}, card(la), card(os)), sph.el], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const PAR = Object.fromEntries(Object.entries(SYSTEMS).map(([k, L]) => [k, paraxial(L, LAM)]));
  const FOC = {};
  const focusOf = (k, ap) => { const key = `${k}|${ap}`; if (!(key in FOC)) FOC[key] = bestFocus(SYSTEMS[k], ap, PAR[k]); return FOC[key]; };
  let S = null;

  function update() {
    const st = ctl.state, L = SYSTEMS[st.sys], par = PAR[st.sys], hm = 20 * st.ap, z = zone(L, hm, par), o = osc(L, hm, par);
    const zf = focusOf(st.sys, st.ap), sAx = spot(L, 0, { rhoMax: st.ap, z: zf, par }), sOff = spot(L, st.th, { rhoMax: st.ap, z: zf, par });
    const hp = par.efl * Math.tan((st.th * Math.PI) / 180), cs = st.th > 0 ? sagittalComa(L, st.ap, st.th, par) : 0, airy = 1.22 * LAM * 1e-3 * (2.5 / st.ap);
    S = { sAx, sOff, zf, airy };
    ro.replaceChildren(readouts([
      ['Spherical aberration at the rim (LA)', `${fmt(z.LA * 1000, 3)} µm`],
      ['Zone focal length h/sin U′ at the rim', `${fmt(hm / z.sinU, 5)} mm`],
      ['Offence against the sine condition (OSC)', fmt(o, 3)],
      ['Sagittal coma, traced (comet ≈ 3×)', `${fmt(cs * 1000, 3)} µm`],
      ['Sagittal coma, OSC × image height', `${fmt(o * hp * 1000, 3)} µm`],
      ['RMS spot on the axis', `${fmt(sAx.rms, 3)} µm`],
      ['RMS spot at the field angle', `${fmt(sOff.rms, 3)} µm`],
      ['Airy disc radius', `${fmt(airy, 3)} µm`],
    ]));
    calc.say(t('With this lens a ray through the rim focuses <strong>{la} µm</strong> from the paraxial focus, and that zone\'s focal length differs from the lens\'s by <strong>{o} %</strong>. A star {th}° off the axis gets a sagittal coma of <strong>{c} µm</strong> (the whole comet is about three times as long); OSC × image height predicts {p} µm.', { la: fmt(z.LA * 1000, 3), o: fmt(100 * (hm / z.sinU / par.efl - 1), 3), th: st.th, c: fmt(Math.abs(cs) * 1000, 3), p: fmt(Math.abs(o * hp) * 1000, 3) }));
    calc.set(String.raw`\begin{aligned}
    \text{OSC} &= \frac{h/\sin U'}{f}\,\frac{l' - l'_p}{L' - l'_p} - 1\\
      &= ${texNum(o, 3)}\\
    \text{Coma}_s &\approx \text{OSC}\cdot h' = ${texNum(o * hp * 1000, 3)}\ \mu\text{m}\\
    \text{LA} &= L' - l' = ${texNum(z.LA * 1000, 3)}\ \mu\text{m}
    \end{aligned}`);
    [side, spots, la, os, sph].forEach((x) => x.redraw());
  }

  function drawSide(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    const st = ctl.state, L = SYSTEMS[st.sys], par = PAR[st.sys], zv = vertices(L), z0 = -15, z1 = par.zImage + 8, X = (z) => 10 + ((z - z0) / (z1 - z0)) * (w - 20), cy = hh / 2 + 6, sy = (hh / 2 - 22) / 24, Y = (y) => cy - y * sy;
    // the lens outline
    ctx.strokeStyle = 'rgba(150,200,255,0.8)'; ctx.fillStyle = 'rgba(150,200,255,0.12)'; ctx.beginPath();
    const n = 60, r = 22;
    for (let i = 0; i <= n; i++) { const y = -r + (2 * r * i) / n, zs = surfaceSag(L.surfaces[0], Math.abs(y)); ctx.lineTo(X(zv[0] + (isFinite(zs) ? zs : 0)), Y(y)); }
    for (let i = n; i >= 0; i--) { const y = -r + (2 * r * i) / n, zs = surfaceSag(L.surfaces[1], Math.abs(y)); ctx.lineTo(X(zv[1] + (isFinite(zs) ? zs : 0)), Y(y)); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // ray fans: on the axis and at the field angle
    for (const [th, col] of st.th > 0 ? [[0, 'rgba(255,255,255,0.55)'], [st.th, COL[st.sys]]] : [[0, COL[st.sys]]]) {
      for (let i = 0; i <= 10; i++) {
        const py = (-1 + (2 * i) / 10) * st.ap, a = aimRay(L, LAM, th, 0, py, par);
        if (!a) continue;
        const r0 = trace(L, LAM, a.p, a.d, { clip: false, path: true });
        if (!r0.ok) continue;
        ctx.strokeStyle = col; ctx.lineWidth = 0.9; ctx.beginPath();
        const pts = [...r0.path.slice(1)], e = r0.p, d = r0.d, tEnd = (z1 - e[2]) / d[2];
        ctx.moveTo(X(z0), Y(a.p[1] + (z0 - a.p[2]) * (a.d[1] / a.d[2])));
        for (const p of pts) ctx.lineTo(X(p[2]), Y(p[1]));
        ctx.lineTo(X(z1), Y(e[1] + tEnd * d[1])); ctx.stroke();
      }
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(S.zf), 20); ctx.lineTo(X(S.zf), hh - 6); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '10.5px "JetBrains Mono", monospace'; ctx.fillText(t('best focus'), X(S.zf) - 70, hh - 10);
  }

  function drawSpots(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!S) return;
    const st = ctl.state, sets = st.th > 0 ? [[S.sAx, t('on the axis')], [S.sOff, t('{th}° off the axis', { th: st.th })]] : [[S.sAx, t('on the axis')]], pw = w / sets.length, top = 26;
    // one scale for both: the larger extent, at least 4 Airy radii
    const ext = Math.max(4 * S.airy, ...sets.flatMap(([s]) => s.pts.map((p) => Math.max(Math.abs(p[0]), Math.abs(p[1])))));
    sets.forEach(([s, lab], k) => {
      const cx = pw * k + pw / 2, cy = top + (hh - top) / 2, R = Math.min(pw, hh - top) / 2 - 14, sc = R / ext;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(cx, cy, S.airy * sc, 0, 7); ctx.stroke();
      ctx.fillStyle = COL[st.sys];
      for (const p of s.pts) ctx.fillRect(cx + p[0] * sc - 1, cy - p[1] * sc - 1, 2, 2);
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '10.5px "JetBrains Mono", monospace';
      ctx.fillText(`${lab}: rms ${fmt(s.rms, 3)} µm`, pw * k + 10, top + 10);
    });
    ctx.fillText(t('half width shown: {e} µm', { e: fmt(ext, 3) }), 10, hh - 8);
  }

  const HS = Array.from({ length: 41 }, (_, i) => 0.5 + (19.5 * i) / 40);
  function drawLA(ctx, w, hh) {
    plot(ctx, w, hh, {
      title: 'Spherical aberration by zone', x: { min: -20, max: 1, label: 'focus of the zone − paraxial focus (mm)' }, y: { min: 0, max: 20, label: 'zone height h (mm)' },
      series: Object.keys(SYSTEMS).map((k) => ({ data: HS.map((h) => [zone(SYSTEMS[k], h, PAR[k]).LA, h]), color: COL[k], width: k === ctl.state.sys ? 2.4 : 1.2, label: t(NAMES[k]) })),
      vlines: [{ x: 0, color: 'rgba(255,255,255,0.3)' }], hlines: [{ y: 20 * ctl.state.ap, color: 'rgba(255,255,255,0.3)' }], legend: true,
    });
  }
  function drawOSC(ctx, w, hh) {
    plot(ctx, w, hh, {
      title: 'Offence against the sine condition by zone', x: { min: -0.01, max: 0.07, label: 'OSC' }, y: { min: 0, max: 20, label: 'zone height h (mm)' },
      series: Object.keys(SYSTEMS).map((k) => ({ data: HS.map((h) => [osc(SYSTEMS[k], h, PAR[k]), h]), color: COL[k], width: k === ctl.state.sys ? 2.4 : 1.2, label: t(NAMES[k]) })),
      vlines: [{ x: 0, color: 'rgba(255,255,255,0.3)' }], hlines: [{ y: 20 * ctl.state.ap, color: 'rgba(255,255,255,0.3)' }], legend: true,
    });
  }

  function drawSphere(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    const R = 10, n = 1.5, us = Array.from({ length: 9 }, (_, i) => -0.8 + (1.6 * i) / 8), res = aplanaticSphere(R, n, us);
    const z0 = -n * R - 2, z1 = 2.2 * R, sc = Math.min((w - 20) / (z1 - z0), (hh - 44) / (2.3 * R)), x0 = (w - (z1 - z0) * sc) / 2, X = (z) => x0 + (z - z0) * sc, cy = hh / 2 + 12, Y = (y) => cy - y * sc;
    ctx.fillStyle = 'rgba(150,200,255,0.12)'; ctx.strokeStyle = 'rgba(150,200,255,0.7)'; ctx.beginPath(); ctx.arc(X(0), Y(0), R * sc, 0, 7); ctx.fill(); ctx.stroke();
    res.forEach((q) => {
      if (!q.ok) return;
      const pz = -R / n, dz = Math.cos(q.u), dy = Math.sin(q.u), b = pz * dz, t2 = -b + Math.sqrt(b * b - (pz * pz - R * R)), qz = pz + t2 * dz, qy = t2 * dy;
      ctx.strokeStyle = '#ffd27a'; ctx.beginPath(); ctx.moveTo(X(pz), Y(0)); ctx.lineTo(X(qz), Y(qy));
      const L2 = 2 * R, oz = Math.cos(q.up), oy = Math.sin(q.up); ctx.lineTo(X(qz + L2 * oz), Y(qy + L2 * oy)); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,210,122,0.3)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(qz), Y(qy)); ctx.lineTo(X(q.z), Y(0)); ctx.stroke(); ctx.setLineDash([]);
    });
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(X(-R / n), Y(0), 3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(X(-n * R), Y(0), 3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    ctx.fillText(t('object: R/n from the centre'), X(-R / n) - 40, Y(0) + 18); ctx.fillText(t('virtual image: nR'), X(-n * R) - 4, Y(0) - 10);
  }

  update();

  root.append(rule(String.raw`\[\frac{h}{\sin U'} = f\quad\text{for every zone } h\]
<p>For a lens imaging a distant object, the sine condition asks each ring of the lens to have the same focal length. For the hyperbola, flat side first, the outer zone (h = 20 mm) has a focal length 5.6 % longer than the paraxial one, so a star 2° off the axis (image height 3.5 mm) gets a sagittal coma of about 0.056 × 3.5 mm = 196 µm (the whole comet is about three times as long), although on the axis it is a perfect point. The spherical lens facing the same way has almost the same coma: the conic removed only the spherical aberration.</p>`,
    String.raw`The relation Coma ≈ OSC × image height holds for small fields; with much spherical aberration (the plano-convex lens at full aperture) it is approximate. The aplanat is corrected for coma and spherical aberration only: astigmatism and field curvature remain, so its off-axis spot still grows with the field.`));
  root.append(theory('Aspheres and aplanatism', String.raw`
<div class="theory-cols"><div>
<h3>Aspheric surfaces</h3>
<p>An even asphere has the sag \(z(r) = cr^2/(1 + \sqrt{1 - (1+k)c^2r^2}) + \sum a_i r^{2i}\): \(k = 0\) is a sphere, \(-1 < k < 0\) a prolate ellipsoid, \(k = -1\) a paraboloid, \(k < -1\) a hyperboloid. A parallel beam inside glass of index \(n\) leaving through a hyperboloid with \(k = -n^2\) and vertex radius \((n-1)f\) is focused without any spherical aberration (Descartes' Cartesian oval for this case): the page's plano-hyperbolic lens has less than \(10^{-9}\) mm of it (rounding). Rays are traced exactly through the conics (Newton iteration for the intersection) with the laboratory's ray tracer.</p>
<h3>The sine condition</h3>
<p>Abbe (1873) showed that a system free of spherical aberration also forms sharp images of points just off the axis only if \(n\,y\sin u = n'y'\sin u'\) holds for every ray; for an object at infinity, \(h/\sin U' = f\) for every zone. Otherwise each zone of the lens images the off-axis point at a different height and the rings of the pupil spread into a comet: coma. Conrady's offence against the sine condition,</p>
\[\text{OSC} = \frac{h/\sin U'}{f}\,\frac{l' - l'_p}{L' - l'_p} - 1,\]
<p>(paraxial image \(l'\), marginal image \(L'\), exit pupil \(l'_p\)) measures the sagittal coma per unit image height. On the page it is compared with coma traced at the field angle: for the hyperbolic lens, free of spherical aberration, the two agree to \(2\times10^{-4}\) at small angles and to 1 % at 5°; for the curved-first sphere at full aperture they differ by about 30 %, because the relation is first-order in the spherical aberration.</p>
</div><div>
<h3>Coma comes from the shape, not the asphere</h3>
<p>A conic term changes a surface in proportion to the fourth power of the height; at the aperture stop it changes the spherical aberration but adds no third-order coma. So the hyperbola, flat side first, has almost the coma of the spherical lens facing the same way (OSC \(5.6\times10^{-2}\) against \(6.5\times10^{-2}\) at the rim), while the sphere curved side first, closer to the bending of least coma, has ten times less. A singlet's coma is set by its bending, \((R_2 + R_1)/(R_2 - R_1)\); for a thin lens the coma-free bending is \((2n+1)(n-1)/(n+1) = 0.83\) for N-BK7. The page's aplanat combines that bending with one conic: \(R_1 = 56.99\) mm with \(k_1 = -0.734\), \(R_2 = -528.1\) mm (spherical), shape factor 0.81, solved by a Nelder–Mead search for zero spherical aberration and zero OSC in five zones at f = 100 mm. Its spherical aberration stays within ±15 µm and its OSC within \(10^{-4}\) over the pupil. Removing both in every zone exactly, to all orders, takes two aspheric surfaces (Wassermann and Wolf 1949).</p>
<h3>The aplanatic points of a sphere</h3>
<p>A glass sphere of radius \(R\) has a pair of points free of all orders of spherical aberration and obeying the sine condition: rays from a point at \(R/n\) from the centre inside the glass leave as if from the point at \(nR\). The page traces them: every ray's extension meets the axis at \(-nR\) to within rounding, and \(n\sin u/\sin u' = n^2\) for every ray. Microscope objectives use this (Amici's front lens) to bend steep cones of light without aberration.</p>
<h3>Approximations</h3>
<p>One wavelength (587.56 nm); exact geometrical rays; the Airy disc for scale; no diffraction in the spot diagrams; the aplanat is a design solved for this page, not a catalogue lens.</p>
</div></div>`));
  root.append(references([
    'E. Abbe, “Beiträge zur Theorie des Mikroskops und der mikroskopischen Wahrnehmung”, <em>Archiv für mikroskopische Anatomie</em> 9, 413–468 (1873).',
    'A. E. Conrady, <i>Applied Optics and Optical Design</i>, Part One, Oxford University Press (1929); Dover reprint (1957).',
    'G. D. Wassermann &amp; E. Wolf, “On the theory of aplanatic aspheric systems”, <em>Proceedings of the Physical Society B</em> 62, 2–8 (1949).',
    'M. Born &amp; E. Wolf, <i>Principles of Optics</i>, 7th ed., Cambridge University Press (1999), ch. 4: the sine condition and aplanatic points.',
  ]));

  return () => { [side, spots, la, os, sph].forEach((x) => x.destroy()); };
}

// Total internal reflection: the critical angle, the phase of the totally reflected light, the
// evanescent wave and frustrated TIR across an air gap, and the Porro prisms of binoculars, whose
// faces lose the steepest rays of a fast objective when the glass's critical angle is too large.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, bilinear, encode, keyOf } from '../lib/pixels.js';
import { index } from '../lib/glass.js';
import { critical, reflectance, tirPhases, kappa, gapTransmission, porroPupil, fastestN, maxRetardance } from '../lib/tir.js';
import { t, N_ } from '../lib/i18n.js';

const LAM = 550; // nm
const GLASSES = ['N-BK7', 'N-BAK4'];
const D2R = Math.PI / 180;

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'video', 'space'] }));
  root.append(idea(String.raw`<p>Light leaving glass bends away from the perpendicular. Beyond the critical angle (about 41° for ordinary glass) it cannot get out at all and all of it reflects: better than any silvered mirror. Binoculars fold their light with prisms that work this way. It only works for rays meeting the face beyond the critical angle, and a fast lens sends some rays in less steeply: with ordinary glass they leak out, and the edges of the bright circle you see in the eyepiece go grey. Glass with a higher index has a smaller critical angle and keeps more of them. A gap of air thinner than a wavelength lets some light jump across: the reflection is "frustrated".</p>`, [
    'With <strong>f/4</strong>, compare the two pupils. Then go to <strong>f/6</strong>: does N-BK7 recover?',
    'Set the angle at the face to <strong>45°</strong> and shrink the air gap: at what gap does half the light cross?',
    'Find the angle where the two polarisations differ in phase by <strong>45°</strong>: why does a Fresnel rhomb use two such reflections?',
  ]));

  const ctl = controls({
    N: { type: 'range', label: 'Objective f-number', min: 2.5, max: 8, log: true, value: 4, fmt: (v) => `f/${fmt(v, 2)}` },
    w: { type: 'range', label: 'Field angle (from the centre of the view)', min: 0, max: 4, step: 0.1, value: 0, unit: '°' },
    glass: { type: 'seg', label: 'Glass for the side view and charts', options: [['N-BK7', 'N-BK7'], ['N-BAK4', 'N-BAK4']], value: 'N-BK7' },
    th: { type: 'range', label: 'Angle at the glass–air face', min: 0, max: 89, step: 0.1, value: 45, unit: '°' },
    gap: { type: 'range', label: 'Air gap behind the face', min: 0, max: 1500, step: 5, value: 200, unit: 'nm' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 2.2, label: 'A Porro prism from the side, and the exit pupils of binoculars with two glasses (550 nm)', draw: drawPic, minH: 220 });
  const refl = stage({ aspect: 1.5, label: '', name: 'Reflection inside the glass', draw: drawRefl, cls: 'plain', minH: 200 });
  const phase = stage({ aspect: 1.5, label: '', name: 'Phase on total reflection', draw: drawPhase, cls: 'plain', minH: 200 });
  const ftir = stage({ aspect: 3.2, label: '', name: N_('Light crossing an air gap (frustrated TIR)'), draw: drawFtir, cls: 'plain', minH: 190 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, h('div.grid-2', {}, card(refl), card(phase)), card(ftir)], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  let P = null, pkey = '';
  function pupils(st) {
    const k = `${st.N}|${st.w}`;
    if (k !== pkey) { pkey = k; P = GLASSES.map((g) => ({ g, n: index(g, LAM), ...porroPupil(index(g, LAM), st.N, st.w * D2R, 81) })); }
    return P;
  }

  function update() {
    const st = ctl.state, n = index(st.glass, LAM), th = st.th * D2R, pp = pupils(st);
    const tc = critical(n), R = reflectance(n, th), ph = tirPhases(n, th), k = kappa(n, th, LAM), G = gapTransmission(n, th, st.gap, LAM), Nf = fastestN(n);
    ro.replaceChildren(readouts([
      [t('Critical angle of {g}', { g: st.glass }), `${fmt(tc / D2R, 3)}°`],
      ['Light kept by the prisms (N-BK7, N-BAK4)', pp.map((p) => `${fmt(100 * p.mean, 3)} %`).join(', ')],
      [t('Fastest objective without loss in {g} (on the axis)', { g: st.glass }), `f/${fmt(Nf, 3)}`],
      ['Reflected at this angle (s, p)', `${fmt(100 * R.Rs, 3)} %, ${fmt(100 * R.Rp, 3)} %`],
      ['Phase difference p − s', `${fmt(ph.D / D2R, 3)}°`],
      ['Evanescent intensity falls to 1/e in', k ? `${fmt(1 / (2 * k), 3)} nm` : '—'],
      ['Crossing the air gap (s, p)', `${fmt(100 * G.Ts, 3)} %, ${fmt(100 * G.Tp, 3)} %`],
    ]));
    const tir = th > tc;
    calc.say(t('In {g} (n = {n}) light is totally reflected beyond <strong>{c}°</strong>. A Porro prism\'s faces sit at 45° to the axis, leaving a margin of {m}° inside the glass: objectives faster than <strong>f/{N}</strong> send some rays in below the critical angle, and at f/{f} the prisms keep <strong>{k} %</strong> of the light.', { g: st.glass, n: fmt(n, 4), c: fmt(tc / D2R, 3), m: fmt(45 - tc / D2R, 3), N: fmt(Nf, 3), f: fmt(st.N, 2), k: fmt(100 * pp[GLASSES.indexOf(st.glass)].mean, 3) }));
    calc.set(String.raw`\begin{aligned}
    \theta_c &= \arcsin\frac{1}{${texNum(n, 4)}} = ${texNum(tc / D2R, 4)}^\circ\\
    \sin u &= n\sin(45^\circ - \theta_c)\\
    N_\text{max} &= \frac{1}{2\tan u} = ${texNum(Nf, 3)}\\
    ${tir ? String.raw`\kappa &= \frac{2\pi}{\lambda}\sqrt{n^2\sin^2\theta - 1}\\
      &= ${texNum(k * 1000, 4)}\ \mu\text{m}^{-1}\\
    T_\text{gap}(${texNum(st.gap, 4)}\ \text{nm}) &= ${texNum(100 * G.T, 3)}\ \%` : String.raw`R(${texNum(st.th, 3)}^\circ) &= ${texNum(100 * R.R, 3)}\ \%\ \ (\theta < \theta_c)`}
    \end{aligned}`);
    [pic, refl, phase, ftir].forEach((x) => x.redraw());
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    const st = ctl.state, n = index(st.glass, LAM), pp = pupils(st);
    ctx.font = '11px "JetBrains Mono", monospace';
    // side view of one prism (x–z plane): hypotenuse at the bottom, the beam enters on its right half
    const sw = Math.min(w * 0.42, hh * 1.5), sx = 14, top = 52, s = Math.min((sw - 20) / 2, (hh - top - 40));
    const X = (x) => sx + 10 + (x + 1) * s, Y = (z) => top + (1 - z) * s;
    ctx.fillStyle = 'rgba(140,180,255,0.12)'; ctx.strokeStyle = 'rgba(160,200,255,0.6)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(X(-1), Y(0)); ctx.lineTo(X(1), Y(0)); ctx.lineTo(X(0), Y(1)); ctx.closePath(); ctx.fill(); ctx.stroke();
    const u = Math.atan(1 / (2 * st.N)), K = 11, faces = [{ p: [1, 0], q: [0, 1], nrm: [Math.SQRT1_2, Math.SQRT1_2] }, { p: [0, 1], q: [-1, 0], nrm: [-Math.SQRT1_2, Math.SQRT1_2] }];
    for (let i = 0; i < K; i++) {
      const f = (i / (K - 1)) * 2 - 1, ua = -f * u + st.w * D2R, a = Math.asin(Math.sin(ua) / n);
      let p = [0.5 + 0.3 * f, 0], d = [Math.sin(a), Math.cos(a)], amp = 1;
      ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.beginPath(); ctx.moveTo(X(p[0]), Y(-0.12)); ctx.lineTo(X(p[0]), Y(0)); ctx.stroke();
      for (const fc of faces) {
        // intersect with the face's line
        const ex = fc.q[0] - fc.p[0], ez = fc.q[1] - fc.p[1], den = d[0] * ez - d[1] * ex;
        const tt = ((fc.p[0] - p[0]) * ez - (fc.p[1] - p[1]) * ex) / den, hit = [p[0] + tt * d[0], p[1] + tt * d[1]];
        ctx.strokeStyle = `rgba(255,220,120,${0.25 + 0.65 * amp})`; ctx.beginPath(); ctx.moveTo(X(p[0]), Y(p[1])); ctx.lineTo(X(hit[0]), Y(hit[1])); ctx.stroke();
        const c = Math.abs(d[0] * fc.nrm[0] + d[1] * fc.nrm[1]), th = Math.acos(c), R = reflectance(n, th).R;
        if (R < 0.999) {
          // the transmitted ray, refracted out into the air
          const sn = n * Math.sin(th), tv = [d[0] - (d[0] * fc.nrm[0] + d[1] * fc.nrm[1]) * fc.nrm[0], d[1] - (d[0] * fc.nrm[0] + d[1] * fc.nrm[1]) * fc.nrm[1]], tl = Math.hypot(...tv) || 1;
          const out = [fc.nrm[0] * Math.sqrt(1 - sn * sn) + (tv[0] / tl) * sn, fc.nrm[1] * Math.sqrt(1 - sn * sn) + (tv[1] / tl) * sn];
          ctx.strokeStyle = `rgba(255,90,80,${Math.min(1, 0.3 + amp * (1 - R))})`; ctx.beginPath(); ctx.moveTo(X(hit[0]), Y(hit[1])); ctx.lineTo(X(hit[0] + 0.35 * out[0]), Y(hit[1] + 0.35 * out[1])); ctx.stroke();
        }
        amp *= R;
        const k = 2 * (d[0] * fc.nrm[0] + d[1] * fc.nrm[1]);
        d = [d[0] - k * fc.nrm[0], d[1] - k * fc.nrm[1]]; p = hit;
      }
      const tt = -p[1] / d[1];
      ctx.strokeStyle = `rgba(255,220,120,${0.25 + 0.65 * amp})`; ctx.beginPath(); ctx.moveTo(X(p[0]), Y(p[1])); ctx.lineTo(X(p[0] + (tt + 0.12) * d[0]), Y(-0.12)); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText(t('{g}: light in, at f/{N}', { g: st.glass, N: fmt(st.N, 2) }), sx, 40);
    ctx.fillStyle = '#ff6a5a'; ctx.fillText(t('red: leaking out'), sx, hh - 10);
    // the two exit pupils
    const ps = Math.min((w - sw - 40) / 2 - 10, hh - 80), y0 = 52;
    pp.forEach((P, i) => {
      const x0 = sw + 30 + i * (ps + 24);
      // the exit pupil against a bright sky: the share of light kept, as brightness (antialiased rim)
      const px = ps * pic.dpr;
      paint(pic, { x: x0, y: y0, w: ps, h: ps }, (u, v, o) => {
        const r = Math.hypot(2 * u - 1, 2 * v - 1), m = Math.max(0, Math.min(1, (1 - r) * px * 0.5 + 0.5));
        const T = m > 0 ? bilinear(P.a, P.m, P.m, u * P.m - 0.5, v * P.m - 0.5) : 0, L = 0.92 * T * m;
        o[0] = encode(L * 0.97); o[1] = encode(L * 0.98); o[2] = encode(L);
      }, `${keyOf(P)}|${i}`, 1 + i);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.fillText(`${P.g} · θc ${fmt(critical(P.n) / D2R, 3)}°`, x0, y0 - 10);
      ctx.fillText(t('{k} % of the light', { k: fmt(100 * P.mean, 3) }), x0, y0 + ps + 16);
    });
  }

  function drawRefl(ctx, w, hh) {
    const st = ctl.state, n = index(st.glass, LAM), as = Array.from({ length: 361 }, (_, i) => i / 4), tc = critical(n) / D2R;
    plot(ctx, w, hh, {
      title: N_('Reflection inside the glass'), x: { min: 0, max: 90, label: N_('angle at the glass–air face (°)') }, y: { min: 0, max: 1.05, label: N_('share reflected') },
      series: [
        { data: as.map((a) => [a, reflectance(n, a * D2R).Rs]), color: '#6aa8ff', width: 2, label: N_('s (perpendicular)') },
        { data: as.map((a) => [a, reflectance(n, a * D2R).Rp]), color: '#ffb547', width: 2, label: N_('p (parallel)') },
      ],
      vlines: [{ x: tc, color: '#ff6a5a', label: N_('critical') }, { x: st.th, color: 'rgba(255,255,255,0.6)', dy: 14 }], legend: true,
    });
  }

  function drawPhase(ctx, w, hh) {
    const st = ctl.state, n = index(st.glass, LAM), as = Array.from({ length: 361 }, (_, i) => i / 4), m = maxRetardance(n);
    plot(ctx, w, hh, {
      title: N_('Phase on total reflection'), x: { min: 0, max: 90, label: N_('angle at the glass–air face (°)') }, y: { min: 0, max: 180, label: N_('phase change (°)') },
      series: [
        { data: as.map((a) => [a, tirPhases(n, a * D2R).ds / D2R]), color: '#6aa8ff', width: 2, label: N_('s') },
        { data: as.map((a) => [a, tirPhases(n, a * D2R).dp / D2R]), color: '#ffb547', width: 2, label: N_('p') },
        { data: as.map((a) => [a, tirPhases(n, a * D2R).D / D2R]), color: '#7fd68f', width: 2, label: N_('difference p − s') },
      ],
      vlines: [{ x: st.th, color: 'rgba(255,255,255,0.6)' }, { x: m.th / D2R, color: 'rgba(127,214,143,0.5)', dash: [2, 3] }], hlines: [{ y: 45, color: 'rgba(255,255,255,0.25)' }], legend: true,
    });
  }

  function drawFtir(ctx, w, hh) {
    const st = ctl.state, n = index(st.glass, LAM), th = st.th * D2R, ds = Array.from({ length: 151 }, (_, i) => i * 10);
    plot(ctx, w, hh, {
      title: t('Light crossing an air gap at {a}° (frustrated TIR)', { a: fmt(st.th, 3) }), x: { min: 0, max: 1500, label: N_('width of the air gap (nm)') }, y: { min: 0, max: 1.02, label: N_('share crossing') },
      series: [
        { data: ds.map((d) => [d, gapTransmission(n, th, d, LAM).Ts]), color: '#6aa8ff', width: 2, label: N_('s') },
        { data: ds.map((d) => [d, gapTransmission(n, th, d, LAM).Tp]), color: '#ffb547', width: 2, label: N_('p') },
      ],
      vlines: [{ x: st.gap, color: 'rgba(255,255,255,0.6)' }], legend: true,
    });
  }

  update();

  const bk = index('N-BK7', LAM), ba = index('N-BAK4', LAM);
  root.append(rule(String.raw`\[\sin\theta_c = \frac{1}{n}\]
<p>Inside glass of index \(n\), light meeting the surface beyond \(\theta_c\) is totally reflected. For N-BK7 (\(n = {nBK}\) at 550 nm) \(\theta_c = {critBK}^\circ\); for N-BAK4 (\(n = {nBA}\)) it is \({critBA}^\circ\). A Porro prism meets the axial ray at 45°, so the margin inside the glass is \(45^\circ - \theta_c\): the cone of an objective stays totally reflected up to f/{fBK} in N-BK7 and f/{fBA} in N-BAK4.</p>`,
    String.raw`Only for rays in the plane of the face's normal and the axis; skew rays and the field angle shift the margin. Total reflection is total only if nothing touches the face: dirt, glue or a second glass closer than about a wavelength lets light through (frustrated TIR).`, { nBK: fmt(bk, 4), critBK: fmt(critical(bk) / D2R, 3), nBA: fmt(ba, 4), critBA: fmt(critical(ba) / D2R, 3), fBK: fmt(fastestN(bk), 2), fBA: fmt(fastestN(ba), 2) }));
  root.append(theory('Reflection with nowhere to go', String.raw`
<div class="theory-cols"><div>
<h3>The critical angle and the evanescent wave</h3>
<p>Snell's law \(n\sin\theta = \sin\theta'\) has no real solution in the air once \(n\sin\theta > 1\). The transmitted wave still exists, but its direction cosine across the surface is imaginary, \(\cos\theta' = i\sqrt{n^2\sin^2\theta - 1}\): it travels along the surface and decays away from it as \(e^{-\kappa z}\), with</p>
\[\kappa = \frac{2\pi}{\lambda}\sqrt{n^2\sin^2\theta - 1}.\]
<p>The amplitude falls by \(1/e\) in \(1/\kappa\) and the intensity in \(1/2\kappa\): at 45° in N-BK7 and 550 nm that is 224 nm and 112 nm. The evanescent wave carries no energy away on average, so both Fresnel coefficients have modulus one: the reflection is total, with no loss at all, where a metal mirror always absorbs part of the light.</p>
<h3>The phase of total reflection</h3>
<p>The reflected light's phase changes differently for the two polarisations (Born &amp; Wolf §1.5.4):</p>
\[\tan\frac{\delta_s}{2} = \frac{\sqrt{n^2\sin^2\theta - 1}}{n\cos\theta},\qquad \tan\frac{\delta_p}{2} = \frac{n\sqrt{n^2\sin^2\theta - 1}}{\cos\theta}.\]
<p>The difference \(\Delta = \delta_p - \delta_s\), with \(\tan(\Delta/2) = \cos\theta\sqrt{\sin^2\theta - 1/n^2}/\sin^2\theta\), peaks at \(\tan(\Delta_\text{max}/2) = (n^2 - 1)/2n\): {peak}° for \(n = 1.51\). Fresnel's rhomb uses two reflections of 45° each (at 48.6° or 54.6° in glass of 1.51) to turn linear into circular polarisation with almost no dependence on wavelength.</p>
<h3>Frustrated total internal reflection</h3>
<p>Bring a second block of glass within a fraction of a wavelength and the evanescent wave reaches it and becomes a travelling wave again: light tunnels across the gap, the optical analogue of quantum tunnelling. For a gap \(d\) the page sums the multiple reflections in the gap (the Airy sum) with \(e^{2i\beta} = e^{-2\kappa d}\):</p>
\[r = r_{12}\,\frac{1 - e^{-2\kappa d}}{1 - r_{12}^2 e^{-2\kappa d}},\qquad T = 1 - |r|^2,\]
<p>so \(T\) falls as \(e^{-2\kappa d}\) for wide gaps. Below the critical angle the same formula is the ordinary thin air film. At 45° in N-BK7 half the light (averaged over the polarisations) crosses a gap of 163 nm, and a gap of a micrometre still lets through 0.04 %. Court and von Willisen applied frustrated TIR to the design of laser cavities.</p>
</div><div>
<h3>Porro prisms</h3>
<p>A pair of right-angle prisms turns the image the right way up in binoculars by four total reflections. The page follows each ray from the objective's pupil through the entrance face (refraction) and the four faces (vector reflection), and multiplies the four reflectances: 1 where the reflection is total, the Fresnel value where the ray meets a face less steeply than the critical angle. In the first prism light polarised along \(x\) is p-polarised at both faces, and in the second prism it is s-polarised, so the share kept is \(\tfrac12(R_{p1}R_{p2}R_{s3}R_{s4} + R_{s1}R_{s2}R_{p3}R_{p4})\).</p>
<p>A ray tilted towards one face meets the other face of the same prism less steeply, so each prism dims two opposite sides of the pupil, and the second prism, turned by 90°, the other two: with a fast objective in N-BK7 the bright exit pupil seen behind the eyepiece takes a squarish outline with grey edges. N-BAK4's higher index lowers \(\theta_c\) by about 1.7° and keeps the pupil round down to about f/3.3. These are computed consequences of the geometry; real binoculars also lose light at the eight air–glass surfaces and to vignetting by the prism housings, which the page leaves out.</p>
<h3>Approximations</h3>
<p>One wavelength (550 nm); plane faces exactly at 45°; light from a point on the axis or at one field angle; polarisation through the second prism without the small rotation that skew rays pick up; no absorption in the glass and no coatings. The side view shows rays in one plane only.</p>
</div></div>`, { peak: fmt(maxRetardance(1.51).D / D2R, 3) }));
  root.append(references([
    'M. Born &amp; E. Wolf, <i>Principles of Optics</i>, 7th ed., Cambridge University Press (1999), §1.5.4: total reflection.',
    'E. Hecht, <i>Optics</i>, 5th ed., Pearson (2017): total internal reflection, the Fresnel rhomb and frustrated TIR.',
    'I. N. Court &amp; F. K. von Willisen, "Frustrated total internal reflection and application of its principle to laser cavity design", <i>Appl. Opt.</i> <b>3</b>, 719–726 (1964).',
    'S. Zhu, A. W. Yu, D. Hawley &amp; R. Roy, "Frustrated total internal reflection: a demonstration and review", <i>Am. J. Phys.</i> <b>54</b>, 601–607 (1986).',
    'SCHOTT AG, <i>Optical Glass – Data Sheets</i> (2023): N-BK7 and N-BAK4.',
  ]));

  return () => [pic, refl, phase, ftir].forEach((x) => x.destroy());
}

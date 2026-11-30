// Lens hoods: which directions of a bright source still light the front element, how long a round
// hood may be before it cuts the picture's corners, and why petal hoods are cut back at the corners.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { lensOf, maxLength, makeHood, roundLimit, litShare, fieldShare, clears, discPoints, frameBorder } from '../lib/hood.js';
import { t, N_ } from '../lib/i18n.js';

const D = Math.PI / 180;
const KINDS = { none: N_('No hood'), round: N_('Round'), petal: N_('Petal') };

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'cinema'] }));
  root.append(idea(String.raw`<p>A bright light just outside the picture, like the Sun, still shines on the front of the lens. Inside, it bounces between the glass surfaces and spreads haze or bright spots over the picture: flare. A lens hood is a tube that throws a shadow over the front glass, like the peak of a cap over your eyes (though a cap shades only from above, a hood all round). It must not be so long that it shows in the picture's corners. The picture's corners need the most room, so many hoods have petals: cut back at the corners, longest above and below.</p>`, [
    'Choose the <strong>round</strong> hood and make it longer and longer: when does it start to darken the picture\'s corners?',
    'Switch to a <strong>petal</strong> hood of the same length: does it shade the lens better or worse than the round one that just fits?',
  ]));

  const ctl = controls({
    hl: { type: 'heading', label: 'Lens' },
    f: { type: 'range', label: 'Focal length', min: 14, max: 300, log: true, value: 50, fmt: (v) => `${Math.round(v)} mm` },
    fmt: { type: 'seg', label: 'Format', value: 'ff', options: [['ff', 'Full frame'], ['apsc', 'APS-C'], ['mft', 'MFT']] },
    N: { type: 'range', label: 'Maximum aperture of the lens (sets the front glass)', min: 1.4, max: 8, log: true, value: 2, fmt: (v) => `f/${fmt(v, 2)}` },
    e: { type: 'range', label: 'Entrance pupil behind the front glass', min: 0, max: 80, step: 1, value: 20, unit: 'mm' },
    hh: { type: 'heading', label: 'Hood' },
    kind: { type: 'seg', label: 'Hood', value: 'petal', options: Object.entries(KINDS) },
    Lh: { type: 'range', label: 'Hood length', min: 2, max: 120, log: true, value: 40, fmt: (v) => `${fmt(v, 3)} mm` },
    flare: { type: 'range', label: 'Hood flare (wall angle)', min: 0, max: 25, step: 0.5, value: 10, unit: '°' },
    hs: { type: 'heading', label: 'Bright source' },
    al: { type: 'range', label: 'Angle from the lens axis', min: 0, max: 89, step: 0.5, value: 40, unit: '°' },
    ps: { type: 'range', label: 'Direction around the axis (0° = along the long side)', min: 0, max: 360, step: 1, value: 0, unit: '°' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const front = stage({ aspect: 1.6, label: 'Front glass, face-on: lit or shaded', draw: drawFront, minH: 230 });
  const map = stage({ aspect: 1.6, label: 'Lit share by source direction', draw: drawMap, minH: 230 });
  const side = stage({ aspect: 2.6, label: 'Cross-section in the source\'s direction (to scale)', draw: drawSide, minH: 160 });
  const curve = stage({ aspect: 1.5, label: '', name: 'Front glass lit by a source in this direction', draw: drawCurve, cls: 'plain', minH: 210 });
  const prof = stage({ aspect: 1.5, label: '', name: 'Hood length around the rim', draw: drawProfile, cls: 'plain', minH: 210 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([h('div.grid-2', {}, front.el, map.el), side.el, h('div.grid-2', {}, card(curve), card(prof))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  let S = null, grid = null, gridKey = '';
  const PTS = new Map(), pts = (r, n) => { const k = `${r}|${n}`; if (!PTS.has(k)) { if (PTS.size > 6) PTS.clear(); PTS.set(k, discPoints(r, n)); } return PTS.get(k); };

  function update() {
    const st = ctl.state, lens = lensOf({ f: st.f, N: st.N, fmt: st.fmt, e: st.e, flare: st.flare }), Lm = maxLength(lens), hood = makeHood(lens, st.kind, st.Lh, Lm);
    const roundMax = roundLimit(lens), petal = makeHood(lens, 'petal', st.Lh, Lm), lit = litShare(lens, hood, st.al * D, st.ps * D, pts(lens.a, 600));
    const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => fieldShare(lens, hood, (sx * lens.W) / 2 / lens.f, (sy * lens.H) / 2 / lens.f));
    const vig = 1 - Math.min(...corners), tDiag = Math.hypot(lens.W, lens.H) / 2 / lens.f, thD = Math.atan(tDiag) / D;
    S = { lens, Lm, hood, roundMax, petal, lit, vig, thD };
    ro.replaceChildren(readouts([
      ['Half field: horizontal, diagonal', `${fmt(Math.atan(lens.W / 2 / lens.f) / D, 3)}°, ${fmt(thD, 3)}°`],
      ['Front glass diameter (just enough)', `${fmt(2 * lens.a, 3)} mm`],
      ['Longest round hood that clears the corners', Number.isFinite(roundMax) ? `${fmt(roundMax, 3)} mm` : t('no limit (the hood flares faster than the corner rays)')],
      ['Petal hood: at the corners, at the sides', `${fmt(petal.Lmin, 3)} mm, ${fmt(petal.Lmax, 3)} mm`],
      ['Front glass lit by the source', `${fmt(100 * lit, 3)} %`],
      ['Corner light cut by the hood', `${fmt(100 * vig, 3)} %`],
    ]));
    calc.say(t('With this hood <strong>{lit} %</strong> of the front glass is lit by a source {al}° off the axis, and the hood cuts <strong>{v} %</strong> of the light reaching the picture\'s corners. A round hood may be <strong>{r}</strong> long before it shows in the corners.', { lit: fmt(100 * lit, 3), al: st.al, v: fmt(100 * vig, 3), r: Number.isFinite(roundMax) ? `${fmt(roundMax, 3)} mm` : t('any length') }));
    calc.set(String.raw`\begin{aligned}
    a &= r_p + e\tan\theta_\text{diag} = ${texNum(lens.rp + lens.e * tDiag, 3)}\ \text{mm}\\
    L_\text{max} &= \frac{R_0 - a}{\tan\theta_\text{diag} - \tan\beta} = ${Number.isFinite(roundMax) ? `${texNum(roundMax, 3)}\\ \\text{mm}` : String.raw`\infty`}\\
    \theta_\text{diag} &= ${texNum(thD, 3)}^\circ
    \end{aligned}`);
    [front, map, side, curve, prof].forEach((x) => x.redraw());
  }

  function drawFront(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!S) return;
    const st = ctl.state, { lens, hood } = S, top = 22, R = Math.min(w, hh - top) / 2 - 10, cx = w / 2, cy = top + (hh - top) / 2, sc = R / lens.R0;
    const tq = Math.tan(st.al * D), qx = tq * Math.cos(st.ps * D), qy = tq * Math.sin(st.ps * D);
    paint(front, { x: 0, y: top, w, h: hh - top }, (u, v, o) => {
      const X = (u * w - cx) / sc, Y = -((top + v * (hh - top)) - cy) / sc, r = Math.hypot(X, Y);
      if (r > lens.R0) { o[0] = o[1] = o[2] = 0.02; return; }
      if (r > lens.a) { o[0] = 0.12; o[1] = 0.12; o[2] = 0.14; return; }
      const lit = st.al < 89.9 && clears(hood, X, Y, qx, qy);
      o[0] = encode(lit ? 0.9 : 0.04); o[1] = encode(lit ? 0.82 : 0.045); o[2] = encode(lit ? 0.6 : 0.07);
    }, JSON.stringify([st, w, hh]));
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.arc(cx, cy, lens.a * sc, 0, 7); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    ctx.fillText(t('lit: {p} %', { p: fmt(100 * S.lit, 3) }), 10, top + 14);
    // where the source is: an arrow
    const ax = Math.cos(st.ps * D), ay = Math.sin(st.ps * D);
    ctx.strokeStyle = '#ffd27a'; ctx.beginPath(); ctx.moveTo(cx + ax * R * 0.95, cy - ay * R * 0.95); ctx.lineTo(cx + ax * (R + 8), cy - ay * (R + 8)); ctx.stroke();
  }

  function drawMap(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!S) return;
    const st = ctl.state, { lens, hood } = S, top = 22, R = Math.min(w, hh - top) / 2 - 12, cx = w / 2, cy = top + (hh - top) / 2, P = pts(lens.a, 120);
    // the lit share on a polar grid (radius: angle from the axis, 0–90°)
    const NA = 30, NP = 72, gk = JSON.stringify([st.f, st.fmt, st.N, st.e, st.kind, st.Lh, st.flare]);
    if (gk !== gridKey) { grid = new Float32Array(NA * NP); for (let i = 0; i < NA; i++) for (let j = 0; j < NP; j++) grid[i * NP + j] = litShare(lens, hood, ((i + 0.5) / NA) * 89.5 * D, (j / NP) * 2 * Math.PI, P); gridKey = gk; }
    paint(map, { x: 0, y: top, w, h: hh - top }, (u, v, o) => {
      const X = u * w - cx, Y = -((top + v * (hh - top)) - cy), r = Math.hypot(X, Y) / R;
      if (r > 1) { o[0] = o[1] = o[2] = 0.02; return; }
      const fi = Math.min(NA - 1, Math.floor(r * NA)), ph = (Math.atan2(Y, X) + 2 * Math.PI) % (2 * Math.PI), fj = Math.floor((ph / (2 * Math.PI)) * NP) % NP, g = grid[fi * NP + fj];
      o[0] = encode(0.05 + 0.85 * g); o[1] = encode(0.05 + 0.75 * g); o[2] = encode(0.08 + 0.45 * g);
    }, JSON.stringify([st.f, st.fmt, st.N, st.e, st.kind, st.Lh, st.flare, w, hh]));
    // the picture's edge
    ctx.strokeStyle = '#6ad7ff'; ctx.lineWidth = 1.5; ctx.beginPath();
    frameBorder(lens, 120).forEach(([tx, ty], i) => { const a = Math.atan(Math.hypot(tx, ty)) / D / 90, p = Math.atan2(ty, tx), x = cx + a * R * Math.cos(p), y = cy - a * R * Math.sin(p); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.closePath(); ctx.stroke(); ctx.lineWidth = 1;
    // the source
    const a = st.al / 90, x = cx + a * R * Math.cos(st.ps * D), y = cy - a * R * Math.sin(st.ps * D);
    ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    for (const g of [30, 60]) { ctx.beginPath(); ctx.arc(cx, cy, (g / 90) * R, 0, 7); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = '10.5px "JetBrains Mono", monospace'; for (const g of [30, 60, 90]) ctx.fillText(`${g}°`, cx + 3, cy + (g / 90) * R - 3);
    ctx.fillText(t('bright: lit; blue: the picture'), 10, top + 14);
  }

  function drawSide(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!S) return;
    const st = ctl.state, { lens, hood } = S, Lfar = hood ? hood.L(st.ps * D) : 0, Lnear = hood ? hood.L(st.ps * D + Math.PI) : 0, zMax = Math.max(Number.isFinite(Lfar) ? Lfar : 0, Number.isFinite(Lnear) ? Lnear : 0, 2 * lens.a) * 1.3, zMin = -lens.e - 5;
    const half = (lens.R0 + zMax * lens.tb) * 1.15, sc = Math.min((w - 20) / (zMax - zMin), (hh - 30) / (2 * half)), x0 = (w - (zMax - zMin) * sc) / 2 - zMin * sc, cy = hh / 2 + 8, X = (z) => x0 + z * sc, Y = (y) => cy - y * sc;
    // front glass and pupil
    ctx.strokeStyle = 'rgba(150,200,255,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0), Y(lens.a)); ctx.lineTo(X(0), Y(-lens.a)); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.moveTo(X(-lens.e), Y(lens.rp)); ctx.lineTo(X(-lens.e), Y(-lens.rp)); ctx.stroke(); ctx.lineWidth = 1;
    // hood walls in this plane (side towards the source: +, opposite: −)
    if (hood) for (const [sg, L] of [[1, Lfar], [-1, Lnear]]) { ctx.strokeStyle = '#c18cff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(0), Y(sg * lens.R0)); ctx.lineTo(X(L), Y(sg * (lens.R0 + L * lens.tb))); ctx.stroke(); ctx.lineWidth = 1; }
    // the picture's edge rays in this plane (from the pupil's rim)
    const tEdge = Math.min(Math.abs(lens.W / 2 / Math.max(1e-9, Math.abs(Math.cos(st.ps * D)))), Math.abs(lens.H / 2 / Math.max(1e-9, Math.abs(Math.sin(st.ps * D))))) / lens.f;
    ctx.strokeStyle = 'rgba(106,215,255,0.55)';
    for (const sg of [1, -1]) for (const u of [-lens.rp, lens.rp]) { ctx.beginPath(); ctx.moveTo(X(-lens.e), Y(u)); ctx.lineTo(X(zMax), Y(u + (zMax + lens.e) * sg * tEdge)); ctx.stroke(); }
    // source rays
    const tq = Math.tan(st.al * D);
    ctx.strokeStyle = 'rgba(255,210,122,0.8)';
    for (let k = -4; k <= 4; k++) { const y0 = (k / 4) * lens.a, ok = clears(hood, y0 * Math.cos(st.ps * D), y0 * Math.sin(st.ps * D), tq * Math.cos(st.ps * D), tq * Math.sin(st.ps * D)); ctx.setLineDash(ok ? [] : [3, 4]); ctx.beginPath(); ctx.moveTo(X(0), Y(y0)); ctx.lineTo(X(zMax), Y(y0 + zMax * tq)); ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '10.5px "JetBrains Mono", monospace'; ctx.fillText(t('dashed: blocked by the hood'), 10, hh - 8);
  }

  function drawCurve(ctx, w, hh) {
    if (!S) return;
    const st = ctl.state, { lens, Lm } = S, P = pts(lens.a, 300), as = Array.from({ length: 46 }, (_, i) => 2 * i);
    const hoods = [[null, 'rgba(255,255,255,0.5)', N_('no hood')], [makeHood(lens, 'round', Number.isFinite(S.roundMax) ? S.roundMax : st.Lh, Lm), '#ffb547', N_('round, as long as fits')], [makeHood(lens, 'round', st.Lh, Lm), '#ff6a5a', N_('round, this length')], [makeHood(lens, 'petal', st.Lh, Lm), '#c18cff', N_('petal, this length')]];
    const edge = Math.atan(Math.min(Math.abs(lens.W / 2 / Math.max(1e-9, Math.abs(Math.cos(st.ps * D)))), Math.abs(lens.H / 2 / Math.max(1e-9, Math.abs(Math.sin(st.ps * D))))) / lens.f) / D;
    plot(ctx, w, hh, {
      title: 'Front glass lit by a source in this direction', x: { min: 0, max: 90, label: 'angle of the source from the axis (°)' }, y: { min: 0, max: 1.05, label: 'lit share' },
      series: hoods.map(([hd, col, lab]) => ({ data: as.map((a) => [a, litShare(lens, hd, a * D, st.ps * D, P)]), color: col, width: 1.8, label: t(lab) })),
      vlines: [{ x: edge, color: 'rgba(106,215,255,0.6)' }, { x: st.al, color: 'rgba(255,255,255,0.4)' }], legend: true,
    });
  }

  function drawProfile(ctx, w, hh) {
    if (!S) return;
    const st = ctl.state, { lens, Lm } = S, bins = Lm.length, ph = Array.from({ length: bins }, (_, i) => (360 * i) / bins), petal = makeHood(lens, 'petal', st.Lh, Lm);
    plot(ctx, w, hh, {
      title: 'Hood length around the rim', x: { min: 0, max: 360, label: 'direction around the axis (°)' }, y: { min: 0, max: Math.min(150, Math.max(st.Lh, S.roundMax) * 1.3), label: 'length (mm)' },
      series: [
        { data: ph.map((p, i) => [p, Math.min(150, Lm[i])]), color: 'rgba(106,215,255,0.7)', width: 1.4, dash: [5, 3], label: t('longest that clears the picture') },
        { data: ph.map((p) => [p, petal.L(p * D)]), color: '#c18cff', width: 2.2, label: t('petal hood') },
        { data: [[0, st.Lh], [360, st.Lh]], color: '#ff6a5a', width: 1.4, label: t('round hood') },
      ], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[L_\text{max} = \frac{R_0 - a}{\tan\theta_\text{diag} - \tan\beta}\]
<p>A round hood of base radius \(R_0\) over a beam footprint of radius \(a\) on the front glass may be this long before it cuts the corners (\(\theta_\text{diag}\): half the diagonal field; \(\beta\): the hood's flare). For a 50 mm lens on full frame (half diagonal 23.4°) with 3.4 mm to spare and a 10° flare, that is 13.4 mm: round hoods for normal lenses are short. A 40 mm petal hood keeps its full length above and below the picture (the narrow direction, half field 13.5°), is cut to 25.5 mm at its left and right (19.8°) and to 13.4 mm at the corners.</p>`,
    String.raw`The rule is exact for a straight or conical wall and a circular pupil; it ignores the rest of the lens barrel. When the wall flares at least as fast as the corner rays leave (\(\tan\beta \ge \tan\theta_\text{diag}\), from about 123 mm on full frame with a 10° flare), no round hood is too long, and round and petal hoods of the same length are the same. Hoods only shade the front glass from sources outside the picture: a bright source inside the frame still causes flare, and a hood that is turned on its bayonet so the petals are not aligned with the frame cuts the corners.`));
  root.append(theory('Shading the front glass', String.raw`
<div class="theory-cols"><div>
<h3>Geometry</h3>
<p>The beams of all points of the frame cover a disc of radius \(a = r_p + e\tan\theta_\text{diag}\) on the front glass, with \(r_p = f/2N\) the entrance pupil's radius and \(e\) its depth behind the glass; the glass is taken 2 % larger, and the hood's base 3 mm wider still. The hood's wall is the surface \(r = R_0 + z\tan\beta\) and its mouth is at height \(L(\phi)\), which for a petal hood depends on the direction \(\phi\) around the axis. A straight ray from a point \(\mathbf{p}\) on the glass with slope \(\mathbf{q}\) meets the wall where \(|\mathbf{p} + z\mathbf{q}| = R_0 + z\tan\beta\), a quadratic in \(z\); it is blocked if that happens below the mouth, \(z < L(\phi)\).</p>
<h3>How much of the glass is lit</h3>
<p>For a source at angle \(\alpha\) from the axis the page tests 600 points spread evenly over the glass. For a cylinder of radius \(R\) and length \(L\) the lit part is the overlap of the glass with the mouth's shadow, a disc of radius \(R\) shifted by \(L\tan\alpha\), and its area has a closed form; the sampled shares match it. The polar map repeats the test for every direction of the source: inside the blue outline the source is in the picture, and no hood can help.</p>
</div><div>
<h3>Not cutting the picture</h3>
<p>The picture's rays leave the entrance pupil towards every point of the frame's border. For each direction around the axis the page finds the lowest height at which such a ray meets the wall: the longest the hood may be there. A round hood must stay below the shortest of these, set by the corners; a petal hood follows them (just inside, smoothed), long where the frame is narrow and short at the corners. Rays of the frame's corners meet the wall at the azimuths of the corners shifted by the pupil's size, so the petals' cut-outs are wider than the corners themselves.</p>
<h3>Approximations</h3>
<p>Straight rays; the lens is reduced to its front glass and entrance pupil; flare is represented by the lit share of the front glass, not computed through the lens (see the flare laboratory for ghosts); light scattered by the inside of the hood is ignored (real hoods are flocked or ribbed for that).</p>
</div></div>`));
  root.append(references([
    'S. F. Ray, <i>Applied Photographic Optics</i>, 3rd ed., Focal Press (2002).',
    'W. J. Smith, <i>Modern Optical Engineering</i>, 4th ed., McGraw-Hill (2008).',
  ]));

  return () => { [front, map, side, curve, prof].forEach((x) => x.destroy()); };
}

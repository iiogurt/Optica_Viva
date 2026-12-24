// Mission: a portrait session, from camera distance to the size of the light.
import { h, controls, stage, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc, missionStep } from '../lib/page.js';
import { MODULES } from '../app.js';
import { SENSORS } from '../lib/sensors.js';
import { plan, FRAMINGS } from '../lib/portrait.js';
import { t, N_ } from '../lib/i18n.js';
import { x as expl } from '../lib/explain.js';
import { latest } from '../lib/compute.js';
import { passes } from '../lib/budget.js';
import { paint, bilinear, encode, keyOf } from '../lib/pixels.js';
import { aces } from '../lib/flarescene.js';

// option names of js/lib/portrait.js, translated by the toolkit
N_('Head and shoulders'); N_('Half body'); N_('Full body');
const titleOf = (id) => MODULES.find((m) => m.id === id)?.title || id;
const cm = (m) => (!isFinite(m) ? '∞' : m < 1 ? (m * 100).toFixed(m < 0.1 ? 1 : 0) + ' cm' : m.toFixed(2) + ' m');

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'video'] }));
  root.append(idea(String.raw`<p>A flattering portrait starts with where you stand, not with the lens. From close up, the nose is much nearer to the camera than the ears and looks too big; from a few metres away the face looks as we know it. The lens is then chosen to fill the frame from that distance.</p>
<p>Next comes the aperture: wide enough to blur the background into soft colour, but not so wide that one eye is sharp and the other is not. Finally the light: a large light close to the face wraps around it gently, a small one gives hard shadows. This mission works out all four for your camera and room.</p>`, [
    'Move the <strong>camera distance</strong> from 0.8 m to 3 m and watch the nose enlargement fall.',
    'Change the distance but keep the framing: the depth of field across the face stays the same. Why?',
    'Move the <strong>background</strong> from 1 m to 6 m behind the subject: the blur grows and the background gets darker.',
  ]));

  const ctl = controls({
    sensor: { type: 'select', label: 'Camera sensor', value: 'ff', options: ['ff', 'apsc', 'mft', 'phone'].map((k) => [k, SENSORS[k].name]) },
    framing: { type: 'seg', label: 'Framing', value: 'head', options: Object.entries(FRAMINGS).map(([k, f]) => [k, f[0]]) },
    d: { type: 'range', label: 'Camera distance to the face', min: 0.5, max: 8, log: true, value: 2, unit: 'm' },
    N: { type: 'range', label: 'Aperture', min: 1.2, max: 11, log: true, value: 2, fmt: (v) => 'f/' + v.toPrecision(2) },
    B: { type: 'range', label: 'Background behind the subject', min: 0.3, max: 10, log: true, value: 3, unit: 'm' },
    light: { type: 'range', label: 'Light diameter (softbox)', min: 0.05, max: 2, log: true, value: 0.9, unit: 'm' },
    ld: { type: 'range', label: 'Light distance to the face', min: 0.4, max: 4, log: true, value: 1.2, unit: 'm' },
  }, () => update());
  const calc = liveCalc('Your plan');
  const steps = [
    missionStep(1, expl('Distance and lens'), 'perspective', titleOf('perspective')),
    missionStep(2, expl('Aperture'), 'dof', titleOf('dof')),
    missionStep(3, expl('Background'), 'bokeh', titleOf('bokeh')),
    missionStep(4, expl('Light'), 'lighting', titleOf('lighting')),
  ];
  const view = stage({ aspect: 2.6, label: 'Seen from above: camera, sharp zone, face, light and background (sideways distances compressed)', draw: drawTop, minH: 200 });
  const shot = stage({ aspect: 2 / 3, label: 'Your photograph, computed from the plan', draw: drawShot, minH: 300, maxH: 620 });
  root.append(lab([h('div.mission-shot', {}, h('div.msteps', {}, ...steps.map((s) => s.el)), shot.el), view.el], [h('div.card', {}, ctl.el), calc.el]));

  // The photograph the plan gives (js/lib/portrait.js), rendered in the compute worker at about the
  // canvas's resolution and drawn through the image pipeline.
  const shotJob = latest('portrait');
  let SHOT = null;
  // a quick picture at once, the full-resolution one with 2 × 2 rays per pixel once the controls
  // settle (360 × 540 takes 287 ms on the reference machine); up to the canvas's device pixels where
  // the compute budget allows, and without the quick picture where the full one fits within a frame
  let refineTimer = 0;
  function renderShot() {
    const dev = Math.round((shot.w || 0) * (shot.dpr || 1)), W0 = Math.max(120, Math.min(360, dev));
    const z = passes({ draft: Math.round(W0 / 2), full: W0, max: Math.max(W0, dev), cost: [360, 287], step: 2 });
    const st = P.st, S = P.S, W = z.full, H = Math.round(W * 1.5);
    const args = { sw: Math.min(S.w, S.h), sh: Math.max(S.w, S.h), f: P.f * 1000, N: st.N, d: st.d, B: st.B, light: st.light, ld: st.ld, Hf: FRAMINGS[st.framing][1] };
    clearTimeout(refineTimer);
    const full = () => shotJob('portraitShot', { ...args, W, H, ss: 2 }).then((r) => { SHOT = r; shot.redraw(); }, () => {});
    if (!z.draft) { full(); return; }
    shotJob('portraitShot', { ...args, W: z.draft, H: Math.round(z.draft * 1.5) }).then((r) => { SHOT = r; shot.redraw(); }, () => {});
    refineTimer = setTimeout(full, 400);
  }
  function drawShot(ctx, w, hh) {
    ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, w, hh);
    if (!SHOT) return;
    const { rgb, W, H } = SHOT, sc = Math.min(w / W, hh / H), dw = W * sc, dh = H * sc, R = new Float32Array(W * H), G = new Float32Array(W * H), B = new Float32Array(W * H);
    if (!SHOT.planes) { for (let k = 0; k < W * H; k++) { R[k] = rgb[k * 3]; G[k] = rgb[k * 3 + 1]; B[k] = rgb[k * 3 + 2]; } SHOT.planes = [R, G, B]; }
    const [r, g, b] = SHOT.planes;
    paint(shot, { x: (w - dw) / 2, y: (hh - dh) / 2, w: dw, h: dh }, (u, v, o) => {
      const x = u * W - 0.5, y = v * H - 0.5;
      o[0] = encode(aces(bilinear(r, W, H, x, y) * 1.4)); o[1] = encode(aces(bilinear(g, W, H, x, y) * 1.4)); o[2] = encode(aces(bilinear(b, W, H, x, y) * 1.4));
    }, keyOf(SHOT));
  }
  shot.resized = () => P && renderShot();

  let P = null;
  function update() {
    const st = ctl.state;
    P = { st: { ...st }, ...plan({ sensor: st.sensor, framing: st.framing, d: st.d, N: st.N, B: st.B, light: st.light, ld: st.ld }) };
    const r = P, fmm = r.f * 1000;
    steps[0].set({
      answer: expl('{f} mm <small>at {d} m</small>', { f: fmm.toFixed(0), d: st.d.toFixed(1) }),
      why: (r.nose > 0.05
        ? expl('From {d} m the nose is drawn <strong>{p} %</strong> larger, relative to the ears, than from far away; step back to about {n} m to bring it below 5 %.', { d: st.d.toFixed(1), p: (r.nose * 100).toFixed(0), n: r.natural.toFixed(1) })
        : expl('From {d} m the nose is drawn <strong>{p} %</strong> larger, relative to the ears, than from far away, which looks natural.', { d: st.d.toFixed(1), p: (r.nose * 100).toFixed(0) }))
        + ' ' + expl('A {f} mm lens then fills the frame.', { f: fmm.toFixed(0) }),
      tex: String.raw`f = \frac{h_\text{sensor}\,d}{H_\text{frame} + h_\text{sensor}} = ${texNum(fmm, 3)}\ \text{mm}`,
    });
    const STOPS = [1.2, 1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16];
    const nRec = Math.max(st.N, STOPS.find((v) => v >= r.nFace - 0.05) ?? 16);
    steps[1].set({
      answer: expl('f/{rec} <small>(sharp zone {dof} at f/{N})</small>', { rec: nRec.toPrecision(2), dof: cm(r.dof), N: st.N.toPrecision(2) }),
      why: r.dof >= 0.06
        ? expl('At f/{N} about {dof} around the eyes is sharp, enough for both eyes in a three-quarter view.', { N: st.N.toPrecision(2), dof: cm(r.dof) })
        : expl('At f/{N} only {dof} is sharp; close down to about f/{rec} to keep both eyes sharp when the face is turned, or keep the face square to the camera.', { N: st.N.toPrecision(2), dof: cm(r.dof), rec: (STOPS.find((v) => v >= r.nFace - 0.05) ?? 16).toPrecision(2) }),
      tex: String.raw`\text{DoF} \approx \frac{2Nc\,d^2}{f^2} = ${texNum(r.dof * 100, 3)}\ \text{cm}`,
    });
    steps[2].set({
      answer: expl('{p} % <small>of the frame per blur disc</small>', { p: (r.bgShare * 100).toFixed(1) }),
      why: expl('A point of light {b} m behind the subject becomes a disc {disc} mm wide on the sensor.', { b: st.B.toFixed(1), disc: (r.bg * 1000).toFixed(2) }) + ' '
        + (r.bgShare > 0.03 ? expl('That melts the background into soft shapes.') : r.bgShare > 0.01 ? expl('The background is soft but still recognisable.') : expl('The background stays fairly sharp: open up, step closer or move the subject away from the wall.')),
      tex: String.raw`c_\text{bg} = \frac{f^2}{N(d-f)}\cdot\frac{B}{d+B}`,
    });
    const deg = (r.ang * 180 / Math.PI).toFixed(0);
    steps[3].set({
      answer: r.ang > 0.5 ? expl('{a}° wide <small>(soft light)</small>', { a: deg }) : r.ang > 0.2 ? expl('{a}° wide <small>(medium light)</small>', { a: deg }) : expl('{a}° wide <small>(hard light)</small>', { a: deg }),
      why: (r.ang < 0.5
        ? expl('A {size} light at {d} m looks {a}° wide from the face; bring it closer, to about its own diameter, for soft light.', { size: cm(st.light), d: st.ld.toFixed(1), a: deg })
        : expl('A {size} light at {d} m looks {a}° wide from the face.', { size: cm(st.light), d: st.ld.toFixed(1), a: deg }))
        + ' ' + expl('The background {b} m behind gets {s} stops less light than the face.', { b: st.B.toFixed(1), s: r.fall.toFixed(1) }),
      tex: String.raw`\theta = 2\arctan\frac{S}{2d} = ${texNum(r.ang * 180 / Math.PI, 3)}^\circ`,
    });
    calc.say(t('<strong>{fmm} mm · {d} m · f/{nRec} · {v4} light at {ld} m</strong>. The nose is {v6} % enlarged, {v7} of depth is sharp at f/{N}, and background lights become discs {v9} % of the frame wide.', { fmm: fmm.toFixed(0), d: st.d.toFixed(1), nRec: nRec.toPrecision(2), v4: cm(st.light), ld: st.ld.toFixed(1), v6: (r.nose * 100).toFixed(0), v7: cm(r.dof), N: st.N.toPrecision(2), v9: (r.bgShare * 100).toFixed(1) }));
    calc.set(String.raw`\begin{aligned}
    c &= ${texNum(r.c * 1e6, 3)}\ \mu\text{m}\ (\text{diagonal}/1500)\\
    \text{near}, \text{far} &= ${texNum(r.near, 4)},\ ${texNum(r.far, 4)}\ \text{m}
    \end{aligned}`);
    view.redraw();
    renderShot();
  }

  // Top view (not to scale across): camera on the left, the face, the background, and the light.
  function drawTop(ctx, w, hh) {
    ctx.clearRect(0, 0, w, hh);
    if (!P) return;
    const { st } = P, total = st.d + st.B + 0.3, sx = (w - 60) / total, X = (z) => 30 + z * sx, cy = hh / 2 + 14;
    // sharp zone
    ctx.fillStyle = 'rgba(107,227,164,0.18)'; ctx.fillRect(X(st.d - (st.d - P.near)), cy - 40, Math.max(2, (Math.min(P.far, total) - P.near) * sx), 80);
    // camera
    ctx.fillStyle = '#e9ebf3'; ctx.fillRect(X(0) - 12, cy - 9, 18, 18); ctx.fillRect(X(0) + 6, cy - 5, 8, 10);
    // face
    ctx.beginPath(); ctx.arc(X(st.d), cy, Math.max(4, 0.1 * sx), 0, 2 * Math.PI); ctx.fillStyle = '#ffd27a'; ctx.fill();
    // background wall
    ctx.strokeStyle = '#9aa1b5'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(st.d + st.B), 12); ctx.lineTo(X(st.d + st.B), hh - 12); ctx.stroke();
    // light 40° to the side of the camera axis, facing the face; (z along the axis, x across)
    const a = (40 * Math.PI) / 180, zl = st.d - st.ld * Math.cos(a), xl = st.ld * Math.sin(a);
    const sy = Math.min(sx, (hh / 2 - 22) / (xl + st.light / 2)), Y = (x) => cy - x * sy; // across: compressed to fit
    const hs = st.light / 2, lx = X(zl), ly = Y(xl);
    ctx.strokeStyle = '#ffb547'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X(zl - hs * Math.sin(a)), Y(xl - hs * Math.cos(a))); ctx.lineTo(X(zl + hs * Math.sin(a)), Y(xl + hs * Math.cos(a))); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,181,71,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(X(st.d), Y(0)); ctx.stroke();
    ctx.fillStyle = '#9aa1b5'; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(t('camera'), X(0), cy + 28); ctx.fillText(t('face'), X(st.d), cy + 30); ctx.fillText(t('background'), X(st.d + st.B), hh - 2);
    ctx.fillStyle = '#6be3a4'; ctx.fillText(t('sharp zone {v1}', { v1: cm(P.dof) }), X(st.d), cy - 46);
    ctx.fillStyle = '#ffb547'; ctx.fillText(t('light'), lx, Math.max(12, ly - 10));
  }

  update();

  root.append(rule(String.raw`\[\text{DoF} \approx \frac{2Nc\,(1+m)}{m^2}\]
<p>For the same framing (the same magnification \(m\)), depth of field depends only on the f-number, not on the focal length or the distance. A head-and-shoulders portrait on full frame (\(m \approx 1/15\)) at f/2 keeps about 3 cm sharp, whether you use 50 mm at 0.8 m or 135 mm at 2.2 m. What distance does change is perspective (the nose) and how much background fits behind the head, which is why longer lenses blur it into a smaller, softer patch.</p>`,
    String.raw`The circle of confusion \(c\) assumes a normal print viewed at a normal distance; a 100 % view on a screen needs closer to two pixels, which halves the depth of field. The formula is for subjects much farther than the focal length (true for portraits), and real lenses differ in how pleasantly they blur.`));

  root.append(theory('How the plan is computed', String.raw`
<div class="theory-cols"><div>
<h3>Distance, perspective and focal length</h3>
<p>The tip of the nose is taken 11.8 cm in front of the plane of the ears, as in the perspective laboratory, so its size relative to the ears is \((d + 0.01)/(d - 0.108)\). The focal length that makes the scene height \(H\) fill the sensor's long side \(h\) follows from the thin-lens magnification \(m = h/H = f/(d-f)\): \(f = hd/(H + h)\).</p>
<h3>Depth of field</h3>
<p>The near and far limits use the thin-lens formulas of the depth-of-field laboratory with \(c = \text{diagonal}/1500\) (29 µm on full frame). For a three-quarter view, the two eyes are about 6 cm apart in depth; the suggested aperture is the widest that keeps that much sharp, from \(\text{DoF} \approx 2Ncd^2/f^2\).</p>
</div><div>
<h3>Background blur</h3>
<p>A point at distance \(d + B\) images to a disc \(c_\text{bg} = \frac{f}{N}\cdot\frac{f\,B}{(d+B)(d-f)}\) on the sensor; the page reports it as a share of the frame's long side, the visual size of out-of-focus lights.</p>
<h3>Light</h3>
<p>The light's apparent size \(2\arctan(S/2d)\) sets how gradually the face turns from lit to shadow and how soft the shadows are, and the background's falloff in stops follows the inverse-square law from the light, as in the lighting laboratory (light 40° to the side, 25° high).</p>
</div></div>`));
  root.append(references([
    'S. F. Ray, <i>Applied Photographic Optics</i>, 3rd ed., Focal Press (2002): depth of field and perspective.',
    'F. Hunter, S. Biver and P. Fuqua, <i>Light: Science and Magic</i>, 5th ed., Routledge (2015): portrait lighting.',
    'H. M. Merklinger, <i>The INs and OUTs of FOCUS</i> (1992): background blur as a share of the frame.',
  ]));
  return () => { clearTimeout(refineTimer); SHOT = null; [view, shot].forEach((s) => s.destroy()); };
}

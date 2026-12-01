// Blooming and smear in CCDs. A pixel holds at most its full-well charge; in a CCD without an
// anti-blooming drain the excess spills along the column (the channel stops block it sideways),
// filling neighbours up and down until it is used up. A frame-transfer CCD without a mechanical
// shutter keeps collecting light while the image is shifted into the storage area, so every pixel
// picks up a little from every other row of its column: a vertical smear streak. An interline CCD
// leaks a small share of the light into its shielded vertical registers in the same way.

// Spill the charge above the full well q along each column, alternately up and down, conserving it.
// img: Float64Array(w·h) of electrons (modified in place); returns the charge that ran off the ends.
export function bloom(img, w, h, fwc) {
  let lost = 0;
  for (let x = 0; x < w; x++) {
    let y = 0;
    // a bloom can reach another saturated run further along the column; scan again until none is left
    for (let pass = 0; pass < h; pass++) {
      let any = false;
      for (let k = 0; k < h; k++) if (img[k * w + x] > fwc + 1e-9) { any = true; break; }
      if (!any) break;
      y = 0;
    while (y < h) {
      if (img[y * w + x] <= fwc) { y++; continue; }
      // a run of saturated pixels and its excess
      let y0 = y, y1 = y, E = 0;
      while (y1 < h && img[y1 * w + x] > fwc) { E += img[y1 * w + x] - fwc; img[y1 * w + x] = fwc; y1++; }
      // fill outwards, one pixel up then one down
      let up = y0 - 1, dn = y1, turn = 0;
      while (E > 1e-9 && (up >= 0 || dn < h)) {
        const yy = turn % 2 === 0 ? (up >= 0 ? up-- : dn++) : (dn < h ? dn++ : up--);
        turn++;
        const k = yy * w + x, room = fwc - img[k];
        if (room > 0) { const add = Math.min(room, E); img[k] += add; E -= add; }
      }
      lost += E;
      y = Math.max(y1, dn);
    }
    }
  }
  return lost;
}

// Frame-transfer smear: during a transfer of tr seconds the image crosses all h rows, spending tr/h
// under each; a pixel collects the scene rate of every other row of its column for that time.
// rate: electrons per second per pixel (Float64Array w·h); returns the smear image (electrons).
export function smearFT(rate, w, h, tr) {
  const out = new Float64Array(w * h), dt = tr / h;
  for (let x = 0; x < w; x++) {
    let col = 0;
    for (let y = 0; y < h; y++) col += rate[y * w + x];
    for (let y = 0; y < h; y++) out[y * w + x] = dt * (col - rate[y * w + x]);
  }
  return out;
}

// Interline-transfer smear: a fraction f of the light falling on a pixel's neighbourhood leaks into
// the vertical register while the charge is read out over the readout time tro: the same column sum,
// weighted by f instead of transfer time over exposure.
export const smearIL = (rate, w, h, tro, f) => smearFT(rate, w, h, tro * f);

// A night scene: stars of a range of brightness and one very bright star, as photo-electrons per
// second per pixel; Gaussian images of rms s pixels.
export function scene(w = 200, h = 140, s = 1.1) {
  const r = new Float64Array(w * h), stars = [[0.5, 0.45, 2e6], [0.2, 0.25, 4e4], [0.78, 0.7, 1.5e4], [0.3, 0.78, 6e3], [0.66, 0.2, 2.5e4], [0.88, 0.35, 3e3], [0.12, 0.6, 1e4], [0.42, 0.9, 2e3], [0.58, 0.62, 8e3]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = 2; // sky
    for (const [u, q, f] of stars) { const dx = x - u * w, dy = y - q * h; v += (f / (2 * Math.PI * s * s)) * Math.exp(-(dx * dx + dy * dy) / (2 * s * s)); }
    r[y * w + x] = v;
  }
  return r;
}

// The recorded frame for an exposure of t seconds: kind 'ccd' (blooming, frame-transfer smear with
// transfer time tr), 'ccdab' (anti-blooming drain: clipped at the full well, smear stays), 'il'
// (interline: anti-blooming, small leakage smear), 'cmos' (clipped, no smear).
export function frame(rate, w, h, { t = 1, fwc = 50000, kind = 'ccd', tr = 0.005, leak = 1e-4, tro = 0.05 }) {
  const img = new Float64Array(w * h);
  for (let i = 0; i < w * h; i++) img[i] = rate[i] * t;
  let sm = null;
  if (kind === 'ccd' || kind === 'ccdab') sm = smearFT(rate, w, h, tr);
  else if (kind === 'il') sm = smearIL(rate, w, h, tro, leak);
  if (sm) for (let i = 0; i < w * h; i++) img[i] += sm[i];
  let lost = 0;
  if (kind === 'ccd') lost = bloom(img, w, h, fwc);
  else for (let i = 0; i < w * h; i++) if (img[i] > fwc) img[i] = fwc;
  return { img, lost };
}

// One column only (h values of electrons per second): the same models, for charts that need only the
// bright star's column.
export function columnFrame(rateCol, h, o) {
  const r = Float64Array.from(rateCol);
  return frame(r, 1, h, o);
}

// Length (rows) of the bloom from a star depositing Q electrons in one column-run: about Q/fwc rows.
export const bloomRows = (Q, fwc) => Math.ceil(Q / fwc);

// Scattering by the rounded edge of an opaque sheet of any radius, from a knife edge to a mirror-like
// rounding: the exact solution for a perfectly conducting parabolic cylinder (Epstein 1914; Rice
// 1954), whose radius of curvature at the vertex is a. With X + iY = (u + iv)²/2 the sheet lies along
// +X inside v = v₀ = √a, and with p = √(2k) u, q = √(2k) v the Helmholtz equation separates into
//   P″ + (p²/4 − τ) P = 0,  Q″ + (q²/4 + τ) Q = 0   (the edge: q₀ = √(2ka)).
// For a plane wave travelling at angle α from +X (0 < α < π) and a far observer at angle φ
// (0 < φ < π) the scattered field is D e^{ikr}/√r (e^{−iωt}). Summing the modes by a contour integral and
// splitting D_ν with its connection formula leaves the shadow boundary's pole in closed form and an
// integral over real τ that decays like 1/cosh πτ:
//   D = −e^{iπ/4} S / (2√k cos(α/2) sin(φ/2)),  w = tan(α/2) cot(φ/2),
//   S = [1/(1 − w) + ½ ∫ w^{−½+iτ} ρ(τ) / cosh(πτ) dτ] / √(2π),
// with Y the outgoing solution of Y″ + (q²/4 − τ) Y = 0 and
//   ρ = Y(−q₀)/Y(q₀) for E along the edge, ρ = −Y′(−q₀)/Y′(q₀) for H along it.
// For a = 0, ρ = ±1 and S = √(2/π)/(1 − w²) or √(2/π) w/(1 − w²): Sommerfeld's half-plane as Keller
// writes it. For a ≫ λ the lit side tends to geometrical optics, the far side to creeping waves.

// ρ(τ)/(2 cosh πτ) for both polarisations: started from a WKB wave far out, where it is accurate, and
// integrated inwards (the stable direction) in Taylor steps of order 20.
function ratios(tau, q0) {
  // outside every turning point, P = q²/4 − τ ≥ 80 and large against τ's scale
  let q = Math.max(q0, 2 * Math.sqrt(Math.max(0, tau) + 80 + 2 * Math.sqrt(Math.abs(tau))));
  const P = q * q / 4 - tau;
  // logarithmic derivative iE − E′/2E with E = √P − P″/8P^{3/2} + 5P′²/32P^{5/2}
  const e = (x) => { const p = x * x / 4 - tau; return Math.sqrt(p) - 1 / (16 * p ** 1.5) + (5 * x * x) / (128 * p ** 2.5); };
  const E = e(q), dE = (e(q + 1e-3) - e(q - 1e-3)) / 2e-3;
  let y = [1, 0], d = [-dE / (2 * E), E], at = null, L = 0;
  const go = (to) => {
    while (q > to + 1e-13) {
      const c0 = q * q / 4 - tau, step = -Math.min(q - to, 1.5 / Math.sqrt(Math.abs(c0) + Math.abs(q) + 1));
      for (const m of [0, 1]) {
        // (n+2)(n+1) a_{n+2} = −(c₀ a_n + (q/2) a_{n−1} + a_{n−2}/4)
        let a0 = 0, a1 = 0, a2 = y[m], a3 = d[m], Y = a2 + a3 * step, D = a3, pw = step;
        for (let n = 0; n < 20; n++) {
          const v = -(c0 * a2 + (q / 2) * a1 + a0 / 4) / ((n + 2) * (n + 1));
          D += v * (n + 2) * pw; pw *= step; Y += v * pw;
          a0 = a1; a1 = a2; a2 = a3; a3 = v;
        }
        y[m] = Y; d[m] = D;
      }
      q += step;
      // through a barrier Y grows beyond the range of a double: keep its size apart
      const m = Math.abs(y[0]) + Math.abs(y[1]);
      if (m > 1e100) { for (const k of [0, 1]) { y[k] /= m; d[k] /= m; } L += Math.log(m); }
    }
  };
  const div = (a, b, s) => { const m = b[0] ** 2 + b[1] ** 2; return [(s * (a[0] * b[0] + a[1] * b[1])) / m, (s * (a[1] * b[0] - a[0] * b[1])) / m]; };
  go(q0); at = [[...y], [...d]]; L = 0;
  go(-q0);
  const g = Math.exp(L - Math.PI * Math.abs(tau)) / (1 + Math.exp(-2 * Math.PI * Math.abs(tau))); // 1/(2 cosh πτ)
  return [div(y, at[0], g), div(d, at[1], -g)];
}

// |D|²·k for both polarisations at each propagation angle in alphas, observer at phi:
// returns [[E along the edge, H along the edge], …]. ka = 2πa/λ. h: step in τ.
export function roundedEdge(ka, alphas, phi = Math.PI / 2, h = 0.15) {
  const q0 = Math.sqrt(2 * ka), t0 = (q0 * q0) / 4;
  // ρ/cosh πτ falls like e^{−π|τ|} below 0, stays of order one up to the turning point τ = q₀²/4 and
  // then falls like exp(−(4/3)Δ^{3/2}/√t0)
  const top = Math.ceil((t0 + 9 + 6 * Math.cbrt(t0)) / h), bottom = -Math.ceil(9 / h);
  const ws = alphas.map((al) => Math.tan(al / 2) / Math.tan(phi / 2)), sums = ws.map(() => [[0, 0], [0, 0]]);
  for (let j = bottom; j <= top; j++) {
    const tau = j * h, r = ratios(tau, q0);
    ws.forEach((w, i) => {
      const c = (h * Math.cos(tau * Math.log(w))) / Math.sqrt(w), s = (h * Math.sin(tau * Math.log(w))) / Math.sqrt(w);
      for (const m of [0, 1]) { sums[i][m][0] += r[m][0] * c - r[m][1] * s; sums[i][m][1] += r[m][0] * s + r[m][1] * c; }
    });
  }
  return ws.map((w, i) => sums[i].map(([re, im]) => ((1 / (1 - w) + re) ** 2 + im * im) / (8 * Math.PI * Math.cos(alphas[i] / 2) ** 2 * Math.sin(phi / 2) ** 2)));
}

// The sunlight an edge of rounding radius a (m, where the light is mirrored) sends to a telescope in
// the sheet's normal direction, for the Sun at angle beta from the line of sight behind the sheet:
// |D|²k averaged over the polarisations, for an edge facing the Sun and one facing away from it. The
// parabola's radius grows as 1/cos³ of the normal's angle from its axis, here β/2, so its vertex is
// given the radius a cos³(β/2). Knife edge: both are 1/(2π sin²β).
let last = null; // the page asks again for the same edge whenever only the Sun's azimuth changes
export function sunEdge(a, lam, beta) {
  const key = `${a}|${lam}|${beta}`;
  if (last && last.key === key) return last.v;
  const lim = (al) => Math.min(Math.PI - 1e-4, Math.max(1e-4, al)), ka = (2 * Math.PI * a * Math.cos(beta / 2) ** 3) / lam;
  const [f, b] = roundedEdge(ka, [lim(Math.PI / 2 - beta), lim(Math.PI / 2 + beta)]);
  const v = { facing: (f[0] + f[1]) / 2, away: (b[0] + b[1]) / 2, knife: 1 / (2 * Math.PI * Math.sin(beta) ** 2), mirror: (Math.PI * a * Math.sin(beta / 2)) / lam };
  last = { key, v };
  return v;
}
// The same against the rounding radius, for the page's chart: p = { as (m), lam, beta }.
export const edgeCurve = (p) => p.as.map((a) => sunEdge(a, p.lam, p.beta));

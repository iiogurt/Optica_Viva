// The black-hole disk image of blackhole.js (diskImage) on the GPU: one WebGPU compute thread per
// pixel reads the same orbit table (uploaded once) and follows the same steps: the two tabulated
// impact parameters around b, the crossings of the disk plane at φ₀ + nπ, the crossing radius
// interpolated between them, and the emission g⁴F(r). It works in 32-bit floats; the browser test in
// scripts/smoke.mjs compares it with diskImage.
import { storage, readBack } from './gpu.js';
import { R_ISCO } from './blackhole.js';

const DPHI = 0.004, WG = 16;
const CODE = /* wgsl */ `
struct P { N: u32, ss: u32, maxOrder: u32, nb: u32, fov: f32, ci: f32, si: f32, rOut: f32 };
@group(0) @binding(0) var<uniform> p: P;
@group(0) @binding(1) var<storage, read> bs: array<f32>;
@group(0) @binding(2) var<storage, read> orb: array<vec2<u32>>; // offset into us; length | captured << 31
@group(0) @binding(3) var<storage, read> us: array<f32>;
@group(0) @binding(4) var<storage, read_write> img: array<f32>;

const INF: f32 = -1.0; // escaped (r = ∞); 0 = captured
fn rAt(o: u32, phi: f32) -> f32 {
  let m = orb[o]; let len = m.y & 0x7fffffffu; let cap = (m.y >> 31u) == 1u;
  let x = phi / ${DPHI}; let i = u32(floor(x));
  if (i + 1u >= len) { if (cap) { return 0.0; } return INF; }
  let u = us[m.x + i] + (us[m.x + i + 1u] - us[m.x + i]) * (x - f32(i));
  if (u > 0.0) { return 1.0 / u; }
  return INF;
}
fn flux(r: f32) -> f32 {
  if (r <= ${R_ISCO}.0) { return 0.0; }
  let s3 = sqrt(3.0); let s6 = sqrt(6.0); let sx = sqrt(r);
  let l = log(((sx + s3) * (s6 - s3)) / ((sx - s3) * (s6 + s3)));
  return (1.0 / ((r - 3.0) * pow(r, 2.5))) * (sx - s6 + (s3 / 2.0) * l);
}
fn ok(r: f32) -> bool { return r > 0.0; }
fn ray(x: f32, y: f32) -> f32 {
  let b = sqrt(x * x + y * y);
  if (b < 1e-6) { return 0.0; }
  var lo = 0u; var hi = p.nb - 1u;
  loop { if (hi - lo <= 1u) { break; } let m = (lo + hi) >> 1u; if (bs[m] < b) { lo = m; } else { hi = m; } }
  let w = clamp((b - bs[lo]) / (bs[hi] - bs[lo]), 0.0, 1.0);
  var near = hi; if (w < 0.5) { near = lo; }
  var phi0 = atan2(-p.ci, (y / b) * p.si);
  if (phi0 <= 0.0) { phi0 = phi0 + 3.14159265358979; }
  for (var n = 0u; n < p.maxOrder; n = n + 1u) {
    let phi = phi0 + f32(n) * 3.14159265358979;
    let rL = rAt(lo, phi); let rH = rAt(hi, phi);
    var r: f32;
    if (ok(rL) && ok(rH)) { r = rL + (rH - rL) * w; } else { r = rAt(near, phi); }
    if (r <= 0.0) { return 0.0; }
    if (r > ${R_ISCO}.0 && r < p.rOut) {
      let lam = x * p.si; let ut = 1.0 / sqrt(1.0 - 3.0 / r); let om = pow(r, -1.5); let g = 1.0 / (ut * (1.0 - om * lam));
      return g * g * g * g * flux(r);
    }
  }
  return 0.0;
}
@compute @workgroup_size(${WG}, ${WG})
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x; let j = gid.y;
  if (i >= p.N || j >= p.N) { return; }
  let px = 2.0 * p.fov / f32(p.N); var I = 0.0;
  for (var sy = 0u; sy < p.ss; sy = sy + 1u) {
    for (var sx = 0u; sx < p.ss; sx = sx + 1u) {
      let x = -p.fov + (f32(i) + (f32(sx) + 0.5) / f32(p.ss)) * px;
      let y = p.fov - (f32(j) + (f32(sy) + 0.5) / f32(p.ss)) * px;
      I = I + ray(x, y);
    }
  }
  img[j * p.N + i] = I / f32(p.ss * p.ss);
}
`;

// A renderer for a table from orbitTable(): render({ N, fov, incl, rOut, maxOrder, ss }) resolves to
// the N×N image (Float32Array, rows top to bottom), as diskImage would return it.
export function gpuDisk(device, table) {
  const nb = table.bs.length, metaA = new Uint32Array(2 * nb);
  let total = 0;
  table.orbits.forEach((o, k) => { metaA[2 * k] = total; metaA[2 * k + 1] = o.u.length | (o.captured ? 0x80000000 : 0); total += o.u.length; });
  const usA = new Float32Array(total);
  table.orbits.forEach((o, k) => usA.set(o.u, metaA[2 * k]));
  const bs = storage(device, Float32Array.from(table.bs)), meta = storage(device, metaA), us = storage(device, usA);
  const P = device.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const pipe = device.createComputePipeline({ layout: 'auto', compute: { module: device.createShaderModule({ code: CODE }), entryPoint: 'main' } });
  let out = null, outN = 0, dead = false;
  return {
    async render({ N, fov, incl, rOut = 20, maxOrder = 3, ss = 1 }) {
      if (dead) return null;
      if (outN !== N) { out?.destroy(); out = device.createBuffer({ size: N * N * 4, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC }); outN = N; }
      const u = new ArrayBuffer(32), du = new Uint32Array(u), df = new Float32Array(u);
      du[0] = N; du[1] = ss; du[2] = maxOrder; du[3] = nb; df[4] = fov; df[5] = Math.cos(incl); df[6] = Math.sin(incl); df[7] = rOut;
      device.queue.writeBuffer(P, 0, u);
      const group = device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [P, bs, meta, us, out].map((buffer, binding) => ({ binding, resource: { buffer } })) });
      const enc = device.createCommandEncoder(), pass = enc.beginComputePass();
      pass.setPipeline(pipe); pass.setBindGroup(0, group); pass.dispatchWorkgroups(Math.ceil(N / WG), Math.ceil(N / WG)); pass.end();
      device.queue.submit([enc.finish()]);
      const [img] = await readBack(device, [[out, N * N]]);
      return dead ? null : img.slice();
    },
    destroy() { dead = true; [bs, meta, us, P, out].forEach((b) => b?.destroy()); },
  };
}

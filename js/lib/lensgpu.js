// The lensed image plane of lensing.js (lensRows) on the GPU: one WebGPU compute thread per pixel,
// with the same deflections (point mass, SIS, SIE with external shear), the same procedural source
// galaxy, lens light and tone curve, in 32-bit floats. Returns RGBA bytes like lensRows; the
// browser test in scripts/smoke.mjs compares the two.
import { readBack } from './gpu.js';
import { FOV } from './lensing.js';

const WG = 16;
const CODE = /* wgsl */ `
struct P { N: u32, ss: u32, model: u32, light: u32, b: f32, q: f32, pa: f32, gamma: f32, gpa: f32, sx: f32, sy: f32, R: f32 };
@group(0) @binding(0) var<uniform> p: P;
@group(0) @binding(1) var<storage, read_write> img: array<u32>;

fn deflect(x: f32, y: f32) -> vec2<f32> {
  var a = vec2<f32>(0.0, 0.0);
  if (p.model == 0u) { let r2 = x * x + y * y + 1e-12; a = vec2<f32>(p.b * p.b * x / r2, p.b * p.b * y / r2); }
  else if (p.model == 1u || p.q > 0.999) { let r = sqrt(x * x + y * y) + 1e-12; a = vec2<f32>(p.b * x / r, p.b * y / r); }
  else {
    let c = cos(p.pa); let s = sin(p.pa); let xr = c * x + s * y; let yr = -s * x + c * y;
    let q = p.q; let e = sqrt(1.0 - q * q); let psi = sqrt(q * q * xr * xr + yr * yr) + 1e-12; let k = p.b * sqrt(q) / e;
    let axr = k * atan(e * xr / psi); let ayr = k * atanh(min(0.999999, e * yr / psi));
    a = vec2<f32>(c * axr - s * ayr, s * axr + c * ayr);
  }
  if (p.gamma != 0.0) { let g1 = p.gamma * cos(2.0 * p.gpa); let g2 = p.gamma * sin(2.0 * p.gpa); a = a + vec2<f32>(g1 * x + g2 * y, g2 * x - g1 * y); }
  return a;
}
fn galaxy(bx: f32, by: f32) -> vec3<f32> {
  let r = sqrt(bx * bx + by * by) / p.R; let ph = atan2(by, bx);
  let bulge = 1.6 * exp(-7.67 * (pow(r / 0.12 + 1e-6, 0.25) - 1.0)) / 3000.0;
  let arms = pow(0.5 + 0.5 * cos(2.0 * (ph - log(r + 1e-3) / tan(0.35))), 3.0);
  let disk = exp(-r / 0.3) * (0.25 + 1.4 * arms);
  var knots = 0.0;
  if (arms > 0.8 && r > 0.25 && r < 0.9) { knots = 0.6 * exp(-r / 0.5) * (0.5 + 0.5 * sin(37.0 * ph + 11.0 * r)); }
  return vec3<f32>(bulge + disk * 0.3 + knots * 1.1, bulge * 0.75 + disk * 0.5 + knots * 0.35, bulge * 0.4 + disk * 1.05 + knots * 0.85);
}
fn tone(v: f32) -> u32 { return u32(round(255.0 * pow(1.0 - exp(-v * 1.1), 1.0 / 1.8))); }
@compute @workgroup_size(${WG}, ${WG})
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x; let j = gid.y;
  if (i >= p.N || j >= p.N) { return; }
  var c = vec3<f32>(0.0, 0.0, 0.0); let N = f32(p.N); let ss = f32(p.ss);
  for (var sj = 0u; sj < p.ss; sj = sj + 1u) {
    for (var si = 0u; si < p.ss; si = si + 1u) {
      let x = ((f32(i) + (f32(si) + 0.5) / ss) / N - 0.5) * ${FOV}.0;
      let y = (0.5 - (f32(j) + (f32(sj) + 0.5) / ss) / N) * ${FOV}.0;
      let a = deflect(x, y);
      c = c + galaxy(x - a.x - p.sx, y - a.y - p.sy);
      if (p.light == 1u) { let rr = sqrt(x * x + (y * 1.3) * (y * 1.3)) / 0.9; let l = min(4.0, 0.07 * exp(-7.67 * (pow(rr + 1e-4, 0.25) - 1.0))); c = c + vec3<f32>(l, l * 0.72, l * 0.42); }
    }
  }
  c = c / (ss * ss);
  img[j * p.N + i] = tone(c.x) | (tone(c.y) << 8u) | (tone(c.z) << 16u) | (255u << 24u);
}
`;
const MODELS = { point: 0, sis: 1, sie: 2 };

// render({ P, src, R, light, N, ss }) resolves to the N×N RGBA bytes that lensRows(p, 0, N) returns.
export function gpuLens(device) {
  const U = device.createBuffer({ size: 48, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const pipe = device.createComputePipeline({ layout: 'auto', compute: { module: device.createShaderModule({ code: CODE }), entryPoint: 'main' } });
  let out = null, outN = 0, dead = false;
  return {
    async render({ P, src, R, light, N, ss = 2 }) {
      if (dead) return null;
      if (outN !== N) { out?.destroy(); out = device.createBuffer({ size: N * N * 4, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC }); outN = N; }
      const u = new ArrayBuffer(48), du = new Uint32Array(u), df = new Float32Array(u);
      du[0] = N; du[1] = ss; du[2] = MODELS[P.model] ?? 2; du[3] = light ? 1 : 0;
      df.set([P.b, P.q ?? 1, P.pa ?? 0, P.gamma || 0, P.gpa ?? 0, src[0], src[1], R], 4);
      device.queue.writeBuffer(U, 0, u);
      const group = device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: U } }, { binding: 1, resource: { buffer: out } }] });
      const enc = device.createCommandEncoder(), pass = enc.beginComputePass();
      pass.setPipeline(pipe); pass.setBindGroup(0, group); pass.dispatchWorkgroups(Math.ceil(N / WG), Math.ceil(N / WG)); pass.end();
      device.queue.submit([enc.finish()]);
      const [f] = await readBack(device, [[out, N * N]]);
      return dead ? null : new Uint8ClampedArray(f.slice().buffer);
    },
    destroy() { dead = true; U.destroy(); out?.destroy(); },
  };
}

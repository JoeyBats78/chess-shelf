// Path-traces the simplified hall into an L1 irradiance volume (3 bounces) -> data/gi.bin
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import fs from 'node:fs';
import { HALL, WIN, BAYS, LIGHTS, GRID, boxes, vaultY, lampLobe, MOON_DIR, COVE } from '../src/layout.js';
const [NX, NY, NZ] = GRID.n, N = NX * NY * NZ, RAYS = +process.env.RAYS || 256, BOUNCES = 3, T = 4;
const B = boxes(), MOON = [0.17, 0.27, 0.5];
const cell = [0, 1, 2].map(i => (GRID.max[i] - GRID.min[i]) / GRID.n[i]);
const inWin = (y, z) => { for (const b of BAYS) { const d = Math.abs(z - b); if (d < WIN.w / 2) return y > WIN.sill && (y < WIN.spring || (y - WIN.spring) ** 2 + d * d < (WIN.w / 2) ** 2); } return false; };
function hitBox(b, o, d, tmax) {
  let t0 = 1e-4, t1 = tmax, ax = -1;
  for (let i = 0; i < 3; i++) {
    const inv = 1 / d[i]; let a = (b.a[i] - o[i]) * inv, c = (b.b[i] - o[i]) * inv; if (a > c) { const q = a; a = c; c = q; }
    if (a > t0) { t0 = a; ax = i; } if (c < t1) t1 = c; if (t0 > t1) return null;
  }
  return ax < 0 ? null : [t0, ax];
}
function occluded(o, d, dist) { for (const b of B) if (!b.e && hitBox(b, o, d, dist)) return true; return false; }
function trace(o, d) {
  let t = 1e9, n = [0, 1, 0], c = null, e = null;
  if (d[1] < 0) { t = -o[1] / d[1]; }
  let x = o[0] + d[0] * t, z = o[2] + d[2] * t; c = Math.abs(x) < 1.25 ? [0.16, 0.02, 0.025] : [0.2, 0.095, 0.045];
  const wall = (tt, nn, cc) => { if (tt > 1e-4 && tt < t) { t = tt; n = nn; c = cc; } };
  const plaster = [0.3, 0.2, 0.12], pan = [0.17, 0.07, 0.035];
  if (d[2] < 0) wall((HALL.z0 - o[2]) / d[2], [0, 0, 1], pan); if (d[2] > 0) wall((HALL.z1 - o[2]) / d[2], [0, 0, -1], pan);
  if (d[0] > 0) wall((7 - o[0]) / d[0], [-1, 0, 0], pan);
  if (d[0] < 0) { const tt = (-7 - o[0]) / d[0]; if (tt < t) { const y = o[1] + d[1] * tt, zz = o[2] + d[2] * tt; t = tt; n = [1, 0, 0]; c = pan; if (inWin(y, zz)) e = d[1] > -0.02 ? [0.020, 0.052, 0.080] : [0.020, 0.034, 0.062]; } }
  if (d[1] > 0) { // vault: x²/a² + (y-s)²/b² = 1
    const a = 49, b = HALL.rise ** 2, oy = o[1] - HALL.spring, A = d[0] ** 2 / a + d[1] ** 2 / b, Bq = o[0] * d[0] / a + oy * d[1] / b, C = o[0] ** 2 / a + oy * oy / b - 1, D = Bq * Bq - A * C;
    if (D > 0) { const tt = (-Bq + Math.sqrt(D)) / A, y = oy + d[1] * tt; if (y > 0 && (tt < t || o[1] + d[1] * t > HALL.spring)) { t = tt; const px = o[0] + d[0] * tt; let v = [-px / a, -y / b, 0]; const l = Math.hypot(v[0], v[1]); n = [v[0] / l, v[1] / l, 0]; c = [0.045, 0.06, 0.13]; e = null; } }
  }
  for (const b of B) { const h = hitBox(b, o, d, t); if (h) { t = h[0]; n = [0, 0, 0]; n[h[1]] = -Math.sign(d[h[1]]); c = b.c; e = b.e || null; } }
  return { t, n, c, e };
}
function direct(p, n) {
  const r = [0, 0, 0], o = [p[0] + n[0] * 2e-3, p[1] + n[1] * 2e-3, p[2] + n[2] * 2e-3];
  for (const L of LIGHTS) {
    const v = [L.p[0] - p[0], L.p[1] - p[1], L.p[2] - p[2]], d2 = v[0] ** 2 + v[1] ** 2 + v[2] ** 2; if (d2 > L.r * L.r) continue;
    const d = Math.sqrt(d2), l = v.map(a => a / d), nl = l[0] * n[0] + l[1] * n[1] + l[2] * n[2]; if (nl <= 0) continue;
    const w = (1 - (d / L.r) ** 4) ** 2, k = nl * w / (d2 + 0.05) * (L.type === 1 ? lampLobe(l[1]) : 1); if (k * L.c[0] < 1e-4 || occluded(o, l, d)) continue;
    r[0] += L.c[0] * k; r[1] += L.c[1] * k; r[2] += L.c[2] * k;
  }
  if (p[1] > 6.8) for (const s of [-1, 1]) { const x = s * COVE.x - p[0], y = COVE.y - p[1], d = Math.hypot(x, y) + .12, k = Math.max(0, (x * n[0] + y * n[1]) / d) * ss2(-.05, .35, -y) / d; for (let i = 0; i < 3; i++) r[i] += COVE.c[i] * k; }
  const nl = n[0] * MOON_DIR[0] + n[1] * MOON_DIR[1] + n[2] * MOON_DIR[2];
  if (nl > 0) { const t = (-7 - p[0]) / MOON_DIR[0]; if (inWin(p[1] + MOON_DIR[1] * t, p[2] + MOON_DIR[2] * t) && !occluded(o, MOON_DIR, t)) for (let i = 0; i < 3; i++) r[i] += MOON[i] * nl; }
  return r;
}
const ss2 = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function sampleVol(V, p, n, out) {
  const f = [0, 1, 2].map(i => Math.min(GRID.n[i] - 1.001, Math.max(0, (p[i] + n[i] * 0.2 - GRID.min[i]) / cell[i] - 0.5))), i0 = f.map(Math.floor), w = f.map((a, i) => a - i0[i]);
  out[0] = out[1] = out[2] = 0;
  for (let k = 0; k < 8; k++) { const a = k & 1, b = k >> 1 & 1, c = k >> 2, q = (a ? w[0] : 1 - w[0]) * (b ? w[1] : 1 - w[1]) * (c ? w[2] : 1 - w[2]), j = ((i0[2] + c) * NY + i0[1] + b) * NX + i0[0] + a;
    for (let i = 0; i < 3; i++) out[i] += q * Math.max(0, V[j * 12 + i] + V[j * 12 + 3 + i] * n[0] + V[j * 12 + 6 + i] * n[1] + V[j * 12 + 9 + i] * n[2]); }
}
if (isMainThread) {
  let prev = new Float32Array(new SharedArrayBuffer(N * 48)), t0 = Date.now();
  for (let b = 0; b < BOUNCES; b++) {
    const next = new Float32Array(new SharedArrayBuffer(N * 48));
    await Promise.all(Array.from({ length: T }, (_, w) => new Promise((res, rej) => new Worker(new URL(import.meta.url), { workerData: { prev, next, w, b } }).on('message', res).on('error', rej))));
    // fill probes that sit inside furniture from their valid neighbours
    for (let pass = 0; pass < 3; pass++) { const bad = []; for (let j = 0; j < N; j++) if (next[j * 12] < 0) bad.push(j); const fix = [];
      for (const j of bad) { const x = j % NX, y = (j / NX | 0) % NY, z = j / (NX * NY) | 0; let c = 0; const s = new Float64Array(12); for (const [a, bb, d] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const X = x + a, Y = y + bb, Z = z + d; if (X < 0 || Y < 0 || Z < 0 || X >= NX || Y >= NY || Z >= NZ) continue; const q = ((Z * NY + Y) * NX + X) * 12; if (next[q] < 0) continue; c++; for (let i = 0; i < 12; i++) s[i] += next[q + i]; } if (c) fix.push([j, s, c]); }
      for (const [j, s, c] of fix) for (let i = 0; i < 12; i++) next[j * 12 + i] = s[i] / c; }
    for (let j = 0; j < N; j++) if (next[j * 12] < 0) for (let i = 0; i < 12; i++) next[j * 12 + i] = 0;
    prev = next; console.log('bounce', b + 1, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  { // light 3-tap smoothing on each axis takes out the last sampling noise
    for (const [s, ax, n] of [[1, 0, NX], [NX, 1, NY], [NX * NY, 2, NZ]]) { const src = prev.slice(); for (let j = 0; j < N; j++) { const c = [j % NX, (j / NX | 0) % NY, j / (NX * NY) | 0][ax], a = c > 0 ? j - s : j, b = c < n - 1 ? j + s : j; for (let i = 0; i < 12; i++) prev[j * 12 + i] = .5 * src[j * 12 + i] + .25 * (src[a * 12 + i] + src[b * 12 + i]); } } }
  const half = v => { const f = new Float32Array([v]), i = new Uint32Array(f.buffer)[0], s = i >>> 16 & 0x8000, e = (i >>> 23 & 255) - 112, m = i >>> 13 & 1023; return e <= 0 ? s : e > 30 ? s | 0x7bff : s | e << 10 | m; };
  const out = new Uint16Array(N * 12); for (let i = 0; i < N * 12; i++) out[i] = half(prev[i]);
  const dir = new URL('../data/', import.meta.url); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(new URL('gi.bin', dir), Buffer.from(out.buffer)); console.log('data/gi.bin', out.byteLength);
} else {
  const { prev, next, w } = workerData; let seed = 1234567 + w * 7919;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const irr = [0, 0, 0];
  for (let j = w; j < N; j += T) {
    const x = j % NX, y = (j / NX | 0) % NY, z = j / (NX * NY) | 0, o = [GRID.min[0] + (x + .5) * cell[0], GRID.min[1] + (y + .5) * cell[1], GRID.min[2] + (z + .5) * cell[2]];
    if (o[1] > vaultY(o[0]) || B.some(b => !b.e && o.every((v, i) => v > b.a[i] && v < b.b[i]))) { next[j * 12] = -1; continue; }
    const s = new Float64Array(12), off = rnd();
    for (let r = 0; r < RAYS; r++) {
      const u = 1 - 2 * (r + .5) / RAYS, ph = 6.2831853 * ((r * 0.61803398875 + off) % 1), q = Math.sqrt(1 - u * u), d = [q * Math.cos(ph) + 1e-7, u + 1e-7, q * Math.sin(ph) + 1e-7], h = trace(o, d);
      let L; if (h.e) L = h.e; else { const p = [o[0] + d[0] * h.t, o[1] + d[1] * h.t, o[2] + d[2] * h.t], D = direct(p, h.n); sampleVol(prev, p, h.n, irr); L = [h.c[0] * (D[0] + irr[0]), h.c[1] * (D[1] + irr[1]), h.c[2] * (D[2] + irr[2])]; }
      for (let i = 0; i < 3; i++) { const v = Math.min(L[i], .7) / RAYS; s[i] += v; s[3 + i] += 2 * v * d[0]; s[6 + i] += 2 * v * d[1]; s[9 + i] += 2 * v * d[2]; }
    }
    for (let i = 0; i < 12; i++) next[j * 12 + i] = s[i];
  }
  parentPort.postMessage(1);
}

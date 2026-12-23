import * as THREE from 'three';
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function rng(seed) { let a = seed | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const h2 = (x, y) => { const t = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return t - Math.floor(t); };
export function noise2(x, y) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v); }
export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? V(...s) : V(s, s, s));

export function geo(pos, nor, uv, idx) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); else g.computeVertexNormals();
  return g;
}
let boxSeed = 1;
// Bevelled box. uv in metres with the grain (u) along the longest side; each box gets its own patch of timber.
export function box(w, h, d, b = 0.006, grain = -1) {
  b = Math.min(b, w * .49, h * .49, d * .49);
  const H = [w / 2, h / 2, d / 2], pos = [], nor = [], uv = [], idx = [], ax = grain < 0 ? (w >= h && w >= d ? 0 : h >= d ? 1 : 2) : grain;
  const ou = h2(boxSeed, 1.7) * 9, ov = h2(boxSeed++, 5.3) * 9, st = b > 0.02 ? [0, .3, 1] : [0, 1];
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
    const u = (a + 1) % 3, v = (a + 2) % 3, B = pos.length / 3, line = i => { const o = []; for (const t of st) o.push(-H[i] + b * t); for (const t of [...st].reverse()) o.push(H[i] - b * t); return o; }, U = line(u), W = line(v), n = U.length;
    for (const y of W) for (const x of U) {
      const p = [0, 0, 0]; p[a] = s * H[a]; p[u] = x; p[v] = y;
      const c = p.map((q, i) => clamp(q, -H[i] + b, H[i] - b)); let e = p.map((q, i) => q - c[i]); const l = Math.hypot(...e) || 1; e = e.map(q => q / l);
      pos.push(...c.map((q, i) => q + e[i] * b)); nor.push(...e);
      const o = [0, 1, 2].filter(i => i !== a), g = o.includes(ax) ? ax : o[0], k = o[0] === g ? o[1] : o[0]; uv.push(p[g] + ou, p[k] + ov);
    }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const q = B + j * n + i; s > 0 ? idx.push(q, q + 1, q + n + 1, q, q + n + 1, q + n) : idx.push(q, q + n + 1, q + 1, q, q + n, q + n + 1); }
  }
  return geo(pos, nor, uv, idx);
}
// Catmull-Rom through 2D control points; a point [r, y, 1] is a hard corner.
export function curve2(pts, sub = 6) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i], p2 = pts[i + 1], p0 = p1[2] || !i ? p1 : pts[i - 1], p3 = p2[2] || i + 2 >= pts.length ? p2 : pts[i + 2];
    for (let k = 0; k < sub; k++) { const t = k / sub, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(c => .5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t3))); }
  }
  out.push(pts.at(-1).slice(0, 2)); return out.map(p => [Math.max(p[0], 0), p[1]]);
}
// Surface of revolution, profile bottom -> top (outside). Normals split on creases sharper than ~50 degrees.
export function lathe(profile, seg = 32, sub = 6, flute = null) {
  const P = curve2(profile, sub).filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-6), rows = [];
  const N = []; for (let i = 0; i < P.length - 1; i++) { const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1], l = Math.hypot(dx, dy); N.push([dy / l, -dx / l, l]); }
  let len = 0;
  for (let i = 0; i < P.length; i++) { const a = N[i - 1] || N[i], b = N[i] || a; if (i) len += a[2]; if (a[0] * b[0] + a[1] * b[1] < 0.64) { rows.push([P[i], a, len], [P[i], b, len]); } else { const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); rows.push([P[i], [x / l, y / l], len]); } }
  const pos = [], nor = [], uv = [], idx = [], rm = Math.max(...P.map(p => p[0]));
  for (const [p, n, l] of rows) for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), r = flute ? p[0] * flute(a, p[1]) : p[0]; pos.push(r * c, p[1], r * s); nor.push(n[0] * c, n[1], n[0] * s); uv.push(l, a * rm); }
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < seg; j++) { const q = i * (seg + 1) + j; idx.push(q, q + seg + 1, q + 1, q + 1, q + seg + 1, q + seg + 2); }
  const g = geo(pos, nor, uv, idx); if (flute) smoothSeam(g, rows.length, seg); return g;
}
function smoothSeam(g, rows, seg) { g.computeVertexNormals(); const n = g.attributes.normal; for (let i = 0; i < rows; i++) { const a = i * (seg + 1), b = a + seg, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
// Tube along points; r may be a function of t.
export function tube(pts, r = .01, seg = 8, sub = 6, closed = false) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : V(...p)), closed), n = Math.max(2, (pts.length - (closed ? 0 : 1)) * sub), F = c.computeFrenetFrames(n, closed), pos = [], nor = [], uv = [], idx = [], L = c.getLength(), rf = typeof r === 'function' ? r : () => r;
  for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), q = rf(i / n); for (let j = 0; j <= seg; j++) { const a = j / seg * 6.2831853, d = F.normals[i % (n + 1)].clone().multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); pos.push(p.x + d.x * q, p.y + d.y * q, p.z + d.z * q); nor.push(d.x, d.y, d.z); uv.push(i / n * L, a * .02); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const q = i * (seg + 1) + j; idx.push(q, q + 1, q + seg + 1, q + 1, q + seg + 2, q + seg + 1); }
  return geo(pos, nor, uv, idx);
}
export const ball = (r, w = 16, h = 10) => { const g = new THREE.SphereGeometry(r, w, h); g.attributes.uv.array.forEach((v, i, a) => a[i] = v * r * 4); return g; };
export const torus = (R, r, a = 8, b = 32, arc = Math.PI * 2) => { const g = new THREE.TorusGeometry(R, r, a, b, arc); g.attributes.uv.array.forEach((v, i, A) => A[i] = i % 2 ? v * .05 : v * R * 6); return g; };
// Sweep an open 2D profile [out, up] along a polyline in the plane of (right, up) with mitred corners.
// path: Vector3[]; outward: per path, function giving the "out" vector at a vertex.
export function sweep(profile, path, up, closed = false, sub = 3) {
  const P = curve2(profile, sub), n = path.length, pos = [], uv = [], idx = [], Lp = [0]; for (let i = 1; i < P.length; i++) Lp.push(Lp[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const segs = closed ? n : n - 1; let run = 0;
  for (let s = 0; s < segs; s++) {
    const a = path[s], b = path[(s + 1) % n], dir = b.clone().sub(a), len = dir.length(); dir.normalize();
    const out = V(0, 0, 0).crossVectors(dir, up).normalize(), miter = (d0, d1) => { if (!d0 || !d1) return out.clone(); const o0 = V(0, 0, 0).crossVectors(d0, up).normalize(), o1 = V(0, 0, 0).crossVectors(d1, up).normalize(), m = o0.add(o1); const l = m.lengthSq(); return l < 1e-6 ? out.clone() : m.multiplyScalar(2 / l); };
    const D = i => (closed ? path[(i + 1 + n) % n].clone().sub(path[(i + n) % n]) : i < 0 || i >= n - 1 ? null : path[i + 1].clone().sub(path[i]))?.normalize();
    const m0 = miter(D(s - 1), dir), m1 = miter(dir, D(s + 1)), B = pos.length / 3;
    P.forEach((p, i) => { for (const [q, m, t] of [[a, m0, run], [b, m1, run + len]]) { pos.push(q.x + m.x * p[0] + up.x * p[1], q.y + m.y * p[0] + up.y * p[1], q.z + m.z * p[0] + up.z * p[1]); uv.push(t, Lp[i] + s * 1.37); } });
    for (let i = 0; i < P.length - 1; i++) { const q = B + i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    run += len;
  }
  return geo(pos, null, uv, idx);
}
// Parametric grid f(u,v)->[x,y,z,(uu,vv)]
export function grid(nu, nv, f, flip = false) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = f(i / nu, j / nv); pos.push(p[0], p[1], p[2]); uv.push(p[3] ?? i / nu, p[4] ?? j / nv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = j * (nu + 1) + i; flip ? idx.push(q, q + nu + 1, q + 1, q + 1, q + nu + 1, q + nu + 2) : idx.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1); }
  return geo(pos, null, uv, idx);
}
export const plane = (w, h, u = 1, v = 1) => grid(1, 1, (a, b) => [(a - .5) * w, (b - .5) * h, 0, a * u, b * v]);
// Naive surface nets over an SDF, normals from its gradient.
export function sculpt(sdf, min, max, res) {
  const sz = max.map((v, i) => v - min[i]), h = Math.max(...sz) / res, n = sz.map(s => Math.ceil(s / h) + 2), X = n[0], Y = n[1], Z = n[2], F = new Float32Array(X * Y * Z), id = new Int32Array(X * Y * Z).fill(-1);
  const at = (i, j, k) => (k * Y + j) * X + i, w = (i, a) => min[a] + (i - .5) * h; for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) F[at(i, j, k)] = sdf(w(i, 0), w(j, 1), w(k, 2));
  const pos = [], nor = [], uv = [], idx = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], e = h * .4;
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    const c = []; let m = 0; for (let q = 0; q < 8; q++) { c[q] = F[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (c[q] < 0) m |= 1 << q; } if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, s = 0; for (const [a, b] of E) if ((m >> a & 1) !== (m >> b & 1)) { const t = c[a] / (c[a] - c[b]); x += lerp(a & 1, b & 1, t); y += lerp(a >> 1 & 1, b >> 1 & 1, t); z += lerp(a >> 2, b >> 2, t); s++; }
    x = w(i, 0) + x / s * h; y = w(j, 1) + y / s * h; z = w(k, 2) + z / s * h; id[at(i, j, k)] = pos.length / 3; pos.push(x, y, z); uv.push(y, x);
    const nx = sdf(x + e, y, z) - sdf(x - e, y, z), ny = sdf(x, y + e, z) - sdf(x, y - e, z), nz = sdf(x, y, z + e) - sdf(x, y, z - e), l = Math.hypot(nx, ny, nz) || 1; nor.push(nx / l, ny / l, nz / l);
  }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) { const s = F[at(i, j, k)] < 0;
    if (s !== F[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], s);
    if (s !== F[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], s);
    if (s !== F[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], s); }
  return geo(pos, nor, uv, idx);
}
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const smax = (a, b, k) => -smin(-a, -b, k);

// Collects geometry per material and merges it into one draw call each.
export class Builder {
  constructor() { this.parts = new Map(); this.stack = [new THREE.Matrix4()]; }
  get top() { return this.stack.at(-1); }
  push(m) { this.stack.push(this.top.clone().multiply(m)); } pop() { this.stack.pop(); }
  at(m, f) { this.push(m); f(); this.pop(); }
  add(key, g, m, col = 1) { (this.parts.get(key) || this.parts.set(key, []).get(key)).push([g, m ? this.top.clone().multiply(m) : this.top.clone(), typeof col === 'number' ? [col, col, col] : col]); return this; }
  // one geometry per stretch of the hall, so the camera and the shadow passes can cull what they do not see
  chunks(key, size = 10) { const B = new Map(), v = new THREE.Vector3(); for (const p of this.parts.get(key)) { const a = p[0].attributes.position; v.fromBufferAttribute(a, a.count >> 1).applyMatrix4(p[1]); const k = Math.floor((v.z + 22) / size) + (v.y > 3.9 && v.x > 4 ? 100 : 0); (B.get(k) || B.set(k, []).get(k)).push(p); } return [...B.values()].map(L => this.build(key, L)); }
  build(key, L = this.parts.get(key) || []) {
     let nv = 0, ni = 0; for (const [g] of L) { nv += g.attributes.position.count; ni += g.index.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), C = new Float32Array(nv * 3), I = new Uint32Array(ni), nm = new THREE.Matrix3(); let v = 0, i = 0;
    for (const [g, m, c] of L) {
      const p = g.attributes.position.array, n = g.attributes.normal.array, e = m.elements, k = nm.getNormalMatrix(m).elements, ct = g.attributes.position.count, vc = g.attributes.color?.array;
      for (let q = 0; q < ct; q++) { const a = q * 3, o = (v + q) * 3, x = p[a], y = p[a + 1], z = p[a + 2], X = n[a], Y = n[a + 1], Z = n[a + 2];
        P[o] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[o + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[o + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
        const a1 = k[0] * X + k[3] * Y + k[6] * Z, b1 = k[1] * X + k[4] * Y + k[7] * Z, c1 = k[2] * X + k[5] * Y + k[8] * Z, l = Math.hypot(a1, b1, c1) || 1; N[o] = a1 / l; N[o + 1] = b1 / l; N[o + 2] = c1 / l;
        C[o] = c[0] * (vc ? vc[a] : 1); C[o + 1] = c[1] * (vc ? vc[a + 1] : 1); C[o + 2] = c[2] * (vc ? vc[a + 2] : 1); }
      U.set(g.attributes.uv.array, v * 2); const ix = g.index.array, fl = m.determinant() < 0; for (let q = 0; q < ix.length; q += 3) { I[i++] = ix[q] + v; I[i++] = ix[q + (fl ? 2 : 1)] + v; I[i++] = ix[q + (fl ? 1 : 2)] + v; } v += ct;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
  }
}

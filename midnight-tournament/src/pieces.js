// Weighted Staunton set, turned and sculpted from scratch. Units: metres.
import * as THREE from 'three';
import { Builder, lathe, sculpt, smin, smax, grid, box, ball, M, V, clamp, smooth, curve2 } from './util.js';

const cm = P => P.map(p => [p[0] / 100, p[1] / 100, p[2]]);
const foot = (r, h) => [[r * .93, 0, 1], [r * .985, .10], [r, .30], [r * .985, .52], [r * .93, .62, 1], [r * .90, .66, 1], [r * .87, .95], [r * .74, 1.28], [r * .66, 1.42, 1], [r * .69, 1.5], [r * .66, 1.6, 1]];
const PROFILE = {
  p: [...foot(1.48), [.72, 1.95], [.52, 2.6], [.46, 3.15, 1], [.82, 3.22], [.84, 3.34], [.5, 3.46, 1], [.42, 3.55, 1], [.66, 3.72], [.80, 4.1], [.79, 4.35], [.60, 4.76], [.3, 4.94], [0, 5.0]],
  r: [...foot(1.72), [.98, 2.0], [.82, 2.8], [.80, 3.7], [.86, 3.95, 1], [1.12, 4.02], [1.13, 4.16], [.92, 4.24, 1], [1.02, 4.4], [1.2, 4.66, 1], [1.22, 5.0, 1], [.86, 5.0, 1], [.84, 4.86, 1], [0, 4.82]],
  b: [...foot(1.62), [.84, 2.1], [.56, 3.2], [.47, 4.35, 1], [.98, 4.44], [1.0, 4.56], [.6, 4.66, 1], [.62, 4.78], [.78, 4.84], [.6, 4.94, 1], [.45, 5.0]],
  q: [...foot(1.92), [1.02, 2.2], [.66, 3.6], [.54, 5.3, 1], [1.12, 5.42], [1.14, 5.56], [.66, 5.68, 1], [.68, 5.8], [.88, 5.88], [.62, 6.0, 1], [.60, 6.12], [.74, 6.7], [1.06, 7.42], [1.08, 7.52, 1], [.98, 7.5, 1], [.80, 7.38], [.55, 7.62], [.2, 7.86, 1], [.17, 7.9], [.3, 8.02], [.32, 8.16], [.2, 8.34], [0, 8.4]],
  k: [...foot(2.0), [1.08, 2.3], [.70, 3.9], [.58, 5.7, 1], [1.18, 5.82], [1.2, 5.97], [.7, 6.1, 1], [.72, 6.22], [.93, 6.3], [.66, 6.42, 1], [.64, 6.56], [.78, 7.2], [1.02, 7.92], [1.03, 8.04], [.9, 8.14, 1], [.62, 8.36], [.24, 8.52, 1], [.2, 8.56], [0, 8.6]],
};
export const HEIGHT = { p: .05, r: .05, n: .066, b: .069, q: .084, k: .097 };
export const RADIUS = { p: .0148, r: .0172, n: .0168, b: .0162, q: .0192, k: .02 };

// --- the knight -----------------------------------------------------------
const outline = curve2([[1.22, 1.35], [1.38, 2.1], [1.16, 2.9], [.80, 3.42], [.86, 3.62], [1.22, 3.52], [1.66, 3.28], [2.05, 3.22], [2.28, 3.5], [2.26, 3.86], [2.02, 4.28], [1.68, 4.82], [1.34, 5.36], [.98, 5.82], [.62, 6.02], [.12, 6.06], [-.48, 5.84], [-1.02, 5.3], [-1.38, 4.5], [-1.54, 3.6], [-1.52, 2.6], [-1.36, 1.9], [-1.3, 1.35]].map(p => [p[0] + 9, p[1]]), 5).map(p => [p[0] - 9, p[1]]);
function polyD(px, py) { let d = 1e9, s = 1; for (let i = 0, n = outline.length, j = n - 1; i < n; j = i++) { const [ax, ay] = outline[i], [bx, by] = outline[j], ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay, t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey)), dx = wx - ex * t, dy = wy - ey * t; d = Math.min(d, dx * dx + dy * dy); if ((ay > py) !== (by > py) && px < ex * (py - ay) / ey + ax) s = -s; } return s * Math.sqrt(d); }
const ell = (x, y, z, a, b, c) => { const k = Math.hypot(x / a, y / b, z / c); return (k - 1) * Math.min(a, b, c); };
const cap = (x, y, z, a, b, r0, r1) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)); return Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - (r0 + (r1 - r0) * t); };
export function knightSDF(x, y, z) {
  if (x < -2 || x > 2.8 || y > 7.2 || Math.abs(z) > 1.7) return .6;
  const az = Math.abs(z), d2 = polyD(x, y), e = -d2;
  const head = smooth(3.0, 3.7, y), muz = smooth(.7, 2.0, x) * head;
  let W = 1.22 - .40 * smooth(1.6, 3.6, y); W *= 1 - .36 * muz; W *= 1 - .30 * smooth(4.4, 6, y); 
  const R = .95 - .30 * muz, q = 1 - Math.min(e / R, 1); let f = (Math.sqrt(q * q + (az / W) ** 2) - 1) * Math.min(R, W) * .9;
  f = smin(f, ell(x - .72, y - 4.22, az - .36, .66, .74, .40), .28);          // cheek
  f = smin(f, ell(x - 1.98, y - 3.74, az - .22, .34, .36, .27), .22);        // muzzle
  f = smin(f, cap(x, y, az, [.98, 5.32, .50], [1.72, 4.62, .36], .13, .06), .18); // brow and nose bone
  f = smax(f, -ell(x - 1.30, y - 4.86, az - .66, .27, .17, .16), .07);         // eye socket
  f = smin(f, ell(x - 1.27, y - 4.86, az - .54, .15, .12, .10), .02);          // eye
  f = smax(f, -ell(x - 2.13, y - 3.86, az - .42, .12, .085, .13), .05);        // nostril
  f = smax(f, -cap(x, y, az, [2.45, 3.44, .3], [1.60, 3.70, .62], .035, .03), .04); // mouth
  f = smax(f, -cap(x, y, az, [.35, 3.55, .95], [.05, 4.5, .86], .10, .03), .16);  // jaw line
  // mane: locks combed back from the crest
  const mane = smooth(.98, .60, e) * smooth(.75, .1, x) * smooth(1.5, 2.1, y);
  if (mane > .01) { const s = y * 1.0 - x * .62 + Math.sin(e * 3) * .12 - e * .55 + az * .75, k = Math.abs(((s * 1.55) % 1 + 1) % 1 - .5) * 2; f -= mane * (.045 + .045 * Math.cos(k * Math.PI)); f += mane * .010 * Math.sin(s * 34 + e * 5) * (1 - k); }
  f = smin(f, cap(x, y, az, [.62, 5.85, .30], [.86, 6.62, .40], .215, .03), .10); // ears
  f = smax(f, -cap(x, y, az, [.86, 6.02, .36], [.93, 6.5, .42], .085, .02), .04);
  return smax(f, 1.36 - y, .05);
}
export const knightOutline = outline;

export function pieceGeo(t, hi) {
  const seg = hi ? 44 : 14, sub = hi ? 5 : 2, b = new Builder();
  if (t === 'n') {
    b.add('g', lathe(cm([...foot(1.68), [1.24, 1.68, 1], [0, 1.68]]), seg, sub));
    const g = sculpt((x, y, z) => knightSDF(x * 100, y * 100, z * 100) / 100, [-.018, .0125, -.0135], [.0245, .068, .0135], hi ? 92 : 30); b.add('g', g);
  } else b.add('g', lathe(cm(PROFILE[t]), seg, sub, t === 'q' && hi ? (a, y) => y > .0742 && y < .0755 ? 1 + .07 * Math.pow(Math.abs(Math.cos(a * 4.5)), .6) - .05 : 1 : null));
  if (t === 'b') { const S = (x, y, z) => { const k = ell(x, y - .0573, z, .0073, .0098, .0073), c = .8, s = .6; let f = k; const u = x * s + (y - .0615) * c, v = x * c - (y - .0615) * s; f = smax(f, -Math.max(Math.abs(u) - .00055, .0015 - v), .0003); return f; }; b.add('g', sculpt(S, [-.0085, .0468, -.0085], [.0085, .068, .0085], hi ? 56 : 16)); b.add('g', ball(.0019, 14, 10), M(0, .0676, 0)); }
  if (t === 'r') for (let i = 0; i < 6; i++) { const a0 = i * Math.PI / 3 + .13, a1 = a0 + Math.PI / 3 - .26, r0 = .0086, r1 = .0122, h = .0062, y = .0495, n = hi ? 8 : 3; // merlons, slightly rounded
    const c = (r, a, yy) => [r * Math.cos(a), yy, r * Math.sin(a), a * .012, yy], A = u => a0 + (a1 - a0) * u, e = .0004;
    b.add('g', grid(n, 1, (u, v) => c(r1, A(u), y + v * (h - e)), true)); b.add('g', grid(n, 1, (u, v) => c(r0, A(u), y + v * (h - e)))); b.add('g', grid(n, 3, (u, v) => { const r = [r1, r1 - e, r0 + e, r0][Math.round(v * 3)]; return c(r, A(u), y + (v === 0 || v === 1 ? h - e : h)); }, true));
    for (const [aa, f] of [[a0, false], [a1, true]]) b.add('g', grid(1, 1, (u, v) => { const p = c(r0 + (r1 - r0) * u, aa, y + v * (h - e)); p[3] = u * .004; return p; }, f)); }
  if (t === 'k') { const q = hi ? .0007 : .0004; b.add('g', box(.0034, .0112, .0030, q), M(0, .0908, 0)); b.add('g', box(.0092, .0034, .0030, q), M(0, .0921, 0)); }
  const R = RADIUS[t] * .90; b.add('g', grid(seg, 1, (u, v) => { const a = u * 2 * Math.PI; return [R * v * Math.cos(a), .0002, R * v * Math.sin(a), u, v]; }, true)); // green baize under the foot
  const g = b.build('g'), P = g.attributes.position, C = new Float32Array(P.count * 3).fill(1); for (let i = 0; i < P.count; i++) if (Math.abs(P.getY(i) - .0002) < 2e-5 && Math.hypot(P.getX(i), P.getZ(i)) <= R * 1.001) C.set([.06, .5, .6], i * 3);
  g.deleteAttribute('color'); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); return g;
}
// flat silhouettes for the demonstration board: [x,y] in cm
export function silhouette(t) {
  if (t === 'n') { const f = curve2(cm(foot(1.68)).map(p => [p[0] * 100, p[1] * 100, p[2]]), 3); return [...f, [1.22, 1.62], ...outline.slice(3, 66), [.9, 6.65], [.5, 6.05], ...outline.slice(66, -3), [-1.22, 1.62], ...f.slice().reverse().map(p => [-p[0], p[1]])]; }
  let P = curve2(PROFILE[t], 4).filter(p => p[0] > 0 || p[1] > 1); if (t === 'r') P = [...P.filter(p => p[1] < 5 && p[0] > .87), [1.22, 5.6], [.8, 5.6], [.8, 5.1], [.35, 5.1], [.35, 5.6], [0, 5.6]]; if (t === 'b') P = [...P, [.45, 4.95], [.72, 5.5], [.62, 6.2], [.2, 6.66], [.2, 6.9], [0, 6.95]]; if (t === 'k') P = [...P.filter(p => p[1] < 8.5), [.18, 8.5], [.18, 8.95], [.5, 8.95], [.5, 9.3], [.18, 9.3], [.18, 9.7], [0, 9.7]];
  return [...P, ...P.slice().reverse().map(p => [-p[0], p[1]])];
}
// Instanced sets: a cheap version for the whole hall and a fine one for whichever table you are near.
const TYPES = ['p', 'r', 'n', 'b', 'q', 'k'];
export class PieceSet {
  constructor(scene, mats, max, hi) {
    this.m = {}; for (const t of TYPES) { const g = pieceGeo(t, hi); for (const c of 'wb') { const n = Math.min(max, hi ? 10 : 400), im = new THREE.InstancedMesh(g, mats[c], n); im.count = 0; im.frustumCulled = false; im.userData.cast = true; scene.add(im); this.m[c + t] = im; } }
  }
  set(list) { for (const k in this.m) this.m[k].count = 0; for (const p of list) { const im = this.m[p.c + p.t]; if (im.count < im.instanceMatrix.count) im.setMatrixAt(im.count++, p.m); } for (const k in this.m) this.m[k].instanceMatrix.needsUpdate = true; }
}

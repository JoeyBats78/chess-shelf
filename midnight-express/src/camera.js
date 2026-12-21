// The camera's walk through the carriage. Positions are carriage-local. The path is periodic:
// the key at t = 60 s is the key at t = 0 moved forward by one carriage, so the film loops seamlessly.
import * as THREE from 'three';
import { C, TAU } from './layout.js';

// [t, position, look-at target, vertical fov (deg), aperture radius (m)]
const K = [
  [0.0, [-0.70, 1.60, 0.20], [9.0, 1.30, 0.05], 44, 0.003],
  [3.0, [0.45, 1.60, 0.20], [9.0, 1.40, 0.00], 44, 0.003],
  [6.0, [1.90, 1.61, 0.18], [7.0, 2.30, 0.10], 44, 0.003],
  [8.5, [2.85, 1.58, 0.12], [6.0, 2.10, -0.30], 42, 0.003],
  [10.8, [3.55, 1.40, 0.02], [4.6, 0.85, -0.75], 38, 0.004],
  [12.8, [4.02, 1.15, -0.14], [4.53, 0.79, -0.80], 34, 0.0055],
  [17.0, [4.12, 1.12, -0.17], [4.50, 0.78, -0.78], 33, 0.0055],
  [19.4, [5.05, 1.50, 0.25], [7.6, 1.30, 1.5], 42, 0.003],
  [21.5, [5.95, 1.33, 0.40], [6.8, 1.20, 4.0], 46, 0.0025],
  [26.5, [6.25, 1.28, 0.48], [6.6, 1.14, 4.0], 45, 0.0025],
  [29.0, [7.00, 1.45, 0.30], [8.6, 0.95, 1.0], 40, 0.004],
  [31.2, [8.05, 1.15, 0.47], [8.53, 0.79, 1.00], 34, 0.0055],
  [35.6, [8.18, 1.11, 0.46], [8.55, 0.78, 0.98], 33, 0.0055],
  [38.2, [9.30, 1.48, 0.25], [10.35, 0.85, -0.62], 40, 0.004],
  [40.6, [10.60, 1.45, 0.18], [12.2, 0.95, -0.6], 40, 0.004],
  [42.6, [12.00, 1.15, -0.12], [12.53, 0.79, -0.78], 34, 0.0055],
  [47.0, [12.12, 1.12, -0.15], [12.50, 0.78, -0.78], 33, 0.0055],
  [49.6, [13.00, 1.50, 0.15], [13.2, 1.35, -3.0], 42, 0.003],
  [52.5, [13.90, 1.60, 0.20], [22, 1.40, 0.15], 44, 0.003],
  [56.0, [14.75, 1.60, 0.20], [24, 1.35, 0.10], 44, 0.003],
];
const N = K.length;
function key(i) {
  const wrap = Math.floor(i / N), k = K[((i % N) + N) % N];
  const off = wrap * C.P, toff = wrap * C.T;
  return { t: k[0] + toff, p: [k[1][0] + off, k[1][1], k[1][2]], g: [k[2][0] + off, k[2][1], k[2][2]], fov: k[3], ap: k[4] };
}
function hermite(a, b, ma, mb, u, dt) { const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * dt * ma + (-2 * u3 + 3 * u2) * b + (u3 - u2) * dt * mb; }
function interp(t, field) {
  const wrap = Math.floor(t / C.T); t -= wrap * C.T;
  const r = interp0(t, field);
  if (wrap && (field === 'p' || field === 'g')) r[0] += wrap * C.P;
  return r;
}
function interp0(t, field) {
  let i = 0; while (i < N - 1 && K[i + 1][0] <= t) i++;
  const k0 = key(i - 1), k1 = key(i), k2 = key(i + 1), k3 = key(i + 2);
  const dt = k2.t - k1.t, u = (t - k1.t) / dt;
  const get = (k) => k[field];
  const a = get(k1), b = get(k2), pa = get(k0), nb = get(k3);
  const tan = (prev, next, t0, t1) => Array.isArray(prev) ? prev.map((v, j) => (next[j] - v) / (t1 - t0)) : (next - prev) / (t1 - t0);
  // tangents, damped so that slow "hold" segments do not overshoot
  const m1 = tan(pa, b, k0.t, k2.t), m2 = tan(a, nb, k1.t, k3.t);
  const damp = (m, x0, x1) => Array.isArray(m) ? m.map((v, j) => { const s = (x1[j] - x0[j]) / dt; return Math.sign(v) !== Math.sign(s) && Math.abs(s) < 0.02 ? v * 0.3 : v; }) : m;
  const ma = damp(m1, a, b), mb = damp(m2, a, b);
  if (Array.isArray(a)) return a.map((v, j) => hermite(v, b[j], ma[j], mb[j], u, dt));
  return hermite(a, b, ma, mb, u, dt);
}

// cumulative horizontal path length, used for the footsteps (an even number of steps per loop)
const DS = [];
let total = 0;
{ const n = 6000; let prev = interp(0, 'p'); DS.push(0);
  for (let i = 1; i <= n; i++) { const p = interp(i / n * C.T, 'p'); total += Math.hypot(p[0] - prev[0] + (i === n ? 0 : 0), p[2] - prev[2]); DS.push(total); prev = p; }
}
// the last sample wrapped to t=60 equals t=0 + P; correct the jump of P at the end
const steps = 2 * Math.round(total / 1.4);
const stepLen = total / steps;
function distAt(t) { const f = (((t % C.T) + C.T) % C.T) / C.T * (DS.length - 1); const i = Math.floor(f); return DS[i] + (DS[Math.min(i + 1, DS.length - 1)] - DS[i]) * (f - i); }

const sinT = (n, t, ph = 0) => Math.sin(TAU * (n * t / C.T + ph));

// Carriage motion: gentle roll and the rhythm of the rail joints (whole cycles per loop)
export function carriageMotion(t) {
  const roll = THREE.MathUtils.degToRad(0.22 * (0.6 * sinT(7, t, 0.3) + 0.4 * sinT(11, t, 0.71)) + 0.05 * sinT(29, t, 0.2));
  const j = sinT(50, t, 0.1); const bump = 0.0016 * Math.pow(Math.max(0, j), 18) + 0.0011 * Math.pow(Math.max(0, sinT(50, t, 0.13)), 18);
  const sway = 0.003 * sinT(5, t, 0.4);
  return { roll, bump, sway };
}

// Camera pose at time t (carriage-local), including footsteps, breathing and small head movements
export function cameraPose(t) {
  const p = interp(t, 'p'), g = interp(t, 'g');
  const fov = interp(t, 'fov'), ap = interp(t, 'ap');
  const e = 0.02; const pa = interp(t - e, 'p'), pb = interp(t + e, 'p');
  const speed = Math.hypot(pb[0] - pa[0], pb[2] - pa[2]) / (2 * e);
  const walk = THREE.MathUtils.smoothstep(speed, 0.06, 0.35);
  const ph = distAt(t) / stepLen * TAU;
  const bobY = -0.011 * Math.cos(ph) * walk, swayL = 0.007 * Math.sin(ph / 2) * walk, rollW = THREE.MathUtils.degToRad(0.35) * Math.sin(ph / 2) * walk;
  const breath = 0.0035 * sinT(14, t, 0.2);
  const pos = new THREE.Vector3(p[0], p[1] + bobY + breath, p[2]);
  const tgt = new THREE.Vector3(...g);
  const fwd = new THREE.Vector3().subVectors(tgt, pos).normalize();
  const side = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
  pos.addScaledVector(side, swayL);
  // micro head drift (a fraction of a degree)
  const yaw = THREE.MathUtils.degToRad(0.35 * sinT(3, t, 0.1) + 0.2 * sinT(8, t, 0.6));
  const pitch = THREE.MathUtils.degToRad(0.25 * sinT(4, t, 0.3) + 0.15 * sinT(14, t, 0.25) + 0.15 * Math.sin(ph) * walk);
  const focus = pos.distanceTo(tgt);
  return { pos, tgt, fov, ap, focus, yaw, pitch, roll: rollW, speed };
}

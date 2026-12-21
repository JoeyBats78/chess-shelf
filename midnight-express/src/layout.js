// Shared dimensions of the dining carriage (metres). Carriage-local frame:
// x runs along the train (direction of travel), y up (floor at 0), z across (+z = right side).
export const C = {
  L: 15,            // interior length
  ZW: 1.45,         // half width (side wall plane)
  HW: 2.15,         // top of the straight side wall
  HC: 2.62,         // ceiling apex
  END: 0.1,         // end wall thickness
  GW: 1.0,          // gangway length
  P: 16.2,          // carriage pitch (L + 2*END + GW)
  bay0: 1.5, pitch: 2.0, nBays: 6,
  winB: 0.86, winT: 1.86, winW: 1.24,
  tabY: 0.745, tabHX: 0.37,
  lZ: [-1.40, -0.32], rZ: [0.72, 1.40],
  seatY: 0.46, backTop: 1.24,
  aisle: [-0.30, 0.70], doorZ: 0.2, doorW: 0.76, doorH: 2.02,
  v: 15,            // train speed, m/s
  T: 60, fps: 24,
};
C.S = C.v * C.T + C.P;           // length of the scenery period: the world repeats every S metres
C.R = (C.ZW * C.ZW + (C.HC - C.HW) ** 2) / (2 * (C.HC - C.HW));
C.arcCY = C.HC - C.R;
export const bayX = i => C.bay0 + C.pitch * (i + 0.5);
export const ceilY = z => C.arcCY + Math.sqrt(C.R * C.R - z * z);
export const TAU = Math.PI * 2;

// Deterministic RNG
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// Improved Perlin noise (JS), used for terrain and placement
const perm = new Uint8Array(512);
{ const r = rng(1337); const p = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
function grad(h, x, y, z) { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
export function noise3(x, y, z) {
  const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
  x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
  const u = fade(x), v = fade(y), w = fade(z);
  const A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z, B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z;
  return lerp(lerp(lerp(grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z), u), lerp(grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z), u), v),
    lerp(lerp(grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1), u), lerp(grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1), u), v), w);
}
export function fbm3(x, y, z, oct = 5, lac = 2.03, gain = 0.5) {
  let a = 1, s = 0, n = 0;
  for (let i = 0; i < oct; i++) { s += a * noise3(x, y, z); n += a; x *= lac; y *= lac; z *= lac; x += 5.3; a *= gain; }
  return s / n;
}
export function ridged3(x, y, z, oct = 6) {
  let a = 1, s = 0, n = 0, w = 1;
  for (let i = 0; i < oct; i++) {
    let r = 1 - Math.abs(noise3(x, y, z)); r *= r; r *= w; w = clamp(r * 1.6, 0, 1);
    s += a * r; n += a; x *= 2.07; y *= 2.07; z *= 2.07; x += 3.1; a *= 0.52;
  }
  return s / n;
}
// Noise that is periodic in X with period S: sample on a cylinder.
export function pnoise(X, Z, freq, S, oct = 4) {
  const th = TAU * X / S, R = S / TAU;
  return fbm3(Math.cos(th) * R * freq, Math.sin(th) * R * freq, Z * freq, oct);
}

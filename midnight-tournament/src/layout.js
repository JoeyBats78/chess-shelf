// Shared, renderer-free description of the hall. Used by the scene and by the GI baker,
// so the baked bounce light always matches the geometry and the lamps.
import { GAMES, HERO_GAME, STAGE_GAME } from './games.js';

export const HALL = { x0: -7, x1: 7, z0: -22, z1: 18, spring: 7.0, rise: 3.2 };
export const WIN = { w: 2.3, sill: 0.62, spring: 4.6, depth: 0.55 }; // arched top adds w/2
export const BAYS = Array.from({ length: 10 }, (_, i) => -20 + i * 4);
export const MEZZ = { x: 4.9, y: 4.05, t: 0.28, z0: -22, z1: 11.6 };
export const STAIR = { x0: 5.55, x1: 6.95, zTop: 11.6, zBot: 17.2, n: 22 };
export const STAGE = { z: -16, h: 0.45, x: 4.6 };
export const FIRE = { z: 0, w: 1.5, h: 1.15 };
export const TABLE = { w: 1.5, d: 0.94, h: 0.76 };
export const HERO = { x: -5.25, z: 0 };
export const MOON_DIR = norm([-0.86, 0.415, -0.20]);

export function norm(v) { const l = Math.hypot(...v); return v.map(a => a / l); }
export const vaultY = x => HALL.spring + HALL.rise * Math.sqrt(Math.max(0, 1 - (x / HALL.x1) ** 2));

// Each table: position, game, story, lamp position on the cloth, small rotation.
const stories = ['mitten', 'coffee', 'envelope', 'glasses', 'crane', 'letter', 'tipped', 'watch', 'plate', 'scarf', 'postcard', 'newspaper', 'flask'];
export const TABLES = [];
{
  const zs = [-12, -8, -4, 0, 4, 8, 12];
  let k = 0;
  const games = ['evergreen', 'reti', 'steinitz', 'lasker', 'rubinstein', 'marshall', 'legal', 'pillsbury', 'paulsen', 'edlasker', 'zukertort', 'adjourned', 'mcdonnell'];
  for (const side of [-1, 1]) for (const z of zs) {
    if (side === -1 && z === 0) { TABLES.push({ hero: true, x: HERO.x, z: HERO.z, y: 0, rot: 0, game: HERO_GAME, story: 'hero', lamp: [0.54, -0.22], flip: 1 }); continue; }
    const id = games[k], s = stories[k]; k++;
    const j = n => { const t = Math.sin(k * 91.7 + n * 47.3) * 43758.5; return (t - Math.floor(t)) * 2 - 1; };
    TABLES.push({ x: side * 3.7 + j(1) * 0.07, z: z + j(2) * 0.08, y: 0, rot: j(3) * 0.03, game: GAMES.find(g => g.id === id), story: s,
      lamp: [(k % 3 === 1 ? -1 : 1) * (0.55 + j(4) * 0.02), (k % 2 ? -1 : 1) * 0.2 + j(5) * 0.05], flip: k % 4 === 2 ? -1 : 1, warmth: j(6), dim: 0.78 + 0.18 * j(7) });
  }
  TABLES.push({ stage: true, x: 0, z: -18.1, y: STAGE.h, rot: 0, game: STAGE_GAME, story: 'champion', lamp: [0.55, 0.2], flip: 1, warmth: 0, dim: 0.95 });
}
export const LAMP_H = 0.45; // bulb height above the cloth

// type 0: plain point, 1: shaded table lamp with its own shadow tile, 2: flame (flickers)
export const LIGHTS = [];
TABLES.forEach((t, i) => {
  const c = Math.cos(t.rot), s = Math.sin(t.rot), [lx, lz] = t.lamp, w = t.warmth ?? 0, d = t.hero ? 1.05 : t.dim;
  t.lampPos = [t.x + lx * c + lz * s, t.y + TABLE.h + LAMP_H, t.z - lx * s + lz * c];
  LIGHTS.push({ type: 1, tile: i, p: t.lampPos, c: [0.46 * d, (0.262 + 0.015 * w) * d, (0.116 + 0.018 * w) * d], r: 4.2, size: 0.05 });
});
const flame = (p, k, r, size = 0.012) => LIGHTS.push({ type: 2, p, c: [0.62 * k, 0.29 * k, 0.085 * k], r, size });
const point = (p, k, r, size = 0.05) => LIGHTS.push({ type: 0, p, c: [0.62 * k, 0.33 * k, 0.13 * k], r, size });
export const HERO_CANDLE = [HERO.x - 0.53, TABLE.h + 0.265, HERO.z - 0.27];
flame(HERO_CANDLE, 0.09, 2.2);
flame([HALL.x1 - 0.62, 0.55, FIRE.z], 1.7, 7.5, 0.22);
export const SCONCES = [];
for (const z of [-18, -10, -6, -2, 2, 6, 10, 14]) SCONCES.push({ x: -6.72, y: 2.75, z, s: 1, k: 0.2 });
for (const z of [-14, -6, -2.6, 2.6, 6, 10]) SCONCES.push({ x: 6.7, y: 2.3, z, s: -1, k: 0.2 });
for (const x of [-1.72, 1.72]) SCONCES.push({ x, y: 2.5, z: HALL.z1 - 0.06, s: 0, ry: Math.PI, k: 0.32 });
for (const x of [-2.35, 2.35]) SCONCES.push({ x, y: 2.9, z: HALL.z0 + 0.08, s: 0, ry: 0, k: 0.26 });
SCONCES.forEach((s, i) => point([s.x + s.s * 0.12, s.y + 0.14, s.z + (s.s ? 0 : s.ry ? -0.13 : 0.13)], s.k * (0.85 + 0.3 * ((i * 7 % 5) / 5)), 3.4));
export const CHANDELIERS = [[0, 5.7, -10], [0, 5.7, -1], [0, 5.7, 8]];
CHANDELIERS.forEach(p => point([p[0], p[1] + 0.1, p[2]], 1.0, 7.5, 0.3));
export const MEZZ_LAMPS = [[6.0, MEZZ.y + 1.35, -9], [6.0, MEZZ.y + 1.35, 1], [6.0, MEZZ.y + 1.35, 8.6]];
MEZZ_LAMPS.forEach(p => point(p, 0.3, 4));
export const BOARD_LAMP = [0, 4.75, HALL.z0 + 1.0];
point(BOARD_LAMP, 1.7, 6, 0.1);

// Angular output of a shaded lamp; c = cos(angle from straight down). Mirrored in GLSL.
export const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const lampLobe = c => 0.10 + ss(0.28, 0.66, c) + 0.55 * ss(0.62, 0.92, -c);

// Hidden cove light along both cornices: an endless line source that only sees what is above it.
export const COVE = { x: 6.55, y: 6.98, c: [0.20, 0.108, 0.046] };

// GI probe grid
export const GRID = { n: [36, 26, 96], min: [-7, 0, -22], max: [7, 10.4, 18] };

// Simplified occluders: [min, max, albedo, emission?]
export function boxes() {
  const B = [], add = (x0, y0, z0, x1, y1, z1, a, e) => B.push({ a: [x0, y0, z0], b: [x1, y1, z1], c: a, e });
  const wood = [0.2, 0.085, 0.04], cloth = [0.78, 0.72, 0.6], velvet = [0.015, 0.11, 0.055], books = [0.16, 0.08, 0.05];
  for (const t of TABLES) {
    const y = t.y + TABLE.h, w = TABLE.w / 2, d = TABLE.d / 2;
    add(t.x - w, y - 0.42, t.z - d, t.x + w, y, t.z + d, cloth);
    add(t.x - 0.28, y, t.z - 0.28, t.x + 0.28, y + 0.03, t.z + 0.28, [0.36, 0.22, 0.12]);
    for (const s of [-1, 1]) { const cz = t.z + s * 0.98; add(t.x - 0.27, t.y + 0.36, cz - 0.24, t.x + 0.27, t.y + 0.48, cz + 0.24, velvet); add(t.x - 0.27, t.y + 0.5, cz + s * 0.2, t.x + 0.27, t.y + 1.12, cz + s * 0.28, velvet); }
  }
  add(MEZZ.x, MEZZ.y - MEZZ.t, MEZZ.z0, 7, MEZZ.y, MEZZ.z1, wood);
  add(6.62, MEZZ.y, MEZZ.z0, 7, MEZZ.y + 2.6, MEZZ.z1, books);
  add(-STAGE.x, 0, HALL.z0, STAGE.x, STAGE.h, STAGE.z, wood);
  add(-1.5, 1.6, HALL.z0, 1.5, 4.6, HALL.z0 + 0.15, [0.3, 0.25, 0.15]);
  for (const z of BAYS) add(-7, 0, z - 1.15, -6.45, 0.55, z + 1.15, velvet);
  for (let z = -18; z <= 14; z += 4) { add(4.78, 0, z - 0.16, 5.1, MEZZ.y, z + 0.16, wood); add(-7, 0, z - 0.3, -6.78, 7, z + 0.3, wood); }
  for (let i = 0; i < 6; i++) { const f = i / 6; add(STAIR.x0, 0, STAIR.zTop + (1 - f) * 0 + f * 5.6, 6.95, MEZZ.y * (1 - f) - 0.2, STAIR.zTop + (f + 1 / 6) * 5.6, wood); }
  add(6.55, 0, -1.3, 7, 1.7, -0.75, [0.4, 0.36, 0.32]); add(6.55, 0, 0.75, 7, 1.7, 1.3, [0.4, 0.36, 0.32]);
  return B;
}

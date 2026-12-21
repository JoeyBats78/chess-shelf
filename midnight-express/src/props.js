// Table settings and small stories: chess sets with famous positions, tea, books, letters, a pocket watch...
import * as THREE from 'three';
import { C, bayX, rng, TAU } from './layout.js';
import { slab, lathe, roundProfile, tube, cyl, sphere, torus, plane, extrude, xf, param } from './geom.js';
import { M } from './materials.js';
import { glassMat } from './glass.js';
import { Builder } from './carriage.js';

const Y = C.tabY; // cloth surface
export const GAMES = {
  immortal: { fen: 'r1bk3r/p2pBpNp/n4n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1', title: 'Anderssen - Kieseritzky, London 1851' },
  opera: { fen: '1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5', title: 'Morphy - Duke Karl / Count Isouard, Paris 1858' },
  evergreen: { fen: '1r2k1r1/pbppnp1p/1bn2P2/7q/Q7/B1PB1N2/P4PPP/3RR1K1', title: 'Anderssen - Dufresne, Berlin 1852' },
};

// --- geometry library (cached) -------------------------------------------------------------------
const G = {};
const arc = (cx, cy, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
function base(r, h) { return [[0.0005, 0], [r, 0], [r, h * 0.25], [r * 0.92, h * 0.4], [r * 0.95, h * 0.55], [r * 0.8, h * 0.75], [r * 0.7, h]]; }
function pieceGeom(type) {
  if (G['p' + type]) return G['p' + type];
  let pr;
  const b = base(0.0135, 0.008);
  if (type === 'p') pr = [...b, [0.0085, 0.01], [0.0055, 0.019], [0.0078, 0.0205], [0.0078, 0.0218], [0.0045, 0.0228], ...arc(0, 0.0283, 0.0063, -Math.PI / 2 + 0.6, Math.PI / 2, 8)];
  if (type === 'r') pr = [...base(0.015, 0.009), [0.0105, 0.011], [0.0085, 0.03], [0.0105, 0.032], [0.0105, 0.034], [0.0115, 0.035], [0.0115, 0.044], [0.0085, 0.044], [0.0085, 0.04], [0.0005, 0.04]];
  if (type === 'b') pr = [...b, [0.0085, 0.011], [0.0052, 0.03], [0.0085, 0.032], [0.0085, 0.0335], [0.005, 0.035], [0.0062, 0.038], ...arc(0, 0.044, 0.0068, -Math.PI / 2 + 0.35, Math.PI / 2 - 0.7, 8), [0.0022, 0.0515], ...arc(0, 0.0535, 0.0022, -Math.PI / 2 + 0.4, Math.PI / 2, 4)];
  if (type === 'q') pr = [...base(0.0145, 0.009), [0.0095, 0.012], [0.0058, 0.036], [0.0095, 0.039], [0.0095, 0.041], [0.0055, 0.043], [0.0065, 0.048], [0.0098, 0.056], [0.0088, 0.058], [0.004, 0.06], ...arc(0, 0.0625, 0.0032, -Math.PI / 2 + 0.3, Math.PI / 2, 4)];
  if (type === 'k') pr = [...base(0.015, 0.009), [0.01, 0.012], [0.006, 0.04], [0.01, 0.043], [0.01, 0.045], [0.0058, 0.047], [0.0068, 0.052], [0.0095, 0.058], [0.009, 0.061], [0.003, 0.063], [0.0015, 0.064]];
  if (type === 'n') pr = [...base(0.0145, 0.009), [0.01, 0.011], [0.0105, 0.013], [0.0005, 0.013]];
  let g = lathe(roundProfile(pr, 0.25, 2), 28);
  const parts = [g];
  if (type === 'r') for (let i = 0; i < 6; i++) { const a = i * TAU / 6; parts.push(xf(slab(0.0045, 0.0045, 0.0055, 0.0008, { res: 0.01 }), { p: [Math.cos(a) * 0.0098, 0.0462, Math.sin(a) * 0.0098], r: [0, -a, 0] })); }
  if (type === 'q') for (let i = 0; i < 8; i++) { const a = i * TAU / 8; parts.push(xf(sphere(0.0018, 8, 6), { p: [Math.cos(a) * 0.0088, 0.0585, Math.sin(a) * 0.0088] })); }
  if (type === 'k') { parts.push(xf(slab(0.0028, 0.012, 0.0028, 0.0006, { res: 0.01 }), { p: [0, 0.069, 0] }), xf(slab(0.0028, 0.0028, 0.009, 0.0006, { res: 0.01 }), { p: [0, 0.0695, 0] })); }
  if (type === 'n') {
    const s = new THREE.Shape();
    const pts = [[-9, 0], [8, 0], [9, 5], [8.5, 9], [11, 14], [16, 17], [19, 19.5], [19.6, 22.5], [17.2, 24.6], [11.5, 28], [9.2, 31], [8.4, 36], [5.8, 38.6], [4.2, 34.2], [0.5, 33.6], [-3.8, 30.5], [-7, 25.5], [-9.4, 18.5], [-10.4, 10.5], [-10.2, 4]].map(([x, y]) => [x * 0.001, y * 0.001]);
    s.moveTo(...pts[0]); for (const p of pts.slice(1)) s.lineTo(...p); s.lineTo(...pts[0]);
    const head = extrude(s, 0.0078, 0.0016, 4);
    parts.push(xf(head, { p: [0, 0.012, 0] }));
  }
  const out = parts.length > 1 ? mergeList(parts) : g;
  G['p' + type] = out;
  return out;
}
import { merge as mergeList } from './geom.js';
const pieceH = { p: 0.036, r: 0.046, b: 0.055, q: 0.064, k: 0.072, n: 0.05 };

function plateG(R) { const k = 'pl' + R; return G[k] || (G[k] = lathe(roundProfile([[0.0005, 0], [R * 0.55, 0], [R * 0.58, 0.003], [R * 0.7, 0.007], [R * 0.92, 0.012], [R, 0.016], [R * 0.985, 0.0175], [R * 0.9, 0.0145], [R * 0.7, 0.0095], [R * 0.56, 0.0065], [0.0005, 0.0065]], 0.3, 2), 56)); }
function cupG() { return G.cup || (G.cup = mergeList([lathe(roundProfile([[0.0005, 0], [0.021, 0], [0.023, 0.004], [0.03, 0.02], [0.039, 0.046], [0.042, 0.055], [0.0405, 0.0562], [0.037, 0.05], [0.028, 0.024], [0.019, 0.0085], [0.0005, 0.0085]], 0.3, 2), 48),
  xf(torus(0.014, 0.0035, 8, 20, Math.PI * 1.25), { p: [0.042, 0.032, 0], r: [0, 0, -Math.PI * 0.62] })])); }
function wineGlassG() { return G.wg || (G.wg = lathe(roundProfile([[0.0005, 0], [0.034, 0], [0.035, 0.0025], [0.006, 0.006], [0.0038, 0.014], [0.0035, 0.08], [0.009, 0.09], [0.026, 0.104], [0.036, 0.125], [0.0345, 0.158], [0.0335, 0.1585], [0.0335, 0.158], [0.0345, 0.125], [0.0248, 0.106], [0.008, 0.094], [0.0005, 0.093]], 0.3, 2), 48)); }
function snifterG() { return G.sn || (G.sn = lathe(roundProfile([[0.0005, 0], [0.03, 0], [0.031, 0.003], [0.005, 0.006], [0.004, 0.03], [0.02, 0.04], [0.042, 0.065], [0.04, 0.1], [0.03, 0.115], [0.029, 0.1155], [0.0385, 0.1], [0.0405, 0.066], [0.019, 0.042], [0.0005, 0.04]], 0.3, 2), 48)); }
function fillG(prof) { return lathe(prof, 32); }

function knifeG() { if (G.kn) return G.kn; const s = new THREE.Shape(); s.moveTo(0, -0.004); s.lineTo(0.09, -0.005); s.quadraticCurveTo(0.11, -0.006, 0.12, -0.004); s.lineTo(0.205, -0.007); s.quadraticCurveTo(0.225, 0.0, 0.205, 0.008); s.lineTo(0.12, 0.004); s.quadraticCurveTo(0.11, 0.006, 0.09, 0.005); s.lineTo(0, 0.0045); s.quadraticCurveTo(-0.006, 0, 0, -0.004);
  return G.kn = xf(extrude(s, 0.0025, 0.0008), { r: [Math.PI / 2, 0, 0] }); }
function forkG() { if (G.fk) return G.fk; const s = new THREE.Shape(); s.moveTo(0, -0.0045); s.lineTo(0.12, -0.004); s.quadraticCurveTo(0.14, -0.011, 0.15, -0.011); s.lineTo(0.19, -0.011);
  for (let i = 0; i < 4; i++) { const z0 = -0.011 + i * 0.0059; s.lineTo(0.19, z0 + 0.0035); s.lineTo(0.155, z0 + 0.004); s.lineTo(0.155, z0 + 0.0059); }
  s.lineTo(0.19, 0.011); s.lineTo(0.15, 0.011); s.quadraticCurveTo(0.14, 0.011, 0.12, 0.004); s.lineTo(0, 0.0045); s.quadraticCurveTo(-0.006, 0, 0, -0.0045);
  return G.fk = xf(extrude(s, 0.0022, 0.0007), { r: [Math.PI / 2, 0, 0] }); }
function spoonG() { if (G.sp) return G.sp; const s = new THREE.Shape(); s.moveTo(0, -0.004); s.lineTo(0.12, -0.0035); s.quadraticCurveTo(0.13, -0.004, 0.135, -0.012); s.absellipse(0.16, 0, 0.026, 0.017, Math.PI, Math.PI * 3, false); s.quadraticCurveTo(0.13, 0.004, 0.12, 0.0035); s.lineTo(0, 0.004); s.quadraticCurveTo(-0.006, 0, 0, -0.004);
  return G.sp = xf(extrude(s, 0.0022, 0.0008), { r: [Math.PI / 2, 0, 0] }); }

// --- placement helpers -----------------------------------------------------------------------------
export function buildProps(carriage) {
  const group = new THREE.Group(); group.name = 'props';
  const B = new Builder();
  const occ = Array.from({ length: 12 }, () => []);   // sphere occluders per table
  const candles = [], steams = [], extraLights = [];
  const glass = glassMat({ refl: 1.4, rough: 0.01, opacity: 0.02, tint: [0.02, 0.02, 0.025] });
  const mSilver = M.silver(), mBrass = M.brass(), mGold = M.gold();
  const tables = carriage.tables;
  const T = i => tables.find(t => t.idx === i);
  const O = (ti, x, y, z, r) => occ[ti].push([x, y, z, r]);

  const put = (g, m, p, ry = 0, s = 1) => B.add(xf(g, { p, r: [0, ry, 0], s: [s, s, s] }), m);

  function dinnerPlate(ti, x, z, ry, opts = {}) {
    put(plateG(0.13), M.porcelainPlate(0.13, 0.108), [x, Y, z]);
    O(ti, x, Y + 0.008, z, 0.03);
    if (opts.side) put(plateG(0.085), M.porcelainPlate(0.085, 0.07), [x + Math.cos(ry) * 0.0, Y + 0.0172, z]);
    if (opts.napkin) napkin(x, Y + (opts.side ? 0.026 : 0.017), z, ry);
  }
  function cutlery(x, z, ry, spread = 0.16) {
    // knives/spoons on one side, forks on the other, laid along the diner's axis
    const ca = Math.cos(ry), sa = Math.sin(ry);
    const lp = (dx, dz) => [x + dx * ca - dz * sa, Y + 0.0015, z + dx * sa + dz * ca];
    const k = forkG(), f = knifeG(), s = spoonG();
    put(f, mSilver, lp(-0.1, -spread), ry + Math.PI / 2); put(s, mSilver, lp(-0.1, -spread - 0.03), ry + Math.PI / 2);
    put(k, mSilver, lp(-0.1, spread), ry + Math.PI / 2); put(k, mSilver, lp(-0.08, spread + 0.03), ry + Math.PI / 2);
  }
  function napkin(x, y, z, ry) {
    const g = param((u, v) => { const a = (u - 0.5) * 0.12, b = (v - 0.5) * 0.09; const h = 0.035 * (1 - Math.abs(u - 0.5) * 2) * Math.sin(v * Math.PI); return [a, h + 0.002 * Math.sin(u * 40), b * (1 - 0.3 * Math.abs(u - 0.5))]; }, 20, 10);
    put(g, M.linen([1, 0, 0]), [x, y, z], ry);
  }
  function wineGlass(ti, x, z, fill = 0, col = [0.16, 0.005, 0.01]) {
    put(wineGlassG(), glass, [x, Y, z]);
    O(ti, x, Y + 0.12, z, 0.03);
    if (fill > 0) { const h = 0.1 + fill * 0.04; put(fillG(roundProfile([[0.0005, 0.094], [0.008, 0.095], [0.024, 0.107], [0.031 + fill * 0.003, h], [0.0005, h]], 0.3, 2)), M.liquid(col), [x, Y, z]); }
  }
  function snifter(ti, x, z, col = [0.25, 0.08, 0.01]) {
    put(snifterG(), glass, [x, Y, z]); O(ti, x, Y + 0.07, z, 0.035);
    put(fillG([[0.0005, 0.041], [0.019, 0.043], [0.03, 0.052], [0.0005, 0.052]]), M.liquid(col), [x, Y, z]);
  }
  function teacup(ti, x, z, ry, steaming, tea = true) {
    put(plateG(0.068), M.porcelainPlate(0.068, 0.055), [x, Y, z]);
    put(cupG(), M.porcelainCup(0.055, 0.044), [x, Y + 0.0065, z], ry);
    if (tea) put(cyl(0.0355, 0.0355, 0.001, 32), M.liquid([0.09, 0.03, 0.008]), [x, Y + 0.0065 + 0.043, z]);
    put(spoonG(), mSilver, [x + 0.02, Y + 0.012, z + 0.045], ry + 0.4, 0.7);
    O(ti, x, Y + 0.035, z, 0.035);
    if (steaming) steams.push([x, Y + 0.052, z]);
  }
  function teapot(ti, x, z, ry) {
    const body = lathe(roundProfile([[0.0005, 0], [0.04, 0], [0.042, 0.004], [0.065, 0.03], [0.07, 0.06], [0.06, 0.095], [0.045, 0.108], [0.044, 0.112], [0.0005, 0.112]], 0.35, 3), 48);
    const lid = lathe(roundProfile([[0.0005, 0.112], [0.044, 0.112], [0.03, 0.125], [0.008, 0.13], [0.012, 0.14], [0.0005, 0.148]], 0.4, 3), 32);
    const spout = tube([[0.06, 0.04, 0], [0.09, 0.06, 0], [0.105, 0.095, 0], [0.12, 0.11, 0]], 0.011, 20, 10);
    const handle = xf(torus(0.032, 0.006, 8, 24, Math.PI * 1.1), { p: [-0.07, 0.065, 0], r: [0, 0, Math.PI * 0.45] });
    const m = M.porcelainCup(0.105, 0.075);
    for (const g of [body, lid, spout, handle]) put(g, m, [x, Y, z], ry);
    O(ti, x, Y + 0.06, z, 0.07);
  }
  function candle(ti, x, z, h = 0.12, seed = 0) {
    const holder = lathe(roundProfile([[0.0005, 0], [0.045, 0], [0.047, 0.005], [0.02, 0.015], [0.01, 0.03], [0.012, 0.075], [0.022, 0.085], [0.025, 0.09], [0.012, 0.092], [0.0005, 0.092]], 0.35, 3), 32);
    put(holder, mBrass, [x, Y, z]);
    const top = 0.09 + h;
    const melt = 0.002 * Math.sin(seed * 7);
    put(lathe(roundProfile([[0.0005, 0.09], [0.011, 0.09], [0.011, top - 0.006], [0.0105, top - 0.002 + melt], [0.006, top - 0.004], [0.0005, top - 0.005]], 0.3, 2), 24), M.wax(top), [x, Y, z]);
    put(xf(tube([[0, 0, 0], [0.0005, 0.006, 0], [0.0012, 0.01, 0]], 0.0006, 6, 4), { p: [0, top - 0.005, 0] }), M.plain([0.02, 0.015, 0.01], 0.8), [x, Y, z]);
    // wax drips
    for (let i = 0; i < 3; i++) { const a = seed * 3 + i * 2.1; put(xf(sphere(0.0025, 6, 5), { s: [1, 3 + i, 1] }), M.wax(top), [x + Math.cos(a) * 0.011, Y + top - 0.015 - i * 0.008, z + Math.sin(a) * 0.011]); }
    O(ti, x, Y + 0.08, z, 0.016);
    candles.push({ p: [x, Y + top + 0.012, z], seed, ti });
  }
  function book(ti, x, z, ry, open = true, col = [0.18, 0.03, 0.025], seed = 0) {
    if (open) {
      const w = 0.13, d = 0.19;
      for (const s of [-1, 1]) {
        const pages = param((u, v) => { const a = u * w; const y = 0.016 * Math.sin(Math.min(1, u * 3) * Math.PI / 2) * (1 - u * 0.4) + 0.004; return [s * (0.004 + a), y, (v - 0.5) * d]; }, 24, 4);
        put(pages, M.paper(-1, 30, seed + s), [x, Y + 0.008, z], ry);
        put(xf(slab(w + 0.01, 0.004, d + 0.012, 0.0015, { res: 0.05 }), { p: [s * (w / 2 + 0.004), 0, 0] }), M.leather(col), [x, Y + 0.003, z], ry);
        // page block edges
        put(xf(slab(w - 0.004, 0.012, d - 0.004, 0.001, { res: 0.05 }), { p: [s * (w / 2 + 0.006), 0.009 - 0.004, 0] }), M.plain([0.7, 0.64, 0.5], 0.8, 0, 0.6, 300), [x, Y + 0.002, z], ry);
      }
      O(ti, x, Y + 0.01, z, 0.04);
    } else {
      put(slab(0.14, 0.028, 0.2, 0.004, { res: 0.04 }), M.leather(col), [x, Y + 0.014, z], ry);
      put(slab(0.132, 0.022, 0.19, 0.001, { res: 0.04 }), M.plain([0.7, 0.64, 0.5], 0.8, 0, 0.5, 400), [x + 0.004, Y + 0.014, z], ry);
      O(ti, x, Y + 0.014, z, 0.05);
    }
  }
  function letters(ti, x, z, ry, n = 3, seed = 0) {
    const r = rng(seed * 13 + 2);
    for (let i = 0; i < n; i++) {
      const g = param((u, v) => [(u - 0.5) * 0.15, 0.002 * Math.sin(u * Math.PI) + 0.003 * Math.sin(v * 3 + i) * u, (v - 0.5) * 0.2], 10, 10);
      put(g, M.paper(1, 22, seed + i, [0.8, 0.75, 0.62]), [x + (r() - 0.5) * 0.06, Y + 0.001 + i * 0.0012, z + (r() - 0.5) * 0.06], ry + (r() - 0.5) * 0.6);
    }
    // envelope with wax seal
    put(slab(0.16, 0.003, 0.1, 0.001, { res: 0.05 }), M.plain([0.72, 0.64, 0.48], 0.85, 0, 0.3, 60), [x + 0.1, Y + 0.002, z - 0.06], ry + 0.3);
    put(xf(sphere(0.011, 16, 8), { s: [1, 0.3, 1] }), M.plain([0.3, 0.02, 0.02], 0.4, 0, 0.3, 200, 0.6), [x + 0.1, Y + 0.0045, z - 0.06], 0);
  }
  function pen(x, z, ry) {
    put(xf(tube([[0, 0, 0], [0.13, 0, 0]], 0.0055, 4, 12), { p: [-0.065, 0, 0] }), M.plain([0.01, 0.01, 0.012], 0.15, 0, 0.1, 50, 1), [x, Y + 0.0055, z], ry);
    put(xf(cyl(0.0057, 0.0057, 0.006, 16), { r: [0, 0, Math.PI / 2], p: [0.03, 0, 0] }), mGold, [x, Y + 0.0055, z], ry);
    put(xf(cyl(0.001, 0.0045, 0.02, 12), { r: [0, 0, Math.PI / 2], p: [0.075, 0, 0] }), mGold, [x, Y + 0.0045, z], ry);
  }
  function inkwell(ti, x, z) {
    put(slab(0.05, 0.04, 0.05, 0.006, { res: 0.02 }), glass, [x, Y + 0.02, z]);
    put(slab(0.04, 0.028, 0.04, 0.004, { res: 0.02 }), M.liquid([0.005, 0.008, 0.03]), [x, Y + 0.016, z]);
    put(lathe([[0.0005, 0.04], [0.016, 0.04], [0.017, 0.048], [0.01, 0.052], [0.0005, 0.055]], 24), mBrass, [x, Y, z]);
    O(ti, x, Y + 0.025, z, 0.03);
  }
  function pocketWatch(ti, x, z, ry) {
    const W = new THREE.Group();
    put(xf(cyl(0.024, 0.024, 0.009, 40), { p: [0, 0.0045, 0] }), mGold, [x, Y, z], ry);
    put(xf(torus(0.024, 0.0025, 8, 48), { p: [0, 0.009, 0], r: [Math.PI / 2, 0, 0] }), mGold, [x, Y, z], ry);
    const dial = new THREE.CircleGeometry(0.021, 40); dial.rotateX(-Math.PI / 2);
    put(dial, M.enamel(), [x, Y + 0.0092, z], ry);
    put(xf(slab(0.0012, 0.0006, 0.013, 0.0002, { res: 0.01 }), { p: [0, 0, -0.006], r: [0, 0.8, 0] }), M.plain([0.02, 0.02, 0.03], 0.2, 1), [x, Y + 0.0097, z], ry);
    put(xf(slab(0.0012, 0.0006, 0.017, 0.0002, { res: 0.01 }), { p: [0.004, 0, -0.004], r: [0, -0.5, 0] }), M.plain([0.02, 0.02, 0.03], 0.2, 1), [x, Y + 0.0099, z], ry);
    // open hunter lid
    put(xf(cyl(0.024, 0.024, 0.003, 40), { p: [0, 0.024, -0.028], r: [-1.25, 0, 0] }), mGold, [x, Y, z], ry);
    put(xf(sphere(0.004, 12, 8), { p: [0, 0.005, 0.027] }), mGold, [x, Y, z], ry);
    // chain
    const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; pts.push([0.03 * Math.sin(t * 5) + t * 0.05, 0.0015 + 0.002 * Math.abs(Math.sin(t * 9)), 0.03 + t * 0.12]); }
    put(tube(pts, 0.0012, 80, 5), mGold, [x, Y, z], ry);
    O(ti, x, Y + 0.006, z, 0.022);
  }
  function spectacles(x, z, ry) {
    for (const s of [-1, 1]) put(xf(torus(0.016, 0.0009, 6, 32), { p: [s * 0.02, 0.002, 0], r: [Math.PI / 2 - 0.15, 0, 0] }), mGold, [x, Y + 0.012, z], ry);
    put(tube([[-0.006, 0.004, 0], [0, 0.007, 0], [0.006, 0.004, 0]], 0.0008, 8, 4), mGold, [x, Y + 0.012, z], ry);
    for (const s of [-1, 1]) put(tube([[s * 0.036, 0.003, 0], [s * 0.04, 0.0, 0.05], [s * 0.035, -0.008, 0.1]], 0.0008, 12, 4), mGold, [x, Y + 0.012, z], ry);
  }
  function budVase(ti, x, z, seed = 0) {
    const r = rng(seed + 9);
    put(lathe(roundProfile([[0.0005, 0], [0.025, 0], [0.026, 0.004], [0.014, 0.02], [0.02, 0.05], [0.008, 0.11], [0.006, 0.15], [0.009, 0.155], [0.0005, 0.155]], 0.35, 3), 32), mSilver, [x, Y, z]);
    for (let i = 0; i < 4; i++) {
      const a = r() * TAU, l = 0.08 + r() * 0.06;
      const tip = [Math.cos(a) * 0.04 * r(), 0.15 + l, Math.sin(a) * 0.04 * r()];
      put(tube([[0, 0.12, 0], [tip[0] * 0.5, 0.15 + l * 0.6, tip[2] * 0.5], tip], 0.0012, 12, 4), M.plain([0.03, 0.05, 0.02], 0.7), [x, Y, z]);
      for (let j = 0; j < 5; j++) put(sphere(0.0045, 10, 8), M.plain([0.35, 0.01, 0.015], 0.25, 0, 0.3, 80, 0.8), [x + tip[0] + (r() - 0.5) * 0.015, Y + tip[1] + (r() - 0.5) * 0.012, z + tip[2] + (r() - 0.5) * 0.015]);
      put(xf(sphere(0.012, 10, 6), { s: [1, 0.25, 0.5] }), M.plain([0.02, 0.08, 0.035], 0.55), [x + tip[0] * 0.6, Y + 0.15 + l * 0.5, z + tip[2] * 0.6], a);
    }
    O(ti, x, Y + 0.08, z, 0.025);
  }
  function pipe(x, z, ry) {
    put(lathe(roundProfile([[0.0005, 0], [0.014, 0.002], [0.017, 0.02], [0.016, 0.035], [0.012, 0.036], [0.012, 0.01], [0.0005, 0.008]], 0.3, 2), 24), M.burl([0, 1, 0]), [x, Y + 0.004, z], ry);
    put(tube([[0.012, 0.012, 0], [0.05, 0.01, 0], [0.1, 0.008, 0.005], [0.13, 0.009, 0.006]], 0.0045, 20, 8), M.plain([0.02, 0.014, 0.01], 0.2, 0, 0.2, 40, 1), [x, Y, z], ry);
  }
  function ashtray(x, z) { put(lathe(roundProfile([[0.0005, 0], [0.05, 0], [0.055, 0.015], [0.048, 0.016], [0.04, 0.006], [0.0005, 0.006]], 0.3, 2), 32), mBrass, [x, Y, z]); }
  function cloche(ti, x, z) {
    put(plateG(0.12), M.porcelainPlate(0.12, 0.1), [x, Y, z]);
    put(lathe(roundProfile([[0.0005, 0.13], [0.03, 0.128], [0.08, 0.11], [0.105, 0.06], [0.11, 0.02], [0.112, 0.012], [0.106, 0.012], [0.104, 0.02], [0.099, 0.06], [0.0005, 0.1]], 0.3, 2), 48), mSilver, [x, Y + 0.005, z]);
    put(lathe([[0.0005, 0.13], [0.008, 0.132], [0.012, 0.142], [0.0005, 0.15]], 16), mSilver, [x, Y + 0.005, z]);
    O(ti, x, Y + 0.06, z, 0.09);
  }
  function armillary(ti, x, z) {
    put(lathe(roundProfile([[0.0005, 0], [0.04, 0], [0.042, 0.006], [0.015, 0.02], [0.008, 0.06], [0.012, 0.07], [0.0005, 0.072]], 0.3, 2), 32), mBrass, [x, Y, z]);
    const c = [x, Y + 0.14, z];
    for (let i = 0; i < 4; i++) put(xf(torus(0.065, 0.0018, 6, 64), { r: [Math.PI / 2 * (i === 0 ? 1 : 0), i * 0.7, i === 3 ? 0.41 : 0] }), mBrass, c);
    put(xf(torus(0.07, 0.006, 6, 64, Math.PI), { r: [0, 0, Math.PI / 2] }), mBrass, c);
    put(sphere(0.016, 20, 14), M.plain([0.02, 0.04, 0.12], 0.2, 0, 0.2, 60, 1), c);
    put(xf(cyl(0.0015, 0.0015, 0.16, 6), { r: [0, 0, 0.41] }), mBrass, c);
    O(ti, x, Y + 0.13, z, 0.07);
  }
  function operaGlasses(x, z, ry) {
    for (const s of [-1, 1]) {
      put(xf(lathe(roundProfile([[0.0005, 0], [0.016, 0], [0.016, 0.006], [0.013, 0.012], [0.013, 0.035], [0.011, 0.045], [0.0005, 0.045]], 0.3, 2), 24), { r: [Math.PI / 2, 0, 0], p: [s * 0.017, 0.016, -0.02] }), M.leather([0.03, 0.02, 0.015]), [x, Y, z], ry);
      put(xf(torus(0.0155, 0.0022, 6, 24), { p: [s * 0.017, 0.016, -0.02] }), mGold, [x, Y, z], ry);
    }
    put(xf(slab(0.022, 0.006, 0.006, 0.002, { res: 0.01 }), { p: [0, 0.028, 0.0] }), mGold, [x, Y, z], ry);
  }
  function scoresheet(x, z, ry, seed) { put(plane(0.14, 0.2), M.paper(1, 26, seed, [0.82, 0.77, 0.64]), [x, Y + 0.0012, z], ry); put(xf(plane(0.14, 0.2), { r: [-Math.PI / 2, 0, 0] }), M.paper(1, 26, seed, [0.82, 0.77, 0.64]), [x, Y + 0.0012, z], ry); }

  // chess set: board + pieces from FEN + captured pieces lined up
  function chess(ti, game, zOff = 0, flip = false, capSide = 1) {
    const t = T(ti); const bx = t.x, bz = t.z + zOff;
    const sq = 0.038, bw = sq * 8 / (1 - 2 * 0.07);
    put(slab(bw, 0.016, bw, 0.004, { res: 0.05 }), M.mahog([1, 0, 0]), [bx, Y + 0.008, bz]);
    put(xf(plane(bw, bw), { r: [-Math.PI / 2, 0, 0] }), M.board(), [bx, Y + 0.0162, bz]);
    const by = Y + 0.0164;
    const rows = GAMES[game].fen.split('/');
    const count = { w: {}, b: {} };
    const r = rng(ti * 7 + 1);
    rows.forEach((row, ri) => {
      let f = 0; const rank = 7 - ri;
      for (const ch of row) {
        if (/\d/.test(ch)) { f += +ch; continue; }
        const white = ch === ch.toUpperCase(); const type = ch.toLowerCase();
        count[white ? 'w' : 'b'][type] = (count[white ? 'w' : 'b'][type] || 0) + 1;
        const x = bx + (rank - 3.5) * sq * (flip ? -1 : 1) + (r() - 0.5) * 0.004, z = bz + (f - 3.5) * sq * (flip ? -1 : 1) + (r() - 0.5) * 0.004;
        let ry = (r() - 0.5) * 0.5;
        if (type === 'n') ry = (white ? 0 : Math.PI) + (flip ? Math.PI : 0) + (r() - 0.5) * 0.4;
        put(pieceGeom(type), white ? M.pieceW() : M.pieceB(), [x, by, z], ry);
        O(ti, x, by + pieceH[type] * 0.45, z, Math.min(0.012, pieceH[type] * 0.3));
        f++;
      }
    });
    // captured pieces, in neat little rows beside the board
    const full = { p: 8, n: 2, b: 2, r: 2, q: 1, k: 1 };
    let ci = 0;
    for (const col of ['w', 'b']) {
      let j = 0;
      for (const type of ['q', 'r', 'b', 'n', 'p']) {
        const n = Math.max(0, full[type] - (count[col][type] || 0));
        for (let i = 0; i < n; i++) {
          const x = bx + (col === 'w' ? -1 : 1) * (bw / 2 - 0.02 - j * 0.03) * (flip ? -1 : 1);
          const z = bz + capSide * (bw / 2 + 0.03 + (j % 2) * 0.004);
          put(pieceGeom(type), col === 'w' ? M.pieceW() : M.pieceB(), [x + (r() - 0.5) * 0.006, Y, z + (r() - 0.5) * 0.01], r() * 6);
          j++; ci++;
        }
      }
    }
  }

  // ---------------- the twelve tables ----------------
  const L = i => T(i);
  // L0: a dinner for two, finished; wine and a guttering candle
  { const t = L(0); const r = rng(11);
    dinnerPlate(0, t.x - 0.25, t.z + 0.22, 0, { napkin: false }); cutlery(t.x - 0.25, t.z + 0.22, 0);
    dinnerPlate(0, t.x + 0.25, t.z - 0.05, Math.PI, { side: true, napkin: true });
    wineGlass(0, t.x - 0.12, t.z + 0.38, 0.35); wineGlass(0, t.x + 0.13, t.z + 0.15, 0.1);
    napkin(t.x - 0.1, Y + 0.002, t.z - 0.05, 0.7);
    candle(0, t.x + 0.02, t.z + 0.38, 0.05, 1); budVase(0, t.x - 0.02, t.z + 0.1, 3); }
  // L1: the Immortal Game
  { const t = L(1); chess(1, 'immortal', 0.06, false, 1); snifter(1, t.x + 0.27, t.z + 0.33); pipe(t.x - 0.26, t.z + 0.32, 0.4); ashtray(t.x - 0.25, t.z + 0.34);
    scoresheet(t.x - 0.25, t.z - 0.2, 0.15, 4); pen(t.x - 0.22, t.z - 0.09, 1.3); candle(1, t.x + 0.25, t.z - 0.2, 0.09, 2); }
  // L2: afternoon tea, a book left open
  { const t = L(2); teapot(2, t.x + 0.02, t.z - 0.18, 0.6); teacup(2, t.x - 0.22, t.z + 0.24, 0.5, false); teacup(2, t.x + 0.24, t.z + 0.2, 2.5, false, false);
    book(2, t.x - 0.2, t.z - 0.05, 0.25, true, [0.05, 0.08, 0.05], 3); spectacles(t.x + 0.12, t.z + 0.35, 0.3); put(plateG(0.085), M.porcelainPlate(0.085, 0.07), [t.x + 0.2, Y, t.z - 0.02]); }
  // L3: correspondence: letters, envelope, pen and ink, a pocket watch
  { const t = L(3); letters(3, t.x - 0.12, t.z + 0.12, 0.2, 4, 7); pen(t.x + 0.05, t.z + 0.25, -0.5); inkwell(3, t.x + 0.18, t.z + 0.33);
    pocketWatch(3, t.x + 0.2, t.z - 0.05, 0.6); candle(3, t.x - 0.25, t.z - 0.22, 0.11, 3); teacup(3, t.x + 0.24, t.z + 0.12, 1.2, false); }
  // L4: a steaming cup of tea and a novel
  { const t = L(4); teacup(4, t.x - 0.2, t.z + 0.25, 0.3, true); book(4, t.x + 0.05, t.z + 0.12, -0.15, true, [0.18, 0.03, 0.025], 9);
    book(4, t.x + 0.22, t.z - 0.2, 0.1, false, [0.04, 0.05, 0.12]); pocketWatch(4, t.x - 0.2, t.z - 0.02, 2.2); put(plateG(0.085), M.porcelainPlate(0.085, 0.07), [t.x - 0.25, Y, t.z - 0.25]); }
  // L5: the Evergreen Game
  { const t = L(5); chess(5, 'evergreen', 0.06, false, 1); teacup(5, t.x - 0.27, t.z - 0.22, 0.2, true); teacup(5, t.x + 0.27, t.z - 0.2, 2.8, false);
    scoresheet(t.x + 0.25, t.z + 0.34, -0.3, 8); candle(5, t.x - 0.26, t.z + 0.35, 0.07, 5); }
  // R0: a formal setting for two, untouched
  { const t = L(6); for (const s of [-1, 1]) { dinnerPlate(6, t.x + s * 0.24, t.z, s > 0 ? Math.PI : 0, { side: true, napkin: true }); cutlery(t.x + s * 0.24, t.z, s > 0 ? Math.PI : 0, 0.15); wineGlass(6, t.x + s * 0.12, t.z + s * 0.2, 0); }
    budVase(6, t.x, t.z - 0.12, 6); candle(6, t.x + 0.02, t.z + 0.12, 0.13, 6); }
  // R1: a travel atlas, compass and coffee
  { const t = L(7); put(xf(plane(0.42, 0.3), { r: [-Math.PI / 2, 0, 0.05] }), M.paper(1, 12, 21, [0.74, 0.68, 0.5]), [t.x - 0.05, Y + 0.0012, t.z]);
    put(lathe([[0.0005, 0], [0.03, 0], [0.032, 0.012], [0.028, 0.014], [0.0005, 0.014]], 32), mBrass, [t.x + 0.05, Y + 0.002, t.z + 0.05]);
    teacup(7, t.x + 0.24, t.z - 0.18, 1.9, false); operaGlasses(t.x - 0.2, t.z - 0.2, 0.5); }
  // R2: the window table: a single glass, berries, a telegram
  { const t = L(8); wineGlass(8, t.x + 0.18, t.z - 0.18, 0.5, [0.35, 0.12, 0.02]); budVase(8, t.x - 0.18, t.z + 0.1, 8); letters(8, t.x + 0.05, t.z - 0.05, -0.4, 1, 31); candle(8, t.x - 0.2, t.z - 0.18, 0.1, 8); }
  // R3: the Opera Game, with opera glasses and a programme
  { const t = L(9); chess(9, 'opera', -0.06, true, -1); operaGlasses(t.x + 0.25, t.z + 0.22, 2.2); book(9, t.x - 0.25, t.z + 0.22, 0.3, false, [0.25, 0.02, 0.05]); wineGlass(9, t.x + 0.27, t.z - 0.24, 0.4); }
  // R4: a silver cloche, waiting
  { const t = L(10); cloche(10, t.x - 0.2, t.z); cutlery(t.x - 0.2, t.z, 0, 0.15); wineGlass(10, t.x - 0.05, t.z + 0.2, 0.55); napkin(t.x + 0.22, Y, t.z + 0.1, 2.0); candle(10, t.x + 0.2, t.z - 0.2, 0.06, 10); }
  // R5: an armillary sphere and a star atlas
  { const t = L(11); armillary(11, t.x - 0.05, t.z + 0.02); book(11, t.x + 0.18, t.z - 0.12, -0.5, true, [0.03, 0.04, 0.12], 17); pen(t.x - 0.22, t.z - 0.2, 0.3); snifter(11, t.x - 0.25, t.z + 0.2); }

  for (const t of tables) O(t.idx, t.lamp[0], C.tabY + 0.04, t.lamp[2], 0.05);

  B.build(group);
  return { group, occ, candles, steams };
}

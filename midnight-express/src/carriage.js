// The dining carriage: shell, panelling, windows, ceiling, doors, gangway, seating, lamps, racks.
import * as THREE from 'three';
import { C, bayX, ceilY, rng, TAU } from './layout.js';
import { slab, lathe, roundProfile, sweep, rectPath, tube, cyl, sphere, torus, plane, extrude, xf, merge, param } from './geom.js';
import { M, mat } from './materials.js';
import { glassMat } from './glass.js';

const V3 = THREE.Vector3;

// Collects geometry per material and merges it into one mesh per material.
export class Builder {
  constructor() { this.map = new Map(); }
  add(g, m) { if (!g) return; if (!this.map.has(m)) this.map.set(m, []); this.map.get(m).push(g); }
  build(group, opts = {}) {
    for (const [m, list] of this.map) {
      const g = merge(list); if (!g) continue;
      const mesh = new THREE.Mesh(g, m); mesh.renderOrder = opts.renderOrder ?? 0;
      mesh.frustumCulled = opts.cull ?? true;
      group.add(mesh);
    }
    this.map.clear();
    return group;
  }
}

// --- profiles ------------------------------------------------------------------------------------
const OGEE = roundProfile([[-0.045, 0], [-0.045, 0.008], [-0.036, 0.014], [-0.026, 0.024], [-0.014, 0.026], [-0.006, 0.018], [0, 0.012], [0.002, 0]], 0.35, 3);
const SMALLMOULD = roundProfile([[-0.018, 0], [-0.018, 0.006], [-0.01, 0.012], [-0.003, 0.01], [0, 0.005], [0.001, 0]], 0.4, 3);
const BEAD = roundProfile([[-0.006, 0], [-0.006, 0.004], [-0.003, 0.0065], [0, 0.004], [0, 0]], 0.5, 3);
const CORNICE = roundProfile([[0, -0.16], [0.01, -0.16], [0.02, -0.14], [0.03, -0.12], [0.06, -0.09], [0.075, -0.07], [0.085, -0.05], [0.085, -0.03], [0.11, -0.02], [0.11, 0.0], [0.125, 0.01], [0.125, 0.03]], 0.3, 3);

function wallFrame(B, mOuter, mInner, c, U, V, N, w, h) {
  const path = rectPath(c, U, V, w, h);
  B.add(sweep(path, OGEE, N), mOuter);
  const path2 = rectPath(new V3().copy(c).addScaledVector(N, 0.001), U, V, w - 0.12, h - 0.12);
  B.add(sweep(path2, BEAD, N), mInner);
}

export function buildCarriage(opts = {}) {
  const group = new THREE.Group(); group.name = 'carriage';
  const B = new Builder();
  const R = rng(opts.seed || 7);
  const L = C.L, ZW = C.ZW;
  const mWallH = M.mahog([1, 0, 0]), mWallV = M.mahog([0, 1, 0]), mWallZ = M.mahog([0, 0, 1]);
  const mBurl = M.burl([0, 1, 0]);
  const mBrass = M.brass(), mGold = M.gold(), mGoldR = M.gold(0.15);
  const mDark = M.mahogMatte([1, 0, 0]);

  // ---------------- floor & carpet ----------------
  B.add(xf(slab(L + 0.2, 0.04, ZW * 2 + 0.1, 0.004, { res: 0.5 }), { p: [L / 2, -0.02, 0] }), M.mahogMatte([1, 0, 0]));
  B.add(xf(slab(L - 0.06, 0.012, C.aisle[1] - C.aisle[0] + 0.02, 0.005, { res: 0.25 }), { p: [L / 2, 0.006, C.doorZ] }), M.carpet());

  // ---------------- side walls ----------------
  for (const side of [-1, 1]) {
    const zIn = side * ZW, th = 0.04, zc = side * (ZW + th / 2);
    const N = new V3(0, 0, -side), U = new V3(side < 0 ? 1 : -1, 0, 0), Vv = new V3(0, 1, 0);
    // lower wainscot full length
    B.add(xf(slab(L, C.winB, th, 0.004, { res: 0.4 }), { p: [L / 2, C.winB / 2, zc] }), mWallH);
    // upper frieze
    B.add(xf(slab(L, C.HW - C.winT, th, 0.004, { res: 0.4 }), { p: [L / 2, (C.HW + C.winT) / 2, zc] }), mWallH);
    // pilasters and end-zone panels in the window band
    const xs = [0];
    for (let k = 0; k < C.nBays; k++) { const xc = bayX(k); xs.push(xc - C.winW / 2, xc + C.winW / 2); }
    xs.push(L);
    for (let i = 0; i < xs.length; i += 2) {
      const x0 = xs[i], x1 = xs[i + 1], w = x1 - x0;
      B.add(xf(slab(w, C.winT - C.winB, th, 0.004, { res: 0.4 }), { p: [(x0 + x1) / 2, (C.winB + C.winT) / 2, zc] }), mWallV);
      // inlaid burl panel on each pilaster
      const pw = Math.min(w - 0.16, 0.5);
      if (pw > 0.1) {
        const c = new V3((x0 + x1) / 2, (C.winB + C.winT) / 2, zIn - side * 0.002);
        B.add(xf(plane(pw, 0.72), { p: [c.x, c.y, c.z], r: [0, side < 0 ? 0 : Math.PI, 0] }), mBurl);
        wallFrame(B, M.mahog([0, 1, 0]), mGoldR, new V3(c.x, c.y, zIn), U, Vv, N, pw + 0.09, 0.81);
      }
    }
    // recessed panels in the wainscot under each window and in the end zones
    for (let k = 0; k < C.nBays; k++) wallFrame(B, mWallH, mGoldR, new V3(bayX(k), 0.47, zIn), U, Vv, N, 1.0, 0.56);
    for (const xc of [0.75, L - 0.75]) wallFrame(B, mWallH, mGoldR, new V3(xc, 0.47, zIn), U, Vv, N, 1.1, 0.56);
    // frieze panels with inlay
    for (let k = 0; k <= C.nBays; k++) {
      const xc = k === 0 ? 0.75 : (k === C.nBays + 0 ? L - 0.75 : C.bay0 + C.pitch * k - 0.0);
    }
    for (let k = 0; k < C.nBays; k++) {
      const c = new V3(bayX(k), (C.HW + C.winT) / 2 + 0.005, zIn);
      B.add(sweep(rectPath(c, U, Vv, 1.5, 0.17), SMALLMOULD, N), mGoldR);
    }
    // window sills
    for (let k = 0; k < C.nBays; k++) {
      B.add(xf(slab(C.winW + 0.16, 0.035, 0.1, 0.012, { res: 0.2 }), { p: [bayX(k), C.winB - 0.005, zIn - side * 0.04] }), mWallH);
      B.add(xf(tube([[bayX(k) - C.winW / 2 - 0.08, 0, 0], [bayX(k) + C.winW / 2 + 0.08, 0, 0]], 0.006, 4, 8), { p: [0, C.winB + 0.014, zIn - side * 0.088] }), mBrass);
    }
  }
  for (const side of [-1, 1]) {
    const pts = [];
    for (const [a, b] of CORNICE) pts.push([side * (ZW - a), C.HW + b + 0.02]);
    const g = param((u, v) => { const i = Math.min(pts.length - 1, Math.round(v * (pts.length - 1))); return [u * L, pts[i][1], pts[i][0]]; }, 1, pts.length - 1);
    B.add(g, mWallH);
    // gilt bead under the cornice lip
    B.add(xf(tube([[0, 0, 0], [L, 0, 0]], 0.006, 4, 8), { p: [0, C.HW - 0.14, side * (ZW - 0.012)] }), mGold);
  }

  // ---------------- window frames, glass, curtains ----------------
  const glass = glassMat({ frost: 1, refl: 0.6, rough: 0.02 });
  for (const side of [-1, 1]) {
    const zIn = side * ZW;
    const N = new V3(0, 0, -side), U = new V3(side < 0 ? 1 : -1, 0, 0), Vv = new V3(0, 1, 0);
    for (let k = 0; k < C.nBays; k++) {
      const xc = bayX(k), yc = (C.winB + C.winT) / 2;
      const c = new V3(xc, yc, zIn);
      // architrave around the opening (profile placed outside the opening)
      B.add(sweep(rectPath(c, U, Vv, C.winW, C.winT - C.winB), OGEE.map(([a, b]) => [a - 0.0, b]), N), mWallH);
      // jamb (reveal) into the wall thickness
      const jamb = [[0, 0], [0, -0.09]];
      B.add(sweep(rectPath(c, U, Vv, C.winW, C.winT - C.winB), jamb, N), mWallZ);
      // brass inner frame of the sash
      const cs = new V3(xc, yc, side * (ZW + 0.075));
      B.add(sweep(rectPath(cs, U, Vv, C.winW - 0.002, C.winT - C.winB - 0.002), [[0, 0], [0.02, 0], [0.024, 0.006], [0.024, 0.012], [0.03, 0.014]], N), mBrass);
      // horizontal transom bar
      B.add(xf(slab(C.winW, 0.03, 0.03, 0.008, { res: 0.3 }), { p: [xc, C.winT - 0.24, side * (ZW + 0.07)] }), mWallH);
      // glass pane
      const gp = plane(C.winW, C.winT - C.winB);
      B.add(xf(gp, { p: [xc, yc, side * (ZW + 0.08)], r: [0, side < 0 ? 0 : Math.PI, 0] }), glass);
      // curtains: two gathered velvet panels per window, tied back
      for (const lr of [-1, 1]) {
        const seed = R();
        const cm = M.velvetCurtain(Math.round(seed * 3));
        const xEdge = xc + lr * (C.winW / 2 + 0.06);
        const top = C.winT + 0.2, bottom = C.winB - 0.12, tie = 1.18;
        const width = 0.22 + seed * 0.04;
        const g = param((u, v) => {
          const y = top - v * (top - bottom);
          // gather: narrow at the tie-back, fuller above and below
          const tieF = Math.exp(-Math.pow((y - tie) / 0.1, 2));
          const spread = width * (1 - 0.62 * tieF) * (y > tie ? 1 : 0.9 + 0.25 * (tie - y));
          const x = xEdge - lr * (u * spread) + lr * 0.02;
          const folds = 6 + Math.floor(seed * 2);
          const fz = Math.sin(u * folds * TAU + seed * 6) * (0.018 + 0.012 * (1 - tieF)) * (0.6 + 0.4 * v) + Math.sin(u * 23 + v * 3) * 0.002;
          const belly = (y < tie ? 0.03 * Math.sin(Math.min(1, (tie - y) / (tie - bottom)) * Math.PI) : 0.01) * Math.sin(u * Math.PI);
          return [x, y, zIn - side * (0.05 + fz + belly + 0.02 * tieF)];
        }, 48, 60);
        group.add(new THREE.Mesh(g, cm));
        // gold fringe along the leading edge and hem
        const fr = param((u, v) => { const y = top - u * (top - bottom); const tieF = Math.exp(-Math.pow((y - tie) / 0.1, 2)); const spread = width * (1 - 0.62 * tieF) * (y > tie ? 1 : 0.9 + 0.25 * (tie - y));
          return [xEdge - lr * spread + lr * 0.02 - lr * v * 0.0, y - v * 0.0, zIn - side * (0.05 + 0.03 * tieF) + side * v * 0.0 - side * v * 0.012]; }, 60, 1);
        B.add(fr, M.fringe(2400));
        // tie-back cord and tassel
        const tz = zIn - side * 0.07;
        B.add(tube([[xEdge - lr * 0.02, tie, zIn - side * 0.02], [xEdge - lr * 0.07, tie - 0.01, tz - side * 0.01], [xEdge - lr * 0.12, tie, tz]], 0.007, 16, 6), mGold);
        const tas = lathe(roundProfile([[0.001, 0], [0.018, 0.005], [0.022, 0.04], [0.012, 0.075], [0.008, 0.085], [0.012, 0.095], [0.001, 0.1]], 0.3, 2), 16);
        B.add(xf(tas, { p: [xEdge - lr * 0.05, tie - 0.12, tz - side * 0.01] }), M.fringe(1200));
      }
      // valance: velvet swag with gold fringe and brass rod
      const vtop = C.winT + 0.24;
      const val = param((u, v) => { const x = xc + (u - 0.5) * (C.winW + 0.36); const sag = Math.sin(u * Math.PI * 3) * 0.0; const dropv = 0.13 + 0.035 * Math.pow(Math.sin(u * Math.PI * 3), 2);
        return [x, vtop - v * dropv, zIn - side * (0.075 + 0.025 * Math.sin(v * Math.PI) + 0.008 * Math.sin(u * 60))]; }, 72, 10);
      group.add(new THREE.Mesh(val, M.velvetCurtain(1)));
      const vf = param((u, v) => { const x = xc + (u - 0.5) * (C.winW + 0.36); const dropv = 0.13 + 0.035 * Math.pow(Math.sin(u * Math.PI * 3), 2); return [x, vtop - dropv - v * 0.035, zIn - side * 0.077]; }, 90, 1);
      B.add(vf, M.fringe(3000));
      B.add(xf(tube([[xc - C.winW / 2 - 0.22, 0, 0], [xc + C.winW / 2 + 0.22, 0, 0]], 0.009, 4, 10), { p: [0, vtop + 0.01, zIn - side * 0.06] }), mBrass);
      for (const e of [-1, 1]) B.add(xf(sphere(0.018, 12, 8), { p: [xc + e * (C.winW / 2 + 0.24), vtop + 0.01, zIn - side * 0.06] }), mBrass);
    }
  }

  // ---------------- ceiling ----------------
  const ceil = param((u, v) => { const z = (v - 0.5) * 2 * (ZW + 0.0); return [u * L, ceilY(z), z]; }, 30, 48);
  B.add(ceil, M.ceiling());
  // gilt ribs
  for (let k = 0; k <= C.nBays; k++) {
    const x = C.bay0 + k * C.pitch;
    const pts = []; for (let i = 0; i <= 40; i++) { const z = (i / 40 - 0.5) * 2 * (ZW - 0.01); pts.push(new V3(x, ceilY(z) - 0.005, z)); }
    B.add(tube(pts, 0.016, 60, 10), mGold);
    for (const dx of [-0.045, 0.045]) { const p2 = pts.map(p => new V3(p.x + dx, p.y + 0.003, p.z)); B.add(tube(p2, 0.005, 60, 6), mGold); }
  }
  // ceiling lights: opal glass domes in brass rings at bay centres
  for (let k = 0; k < C.nBays; k++) {
    const x = bayX(k), y = C.HC;
    B.add(xf(lathe(roundProfile([[0.001, -0.055], [0.06, -0.045], [0.1, -0.02], [0.115, 0]], 0.4, 3), 32), { p: [x, y - 0.002, 0] }), M.frost([1, 0.82, 0.6], 0.012));
    B.add(xf(torus(0.118, 0.009, 8, 40), { p: [x, y - 0.006, 0], r: [Math.PI / 2, 0, 0] }), mBrass);
    // filigree star rosette
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; B.add(xf(tube([[0.12 * Math.cos(a), 0, 0.12 * Math.sin(a)], [0.19 * Math.cos(a + 0.12), 0.004, 0.19 * Math.sin(a + 0.12)], [0.23 * Math.cos(a), 0.008, 0.23 * Math.sin(a)]], 0.003, 8, 5), { p: [x, y - 0.012, 0] }), mGold); }
  }

  // ---------------- end walls with door openings ----------------
  for (const [xw, dir] of [[0, 1], [L, -1]]) {
    const sh = new THREE.Shape();
    sh.moveTo(-ZW, 0); sh.lineTo(ZW, 0); sh.lineTo(ZW, C.HW);
    for (let i = 0; i <= 24; i++) { const z = ZW - i / 24 * 2 * ZW; sh.lineTo(z, ceilY(z)); }
    sh.lineTo(-ZW, 0);
    const hole = new THREE.Path(); const dz0 = C.doorZ - C.doorW / 2 - 0.0, dz1 = C.doorZ + C.doorW / 2;
    hole.moveTo(dz0, 0.0); hole.lineTo(dz0, C.doorH); hole.lineTo(dz1, C.doorH); hole.lineTo(dz1, 0.0); hole.lineTo(dz0, 0.0);
    sh.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(sh, { depth: C.END, bevelEnabled: false, curveSegments: 4 });
    g.rotateY(Math.PI / 2);   // shape x -> -z? rotateY(90deg): (x,y,z)->(z,y,-x)
    // after rotation shape-x maps to -z; mirror to keep z consistent
    g.scale(1, 1, -1);
    g.translate(xw + (dir > 0 ? -C.END : 0), 0, 0);
    g.computeVertexNormals();
    B.add(g, mWallZ);
    // architrave around the door, on the carriage side and gangway side
    for (const face of [0, 1]) {
      const fx = face === 0 ? xw : xw - dir * C.END;
      const N = new V3(face === 0 ? dir : -dir, 0, 0);
      const U = new V3(0, 0, N.x > 0 ? -1 : 1);
      const c = new V3(fx, C.doorH / 2, C.doorZ);
      const path = rectPath(c, U, new V3(0, 1, 0), C.doorW, C.doorH);
      B.add(sweep(path, OGEE.map(([a, b]) => [a * 1.6, b * 1.3]), N), face === 0 ? mWallV : M.paint([0.02, 0.035, 0.028]));
    }
    // panels on the carriage side of the end wall
    const N = new V3(dir, 0, 0), U = new V3(0, 0, dir > 0 ? -1 : 1), Vv = new V3(0, 1, 0);
    for (const zc of [-0.82, 1.08]) {
      const w = zc < 0 ? 0.95 : 0.6;
      wallFrame(B, mWallV, mGoldR, new V3(xw, 0.5, zc), U, Vv, N, w, 0.62);
      wallFrame(B, mWallV, mGoldR, new V3(xw, 1.45, zc), U, Vv, N, w, 0.95);
    }
    // lunette above the door: gilt sunburst
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (i / 12);
      B.add(tube([[xw + dir * 0.004, C.doorH + 0.08, C.doorZ], [xw + dir * 0.004, C.doorH + 0.08 + 0.28 * Math.sin(a), C.doorZ + 0.28 * Math.cos(a)]], 0.004, 4, 5), mGold);
    }
    B.add(xf(sphere(0.035, 16, 12), { p: [xw + dir * 0.01, C.doorH + 0.08, C.doorZ], s: [0.4, 1, 1] }), mGold);
  }

  // ---------------- seating ----------------
  const velvetMats = [M.velvet(0), M.velvet(1.7), M.velvet(3.3)];
  const seatCache = new Map();
  function seatCushion(wz, seed) {
    const key = `s${wz.toFixed(3)}_${seed}`; if (seatCache.has(key)) return seatCache.get(key);
    const r = rng(seed * 101 + 3);
    const cx = (r() - 0.5) * 0.3, cz = (r() - 0.5) * 0.3, dep = 0.006 + r() * 0.008;
    const g = slab(0.47, 0.12, wz, 0.045, { res: 0.03, displace: (q, n) => {
      if (n[1] > 0.3) {
        const crown = 0.012 * Math.cos(q[0] / 0.47 * Math.PI) * Math.cos(q[2] / wz * Math.PI);
        let dip = 0; // compressed where people have sat
        for (const zz of wz > 0.9 ? [-0.27, 0.27] : [0]) dip += Math.exp(-((q[0] - cx * 0.2) ** 2 + (q[2] - zz - cz * 0.2) ** 2) / 0.02);
        return crown - dep * dip + 0.0015 * Math.sin(q[2] * 90 + seed);
      }
      return 0; } });
    seatCache.set(key, g); return g;
  }
  function backCushion(wz, seed) {
    const key = `b${wz.toFixed(3)}_${seed}`; if (seatCache.has(key)) return seatCache.get(key);
    const sp = 0.16, h = 0.6;
    const g = slab(0.11, h, wz, 0.04, { res: 0.018, displace: (q, n) => {
      if (n[0] > 0.3) {
        // deep diamond buttoning
        let d = 0.012;
        const nzt = Math.round(wz / sp);
        for (let iy = 0; iy < 4; iy++) for (let iz = -nzt; iz <= nzt; iz++) {
          const ty = -h / 2 + 0.09 + iy * 0.14, tz = iz * sp / 2 + ((iy % 2) ? sp / 4 : -sp / 4) * 0 + (iy % 2 ? sp / 2 : 0) - (iz % 2 ? 0 : 0);
          if ((iz + iy) % 2) continue;
          if (Math.abs(tz) > wz / 2 - 0.06) continue;
          const dd = (q[1] - ty) ** 2 + (q[2] - tz) ** 2;
          d -= 0.026 * Math.exp(-dd / 0.0012);
        }
        return d * Math.min(1, (wz / 2 - Math.abs(q[2])) / 0.05) * Math.min(1, (h / 2 - Math.abs(q[1])) / 0.04) + 0.001 * Math.sin(seed * 9 + q[1] * 60);
      }
      return 0; } });
    seatCache.set(key, g); return g;
  }
  for (let k = 0; k < C.nBays; k++) {
    const bx = bayX(k);
    for (const side of [-1, 1]) {
      const z0 = side < 0 ? -ZW + 0.01 : C.aisle[1] + 0.045, z1 = side < 0 ? C.aisle[0] - 0.045 : ZW - 0.01;
      const wz = z1 - z0, zc = (z0 + z1) / 2;
      for (const f of [-1, 1]) {
        const seed = (k * 4 + (side + 1) + (f + 1) / 2) % 5;
        const vm = velvetMats[(k + side + f + 3) % 3];
        const sx = bx + f * 0.685;
        B.add(xf(seatCushion(wz, seed), { p: [sx, 0.40, zc] }), vm);
        // seat base
        B.add(xf(slab(0.47, 0.34, wz, 0.012, { res: 0.4 }), { p: [sx, 0.17, zc] }), M.mahog([0, 0, 1]));
        // back cushion, slightly reclined, facing the table
        const bc = backCushion(wz, seed);
        const tilt = -f * 0.13;
        B.add(xf(f > 0 ? bc : xf(bc, { r: [0, Math.PI, 0] }), { p: [bx + f * 0.865, 0.83, zc], r: [0, 0, tilt] }), vm);
        // buttons
        const sp = 0.16, h = 0.6, nzt = Math.round(wz / sp);
        for (let iy = 0; iy < 4; iy++) for (let iz = -nzt; iz <= nzt; iz++) {
          if ((iz + iy) % 2) continue;
          const ty = -h / 2 + 0.09 + iy * 0.14, tz = iz * sp / 2 + (iy % 2 ? sp / 2 : 0);
          if (Math.abs(tz) > wz / 2 - 0.06) continue;
          const lx = -0.055 + 0.03 + 0.0, px = bx + f * 0.865 - f * (0.055 - 0.028) - f * 0.0;
          const yy = 0.83 + ty, xx = px + Math.sin(tilt) * ty * -1;
          B.add(xf(sphere(0.008, 8, 6), { p: [bx + f * (0.865 - 0.032) + (-f) * Math.sin(-tilt) * ty * 0 - Math.sin(tilt) * ty, yy, zc + tz], s: [0.6, 1, 1] }), vm);
        }
        // aisle end panel with brass cap
        const ez = side < 0 ? C.aisle[0] - 0.022 : C.aisle[1] + 0.022;
        B.add(xf(slab(0.5, 0.62, 0.044, 0.014, { res: 0.15 }), { p: [bx + f * 0.68, 0.31, ez] }), M.mahog([1, 0, 0]));
        B.add(xf(tube([[bx + f * 0.43, 0, 0], [bx + f * 0.93, 0, 0]], 0.012, 4, 10), { p: [0, 0.625, ez] }), mBrass);
        // carved roundel on the end panel
        B.add(xf(torus(0.07, 0.008, 8, 32), { p: [bx + f * 0.68, 0.33, ez + side * -0.024] }), mGoldR);
      }
    }
    // the double seat backs at bay boundaries
  }
  for (let k = 0; k <= C.nBays; k++) {
    const x = C.bay0 + k * C.pitch;
    for (const side of [-1, 1]) {
      const z0 = side < 0 ? -ZW + 0.005 : C.aisle[1] + 0.0, z1 = side < 0 ? C.aisle[0] : ZW - 0.005;
      const wz = z1 - z0, zc = (z0 + z1) / 2;
      B.add(xf(slab(0.16, C.backTop, wz, 0.02, { res: 0.4 }), { p: [x, C.backTop / 2, zc] }), M.mahog([0, 1, 0]));
      // top rail and brass rail
      B.add(xf(slab(0.2, 0.05, wz + 0.02, 0.02, { res: 0.3 }), { p: [x, C.backTop + 0.02, zc] }), mWallZ);
      B.add(xf(tube([[0, 0, z0 + 0.02], [0, 0, z1 - 0.02]], 0.011, 4, 10), { p: [x, C.backTop + 0.058, 0] }), mBrass);
      for (const zz of [z0 + 0.02, z1 - 0.02]) B.add(xf(sphere(0.02, 12, 8), { p: [x, C.backTop + 0.058, zz] }), mBrass);
      // aisle-side face: carved panel frame
      const ez = side < 0 ? z1 : z0;
      const N = new V3(0, 0, side < 0 ? 1 : -1), U = new V3(side < 0 ? 1 : -1, 0, 0);
      wallFrame(B, mWallV, mGoldR, new V3(x, 0.66, ez), U, new V3(0, 1, 0), N, 0.12, 0.9);
    }
  }

  // ---------------- tables & tablecloths ----------------
  const tables = [];
  for (let k = 0; k < C.nBays; k++) for (const side of [-1, 1]) {
    const bx = bayX(k);
    const zr = side < 0 ? C.lZ : C.rZ; const zc = (zr[0] + zr[1]) / 2, wz = zr[1] - zr[0];
    const idx = k + (side > 0 ? 6 : 0);
    tables.push({ idx, x: bx, z: zc, wz, side, zr });
    B.add(xf(slab(0.74, 0.03, wz, 0.01, { res: 0.3 }), { p: [bx, C.tabY - 0.022, zc] }), M.mahog([1, 0, 0]));
    // pedestal
    B.add(xf(lathe(roundProfile([[0.001, 0], [0.16, 0], [0.16, 0.015], [0.05, 0.05], [0.03, 0.12], [0.028, 0.6], [0.05, 0.68], [0.06, 0.7], [0.001, 0.71]], 0.3, 2), 24), { p: [bx, 0, zc] }), M.brass(0.15));
    // tablecloth: top + draped skirt on the three free sides
    const r = rng(idx * 17 + 5);
    const cloth = M.linen([1, 0, 0]);
    const top = C.tabY - 0.004;
    const hx = 0.37 + 0.012, z0 = side < 0 ? zr[0] : zr[0] - 0.012, z1 = side < 0 ? zr[1] + 0.012 : zr[1];
    B.add(xf(plane(hx * 2, z1 - z0, 8, 8), { p: [bx, top + 0.0045, (z0 + z1) / 2], r: [-Math.PI / 2, 0, 0] }), cloth);
    // perimeter path (wall-end -> around -> wall-end)
    const pts = [];
    const rc = 0.025;
    const wallZ = side < 0 ? z0 : z1, freeZ = side < 0 ? z1 : z0, sgn = side < 0 ? 1 : -1;
    const push = (x, z, nx, nz) => pts.push({ x, z, nx, nz });
    const N1 = 30, N2 = 30;
    for (let i = 0; i <= N1; i++) { const t = i / N1; push(bx - hx, wallZ + (freeZ - wallZ) * t * 0.999, -1, 0); }
    for (let i = 1; i < 8; i++) { const a = Math.PI / 2 * i / 8; push(bx - hx + rc - rc * Math.cos(a), freeZ - sgn * rc + sgn * rc * Math.sin(a), -Math.cos(a), sgn * Math.sin(a)); }
    for (let i = 0; i <= N2; i++) { const t = i / N2; push(bx - hx + (2 * hx) * t, freeZ, 0, sgn); }
    for (let i = 1; i < 8; i++) { const a = Math.PI / 2 * i / 8; push(bx + hx - rc + rc * Math.sin(a), freeZ - sgn * rc + sgn * rc * Math.cos(a), Math.sin(a), sgn * Math.cos(a)); }
    for (let i = 0; i <= N1; i++) { const t = i / N1; push(bx + hx, freeZ + (wallZ - freeZ) * t, 1, 0); }
    const drop = 0.2 + r() * 0.03, ph = r() * 10, nfold = 2.2 + r();
    const skirt = param((u, v) => {
      const fi = u * (pts.length - 1), i0 = Math.floor(fi), i1 = Math.min(pts.length - 1, i0 + 1), f = fi - i0;
      const a = pts[i0], b = pts[i1];
      const x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f, nx = a.nx + (b.nx - a.nx) * f, nz = a.nz + (b.nz - a.nz) * f;
      const s = u * 3.0;
      const fold = Math.sin(s * nfold * TAU + ph) * 0.6 + Math.sin(s * nfold * 2.3 * TAU + ph * 2) * 0.4;
      const cornerFlare = Math.exp(-Math.pow((u - 0.333) / 0.03, 2)) + Math.exp(-Math.pow((u - 0.667) / 0.03, 2));
      const vv = Math.pow(v, 1.3);
      const out = 0.004 + 0.006 * Math.sin(Math.min(v * 4, 1) * Math.PI / 2) + vv * (0.008 + 0.01 * fold + 0.03 * cornerFlare);
      const y = top - v * (drop + 0.025 * cornerFlare) + 0.003 * Math.sin(Math.min(v * 3, 1) * Math.PI) * 0;
      // round over the table edge
      const edge = Math.min(1, v * 6);
      const yy = v < 1 / 6 ? top + 0.0045 * Math.cos(edge * Math.PI / 2) - 0.012 * (1 - Math.cos(edge * Math.PI / 2)) : y;
      return [x + nx * out, yy, z + nz * out];
    }, pts.length * 2, 24);
    B.add(skirt, cloth);
  }

  // ---------------- table lamps ----------------
  const lampCols = [[0.95, 0.6, 0.3], [0.98, 0.7, 0.42], [0.92, 0.52, 0.3], [0.96, 0.66, 0.36]];
  for (const t of tables) {
    const lz = t.side < 0 ? -1.22 : 1.24;
    const r = rng(t.idx * 31 + 1);
    const base = lathe(roundProfile([[0.001, 0], [0.065, 0], [0.068, 0.008], [0.05, 0.02], [0.03, 0.035], [0.012, 0.05], [0.01, 0.28], [0.016, 0.29], [0.014, 0.3], [0.006, 0.31], [0.001, 0.34]], 0.35, 3), 32);
    B.add(xf(base, { p: [t.x, C.tabY, lz] }), mBrass);
    // shade: pleated silk frustum with a scalloped hem
    const sc = lampCols[t.idx % 4];
    const shadeG = param((u, v) => {
      const a = u * TAU; const y = 0.245 + v * 0.17; const rr = 0.115 - v * 0.055;
      const sc2 = v < 0.03 ? 0.006 * Math.abs(Math.sin(a * 6)) : 0;
      return [t.x + Math.cos(a) * rr, C.tabY + y - sc2, lz + Math.sin(a) * rr];
    }, 96, 12);
    B.add(shadeG, M.shade(sc, 0.016 + r() * 0.006, 42));
    // little glass bead fringe ring and finial
    B.add(xf(torus(0.115, 0.004, 6, 48), { p: [t.x, C.tabY + 0.245, lz], r: [Math.PI / 2, 0, 0] }), mGold);
    B.add(xf(torus(0.06, 0.003, 6, 40), { p: [t.x, C.tabY + 0.415, lz], r: [Math.PI / 2, 0, 0] }), mGold);
    B.add(xf(sphere(0.012, 12, 8), { p: [t.x, C.tabY + 0.44, lz] }), mBrass);
    t.lamp = [t.x, C.tabY + 0.335, lz];
  }

  // ---------------- wall sconces ----------------
  const sconces = [];
  for (let k = 0; k <= C.nBays; k++) for (const side of [-1, 1]) {
    const x = C.bay0 + k * C.pitch, zw = side * ZW;
    const y = 1.66;
    // backplate
    B.add(xf(lathe(roundProfile([[0.001, 0], [0.05, 0], [0.055, 0.008], [0.04, 0.016], [0.001, 0.02]], 0.4, 2), 24), { p: [x, y - 0.06, zw], r: [side * Math.PI / 2, 0, 0], s: [0.7, 1, 1.3] }), mBrass);
    // whiplash arm
    const arm = [[x, y - 0.06, zw - side * 0.015], [x, y - 0.1, zw - side * 0.07], [x, y - 0.06, zw - side * 0.13], [x, y + 0.0, zw - side * 0.15]];
    B.add(tube(arm, 0.007, 24, 8), mBrass);
    // tulip shade, opening upward
    const tulip = lathe(roundProfile([[0.012, 0], [0.03, 0.01], [0.05, 0.04], [0.058, 0.08], [0.052, 0.11], [0.05, 0.112]], 0.35, 3), 32);
    B.add(xf(tulip, { p: [x, y, zw - side * 0.15] }), M.frost([1, 0.78, 0.5], 0.02));
    B.add(xf(lathe([[0.001, -0.01], [0.016, -0.008], [0.018, 0.004], [0.012, 0.01]], 16), { p: [x, y, zw - side * 0.15] }), mBrass);
    sconces.push([x, y + 0.05, zw - side * 0.15]);
  }

  // ---------------- luggage racks ----------------
  for (let k = 0; k < C.nBays; k++) for (const side of [-1, 1]) {
    const bx = bayX(k), zw = side * ZW, y = 2.0;
    for (const e of [-1, 1]) {
      const x = bx + e * 0.78;
      const br = [[x, y - 0.2, zw], [x, y - 0.12, zw - side * 0.08], [x, y - 0.02, zw - side * 0.2], [x, y, zw - side * 0.33]];
      B.add(tube(br, 0.008, 24, 8), mBrass);
      B.add(tube([[x, y - 0.11, zw - side * 0.02], [x, y - 0.03, zw - side * 0.06], [x, y - 0.0, zw - side * 0.12]], 0.005, 12, 6), mBrass);
      B.add(xf(lathe([[0.001, 0], [0.025, 0], [0.027, 0.006], [0.015, 0.012], [0.001, 0.014]], 16), { p: [x, y - 0.2, zw], r: [side * Math.PI / 2, 0, 0] }), mBrass);
    }
    for (const dz of [0.05, 0.13, 0.21, 0.29, 0.33]) B.add(xf(tube([[bx - 0.8, 0, 0], [bx + 0.8, 0, 0]], dz > 0.32 ? 0.009 : 0.005, 4, 8), { p: [0, y + (dz > 0.32 ? 0.0 : -0.01), zw - side * dz] }), mBrass);
  }

  // ---------------- gangway (local x in [-1.1, -0.1]) ----------------
  {
    const x0 = -1.1, x1 = -0.1, gw = 0.55;
    B.add(xf(slab(1.02, 0.03, 1.1, 0.004, { res: 0.3 }), { p: [(x0 + x1) / 2, -0.015, 0.2] }), M.plate());
    for (const side of [-1, 1]) {
      const g = param((u, v) => { const x = x0 + u * (x1 - x0); const y = v * 2.12; const fold = Math.abs(Math.sin(u * Math.PI * 9)) * 0.035; return [x, y, 0.2 + side * (gw + fold)]; }, 140, 6);
      B.add(g, M.bellows());
    }
    const cg = param((u, v) => { const x = x0 + u * (x1 - x0); const z = 0.2 + (v - 0.5) * 2 * (gw + 0.04); const fold = Math.abs(Math.sin(u * Math.PI * 9)) * 0.03; return [x, 2.12 + fold + 0.05 * (1 - Math.pow(2 * v - 1, 2)), z]; }, 140, 8);
    B.add(cg, M.bellows());
    // steel frames at each end of the bellows
    for (const x of [x0 + 0.02, x1 - 0.02]) {
      B.add(xf(slab(0.04, 2.2, 0.06, 0.01, { res: 0.3 }), { p: [x, 1.1, 0.2 - gw - 0.02] }), M.paint());
      B.add(xf(slab(0.04, 2.2, 0.06, 0.01, { res: 0.3 }), { p: [x, 1.1, 0.2 + gw + 0.02] }), M.paint());
      B.add(xf(slab(0.04, 0.06, 1.2, 0.01, { res: 0.3 }), { p: [x, 2.17, 0.2] }), M.paint());
    }
    // caged bulb
    B.add(xf(sphere(0.03, 16, 12), { p: [-0.6, 2.05, 0.2] }), M.frost([1, 0.8, 0.55], 0.012));
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6; B.add(tube([[-0.6 + 0.04 * Math.cos(a), 2.1, 0.2 + 0.04 * Math.sin(a)], [-0.6 + 0.045 * Math.cos(a), 2.04, 0.2 + 0.045 * Math.sin(a)], [-0.6, 1.995, 0.2]], 0.0025, 10, 4), mBrass); }
    B.add(xf(cyl(0.05, 0.05, 0.02, 20), { p: [-0.6, 2.11, 0.2] }), mBrass);
    // handrails
    for (const side of [-1, 1]) B.add(tube([[x0 + 0.1, 1.0, 0.2 + side * (gw - 0.03)], [x1 - 0.1, 1.0, 0.2 + side * (gw - 0.03)]], 0.012, 4, 8), mBrass);
  }

  B.build(group);

  // ---------------- doors (animated) ----------------
  const doors = [];
  for (const [xw, dir] of [[0, 1], [L, -1]]) {
    const pivot = new THREE.Group(); pivot.name = dir > 0 ? 'doorRear' : 'doorFront';
    const hz = C.doorZ - C.doorW / 2 + 0.01;
    pivot.position.set(dir > 0 ? xw - C.END / 2 : xw + C.END / 2, 0, hz);
    const DB = new Builder();
    const dw = C.doorW - 0.02, dh = C.doorH - 0.01, t = 0.045;
    const cz = dw / 2;
    // frame of the leaf: stiles and rails around a glass panel and a lower raised panel
    DB.add(xf(slab(t, dh, 0.09, 0.01, { res: 0.3 }), { p: [0, dh / 2, 0.045] }), mWallV);
    DB.add(xf(slab(t, dh, 0.09, 0.01, { res: 0.3 }), { p: [0, dh / 2, dw - 0.045] }), mWallV);
    DB.add(xf(slab(t, 0.12, dw - 0.18, 0.01, { res: 0.3 }), { p: [0, dh - 0.06, cz] }), mWallZ);
    DB.add(xf(slab(t, 0.1, dw - 0.18, 0.01, { res: 0.3 }), { p: [0, 0.95, cz] }), mWallZ);
    DB.add(xf(slab(t, 0.18, dw - 0.18, 0.01, { res: 0.3 }), { p: [0, 0.09, cz] }), mWallZ);
    DB.add(xf(slab(t * 0.6, 0.72, dw - 0.18, 0.03, { res: 0.05 }), { p: [0, 0.54, cz] }), mBurl);
    // stained glass panel
    const sg = plane(dw - 0.18, dh - 0.12 - 1.0);
    for (const s of [1, -1]) DB.add(xf(sg, { p: [s * 0.004, 1.0 + (dh - 0.12 - 1.0) / 2, cz], r: [0, s * Math.PI / 2, 0] }), M.stained());
    // mouldings around panels (both faces)
    for (const s of [-1, 1]) {
      const N = new V3(s, 0, 0), U = new V3(0, 0, -s);
      DB.add(sweep(rectPath(new V3(s * t / 2, 1.0 + (dh - 0.12 - 1.0) / 2, cz), U, new V3(0, 1, 0), dw - 0.18, dh - 1.12), SMALLMOULD, N), mGoldR);
      DB.add(sweep(rectPath(new V3(s * t * 0.3, 0.54, cz), U, new V3(0, 1, 0), dw - 0.18, 0.72), SMALLMOULD, N), mWallV);
      // handle and kick plate
      DB.add(xf(tube([[0, 0, 0], [s * 0.04, 0.02, 0], [s * 0.04, 0.2, 0], [0, 0.22, 0]], 0.009, 20, 8), { p: [s * t / 2, 0.92, dw - 0.07] }), mBrass);
      DB.add(xf(slab(0.003, 0.16, dw - 0.06, 0.002, { res: 0.2 }), { p: [s * (t / 2 + 0.001), 0.1, cz] }), M.brass(0.1));
    }
    DB.build(pivot);
    group.add(pivot);
    doors.push({ pivot, xw, dir });
  }

  return { group, tables, sconces, doors };
}

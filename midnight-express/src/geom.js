// Procedural geometry helpers: bevelled slabs, lathes, swept mouldings, merging.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from '../vendor/BufferGeometryUtils.js';

const V3 = THREE.Vector3;

function finish(g) {
  // keep only position/normal/uv so that every geometry can be merged
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.uv) {
    const n = g.attributes.position.count; g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
  }
  return g.index ? g.toNonIndexed() : g;
}

// Rounded box with bevelled edges. Optional displace(p, n) -> offset along normal (applied before rounding).
// Coordinates centred at origin. w along x, h along y, d along z.
export function slab(w, h, d, r = 0.01, opt = {}) {
  const seg = opt.seg || [Math.max(2, Math.ceil(w / (opt.res || 0.08))), Math.max(2, Math.ceil(h / (opt.res || 0.08))), Math.max(2, Math.ceil(d / (opt.res || 0.08)))];
  const g = new THREE.BoxGeometry(w, h, d, seg[0], seg[1], seg[2]);
  const pos = g.attributes.position, hw = [w / 2, h / 2, d / 2];
  r = Math.min(r, hw[0] * 0.99, hw[1] * 0.99, hw[2] * 0.99);
  const k = opt.edgePow || 1.7;
  const p = new V3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    const a = [p.x, p.y, p.z];
    // concentrate vertices near the edges so the bevel is resolved
    for (let j = 0; j < 3; j++) { const t = Math.min(1, Math.abs(a[j]) / hw[j]); a[j] = Math.sign(a[j]) * hw[j] * (1 - Math.pow(1 - t, k)); }
    const inner = a.map((v, j) => Math.max(-(hw[j] - r), Math.min(hw[j] - r, v)));
    let dx = a[0] - inner[0], dy = a[1] - inner[1], dz = a[2] - inner[2];
    const l = Math.hypot(dx, dy, dz) || 1;
    let q = [inner[0] + dx / l * r, inner[1] + dy / l * r, inner[2] + dz / l * r];
    if (opt.displace) {
      const n = [dx / l, dy / l, dz / l];
      const o = opt.displace(q, n);
      q = [q[0] + n[0] * o, q[1] + n[1] * o, q[2] + n[2] * o];
    }
    pos.setXYZ(i, q[0], q[1], q[2]);
  }
  g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-5);
  m.computeVertexNormals();
  return finish(m);
}

// Lathe from [r, y] profile; smooth normals.
export function lathe(pts, seg = 48, phi0 = 0, phiLen = Math.PI * 2) {
  const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(p[0], 0.0001), p[1])), seg, phi0, phiLen);
  return finish(g);
}

// Smooth a profile polyline: rounds corners with quadratic arcs of radius rr (fraction of segment).
export function roundProfile(pts, rr = 0.25, steps = 4) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1], b = pts[i], c = pts[i + 1];
    const p0 = [b[0] + (a[0] - b[0]) * rr, b[1] + (a[1] - b[1]) * rr];
    const p2 = [b[0] + (c[0] - b[0]) * rr, b[1] + (c[1] - b[1]) * rr];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps, u = 1 - t;
      out.push([u * u * p0[0] + 2 * u * t * b[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * b[1] + t * t * p2[1]]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// Sweep a 2D profile [a, b] along a polyline path lying in a plane with normal N.
// a = offset sideways (towards the left of the path direction, i.e. cross(N, T)), b = offset along N.
// Mitred joins. closed = path loops.
export function sweep(path, profile, N, closed = true) {
  const n = path.length, m = profile.length;
  const sides = [];
  for (let i = 0; i < n; i++) {
    const prev = path[(i - 1 + n) % n], cur = path[i], next = path[(i + 1) % n];
    let t0 = new V3().subVectors(cur, prev).normalize(), t1 = new V3().subVectors(next, cur).normalize();
    if (!closed && i === 0) t0 = t1.clone();
    if (!closed && i === n - 1) t1 = t0.clone();
    const s0 = new V3().crossVectors(N, t0).normalize(), s1 = new V3().crossVectors(N, t1).normalize();
    const s = new V3().addVectors(s0, s1).normalize();
    const sc = 1 / Math.max(0.2, s.dot(s0));
    sides.push(s.multiplyScalar(sc));
  }
  const ringCount = closed ? n + 1 : n;
  const posArr = [], uvArr = [];
  let len = 0; const lens = [0];
  for (let i = 1; i < ringCount; i++) { len += path[i % n].distanceTo(path[i - 1]); lens.push(len); }
  for (let i = 0; i < ringCount; i++) {
    const c = path[i % n], s = sides[i % n];
    for (let j = 0; j < m; j++) {
      const [a, b] = profile[j];
      posArr.push(c.x + s.x * a + N.x * b, c.y + s.y * a + N.y * b, c.z + s.z * a + N.z * b);
      uvArr.push(lens[i], j / (m - 1));
    }
  }
  const idx = [];
  for (let i = 0; i < ringCount - 1; i++) for (let j = 0; j < m - 1; j++) {
    const a = i * m + j, b = (i + 1) * m + j, c = (i + 1) * m + j + 1, d = i * m + j + 1;
    idx.push(a, b, d, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
  g.setIndex(idx);
  // split normals at sharp mitred corners: compute per ring segment by duplicating (toNonIndexed) after smoothing within segments
  g.computeVertexNormals();
  return finish(g);
}

// Rectangle path (counter-clockwise when seen from +N) centred at c in plane spanned by U (width) and V (height)
export function rectPath(c, U, V, w, h) {
  const hw = w / 2, hh = h / 2;
  return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([a, b]) => new V3().copy(c).addScaledVector(U, a).addScaledVector(V, b));
}

export function tube(points, radius, seg = 64, radial = 12, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => p.isVector3 ? p : new V3(...p)), closed, 'centripetal');
  return finish(new THREE.TubeGeometry(curve, seg, radius, radial, closed));
}

export function cyl(rt, rb, h, seg = 32, open = false) { return finish(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open)); }
export function sphere(r, ws = 24, hs = 16) { return finish(new THREE.SphereGeometry(r, ws, hs)); }
export function torus(R, r, rs = 12, ts = 48, arc = Math.PI * 2) { return finish(new THREE.TorusGeometry(R, r, rs, ts, arc)); }
export function plane(w, h, sw = 1, sh = 1) { return finish(new THREE.PlaneGeometry(w, h, sw, sh)); }
export function extrude(shape, depth, bevel = 0.003, curveSegments = 24) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments });
  g.translate(0, 0, -depth / 2);
  g.computeVertexNormals();
  return finish(g);
}

export function xf(g, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] } = {}) {
  const m = new THREE.Matrix4().compose(new V3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new V3(...s));
  const c = g.clone(); c.applyMatrix4(m); return c;
}

export function merge(list) {
  const gs = list.filter(Boolean).map(finish);
  if (!gs.length) return null;
  return mergeGeometries(gs, false);
}

// Parametric surface helper: fn(u, v) -> [x,y,z]; nu x nv grid; smooth normals.
export function param(fn, nu, nv) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = fn(i / nu, j / nv); pos.push(p[0], p[1], p[2]); uv.push(i / nu, j / nv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, d = a + nu + 1;
    idx.push(a, b, d, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return finish(g);
}

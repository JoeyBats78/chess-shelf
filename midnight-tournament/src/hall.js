// The architecture of the hall.
import * as THREE from 'three';
import { Builder, box, lathe, tube, torus, sweep, grid, plane, ball, M, V, rng, lerp, smooth, noise2, geo, clamp } from './util.js';
import { HALL, WIN, BAYS, MEZZ, STAIR, STAGE, FIRE, SCONCES, CHANDELIERS, MEZZ_LAMPS, vaultY, HERO } from './layout.js';

const PI = Math.PI, R = rng(2024);
const shapeGeo = (sh, seg = 24) => { const g = new THREE.ShapeGeometry(sh, seg); g.attributes.normal; if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); return g; };
// moulded panel in the XY plane facing +z, origin bottom-left
export function panel(b, x, y, w, h, o = {}) {
  const f = o.frame ?? .09, c = [V(x + f, y + f, 0), V(x + f, y + h - f, 0), V(x + w - f, y + h - f, 0), V(x + w - f, y + f, 0)], k = o.wood || 'mahog', t = () => .82 + R() * .36;
  for (const [X, Y, W, H] of [[x, y, w, f], [x, y + h - f, w, f], [x, y + f, f, h - 2 * f], [x + w - f, y + f, f, h - 2 * f]]) b.add(k, box(W, H, .03, .004), M(X + W / 2, Y + H / 2, .005), t());
  b.add(k, plane(w - 2 * f, h - 2 * f, w - 2 * f, h - 2 * f), M(x + w / 2, y + h / 2, -.012), .8);
  b.add(k, sweep([[0, .02, 1], [-.008, .026], [-.016, .018, 1], [-.022, .016], [-.034, -.004], [-.042, -.006, 1], [-.046, -.012]].map(p => [p[0], p[1], p[2]]), c, V(0, 0, 1), true), null, 1.05);
  const i = f + .085; if (w > 2 * i + .08 && h > 2 * i + .08) { b.add(k, box(w - 2 * i, h - 2 * i, .022, .009), M(x + w / 2, y + h / 2, -.006), t() * 1.08);
    if (o.inlay !== false) { const j = i + .035, W = w - 2 * j, H = h - 2 * j; if (W > .1 && H > .1) { for (const s of [-1, 1]) { b.add('gilt', box(W, .004, .003, .001), M(x + w / 2, y + h / 2 + s * H / 2, .005)); b.add('gilt', box(.004, H, .003, .001), M(x + w / 2 + s * W / 2, y + h / 2, .005)); }
      if (o.motif && W > .25) inlay(b, x + w / 2, y + h / 2, Math.min(W, H) * .30); } } }
}
function inlay(b, x, y, s) { // whiplash curl with a tiny star
  for (const m of [-1, 1]) for (const n of [-1, 1]) b.add('gilt', tube([[0, .16 * n, 0], [.25 * m, .4 * n, 0], [.12 * m, .85 * n, 0], [-.18 * m, .72 * n, 0], [-.05 * m, .5 * n, 0]].map(p => V(x + p[0] * s, y + p[1] * s, .006)), t => s * .018 * (1 - t * .6), 5, 5)); b.add('gilt', ball(s * .06, 10, 6), M(x, y, .005, 0, 0, 0, [1, 1, .3])); }

export function buildHall(b, extra) {
  const { x0, x1, z0, z1, spring } = HALL, L = z1 - z0, zc = (z0 + z1) / 2;
  // floor and carpets
  b.add('parquet', grid(1, 1, (u, v) => { const x = x0 - .6 + u * (x1 - x0 + .6), z = z0 + v * L; return [x, 0, z, x / 1.6, z / 1.6]; }, true));
  b.add('carpet', grid(4, 40, (u, v) => { const e = Math.min(u, 1 - u); return [-1.25 + 2.5 * u, e < .01 ? .003 : .011, -15.2 + v * 32.4, u, v * 6.5]; }, true));
  b.add('carpet', grid(2, 2, (u, v) => [4.95 + 1.35 * u, .012, -1.25 + 2.5 * v, .16 + v * .68, u * .5], false), null, .9);
  for (const s of [-1, 1]) b.add('mahogD', box(.09, .02, 32.5, .004), M(s * 1.29, .004, 1), .5);
  // vault
  const arc = (u, ins = 0) => { const a = PI * (1 - u); return [Math.cos(a) * (x1 - ins), spring + Math.sin(a) * (HALL.rise - ins)]; };
  b.add('vault', grid(48, 40, (u, v) => { const [x, y] = arc(u); return [x, y, z0 + v * L, u, 1 - v]; }));
  for (let z = -18; z <= 14; z += 4) { // ribs
    b.add('mahog', grid(40, 7, (u, v) => { const P = [[0, -.17], [.10, -.17], [.15, -.12], [.15, -.05], [.19, 0], [.15, .05], [.15, .12], [.10, .17], [0, .17]][Math.round(v * 7)], [x, y] = arc(u, P[0]); return [x, y, z + P[1], u * 9, v * .5]; }), null, .9);
    for (const s of [-1, 1]) b.add('gilt', tube(Array.from({ length: 17 }, (_, i) => { const [x, y] = arc(i / 16, .115); return V(x, y, z + s * .172); }), .013, 6, 3)); for (let i = 1; i < 12; i++) { const [x, y] = arc(i / 12, .2); b.add('gilt', ball(.05, 12, 8), M(x, y, z, 0, 0, 0, [1, .6, 1])); }
  }
  for (const s of [-1, 1]) { // purlins and cornice
    const X = s * x1; b.add('mahog', sweep([[0, -.42, 1], [.03, -.42, 1], [.05, -.36], [.05, -.28, 1], [.09, -.27], [.17, -.17], [.19, -.12, 1], [.26, -.11, 1], [.27, -.04], [.34, -.01, 1], [.36, .02], [.34, .05, 1], [0, .06]], s < 0 ? [V(X, spring, z0), V(X, spring, z1)] : [V(X, spring, z1), V(X, spring, z0)], V(0, 1, 0)).applyMatrix4(new THREE.Matrix4()), null, .95);
    b.add('gilt', tube([V(X - s * .052, spring - .325, z0), V(X - s * .052, spring - .325, z1)], .012, 8, 1)); for (let z = z0 + .1; z < z1; z += .2) b.add('gilt', box(.05, .06, .09, .006), M(X - s * .215, spring - .145, z), .9 + R() * .2);
    b.add('cove', box(.03, .012, L - .4, .003), M(X - s * .2, spring + .07, zc));
  }
  // walls carry on below the floor so blurred reflections never see past their feet
  for (const s of [-1, 1]) b.add('mahogD', plane(42, .7, 42, .7), M(s * 6.99, -.351, -2, 0, -s * PI / 2), .5); for (const [z, r] of [[HALL.z0 + .01, 0], [HALL.z1 - .01, PI]]) b.add('mahogD', plane(14, .7, 14, .7), M(0, -.351, z, 0, r), .5);
  windowWall(b, extra); innerWall(b); mezzanine(b); stairs(b); endWalls(b, extra); fireplace(b, extra);
  for (const s of SCONCES) sconce(b, s);
}

function windowWall(b, extra) {
  const { x0, z0, z1, spring } = HALL, w = WIN.w / 2, D = WIN.depth;
  const S = new THREE.Shape([[z0, 0], [z1, 0], [z1, spring], [z0, spring]].map(p => new THREE.Vector2(...p)));
  for (const c of BAYS) { const h = new THREE.Path(); h.moveTo(c - w, .02); h.lineTo(c - w, WIN.spring); h.absarc(c, WIN.spring, w, PI, 0, true); h.lineTo(c + w, .02); h.closePath(); S.holes.push(h); }
  extra.wallShadow = shapeGeo(S).applyMatrix4(new THREE.Matrix4().makeRotationY(PI / 2).setPosition(x0, 0, 0).multiply(new THREE.Matrix4().makeScale(-1, 1, 1)));
  b.add('plaster', shapeGeo(S), new THREE.Matrix4().makeRotationY(PI / 2).premultiply(new THREE.Matrix4().makeScale(1, 1, 1)).setPosition(x0, 0, 0).multiply(new THREE.Matrix4().makeScale(-1, 1, 1)));
  const arch = (c, r, n = 20) => { const p = [V(x0, .5, c - r), V(x0, WIN.spring, c - r)]; for (let i = 1; i < n; i++) { const a = PI * (1 - i / n); p.push(V(x0, WIN.spring + Math.sin(a) * r, c + Math.cos(a) * r)); } p.push(V(x0, WIN.spring, c + r), V(x0, .5, c + r)); return p; };
  for (const c of BAYS) {
    // reveal
    const A = arch(c, w), P = []; A.forEach((p, i) => P.push([p, i ? P[i - 1][1] + p.distanceTo(A[i - 1]) : 0]));
    b.add('mahog', grid(P.length - 1, 1, (u, v) => { const [p, l] = P[Math.round(u * (P.length - 1))]; return [x0 - v * D, p.y, p.z, l, v * D]; }, false), null, .85);
    b.add('mahog', sweep([[-.02, 0, 1], [-.02, .05], [.02, .062, 1], [.05, .05], [.09, .055], [.13, .03, 1], [.15, .03], [.16, 0]], A, V(1, 0, 0)), null, 1);
    b.add('gilt', sweep([[.035, .05], [.045, .07], [.06, .05]], A, V(1, 0, 0)));
    // the sash: frame, mullions, and Art Nouveau tracery in the head
    const X = x0 - D + .05, at = (z, y) => V(X, y, c + z), fr = arch(c, w - .035).map(p => V(X, Math.max(p.y, WIN.sill), p.z));
    b.add('mahogD', tube(fr, .042, 8, 1)); b.add('mahogD', box(.07, .08, WIN.w, .012), M(X, WIN.sill, c));
    for (const z of [-.42, .42]) b.add('mahogD', box(.05, WIN.spring - WIN.sill + .45, .034, .008), M(X, (WIN.spring + WIN.sill + .45) / 2, c + z), 1);
    for (const y of [2.05, 3.55]) b.add('mahogD', box(.05, .034, WIN.w - .06, .008), M(X, y, c)); 
    for (const m of [-1, 1]) { b.add('mahogD', tube([at(m * 1.1, 3.55), at(m * .92, 4.1), at(m * .42, 4.5), at(m * .18, 5.05), at(0, 5.72)], .017, 8, 8)); b.add('mahogD', tube([at(m * .42, 4.6), at(m * .62, 5.0), at(m * .86, 5.06), at(m * .9, 4.8), at(m * .74, 4.72)], t => .015 - .006 * t, 8, 8)); b.add('mahogD', tube([at(m * .42, 3.55), at(m * .30, 4.05), at(0, 4.35)], .013, 8, 6)); }
    b.add('gilt', ball(.05, 14, 10), M(X + .03, 4.36, c, 0, 0, 0, [.5, 1, 1])); b.add('gilt', ball(.035, 12, 8), M(X + .03, 3.55, c, 0, 0, 0, [.6, 1, 1]));
    for (const m of [-1, 1]) { b.add('brass', lathe([[0, 0], [.016, .004], [.016, .012], [.007, .02], [.007, .05], [.012, .055], [0, .06]], 14, 3), M(X + .03, 1.35, c + m * .06, 0, 0, -PI / 2)); b.add('brass', tube([at(m * .06, 1.35), at(m * .06, 1.35)].map((p, i) => V(p.x + .085, p.y - i * .10 + .01, p.z)), .006, 8, 3)); }
    const sh = new THREE.Shape(); sh.moveTo(c - w, WIN.sill); sh.lineTo(c - w, WIN.spring); sh.absarc(c, WIN.spring, w, PI, 0, true); sh.lineTo(c + w, WIN.sill); const g = shapeGeo(sh); const p = g.attributes.position, uv = new Float32Array(p.count * 2), pos = new Float32Array(p.count * 3), n = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const z = p.getX(i), y = p.getY(i); pos.set([X - .01, y, z], i * 3); n.set([1, 0, 0], i * 3); uv.set([z - c, y], i * 2); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); extra.glass.push(g);
    // window seat
    b.add('mahog', box(.98, .46, WIN.w - .01, .012, 2), M(x0 + .04, .23, c), .9); b.at(M(x0 + .535, .02, c + w, 0, PI / 2), () => { for (let i = 0; i < 3; i++) panel(b, i * WIN.w / 3 + .02, .02, WIN.w / 3 - .04, .40, { frame: .05, inlay: false }); });
    b.add('mahog', box(1.04, .035, WIN.w + .03, .012, 2), M(x0 + .04, .468, c), 1.1); cushion(b, 'velvet', .96, .13, WIN.w - .06, M(x0 + .03, .545, c), [5, 13]);
    for (const m of [-1, 1]) if (c === HERO.z || R() < .72) pillow(b, m > 0 && c !== 0 && R() < .4 ? 'velvetR' : 'velvet', M(x0 - .1 + R() * .12, .80, c + m * (w - .19), 0, m * .12 + (R() - .5) * .3, 0, [1, 1, m]).multiply(M(0, 0, 0, m * .28, 0, 0)));
    // curtains
    for (const m of [-1, 1]) curtain(b, c, m, extra);
    b.add('brass', tube([V(x0 + .20, 6.12, c - 1.62), V(x0 + .20, 6.12, c + 1.62)], .022, 12, 2)); for (const m of [-1, 1]) { b.add('brass', lathe([[0, 0], [.03, .01], [.022, .03, 1], [.05, .06], [.055, .1], [.02, .15], [0, .19]], 18, 4), M(x0 + .2, 6.12, c + m * 1.62, m * PI / 2)); b.add('brass', tube([V(x0, 6.2, c + m * 1.45), V(x0 + .12, 6.21, c + m * 1.45), V(x0 + .2, 6.13, c + m * 1.45)], .014, 8, 5)); }
  }
  for (let z = -20 + 2; z <= 16; z += 4) { // pilasters on the piers
    b.add('mahog', box(.24, .42, .74, .012, 1), M(x0 + .08, .21, z), .8); b.add('mahog', box(.16, 5.7, .52, .012, 1), M(x0 + .06, 3.2, z), .95);
    b.at(M(x0 + .147, .5, z + .24, 0, PI / 2), () => { panel(b, 0, 0, .48, 1.5, { frame: .06, motif: 1 }); panel(b, 0, 1.55, .48, 3.6, { frame: .06, motif: 1 }); });
    capital(b, M(x0 + .10, 5.95, z), .62);
  }
  for (const [a, e] of [[z0, -21.2]]) { b.at(M(x0 + .02, .4, e, 0, PI / 2), () => panel(b, 0, 0, .75, 2.4)); }
}
function capital(b, m, w) { // stylised horse-chestnut leaves and volutes
  b.at(m, () => { b.add('mahog', box(.26, .09, w * 1.1, .015, 2), M(0, .38, 0)); b.add('gilt', box(.22, .03, w * 1.0, .008, 2), M(0, -.03, 0));
    for (const s of [-1, 1]) { b.add('gilt', tube(Array.from({ length: 22 }, (_, i) => { const a = i / 21 * 4.4 * PI / 2 + PI / 2, r = .105 * (1 - i / 26); return V(.1, .24 + Math.sin(a) * r, s * (w * .40 + Math.cos(a) * r)); }), t => .017 - .009 * t, 7, 2)); b.add('gilt', ball(.024, 10, 8), M(.105, .24, s * w * .4)); }
    for (let i = -3; i <= 3; i++) b.add('gilt', leaf(.30 - Math.abs(i) * .025, .085), M(.085, 0, i * w * .125, .0, PI / 2, 0).multiply(M(0, 0, 0, 0, 0, -i * .07)), .85 + R() * .2); });
}
export function leaf(h, w) { return grid(4, 10, (u, v) => { const k = Math.sin(Math.pow(v, .75) * PI) * .5 + .12 * (1 - v), x = (u - .5) * 2; return [x * w * k, v * h, .02 + .05 * v * v * v * 2 + (1 - x * x) * .016 * (1 - v) - (u === .5 ? .004 : 0), u * w, v * h]; }); }
export function cushion(b, k, w, h, d, m, [nx, nz] = [3, 3], tuft = .035) { // buttoned cushion with piping
  const X = nx * 6, Z = nz * 6, top = (u, v) => { const x = u * 2 - 1, z = v * 2 - 1, e = Math.pow(1 - Math.pow(Math.abs(x), 10), .35) * Math.pow(1 - Math.pow(Math.abs(z), 10 * d / w), .35); let y = h * .5 * e; const a = u * nx, c = v * nz, q = Math.abs(Math.sin((a) * PI) * 1), r = Math.abs(Math.sin(c * PI)); y -= tuft * (1 - Math.pow(q * r + .0001, .32)) * e; return [x * w / 2 * (.985 + .015 * e), y, z * d / 2 * (.985 + .015 * e), u * w, v * d]; };
  b.add(k, grid(X, Z, top, true), m); b.add(k, grid(20, 20, (u, v) => { const p = top(u, v); return [p[0], -h * .5 * Math.sqrt(Math.max(0, p[1] / h * 2)) * .9, p[2], p[3], p[4]]; }), m, .8);
  b.add(k + 'P', tube([[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]].flatMap(([x, z], i) => x && z ? [V(x * (w / 2 - .05), 0, z * (d / 2 - .004)), V(x * (w / 2 - .012), 0, z * (d / 2 - .012)), V(x * (w / 2 - .004), 0, z * (d / 2 - .05))].sort((p, q) => (x * z > 0 ? 1 : -1) * (i % 1 ? 0 : 1) * (Math.abs(p.x) - Math.abs(q.x))) : [V(x * (w / 2 - .003), 0, z * (d / 2 - .003))]), .0055, 6, 3, true), m);
  for (let i = 1; i < nx; i++) for (let j = 1; j < nz; j++) b.add(k + 'P', ball(.011, 10, 6), m.clone().multiply(M((i / nx - .5) * w, h * .5 - tuft + .005, (j / nz - .5) * d, 0, 0, 0, [1, .5, 1])));
}
function pillow(b, k, m) { const s = .40, f = (sg) => grid(14, 14, (u, v) => { const x = u * 2 - 1, y = v * 2 - 1, p = 1 - .12 * (1 - x * x) * Math.abs(y) - .0, q = 1 - .12 * (1 - y * y) * Math.abs(x), t = Math.pow(Math.max(0, (1 - x * x) * (1 - y * y)), .42); return [x * s / 2 * q, y * s / 2 * p, sg * .085 * t * (1 + .12 * Math.sin(x * 7 + y * 3)), u * s, v * s]; }, sg < 0); b.add(k, f(1), m); b.add(k, f(-1), m);
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.add('fringe', lathe([[.002, 0], [.012, .008], [.008, .02], [.012, .028], [.018, .07], [.012, .075], [0, .072]], 10, 3), m.clone().multiply(M(x * s / 2, y * s / 2, 0, PI))); }
function curtain(b, c, m, extra) {
  const top = 6.08, tie = 2.0, zA = c + m * (WIN.w / 2 - .42), zB = c + m * 1.6, ph = R() * 9, X = HALL.x0 + .19;
  b.add('curtain', grid(76, 40, (u, v) => { const y = top * (1 - v) + .02 * v, t = y > tie ? smooth(top, tie, y) : 1 - .55 * smooth(tie, .1, y); const e = Math.pow(t, y > tie ? 2.1 : 1); const a = lerp(zA, zB - m * .36, e), z0 = lerp(a, zB - m * .02 * e, u); const n = 8.5, amp = lerp(.055, .026, e) * (1 + .3 * Math.sin(u * 5 + ph)); const w = u * n * 2 * PI + ph + .8 * Math.sin(y * .9 + u * 4) * (1 - e); return [X + amp * Math.sin(w) + .02 * Math.sin(w * .5 + 1) + .05 * e * Math.sin(u * PI), y, z0 + m * .012 * Math.cos(w), u * 1.6, y]; }, m > 0));
  // tassel tie-back and gold fringe on the leading edge
  const zc = lerp(zB - m * .36, zB, .5) - m * .01; b.add('fringe', tube([V(X - .06, tie + .06, zB + m * .02), V(X + .10, tie, zB - m * .06), V(X + .135, tie - .03, zc), V(X + .10, tie, zB - m * .33), V(X - .02, tie + .05, zB - m * .39)], .014, 8, 6));
  b.add('fringe', tube([V(X + .13, tie - .02, zc), V(X + .14, tie - .16, zc + .01), V(X + .13, tie - .26, zc)], .007, 6, 4)); b.add('fringe', lathe([[.0, 0], [.036, .003], [.030, .10], [.016, .17], [.022, .185], [.024, .205], [.01, .23], [0, .235]], 20, 4, (a, y) => 1 + .09 * Math.sin(a * 18) * (y < .15 ? 1 : 0)), M(X + .13, tie - .48, zc));
  b.add('fringe', grid(1, 80, (u, v) => { const y = top - .03 - v * (top - .06), t = y > tie ? smooth(top, tie, y) : 1 - .55 * smooth(tie, .1, y), e = Math.pow(t, y > tie ? 2.1 : 1), z = lerp(zA, zB - m * .36, e); return [X + lerp(.055, .026, e) * Math.sin(ph + .8 * Math.sin(y * .9) * (1 - e)) + .004, y, z - m * (u * .05 - .008) * (1 + .08 * Math.sin(y * 90)), u * .05, y]; }, m > 0));
}
function sconce(b, s) {
  b.at(M(s.x, s.y, s.z, 0, s.ry ?? (s.s > 0 ? PI / 2 : -PI / 2)), () => { // plate faces +z
    b.add('brass', lathe([[0, 0], [.06, 0, 1], [.066, .008], [.05, .018], [.026, .024], [.02, .04], [0, .044]], 26, 4), M(0, 0, 0, PI / 2).multiply(M(0, 0, 0, 0, 0, 0, [1, 1, 1.7])));
    b.add('brass', tube([V(0, -.02, .03), V(0, -.09, .07), V(0, -.06, .13), V(0, .03, .12)], t => .008 - .002 * t, 8, 8)); for (const m of [-1, 1]) b.add('brass', tube([V(0, -.03, .02), V(m * .06, -.09, .03), V(m * .09, -.03, .035), V(m * .055, .0, .035)], t => .006 - .004 * t, 7, 7));
    b.add('brass', lathe([[0, 0], [.012, 0], [.03, .014], [.032, .022, 1], [.012, .024], [0, .024]], 18, 3), M(0, .03, .12)); b.add('shade', lathe([[.018, 0, 1], [.045, .03], [.058, .075], [.042, .12], [.046, .15], [.06, .165]], 28, 5, (a, y) => 1 + (y > .12 ? .10 * (y - .12) / .045 * Math.sin(a * 6) : 0)), M(0, .05, .12), [1, .1, .55 + R() * .2]); });
}
function innerWall(b) {
  const x = HALL.x1; b.add('mahogD', plane(HALL.z1 - HALL.z0, 7.1, 40, 7), M(x - .001, 3.55, -2, 0, -PI / 2), .8);
  b.at(M(x - .02, 0, 0, 0, -PI / 2), () => { // local x = world z
    for (let z = -22; z < 12; z += 2) { if (Math.abs(z + 1) < 1.5) { continue; } panel(b, z + .02, .14, .96, .9); panel(b, z + 1.02, .14, .96, .9); if (z === -2 || z === 0) continue; panel(b, z + .02, 1.12, 1.96, 2.3, { motif: 0 }); }
    for (const z of [-2, 1.02]) { panel(b, z + .02, .14, .94, .9); panel(b, z + .02, 1.12, .94, 2.3, { motif: 1 }); }
    for (const z of [12, 14, 16]) panel(b, z + .02, 4.3, 1.96, 2.2, { motif: 1 }); for (const z of [17.3]) panel(b, z, .14, .66, 3.3);
    b.add('mahog', sweep([[0, 0, 1], [.05, 0, 1], [.05, .10, 1], [.04, .115], [.03, .13], [.012, .14, 1], [0, .14]], [V(18, 0, 0), V(.95, 0, 0)], V(0, 1, 0))); b.add('mahog', sweep([[0, 0, 1], [.05, 0, 1], [.05, .10, 1], [.04, .115], [.03, .13], [.012, .14, 1], [0, .14]], [V(-.95, 0, 0), V(-22, 0, 0)], V(0, 1, 0)));
    for (const [a, c] of [[18, .95], [-.95, -22]]) b.add('mahog', sweep([[0, 0, 1], [.014, .0, 1], [.03, .015], [.036, .035], [.02, .05, 1], [0, .06]], [V(a, 1.06, 0), V(c, 1.06, 0)], V(0, 1, 0)), null, 1.15);
  });
}
function column(b, x, z, h) {
  b.at(M(x, 0, z), () => { b.add('mahog', box(.40, .12, .40, .012), M(0, .06, 0), .8); b.add('mahog', lathe([[.18, .12, 1], [.19, .15], [.17, .19, 1], [.15, .2], [.165, .235], [.14, .27, 1], [.135, .28]], 40, 5)); b.add('brass', torus(.139, .012, 8, 40).rotateX(PI / 2), M(0, .30, 0));
    b.add('mahog', lathe([[.13, .3, 1], [.134, .8], [.13, 1.6], [.112, h - .62], [.11, h - .56, 1]], 96, 5, (a, y) => 1 - .055 * smooth(.42, .5, y) * smooth(h - .64, h - .72, y) * Math.pow(Math.abs(Math.cos(a * 10)), .7)), null, 1); b.add('brass', torus(.114, .012, 8, 40).rotateX(PI / 2), M(0, h - .54, 0));
    b.add('gilt', lathe([[.10, h - .53, 1], [.105, h - .45], [.14, h - .3], [.18, h - .22, 1], [.15, h - .2]], 32, 5), null, .8); for (let i = 0; i < 10; i++) b.add('gilt', leaf(.32, .13), M(0, h - .53, 0, 0, i * PI / 5).multiply(M(0, 0, .098, .16)), .85 + R() * .25); b.add('mahog', box(.42, .09, .42, .016), M(0, h - .165, 0)); b.add('mahog', box(.36, .06, .36, .01), M(0, h - .235, 0));
    // brackets that branch into the gallery like a tree
    for (const s of [-1, 1]) { b.add('mahogD', tube([V(0, h - .95, s * .10), V(0, h - .55, s * .22), V(0, h - .28, s * .55), V(0, h - .16, s * .98)], t => .04 - .02 * t, 8, 8)); b.add('gilt', tube([V(0, h - .5, s * .28), V(0, h - .62, s * .48), V(0, h - .48, s * .62), V(0, h - .40, s * .50), V(0, h - .47, s * .44)], t => .012 - .007 * t, 7, 7)); } });
}
function balustrade(b, len) { // along +x from 0, height .95, one art nouveau repeat per ~.8 m
  const n = Math.round(len / .8), w = len / n; b.add('mahog', sweep([[-.05, 0, 1], [.05, 0, 1], [.055, .02], [.045, .05], [.02, .065], [-.02, .065], [-.045, .05], [-.055, .02], [-.05, 0]], [V(0, .93, 0), V(len, .93, 0)], V(0, 1, 0)), null, 1.1); b.add('iron', tube([V(0, .08, 0), V(len, .08, 0)], .011, 7, 1)); b.add('iron', tube([V(0, .86, 0), V(len, .86, 0)], .009, 7, 1));
  for (let i = 0; i < n; i++) b.at(M((i + .5) * w), () => { for (const m of [-1, 1]) { b.add('iron', tube([V(0, .08, 0), V(m * .10 * w, .3, 0), V(m * .42 * w, .42, 0), V(m * .46 * w, .68, 0), V(m * .28 * w, .80, 0), V(m * .16 * w, .68, 0), V(m * .24 * w, .58, 0)], t => .010 - .004 * t, 6, 5)); b.add('iron', tube([V(m * .06 * w, .2, 0), V(m * .30 * w, .14, 0), V(m * .44 * w, .22, 0), V(m * .36 * w, .30, 0)], t => .008 - .004 * t, 6, 5)); b.add('gilt', ball(.016, 8, 6), M(m * .24 * w, .58, 0)); } b.add('iron', tube([V(0, .08, 0), V(0, .86, 0)], .007, 6, 1)); b.add('gilt', leaf(.2, .1), M(0, .42, -.02), 1); b.add('gilt', ball(.026, 10, 8), M(0, .42, 0)); b.add('iron', box(.012, .86, .012, .002), M(w / 2, .47, 0)); });
}
function mezzanine(b) {
  const { x, y, t } = MEZZ, a = MEZZ.z0, e = MEZZ.z1, L = e - a, c = (a + e) / 2; 
  b.add('mahog', grid(1, 1, (u, v) => [x + u * (7 - x), y, a + v * L, v * L, u * 2.1], true), null, .75); b.add('mahogD', grid(1, 1, (u, v) => [x + u * (7 - x), y - t, a + v * L, v * L, u * 2.1]), null, 1.1); b.add('carpet', grid(1, 1, (u, v) => [x + .45 + u * .95, y + .008, a + .4 + v * (L - .8), .16 + u * .68, v * 9], true), null, .8);
  b.add('mahog', sweep([[-.02, -t - .02, 1], [.03, -t - .02, 1], [.04, -t + .03], [.025, -t + .05, 1], [.025, -.09, 1], [.05, -.07], [.075, -.03], [.08, 0, 1], [-.1, .002]], [V(x, y, e), V(x, y, a)], V(0, 1, 0)), null, 1); b.add('gilt', tube([V(x - .034, y - .16, a), V(x - .034, y - .16, e)], .009, 7, 1));
  for (let z = -20; z < e; z += 4) for (const q of [-1, 0, 1]) b.add('gilt', leaf(.13, .09), M(x - .03, y - .22, z + q * .5, 0, -PI / 2), 1);
  b.add('mahog', box(2.1, y - .1, .1, .01), M(5.95, y / 2 * 0 + y - .2, e), 0.0001); // hidden closer
  for (let z = -18; z <= 10; z += 4) { column(b, x + .04, z, y); for (const zz of [z]) b.add('mahogD', box(7 - x, .12, .14, .012), M((x + 7) / 2, y - t - .05, zz)); }
  b.at(M(x + .05, y, e, 0, PI / 2), () => balustrade(b, L)); for (let z = -18; z <= e; z += 4) { b.add('mahog', box(.11, 1.06, .11, .012), M(x + .05, y + .53, z)); b.add('brass', ball(.052, 18, 12), M(x + .05, y + 1.12, z)); }
  b.add('mahog', box(.11, 1.06, .11, .012), M(x + .05, y + .53, e)); b.add('brass', ball(.052, 18, 12), M(x + .05, y + 1.12, e)); b.at(M(x + .05, y, e), () => balustrade(b, STAIR.x0 - x - .05)); // return to the stair
  // library: cases with real rows of books
  const bk = new Builder(), cols = [[.26, .05, .04], [.10, .15, .08], [.05, .09, .19], [.33, .20, .08], [.12, .05, .03], [.38, .28, .15], [.17, .04, .09], [.07, .12, .13]], H = 2.62; 
  for (let z = a + .1; z < e - .5; z += 1.9) { const w = Math.min(1.9, e - z); b.add('mahog', box(.42, H, .05, .006), M(6.79, y + H / 2, z)); b.add('mahog', box(.44, .16, w, .012), M(6.79, y + H + .06, z + w / 2), 1.1); b.add('gilt', box(.45, .012, w, .003), M(6.785, y + H - .02, z + w / 2)); 
    for (let s = 0; s < 6; s++) { const sy = y + .1 + s * .42; b.add('mahog', box(.38, .025, w - .05, .004), M(6.8, sy, z + w / 2), .8); let q = z + .06; const lean = R() < .3; while (q < z + w - .1) { if (R() < .06) { q += .04 + R() * .14; continue; } const th = .018 + R() * R() * .05, h = .22 + R() * .13, d = .16 + R() * .06, C = cols[(R() * R() * 8 + R() * 3 | 0) % 8].map(v => v * (.55 + R() * .8)); b.add('books', bookGeo(th * .96, h, d), M(6.98 - .02, sy + .0125, q + th / 2, 0, 0, R() < .05 ? .16 : 0), C); if (R() < .6) for (const f of [.16, .8]) b.add('gilt', plane(th * .8, .006), M(6.96 - d - th * .145, sy + .0125 + h * f, q + th / 2, 0, -PI / 2)); q += th; } } }
  for (const z of [-15, 5]) { b.add('mahog', tube([V(6.28, y, z - .24), V(6.5, y + 2.45, z - .2)], .02, 8, 1)); b.add('mahog', tube([V(6.28, y, z + .24), V(6.5, y + 2.45, z + .2)], .02, 8, 1)); for (let i = 1; i < 9; i++) b.add('mahog', tube([V(6.28 + .22 * i / 9, y + 2.45 * i / 9, z - .23), V(6.28 + .22 * i / 9, y + 2.45 * i / 9, z + .23)], .014, 7, 1)); }
  for (const p of MEZZ_LAMPS) { b.at(M(p[0], y, p[2]), () => { b.add('mahog', lathe([[.24, .70, 1], [.26, .715], [.25, .735, 1], [0, .735]], 30, 4)); b.add('mahog', lathe([[.15, 0, 1], [.16, .03], [.05, .1], [.03, .35], [.045, .6], [.12, .70, 1], [0, .7]], 24, 5)); b.add('brass', lathe([[.075, .735, 1], [.08, .75], [.03, .78], [.012, .85], [.018, .95], [.009, 1.05], [.009, 1.28]], 22, 5)); b.add('shade', shadeGeo(.17, .09, .17), M(0, 1.24, 0), [1, 0, .7]); b.add('books', box(.15, .035, .21, .004), M(.08, .755, .13, 0, .5), [.2, .05, .06]); b.add('books', box(.14, .03, .2, .004), M(.08, .788, .12, 0, .2), [.06, .1, .16]); }); }
}
function bookGeo(t, h, d) { const n = 4, pos = [], nor = [], uv = [], idx = [], ring = [[0, t / 2], [-d, t / 2]]; for (let i = 1; i < n; i++) { const a = PI * i / n; ring.push([-d - Math.sin(a) * t * .28, Math.cos(a) * t / 2]); } ring.push([-d, -t / 2], [0, -t / 2]); const o = R() * 5; ring.forEach(([x, z], i) => { const p = ring[Math.max(0, i - 1)], q = ring[Math.min(ring.length - 1, i + 1)], X = q[1] - p[1], Z = -(q[0] - p[0]), l = Math.hypot(X, Z); for (const y of [0, h]) { pos.push(x, y, z); nor.push(i === 0 || i === ring.length - 1 ? 0 : X / l, 0, i === 0 ? 1 : i === ring.length - 1 ? -1 : Z / l); uv.push(y + o, i * .02); } }); for (let i = 0; i < ring.length - 1; i++) { const q = i * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } const B = pos.length / 3; ring.forEach(([x, z]) => { pos.push(x, h, z); nor.push(0, 1, 0); uv.push(x + o, z); }); for (let i = 1; i < ring.length - 1; i++) idx.push(B, B + i + 1, B + i); return geo(pos, nor, uv, idx); }
export const shadeGeo = (r0, r1, h) => lathe([[r0, 0, 1], [r0 * .985, h * .06], [lerp(r0, r1, .42) * .95, h * .5], [r1, h, 1]], 72, 6, a => 1 + .012 * Math.sin(a * 36));

function stairs(b) {
  const { x0, x1, zTop, zBot, n } = STAIR, rise = MEZZ.y / n, run = (zBot - zTop) / n, w = x1 - x0;
  for (let i = 0; i < n; i++) { const y = MEZZ.y - (i + 1) * rise, z = zTop + (i + .5) * run; b.add('mahog', box(w, .035, run + .035, .01), M((x0 + x1) / 2, y + rise - .0175 - rise + .0, z), .95 + R() * .1); if (y > .01) b.add('mahogD', box(w - .04, y, run, .004), M((x0 + x1) / 2, y / 2 - .03, z)); b.add('carpet', grid(1, 3, (u, v) => { const q = [[0, 0], [run - .005, 0], [run + .012, -.02], [run + .012, -rise]][Math.round(v * 3)]; return [x0 + .25 + u * (w - .5), y + .004 + q[1], z - run / 2 + q[0], .16 + u * .68, i * .06 + v * .06]; }, true)); b.add('brass', tube([V(x0 + .2, y + .012, z - run / 2 + .012), V(x1 - .2, y + .012, z - run / 2 + .012)], .006, 7, 1)); }
  const L = Math.hypot(zBot - zTop, MEZZ.y), sl = Math.atan2(MEZZ.y, zBot - zTop); const m = new THREE.Matrix4().set(0, 0, 1, x0 - .02, -MEZZ.y / (zBot - zTop), 1, 0, MEZZ.y, 1, 0, 0, zTop, 0, 0, 0, 1); b.at(m, () => balustrade(b, zBot - zTop));
  for (const [z, y] of [[zBot + .06, 0], [zTop, MEZZ.y]]) { b.add('mahog', box(.15, 1.22, .15, .014), M(x0 - .02, y + .61, z), 1.05); b.add('brass', lathe([[.04, 0, 1], [.055, .02], [.03, .045], [.07, .11], [.06, .18], [.02, .22], [0, .26]], 24, 5), M(x0 - .02, y + 1.22, z)); }
  // panelled spandrel facing the hall
  const S = new THREE.Shape([[zTop, 0], [zBot, 0], [zTop, MEZZ.y - .08]].map(p => new THREE.Vector2(...p))); b.add('mahog', shapeGeo(S), M(x0 - .012, 0, 0, 0, -PI / 2).multiply(new THREE.Matrix4().makeScale(1, 1, 1)), .8);
  b.at(M(x0 - .03, 0, 0, 0, -PI / 2), () => { for (let i = 0; i < 4; i++) { const h = MEZZ.y * (1 - (i + 1) / 5.6) - .3; if (h > .5) panel(b, zTop + .08 + i, .12, .94, h, { motif: i < 2 }); } });
}
function endWalls(b, extra) {
  const ell = (S) => { S.moveTo(-7, 0); S.lineTo(-7, 7); for (let i = 1; i < 40; i++) { const x = -7 + 14 * i / 40; S.lineTo(x, vaultY(x)); } S.lineTo(7, 7); S.lineTo(7, 0); S.closePath(); };
  // --- stage end
  let S = new THREE.Shape(); ell(S); b.add('plaster', shapeGeo(S), M(0, 0, HALL.z0));
  b.at(M(0, 0, HALL.z0 + .02), () => { for (let i = 0; i < 12; i++) { const x = -7 + i * 14 / 12, w = 14 / 12 - .03; panel(b, x + .015, .5, w, 1.0); if (Math.abs(x + w / 2) > 1.8) { panel(b, x + .015, 1.6, w, 2.9, { motif: 1 }); } } b.add('mahog', sweep([[0, 0, 1], [.03, 0], [.05, .05], [.10, .09], [.11, .14, 1], [0, .15]], [V(-7, 4.55, 0), V(7, 4.55, 0)], V(0, 1, 0)), null, 1.05); b.add('gilt', tube([V(-7, 4.57, .045), V(7, 4.57, .045)], .01, 7, 1)); });
  // demonstration board
  b.at(M(0, 1.55, HALL.z0 + .1), () => { b.add('mahog', box(3.0, 3.0, .08, .02), M(0, 1.5, 0), .8); b.add('mahog', sweep([[0, 0, 1], [0, .07], [-.05, .10], [-.10, .07, 1], [-.13, .07], [-.17, .03]], [V(-1.5, 0, .03), V(-1.5, 3, .03), V(1.5, 3, .03), V(1.5, 0, .03)], V(0, 0, 1), true), null, 1.1); b.add('gilt', sweep([[-.10, .07], [-.115, .085], [-.13, .07]], [V(-1.5, 0, .03), V(-1.5, 3, .03), V(1.5, 3, .03), V(1.5, 0, .03)], V(0, 0, 1), true));
    b.add('demo', plane(2.68, 2.68), M(0, 1.5, .045)); for (const s of [-1, 1]) for (const m of [-1, 1]) b.add('gilt', tube([V(s * .1, 3.08, .05), V(s * .5, 3.2 + .1 * m, .05), V(s * .9, 3.1, .05), V(s * 1.2, 3.22, .05), V(s * 1.05, 3.3, .05)], t => .02 - .012 * t, 7, 7)); b.add('gilt', ball(.09, 18, 12), M(0, 3.12, .05, 0, 0, 0, [1, 1, .5]));
    b.add('brass', tube([V(0, 3.05, 0), V(0, 3.35, .1), V(0, 3.36, .5), V(0, 3.26, .68)], .014, 8, 8)); b.add('brass', lathe([[.05, 0, 1], [.05, 1.1, 1]], 18, 1), M(-.55, 3.24, .68, 0, 0, -PI / 2)); b.add('shade', box(1.06, .012, .05, .004), M(0, 3.196, .69), [1, 0, 1.4]); });
  // the hall clock
  b.at(M(0, 7.35, HALL.z0 + .08), () => { b.add('bigclock', grid(48, 1, (u, v) => { const a = u * 2 * PI; return [Math.sin(a) * v * 1.12, Math.cos(a) * v * 1.12, .05, .5 + Math.sin(a) * v * .5, .5 + Math.cos(a) * v * .5]; }, false)); b.add('mahog', torus(1.24, .13, 14, 72)); b.add('gilt', torus(1.12, .035, 10, 72), M(0, 0, .06)); b.add('gilt', torus(1.37, .022, 8, 72), M(0, 0, .03)); for (let i = 0; i < 24; i++) { const a = i * PI / 12; b.add('gilt', i % 2 ? ball(.03, 10, 8) : lathe([[0, 0], [.05, .02], [.03, .12], [0, .26]], 8, 4), M(Math.sin(a) * 1.4, Math.cos(a) * 1.4, .02, 0, 0, -a)); } });
  for (const s of [-1, 1]) drape(b, s * 3.9, HALL.z0 + .34, 1.7, 5.9, s);
  // stage platform
  const w = STAGE.x; b.add('mahog', box(2 * w, STAGE.h - .06, STAGE.z - HALL.z0 - .02, .02), M(0, STAGE.h / 2 - .03, (STAGE.z + HALL.z0) / 2), .8); b.add('mahog', box(2 * w + .1, .06, STAGE.z - HALL.z0 + .05, .02, 0), M(0, STAGE.h - .03, (STAGE.z + HALL.z0) / 2 + .03), 1.1); b.at(M(0, 0, STAGE.z), () => { for (let i = 0; i < 8; i++) if (i !== 3 && i !== 4) panel(b, -w + i * w / 4 + .02, .02, w / 4 - .04, .35, { frame: .045, inlay: false }); });
  b.add('mahog', box(2.6, .15, .7, .015), M(0, .075, STAGE.z + .35)); b.add('mahog', box(2.6, .15, .35, .015), M(0, .225, STAGE.z + .175)); b.add('carpet', grid(1, 9, (u, v) => { const q = [[.95, .006], [.712, .008], [.71, .15], [.70, .158], [.362, .158], [.36, .30], [.35, .308], [.002, .308], [0, .45], [-3.7, .459]][Math.round(v * 9)]; return [-1.05 + 2.1 * u, q[1], STAGE.z + q[0], .04 + u * .92, v * .8]; }));
  // trophy on its plinth, and an unused easel of laurels
  b.at(M(2.35, STAGE.h, -19.6), () => { b.add('marble', box(.5, .10, .5, .02), M(0, .05, 0)); b.add('marble', lathe([[.19, .1, 1], [.2, .14], [.16, .2, 1], [.15, .8], [.17, .92, 1], [.21, .97], [.21, 1.02, 1], [0, 1.02]], 40, 5)); trophy(b, 1.02); });
  // --- door end
  S = new THREE.Shape(); ell(S); b.add('plaster', shapeGeo(S), M(0, 0, HALL.z1, 0, PI));
  b.at(M(0, 0, HALL.z1 - .02, 0, PI), () => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const w2 = 1.18, x = s > 0 ? 2.05 + i * 1.24 : -2.05 - i * 1.24 - w2; panel(b, x, .14, w2, .9); panel(b, x, 1.12, w2, 3.3, { motif: 1 }); }
    b.add('mahog', sweep([[0, 0, 1], [.03, 0], [.05, .05], [.10, .09], [.11, .14, 1], [0, .15]], [V(-7, 4.5, 0), V(-2, 4.5, 0)], V(0, 1, 0))); b.add('mahog', sweep([[0, 0, 1], [.03, 0], [.05, .05], [.10, .09], [.11, .14, 1], [0, .15]], [V(2, 4.5, 0), V(7, 4.5, 0)], V(0, 1, 0)));
    for (const s of [-1, 1]) { b.add('mahogD', box(.94 * 1.1, 3.5, .06, .012, 1), M(s * .53, 1.77, .02)); b.add(s > 0 ? 'glassSun' : 'glassMoon', plane(.74, 2.1), M(s * .53, 2.2, .054)); b.add('mahog', sweep([[0, 0, 1], [0, .03], [-.03, .045], [-.055, .01, 1]], [V(s * .53 - .43, 1.09, .05), V(s * .53 - .43, 3.31, .05), V(s * .53 + .43, 3.31, .05), V(s * .53 + .43, 1.09, .05)], V(0, 0, 1), true)); b.at(M(s * .53 - .45, .14, .055), () => panel(b, 0, 0, .9, .82, { frame: .06, motif: 1 })); b.add('brass', tube([V(s * .11, 1.35, .06), V(s * .11, 1.38, .12), V(s * .115, 1.62, .13), V(s * .10, 1.86, .12), V(s * .11, 1.9, .06)], .011, 10, 8)); b.add('brass', box(.05, .66, .008, .003), M(s * .11, 1.62, .056)); }
    const A = [V(-1.12, 0, 0), V(-1.12, 3.6, 0)]; for (let i = 1; i < 20; i++) { const a = PI * (1 - i / 20); A.push(V(Math.cos(a) * 1.12, 3.6 + Math.sin(a) * .95, 0)); } A.push(V(1.12, 3.6, 0), V(1.12, 0, 0)); b.add('mahog', sweep([[-.03, 0, 1], [-.03, .12], [.04, .16], [.10, .12, 1], [.16, .13], [.24, .07, 1], [.30, .07], [.34, 0]], A, V(0, 0, 1)), null, 1.05); b.add('gilt', sweep([[.03, .14], [.045, .175], [.07, .14]], A, V(0, 0, 1)));
    b.add('mahogD', box(2.2, .1, .1, .01), M(0, 3.58, .04)); b.add('glassFan', grid(24, 1, (u, v) => { const a = PI * (1 - u); return [Math.cos(a) * v * 1.1, 3.62 + Math.sin(a) * v * .92, .03, .5 + Math.cos(a) * (.14 + v * .34), .69 + Math.sin(a) * (.07 + v * .17)]; }, false)); for (let i = 1; i < 6; i++) { const a = PI * i / 6; b.add('mahogD', tube([V(0, 3.62, .04), V(Math.cos(a) * 1.1, 3.62 + Math.sin(a) * .93, .04)], .014, 7, 1)); } });
}
function trophy(b, y) { b.add('silver', lathe([[.10, 0, 1], [.105, .012], [.09, .03], [.045, .06], [.022, .1], [.035, .125], [.02, .15], [.03, .17], [.09, .22], [.125, .32], [.12, .42], [.135, .45, 1], [.128, .452, 1], [.11, .4], [0, .34]], 56, 6, (a, q) => 1 + (q > .18 && q < .36 ? .02 * Math.abs(Math.cos(a * 9)) : 0)), M(0, y, 0)); for (const s of [-1, 1]) b.add('silver', tube([V(s * .12, y + .40, 0), V(s * .21, y + .44, 0), V(s * .23, y + .33, 0), V(s * .16, y + .27, 0), V(s * .10, y + .235, 0)], t => .009 - .003 * t, 9, 8)); }
function drape(b, x, z, w, h, s) { const ph = R() * 9; b.add('velvetR', grid(110, 24, (u, v) => { const t = u * 11 * 2 * PI + ph, a = .07 * (1 + .25 * Math.sin(u * 7)); return [x + (u - .5) * w, STAGE.h + h * (1 - v), z + a * Math.sin(t + .3 * Math.sin(v * 5)) + .02 * v, u * w * 1.7, v * h]; })); b.add('gilt', box(w + .16, .22, .3, .02), M(x, STAGE.h + h + .06, z - .02)); b.add('fringe', grid(110, 1, (u, v) => { const t = u * 11 * 2 * PI + ph; return [x + (u - .5) * w, STAGE.h + .09 - v * .085, z + .07 * (1 + .25 * Math.sin(u * 7)) * Math.sin(t + .3 * Math.sin(5)) + .026, u * w, v * .1]; })); }
function fireplace(b, extra) {
  const x = HALL.x1, w = FIRE.w / 2, h = FIRE.h; b.at(M(x, 0, FIRE.z, 0, -PI / 2), () => { // faces +z locally, i.e. into the room
    for (const s of [-1, 1]) { b.add('marble', box(.34, 1.42, .42, .02), M(s * (w + .02), .71, .2)); b.add('marble', lathe([[.10, 0, 1], [.105, .05], [.07, .1], [.06, .5], [.07, 1.0], [.10, 1.12, 1], [.12, 1.16]], 32, 5), M(s * (w + .02), .1, .46)); b.add('marble', box(.36, .1, .62, .015), M(s * (w + .02), .05, .3)); b.add('marble', box(.36, .08, .62, .015), M(s * (w + .02), 1.29, .3)); b.add('gilt', tube(Array.from({ length: 18 }, (_, i) => { const a = i / 17 * 6 + 1, r = .09 * (1 - i / 22); return V(s * (w + .02) + Math.cos(a) * r, .85 + Math.sin(a) * r, .415); }), t => .011 - .006 * t, 7, 2)); }
    b.add('marble', box(2.0, .26, .44, .02), M(0, 1.29, .2)); b.add('marble', box(2.3, .07, .72, .025), M(0, 1.45, .3)); b.add('marble', box(2.2, .05, .95, .02), M(0, .012, .55));
    b.add('soot', box(1.4, .05, .5, .01), M(0, .03, .12)); b.add('soot', plane(1.5, 1.3), M(0, .6, .012)); for (const s of [-1, 1]) b.add('soot', plane(.45, 1.3), M(s * .6, .6, .2, 0, -s * PI / 2));
    // grate, half-burnt logs, embers
    for (const s of [-1, 1]) { b.add('iron', lathe([[.05, 0, 1], [.03, .04], [.018, .1], [.03, .16], [.014, .22], [.014, .36], [.04, .42], [0, .47]], 16, 4), M(s * .46, .04, .42)); b.add('iron', tube([V(s * .46, .13, .42), V(s * .44, .13, .05)], .012, 6, 1)); } for (let i = 0; i < 3; i++) b.add('iron', tube([V(-.46, .12 + i * .05, .4), V(0, .11 + i * .05, .42), V(.46, .12 + i * .05, .4)], .008, 6, 3));
    for (const [lx, ly, lz, r, l, ry, rz] of [[-.05, .2, .24, .062, .72, .1, .03], [.1, .19, .12, .055, .66, -.2, -.05], [.02, .30, .18, .048, .56, .35, .10]]) b.add('ember', lathe([[0, 0], [r * .8, .004, 1], [r, .03], [r * .94, l * .5], [r * 1.02, l - .03], [r * .8, l, 1], [0, l]], 18, 4, (a, y) => 1 + .09 * Math.sin(a * 5 + y * 30) + .05 * Math.sin(a * 11)), M(lx - l / 2 * Math.cos(ry), ly, lz + l / 2 * Math.sin(ry), 0, ry, -PI / 2 + rz));
    b.add('ember', grid(28, 14, (u, v) => { const X = (u - .5) * .95, Z = .04 + v * .4, n = noise2(X * 24 + 9, Z * 24); return [X, .06 + .075 * n * (1 - (2 * u - 1) ** 2) + .03 * noise2(X * 60, Z * 60), Z, X, Z]; }, true));
    // overmantel: round mirror-dark star chart
    b.at(M(-1.0, 1.52, .06), () => panel(b, 0, 0, 2.0, 1.95, { frame: .1, inlay: false })); b.add('bigclock', grid(48, 1, (u, v) => { const a = u * 2 * PI; return [Math.sin(a) * v * .62, 2.5 + Math.cos(a) * v * .62, .09, .5 + Math.sin(a) * v * .5, .5 + Math.cos(a) * v * .5]; }), null, .8); b.add('gilt', torus(.65, .04, 12, 56), M(0, 2.5, .08));
    for (const s of [-1, 1]) { b.add('brass', lathe([[.055, 0, 1], [.06, .012], [.02, .03], [.012, .09], [.02, .12], [.01, .16], [.026, .19], [.014, .2]], 20, 4), M(s * .85, 1.485, .3)); b.add('wax', lathe([[.0105, 0, 1], [.0108, .12 + s * .03], [.009, .125 + s * .03, 1], [0, .121 + s * .03]], 14, 3), M(s * .85, 1.68, .3)); }
  });
}
export function chandelier() {
  const b = new Builder(); // origin at the ceiling hook, hangs down 3.2..; bulb ring at y=-D
  return b;
}
export function buildChandelier(D) {
  const b = new Builder(); b.add('brass', tube([V(0, 0, 0), V(0, -D + .55, 0)], .011, 8, 1)); for (let y = -.3; y > -D + .7; y -= .55) b.add('brass', ball(.03, 12, 8), M(0, y, 0)); b.add('brass', lathe([[0, 0], [.03, .01], [.06, .05], [.025, .1], [.05, .16], [.11, .24], [.1, .32], [.04, .4], [.03, .5], [.055, .56], [.02, .62], [0, .66]], 32, 6), M(0, -D - .12, 0)); b.add('gilt', torus(.52, .02, 10, 64).rotateX(PI / 2), M(0, -D + .02, 0)); b.add('gilt', torus(.545, .008, 8, 64).rotateX(PI / 2), M(0, -D + .055, 0));
  for (let i = 0; i < 12; i++) b.at(M(0, -D, 0, 0, i * PI / 6), () => { const o = i % 2, r = o ? .52 : .74, y = o ? .16 : .02; b.add('brass', tube([V(.08, .12, 0), V(.26, -.1, 0), V(.5, -.06, 0), V(r + .02, y - .05, 0), V(r, y + .04, 0)], t => .013 - .005 * t, 8, 6)); b.add('brass', tube([V(.3, -.09, 0), V(.38, .06, 0), V(.30, .13, 0), V(.25, .06, 0)], t => .007 - .004 * t, 6, 6)); b.add('brass', lathe([[0, 0], [.02, .004], [.034, .018], [.012, .022], [0, .022]], 14, 3), M(r, y + .04, 0)); b.add('shade', lathe([[.014, 0, 1], [.036, .02], [.05, .06], [.042, .095], [.052, .115]], 20, 4, (a, yy) => 1 + (yy > .09 ? .08 * Math.sin(a * 5) : 0)), M(r, y + .062, 0), [1, .05, .85 + .3 * R()]); });
  return b;
}

// The hero table: an unseen pair replays Morphy's Opera Game, one unhurried move at a time.
import * as THREE from 'three';
import { Chess } from 'chess.js';
import { HERO_GAME, STAGE_GAME } from './games.js';
import { M, V, rng, lerp, smooth, clamp } from './util.js';
import { pieceM, piecesOf, sq, SQ, TOP } from './tables.js';
import { HEIGHT, silhouette } from './pieces.js';
import { TABLE } from './layout.js';
import { canvasTex, SERIF, star } from './textures.js';

const H = TABLE.h, inv = m => { const p = V(0, 0, 0), q = new THREE.Quaternion(), s = V(1, 1, 1); m.decompose(p, q, s); return { p, q }; };
export class HeroGame {
  constructor(base, onMove) { this.base = base; this.onMove = onMove; this.R = rng(1858); this.moves = HERO_GAME.moves.split(' '); this.reset(); this.anims = []; this.wait = 7; this.t = 0; this.dirty = true; }
  reset() { this.c = new Chess(); this.ply = 0; this.list = piecesOf(this.c.fen(), 1858).map(p => ({ ...p, ...inv(p.m), home: inv(p.m), sq: 'abcdefgh'[p.f] + (p.r + 1) })); this.cap = { w: 0, b: 0 }; this.over = false; this.turnAt = 0; }
  at(s) { return this.list.find(p => p.sq === s); }
  move(p, to, delay, dur, lift, then) { this.anims.push({ p, a: { p: p.p.clone(), q: p.q.clone() }, b: to, t: -delay, dur, lift, then }); }
  spot(c) { const n = this.cap[c]++, row = n / 5 | 0, k = n % 5, s = c === 'w' ? -1 : 1; return inv(M(.306 + row * .042 + (this.R() - .5) * .006, H, s * (.045 + k * .042) + (this.R() - .5) * .006, 0, this.R() * 6)); }
  play() {
    const m = this.c.move(this.moves[this.ply++]), p = this.at(m.from), f = m.to.charCodeAt(0) - 97, r = +m.to[1] - 1; let d = 0;
    if (m.captured) { const v = this.at(m.to); v.sq = null; this.move(v, this.spot(v.c), 0, 1.9, .085); d = 1.05; }
    p.sq = m.to; const to = inv(pieceM(p.c, p.t, f, r, this.R)), dist = Math.hypot(to.p.x - p.p.x, to.p.z - p.p.z); this.move(p, to, d, 1.5 + dist * 2.2, p.t === 'n' ? .10 : .030 + dist * .11, () => this.onMove(this.c, m));
    if (/[kq]/.test(m.flags)) { const y = m.to[1], a = m.flags.includes('k') ? ['h', 'f'] : ['a', 'd'], k = this.at(a[0] + y); k.sq = a[1] + y; this.move(k, inv(pieceM(k.c, 'r', a[1].charCodeAt(0) - 97, +y - 1, this.R)), d + 1.7, 1.7, .06); }
    if (this.c.isCheckmate()) { this.over = true; const k = this.list.find(q => q.t === 'k' && q.c === this.c.turn()); const e = k.p; this.move(k, inv(M(e.x + .012, H + TOP + .0185, e.z - .012, 0, .785).multiply(M(0, 0, 0, 0, 0, Math.PI / 2 - .10))), d + 6, 2.6, .0); this.anims.at(-1).fall = true; this.wait = 55; } else this.wait = 20 + this.R() * 20;
  }
  update(dt) {
    this.t += dt; this.wait -= dt; if (this.wait <= 0 && !this.anims.length) { if (this.over) { this.list.forEach((p, i) => this.move(p, p.home, i * .32, 2.6, .07 + .05 * this.R())); this.wait = 16; this.over = false; this.ply = -1; } else if (this.ply === -1) { this.reset(); this.onMove(this.c, null); this.wait = 14; } else this.play(); }
    const moving = this.anims.length > 0;
    for (const a of this.anims) { a.t += dt; if (a.t < 0) continue; if (!a.on) { a.on = 1; a.a.p.copy(a.p.p); a.a.q.copy(a.p.q); } const k = clamp(a.t / a.dur); 
      if (a.fall) { const e = k * k * (1.0 + .0 * k), b = k > .92 ? .02 * Math.sin((k - .92) * 39) : 0; a.p.q.slerpQuaternions(a.a.q, a.b.q, clamp(e - b)); a.p.p.lerpVectors(a.a.p, a.b.p, e); } else { const g = smooth(.10, .90, k), e = g * g * (3 - 2 * g) * .35 + g * .65, up = smooth(0, .30, k) * (1 - Math.pow(smooth(.62, 1, k), 1.25)); a.p.p.lerpVectors(a.a.p, a.b.p, e); a.p.p.y = lerp(a.a.p.y, a.b.p.y, e) + a.lift * up; a.p.q.slerpQuaternions(a.a.q, a.b.q, e); const lean = .13 * Math.sin(clamp((k - .1) / .8) * Math.PI) * Math.min(1, a.a.p.distanceTo(a.b.p) * 5); const dx = a.b.p.x - a.a.p.x, dz = a.b.p.z - a.a.p.z, l = Math.hypot(dx, dz) || 1; a.p.q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(dz / l, 0, -dx / l), lean * (1 - 2 * smooth(.35, .75, k)))); }
      if (k >= 1) { a.p.p.copy(a.b.p); a.p.q.copy(a.b.q); a.done = 1; a.then?.(); } }
    this.anims = this.anims.filter(a => !a.done); const ch = moving || this.dirty; this.dirty = false; return ch;
  }
  matrices() { return this.list.map(p => ({ t: p.t, c: p.c, m: new THREE.Matrix4().multiplyMatrices(this.base, new THREE.Matrix4().compose(p.p, p.q, V(1, 1, 1))) })); }
}
// the big wooden demonstration board on the stage mirrors the hero game
export function demoBoard() {
  const S = {}; for (const t of 'prnbqk') S[t] = silhouette(t); let prev = null;
  const draw = (c, last) => { const x = tex.userData.ctx, W = 1024, m = 72, s = (W - 2 * m) / 8, R = rng(3); x.fillStyle = '#2a120a'; x.fillRect(0, 0, W, W); x.strokeStyle = '#b98a45'; x.lineWidth = 3; x.strokeRect(m - 8, m - 8, 8 * s + 16, 8 * s + 16);
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const X = m + f * s, Y = m + r * s, l = (r + f) % 2 === 0; x.fillStyle = l ? `hsl(37,40%,${62 + R() * 5}%)` : `hsl(150,24%,${17 + R() * 3}%)`; x.fillRect(X, Y, s, s); const n = 'abcdefgh'[f] + (8 - r); if (last && (last.from === n || last.to === n)) { x.fillStyle = 'rgba(214,150,52,.38)'; x.fillRect(X, Y, s, s); } x.fillStyle = '#7d5a2a'; x.beginPath(); x.arc(X + s / 2, Y + 10, 3, 0, 7); x.fill(); const p = c.get(n); if (!p) continue; const k = s / 11.6; x.save(); x.translate(X + s / 2, Y + s - 9); x.scale(k, -k); x.beginPath(); S[p.type].forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 9; x.shadowOffsetY = 5; x.shadowOffsetX = 3; x.fillStyle = p.color === 'w' ? '#f3e3bd' : '#1a0e0a'; x.fill(); x.shadowColor = 'transparent'; x.lineWidth = .22; x.strokeStyle = p.color === 'w' ? '#6d4a1e' : '#c99a4e'; x.stroke(); x.restore(); }
    x.fillStyle = '#d9ab5e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 30px ${SERIF}`; for (let i = 0; i < 8; i++) { x.fillText('ABCDEFGH'[i], m + (i + .5) * s, W - 30); x.fillText('ABCDEFGH'[i], m + (i + .5) * s, 32); x.fillText(8 - i, 30, m + (i + .5) * s); x.fillText(8 - i, W - 30, m + (i + .5) * s); } tex.needsUpdate = true; };
  const tex = canvasTex(1024, 1024, () => {}); return { tex, draw };
}

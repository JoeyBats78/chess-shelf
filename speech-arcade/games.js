// The games. Each has setup(board, E), turn(team, E) and over(). Points go through E.give / E.add.
const W = 1000, H = 600, TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;

/* ---------- canvas stage, drawn at 1000 x 600 ---------- */
const sprites = {};
function sprite(ch) { let s = sprites[ch]; if (!s) { s = sprites[ch] = { ok: false }; const u = picURL(ch); if (u) { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 48; /* chunky pixels */ c.getContext('2d').drawImage(i, 0, 0, 48, 48); s.c = c; s.ok = true; }; i.src = u; } } return s; }
function put(x, ch, cx, cy, size, rot = 0, sx = 1, sy = 1) { const s = sprite(ch); x.save(); x.translate(cx, cy); if (rot) x.rotate(rot); x.scale(sx, sy); x.imageSmoothingEnabled = false; if (s.ok) x.drawImage(s.c, -size / 2, -size / 2, size, size); else if (!picURL(ch)) { x.font = size * .8 + 'px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch, 0, 0); } x.restore(); }
const oval = (x, cx, cy, rx, ry, c) => { x.fillStyle = c; x.beginPath(); x.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); x.fill(); };
const poly = (x, pts, c) => { x.fillStyle = c; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.closePath(); x.fill(); };
const rr = (x, a, b, w, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
const box = (x, a, b, w, h, c, l = 5, edge = '#111') => { x.fillStyle = c; x.fillRect(a, b, w, h); x.lineWidth = l; x.strokeStyle = edge; x.lineJoin = 'miter'; x.strokeRect(a, b, w, h); };
let lines; // faint scan lines, like an old arcade screen
const dots = (x, y1 = H) => { if (!lines) { lines = document.createElement('canvas'); lines.width = 4; lines.height = 6; const d = lines.getContext('2d'); d.fillStyle = 'rgba(10,4,40,.13)'; d.fillRect(0, 0, 4, 3); } x.fillStyle = x.createPattern(lines, 'repeat'); x.fillRect(0, 0, W, y1); };
const grad = (x, y0, y1, a, b) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
const PIXEL = '"Pixelify Sans", monospace'; // big moments only: its 5, B and C are easy to mix up, so numbers and labels use Lexend
function say(x, t, cx, cy, size = 34, c = '#fff', edge = '#111111', face = 'Lexend, sans-serif') { x.font = `700 ${size}px ${face}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; if (edge) { x.lineWidth = size / 5; x.strokeStyle = edge; x.strokeText(t, cx, cy); } x.fillStyle = c; x.fillText(t, cx, cy); }
function stage(board, draw) {
  const c = document.createElement('canvas'); c.className = 'stage'; c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', 'Game board. Tap or press space to play.'); board.append(c);
  const x = c.getContext('2d'), st = { c, hint: '', t: 0, live: true, waiting: null, shake: 0, puffs: [], pops: [] };
  const size = () => { const r = board.getBoundingClientRect(), k = Math.min((r.width - 26) / W, (r.height - 20) / H), d = Math.min(2, devicePixelRatio || 1); c.style.width = W * k + 'px'; c.style.height = H * k + 'px'; c.width = W * k * d; c.height = H * k * d; };
  const ro = new ResizeObserver(size); ro.observe(board); size();
  let last = performance.now();
  requestAnimationFrame(function f(now) { if (!st.live) return; const dt = clamp((now - last) / 1000, 0, .04); last = now; st.t += dt;
    x.setTransform(c.width / W, 0, 0, c.height / H, 0, 0); x.save(); if (st.shake > 0 && !calm) { x.translate(rnd(-st.shake, st.shake), rnd(-st.shake, st.shake)); } st.shake = Math.max(0, st.shake - dt * 40);
    draw(x, dt, st);
    st.puffs = st.puffs.filter(p => (p.l -= dt) > 0); for (const p of st.puffs) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; x.globalAlpha = clamp(p.l * 2, 0, 1); oval(x, p.x, p.y, p.r, p.r, p.c); } x.globalAlpha = 1;
    st.pops = st.pops.filter(p => (p.l -= dt) > 0); for (const p of st.pops) { p.y -= 40 * dt; x.globalAlpha = clamp(p.l * 3, 0, 1); if (p.s >= 56 && String(p.t).length > 2) { x.font = `700 ${p.s}px "Pixelify Sans", monospace`; const w = x.measureText(p.t).width, z = Math.min(p.s, p.s * 900 / w), h = Math.min(w, 900) / 2; p.x = clamp(p.x, h + 40, W - h - 40); say(x, p.t, p.x + z * .07, p.y + z * .07, z, '#e63fa9', '#0d0a1c', PIXEL); say(x, p.t, p.x, p.y, z, '#3df0e0', null, PIXEL); } else say(x, p.t, p.x, p.y, p.s, p.c); } x.globalAlpha = 1;
    if (st.opts) st.opts.forEach((o, i) => { if (o.no) return; const b = calm ? 0 : Math.sin(st.t * 4 + i) * 4, y = o.y + b, w = o.w || 0; if (o.to) { x.strokeStyle = '#fff'; x.lineWidth = 5; x.setLineDash([4, 12]); x.lineCap = 'round'; x.beginPath(); x.moveTo(o.x, y); x.lineTo(...o.to); x.stroke(); x.setLineDash([]); }
      if (o.pic) { box(x, o.x - 74, y - 40, 148, 138, '#1c1538', 5, '#3df0e0'); put(x, o.pic, o.x, y + 30, 66); } box(x, o.x - 27, y - (o.pic ? 67 : 27), 54, 54, '#ffe066', 5, '#16122b'); say(x, i + 1, o.x, y - (o.pic ? 40 : 0), 40, '#16122b', null); if (o.n) { let z = o.pic ? 23 : 30; x.font = `700 ${z}px Lexend, sans-serif`; if (o.pic) z = Math.min(z, z * 134 / x.measureText(o.n).width); say(x, o.n, o.x, y + (o.pic ? 80 : 56), z, '#fff', o.pic ? null : '#111111'); } });
    x.restore(); if (st.hint) { x.font = '700 30px Lexend, sans-serif'; const w = x.measureText(st.hint).width + 50; box(x, W / 2 - w / 2, 12, w, 52, '#0d0a1c', 5, '#3df0e0'); say(x, st.hint, W / 2, 39, 30, '#ffe066', null); }
    requestAnimationFrame(f); });
  const hit = (px, py) => { if (!st.waiting || !over.hidden || !dlg.hidden) return; const w = st.waiting; if (w.test && !w.test(px, py)) return; st.waiting = null; w.res([px, py]); };
  c.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(); hit((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); });
  st.key = e => { if ((e.key === ' ' || e.key === 'Enter') && over.hidden && dlg.hidden && !e.repeat && !e.target.closest?.('button,input')) { e.preventDefault(); if (st.waiting) hit(...(st.waiting.at?.() || [W / 2, H / 2])); } else if (st.waiting?.keys && over.hidden && dlg.hidden) st.waiting.keys(e); }; addEventListener('keydown', st.key);
  st.tap = (hint, o = {}) => new Promise(res => { st.hint = hint; c.focus({ preventScroll: true }); st.waiting = { ...o, res: v => { st.hint = ''; res(v); } }; });
  // Virtual therapy: students say a number, the teacher clicks it or presses the key.
  st.choose = (hint, opts) => new Promise(res => { st.opts = opts; const end = i => { st.waiting = null; st.hint = ''; st.opts = null; sfx.tap(); res(i); };
    st.tap(hint, { at: () => [-999, -999], test: (a, b) => { const near = opts.filter(o => !o.no && Math.abs(a - o.x) < (o.pic ? 78 : 60) && b > o.y - (o.pic ? 80 : 46) && b < o.y + (o.pic ? 104 : 76)).sort((p, q) => Math.hypot(a - p.x, b - p.y) - Math.hypot(a - q.x, b - q.y))[0]; if (near) end(opts.indexOf(near)); return false; }, keys: e => { if (opts[+e.key - 1] && !opts[+e.key - 1].no) end(+e.key - 1); } }); });
  st.run = (sec, fn) => new Promise(res => { const t0 = st.t; (function f() { if (!st.live) return; const p = clamp((st.t - t0) / sec, 0, 1); fn?.(p); p < 1 ? requestAnimationFrame(f) : res(); })(); });
  st.puff = (px, py, n, col, sp = 200, g = 500) => { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), s = rnd(sp * .3, sp); st.puffs.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s - sp * .4, g, r: rnd(3, 9), l: rnd(.4, .9), c: Array.isArray(col) ? pick(col) : col }); } };
  st.pop = (t, px, py, s = 44, col = '#ffe066') => st.pops.push({ t, x: px, y: py, s, c: col, l: 1.2 });
  st.stop = () => { st.live = false; ro.disconnect(); removeEventListener('keydown', st.key); };
  return st;
}
const swing = (st, t0, period) => Math.sin((st.t - t0) * TAU / period * SPEED()); // -1..1

const GAMES = [
/* ================= BOWLING ================= */
{ id: 'bowling', name: 'Bonkers Bowling', blurb: 'Line up, aim, knock down pins', sky: ['#7b3fc4', '#d14a9b'], floor: '#e9a04f',
  art: [['🎳', 60, 46, 58, 8], ['🐸', 20, 66, 30], ['⭐', 24, 22, 14, -12], ['⭐', 88, 18, 10, 14]],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.pins = []; this.ball = null; this.aim = null; this.fans = E.teams; this.rack();
    const P = (px, d) => { const s = 1 / (1 + d / 14 * 1.75); return [500 + px * 330 * s, -21 + 581 * s, s]; }; this.P = P;
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 200, '#3d1d75', '#8d3fae'); x.fillRect(0, 0, W, H); dots(x);
      for (let i = 0; i < 9; i++) { const on = (Math.floor(st.t * 3) + i) % 3 === 0; oval(x, 60 + i * 110, 90, on ? 12 : 8, on ? 12 : 8, on ? '#ffe37a' : '#b978d6'); }
      // side floor and crowd
      poly(x, [[0, 250], [1000, 250], [1000, 600], [0, 600]], '#5b2a94');
      this.fans.forEach((t, i) => { const side = i % 2 ? 1 : -1, k = Math.floor(i / 2); put(x, t.pic, 500 + side * (330 + k * 62), 262 + k * 58 - Math.abs(Math.sin(st.t * 4 + i)) * (t === E.cur ? 18 : 5), 74 + k * 8); });
      const q = (a, b2, d0, d1, c) => { const A = P(a, d0), B = P(b2, d0), C = P(b2, d1), D = P(a, d1); poly(x, [A, B, C, D].map(p => [p[0], p[1]]), c); };
      q(-1.28, 1.28, -.6, 14.6, '#2f1557'); q(-1, 1, -.6, 14.6, '#f0b469');
      for (let i = 0; i < 10; i += 2) q(-1 + i * .2, -1 + (i + 1) * .2, -.6, 14.6, '#e8a457');
      for (let i = -2; i <= 2; i++) { const a = P(i * .3, 5 + Math.abs(i) * .4), c = P(i * .3, 5.7 + Math.abs(i) * .4); poly(x, [[a[0] - 9, a[1]], [a[0] + 9, a[1]], [c[0], c[1]]], '#b8593a'); }
      { const a = P(-1.28, 14.6), c = P(1.28, 14.6); box(x, a[0] - 14, 92, c[0] - a[0] + 28, 44, '#e6222e'); say(x, 'SPLAT LANES', 500, 115, 25, '#fff', null); x.fillStyle = '#24103f'; x.fillRect(a[0], 136, c[0] - a[0], a[1] - 136); q(-1, 1, 13.9, 14.6, '#c98544'); }
      // aim
      if (this.aim) { const a = this.aim; x.strokeStyle = '#fff'; x.lineWidth = 7; x.setLineDash([16, 14]); x.lineDashOffset = -st.t * 60; x.beginPath(); const A = P(a.x, .4), B = P(clamp(a.x + a.a * 1, -1.2, 1.2), 11); x.moveTo(A[0], A[1]); if (a.show) x.lineTo(B[0], B[1]); x.stroke(); x.setLineDash([]); if (a.show) oval(x, B[0], B[1], 12, 8, '#ff4f5e'); }
      this.step(dt, st);
      const things = this.pins.filter(p => !p.gone).map(p => [p.d, () => this.drawPin(x, p)]);
      if (this.ball) things.push([this.ball.d, () => { const bl = this.ball, [bx, by, s] = P(bl.x, Math.max(-.3, bl.d)), r = 66 * s; oval(x, bx, by + 4 * s, r * 1.05, r * .3, 'rgba(45,27,78,.35)'); if (bl.pic) return put(x, bl.pic, bx, by - r, r * 2.3, bl.d * 2); oval(x, bx, by - r, r, r, E.cur.color); oval(x, bx - r * .35, by - r * 1.4, r * .28, r * .18, 'rgba(255,255,255,.6)'); const w = bl.d * 3; for (const [hx, hy] of [[0, -.2], [.25, .05], [-.2, .12]]) { const yy = Math.sin(w) * .5 + hy; if (Math.cos(w) > -.1) oval(x, bx + hx * r, by - r + yy * r, r * .1, r * .13, '#111111'); } }]);
      things.sort((a, b2) => b2[0] - a[0]).forEach(t => t[1]());
    });
  },
  BALLS: [{ pic: '🎳', n: 'Bowling ball', wob: .12 }, { pic: '🍉', n: 'Watermelon', wob: .34, big: .4 }, { pic: '🧀', n: 'Curvy cheese', wob: .16, curve: .5, big: .33 }],
  rack() { this.pins = []; for (let r = 0; r < 4; r++) for (let i = 0; i <= r; i++) this.pins.push({ x: (i - r / 2) * .46, d: 11 + r * .62, vx: 0, vd: 0, down: 0, rot: 0 }); },
  step(dt, st) {
    const b = this.ball; if (!b || !b.roll) return;
    for (let n = 0; n < 4; n++) { const h = dt / 4; b.d += b.v * h; b.vx += (b.curve || 0) * h; b.x += b.vx * h; if (Math.abs(b.x) > 1.02 && !b.gutter) { b.gutter = true; b.vx = 0; b.x = Math.sign(b.x) * 1.14; sfx.rim(); }
      const hit = (p, nx, nd, pow) => { p.down = .001; const l = Math.hypot(nx, nd) || 1; p.vx = nx / l * pow + rnd(-.4, .4); p.vd = Math.abs(nd / l * pow) * .8 + rnd(.3, 1); p.spin = (p.vx > 0 ? 1 : -1) * rnd(4, 9); if (st.t - (this.lastHit || 0) > .05) { sfx.crash(); st.shake = 7; this.lastHit = st.t; } };
      if (!b.gutter) for (const p of this.pins) if (!p.down && Math.hypot(p.x - b.x, (p.d - b.d) * .7) < (b.big || .29)) { hit(p, p.x - b.x, p.d - b.d, 4.2); b.vx -= (p.x - b.x) * .7; }
      for (const p of this.pins) if (p.down && p.down < .55) { p.x += p.vx * h; p.d += p.vd * h; p.vx *= 1 - 1.6 * h; for (const q of this.pins) if (!q.down && Math.hypot(q.x - p.x, (q.d - p.d) * .75) < .225) { hit(q, q.x - p.x, q.d - p.d, Math.hypot(p.vx, p.vd) * .8); p.vx *= .6; } } }
    for (const p of this.pins) if (p.down) { p.down += dt; p.rot = clamp(p.rot + (p.spin || 5) * dt, -1.6, 1.6); }
  },
  drawPin(x, p) { const [a, b, s] = this.P(p.x, p.d), k = s * 1.5; if (p.down > 1.5) return; x.save(); x.globalAlpha = p.down ? clamp(2.4 - p.down * 1.6, 0, 1) : 1; if (!p.down) oval(x, a, b, 26 * k, 7 * k, 'rgba(45,27,78,.3)'); x.translate(a, b - (p.down ? Math.sin(Math.min(1, p.down * 1.6) * Math.PI) * 46 : 0)); x.rotate(p.rot); x.scale(k, k);
    x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-14, 0); x.bezierCurveTo(-32, -45, -16, -62, -11, -78); x.bezierCurveTo(-22, -112, 22, -112, 11, -78); x.bezierCurveTo(16, -62, 32, -45, 14, 0); x.closePath(); x.fill(); x.fillStyle = 'rgba(123,63,196,.18)'; x.beginPath(); x.moveTo(5, 0); x.bezierCurveTo(18, -45, 8, -62, 5, -100); x.bezierCurveTo(20, -104, 16, -86, 11, -78); x.bezierCurveTo(16, -62, 32, -45, 14, 0); x.fill();
    x.fillStyle = '#ff4f5e'; x.fillRect(-11, -76, 22, 5); x.fillRect(-13, -66, 26, 5); oval(x, -5, -90, 2.4, 3.4, '#111111'); oval(x, 5, -90, 2.4, 3.4, '#111111'); if (p.down) oval(x, 0, -82, 3, 3.6, '#111111'); x.restore(); },
  async turn(t, E) {
    const st = this.st, P2 = this.P; this.rack(); let first = 0;
    for (let n = 0; n < 2; n++) {
      const b = this.ball = { x: 0, d: 0, v: 0, vx: 0 }, a = this.aim = { x: 0, a: 0, show: false }; let t0 = st.t, phase = 1;
      const mv = () => { if (!st.live || !phase) return; if (phase === 1) b.x = a.x = swing(st, t0, 3.4) * .8; else a.a = swing(st, t0, 2.6) * .95; requestAnimationFrame(mv); }; mv();
      if (S.virtual) { phase = 0; a.x = 0; this.aim = null;
        if (!n) this.kind = this.BALLS[await st.choose('Say a number: which ball?', this.BALLS.map((q, i) => ({ x: 300 + i * 200, y: 322, pic: q.pic, n: q.n })))];
        const k = this.kind; b.pic = k.pic === '🎳' ? null : k.pic; b.big = k.big; const go = await st.choose(n ? 'Second ball! Say a number to aim' : 'Say a number: where do we aim?', [-.64, -.32, 0, .32, .64].map(v => { const q = P2(v, 7); return { x: q[0] + v * 160, y: q[1] + 26, to: P2(v, 10).slice(0, 2), v }; }));
        a.a = (go - 2) * .32 + rnd(-k.wob, k.wob); b.curve = k.curve ? pick([-1, 1]) * k.curve : 0; a.a -= b.curve * .75;
      } else {
      await st.tap(n ? 'Second ball! Tap to stop it' : 'Tap to stop the ball'); sfx.tap(); phase = 2; a.show = true; t0 = st.t;
      await st.tap('Tap to aim'); }
      phase = 0; this.aim = null; sfx.vroom(); b.roll = true; b.v = 9; b.vx = a.a * 9 / 11;
      await st.run(2.7); const down = this.pins.filter(p => p.down).length, got = down - first;
      this.ball = null; this.pins.forEach(p => p.gone = !!p.down);
      if (b.gutter && !got) { st.pop('Gutter ball!', 500, 330); sfx.sad(); await st.run(.9); }
      if (down === 10) { const strike = n === 0; confetti(120); sfx.big(); st.pop(strike ? 'STRIKE!' : 'SPARE!', 500, 320, 110); await st.run(1); await E.give(t, got + (strike ? 6 : 3), strike ? 'Strike!' : 'Spare!'); break; }
      if (got) await E.give(t, got, got === 1 ? '1 pin' : got + ' pins'); first = down;
    }
    this.ball = null; this.rack();
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= BASKETBALL ================= */
{ id: 'hoops', name: 'Hoop Heroes', blurb: 'Pick your shot: easy, hard or crazy', sky: ['#ff9a3d', '#ff5a4f'], floor: '#b3512f',
  art: [['🏀', 56, 34, 40, 14], ['🦁', 26, 66, 42], ['🗑️', 82, 72, 28], ['🔥', 74, 18, 18, 30]],
  SPOTS: [{ x: 600, pts: 2, z: .42, n: 'Easy' }, { x: 390, pts: 3, z: .28, n: 'Hard' }, { x: 150, pts: 6, z: .15, n: 'Crazy' }],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.net = 0; this.ball = null; this.spot = null;
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 430, '#ff8a3d', '#ffc26b'); x.fillRect(0, 0, W, H); dots(x);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 17; i++) { const bob = Math.max(0, Math.sin(st.t * 5 + i * 1.7 + r)) * (this.cheer ? 16 : 3); oval(x, 30 + i * 60 + (r % 2) * 30, 215 + r * 62 - bob, 25, 27, ['#e8743b', '#db6034', '#cc4e30'][r]); if (r < 2) { oval(x, 22 + i * 60 + (r % 2) * 30, 210 + r * 62 - bob, 3, 4, '#7a2a23'); oval(x, 38 + i * 60 + (r % 2) * 30, 210 + r * 62 - bob, 3, 4, '#7a2a23'); } }
      x.fillStyle = '#a63f2c'; x.fillRect(0, 372, W, 40); say(x, 'GO  TEAM  GO', 330, 393, 24, '#ffd98a', null);
      x.fillStyle = grad(x, 412, 600, '#d98a4a', '#b9652f'); x.fillRect(0, 412, W, 188); x.strokeStyle = 'rgba(255,240,214,.8)'; x.lineWidth = 6; x.beginPath(); x.ellipse(850, 530, 320, 74, 0, Math.PI * .5, Math.PI * 1.5); x.stroke();
      // hoop
      rr(x, 905, 190, 18, 340, 6, '#5a3550'); poly(x, [[860, 212], [915, 230], [915, 250], [860, 236]], '#5a3550'); rr(x, 848, 96, 18, 160, 6, '#fff'); x.fillStyle = '#ff4f5e'; x.fillRect(848, 160, 8, 56);
      this.SPOTS.forEach((s, i) => { const on = this.choosing || this.spot === s; oval(x, s.x, 540, 62, 18, on ? E.cur.color : 'rgba(255,240,214,.35)'); if (this.choosing) { const bob = Math.sin(st.t * 5 + i) * 6; box(x, s.x - 66, 396 + bob, 132, 104, '#fff'); say(x, S.virtual ? `${3 - i}: ${s.n}` : s.n, s.x, 422 + bob, 28, E.cur.color, null); say(x, s.pts + ' pts', s.x, 466 + bob, 36, '#111111', null); } });
      const sx = this.spot ? this.spot.x : 60; if (!this.choosing) put(x, E.cur.pic, sx, 478 - (this.jump || 0), 124);
      this.meter(x, st);
      const front = () => { this.net = Math.max(0, this.net - dt * 2); const s = Math.sin(this.net * 12) * this.net * 12; x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 5; i++) { const a = 772 + i * 15, c = 786 + i * 9.5 + s; x.moveTo(a, 236); x.lineTo(c, 300 + this.net * 12); } for (let j = 1; j < 4; j++) { x.moveTo(772 + j * 4 + s * j / 4, 236 + j * 17); x.lineTo(847 - j * 5 + s * j / 4, 236 + j * 17); } x.stroke(); x.strokeStyle = '#ff4f5e'; x.lineWidth = 9; x.beginPath(); x.ellipse(810, 236, 40, 9, 0, 0, Math.PI); x.stroke(); };
      x.strokeStyle = '#d13a49'; x.lineWidth = 7; x.beginPath(); x.ellipse(810, 236, 40, 9, 0, Math.PI, TAU); x.stroke();
      const bl = this.ball; if (bl && !bl.front) put(x, '🏀', bl.x, bl.y, 62, bl.r); front(); if (bl && bl.front) put(x, '🏀', bl.x, bl.y, 62, bl.r);
    });
  },
  meter(x, st) { const m = this.m; if (!m) return; const v = m.stop ?? (m.v = swing(st, m.t0, 2.2)), L = 250, w = 500, y = 556; rr(x, L - 8, y - 8, w + 16, 46, 23, '#111111'); rr(x, L, y, w, 30, 15, '#ff4f5e'); const z = this.spot.z; rr(x, 500 - w / 2 * z * 1.5, y, w * z * 1.5, 30, 0, '#ffe066'); x.fillStyle = '#2fc27d'; x.fillRect(500 - w / 2 * z, y, w * z, 30); x.fillStyle = '#fff'; x.fillRect(500 - w / 2 * z * .3, y, w * z * .3, 30); rr(x, 500 + v * w / 2 - 7, y - 14, 14, 58, 7, '#111111'); rr(x, 500 + v * w / 2 - 4, y - 11, 8, 52, 4, '#fff'); },
  async turn(t, E) {
    const st = this.st;
    for (let n = 0; n < 2; n++) {
      this.ball = null; this.choosing = true; let key = null;
      const near = px => this.SPOTS.reduce((a, s) => Math.abs(s.x - px) < Math.abs(a.x - px) ? s : a);
      const [px] = await st.tap(S.virtual ? (n ? 'Shot 2! Say 1, 2 or 3' : 'Where from? Say 1, 2 or 3') : n ? 'Shot 2! Where from?' : 'Where will you shoot from?', { at: () => [600, 450], test: (a, b) => b > 380 && a < 740, keys: e => { const s = this.SPOTS[3 - e.key]; if (s) { const w = st.waiting; st.waiting = null; w.res([s.x, 0]); } } });
      const s = this.spot = near(px); this.choosing = false; sfx.tap(); this.ball = { x: s.x + 34, y: 430, r: 0, front: true }; let v;
      if (S.virtual) { const styles = shuffle([['👵', 'Granny shot'], ['🙈', 'Eyes closed'], ['🦘', 'Kangaroo hop'], ['🕺', 'Disco throw'], ['🥷', 'Ninja flick'], ['🐸', 'Frog leap']]).slice(0, 3), luck = shuffle([.15, 0, -.15]); const c = await st.choose('How will you throw it? Say a number', styles.map(([pic, n], i) => ({ x: 240 + i * 200, y: 200, pic, n }))); const r = Math.random(), ok = [.85, .62, .4][this.SPOTS.indexOf(s)] + luck[c]; v = (r < ok ? rnd(0, r < ok * .3 ? s.z * .28 : s.z * .95) : rnd(Math.min(.95, s.z * 1.6), 1)) * pick([-1, 1]); }
      else { this.m = { t0: st.t }; await st.run(.25); await st.tap('Tap in the green!'); v = this.m.stop = this.m.v; }
      const e = Math.abs(v), bl = this.ball; sfx.whoosh();
      const swish = e < s.z * .3, made = e < s.z || (e < s.z * 1.5 && Math.random() < .5), tx = 810 + (made ? (swish ? 0 : v * 14) : (v > 0 ? 38 : -44)), x0 = bl.x, y0 = bl.y, top = 40;
      const T = .95, vy0 = -2 * (Math.sqrt((y0 - top) * 1) * (Math.sqrt(y0 - top) + Math.sqrt(226 - top))), g = 2 * Math.pow(Math.sqrt(y0 - top) + Math.sqrt(226 - top), 2);
      bl.front = true; st.run(.35, p => this.jump = Math.sin(p * Math.PI) * 60);
      await st.run(T, p => { bl.x = lerp(x0, tx, p); bl.y = y0 + vy0 * p + g * p * p / 2; bl.r += .12; });
      this.m = null;
      if (made) { bl.front = false; this.net = 1; swish ? sfx.swish() : (sfx.rim(), sfx.swish()); this.cheer = true; const x1 = bl.x; await st.run(.4, p => { bl.x = lerp(x1, 810, p); bl.y = 226 + p * 120; }); st.puff(810, 300, 26, ['#ffe066', '#fff', t.color]); st.pop(swish ? 'SWISH!' : pick(['Boom!', 'Buckets!', 'Yes!']), 640, 200, 80); st.run(.5, p => bl.y = 346 + 180 * p * p); await E.give(t, s.pts + (swish ? 2 : 0), swish ? 'Swish!' : 'In!'); this.cheer = false; }
      else { sfx.rim(); st.shake = 5; const dir = v > 0 ? -1 : -1.6, x1 = bl.x; st.pop(pick(['Boing!', 'So close!', 'Clank!', 'Oh noodles!']), 620, 180, 60); await st.run(1, p => { bl.x = x1 + dir * 170 * p; bl.y = 226 - 260 * p + 560 * p * p; bl.r -= .1; }); sfx.boing(); await st.run(.4); }
    }
    this.spot = null; this.ball = null;
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= VOLLEYBALL ================= */
{ id: 'volley', name: 'Beach Volley Bash', blurb: 'Spike it past the sneaky crab', sky: ['#35b9e9', '#a6ecf2'], floor: '#f6d27a',
  art: [['🏐', 52, 28, 32, 10], ['🐼', 22, 68, 38], ['🦀', 78, 74, 36], ['🌴', 90, 36, 32]],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.crab = { x: 700, hop: 0 }; this.ZONES = [[470, 600, 2, '#fff1b8'], [600, 720, 3, '#ffdf8a'], [720, 830, 4, '#ffc56e'], [830, 905, 7, '#ff9f6e']];
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 300, '#29a9e0', '#b5f0f2'); x.fillRect(0, 0, W, H); dots(x); oval(x, 830, 110, 58, 58, '#fff2a8'); oval(x, 830, 110, 44, 44, '#ffd84a');
      for (const [cx, cy, k] of [[170, 120, 1], [500, 100, .7]]) { const o = Math.sin(st.t * .3 + cx) * 20; oval(x, cx + o, cy, 70 * k, 24 * k, '#fff'); oval(x, cx + 34 * k + o, cy - 18 * k, 38 * k, 28 * k, '#fff'); }
      x.fillStyle = '#1787c4'; x.fillRect(0, 290, W, 110); x.fillStyle = '#4cc3e6'; for (let i = 0; i < 12; i++) { x.beginPath(); x.ellipse((i * 100 + st.t * 14) % 1200 - 100, 325 + (i % 3) * 26, 46, 4, 0, 0, TAU); x.fill(); }
      put(x, '⛵', 300 + Math.sin(st.t * .2) * 40, 282, 70);
      x.fillStyle = grad(x, 380, 600, '#ffe09a', '#f1bf62'); x.fillRect(0, 380, W, 220); x.fillStyle = '#d7f5ef'; x.beginPath(); x.moveTo(0, 380); for (let i = 0; i <= 20; i++) x.lineTo(i * 50, 386 + Math.sin(i + st.t) * 5); x.lineTo(W, 372); x.lineTo(0, 372); x.fill();
      put(x, '🌴', 60, 312, 190); put(x, '⛱️', 955, 400, 120);
      const Y0 = 450, Y1 = 575, sk = 34; x.fillStyle = 'rgba(255,255,255,.35)'; poly(x, [[70 + sk, Y0], [432, Y0], [420, Y1], [70 - sk, Y1]], 'rgba(255,255,255,.32)');
      for (const [a, c, p, col] of this.ZONES) { const s = v => (v - 440) / 465 * sk; poly(x, [[a - s(a) * .5, Y0], [c - s(c) * .5, Y0], [c + s(c) * .5, Y1], [a + s(a) * .5, Y1]], col); say(x, p, (a + c) / 2, 556, 34, '#a34b2a', null); }
      if (this.mark != null) { const m = this.mark, bad = m < 470 || m > 905; oval(x, m, 512, 34, 13, bad ? '#111111' : '#ff4f5e'); oval(x, m, 512, 21, 8, '#fff'); oval(x, m, 512, 10, 4, bad ? '#111111' : '#ff4f5e'); }
      // net
      rr(x, 434, 288, 12, 290, 6, '#8a4b2f'); rr(x, 420, 296, 40, 12, 4, '#fff'); x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < 6; i++) { x.moveTo(424, 312 + i * 18); x.lineTo(456, 312 + i * 18); } for (let i = 0; i < 3; i++) { x.moveTo(424 + i * 16, 308); x.lineTo(424 + i * 16, 402); } x.stroke();
      const c = this.crab; if (S.virtual && !c.hold) c.x = 690 + Math.sin(st.t * 2) * 60; else if (!c.hold) c.x = 690 + Math.sin(st.t * 1.5 * SPEED()) * 165 + Math.sin(st.t * 2.7) * 25; c.hop = Math.max(0, c.hop - dt * 2.5);
      oval(x, c.x, 520, 46, 10, 'rgba(138,75,47,.3)'); put(x, '🦀', c.x, 482 - Math.sin(c.hop * Math.PI) * 60, 104, Math.sin(st.t * 9) * .07);
      oval(x, 250, 524, 52, 11, 'rgba(138,75,47,.3)'); put(x, E.cur.pic, 250, 462 - (this.jump || 0) - Math.abs(Math.sin(st.t * 3)) * 5, 128);
      const bl = this.ball; if (bl) { oval(x, bl.x, 524, 20, 6, 'rgba(138,75,47,.35)'); put(x, '🏐', bl.x, bl.y, 58, bl.r); }
    });
  },
  async fly(x1, y1, top, T) { const b = this.ball, x0 = b.x, y0 = b.y, u = Math.sqrt(y0 - top), v = Math.sqrt(y1 - top), g = 2 * (u + v) ** 2, vy = -2 * u * (u + v); await this.st.run(T, p => { b.x = lerp(x0, x1, p); b.y = y0 + vy * p + g * p * p / 2; b.r += .15; }); },
  async turn(t, E) {
    const st = this.st;
    for (let n = 0; n < 2; n++) {
      let rally = 0, go = true;
      while (go) {
        go = false; const b = this.ball = { x: 300, y: 400, r: 0 }; let on = true; const t0 = st.t, mv = () => { if (!on || !st.live) return; if (!S.virtual) this.mark = 685 + swing(st, t0, 2.8) * 262; b.y = 380 - Math.abs(Math.sin(st.t * 4)) * 50; requestAnimationFrame(mv); }; mv();
        if (S.virtual) { const c = this.crab, z = await st.choose(rally ? 'Hit it again! Say a number' : n ? 'Ball 2! Say a number to aim' : 'Say a number to aim. Fool the crab!', this.ZONES.map(q => ({ x: (q[0] + q[1]) / 2, y: 330, n: q[2] + ' pts', to: [(q[0] + q[1]) / 2, 520] }))), q = this.ZONES[z];
          this.mark = z === 3 && Math.random() < .15 ? 940 : rnd(q[0] + 22, q[1] - 22); const save = Math.random() < [.1, .2, .3, .4][z] && rally < 3, other = pick([0, 1, 2, 3].filter(i => i !== z)), x0 = c.x, x1 = save ? clamp(this.mark, 480, 890) : (this.ZONES[other][0] + this.ZONES[other][1]) / 2 + (other < z ? -20 : 20); c.hold = true; st.run(.8, p => { c.x = lerp(x0, x1, p); }); }
        else await st.tap(rally ? 'Hit it again!' : n ? 'Ball 2! Tap to spike' : 'Tap to spike, dodge the crab'); on = false; const m = this.mark; sfx.boing(); st.run(.35, p => this.jump = Math.sin(p * Math.PI) * 90);
        if (m < 470) { await this.fly(432, 340, 200, .5); st.shake = 5; st.pop('Net!', 430, 230, 70); sfx.sad(); await this.fly(385, 512, 320, .5); await st.run(.5); }
        else { await this.fly(m, 505, 110, .95); const c = this.crab;
          if (S.virtual) setTimeout(() => { if (!go) c.hold = false; }, 700);
          if (m > 905) { sfx.sad(); st.puff(m, 510, 14, '#f6d27a'); st.pop('Out!', 880, 330, 70); await st.run(.9); }
          else if (Math.abs(c.x - m) < (S.virtual ? 30 : 48) && rally < 3) { c.hold = true; c.hop = 1; rally++; sfx.pop(); st.pop(pick(['Crab save!', 'Pinch!', 'Snip snap!']), c.x, 350, 60); E.add(t, t.mult); toast(`${one('🦀')} Rally! <b>+${t.mult}</b>`); await this.fly(300, 420, 120, 1); c.hold = false; go = true; }
          else { const z = this.ZONES.find(z => m >= z[0] && m <= z[1]) || this.ZONES[3]; sfx.splat(); st.shake = 9; st.puff(m, 510, 26, ['#f6d27a', '#fff1b8', '#ffc56e'], 280); st.pop(z[2] === 7 ? 'WOW! +7' : '+' + z[2], m, 380, 76); await E.give(t, z[2], z[2] === 7 ? 'Corner spike!' : 'Point!'); } }
        this.mark = null;
      }
    }
    this.ball = null;
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= BATTLESHIP ================= */
{ id: 'ships', name: 'Silly Ship Sinkers', blurb: 'Hunt the hidden ships of the sea', sky: ['#1577c9', '#2ec4c6'], floor: '#0d5aa7',
  art: [['🏴‍☠️', 26, 28, 26, -10], ['🚢', 54, 52, 56], ['💥', 80, 34, 28], ['🐙', 20, 74, 28]],
  SHIPS: [['🧦', 'S.S. Stinky Sock'], ['🍌', 'Banana Boat'], ['🦆', 'Quacky Cruiser'], ['🍕', 'Pepperoni Pirate'], ['🐙', 'Tentacle Tugboat'], ['🧀', 'Cheesy Clipper']],
  MISS: [['💦', 0], ['💦', 0], ['💦', 0], ['🐟', 0], ['👢', 1], ['🪼', 0], ['🦆', 1], ['🐚', 1], ['🦀', 0], ['💩', 0]],
  setup(b) {
    const n = this.n = LEN(6, 7, 8), sizes = LEN([4, 3, 2], [4, 3, 3, 2], [5, 4, 3, 3, 2]), kinds = shuffle(this.SHIPS); this.grid = Array(n * n).fill(null); this.shot = {}; this.gifts = new Set();
    this.ships = sizes.map((len, k) => { for (;;) { const h = Math.random() < .5, r = Math.floor(rnd(0, h ? n : n - len + 1)), c = Math.floor(rnd(0, h ? n - len + 1 : n)), cells = [...Array(len)].map((_, i) => h ? r * n + c + i : (r + i) * n + c); if (cells.every(i => this.grid[i] == null)) { cells.forEach(i => this.grid[i] = k); return { cells, hits: 0, pic: kinds[k][0], name: kinds[k][1] }; } } });
    while (this.gifts.size < 3 && S.pranks !== 'off') { const i = Math.floor(rnd(0, n * n)); if (this.grid[i] == null) this.gifts.add(i); }
    b.innerHTML = `<div class="sea"><div class="cells" style="--n:${n}">${this.grid.map((_, i) => `<button data-i="${i}" aria-label="Square ${String.fromCharCode(65 + i % n)}${Math.floor(i / n) + 1}"><small>${String.fromCharCode(65 + i % n)}${Math.floor(i / n) + 1}</small></button>`).join('')}</div><div class="fleet"><p id="seaHint"></p><h3>Hidden ships</h3><div id="fleet"></div></div></div>`; this.b = b; this.fleet();
    b.onclick = e => { const c = e.target.closest('[data-i]'); if (c && this.wait && !c.classList.contains('hit')) { const w = this.wait; this.wait = null; w(+c.dataset.i); } };
  },
  fleet() { this.b.querySelector('#fleet').innerHTML = this.ships.map(s => { const sunk = s.hits === s.cells.length; return `<div class="ship${sunk ? ' sunk' : ''}"><span>${s.cells.map((_, i) => `<i>${sunk ? one(s.pic) : ''}</i>`).join('')}</span><small>${sunk ? s.name : s.cells.length + ' squares'}</small></div>`; }).join(''); },
  async turn(t, E) {
    for (let k = 0; k < 2 && !this.over(); k++) {
      this.b.querySelector('#seaHint').innerHTML = `${one(t.pic)} ${esc(t.name)}: ${S.virtual ? 'say a letter and a number!' : 'pick a square!'} <b>${2 - k} ${k ? 'shot' : 'shots'} left</b>`; this.b.firstChild.style.setProperty('--c', t.color); this.b.firstChild.classList.add('go');
      const i = await new Promise(r => this.wait = r); this.b.firstChild.classList.remove('go'); const c = this.b.querySelector(`[data-i="${i}"]`); c.classList.add('hit'); sfx.whoosh(); await wait(300); const g = this.grid[i];
      if (g != null) { const s = this.ships[g]; s.hits++; c.innerHTML = one('💥', 'pop'); c.classList.add('boom'); sfx.boom(); const sunk = s.hits === s.cells.length;
        if (sunk) { s.cells.forEach((q, j) => setTimeout(() => { const d = this.b.querySelector(`[data-i="${q}"]`); if (d) { d.classList.add('sunk'); d.innerHTML = one(s.pic, 'pop'); } }, 150 * j)); this.fleet(); confetti(70); await E.give(t, 7, `You sank the ${s.name}!`); } else await E.give(t, 3, 'Hit!'); }
      else if (this.gifts.has(i)) { c.innerHTML = one('🎁', 'pop'); sfx.good(); await wait(500); await mystery(t, undefined, false); }
      else { const [p, pts] = pick(this.MISS); c.innerHTML = one(p, 'pop'); c.classList.add('miss'); sfx.splash(); if (pts) await E.give(t, pts, 'You found treasure!'); else { toast('Splash! Nothing there'); await wait(900); } }
    }
    const h = this.b.querySelector('#seaHint'); if (h) h.textContent = '';
  }, over() { return this.ships.every(s => s.hits === s.cells.length); }, stop() { this.b.onclick = null; } },

/* ================= RACE ================= */
{ id: 'race', name: 'Banana Kart Race', blurb: 'Hit the gas, dodge the peels', sky: ['#27b36a', '#9be36b'], floor: '#4c4a63',
  art: [['🏎️', 48, 56, 60], ['🍌', 16, 80, 16, 20], ['🏁', 84, 26, 28, 8], ['💨', 84, 66, 18]],
  setup(b, E) {
    this.me = E; const N = this.cap = LEN(20, 30, 40); this.tiles = {}; const kinds = S.pranks === 'wild' ? ['boost', 'peel', 'box'] : S.pranks === 'nice' ? ['boost', 'box', 'boost'] : ['boost'];
    for (let i = 3; i < N - 1; i += Math.random() < .5 ? 3 : 4) this.tiles[i] = kinds[(i * 7 + Math.floor(rnd(0, 3))) % kinds.length];
    const n = E.teams.length, top = 150, bot = 450, lh = Math.min(100, (bot - top) / n), y0 = (top + bot) / 2 - lh * n / 2; const X = v => 70 + v * 850 / N; this.X = X; this.car = t => [X(t.shown), y0 + lh * (E.teams.indexOf(t) + .5)];
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 120, '#5ccdf2', '#c9f3f4'); x.fillRect(0, 0, W, 130); dots(x, 130); for (let i = 0; i < 6; i++) oval(x, i * 210, 128, 150, 52 + (i % 3) * 14, i % 2 ? '#6fd07a' : '#4fbf6d'); x.fillStyle = '#3eb35f'; x.fillRect(0, 118, W, 482);
      for (const [px, py, s] of [[90, 92, 80], [390, 84, 90], [660, 92, 76], [930, 86, 90]]) put(x, '🌳', px, py, s);
      E.teams.length < 6 && put(x, '🐄', 540, 108, 46);
      const Y = y0 - 12, hh = lh * n + 24; x.fillStyle = '#4c4a63'; x.fillRect(0, Y, W, hh); for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? '#fff' : '#ff4f5e'; x.fillRect(i * 40, Y - 10, 40, 10); x.fillRect(i * 40, Y + hh, 40, 10); }
      x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 4; x.setLineDash([22, 18]); for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(0, y0 + lh * i); x.lineTo(W, y0 + lh * i); x.stroke(); } x.setLineDash([]);
      const sq = Math.min(12, hh / 8); for (let r = 0; r * sq < hh; r++) for (let c = 0; c < 3; c++) { x.fillStyle = (r + c) % 2 ? '#fff' : '#111111'; x.fillRect(X(N) + c * sq, Y + r * sq, sq, Math.min(sq, hh - r * sq)); }
      const s = Math.min(lh * .7, 850 / N * 1.5, 46); for (const [i, k] of Object.entries(this.tiles)) for (let j = 0; j < n; j++) put(x, { boost: '⚡', peel: '🍌', box: '🎁' }[k], X(+i), y0 + lh * (j + .5), s);
      E.teams.forEach((t, i) => { const d = t.score - t.shown; t.shown = Math.abs(d) < .02 ? t.score : t.shown + Math.sign(d) * Math.min(Math.abs(d), dt * Math.max(5, Math.abs(d) * 1.6)); const moving = d > .05, cy = y0 + lh * (i + .5), cx = X(t.shown), k = Math.min(lh / 74, 1.15); if (moving && Math.random() < .5) st.puff(cx - 40 * k, cy + 14 * k, 1, '#ddd', 60, 0); this.kart(x, cx, cy + (moving ? rnd(-1.5, 1.5) : 0), k, t, d < -.05 ? st.t * 14 : 0, st); });
      // gas dial
      const g = this.dial; if (g) { const cx = 500, cy = 590; oval(x, cx, cy, 150, 150, '#111111'); const Z = this.Z; Z.forEach((z, i) => { x.fillStyle = ['#ffe066', '#ff9d3b', '#ff7a4f', '#2fc27d', '#fff', '#2fc27d', '#ff7a4f', '#ff9d3b', '#ffe066'][i]; x.beginPath(); const a = Math.PI + z.a * Math.PI, c = Math.PI + z.b * Math.PI; x.arc(cx, cy, 138, a, c); x.arc(cx, cy, 66, c, a, true); x.fill(); const m = (a + c) / 2; say(x, z.p, cx + Math.cos(m) * 103, cy + Math.sin(m) * 103, 26, '#111111', null); });
        g.v = g.stop ?? (swing(st, g.t0, 2.3) + 1) / 2; const a = Math.PI + g.v * Math.PI; x.strokeStyle = '#111111'; x.lineWidth = 14; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * 128, cy + Math.sin(a) * 128); x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = 7; x.stroke(); oval(x, cx, cy, 26, 26, E.cur.color); }
    });
    const w = [.17, .13, .1, .07, .06, .07, .1, .13, .17], p = [1, 2, 3, 5, 8, 5, 3, 2, 1]; let a = 0; this.Z = w.map((q, i) => ({ a, b: a += q, p: p[i] }));
  },
  kart(x, cx, cy, k, t, spin, st) { x.save(); x.translate(cx, cy); x.rotate(spin); x.scale(k, k); oval(x, 0, 27, 48, 7, 'rgba(0,0,0,.25)'); put(x, t.pic, -6, -14, 46); x.fillStyle = t.color; x.beginPath(); x.moveTo(-46, 20); x.lineTo(-46, -2); x.quadraticCurveTo(-40, -6, -30, 4); x.lineTo(16, 4); x.quadraticCurveTo(44, 4, 50, 20); x.closePath(); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(-28, 7, 44, 5); rr(x, -52, -10, 10, 14, 3, '#111111'); for (const w of [-28, 28]) { oval(x, w, 20, 12, 12, '#24163b'); oval(x, w, 20, 5, 5, '#fff'); x.save(); x.translate(w, 20); x.rotate(t.shown * 3); x.fillStyle = '#24163b'; x.fillRect(-1, -5, 2, 10); x.restore(); } x.restore(); },
  async settle(t) { while (this.st.live && Math.abs(t.shown - t.score) > .02) await wait(60); },
  async turn(t, E) {
    const st = this.st, me = E; await this.settle(t); let z;
    if (S.virtual) { const fuel = shuffle([['🌶️', 'Hot sauce'], ['🥤', 'Fizzy soda'], ['🫘', 'Beans'], ['🧀', 'Stinky cheese'], ['🍩', 'Donuts'], ['🦄', 'Unicorn'], ['🍌', 'Bananas'], ['🥒', 'Pickles']]).slice(0, 3), v = shuffle([pick([1, 2]), pick([3, 4]), pick([5, 6, 8])]); const c = await st.choose('Pick a silly fuel! Say 1, 2 or 3', fuel.map(([pic, n], i) => ({ x: 300 + i * 200, y: 490, pic, n }))); z = { p: v[c] }; v.forEach((p, i) => st.pop(i === c ? p + '!' : p, 300 + i * 200, 540, i === c ? 100 : 46, i === c ? '#ffe066' : '#fff')); sfx.vroom(); }
    else { this.dial = { t0: st.t }; await st.tap('Tap to hit the gas!'); const v = this.dial.stop = this.dial.v; z = this.Z.find(z => v >= z.a && v <= z.b) || this.Z[0]; sfx.vroom(); }
    if (z.p === 8) { st.pop('TURBO!', 500, 380, 90); confetti(60); }
    await E.give(t, z.p, z.p === 8 ? 'Turbo!' : 'Vroom!'); await this.settle(t); await alive(me); this.dial = null;
    const k = this.tiles[t.score]; const [cx, cy] = this.car(t); if (!k || this.over()) return;
    if (k === 'boost') { st.pop('Boost!', cx, cy - 40, 50); sfx.big(); await E.give(t, 2, 'Lightning boost!'); }
    if (k === 'peel') { sfx.slip(); st.pop('Whoops!', cx, cy - 40, 50); await st.run(.5); if (t.shield) prank(t, () => {}); else await E.give(t, -2, 'Banana peel!'); }
    if (k === 'box') await mystery(t);
    await this.settle(t);
  }, over() { return this.me.teams.some(t => t.score >= this.cap); }, stop() { this.st.stop(); } },

/* ================= MYSTERY TILES ================= */
{ id: 'tiles', name: 'Mystery Munchies', blurb: 'Open a tile: snack, prank or jackpot', sky: ['#ff5f7e', '#ff9a8b'], floor: '#d63a63', ownBoxes: true, noMult: true,
  art: [['🍩', 28, 34, 34, -12], ['🎁', 62, 48, 46, 6], ['🍌', 24, 74, 26, 10], ['💩', 88, 76, 20]],
  FOOD: { 1: ['🥦', 'One lonely broccoli'], 2: ['🥨', 'Twisty pretzel'], 3: ['🍪', 'Cookie time'], 4: ['🌮', 'Taco tornado'], 5: ['🍩', 'Dizzy donut'], 6: ['🍔', 'Burger blast'], 8: ['🍦', 'Mega ice cream'], 10: ['🎂', 'Jackpot cake'] },
  setup(b) {
    const n = this.n = LEN(12, 20, 30), pw = S.pranks === 'off' ? 0 : Math.round(n * .35), pts = [1, 2, 3, 4, 5, 6, 8, 10, 3, 4, 5, 2, 6];
    this.items = shuffle([...Array(n)].map((_, i) => i < pw ? 'power' : pts[(i - pw) % pts.length])); this.left = n; this.b = b;
    b.innerHTML = `<div class="tiles n${n}">${this.items.map((_, i) => `<button data-i="${i}" style="--c:${COLORS[(i * 5 + Math.floor(i / 6)) % 6]};--d:${i * 25}ms">${i + 1}</button>`).join('')}</div>`;
    b.onclick = e => { const c = e.target.closest('[data-i]'); if (c && this.wait && !c.disabled) { const w = this.wait; this.wait = null; w(c); } };
  },
  async turn(t, E) {
    const g = this.b.firstChild; g.classList.add('go'); toast(`${one(t.pic)} ${S.virtual ? 'Say a tile number!' : 'Pick a tile!'}`, 1800); const c = await new Promise(r => this.wait = r); g.classList.remove('go'); c.disabled = true; this.left--; const it = this.items[c.dataset.i]; c.classList.add('open'); sfx.pop(); await wait(250);
    if (it === 'power') { c.innerHTML = one('🎁', 'pop'); await wait(600); await mystery(t, undefined, false); c.innerHTML = one(POWERS.find(p => p.id === E.lastPower).pic); }
    else { const [p, name] = this.FOOD[it]; c.innerHTML = `${one(p, 'pop')}<b>+${it}</b>`; if (it === 10) confetti(120); await E.give(t, it, name + '!'); }
  }, over() { return !this.left; }, stop() { this.b.onclick = null; } },

/* ================= MONSTER ================= */
{ id: 'monster', name: 'Monster Pie Fight', blurb: 'Everyone together against one monster', sky: ['#4b2a8c', '#a24bd1'], floor: '#37206b', coop: true,
  art: [['👹', 56, 42, 52, -6], ['🥧', 22, 66, 32, -24], ['🐵', 82, 78, 28], ['⭐', 14, 20, 10]],
  LINES: ['Blargh! My eyebrows!', 'Is that… blueberry?', 'You can’t pie ME!', 'I just washed this fur!', 'Mmm. More cream, please.', 'My mom will hear about this!', 'That tickles!', 'Who taught you to throw?!'],
  setup(b, E) {
    this.me = E; this.hp = E.teams.length * LEN(24, 38, 55); this.col = pick([['#3fc380', '#2a9c6a'], ['#ff8a3d', '#dd6426'], ['#39a9f0', '#1f7fc9'], ['#f264a8', '#cc3f88']]); this.pies = []; this.shown = this.hp; this.line = 'I ate your homework! Ha ha!'; this.m = { x: 500, ow: 0 }; this.seed = [...Array(26)].map(() => [rnd(0, W), rnd(0, 330), rnd(1, 3)]);
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 420, '#2f1a66', '#a24bd1'); x.fillRect(0, 0, W, H); dots(x); for (const [a, c, r] of this.seed) oval(x, a, c, r, r, '#e9d2ff'); oval(x, 860, 120, 56, 56, '#ffe9a8'); oval(x, 842, 108, 48, 48, '#fff6d8');
      for (let i = 0; i < 9; i++) { const h = 90 + (i * 53) % 110; x.fillStyle = '#3d2280'; x.fillRect(i * 118 - 20, 420 - h, 96, h + 20); x.fillStyle = '#ffe066'; for (let j = 0; j < 4; j++) if ((i + j) % 3) x.fillRect(i * 118 + (j % 2) * 34, 440 - h + Math.floor(j / 2) * 36, 16, 18); }
      x.fillStyle = grad(x, 430, 600, '#563199', '#37206b'); x.fillRect(0, 430, W, 170);
      this.drawMonster(x, st, dt);
      this.shown += (Math.max(0, this.left(E)) - this.shown) * Math.min(1, dt * 5); rr(x, 200, 74, 600, 32, 16, '#111111'); rr(x, 206, 80, 588 * clamp(this.shown / this.hp, .02, 1), 20, 10, '#ff4f5e'); say(x, `Monster power: ${Math.max(0, this.left(E))}`, 500, 90, 20, '#fff', null);
      if (this.line) { x.font = '700 25px Lexend, sans-serif'; const w = x.measureText(this.line).width + 44, bx = clamp(this.m.x + 150, w / 2 + 12, W - w / 2 - 12); rr(x, bx - w / 2, 126, w, 50, 22, '#fff'); poly(x, [[bx - 40, 172], [bx - 12, 172], [bx - 48, 196]], '#fff'); x.fillStyle = '#111111'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(this.line, bx, 152); }
      E.teams.forEach((t, i) => { const px = 500 + (i - (E.teams.length - 1) / 2) * 120, on = t === E.cur; put(x, t.pic, px, 548 - (on ? 14 + Math.abs(Math.sin(st.t * 5)) * 14 : 0), on ? 104 : 78); });
      const p = this.pie; if (p) put(x, '🥧', p.x, p.y, p.s, p.r);
    });
  },
  left(E) { return this.hp - E.teams.reduce((a, t) => a + t.score, 0); },
  drawMonster(x, st, dt) {
    const m = this.m, dead = this.dead; if (S.virtual && !m.hold) m.x += (500 - m.x) * Math.min(1, dt * 4); else if (!m.hold) m.x = 500 + Math.sin(st.t * 1.1 * SPEED()) * 270 + Math.sin(st.t * 2.3 * SPEED()) * 50; m.ow = Math.max(0, m.ow - dt); const [c, d] = this.col, y = 310 + Math.sin(st.t * 4) * 6, sq = 1 + m.ow * .25 * Math.sin(st.t * 40);
    oval(x, m.x, 462, 130, 20, 'rgba(45,27,78,.4)'); x.save(); x.translate(m.x, y); x.scale(2 - sq, sq); if (dead) x.rotate(st.t * 8);
    for (const s of [-1, 1]) { x.strokeStyle = d; x.lineWidth = 30; x.lineCap = 'round'; x.beginPath(); x.moveTo(s * 95, 20); x.quadraticCurveTo(s * 165, 30 + Math.sin(st.t * 6 + s) * 24, s * 160, -50 + Math.sin(st.t * 6 + s) * 24); x.stroke(); oval(x, s * 50, 138, 38, 20, d); poly(x, [[s * 40, -118], [s * 82, -108], [s * 86, -176]], '#ffe9a8'); }
    x.fillStyle = c; x.beginPath(); x.moveTo(-118, 130); x.bezierCurveTo(-150, -40, -100, -140, 0, -140); x.bezierCurveTo(100, -140, 150, -40, 118, 130); for (let i = 0; i < 6; i++) x.quadraticCurveTo(118 - i * 39.3 - 19, i % 2 ? 122 : 156, 118 - (i + 1) * 39.3, 130); x.fill(); oval(x, 0, 78, 74, 56, 'rgba(255,255,255,.25)'); for (const [a, b, r] of [[-84, 20, 12], [-94, 56, 8], [86, 8, 13], [92, 44, 8]]) oval(x, a, b, r, r, d);
    const bl = st.t % 3.2 < .12; for (const [ex, r] of [[-44, 26], [44, 26], [0, 32]]) { const ey = ex ? -62 : -88; oval(x, ex, ey, r, bl ? 4 : r, '#fff'); if (!bl) { if (m.ow > 0) { x.strokeStyle = '#111111'; x.lineWidth = 6; x.beginPath(); x.moveTo(ex - 9, ey - 9); x.lineTo(ex + 9, ey + 9); x.moveTo(ex + 9, ey - 9); x.lineTo(ex - 9, ey + 9); x.stroke(); } else oval(x, ex + Math.sin(st.t) * 7, ey + 6, r * .42, r * .42, '#111111'); } }
    const o = 30 + Math.sin(st.t * 3) * 7; oval(x, 0, 14, 58, o, '#5a1230'); oval(x, 0, 14 + o * .5, 30, o * .42, '#ff7a94'); for (const tx of [-34, -10, 14, 36]) poly(x, [[tx - 10, 16 - o * .86], [tx + 10, 16 - o * .86], [tx, 34 - o * .8]], '#fff');
    for (const p of this.pies) { oval(x, p.x, p.y, p.r, p.r * .8, '#fff6d8'); oval(x, p.x + 6, p.y + 4, p.r * .5, p.r * .4, '#ff8fb1'); oval(x, p.x - p.r * .4, p.y + p.r * .8, 7, 14, '#fff6d8'); } x.restore();
  },
  async turn(t, E) {
    const st = this.st, m = this.m;
    for (let n = 0; n < 3 && !this.over(); n++) {
      const px = 500 + (E.teams.indexOf(t) - (E.teams.length - 1) / 2) * 120; let on = true; this.pie = { x: px, y: 470, s: 80, r: 0 }; const t0 = st.t, mv = () => { if (!on || !st.live) return; this.pie.y = 462 + Math.sin(st.t * 8) * 5; requestAnimationFrame(mv); }; mv();
      let ax, ay, pts = 0, dodge = 0;
      if (S.virtual) { const T = [['Eyes', 4, 500, 235, 200, 240, .2], ['Horns', 5, 560, 185, 800, 240, .35], ['Belly', 3, 500, 400, 200, 380, .05], ['Mouth', 6, 500, 324, 800, 380, .45]], q = T[await st.choose(n === 2 ? 'Last pie! Say a number' : `Pie ${n + 1}! Where do we throw it?`, T.map(q => ({ x: q[4], y: q[5], n: `${q[0]} ${q[1]}`, to: [q[2], q[3]] })))]; ax = q[2]; ay = q[3]; pts = q[1]; dodge = Math.random() < q[6] ? pick([-230, 230]) : 0; }
      else [ax, ay] = await st.tap(n === 2 ? 'Last pie! Tap the mouth!' : `Pie ${n + 1}! Tap the monster’s mouth`, { at: () => [500, 320], test: (a, b) => b > 110 }); on = false; sfx.whoosh(); const p = this.pie, x0 = p.x, y0 = p.y;
      await st.run(.38, q => { p.x = lerp(x0, ax, q); p.y = lerp(y0, ay, q) - Math.sin(q * Math.PI) * 60; p.s = 80 - q * 14; p.r += .25; if (dodge) { m.hold = true; m.x = 500 + dodge * Math.sin(q * Math.PI / 2); } }); this.pie = null;
      const dx = ax - m.x, dy = ay - 324; setTimeout(() => { if (!this.dead) m.hold = false; }, 500); const mouth = Math.hypot(dx / 1.1, dy) < 58, body = Math.abs(dx) < 140 && ay > 160 && ay < 460; st.puff(ax, ay, 22, ['#fff6d8', '#ff8fb1', '#e8a457'], 260); sfx.splat();
      if (mouth || body) { m.ow = .7; st.shake = 8; this.pies.push({ x: clamp(dx, -95, 95), y: clamp(ay - 310, -110, 110), r: rnd(20, 32) }); if (this.pies.length > 12) this.pies.shift(); this.line = pick(this.LINES); st.pop(mouth ? 'IN THE MOUTH!' : 'SPLAT!', m.x, 230, mouth ? 64 : 56); await E.give(t, pts || (mouth ? 6 : 3), mouth ? 'Yum!' : 'Splat!'); }
      else { this.line = pick(['Missed me! Neener neener!', 'Ha! Nice try!', 'That pie hit a window!']); await E.give(t, 1, 'Close! The crumbs got it:'); }
    }
    if (this.over()) { this.line = 'I’m full! You win!'; m.hold = true; this.dead = true; sfx.big(); confetti(200); const x0 = m.x; await st.run(2, p => { m.x = lerp(x0, 1300, p * p); }); }
  }, over() { return this.left(this.me) <= 0; }, stop() { this.st.stop(); } },
];

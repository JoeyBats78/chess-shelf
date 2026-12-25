// More games, on the same stage and turn system as games.js. Every choice is numbered, so they play the same in Virtual and In person.
const sayOr = tapText => (S.virtual ? 'Say a number' : 'Tap one') + (tapText ? ': ' + tapText : '');

GAMES.push(
/* ================= SOCCER ================= */
{ id: 'soccer', name: 'Goalie Goof-Up', blurb: 'Kick it past a very silly goalie', cats: ['Sports', 'Silly'], pan: ['⚽', 12],
  ZONES: [[265, 180, 5], [500, 165, 4], [735, 180, 5], [265, 325, 3], [735, 325, 3]], GOALIES: ['🦍', '🦥', '🐙', '🐔', '🐼', '🦖'],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.g = { x: 500, y: 335, r: 0, pic: pick(this.GOALIES) }; this.ball = null;
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 300, '#35b3ee', '#bdeafb'); x.fillRect(0, 0, W, 300);
      for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? '#45a83a' : '#56bb48'; x.fillRect(0, 300 + i * 34, W, 34); }
      x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 3; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(170 + i * 41.25, 100); x.lineTo(170 + i * 41.25, 410); x.stroke(); } for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(170, 100 + i * 38.7); x.lineTo(830, 100 + i * 38.7); x.stroke(); }
      x.lineJoin = 'miter'; for (const [w, c] of [[24, '#17403f'], [14, '#fff']]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(170, 414); x.lineTo(170, 100); x.lineTo(830, 100); x.lineTo(830, 414); x.stroke(); }
      const g = this.g; oval(x, g.x, 408, 60, 10, 'rgba(0,0,0,.25)'); put(x, g.pic, g.x, g.y + (g.r ? 0 : Math.sin(st.t * 5) * 7), 135, g.r);
      E.teams.forEach((t, i) => put(x, t.pic, i % 2 ? 905 + (i > 3 ? 45 : 0) : 95 - (i > 3 ? 45 : 0), 250 + Math.floor(i / 2) * 95 - Math.abs(Math.sin(st.t * 4 + i)) * (t === E.cur ? 16 : 4), 76));
      const q = this.ball; if (q) { oval(x, q.x, Math.max(q.y, 540) + 34, q.s * .4, 7, 'rgba(0,0,0,.2)'); put(x, '⚽', q.x, q.y, q.s, q.r); }
    });
  },
  async turn(t, E) {
    const st = this.st, g = this.g;
    for (let n = 0; n < 2; n++) {
      Object.assign(g, { x: 500, y: 335, r: 0, pic: pick(this.GOALIES.filter(p => p !== g.pic)) }); const b = this.ball = { x: 500, y: 530, s: 84, r: 0 };
      const z = this.ZONES[await st.choose(sayOr(n ? 'second kick!' : 'where do we kick?'), this.ZONES.map(q => ({ x: q[0], y: q[1], n: q[2] + ' pts' })))], save = Math.random() < (z[2] === 5 ? .4 : .28), d = save ? z : pick(this.ZONES.filter(q => q !== z));
      sfx.boing(); await st.run(.55, p => { b.x = lerp(500, z[0], p); b.y = lerp(530, z[1] + 20, p); b.s = lerp(84, 54, p); b.r += .3; g.x = lerp(500, d[0], p); g.y = lerp(335, d[1] + 20, p); g.r = (d[0] - 500) / 235 * p * 1.4 || p * TAU; });
      if (save) { sfx.pop(); st.shake = 7; st.pop(pick(['Saved!', 'Boop!', 'No way!']), 500, 260, 80); await st.run(.7, p => { b.x = lerp(z[0], z[0] < 500 ? 60 : 940, p); b.y = z[1] + p * 330; b.r += .2; }); await E.give(t, 1, 'Great kick!'); }
      else { sfx.big(); st.puff(z[0], z[1], 24, ['#fff', '#ffd166', '#ff8a1f'], 260); st.pop('GOAL!', 500, 270, 110); if (z[2] === 5) confetti(60); await E.give(t, z[2], z[2] === 5 ? 'Top corner!' : 'Goal!'); }
    }
    this.ball = null; Object.assign(g, { x: 500, y: 335, r: 0 });
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= MINI GOLF ================= */
{ id: 'golf', name: 'Wacky Mini Golf', blurb: 'Pick a crazy path to the hole', cats: ['Sports', 'Silly'], pan: ['⛳', 0],
  THINGS: [['🌋', 'Volcano', 'The volcano burped it out!'], ['🐊', 'Croc pond', 'The croc sneezed!'], ['🏰', 'Castle', 'The king kicked it!'], ['🐄', 'Cow field', 'A cow licked it!'], ['🍩', 'Donut tunnel', 'Sprinkles everywhere!'], ['🦆', 'Duck pond', 'The ducks passed it along!'], ['🐙', 'Octopus', 'Eight-arm throw!'], ['🚽', 'Toilet tube', 'FLUSH!'], ['🎪', 'Circus tent', 'A clown juggled it!']],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.ob = []; this.ball = null; this.deal();
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = '#7fd3f7'; x.fillRect(0, 0, W, H); poly(x, [[70, 600], [150, 82], [850, 82], [930, 600]], '#17403f'); poly(x, [[84, 600], [161, 91], [839, 91], [916, 600]], '#57bf57'); poly(x, [[120, 600], [190, 108], [810, 108], [880, 600]], '#6fd36b');
      x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 34; x.lineCap = 'round'; for (const o of this.ob) { x.beginPath(); x.moveTo(500, 545); x.quadraticCurveTo(o.x + (o.x - 500) * .9, 330, 500, 150); x.stroke(); }
      oval(x, 500, 150, 34, 15, '#17403f'); x.fillStyle = '#17403f'; x.fillRect(497, 76, 6, 74); poly(x, [[503, 78], [560, 93], [503, 110]], '#e6222e');
      E.teams.forEach((t, i) => put(x, t.pic, i % 2 ? 945 : 55, 180 + Math.floor(i / 2) * 120 - Math.abs(Math.sin(st.t * 4 + i)) * (t === E.cur ? 16 : 4), 74));
      const q = this.ball; if (q && !q.in) { oval(x, q.x, q.y + 4, 17, 8, 'rgba(0,0,0,.3)'); oval(x, q.x, q.y - q.h, 18, 18, '#17403f'); oval(x, q.x, q.y - q.h, 14, 14, '#fff'); }
    });
  },
  deal() { this.ob = shuffle(this.THINGS).slice(0, 3).map((o, i) => ({ o, x: 260 + i * 240 })); },
  async turn(t, E) {
    const st = this.st;
    for (let n = 0; n < 2; n++) {
      this.deal(); const b = this.ball = { x: 500, y: 545, h: 0 }, luck = shuffle([6, 3, pick([1, 2])]);
      const c = await st.choose(sayOr(n ? 'ball 2, which way?' : 'which way to the hole?'), this.ob.map(o => ({ x: o.x, y: 290, pic: o.o[0], n: o.o[1] }))), ob = this.ob[c], pts = luck[c], cx = ob.x + (ob.x - 500) * .9;
      this.ob = [ob]; const at = p => { b.x = (1 - p) ** 2 * 500 + 2 * p * (1 - p) * cx + p * p * 500; b.y = (1 - p) ** 2 * 545 + 2 * p * (1 - p) * 330 + p * p * 150; }; sfx.pop();
      await st.run(.6, p => at(p * .5)); sfx.boing(); st.puff(b.x, b.y, 14, ['#fff', '#ffd166', '#ff8fb1']); st.pop(ob.o[2], 500, 360, 58); await st.run(1.1, p => { b.h = Math.abs(Math.sin(p * 9)) * 40; });
      if (pts === 6) { await st.run(.7, p => { at(.5 + p * .5); b.h = 0; }); b.in = true; sfx.big(); confetti(70); st.puff(500, 150, 24, ['#ffd166', '#fff'], 260); st.pop('IN THE HOLE!', 500, 270, 90); await E.give(t, 6, 'Hole in one!'); }
      else { await st.run(.6, p => { at(.5 + p * (pts === 3 ? .4 : .14)); b.h = 0; }); await E.give(t, pts, pts === 3 ? 'So close!' : 'It rolled into the weeds!'); }
    }
    this.ball = null; this.deal();
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= FISHING ================= */
{ id: 'fishing', name: 'Gone Fishin’', blurb: 'Drop a hook. Shark or stinky boot?', cats: ['Adventure', 'Luck'], pan: ['🎣', 0],
  FISH: [['🐟', 'A fish', 2], ['🐟', 'A fish', 2], ['🐠', 'A fancy fish', 3], ['🐠', 'A fancy fish', 3], ['🐡', 'A grumpy puffer fish', 4], ['🦀', 'A crabby crab', 3], ['🦑', 'A squirmy squid', 5], ['🐙', 'An octopus', 5], ['🦞', 'A lobster', 4], ['👢', 'A stinky boot', 1], ['🧦', 'A soggy sock', 1], ['🚽', 'A toilet?!', 1], ['💎', 'A diamond', 7], ['🦈', 'A SHARK', 8], ['🐋', 'A WHOLE WHALE', 10]],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.boat = 500; this.line = 0; this.got = null; this.deal();
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 170, '#8edcfb', '#e6f8fd'); x.fillRect(0, 0, W, 180); put(x, '⛅', 150, 95, 90); x.fillStyle = grad(x, 170, 600, '#2ea3dd', '#0c3f7d'); x.fillRect(0, 172, W, 430);
      x.fillStyle = '#fff8'; for (let i = 0; i < 14; i++) oval(x, i * 80 + (st.t * 20) % 80 - 40, 174, 42, 7, '#bdeafb');
      put(x, '🪸', 70, 560, 90); put(x, '🪸', 930, 555, 100); put(x, '🐚', 500, 580, 44);
      this.spots.forEach((s, i) => { if (s.gone) return; const dx = Math.sin(st.t * .9 + i * 2) * 26, k = s.k; oval(x, s.x + dx, s.y, 74 * k, 36 * k, 'rgba(4,28,64,.72)'); poly(x, [[s.x + dx - 62 * k, s.y], [s.x + dx - 108 * k, s.y - 30 * k], [s.x + dx - 108 * k, s.y + 30 * k]], 'rgba(4,28,64,.72)'); });
      const by = 158 + Math.sin(st.t * 2) * 5, px = this.boat; put(x, E.cur.pic, px - 10, by - 58, 78); poly(x, [[px - 95, by - 24], [px + 85, by - 24], [px + 55, by + 24], [px - 65, by + 24]], '#17403f'); poly(x, [[px - 86, by - 18], [px + 76, by - 18], [px + 50, by + 18], [px - 61, by + 18]], E.cur.color);
      x.strokeStyle = '#17403f'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(px + 26, by - 38); x.lineTo(px + 95, by - 88); x.stroke(); const hy = lerp(by - 40, this.deep || 300, this.line); x.lineWidth = 3; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(px + 95, by - 88); x.lineTo(px + 95, hy); x.stroke(); if (this.got) put(x, this.got, px + 95, hy + 34, 112, Math.sin(st.t * 14) * .18); else put(x, '🪝', px + 95, hy + 14, 38);
    });
  },
  deal() { const f = shuffle(this.FISH); this.spots = [[190, 300], [500, 285], [810, 300], [190, 455], [500, 455], [810, 455]].map(([x, y], i) => ({ x, y, f: f[i], k: clamp(.6 + f[i][2] * .06 + rnd(-.25, .3), .55, 1.25) })); },
  async turn(t, E) {
    const st = this.st; this.deal();
    for (let n = 0; n < 2; n++) {
      const c = await st.choose(sayOr(n ? 'one more fish!' : 'where do we fish?'), this.spots.map(s => ({ x: s.x, y: s.y, no: s.gone }))), s = this.spots[c], b0 = this.boat; this.deep = s.y;
      await st.run(.6, p => { this.boat = lerp(b0, s.x - 95, p); }); sfx.splash(); await st.run(.7, p => { this.line = p; }); s.gone = true; this.got = s.f[0]; sfx.boing(); st.shake = 6; st.pop('Got one!', 500, 330, 60); await st.run(.5);
      await st.run(1, p => { this.line = 1 - p; }); const big = s.f[2] >= 7; if (big) { sfx.big(); confetti(90); st.pop(s.f[1] + '!', 500, 300, 88); } else if (s.f[2] === 1) sfx.sad(); await E.give(t, s.f[2], s.f[1] + '!'); this.got = null; this.line = 0;
    }
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= WHEEL ================= */
{ id: 'wheel', name: 'Wheel of Wacky', blurb: 'Give it a spin and hope!', cats: ['Luck', 'Silly'], pan: ['🎡', 0], ownBoxes: true,
  HOW: [['🐭', 'Tiny poke', 2], ['💪', 'Elbow bump', 3], ['🐵', 'Monkey spin', 4], ['🚀', 'Rocket spin', 6]],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.a = 0; const gift = S.pranks === 'off' ? 3 : '🎁', bad = S.pranks === 'wild' ? '🍌' : 2, all = E.teams.length > 1 ? '🍕' : 4; this.seg = [5, 1, gift, 3, bad, 8, 2, gift, 4, all, 6, 10]; const n = this.seg.length;
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 600, '#5a2bb0', '#e0479e'); x.fillRect(0, 0, W, H); oval(x, 500, 345, 243, 243, '#17403f');
      this.seg.forEach((v, i) => { const a0 = this.a + (i - .5) * TAU / n - Math.PI / 2, a1 = a0 + TAU / n; x.fillStyle = v === 10 ? '#ffd166' : ['#e6222e', '#1e9be0', '#ff8a1f', '#17a673'][i % 4]; x.beginPath(); x.moveTo(500, 345); x.arc(500, 345, 232, a0, a1); x.closePath(); x.fill(); x.lineWidth = 4; x.strokeStyle = '#17403f'; x.stroke();
        x.save(); x.translate(500, 345); x.rotate((a0 + a1) / 2 + Math.PI / 2); typeof v === 'number' ? say(x, v, 0, -182, v === 10 ? 62 : 52) : put(x, v, 0, -182, 58); x.restore(); });
      oval(x, 500, 345, 52, 52, '#17403f'); oval(x, 500, 345, 46, 46, '#fff'); put(x, E.cur.pic, 500, 345, 70); poly(x, [[468, 78], [532, 78], [500, 140]], '#17403f'); poly(x, [[478, 84], [522, 84], [500, 128]], '#ffd166');
    });
  },
  async turn(t, E) {
    const st = this.st, how = this.HOW[await st.choose(sayOr('how do we spin it?'), this.HOW.map((h, i) => ({ x: i % 2 ? 875 : 125, y: i < 2 ? 190 : 420, pic: h[0], n: h[1] })))];
    const n = this.seg.length, k = Math.floor(rnd(0, n)), a0 = this.a, end = -k * TAU / n + rnd(-.18, .18), d = ((end - a0) % TAU + TAU) % TAU + TAU * how[2]; let last = 0; sfx.whoosh();
    await st.run(2.2 + how[2] * .25, p => { const e = 1 - (1 - p) ** 3; this.a = a0 + d * e; const tick = Math.floor(d * e / (TAU / n)); if (tick !== last) { last = tick; sfx.tap(); } });
    const v = this.seg[k]; this.a %= TAU;
    if (v === '🎁') { st.pop('Mystery box!', 500, 300, 70); sfx.good(); await st.run(.9); await mystery(t, undefined, false); }
    else if (v === '🍌') { sfx.slip(); st.pop('Whoops!', 500, 300, 80); await st.run(.9); if (t.shield) { prank(t, () => {}); await wait(900); } else await E.give(t, -2, 'Banana peel!'); }
    else if (v === '🍕') { st.pop('Pizza for all!', 500, 300, 70); sfx.big(); E.teams.forEach(o => E.add(o, 2)); toast(`${one('🍕')} Every team gets <b>+2</b>`); await st.run(1.4); }
    else { if (v === 10) { confetti(120); st.pop('JACKPOT!', 500, 300, 110); st.shake = 8; } await E.give(t, v, v === 10 ? 'Jackpot!' : 'Nice spin!'); }
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= SLIDES AND LADDERS ================= */
{ id: 'slides', name: 'Slides and Ladders', blurb: 'Climb up, slide down, reach the top', cats: ['Board games', 'Racing'], pan: ['🪜', 8],
  setup(b, E) {
    this.me = E; const N = this.cap = LEN(24, 30, 40), C = this.C = N === 40 ? 8 : 6, R = N / C, k = this.k = Math.min(88, 480 / R), x0 = 100, y0 = 575;
    this.at = n => { n = clamp(n, 0, N); if (n < 1) return [lerp(54, x0 + k / 2, n), y0 - k / 2]; const i = Math.min(N - 1, Math.floor(n) - 1), f = n - Math.floor(n), cell = j => { const r = Math.floor(j / C), c = j % C; return [x0 + (r % 2 ? C - 1 - c : c) * k + k / 2, y0 - r * k - k / 2]; }, A = cell(i), B = cell(Math.min(N - 1, i + 1)); return [lerp(A[0], B[0], f), lerp(A[1], B[1], f)]; };
    const used = new Set([1, N]), link = (lo, hi, want) => { for (let tries = 0; tries < 300; tries++) { const a = Math.floor(rnd(2, N - C)), c = a + Math.floor(rnd(lo, hi)); if (c < N && !used.has(a) && !used.has(c) && Math.floor((a - 1) / C) !== Math.floor((c - 1) / C) && Math.abs(this.at(a)[0] - this.at(c)[0]) < k * 3.2) { used.add(a); used.add(c); want.push([a, c]); return; } } };
    this.up = []; this.down = []; for (let i = 0; i < LEN(3, 3, 4); i++) { link(C - 1, C * 2 + 1, this.up); if (S.pranks === 'wild') link(C - 1, C + 4, this.down); }
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 600, '#ff9a3d', '#ffd84a'); x.fillRect(0, 0, W, H);
      for (let n = 1; n <= N; n++) { const [cx, cy] = this.at(n); box(x, cx - k / 2, cy - k / 2, k, k, n === N ? '#ffd166' : ['#fff', '#bfe6fb', '#ffd3e2'][n % 3], 4); say(x, n, cx - k * .28, cy - k * .3, k * .27, '#17403f', null); } { const [cx, cy] = this.at(N); put(x, '🏆', cx + 6, cy + 8, k * .62); }
      x.lineCap = 'round'; for (const [a, c] of this.up) { const A = this.at(a), B = this.at(c), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), u = [-dy / L * 13, dx / L * 13]; for (const [w, col] of [[11, '#17403f'], [5, '#e8a457']]) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); for (const s of [1, -1]) { x.moveTo(A[0] + u[0] * s, A[1] + u[1] * s); x.lineTo(B[0] + u[0] * s, B[1] + u[1] * s); } for (let i = 1; i < L / 22; i++) { const p = i * 22 / L; x.moveTo(A[0] + dx * p + u[0], A[1] + dy * p + u[1]); x.lineTo(A[0] + dx * p - u[0], A[1] + dy * p - u[1]); } x.stroke(); } }
      for (const [a, c] of this.down) { const [p0, p1, p2] = this.curve(a, c); for (const [w, col] of [[30, '#17403f'], [21, '#e0479e'], [7, '#ffb3d9']]) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(...p0); x.quadraticCurveTo(...p1, ...p2); x.stroke(); } }
      E.teams.forEach((t, i) => { const d = t.score - t.shown; if (!t.at) t.shown = Math.abs(d) < .03 ? t.score : t.shown + Math.sign(d) * Math.min(Math.abs(d), dt * 4.5); const [cx, cy] = t.at || this.at(t.shown), same = E.teams.filter(o => Math.abs(o.shown - t.shown) < .5), j = same.indexOf(t) - (same.length - 1) / 2, me = t === E.cur; const px = cx + j * 20, py = cy + 8 - (me ? Math.abs(Math.sin(st.t * 5)) * 9 : 0); oval(x, px, py, k * .33, k * .33, '#17403f'); oval(x, px, py, k * .29, k * .29, t.color); put(x, t.pic, px, py, k * .5); });
    });
  },
  curve(a, c) { const A = this.at(a), B = this.at(c), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; return [B, [clamp(m[0] + (a % 2 ? 70 : -70), 120, 760), m[1]], A]; },
  async settle(t) { while (this.st.live && Math.abs(t.shown - t.score) > .03) await wait(60); },
  async turn(t, E) {
    const st = this.st, me = E; await this.settle(t); const v = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3), c = await st.choose(sayOr('pick a die to roll!'), [['Lucky'], ['Stinky'], ['Tickle']].map(([n], i) => ({ x: 912, y: 140 + i * 165, pic: '🎲', n })));
    sfx.drum(); await st.run(.6); v.forEach((n, i) => st.pop(n, 912, 160 + i * 165, i === c ? 110 : 44, i === c ? '#ffd166' : '#fff')); await E.give(t, v[c], `Rolled a ${v[c]}!`); await this.settle(t); await alive(me); if (this.over()) return;
    const up = this.up.find(l => l[0] === t.score), dn = this.down.find(l => l[1] === t.score); if (!up && !dn) return;
    if (up) { const A = this.at(up[0]), B = this.at(up[1]); sfx.big(); st.pop('Climb up!', 450, 300, 76); await st.run(1.2, p => { t.at = [lerp(A[0], B[0], p), lerp(A[1], B[1], p)]; }); this.jump(t, E, up[1]); toast(`${one('🪜')} Ladder! <b>+${up[1] - up[0]}</b>`); }
    else if (t.shield) { prank(t, () => {}); } else { const [p0, p1, p2] = this.curve(...dn); sfx.slip(); st.pop('Wheeee!', 450, 300, 80); await st.run(1.2, p => { t.at = [0, 1].map(i => (1 - p) ** 2 * p0[i] + 2 * p * (1 - p) * p1[i] + p * p * p2[i]); }); this.jump(t, E, dn[0]); toast(`${one('🛝')} Down the slide! <b>−${dn[1] - dn[0]}</b>`); }
    await st.run(.8); await alive(me);
  },
  jump(t, E, n) { E.add(t, n - t.score); t.shown = t.score; t.at = null; },
  over() { return this.me.teams.some(t => t.score >= this.cap); }, stop() { this.st.stop(); } },

/* ================= FOUR IN A ROW ================= */
{ id: 'four', name: 'Four in a Row', blurb: 'Drop your faces, line them up', cats: ['Board games'], pan: ['🔴', 0],
  setup(b, E) {
    this.me = E; this.rounds = LEN(3, 6, 9); this.g = Array.from({ length: 7 }, () => []); this.fall = null; this.glow = [];
    const at = this.at = (c, r) => [284 + c * 72, 544 - r * 72]; this.robot = { pic: '🤖', color: '#9aa3b5' };
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 600, '#ffb03b', '#ff7b8a'); x.fillRect(0, 0, W, H);
      const disc = (o, cx, cy, hot) => { oval(x, cx, cy, 31, 31, '#17403f'); oval(x, cx, cy, 28, 28, hot && Math.sin(st.t * 10) > 0 ? '#fff' : o.color); put(x, o.pic, cx, cy, 46); };
      box(x, 242, 142, 516, 446, '#1e6fd6', 6); for (let c = 0; c < 7; c++) for (let r = 0; r < 6; r++) { const [cx, cy] = at(c, r); oval(x, cx, cy, 31, 31, '#0b3f8a'); const o = this.g[c][r]; if (o) disc(o, cx, cy, this.glow.includes(c * 10 + r)); }
      if (this.fall) disc(this.fall.o, at(this.fall.c, 0)[0], this.fall.y);
      E.teams.forEach((t, i) => put(x, t.pic, i % 2 ? 880 : 120, 230 + Math.floor(i / 2) * 135 - Math.abs(Math.sin(st.t * 4 + i)) * (t === E.cur ? 20 : 4), 100)); if (E.teams.length === 1) put(x, '🤖', 880, 230, 100);
    });
  },
  line(c, r) { const o = this.g[c][r]; let best = []; for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const run = [c * 10 + r]; for (const s of [1, -1]) for (let i = 1; this.g[c + dx * i * s]?.[r + dy * i * s] === o; i++) run.push((c + dx * i * s) * 10 + r + dy * i * s); if (run.length > best.length) best = run; } return best; },
  async drop(o, c) { const st = this.st, r = this.g[c].length, y1 = this.at(c, r)[1]; this.fall = { o, c, y: 100 }; await st.run(.18 + (y1 - 100) / 1100, p => { this.fall.y = lerp(100, y1, p * p); }); this.fall = null; this.g[c].push(o); sfx.pop(); st.shake = 3; return this.line(c, r); },
  async turn(t, E) {
    const st = this.st;
    for (let n = 0; n < 2 && !this.over(); n++) {
      const c = await st.choose(sayOr(n ? 'drop one more!' : 'which column?'), this.g.map((q, i) => ({ x: this.at(i, 0)[0], y: 104, no: q.length > 5 }))), run = await this.drop(t, c); await alive(E);
      if (run.length > 3) { this.glow = run; sfx.big(); confetti(120); st.pop('FOUR IN A ROW!', 500, 330, 88); await st.run(1.2); await E.give(t, 10, 'Four in a row!'); this.glow = []; }
      else if (run.length === 3) { this.glow = run; await E.give(t, 3, 'Three in a row!'); this.glow = []; } else await E.give(t, 1, 'Plop!');
    }
    if (E.teams.length === 1 && !this.over()) { toast(`${one('🤖')} Beep boop! My turn.`); await st.run(.7); const open = this.g.flatMap((q, i) => q.length < 6 ? [i] : []); await this.drop(this.robot, pick(open)); await st.run(.4); }
  }, over() { return this.g.every(q => q.length > 5); }, stop() { this.st.stop(); } },

/* ================= MEMORY ================= */
{ id: 'memory', name: 'Matching Mayhem', blurb: 'Find the pairs from your own cards', cats: ['Board games'], pan: ['🧠', -6],
  setup(b) {
    const n = LEN(12, 16, 20), seen = new Set(), mine = shuffle(pile()).filter(c => c.word && c.pic && graphemes(c.pic).length === 1 && !seen.has(c.pic) && seen.add(c.pic)).map(c => [c.pic, c.word]);
    const silly = [['🦄', 'unicorn'], ['🍕', 'pizza'], ['🐸', 'frog'], ['🚀', 'rocket'], ['👻', 'ghost'], ['🧦', 'socks'], ['🦖', 'dinosaur'], ['🍩', 'donut'], ['🤖', 'robot'], ['🐙', 'octopus']].filter(p => !seen.has(p[0]));
    const pairs = [...mine, ...silly].slice(0, n / 2); this.items = shuffle([...pairs, ...pairs]); this.left = n / 2; this.b = b;
    b.innerHTML = `<div class="tiles match n${n}">${this.items.map((_, i) => `<button data-i="${i}" style="--c:${COLORS[(i * 5 + Math.floor(i / 4)) % 6]};--d:${i * 25}ms">${i + 1}</button>`).join('')}</div>`;
    b.onclick = e => { const c = e.target.closest('[data-i]'); if (c && this.wait && !c.disabled) { const w = this.wait; this.wait = null; w(c); } };
  },
  async flip(t, text) { const g = this.b.firstChild; g.classList.add('go'); toast(`${one(t.pic)} ${text}`, 1800); const c = await new Promise(r => this.wait = r), it = this.items[c.dataset.i]; g.classList.remove('go'); c.disabled = true; c.classList.add('open'); c.innerHTML = `${one(it[0], 'pop')}<b>${esc(it[1])}</b>`; sfx.pop(); return c; },
  async turn(t, E) {
    for (let go = 0; go < 2 && this.left; go++) {
      const a = await this.flip(t, S.virtual ? 'Say a number!' : 'Flip a card!'); await wait(500); const c = await this.flip(t, 'Now find its twin!'); await wait(700); await alive(E); const it = this.items[a.dataset.i];
      if (it === this.items[c.dataset.i]) { this.left--; a.classList.add('won'); c.classList.add('won'); sfx.big(); confetti(50); await E.give(t, 5, 'A match!'); if (this.left && !go) { toast('A match! Go again!'); await wait(700); } }
      else { await wait(900); await E.give(t, 1, 'Good try!'); for (const q of [a, c]) { q.classList.remove('open'); q.disabled = false; q.textContent = +q.dataset.i + 1; } break; }
    }
  }, over() { return !this.left; }, stop() { this.b.onclick = null; } },

/* ================= DRAGON ================= */
{ id: 'dragon', name: 'Don’t Wake the Dragon', blurb: 'Grab treasure, then sneak away', cats: ['Adventure', 'Luck'], pan: ['🐲', 0],
  LOOT: [['💎', 'Diamond'], ['👑', 'Crown'], ['🏆', 'Cup'], ['💰', 'Gold bag'], ['💍', 'Ring'], ['🔮', 'Magic ball'], ['🍗', 'His lunch'], ['🧸', 'His teddy']],
  setup(b, E) {
    this.rounds = LEN(4, 6, 9); this.noise = 0; this.pot = 0; this.awake = false;
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 600, '#3b2a6b', '#6d3f86'); x.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) poly(x, [[i * 90 - 30, 0], [i * 90 + 60, 0], [i * 90 + 15, 40 + (i * 37) % 60]], '#241645');
      oval(x, 500, 470, 430, 95, '#8a5a00'); oval(x, 500, 455, 420, 88, '#ffc400'); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46); oval(x, 500 + Math.cos(a) * 390 * r, 450 + Math.sin(a) * 74 * r, 17, 10, i % 2 ? '#ffd166' : '#e89f00'); }
      const br = Math.sin(st.t * 1.6); put(x, '🐲', 500, 285 + (this.awake ? 0 : br * 5), 290 + (this.awake ? 50 : br * 8), this.awake ? Math.sin(st.t * 30) * .06 : 0);
      if (!this.awake) { for (let i = 0; i < 3; i++) { const p = (st.t * .35 + i / 3) % 1; x.globalAlpha = 1 - p; say(x, 'Z', 640 + p * 110 + i * 6, 210 - p * 110, 34 + p * 34); x.globalAlpha = 1; } }
      E.teams.forEach((t, i) => put(x, t.pic, i % 2 ? 935 : 65, 170 + Math.floor(i / 2) * 105 - Math.abs(Math.sin(st.t * 4 + i)) * (t === E.cur ? 14 : 3), 76));
      box(x, 160, 90, 130, 104, '#fff'); say(x, 'Sack', 225, 112, 23, '#17403f', null); say(x, this.pot, 225, 156, 58, '#e6222e', '#17403f');
      box(x, 710, 90, 130, 104, '#fff'); say(x, 'Noise', 775, 112, 23, '#17403f', null); for (let i = 0; i < 5; i++) { x.fillStyle = i < this.noise ? ['#17a673', '#9ac52b', '#ffc400', '#ff8a1f', '#e6222e'][i] : '#ddd'; x.fillRect(724 + i * 21, 180 - 14 - i * 9, 16, 14 + i * 9); }
    });
  },
  async turn(t, E) {
    const st = this.st; this.pot = 0; this.noise = 0; this.awake = false;
    for (let n = 0; n < 5; n++) {
      const loot = shuffle(this.LOOT).slice(0, 3), v = shuffle([1, 2, 4]), X = i => (n ? 200 : 300) + i * 200;
      const c = await st.choose(sayOr(n ? 'grab more, or run?' : 'what do we grab?'), [...loot, ...(n ? [['🏃', 'Run away!']] : [])].map(([pic, name], i) => ({ x: X(i), y: 475, pic, n: name })));
      if (c === 3) break; this.noise++; sfx.tap(); await st.run(.5);
      if (n && Math.random() < [0, .14, .24, .36, .5][n]) { this.awake = true; sfx.boom(); st.shake = 18; st.puff(500, 330, 40, ['#ff8a1f', '#ffd166', '#e6222e'], 420); st.pop('ROAAAR!', 500, 300, 120); this.pot = 0; await st.run(1.6); await E.give(t, 1, 'He woke up! You kept one coin:'); this.awake = false; this.noise = 0; return; }
      const got = v[c] + (n > 2 ? 1 : 0); this.pot += got; sfx.good(); st.pop('+' + got, X(c), 420, 64); st.pop(pick(['Shhh...', 'Snore...', 'So sneaky...']), 500, 300, 54, '#fff'); await st.run(1);
    }
    sfx.big(); st.pop('Sneaky!', 500, 300, 90); if (this.pot >= 8) confetti(90); await E.give(t, this.pot, 'You got away!'); this.pot = 0; this.noise = 0;
  }, over: () => false, stop() { this.st.stop(); } },

/* ================= MOON MISSION (everyone together) ================= */
{ id: 'moon', name: 'Moon Mission', blurb: 'All teams fly one rocket together', cats: ['Team up', 'Adventure'], pan: ['🚀', 0], coop: true, win: 'You made it to the moon!', lose: 'Almost at the moon!',
  CREW: [['🐵', 'Monkey'], ['🐔', 'Chicken'], ['🦥', 'Sloth'], ['🐙', 'Octopus'], ['👵', 'Granny'], ['🐧', 'Penguin'], ['🦙', 'Llama'], ['👽', 'Alien'], ['🐢', 'Turtle']],
  setup(b, E) {
    this.me = E; this.goal = E.teams.length * LEN(16, 26, 38); this.p = 0; this.fire = 0; this.stars = [...Array(60)].map(() => [rnd(0, W), rnd(0, H), rnd(1, 4)]);
    const at = this.at = p => [lerp(130, 800, p), lerp(400, 190, p) - Math.sin(p * Math.PI) * 60];
    this.st = stage(b, (x, dt, st) => {
      x.fillStyle = grad(x, 0, 600, '#120b3a', '#3a2a8c'); x.fillRect(0, 0, W, H); for (const s of this.stars) { s[0] -= dt * (6 + this.fire * 400) * s[2] / 2; if (s[0] < 0) s[0] = W; oval(x, s[0], s[1], s[2], s[2], '#fff'); }
      const to = Math.min(1, this.done() / this.goal); this.p += clamp(to - this.p, -dt * .15, dt * .15); put(x, '🌎', 90, 480, 250); put(x, '🌕', 890, 175, 220, st.t * .05);
      x.strokeStyle = '#ffffff99'; x.lineWidth = 5; x.lineCap = 'round'; x.setLineDash([3, 16]); x.beginPath(); for (let i = 0; i <= 20; i++) x.lineTo(...at(i / 20)); x.stroke(); x.setLineDash([]);
      const [px, py] = at(this.p), ang = .95; if (this.fire > 0) { this.fire = Math.max(0, this.fire - dt); st.puff(px - 58, py + 40, 2, ['#ff8a1f', '#ffd166', '#e6222e'], 90, 0); } put(x, '🚀', px, py + Math.sin(st.t * 3) * 5, 170, ang - Math.PI / 4);
      E.teams.forEach((t, i) => put(x, t.pic, px + (i - (E.teams.length - 1) / 2) * 44, py - 112 - Math.abs(Math.sin(st.t * 4 + i)) * (t === E.cur ? 16 : 4), 54));
      box(x, 300, 78, 400, 34, '#fff'); x.fillStyle = '#17a673'; x.fillRect(303, 81, 394 * Math.min(1, this.done() / this.goal), 28); const left = Math.max(0, this.goal - this.done()); say(x, left ? `${left} miles to go` : 'You made it!', 500, 97, 24, '#17403f', null);
    });
  },
  done() { return this.me.teams.reduce((a, t) => a + t.score, 0); },
  async turn(t, E) {
    const st = this.st;
    for (let n = 0; n < 2 && !this.over(); n++) {
      const crew = shuffle(this.CREW).slice(0, 3), v = shuffle([pick([1, 2]), 3, pick([4, 5, 8])]), c = await st.choose(sayOr(n ? 'who pushes the button now?' : 'who pushes the button?'), crew.map(([pic, name], i) => ({ x: 350 + i * 200, y: 480, pic, n: name })));
      sfx.vroom(); this.fire = 1.1; st.shake = 6; st.pop({ 1: 'Pffft...', 2: 'Putt putt', 3: 'Whoosh!', 4: 'Zoom!', 5: 'Blast off!', 8: 'WARP SPEED!' }[v[c]], 500, 330, v[c] === 8 ? 100 : 70); if (v[c] === 8) confetti(70); await st.run(.8); await E.give(t, v[c], crew[c][1] + ' pushed it!');
    }
    if (this.over()) { while (st.live && this.p < .995) await wait(60); await alive(E); sfx.big(); confetti(200); st.pop('MOON LANDING!', 500, 320, 100); await st.run(1.8); }
  }, over() { return this.done() >= this.goal; }, stop() { this.st.stop(); } },
);

// Categories and panel art for the first seven games: picture, tilt.
for (const [id, pan, ...cats] of [
  ['bowling', ['🎳', 8], 'Sports', 'Silly'], ['hoops', ['🏀', -12], 'Sports'], ['volley', ['🏐', 0], 'Sports'], ['ships', ['🚢', 0], 'Board games', 'Adventure'],
  ['race', ['🏎️', 0], 'Racing', 'Luck'], ['tiles', ['🎁', -6], 'Luck', 'Silly'], ['monster', ['👹', 0], 'Team up', 'Silly']]) Object.assign(GAMES.find(g => g.id === id), { pan, cats });
const WORDS = { bowling: 'ball pins', hoops: 'basketball ball', volley: 'volleyball ball', soccer: 'soccer football ball penalty', golf: 'ball putt', ships: 'battleship boat', race: 'race car go kart', tiles: 'food boxes', monster: 'coop together', slides: 'snakes chutes dice', four: 'connect 4', memory: 'match pairs concentration', wheel: 'spin prize', moon: 'space rocket coop together', dragon: 'treasure', fishing: 'fish sea' };
// every game is a place on the island; its old name still works in the search
const PLACES = { bowling: 'Bowling Bay', hoops: 'Hoop Hill', volley: 'Volley Beach', ships: 'Pirate Cove', race: 'Kart Canyon', tiles: 'Treasure Woods', monster: 'Monster Peak', soccer: 'Soccer Shore', golf: 'Golf Gardens', fishing: 'Fishing Falls', wheel: 'Wheel Harbor', slides: 'Ladder Lookout', four: 'Four in a Row Reef', memory: 'Memory Meadow', dragon: 'Dragon Cave', moon: 'Moon Mountain' };
for (const g of GAMES) { g.kw = WORDS[g.id] + ' ' + g.name; g.name = PLACES[g.id]; }
const CATS = ['Sports', 'Racing', 'Adventure', 'Board games', 'Luck', 'Silly', 'Team up'];

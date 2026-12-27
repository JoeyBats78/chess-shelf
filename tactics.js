/* Names the tactic in an engine line, and finds the tactical chances in a reviewed game.
   Used by Weak spots. No engine and no DOM in here, so it can be tested on its own (needs chess.js). */
(function (root) {
  'use strict';
  const Chess = root.Chess || (typeof require === 'function' ? require('./vendor/chess.js').Chess : null);
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
  const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]], ORTH = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const JUMP = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const sq = s => (s.charCodeAt(0) - 97) + 8 * (s.charCodeAt(1) - 49); // a1 = 0, h8 = 63
  const other = c => c === 'w' ? 'b' : 'w';

  function parse(fen) {
    const b = new Array(64).fill(null), rows = fen.split(' ')[0].split('/');
    rows.forEach((r, i) => { let f = 0; for (const ch of r) { if (ch >= '1' && ch <= '8') f += +ch; else { const t = ch.toLowerCase(); b[(7 - i) * 8 + f++] = { t, c: ch === t ? 'b' : 'w' }; } } });
    return b;
  }
  // squares a piece attacks or defends (a ray stops at, and includes, the first piece)
  function hits(b, s) {
    const p = b[s], out = [], x = s % 8, y = s >> 3; if (!p) return out;
    const step = (dx, dy) => { const X = x + dx, Y = y + dy; if (X >= 0 && X < 8 && Y >= 0 && Y < 8) out.push(Y * 8 + X); };
    if (p.t === 'p') { const d = p.c === 'w' ? 1 : -1; step(-1, d); step(1, d); return out; }
    if (p.t === 'n') { JUMP.forEach(d => step(d[0], d[1])); return out; }
    if (p.t === 'k') { DIAG.concat(ORTH).forEach(d => step(d[0], d[1])); return out; }
    for (const [dx, dy] of p.t === 'b' ? DIAG : p.t === 'r' ? ORTH : DIAG.concat(ORTH)) {
      for (let X = x + dx, Y = y + dy; X >= 0 && X < 8 && Y >= 0 && Y < 8; X += dx, Y += dy) { out.push(Y * 8 + X); if (b[Y * 8 + X]) break; }
    }
    return out;
  }
  function guards(b, s, c) { const out = []; for (let i = 0; i < 64; i++) if (b[i] && b[i].c === c && i !== s && hits(b, i).includes(s)) out.push(i); return out; }
  // squares strictly between two squares on one line, or null
  function between(a, z) {
    const dx = z % 8 - a % 8, dy = (z >> 3) - (a >> 3); if (!dx && !dy || dx && dy && Math.abs(dx) !== Math.abs(dy)) return null;
    const n = Math.max(Math.abs(dx), Math.abs(dy)), st = Math.sign(dy) * 8 + Math.sign(dx), out = []; for (let i = 1; i < n; i++) out.push(a + st * i); return out;
  }
  const slides = (p, a, z) => { const st = a % 8 === z % 8 || a >> 3 === z >> 3; return p.t === 'q' || p.t === (st ? 'r' : 'b'); };
  // the enemy slider that pins the piece on s to its king (or to something worth more), or -1
  function pinner(b, s, kingOnly) {
    const p = b[s]; if (!p || p.t === 'k') return -1;
    for (let i = 0; i < 64; i++) {
      const a = b[i]; if (!a || a.c === p.c || !'brq'.includes(a.t) || !hits(b, i).includes(s)) continue;
      for (let z = 0; z < 64; z++) {
        const t = b[z]; if (!t || t.c !== p.c || z === s || (kingOnly ? t.t !== 'k' : !(t.t === 'k' || VAL[t.t] > VAL[p.t] && VAL[t.t] > VAL[a.t]))) continue;
        const w = between(i, z); if (w && w.includes(s) && slides(a, i, z) && w.every(q => q === s || !b[q])) return i;
      }
    }
    return -1;
  }
  function material(b, c) { let n = 0; for (const p of b) if (p && p.t !== 'k') n += p.c === c ? VAL[p.t] : -VAL[p.t]; return n; }

  /* Play a line out: one entry per half-move with the board after it */
  function play(fen, line) {
    const c = new Chess(fen), out = [];
    for (const u of line) {
      const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); if (!m) break;
      out.push({ from: sq(m.from), to: sq(m.to), t: m.piece, cap: m.captured || '', pro: m.promotion || '', fen: c.fen(), b: parse(c.fen()), chk: c.in_check() });
    }
    return { st: out, mate: out.length > 0 && c.in_checkmate(), c };
  }
  function backRank(b, me) {
    const opp = other(me), k = b.findIndex(p => p && p.c === opp && p.t === 'k'), y = opp === 'w' ? 0 : 7, fw = opp === 'w' ? 8 : -8;
    if (k < 0 || k >> 3 !== y) return false;
    if (!guards(b, k, me).some(i => i >> 3 === y && 'rq'.includes(b[i].t))) return false;
    for (const dx of [-1, 0, 1]) { const x = k % 8 + dx; if (x < 0 || x > 7) continue; const p = b[k + fw + dx]; if (!p || p.c !== opp) return false; }
    return true;
  }
  // could the piece on s be taken with profit by the side c?
  const loose = (b, s, c) => { const p = b[s], at = guards(b, s, c); if (!p || !at.length) return false; return !guards(b, s, p.c).length || Math.min(...at.map(i => VAL[b[i].t])) < VAL[p.t]; };
  function trapped(fen, b, s, me) {
    const p = b[s]; if (!p || p.t === 'p' || p.t === 'k' || !loose(b, s, me)) return false;
    let c; try { c = new Chess(fen); } catch (e) { return false; }
    if (c.in_check()) return false;
    const name = 'abcdefgh'[s % 8] + ((s >> 3) + 1), ms = c.moves({ square: name, verbose: true });
    return ms.every(m => { if (m.captured && VAL[m.captured] >= VAL[p.t]) return false; c.move(m); const r = loose(parse(c.fen()), sq(m.to), me); c.undo(); return r; });
  }

  /* name(fen, line, prev): the tactic that makes this line win, for the side to move.
     prev is the capture square of the move just played, so that simply taking back is not a tactic.
     Returns null when nothing is won, else { t: theme or 'other', gain, mate } */
  function name(fen, line, prev) {
    const me = fen.split(' ')[1], opp = other(me), b0 = parse(fen), P = play(fen, line), st = P.st; if (!st.length) return null;
    if (P.mate && st.length % 2) {
      const n = (st.length + 1) / 2;
      return { t: backRank(st[st.length - 1].b, me) ? 'backRankMate' : n <= 3 ? 'mateIn' + n : 'other', gain: 100, mate: n };
    }
    let base = material(b0, me);
    if (prev && st[0].cap && st[0].to === sq(prev.sq)) base += VAL[prev.cap] || 0;
    const board = i => i < 0 ? b0 : st[i].b, fenAt = i => i < 0 ? fen : st[i].fen;
    const after = j => material(board(Math.min(j + 1, st.length - 1)), me) - base; // once they have replied to move j
    // leave out an exchange that is still running when the line stops
    let last = st.length - 1; if (last % 2 === 0 && last > 0 && st[last].cap && guards(st[last].b, st[last].to, opp).length) last -= 2;
    let j = -1;
    for (let i = 0; i <= last; i += 2) if (after(i) >= 2) { let ok = true; for (let k = i + 2; k <= last; k += 2) if (after(k) < 2) ok = false; if (ok) { j = i; break; } }
    if (j < 0) return null;
    const gain = after(j), out = t => ({ t, gain, mate: 0 }), w = st[j], s = w.to, from = w.from;
    if (w.pro) return out('promotion');
    if (!w.cap) return out('other');
    const before = board(j - 1), slider = 'brq'.includes(w.t);
    if (j === 0) {
      const g = guards(w.b, s, opp);
      if (g.length && g.every(i => w.b[i].t !== 'k' && pinner(w.b, i, true) >= 0)) return out('pin');
      if (!guards(before, s, opp).length || VAL[w.cap] > VAL[w.t]) return out('hangingPiece');
      return out('other');
    }
    for (let k = j - 2; k >= 0; k -= 2) {
      const m = st[k], bk = m.b;
      if (m.to === from) { // the capturing piece came here first: does it hit two things?
        const tg = hits(bk, m.to).filter(i => bk[i] && bk[i].c === opp && (bk[i].t === 'k' || VAL[bk[i].t] > VAL[bk[m.to].t] || bk[i].t !== 'p' && !guards(bk, i, opp).length));
        if (tg.length >= 2 && tg.includes(s)) return out('fork');
      }
      if (slider && m.to !== from) { const l = between(from, s); if (l && l.includes(m.from)) return out('discoveredAttack'); }
      if (m.chk) { const kg = bk.findIndex(p => p && p.c === opp && p.t === 'k'); if (!guards(bk, kg, me).includes(m.to)) return out('discoveredAttack'); }
    }
    const r = st[j - 1], l = slider ? between(from, s) : null, prevB = board(j - 2);
    if (l && l.includes(r.from) && !l.includes(r.to) && r.to !== s && prevB[r.from] && VAL[prevB[r.from].t] >= VAL[w.cap] && hits(prevB, from).includes(r.from)) return out('skewer');
    const gs = guards(before, s, opp), quiet = !st[j - 2].chk && r.to !== s; // a piece that only just blocked a check is not a pinned piece
    if (quiet && w.cap !== 'p' && pinner(prevB, s) >= 0) return out('pin');
    if (quiet && gs.length && gs.every(i => before[i].t !== 'k' && i !== r.to && pinner(before, i, true) >= 0)) return out('pin');
    const d = st[j - 2]; if (!gs.length && d.cap && !d.chk && d.to !== s && d.to !== from && hits(board(j - 3), d.to).includes(s)) return out('capturingDefender');
    if (quiet && !r.cap && !st[j - 2].cap && trapped(fenAt(j - 2), prevB, s, me)) return out('trappedPiece');
    const b2 = board(j - 3); // before the move that dragged a defender away
    if (r.from !== s && r.to !== s && b2[r.from] && hits(b2, r.from).includes(s) && !hits(before, r.to).includes(s) && (r.to === st[j - 2].to || st[j - 2].chk)) return out('deflection');
    for (let k = 0; k < j; k += 2) { // a piece moved in under a guard that cannot take, because it is pinned to the king
      const g2 = guards(st[k].b, st[k].to, opp); if (g2.length && VAL[st[k].t] > 1 && g2.every(i => st[k].b[i].t !== 'k' && pinner(st[k].b, i, true) >= 0)) return out('pin');
    }
    return out('other');
  }

  /* chances(g): every moment in a game where one move turned the game because of a tactic.
     g = { fen, moves (SAN), evals: per position { wp: White's winning chances 0-100, mate: moves to mate for White (+) or Black (-), pv: [uci] } }
     Only a slip that was just made counts, so a piece left hanging for three moves is one moment.
     Returns [{ i: moves played before it, by: side with the chance, t, ok: they took it, line }] */
  function chances(g) {
    const c = new Chess(g.fen), n = g.moves.length, fens = [c.fen()], mv = [];
    for (const m of g.moves) { const r = c.move(m) || c.move(m, { sloppy: true }); if (!r) break; mv.push(r); fens.push(c.fen()); }
    const out = [];
    for (let i = 1; i < Math.min(n, mv.length); i++) {
      const by = fens[i].split(' ')[1], pov = x => by === 'w' ? x : 100 - x, sg = by === 'w' ? 1 : -1;
      const a = g.evals[i - 1], e = g.evals[i], z = g.evals[i + 1]; if (!a || !e || !z || !e.pv || !e.pv.length) continue;
      const mate = e.mate != null && e.mate * sg > 0 ? Math.abs(e.mate) : 0, had = a.mate != null && a.mate * sg > 0;
      const jump = pov(e.wp) - pov(a.wp);
      if (!(mate && mate <= 3 ? !had : jump >= 10)) continue;
      const pm = mv[i - 1], prev = pm.captured ? { sq: pm.to, cap: pm.captured } : null;
      const best = name(fens[i], e.pv.slice(0, mate ? 2 * mate - 1 : 12), prev); if (!best) continue;
      const u = mv[i].from + mv[i].to + (mv[i].promotion || ''), zm = z.mated ? 1 : z.mate != null && z.mate * sg > 0 ? 1 : 0;
      const lost = pov(e.wp) - pov(z.wp), same = u === e.pv[0] || u + 'q' === e.pv[0];
      const ok = same || (mate && mate <= 3 ? !!zm : lost <= Math.max(3, jump / 3));
      let t = best.t;
      if (ok && !same) { const y = name(fens[i], [u].concat((z.pv || []).slice(0, 10)), prev); if (y && y.t !== 'other') t = y.t; } // they won it another way
      out.push({ i, by, t, ok, line: e.pv.slice(0, 5) });
    }
    return out;
  }
  const api = { name, chances };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Tactics = api;
})(typeof window !== 'undefined' ? window : globalThis);

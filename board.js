/* Chess board UI, notation detection and PGN helpers. Depends on chess.js 0.12 (global Chess). */
(function () {
  'use strict';
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const FILES = 'abcdefgh';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- numbering helpers ---------- */
  function startHalf(fen) {
    const p = (fen || START).split(/\s+/);
    const n = parseInt(p[5], 10) || 1;
    return (n - 1) * 2 + (p[1] === 'b' ? 1 : 0);
  }
  const halfOf = (n, color) => (n - 1) * 2 + (color === 'b' ? 1 : 0);
  function moveLabel(fen, i) {
    const h = startHalf(fen) + i;
    return { n: Math.floor(h / 2) + 1, black: h % 2 === 1 };
  }
  function sanText(fen, moves, from, count) {
    const out = [];
    for (let i = from; i < Math.min(moves.length, from + count); i++) {
      const l = moveLabel(fen, i);
      if (!l.black) out.push(l.n + '.' + moves[i]);
      else out.push((i === from ? l.n + '...' : '') + moves[i]);
    }
    return out.join(' ');
  }
  function playMoves(fen, moves) {
    const c = new Chess(fen || START);
    const ok = [];
    for (const m of moves) {
      const r = (c.move(m) || c.move(m, { sloppy: true }));
      if (!r) break;
      ok.push(r.san);
    }
    return { moves: ok, fen: c.fen(), chess: c };
  }
  function validFen(f) {
    try { const c = new Chess(); return c.validate_fen(f).valid; } catch (e) { return false; }
  }

  /* ---------- notation detection in book text ---------- */
  const SAN_RE = /^(?:O-O(?:-O)?|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h](?:x[a-h])?[1-8](?:=?[QRBN])?)[+#]?$/;
  function normalizeText(t) {
    t = t.replace(/[–—‑−]/g, '-').replace(/…/g, '...')
      .replace(/[♔♚]/g, 'K').replace(/[♕♛]/g, 'Q').replace(/[♖♜]/g, 'R')
      .replace(/[♗♝]/g, 'B').replace(/[♘♞]/g, 'N').replace(/[♙♟]/g, '')
      .replace(/×/g, 'x')
      .replace(/\b[0O]-[0O]-[0O]\b|O-O-O/g, 'O-O-O').replace(/\b0-0\b/g, 'O-O');
    // figurine fonts often split piece letter and square: "N f3" -> "Nf3"
    t = t.replace(/\b([KQRBN])\s+(x?[a-h][1-8])/g, '$1$2');
    // drop variations (parentheses / brackets), innermost first
    for (let i = 0; i < 6; i++) {
      const n = t.replace(/\([^()]*\)/g, ' ').replace(/\[[^\[\]]*\]/g, ' ');
      if (n === t) break;
      t = n;
    }
    return t;
  }
  function tokenize(text) {
    const t = normalizeText(text).replace(/(\d{1,3})\s*\.(\s*\.\s*\.)?/g, (m, n, b) => ' ' + n + (b ? '...' : '.') + ' ');
    const toks = [];
    for (let raw of t.split(/\s+/)) {
      if (!raw) continue;
      const num = raw.match(/^(\d{1,3})\.(\.\.)?$/);
      if (num) { toks.push({ k: 'n', n: +num[1], black: !!num[2] }); continue; }
      const s = raw.replace(/^[(\["'“]+/, '').replace(/[!?,;:.)\]"'”±∓=+∞-]*$/, m => (m.startsWith('+') || m.startsWith('#')) ? m[0] : '')
        .replace(/[!?]+$/, '');
      if (SAN_RE.test(s)) toks.push({ k: 's', san: s });
      else if (/^(1-0|0-1|1\/2-1\/2|½-½)$/.test(raw)) toks.push({ k: 'r' });
      else toks.push({ k: 't' });
    }
    return toks;
  }
  function entries(toks) {
    const out = [];
    let exp = null; // {n,color}
    for (const tk of toks) {
      if (tk.k === 'n') { exp = { n: tk.n, color: tk.black ? 'b' : 'w', numbered: true }; continue; }
      if (tk.k === 's') {
        if (!exp) continue;
        out.push({ n: exp.n, color: exp.color, san: tk.san });
        exp = exp.color === 'w' ? { n: exp.n, color: 'b', numbered: false } : null;
        continue;
      }
      if (tk.k === 'r') { out.push({ end: true }); exp = null; continue; }
      exp = null;
    }
    return out;
  }
  function sequences(ents) {
    const seqs = [];
    let cur = null, skip = false;
    const next = e => e.color === 'w' ? { n: e.n, color: 'b' } : { n: e.n + 1, color: 'w' };
    for (const e of ents) {
      if (e.end) { cur = null; skip = false; continue; }
      if (!cur) { cur = { n: e.n, color: e.color, sans: [e.san], exp: next(e) }; seqs.push(cur); skip = false; continue; }
      const he = halfOf(e.n, e.color), hx = halfOf(cur.exp.n, cur.exp.color);
      if (he === hx) { cur.sans.push(e.san); cur.exp = next(e); skip = false; }
      else if (he < hx) { skip = true; }
      else { cur = { n: e.n, color: e.color, sans: [e.san], exp: next(e) }; seqs.push(cur); skip = false; }
    }
    return seqs;
  }
  function findFens(text) {
    const out = [];
    const re = /([rnbqkpRNBQKP1-8]{1,8}\/){7}[rnbqkpRNBQKP1-8]{1,8}(\s+[wb]\s+(?:[KQkq]{1,4}|-)\s+(?:[a-h][36]|-)(?:\s+\d+\s+\d+)?)?/g;
    let m;
    while ((m = re.exec(text))) {
      let f = m[0].trim();
      if (!m[2]) f += ' w - - 0 1';
      else if (f.split(/\s+/).length === 4) f += ' 0 1';
      if (validFen(f) && !out.includes(f)) out.push(f);
    }
    return out;
  }
  // Returns [{type:'game', moves, label}] and [{type:'frag', n,color,sans,label}] and [{type:'fen', fen}]
  function detectGames(text) {
    if (!text || text.length < 4) return [];
    const res = [];
    const seqs = sequences(entries(tokenize(text)));
    for (const s of seqs) {
      if (s.sans.length < 2) continue;
      if (s.n === 1 && s.color === 'w') {
        const p = playMoves(START, s.sans);
        if (p.moves.length >= 2) res.push({ type: 'game', startFen: START, moves: p.moves, label: sanText(START, p.moves, 0, 4) });
      } else {
        res.push({ type: 'frag', n: s.n, color: s.color, sans: s.sans, label: sanText('8/8/8/8/8/8/8/8 ' + s.color + ' - - 0 ' + s.n, s.sans, 0, 3) });
      }
    }
    for (const f of findFens(text)) res.push({ type: 'fen', fen: f });
    return res;
  }

  /* ---------- PGN (keeps comments, NAGs and nested variations) ----------
     A line is {m:[san], c:{i:comment after move i}, n:{i:[nag]}, v:{i:[line]}, pre:comment before the first move}.
     v[i] holds alternatives to move i, played from the position before it. */
  const NAG_SYM = { 1: '!', 2: '?', 3: '!!', 4: '??', 5: '!?', 6: '?!', 7: '□', 10: '=', 13: '∞', 14: '⩲', 15: '⩱', 16: '±', 17: '∓', 18: '+−', 19: '−+', 22: '⨀', 32: '⟳', 36: '→', 40: '↑', 132: '⇆', 146: 'N' };
  const SUFFIX_NAG = { '!': 1, '?': 2, '!!': 3, '??': 4, '!?': 5, '?!': 6 };
  function normTok(t) {
    return t.replace(/[♔♚]/g, 'K').replace(/[♕♛]/g, 'Q').replace(/[♖♜]/g, 'R').replace(/[♗♝]/g, 'B').replace(/[♘♞]/g, 'N').replace(/[♙♟]/g, '')
      .replace(/×/g, 'x').replace(/^[0O]-[0O]-[0O]/, 'O-O-O').replace(/^[0O]-[0O]/, 'O-O').replace(/[–—‑−]/g, '-');
  }
  function cleanComment(t) {
    return t.replace(/\[%[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim(); // drop clock/eval commands such as [%clk 0:09:58]
  }
  // the clock after a move, in seconds: [%clk 0:09:58.3]
  function clkOf(t) { const m = t.match(/\[%clk\s+(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)\]/); return m ? Math.round(((+m[1] || 0) * 3600 + +m[2] * 60 + +m[3]) * 10) / 10 : null; }
  const clkText = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = Math.round((s % 60) * 10) / 10; return `[%clk ${h}:${String(m).padStart(2, '0')}:${x < 10 ? '0' : ''}${x}]`; };
  function lexMovetext(t) {
    const out = []; let i = 0;
    while (i < t.length) {
      const ch = t[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '{') { const j = t.indexOf('}', i + 1); const e = j < 0 ? t.length : j; out.push({ k: 'c', s: t.slice(i + 1, e) }); i = e + 1; continue; }
      if (ch === ';') { const j = t.indexOf('\n', i); const e = j < 0 ? t.length : j; out.push({ k: 'c', s: t.slice(i + 1, e) }); i = e; continue; }
      if (ch === '(' || ch === ')') { out.push({ k: ch }); i++; continue; }
      if (ch === '%' && (i === 0 || t[i - 1] === '\n')) { const j = t.indexOf('\n', i); i = j < 0 ? t.length : j; continue; }
      const m = t.slice(i).match(/^[^\s(){};]+/); if (!m) { i++; continue; } const w = m[0]; i += w.length;
      if (/^\$\d+$/.test(w)) { out.push({ k: 'n', v: +w.slice(1) }); continue; }
      if (/^(1-0|0-1|1\/2-1\/2|½-½|\*)$/.test(w)) continue;
      // "12." "12..." or "12.e4"
      const num = w.match(/^\d+\.+(.*)$/); const rest = num ? num[1] : w;
      if (!rest || /^\.+$/.test(rest)) continue;
      const sfx = rest.match(/(!!|\?\?|!\?|\?!|!|\?)$/);
      const san = normTok(sfx ? rest.slice(0, -sfx[0].length) : rest).replace(/^\.+/, '');
      if (!san || san === 'e.p.') continue;
      out.push({ k: 's', s: san, nag: sfx ? SUFFIX_NAG[sfx[0]] : 0 });
    }
    return out;
  }
  function parseTree(tokens, fen) {
    let p = 0;
    function line(startFen) {
      const node = { m: [], c: {}, n: {}, v: {} };
      const c = new Chess(startFen), fens = [startFen];
      let broken = false;
      const addC = (txt) => { const s = cleanComment(txt); if (!s) return; const i = node.m.length - 1; if (i < 0) node.pre = node.pre ? node.pre + ' ' + s : s; else node.c[i] = node.c[i] ? node.c[i] + ' ' + s : s; };
      while (p < tokens.length) {
        const t = tokens[p++];
        if (t.k === ')') return node;
        if (t.k === 'c') { const ck = clkOf(t.s), i = node.m.length - 1; if (ck !== null && i >= 0 && !broken) (node.k = node.k || {})[i] = ck; addC(t.s); continue; }
        if (t.k === 'n') { const i = node.m.length - 1; if (i >= 0) (node.n[i] = node.n[i] || []).push(t.v); continue; }
        if (t.k === '(') {
          const i = node.m.length - 1;
          const sub = line(i >= 0 ? fens[i] : startFen);
          if (i >= 0 && !broken && (sub.m.length || sub.pre)) (node.v[i] = node.v[i] || []).push(sub);
          continue;
        }
        if (t.k === 's') {
          if (broken) continue;
          const r = (c.move(t.s) || c.move(t.s, { sloppy: true }));
          if (!r) { broken = true; continue; }
          node.m.push(r.san); fens.push(c.fen());
          if (t.nag) node.n[node.m.length - 1] = [t.nag];
        }
      }
      return node;
    }
    return line(fen);
  }
  const emptyAnn = a => !a || (!a.pre && !Object.keys(a.c || {}).length && !Object.keys(a.v || {}).length && !Object.keys(a.n || {}).length);
  function splitPgn(text) {
    const lines = text.replace(/^﻿/, '').replace(/\r/g, '').split('\n');
    const out = [];
    let cur = null;
    for (const ln of lines) {
      const t = ln.trim();
      if (/^\[\w+\s+"[^"]*"\]$/.test(t)) {
        if (!cur || cur.mt.trim()) { cur = { h: [], mt: '' }; out.push(cur); }
        cur.h.push(t);
      } else {
        if (!cur) { cur = { h: [], mt: '' }; out.push(cur); }
        cur.mt += ln + '\n';
      }
    }
    return out.filter(g => g.h.length || g.mt.trim());
  }
  function parsePgn(text) {
    const games = [];
    for (const g of splitPgn(text)) {
      const headers = {};
      for (const h of g.h) { const m = h.match(/^\[(\w+)\s+"([^"]*)"\]$/); if (m) headers[m[1]] = m[2]; }
      let fen = START;
      if (headers.FEN && validFen(headers.FEN)) fen = headers.FEN;
      const tree = parseTree(lexMovetext(g.mt), fen);
      if (!tree.m.length && !g.h.length) continue;
      const ann = { pre: tree.pre || '', c: tree.c, n: tree.n, v: tree.v };
      games.push({ headers, startFen: fen, moves: tree.m, finalFen: playMoves(fen, tree.m).fen, ann: emptyAnn(ann) ? null : ann, clk: tree.k ? tree.m.map((_, i) => tree.k[i] ?? null) : null });
    }
    return games;
  }
  function toPgn(g) {
    const h = Object.assign({ Event: '?', Site: '?', Date: '????.??.??', Round: '?', White: '?', Black: '?', Result: '*' }, g.headers || {});
    if (g.startFen && g.startFen !== START) { h.SetUp = '1'; h.FEN = g.startFen; }
    const out = Object.keys(h).map(k => `[${k} "${String(h[k]).replace(/"/g, "'")}"]`).join('\n') + '\n\n';
    const fen = g.startFen || START;
    const toks = [];
    const cm = s => '{' + String(s).replace(/[{}]/g, '') + '}';
    const clk = g.clk || [];
    (function emit(node, base, root) {
      if (node.pre) toks.push(cm(node.pre));
      node.m.forEach((m, i) => {
        const l = moveLabel(fen, base + i);
        toks.push((!l.black ? l.n + '. ' : (i === 0 || node.c[i - 1] || (root && clk[i - 1] != null) || (node.v[i - 1] && node.v[i - 1].length) ? l.n + '... ' : '')) + m);
        (node.n[i] || []).forEach(n => toks.push('$' + n));
        if (root && clk[i] != null) toks.push('{' + clkText(clk[i]) + '}');
        if (node.c[i]) toks.push(cm(node.c[i]));
        (node.v[i] || []).forEach(sub => { toks.push('('); emit(sub, base + i); toks.push(')'); });
      });
    })(Object.assign({ m: g.moves || [], c: {}, n: {}, v: {} }, g.ann || {}, { m: g.moves || [] }), 0, true);
    toks.push(h.Result);
    let body = '', line = '';
    for (const t of toks) {
      const glue = t === ')' || line.endsWith('(') ? '' : ' ';
      if ((line + glue + t).length > 78 && line) { body += line + '\n'; line = t; } else line += (line ? glue : '') + t;
    }
    return out + body + line + '\n';
  }

  /* ---------- Board UI ---------- */
  const IC = {
    first: '<path d="M18 18l-6-6 6-6M7 6v12"/>', prev: '<path d="M15 18l-6-6 6-6"/>',
    next: '<path d="M9 18l6-6-6-6"/>', last: '<path d="M6 18l6-6-6-6M17 6v12"/>',
    flip: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>',
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>'
  };
  const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

  class BoardUI {
    constructor(host, opts) {
      this.host = host; this.opts = opts || {};
      this.flipped = false; this.sel = null; this.drag = null; this.pre = null; // pre: a move chosen while the opponent is still to move
      this.startFen = START; this.main = []; this.line = this.main; this.branch = -1; this.ply = 0; this.meta = {}; this.marks = null; this.arrows = []; this.ann = null; this.vctx = null; this.maxPly = Infinity;
      this.build(); this.compute(); this.render();
    }
    build() {
      const h = this.host;
      h.innerHTML = `<div class="cb" role="application" aria-label="Chessboard"></div>
        <div class="status-line" aria-live="polite"></div>
        <div class="ctrl">
          <button data-a="first" aria-label="First move">${svg(IC.first)}</button>
          <button data-a="prev" aria-label="Previous move">${svg(IC.prev)}</button>
          <button data-a="flip" aria-label="Flip board">${svg(IC.flip)}</button>
          <button data-a="next" aria-label="Next move">${svg(IC.next)}</button>
          <button data-a="last" aria-label="Last move">${svg(IC.last)}</button>
          ${this.opts.onMore ? `<button data-a="more" class="more-btn" aria-label="More board actions">${svg(IC.more)}</button>` : ''}
        </div>
        <div class="explore" hidden><span class="grow">Exploring your own moves</span><button class="btn sm" data-a="main">Back to game</button></div>
        <div class="ann" hidden aria-live="polite"></div>
        <div class="moves" role="list" aria-label="Moves"></div>
        ${this.opts.footer || ''}`;
      this.cb = h.querySelector('.cb');
      this.sqs = {};
      for (let f = 0; f < 8; f++) for (let r = 1; r <= 8; r++) {
        const d = document.createElement('div');
        const sq = FILES[f] + r;
        d.className = 'cb-sq ' + ((f + r) % 2 ? 'd' : 'l'); // f from 0, r from 1: a1 is dark, h1 is light
        d.dataset.sq = sq;
        this.cb.appendChild(d);
        this.sqs[sq] = d;
      }
      this.placeSquares();
      h.querySelector('.ctrl').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        const a = b.dataset.a;
        if (a === 'first') this.go(0); else if (a === 'prev') this.go(this.ply - 1);
        else if (a === 'next') this.go(this.ply + 1, true); else if (a === 'last') this.go(this.line.length);
        else if (a === 'flip') this.flip();
        else if (a === 'more' && this.opts.onMore) this.opts.onMore(this);
      });
      h.querySelector('[data-a=main]').addEventListener('click', () => this.backToMain());
      h.querySelector('.ann').addEventListener('click', e => { const b = e.target.closest('[data-var]'); if (b && this._alts) { const a = this._alts[+b.dataset.var]; if (a) this.enterVar(a.node, a.at); } });
      h.querySelector('.moves').addEventListener('click', e => {
        const b = e.target.closest('button[data-i]'); if (b) this.go(+b.dataset.i + 1);
      });
      this.cb.addEventListener('pointerdown', e => this.down(e));
      this.cb.addEventListener('pointermove', e => this.moveDrag(e));
      this.cb.addEventListener('pointerup', e => this.up(e));
      this.cb.addEventListener('pointercancel', () => { this.drag = null; this.render(); });
    }
    placeSquares() {
      for (const sq in this.sqs) {
        const d = this.sqs[sq];
        const f = FILES.indexOf(sq[0]), r = +sq[1];
        const x = this.flipped ? 7 - f : f, y = this.flipped ? r - 1 : 8 - r;
        d.style.left = x * 12.5 + '%'; d.style.top = y * 12.5 + '%';
        let c = '';
        if (y === 7) c += `<span class="cb-coord f">${sq[0]}</span>`;
        if (x === 0) c += `<span class="cb-coord r">${r}</span>`;
        d.innerHTML = c;
      }
    }
    xy(sq) { const f = FILES.indexOf(sq[0]), r = +sq[1]; return this.flipped ? [7 - f, r - 1] : [f, 8 - r]; }
    sqAt(e) {
      const b = this.cb.getBoundingClientRect();
      const x = Math.floor((e.clientX - b.left) / b.width * 8), y = Math.floor((e.clientY - b.top) / b.height * 8);
      if (x < 0 || x > 7 || y < 0 || y > 7) return null;
      return this.flipped ? FILES[7 - x] + (y + 1) : FILES[x] + (8 - y);
    }
    load(g) {
      g = g || {}; this.pre = null;
      this.startFen = g.startFen && validFen(g.startFen) ? g.startFen : START;
      this.main = (g.moves || []).slice();
      this.line = this.main; this.branch = -1; this.meta = g.meta || {}; this.ann = g.ann || null; this.vctx = null;
      this.compute();
      this.main = this.line;
      if (g.flipped !== undefined) { this.flipped = !!g.flipped; this.placeSquares(); }
      this.go(g.ply === undefined ? 0 : g.ply);
      this.changed();
    }
    state() { return { startFen: this.startFen, moves: this.main.slice(), ply: Math.min(this.ply, this.main.length), meta: this.meta, flipped: this.flipped, line: this.line.slice(), linePly: this.ply, branch: this.branch, ann: this.ann }; }
    restore(s) {
      this.pre = null; this.drag = null;
      this.startFen = s.startFen; this.main = s.moves.slice(); this.meta = s.meta || {}; this.ann = s.ann || null; this.vctx = null;
      this.flipped = !!s.flipped; this.placeSquares();
      if (s.branch >= 0 && s.line) { this.line = s.line.slice(); this.branch = s.branch; } else { this.line = this.main; this.branch = -1; }
      this.compute(); if (this.branch < 0) this.main = this.line;
      this.go(s.linePly ?? s.ply ?? 0);
    }
    compute() {
      const c = new Chess(this.startFen);
      this.fens = [c.fen()]; this.vm = [null];
      const ok = [];
      for (const san of this.line) {
        const m = (c.move(san) || c.move(san, { sloppy: true }));
        if (!m) break;
        ok.push(m.san); this.fens.push(c.fen()); this.vm.push(m);
      }
      this.line = ok;
    }
    exploring() { return this.branch >= 0; }
    go(p, anim) {
      const np = clamp(p, 0, Math.min(this.line.length, this.exploring() ? Infinity : this.maxPly));
      const doAnim = anim && np === this.ply + 1;
      this.ply = np; this.sel = null;
      this.render(doAnim ? this.vm[np] : null);
    }
    flip() { this.flipped = !this.flipped; this.placeSquares(); this.render(); this.changed(); }
    backToMain() {
      if (!this.exploring()) return;
      const b = this.branch;
      this.line = this.main; this.branch = -1; this.vctx = null; this.compute(); this.main = this.line;
      this.go(b); this.changed();
    }
    pos() { return new Chess(this.fens[this.ply]); }
    targets(sq) { return this.waiting() ? this.preTargets(sq) : this.pos().moves({ square: sq, verbose: true }); }
    /* Pre-moves. A trainer sets this.premove = () => your colour ('w' / 'b'), or null when they are off.
       While the opponent is to move you can pick your next move; firePre() plays it if it is legal by then. */
    waiting() { const s = this.premove && this.premove(); return s && this.pos().turn() !== s ? s : null; }
    // every square the piece could reach on an open board: what stands in the way may be gone after the opponent's move
    preTargets(sq) {
      const c = this.pos(), p = c.get(sq), f = FILES.indexOf(sq[0]), r = +sq[1], out = [];
      if (!p) return out;
      const up = p.color === 'w' ? 1 : -1, home = p.color === 'w' ? 1 : 8, rights = this.fens[this.ply].split(' ')[2];
      for (let x = 0; x < 8; x++) for (let y = 1; y <= 8; y++) {
        const dx = Math.abs(x - f), dy = Math.abs(y - r); if (!dx && !dy) continue;
        const line = !dx || !dy, diag = dx === dy;
        const ok = p.type === 'n' ? dx * dy === 2 : p.type === 'b' ? diag : p.type === 'r' ? line : p.type === 'q' ? line || diag
          : p.type === 'k' ? Math.max(dx, dy) === 1 || (r === home && f === 4 && !dy && dx === 2 && rights.includes((x > f ? 'k' : 'q')[p.color === 'w' ? 'toUpperCase' : 'toLowerCase']()))
          : (y - r === up && dx <= 1) || (!dx && y - r === 2 * up && r === home + up);
        if (ok) out.push({ from: sq, to: FILES[x] + y });
      }
      return out;
    }
    setPre(from, to) { this.pre = { from, to }; this.sel = null; this.drag = null; this.render(); }
    firePre() {
      const p = this.pre; if (!p) return;
      setTimeout(() => { // a moment to see the opponent's move
        if (this.pre !== p) return; // cancelled, replaced or a new position
        const s = this.premove && this.premove(); if (!s || this.pos().turn() !== s) return;
        this.pre = null; this.sel = null; this.drag = null;
        const t = this.targets(p.from).filter(m => m.to === p.to);
        if (t.length) this.tryMove(p.from, p.to, t); else this.render();
      }, 160);
    }
    down(e) {
      if (this.promoEl) return;
      const sq = this.sqAt(e); if (!sq) return;
      e.preventDefault();
      const wait = this.waiting();
      this.pre = null; // any tap takes back the pre-move
      if (this.sel && this.sel !== sq) {
        const t = this.targets(this.sel).filter(m => m.to === sq);
        if (t.length) { this.tryMove(this.sel, sq, t); return; }
      }
      const c = this.pos(); const p = c.get(sq);
      if (p && p.color === (wait || c.turn())) {
        const was = this.sel === sq;
        this.sel = sq; this.render();
        const el = this.cb.querySelector(`.pc[data-sq="${sq}"]`);
        if (el) {
          this.drag = { sq, el, x: e.clientX, y: e.clientY, moved: false, was };
          try { this.cb.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        }
      } else { this.sel = null; this.render(); }
    }
    moveDrag(e) {
      const d = this.drag; if (!d) return;
      d.mx = e.clientX; d.my = e.clientY;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
      d.moved = true; this.lift(d);
    }
    lift(d) { // the dragged piece follows the finger
      const b = this.cb.getBoundingClientRect(), s = b.width / 8;
      d.el.classList.add('drag');
      d.el.style.transform = `translate(${d.mx - b.left - s / 2}px,${d.my - b.top - s / 2}px) scale(1.12)`;
    }
    up(e) {
      const d = this.drag; this.drag = null;
      if (!d) return;
      if (d.moved) {
        const sq = this.sqAt(e);
        const t = sq && sq !== d.sq ? this.targets(d.sq).filter(m => m.to === sq) : [];
        if (t.length) { this.tryMove(d.sq, sq, t, true); return; }
        this.render();
      } else if (d.was) { this.sel = null; this.render(); }
    }
    tryMove(from, to, cands, dragged) {
      if (this.waiting()) { this.setPre(from, to); return; }
      if (cands.some(m => m.promotion)) { this.askPromo(from, to); return; }
      this.apply(from, to, undefined, !dragged);
    }
    askPromo(from, to) {
      const color = this.pos().turn();
      const el = document.createElement('div');
      el.className = 'cb-promo';
      el.innerHTML = '<div>' + ['q', 'r', 'b', 'n'].map(p => `<button class="pc-${color}${p}" data-p="${p}" aria-label="Promote to ${({ q: 'queen', r: 'rook', b: 'bishop', n: 'knight' })[p]}"></button>`).join('') + '</div>';
      el.addEventListener('pointerdown', ev => ev.stopPropagation());
      el.addEventListener('click', ev => {
        const b = ev.target.closest('button');
        el.remove(); this.promoEl = null;
        if (b) this.apply(from, to, b.dataset.p, false); else { this.sel = null; this.render(); }
      });
      this.cb.appendChild(el); this.promoEl = el;
    }
    apply(from, to, promo, anim) {
      const c = this.pos();
      const m = c.move({ from, to, promotion: promo || 'q' });
      if (!m) return;
      const s = this.premove && this.premove(), k = this.sel; // the opponent moves while you hold or picked a piece: keep it, unless it was taken
      const keep = s && m.color !== s && k && c.get(k) && c.get(k).color === s;
      if (!keep) { this.sel = null; this.drag = null; }
      if (this.intercept) { this.render(); this.intercept(m); return; } // e.g. guess-the-move checks the move first
      if (this.line[this.ply] === m.san) { this.go(this.ply + 1, anim); if (keep) { this.sel = k; this.render(); } return; }
      if (this.ply === this.line.length && !this.exploring()) {
        this.main.push(m.san); this.line = this.main;
      } else {
        if (!this.exploring()) { this.branch = this.ply; this.main = this.line.slice(); }
        this.line = this.line.slice(0, this.ply).concat(m.san);
      }
      this.fens = this.fens.slice(0, this.ply + 1); this.vm = this.vm.slice(0, this.ply + 1);
      this.fens.push(c.fen()); this.vm.push(m);
      this.ply++;
      this.render(anim ? m : null);
      this.changed();
    }
    // append SAN moves at a given ply of the main line (used for book fragments / typed moves)
    extendAt(ply, sans) {
      if (this.exploring()) { this.line = this.main; this.branch = -1; }
      const base = this.main.slice(0, ply);
      const p = playMoves(this.startFen, base);
      if (p.moves.length !== base.length) return 0;
      const q = playMoves(p.fen, sans);
      if (!q.moves.length) return 0;
      this.line = base.concat(q.moves); this.compute(); this.main = this.line;
      this.go(ply); this.changed();
      return q.moves.length;
    }
    changed() { if (this.opts.onChange) this.opts.onChange(this); }
    // the annotated line the board is on: the game itself, or a variation the reader stepped into
    annCtx() {
      if (!this.ann) return null;
      const root = Object.assign({ c: {}, n: {}, v: {} }, this.ann, { m: this.main });
      if (!this.exploring()) return { node: root, base: 0, len: this.main.length };
      if (!this.vctx) return { node: root, base: 0, len: this.branch };
      const { node, base } = this.vctx;
      let k = 0; while (k < node.m.length && this.line[base + k] === node.m[k]) k++;
      return { node, base, len: k };
    }
    enterVar(node, at) {
      if (!this.exploring()) { this.branch = at; }
      this.line = this.line.slice(0, at).concat(node.m);
      this.vctx = { node, base: at };
      this.compute(); this.go(at + 1, true); this.changed();
    }
    nagAt(i) {
      const a = this.annCtx(); if (!a) return null;
      const r = i - a.base; if (r < 0 || r >= a.len) { if (a.base && i < a.base && this.ann && this.ann.n) return this.ann.n[i] || null; return null; }
      return a.node.n && a.node.n[r] || null;
    }
    renderAnn() {
      const box = this.host.querySelector('.ann'); if (!box) return;
      const a = this.annCtx();
      this._alts = [];
      if (!a || this.opts.noAnn) { box.hidden = true; box.innerHTML = ''; return; }
      const rel = this.ply - a.base;
      let comment = '', nags = [];
      if (rel === 0 && a.node.pre && (a.base === 0 || this.vctx)) comment = a.node.pre;
      else if (rel > 0 && rel <= a.len) { comment = a.node.c[rel - 1] || ''; nags = a.node.n[rel - 1] || []; }
      if (rel >= 0 && rel <= a.len && a.node.v[rel]) {
        for (const sub of a.node.v[rel]) this._alts.push({ node: sub, at: this.ply });
      }
      const fen = this.startFen;
      const label = (sub, at) => sanText(fen, this.line.slice(0, at).concat(sub.m), at, 4) + (sub.m.length > 4 ? ' …' : '');
      const ev = nags.filter(n => n > 6).map(n => NAG_SYM[n]).filter(Boolean).join(' ');
      box.hidden = !comment && !this._alts.length && !ev;
      box.innerHTML = (comment || ev ? `<p class="ann-c">${ev ? `<b class="ann-ev">${esc(ev)}</b> ` : ''}${esc(comment)}</p>` : '') +
        (this._alts.length ? `<div class="ann-vars"><span class="ann-l">${this._alts.length > 1 ? 'Variations' : 'Variation'}</span>${this._alts.map((x, i) => `<button class="ann-var" data-var="${i}">${esc(label(x.node, x.at))}</button>`).join('')}</div>` : '');
    }
    // move-quality marks for the main line: marks[i] = {cls, sym, label}
    setMarks(m) { this.marks = m; this.render(); }
    markAt(i) { return this.marks && (!this.exploring() || i < this.branch) ? this.marks[i] : null; }
    playUci(u) { if (!u || u.length < 4) return; this.apply(u.slice(0, 2), u.slice(2, 4), u[4], true); }
    curFen() { return this.fens[this.ply]; }
    setArrows(list) {
      this.arrows = list || [];
      let g = this.cb.querySelector('.cb-arrows');
      if (!this.arrows.length) { if (g) g.remove(); return; }
      if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); g.setAttribute('class', 'cb-arrows'); g.setAttribute('viewBox', '0 0 8 8'); g.setAttribute('aria-hidden', 'true'); }
      this.cb.appendChild(g);
      g.innerHTML = this.arrows.map(a => {
        if (a.ring) { const [rx, ry] = this.xy(a.from); return `<circle cx="${rx + .5}" cy="${ry + .5}" r=".44" fill="none" stroke="${a.color}" stroke-width=".09" opacity="${a.opacity ?? .9}"/>`; }
        const [x1, y1] = this.xy(a.from), [x2, y2] = this.xy(a.to);
        const ax = x1 + .5, ay = y1 + .5, bx = x2 + .5, by = y2 + .5;
        const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
        const ex = bx - ux * .42, ey = by - uy * .42, hw = .26;
        const op = a.opacity ?? .8;
        return `<g fill="${a.color}" stroke="${a.color}" opacity="${op}"><line x1="${ax + ux * .1}" y1="${ay + uy * .1}" x2="${ex}" y2="${ey}" stroke-width="${a.w || .17}" stroke-linecap="round"/>` +
          `<polygon points="${bx - ux * .08},${by - uy * .08} ${ex - uy * hw},${ey + ux * hw} ${ex + uy * hw},${ey - ux * hw}" stroke="none"/></g>`;
      }).join('');
    }
    render(anim) {
      const fen = this.fens[this.ply];
      const c = new Chess(fen);
      const last = this.vm[this.ply];
      for (const sq in this.sqs) this.sqs[sq].classList.remove('last', 'sel', 'chk', 'pre');
      if (this.pre) { this.sqs[this.pre.from].classList.add('pre'); this.sqs[this.pre.to].classList.add('pre'); }
      this.cb.querySelectorAll('.dot,.ring2,.cb-badge,.cb-arrows').forEach(n => n.remove());
      this.cb.querySelectorAll('.pc').forEach(n => n.remove());
      if (last) {
        this.sqs[last.from].classList.add('last'); this.sqs[last.to].classList.add('last');
        const mk = this.markAt(this.ply - 1);
        if (mk && mk.sym) { const b = document.createElement('span'); b.className = 'cb-badge q-' + mk.cls; b.textContent = mk.sym; b.title = mk.label || ''; this.sqs[last.to].appendChild(b); }
      }
      if (this.sel) {
        this.sqs[this.sel].classList.add('sel');
        for (const m of this.targets(this.sel)) {
          const s = document.createElement('span');
          s.className = c.get(m.to) ? 'ring2' : 'dot';
          this.sqs[m.to].appendChild(s);
        }
      }
      if (c.in_check()) {
        const t = c.turn();
        for (const sq in this.sqs) { const p = c.get(sq); if (p && p.type === 'k' && p.color === t) this.sqs[sq].classList.add('chk'); }
      }
      const frag = document.createDocumentFragment();
      let animEl = null;
      for (const sq in this.sqs) {
        const p = c.get(sq); if (!p) continue;
        const el = document.createElement('div');
        el.className = `pc pc-${p.color}${p.type}`;
        el.dataset.sq = sq;
        const [x, y] = this.xy(sq);
        if (anim && anim.to === sq) {
          const [fx, fy] = this.xy(anim.from);
          el.style.transition = 'none';
          el.style.transform = `translate(${fx * 100}%,${fy * 100}%)`;
          animEl = [el, x, y];
        } else el.style.transform = `translate(${x * 100}%,${y * 100}%)`;
        frag.appendChild(el);
      }
      this.cb.appendChild(frag);
      if (this.drag) { const d = this.drag; d.el = this.cb.querySelector(`.pc[data-sq="${d.sq}"]`); if (!d.el) this.drag = null; else if (d.moved) this.lift(d); }
      if (anim && window.ChessSound) window.ChessSound.move(anim, c);
      if (animEl) {
        const [el, x, y] = animEl;
        void el.offsetWidth;
        el.style.transition = '';
        el.style.transform = `translate(${x * 100}%,${y * 100}%)`;
      }
      // status
      let st = '';
      if (c.in_checkmate()) st = 'Checkmate';
      else if (c.in_stalemate()) st = 'Stalemate';
      else if (c.in_draw()) st = 'Draw';
      else st = (c.turn() === 'w' ? 'White' : 'Black') + ' to move' + (c.in_check() ? ' (check)' : '');
      const tot = this.line.length;
      this.host.querySelector('.status-line').textContent = st + (tot && this.maxPly === Infinity ? ` · move ${this.ply}/${tot}` : '');
      const ex = this.host.querySelector('.explore');
      ex.hidden = !this.exploring() || !!this.opts.noExplore;
      ex.querySelector('.grow').textContent = this.vctx && this.annCtx() && this.annCtx().len > 0 ? 'Viewing a variation from the book' : 'Exploring your own moves';
      this.renderAnn();
      const ctrl = this.host.querySelectorAll('.ctrl button');
      ctrl[0].disabled = ctrl[1].disabled = this.ply === 0;
      ctrl[3].disabled = ctrl[4].disabled = this.ply >= Math.min(tot, this.exploring() ? Infinity : this.maxPly);
      this.renderMoves();
      if (this.opts.onPos) this.opts.onPos(this);
    }
    renderMoves() {
      const box = this.host.querySelector('.moves');
      if (!this.line.length) { box.innerHTML = '<div class="empty-m">No moves yet. Drag or tap pieces to play, or load a game.</div>'; return; }
      let h = '';
      const a = this.annCtx();
      const shown = this.exploring() ? this.line.length : Math.min(this.line.length, this.maxPly);
      if (!shown) { box.innerHTML = '<div class="empty-m">Make your move on the board.</div>'; return; }
      this.line.slice(0, shown).forEach((m, i) => {
        const l = moveLabel(this.startFen, i);
        const cur = i === this.ply - 1 ? ' cur' : '';
        if (!l.black) h += `<span class="n">${l.n}.</span>`;
        else if (i === 0) h += `<span class="n">${l.n}.</span><span class="n">…</span>`;
        const mk = this.markAt(i);
        const nag = (this.nagAt(i) || []).map(n => n <= 6 ? NAG_SYM[n] : '').join('');
        let mark = '';
        if (a) { const r = i - a.base; if (r >= 0 && r < a.len) { if (a.node.c[r]) mark += '<i class="am-c" title="Comment"></i>'; if (a.node.v[r]) mark += '<i class="am-v" title="Alternatives in the book"></i>'; } }
        h += `<button data-i="${i}" class="${cur}${mk ? ' q-' + mk.cls : ''}" role="listitem"${mk && mk.label ? ` aria-label="${esc(m + ', ' + mk.label)}"` : ''}>${esc(m)}${nag ? `<span class="nag">${esc(nag)}</span>` : ''}${mk && mk.sym && mk.list ? `<sup>${esc(mk.sym)}</sup>` : ''}${mark}</button>`;
      });
      box.innerHTML = h;
      const cur = box.querySelector('.cur');
      if (cur) {
        const t = cur.offsetTop; if (t < box.scrollTop || t > box.scrollTop + box.clientHeight - 30) box.scrollTop = t - box.clientHeight / 2;
        const l = cur.offsetLeft; if (l < box.scrollLeft || l > box.scrollLeft + box.clientWidth - 60) box.scrollLeft = l - box.clientWidth / 2;
      } else if (this.ply === 0) { box.scrollTop = 0; box.scrollLeft = 0; }
    }
  }

  function miniBoardHTML(fen) {
    const c = new Chess(fen || START);
    let h = '<div style="display:grid;grid-template-columns:repeat(8,1fr);width:100%;height:100%">';
    for (let r = 8; r >= 1; r--) for (let f = 0; f < 8; f++) {
      const sq = FILES[f] + r; const p = c.get(sq);
      h += `<span style="background:${(f + r) % 2 ? 'var(--dark-sq)' : 'var(--light-sq)'}"><span class="${p ? 'pc-' + p.color + p.type : ''}" style="display:block;width:100%;height:100%;background-size:100%"></span></span>`;
    }
    return h + '</div>';
  }

  window.ChessKit = { NAG_SYM, START, BoardUI, detectGames, parsePgn, toPgn, playMoves, validFen, sanText, moveLabel, startHalf, halfOf, miniBoardHTML, normalizeText };
})();

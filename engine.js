/* Stockfish wrapper. Stockfish (GPLv3) by the Stockfish developers; stockfish.js build by Nathan Rugg.
   Loads the local single-threaded "lite" WASM build first; if that is missing it tries the same build
   from jsDelivr, then the pure-JavaScript (asm.js) build, which works where WebAssembly can't be fetched. */
(function () {
  'use strict';
  const CDN = 'https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/';
  const here = f => new URL(f, location.href).href;
  const FLAVORS = [
    { name: 'Stockfish 19 lite', make: () => blobWorker(here('vendor/stockfish.js'), here('vendor/stockfish.wasm')) },
    { name: 'Stockfish 19 lite', make: () => blobWorker(CDN + 'stockfish-19-lite-single.js', CDN + 'stockfish-19-lite-single.wasm') },
    { name: 'Stockfish 19 (compatibility mode)', slow: true, make: () => blobWorker(CDN + 'stockfish-19-asm.js') }
  ];
  // A tiny wrapper worker: loads the engine and reports load failures (including a failed
  // WebAssembly download, which surfaces only as an unhandled promise rejection) right away.
  function blobWorker(js, wasm) {
    const src = `self.addEventListener('unhandledrejection',function(e){e.preventDefault();postMessage('__sf_fail')});` +
      `try{importScripts(${JSON.stringify(js)})}catch(e){postMessage('__sf_fail')}`;
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    return new Worker(url + (wasm ? '#' + encodeURIComponent(wasm) : ''));
  }

  const E = {
    ready: false, name: '', slow: false, failed: false,
    w: null, starting: null, job: null, queue: null, listeners: new Set()
  };

  function tryFlavor(i) {
    return new Promise((res, rej) => {
      let w;
      try { w = FLAVORS[i].make(); } catch (e) { rej(e); return; }
      let done = false;
      const fail = err => { if (done) return; done = true; clearTimeout(t); try { w.terminate(); } catch (e) { /* */ } rej(err || new Error('engine failed')); };
      const t = setTimeout(() => fail(new Error('timeout')), i === 2 ? 40000 : 20000);
      w.onerror = ev => { if (ev && ev.preventDefault) ev.preventDefault(); fail(new Error((ev && ev.message) || 'worker error')); };
      w.onmessage = ev => {
        const line = String(ev.data);
        if (line === '__sf_fail') { fail(new Error('engine failed to load')); return; }
        if (line === 'uciok') { w.postMessage('isready'); return; }
        if (line === 'readyok' && !done) {
          done = true; clearTimeout(t);
          w.onerror = () => { E.ready = false; E.failed = true; E.w = null; if (E.job) { const j = E.job; E.job = null; j.rej(new Error('engine stopped')); } notify(); };
          w.onmessage = e2 => onLine(String(e2.data));
          res({ w, f: FLAVORS[i] });
        }
      };
      w.postMessage('uci');
    });
  }
  async function start() {
    if (E.ready) return true;
    if (E.starting) return E.starting;
    E.starting = (async () => {
      for (let i = 0; i < FLAVORS.length; i++) {
        try {
          const r = await tryFlavor(i);
          E.w = r.w; E.name = r.f.name; E.slow = !!r.f.slow; E.ready = true; E.failed = false;
          send('setoption name UCI_AnalyseMode value true');
          notify();
          return true;
        } catch (e) { /* try next */ }
      }
      E.failed = true; notify(); return false;
    })();
    const ok = await E.starting; E.starting = null; return ok;
  }
  function send(cmd) { if (E.w) E.w.postMessage(cmd); }
  function notify() { E.listeners.forEach(f => { try { f(E); } catch (e) { /* */ } }); }

  /* ---- searches: one at a time; a new request stops the running one ---- */
  function onLine(line) {
    const j = E.job; if (!j) return;
    if (line.startsWith('info ') && line.includes(' pv ') && line.includes(' score ')) {
      const t = line.split(/\s+/);
      let depth = 0, k = 0, kind = '', v = 0, bound = false, pv = null;
      for (let i = 1; i < t.length; i++) {
        const w = t[i];
        if (w === 'depth') depth = +t[++i];
        else if (w === 'multipv') k = (+t[++i] || 1) - 1;
        else if (w === 'score') { kind = t[++i]; v = +t[++i]; }
        else if (w === 'upperbound' || w === 'lowerbound') bound = true;
        else if (w === 'pv') { pv = t.slice(i + 1); break; }
      }
      if (bound || !pv || !pv.length || (kind !== 'cp' && kind !== 'mate')) return;
      const sign = j.turn === 'w' ? 1 : -1; // store from White's point of view
      j.lines[k] = { depth, cp: kind === 'cp' ? v * sign : null, mate: kind === 'mate' ? v * sign : null, pv };
      j.depth = Math.max(j.depth, depth);
      if (j.onInfo && !j.stopping) j.onInfo(result(j));
    } else if (line.startsWith('bestmove')) {
      E.job = null;
      const bm = line.split(/\s+/)[1];
      const r = result(j); r.best = bm && bm !== '(none)' ? bm : null;
      j.res(r);
      if (E.queue) { const q = E.queue; E.queue = null; run(q); }
    }
  }
  function result(j) { return { fen: j.fen, depth: j.depth, lines: j.lines.filter(Boolean).map(l => Object.assign({}, l)), stopped: !!j.stopping }; }
  function run(job) {
    E.job = job;
    send('stop');
    send('setoption name MultiPV value ' + job.multipv);
    send('position fen ' + job.fen);
    send(job.movetime ? 'go movetime ' + job.movetime : 'go depth ' + job.depth0 + (job.maxtime ? ' movetime ' + job.maxtime : ''));
  }
  // maxtime (ms) ends a depth search early: with few pieces left a deep one can take minutes
  // analyse(fen, {depth, maxtime, multipv, movetime, onInfo}) -> Promise<{lines, best, depth}>
  async function analyse(fen, o = {}) {
    const term = terminal(fen);
    if (term) return term;
    if (!(await start())) throw new Error('Stockfish could not start on this device');
    return new Promise((res, rej) => {
      const job = { fen, turn: fen.split(' ')[1] || 'w', depth0: o.depth || 16, movetime: o.movetime || 0, maxtime: o.maxtime || 0, multipv: o.multipv || 1, onInfo: o.onInfo, lines: [], depth: 0, res, rej };
      if (E.job) {
        E.job.stopping = true;
        if (E.queue) E.queue.res(Object.assign(result(E.queue), { best: null, cancelled: true }));
        E.queue = job; send('stop');
      } else run(job);
    });
  }
  function stop() {
    if (E.queue) { E.queue.res(Object.assign(result(E.queue), { best: null, cancelled: true })); E.queue = null; }
    if (E.job) { E.job.stopping = true; send('stop'); }
  }
  // game-over positions need no engine
  function terminal(fen) {
    let c; try { c = new Chess(fen); } catch (e) { return null; }
    if (c.in_checkmate()) { return { fen, depth: 0, lines: [{ depth: 0, cp: null, mate: null, mated: c.turn(), pv: [] }], best: null, over: 'mate' }; }
    if (c.in_draw() || c.in_stalemate()) return { fen, depth: 0, lines: [{ depth: 0, cp: 0, mate: null, pv: [] }], best: null, over: 'draw' };
    return null;
  }

  /* ---- scoring helpers (all from White's point of view) ---- */
  function cpOf(l) {
    if (!l) return 0;
    if (l.mated) return l.mated === 'w' ? -10000 : 10000;
    if (l.mate != null) return l.mate > 0 ? 10000 - l.mate * 10 : -10000 - l.mate * 10;
    return l.cp;
  }
  function fmt(l) {
    if (!l) return '';
    if (l.mated) return l.mated === 'w' ? '0-1' : '1-0';
    if (l.mate != null) return (l.mate > 0 ? '+M' : '-M') + Math.abs(l.mate);
    const v = l.cp / 100;
    return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
  }
  // expected score for White, 0..100 (same curve lichess uses)
  function winPct(l) { const cp = Math.max(-1000, Math.min(1000, cpOf(l))); return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1); }
  function uciToSan(fen, uciMoves, max) {
    const c = new Chess(fen); const out = [];
    for (const u of uciMoves.slice(0, max || 99)) {
      const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
      if (!m) break; out.push(m.san);
    }
    return out;
  }

  window.Engine = { start, analyse, stop, state: E, onChange: f => { E.listeners.add(f); return () => E.listeners.delete(f); }, cpOf, fmt, winPct, uciToSan };
})();

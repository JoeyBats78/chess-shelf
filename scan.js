/* Chess Shelf: read a chess diagram from a picture (book page, scan or photo).
   Everything runs on the device; no network.
   1. find the board (its frame, or the block of dark squares) and its four corners
   2. straighten it to a square (perspective warp)
   3. describe each square as a small blurred grid and compare it with piece pictures
      from the bundled piece sets, plus examples learned from your earlier corrections */
(function () {
  'use strict';
  const N = 20;                 // feature grid per square (N x N)
  const S = 480;                // size of the straightened board, in pixels
  const INSET = 0.07;           // part of each square's edge that is ignored
  const PIECES = ['wp', 'wn', 'wb', 'wr', 'wq', 'wk', 'bp', 'bn', 'bb', 'br', 'bq', 'bk'];
  const FILES = 'abcdefgh';

  /* ---------- pixels ---------- */
  function toCanvas(src, maxSide) {
    const w0 = src.naturalWidth || src.videoWidth || src.width, h0 = src.naturalHeight || src.videoHeight || src.height;
    const k = maxSide && Math.max(w0, h0) > maxSide ? maxSide / Math.max(w0, h0) : 1;
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k));
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    x.imageSmoothingQuality = 'high';
    x.drawImage(src, 0, 0, c.width, c.height);
    return c;
  }
  // darkness 0 (white) .. 1 (black)
  function darkness(canvas) {
    const w = canvas.width, h = canvas.height;
    const px = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
    const d = new Float32Array(w * h);
    for (let i = 0, j = 0; i < d.length; i++, j += 4) {
      const a = px[j + 3] / 255;
      const g = (0.299 * px[j] + 0.587 * px[j + 1] + 0.114 * px[j + 2]) / 255;
      d[i] = 1 - (g * a + 1 - a);
    }
    return { d, w, h };
  }
  function otsu(vals) {
    const hist = new Float64Array(256); let n = 0;
    for (const v of vals) { hist[Math.max(0, Math.min(255, Math.round(v * 255)))]++; n++; }
    let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
    let sB = 0, wB = 0, best = 0, t = 128;
    for (let i = 0; i < 256; i++) {
      wB += hist[i]; if (!wB) continue;
      const wF = n - wB; if (!wF) break;
      sB += i * hist[i];
      const mB = sB / wB, mF = (sum - sB) / wF, between = wB * wF * (mB - mF) * (mB - mF);
      if (between > best) { best = between; t = i; }
    }
    return t / 255;
  }

  /* ---------- 1. find the board ---------- */
  // returns four corners [tl, tr, br, bl] in the canvas' pixels, or null.
  // opts.near [x, y]: only a board that contains this point (a double-tap on the page)
  function detect(canvas, opts) {
    const small = toCanvas(canvas, 900), k = canvas.width / small.width;
    const near = opts && opts.near ? [opts.near[0] / k, opts.near[1] / k] : null;
    const { d, w, h } = darkness(small);
    const t = Math.min(0.75, Math.max(0.35, otsu(d))), t0 = t;
    const lab = new Int32Array(w * h); let next = 0;
    const stack = new Int32Array(w * h);
    let best = null;
    const minSide = Math.max(48, Math.min(w, h) * 0.12);
    for (let i = 0; i < d.length; i++) {
      if (d[i] <= t || lab[i]) continue;
      next++; let sp = 0; stack[sp++] = i; lab[i] = next;
      let cnt = 0, x0 = w, y0 = h, x1 = 0, y1 = 0;
      let tl = Infinity, br = -Infinity, tr = -Infinity, bl = Infinity, pTL = 0, pBR = 0, pTR = 0, pBL = 0;
      while (sp) {
        const p = stack[--sp], x = p % w, y = (p - x) / w; cnt++;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        const s1 = x + y, s2 = x - y;
        if (s1 < tl) { tl = s1; pTL = p; } if (s1 > br) { br = s1; pBR = p; }
        if (s2 > tr) { tr = s2; pTR = p; } if (s2 < bl) { bl = s2; pBL = p; }
        for (let dy = -1; dy <= 1; dy++) {
          const yy = y + dy; if (yy < 0 || yy >= h) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx; if (xx < 0 || xx >= w || (!dx && !dy)) continue;
            const q = yy * w + xx;
            if (!lab[q] && d[q] > t) { lab[q] = next; stack[sp++] = q; }
          }
        }
      }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      if (bw < minSide || bh < minSide) continue;
      const asp = bw / bh; if (asp < 0.75 || asp > 1.33) continue;
      const fill = cnt / (bw * bh);
      if (fill < 0.015 || fill > 0.8) continue;
      // the frame of a diagram: few pixels near the middle of the box
      if (near && !(near[0] >= x0 - 6 && near[0] <= x1 + 6 && near[1] >= y0 - 6 && near[1] <= y1 + 6)) continue;
      const score = bw * bh;
      if (!best || score > best.score) {
        const pt = p => [p % w, (p - p % w) / w];
        best = { score, box: [x0, y0, x1 + 1, y1 + 1], ext: [pt(pTL), pt(pTR), pt(pBR), pt(pBL)] };
      }
    }
    if (!best) return null;
    const [x0, y0, x1, y1] = best.box, size = Math.max(x1 - x0, y1 - y0);
    const boxC = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    // a frame (straight, tilted or in perspective): its extreme points are the corners, and its edges are dark lines.
    // a board without a frame (only dark squares touching at their corners): the extreme points miss the light corner squares, use the box
    const ext = best.ext;
    const darkAt = (x, y) => { let m = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = Math.round(x) + dx, yy = Math.round(y) + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h) m = Math.max(m, d[yy * w + xx]); } return m; };
    let on = 0, all = 0;
    for (let i = 0; i < 4; i++) {
      const a = ext[i], b = ext[(i + 1) % 4];
      for (let t = 0.05; t < 0.96; t += 0.03) { all++; if (darkAt(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) > t0) on++; }
    }
    const framed = on / all > 0.85 && Math.min(...[0, 1, 2, 3].map(i => Math.hypot(ext[i][0] - ext[(i + 1) % 4][0], ext[i][1] - ext[(i + 1) % 4][1]))) > size * 0.5;
    const q = framed ? ext.map((p, i) => [p[0] + (i === 1 || i === 2 ? 1 : 0), p[1] + (i >= 2 ? 1 : 0)]) : boxC;
    return q.map(p => [p[0] * k, p[1] * k]);
  }

  /* ---------- 2. straighten ---------- */
  function squareToQuad(q) {
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
    const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    let a, b, c, d, e, f, g, h;
    if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) { a = x1 - x0; b = x3 - x0; c = x0; d = y1 - y0; e = y3 - y0; f = y0; g = 0; h = 0; }
    else {
      const den = dx1 * dy2 - dx2 * dy1;
      g = (dx3 * dy2 - dx2 * dy3) / den; h = (dx1 * dy3 - dx3 * dy1) / den;
      a = x1 - x0 + g * x1; b = x3 - x0 + h * x3; c = x0; d = y1 - y0 + g * y1; e = y3 - y0 + h * y3; f = y0;
    }
    return (u, v) => { const z = g * u + h * v + 1; return [(a * u + b * v + c) / z, (d * u + e * v + f) / z]; };
  }
  function warp(canvas, quad, size = S) {
    const sw = canvas.width, sh = canvas.height;
    const src = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, sw, sh).data;
    const out = document.createElement('canvas'); out.width = out.height = size;
    const ox = out.getContext('2d', { willReadFrequently: true }), img = ox.createImageData(size, size), o = img.data;
    const map = squareToQuad(quad);
    // 2x2 samples per output pixel, so thin lines survive shrinking
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      let r = 0, gg = 0, b = 0;
      for (const [sx, sy] of [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]) {
        const [px, py] = map((x + sx) / size, (y + sy) / size);
        const fx = Math.min(sw - 1.001, Math.max(0, px - 0.5)), fy = Math.min(sh - 1.001, Math.max(0, py - 0.5));
        const ix = fx | 0, iy = fy | 0, ax = fx - ix, ay = fy - iy;
        const i00 = (iy * sw + ix) * 4, i10 = i00 + 4, i01 = i00 + sw * 4, i11 = i01 + 4;
        for (let ch = 0; ch < 3; ch++) {
          const v = (src[i00 + ch] * (1 - ax) + src[i10 + ch] * ax) * (1 - ay) + (src[i01 + ch] * (1 - ax) + src[i11 + ch] * ax) * ay;
          if (ch === 0) r += v; else if (ch === 1) gg += v; else b += v;
        }
      }
      const j = (y * size + x) * 4; o[j] = r / 4; o[j + 1] = gg / 4; o[j + 2] = b / 4; o[j + 3] = 255;
    }
    ox.putImageData(img, 0, 0);
    return out;
  }
  // trim frame lines (and a second thin frame) from the edges of a straightened board
  function trimFrame(canvas) {
    const { d, w, h } = darkness(canvas);
    const lim = Math.round(w * 0.07);
    const rowDark = y => { let s = 0; for (let x = Math.round(w * 0.1); x < w * 0.9; x++) s += d[y * w + x]; return s / (w * 0.8); };
    const colDark = x => { let s = 0; for (let y = Math.round(h * 0.1); y < h * 0.9; y++) s += d[y * w + x]; return s / (h * 0.8); };
    // from the edge: maybe a few light rows, then the dark line(s) of the frame; stop at the first light row after them
    const edge = (fn, from, dir) => {
      let i = 0, last = -1;
      while (i < lim && fn(from + dir * i) < 0.7) i++;
      if (i >= Math.round(w * 0.03)) return 0;
      while (i < lim) {
        while (i < lim && fn(from + dir * i) >= 0.7) last = i++;
        let j = i; while (j < lim && j - i < 3 && fn(from + dir * j) < 0.7) j++;
        if (j < lim && j - i < 3 && fn(from + dir * j) >= 0.7) { i = j; continue; }
        break;
      }
      return last >= 0 ? last + 1 : 0;
    };
    const t = edge(rowDark, 0, 1), b = edge(rowDark, h - 1, -1), l = edge(colDark, 0, 1), r = edge(colDark, w - 1, -1);
    if (!(t || b || l || r)) return canvas;
    const out = document.createElement('canvas'); out.width = out.height = S;
    const x = out.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingQuality = 'high';
    x.drawImage(canvas, l, t, w - l - r, h - t - b, 0, 0, S, S);
    return out;
  }

  /* ---------- 3. read the squares ---------- */
  function cellVec(m, x0, y0, size) {
    const v = new Float32Array(N * N), ins = size * INSET, cs = (size - 2 * ins) / N;
    for (let gy = 0; gy < N; gy++) for (let gx = 0; gx < N; gx++) {
      const ax = x0 + ins + gx * cs, ay = y0 + ins + gy * cs;
      const xa = Math.floor(ax), xb = Math.max(xa + 1, Math.floor(ax + cs)), ya = Math.floor(ay), yb = Math.max(ya + 1, Math.floor(ay + cs));
      let s = 0, n = 0;
      for (let y = ya; y < yb && y < m.h; y++) for (let x = xa; x < xb && x < m.w; x++) { s += m.d[y * m.w + x]; n++; }
      v[gy * N + gx] = n ? s / n : 0;
    }
    return v;
  }
  function ringMedian(v) {
    const r = [];
    for (let i = 0; i < N; i++) { r.push(v[i], v[(N - 1) * N + i]); if (i && i < N - 1) r.push(v[i * N], v[i * N + N - 1]); }
    r.sort((a, b) => a - b); return r[r.length >> 1];
  }
  // share of the square that differs from its background; the outer band is left out, so a slightly misplaced grid
  // (a curved page, a photo at an angle) doesn't make an empty square look occupied
  function ink(v, bg) {
    const a = Math.round(N * 0.12), b = N - a; let n = 0;
    for (let y = a; y < b; y++) for (let x = a; x < b; x++) if (Math.abs(v[y * N + x] - bg) > 0.2) n++;
    return n / ((b - a) * (b - a));
  }
  function norm(v) {
    let m = 0; for (const x of v) m += x; m /= v.length;
    const o = new Float32Array(v.length); let s = 0;
    for (let i = 0; i < v.length; i++) { o[i] = v[i] - m; s += o[i] * o[i]; }
    s = Math.sqrt(s) || 1; for (let i = 0; i < o.length; i++) o[i] /= s;
    return o;
  }
  const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

  /* ---------- piece pictures from the bundled sets ---------- */
  function setUrls() {
    const sets = {};
    for (const sh of document.styleSheets) {
      let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      if (!rules) continue;
      for (const r of rules) {
        const sel = r.selectorText || '', bg = r.style && r.style.backgroundImage;
        if (!bg || bg.indexOf('url(') < 0) continue;
        const url = bg.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
        let m = sel.match(/^\.pc-(w|b)([pnbrqk])$/);
        if (m) { (sets.cburnett = sets.cburnett || {})[m[1] + m[2]] = url; continue; }
        m = sel.match(/\.ps-(\w+)\.ps-\w+\.pc-(w|b)([pnbrqk])/);
        if (m && m[1] !== 'cburnett') (sets[m[1]] = sets[m[1]] || {})[m[2] + m[3]] = url;
      }
    }
    for (const k of Object.keys(sets)) if (Object.keys(sets[k]).length < 12) delete sets[k];
    return sets;
  }
  // read the piece pictures straight from the piece-set style sheets (cached by the service worker)
  const SET_FILES = { cburnett: 'pieces.css', merida: 'pieces/merida.css', chessnut: 'pieces/chessnut.css', fantasy: 'pieces/fantasy.css', celtic: 'pieces/celtic.css', spatial: 'pieces/spatial.css', papercut: 'pieces/papercut.css' };
  let setsP = null;
  function loadSets() {
    if (!setsP) setsP = (async () => {
      const sets = setUrls();
      await Promise.all(Object.entries(SET_FILES).map(async ([name, file]) => {
        if (sets[name]) return;
        try {
          const css = await (await fetch(file)).text(), urls = {};
          const re = /\.pc-([wb][pnbrqk])\s*(?:,[^{]*)?\{background-image:url\((['"]?)(.*?)\2\)/g;
          let m; while ((m = re.exec(css))) if (!urls[m[1]]) urls[m[1]] = m[3];
          if (Object.keys(urls).length === 12) sets[name] = urls;
        } catch (e) { /* offline and not cached: use what we have */ }
      }));
      return sets;
    })();
    return setsP;
  }
  const imgCache = {};
  function loadImg(url) {
    if (!imgCache[url]) imgCache[url] = new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = url; });
    return imgCache[url];
  }
  const tplCache = {};
  // templates for a given light / dark square shade
  async function templates(light, dark, sets) {
    const key = light.toFixed(2) + '|' + dark.toFixed(2) + '|' + Object.keys(sets).sort().join(',');
    if (tplCache[key]) return tplCache[key];
    const C = 64, out = [];
    const c = document.createElement('canvas'); c.width = c.height = C;
    const x = c.getContext('2d', { willReadFrequently: true });
    for (const [set, urls] of Object.entries(sets)) {
      for (const p of PIECES) {
        const im = await loadImg(urls[p]); if (!im) continue;
        for (const [shade, sq] of [[light, 'l'], [dark, 'd']]) {
          for (const sc of [1, 0.84]) {
            for (const [dx, dy] of [[0, 0], [-3, 0], [3, 0], [0, -3], [0, 3]]) {
              if (sc !== 1 && (dx || dy)) continue;
              const g = Math.round((1 - shade) * 255);
              x.fillStyle = `rgb(${g},${g},${g})`; x.fillRect(0, 0, C, C);
              const s = C * sc, o = (C - s) / 2;
              x.drawImage(im, o + dx, o + dy, s, s);
              out.push({ p, sq, v: norm(cellVec(darkness(c), 0, 0, C)), set });
            }
          }
        }
      }
    }
    tplCache[key] = out;
    return out;
  }

  /* ---------- learned examples (stored per book) ---------- */
  const enc = v => { let s = ''; for (let i = 0; i < v.length; i++) s += String.fromCharCode(Math.round(Math.max(0, Math.min(1, v[i])) * 255)); return btoa(s); };
  const dec = s => { const b = atob(s), v = new Float32Array(b.length); for (let i = 0; i < b.length; i++) v[i] = b.charCodeAt(i) / 255; return v; };

  /* ---------- the whole job ---------- */
  // canvas: a straightened board (white at the bottom). learned: {samples, emptyMax, pieceMin} or null
  async function recognize(board, opts = {}) {
    const bc = trimFrame(board);
    const m = darkness(bc), cs = bc.width / 8;
    const cells = [];
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const sq = FILES[f] + (8 - r), light = (f + (8 - r)) % 2 === 0;
      const v = cellVec(m, f * cs, r * cs, cs), bg = ringMedian(v);
      let cd = 0, cn = 0;
      for (let y = Math.round(r * cs + cs * 0.4); y < r * cs + cs * 0.8; y++) for (let x = Math.round(f * cs + cs * 0.35); x < f * cs + cs * 0.65; x++) { cd += m.d[y * m.w + x]; cn++; }
      cells.push({ sq, light, v, bg, e: ink(v, bg), cd: cn ? cd / cn : 0 });
    }
    // empty or not
    const L = opts.learned || {};
    let th = Math.min(0.12, Math.max(0.035, otsu(cells.map(c => c.e * 4)) / 4));
    const med = a => { a = a.slice().sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 0; };
    const lightBg = med(cells.filter(c => c.light && c.e < th).map(c => c.bg)) || 0.02;
    const darkBg = med(cells.filter(c => !c.light && c.e < th).map(c => c.bg)) || 0.35;
    const sets = opts.sets || await loadSets();
    const tpl = await templates(Math.round(lightBg * 20) / 20, Math.round(darkBg * 20) / 20, sets);
    const learned = (L.samples || []).map(s => ({ p: s.p, sq: s.sq, v: norm(dec(s.v)), learned: true }));
    // white or black: how dark the middle of the piece is, split in two groups
    const occ = cells.filter(c => c.e >= th);
    let ct = 0.45;
    if (occ.length >= 2) {
      const vals = occ.map(c => c.cd).sort((a, b) => a - b);
      const sse = a => { if (!a.length) return 0; const mu = a.reduce((x, y) => x + y, 0) / a.length; return a.reduce((x, y) => x + (y - mu) * (y - mu), 0); };
      let best = Infinity;
      for (let i = 1; i < vals.length; i++) {
        const t = (vals[i] + vals[i - 1]) / 2; if (t < 0.33 || t > 0.7) continue;
        const e = sse(vals.slice(0, i)) + sse(vals.slice(i));
        if (e < best) { best = e; ct = t; }
      }
    }
    const map = {}, unsure = [], info = {};
    for (const c of cells) {
      info[c.sq] = { e: c.e, v: enc(c.v), light: c.light, cd: c.cd };
      if (c.e < th) continue;
      const nv = norm(c.v), want = c.light ? 'l' : 'd', col = c.cd > ct ? 'b' : 'w';
      const best = {};
      for (const t of tpl) { if (t.sq !== want || t.p[0] !== col) continue; const s = dot(nv, t.v); if (!(best[t.p] >= s)) { best[t.p] = s; if (opts.debug) (c.from = c.from || {})[t.p] = t.set; } }
      for (const t of learned) { if (t.sq !== want || t.p[0] !== col) continue; const s = dot(nv, t.v) + 0.04; if (!(best[t.p] >= s)) best[t.p] = s; }
      const ranked = Object.entries(best).sort((a, b) => b[1] - a[1]);
      if (!ranked.length) continue;
      c.ranked = ranked;
      if (opts.debug) info[c.sq].dbg = ranked.slice(0, 3).map(([p, v]) => p + '/' + (c.from || {})[p] + ':' + v.toFixed(3)).join(' ');
      map[c.sq] = ranked[0][0];
      const margin = ranked[0][1] - (ranked[1] ? ranked[1][1] : 0);
      if (ranked[0][1] < 0.55 || margin < 0.03 || Math.abs(c.e - th) < th * 0.25 || Math.abs(c.cd - ct) < 0.08) unsure.push(c.sq);
    }
    // a little chess sense: one king a side, no pawns on the first or last rank
    const fix = (sq, bad) => {
      const c = cells.find(x => x.sq === sq); if (!c || !c.ranked) return;
      const alt = c.ranked.find(([p]) => !bad(p)); if (alt) { map[sq] = alt[0]; if (!unsure.includes(sq)) unsure.push(sq); }
    };
    for (const col of 'wb') {
      const ks = Object.keys(map).filter(s => map[s] === col + 'k');
      if (ks.length > 1) {
        const sc = s => cells.find(x => x.sq === s).ranked[0][1];
        ks.sort((a, b) => sc(b) - sc(a)).slice(1).forEach(s => fix(s, p => p === col + 'k'));
      }
    }
    for (const col of 'wb') {
      // no king of this colour: the likeliest of its pieces is the king (every diagram has both kings)
      if (Object.values(map).includes(col + 'k')) continue;
      let pick = null, gap = Infinity;
      for (const c of cells) {
        if (!c.ranked || map[c.sq][0] !== col || map[c.sq][1] === 'p' && !c.ranked.some(([p]) => p[1] === 'k')) continue;
        const k = c.ranked.find(([p]) => p === col + 'k'); if (!k) continue;
        const g = c.ranked[0][1] - k[1];
        if (g < gap && g < 0.12) { gap = g; pick = c.sq; }
      }
      if (pick) { map[pick] = col + 'k'; if (!unsure.includes(pick)) unsure.push(pick); }
    }
    for (const sq of Object.keys(map)) if (map[sq][1] === 'p' && (sq[1] === '1' || sq[1] === '8')) fix(sq, p => p[1] === 'p');
    return { map, unsure, info, th, ct, image: bc };
  }
  // remember what the squares really were, to read the next diagram in this book better
  function learn(prev, info, finalMap) {
    const L = prev && prev.samples ? prev : { samples: [] };
    for (const [sq, c] of Object.entries(info)) {
      const p = finalMap[sq];
      if (!p) continue;
      const kind = c.light ? 'l' : 'd';
      const same = L.samples.filter(s => s.p === p && s.sq === kind);
      if (same.length >= 4) L.samples.splice(L.samples.indexOf(same[0]), 1);
      L.samples.push({ p, sq: kind, v: c.v });
    }
    return L;
  }

  window.ChessScan = { detect, warp, recognize, learn, toCanvas, trimFrame, setUrls, loadSets, PIECES };
})();

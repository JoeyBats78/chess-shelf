(function () {
'use strict';
const K = window.ChessKit;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmtMin = s => { const m = Math.round((s || 0) / 60); if (m < 60) return m + 'm'; const h = Math.floor(m / 60), r = m % 60; return h + 'h' + (r ? ' ' + r + 'm' : ''); };
const fmtSize = b => b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';

/* ---------------- icons ---------------- */
const P = {
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  shelf: '<path d="M3 20h18M3 4h18"/><path d="M5 7h3v13H5zM9 9h3v11H9z"/><path d="M14 9.5l3-.9 3.2 11.4-3 .9z"/>',
  crown: '<path d="M4.5 17L3 7.5l5 4L12 5l4 6.5 5-4L19.5 17z"/><path d="M5 20.5h14"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
  knight: '<path d="M7 20h11M8 17h9c0-3-1.5-4.5-1.5-7.5C15.5 6 13 4 9.5 4L9 6 7 7l.5 2L6 10.5l1 2c2-1 3.2-1 4.7-2C10.5 13 8 14 8 17z"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  board: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>', fwd: '<path d="M9 18l6-6-6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>', flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>', hist: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>', list: '<path d="M4 6h16M4 12h10M4 18h6"/>', stats: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>', flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1-3.7 2.2-4.8.2 1.6 1 2.6 2 3 0-3.2-.4-5.6.8-8.2z"/>', snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 10.5l3.5-.5L6 6.8M20 13.5l-3.5.5 1.5 3.2M4 13.5l3.5.5L6 17.2M20 10.5l-3.5-.5 1.5-3.2"/>', puzzle: '<path d="M10 3h4v2.5a1.5 1.5 0 0 0 3 0V3h4v7h-2.5a1.5 1.5 0 0 0 0 3H21v8h-7v-2.5a1.5 1.5 0 0 0-3 0V21H3v-8h2.5a1.5 1.5 0 0 0 0-3H3V3h7z"/>', train: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>', note: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8.5 12h7M8.5 16h5"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', check: '<path d="M5 12l5 5 9-10"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  toc: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  zin: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>', zout: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/>',
  more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  book: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  chev: '<path d="M6 9l6 6 6-6"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1-4 4-6 8-6s7 2 8 6"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  keys: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7M8 21v-7h8v7"/>',
  grid: '<path d="M4 4h16v16H4z"/><path d="M4 12h16M12 4v16"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', engine: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 13h10"/><path d="M9.5 16.5h5" opacity=".6"/>', sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', note: '<path d="M5 3h10l4 4v14H5z"/><path d="M9 10h6M9 14h6M9 18h3"/>',
  sliders: '<path d="M4 8h9M19 8h1M4 16h2M12 16h8"/><circle cx="16" cy="8" r="2.6"/><circle cx="9" cy="16" r="2.6"/>', first: '<path d="M19 6l-8 6 8 6zM6 5v14"/>', flip: '<path d="M17 3l4 4-4 4"/><path d="M3 11V9a2 2 0 0 1 2-2h16"/><path d="M7 21l-4-4 4-4"/><path d="M21 13v2a2 2 0 0 1-2 2H3"/>', palette: '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.600-2.200-.6-1.700.4-3.300 2.200-3.300H18a3 3 0 0 0 3-3C21 7 17 3 12 3z"/><circle cx="7.500" cy="11" r=".8"/><circle cx="11" cy="7.500" r=".8"/><circle cx="15.500" cy="8.500" r=".8"/>',
  cup: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5H3.500a4 4 0 0 0 4 5M17 5h3.500a4 4 0 0 1-4 5M12 14v4M8 21h8M9.500 21l.5-3h4l.5 3"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.500v4M16 2.500v4M8 14h.01M12 14h.01M16 14h.01M8 17.500h.01M12 17.500h.01"/>', pen: '<path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M18.500 2.500a2.100 2.100 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', mark: '<path d="M6 3h12v18l-6-5-6 5z"/>', speak: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
function paintIcons(root = document) {
  $$('i[data-icon]', root).forEach(i => { if (!i.firstChild) i.innerHTML = icon(i.dataset.icon); });
  const map = { rdBack: 'back', rdToc: 'toc', rdMark: 'mark', rdPrev: 'back', rdNext: 'fwd', rdTtsBtn: 'speak', ttsB: 'back', ttsF: 'fwd', ttsX: 'close', bvBack: 'back', bvMenu: 'more' };
  for (const id in map) { const el = document.getElementById(id); if (el && !el.firstChild) el.innerHTML = icon(map[id]); }
}

/* ---------------- storage ---------------- */
const DB = {
  db: null, ok: false,
  mem: { books: new Map(), games: new Map(), files: new Map(), kv: new Map() },
  async open() {
    try {
      this.db = await Promise.race([
        new Promise((res, rej) => {
          const r = indexedDB.open('chess-shelf', 1);
          r.onupgradeneeded = () => {
            const d = r.result;
            for (const s of ['books', 'games', 'files']) if (!d.objectStoreNames.contains(s)) d.createObjectStore(s, { keyPath: 'id' });
            if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
          };
          r.onsuccess = () => res(r.result);
          r.onerror = () => rej(r.error);
        }),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
      ]);
      this.ok = true;
    } catch (e) { this.ok = false; }
  },
  req(store, mode, fn) {
    return new Promise((res, rej) => {
      const t = this.db.transaction(store, mode);
      const r = fn(t.objectStore(store));
      t.oncomplete = () => res(r ? r.result : undefined);
      t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('abort'));
    });
  },
  async all(store) { if (!this.ok) return [...this.mem[store].values()]; try { return await this.req(store, 'readonly', s => s.getAll()); } catch (e) { return [...this.mem[store].values()]; } },
  async get(store, key) { if (!this.ok) return this.mem[store].get(key); try { return await this.req(store, 'readonly', s => s.get(key)); } catch (e) { return this.mem[store].get(key); } },
  async put(store, val, key) {
    const k = key !== undefined ? key : val.id;
    if (!this.ok) { this.mem[store].set(k, val); return true; }
    try { await this.req(store, 'readwrite', s => key !== undefined ? s.put(val, key) : s.put(val)); return true; }
    catch (e) { this.mem[store].set(k, val); toast(e && e.name === 'QuotaExceededError' ? 'Storage is full: free space by removing books' : 'Could not save to this browser'); return false; }
  },
  async del(store, key) { this.mem[store].delete(key); if (!this.ok) return; try { await this.req(store, 'readwrite', s => s.delete(key)); } catch (e) { /* ignore */ } }
};

const S = {
  books: [], games: [], activity: {}, tasks: [], notes: [], route: 'home',
  settings: { name: 'Player', band: '1000-1100', rating: null, goal: 30, single: false, paper: false, homeTab: 'plan', planOpen: {}, avatar: null, theme: 'dark', skin: 'library', boardTheme: null, pieces: 'cburnett', sound: true },
  ui: { recBand: null, recQuery: '' }
};
const saveBook = b => { xpSoon(); return DB.put('books', b); };
const saveGame = g => DB.put('games', g);
const saveSettings = () => { xpSoon(); return DB.put('kv', S.settings, 'settings'); };
let actTimer = 0;
const saveActivity = () => { clearTimeout(actTimer); actTimer = setTimeout(() => DB.put('kv', S.activity, 'activity'), 400); xpSoon(); };

/* ---------------- recommendations ---------------- */
const CATS = { main: 'Main', tactics: 'Tactics', endgames: 'Endgames', openings: 'Openings', other: 'Other' };
const BANDS = window.REC_BANDS.map(b => b.band);
const norm = s => String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/['’]s\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const recKey = (a, t) => norm(a) + '|' + norm(t);
const REC = {};
window.REC_BANDS.forEach(b => ['main', 'tactics', 'endgames'].forEach(cat => b[cat].forEach(([a, t]) => {
  const k = recKey(a, t);
  (REC[k] || (REC[k] = { key: k, author: a, title: t, cat, bands: [] })).bands.push(b.band);
})));
const STOP = new Set(['the', 'and', 'of', 'in', 'a', 'an', 'to', 'your', 'chess', 'for', 'my', 'how', 'on', 'at', 'pdf', 'epub', 'book', 'edition', 'ed']);
const toks = s => norm(s).split(' ').filter(w => w && !STOP.has(w));
function matchRec(text) {
  const have = new Set(norm(text).split(' '));
  let best = null, bestScore = 0;
  for (const k in REC) {
    const r = REC[k];
    const tt = toks(r.title);
    if (!tt.length) continue;
    const hit = tt.filter(w => have.has(w)).length / tt.length;
    const surname = norm(r.author.split('&')[0]).split(' ').pop();
    const authorHit = have.has(surname);
    const score = hit + (authorHit ? 0.3 : 0) + tt.length * 0.01;
    const ok = hit >= 0.99 ? (tt.length >= 3 || authorHit) : (hit >= 0.75 && tt.length >= 3 && authorHit);
    if (ok && score > bestScore) { best = r; bestScore = score; }
  }
  return best;
}
const shelfFor = key => S.books.find(b => b.recKey === key);

/* ---------------- book helpers ---------------- */
const PAL = ['#5b3b8c', '#1f5f8b', '#8c2f39', '#2f6b3e', '#9a6a1c', '#3b4a8c', '#7a2f6b', '#245e5e', '#8a4a22', '#4b4b55', '#a33f2a', '#305a7a'];
const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const pal = s => PAL[hash(s) % PAL.length];
const bookState = b => b.done ? 'done' : (b.progress > 0 ? 'reading' : 'unread');
const pctLabel = b => Math.max(1, Math.floor(b.progress || 0)) + '%';
function coverHTML(b) {
  if (b.cover) return `<div class="cover"><img src="${esc(b.cover)}" alt=""></div>`;
  const p = cvS(b);
  return `<div class="cover${b.cv ? ' own' : ''}${p.a === 'frame' ? ' framed' : ''}" style="background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(0,0,0,.25)),${esc(b.color || pal(b.title))};color:${esc(p.i)}">${cvArt(p.a)}
    <span class="ct" style="font-family:${esc(CV_FONT[p.f] || CV_FONT.theme)}">${esc(p.t)}</span><span class="ca">${esc(p.s)}</span></div>`;
}
function ribbonHTML(b) {
  const st = bookState(b);
  if (st === 'done') return `<span class="ribbon gold" title="Completed">${icon('check')}</span>`;
  if (st === 'reading') return `<span class="ribbon red" title="${esc(pctLabel(b))} read">${esc(pctLabel(b))}</span>`;
  return '';
}
function book3d(b, tag = 'button') {
  const st = bookState(b);
  const lbl = `${b.title}${b.author ? ' by ' + b.author : ''}, ${st === 'done' ? 'completed' : st === 'reading' ? pctLabel(b) + ' read' : 'not started'}`;
  return `<${tag} class="book${b.fileId ? '' : ' nofile'}" ${tag === 'button' ? `data-book="${esc(b.id)}" aria-label="${esc(lbl)}"` : ''} style="--spine:${esc(b.color || pal(b.title))}">
    <span class="face back"></span><span class="face spine"></span><span class="face pages"></span><span class="face top"></span>
    <span class="face front">${coverHTML(b)}</span>${ribbonHTML(b)}<span class="book-shadow"></span></${tag}>`;
}
function newBook(o) {
  return Object.assign({ id: uid(), title: 'Untitled', author: '', category: 'other', fileId: null, fileName: '', format: '', size: 0, cover: null, color: null, progress: 0, done: false, pos: null, total: 0, recKey: null, addedAt: Date.now(), lastOpened: 0 }, o);
}
// how far you've read; reaching the end never completes a book, only setDone does
function setProgress(b, p, manual) {
  p = clamp(Math.round(p * 10) / 10, 0, 100);
  if (manual) { b.progress = p; if (b.done && p < 100) { b.done = false; delete b.doneAt; delete b.doneFrom; } }
  else if (!b.done && p > (b.progress || 0)) b.progress = p;
}
// completed is a choice you can undo: undoing puts the bookmark back where it was
function setDone(b, on) {
  if (on === !!b.done) return;
  b.done = on;
  if (on) { b.doneAt = Date.now(); b.doneFrom = b.progress || 0; return; }
  if (XP.on) setTimeout(() => { const x = xpS(); if (!b.done && x.b[b.id]) { x.b[b.id] = Math.floor((b.progress || 0) / 10); xpSweep(true); saveSettings(); } }); // marked by mistake: keep only what was read
  const q = b.pos || {}, n = b.total || 0; // books completed before v31 kept no bookmark percentage: work it out from the page
  const at = b.doneFrom != null ? b.doneFrom : n && q.page ? q.page / n * 100 : n && q.ch != null ? (q.ch + (q.frac || 0)) / n * 100 : 0;
  delete b.doneAt; delete b.doneFrom; setProgress(b, at, true);
}

/* ---------------- UI primitives ---------------- */
let toastT = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}
/* Notes, moves and reviews are part of the page under the board. A move tapped down there brings the board back into view; while most of it shows, nothing scrolls. */
function seeBoard(cb) {
  if (!cb || !cb.offsetHeight) return; const q = cb.getBoundingClientRect(), t = cb.closest('.overlay,.px-screen'), bar = t && $('.px-top,.rd-top', t), top = bar ? bar.getBoundingClientRect().bottom : 0;
  if (Math.min(q.bottom, innerHeight) - Math.max(q.top, top) < q.height * .7) (cb.closest('.bv-board,.px-main') || cb).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
let sheetClose = null;
function openSheet(html, mount, onClose) {
  const w = $('#sheetWrap'), old = $('#sheet');
  if (!w.hidden && sheetClose) { const cb = sheetClose; sheetClose = null; cb(); }
  const s = old.cloneNode(false); s.className = 'sheet'; old.replaceWith(s);
  s.innerHTML = html; w.hidden = false; sheetClose = onClose || null;
  paintIcons(s);
  if (mount) mount(s);
  const f = s.querySelector('[autofocus]') || s.querySelector('button,input,select,textarea');
  if (f && !matchMedia('(pointer:coarse)').matches) f.focus();
}
function closeSheet() {
  const w = $('#sheetWrap'); if (w.hidden) return;
  w.hidden = true; $('#sheet').innerHTML = '';
  const cb = sheetClose; sheetClose = null; if (cb) cb();
  if (pulled) setTimeout(shutBook, 60);
}
function confirmSheet(title, text, ok, danger) {
  return new Promise(res => {
    let done = false;
    openSheet(`<h3>${esc(title)}</h3><p class="mute">${esc(text)}</p><div class="acts"><button class="btn ghost" data-x="0">Cancel</button><button class="btn ${danger ? 'danger' : 'primary'}" data-x="1">${esc(ok)}</button></div>`,
      s => s.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (b) { done = true; closeSheet(); res(b.dataset.x === '1'); } }),
      () => { if (!done) res(false); });
  });
}
async function copyText(t, msg) {
  try { await navigator.clipboard.writeText(t); toast(msg || 'Copied'); }
  catch (e) {
    openSheet(`<h3>Copy</h3><p class="mute small">Copying is blocked here. Select the text and copy it.</p><textarea class="input" readonly>${esc(t)}</textarea><div class="acts"><button class="btn primary" data-x>Done</button></div>`,
      s => { const ta = s.querySelector('textarea'); ta.focus(); ta.select(); s.querySelector('[data-x]').onclick = closeSheet; });
  }
}
function lockScroll() { document.body.style.overflow = (!$('#reader').hidden || !$('#boardView').hidden) ? 'hidden' : ''; }

/* ---------------- router ---------------- */
const ROUTES = { home: renderHome, shelf: renderShelf, books: renderRecs, train: renderTrain, games: renderGames, more: renderMore, look: renderLook, profile: renderProfile, settings: renderSettings, account: renderAccount };
const TAB_OF = { books: 'shelf', games: 'train', look: 'more', profile: 'more', settings: 'more', account: 'more' };
const tabY = {}; // each page keeps its place while you are on another one
function route() {
  $('#toast').classList.remove('on'); acLink();
  const r = (location.hash || '#home').slice(1);
  const was = S.route; tabY[was] = scrollY;
  S.route = ROUTES[r] ? r : 'home'; if (S.route !== 'shelf') S.ui.placing = false;
  $$('#tabs a').forEach(a => { const on = a.dataset.route === (TAB_OF[S.route] || S.route); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  applyLook(); // each tab can have its own background and tiles
  ROUTES[S.route]();
  paintIcons($('#view'));
  if (S.route !== was) scrollTo(0, S.ui.placing ? 0 : tabY[S.route] || 0);
}
/* the phone's Back button (or browser Back) closes what is on top: each open layer has its own history entry */
const LAYERS = ['rankUp', 'sheetWrap', 'ocScreen', 'coScreen', 'fgScreen', 'pxScreen', 'opScreen', 'boardView', 'reader', 'dcBar'];
const layersOpen = () => LAYERS.filter(id => { const e = document.getElementById(id); return e && !e.hidden; }).length;
const layersHist = () => (history.state && history.state.ov) || 0;
function closeTop() { if ($('#rankUp') && !$('#rankUp').hidden) rankUpClose(); else if (!$('#sheetWrap').hidden) closeSheet(); else if (S.ui.placing) placeEnd(); else if (CO.on) coClose(); else if (FG.on && !PX.on && !$('#fgScreen').hidden) fgClose(); else if (PX.on) pxClose(); else if ($('#opScreen') && !$('#opScreen').hidden) opClose(); else if (ocOn()) ocClose(); else if (!$('#boardView').hidden) leaveBoard(); else if (!$('#reader').hidden) closeReader(); }
function bindBack() {
  let hop = 0, t = 0;
  const sync = () => {
    if (hop) return;
    try {
      const o = layersOpen(), h = layersHist();
      if (!o && rankWait) { rankUp(rankWait); return; }
      for (let k = h + 1; k <= o; k++) history.pushState({ ov: k }, '');
      if (o < h) { hop = setTimeout(() => { hop = 0; }, 600); history.go(o - h); } // closed with a button: drop its entry
    } catch (e) { /* no history here: buttons still work */ }
  };
  const soon = () => { clearTimeout(t); t = setTimeout(sync, 0); };
  window.addEventListener('popstate', () => {
    if (hop) { clearTimeout(hop); hop = 0; } else for (let n = layersOpen() - layersHist(); n > 0; n--) closeTop();
    soon();
  });
  new MutationObserver(soon).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
  soon();
}
const rerender = () => { if (ROUTES[S.route]) { ROUTES[S.route](); paintIcons($('#view')); } };

/* ---------------- HOME ---------------- */
function todayAct() { return S.activity[dayKey()] || {}; }
function totalSecs(d) { if (!d) return 0; let t = 0; for (const k in CATS) t += d[k] || 0; return t + (d.games || 0); }
function renderHome() {
  const st = S.settings;
  const done = S.books.filter(b => b.done).length;
  let all = 0; for (const d in S.activity) all += totalSecs(S.activity[d]);
  const tab = st.homeTab === 'activity' ? 'activity' : 'plan';
  const v = $('#view');
  v.innerHTML = `${pcardHTML(true)}
  <div class="stats slim">
    <div><b>${S.books.length}</b><span>book${S.books.length === 1 ? '' : 's'}</span></div>
    <div><b>${done}</b><span>completed</span></div>
    <div><b>${all < 3600 ? fmtMin(Math.min(all, 3540)) : Math.floor(all / 3600) + 'h'}</b><span>studied</span></div>
    ${streakChip()}
  </div>
  ${contHTML()}
  <div class="pills gr" role="tablist">
    ${[['plan', 'Training plan'], ['activity', 'Activity']].map(([k, l]) => `<button class="pill${tab === k ? ' on' : ''}" role="tab" aria-selected="${tab === k}" data-ht="${k}">${l}</button>`).join('')}
  </div>
  <div id="homeBody" style="margin-top:12px"></div>`;
  $('#gradBar').onclick = ratingSheet; $('#xpBtn').onclick = xpSheet;
  $('#streakChip').onclick = streakSheet;
  bindCont(v);
  $$('[data-ht]', v).forEach(b => b.onclick = () => { st.homeTab = b.dataset.ht; saveSettings(); renderHome(); });
  const body = $('#homeBody');
  if (tab === 'activity') { body.innerHTML = activityHTML(); drawHeat(); bindActivity(body); }
  else body.innerHTML = planHTML(st.band);
  bindHome(body);
}
/* ---- Continue: the book, opening course or puzzle set you were on last ---- */
// remembered on this device only: { k: what, id, t: when }
function didLast(k, id) { S.settings.lastDo = { k, id, t: Date.now() }; saveSettings(); }
const flatCover = b => `<span class="fcover${b.fileId ? '' : ' nofile'}" aria-hidden="true">${coverHTML(b)}</span>`;
const bookWhere = b => b.pos && b.pos.page && b.total ? `Page ${b.pos.page} of ${b.total}` : b.progress > 0 ? `${pctLabel(b)} read` : 'Not started yet';
const gameCover = (t, pc, c) => `<span class="ocover" style="--c:${c}" aria-hidden="true"><b>${esc(t)}</b><i class="pc-w${pc}"></i></span>`;
function contDo() { // what lastDo points at, if it is still there
  const d = S.settings.lastDo; if (!d) return null;
  if (d.k === 'op') { const o = OPENINGS.find(x => x.id === d.id); return o && { t: d.t, name: o.name, sub: opRowSub(o), cover: ocCover(o.id), go: () => opOpen(o.id) }; }
  if (d.k === 'fg') { const g = FAMOUS.find(x => x.id === d.id), q = fgS()[d.id]; return g && !(q && q.done) ? { t: d.t, name: g.name, sub: `${g.white} vs ${g.black}`, pct: q ? q.p / g.n * 100 : 0, cover: ocCover(g.id), go: () => fgOpen(g.id) } : null; }
  if (d.k === 'bg') { const b = BOOKG.find(x => x.id === d.id); if (!b) return null; const n = bgCount(b); return n < b.n ? { t: d.t, name: b.name, sub: `${n} of ${b.n} ${b.what} done`, pct: n / b.n * 100, cover: gameCover(b.name, 'k', '#1f4a6b'), go: () => bookGames(b.id) } : null; }
  if (d.k === 'theme') return { t: d.t, name: pxThemeName(d.id), sub: 'Puzzle theme', cover: gameCover('Puzzles', 'n', '#5b2f66'), go: () => pxOpen('theme', { theme: d.id }) };
  return null;
}
function contItem() {
  const b = S.books.filter(x => x.fileId && !x.done).sort((x, y) => (y.lastOpened || 0) - (x.lastOpened || 0) || (y.addedAt || 0) - (x.addedAt || 0))[0], d = contDo();
  if (d && (!b || d.t > (b.lastOpened || 0))) return Object.assign(d, { btn: 'Keep going' });
  return b ? { name: b.title, sub: bookWhere(b), pct: b.progress || 0, cover: flatCover(b), btn: b.lastOpened ? 'Keep reading' : 'Start reading', go: () => openReader(b.id) } : null;
}
function contHTML() {
  const c = contItem();
  if (!c) return `<section class="card cont cont-0"><h2>${S.books.length ? 'Read a book here' : 'Start your library'}</h2><p class="mute small">${S.books.length ? 'Add a book file and it waits for you here, on the page you left.' : 'Add a chess book, a PDF or an EPUB, and pick up here where you left off.'}</p><button class="btn primary" id="contGo">${icon('upload')} Add a book</button></section>`;
  return `<section class="card cont" aria-label="Continue"><small class="mute cont-l">Continue</small><div class="row">${c.cover}<div class="grow"><h2>${esc(c.name)}</h2><p class="mute small">${esc(c.sub)}</p>${c.pct != null ? `<div class="bar"><b style="width:${clamp(c.pct, 0, 100)}%"></b></div>` : ''}</div></div><button class="btn primary" id="contGo">${icon('play')} ${c.btn}</button></section>`;
}
function bindCont(v) { const b = $('#contGo', v), c = contItem(); if (b) b.onclick = () => c ? c.go() : $('#fileBooks').click(); }
/* ---- streak: one missed day freezes it, two missed days in a row end it ---- */
const STUDY_MIN = 60; // seconds of study that make a day count
const dayCounts = a => !!a && (!!a.daily || totalSecs(a) >= STUDY_MIN); // a finished daily puzzle counts too
const studied = d => dayCounts(S.activity[dayKey(d)]);
const addDays = (d, n) => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() + n); return x; };
function firstActDay() { const ks = Object.keys(S.activity).filter(k => dayCounts(S.activity[k])).sort(); return ks.length ? new Date(ks[0] + 'T12:00:00') : null; }
function streakInfo() {
  const today = addDays(new Date(), 0), first = firstActDay();
  if (!first) return { count: 0, best: 0, state: 'none', today: false };
  const onToday = studied(today);
  let count = onToday ? 1 : 0, miss = 0, freezes = 0, gap = 0;
  for (let d = addDays(today, -1); d >= first; d = addDays(d, -1)) {
    if (studied(d)) { count++; if (miss === 1) freezes++; miss = 0; }
    else if (++miss >= 2) break;
  }
  let best = 0, run = 0; miss = 0;
  for (let d = first; d <= today; d = addDays(d, 1)) {
    if (studied(d)) { run++; miss = 0; } else if (dayKey(d) !== dayKey(today) && ++miss >= 2) run = 0;
    best = Math.max(best, run);
  }
  const yOn = studied(addDays(today, -1));
  const state = !count ? 'none' : onToday ? 'on' : yOn ? 'pending' : 'frozen';
  return { count, best, state, today: onToday, freezes };
}
function streakChip() {
  const s = streakInfo(), fr = s.state === 'frozen';
  const txt = s.count ? `${s.count}-day streak` : 'Start a streak';
  return `<button class="streak st-${s.state}" id="streakChip" aria-label="${esc(txt)}${fr ? ', frozen: study today to keep it' : ''}">${icon(fr ? 'snow' : 'flame')}<b>${s.count}</b><span>${fr ? 'frozen' : 'day streak'}</span></button>`;
}
function streakSheet() {
  const s = streakInfo(), today = addDays(new Date(), 0);
  const days = []; for (let i = 13; i >= 0; i--) { const d = addDays(today, -i); days.push(`<i class="${studied(d) ? 'on' : i === 0 ? 'now' : 'off'}" title="${esc(d.toLocaleDateString())}"><small>${d.toLocaleDateString(undefined, { weekday: 'narrow' })}</small></i>`); }
  const msg = s.state === 'on' ? "You've studied today. Come back tomorrow to keep it going."
    : s.state === 'pending' ? 'Study for a minute today to add a day.'
    : s.state === 'frozen' ? "You missed yesterday, so your streak is frozen. Study today to keep it; if you miss today too, it resets."
    : 'Study for at least a minute (read a book, open a game, log a task) to start a streak.';
  openSheet(`<div class="stk-hero st-${s.state}">${icon(s.state === 'frozen' ? 'snow' : 'flame')}<div><b>${s.count}</b><span>day streak</span></div></div>
    <p style="margin:12px 0">${msg}</p>
    <div class="stk-days" aria-label="Last 14 days">${days.join('')}</div>
    <div class="stats" style="margin-top:14px"><div class="stat"><b>${s.best}</b><span>Best streak</span></div><div class="stat"><b>${s.freezes || 0}</b><span>Freezes in this streak</span></div></div>
    <p class="mute small" style="margin-top:12px">A day counts when you study for at least a minute. Miss one day and your streak freezes; miss two days in a row and it starts again.</p>
    <div class="acts"><button class="btn primary" data-x>Got it</button></div>`, sh => { $('[data-x]', sh).onclick = closeSheet; });
}
/* ---- weekly goal (weeks start on Monday) ---- */
function weekStart(d = new Date()) { const x = addDays(d, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function weekMinutes() { const w = weekStart(); let s = 0; for (let i = 0; i < 7; i++) s += totalSecs(S.activity[dayKey(addDays(w, i))]); return Math.round(s / 60); }
function weekGoalHTML() {
  const goal = S.settings.weekGoal || 150, got = weekMinutes(), pct = clamp(got / goal * 100, 0, 100), w = weekStart(), tk = dayKey();
  const left = Math.max(0, goal - got), daysLeft = 7 - ((new Date().getDay() + 6) % 7);
  return `<div class="card wk">
    <div class="row" style="justify-content:space-between"><b>Weekly goal</b><button class="btn sm ghost" id="wkEdit">Change</button></div>
    <div class="wk-num"><b>${got}</b> / ${goal} min</div>
    <div class="bar" style="height:10px"><b style="width:${pct}%;background:${got >= goal ? 'var(--gold)' : 'var(--prog)'}"></b></div>
    <p class="mute small" style="margin:8px 0 0">${got >= goal ? 'Goal reached this week. Nice work!' : `${left} min to go · ${daysLeft} day${daysLeft > 1 ? 's' : ''} left · about ${Math.ceil(left / daysLeft)} min a day`}</p>
    <div class="wk-days">${[0, 1, 2, 3, 4, 5, 6].map(i => { const d = addDays(w, i), k = dayKey(d), m = Math.round(totalSecs(S.activity[k]) / 60); return `<span class="${m ? 'on' : ''}${k === tk ? ' t' : ''}" title="${m} min"><i style="--h:${Math.min(100, m / Math.max(1, goal / 7) * 100).toFixed(0)}%"></i><small>${d.toLocaleDateString(undefined, { weekday: 'narrow' })}</small></span>`; }).join('')}</div>
  </div>`;
}
function weekGoalSheet() {
  const g = S.settings.weekGoal || 150;
  openSheet(`<h3>Weekly goal</h3><p class="mute small">Minutes of study to aim for each week, Monday to Sunday.</p>
    <div class="row wrap">${[60, 120, 150, 210, 300, 420].map(m => `<button class="pill${m === g ? ' on' : ''}" data-wg="${m}">${m} min</button>`).join('')}</div>
    <form id="wgForm" class="row" style="margin-top:12px"><input class="input" id="wgVal" type="number" inputmode="numeric" min="10" max="3000" step="5" value="${g}" aria-label="Minutes per week" style="max-width:140px"><span class="mute">min a week</span><button class="btn primary">Save</button></form>`, s => {
    const save = m => { if (!(m >= 10 && m <= 3000)) { toast('Choose 10 to 3000 minutes'); return; } S.settings.weekGoal = Math.round(m); saveSettings(); closeSheet(); rerender(); toast(`Weekly goal: ${Math.round(m)} min`); };
    $$('[data-wg]', s).forEach(b => b.onclick = () => save(+b.dataset.wg));
    $('#wgForm', s).onsubmit = e => { e.preventDefault(); save(+$('#wgVal', s).value); };
  });
}
/* ---- rating history ---- */
function tcClass(tc) {
  if (!tc || tc === '-' || tc.includes('/')) return 'daily';
  const [b, i] = tc.split('+').map(Number), t = (b || 0) + 40 * (i || 0);
  return t < 180 ? 'bullet' : t < 600 ? 'blitz' : 'rapid';
}
function ratingPoints() {
  const pts = (S.settings.rLog || []).map(e => ({ t: e.t, r: e.r }));
  const me = (S.settings.ccUser || '').toLowerCase(), type = S.settings.ccType || 'rapid';
  if (me) for (const g of S.games) {
    if (g.src !== 'chesscom') continue;
    const h = g.headers || {}, side = (h.White || '').toLowerCase() === me ? 'White' : (h.Black || '').toLowerCase() === me ? 'Black' : null;
    const r = side && +h[side + 'Elo'];
    if (r && tcClass(h.TimeControl) === type && g.createdAt) pts.push({ t: g.createdAt, r });
  }
  pts.sort((a, b) => a.t - b.t);
  const byDay = new Map(); for (const p of pts) byDay.set(dayKey(new Date(p.t)), p); // the last rating of each day
  return [...byDay.values()];
}
const fmtDay = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: '2-digit' });
function ratingChartHTML() {
  const pts = ratingPoints();
  if (pts.length < 2) return `<div class="card rc"><b>Rating history</b><p class="mute small" style="margin:6px 0 0">Your rating line appears here once there are two ratings on different days. Link chess.com in More → Edit profile, or update your rating from the bar at the top.</p></div>`;
  const W = 340, H = 160, L = 38, Rr = 10, T = 12, B = 26;
  const t0 = pts[0].t, t1 = pts[pts.length - 1].t, span = Math.max(1, t1 - t0);
  let lo = Math.min(...pts.map(p => p.r)), hi = Math.max(...pts.map(p => p.r));
  lo = Math.floor((lo - 10) / 50) * 50; hi = Math.ceil((hi + 10) / 50) * 50; if (hi - lo < 100) hi = lo + 100;
  const x = t => L + (t - t0) / span * (W - L - Rr), y = r => T + (hi - r) / (hi - lo) * (H - T - B);
  const ticks = [lo, Math.round((lo + hi) / 2), hi];
  const books = S.books.filter(b => b.done && b.doneAt && b.doneAt >= t0 && b.doneAt <= t1 + 864e5);
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${y(p.r).toFixed(1)}`).join('');
  const first = pts[0], last = pts[pts.length - 1], d = last.r - first.r, top = Math.max(...pts.map(p => p.r));
  RC.pts = pts.map(p => ({ x: x(p.t), y: y(p.r), t: p.t, r: p.r })); RC.books = books.map(b => ({ x: Math.min(x(b.doneAt), W - Rr), title: b.title, t: b.doneAt }));
  return `<div class="card rc">
    <div class="row" style="justify-content:space-between;align-items:baseline"><b>Rating history</b><span class="mute small">chess.com ${esc(S.settings.ccType || 'rapid')}</span></div>
    <div class="rc-stats"><span><b>${last.r}</b> now</span><span class="${d >= 0 ? 'up' : 'down'}"><b>${d >= 0 ? '+' : '−'}${Math.abs(d)}</b> since ${esc(fmtDay(first.t))}</span><span><b>${top}</b> best</span></div>
    <div class="rc-tip" id="rcTip" aria-live="polite">Tap the line for a date${books.length ? ' or a gold marker for a book' : ''}.</div>
    <svg class="rc-svg" id="rcSvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Rating from ${first.r} on ${esc(fmtDay(first.t))} to ${last.r} on ${esc(fmtDay(last.t))}${books.length ? `, ${books.length} finished book${books.length > 1 ? 's' : ''} marked` : ''}">
      ${ticks.map(v => `<line class="rc-grid" x1="${L}" x2="${W - Rr}" y1="${y(v)}" y2="${y(v)}"/><text class="rc-ax" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
      <text class="rc-ax" x="${L}" y="${H - 6}">${esc(fmtDay(t0))}</text><text class="rc-ax" x="${W - Rr}" y="${H - 6}" text-anchor="end">${esc(fmtDay(t1))}</text>
      ${RC.books.map((b, i) => `<g class="rc-book" data-rb="${i}"><line x1="${b.x}" x2="${b.x}" y1="${T}" y2="${H - B}"/><path d="M${b.x} ${H - B - 7}l5 5-5 5-5-5z"/><rect x="${b.x - 11}" y="${T}" width="22" height="${H - B - T + 6}" fill="transparent"/></g>`).join('')}
      <path class="rc-line" d="${path}"/>
      <circle class="rc-last" cx="${x(last.t)}" cy="${y(last.r)}" r="4.5"/>
      <g id="rcHover" visibility="hidden"><line class="rc-cross" id="rcX" y1="${T}" y2="${H - B}"/><circle class="rc-dot" id="rcDot" r="5"/></g>
    </svg>
    ${books.length ? `<div class="rc-key"><span class="rc-dia"></span>Finished a book</div>` : ''}
    <details class="rc-table"><summary class="small">Show as a table</summary><table><thead><tr><th>Date</th><th>Rating</th></tr></thead><tbody>${pts.slice().reverse().slice(0, 60).map(p => `<tr><td>${esc(fmtDay(p.t))}</td><td>${p.r}</td></tr>`).join('')}</tbody></table></details>
  </div>`;
}
const RC = { pts: [], books: [] };
function bindRatingChart(root) {
  const svg = $('#rcSvg', root); if (!svg) return;
  const tip = $('#rcTip', root), hov = $('#rcHover', svg), X = $('#rcX', svg), dot = $('#rcDot', svg);
  const toX = e => { const r = svg.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 340; };
  const show = e => {
    const bk = e.target.closest && e.target.closest('[data-rb]');
    if (bk) { const b = RC.books[+bk.dataset.rb]; tip.textContent = `Finished ${b.title} · ${fmtDay(b.t)}`; return; }
    const px = toX(e); let best = RC.pts[0];
    for (const p of RC.pts) if (Math.abs(p.x - px) < Math.abs(best.x - px)) best = p;
    hov.setAttribute('visibility', 'visible'); X.setAttribute('x1', best.x); X.setAttribute('x2', best.x); dot.setAttribute('cx', best.x); dot.setAttribute('cy', best.y);
    tip.textContent = `${fmtDay(best.t)} · ${best.r}`;
  };
  svg.addEventListener('pointermove', show); svg.addEventListener('pointerdown', show);
  svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hov.setAttribute('visibility', 'hidden'); });
}
function bindActivity(body) {
  const we = $('#wkEdit', body); if (we) we.onclick = weekGoalSheet;
  bindRatingChart(body);
}
function activityHTML() {
  const cats = [['main', 'Main'], ['tactics', 'Tactics'], ['endgames', 'Endgames'], ['openings', 'Openings'], ['other', 'Other books'], ['games', 'Games + analysis']];
  let all = 0; for (const d in S.activity) all += totalSecs(S.activity[d]);
  return `${weekGoalHTML()}${ratingChartHTML()}<div class="card">
    <div class="row" style="justify-content:space-between;margin-bottom:8px"><b>Study activity</b><span class="mute small">${fmtMin(all)} total</span></div>
    <div class="heat-months" id="heatMonths"></div>
    <div class="heat-wrap"><div class="heat-days"><span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span></div><div class="heat" id="heat"></div></div>
    <label class="row small" style="margin-top:10px;min-height:44px"><input type="checkbox" id="singleColor" ${S.settings.single ? 'checked' : ''} style="width:20px;height:20px;accent-color:var(--pink)"> Single color mode</label>
    <div class="legend">${S.settings.single ? '<span>Less <i style="background:#3a3835"></i><i style="background:#4a3a8a"></i><i style="background:#6a4fc4"></i><i style="background:#8b6cf0"></i> More</span>' : cats.map(([k, l]) => `<span><i style="background:var(--${k})"></i>${l}</span>`).join('')}</div>
    <p class="mute small" style="margin:10px 0 0">Time is counted while a book or a game is open on screen.</p>
  </div>
  <h2>This week</h2><div class="card">${weekBars()}</div>`;
}
function weekBars() {
  const rows = [];
  let max = 1;
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const s = totalSecs(S.activity[dayKey(d)]); max = Math.max(max, s); rows.push([d, s]); }
  return rows.map(([d, s]) => `<div class="row" style="margin:6px 0"><span style="width:44px" class="small mute">${d.toLocaleDateString(undefined, { weekday: 'short' })}</span><div class="bar grow" style="height:12px"><b style="width:${s / max * 100}%;background:var(--green)"></b></div><span class="small" style="width:56px;text-align:right">${fmtMin(s)}</span></div>`).join('');
}
const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const CATHEX = { main: '#7b8cf6', tactics: '#7ed957', endgames: '#b78bf5', openings: '#f07a6a', other: '#dcd6cc', games: '#f2a541' };
function drawHeat() {
  const el = $('#heat'); if (!el) return;
  const w = el.parentElement.clientWidth - 40;
  const weeks = clamp(Math.floor(w / 17), 10, 30);
  const end = new Date(); end.setHours(0, 0, 0, 0);
  const start = new Date(end); start.setDate(end.getDate() - end.getDay() - (weeks - 1) * 7);
  const tk = dayKey();
  let h = '', months = '', lastM = -1;
  for (let i = 0; i < weeks * 7; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    if (d > end) { h += '<i style="visibility:hidden"></i>'; continue; }
    const k = dayKey(d), a = S.activity[k], s = totalSecs(a), m = s / 60;
    let bg = '#3a3835';
    if (s > 0) {
      const lvl = m < 10 ? 0.4 : m < 30 ? 0.6 : m < 60 ? 0.8 : 1;
      if (S.settings.single) bg = ['#4a3a8a', '#5a45a8', '#6a4fc4', '#8b6cf0'][Math.round(lvl * 4) - 1] || '#8b6cf0';
      else { let top = 'other', tv = -1; for (const c of Object.keys(CATHEX)) { const v = (a && a[c]) || 0; if (v > tv) { tv = v; top = c; } } bg = hexA(CATHEX[top], lvl); }
    }
    h += `<i class="${k === tk ? 't' : ''}" style="background:${bg}" title="${esc(d.toLocaleDateString())}: ${fmtMin(s)}"></i>`;
    if (d.getDay() === 0 && d.getMonth() !== lastM) { lastM = d.getMonth(); months += `<span style="left:${Math.floor(i / 7) * 17}px">${d.toLocaleDateString(undefined, { month: 'short' })}</span>`; }
  }
  el.innerHTML = h; $('#heatMonths').innerHTML = months;
}
function planHTML(band) {
  const b = window.REC_BANDS.find(x => x.band === band) || window.REC_BANDS[0];
  const sect = [['main', 'Main recommendations'], ['tactics', 'Tactics books'], ['endgames', 'Endgames']].filter(([c]) => b[c].length);
  let tot = 0, dn = 0; const fin = [], todo = [];
  sect.forEach(([c, label]) => {
    const items = b[c];
    const d = items.filter(r => { const s = shelfFor(recKey(r[0], r[1])); return s && s.done; }).length;
    tot += items.length; dn += d;
    const open = S.settings.planOpen[c] !== false;
    (d === items.length ? fin : todo).push(`<details class="plan" data-sec="${c}" ${open ? 'open' : ''}><summary><span class="chip cat-${c}">${esc(CATS[c])}</span><div><h3>${esc(label)}</h3><span class="mute small">${d} / ${items.length} complete</span></div><span class="chev">${icon('chev')}</span></summary>
      <div class="tasks">${items.map(r => planTask(r, c)).join('')}</div></details>`);
  });
  (tacMin() >= TAC_GOAL && rushToday() != null ? fin : todo).unshift(dailyTacHTML());
  return `<div class="plan-top"><select class="input" id="planBand" aria-label="Plan for your rank (chess.com rapid)">${BANDS.map(x => `<option value="${esc(x)}" ${x === b.band ? 'selected' : ''}>${rankFull(x)}</option>`).join('')}</select><span class="mute">${dn} of ${tot} done</span></div>
    <div class="bar" style="margin-bottom:14px"><b style="width:${tot ? dn / tot * 100 : 0}%;background:var(--prog)"></b></div>${todo.join('')}${customSectionHTML()}${fin.length ? `<details class="plan-fin" id="planFin" ${S.ui.finOpen ? 'open' : ''}><summary><span class="fin-ck">${icon('check')}</span><span class="grow">${fin.length} finished section${fin.length > 1 ? 's' : ''}</span><span class="chev">${icon('chev')}</span></summary>${fin.join('')}</details>` : ''}`;
}
/* The two daily icons: a raised puzzle piece, and the same piece on fire. Drawn flat, then tilted */
const PZ_PIECE = 'M4 0H13c3 0 3.5-2 2.5-4a7 7 0 1 1 9 0c-1 2-.5 4 2.5 4H36a4 4 0 0 1 4 4V36a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V27c0-3 2-3.5 4-2.5a7 7 0 1 0 0-9c-2 1-4 .5-4-2.5V4a4 4 0 0 1 4-4z';
function pzIcon(fire) {
  const [side, top, hi] = fire ? ['#a8650c', '#fdc52f', '#f9a92c'] : ['#c23c15', '#ff7629', '#ff9145'];
  const at = (y, d, c) => `<path transform="matrix(.8 .5 -.8 .5 0 ${y})" d="${d}" fill="${c}"/>`;
  return `<svg class="t-pz" viewBox="${fire ? '-41 -6 76 64' : '-35 -7 70 58'}" aria-hidden="true">${[7, 6, 5, 4, 3, 2, 1].map(y => at(y, PZ_PIECE, side)).join('')}${at(0, PZ_PIECE, top)}${at(0, 'M40 12V36a4 4 0 0 1-4 4H12C24 38 20 27 28 24S38 18 40 12z', hi)}${fire ? '<path d="M-30 17-40 28-30 28-40 42-26 39-37 57-13 47-14 55 6 42 0 32-7 34-10 27-17 29-20 21z" fill="#ff4a2b"/><path d="M-27 17-31 24-23 25-29 36-17 33-23 45-7 39-5 44 8 37 2 27-6 29-9 22-16 24-19 17z" fill="#ff8a2a"/>' : ''}</svg>`;
}
/* Daily tactics: the same task for every rank. Minutes are kept in the day's activity (puz, in seconds), so they start at zero at midnight and sync like study time */
const TAC_GOAL = 30;
const tacMin = () => Math.floor((todayAct().puz || 0) / 60);
function dailyTacHTML() {
  const m = tacMin(), ok = m >= TAC_GOAL, open = S.settings.planOpen.daily !== false, r = rushToday(), rk = r != null, best = rushDayBest();
  return `<details class="plan" data-sec="daily" ${open ? 'open' : ''}><summary><span class="chip cat-tactics">Daily</span><div><h3>Tactics</h3><span class="mute small">${ok && rk ? 'Done for today' : `${+ok + +rk} / 2 done · resets at midnight`}</span></div><span class="chev">${icon('chev')}</span></summary>
    <div class="tasks"><div class="task">
      <button class="check${ok ? ' on' : ''}" data-tac aria-label="30 minutes of puzzles: ${ok ? 'done' : 'not done yet'}. Adjust minutes">${ok ? icon('check') : ''}</button>
      <button class="task-btn" id="tacGo"><div class="t-main"><h4>30 minutes of puzzles</h4><div class="bar"><b style="width:${Math.min(100, m / TAC_GOAL * 100)}%;background:var(--prog)"></b></div><div class="meta">${m} / ${TAC_GOAL} minutes · tap to play</div></div>${pzIcon()}</button>
      <button class="icon-btn" data-tac aria-label="Adjust today's puzzle minutes">${icon('plus')}</button></div>
    <div class="task">
      <button class="check${rk ? ' on' : ''}" data-rushday aria-label="Puzzle Rush: ${rk ? 'done' : 'not done yet'}. Enter today's highest score">${rk ? icon('check') : ''}</button>
      <button class="task-btn" data-rushday><div class="t-main"><h4>Puzzle Rush</h4><div class="meta">${rk ? `Today’s high score: ${r}${r === best ? ' · your best' : ` · best ${best}`}` : `Tap to enter your high score${best != null ? ` · best ${best}` : ''}`}</div></div>${pzIcon(true)}</button>
      <button class="icon-btn" data-rushday aria-label="Enter today's highest Puzzle Rush score">${icon('plus')}</button></div></div></details>`;
}
/* Daily Puzzle Rush: the day's highest score, typed in (from any site). Kept by day in the settings, because sync adds activity numbers together. A cleared day is null */
const rushDays = () => { const o = S.settings.rushDay; return o && typeof o === 'object' ? o : {}; };
const rushToday = () => rushDays()[dayKey()] ?? null;
const rushDayBest = () => { const v = Object.values(rushDays()).filter(n => n != null); return v.length ? Math.max(...v) : null; };
const rushDayMerge = (a, b) => { const o = Object.assign({}, a || {}); for (const k in b || {}) o[k] = o[k] == null ? b[k] : b[k] == null ? o[k] : Math.max(o[k], b[k]); return o; }; // entered on two devices: the higher one
function rushDaySheet() {
  const was = rushToday(), best = rushDayBest(), day = dayKey();
  openSheet(`<h3>Puzzle Rush today</h3><p class="mute small" style="margin:0 0 10px">Enter your highest score of the day, from here or another site.${best != null ? ` Your best so far is ${best}.` : ''}</p>
    <form id="rdForm" class="row"><label class="grow row"><span class="mute">Highest score</span><input class="input" id="rdVal" type="number" inputmode="numeric" min="0" max="999" step="1" value="${was ?? ''}" style="max-width:110px"></label><button class="btn primary">Save</button></form>
    <div class="acts">${was != null ? '<button class="btn ghost" id="rdClear">Clear</button>' : ''}<button class="btn" id="rdPlay">${icon('clock')} Play Puzzle Rush</button></div>`, s => {
    const set = n => {
      closeSheet(); if (dayKey() !== day) { rerender(); toast('A new day has started: nothing was changed'); return; }
      S.settings.rushDay = Object.assign({}, rushDays(), { [day]: n }); saveSettings(); rerender();
      toast(n == null ? 'Puzzle Rush score cleared' : best != null && n > best ? `New best: ${n}!` : `Puzzle Rush today: ${n}`);
    };
    $('#rdForm', s).onsubmit = e => { e.preventDefault(); const v = $('#rdVal', s).value.trim(), n = +v; if (v === '' || !Number.isInteger(n) || n < 0 || n > 999) { toast('Enter a whole number from 0 to 999'); return; } set(n); };
    const c = $('#rdClear', s); if (c) c.onclick = () => set(null);
    $('#rdPlay', s).onclick = () => { closeSheet(); rushSheet(); };
  });
}
function tacSheet() {
  const m = tacMin();
  openSheet(`<h3>Puzzle minutes today</h3><p class="mute small" style="margin:0 0 10px">Puzzles you play here are counted for you. Add the time you spent on another site, or set the total yourself.</p>
    <div class="row wrap">${[5, 10, 15, 30].map(q => `<button class="btn" data-q="${q}">+${q} minutes</button>`).join('')}</div>
    <form id="tacForm" class="row" style="margin-top:12px"><label class="grow row"><span class="mute">Total today</span><input class="input" id="tacVal" type="number" inputmode="numeric" min="0" max="1440" step="1" value="${m}" style="max-width:110px"></label><button class="btn primary">Save</button></form>`, s => {
    const day = dayKey(), set = n => {
      closeSheet(); if (dayKey() !== day) { rerender(); toast('A new day has started: nothing was changed'); return; }
      if (n !== m) tacAdd(n * 60 - (todayAct().puz || 0)); rerender(); toast(n >= TAC_GOAL && m < TAC_GOAL ? '30 minutes of puzzles done!' : `Puzzles today: ${n} min`);
    };
    $$('[data-q]', s).forEach(b => b.onclick = () => set(Math.min(1440, m + +b.dataset.q)));
    $('#tacForm', s).onsubmit = e => { e.preventDefault(); const v = $('#tacVal', s).value.trim(), n = Math.round(+v); if (v === '' || !(n >= 0 && n <= 1440)) { toast('Enter minutes from 0 to 1440'); return; } set(n); };
  });
}
function tacAdd(secs) { const k = dayKey(), d = S.activity[k] || (S.activity[k] = {}); for (const c of ['puz', 'tactics']) d[c] = Math.max(0, (d[c] || 0) + secs); saveActivity(); } // it is study time too
function planTask(r, cat) {
  const k = recKey(r[0], r[1]), b = shelfFor(k);
  const st = b ? bookState(b) : 'none';
  return `<div class="task">
    <button class="check${st === 'done' ? ' on' : ''}" data-done="${esc(k)}" data-cat="${cat}" aria-label="${st === 'done' ? 'Mark not completed' : 'Mark completed'}: ${esc(r[1])}" aria-pressed="${st === 'done'}">${st === 'done' ? icon('check') : ''}</button>
    <button class="task-btn" data-rec="${esc(k)}" data-cat="${cat}"><div class="t-main"><h4>${esc(r[1])}</h4><div class="meta">${esc(r[0])}${r[2] ? ' · ' + esc(r[2]) : ''}</div>
    ${st === 'reading' ? `<div class="bar"><b style="width:${b.progress}%;background:var(--red)"></b></div><div class="meta">${esc(pctLabel(b))} read</div>` : ''}
    ${!b ? '<div class="meta" style="color:var(--dim)">Not on your shelf yet</div>' : ''}</div>${b && b.cover ? `<img class="t-cover" src="${esc(b.cover)}" alt="" loading="lazy">` : ''}</button></div>`;
}
function bindHome(body) {
  $$('[data-open]', body).forEach(b => b.onclick = () => { const bk = S.books.find(x => x.id === b.dataset.open); if (bk && bk.fileId) openReader(bk.id); else if (bk) openBookSheet(bk.id); });
  bindRecButtons(body);
  const sc = $('#singleColor', body); if (sc) sc.onchange = () => { S.settings.single = sc.checked; saveSettings(); renderHome(); };
  const pb = $('#planBand', body); if (pb) pb.onchange = () => setBand(pb.value);
  bindTasks(body);
  $$('[data-tac]', body).forEach(b => b.onclick = tacSheet);
  $$('[data-rushday]', body).forEach(b => b.onclick = rushDaySheet);
  const tg = $('#tacGo', body); if (tg) tg.onclick = () => pxOpen('rated');
  const fn = $('#planFin', body); if (fn) fn.addEventListener('toggle', e => { if (e.target === fn) S.ui.finOpen = fn.open; });
  $$('details.plan', body).forEach(d => d.addEventListener('toggle', () => { S.settings.planOpen[d.dataset.sec] = d.open; saveSettings(); }));
  $$('[data-done]', body).forEach(b => b.onclick = async () => {
    const k = b.dataset.done; let bk = shelfFor(k);
    if (!bk) { bk = bookFromRec(k, b.dataset.cat); toast('Added to your shelf as a paper copy'); }
    setDone(bk, !bk.done);
    await saveBook(bk); rerender();
  });
}
function bookFromRec(k, cat) {
  const r = REC[k];
  const b = newBook({ title: r.title, author: r.author, category: cat || r.cat, recKey: k });
  S.books.push(b); saveBook(b);
  return b;
}

/* ---------------- your own colours: the profile card and the tiles ---------------- */
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixRgb = (a, b, t) => a.map((v, i) => Math.round(v * (1 - t) + b[i] * t)); // t = how much of b
const rgba = (c, o) => `rgba(${c.join(',')},${o})`;
const relLum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const inkFor = c => 1.05 / (relLum(c) + .05) * .9 >= (relLum(c) + .05) / .062 ? 'light' : 'dark'; // the text colour that reads best on it
const isHex = c => /^#[0-9a-f]{6}$/i.test(c || '');
const pct = (v, d) => v == null || !isFinite(v) ? d : clamp(+v, 0, 100);
const lightNow = () => document.documentElement.dataset.theme === 'light';
/* ---------------- themes: a whole look in one tap ----------------
   bg = page colour (app.css has the rest of each theme's colours), art = its usual background, tile = [colour, opacity], tiles = its own starting point for the tile settings (like S.settings.tiles), card = [colour, how it is drawn], board = its board.
   Your own background and tiles are kept for each theme: leave a theme and they are there when you come back.
   A board or profile card you picked yourself stays the same in every theme; nothing else changes it (boardTheme null: the theme's board). */
const SKINS = [
  { k: 'study', l: 'The Study', bg: '#211711', art: { a: 'study' }, tile: ['#30231a', 100], tiles: { d: 100, o: 75, g: true }, card: ['#1f382a', 'linear-gradient(135deg,#24402f,#182c21)'], board: 'green' },
  { k: 'night', l: 'Night', bg: '#08090b', art: { a: 'none' }, tile: ['#08090b', 0], card: ['#08090b', 'none'], board: 'slate' },
  { k: 'vice', l: 'Vice City', bg: '#2a0f45', art: { a: 'vsun', m: false }, tile: ['#1c0a33', 88], card: ['#1c0a33', '#1c0a33e0'], board: 'vice' },
  { k: 'classic', l: 'Classic', board: 'green' },
  { k: 'forest', l: 'Forest', bg: '#0f1a14', art: { a: 'emerald' }, tile: ['#16271d', 92], card: ['#13251a', 'linear-gradient(135deg,#1f4229,#12241a)'], board: 'green' },
  { k: 'light', l: 'Light', light: true, board: 'green' },
  { k: 'cabin', l: 'Fireside Cabin', cosy: true, bg: '#241208', art: { a: 'cabin' }, tile: ['#2b1409', 100], tiles: { d: 0, o: 72, g: true }, card: ['#6b1a12', 'repeating-linear-gradient(0deg,#0000 0 18px,#0006 18px 34px,#ffcf8a22 34px 36px),repeating-linear-gradient(90deg,#0000 0 18px,#0006 18px 34px,#ffcf8a22 34px 36px),#7e1f15'], board: 'cabin', wood: 'walnut', btn: 'linear-gradient(#ff9d4d,#e06a28)' },
  { k: 'rainy', l: 'Rainy Window', cosy: true, bg: '#14212e', art: { a: 'window' }, tile: ['#122231', 100], tiles: { d: 0, o: 72, g: true }, card: ['#20384c', 'linear-gradient(135deg,#2b4a63,#152737)'], board: 'rainy', wood: 'ebony', btn: 'linear-gradient(#ffdc8f,#eba83a)' },
  { k: 'autumn', l: 'Autumn Porch', cosy: true, bg: '#3a1a12', art: { a: 'porch' }, tile: ['#33140c', 100], tiles: { d: 0, o: 72, g: true }, card: ['#78301a', 'linear-gradient(135deg,#8f3a1a,#54190f)'], board: 'autumn', wood: 'oak', btn: 'linear-gradient(#ffb04a,#e37a2c)' },
  { k: 'snowed', l: 'Snowed In', cosy: true, bg: '#1b2c47', art: { a: 'snowed' }, tile: ['#1a2f4d', 100], tiles: { d: 0, o: 72, g: true }, card: ['#38597f', 'linear-gradient(135deg,#436b98,#213d63)'], board: 'snowed', wood: 'birch', btn: 'linear-gradient(#ffcd8c,#ee9440)' },
  { k: 'library', l: 'Old Library', cosy: true, bg: '#200d0c', art: { a: 'library', s: 80 }, tile: ['#2a0f10', 100], tiles: { d: 0, o: 85, g: true }, card: ['#5c1b21', 'linear-gradient(135deg,#7a2229,#3f1014)'], board: 'green', wood: 'walnut', btn: 'linear-gradient(#efcd85,#b98434)' },
  { k: 'candle', l: 'Candlelight', cosy: true, bg: '#120806', art: { a: 'candles' }, tile: ['#1c0c07', 100], tiles: { d: 0, o: 72, g: true }, card: ['#401f0e', 'linear-gradient(135deg,#5a2c14,#241008)'], board: 'candle', wood: 'cherry', btn: 'linear-gradient(#ffd27f,#dd9330)' },
  { k: 'camp', l: 'Campfire', cosy: true, bg: '#121a3a', art: { a: 'camp' }, tile: ['#151c3e', 100], tiles: { d: 0, o: 72, g: true }, card: ['#403d70', 'linear-gradient(135deg,#34427f,#5a3a5e)'], board: 'camp', wood: 'walnut', btn: 'linear-gradient(#ffa754,#e67032)' },
  { k: 'cafe', l: 'Coffee House', cosy: true, bg: '#2a1a12', art: { a: 'cafe' }, tile: ['#2c1a11', 100], tiles: { d: 0, o: 72, g: true }, card: ['#583724', 'linear-gradient(135deg,#704629,#3a2216)'], board: 'cafe', wood: 'walnut', btn: 'linear-gradient(#f3e0c2,#cfa574)' },
  { k: 'garden', l: 'Cottage Garden', cosy: true, light: true, bg: '#f2efe0', art: { a: 'garden' }, tiles: { d: 0, o: 88, g: true }, card: ['#4f713f', 'linear-gradient(135deg,#577a43,#446336)'], board: 'garden', wood: 'birch', btn: 'linear-gradient(#f2a3b0,#dd7d8f)' },
  { k: 'train', l: 'Night Train', cosy: true, bg: '#2a130a', art: { a: 'train' }, tile: ['#2a0f0f', 100], tiles: { d: 0, o: 72, g: true }, card: ['#57263f', 'linear-gradient(135deg,#8f1f2c,#1f2d58)'], board: 'train', wood: 'cherry', btn: 'linear-gradient(#f3d08a,#c08c3a)' },
  { k: 'wizard', l: 'Wizard’s Tower', cosy: true, bg: '#1b1040', art: { a: 'wizard' }, tile: ['#1c1142', 100], tiles: { d: 0, o: 72, g: true }, card: ['#40257d', 'linear-gradient(135deg,#5a35a8,#251552)'], board: 'wizard', wood: 'ebony', btn: 'linear-gradient(#ffdc8f,#e0a53a)' }
];
const SKIN_DEF = 'library'; // how the app looks until you choose
const skin = () => SKINS.find(x => x.k === S.settings.skin) || SKINS.find(x => x.k === SKIN_DEF);
const LOOK_KEYS = ['bg', 'tiles', 'btns'];
const lookNow = () => Object.fromEntries(LOOK_KEYS.map(k => [k, S.settings[k] ?? null]));
function setSkin(k) {
  const st = S.settings, cur = skin().k; if (k === cur) return;
  const all = Object.assign({}, st.looks, { [cur]: lookNow() }), own = all[k] || {};
  st.looks = all; st.skin = k;
  for (const q of LOOK_KEYS) st[q] = own[q] ?? null;
  saveSettings(); applyLook();
}
/* The background and tiles someone had before themes came (v53) are kept as Classic. The board stays theirs, unless it was still the green one everybody started with. */
function moveToSkins() {
  const st = S.settings, had = lookNow();
  if (had.bg || had.tiles) st.looks = Object.assign({}, st.looks, { classic: had });
  st.skin = SKIN_DEF; st.bg = st.tiles = null;
  if (st.boardTheme === 'green') st.boardTheme = null;
  saveSettings();
}
// the light or dark text and tiles a theme starts from; only Classic follows the Dark/Light choice
const baseTheme = () => { const k = skin(), t = S.settings.theme; return k.light ? 'light' : k.k !== 'classic' ? 'dark' : t === 'auto' ? (mqLight && mqLight.matches ? 'light' : 'dark') : t || 'dark'; };
const pageColour = () => skin().bg || (baseTheme() === 'light' ? '#f2efe9' : '#302e2b');
const appBg = () => hexRgb(bgS().c || pageColour());
const SWATCH = [['#161514', 'Soft black'], ['#2b2f36', 'Slate'], ['#14213d', 'Navy'], ['#1d4f8f', 'Blue'], ['#11564f', 'Teal'], ['#2f5a1c', 'Forest'], ['#7a5310', 'Bronze'], ['#8a3d0e', 'Rust'], ['#7a1626', 'Crimson'], ['#7a2f5e', 'Plum'], ['#3b2a7a', 'Violet'], ['#ece6da', 'Ivory']];
/* Background and tiles are kept once for every tab, plus t = { home, shelf, train, more } for tabs that differ. */
const LOOK_TABS = [['', 'All'], ['home', 'Home'], ['shelf', 'Shelf'], ['train', 'Train'], ['more', 'More']];
let lookTab = null; // the tab being edited in a sheet ('' = all), shown live while the sheet is open
const tabNow = () => lookTab != null ? lookTab : TAB_OF[S.route] || S.route;
const lookOf = (key, tab = tabNow()) => {
  const v = S.settings[key] || {}; if (tab && v.t && v.t[tab]) return v.t[tab];
  return key === 'tiles' && skin().tiles && !Object.keys(v).some(k => k !== 't') ? Object.assign({ def: true }, skin().tiles) : v; // def: nothing chosen yet, the theme's own tiles
};
const ownTabs = key => Object.keys((S.settings[key] || {}).t || {});
function setLook(key, tab, val) { // val null: back to the shared look (a tab) or the theme's (all). A choice for all tabs replaces the separate ones.
  if (!tab) { S.settings[key] = val; return; }
  const v = Object.assign({}, S.settings[key]), t = Object.assign({}, v.t);
  if (val) t[tab] = val; else delete t[tab];
  if (Object.keys(t).length) v.t = t; else delete v.t;
  S.settings[key] = Object.keys(v).length ? v : null;
}
const lookTabsHTML = () => `<div class="seg lk-tabs" role="group" aria-label="Which tab to change">${LOOK_TABS.map(([k, l]) => `<button type="button" data-lt="${k}">${l}</button>`).join('')}</div><p class="mute small lk-note" id="ltNote"></p>`;
function bindLookTabs(s, key, draw) {
  $$('[data-lt]', s).forEach(b => b.onclick = () => { lookTab = b.dataset.lt; draw(); });
  return () => {
    const own = ownTabs(key), name = k => LOOK_TABS.find(x => x[0] === k)[1];
    $$('[data-lt]', s).forEach(b => { const on = b.dataset.lt === lookTab; b.classList.toggle('on', on); b.classList.toggle('own', own.includes(b.dataset.lt)); b.setAttribute('aria-pressed', String(on)); });
    $('#ltNote', s).textContent = lookTab ? (own.includes(lookTab) ? `${name(lookTab)} has its own look. Reset makes it match the other tabs.` : `${name(lookTab)} matches All. Pick something to change only this tab.`)
      : own.length ? `${own.map(name).join(', ')} ${own.length > 1 ? 'have their' : 'has its'} own look. A choice here replaces ${own.length > 1 ? 'them' : 'it'}.` : 'Changes every tab. Pick a tab to give it its own look.';
  };
}
const lookDone = () => { lookTab = null; applyLook(); rerender(); };
/* tiles: c = colour (none: the theme's own), d = how much darker, o = opacity. Untouched tiles are 35% darker than the theme's (10% in the light theme, where more would swallow the text). */
const TILE_D = () => lightNow() ? 10 : skin().tile ? 0 : 35;
const GLASS_O = 30; // how solid liquid glass is until you change it
function applyTiles() {
  const mt = bgMatch(), tl = lookOf('tiles'), mine = !tl.def && !!(tl.c || tl.d != null || tl.o != null), t = mine || !mt ? tl : { c: mt.ti, d: 0, o: 88 }, glass = !!tl.g, root = document.documentElement, own = isHex(t.c), d = pct(t.d, own ? 0 : TILE_D()) / 100, sk = !lightNow() && skin().tile, plain = !!sk && !mine && !mt, o = glass ? pct(tl.o, GLASS_O) / 100 : pct(t.o, sk && !own && t.d == null ? sk[1] : 100) / 100;
  const [a, b] = (own ? [t.c, t.c] : lightNow() ? ['#fffcf6', '#fffcf6'] : sk ? [sk[0], sk[0]] : ['#3c3a37', '#262421']).map(x => mixRgb(hexRgb(x), [0, 0, 0], d));
  const solid = mixRgb(appBg(), b, o);
  root.style.setProperty('--tile', rgba(a, o)); root.style.setProperty('--tile2', rgba(b, o)); root.style.setProperty('--tile2s', rgba(solid, 1)); root.style.setProperty('--td', Math.round(d * 100) + '%');
  if ((!plain || glass) && (own || t.d != null || o < 1)) root.dataset.tileInk = inkFor(solid); else delete root.dataset.tileInk;
  if ((!plain || glass) && (own || o < 1)) root.dataset.tileC = '1'; else delete root.dataset.tileC;
  root.classList.toggle('flat-tiles', plain && o === 0 && !glass); root.classList.toggle('glass', glass);
}
/* buttons: p = colour of the round tab buttons (Training plan, Library...), b = colour of the main buttons. None: the theme's. The text on and next to them is picked so it can be read. */
const BTN_SWATCH = [['#81b64c', 'Green'], ['#35b5a6', 'Teal'], ['#4fc3dc', 'Sky'], ['#4f8ff0', 'Blue'], ['#8b7cf6', 'Violet'], ['#c77ddb', 'Purple'], ['#ff66b3', 'Pink'], ['#d63c3c', 'Red'], ['#ff6a3d', 'Orange'], ['#e8b931', 'Gold'], ['#a9754b', 'Brown'], ['#8a94a0', 'Grey'], ['#f4f2ef', 'White']];
const conRatio = (a, b) => { const x = relLum(a) + .05, y = relLum(b) + .05; return x > y ? x / y : y / x; };
const onColour = c => conRatio(c, [26, 20, 16]) >= conRatio(c, [255, 255, 255]) ? '#1a1410' : '#ffffff';
function applyBtns() {
  const root = document.documentElement, t = lookOf('btns'), set = (k, v) => v ? root.style.setProperty(k, v) : root.style.removeProperty(k), p = isHex(t.p) && hexRgb(t.p), b = isHex(t.b) && hexRgb(t.b);
  if (p) {
    const under = root.dataset.bgC ? (root.style.getPropertyValue('--tile2s').match(/[\d.]+/g) || []).slice(0, 3).map(Number) : appBg(), to = relLum(under) < .2 ? [255, 255, 255] : [0, 0, 0];
    let x = p; for (let i = 1; i <= 20 && conRatio(x, under) < 4.6; i++) x = mixRgb(p, to, i / 20);
    root.dataset.pill = '1'; set('--pill', t.p); set('--pill-i', onColour(p)); set('--pill-t', rgba(x, 1));
  } else { delete root.dataset.pill; ['--pill', '--pill-i', '--pill-t'].forEach(k => set(k)); }
  set('--btn', b && t.b); set('--btn-i', b && onColour(b)); set('--btn-s', b && (skin().k === 'night' ? 'none' : `0 3px 0 ${rgba(mixRgb(b, [0, 0, 0], .38), 1)}`));
}
/* card designs: pictures drawn once, 1100 x 120, held to the right edge of the card */
const artRnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const artMany = (n, seed, f) => { const r = artRnd(seed); let h = ''; for (let i = 0; i < n; i++) h += f(r, i); return h; };
const artSvg = h => `<svg viewBox="0 0 1100 120" preserveAspectRatio="xMaxYMid slice">${h}</svg>`;
const BOLT = 'M34 0L4 56h22L14 104 62 38H36L52 0z';
const TIERS = [[5, 'Bronze', '#f0b98a', '#8a4d22'], [10, 'Silver', '#f1f4f7', '#7d8893'], [15, 'Gold', '#ffe48a', '#b07c12'], [20, 'Diamond', '#c9f3ff', '#2f7fb8'], [99, 'Master', '#ffb3a6', '#a81f2e']];
/* Vice City pieces, shared by the cards and the page backgrounds. id keeps each drawing's gradients apart. */
const VC = {
  stops: a => a.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join(''),
  sky: (id, w, h, a) => `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1">${VC.stops(a)}</linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id}s)"/>`,
  sun: (id, x, y, r) => `<defs><linearGradient id="${id}u" x1="0" y1="0" x2="0" y2="1">${VC.stops([[0, '#ffe066'], [.5, '#ff8a5c'], [1, '#ff2e93']])}</linearGradient><mask id="${id}m"><rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#fff"/>${[.08, .26, .44, .62, .8].map((t, i) => `<rect x="${x - r}" y="${y + r * t}" width="${2 * r}" height="${r * (.035 + i * .022)}"/>`).join('')}</mask></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}u)" mask="url(#${id}m)"/>`,
  palm: (x, y, k, c, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})" fill="${c}"><path d="M-5 0Q14 150-14 420L8 420Q30 150 6 0z"/>${[[-172, 92], [-150, 104], [-122, 92], [-92, 70], [-62, 88], [-32, 104], [-8, 94], [14, 70], [166, 70]].map(([a, l]) => { const t = a * Math.PI / 180, cx = Math.cos(t) * l * .55, cy = Math.sin(t) * l * .75 - 16; return `<path d="M0 0Q${cx.toFixed(0)} ${cy.toFixed(0)} ${(Math.cos(t) * l).toFixed(0)} ${(Math.sin(t) * l + 44).toFixed(0)}Q${(cx * .95).toFixed(0)} ${(cy + 24).toFixed(0)} 0 7z"/>`; }).join('')}<circle cx="-4" cy="8" r="6"/><circle cx="6" cy="9" r="6"/></g>`,
  city(w, y, c, seed, top) {
    const r = artRnd(seed), win = ['#ff4fa3', '#35e0e6', '#ffd36b']; let b = '', l = '';
    for (let x = -6; x < w;) { const bw = 20 + r() * 26, t = top * (.27 + r() * .73); b += `<rect x="${x.toFixed(0)}" y="${(y - t).toFixed(0)}" width="${bw.toFixed(0)}" height="${(t + 2).toFixed(0)}"/>`; for (let a = x + 4; a < x + bw - 5; a += 7) for (let q = y - t + 7; q < y - 6; q += 10) if (r() < .42) l += `<rect x="${a.toFixed(0)}" y="${q.toFixed(0)}" width="3" height="4" fill="${win[Math.floor(r() * 3)]}"/>`; x += bw + 1; }
    return `<g fill="${c}">${b}</g><g opacity=".75">${l}</g>`;
  }
};
const VSUN = [[0, '#3b1466'], [.55, '#d62f8a'], [1, '#ff9a5c']];
const CARD_ART = [
  ['none', 'Plain', '#161514', () => ''],
  ['vsun', 'Sunset Strip', '#1c0a33', () => artSvg(VC.sky('cv1', 1100, 120, VSUN) + VC.sun('cv1', 1036, 66, 42) + `<rect y="104" width="1100" height="16" fill="#1a0730"/>` + [150, 330, 520, 700].map((x, i) => VC.palm(x, 34 + i % 2 * 14, .4, '#1a0730', i % 2)).join('') + VC.palm(1078, 32, .42, '#1a0730') + VC.palm(984, 66, .26, '#1a0730', true)), '#8f2480'],
  ['vneon', 'Neon Nights', '#0d0628', () => artSvg(VC.sky('cv2', 1100, 120, [[0, '#0d0628'], [1, '#5a1a86']]) + VC.city(1104, 120, '#0a0420', 5, 108) + VC.palm(1072, 36, .42, '#05020f')), '#220c48'],
  ['vgrid', 'Retro Grid', '#16082f', () => artSvg(VC.sky('cv3', 1100, 120, VSUN) + VC.sun('cv3', 1036, 60, 44) + `<rect y="92" width="1100" height="28" fill="#12052a"/><path d="M0 92h1100" stroke="#ff4fa3" stroke-width="2"/><g stroke="#35e0e6" opacity=".7">${Array.from({ length: 81 }, (_, i) => `<path d="M${1036 + (i - 70) * 14} 92L${1036 + (i - 70) * 40} 120"/>`).join('')}<path d="M0 99h1100M0 108h1100"/></g>`), '#8f2480'],
  ['vocean', 'Ocean Drive', '#0b3a4a', () => artSvg(VC.sky('cv4', 1100, 120, [[0, '#0f6d7a'], [.6, '#c9508f'], [1, '#ffb38a']]) + VC.sun('cv4', 1034, 66, 40) + [160, 380, 620].map((x, i) => VC.palm(x, 36, .4, '#06222d', i % 2)).join('') + VC.palm(1078, 34, .42, '#06222d')), '#7a4a7c'],
  ['rank', 'Rank shield', '#141a26', () => {
    const n = rankNo(S.settings.band), t = TIERS.find(x => n <= x[0]);
    const leaf = [[0, 38, -62], [-9, 26, -38], [-14, 12, -14], [-14, -3, 10], [-10, -17, 34]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C-5-3-13-2-17 4C-10 7-4 6 0 0z"/>`).join('');
    return artSvg(`<defs><linearGradient id="caR" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="${t[2]}"/><stop offset="1" stop-color="${t[3]}"/></linearGradient><radialGradient id="caRg"><stop stop-color="${t[2]}" stop-opacity=".35"/><stop offset="1" stop-color="${t[2]}" stop-opacity="0"/></radialGradient></defs>
      <circle cx="1042" cy="56" r="120" fill="url(#caRg)"/><g fill="none" stroke="${t[2]}" stroke-width="7" opacity=".09">${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 56} 130l34-70-34-70"/>`).join('')}</g>
      <g transform="translate(1040 60) scale(.88) translate(-1042 -62)"><g fill="${t[2]}" opacity=".85"><g transform="translate(1012 58)">${leaf}</g><g transform="translate(1072 58) scale(-1 1)">${leaf}</g></g>
      <path d="M1042 16l27 9v28c0 20-12 33-27 41-15-8-27-21-27-41V25z" fill="url(#caR)" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/><path d="M1042 23l21 7v23c0 16-9 26-21 33-12-7-21-17-21-33V30z" fill="#12141a" fill-opacity=".72"/>
      <text x="1042" y="66" text-anchor="middle" font-size="31" font-weight="800" fill="${t[2]}" font-family="Figtree,system-ui,sans-serif">${n}</text><text x="1042" y="110" text-anchor="middle" font-size="11" font-weight="800" letter-spacing="1.5" fill="${t[2]}" font-family="Figtree,system-ui,sans-serif">${t[1].toUpperCase()}</text></g>`);
  }],
  ['bolts', 'Lightning', '#15132e', () => { const r = artRnd(77); return artSvg(`<defs><linearGradient id="caB" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff3a8"/><stop offset="1" stop-color="#f5a623"/></linearGradient><radialGradient id="caBg"><stop stop-color="#8f7bff" stop-opacity=".55"/><stop offset="1" stop-color="#8f7bff" stop-opacity="0"/></radialGradient></defs><ellipse cx="1035" cy="56" rx="130" ry="90" fill="url(#caBg)"/>${Array.from({ length: 13 }, (_, i) => `<path transform="translate(${20 + i * 77} ${(r() * 60 - 12).toFixed(0)}) rotate(${(r() * 24 - 8).toFixed(0)}) scale(${(.38 + r() * .4).toFixed(2)})" d="${BOLT}" fill="#b9a8ff" opacity="${(.14 + r() * .2).toFixed(2)}"/>`).join('')}<path transform="translate(1008 5) rotate(7)" d="${BOLT}" fill="url(#caB)"/>`); }],
  ['rain', 'Rain', '#172430', () => { const r = artRnd(41); let h = ''; for (let i = 0; i < 230; i++) { const x = r() * 1130, y = r() * 116, l = 9 + r() * 17; h += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(-l * .28).toFixed(1)} ${l.toFixed(1)}" opacity="${(.2 + r() * .5).toFixed(2)}"/>`; } for (let i = 0; i < 26; i++) h += `<ellipse cx="${(r() * 1100).toFixed(0)}" cy="${(108 + r() * 9).toFixed(0)}" rx="${(4 + r() * 6).toFixed(1)}" ry="1.6" opacity=".45"/>`; return artSvg(`<g fill="none" stroke="#8fc6ee" stroke-width="1.5" stroke-linecap="round">${h}</g>`); }],
  ['board', 'Chessboard', '#20301a', () => { let h = ''; for (let y = 0; y < 4; y++) for (let x = 0; x < 37; x++) if ((x + y) % 2) h += `M${1100 - x * 30 - 30} ${y * 30}h30v30h-30z`; return artSvg(`<path d="${h}" fill="#a8cf83" opacity=".3"/>`); }],
  ['army', 'Back rank', '#2b1d14', () => `<div class="ca-army">${['wr', 'wn', 'wb', 'wq', 'wk', 'wb', 'wn', 'wr'].map(p => `<i class="pc-${p}"></i>`).join('')}</div>`],
  ['knight', 'Knight', '#1e1730', () => '<i class="ca-kn pc-wn"></i>'],
  ['night', 'Night sky', '#0d1330', () => { const r = artRnd(19); let h = ''; for (let i = 0; i < 150; i++) h += `<circle cx="${(r() * 1100).toFixed(0)}" cy="${(r() * 118).toFixed(0)}" r="${(.5 + r() * 1.2).toFixed(1)}" opacity="${(.35 + r() * .65).toFixed(2)}"/>`; return artSvg(`<defs><mask id="caM"><rect width="1100" height="120" fill="#fff"/><circle cx="1024" cy="40" r="27" fill="#000"/></mask><radialGradient id="caMg"><stop stop-color="#fdf3c4" stop-opacity=".3"/><stop offset="1" stop-color="#fdf3c4" stop-opacity="0"/></radialGradient></defs><g fill="#fff">${h}</g><circle cx="1040" cy="48" r="78" fill="url(#caMg)"/><circle cx="1040" cy="48" r="30" fill="#fdf3c4" mask="url(#caM)"/>`); }],
  ['crown', 'Crown', '#2a1236', () => { const r = artRnd(5); return artSvg(`<defs><linearGradient id="caC" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#fff2b0"/><stop offset=".5" stop-color="#e8b931"/><stop offset="1" stop-color="#9a6a10"/></linearGradient><radialGradient id="caCg"><stop stop-color="#ffd76a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs><circle cx="1036" cy="60" r="110" fill="url(#caCg)"/><g fill="#ffe08a">${Array.from({ length: 60 }, () => `<path transform="translate(${(r() * 1090).toFixed(0)} ${(r() * 116).toFixed(0)}) scale(${(.3 + r() * .7).toFixed(2)})" d="M0-6L1.4-1.4 6 0 1.4 1.4 0 6-1.4 1.4-6 0-1.4-1.4z" opacity="${(.15 + r() * .4).toFixed(2)}"/>`).join('')}</g><g fill="url(#caC)"><path d="M1004 80l-9-44 24 18 17-31 17 31 24-18-9 44z"/><rect x="1003" y="84" width="66" height="10" rx="3"/><circle cx="1036" cy="19" r="5"/><circle cx="994" cy="33" r="4.4"/><circle cx="1078" cy="33" r="4.4"/></g><circle cx="1036" cy="68" r="5" fill="#d63c3c"/><circle cx="1018" cy="71" r="3.4" fill="#4c94f0"/><circle cx="1054" cy="71" r="3.4" fill="#4c94f0"/>`); }],
  ['fire', 'On fire', '#210d08', () => { const r = artRnd(33), row = (h, f, o) => { let d = 'M0 120'; for (let x = 0; x < 1100; x += 44) { const t = h * (.55 + r() * .6); d += `C${x + 4} ${120 - t * .5} ${x + 20} ${120 - t * .55} ${x + 17 + r() * 8} ${(120 - t).toFixed(0)}C${x + 34} ${120 - t * .7} ${x + 42} ${120 - t * .4} ${x + 44} 112`; } return `<path d="${d}V120z" fill="${f}" opacity="${o}"/>`; }; let s = ''; for (let i = 0; i < 40; i++) s += `<circle cx="${(r() * 1100).toFixed(0)}" cy="${(8 + r() * 70).toFixed(0)}" r="${(.7 + r() * 1.5).toFixed(1)}" opacity="${(.3 + r() * .6).toFixed(2)}"/>`; return artSvg(`<defs><linearGradient id="caF" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffb02e"/></linearGradient></defs>${row(84, '#a3260f', .6)}${row(56, 'url(#caF)', .75)}${row(26, '#ffe08a', .8)}<g fill="#ffb35c">${s}</g>`); }],
  ['moves', 'Score sheet', '#221d18', () => { const g = '1. e4 e5  2. Nf3 d6  3. d4 Bg4  4. dxe5 Bxf3  5. Qxf3 dxe5  6. Bc4 Nf6  7. Qb3 Qe7  8. Nc3 c6  9. Bg5 b5  10. Nxb5 cxb5  11. Bxb5+ Nbd7  12. O-O-O Rd8  13. Rxd7 Rxd7  14. Rd1 Qe6  15. Bxd7+ Nxd7  16. Qb8+ Nxb8  17. Rd8#'; const w = g.split(/ {2}/); return artSvg(`<g stroke="#e8d9b8" opacity=".14">${[24, 48, 72, 96].map(y => `<path d="M0 ${y}h1100"/>`).join('')}</g><g fill="#e8d9b8" opacity=".36" font-family="Georgia,serif" font-style="italic" font-size="16">${[0, 1, 2, 3, 4].map(k => `<text x="1094" y="${18 + k * 24}" text-anchor="end">${esc(w.slice(k * 4 % 17).concat(w).slice(0, 12).join('   '))}</text>`).join('')}</g>`); }]
];
const cardS = () => { const p = S.settings.pcard || {}, sk = skin().card; return { css: !S.settings.pcard && sk ? sk[1] : null, c: isHex(p.c) ? p.c : sk ? sk[0] : '#161514', o: pct(p.o, 100), a: CARD_ART.some(x => x[0] === p.a) ? p.a : 'none', s: pct(p.s, 100) }; };
const cardArt = k => (CARD_ART.find(x => x[0] === k) || CARD_ART[0])[3]();
// a design that fills the card (5th item: its usual colour) counts when choosing the text colour
const cardLook = p => { const c = hexRgb(p.c), sky = CARD_ART.find(x => x[0] === p.a)[4], under = mixRgb(appBg(), c, p.o / 100); return `data-ink="${inkFor(sky ? mixRgb(under, hexRgb(sky), .7 * p.s / 100) : under)}" ${p.css ? 'data-own="0" ' : ''}style="background:${p.css || rgba(c, p.o / 100)}"`; };
function rankProgress() {
  const st = S.settings, [lo, hi] = bandRange(st.band), next = BANDS[BANDS.indexOf(st.band) + 1], r = st.rating;
  if (!next) return { pct: 100, txt: `${rankName(st.band)}, the top rank` };
  if (r == null || r === '') return { pct: 0, txt: `Add your rating to see how close ${rankName(next)} is` };
  return { pct: clamp((r - lo) / (hi - lo) * 100, 0, 100), txt: r >= hi ? `Ready for ${rankName(next)}` : `${hi - r} rating points to ${rankName(next)}` };
}
// live = on Home, where its parts can be tapped; otherwise a picture of it for Settings
function pcardHTML(live) {
  const st = S.settings, p = cardS(), g = rankProgress(), pts = `<span data-xpv>${xpNum(xpTotal())}</span> pts`;
  return `<div class="pwrap"><div class="profile pcard art-${p.a}" ${cardLook(p)}><div class="pc-art" aria-hidden="true" style="opacity:${p.s / 100}">${cardArt(p.a)}</div>
    <div class="av-btn"${live ? ' id="homeAv"' : ''}>${avatarHTML(st.avatar)}</div>
    <div class="grow"><div class="name-row">${live ? `<h1>${esc(st.name || 'Player')}</h1>` : `<b class="pc-nm">${esc(st.name || 'Player')}</b>`}</div><div class="band"><span class="plq">${rankName(st.band)}</span>${live ? `<button class="small pc-pts" id="xpBtn" title="See where your points came from">${pts}</button>` : `<span class="small pc-pts">${pts}</span>`}</div></div></div>
    ${live ? `<button class="pc-rank" id="gradBar" title="${esc(g.txt)}" aria-label="${esc(g.txt)}. Tap to update your rating."><b style="width:${g.pct}%"></b></button>` : `<span class="pc-rank"><b style="width:${g.pct}%"></b></span>`}</div>`;
}
/* the controls both sheets share */
const swatchHTML = (cur, first, list = SWATCH) => `<div class="field"><span>Colour</span><div class="sw-grid" role="radiogroup" aria-label="Colour">${first || ''}${list.map(([c, l]) => `<button type="button" role="radio" class="sw-c" data-sw="${c}" aria-label="${l}" title="${l}" style="--c:${c}"></button>`).join('')}<label class="sw-c sw-any" title="Any colour"><input type="color" id="swAny" value="${isHex(cur) ? cur : '#81b64c'}" aria-label="Pick any colour"></label></div></div>`;
const rangeHTML = (id, l) => `<label class="field rg"><span>${l}<output id="${id}V"></output></span><input type="range" id="${id}" min="0" max="100" step="5"></label>`;
function paintControls(s, cur, ranges) {
  const known = $$('[data-sw]', s).some(b => b.dataset.sw === cur);
  $$('[data-sw]', s).forEach(b => { const on = b.dataset.sw === (cur || ''); b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
  $('.sw-any', s).classList.toggle('on', !!cur && !known); if (cur) $('#swAny', s).value = cur;
  for (const [id, v] of ranges) { $('#' + id, s).value = v; $('#' + id + 'V', s).textContent = v + '%'; }
}
function cardSheet() {
  const st = S.settings;
  openSheet(`<h3>Profile card</h3><div class="cz-prev" id="czPrev"></div>
    <div class="field"><span>Design</span><div class="ca-grid" role="radiogroup" aria-label="Design">${CARD_ART.map(([k, l, c]) => `<button type="button" role="radio" class="ca-opt" data-ca="${k}"><span class="ca-th" style="background:${c}">${cardArt(k)}</span>${l}</button>`).join('')}</div></div>
    ${swatchHTML(cardS().c)}${rangeHTML('czO', 'Background opacity')}${rangeHTML('czS', 'Design strength')}
    <div class="acts"><button class="btn ghost" id="czReset">Reset</button><button class="btn primary" id="czDone">Done</button></div>`, s => {
    const draw = () => { const p = cardS(); $('#czPrev', s).innerHTML = pcardHTML(false); paintControls(s, p.c, [['czO', p.o], ['czS', p.s]]); $('#czS', s).disabled = p.a === 'none'; $$('[data-ca]', s).forEach(b => { const on = b.dataset.ca === p.a; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); }); };
    const set = o => { const { css, ...p } = cardS(); st.pcard = Object.assign(p, o); saveSettings(); draw(); };
    $$('[data-ca]', s).forEach(b => b.onclick = () => set({ a: b.dataset.ca, c: CARD_ART.find(x => x[0] === b.dataset.ca)[2] }));
    $$('[data-sw]', s).forEach(b => b.onclick = () => set({ c: b.dataset.sw }));
    $('#swAny', s).oninput = e => set({ c: e.target.value });
    $('#czO', s).oninput = e => set({ o: +e.target.value }); $('#czS', s).oninput = e => set({ s: +e.target.value });
    $('#czReset', s).onclick = () => { st.pcard = null; saveSettings(); draw(); };
    $('#czDone', s).onclick = closeSheet;
    draw();
  }, () => rerender());
}
function tileSheet() {
  lookTab = '';
  openSheet(`<h3>Tiles</h3>${lookTabsHTML()}
    <div class="cz-prev"><div class="stats"><div class="stat"><b>12</b><span>Books</span></div><div class="stat"><b>4</b><span>Completed</span></div><div class="stat"><b>9h</b><span>Studied</span></div></div><div class="px-row"><span class="fa-ic" style="background:#f2a541">${icon('clock')}</span><span class="grow"><b>Puzzle Rush</b><small>3 or 5 minutes, 3 strikes</small></span></div></div>
    <div class="field"><span>Material</span><div class="seg" role="radiogroup" aria-label="Material"><button type="button" role="radio" data-tg="">Solid</button><button type="button" role="radio" data-tg="1">Liquid glass</button></div></div>
    ${swatchHTML(lookOf('tiles').c, '<button type="button" role="radio" class="sw-c sw-th" data-sw="" aria-label="Theme colour" title="Theme colour"></button>')}${rangeHTML('tzD', 'Darkness')}${rangeHTML('tzO', 'Opacity')}
    <div class="acts"><button class="btn ghost" id="tzReset">Reset</button><button class="btn primary" id="tzDone">Done</button></div>`, s => {
    const draw = () => { const t = lookOf('tiles'); applyLook(); tabs(); paintControls(s, t.c || '', [['tzD', pct(t.d, t.c ? 0 : TILE_D())], ['tzO', pct(t.o, t.g ? GLASS_O : 100)]]); $$('[data-tg]', s).forEach(b => { const on = !!b.dataset.tg === !!t.g; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); }); };
    const tabs = bindLookTabs(s, 'tiles', () => draw());
    const set = o => { const { c, d, o: op, g } = lookOf('tiles'); setLook('tiles', lookTab, Object.assign({ c, d, o: op, g }, o)); saveSettings(); draw(); };
    $$('[data-sw]', s).forEach(b => b.onclick = () => set({ c: b.dataset.sw || null, d: b.dataset.sw ? null : (skin().tiles || {}).d }));
    $('#swAny', s).oninput = e => set({ c: e.target.value, d: null });
    $$('[data-tg]', s).forEach(b => b.onclick = () => set({ g: !!b.dataset.tg, o: null }));
    $('#tzD', s).oninput = e => set({ d: +e.target.value }); $('#tzO', s).oninput = e => set({ o: +e.target.value });
    $('#tzReset', s).onclick = () => { setLook('tiles', lookTab, null); saveSettings(); draw(); };
    $('#tzDone', s).onclick = closeSheet;
    draw();
  }, lookDone);
}
function btnSheet() {
  lookTab = ''; let part = 'p';
  openSheet(`<h3>Buttons</h3>${lookTabsHTML()}
    <div class="cz-prev bt-prev" aria-hidden="true"><div class="pills gr"><span class="pill on">Training plan</span><span class="pill">Activity</span></div><span class="btn primary">Keep reading</span></div>
    <div class="field"><span>Which buttons</span><div class="seg" role="radiogroup" aria-label="Which buttons"><button type="button" role="radio" data-bp="p">Tab buttons</button><button type="button" role="radio" data-bp="b">Main buttons</button></div><p class="mute small" id="btNote" style="margin:8px 0 0"></p></div>
    ${swatchHTML('', '<button type="button" role="radio" class="sw-c sw-th" data-sw="" aria-label="Theme colour" title="Theme colour"></button>', BTN_SWATCH)}
    <div class="acts"><button class="btn ghost" id="btReset">Reset</button><button class="btn primary" id="btDone">Done</button></div>`, s => {
    const draw = () => {
      applyLook(); tabs(); paintControls(s, lookOf('btns')[part] || '', []);
      $$('[data-bp]', s).forEach(b => { const on = b.dataset.bp === part; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
      $('#btNote', s).textContent = part === 'p' ? 'Training plan, Activity, Library, Completed and the like. Your own rank stays gold.' : 'Keep reading, Start rated puzzles, Done and the like.';
    };
    const tabs = bindLookTabs(s, 'btns', () => draw());
    const set = c => { const { p, b } = lookOf('btns'); setLook('btns', lookTab, Object.assign({ p, b }, { [part]: c })); saveSettings(); draw(); };
    $$('[data-bp]', s).forEach(b => b.onclick = () => { part = b.dataset.bp; draw(); });
    $$('[data-sw]', s).forEach(b => b.onclick = () => set(b.dataset.sw || null));
    $('#swAny', s).oninput = e => set(e.target.value);
    $('#btReset', s).onclick = () => { setLook('btns', lookTab, null); saveSettings(); draw(); };
    $('#btDone', s).onclick = closeSheet;
    draw();
  }, lookDone);
}
/* ---------------- the page background: a colour and a design behind every tab ----------------
   bg = c colour (none: the theme's), a design, s design strength, m matching buttons and tiles (Vice City only).
   Designs are drawn for the size of the window. Games, puzzles and books take the colour, never the design. */
const BG_SWATCH = [['#000000', 'Pure black'], ['#1f2023', 'Charcoal'], ['#2b323b', 'Slate'], ['#131c31', 'Midnight navy'], ['#1b3557', 'Deep blue'], ['#123b3b', 'Dark teal'], ['#1f3a22', 'Forest green'], ['#42191f', 'Burgundy'], ['#2a2148', 'Dark violet'], ['#3f2a1c', 'Walnut brown'], ['#3f2038', 'Plum'], ['#ece6da', 'Ivory']];
const bgStars = (w, h, n) => artMany(n, 19, r => `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(.6 + r() * 1.2).toFixed(1)}" fill="#fff" opacity="${(.3 + r() * .6).toFixed(2)}"/>`);
const bgGlow = (id, w, h, a) => `<defs>${a.map(([, , , , c, o], i) => `<radialGradient id="${id}${i}"><stop stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${a.map(([x, y, rx, ry], i) => `<ellipse cx="${w * x}" cy="${h * y}" rx="${w * rx}" ry="${h * ry}" fill="url(#${id}${i})"/>`).join('')}`;
const bgArea = (w, h) => clamp(w * h / 329160, .3, 5);
const BG_PC = ['M7 21h11v-2H7zm1-3h9c0-3-1.600-4.400-1.600-7.300 0-1.300.6-2.200 1.600-3l-1.200-2.400C14 4.100 12 3 9.600 3L9 5.200 7 6l.6 2.200L6 9.600l1.200 2c1.800-.9 3-.8 4.600-1.800C10.500 13 8 14.400 8 18z', 'M12 3a4 4 0 0 0-2.400 7.200L8 12h2.400c0 3-1 5-3.400 7v2h10v-2c-2.400-2-3.400-4-3.400-7H16l-1.600-1.800A4 4 0 0 0 12 3z', 'M6 3h3v2h2V3h2v2h2V3h3v5l-2 2v7l2 2v2H6v-2l2-2v-7L6 8z'];
const bgDash = (w, y, h, n, seed, cols) => artMany(n, seed, r => `<rect x="${(r() * w).toFixed(0)}" y="${(y + 6 + r() * (h - y - 8)).toFixed(0)}" width="${(8 + r() * 32).toFixed(0)}" height="2" fill="${cols[Math.floor(r() * cols.length)]}" opacity="${(.15 + r() * .4).toFixed(2)}"/>`);
const bgWood = (w, h) => { let g = ''; for (let x = 98; x < w; x += 98) g += `<path d="M${x} 0v${h}"/>`; return `<filter id="bwf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09 .004" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 .8  0 0 0 0 .5  0 0 0 0 .28  1.9 0 0 0 -.6"/></filter><rect width="${w}" height="${h}" filter="url(#bwf)" opacity=".28"/><g stroke="#170d06" stroke-width="2">${g}</g>`; };
const BG_ART = [
  ['none', 'Plain', null, () => ''],
  ['study', 'The Study', '#211711', (w, h) => `<defs><radialGradient id="bsl" cx=".5" cy="0" r="1"><stop stop-color="#ffd08a" stop-opacity=".3"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></radialGradient></defs><g opacity=".62">${bgWood(w, h)}</g><ellipse cx="${w / 2}" cy="-20" rx="${Math.max(330, w * .55).toFixed(0)}" ry="270" fill="url(#bsl)"/>`],
  ['vsun', 'Sunset Strip', '#2a0f45', (w, h) => { const y = h * .7; return VC.sky('bv1', w, h, [[0, '#2a0f45'], [.3, '#6b1f7c'], [.52, '#a82a72'], [.7, '#d9654f'], [.701, '#210b3b'], [1, '#1c0a33']]) + `<g opacity=".5">${VC.sun('bv1', w / 2, h * .58, 120)}</g><rect y="${y}" width="${w}" height="${h - y}" fill="#210b3b"/>` + `<g transform="translate(${w / 2 - 110})">${bgDash(190, y, h, 40, 9, ['#ff7aa8'])}</g>` + VC.palm(26, h * .39, 1.05, '#14052a') + VC.palm(w - 20, h * .46, .95, '#14052a', true); }, { ac: '#ff5cab', ti: '#180828' }],
  ['vneon', 'Neon Nights', '#0d0628', (w, h) => { const y = h * .76; return VC.sky('bv2', w, h, [[0, '#0d0628'], [.45, '#2b0f5a'], [.75, '#7a1c86'], [.76, '#0d0628'], [1, '#0a0420']]) + bgStars(w, h * .5, 80 * bgArea(w, h)) + VC.city(w, y, '#090318', 7, 150) + `<path d="M0 ${y}h${w}" stroke="#ff4fa3" stroke-width="2"/>` + bgDash(w, y, h, 70 * bgArea(w, h), 3, ['#ff4fa3', '#35e0e6']) + VC.palm(22, h * .43, 1, '#05020f') + VC.palm(w - 18, h * .38, 1.1, '#05020f', true); }, { ac: '#35e0e6', ti: '#0a041c' }],
  ['vgrid', 'Retro Grid', '#16082f', (w, h) => { const y = h * .61; let g = ''; for (let i = -40; i <= 40; i++) g += `<path d="M${w / 2 + i * 16} ${y}L${w / 2 + i * 95} ${h}"/>`; for (let k = 0; k < 11; k++) g += `<path d="M0 ${(y + (h - y) * Math.pow(k / 10, 2.1)).toFixed(0)}h${w}"/>`; return VC.sky('bv3', w, h, [[0, '#16082f'], [.35, '#3a1068'], [.61, '#b0257f']]) + bgStars(w, h * .5, 80 * bgArea(w, h)) + `<g opacity=".5">${VC.sun('bv3', w / 2, h * .54, 110)}</g><rect y="${y}" width="${w}" height="${h - y}" fill="#12052a"/><g stroke="#35e0e6" stroke-width="1.3" opacity=".5">${g}</g><path d="M0 ${y}h${w}" stroke="#ff4fa3" stroke-width="2.5"/>`; }, { ac: '#ff5cab', ti: '#100524' }],
  ['vocean', 'Ocean Drive', '#0b3a4a', (w, h) => { const wave = (y, c) => { let d = `M-10 ${y}`; for (let x = -10; x < w; x += 200) d += `q50-26 100 0t100 0`; return `<path d="${d}" stroke="${c}"/>`; }; return VC.sky('bv4', w, h, [[0, '#0b3a4a'], [.4, '#11707c'], [.7, '#a84580'], [1, '#5b1f63']]) + VC.palm(20, h * .36, 1.2, '#06222d') + VC.palm(w - 24, h * .42, 1.15, '#06222d', true) + VC.palm(w * .77, h * .62, .8, '#06222d') + `<g fill="none" stroke-width="3" opacity=".6">${wave(h * .76, '#ff8fc7')}${wave(h * .785, '#7ff3ea')}</g>`; }, { ac: '#ff8fc7', ti: '#051a22' }],
  ['board', 'Chessboard', '#23291f', (w, h) => `<defs><linearGradient id="bbg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="bbm"><rect width="${w}" height="${h}" fill="url(#bbg)"/></mask><pattern id="bbp" width="78" height="78" patternUnits="userSpaceOnUse"><path d="M0 0h39v39H0zM39 39h39v39H39z" fill="#81b64c" fill-opacity=".34"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#bbp)" mask="url(#bbm)"/>`],
  ['pieces', 'Chess pieces', '#2b2723', (w, h) => { let g = ''; for (let y = 0, j = 0; y < h; y += 62, j++) for (let x = j % 2 ? 20 : -14, i = 0; x < w; x += 68, i++) g += `<path transform="translate(${x} ${y}) scale(1.5)" d="${BG_PC[(i + j) % 3]}"/>`; return `<g fill="#e8d9b8" opacity=".2">${g}</g>`; }],
  ['rain', 'Rainy night', '#14202c', (w, h) => `<g stroke="#8fc6ee" stroke-width="1.6" stroke-linecap="round">${artMany(330 * bgArea(w, h), 41, r => { const l = 12 + r() * 22; return `<path d="M${(r() * (w + 20)).toFixed(0)} ${(r() * h).toFixed(0)}l${(-l * .28).toFixed(1)} ${l.toFixed(1)}" opacity="${(.2 + r() * .4).toFixed(2)}"/>`; })}</g>`],
  ['bolts', 'Lightning', '#17152c', (w, h) => { let g = '', i = 0; const r = artRnd(77); for (let y = 0; y < h; y += 125) for (let x = -10; x < w; x += 105, i++) g += `<path transform="translate(${(x + r() * 40).toFixed(0)} ${(y + r() * 40).toFixed(0)}) rotate(${(r() * 24 - 8).toFixed(0)}) scale(${(.45 + r() * .35).toFixed(2)})" d="${BOLT}" fill="${i % 3 ? '#b9a8ff' : '#ffd65c'}" opacity="${i % 3 ? .2 : .36}"/>`; return bgGlow('bbl', w, h, [[.9, .47, .67, .31, '#7d66ff', .5], [.08, .83, .56, .26, '#7d66ff', .5]]) + g; }],
  ['stars', 'Starry night', '#0d1330', (w, h) => bgStars(w, h, 260 * bgArea(w, h))],
  ['aurora', 'Northern lights', '#0c1a24', (w, h) => bgGlow('bau', w, h, [[.15, .38, .95, .36, '#3cdc96', .5], [.95, .55, .95, .32, '#5082ff', .5], [.3, .88, 1.05, .36, '#9650e6', .5]])],
  ['marble', 'Dark marble', '#1b1c1f', (w, h) => `<filter id="bmf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".005 .009" numOctaves="5" seed="8"/><feColorMatrix values="0 0 0 0 .85  0 0 0 0 .87  0 0 0 0 .92  1 0 0 0 0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 .1 .12 .16 .2 .3 1 .3 .16 .22 .9 .2 .1 .05 0 0"/></feComponentTransfer></filter><rect width="${w}" height="${h}" filter="url(#bmf)" opacity=".32"/>`],
  ['wood', 'Walnut wood', '#3a2517', bgWood],
  ['moves', 'Score sheet', '#26211b', (w, h) => { const m = '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8'.split(' '); let l = '', t = ''; for (let i = 0; i * 27 < h + 27; i++) { l += `<path d="M0 ${i * 27 + 8}h${w}"/>`; t += `<text x="${-(i * 37 % 90)}" y="${i * 27 + 2}">${Array(Math.ceil(w / 900) + 1).fill(m.slice(i % 8).concat(m.slice(0, i % 8)).join(' ')).join(' ')}</text>`; } return `<g stroke="#e8d9b8" opacity=".12">${l}</g><g fill="#e8d9b8" opacity=".13" font-family="Georgia,serif" font-style="italic" font-size="17">${t}</g>`; }],
  ['royal', 'Royal diamonds', '#24162f', (w, h) => `<defs><pattern id="brp" width="52" height="78" patternUnits="userSpaceOnUse"><path d="M26 0l26 39-26 39L0 39z" fill="#b07ae0" fill-opacity=".14" stroke="#e8b931" stroke-opacity=".3"/><g fill="#e8b931" fill-opacity=".6"><circle cx="26" r="2.5"/><circle cx="26" cy="78" r="2.5"/></g></pattern></defs><rect width="${w}" height="${h}" fill="url(#brp)"/>`],
  ['embers', 'Embers', '#1d0f0b', (w, h) => `<defs><linearGradient id="beg" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#ff5a1f" stop-opacity="0"/><stop offset="1" stop-color="#ff5a1f" stop-opacity=".5"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#beg)"/><g fill="#ffb35c">${artMany(170 * bgArea(w, h), 33, r => `<circle cx="${(r() * w).toFixed(0)}" cy="${(h * Math.sqrt(r())).toFixed(0)}" r="${(.8 + r() * 2.2).toFixed(1)}" opacity="${(.3 + r() * .6).toFixed(2)}"/>`)}</g>`],
  ['emerald', 'Emerald glow', '#0f1a14', (w, h) => bgGlow('bem', w, h, [[.9, .36, .85, .34, '#81b64c', .5], [.05, .62, .95, .36, '#18825a', .55], [.8, .96, .95, .32, '#81b64c', .4]])]
];
/* ---------------- COSY THEMES (v67): a scene each, drawn for any screen shape, plus what moves in it ----------------
   Scenes are 844 high and as wide as the screen's shape needs. Rain, snow, sparks and the like are drawn by bgFx below, not here. */
const czMap = (n, f) => Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => f(i)).join('');
const czLin = (id, ...s) => `<linearGradient id="${id}" x2="0" y2="1">${s.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const czRad = (id, c, o, at = '') => `<radialGradient id="${id}" ${at}><stop stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const czBlur = (id, s) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
const czFill = (W, f, o = 1) => `<rect width="${W}" height="844" fill="${f}" opacity="${o}"/>`;
const czPine = (x, y, h, c) => `<path fill="${c}" d="M${x.toFixed(0)} ${(y - h).toFixed(0)}l${(h * .17).toFixed(1)} ${(h * .38).toFixed(1)}h${(-h * .06).toFixed(1)}l${(h * .14).toFixed(1)} ${(h * .29).toFixed(1)}h${(-h * .08).toFixed(1)}l${(h * .16).toFixed(1)} ${(h * .33).toFixed(1)}h${(-h * .66).toFixed(1)}l${(h * .16).toFixed(1)} ${(-h * .33).toFixed(1)}h${(-h * .08).toFixed(1)}l${(h * .14).toFixed(1)} ${(-h * .29).toFixed(1)}h${(-h * .06).toFixed(1)}z"/>`;
const czHill = (W, y, amp, step, c) => { let d = `M0 ${y}`; for (let x = 0, i = 0; x < W; x += step, i++) d += `q${step / 2} ${i % 2 ? amp : -amp} ${step} 0`; return `<path d="${d}V844H0z" fill="${c}"/>`; };
const czCandle = ([x, y, h, w = 16]) => `<circle cx="${x}" cy="${y - h - 8}" r="${w * 4.2}" fill="url(#gl)"/><rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="url(#wx)"/><path d="M${x} ${y - h}v-5" stroke="#2a1a10" stroke-width="1.6"/><path transform="translate(${x} ${y - h - 3}) scale(${w / 16})" d="M0-20q9 11 0 20q-9-9 0-20z" fill="#ffc04d"/><path transform="translate(${x} ${y - h - 3}) scale(${w / 16})" d="M0-12q4 6 0 11q-4-5 0-11z" fill="#fff3c4"/>`;
const CZ_WAX = czRad('gl', '#ffab45', .5) + czLin('wx', [0, '#ffe9bd'], [.5, '#e0b67a'], [1, '#7a5530']);
const CZ_AT = { // candles: x, foot, height, width
  candles: W => [[W - 32, 552, 58, 18], [W - 62, 552, 38, 18], [W - 92, 552, 24, 18], [36, 792, 90, 20], [70, 792, 54, 22], [W - 40, 792, 74, 20], ...(W > 600 ? [[W * .3, 552, 50, 18], [W * .33, 552, 30, 18], [W * .5, 792, 60, 20]] : [])],
  wizard: W => [[W - 122, 566, 34, 12], [58, 436, 34, 12], [W - 58, 726, 40, 12], [96, 716, 38, 12], ...(W > 600 ? [[W * .35, 330, 36, 12], [W * .6, 480, 36, 12]] : [])]
};
const CZ_LEAF = 'M0-11l2.200 4.200 2.600-1.300-1 5.600L7-5.200l.7 2 3.500-.5L9.800-.3l1.400 1.100-5.600 4.400.6 2.300-5.400-.8.300 5.300h-2.200l.3-5.300-5.400.8.6-2.300L-11.200.8l1.400-1.100-1.400-3.400 3.500.5.700-2 3.200 2.700-1-5.600 2.600 1.300z';
const CZ_ART = {
  cabin: (W, r) => { const lh = 76; return `<defs>${czLin('l', [0, '#2a160b'], [.12, '#6b4022'], [.42, '#7d4d2a'], [.8, '#4b2a15'], [1, '#1d0e06'])}${czLin('t', [0, '#0b0502'], [.4, '#0b050200'])}${czLin('f', [.3, '#ff8a2b00'], [1, '#ff8a2b99'])}</defs>${czMap(12, i => `<rect y="${i * lh - 10}" width="${W}" height="${lh - 3}" rx="9" fill="url(#l)"/>` + czMap(W / 56, () => `<path d="M${r(-60, W).toFixed(0)} ${(i * lh + r(4, 54)).toFixed(0)}q${r(30, 70).toFixed(0)} ${r(-5, 5).toFixed(0)} ${r(90, 190).toFixed(0)} 0" fill="none" stroke="#2a1508" stroke-width="${r(.6, 1.8).toFixed(1)}" opacity=".45"/>`) + (i % 2 ? `<ellipse cx="${r(30, W - 30).toFixed(0)}" cy="${i * lh + 28}" rx="10" ry="6" fill="#2f1809" opacity=".7"/>` : ''))}${czFill(W, '#160a04', .42)}${czFill(W, 'url(#t)', .7)}${czFill(W, 'url(#f)')}`; },
  window: (W, r) => { const cs = ['#ffb84d', '#ff9a3d', '#ffd27a', '#e8604c', '#7fc4e8', '#ffcf6b']; return `<defs>${czLin('s', [0, '#0e1a28'], [.5, '#1c3145'], [1, '#22374a'])}${czLin('dr', [0, '#0b1520'], [1, '#cfe6f5'])}${czBlur('b', 7)}${czBlur('c', 3)}</defs>${czFill(W, 'url(#s)')}<g filter="url(#b)">${czMap(W / 44, i => `<rect x="${i * 48 - 10}" y="${r(300, 470).toFixed(0)}" width="${r(34, 52).toFixed(0)}" height="600" fill="#0d1925" opacity=".8"/>`)}</g><g filter="url(#c)">${czMap(W / 12, () => `<circle cx="${r(0, W).toFixed(0)}" cy="${r(340, 840).toFixed(0)}" r="${r(8, 25).toFixed(0)}" fill="${cs[Math.floor(r(0, 6))]}" opacity="${r(.16, .5).toFixed(2)}"/>`)}</g>${czMap(W / 2.2, () => { const q = r(.8, 3.2), x = r(0, W), y = r(0, 844); return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${q.toFixed(1)}" ry="${(q * 1.18).toFixed(1)}" fill="url(#dr)" opacity="${r(.3, .7).toFixed(2)}"/>`; })}`; },
  porch: (W, r) => { const cs = ['#d66a28', '#b8391c', '#e29a36', '#96301a', '#d98430'], crown = (a, b) => `<circle cx="${r(a, b).toFixed(0)}" cy="${r(-20, 330).toFixed(0)}" r="${r(26, 60).toFixed(0)}" fill="${cs[Math.floor(r(0, 5))]}" opacity=".6"/>`; return `<defs>${czLin('s', [0, '#43201c'], [.4, '#8a3f22'], [.64, '#cf7a34'], [1, '#6e2f15'])}${czBlur('b', 14)}${czRad('u', '#ffe0a0', .8)}</defs>${czFill(W, 'url(#s)')}<circle cx="${W - 90}" cy="520" r="170" fill="url(#u)"/><g filter="url(#b)">${czMap(W / 12, () => `<circle cx="${r(-20, W + 20).toFixed(0)}" cy="${r(430, 640).toFixed(0)}" r="${r(18, 42).toFixed(0)}" fill="${cs[Math.floor(r(0, 5))]}" opacity=".5"/>`)}${czMap(14, () => crown(-30, 100))}${czMap(14, () => crown(W - 100, W + 30))}</g>${czHill(W, 640, 26, 200, '#5e2813')}<g fill="#2a120b"><path d="M-6 844V210q8 60 14 90l34-60-26 90 4 514z"/><path d="M${W - 20} 844l2-430-28-80 32 52 8-136 10 100v494z"/></g><g fill="#3a1a0e"><rect y="700" width="${W}" height="13"/><rect y="800" width="${W}" height="12"/>${czMap(W / 38 + 1, i => `<rect x="${i * 38 + 4}" y="708" width="9" height="96"/>`)}</g>${czFill(W, '#1c0a06', .36)}`; },
  snowed: (W, r) => { const x = W - 74; return `<defs>${czLin('s', [0, '#16253f'], [.5, '#33507a'], [.68, '#6d8cb2'], [1, '#b9cce0'])}${czLin('g', [0, '#7f99b8'], [1, '#56739a'])}${czRad('w', '#ffb54a', .8)}${czRad('m', '#e8f4ff', .4)}</defs>${czFill(W, 'url(#s)')}<circle cx="${W - 60}" cy="96" r="56" fill="url(#m)"/><circle cx="${W - 60}" cy="96" r="22" fill="#f5f2e2" opacity=".85"/><path d="M0 470${czMap(W / 180 + 1, () => 'l70-80 40 40 70-90 60 70 40 60')}V844H0z" fill="#4c6b95" opacity=".55"/>${czMap(W / 28 + 1, i => czPine(i * 30 + r(-8, 8), 560, r(70, 120), '#28425f'))}${czHill(W, 556, 16, 195, 'url(#g)')}<circle cx="${x}" cy="534" r="74" fill="url(#w)"/><path d="M${x - 34} 514h68v44h-68z" fill="#4a2c1c"/><path d="M${x + 16} 472h9v24h-9z" fill="#5a3826"/><path d="M${x - 44} 517l44-35 44 35-5 6-39-29-39 29z" fill="#f7fbff"/><path d="M${x - 24} 525h15v14h-15z" fill="#ffcf6b"/><path d="M${x + 8} 525h14v33h-14z" fill="#ffb54a"/>${czPine(34, 700, 170, '#1b3049')}${czPine(W - 14, 720, 150, '#1b3049')}${czHill(W, 690, 22, 260, '#6f8bad')}${czFill(W, '#0e1a30', .28)}`; },
  library: (W, r) => { const cs = ['#6b1f24', '#7d2a2a', '#4a1a2a', '#2f4a38', '#8a5a24', '#3a2c4a', '#5a3a20', '#94702e', '#26394a'], a = W - 96; return `<defs>${czRad('gl', '#ffab45', .5)}${czLin('sh', [0, '#6b4424'], [1, '#3a2210'])}${czLin('dk', [0, '#0c0504'], [.27, '#0c0504cc'], [.5, '#0c050466'], [1, '#0c0504dd'])}</defs>${czFill(W, '#150a06')}${czMap(8, n => { let x = 0, o = ''; const y = n * 112 + 20; while (x < W) { const w = r(11, 25), h = r(66, 94); if (r(0, 1) > .06) o += `<rect x="${x.toFixed(0)}" y="${(y + 96 - h).toFixed(0)}" width="${(w - 1).toFixed(0)}" height="${h.toFixed(0)}" rx="2" fill="${cs[Math.floor(r(0, 9))]}"/><path d="M${x.toFixed(0)} ${(y + 107 - h).toFixed(0)}h${(w - 1).toFixed(0)}M${x.toFixed(0)} ${y + 83}h${(w - 1).toFixed(0)}" stroke="#d9ab55" stroke-width="2.2" opacity=".5"/>`; x += w; } return o + `<rect y="${y + 96}" width="${W}" height="13" fill="url(#sh)"/>`; })}${czMap(W / 260 + 1, i => `<rect x="${i * 260 - 6}" width="12" height="844" fill="#4a2c16"/>`)}<circle cx="${W / 2}" cy="530" r="290" fill="url(#gl)"/>${czFill(W, 'url(#dk)')}<g stroke="#a8713a" stroke-width="8" stroke-linecap="round" opacity=".65"><path d="M${a} 60L${a - 38} 844M${a + 58} 60L${a + 46} 844"/>${czMap(13, i => `<path stroke-width="6" d="M${a - 3 - i * 2.8} ${110 + i * 58}L${a + 57 - i} ${110 + i * 58}"/>`)}</g><rect y="52" width="${W}" height="6" fill="#c79a4c" opacity=".8"/>`; },
  candles: W => `<defs>${CZ_WAX}${czLin('s', [0, '#0a0504'], [.7, '#24100a'], [1, '#3a1a0c'])}</defs>${czFill(W, 'url(#s)')}<rect y="552" width="${W}" height="11" fill="#5a2c16"/><rect y="563" width="${W}" height="6" fill="#1a0b06"/><rect y="792" width="${W}" height="14" fill="#5a2c16"/><rect y="806" width="${W}" height="38" fill="#1a0b06"/>${CZ_AT.candles(W).map(czCandle).join('')}`,
  camp: (W, r) => { const f = W - 58, t = W - 116; return `<defs>${czRad('gl', '#ffab45', .55)}${czLin('s', [0, '#0a1230'], [.4, '#1f2a5a'], [.62, '#5a3a5e'], [1, '#2a1a1c'])}${czBlur('b', 16)}</defs>${czFill(W, 'url(#s)')}<path d="M-30 420Q${W * .4} 200 ${W + 30} 40" stroke="#b9b4ff" stroke-width="60" opacity=".14" filter="url(#b)" fill="none"/>${czMap(W / 4, () => `<circle cx="${r(0, W).toFixed(0)}" cy="${r(0, 470).toFixed(0)}" r="${r(.4, 1.2).toFixed(1)}" fill="#fff" opacity="${r(.25, .7).toFixed(2)}"/>`)}${czMap(W / 26 + 1, i => czPine(i * 28 + r(-8, 8), 556, r(80, 160), '#151c3c'))}${czHill(W, 556, 10, 195, '#17131a')}<circle cx="${f}" cy="540" r="130" fill="url(#gl)"/><path d="M${t - 28} 562l28-50 28 50z" fill="#d9813a"/><path d="M${t} 512l-8 50h16z" fill="#5a2a14"/><path d="M${t} 512l28 50h-20z" fill="#a85a24"/><g stroke="#5a3218" stroke-width="7" stroke-linecap="round"><path d="M${f - 22} 564l44-8M${f - 22} 556l44 9"/></g><path transform="translate(${f} 556) scale(.72)" d="M4-72q32 38 18 70a22 22 0 0 1-38 0q-10-22 8-38q2 14 8 14q8-18 4-46z" fill="#ff8a2b"/><path transform="translate(${f} 556) scale(.72)" d="M4-36q15 20 7 36a11 11 0 0 1-18 0q-3-12 5-18q4 5 6-18z" fill="#ffe08a"/>${czPine(8, 844, 250, '#0c1126')}${czPine(W - 10, 844, 220, '#0c1126')}`; },
  cafe: (W, r) => { const x = W - 74, bs = ['#4a2c1e', '#54331f', '#43271a', '#5a3826'], lamp = q => `<circle cx="${q}" cy="138" r="150" fill="url(#gl)"/><path d="M${q} 0v96" stroke="#15100d" stroke-width="3"/><path d="M${q - 34} 130q4-34 34-34t34 34z" fill="#2f4a40"/><ellipse cx="${q}" cy="131" rx="15" ry="5" fill="#fff0c0"/>`; return `<defs>${czRad('gl', '#ffab45', .42)}${czLin('w', [0, '#8a5a34'], [1, '#5a3519'])}</defs>${czFill(W, '#2a1a12')}${czMap(23, n => czMap(W / 58 + 2, i => `<rect x="${i * 58 - (n % 2) * 29 + 1}" y="${n * 25}" width="55" height="22" rx="2" fill="${bs[Math.floor(r(0, 4))]}"/>`))}${czFill(W, '#150b06', .42)}${czMap(Math.max(2, W / 260), i => lamp(85 + i * 220))}<rect y="554" width="${W}" height="14" fill="#b07a48"/><rect y="568" width="${W}" height="280" fill="url(#w)"/>${czMap(W / 48 + 1, i => `<path d="M${i * 48} 568v280" stroke="#3a2010" stroke-width="2" opacity=".6"/>`)}<rect y="568" width="${W}" height="280" fill="#1c0e06" opacity=".45"/><path d="M${x - 30} 510h60q0 36-20 41h-20q-20-5-20-41z" fill="#f3e6d2"/><path d="M${x + 29} 517q20-2 17 14t-22 13" fill="none" stroke="#f3e6d2" stroke-width="6"/><ellipse cx="${x}" cy="511" rx="30" ry="5" fill="#7a4a28"/><ellipse cx="${x}" cy="553" rx="44" ry="4.500" fill="#d9c6aa"/>`; },
  garden: (W, r) => { const rose = (x, y, s, c) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})">${czMap(5, i => `<circle cx="${(Math.cos(i * 1.257) * 8).toFixed(1)}" cy="${(Math.sin(i * 1.257) * 8).toFixed(1)}" r="8" fill="${c}"/>`)}<circle r="6.500" fill="#fff" opacity=".45"/><circle r="3" fill="#e8b84a"/></g>`, gs = ['#7fa06a', '#93b07c', '#6a8c58'], cs = ['#f0a8b4', '#f6c6c8', '#e98c9c', '#fff3ec'], leaf = (x, y) => `<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${r(0, 360).toFixed(0)})" d="M0 0q9-9 19 0q-10 9-19 0z" fill="${gs[Math.floor(r(0, 3))]}"/>`; return `<defs>${czLin('s', [0, '#dcebf0'], [.45, '#f4f0e0'], [1, '#e6ebd2'])}${czRad('u', '#fff6d0', .9)}</defs>${czFill(W, 'url(#s)')}<circle cx="${W / 2}" cy="170" r="230" fill="url(#u)"/>${czHill(W, 640, 30, 210, '#c9d8ae')}${czHill(W, 720, 24, 300, '#b3c994')}<g fill="#fffdf6" stroke="#d9d4c0">${czMap(W / 38 + 1, i => `<path d="M${i * 38 + 3} 844V722l11-13 11 13v122z"/>`)}<path d="M-2 752h${W + 4}v12H-2zM-2 806h${W + 4}v12H-2z"/></g>${[4, W - 4].map(X => `<path d="M${X} 844${czMap(14, i => `Q${X + (i % 2 ? 11 : -11)} ${814 - i * 60} ${X} ${784 - i * 60}`)}" fill="none" stroke="#7a8f5a" stroke-width="3.500"/>` + czMap(76, () => leaf(X + r(-16, 12), r(-10, 844))) + czMap(24, () => rose(X + r(-11, 11), r(0, 844), r(.45, .85), cs[Math.floor(r(0, 4))]))).join('')}`; },
  train: (W, r) => `<defs>${czLin('s', [0, '#0d1836'], [.6, '#2f4a82'], [1, '#6f82b8'])}${czLin('w', [0, '#5a2e17'], [1, '#34170a'])}${czLin('c', [0, '#8f1f2c'], [1, '#4f0f18'])}${czRad('m', '#fff4d0', .55)}<clipPath id="q"><rect x="30" y="70" width="${W - 60}" height="580" rx="26"/></clipPath></defs>${czFill(W, 'url(#w)')}${czMap(W / 13, () => `<path d="M${r(0, W).toFixed(0)} 0v844" stroke="#250f06" opacity=".3" stroke-width="${r(.5, 2).toFixed(1)}"/>`)}<g clip-path="url(#q)">${czFill(W, 'url(#s)')}${czMap(W / 5, () => `<circle cx="${r(30, W - 30).toFixed(0)}" cy="${r(70, 440).toFixed(0)}" r="${r(.4, 1.200).toFixed(1)}" fill="#fff" opacity="${r(.3, .8).toFixed(2)}"/>`)}<circle cx="${W - 116}" cy="505" r="60" fill="url(#m)"/><circle cx="${W - 116}" cy="505" r="19" fill="#fdf6dc"/>${czHill(W, 556, 26, 230, '#2a3f70')}${czHill(W, 596, 16, 170, '#1a2a50')}</g><rect x="30" y="70" width="${W - 60}" height="580" rx="26" fill="none" stroke="#a87f3c" stroke-width="7"/><path d="M12 58h${W - 24}" stroke="#c79a4c" stroke-width="8" stroke-linecap="round"/>${[1, -1].map(q => `<g transform="translate(${q > 0 ? 0 : W}) scale(${q} 1)"><path d="M14 60h62q-2 300-22 420q-10 70-14 180h-26z" fill="url(#c)"/><path d="M34 60q0 300-10 590M56 60q0 260-18 400" stroke="#35080f" stroke-width="2" opacity=".6" fill="none"/></g>`).join('')}<rect y="672" width="${W}" height="10" fill="#a87f3c"/><rect y="700" width="${W}" height="170" rx="24" fill="url(#c)"/>${czMap(3, n => czMap(W / 62 + 1, i => `<circle cx="${i * 62 + (n % 2) * 31}" cy="${734 + n * 46}" r="4" fill="#e2b765" opacity=".8"/>`))}`,
  wizard: (W, r) => { const line = a => `<path d="M${a.map(p => p.join(' ')).join('L')}" fill="none" stroke="#e2c98f" stroke-width="1.200" opacity=".5"/>` + a.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#ffe9b0" opacity=".8"/>`).join(''); return `<defs>${CZ_WAX}${czLin('s', [0, '#120a2e'], [.5, '#33206a'], [1, '#4d327a'])}${czRad('n', '#c77dff', .35)}${czLin('st', [0, '#4a4460'], [1, '#262238'])}</defs>${czFill(W, 'url(#s)')}<circle cx="90" cy="300" r="230" fill="url(#n)"/><circle cx="${W - 60}" cy="520" r="230" fill="url(#n)"/>${czMap(W / 4, () => `<circle cx="${r(0, W).toFixed(0)}" cy="${r(0, 690).toFixed(0)}" r="${r(.4, 1.200).toFixed(1)}" fill="#fff" opacity="${r(.25, .7).toFixed(2)}"/>`)}${line([[70, 250], [120, 224], [160, 272], [220, 240], [262, 288], [W - 60, 256]])}${line([[70, 620], [120, 660], [100, 700], [170, 684]])}<path transform="translate(${W - 58} 508)" d="M-6-22a22 22 0 1 0 20 34a18 18 0 1 1-20-34z" fill="#ffe9b0"/><g fill="url(#st)" stroke="#191528" stroke-width="2">${czMap(12, i => `<rect x="-8" y="${i * 72}" width="${i % 2 ? 18 : 12}" height="70" rx="4"/><rect x="${W - (i % 2 ? 10 : 4)}" y="${i * 72}" width="20" height="70" rx="4"/>`)}<path d="M0 764h${W}v90H0z"/>${czMap(W / 46 + 1, i => `<path d="M${i * 46} 736h30v30h-30z"/>`)}</g>${CZ_AT.wizard(W).map(czCandle).join('')}`; }
};
// key, scene, name, page colour
const CZ_BG = [['cabin', 'Fireside Cabin', '#241208'], ['window', 'Rainy Window', '#14212e'], ['porch', 'Autumn Porch', '#3a1a12'], ['snowed', 'Snowed In', '#1b2c47'], ['library', 'Old Library', '#200d0c'], ['candles', 'Candlelight', '#120806'], ['camp', 'Campfire', '#121a3a'], ['cafe', 'Coffee House', '#2a1a12'], ['garden', 'Cottage Garden', '#f2efe0'], ['train', 'Night Train', '#2a130a'], ['wizard', 'Wizard’s Tower', '#1b1040']]
  .map(([k, l, c], i) => [k, l, c, (w, h) => { const s = h / 844, q = artRnd(11 + i); return `<g transform="scale(${s.toFixed(4)})">${CZ_ART[k](Math.round(w / s), (a, b) => a + (b - a) * q())}</g>`; }]);
/* What moves: drawn on one small canvas over the scene, about 20 times a second, and only while a main page is showing.
   It stands still while a puzzle, board, book or sheet is open, and with Moving backgrounds or the phone's animations off. */
const CZ_FX = { // kind, how many on a phone's width, extra
  cabin: W => [['glow', 1, { x: W / 2, y: 880, r: 430 }], ['ember', 22, { x: [0, W], y: 850, up: 520 }]],
  window: () => [['drop', 20]],
  porch: () => [['leaf', 13]],
  snowed: () => [['snow', 60]],
  library: W => [['mote', 26, { y: [330, 780] }], ['glow', 1, { x: W / 2, y: 530, r: 290 }]],
  candles: W => CZ_AT.candles(W).map(c => ['glow', 0, { x: c[0], y: c[1] - c[2] - 10, r: 74 }]).concat([['mote', 10, { y: [420, 780] }]]),
  camp: W => [['glow', 0, { x: W - 58, y: 540, r: 130 }], ['ember', 0, { n: 16, x: [W - 68, W - 48], y: 535, up: 260 }], ['star', 24, { y: [0, 460] }]],
  cafe: W => [['steam', 0, { n: 5, x: W - 74, y: 506 }], ['mote', 8, { y: [160, 540] }]],
  garden: () => [['petal', 9]],
  train: W => [['pines', 0, { a: 50, b: W - 50, y: 646 }], ['star', 10, { y: [80, 440] }]],
  wizard: W => CZ_AT.wizard(W).map(c => ['glow', 0, { x: c[0], y: c[1] - c[2] - 10, r: 60 }]).concat([['star', 34, { y: [0, 680] }]])
};
const FX = { k: '', cv: null, it: [], t: 0, last: 0, now: 0 };
const mqStill = window.matchMedia ? matchMedia('(prefers-reduced-motion:reduce)') : null;
const fxMoves = () => S.settings.motion !== false && !(mqStill && mqStill.matches);
function bgFx() { // called whenever the background is drawn
  const b = bgS(), art = $('#bgArt'), on = !!CZ_FX[b.a] && art && !art.hidden;
  if (!on) { clearTimeout(FX.t); FX.k = ''; if (FX.cv) { FX.cv.remove(); FX.cv = null; } return; }
  if (!FX.cv) { FX.cv = document.createElement('canvas'); FX.cv.id = 'bgFx'; FX.cv.setAttribute('aria-hidden', 'true'); FX.cv.style.cssText = 'position:fixed;left:0;top:0;z-index:-1;pointer-events:none'; art.after(FX.cv); }
  FX.cv.style.opacity = b.s / 100;
  const w = art.clientWidth || innerWidth, h = art.clientHeight || innerHeight, k = [b.a, w, h].join();
  if (FX.k !== k) {
    const s = h / 844, W = w / s, q = artRnd(5), r = (x, y) => x + (y - x) * q(); FX.k = k; FX.s = s; FX.W = W; FX.now = 0;
    FX.cv.width = w; FX.cv.height = h; FX.it = [];
    for (const [t, n, o = {}] of CZ_FX[b.a](W)) {
      if (t === 'glow' || t === 'pines') { FX.it.push(Object.assign({ t, p: r(0, 9), li: t === 'pines' && Array.from({ length: Math.ceil((W + 80) / 34) }, () => [r(-7, 7), r(48, 92)]) }, o)); continue; }
      const c = o.n || Math.round(n * Math.min(3, W / 390));
      for (let i = 0; i < c; i++) {
        const e = { t, o, p: r(0, 6.28), z: r(0, 1), x: r(0, W), y: r(0, 844), i, c };
        if (t === 'star' || t === 'mote') e.y = r(o.y[0], o.y[1]);
        if (t === 'ember') { e.x = r(o.x[0], o.x[1]); e.y = o.y - r(0, 1) * o.up; }
        FX.it.push(e);
      }
    }
    fxDraw(0);
  }
  fxGo();
}
function fxGo() { clearTimeout(FX.t); if (FX.cv && fxMoves() && !document.hidden) { FX.last = performance.now(); FX.t = setTimeout(fxTick, 50); } }
function fxTick() {
  if (!FX.cv || document.hidden || !fxMoves()) return;
  const now = performance.now(), still = layersOpen() > 0;
  if (!still) fxDraw(Math.min(.12, (now - FX.last) / 1000));
  FX.last = now; FX.t = setTimeout(fxTick, still ? 500 : 50);
}
document.addEventListener('visibilitychange', fxGo);
if (mqStill && mqStill.addEventListener) mqStill.addEventListener('change', fxGo);
const FX_LEAF = typeof Path2D === 'function' ? new Path2D(CZ_LEAF) : null, FX_COL = { leaf: ['#e2752b', '#c8431f', '#f0a63a', '#b5381c'], petal: ['#f0a8b4', '#f6c6c8', '#e98c9c'] };
function fxDraw(dt) {
  const g = FX.cv.getContext('2d'), W = FX.W, T = FX.now += dt; if (!g) return;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, FX.cv.width, FX.cv.height); g.setTransform(FX.s, 0, 0, FX.s, 0, 0);
  const dot = (x, y, r, c, a) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); };
  const glow = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, c.slice(0, 7) + '00'); g.globalAlpha = a; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  for (const e of FX.it) {
    const o = e.o;
    if (e.t === 'snow') { e.y += (14 + e.z * 26) * dt; if (e.y > 850) e.y = -6; dot((e.x + Math.sin(T * .6 + e.p) * 12 + W) % W, e.y, .9 + e.z * 2.2, '#fff', .45 + e.z * .45); }
    else if (e.t === 'leaf' || e.t === 'petal') {
      const L = e.t === 'leaf'; e.y += (L ? 20 + e.z * 20 : 12 + e.z * 12) * dt; e.x -= (L ? 9 : 6) * dt; if (e.y > 862) e.y = -18; if (e.x < -30) e.x = W + 20;
      g.save(); g.translate(e.x + Math.sin(T * .8 + e.p) * 20, e.y); g.rotate(e.p + Math.sin(T * .7 + e.p) * 1.1); g.globalAlpha = L ? .85 : .8; g.fillStyle = FX_COL[e.t][e.i % FX_COL[e.t].length];
      if (L && FX_LEAF) { const s = .6 + e.z * .7; g.scale(s, s * (.72 + .28 * Math.cos(T + e.p))); g.fill(FX_LEAF); } else { g.beginPath(); g.ellipse(0, 0, 4 + e.z * 2, 2.6 + e.z, 0, 0, 6.2832); g.fill(); }
      g.restore();
    }
    else if (e.t === 'ember') { e.y -= (16 + e.z * 30) * dt; if (e.y < o.y - o.up) { e.y = o.y; e.x = o.x[0] + Math.random() * (o.x[1] - o.x[0]); } const f = (o.y - e.y) / o.up; dot(e.x + Math.sin(T * 1.2 + e.p) * (4 + f * 20), e.y, .8 + e.z * 1.3, '#ffc46b', Math.max(0, Math.min(1, f * 8) * (1 - f)) * .9); }
    else if (e.t === 'drop') { // slides, rests, slides on
      const v = Math.max(0, Math.sin(T * .5 + e.p * 3)) * (30 + e.z * 60); e.y += v * dt; if (e.y > 870) { e.y = -10; e.x = Math.random() * W; }
      const l = 50 + e.z * 110; g.globalAlpha = .18; g.strokeStyle = '#bfdcf0'; g.lineWidth = 1 + e.z; g.beginPath(); g.moveTo(e.x, e.y - l); g.lineTo(e.x, e.y); g.stroke(); dot(e.x, e.y, 1.8 + e.z * 1.3, '#d9edf9', .7);
    }
    else if (e.t === 'star') dot(e.x, e.y, .8 + e.z, '#fff', .25 + .6 * Math.pow(.5 + .5 * Math.sin(T * (.7 + e.z) + e.p), 2));
    else if (e.t === 'mote') dot(e.x + Math.sin(T * .25 + e.p) * 26, e.y + Math.cos(T * .2 + e.p * 2) * 22, .8 + e.z, '#ffd58a', .12 + .4 * (.5 + .5 * Math.sin(T * .6 + e.p)));
    else if (e.t === 'steam') { const f = (T * .16 + e.i / e.c) % 1; glow(o.x + Math.sin(f * 7 + e.i) * 7, o.y - f * 80, 8 + f * 16, '#ffffff', .3 * Math.sin(f * 3.14)); }
    else if (e.t === 'glow') glow(e.x, e.y, e.r, '#ffb04a', .15 + .05 * Math.sin(T * 2.3 + e.p) + .04 * Math.sin(T * 5.1 + e.p * 2));
    else if (e.t === 'pines') { // the woods go by outside
      const span = e.li.length * 34, mv = T * 16; g.save(); g.beginPath(); g.rect(e.a, 90, e.b - e.a, e.y - 90); g.clip(); g.globalAlpha = 1; g.fillStyle = '#0c1530'; g.fillRect(e.a, e.y - 12, e.b - e.a, 12); g.beginPath();
      e.li.forEach(([d, h], i) => { const x = ((i * 34 + d - mv) % span + span) % span - 30 + e.a - 20, y = e.y - 8; for (const [a, b, c] of [[1, .5, .2], [.72, .22, .27], [.42, 0, .33]]) { g.moveTo(x, y - h * a); g.lineTo(x + h * c, y - h * b); g.lineTo(x - h * c, y - h * b); g.closePath(); } });
      g.fill(); g.restore();
    }
  }
  g.globalAlpha = 1;
}
const bgArt = k => BG_ART.find(x => x[0] === k) || CZ_BG.find(x => x[0] === k) || BG_ART[0];
const bgPick = () => { const c = CZ_BG.find(x => x[0] === (skin().art || {}).a); return c ? [BG_ART[0], c, ...BG_ART.slice(1)] : BG_ART; }; // a cosy theme's own scene is offered in that theme
const bgS = tab => { const q = lookOf('bg', tab), p = q.a || q.c ? q : skin().art || q, a = bgArt(p.a); return { c: a[4] ? a[2] : isHex(p.c) ? p.c : null, a: a[0], s: pct(p.s, 100), m: p.m !== false }; };
const bgMatch = () => { const b = bgS(); return b.m && bgArt(b.a)[4] || null; };
const bgURL = (k, w, h) => k === 'none' ? 'none' : `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${bgArt(k)[3](w, h)}</svg>`)}")`;
const bgTone = c => inkFor(hexRgb(c)) === 'light' ? 'dark' : 'light'; // which theme's text and tiles read best on it
// colours first: a light colour brings the light theme's text and tiles with it, a dark one the dark theme's
function applyBg() {
  const root = document.documentElement, b = bgS(), mt = bgMatch(), set = (k, v) => v ? root.style.setProperty(k, v) : root.style.removeProperty(k);
  if (b.c) {
    const c = hexRgb(b.c), th = bgTone(b.c), dark = th === 'dark';
    root.dataset.theme = th; root.dataset.bgC = '1';
    set('--bg', rgba(c, 1)); set('--bg2', rgba(mixRgb(c, dark ? [0, 0, 0] : [255, 255, 255], dark ? .22 : .55), 1)); set('--edge', rgba(mixRgb(c, [0, 0, 0], dark ? .42 : .14), 1));
  } else { root.dataset.theme = baseTheme(); delete root.dataset.bgC; ['--bg', '--bg2', '--edge'].forEach(k => set(k)); }
  set('--ac', mt && mt.ac);
  if (b.a === 'none') delete root.dataset.bgA; else root.dataset.bgA = b.a;
  drawBg(); bgFx();
}
function drawBg() {
  const el = $('#bgArt'), b = bgS(); if (!el) return;
  el.hidden = b.a === 'none'; el.style.opacity = b.s / 100;
  if (el.hidden) { drawBg.k = ''; el.style.backgroundImage = 'none'; return; }
  const w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight, o = drawBg;
  if (o.k === b.a && o.w === w && Math.abs(o.h - h) < 120) return; // a phone's address bar sliding away is no reason to redraw
  o.k = b.a; o.w = w; o.h = h; el.style.backgroundImage = bgURL(b.a, w, h);
}
addEventListener('resize', () => { clearTimeout(drawBg.t); drawBg.t = setTimeout(() => { drawBg(); bgFx(); }, 200); });
function bgSheet() {
  const base = pageColour();
  lookTab = '';
  openSheet(`<h3>Background</h3>${lookTabsHTML()}
    <div class="cz-prev bz-prev"><div class="bz-art" id="bzArt"></div><div class="stats"><div class="stat"><b>12</b><span>Books</span></div><div class="stat"><b>4</b><span>Completed</span></div><div class="stat"><b>9h</b><span>Studied</span></div></div><div class="pills gr"><span class="pill on">Training plan</span><span class="pill">Activity</span></div></div>
    <div class="field"><span>Design</span><div class="ca-grid bz-grid" role="radiogroup" aria-label="Design">${bgPick().map(([k, l, c]) => `<button type="button" role="radio" class="ca-opt" data-bz="${k}"><span class="ca-th" style="background-color:${c || base};background-image:${bgURL(k, 390, 640).replace(/"/g, '&quot;')}"></span>${l}</button>`).join('')}</div></div>
    <label class="mo-r" id="bzMRow"><span class="grow"><b>Matching buttons and tiles</b><small>Neon buttons, and tinted tiles unless you chose your own</small></span><span class="check-row mo-sw"><input type="checkbox" role="switch" id="bzM" aria-label="Matching buttons and tiles"></span></label>
    <div id="bzCol">${swatchHTML(bgS().c, `<button type="button" role="radio" class="sw-c" data-sw="" aria-label="Theme colour" title="Theme colour" style="--c:${base}"></button>`, BG_SWATCH)}</div>${rangeHTML('bzS', 'Design strength')}<p class="mute small">Game boards, puzzles and open books show the colour only.</p>
    <div class="acts"><button class="btn ghost" id="bzReset">Reset</button><button class="btn primary" id="bzDone">Done</button></div>`, s => {
    const draw = () => {
      const b = bgS(), vice = !!bgArt(b.a)[4]; applyLook(); tabs(); paintControls(s, b.c || '', [['bzS', b.s]]); $('#bzS', s).disabled = b.a === 'none';
      $('#bzArt', s).style.cssText = `opacity:${b.s / 100};background-image:${bgURL(b.a, 390, 640)}`;
      $('#bzMRow', s).hidden = !vice; $('#bzCol', s).hidden = vice; $('#bzM', s).checked = b.m;
      $$('[data-bz]', s).forEach(x => { const on = x.dataset.bz === b.a; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); });
    };
    const tabs = bindLookTabs(s, 'bg', () => draw());
    const set = o => { setLook('bg', lookTab, Object.assign(bgS(), o)); saveSettings(); draw(); };
    $$('[data-bz]', s).forEach(b => b.onclick = () => set({ a: b.dataset.bz, c: bgArt(b.dataset.bz)[2] }));
    $$('[data-sw]', s).forEach(b => b.onclick = () => set({ c: b.dataset.sw || null }));
    $('#swAny', s).oninput = e => set({ c: e.target.value });
    $('#bzS', s).oninput = e => set({ s: +e.target.value }); $('#bzM', s).onchange = e => set({ m: e.target.checked });
    $('#bzReset', s).onclick = () => { setLook('bg', lookTab, null); saveSettings(); draw(); };
    $('#bzDone', s).onclick = closeSheet;
    draw();
  }, lookDone);
}
/* ---------------- MORE: add things, and every setting ---------------- */
function openSettings() { if (['more', 'profile', 'settings', 'look'].includes(S.route)) rerender(); else location.hash = '#settings'; }
const moRow = (id, ic, c, l, sub, o = {}) => `<button class="mo-r" id="${id}">${o.lead || `<span class="fa-ic" style="background:${c}">${icon(ic)}</span>`}<span class="grow"><b>${l}</b><small${o.subId ? ` id="${o.subId}"` : ''}>${sub}</small></span>${o.end || icon('fwd')}</button>`;
const moGroup = (t, h) => `<section class="mo-g"><h2>${t}</h2><div class="card mo-c">${h}</div></section>`;
const backHead = (to, l, t, sub) => `<div class="lo-top"><a class="icon-btn" href="#${to}" aria-label="Back to ${l}">${icon('back')}</a><div><h1>${t}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div></div>`;
function memberSince() { // the first day anything was done or added here, kept once known
  const st = S.settings, all = [...Object.keys(S.activity).map(k => new Date(k + 'T12:00').getTime()), ...S.books.map(b => b.addedAt)].filter(t => t > 1.6e12), t = Math.min(st.since || Date.now(), ...all);
  if (t !== st.since) { st.since = t; saveSettings(); }
  return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
/* More: who you are, the two settings pages, and adding things */
function renderMore() {
  const st = S.settings, v = $('#view'), k = streakInfo();
  const pill = (ic, h, c = '') => `<span class="mo-pill ${c}">${icon(ic)}<span>${h}</span></span>`;
  const big = (id, ic, l) => `<a class="card mo-big" href="#${id}"><span class="mo-ci">${icon(ic)}</span><b class="grow">${l}</b>${icon('fwd')}</a>`;
  v.innerHTML = `<section class="mo-me" aria-label="Your profile"><div class="mo-av">${avatarHTML(st.avatar)}</div>
      <div class="mo-id"><h1>${esc(st.name || 'Player')}</h1><div class="mo-pills">${pill('cup', `<b>${rankName(st.band)}</b>`)}<button class="mo-pill gold" id="moXp">${icon('spark')}<span><b data-xpv>${xpNum(xpTotal())}</b> points</span></button></div></div>
      <div class="mo-pills mo-wide">${pill('cal', `Member since: <b>${memberSince()}</b>`)}${pill(k.state === 'frozen' ? 'snow' : 'flame', `<b>${k.count} day${k.count === 1 ? '' : 's'}</b> streak`, 'blue')}</div></section>
    <div class="mo-bigs">${big('profile', 'pen', 'Edit profile')}${big('settings', 'gear', 'Account settings')}</div>
    ${moGroup('Add', moRow('moBook', 'book', '#7b8cf6', 'Add a book', 'PDF, EPUB and more') + moRow('moImport', 'upload', '#f2a541', 'Import games', 'chess.com, PGN file or paste') + moRow('moNote', 'note', '#7fb8f0', 'Quick notes', 'Jot down an idea'))}`;
  $('#moXp').onclick = xpSheet;
  $('#moBook').onclick = () => $('#fileBooks').click();
  $('#moImport').onclick = importSheet;
  $('#moNote').onclick = () => quickNoteSheet();
}
function renderProfile() {
  if (document.activeElement && document.activeElement.id === 'setName') return; // never redraw under your typing
  const st = S.settings, v = $('#view');
  v.innerHTML = `${backHead('more', 'More', 'Edit profile')}<div class="mo one">
    <section class="mo-g"><div class="card mo-c"><label class="mo-r mo-in"><span class="fa-ic" style="background:#9a958d">${icon('note')}</span><b>Username</b><input class="input" id="setName" value="${esc(st.name)}" maxlength="40" autocomplete="nickname"></label>
      ${moRow('setAv', '', '', 'Profile picture', 'A chess avatar or your own photo', { lead: avatarHTML(st.avatar) })}
      ${moRow('setCard', '', '', 'Profile card', st.pcard ? esc((CARD_ART.find(x => x[0] === cardS().a) || CARD_ART[0])[1]) : 'Theme colour', { lead: `<span class="mo-card" style="background:${esc(cardS().c || 'var(--tile2)')}">${cardArt(cardS().a)}</span>` })}</div></section>
    ${moGroup('chess.com account', `<div class="mo-cc"><div id="setCcBox">${ccBoxHTML()}</div></div>`)}</div>`;
  $('#setName').oninput = e => { st.name = e.target.value.trim() || 'Player'; saveSettings(); };
  $('#setAv').onclick = () => avatarSheet(true);
  $('#setCard').onclick = cardSheet;
  bindCcBox($('#setCcBox'));
}
function renderSettings() {
  const st = S.settings, v = $('#view');
  v.innerHTML = `${backHead('more', 'More', 'Account settings')}<div class="mo">
    ${moGroup('Account', moRow('setAcct', 'user', '#81b64c', acOn() ? esc(SY.acct.email) : 'Log in or create an account', acOn() ? syncStatusHTML() : acGone() ? '<span class="sync-err">Log in again to keep syncing</span>' : 'Your shelf on every device', { subId: acOn() ? 'setSyncSt' : '' }))}
    ${moGroup('Look', moRow('setLook', 'palette', '#d99bea', 'Themes and colours', `${esc(skin().l)} · background, tiles, buttons, board, pieces and sounds`))}
    ${moGroup('Puzzles', `<label class="mo-r"><span class="fa-ic" style="background:#81b64c">${icon('fwd')}</span><span class="grow"><b>Auto-next</b><small>Go on after a correct solve</small></span><span class="check-row mo-sw"><input type="checkbox" role="switch" id="setPzAuto" aria-label="Auto-next puzzle after correct solve" ${st.pzAuto ? 'checked' : ''}></span></label>
      <button class="mo-r" id="setPzXl">${pxXlLabel()}</button>`)}
    ${moGroup(acOn() ? 'Backup' : 'Sync and backup', (acOn() ? '' : moRow('setSync', 'sync', '#5fa8a0', syncOn() ? 'Sync with GitHub' : 'Sync with GitHub instead', syncOn() ? syncStatusHTML() : 'For people who already use it', { subId: 'setSyncSt' })) + moRow('setExport', 'save', '#7fb8f0', 'Download backup', 'Shelf, progress, games and activity') + moRow('setImport', 'upload', '#7fb8f0', 'Restore backup', 'Book files are re-attached separately') + moRow('setPgn', 'copy', '#f2a541', 'Copy games', `${S.games.length} game${S.games.length === 1 ? '' : 's'} as PGN`))}
    ${moGroup('About', `<p class="small">${DB.ok ? 'Books, progress and games are kept in this browser on this device.' : 'This browser view blocks saving, so anything you add is kept only until you close the page.'} <span id="moEst"></span></p>
      <details><summary>Credits</summary><p class="mute small">Chess pieces by Colin M.L. Burnett (CC BY-SA 3.0). Analysis by <a href="https://stockfishchess.org" target="_blank" rel="noopener">Stockfish</a>, free software under the GNU GPL v3 (<a href="https://github.com/official-stockfish/Stockfish" target="_blank" rel="noopener">source</a>, browser build <a href="https://github.com/nmrugg/stockfish.js" target="_blank" rel="noopener">stockfish.js</a>). Dictionary from <a href="https://wordnet.princeton.edu" target="_blank" rel="noopener">WordNet 3.1</a>, © 2011 Princeton University. Fonts under the SIL Open Font License. Book list grouped by rank (chess.com rapid rating) as you provided it.</p></details>`)}</div>`;
  $('#setLook').onclick = () => { location.hash = '#look'; };
  $('#setPzAuto').onchange = e => { st.pzAuto = e.target.checked; saveSettings(); };
  $('#setPzXl').onclick = e => pxXlToggle(e.currentTarget);
  $('#setAcct').onclick = () => { location.hash = '#account'; };
  if ($('#setSync')) $('#setSync').onclick = syncSheet;
  $('#setExport').onclick = exportBackup;
  $('#setImport').onclick = () => $('#fileBackup').click();
  $('#setPgn').onclick = () => { if (!S.games.length) { toast('No games saved yet'); return; } copyText(S.games.map(g => K.toPgn(g)).join('\n'), `Copied ${S.games.length} games`); };
  if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(e => { const x = $('#moEst'); if (x) x.textContent = `${fmtSize(e.usage || 0)} used of about ${fmtSize(e.quota || 0)}.`; }, () => { /* not told */ });
}
/* ---------------- LOOK: themes in one tap, a live preview, and everything you can make your own ---------------- */
const PREV_FEN = 'r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/R3K2R w KQkq - 1 12';
function skinThumb(k) {
  const w = { study: '#211711', night: '#08090b', vice: '#2a0f45', classic: '#302e2b', forest: '#0f1a14', light: '#f2efe9' }[k.k] || k.bg, a = k.art && k.art.a !== 'none' ? bgURL(k.art.a, k.cosy ? 300 : 390, k.cosy ? 650 : 260).replace(/"/g, '&quot;') : 'none', b = boardOf(k.board);
  return `<span class="sk-th" style="background-color:${w};background-image:${a}"><i class="sk-bar sk-${k.k}"${k.btn ? ` style="background:${k.btn}"` : ''}></i><i class="sk-bd" style="background:conic-gradient(${b[3]} 0 25%,${b[2]} 0 50%,${b[3]} 0 75%,${b[2]} 0) 0 0/50% 50%"></i></span>`;
}
function renderLook() {
  const st = S.settings, v = $('#view'), cur = skin(), bg = bgS(''), tl = lookOf('tiles', ''), bt = lookOf('btns', ''), nm = (L, k) => esc((L.find(x => x[0] === k) || L[0])[1]);
  const row = (id, l, val) => `<button class="lo-r" id="${id}"><b class="grow">${l}</b><span class="mute">${val}</span>${icon('fwd')}</button>`;
  v.innerHTML = `${backHead('settings', 'Account settings', 'Look', 'Changes show right away')}
    <div class="card lo-prev" aria-hidden="true"><div class="row"><div class="grow lo-me">${avatarHTML(st.avatar)}<div><b class="pc-nm">${esc(st.name || 'Player')}</b><div class="band"><span class="plq">${rankName(st.band)}</span></div></div></div><div class="lo-mb">${K.miniBoardHTML(PREV_FEN)}</div></div>
      <div class="bar"><b style="width:62%"></b></div><span class="btn primary">Keep reading</span></div>
    ${[['Themes', false], ['Cozy themes', true]].map(([t, c]) => `<h2>${t}</h2><div class="sk-grid" role="radiogroup" aria-label="${t}">${SKINS.filter(k => !!k.cosy === c).map(k => `<button type="button" role="radio" class="sk-o${k === cur ? ' on' : ''}" aria-checked="${k === cur}" data-skin-k="${k.k}">${skinThumb(k)}<span>${k.l}</span></button>`).join('')}</div>`).join('')}
    <h2>Make it yours</h2><div class="lo-rows">
      ${row('setBg', 'Background', ownTabs('bg').length ? 'Different on each tab' : esc(bgArt(bg.a)[1]))}
      ${CZ_FX[bg.a] ? `<label class="lo-r"><span class="grow"><b>Moving background</b></span><span class="check-row mo-sw"><input type="checkbox" role="switch" id="setMotion" aria-label="Moving background"${st.motion !== false ? ' checked' : ''}></span></label>` : ''}
      ${row('setTiles', 'Tiles', tl.def ? 'Liquid glass' : tl.c ? 'Your colour' : tl.d != null || tl.o != null ? 'Adjusted' : ownTabs('tiles').length ? 'Different on each tab' : 'Theme colour')}
      ${row('setBtns', 'Buttons', ownTabs('btns').length ? 'Different on each tab' : bt.p || bt.b ? 'Your colour' : 'Theme colour')}
      ${row('setBoard', 'Board, pieces and sounds', esc(boardOf(st.boardTheme || cur.board)[1]))}
      ${row('setWood', 'Shelf wood', esc(woodOf()[1]))}
      ${row('setBack', 'Shelf background', backOf() ? BACKS[backOf()][0] : 'Plain')}
      ${row('setDecor', 'Shelf decorations', decorSub())}</div>
    <p class="mute small lo-n">Each theme remembers your own background, tiles and buttons. A board or profile card you pick yourself stays the same in every theme. The background and tiles you had before are under Classic.</p>`;
  $$('[data-skin-k]', v).forEach(b => b.onclick = () => { const k = b.dataset.skinK, y = scrollY; if (k === skin().k) return; setSkin(k); rerender(); scrollTo(0, y); const f = $(`[data-skin-k="${k}"]`); if (f) f.focus({ preventScroll: true }); });
  if ($('#setMotion')) $('#setMotion').onchange = e => { st.motion = e.target.checked; saveSettings(); fxGo(); };
  $('#setBg').onclick = bgSheet; $('#setTiles').onclick = tileSheet; $('#setBtns').onclick = btnSheet; $('#setBoard').onclick = () => lookSheet(); $('#setWood').onclick = woodSheet; $('#setBack').onclick = backSheet; $('#setDecor').onclick = decorSheet;
}
// your username with the capitals chess.com shows, once a game of yours is here
function ccShown() {
  const u = S.settings.ccUser || '', lc = u.toLowerCase();
  for (const g of S.games) if (g.src === 'chesscom') for (const n of [(g.headers || {}).White, (g.headers || {}).Black]) if (n && n.toLowerCase() === lc) return n;
  return u;
}
// the chess.com part of Settings: a link button, or the linked name with its two actions
function ccBoxHTML() {
  const st = S.settings;
  if (!st.ccUser) return `<button class="btn set-wide" data-cc="link">${icon('link')} Link chess.com account</button>`;
  return `<div class="cc-acct"><span class="cc-ok" aria-hidden="true">${icon('check')}</span><b class="grow">${esc(ccShown())}</b>${st.rating != null ? `<span class="cc-rt">${esc(st.rating)}</span>` : ''}</div>
    <div class="cc-acts"><button class="btn sm" data-cc="refresh">${icon('sync')} Refresh rating</button><button class="btn sm ghost" data-cc="unlink">Unlink</button></div>`;
}
function bindCcBox(box) {
  const redraw = () => { if (box.isConnected) { box.innerHTML = ccBoxHTML(); bindCcBox(box); } };
  const on = (k, fn) => { const b = $(`[data-cc="${k}"]`, box); if (b) b.onclick = () => fn(b); };
  on('link', () => { closeSheet(); ccSheet(true); });
  on('refresh', async b => { b.disabled = true; b.textContent = 'Checking…'; await ccCheck({ games: true }); redraw(); });
  on('unlink', async () => { await ccUnlink(); redraw(); });
}
async function ccUnlink() { S.settings.ccUser = null; saveSettings(); await DB.del('kv', 'cc'); toast('chess.com unlinked. Imported games stay in Games.'); }
function exportBackup() {
  const data = { app: 'chess-shelf', v: 1, at: new Date().toISOString(), settings: S.settings, activity: S.activity, tasks: S.tasks, notes: S.notes, books: S.books.map(b => Object.assign({}, b, { fileId: null, hadFile: !!b.fileId })), games: S.games };
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    a.download = `chess-shelf-backup-${dayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Backup download started');
  } catch (e) { copyText(JSON.stringify(data), 'Backup copied as text'); }
}
async function importBackup(file) {
  try {
    const d = JSON.parse(await file.text());
    if (d.app !== 'chess-shelf') throw new Error('not a backup');
    const ok = await confirmSheet('Restore backup?', `This adds ${d.books.length} books and ${d.games.length} games and replaces your settings and activity.`, 'Restore');
    if (!ok) return;
    const xp0 = S.settings.xp; Object.assign(S.settings, d.settings || {}); S.settings.xp = xpMerge(xp0, d.settings && d.settings.xp); if (d.settings && !d.settings.skin) moveToSkins(); applyLook(); S.activity = Object.assign({}, S.activity, d.activity || {});
    for (const b of d.books || []) { const ex = S.books.find(x => x.id === b.id); const nb = Object.assign(newBook({}), b, { fileId: ex ? ex.fileId : null }); delete nb.hadFile; if (ex) Object.assign(ex, nb); else S.books.push(nb); await saveBook(ex || nb); }
    for (const t of d.tasks || []) if (!S.tasks.find(x => x.id === t.id)) S.tasks.push(t);
    saveTasks();
    for (const n of d.notes || []) if (!S.notes.find(x => x.id === n.id)) S.notes.push(n);
    saveNotes();
    for (const g of d.games || []) { if (!S.games.find(x => x.id === g.id)) { S.games.push(g); await saveGame(g); } }
    xpSweep(true); saveSettings(); DB.put('kv', S.activity, 'activity'); rerender(); toast('Backup restored');
  } catch (e) { toast('That file is not a Chess Shelf backup'); }
}

/* ---------------- SHELF ---------------- */
// the top of the Shelf tab: title, search, options, what you are reading, and the three views
function shelfHead(on, now) {
  const done = S.books.filter(b => b.done).length, left = S.books.length - done;
  const pill = (k, l, n) => `<button class="pill${on === k ? ' on' : ''}" role="tab" aria-selected="${on === k}" data-sv="${k}">${l}${n != null ? ` ${n}` : ''}</button>`;
  return `<div class="sh-top"><h1 class="grow">My shelf</h1><button class="icon-btn" id="bookSearch" aria-label="Search inside your books">${icon('search')}</button>${on === 'rec' ? '' : `<button class="icon-btn" id="shelfOpts" aria-label="Sort and shelf wood">${icon('sliders')}</button>`}</div>${now || ''}
    <div class="pills gr sh-pills" role="tablist" aria-label="Shelf view">${pill('3d', 'Library', left)}${pill('gold', 'Completed', done)}${pill('rec', 'Recommended')}</div>`;
}
function bindShelfHead(v) {
  $('#bookSearch').onclick = () => searchSheet();
  const op = $('#shelfOpts'); if (op) op.onclick = shelfOptsSheet;
  $$('[data-sv]', v).forEach(b => b.onclick = () => {
    const k = b.dataset.sv; if (k === 'rec') { location.hash = '#books'; return; }
    S.settings.shelfView = k; saveSettings(); if (S.route === 'shelf') { renderShelf(); paintIcons(v); } else location.hash = '#shelf';
  });
}
function readingNow() {
  const b = S.books.filter(x => x.fileId && !x.done && x.lastOpened).sort((x, y) => y.lastOpened - x.lastOpened)[0];
  return b ? `<section class="card cont sh-now" aria-label="Reading now"><div class="row">${flatCover(b)}<div class="grow"><small class="mute">Reading now</small><h2>${esc(b.title)}</h2><div class="bar"><b style="width:${b.progress || 0}%"></b></div><p class="mute small">${esc(bookWhere(b))}</p><button class="btn primary" id="nowOpen" data-id="${esc(b.id)}">Open</button></div></div></section>` : '';
}
function shelfOptsSheet() {
  const so = shelfSort(), gold = shelfView() === 'gold', cur = S.settings.shelfWood || (skin().wood ? '' : woodOf()[0]);
  openSheet(`<h3>Shelf options</h3><div class="field"><span>Sort books by</span><div class="snd-grid" role="radiogroup" aria-label="Sort books">${SHELF_SORTS.filter(x => !gold || x[0] !== 'progress').map(([k, l]) => `<button type="button" role="radio" class="snd-opt${so === k ? ' on' : ''}" aria-checked="${so === k}" data-so="${k}">${gold && k === 'recent' ? 'Latest first' : l}</button>`).join('')}</div></div>
    ${so === 'custom' ? '<p class="mute small">Hold a book on the shelf, then drag it where you want it. Hold and let go to design its cover.</p>' : ''}
    ${gold ? '' : `<div class="field"><span>Shelf wood</span>${woodGrid(cur)}</div><button class="btn set-wide" id="soBack">Shelf background</button><button class="btn set-wide" id="soDecor">Shelf decorations</button>`}<div class="acts"><button class="btn primary" data-x>Done</button></div>`, sh => {
    $$('[data-so]', sh).forEach(b => b.onclick = () => {
      const k = b.dataset.so; if (k === 'custom' && !S.settings.shelfOrder) S.settings.shelfOrder = sortBooks(S.books.slice(), so, false).map(x => x.id); // start from what is on screen now
      S.settings.shelfSort = k; saveSettings(); rerender(); shelfOptsSheet();
    });
    $$('[data-wd]', sh).forEach(b => b.onclick = () => { S.settings.shelfWood = b.dataset.wd || null; saveSettings(); rerender(); shelfOptsSheet(); });
    $('[data-x]', sh).onclick = closeSheet; const dc = $('#soDecor', sh); if (dc) dc.onclick = decorSheet; const bk = $('#soBack', sh); if (bk) bk.onclick = backSheet;
  });
}
// two bookcases: the library, and the gold one for completed books
const shelfView = () => S.settings.shelfView === 'gold' ? 'gold' : '3d';
const SHELF_SORTS = [['recent', 'Recently used'], ['title', 'Title'], ['progress', 'Progress'], ['custom', 'Custom']];
const shelfSort = () => { const so = S.settings.shelfSort; return SHELF_SORTS.some(x => x[0] === so) && !(so === 'progress' && shelfView() === 'gold') ? so : 'recent'; };
// every book id in your own order; books added since then go to the end
function shelfOrder() {
  const have = new Set(S.books.map(b => b.id)), o = (S.settings.shelfOrder || []).filter(id => have.has(id)), known = new Set(o);
  return o.concat(S.books.filter(b => !known.has(b.id)).sort((a, b) => a.addedAt - b.addedAt).map(b => b.id));
}
// ids = the books on the bookcase you can see; the others keep their places
function saveShelfOrder(ids) {
  const vis = new Set(ids); let i = 0;
  S.settings.shelfOrder = shelfOrder().map(id => vis.has(id) ? ids[i++] : id); saveSettings();
}
function sortBooks(list, so, gold) {
  const used = b => Math.max(b.lastOpened || 0, b.addedAt || 0);
  if (so === 'title') return list.sort((a, b) => a.title.localeCompare(b.title));
  if (so === 'progress') return list.sort((a, b) => b.progress - a.progress);
  if (so === 'custom') { const at = new Map(shelfOrder().map((id, i) => [id, i])); return list.sort((a, b) => at.get(a.id) - at.get(b.id)); }
  return list.sort(gold ? (a, b) => (b.doneAt || used(b)) - (a.doneAt || used(a)) : (a, b) => used(b) - used(a));
}
function renderShelf() {
  const so = shelfSort(), gold = shelfView() === 'gold';
  const list = sortBooks(S.books.filter(b => !!b.done === gold), so, gold);
  const v = $('#view');
  if (S.ui.placing && gold) S.ui.placing = false;
  if (S.ui.placing) {
    v.innerHTML = `<div class="dc-top"><h1>Arrange your shelf</h1><p>Slide a decoration anywhere. Two can share a space.</p></div><div class="bookcase placing wood-${esc(woodOf()[0])}" style="${backCSS(backOf())}" id="bookcase"></div><div class="dc-bar" id="dcBar"><button class="btn" id="dcMore">Add another</button><button class="btn primary" id="dcDone">Done</button></div>`;
    $('#dcMore').onclick = decorSheet; $('#dcDone').onclick = placeEnd;
    layoutShelf(list); bindShelfDrag($('#bookcase'), false); return;
  }
  v.innerHTML = `${shelfHead(gold ? 'gold' : '3d', gold ? '' : readingNow())}
    <div class="bookcase ${gold ? 'rc' : 'wood-' + esc(woodOf()[0])}${so === 'custom' ? ' arrange' : ''}"${gold ? '' : ` style="${backCSS(backOf())}"`} id="bookcase"></div>
    ${gold ? '' : '<div class="dropzone" id="drop">Drop chess books here: PDF, EPUB, TXT, HTML, Word (.docx), comic archives (.cbz) or any other file. PGN files go to Games.</div>'}`;
  bindShelfHead(v);
  const nw = $('#nowOpen'); if (nw) nw.onclick = () => openReader(nw.dataset.id);
  bindDrop($('#drop'));
  layoutShelf(list);
  bindShelfDrag($('#bookcase'), so === 'custom');
}
let shelfList = [];
const hashN = t => { let h = 0; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const WOODS = [['walnut', 'Walnut', 'linear-gradient(#b07a48,#6b4322)'], ['oak', 'Oak', 'linear-gradient(#e0b57a,#a87a45)'], ['cherry', 'Cherry', 'linear-gradient(#c0603e,#7a2e1a)'], ['ebony', 'Ebony', 'linear-gradient(#5a5450,#1f1c1a)'], ['birch', 'White birch', 'linear-gradient(#f3ece0,#c9bda8)']];
// ebony until you choose; Night and Vice City paint the walnut shelf in their own colours
const themeWood = () => skin().wood || (['night', 'vice'].includes(skin().k) ? 'walnut' : 'ebony');
const woodOf = () => { const k = S.settings.shelfWood || themeWood(); return WOODS.find(w => w[0] === k) || WOODS[0]; };
const woodGrid = cur => `<div class="wood-grid">${(skin().wood ? [['', 'Match theme', WOODS.find(w => w[0] === themeWood())[2]]] : []).concat(WOODS).map(([k, l, g]) => `<button class="wood-opt${k === cur ? ' on' : ''}" data-wd="${k}" aria-pressed="${k === cur}"><span class="wood-big wood-${k || themeWood()}" style="background:${g}"><i></i></span>${l}</button>`).join('')}</div>`;
/* ---- shelf background: a faint pattern on the back of the library case ----
   Each one is a small tile drawn with a light line (l) and a shadow line (d), so it takes its colour from the wood behind it. */
const bkLn = (d, c, o, w = 1.2) => `<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bkFl = (d, c, o, t = '') => `<path d="${d}" fill="${c}" fill-opacity="${o}"${t && ` transform="${t}"`}/>`;
const BACKS = { // name, tile width and height, drawing
  boards: ['Wide boards', 62, 200, (l, d) => bkFl('M0 0h62v200H0z', l, .025) + bkLn('M1 0V200', d, .42, 2) + bkLn('M3 0V200', l, .1) + bkLn('M18 0q6 50 0 100t0 100M40 0q-5 50 0 100t0 100', l, .05)],
  bead: ['Beadboard', 18, 20, (l, d) => bkLn('M1 0v20', d, .4, 1.8) + bkLn('M3.5 0v20', l, .13) + bkLn('M5.5 0v20', d, .16)],
  panels: ['Raised panels', 0, 0, (l, d) => [4.5, 36, 67.5].map(x => { const q = `x="${x}%" y="2.5%" width="28%" height="95%" rx="3" fill="none"`; return `<rect ${q} stroke="${d}" stroke-opacity="${d === '#000' ? .2 : .08}" stroke-width="12"/><rect ${q} stroke="${d}" stroke-opacity="${d === '#000' ? .4 : .22}" stroke-width="2"/><rect ${q} stroke="${l}" stroke-opacity=".13" transform="translate(1.5 1.5)"/>`; }).join('')],
  chess: ['Chessboard', 44, 44, (l, d) => bkFl('M0 0h22v22H0zM22 22h22v22H22z', l, .06) + bkFl('M22 0h22v22H22zM0 22h22v22H0z', d, .1)],
  moves: ['Handwritten moves', 210, 120, l => ['1. e4  e5   2. Nf3  Nc6', '3. Bb5  a6   4. Ba4  Nf6', '5. O-O  Be7   6. Re1  b5', '7. Bb3  d6   8. c3  O-O'].map((t, i) => `<text x="${i % 2 ? 16 : 4}" y="${22 + i * 30}" font-family="Snell Roundhand,Segoe Script,Brush Script MT,cursive" font-style="italic" font-size="15" fill="${l}" fill-opacity=".14">${t}</text>`).join('')],
  damask: ['Damask', 60, 80, l => [[30, 40], [0, 0], [60, 0], [0, 80], [60, 80]].map(([x, y]) => bkFl('M0-26q9 10 0 22-9-12 0-22zM0-2Q14-14 17 2 10 12 0 4-10 12-17 2-14-14 0-2zM0 8q7 8 0 18-7-10 0-18z', l, .09, `translate(${x} ${y})`)).join('')],
  stripe: ['Pinstripe', 26, 20, l => bkFl('M0 0h13v20H0z', l, .03) + bkLn('M.5 0v20M13.5 0v20', l, .12, 1)],
  leaves: ['Trailing leaves', 70, 90, l => bkLn('M18 0Q4 22 18 45T18 90M53 0q14 22 0 45t0 45', l, .13) + [[14, 14, -50], [13, 34, 40], [22, 56, 60], [23, 76, -40], [57, 14, 50], [58, 34, -40], [48, 58, -60], [48, 78, 40]].map(([x, y, a]) => bkFl('M0 0q-6-7 0-15 6 8 0 15z', l, .12, `translate(${x} ${y}) rotate(${a})`)).join('')],
  stars: ['Night stars', 150, 130, l => bkLn('M20 24L52 40 76 22 104 50M34 100L70 84 98 108', l, .09, 1) + [[20, 24, 2], [52, 40, 1.6], [76, 22, 2.2], [104, 50, 1.7], [34, 100, 1.8], [70, 84, 2.2], [98, 108, 1.6], [132, 18, 1.2], [128, 84, 1.5], [8, 66, 1.1], [142, 120, 1], [60, 122, 1]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${l}" fill-opacity=".32"/>`).join('') + bkFl('M124 48a9 9 0 1 0 8 13 7 7 0 0 1-8-13z', l, .16)],
  fans: ['Art deco fans', 52, 26, l => [[26, 26], [0, 13], [52, 13]].map(([x, y]) => [24, 17, 10].map(q => bkLn(`M${x - q} ${y}a${q} ${q / 2} 0 0 1 ${2 * q} 0`, l, .13)).join('')).join('')],
  linen: ['Linen', 8, 8, (l, d) => bkLn('M0 1h8M0 5h8', l, .09, 1) + bkLn('M1 0v8M5 0v8', d, .24, 1) + bkLn('M3 0v8', l, .05, 1)],
  trellis: ['Diamond trellis', 36, 52, l => bkLn('M18 0L36 26 18 52 0 26z', l, .12) + bkLn('M18 18L23.5 26 18 34 12.5 26z', l, .12, 1)]
};
const backOf = () => BACKS[S.settings.shelfBack] ? S.settings.shelfBack : '';
function backCSS(k) { // the pattern as an inline style for a bookcase; nothing for Plain
  const b = BACKS[k]; if (!b) return '';
  const pale = woodOf()[0] === 'birch', l = pale ? '#5a3d22' : '#ffe0b0', d = pale ? '#5a3d22' : '#000';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" ${b[1] ? `width="${b[1]}" height="${b[2]}"` : 'width="100%" height="100%"'}>${b[3](l, d)}</svg>`;
  return `--back:url('data:image/svg+xml,${encodeURIComponent(svg).replace(/[()']/g, c => '%' + c.charCodeAt(0).toString(16))}')`;
}
function backSheet() {
  const cur = backOf();
  openSheet(`<h3>Shelf background</h3><div class="wood-grid bk-grid">${[['', 'Plain']].concat(Object.keys(BACKS).map(k => [k, BACKS[k][0]])).map(([k, l]) => `<button type="button" class="wood-opt${k === cur ? ' on' : ''}" data-bk="${k}" aria-pressed="${k === cur}"><span class="bookcase bk-sw wood-${esc(woodOf()[0])}" style="${backCSS(k)}"></span>${l}</button>`).join('')}</div>`, sh => {
    $$('[data-bk]', sh).forEach(b => b.onclick = () => { S.settings.shelfBack = b.dataset.bk || null; saveSettings(); closeSheet(); rerender(); toast(`${backOf() ? BACKS[backOf()][0] : 'Plain'} background`); });
  });
}
function woodSheet() {
  const cur = S.settings.shelfWood || (skin().wood ? '' : woodOf()[0]);
  openSheet(`<h3>Shelf wood</h3>${woodGrid(cur)}`, sh => {
    $$('[data-wd]', sh).forEach(b => b.onclick = () => { S.settings.shelfWood = b.dataset.wd || null; saveSettings(); closeSheet(); rerender(); toast(`${woodOf()[1]} shelf`); });
  });
}
const RC_CREST = `<svg class="rc-crest" viewBox="0 0 150 64" aria-hidden="true"><defs><linearGradient id="rcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4bf"/><stop offset=".35" stop-color="#e2b33c"/><stop offset=".6" stop-color="#a87417"/><stop offset="1" stop-color="#f6da7c"/></linearGradient></defs>
  <g fill="url(#rcG)"><path d="M54 46l-5-26 13 10 13-21 13 21 13-10-5 26z"/><rect x="53" y="49" width="44" height="6" rx="2"/><circle cx="75" cy="7" r="3.6"/><circle cx="48" cy="18" r="3"/><circle cx="102" cy="18" r="3"/>
  ${[0, 1].map(m => `<g transform="${m ? 'translate(150 0) scale(-1 1)' : ''}">${[[40, 56, 78], [30, 50, 58], [22, 42, 38], [17, 32, 18], [16, 21, 0]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a - 50})" d="M0 0C-7-2-9-9-6-14C0-11 3-6 0 0z"/><path transform="translate(${x} ${y}) rotate(${a + 30})" d="M0 0C-6-2-8-8-5-12C0-10 2-5 0 0z"/>`).join('')}<path d="M44 58C28 54 16 40 16 17" fill="none" stroke="url(#rcG)" stroke-width="1.6"/></g>`).join('')}</g>
  <g fill="#7d1226"><circle cx="75" cy="38" r="3.4"/><circle cx="63" cy="40" r="2.2"/><circle cx="87" cy="40" r="2.2"/></g></svg>`;
const shelfPer = bc => { const narrow = innerWidth <= 520; return Math.max(2, Math.floor((bc.clientWidth - 36 + (narrow ? 16 : 22)) / (narrow ? 98 : 118))); };
// the gold bookcase: velvet, gilded pages, a picture light over each shelf and a plate with the date you finished
function goldCaseHTML(list, bc) {
  const per = Math.max(2, Math.min(6, Math.floor((bc.clientWidth - 64 + 22) / (innerWidth <= 520 ? 100 : 126))));
  const shelf = (books, plates) => `<div class="shelf rc-shelf"><span class="rc-lamp" aria-hidden="true"></span><div class="shelf-books">${books}</div><div class="plank"><div class="rc-plates" aria-hidden="true">${plates}</div></div></div>`;
  let rows = '';
  for (let i = 0; i < list.length; i += per) {
    const r = list.slice(i, i + per);
    rows += shelf(r.map(b => book3d(b)).join(''), r.map(b => `<span>${b.doneAt ? esc(new Date(b.doneAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })) : 'Finished'}</span>`).join(''));
  }
  if (!list.length) {
    const near = S.books.filter(b => b.progress > 0).sort((a, b) => b.progress - a.progress)[0];
    rows = shelf(`<div class="rc-empty"><b>Reserved for finished books</b><span>${near ? `Closest: ${esc(near.title)}, ${esc(pctLabel(near))} read` : 'Complete a book and it takes its place here.'}</span></div>`, '');
  }
  return `<div class="rc-head">${RC_CREST}<div class="rc-plaque"><b>Completed</b><small>${list.length ? `${list.length} completed` : 'Completed books'}</small></div></div>${rows}<span class="rc-sheen" aria-hidden="true"></span>`;
}
const ADD_BOOK = `<button class="book bk-add" id="bkAdd" aria-label="Import a book"><span class="face spine"></span><span class="face pages"></span><span class="face top"></span><span class="face front">${icon('plus')}<b>Import</b></span></button>`;
function layoutShelf(list) {
  if (list) shelfList = list;
  const bc = $('#bookcase'); if (!bc) return;
  if (shelfView() === 'gold') bc.innerHTML = goldCaseHTML(shelfList, bc);
  else if (!shelfList.length && !decorOn().length) {
    bc.innerHTML = `<div class="shelf"><div class="shelf-empty">${S.books.length ? 'You have finished every book on this shelf. Find them under Completed, or add a new one.' : 'Your shelf is empty. Add your chess book files, or add paper copies from Recommended.'}<div class="row wrap" style="justify-content:center;margin-top:14px"><button class="btn primary" id="emptyAdd">${icon('upload')} Add books</button><a class="btn" href="#books">${icon('star')} Recommended</a></div></div><div class="plank"></div></div>`;
    $('#emptyAdd').onclick = () => $('#fileBooks').click();
    return;
  } else {
    const per = shelfPer(bc);
    let h = '';
    const items = shelfMix(shelfList, decorOn()).map(x => Array.isArray(x) ? x.map(ornHTML).join('') : book3d(x)).concat(ADD_BOOK); // the see-through book at the end adds a new one
    for (let i = 0; i < items.length; i += per) h += `<div class="shelf"><div class="shelf-books">${items.slice(i, i + per).join('')}</div><div class="plank"></div></div>`;
    bc.innerHTML = h; const add = $('#bkAdd'); if (add) add.onclick = () => $('#fileBooks').click();
  }
  ornSettle(bc);
  $$('[data-ox]', bc).forEach(b => b.onclick = () => { decorOff(b.dataset.ox); layoutShelf(); });
  if (S.ui.placing) return;
  $$('[data-orn]', bc).forEach(b => b.onclick = placeStart);
  $$('[data-book]', bc).forEach(b => b.onclick = () => pullBook(b));
  keepBookOut(bc);
}
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const BK_LEAF = `<svg viewBox="0 0 90 136" preserveAspectRatio="none" aria-hidden="true"><path d="M12 14h52M12 22h66M12 29h60M12 100h66M12 107h62M12 114h66M12 121h40" stroke="#8d8068" stroke-width="2" opacity=".55"/><rect x="18" y="38" width="54" height="54" fill="#ece0c4"/><path d="${Array.from({ length: 32 }, (_, i) => { const y = i >> 2; return `M${18 + 6.75 * ((i % 4) * 2 + (y % 2 ? 0 : 1))} ${38 + 6.75 * y}h6.75v6.75h-6.75z`; }).join('')}" fill="#a98a5c"/></svg>`;
// the book slides out of the shelf and opens, then its menu comes up; it stays open behind the menu, and closes and goes back in when the menu does
let pulled = null; // the book that is out
function bookLeaves(el) {
  const left = el.getBoundingClientRect().left, w = el.offsetWidth, parts = document.createElement('template');
  el.style.setProperty('--dx', Math.round(Math.max(0, Math.min(w * 1.36 - left, innerWidth - 10 - left - w * 1.12))) + 'px'); // the cover needs room on the left
  parts.innerHTML = `<span class="face leaf">${BK_LEAF}</span><span class="face turn">${BK_LEAF}</span><span class="face inside"></span>`;
  $('.face.front', el).before(...parts.content.children);
}
function pullBook(el) {
  const id = el.dataset.book; if ($('.book.out')) return;
  if (calm()) { openBookSheet(id); return; }
  pulled = id; bookLeaves(el); el.classList.add('out');
  setTimeout(() => el.classList.add('opening'), 170);
  setTimeout(() => { if (S.route === 'shelf' && !layersOpen()) openBookSheet(id); else shutBook(); }, 560);
}
function keepBookOut(bc) { // the shelf was drawn again behind the menu: its book is still open
  const el = pulled && $$('[data-book]', bc).find(e => e.dataset.book === pulled); if (!el) return;
  el.classList.add('still'); bookLeaves(el); el.classList.add('out', 'opening'); void el.offsetWidth;
  requestAnimationFrame(() => el.classList.remove('still'));
}
function shutBook() {
  if (!pulled || !$('#sheetWrap').hidden) return; // another menu took over: not yet
  const el = $('.book.out'); pulled = null; if (!el) return;
  el.classList.remove('opening');
  setTimeout(() => el.classList.remove('out'), 300);
  setTimeout(() => $$('.leaf,.turn,.inside', el).forEach(x => x.remove()), 700);
}
/* ---------------- SHELF DECORATIONS ----------------
   Each one takes a book's place in the library. A decoration keeps its own place in the row of things on the shelf;
   the books fill the places in between, so they move around it when they change order.
   Two with the same place share it, side by side.
   It can also stand anywhere in the free room around its place: decorX has how far from the middle, in book widths.
   Each drawing's viewBox is cut to the drawing itself, so it stands on the wood and its edges are its real edges. */
const DECOR = { // name, height as a share of a book, drawing
  lamp: ['Reading lamp', 92, '<svg viewBox="10 8 76 138"><defs><linearGradient id="dc-lg" x1="0" x2="1"><stop stop-color="#0d5a3a"/><stop offset=".45" stop-color="#37b57d"/><stop offset="1" stop-color="#0a4029"/></linearGradient><linearGradient id="dc-br" x1="0" x2="1"><stop stop-color="#7a4d0c"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#7a4d0c"/></linearGradient><radialGradient id="dc-gl"><stop stop-color="#ffe7a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf60" stop-opacity="0"/></radialGradient></defs><ellipse cx="48" cy="76" rx="90" ry="66" fill="url(#dc-gl)"/><path d="M12 48Q14 18 48 18t36 30z" fill="url(#dc-lg)" stroke="#083321"/><rect x="10" y="47" width="76" height="5" rx="2.5" fill="url(#dc-br)"/><rect x="44" y="8" width="8" height="12" rx="3" fill="url(#dc-br)"/><rect x="45" y="52" width="6" height="78" fill="url(#dc-br)"/><circle cx="48" cy="92" r="7" fill="url(#dc-br)"/><path d="M22 146q0-14 26-16 26 2 26 16z" fill="url(#dc-br)"/><path d="M70 52v20" stroke="#d9b45c" stroke-width="1.5"/><circle cx="70" cy="74" r="2.6" fill="#ffe08a"/></svg>'],
  knight: ['Marble knight', 90, '<svg viewBox="10 4.75 70 135.25"><defs><linearGradient id="dc-mk" x1="0" x2="1"><stop stop-color="#fffdf6"/><stop offset=".5" stop-color="#d9cfbd"/><stop offset="1" stop-color="#8f8472"/></linearGradient><linearGradient id="dc-gd" x1="0" x2="1"><stop stop-color="#8a5a12"/><stop offset=".4" stop-color="#ffe28a"/><stop offset="1" stop-color="#7a4d0c"/></linearGradient></defs><g transform="translate(-6 -10) scale(4.35 5.1)"><path d="M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.2-2.4C14 4.1 12 3 9.6 3L9 5.2 7 6l.6 2.2L6 9.6l1.2 2c1.8-.9 3-.8 4.6-1.8C10.5 13 8 14.4 8 18z" fill="url(#dc-mk)" stroke="#6b604f" stroke-width=".25"/><circle cx="10.4" cy="6.4" r=".5" fill="#4a4235"/><path d="M14.5 5.5c1 2.5.2 4-.2 6 .2 2.5 1.2 3.5 1.5 6" fill="none" stroke="#8f8472" stroke-width=".5"/></g><rect x="14" y="98" width="62" height="10" rx="2" fill="url(#dc-gd)"/><rect x="18" y="108" width="54" height="22" fill="#3a2114"/><rect x="28" y="113" width="34" height="11" rx="1" fill="url(#dc-gd)"/><rect x="10" y="130" width="70" height="10" rx="2" fill="#2a170d"/></svg>'],
  clock: ['Chess clock', 50, '<svg viewBox="0 4 130 87"><defs><linearGradient id="dc-wd" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a5602c"/><stop offset="1" stop-color="#54290f"/></linearGradient></defs><rect x="30" y="4" width="14" height="14" rx="3" fill="#e6bd55"/><rect x="86" y="9" width="14" height="9" rx="3" fill="#e6bd55"/><rect x="4" y="16" width="122" height="68" rx="8" fill="url(#dc-wd)" stroke="#33180a" stroke-width="2"/><rect x="0" y="82" width="130" height="9" rx="3" fill="#3d1d0b"/><circle cx="37" cy="50" r="25" fill="#fbf4e2" stroke="#d8ab48" stroke-width="4"/><path d="M37 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(0 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(30 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(60 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(90 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(120 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(150 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(180 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(210 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(240 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(270 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(300 37 50)"/><path d="M37 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(330 37 50)"/><path d="M37 50L35 37M37 50L51 47" stroke="#1a120c" stroke-width="2.6" stroke-linecap="round"/><path d="M31 27l12 2-5 5z" fill="#d62f2f"/><circle cx="93" cy="50" r="25" fill="#fbf4e2" stroke="#d8ab48" stroke-width="4"/><path d="M93 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(0 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(30 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(60 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(90 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(120 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(150 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(180 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(210 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(240 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="2.4" transform="rotate(270 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(300 93 50)"/><path d="M93 29v4" stroke="#33251a" stroke-width="1.2" transform="rotate(330 93 50)"/><path d="M93 50L84 37M93 50L106 39" stroke="#1a120c" stroke-width="2.6" stroke-linecap="round"/><path d="M87 27l12 2-5 5z" fill="#d62f2f"/></svg>'],
  plant: ['Plant', 72, '<svg viewBox="6.75 16.75 81.5 111.25"><g stroke="#1c4d24" stroke-width="1"><path transform="rotate(-62 48 86)" d="M48 86Q34 58.4 48 40Q62 58.4 48 86z" fill="#33803c"/><path transform="rotate(-38 48 86)" d="M48 86Q34 50 48 26Q62 50 48 86z" fill="#4f9d4a"/><path transform="rotate(-14 48 86)" d="M48 86Q34 45.2 48 18Q62 45.2 48 86z" fill="#33803c"/><path transform="rotate(12 48 86)" d="M48 86Q34 44 48 16Q62 44 48 86z" fill="#4f9d4a"/><path transform="rotate(36 48 86)" d="M48 86Q34 50 48 26Q62 50 48 86z" fill="#33803c"/><path transform="rotate(60 48 86)" d="M48 86Q34 58.4 48 40Q62 58.4 48 86z" fill="#4f9d4a"/><path transform="rotate(-76 48 86)" d="M48 86Q34 68 48 56Q62 68 48 86z" fill="#33803c"/><path transform="rotate(76 48 86)" d="M48 86Q34 68 48 56Q62 68 48 86z" fill="#4f9d4a"/></g><path d="M24 84h48l-6 44H30z" fill="#c9693c"/><rect x="20" y="78" width="56" height="12" rx="3" fill="#e0824f"/></svg>'],
  cat: ['Black cat', 78, '<svg viewBox="22 2.25 82 121.75"><path d="M84 116c26-2 24-34 10-40-6-2-8 5-3 8 8 6 5 20-10 20z" fill="#262230"/><path d="M28 124c-8-36 4-54 14-62h22c14 10 26 30 22 62z" fill="#2f2a3a"/><path d="M30 20l4-18 14 11h12L74 2l4 18c5 12 0 38-24 38S25 32 30 20z" fill="#2f2a3a"/><path d="M35 8l1 10 8-5zM73 8l-1 10-8-5z" fill="#d98c9b"/><ellipse cx="44" cy="31" rx="5.5" ry="6" fill="#ffd95c"/><ellipse cx="64" cy="31" rx="5.5" ry="6" fill="#ffd95c"/><ellipse cx="44" cy="31" rx="1.7" ry="5" fill="#111"/><ellipse cx="64" cy="31" rx="1.7" ry="5" fill="#111"/><path d="M51 41h6l-3 3z" fill="#e79aa8"/><path d="M54 44q-3 5-7 3M54 44q3 5 7 3M36 42l-14-2M36 45l-13 4M72 42l14-2M72 45l13 4" stroke="#cfc8dc" fill="none"/><path d="M42 124V96M66 124V96" stroke="#1d1926" stroke-width="2"/><path d="M38 58q16 10 32 0" stroke="#c93b3b" stroke-width="5" fill="none"/><circle cx="54" cy="66" r="4.5" fill="#f0c04c"/></svg>'],
  globe: ['Globe', 72, '<svg viewBox="5.25 14 82.75 112"><defs><radialGradient id="dc-gb" cx=".36" cy=".3"><stop stop-color="#a7d6e0"/><stop offset=".6" stop-color="#3f86a0"/><stop offset="1" stop-color="#1c4557"/></radialGradient><clipPath id="dc-gc"><circle cx="52" cy="50" r="36"/></clipPath></defs><path d="M22 16a45 45 0 1 0 62 66" fill="none" stroke="#d8ab48" stroke-width="5"/><circle cx="52" cy="50" r="36" fill="url(#dc-gb)"/><g clip-path="url(#dc-gc)" fill="#d9c48a" stroke="#8d7740" stroke-width=".8"><path d="M22 30q12-14 26-10l4 8-8 6 2 8-10 4-4 12-8-10zM44 58l12 2 4 10-8 16-8-10zM64 24l16-2 12 18-8 14-8-4-4 10-8-14 4-8-6-6z"/></g><circle cx="52" cy="50" r="36" fill="none" stroke="#0004" stroke-width="2"/><rect x="48" y="94" width="8" height="18" fill="#d8ab48"/><path d="M24 126q2-14 28-14t28 14z" fill="#6b3517"/></svg>'],
  trophy: ['Trophy', 78, '<svg viewBox="5 6 90 121"><defs><linearGradient id="dc-tg" x1="0" x2="1"><stop stop-color="#a86f14"/><stop offset=".35" stop-color="#fff0a8"/><stop offset=".7" stop-color="#e0a528"/><stop offset="1" stop-color="#8a5a0c"/></linearGradient></defs><path d="M26 20H8c0 24 8 34 24 36M74 20h18c0 24-8 34-24 36" fill="none" stroke="url(#dc-tg)" stroke-width="6"/><path d="M22 10h56c0 36-6 58-28 62C28 68 22 46 22 10z" fill="url(#dc-tg)" stroke="#7a4d0c"/><rect x="19" y="6" width="62" height="7" rx="3" fill="url(#dc-tg)"/><path d="M45 70h10l3 22H42z" fill="url(#dc-tg)"/><rect x="30" y="91" width="40" height="8" rx="2" fill="url(#dc-tg)"/><rect x="24" y="99" width="52" height="28" rx="2" fill="#2f1a0e"/><rect x="34" y="106" width="32" height="13" rx="1" fill="url(#dc-tg)"/><path d="M50 24l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#a86f14" opacity=".55"/></svg>'],
  hourglass: ['Hourglass', 73, '<svg viewBox="8 6 64 116"><defs><linearGradient id="dc-hw" x1="0" x2="1"><stop stop-color="#5a2d12"/><stop offset=".45" stop-color="#c07a3c"/><stop offset="1" stop-color="#4a230d"/></linearGradient></defs><path d="M20 14h40c0 26-16 36-16 48s16 22 16 48H20c0-26 16-36 16-48S20 40 20 14z" fill="#d8eef266" stroke="#e8f6f8" stroke-width="2"/><path d="M26 34h28c-3 12-12 20-14 27-2-7-11-15-14-27zM24 110c1-14 10-19 16-24 6 5 15 10 16 24z" fill="#ecc268"/><path d="M40 60v26" stroke="#ecc268" stroke-width="2"/><rect x="8" y="6" width="64" height="10" rx="4" fill="url(#dc-hw)"/><rect x="8" y="110" width="64" height="12" rx="4" fill="url(#dc-hw)"/><rect x="11" y="16" width="5" height="94" fill="url(#dc-hw)"/><rect x="64" y="16" width="5" height="94" fill="url(#dc-hw)"/></svg>'],
  candle: ['Candle', 72, '<svg viewBox="12 6.25 80.5 117.75"><defs><radialGradient id="dc-cg"><stop stop-color="#ffd98a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><circle cx="45" cy="26" r="54" fill="url(#dc-cg)"/><path d="M45 6c9 11 9 24 0 28-9-4-9-17 0-28z" fill="#ffb02e"/><path d="M45 17c4 6 4 13 0 16-4-3-4-10 0-16z" fill="#fff3c4"/><path d="M45 32v8" stroke="#33251a" stroke-width="2"/><path d="M33 40q12-6 24 0v64H33z" fill="#f6ecd6"/><path d="M33 40q12 8 24 0v10q-3 8-6 0-5 16-9 2-4 4-9-2z" fill="#fffaf0"/><path d="M12 104h66q-4 20-33 20T12 104z" fill="#d8ab48"/><circle cx="82" cy="108" r="8" fill="none" stroke="#d8ab48" stroke-width="5"/></svg>'],
  tea: ['Cup of tea', 51, '<svg viewBox="4.25 0 96.5 94"><path d="M38 30q-8-10 0-18t0-12M56 30q-8-10 0-18t0-12" stroke="#fff" stroke-opacity=".5" stroke-width="3.5" fill="none"/><path d="M80 46c24-6 24 30-6 28" fill="none" stroke="#e9e2d2" stroke-width="7"/><path d="M14 36h70c2 34-10 46-35 46S12 70 14 36z" fill="#f5efe0"/><path d="M14 44q35 12 70 0l-1 9q-34 12-68 0z" fill="#2f6b8f"/><ellipse cx="49" cy="36" rx="35" ry="7" fill="#9a5423" stroke="#e9e2d2" stroke-width="3"/><path d="M4 84h90q-6 10-45 10T4 84z" fill="#e2d9c5"/></svg>'],
  radio: ['Old radio', 56, '<svg viewBox="2.5 -1 125 96.5"><path d="M96 18L114 0" stroke="#cbb98f" stroke-width="3"/><rect x="4" y="16" width="122" height="78" rx="14" fill="#8a4a22" stroke="#43200c" stroke-width="3"/><rect x="14" y="26" width="58" height="58" rx="8" fill="#d9c08a"/><g stroke="#7a5a2a" stroke-width="3"><path d="M20 33h46"/><path d="M20 40.4h46"/><path d="M20 47.8h46"/><path d="M20 55.2h46"/><path d="M20 62.6h46"/><path d="M20 70h46"/><path d="M20 77.4h46"/></g><rect x="80" y="28" width="38" height="20" rx="3" fill="#ffe9ae"/><path d="M84 42h30M90 42v-6M98 42v-9M106 42v-6" stroke="#8a4a22" stroke-width="1.5"/><path d="M101 30v16" stroke="#d62f2f" stroke-width="2"/><circle cx="90" cy="68" r="9" fill="#e6bd55" stroke="#7a4d0c"/><circle cx="110" cy="68" r="9" fill="#e6bd55" stroke="#7a4d0c"/></svg>'],
  photo: ['Framed board', 71, '<svg viewBox="3 3 90 108"><rect x="4" y="4" width="88" height="106" rx="3" fill="#c8983a" stroke="#6b4408" stroke-width="2"/><rect x="13" y="13" width="70" height="88" fill="#f3ead6"/><g transform="translate(20 28)"><rect x="0" y="0" width="14" height="14" fill="#ebecd0"/><rect x="14" y="0" width="14" height="14" fill="#779556"/><rect x="28" y="0" width="14" height="14" fill="#ebecd0"/><rect x="42" y="0" width="14" height="14" fill="#779556"/><rect x="0" y="14" width="14" height="14" fill="#779556"/><rect x="14" y="14" width="14" height="14" fill="#ebecd0"/><rect x="28" y="14" width="14" height="14" fill="#779556"/><rect x="42" y="14" width="14" height="14" fill="#ebecd0"/><rect x="0" y="28" width="14" height="14" fill="#ebecd0"/><rect x="14" y="28" width="14" height="14" fill="#779556"/><rect x="28" y="28" width="14" height="14" fill="#ebecd0"/><rect x="42" y="28" width="14" height="14" fill="#779556"/><rect x="0" y="42" width="14" height="14" fill="#779556"/><rect x="14" y="42" width="14" height="14" fill="#ebecd0"/><rect x="28" y="42" width="14" height="14" fill="#779556"/><rect x="42" y="42" width="14" height="14" fill="#ebecd0"/><path transform="translate(-.5 13) scale(.6)" d="M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.2-2.4C14 4.1 12 3 9.6 3L9 5.2 7 6l.6 2.2L6 9.6l1.2 2c1.8-.9 3-.8 4.6-1.8C10.5 13 8 14.4 8 18z" fill="#1d1a16"/><path transform="translate(28 27) scale(.6)" d="M7 21h10v-2H7zm1-3h8c0-3-2-4-2.4-7H15V9.5h-1.3a3 3 0 1 0-3.4 0H9V11h1.4C10 14 8 15 8 18z" fill="#1d1a16"/><path transform="translate(42 41) scale(.6)" d="M7 21h10v-2H7zm1-3h8c0-3-2-4-2.4-7H15V9.5h-1.3a3 3 0 1 0-3.4 0H9V11h1.4C10 14 8 15 8 18z" fill="#fff" stroke="#1d1a16" stroke-width="1.2"/></g></svg>'],
  fire: ['Little fireplace', 71, '<svg viewBox="1 4 110 100"><defs><radialGradient id="dc-ng" cx=".5" cy=".8"><stop stop-color="#ffb347" stop-opacity=".9"/><stop offset="1" stop-color="#3a0d02" stop-opacity="1"/></radialGradient></defs><rect x="8" y="12" width="96" height="92" fill="#8d3f2c"/><path d="M8 23h96M28 12v11M48 12v11M68 12v11M88 12v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M8 34h96M18 23v11M38 23v11M58 23v11M78 23v11M98 23v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M8 45h96M28 34v11M48 34v11M68 34v11M88 34v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M8 56h96M18 45v11M38 45v11M58 45v11M78 45v11M98 45v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M8 67h96M28 56v11M48 56v11M68 56v11M88 56v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M8 78h96M18 67v11M38 67v11M58 67v11M78 67v11M98 67v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M8 89h96M28 78v11M48 78v11M68 78v11M88 78v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M8 100h96M18 89v11M38 89v11M58 89v11M78 89v11M98 89v11" stroke="#c98d78" stroke-width="1.300" fill="none"/><path d="M26 104V56q0-20 30-20t30 20v48z" fill="url(#dc-ng)" stroke="#3a1a10" stroke-width="4"/><path d="M56 50q16 20 14 34-2 12-14 12T42 84q0-8 6-14 2 6 5 6-2-14 3-26z" fill="#ff8a1e"/><path d="M57 68q8 10 6 18-2 7-7 7t-7-7q1-7 8-18z" fill="#ffe28a"/><path d="M36 98l40-6M38 91l38 8" stroke="#4a2410" stroke-width="7" stroke-linecap="round"/><rect x="1" y="4" width="110" height="10" rx="2" fill="#5a2d12"/></svg>'],
  sleep: ['Sleeping cat', 39, '<svg viewBox="5.38 6.5 106.38 51.5"><path d="M8 58Q-4 22 38 12q60-10 72 26 4 14-6 20z" fill="#e08a3a"/><path d="M48 11l4 16M62 9l2 18M76 11l-1 16M90 18l-4 12" stroke="#b5611c" stroke-width="5" stroke-linecap="round"/><path d="M108 40q12 16-14 18H40q-8-9 4-10h42q14 0 14-8z" fill="#c97327"/><path d="M6 32l0-15 12 8h12l12-8v15q3 22-18 22T6 32z" fill="#ee9b4a"/><path d="M9 22l0 7 6-3zM39 22l0 7-6-3z" fill="#f7c3b0"/><path d="M12 38q4 4 8 0M28 38q4 4 8 0" stroke="#4a260c" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 43h4l-2 2z" fill="#7a2f2a"/><path d="M24 45q-3 4-6 2M24 45q3 4 6 2" stroke="#4a260c" fill="none"/><path d="M60 0h9l-8 9h9M75-9h7l-6 7h7" transform="translate(-4 10) scale(.8)" stroke="#fff" stroke-width="2" fill="none" opacity=".0"/></svg>'],
  owl: ['Owl', 77, '<svg viewBox="3 2 74 106"><path d="M12 20L8 2q12 2 18 9h28q6-7 18-9l-4 18q12 20 8 48-4 34-36 34T4 68Q0 40 12 20z" fill="#7a5230"/><path d="M20 60q20-14 40 0 6 34-20 38-26-4-20-38z" fill="#e6cfa0"/><path d="M28 66q4 5 8 0M44 66q4 5 8 0M24 76q4 5 8 0M36 76q4 5 8 0M48 76q4 5 8 0M30 86q4 5 8 0M42 86q4 5 8 0" stroke="#94683c" stroke-width="2" fill="none"/><circle cx="25" cy="35" r="16" fill="#f0dfb8"/><circle cx="55" cy="35" r="16" fill="#f0dfb8"/><circle cx="25" cy="35" r="10" fill="#f5a623"/><circle cx="55" cy="35" r="10" fill="#f5a623"/><circle cx="25" cy="35" r="6" fill="#14100c"/><circle cx="55" cy="35" r="6" fill="#14100c"/><circle cx="23" cy="32" r="2" fill="#fff"/><circle cx="53" cy="32" r="2" fill="#fff"/><path d="M36 42h8l-4 11z" fill="#e08a1e"/><path d="M5 48q-4 30 13 44 2-28-5-44zM75 48q4 30-13 44-2-28 5-44z" fill="#5a3a1e"/><path d="M10 14l22 9M70 14l-22 9" stroke="#4a2d14" stroke-width="4" stroke-linecap="round"/><path d="M24 100v8M30 100v8M50 100v8M56 100v8" stroke="#e08a1e" stroke-width="4"/></svg>'],
  clock2: ['Mantel clock', 68, '<svg viewBox="1 3 90 97"><defs><linearGradient id="dc-n5" x1="0" x2="1"><stop offset="0" stop-color="#4a230d"/><stop offset="0.3333333333333333" stop-color="#b06a34"/><stop offset="0.6666666666666666" stop-color="#7a4018"/><stop offset="1" stop-color="#3a1a08"/></linearGradient><linearGradient id="dc-n5g" x1="0" x2="1"><stop offset="0" stop-color="#8a5a0c"/><stop offset="0.3333333333333333" stop-color="#fff0a8"/><stop offset="0.6666666666666666" stop-color="#e0a528"/><stop offset="1" stop-color="#8a5a0c"/></linearGradient></defs><path d="M6 92V44Q6 4 46 4t40 40v48z" fill="url(#dc-n5)" stroke="#2c1206" stroke-width="2"/><rect x="1" y="90" width="90" height="10" rx="2" fill="url(#dc-n5)"/><circle cx="46" cy="46" r="33" fill="url(#dc-n5g)"/><circle cx="46" cy="46" r="28.500" fill="#fbf4e2"/><path d="M46 20v6" stroke="#2a1a10" stroke-width="3" transform="rotate(0 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(30 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(60 46 46)"/><path d="M46 20v6" stroke="#2a1a10" stroke-width="3" transform="rotate(90 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(120 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(150 46 46)"/><path d="M46 20v6" stroke="#2a1a10" stroke-width="3" transform="rotate(180 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(210 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(240 46 46)"/><path d="M46 20v6" stroke="#2a1a10" stroke-width="3" transform="rotate(270 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(300 46 46)"/><path d="M46 21v3" stroke="#2a1a10" stroke-width="1.5" transform="rotate(330 46 46)"/><path d="M46 48V32" stroke="#1c120b" stroke-width="4" stroke-linecap="round" transform="rotate(304.5 46 46)"/><path d="M46 50V24" stroke="#1c120b" stroke-width="2.600" stroke-linecap="round" transform="rotate(54 46 46)"/><circle cx="46" cy="46" r="3" fill="#b3261e"/><path transform="translate(38 78) scale(.62)" d="M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.200-2.400C14 4.100 12 3 9.600 3L9 5.200 7 6l.600 2.200L6 9.600l1.200 2c1.800-.9 3-.8 4.600-1.800C10.500 13 8 14.400 8 18z" fill="#f0cb70"/></svg>'],
  bloom: ['Flowering plant', 84, '<svg viewBox="7.13 0 65.75 110"><path d="M40 70V24" stroke="#3f7f3a" stroke-width="4"/><path transform="translate(40 62) rotate(-72) scale(0.85)" d="M0 0C-12-12-10-30 0-40 10-30 12-12 0 0z" fill="#4f9a48" stroke="#2e6a30"/><path transform="translate(40 62) rotate(72) scale(0.85)" d="M0 0C-12-12-10-30 0-40 10-30 12-12 0 0z" fill="#4f9a48" stroke="#2e6a30"/><path transform="translate(40 50) rotate(-52) scale(0.9)" d="M0 0C-12-12-10-30 0-40 10-30 12-12 0 0z" fill="#4f9a48" stroke="#2e6a30"/><path transform="translate(40 50) rotate(52) scale(0.9)" d="M0 0C-12-12-10-30 0-40 10-30 12-12 0 0z" fill="#4f9a48" stroke="#2e6a30"/><path transform="translate(40 38) rotate(-32) scale(0.85)" d="M0 0C-12-12-10-30 0-40 10-30 12-12 0 0z" fill="#4f9a48" stroke="#2e6a30"/><path transform="translate(40 38) rotate(32) scale(0.85)" d="M0 0C-12-12-10-30 0-40 10-30 12-12 0 0z" fill="#4f9a48" stroke="#2e6a30"/><path transform="translate(40 30) rotate(0) scale(0.75)" d="M0 0C-12-12-10-30 0-40 10-30 12-12 0 0z" fill="#4f9a48" stroke="#2e6a30"/><g fill="#ff9fc0" stroke="#c9527c"><circle cx="14" cy="34" r="6"/><circle cx="66" cy="36" r="6"/><circle cx="40" cy="7" r="6"/></g><g fill="#ffe27a"><circle cx="14" cy="34" r="2.500"/><circle cx="66" cy="36" r="2.500"/><circle cx="40" cy="7" r="2.500"/></g><path d="M18 74h44l-6 36H24z" fill="#c9673a"/><path d="M14 68h52v10H14z" fill="#e0804e"/></svg>'],
  stack: ['Stack of old books', 52, '<svg viewBox="0 0 100 72"><g stroke="#0005"><path d="M4 54h94v18H4z" fill="#7b2230"/><path d="M10 36h88v18H10z" fill="#2c5a45"/><path d="M2 20h84v16H2z" fill="#2f4a7c"/><path d="M14 6l74-6 2 14-74 6z" fill="#a8752a"/></g><path d="M98 57v12M98 39v12M2 23v10" stroke="#f1e4c4" stroke-width="4"/><path d="M14 54v18M24 54v18M20 36v18M74 20v16M64 20v16M26 5l1 14" stroke="#e6bd55" stroke-width="2"/></svg>'],
  glass: ['Glass king and queen', 81, '<svg viewBox="2.75 10.25 109.75 111.75"><defs><linearGradient id="dc-n1" x1="0" x2="1"><stop stop-color="#fff" stop-opacity=".75"/><stop offset=".3" stop-color="#a9dcee" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#6fb4cf" stop-opacity=".5"/></linearGradient></defs><g fill="url(#dc-n1)" stroke="#e8fbff" stroke-width="1.6" stroke-linejoin="round"><g transform="translate(-10 4)"><path d="M14 118q-2-8 6-12 10-6 10-34l-6-2v-6h6q-10-10-10-26 10-8 24-8t24 8q0 16-10 26h6v6l-6 2q0 28 10 34 8 4 6 12z"/><path d="M41 30V21h-7v-6h7V7h6v8h7v6h-7v9z"/></g><g transform="translate(43 16) scale(.9)"><path d="M12 118q-2-8 6-12 11-6 11-38l-6-2v-6h6L18 30l10 8 6-14 10 12 10-12 6 14 10-8-11 30h6v6l-6 2q0 32 11 38 8 4 6 12z"/><circle cx="44" cy="20" r="5"/></g></g><path d="M20 112h30M70 113h28" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M26 42q-1 12 5 20M78 52l5 14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/></svg>'],
  box: ['Piece box', 62, '<svg viewBox="3 3 114.25 89"><defs><linearGradient id="dc-n7" x1="0" x2="1"><stop offset="0" stop-color="#4a230d"/><stop offset="0.3333333333333333" stop-color="#b06a34"/><stop offset="0.6666666666666666" stop-color="#7a4018"/><stop offset="1" stop-color="#3a1a08"/></linearGradient></defs><path d="M14 40L24 4h92l-10 36z" fill="#5a2d12" stroke="#2c1206" stroke-width="2"/><path d="M24 36l7-26h76l-7 26z" fill="#2d6b46"/><g stroke="#33251a" stroke-width=".7"><path transform="translate(20 14) scale(1.700)" d="M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.200-2.400C14 4.100 12 3 9.600 3L9 5.200 7 6l.600 2.200L6 9.600l1.200 2c1.800-.9 3-.8 4.600-1.800C10.500 13 8 14.400 8 18z" fill="#f3e2bd"/><path transform="translate(74 12) scale(1.750)" d="M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.200-2.400C14 4.100 12 3 9.600 3L9 5.200 7 6l.600 2.200L6 9.600l1.200 2c1.800-.9 3-.8 4.600-1.800C10.500 13 8 14.400 8 18z" fill="#2e211a"/><circle cx="64" cy="30" r="8" fill="#f3e2bd"/><path d="M57 38h14v12H57z" fill="#f3e2bd"/><path d="M46 50V28h4v4h4v-4h4v4h4v-4" fill="#2e211a" transform="translate(-1 6)"/></g><rect x="4" y="42" width="106" height="50" rx="3" fill="url(#dc-n7)" stroke="#2c1206" stroke-width="2"/><path d="M4 56h106" stroke="#2c1206" opacity=".5"/><rect x="50" y="42" width="14" height="18" rx="2" fill="#e0b050" stroke="#7a4d0c"/><circle cx="57" cy="52" r="2" fill="#4a2d0c"/></svg>'],
  mini: ['Little chessboard', 65, '<svg viewBox="1 1 90 93"><path d="M20 76L8 94M72 76l12 18" stroke="#6b3517" stroke-width="6"/><rect x="2" y="2" width="88" height="84" rx="4" fill="#7a4420" stroke="#2c1206" stroke-width="2"/><g transform="translate(10 8)"><rect x="0" y="0" width="12" height="12" fill="#ebecd0"/><rect x="12" y="0" width="12" height="12" fill="#779556"/><rect x="24" y="0" width="12" height="12" fill="#ebecd0"/><rect x="36" y="0" width="12" height="12" fill="#779556"/><rect x="48" y="0" width="12" height="12" fill="#ebecd0"/><rect x="60" y="0" width="12" height="12" fill="#779556"/><rect x="0" y="12" width="12" height="12" fill="#779556"/><rect x="12" y="12" width="12" height="12" fill="#ebecd0"/><rect x="24" y="12" width="12" height="12" fill="#779556"/><rect x="36" y="12" width="12" height="12" fill="#ebecd0"/><rect x="48" y="12" width="12" height="12" fill="#779556"/><rect x="60" y="12" width="12" height="12" fill="#ebecd0"/><rect x="0" y="24" width="12" height="12" fill="#ebecd0"/><rect x="12" y="24" width="12" height="12" fill="#779556"/><rect x="24" y="24" width="12" height="12" fill="#ebecd0"/><rect x="36" y="24" width="12" height="12" fill="#779556"/><rect x="48" y="24" width="12" height="12" fill="#ebecd0"/><rect x="60" y="24" width="12" height="12" fill="#779556"/><rect x="0" y="36" width="12" height="12" fill="#779556"/><rect x="12" y="36" width="12" height="12" fill="#ebecd0"/><rect x="24" y="36" width="12" height="12" fill="#779556"/><rect x="36" y="36" width="12" height="12" fill="#ebecd0"/><rect x="48" y="36" width="12" height="12" fill="#779556"/><rect x="60" y="36" width="12" height="12" fill="#ebecd0"/><rect x="0" y="48" width="12" height="12" fill="#ebecd0"/><rect x="12" y="48" width="12" height="12" fill="#779556"/><rect x="24" y="48" width="12" height="12" fill="#ebecd0"/><rect x="36" y="48" width="12" height="12" fill="#779556"/><rect x="48" y="48" width="12" height="12" fill="#ebecd0"/><rect x="60" y="48" width="12" height="12" fill="#779556"/><rect x="0" y="60" width="12" height="12" fill="#779556"/><rect x="12" y="60" width="12" height="12" fill="#ebecd0"/><rect x="24" y="60" width="12" height="12" fill="#779556"/><rect x="36" y="60" width="12" height="12" fill="#ebecd0"/><rect x="48" y="60" width="12" height="12" fill="#779556"/><rect x="60" y="60" width="12" height="12" fill="#ebecd0"/><rect x="36" y="24" width="12" height="12" fill="#f6e05a" opacity=".75"/><path transform="translate(36 24) scale(.52)" d="M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.200-2.400C14 4.100 12 3 9.600 3L9 5.200 7 6l.600 2.200L6 9.600l1.200 2c1.800-.9 3-.8 4.600-1.800C10.500 13 8 14.400 8 18z" fill="#fff" stroke="#222" stroke-width="1.200"/><path transform="translate(60 0) scale(.52)" d="M5 21h14v-3H5zm2-4h10l-1-9h2V3h-3v2h-2V3h-2v2H9V3H6v5h2z" fill="#1d1a16"/><path transform="translate(48 0) scale(.52)" d="M6 21h12v-3H6zm1-4h10l3-8-5-1-2-1V5h2V3h-2V1h-2v2H9v2h2v2L9 8 4 9z" fill="#1d1a16"/><path transform="translate(12 60) scale(.52)" d="M6 21h12v-3H6zm1-4h10l3-8-5-1-2-1V5h2V3h-2V1h-2v2H9v2h2v2L9 8 4 9z" fill="#fff" stroke="#222" stroke-width="1.200"/></g></svg>'],
  retro: ['80s chess computer', 61, '<svg viewBox="3.5 1.5 113 90.5"><path d="M10 34L22 2h76l12 32z" fill="#3a3a40" stroke="#17171a"/><path d="M22.6 6L31.9 6L30.2 12.5L20.2 12.5z" fill="#e9d3a4"/><path d="M31.9 6L41.3 6L40.1 12.5L30.2 12.5z" fill="#8a5a34"/><path d="M41.3 6L50.6 6L50.1 12.5L40.1 12.5z" fill="#e9d3a4"/><path d="M50.6 6L60.0 6L60.0 12.5L50.1 12.5z" fill="#8a5a34"/><path d="M60.0 6L69.4 6L69.9 12.5L60.0 12.5z" fill="#e9d3a4"/><path d="M69.4 6L78.7 6L79.9 12.5L69.9 12.5z" fill="#8a5a34"/><path d="M78.7 6L88.1 6L89.8 12.5L79.9 12.5z" fill="#e9d3a4"/><path d="M88.1 6L97.4 6L99.8 12.5L89.8 12.5z" fill="#8a5a34"/><path d="M20.2 12.5L30.2 12.5L28.4 19L17.9 19z" fill="#8a5a34"/><path d="M30.2 12.5L40.1 12.5L38.9 19L28.4 19z" fill="#e9d3a4"/><path d="M40.1 12.5L50.1 12.5L49.5 19L38.9 19z" fill="#8a5a34"/><path d="M50.1 12.5L60.0 12.5L60.0 19L49.5 19z" fill="#e9d3a4"/><path d="M60.0 12.5L69.9 12.5L70.5 19L60.0 19z" fill="#8a5a34"/><path d="M69.9 12.5L79.9 12.5L81.1 19L70.5 19z" fill="#e9d3a4"/><path d="M79.9 12.5L89.8 12.5L91.6 19L81.1 19z" fill="#8a5a34"/><path d="M89.8 12.5L99.8 12.5L102.1 19L91.6 19z" fill="#e9d3a4"/><path d="M17.9 19L28.4 19L26.7 25.5L15.5 25.5z" fill="#e9d3a4"/><path d="M28.4 19L38.9 19L37.8 25.5L26.7 25.5z" fill="#8a5a34"/><path d="M38.9 19L49.5 19L48.9 25.5L37.8 25.5z" fill="#e9d3a4"/><path d="M49.5 19L60.0 19L60.0 25.5L48.9 25.5z" fill="#8a5a34"/><path d="M60.0 19L70.5 19L71.1 25.5L60.0 25.5z" fill="#e9d3a4"/><path d="M70.5 19L81.1 19L82.2 25.5L71.1 25.5z" fill="#8a5a34"/><path d="M81.1 19L91.6 19L93.3 25.5L82.2 25.5z" fill="#e9d3a4"/><path d="M91.6 19L102.1 19L104.5 25.5L93.3 25.5z" fill="#8a5a34"/><path d="M15.5 25.5L26.7 25.5L24.9 32L13.2 32z" fill="#8a5a34"/><path d="M26.7 25.5L37.8 25.5L36.6 32L24.9 32z" fill="#e9d3a4"/><path d="M37.8 25.5L48.9 25.5L48.3 32L36.6 32z" fill="#8a5a34"/><path d="M48.9 25.5L60.0 25.5L60.0 32L48.3 32z" fill="#e9d3a4"/><path d="M60.0 25.5L71.1 25.5L71.7 32L60.0 32z" fill="#8a5a34"/><path d="M71.1 25.5L82.2 25.5L83.4 32L71.7 32z" fill="#e9d3a4"/><path d="M82.2 25.5L93.3 25.5L95.1 32L83.4 32z" fill="#8a5a34"/><path d="M93.3 25.5L104.5 25.5L106.8 32L95.1 32z" fill="#e9d3a4"/><rect x="4" y="34" width="112" height="58" rx="5" fill="#2a2a30" stroke="#111"/><rect x="12" y="42" width="62" height="24" rx="2" fill="#1a0406" stroke="#000"/><text x="43" y="60" font-size="17" font-family="monospace" font-weight="700" fill="#ff3b30" text-anchor="middle">E2E4</text><rect x="12" y="74" width="9" height="9" rx="2" fill="#d9d3c5"/><rect x="24.5" y="74" width="9" height="9" rx="2" fill="#d9d3c5"/><rect x="37" y="74" width="9" height="9" rx="2" fill="#d9d3c5"/><rect x="49.5" y="74" width="9" height="9" rx="2" fill="#d9d3c5"/><rect x="62" y="74" width="9" height="9" rx="2" fill="#d9d3c5"/><rect x="74.5" y="74" width="9" height="9" rx="2" fill="#d9d3c5"/><rect x="87" y="74" width="9" height="9" rx="2" fill="#d9483b"/><rect x="99.5" y="74" width="9" height="9" rx="2" fill="#d9483b"/><rect x="82" y="42" width="26" height="3" fill="#c9a24a"/><path d="M82 51h26M82 56h26M82 61h26" stroke="#111" stroke-width="2.500"/></svg>'],
  record: ['Record player', 76, '<svg viewBox="5 0.25 115 111.75"><defs><linearGradient id="dc-nc" x1="0" x2="1"><stop offset="0" stop-color="#4a230d"/><stop offset="0.3333333333333333" stop-color="#b06a34"/><stop offset="0.6666666666666666" stop-color="#7a4018"/><stop offset="1" stop-color="#3a1a08"/></linearGradient><linearGradient id="dc-nd" x1="0" x2="1"><stop offset="0" stop-color="#8a5a0c"/><stop offset="0.3333333333333333" stop-color="#ffe79a"/><stop offset="0.6666666666666666" stop-color="#c98f24"/><stop offset="1" stop-color="#7a4d0c"/></linearGradient></defs><path d="M52 44Q34 26 6 34 2 8 30 2q34-6 44 16 6 16-10 40l-9-4q4-6-3-10z" fill="url(#dc-nd)" stroke="#7a4d0c"/><ellipse cx="19" cy="19" rx="11" ry="20" transform="rotate(28 19 19)" fill="#5a3a08"/><path d="M58 54q-2 14 8 16l22 2v-5l-18-2q-6-2-4-10z" fill="url(#dc-nd)"/><ellipse cx="66" cy="76" rx="44" ry="7" fill="#111"/><ellipse cx="66" cy="75" rx="30" ry="4.500" fill="none" stroke="#444"/><ellipse cx="66" cy="75" rx="12" ry="2.500" fill="#c93b3b"/><rect x="12" y="82" width="106" height="24" rx="2" fill="url(#dc-nc)" stroke="#2c1206"/><rect x="7" y="104" width="113" height="8" rx="2" fill="url(#dc-nc)"/><path d="M52 88h26v12H52z" fill="none" stroke="#e0b050" stroke-width="1.500"/><circle cx="104" cy="94" r="4" fill="#e0b050"/></svg>'],
  snow: ['Rook snow globe', 69, '<svg viewBox="3 2 76 96"><defs><radialGradient id="dc-ne" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#f4fcff"/><stop offset="0.5" stop-color="#9fd0e6"/><stop offset="1" stop-color="#2f6f94"/></radialGradient><linearGradient id="dc-nf" x1="0" x2="1"><stop offset="0" stop-color="#4a230d"/><stop offset="0.3333333333333333" stop-color="#b06a34"/><stop offset="0.6666666666666666" stop-color="#7a4018"/><stop offset="1" stop-color="#3a1a08"/></linearGradient></defs><circle cx="41" cy="40" r="38" fill="url(#dc-ne)" opacity=".92"/><path d="M8 58q33-14 66 0-9 20-33 20T8 58z" fill="#fff"/><path d="M29 62V34h-4V20h7v5h5v-5h8v5h5v-5h7v14h-4v28z" fill="#5a4a5e" stroke="#33283a"/><path d="M25 20h7M37 20h8M50 20h7" stroke="#fff" stroke-width="4"/><rect x="37" y="42" width="8" height="12" rx="4" fill="#ffd66b"/><g fill="#fff"><circle cx="16" cy="28" r="2"/><circle cx="66" cy="30" r="2.400"/><circle cx="62" cy="48" r="2"/><circle cx="20" cy="46" r="2.200"/><circle cx="40" cy="9" r="2"/><circle cx="24" cy="12" r="1.600"/><circle cx="58" cy="13" r="1.800"/></g><path d="M12 32Q16 14 30 9" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M12 76h58l8 22H4z" fill="url(#dc-nf)" stroke="#2c1206"/></svg>'],
  pumpkin: ['Pumpkin', 55, '<svg viewBox="1 1 88 75"><path d="M42 16q-2-12 8-15l3 5q-5 3-4 10z" fill="#4f7a2c"/><ellipse cx="22" cy="46" rx="21" ry="29" fill="#d9641a"/><ellipse cx="68" cy="46" rx="21" ry="29" fill="#d9641a"/><ellipse cx="34" cy="46" rx="19" ry="30" fill="#ee7a24"/><ellipse cx="56" cy="46" rx="19" ry="30" fill="#ee7a24"/><ellipse cx="45" cy="46" rx="14" ry="30" fill="#f88f35"/><g fill="#ffe27a" stroke="#8a3608" stroke-width="1.500"><path d="M22 42l9-12 8 12zM51 42l8-12 9 12z"/><path d="M18 50q27 12 54 0-6 18-27 18T18 50z"/></g><path d="M34 54h7v6h-7zM50 60h7v6h-7z" fill="#ee7a24"/></svg>'],
  tree: ['Christmas tree', 92, '<svg viewBox="2 0.13 80 127.88"><path d="M36 106h12v14H36z" fill="#6b3517"/><path d="M24 118h36l-4 10H28z" fill="#b3261e"/><path d="M42 10l20 32H22zM42 32l28 38H14zM42 58l40 50H2z" fill="#2c7a45"/><path d="M42 10l20 32H46zM42 32l28 38H50zM42 58l40 50H54z" fill="#1f5c33"/><path d="M26 41q16 9 30-3M20 68q24 10 42-6M12 97q34 12 58-6" stroke="#f0cb70" stroke-width="2.500" fill="none"/><path d="M42 0l3.500 7 7.500 1-5.500 5.500L49 21l-7-4-7 4 1.500-7.500L31 8l7.500-1z" fill="#ffd95c"/><g><circle cx="34" cy="55" r="4" fill="#e0483b"/><circle cx="52" cy="53" r="4" fill="#5aa9e6"/><circle cx="28" cy="84" r="4.500" fill="#5aa9e6"/><circle cx="48" cy="80" r="4.500" fill="#f2b632"/><circle cx="62" cy="98" r="4.500" fill="#e0483b"/><circle cx="22" cy="104" r="4" fill="#f2b632"/></g></svg>']
};
const decorS = () => { const d = S.settings.decor; return d && typeof d === 'object' ? d : {}; }; // which -> place, counted from 0
const decorOn = () => Object.keys(decorS()).filter(k => DECOR[k]).sort((a, b) => decorS()[a] - decorS()[b]);
const decorArt = k => `<span class="orn-i" style="--oh:${DECOR[k][1]}%">${DECOR[k][2].replace('<svg ', '<svg aria-hidden="true" ')}</span>`;
const decorX = k => { const x = S.settings.decorX; return (x && typeof x === 'object' && +x[k]) || 0; };
function decorXSave(k, x) { const o = Object.assign({}, S.settings.decorX); if (x) o[k] = Math.round(x * 1000) / 1000; else delete o[k]; S.settings.decorX = Object.keys(o).length ? o : null; }
const ornW = (k, h) => { const v = DECOR[k][2].match(/viewBox="([^"]+)"/)[1].split(' '); return h * DECOR[k][1] / 100 * v[2] / v[3]; };
const boxIn = (el, bc) => { let x = 0, y = 0, e = el; while (e && e !== bc) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
/* Stand the decorations in the room they have: between the things beside them, or up to the end of the wood.
   cells = the places in order, [{ s: box, items: [{ k, off }] }], no items for a book. Sets off (from the middle) and sc (size). */
function ornFit(cells, add, wood) {
  let end = 0;
  cells.forEach((c, i) => {
    const near = q => q && q.s.y === c.s.y, mid = c.s.x + c.s.w / 2, next = cells[i + 1] || (add && { s: add, items: [] });
    if (!near(cells[i - 1])) end = wood.x + 5;
    if (!c.items.length) { end = c.s.x + c.s.w + 3; return; }
    const R = !near(next) ? wood.x + wood.w - 5 : !next.items.length ? next.s.x - 3
      : Math.max(next.s.x, Math.min(...next.items.map(q => next.s.x + next.s.w / 2 + q.off - ornW(q.k, c.s.h) / 2)) - 3);
    const it = c.items.slice().sort((a, b) => a.off - b.off), w = it.map(q => ornW(q.k, c.s.h)), gap = 4;
    const sc = it.length > 1 ? Math.min(1, (R - end - gap) / (w[0] + w[1])) : 1; // two that don't fit get a little smaller
    let l = end;
    it.forEach((q, j) => {
      const me = w[j] * sc, rest = j + 1 < it.length ? w[j + 1] * sc + gap : 0, x = clamp(mid + q.off, l + me / 2, Math.max(l + me / 2, R - rest - me / 2));
      q.off = x - mid; q.sc = sc; q.w = me; l = x + me / 2 + gap;
    });
    end = l - gap + 3;
  });
}
const ornCells = bc => { const o = []; $$('[data-book],[data-orn]', bc).forEach(e => { if (e.classList.contains('two')) o[o.length - 1].push(e); else o.push([e]); }); return o; };
const ornOx = e => parseFloat(e.style.getPropertyValue('--ox')) || 0;
function ornPaint(e, q) { const st = e.style; st.setProperty('--ox', q.off.toFixed(1) + 'px'); st.setProperty('--sc', q.sc.toFixed(3)); st.setProperty('--aw', q.w.toFixed(1) + 'px'); st.setProperty('--ah', (DECOR[q.k][1] * q.sc).toFixed(1) + '%'); }
function ornSettle(bc) {
  if (!$('[data-orn]', bc)) return;
  const add = $('#bkAdd', bc), cells = ornCells(bc).map(c => { const s = boxIn(c[0], bc); return { s, items: c.filter(e => e.dataset.orn).map(e => ({ e, k: e.dataset.orn, off: decorX(e.dataset.orn) * s.w })) }; });
  ornFit(cells, add && boxIn(add, bc), boxIn($('.plank', bc), bc));
  cells.forEach(c => c.items.forEach(q => ornPaint(q.e, q)));
}
function decorSave(d) { S.settings.decor = Object.keys(d).length ? d : null; saveSettings(); }
function shelfMix(books, decor) { // both lists in order; decorations at their places (one or two in an array), books in the rest
  const out = [], b = books.slice(), d = [];
  decor.forEach(k => { const at = decorS()[k], l = d[d.length - 1]; if (l && l.at === at && l.length < 2) l.push(k); else d.push(Object.assign([k], { at })); });
  while (b.length || d.length) out.push(d.length && (!b.length || d[0].at <= out.length) ? d.shift() : b.shift());
  return out;
}
function decorAdd(k) { // a new one goes to the end of the first shelf that has none there
  const d = Object.assign({}, decorS()), n = S.books.filter(b => !b.done).length + new Set(Object.values(d)).size, per = shelfPer({ clientWidth: $('#view').clientWidth - 28 }), used = new Set(Object.values(d));
  let at = per - 1; while (used.has(at)) at += per;
  if (at > n) { at = n; while (used.has(at) && at > 0) at--; }
  d[k] = at; decorXSave(k, 0); decorSave(d);
}
function decorOff(k) { const d = Object.assign({}, decorS()); delete d[k]; decorXSave(k, 0); decorSave(d); }
const ornHTML = (k, i) => `<span class="orn${i ? ' two' : ''}" role="button" tabindex="0" data-orn="${k}" aria-label="${DECOR[k][0]}, decoration. ${S.ui.placing ? 'Arrow keys move it, Shift and arrows slide it, Delete takes it off' : 'Arrange your shelf'}">${decorArt(k)}${S.ui.placing ? `<button class="orn-x" type="button" data-ox="${k}" tabindex="-1" aria-label="Take off the ${DECOR[k][0].toLowerCase()}">${icon('close')}</button>` : ''}</span>`;
const decorSub = () => { const n = decorOn().length; return n ? `${n} on your shelf` : 'None yet'; };
function decorSheet() {
  const draw = s => {
    const on = decorOn();
    $$('[data-dc]', s).forEach(b => { const y = on.includes(b.dataset.dc); b.classList.toggle('on', y); b.setAttribute('aria-pressed', String(y)); });
    $('#dcGo', s).disabled = $('#dcNone', s).disabled = !on.length;
    const v = $('#setDecor .mute'); if (v) v.textContent = decorSub();
  };
  const again = () => { if (S.route === 'shelf') layoutShelf(); };
  openSheet(`<h3>Shelf decorations</h3><p class="mute small dc-s">Tap one to put it on your shelf or take it off.</p>
    <div class="dc">${Object.keys(DECOR).map(k => `<button type="button" class="dc-o" data-dc="${k}">${decorArt(k)}<span>${DECOR[k][0]}</span><i>${icon('check')}</i></button>`).join('')}</div>
    <div class="acts dc-acts"><button class="btn" id="dcNone">Clear all</button><button class="btn primary" id="dcGo">${S.ui.placing ? 'Done' : 'Place on shelf'}</button></div>`, s => {
    $$('[data-dc]', s).forEach(b => b.onclick = () => { const k = b.dataset.dc; if (k in decorS()) decorOff(k); else decorAdd(k); draw(s); again(); });
    $('#dcNone', s).onclick = () => { S.settings.decorX = null; decorSave({}); draw(s); again(); };
    $('#dcGo', s).onclick = () => { closeSheet(); if (!S.ui.placing) placeStart(); };
    draw(s);
  });
}
/* arranging: only the bookcase, with a bar above and below it */
function placeStart() {
  S.settings.shelfView = '3d'; S.ui.placing = true; saveSettings();
  if (S.route !== 'shelf') { // the sheet's history entry goes first, however long the phone takes
    let n = 0; const go = () => { if (layersHist() > layersOpen() && n++ < 60) setTimeout(go, 25); else location.hash = '#shelf'; };
    setTimeout(go, 60); return;
  }
  const bc = $('#bookcase'), y = bc ? bc.getBoundingClientRect().top : 0;
  renderShelf(); paintIcons($('#view')); scrollBy(0, $('#bookcase').getBoundingClientRect().top - y);
}
function placeEnd() {
  const y = $('#bookcase').getBoundingClientRect().top; S.ui.placing = false;
  renderShelf(); paintIcons($('#view')); scrollBy(0, $('#bookcase').getBoundingClientRect().top - y);
}
/* Hold a book without a cover picture and let go: design its cover.
   Custom order: hold (touch) or drag (mouse) to lift a book. The others slide aside, and it snaps into the nearest place.
   Books only shift with CSS translate while you drag; the shelf is laid out again once, when you let go. */
function bindShelfDrag(bc, sort) {
  let p = null, d = null, quiet = 0;
  const at = el => boxIn(el, bc);
  const lift = () => {
    if (!p || !bc.isConnected) return drop();
    const els = $$(p.orn ? '[data-book],[data-orn]' : '[data-book]', bc), cells = p.orn && ornCells(bc), from = cells ? cells.findIndex(c => c.includes(p.el)) : els.indexOf(p.el); if (from < 0) return drop();
    const slots = cells ? cells.map(c => at(c[0])) : els.map(at), s = slots[from], r = bc.getBoundingClientRect();
    const ghost = document.createElement('div');
    ghost.className = 'bk-ghost' + (bc.classList.contains('rc') ? ' rc-g' : ''); ghost.style.cssText = `left:${r.left + bc.clientLeft + s.x}px;top:${r.top + bc.clientTop + s.y}px;width:${s.w}px;height:${s.h}px`;
    const c = p.el.cloneNode(true); c.removeAttribute('data-book'); c.removeAttribute('data-orn'); c.tabIndex = -1; ghost.appendChild(c); ghost.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ghost);
    const mark = document.createElement('span'); mark.className = 'bk-slot'; bc.appendChild(mark);
    d = { els, slots, from, to: -1, ghost, mark, x0: p.x0, y0: p.y0, left: r.left, top: r.top, ids: els.map(e => e.dataset.book) };
    if (p.orn) { const add = $('#bkAdd', bc); d.cells = cells; d.home = new Map(els.map(e => [e, at(e)])); d.ox0 = ornOx(p.el); d.addEl = add; d.add = add && at(add); d.geo = d.add ? slots.concat(d.add) : slots; d.wood = at($('.plank', bc)); ghost.classList.add('orn-g'); }
    p.el.classList.add('lifted'); bc.classList.add('dragging');
    place(from); follow(); d.raf = requestAnimationFrame(edge);
    try { navigator.vibrate && navigator.vibrate(12); } catch (e) { /* ignore */ }
  };
  // a decoration goes to place `to`: beside a single one it shares the place, with a pair it swaps; the books fill in
  const around = (cells, from, el, to) => {
    const T = cells[to], orn = c => !!c[0].dataset.orn, fix = {}, pair = to !== from && orn(T) && T.length > 1;
    if (pair && cells[from].length > 1) to = from;
    cells.forEach((c, i) => { if (orn(c)) fix[i] = c.filter(e => e !== el); });
    if (pair && to !== from) { fix[from] = T; fix[to] = []; }
    fix[to] = (fix[to] || []).concat(el);
    const books = cells.filter(c => !orn(c)), at = Object.keys(fix).map(Number).filter(i => fix[i].length).sort((a, b) => a - b), out = [];
    while (books.length || at.length) out.push(at.length && (!books.length || at[0] <= out.length) ? fix[at.shift()] : books.shift());
    return out;
  };
  const placeOrn = to => {
    d.to = to; d.now = around(d.cells, d.from, p.el, to); d.at = d.now.findIndex(c => c.includes(p.el));
    d.now.forEach((c, i) => c.forEach(e => { const h = d.home.get(e), s = d.geo[i] || h; e.style.translate = `${s.x - h.x}px ${s.y - h.y}px`; }));
    if (d.addEl) d.addEl.style.visibility = d.now.length === d.cells.length ? '' : 'hidden'; // it moves once you let go
  };
  const slide = x => { // everything makes way for the one in your hand, x from its first place
    const h = d.slots[d.from], s = d.geo[d.at] || h, same = d.now.length === d.cells.length;
    const cells = d.now.map((c, i) => { const g = d.geo[i] || h; return { s: g, items: c.filter(e => e.dataset.orn).map(e => ({ e, k: e.dataset.orn, off: e === p.el ? d.ox0 + x + h.x - s.x : decorX(e.dataset.orn) * g.w })) }; });
    ornFit(cells, same && d.add, d.wood); d.fit = cells[d.at].items;
    cells.forEach(c => c.items.forEach(q => ornPaint(q.e, q)));
    const me = d.fit.find(q => q.e === p.el), w = me.w + 10; d.off = me.off; d.ghost.firstChild.style.setProperty('--sc', me.sc);
    d.mark.style.cssText = `width:${w}px;height:${s.h + 8}px;transition:none;transform:translate(${s.x + s.w / 2 + me.off - w / 2}px,${s.y - 8}px)`;
  };
  const keep = cells => { const m = {}; cells.forEach((c, i) => c.forEach(e => { if (e.dataset.orn) m[e.dataset.orn] = i; })); decorSave(m); layoutShelf(); };
  const place = to => {
    if (to === d.to) return; d.to = to;
    if (p.orn) { placeOrn(to); return; }
    d.now = d.els.filter((_, i) => i !== d.from); d.now.splice(to, 0, d.els[d.from]);
    d.now.forEach((el, i) => { const home = d.slots[d.els.indexOf(el)], s = d.slots[i]; el.style.translate = `${s.x - home.x}px ${s.y - home.y}px`; });
    const s = d.slots[to]; d.mark.style.cssText = `width:${s.w + 8}px;height:${s.h + 8}px;transform:translate(${s.x - 4}px,${s.y - 8}px)`;
  };
  const follow = () => {
    if (!sort && !p.orn) return;
    const s = d.slots[d.from], dx = p.x - d.x0, dy = p.y - d.y0, r = bc.getBoundingClientRect();
    if (!p.orn) d.ghost.style.transform = `translate(${dx}px,${dy}px)`;
    // the lifted book's centre, measured inside the bookcase (which may have scrolled)
    const cx = d.left + s.x + s.w / 2 + dx - r.left + (p.orn ? d.ox0 : 0), cy = d.top + s.y + s.h / 2 + dy - r.top;
    let best = d.to < 0 ? d.from : d.to, bd = Infinity;
    d.slots.forEach((q, i) => { const k = Math.hypot(q.x + q.w / 2 - cx, (q.y + q.h / 2 - cy) * (p.orn ? 50 : 1)); // a decoration: first the shelf, then the place on it
      if (k < bd) { bd = k; best = i; } });
    place(best);
    if (p.orn) { slide(dx); d.ghost.style.transform = `translate(${dx}px,${r.top - d.top + (d.geo[d.at] || s).y - s.y}px)`; } // it slides along the wood, never in the air
  };
  const edge = () => { // scroll the page when you hold a book near the top or bottom
    if (!d || d.end) return;
    const up = 110 - p.y, dn = p.y - (innerHeight - 130), v = up > 0 ? -Math.min(12, up / 6) : dn > 0 ? Math.min(12, dn / 6) : 0;
    if (v) { const y = scrollY; scrollBy(0, v); if (scrollY !== y) follow(); }
    d.raf = requestAnimationFrame(edge);
  };
  const off = () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', drop); document.removeEventListener('keydown', key, true); };
  const clean = () => { if (!d) return; cancelAnimationFrame(d.raf); d.ghost.remove(); d.mark.remove(); d.els.forEach(e => { e.style.translate = ''; e.classList.remove('lifted'); }); bc.classList.remove('dragging'); const o = d.cells; if (d.addEl) d.addEl.style.visibility = ''; d = null; if (o && bc.isConnected) ornSettle(bc); };
  const drop = () => { if (p) clearTimeout(p.t); p = null; off(); clean(); }; // give up: everything goes back
  const key = e => { if (e.key === 'Escape' && d) { e.stopPropagation(); quiet = Date.now() + 400; drop(); } };
  const move = e => {
    if (!p || e.pointerId !== p.id) return;
    p.x = e.clientX; p.y = e.clientY;
    if (!bc.isConnected) return drop();
    if (d) { if (Math.hypot(p.x - p.x0, p.y - p.y0) > 9) d.moved = true; follow(); return; }
    const far = Math.hypot(p.x - p.x0, p.y - p.y0);
    if (S.ui.placing ? far > 4 : p.touch ? far > 9 : far > 5) { if (!S.ui.placing && (p.touch || !(sort || p.orn))) drop(); else { clearTimeout(p.t); lift(); if (d) { d.moved = true; follow(); } } }
  };
  const up = e => {
    if (!p || e.pointerId !== p.id) return;
    clearTimeout(p.t); off();
    if (!d) { p = null; return; }
    d.end = true; quiet = Date.now() + 500;
    if (!d.moved && p.orn) { p = null; clean(); if (!S.ui.placing) placeStart(); return; }
    if (!d.moved) { const id = p.el.dataset.book, b = S.books.find(x => x.id === id); p = null; clean(); if (b && !b.cover) coverSheet(id); else if (b && !sort) openBookSheet(id); return; }
    if (!sort && !p.orn) { p = null; clean(); return; }
    const s = p.orn ? d.geo[d.at] || d.slots[d.from] : d.slots[d.to], h = d.slots[d.from], r = bc.getBoundingClientRect(), to = d.to, from = d.from, ids = d.ids.slice(), orn = p.orn && p.el.dataset.orn, now = d.now, ox = d.off, fit = d.fit;
    d.ghost.classList.add('snap'); d.ghost.style.transform = `translate(${r.left - d.left + s.x - h.x + (orn ? ox - d.ox0 : 0)}px,${r.top - d.top + s.y - h.y}px)`;
    setTimeout(() => {
      p = null; clean(); if (!bc.isConnected) return;
      if (orn) { fit.forEach(q => decorXSave(q.k, q.off / s.w)); keep(now); return; }
      if (to === from) return;
      ids.splice(to, 0, ids.splice(from, 1)[0]); applyOrder(ids);
    }, 190);
  };
  const applyOrder = ids => { saveShelfOrder(ids); const by = new Map(S.books.map(b => [b.id, b])); layoutShelf(ids.map(id => by.get(id)).filter(Boolean)); };
  bc.addEventListener('pointerdown', e => {
    const orn = e.target.closest('[data-orn]'), el = orn || e.target.closest('[data-book]'); if (!el || p || e.button || S.ui.placing && !orn || e.target.closest('.orn-x')) return;
    const touch = e.pointerType !== 'mouse';
    p = { el, orn: !!orn, id: e.pointerId, touch, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: setTimeout(lift, touch ? (sort || orn ? 240 : 420) : 450) };
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', drop); document.addEventListener('keydown', key, true);
  });
  bc.addEventListener('touchmove', e => { if (d) e.preventDefault(); }, { passive: false });
  bc.addEventListener('contextmenu', e => e.preventDefault());
  bc.addEventListener('dragstart', e => e.preventDefault());
  bc.addEventListener('click', e => { if (d || Date.now() < quiet) { e.stopPropagation(); e.preventDefault(); } }, true);
  bc.addEventListener('keydown', e => { // with a keyboard: arrows move the focused decoration, Delete takes it off
    const el = e.target.closest('[data-orn]'); if (!el || d) return;
    const k = el.dataset.orn, step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0, find = () => { const n = $(`#bookcase [data-orn="${k}"]`); if (n) n.focus(); };
    if ((e.key === 'Enter' || e.key === ' ') && !S.ui.placing) { e.preventDefault(); placeStart(); find(); }
    else if (S.ui.placing && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); decorOff(k); layoutShelf(); }
    else if (step && e.shiftKey) { e.preventDefault(); const w = el.offsetWidth; decorXSave(k, (ornOx(el) + step * 6) / w); saveSettings(); ornSettle(bc); decorXSave(k, ornOx(el) / w); saveSettings(); }
    else if (step) { e.preventDefault(); const cells = ornCells(bc), i = cells.findIndex(c => c.includes(el)), j = i + step; if (j >= 0 && j < cells.length) { keep(around(cells, i, el, j)); find(); } }
  });
  if (sort) bc.addEventListener('keydown', e => { // with a keyboard: left and right arrows move the focused book
    const el = e.target.closest('[data-book]'), k = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (!el || !k || d) return;
    const ids = $$('[data-book]', bc).map(x => x.dataset.book), i = ids.indexOf(el.dataset.book), j = i + k; e.preventDefault(); if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]]; applyOrder(ids); $$('[data-book]', bc)[j].focus();
  });
}
function bindDrop(z) {
  if (!z) return;
  z.addEventListener('dragover', e => { e.preventDefault(); z.classList.add('over'); });
  z.addEventListener('dragleave', () => z.classList.remove('over'));
  z.addEventListener('drop', e => { e.preventDefault(); z.classList.remove('over'); if (e.dataTransfer.files.length) importFiles([...e.dataTransfer.files]); });
}

/* ---------------- importing ---------------- */
const extOf = n => (String(n).match(/\.([a-z0-9]+)$/i) || [, ''])[1].toLowerCase();
function kindOf(name, type) {
  const e = extOf(name);
  if (e === 'pdf' || type === 'application/pdf') return 'pdf';
  if (e === 'epub' || type === 'application/epub+zip') return 'epub';
  if (['txt', 'text'].includes(e) || type === 'text/plain') return 'txt';
  if (['html', 'htm', 'xhtml'].includes(e)) return 'html';
  if (['md', 'markdown'].includes(e)) return 'md';
  if (e === 'docx') return 'docx';
  if (e === 'cbz') return 'cbz';
  if (e === 'pgn') return 'pgn';
  return 'other';
}
const titleFromName = n => n.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
async function importFiles(files, target) {
  let added = 0, games = 0;
  for (const f of files) {
    const kind = kindOf(f.name, f.type);
    if (kind === 'pgn' && !target) { games += await importPgnText(await f.text(), f.name, true); continue; }
    toast(`Adding ${f.name}…`);
    const fileId = uid();
    const ok = await DB.put('files', { id: fileId, blob: f, name: f.name, type: f.type });
    if (!ok && DB.ok) continue;
    let meta = {};
    try { meta = await readMeta(f, kind); } catch (e) { meta = {}; }
    let b = target ? S.books.find(x => x.id === target) : null;
    const guess = meta.title && meta.title.length > 3 ? meta.title : titleFromName(f.name);
    const rec = matchRec(`${f.name} ${meta.title || ''} ${meta.author || ''}`);
    if (!b && rec) { const ex = shelfFor(rec.key); if (ex && !ex.fileId) b = ex; }
    if (b) {
      if (b.fileId && b.fileId !== fileId) { await DB.del('files', b.fileId); DB.del('kv', 'txt:' + b.fileId); DB.del('kv', 'len:' + b.fileId); }
      Object.assign(b, { fileId, fileName: f.name, format: kind, size: f.size, cover: meta.cover || b.cover, total: meta.total || 0, pos: null });
    } else {
      b = newBook({ title: rec ? rec.title : guess, author: rec ? rec.author : (meta.author || ''), category: rec ? rec.cat : 'other', recKey: rec ? rec.key : null, fileId, fileName: f.name, format: kind, size: f.size, cover: meta.cover || null, total: meta.total || 0 });
      S.books.push(b);
    }
    await saveBook(b); added++;
  }
  try { if (added && navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }
  if (added) toast(added === 1 ? 'Book added to your shelf' : `${added} books added to your shelf`);
  else if (games) toast(`${games} game${games > 1 ? 's' : ''} imported to Games`);
  rerender();
}
async function imgToThumb(src, w = 220) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = w; c.height = Math.round(img.naturalHeight / img.naturalWidth * w) || Math.round(w * 1.45);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.78);
}
async function readMeta(f, kind) {
  if (kind === 'pdf') {
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await f.arrayBuffer()), isEvalSupported: false }).promise;
    const out = { total: pdf.numPages };
    try { const m = await pdf.getMetadata(); const t = m && m.info && m.info.Title; if (t && !/^(untitled|microsoft|document|\s*)$/i.test(t) && !/\.(docx?|pdf|indd)$/i.test(t)) out.title = t.trim(); if (m && m.info && m.info.Author) out.author = m.info.Author.trim(); } catch (e) { /* ignore */ }
    try {
      const p = await pdf.getPage(1); const vp = p.getViewport({ scale: 1 }); const sc = 220 / vp.width;
      const c = document.createElement('canvas'); const v2 = p.getViewport({ scale: sc });
      c.width = Math.round(v2.width); c.height = Math.round(v2.height);
      await p.render({ canvasContext: c.getContext('2d'), viewport: v2 }).promise;
      out.cover = c.toDataURL('image/jpeg', 0.78);
    } catch (e) { /* ignore */ }
    pdf.destroy();
    return out;
  }
  if (kind === 'epub') {
    const ep = await Epub.open(f);
    const out = { title: ep.title, author: ep.author, total: ep.spine.length };
    if (ep.coverPath) { try { const u = URL.createObjectURL(await ep.zip.file(ep.coverPath).async('blob')); out.cover = await imgToThumb(u); URL.revokeObjectURL(u); } catch (e) { /* ignore */ } }
    return out;
  }
  if (kind === 'cbz') {
    const z = await JSZip.loadAsync(f);
    const imgs = Object.keys(z.files).filter(n => /\.(jpe?g|png|gif|webp)$/i.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const out = { total: imgs.length };
    if (imgs[0]) { try { const u = URL.createObjectURL(await z.file(imgs[0]).async('blob')); out.cover = await imgToThumb(u); URL.revokeObjectURL(u); } catch (e) { /* ignore */ } }
    return out;
  }
  return {};
}

/* ---------------- EPUB parsing ---------------- */
const Epub = {
  async open(blob) {
    const zip = await JSZip.loadAsync(blob);
    const read = async p => { const f = zip.file(p) || zip.file(decodeURIComponent(p)); return f ? f.async('string') : null; };
    const xml = s => new DOMParser().parseFromString(s, 'application/xml');
    const cont = xml(await read('META-INF/container.xml'));
    const opfPath = cont.querySelector('rootfile').getAttribute('full-path');
    const base = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
    const opf = xml(await read(opfPath));
    const man = {};
    $$('manifest > item', opf).forEach(it => { man[it.getAttribute('id')] = { href: base + it.getAttribute('href'), type: it.getAttribute('media-type'), props: it.getAttribute('properties') || '' }; });
    const spine = $$('spine > itemref', opf).map(r => man[r.getAttribute('idref')]).filter(Boolean).map(m => resolvePath(m.href, ''));
    const by = tag => { const el = opf.getElementsByTagNameNS('*', tag)[0]; return el ? el.textContent.trim() : ''; };
    let coverPath = null;
    const cov = Object.values(man).find(m => /cover-image/.test(m.props));
    if (cov) coverPath = cov.href;
    else { const mc = $$('metadata > meta', opf).find(m => m.getAttribute('name') === 'cover'); if (mc && man[mc.getAttribute('content')]) coverPath = man[mc.getAttribute('content')].href; }
    // table of contents
    const toc = [];
    try {
      const nav = Object.values(man).find(m => /\bnav\b/.test(m.props));
      const ncxId = (opf.querySelector('spine') || { getAttribute: () => null }).getAttribute('toc');
      if (nav) {
        const d = new DOMParser().parseFromString(await read(nav.href), 'application/xhtml+xml');
        const navEl = d.querySelector('nav') || d;
        $$('a[href]', navEl).forEach(a => toc.push({ label: a.textContent.trim(), href: resolvePath(a.getAttribute('href'), nav.href) }));
      } else if (ncxId && man[ncxId]) {
        const d = xml(await read(man[ncxId].href));
        $$('navPoint', d).forEach(np => { const t = np.querySelector('text'), c = np.querySelector('content'); if (t && c) toc.push({ label: t.textContent.trim(), href: resolvePath(c.getAttribute('src'), man[ncxId].href) }); });
      }
    } catch (e) { /* ignore */ }
    return { zip, spine, title: by('title'), author: by('creator'), coverPath: coverPath ? resolvePath(coverPath, '') : null, toc: toc.filter(t => t.label), lang: by('language') };
  }
};
function resolvePath(href, from) {
  if (/^[a-z]+:/i.test(href)) return href;
  const [p, frag] = href.split('#');
  const parts = (from.includes('/') ? from.slice(0, from.lastIndexOf('/') + 1) : '').split('/').filter(Boolean);
  for (const seg of decodeURIComponent(p).split('/')) { if (seg === '..') parts.pop(); else if (seg && seg !== '.') parts.push(seg); }
  return parts.join('/') + (frag ? '#' + frag : '');
}
const ALLOWED_TAGS = new Set(['p', 'div', 'span', 'section', 'article', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'b', 'strong', 'i', 'em', 'u', 'sup', 'sub', 'small', 'br', 'hr', 'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'img', 'a', 'figure', 'figcaption', 'dl', 'dt', 'dd', 'center', 'font', 'body', 'svg', 'image', 'g']);
function sanitizeInto(srcRoot, dst, resolveImg, onLink) {
  const walk = (node, out) => {
    for (const ch of [...node.childNodes]) {
      if (ch.nodeType === 3) { out.appendChild(document.createTextNode(ch.nodeValue)); continue; }
      if (ch.nodeType !== 1) continue;
      const tag = ch.localName.toLowerCase();
      if (['script', 'style', 'iframe', 'object', 'embed', 'link', 'meta', 'form', 'input', 'button', 'audio', 'video', 'head', 'title'].includes(tag)) continue;
      if (!ALLOWED_TAGS.has(tag)) { walk(ch, out); continue; }
      if (tag === 'svg' || tag === 'g') { walk(ch, out); continue; }
      const el = document.createElement(tag === 'image' ? 'img' : tag === 'body' ? 'div' : tag === 'font' ? 'span' : tag);
      if (tag === 'img' || tag === 'image') {
        const src = ch.getAttribute('src') || ch.getAttribute('xlink:href') || ch.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || ch.getAttribute('href');
        el.alt = ch.getAttribute('alt') || '';
        if (src) resolveImg(src, el);
        out.appendChild(el); continue;
      }
      if (tag === 'a') {
        const href = ch.getAttribute('href') || '';
        if (/^https?:/i.test(href)) { el.href = href; el.target = '_blank'; el.rel = 'noopener'; }
        else if (href) { el.href = '#'; el.dataset.ilink = href; }
      }
      const id = ch.getAttribute('id'); if (id) el.dataset.anchor = id;
      if (tag === 'td' || tag === 'th') { const cs = ch.getAttribute('colspan'); if (cs) el.colSpan = +cs || 1; }
      walk(ch, el);
      out.appendChild(el);
    }
  };
  walk(srcRoot, dst);
}

/* ---------------- READER ---------------- */
const R = { book: null, kind: null, pdf: null, page: 1, total: 1, zoom: 1, spine: [], ch: 0, pages: [], urls: [], found: [], board: null, boardOpen: false, token: 0, epub: null, toc: [], text: '' };
async function openReader(id, opts = {}) {
  const b = S.books.find(x => x.id === id); if (!b) return;
  if (!b.fileId) { toast('Attach the book file to read it here'); openBookSheet(id); return; }
  const f = await DB.get('files', b.fileId);
  if (!f) { toast('The file for this book is missing. Attach it again.'); openBookSheet(id); return; }
  closeSheet();
  if (!$('#reader').hidden) saveBoardToBook();
  cleanupReader();
  R.board = null; $('#rdBoard').innerHTML = '';
  Object.assign(R, { book: b, kind: kindOf(f.name, f.type), page: 1, total: 1, zoom: b.pz || 1, ch: 0, pages: [], found: [], token: R.token + 1, sp: 0, sn: 1, at: null, ret: null, cum: null, tix: null, tn: null, tl: 0, toc: [], busy: false, text: '' });
  b.lastOpened = Date.now(); saveBook(b);
  $('#reader').hidden = false; lockScroll();
  $('#rdTitle').textContent = b.title; $('#rdPos').textContent = 'Opening…';
  $('#rdContent').classList.remove('flowing'); $('#rdTtsBtn').hidden = !ttsCan(); rdClean(false); rdLook(); retDraw(); markDraw(); updateBottom();
  $('#rdContent').innerHTML = '<p class="pdf-msg">Opening book…</p>';
  $('#rdGames').innerHTML = '';
  setBoardOpen(!!opts.game || R.boardOpen);
  try {
    const blob = f.blob;
    const pos = opts.pos || b.pos || {};
    if (R.kind === 'pdf') {
      $('#rdContent').innerHTML = '<p class="pdf-msg">Loading PDF…</p>';
      const task = pdfjsLib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false });
      task.onProgress = p => { if (p.total) $('#rdPos').textContent = `Loading ${Math.round(p.loaded / p.total * 100)}%`; };
      R.pdf = await task.promise;
      R.total = R.pdf.numPages; b.total = R.total;
      try { R.toc = await pdfToc(R.pdf); } catch (e) { R.toc = []; }
      await goPage(pos.page || 1, 'open');
    } else if (R.kind === 'epub') {
      R.epub = await Epub.open(blob);
      R.spine = R.epub.spine; R.total = R.spine.length; b.total = R.total; R.toc = R.epub.toc;
      await weigh(b);
      await goUnit(pos.ch || 0, pos, 'open');
    } else if (R.kind === 'cbz') {
      const z = await JSZip.loadAsync(blob);
      R.zipImgs = { zip: z, names: Object.keys(z.files).filter(n => /\.(jpe?g|png|gif|webp)$/i.test(n)).sort((a, c) => a.localeCompare(c, undefined, { numeric: true })) };
      R.total = R.zipImgs.names.length; b.total = R.total; R.toc = [];
      await goPage(pos.page || 1, 'open');
    } else if (['txt', 'pgn', 'docx', 'md'].includes(R.kind)) {
      let text = R.kind === 'docx' ? await docxText(blob) : await blob.text();
      R.pages = paginate(text); R.total = R.pages.length; b.total = R.total; R.toc = [];
      R.kind = 'text'; await weigh(b);
      await goUnit((pos.page || 1) - 1, pos, 'open');
    } else if (R.kind === 'html') {
      R.htmlDoc = await blob.text(); R.total = 1; b.total = 1; R.toc = []; R.spine = ['__single']; await weigh(b);
      await goUnit(0, pos, 'open');
    } else {
      R.total = 1; R.toc = [];
      $('#rdContent').innerHTML = `<div class="unsupported"><b>This file type can't be shown in the browser</b>${esc(b.fileName || '')} (${esc(extOf(b.fileName || '').toUpperCase() || 'unknown')}) is stored on your shelf. You can still track progress with your bookmark and use the board below to play through games from the paper or e-reader copy.
        <div class="row wrap" style="justify-content:center;margin-top:16px"><button class="btn primary" id="unsBoard">${icon('board')} Open board</button><button class="btn" id="unsMark">${icon('edit')} Set bookmark</button></div>
        <p class="small" style="margin-top:14px">Tip: convert MOBI or AZW3 books to EPUB (for example with Calibre) to read them here.</p></div>`;
      $('#unsBoard').onclick = () => setBoardOpen(true);
      $('#unsMark').onclick = () => openBookSheet(b.id);
      $('#rdPos').textContent = extOf(b.fileName || '').toUpperCase();
      updateBottom();
    }
    saveBook(b);
    if ((isPaged() || isFlow()) && !S.settings.rdHint) { S.settings.rdHint = 1; saveSettings(); toast('Tap the sides or swipe to turn the page. Tap the middle for the menu.'); }
    if (opts.game) loadIntoPanel(opts.game);
    if (opts.seek) setTimeout(() => seekText(opts.seek), 150);
  } catch (e) {
    console.error(e);
    $('#rdContent').innerHTML = `<div class="unsupported"><b>This book could not be opened</b>The file may be damaged or protected. ${esc(e && e.message || '')}</div>`;
    $('#rdPos').textContent = '';
  }
}
function cleanupReader() {
  R.urls.forEach(u => URL.revokeObjectURL(u)); R.urls = [];
  if (R.pdf) { try { R.pdf.destroy(); } catch (e) { /* ignore */ } R.pdf = null; }
  R.epub = null; R.zipImgs = null; R.htmlDoc = null;
}
function closeReader() {
  ttsStop(); clearTimeout(tapT);
  rdEngStop();
  saveBoardToBook(); hideHlBar();
  $('#reader').hidden = true; R.token++; cleanupReader(); R.book = null; lockScroll(); rerender();
}
async function pdfToc(pdf) {
  const ol = await pdf.getOutline(); if (!ol) return [];
  const out = [];
  const walk = async (items, depth) => {
    for (const it of items) {
      if (out.length > 300) return;
      let page = null;
      try {
        let dest = it.dest; if (typeof dest === 'string') dest = await pdf.getDestination(dest);
        if (dest && dest[0]) page = (await pdf.getPageIndex(dest[0])) + 1;
      } catch (e) { /* ignore */ }
      if (page) out.push({ label: (depth ? ' '.repeat(depth) : '') + it.title, page });
      if (it.items && it.items.length && depth < 2) await walk(it.items, depth + 1);
    }
  };
  await walk(ol, 0);
  return out;
}
function paginate(text) {
  text = text.replace(/\r/g, '');
  const paras = text.split(/\n{2,}/);
  const pages = []; let cur = '';
  for (const p of paras) {
    if (cur.length + p.length > 3500 && cur) { pages.push(cur); cur = ''; }
    if (p.length > 5000) { for (let i = 0; i < p.length; i += 3500) pages.push(p.slice(i, i + 3500)); continue; }
    cur += (cur ? '\n\n' : '') + p;
  }
  if (cur || !pages.length) pages.push(cur);
  return pages;
}
async function docxText(blob) {
  const z = await JSZip.loadAsync(blob);
  const x = await z.file('word/document.xml').async('string');
  const d = new DOMParser().parseFromString(x, 'application/xml');
  return $$('*', d).filter(n => n.localName === 'p').map(p => [...p.getElementsByTagNameNS('*', 't')].map(t => t.textContent).join('')).join('\n\n');
}
const isPaged = () => R.kind === 'pdf' || R.kind === 'cbz';          // fixed pages: one page of the file at a time
const isFlow = () => R.kind === 'epub' || R.kind === 'html' || R.kind === 'text'; // running text, laid out in pages that fit the screen
/* Running text is laid out in columns as wide as the screen, and one column is one page. R.sp is the page on screen, R.sn how many this
   part of the book has. Your place is kept as the first letter on the page (R.at.off), so it survives another text size, font or screen;
   `plus` counts pages from there when a page holds only pictures. */
const RD_DEF = { pg: 'theme', size: 100, font: 'serif', lh: 1.65, br: 100 };
const rdS = () => Object.assign({}, RD_DEF, S.settings.paper ? { pg: 'paper' } : null, S.settings.rd);
const RD_FONT = { serif: 'Literata,Georgia,"Iowan Old Style",serif', sans: 'Figtree,system-ui,sans-serif', book: '"Young Serif",Georgia,serif' };
const RD_PAGES = [['theme', 'Theme'], ['white', 'White'], ['paper', 'Paper'], ['sepia', 'Sepia'], ['black', 'Black']];
const units = () => R.kind === 'text' ? R.pages.length : R.spine.length;
const unitNow = () => R.kind === 'text' ? R.page - 1 : R.ch;
function rdLook() { // colours, letters and brightness from the Aa menu
  const o = rdS(), box = $('#rdContent'), d = $('.doc', box);
  for (const [k] of RD_PAGES) box.classList.toggle('pg-' + k, k === o.pg);
  box.classList.toggle('paper', ['white', 'paper', 'sepia'].includes(o.pg)); $('#reader').dataset.pg = o.pg;
  $('#rdDim').style.opacity = (100 - o.br) / 100 * .85;
  if (d) { d.style.fontSize = 18 * o.size / 100 + 'px'; d.style.lineHeight = o.lh; d.style.fontFamily = RD_FONT[o.font] || RD_FONT.serif; }
}
function rdClean(on) { // hide the bars while reading
  const el = $('#reader'); if (el.classList.contains('clean') === on) return;
  el.classList.toggle('clean', on); if (R.boardOpen) fbPlace();
}
const rdDoc = () => $('#rdContent .doc');
function flowLay() {
  const box = $('#rdContent'), d = rdDoc(); if (!d || !isFlow()) return;
  const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
  const pad = Math.max(20, Math.round((W - 700) / 2)), st = d.style; $$('.rd-sp', box).forEach(x => x.remove());
  R.W = W; st.width = W + 'px'; st.height = H + 'px'; st.padding = `16px ${pad}px 8px`; st.columnWidth = W - 2 * pad + 'px'; st.columnGap = 2 * pad + 'px'; st.setProperty('--ph', H - 48 + 'px');
  const cw = W - 2 * pad; $$('table', d).forEach(t => { t.style.zoom = ''; const x = t.offsetWidth; if (x > cw + 1) t.style.zoom = Math.max(.45, cw / x); }); // a wide table is made to fit
  R.sn = Math.max(1, Math.ceil((d.scrollWidth - pad - 2) / W));
  const sp = document.createElement('i'); sp.className = 'rd-sp'; sp.style.left = R.sn * W - 1 + 'px'; box.appendChild(sp); // room for the last page
  R.tn = null;
}
function flowText() { // the text pieces of this part with where each one starts
  if (!R.tn) { let n = 0; const d = rdDoc(); R.tn = d ? textNodesOf(d).map(t => { const o = { t, s: n }; n += t.data.length; return o; }) : []; R.tl = n; }
  return R.tn;
}
function nodeAt(off) { const a = flowText(); let lo = 0, hi = a.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (a[m].s <= off) lo = m; else hi = m - 1; } return lo; }
const xPage = r => clamp(Math.floor((r.left - rdDoc().getBoundingClientRect().left + 1) / R.W), 0, R.sn - 1);
function pageOf(off) { // the page a letter is on
  const a = flowText(); if (!a.length) return 0;
  const g = document.createRange();
  for (let i = nodeAt(clamp(off, 0, Math.max(0, R.tl - 1))), j = Math.max(0, off - a[i].s); i < a.length; i++, j = 0) {
    const s = a[i].t.data; for (; j < s.length; j++) { if (/\s/.test(s[j])) continue; g.setStart(a[i].t, j); g.setEnd(a[i].t, j + 1); const r = g.getClientRects()[0]; if (r) return xPage(r); break; }
  }
  return R.sn - 1;
}
function firstOff(pg) { // the first letter on a page, or the first one after it
  flowText(); let lo = 0, hi = R.tl; while (lo < hi) { const m = (lo + hi) >> 1; if (pageOf(m) >= pg) hi = m; else lo = m + 1; }
  return lo;
}
const elPage = el => xPage(el.getClientRects()[0] || el.getBoundingClientRect());
function anchorNow() { // where you are, as the book and its notes keep it
  if (!isFlow()) return { page: R.page };
  const off = firstOff(R.sp), at = off < R.tl ? pageOf(off) : -1, u = R.kind === 'text' ? { page: R.page } : { ch: R.ch };
  const a = at >= 0 ? { off, plus: R.sp - at } : { off: Math.max(0, R.tl - 1), plus: R.sp - (R.tl ? pageOf(R.tl - 1) : 0) };
  return Object.assign(u, a, { frac: R.sn > 1 ? Math.round(R.sp / (R.sn - 1) * 1e4) / 1e4 : 0 });
}
function show(sp) { R.sp = clamp(sp, 0, R.sn - 1); const box = $('#rdContent'); box.scrollLeft = R.sp * R.W; box.scrollTop = 0; }
function reflow() { // the letters, the screen or a picture changed: lay out again and stay on the same words
  if (!isFlow() || !rdDoc() || $('#reader').hidden) return;
  const a = R.at; flowLay(); show(a && a.off != null ? pageOf(a.off) + (a.plus || 0) : R.sp); updateBottom();
}
const slide = d => { const el = $('#rdContent').firstElementChild; if (el && el.animate && !matchMedia('(prefers-reduced-motion:reduce)').matches) el.animate([{ transform: `translateX(${d * 100 * (isFlow() ? 1 / R.sn : .3)}%)`, opacity: isFlow() ? 1 : .4 }, { transform: 'none', opacity: 1 }], { duration: 170, easing: 'ease-out' }); };
/* how: 'open' (your place, as saved), 'turn' (you read on, so your progress moves), 'jump' (contents, slider, a note: the place moves, progress waits
   until you turn a page there), 'link' (a link in the text: your place stays where it was until you have read on for three pages) */
function settle(how) {
  const b = R.book; if (!b) return;
  const was = R.at; R.at = how === 'open' && R.open || anchorNow(); R.open = null; // a saved place stays exactly as it was saved
  if ((how === 'jump' || how === 'link') && was) { if (!R.ret || R.ret.n) R.ret = { at: was, n: 0 }; R.ret.n = 0; R.ret.hold = how === 'link'; }
  if (how === 'turn' && R.ret && ++R.ret.n >= 3) R.ret = null;
  if (!(R.ret && R.ret.hold)) {
    b.pos = Object.assign({}, R.at);
    if (how === 'turn' || (how === 'open' && R.total <= 1 && isPaged())) setProgress(b, pctNow());
    saveBook(b);
  }
  R.tIn = Date.now(); updateBottom(); drawEnd(); retDraw(); markDraw();
  if (TTS.on && !TTS.auto) ttsFrom();
}
/* ----- real progress and time left: every part of the book counts for as much text as it has ----- */
async function weigh(b) {
  if (R.kind === 'text') R.w = R.pages.map(p => p.length + 40);
  else if (R.kind === 'html') R.w = [Math.max(1, R.htmlDoc.replace(/<[^>]+>/g, '').length)];
  else {
    const key = 'len:' + b.fileId, hit = await DB.get('kv', key);
    if (hit && hit.length === R.spine.length) R.w = hit;
    else {
      R.w = await Promise.all(R.spine.map(async p => { const f = R.epub.zip.file(p) || R.epub.zip.file(decodeURIComponent(p)); if (!f) return 40; const s = (await f.async('string')).replace(/<(head|style|script)[\s\S]*?<\/\1>/gi, ''); return 40 + s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').length + 250 * (s.match(/<(img|image)\b/gi) || []).length; }));
      DB.put('kv', R.w, key);
    }
  }
  let n = 0; R.cum = R.w.map(x => (n += x) - x); R.sum = n || 1;
  // bookmarks from before v54 counted every file of an EPUB the same
  if (R.kind === 'epub' && !b.rp) {
    b.rp = 1; const p = b.progress || 0;
    if (p > 0 && !b.done) { const q = b.pos || {}, N = R.spine.length, was = q.ch != null ? (q.ch + (q.frac || 0)) / N * 100 : -1, x = Math.min(p / 100 * N, N - 1e-6), i = Math.floor(x); if (Math.abs(was - p) < 1 || p % 1) setProgress(b, (R.cum[i] + (x - i) * R.w[i]) / R.sum * 100, true); }
  }
}
const charsAt = () => { const u = unitNow(), end = R.sp >= R.sn - 1 && u >= units() - 1; return end ? R.sum : R.cum[u] + R.w[u] * R.sp / R.sn; };
const pctNow = () => isPaged() ? (R.total <= 1 ? 100 : R.page / R.total * 100) : R.cum ? charsAt() / R.sum * 100 : 0;
const rdSpeed = () => Object.assign({ c: 900, p: 0, n: 0 }, S.settings.rdSpeed); // letters a minute, seconds a page, how many pages that was measured on
function paced() { // called when you turn a page forward: how long did this one take?
  const s = (Date.now() - (R.tIn || 0)) / 1000, v = rdSpeed(); if (s < 5 || s > 300 || document.hidden || TTS.on) return;
  if (isPaged()) { v.n++; v.p = v.p ? v.p * .85 + s * .15 : s; }
  else { const c = R.w[unitNow()] / R.sn; if (c < 150) return; v.c = clamp(v.c * .85 + c / s * 60 * .15, 150, 3000); }
  S.settings.rdSpeed = v; saveSettings();
}
const mins = m => m < 1 ? '1 min' : m < 90 ? `${Math.round(m)} min` : `${Math.round(m / 60)} h`;
function tocHere() { // the contents entry you are in, and the next one
  if (R.kind !== 'epub') return {};
  if (!R.tix) R.tix = (R.toc || []).map(t => { const [p, frag] = t.href.split('#'); return { label: t.label, i: R.spine.indexOf(p), frag }; }).filter(t => t.i >= 0);
  const at = t => { if (t.i !== R.ch) return t.i < R.ch ? -1 : 1e9; const el = t.frag && $(`[data-anchor="${CSS.escape(t.frag)}"]`, rdDoc()); return el ? elPage(el) : 0; };
  let cur = null, next = null; for (const t of R.tix) { const p = at(t); if (p <= R.sp) { if (!cur || t.i >= cur.i) { cur = t; next = null; } } else if (!next) next = { t, p }; }
  return { cur, next };
}
function timeLeft() { // {chap, book} in minutes, or null while it is not known
  const v = rdSpeed();
  if (isPaged()) return { book: v.n >= 3 ? (R.total - R.page) * v.p / 60 : null };
  if (!R.cum) return {};
  const c = charsAt(), { next } = tocHere(); let to = null;
  if (next) to = next.t.i === R.ch ? R.cum[R.ch] + R.w[R.ch] * next.p / R.sn : R.cum[next.t.i]; else if (R.tix && R.tix.length) to = R.sum;
  return { book: (R.sum - c) / v.c, chap: to != null ? Math.max(0, to - c) / v.c : null };
}
/* ----- turning pages ----- */
function goPage(n, how = 'jump') { return goPage_(n, how).catch(e => { if (R.book) console.warn(e); }); }
async function goPage_(n, how) {
  if (R.kind === 'text') return goUnit((Math.round(n) || 1) - 1, {}, how);
  if (!R.book || (R.kind === 'pdf' && !R.pdf) || (R.kind === 'cbz' && !R.zipImgs)) return;
  n = clamp(Math.round(n) || 1, 1, R.total);
  R.page = n;
  const tok = ++R.token;
  const box = $('#rdContent'), sl = box.scrollLeft;
  if (R.kind === 'pdf') {
    const page = await R.pdf.getPage(n);
    if (tok !== R.token) return;
    const base = page.getViewport({ scale: 1 });
    const cw = Math.max(200, box.clientWidth - 16);
    const scale = cw / base.width * R.zoom;
    const vp = page.getViewport({ scale });
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const c = document.createElement('canvas');
    c.className = 'pdf-page';
    c.width = Math.floor(vp.width * dpr); c.height = Math.floor(vp.height * dpr);
    c.style.width = Math.floor(vp.width) + 'px'; c.style.height = Math.floor(vp.height) + 'px';
    const ctx = c.getContext('2d');
    await page.render({ canvasContext: ctx, viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
    if (tok !== R.token) return;
    const wrap = document.createElement('div'); wrap.className = 'pdf-wrap';
    wrap.style.width = c.style.width; wrap.style.height = c.style.height;
    wrap.appendChild(c);
    box.innerHTML = ''; box.appendChild(wrap); box.scrollTop = 0; box.scrollLeft = sl;
    let text = '';
    const tc = await pdfTextLayer(page, vp, wrap, tok);
    if (tc) text = tc.items.map(i => i.str + (i.hasEOL ? '\n' : ' ')).join('');
    if (tok !== R.token) return;
    onPageText(text);
  } else {
    const name = R.zipImgs.names[n - 1];
    const u = URL.createObjectURL(await R.zipImgs.zip.file(name).async('blob')); R.urls.push(u);
    if (tok !== R.token) return;
    box.innerHTML = `<img class="pdf-page" src="${u}" alt="Page ${n}" style="width:${Math.round(R.zoom * 100)}%;max-width:${R.zoom > 1 ? 'none' : '100%'};height:auto">`;
    box.scrollTop = 0; onPageText('');
  }
  if (tok !== R.token || !R.book) return;
  hideHlBar(); hlApply(); settle(how);
}
// where: {off, plus} (a saved place), {frac} (a place saved before v54), {frag} (an anchor), {end: true}, or {} for the start
function goChapter(i, where = {}, how = 'jump') { return goUnit(i, where, how); }
function goUnit(i, where = {}, how = 'jump') { R.busy = true; return goUnit_(i, where, how).catch(e => { if (R.book) console.warn(e); }).then(() => { R.busy = false; }); }
async function goUnit_(i, where, how) {
  if (!R.book || !isFlow() || (R.kind === 'epub' && !R.epub) || (R.kind === 'html' && R.htmlDoc == null)) return;
  i = clamp(i, 0, units() - 1);
  const tok = ++R.token, box = $('#rdContent'), jobs = [];
  const d = document.createElement('div'); d.className = 'doc flow';
  if (R.kind === 'text') R.pages[i].split(/\n{2,}/).forEach(p => { const el = document.createElement('p'); el.textContent = p; el.style.whiteSpace = 'pre-wrap'; d.appendChild(el); });
  else if (R.kind === 'html') sanitizeInto(new DOMParser().parseFromString(R.htmlDoc, 'text/html').body, d, (src, el) => { if (/^data:image\//.test(src)) el.src = src; }, null);
  else {
    const path = R.spine[i];
    const f = R.epub.zip.file(path) || R.epub.zip.file(decodeURIComponent(path));
    const src = f ? await f.async('string') : '<p>Missing chapter</p>';
    if (tok !== R.token) return;
    let pd = new DOMParser().parseFromString(src, 'application/xhtml+xml');
    if (pd.querySelector('parsererror')) pd = new DOMParser().parseFromString(src, 'text/html');
    sanitizeInto(pd.body || pd.documentElement, d, (s, el) => {
      const zf = R.epub.zip.file(resolvePath(s, path).split('#')[0]); if (!zf) return;
      jobs.push(zf.async('blob').then(bl => new Promise(ok => { const u = URL.createObjectURL(bl); R.urls.push(u); el.onload = el.onerror = ok; el.src = u; })));
    });
  }
  // pictures decide where the pages fall, so wait for them, but not for long
  const all = Promise.all(jobs).catch(() => { /* ignore */ });
  if (jobs.length) { let late = false; await Promise.race([all, new Promise(ok => setTimeout(() => { late = true; ok(); }, 1500))]); if (late) all.then(() => { if (tok === R.token) reflow(); }); }
  if (tok !== R.token || !R.book) return;
  if (R.kind === 'text') R.page = i + 1; else R.ch = i;
  box.innerHTML = ''; box.appendChild(d); box.classList.add('flowing');
  onPageText(d.innerText || d.textContent);
  hideHlBar(); rdLook(); hlApply(); flowLay();
  const el = where.frag && $(`[data-anchor="${CSS.escape(where.frag)}"]`, d);
  R.open = where.off != null ? Object.assign(R.kind === 'text' ? { page: R.page } : { ch: R.ch }, { off: where.off, plus: where.plus || 0, frac: where.frac || 0 }) : null;
  show(where.end ? R.sn - 1 : el ? elPage(el) : where.off != null ? pageOf(where.off) + (where.plus || 0) : where.frac ? Math.round(where.frac * (R.sn - 1)) : 0);
  settle(how);
}
async function turn(d) {
  if (!R.book || R.busy) return;
  if (d > 0) paced();
  rdClean(true); hideHlBar();
  if (isPaged()) { const n = R.page + d; if (n < 1 || n > R.total) return; await goPage(n, 'turn'); slide(d); return; }
  if (!isFlow()) return;
  const sp = R.sp + d, u = unitNow() + d;
  if (sp >= 0 && sp < R.sn) { show(sp); settle('turn'); }
  else if (u >= 0 && u < units()) await goUnit(u, d < 0 ? { end: true } : {}, 'turn');
  else return;
  slide(d);
}
const readerStep = d => turn(d);
function chapStep(d) { // the arrows in the bottom bar: chapters in a book, pages in a PDF
  if (R.kind !== 'epub') { turn(d); return; }
  if (d < 0 && R.sp > 0) goUnit(R.ch, {}, 'jump'); else goUnit(R.ch + d, {}, 'jump');
}
function goLoc(l, how = 'jump') { return l.page != null && isPaged() ? goPage(l.page, how) : goUnit(l.page != null ? l.page - 1 : l.ch || 0, l, how); }
function showEl(el) { if (isFlow()) { show(elPage(el)); settle('jump'); } else el.scrollIntoView({ block: 'center' }); }
function readerZoom(d) { // PDFs and scanned pages: kept with the book
  R.zoom = clamp(Math.round((R.zoom + d) * 100) / 100, 0.6, 3); R.book.pz = R.zoom; saveBook(R.book);
  return goPage(R.page, 'zoom');
}
// "Back to your page" after a jump, and links hidden under pictures
function retDraw(link) {
  const el = $('#rdRet'); clearTimeout(R.lt);
  if (link) { el.innerHTML = `<span>Open the link in this picture</span>${icon('fwd')}`; el.onclick = () => { el.hidden = true; link(); }; el.hidden = false; R.lt = setTimeout(() => retDraw(), 4000); return; }
  el.hidden = !R.ret; if (!R.ret) return;
  el.innerHTML = `${icon('back')}<span>Back to your page</span>`; el.onclick = () => { const at = R.ret.at; R.ret = null; R.at = null; goLoc(at, 'open'); };
}
// at the end of a book: mark it completed, or undo that
function drawEnd() {
  const box = $('#rdContent'), old = $('.rd-end', box), b = R.book;
  const want = b && (isPaged() ? R.page >= R.total : isFlow() && unitNow() >= units() - 1), key = want ? String(!!b.done) : '';
  if (old && old.dataset.k === key) return;
  if (old) old.remove();
  if (want) {
    const d = document.createElement('div'); d.className = 'rd-end'; d.dataset.k = key;
    d.innerHTML = b.done ? '<button class="btn">Mark not completed</button>' : `<button class="btn gold">${icon('check')} Mark completed</button>`;
    d.firstChild.onclick = () => { setDone(b, !b.done); saveBook(b); updateBottom(); drawEnd(); if (b.done) toast('Book Completed!'); };
    (rdDoc() || box).appendChild(d);
  }
  if (isFlow() && (old || want)) reflow();
}
/* ----- taps: the sides turn the page, the middle shows or hides the bars ----- */
let tapT = 0, tapSel = false;
function onContentClick(e) {
  const hm = e.target.closest('mark[data-hl],[data-pn]');
  if (hm && getSelection().isCollapsed) { noteSheet(hm.dataset.hl || hm.dataset.pn); return; }
  if (e.target.closest('button,summary')) return;
  const a = e.target.closest('a'), pic = e.target.closest('img,.pdf-wrap');
  if (a && !a.dataset.ilink) return; // a web address
  const go = a && R.kind === 'epub' ? () => {
    const [p, frag] = resolvePath(a.dataset.ilink, R.spine[R.ch]).split('#'), idx = p ? R.spine.indexOf(p) : R.ch;
    if (idx < 0) return;
    const el = idx === R.ch && frag && $(`[data-anchor="${CSS.escape(frag)}"]`, rdDoc());
    if (el) { show(elPage(el)); settle('link'); } else if (idx !== R.ch) goUnit(idx, { frag }, 'link');
  } : null;
  if (a) e.preventDefault();
  if (go && !pic) { go(); return; }
  if (tapSel || !getSelection().isCollapsed) return; // this tap only let go of selected text
  const box = $('#rdContent'), r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, side = r.width > 860 ? .16 : .3;
  const act = () => {
    if ($('#reader').hidden || !$('#sheetWrap').hidden) return;
    const d = x < side ? -1 : x > 1 - side ? 1 : 0;
    if (go && !d) { retDraw(go); return; }
    if (!d) { rdClean(!$('#reader').classList.contains('clean')); return; }
    const more = d > 0 ? box.scrollHeight - box.clientHeight - box.scrollTop : box.scrollTop; // a tall PDF page: go through it first
    if (isPaged() && more > 40) { box.scrollBy({ top: d * box.clientHeight * .85, behavior: 'smooth' }); rdClean(true); return; }
    turn(d);
  };
  clearTimeout(tapT);
  if (!pic) { act(); return; }
  if (e.detail > 1 || Date.now() - (R.tapAt || 0) < 350) { R.tapAt = 0; return; } // a double tap reads the diagram
  R.tapAt = Date.now(); tapT = setTimeout(act, 340);
}
function bindPages(rc) {
  let sx = 0, sy = 0, st = 0, wh = 0;
  rc.addEventListener('pointerdown', () => { tapSel = !getSelection().isCollapsed; });
  rc.addEventListener('click', onContentClick);
  rc.addEventListener('scroll', () => { if (isFlow() && rdDoc() && R.W && (Math.abs(rc.scrollLeft - R.sp * R.W) > 1 || rc.scrollTop)) { rc.scrollLeft = R.sp * R.W; rc.scrollTop = 0; } }, { passive: true }); // selecting text near the edge must not slide the page away
  rc.addEventListener('touchstart', e => { st = 0; if (e.touches.length !== 1) return; const t = e.target.closest && e.target.closest('table,pre'); if (t && t.scrollWidth > t.clientWidth + 2) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
  rc.addEventListener('touchend', e => {
    if (!st || (isPaged() && R.zoom > 1) || !getSelection().isCollapsed) { st = 0; return; }
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy, quick = Date.now() - st < 700; st = 0;
    if (!quick) return;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) turn(dx < 0 ? 1 : -1);
    else if (isFlow() && Math.abs(dy) > 60) turn(dy < 0 ? 1 : -1);
  }, { passive: true });
  rc.addEventListener('wheel', e => { if (!isFlow() || e.ctrlKey || Date.now() - wh < 320) return; const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (Math.abs(d) < 12) return; wh = Date.now(); turn(d > 0 ? 1 : -1); }, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(() => { if (isFlow() && rdDoc() && (rc.clientWidth !== R.W || rdDoc().offsetHeight !== rc.clientHeight)) reflow(); }).observe(rc);
  if (document.fonts) document.fonts.addEventListener('loadingdone', () => reflow());
}
/* ----- the bars ----- */
function whereTxt() {
  const b = R.book, t = timeLeft(), pct = b.done ? 'Completed' : Math.floor(pctNow()) + '%', here = isPaged() ? `Page ${R.page} of ${R.total}` : R.kind === 'epub' ? (tocHere().cur || {}).label || '' : '';
  return { pct, here, chap: t.chap != null && !b.done ? `${mins(t.chap)} left in chapter` : '', book: t.book != null && !b.done ? `about ${mins(t.book)} left` : '' };
}
function updateBottom() {
  const on = R.book && (isPaged() || (isFlow() && R.cum && rdDoc())); $('#rdBottom').hidden = !on; if (!on) { $('#rdFootL').textContent = $('#rdFootR').textContent = ''; return; }
  const sl = $('#rdSlider'), w = whereTxt(), paged = isPaged();
  sl.min = paged ? 1 : 0; sl.max = paged ? Math.max(1, R.total) : 1000; sl.value = paged ? R.page : Math.round(charsAt() / R.sum * 1000);
  sl.setAttribute('aria-label', paged ? 'Page' : 'Place in the book'); sl.setAttribute('aria-valuetext', paged ? `Page ${R.page}` : w.pct);
  const what = R.kind === 'epub' ? 'chapter' : 'page'; $('#rdPrev').setAttribute('aria-label', 'Previous ' + what); $('#rdNext').setAttribute('aria-label', 'Next ' + what);
  $('#rdPos').textContent = (R.kind === 'epub' ? [w.pct, w.book, w.here] : [w.here, w.pct, w.book]).filter(Boolean).join(' · ');
  $('#rdFootL').textContent = w.chap || w.here || w.book; $('#rdFootR').textContent = w.pct;
  $('#rdPrev').disabled = paged ? R.page <= 1 : unitNow() <= 0 && R.sp <= 0; $('#rdNext').disabled = paged ? R.page >= R.total : unitNow() >= units() - 1 && (R.kind === 'epub' || R.sp >= R.sn - 1);
}
const slideTo = v => { const c = v / 1000 * R.sum; let u = R.cum.length - 1; while (u > 0 && R.cum[u] > c) u--; return { u, frac: clamp((c - R.cum[u]) / R.w[u], 0, 1) }; };
function onSlide(done) {
  const v = +$('#rdSlider').value; if (isPaged()) { $('#rdPos').textContent = `Page ${v} of ${R.total}`; if (done) goPage(v); return; }
  const { u, frac } = slideTo(v), t = (R.tix || []).filter(x => x.i <= u).pop();
  $('#rdPos').textContent = [R.kind === 'epub' && t ? t.label : '', Math.floor(v / 10) + '%'].filter(Boolean).join(' · ');
  if (done) goUnit(u, { frac });
}
/* ----- the Aa menu ----- */
function aaSheet() {
  const flow = isFlow(), seg = (k, l, a) => `<div class="field"><span>${l}</span><div class="seg" role="radiogroup" aria-label="${l}">${a.map(([v, t, st]) => `<button type="button" role="radio" data-aa="${k}" data-v="${v}"${st ? ` style="${st}"` : ''}>${t}</button>`).join('')}</div></div>`;
  openSheet(`<h3>Page and text</h3>
    <div class="field"><span>Page colour</span><div class="aa-pg" role="radiogroup" aria-label="Page colour">${RD_PAGES.map(([k, l]) => `<button type="button" role="radio" class="aa-c pg-${k}" data-aa="pg" data-v="${k}"><b>Aa</b><span>${l}</span></button>`).join('')}</div></div>
    <div class="field"><span>${flow ? 'Text size' : 'Page size'}</span><div class="aa-sz"><button class="btn" id="aaM" aria-label="Smaller">A−</button><output id="aaS"></output><button class="btn" id="aaP" aria-label="Larger">A+</button></div></div>
    ${flow ? seg('font', 'Font', [['serif', 'Literata', 'font-family:Literata,serif'], ['sans', 'Figtree', 'font-family:Figtree,sans-serif'], ['book', 'Young Serif', 'font-family:Young Serif,serif']]) + seg('lh', 'Spacing', [[1.4, 'Tight'], [1.65, 'Normal'], [1.95, 'Loose']]) : ''}
    <label class="field rg"><span>Brightness<output id="aaBv"></output></span><input type="range" id="aaB" min="20" max="100" step="5"></label>
    <div class="acts"><button class="btn primary" id="aaDone">Done</button></div>`, s => {
    s.classList.add('aa');
    const draw = () => { const o = rdS(); $$('[data-aa]', s).forEach(b => { const on = String(o[b.dataset.aa]) === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); }); $('#aaS', s).textContent = (flow ? o.size : Math.round(R.zoom * 100)) + '%'; $('#aaB', s).value = o.br; $('#aaBv', s).textContent = o.br + '%'; };
    const set = o => { S.settings.rd = Object.assign(rdS(), o); saveSettings(); rdLook(); if (flow && !('pg' in o) && !('br' in o)) reflow(); draw(); };
    $$('[data-aa]', s).forEach(b => b.onclick = () => set({ [b.dataset.aa]: b.dataset.aa === 'lh' ? +b.dataset.v : b.dataset.v }));
    const size = d => { if (flow) set({ size: clamp(rdS().size + d * 10, 70, 220) }); else { readerZoom(d * .25); draw(); } };
    $('#aaM', s).onclick = () => size(-1); $('#aaP', s).onclick = () => size(1); $('#aaB', s).oninput = e => set({ br: +e.target.value }); $('#aaDone', s).onclick = closeSheet; draw();
  });
}
/* ----- bookmarks: as many as you like, kept with the book ----- */
const markHere = () => R.book && R.at ? (R.book.marks || []).find(m => sameLoc(m, R.at) && (isPaged() || pageOf(m.off) + (m.plus || 0) === R.sp)) : null;
function markDraw() { const on = !!markHere(), b = $('#rdMark'); $('#rdRib').hidden = !on; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Remove the bookmark from this page' : 'Bookmark this page'); }
function markToggle() {
  const b = R.book, m = markHere(); if (!b || !R.at) return;
  if (m) { b.marks = b.marks.filter(x => x !== m); toast('Bookmark removed'); }
  else {
    const text = isFlow() ? rootText(rdDoc()).slice(R.at.off, R.at.off + 160) : R.text || '';
    b.marks = (b.marks || []).concat(Object.assign({ id: uid(), t: Date.now(), pct: Math.floor(pctNow()), label: isPaged() ? `Page ${R.page}` : R.kind === 'epub' ? (tocHere().cur || {}).label || '' : '', text: text.replace(/\s+/g, ' ').trim().slice(0, 90) }, R.at)); toast('Page bookmarked');
  }
  saveBook(b); markDraw();
}
/* ----- contents, bookmarks and notes in one sheet ----- */
const tocTabs = on => `<div class="seg rd-tabs" role="tablist">${[['toc', 'Contents'], ['marks', 'Bookmarks'], ['notes', 'Notes']].map(([k, l]) => `<button role="tab" aria-selected="${k === on}" class="${k === on ? 'on' : ''}" data-tt="${k}">${l}</button>`).join('')}</div>`;
const bindTabs = s => $$('[data-tt]', s).forEach(b => b.onclick = () => ({ toc: openToc, marks: marksSheet, notes: notesSheet })[b.dataset.tt]());
function marksSheet() {
  const b = R.book, key = m => m.page != null && isPaged() ? m.page : (m.page != null ? m.page : m.ch) * 1e8 + (m.off || 0), all = (b.marks || []).slice().sort((x, y) => key(x) - key(y));
  openSheet(`<h3>${esc(b.title)}</h3>${tocTabs('marks')}
    <div class="nt-list">${all.map(m => `<div class="mk-row"><button class="nt-item" data-mk="${esc(m.id)}"><span class="grow"><b>${esc(m.label || m.pct + '%')}</b>${m.label ? ` <span class="mute small">${m.pct}%</span>` : ''}${m.text ? `<span class="mk-t mute small">${esc(m.text)}</span>` : ''}</span></button><button class="icon-btn" data-mx="${esc(m.id)}" aria-label="Remove bookmark">${icon('close')}</button></div>`).join('') || '<p class="mute small" style="text-align:center;padding:16px 0">No bookmarks yet. The ribbon at the top adds the page you are on.</p>'}</div>
    <div class="acts"><button class="btn primary" id="mkAdd">${markHere() ? 'Remove from this page' : 'Bookmark this page'}</button></div>`, s => {
    bindTabs(s); $('#mkAdd', s).onclick = () => { markToggle(); marksSheet(); };
    $$('[data-mk]', s).forEach(x => x.onclick = () => { const m = all.find(y => y.id === x.dataset.mk); closeSheet(); goLoc(m); });
    $$('[data-mx]', s).forEach(x => x.onclick = () => { b.marks = b.marks.filter(y => y.id !== x.dataset.mx); saveBook(b); markDraw(); marksSheet(); });
  });
}
function openToc() {
  const paged = isPaged(), items = (R.toc || []).length ? R.toc : R.kind === 'epub' ? R.spine.map((s, i) => ({ label: 'Part ' + (i + 1), href: s })) : [], cur = R.kind === 'epub' && tocHere().cur;
  openSheet(`<h3>${esc(R.book.title)}</h3>${tocTabs('toc')}
    ${paged ? `<form class="row" id="gotoForm" style="margin:10px 0"><input class="input" type="number" inputmode="numeric" id="gotoNum" min="1" max="${R.total}" value="${R.page}" aria-label="Page number"><button class="btn primary">Go to page</button></form>` : ''}
    <div class="toc">${items.map((t, i) => `<button data-t="${i}"${cur && cur.label === t.label ? ' class="on"' : ''}>${esc(t.label)}${t.page ? ` <span class="mute small">p. ${t.page}</span>` : ''}</button>`).join('') || '<p class="mute small">This book has no table of contents.</p>'}</div>
    <div class="acts"><button class="btn ghost" id="tocMark">${icon('edit')} Book details</button></div>`, s => {
    bindTabs(s);
    const fm = $('#gotoForm', s); if (fm) fm.onsubmit = e => { e.preventDefault(); goPage(+$('#gotoNum', s).value); closeSheet(); };
    $$('[data-t]', s).forEach(b => b.onclick = () => { const t = items[+b.dataset.t]; closeSheet(); if (t.page) goPage(t.page); else if (t.href) { const [p, frag] = t.href.split('#'), idx = R.spine.indexOf(p); if (idx >= 0) goUnit(idx, { frag }); } });
    const on = $('.toc .on', s); if (on) s.scrollTop = Math.max(0, on.offsetTop - 200);
    $('#tocMark', s).onclick = () => { closeSheet(); openBookSheet(R.book.id); };
  });
}
/* ----- read aloud, with the phone's own voice ----- */
const TTS = { on: false, play: false, i: 0, q: [], k: 0, auto: false };
const ttsCan = () => 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';
const PCW = { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight' };
function sayChess(t) { // "17.Nxe5+" is read as "17, knight takes e5, check"
  return t.replace(/\b([KQRBN]|P|Kt)\s?-\s?([KQRB]{1,2}(?:Kt|[RBN])?)\s?([1-8])\b/g, (m, a, b, c) => `${a === 'P' ? 'pawn' : a === 'Kt' ? 'knight' : PCW[a]} to ${[...b.replace('Kt', 'N')].map(x => PCW[x]).join(' ')} ${c}`).replace(/[♔♚]/g, 'K').replace(/[♕♛]/g, 'Q').replace(/[♖♜]/g, 'R').replace(/[♗♝]/g, 'B').replace(/[♘♞]/g, 'N').replace(/[♙♟]/g, '')
    .replace(/\b(?:O-O-O|0-0-0)\b/g, 'castles queenside').replace(/\b(?:O-O|0-0)\b/g, 'castles')
    .replace(/\b(\d{1,3})\s*(?:\.\.\.|…|\.)\s*(?=[KQRBNa-hc])/g, '$1, ')
    .replace(/\b([KQRBN])([a-h]?[1-8]?)([x×:]?)([a-h][1-8])/g, (m, p, f, x, s) => `${PCW[p]} ${f ? f + ' ' : ''}${x ? 'takes ' : ''}${s}`)
    .replace(/\b([a-h])[x×]([a-h][1-8])/g, '$1 takes $2').replace(/([a-h][18])=?\s?([QRBN])\b/g, (m, s, p) => `${s} promotes to ${PCW[p]}`)
    .replace(/([a-h][1-8]|queen|castles|queenside)\s?\+\+?/g, '$1, check').replace(/([a-h][1-8]|queen|castles|queenside)\s?#/g, '$1, mate').replace(/([a-h][1-8]|check|mate)[!?]+/g, '$1');
}
function ttsQueue() { // the sentences of this part of the book, with where they start
  const out = [], cut = (s, base) => { for (const m of s.matchAll(/[^.!?…]+(?:[.!?…]+(?!\s|$)[^.!?…]*)*[.!?…]*["”’)]*\s*/g)) { let t = m[0], at = m.index; while (t.length > 260) { const k = Math.max(t.lastIndexOf(',', 240), t.lastIndexOf(';', 240), t.lastIndexOf(' ', 240), 60); out.push({ s: base + at, t: t.slice(0, k + 1) }); at += k + 1; t = t.slice(k + 1); } if (!/[\p{L}\d]/u.test(t)) continue; const l = out[out.length - 1]; if (l && l.s + l.t.length === base + at && l.b === base && /(^|\s)\d{1,3}\.+\s*$/.test(l.t) && l.t.length + t.length < 260) l.t += t; else out.push({ s: base + at, t, b: base }); } };
  if (isPaged()) { (R.text || '').split(/\n{2,}/).forEach(p => cut(p.replace(/-\n/g, '').replace(/\s+/g, ' '), 0)); return out; }
  let blk = null, s = '', at = 0; const end = () => { if (s.trim()) cut(s, at); s = ''; };
  for (const n of flowText()) { const b = n.t.parentElement.closest('p,div,li,h1,h2,h3,h4,h5,h6,td,th,blockquote,dt,dd,pre'); if (b !== blk) { end(); blk = b; at = n.s; } s += n.t.data; } end();
  return out;
}
function ttsVoice(u) { const lang = (R.epub && R.epub.lang) || document.documentElement.lang || 'en', v = speechSynthesis.getVoices().filter(x => x.lang.toLowerCase().replace('_', '-').startsWith(lang.slice(0, 2).toLowerCase())); u.lang = lang; const pick = v.find(x => x.default) || v.find(x => x.localService) || v[0]; if (pick) u.voice = pick; }
function ttsFrom(off) { TTS.q = ttsQueue(); const o = off != null ? off : isFlow() ? R.at.off : 0; TTS.i = Math.max(0, TTS.q.findIndex(x => x.s + x.t.trimEnd().length > o)); if (isFlow() && TTS.q.length && !TTS.q.some(x => x.s + x.t.trimEnd().length > o)) TTS.i = TTS.q.length; if (TTS.play) ttsSay(); else ttsDraw(); }
async function ttsSay() {
  const k = ++TTS.k; speechSynthesis.cancel(); if (!TTS.on) return;
  if (TTS.i >= TTS.q.length) { // on to the next part
    let n = 0; TTS.auto = true;
    do { const was = isPaged() ? R.page : unitNow(); if (isPaged()) { if (R.page < R.total) await goPage(R.page + 1, 'turn'); } else if (unitNow() < units() - 1) await goUnit(unitNow() + 1, {}, 'turn'); if (was === (isPaged() ? R.page : unitNow())) n = 99; if (k !== TTS.k || !TTS.on) { TTS.auto = false; return; } TTS.q = ttsQueue(); TTS.i = 0; } while (!TTS.q.length && ++n < 12);
    TTS.auto = false; if (!TTS.q.length || n >= 99) { ttsStop(); toast(n >= 99 ? 'That was the end of the book' : 'There is no text to read here'); return; }
  }
  const x = TTS.q[TTS.i];
  if (isFlow()) { const p = pageOf(x.s + (x.t.length - x.t.trimStart().length)); if (p !== R.sp) { TTS.auto = true; show(p); settle('turn'); slide(1); TTS.auto = false; } ttsGlow(x); }
  const u = new SpeechSynthesisUtterance(sayChess(x.t)); u.rate = S.settings.rdRate || 1; ttsVoice(u);
  u.onend = () => { if (k === TTS.k && TTS.play) { TTS.i++; ttsSay(); } };
  u.onerror = e => { if (k !== TTS.k || /interrupted|canceled/.test(e.error)) return; TTS.play = false; ttsDraw(); toast('Your device has no voice for this. Check its text-to-speech settings.'); };
  TTS.play = true; ttsDraw(); speechSynthesis.speak(u);
}
function ttsGlow(x) { // mark the sentence being read, without touching the page
  if (!window.CSS || !CSS.highlights || typeof Highlight !== 'function') return;
  CSS.highlights.delete('tts'); if (!x) return;
  const a = flowText(), e = x.s + x.t.trimEnd().length, i = nodeAt(x.s), j = nodeAt(e - 1), g = document.createRange(); if (!a.length) return;
  g.setStart(a[i].t, x.s - a[i].s); g.setEnd(a[j].t, Math.min(a[j].t.data.length, e - a[j].s)); CSS.highlights.set('tts', new Highlight(g));
}
function ttsDraw() {
  const el = $('#rdTts'); el.hidden = !TTS.on; $('#reader').classList.toggle('tts', TTS.on); if (!TTS.on) return;
  $('#ttsP').innerHTML = TTS.play ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>' : icon('play'); $('#ttsP').setAttribute('aria-label', TTS.play ? 'Pause' : 'Read on'); $('#ttsR').textContent = (S.settings.rdRate || 1) + '×';
}
function ttsStart(off) {
  if (!ttsCan()) { toast('This browser cannot read aloud'); return; }
  TTS.on = TTS.play = true; if (isPaged() && !(R.text || '').trim()) { TTS.on = TTS.play = false; toast('This page is a picture, so there is no text to read'); return; }
  rdClean(true); ttsFrom(off);
}
function ttsStop() { TTS.on = TTS.play = false; TTS.k++; if (ttsCan()) speechSynthesis.cancel(); ttsGlow(); ttsDraw(); }
function ttsPause() { if (TTS.play) { TTS.play = false; TTS.k++; speechSynthesis.cancel(); ttsDraw(); } else { TTS.play = true; ttsSay(); } }
const ttsSkip = d => { TTS.i = clamp(TTS.i + d, 0, TTS.q.length); if (TTS.play) ttsSay(); else if (isFlow() && TTS.q[TTS.i]) { const p = pageOf(TTS.q[TTS.i].s); TTS.auto = true; if (p !== R.sp) { show(p); settle('turn'); } TTS.auto = false; ttsGlow(TTS.q[TTS.i]); } };
function ttsRate() { const a = [.8, 1, 1.25, 1.5, 1.75], i = a.indexOf(S.settings.rdRate || 1); S.settings.rdRate = a[(i + 1) % a.length]; saveSettings(); ttsDraw(); if (TTS.play) ttsSay(); }

/* ---------------- dictionary: works offline, chess words first ---------------- */
const CHESS_WORDS = {
  'absolute pin': 'A pin against the king. The pinned piece may not move off the line at all.', 'back rank': 'The row your pieces start on. A king shut in there by its own pawns can be mated by a rook or queen.', 'backward pawn': 'A pawn that has fallen behind its neighbours, so no pawn can protect it, and cannot safely move up.', 'bad bishop': 'A bishop blocked by its own pawns, because they stand on the colour it moves on.', battery: 'Two pieces lined up on the same line, such as queen and bishop, so that one backs up the other.', blockade: 'Stopping a pawn by putting a piece on the square in front of it. A knight does this best.', blunder: 'A serious mistake that loses material or the game.', book: 'Known opening moves. "In book" means still following known theory.', castle: 'To move the king two squares towards a rook, which hops over to its other side. Also an old word for the rook.', castling: 'Moving the king two squares towards a rook, which hops over to its other side. Neither may have moved, and the king may not pass through check.', centre: 'The squares e4, d4, e5 and d5. Pieces there reach the most of the board.', check: 'An attack on the king. It has to be answered at once.', checkmate: 'The king is in check and there is no way out. The game is over.', combination: 'A forced series of moves, often with a sacrifice, that wins something or gives mate.', compensation: 'What you get in return for material you gave up: activity, time or an attack.', connected: 'Said of pawns side by side that can protect each other, or of two rooks with nothing between them.', counterplay: 'Making threats of your own instead of only defending.', decoy: 'Luring a piece onto a bad square, usually with a sacrifice.', deflection: 'Driving away a piece that is guarding something important.', develop: 'To bring a piece from its starting square into play.', development: 'Bringing the pieces from their starting squares into play.', 'discovered attack': 'Moving one piece out of the way so that the one behind it attacks.', 'discovered check': 'Moving one piece out of the way so that the one behind it gives check.', 'double check': 'Check from two pieces at once. Only a king move can answer it.', 'doubled pawns': 'Two pawns of one colour on the same file. They cannot protect each other.', draw: 'A game nobody wins.', 'en passant': 'Capturing a pawn that has just moved two squares, as if it had moved only one. It must be done at once.', 'en prise': 'Said of a piece that can be taken for nothing.', endgame: 'The last part of the game, with few pieces left. The king becomes a fighting piece.', ending: 'The last part of the game, with few pieces left.', exchange: 'A trade of pieces. "The exchange" is a rook against a bishop or knight, and "winning the exchange" means getting the rook.', fianchetto: 'Developing a bishop to b2, g2, b7 or g7, on the long diagonal.', file: 'A column of the board, named a to h.', flank: 'The side of the board: the a, b and c files or the f, g and h files.', fork: 'One piece attacking two or more things at once.', gambit: 'An opening in which a pawn or more is offered for quick development or an attack.', 'good bishop': 'A bishop that is not blocked by its own pawns.', 'half-open file': 'A file with pawns of only one side on it.', hanging: 'Said of a piece that is not protected and can be taken.', 'hanging pawns': 'Two pawns side by side with no friendly pawns on the files next to them.', initiative: 'Being the one who makes the threats while the other side has to answer.', interpose: 'To put a piece between an attacker and its target.', 'isolated pawn': 'A pawn with no friendly pawns on the files next to it, so only pieces can protect it.', 'j\'adoube': 'French for "I adjust". Said before straightening a piece without meaning to move it.', kingside: 'The half of the board where the kings start: files e to h.', luft: 'German for "air". An escape square for the king, made by moving a pawn in front of it.', 'major piece': 'A queen or rook.', mate: 'Short for checkmate: the king is attacked and cannot escape.', material: 'The pieces and pawns, counted by value.', middlegame: 'The part after the opening, before most pieces have been traded.', 'minor piece': 'A bishop or knight.', 'minority attack': 'Moving up fewer pawns against more, to leave the other side with a weak pawn.', mobility: 'How freely the pieces can move.', 'open file': 'A file with no pawns on it. Rooks belong there.', opening: 'The first moves of the game, when both sides bring out their pieces.', opposition: 'The two kings facing each other with one square between them. The side not to move "has" it, because the other must give way.', outpost: 'A square in or near the enemy camp, protected by your pawn, from which no enemy pawn can chase your piece.', overloaded: 'Said of a piece that has to guard more than it can.', 'passed pawn': 'A pawn with no enemy pawns in front of it on its own file or the ones next to it.', pawn: 'The smallest piece. It moves one square forward, or two from its starting square, and takes one square diagonally forward. On the last row it becomes another piece.', knight: 'The horse. It moves in an L: two squares one way and one to the side, and it can jump over pieces. Worth about three pawns.', bishop: 'It moves any distance on diagonals and always stays on one colour. Worth about three pawns.', rook: 'The tower. It moves any distance along ranks and files. Worth about five pawns.', queen: 'The strongest piece. It moves any distance in any straight line. Worth about nine pawns.', king: 'The piece the whole game is about. It moves one square in any direction and may never be left in check.', patzer: 'A weak player.', 'perpetual check': 'Checks that never end, which make a draw.', pin: 'A piece that cannot move, or should not, because something more valuable stands behind it.', ply: 'One move by one side: half of a full move.', 'poisoned pawn': 'A pawn that can be taken, but at a price.', positional: 'About lasting advantages such as good squares and pawn structure, not direct threats.', promotion: 'Changing a pawn that reaches the last row into a queen, rook, bishop or knight.', prophylaxis: 'Stopping the other side\'s plan before it starts.', queenside: 'The half of the board where the queens start: files a to d.', rank: 'A row of the board, numbered 1 to 8.', recapture: 'To take back.', resign: 'To give up the game.', sacrifice: 'Giving up material on purpose for something better.', 'seventh rank': 'The row where the other side\'s pawns start. A rook there attacks them and ties down the king.', simplify: 'To trade pieces, usually when ahead.', skewer: 'An attack on a valuable piece that must move and so gives up the piece behind it.', smothered: 'A smothered mate is given by a knight to a king shut in by its own pieces.', 'smothered mate': 'Mate by a knight to a king shut in by its own pieces.', stalemate: 'The side to move has no legal move and is not in check. It is a draw.', 'static': 'Said of features that last, such as pawn structure.', tactics: 'Short, forced sequences: forks, pins, sacrifices and the like.', tempo: 'One move, seen as a unit of time. To gain a tempo is to make a useful move while the other side has to answer a threat.', tempi: 'More than one tempo: moves seen as units of time.', transposition: 'Reaching a known position by another order of moves.', transpose: 'To reach a known position by another order of moves.', trap: 'A setup in which a natural move loses.', triangulation: 'The king taking three moves where two would do, to leave the other side to move.', underpromotion: 'Turning a pawn into a rook, bishop or knight instead of a queen.', undermine: 'To attack the pawn or piece that holds up another.', variation: 'A line of moves, or a branch of an opening.', waiting: 'A waiting move changes nothing and leaves it to the other side to move.', wing: 'The side of the board: kingside or queenside.', 'x-ray': 'A piece working through another one on the same line.', zugzwang: 'German for "compulsion to move". Every move makes your position worse, and you may not pass.', zwischenzug: 'German for "in-between move". Instead of the expected reply, such as taking back, you first make a stronger threat.', 'time trouble': 'Having very little time left on the clock.', zeitnot: 'German for "time trouble": very little time left on the clock.', 'desperado': 'A piece that is lost anyway and takes what it can first.', 'clearance': 'Moving a piece away to free a square or line for another.', 'interference': 'Putting a piece where it cuts the line between two enemy pieces.', 'windmill': 'A run of discovered checks that wins piece after piece.', 'fortress': 'A setup the stronger side cannot break into.', 'majority': 'More pawns than the other side on one half of the board.', 'pawn chain': 'Pawns on a diagonal, each protecting the next.', 'pawn structure': 'The way the pawns stand, which decides much of the plan.', 'break': 'A pawn move that opens the position by offering a trade of pawns.', 'liquidate': 'To trade many pieces at once to reach a clear position.', 'annotation': 'Notes and marks on the moves of a game.'
};
const IRREG = Object.fromEntries('was:be were:be been:be am:be are:be is:be went:go gone:go took:take taken:take gave:give given:give came:come saw:see seen:see made:make had:have has:have did:do done:do lost:lose won:win left:leave held:hold kept:keep brought:bring thought:think found:find got:get gotten:get knew:know known:know grew:grow grown:grow drew:draw drawn:draw threw:throw thrown:throw led:lead met:meet stood:stand understood:understand wrote:write written:write spoke:speak spoken:speak chose:choose chosen:choose broke:break broken:break drove:drive driven:drive rose:rise risen:rise fell:fall fallen:fall felt:feel fought:fight sought:seek caught:catch taught:teach bought:buy built:build sent:send spent:spend lent:lend bent:bend began:begin begun:begin ran:run sprang:spring sprung:spring sank:sink sunk:sink swept:sweep crept:creep slept:sleep dealt:deal meant:mean bore:bear borne:bear tore:tear torn:tear wore:wear worn:wear swore:swear laid:lay lay:lie lain:lie paid:pay said:say told:tell sold:sell shook:shake shaken:shake struck:strike stuck:stick hung:hang flung:fling clung:cling shot:shoot forgot:forget forgotten:forget forsook:forsake hid:hide hidden:hide bit:bite bitten:bite became:become overcame:overcome withdrew:withdraw withdrawn:withdraw undertook:undertake undertaken:undertake better:good best:good worse:bad worst:bad men:man women:woman children:child feet:foot teeth:tooth mice:mouse geese:goose lives:life knives:knife halves:half selves:self wolves:wolf leaves:leaf indices:index matrices:matrix analyses:analysis hypotheses:hypothesis phenomena:phenomenon criteria:criterion theses:thesis crises:crisis'.split(' ').map(x => x.split(':')));
const DICT = { t: null, p: null };
const loadDict = () => DICT.p || (DICT.p = fetch('dict/words.txt').then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => { DICT.t = t; }).catch(e => { DICT.p = null; throw e; }));
function dictLine(w) { const i = DICT.t.indexOf(`\n${w}\t`); return i < 0 ? null : DICT.t.slice(i + 2 + w.length, DICT.t.indexOf('\n', i + 1)); }
function wordForms(w) { // the word itself first, then what it may come from
  const a = [w], add = (...x) => a.push(...x); if (IRREG[w]) add(IRREG[w]);
  if (/'s$/.test(w)) add(w.slice(0, -2));
  if (/ies$/.test(w)) add(w.slice(0, -3) + 'y'); if (/es$/.test(w)) add(w.slice(0, -1), w.slice(0, -2)); else if (/[^s]s$/.test(w)) add(w.slice(0, -1));
  for (const [re, n] of [[/ied$/, 'y'], [/ier$/, 'y'], [/iest$/, 'y'], [/ily$/, 'y']]) if (re.test(w)) add(w.replace(re, n));
  for (const e of ['ed', 'ing', 'er', 'est', 'ly']) if (w.endsWith(e) && w.length > e.length + 2) { const r = w.slice(0, -e.length); add(r, r + 'e'); if (/(.)\1$/.test(r)) add(r.slice(0, -1)); }
  return [...new Set(a)];
}
const POS = { n: 'noun', v: 'verb', a: 'adjective', r: 'adverb' };
async function lookUp(q) {
  const w = String(q).toLowerCase().replace(/[’‘]/g, "'").replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '').replace(/\s+/g, ' ').replace(/[-‐]\s/g, ''), out = { w, chess: null, defs: null, from: w }; if (!w) return out;
  const forms = wordForms(w); const cw = w.includes(' ') ? [w, ...wordForms(w)] : forms;
  const c = cw.find(f => Object.hasOwn(CHESS_WORDS, f)); if (c) out.chess = [c, CHESS_WORDS[c]];
  if (!w.includes(' ')) {
    try { await loadDict(); } catch (e) { out.off = true; return out; }
    // the word itself, and the word it comes from: "moved" is both a feeling and the past of "move"
    const hit = forms.map(f => [f, dictLine(f)]).filter(x => x[1]), own = hit[0] && hit[0][0] === w, take = hit.slice(0, own ? 2 : 1); if (own) take.reverse();
    if (take.length) { out.from = take[0][0]; out.defs = take.flatMap(([f, l]) => l.split('\t').map(x => [POS[x[0]], x.slice(1).split('|'), f])); }
  }
  return out;
}
async function dictSheet(q) {
  const draw = async (s, w) => {
    const box = $('#dcOut', s), r = await lookUp(w); if (!s.isConnected) return;
    box.innerHTML = `<h3 class="dc-w">${esc(r.w || w)}</h3>
      ${r.chess ? `<div class="dc-c"><small>${icon('knight')} In chess${r.chess[0] !== r.w ? ` · ${esc(r.chess[0])}` : ''}</small><p>${esc(r.chess[1])}</p></div>` : ''}
      ${r.defs ? r.defs.map(([p, d, f]) => `<p class="dc-p mute small">${f !== r.w ? `<b>${esc(f)}</b>, ` : ''}${p}</p><ol>${d.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`).join('') : r.chess ? '' : `<p class="mute">${r.off ? 'The dictionary has not been saved to this device yet. Go online once and try again.' : 'This word is not in the dictionary.'}</p>`}`;
  };
  openSheet(`<div id="dcOut"><p class="mute">Looking it up…</p></div><form class="row" id="dcF" style="margin-top:14px"><input class="input" id="dcQ" type="search" placeholder="Look up another word" aria-label="Look up a word" autocapitalize="off" autocomplete="off"><button class="btn primary">Look up</button></form>${''}<p class="mute small" style="margin:12px 0 0">Definitions: WordNet 3.1, Princeton University</p>`, s => {
    $('#dcF', s).onsubmit = e => { e.preventDefault(); const v = $('#dcQ', s).value.trim(); if (v) { draw(s, v); $('#dcQ', s).value = ''; $('#dcQ', s).blur(); s.scrollTop = 0; } };
    draw(s, q);
  });
}

/* ---------------- notes and highlights in books ---------------- */
const HL_COLORS = [['yellow', 'Yellow'], ['green', 'Green'], ['blue', 'Blue'], ['pink', 'Pink']];
const HL = { sel: null, t: 0 };
const curLoc = () => R.kind === 'epub' || R.kind === 'html' ? { ch: R.ch } : { page: R.page };
const sameLoc = (a, b) => a && b && (a.page != null ? a.page === b.page : a.ch === b.ch);
const locLabel = l => l.page != null ? `Page ${l.page}` : (R.kind === 'html' || (R.book && R.book.total === 1) ? 'Book' : (R.tix || []).filter(t => t.i <= l.ch).map(t => t.label).pop() || `Part ${l.ch + 1}`);
// the element holding the readable text for the current page, or null (images only)
function hlRoot() {
  const box = $('#rdContent');
  return box.querySelector('.textLayer') || box.querySelector('.doc');
}
function textNodesOf(root) {
  const out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.rd-end,.pg-notes') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  let n; while ((n = w.nextNode())) out.push(n);
  return out;
}
function rootText(root) { return textNodesOf(root).map(n => n.data).join(''); }
function offsetIn(root, node, off) {
  let pos = 0;
  for (const t of textNodesOf(root)) {
    if (t === node) return pos + off;
    if (node.nodeType !== 3) {
      // container + child index: the first text node at or after that point
      const r = document.createRange(); r.setStart(node, off); r.collapse(true);
      if (r.comparePoint(t, 0) >= 0) return pos;
    }
    pos += t.data.length;
  }
  return pos;
}
function wrapRange(root, s, e, note) {
  let pos = 0; const marks = [];
  for (const t of textNodesOf(root)) {
    const a = pos, b = pos + t.data.length; pos = b;
    if (b <= s || a >= e) continue;
    let node = t;
    const from = Math.max(s, a) - a, to = Math.min(e, b) - a;
    if (to <= from) continue;
    if (from > 0) node = node.splitText(from);
    if (to - from < node.data.length) node.splitText(to - from);
    if (!node.data.trim()) continue;
    const m = document.createElement('mark');
    m.className = 'hl hl-' + (note.color || 'yellow') + (note.note ? ' has-note' : '');
    m.dataset.hl = note.id;
    node.parentNode.insertBefore(m, node); m.appendChild(node);
    marks.push(m);
  }
  return marks;
}
function hlApply() {
  const box = $('#rdContent');
  $$('.pg-notes', box).forEach(x => x.remove());
  if (!R.book) return;
  const notes = (R.book.notes || []).filter(n => sameLoc(n.loc, curLoc()));
  updateNotesBtn();
  const root = hlRoot();
  if (root) {
    let text = rootText(root);
    for (const n of notes) {
      if (!n.quote) continue;
      let at = -1, from = 0;
      for (let k = 0; k <= (n.occ || 0); k++) { const i = text.indexOf(n.quote, from); if (i < 0) break; at = i; from = i + 1; }
      if (at < 0) at = text.indexOf(n.quote);
      if (at < 0) continue;
      wrapRange(root, at, at + n.quote.length, n);
    }
  }
  const pn = notes.filter(n => !n.quote || !root);
  if (pn.length) {
    const d = document.createElement('div'); d.className = 'pg-notes';
    d.innerHTML = pn.map(n => `<button class="pg-note hlc-${esc(n.color || 'yellow')}" data-pn="${esc(n.id)}">${icon('edit')}<span>${esc(n.note || n.quote || 'Note')}</span></button>`).join('');
    const at = rdDoc() || box; at.insertBefore(d, at.firstChild);
  }
}
function updateNotesBtn() {
  const btn = $('#rdToc'); if (!btn) return;
  const all = (R.book && R.book.notes) || [];
  const here = all.filter(n => sameLoc(n.loc, curLoc())).length;
  btn.querySelector('.badge')?.remove();
  if (all.length) { const b = document.createElement('span'); b.className = 'badge' + (here ? '' : ' dim'); b.textContent = all.length; btn.appendChild(b); }
  btn.setAttribute('aria-label', all.length ? `Contents, bookmarks and notes, ${all.length} notes` : 'Contents, bookmarks and notes');
}
// selection toolbar
function readSelection() {
  const sel = getSelection(), root = hlRoot();
  if (!root || !sel || sel.isCollapsed || !sel.rangeCount) return null;
  const r = sel.getRangeAt(0);
  if (!root.contains(r.commonAncestorContainer) && r.commonAncestorContainer !== root) return null;
  let s = offsetIn(root, r.startContainer, r.startOffset), e = offsetIn(root, r.endContainer, r.endOffset);
  const text = rootText(root);
  while (s < e && /\s/.test(text[s])) s++;
  while (e > s && /\s/.test(text[e - 1])) e--;
  if (e - s < 2) return null;
  const quote = text.slice(s, e).slice(0, 2000);
  let occ = 0, i = text.indexOf(quote);
  while (i >= 0 && i < s) { occ++; i = text.indexOf(quote, i + 1); }
  return { quote, occ, s, rect: r.getBoundingClientRect() };
}
function onSelChange() {
  clearTimeout(HL.t);
  HL.t = setTimeout(() => {
    if ($('#reader').hidden) return hideHlBar();
    const s = readSelection();
    if (!s) { if (!getSelection().isCollapsed) return; return hideHlBar(); }
    HL.sel = s; showHlBar(s.rect);
  }, 180);
}
function showHlBar(rect) {
  let bar = $('#hlBar');
  if (!bar) {
    bar = document.createElement('div'); bar.id = 'hlBar'; bar.className = 'hl-bar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Highlight');
    bar.innerHTML = HL_COLORS.map(([k, l]) => `<button class="hl-dot hlc-${k}" data-hc="${k}" aria-label="Highlight ${l.toLowerCase()}"></button>`).join('') + `<button class="hl-act" data-hc="note">${icon('edit')}<span>Note</span></button><button class="hl-act" data-hc="copy" aria-label="Copy">${icon('copy')}</button><button class="hl-act" data-hc="say" aria-label="Read aloud from here">${icon('speak')}</button><button class="hl-act" data-hc="look">${icon('book')}<span>Look up</span></button>`;
    bar.addEventListener('pointerdown', e => e.preventDefault());
    bar.addEventListener('mousedown', e => e.preventDefault());
    bar.onclick = e => {
      const b = e.target.closest('[data-hc]'); if (!b || !HL.sel) return;
      const k = b.dataset.hc, s = HL.sel;
      if (k === 'copy') { copyText(s.quote, 'Copied'); hideHlBar(); getSelection().removeAllRanges(); return; }
      if (k === 'look') { hideHlBar(); getSelection().removeAllRanges(); dictSheet(s.quote); return; }
      if (k === 'say') { hideHlBar(); getSelection().removeAllRanges(); ttsStart(s.s); return; }
      const n = addNote({ quote: s.quote, occ: s.occ, color: k === 'note' ? 'yellow' : k });
      getSelection().removeAllRanges(); hideHlBar();
      if (k === 'note') noteSheet(n.id, true); else toast('Highlighted');
    };
    document.body.appendChild(bar);
  }
  bar.hidden = false; const wds = HL.sel ? HL.sel.quote.split(/\s+/).length : 9; $('[data-hc=look]', bar).hidden = wds > 3; $('[data-hc=say]', bar).hidden = !ttsCan();
  const bw = bar.offsetWidth || 260, bh = bar.offsetHeight || 44;
  let top = rect.bottom + 12;
  if (top + bh > innerHeight - 70) top = Math.max(60, rect.top - bh - 12);
  bar.style.top = top + 'px';
  bar.style.left = clamp(rect.left + rect.width / 2 - bw / 2, 8, innerWidth - bw - 8) + 'px';
}
function hideHlBar() { const b = $('#hlBar'); if (b) b.hidden = true; HL.sel = null; }
function addNote(o) {
  const b = R.book; if (!b) return null;
  const n = { id: uid(), loc: curLoc(), quote: o.quote || '', occ: o.occ || 0, color: o.color || 'yellow', note: o.note || '', at: Date.now() };
  b.notes = (b.notes || []).concat(n); saveBook(b);
  hlRefresh();
  return n;
}
function hlRefresh() {
  // re-render marks without reloading the page
  const box = $('#rdContent');
  $$('mark[data-hl]', box).forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); m.remove(); p.normalize(); });
  hlApply(); reflow();
}
function noteSheet(id, fresh) {
  const b = R.book, n = b && (b.notes || []).find(x => x.id === id); if (!n) return;
  let color = n.color || 'yellow';
  openSheet(`<h3>${n.quote ? (fresh ? 'Add a note' : 'Highlight') : 'Page note'}</h3>
    <p class="mute small">${esc(locLabel(n.loc))}</p>
    ${n.quote ? `<blockquote class="nt-quote hlb-${esc(color)}">${esc(n.quote.length > 400 ? n.quote.slice(0, 400) + '…' : n.quote)}</blockquote>` : ''}
    <div class="field"><span>Colour</span><div class="row" role="radiogroup" aria-label="Colour">${HL_COLORS.map(([k, l]) => `<button type="button" role="radio" class="hl-dot big hlc-${k}" data-nc="${k}" aria-label="${l}"></button>`).join('')}</div></div>
    <label class="field"><span>Note</span><textarea class="input" id="ntText" rows="4" maxlength="4000" placeholder="Your thoughts, a plan, a question for your coach…">${esc(n.note || '')}</textarea></label>
    <div class="acts"><button class="btn ghost danger" id="ntDel">${icon('trash')} Delete</button><button class="btn primary" id="ntSave">Save</button></div>`, s => {
    const draw = () => { $$('[data-nc]', s).forEach(x => { const on = x.dataset.nc === color; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); }); const q = $('.nt-quote', s); if (q) q.className = 'nt-quote hlb-' + color; };
    $$('[data-nc]', s).forEach(x => x.onclick = () => { color = x.dataset.nc; draw(); });
    draw();
    if (fresh) setTimeout(() => $('#ntText', s)?.focus(), 80);
    $('#ntSave', s).onclick = () => {
      const t = $('#ntText', s).value.trim();
      if (!n.quote && !t) { toast('Write a note first'); return; }
      n.note = t; n.color = color; n.at = Date.now(); saveBook(b); closeSheet(); hlRefresh(); toast('Note saved');
    };
    $('#ntDel', s).onclick = () => { b.notes = b.notes.filter(x => x.id !== id); saveBook(b); closeSheet(); hlRefresh(); toast(n.quote ? 'Highlight deleted' : 'Note deleted'); };
  }, () => { if (!n.quote && !n.note && b.notes.includes(n)) { b.notes = b.notes.filter(x => x !== n); saveBook(b); hlRefresh(); } });
}
function notesSheet() {
  const b = R.book; if (!b) return;
  const all = (b.notes || []).slice().sort((x, y) => (x.loc.page ?? x.loc.ch) - (y.loc.page ?? y.loc.ch) || x.at - y.at);
  openSheet(`<h3>${esc(b.title)}</h3>${tocTabs('notes')}
    <p class="mute small">Select text on a page to highlight it, or add a note to the page you're on.</p>
    <div class="acts"><button class="btn primary" id="ntAdd">${icon('plus')} Add note to ${esc(locLabel(curLoc()).toLowerCase())}</button>${all.length ? `<button class="btn ghost" id="ntCopy">${icon('copy')} Copy all</button>` : ''}</div>
    <div class="nt-list">${all.map(n => `<button class="nt-item" data-nj="${esc(n.id)}"><span class="nt-dot hlc-${esc(n.color || 'yellow')}"></span><span class="grow"><span class="mute small">${esc(locLabel(n.loc))}${sameLoc(n.loc, curLoc()) ? ' · this page' : ''}</span>${n.quote ? `<q>${esc(n.quote.length > 160 ? n.quote.slice(0, 160) + '…' : n.quote)}</q>` : ''}${n.note ? `<span class="nt-n">${esc(n.note)}</span>` : ''}</span></button>`).join('') || '<p class="mute small" style="text-align:center;padding:16px 0">No notes in this book yet.</p>'}</div>`, s => {
    bindTabs(s);
    $('#ntAdd', s).onclick = () => { const n = addNote({}); closeSheet(); noteSheet(n.id, true); };
    if ($('#ntCopy', s)) $('#ntCopy', s).onclick = () => copyText(`${b.title}\n\n` + all.map(n => `${locLabel(n.loc)}${n.quote ? `\n"${n.quote}"` : ''}${n.note ? '\n' + n.note : ''}`).join('\n\n'), `Copied ${all.length} notes`);
    $$('[data-nj]', s).forEach(x => x.onclick = async () => {
      const n = all.find(y => y.id === x.dataset.nj); closeSheet();
      if (!sameLoc(n.loc, curLoc())) { await goLoc(n.loc); }
      setTimeout(() => {
        const m = $(`[data-hl="${CSS.escape(n.id)}"],[data-pn="${CSS.escape(n.id)}"]`, $('#rdContent'));
        if (m) { showEl(m); m.classList.add('flash'); setTimeout(() => m.classList.remove('flash'), 1400); }
        else if (n.quote) noteSheet(n.id);
      }, 120);
    });
  });
}
async function pdfTextLayer(page, vp, wrap, tok) {
  try {
    const tc = await page.getTextContent();
    if (tok !== R.token) return tc;
    const tl = document.createElement('div'); tl.className = 'textLayer';
    wrap.style.setProperty('--scale-factor', vp.scale);
    wrap.appendChild(tl);
    const task = pdfjsLib.renderTextLayer({ textContentSource: tc, container: tl, viewport: vp });
    await task.promise;
    return tc;
  } catch (e) { console.warn(e); return null; }
}

/* ----- games found on the page ----- */
function onPageText(text) {
  R.text = text || '';
  try { R.found = K.detectGames(R.text).slice(0, 40); } catch (e) { R.found = []; }
  renderFound();
}
function fitsBoard(fr) {
  if (!R.board) return false;
  const ply = K.halfOf(fr.n, fr.color) - K.startHalf(R.board.startFen);
  return ply >= 0 && ply <= R.board.main.length;
}
function renderFound() {
  const box = $('#rdGames');
  const n = R.found.length;
  const btn = $('#rdBoardBtn');
  const badge = btn.querySelector('.badge'); if (badge) badge.remove();
  if (n) btn.insertAdjacentHTML('beforeend', `<span class="badge" aria-label="${n} found">${n}</span>`);
  box.innerHTML = R.found.map((g, i) => {
    if (g.type === 'game') return `<button class="gchip found" data-g="${i}">${icon('play')}${esc(g.label)} … · ${Math.ceil(g.moves.length / 2)} moves</button>`;
    if (g.type === 'frag') return `<button class="gchip${fitsBoard(g) ? ' found' : ''}" data-g="${i}">${icon('fwd')}${fitsBoard(g) ? 'Continue ' : ''}${esc(g.label)} …</button>`;
    return `<button class="gchip" data-g="${i}">${icon('grid')}Position ${esc(g.fen.split(' ')[0].slice(0, 14))}…</button>`;
  }).join('');
  if (R.boardOpen && !$('#reader').hidden) requestAnimationFrame(() => fbPlace());
}
function onFoundClick(e) {
  const b = e.target.closest('[data-g]'); if (!b) return;
  const g = R.found[+b.dataset.g]; if (!g) return;
  setBoardOpen(true);
  const src = { bookId: R.book.id, pos: Object.assign({}, R.at || R.book.pos) };
  if (g.type === 'game') { loadIntoPanel({ startFen: K.START, moves: g.moves, meta: { src } }); toast('Game loaded on the board'); }
  else if (g.type === 'fen') { loadIntoPanel({ startFen: g.fen, moves: [], meta: { src } }); toast('Position set up on the board'); }
  else {
    const bd = R.board;
    if (fitsBoard(g)) {
      const ply = K.halfOf(g.n, g.color) - K.startHalf(bd.startFen);
      const n = bd.extendAt(ply, g.sans);
      if (n) { toast(`Added ${n} moves from move ${g.n}`); return; }
    }
    // try from the current position on the board
    const cur = bd.fens[bd.ply];
    const turn = cur.split(' ')[1];
    if (turn === g.color) {
      const p = K.playMoves(cur, g.sans);
      if (p.moves.length) { const n = bd.extendAt(bd.ply, g.sans); if (n) { toast(`Played ${n} moves from the current position`); return; } }
    }
    toast(`These moves don't fit the board yet. Load the game's start or set up the position first.`);
  }
}

/* ----- board panel inside the reader ----- */
/* ---------- floating reader board: move it, resize it, tuck its controls away ---------- */
const FB_MIN = 150;
function fbState() { return Object.assign({ w: 0, x: null, y: null, ctrl: true }, S.settings.rdFloat || {}); }
// the free part of the reader: below its top bar, above the found-games chips and the page bar
function fbArea() {
  const clean = $('#reader').classList.contains('clean'), top = clean ? 4 : $('#reader .rd-top').offsetHeight + 4;
  const bottom = window.innerHeight - 4 - Math.max($('#reader .rd-low').offsetHeight, $('#rdFoot').offsetHeight);
  return { top, bottom: Math.max(bottom, top + 120) };
}
function fbMaxW() { const a = fbArea(); return Math.max(FB_MIN, Math.min(window.innerWidth - 8, a.bottom - a.top - 46)); }
// put the panel where the state says, kept inside the free area
function fbPlace(save) {
  const host = $('#rdBoard'); if (!host || host.hidden) return;
  const st = fbState(), A = fbArea();
  if (!st.w) st.w = Math.round(Math.min(window.innerWidth * 0.75, 360, fbMaxW()));
  // the size you chose is kept; a smaller screen only shows it smaller
  const w = Math.round(Math.max(FB_MIN, Math.min(st.w, fbMaxW())));
  host.style.setProperty('--fbw', w + 'px');
  host.style.maxHeight = (A.bottom - A.top) + 'px';
  host.classList.toggle('min', !st.ctrl);
  const r = host.getBoundingClientRect(), vw = window.innerWidth;
  if (st.x == null || st.y == null) { st.x = Math.round(vw - r.width - 8); st.y = Math.round(A.bottom - r.height); }
  const x = Math.round(Math.max(4, Math.min(st.x, vw - r.width - 4)));
  const y = Math.round(Math.max(A.top, Math.min(st.y, A.bottom - r.height)));
  host.style.left = x + 'px'; host.style.top = y + 'px';
  const b = $('[data-fb=ctrl]', host);
  if (b) { b.setAttribute('aria-pressed', String(!st.ctrl)); b.setAttribute('aria-label', st.ctrl ? 'Hide board controls' : 'Show board controls'); b.title = st.ctrl ? 'Hide controls' : 'Show controls'; }
  if (save) { st.x = x; st.y = y; st.w = w; }
  S.settings.rdFloat = st;
  if (save) saveSettings();
}
function fbPointer(el, onMove) {
  el.addEventListener('pointerdown', e => {
    if (e.button > 0 || e.target.closest('button')) return;
    e.preventDefault();
    const st = fbState(), r = $('#rdBoard').getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY;
    if (el.setPointerCapture) try { el.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    $('#rdBoard').classList.add('moving');
    const mv = ev => onMove(st, r, ev.clientX - x0, ev.clientY - y0);
    const up = () => {
      el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      $('#rdBoard').classList.remove('moving'); fbPlace(true);
    };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}
function buildFloat(host) {
  host.innerHTML = `<div class="fb-head" title="Drag to move">
      <span class="fb-grip" aria-hidden="true"><i></i><i></i><i></i></span>
      <button class="fb-b fb-step" data-fb="prev" aria-label="Previous move">${icon('back')}</button>
      <button class="fb-b fb-step" data-fb="next" aria-label="Next move">${icon('fwd')}</button>
      <span class="grow"></span>
      <button class="fb-b" data-fb="ctrl" aria-pressed="false" aria-label="Hide board controls">${icon('sliders')}</button>
      <button class="fb-b" data-fb="eng" aria-pressed="false" aria-label="Show Stockfish" title="Stockfish">${icon('engine')}</button>
      <button class="fb-b" data-fb="scan" aria-label="Scan a board diagram" title="Scan a diagram">${icon('camera')}</button>
      <button class="fb-b" data-fb="expand" aria-label="Full-screen board" title="Full screen">${icon('expand')}</button>
      <button class="fb-b" data-fb="close" aria-label="Close board" title="Close">${icon('close')}</button>
    </div>
    <div class="fb-body"></div>
    <div class="fb-rs" role="slider" tabindex="0" aria-label="Board size" title="Drag to resize"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14 5L5 14M14 10l-4 4"/></svg></div>`;
  const head = $('.fb-head', host), rs = $('.fb-rs', host);
  fbPointer(head, (st, r, dx, dy) => {
    st.x = r.left + dx; st.y = r.top + dy;
    S.settings.rdFloat = st;
    const A = fbArea();
    host.style.left = Math.max(4, Math.min(st.x, window.innerWidth - r.width - 4)) + 'px';
    host.style.top = Math.max(A.top, Math.min(st.y, A.bottom - r.height)) + 'px';
  });
  fbPointer(rs, (st, r, dx, dy) => {
    const d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    st.w = Math.round(Math.max(FB_MIN, Math.min(r.width + d, fbMaxW(), window.innerWidth - r.left - 4)));
    S.settings.rdFloat = st;
    host.style.setProperty('--fbw', st.w + 'px');
  });
  rs.addEventListener('keydown', e => {
    const k = { ArrowRight: 20, ArrowUp: 20, ArrowLeft: -20, ArrowDown: -20 }[e.key]; if (!k) return;
    e.preventDefault(); e.stopPropagation();
    const st = fbState(); st.w = (st.w || 300) + k; S.settings.rdFloat = st; fbPlace(true);
  });
  head.addEventListener('click', e => {
    const b = e.target.closest('[data-fb]'); if (!b) return;
    const a = b.dataset.fb, bd = R.board;
    if (a === 'ctrl') { const st = fbState(); st.ctrl = !st.ctrl; S.settings.rdFloat = st; fbPlace(true); }
    else if (a === 'close') setBoardOpen(false);
    else if (a === 'expand') openBoardView(bd.state(), { fromReader: true });
    else if (a === 'scan') scanSheet(bd);
    else if (a === 'eng') { S.settings.rdEngine = !S.settings.rdEngine; saveSettings(); rdEngSync(); }
    else if (a === 'prev') bd.go(bd.ply - 1);
    else if (a === 'next') bd.go(bd.ply + 1, true);
  });
  return $('.fb-body', host);
}
function ensureBoard() {
  if (R.board) return R.board;
  const host = $('#rdBoard');
  const body = buildFloat(host);
  body.insertAdjacentHTML('beforeend', `<div class="fb-eng" id="rdEng" hidden><div class="ebar idle" role="img" aria-label="Evaluation pending"><div class="ebar-w" style="width:50%"></div><span class="ebar-v"></span></div>
    <button class="eng-line ph" id="rdEngLine" aria-label="Play Stockfish's best move"><b class="ev">…</b><span></span></button></div>`);
  const div = document.createElement('div');
  body.appendChild(div);
  R.board = new K.BoardUI(div, {
    footer: `<div class="bar-actions">
      <button class="btn sm" data-ba="type">${icon('keys')} Type moves</button>
      <button class="btn sm" data-ba="fen">${icon('grid')} Set up</button>
      <button class="btn sm" data-ba="scan">${icon('camera')} Scan</button>
      <button class="btn sm" data-ba="new">${icon('plus')} New</button>
      <button class="btn sm" data-ba="save">${icon('save')} Save</button>
      <button class="btn sm" data-ba="pzsave">${icon('puzzle')} Save as puzzle</button></div>`,
    onChange: () => { renderFound(); },
    onPos: () => rdEngPos(),
    onMore: () => boardMoreSheet()
  });
  $('#rdEngLine', body).onclick = () => { const l = RE.res && RE.res.fen === R.board.curFen() && RE.res.lines[0]; if (l && l.pv && l.pv[0]) R.board.playUci(l.pv[0]); };
  div.addEventListener('click', e => {
    const b = e.target.closest('[data-ba]'); if (!b) return;
    const a = b.dataset.ba, bd = R.board;
    if (a === 'type') typeMovesSheet(bd);
    else if (a === 'fen') fenSheet(bd);
    else if (a === 'pzsave') savePuzzleSheet(bd);
    else if (a === 'scan') scanSheet(bd);
    else if (a === 'new') { bd.load({ meta: { src: { bookId: R.book.id, pos: Object.assign({}, R.at || R.book.pos) } } }); toast('Fresh board'); }
    else if (a === 'save') saveBoardGame(bd);
  });
  const saved = R.book && R.book.board;
  if (saved) { try { R.board.restore(saved); } catch (e) { /* ignore */ } }
  return R.board;
}
function boardMoreSheet() {
  const acts = [['type', 'keys', 'Type or paste moves'], ['fen', 'grid', 'Set up the board (place pieces)'], ['scan', 'camera', 'Scan a diagram (page or photo)'], ['save', 'save', 'Save to Games'], ['pzsave', 'puzzle', 'Save as a puzzle for Train'], ['new', 'plus', 'New empty board'], ['expand', 'expand', 'Full-screen board']];
  openSheet(`<h3>Board</h3><div class="toc">${acts.map(([a, i, l]) => `<button data-sa="${a}"><span class="row">${icon(i)} ${l}</span></button>`).join('')}</div>`, s => {
    $$('[data-sa]', s).forEach(b => b.onclick = () => {
      closeSheet(); const a = b.dataset.sa, bd = R.board;
      if (a === 'expand') openBoardView(bd.state(), { fromReader: true });
      else { const t = $(`#rdBoard [data-ba="${a}"]`); if (t) t.click(); }
    });
  });
}
function loadIntoPanel(g) { ensureBoard().load(g); renderFound(); }
function setBoardOpen(on) {
  R.boardOpen = on;
  if (on) ensureBoard();
  $('#rdBoard').hidden = !on; $('#reader').classList.toggle('boarded', on);
  const btn = $('#rdBoardBtn');
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', on);
  btn.setAttribute('aria-label', on ? 'Hide chessboard' : 'Show chessboard');
  if (on && R.board) { R.board.render(); fbPlace(); }
  renderFound();
  rdEngSync();
}
/* Stockfish on the floating board: one best line and an evaluation bar, switched from the board's top bar */
const RE = { t: 0, fen: '', res: null };
const rdEngOn = () => !!S.settings.rdEngine && R.boardOpen && !!R.board && !$('#reader').hidden && $('#boardView').hidden;
function rdEngSync() {
  const host = $('#rdBoard'); if (!host || !R.board) return;
  const on = !!S.settings.rdEngine, b = $('[data-fb=eng]', host), el = $('#rdEng', host);
  if (b) { b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Hide Stockfish' : 'Show Stockfish'); b.title = on ? 'Hide Stockfish' : 'Show Stockfish'; }
  if (el) el.hidden = !on;
  if (!rdEngOn()) { rdEngStop(); if (!on) R.board.setArrows([]); return; }
  RE.fen = ''; rdEngPos();
  if (R.boardOpen) fbPlace();
}
function rdEngStop() { clearTimeout(RE.t); if (RE.fen && EV()) EV().stop(); RE.fen = ''; }
function rdEngPos() {
  if (!rdEngOn()) return;
  const bd = R.board, fen = bd.curFen(), E = EV();
  rdEngDraw();
  if (!E || E.state.failed || RE.fen === fen) return;
  clearTimeout(RE.t);
  RE.t = setTimeout(async () => {
    if (!rdEngOn() || bd !== R.board || bd.curFen() !== fen) return;
    if (!E.state.ready) { try { await E.start(); } catch (e) { rdEngDraw(); return; } if (!rdEngOn() || bd.curFen() !== fen) return; }
    RE.fen = fen; RE.res = null; rdEngDraw();
    const mine = r => RE.fen === fen && bd === R.board && rdEngOn();
    E.analyse(fen, { depth: E.state.slow ? 12 : 16, multipv: 1, onInfo: r => { if (mine()) { RE.res = Object.assign({ fen }, r); rdEngDraw(); } } })
      .then(r => { if (mine() && !r.cancelled) { RE.res = Object.assign({ fen }, r); rdEngDraw(); } })
      .catch(() => rdEngDraw());
  }, 160);
}
function rdEngDraw() {
  const el = $('#rdEng'), E = EV(); if (!el || el.hidden || !R.board || !E) return;
  const fen = R.board.curFen();
  let fin = null;
  try { const c = new Chess(fen); if (c.in_checkmate()) fin = { mated: c.turn(), cp: null, mate: null, pv: [] }; else if (c.in_draw() || c.in_stalemate()) fin = { cp: 0, mate: null, pv: [] }; } catch (e) { /* */ }
  const live = RE.res && RE.res.fen === fen ? RE.res : null;
  const top = fin || (live && live.lines[0]) || null;
  const bar = $('.ebar', el), v = $('.ebar-v', el), line = $('#rdEngLine', el);
  bar.classList.toggle('idle', !top);
  const wp = top ? E.winPct(top) : 50;
  $('.ebar-w', bar).style.width = wp.toFixed(1) + '%';
  v.textContent = top ? E.fmt(top) : ''; v.className = 'ebar-v ' + (wp >= 50 ? 'r' : 'l');
  bar.setAttribute('aria-label', top ? 'Evaluation ' + E.fmt(top) : 'Evaluation pending');
  const has = top && top.pv && top.pv.length;
  line.classList.toggle('ph', !has);
  $('.ev', line).textContent = has ? E.fmt(top) : fin ? (fin.mated ? 'Mate' : 'Draw') : '…';
  $('.ev', line).className = 'ev' + (has ? (E.cpOf(top) >= 0 ? ' w' : ' b') : '');
  $('span', line).textContent = has ? pvText(fen, top.pv, 8) : fin ? (fin.mated ? 'Checkmate' : 'Draw') : E.state.failed ? "Stockfish couldn't start in this browser." : !E.state.ready ? 'Starting Stockfish…' : 'Thinking…';
  R.board.setArrows(has ? [{ from: top.pv[0].slice(0, 2), to: top.pv[0].slice(2, 4), color: '#4c94f0', opacity: .85, w: .17 }] : []);
}
window.addEventListener('resize', () => { if (!$('#reader').hidden && R.boardOpen) fbPlace(); });
function saveBoardToBook() {
  if (R.board && R.book) { R.book.board = R.board.state(); saveBook(R.book); }
}
// clocks stay valid up to the first move that was changed
const sameClk = (g, moves) => { if (!g.clk) return null; let i = 0; while (i < moves.length && moves[i] === (g.moves || [])[i]) i++; return g.clk.slice(0, i); };
async function saveBoardGame(bd, quiet) {
  const st = bd.state();
  if (!st.moves.length && st.startFen === K.START) { toast('Play or load some moves first'); return null; }
  let g = bd.meta.gameId ? S.games.find(x => x.id === bd.meta.gameId) : null;
  const src = bd.meta.src || null;
  const book = src && S.books.find(x => x.id === src.bookId);
  if (!g) {
    const where = src && src.pos ? (src.pos.page ? ` p.${src.pos.page}` : src.pos.ch !== undefined ? ` ch.${src.pos.ch + 1}` : '') : '';
    const fromBook = book ? book.title + where : 'Analysis ' + new Date().toLocaleDateString();
    g = { id: uid(), name: fromBook, headers: { Event: book ? book.title : 'Analysis', Date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'), Result: '*' }, createdAt: Date.now(), bookId: book ? book.id : null, pos: src ? src.pos : null };
    S.games.unshift(g);
  }
  if (g.clk) g.clk = g.startFen === st.startFen ? sameClk(g, st.moves) : null;
  g.startFen = st.startFen; g.moves = st.moves; g.finalFen = K.playMoves(st.startFen, st.moves).fen; g.updatedAt = Date.now(); g.ann = st.ann || g.ann || null;
  bd.meta.gameId = g.id;
  await saveGame(g); if (BV.board === bd) BV.saved = bvKey();
  if (!quiet) toast('Saved to Games');
  return g;
}
function typeMovesSheet(bd) {
  openSheet(`<h3>Type or paste moves</h3><p class="mute small">Use normal notation, for example <b>1.e4 e5 2.Nf3 Nc6</b>. Figurines, 0-0 and PGN text all work. Moves starting later in a game, like <b>23.Nf5 gxf5</b>, are added to the game on the board.</p>
    <textarea class="input" id="tmText" placeholder="1.e4 e5 2.Nf3 Nc6 3.Bb5" autofocus></textarea>
    <div class="acts"><button class="btn ghost" data-x="0">Cancel</button><button class="btn primary" data-x="1">Play on board</button></div>`, s => {
    $('[data-x="0"]', s).onclick = closeSheet;
    $('[data-x="1"]', s).onclick = () => {
      const t = $('#tmText', s).value.trim(); if (!t) return;
      if (/\[\w+\s+"/.test(t)) { const gs = K.parsePgn(t); if (gs[0]) { bd.load({ startFen: gs[0].startFen, moves: gs[0].moves, meta: bd.meta }); closeSheet(); toast(`Loaded ${gs[0].moves.length} moves`); return; } }
      const found = K.detectGames(t);
      const full = found.find(x => x.type === 'game');
      if (full) { bd.load({ startFen: K.START, moves: full.moves, meta: bd.meta }); closeSheet(); toast(`Loaded ${full.moves.length} moves`); return; }
      const fr = found.find(x => x.type === 'frag');
      if (fr) {
        const ply = K.halfOf(fr.n, fr.color) - K.startHalf(bd.startFen);
        const n = ply >= 0 && ply <= bd.main.length ? bd.extendAt(ply, fr.sans) : 0;
        if (n) { closeSheet(); toast(`Added ${n} moves`); return; }
      }
      // plain SAN list without numbers: play from the current position
      const sans = t.replace(/\d+\.(\.\.)?/g, ' ').split(/[\s,]+/).filter(Boolean);
      const n = bd.extendAt(bd.ply, sans);
      if (n) { closeSheet(); toast(`Played ${n} moves`); } else toast('No legal moves found in that text');
    };
  });
}
/* ---------------- BOARD EDITOR (free setup) ---------------- */
const PIECES = ['k', 'q', 'r', 'b', 'n', 'p'];
const PNAME = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
function fenToMap(fen) {
  const map = {}; const rows = fen.split(' ')[0].split('/');
  rows.forEach((row, i) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { map['abcdefgh'[f] + (8 - i)] = (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toLowerCase(); f++; } } });
  return map;
}
function mapToFen(map, turn) {
  let out = [];
  for (let r = 8; r >= 1; r--) {
    let row = '', e = 0;
    for (const f of 'abcdefgh') { const p = map[f + r]; if (!p) { e++; continue; } if (e) { row += e; e = 0; } row += p[0] === 'w' ? p[1].toUpperCase() : p[1]; }
    out.push(row + (e || ''));
  }
  let c = '';
  if (map.e1 === 'wk') { if (map.h1 === 'wr') c += 'K'; if (map.a1 === 'wr') c += 'Q'; }
  if (map.e8 === 'bk') { if (map.h8 === 'br') c += 'k'; if (map.a8 === 'br') c += 'q'; }
  return `${out.join('/')} ${turn} ${c || '-'} - 0 1`;
}
function checkSetup(map, turn) {
  const vals = Object.values(map);
  const wk = vals.filter(p => p === 'wk').length, bk = vals.filter(p => p === 'bk').length;
  if (wk !== 1 || bk !== 1) return 'Each side needs exactly one king.';
  for (const sq in map) if (map[sq][1] === 'p' && (sq[1] === '1' || sq[1] === '8')) return 'Pawns cannot stand on the first or last rank.';
  if (vals.filter(p => p[0] === 'w').length > 16 || vals.filter(p => p[0] === 'b').length > 16) return 'A side can have at most 16 pieces.';
  const fen = mapToFen(map, turn);
  if (!K.validFen(fen)) return 'That is not a legal position.';
  try { if (new Chess(mapToFen(map, turn === 'w' ? 'b' : 'w')).in_check()) return `${turn === 'w' ? 'Black' : 'White'} is in check, but it is ${turn === 'w' ? 'White' : 'Black'} to move.`; } catch (e) { return 'That is not a legal position.'; }
  return '';
}
/* ---------------- SCAN A DIAGRAM ---------------- */
const scanKey = () => (R.book && !$('#reader').hidden ? 'book:' + R.book.id : 'any');
async function scanLearned(key) {
  const all = (await DB.get('kv', 'scan-learn')) || {};
  return all[key] || all.any || null;
}
async function scanLearn(key, info, map) {
  if (!window.ChessScan) return;
  const all = (await DB.get('kv', 'scan-learn')) || {};
  all[key] = ChessScan.learn(all[key], info, map);
  if (key !== 'any') all.any = ChessScan.learn(all.any, info, map);
  const keys = Object.keys(all).filter(k => k !== 'any');
  if (keys.length > 30) delete all[keys[0]];
  await DB.put('kv', all, 'scan-learn');
}
// the pictures on the page the reader shows now: [{label, get: async () => canvas}]
function pageSources() {
  if ($('#reader').hidden || !R.book) return [];
  const box = $('#rdContent'), out = [];
  if (R.kind === 'pdf' && R.pdf && box.querySelector('canvas.pdf-page')) {
    out.push({ label: `Page ${R.page}`, get: async () => {
      const page = await R.pdf.getPage(R.page), base = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale: Math.min(4, 2000 / Math.max(base.width, base.height)) });
      const c = document.createElement('canvas'); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: x, viewport: vp }).promise;
      return c;
    } });
  } else {
    const imgs = $$('img', box).filter(i => i.complete && i.naturalWidth >= 64 && i.naturalHeight >= 64);
    const top = box.getBoundingClientRect();
    // the pictures nearest the visible part first
    imgs.sort((a, b) => Math.abs(a.getBoundingClientRect().top - top.top) - Math.abs(b.getBoundingClientRect().top - top.top));
    imgs.slice(0, 12).forEach((im, i) => out.push({ label: R.kind === 'cbz' ? `Page ${R.page}` : `Picture ${i + 1}`, thumb: im.src, get: async () => ChessScan.toCanvas(im, 2200) }));
  }
  return out;
}
function scanGuessTurn() {
  const t = R.text || '';
  if (/black\s+to\s+(move|play)|black\s+moves|\d+\s*\.\.\.(?!\s*[a-hKQRBNO])/i.test(t) && !/white\s+to\s+(move|play)/i.test(t)) return 'b';
  return 'w';
}
function scanSheet(bd) {
  if (!window.ChessScan) { toast('Scanning is still loading. Try again in a moment.'); return; }
  const src = pageSources();
  openSheet(`<h3>Scan a diagram</h3>
    <p class="mute small" style="margin:0 0 10px;line-height:1.4">Choose a picture of a chess diagram. You then fit the corners and check every square before it goes on the board, and choose who is to move. Tip: double-tap a diagram in the book to scan it straight away.</p>
    <div class="toc sc-src">
      ${src.length && (R.kind === 'pdf' || R.kind === 'cbz') ? src.slice(0, 1).map((x, i) => `<button data-sc="${i}"><span class="row">${icon('book')} This page (${esc(x.label)})</span></button>`).join('') : ''}
      ${src.length && !(R.kind === 'pdf' || R.kind === 'cbz') ? src.map((x, i) => `<button data-sc="${i}" class="sc-pic"><img alt="" src="${esc(x.thumb)}"><span>${esc(x.label)} on this page</span></button>`).join('') : ''}
      <button data-sc="photo"><span class="row">${icon('camera')} Take or choose a photo</span></button>
    </div>
    <input type="file" accept="image/*" id="scanFile" hidden>
    <div class="acts"><button class="btn ghost" data-sc="cancel">Cancel</button></div>`, s => {
    const file = $('#scanFile', s);
    file.onchange = async () => {
      const f = file.files[0]; if (!f) return;
      try {
        const url = URL.createObjectURL(f);
        const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('That picture could not be opened.')); i.src = url; });
        const c = ChessScan.toCanvas(im, 2200); URL.revokeObjectURL(url);
        cropSheet(bd, c);
      } catch (e) { toast(e.message); }
    };
    s.addEventListener('click', async e => {
      const b = e.target.closest('[data-sc]'); if (!b) return;
      const a = b.dataset.sc;
      if (a === 'cancel') closeSheet();
      else if (a === 'photo') file.click();
      else { b.disabled = true; try { cropSheet(bd, await src[+a].get()); } catch (er) { b.disabled = false; toast('That picture could not be read.'); } }
    });
  });
}
function cropSheet(bd, canvas, startQuad) {
  let img = canvas, quad = null, dragI = -1;
  openSheet(`<h3>Fit the corners</h3>
    <p class="mute small" style="margin:0 0 8px;line-height:1.35">Drag the four dots onto the corners of the playing area (inside any frame or coordinates).</p>
    <div class="sc-stage" id="scStage"><canvas id="scImg"></canvas><svg id="scSvg"><polygon id="scPoly"/><g id="scGrid"></g></svg></div>
    <div class="ed-acts sc-acts"><button class="btn ghost" data-cr="auto">${icon('search')} Find board</button><button class="btn ghost" data-cr="whole">${icon('expand')} Whole picture</button><button class="btn ghost" data-cr="rot">${icon('sync')} Turn picture</button><button class="btn ghost" data-cr="back">${icon('back')} Other picture</button></div>
    <p class="ed-err" id="scErr" role="alert"></p>
    <div class="acts" style="margin-top:4px"><button class="btn ghost" data-cr="cancel">Cancel</button><button class="btn primary" data-cr="read">Read the board</button></div>`, s => {
    s.classList.add('full');
    const stage = $('#scStage', s), cv = $('#scImg', s), svg = $('#scSvg', s), err = $('#scErr', s);
    let k = 1;
    const whole = () => { const w = img.width, h = img.height; return [[0, 0], [w, 0], [w, h], [0, h]]; };
    const auto = () => { const q = ChessScan.detect(img); if (!q) err.textContent = 'No board found automatically. Drag the dots onto its corners.'; else err.textContent = ''; return q || whole().map(([x, y]) => [img.width * 0.1 + x * 0.8, img.height * 0.1 + y * 0.8]); };
    const layout = () => {
      const maxW = Math.min(stage.parentNode.clientWidth || 340, 640), maxH = Math.max(220, window.innerHeight * 0.58);
      k = Math.min(maxW / img.width, maxH / img.height);
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      stage.style.width = cv.width + 'px'; stage.style.height = cv.height + 'px';
      svg.setAttribute('viewBox', `0 0 ${cv.width} ${cv.height}`);
      draw();
    };
    const draw = () => {
      const p = quad.map(([x, y]) => [x * k, y * k]);
      $('#scPoly', s).setAttribute('points', p.map(q => q.join(',')).join(' '));
      let g = '';
      const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      for (let i = 1; i < 8; i++) {
        const t = i / 8, a = lerp(p[0], p[1], t), b = lerp(p[3], p[2], t), c = lerp(p[0], p[3], t), d = lerp(p[1], p[2], t);
        g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/><line x1="${c[0]}" y1="${c[1]}" x2="${d[0]}" y2="${d[1]}"/>`;
      }
      p.forEach((q, i) => { g += `<circle class="sc-h" data-i="${i}" cx="${q[0]}" cy="${q[1]}" r="11"/>`; });
      $('#scGrid', s).innerHTML = g;
    };
    const pt = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
    svg.addEventListener('pointerdown', e => {
      const [x, y] = pt(e); let best = -1, bd2 = Infinity;
      quad.forEach((q, i) => { const d = Math.hypot(q[0] - x, q[1] - y) * k; if (d < bd2) { bd2 = d; best = i; } });
      if (bd2 > 44) return;
      e.preventDefault(); dragI = best; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    });
    svg.addEventListener('pointermove', e => {
      if (dragI < 0) return;
      const [x, y] = pt(e); quad[dragI] = [clamp(x, 0, img.width), clamp(y, 0, img.height)]; draw();
    });
    const end = () => { dragI = -1; };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    s.addEventListener('click', async e => {
      const b = e.target.closest('[data-cr]'); if (!b) return;
      const a = b.dataset.cr;
      if (a === 'cancel') closeSheet();
      else if (a === 'back') scanSheet(bd);
      else if (a === 'auto') { quad = auto(); draw(); }
      else if (a === 'whole') { quad = whole(); err.textContent = ''; draw(); }
      else if (a === 'rot') {
        const c = document.createElement('canvas'); c.width = img.height; c.height = img.width;
        const x = c.getContext('2d'); x.translate(c.width, 0); x.rotate(Math.PI / 2); x.drawImage(img, 0, 0);
        img = c; quad = auto(); layout();
      }
      else if (a === 'read') {
        b.disabled = true; b.textContent = 'Reading…';
        try { await readScan(bd, img, quad); } catch (er) { console.warn(er); b.disabled = false; b.textContent = 'Read the board'; err.textContent = 'Reading failed. Adjust the corners and try again.'; }
      }
    });
    quad = startQuad ? startQuad.map(p => p.slice()) : auto();
    requestAnimationFrame(layout);
  });
}
// read the squares inside the corners and open the check screen
async function readScan(bd, img, quad) {
  const key = scanKey();
  const board = ChessScan.warp(img, quad);
  const res = await ChessScan.recognize(board, { learned: await scanLearned(key) });
  fenSheet(bd, {
    map: res.map, turn: scanGuessTurn(), unsure: res.unsure, image: res.image.toDataURL('image/jpeg', 0.8),
    adjust: () => cropSheet(bd, img, quad),
    onDone: map => scanLearn(key, res.info, map).catch(() => {})
  });
}
// double-tap a diagram in the book: find the board under your finger and read it straight away
let scanBusy = false;
async function scanAtPoint(x, y, target) {
  if (scanBusy || !window.ChessScan || !R.book || $('#reader').hidden || !$('#sheetWrap').hidden) return false;
  const wrap = target.closest && target.closest('.pdf-wrap');
  const img = !wrap && target.closest && target.closest('#rdContent img');
  if (!wrap && !img) return false;
  if (img && !(img.complete && img.naturalWidth >= 64 && img.naturalHeight >= 64)) return false;
  scanBusy = true;
  try {
    let canvas, near;
    const box = (wrap || img).getBoundingClientRect();
    if (wrap) {
      if (!R.pdf) return false;
      const page = await R.pdf.getPage(R.page), base = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale: Math.min(4, 2000 / Math.max(base.width, base.height)) });
      canvas = document.createElement('canvas'); canvas.width = Math.floor(vp.width); canvas.height = Math.floor(vp.height);
      const cx = canvas.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: cx, viewport: vp }).promise;
    } else canvas = ChessScan.toCanvas(img, 2200);
    near = [(x - box.left) / box.width * canvas.width, (y - box.top) / box.height * canvas.height];
    let quad = ChessScan.detect(canvas, { near });
    // a picture that is only the diagram, without a frame: the whole picture is the board
    if (!quad && img) quad = ChessScan.detect(canvas) || [[0, 0], [canvas.width, 0], [canvas.width, canvas.height], [0, canvas.height]];
    if (!quad) return false;
    const sel = getSelection(); if (sel) sel.removeAllRanges();
    setBoardOpen(true);
    toast('Reading the diagram…');
    await readScan(R.board, canvas, quad);
    return true;
  } catch (e) { console.warn(e); toast('That diagram could not be read.'); return false; }
  finally { scanBusy = false; }
}
function initDoubleTapScan() {
  const box = $('#rdContent'); let last = null, lastFire = 0;
  const fire = (x, y, t) => { if (Date.now() - lastFire < 600) return; lastFire = Date.now(); scanAtPoint(x, y, t); };
  box.addEventListener('pointerup', e => {
    if (e.pointerType === 'mouse') return;
    const now = Date.now();
    if (last && now - last.t < 350 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30) { last = null; fire(e.clientX, e.clientY, e.target); }
    else last = { t: now, x: e.clientX, y: e.clientY };
  });
  box.addEventListener('dblclick', e => fire(e.clientX, e.clientY, e.target));
}
function fenSheet(bd, o) {
  o = o || {};
  const cur = bd.fens[bd.ply];
  let map = o.map ? Object.assign({}, o.map) : fenToMap(cur), turn = o.turn || cur.split(' ')[1] || 'w', tool = 'wk', flipped = o.map ? false : !!bd.flipped;
  let unsure = new Set(o.unsure || []), src = o.map ? null : cur;
  // castling rights and the en passant square come from the loaded position, as far as they still fit the pieces
  const fenNow = () => {
    const a = mapToFen(map, turn).split(' '), q = src ? src.split(' ') : null; if (!q) return a.join(' ');
    a[2] = [...a[2]].filter(c => q[2].includes(c)).join('') || '-';
    if (a[0] === q[0] && a[1] === q[1]) { const e = q[3]; if (e !== '-' && map[e[0] + (turn === 'w' ? 5 : 4)] === (turn === 'w' ? 'bp' : 'wp')) a[3] = e; a[4] = q[4]; a[5] = q[5]; }
    return a.join(' ');
  };
  const pal = c => PIECES.map(p => `<button class="ed-tool pc-${c}${p}" data-tool="${c}${p}" aria-label="${c === 'w' ? 'White' : 'Black'} ${PNAME[p]}"></button>`).join('');
  openSheet(`${o.map ? `<div class="sc-head"><img class="sc-thumb" id="scThumb" alt="The scanned diagram" src="${o.image}"><div><h3>Check the scanned position</h3><p class="mute small" style="margin:0;line-height:1.35">Fix any wrong squares${o.unsure && o.unsure.length ? ' (the ones marked in yellow are the least certain)' : ''}, choose who is to move, then use it.</p></div></div>` : `<h3>Set up the board</h3><p class="mute small" style="margin:0 0 8px;line-height:1.35">Pick a piece, tap squares to place it. Tap it again to remove it; drag to move.</p>`}
    <div class="ed-pal" role="toolbar" aria-label="White pieces">${pal('w')}</div>
    <div class="ed-board" id="edBoard" role="grid" aria-label="Setup board"></div>
    <div class="ed-pal" role="toolbar" aria-label="Black pieces">${pal('b')}<button class="ed-tool ed-erase" data-tool="x" aria-label="Eraser">${icon('close')}</button></div>
    <div class="seg" role="radiogroup" aria-label="Side to move">
      <button role="radio" data-turn="w">White to move</button><button role="radio" data-turn="b">Black to move</button></div>
    <div class="ed-acts"><button class="btn ghost" data-ed="start">Starting position</button><button class="btn ghost" data-ed="clear">Clear board</button><button class="btn ghost" data-ed="kings">Only kings</button><button class="btn ghost" data-ed="flip">Flip board</button>${o.map ? `<button class="btn ghost" data-ed="rot">Diagram from Black's side</button>${o.adjust ? `<button class="btn ghost" data-ed="adjust">${icon('expand')} Adjust corners</button>` : ''}<button class="btn ghost" data-ed="rescan">${icon('camera')} Scan again</button>` : `<button class="btn ghost" data-ed="scan">${icon('camera')} Scan a diagram</button>`}</div>
    <details style="margin-top:4px"><summary class="mute" style="cursor:pointer;min-height:44px;display:flex;align-items:center">Paste or copy a FEN</summary>
      <textarea class="input" id="fenText" style="min-height:70px"></textarea>
      <div class="acts" style="margin-top:8px"><button class="btn ghost sm" data-ed="loadfen">Load FEN</button><button class="btn ghost sm" data-ed="copy">${icon('copy')} Copy FEN</button></div></details>
    <p class="ed-err" id="edErr" role="alert"></p>
    <div class="acts" style="margin-top:4px"><button class="btn ghost" data-ed="cancel">Cancel</button><button class="btn primary" data-ed="done">Use this position</button></div>`, s => {
    s.classList.add('full');
    const board = $('#edBoard', s), err = $('#edErr', s), ft = $('#fenText', s);
    const th = $('#scThumb', s); if (th) th.onclick = () => th.classList.toggle('big');
    const sqXY = sq => { const f = 'abcdefgh'.indexOf(sq[0]), r = +sq[1]; return flipped ? [7 - f, r - 1] : [f, 8 - r]; };
    const draw = () => {
      let h = '';
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        const f = flipped ? 7 - x : x, r = flipped ? y + 1 : 8 - y, sq = 'abcdefgh'[f] + r, p = map[sq];
        h += `<div class="ed-sq ${(f + r) % 2 ? 'd' : 'l'}${unsure.has(sq) ? ' unsure' : ''}" data-sq="${sq}" role="gridcell" aria-label="${sq}${p ? ' ' + (p[0] === 'w' ? 'white ' : 'black ') + PNAME[p[1]] : ''}">${p ? `<span class="ed-pc pc-${p}"></span>` : ''}${x === 0 ? `<i class="ed-c r">${r}</i>` : ''}${y === 7 ? `<i class="ed-c f">${'abcdefgh'[f]}</i>` : ''}</div>`;
      }
      board.innerHTML = h;
      $$('[data-tool]', s).forEach(b => b.classList.toggle('on', b.dataset.tool === tool));
      $$('[data-turn]', s).forEach(b => { b.classList.toggle('on', b.dataset.turn === turn); b.setAttribute('aria-checked', b.dataset.turn === turn); });
      ft.value = fenNow();
      err.textContent = '';
    };
    const at = e => { const b = board.getBoundingClientRect(); const x = Math.floor((e.clientX - b.left) / b.width * 8), y = Math.floor((e.clientY - b.top) / b.height * 8); if (x < 0 || x > 7 || y < 0 || y > 7) return null; return flipped ? 'abcdefgh'[7 - x] + (y + 1) : 'abcdefgh'[x] + (8 - y); };
    let drag = null;
    board.addEventListener('pointerdown', e => {
      const sq = at(e); if (!sq) return; e.preventDefault();
      drag = { sq, x: e.clientX, y: e.clientY, moved: false, ghost: null };
      try { board.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
    });
    board.addEventListener('pointermove', e => {
      if (!drag || !map[drag.sq]) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
      const b = board.getBoundingClientRect(), w = b.width / 8;
      if (!drag.moved) { drag.moved = true; drag.ghost = document.createElement('span'); drag.ghost.className = `ed-ghost pc-${map[drag.sq]}`; drag.ghost.style.width = drag.ghost.style.height = w + 'px'; board.appendChild(drag.ghost); const from = board.querySelector(`[data-sq="${drag.sq}"] .ed-pc`); if (from) from.style.opacity = '.25'; }
      drag.ghost.style.transform = `translate(${e.clientX - b.left - w / 2}px,${e.clientY - b.top - w / 2}px)`;
    });
    board.addEventListener('pointerup', e => {
      const d = drag; drag = null; if (!d) return;
      const sq = at(e);
      unsure.delete(d.sq); if (sq) unsure.delete(sq);
      if (d.moved) { if (sq && sq !== d.sq) { map[sq] = map[d.sq]; delete map[d.sq]; } else if (!sq) delete map[d.sq]; }
      else if (tool === 'x' || map[sq] === tool) delete map[sq];
      else map[sq] = tool;
      draw();
    });
    board.addEventListener('pointercancel', () => { drag = null; draw(); });
    s.addEventListener('click', e => {
      const t = e.target.closest('[data-tool]'); if (t) { tool = t.dataset.tool; draw(); return; }
      const tn = e.target.closest('[data-turn]'); if (tn) { turn = tn.dataset.turn; draw(); return; }
      const b = e.target.closest('[data-ed]'); if (!b) return;
      const a = b.dataset.ed;
      if (a === 'start') { src = null; map = fenToMap(K.START); turn = 'w'; unsure.clear(); draw(); }
      else if (a === 'rot') { const m2 = {}; for (const [q, p] of Object.entries(map)) m2['abcdefgh'[7 - 'abcdefgh'.indexOf(q[0])] + (9 - q[1])] = p; map = m2; unsure = new Set([...unsure].map(q => 'abcdefgh'[7 - 'abcdefgh'.indexOf(q[0])] + (9 - q[1]))); draw(); }
      else if (a === 'scan' || a === 'rescan') scanSheet(bd);
      else if (a === 'adjust' && o.adjust) o.adjust();
      else if (a === 'clear') { src = null; map = {}; unsure.clear(); draw(); }
      else if (a === 'kings') { src = null; map = { e1: 'wk', e8: 'bk' }; unsure.clear(); draw(); }
      else if (a === 'flip') { flipped = !flipped; draw(); }
      else if (a === 'copy') copyText(fenNow(), 'FEN copied');
      else if (a === 'loadfen') {
        let f = ft.value.trim(); if (f.split(/\s+/).length === 1) f += ' w - - 0 1';
        if (!K.validFen(f)) { err.textContent = 'That FEN is not valid.'; return; }
        src = f.split(/\s+/).join(' '); map = fenToMap(src); turn = src.split(' ')[1]; unsure.clear(); draw();
      }
      else if (a === 'cancel') closeSheet();
      else if (a === 'done') {
        const msg = checkSetup(map, turn);
        if (msg) { err.textContent = msg; return; }
        if (o.onDone) o.onDone(Object.assign({}, map), turn);
        bd.load({ startFen: fenNow(), moves: [], meta: bd.meta, flipped });
        closeSheet(); toast(`Position set · ${turn === 'w' ? 'White' : 'Black'} to move`);
      }
    });
    draw();
  });
}

/* ---------------- GRADUATION ---------------- */
/* Rank N is row N of the cohort table; the chess.com rapid column sets its rating range. */
const RANK_CC = [0, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2190, 2280, 2370, 2460, 2550];
const rankNo = band => Math.max(0, BANDS.indexOf(band)) + 1;
const rankName = band => `Rank ${rankNo(band)}`;
const rankRange = band => { const i = rankNo(band) - 1; return [RANK_CC[i], RANK_CC[i + 1] ?? Infinity]; };
const rankCC = band => { const [lo, hi] = rankRange(band); return hi === Infinity ? `${lo}+` : `${lo}-${hi}`; };
const rankFull = band => `${rankName(band)} · ${rankCC(band)}`;
const bandRange = rankRange;
const bandOfRating = r => BANDS.find(b => { const [lo, hi] = rankRange(b); return r >= lo && r < hi; }) || (r < 0 ? BANDS[0] : BANDS[BANDS.length - 1]);
function ratingSheet() {
  const st = S.settings;
  openSheet(`<h3>Your chess.com rating</h3><p class="mute small">Enter your current rating. Your rank and training plan follow it, and you rank up when you reach the next rank's chess.com rapid range.</p>
    <form id="rtForm" novalidate><label class="field"><span>Rating</span><input class="input" id="rtVal" type="number" inputmode="numeric" min="0" max="3500" step="1" value="${st.rating ?? ''}" placeholder="for example 1250" autofocus></label>
    <div class="acts"><button type="button" class="btn ghost" id="rtClear">Clear rating</button><button class="btn primary">Save rating</button></div></form>`, s => {
    $('#rtForm', s).onsubmit = e => { e.preventDefault(); const v = $('#rtVal', s).value.trim(); if (v === '' || isNaN(+v) || +v < 0 || +v > 3500) { toast('Enter a rating from 0 to 3500'); return; } closeSheet(); setRating(Math.round(+v)); };
    $('#rtClear', s).onclick = () => { st.rating = null; saveSettings(); closeSheet(); rerender(); toast('Rating cleared'); };
  });
}
function logRating(r) {
  if (r == null) return;
  const L = S.settings.rLog || (S.settings.rLog = []), last = L[L.length - 1], now = Date.now();
  if (last && dayKey(new Date(last.t)) === dayKey()) { last.r = r; last.t = now; } else if (!last || last.r !== r) L.push({ t: now, r });
  if (L.length > 400) L.splice(0, L.length - 400);
}
function setRating(r) {
  const had = S.settings.rating != null, from = BANDS.indexOf(S.settings.band), band = bandOfRating(r);
  S.settings.rating = r; logRating(r); saveSettings();
  setBand(band); toast(`Rating saved: ${r}`);
  if (had && BANDS.indexOf(band) > from) celebrate(band);
}
function setBand(band) {
  S.settings.band = band; S.ui.recBand = null; saveSettings(); rerender();
}
/* A new rank gets its own screen. In the middle of a book, game or puzzle it waits until you are back on a tab. */
let rankWait = null;
function celebrate(band) { if (layersOpen()) rankWait = band; else rankUp(band); }
function rankUp(band) {
  rankWait = null;
  let el = $('#rankUp');
  if (!el) { el = document.createElement('div'); el.id = 'rankUp'; el.className = 'rank-up'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'ruT'); document.body.appendChild(el); }
  el.innerHTML = `<div class="ru-in"><div class="ru-av">${avatarHTML(S.settings.avatar)}</div><p class="ru-a">You reached</p><h1 id="ruT">${rankName(band)}</h1><span class="plq">chess.com ${rankCC(band)}</span><p class="mute ru-p">Your new training plan is ready, with fresh books and goals.</p><button class="btn primary" id="ruGo">See my new plan</button><button class="btn ghost" id="ruX">Not now</button></div>`;
  el.hidden = false; document.body.classList.add('px-lock'); confetti();
  $('#ruX', el).onclick = rankUpClose;
  $('#ruGo', el).onclick = () => { S.settings.homeTab = 'plan'; saveSettings(); rankUpClose(); if (S.route === 'home') rerender(); else { tabY.home = 0; setTimeout(() => { location.hash = '#home'; }, 60); } };
  $('#ruGo', el).focus({ preventScroll: true });
}
function rankUpClose() { $('#rankUp').hidden = true; document.body.classList.remove('px-lock'); }

/* ---------------- POINTS ----------------
   Points show how much you have studied and never depend on your rating. (They are called xp in the code and the saved data.) Things that pay once (book tenths, opening lines,
   games, mates, drills) are kept in a ledger, so doing them again adds nothing; the sweep fills it from your progress.
   Puzzle solves are counted per day in the activity, which sync adds up across devices. */
const XP_PTS = { dec: 100, first: 5, late: 2, run: 2, daily: 20, line: 5, ch: 100, course: 500, item: 50, week: 100, rapid: 400, bullet: 150, rev: 50 };
const XP_READ = 300; // seconds of reading that a tenth of a book needs, so flipping to the end pays nothing; completing it pays the rest
const XP = { on: false, last: 0, t: 0, pop: 0, sum: 0 };
const xpNum = n => n.toLocaleString('en-US');
function xpS() {
  const st = S.settings; if (!st.xp || typeof st.xp !== 'object') st.xp = {};
  const x = st.xp;
  for (const k of ['b', 't', 'k', 'o', 'p0']) if (!x[k] || typeof x[k] !== 'object') x[k] = {};
  if (!Array.isArray(x.p)) x.p = [];
  x.s = x.s || 0;
  return x;
}
function xpDays() { // puzzles, from the activity
  const r = { w: 0, f: 0, r: 0, d: 0 };
  for (const k in S.activity) { const a = S.activity[k] && S.activity[k].xp; if (a) { r.w += a.w || 0; r.f += a.f || 0; r.r += a.r || 0; if (a.d) r.d++; } }
  return r;
}
function xpParts() {
  const x = xpS(), P = XP_PTS, a = xpDays(), z = x.p0, n = {};
  for (const k in x.k) n[k[0]] = (n[k[0]] || 0) + 1;
  const g = k => n[k] || 0;
  return {
    read: Object.values(x.b).reduce((s, v) => s + v, 0) * P.dec,
    puz: (a.w + (z.w || 0)) * P.first + (a.f + (z.f || 0)) * P.late + (a.r + (z.r || 0)) * P.run + (a.d + (z.d || 0)) * P.daily,
    op: g('l') * P.line + g('c') * P.ch + g('o') * P.course,
    games: g('f') * P.item, mates: (g('m') + g('d')) * P.item, week: x.s * P.week,
    cc: g('r') * P.rapid + g('b') * P.bullet + g('v') * P.rev
  };
}
const xpTotal = () => Object.values(xpParts()).reduce((a, b) => a + b, 0);
function xpWeeks() { // full weeks in every streak so far, by the same rule as the streak itself
  const first = firstActDay(); if (!first) return 0;
  const today = addDays(new Date(), 0); let run = 0, miss = 0, n = 0;
  for (let d = first; d <= today; d = addDays(d, 1)) if (studied(d)) { miss = 0; if (++run % 7 === 0) n++; } else if (dayKey(d) !== dayKey(today) && ++miss >= 2) run = 0;
  return n;
}
function xpFill(past) { // write everything earned so far into the ledger
  const x = xpS(), k = x.k, ids = new Set(S.books.map(b => b.id)); let secs = null;
  for (const b of S.books) {
    const th = hashN((b.title || '').trim().toLowerCase()).toString(36), was = x.t[th];
    if (!(b.id in x.b) && was && was !== b.id && !ids.has(was) && was in x.b) { x.b[b.id] = x.b[was]; delete x.b[was]; x.t[th] = b.id; } // removed and added again: the same book
    const have = x.b[b.id] || 0; let d = b.done ? 10 : Math.min(10, Math.floor((b.progress || 0) / 10 + 1e-6));
    if (!b.done && !past && d > have) {
      if (!secs) { secs = {}; for (const q in S.activity) { const o = S.activity[q].books; for (const i in o || {}) secs[i] = (secs[i] || 0) + o[i]; } }
      d = Math.min(d, Math.floor((secs[b.id] || 0) / XP_READ));
    }
    if (d > have) { x.b[b.id] = d; x.t[th] = b.id; }
  }
  const l = opS().l;
  for (const id in l) if (opClean(l[id]) && !k['l:' + id] && OPENINGS.some(o => id.startsWith(o.id + ':'))) k['l:' + id] = 1;
  for (const id in ODB) {
    const C = ODB[id], full = ls => ls.length && ls.every(opDone); if (!C || !C.lines) continue;
    for (const ch of C.chapters) { const key = `c:${id}:${hashN(ch.t).toString(36)}`; if (!k[key] && full(C.lines.filter(q => q.ch === ch))) k[key] = 1; }
    if (!k['o:' + id] && full(C.lines)) k['o:' + id] = 1;
  }
  for (const id in fgS()) if (fgS()[id].done) k['f:' + id] = 1;
  for (const id in mtS()) { const r = mtS()[id]; if (r.done && r.s && r.s.length >= 20) k['m:' + id] = 1; }
  for (const id in pxS().drills) k['d:' + id] = 1;
  for (const g of S.games) if (g.review) k['v:' + hashN(g.id).toString(36)] = 1;
  x.s = Math.max(x.s, xpWeeks());
}
function xpSoon() { if (XP.on && !XP.t) XP.t = setTimeout(() => { XP.t = 0; xpSweep(); }, 200); }
function xpSweep(quiet) { // quiet: after a sync or a restored backup, when nothing was earned just now
  if (!XP.on) return;
  const was = hsh(xpS()); xpFill();
  const x = xpS(), n = xpTotal(), got = n - XP.last;
  XP.last = n;
  if (hsh(x) !== was) DB.put('kv', S.settings, 'settings');
  if (got) $$('[data-xpv]').forEach(e => { e.textContent = xpNum(n); });
  if (got > 0 && !quiet) xpPop(got);
}
function xpPop(n) {
  let el = $('#xpPop'); if (!el) { el = document.createElement('div'); el.id = 'xpPop'; el.className = 'xp-pop'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  XP.sum = el.classList.contains('on') ? XP.sum + n : n;
  el.textContent = `+${xpNum(XP.sum)} points`; el.classList.add('on');
  clearTimeout(XP.pop); XP.pop = setTimeout(() => el.classList.remove('on'), 1700);
}
function xpCount(k) { const d = S.activity[dayKey()] || (S.activity[dayKey()] = {}), a = d.xp || (d.xp = {}); if (k === 'd') a.d = 1; else a[k] = (a[k] || 0) + 1; saveActivity(); }
function xpFresh(p) { // is a solve of this puzzle worth XP? New to you, or back for its scheduled review
  const x = pxS(), s = x.srs[p.id]; if (s && s.due <= Date.now()) return true;
  if (s || p.id in x.seen) return false;
  if (pxKind() === 'rated') return true;
  const m = PX.pat && mtS()[PX.pat]; return !xpS().p.includes(p.id) && !(m && m.s && m.s.includes(p.id));
}
function xpGames() { // the Games page's Refresh button pays for new chess.com games, also those a background check brought in first
  const k = xpS().k; let n = 0;
  for (const g of S.games) if (g.pay) {
    const c = tcClass((g.headers || {}).TimeControl), key = c[0] + ':' + hashN(g.id).toString(36);
    if ((c === 'rapid' || c === 'bullet') && !k[key]) { k[key] = 1; n++; }
  }
  if (n) saveSettings(); // the sweep it starts shows the points
}
function xpMark(id) { const p = xpS().p; if (!p.includes(id)) { p.push(id); if (p.length > 4000) p.splice(0, p.length - 4000); } }
function xpMerge(a, b) { // two devices earned XP at the same time: keep the most of each
  a = a || {}; b = b || {};
  const max = (p, q) => { const o = Object.assign({}, p || {}); for (const k in q || {}) o[k] = Math.max(o[k] || 0, q[k]); return o; };
  return { v: 1, b: max(a.b, b.b), k: max(a.k, b.k), o: max(a.o, b.o), p0: max(a.p0, b.p0), t: Object.assign({}, a.t, b.t), p: [...new Set([...(a.p || []), ...(b.p || [])])].slice(-4000), s: Math.max(a.s || 0, b.s || 0) };
}
async function xpStart() { // the first time, everything you did before XP existed is counted
  const x = xpS(), isNew = !x.v;
  if (isNew) {
    const a = xpDays(), px = pxS(), q = mqS().ok, pz = Object.values(S.settings.pz || {});
    x.p0 = { w: Math.max(0, px.w + Object.values(mtS()).reduce((n, r) => n + (r.s ? r.s.length : 0), 0) + pz.filter(r => r.s && r.f).length - a.w), f: Math.max(0, pz.filter(r => r.s && !r.f).length - a.f), r: Math.max(0, q.length - a.r), d: Math.max(0, Object.values(S.activity).filter(d => d.daily).length - a.d) };
    q.forEach(id => xpMark('q' + id));
  }
  for (const o of OPENINGS) if (!x.o[o.id] && Object.keys(opS().l).some(k => k.startsWith(o.id + ':') && opClean(opS().l[k]))) try { await opLoad(o.id); xpS().o[o.id] = 1; } catch (e) { /* offline: checked again next time */ }
  const y = xpS(); xpFill(!y.v); y.v = 1; XP.last = xpTotal(); XP.on = true;
  DB.put('kv', S.settings, 'settings');
  rerenderQuiet(); if (S.route === 'more') rerender();
}
function xpSheet() {
  const n = xpTotal(), p = xpParts(), P = XP_PTS;
  const rows = [['read', 'book', '#7b8cf6', 'Reading'], ['puz', 'puzzle', '#81b64c', 'Puzzles'], ['op', 'knight', '#e07b39', 'Openings'], ['games', 'crown', '#e8b931', 'Famous games and book games'], ['mates', 'target', '#f07a6a', 'Mates and endgame drills'], ['week', 'flame', '#4fc3dc', 'Streaks'], ['cc', 'board', '#c58af0', 'chess.com games and reviews']].sort((x, y) => p[y[0]] - p[x[0]]);
  const earn = [['Every 10% of a book', P.dec], ['Puzzle solved first try', P.first], ['Puzzle solved after a mistake', P.late], ['Puzzle in Rush, Survival or the mate quiz', P.run], ['Daily puzzle', P.daily], ['Opening line, without a slip', P.line], ['Opening chapter complete', P.ch], ['Whole opening course', P.course], ['Famous game, mate chapter or endgame drill', P.item], ['Every 7 days of a streak', P.week], ['New rapid game, from Refresh in Games', P.rapid], ['New bullet game, from Refresh in Games', P.bullet], ['Game review, once per saved game', P.rev]];
  openSheet(`<h3>${xpNum(n)} points</h3><p class="mute small xp-nx">Earned by reading, solving, learning and playing.</p>
    ${rows.map(([k, ic, c, l]) => `<div class="xp-r${p[k] ? '' : ' no'}"><span class="fa-ic" style="background:${c}">${icon(ic)}</span><span class="grow">${l}</span><b>${xpNum(p[k])}</b></div>`).join('')}
    <details class="xp-how"><summary>How you earn points</summary>${earn.map(([l, v]) => `<div class="xp-e"><span class="grow">${l}</span><b>+${v}</b></div>`).join('')}
      <p class="mute small">Each thing pays once, and a solved puzzle pays again only when it comes back for review. Your rank still follows your chess.com rating.</p></details>
    <div class="acts"><button class="btn primary" id="xpX">Done</button></div>`, s => { $('#xpX', s).onclick = closeSheet; });
}

/* ---------------- CUSTOM TASKS ---------------- */
const TCATS = { games: 'Games/Analysis', tactics: 'Tactics', openings: 'Openings', middlegame: 'Middlegame', endgame: 'Endgame' };
const TACT = { games: 'games', tactics: 'tactics', openings: 'openings', middlegame: 'main', endgame: 'endgames' };
const UNITS = ['minutes', 'hours', 'games', 'puzzles', 'exercises', 'pages', 'chapters', 'times', 'score'];
const unitLabel = u => u === 'score' ? 'target score' : u;
const isScore = t => t.unit === 'score';
const saveTasks = () => DB.put('kv', S.tasks, 'tasks');
const fmtN = n => Math.round(n * 100) / 100;
function customRow(t) {
  const pct = t.goal ? clamp(t.done / t.goal * 100, 0, 100) : 0;
  return `<div class="task">
    <button class="check${t.completed ? ' on' : ''}" data-tdone="${esc(t.id)}" aria-pressed="${!!t.completed}" aria-label="${t.completed ? 'Mark not completed' : 'Mark completed'}: ${esc(t.name)}">${t.completed ? icon('check') : ''}</button>
    <button class="task-btn" data-tedit="${esc(t.id)}"><div class="t-main"><span class="chip cat-${esc(t.cat)}">${esc(TCATS[t.cat] || 'Custom')}</span><h4>${esc(t.name)}</h4>
      <div class="bar"><b style="width:${pct}%;background:var(--${t.completed ? 'gold' : 'blue'})"></b></div><div class="meta">${isScore(t) ? `Best ${t.best != null ? fmtN(t.best) : '–'} / target ${fmtN(t.goal)}` : `${fmtN(t.done)} / ${fmtN(t.goal)} ${esc(t.unit)}`}${t.note ? ' · ' + esc(t.note) : ''}</div>${t.target && !isScore(t) ? `<div class="tk-target${t.best >= t.target ? ' hit' : ''}">${icon('target')} Target score ${fmtN(t.target)} · best ${t.best != null ? fmtN(t.best) : '–'}${t.best >= t.target ? ' · reached' : ''}</div>` : ''}</div></button>
    <button class="icon-btn" data-tlog="${esc(t.id)}" aria-label="Log progress on ${esc(t.name)}">${icon('plus')}</button></div>`;
}
function customSectionHTML() {
  const ts = S.tasks, dn = ts.filter(t => t.completed).length;
  const open = S.settings.planOpen.custom !== false;
  return `<details class="plan" data-sec="custom" ${open ? 'open' : ''}><summary><span class="chip cat-other">Custom</span><div><h3>My custom tasks</h3><span class="mute small">${dn} / ${ts.length} complete</span></div><span class="chev">${icon('chev')}</span></summary>
    <div class="tasks">${ts.map(customRow).join('') || '<p class="mute small" style="margin:0 0 10px">Add your own goals, like "Solve 200 puzzles" or "Analyse 10 of my games".</p>'}
    <div style="padding:6px 0 12px"><button class="btn ghost" id="addTask">${icon('plus')} Add custom task</button></div></div></details>`;
}
function taskSheet(id) {
  const t = id ? S.tasks.find(x => x.id === id) : null;
  const v = t || { name: '', cat: 'tactics', goal: 10, unit: 'puzzles', done: 0, note: '' };
  openSheet(`<h3>${t ? 'Edit task' : 'New custom task'}</h3>
    <form id="tkForm">
    <label class="field"><span>Task name</span><input class="input" id="tkName" maxlength="80" required value="${esc(v.name)}" placeholder="for example Solve Polgar mate-in-one puzzles" autofocus></label>
    <label class="field"><span>Category</span><select class="input" id="tkCat">${Object.entries(TCATS).map(([k, l]) => `<option value="${k}" ${v.cat === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    <div class="field"><span>Goal</span><div class="row"><input class="input" id="tkGoal" type="number" inputmode="decimal" min="0.1" step="any" required value="${v.goal}" style="max-width:120px" aria-label="Goal amount"><select class="input" id="tkUnit" aria-label="Goal unit">${UNITS.map(u => `<option value="${u}" ${v.unit === u ? 'selected' : ''}>${unitLabel(u)}</option>`).join('')}</select></div><small class="mute" id="tkHint">${isScore(v) ? 'Pick target score to aim for a score, like 30 on Puzzle Rush. Log each score you get; your best counts.' : 'Choose target score to aim for a score instead, like 30 on Puzzle Rush.'}</small></div>
    ${t && t.target && !isScore(t) ? `<label class="check-row"><input type="checkbox" id="tkKeepT" checked> Keep target score ${fmtN(t.target)}</label>` : ''}
    ${t ? `<label class="field"><span id="tkDoneL">${isScore(v) ? 'Best score so far' : 'Progress so far'}</span><input class="input" id="tkDone" type="number" inputmode="decimal" min="0" step="any" value="${isScore(v) ? (v.best ?? '') : v.done}"></label>` : ''}
    <label class="field"><span>Notes (optional)</span><input class="input" id="tkNote" maxlength="120" value="${esc(v.note || '')}" placeholder="for example 20 a day before bed"></label>
    <div class="acts">${t ? `<button type="button" class="btn danger" id="tkDel">${icon('trash')} Delete</button>` : '<button type="button" class="btn ghost" id="tkCancel">Cancel</button>'}<button class="btn primary">${t ? 'Save task' : 'Add task'}</button></div></form>`, s => {
    $('#tkForm', s).onsubmit = async e => {
      e.preventDefault();
      const name = $('#tkName', s).value.trim(), goal = +$('#tkGoal', s).value;
      if (!name) { toast('Give the task a name'); return; }
      if (!(goal > 0)) { toast('Set a goal above zero'); return; }
      const o = t || { id: uid(), done: 0, completed: false, createdAt: Date.now() };
      Object.assign(o, { name, goal, cat: $('#tkCat', s).value, unit: $('#tkUnit', s).value, note: $('#tkNote', s).value.trim() });
      const kt = $('#tkKeepT', s); if (kt && !kt.checked) { delete o.target; delete o.best; }
      if (isScore(o)) {
        delete o.target;
        if (t) { const bv = $('#tkDone', s).value.trim(); if (bv === '') delete o.best; else o.best = Math.max(0, +bv || 0); }
        o.done = o.best || 0;
      } else if (t) o.done = Math.max(0, +$('#tkDone', s).value || 0);
      o.completed = o.done >= o.goal ? true : (t ? o.completed && o.done >= o.goal : false);
      if (!t) S.tasks.push(o);
      await saveTasks(); closeSheet(); rerender(); toast(t ? 'Task saved' : 'Task added to your plan');
    };
    $('#tkUnit', s).onchange = e => {
      const sc = e.target.value === 'score', l = $('#tkDoneL', s);
      $('#tkHint', s).textContent = sc ? 'Log each score you get; your best counts toward the target.' : 'Choose target score to aim for a score instead, like 30 on Puzzle Rush.';
      $('#tkGoal', s).setAttribute('aria-label', sc ? 'Target score' : 'Goal amount');
      if (l) { l.textContent = sc ? 'Best score so far' : 'Progress so far'; $('#tkDone', s).value = sc ? (t.best ?? '') : t.done; }
    };
    const c = $('#tkCancel', s); if (c) c.onclick = closeSheet;
    const d = $('#tkDel', s); if (d) d.onclick = async () => { closeSheet(); if (await confirmSheet('Delete this task?', t.name, 'Delete', true)) { S.tasks = S.tasks.filter(x => x.id !== t.id); await saveTasks(); rerender(); toast('Task deleted'); } };
  });
}
function logSheet(id) {
  const t = S.tasks.find(x => x.id === id); if (!t) return;
  const quick = t.unit === 'minutes' ? [5, 10, 15, 30] : t.unit === 'hours' ? [0.25, 0.5, 1, 2] : [1, 5, 10, 20];
  const sc = isScore(t), tgt = sc ? t.goal : t.target;
  openSheet(`<h3>${sc ? 'Record a score' : 'Log progress'}</h3><p class="mute" style="margin:0 0 10px">${esc(t.name)} · ${sc ? `target ${fmtN(t.goal)} · best ${t.best != null ? fmtN(t.best) : 'none yet'}` : `${fmtN(t.done)} / ${fmtN(t.goal)} ${esc(t.unit)}`}</p>
    ${sc ? '' : `<div class="row wrap">${quick.map(q => `<button class="btn" data-q="${q}">+${q} ${esc(t.unit)}</button>`).join('')}</div>
    <form id="lgForm" class="row" style="margin-top:12px"><input class="input" id="lgVal" type="number" inputmode="decimal" step="any" placeholder="Other amount" aria-label="Amount"><button class="btn primary">Add</button></form>`}
    ${sc || t.target ? `${sc ? '' : '<h4 style="margin:16px 0 4px">Record a score</h4>'}${sc ? '' : `<p class="mute small" style="margin:0 0 8px">Target ${fmtN(t.target)} · best ${t.best != null ? fmtN(t.best) : 'none yet'}</p>`}
    <form id="lgScore" class="row"><input class="input" id="lgScoreVal" type="number" inputmode="decimal" min="0" step="any" placeholder="Your score" aria-label="Score"><button class="btn primary">Save score</button></form>` : ''}`, s => {
    const add = async n => {
      if (!n) return;
      const was = t.completed;
      t.done = Math.max(0, fmtN(t.done + n));
      if (t.done >= t.goal) t.completed = true;
      const secs = t.unit === 'minutes' ? n * 60 : t.unit === 'hours' ? n * 3600 : 0;
      if (secs > 0) { const k = dayKey(), d = S.activity[k] || (S.activity[k] = {}), c = TACT[t.cat] || 'other'; d[c] = (d[c] || 0) + secs; saveActivity(); }
      await saveTasks(); closeSheet(); rerender();
      toast(!was && t.completed ? `Goal reached: ${t.name}` : `Logged ${fmtN(n)} ${t.unit}`);
    };
    $$('[data-q]', s).forEach(b => b.onclick = () => add(+b.dataset.q));
    const lf = $('#lgForm', s); if (lf) lf.onsubmit = e => { e.preventDefault(); add(+$('#lgVal', s).value); };
    const sf = $('#lgScore', s);
    if (sf) sf.onsubmit = async e => {
      e.preventDefault();
      const v = $('#lgScoreVal', s).value.trim(), n = +v; if (v === '' || !(n >= 0)) { toast('Enter your score'); return; }
      const had = t.best != null && t.best >= tgt, prev = t.best;
      if (t.best == null || n > t.best) t.best = n;
      if (sc) { t.done = t.best; if (t.done >= t.goal) t.completed = true; }
      await saveTasks(); closeSheet(); rerender();
      toast(!had && t.best >= tgt ? `Target reached: ${fmtN(n)}!` : prev != null && n > prev ? `New best: ${fmtN(n)}` : `Score saved · best ${fmtN(t.best)}`);
    };
  });
}
function bindTasks(root) {
  const a = $('#addTask', root); if (a) a.onclick = () => taskSheet(null);
  $$('[data-tedit]', root).forEach(b => b.onclick = () => taskSheet(b.dataset.tedit));
  $$('[data-tlog]', root).forEach(b => b.onclick = () => logSheet(b.dataset.tlog));
  $$('[data-tdone]', root).forEach(b => b.onclick = async () => { const t = S.tasks.find(x => x.id === b.dataset.tdone); if (!t) return; t.completed = !t.completed; await saveTasks(); rerender(); });
}

/* ---------------- full-screen board view ---------------- */
const BV = { board: null, opts: {}, game: null };
function openBoardView(state, opts = {}) {
  BV.opts = opts;
  BV.game = state.meta && state.meta.gameId ? S.games.find(g => g.id === state.meta.gameId) : null;
  $('#boardView').hidden = false; lockScroll();
  const body = $('#bvBody');
  body.innerHTML = `<div><div class="bv-board"><div class="eng" id="bvEng"></div><div id="bvBoardHost"></div></div></div><div id="bvSide"></div>`;
  BV.at = null;
  body.scrollTop = 0; $('#boardView').scrollTop = 0;
  AN.review = null; AN.running = false; Object.assign(GM, { on: false });
  BV.board = new K.BoardUI($('#bvBoardHost'), {
    footer: `<div class="bv-actions">
      <button class="btn sm primary" data-bv="review">${icon('spark')} Review</button>
      <button class="btn sm" data-bv="save">${icon('save')} Save</button>
      <button class="btn sm" data-bv="type">${icon('keys')} Type moves</button>
      <button class="btn sm" data-bv="guess">${icon('target')} Guess the move</button>
      <button class="btn sm" data-bv="fen">${icon('grid')} Set up board</button>
      <button class="btn sm" data-bv="pzsave">${icon('puzzle')} Save as puzzle</button>
      <button class="btn sm" data-bv="pgn">${icon('copy')} Copy PGN</button>
      <button class="btn sm" data-bv="book" hidden>${icon('book')} Back to book</button></div>`,
    onChange: () => { if (AN.review && AN.review.key !== reviewKey(BV.board)) { AN.review = null; BV.board.marks = null; } renderBVSide(); },
    onPos: bd => { drawPlayers(bd); anPos(bd); const at = bd.ply + bd.curFen(); if (BV.board === bd && BV.at && BV.at !== at) seeBoard($('.bv-main .cb')); BV.at = at; }
  });
  { // the moves, the actions and the review follow under the board
    const host = $('#bvBoardHost'), pl = document.createElement('div'), mn = document.createElement('div'); pl.className = 'bv-notes'; mn.className = 'bv-main'; $$('.pl-bar', host).forEach(x => x.remove());
    ['.cb', '.status-line', '.ctrl', '.explore'].forEach(q => mn.appendChild($(q, host)));
    ['.bv-actions', '.ann', '.moves'].forEach(q => pl.appendChild($(q, host)));
    host.append(mn, pl);
  }
  BV.board.restore(Object.assign({ line: null, branch: -1 }, state)); BV.saved = bvKey();
  if (BV.game && BV.game.review && BV.game.review.key === reviewKey(BV.board)) applyReview(BV.game.review);
  $('#bvBoardHost').addEventListener('click', e => {
    const b = e.target.closest('[data-bv]'); if (!b) return;
    const a = b.dataset.bv, bd = BV.board;
    if (a === 'save') saveBoardGame(bd).then(g => { if (g) { BV.game = g; keepReview(g); renderBVSide(); } });
    else if (a === 'review') { const c = $('#bvReview'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (!AN.review && !AN.running && bd.main.length) runReview(S.settings.revDepth || 14); }
    else if (a === 'guess') { if (PZ.on) { toast('Finish or stop the puzzle first'); return; } if (GM.on) exitGuess(); guessSheet(); }
    else if (a === 'type') typeMovesSheet(bd);
    else if (a === 'fen') fenSheet(bd);
    else if (a === 'pzsave') savePuzzleSheet(bd);
    else if (a === 'pgn') copyText(K.toPgn({ headers: BV.game ? BV.game.headers : {}, startFen: bd.startFen, moves: bd.main, clk: BV.game ? sameClk(BV.game, bd.main) : null }), 'PGN copied');
    else if (a === 'book') backToBook();
  });
  renderBVSide();
}
function renderBVSide() {
  const g = BV.game, bd = BV.board; if (!bd) return;
  const h = g ? g.headers || {} : {};
  const src = (bd.meta && bd.meta.src) || (g && g.bookId ? { bookId: g.bookId, pos: g.pos } : null);
  const book = src && S.books.find(b => b.id === src.bookId);
  $('#bvTitle').textContent = g ? g.name : (book ? 'Board · ' + book.title : 'Analysis board');
  $('#bvSub').textContent = [g ? gameDay(g) : '', tcLabel(h.TimeControl), h.Result && h.Result !== '*' ? h.Result : ''].filter(Boolean).join(' · ') || `${Math.ceil(bd.main.length / 2)} moves`;
  const side = $('#bvSide');
  side.innerHTML = `<div class="card" id="bvReview"></div><div class="card">
    ${g ? `<b>${esc(g.name)}</b>` : '<b>Unsaved board</b>'}
    ${h.Event && h.Event !== '?' ? `<p class="mute small" style="margin:4px 0 0">${esc(h.Event)}${h.Site && h.Site !== '?' ? ' · ' + esc(h.Site) : ''}</p>` : ''}
    ${book ? `<p class="small" style="margin:8px 0 0">${icon('book').replace('<svg', '<svg style="display:inline;width:16px;height:16px;vertical-align:-3px"')} From <b>${esc(book.title)}</b>${src.pos && src.pos.page ? `, page ${src.pos.page}` : ''}</p>` : ''}
    <p class="mute small" style="margin:10px 0 0">Tap or drag pieces to try your own moves. Use the arrow keys or buttons to step through.</p>
  </div>`;
  if (PZ.on && PZ.p) { $('#bvTitle').textContent = 'Puzzle · find the better move'; $('#bvSub').textContent = `${PZ.p.name} · move ${PZ.p.moveNo}`; }
  const bb = $('[data-bv="book"]', $('#bvBoardHost'));
  if (bb) bb.hidden = !(book && book.fileId);
  if (bb && book) bb.dataset.book = book.id;
  renderReviewCard();
}
function closeBoardView() {
  if (BV.opts.fromReader && R.board && BV.board) { R.board.restore(BV.board.state()); renderFound(); }
  if (GM.on) exitGuess();
  if (PZ.on) PZ.on = false;
  stopAnalysis();
  $('#boardView').hidden = true; BV.board = null; lockScroll();
  if (BV.opts.fromPx) { BV.opts = {}; PX.on = true; $('#pxScreen').hidden = false; if (FG.on) $('#fgScreen').hidden = false; document.body.classList.add('px-lock'); pxDraw(); return; } // back to the puzzle you were analysing
  const back = BV.opts.onClose; BV.opts = {};
  if ($('#reader').hidden) rerender(); else rdEngSync();
  if (back) back(); // the sheet this game was opened from
}
// leaving by hand: ask first when the board has moves that aren't saved
const bvKey = () => BV.board.startFen + '|' + BV.board.main.join(' ');
function leaveBoard() {
  const bd = BV.board, k = bd && bvKey();
  if (!bd || BV.opts.fromReader || PZ.on || GM.on || k === BV.saved || k === K.START + '|') { closeBoardView(); return; }
  openSheet(`<h3>Save before you leave?</h3><p class="mute">${BV.game ? 'You changed this game and the changes aren’t saved.' : 'The moves on this board aren’t saved.'}</p><div class="acts"><button class="btn ghost" data-x="0">Leave without saving</button><button class="btn primary" data-x="1">Save to Games</button></div>`, s => {
    $('[data-x="0"]', s).onclick = () => { closeSheet(); closeBoardView(); };
    $('[data-x="1"]', s).onclick = async () => { closeSheet(); if (await saveBoardGame(bd)) closeBoardView(); };
  });
}
function backToBook() {
  const bd = BV.board; const st = bd.state();
  const src = (bd.meta && bd.meta.src) || (BV.game && BV.game.bookId ? { bookId: BV.game.bookId, pos: BV.game.pos } : null);
  if (!src) return;
  if (BV.opts.fromReader && R.book && R.book.id === src.bookId) { closeBoardView(); setBoardOpen(true); return; }
  stopAnalysis();
  $('#boardView').hidden = true; BV.board = null;
  openReader(src.bookId, { pos: src.pos, game: st });
}
/* ---- players, ratings and clocks of a game ---- */
function playersOf(g) {
  const h = (g && g.headers) || {}, ok = n => n && n !== '?';
  if (!ok(h.White) || !ok(h.Black)) return null;
  const one = k => ({ n: h[k], r: +h[k + 'Elo'] > 0 ? +h[k + 'Elo'] : null });
  return { w: one('White'), b: one('Black') };
}
function tcLabel(tc) {
  if (/^1\/\d+/.test(tc || '')) return 'Daily';
  const m = String(tc || '').match(/^(\d+)(?:\+(\d+))?$/); if (!m || !+m[1]) return '';
  const b = +m[1], min = b % 60 ? fmtN(b / 60) : b / 60;
  return +m[2] ? `${min}|${+m[2]}` : b < 60 ? `${b} sec` : `${min} min`;
}
function clkText(s) {
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return h ? `${h}:${pad(m)}:${pad(Math.floor(x))}` : s < 20 ? `0:${x < 10 ? '0' : ''}${x.toFixed(1)}` : `${m}:${pad(Math.floor(x))}`;
}
// the time a side had left after `ply` moves; null when the game came without clocks
function clockAt(g, side, ply) {
  if (!g.clk || !g.clk.some(x => x != null)) return null;
  const first = (g.startFen || K.START).split(' ')[1] === 'b' ? 'b' : 'w';
  for (let i = Math.min(ply, g.clk.length) - 1; i >= 0; i--) if ((i % 2 === 0) === (first === side) && g.clk[i] != null) return g.clk[i];
  const m = String((g.headers || {}).TimeControl || '').match(/^(\d+)/); return m && !/\//.test(g.headers.TimeControl) ? +m[1] : null;
}
const scoreOf = (r, side) => r === '1/2-1/2' ? '½' : r === '1-0' ? (side === 'w' ? '1' : '0') : r === '0-1' ? (side === 'b' ? '1' : '0') : '';
function gameDay(g) {
  const m = String((g.headers || {}).Date || '').match(/^(\d{4})\.(\d\d)\.(\d\d)$/), d = g.src === 'chesscom' && g.createdAt ? new Date(g.createdAt) : m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  return d ? d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : /^\d{4}/.test((g.headers || {}).Date || '') ? g.headers.Date.slice(0, 4) : '';
}
// name, rating and clock above and below the board, following the move you are on
function drawPlayers(bd) {
  const host = $('#bvBoardHost'), g = BV.game, p = playersOf(g); if (!host || !bd.cb) return;
  let bars = $$('.pl-bar', host);
  if (!p) { bars.forEach(b => b.remove()); return; }
  if (!bars.length) { bd.cb.insertAdjacentHTML('beforebegin', '<div class="pl-bar"></div>'); bd.cb.insertAdjacentHTML('afterend', '<div class="pl-bar"></div>'); bars = $$('.pl-bar', host); }
  const ply = bd.exploring() ? Math.min(bd.ply, bd.branch) : bd.ply, turn = bd.pos().turn(), res = (g.headers || {}).Result, end = !bd.exploring() && bd.ply > 0 && bd.ply === bd.main.length;
  (bd.flipped ? ['w', 'b'] : ['b', 'w']).forEach((c, i) => {
    const t = clockAt(g, c, ply), sc = end ? scoreOf(res, c) : '';
    bars[i].innerHTML = `<i class="px-dot ${c}" title="${c === 'w' ? 'White' : 'Black'}"></i><span class="pl-n"><b>${esc(p[c].n)}</b>${p[c].r ? ` <span>(${p[c].r})</span>` : ''}</span>${sc ? `<span class="pl-s">${sc}</span>` : ''}${t != null ? `<span class="pl-c${turn === c ? ' on' : ''}" aria-label="${c === 'w' ? 'White' : 'Black'} clock ${clkText(t)}">${icon('clock')}${clkText(t)}</span>` : ''}`;
  });
}
function openGame(id, opts) {
  const g = S.games.find(x => x.id === id); if (!g) return;
  g.openedAt = Date.now(); saveGame(g);
  openBoardView({ startFen: g.startFen, moves: g.moves, ann: g.ann || null, ply: 0, flipped: mySide(g) === 'b', meta: { gameId: g.id, src: g.bookId ? { bookId: g.bookId, pos: g.pos } : null } }, opts);
}
function gameMenu() {
  const g = BV.game;
  if (!g) { openSheet(`<h3>Board options</h3><div class="acts"><button class="btn primary" id="gmSave">${icon('save')} Save to Games</button><button class="btn" id="gmFlip">Flip board</button></div>`, s => { $('#gmSave', s).onclick = () => { closeSheet(); saveBoardGame(BV.board).then(x => { if (x) { BV.game = x; keepReview(x); renderBVSide(); } }); }; $('#gmFlip', s).onclick = () => { closeSheet(); BV.board.flip(); }; }); return; }
  openSheet(`<h3>Game options</h3><label class="field"><span>Name</span><input class="input" id="gmName" value="${esc(g.name)}" maxlength="120"></label>
    <div class="acts"><button class="btn primary" id="gmRename">Save name</button><button class="btn" id="gmCopy">${icon('copy')} Copy PGN</button><button class="btn danger" id="gmDel">${icon('trash')} Delete game</button></div>`, s => {
    $('#gmRename', s).onclick = () => { g.name = $('#gmName', s).value.trim() || g.name; saveGame(g); closeSheet(); renderBVSide(); toast('Renamed'); };
    $('#gmCopy', s).onclick = () => copyText(K.toPgn(g), 'PGN copied');
    $('#gmDel', s).onclick = async () => { closeSheet(); if (await confirmSheet('Delete this game?', g.name, 'Delete', true)) { await deleteGame(g.id); closeBoardView(); toast('Game deleted'); } };
  });
}
async function deleteGame(id) { S.games = S.games.filter(x => x.id !== id); await DB.del('games', id); }

/* ---------------- look: theme, board colours, piece styles ---------------- */
const BOARDS = [['walnut', 'Walnut', '#edd9b4', '#a9754b'], ['slate', 'Slate', '#c9ced5', '#66717f'], ['vice', 'Vice', '#ffd9ec', '#2a9da6'], ['green', 'Green', '#ebecd0', '#779556'], ['brown', 'Brown', '#f0d9b5', '#b58863'], ['blue', 'Blue', '#dee3e6', '#8ca2ad'], ['grey', 'Grey', '#e2e2df', '#9e9c97'], ['purple', 'Purple', '#efe9f7', '#8e78b8'], ['coral', 'Coral', '#f6e7d8', '#cf8a6d'], ['ice', 'Ice', '#eef4f8', '#7fa6c4'], ['library', 'Library red', '#f0dfba', '#8a3a35']];
const COSY_BOARDS = [['cabin', 'Fireside Cabin', '#efd3a4', '#a35a2c'], ['rainy', 'Rainy Window', '#d5e0e8', '#5d7f99'], ['autumn', 'Autumn Porch', '#f3d9ae', '#b5532e'], ['snowed', 'Snowed In', '#eef4fa', '#7f9fc0'], ['candle', 'Candlelight', '#f2d8a4', '#8f5230'], ['camp', 'Campfire', '#e6dcc8', '#5b6596'], ['cafe', 'Coffee House', '#f3e4cd', '#a47551'], ['garden', 'Cottage Garden', '#fbf6e6', '#94b07c'], ['train', 'Night Train', '#f1e0c0', '#4d6296'], ['wizard', 'Wizard’s Tower', '#e4dcf2', '#7a68ab']]; // each goes with its theme (Match theme)
const boardOf = k => BOARDS.find(x => x[0] === k) || COSY_BOARDS.find(x => x[0] === k) || BOARDS[0];
const PIECE_SETS = [['cburnett', 'Classic'], ['merida', 'Merida'], ['chessnut', 'Chessnut'], ['fantasy', 'Fantasy'], ['celtic', 'Celtic'], ['spatial', 'Spatial'], ['papercut', 'Papercut']];
const pieceCss = {};
function loadPieceSet(set) {
  if (!set || set === 'cburnett') return Promise.resolve(true);
  if (pieceCss[set]) return pieceCss[set];
  pieceCss[set] = new Promise(res => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'pieces/' + set + '.css';
    l.onload = () => res(true); l.onerror = () => { l.remove(); delete pieceCss[set]; res(false); };
    document.head.appendChild(l);
  });
  return pieceCss[set];
}
const mqLight = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
function applyLook() {
  const st = S.settings, root = document.documentElement;
  const th = baseTheme();
  root.dataset.skin = skin().k; root.dataset.theme = th; if (skin().cosy) root.dataset.cosy = '1'; else delete root.dataset.cosy;
  root.dataset.board = st.boardTheme || skin().board;
  const set = st.pieces || 'cburnett';
  if (set === 'cburnett') delete root.dataset.pieces;
  else loadPieceSet(set).then(ok => {
    if (ok) { if ((S.settings.pieces || 'cburnett') === set) root.dataset.pieces = set; }
    else if ((S.settings.pieces || 'cburnett') === set) { delete root.dataset.pieces; toast("That piece style isn't available here, so the classic pieces are shown"); }
  });
  applyBg(); applyTiles(); applyBtns();
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = getComputedStyle(root).getPropertyValue('--bg').trim();
}
if (mqLight) { try { mqLight.addEventListener('change', () => { if (S.settings.theme === 'auto') applyLook(); }); } catch (e) { /* old browsers */ } }
function lookSheet(back) {
  const st = S.settings;
  PIECE_SETS.forEach(([k]) => loadPieceSet(k));
  const prevFen = 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5';
  const draw = s => {
    const t = st.theme || 'dark';
    $('#lkPrev', s).innerHTML = K.miniBoardHTML(prevFen);
    $$('[data-th]', s).forEach(b => { const on = b.dataset.th === t; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    $$('[data-bt]', s).forEach(b => { const on = b.dataset.bt === (st.boardTheme || ''); b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    $$('[data-ps]', s).forEach(b => { const on = b.dataset.ps === (st.pieces || 'cburnett'); b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    $('#lkSound', s).checked = st.sound !== false;
    $$('[data-snd]', s).forEach(b => { const on = b.dataset.snd === Sound.set(); b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    $$('[data-mate]', s).forEach(b => { const on = b.dataset.mate === Sound.mate(); b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
  };
  openSheet(`<h3>Board, pieces and sounds</h3>
    <div class="lk-prev" id="lkPrev" aria-hidden="true"></div>
    ${skin().k !== 'classic' ? '' : `<div class="field"><span>Theme</span><div class="seg" role="radiogroup" aria-label="Theme">${[['dark', 'Dark'], ['light', 'Light'], ['auto', 'Match my device']].map(([k, l]) => `<button type="button" role="radio" data-th="${k}">${l}</button>`).join('')}</div></div>`}
    <div class="field"><span>Board colours</span><div class="lk-grid" role="radiogroup" aria-label="Board colours"><button type="button" role="radio" class="lk-opt" data-bt=""><span class="lk-sw" style="background:conic-gradient(${boardOf(skin().board)[3]} 0 25%,${boardOf(skin().board)[2]} 0 50%,${boardOf(skin().board)[3]} 0 75%,${boardOf(skin().board)[2]} 0)"></span><span>Match theme</span></button>${BOARDS.map(([k, l, a, b]) => `<button type="button" role="radio" class="lk-opt" data-bt="${k}" aria-label="${l}"><span class="lk-sw" style="background:conic-gradient(${b} 0 25%,${a} 0 50%,${b} 0 75%,${a} 0)"></span><span>${l}</span></button>`).join('')}</div></div>
    <div class="field"><span>Piece style</span><div class="lk-grid" role="radiogroup" aria-label="Piece style">${PIECE_SETS.map(([k, l]) => `<button type="button" role="radio" class="lk-opt" data-ps="${k}" aria-label="${l}"><span class="lk-pcs"><i class="pc-wn ps-${k}"></i><i class="pc-bq ps-${k}"></i></span><span>${l}</span></button>`).join('')}</div></div>
    <label class="check-row"><input type="checkbox" id="lkSound"> Move sounds</label>
    <div class="field"><span>Piece sounds</span><div class="snd-grid" role="radiogroup" aria-label="Piece sounds">${PIECE_SOUNDS.map(([k, l]) => `<button type="button" role="radio" class="snd-opt" data-snd="${k}">${l}</button>`).join('')}</div></div>
    <div class="field"><span>Checkmate sound</span><div class="snd-grid" role="radiogroup" aria-label="Checkmate sound">${MATE_SOUNDS.map(([k, l]) => `<button type="button" role="radio" class="snd-opt" data-mate="${k}">${l}</button>`).join('')}</div></div>
    <div class="acts"><button class="btn ghost" id="lkTest">Play a test sound</button><button class="btn primary" id="lkDone">Done</button></div>
    <p class="mute small">Piece sets: Classic by Colin M.L. Burnett (CC BY-SA 3.0), Merida by Armando Hernandez Marroquin (GPLv2+), Chessnut by Alexis Luengas (Apache 2.0), Fantasy, Celtic and Spatial by Maurizio Monge (MIT), Papercut by Nikolay Anzarov (CC BY 4.0).</p>`, s => {
    const set = (k, v) => {
      st[k] = v;
      if (k === 'theme' && st.bg) { // backgrounds that would keep the other theme's look give way
        const th = v === 'auto' ? (mqLight && mqLight.matches ? 'light' : 'dark') : v, off = t => { const c = bgS(t).c; return c && bgTone(c) !== th; };
        const tabs = ownTabs('bg').filter(off), all = off(''); tabs.forEach(t => setLook('bg', t, null));
        if (all) { const t = (st.bg || {}).t; st.bg = t ? { t } : null; }
        if (all || tabs.length) toast(`Background reset to fit the ${th} theme`);
      }
      saveSettings(); applyLook(); draw(s);
    };
    $$('[data-th]', s).forEach(b => b.onclick = () => set('theme', b.dataset.th));
    $$('[data-bt]', s).forEach(b => b.onclick = () => set('boardTheme', b.dataset.bt || null));
    $$('[data-ps]', s).forEach(b => b.onclick = () => set('pieces', b.dataset.ps));
    $('#lkSound', s).onchange = e => { st.sound = e.target.checked; saveSettings(); if (st.sound) Sound.play('move'); };
    const demo = async kind => { Sound.ac(); Sound.preload(); await Promise.all(Object.values(Sound.wait)); if (kind === 'mate') Sound.play('mate', true); else { Sound.play('move', true); setTimeout(() => Sound.play('capture', true), 380); setTimeout(() => Sound.play('check', true), 800); } };
    $('#lkTest', s).onclick = () => demo('pieces');
    $$('[data-snd]', s).forEach(b => b.onclick = () => { st.soundSet = b.dataset.snd; saveSettings(); draw(s); demo('pieces'); });
    $$('[data-mate]', s).forEach(b => b.onclick = () => { st.mateSound = b.dataset.mate; saveSettings(); draw(s); demo('mate'); });
    $('#lkDone', s).onclick = () => { closeSheet(); if (back) openSettings(); };
    draw(s);
  });
}

/* ---------------- chess.com account (public API, username only) ---------------- */
const CC = { busy: false };
const CC_TYPES = [['rapid', 'Rapid'], ['blitz', 'Blitz'], ['bullet', 'Bullet'], ['daily', 'Daily']];
async function ccGet(path) {
  let r;
  try { r = await fetch('https://api.chess.com/pub/' + path, { headers: { Accept: 'application/json' } }); }
  catch (e) { const er = new Error(isArtifact() ? "This preview can't reach chess.com. Open the installed app or the GitHub Pages site to connect." : "Couldn't reach chess.com. Check your connection and try again."); er.net = true; throw er; }
  if (r.status === 404) { const er = new Error('No chess.com player with that username'); er.notFound = true; throw er; }
  if (r.status === 429) throw new Error('chess.com is busy, try again in a minute');
  if (!r.ok) throw new Error('chess.com answered with an error (' + r.status + ')');
  return r.json();
}
function isArtifact() { return /claude\.ai|claudeusercontent|anthropic/.test(location.hostname); }
function ccRatingOf(stats, type) {
  const o = stats && stats['chess_' + type];
  return o && o.last && typeof o.last.rating === 'number' ? o.last.rating : null;
}
function ccName(g, me) {
  const w = g.white.username, b = g.black.username, d = new Date(g.end_time * 1000);
  return `${w} vs ${b} (${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })})`;
}
// games: newest first, only standard chess
async function ccRecentGames(user, since, limit) {
  const arch = await ccGet('player/' + encodeURIComponent(user) + '/games/archives');
  const months = (arch.archives || []).slice().reverse();
  const out = [];
  for (let i = 0; i < months.length && i < 3 && out.length < limit; i++) {
    const path = months[i].replace(/^https:\/\/api\.chess\.com\/pub\//, '');
    const data = await ccGet(path);
    const gs = (data.games || []).filter(g => g.rules === 'chess' && g.pgn && g.end_time > since).sort((a, b) => b.end_time - a.end_time);
    out.push(...gs);
    if (gs.length && gs[gs.length - 1].end_time <= since) break;
    if (since && !gs.length) break;
  }
  return out.slice(0, limit);
}
async function ccImport(user, since, limit, pay) { return ccStore(await ccRecentGames(user, since, limit), since, pay); }
function ccStore(gs, since, pay) { // pay: these games earn points at the next Refresh
  let n = 0, newest = since;
  for (const g of gs.reverse()) {
    newest = Math.max(newest, g.end_time);
    const id = 'cc-' + (g.uuid || g.end_time + '-' + g.white.username);
    let p; try { p = K.parsePgn(g.pgn)[0]; } catch (e) { p = null; }
    if (!p || !p.moves.length) continue;
    const had = S.games.find(x => x.id === id || (g.url && x.src !== 'chesscom' && (x.headers || {}).Link === g.url));
    if (had) { ccRepair(had, p); continue; }
    const rec = { id, name: ccName(g), headers: p.headers, startFen: p.startFen, moves: p.moves, finalFen: p.finalFen, ann: p.ann || null, clk: p.clk || null, createdAt: g.end_time * 1000, bookId: null, pos: null, src: 'chesscom', url: g.url || null };
    if (pay) rec.pay = 1;
    S.games.push(rec); saveGame(rec); n++;
  }
  S.games.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  return { n, newest };
}
/* Weak spots: every rapid game of the last 90 days, once per account. Later checks only bring new games. Returns how many were added */
async function ccHistory() {
  const user = S.settings.ccUser; if (!user) return 0;
  for (let i = 0; CC.busy && i < 100; i++) await new Promise(r => setTimeout(r, 200));
  if (CC.busy) return 0;
  const local = (await DB.get('kv', 'cc')) || {}; if (local.hist === user) return 0;
  CC.busy = true;
  try {
    const from = Date.now() / 1000 - TC_DAYS * 86400, first = new Date(from * 1000), ym = first.getUTCFullYear() * 12 + first.getUTCMonth();
    const arch = await ccGet('player/' + encodeURIComponent(user) + '/games/archives'), gs = [];
    for (const m of (arch.archives || []).filter(u => { const q = u.match(/(\d{4})\/(\d\d)$/); return q && q[1] * 12 + (q[2] - 1) >= ym; }).reverse()) {
      const d = await ccGet(m.replace(/^https:\/\/api\.chess\.com\/pub\//, ''));
      gs.push(...(d.games || []).filter(g => g.rules === 'chess' && g.pgn && g.end_time >= from && tcClass(g.time_control) === 'rapid').sort((a, b) => b.end_time - a.end_time));
    }
    const { n } = ccStore(gs, 0);
    await DB.put('kv', Object.assign((await DB.get('kv', 'cc')) || {}, { hist: user }), 'cc');
    return n;
  } finally { CC.busy = false; }
}
// games stored before a fix to move parsing could stop early (at moves like bxc3): put the full game back
function ccRepair(had, p) {
  let full = false, dirty = false;
  if (had.moves && p.moves.length > had.moves.length && had.moves.every((m, i) => m === p.moves[i])) { Object.assign(had, { moves: p.moves, finalFen: p.finalFen, ann: p.ann || null }); delete had.review; full = dirty = true; }
  // games stored before clocks were read: add them, with the player headers
  if (p.clk && !had.clk && (had.moves || []).every((m, i) => m === p.moves[i])) { had.clk = p.clk; had.headers = Object.assign({}, p.headers, had.headers); dirty = true; }
  if (dirty) saveGame(had);
  return full;
}
async function ccRepairAll(user) {
  const gs = await ccRecentGames(user, 0, 400); let n = 0;
  for (const g of gs) {
    const id = 'cc-' + (g.uuid || g.end_time + '-' + g.white.username);
    const hits = S.games.filter(x => x.id === id || (g.url && (x.headers || {}).Link === g.url)); if (!hits.length) continue;
    let p; try { p = K.parsePgn(g.pgn)[0]; } catch (e) { p = null; }
    if (p) for (const had of hits) if (ccRepair(had, p)) n++;
  }
  return n;
}
// one check: rating + new games. quiet = no toast unless something changed
async function ccCheck(opts = {}) {
  const st = S.settings, user = st.ccUser;
  if (!user || CC.busy) return null;
  CC.busy = true;
  try {
    const local = (await DB.get('kv', 'cc')) || {};
    if (local.user !== user) { local.user = user; local.last = 0; local.r = null; }
    const stats = await ccGet('player/' + encodeURIComponent(user) + '/stats');
    const type = st.ccType || 'rapid';
    const r = ccRatingOf(stats, type);
    let msg = [];
    if (r !== null) {
      // rank-up confetti compares with the last rating chess.com gave (not when you just linked, or follow another time control)
      const from = local.r === undefined ? st.rating : local.rt === type ? local.r : null;
      local.r = r; local.rt = type; await DB.put('kv', local, 'cc');
      if (r !== st.rating) { setRatingQuiet(r); msg.push(`${type} rating ${r}`); }
      if (from != null && BANDS.indexOf(bandOfRating(r)) > BANDS.indexOf(bandOfRating(from))) celebrate(bandOfRating(r));
    }
    let n = 0;
    if (st.ccAuto !== false || opts.games) {
      const res = await ccImport(user, local.last || 0, local.last ? 50 : 10, !!local.last || opts.pay); // the first games after linking are old ones, so they earn nothing
      n = res.n; local.last = res.newest;
      if (n) msg.push(`${n} new game${n > 1 ? 's' : ''}`);
      if (!local.fix2 && S.games.length) { const f = await ccRepairAll(user); if (f) msg.push(`${f} game${f > 1 ? 's' : ''} restored in full`); rerender(); }
      local.fix2 = 1; // one pass over recent games: full moves and clocks
    }
    local.checked = Date.now(); local.err = null;
    await DB.put('kv', local, 'cc');
    if (n) rerender();
    if (msg.length && !$('.conf-fx')) toast('chess.com: ' + msg.join(', '));
    else if (!opts.quiet && !$('.conf-fx')) toast('chess.com: everything is up to date');
    return { rating: r, games: n };
  } catch (e) {
    try { const local = (await DB.get('kv', 'cc')) || {}; local.err = e.message; local.checked = Date.now(); await DB.put('kv', local, 'cc'); } catch (e2) { /* ignore */ }
    if (!opts.quiet) toast(e.message);
    if (opts.throw) throw e;
    return null;
  } finally { CC.busy = false; }
}
function setRatingQuiet(r) {
  S.settings.rating = r; logRating(r); saveSettings();
  setBand(bandOfRating(r));
}
function ccSheet(back) {
  const st = S.settings;
  openSheet(`<h3>Link chess.com</h3>
    <p class="mute small">Only your public username is needed; no password. Your rating keeps your graduation bar up to date and your latest games land in Games, ready for a Stockfish review.</p>
    <label class="field"><span>chess.com username</span><input class="input" id="ccUser" value="${esc(st.ccUser || '')}" maxlength="40" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="e.g. hikaru"></label>
    <div class="field"><span>Rating to follow</span><div class="seg" role="radiogroup" aria-label="Rating to follow">${CC_TYPES.map(([k, l]) => `<button type="button" role="radio" data-cct="${k}">${l}</button>`).join('')}</div></div>
    <label class="check-row"><input type="checkbox" id="ccAuto" ${st.ccAuto === false ? '' : 'checked'}> Import my new games automatically</label>
    <p class="mute small" id="ccMsg" role="status"></p>
    <div class="acts"><button class="btn ghost" id="ccCancel">${back ? 'Back' : 'Cancel'}</button><button class="btn primary" id="ccGo">Link account</button></div>`, s => {
    let type = st.ccType || 'rapid';
    const draw = () => $$('[data-cct]', s).forEach(b => { const on = b.dataset.cct === type; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    $$('[data-cct]', s).forEach(b => b.onclick = () => { type = b.dataset.cct; draw(); });
    draw();
    const done = () => { closeSheet(); if (back) openSettings(); };
    $('#ccCancel', s).onclick = done;
    $('#ccGo', s).onclick = async () => {
      const u = $('#ccUser', s).value.trim().replace(/^@/, '');
      if (!/^[A-Za-z0-9_-]{2,40}$/.test(u)) { $('#ccMsg', s).textContent = 'Enter your chess.com username (letters, numbers, - and _).'; return; }
      const btn = $('#ccGo', s); btn.disabled = true; btn.textContent = 'Checking…'; $('#ccMsg', s).textContent = '';
      try { await ccGet('player/' + encodeURIComponent(u.toLowerCase())); }
      catch (e) { $('#ccMsg', s).textContent = e.message; btn.disabled = false; btn.textContent = 'Link account'; return; }
      st.ccUser = u.toLowerCase(); st.ccType = type; st.ccAuto = $('#ccAuto', s).checked; saveSettings();
      closeSheet();
      await ccCheck({ games: true });
      if (back && !$('.conf-fx')) openSettings();
    };
  });
}
function bootCC() {
  const due = async () => {
    if (!S.settings.ccUser || document.hidden || !navigator.onLine) return;
    const local = (await DB.get('kv', 'cc')) || {};
    if (local.user !== S.settings.ccUser || Date.now() - (local.checked || 0) > (local.fix2 || S.settings.ccAuto === false ? 3 * 3600 : 300) * 1000) ccCheck({ quiet: true });
  };
  document.addEventListener('visibilitychange', due);
  setTimeout(due, 2500);
}

/* ---------------- sounds: synthesised styles, plus sample sets from Lichess (sounds/README.txt) ---------------- */
const PIECE_SOUNDS = [['wood', 'Wood'], ['soft', 'Soft'], ['piano', 'Piano'], ['nes', 'Retro'], ['sfx', 'Arcade'], ['futuristic', 'Futuristic']];
const MATE_SOUNDS = [['chime', 'Chime'], ['fanfare', 'Fanfare'], ['piano', 'Piano'], ['retro', 'Retro'], ['arcade', 'Arcade'], ['futuristic', 'Futuristic'], ['boom', 'Boom']];
const SYNTH_PIECES = new Set(['wood', 'soft']), SYNTH_MATES = new Set(['chime', 'fanfare']);
const Sound = {
  ctx: null, buf: {}, wait: {},
  on() { return S.settings.sound !== false; },
  set() { const v = S.settings.soundSet; return PIECE_SOUNDS.some(x => x[0] === v) ? v : 'soft'; },
  mate() { const v = S.settings.mateSound; return MATE_SOUNDS.some(x => x[0] === v) ? v : 'chime'; },
  // decoded audio files, fetched once (the service worker keeps them offline)
  load(url) {
    if (this.buf[url] || this.wait[url]) return this.wait[url];
    const c = this.ac(); if (!c) return null;
    this.wait[url] = fetch(url).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(a => new Promise((ok, no) => c.decodeAudioData(a, ok, no))).then(b => { this.buf[url] = b; return b; }).catch(() => { delete this.wait[url]; return null; });
    return this.wait[url];
  },
  preload() { const st = this.set(), m = this.mate(); if (!SYNTH_PIECES.has(st)) ['move', 'capture', 'check'].forEach(k => this.load(`sounds/${st}/${k}.mp3`)); if (!SYNTH_MATES.has(m)) this.load(`sounds/mate/${m}.mp3`); },
  sample(url, vol = 0.9) { // true if it played
    const b = this.buf[url]; if (!b) { this.load(url); return false; }
    const c = this.ctx, src = c.createBufferSource(), g = c.createGain(); src.buffer = b; g.gain.value = vol; src.connect(g).connect(c.destination); src.start(); return true;
  },
  ac() {
    try {
      if (!this.ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; this.ctx = new A(); }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    } catch (e) { return null; }
  },
  tone(f, t, dur, type, vol, f2) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  },
  knock(t, vol, pitch) { // a wooden "tock": a short filtered click plus a low thump
    const c = this.ctx, n = Math.floor(c.sampleRate * 0.05), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
    const src = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
    src.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = 1500 * pitch; bp.Q.value = 1.4;
    g.gain.value = vol; src.connect(bp).connect(g).connect(c.destination); src.start(t);
    this.tone(190 * pitch, t, 0.09, 'sine', vol * 0.5, 120 * pitch);
  },
  play(kind, force) {
    if (!this.on() && !force) return;
    const c = this.ac(); if (!c) return;
    const t = c.currentTime + 0.01;
    try {
      if (kind === 'mate') {
        const m = this.mate();
        if (m === 'fanfare') { [523, 659, 784].forEach((f, i) => this.tone(f, t + i * 0.11, 0.18, 'triangle', 0.11)); this.tone(1047, t + 0.33, 0.7, 'triangle', 0.12); this.tone(523, t + 0.33, 0.7, 'sine', 0.06); return; }
        if (m === 'chime' || !this.sample(`sounds/mate/${m}.mp3`)) kind = 'end';
        else return;
      }
      const st = this.set();
      if (!SYNTH_PIECES.has(st) && ['move', 'capture', 'castle', 'check', 'promote'].includes(kind)) {
        const f = kind === 'capture' ? 'capture' : kind === 'check' ? 'check' : 'move';
        if (this.sample(`sounds/${st}/${f}.mp3`)) return;
      }
      if (st === 'soft' && ['move', 'capture', 'castle'].includes(kind)) {
        if (kind === 'capture') { this.knock(t, 0.5, 1.5); this.knock(t + 0.045, 0.25, 1.9); }
        else if (kind === 'castle') { this.knock(t, 0.3, 1.6); this.knock(t + 0.11, 0.3, 1.7); }
        else this.knock(t, 0.3, 1.7);
        return;
      }
      if (kind === 'move') this.knock(t, 0.55, 1);
      else if (kind === 'capture') { this.knock(t, 0.9, 0.8); this.knock(t + 0.05, 0.45, 1.25); }
      else if (kind === 'castle') { this.knock(t, 0.5, 1); this.knock(t + 0.12, 0.5, 1.08); }
      else if (kind === 'check') { this.knock(t, 0.55, 1); this.tone(880, t + 0.03, 0.22, 'sine', 0.1); }
      else if (kind === 'promote') { this.knock(t, 0.5, 1); this.tone(660, t + 0.04, 0.14, 'triangle', 0.12); this.tone(990, t + 0.15, 0.24, 'triangle', 0.12); }
      else if (kind === 'end') { [523, 659, 784].forEach((f, i) => this.tone(f, t + i * 0.09, 0.6, 'sine', 0.08)); }
      else if (kind === 'correct') { this.tone(784, t, 0.12, 'sine', 0.1); this.tone(1175, t + 0.1, 0.22, 'sine', 0.1); }
      else if (kind === 'wrong') this.tone(240, t, 0.22, 'triangle', 0.09, 170);
    } catch (e) { /* audio is optional */ }
  }
};
document.addEventListener('pointerdown', () => Sound.preload(), { once: true, capture: true });
window.ChessSound = {
  move(m, c) {
    if (!m) return;
    Sound.play(c.in_checkmate() ? 'mate' : c.in_check() ? 'check' : m.flags.includes('p') ? 'promote' : /[kq]/.test(m.flags) ? 'castle' : /[ce]/.test(m.flags) ? 'capture' : 'move');
  }
};

/* ---------------- guess the move: the best moves the game missed ---------------- */
const GM = { on: false, prep: null };
const GM_MAX = 10;
// how much a tried move gives away (in winning chances) compared with the best one; null when Stockfish can't say
async function tryLoss(fen, ev, m) {
  try {
    const E = EV(); if (!E || !(await E.start())) return null;
    const w = fen.split(' ')[1] === 'w', c = new Chess(fen); c.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' });
    const r = await E.analyse(c.fen(), { depth: E.state.slow ? 10 : 14, multipv: 1 });
    if (r.cancelled || !r.lines[0]) return null;
    const pov = x => w ? x : 100 - x; return pov(E.winPct(ev)) - pov(E.winPct(r.lines[0]));
  } catch (e) { return null; }
}
const isBest = (uci, best) => uci === best || (uci === best.slice(0, 4) && (!best[4] || best[4] === 'q'));
// the critical moments: mistakes and blunders, or the inaccuracies of a clean game; the ten biggest, in game order
function gmMoments(rv, main, side) {
  const all = rv.marks.map((m, i) => ({ m, i, turn: rv.fens[i].split(' ')[1] })).filter(x => x.m && x.m.cls !== 'best' && x.m.best && x.m.bestSan && (side === 'both' || x.turn === side));
  let l = all.filter(x => x.m.loss >= 10); if (!l.length) l = all.filter(x => x.m.loss >= 5);
  return l.sort((a, b) => b.m.loss - a.m.loss).slice(0, GM_MAX).sort((a, b) => a.i - b.i).map(({ m, i, turn }) => ({ ply: i, turn, fen: rv.fens[i], best: m.best, bestSan: m.bestSan, cls: m.cls, ev: rv.evals[i], played: main[i] }));
}
function guessSheet() {
  const bd = BV.board; if (!bd) return;
  if (bd.main.length < 2) { toast('Load a game with some moves first'); return; }
  if (AN.running) { toast('Stockfish is still reviewing this game'); return; }
  const h = (BV.game && BV.game.headers) || {}, rv = AN.review;
  const def = (BV.game && mySide(BV.game)) || 'both', best = gmBest(BV.game);
  openSheet(`<h3>Guess the move</h3>
    <p class="mute small">Stockfish finds the critical moments where a better move was missed. Your job is to find the best move.${rv ? '' : ' It checks the game first, which takes a little while.'}</p>
    <div class="field"><span>Missed chances of</span><div class="seg" role="radiogroup" aria-label="Side">${[['w', h.White && h.White !== '?' ? h.White : 'White'], ['b', h.Black && h.Black !== '?' ? h.Black : 'Black'], ['both', 'Both']].map(([k, l]) => `<button type="button" role="radio" data-side="${k}" class="${k === def ? 'on' : ''}" aria-checked="${k === def}">${esc(l)}${rv ? ` (${gmMoments(rv, bd.main, k).length})` : ''}</button>`).join('')}</div></div>
    ${best != null ? `<p class="small">Your best on this game: <b>${best}%</b></p>` : ''}
    <div class="acts"><button class="btn ghost" id="gmCancel">Cancel</button><button class="btn primary" id="gmGo">${icon('target')} Start</button></div>`, s => {
    let side = def;
    $$('[data-side]', s).forEach(b => b.onclick = () => { side = b.dataset.side; $$('[data-side]', s).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', String(x === b)); }); });
    $('#gmCancel', s).onclick = closeSheet;
    $('#gmGo', s).onclick = () => { closeSheet(); startGuess(side); };
  });
}
const gmBest = g => g && g.guess && g.guess.v === 2 ? g.guess.best : null; // scores from before v50 counted another game
async function startGuess(side) {
  const bd = BV.board; if (!bd || AN.running) return;
  bd.backToMain(); boardInView();
  if (!AN.review) {
    GM.prep = bd; drawGMPrep();
    await runReview(S.settings.revDepth || 14, true);
    if (GM.prep === bd) GM.prep = null;
    if (BV.board !== bd) return;
    if (!AN.review) { $('#bvEng').dataset.mode = ''; anPos(bd); return; }
  }
  const list = gmMoments(AN.review, bd.main, side);
  if (!list.length) { toast(side === 'both' ? 'No missed chances in this game' : `No missed chances for ${side === 'w' ? 'White' : 'Black'} here. Well played!`); anPos(bd); return; }
  stopAnalysis(); AN.cancel = false;
  Object.assign(GM, { on: true, side, list, i: 0, res: [], over: false, back: bd.ply, marks: bd.marks });
  bd.marks = null; bd.opts.noAnn = true;
  if (side !== 'both' && (side === 'b') !== !!bd.flipped) bd.flip();
  gmGo(0);
}
function gmGo(k) {
  const bd = BV.board, q = GM.list[k]; if (!bd || !q) return;
  Object.assign(GM, { i: k, tries: 0, hint: false, busy: false, done: false, fb: null });
  bd.intercept = null; bd.backToMain(); bd.maxPly = q.ply; bd.go(q.ply); bd.setArrows([]);
  bd.intercept = guessMove;
  drawGM();
}
const gmPlayed = q => `The game went ${q.played}, ${q.cls === 'inaccuracy' ? 'an' : 'a'} ${q.cls}.`;
async function guessMove(m) {
  const bd = BV.board, q = GM.list && GM.list[GM.i]; if (!bd || !GM.on || GM.busy || GM.done || GM.over) return;
  if (bd.ply !== q.ply) { bd.go(q.ply); toast('Back at the moment to solve'); return; }
  GM.tries++;
  const uci = m.from + m.to + (m.promotion && m.promotion !== 'q' ? m.promotion : '');
  let good = isBest(uci, q.best), alt = false, loss = null;
  if (!good) {
    GM.busy = true; GM.fb = { cls: 'wait', text: `${m.san}? Checking it with Stockfish…` };
    bd.setArrows([{ from: m.from, to: m.to, color: '#e06c5a', opacity: .8 }]); drawGM();
    loss = await tryLoss(q.fen, q.ev, m);
    if (!GM.on || BV.board !== bd || GM.list[GM.i] !== q) return;
    GM.busy = false; bd.setArrows([]);
    if (loss != null && loss < 3) good = alt = true;
  }
  if (good) {
    gmDone(uci, GM.tries === 1 && !GM.hint ? 100 : 50);
    if (alt) bd.setArrows([{ from: q.best.slice(0, 2), to: q.best.slice(2, 4), color: '#81b64c', opacity: .55, w: .12 }]);
    GM.fb = { cls: 'best', text: `${alt ? `${m.san} is just as good as Stockfish's ${q.bestSan}.` : `Correct! ${q.bestSan} is the best move.`} ${gmPlayed(q)}` };
    Sound.play('correct');
  } else {
    GM.fb = { cls: 'blunder', text: m.san === q.played ? `${m.san} is what was played, and there is something better. Try again.` : loss == null ? `${m.san} isn't the best move. Try again.` : `${m.san} gives away ground. Try again.` };
    Sound.play('wrong');
  }
  drawGM();
}
function gmDone(uci, score) { const bd = BV.board; GM.done = true; GM.res.push(score); bd.intercept = null; bd.playUci(uci); }
function gmHint() {
  const bd = BV.board, q = GM.list[GM.i]; if (!bd || !GM.on || GM.busy || GM.done) return;
  if (bd.ply !== q.ply) bd.go(q.ply);
  GM.hint = true; bd.sel = q.best.slice(0, 2); bd.render();
  GM.fb = { cls: 'wait', text: `Hint: move the piece on ${q.best.slice(0, 2)}.` }; drawGM();
}
function gmShow() {
  const q = GM.list[GM.i]; if (!BV.board || !GM.on || GM.busy || GM.done) return;
  if (BV.board.ply !== q.ply) BV.board.go(q.ply);
  gmDone(q.best, 0); GM.fb = { cls: 'miss', text: `The best move was ${q.bestSan}. ${gmPlayed(q)}` }; drawGM();
}
function finishGuess() {
  const bd = BV.board, n = GM.res.length, got = GM.res.filter(x => x).length, score = Math.round(GM.res.reduce((a, b) => a + b, 0) / n), g = BV.game;
  GM.over = true; bd.intercept = null; bd.backToMain(); bd.setArrows([]);
  if (g) { g.guess = { v: 2, best: Math.max(gmBest(g) || 0, score), last: score, side: GM.side, at: Date.now() }; saveGame(g); }
  const first = GM.res.filter(x => x === 100).length;
  GM.fb = { cls: 'done', text: `You found ${got} of ${n} best move${n > 1 ? 's' : ''}, ${first} at the first try. Score: ${score}%.` };
  Sound.play('end'); drawGM();
}
function exitGuess() {
  const bd = BV.board, { marks, back } = GM;
  Object.assign(GM, { on: false, over: false, done: false, busy: false, list: null });
  if (bd) { bd.intercept = null; bd.backToMain(); bd.maxPly = Infinity; bd.opts.noAnn = false; bd.marks = marks || null; bd.setArrows([]); bd.go(Math.min(back || 0, bd.main.length)); bd.render(); renderBVSide(); anPos(bd); }
}
function drawGMPrep() {
  const el = $('#bvEng'); if (!el) return;
  if (el.dataset.mode !== 'prep') {
    el.dataset.mode = 'prep';
    el.innerHTML = `<div class="gm"><div class="gm-top"><span class="gm-ic">${icon('target')}</span><b class="grow">Finding the critical moments…</b><button class="btn sm ghost" id="gmStop">Cancel</button></div><div class="rv-bar"><div id="gmProg" style="width:0"></div></div></div>`;
    $('#gmStop', el).onclick = () => { AN.cancel = true; EV().stop(); };
  }
  $('#gmProg', el).style.width = (AN.prog * 100).toFixed(1) + '%';
}
function drawGM() {
  const el = $('#bvEng'), bd = BV.board; if (!el || !bd || !GM.on) return;
  el.dataset.mode = 'gm';
  const q = GM.list[GM.i], n = GM.list.length, fb = GM.fb, lab = K.moveLabel(bd.startFen, q.ply), who = q.turn === 'w' ? 'White' : 'Black', last = GM.i === n - 1;
  el.innerHTML = `<div class="gm">
    <div class="gm-top"><span class="gm-ic">${icon('target')}</span><b class="grow">Find the best move</b><span class="gm-score">${GM.i + 1}<small> of ${n}</small></span><button class="btn sm ghost" id="gmExit">${GM.over ? 'Done' : 'Stop'}</button></div>
    <div class="gm-fb gm-${fb ? fb.cls : 'idle'}">${esc(fb ? fb.text : `Critical moment: ${who} missed the best move here. What would you play?`)}</div>
    <div class="gm-prompt">${GM.over ? 'Want another go?' : GM.busy ? 'Thinking…' : `Move ${lab.n} · <b>${who}</b>${GM.done ? '' : ' to play'}`}</div>
    <div class="gm-acts">${GM.over ? `<button class="btn sm primary" id="gmAgain">${icon('target')} Try again</button>`
      : GM.done ? `<button class="btn sm primary" id="gmNext">${last ? 'See your score' : 'Next moment'}</button>`
      : `<button class="btn sm" id="gmHint" ${GM.busy || GM.hint ? 'disabled' : ''}>Hint</button><button class="btn sm ghost" id="gmShow" ${GM.busy ? 'disabled' : ''}>Show the move</button>`}</div></div>`;
  const on = (id, f) => { const b = $('#' + id, el); if (b) b.onclick = f; };
  on('gmExit', exitGuess); on('gmHint', gmHint); on('gmShow', gmShow);
  on('gmNext', () => last ? finishGuess() : gmGo(GM.i + 1));
  on('gmAgain', () => { const s = GM.side; exitGuess(); startGuess(s); });
}

/* ---------------- Stockfish: live analysis + game review ---------------- */
const AN = { t: 0, fen: '', res: null, review: null, running: false, cancel: false, prog: 0 };
const QUAL = {
  best: { sym: '★', label: 'Best move', name: 'Best' },
  excellent: { sym: '!', label: 'Excellent', name: 'Excellent' },
  good: { sym: '✓', label: 'Good', name: 'Good' },
  inaccuracy: { sym: '?!', label: 'Inaccuracy', name: 'Inaccuracy', list: true },
  mistake: { sym: '?', label: 'Mistake', name: 'Mistake', list: true },
  blunder: { sym: '??', label: 'Blunder', name: 'Blunder', list: true }
};
const engOn = () => S.settings.engine !== false;
const EV = () => window.Engine;
function anPos(bd) {
  if (bd !== BV.board) return;
  clearTimeout(AN.t);
  if (GM.prep === bd) return;
  if (GM.on) { drawGM(); return; }
  if (PZ.on) { drawPZ(); return; }
  drawEval(bd);
  renderVerdict();
  if (!engOn() || AN.running || !EV()) return;
  const fen = bd.curFen();
  AN.t = setTimeout(() => {
    if (BV.board !== bd || bd.curFen() !== fen) return;
    AN.fen = fen; AN.res = null;
    const E = EV(), depth = E.state.slow ? 12 : 18;
    E.analyse(fen, { depth, multipv: 2, onInfo: r => { if (AN.fen === fen && BV.board === bd) { AN.res = r; drawEval(bd); } } })
      .then(r => { if (AN.fen === fen && BV.board === bd && !r.cancelled) { AN.res = r; drawEval(bd); } })
      .catch(() => drawEval(bd));
    drawEval(bd);
  }, 140);
}
function stopAnalysis() { clearTimeout(AN.t); AN.fen = ''; AN.res = null; AN.cancel = true; if (EV()) EV().stop(); }
function evalBar(line) {
  const E = EV(); const wp = E.winPct(line);
  return `<div class="ebar" role="img" aria-label="Evaluation ${esc(E.fmt(line))}"><div class="ebar-w" style="width:${wp.toFixed(1)}%"></div><span class="ebar-v ${wp >= 50 ? 'r' : 'l'}">${esc(E.fmt(line))}</span></div>`;
}
function pvText(fen, pv, n) {
  const sans = EV().uciToSan(fen, pv, n);
  return K.sanText(fen, sans, 0, sans.length);
}
function drawEval(bd) {
  const el = $('#bvEng'); if (!el || bd !== BV.board) return;
  if (GM.prep === bd) { drawGMPrep(); return; }
  if (GM.on) { drawGM(); return; }
  if (PZ.on) { drawPZ(); return; }
  const E = EV();
  if (!E) { el.innerHTML = ''; return; }
  const fen = bd.curFen();
  const mode = !engOn() ? 'off' : E.state.failed ? 'failed' : 'on';
  // The panel is built once per mode and then updated in place, so a tap on a line is never
  // lost to a redraw while Stockfish is still thinking.
  if (el.dataset.mode !== mode) {
    el.dataset.mode = mode;
    const tog = `<button class="eng-tog" id="engTog" role="switch" aria-label="Stockfish analysis"><span></span></button>`;
    el.innerHTML = mode === 'off' ? `<div class="eng-top">${tog}<span class="mute small grow">Stockfish is off. Turn it on to see the best moves.</span></div>`
      : mode === 'failed' ? `<div class="eng-top">${tog}<span class="small grow" style="color:var(--red)">Stockfish couldn't start in this browser. Try again after reopening the app.</span></div>`
      : `<div class="eng-top">${tog}<div class="ebar" role="img"><div class="ebar-w" style="width:50%"></div><span class="ebar-v"></span></div><span class="eng-d"></span></div>
         <div class="eng-lines">${[0, 1].map(k => `<button class="eng-line" data-pv="${k}"><b class="ev"></b><span></span></button>`).join('')}</div>`;
    $('#engTog', el).onclick = () => {
      S.settings.engine = !engOn(); saveSettings();
      if (!engOn()) { stopAnalysis(); BV.board && BV.board.setArrows([]); }
      if (BV.board) anPos(BV.board);
    };
    el.onclick = e => { const b = e.target.closest('[data-pv]'); if (!b || b.classList.contains('ph') || !BV.board) return; const l = (AN.shown || [])[+b.dataset.pv]; if (l && l.pv && l.pv[0]) BV.board.playUci(l.pv[0]); };
  }
  const tg = $('#engTog', el); tg.classList.toggle('on', engOn()); tg.setAttribute('aria-checked', String(engOn()));
  if (mode !== 'on') { AN.shown = []; bd.setArrows([]); }
  else {
    const rv = AN.review && !bd.exploring() ? AN.review.evals[bd.ply] : null;
    const live = AN.res && AN.res.fen === fen ? AN.res : null;
    let over = '', fin = null;
    try { const c = new Chess(fen); if (c.in_checkmate()) { over = 'Checkmate'; fin = { mated: c.turn(), cp: null, mate: null, pv: [] }; } else if (c.in_draw() || c.in_stalemate()) { over = 'Draw'; fin = { cp: 0, mate: null, pv: [] }; } } catch (e) { /* */ }
    const lines = fin ? [fin] : live ? live.lines : (rv ? [rv] : []);
    AN.shown = lines;
    const top = lines[0];
    const bar = $('.ebar', el), v = $('.ebar-v', el);
    bar.classList.toggle('idle', !top);
    const wp = top ? E.winPct(top) : 50;
    $('.ebar-w', bar).style.width = wp.toFixed(1) + '%';
    v.textContent = top ? E.fmt(top) : ''; v.className = 'ebar-v ' + (wp >= 50 ? 'r' : 'l');
    bar.setAttribute('aria-label', top ? 'Evaluation ' + E.fmt(top) : 'Evaluation pending');
    $('.eng-d', el).textContent = over || (AN.running ? 'Reviewing…' : !E.state.ready ? 'Starting Stockfish…' : live ? `Depth ${live.depth}` : 'Thinking…');
    $$('[data-pv]', el).forEach((b, k) => {
      const l = lines[k], has = l && l.pv && l.pv.length;
      // keep the slot (no layout change) so the board below never moves between moves
      const gone = !has && (!!over || (k === 1 && !!top && !live));
      b.classList.toggle('gone', gone); b.setAttribute('aria-hidden', String(gone)); b.tabIndex = gone ? -1 : 0;
      b.classList.toggle('ph', !has);
      const ev = $('.ev', b), sp = $('span', b);
      ev.textContent = has ? E.fmt(l) : '…'; ev.className = 'ev' + (has ? (E.cpOf(l) >= 0 ? ' w' : ' b') : '');
      sp.textContent = has ? pvText(fen, l.pv, 10) : '';
    });
    const arrows = [];
    lines.slice(0, 2).forEach((l, k) => { if (l && l.pv && l.pv[0]) arrows.push({ from: l.pv[0].slice(0, 2), to: l.pv[0].slice(2, 4), color: k ? '#8db4e8' : '#4c94f0', opacity: k ? .55 : .85, w: k ? .12 : .17 }); });
    bd.setArrows(arrows);
  }
  if (engOn() && !E.state.ready && !E.state.failed && !E.state.starting) E.start().then(() => { if (BV.board === bd) anPos(bd); });
}

/* review */
const reviewKey = bd => (bd.startFen || K.START) + '|' + bd.main.join(' ');
function classify(evals, fens, moves) {
  const E = EV(), marks = [], acc = { w: [], b: [] }, cnt = { w: {}, b: {} };
  for (let i = 0; i < moves.length; i++) {
    const a = evals[i], b = evals[i + 1]; if (!a || !b) { marks.push(null); continue; }
    const side = fens[i].split(' ')[1];
    const pov = x => side === 'w' ? x : 100 - x;
    const loss = Math.max(0, pov(E.winPct(a)) - pov(E.winPct(b)));
    const c = new Chess(fens[i]); const m = (c.move(moves[i]) || c.move(moves[i], { sloppy: true }));
    const played = m ? m.from + m.to + (m.promotion && m.promotion !== 'q' ? m.promotion : '') : '';
    const best = a.best || '';
    let cls = best && (played === best || played === best.slice(0, 4) && (!best[4] || best[4] === 'q')) ? 'best'
      : loss < 2 ? 'excellent' : loss < 5 ? 'good' : loss < 10 ? 'inaccuracy' : loss < 20 ? 'mistake' : 'blunder';
    const q = QUAL[cls];
    marks.push({ cls, sym: q.sym, label: q.label, list: !!q.list, loss, best, bestSan: best ? E.uciToSan(fens[i], [best], 1)[0] : '' });
    acc[side].push(Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669)));
    cnt[side][cls] = (cnt[side][cls] || 0) + 1;
  }
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : null;
  return { marks, acc: { w: avg(acc.w), b: avg(acc.b) }, cnt };
}
function keepReview(g) {
  const r = AN.review; if (!r || !BV.board || r.key !== reviewKey(BV.board)) return;
  g.review = { key: r.key, depth: r.depth, evals: r.evals, at: r.at, engine: r.engine, acc: r.acc }; saveGame(g); xpSoon();
}
function reviewFens(bd) {
  const c = new Chess(bd.startFen); const f = [c.fen()];
  for (const m of bd.main) { if (!(c.move(m) || c.move(m, { sloppy: true }))) break; f.push(c.fen()); }
  return f;
}
function applyReview(rv) {
  const bd = BV.board; if (!bd) return;
  const fens = reviewFens(bd);
  const cl = classify(rv.evals, fens, bd.main);
  AN.review = Object.assign({}, rv, cl, { fens });
  bd.setMarks(cl.marks);
}
async function runReview(depth, quiet) {
  const bd = BV.board; if (!bd || AN.running) return;
  if (GM.on) { toast('Finish or stop Guess the move first'); return; }
  if (PZ.on) { toast('Finish or stop the puzzle first'); return; }
  if (!bd.main.length) { toast('Play or load some moves first'); return; }
  AN.running = true; AN.cancel = false; AN.prog = 0; clearTimeout(AN.t); AN.res = null;
  renderReviewCard(); drawEval(bd);
  const E = EV();
  if (!(await E.start())) { AN.running = false; renderReviewCard(); drawEval(bd); toast("Stockfish couldn't start on this device"); return; }
  const key = reviewKey(bd), fens = reviewFens(bd), evals = [];
  const d = E.state.slow ? Math.min(depth, 10) : depth;
  for (let i = 0; i < fens.length; i++) {
    if (AN.cancel || BV.board !== bd) break;
    let r;
    try { r = await E.analyse(fens[i], { depth: d, multipv: 1 }); } catch (e) { break; }
    if (r.cancelled) break;
    const l = r.lines[0] || { cp: 0, mate: null, pv: [] };
    evals.push({ cp: l.cp, mate: l.mate, mated: l.mated, best: r.best || (l.pv && l.pv[0]) || '', pv: (l.pv || []).slice(0, 8) });
    AN.prog = (i + 1) / fens.length; if (GM.prep === bd) drawGMPrep();
    const pb = $('#rvProg'); if (pb) { pb.style.width = (AN.prog * 100).toFixed(1) + '%'; const pt = $('#rvProgT'); if (pt) pt.textContent = `Move ${Math.ceil(i / 2) || 1} of ${Math.ceil(bd.main.length / 2)}`; }
  }
  const done = evals.length === fens.length && BV.board === bd && reviewKey(bd) === key;
  AN.running = false;
  if (BV.board !== bd) return;
  if (done) {
    const rv = { key, depth: d, evals, at: Date.now(), engine: E.state.name };
    applyReview(rv);
    rv.acc = AN.review.acc;
    if (BV.game) { BV.game.review = rv; saveGame(BV.game); xpSoon(); }
    const np = BV.game ? gamePuzzles(BV.game).length : 0;
    if (!quiet) toast(np ? `Review ready · ${np} puzzle${np > 1 ? 's' : ''} added to Train` : 'Review ready');
  } else if (!AN.cancel) toast('Review stopped');
  renderReviewCard(); anPos(bd);
}
function graphSVG(rv, ply) {
  const E = EV(), n = rv.evals.length - 1; if (n < 1) return '';
  const W = 300, H = 64, x = i => (i / n * W).toFixed(1), y = i => (H - E.winPct(rv.evals[i]) / 100 * H).toFixed(1);
  let d = `M0,${H} `; for (let i = 0; i <= n; i++) d += `L${x(i)},${y(i)} `; d += `L${W},${H} Z`;
  const dots = rv.marks.map((m, i) => m && (m.cls === 'mistake' || m.cls === 'blunder' || m.cls === 'inaccuracy') ? `<circle cx="${x(i + 1)}" cy="${y(i + 1)}" r="3.2" class="q-${m.cls}"/>` : '').join('');
  return `<svg class="rv-graph" id="rvGraph" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Evaluation graph. Tap to jump to a move."><rect width="${W}" height="${H}" class="bg"/><path d="${d}" class="area"/><line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" class="mid"/>${dots}<line id="rvCur" x1="${x(ply)}" x2="${x(ply)}" y1="0" y2="${H}" class="cur"/></svg>`;
}
function renderReviewCard() {
  const el = $('#bvReview'), bd = BV.board; if (!el || !bd) return;
  if (!EV()) { el.hidden = true; return; }
  el.hidden = false;
  const depth = S.settings.revDepth || 14;
  const depthSel = `<label class="rv-depth"><span class="mute small">Strength</span><select class="input" id="rvDepth">${[[10, 'Fast'], [14, 'Normal'], [18, 'Deep (slow)']].map(([v, l]) => `<option value="${v}" ${v === depth ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
  if (AN.running) {
    el.innerHTML = `<div class="row"><b class="grow">Stockfish is reviewing…</b><button class="btn sm ghost" id="rvCancel">Cancel</button></div>
      <div class="rv-bar"><div id="rvProg" style="width:${(AN.prog * 100).toFixed(1)}%"></div></div><p class="mute small" id="rvProgT" style="margin:6px 0 0">Starting…</p>`;
    $('#rvCancel', el).onclick = () => { AN.cancel = true; EV().stop(); };
    return;
  }
  const rv = AN.review;
  if (!rv) {
    el.innerHTML = `<div class="rv-head"><span class="rv-ic">${icon('spark')}</span><div class="grow"><b>Game review</b><p class="mute small" style="margin:2px 0 0">Stockfish checks every move, marks mistakes and blunders, and shows the best move instead.</p></div></div>
      <div class="rv-go">${depthSel}<button class="btn primary" id="rvStart" ${bd.main.length ? '' : 'disabled'}>${icon('spark')} Review game</button></div>`;
  } else {
    const order = ['best', 'excellent', 'good', 'inaccuracy', 'mistake', 'blunder'];
    const a = v => v == null ? '–' : v.toFixed(1);
    el.innerHTML = `<div class="rv-head"><span class="rv-ic">${icon('spark')}</span><div class="grow"><b>Game review</b><p class="mute small" style="margin:2px 0 0">${esc(rv.engine || 'Stockfish')} · depth ${rv.depth}</p></div></div>
      <div class="rv-acc"><div><span class="mute small">White accuracy</span><b class="acc-w">${a(rv.acc.w)}</b></div><div><span class="mute small">Black accuracy</span><b class="acc-b">${a(rv.acc.b)}</b></div></div>
      ${graphSVG(rv, bd.exploring() ? bd.branch : bd.ply)}
      <div id="rvVerdict" class="rv-verdict"></div>
      <table class="rv-tab"><thead><tr><th></th><th>White</th><th>Black</th></tr></thead><tbody>${order.map(k => { const w = rv.cnt.w[k] || 0, b = rv.cnt.b[k] || 0, bt = (sd, n, h, l) => `<button data-qk="${k}" data-qs="${sd}" ${n ? '' : 'disabled'} aria-label="${l}: ${n}. Show on the board">${h}</button>`; return `<tr><td>${bt('', w + b, `<span class="qdot q-${k}">${esc(QUAL[k].sym)}</span>${QUAL[k].name}`, QUAL[k].name)}</td><td>${bt('w', w, w, 'White ' + QUAL[k].name)}</td><td>${bt('b', b, b, 'Black ' + QUAL[k].name)}</td></tr>`; }).join('')}</tbody></table>
      <div class="rv-go">${depthSel}<button class="btn ghost" id="rvStart">Review again</button></div>`;
    $$('[data-qk]', el).forEach(b => b.onclick = () => showClass(b.dataset.qk, b.dataset.qs));
    const g = $('#rvGraph', el);
    g.onclick = e => { const r = g.getBoundingClientRect(); const n = rv.evals.length - 1; bd.backToMain(); bd.go(Math.round((e.clientX - r.left) / r.width * n)); };
  }
  $('#rvDepth', el).onchange = e => { S.settings.revDepth = +e.target.value; saveSettings(); };
  const st = $('#rvStart', el); if (st) st.onclick = () => runReview(+$('#rvDepth', el).value);
  renderVerdict();
}
const boardInView = () => $('.bv-board').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
// put the next move of this kind on the board; tapping again goes on to the one after it, then round to the first
function showClass(cls, side) {
  const bd = BV.board, rv = AN.review; if (!bd || !rv) return;
  if (GM.on || PZ.on) { toast('Finish or stop the puzzle first'); return; }
  const at = rv.marks.map((m, i) => m && m.cls === cls && (!side || rv.fens[i].split(' ')[1] === side) ? i + 1 : 0).filter(Boolean); if (!at.length) return;
  const cur = bd.exploring() ? bd.branch : bd.ply, k = Math.max(0, at.findIndex(p => p > cur)), p = at[k];
  bd.backToMain(); bd.go(p);
  boardInView();
  toast(`${QUAL[cls].name} ${k + 1} of ${at.length}: ${K.sanText(bd.startFen, bd.main, p - 1, 1)}`);
}
function renderVerdict() {
  const bd = BV.board, rv = AN.review, el = $('#rvVerdict'); if (!bd || !el || !rv) return;
  const cur = $('#rvCur'); if (cur) { const n = rv.evals.length - 1, x = ((bd.exploring() ? bd.branch : bd.ply) / n * 300).toFixed(1); cur.setAttribute('x1', x); cur.setAttribute('x2', x); }
  if (bd.exploring()) { el.innerHTML = `<p class="mute small" style="margin:0">You're exploring your own line. <button class="link" id="rvBack">Back to the game</button></p>`; $('#rvBack', el).onclick = () => bd.backToMain(); return; }
  const i = bd.ply - 1, m = rv.marks[i];
  if (i < 0 || !m) { el.innerHTML = `<p class="mute small" style="margin:0">Step through the moves to see Stockfish's verdict on each one, tap the graph, or tap Blunder or any other name below.</p>`; return; }
  const l = K.moveLabel(bd.startFen, i), san = bd.main[i], E = EV();
  const name = `${l.n}${l.black ? '…' : '.'} ${san}`;
  const better = m.cls !== 'best' && m.bestSan;
  el.innerHTML = `<div class="row"><span class="qdot big q-${m.cls}">${esc(m.sym)}</span><div class="grow"><b>${esc(name)}</b> is ${m.cls === 'best' ? 'the best move' : m.cls === 'excellent' ? 'excellent' : m.cls === 'good' ? 'a good move' : 'a' + (m.cls === 'inaccuracy' ? 'n inaccuracy' : ' ' + m.cls)}
    <span class="mute small">· ${esc(E.fmt(rv.evals[i + 1]))}</span>${better ? `<div class="small" style="margin-top:2px">Best was <b>${esc(m.bestSan)}</b> <span class="mute">(${esc(E.fmt(rv.evals[i]))})</span></div>` : ''}</div>
    ${better ? `<button class="btn sm" id="rvShow">Show best</button>` : ''}</div>`;
  const sb = $('#rvShow', el); if (sb) sb.onclick = () => { bd.go(i); bd.playUci(m.best); };
}

/* ---------------- BOOK SHEET ---------------- */
function openBookSheet(id, o = {}) {
  const b = S.books.find(x => x.id === id); if (!b) return;
  const rec = b.recKey && REC[b.recKey];
  const games = S.games.filter(g => g.bookId === b.id);
  openSheet(`<div class="sheet-book"><div style="perspective:900px">${book3d(b, 'div')}</div>
      <div class="grow"><h3>${esc(b.title)}</h3><div class="mute">${esc(b.author || 'Unknown author')}</div>
      <div class="row wrap small" style="margin-top:8px"><span class="chip cat-${esc(b.category)}">${esc(CATS[b.category] || 'Other')}</span>${b.fileId ? `<span class="mute">${esc((b.format || '').toUpperCase())} · ${fmtSize(b.size || 0)}</span>` : '<span class="mute">Paper copy</span>'}</div>
      ${rec ? `<div class="small" style="margin-top:6px;color:var(--pink)">Recommended for ${rankName(rec.bands[0])}${rec.bands.length > 1 ? ' to ' + rankName(rec.bands[rec.bands.length - 1]) : ''}</div>` : ''}</div></div>
    <div class="field"><span>Bookmark: how far you've read</span>
      <div class="prog-row"><input type="range" id="bsProg" min="0" max="100" step="1" value="${b.done ? 100 : Math.floor(b.progress)}" aria-label="Percent read"><output id="bsOut">${b.done ? 100 : Math.floor(b.progress)}%</output></div></div>
    <div class="acts" style="margin-top:0">
      ${b.done ? `<button class="btn ghost" id="bsUndone">Mark not completed</button>` : `<button class="btn gold" id="bsDone">${icon('check')} Mark completed</button>`}
      <button class="btn ghost" id="bsReset">Clear bookmark</button>
    </div>
    <div class="acts">
      ${!b.fileId && b.remoteFile ? '<p class="mute small" style="width:100%;margin:0 0 4px">The book file is on your other device. Attach it here once to read on this device; your bookmark is already synced.</p>' : ''}${b.fileId ? `<button class="btn primary" id="bsRead">${icon('book')} ${b.progress > 0 && !b.done ? 'Continue reading' : 'Read'}</button><button class="btn" id="bsBoard">${icon('board')} Book + board</button>` : `<button class="btn primary" id="bsAttach">${icon('upload')} Attach book file</button>`}
    </div>
    ${games.length ? `<h3 style="font-size:17px;margin-top:18px">Games saved from this book</h3><div style="margin-top:8px">${games.map(g => `<button class="btn ghost sm" style="margin:0 6px 6px 0" data-game="${esc(g.id)}">${icon('knight')} ${esc(g.name)}</button>`).join('')}</div>` : ''}
    <details style="margin-top:16px" ${o.details ? 'open' : ''}><summary class="mute" style="cursor:pointer;min-height:44px;display:flex;align-items:center">Edit details</summary>
      <label class="field"><span>Title</span><input class="input" id="bsTitle" value="${esc(b.title)}" maxlength="160"></label>
      <label class="field"><span>Author</span><input class="input" id="bsAuthor" value="${esc(b.author)}" maxlength="120"></label>
      <label class="field"><span>Category</span><select class="input" id="bsCat">${Object.entries(CATS).map(([k, l]) => `<option value="${k}" ${b.category === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <div class="acts"><button class="btn primary" id="bsSaveD">Save details</button>${b.fileId ? `<button class="btn" id="bsReplace">${icon('upload')} Replace file</button>` : ''}${b.cover ? '<button class="btn ghost" id="bsNoCover">Use plain cover</button>' : `<button class="btn ghost" id="bsCover">${icon('edit')} Design the cover</button>`}</div>
    </details>
    <div class="acts"><button class="btn danger" id="bsDel">${icon('trash')} Remove from shelf</button></div>`, s => {
    const pr = $('#bsProg', s), out = $('#bsOut', s);
    const refresh = () => { const f = $('.sheet-book .book', s); if (f) f.outerHTML = book3d(b, 'div'); };
    pr.oninput = () => { out.textContent = pr.value + '%'; };
    pr.onchange = async () => { setProgress(b, +pr.value, true); await saveBook(b); rerender(); openBookSheet(b.id); };
    const d = $('#bsDone', s); if (d) d.onclick = async () => { setDone(b, true); await saveBook(b); rerender(); openBookSheet(b.id); toast('Book Completed!'); };
    const u = $('#bsUndone', s); if (u) u.onclick = async () => { setDone(b, false); await saveBook(b); rerender(); openBookSheet(b.id); };
    $('#bsReset', s).onclick = async () => { setProgress(b, 0, true); b.pos = null; await saveBook(b); rerender(); openBookSheet(b.id); };
    const rd = $('#bsRead', s); if (rd) rd.onclick = () => openReader(b.id);
    const bb = $('#bsBoard', s); if (bb) bb.onclick = () => { R.boardOpen = true; openReader(b.id); };
    const at = $('#bsAttach', s); if (at) at.onclick = () => { attachTarget = b.id; $('#fileAttach').click(); };
    const rp = $('#bsReplace', s); if (rp) rp.onclick = () => { attachTarget = b.id; $('#fileAttach').click(); };
    const cd = $('#bsCover', s); if (cd) cd.onclick = () => coverSheet(b.id);
    const nc = $('#bsNoCover', s); if (nc) nc.onclick = async () => { b.cover = null; await saveBook(b); rerender(); openBookSheet(b.id, { details: true }); };
    $('#bsSaveD', s).onclick = async () => {
      b.title = $('#bsTitle', s).value.trim() || b.title; b.author = $('#bsAuthor', s).value.trim(); b.category = $('#bsCat', s).value;
      await saveBook(b); rerender(); openBookSheet(b.id, { details: true }); toast('Details saved');
    };
    $$('[data-game]', s).forEach(x => x.onclick = () => { closeSheet(); openGame(x.dataset.game); });
    $('#bsDel', s).onclick = async () => {
      closeSheet();
      if (!await confirmSheet('Remove this book?', `“${b.title}” and its file will be removed from this device. Saved games stay in Games.`, 'Remove', true)) return;
      if (b.fileId) { await DB.del('files', b.fileId); DB.del('kv', 'txt:' + b.fileId); DB.del('kv', 'len:' + b.fileId); }
      await DB.del('books', b.id); S.books = S.books.filter(x => x.id !== b.id);
      rerender(); toast('Book removed');
    };
    refresh();
  });
}
let attachTarget = null;

/* ---------------- covers you design yourself, for books without a cover picture: b.cv = { a: design, t, s: words on the cover, i: ink, f: letters }, b.color ---------------- */
const CV_KNIGHT = 'M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.2-2.4C14 4.1 12 3 9.6 3L9 5.2 7 6l.6 2.2L6 9.6l1.2 2c1.8-.9 3-.8 4.6-1.8C10.5 13 8 14.4 8 18z';
const CV_KING = 'M11 2h2v2h2v2h-2v2.2c3.6-1.2 7 .6 7 3.8 0 2.4-1.6 4-3 6H7c-1.400-2-3-3.600-3-6 0-3.200 3.400-5 7-3.800V6H9V4h2zM7 19h10v3H7z';
const CV_CROWN = 'M3 7l4.500 4L12 4l4.500 7L21 7l-1.800 10H4.800zM4.800 18.500h14.400v2H4.800z';
const cvPic = (d, x, y, k, o = .3) => `<path transform="translate(${x} ${y}) scale(${k})" d="${d}" opacity="${o}"/>`;
// each design is drawn on a 100 by 144 page in the colour of the letters
const COVER_ART = [
  ['knight', 'Small knight', () => cvPic(CV_KNIGHT, 58, 92, 1.6)], ['plain', 'Plain', () => ''],
  ['frame', 'Frame', () => '<g fill="none" stroke="currentColor" opacity=".55"><rect x="11" y="6" width="83" height="132" stroke-width="1.6"/><rect x="14.500" y="9.500" width="76" height="125" stroke-width=".6"/></g>' + cvPic(CV_KING, 38.500, 66, 1.200, .6)],
  ['big', 'Big knight', () => cvPic(CV_KNIGHT, 2, 34, 5, .2)], ['king', 'Small king', () => cvPic(CV_KING, 30, 58, 2, .45)], ['crown', 'Crown', () => cvPic(CV_CROWN, 30, 62, 2, .45)],
  ['board', 'Chessboard', () => { let h = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) if ((x + y) % 2) h += `<rect x="${7 + x * 15.500}" y="${70 + y * 15}" width="15.500" height="15" opacity=".17"/>`; return h; }],
  ['stripes', 'Stripes', () => '<g opacity=".15"><path d="M7 84h93v10H7zM7 102h93v10H7zM7 120h93v10H7z"/></g>'],
  ['band', 'Band', () => '<path d="M7 104L100 58v26L7 130z" opacity=".2"/><path d="M7 135L100 89v3L7 138z" opacity=".3"/>'],
  ['rays', 'Rays', () => Array.from({ length: 11 }, (_, i) => { const a = Math.PI + i * Math.PI / 10.500, b = a + .14; return `<path d="M54 144L${54 + 170 * Math.cos(a)} ${144 + 170 * Math.sin(a)}L${54 + 170 * Math.cos(b)} ${144 + 170 * Math.sin(b)}z" opacity=".13"/>`; }).join('')],
  ['stars', 'Night sky', () => Array.from({ length: 26 }, (_, i) => `<circle cx="${10 + i * 37 % 88}" cy="${48 + i * 53 % 92}" r="${.6 + i % 3 * .5}" opacity=".7"/>`).join('') + '<path d="M80 60a13 13 0 1 0 10 20a11 11 0 0 1-10-20z" opacity=".5"/>'],
  ['rings', 'Rings', () => '<g fill="none" stroke="currentColor" stroke-width="2" opacity=".28"><circle cx="72" cy="104" r="14"/><circle cx="72" cy="104" r="26"/><circle cx="72" cy="104" r="38"/><circle cx="72" cy="104" r="50"/></g>']
];
const cvArt = k => `<svg class="cv-art" viewBox="0 0 100 144" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">${(COVER_ART.find(x => x[0] === k) || COVER_ART[0])[2]()}</svg>`;
const CV_INK = [['#ffffff', 'White'], ['#f3dca0', 'Gold'], ['#1b1713', 'Black'], ['#bfe3ff', 'Ice blue']];
const CV_FONT = { theme: 'var(--hf)', serif: '"Young Serif",Georgia,serif', sans: 'Figtree,sans-serif', narrow: '"Barlow Condensed",Figtree,sans-serif', script: 'Yellowtail,cursive' };
const CV_COLORS = PAL.concat(['#1b1b1f', '#7a1626', '#c79a3a', '#d8d0c0', '#c2447e', '#127a78']);
const cvS = b => Object.assign({ a: 'knight', t: b.title, s: b.author || '', i: '#ffffff', f: 'theme' }, b.cv);
function coverSheet(id) {
  const b = S.books.find(x => x.id === id); if (!b) return;
  coverDesign(b, { html: () => book3d(b, 'div'), base: () => pal(b.title), look: () => cvS(b), arts: COVER_ART, inks: CV_INK, done: changed => { if (changed) saveBook(b); rerender(); } });
}
// b: what is changed (cv, color, cover); o: how it is shown, what it starts from, and what to do at the end
function coverDesign(b, o) {
  const was = JSON.stringify([b.cv || null, b.color || null, b.cover || null]);
  openSheet(`<h3>Design the cover</h3><div class="cv-prev" id="cvPrev"></div>
    <label class="field"><span>Title on the cover</span><input class="input" id="cvT" maxlength="160"></label>
    <label class="field"><span>Line at the bottom</span><input class="input" id="cvL" maxlength="120"></label>
    <div class="field"><span>Colour</span><div class="sw-grid" role="radiogroup" aria-label="Colour">${CV_COLORS.map((c, i) => `<button type="button" role="radio" class="sw-c" data-sw="${c}" aria-label="Colour ${i + 1}" style="--c:${c}"></button>`).join('')}<label class="sw-c sw-any" title="Any colour"><input type="color" id="swAny" aria-label="Pick any colour"></label></div></div>
    <div class="field"><span>Design</span><div class="ca-grid cv-grid" role="radiogroup" aria-label="Design">${o.arts.map(([k, l, art]) => `<button type="button" role="radio" class="ca-opt" data-cva="${k}"><span class="ca-th cv-th">${art === true ? `<i class="pc-w${k.slice(3)}"></i>` : cvArt(k)}</span>${l}</button>`).join('')}</div></div>
    <div class="field"><span>Letters</span><div class="seg cv-f" role="radiogroup" aria-label="Letters">${[['theme', 'Theme'], ['serif', 'Serif'], ['sans', 'Clean'], ['narrow', 'Narrow'], ['script', 'Script']].map(([k, l]) => `<button type="button" role="radio" data-cvf="${k}" style="font-family:${esc(CV_FONT[k])}">${l}</button>`).join('')}</div>
      <div class="sw-grid" role="radiogroup" aria-label="Letter colour" style="margin-top:10px">${o.inks.map(([c, l]) => `<button type="button" role="radio" class="sw-c" data-cvi="${c}" aria-label="${l} letters" title="${l}" style="--c:${c}"></button>`).join('')}</div></div>
    <div class="acts"><button class="btn ghost" id="cvReset">Reset</button><label class="btn" style="cursor:pointer">${icon('upload')} Use a photo<input type="file" id="cvPic" accept="image/*" hidden></label><button class="btn primary" id="cvDone">Done</button></div>`, s => {
    const prev = () => { $('#cvPrev', s).innerHTML = o.html(); };
    const draw = () => {
      const p = o.look(), c = b.color || o.base(); prev(); $$('.cv-th', s).forEach(x => { x.style.background = c; x.style.color = p.i; });
      const on = (q, k, v) => $$(q, s).forEach(x => { const y = x.dataset[k] === v; x.classList.toggle('on', y); x.setAttribute('aria-checked', String(y)); });
      on('[data-sw]', 'sw', c); on('[data-cva]', 'cva', p.a); on('[data-cvf]', 'cvf', p.f); on('[data-cvi]', 'cvi', p.i); $('.sw-any', s).classList.toggle('on', !CV_COLORS.includes(c)); $('#swAny', s).value = c;
    };
    const fill = () => { const p = o.look(); $('#cvT', s).value = p.t; $('#cvL', s).value = p.s; };
    const set = q => { b.cv = Object.assign({}, b.cv, q); draw(); };
    const color = c => { b.color = c; draw(); };
    $$('[data-sw]', s).forEach(x => x.onclick = () => color(x.dataset.sw)); $('#swAny', s).oninput = e => color(e.target.value);
    $$('[data-cva]', s).forEach(x => x.onclick = () => set({ a: x.dataset.cva })); $$('[data-cvf]', s).forEach(x => x.onclick = () => set({ f: x.dataset.cvf })); $$('[data-cvi]', s).forEach(x => x.onclick = () => set({ i: x.dataset.cvi }));
    // words are kept only when they differ from the book's own title and author
    const words = (k, own) => e => { const v = e.target.value; b.cv = Object.assign({}, b.cv); if (v === own) delete b.cv[k]; else b.cv[k] = v; prev(); };
    $('#cvT', s).oninput = words('t', b.title); $('#cvL', s).oninput = words('s', b.author || '');
    $('#cvReset', s).onclick = () => { delete b.cv; b.color = null; if (o.reset) o.reset(); fill(); draw(); };
    $('#cvPic', s).onchange = async e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f); try { b.cover = await imgToThumb(u, 320); closeSheet(); } catch (x) { toast('That picture could not be opened'); } URL.revokeObjectURL(u); };
    $('#cvDone', s).onclick = closeSheet; fill(); draw();
  }, () => { o.done(JSON.stringify([b.cv || null, b.color || null, b.cover || null]) !== was); });
}

/* ---------------- RECOMMENDED ---------------- */
function recRow(r, cat) {
  const k = recKey(r[0], r[1]), b = shelfFor(k);
  const st = b ? bookState(b) : null;
  const mini = b && b.cover ? `<img src="${esc(b.cover)}" alt="">` : '';
  const state = !b ? `<button class="btn sm" data-add="${esc(k)}" data-cat="${cat}" aria-label="Add ${esc(r[1])} to shelf">${icon('plus')} Shelf</button>`
    : st === 'done' ? `<span class="tag gold">Completed</span>` : st === 'reading' ? `<span class="tag red">${esc(pctLabel(b))} read</span>` : `<span class="tag" style="background:#3a3835">On shelf</span>`;
  return `<div class="rec"><div class="mini" style="background:${esc(b && b.color || pal(r[1]))}">${mini}</div>
    <button class="info task-btn" style="display:block" data-rec="${esc(k)}" data-cat="${cat}"><h4>${esc(r[1])}</h4><div class="by">${esc(r[0])}</div>${r[2] ? `<div class="note">${esc(r[2])}</div>` : ''}</button>
    <div class="state">${state}</div></div>`;
}
function renderRecs() {
  const band = S.ui.recBand || S.settings.band;
  const q = S.ui.recQuery.trim();
  const v = $('#view');
  v.innerHTML = `${shelfHead('rec')}<p class="sub sh-sub">Chosen by rank (chess.com rapid rating). Add a book to your shelf, then attach the file or track your paper copy.</p>
    <div class="search"><i data-icon="search"></i><input class="input" id="recQ" type="search" placeholder="Search all ranks by title or author" value="${esc(q)}" aria-label="Search recommended books"></div>
    <div class="pills gr" id="bandPills" role="tablist" aria-label="Rank">${BANDS.map(b => `<button class="pill${b === S.settings.band ? ' mine' : ''}${b === band && !q ? ' on' : ''}" data-band="${esc(b)}" role="tab" aria-selected="${b === band && !q}" title="chess.com rapid ${rankCC(b)}${b === S.settings.band ? ' (your rank)' : ''}"${b === S.settings.band ? ` aria-label="${rankName(b)}, your rank"` : ''}>${rankName(b)}</button>`).join('')}</div>
    <div id="recBody"></div>`;
  bindShelfHead(v);
  const body = $('#recBody');
  if (q) {
    const nq = norm(q);
    const hits = Object.values(REC).filter(r => norm(r.title + ' ' + r.author).includes(nq));
    body.innerHTML = `<div class="sect-h"><h2>${hits.length} result${hits.length === 1 ? '' : 's'}</h2></div><div class="rec-list">${hits.map(r => recRow([r.author, r.title, `${rankName(r.bands[0])}${r.bands.length > 1 ? ' to ' + rankName(r.bands[r.bands.length - 1]) : ''}`], r.cat)).join('') || '<div class="empty">No recommended book matches that search.</div>'}</div>`;
  } else {
    const b = window.REC_BANDS.find(x => x.band === band);
    body.innerHTML = `<p class="mute small" id="rankInfo" style="margin:10px 0 0">${rankName(band)} · chess.com rapid ${rankCC(band)}</p>` + [['main', 'Main recommendations'], ['tactics', 'Tactics'], ['endgames', 'Endgames']].filter(([c]) => b[c].length).map(([c, l]) => {
      const dn = b[c].filter(r => { const s = shelfFor(recKey(r[0], r[1])); return s && s.done; }).length;
      return `<div class="sect-h"><h2>${l}</h2><span class="chip cat-${c}">${dn} / ${b[c].length} complete</span></div><div class="rec-list">${b[c].map(r => recRow(r, c)).join('')}</div>`;
    }).join('') + (band !== S.settings.band ? `<div class="acts" style="margin-top:18px"><button class="btn ghost" id="setMyBand">Make ${rankName(band)} my rank</button></div>` : '');
  }
  const qi = $('#recQ');
  qi.oninput = () => { S.ui.recQuery = qi.value; const pos = qi.selectionStart; renderRecs(); paintIcons(v); const n = $('#recQ'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* ignore */ } };
  $$('[data-band]', v).forEach(p => p.onclick = () => { S.ui.recBand = p.dataset.band; S.ui.recQuery = ''; renderRecs(); paintIcons(v); });
  const on = $('#bandPills .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  const mb = $('#setMyBand'); if (mb) mb.onclick = () => { setBand(band); toast(`You are now ${rankName(band)}`); };
  bindRecButtons(body);
}
function bindRecButtons(root) {
  $$('[data-add]', root).forEach(b => b.onclick = e => { e.stopPropagation(); const bk = bookFromRec(b.dataset.add, b.dataset.cat); toast('Added to your shelf'); rerender(); openBookSheet(bk.id); });
  $$('[data-rec]', root).forEach(b => b.onclick = () => openRecSheet(b.dataset.rec, b.dataset.cat));
}
function openRecSheet(k, cat) {
  const r = REC[k]; if (!r) return;
  const b = shelfFor(k);
  if (b) { openBookSheet(b.id); return; }
  openSheet(`<div class="sheet-book"><div style="perspective:900px">${book3d(newBook({ title: r.title, author: r.author }), 'div')}</div>
    <div class="grow"><h3>${esc(r.title)}</h3><div class="mute">${esc(r.author)}</div><div class="small" style="margin-top:8px;color:var(--pink)">Recommended in ${r.bands.length} rank${r.bands.length > 1 ? 's' : ''}: ${esc(r.bands.map(rankName).join(', '))}</div></div></div>
    <div class="acts"><button class="btn primary" id="rsFile">${icon('upload')} Add with book file</button><button class="btn" id="rsPaper">${icon('plus')} Add paper copy</button></div>`, s => {
    $('#rsPaper', s).onclick = () => { const bk = bookFromRec(k, cat); closeSheet(); rerender(); toast('Added to your shelf'); openBookSheet(bk.id); };
    $('#rsFile', s).onclick = () => { const bk = bookFromRec(k, cat); attachTarget = bk.id; closeSheet(); rerender(); $('#fileAttach').click(); };
  });
}

/* ---------------- SEARCH INSIDE BOOKS ---------------- */
const TXT_V = 2;
async function bookParts(b) {
  if (!b.fileId) return null;
  const key = 'txt:' + b.fileId, hit = await DB.get('kv', key);
  if (hit && hit.v === TXT_V) return hit.parts;
  const f = await DB.get('files', b.fileId); if (!f) return null;
  const kind = kindOf(f.name, f.type), blob = f.blob, parts = [];
  const domText = src => {
    let d = new DOMParser().parseFromString(src, 'application/xhtml+xml');
    if (d.querySelector('parsererror')) d = new DOMParser().parseFromString(src, 'text/html');
    $$('p,div,li,br,tr,td,th,h1,h2,h3,h4,h5,h6,blockquote,section,pre,dt,dd', d).forEach(x => x.appendChild(d.createTextNode(' ')));
    $$('script,style', d).forEach(x => x.parentNode.removeChild(x));
    return (d.body || d.documentElement).textContent || '';
  };
  if (kind === 'pdf') {
    const doc = await pdfjsLib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }).promise;
    try {
      for (let i = 1; i <= doc.numPages; i++) {
        const tc = await (await doc.getPage(i)).getTextContent();
        parts.push({ page: i, text: tc.items.map(t => t.str + (t.hasEOL ? '\n' : ' ')).join('') });
      }
    } finally { try { doc.destroy(); } catch (e) { /* ignore */ } }
  } else if (kind === 'epub') {
    const ep = await Epub.open(blob);
    for (let i = 0; i < ep.spine.length; i++) {
      const zf = ep.zip.file(ep.spine[i]) || ep.zip.file(decodeURIComponent(ep.spine[i]));
      if (zf) parts.push({ ch: i, text: domText(await zf.async('string')) });
    }
  } else if (['txt', 'pgn', 'docx', 'md'].includes(kind)) {
    paginate(kind === 'docx' ? await docxText(blob) : await blob.text()).forEach((t, i) => parts.push({ page: i + 1, text: t }));
  } else if (kind === 'html') parts.push({ ch: 0, text: domText(await blob.text()) });
  const clean = parts.map(x => Object.assign(x, { text: x.text.replace(/-\s*\n\s*/g, '').replace(/\s+/g, ' ').trim() })).filter(x => x.text);
  try { await DB.put('kv', { v: TXT_V, parts: clean }, key); } catch (e) { /* ignore */ }
  return clean;
}
const SRCH = { tok: 0 };
function searchSheet(q0 = '') {
  openSheet(`<h3>Search inside books</h3><p class="mute small" style="margin-top:0">Find a word or phrase, like "Lucena" or "minority attack", in every PDF, EPUB, text and Word book on your shelf.</p>
    <div class="search"><i data-icon="search"></i><input class="input" id="bsQ" type="search" placeholder="Search your books" value="${esc(q0)}" aria-label="Search inside books" autofocus enterkeyhint="search"></div>
    <div id="bsStatus" class="mute small" aria-live="polite" style="margin:8px 0"></div><div id="bsRes"></div>`, s => {
    s.classList.add('full');
    const qi = $('#bsQ', s); let t = 0;
    qi.oninput = () => { clearTimeout(t); t = setTimeout(() => runSearch(qi.value, s), 350); };
    qi.onkeydown = e => { if (e.key === 'Enter') { clearTimeout(t); runSearch(qi.value, s); } };
    if (q0) runSearch(q0, s);
  }, () => { SRCH.tok++; });
}
const SR_MAX = 30;
async function runSearch(q, sh) {
  const tok = ++SRCH.tok, st = $('#bsStatus', sh), res = $('#bsRes', sh);
  if (!st || !res || !sh.isConnected) return;
  q = q.trim().replace(/\s+/g, ' ');
  if (q.length < 2) { st.textContent = ''; res.innerHTML = ''; return; }
  const books = S.books.filter(b => b.fileId);
  if (!books.length) { st.textContent = 'No book files on your shelf yet. Add books to search inside them.'; res.innerHTML = ''; return; }
  const ql = q.toLowerCase(), found = [], skipped = [];
  let total = 0, more = false;
  for (let i = 0; i < books.length; i++) {
    const b = books[i];
    if (tok !== SRCH.tok) return;
    st.textContent = `Searching ${b.title} (${i + 1} of ${books.length})…`;
    let parts = null;
    try { parts = await bookParts(b); } catch (e) { parts = null; }
    if (tok !== SRCH.tok) return;
    if (!parts || !parts.length) { skipped.push(b); continue; }
    const hits = [];
    for (const p of parts) {
      const low = p.text.toLowerCase(); let at = low.indexOf(ql);
      while (at >= 0) {
        if (hits.length >= SR_MAX) { more = true; break; }
        hits.push({ loc: p.page != null ? { page: p.page } : { ch: p.ch }, pre: p.text.slice(Math.max(0, at - 70), at), mid: p.text.slice(at, at + q.length), post: p.text.slice(at + q.length, at + q.length + 70), cut: at > 70 });
        at = low.indexOf(ql, at + ql.length);
      }
    }
    if (hits.length) { found.push({ b, hits }); total += hits.length; }
  }
  const lbl = (b, l) => l.page != null ? `Page ${l.page}` : (b.total === 1 ? 'Book' : `Chapter ${l.ch + 1}`);
  st.textContent = total ? `${total}${more ? '+' : ''} match${total > 1 ? 'es' : ''} in ${found.length} book${found.length > 1 ? 's' : ''}` : `No matches for "${q}".`;
  if (skipped.length && !total) st.textContent += ` ${skipped.length} book${skipped.length > 1 ? 's have' : ' has'} no searchable text (scanned pages or a format without text).`;
  res.innerHTML = found.map(({ b, hits }, bi) => `<div class="sr-book"><div class="sr-h"><b>${esc(b.title)}</b><span class="mute small">${hits.length}${hits.length >= SR_MAX ? '+' : ''}</span></div>${hits.map((h, hi) => `<button class="sr-hit" data-sb="${bi}" data-sh="${hi}"><span class="sr-loc">${esc(lbl(b, h.loc))}</span><span class="sr-snip">${h.cut ? '…' : ''}${esc(h.pre)}<mark>${esc(h.mid)}</mark>${esc(h.post)}…</span></button>`).join('')}</div>`).join('')
    + (skipped.length && total ? `<p class="mute small">Not searchable: ${skipped.map(b => esc(b.title)).join(', ')} (no text in the file).</p>` : '');
  $$('[data-sb]', res).forEach(btn => btn.onclick = () => { const f = found[+btn.dataset.sb], h = f.hits[+btn.dataset.sh]; closeSheet(); openReader(f.b.id, { pos: Object.assign({ frac: 0 }, h.loc), seek: q }); });
}
// after opening a book from a search result, mark the first match on the page
function seekText(q, tries = 0) {
  const box = $('#rdContent'); if (!box || $('#reader').hidden) return;
  const ql = q.toLowerCase(), w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const i = n.nodeValue.toLowerCase().indexOf(ql);
    if (i >= 0 && !n.parentElement.closest('.seek')) {
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, Math.min(n.nodeValue.length, i + q.length));
      const m = document.createElement('mark'); m.className = 'seek';
      try { r.surroundContents(m); } catch (e) { return; }
      R.tn = null; showEl(m);
      setTimeout(() => m.classList.add('fade'), 3500);
      return;
    }
  }
  // a phrase can be split across text pieces on a PDF page: fall back to its longest word
  if (tries === 12 && q.includes(' ')) { seekText(q.split(' ').sort((a, b) => b.length - a.length)[0], 13); return; }
  if (tries < 25) setTimeout(() => seekText(q, tries + 1), 200);
}

/* ---------------- ADDING THINGS, AND TRAIN ---------------- */
const saveNotes = () => DB.put('kv', S.notes, 'qnotes');
const newBoard = () => openBoardView({ startFen: K.START, moves: [], ply: 0, meta: {} });
function importSheet() {
  openSheet(`<h3>Import a game</h3><div class="fab-list">
    <button class="fab-act" data-im="file"><span class="fa-ic" style="background:#f2a541">${icon('upload')}</span><span class="grow"><b>PGN file</b><small>One file with one game or many</small></span>${icon('fwd')}</button>
    <button class="fab-act" data-im="paste"><span class="fa-ic" style="background:#f2a541">${icon('keys')}</span><span class="grow"><b>Paste PGN</b><small>Moves copied from anywhere</small></span>${icon('fwd')}</button>
    <button class="fab-act" data-im="cc"><span class="fa-ic" style="background:#81b64c">${icon('link')}</span><span class="grow"><b>chess.com</b><small>${S.settings.ccUser ? 'Fetch your latest games as ' + esc(S.settings.ccUser) : 'Connect your account'}</small></span>${icon('fwd')}</button></div>`, s => {
    $('[data-im="file"]', s).onclick = () => { closeSheet(); $('#filePgn').click(); };
    $('[data-im="paste"]', s).onclick = pastePgnSheet;
    $('[data-im="cc"]', s).onclick = () => { if (S.settings.ccUser) { closeSheet(); toast('Checking chess.com…'); ccCheck({ games: true }); } else ccSheet(); };
  });
}
const playable = () => S.games.filter(g => (g.moves || []).length >= 2);
function pickGuessGame() {
  const gs = playable();
  if (!gs.length) { toast('Import or save a game first'); importSheet(); return; }
  const list = gs.slice().sort((a, b) => Math.max(b.openedAt || 0, b.createdAt || 0) - Math.max(a.openedAt || 0, a.createdAt || 0)).slice(0, 12);
  openSheet(`<h3>Guess the move</h3><p class="mute small">Pick a game and find the best moves it missed.</p><div class="fab-list">${list.map(g => `<button class="fab-act" data-pg="${esc(g.id)}"><span class="mini-board" aria-hidden="true">${K.miniBoardHTML(g.finalFen)}</span><span class="grow"><b>${esc(g.name)}</b><small>${Math.ceil(g.moves.length / 2)} moves${gmBest(g) != null ? ` · best ${gmBest(g)}%` : ''}</small></span>${icon('fwd')}</button>`).join('')}</div>`, s => {
    $$('[data-pg]', s).forEach(b => b.onclick = () => { closeSheet(); openGame(b.dataset.pg); guessSheet(); });
  });
}
function lastGame() {
  const gs = playable(); if (!gs.length) return null;
  const cc = gs.filter(g => g.src === 'chesscom');
  return (cc.length ? cc : gs).slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))[0];
}
function reviewLast() {
  const g = lastGame(); if (!g) { toast('Import or save a game first'); importSheet(); return; }
  openGame(g.id);
  const b = $('[data-bv="review"]'); if (b) b.click();
}
function quickNoteSheet(id) {
  const n = id ? S.notes.find(x => x.id === id) : null;
  openSheet(`<h3>${n ? 'Edit note' : 'Quick note'}</h3><form id="qnForm"><textarea class="input" id="qnText" maxlength="4000" rows="6" placeholder="An idea, a plan, a move to check…" aria-label="Note" autofocus>${esc(n ? n.text : '')}</textarea>
    <div class="acts">${n ? `<button type="button" class="btn danger" id="qnDel">${icon('trash')} Delete</button>` : '<button type="button" class="btn ghost" id="qnCancel">Cancel</button>'}<button class="btn primary">Save note</button></div></form>`, s => {
    $('#qnForm', s).onsubmit = async e => {
      e.preventDefault();
      const text = $('#qnText', s).value.trim(); if (!text) { toast('Write something first'); return; }
      if (n) { n.text = text; n.at = Date.now(); } else S.notes.unshift({ id: uid(), text, at: Date.now() });
      await saveNotes(); closeSheet(); rerender(); toast(n ? 'Note saved' : 'Note saved in Train');
    };
    const c = $('#qnCancel', s); if (c) c.onclick = closeSheet;
    const d = $('#qnDel', s); if (d) d.onclick = async () => { closeSheet(); if (await confirmSheet('Delete this note?', n.text.slice(0, 80), 'Delete', true)) { S.notes = S.notes.filter(x => x.id !== n.id); await saveNotes(); rerender(); toast('Note deleted'); } };
  });
}
/* ---- puzzles from your own blunders ---- */
const PZ = { on: false, p: null, tries: 0, hint: false, busy: false, done: false, fb: null, cache: new Map() };
function mySide(g) {
  const h = g.headers || {}, names = [S.settings.ccUser, S.settings.name].filter(n => n && n !== 'Player').map(n => n.toLowerCase());
  const w = names.includes((h.White || '').toLowerCase()), b = names.includes((h.Black || '').toLowerCase());
  return w && !b ? 'w' : b && !w ? 'b' : null;
}
function gamePuzzles(g) {
  const rv = g.review; if (!rv || !rv.evals || !EV()) return [];
  const key = (g.startFen || K.START) + '|' + (g.moves || []).join(' ');
  if (rv.key !== key) return [];
  const ck = g.id + '|' + rv.at + '|' + (S.settings.ccUser || '') + (S.settings.name || '');
  if (PZ.cache.has(ck)) return PZ.cache.get(ck);
  const c = new Chess(g.startFen || K.START), fens = [c.fen()];
  for (const m of g.moves) { if (!(c.move(m) || c.move(m, { sloppy: true }))) break; fens.push(c.fen()); }
  let out = [];
  try {
    const { marks } = classify(rv.evals, fens, g.moves.slice(0, fens.length - 1)), side = mySide(g);
    marks.forEach((m, i) => {
      if (!m || m.cls !== 'blunder' || !m.best || !m.bestSan) return;
      const turn = fens[i].split(' ')[1];
      if (side && turn !== side) return;
      const lab = K.moveLabel(g.startFen || K.START, i);
      out.push({ id: g.id + ':' + i, gameId: g.id, ply: i, fen: fens[i], turn, best: m.best, bestSan: m.bestSan, played: g.moves[i], loss: m.loss, ev: rv.evals[i], moveNo: lab ? lab.n : Math.floor(i / 2) + 1, name: g.name, at: g.createdAt || 0 });
    });
  } catch (e) { out = []; }
  PZ.cache.set(ck, out);
  return out;
}
const allPuzzles = () => S.games.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).flatMap(gamePuzzles);
const pzState = id => (S.settings.pz || {})[id];
function pzStats() { const all = allPuzzles(), solved = all.filter(p => pzState(p.id) && pzState(p.id).s).length; return { all, solved, left: all.length - solved }; }
function puzzleSheet() {
  const { all, solved } = pzStats();
  if (!all.length) {
    openSheet(`<h3>Puzzles from your games</h3><p>Each blunder found by a Stockfish review becomes a puzzle: find the move you should have played.</p><p class="mute small">${S.games.length ? 'Open one of your games and tap Review to make your first puzzles.' : 'Import your games first, then review them with Stockfish.'}</p>
      <div class="acts">${S.games.length ? `<button class="btn primary" id="pzRev">${icon('spark')} Review my last game</button>` : `<button class="btn primary" id="pzImp">${icon('upload')} Import games</button>`}</div>`, sh => {
      const r = $('#pzRev', sh); if (r) r.onclick = () => { closeSheet(); reviewLast(); };
      const i = $('#pzImp', sh); if (i) i.onclick = importSheet;
    });
    return;
  }
  const next = all.find(p => !(pzState(p.id) || {}).s);
  openSheet(`<h3>Puzzles from your games</h3><p class="mute small">${solved} of ${all.length} solved. Each one is a blunder from your reviewed games: find the better move.</p>
    <div class="acts" style="margin-top:0">${next ? `<button class="btn primary" id="pzNext">${icon('puzzle')} Next unsolved</button>` : '<span class="mute small">All solved! Review more games for new puzzles.</span>'}</div>
    <div class="fab-list">${all.slice(0, 40).map(p => { const st = pzState(p.id) || {}; return `<button class="fab-act" data-pz="${esc(p.id)}"><span class="mini-board" aria-hidden="true">${K.miniBoardHTML(p.fen)}</span><span class="grow"><b>Move ${p.moveNo} · ${p.turn === 'w' ? 'White' : 'Black'} to play</b><small>${esc(p.name)}</small></span>${st.s ? `<span class="pz-ok" aria-label="Solved">${icon('check')}</span>` : ''}${icon('fwd')}</button>`; }).join('')}</div>`, sh => {
    const n = $('#pzNext', sh); if (n) n.onclick = () => { closeSheet(); startPuzzle(next.id); };
    $$('[data-pz]', sh).forEach(b => b.onclick = () => { closeSheet(); startPuzzle(b.dataset.pz); });
  });
}
function startPuzzle(id) {
  const p = allPuzzles().find(x => x.id === id); if (!p) { toast('That puzzle is no longer available'); return; }
  if (!$('#boardView').hidden) closeBoardView();
  openBoardView({ startFen: p.fen, moves: [], ply: 0, meta: {} });
  const bd = BV.board;
  if ((p.turn === 'b') !== bd.flipped) bd.flip();
  Object.assign(PZ, { on: true, p, tries: 0, hint: false, busy: false, done: false, fb: null });
  bd.intercept = m => pzMove(m); bd.setArrows([]);
  renderBVSide();
  drawPZ();
}
function exitPuzzle() {
  const bd = BV.board; PZ.on = false;
  if (bd) { BV.saved = bvKey(); bd.intercept = null; bd.setArrows([]); bd.render(); renderBVSide(); anPos(bd); }
}
function pzMark(solved) {
  const all = S.settings.pz || (S.settings.pz = {}), p = PZ.p, prev = all[p.id] || {};
  if (solved && !prev.s) xpCount(PZ.tries === 1 && !PZ.hint ? 'w' : 'f');
  all[p.id] = { s: prev.s || solved ? 1 : 0, t: (prev.t || 0) + PZ.tries, f: prev.f || (solved && PZ.tries === 1 && !PZ.hint) ? 1 : 0, at: Date.now() };
  saveSettings();
}
async function pzMove(m) {
  const bd = BV.board, p = PZ.p; if (!bd || !PZ.on || PZ.busy || PZ.done) return;
  PZ.tries++;
  const uci = m.from + m.to + (m.promotion && m.promotion !== 'q' ? m.promotion : '');
  let good = isBest(uci, p.best), alt = false, loss = null;
  if (!good) {
    PZ.busy = true; PZ.fb = { cls: 'wait', text: `${m.san}? Checking it with Stockfish…` }; bd.setArrows([{ from: m.from, to: m.to, color: '#e06c5a', opacity: .8 }]); drawPZ();
    loss = await tryLoss(p.fen, p.ev, m);
    PZ.busy = false;
    if (!PZ.on || BV.board !== bd) return;
    if (loss != null && loss < 3) { good = true; alt = true; }
  }
  if (good) {
    PZ.done = true; bd.intercept = null; bd.setArrows([]);
    bd.playUci(uci);
    if (alt) bd.setArrows([{ from: p.best.slice(0, 2), to: p.best.slice(2, 4), color: '#81b64c', opacity: .55, w: .12 }]);
    PZ.fb = { cls: 'best', text: alt ? `${m.san} works too! Stockfish's top choice was ${p.bestSan}. In the game you played ${p.played}.` : `Correct! ${p.bestSan} is the best move. In the game you played ${p.played}.` };
    pzMark(true); Sound.play('correct');
  } else {
    PZ.fb = { cls: 'blunder', text: loss == null ? `${m.san} isn't it. Try again.` : `${m.san} isn't it: it gives away ground. Try again.` };
    Sound.play('wrong');
  }
  drawPZ();
}
function pzHint() { const bd = BV.board, p = PZ.p; if (!bd || !PZ.on || PZ.done) return; PZ.hint = true; bd.sel = p.best.slice(0, 2); bd.render(); PZ.fb = { cls: 'wait', text: `Hint: move the piece on ${p.best.slice(0, 2)}.` }; drawPZ(); }
function pzShow() {
  const bd = BV.board, p = PZ.p; if (!bd || !PZ.on || PZ.done) return;
  PZ.done = true; bd.intercept = null; bd.playUci(p.best); pzMark(false);
  PZ.fb = { cls: 'miss', text: `The best move was ${p.bestSan}. In the game you played ${p.played}. It stays unsolved so you can try it again later.` };
  drawPZ();
}
function pzNextId() { const all = allPuzzles(), i = all.findIndex(x => x.id === PZ.p.id); return (all.slice(i + 1).concat(all.slice(0, i)).find(x => !(pzState(x.id) || {}).s) || {}).id; }
function drawPZ() {
  const el = $('#bvEng'), bd = BV.board, p = PZ.p; if (!el || !bd || !PZ.on) return;
  el.dataset.mode = 'gm';
  const fb = PZ.fb, nx = PZ.done ? pzNextId() : null, { solved, all } = pzStats();
  el.innerHTML = `<div class="gm">
    <div class="gm-top"><span class="gm-ic">${icon('puzzle')}</span><b class="grow">Puzzle</b><span class="gm-score">${solved}<small> / ${all.length} solved</small></span><button class="btn sm ghost" id="pzExit">${PZ.done ? 'Done' : 'Stop'}</button></div>
    <div class="gm-fb gm-${fb ? fb.cls : 'idle'}">${esc(fb ? fb.text : `In the game you played ${p.played} here, a blunder. Find a better move.`)}</div>
    <div class="gm-prompt">${PZ.done ? (nx ? 'Ready for the next one?' : 'No unsolved puzzles left.') : PZ.busy ? 'Thinking…' : `<b>${p.turn === 'w' ? 'White' : 'Black'}</b> to play · move ${p.moveNo}`}</div>
    <div class="gm-acts">${PZ.done ? (nx ? `<button class="btn sm primary" id="pzNx">${icon('puzzle')} Next puzzle</button>` : '') + `<button class="btn sm" id="pzList">All puzzles</button>`
      : `<button class="btn sm" id="pzHint" ${PZ.busy || PZ.hint ? 'disabled' : ''}>Hint</button><button class="btn sm ghost" id="pzShow" ${PZ.busy ? 'disabled' : ''}>Show the move</button>`}</div></div>`;
  $('#pzExit', el).onclick = exitPuzzle;
  const h = $('#pzHint', el); if (h) h.onclick = pzHint;
  const sw = $('#pzShow', el); if (sw) sw.onclick = pzShow;
  const n = $('#pzNx', el); if (n) n.onclick = () => startPuzzle(nx);
  const l = $('#pzList', el); if (l) l.onclick = puzzleSheet;
}
/* ---- puzzle trainer: rated, daily, rush and themes, from the Lichess puzzle database (CC0) ---- */
const PX_THEMES = {
  fork: ['Fork', 'Attack two things at once', 't'], pin: ['Pin', 'Pin a piece to something bigger', 't'], skewer: ['Skewer', 'Hit a big piece, take what is behind it', 't'],
  discoveredAttack: ['Discovered attack', 'Move one piece to unleash another', 't'], doubleCheck: ['Double check', 'Check with two pieces at once', 't'],
  hangingPiece: ['Hanging piece', 'Take what is left undefended', 't'], trappedPiece: ['Trapped piece', 'Win a piece that cannot escape', 't'],
  capturingDefender: ['Remove the defender', 'Take the piece that guards', 't'], deflection: ['Deflection', 'Lure a defender away', 't'],
  attraction: ['Attraction', 'Drag a piece onto a bad square', 't'], clearance: ['Clearance', 'Clear a square or a line', 't'],
  interference: ['Interference', 'Cut a defender off', 't'], intermezzo: ['In-between move', 'A surprise move before the expected one', 't'],
  sacrifice: ['Sacrifice', 'Give material to win more', 't'], xRayAttack: ['X-ray attack', 'Attack through another piece', 't'],
  quietMove: ['Quiet move', 'Strong without check or capture', 't'], defensiveMove: ['Defence', 'Find the move that holds', 't'],
  exposedKing: ['Exposed king', 'Attack a king without cover', 't'], kingsideAttack: ['Kingside attack', 'Break open the castled king', 't'],
  queensideAttack: ['Queenside attack', 'Strike on the other wing', 't'], advancedPawn: ['Advanced pawn', 'A pawn close to promoting', 't'],
  promotion: ['Promotion', 'Make a new queen', 't'], underPromotion: ['Underpromotion', 'Promote to something less than a queen', 't'],
  zugzwang: ['Zugzwang', 'Every move makes it worse', 't'], middlegame: ['Middlegame', 'Tactics with all the pieces on', 't'],
  mateIn1: ['Mate in 1', 'One-move checkmates', 'm'], mateIn2: ['Mate in 2', 'Two-move checkmates', 'm'], mateIn3: ['Mate in 3', 'Three-move checkmates', 'm'],
  mateIn4: ['Mate in 4', 'Four-move checkmates', 'm'], backRankMate: ['Back-rank mate', 'Exploit a trapped king', 'm'],
  smotheredMate: ['Smothered mate', 'A knight mates a boxed-in king', 'm'], anastasiaMate: ['Anastasia’s mate', 'Knight and rook on the edge', 'm'],
  arabianMate: ['Arabian mate', 'Knight and rook in the corner', 'm'], bodenMate: ['Boden’s mate', 'Two bishops criss-cross', 'm'],
  doubleBishopMate: ['Double bishop mate', 'Two bishops side by side', 'm'], dovetailMate: ['Dovetail mate', 'Queen mates face to face', 'm'],
  hookMate: ['Hook mate', 'Rook, knight and pawn', 'm'],
  endgame: ['Endgame', 'Any endgame', 'e'], pawnEndgame: ['Pawn endgames', 'Kings and pawns only', 'e'], rookEndgame: ['Rook endgames', 'Lucena, Philidor and more', 'e'],
  bishopEndgame: ['Bishop endgames', 'Bishops and pawns', 'e'], knightEndgame: ['Knight endgames', 'Knights and pawns', 'e'],
  queenEndgame: ['Queen endgames', 'Queens and pawns', 'e'], queenRookEndgame: ['Queen and rook endgames', 'Heavy pieces only', 'e'],
  opening: ['Opening', 'Tactics in the first moves', 'o']
};
const PX_GROUPS = { all: 'All', t: 'Tactics', m: 'Mates', e: 'Endgames', o: 'Openings' };
const PDB = { list: null, loading: null, byId: null, counts: null, src: '' };
const DAY = 864e5;
const pxParse = arr => (arr || []).map(a => ({ id: a[0], fen: a[1], moves: String(a[2]).split(' '), r: +a[3], th: a[4] ? a[4].split(' ') : [], op: a[5] || '' })).filter(p => p.moves.length >= 2);
function pxIndex(list) {
  list.sort((x, y) => x.r - y.r);
  const counts = {};
  for (const p of list) { for (const t of p.th) counts[t] = (counts[t] || 0) + 1; if (p.op) counts['op:' + p.op] = (counts['op:' + p.op] || 0) + 1; }
  Object.assign(PDB, { list, byId: new Map(list.map(p => [p.id, p])), counts });
}
function loadPuzzles() {
  if (PDB.list) return Promise.resolve(PDB.list);
  return PDB.loading || (PDB.loading = (async () => {
    const r = await fetch('puzzles.json'); if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    let list = pxParse(d.p); PDB.src = d.src || ''; PDB.base = list.length; PDB.xl = 0;
    let xl = null; try { xl = await DB.get('kv', 'pzxl'); } catch (e) { xl = null; }
    if (xl && xl.p) { const have = new Set(list.map(p => p.id)); const extra = pxParse(xl.p).filter(p => !have.has(p.id)); extra.forEach(p => { p.x = 1; }); list = list.concat(extra); PDB.xl = extra.length; }
    pxIndex(list);
    try { await mtLoad(); } catch (e) { /* the mate course needs one online visit */ }
    return PDB.list;
  })().catch(e => { PDB.loading = null; throw e; }));
}
const pxHas = (p, t) => t.startsWith('op:') ? p.op === t.slice(3) : p.th.includes(t);
const pxThemeName = t => t.startsWith('op:') ? t.slice(3).replace(/_/g, ' ') : (PX_THEMES[t] || [t])[0];
function pxStartRating() { const st = S.settings; const r = st.rating != null ? +st.rating : rankRange(st.band)[0] + 50; return clamp(Math.round((r || 800) + 150), 400, 2600); }
function pxS() {
  const st = S.settings;
  if (!st.px || typeof st.px !== 'object') st.px = {};
  const x = st.px;
  if (typeof x.r !== 'number') { x.r = pxStartRating(); x.rd = 300; x.peak = x.r; }
  for (const k of ['seen', 'th', 'rush', 'daily', 'srs', 'fav', 'drills']) if (!x[k] || typeof x[k] !== 'object' || Array.isArray(x[k])) x[k] = {};
  if (!Array.isArray(x.h)) x.h = [];
  if (!Array.isArray(x.log)) x.log = [];
  x.n = x.n || 0; x.w = x.w || 0; x.ps = x.ps || 0; x.psb = x.psb || 0; x.surv = x.surv || 0;
  if (typeof x.mile !== 'number') x.mile = Math.floor(Math.max(x.peak || 0, x.r) / 100) * 100;
  if (![-200, 0, 200].includes(x.diff)) x.diff = 0;
  return x;
}
function pxRate(p, win) {
  const x = pxS(), E = 1 / (1 + Math.pow(10, (p.r - x.r) / 400)), k = 10 + x.rd * 0.13;
  let d = Math.round(k * ((win ? 1 : 0) - E));
  if (win && d < 1) d = 1; if (!win && d > -1) d = -1;
  x.r = clamp(x.r + d, 100, 3300); x.rd = Math.max(60, Math.round(x.rd * 0.94)); x.peak = Math.max(x.peak || 0, x.r);
  x.h.push([Date.now(), x.r]); if (x.h.length > 1000) x.h.splice(0, x.h.length - 1000);
  const m = Math.floor(x.r / 100) * 100;
  if (win && m > x.mile) { x.mile = m; PX.mileHit = m; } // a new hundred: confetti once
  return d;
}
function pxToday() { const x = pxS(), t0 = new Date(); t0.setHours(0, 0, 0, 0); const h = x.h.filter(e => e[0] >= +t0); const before = x.h.filter(e => e[0] < +t0).pop(); return { n: h.length, delta: h.length ? x.r - (before ? before[1] : h[0][1]) : 0 }; }
const pxTarget = () => { const x = pxS(); return x.r + x.diff; };
function pxPick(opts = {}) {
  const L = PDB.list || [], x = pxS(), target = opts.near ?? pxTarget(), avoid = opts.avoid || new Set();
  const pool = opts.theme ? L.filter(p => pxHas(p, opts.theme)) : L;
  for (const w of [80, 150, 250, 400, 700, 5000]) {
    const c = pool.filter(p => Math.abs(p.r - target) <= w && !avoid.has(p.id) && (opts.repeat || !(p.id in x.seen)));
    if (c.length) return c[Math.floor(Math.random() * c.length)];
  }
  const c = pool.filter(p => !avoid.has(p.id)); if (!c.length) return pool[0] || null;
  return c.reduce((a, b) => Math.abs(b.r - target) < Math.abs(a.r - target) ? b : a);
}
function pxDaily() { // chosen from the built-in set, so it is the same with or without the extra download
  const L = PDB.list || []; if (!L.length) return null;
  const base = L.filter(p => !p.x), c = base.filter(p => p.r >= 1300 && p.r <= 1900), pool = c.length ? c : base.length ? base : L;
  return pool[hashN('daily:' + dayKey()) % pool.length];
}
const pxMine = () => { const st = S.settings; if (!Array.isArray(st.upz)) st.upz = []; return st.upz; };
const pxGet = id => (PDB.byId && PDB.byId.get(id)) || (MT.byId && MT.byId.get(id)) || pxMine().find(q => q.id === id) || null;
const pxSolver = p => { const t = p.fen.split(' ')[1]; return p.self ? t : (t === 'w' ? 'b' : 'w'); };
function pxShowFen(p) { if (p.self) return p.fen; try { const c = new Chess(p.fen); c.move({ from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4), promotion: p.moves[0][4] }); return c.fen(); } catch (e) { return p.fen; } }
const pxFenAfterFirst = pxShowFen;
function pxSpark(h, W = 340, H = 46, cls = 'px-spark') {
  const pts = h.slice(-40).map(e => e[1]); if (pts.length < 2) return '';
  let lo = Math.min(...pts), hi = Math.max(...pts); if (hi - lo < 20) { lo -= 10; hi += 10; }
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${(i / (pts.length - 1) * W).toFixed(1)},${(H - 4 - (v - lo) / (hi - lo) * (H - 8)).toFixed(1)}`).join('');
  return `<svg class="${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#81b64c" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}
const rushTask = () => S.tasks.find(t => isScore(t) && /rush/i.test(t.name || ''));
const pxRushBest = () => { const r = pxS().rush; return Math.max(r[3] || 0, r[5] || 0); };
/* spaced repetition: a missed puzzle comes back after 1, 3 and 7 days until it is solved cleanly three times */
const SRS_DAYS = [1, 3, 7];
function pxDue() { const x = pxS(), now = Date.now(); return Object.keys(x.srs).filter(id => x.srs[id].due <= now && pxGet(id)).sort((a, b) => x.srs[a].due - x.srs[b].due); }
function pxWaiting() { const x = pxS(), now = Date.now(); return Object.keys(x.srs).filter(id => x.srs[id].due > now); }
function pxSrs(p, win) {
  const x = pxS(), s = x.srs[p.id], now = Date.now();
  if (!win) x.srs[p.id] = { due: now + DAY, l: 0 };
  else if (s && s.due <= now) { const l = s.l + 1; if (l >= SRS_DAYS.length) delete x.srs[p.id]; else x.srs[p.id] = { due: now + SRS_DAYS[l] * DAY, l }; }
  const ks = Object.keys(x.srs); if (ks.length > 500) ks.sort((a, b) => x.srs[a].due - x.srs[b].due).slice(0, ks.length - 500).forEach(k => delete x.srs[k]);
}
/* weak spots: your three lowest themes (at least three tries each), or the main tactics you have tried least */
const WEAK_FALLBACK = ['fork', 'pin', 'skewer', 'discoveredAttack', 'deflection', 'hangingPiece', 'mateIn2', 'backRankMate', 'rookEndgame', 'pawnEndgame'];
function weakThemes() {
  const x = pxS(), pct = k => x.th[k][0] / x.th[k][1];
  const tried = Object.keys(x.th).filter(k => x.th[k][1] >= 3 && PDB.counts && PDB.counts[k] >= 10).sort((a, b) => pct(a) - pct(b) || x.th[b][1] - x.th[a][1]);
  const out = tried.slice(0, 3);
  for (const t of WEAK_FALLBACK.slice().sort((a, b) => ((x.th[a] || [0, 0])[1]) - ((x.th[b] || [0, 0])[1]))) { if (out.length >= 3) break; if (!out.includes(t)) out.push(t); }
  return out;
}
/* a puzzle theme that fits the book you are reading */
function bookHint() {
  const b = S.books.filter(b => b.lastOpened && Date.now() - b.lastOpened < 21 * DAY).sort((a, b) => b.lastOpened - a.lastOpened)[0];
  if (!b) return null;
  const t = (b.title || '').toLowerCase();
  const kw = [[/rook (end|ending)/, 'rookEndgame'], [/pawn (end|ending)/, 'pawnEndgame'], [/mate|mating|checkmat/, 'mateIn2'], [/sacrific/, 'sacrifice'], [/endgame|ending/, 'endgame'], [/tactic|combination|puzzle/, 'fork'], [/opening/, 'opening']];
  let theme = (kw.find(([re]) => re.test(t)) || [])[1];
  if (!theme) theme = ({ tactics: 'middlegame', endgames: 'endgame', openings: 'opening' })[b.category];
  if (!theme || (PDB.counts && !PDB.counts[theme])) return null;
  return { book: b, theme };
}
function confetti(msg) {
  const old = $('.conf-fx'); if (old) old.remove();
  const colors = ['#81b64c', '#e8b931', '#d99bea', '#7fb8f0', '#f07a6a', '#ffffff'];
  let conf = '';
  for (let i = 0; i < 120; i++) conf += `<i style="left:${Math.random() * 100}%;background:${colors[i % colors.length]};width:${6 + Math.random() * 6}px;height:${10 + Math.random() * 8}px;animation-duration:${2.6 + Math.random() * 2.4}s;animation-delay:${Math.random() * 1.2}s;--dx:${(Math.random() * 2 - 1) * 90}px;--r:${Math.random() * 900 - 450}deg"></i>`;
  const el = document.createElement('div');
  el.className = 'conf-fx confetti'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = conf;
  document.body.appendChild(el);
  if (msg) toast(msg);
  try { navigator.vibrate && navigator.vibrate([25, 40, 25, 40, 60]); } catch (e) { /* ignore */ }
  setTimeout(() => el.remove(), 6500);
}

/* endgame drills against Stockfish */
const DRILLS = [
  { id: 'kqk', name: 'Queen checkmate', desc: 'King and queen against a lone king', fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1', goal: 'win', side: 'w' },
  { id: 'krk', name: 'Rook checkmate', desc: 'King and rook against a lone king', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', goal: 'win', side: 'w' },
  { id: 'kpk', name: 'King in front of the pawn', desc: 'Win with king and pawn: use the opposition', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', goal: 'promote', side: 'w' },
  { id: 'opp', name: 'Hold the opposition', desc: 'Defend king against king and pawn', fen: '4k3/8/8/4P3/4K3/8/8/8 b - - 0 1', goal: 'draw', side: 'b' },
  { id: 'luc', name: 'Lucena: build a bridge', desc: 'Promote the pawn in a rook endgame', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', goal: 'promote', side: 'w' },
  { id: 'phi', name: 'Philidor defence', desc: 'Hold a rook endgame a pawn down', fen: '4k3/7R/8/3KP3/8/8/8/r7 b - - 0 1', goal: 'draw', side: 'b' },
  { id: 'kbbk', name: 'Two bishops checkmate', desc: 'Drive the king to a corner with both bishops', fen: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1', goal: 'win', side: 'w' },
  { id: 'krrk', name: "Two rooks checkmate", desc: "The ladder: two rooks against a lone king", fen: '8/8/8/3k4/8/8/8/RR4K1 w - - 0 1', goal: 'win', side: 'w' },
  { id: 'kbnk', name: "Bishop and knight checkmate", desc: "The hardest basic mate: only one color of corner works", fen: '5k2/5N2/5K2/8/4B3/8/8/8 w - - 0 1', goal: 'win', side: 'w' },
  { id: 'rpd', name: "Draw against a rook’s pawn", desc: "Get your king to the corner in time", fen: '8/8/4k3/8/PK6/8/8/8 b - - 0 1', goal: 'draw', side: 'b' },
  { id: 'out', name: "Outside passed pawn", desc: "Use a far-off pawn as bait and win the other side", fen: '8/5ppp/4k3/8/P3K3/8/5PPP/8 w - - 0 1', goal: 'promote', side: 'w' },
  { id: 'brk', name: "Pawn breakthrough", desc: "Give up two pawns to queen the third", fen: '8/ppp5/8/PPP5/8/7k/8/7K w - - 0 1', goal: 'promote', side: 'w' },
  { id: 'qp7', name: "Queen against a pawn on the 7th", desc: "Stop a pawn that is one step from queening", fen: '7Q/K7/8/8/8/8/3pk3/8 w - - 0 1', goal: 'stop', side: 'w' },
  { id: 'qpc', name: "Hold with a bishop’s or rook’s pawn", desc: "Use the stalemate trick against a queen", fen: '8/8/8/3K4/1Q6/8/1kp5/8 b - - 0 1', goal: 'draw', side: 'b' },
  { id: 'rvp', name: "Rook against pawn", desc: "Cut the king off and win the pawn", fen: '8/8/6k1/7p/8/8/1K6/R7 w - - 0 1', goal: 'stop', side: 'w' },
  { id: 'van', name: "Vancura defence", desc: "Hold against a rook’s pawn from the side", fen: 'R7/6k1/P7/5r2/2K5/8/8/8 b - - 0 1', goal: 'draw', side: 'b' }
];
// step-by-step tutorials: the line, and what each move is for (by move index). Every line was checked with Stockfish
const DRILL_TUT = {
  kqk: { intro: "The plan: box the king in with the queen, shrink the box, bring your own king, then mate. Watch out for stalemate.",
    moves: "Qd7 Kf6 Kf2 Ke5 Kf3 Kf6 Kf4 Kg6 Qe7 Kh6 Kf5 Kh5 Qg5#",
    notes: { 0: "Qd7 builds a box: the black king can’t cross the d-file or the 7th rank.",
      1: "Black stays inside the box.",
      2: "The queen can’t mate alone. Bring your king.",
      4: "Keep walking the king up. The queen holds the box shut.",
      6: "Your king takes away the 5th rank.",
      8: "Qe7 shrinks the box: f6 and the whole 7th rank are covered. The king is pushed to the h-file.",
      10: "Kf5 takes g5 and g6. Black still has a move (h5), so it’s not stalemate.",
      12: "The queen, guarded by your king, gives checkmate." } },
  krk: { intro: "The plan: the rook cuts the king off, your king walks up, and whenever the kings face each other the rook checks to push the king back one row.",
    moves: "Rd1 Kf4 Ke2 Ke4 Rd2 Kf4 Rd4+ Kf5 Kf3 Ke5 Ke3 Kf5 Re4 Kg5 Re5+ Kg6 Kf4 Kf6 Re4 Kg6 Re6+ Kg7 Kf5 Kf7 Re1 Kg7 Re7+ Kf8 Kf6 Kg8 Kg6 Kf8 Re4 Kg8 Re8#",
    notes: { 0: "Rd1 cuts the king off: it can’t cross the d-file.",
      2: "Bring your king up next to the rook.",
      4: "A waiting move. The rook stays on the d-file and Black has to give ground.",
      6: "Check along the 4th rank. Black steps back to the 5th.",
      8: "Your king follows.",
      10: "Ke3 guards the rook that Black just attacked.",
      12: "Re4 cuts the king off from the e-file as well. The box keeps shrinking.",
      14: "Check along the 5th rank. Black steps back to the 6th.",
      16: "King up again, so it can support the next check.",
      18: "A waiting move on the e-file. Black has to step back.",
      20: "Check along the 6th rank. Black goes back to the 7th.",
      24: "The rook swings to the far end of the e-file. The file stays closed, and Black has to move.",
      26: "Check: the king is on the back rank now.",
      28: "Kf6 guards the rook and closes in.",
      30: "Kg6 faces the black king from below.",
      32: "The rook steps away but keeps the e-file shut. Black’s only move is back to g8…",
      34: "…and the rook checks along the back rank. Checkmate." } },
  kpk: { intro: "With your king on the 6th rank in front of the pawn, you win whoever is to move (rook pawns are the exception). The king leads, the pawn follows.",
    moves: "Kd6 Kd8 e6 Ke8 e7 Kf7 Kd7 Kf6 e8=Q",
    notes: { 0: "Step beside the pawn’s path: Kd6 controls d7 and e7.",
      1: "Black takes the opposition, but it’s too late.",
      2: "Now the pawn can go: e6.",
      4: "e7. The pawn covers d8 and your king covers d7, so Black has one move left.",
      5: "The black king has to step aside.",
      6: "Kd7 covers e8, so nothing can stop the pawn.",
      8: "Promoted, and the new queen is safe." } },
  opp: { intro: "Keep your king in front of the pawn. When White’s king comes up, face it with one square between (the opposition). Near the edge, retreat straight back.",
    moves: "Ke7 Kd5 Kd7 e6+ Ke7 Ke5 Ke8 Kd6 Kd8 e7+ Ke8 Ke6",
    notes: { 0: "Ke7: block the pawn’s path with your king.",
      2: "Kd7! Take the opposition: kings face each other with one square between.",
      4: "After the check, step straight back in front of the pawn.",
      6: "Ke8! Go straight back, so you can answer Kd6 or Kf6 with the opposition.",
      8: "Kd8: opposition again.",
      10: "Ke8. White can only give stalemate or give up the pawn.",
      11: "Stalemate. You held the draw." } },
  luc: { intro: "The Lucena position: your king is stuck in front of its pawn. Push the black king away, then build a bridge with your rook to shield your king from checks.",
    moves: "Rd1+ Ke7 Rd4 Ra1 Kc7 Rc1+ Kb6 Rb1+ Kc6 Rc1+ Kb5 Rb1+ Rb4 Rc1 b8=Q",
    notes: { 0: "Check first, to push the black king one more file away.",
      2: "Rd4! The rook goes to the 4th rank to build the bridge.",
      4: "Now the king comes out from in front of the pawn.",
      6: "Step out of check, but stay next to the pawn.",
      8: "Keep the king near the pawn.",
      10: "One more step…",
      12: "Rb4: the bridge. The rook blocks the checks.",
      14: "The pawn promotes." } },
  phi: { intro: "The Philidor defence: keep your rook on your 3rd rank (the 6th) so White’s king can’t come forward. Once the pawn advances, go behind and check from far away.",
    moves: "Ra6 e6 Ra1 Kd6 Rd1+ Kc6 Rc1+ Kd6 Rd1+ Ke5 Re1+ Kd6 Rd1+",
    notes: { 0: "Ra6! The rook guards the 6th rank, so White’s king can’t move up.",
      1: "White pushes the pawn to make progress…",
      2: "…and now the pawn takes the king’s shelter away. Go behind: Ra1!",
      4: "Check from behind. The king has no shelter.",
      6: "Keep checking from far away.",
      8: "White can’t escape the checks and can’t make progress.",
      10: "Still checking from behind. If the king goes to e5, check on the e-file.",
      12: "A draw: White can’t get away from the checks." } },
  kbbk: { intro: "The bishops work side by side like a wall, your king helps, and the black king is driven to a corner. Mate comes in the corner.",
    moves: "Bb2+ Kd5 Kf2 Kd6 Bc3 Kd5 Ke3 Kd6 Ke4 Ke6 Bb4 Kf6 Bb5 Kg6 Bd7 Kf6 Kf4 Kg6 Ke5 Kg5 Be7+ Kg6 Be8+ Kg7 Ba3 Kh8 Kf6 Kh7 Bb4 Kh6 Bf8+ Kh7 Kf7 Kh8 Bb5 Kh7 Bd3+ Kh8 Bg7#",
    notes: { 0: "Start by taking squares away. The bishop on the long diagonal is a wall.",
      2: "Bring your king: the bishops can’t do it alone.",
      4: "A quiet move. The bishop keeps its long diagonal and Black has to give way.",
      8: "Your king takes the centre squares away.",
      10: "Bb4 covers d6 and e7: the king is nudged towards the kingside.",
      12: "Bb5 covers d7 and e8. Together the bishops wall off the queenside.",
      16: "Your king covers e5, f5 and g5. The net gets smaller.",
      20: "Checks drive the king to the edge…",
      22: "…and towards the corner.",
      24: "A waiting move that keeps the diagonal. Mind stalemate: Black must always have a move.",
      26: "Kf6 covers g7. Black can only shuffle around the corner.",
      30: "Check: back to the corner squares.",
      32: "Kf7 covers g6, g7 and g8. Now only the h-file is left.",
      36: "Check from d3…",
      38: "…and the other bishop, guarded by your king, gives checkmate." } },
  krrk: { intro: "The ladder: one rook holds a row, the other checks on the next one. Take turns until the king runs out of board. Your king isn’t needed.",
    moves: "Ra4 Ke5 Rb5+ Kd6 Ra6+ Kc7 Rh5 Kb7 Rg6 Kc7 Rh7+ Kd8 Rg8#",
    notes: { 0: "Ra4 holds the 4th rank. The king can’t come down.",
      2: "The other rook checks on the next row up.",
      4: "Take turns: now the first rook checks on the 6th.",
      5: "The king comes close to attack the rooks.",
      6: "Don’t rush. Swing the rook to the far side, where the king can’t reach it.",
      8: "The other rook moves over too, and still holds the 6th rank.",
      10: "Back to the ladder: check on the 7th.",
      12: "One more step up. Checkmate." } },
  kbnk: { intro: "You can only force mate in a corner of your bishop’s color. This is the key part: the king is in the wrong corner, so walk it along the edge to a8. The knight’s path makes a W: f7, e5, d7, c5 (or b6).",
    moves: "Bh7 Ke8 Ne5 Kd8 Ke6 Kc7 Nd7 Kb7 Bd3 Kc6 Ba6 Kc7 Bb5 Kd8 Nb6 Kc7 Nd5+ Kd8 Kd6 Kc8 Ke7 Kb7 Kd7 Kb8 Ba6 Ka7 Bc8 Kb8 Nb4 Ka7 Kc7 Ka8 Bb7+ Ka7 Nc6#",
    notes: { 0: "Bh7 takes g8 away, so the king has to leave the corner.",
      2: "Ne5: the first step of the W. The knight covers d7 and f7.",
      3: "The king makes a run for it.",
      4: "Your king follows and stays close.",
      6: "Nd7: the next step of the W. It covers b6, b8, c5 and f8.",
      8: "The bishop comes round to close the light squares.",
      10: "Ba6 covers b7 and c8. The king is kept near the edge.",
      12: "Bb5 is a useful waiting move that guards the knight.",
      14: "The knight steps to b6 and covers c8 and d7.",
      16: "Check: back to the edge.",
      18: "Kd6 takes c7 and d7 away.",
      20: "Ke7 keeps the king from running back.",
      22: "Your king closes the door. Black is shut in near a8, the right corner.",
      24: "Ba6 takes b7 and c8.",
      26: "A waiting move, so that Black’s king steps back and forth.",
      28: "The knight heads for c6, where it will give mate.",
      30: "Kc7 covers b8, b7 and b6.",
      32: "Check from the bishop, guarded by your king…",
      34: "…and the knight mates. The bishop holds a8 and a6, your king holds b8 and b6." } },
  rpd: { intro: "A pawn on the a- or h-file is special: if your king reaches the corner in front of it, you can’t be moved out. Run for the corner.",
    moves: "Kd7 Kb5 Kc7 Ka6 Kb8 Kb6 Ka8 a5 Kb8 a6 Ka8 a7",
    notes: { 0: "Go straight for the corner, by the shortest way.",
      2: "Kc7 keeps White’s king from taking b7 and b8.",
      4: "Kb8: you’re in time. White can’t push you out.",
      6: "Just step between a8 and b8.",
      8: "Back again. White has no way to make progress.",
      10: "Into the corner…",
      11: "…and it’s stalemate. A draw." } },
  out: { intro: "Your a-pawn is far from the other pawns. Use it as bait: while Black’s king goes to catch it, yours walks over and eats the pawns on the other side.",
    moves: "a5 Kd6 a6 Kc7 Kd5 h6 a7 Kb7 Kd6 Kxa7 Ke7 f5 Kf7 h5 Kxg7 f4 Kf6 Kb6 Kg5 Kc5 Kxf4 Kd4 Kg5 Ke4 Kxh5",
    notes: { 0: "Push the outside pawn. Black’s king has to go after it.",
      2: "Further. The bait works better the further it goes.",
      4: "As the black king moves away, yours takes the center.",
      6: "Give the pawn up to pull the king to the very edge.",
      8: "While Black takes the pawn, your king heads for the kingside.",
      10: "Ke7 attacks the pawns, and Black’s king is far away.",
      12: "Kf7 goes after g7.",
      14: "The first pawn falls.",
      16: "Your king goes round to pick up the rest.",
      18: "Kg5 attacks both pawns.",
      20: "The second one.",
      24: "All three are gone. You have three pawns and a clear road: push them with your king in front." } },
  brk: { intro: "Three pawns against three, and Black’s king is too far away. Give up two pawns so that the third one runs through. It starts with the middle pawn.",
    moves: "b6 axb6 c6 bxc6 a6 b5 a7 b4 a8=Q",
    notes: { 0: "b6! Always the middle pawn. If Black takes with the c-pawn, a6 does the same job on the other side.",
      1: "Black takes with the a-pawn.",
      2: "c6! A second pawn, to pull the b-pawn off the a-file’s path.",
      4: "a6: nothing can stop this pawn now.",
      6: "One step away.",
      8: "A new queen. Two pawns for a queen is a good trade." } },
  qp7: { intro: "The pawn is one step from queening. Check until the black king has to stand in front of its own pawn. That gives your king one free move closer. Repeat.",
    moves: "Qh5+ Ke1 Qh1+ Ke2 Qe4+ Kf2 Qd3 Ke1 Qe3+ Kd1 Kb6 Kc2 Qe2 Kc1 Qc4+ Kb2 Qd3 Kc1 Qc3+ Kd1 Kc5 Ke2 Qc2 Ke1 Qe4+ Kf2 Qd3 Ke1 Qe3+ Kd1 Kc4 Kc2 Qc3+ Kd1 Kd3 Ke1 Qxd2+",
    notes: { 0: "Start with a check, so Black has no time to queen.",
      2: "Check again, so the pawn can’t move.",
      4: "The queen comes to the middle, still with check.",
      6: "Qd3 attacks the pawn and covers d1.",
      8: "The key check: the king must go to d1 to guard the pawn.",
      10: "Now the pawn is blocked by its own king, so your king gets a free move.",
      12: "The king steps out. Pin the pawn and start again.",
      14: "Check.",
      16: "The same idea: attack the pawn.",
      18: "Check, and the king is back in front of the pawn.",
      20: "Another free move for your king.",
      22: "Pin the pawn once more.",
      26: "Attack the pawn again.",
      28: "Force the king to d1 again.",
      30: "Your king is nearly there.",
      32: "One last check.",
      34: "Your king arrives and guards the queen’s way in.",
      36: "The pawn falls. With an a-, c-, f- or h-pawn this may not work: see “Hold with a bishop’s or rook’s pawn”." } },
  qpc: { intro: "Usually a queen beats a pawn on the last step. A c-, f-, a- or h-pawn is the exception, thanks to a stalemate trick in the corner.",
    moves: "Ka1 Qc3+ Kb1 Qb3+ Ka1 Qxc2",
    notes: { 0: "Go towards the corner, not in front of your pawn.",
      2: "Kb1 guards the pawn and threatens to queen.",
      4: "The trick: Ka1! Leave the pawn.",
      5: "If White takes it, your king has no moves and it’s stalemate. If White doesn’t, you queen. A draw either way." } },
  rvp: { intro: "A pawn needs its king. Cut the black king off with your rook along the 5th rank, and the pawn is lost when it runs alone.",
    moves: "Ra5 h4 Kc2 h3 Ra3 h2 Rh3 Kg5 Rxh2",
    notes: { 0: "Ra5! The rook takes the whole 5th rank. The black king can’t come to help its pawn.",
      2: "No hurry. Bring your king closer.",
      3: "The pawn runs alone.",
      4: "Ra3 attacks it from the side, right when it’s too far from its king.",
      6: "Rh3: behind the pawn. It can’t be saved.",
      8: "You win the pawn, and king and rook against king is a win you know." } },
  van: { intro: "The Vancura defence against a rook’s pawn: your rook attacks the pawn from the side along the 6th rank, and your king stays on g7 or h7.",
    moves: "Rf6 Kb5 Rf5+ Kb6 Rf6+ Kb7 Rf7+ Kc6 Rf6+ Kb5 Rf5+ Kc4 Rf6 a7 Ra6",
    notes: { 0: "Rf6: this is the setup. The rook hits the pawn from the side, so White’s rook is stuck guarding it.",
      1: "White’s king guards the pawn to free the rook…",
      2: "…so check it from the side, from far away.",
      4: "Check again. There’s no shelter on this side.",
      6: "And again, along the 7th.",
      8: "Keep checking until the king leaves the pawn.",
      12: "The king has left, so the rook goes back to f6 and attacks the pawn again.",
      13: "If the pawn goes to a7…",
      14: "…your rook goes behind it. White’s rook can never leave a8, and your king stays on g7 or h7. A draw." } }
};
// more starting positions, so a replay is never just memory. Wins and draws were checked with Stockfish
const DRILL_POS = {
  kqk: '8/8/8/8/4k3/8/1Q6/6K1 8/1Q6/8/8/8/4k3/8/3K4 8/8/8/8/8/5k2/3K4/6Q1 8/8/8/8/1K2k3/8/5Q2/8 3K4/8/6Q1/8/8/2k5/8/8 4KQ2/8/8/8/8/3k4/8/8 8/1K6/2Q5/8/8/4k3/8/8 8/6K1/8/8/3k4/8/7Q/8 Q7/8/8/5k2/8/5K2/8/8 8/8/8/5k2/8/8/3Q1K2/8 8/8/8/8/4k3/8/Q7/2K5 8/8/Q7/8/3k4/8/7K/8',
  krk: '8/1K6/2R5/8/8/4k3/8/8 8/6K1/8/8/3k4/8/7R/8 8/2R5/3k4/6K1/8/8/8/8 R7/8/8/5k2/8/5K2/8/8 8/8/8/8/8/3k4/8/1R3K2 8/8/8/8/1R6/3k4/8/5K2 8/8/8/5R2/8/4k3/2K5/8 8/8/3R4/2k4K/8/8/8/8 8/8/8/5k2/8/8/3R1K2/8 8/1R6/2k5/8/8/8/5K2/8 8/8/5k2/8/8/2R5/6K1/8 8/8/8/8/4k3/8/R7/2K5',
  krrk: '8/8/8/8/4k3/8/1R6/5RK1 8/R7/8/8/RK6/5k2/8/8 3R4/8/8/8/2k5/8/5K2/1R6 4KR2/8/8/8/8/3k4/4R3/8 8/8/7K/8/8/4k3/2R5/7R 8/8/4k3/8/2R5/1R1K4/8/8 R7/6R1/8/5k2/8/5K2/8/8 1K6/8/5k2/8/8/8/3R4/6R1 8/8/3k4/8/8/8/2K5/1R3R2 5K1R/8/8/4k3/8/8/1R6/8 8/8/3R3R/2k4K/8/8/8/8 K7/1R6/3k4/8/8/8/5R2/8',
  kbbk: '8/4K3/8/8/2k5/4B3/2B5/8 3B4/8/8/8/2k5/8/5K2/1B6 B7/6B1/8/5k2/8/5K2/8/8 3B4/8/8/8/3k2K1/8/8/5B2 K7/1B6/3k4/8/8/8/5B2/8 2B5/8/8/8/8/2K2k2/8/2B5 8/8/3k4/8/8/5K2/B7/2B5 8/8/3k4/B2B4/3K4/8/8/8 8/2B5/5kB1/8/2K5/8/8/8 8/8/BB3K2/8/5k2/8/8/8 8/8/8/3BB3/2K5/4k3/8/8 8/8/8/1B6/8/4k1B1/8/2K5',
  kbnk: '8/5K2/8/7B/3k4/N7/8/8 8/1K3B2/8/4k3/8/8/8/7N 8/7B/8/8/3k4/8/8/1K1N4 8/6N1/3k4/8/K7/8/5B2/8 8/8/4k3/8/2N5/8/B7/K7 8/3K4/1N6/4B3/8/4k3/8/8 8/2B5/8/8/8/3k2NK/8/8 4B3/8/8/4N3/8/2k5/8/5K2 4N3/K7/8/5k2/8/1B6/8/8 8/K7/8/8/2k3N1/8/3B4/8 8/8/8/3k4/7K/1N6/5B2/8 8/6NK/8/8/5k2/8/1B6/8',
  kpk: '8/8/1k6/8/3K4/3P4/8/8 1k6/8/2K5/3P4/8/8/8/8 2k5/8/8/3K4/4P3/8/8/8 4k3/8/5K2/5P2/8/8/8/8 8/8/5k2/8/4K3/3P4/8/8 8/5k2/8/5K2/8/5P2/8/8 8/7k/8/5K2/8/6P1/8/8 1k6/8/1K6/1P6/8/8/8/8 8/4k3/8/8/5K2/5P2/8/8 3k4/1K6/8/2P5/8/8/8/8 8/3k4/8/1K6/8/1P6/8/8 3k4/8/3K4/8/2P5/8/8/8',
  opp: '8/1k6/8/8/3P4/3K4/8/8 8/8/3k4/1P6/2K5/8/8/8 8/8/8/6k1/4P3/3K4/8/8 8/5k2/8/3P4/2K5/8/8/8 2k5/8/1P6/K7/8/8/8/8 5k2/8/8/5PK1/8/8/8/8 2k5/8/8/4P3/5K2/8/8/8 8/8/5k2/8/4P3/4K3/8/8 1k6/8/KP6/8/8/8/8/8 1k6/8/8/3P4/4K3/8/8/8 6k1/8/8/6PK/8/8/8/8 5k2/8/4P3/4K3/8/8/8/8',
  rpd: '8/8/5k2/8/8/P7/2K5/8 8/8/4k3/8/1K6/P7/8/8 3k4/8/3K4/8/P7/8/8/8 8/8/8/4k3/K7/P7/8/8 3k4/8/8/2K5/8/P7/8/8 8/K7/3k4/P7/8/8/8/8 8/4k3/8/1K6/8/P7/8/8 8/4k3/8/3K4/P7/8/8/8 8/8/4k3/8/2K5/P7/8/8 8/5k2/8/8/P1K5/8/8/8 8/8/5k2/8/P2K4/8/8/8 5k2/8/8/8/K7/P7/8/8',
  out: '8/4ppp1/5k2/1P6/4K3/8/4PPP1/8 8/4ppp1/4k3/1P6/5K2/8/4PPP1/8 8/4ppp1/4k3/8/1P3K2/8/4PPP1/8 8/4ppp1/4k3/1P6/3K4/8/4PPP1/8 8/4ppp1/2k5/P7/2K5/8/4PPP1/8 8/4ppp1/2k5/8/P4K2/8/4PPP1/8 8/4ppp1/3k4/1P6/2K5/8/4PPP1/8 8/4ppp1/3k4/8/1P2K3/8/4PPP1/8',
  brk: '8/3ppp2/8/3PPP2/5k2/8/7K/8 8/3ppp2/8/3PPP2/K4k2/8/8/8 8/3ppp2/8/3PPP2/7k/8/6K1/8 8/5ppp/8/5PPP/2K1k3/8/8/8 8/2ppp3/8/2PPP3/8/4k3/8/1K6 8/2ppp3/8/2PPP3/7k/8/6K1/8 8/5ppp/8/5PPP/3k4/8/8/3K4 8/3ppp2/8/3PPP2/1k6/8/8/2K5 8/ppp5/8/PPP5/2k5/8/8/1K6 8/5ppp/8/5PPP/7K/3k4/8/8 8/ppp5/8/PPP5/6k1/1K6/8/8',
  qp7: '7Q/8/6K1/8/8/3k4/3p4/8 8/8/4K3/Q7/8/8/6p1/7k 8/Q7/8/5K2/8/8/6pk/8 8/3K4/8/8/2Q5/8/1p6/k7 2Q5/8/8/8/1K6/8/4p3/5k2 8/7K/7Q/8/8/8/kp6/8 8/8/5K2/7Q/8/8/1p6/k7 3Q4/8/7K/8/8/8/kp6/8 8/3Q4/3K4/8/8/8/kp6/8 8/8/5K2/6Q1/8/8/4p3/5k2 6QK/8/8/8/8/8/1pk5/8 2Q5/K7/8/8/8/8/3p4/4k3',
  qpc: '8/4K3/8/8/8/1k4Q1/2p5/8 7Q/5K2/8/8/8/8/pk6/8 8/8/4Q1K1/8/8/1k6/2p5/8 8/5K2/8/8/8/k5Q1/p7/8 8/8/5K2/8/8/1k2Q3/2p5/8 3K4/8/8/8/8/1k5Q/2p5/8 1Q6/4K3/8/8/8/1k6/2p5/8 8/6K1/8/8/8/8/p7/1k3Q2 8/8/1Q2K3/8/8/8/2p5/1k6 8/7K/8/8/8/1k6/p7/3Q4 8/5Q2/8/4K3/8/1k6/p7/8 1Q6/8/8/7K/8/8/2p5/1k6',
  rvp: '5R2/8/5K2/8/7k/6p1/8/8 6R1/8/8/2k1K3/2p5/8/8/8 1R6/8/8/2p5/K2k4/8/8/8 7R/8/3K4/5k2/4p3/8/8/8 8/8/6R1/4K3/3p4/2k5/8/8 8/8/4R3/8/2p3K1/3k4/8/8 8/R7/8/3K4/5p2/4k3/8/8 8/8/2R5/1K4k1/5p2/8/8/8 8/R7/8/8/3K1p2/5k2/8/8 8/3R4/8/1K6/5pk1/8/8/8 R7/8/7K/8/3kp3/8/8/8 8/4R3/1K6/5kp1/8/8/8/8',
  luc: '3K1k2/3P4/8/4R3/2r5/8/8/8 2K5/2P1k3/8/8/6R1/8/1r6/8 2K5/k1P5/8/7R/8/8/8/3r4 2K1k3/2P5/8/8/2R5/8/8/1r6 4K3/2k1P3/8/8/8/5r2/8/R7 2K5/2P1k3/8/5R2/8/1r6/8/8 3K4/3P1k2/8/8/7R/8/8/2r5 2K5/2P1k3/8/8/3R4/8/1r6/8 6K1/4k1P1/8/8/8/8/7r/2R5 2K5/2P1k3/8/8/1r6/8/5R2/8 5K2/3k1P2/8/1R6/8/8/8/6r1 4k1K1/6P1/8/8/8/8/7r/3R4',
  phi: '2k5/7R/8/2PK4/8/8/1r6/8 2k5/R7/8/2PK4/8/8/1r6/8 2k5/R7/8/1rPK4/8/8/8/8 3k4/R7/8/1r1PK3/8/8/8/8 2k5/7R/8/1KP5/8/6r1/8/8 5k2/7R/8/5PK1/8/8/4r3/8 5k2/7R/8/4rPK1/8/8/8/8 2k5/7R/8/1KP5/8/2r5/8/8 3k4/7R/8/3PK3/8/8/8/r7 5k2/R7/8/5PK1/8/7r/8/8 3k4/7R/8/2KP4/8/8/r7/8',
  van: 'R7/7k/P7/8/3K4/8/8/6r1 R7/7k/P7/8/8/1K6/8/5r2 R7/6k1/P7/8/4r3/2K5/8/8 R7/6k1/P5r1/8/8/1K6/8/8 R7/6k1/P4r2/2K5/8/8/8/8 R7/6k1/P3r3/8/8/1K6/8/8 R7/6k1/P7/3K4/8/8/7r/8 R7/7k/P7/8/5r2/2K5/8/8 R7/7k/P2K4/8/8/8/8/5r2 R7/7k/P7/1K6/8/6r1/8/8 R7/6k1/P3K3/8/8/8/8/7r R7/7k/P2K4/8/6r1/8/8/8'
};
const DRILL_GROUPS = [['Checkmates', 'krrk kqk krk kbbk kbnk'], ['Pawn endings', 'kpk opp rpd out brk'], ['Queen against pawn', 'qp7 qpc'], ['Rook endings', 'rvp luc phi van']];
const DRILL_HOLD = 15; // moves to survive in a defence drill
const goalText = d => d.goal === 'win' ? 'Checkmate the king' : d.goal === 'promote' ? 'Promote a pawn safely' : d.goal === 'stop' ? 'Stop the pawn and win it' : `Hold the draw for ${DRILL_HOLD} moves`;

/* the puzzle screen */
const PX = { on: false, mode: null, p: null, step: 0, fail: false, done: false, busy: false, delta: null, theme: null, themes: null, t0: 0, fb: null, timers: [], rush: null, board: null, shown: false, list: null, pat: null, drill: null, recorded: false, mileHit: null };
const RATED_MODES = ['rated', 'theme', 'weak', 'daily'];
const pxKind = () => RATED_MODES.includes(PX.mode) ? 'rated' : PX.mode === 'rush' || PX.mode === 'survival' ? 'run' : PX.mode === 'drill' ? 'drill' : PX.mode === 'op' ? 'op' : PX.mode === 'quiz' ? 'quiz' : 'practice';
const pxRated = () => pxKind() === 'rated' && !PX.retry;
function pxScreen() {
  let el = $('#pxScreen'); if (el) return el;
  el = document.createElement('div'); el.id = 'pxScreen'; el.className = 'px-screen'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'pxTitle');
  el.innerHTML = `<div class="px-top"><button class="icon-btn" id="pxBack" aria-label="Close puzzles">${icon('back')}</button><div class="grow px-tt"><b id="pxTitle">Puzzle</b><small id="pxSub"></small></div><button class="icon-btn px-fav" id="pxFav" aria-label="Add to favourites" aria-pressed="false" hidden>${icon('star')}</button><div class="px-rate" id="pxRate"></div></div>
    <div class="px-body"><div class="px-main"><div id="pxRush"></div><div class="px-turn" id="pxTurn" aria-live="polite"></div><div class="px-board" id="pxBoardHost"></div><div class="px-acts" id="pxActs"></div></div>
    <div class="px-side" id="pxSide"><div id="pxFb" aria-live="polite"></div><div class="px-moves" id="pxMoves" hidden></div><div id="pxGoal"></div></div></div>`;
  document.body.appendChild(el);
  $('#pxBack', el).onclick = () => pxClose();
  $('#pxFav', el).onclick = pxFavToggle;
  PX.board = new K.BoardUI($('#pxBoardHost', el), { noExplore: true });
  PX.board.premove = pxPreSide;
  return el;
}
// whose pre-moves count right now: yours, while a puzzle, drill or opening line is running
function pxPreSide() {
  if (!PX.on) return null;
  const k = pxKind(), O = PX.op, D = PX.drill;
  if (k === 'op') return O && !O.done && !O.over && O.kind !== 'explore' && OP.C ? OP.C.meta.side : null;
  if (k === 'drill') return D && !D.over && !D.tut ? D.d.side : null;
  return PX.p && k !== 'quiz' && !PX.done && !PX.shown ? pxSolver(PX.p) : null;
}
function pxLater(fn, ms) { const t = setTimeout(() => { PX.timers = PX.timers.filter(x => x !== t); fn(); }, ms); PX.timers.push(t); }
function pxClear() { PX.timers.forEach(clearTimeout); PX.timers = []; }
function pxStop() { pxClear(); if (PX.rush && PX.rush.iv) clearInterval(PX.rush.iv); if (PX.drill) { PX.drill.tok++; if (PX.drill.busy && EV()) EV().stop(); } if (PX.op) PX.op.tok++; }
async function pxOpen(mode, opts = {}) {
  if (mode !== 'drill' && mode !== 'op' && mode !== 'quiz') {
    try { await loadPuzzles(); } catch (e) { toast('Puzzles could not load. Open the app once while online to download them.'); return; }
    if (!PDB.list.length) { toast('No puzzles available'); return; }
  }
  if (!$('#boardView').hidden) { delete BV.opts.onClose; closeBoardView(); }
  const el = pxScreen();
  pxStop();
  Object.assign(PX, { on: true, mode, theme: opts.theme || null, themes: opts.themes || null, rush: null, drill: null, op: null, list: opts.list || null, pat: opts.pat || null, count: 0 });
  el.hidden = false; document.body.classList.add('px-lock'); PDB.err = false;
  setTimeout(() => { const b = $('#pxBack'); if (b) b.focus({ preventScroll: true }); }, 50);
  if (mode === 'theme') didLast('theme', opts.theme);
  if (mode === 'rush' || mode === 'survival') return runStart(mode, opts.min || 3);
  if (mode === 'drill') return drillStart(opts.d, pxS().drills[opts.d.id] ? drillPick(opts.d) : opts.d.fen);
  if (mode === 'op') return opStart(opts.op);
  if (mode === 'quiz') return mqStart(opts.sec);
  const p = opts.p || pxNextFor(mode, null);
  if (!p) { pxClose(); toast(mode === 'review' ? 'Nothing to review right now' : 'No puzzles here yet'); return; }
  pxLoad(p, opts.retry || (mode === 'daily' && dayKey() in pxS().daily)); // the daily is rated once; replays are practice
}
function pxClose() {
  if (!PX.on) return;
  if (PX.rush && !PX.rush.over) runEnd('stopped');
  pxStop();
  PX.on = false; const el = $('#pxScreen'); if (el) el.hidden = true; const ops = $('#opScreen'); if ((!ops || ops.hidden) && !FG.on) document.body.classList.remove('px-lock');
  if (PX.board) { PX.board.intercept = null; PX.board.setArrows([]); }
  if (PX.mode === 'op' && typeof opRender === 'function') { opRender(); return; }
  if (PX.mode === 'quiz') { if (S.route === 'train') rerenderQuiet(); mateSheet(MQ.sec === 'pool' ? 'pool' : 'quiz'); return; }
  if (FG.on) { fgDraw(); return; } // back to the mate you were practising
  if (S.route === 'train') rerender(); else if (S.route === 'home') rerenderQuiet();
}
function pxNextFor(mode, cur) {
  const avoid = new Set(cur ? [cur.id] : []);
  if (mode === 'daily') return pxDaily();
  if (mode === 'rated') return pxPick({ avoid });
  if (mode === 'theme') return pxPick({ theme: PX.theme, avoid });
  if (mode === 'weak') { const ts = PX.themes || weakThemes(); return pxPick({ theme: ts[Math.floor(Math.random() * ts.length)], avoid }); }
  if (mode === 'review') { const d = pxDue().filter(id => !avoid.has(id)); return d.length ? pxGet(d[0]) : null; }
  const L = PX.list || [], i = cur ? L.indexOf(cur.id) : -1; // favourites, history, your puzzles: walk the list
  for (let j = i + 1; j < L.length; j++) { const p = pxGet(L[j]); if (p) return p; }
  return null;
}
function pxLoad(p, retry) {
  const bd = PX.board; if (!p || !bd) return;
  pxClear();
  Object.assign(PX, { p, step: 0, fail: false, done: false, busy: true, delta: null, t0: Date.now(), fb: null, retry: !!retry, shown: false, alt: false, recorded: false, mileHit: null, hint: 0, pay: xpFresh(p) });
  pxHist(p);
  bd.intercept = null; bd.setArrows([]);
  bd.restore({ startFen: p.fen, moves: [], ply: 0, flipped: pxSolver(p) === 'b' });
  bd.intercept = m => pxMove(m);
  if (p.self) { PX.busy = false; pxDraw(); return; } // your own puzzles start with your move
  pxDraw();
  pxLater(() => { pxAuto(p.moves[0]); PX.step = 1; PX.busy = false; PX.t0 = Date.now(); pxDraw(); PX.board.firePre(); }, pxKind() === 'run' ? 250 : 550);
}
function pxAuto(uci) { const bd = PX.board, f = bd.intercept; bd.intercept = null; bd.playUci(uci); bd.intercept = f; pxMovesDraw(); }
function pxMove(m) {
  const p = PX.p, bd = PX.board; if (!PX.on || PX.busy || PX.done || !p) return;
  const uci = m.from + m.to + (m.promotion || ''), want = p.moves[PX.step];
  const after = new Chess(bd.curFen()); after.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' });
  const ok = uci === want || (want && uci === want.slice(0, 4) && !want[4]) || after.in_checkmate();
  if (!ok) { if (p.self && PX.step === 0 && !PX.fail) return pxEngineCheck(m, uci); return pxWrong(m); }
  pxAuto(uci); PX.step++;
  if (PX.step >= p.moves.length || after.in_checkmate()) return pxFinish(true);
  PX.busy = true; PX.fb = { cls: 'ok', text: 'Best move! Keep going…' }; pxDraw();
  pxLater(() => { pxAuto(p.moves[PX.step]); PX.step++; PX.busy = false; PX.fb = { cls: 'ok', text: 'Best move! Keep going…' }; pxDraw(); bd.firePre(); }, 420);
}
// your own puzzles: Stockfish accepts another move that is about as good as the saved answer
async function pxEngineCheck(m, uci) {
  const p = PX.p; PX.busy = true; PX.fb = { cls: 'wait', text: `${m.san}? Checking it with Stockfish…` }; pxDraw();
  let loss = null;
  try {
    const E = EV();
    if (E && await E.start()) {
      const r0 = await E.analyse(p.fen, { depth: E.state.slow ? 10 : 13 });
      const c = new Chess(p.fen); c.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' });
      const r1 = await E.analyse(c.fen(), { depth: E.state.slow ? 10 : 13 });
      if (!r0.cancelled && !r1.cancelled && r0.lines[0] && r1.lines[0]) { const pov = v => pxSolver(p) === 'w' ? v : 100 - v; loss = pov(E.winPct(r0.lines[0])) - pov(E.winPct(r1.lines[0])); }
    }
  } catch (e) { loss = null; }
  PX.busy = false;
  if (!PX.on || PX.p !== p) return;
  if (loss != null && loss < 3) { PX.alt = m.san; pxAuto(uci); PX.step = p.moves.length; return pxFinish(true); }
  pxWrong(m);
}
function pxWrong(m) {
  Sound.play('wrong');
  if (pxKind() === 'run') { runResult(false); return; }
  if (!PX.fail) { PX.fail = true; pxOutcome(false); }
  PX.fb = { cls: 'bad', text: `${m.san} isn't it.`, sub: 'Keep trying, or show the solution.' };
  pxDraw();
}
// the first result of each attempt: rating, stats, streak, review schedule and history
function pxOutcome(win) {
  if (PX.recorded) return; PX.recorded = true;
  const x = pxS(), p = PX.p, rated = pxRated();
  let d = null;
  if (rated) {
    d = pxRate(p, win); PX.delta = d;
    x.n++; if (win) x.w++;
    x.seen[p.id] = win ? 1 : 0;
    const ks = Object.keys(x.seen); if (ks.length > 5000) for (const k of ks.slice(0, ks.length - 5000)) delete x.seen[k];
    for (const t of p.th.concat(p.op ? ['op:' + p.op] : [])) { if (!PX_THEMES[t] && !t.startsWith('op:')) continue; const a = x.th[t] || (x.th[t] = [0, 0]); a[1]++; if (win) a[0]++; }
    if (win) { x.ps++; x.psb = Math.max(x.psb, x.ps); } else x.ps = 0;
  }
  pxSrs(p, win);
  x.log.push({ id: p.id, t: Date.now(), ok: win ? 1 : 0, d, m: PX.mode }); if (x.log.length > 100) x.log.splice(0, x.log.length - 100);
  saveSettings();
}
function pxFinish(win) {
  const p = PX.p; PX.done = true; PX.busy = false;
  if (pxKind() === 'run') { runResult(true); return; }
  const secs = Math.round((Date.now() - PX.t0) / 1000), clean = !PX.fail;
  if (clean) pxOutcome(true);
  if (PX.mode === 'daily' && !PX.retry) { const x = pxS(); x.daily[dayKey()] = clean ? 1 : 0; const ks = Object.keys(x.daily).sort(); while (ks.length > 60) delete x.daily[ks.shift()]; const d = S.activity[dayKey()] || (S.activity[dayKey()] = {}); d.daily = 1; saveActivity(); }
  if (PX.pay && !PX.shown) xpCount(clean ? 'w' : 'f');
  if (PX.mode === 'daily' && !PX.retry && !PX.shown) xpCount('d');
  if (pxKind() !== 'rated') xpMark(p.id);
  PX.pay = false;
  if (PX.pat && clean) mtSolved(PX.pat, p.id);
  saveSettings(); if (!PX.retry) PX.count = (PX.count || 0) + 1;
  if (clean) Sound.play('correct');
  const x = pxS(), last = PX.board.main[PX.board.main.length - 1] || '', time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const streak = pxRated() && clean && x.ps >= 2 ? ` · ${x.ps} in a row${x.ps === x.psb && x.ps >= 3 ? ' (best!)' : ''}` : '';
  PX.fb = PX.shown ? { cls: 'miss', text: 'Solution shown', sub: 'Have another look, then retry it or move on. It comes back for review tomorrow.' }
    : PX.fail ? { cls: 'miss', text: `Solved: ${last}`, sub: pxRated() ? 'You got there in the end. Only a first-try solve counts for your rating.' : 'You got there. It comes back for review tomorrow.' }
    : PX.alt ? { cls: 'ok', text: `Correct! ${PX.alt} works too`, sub: `Stockfish agrees. The saved answer was ${p.moves[0]}.` }
    : { cls: 'ok', text: `Correct! ${last}`, sub: `Solved first try in ${time}${streak}.` };
  pxDraw();
  const mile = !!PX.mileHit;
  if (PX.mileHit) { const m = PX.mileHit; PX.mileHit = null; confetti(`Puzzle rating ${m}! A new milestone.`); }
  // setting: on a first-try solve, go straight on to the next puzzle
  if (clean && S.settings.pzAuto && PX.mode !== 'daily' && pxNextFor(PX.mode, p)) pxLater(() => { if (PX.on && PX.p === p && PX.done) pxNext(); }, mile ? 2600 : 1100);
  if (PX.mode === 'daily' && !PX.retry) rerenderQuiet();
}
function rerenderQuiet() { if (S.route === 'train' || S.route === 'home') { const y = scrollY; rerender(); scrollTo(0, y); } }
function pxShow() {
  const p = PX.p; if (!PX.on || PX.done || PX.busy || !p) return;
  if (!PX.fail) { PX.fail = true; pxOutcome(false); }
  PX.shown = true; PX.busy = true; pxDraw();
  const stepOn = () => {
    if (!PX.on || PX.p !== p) return;
    if (PX.step >= p.moves.length) { PX.busy = false; pxFinish(false); return; }
    const u = p.moves[PX.step], mine = PX.board.curFen().split(' ')[1] === pxSolver(p);
    pxAuto(u);
    if (mine) PX.board.setArrows([{ from: u.slice(0, 2), to: u.slice(2, 4), color: '#81b64c', opacity: .75 }]);
    PX.step++; pxLater(stepOn, 650);
  };
  stepOn();
}
// hint: first the piece to move, then the move itself. Like a shown solution, it means no first-try solve
function pxHint() {
  const p = PX.p; if (!PX.on || PX.done || PX.busy || !p) return;
  const u = p.moves[PX.step]; if (!u) return;
  if (!PX.fail) { PX.fail = true; pxOutcome(false); }
  PX.hint = (PX.hint || 0) + 1;
  PX.board.setArrows([PX.hint > 1 ? { from: u.slice(0, 2), to: u.slice(2, 4), color: '#81b64c', opacity: .8 } : { ring: true, from: u.slice(0, 2), color: '#81b64c', opacity: .9 }]);
  PX.fb = { cls: 'wait', text: PX.hint > 1 ? 'Hint: play the arrow' : 'Hint: move the circled piece', sub: pxRated() ? 'With a hint, the puzzle no longer counts as a first-try solve.' : '' };
  pxDraw();
}
// the moves of the game that led to the puzzle, from the Lichess puzzle API (online; kept on the device), then your moves
const PZH_KEY = 'chessShelf.pzHist';
function pzhStore() { try { return JSON.parse(localStorage.getItem(PZH_KEY) || '{}'); } catch (e) { return {}; } }
function pxHist(p) {
  PX.hist = null;
  if (!p || p.self || pxKind() === 'run' || !/^[A-Za-z0-9]{5,6}$/.test(p.id)) return;
  const st = pzhStore(); if (st[p.id]) { PX.hist = st[p.id]; return; }
  if (!navigator.onLine) return;
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 6000);
  fetch(`https://lichess.org/api/puzzle/${p.id}`, { signal: ctl.signal }).then(r => r.ok ? r.json() : null).then(j => {
    clearTimeout(to);
    const mv = j && j.game && typeof j.game.pgn === 'string' ? j.game.pgn.trim().split(/\s+/) : null; if (!mv || !mv.length) return;
    const pre = mv.slice(0, -1), c = new Chess(); // the last move is the opponent's move that starts the puzzle
    for (const m of pre) if (!c.move(m)) return;
    if (c.fen().split(' ').slice(0, 2).join(' ') !== p.fen.split(' ').slice(0, 2).join(' ')) return;
    const s2 = pzhStore(); s2[p.id] = pre; const ks = Object.keys(s2); if (ks.length > 300) delete s2[ks[0]];
    try { localStorage.setItem(PZH_KEY, JSON.stringify(s2)); } catch (e) { /* storage full: just skip */ }
    if (PX.p === p) { PX.hist = pre; pxMovesDraw(); }
  }).catch(() => clearTimeout(to));
}
function pxMovesDraw() {
  const box = $('#pxMoves'); if (!box) return;
  const kind = pxKind(), p = PX.p, bd = PX.board;
  if (!PX.on || !p || !bd || kind === 'op' || kind === 'drill' || kind === 'run' || kind === 'quiz') { box.hidden = true; box.innerHTML = ''; return; }
  const hist = PX.hist || [], mine = bd.main.slice(0, bd.ply), f = p.fen.split(' ');
  const start = PX.hist ? hist.length : (Math.max(1, +f[5] || 1) - 1) * 2 + (f[1] === 'b' ? 1 : 0);
  const all = (PX.hist ? hist : []).map(m => [m, 'pre']).concat(mine.map(m => [m, 'pz']));
  if (!all.length) { box.hidden = true; return; }
  const first = PX.hist ? 0 : start;
  let h = PX.hist ? '' : '<span class="pm-gap">…</span>';
  all.forEach(([m, cls], i) => {
    const ply = first + i, white = ply % 2 === 0;
    const no = white || i === 0 ? `<span class="pm-no">${Math.floor(ply / 2) + 1}.${white ? '' : '..'}</span>` : '';
    h += `<span class="pmw">${no}<span class="pm ${cls}${i === all.length - 1 ? ' cur' : ''}">${esc(m)}</span></span> `;
  });
  box.innerHTML = `<div class="pm-in">${h}</div>`; box.hidden = false; box.firstChild.scrollTop = box.firstChild.scrollHeight; // the latest moves, in whole rows
}
function pxTags(p) {
  if (p.self) return ['Your puzzle', p.name ? p.name : ''].filter(Boolean);
  const th = p.th.filter(t => PX_THEMES[t]).map(t => PX_THEMES[t][0]);
  const n = Math.floor(p.moves.length / 2);
  return th.slice(0, 4).concat(p.op ? [p.op.replace(/_/g, ' ')] : [], [`${n === 1 ? 'One move' : n + ' moves'}`, `Rated ${p.r}`]);
}
function pxAnalyse() {
  const p = PX.p, bd = PX.board; if (!p) return;
  const st = { startFen: p.fen, moves: bd.main.slice(), ply: bd.main.length, flipped: bd.flipped, meta: {} };
  pxClear(); PX.on = false; $('#pxScreen').hidden = true; document.body.classList.remove('px-lock');
  if (FG.on) $('#fgScreen').hidden = true; // it comes back with the puzzle
  openBoardView(st, { fromPx: true });
}
function pxNext() {
  if (PX.mode === 'daily') PX.mode = 'rated';
  const p = pxNextFor(PX.mode, PX.p);
  if (!p) { toast(PX.mode === 'review' ? 'All caught up on reviews' : 'That was the last one'); pxClose(); return; }
  pxLoad(p, false);
}
function pxFavToggle() {
  const p = PX.p; if (!p) return;
  const x = pxS();
  if (x.fav[p.id]) delete x.fav[p.id]; else { x.fav[p.id] = Date.now(); const ks = Object.keys(x.fav); if (ks.length > 500) delete x.fav[ks.sort((a, b) => x.fav[a] - x.fav[b])[0]]; }
  saveSettings(); pxDraw(); toast(x.fav[p.id] ? 'Added to favourites' : 'Removed from favourites');
}
function pxModeTitle() {
  const m = PX.mode;
  if (m === 'rush') return `Puzzle Rush · ${PX.rush.min} min`;
  if (m === 'survival') return 'Survival';
  if (m === 'drill') return PX.drill.d.name;
  if (m === 'op') return opTitle();
  if (m === 'quiz') return 'What mate is it?';
  if (PX.retry && pxKind() === 'rated') return 'Retry · not rated';
  return ({ rated: 'Rated puzzle', daily: 'Daily puzzle', weak: 'Weak spots', review: 'Review misses', fav: 'Favourite', hist: 'From your history', mine: (PX.p && PX.p.name) || 'Your puzzle' })[m]
    || (m === 'theme' ? pxThemeName(PX.theme) : m === 'pat' ? mtCh(PX.pat).t : 'Puzzle');
}
function pxModeSub() {
  const m = PX.mode, k = pxKind();
  if (m === 'rush') return '3 mistakes and it’s over';
  if (m === 'survival') return 'One mistake and it’s over';
  if (m === 'drill') return goalText(PX.drill.d);
  if (m === 'op') return opSub();
  if (m === 'quiz') return mqSub();
  if (m === 'daily') return new Date().toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  if (m === 'pat') return `Practice · ${mtDone(mtCh(PX.pat))} of ${mtCh(PX.pat).p.length} solved`;
  if (m === 'weak') return (PX.themes || []).map(pxThemeName).join(' · ');
  if (m === 'review') { const n = pxDue().length; return `Practice · ${n} more due`; }
  if (k === 'practice' || PX.retry) return 'Practice · not rated';
  return `Puzzle ${pxToday().n + (PX.done ? 0 : 1)} today`;
}
function winHTML(fb, dl, p) {
  const x = pxS();
  return `<div class="px-win"><span class="win-ck">${icon('check')}</span><h2>${esc(fb.text)}</h2>${fb.sub ? `<p class="mute small">${esc(fb.sub)}</p>` : ''}${dl != null && !PX.retry ? `<div class="win-r">${x.r} <span class="${dl >= 0 ? 'up' : 'down'}">${dl >= 0 ? '+' : '−'}${Math.abs(dl)}</span></div>` : ''}<div class="px-tags">${pxTags(p).map(t => `<span>${esc(t)}</span>`).join('')}</div></div>`;
}
function pxDraw() {
  const el = $('#pxScreen'), p = PX.p; if (!el || !PX.on) return;
  const x = pxS(), kind = pxKind(), run = kind === 'run';
  $('#pxTitle', el).textContent = pxModeTitle();
  $('#pxSub', el).textContent = pxModeSub();
  $('#pxRate', el).innerHTML = run || kind === 'drill' || kind === 'op' || kind === 'quiz' ? '' : `<b>${x.r}</b><small>your rating</small>`;
  const fav = $('#pxFav', el), canFav = p && !p.self && kind !== 'run' && kind !== 'drill' && kind !== 'quiz';
  fav.hidden = !canFav; if (canFav) { const on = !!x.fav[p.id]; fav.classList.toggle('on', on); fav.setAttribute('aria-pressed', on); fav.setAttribute('aria-label', on ? 'Remove from favourites' : 'Add to favourites'); }
  const good = PX.done && (run ? !PX.rush.over && PX.rush.trail[PX.rush.trail.length - 1] === 1 : ['drill', 'op', 'quiz'].indexOf(kind) < 0 && !PX.fail && !PX.shown);
  el.classList.toggle('px-won', !!good); // the board glows green
  pxMovesDraw();
  if (kind === 'drill') return drillDraw(el);
  if (kind === 'op') { opDraw(el); return; }
  if (kind === 'quiz') return mqDraw(el);
  const solver = p ? pxSolver(p) : 'w', name = solver === 'w' ? 'White' : 'Black';
  $('#pxTurn', el).innerHTML = !p ? '' : `<i class="px-dot ${solver}"></i><span>${PX.done && run ? (PX.rush.over ? 'Run over' : PX.rush.trail[PX.rush.trail.length - 1] ? 'Solved!' : 'Not the best move') : PX.done ? (PX.fail ? 'Puzzle over' : 'Solved!') : PX.step === 0 && !p.self ? 'Your opponent moves first…' : `${name} to play${PX.step > 1 ? '' : ' · find the best move'}`}</span>`;
  const fb = PX.fb, dl = PX.delta;
  $('#pxFb', el).innerHTML = run ? runPanel() : fb && good ? winHTML(fb, dl, p) : fb ? `<div class="px-fb px-${fb.cls}">${dl != null && !PX.retry ? `<span class="px-delta ${dl >= 0 ? 'up' : 'down'}">${dl >= 0 ? '+' : '−'}${Math.abs(dl)}</span>` : ''}<b>${esc(fb.text)}</b>${fb.sub ? `<div class="mute small">${esc(fb.sub)}</div>` : ''}${PX.done ? `<div class="px-tags">${pxTags(p).map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}</div>` : '';
  const acts = $('#pxActs', el);
  const hasNext = PX.done && !run && (PX.mode === 'daily' || pxNextFor(PX.mode === 'daily' ? 'rated' : PX.mode, p));
  if (run) acts.innerHTML = PX.rush.over ? `<button class="btn" id="pxRushAgain">Play again</button><button class="btn primary" id="pxDone">Done</button>` : `<button class="btn ghost" id="pxRushStop">End run</button>`;
  else if (PX.done) acts.innerHTML = `<button class="btn" id="pxRetry">Retry</button><button class="btn" id="pxAna">Analyse</button>${hasNext ? `<button class="btn primary" id="pxNx">${PX.mode === 'daily' ? 'Rated puzzles' : PX.mode === 'review' ? 'Next review' : 'Next puzzle'}</button>` : `<button class="btn primary" id="pxDone">Done</button>`}`;
  else acts.innerHTML = `<button class="btn ghost" id="pxHint" ${PX.busy || (PX.step === 0 && !p.self) ? 'disabled' : ''}>${PX.hint ? 'Show move' : 'Show hint'}</button><button class="btn ghost" id="pxShow" ${PX.busy || (PX.step === 0 && !p.self) ? 'disabled' : ''}>Show solution</button>${PX.fail || !pxRated() ? `<button class="btn" id="pxSkip" ${PX.busy ? 'disabled' : ''}>Skip</button>` : ''}`;
  acts.className = 'px-acts' + (PX.done && !run ? ' three' : '');
  const on = (id, fn) => { const b = $('#' + id, el); if (b) b.onclick = fn; };
  on('pxRetry', () => pxLoad(PX.p, true)); on('pxAna', pxAnalyse); on('pxNx', pxNext); on('pxShow', pxShow); on('pxHint', pxHint);
  on('pxSkip', () => { if (PX.mode === 'daily' && !PX.retry) PX.mode = 'rated'; pxNext(); });
  on('pxRushAgain', () => runStart(PX.mode, PX.rush.min)); on('pxDone', pxClose); on('pxRushStop', () => runEnd('stopped'));
  $('#pxRush', el).innerHTML = run ? runBar() : '';
  $('#pxGoal', el).innerHTML = run ? runGoal() : '';
  if (run && PX.rush.over) bindRunEnd(el);
}

/* Puzzle Rush (clock, three strikes) and Survival (no clock, one life): puzzles get harder as you go */
function runStart(type, min) {
  pxStop();
  const x = pxS(); PX.mode = type; PX.retry = false; PX.drill = null;
  PX.rush = { type, min, end: type === 'rush' ? Date.now() + min * 60000 : Infinity, score: 0, strikes: 0, limit: type === 'rush' ? 3 : 1, trail: [], i: 0, used: new Set(), over: false, iv: null, best0: type === 'rush' ? x.rush[min] || 0 : x.surv, base: type === 'rush' ? 600 : Math.max(500, x.r - 400) };
  if (type === 'rush') PX.rush.iv = setInterval(rushTick, 250);
  runNext();
}
const runTarget = R0 => R0.type === 'rush' ? Math.min(2800, 600 + R0.i * 60 + (R0.i > 10 ? (R0.i - 10) * 30 : 0)) : Math.min(2900, R0.base + R0.i * 35);
function runNext() {
  const R0 = PX.rush, p = pxPick({ near: runTarget(R0), avoid: R0.used, repeat: true });
  R0.used.add(p.id); R0.i++;
  pxLoad(p);
}
function rushTick() {
  const R0 = PX.rush; if (!R0 || R0.over) return;
  const c = $('#pxClock'); const left = Math.max(0, R0.end - Date.now());
  if (c) { const s = Math.ceil(left / 1000); c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; c.classList.toggle('low', s <= 15); }
  if (!left) runEnd('time');
}
function runResult(win) {
  const R0 = PX.rush; if (!R0 || R0.over) return;
  if (win && PX.pay) { PX.pay = false; xpMark(PX.p.id); xpCount('r'); }
  if (win) { R0.score++; Sound.play('correct'); } else R0.strikes++;
  R0.trail.push(win ? 1 : 0);
  PX.done = true; PX.busy = true;
  if (R0.strikes >= R0.limit) { pxDraw(); pxLater(() => runEnd('strikes'), 500); return; }
  pxDraw();
  pxLater(() => { if (PX.rush === R0 && !R0.over) runNext(); }, win ? 350 : 700);
}
function runEnd(why) {
  const R0 = PX.rush; if (!R0 || R0.over) return;
  R0.over = true; R0.why = why; clearInterval(R0.iv); pxClear();
  PX.busy = true; PX.done = true; if (PX.board) PX.board.intercept = null;
  const x = pxS();
  if (R0.type === 'rush') { R0.newBest = R0.score > (x.rush[R0.min] || 0) && R0.score > 0; if (R0.newBest) x.rush[R0.min] = R0.score; x.rush.runs = (x.rush.runs || 0) + 1; }
  else { R0.newBest = R0.score > x.surv && R0.score > 0; if (R0.newBest) x.surv = R0.score; x.survRuns = (x.survRuns || 0) + 1; }
  saveSettings();
  pxDraw();
}
function runBar() {
  const R0 = PX.rush;
  const left = R0.type === 'rush' ? `<div class="px-clock${Math.ceil(Math.max(0, R0.end - Date.now()) / 1000) <= 15 ? ' low' : ''}" id="pxClock" role="timer" aria-label="Time left">${(() => { const s = Math.ceil(Math.max(0, R0.end - Date.now()) / 1000); return R0.over && R0.why !== 'time' ? '–' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; })()}</div>
    <div class="px-x" aria-label="${R0.strikes} of 3 mistakes">${[0, 1, 2].map(i => `<span class="${i < R0.strikes ? 'bad' : ''}">✕</span>`).join('')}</div>`
    : `<div class="px-lvl"><b>${PX.p ? PX.p.r : runTarget(R0)}</b><small>puzzle rating</small></div><div class="px-x" aria-label="${R0.strikes ? 'No lives left' : 'One life'}"><span class="${R0.strikes ? 'bad' : 'life'}">${R0.strikes ? '✕' : '♥'}</span></div>`;
  return `<div class="px-rush">${left}<div class="px-score"><b id="pxScore">${R0.score}</b><small>solved</small></div></div>
    ${R0.trail.length ? `<div class="px-trail">${R0.trail.map((w, i) => `<i class="${w ? '' : 'bad'}">${w ? R0.trail.slice(0, i + 1).filter(Boolean).length : '✕'}</i>`).join('')}</div>` : ''}`;
}
function runPanel() {
  const R0 = PX.rush; if (!R0.over) return '';
  const tasks = S.tasks.filter(t => isScore(t) && !t.completed), rush = R0.type === 'rush';
  const title = rush ? (R0.why === 'time' ? 'Time’s up!' : R0.why === 'strikes' ? 'Three mistakes: run over' : 'Run ended') : (R0.why === 'strikes' ? 'Run over' : 'Run ended');
  const best = rush ? `Your ${R0.min}-minute best: ${pxS().rush[R0.min] || 0}` : `Your Survival best: ${pxS().surv}`;
  return `<div class="px-fb px-${R0.newBest ? 'ok' : 'miss'}"><b>${title}</b>
    <div class="px-big">${R0.score}<small> solved</small></div><div class="mute small">${R0.newBest ? `New ${rush ? R0.min + '-minute' : 'Survival'} best! Before: ${R0.best0}` : best}</div>
    ${tasks.length && R0.score ? `<div class="px-log"><span class="mute small">Log this score to a custom task:</span>${tasks.map(t => `<button class="btn sm" data-rlog="${esc(t.id)}">${icon('target')} ${esc(t.name)}</button>`).join('')}</div>` : ''}</div>`;
}
function bindRunEnd(el) {
  $$('[data-rlog]', el).forEach(b => b.onclick = async () => {
    const t = S.tasks.find(x => x.id === b.dataset.rlog); if (!t) return;
    const n = PX.rush.score, prev = t.best;
    if (t.best == null || n > t.best) t.best = n;
    t.done = t.best; if (t.done >= t.goal) t.completed = true;
    await saveTasks(); b.disabled = true; b.innerHTML = `${icon('check')} Logged`;
    toast(t.completed && (prev == null || prev < t.goal) ? `Target reached: ${n}!` : prev != null && n > prev ? `New best for ${t.name}: ${n}` : `Score saved · best ${t.best}`);
  });
}
function runGoal() {
  const R0 = PX.rush;
  if (R0.type !== 'rush') return `<div class="px-goal">Your best: ${pxS().surv} · puzzles get about 35 points harder each time</div>`;
  const t = rushTask(), best = pxS().rush[R0.min] || 0;
  if (!t) return `<div class="px-goal">Your ${R0.min}-minute best: ${best}</div>`;
  const g = Math.max(1, t.goal);
  return `<div class="px-goal">Your best ${best} · goal ${g} (custom task “${esc(t.name)}”)<div class="mk"><i style="width:${Math.min(100, R0.score / g * 100)}%"></i><em style="left:${Math.min(99, best / g * 100)}%"></em></div></div>`;
}

/* endgame drills: play the position out against Stockfish */
// a new starting position, sometimes mirrored left to right; never the one you just had
const drillLast = {};
function drillPick(d) {
  const all = [d.fen, ...DRILL_POS[d.id].split(' ').map(b => `${b} ${d.side} - - 0 1`)];
  const mir = f => { const [b, ...r] = f.split(' '); return [b.split('/').map(x => [...x].reverse().join('')).join('/'), ...r].join(' '); };
  const pool = all.concat(all.map(mir)).filter(f => f !== drillLast[d.id]);
  return pool[Math.floor(Math.random() * pool.length)];
}
function drillStart(d, fen = d.fen) {
  drillLast[d.id] = fen;
  const bd = PX.board, prev = PX.drill;
  PX.mode = 'drill'; PX.p = null; PX.retry = false;
  PX.drill = { d, fen, moves: 0, over: false, ok: false, busy: false, msg: null, tok: (prev ? prev.tok : 0) + 1 };
  bd.intercept = null; bd.setArrows([]);
  bd.restore({ startFen: fen, moves: [], ply: 0, flipped: d.side === 'b' });
  bd.intercept = m => drillMove(m);
  pxDraw();
}
// tutorial: the computer plays both sides and explains the method
function drillTut(d) {
  pxStop();
  const bd = PX.board, t = DRILL_TUT[d.id], prev = PX.drill;
  PX.mode = 'drill'; PX.p = null; PX.retry = false;
  PX.drill = { d, fen: prev && prev.d === d ? prev.fen : d.fen, moves: 0, over: false, ok: false, busy: false, msg: null, tok: (prev ? prev.tok : 0) + 1, tut: { i: 0, mv: t.moves.split(' '), t, play: false } };
  bd.intercept = null; bd.setArrows([]);
  bd.restore({ startFen: d.fen, moves: t.moves.split(' '), ply: 0, flipped: d.side === 'b' });
  bd.intercept = () => {}; // you watch here; your moves come in the drill
  pxDraw();
}
function tutNote(T) { for (let j = T.i - 1; j >= 0; j--) if (T.t.notes[j]) return { text: T.t.notes[j], now: j === T.i - 1 }; return { text: T.t.intro, now: true }; }
function tutGo(i) {
  const D = PX.drill, T = D && D.tut; if (!T || !PX.on) return;
  const fwd = i === T.i + 1; T.i = Math.max(0, Math.min(T.mv.length, i));
  PX.board.go(T.i, fwd);
  if (fwd) { const m = T.mv[T.i - 1]; Sound.play(m.includes('#') ? 'mate' : m.includes('+') ? 'check' : m.includes('=') ? 'promote' : m.includes('x') ? 'capture' : 'move'); }
  if (T.i >= T.mv.length) T.play = false;
  pxDraw();
}
function tutPlay(on) {
  const D = PX.drill, T = D && D.tut; if (!T) return;
  pxClear(); T.play = on;
  if (on && T.i >= T.mv.length) { T.i = 0; PX.board.go(0); }
  const next = () => { // longer notes stay up longer
    const n = tutNote(T), wait = T.i === 0 ? 3200 : n.now ? Math.min(5200, 1500 + n.text.length * 32) : 1100;
    pxLater(() => { if (PX.drill !== D || !T.play) return; tutGo(T.i + 1); if (T.play) next(); }, wait);
  };
  if (on) next();
  pxDraw();
}
function tutDraw(el) {
  const D = PX.drill, T = D.tut, d = D.d, n = T.mv.length, end = T.i >= n, note = tutNote(T);
  const f = d.fen.split(' '), base = f[1] === 'b' ? 1 : 0, ply = base + T.i - 1;
  const mv = T.i ? `${Math.floor(ply / 2) + 1}${ply % 2 ? '…' : '.'}${T.mv[T.i - 1]}` : 'The idea';
  $('#pxTurn', el).innerHTML = `<i class="px-dot ${d.side}"></i><span>Tutorial · ${esc(goalText(d))}</span>`;
  $('#pxFb', el).innerHTML = `<div class="px-fb px-${end ? 'ok' : 'wait'}"><span class="px-delta mute">${T.i}/${n}</span><b>${esc(mv)}</b><div class="tut-note${note.now ? '' : ' mute'}">${esc(note.text)}</div></div>`;
  const acts = $('#pxActs', el); acts.className = 'px-acts';
  acts.innerHTML = `<button class="btn" id="tutBack" ${T.i ? '' : 'disabled'}>Back</button><button class="btn" id="tutPlay">${T.play ? 'Pause' : end ? 'Replay' : 'Play'}</button>`
    + (end ? '<button class="btn primary" id="tutTry">Try it</button>' : '<button class="btn primary" id="tutNext">Next</button>');
  $('#pxGoal', el).innerHTML = end ? '' : '<button class="btn ghost" id="tutTry" style="width:100%">Skip to the drill</button>';
  const on = (id, fn) => { const b = $('#' + id, el); if (b) b.onclick = fn; };
  on('tutBack', () => { pxClear(); T.play = false; tutGo(T.i - 1); });
  on('tutNext', () => { pxClear(); T.play = false; tutGo(T.i + 1); });
  on('tutPlay', () => tutPlay(!T.play));
  on('tutTry', () => { pxStop(); drillStart(d, D.fen); }); // back to the position you came from
  $('#pxRush', el).innerHTML = '';
}
function drillEnd(ok, text, sub) {
  const D = PX.drill; D.over = true; D.ok = ok; D.busy = false; PX.board.intercept = null; PX.board.setArrows([]);
  D.msg = { cls: ok ? 'ok' : 'bad', text, sub };
  if (ok) { const x = pxS(), pr = x.drills[D.d.id] || {}; x.drills[D.d.id] = { ok: 1, n: (pr.n || (pr.ok ? 1 : 0)) + 1, best: Math.min(pr.best || Infinity, D.moves), at: Date.now() }; saveSettings(); Sound.play('correct'); }
  else Sound.play('wrong');
  pxDraw();
}
function drillAfterUser(c, m) {
  const D = PX.drill, g = D.d.goal;
  if (g === 'stop') { // the pawn is gone for good and nothing can take back
    const foe = c.board().flat().filter(x => x && x.color !== D.d.side).length;
    if (foe === 1 && !c.moves({ verbose: true }).some(x => x.to === m.to)) { drillEnd(true, 'You won the pawn!', `Done in ${D.moves} move${D.moves === 1 ? '' : 's'}.`); return true; }
  }
  if (c.in_checkmate()) { drillEnd(g !== 'draw', g !== 'draw' ? 'Checkmate!' : 'Checkmate?', `Done in ${D.moves} move${D.moves === 1 ? '' : 's'}.`); return true; }
  if (g === 'promote' && m.promotion && !c.moves({ verbose: true }).some(x => x.to === m.to)) { drillEnd(true, 'Promoted safely!', `Done in ${D.moves} move${D.moves === 1 ? '' : 's'}.`); return true; }
  if (c.in_draw() || c.in_stalemate()) { drillEnd(g === 'draw', g === 'draw' ? 'Draw! You held it.' : c.in_stalemate() ? 'Stalemate: the win is gone' : 'It’s a draw', g === 'draw' ? '' : 'Try again and leave the king a square.'); return true; }
  return false;
}
async function drillMove(m) {
  const D = PX.drill; if (!D || D.over || D.busy || !PX.on) return;
  const bd = PX.board, uci = m.from + m.to + (m.promotion || '');
  pxAuto(uci); D.moves++; bd.setArrows([]);
  const c = new Chess(bd.curFen());
  if (drillAfterUser(c, m)) return;
  D.busy = true; D.msg = { cls: 'wait', text: 'Stockfish is thinking…' }; pxDraw();
  const E = EV(), tok = D.tok; let r = null;
  try { if (E && await E.start()) r = await E.analyse(c.fen(), { depth: E.state.slow ? 10 : 14, maxtime: 6000 }); } catch (e) { r = null; }
  if (!PX.on || PX.drill !== D || D.tok !== tok) return;
  D.busy = false;
  const line = r && !r.cancelled && r.lines && r.lines[0];
  if (!line || !line.pv || !line.pv[0]) { D.msg = { cls: 'bad', text: 'Stockfish could not answer.', sub: 'Endgame drills need Stockfish. Tap Restart to try again.' }; pxDraw(); return; }
  const g = D.d.goal, eng = D.d.side === 'w' ? 'b' : 'w', forEng = l => eng === 'w' ? E.winPct(l) : 100 - E.winPct(l), slip = w => g === 'draw' ? w > 90 : w > 40;
  let engWin = forEng(line);
  if (slip(engWin)) { // a quick look can misjudge a sacrifice: look deeper before calling it a mistake
    D.busy = true; let r2 = null;
    try { r2 = await E.analyse(c.fen(), { depth: E.state.slow ? 18 : 22, maxtime: 6000 }); } catch (e) { r2 = null; }
    if (!PX.on || PX.drill !== D || D.tok !== tok) return;
    D.busy = false;
    const l2 = r2 && !r2.cancelled && r2.lines && r2.lines[0]; if (l2) engWin = forEng(l2);
  }
  if (g !== 'draw' && slip(engWin)) { drillEnd(false, 'That lets the win slip', `After ${m.san} Stockfish can hold. Restart and try another way.`); return; }
  if (g === 'draw' && slip(engWin)) { drillEnd(false, 'That loses', `After ${m.san} Stockfish is winning. Restart and try another way.`); return; }
  pxAuto(line.pv[0]);
  const c2 = new Chess(bd.curFen());
  if (c2.in_checkmate()) { drillEnd(false, 'You were checkmated'); return; }
  if (c2.in_draw() || c2.in_stalemate()) { drillEnd(g === 'draw', g === 'draw' ? 'Draw! You held it.' : 'It’s a draw', g === 'draw' ? '' : 'Restart and try again.'); return; }
  if (g === 'draw' && D.moves >= DRILL_HOLD) { drillEnd(true, `You held it for ${DRILL_HOLD} moves!`, 'Stockfish could not break through.'); return; }
  D.msg = { cls: 'ok', text: 'Your move', sub: g === 'draw' ? `${D.moves} of ${DRILL_HOLD} moves held.` : `${D.moves} move${D.moves === 1 ? '' : 's'} so far.` };
  pxDraw(); bd.firePre();
}
async function drillHint() {
  const D = PX.drill; if (!D || D.over || D.busy) return;
  D.busy = true; D.msg = { cls: 'wait', text: 'Looking for a good move…' }; pxDraw();
  const E = EV(), tok = D.tok; let r = null;
  try { if (E && await E.start()) r = await E.analyse(PX.board.curFen(), { depth: E.state.slow ? 10 : 14, maxtime: 6000 }); } catch (e) { r = null; }
  if (!PX.on || PX.drill !== D || D.tok !== tok) return;
  D.busy = false;
  const u = r && !r.cancelled && r.lines[0] && r.lines[0].pv && r.lines[0].pv[0];
  if (u) { PX.board.setArrows([{ from: u.slice(0, 2), to: u.slice(2, 4), color: '#81b64c', opacity: .75 }]); D.msg = { cls: 'ok', text: 'Try the arrow', sub: 'Stockfish’s choice in this position.' }; }
  else D.msg = { cls: 'bad', text: 'No hint available', sub: 'Stockfish could not start on this device.' };
  pxDraw();
}
function drillDraw(el) {
  const D = PX.drill, d = D.d;
  if (D.tut) return tutDraw(el);
  $('#pxTurn', el).innerHTML = `<i class="px-dot ${d.side}"></i><span>You play ${d.side === 'w' ? 'White' : 'Black'} · ${esc(goalText(d))}</span>`;
  const msg = D.msg || { cls: 'wait', text: goalText(d), sub: `${d.desc}. Stockfish ${d.goal === 'draw' ? 'attacks' : 'defends'} with its best moves.` };
  $('#pxFb', el).innerHTML = `<div class="px-fb px-${msg.cls}"><b>${esc(msg.text)}</b>${msg.sub ? `<div class="mute small">${esc(msg.sub)}</div>` : ''}</div>`;
  const acts = $('#pxActs', el); acts.className = 'px-acts';
  acts.innerHTML = D.over ? `<button class="btn" id="pxDrills">All drills</button><button class="btn" id="pxTut">Tutorial</button><button class="btn primary" id="${D.ok ? 'pxDrillNew' : 'pxDrillAgain'}">${D.ok ? 'New position' : 'Try again'}</button>`
    : `<button class="btn ghost" id="pxHint" ${D.busy ? 'disabled' : ''}>Hint</button><button class="btn" id="pxTut">Tutorial</button><button class="btn" id="pxDrillAgain">Restart</button>`;
  const on = (id, fn) => { const b = $('#' + id, el); if (b) b.onclick = fn; };
  on('pxHint', drillHint); on('pxDrillAgain', () => { pxStop(); drillStart(d, D.fen); }); on('pxDrills', drillsSheet); on('pxTut', () => drillTut(d));
  $('#pxRush', el).innerHTML = '';
  $('#pxGoal', el).innerHTML = D.over && D.ok ? '' : '<button class="btn ghost" id="pxDrillNew" style="width:100%">New position</button>';
  on('pxDrillNew', () => { pxStop(); drillStart(d, drillPick(d)); });
}
let drillGrp = -1; // the group you last played from stays open
function drillsSheet() {
  const x = pxS(), G = DRILL_GROUPS.map(([t, ids]) => [t, ids.split(' ').map(id => DRILLS.find(d => d.id === id))]);
  if (drillGrp < 0) drillGrp = Math.max(0, G.findIndex(([, ds]) => ds.some(d => !x.drills[d.id])));
  const row = d => { const r = x.drills[d.id], n = r && (r.n || 1); return `<button class="px-th" data-dr="${d.id}"><span class="mini-board px-th-mb" aria-hidden="true">${K.miniBoardHTML(d.fen)}</span><span class="grow"><b>${esc(d.name)}</b><small>${esc(d.desc)}</small><small class="px-goaltag">${esc(goalText(d))}</small></span>${r ? `<span class="px-done" aria-label="Done ${n} time${n === 1 ? '' : 's'}">${icon('check')}<small>${n}×</small></span>` : ''}</button>`; };
  openSheet(`<h3>Endgame drills</h3><p class="mute small">Play these out against Stockfish until you reach the goal. Once you’ve done a drill, each replay starts from a new position.</p>
    ${G.map(([t, ds], i) => `<details class="op-ch dr-g" data-g="${i}" ${i === drillGrp ? 'open' : ''}><summary><span class="grow"><b>${t}</b></span><span class="op-cnt">${ds.filter(d => x.drills[d.id]).length}/${ds.length}</span>${icon('chev')}</summary>${ds.map(row).join('')}</details>`).join('')}`, s => {
    $$('[data-dr]', s).forEach(b => b.onclick = () => { drillGrp = +b.closest('[data-g]').dataset.g; closeSheet(); pxOpen('drill', { d: DRILLS.find(d => d.id === b.dataset.dr) }); });
    const o = $('.dr-g[open]', s); if (o && drillGrp > 0) o.scrollIntoView({ block: 'nearest' });
  });
}

/* sheets */
function rushSheet() {
  const r = pxS().rush;
  openSheet(`<h3>Puzzle Rush</h3><p class="mute small">Puzzles start easy and get harder. Solve as many as you can before the clock runs out. Three mistakes and the run is over.</p>
    <div class="fab-list">${[3, 5].map(m => `<button class="fab-act" data-rush="${m}"><span class="fa-ic" style="background:#f2a541">${icon('clock')}</span><span class="grow"><b>${m} minutes</b><small>${r[m] ? `Your best: ${r[m]}` : 'No score yet'}</small></span>${icon('fwd')}</button>`).join('')}</div>
    ${rushTask() ? '' : '<p class="mute small">Tip: add a custom task with a target score (Plan → Add task) to set a Rush goal. You can log each run to it.</p>'}`, s => {
    $$('[data-rush]', s).forEach(b => b.onclick = () => { closeSheet(); pxOpen('rush', { min: +b.dataset.rush }); });
  });
}
/* Mate trainer: a written study of mating patterns, one chapter each, with real puzzles that end in the same mate.
   famous/mates.json: { credit, intro, outro, ch: [{ id, t: name, idea, fen, s: side, n: moves, end: mate position, root: tree as in Famous games, p: puzzles }] } */
const MT = { d: null, byId: null, loading: null, last: null };
const mtS = () => S.settings.mates || (S.settings.mates = {}); // id -> { done, s: [puzzles solved first try] }
const mtCh = id => MT.d.ch.find(c => c.id === id);
const mtDone = c => { const r = mtS()[c.id]; return r && r.s ? c.p.filter(p => r.s.includes(p.id)).length : 0; };
const mtFull = c => !!(mtS()[c.id] && mtS()[c.id].done && mtDone(c) === c.p.length); // the mate learned and every puzzle solved
function mtSub() { const n = Object.values(mtS()).filter(r => r.done && r.s && r.s.length >= 20).length; return n ? `${n} of 37 chapters complete` : '37 chapters, one for each mate'; }
function mtLoad() {
  return MT.loading || (MT.loading = (async () => {
    const r = await fetch('famous/mates.json'); if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json(); MT.byId = new Map();
    d.ch.forEach(c => { fgTree(c.root); c.p = pxParse(c.p); c.p.forEach(p => MT.byId.set(p.id, p)); });
    return (MT.d = d);
  })().catch(e => { MT.loading = null; throw e; }));
}
function mtSolved(id, pid) { const x = mtS(), r = x[id] || (x[id] = {}); if (!r.s) r.s = []; if (!r.s.includes(pid)) r.s.push(pid); }
async function mateSheet(at) {
  try { await mtLoad(); } catch (e) { toast('The mates could not load. Open the app once while online to download them.'); return; }
  const x = mtS(), d = MT.d, n = d.ch.filter(mtFull).length;
  const q = mqS(), pool = mqPool(), sec = n => { const L = MT.d.quiz[n], k = L.filter(x => q.ok.includes(x[0])).length, r = q.sec[n]; return `<button class="op-st" data-mq="${n}">${icon('target')}<span class="grow"><b>Mate in ${n}</b><small>${r ? `${k} of ${L.length} recognised · best round ${r.best}/${MQ_N}` : `${L.length} positions`}</small></span>${k === L.length ? `<span class="px-done" aria-label="Done">${icon('check')}</span>` : ''}</button>`; };
  const now = (at !== 'pool' && at) || (d.ch.find(c => !(x[c.id] && x[c.id].done)) || d.ch.find(c => !mtFull(c)) || d.ch[0]).id; // the chapter you were in, or the next one to learn
  const sub = (attr, c, ic, t, small, ok) => `<button class="op-st" ${attr}="${esc(c.id)}">${icon(ic)}<span class="grow"><b>${t}</b><small>${small}</small></span>${ok ? `<span class="px-done" aria-label="Done">${icon('check')}</span>` : ''}</button>`;
  const chap = (c, i) => {
    const k = mtDone(c), dn = x[c.id] && x[c.id].done, mv = Math.ceil(c.n / 2);
    return `<details class="op-ch mt-ch" name="mt" data-mc="${esc(c.id)}" ${c.id === now ? 'open' : ''}><summary><span class="mini-board px-th-mb" aria-hidden="true">${K.miniBoardHTML(c.end)}</span><span class="grow"><small>Chapter ${i + 1}</small><b>${esc(c.t)}</b></span>${mtFull(c) ? `<span class="px-done" aria-label="Complete">${icon('check')}</span>` : ''}<span class="op-cnt">${k}/${c.p.length}</span>${icon('chev')}</summary>
      ${sub('data-mt', c, 'book', 'Learn the mate', `Mate in ${mv}, on the board`, dn)}${sub('data-mp', c, 'puzzle', 'Practise this mate', `${k} of ${c.p.length} puzzles solved`, k === c.p.length)}</details>`;
  };
  openSheet(`<h3>Mate trainer</h3><p class="mute small">${n ? `${n} of ${d.ch.length} chapters complete.` : `${d.ch.length} chapters, one for each mate.`} Learn the mate, then practise it on real puzzles.</p>
    <button class="px-row mt-pool" data-mq="pool" ${pool.length ? '' : 'disabled'}><span class="fa-ic" style="background:#f07a6a">${icon('repeat')}</span><span class="grow"><b>Mates you struggle with</b><small>${pool.length ? `${pool.length} position${pool.length > 1 ? 's' : ''} to practise` : 'Mates you miss in the last chapter land here'}</small></span>${pool.length ? `<span class="px-badge">${pool.length}</span>${icon('fwd')}` : ''}</button>
    <div class="mt-chs">${d.ch.map(chap).join('')}
    <details class="op-ch mt-ch" name="mt" data-mc="quiz" ${now === 'quiz' ? 'open' : ''}><summary><span class="fa-ic mt-qi" style="background:#e8b931">?</span><span class="grow"><small>Last chapter · test yourself</small><b>What mate is it?</b></span>${icon('chev')}</summary>
      <p class="mute small mt-qp">See the position, then pick the mate from four answers.</p>${[1, 2, 3].map(sec).join('')}</details></div>
    <div class="op-info op-text mt-by"><small class="mute">From the author, ${esc(d.credit.by)}</small><div class="op-tx"><p>${opTextHTML(d.intro)}</p></div><div class="op-tx"><p>${opTextHTML(d.outro)}</p></div><small class="mute"><a href="${esc(d.credit.url)}" target="_blank" rel="noopener">Open the study on Lichess</a></small></div>`, s => {
    $$('[data-mt]', s).forEach(b => b.onclick = () => { closeSheet(); mateOpen(b.dataset.mt); });
    $$('[data-mq]', s).forEach(b => b.onclick = () => { closeSheet(); pxOpen('quiz', { sec: b.dataset.mq }); });
    $$('[data-mp]', s).forEach(b => b.onclick = () => { closeSheet(); mateOpen(b.dataset.mp); matePractise(); });
    const cur = at !== 'pool' && (at || Object.keys(x).length) && $(`[data-mc="${now}"]`, s); if (cur) s.scrollTop = cur.offsetTop - s.clientHeight / 2 + 80; // back where you were
  });
}
function mateOpen(id) {
  const c = mtCh(id), i = MT.d.ch.indexOf(c), el = fgScreen();
  Object.assign(FG, { on: true, mate: c, g: { id, name: c.t }, d: { root: c.root, fen: c.fen, flip: c.s === 'b', off: c.s === 'b' ? 1 : 0 }, cur: null });
  el.hidden = false; el.scrollTop = 0; document.body.classList.add('px-lock');
  $('#fgTitle').textContent = c.t; $('#fgSub').textContent = `Chapter ${i + 1} of ${MT.d.ch.length}`;
  $('#fgFoot').innerHTML = `Moves, arrows and comments: <a href="${esc(MT.d.credit.url)}" target="_blank" rel="noopener">${esc(MT.d.credit.title)}</a> by ${esc(MT.d.credit.by)} on Lichess. The short explanations were written for Chess Shelf. Puzzles: Lichess puzzle database (CC0).`;
  fgGo(c.root);
}
async function matePractise() {
  const c = FG.mate; if (!c) return;
  const x = mtS()[c.id], has = p => x && x.s && x.s.includes(p.id), todo = c.p.filter(p => !has(p)); // new ones first, easy to hard
  const list = (todo.length ? todo : c.p).map(p => p.id);
  await pxOpen('pat', { pat: c.id, list, p: pxGet(list[0]) });
}
/* The last chapter: name the mate. mates.json quiz: { 1|2|3: [[puzzle id, "chapters that could also be argued for it"]] };
   those are never offered as wrong answers. S.settings.mq: ok = positions named right, miss = the ones to practise (id -> right answers since) */
const MQ_N = 10, MQ_OUT = 2; // questions in a round; right answers in a row that take a mate out of the practice pool
const MQ = {};
function mqS() { const q = S.settings.mq || (S.settings.mq = {}); if (!q.sec) q.sec = {}; if (!q.ok) q.ok = []; if (!q.miss) q.miss = {}; return q; }
const mqRow = id => { for (const n of [1, 2, 3]) { const r = MT.d.quiz[n].find(x => x[0] === id); if (r) return [n, r]; } return null; };
const mqPool = () => Object.keys(mqS().miss).filter(mqRow);
const shuffle = a => { const o = a.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
function mqStart(sec) {
  const q = mqS();
  let ids;
  if (sec === 'pool') ids = shuffle(mqPool()).sort((a, b) => q.miss[a] - q.miss[b]);
  else { const L = shuffle(MT.d.quiz[sec].map(x => x[0])), isNew = id => !q.ok.includes(id); ids = L.filter(isNew).concat(L.filter(id => !isNew(id))); } // new ones first
  if (!ids.length) { pxClose(); toast('No mates to practise: well done'); return; }
  Object.assign(MQ, { sec, q: ids.slice(0, MQ_N), i: -1, good: 0, ms: 0, res: [], over: false });
  mqNext();
}
function mqNext() {
  MQ.i++; pxClear();
  if (MQ.i >= MQ.q.length) return mqEnd();
  const id = MQ.q[MQ.i], p = MT.byId.get(id), [n, row] = mqRow(id), c = MT.d.ch.find(x => x.p.includes(p)), no = row[1].split(' ');
  // three wrong answers: two given by the same piece as the real one where possible, so a glance at the piece is not enough
  const can = shuffle(MT.d.ch.filter(x => x !== c && !no.includes(x.id))), like = can.filter(x => x.by === c.by).slice(0, 2);
  Object.assign(MQ, { n, c, pick: null, opts: shuffle([c, ...like.concat(can.filter(x => !like.includes(x))).slice(0, 3)]) });
  const bd = PX.board, g = new Chess(p.fen), m = g.move({ from: p.moves[0].slice(0, 2), to: p.moves[0].slice(2, 4), promotion: p.moves[0][4] || 'q' });
  Object.assign(PX, { p, done: false, busy: false, fb: null, retry: false });
  bd.intercept = null; bd.setArrows([]);
  bd.restore({ startFen: p.fen, moves: [m.san], ply: 1, flipped: pxSolver(p) === 'b' });
  bd.intercept = () => {}; // look, don't play
  MQ.t0 = Date.now(); pxDraw();
}
function mqAnswer(id) {
  if (MQ.pick || MQ.over) return;
  const q = mqS(), p = PX.p, ok = id === MQ.c.id;
  MQ.pick = id; MQ.secs = (Date.now() - MQ.t0) / 1000; MQ.ms += MQ.secs; MQ.res.push(ok); PX.done = true;
  if (ok) {
    if (!xpS().p.includes('q' + p.id)) { xpMark('q' + p.id); xpCount('r'); }
    MQ.good++; if (!q.ok.includes(p.id)) q.ok.push(p.id);
    if (p.id in q.miss && ++q.miss[p.id] >= MQ_OUT) { delete q.miss[p.id]; MQ.out = true; } else MQ.out = false;
  } else { q.miss[p.id] = 0; q.ok = q.ok.filter(x => x !== p.id); }
  saveSettings(); Sound.play(ok ? 'correct' : 'wrong'); pxDraw();
  let i = 1; const go = () => { if (!PX.on || PX.p !== p || i >= p.moves.length) return; pxAuto(p.moves[i++]); pxLater(go, 700); }; // now show the mate
  pxLater(go, 500);
}
function mqEnd() {
  const q = mqS(); MQ.over = true;
  if (MQ.sec !== 'pool') { const r = q.sec[MQ.sec] || (q.sec[MQ.sec] = { best: 0, n: 0 }); r.n++; MQ.newBest = r.n > 1 && MQ.good > r.best; r.best = Math.max(r.best, MQ.good); saveSettings(); }
  pxDraw();
}
const mqSub = () => `${MQ.sec === 'pool' ? 'Mates you struggle with' : `Mate in ${MQ.sec}`} · ${MQ.over ? 'round over' : `${MQ.i + 1} of ${MQ.q.length}`}`;
function mqDraw(el) {
  const acts = $('#pxActs', el), fb = $('#pxFb', el), sv = pxSolver(PX.p), c = MQ.c, ok = MQ.pick === c.id, pool = mqPool().length;
  $('#pxRush', el).innerHTML = ''; $('#pxGoal', el).innerHTML = '';
  if (MQ.over) {
    const bad = MQ.res.length - MQ.good;
    $('#pxTurn', el).innerHTML = '<span>Round over</span>';
    acts.className = 'px-acts'; acts.innerHTML = `<button class="btn" id="mqDone">Done</button>${MQ.sec === 'pool' && !pool ? '' : `<button class="btn primary" id="mqMore">${MQ.sec === 'pool' ? 'Practise again' : 'Another round'}</button>`}`;
    fb.innerHTML = `<div class="px-fb px-${bad ? 'miss' : 'ok'}"><b>${MQ.good} of ${MQ.res.length} right${MQ.newBest ? ' · new best' : ''}</b><div class="mute small">${(MQ.ms / MQ.res.length).toFixed(1)} seconds a position. ${MQ.sec === 'pool' ? (pool ? `${pool} still to practise.` : 'You cleared them all!') : bad ? `The ${bad === 1 ? 'one' : bad} you missed ${bad === 1 ? 'is' : 'are'} at the top of the Mate trainer to practise.` : 'All recognised!'}</div></div>`;
    $('#mqDone', el).onclick = pxClose; const m = $('#mqMore', el); if (m) m.onclick = () => mqStart(MQ.sec);
    return;
  }
  $('#pxTurn', el).innerHTML = `<i class="px-dot ${sv}"></i><span>${sv === 'w' ? 'White' : 'Black'} mates in ${MQ.n}${MQ.pick ? '' : ' · which mate is it?'}</span>`;
  acts.className = 'px-acts mq-acts';
  acts.innerHTML = MQ.opts.map((o, i) => `<button class="mq-o${MQ.pick ? o === c ? ' ok' : o.id === MQ.pick ? ' bad' : ' off' : ''}" data-mo="${esc(o.id)}" ${MQ.pick ? 'disabled' : ''}><i>${'ABCD'[i]}</i><span>${esc(o.t)}</span></button>`).join('') + (MQ.pick ? `<button class="btn primary" id="mqNx">${MQ.i + 1 < MQ.q.length ? 'Next' : 'See result'}</button>` : '');
  fb.innerHTML = MQ.pick ? `<div class="px-fb px-${ok ? 'ok' : 'bad'}"><b>${ok ? `Correct! ${esc(c.t)}` : `It’s ${esc(c.t)}`}</b><div class="mute small">${esc(c.idea)}</div><div class="mute small">${ok ? `${MQ.secs.toFixed(1)} seconds.${MQ.out ? ' It leaves your practice list.' : PX.p.id in mqS().miss ? ' Name it right once more and it leaves your practice list.' : ''}` : 'Added to the mates you struggle with.'}</div></div>` : '';
  $$('[data-mo]', acts).forEach(b => b.onclick = () => mqAnswer(b.dataset.mo));
  const nx = $('#mqNx', el); if (nx) { nx.onclick = mqNext; }
}
async function themesSheet(group = 'all') {
  try { await loadPuzzles(); } catch (e) { toast('Puzzles could not load. Open the app once while online to download them.'); return; }
  const x = pxS(), minN = PDB.list.length > 2000 ? 20 : 1;
  const ops = Object.keys(PDB.counts).filter(k => k.startsWith('op:') && PDB.counts[k] >= minN).sort((a, b) => PDB.counts[b] - PDB.counts[a]).slice(0, 16);
  const keys = Object.keys(PX_THEMES).filter(k => (PDB.counts[k] || 0) >= minN).concat(ops);
  const grp = k => k.startsWith('op:') ? 'o' : PX_THEMES[k][2];
  const rows = keys.filter(k => group === 'all' || grp(k) === group);
  const pct = k => { const a = x.th[k]; return a && a[1] ? Math.round(a[0] / a[1] * 100) : null; };
  const tried = keys.filter(k => x.th[k] && x.th[k][1] >= 3).sort((a, b) => pct(a) - pct(b));
  const col = v => v >= 75 ? 'var(--green)' : v >= 60 ? '#f7c631' : v >= 45 ? '#f2a541' : '#fa412d';
  openSheet(`<h3>Practise a theme</h3>
    <div class="px-seg" role="tablist">${Object.entries(PX_GROUPS).map(([k, l]) => `<button role="tab" aria-selected="${k === group}" class="${k === group ? 'on' : ''}" data-tg="${k}">${l}</button>`).join('')}</div>
    <div class="px-ths">${rows.map(k => { const v = pct(k), a = x.th[k]; return `<button class="px-th" data-th="${esc(k)}"><span class="grow"><b>${esc(pxThemeName(k))}</b><small>${esc(k.startsWith('op:') ? 'Puzzles from this opening' : PX_THEMES[k][1])} · ${PDB.counts[k]}</small></span><span class="acc">${v == null ? '<span>Not tried yet</span>' : `<span class="bar"><i style="width:${v}%;background:${col(v)}"></i></span><span>${v}% of ${a[1]}</span>`}</span></button>`; }).join('') || '<div class="empty">No puzzles in this group yet.</div>'}</div>
    <p class="mute small" style="margin-top:10px">${tried.length ? `Weakest first: ${esc(pxThemeName(tried[0]))} ${pct(tried[0])}%. ` : ''}Puzzles are picked near your rating (${pxTarget()}).</p>`, s => {
    $$('[data-tg]', s).forEach(b => b.onclick = () => themesSheet(b.dataset.tg));
    $$('[data-th]', s).forEach(b => b.onclick = () => { closeSheet(); pxOpen('theme', { theme: b.dataset.th }); });
  });
}
/* ---- weak spots from your own rapid games: Stockfish finds the moments, tactics.js names the tactic ---- */
const TC_V = 1, TC_MIN = 5, TC_DAYS = 90; // a tactic is ranked once it has come up this often
const TC = { run: false, busy: false, load: false, g: null, prog: 0, tab: 'games' };
const TC_KEYS = { mate: ['Quick mates', 'Mate in 1, 2 or 3', 'mateIn2'] }; // the short mates count as one
const tcKey = t => /^mateIn/.test(t) ? 'mate' : t;
const tcName = k => TC_KEYS[k] ? TC_KEYS[k][0] : pxThemeName(k);
const tcTip = k => TC_KEYS[k] ? TC_KEYS[k][1] : (PX_THEMES[k] || ['', ''])[1];
const tcPx = k => TC_KEYS[k] ? TC_KEYS[k][2] : k; // the puzzle theme to practise
const tcHash = g => hashN((g.startFen || '') + (g.moves || []).join(' '));
const tcDone = g => !!g.tac && g.tac.v === TC_V && g.tac.k === tcHash(g);
// when a game was played: a PGN import only knows the day, from its Date tag
function tcTime(g) { const m = g.src !== 'chesscom' && String((g.headers || {}).Date || '').match(/^(\d{4})\.(\d\d)\.(\d\d)$/); return m ? +new Date(+m[1], +m[2] - 1, +m[3], 23, 59) : g.createdAt || 0; }
function tcGames(days = TC_DAYS) { // rapid games you played in the last 90 days, newest first; older ones stay in Games
  const from = Date.now() - days * DAY;
  return S.games.filter(g => tcTime(g) >= from && (g.moves || []).length >= 10 && tcClass((g.headers || {}).TimeControl) === 'rapid' && mySide(g)
    && (!g.startFen || /^rnbqkbnr\/pppppppp\/8\/8\/8\/8\/PPPPPPPP\/RNBQKBNR w/.test(g.startFen))).sort((a, b) => tcTime(b) - tcTime(a));
}
function tcStats() {
  const by = {}; let f = 0, n = 0, done = 0;
  for (const g of tcGames()) {
    if (!tcDone(g)) continue;
    done++; const side = mySide(g);
    for (const [i, c, t, ok, line] of g.tac.m) {
      const k = tcKey(t); if (k === 'other') continue;
      const e = by[k] || (by[k] = { k, f: 0, m: 0, a: 0, list: [] }), mine = c === side;
      if (!mine) e.a++; else if (ok) { e.f++; f++; } else e.m++;
      n++; e.list.push({ g, i, t, mine, ok: !!ok, line });
    }
  }
  const avg = n ? f / n : 0, all = Object.values(by);
  all.forEach(e => { e.n = e.f + e.m + e.a; e.s = (e.f + 4 * avg) / (e.n + 4); }); // few examples: lean towards your average
  return { done, ranked: all.filter(e => e.n >= TC_MIN).sort((a, b) => a.s - b.s || b.n - a.n), few: all.filter(e => e.n < TC_MIN).sort((a, b) => b.n - a.n) };
}
const tcWeak = () => tcStats().ranked.slice(0, 3);
/* The scan gives way to everything else: it only searches while Stockfish is idle, and repeats a search that was cut off */
async function tcEval(fen) {
  const E = EV(), nap = ms => new Promise(r => setTimeout(r, ms));
  while (TC.run) {
    if (E.state.job || E.state.queue || AN.running) { await nap(300); continue; }
    const r = await E.analyse(fen, { depth: E.state.slow ? 8 : 12, maxtime: 2000 });
    if (r.stopped || r.cancelled) { await nap(300); continue; }
    const l = r.lines[0] || { cp: 0, mate: null, pv: [] };
    return { cp: l.cp, mate: l.mate, mated: l.mated, pv: l.pv || [] };
  }
  return null;
}
async function tcGame(g) {
  const c = new Chess(), fens = [c.fen()], key = tcHash(g);
  for (const m of g.moves) { if (!(c.move(m) || c.move(m, { sloppy: true }))) break; fens.push(c.fen()); }
  const rk = (g.startFen || K.START) + '|' + g.moves.join(' '), rv = g.review && g.review.key === rk && g.review.evals && g.review.evals.length === fens.length ? g.review.evals : null; // already reviewed: no need to search again
  const ev = [];
  for (let i = 0; i < fens.length; i++) {
    const l = rv ? rv[i] : await tcEval(fens[i]); if (!l) return false;
    ev.push({ wp: EV().winPct(l), mate: l.mate, mated: l.mated, pv: l.pv || [] });
    TC.prog = (i + 1) / fens.length; if (i % 4 === 0) tcBar();
  }
  const m = window.Tactics.chances({ fen: fens[0], moves: g.moves.slice(0, fens.length - 1), evals: ev }).map(x => [x.i, x.by, x.t, x.ok ? 1 : 0, x.line.join(' ')]);
  const now = S.games.find(x => x.id === g.id); if (!now || tcHash(now) !== key) return true; // deleted or replaced meanwhile
  now.tac = { v: TC_V, k: key, m }; await saveGame(now); return true;
}
async function tcRun() {
  if (TC.run || !EV() || !window.Tactics) return;
  TC.run = true; tcDraw();
  if (TC.busy) return; // paused a moment ago: that run carries on
  TC.busy = true;
  try {
    if (!(await EV().start())) { TC.run = false; toast("Stockfish couldn't start on this device"); tcDraw(); return; }
    const bad = new Set();
    while (TC.run) {
      const g = tcGames().find(x => !tcDone(x) && !bad.has(x.id)); if (!g) break;
      TC.g = g; TC.prog = 0;
      try { if (!(await tcGame(g))) break; if (!tcDone(g)) bad.add(g.id); } catch (e) { bad.add(g.id); if (!EV().state.ready) break; }
      tcDraw();
    }
  } finally { TC.run = TC.busy = false; TC.g = null; tcDraw(); }
}
// fetch new games from chess.com, then check whatever is new
async function tcRefresh() {
  if (TC.load) return;
  if (!S.settings.ccUser && !tcGames(1e5).length) { ccSheet(); return; }
  S.settings.tacOn = true; saveSettings();
  if (S.settings.ccUser) { TC.load = true; tcDraw(); try { await ccCheck({ games: true }); const n = await ccHistory(); if (n) { rerender(); toast(`${n} rapid game${n > 1 ? 's' : ''} added from the last 90 days`); } } catch (e) { toast(e.message); } finally { TC.load = false; } }
  tcDraw();
  if (tcGames().some(g => !tcDone(g))) tcRun();
}
function tcStop() { TC.run = false; S.settings.tacOn = false; saveSettings(); tcDraw(); }
function tcBar() {
  const rf = $('#tcRef'); if (rf) { rf.disabled = TC.load; $('span', rf).textContent = TC.load ? 'Checking…' : 'Refresh'; }
  const el = $('#tcBar'); if (!el) return;
  const all = tcGames(), d = all.filter(tcDone).length;
  $('i', el).style.width = ((d + (TC.run ? TC.prog : 0)) / Math.max(1, all.length) * 100).toFixed(1) + '%';
  $('#tcN').textContent = `${d} of ${all.length} rapid game${all.length === 1 ? '' : 's'} checked`;
}
const tcDraw = () => { if ($('#tcBox')) { const s = $('#sheet'), y = s.scrollTop; $('#tcBox').innerHTML = tcHTML(); tcWire(); s.scrollTop = y; } };
function tcRow(e, i) {
  const v = Math.round(e.f / e.n * 100), sub = `${e.f + e.m ? `Found ${e.f} of ${e.f + e.m}` : 'No chances yet'} · allowed ${e.a}`;
  return `<button class="px-th${i < 3 ? ' tc-top' : ''}" data-tc="${e.k}">${i < 3 ? `<span class="tc-no">${i + 1}</span>` : ''}<span class="grow"><b>${esc(tcName(e.k))}</b><small>${i < 3 ? esc(tcTip(e.k)) + '<br>' : ''}${sub}</small></span>${i < 3 ? icon('fwd') : `<span class="acc"><span class="bar"><i style="width:${v}%;background:${v >= 60 ? 'var(--green)' : v >= 40 ? '#f7c631' : '#f2a541'}"></i></span></span>`}</button>`;
}
function tcHTML() {
  const all = tcGames(), left = all.filter(g => !tcDone(g)).length, st = tcStats(), top = st.ranked.slice(0, 3), rest = st.ranked.slice(3);
  if (!all.length) return `<div class="empty"><b>No rapid games ${tcGames(1e5).length ? 'in the last 90 days' : 'yet'}</b>${S.settings.ccUser ? 'They appear here as your chess.com games come in.' : 'Link chess.com in More → Edit profile, or import PGNs with your name and the time control in them.'}</div>`;
  const bar = left || TC.run ? `<div class="tc-prog"><div class="row"><span class="mute small grow" id="tcN"></span><button class="btn sm${TC.run || st.done ? ' ghost' : ' primary'}" id="tcGo">${TC.run ? 'Pause' : st.done ? 'Continue' : 'Start'}</button></div><div class="tc-bar" id="tcBar"><i></i></div>
    ${TC.run ? '<p class="mute small">Runs while the app is open. You can close this and do other things.</p>' : ''}</div>` : '';
  if (!st.done) return `<p class="mute small">Stockfish goes through your rapid games from the last 90 days, newest first, and finds the tactics you found, missed or allowed. Your three weakest then show up here.</p>${bar}`;
  return `${top.length ? `<h4 class="op-h4">Your weakest tactics</h4>${top.map(tcRow).join('')}
    <div class="acts"><button class="btn primary" id="tcTrain">${icon('puzzle')} Practise ${top.length > 1 ? `these ${top.length === 3 ? 'three' : 'two'}` : 'this'}</button></div>`
    : `<div class="empty"><b>Not enough yet</b>A tactic is ranked once it has come up ${TC_MIN} times in your games.</div>`}
    ${bar}
    ${rest.length ? `<h4 class="op-h4">The rest, weakest to strongest</h4>${rest.map((e, i) => tcRow(e, i + 3)).join('')}` : ''}
    ${st.few.length ? `<p class="mute small">Too few examples to rank: ${st.few.map(e => `${esc(tcName(e.k).toLowerCase())} (${e.n})`).join(', ')}.</p>` : ''}
    <p class="mute small">${st.done} rapid game${st.done === 1 ? '' : 's'} from the last 90 days. Allowed means your move gave the opponent that tactic. Ranked by how often you found it against how often you missed or allowed it.</p>`;
}
function tcWire() {
  const s = $('#tcBox'); tcBar();
  $$('[data-tc]', s).forEach(b => b.onclick = () => tcList(b.dataset.tc));
  const go = $('#tcGo', s); if (go) go.onclick = () => { if (TC.run) tcStop(); else if (!tcStats().done) tcRefresh(); else { S.settings.tacOn = true; saveSettings(); tcRun(); } };
  const tr = $('#tcTrain', s); if (tr) tr.onclick = () => { const ts = tcWeak().map(e => tcPx(e.k)); closeSheet(); pxOpen('weak', { themes: ts }); };
}
const tcSan = (x, max) => EV().uciToSan(tcFen(x), x.line.split(' '), max);
const tcFen = x => opFenAt(x.g.moves, x.i);
const tcWhat = x => !x.mine ? 'Allowed' : x.ok ? 'Found' : 'Missed';
/* every moment of one tactic in your games: the ones that went wrong first */
function tcList(k, y = 0) {
  const e = tcStats().ranked.concat(tcStats().few).find(z => z.k === k); if (!e) return;
  const L = e.list.slice().sort((a, b) => (a.mine && a.ok) - (b.mine && b.ok)).slice(0, 60);
  openSheet(`<button class="link" id="tcBack">${icon('back')} Weak spots</button><h3>${esc(tcName(k))}</h3><p class="mute small">Found ${e.f} · missed ${e.m} · allowed ${e.a}</p>
    <div class="acts"><button class="btn primary" id="tcOne">${icon('puzzle')} Practise this tactic</button></div>
    <div style="height:12px"></div>${L.map((x, i) => `<button class="op-g" data-m="${i}"><span class="px-th-mb" aria-hidden="true">${K.miniBoardHTML(tcFen(x))}</span><span class="grow"><b>${opMoveNo(x.i)}${esc(tcSan(x, 1)[0] || '')}</b><small>${esc(x.g.name)}</small><span class="op-v ${x.mine && x.ok ? 'ok' : 'bad'}">${tcWhat(x)}</span></span>${icon('fwd')}</button>`).join('')}`, s => {
    $('#tcBack', s).onclick = () => weakSheet();
    $('#tcOne', s).onclick = () => { closeSheet(); pxOpen('theme', { theme: tcPx(k) }); };
    $$('[data-m]', s).forEach(b => b.onclick = () => tcMoment(k, L[+b.dataset.m], $('#sheet').scrollTop));
    s.scrollTop = y;
  });
}
function tcMoment(k, x, y) {
  const sans = tcSan(x, 5), best = sans[0] || '', no = opMoveNo(x.i), pl = `${opMoveNo(x.i)}${esc(x.g.moves[x.i])}`, bad = `${opMoveNo(x.i - 1)}${esc(x.g.moves[x.i - 1])}`;
  const txt = x.mine ? (x.ok ? `Your opponent slipped with <b>${bad}</b>, and you found <b>${pl}</b>.` : `Your opponent slipped with <b>${bad}</b>. You played <b>${pl}</b>, but <b>${no}${esc(best)}</b> was there.`)
    : `You played <b>${bad}</b>, which allowed <b>${no}${esc(best)}</b>. ${x.ok ? 'Your opponent found it.' : `Your opponent missed it and played <b>${pl}</b>.`}`;
  openSheet(`<button class="link" id="tcBack">${icon('back')} ${esc(tcName(k))}</button><h3>${tcWhat(x)}: ${esc(pxThemeName(x.t).toLowerCase())}</h3><p class="mute small">${esc(x.g.name)} · ${gameDay(x.g)}</p>
    <div class="mini-board op-mb" aria-hidden="true">${K.miniBoardHTML(tcFen(x))}</div><p>${txt}</p><p class="mute small">Stockfish’s line: ${no}${esc(sans.join(' '))}</p>
    <div class="acts"><button class="btn primary" id="tcOpen">${icon('board')} Open game here</button></div>`, s => {
    $('#tcBack', s).onclick = () => tcList(k, y);
    $('#tcOpen', s).onclick = () => { closeSheet(); openGame(x.g.id, { onClose: () => tcMoment(k, x, y) }); if (BV.board) BV.board.go(x.i); };
  });
}
/* Weak spots: from your games, or from the puzzles you have done */
function weakSheet(tab) {
  if (tab) TC.tab = tab;
  const games = TC.tab === 'games';
  openSheet(`<div class="row"><h3 class="grow">Weak spots</h3>${games ? `<button class="btn sm" id="tcRef">${icon('sync')} <span>Refresh</span></button>` : ''}</div><div class="px-seg" role="tablist">${[['games', 'Your rapid games'], ['px', 'Your puzzles']].map(([k, l]) => `<button role="tab" aria-selected="${k === TC.tab}" class="${k === TC.tab ? 'on' : ''}" data-wt="${k}">${l}</button>`).join('')}</div>
    <div id="${games ? 'tcBox' : 'wkBox'}"></div>`, s => {
    $$('[data-wt]', s).forEach(b => b.onclick = () => weakSheet(b.dataset.wt));
    if (games) { $('#tcRef', s).onclick = tcRefresh; tcDraw(); if (S.settings.tacOn) tcRun(); } else weakPuzzles($('#wkBox', s));
  });
}
function weakPuzzles(s) {
  const ts = weakThemes(), x = pxS(), pct = k => { const a = x.th[k]; return a && a[1] ? `${Math.round(a[0] / a[1] * 100)}% of ${a[1]}` : 'not tried yet'; };
  s.innerHTML = `<p class="mute small">A rated mix of your three weakest themes${Object.keys(x.th).some(k => x.th[k][1] >= 3) ? '' : '. Until you have tried a few themes, it mixes the main ones you have tried least'}.</p>
    <div class="px-ths">${ts.map(t => `<div class="px-th"><span class="grow"><b>${esc(pxThemeName(t))}</b><small>${esc((PX_THEMES[t] || ['', ''])[1])}</small></span><span class="acc"><span>${pct(t)}</span></span></div>`).join('')}</div>
    <div class="acts"><button class="btn primary" id="wkGo">${icon('puzzle')} Train my weak spots</button></div>`;
  $('#wkGo', s).onclick = () => { closeSheet(); pxOpen('weak', { themes: ts }); };
}
function reviewOpen() {
  const due = pxDue(), wait = pxWaiting(), x = pxS();
  if (due.length) { pxOpen('review'); return; }
  if (!wait.length) { toast('Nothing to review. Missed puzzles come back here the next day.'); return; }
  const next = Math.min(...wait.map(id => x.srs[id].due));
  toast(`Nothing due now. Next review ${new Date(next).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}.`);
}
function pzRow(p, extra, attr) {
  return `<button class="px-hist" ${attr}${p ? '' : ' disabled'}><span class="mini-board px-hist-mb" aria-hidden="true">${p ? K.miniBoardHTML(pxShowFen(p)) : ''}</span><span class="grow">${extra}</span>${icon('fwd')}</button>`;
}
function favSheet() {
  const x = pxS(), ids = Object.keys(x.fav).sort((a, b) => x.fav[b] - x.fav[a]);
  openSheet(`<h3>Favourites</h3><p class="mute small">Puzzles you starred. Tap the star on any puzzle to add it here.</p>
    <div class="px-hl">${ids.map(id => { const p = pxGet(id); return pzRow(p, p ? `<b>${esc(pxTags(p).slice(0, 2).join(' · ') || 'Puzzle')}</b><small>${pxSolver(p) === 'w' ? 'White' : 'Black'} to play · rated ${p.r}</small>` : '<b>Not on this device</b><small>It is in the extra puzzle download</small>', `data-fv="${esc(id)}"`); }).join('') || '<div class="empty">No favourites yet.</div>'}</div>`, s => {
    $$('[data-fv]', s).forEach(b => b.onclick = () => { closeSheet(); pxOpen('fav', { p: pxGet(b.dataset.fv), list: ids }); });
  });
}
function histSheet() {
  const x = pxS(), log = x.log.slice().reverse(), ids = log.map(e => e.id);
  const mname = m => ({ rated: 'Rated', theme: 'Theme', weak: 'Weak spots', daily: 'Daily', mates: 'Mate trainer', pat: 'Mate practice', review: 'Review', fav: 'Favourite', hist: 'History', mine: 'Your puzzle' })[m] || 'Puzzle';
  openSheet(`<h3>Puzzle history</h3><p class="mute small">Your last ${log.length || 100} puzzles. Tap one to try it again (not rated).</p>
    <div class="px-hl">${log.map((e, i) => { const p = pxGet(e.id); return pzRow(p, `<b><span class="px-res ${e.ok ? 'ok' : 'bad'}" aria-label="${e.ok ? 'Solved' : 'Missed'}">${e.ok ? '✓' : '✕'}</span>${esc(mname(e.m))}${p && !p.self ? ` · ${p.r}` : ''}${e.d != null ? ` <span class="px-d ${e.d >= 0 ? 'up' : 'down'}">${e.d >= 0 ? '+' : '−'}${Math.abs(e.d)}</span>` : ''}</b><small>${esc(p ? pxTags(p).filter(t => !/^Rated|moves?$/.test(t)).slice(0, 2).join(' · ') : 'Not on this device')} · ${esc(ago(e.t))}</small>`, `data-hi="${i}"`); }).join('') || '<div class="empty">No puzzles yet.</div>'}</div>`, s => {
    $$('[data-hi]', s).forEach(b => b.onclick = () => { const e = log[+b.dataset.hi]; closeSheet(); pxOpen('hist', { p: pxGet(e.id), list: ids }); });
  });
}
function mineSheet() {
  const L = pxMine().slice().reverse(), ids = L.map(p => p.id);
  openSheet(`<h3>Positions you saved</h3><p class="mute small">Puzzles you made from your books and games. On any board, tap Save as puzzle. Stockfish checks other answers.</p>
    <div class="px-hl">${L.map(p => `<div class="px-hrow">${pzRow(p, `<b>${esc(p.name || 'Your puzzle')}</b><small>${pxSolver(p) === 'w' ? 'White' : 'Black'} to play · ${Math.ceil(p.moves.length / 2)} move${p.moves.length > 2 ? 's' : ''} · ${esc(ago(p.at))}</small>`, `data-mp="${esc(p.id)}"`)}<button class="icon-btn" data-md="${esc(p.id)}" aria-label="Delete ${esc(p.name || 'puzzle')}">${icon('trash')}</button></div>`).join('') || '<div class="empty">No saved puzzles yet.</div>'}</div>`, s => {
    $$('[data-mp]', s).forEach(b => b.onclick = () => { closeSheet(); pxOpen('mine', { p: pxGet(b.dataset.mp), list: ids }); });
    $$('[data-md]', s).forEach(b => b.onclick = async () => { const p = pxGet(b.dataset.md); closeSheet(); if (p && await confirmSheet('Delete this puzzle?', p.name || 'Your puzzle', 'Delete', true)) { S.settings.upz = pxMine().filter(q => q.id !== p.id); saveSettings(); rerender(); toast('Puzzle deleted'); } });
  });
}
// save the board position as your own puzzle: the answer is the next moves played, or Stockfish's line
function savePuzzleSheet(bd) {
  const fen = bd.curFen(), c = new Chess(fen);
  if (c.game_over()) { toast('The game is over in this position'); return; }
  const next = [];
  { const g = new Chess(fen); for (const san of bd.line.slice(bd.ply, bd.ply + 5)) { const m = (g.move(san) || g.move(san, { sloppy: true })); if (!m) break; next.push(m.from + m.to + (m.promotion || '')); } }
  if (next.length && next.length % 2 === 0) next.pop();
  const book = bd.meta && bd.meta.src && S.books.find(b => b.id === bd.meta.src.bookId);
  const name0 = (bd === BV.board && BV.game && BV.game.name) || (book && book.title) || '';
  openSheet(`<h3>Save as puzzle</h3><div class="px-save"><span class="mini-board" aria-hidden="true">${K.miniBoardHTML(fen)}</span><div class="grow"><b>${c.turn() === 'w' ? 'White' : 'Black'} to play</b><p class="mute small">The answer is checked by the saved moves, and Stockfish accepts other moves that are just as good.</p></div></div>
    <label class="field"><span>Name</span><input class="input" id="psName" maxlength="60" value="${esc(name0)}" placeholder="e.g. Chapter 3, diagram 12"></label>
    <div class="fab-list">${next.length ? `<button class="fab-act" data-ps="next"><span class="fa-ic" style="background:#81b64c">${icon('play')}</span><span class="grow"><b>Use the next ${next.length === 1 ? 'move' : next.length + ' moves'}</b><small>${esc(next.map((u, i) => { const g = new Chess(fen); next.slice(0, i).forEach(v => g.move({ from: v.slice(0, 2), to: v.slice(2, 4), promotion: v[4] })); const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); return m ? m.san : u; }).join(' '))}</small></span></button>` : ''}
    <button class="fab-act" data-ps="sf"><span class="fa-ic" style="background:#7fb8f0">${icon('engine')}</span><span class="grow"><b>Let Stockfish find the answer</b><small>Its best line from here</small></span></button></div>`, s => {
    const save = async moves => {
      if (!moves || !moves.length) { toast('No answer found for this position'); return; }
      const name = $('#psName', s).value.trim() || 'Your puzzle';
      pxMine().push({ id: 'u' + uid(), fen, moves, r: pxS().r, th: [], op: '', self: true, name, at: Date.now() });
      saveSettings(); closeSheet(); toast('Saved to Train → Books');
    };
    const n = $('[data-ps=next]', s); if (n) n.onclick = () => save(next);
    $('[data-ps=sf]', s).onclick = async e => {
      const b = e.currentTarget; b.disabled = true; $('small', b).textContent = 'Thinking…';
      let pv = null;
      try { const E = EV(); if (E && await E.start()) { const r = await E.analyse(fen, { depth: E.state.slow ? 12 : 16 }); if (!r.cancelled && r.lines[0]) pv = (r.lines[0].pv || []).slice(0, 3); } } catch (err) { pv = null; }
      if (pv && pv.length % 2 === 0) pv.pop();
      if (!pv || !pv.length) { b.disabled = false; $('small', b).textContent = 'Stockfish could not start on this device'; return; }
      save(pv);
    };
  });
}
/* rating chart with dates and a range switch */
let PXC = null;
function pxChartHTML(range) {
  const x = pxS(), now = Date.now(), from = range === 'w' ? now - 7 * DAY : range === 'm' ? now - 30 * DAY : 0;
  const pts = x.h.filter(e => e[0] >= from);
  if (pts.length < 2) { PXC = null; return '<div class="mute small px-chart-empty">Not enough rated puzzles in this range yet.</div>'; }
  const W = 340, H = 170, L = 38, R = 8, T = 10, B = 22;
  const t0 = pts[0][0], t1 = Math.max(pts[pts.length - 1][0], t0 + 1);
  let lo = Math.min(...pts.map(e => e[1])), hi = Math.max(...pts.map(e => e[1]));
  lo = Math.floor((lo - 10) / 50) * 50; hi = Math.ceil((hi + 10) / 50) * 50; if (hi - lo < 100) hi = lo + 100;
  // spread points evenly when they came close together, so a burst of puzzles stays readable
  const X = (e, i) => L + (pts.length > 1 ? i / (pts.length - 1) : 0) * (W - L - R), Y = r => T + (1 - (r - lo) / (hi - lo)) * (H - T - B);
  const d = pts.map((e, i) => `${i ? 'L' : 'M'}${X(e, i).toFixed(1)},${Y(e[1]).toFixed(1)}`).join('');
  const fd = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  const mid = Math.floor((pts.length - 1) / 2);
  const ys = [lo, (lo + hi) / 2, hi];
  PXC = { pts, X, Y };
  return `<svg class="px-chart-svg" id="pxcSvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Puzzle rating from ${pts[0][1]} to ${pts[pts.length - 1][1]}">
    ${ys.map(v => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="px-grid-l"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" class="px-ax">${Math.round(v)}</text>`).join('')}
    ${[0, mid, pts.length - 1].filter((v, i, a) => a.indexOf(v) === i).map((i, k, a) => `<text x="${X(pts[i], i)}" y="${H - 6}" text-anchor="${k === 0 ? 'start' : k === a.length - 1 ? 'end' : 'middle'}" class="px-ax">${fd(pts[i][0])}</text>`).join('')}
    <path d="${d}" fill="none" stroke="#81b64c" stroke-width="2.5" stroke-linejoin="round"/>
    <circle id="pxcDot" r="4.5" fill="#81b64c" stroke="#fff" stroke-width="1.5" visibility="hidden"/></svg><div class="px-ctip" id="pxcTip" aria-live="polite"></div>`;
}
function bindPxChart(root) {
  const svg = $('#pxcSvg', root); if (!svg || !PXC) return;
  const show = e => {
    const r = svg.getBoundingClientRect(), vx = (e.clientX - r.left) / r.width * 340;
    let best = 0, bd = Infinity; PXC.pts.forEach((p, i) => { const dd = Math.abs(PXC.X(p, i) - vx); if (dd < bd) { bd = dd; best = i; } });
    const p = PXC.pts[best], dot = $('#pxcDot', svg);
    dot.setAttribute('cx', PXC.X(p, best)); dot.setAttribute('cy', PXC.Y(p[1])); dot.setAttribute('visibility', 'visible');
    $('#pxcTip', root).textContent = `${new Date(p[0]).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })} · ${p[1]}`;
  };
  svg.onpointermove = show; svg.onpointerdown = show;
}
function pxStatsSheet(range = 'm') {
  const x = pxS(), td = pxToday(), r = x.rush, mist = pzStats();
  const pct = k => { const a = x.th[k]; return a[1] ? Math.round(a[0] / a[1] * 100) : 0; };
  const tried = Object.keys(x.th).filter(k => x.th[k][1] >= 3).sort((a, b) => pct(b) - pct(a));
  const drills = DRILLS.filter(d => x.drills[d.id]).length;
  openSheet(`<h3>Puzzle stats</h3>
    <div class="px-stat-grid">
      <div><b>${x.r}</b><small>Rating</small></div><div><b>${x.peak || x.r}</b><small>Best</small></div>
      <div><b>${x.n ? Math.round(x.w / x.n * 100) + '%' : '–'}</b><small>First-try solves</small></div><div><b>${x.n}</b><small>Puzzles done</small></div>
    </div>
    <div class="px-chart"><div class="px-chart-h"><b>Rating</b><div class="px-seg sm" role="tablist">${[['w', 'Week'], ['m', 'Month'], ['a', 'All']].map(([k, l]) => `<button role="tab" aria-selected="${k === range}" class="${k === range ? 'on' : ''}" data-rg="${k}">${l}</button>`).join('')}</div></div>${pxChartHTML(range)}</div>
    <div class="px-stat-grid three">
      <div><b>${x.ps} · ${x.psb}</b><small>First-try streak · best</small></div><div><b>${td.n}</b><small>Today</small></div><div><b>${Object.keys(x.srs).length}</b><small>Puzzles to review</small></div>
      <div><b>${r[3] || 0} · ${r[5] || 0}</b><small>Rush best 3 · 5 min</small></div><div><b>${x.surv}</b><small>Survival best</small></div><div><b>${drills} / ${DRILLS.length}</b><small>Endgame drills done</small></div>
    </div>
    ${tried.length ? `<h4 class="px-h4">Strongest themes</h4><p class="small">${tried.slice(0, 3).map(k => `${esc(pxThemeName(k))} ${pct(k)}%`).join(' · ')}</p>
      <h4 class="px-h4">Needs work</h4><p class="small">${tried.slice(-3).reverse().map(k => `${esc(pxThemeName(k))} ${pct(k)}%`).join(' · ')}</p>` : '<p class="mute small">Solve a few puzzles in each theme to see your strengths here.</p>'}
    <p class="small">Your mistakes: ${mist.solved} of ${mist.all.length} solved.</p>
    <details class="px-set"><summary>Set my puzzle rating</summary><form id="pxRateForm" class="row" novalidate style="margin-top:8px"><input class="input" id="pxRateIn" type="number" inputmode="numeric" min="400" max="3000" value="${x.r}" aria-label="Puzzle rating" style="max-width:120px"><button class="btn primary">Save</button></form><p class="mute small">Use your chess.com or Lichess puzzle rating so the first puzzles fit. It keeps adjusting as you solve.</p></details>
    <p class="mute small">Puzzles: ${esc(PDB.src || 'Lichess puzzle database')}, free to use (CC0).${PDB.xl ? ` Plus ${fmtN(PDB.xl)} downloaded.` : ''}</p>`, s => {
    $$('[data-rg]', s).forEach(b => b.onclick = () => pxStatsSheet(b.dataset.rg));
    bindPxChart(s);
    $('#pxRateForm', s).onsubmit = e => {
      e.preventDefault(); const v = Math.round(+$('#pxRateIn', s).value);
      if (!(v >= 400 && v <= 3000)) { toast('Enter a rating from 400 to 3000'); return; }
      x.r = v; x.rd = Math.max(x.rd, 200); x.peak = Math.max(x.peak || 0, v); x.mile = Math.max(x.mile, Math.floor(v / 100) * 100); x.h.push([Date.now(), v]); saveSettings(); closeSheet(); rerender(); toast(`Puzzle rating set to ${v}`);
    };
  });
}
/* the optional extra puzzle pack: downloaded on request and kept in this browser's storage */
const pxXlLabel = () => { const n = S.settings.pzxl; return `<span class="fa-ic" style="background:#d99bea">${icon(n ? 'trash' : 'puzzle')}</span><span class="grow"><b>${n ? 'Remove extra puzzles' : 'Download more puzzles'}</b><small>${n ? `${Number(n).toLocaleString()} on this device` : '50,000 more, about 6.5 MB'}</small></span>${icon('fwd')}`; };
async function pxXlToggle(btn) {
  const st = S.settings;
  if (st.pzxl) {
    if (!await confirmSheet('Remove extra puzzles?', 'The built-in puzzles stay. Your ratings and history are kept.', 'Remove', true)) return;
    await DB.del('kv', 'pzxl'); delete st.pzxl; saveSettings();
    PDB.list = null; PDB.loading = null; try { await loadPuzzles(); } catch (e) { /* offline: reload later */ }
    toast('Extra puzzles removed'); openSettings(); return;
  }
  btn.disabled = true; btn.textContent = 'Downloading…';
  try {
    const r = await fetch('puzzles-xl.json', { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json(); if (!d || !Array.isArray(d.p)) throw new Error('bad file');
    await DB.put('kv', d, 'pzxl'); st.pzxl = d.p.length; saveSettings();
    PDB.list = null; PDB.loading = null; await loadPuzzles();
    toast(`${fmtN(PDB.xl)} more puzzles ready, also offline`);
  } catch (e) { toast('Download failed. Check your connection and try again.'); }
  btn.disabled = false; btn.innerHTML = pxXlLabel();
}
function renderTrain() {
  const coTop = Math.max(0, ...Object.values((S.settings.coord || {}).best || {}));
  const lg = lastGame(), v = $('#view'), x = pxS(), td = pxToday(), mist = pzStats();
  const card = (k, ic, c, l, sub) => `<button class="tr-card" data-tr="${k}"><span class="fa-ic" style="background:${c}">${icon(ic)}</span><b>${l}</b><small>${sub}</small></button>`;
  const tcw = tcWeak();
  const mode = (k, ic, c, l, sub, bar) => `<button class="px-mode" data-px="${k}"><span class="fa-ic" style="background:${c}">${icon(ic)}</span><b>${l}</b><small>${sub}</small>${bar != null ? `<span class="px-mini"><i style="width:${bar}%"></i></span>` : ''}</button>`;
  const row = (k, ic, c, l, sub, badge) => `<button class="px-row" data-px="${k}"><span class="fa-ic" style="background:${c}">${icon(ic)}</span><span class="grow"><b>${l}</b><small>${sub}</small></span>${badge ? `<span class="px-badge">${badge}</span>` : ''}${icon('fwd')}</button>`;
  const rt = rushTask(), rb = pxRushBest(), dp = PDB.list ? pxDaily() : null, dDone = dayKey() in x.daily, sk = streakInfo();
  const dl = td.delta, due = PDB.list ? pxDue().length : 0, wait = pxWaiting().length, bh = PDB.list ? bookHint() : null;
  const favN = Object.keys(x.fav).length, drillsDone = DRILLS.filter(d => x.drills[d.id]).length;
  v.innerHTML = `<div class="tr-head"><div class="grow"><h1>Train</h1><p class="sub">Puzzles, your own games and your notes.</p></div><a class="btn" id="trGames" href="#games">${icon('knight')} Games</a></div>
    <section class="px-hero" aria-label="Puzzle rating">
      <div class="lbl">Puzzle rating</div>
      <div class="num"><b id="pxHeroR">${x.r}</b>${td.n && dl ? `<span class="${dl > 0 ? 'up' : 'down'}">${dl > 0 ? '▲ +' : '▼ −'}${Math.abs(dl)} today</span>` : ''}</div>
      <div class="mute small">Best ${x.peak || x.r} · ${x.w} solved first try${x.n ? ` of ${x.n}` : ''}</div>
      <div class="px-streak" id="pxStreak">${icon('flame')} First-try streak <b>${x.ps}</b> · best ${x.psb}</div>
      ${pxSpark(x.h) || '<div class="px-spark-empty mute small">Your rating line appears after a couple of puzzles.</div>'}
      <button class="px-go" id="pxGo">${icon('puzzle')} Start rated puzzles</button>
      <div class="px-seg px-diff" role="radiogroup" aria-label="Difficulty">${[[-200, 'Easier'], [0, 'Normal'], [200, 'Harder']].map(([d, l]) => `<button role="radio" aria-checked="${x.diff === d}" class="${x.diff === d ? 'on' : ''}" data-df="${d}">${l}</button>`).join('')}</div>
    </section>
    ${due ? `<button class="px-review" id="pxReview">${icon('repeat')}<span class="grow"><b>Review misses</b><small>${due} puzzle${due > 1 ? 's' : ''} you missed ${due > 1 ? 'are' : 'is'} due today</small></span>${icon('fwd')}</button>` : ''}
    <button class="px-daily" id="pxDailyBtn" ${PDB.list && !dp ? 'disabled' : ''}>
      <span class="mb" aria-hidden="true">${dp ? K.miniBoardHTML(pxFenAfterFirst(dp)) : ''}</span>
      <span class="grow"><b>Daily puzzle</b><small>${dp ? `${esc(new Date().toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }))} · ${pxSolver(dp) === 'w' ? 'White' : 'Black'} to play · rated ${dp.r}` : PDB.list ? 'No puzzles available' : PDB.err ? 'Puzzles need one online visit to download' : 'Loading puzzles…'}</small>
      <span class="px-flame${dDone ? ' done' : ''}">${dDone ? `${icon('check')} Done today${x.daily[dayKey()] ? ' · solved first try' : ''}` : `${icon('flame')} ${sk.count ? `Counts toward your ${sk.count}-day streak` : 'Counts toward your study streak'}`}</span></span></button>
    ${bh ? `<button class="px-bookhint" id="pxBookHint" data-theme="${esc(bh.theme)}">${icon('book')}<span class="grow"><b>Reading “${esc(bh.book.title)}”?</b><small>Practise ${esc(pxThemeName(bh.theme).toLowerCase())} puzzles to match</small></span>${icon('fwd')}</button>` : ''}
    <h2 class="px-h">Openings</h2>
    <div class="op-sides">${['w', 'b'].map(sd => { const os = OPENINGS.filter(o => o.side === sd), due = os.reduce((a, o) => a + opDueCount(o.id), 0); return `<button class="op-side" data-ops="${sd}"><i class="px-dot ${sd}"></i><span class="grow"><b>${sd === 'w' ? 'White' : 'Black'}</b><small>${esc(os.map(o => o.name).join(' · '))}</small></span>${due ? `<span class="px-badge">${due}</span>` : ''}</button>`; }).join('')}</div>
    <h2 class="px-h">Ways to train</h2>
    <div class="px-grid">
      ${mode('rush', 'clock', '#f2a541', 'Puzzle Rush', rb ? `Best ${rb}${rt ? ` · goal ${fmtN(rt.goal)}` : ''}` : '3 or 5 minutes, 3 strikes', rt && rb ? Math.min(100, Math.round(rb / Math.max(1, rt.goal) * 100)) : null)}
      ${mode('survival', 'heart', '#f07a6a', 'Survival', x.surv ? `Best ${x.surv} · one mistake ends it` : 'No clock, one life, harder each time')}
      ${mode('themes', 'list', '#d99bea', 'Themes', 'Forks, pins, endgames, openings…')}
      ${mode('mates', 'flag', '#e8b931', 'Mate trainer', mtSub())}
      ${mode('weak', 'target', '#7fb8f0', 'Weak spots', esc(tcw.length ? tcw.map(e => tcName(e.k)).join(', ') : PDB.list ? weakThemes().map(pxThemeName).join(', ') : 'Your three weakest themes'))}
      ${mode('drills', 'knight', '#81b64c', 'Endgame drills', drillsDone ? `${drillsDone} of ${DRILLS.length} done · play Stockfish` : 'Win or hold key endgames against Stockfish')}
    </div>
    <h2 class="px-h">Your puzzles</h2>
    <div class="px-rows">
      ${row('review', 'repeat', '#5fa8a0', 'Review misses', due ? `${due} due today${wait ? ` · ${wait} later` : ''}` : wait ? `${wait} coming back over the next days` : 'Missed puzzles come back after 1, 3 and 7 days', due || '')}
      ${row('mistakes', 'puzzle', '#f07a6a', 'Your mistakes', mist.all.length ? `${mist.left} to solve · ${mist.solved} solved` : 'Review a game to make puzzles')}
      ${row('books', 'book', '#c98b5a', 'Books', esc(BOOKG.map(b => b.name).join(' · ')))}
      ${row('fav', 'star', '#e8b931', 'Favourites', favN ? `${favN} starred` : 'Star puzzles you love to replay them')}
      ${row('hist', 'hist', '#9a958d', 'History', x.log.length ? `Your last ${x.log.length} puzzles` : 'Your last 100 puzzles appear here')}
      ${row('stats', 'stats', '#7fb8f0', 'Puzzle stats', x.n ? `${Math.round(x.w / x.n * 100)}% first try · ${x.n} done` : 'No puzzles yet')}
    </div>
    <h2 class="px-h">More training</h2>
    <div class="tr-grid">
      ${card('coords', 'grid', '#5fa8a0', 'Coordinates', coTop ? `Best ${coTop}` : 'Learn the board by heart')}
      ${card('famous', 'crown', '#e8b931', 'Famous games', FAMOUS.length === 1 ? esc(FAMOUS[0].name) : `${FAMOUS.length} games, move by move`)}
      ${card('guess', 'target', '#d99bea', 'Guess the move', playable().length ? 'Find the best moves a game missed' : 'Import a game to start')}
      ${card('review', 'spark', '#f2a541', 'Review your last game', lg ? esc(lg.name) : 'No games yet')}
      ${card('board', 'board', '#81b64c', 'Analysis board', 'Set up any position')}
      ${card('note', 'note', '#7fb8f0', 'Quick note', 'Write a new note')}
    </div>
    <div class="sect-h"><h2>Quick notes</h2><span class="mute small">${S.notes.length}</span></div>
    <div id="qnList">${S.notes.map(n => `<button class="qn" data-qn="${esc(n.id)}"><span class="qn-t">${esc(n.text)}</span><small class="mute">${esc(new Date(n.at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }))}</small></button>`).join('') || '<div class="empty">No notes yet. Write one with Quick note above.</div>'}</div>`;
  $('#pxGo').onclick = () => pxOpen('rated');
  $('#pxDailyBtn').onclick = () => pxOpen('daily');
  const rv = $('#pxReview'); if (rv) rv.onclick = reviewOpen;
  const bk = $('#pxBookHint'); if (bk) bk.onclick = () => pxOpen('theme', { theme: bk.dataset.theme });
  $$('[data-df]', v).forEach(b => b.onclick = () => { x.diff = +b.dataset.df; saveSettings(); $$('[data-df]', v).forEach(o => { const on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-checked', on); }); });
  const go = { rush: rushSheet, survival: () => pxOpen('survival'), themes: () => themesSheet(), mates: mateSheet, weak: weakSheet, drills: drillsSheet, review: reviewOpen, mistakes: puzzleSheet, books: () => booksSheet(), fav: favSheet, hist: histSheet, stats: () => pxStatsSheet() };
  $$('[data-px]', v).forEach(b => b.onclick = () => (go[b.dataset.px] || (() => {}))());
  $$('[data-ops]', v).forEach(b => b.onclick = () => ocOpen(b.dataset.ops));
  $$('[data-tr]', v).forEach(b => b.onclick = () => { const k = b.dataset.tr; if (k === 'coords') coOpen(); else if (k === 'famous') ocOpen('f'); else if (k === 'guess') pickGuessGame(); else if (k === 'review') reviewLast(); else if (k === 'board') newBoard(); else quickNoteSheet(); });
  $$('[data-qn]', v).forEach(b => b.onclick = () => quickNoteSheet(b.dataset.qn));
  if (!PDB.list && !PDB.err) loadPuzzles().then(() => { if (S.route === 'train' && $('#pxDailyBtn')) rerenderQuiet(); }, () => { PDB.err = true; if (S.route === 'train' && $('#pxDailyBtn')) rerenderQuiet(); });
}

/* ---------------- COORDINATES: a coordinate is shown, tap that square on an empty board ---------------- */
const CO = { on: false, run: null, last: '', t: 0 };
const CO_SECS = 30, CO_LIVES = 3;
function coS() { const c = S.settings.coord || (S.settings.coord = {}); if (c.side !== 'b') c.side = 'w'; if (!c.best) c.best = {}; return c; }
const coBest = m => coS().best[m + coS().side] || 0;
function coScreen() {
  let el = $('#coScreen'); if (el) return el;
  el = document.createElement('div'); el.id = 'coScreen'; el.className = 'px-screen'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'coTitle');
  el.innerHTML = `<div class="px-top"><button class="icon-btn" id="coBack" aria-label="Close">${icon('back')}</button><div class="grow px-tt"><b id="coTitle">Coordinates</b><small id="coSub"></small></div></div>
    <div class="px-body"><div class="px-main"><div class="px-rush co-hud"><div id="coLeft"></div><div class="co-target" id="coTarget" aria-live="assertive"></div><div class="px-score"><b id="coScore">0</b><small>found</small></div></div>
    <div class="cb co-board" id="coBoard" role="application" aria-label="Empty chessboard"></div></div><div class="px-side" id="coCtl"></div></div>`;
  document.body.appendChild(el);
  $('#coBack', el).onclick = coClose;
  $('#coBoard', el).addEventListener('pointerdown', e => { const q = e.target.closest('[data-sq]'); if (q) { e.preventDefault(); coTap(q.dataset.sq); } });
  return el;
}
function coBoard() {
  const fl = coS().side === 'b'; let h = '';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const f = fl ? 7 - x : x, r = fl ? y + 1 : 8 - y; h += `<div class="cb-sq ${(f + r) % 2 ? 'd' : 'l'}" data-sq="${'abcdefgh'[f]}${r}" style="left:${x * 12.5}%;top:${y * 12.5}%">${y === 7 ? `<span class="cb-coord f${x ? '' : ' co-key'}">${'abcdefgh'[f]}</span>` : ''}${x === 0 ? `<span class="cb-coord r${y === 7 ? ' co-key' : ''}">${r}</span>` : ''}</div>`; }
  $('#coBoard').innerHTML = h;
}
function coOpen() { const el = coScreen(); CO.on = true; CO.run = null; el.hidden = false; document.body.classList.add('px-lock'); coBoard(); coDraw(); }
function coStop() { const R0 = CO.run; if (R0) { clearInterval(R0.iv); clearTimeout(R0.wait); R0.over = true; } }
function coClose() { if (!CO.on) return; coStop(); CO.on = false; CO.run = null; $('#coScreen').hidden = true; document.body.classList.remove('px-lock'); if (S.route === 'train') rerenderQuiet(); }
function coStart(mode) {
  coStop();
  CO.run = { mode, score: 0, miss: 0, over: false, lock: false, end: performance.now() + CO_SECS * 1000, iv: 0 };
  if (mode === 't') CO.run.iv = setInterval(() => { if (performance.now() >= CO.run.end) coEnd(); else coHud(); }, 100);
  coNext(); coDraw();
}
function coNext() { let q; do q = 'abcdefgh'[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8)); while (q === CO.last); CO.last = CO.run.sq = q; }
function coFlash(sq, cls) { const q = $(`#coBoard [data-sq="${sq}"]`); if (!q) return; q.classList.remove('co-ok', 'co-bad'); void q.offsetWidth; q.classList.add(cls); setTimeout(() => q.classList.remove(cls), 420); }
function coTap(sq) {
  const R0 = CO.run; if (!R0 || R0.over || R0.lock) return;
  if (R0.mode === 't' && performance.now() >= R0.end) { coEnd(); return; }
  if (sq === R0.sq) { R0.score++; coFlash(sq, 'co-ok'); Sound.play('move'); coNext(); coHud(); return; }
  R0.miss++; R0.lock = true; coFlash(sq, 'co-bad'); coFlash(R0.sq, 'co-ok'); Sound.play('wrong'); coHud();
  R0.wait = setTimeout(() => { if (R0.over) return; R0.lock = false; if (R0.mode === 's' && R0.miss >= CO_LIVES) coEnd(); else { coNext(); coHud(); } }, 450); // time to see where it was
}
function coEnd() {
  const R0 = CO.run; if (!R0 || R0.over) return; coStop();
  const c = coS(), k = R0.mode + c.side; R0.top = R0.score > (c.best[k] || 0); if (R0.top) { c.best[k] = R0.score; saveSettings(); }
  Sound.play('end'); coDraw();
}
function coHud() {
  const R0 = CO.run, live = R0 && !R0.over, left = R0 && R0.mode === 't' ? Math.max(0, R0.end - performance.now()) / 1000 : 0;
  $('#coLeft').innerHTML = R0 && R0.mode === 's' ? `<div class="px-x" aria-label="${R0.miss} of ${CO_LIVES} mistakes">${Array.from({ length: CO_LIVES }, (_, i) => `<span class="${i < R0.miss ? 'bad' : ''}">✕</span>`).join('')}</div>`
    : `<div class="px-clock${live && left < 6 ? ' low' : ''}">0:${String(live ? Math.ceil(left) : R0 ? 0 : CO_SECS).padStart(2, '0')}</div>`;
  const t = live ? R0.sq : '–'; if ($('#coTarget').textContent !== t) $('#coTarget').textContent = t;
  $('#coScore').textContent = R0 ? R0.score : 0;
}
function coDraw() {
  const R0 = CO.run, c = coS(), live = R0 && !R0.over, ctl = $('#coCtl');
  $('#coSub').textContent = `Playing as ${c.side === 'w' ? 'White' : 'Black'}`;
  $('#coBoard').classList.toggle('idle', !live);
  coHud();
  if (live) { ctl.innerHTML = '<div class="px-acts"><button class="btn" id="coQuit">Stop</button></div>'; $('#coQuit').onclick = () => { coStop(); CO.run = null; coDraw(); }; return; }
  const go = (m, l, sub) => `<button class="btn ${m === 't' ? 'primary' : ''} co-go" data-go="${m}"><b>${l}</b><small>${coBest(m) ? `Best ${coBest(m)}` : sub}</small></button>`;
  ctl.innerHTML = `<div class="px-acts">${go('t', '30 seconds', 'As many as you can')}${go('s', 'Survival', '3 mistakes and it ends')}</div>
    ${R0 ? `<div class="px-fb ${R0.top ? 'px-ok' : ''}"><b>${R0.score} square${R0.score === 1 ? '' : 's'} found${R0.top ? ' · new best!' : ''}</b><div class="mute small">${R0.miss ? `${R0.miss} mistake${R0.miss === 1 ? '' : 's'}` : 'No mistakes'}</div></div>` : ''}
    <div class="seg" role="radiogroup" aria-label="Your side">${[['w', 'White'], ['b', 'Black']].map(([k, l]) => `<button type="button" role="radio" data-cs="${k}" data-turn="${k}" aria-checked="${c.side === k}" class="${c.side === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  $$('[data-go]', ctl).forEach(b => b.onclick = () => coStart(b.dataset.go));
  $$('[data-cs]', ctl).forEach(b => b.onclick = () => { if (c.side === b.dataset.cs) return; c.side = b.dataset.cs; saveSettings(); CO.run = null; coBoard(); coDraw(); const q = $('#coBoard'); q.classList.remove('co-turn'); void q.offsetWidth; q.classList.add('co-turn'); });
}

/* ---------------- FAMOUS GAMES: a classic, move by move, with the notes, arrows and side lines of a written study ----------------
   One entry here plus famous/<id>.json: a tree of { m: move, c: text, a: arrows, q: squares, k: [next move, side lines...] } */
const FAMOUS = [
  { id: 'opera', name: 'The Opera Game', white: 'Paul Morphy', black: 'Duke Karl & Count Isouard', where: 'Paris, 1858', result: '1-0', n: 33, file: 'famous/opera.json', fen: '1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17' },
  { id: 'immortal', name: 'The Immortal Game', white: 'Adolf Anderssen', black: 'Lionel Kieseritzky', where: 'London, 1851', result: '1-0', n: 45, file: 'famous/immortal.json', fen: 'r1bk3r/p2pBpNp/n4n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1 b - - 1 23' }
];
const FG = { on: false, g: null, d: null, cur: null, board: null, mate: null, book: null }; // mate: the Mate trainer chapter shown on this screen; book: the book this game is from
const FDB = {};
const fgS = () => S.settings.famous || (S.settings.famous = {}); // id -> { p: move you're on, done }
async function fgLoad(id) {
  if (FDB[id]) return FDB[id];
  const r = await fetch(FAMOUS.find(g => g.id === id).file); if (!r.ok) throw new Error('HTTP ' + r.status);
  const d = await r.json();
  fgTree(d.root);
  return (FDB[id] = d);
}
function fgTree(root) { (function walk(n, main) { n.k = n.k || []; n.main = main; n.k.forEach((c, i) => { c.par = n; c.ply = n.ply + 1; walk(c, main && !i); }); (n.e || []).forEach(c => { c.par = n; c.ply = n.ply + 1; walk(c, false); }); })(Object.assign(root, { ply: 0, par: null }), true); }
/* ---------------- GAMES FROM BOOKS: whole books of games and examples, from written studies, on the same screen as the famous games ----------------
   One entry here plus books/<id>.json: { ch: [{ t: title, g: [{ id, t: title, ex: example, rd: 1 for text only, at: place, op: opening, r: result, n: moves, fen: start, end: last position, root: tree as in Famous games }] }] }
   A move can also have e: [moves], how a resigned game could have gone on. */
const BOOKG = [
  { id: 'fischer60', name: 'My 60 Memorable Games', by: 'Bobby Fischer', what: 'games', n: 59, file: 'books/fischer60.json', fen: 'r3r1k1/pb1q1pbp/1p4p1/8/3N4/BPN3P1/P2Q3P/R2R1K2 w - - 3 22', foot: 'Moves and notes: <a href="https://lichess.org/study/nk2t0m1n" target="_blank" rel="noopener">Fischer: My 60 memorable games</a> on Lichess. The notes are by the chess program Fritz, not Fischer’s own.' },
  { id: 'capablanca', name: 'Chess Fundamentals', by: 'José Raúl Capablanca', what: 'lessons and games', n: 94, file: 'books/capablanca.json', fen: '8/8/8/8/4k3/8/3KP3/8 w - - 0 1', foot: `Moves and text: Chess Fundamentals, ${[['gfZY383j', 'part 1'], ['CaZ01HLL', 'part 2'], ['MLvmSIiK', 'part 3']].map(([k, l]) => `<a href="https://lichess.org/study/${k}" target="_blank" rel="noopener">${l}</a>`).join(', ')} by frankv53 on Lichess. Where the study has no text, the passage is from Capablanca’s book itself.` }
];
const BDB = {}, bgKey = (b, g) => `${b.id}:${g.id}`, bgDone = (b, g) => !!(fgS()[bgKey(b, g)] || {}).done;
const bgCount = b => Object.keys(fgS()).filter(k => k.startsWith(b.id + ':') && fgS()[k].done).length;
async function bgLoad(b) {
  if (BDB[b.id]) return BDB[b.id];
  const r = await fetch(b.file); if (!r.ok) throw new Error('HTTP ' + r.status);
  const d = await r.json(); d.all = [];
  d.ch.forEach(c => c.g.forEach(g => { fgTree(g.root); d.all.push(g); }));
  return (BDB[b.id] = d);
}
function booksSheet() {
  const mine = pxMine().length;
  openSheet(`<h3>Books</h3><p class="mute small">Play through the games and examples of a book, with the notes as you go.</p>${BOOKG.map(b => { const k = bgCount(b);
    return `<button class="px-th" data-bg="${b.id}"><span class="mini-board px-th-mb" aria-hidden="true">${K.miniBoardHTML(b.fen)}</span><span class="grow"><b>${esc(b.name)}</b><small>${esc(b.by)}</small><small>${k ? `${k} of ${b.n} ${b.what} done` : `${b.n} ${b.what}`}</small></span>${k >= b.n ? `<span class="px-done" aria-label="Finished">${icon('check')}</span>` : ''}</button>`; }).join('')}
    ${mine ? `<button class="px-th" id="bgMine"><span class="grow"><b>Positions you saved</b><small>${mine} puzzle${mine > 1 ? 's' : ''} from your own boards</small></span></button>` : ''}`, s => {
    $$('[data-bg]', s).forEach(b => b.onclick = () => bookGames(b.dataset.bg));
    const m = $('#bgMine', s); if (m) m.onclick = mineSheet;
  });
}
async function bookGames(id, at) {
  const b = BOOKG.find(x => x.id === id); let d;
  try { d = await bgLoad(b); } catch (e) { toast('The book could not load. Open the app once while online to download it.'); return; }
  const x = fgS(), last = at || (x['last:' + id] || {}).g, now = d.all.find(g => g.id === last) || d.all[0];
  const row = g => { const r = x[bgKey(b, g)], on = r && !r.done && r.p ? ` · you’re on move ${Math.ceil(r.p / 2)}` : '';
    return `<button class="op-st" data-g="${esc(g.id)}"><span class="mini-board px-th-mb" aria-hidden="true">${K.miniBoardHTML(g.end)}</span><span class="grow"><b>${esc(g.t)}</b><small>${esc([g.ex, g.at, g.r].filter(Boolean).join(' · '))}${on}</small></span>${bgDone(b, g) ? `<span class="px-done" aria-label="Done">${icon('check')}</span>` : ''}</button>`; };
  openSheet(`<h3>${esc(b.name)}</h3><p class="mute small">${esc(b.by)} · ${bgCount(b)} of ${b.n} ${b.what} done</p>
    <div class="mt-chs">${d.ch.map(c => { const k = c.g.filter(g => bgDone(b, g)).length;
      return `<details class="op-ch bg-ch" name="bg" ${c.g.includes(now) ? 'open' : ''}><summary><span class="grow"><b>${esc(c.t)}</b></span>${k === c.g.length ? `<span class="px-done" aria-label="Complete">${icon('check')}</span>` : ''}<span class="op-cnt">${k}/${c.g.length}</span>${icon('chev')}</summary>${c.g.map(row).join('')}</details>`; }).join('')}</div>
    <p class="mute small op-foot">${b.foot}</p>`, s => {
    $$('[data-g]', s).forEach(e => e.onclick = () => { closeSheet(); bookOpen(id, e.dataset.g); });
    const cur = last && $(`[data-g="${now.id}"]`, s); if (cur) s.scrollTop = cur.offsetTop - s.clientHeight / 2 + 40; // back where you were
  });
}
function bookOpen(id, gid) {
  const b = BOOKG.find(x => x.id === id), g = BDB[id].all.find(x => x.id === gid), el = fgScreen(), off = g.fen && / b /.test(g.fen) ? 1 : 0, key = bgKey(b, g), r = fgS()[key];
  fgS()['last:' + id] = { g: gid }; didLast('bg', id);
  Object.assign(FG, { on: true, mate: null, book: b, g: { id: key, gid, name: g.t, where: g.rd ? 'From the book' : g.at ? [g.at, g.op].filter(Boolean).join(' · ') : g.fen ? `${off ? 'Black' : 'White'} to play` : 'From the starting position', result: g.r || '', n: g.n, study: !g.r }, d: { root: g.root, fen: g.fen, off }, cur: null });
  el.hidden = false; el.scrollTop = 0; document.body.classList.add('px-lock');
  $('#fgTitle').textContent = g.t; $('#fgSub').textContent = `${b.name} · ${g.ex || g.at}`;
  $('#fgFoot').innerHTML = b.foot;
  let n = g.root; if (r && r.p < g.n) for (let i = 0; i < r.p && n.k[0]; i++) n = n.k[0]; // carry on where you were
  fgGo(n); saveSettings();
  setTimeout(() => { const c = $('#fgClose'); if (c) c.focus({ preventScroll: true }); }, 50);
}
function fgScreen() {
  let el = $('#fgScreen'); if (el) return el;
  el = document.createElement('div'); el.id = 'fgScreen'; el.className = 'px-screen'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'fgTitle');
  el.innerHTML = `<div class="px-top"><button class="icon-btn" id="fgClose" aria-label="Close">${icon('back')}</button><div class="grow px-tt"><b id="fgTitle"></b><small id="fgSub"></small></div></div>
    <div class="px-body"><div class="px-main"><div class="px-turn" id="fgTurn" aria-live="polite"></div><div class="px-board" id="fgBoard"></div><div class="px-acts" id="fgActs"></div></div>
    <div class="px-side" id="fgSide"><div id="fgText" aria-live="polite"></div><div class="px-moves fg-moves" id="fgMoves" aria-label="Moves"></div><div id="fgMate"></div><p class="mute small op-foot" id="fgFoot"></p></div></div>`;
  document.body.appendChild(el);
  $('#fgClose', el).onclick = fgClose;
  $('#fgActs', el).onclick = e => { const b = e.target.closest('[data-f]'); if (b && !b.disabled) ({ start: () => fgGo(FG.d.root), flip: () => { FG.flip = !FG.flip; FG.board.flip(); }, back: fgBack, next: fgNext, game: fgGame, done: fgClose, practise: matePractise })[b.dataset.f](); };
  $('#fgText', el).onclick = e => { const b = e.target.closest('[data-v]'); if (b) fgGo(fgAlts().concat(FG.cur.e || [])[+b.dataset.v]); };
  $('#fgMoves', el).onclick = e => { const b = e.target.closest('[data-p]'); if (b) { let n = FG.d.root; for (let i = 0; i < +b.dataset.p; i++) n = n.k[0]; fgGo(n); } };
  $('#fgMate', el).onclick = e => { if (e.target.closest('#mtGo')) matePractise(); else { const b = e.target.closest('[data-mn]'), g = e.target.closest('[data-bn]'); if (b) mateOpen(b.dataset.mn); else if (g) bookOpen(FG.book.id, g.dataset.bn); } };
  FG.board = new K.BoardUI($('#fgBoard', el), { noExplore: true, noAnn: true, onPos: b => b.setArrows(b.arrows) }); // tapping a piece redraws the board: keep the arrows
  return el;
}
async function fgOpen(id) {
  const g = FAMOUS.find(x => x.id === id); let d;
  try { d = await fgLoad(id); } catch (e) { toast('The game could not load. Open the app once while online to download it.'); return; }
  didLast('fg', id);
  const el = fgScreen(), r = fgS()[id]; Object.assign(FG, { on: true, mate: null, g, d, cur: null });
  el.hidden = false; document.body.classList.add('px-lock');
  $('#fgTitle').textContent = g.name; $('#fgSub').textContent = `${g.white} vs ${g.black}`;
  $('#fgFoot').innerHTML = `Notes: <a href="${esc(d.credit.url)}" target="_blank" rel="noopener">${esc(d.credit.title)}</a> by ${esc(d.credit.by)} on Lichess.`;
  let n = d.root; if (r && r.p < g.n) for (let i = 0; i < r.p && n.k[0]; i++) n = n.k[0]; // carry on where you were
  fgGo(n);
  setTimeout(() => { const b = $('#fgClose'); if (b) b.focus({ preventScroll: true }); }, 50);
}
function fgClose() { if (!FG.on) return; const m = FG.mate, bk = FG.book; FG.on = false; FG.mate = FG.book = null; FG.board.intercept = null; $('#fgScreen').hidden = true; if (OP.id) { opRender(); return; } if (ocOn()) { ocDraw(); return; } document.body.classList.remove('px-lock'); if (S.route === 'train') rerenderQuiet(); if (m) mateSheet(m.id); if (bk) bookGames(bk.id, FG.g.gid); } // from an opening course: back to its chapter
const fgPath = n => { const p = []; for (; n.par; n = n.par) p.unshift(n); return p; };
const fgAlts = () => { const n = FG.cur; return n.par && n === n.par.k[0] ? n.par.k.slice(1) : []; }; // side lines: what else could have been played instead of this move
const fgLbl = n => `${opMoveNo(n.ply - 1 + (FG.d.off || 0))}${n.m}${n.g || ''}`;
function fgGo(n) {
  const was = FG.cur, bd = FG.board, p = fgPath(n).map(x => x.m); FG.cur = n; if (!was) FG.flip = !!FG.d.flip; if (was && was !== n) seeBoard($('#fgBoard .cb'));
  bd.intercept = null;
  bd.restore({ startFen: FG.d.fen || K.START, moves: p, ply: Math.max(0, p.length - 1), flipped: !!FG.flip });
  bd.setArrows([]);
  bd.go(p.length, !!was && (n.par === was || !n.main && n.par === was.par)); // slide the piece when stepping forward
  bd.setArrows((n.q || []).map(q => ({ ring: true, from: q.slice(1), color: AR_COL[q[0]] || AR_COL.G, opacity: .75 })).concat((n.a || []).map(a => ({ from: a.slice(1, 3), to: a.slice(3, 5), color: AR_COL[a[0]] || AR_COL.G, opacity: .7 }))));
  bd.intercept = m => {
    const x = FG.cur.k.concat(FG.cur.e || []).find(c => c.m === m.san); if (!x) { toast(FG.mate ? 'Not this one. Try again, or tap Next to see the move.' : 'That wasn’t played here. Tap Next to see the move.'); return; }
    fgGo(x);
    if (FG.mate && x.main && x.k[0] && !x.c && !x.a && !x.q) setTimeout(() => { if (FG.on && FG.cur === x) fgGo(x.k[0]); }, 700); // your move was right: the reply plays itself, unless there is something to read
  };
  if (FG.mate) { if (n.main && !n.k.length) { const x = mtS(), r = x[FG.mate.id] || (x[FG.mate.id] = {}); if (!r.done) { r.done = true; saveSettings(); } } }
  else if (n.main) { const x = fgS(), r = x[FG.g.id] || (x[FG.g.id] = { p: 0 }); if (r.p !== n.ply || !n.k.length && !r.done) { r.p = n.ply; if (!n.k.length) r.done = true; saveSettings(); } }
  fgDraw();
}
function fgNext() { const n = FG.cur.k[0]; if (n) fgGo(n); }
// from the first move of a side line, Back returns to the move it replaces
function fgBack() { const n = FG.cur; if (n.par) fgGo(n === n.par.k[0] ? n.par : n.par.k[0] || n.par); }
function fgGame() { let n = FG.cur; while (!n.main) n = n.par.main ? n.par.k[0] || n.par : n.par; fgGo(n); }
function fgDraw() {
  const mt = FG.mate, off = FG.d.off || 0, n = FG.cur, path = fgPath(n), side = !n.main, alts = fgAlts(), end = !n.k.length, main = [];
  for (let m = FG.d.root.k[0]; m; m = m.k[0]) main.push(m);
  const yours = n.ply % 2 === 0, me = off ? 'Black' : 'White', left = mt ? Math.ceil((mt.n - n.ply) / 2) : 0;
  $('#fgTurn').innerHTML = mt && !side && !end && yours ? `<i class="px-dot ${off ? 'b' : 'w'}"></i><span>${n.par ? `${esc(fgLbl(n))} · ` : ''}${me} to play · mate in ${left}</span>`
    : !n.par ? `<span>${esc(FG.g.where)}</span>` : `<i class="px-dot ${(n.ply + off) % 2 ? 'w' : 'b'}"></i><span>${side ? 'Side line · ' : ''}${esc(fgLbl(n))}${!side && end ? ` · ${mt ? 'Checkmate!' : esc(FG.g.result || 'the end')}` : mt && !side ? ' · tap Next for the reply' : ''}</span>`;
  const from = side ? path.findIndex(x => !x.main) : 0, altRow = (a, i) => `<button class="op-rep" data-v="${i}"><b>${esc(fgLbl(a))}</b><span class="grow fg-snip">${esc(a.c || '')}</span>${icon('fwd')}</button>`;
  $('#fgText').innerHTML = `${side ? `<div class="op-path">${esc(opMoves(path.slice(from).map(x => x.m), from + off))}</div>` : ''}${mt && !side && (!n.par || end) ? `<div class="op-info op-text"><div class="op-tx"><p>${esc(mt.idea)}</p></div></div>` : ''}${n.c ? `<div class="op-info op-text"><div class="op-tx"><p>${opTextHTML(n.c)}</p></div></div>` : ''}${alts.length ? `<div class="fg-alts"><small class="mute">Instead of ${esc(fgLbl(n))}</small>${alts.map(altRow).join('')}</div>` : ''}${n.e ? `<div class="fg-alts"><small class="mute">How it could have gone on</small>${n.e.map((a, i) => altRow(a, i + alts.length)).join('')}</div>` : ''}`;
  const b = (f, l, c = '', off = false) => `<button class="btn ${c}" data-f="${f}" ${off ? 'disabled' : ''}>${l}</button>`;
  $('#fgActs').className = 'px-acts nav4';
  const ib = (f, i, l, off = false) => `<button class="btn ib" data-f="${f}" aria-label="${l}" title="${l}" ${off ? 'disabled' : ''}>${icon(i)}</button>`;
  $('#fgActs').innerHTML = (side ? b('game', mt ? 'To the mate' : FG.g.study ? 'Main line' : 'To the game', end ? 'primary' : '') : ib('start', 'first', 'Start', !n.par)) + ib('flip', 'flip', 'Flip the board') + ib('back', 'back', 'Back', !n.par) + (!side && end ? (mt ? b('practise', 'Practise', 'primary') : b('done', 'Done', 'primary')) : b('next', `Next ${icon('fwd')}`, side && end ? '' : 'primary', end));
  const at = side ? path[from].ply : n.ply, box = $('#fgMoves');
  const shown = mt ? main.slice(0, Math.max(at, n.main ? n.ply : 0)) : main; box.hidden = !shown.length; // a mate: only the moves so far, no peeking
  box.innerHTML = shown.map((m, i) => `<span class="pmw">${(i + off) % 2 ? (i ? '' : '<span class="pm-no">1…</span>') : `<span class="pm-no">${(i + off) / 2 + 1}.</span>`}<button type="button" class="pm${m.ply === at ? ' cur' : ''}" data-p="${m.ply}">${esc(m.m)}${m.g || ''}</button></span> `).join('');
  const c = $('.cur', box); if (c) box.scrollTop = c.offsetTop - box.offsetTop - box.clientHeight / 2 + 12;
  let h = '';
  if (mt) {
    const k = mtDone(mt), nx = MT.d.ch[MT.d.ch.indexOf(mt) + 1];
    h = `<h2 class="px-h mt-h">Practise this mate</h2><button class="px-go" id="mtGo">${icon('puzzle')} ${k ? (k < mt.p.length ? 'Keep practising' : 'Practise again') : `Practise ${esc(mt.t)}`}</button>
      <p class="mute small mt-n">${k} of ${mt.p.length} puzzles solved. Each one ends in this mate, easy ones first. They don’t change your rating.</p>
      ${nx ? `<button class="op-rep" data-mn="${esc(nx.id)}"><span class="grow"><small class="mute">Chapter ${MT.d.ch.indexOf(nx) + 1}</small><br><b>${esc(nx.t)}</b></span>${icon('fwd')}</button>` : `<div class="op-info op-text"><div class="op-tx"><p>${opTextHTML(MT.d.outro)}</p></div></div>`}`;
  }
  if (FG.book && end && !side) { const all = BDB[FG.book.id].all, nx = all[all.findIndex(g => g.id === FG.g.gid) + 1]; if (nx) h = `<button class="op-rep" data-bn="${esc(nx.id)}"><span class="grow"><small class="mute">Next${nx.ex ? ` · ${esc(nx.ex)}` : ''}</small><br><b>${esc(nx.t)}</b></span>${icon('fwd')}</button>`; }
  $('#fgMate').innerHTML = h;
}

/* ---------------- GAMES ---------------- */
const GAME_TC = [['all', 'All'], ['rapid', 'Rapid'], ['bullet', 'Bullet']];
function renderGames() {
  const f = GAME_TC.some(x => x[0] === S.settings.gamesTc) ? S.settings.gamesTc : 'all', tc = g => tcClass((g.headers || {}).TimeControl);
  const list = S.games.filter(g => f === 'all' || tc(g) === f);
  const v = $('#view');
  v.innerHTML = `<a class="link gm-back" href="#train">${icon('back')} Train</a><div class="shelf-head"><div><h1>Games</h1><p class="sub">Games you imported or saved from your books.</p></div></div>
    <div class="row wrap" style="margin-bottom:12px">
      <button class="btn primary" id="gImport">${icon('upload')} Import PGN file</button>
      <button class="btn" id="gPaste">${icon('keys')} Paste PGN</button>
      <button class="btn" id="gNew">${icon('board')} Analysis board</button>
      <button class="btn" id="gSync" aria-label="Refresh chess.com games">${icon('sync')} <span>Refresh</span></button>
    </div>
    ${S.games.length ? `<div class="seg gm-tc" role="radiogroup" aria-label="Time control">${GAME_TC.map(([k, l]) => `<button type="button" role="radio" data-tcf="${k}" aria-checked="${f === k}" class="${f === k ? 'on' : ''}">${l}</button>`).join('')}</div>` : ''}
    <div id="gList">${list.map(gameCard).join('') || (S.games.length ? `<div class="empty">No ${f} games here yet.</div>` : `<div class="empty"><b>No games yet</b>Import a PGN file, or open a book and save a game from the board.</div>`)}</div>`;
  $('#gImport').onclick = () => $('#filePgn').click();
  $('#gPaste').onclick = pastePgnSheet;
  $('#gNew').onclick = newBoard;
  $('#gSync').onclick = gamesSync; gamesSyncDraw();
  $$('[data-tcf]', v).forEach(b => b.onclick = () => { S.settings.gamesTc = b.dataset.tcf; saveSettings(); renderGames(); paintIcons(v); });
  $$('[data-og]', v).forEach(b => b.onclick = () => openGame(b.dataset.og));
  $$('[data-bk]', v).forEach(b => b.onclick = e => { e.stopPropagation(); const g = S.games.find(x => x.id === b.dataset.bk); if (g) openReader(g.bookId, { pos: g.pos, game: { startFen: g.startFen, moves: g.moves, meta: { gameId: g.id, src: { bookId: g.bookId, pos: g.pos } } } }); });
  $$('[data-dg]', v).forEach(b => b.onclick = async () => { const g = S.games.find(x => x.id === b.dataset.dg); if (g && await confirmSheet('Delete this game?', g.name, 'Delete', true)) { await deleteGame(g.id); renderGames(); paintIcons(v); toast('Game deleted'); } });
}
// the Refresh button: fetch new chess.com games (a check already running in the background finishes first)
let gSyncing = false;
function gamesSyncDraw() { const b = $('#gSync'); if (b) { b.disabled = gSyncing; b.classList.toggle('busy', gSyncing); $('span', b).textContent = gSyncing ? 'Checking…' : 'Refresh'; } }
async function gamesSync() {
  if (gSyncing) return;
  if (!S.settings.ccUser) { ccSheet(); return; }
  gSyncing = true; gamesSyncDraw();
  try { while (CC.busy) await new Promise(r => setTimeout(r, 150)); if (await ccCheck({ games: true, pay: true })) xpGames(); }
  finally { gSyncing = false; gamesSyncDraw(); }
}
function gameCard(g) {
  const h = g.headers || {}, p = playersOf(g), r = h.Result, mv = Math.ceil((g.moves || []).length / 2);
  const book = g.bookId && S.books.find(b => b.id === g.bookId);
  const sub = [p ? gameDay(g) : '', tcLabel(h.TimeControl), !p && r && r !== '*' ? r : '', `${mv} move${mv === 1 ? '' : 's'}`].filter(Boolean).join(' · ');
  const line = c => `<span class="gp${scoreOf(r, c) === '1' ? ' won' : ''}"><i class="px-dot ${c}"></i><b>${esc(p[c].n)}</b>${p[c].r ? `<span class="gp-r">(${p[c].r})</span>` : ''}<span class="gp-s">${scoreOf(r, c)}</span></span>`;
  const own = p && !g.name.startsWith(`${h.White} vs ${h.Black}`); // a name you gave it
  return `<div class="game-card"><div class="mini-board" aria-hidden="true">${K.miniBoardHTML(g.finalFen)}</div>
    <button class="gi task-btn" style="display:block" data-og="${esc(g.id)}">${!p || own ? `<h4>${esc(g.name)}</h4>` : ''}${p ? line('w') + line('b') : ''}<p>${esc(sub)}${g.src === 'chesscom' ? '<span class="gc-cc">chess.com</span>' : ''}${g.ann ? '<span class="gc-ann">Annotated</span>' : ''}${gmBest(g) != null ? `<span class="gc-gm" title="Best Guess the move score">${icon('target')}${gmBest(g)}%</span>` : ''}${g.review && g.review.acc ? `<span class="gc-acc" title="Stockfish accuracy, White / Black">${g.review.acc.w ?? '–'} / ${g.review.acc.b ?? '–'}</span>` : ''}</p></button>
    ${book && book.fileId ? `<button class="icon-btn" data-bk="${esc(g.id)}" aria-label="Open in book ${esc(book.title)}">${icon('book')}</button>` : ''}
    <button class="icon-btn" data-dg="${esc(g.id)}" aria-label="Delete game">${icon('trash')}</button></div>`;
}
async function importPgnText(text, name, quiet) {
  let gs = [];
  try { gs = K.parsePgn(text); } catch (e) { gs = []; }
  gs = gs.filter(g => g.moves.length || g.startFen !== K.START);
  if (!gs.length) { toast('No games found in that PGN'); return 0; }
  gs.forEach((g, i) => {
    const h = g.headers;
    const nm = h.White && h.Black && h.White !== '?' ? `${h.White} vs ${h.Black}${h.Date && !/\?/.test(h.Date) ? ' (' + h.Date.slice(0, 4) + ')' : ''}` : (h.Event && h.Event !== '?' ? h.Event : (name ? titleFromName(name) : 'Game') + (gs.length > 1 ? ' #' + (i + 1) : ''));
    const rec = { id: uid(), name: nm, headers: h, startFen: g.startFen, moves: g.moves, finalFen: g.finalFen, ann: g.ann || null, clk: g.clk || null, createdAt: Date.now() + i, bookId: null, pos: null };
    S.games.unshift(rec); saveGame(rec);
  });
  if (!quiet) toast(`${gs.length} game${gs.length > 1 ? 's' : ''} imported`);
  rerender();
  return gs.length;
}
function pastePgnSheet() {
  openSheet(`<h3>Paste PGN</h3><p class="mute small">Paste one game or many. Headers, comments and variations are fine.</p><textarea class="input" id="pgnText" placeholder='[White "Morphy"]&#10;1. e4 e5 2. Nf3 d6 …' autofocus></textarea>
    <div class="acts"><button class="btn ghost" data-x="0">Cancel</button><button class="btn primary" data-x="1">Import</button></div>`, s => {
    $('[data-x="0"]', s).onclick = closeSheet;
    $('[data-x="1"]', s).onclick = async () => { const t = $('#pgnText', s).value; if (!t.trim()) return; const n = await importPgnText(t, 'Pasted game'); if (n) closeSheet(); };
  });
}

/* ---------------- activity tracking ---------------- */
function tick() {
  if (document.hidden) return;
  const k = dayKey();
  if (tick.day !== k) { if (tick.day && S.route === 'home' && $('#sheetWrap').hidden) rerenderQuiet(); tick.day = k; } // past midnight: today's tasks start again
  const d = S.activity[k] || (S.activity[k] = {});
  let changed = false;
  const puz = PX.on ? !['op', 'drill'].includes(pxKind()) : PZ.on && !$('#boardView').hidden; // puzzles fill in the daily tactics task
  if (puz) { const was = d.puz || 0; d.puz = was + 10; if (was < TAC_GOAL * 60 && d.puz >= TAC_GOAL * 60) toast('30 minutes of puzzles done!'); }
  if (PX.on || CO.on || puz) { d.tactics = (d.tactics || 0) + 10; changed = true; }
  else if (!$('#boardView').hidden) { d.games = (d.games || 0) + 10; changed = true; }
  else if (!$('#reader').hidden && R.book) {
    const c = R.book.category || 'other';
    d[c] = (d[c] || 0) + 10;
    d.books = d.books || {}; d.books[R.book.id] = (d.books[R.book.id] || 0) + 10;
    changed = true;
  }
  if (changed) saveActivity();
}

/* ---------------- events ---------------- */
function bind() {
  window.addEventListener('hashchange', route);
  $('#sheetBg').onclick = closeSheet;
  $('#fileBooks').onchange = e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) importFiles(f); };
  $('#fileAttach').onchange = e => { const f = [...e.target.files]; e.target.value = ''; const t = attachTarget; attachTarget = null; if (f.length && t) importFiles([f[0]], t).then(() => { if (!$('#sheetWrap').hidden) openBookSheet(t); }); };
  $('#filePgn').onchange = async e => { const fs = [...e.target.files]; e.target.value = ''; let n = 0; for (const f of fs) n += await importPgnText(await f.text(), f.name, true); if (n) toast(`${n} game${n > 1 ? 's' : ''} imported`); };
  $('#fileBackup').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) { closeSheet(); importBackup(f); } };
  // reader
  $('#rdBack').onclick = closeReader;
  $('#rdPrev').onclick = () => chapStep(-1);
  $('#rdNext').onclick = () => chapStep(1);
  $('#rdAa').onclick = aaSheet; $('#rdMark').onclick = markToggle; $('#rdTtsBtn').onclick = () => ttsStart();
  $('#ttsP').onclick = ttsPause; $('#ttsB').onclick = () => ttsSkip(-1); $('#ttsF').onclick = () => ttsSkip(1); $('#ttsR').onclick = ttsRate; $('#ttsX').onclick = ttsStop;
  $('#rdToc').onclick = openToc;
  document.addEventListener('selectionchange', onSelChange);
  $('#rdBoardBtn').onclick = () => setBoardOpen(!R.boardOpen);
  initDoubleTapScan();
  $('#rdGames').onclick = onFoundClick;
  $('#rdSlider').oninput = () => onSlide(false); $('#rdSlider').onchange = () => onSlide(true);
  bindPages($('#rdContent'));
  // board view
  $('#bvBack').onclick = leaveBoard;
  $('#bvMenu').onclick = gameMenu;
  // keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeTop(); return; }
    if (FG.on && !PX.on && !$('#fgScreen').hidden && $('#sheetWrap').hidden) { if (e.key === 'ArrowLeft') { fgBack(); e.preventDefault(); } else if (e.key === 'ArrowRight') { fgNext(); e.preventDefault(); } return; }
    if (PX.on || CO.on || !$('#sheetWrap').hidden || /input|textarea|select/i.test((e.target.tagName || '')) && e.target.type !== 'range') return;
    const bd = !$('#boardView').hidden ? BV.board : (!$('#reader').hidden && R.boardOpen ? R.board : null);
    if (bd) {
      if (e.key === 'ArrowLeft') { bd.go(bd.ply - 1); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { bd.go(bd.ply + 1, true); e.preventDefault(); }
      else if (e.key === 'Home') { bd.go(0); e.preventDefault(); }
      else if (e.key === 'End') { bd.go(bd.line.length); e.preventDefault(); }
      else if (!$('#reader').hidden && $('#boardView').hidden && (e.key === 'PageDown' || e.key === 'PageUp')) { readerStep(e.key === 'PageDown' ? 1 : -1); e.preventDefault(); }
      return;
    }
    if (!$('#reader').hidden && e.target.type !== 'range') {
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { readerStep(-1); e.preventDefault(); }
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !/button|a/i.test(e.target.tagName))) { readerStep(1); e.preventDefault(); }
    }
  });
  let rzT = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rzT);
    rzT = setTimeout(() => {
      if (S.route === 'shelf' && $('#reader').hidden) layoutShelf();
      if (S.route === 'home' && S.settings.homeTab === 'activity') drawHeat();
      if (!$('#reader').hidden && R.kind === 'pdf' && R.book) goPage(R.page, 'zoom');
    }, 200);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveBoardToBook(); });
  window.addEventListener('pagehide', saveBoardToBook);
  setInterval(tick, 10000);
}

/* ---------------- start ---------------- */
function swReady() { // this page has all its files: a new version may take over now, and shows the next time the app opens
  const sw = navigator.serviceWorker; if (!sw || !sw.ready) return;
  sw.ready.then(reg => {
    const go = () => { if (reg.waiting) reg.waiting.postMessage('take-over'); };
    const watch = w => { if (w) w.addEventListener('statechange', go); };
    go(); watch(reg.installing); reg.addEventListener('updatefound', () => watch(reg.installing));
  }).catch(() => { /* works without */ });
}
async function start() {
  paintIcons();
  try { pdfjsLib.GlobalWorkerOptions.workerSrc = window.PDF_WORKER || 'vendor/pdf.worker.min.js'; } catch (e) { /* ignore */ }
  await DB.open();
  if (!DB.ok) { const bn = $('#banner'); bn.hidden = false; bn.textContent = 'This browser view blocks saving. Books and progress you add are kept only until you close this page.'; }
  try {
    const [books, games, settings, activity, tasks] = await Promise.all([DB.all('books'), DB.all('games'), DB.get('kv', 'settings'), DB.get('kv', 'activity'), DB.get('kv', 'tasks')]);
    if (Array.isArray(tasks)) S.tasks = tasks;
    try { const qn = await DB.get('kv', 'qnotes'); if (Array.isArray(qn)) S.notes = qn; } catch (e) { /* ignore */ }
    S.books = (books || []).map(b => Object.assign(newBook({}), b));
    S.games = (games || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (settings) Object.assign(S.settings, settings);
    if (!S.settings.planOpen) S.settings.planOpen = {};
    S.settings.homeTab = 'plan'; // the app always opens on the training plan
    if (!settings || !settings.skin) { if (settings) moveToSkins(); }
    applyLook();
    if (activity) S.activity = activity;
  } catch (e) { /* start empty */ }
  bind();
  route();
  bindBack();
  xpStart();
  bootSync();
  bootCC();
  swReady();
}
/* ---------------- profile pictures ---------------- */
const AV_SVG = {
  board: '<svg viewBox="0 0 40 40"><defs><pattern id="avck" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#ebecd0"/><rect x="5" width="5" height="5" fill="#779556"/><rect y="5" width="5" height="5" fill="#779556"/></pattern></defs><rect width="40" height="40" fill="url(#avck)"/></svg>',
  clock: '<svg viewBox="0 0 40 40"><rect x="5" y="14" width="30" height="17" rx="3" fill="#2b2926"/><rect x="11" y="10" width="5" height="4" rx="1" fill="#e8b931"/><rect x="24" y="11" width="5" height="3" rx="1" fill="#9a958d"/><circle cx="13.5" cy="22.5" r="5.5" fill="#fff"/><circle cx="26.5" cy="22.5" r="5.5" fill="#fff"/><path d="M13.5 22.5V19M13.5 22.5l2.4 1.4M26.5 22.5V18.6M26.5 22.5l-2.6-1" stroke="#222" stroke-width="1.3" stroke-linecap="round"/><path d="M5 31h30" stroke="#1a1917" stroke-width="2"/></svg>',
  trophy: '<svg viewBox="0 0 40 40"><path d="M13 9h14v7a7 7 0 0 1-14 0z" fill="#f4c542"/><path d="M13 11H8.5a4.5 4.5 0 0 0 5 6M27 11h4.5a4.5 4.5 0 0 1-5 6" fill="none" stroke="#f4c542" stroke-width="2"/><path d="M18 22.5h4v4h-4z" fill="#d9a521"/><rect x="13.5" y="26.5" width="13" height="4.5" rx="1" fill="#8a5a1c"/><path d="M20 11.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z" fill="#fff6d0"/></svg>',
  crown: '<svg viewBox="0 0 40 40"><path d="M8 28l-2-14 8 6 6-10 6 10 8-6-2 14z" fill="#f4c542" stroke="#b8860b" stroke-width="1.2" stroke-linejoin="round"/><rect x="8" y="28" width="24" height="4" rx="1" fill="#d9a521"/><circle cx="20" cy="22" r="2.2" fill="#d63c3c"/><circle cx="13" cy="24" r="1.6" fill="#4c94f0"/><circle cx="27" cy="24" r="1.6" fill="#4c94f0"/><circle cx="6" cy="13" r="1.6" fill="#f4c542"/><circle cx="20" cy="9" r="1.8" fill="#f4c542"/><circle cx="34" cy="13" r="1.6" fill="#f4c542"/></svg>',
  medal: '<svg viewBox="0 0 40 40"><path d="M13 5h6l3 11h-6zM27 5h-6l-3 11h6z" fill="#d63c3c"/><path d="M19 5h2l1.5 6h-5z" fill="#fff"/><circle cx="20" cy="25" r="10" fill="#f4c542" stroke="#b8860b" stroke-width="1.5"/><circle cx="20" cy="25" r="6.5" fill="none" stroke="#b8860b" stroke-width="1"/><path d="M20 20.5l1.4 2.9 3.2.4-2.3 2.2.6 3.1-2.9-1.5-2.9 1.5.6-3.1-2.3-2.2 3.2-.4z" fill="#fff6d0"/></svg>',
  book: '<svg viewBox="0 0 40 40"><path d="M20 12c-3-2.5-8-3-12-2v19c4-1 9-.5 12 2 3-2.5 8-3 12-2V10c-4-1-9-.5-12 2z" fill="#f1ece1" stroke="#5d8c2f" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 12v19" stroke="#5d8c2f" stroke-width="1.5"/><path d="M11 15h6M11 18h6M11 21h5M23 15h6M23 18h6M23 21h5" stroke="#b5ad9c" stroke-width="1.2"/><path d="M26 9v8l1.6-1.3 1.6 1.3V8.6" fill="#d63c3c"/></svg>'
};
const AVATARS = [
  { id: 'wn', pc: 'wn', bg: 'linear-gradient(140deg,#81b64c,#3f6b1f)', name: 'White knight' },
  { id: 'wq', pc: 'wq', bg: 'linear-gradient(140deg,#7b5cd6,#3b2a7a)', name: 'White queen' },
  { id: 'wk', pc: 'wk', bg: 'linear-gradient(140deg,#d63c3c,#7a1616)', name: 'White king' },
  { id: 'wr', pc: 'wr', bg: 'linear-gradient(140deg,#4c94f0,#1d4f8f)', name: 'White rook' },
  { id: 'wb', pc: 'wb', bg: 'linear-gradient(140deg,#e07b39,#8a3d0e)', name: 'White bishop' },
  { id: 'wp', pc: 'wp', bg: 'linear-gradient(140deg,#2aa79b,#11564f)', name: 'White pawn' },
  { id: 'bn', pc: 'bn', bg: 'linear-gradient(140deg,#f4d77a,#d9a521)', name: 'Black knight' },
  { id: 'bq', pc: 'bq', bg: 'linear-gradient(140deg,#f2a7c3,#c9567f)', name: 'Black queen' },
  { id: 'bk', pc: 'bk', bg: 'linear-gradient(140deg,#e8e4da,#a9a294)', name: 'Black king' },
  { id: 'br', pc: 'br', bg: 'linear-gradient(140deg,#9fd3f2,#4c94f0)', name: 'Black rook' },
  { id: 'bb', pc: 'bb', bg: 'linear-gradient(140deg,#bfe39a,#81b64c)', name: 'Black bishop' },
  { id: 'bp', pc: 'bp', bg: 'linear-gradient(140deg,#f6b98d,#e07b39)', name: 'Black pawn' },
  { id: 'mate', pc: 'bk', tilt: true, bg: 'linear-gradient(140deg,#d63c3c,#4a0f0f)', name: 'Checkmate' },
  { id: 'duo', duo: true, bg: 'linear-gradient(140deg,#ebecd0,#779556)', name: 'Knight duo' },
  { id: 'board', svg: 'board', pc: 'wq', bg: '#779556', name: 'Queen on the board' },
  { id: 'clock', svg: 'clock', bg: 'linear-gradient(140deg,#5d5a55,#302e2b)', name: 'Chess clock' },
  { id: 'trophy', svg: 'trophy', bg: 'linear-gradient(140deg,#3c6fb5,#1d3557)', name: 'Trophy' },
  { id: 'crown', svg: 'crown', bg: 'linear-gradient(140deg,#7b5cd6,#2d1f5e)', name: 'Crown' },
  { id: 'medal', svg: 'medal', bg: 'linear-gradient(140deg,#2aa79b,#0f3f3a)', name: 'Gold medal' },
  { id: 'book', svg: 'book', bg: 'linear-gradient(140deg,#81b64c,#2b4a14)', name: 'Chess book' }
];
function avatarInner(a) {
  if (a && a.photo) return `<img src="${esc(a.photo)}" alt="">`;
  const p = a && AVATARS.find(x => x.id === a.id);
  if (!p) return `<span class="av-ini">${esc((S.settings.name || 'P').trim().charAt(0).toUpperCase() || 'P')}</span>`;
  let h = p.svg ? `<span class="av-svg">${AV_SVG[p.svg]}</span>` : '';
  if (p.duo) h += `<span class="av-pc pc-wn duo-l"></span><span class="av-pc pc-bn duo-r"></span>`;
  else if (p.pc) h += `<span class="av-pc pc-${p.pc}${p.tilt ? ' tilt' : ''}"></span>`;
  return h;
}
const avatarBg = a => { const p = a && !a.photo && AVATARS.find(x => x.id === a.id); return p ? `background:${p.bg}` : ''; };
const avatarHTML = (a, cls = '') => `<span class="avatar ${cls}" style="${avatarBg(a)}">${avatarInner(a)}</span>`;
function avatarSheet(back) {
  const cur = S.settings.avatar || null;
  const done = msg => { saveSettings(); closeSheet(); rerender(); toast(msg); if (back) openSettings(); };
  openSheet(`<h3>Profile picture</h3><p class="mute small">Pick a chess avatar or use your own photo.</p>
    <div class="av-grid">${AVATARS.map(p => `<button class="av-pick${cur && cur.id === p.id ? ' on' : ''}" data-av="${p.id}" aria-label="${esc(p.name)}" aria-pressed="${!!(cur && cur.id === p.id)}">${avatarHTML({ id: p.id })}</button>`).join('')}</div>
    <div class="acts"><button class="btn primary" id="avUpload">${icon('upload')} Upload a photo</button><button class="btn ghost" id="avIni">Use my initial</button></div>
    ${back ? '<div class="acts" style="margin-top:6px"><button class="btn ghost" id="avBack">Back</button></div>' : ''}`, s => {
    $$('[data-av]', s).forEach(b => b.onclick = () => { S.settings.avatar = { id: b.dataset.av }; done('Profile picture updated'); });
    $('#avIni', s).onclick = () => { S.settings.avatar = null; done('Showing your initial'); };
    const bk = $('#avBack', s); if (bk) bk.onclick = () => { closeSheet(); openSettings(); };
    $('#avUpload', s).onclick = () => {
      const inp = $('#fileAvatar'); inp.value = '';
      inp.onchange = async () => {
        const f = inp.files && inp.files[0]; if (!f) return;
        try { S.settings.avatar = { photo: await squarePhoto(f, 320) }; done('Profile picture updated'); }
        catch (e) { toast("That picture couldn't be opened. Try a JPG or PNG."); }
      };
      inp.click();
    };
  });
}
// center-crop to a small square JPEG so it stays light in storage and backups
function squarePhoto(file, size) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      try {
        const s = Math.min(img.naturalWidth, img.naturalHeight); if (!s) throw new Error('empty');
        const c = document.createElement('canvas'); c.width = c.height = size;
        c.getContext('2d').drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, size, size);
        URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', .86));
      } catch (e) { URL.revokeObjectURL(url); rej(e); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
}

/* ---------------- sync across devices (a Chess Shelf account, or a secret gist in the user's own GitHub account) ----------------
   Each device keeps the hash of every item as it was at the last sync ("base"). A three-way merge
   (local, remote, base) tells edits from deletions, so no timestamps are needed. Activity is stored
   per device and summed, so studying on two devices on the same day adds up. Book files stay local. */
const SYNC_FILE = 'chess-shelf-sync.json';
const SYNC_KEYS = ['rushDay', 'xp', 'decor', 'decorX', 'name', 'band', 'rating', 'rLog', 'weekGoal', 'pz', 'px', 'upz', 'shelfWood', 'shelfBack', 'shelfView', 'goal', 'avatar', 'engine', 'revDepth', 'single', 'boardTheme', 'pieces', 'sound', 'ccUser', 'ccType', 'ccAuto', 'op', 'soundSet', 'mateSound', 'pzAuto', 'shelfSort', 'shelfOrder', 'coord', 'mq', 'bg', 'pcard', 'tiles', 'btns', 'ocv', 'skin', 'looks', 'motion'];
const SYNC_DEF = { rushDay: null, xp: null, decor: null, decorX: null, skin: 'library', motion: null, looks: null, bg: null, pcard: null, tiles: null, btns: null, ocv: null, mq: null, shelfSort: null, shelfOrder: null, coord: null, pzAuto: null, soundSet: null, mateSound: null, name: 'Player', band: '1000-1100', rating: null, rLog: null, weekGoal: null, pz: null, px: null, upz: null, shelfWood: null, shelfBack: null, shelfView: null, goal: 30, avatar: null, engine: null, revDepth: null, single: false, boardTheme: null, pieces: 'cburnett', sound: true, ccUser: null, ccType: null, ccAuto: null }; // a first sync lets other devices' values replace these untouched defaults
const TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Chess%20Shelf%20sync';
const SY = { cfg: null, acct: null, busy: null, t: 0, quiet: false, dirty: false, err: '' };
const gistOn = () => !!(SY.cfg && SY.cfg.token && SY.cfg.gistId);
const acOn = () => !!(SY.acct && SY.acct.rt);              // logged in on this device
const acGone = () => !!(SY.acct && !SY.acct.rt && SY.acct.gone); // the login ended by itself
const syncOn = () => acOn() || gistOn();
const saveSyncCfg = () => DB.put('kv', SY.cfg, 'sync');
function devName() {
  const u = navigator.userAgent;
  return /Android/.test(u) ? (/Mobile/.test(u) ? 'Android phone' : 'Android tablet') : /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Windows/.test(u) ? 'Windows PC' : /Mac/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux PC' : 'This device';
}
async function gh(path, opt = {}, token) {
  const headers = { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + (token || SY.cfg.token) };
  if (opt.body) headers['Content-Type'] = 'application/json';
  const r = await fetch('https://api.github.com' + path, Object.assign({ cache: 'no-store' }, opt, { headers }));
  if (!r.ok) { const e = new Error('GitHub ' + r.status); e.status = r.status; throw e; }
  return r.status === 204 ? null : r.json();
}
// stable fingerprint of an item, ignoring fields that only make sense on one device
const LOCAL_ONLY = { fileId: 1, remoteFile: 1, hasFile: 1 };
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).filter(k => !LOCAL_ONLY[k] && v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}
function hsh(v) { const s = canon(v); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length.toString(36); }
function merge3(local, remote, base, combine) {
  const L = new Map(local.map(x => [x.id, x])), R = new Map(remote.map(x => [x.id, x]));
  const ids = new Set([...L.keys(), ...R.keys(), ...Object.keys(base || {})]);
  const out = [];
  for (const id of ids) {
    const l = L.get(id), r = R.get(id), b = base && base[id];
    const hl = l && hsh(l), hr = r && hsh(r);
    if (l && r) out.push(hl === hr || hr === b ? l : hl === b ? r : (combine ? combine(l, r) : l));
    else if (l) { if (b === undefined || hl !== b) out.push(l); }        // new here, or changed here after the other device deleted it
    else if (r) { if (b === undefined || hr !== b) out.push(r); }
  }
  return out;
}
const baseOf = arr => Object.fromEntries(arr.map(x => [x.id, hsh(x)]));
function actOp(a, b, sign) { // deep add/subtract of numeric activity trees
  const o = JSON.parse(JSON.stringify(a || {}));
  (function walk(t, s) { for (const k in s) { const v = s[k]; if (v && typeof v === 'object') walk(t[k] && typeof t[k] === 'object' ? t[k] : (t[k] = {}), v); else if (typeof v === 'number') { t[k] = Math.max(0, (typeof t[k] === 'number' ? t[k] : 0) + sign * v); } } })(o, b || {});
  return o;
}
function bookOut(b) { const o = Object.assign({}, b, { hasFile: !!b.fileId || !!b.remoteFile }); delete o.fileId; delete o.remoteFile; return o; }
function combineBook(l, r) { // both devices changed the same book: keep the furthest reading position
  const far = (r.done && !l.done) || (r.progress || 0) > (l.progress || 0) ? r : l;
  return Object.assign({}, l, { progress: Math.max(l.progress || 0, r.progress || 0), done: !!(l.done || r.done), pos: far.pos, marks: Object.values(Object.fromEntries([...(r.marks || []), ...(l.marks || [])].map(m => [m.id, m]))), lastOpened: Math.max(l.lastOpened || 0, r.lastOpened || 0) });
}
async function readRemote() {
  if (acOn()) return acRead();
  const g = await gh('/gists/' + SY.cfg.gistId);
  const f = g.files && g.files[SYNC_FILE];
  if (!f) return null;
  let txt = f.content;
  if (f.truncated && f.raw_url) txt = await (await fetch(f.raw_url, { cache: 'no-store' })).text();
  try { const d = JSON.parse(txt || '{}'); return d && d.app === 'chess-shelf-sync' ? d : null; } catch (e) { return null; }
}
const syncPrintAll = () => syncPrint() + hsh(Object.entries(S.activity).filter(([, d]) => Object.keys(d).length)); // a day with nothing in it isn't news
async function syncNow(opts = {}) {
  if (!syncOn()) return false;
  if (SY.busy) { SY.again = true; return SY.busy; }
  clearTimeout(SY.t);
  SY.busy = (async () => {
    const c = SY.cfg, base = c.base || {};
    let changedHere = false;
    try {
      if (acOn() && c.rev && c.upl === syncPrintAll() && await acRev() === c.rev) { // nothing new on either side
        c.last = Date.now(); SY.err = ''; SY.dirty = false; await saveSyncCfg();
        if (opts.report) toast('Everything is up to date');
        return true;
      }
      const rem = (await readRemote()) || { books: [], games: [], tasks: [], settings: {}, activity: {}, devices: {} };
      // collections
      const books = merge3(S.books.map(bookOut), rem.books || [], base.books, combineBook);
      const games = merge3(S.games, rem.games || [], base.games);
      const tasks = merge3(S.tasks, rem.tasks || [], base.tasks);
      const notes = merge3(S.notes, rem.notes || [], base.notes).sort((a, b) => (b.at || 0) - (a.at || 0));
      // settings, key by key
      const st = {}, bs = base.settings || {}, rs = rem.settings || {};
      for (const k of SYNC_KEYS) {
        const lv = S.settings[k] ?? null, rv = k in rs ? rs[k] : lv, hl = hsh(lv), hr = hsh(rv);
        st[k] = hl === hr || hr === bs[k] ? lv : hl === bs[k] ? rv : (bs[k] === undefined && (hl === hsh(SYNC_DEF[k] ?? null) || (k === 'skin' && lv === 'study'))) ? rv : k === 'xp' ? xpMerge(lv, rv) : k === 'rushDay' ? rushDayMerge(lv, rv) : lv;
      }
      // activity: mine + everyone else's
      const mine = actOp(S.activity, c.others || {}, -1);
      const acts = Object.assign({}, rem.activity || {}); for (const d in c.acts || {}) if (!acts[d]) acts[d] = c.acts[d]; // devices known from where this one synced before
      acts[c.dev] = mine;
      let others = {}; for (const d in acts) if (d !== c.dev) others = actOp(others, acts[d], 1);
      // apply locally
      SY.quiet = true;
      try {
        const oldB = new Map(S.books.map(b => [b.id, b]));
        const nb = books.map(r => { const l = oldB.get(r.id); const b = Object.assign(newBook({}), l || {}, r); b.fileId = l ? l.fileId : null; b.remoteFile = !b.fileId && !!r.hasFile; delete b.hasFile; return b; });
        for (const b of nb) { const l = oldB.get(b.id); if (!l || hsh(l) !== hsh(b) || !!l.remoteFile !== b.remoteFile) { changedHere = true; await saveBook(b); } }
        for (const [id, l] of oldB) if (!nb.find(b => b.id === id)) { changedHere = true; await DB.del('books', id); if (l.fileId) { await DB.del('files', l.fileId); DB.del('kv', 'txt:' + l.fileId); DB.del('kv', 'len:' + l.fileId); } }
        S.books = nb;
        const oldG = new Map(S.games.map(g => [g.id, g]));
        for (const g of games) { const l = oldG.get(g.id); if (!l || hsh(l) !== hsh(g)) { changedHere = true; await saveGame(g); } }
        for (const id of oldG.keys()) if (!games.find(g => g.id === id)) { changedHere = true; await DB.del('games', id); }
        S.games = games.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        if (hsh(S.tasks) !== hsh(tasks)) { changedHere = true; S.tasks = tasks; await saveTasks(); }
        if (hsh(S.notes) !== hsh(notes)) { changedHere = true; S.notes = notes; await saveNotes(); }
        for (const k of SYNC_KEYS) if (hsh(S.settings[k] ?? null) !== hsh(st[k])) { changedHere = true; S.settings[k] = st[k]; }
        await saveSettings();
        const act = actOp(mine, others, 1);
        if (hsh(act) !== hsh(S.activity)) { S.activity = act; changedHere = true; }
        xpSweep(true);
        await DB.put('kv', S.activity, 'activity');
        c.others = others; c.acts = acts; await saveSyncCfg(); // goes with the activity just saved, even if the upload below fails
      } finally { SY.quiet = false; }
      // write back
      const doc = { app: 'chess-shelf-sync', v: 1, at: new Date().toISOString(), books: S.books.map(bookOut), games: S.games, tasks: S.tasks, notes: S.notes, settings: st, activity: acts, devices: Object.assign({}, rem.devices, { [c.dev]: { name: c.devName, at: Date.now() } }) };
      if (hsh(doc.books) !== hsh(rem.books || []) || hsh(doc.games) !== hsh(rem.games || []) || hsh(doc.tasks) !== hsh(rem.tasks || []) || hsh(doc.notes) !== hsh(rem.notes || []) || hsh(st) !== hsh(rem.settings || {}) || hsh(acts) !== hsh(rem.activity || {}) || !rem.devices || !rem.devices[c.dev]) {
        if (acOn()) await acWrite(doc);
        else await gh('/gists/' + c.gistId, { method: 'PATCH', body: JSON.stringify({ files: { [SYNC_FILE]: { content: JSON.stringify(doc) } } }) });
      }
      c.base = { books: baseOf(doc.books), games: baseOf(S.games), tasks: baseOf(S.tasks), notes: baseOf(S.notes), settings: Object.fromEntries(SYNC_KEYS.map(k => [k, hsh(st[k])])) };
      SY.upl = syncPrint(); if (acOn()) { c.rev = SY.rev; c.upl = syncPrintAll(); } c.last = Date.now(); c.devices = doc.devices; SY.clash = 0; SY.err = ''; SY.dirty = false;
      await saveSyncCfg();
      if (changedHere) { applyLook(); rerender(); if (!opts.quiet) toast('Synced with your other devices'); }
      else if (opts.report) toast('Everything is up to date');
      return true;
    } catch (e) {
      if (e.clash) { SY.clash = (SY.clash || 0) + 1; if (SY.clash < 4) { SY.again = true; return false; } } // another device saved first: go again with its changes
      SY.err = e.ac ? acErr(e) : acOn() ? acErr(e) : e.status === 401 ? 'GitHub no longer accepts this token (it may have expired). Paste a new one to keep syncing.'
        : e.status === 404 ? 'The sync file was not found in your GitHub account. Disconnect and connect again to make a new one.'
        : e.status === 403 ? 'GitHub refused the request. Make sure the token has the “gist” box ticked.'
        : navigator.onLine === false ? "You're offline. Changes will sync when you're back online."
        : "Couldn't reach GitHub. Sync works in the installed app or in Chrome, not inside Claude's preview.";
      if (opts.report) toast(SY.err.split('. ')[0]);
      return false;
    } finally {
      SY.busy = null;
      const sh = $('#syncStatus'); if (sh) sh.innerHTML = syncStatusHTML();
      const sa = $('#setSyncSt'); if (sa && syncOn()) sa.innerHTML = syncStatusHTML();
      if (SY.again) { SY.again = false; scheduleSync(SY.clash ? 400 : 1500); }
      else if (syncOn() && SY.upl && syncPrint() !== SY.upl) scheduleSync(3000); // something was saved while this sync ran
    }
  })();
  return SY.busy;
}
const syncPrint = () => hsh([S.books.map(bookOut), S.games, S.tasks, S.notes, SYNC_KEYS.map(k => S.settings[k] ?? null)]);
function scheduleSync(ms = 15000) { if (!syncOn()) return; SY.dirty = true; clearTimeout(SY.t); SY.t = setTimeout(() => syncNow({ quiet: true }), ms); }
function ago(t) { if (!t) return 'never'; const s = (Date.now() - t) / 1000; return s < 50 ? 'just now' : s < 3600 ? Math.round(s / 60) + ' min ago' : s < 86400 ? Math.round(s / 3600) + ' h ago' : new Date(t).toLocaleDateString(); }
function syncStatusHTML() {
  if (!syncOn()) return '<span class="mute">Off. Your progress stays on this device only.</span>';
  const others = Object.entries(SY.cfg.devices || {}).filter(([k]) => k !== SY.cfg.dev).map(([, d]) => `${esc(d.name)} (${ago(d.at)})`);
  return `${SY.err ? `<span class="sync-err">${esc(SY.err)}</span><br>` : ''}<span class="sync-ok">${icon('check')} On</span>${acOn() ? '' : ` as <b>@${esc(SY.cfg.login || 'you')}</b>`} · synced ${SY.busy ? 'now…' : ago(SY.cfg.last)}${others.length ? `<br><span class="mute">Other devices: ${others.join(', ')}</span>` : ''}`;
}
function syncSheet() {
  const on = syncOn();
  openSheet(`<h3>Sync across devices</h3>
    <p class="mute small">Keep your shelf, bookmarks, reading progress, games, reviews, tasks, quick notes, activity and profile the same on your phone and computer. Everything is saved in a secret gist in <b>your own</b> GitHub account; nothing goes anywhere else.</p>
    <div class="sync-box" id="syncStatus">${syncStatusHTML()}</div>
    ${on ? `<div class="acts"><button class="btn primary" id="syNow">${icon('sync')} Sync now</button><button class="btn ghost" id="syOff">Disconnect this device</button></div>
      ${SY.err && /token/.test(SY.err) ? `<label class="field"><span>New token</span><input class="input" id="syTok" type="password" autocomplete="off" placeholder="ghp_…" spellcheck="false"></label><div class="acts"><button class="btn primary" id="syGo">Use new token</button></div>` : ''}`
    : `<ol class="steps">
        <li>Open <a href="${TOKEN_URL}" target="_blank" rel="noopener">this GitHub page</a> and sign in if asked.</li>
        <li>Pick an <b>Expiration</b> (“No expiration” is easiest). Leave only the <b>gist</b> box ticked, then tap <b>Generate token</b> at the bottom.</li>
        <li>Copy the token (it starts with <code>ghp_</code>) and paste it here.</li>
      </ol>
      <label class="field"><span>GitHub token</span><input class="input" id="syTok" type="password" autocomplete="off" placeholder="ghp_…" spellcheck="false"></label>
      <div class="acts"><button class="btn primary" id="syGo">${icon('sync')} Turn on sync</button></div>
      <p class="mute small">On your other device, open Settings → Sync and paste the same token (or make a second one the same way). Keep the token private: it can read and write your gists.</p>`}
    <p class="mute small">Book files (PDFs, EPUBs…) are too big to sync. Their bookmarks and progress sync, and you attach the file once on each device.</p>`, s => {
    const go = $('#syGo', s); if (go) go.onclick = () => connectSync($('#syTok', s).value.trim(), go);
    const now = $('#syNow', s); if (now) now.onclick = async () => { now.disabled = true; $('#syncStatus', s).innerHTML = syncStatusHTML().replace(/synced [^·<]*/, 'syncing…'); await syncNow({ report: true }); now.disabled = false; };
    const off = $('#syOff', s); if (off) off.onclick = async () => {
      if (!await confirmSheet('Turn off sync on this device?', 'Your data stays on this device and in your GitHub gist. Other devices keep syncing.', 'Turn off')) return;
      delete SY.cfg.token; delete SY.cfg.gistId; SY.cfg.base = {}; SY.err = ''; await saveSyncCfg(); toast('Sync turned off on this device');
    };
  });
}
async function connectSync(token, btn) {
  if (!/^(gh[pousr]_|github_pat_)[A-Za-z0-9_]{20,}$/.test(token)) { toast('That doesn’t look like a GitHub token. It starts with ghp_'); return; }
  if (btn) { btn.disabled = true; btn.textContent = 'Connecting…'; }
  try {
    const me = await gh('/user', {}, token);
    let gist = null;
    for (let page = 1; page <= 5 && !gist; page++) {
      const list = await gh(`/gists?per_page=100&page=${page}`, {}, token);
      gist = list.find(g => g.files && g.files[SYNC_FILE]);
      if (list.length < 100) break;
    }
    if (!gist) gist = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'Chess Shelf sync data (used by the Chess Shelf app)', public: false, files: { [SYNC_FILE]: { content: JSON.stringify({ app: 'chess-shelf-sync', v: 1, books: [], games: [], tasks: [], settings: {}, activity: {}, devices: {} }) } } }) }, token);
    const same = SY.cfg && SY.cfg.gistId === gist.id;
    SY.cfg = Object.assign({ dev: uid(), devName: devName() }, SY.cfg || {}, { token, gistId: gist.id, login: me.login });
    if (!same) SY.cfg.base = {};
    await saveSyncCfg();
    closeSheet();
    toast('Connected. Syncing…');
    const ok = await syncNow({ quiet: true });
    toast(ok ? 'Sync is on. Your progress is saved to GitHub.' : SY.err);
  } catch (e) {
    toast(e.status === 401 ? 'GitHub didn’t accept that token. Check you copied all of it.' : e.status === 403 ? 'That token is missing the “gist” permission.' : 'Couldn’t reach GitHub. Sync works in the installed app or in Chrome, not inside Claude’s preview.');
    if (btn) { btn.disabled = false; btn.textContent = 'Turn on sync'; }
  }
}
/* ---------------- ACCOUNT: log in with email and password (Supabase) ----------------
   Optional: everything works without it. Each account has one private row (table shelves) that only it can read or
   change; the database checks that, so the key below is a public one and safe to ship. No library, just fetch. */
const SB = { url: 'https://lmqssircykhmgxprocrg.supabase.co', key: 'sb_publishable_8YiON7UoGSmEv5BN5uFqAw_xwmtXBm5', home: 'https://joeybats78.github.io/chess-shelf/' };
const AC = { mode: 'in', email: '', link: null, sent: '' };
const saveAcct = () => DB.put('kv', SY.acct, 'acct');
async function acFetch(path, o = {}) { // o: method, body, token, headers
  let r;
  try {
    r = await fetch(SB.url + path, { method: o.method || (o.body ? 'POST' : 'GET'), cache: 'no-store', body: o.body ? (typeof o.body === 'string' ? o.body : JSON.stringify(o.body)) : undefined,
      headers: Object.assign({ apikey: SB.key }, o.body ? { 'Content-Type': 'application/json' } : {}, o.token ? { Authorization: 'Bearer ' + o.token } : {}, o.headers) });
  } catch (x) { throw Object.assign(new Error('offline'), { ac: true, code: 'offline' }); }
  let d = null; try { d = await r.json(); } catch (x) { /* no body */ }
  if (!r.ok) throw Object.assign(new Error('Account ' + r.status), { ac: true, status: r.status, code: (d && (d.error_code || (typeof d.code === 'string' && d.code) || d.error)) || '', msg: (d && (d.msg || d.message || d.error_description)) || '' });
  return d;
}
function acErr(e) {
  const k = e.code || '';
  if (k === 'offline') return navigator.onLine === false ? 'You’re offline. Everything is saved here and will sync when you’re back online.' : 'Couldn’t reach your account. Everything is still saved on this device.';
  if (k === 'invalid_credentials' || k === 'invalid_grant') return 'That email and password don’t match.';
  if (k === 'email_not_confirmed') return 'Confirm your email first: open the link we sent you, then log in.';
  if (k === 'user_already_exists' || k === 'email_exists') return 'There is already an account with that email. Log in instead.';
  if (k === 'weak_password') return 'That password is too easy to guess. Try a longer one.';
  if (k === 'same_password') return 'That is already your password. Choose a new one.';
  if (k === 'email_address_not_authorized') return 'Email can’t be sent to that address yet. New accounts aren’t open to everyone.';
  if (k === 'email_address_invalid' || k === 'validation_failed') return 'Check that email address.';
  if (k === 'signup_disabled') return 'New accounts are closed right now.';
  if (k === 'over_email_send_rate_limit') return 'Too many emails were sent. Wait an hour, then try again.';
  if (e.status === 429) return 'Too many tries. Wait a minute, then try again.';
  if (k === 'login') return 'You were logged out. Log in again to keep syncing.';
  if (k === '23514') return 'Your shelf is too big to save to your account. Delete some old games to make room.';
  return 'Something went wrong with your account. Everything is still saved on this device.';
}
const acSess = d => ({ at: d.access_token, rt: d.refresh_token, exp: Date.now() + (d.expires_in || 3600) * 1000, uid: d.user.id, email: d.user.email });
// a fresh pass for the next request. Tabs share one login, so only one renews it at a time
async function acToken(force) {
  if (!force && SY.acct.exp - Date.now() > 60000) return SY.acct.at;
  const had = SY.acct.at, renew = async () => {
    const now = await DB.get('kv', 'acct').catch(() => null); if (now && now.rt) SY.acct = now;
    if (SY.acct.at !== had && SY.acct.exp - Date.now() > 60000) return;
    try { SY.acct = acSess(await acFetch('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: SY.acct.rt } })); }
    catch (e) {
      if (e.status === 400 || e.status === 401 || e.status === 403) { SY.acct = { email: SY.acct.email, uid: SY.acct.uid, gone: true }; await saveAcct(); e.code = 'login'; if (S.route === 'account' || S.route === 'settings') rerender(); }
      throw e;
    }
    await saveAcct();
  };
  await (navigator.locks ? navigator.locks.request('chess-shelf-acct', renew) : renew());
  return SY.acct.at;
}
async function acApi(path, o = {}) {
  try { return await acFetch(path, Object.assign({ token: await acToken() }, o)); }
  catch (e) { if (e.status !== 401 || e.code === 'login') throw e; return acFetch(path, Object.assign({}, o, { token: await acToken(true) })); }
}
const acRow = () => '/rest/v1/shelves?user_id=eq.' + SY.acct.uid;
async function acRev() { const d = await acApi(acRow() + '&select=rev'); return d[0] ? d[0].rev : 0; }
async function acRead() {
  const d = await acApi(acRow() + '&select=rev,doc'); SY.rev = d[0] ? d[0].rev : 0;
  return d[0] && d[0].doc && d[0].doc.app === 'chess-shelf-sync' ? d[0].doc : null;
}
async function acWrite(doc) { // only over the copy that was just read
  const body = JSON.stringify({ doc }, (k, v) => typeof v === 'string' && /[\0\ud800-\udfff]/.test(v) ? v.replace(/[\0\p{Surrogate}]/gu, '') : v), headers = { Prefer: 'return=representation' };
  let d;
  try { d = SY.rev ? await acApi(acRow() + '&rev=eq.' + SY.rev + '&select=rev', { method: 'PATCH', body, headers }) : await acApi('/rest/v1/shelves?select=rev', { method: 'POST', body, headers }); }
  catch (e) { if (e.status === 409) e.clash = true; throw e; }
  if (!d[0]) throw Object.assign(new Error('clash'), { ac: true, clash: true });
  SY.rev = d[0].rev;
}
async function acEnter(sess) { // logged in: this device's shelf and the account's become one
  const c = SY.cfg;
  if (c.uid && c.uid !== sess.uid && !await confirmSheet('Combine the shelves?', 'This device has the shelf of another account. If you go on, its books, games and progress are added to ' + sess.email + '.', 'Combine')) { acFetch('/auth/v1/logout?scope=local', { method: 'POST', token: sess.at }).catch(() => {}); return false; }
  if (gistOn()) { if (SY.busy) await SY.busy; await syncNow({ quiet: true }); delete c.token; delete c.gistId; c.base = {}; } // the last from GitHub, then the account takes over
  if (c.uid !== sess.uid) { c.base = {}; c.rev = 0; c.devices = {}; }
  c.uid = sess.uid; delete c.upl; await saveSyncCfg();
  SY.acct = sess; SY.err = ''; SY.clash = 0; await saveAcct();
  return true;
}
async function acLogout() {
  if (!await confirmSheet('Log out on this device?', 'Your shelf stays on this device and in your account. It stops syncing here until you log in again.', 'Log out')) return;
  if (SY.busy) await SY.busy; await syncNow({ quiet: true });
  const a = SY.acct; if (a.rt) acToken().then(t => acFetch('/auth/v1/logout?scope=local', { method: 'POST', token: t })).catch(() => {});
  AC.mode = 'in'; AC.email = a.email; SY.acct = null; SY.err = ''; clearTimeout(SY.t); await saveAcct(); rerender(); toast('Logged out');
}
/* The links in emails come back to the app with a one-time pass in the address. It is only used to set a new password,
   never to log in, so a link someone else sends can't put your shelf in their account. */
function acLink() {
  const h = location.hash.slice(1); if (!/(^|&)(access_token|error_description|error_code)=/.test(h)) return;
  const q = new URLSearchParams(h), t = q.get('access_token');
  try { history.replaceState(history.state, '', location.pathname + location.search + '#account'); } catch (e) { location.hash = '#account'; }
  if (t && q.get('type') === 'recovery') { AC.mode = 'new'; AC.link = t; }
  else { AC.mode = 'in'; AC.note = t ? 'Your email is confirmed. Log in to finish.' : 'That link has expired or was already used. If you were confirming your email, try logging in.'; if (t) acFetch('/auth/v1/logout?scope=local', { method: 'POST', token: t }).catch(() => {}); }
}
function renderAccount() {
  const v = $('#view'), typed = $('#acForm') && $('#acForm').contains(document.activeElement); if (typed && !AC.redraw) return; // never redraw under your typing
  AC.redraw = false;
  const go = m => { AC.email = $('#acEmail') ? $('#acEmail').value.trim() : AC.email; AC.mode = m; AC.note = ''; AC.redraw = true; renderAccount(); paintIcons(v); };
  if (acOn() && AC.mode !== 'new') {
    v.innerHTML = `${backHead('settings', 'Account settings', 'Your account')}<div class="mo one">
      <section class="mo-g"><div class="card ac-me"><span class="ac-ci">${icon('user')}</span><div class="grow"><b class="ac-em">${esc(SY.acct.email)}</b><div class="small" id="setSyncSt">${syncStatusHTML()}</div></div></div></section>
      <div class="acts ac-acts"><button class="btn primary" id="acSync">${icon('sync')} Sync now</button></div>
      ${moGroup('Manage', moRow('acPass', 'lock', '#7fb8f0', 'Change password', 'You stay logged in here') + moRow('acOut', 'back', '#9a958d', 'Log out', 'Your shelf stays on this device') + moRow('acDel', 'trash', '#e0685c', 'Delete account', 'Removes your shelf from your account'))}
      <p class="mute small">Books, progress, games, notes, points and your look sync by themselves. Book files are too big to sync: add each file once per device.</p></div>`;
    $('#acSync').onclick = async e => { const b = e.currentTarget; b.disabled = true; await syncNow({ report: true }); b.disabled = false; };
    $('#acPass').onclick = acPassSheet; $('#acOut').onclick = acLogout; $('#acDel').onclick = acDeleteSheet;
    return;
  }
  if (acGone() && !AC.email) AC.email = SY.acct.email;
  const m = AC.mode, pw = (l, ac) => `<div class="field"><label for="acPw">${l}</label><span class="ac-pw"><input class="input" id="acPw" type="password" autocomplete="${ac}" required ${m === 'in' ? '' : 'minlength="8"'}><button type="button" class="ac-show" id="acShow" aria-pressed="false">Show</button></span></div>`,
    em = `<label class="field"><span>Email</span><input class="input" id="acEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" required value="${esc(AC.email)}"></label>`;
  const T = { in: ['Log in', 'Pick up your shelf on any device'], up: ['Create your account', 'One shelf on all your devices'], forgot: ['Reset your password', 'We’ll email you a link'], new: ['Choose a new password', ''], sent: ['Check your email', ''] }[m];
  v.innerHTML = `${backHead('settings', 'Account settings', T[0], T[1])}<div class="mo one"><form class="card ac-form" id="acForm">
    ${m === 'in' || m === 'up' ? `<div class="seg ac-seg" role="tablist"><button type="button" role="tab" aria-selected="${m === 'in'}" class="${m === 'in' ? 'on' : ''}" data-ac="in">Log in</button><button type="button" role="tab" aria-selected="${m === 'up'}" class="${m === 'up' ? 'on' : ''}" data-ac="up">Create account</button></div>` : ''}
    ${AC.note ? `<p class="ac-note">${esc(AC.note)}</p>` : ''}
    ${m === 'sent' ? `<p>We sent a link to <b>${esc(AC.email)}</b>. ${AC.sent === 'up' ? 'Open it to confirm your email, then come back here and log in.' : 'Open it to choose a new password.'}</p><p class="mute small">Nothing after a few minutes? Look in your spam folder.</p><button type="button" class="btn primary" data-ac="in">Go to log in</button>`
    : m === 'new' ? `${pw('New password', 'new-password')}<p class="mute small ac-hint">At least 8 characters.</p>`
    : em + (m === 'forgot' ? '' : pw('Password', m === 'in' ? 'current-password' : 'new-password')) + (m === 'up' ? '<p class="mute small ac-hint">At least 8 characters.</p>' : '')}
    <p class="ac-err" id="acErr" role="alert" hidden></p>
    ${m === 'sent' ? '' : `<button class="btn primary" id="acGo">${{ in: 'Log in', up: 'Create account', forgot: 'Send the link', new: 'Save password' }[m]}</button>`}
    ${m === 'in' ? '<button type="button" class="linkish" data-ac="forgot">Forgot password?</button>' : m === 'forgot' || m === 'new' ? '<button type="button" class="linkish" data-ac="in">Back to log in</button>' : ''}
  </form><p class="mute small">${m === 'in' || m === 'up' ? 'An account is optional: Chess Shelf works without one, and offline. What’s already on this device is kept and added to your account.' : ''}</p></div>`;
  $$('[data-ac]', v).forEach(b => b.onclick = () => { if (AC.mode === 'new') AC.link = null; go(b.dataset.ac); });
  const sh = $('#acShow'); if (sh) sh.onclick = () => { const i = $('#acPw'), on = i.type === 'password'; i.type = on ? 'text' : 'password'; sh.textContent = on ? 'Hide' : 'Show'; sh.setAttribute('aria-pressed', String(on)); };
  $('#acForm').onsubmit = async e => {
    e.preventDefault(); const b = $('#acGo'), er = $('#acErr'); if (!b || b.disabled) return;
    const email = $('#acEmail') ? $('#acEmail').value.trim() : '', password = $('#acPw') ? $('#acPw').value : '', l = b.textContent, back = '?redirect_to=' + encodeURIComponent(SB.home);
    AC.email = email || AC.email; b.disabled = true; b.textContent = 'One moment…'; er.hidden = true;
    const next = (m, note = '') => { go(m); AC.note = note; AC.redraw = true; renderAccount(); paintIcons(v); };
    try {
      if (m === 'forgot') { await acFetch('/auth/v1/recover' + back, { body: { email } }); AC.sent = 'forgot'; next('sent'); return; }
      if (m === 'new') { await acFetch('/auth/v1/user', { method: 'PUT', token: AC.link, body: { password } }); acFetch('/auth/v1/logout?scope=local', { method: 'POST', token: AC.link }).catch(() => {}); AC.link = null; next('in', 'Your new password is saved. Log in with it.'); return; }
      const d = await acFetch(m === 'up' ? '/auth/v1/signup' + back : '/auth/v1/token?grant_type=password', { body: { email, password } });
      if (!d.access_token) {
        const u = d.user || d; if (u.identities && !u.identities.length) throw { ac: true, code: 'user_already_exists' };
        AC.sent = 'up'; next('sent'); return;
      }
      if (!await acEnter(acSess(d))) { b.disabled = false; b.textContent = l; return; }
      AC.redraw = true; AC.note = ''; AC.mode = 'in'; if (S.route === 'account') { renderAccount(); paintIcons(v); }
      const ok = await syncNow({ quiet: true }); toast(ok ? 'You’re logged in. Your shelf is up to date.' : SY.err || 'You’re logged in');
    } catch (x) {
      er.textContent = m === 'new' && (x.status === 401 || x.status === 403) ? 'That link has expired. Go back and ask for a new one.' : acErr(x); er.hidden = false; b.disabled = false; b.textContent = l;
    }
  };
}
// both ask for the current password first
function acPwSheet(title, html, ok, danger, run) {
  openSheet(`<h3>${title}</h3><form id="apForm">${html}<label class="field"><span>Current password</span><input class="input" id="apOld" type="password" autocomplete="current-password" required></label><p class="ac-err" id="apErr" role="alert" hidden></p><div class="acts"><button type="button" class="btn ghost" id="apNo">Cancel</button><button class="btn ${danger ? 'danger' : 'primary'}" id="apGo">${ok}</button></div></form>`, s => {
    $('#apNo', s).onclick = closeSheet;
    $('#apForm', s).onsubmit = async e => {
      e.preventDefault(); const b = $('#apGo', s), er = $('#apErr', s); b.disabled = true; er.hidden = true;
      try { const t = await acFetch('/auth/v1/token?grant_type=password', { body: { email: SY.acct.email, password: $('#apOld', s).value } }); await run(acSess(t), s); }
      catch (x) { er.textContent = x.code === 'invalid_credentials' ? 'That isn’t your current password.' : acErr(x); er.hidden = false; b.disabled = false; }
    };
  });
}
function acPassSheet() {
  acPwSheet('Change password', `<input type="email" autocomplete="username" value="${esc(SY.acct.email)}" hidden><label class="field"><span>New password</span><input class="input" id="apNew" type="password" autocomplete="new-password" minlength="8" required></label><p class="mute small ac-hint">At least 8 characters.</p>`, 'Save password', false, async (sess, s) => {
    await acFetch('/auth/v1/user', { method: 'PUT', token: sess.at, body: { password: $('#apNew', s).value } });
    SY.acct = sess; await saveAcct(); closeSheet(); toast('Password changed');
  });
}
function acDeleteSheet() {
  acPwSheet('Delete your account?', '<p class="mute">Your login and the shelf saved in your account are deleted for good. The shelf on this device stays, and stops syncing.</p>', 'Delete account', true, async sess => {
    if (SY.busy) await SY.busy; clearTimeout(SY.t);
    await acFetch('/rest/v1/rpc/delete_my_account', { method: 'POST', token: sess.at, body: '{}' });
    SY.acct = null; SY.err = ''; AC.email = ''; AC.mode = 'in'; const c = SY.cfg; delete c.uid; delete c.rev; delete c.upl; c.base = {}; c.devices = {};
    await saveAcct(); await saveSyncCfg(); closeSheet(); AC.redraw = true; rerender(); toast('Account deleted');
  });
}

async function bootSync() {
  try { SY.cfg = (await DB.get('kv', 'sync')) || null; } catch (e) { SY.cfg = null; }
  if (!SY.cfg) { SY.cfg = { dev: uid(), devName: devName() }; saveSyncCfg(); }
  try { SY.acct = (await DB.get('kv', 'acct')) || null; } catch (e) { SY.acct = null; }
  if (S.route === 'account' || S.route === 'settings') rerender();
  // any saved change schedules a sync
  for (const fn of ['put', 'del']) {
    const orig = DB[fn].bind(DB);
    DB[fn] = async (store, ...a) => { const r = await orig(store, ...a); if (store !== 'files' && !(store === 'kv' && (a[a.length - 1] === 'sync' || a[a.length - 1] === 'acct')) && !SY.quiet) scheduleSync(); return r; };
  }
  document.addEventListener('visibilitychange', () => {
    if (!syncOn()) return;
    if (document.hidden) { if (SY.dirty) syncNow({ quiet: true }); }
    else if (Date.now() - (SY.cfg.last || 0) > 30000) syncNow({ quiet: true });
  });
  addEventListener('online', () => { if (syncOn()) syncNow({ quiet: true }); });
  setInterval(() => { if (syncOn() && !document.hidden) syncNow({ quiet: true }); }, 5 * 60 * 1000);
  if (syncOn()) syncNow({ quiet: true });
}

/* ---------------- OPENING TRAINER ----------------
   Courses built from Lichess game statistics (openings/*.json), drilled on the puzzle screen. */
const OPENINGS = [
  { id: 'viennag', name: 'Vienna Gambit', side: 'w', moves: '1.e4 e5 2.Nc3', file: 'openings/vienna-gambit.json', color: '#5fa8a0' },
  { id: 'london', name: 'London System', side: 'w', moves: '1.d4 and 2.Bf4', file: 'openings/london.json', color: '#7fb8f0' },
  { id: 'hillbilly', name: 'Hillbilly Attack', side: 'w', moves: '1.e4 c6 2.Bc4', file: 'openings/hillbilly.json', color: '#f2a541' },
  { id: 'english', name: 'English Opening', side: 'w', moves: '1.c4', file: 'openings/english.json', color: '#6f9be8' },
  { id: 'scandi', name: 'Scandinavian Defense', side: 'b', moves: '1.e4 d5', file: 'openings/scandinavian.json', color: '#f07a6a' },
  { id: 'caro', name: 'Caro-Kann Defense', side: 'b', moves: '1.e4 c6', file: 'openings/caro.json', color: '#d99bea' },
  { id: 'modern', name: 'Modern Defense', side: 'b', moves: '1…g6 against anything', file: 'openings/modern.json', color: '#81b64c' },
  { id: 'french', name: 'French Defense', side: 'b', moves: '1.e4 e6', file: 'openings/french.json', color: '#6f9be8' },
  { id: 'dutch', name: 'Dutch Defense', side: 'b', moves: '1.d4 f5, also against 1.c4 and 1.Nf3', first: true, file: 'openings/dutch.json', color: '#e8913a' },
  { id: 'antilondon', name: 'Anti-London', side: 'b', moves: '1.d4 Nf6 2.Bf4 c5', file: 'openings/antilondon.json', color: '#b8a042' },
  { id: 'kid', name: 'King’s Indian Defense', side: 'b', moves: '1.d4 Nf6 2.c4 d6, also against 1.Nf3 and 1.c4', first: true, file: 'openings/kid.json', color: '#8f7be8' }
  // more openings: add an entry and a JSON file built with the same script
];
const ODB = {}; // id -> course data, loaded on demand

/* chess.com rapid -> Lichess (approximate; the two sites use different rating pools) */
const CC2LI = [[0, 1000], [400, 1150], [600, 1260], [800, 1380], [1000, 1500], [1200, 1630], [1400, 1760], [1600, 1890], [1800, 2010], [2000, 2130], [2200, 2250], [2500, 2430], [3000, 2800]];
function lerpTab(t, x, a, b) {
  if (x <= t[0][a]) return t[0][b];
  for (let i = 1; i < t.length; i++) if (x <= t[i][a]) { const p = t[i - 1], q = t[i]; return p[b] + (x - p[a]) * (q[b] - p[b]) / (q[a] - p[a]); }
  return t[t.length - 1][b];
}
const ccToLi = r => Math.round(lerpTab(CC2LI, r, 0, 1));
const liToCc = r => Math.round(lerpTab(CC2LI, r, 1, 0) / 50) * 50;
function opMyCc() { const st = S.settings; if (st.rating != null && st.rating !== '') return +st.rating; const rr = rankRange(st.band); return rr[0] + 50; }

function opS() {
  const st = S.settings;
  if (!st.op || typeof st.op !== 'object') st.op = {};
  const o = st.op;
  if (!o.l || typeof o.l !== 'object') o.l = {};
  return o;
}
async function opLoad(id) {
  if (ODB[id]) return ODB[id];
  const meta = OPENINGS.find(o => o.id === id);
  const r = await fetch(meta.file); if (!r.ok) throw new Error('HTTP ' + r.status);
  const d = await r.json();
  return (ODB[id] = opIndex(d, meta));
}
// derive parents, paths, lines, chapters and studies from the tree
function opIndex(d, meta) {
  const side = d.side || meta.side, rp = d.root ? d.root.split(' ') : [];
  const mineIdx = j => (j % 2 === 0) === (side === 'w'); // is move number j (from 0) yours?
  // every course starts at move 1: the course's opening moves become a single chain in front of the tree
  let tree = d.tree;
  for (let j = rp.length - 1; j >= 0; j--) tree = [{ m: rp[j], n: d.rootN, s: d.rootN.map(() => null), e: d.rootE ? d.rootE[j] : null, pre: true, c: tree }];
  const root = { m: null, n: d.rootN, c: tree, path: [], par: null, mine: false };
  const lines = [], own = d.chapters.some(c => c.studies); // own: chapters taken from a written study, with its lines and text
  (function walk(nd) {
    for (const ch of nd.c) { ch.par = nd; ch.path = nd.path.concat(ch.m); ch.mine = mineIdx(ch.path.length - 1); walk(ch); }
    if (!own && !nd.c.length && nd !== root) {
      let end = nd; if (!end.mine && end.par !== root) end = end.par; // lines end on your move
      if (end.mine && !lines.some(l => l.end === end)) lines.push({ end, path: end.path });
    }
  })(root);
  const C = { d, meta, side, mineIdx, root, pre: rp, lines, byKey: new Map(), opp: side === 'w' ? 'Black' : 'White' };
  if (own) {
    C.chapters = d.chapters.map((ch, i) => ({ i, t: ch.t, desc: ch.desc, ps: [rp], own: true, boards: ch.boards, studies: (ch.studies || []).map((st, j) => ({ id: `${d.id}:s${i}-${j}`, t: st.t, intro: st.intro || '', kind: 'study', main: true, lines: [] })) }));
    d.chapters.forEach(ch => (ch.boards || []).forEach(b => fgTree(b.root)));
    d.chapters.forEach((ch, i) => (ch.studies || []).forEach((st, j) => st.lines.forEach(x => {
      const path = x.m.split(' '), key = path.join(' '), study = C.chapters[i].studies[j];
      const l = { path, key, id: d.id + ':' + hashN(key).toString(36), name: x.t, text: x.c, gl: x.g, ar: x.ar, intro: study.lines.length && !x.i ? '' : study.intro, end: opNodeAt(C, path), ch: C.chapters[i], cp: rp, main: true };
      C.byKey.set(l.id, l); lines.push(l); study.lines.push(l);
    })));
    C.allPs = [rp];
    return C;
  }
  lines.forEach(l => { l.key = l.path.join(' '); l.id = d.id + ':' + hashN(l.key).toString(36); C.byKey.set(l.id, l); l.name = opName(C, l.path); });
  // chapters: each has one or more starting move orders; a line goes to the longest one it follows
  C.chapters = d.chapters.map(([t, p, desc], i) => ({ i, t, ps: (Array.isArray(p) ? p : [p]).map(x => x ? x.split(' ') : []), desc, studies: [] }));
  const follows = (path, p) => p.length <= path.length && p.every((m, j) => path[j] === m);
  for (const l of lines) {
    let best = null;
    for (const ch of C.chapters) for (const p of ch.ps) if (follows(l.path, p) && (!best || p.length > best.p.length)) best = { ch, p };
    if (best) { l.ch = best.ch; l.cp = best.p; }
  }
  const rank = { main: 0, var: 1, side: 2 };
  for (const ch of C.chapters) {
    const ls = lines.filter(l => l.ch === ch); if (!ls.length) continue;
    const groups = new Map(), mains = new Map();
    for (const l of ls) {
      const P = l.cp, pk = P.join(' ');
      if (!mains.has(pk)) { // main path from this start: the opponent's most played reply, your move
        let nd = opNodeAt(C, P); const main = P.slice();
        while (nd && nd.c.length) { const nx = nd.c[0].mine ? nd.c[0] : nd.c.reduce((a, b) => tot(b) > tot(a) ? b : a); main.push(nx.m); nd = nx; }
        mains.set(pk, main);
      }
      const main = mains.get(pk);
      let k = P.length; while (k < l.path.length && l.path[k] === main[k]) k++;
      let bi = 0; for (let j = P.length; j < k; j++) if (!mineIdx(j)) bi++; // opponent moves before the branch
      // their first choice makes a sideline; a branch one move later is a main-line variation; later ones stay in the main line
      const kind = k >= l.path.length || bi >= 2 ? 'main' : bi === 1 ? 'var' : 'side';
      const gk = kind === 'main' ? 'main|' + pk : l.path.slice(0, k + 1).join(' ');
      if (!groups.has(gk)) groups.set(gk, { key: gk, kind, main: kind !== 'side', at: kind === 'main' ? null : l.path.slice(0, k + 1), P, mainPath: main, lines: [] });
      groups.get(gk).lines.push(l);
      l.main = l.path.every((m, j) => j < P.length || mineIdx(j) || (() => { const n = opNodeAt(C, l.path.slice(0, j + 1)); return n && n.par && (n.par.c[0] === n || share(n) >= .25); })());
    }
    ch.studies = [...groups.values()].sort((a, b) => (rank[a.kind] - rank[b.kind]) || (opLike(C, b.lines[0].path) - opLike(C, a.lines[0].path)));
    ch.studies.forEach(st => {
      st.lines.sort((a, b) => opLike(C, b.path) - opLike(C, a.path));
      const mv = st.at ? `${opMoveNo(st.at.length - 1)}${st.at[st.at.length - 1]}` : '', f = Math.max(0, st.P.length - 1);
      st.t = st.kind === 'main' ? `Main line: ${opMoves(st.mainPath.slice(f, f + 4), f)}` : st.kind === 'var' ? `Main line, then ${mv}` : `${C.opp} plays ${mv}`;
      st.id = d.id + ':' + hashN(ch.i + '|' + st.key).toString(36);
    });
  }
  C.chapters = C.chapters.filter(c => c.studies.length);
  C.allPs = C.chapters.flatMap(c => c.ps);
  return C;
}
const tot = n => n.n.reduce((a, b) => a + b, 0);
const share = n => n.par ? tot(n) / Math.max(1, tot(n.par)) : 1;
function opNodeAt(C, path) {
  const r = C.root.path; if (path.length < r.length || !r.every((m, i) => path[i] === m)) return null;
  let nd = C.root;
  for (let i = r.length; i < path.length; i++) { nd = nd.c.find(c => c.m === path[i]); if (!nd) return null; }
  return nd;
}
const opNote = (C, path) => { const k = path.join(' '), n = (C.d.notes || []).find(x => x[0] === k); return n ? n[1] : ''; };
const opMoveNo = i => `${Math.floor(i / 2) + 1}${i % 2 ? '…' : '.'}`;
function opMoves(path, from = 0) { return path.map((m, i) => { const j = from + i; return (j % 2 === 0 ? `${j / 2 + 1}.` : i === 0 ? `${Math.floor(j / 2) + 1}…` : '') + m; }).join(' '); }
// the study's own words on the move that ends this path, when the course has them
function opText(C, path) { const n = path.length; for (const l of C.lines) if (l.text && l.text[n - 1] && path.every((m, i) => l.path[i] === m)) return l.text[n - 1]; return ''; }
const opTextHTML = t => esc(t).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
// the text for where you are in a line: the study's introduction first, then your last move and the reply to it
function opTextBox(l, i, mineIdx, first = 0) {
  if (!l || !l.text) return '';
  const js = []; for (let j = i - 1; j >= 0 && j >= i - 2; j--) { js.unshift(j); if (mineIdx(j)) break; }
  const gl = l.gl || {}, rows = js.filter(j => l.text[j] || gl[j]).map(j => `<div class="op-tx"><b>${opMoveNo(j)}${esc(l.path[j])}${gl[j] || ''}</b>${l.text[j] ? `<p>${opTextHTML(l.text[j])}</p>` : ''}</div>`);
  // the introduction stays until you make your first move (in Black courses White has moved by then)
  let own = false; for (let j = first; j < i; j++) if (mineIdx(j)) own = true;
  if (!own && l.intro) rows.unshift(`<div class="op-tx"><p>${opTextHTML(l.intro)}</p></div>`);
  return rows.length ? `<div class="op-info op-text" aria-live="polite">${rows.join('')}</div>` : '';
}
function opName(C, path) {
  let best = null;
  for (const [p, name] of C.d.names) { const t = p.split(' '); if (t.length <= path.length && t.every((m, i) => path[i] === m) && (!best || t.length > best[0])) best = [t.length, name]; }
  return best ? best[1] : C.d.name;
}
/* rating bands: the data is grouped by Lichess rating; you see chess.com numbers */
function opBand(C) {
  const o = opS(); if (o.band != null && o.band >= 0 && o.band < C.d.bands.length) return o.band;
  const li = ccToLi(opMyCc()); let b = 0; C.d.bands.forEach((lo, i) => { if (li >= lo) b = i; }); return b;
}
function opBandLabel(C, b) {
  const lo = C.d.bands[b], hi = C.d.bands[b + 1];
  const cl = lo ? liToCc(lo) : 0, ch = hi ? liToCc(hi) : null;
  return ch == null ? `${cl}+` : lo ? `${cl}–${ch}` : `under ${ch}`;
}
const opKnown = nd => !nd.par || nd.par.c.some(c => tot(c) > 0); // were games counted at this branch?
const opAllKnown = (C, path) => { for (let nd = opNodeAt(C, path); nd; nd = nd.par) if (!nd.mine && !opKnown(nd)) return false; return true; };
// how often a line comes up, or nothing when part of it was never counted
const opRate = (C, ls) => ls.every(l => opAllKnown(C, l.path)) ? `${opPct(ls.reduce((a, l) => a + opLike(C, l.path), 0))} at your rating` : '';
// how often Black's replies lead to this position, at a rating band (falls back to all games when thin)
function opProb(nd, b) {
  const p = nd.par; if (!p) return 1;
  if (!opKnown(nd)) return 1 / p.c.length; // no games counted here: every reply is as likely
  const pn = p.n[b], cn = nd.n[b];
  return pn >= 12 ? cn / pn : tot(nd) / Math.max(1, tot(p));
}
function opLike(C, path, b = opBand(C)) {
  let nd = C.root, pr = 1;
  for (let i = C.root.path.length; i < path.length; i++) { nd = nd.c.find(c => c.m === path[i]); if (!nd) return 0; if (!nd.mine) pr *= opProb(nd, b); }
  return pr;
}
const opPct = p => p >= .095 ? Math.round(p * 100) + '%' : p >= .0095 ? (Math.round(p * 1000) / 10) + '%' : p > 0 ? '<1%' : '0%';
const opEval = cp => cp == null ? '–' : cp >= 9000 ? 'mate' : cp <= -9000 ? 'mated' : (cp > 0 ? '+' : cp < 0 ? '−' : '') + (Math.abs(cp) / 100).toFixed(1);

/* line progress: learned once, then spaced reviews; misses come back the next day */
const OP_DAYS = [1, 3, 7, 14, 30];
function opRec(id) { return opS().l[id] || null; }
function opResult(l, ok) {
  const o = opS(), r = o.l[l.id] || { lv: 0, n: 0, ok: 0 }, now = Date.now();
  r.n++; if (ok) r.ok++;
  r.ld = r.ld || now;
  if (ok) { r.lv = Math.min(OP_DAYS.length - 1, (r.due && r.due > now ? r.lv : r.lv + (r.due ? 1 : 0))); r.due = now + OP_DAYS[r.lv] * DAY; }
  else { r.lv = 0; r.due = now + DAY; r.miss = now; }
  r.at = now; o.l[l.id] = r; saveSettings();
}
function opLearned(l) { const r = opRec(l.id); if (!r) { opS().l[l.id] = { lv: 0, n: 0, ok: 0, ld: Date.now(), due: Date.now() + DAY, at: Date.now() }; saveSettings(); } }
const opDue = C => C.lines.filter(l => { const r = opRec(l.id); return r && r.due <= Date.now(); });
const opSeen = l => !!opRec(l.id); // learned: played through once
const opClean = r => !!r && r.n > 0 && r.miss !== r.at; // the last drill of this line had no slip
const opDone = l => opClean(opRec(l.id)); // a line, and with it a study, chapter and course, is complete only once drilled perfectly
function opDueCount(id) { const l = opS().l, now = Date.now(); return Object.keys(l).filter(k => k.startsWith(id + ':') && l[k].due <= now).length; }
function opRowSub(o) {
  const C = ODB[o.id], l = opS().l, ks = Object.keys(l).filter(k => k.startsWith(o.id + ':')), n = ks.length, dn = C ? C.lines.filter(opDone).length : ks.filter(k => opClean(l[k])).length;
  return C ? (n ? `${dn} of ${C.lines.length} lines complete · your games` : `${o.moves} · main lines, sidelines and your games`) : (n ? `${n} line${n > 1 ? 's' : ''} learned · ${dn} complete` : `${o.moves} · main lines, sidelines and your games`);
}

/* ---------- the course library: every opening is a book cover, famous games have their own shelf ---------- */
const OP_ART = { viennag: ['p', '#7d2a22'], london: ['b', '#1f4a6b'], hillbilly: ['n', '#3f5f2a'], english: ['q', '#5b2f66'], scandi: ['q', '#8a4a17'], caro: ['p', '#22554f'], modern: ['b', '#3f5f2a'], french: ['k', '#27416f'], dutch: ['r', '#83401b'], antilondon: ['n', '#6b5a1c'], kid: ['k', '#43327a'] };
const OC = { tab: 'w' };
function ocScreen() {
  let el = $('#ocScreen'); if (el) return el;
  el = document.createElement('div'); el.id = 'ocScreen'; el.className = 'px-screen oc-screen'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'ocTitle');
  el.innerHTML = `<div class="px-top"><button class="icon-btn" id="ocBack" aria-label="Close">${icon('back')}</button><div class="grow px-tt"><b id="ocTitle">Openings</b><small id="ocSub"></small></div></div><div class="oc-body" id="ocBody"></div>`;
  document.body.appendChild(el); $('#ocBack', el).onclick = ocClose;
  return el;
}
function ocOpen(tab) {
  OC.tab = tab; const el = ocScreen(); el.hidden = false; el.scrollTop = 0; document.body.classList.add('px-lock'); ocDraw();
  // the share of a course you know needs the course itself: fetched only for the ones you have started
  const l = Object.keys(opS().l), miss = OPENINGS.filter(o => !ODB[o.id] && l.some(k => k.startsWith(o.id + ':')));
  Promise.all(miss.map(o => opLoad(o.id).catch(() => null))).then(() => { if (miss.length && !el.hidden) ocDraw(); });
  setTimeout(() => { const b = $('#ocBack'); if (b) b.focus({ preventScroll: true }); }, 50);
}
function ocClose() { const el = $('#ocScreen'); if (el) el.hidden = true; document.body.classList.remove('px-lock'); if (S.route === 'train') rerenderQuiet(); }
const ocOn = () => { const el = $('#ocScreen'); return !!el && !el.hidden; };
/* covers of openings and famous games: as they come, or as you designed them (S.settings.ocv[id] = { cv, color, cover }, like a book on the shelf) */
const OC_PIECES = [['p', 'Pawn'], ['n', 'Knight'], ['b', 'Bishop'], ['r', 'Rook'], ['q', 'Queen'], ['k', 'King']].map(([k, l]) => ['pc-' + k, l, true]);
const OC_INK = [['#f7ecd4', 'Cream']].concat(CV_INK);
function ocBase(id) {
  const o = OPENINGS.find(x => x.id === id); if (o) return { t: o.name, s: o.moves, pc: OP_ART[id][0], c: OP_ART[id][1] };
  const i = FAMOUS.findIndex(x => x.id === id), g = FAMOUS[i];
  return g && { t: g.name, s: g.where, pc: 'rbnqk'[i % 5], c: ['#3a3a3a', '#6b4a1c', '#27416f', '#5b2f66', '#22554f'][i % 5] };
}
const ocLook = (z, own) => Object.assign({ a: 'pc-' + z.pc, t: z.t, s: z.s, i: '#f7ecd4', f: 'theme' }, own && own.cv);
function ocCover(id, big, due, own = (S.settings.ocv || {})[id]) {
  const z = ocBase(id), p = ocLook(z, own), piece = /^pc-[pnbrqk]$/.test(p.a), badge = due ? `<span class="px-badge" aria-label="${due} due">${due}</span>` : '', cls = `ocover${big ? ' big' : ''}`;
  if (own && own.cover) return `<span class="${cls} pic"${big ? '' : ' aria-hidden="true"'}><img src="${esc(own.cover)}" alt="">${badge}</span>`;
  return `<span class="${cls}${own ? ' own' : ''}${piece ? '' : ' art'}"${big ? '' : ' aria-hidden="true"'} style="--c:${esc(own && own.color || z.c)};color:${esc(p.i)}">${piece ? '' : cvArt(p.a)}<b style="font-family:${esc(CV_FONT[p.f] || CV_FONT.theme)}">${esc(p.t)}</b>${piece ? `<i class="pc-w${p.a.slice(3)}"></i>` : ''}${big ? `<small>${esc(p.s)}</small>` : ''}${badge}</span>`;
}
function ocDesign(id) {
  const z = ocBase(id), b = Object.assign({ title: z.t, author: z.s }, (S.settings.ocv || {})[id]);
  const own = () => { const q = {}; if (b.cv && Object.keys(b.cv).length) q.cv = b.cv; if (b.color) q.color = b.color; if (b.cover) q.cover = b.cover; return Object.keys(q).length ? q : null; };
  coverDesign(b, { html: () => ocCover(id, true, 0, own()), base: () => z.c, look: () => ocLook(z, own()), arts: OC_PIECES.concat(COVER_ART), inks: OC_INK, reset: () => { b.cover = null; },
    done: changed => { if (changed) { const all = Object.assign({}, S.settings.ocv), q = own(); if (q) all[id] = q; else delete all[id]; S.settings.ocv = Object.keys(all).length ? all : null; saveSettings(); } ocDraw(); } });
}
// hold a cover (or right-click it) to design it; a tap still opens it and a swipe still scrolls
function bindHold(box, sel, go) {
  let p = null, held = false, quiet = 0; // held: the finger that opened the designer is still down
  const stop = () => { if (p) { clearTimeout(p.t); p.el.classList.remove('held'); } p = null; };
  const fire = (el, down) => { stop(); held = down; quiet = 0; try { navigator.vibrate && navigator.vibrate(12); } catch (e) { /* ignore */ } go(el); };
  box.addEventListener('pointerdown', e => { const el = e.target.closest(sel); stop(); if (!el || e.button) return; el.classList.add('held'); p = { el, x: e.clientX, y: e.clientY, t: setTimeout(() => { if (el.isConnected) fire(el, true); else stop(); }, 450) }; });
  box.addEventListener('pointermove', e => { if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 9) stop(); });
  for (const k of ['pointerup', 'pointercancel', 'pointerleave']) box.addEventListener(k, stop);
  box.addEventListener('contextmenu', e => { const el = e.target.closest(sel); if (!el) return; e.preventDefault(); if (!held && Date.now() > quiet) fire(el, !!p); });
  box.addEventListener('dragstart', e => e.preventDefault());
  // letting go after a hold is not a tap, wherever the finger is by then
  const on = { click: e => { if (e.detail && Date.now() < quiet) { quiet = 0; e.stopPropagation(); e.preventDefault(); } }, pointerup: () => { if (held) { held = false; quiet = Date.now() + 150; } }, pointercancel: () => { held = false; } };
  for (const k in on) addEventListener(k, function f(e) { if (box.isConnected || held || Date.now() < quiet) on[k](e); else removeEventListener(k, f, true); }, true);
}
function ocDraw() {
  if (!ocOn()) return;
  const fam = OC.tab === 'f', x = fgS();
  const book = (at, id, pct, sub, due) => `<button class="oc-book" ${at}>${ocCover(id, true, due)}<span class="bar"><b style="width:${pct}%"></b></span><small class="mute">${esc(sub)}</small></button>`;
  $('#ocTitle').textContent = fam ? 'Famous games' : 'Openings'; $('#ocSub').textContent = fam ? 'Tap to play through. Hold to design the cover.' : 'Tap to open. Hold to design the cover.';
  $('#ocBody').innerHTML = `${fam ? '' : `<div class="pills gr" role="tablist">${[['w', 'White'], ['b', 'Black']].map(([k, l]) => `<button class="pill${OC.tab === k ? ' on' : ''}" role="tab" aria-selected="${OC.tab === k}" data-oc="${k}">${l}</button>`).join('')}</div>`}
    <div class="oc-grid">${fam ? FAMOUS.map(g => { const q = x[g.id] || {}, d = q.done; return book(`data-fg="${esc(g.id)}" aria-label="${esc(`${g.name}, ${g.white} vs ${g.black}`)}"`, g.id, d ? 100 : Math.round((q.p || 0) / g.n * 100), d ? 'Finished' : q.p ? `On move ${Math.ceil(q.p / 2)}` : `${g.white} vs ${g.black}`); }).join('')
    : OPENINGS.filter(o => o.side === OC.tab).map(o => { const C = ODB[o.id], n = Object.keys(opS().l).filter(k => k.startsWith(o.id + ':')).length, dn = C ? C.lines.filter(opDone).length : 0, pc = C ? Math.round(dn / Math.max(1, C.lines.length) * 100) : 0; return book(`data-opn="${o.id}" aria-label="${esc(o.name)}"`, o.id, pc, !n ? 'Not started' : C ? `${dn} of ${C.lines.length} lines complete` : `${n} line${n > 1 ? 's' : ''} learned`, opDueCount(o.id)); }).join('')}</div>`;
  $$('[data-oc]', $('#ocBody')).forEach(b => b.onclick = () => { OC.tab = b.dataset.oc; ocDraw(); });
  $$('[data-opn]', $('#ocBody')).forEach(b => b.onclick = () => opOpen(b.dataset.opn));
  $$('[data-fg]', $('#ocBody')).forEach(b => b.onclick = () => fgOpen(b.dataset.fg));
  bindHold($('.oc-grid', $('#ocBody')), '.oc-book', el => ocDesign(el.dataset.opn || el.dataset.fg));
}
/* ---------- course screen ---------- */
const OP = { id: null, C: null, open: new Set([0]), focus: null }; // open: chapters left open; focus: the study you last worked on
function opScreen() {
  let el = $('#opScreen'); if (el) return el;
  el = document.createElement('div'); el.id = 'opScreen'; el.className = 'px-screen op-screen'; el.hidden = true;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'opTitle');
  el.innerHTML = `<div class="px-top"><button class="icon-btn" id="opBack" aria-label="Close opening">${icon('back')}</button><div class="grow px-tt"><b id="opTitle">Openings</b><small id="opSub"></small></div></div><div class="px-body" id="opBody"></div>`;
  document.body.appendChild(el);
  $('#opBack', el).onclick = opClose;
  return el;
}
async function opOpen(id = OPENINGS[0].id) {
  let C;
  try { C = await opLoad(id); } catch (e) { toast('The opening could not load. Open the app once while online to download it.'); return; }
  if (OP.id !== id) { OP.open = new Set([0]); OP.focus = null; }
  OP.id = id; OP.C = C; didLast('op', id);
  const el = opScreen(); el.hidden = false; document.body.classList.add('px-lock');
  opRender();
  setTimeout(() => { const b = $('#opBack'); if (b) b.focus({ preventScroll: true }); }, 50);
}
function opClose() { const el = $('#opScreen'); if (el) el.hidden = true; OP.id = null; if (ocOn()) { ocDraw(); return; } if (!PX.on) document.body.classList.remove('px-lock'); if (S.route === 'train') rerenderQuiet(); }
function opRender() {
  const el = $('#opScreen'), C = OP.C; if (!el || el.hidden || !C) return;
  const b = opBand(C), due = opDue(C), done = C.lines.filter(opDone).length, seen = C.lines.filter(opSeen).length, todo = C.lines.filter(l => !opDone(l)), gm = opGames(C), auto = opS().band == null;
  $('#opTitle', el).textContent = `${C.meta.name}`;
  $('#opSub', el).textContent = `You play ${C.meta.side === 'w' ? 'White' : 'Black'} · ${C.meta.moves}`;
  const left = gm.filter(x => x.dev || x.err).length;
  const nx = C.chapters.flatMap(c => c.studies).find(st => st.lines.some(l => !opSeen(l)));
  $('#opBody', el).innerHTML = `
    <section class="op-hero">
      <div class="op-prog"><b>${done}</b><span>of ${C.lines.length} lines complete</span></div>
      <div class="mk"><i style="width:${Math.round(done / Math.max(1, C.lines.length) * 100)}%"></i></div>
      <div class="mute small op-how">${todo.length ? `${seen} learned. Drill a line without a slip to complete it.` : 'Every line drilled without a slip.'}</div>
      <div class="op-btns">
        <button class="btn primary" id="opDueBtn" ${due.length || nx || todo.length ? '' : 'disabled'}>${icon(due.length ? 'repeat' : nx ? 'book' : 'target')} ${due.length ? `Review ${due.length} due` : nx ? 'Learn next lines' : todo.length ? `Drill the last ${todo.length}` : 'All complete'}</button>
        <button class="btn" id="opReal">${icon('target')} Play at my rating</button>
      </div>
      <div class="op-btns"><button class="btn" id="opAll">${icon('repeat')} Drill course</button><button class="btn ghost" id="opExplore">${icon('board')} Explore moves</button></div>
      ${C.pre.length ? `<label class="check-row op-auto"><input type="checkbox" id="opAutoT" ${opAuto(C) ? 'checked' : ''}><span class="grow">Auto-play ${esc(opMoves(C.pre, 0))}<small>Start where you have choices</small></span></label>` : ''}
    </section>
    <button class="px-row" id="opGames"><span class="fa-ic" style="background:#f07a6a">${icon('spark')}</span><span class="grow"><b>Your games</b><small>${gm.length ? `${gm.length} game${gm.length > 1 ? 's' : ''} as ${C.side === 'w' ? 'White' : 'Black'}${left ? ` · ${left} with something to fix` : ' · all on track'}` : opGamesHint(C)}</small></span>${icon('fwd')}</button>
    <div class="op-band"><span class="mute small">Move stats for chess.com</span>
      <select class="input sm" id="opBandSel" aria-label="Rating for move statistics">${C.d.bands.map((_, i) => `<option value="${i}" ${i === b ? 'selected' : ''}>${opBandLabel(C, i)}${auto && i === b ? ' (you)' : ''}</option>`).join('')}</select></div>
    ${C.chapters.map(ch => opChapterHTML(C, ch)).join('')}
    <p class="mute small op-foot">${C.d.credits ? `${[['Moves and text, from Lichess: ', c => !c.moves], ['Moves only: ', c => c.moves]].map(([pre, f]) => [pre, C.d.credits.filter(f)]).filter(q => q[1].length).map(([pre, cs]) => `${pre}${cs.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}</a> by ${esc(c.by)}${c.moves ? ` (${esc(c.moves)})` : ''}`).join('; ')}.${cs.map(c => c.note ? ' ' + esc(c.note) : '').join('')}`).join(' ')} Move stats come from Lichess games (CC0); ratings are converted to chess.com rapid, roughly.` : `Lines and move stats come from ${C.d.games.toLocaleString()} Lichess games (CC0); Lichess ratings are converted to chess.com rapid, roughly. More openings are on the way.`}</p>`;
  paintIcons(el);
  $('#opDueBtn', el).onclick = () => { const d = opDue(C); if (d.length) opDrill(d, 'Due reviews'); else if (nx) { opFocus(C, nx.id); opLearn(nx.lines.filter(l => !opSeen(l)), nx.t); } else if (todo.length) opDrill(todo, 'Lines to complete'); };
  $('#opReal', el).onclick = () => pxOpen('op', { op: { kind: 'real' } });
  $('#opExplore', el).onclick = () => pxOpen('op', { op: { kind: 'explore', path: opHome(C) } });
  $('#opGames', el).onclick = () => opGamesSheet();
  const at = $('#opAutoT', el); if (at) at.onchange = () => { const o = opS(); o.auto = Object.assign({}, o.auto, { [C.meta.id]: at.checked }); saveSettings(); };
  $('#opBandSel', el).onchange = e => { const o = opS(); o.band = null; const v = +e.target.value; if (v !== opBand(C)) o.band = v; saveSettings(); opRender(); };
  $$('[data-st]', el).forEach(bt => bt.onclick = () => 'bd' in bt.dataset ? opBoardOpen(bt.dataset.st) : opStudySheet(bt.dataset.st));
  $('#opAll', el).onclick = () => { OP.focus = null; opDrill(C.lines, `All of ${C.meta.name}`); };
  $$('[data-chdrill]', el).forEach(bt => bt.onclick = () => { const ch = C.chapters.find(c => c.i === +bt.dataset.chdrill); OP.focus = 'ch:' + ch.i; opDrill(ch.studies.flatMap(x => x.lines), ch.t); });
  $$('details.op-ch', el).forEach(d => d.ontoggle = () => { const i = +d.dataset.ch; if (d.open) OP.open.add(i); else OP.open.delete(i); });
  // back from the trainer: stay on the chapter and study you were working on
  if (OP.focus) {
    const t = OP.focus.startsWith('ch:') ? $(`details.op-ch[data-ch="${OP.focus.slice(3)}"]`, el) : $(`[data-st="${CSS.escape(OP.focus)}"]`, el);
    if (t) requestAnimationFrame(() => t.scrollIntoView({ block: OP.focus.startsWith('ch:') ? 'start' : 'center' }));
  }
}
function opChapterHTML(C, ch) {
  if (ch.boards) {
    const x = fgS(), done = b => x[`${C.meta.id}:${b.id}`] && x[`${C.meta.id}:${b.id}`].done, res = { '0-1': 'Black won', '1-0': 'White won', '1/2-1/2': 'Draw' };
    return `<details class="op-ch" data-ch="${ch.i}" ${OP.open.has(ch.i) ? 'open' : ''}><summary><span class="grow"><small>Chapter ${C.chapters.indexOf(ch) + 1} · play through</small><b>${esc(ch.t)}</b></span><span class="op-cnt">${ch.boards.filter(done).length}/${ch.boards.length}</span>${icon('chev')}</summary>
    <div class="op-chd"><p class="mute small">${esc(ch.desc)}</p></div>
    ${ch.boards.map(b => `<button class="op-st${done(b) ? ' done' : ''}" data-st="${esc(b.id)}" data-bd><span class="grow"><b>${esc(b.t)}</b><small>${esc(b.w ? [b.at, res[b.r]].filter(Boolean).join(' · ') : b.n ? `${Math.ceil(b.n / 2)} move${b.n > 2 ? 's' : ''}` : 'To read')}</small></span>${done(b) ? `<span class="op-ok" aria-label="Done">${icon('check')}</span>` : icon('fwd')}</button>`).join('')}
  </details>`;
  }
  const ls = ch.studies.flatMap(s => s.lines), dn = ls.filter(opDone).length;
  // share of your games: reaching this chapter's moves, less the chapters inside it
  const ext = (p, q) => q.length > p.length && p.every((m, j) => q[j] === m), A = C.allPs;
  const like = Math.min(1, ch.ps.reduce((sum, p) => {
    const inner = A.filter(q => ext(p, q) && !A.some(r => ext(p, r) && ext(r, q)));
    return sum + Math.max(0, opLike(C, p) - inner.reduce((a, q) => a + opLike(C, q), 0));
  }, 0));
  return `<details class="op-ch" data-ch="${ch.i}" ${OP.open.has(ch.i) ? 'open' : ''}><summary><span class="grow"><small>Chapter ${C.chapters.indexOf(ch) + 1} · ${ch.own ? `${ch.studies.length} ${ch.studies.length === 1 ? 'study' : 'studies'}` : `${opPct(like)} of your games`}</small><b>${esc(ch.t)}</b></span>${dn === ls.length ? `<span class="op-ok" aria-label="Complete">${icon('check')}</span>` : ''}<span class="op-cnt">${dn}/${ls.length}</span>${icon('chev')}</summary>
    <div class="op-chd"><p class="mute small">${esc(ch.desc)}</p><button class="btn sm" data-chdrill="${ch.i}">${icon('target')} Drill chapter</button></div>
    ${ch.studies.map((s, i) => { const d = s.lines.filter(opDone).length, all = d === s.lines.length, sn = s.lines.filter(opSeen).length, due = s.lines.some(l => { const r = opRec(l.id); return r && r.due <= Date.now(); });
      return `<button class="op-st${all ? ' done' : ''}" data-st="${esc(s.id)}">${ch.own ? '' : `<span class="op-tag ${s.main ? 't-main' : 't-side'}">${s.main ? 'Main' : 'Side'}</span>`}<span class="grow"><b>${esc(s.t)}</b><small>${s.lines.length} line${s.lines.length > 1 ? 's' : ''}${opRate(C, s.lines) && ' · ' + opRate(C, s.lines)}${!all && sn === s.lines.length ? ' · learned, now drill' : ''}${due ? ' · <span class="op-due">due</span>' : ''}</small></span>${all ? `<span class="op-ok" aria-label="Complete">${icon('check')}</span>` : sn ? `<span class="op-cnt">${d}/${s.lines.length}</span>` : ''}</button>`; }).join('')}
  </details>`;
}
// a theme or model game of a course, on the same screen as the famous games
function opBoardOpen(id) {
  const C = OP.C, ch = C.chapters.find(c => c.boards && c.boards.some(b => b.id === id)), b = ch.boards.find(x => x.id === id), el = fgScreen(), cr = C.d.credits[0], off = b.fen && / b /.test(b.fen) ? 1 : 0;
  OP.focus = id; OP.open.add(ch.i);
  const key = `${C.meta.id}:${id}`, r = fgS()[key];
  Object.assign(FG, { on: true, mate: null, g: { id: key, name: b.t, where: b.w ? b.at || C.meta.name : b.fen ? `${off ? 'Black' : 'White'} to play` : C.meta.name, result: b.r || '', n: b.n, study: !b.w }, d: { root: b.root, fen: b.fen, flip: C.side === 'b', off }, cur: null });
  el.hidden = false; el.scrollTop = 0; document.body.classList.add('px-lock');
  $('#fgTitle').textContent = b.t; $('#fgSub').textContent = `${C.meta.name} · ${ch.t}`;
  $('#fgFoot').innerHTML = `Notes: <a href="${esc(cr.url)}" target="_blank" rel="noopener">${esc(cr.title)}</a> by ${esc(cr.by)} on Lichess.`;
  let n = b.root; if (r && r.p < b.n) for (let i = 0; i < r.p && n.k[0]; i++) n = n.k[0]; // carry on where you were
  fgGo(n);
  setTimeout(() => { const x = $('#fgClose'); if (x) x.focus({ preventScroll: true }); }, 50);
}
function opFocus(C, sid) { const f = opStudy(C, sid); if (f) { OP.focus = sid; OP.open.add(f.ch.i); } }
function opStudy(C, id) { for (const ch of C.chapters) for (const s of ch.studies) if (s.id === id) return { ch, s }; return null; }
function opStudySheet(id) {
  const C = OP.C, f = opStudy(C, id); if (!f) return;
  const { ch, s } = f;
  openSheet(`<h3>${esc(s.t)}</h3><p class="mute small${s.intro ? ' op-intro' : ''}">${s.kind === 'study' ? opTextHTML(s.intro) : `${esc(ch.t)} · ${s.kind === 'main' ? 'the moves most players choose' : s.kind === 'var' ? `the main line, then ${C.opp} branches off` : 'a sideline: Black leaves the main line here'}`}</p>
    <div class="acts op-acts"><button class="btn" id="stLearn">${icon('book')} Learn</button><button class="btn primary" id="stDrill">${icon('target')} Drill</button></div>
    ${s.lines.every(opDone) ? '' : `<p class="mute small">Complete when every line is drilled without a slip: ${s.lines.filter(opDone).length} of ${s.lines.length} so far.</p>`}
    <div class="op-lines">${s.lines.map(l => { const r = opRec(l.id), f = Math.max(0, l.cp.length - 1), mv = l.path.slice(f);
      return `<button class="op-line" data-ln="${esc(l.id)}"><span class="grow"><b>${esc(l.name)}</b><small class="op-mv">${esc(opMoves(mv, f))}</small><small>${[opRate(C, [l]), l.main ? '' : 'sideline'].filter(Boolean).join(' · ')}${r ? `${opRate(C, [l]) || !l.main ? ' · ' : ''}${r.n ? `${r.ok}/${r.n} drilled` : 'learned'}${r.due <= Date.now() ? ' · due' : ''}` : ''}</small></span>${opDone(l) ? `<span class="op-ok" aria-label="Complete">${icon('check')}</span>` : ''}${icon('fwd')}</button>`; }).join('')}</div>`, sh => {
    $('#stLearn', sh).onclick = () => { closeSheet(); opFocus(C, s.id); opLearn(s.lines, s.t); };
    $('#stDrill', sh).onclick = () => { closeSheet(); opFocus(C, s.id); opDrill(s.lines, s.t); };
    $$('[data-ln]', sh).forEach(b => b.onclick = () => { const l = C.byKey.get(b.dataset.ln); closeSheet(); opFocus(C, s.id); opRec(l.id) ? opDrill([l], l.name) : opLearn([l], l.name); });
  });
}
function opLearn(lines, title) { pxOpen('op', { op: { kind: 'learn', q: lines.slice(), title } }); }
function opDrill(lines, title) { if (!lines.length) { toast('Nothing to drill here'); return; } pxOpen('op', { op: { kind: 'drill', q: lines.slice().sort(() => Math.random() - .5), title } }); }

/* ---------- the trainer on the puzzle screen ---------- */
// O: { kind, q (queue), title, line, i (ply), miss, done, msg, path (explore) }
// auto-play: the course's opening moves (1.e4 e5 2.Nc3 ...) are played for you, quickly, when this course has it on
const opAuto = C => !!(C.pre.length && (opS().auto || {})[C.meta.id]);
const opHome = C => opAuto(C) ? C.pre.slice() : C.root.path.slice();
function opStart(o) {
  const C = OP.C; if (!C) { pxClose(); return; }
  PX.mode = 'op'; PX.p = null; PX.retry = false; PX.drill = null;
  PX.op = Object.assign({ tok: ((PX.op && PX.op.tok) || 0) + 1, n: 0, good: 0, all: (o.q || []).slice() }, o);
  if (o.kind === 'explore') return opExploreAt(o.path);
  opNextLine();
}
function opNextLine() {
  const O = PX.op, C = OP.C, bd = PX.board;
  if (O.kind === 'real') O.line = null;
  else { O.line = O.q.shift(); if (!O.line) { O.over = true; pxDraw(); return; } }
  Object.assign(O, { i: C.root.path.length, miss: false, done: false, msg: null, shown: false, busy: false, end: O.line ? O.line.path.length : Infinity });
  bd.intercept = null; bd.setArrows([]);
  bd.restore({ startFen: K.START || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', moves: C.root.path.slice(), ply: C.root.path.length, flipped: C.meta.side === 'b' });
  bd.intercept = m => opMove(m);
  opAdvance();
}
// the opponent moves until it is your turn
function opAdvance() {
  const O = PX.op, C = OP.C, bd = PX.board, tok = O.tok;
  const real = O.kind === 'real', here = () => opNodeAt(C, bd.main.slice(0, O.i));
  if (O.i >= O.end) return opLineEnd();
  if (real) { const nd = here(); if (!nd || !nd.c.length) return opLineEnd(); }
  if (opAuto(C) && O.i < C.pre.length && O.kind !== 'explore') {
    O.busy = true; bd.setArrows([]); pxDraw();
    pxLater(() => { if (!PX.on || PX.op !== O || O.tok !== tok) return; opPlaySan(C.pre[O.i]); O.i++; O.busy = false; opAdvance(); }, O.i === 0 ? 300 : 170);
    return;
  }
  const mineNext = O.i % 2 === (C.meta.side === 'w' ? 0 : 1);
  if (mineNext) { opHintArrow(); pxDraw(); bd.firePre(); return; }
  O.busy = true; bd.setArrows(opDrawn()); pxDraw();
  pxLater(() => {
    if (!PX.on || PX.op !== O || O.tok !== tok) return;
    if (real) { const nx = opPick(here(), opBand(C)); if (!nx) return opLineEnd(); opPlaySan(nx.m); }
    else opPlaySan(O.line.path[O.i]);
    O.i++; O.busy = false;
    opAdvance();
  }, O.i === C.root.path.length ? 450 : 520);
}
function opPlaySan(san) { const bd = PX.board, c = new Chess(bd.curFen()), m = (c.move(san) || c.move(san, { sloppy: true })); if (m) pxAuto(m.from + m.to + (m.promotion || '')); }
function opExpected() { const O = PX.op, C = OP.C, bd = PX.board; if (O.kind === 'real') { const nd = opNodeAt(C, bd.main.slice(0, O.i)); return nd && nd.c[0] ? nd.c[0] : null; } return opNodeAt(C, O.line.path.slice(0, O.i + 1)); }
// arrows a study's author drew: all of them in their own position; plans (blue) stay up through the reply, like the note they go with
const AR_COL = { G: '#81b64c', R: '#e0524d', B: '#4a90d9', Y: '#e6b33d' };
function opDrawn(but = '') {
  const O = PX.op, i = O.i; let l = O.line; if (O.kind !== 'learn' || !l || !l.ar) return [];
  const mine = OP.C.mineIdx(i), hold = OP.C.d.hold; // hold: every mark stays as long as its note, and green ones turn blue next to the arrow you play
  let plans = mine ? (l.ar[i - 1] || []).filter(a => hold || a[0] === 'B') : [];
  if (hold && mine && i < O.end) { const blue = a => a[0] === 'G' ? 'B' + a.slice(1) : a; plans = plans.map(blue); l = { ar: { [i]: (l.ar[i] || []).map(blue).filter(a => !plans.includes(a)) } }; }
  return plans.concat(l.ar[i] || []).filter(a => a.slice(1) !== but).map(a => a.length < 5 ? { ring: true, from: a.slice(1), color: AR_COL[a[0]] || AR_COL.G, opacity: .75 } : { from: a.slice(1, 3), to: a.slice(3, 5), color: AR_COL[a[0]] || AR_COL.G, opacity: .7 });
}
function opArrow(san, color = '#81b64c') { const c = new Chess(PX.board.curFen()), m = (c.move(san) || c.move(san, { sloppy: true })); if (m) PX.board.setArrows([...opDrawn(m.from + m.to), { from: m.from, to: m.to, color, opacity: .8 }]); }
function opHintArrow() { const O = PX.op; PX.board.setArrows([]); if (O.kind === 'learn' && !O.done) { const e = opExpected(); if (e) opArrow(e.m); } }
function opMove(m) {
  const O = PX.op, C = OP.C; if (!O || O.busy || O.done || !PX.on) return;
  const e = opExpected(); if (!e) return;
  const c = new Chess(PX.board.curFen()), mv = c.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' }); if (!mv) return;
  if (mv.san === e.m || (O.kind === 'real' && e.par.c.some(c => c.m === mv.san))) { // playing freely, any of the course's own moves will do
    pxAuto(m.from + m.to + (m.promotion || '')); O.i++; PX.board.setArrows([]);
    O.msg = O.kind === 'learn' ? null : { cls: 'ok', text: `${opMoveNo(O.i - 1)}${mv.san} ✓` };
    return opAdvance();
  }
  if ((e.a || []).includes(mv.san)) { O.msg = { cls: 'miss', text: `${mv.san} is fine too`, sub: `But your line plays ${opMoveNo(O.i)}${e.m}. Try that.` }; pxDraw(); return; }
  Sound.play('wrong');
  if (O.kind !== 'learn' && !O.miss) { O.miss = true; }
  O.msg = { cls: 'bad', text: `${mv.san} isn't your line`, sub: O.kind === 'learn' ? 'Follow the green arrow.' : 'Try again, or tap Show move.' };
  if (O.kind === 'learn') opArrow(e.m);
  pxDraw();
}
// Learn, in a course with text: go back to your previous move and read again
const opFirst = C => opAuto(C) ? C.pre.length : C.mineIdx(0) ? 0 : 1;
function opStepBack() {
  const O = PX.op, C = OP.C, bd = PX.board; if (!O || !O.line) return;
  let t = O.i - 1; while (t > 0 && !C.mineIdx(t)) t--;
  t = Math.max(t, opFirst(C)); if (t >= O.i) return;
  pxClear(); O.tok++; if (O.done) O.n--;
  Object.assign(O, { i: t, busy: false, done: false, msg: null });
  bd.intercept = null;
  bd.restore({ startFen: K.START, moves: O.line.path.slice(0, t), ply: t, flipped: C.meta.side === 'b' });
  bd.intercept = m => opMove(m);
  opAdvance();
}
function opShowMove() { const O = PX.op; if (!O || O.done || O.busy) return; const e = opExpected(); if (!e) return; O.miss = true; O.shown = true; opArrow(e.m); O.msg = { cls: 'miss', text: `Your line: ${opMoveNo(O.i)}${e.m}`, sub: 'Play the arrow to carry on. This line comes back tomorrow.' }; pxDraw(); }
function opLineEnd() {
  const O = PX.op, C = OP.C, bd = PX.board; O.done = true; O.busy = false; bd.intercept = null; bd.setArrows(opDrawn());
  let l = O.line;
  if (O.kind === 'real') { const p = bd.main.slice(0, O.i).join(' '); l = C.lines.filter(x => x.key === p || p.startsWith(x.key + ' ')).sort((a, b) => b.key.length - a.key.length)[0] || null; O.line = l; }
  O.n++;
  if (O.kind === 'learn') { if (l) opLearned(l); O.msg = { cls: 'ok', text: 'Line learned', sub: O.q.length ? `${O.q.length} more in this study.` : 'Drill it without a slip to complete it.' }; Sound.play('correct'); }
  else { if (l) opResult(l, !O.miss); if (!O.miss) O.good++; O.msg = O.miss ? { cls: 'miss', text: 'Line finished with a slip', sub: 'It comes back for review tomorrow.' } : { cls: 'ok', text: 'Perfect line!', sub: l ? `${l.name}` : '' }; if (!O.miss) Sound.play('correct'); }
  if (O.wasReal) { O.kind = 'real'; O.wasReal = false; }
  pxDraw();
}
// sample a reply weighted by how often players at your rating choose it
function opPick(nd, b) {
  const ks = nd.c; if (!ks.length) return null; if (ks.length === 1) return ks[0];
  const w = ks.map(k => Math.max(0, opProb(k, b))), s = w.reduce((a, x) => a + x, 0);
  let r = Math.random() * s; for (let i = 0; i < ks.length; i++) { r -= w[i]; if (r <= 0) return ks[i]; }
  return ks[0];
}

/* explore: every reply with its popularity at your rating */
function opExploreAt(path) {
  const O = PX.op, C = OP.C, bd = PX.board;
  O.path = path.slice(); O.done = false; O.msg = null;
  bd.intercept = null; bd.setArrows([]);
  bd.restore({ startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', moves: O.path, ply: O.path.length, flipped: C.meta.side === 'b' });
  bd.intercept = m => { const c = new Chess(bd.curFen()), mv = c.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' }); if (!mv) return; opExploreAt(O.path.concat(mv.san)); };
  const nd = opNodeAt(C, O.path); if (nd && nd.c.length && nd.c[0].mine) opArrow(nd.c[0].m);
  pxDraw();
}

function opDraw(el) {
  const O = PX.op, C = OP.C, b = opBand(C);
  const acts = $('#pxActs', el), on = (id, fn) => { const x = $('#' + id, el); if (x) x.onclick = fn; };
  $('#pxRush', el).innerHTML = ''; $('#pxGoal', el).innerHTML = '';
  if (O.kind === 'explore') return opDrawExplore(el);
  const l = O.line, mine = C.meta.side;
  const kindT = { learn: 'Learn', drill: 'Drill', real: 'Play at my rating' }[O.kind];
  if (O.over) {
    $('#pxTurn', el).innerHTML = '';
    const left = O.all.filter(x => !opDone(x)), lrn = O.kind === 'learn'; // skipped and missed lines are still to do
    $('#pxFb', el).innerHTML = `<div class="px-fb px-${lrn || !left.length ? 'ok' : 'miss'}"><b>${lrn ? 'Study learned' : left.length ? 'Drill over' : '100%: complete!'}</b><div class="mute small">${lrn ? `${O.n} line${O.n === 1 ? '' : 's'} played through. Now drill ${O.n === 1 ? 'it' : 'them'} without a slip to complete ${O.n === 1 ? 'it' : 'them'}.` : `${O.good} of ${O.n} line${O.n === 1 ? '' : 's'} perfect.${left.length ? ` ${left.length} still to get right.` : ''}`}</div></div>`;
    acts.className = 'px-acts'; acts.innerHTML = `<button class="btn${left.length ? '' : ' primary'}" id="opFin">Done</button>${left.length ? `<button class="btn primary" id="opLeft">${lrn ? 'Drill now' : `Drill ${left.length === 1 ? 'the last one' : `those ${left.length}`}`}</button>` : ''}`;
    on('opFin', pxClose); on('opLeft', () => opDrill(left, O.title)); return;
  }
  const yourTurn = !O.done && !O.busy;
  $('#pxTurn', el).innerHTML = `<i class="px-dot ${mine}"></i><span>${O.done ? kindT + ' · line over' : yourTurn ? `Your move${O.kind === 'learn' ? ' · play the arrow' : ''}` : `${C.opp} is choosing…`}</span>`;
  const nd = opNodeAt(C, PX.board.main.slice(0, O.i));
  const last = nd && nd.m && !nd.mine && !nd.pre ? nd : null; // the opponent's last move (not the course's own opening moves)
  const name = opName(C, PX.board.main.slice(0, O.i));
  let info = '';
  if (last && opKnown(last)) {
    const pr = opProb(last, b), q = last.q === 'b' ? ' A blunder: punish it!' : last.q === 'm' ? ' A dubious move: you can get an edge.' : '';
    info = `<div class="op-info"><b>${opMoveNo(O.i - 1)}${esc(last.m)}</b> · played in ${opPct(pr)} of games at your rating${last.s[b] != null ? ` · you score ${opMy(C, last.s[b])}%` : ''}${q ? `<span class="op-q ${last.q}">${q}</span>` : ''}</div>`;
  }
  const e = yourTurn && O.kind === 'learn' ? opExpected() : null;
  const idea = e ? opNote(C, PX.board.main.slice(0, O.i).concat(e.m)) : '';
  const own = !!(l && l.text), text = own && (O.kind === 'learn' || O.done) ? opTextBox(l, O.i, C.mineIdx, opFirst(C)) : '';
  const learnNote = e ? `<div class="op-info">Your move: <b>${opMoveNo(O.i)}${esc(e.m)}</b>${e.a && e.a.length ? ` · ${esc(e.a.join(', '))} also playable` : ''} · engine ${opEval(e.e)}${idea ? `<span class="op-idea">${esc(idea)}</span>` : ''}</div>` : '';
  const msg = O.msg;
  $('#pxFb', el).innerHTML = `<div class="px-fb px-${msg ? msg.cls : 'wait'}"><b>${esc(msg ? msg.text : own ? l.name : name)}</b>${msg && msg.sub ? `<div class="mute small">${esc(msg.sub)}</div>` : ''}${(!msg && !own) || O.done ? '' : `<div class="mute small">${esc(name)}</div>`}</div>${text}${learnNote}${info}`;
  const step = own && O.kind === 'learn', back = step ? `<button class="btn" id="opPrev" ${O.i > opFirst(C) ? '' : 'disabled'}>${icon('back')} Back</button>` : '';
  acts.className = 'px-acts' + (step ? ' three' : '');
  if (O.done) acts.innerHTML = `${back}<button class="btn" id="opRetry">Again</button>${O.kind === 'real' || O.q.length ? `<button class="btn primary" id="opNext">Next line</button>` : `<button class="btn primary" id="opFin">Done</button>`}`;
  else if (step) acts.innerHTML = `${back}<button class="btn ghost" id="opSkip">Skip line</button><button class="btn primary" id="opFwd" ${O.busy ? 'disabled' : ''}>Next ${icon('fwd')}</button>`;
  else acts.innerHTML = O.kind === 'learn' ? `<button class="btn ghost" id="opSkip">Skip line</button>` : `<button class="btn ghost" id="opShow" ${O.busy ? 'disabled' : ''}>Show move</button>`;
  on('opNext', () => { pxClear(); opNextLine(); });
  on('opFin', () => { if (O.kind !== 'real' && !O.q.length) { O.over = true; pxDraw(); } else pxClose(); });
  on('opRetry', () => { pxClear(); if (O.line && O.kind !== 'real') O.q.unshift(O.line); else if (O.line) { O.kind = 'drill'; O.q = [O.line]; O.wasReal = true; } opNextLine(); });
  on('opShow', opShowMove); on('opPrev', opStepBack); on('opFwd', () => { const x = opExpected(), c = new Chess(PX.board.curFen()), m = x && (c.move(x.m) || c.move(x.m, { sloppy: true })); if (m) opMove(m); });
  on('opSkip', () => { pxClear(); O.tok++; opNextLine(); });
}
function opDrawExplore(el) {
  const O = PX.op, C = OP.C, b = opBand(C), nd = opNodeAt(C, O.path), acts = $('#pxActs', el);
  const myTurn = O.path.length % 2 === (C.meta.side === 'w' ? 0 : 1);
  $('#pxTurn', el).innerHTML = `<i class="px-dot ${O.path.length % 2 ? 'b' : 'w'}"></i><span>${esc(opName(C, O.path))}</span>`;
  let body;
  if (!nd) body = `<div class="px-fb px-miss"><b>Out of the course</b><div class="mute small">${C.d.credits ? 'The study doesn’t cover this move.' : 'Too few games reach this position to give reliable numbers.'} Go back a move.</div></div>`;
  else if (!nd.c.length) body = `<div class="px-fb"><b>End of the course here</b><div class="mute small">From here, play on general principles. Go back to look at other moves.</div></div>`;
  else if (myTurn) { const r = nd.c[0], idea = opNote(C, O.path.concat(r.m)); body = `<div class="px-fb px-ok"><b>Your move: ${opMoveNo(O.path.length)}${esc(r.m)}</b><div class="mute small">Engine ${opEval(r.e)}${r.a && r.a.length ? ` · also playable: ${esc(r.a.join(', '))}` : ''}</div>${idea ? `<div class="op-idea">${esc(idea)}</div>` : ''}</div>
      ${nd.c.map(c => `<button class="op-rep" data-xm="${esc(c.m)}"><b>${opMoveNo(O.path.length)}${esc(c.m)}</b>${c === r ? '' : '<small class="mute">also in this course</small>'}<span class="grow"></span>${icon('fwd')}</button>`).join('')}`; }
  else {
    const rows = nd.c.map(c => ({ c, p: opProb(c, b) })).sort((x, y) => y.p - x.p);
    body = `<div class="op-xh"><span>${C.opp}'s replies at chess.com ${opBandLabel(C, b)}</span><span>You score</span></div>${rows.map(({ c, p }) => `<button class="op-x" data-xm="${esc(c.m)}"><b>${opMoveNo(O.path.length)}${esc(c.m)}</b>${c.q ? `<span class="op-q ${c.q}">${c.q === 'b' ? '??' : '?'}</span>` : ''}<span class="op-bar"><i style="width:${opKnown(c) ? Math.round(p * 100) : 0}%"></i></span><span class="op-p">${opKnown(c) ? opPct(p) : '–'}</span><span class="op-s">${c.s[b] != null ? opMy(C, c.s[b]) + '%' : '–'}</span></button>`).join('')}
      <p class="mute small">? and ?? mark replies Stockfish says are mistakes. Tap a move to follow it.</p>`;
  }
  const said = opText(C, O.path);
  $('#pxFb', el).innerHTML = `<div class="op-path">${esc(opMoves(O.path)) || 'Start'}</div>${said ? `<div class="op-info op-text"><div class="op-tx"><p>${opTextHTML(said)}</p></div></div>` : ''}${body}`;
  $$('[data-xm]', el).forEach(x => x.onclick = () => opExploreAt(O.path.concat(x.dataset.xm)));
  acts.className = 'px-acts';
  acts.innerHTML = `<button class="btn" id="opXBack" ${O.path.length <= C.root.path.length ? 'disabled' : ''}>${icon('back')} Back</button><button class="btn" id="opXStart">Start</button><button class="btn primary" id="opXDrill" ${nd && C.lines.some(l => l.key.startsWith(O.path.join(' '))) ? '' : 'disabled'}>Drill from here</button>`;
  paintIcons(acts);
  $('#opXBack', el).onclick = () => opExploreAt(O.path.slice(0, -1));
  $('#opXStart', el).onclick = () => opExploreAt(opHome(C));
  $('#opXDrill', el).onclick = () => { const p = O.path.join(' '); const ls = C.lines.filter(l => l.key === p || l.key.startsWith(p + ' ')); opStart({ kind: 'drill', q: ls.sort(() => Math.random() - .5), title: opName(C, O.path) }); };
}
function opTitle() { const O = PX.op; return O ? ({ learn: 'Learn', drill: 'Drill', real: 'Play at my rating', explore: 'Explore' }[O.kind]) : 'Opening'; }
function opSub() { const O = PX.op, C = OP.C; if (!O || !C) return ''; if (O.kind === 'explore') return `${C.meta.name} · stats for chess.com ${opBandLabel(C, opBand(C))}`; if (O.kind === 'real') return `${C.opp} replies like players at your rating`; return `${O.title || C.meta.name}${O.q && O.q.length ? ` · ${O.q.length} more` : ''}`; }

/* ---------- your games: where you left the line, and early mistakes ---------- */
function opGamesHint(C) { return S.settings.ccUser ? `No ${C.meta.name} games as ${C.side === 'w' ? 'White' : 'Black'} yet. They appear as chess.com games come in.` : 'Link chess.com in More → Edit profile, or import PGNs, to check your games.'; }
const opMy = (C, s) => C.side === 'w' ? s : 100 - s;
function opGames(C) {
  const r = C.pre, out = [];
  for (const g of S.games) {
    if (!g.moves || g.moves.length < r.length || (g.startFen && !/^rnbqkbnr\/pppppppp\/8\/8\/8\/8\/PPPPPPPP\/RNBQKBNR w/.test(g.startFen))) continue;
    if (mySide(g) !== C.meta.side) continue;
    const mv = g.moves.map(m => String(m).replace(/[?!]+$/, ''));
    if (!r.every((m, i) => mv[i] === m)) continue;
    if (C.meta.first && !C.root.c.some(c => c.m === mv[0] && c.c.some(x => x.m === mv[1]))) continue; // an answer to several first moves
    out.push(opCheckGame(C, g, mv));
  }
  return out.sort((a, b) => (b.g.createdAt || 0) - (a.g.createdAt || 0));
}
function opCheckGame(C, g, mv) {
  let nd = C.root, i = r0(C), res = { g, dev: null, opp: null, err: null, deep: 0 };
  const mineAt = j => j % 2 === (C.meta.side === 'w' ? 0 : 1);
  for (; i < mv.length && nd && nd.c.length; i++) {
    const nx = nd.c.find(c => c.m === mv[i]);
    if (mineAt(i)) {
      if (!nx) { const want = nd.c[0]; if (!(want.a || []).includes(mv[i])) res.dev = { ply: i, played: mv[i], want: want.m, path: mv.slice(0, i) }; break; }
    } else if (!nx) { res.opp = { ply: i, played: mv[i] }; break; }
    nd = nx; res.deep = i + 1;
  }
  // with a Stockfish review: your first real mistake in the first 15 moves
  const rv = g.review;
  if (rv && rv.evals && EV()) {
    const E = EV();
    for (let j = 0; j < Math.min(30, mv.length); j++) {
      if (!mineAt(j)) continue;
      const a = rv.evals[j], b2 = rv.evals[j + 1]; if (!a || !b2) continue;
      const pov = x => C.meta.side === 'w' ? x : 100 - x, loss = pov(E.winPct(a)) - pov(E.winPct(b2));
      if (loss >= 10) { let best = ''; try { const c = new Chess(); mv.slice(0, j).forEach(m => (c.move(m) || c.move(m, { sloppy: true }))); best = a.best ? E.uciToSan(c.fen(), [a.best], 1)[0] : ''; } catch (e) { best = ''; } res.err = { ply: j, played: mv[j], best, loss: Math.round(loss) }; break; }
    }
  }
  return res;
}
const r0 = C => C.root.path.length;
function opGamesSheet() {
  const C = OP.C, gm = opGames(C);
  const rep = new Map(); // the same slip in several games
  gm.forEach(x => { if (x.dev) { const k = x.dev.path.join(' ') + '|' + x.dev.played; const e = rep.get(k) || { x, n: 0 }; e.n++; rep.set(k, e); } });
  const reps = [...rep.values()].sort((a, b) => b.n - a.n);
  const res = g => { const h = g.headers || {}, me = mySide(g), r = h.Result; return r === '1/2-1/2' ? 'Draw' : (r === '1-0') === (me === 'w') && r && r !== '*' ? 'Won' : r && r !== '*' ? 'Lost' : ''; };
  const verdict = x => x.dev ? `<span class="op-v bad">Left your line at ${opMoveNo(x.dev.ply)}${esc(x.dev.played)} · yours: ${esc(x.dev.want)}</span>`
    : x.err ? `<span class="op-v bad">Mistake ${opMoveNo(x.err.ply)}${esc(x.err.played)}${x.err.best ? ` · better ${esc(x.err.best)}` : ''}</span>`
    : x.opp ? `<span class="op-v">Opponent left the book with ${opMoveNo(x.opp.ply)}${esc(x.opp.played)}</span>`
    : `<span class="op-v ok">On your line to move ${Math.ceil(x.deep / 2)}</span>`;
  openSheet(`<h3>Your ${esc(C.meta.name)} games</h3>
    ${gm.length ? `<p class="mute small">Where each game left your course. Review a game in Games to catch Stockfish mistakes too${gm.some(x => !x.g.review) ? ` (${gm.filter(x => !x.g.review).length} not reviewed yet)` : ''}.</p>
    ${reps.length ? `<h4 class="op-h4">Slips to fix</h4>${reps.slice(0, 5).map((e, i) => `<div class="op-rep2"><span class="grow"><b>${opMoveNo(e.x.dev.ply)}${esc(e.x.dev.played)} instead of ${esc(e.x.dev.want)}</b><small>${e.n} game${e.n > 1 ? 's' : ''} · after ${esc(opMoves(e.x.dev.path.slice(-3), e.x.dev.ply - 3))}</small></span><button class="btn sm primary" data-fix="${i}">Drill it</button></div>`).join('')}` : ''}
    <h4 class="op-h4">Games</h4>
    <div class="op-gl">${gm.map((x, i) => `<button class="op-g" data-g="${i}"><span class="grow"><b>${esc(x.g.name)}</b><small>${res(x.g)}${x.g.review ? '' : ' · not reviewed'}</small>${verdict(x)}</span>${icon('fwd')}</button>`).join('')}</div>`
    : `<div class="empty">${esc(opGamesHint(C))}</div>`}`, sh => {
    $$('[data-fix]', sh).forEach(b => b.onclick = () => { const e = reps[+b.dataset.fix], p = e.x.dev.path.concat(e.x.dev.want).join(' '); const ls = C.lines.filter(l => l.key === p || l.key.startsWith(p + ' ')); closeSheet(); if (!ls.length) { toast('No course line continues from here'); return; } opFlag(ls); opDrill(ls.slice(0, 6), 'Fix: ' + e.x.dev.want); });
    $$('[data-g]', sh).forEach(b => b.onclick = () => opGameSheet(gm[+b.dataset.g]));
  });
}
function opFlag(ls) { const o = opS(), now = Date.now(); ls.forEach(l => { const r = o.l[l.id] || { lv: 0, n: 0, ok: 0, ld: now }; r.due = now; r.lv = 0; o.l[l.id] = r; }); saveSettings(); }
function opGameSheet(x) {
  const C = OP.C, g = x.g, at = x.dev ? x.dev.ply : x.err ? x.err.ply : x.opp ? x.opp.ply : x.deep;
  const p = x.dev ? x.dev.path.concat(x.dev.want).join(' ') : null, ls = p ? C.lines.filter(l => l.key === p || l.key.startsWith(p + ' ')) : [];
  openSheet(`<h3>${esc(g.name)}</h3>
    <div class="mini-board op-mb" aria-hidden="true">${K.miniBoardHTML(opFenAt(g.moves, at))}</div>
    <p>${x.dev ? `You played <b>${opMoveNo(x.dev.ply)}${esc(x.dev.played)}</b>. Your line is <b>${esc(x.dev.want)}</b>.` : x.err ? `<b>${opMoveNo(x.err.ply)}${esc(x.err.played)}</b> lost about ${x.err.loss}% winning chances.${x.err.best ? ` Stockfish preferred <b>${esc(x.err.best)}</b>.` : ''}` : x.opp ? `Your opponent played <b>${opMoveNo(x.opp.ply)}${esc(x.opp.played)}</b>, a move outside the course. Explore the position to see what players do.` : `You stayed on your line for the whole course (${Math.ceil(x.deep / 2)} moves).`}</p>
    <div class="acts">${ls.length ? `<button class="btn primary" id="ogDrill">${icon('target')} Drill this line</button>` : ''}<button class="btn" id="ogOpen">${icon('board')} Open game</button></div>`, sh => {
    const d = $('#ogDrill', sh); if (d) d.onclick = () => { closeSheet(); opFlag(ls); opDrill(ls.slice(0, 6), 'Fix: ' + x.dev.want); };
    $('#ogOpen', sh).onclick = () => { closeSheet(); opClose(); openGame(g.id); setTimeout(() => { if (BV.board) BV.board.go(Math.min(at + 1, g.moves.length)); }, 60); };
  });
}
function opFenAt(moves, n) { const c = new Chess(); for (let i = 0; i < n && i < moves.length; i++) if (!(c.move(moves[i]) || c.move(moves[i], { sloppy: true }))) break; return c.fen(); }

window.__app = { rushDaySheet, rushDayMerge, FX, CZ_BG, bgFx, fxDraw, setSkin, SB, AC, acOn, acToken, bootSync, renderAccount, DECOR, decorS, decorOn, shelfMix, layoutShelf, placeStart, pxMovesDraw, XP, XP_PTS, xpS, xpTotal, xpParts, xpSweep, xpStart, xpSheet, xpMerge, xpFill, xpCount, setDone, setProgress, saveSettings, saveActivity, turn, goUnit, goPage, goLoc, reflow, pctNow, timeLeft, rdClean, markToggle, lookUp, sayChess, TTS, ttsQueue, ttsStart, coverSheet, pageOf, tocHere, unitNow, closeReader, SKINS, skin, setSkin, moveToSkins, BG_ART, bgS, setLook, GM, AN, gmMoments, startGuess, CARD_ART, applyTiles, CC, ccHistory, tcRefresh, BV, openGame, TC, tcHash, tcRun, tcStats, tcGames, tcDone, weakSheet, MT, MQ, mqStart, mqPool, tick, tacMin, tacSheet, dayKey, mateOpen, mateSheet, matePractise, FG, FAMOUS, fgOpen, ocOpen, contItem, rankUp, BOOKG, BDB, booksSheet, bookGames, bookOpen, CO, coOpen, coTap, coStart, clockAt, shelfOrder, DRILL_POS, DRILL_GROUPS, drillsSheet, drillPick, GM, ccCheck, ccSheet, lookSheet, applyLook, syncNow, SY, connectSync, syncSheet, avatarSheet, AVATARS, celebrate, setRating, S, R, BV, DB, importFiles, importPgnText, openReader, openBookSheet, openGame, matchRec, REC, PZ, allPuzzles, streakInfo, startPuzzle, PX, PDB, pxS, pxOpen, pxClose, loadPuzzles, rerender, opOpen, opClose, OP, OPENINGS, Sound, opExpected, opMove, opDrill, opLearn, opGames, opBand, ccToLi, pxDaily, pxRate, pxDue, pxGet, pxMine, weakThemes, bookHint, DRILLS, savePuzzleSheet, pxXlToggle, openSettings, confetti };
start();
})();

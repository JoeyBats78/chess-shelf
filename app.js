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
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  shelf: '<path d="M3 20h18M3 4h18"/><path d="M5 7h3v13H5zM9 9h3v11H9z"/><path d="M14 9.5l3-.9 3.2 11.4-3 .9z"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
  knight: '<path d="M7 20h11M8 17h9c0-3-1.5-4.5-1.5-7.5C15.5 6 13 4 9.5 4L9 6 7 7l.5 2L6 10.5l1 2c2-1 3.2-1 4.7-2C10.5 13 8 14 8 17z"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  board: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>', fwd: '<path d="M9 18l6-6-6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', check: '<path d="M5 12l5 5 9-10"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  toc: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  zin: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>', zout: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/>',
  more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  book: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  chev: '<path d="M6 9l6 6 6-6"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  keys: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7M8 21v-7h8v7"/>',
  grid: '<path d="M4 4h16v16H4z"/><path d="M4 12h16M12 4v16"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
function paintIcons(root = document) {
  $$('i[data-icon]', root).forEach(i => { if (!i.firstChild) i.innerHTML = icon(i.dataset.icon); });
  const map = { btnSettings: 'gear', rdBack: 'back', rdTheme: 'sun', rdToc: 'toc', rdPrev: 'back', rdNext: 'fwd', rdZoomOut: 'zout', rdZoomIn: 'zin', bvBack: 'back', bvMenu: 'more' };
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
  books: [], games: [], activity: {}, tasks: [], route: 'home',
  settings: { name: 'Player', band: '1000-1100', rating: null, goal: 30, single: false, paper: false, homeTab: 'daily', planOpen: {} },
  ui: { shelfFilter: 'all', shelfSort: 'recent', recBand: null, recQuery: '', gameQuery: '' }
};
const saveBook = b => DB.put('books', b);
const saveGame = g => DB.put('games', g);
const saveSettings = () => DB.put('kv', S.settings, 'settings');
let actTimer = 0;
const saveActivity = () => { clearTimeout(actTimer); actTimer = setTimeout(() => DB.put('kv', S.activity, 'activity'), 400); };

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
function coverHTML(b, small) {
  if (b.cover) return `<div class="cover"><img src="${esc(b.cover)}" alt=""></div>`;
  return `<div class="cover" style="background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(0,0,0,.25)),${esc(b.color || pal(b.title))}">
    <span class="ct">${esc(b.title)}</span>${small ? '' : `<svg class="cp" viewBox="0 0 24 24" fill="#fff"><path d="M7 21h11v-2H7zm1-3h9c0-3-1.6-4.4-1.6-7.3 0-1.3.6-2.2 1.6-3l-1.2-2.4C14 4.1 12 3 9.6 3L9 5.2 7 6l.6 2.2L6 9.6l1.2 2c1.8-.9 3-.8 4.6-1.8C10.5 13 8 14.4 8 18z"/></svg>`}
    <span class="ca">${esc(b.author || '')}</span></div>`;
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
function setProgress(b, p, manual) {
  p = clamp(Math.round(p * 10) / 10, 0, 100);
  if (manual) { b.progress = p; b.done = p >= 100; }
  else if (!b.done && p > (b.progress || 0)) b.progress = Math.min(p, 100);
}

/* ---------------- UI primitives ---------------- */
let toastT = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}
let sheetClose = null;
function openSheet(html, mount, onClose) {
  const w = $('#sheetWrap'), old = $('#sheet');
  if (!w.hidden && sheetClose) { const cb = sheetClose; sheetClose = null; cb(); }
  const s = old.cloneNode(false); old.replaceWith(s);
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
const ROUTES = { home: renderHome, shelf: renderShelf, books: renderRecs, games: renderGames };
function route() {
  $('#toast').classList.remove('on');
  const r = (location.hash || '#home').slice(1);
  S.route = ROUTES[r] ? r : 'home';
  $$('#tabs a').forEach(a => { const on = a.dataset.route === S.route; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  ROUTES[S.route]();
  paintIcons($('#view'));
}
const rerender = () => { if (ROUTES[S.route]) { ROUTES[S.route](); paintIcons($('#view')); } };

/* ---------------- HOME ---------------- */
function todayAct() { return S.activity[dayKey()] || {}; }
function totalSecs(d) { if (!d) return 0; let t = 0; for (const k in CATS) t += d[k] || 0; return t + (d.games || 0); }
function renderHome() {
  const st = S.settings;
  const done = S.books.filter(b => b.done).length;
  const reading = S.books.filter(b => bookState(b) === 'reading');
  let all = 0; for (const d in S.activity) all += totalSecs(S.activity[d]);
  const tab = st.homeTab || 'daily';
  const v = $('#view');
  v.innerHTML = `${gradHTML()}
  <div class="profile">
    <div class="avatar" aria-hidden="true">${esc((st.name || 'P').trim().charAt(0).toUpperCase())}</div>
    <div class="grow"><h1>${esc(st.name || 'Player')}</h1><div class="band">${esc(st.band)}${st.rating != null ? ` · <span class="small">rated ${esc(st.rating)}</span>` : ''}</div></div>
    <button class="icon-btn" id="homeGear" aria-label="Profile and settings">${icon('gear')}</button>
  </div>
  <div class="stats">
    <div class="stat"><b>${S.books.length}</b><span>Books on shelf</span></div>
    <div class="stat"><b>${done}</b><span>Completed</span></div>
    <div class="stat"><b>${fmtMin(all)}</b><span>Time studied</span></div>
  </div>
  <div class="pills" role="tablist">
    ${[['daily', 'Daily'], ['activity', 'Activity'], ['plan', 'Training plan']].map(([k, l]) => `<button class="pill${tab === k ? ' on' : ''}" role="tab" aria-selected="${tab === k}" data-ht="${k}">${l}</button>`).join('')}
  </div>
  <div id="homeBody" style="margin-top:12px"></div>`;
  $('#homeGear').onclick = openSettings;
  $('#gradBar').onclick = ratingSheet;
  $$('[data-ht]', v).forEach(b => b.onclick = () => { st.homeTab = b.dataset.ht; saveSettings(); renderHome(); });
  const body = $('#homeBody');
  if (tab === 'daily') body.innerHTML = dailyHTML(reading);
  else if (tab === 'activity') { body.innerHTML = activityHTML(); drawHeat(); }
  else body.innerHTML = planHTML(st.band);
  bindHome(body);
}
function ringHTML(p, label, color) {
  return `<div class="ring" style="--p:${clamp(p, 0, 100)};--c:${color || 'var(--gold)'}"><span>${esc(label)}</span></div>`;
}
function dailyHTML(reading) {
  const st = S.settings, today = todayAct(), t = totalSecs(today);
  const goal = (st.goal || 30) * 60;
  const list = reading.slice().sort((a, b) => (b.lastOpened || 0) - (a.lastOpened || 0));
  const tasks = list.map(b => {
    const sec = (today.books && today.books[b.id]) || 0;
    const pos = b.total ? (b.format === 'epub' || b.format === 'html' || b.format === 'md' ? `Chapter ${(b.pos && b.pos.ch || 0) + 1} / ${b.total}` : `${(b.pos && b.pos.page) || 1} / ${b.total} pages`) : pctLabel(b) + ' read';
    return `<div class="task"><button class="task-btn" data-open="${esc(b.id)}"><div class="t-main">
      <span class="chip cat-${esc(b.category)}">${esc(CATS[b.category] || 'Other')}</span>
      <h4>${esc(b.title)}</h4>
      <div class="bar"><b style="width:${b.progress}%"></b></div><div class="meta">${esc(pos)} · ${esc(pctLabel(b))}</div></div>
      ${ringHTML(sec / 60 / Math.max(1, st.goal) * 100 * 2, fmtMin(sec), 'var(--blue)')}</button></div>`;
  }).join('');
  return `<div class="card">
    <div class="goal"><div><small>Work goal</small>Every day: ${esc(st.goal)} minutes</div><button class="icon-btn" id="goalGear" aria-label="Change daily goal">${icon('gear')}</button></div>
    <div class="today"><b class="grow">Today · ${fmtMin(t)} of ${st.goal}m</b>${ringHTML(t / goal * 100, fmtMin(t), t >= goal ? 'var(--green)' : 'var(--gold)')}</div>
    ${tasks || `<div class="empty"><b>Nothing in progress</b>Open a book from your shelf and it shows up here with today's reading time.<div style="margin-top:12px"><a class="btn primary" href="#shelf">${icon('shelf')} Go to shelf</a></div></div>`}
  </div>
  ${S.tasks.some(t => !t.completed) ? `<h2>My custom tasks</h2><div class="card" style="padding-top:0;padding-bottom:0">${S.tasks.filter(t => !t.completed).map(customRow).join('')}</div>` : ''}
  ${nextUpHTML()}`;
}
function nextUpHTML() {
  const band = window.REC_BANDS.find(b => b.band === S.settings.band);
  if (!band) return '';
  const items = ['main', 'tactics', 'endgames'].flatMap(c => band[c].map(r => ({ r, c }))).filter(({ r }) => { const b = shelfFor(recKey(r[0], r[1])); return !b || !b.done; }).slice(0, 3);
  if (!items.length) return `<div class="card" style="margin-top:12px"><b>Every book for ${esc(band.band)} is complete.</b> <span class="mute">Move up a band in settings.</span></div>`;
  return `<h2>Up next for ${esc(band.band)}</h2><div class="rec-list">${items.map(({ r, c }) => recRow(r, c)).join('')}</div>`;
}
function activityHTML() {
  const cats = [['main', 'Main'], ['tactics', 'Tactics'], ['endgames', 'Endgames'], ['openings', 'Openings'], ['other', 'Other books'], ['games', 'Games + analysis']];
  let all = 0; for (const d in S.activity) all += totalSecs(S.activity[d]);
  return `<div class="card">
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
  const sect = [['main', 'Main recommendations'], ['tactics', 'Tactics'], ['endgames', 'Endgames']].filter(([c]) => b[c].length);
  let tot = 0, dn = 0;
  const html = sect.map(([c, label]) => {
    const items = b[c];
    const d = items.filter(r => { const s = shelfFor(recKey(r[0], r[1])); return s && s.done; }).length;
    tot += items.length; dn += d;
    const open = S.settings.planOpen[c] !== false;
    return `<details class="plan" data-sec="${c}" ${open ? 'open' : ''}><summary><span class="chip cat-${c}">${esc(CATS[c])}</span><div><h3>${esc(label)}</h3><span class="mute small">${d} / ${items.length} complete</span></div><span class="chev">${icon('chev')}</span></summary>
      <div class="tasks">${items.map(r => planTask(r, c)).join('')}</div></details>`;
  }).join('');
  return `<div class="field"><span>Rating band</span><select class="input" id="planBand">${BANDS.map(x => `<option ${x === b.band ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>
    <div class="row" style="margin-bottom:10px"><b class="grow">Plan for ${esc(b.band)}</b><span class="mute">${dn} / ${tot} complete</span></div>
    <div class="bar" style="margin-bottom:14px"><b style="width:${tot ? dn / tot * 100 : 0}%;background:var(--gold)"></b></div>${html}${customSectionHTML()}`;
}
function planTask(r, cat) {
  const k = recKey(r[0], r[1]), b = shelfFor(k);
  const st = b ? bookState(b) : 'none';
  return `<div class="task">
    <button class="check${st === 'done' ? ' on' : ''}" data-done="${esc(k)}" data-cat="${cat}" aria-label="${st === 'done' ? 'Mark not completed' : 'Mark completed'}: ${esc(r[1])}" aria-pressed="${st === 'done'}">${st === 'done' ? icon('check') : ''}</button>
    <button class="task-btn" data-rec="${esc(k)}" data-cat="${cat}"><div class="t-main"><h4>${esc(r[1])}</h4><div class="meta">${esc(r[0])}${r[2] ? ' · ' + esc(r[2]) : ''}</div>
    ${st === 'reading' ? `<div class="bar"><b style="width:${b.progress}%;background:var(--red)"></b></div><div class="meta">${esc(pctLabel(b))} read</div>` : ''}
    ${!b ? '<div class="meta" style="color:var(--dim)">Not on your shelf yet</div>' : ''}</div></button></div>`;
}
function bindHome(body) {
  const g = $('#goalGear', body); if (g) g.onclick = openSettings;
  $$('[data-open]', body).forEach(b => b.onclick = () => { const bk = S.books.find(x => x.id === b.dataset.open); if (bk && bk.fileId) openReader(bk.id); else if (bk) openBookSheet(bk.id); });
  bindRecButtons(body);
  const sc = $('#singleColor', body); if (sc) sc.onchange = () => { S.settings.single = sc.checked; saveSettings(); renderHome(); };
  const pb = $('#planBand', body); if (pb) pb.onchange = () => setBand(pb.value);
  bindTasks(body);
  $$('details.plan', body).forEach(d => d.addEventListener('toggle', () => { S.settings.planOpen[d.dataset.sec] = d.open; saveSettings(); }));
  $$('[data-done]', body).forEach(b => b.onclick = async () => {
    const k = b.dataset.done; let bk = shelfFor(k);
    if (!bk) { bk = bookFromRec(k, b.dataset.cat); toast('Added to your shelf as a paper copy'); }
    setProgress(bk, bk.done ? Math.min(bk.progress, 99) : 100, true);
    await saveBook(bk); rerender();
  });
}
function bookFromRec(k, cat) {
  const r = REC[k];
  const b = newBook({ title: r.title, author: r.author, category: cat || r.cat, recKey: k });
  S.books.push(b); saveBook(b);
  return b;
}

/* ---------------- SETTINGS ---------------- */
async function openSettings() {
  const st = S.settings;
  let est = '';
  try { if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(); est = `${fmtSize(e.usage || 0)} used of about ${fmtSize(e.quota || 0)}`; } } catch (e) { /* ignore */ }
  openSheet(`<h3>Profile and settings</h3>
    <label class="field"><span>Your name</span><input class="input" id="setName" value="${esc(st.name)}" maxlength="40" autocomplete="nickname"></label>
    <label class="field"><span>chess.com rating</span><input class="input" id="setRating" type="number" inputmode="numeric" min="0" max="3500" value="${st.rating ?? ''}" placeholder="Sets your band automatically"></label>
    <label class="field"><span>Rating band</span><select class="input" id="setBand">${BANDS.map(b => `<option ${b === st.band ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></label>
    <label class="field"><span>Daily study goal</span><select class="input" id="setGoal">${[10, 15, 20, 30, 45, 60, 90, 120].map(m => `<option value="${m}" ${m === +st.goal ? 'selected' : ''}>${m} minutes</option>`).join('')}</select></label>
    <div class="acts"><button class="btn primary" id="setSave">Save</button></div>
    <h3 style="margin-top:22px;font-size:18px">Your data</h3>
    <p class="mute small">${DB.ok ? 'Books, progress and games are kept in this browser on this device.' : 'This browser view blocks saving, so anything you add is kept only until you close the page.'}${est ? ' ' + esc(est) + '.' : ''}</p>
    <div class="acts">
      <button class="btn ghost" id="setPgn">${icon('copy')} Copy games (PGN)</button>
      <button class="btn ghost" id="setExport">${icon('save')} Download backup</button>
      <button class="btn ghost" id="setImport">${icon('upload')} Restore backup</button>
    </div>
    <p class="mute small" style="margin-top:12px">Backups hold your shelf, progress, games and activity. Book files stay on this device; re-attach them after restoring elsewhere.</p>
    <p class="mute small">Chess pieces by Colin M.L. Burnett (CC BY-SA 3.0). Analysis by <a href="https://stockfishchess.org" target="_blank" rel="noopener">Stockfish</a>, free software under the GNU GPL v3 (<a href="https://github.com/official-stockfish/Stockfish" target="_blank" rel="noopener">source</a>, browser build <a href="https://github.com/nmrugg/stockfish.js" target="_blank" rel="noopener">stockfish.js</a>). Book list grouped by rating band as you provided it.</p>`, s => {
    $('#setSave', s).onclick = () => {
      const rv = $('#setRating', s).value.trim();
      if (rv !== '' && (isNaN(+rv) || +rv < 0 || +rv > 3500)) { toast('Enter a rating from 0 to 3500'); return; }
      st.name = $('#setName', s).value.trim() || 'Player'; st.goal = +$('#setGoal', s).value;
      const ratingChanged = rv !== '' && +rv !== st.rating, pickedBand = $('#setBand', s).value;
      if (rv === '') st.rating = null;
      closeSheet();
      if (ratingChanged) { st.rating = Math.round(+rv); saveSettings(); setBand(bandOfRating(st.rating)); }
      else setBand(pickedBand);
      if (!$('.grad-fx')) toast('Settings saved');
    };
    $('#setPgn', s).onclick = () => { if (!S.games.length) { toast('No games saved yet'); return; } copyText(S.games.map(g => K.toPgn(g)).join('\n'), `Copied ${S.games.length} games`); };
    $('#setExport', s).onclick = exportBackup;
    $('#setImport', s).onclick = () => $('#fileBackup').click();
  });
}
function exportBackup() {
  const data = { app: 'chess-shelf', v: 1, at: new Date().toISOString(), settings: S.settings, activity: S.activity, tasks: S.tasks, books: S.books.map(b => Object.assign({}, b, { fileId: null, hadFile: !!b.fileId })), games: S.games };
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
    Object.assign(S.settings, d.settings || {}); S.activity = Object.assign({}, S.activity, d.activity || {});
    for (const b of d.books || []) { const ex = S.books.find(x => x.id === b.id); const nb = Object.assign(newBook({}), b, { fileId: ex ? ex.fileId : null }); delete nb.hadFile; if (ex) Object.assign(ex, nb); else S.books.push(nb); await saveBook(ex || nb); }
    for (const t of d.tasks || []) if (!S.tasks.find(x => x.id === t.id)) S.tasks.push(t);
    saveTasks();
    for (const g of d.games || []) { if (!S.games.find(x => x.id === g.id)) { S.games.push(g); await saveGame(g); } }
    saveSettings(); DB.put('kv', S.activity, 'activity'); rerender(); toast('Backup restored');
  } catch (e) { toast('That file is not a Chess Shelf backup'); }
}

/* ---------------- SHELF ---------------- */
function renderShelf() {
  const f = S.ui.shelfFilter, so = S.ui.shelfSort;
  let list = S.books.slice();
  if (f === 'reading') list = list.filter(b => bookState(b) === 'reading');
  else if (f === 'done') list = list.filter(b => b.done);
  else if (f === 'unread') list = list.filter(b => bookState(b) === 'unread');
  else if (f === 'paper') list = list.filter(b => !b.fileId);
  if (so === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
  else if (so === 'progress') list.sort((a, b) => (b.done ? 101 : b.progress) - (a.done ? 101 : a.progress));
  else list.sort((a, b) => Math.max(b.lastOpened || 0, b.addedAt) - Math.max(a.lastOpened || 0, a.addedAt));
  const cnt = k => k === 'all' ? S.books.length : k === 'reading' ? S.books.filter(b => bookState(b) === 'reading').length : k === 'done' ? S.books.filter(b => b.done).length : k === 'unread' ? S.books.filter(b => bookState(b) === 'unread').length : S.books.filter(b => !b.fileId).length;
  const v = $('#view');
  v.innerHTML = `<div class="shelf-head"><div><h1>My bookshelf</h1><p class="sub">Tap a book to read it or set your bookmark.</p></div>
    <div class="row wrap"><button class="btn primary" id="addBooks">${icon('upload')} Add books</button></div></div>
    <div class="pills" role="tablist" aria-label="Filter">${[['all', 'All'], ['reading', 'Reading'], ['done', 'Completed'], ['unread', 'Not started'], ['paper', 'Paper copies']].map(([k, l]) => `<button class="pill${f === k ? ' on' : ''}" data-f="${k}" role="tab" aria-selected="${f === k}">${l} · ${cnt(k)}</button>`).join('')}</div>
    <div class="row" style="margin-top:8px"><span class="mute small">Sort</span><select class="input" id="shelfSort" style="width:auto;min-height:40px">${[['recent', 'Recently used'], ['title', 'Title'], ['progress', 'Progress']].map(([k, l]) => `<option value="${k}" ${so === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="bookcase" id="bookcase"></div>
    <div class="dropzone" id="drop">Drop chess books here: PDF, EPUB, TXT, HTML, Word (.docx), comic archives (.cbz) or any other file. PGN files go to Games.</div>`;
  $('#addBooks').onclick = () => $('#fileBooks').click();
  $$('[data-f]', v).forEach(b => b.onclick = () => { S.ui.shelfFilter = b.dataset.f; renderShelf(); paintIcons(v); });
  $('#shelfSort').onchange = e => { S.ui.shelfSort = e.target.value; renderShelf(); };
  bindDrop($('#drop'));
  layoutShelf(list);
}
let shelfList = [];
function layoutShelf(list) {
  if (list) shelfList = list;
  const bc = $('#bookcase'); if (!bc) return;
  if (!shelfList.length) {
    bc.innerHTML = `<div class="shelf"><div class="shelf-empty">${S.books.length ? 'No books match this filter.' : 'Your shelf is empty. Add your chess book files, or add paper copies from Recommended.'}${S.books.length ? '' : `<div class="row wrap" style="justify-content:center;margin-top:14px"><button class="btn primary" id="emptyAdd">${icon('upload')} Add books</button><a class="btn" href="#books">${icon('star')} Recommended</a></div>`}</div><div class="plank"></div></div>`;
    const ea = $('#emptyAdd'); if (ea) ea.onclick = () => $('#fileBooks').click();
    return;
  }
  const narrow = innerWidth <= 520;
  const per = Math.max(2, Math.floor((bc.clientWidth - 36 + (narrow ? 16 : 22)) / (narrow ? 98 : 118)));
  let h = '';
  for (let i = 0; i < shelfList.length; i += per) h += `<div class="shelf"><div class="shelf-books">${shelfList.slice(i, i + per).map(b => book3d(b)).join('')}</div><div class="plank"></div></div>`;
  bc.innerHTML = h;
  $$('.book', bc).forEach(b => b.onclick = () => openBookSheet(b.dataset.book));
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
      if (b.fileId && b.fileId !== fileId) await DB.del('files', b.fileId);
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
    return { zip, spine, title: by('title'), author: by('creator'), coverPath: coverPath ? resolvePath(coverPath, '') : null, toc: toc.filter(t => t.label) };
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
  Object.assign(R, { book: b, kind: kindOf(f.name, f.type), page: 1, total: 1, zoom: 1, ch: 0, pages: [], found: [], token: R.token + 1 });
  b.lastOpened = Date.now(); saveBook(b);
  $('#reader').hidden = false; lockScroll();
  $('#rdTitle').textContent = b.title; $('#rdPos').textContent = 'Opening…';
  $('#rdContent').classList.toggle('paper', !!S.settings.paper);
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
      await goPage(pos.page || 1);
    } else if (R.kind === 'epub') {
      R.epub = await Epub.open(blob);
      R.spine = R.epub.spine; R.total = R.spine.length; b.total = R.total; R.toc = R.epub.toc;
      await goChapter(pos.ch || 0, pos.frac || 0);
    } else if (R.kind === 'cbz') {
      const z = await JSZip.loadAsync(blob);
      R.zipImgs = { zip: z, names: Object.keys(z.files).filter(n => /\.(jpe?g|png|gif|webp)$/i.test(n)).sort((a, c) => a.localeCompare(c, undefined, { numeric: true })) };
      R.total = R.zipImgs.names.length; b.total = R.total; R.toc = [];
      await goPage(pos.page || 1);
    } else if (['txt', 'pgn', 'docx', 'md'].includes(R.kind)) {
      let text = R.kind === 'docx' ? await docxText(blob) : await blob.text();
      R.pages = paginate(text); R.total = R.pages.length; b.total = R.total; R.toc = [];
      R.kind = 'text';
      await goPage(pos.page || 1);
    } else if (R.kind === 'html') {
      R.htmlDoc = await blob.text(); R.total = 1; b.total = 1; R.toc = []; R.spine = ['__single'];
      await goChapter(0, pos.frac || 0);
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
    if (opts.game) loadIntoPanel(opts.game);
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
  saveBoardToBook();
  $('#reader').hidden = true; clearTimeout(scrollT); R.token++; cleanupReader(); R.book = null; lockScroll(); rerender();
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
const isPaged = () => R.kind === 'pdf' || R.kind === 'cbz' || R.kind === 'text';
function goPage(n) { return goPage_(n).catch(e => { if (R.book) console.warn(e); }); }
async function goPage_(n) {
  if (!R.book || (R.kind === 'pdf' && !R.pdf) || (R.kind === 'cbz' && !R.zipImgs) || (R.kind === 'text' && !R.pages.length)) return;
  n = clamp(Math.round(n) || 1, 1, R.total);
  R.page = n;
  const tok = ++R.token;
  const box = $('#rdContent');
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
    box.innerHTML = ''; box.appendChild(c); box.scrollTop = 0;
    let text = '';
    try { const tc = await page.getTextContent(); text = tc.items.map(i => i.str + (i.hasEOL ? '\n' : ' ')).join(''); } catch (e) { /* ignore */ }
    if (tok !== R.token) return;
    onPageText(text);
  } else if (R.kind === 'cbz') {
    const name = R.zipImgs.names[n - 1];
    const u = URL.createObjectURL(await R.zipImgs.zip.file(name).async('blob')); R.urls.push(u);
    if (tok !== R.token) return;
    box.innerHTML = `<img class="pdf-page" src="${u}" alt="Page ${n}" style="width:${Math.round(R.zoom * 100)}%;max-width:${R.zoom > 1 ? 'none' : '100%'};height:auto">`;
    box.scrollTop = 0; onPageText('');
  } else if (R.kind === 'text') {
    const d = document.createElement('div'); d.className = 'doc'; d.style.fontSize = 18 * R.zoom + 'px';
    R.pages[n - 1].split(/\n{2,}/).forEach(p => { const el = document.createElement('p'); el.textContent = p; el.style.whiteSpace = 'pre-wrap'; d.appendChild(el); });
    box.innerHTML = ''; box.appendChild(d); box.scrollTop = 0;
    onPageText(R.pages[n - 1]);
  }
  if (tok !== R.token || !R.book) return;
  R.book.pos = { page: n };
  setProgress(R.book, R.total <= 1 ? 100 : n / R.total * 100);
  saveBook(R.book);
  updateBottom();
}
function goChapter(i, frac) { return goChapter_(i, frac).catch(e => { if (R.book) console.warn(e); }); }
async function goChapter_(i, frac) {
  if (!R.book || (R.kind === 'epub' && !R.epub) || (R.kind === 'html' && R.htmlDoc == null)) return;
  i = clamp(i, 0, R.spine.length - 1);
  R.ch = i;
  const tok = ++R.token;
  const box = $('#rdContent');
  let docEl;
  const d = document.createElement('div'); d.className = 'doc'; d.style.fontSize = 18 * R.zoom + 'px';
  if (R.kind === 'html') {
    docEl = new DOMParser().parseFromString(R.htmlDoc, 'text/html').body;
    sanitizeInto(docEl, d, (src, el) => { if (/^data:image\//.test(src)) el.src = src; }, null);
  } else if (R.kind === 'epub') {
    const path = R.spine[i];
    const f = R.epub.zip.file(path) || R.epub.zip.file(decodeURIComponent(path));
    const src = f ? await f.async('string') : '<p>Missing chapter</p>';
    if (tok !== R.token) return;
    let pd = new DOMParser().parseFromString(src, 'application/xhtml+xml');
    if (pd.querySelector('parsererror')) pd = new DOMParser().parseFromString(src, 'text/html');
    docEl = pd.body || pd.documentElement;
    const jobs = [];
    sanitizeInto(docEl, d, (s, el) => {
      const p = resolvePath(s, path).split('#')[0];
      const zf = R.epub.zip.file(p);
      if (zf) jobs.push(zf.async('blob').then(bl => { const u = URL.createObjectURL(bl); R.urls.push(u); el.src = u; }));
    });
    Promise.all(jobs).catch(() => { /* ignore */ });
  }
  const nav = document.createElement('div'); nav.className = 'chap-nav';
  nav.innerHTML = `${i > 0 ? `<button class="btn" data-chap="-1">${icon('back')} Previous chapter</button>` : '<span></span>'}${i < R.spine.length - 1 ? `<button class="btn primary" data-chap="1">Next chapter ${icon('fwd')}</button>` : ''}`;
  d.appendChild(nav);
  box.innerHTML = ''; box.appendChild(d);
  requestAnimationFrame(() => { box.scrollTop = frac ? frac * (box.scrollHeight - box.clientHeight) : 0; });
  onPageText(d.innerText || d.textContent);
  if (tok !== R.token || !R.book) return;
  R.book.pos = { ch: i, frac: frac || 0 };
  setProgress(R.book, R.spine.length ? (i + (frac || 0)) / R.spine.length * 100 : 0);
  saveBook(R.book);
  updateBottom();
}
function onContentClick(e) {
  const cn = e.target.closest('[data-chap]');
  if (cn) { goChapter(R.ch + +cn.dataset.chap, 0); return; }
  const a = e.target.closest('a[data-ilink]');
  if (a && R.kind === 'epub') {
    e.preventDefault();
    const target = resolvePath(a.dataset.ilink, R.spine[R.ch]);
    const [p, frag] = target.split('#');
    const idx = p ? R.spine.indexOf(p) : R.ch;
    const jump = () => { if (frag) { const el = $(`[data-anchor="${CSS.escape(frag)}"]`, $('#rdContent')); if (el) el.scrollIntoView(); } };
    if (idx >= 0 && idx !== R.ch) goChapter(idx, 0).then(() => setTimeout(jump, 60)); else jump();
  }
}
let scrollT = 0;
function onContentScroll() {
  if (!(R.kind === 'epub' || R.kind === 'html') || !R.book) return;
  clearTimeout(scrollT);
  scrollT = setTimeout(() => {
    if (!R.book || !(R.kind === 'epub' || R.kind === 'html')) return;
    const box = $('#rdContent');
    const frac = box.scrollHeight > box.clientHeight ? box.scrollTop / (box.scrollHeight - box.clientHeight) : 1;
    R.book.pos = { ch: R.ch, frac };
    setProgress(R.book, (R.ch + frac) / R.spine.length * 100);
    saveBook(R.book); updateBottom();
  }, 250);
}
function updateBottom() {
  const sl = $('#rdSlider');
  const paged = isPaged();
  const chap = R.kind === 'epub';
  $('#rdBottom').hidden = !(paged || chap);
  sl.max = Math.max(1, R.total); sl.value = paged ? R.page : R.ch + 1;
  sl.setAttribute('aria-label', paged ? 'Page' : 'Chapter');
  $('#rdPrev').setAttribute('aria-label', paged ? 'Previous page' : 'Previous chapter');
  $('#rdNext').setAttribute('aria-label', paged ? 'Next page' : 'Next chapter');
  const pct = R.book ? (R.book.done ? 'Completed' : pctLabel(R.book)) : '';
  if (paged) $('#rdPos').textContent = `Page ${R.page} of ${R.total} · ${pct}`;
  else if (chap) $('#rdPos').textContent = `Chapter ${R.ch + 1} of ${R.total} · ${pct}`;
  else if (R.kind === 'html') $('#rdPos').textContent = pct;
  $('#rdPrev').disabled = paged ? R.page <= 1 : R.ch <= 0;
  $('#rdNext').disabled = paged ? R.page >= R.total : R.ch >= R.total - 1;
}
function readerStep(d) {
  if (isPaged()) goPage(R.page + d);
  else if (R.kind === 'epub') goChapter(R.ch + d, 0);
}
function readerZoom(d) {
  R.zoom = clamp(Math.round((R.zoom + d) * 100) / 100, 0.6, 3);
  if (isPaged()) goPage(R.page);
  else { const doc = $('#rdContent .doc'); if (doc) doc.style.fontSize = 18 * R.zoom + 'px'; }
  toast(`Zoom ${Math.round(R.zoom * 100)}%`);
}
function openToc() {
  const paged = isPaged();
  const items = R.toc || [];
  openSheet(`<h3>${esc(R.book.title)}</h3>
    ${paged ? `<form class="row" id="gotoForm" style="margin:10px 0"><input class="input" type="number" inputmode="numeric" id="gotoNum" min="1" max="${R.total}" value="${R.page}" aria-label="Page number"><button class="btn primary">Go to page</button></form>` : ''}
    ${R.kind === 'epub' && !items.length ? '' : ''}
    <div class="toc">${(items.length ? items : (R.kind === 'epub' ? R.spine.map((s, i) => ({ label: 'Chapter ' + (i + 1), href: s })) : [])).map((t, i) => `<button data-t="${i}">${esc(t.label)}${t.page ? ` <span class="mute small">p. ${t.page}</span>` : ''}</button>`).join('') || '<p class="mute small">This book has no table of contents.</p>'}</div>
    <div class="acts"><button class="btn ghost" id="tocMark">${icon('edit')} Bookmark and details</button></div>`, s => {
    const list = items.length ? items : (R.kind === 'epub' ? R.spine.map((x, i) => ({ href: x })) : []);
    const fm = $('#gotoForm', s); if (fm) fm.onsubmit = e => { e.preventDefault(); goPage(+$('#gotoNum', s).value); closeSheet(); };
    $$('[data-t]', s).forEach(b => b.onclick = () => {
      const t = list[+b.dataset.t]; closeSheet();
      if (t.page) goPage(t.page);
      else if (t.href) { const [p, frag] = t.href.split('#'); const idx = R.spine.indexOf(p); if (idx >= 0) goChapter(idx, 0).then(() => { if (frag) setTimeout(() => { const el = $(`[data-anchor="${CSS.escape(frag)}"]`, $('#rdContent')); if (el) el.scrollIntoView(); }, 60); }); }
    });
    $('#tocMark', s).onclick = () => { closeSheet(); openBookSheet(R.book.id); };
  });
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
}
function onFoundClick(e) {
  const b = e.target.closest('[data-g]'); if (!b) return;
  const g = R.found[+b.dataset.g]; if (!g) return;
  setBoardOpen(true);
  const src = { bookId: R.book.id, pos: Object.assign({}, R.book.pos) };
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
function ensureBoard() {
  if (R.board) return R.board;
  const host = $('#rdBoard');
  const div = document.createElement('div');
  host.appendChild(div);
  R.board = new K.BoardUI(div, {
    footer: `<div class="bar-actions">
      <button class="btn sm" data-ba="type">${icon('keys')} Type moves</button>
      <button class="btn sm" data-ba="fen">${icon('grid')} Set up board</button>
      <button class="btn sm" data-ba="new">${icon('plus')} New</button>
      <button class="btn sm" data-ba="save">${icon('save')} Save</button>
      <button class="btn sm" data-ba="expand">${icon('expand')} Full screen</button></div>`,
    onChange: () => { renderFound(); },
    onMore: () => boardMoreSheet()
  });
  div.addEventListener('click', e => {
    const b = e.target.closest('[data-ba]'); if (!b) return;
    const a = b.dataset.ba, bd = R.board;
    if (a === 'type') typeMovesSheet(bd);
    else if (a === 'fen') fenSheet(bd);
    else if (a === 'new') { bd.load({ meta: { src: { bookId: R.book.id, pos: Object.assign({}, R.book.pos) } } }); toast('Fresh board'); }
    else if (a === 'save') saveBoardGame(bd);
    else if (a === 'expand') openBoardView(bd.state(), { fromReader: true });
  });
  const saved = R.book && R.book.board;
  if (saved) { try { R.board.restore(saved); } catch (e) { /* ignore */ } }
  return R.board;
}
function boardMoreSheet() {
  const acts = [['type', 'keys', 'Type or paste moves'], ['fen', 'grid', 'Set up the board (place pieces)'], ['save', 'save', 'Save to Games'], ['new', 'plus', 'New empty board'], ['expand', 'expand', 'Full-screen board']];
  openSheet(`<h3>Board</h3><div class="toc">${acts.map(([a, i, l]) => `<button data-sa="${a}"><span class="row">${icon(i)} ${l}</span></button>`).join('')}</div>`, s => {
    $$('[data-sa]', s).forEach(b => b.onclick = () => { closeSheet(); const t = $(`#rdBoard [data-ba="${b.dataset.sa}"]`); if (t) t.click(); });
  });
}
function loadIntoPanel(g) { ensureBoard().load(g); renderFound(); }
function setBoardOpen(on) {
  R.boardOpen = on;
  if (on) {
    ensureBoard();
  }
  $('#rdBoard').hidden = !on;
  const btn = $('#rdBoardBtn');
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', on);
  btn.querySelector('span').textContent = on ? 'Book' : 'Board';
  btn.setAttribute('aria-label', on ? 'Hide chessboard' : 'Show chessboard');
  if (on && R.board) R.board.render();
  renderFound();
  if (isPaged() && R.kind === 'pdf' && R.book) { clearTimeout(R.rz); R.rz = setTimeout(() => goPage(R.page), 60); }
}
function saveBoardToBook() {
  if (R.board && R.book) { R.book.board = R.board.state(); saveBook(R.book); }
}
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
  g.startFen = st.startFen; g.moves = st.moves; g.finalFen = K.playMoves(st.startFen, st.moves).fen; g.updatedAt = Date.now();
  bd.meta.gameId = g.id;
  await saveGame(g);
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
function fenSheet(bd) {
  const cur = bd.fens[bd.ply];
  let map = fenToMap(cur), turn = cur.split(' ')[1] || 'w', tool = 'wk', flipped = !!bd.flipped;
  const pal = c => PIECES.map(p => `<button class="ed-tool pc-${c}${p}" data-tool="${c}${p}" aria-label="${c === 'w' ? 'White' : 'Black'} ${PNAME[p]}"></button>`).join('');
  openSheet(`<h3>Set up the board</h3><p class="mute small" style="margin:0 0 8px;line-height:1.35">Pick a piece, tap squares to place it. Tap it again to remove it; drag to move.</p>
    <div class="ed-pal" role="toolbar" aria-label="White pieces">${pal('w')}</div>
    <div class="ed-board" id="edBoard" role="grid" aria-label="Setup board"></div>
    <div class="ed-pal" role="toolbar" aria-label="Black pieces">${pal('b')}<button class="ed-tool ed-erase" data-tool="x" aria-label="Eraser">${icon('close')}</button></div>
    <div class="seg" role="radiogroup" aria-label="Side to move">
      <button role="radio" data-turn="w">White to move</button><button role="radio" data-turn="b">Black to move</button></div>
    <div class="ed-acts"><button class="btn ghost" data-ed="start">Starting position</button><button class="btn ghost" data-ed="clear">Clear board</button><button class="btn ghost" data-ed="kings">Only kings</button><button class="btn ghost" data-ed="flip">Flip board</button></div>
    <details style="margin-top:4px"><summary class="mute" style="cursor:pointer;min-height:44px;display:flex;align-items:center">Paste or copy a FEN</summary>
      <textarea class="input" id="fenText" style="min-height:70px"></textarea>
      <div class="acts" style="margin-top:8px"><button class="btn ghost sm" data-ed="loadfen">Load FEN</button><button class="btn ghost sm" data-ed="copy">${icon('copy')} Copy FEN</button></div></details>
    <p class="ed-err" id="edErr" role="alert"></p>
    <div class="acts" style="margin-top:4px"><button class="btn ghost" data-ed="cancel">Cancel</button><button class="btn primary" data-ed="done">Use this position</button></div>`, s => {
    s.classList.add('full');
    const board = $('#edBoard', s), err = $('#edErr', s), ft = $('#fenText', s);
    const sqXY = sq => { const f = 'abcdefgh'.indexOf(sq[0]), r = +sq[1]; return flipped ? [7 - f, r - 1] : [f, 8 - r]; };
    const draw = () => {
      let h = '';
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        const f = flipped ? 7 - x : x, r = flipped ? y + 1 : 8 - y, sq = 'abcdefgh'[f] + r, p = map[sq];
        h += `<div class="ed-sq ${(f + r) % 2 ? 'l' : 'd'}" data-sq="${sq}" role="gridcell" aria-label="${sq}${p ? ' ' + (p[0] === 'w' ? 'white ' : 'black ') + PNAME[p[1]] : ''}">${p ? `<span class="ed-pc pc-${p}"></span>` : ''}${x === 0 ? `<i class="ed-c r">${r}</i>` : ''}${y === 7 ? `<i class="ed-c f">${'abcdefgh'[f]}</i>` : ''}</div>`;
      }
      board.innerHTML = h;
      $$('[data-tool]', s).forEach(b => b.classList.toggle('on', b.dataset.tool === tool));
      $$('[data-turn]', s).forEach(b => { b.classList.toggle('on', b.dataset.turn === turn); b.setAttribute('aria-checked', b.dataset.turn === turn); });
      ft.value = mapToFen(map, turn);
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
      if (a === 'start') { map = fenToMap(K.START); turn = 'w'; draw(); }
      else if (a === 'clear') { map = {}; draw(); }
      else if (a === 'kings') { map = { e1: 'wk', e8: 'bk' }; draw(); }
      else if (a === 'flip') { flipped = !flipped; draw(); }
      else if (a === 'copy') copyText(mapToFen(map, turn), 'FEN copied');
      else if (a === 'loadfen') {
        let f = ft.value.trim(); if (f.split(/\s+/).length === 1) f += ' w - - 0 1';
        if (!K.validFen(f)) { err.textContent = 'That FEN is not valid.'; return; }
        map = fenToMap(f); turn = f.split(' ')[1]; draw();
      }
      else if (a === 'cancel') closeSheet();
      else if (a === 'done') {
        const msg = checkSetup(map, turn);
        if (msg) { err.textContent = msg; return; }
        bd.load({ startFen: mapToFen(map, turn), moves: [], meta: bd.meta, flipped });
        closeSheet(); toast(`Position set · ${turn === 'w' ? 'White' : 'Black'} to move`);
      }
    });
    draw();
  });
}

/* ---------------- GRADUATION ---------------- */
const bandRange = b => { const m = String(b).match(/(\d+)(?:-(\d+))?/); return [+m[1], m[2] ? +m[2] : Infinity]; };
const bandOfRating = r => BANDS.find(b => { const [lo, hi] = bandRange(b); return r >= lo && r < hi; }) || (r < 0 ? BANDS[0] : BANDS[BANDS.length - 1]);
const LEVEL_PIECES = [[5, 'n', 'Knight'], [10, 'b', 'Bishop'], [15, 'r', 'Rook'], [20, 'q', 'Queen'], [99, 'k', 'King']];
const pieceFor = band => { const i = BANDS.indexOf(band); return LEVEL_PIECES.find(([max]) => i <= max); };
const CAP = '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>';
function gradHTML() {
  const st = S.settings, [lo, hi] = bandRange(st.band), i = BANDS.indexOf(st.band), next = BANDS[i + 1];
  const r = st.rating;
  let pct = 0, left = '', right = '';
  if (!next) { pct = 100; left = `${esc(st.band)} · top level`; right = r ? `Rating ${r}` : 'Add rating'; }
  else if (r == null || r === '') { left = `${esc(st.band)} → ${esc(next)}`; right = 'Add your chess.com rating'; }
  else { pct = clamp((r - lo) / (hi - lo) * 100, 0, 100); left = `${esc(st.band)} → ${esc(next)}`; right = r >= hi ? 'Ready to graduate!' : `${r} · ${hi - r} to go`; }
  return `<button class="grad" id="gradBar" aria-label="Graduation progress: ${left.replace(/<[^>]*>/g, '')}. ${right}. Tap to update your rating.">
    <span class="grad-row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">${CAP}</svg><span class="grow">${left}</span><span class="grad-r">${right}</span></span>
    <span class="grad-track"><b style="width:${pct}%"></b></span></button>`;
}
function ratingSheet() {
  const st = S.settings;
  openSheet(`<h3>Your chess.com rating</h3><p class="mute small">Enter your current rating. Your rating band and training plan follow it, and you graduate when you reach the next band.</p>
    <form id="rtForm" novalidate><label class="field"><span>Rating</span><input class="input" id="rtVal" type="number" inputmode="numeric" min="0" max="3500" step="1" value="${st.rating ?? ''}" placeholder="for example 1250" autofocus></label>
    <div class="acts"><button type="button" class="btn ghost" id="rtClear">Clear rating</button><button class="btn primary">Save rating</button></div></form>`, s => {
    $('#rtForm', s).onsubmit = e => { e.preventDefault(); const v = $('#rtVal', s).value.trim(); if (v === '' || isNaN(+v) || +v < 0 || +v > 3500) { toast('Enter a rating from 0 to 3500'); return; } closeSheet(); setRating(Math.round(+v)); };
    $('#rtClear', s).onclick = () => { st.rating = null; saveSettings(); closeSheet(); rerender(); toast('Rating cleared'); };
  });
}
function setRating(r) {
  S.settings.rating = r; saveSettings();
  setBand(bandOfRating(r));
  if (!$('.grad-fx')) toast(`Rating saved: ${r}`);
}
function setBand(band) {
  const st = S.settings, up = BANDS.indexOf(band) > BANDS.indexOf(st.band);
  st.band = band; S.ui.recBand = null; saveSettings(); rerender();
  if (up) celebrate(band);
}
function celebrate(band) {
  const [, p, name] = pieceFor(band);
  const old = $('.grad-fx'); if (old) old.remove();
  const colors = ['#81b64c', '#e8b931', '#d99bea', '#7fb8f0', '#f07a6a', '#ffffff'];
  let conf = '';
  for (let i = 0; i < 120; i++) conf += `<i style="left:${Math.random() * 100}%;background:${colors[i % colors.length]};width:${6 + Math.random() * 6}px;height:${10 + Math.random() * 8}px;animation-duration:${2.6 + Math.random() * 2.4}s;animation-delay:${1.5 + Math.random() * 1.6}s;--dx:${(Math.random() * 2 - 1) * 90}px;--r:${Math.random() * 900 - 450}deg"></i>`;
  const el = document.createElement('div');
  el.className = 'grad-fx'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'You graduated');
  el.innerHTML = `<div class="confetti" aria-hidden="true">${conf}</div>
    <div class="grad-card">
      <div class="egg" aria-hidden="true"><span class="rays"></span><span class="newp pc-w${p}"></span>
        <span class="half l pc-wp"></span><span class="half r pc-wp"></span>
        <svg class="crack" viewBox="0 0 100 100"><polyline points="52,4 46,22 55,38 44,55 54,72 47,96"/></svg></div>
      <h2>You graduated!</h2>
      <p class="g-band">Welcome to ${esc(band)}</p>
      <p class="g-sub">Your pawn promoted to a ${name}. New books are waiting in your training plan.</p>
      <div class="acts" style="justify-content:center"><button class="btn primary" id="gradGo">See my new plan</button><button class="btn ghost" id="gradClose">Close</button></div>
    </div>`;
  document.body.appendChild(el);
  try { setTimeout(() => navigator.vibrate && navigator.vibrate([25, 40, 25, 40, 60]), 1300); } catch (e) { /* ignore */ }
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 300); };
  $('#gradClose', el).onclick = close;
  $('#gradGo', el).onclick = () => { close(); S.settings.homeTab = 'plan'; saveSettings(); if (location.hash !== '#home') location.hash = '#home'; else rerender(); };
  setTimeout(() => { const b = $('#gradGo', el); if (b) b.focus(); }, 50);
}

/* ---------------- CUSTOM TASKS ---------------- */
const TCATS = { games: 'Games/Analysis', tactics: 'Tactics', openings: 'Openings', middlegame: 'Middlegame', endgame: 'Endgame' };
const TACT = { games: 'games', tactics: 'tactics', openings: 'openings', middlegame: 'main', endgame: 'endgames' };
const UNITS = ['minutes', 'hours', 'games', 'puzzles', 'exercises', 'pages', 'chapters', 'times'];
const saveTasks = () => DB.put('kv', S.tasks, 'tasks');
const fmtN = n => Math.round(n * 100) / 100;
function customRow(t) {
  const pct = t.goal ? clamp(t.done / t.goal * 100, 0, 100) : 0;
  return `<div class="task">
    <button class="check${t.completed ? ' on' : ''}" data-tdone="${esc(t.id)}" aria-pressed="${!!t.completed}" aria-label="${t.completed ? 'Mark not completed' : 'Mark completed'}: ${esc(t.name)}">${t.completed ? icon('check') : ''}</button>
    <button class="task-btn" data-tedit="${esc(t.id)}"><div class="t-main"><span class="chip cat-${esc(t.cat)}">${esc(TCATS[t.cat] || 'Custom')}</span><h4>${esc(t.name)}</h4>
      <div class="bar"><b style="width:${pct}%;background:var(--${t.completed ? 'gold' : 'blue'})"></b></div><div class="meta">${fmtN(t.done)} / ${fmtN(t.goal)} ${esc(t.unit)}${t.note ? ' · ' + esc(t.note) : ''}</div></div></button>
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
    <div class="field"><span>Goal</span><div class="row"><input class="input" id="tkGoal" type="number" inputmode="decimal" min="0.1" step="any" required value="${v.goal}" style="max-width:120px" aria-label="Goal amount"><select class="input" id="tkUnit" aria-label="Goal unit">${UNITS.map(u => `<option ${v.unit === u ? 'selected' : ''}>${u}</option>`).join('')}</select></div></div>
    ${t ? `<label class="field"><span>Progress so far</span><input class="input" id="tkDone" type="number" inputmode="decimal" min="0" step="any" value="${v.done}"></label>` : ''}
    <label class="field"><span>Notes (optional)</span><input class="input" id="tkNote" maxlength="120" value="${esc(v.note || '')}" placeholder="for example 20 a day before bed"></label>
    <div class="acts">${t ? `<button type="button" class="btn danger" id="tkDel">${icon('trash')} Delete</button>` : '<button type="button" class="btn ghost" id="tkCancel">Cancel</button>'}<button class="btn primary">${t ? 'Save task' : 'Add task'}</button></div></form>`, s => {
    $('#tkForm', s).onsubmit = async e => {
      e.preventDefault();
      const name = $('#tkName', s).value.trim(), goal = +$('#tkGoal', s).value;
      if (!name) { toast('Give the task a name'); return; }
      if (!(goal > 0)) { toast('Set a goal above zero'); return; }
      const o = t || { id: uid(), done: 0, completed: false, createdAt: Date.now() };
      Object.assign(o, { name, goal, cat: $('#tkCat', s).value, unit: $('#tkUnit', s).value, note: $('#tkNote', s).value.trim() });
      if (t) o.done = Math.max(0, +$('#tkDone', s).value || 0);
      o.completed = o.done >= o.goal ? true : (t ? o.completed && o.done >= o.goal : false);
      if (!t) S.tasks.push(o);
      await saveTasks(); closeSheet(); rerender(); toast(t ? 'Task saved' : 'Task added to your plan');
    };
    const c = $('#tkCancel', s); if (c) c.onclick = closeSheet;
    const d = $('#tkDel', s); if (d) d.onclick = async () => { closeSheet(); if (await confirmSheet('Delete this task?', t.name, 'Delete', true)) { S.tasks = S.tasks.filter(x => x.id !== t.id); await saveTasks(); rerender(); toast('Task deleted'); } };
  });
}
function logSheet(id) {
  const t = S.tasks.find(x => x.id === id); if (!t) return;
  const quick = t.unit === 'minutes' ? [5, 10, 15, 30] : t.unit === 'hours' ? [0.25, 0.5, 1, 2] : [1, 5, 10, 20];
  openSheet(`<h3>Log progress</h3><p class="mute" style="margin:0 0 10px">${esc(t.name)} · ${fmtN(t.done)} / ${fmtN(t.goal)} ${esc(t.unit)}</p>
    <div class="row wrap">${quick.map(q => `<button class="btn" data-q="${q}">+${q} ${esc(t.unit)}</button>`).join('')}</div>
    <form id="lgForm" class="row" style="margin-top:12px"><input class="input" id="lgVal" type="number" inputmode="decimal" step="any" placeholder="Other amount" aria-label="Amount"><button class="btn primary">Add</button></form>`, s => {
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
    $('#lgForm', s).onsubmit = e => { e.preventDefault(); add(+$('#lgVal', s).value); };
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
  AN.review = null; AN.running = false;
  BV.board = new K.BoardUI($('#bvBoardHost'), {
    footer: `<div class="bv-actions">
      <button class="btn sm primary" data-bv="review">${icon('spark')} Review</button>
      <button class="btn sm" data-bv="save">${icon('save')} Save</button>
      <button class="btn sm" data-bv="type">${icon('keys')} Type moves</button>
      <button class="btn sm" data-bv="fen">${icon('grid')} Set up board</button>
      <button class="btn sm" data-bv="pgn">${icon('copy')} Copy PGN</button>
      <button class="btn sm" data-bv="book" hidden>${icon('book')} Back to book</button></div>`,
    onChange: () => { if (AN.review && AN.review.key !== reviewKey(BV.board)) { AN.review = null; BV.board.marks = null; } renderBVSide(); },
    onPos: bd => anPos(bd)
  });
  BV.board.restore(Object.assign({ line: null, branch: -1 }, state));
  if (BV.game && BV.game.review && BV.game.review.key === reviewKey(BV.board)) applyReview(BV.game.review);
  $('#bvBoardHost').addEventListener('click', e => {
    const b = e.target.closest('[data-bv]'); if (!b) return;
    const a = b.dataset.bv, bd = BV.board;
    if (a === 'save') saveBoardGame(bd).then(g => { if (g) { BV.game = g; keepReview(g); renderBVSide(); } });
    else if (a === 'review') { const c = $('#bvReview'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (!AN.review && !AN.running && bd.main.length) runReview(S.settings.revDepth || 14); }
    else if (a === 'type') typeMovesSheet(bd);
    else if (a === 'fen') fenSheet(bd);
    else if (a === 'pgn') copyText(K.toPgn({ headers: BV.game ? BV.game.headers : {}, startFen: bd.startFen, moves: bd.main }), 'PGN copied');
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
  $('#bvSub').textContent = [h.White && h.Black ? `${h.White} vs ${h.Black}` : '', h.Date && !/\?/.test(h.Date) ? h.Date : '', h.Result && h.Result !== '*' ? h.Result : ''].filter(Boolean).join(' · ') || `${Math.ceil(bd.main.length / 2)} moves`;
  const side = $('#bvSide');
  side.innerHTML = `<div class="card" id="bvReview"></div><div class="card">
    ${g ? `<b>${esc(g.name)}</b>` : '<b>Unsaved board</b>'}
    ${h.Event && h.Event !== '?' ? `<p class="mute small" style="margin:4px 0 0">${esc(h.Event)}${h.Site && h.Site !== '?' ? ' · ' + esc(h.Site) : ''}</p>` : ''}
    ${book ? `<p class="small" style="margin:8px 0 0">${icon('book').replace('<svg', '<svg style="display:inline;width:16px;height:16px;vertical-align:-3px"')} From <b>${esc(book.title)}</b>${src.pos && src.pos.page ? `, page ${src.pos.page}` : ''}</p>` : ''}
    <p class="mute small" style="margin:10px 0 0">Tap or drag pieces to try your own moves. Use the arrow keys or buttons to step through.</p>
  </div>`;
  const bb = $('[data-bv="book"]', $('#bvBoardHost'));
  if (bb) bb.hidden = !(book && book.fileId);
  if (bb && book) bb.dataset.book = book.id;
  renderReviewCard();
}
function closeBoardView() {
  if (BV.opts.fromReader && R.board && BV.board) { R.board.restore(BV.board.state()); renderFound(); }
  stopAnalysis();
  $('#boardView').hidden = true; BV.board = null; lockScroll();
  if ($('#reader').hidden) rerender();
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
function openGame(id) {
  const g = S.games.find(x => x.id === id); if (!g) return;
  g.openedAt = Date.now(); saveGame(g);
  openBoardView({ startFen: g.startFen, moves: g.moves, ply: 0, meta: { gameId: g.id, src: g.bookId ? { bookId: g.bookId, pos: g.pos } : null } });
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
  const E = EV();
  if (!E) { el.innerHTML = ''; return; }
  const fen = bd.curFen();
  const tog = `<button class="eng-tog${engOn() ? ' on' : ''}" id="engTog" role="switch" aria-checked="${engOn()}" aria-label="Stockfish analysis"><span></span></button>`;
  if (!engOn()) {
    el.innerHTML = `<div class="eng-top">${tog}<span class="mute small grow">Stockfish is off. Turn it on to see the best moves.</span></div>`;
    bd.setArrows([]);
  } else if (E.state.failed) {
    el.innerHTML = `<div class="eng-top">${tog}<span class="small grow" style="color:var(--red)">Stockfish couldn't start in this browser. Try again after reopening the app.</span></div>`;
  } else {
    const rv = AN.review && !bd.exploring() ? AN.review.evals[bd.ply] : null;
    const live = AN.res && AN.res.fen === fen ? AN.res : null;
    const lines = live ? live.lines : (rv ? [rv] : []);
    const top = lines[0];
    const over = (() => { try { const c = new Chess(fen); return c.in_checkmate() ? 'Checkmate' : c.in_draw() || c.in_stalemate() ? 'Draw' : ''; } catch (e) { return ''; } })();
    const status = AN.running ? 'Reviewing…' : !E.state.ready ? 'Starting Stockfish…' : live ? `Depth ${live.depth}` : 'Thinking…';
    el.innerHTML = `<div class="eng-top">${tog}${top ? evalBar(top) : '<div class="ebar idle"><div class="ebar-w" style="width:50%"></div></div>'}<span class="eng-d">${esc(over || status)}</span></div>
      <div class="eng-lines">${[0, 1].map(k => {
        const l = lines[k];
        if (!l || !l.pv || !l.pv.length) return over || (k === 1 && top && !live) ? '' : `<div class="eng-line ph"><b class="ev">…</b><span></span></div>`;
        return `<button class="eng-line" data-pv="${k}"><b class="ev ${E.cpOf(l) >= 0 ? 'w' : 'b'}">${esc(E.fmt(l))}</b><span>${esc(pvText(fen, l.pv, 10))}</span></button>`;
      }).join('')}</div>`;
    const arrows = [];
    lines.slice(0, 2).forEach((l, k) => { if (l && l.pv && l.pv[0]) arrows.push({ from: l.pv[0].slice(0, 2), to: l.pv[0].slice(2, 4), color: k ? '#8db4e8' : '#4c94f0', opacity: k ? .55 : .85, w: k ? .12 : .17 }); });
    bd.setArrows(arrows);
    $$('[data-pv]', el).forEach(b => b.onclick = () => { const l = lines[+b.dataset.pv]; if (l && l.pv[0]) bd.playUci(l.pv[0]); });
  }
  $('#engTog', el).onclick = () => {
    S.settings.engine = !engOn(); saveSettings();
    if (!engOn()) { stopAnalysis(); bd.setArrows([]); }
    anPos(bd);
  };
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
    const c = new Chess(fens[i]); const m = c.move(moves[i], { sloppy: true });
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
  g.review = { key: r.key, depth: r.depth, evals: r.evals, at: r.at, engine: r.engine, acc: r.acc }; saveGame(g);
}
function reviewFens(bd) {
  const c = new Chess(bd.startFen); const f = [c.fen()];
  for (const m of bd.main) { if (!c.move(m, { sloppy: true })) break; f.push(c.fen()); }
  return f;
}
function applyReview(rv) {
  const bd = BV.board; if (!bd) return;
  const fens = reviewFens(bd);
  const cl = classify(rv.evals, fens, bd.main);
  AN.review = Object.assign({}, rv, cl, { fens });
  bd.setMarks(cl.marks);
}
async function runReview(depth) {
  const bd = BV.board; if (!bd || AN.running) return;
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
    AN.prog = (i + 1) / fens.length;
    const pb = $('#rvProg'); if (pb) { pb.style.width = (AN.prog * 100).toFixed(1) + '%'; const pt = $('#rvProgT'); if (pt) pt.textContent = `Move ${Math.ceil(i / 2) || 1} of ${Math.ceil(bd.main.length / 2)}`; }
  }
  const done = evals.length === fens.length && BV.board === bd && reviewKey(bd) === key;
  AN.running = false;
  if (BV.board !== bd) return;
  if (done) {
    const rv = { key, depth: d, evals, at: Date.now(), engine: E.state.name };
    applyReview(rv);
    rv.acc = AN.review.acc;
    if (BV.game) { BV.game.review = rv; saveGame(BV.game); }
    toast('Review ready');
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
      <table class="rv-tab"><thead><tr><th></th><th>White</th><th>Black</th></tr></thead><tbody>${order.map(k => `<tr><td><span class="qdot q-${k}">${esc(QUAL[k].sym)}</span>${QUAL[k].name}</td><td>${rv.cnt.w[k] || 0}</td><td>${rv.cnt.b[k] || 0}</td></tr>`).join('')}</tbody></table>
      <div class="rv-go">${depthSel}<button class="btn ghost" id="rvStart">Review again</button></div>`;
    const g = $('#rvGraph', el);
    g.onclick = e => { const r = g.getBoundingClientRect(); const n = rv.evals.length - 1; bd.backToMain(); bd.go(Math.round((e.clientX - r.left) / r.width * n)); };
  }
  $('#rvDepth', el).onchange = e => { S.settings.revDepth = +e.target.value; saveSettings(); };
  const st = $('#rvStart', el); if (st) st.onclick = () => runReview(+$('#rvDepth', el).value);
  renderVerdict();
}
function renderVerdict() {
  const bd = BV.board, rv = AN.review, el = $('#rvVerdict'); if (!bd || !el || !rv) return;
  const cur = $('#rvCur'); if (cur) { const n = rv.evals.length - 1, x = ((bd.exploring() ? bd.branch : bd.ply) / n * 300).toFixed(1); cur.setAttribute('x1', x); cur.setAttribute('x2', x); }
  if (bd.exploring()) { el.innerHTML = `<p class="mute small" style="margin:0">You're exploring your own line. <button class="link" id="rvBack">Back to the game</button></p>`; $('#rvBack', el).onclick = () => bd.backToMain(); return; }
  const i = bd.ply - 1, m = rv.marks[i];
  if (i < 0 || !m) { el.innerHTML = `<p class="mute small" style="margin:0">Step through the moves to see Stockfish's verdict on each one, or tap the graph.</p>`; return; }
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
      ${rec ? `<div class="small" style="margin-top:6px;color:var(--pink)">Recommended for ${esc(rec.bands[0])}${rec.bands.length > 1 ? ' to ' + esc(rec.bands[rec.bands.length - 1]) : ''}</div>` : ''}</div></div>
    <div class="field"><span>Bookmark: how far you've read</span>
      <div class="prog-row"><input type="range" id="bsProg" min="0" max="100" step="1" value="${b.done ? 100 : Math.floor(b.progress)}" aria-label="Percent read"><output id="bsOut">${b.done ? 100 : Math.floor(b.progress)}%</output></div></div>
    <div class="acts" style="margin-top:0">
      ${b.done ? `<button class="btn ghost" id="bsUndone">Mark not completed</button>` : `<button class="btn gold" id="bsDone">${icon('check')} Mark completed</button>`}
      <button class="btn ghost" id="bsReset">Clear bookmark</button>
    </div>
    <div class="acts">
      ${b.fileId ? `<button class="btn primary" id="bsRead">${icon('book')} ${b.progress > 0 && !b.done ? 'Continue reading' : 'Read'}</button><button class="btn" id="bsBoard">${icon('board')} Book + board</button>` : `<button class="btn primary" id="bsAttach">${icon('upload')} Attach book file</button>`}
    </div>
    ${games.length ? `<h3 style="font-size:17px;margin-top:18px">Games saved from this book</h3><div style="margin-top:8px">${games.map(g => `<button class="btn ghost sm" style="margin:0 6px 6px 0" data-game="${esc(g.id)}">${icon('knight')} ${esc(g.name)}</button>`).join('')}</div>` : ''}
    <details style="margin-top:16px" ${o.details ? 'open' : ''}><summary class="mute" style="cursor:pointer;min-height:44px;display:flex;align-items:center">Edit details</summary>
      <label class="field"><span>Title</span><input class="input" id="bsTitle" value="${esc(b.title)}" maxlength="160"></label>
      <label class="field"><span>Author</span><input class="input" id="bsAuthor" value="${esc(b.author)}" maxlength="120"></label>
      <label class="field"><span>Category</span><select class="input" id="bsCat">${Object.entries(CATS).map(([k, l]) => `<option value="${k}" ${b.category === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="field"><span>Cover color</span><select class="input" id="bsColor"><option value="">Automatic</option>${PAL.map((c, i) => `<option value="${c}" ${b.color === c ? 'selected' : ''}>Color ${i + 1}</option>`).join('')}</select></label>
      <div class="acts"><button class="btn primary" id="bsSaveD">Save details</button>${b.fileId ? `<button class="btn" id="bsReplace">${icon('upload')} Replace file</button>` : ''}${b.cover ? '<button class="btn ghost" id="bsNoCover">Use plain cover</button>' : ''}</div>
    </details>
    <div class="acts"><button class="btn danger" id="bsDel">${icon('trash')} Remove from shelf</button></div>`, s => {
    const pr = $('#bsProg', s), out = $('#bsOut', s);
    const refresh = () => { const f = $('.sheet-book .book', s); if (f) f.outerHTML = book3d(b, 'div'); };
    pr.oninput = () => { out.textContent = pr.value + '%'; };
    pr.onchange = async () => { setProgress(b, +pr.value, true); await saveBook(b); rerender(); openBookSheet(b.id); };
    const d = $('#bsDone', s); if (d) d.onclick = async () => { setProgress(b, 100, true); await saveBook(b); rerender(); openBookSheet(b.id); toast('Gold bookmark added: book completed'); };
    const u = $('#bsUndone', s); if (u) u.onclick = async () => { setProgress(b, Math.min(b.progress, 99), true); await saveBook(b); rerender(); openBookSheet(b.id); };
    $('#bsReset', s).onclick = async () => { setProgress(b, 0, true); b.pos = null; await saveBook(b); rerender(); openBookSheet(b.id); };
    const rd = $('#bsRead', s); if (rd) rd.onclick = () => openReader(b.id);
    const bb = $('#bsBoard', s); if (bb) bb.onclick = () => { R.boardOpen = true; openReader(b.id); };
    const at = $('#bsAttach', s); if (at) at.onclick = () => { attachTarget = b.id; $('#fileAttach').click(); };
    const rp = $('#bsReplace', s); if (rp) rp.onclick = () => { attachTarget = b.id; $('#fileAttach').click(); };
    const nc = $('#bsNoCover', s); if (nc) nc.onclick = async () => { b.cover = null; await saveBook(b); rerender(); openBookSheet(b.id, { details: true }); };
    $('#bsSaveD', s).onclick = async () => {
      b.title = $('#bsTitle', s).value.trim() || b.title; b.author = $('#bsAuthor', s).value.trim(); b.category = $('#bsCat', s).value; b.color = $('#bsColor', s).value || null;
      await saveBook(b); rerender(); openBookSheet(b.id, { details: true }); toast('Details saved');
    };
    $$('[data-game]', s).forEach(x => x.onclick = () => { closeSheet(); openGame(x.dataset.game); });
    $('#bsDel', s).onclick = async () => {
      closeSheet();
      if (!await confirmSheet('Remove this book?', `“${b.title}” and its file will be removed from this device. Saved games stay in Games.`, 'Remove', true)) return;
      if (b.fileId) await DB.del('files', b.fileId);
      await DB.del('books', b.id); S.books = S.books.filter(x => x.id !== b.id);
      rerender(); toast('Book removed');
    };
    refresh();
  });
}
let attachTarget = null;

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
  v.innerHTML = `<h1>Recommended books</h1><p class="sub">Chosen by rating band. Add a book to your shelf, then attach the file or track your paper copy.</p>
    <div class="search"><i data-icon="search"></i><input class="input" id="recQ" type="search" placeholder="Search all bands by title or author" value="${esc(q)}" aria-label="Search recommended books"></div>
    <div class="pills" id="bandPills" role="tablist" aria-label="Rating band">${BANDS.map(b => `<button class="pill${b === band && !q ? ' on' : ''}" data-band="${esc(b)}" role="tab" aria-selected="${b === band && !q}">${esc(b)}${b === S.settings.band ? ' · you' : ''}</button>`).join('')}</div>
    <div id="recBody"></div>`;
  const body = $('#recBody');
  if (q) {
    const nq = norm(q);
    const hits = Object.values(REC).filter(r => norm(r.title + ' ' + r.author).includes(nq));
    body.innerHTML = `<div class="sect-h"><h2>${hits.length} result${hits.length === 1 ? '' : 's'}</h2></div><div class="rec-list">${hits.map(r => recRow([r.author, r.title, `Rated ${r.bands[0]}${r.bands.length > 1 ? ' to ' + r.bands[r.bands.length - 1] : ''}`], r.cat)).join('') || '<div class="empty">No recommended book matches that search.</div>'}</div>`;
  } else {
    const b = window.REC_BANDS.find(x => x.band === band);
    body.innerHTML = [['main', 'Main recommendations'], ['tactics', 'Tactics'], ['endgames', 'Endgames']].filter(([c]) => b[c].length).map(([c, l]) => {
      const dn = b[c].filter(r => { const s = shelfFor(recKey(r[0], r[1])); return s && s.done; }).length;
      return `<div class="sect-h"><h2>${l}</h2><span class="chip cat-${c}">${dn} / ${b[c].length} complete</span></div><div class="rec-list">${b[c].map(r => recRow(r, c)).join('')}</div>`;
    }).join('') + (band !== S.settings.band ? `<div class="acts" style="margin-top:18px"><button class="btn ghost" id="setMyBand">Make ${esc(band)} my rating band</button></div>` : '');
  }
  const qi = $('#recQ');
  qi.oninput = () => { S.ui.recQuery = qi.value; const pos = qi.selectionStart; renderRecs(); paintIcons(v); const n = $('#recQ'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* ignore */ } };
  $$('[data-band]', v).forEach(p => p.onclick = () => { S.ui.recBand = p.dataset.band; S.ui.recQuery = ''; renderRecs(); paintIcons(v); });
  const on = $('#bandPills .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  const mb = $('#setMyBand'); if (mb) mb.onclick = () => { const up = BANDS.indexOf(band) > BANDS.indexOf(S.settings.band); setBand(band); if (!up) toast(`Your band is now ${band}`); };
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
    <div class="grow"><h3>${esc(r.title)}</h3><div class="mute">${esc(r.author)}</div><div class="small" style="margin-top:8px;color:var(--pink)">Recommended in ${r.bands.length} band${r.bands.length > 1 ? 's' : ''}: ${esc(r.bands.join(', '))}</div></div></div>
    <div class="acts"><button class="btn primary" id="rsFile">${icon('upload')} Add with book file</button><button class="btn" id="rsPaper">${icon('plus')} Add paper copy</button></div>`, s => {
    $('#rsPaper', s).onclick = () => { const bk = bookFromRec(k, cat); closeSheet(); rerender(); toast('Added to your shelf'); openBookSheet(bk.id); };
    $('#rsFile', s).onclick = () => { const bk = bookFromRec(k, cat); attachTarget = bk.id; closeSheet(); rerender(); $('#fileAttach').click(); };
  });
}

/* ---------------- GAMES ---------------- */
function renderGames() {
  const q = norm(S.ui.gameQuery);
  const list = S.games.filter(g => !q || norm(g.name + ' ' + JSON.stringify(g.headers || {})).includes(q));
  const v = $('#view');
  v.innerHTML = `<div class="shelf-head"><div><h1>Games</h1><p class="sub">Games you imported or saved from your books.</p></div></div>
    <div class="row wrap" style="margin-bottom:12px">
      <button class="btn primary" id="gImport">${icon('upload')} Import PGN file</button>
      <button class="btn" id="gPaste">${icon('keys')} Paste PGN</button>
      <button class="btn" id="gNew">${icon('board')} Analysis board</button>
    </div>
    ${S.games.length ? `<div class="search"><i data-icon="search"></i><input class="input" id="gQ" type="search" placeholder="Search games" value="${esc(S.ui.gameQuery)}" aria-label="Search games"></div>` : ''}
    <div id="gList">${list.map(gameCard).join('') || (S.games.length ? '<div class="empty">No games match.</div>' : `<div class="empty"><b>No games yet</b>Import a PGN file, or open a book and save a game from the board.</div>`)}</div>`;
  $('#gImport').onclick = () => $('#filePgn').click();
  $('#gPaste').onclick = pastePgnSheet;
  $('#gNew').onclick = () => openBoardView({ startFen: K.START, moves: [], ply: 0, meta: {} });
  const gq = $('#gQ'); if (gq) gq.oninput = () => { S.ui.gameQuery = gq.value; const p = gq.selectionStart; renderGames(); paintIcons(v); const n = $('#gQ'); n.focus(); try { n.setSelectionRange(p, p); } catch (e) { /* ignore */ } };
  $$('[data-og]', v).forEach(b => b.onclick = () => openGame(b.dataset.og));
  $$('[data-bk]', v).forEach(b => b.onclick = e => { e.stopPropagation(); const g = S.games.find(x => x.id === b.dataset.bk); if (g) openReader(g.bookId, { pos: g.pos, game: { startFen: g.startFen, moves: g.moves, meta: { gameId: g.id, src: { bookId: g.bookId, pos: g.pos } } } }); });
  $$('[data-dg]', v).forEach(b => b.onclick = async () => { const g = S.games.find(x => x.id === b.dataset.dg); if (g && await confirmSheet('Delete this game?', g.name, 'Delete', true)) { await deleteGame(g.id); renderGames(); paintIcons(v); toast('Game deleted'); } });
}
function gameCard(g) {
  const h = g.headers || {};
  const book = g.bookId && S.books.find(b => b.id === g.bookId);
  const sub = [h.White && h.Black && h.White !== '?' ? `${h.White} vs ${h.Black}` : '', h.Result && h.Result !== '*' ? h.Result : '', `${Math.ceil((g.moves || []).length / 2)} moves`].filter(Boolean).join(' · ');
  return `<div class="game-card"><div class="mini-board" aria-hidden="true">${K.miniBoardHTML(g.finalFen)}</div>
    <button class="gi task-btn" style="display:block" data-og="${esc(g.id)}"><h4>${esc(g.name)}</h4><p>${esc(sub)}${g.review && g.review.acc ? `<span class="gc-acc" title="Stockfish accuracy, White / Black">${g.review.acc.w ?? '–'} / ${g.review.acc.b ?? '–'}</span>` : ''}</p></button>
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
    const rec = { id: uid(), name: nm, headers: h, startFen: g.startFen, moves: g.moves, finalFen: g.finalFen, createdAt: Date.now() + i, bookId: null, pos: null };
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
  const d = S.activity[k] || (S.activity[k] = {});
  let changed = false;
  if (!$('#boardView').hidden) { d.games = (d.games || 0) + 10; changed = true; }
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
  $('#btnSettings').onclick = openSettings;
  $('#sheetBg').onclick = closeSheet;
  $('#fileBooks').onchange = e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) importFiles(f); };
  $('#fileAttach').onchange = e => { const f = [...e.target.files]; e.target.value = ''; const t = attachTarget; attachTarget = null; if (f.length && t) importFiles([f[0]], t).then(() => { if (!$('#sheetWrap').hidden) openBookSheet(t); }); };
  $('#filePgn').onchange = async e => { const fs = [...e.target.files]; e.target.value = ''; let n = 0; for (const f of fs) n += await importPgnText(await f.text(), f.name, true); if (n) toast(`${n} game${n > 1 ? 's' : ''} imported`); };
  $('#fileBackup').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) { closeSheet(); importBackup(f); } };
  // reader
  $('#rdBack').onclick = closeReader;
  $('#rdPrev').onclick = () => readerStep(-1);
  $('#rdNext').onclick = () => readerStep(1);
  $('#rdZoomIn').onclick = () => readerZoom(0.25);
  $('#rdZoomOut').onclick = () => readerZoom(-0.25);
  $('#rdToc').onclick = openToc;
  $('#rdTheme').onclick = () => { S.settings.paper = !S.settings.paper; saveSettings(); $('#rdContent').classList.toggle('paper', S.settings.paper); toast(S.settings.paper ? 'Paper background' : 'Dark background'); };
  $('#rdBoardBtn').onclick = () => setBoardOpen(!R.boardOpen);
  $('#rdGames').onclick = onFoundClick;
  const sl = $('#rdSlider');
  sl.oninput = () => { $('#rdPos').textContent = (isPaged() ? 'Page ' : 'Chapter ') + sl.value + ' of ' + R.total; };
  sl.onchange = () => { if (isPaged()) goPage(+sl.value); else if (R.kind === 'epub') goChapter(+sl.value - 1, 0); };
  const rc = $('#rdContent');
  rc.addEventListener('click', onContentClick);
  rc.addEventListener('scroll', onContentScroll, { passive: true });
  let sx = 0, sy = 0, st = 0;
  rc.addEventListener('touchstart', e => { if (e.touches.length !== 1) { st = 0; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
  rc.addEventListener('touchend', e => {
    if (!st || R.zoom > 1) return;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Date.now() - st < 600 && Math.abs(dx) > 70 && Math.abs(dy) < 50) readerStep(dx < 0 ? 1 : -1);
    st = 0;
  }, { passive: true });
  // board view
  $('#bvBack').onclick = closeBoardView;
  $('#bvMenu').onclick = gameMenu;
  // keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('#sheetWrap').hidden) closeSheet(); else if (!$('#boardView').hidden) closeBoardView(); else if (!$('#reader').hidden) closeReader(); return; }
    if (!$('#sheetWrap').hidden || /input|textarea|select/i.test((e.target.tagName || '')) && e.target.type !== 'range') return;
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
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { if (isPaged() || R.kind === 'epub') { readerStep(-1); e.preventDefault(); } }
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') { if (isPaged() || R.kind === 'epub') { readerStep(1); e.preventDefault(); } }
    }
  });
  let rzT = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rzT);
    rzT = setTimeout(() => {
      if (S.route === 'shelf' && $('#reader').hidden) layoutShelf();
      if (S.route === 'home' && S.settings.homeTab === 'activity') drawHeat();
      if (!$('#reader').hidden && R.kind === 'pdf' && R.book) goPage(R.page);
    }, 200);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveBoardToBook(); });
  window.addEventListener('pagehide', saveBoardToBook);
  setInterval(tick, 10000);
}

/* ---------------- start ---------------- */
async function start() {
  paintIcons();
  try { pdfjsLib.GlobalWorkerOptions.workerSrc = window.PDF_WORKER || 'vendor/pdf.worker.min.js'; } catch (e) { /* ignore */ }
  await DB.open();
  if (!DB.ok) { const bn = $('#banner'); bn.hidden = false; bn.textContent = 'This browser view blocks saving. Books and progress you add are kept only until you close this page.'; }
  try {
    const [books, games, settings, activity, tasks] = await Promise.all([DB.all('books'), DB.all('games'), DB.get('kv', 'settings'), DB.get('kv', 'activity'), DB.get('kv', 'tasks')]);
    if (Array.isArray(tasks)) S.tasks = tasks;
    S.books = (books || []).map(b => Object.assign(newBook({}), b));
    S.games = (games || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (settings) Object.assign(S.settings, settings);
    if (!S.settings.planOpen) S.settings.planOpen = {};
    if (activity) S.activity = activity;
  } catch (e) { /* start empty */ }
  bind();
  route();
}
window.__app = { celebrate, setRating, S, R, BV, DB, importFiles, importPgnText, openReader, openBookSheet, openGame, matchRec, REC };
start();
})();

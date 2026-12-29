// The front page: Featured games, game search, and the sound and skill pickers.
const FEATURED = ['bowling', 'hoops', 'soccer', 'ships', 'race', 'wheel', 'monster', 'dragon'];
const gameById = id => GAMES.find(g => g.id === id);
const gameCell = (g, tag) => `<button class="game" role="radio" aria-checked="${S.game === g.id}" data-game="${g.id}"><span class="capt">${g.name}</span><span class="art" aria-hidden="true" style="transform:rotate(${g.pan[1]}deg)">${one(g.pan[0])}</span><small>${tag || g.blurb}</small>${S.game === g.id ? `<span class="here" aria-hidden="true">${one(teamPic(0))}</span>` : ''}</button>`;
const DECO = [['🌴', 3, 44, 64], ['🌲', 48, 45, 54], ['🌳', 71, 38, 62], ['🌴', 27, 82, 60], ['🌲', 25, 44, 50], ['🐳', -2, 88, 76], ['⛵', 90, 86, 72], ['🐚', 52, 88, 26]].map(([e, x, y, z]) => `<span class="deco" aria-hidden="true" style="left:${x}%;top:${y}%;font-size:${z}px">${one(e)}</span>`).join('');
function renderGames() {
  const q = $('findGame').value.trim().toLowerCase(), cat = $('findCat').value, on = q || cat, list = $('gameList');
  const hits = GAMES.filter(g => (!cat || cat === '*' || g.cats.includes(cat)) && q.split(/\s+/).every(t => `${g.name} ${g.blurb} ${g.cats.join(' ')} ${g.kw || ''}`.toLowerCase().includes(t)));
  $('gamesTitle').textContent = !on ? 'Featured' : `${hits.length} ${hits.length === 1 ? 'game' : 'games'}`; $('pickFeatured').hidden = !!on; $('showFeatured').hidden = !on; list.className = on ? 'game-list found' : 'game-list';
  list.innerHTML = on ? hits.map(g => gameCell(g)).join('') || `<p class="none">No game matches “${esc($('findGame').value)}”. Try “ball”, “board” or another category.</p>` : S.featured.map(id => gameCell(gameById(id))).join('') + DECO;
}
// Pick the eight. Taking one out leaves its place empty, and the next pick fills it, so the order is yours too.
function chooseFeatured() {
  const slots = [...S.featured];
  openDlg(''); dlg.firstChild.className = 'box feat';
  const draw = focus => { const n = slots.filter(Boolean).length;
    dlg.firstChild.innerHTML = `<h2>Choose your 8 featured games</h2><p class="note" role="status">${n === 8 ? 'All 8 places are full. Tap a yellow one to take it out, then tap another to put in its place.' : `${n} of 8 picked. Tap ${8 - n} more. Number ${slots.indexOf(null) + 1} is next.`}</p>
      <div class="feats">${GAMES.map(g => { const i = slots.indexOf(g.id); return `<button data-f="${g.id}" aria-pressed="${i >= 0}" ${i < 0 && n === 8 ? 'aria-disabled="true"' : ''}>${one(g.pan[0])}<span><b>${g.name}</b><small>${g.cats.join(', ')}</small></span>${i >= 0 ? `<i>${i + 1}</i>` : ''}</button>`; }).join('')}</div>
      <div class="row center"><button class="btn plain" id="fNo">Cancel</button><button class="btn hot big" id="fYes" ${n === 8 ? '' : 'disabled'}>Save my 8</button></div>`;
    dlg.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const i = slots.indexOf(b.dataset.f), free = slots.indexOf(null); if (i >= 0) slots[i] = null; else if (free >= 0) slots[free] = b.dataset.f; else return toast('Take one out first'); sfx.tap(); const top = dlg.querySelector('.feats').scrollTop; draw(b.dataset.f); dlg.querySelector('.feats').scrollTop = top; });
    $('fNo').onclick = closeDlg; $('fYes').onclick = () => { S.featured = slots; save(); closeDlg(); renderGames(); toast('Saved your featured games'); };
    dlg.querySelector(focus ? `[data-f="${focus}"]` : '[data-f]').focus({ preventScroll: true }); };
  draw();
}

/* ---------- sounds: one row for each sound ---------- */
let rows = []; // sound ids; null is a row still waiting for its sound
const posOf = s => ['i', 'm', 'f', 'mix'].filter(p => s[p]);
const soundName = s => s.name + (s.sub ? ` (${s.sub})` : '');
const picked = id => S.decks.filter(d => d.startsWith(id + ':') && DECKS[d]?.kind === 'sound').map(d => d.split(':')[1]);
function renderPickers() {
  for (const d of S.decks) if (DECKS[d]?.kind === 'sound' && !rows.includes(DECKS[d].sound.id)) { const at = rows.indexOf(null); at < 0 ? rows.push(DECKS[d].sound.id) : rows[at] = DECKS[d].sound.id; }
  if (!rows.length) rows = [null];
  $('soundRows').innerHTML = rows.map((id, i) => { const s = SOUNDS.find(s => s.id === id), ps = s ? posOf(s) : [], on = s ? picked(id) : [];
    return `<div class="srow"><div class="combo"><input id="snd${i}" data-combo="sound" data-row="${i}" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="comboList" aria-label="Speech sound ${i + 1}" autocomplete="off" spellcheck="false" placeholder="Pick or type a sound" value="${s ? esc(soundName(s)) : ''}"><button class="arrow" data-open="snd${i}" tabindex="-1" aria-label="Show all sounds"></button></div>${rows.length > 1 || s ? `<button class="x" data-rmrow="${i}" aria-label="Remove ${s ? esc(s.name) : 'this row'}">×</button>` : ''}
      ${s ? `<div class="pos">${ps.map(p => btn(on.includes(p) && (ps.length < 2 || on.length < ps.length), `data-pos="${id}:${p}"`, POS[p])).join('')}${ps.length > 1 ? btn(on.length === ps.length, `data-pos="${id}:*"`, 'Mixed') : ''}</div>${on.length ? '' : '<p>Pick a position to add its cards.</p>'}` : ''}</div>`; }).join('');
  $('addSound').hidden = rows.includes(null);
  $('skillChips').innerHTML = S.decks.map(id => DECKS[id]).filter(d => d && d.kind !== 'sound').map(d => `<button class="chip" aria-pressed="true" data-deck="${esc(d.id)}" aria-label="Remove ${esc(d.name)}">${esc(d.name)} ×</button>`).join('');
}
// Put a sound in a row. It keeps the positions that row already had, so R beginning can become S beginning in one go.
function setRow(i, id, want) {
  const old = rows[i], s = SOUNDS.find(s => s.id === id), ps = posOf(s), had = want || (old ? picked(old) : []); let p = ps.filter(q => had.includes(q)); if (!p.length) p = [ps[0]];
  if (old && (old !== id || want)) S.decks = S.decks.filter(d => DECKS[d]?.sound?.id !== old);
  const dup = rows.findIndex((r, j) => r === id && j !== i); if (dup >= 0) rows.splice(i, 1); else rows[i] = id;
  S.decks = [...new Set([...S.decks, ...p.map(q => id + ':' + q)])]; refresh();
}
function pressPos(v) {
  const [id, p] = v.split(':'), ps = posOf(SOUNDS.find(s => s.id === id)), on = picked(id), rest = S.decks.filter(d => DECKS[d]?.sound?.id !== id);
  const next = p === '*' ? (on.length === ps.length ? [] : ps) : on.length === ps.length && ps.length > 1 ? [p] : on.includes(p) ? on.filter(q => q !== p) : [...on, p];
  S.decks = [...rest, ...ps.filter(q => next.includes(q)).map(q => id + ':' + q)];
}
function removeRow(i) { const id = rows[i]; rows.splice(i, 1); if (id) S.decks = S.decks.filter(d => DECKS[d]?.sound?.id !== id); }

/* ---------- pick-or-type lists ---------- */
const hasWord = (d, q) => d.cards.some(c => label(c).toLowerCase().includes(q));
function soundOptions(q) {
  const toks = q.toLowerCase().replace(/[()“”,·/]/g, ' ').split(/\s+/).filter(Boolean);
  if (!toks.length) return SOUNDS.map(s => ({ g: s.group, t: s.name, n: s.sub, v: s.id }));
  const where = p => (POSKW[p] + ' ' + POS[p].toLowerCase()).split(' '), posTok = toks.filter(t => t.length > 2 && ['i', 'm', 'f', 'mix'].some(p => where(p).some(w => w.startsWith(t)))), name = toks.filter(t => !posTok.includes(t)).join(' ');
  const rank = s => { const n = s.name.toLowerCase(); return !name ? 1 : n === name ? 0 : n.startsWith(name) ? 1 : name.length > 2 && `${n} ${s.sub || ''} ${s.kw || ''} ${s.group} sound`.toLowerCase().includes(name) ? 2 : 9; };
  const ss = SOUNDS.filter(s => rank(s) < 9).sort((a, b) => rank(a) - rank(b));
  if (!posTok.length) { const out = ss.map(s => ({ t: s.name, n: s.sub, v: s.id })); if (name.length > 2) for (const d of Object.values(DECKS)) if (d.kind === 'sound' && hasWord(d, name)) out.push({ t: d.name, n: `has “${d.cards.map(label).find(w => w.toLowerCase().includes(name))}”`, v: d.id }); return out; }
  return ss.flatMap(s => { const ps = posOf(s); return [...ps, ...(ps.length > 1 ? ['*'] : [])].filter(p => posTok.every(t => where(p === '*' ? 'mix' : p).some(w => w.startsWith(t)))).map(p => ({ t: `${s.name} · ${p === '*' ? 'mixed' : POS[p].toLowerCase()}`, n: s.sub, v: s.id + ':' + p })); });
}
function skillOptions(q) {
  const toks = q.toLowerCase().split(/\s+/).filter(Boolean), ds = Object.values(DECKS).filter(d => d.kind !== 'sound').map(d => ({ d, o: { g: toks.length ? '' : d.group || 'My own cards', t: d.name, n: S.decks.includes(d.id) ? 'added' : `${d.cards.length} cards`, v: d.id } }));
  const hit = ds.filter(({ d }) => toks.every(t => d.kw.includes(t))); return [...hit, ...(q.trim().length > 2 ? ds.filter(e => !hit.includes(e) && hasWord(e.d, q.trim().toLowerCase())) : [])].map(e => e.o);
}
const CB = { el: null, opts: [], i: -1 };
function openCombo(el, q) {
  CB.el = el; CB.opts = el.dataset.combo === 'sound' ? soundOptions(q) : skillOptions(q); CB.i = q && CB.opts.length ? 0 : -1; let g; const L = $('comboList');
  L.innerHTML = CB.opts.map((o, i) => `${o.g && o.g !== g ? `<div class="grp" role="presentation">${g = o.g}</div>` : ''}<div role="option" id="opt${i}" data-i="${i}" aria-selected="${i === CB.i}"><b>${esc(o.t)}</b>${o.n ? ` <small>${esc(o.n)}</small>` : ''}</div>`).join('') || `<p>Nothing matches “${esc(q)}”.</p>`;
  const r = el.parentElement.getBoundingClientRect(), below = innerHeight - r.bottom - 12, up = below < 220 && r.top > below, room = Math.min(380, up ? r.top - 12 : below); L.style.cssText = `left:${r.left}px;width:${r.width}px;max-height:${room}px;${up ? `bottom:${innerHeight - r.top}px` : `top:${r.bottom}px`}`; L.hidden = false; L.scrollTop = 0; el.setAttribute('aria-expanded', 'true'); markCombo();
}
function markCombo() { $('comboList').querySelectorAll('[role=option]').forEach((o, i) => { o.setAttribute('aria-selected', i === CB.i); if (i === CB.i) o.scrollIntoView({ block: 'nearest' }); }); CB.i >= 0 ? CB.el.setAttribute('aria-activedescendant', 'opt' + CB.i) : CB.el.removeAttribute('aria-activedescendant'); }
function closeCombo() { const el = CB.el; if (!el) return; CB.el = null; $('comboList').hidden = true; el.setAttribute('aria-expanded', 'false'); el.removeAttribute('aria-activedescendant'); if (el.isConnected) el.value = el.defaultValue; }
function takeCombo(i) {
  const o = CB.opts[i], el = CB.el; if (!o) return; const row = +el.dataset.row; closeCombo(); sfx.tap();
  if (el.dataset.combo === 'skill') { if (!S.decks.includes(o.v)) S.decks.push(o.v); refresh(); $('skillChips').scrollIntoView({ block: 'nearest' }); $('skillBox').focus({ preventScroll: true }); closeCombo(); return; }
  const [id, p] = o.v.split(':'); setRow(row, id, p && (p === '*' ? ['i', 'm', 'f', 'mix'] : [p])); $('soundRows').querySelector(`[data-pos^="${id}:"][aria-pressed=true]`)?.focus({ preventScroll: true });
}
function setupEvents() {
  $('findCat').innerHTML = '<option value="">Category</option><option value="*">All games</option>' + CATS.map(c => `<option>${c}</option>`).join('');
  $('findGame').oninput = $('findCat').onchange = renderGames; $('pickFeatured').onclick = chooseFeatured;
  $('showFeatured').onclick = () => { $('findGame').value = $('findCat').value = ''; renderGames(); $('pickFeatured').focus({ preventScroll: true }); };
  $('surprise').onclick = () => { S.game = pick(GAMES.filter(g => g.id !== S.game)).id; sfx.good(); renderGames(); renderStart(); toast(`${one(gameById(S.game).pan[0])} ${gameById(S.game).name}!`); };
  const M = $('mission'), box = e => e.target.closest('[data-combo]');
  M.addEventListener('focusin', e => { const el = box(e); if (el) { el.select(); openCombo(el, ''); } }); M.addEventListener('focusout', e => { if (box(e)) closeCombo(); });
  M.addEventListener('input', e => { const el = box(e); if (el) openCombo(el, el.value); });
  M.addEventListener('mousedown', e => { const el = box(e), a = e.target.closest('.arrow'); if (el && el === document.activeElement && !CB.el) openCombo(el, ''); if (a) { e.preventDefault(); const t = $(a.dataset.open); if (CB.el === t) closeCombo(); else if (document.activeElement === t) openCombo(t, ''); else t.focus(); } });
  M.addEventListener('keydown', e => { const el = box(e); if (!el) return; const n = CB.opts.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!CB.el) return openCombo(el, ''); CB.i = (CB.i + (e.key === 'ArrowDown' ? 1 : CB.i < 0 ? 0 : -1) + n) % n || 0; markCombo(); }
    else if (e.key === 'Enter' && CB.el) { e.preventDefault(); takeCombo(CB.i); } else if (e.key === 'Escape') closeCombo(); });
  $('comboList').addEventListener('mousedown', e => e.preventDefault()); $('comboList').addEventListener('click', e => { const o = e.target.closest('[data-i]'); if (o) takeCombo(+o.dataset.i); });
  addEventListener('scroll', e => { if (CB.el && e.target !== $('comboList')) closeCombo(); }, true); addEventListener('resize', closeCombo);
}

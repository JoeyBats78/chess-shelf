// Chatterbox Comics: setup screen, practice cards, turns and power-ups. The games themselves are in games.js.
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- pictures ---------- */
const graphemes = s => window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : [...s];
const urls = {};
function picURL(ch) {
  const k = ch.replace(/\ufe0f/g, '');
  if (!PICS[k]) return null;
  return urls[k] ||= 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 32 32">' + PICS[k] + '</svg>');
}
const one = (ch, cls = '') => { const u = picURL(ch); return u ? `<img class="pic ${cls}" src="${u}" alt="" draggable="false">` : `<span class="pic txt ${cls}">${esc(ch)}</span>`; };
const SCENES = { on:[[50,25,44],[50,68,62]], under:[[50,82,30],[50,38,64]], next:[[24,64,46],[70,58,60]], above:[[50,16,34],[50,74,52]],
  behind:[[64,36,50],[46,60,66]], front:[[54,70,42],[50,42,76]], between:[[50,62,34],[18,56,40],[82,56,40]] };
function pics(str) {
  if (!str) return '';
  if (str.startsWith('scene:')) {
    const [, where, two] = str.split(':'), g = graphemes(two), p = SCENES[where];
    const at = (ch, [x, y, w]) => `<span style="left:${x}%;top:${y}%;width:${w}%">${one(ch)}</span>`;
    const things = p.slice(1).map(q => at(g[1], q)).join(''), who = at(g[0], p[0]);
    return `<span class="scene">${where === 'behind' ? who + things : things + who}</span>`;
  }
  const g = graphemes(str); return `<span class="pics n${Math.min(g.length, 4)}">${g.map(c => one(c)).join('')}</span>`;
}

/* ---------- saved settings ---------- */
const KEY = 'chatterbox-v1';
const MASCOTS = ['🦊', '🐸', '🐼', '🦁', '🐙', '🦄', '🐵', '🐯', '🐷', '🐧', '🦖', '🐨', '👽', '🤖', '👻', '🐲'];
const COLORS = ['#ff4f5e', '#1f9ae0', '#17a673', '#9b5de5', '#ff8a1f', '#e0479e'];
const NAMES = ['Funky Foxes', 'Disco Frogs', 'Pizza Pandas', 'Loud Lions', 'Wiggly Octopuses', 'Sparkle Unicorns'];
const S = { virtual: true, game: 'bowling', decks: ['r:i'], off: [], tab: 'sounds', level: 'word', silly: true, grade: 0, count: 2, length: 'medium', pranks: 'wild', speed: 'normal', sound: true, sets: [],
  teams: NAMES.map((n, i) => ({ name: n, pic: MASCOTS[i] })) };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- decks ---------- */
const POS = { i: 'Beginning', m: 'Middle', f: 'End', mix: 'All words' };
const POSKW = { i: 'initial beginning start first', m: 'medial middle', f: 'final end ending last', mix: 'mixed all' };
const splitWord = s => { const m = s.trim().match(/^([\x20-\x7e\u2019]+?)\s*([^\x20-\x7e\u2019].*)?$/u); return m ? [m[1], m[2] || ''] : [s.trim(), '']; };
let DECKS = {};
function buildDecks() {
  DECKS = {};
  for (const s of SOUNDS) for (const p of ['i', 'm', 'f', 'mix']) if (s[p]) {
    const id = s.id + ':' + p;
    DECKS[id] = { id, kind: 'sound', sound: s, name: s.name + (p === 'mix' ? '' : ' · ' + POS[p].toLowerCase()), kw: `${s.name} ${s.sub || ''} ${s.kw || ''} sound articulation ${POS[p]} ${POSKW[p]} ${s.group}`.toLowerCase(),
      cards: s[p].split(',').map(w => { const [word, pic] = splitWord(w); return { id: s.id + ':' + word, word, pic, sound: s.name }; }) };
  }
  for (const d of LANGUAGE) DECKS[d.id] = { ...d, kind: 'lang', kw: `${d.name} ${d.group} ${d.kw} language`.toLowerCase(),
    cards: d.cards.trim().split('\n').map(l => { const [lv, pic, q, a] = l.split('|'); return { id: d.id + ':' + q + pic, lv: +lv, pic, q, a, deck: d.name }; }) };
  const dict = {}; Object.values(DECKS).forEach(d => d.cards.forEach(c => { if (c.word) dict[c.word.toLowerCase()] ||= c.pic; }));
  for (const set of S.sets) DECKS[set.id] = { id: set.id, kind: 'mine', name: set.name, kw: (set.name + ' my set').toLowerCase(),
    cards: set.text.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const [left, a] = l.split('=').map(x => x.trim()); let [t, pic] = splitWord(left); pic ||= dict[t.toLowerCase()] || dict[t.toLowerCase().replace(/s$/, '')] || '';
      return a || /[?.!_]/.test(t) || t.split(' ').length > 4 ? { id: set.id + t, q: t, a: a || '', pic, deck: set.name } : { id: set.id + t, word: t, pic, deck: set.name };
    }) };
}
const label = c => c.word || c.q;
function pile(all) {
  const seen = new Set(), out = [];
  for (const id of S.decks) for (const c of DECKS[id]?.cards || []) {
    if (seen.has(c.id) || (c.lv && S.grade && c.lv !== S.grade)) continue;
    seen.add(c.id); if (all || !S.off.includes(c.id)) out.push(c);
  }
  return out;
}

/* ---------- sounds ---------- */
let AC;
function tone(f, t = 0, d = .15, type = 'triangle', v = .16, to) {
  if (!S.sound) return;
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d);
    g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(AC.destination); o.start(n); o.stop(n + d);
  } catch (e) {}
}
function noise(d = .25, v = .2, f = 1200, t = 0) {
  if (!S.sound) return;
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)(); const b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), a = b.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
    const s = AC.createBufferSource(), l = AC.createBiquadFilter(), g = AC.createGain(); l.type = 'lowpass'; l.frequency.value = f; g.gain.value = v; s.buffer = b; s.connect(l).connect(g).connect(AC.destination); s.start(AC.currentTime + t);
  } catch (e) {}
}
const sfx = {
  tap: () => tone(620, 0, .07), star: n => tone(520 + n * 130, 0, .16), good: () => [523, 659, 784].forEach((f, i) => tone(f, i * .08, .2)),
  big: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .09, .3, 'square', .08)), sad: () => [330, 311, 294, 262].forEach((f, i) => tone(f, i * .2, i === 3 ? .6 : .2, 'sawtooth', .07)),
  boing: () => tone(180, 0, .35, 'sine', .3, 620), slip: () => tone(900, 0, .6, 'sine', .2, 140), pop: () => { noise(.08, .3, 3000); tone(500, 0, .08, 'sine', .2, 900); },
  crash: () => { noise(.4, .4, 2600); for (let i = 0; i < 6; i++) tone(rnd(700, 1300), i * .03, .08, 'square', .05); }, splash: () => noise(.5, .3, 900), whoosh: () => noise(.3, .14, 700),
  boom: () => { noise(.6, .5, 500); tone(120, 0, .5, 'sine', .4, 40); }, rim: () => tone(320, 0, .12, 'square', .1), swish: () => noise(.25, .22, 5000), vroom: () => tone(70, 0, .8, 'sawtooth', .14, 260),
  splat: () => { noise(.18, .4, 800); tone(200, 0, .2, 'sine', .3, 70); }, drum: () => { for (let i = 0; i < 8; i++) noise(.05, .16, 900, i * .07); },
};
const canSpeak = 'speechSynthesis' in window;
function speak(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/_+/g, 'blank')); u.lang = 'en-US'; u.rate = .85; speechSynthesis.speak(u); } catch (e) {} }

/* ---------- confetti and toasts ---------- */
let bits = [], confRun = false;
function confetti(n = 90) {
  if (calm) return; if (S.virtual) n = Math.ceil(n * .4); /* fast motion smears on video calls */ const c = $('confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  for (let i = 0; i < n; i++) bits.push({ x: rnd(0, c.width), y: rnd(-c.height * .5, 0), vx: rnd(-60, 60), vy: rnd(180, 420), r: rnd(5, 11), a: rnd(0, 6), c: pick([...COLORS, '#ffc91f']) });
  if (confRun) return; confRun = true; let last = performance.now();
  (function f(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; x.clearRect(0, 0, c.width, c.height);
    bits = bits.filter(b => b.y < c.height + 20); for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.a += 5 * dt; x.save(); x.translate(b.x, b.y); x.rotate(b.a); x.fillStyle = b.c; x.fillRect(-b.r, -b.r / 2, b.r * 2, b.r); x.restore(); }
    if (bits.length) requestAnimationFrame(f); else { confRun = false; x.clearRect(0, 0, c.width, c.height); } })(last);
}
let toastT; function toast(html, ms = 1500) { const t = $('toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }

/* ---------- setup screen ---------- */
const btn = (on, attrs, html, cls = 'chip') => `<button class="${cls}" aria-pressed="${!!on}" ${attrs}>${html}</button>`;
// comic panels: picture, two dot colours, size, tilt
const PANEL = { bowling: ['🎳', '#3fb8f0', '#1e9be0', 62, 8], hoops: ['🏀', '#ffb03b', '#ff8a1f', 70, -12], volley: ['🏐', '#ffd84a', '#ffc400', 34, 0], ships: ['🚢', '#58c9a5', '#1fa67a', 38, 0], race: ['🏎️', '#ff7b8a', '#ef4458', 66, 0], tiles: ['🎁', '#b387ef', '#8f58dd', 56, -6], monster: ['👹', '#7fd35c', '#4fae2c', 58, 0], random: ['🎲', '#ff9ccd', '#f0609f', 54, 10] };
function renderGames() {
  const cell = (id, name, blurb, attrs) => { const [e, a, b, w, r] = PANEL[id]; return `<button class="game g-${id}" ${attrs} style="--a:${a};--b:${b};--w:${w}%"><span class="capt">${name}</span><span class="art" aria-hidden="true" style="transform:rotate(${r}deg)">${one(e)}</span><small>${blurb}</small></button>`; };
  $('gameList').innerHTML = GAMES.map(g => cell(g.id, g.name, g.blurb, `role="radio" aria-checked="${S.game === g.id}" data-game="${g.id}"`)).join('') + cell('random', 'Surprise me', 'Pick a game at random', 'data-random="1"');
}
function renderTabs() {
  $('tabs').innerHTML = [['sounds', 'Speech sounds'], ['lang', 'Language'], ['mine', 'My own cards']].map(([k, n]) => `<button role="tab" class="tab" aria-selected="${S.tab === k}" data-tab="${k}">${n}</button>`).join('');
}
const deckChip = (d, text) => btn(S.decks.includes(d.id), `data-deck="${esc(d.id)}"`, `${esc(text || d.name)} <i>${d.cards.length}</i>`);
function renderQuick() {
  const q = $('search').value.trim().toLowerCase(), item = (d, on) => `<button class="pickdeck" aria-pressed="${on}" data-deck="${esc(d.id)}"><b>${esc(d.name)}</b><small>${d.cards.length} cards${on ? ', in the pile' : ''}</small></button>`;
  if (!q) { const mine = S.decks.map(id => DECKS[id]).filter(Boolean), more = ['r:i', 's:i', 'l:i', 'past', 'who', 'sh:i', 'opp'].map(id => DECKS[id]).filter(d => d && !mine.includes(d)); $('quick').innerHTML = mine.map(d => item(d, true)).join('') + more.slice(0, Math.max(0, 4 - mine.length)).map(d => item(d, false)).join(''); return; }
  const toks = q.split(/\s+/), has = (kw, t) => t.length < 3 ? kw.split(/[^a-z]+/).includes(t) : kw.includes(t);
  const decks = Object.values(DECKS).filter(d => toks.every(t => has(d.kw, t))), words = q.length < 3 ? [] : Object.values(DECKS).filter(d => !decks.includes(d) && d.cards.some(c => label(c).toLowerCase().includes(q))).slice(0, 24);
  const list = ds => ds.map(d => item(d, S.decks.includes(d.id))).join('');
  $('quick').innerHTML = list(decks) + (words.length ? `<p>Sets with a card that says “${esc(q)}”</p>${list(words)}` : '') || `<p>Nothing matches “${esc(q)}”. Try a sound (“sh”), a position (“r final”) or a skill (“plurals”).</p>`;
}
function renderLibrary() {
  const L = $('library'); renderTabs();
  if (S.tab === 'sounds') {
    L.innerHTML = [...new Set(SOUNDS.map(s => s.group))].map(g => `<h3>${g}</h3><div class="sounds">${SOUNDS.filter(s => s.group === g).map(s => {
      const ps = ['i', 'm', 'f', 'mix'].filter(p => s[p]), ids = ps.map(p => s.id + ':' + p), all = ids.every(i => S.decks.includes(i));
      return `<div class="sound${ids.some(i => S.decks.includes(i)) ? ' has' : ''}"><b class="${s.name.length > 3 ? 'long' : ''}">${s.name}</b>${s.sub ? `<small>${s.sub}</small>` : ''}<span class="pos">${ps.map(p => btn(S.decks.includes(s.id + ':' + p), `data-deck="${s.id}:${p}" aria-label="${s.name}, ${POS[p]}"`, POS[p])).join('')}${ps.length > 1 ? btn(all, `data-mixed="${s.id}" aria-label="${s.name}, mixed positions"`, 'Mixed') : ''}</span></div>`;
    }).join('')}</div>`).join('');
  } else if (S.tab === 'lang') {
    L.innerHTML = [...new Set(LANGUAGE.map(s => s.group))].map(g => { const ds = LANGUAGE.filter(d => d.group === g), all = ds.every(d => S.decks.includes(d.id));
      return `<div class="row head"><h3>${g}</h3>${btn(all, `data-group="${g}"`, all ? 'Remove all' : 'Add all')}</div><div class="skills">${ds.map(d => `<button class="skill" aria-pressed="${S.decks.includes(d.id)}" data-deck="${d.id}">${one(graphemes(DECKS[d.id].cards[0].pic.replace(/^scene:\w+:/, ''))[0])}<span><b>${d.name}</b><small>${DECKS[d.id].cards.length} cards</small></span></button>`).join('')}</div>`; }).join('');
  } else {
    L.innerHTML = `<div class="mine"><div class="sets">${S.sets.map(s => `<div class="set">${deckChip(DECKS[s.id])}<button class="btn plain small" data-edit="${s.id}">Edit</button><button class="btn plain small" data-del="${s.id}">Delete</button></div>`).join('') || '<p class="note">No sets yet. Type one below, for example this week’s words for one student.</p>'}</div>
      <form id="setForm"><input type="hidden" id="setId"><label for="setName">Name of the set</label><input id="setName" maxlength="50" placeholder="Tuesday group: SH words" required>
      <label for="setText">One card on each line</label><textarea id="setText" rows="7" placeholder="shark&#10;shiny shoe 👟&#10;What do you wear on your feet? = shoes" required></textarea>
      <p class="note">Words we know get a picture by themselves. For others, add an emoji after the word. For a question with an answer, put = between them. Sets are saved on this device only; to move one, copy its text to the other device.</p>
      <div class="row"><button class="btn">Save set</button><button type="button" class="btn plain" data-cancel hidden>Cancel editing</button></div></form></div>`;
  }
}
let showAll = false;
function renderPile() {
  const all = pile(true), on = pile(), lang = all.some(c => c.lv), words = all.some(c => c.word), lim = showAll ? 1e9 : 24;
  $('chosen').innerHTML = S.decks.map(id => DECKS[id]).filter(Boolean).map(d => `<button class="chip x" aria-pressed="true" data-deck="${esc(d.id)}" aria-label="Remove ${esc(d.name)}">${esc(d.name)} ×</button>`).join('');
  $('pileOpts').innerHTML = (words ? opt('Say words', 'level', [['word', 'As a word'], ['phrase', 'In a phrase'], ['sentence', 'In a sentence']]) + opt('Silly voices', 'silly', [[true, 'On'], [false, 'Off']]) : '') +
    (lang ? opt('Language level', 'grade', [[0, 'All'], [1, 'Grades 1–2'], [2, 'Grades 3–5'], [3, 'Grades 6–7']]) : '');
  $('pileNote').textContent = all.length ? `${on.length} of ${all.length} cards are in. Tap a card to take it out or put it back.` : S.decks.length ? 'No cards at this language level. Pick another level.' : 'The pile is empty. Pick a sound or a skill above.';
  $('pile').innerHTML = all.slice(0, lim).map(c => `<button class="thumb" aria-pressed="${!S.off.includes(c.id)}" data-card="${esc(c.id)}">${pics(c.pic)}<span>${esc(label(c))}</span></button>`).join('');
  $('morePile').hidden = all.length <= 24; $('morePile').textContent = showAll ? 'Show fewer cards' : `Show all ${all.length} cards`;
  renderStart();
}
const opt = (name, key, list) => `<div class="opt" role="group" aria-label="${name}"><span>${name}</span>${list.map(([v, n]) => btn(S[key] === v, `data-opt="${key}" data-v='${JSON.stringify(v)}'`, n)).join('')}</div>`;
function renderTeams() {
  $('teamCount').innerHTML = [1, 2, 3, 4, 5, 6].map(n => btn(S.count === n, `data-count="${n}"`, n === 1 ? '1 player' : n + ' teams')).join('');
  $('teamList').innerHTML = S.teams.slice(0, S.count).map((t, i) => `<div class="team" style="--c:${teamColor(i)}"><button class="face" data-maker="${i}" aria-label="Change the character for ${esc(t.name)}">${one(teamPic(i))}</button><div><label for="tn${i}">${S.count === 1 ? 'Player' : 'Team ' + (i + 1)} name</label><input id="tn${i}" data-name="${i}" maxlength="24" autocomplete="off" value="${esc(t.name)}"><button class="btn small" data-maker="${i}">Customize character</button></div></div>`).join('');
  $('settings').innerHTML = opt('Game length', 'length', [['short', 'Short'], ['medium', 'Medium'], ['long', 'Long']]) + opt('Power-ups', 'pranks', [['wild', 'Wild: can lose points'], ['nice', 'Nice ones only'], ['off', 'Off']]) + (S.virtual ? '' : opt('Aiming speed', 'speed', [['chill', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast']]));
  renderStart();
}
function renderMode() {
  $('mode').innerHTML = [[true, 'Virtual'], [false, 'In person']].map(([v, n]) => `<button aria-pressed="${S.virtual === v}" data-mode="${v}">${n}</button>`).join('');
  $('modeLine').textContent = S.virtual ? 'Students call it out, you click' : 'Students tap and aim'; $('modeTip').hidden = !S.virtual;
}
function renderStart() {
  const n = pile().length, g = GAMES.find(g => g.id === S.game), ds = S.decks.map(d => DECKS[d]?.name).filter(Boolean);
  $('startInfo').innerHTML = `<b>${g.name}</b> <span>${n ? esc(ds.slice(0, 2).join(', ') + (ds.length > 2 ? ` and ${ds.length - 2} more` : '')) + `, ${n} cards` : 'Pick some cards first'}, ${S.count === 1 ? '1 player' : S.count + ' teams'}</span>`;
  $('barTeams').innerHTML = S.teams.slice(0, S.count).map((t, i) => `<button data-maker="${i}" style="--c:${teamColor(i)}" aria-label="Customize ${esc(t.name)}">${one(teamPic(i))}<span>${esc(t.name)}</span></button>`).join('');
  $('start').disabled = $('flip').disabled = !n; save();
}
function toggleDeck(id) { S.decks = S.decks.includes(id) ? S.decks.filter(d => d !== id) : [...S.decks, id]; }
function refresh() { renderQuick(); renderLibrary(); renderPile(); }

function homeEvents() {
  $('home').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; let done = true;
    // redrawing replaces the button, so remember it and give the focus back
    const key = Object.keys(d)[0], sel = key && `[data-${key}="${CSS.escape(d[key])}"]${d.v ? `[data-v='${d.v}']` : ''}`, host = b.parentElement.closest('[id]')?.id;
    if (d.mode) { S.virtual = d.mode === 'true'; save(); renderMode(); renderTeams(); }
    else if (d.random) { S.game = pick(GAMES.filter(g => g.id !== S.game)).id; renderGames(); renderStart(); }
    else if (d.game) { S.game = d.game; renderGames(); renderStart(); }
    else if (d.tab) { S.tab = d.tab; renderLibrary(); save(); }
    else if (d.deck) { toggleDeck(d.deck); refresh(); }
    else if (d.mixed) { const ids = Object.keys(DECKS).filter(i => i.startsWith(d.mixed + ':')), all = ids.every(i => S.decks.includes(i)); S.decks = S.decks.filter(i => !ids.includes(i)).concat(all ? [] : ids); refresh(); }
    else if (d.group) { const ids = LANGUAGE.filter(l => l.group === d.group).map(l => l.id), all = ids.every(i => S.decks.includes(i)); S.decks = S.decks.filter(i => !ids.includes(i)).concat(all ? [] : ids); refresh(); }
    else if (d.card) { S.off = S.off.includes(d.card) ? S.off.filter(c => c !== d.card) : [...S.off, d.card]; renderPile(); }
    else if (d.opt) { S[d.opt] = JSON.parse(d.v); renderPile(); renderTeams(); }
    else if (d.count) { S.count = +d.count; renderTeams(); }
    else if (d.maker) { openMaker(+d.maker); done = false; }
    else if (d.edit) { const s = S.sets.find(s => s.id === d.edit); $('setId').value = s.id; $('setName').value = s.name; $('setText').value = s.text; document.querySelector('[data-cancel]').hidden = false; $('setName').focus(); done = false; }
    else if ('cancel' in d) renderLibrary();
    else if (d.del) { ask(`Delete “${S.sets.find(s => s.id === d.del).name}”?`, 'Delete set', () => { S.sets = S.sets.filter(s => s.id !== d.del); S.decks = S.decks.filter(x => x !== d.del); buildDecks(); refresh(); }); done = false; }
    else done = false;
    if (done) { sfx.tap(); if (sel && !b.isConnected) (host && $(host)?.querySelector(sel) || document.querySelector(sel))?.focus({ preventScroll: true }); }
  });
  $('teamList').addEventListener('input', e => { if (e.target.dataset.name) { S.teams[e.target.dataset.name].name = e.target.value; registerChar(+e.target.dataset.name); renderStart(); } });
  $('search').addEventListener('input', renderQuick);
  $('browse').onclick = () => document.querySelector('.targets').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  $('library').addEventListener('submit', e => { e.preventDefault(); const id = $('setId').value || 'mine' + Date.now(), s = { id, name: $('setName').value.trim(), text: $('setText').value };
    if (!s.name || !s.text.trim()) return; S.sets = S.sets.some(x => x.id === id) ? S.sets.map(x => x.id === id ? s : x) : [...S.sets, s]; if (!S.decks.includes(id)) S.decks.push(id); buildDecks(); refresh(); toast('Saved and added to the pile'); });
  $('clearPile').onclick = () => { S.decks = []; S.off = []; refresh(); };
  $('morePile').onclick = () => { showAll = !showAll; renderPile(); };
  $('start').onclick = () => startGame(); $('flip').onclick = flipThrough;
  $('quit').onclick = () => ask('Leave this game?', 'Leave game', goHome);
  $('finish').onclick = () => ask('Finish now and see who won?', 'Finish game', () => E && endGame());
  $('mute').onclick = () => { S.sound = !S.sound; save(); muteLabel(); };
  $('full').onclick = () => { try { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => toast('Full screen isn’t allowed here')); } catch (e) { toast('Full screen isn’t available here'); } };
  $('scores').addEventListener('click', e => { const b = e.target.closest('[data-team]'); if (b) editScore(+b.dataset.team); });
}
const muteLabel = () => { $('mute').textContent = S.sound ? 'Sound on' : 'Sound off'; };

/* ---------- dialogs. #dialog sits above the card in #overlay ---------- */
const over = $('overlay'), dlg = $('dialog');
let backTo = null;
function openDlg(html) { backTo = document.activeElement; dlg.innerHTML = `<div class="box small-box" role="dialog" aria-modal="true">${html}</div>`; dlg.hidden = false; dlg.querySelector('button')?.focus(); }
function closeDlg() { const made = MK; MK = null; dlg.hidden = true; dlg.innerHTML = ''; if (made) { renderTeams(); if (!E) $('teamList').querySelector(`[data-maker="${made.i}"]`)?.focus({ preventScroll: true }); } if (backTo?.isConnected) backTo.focus({ preventScroll: true }); }
function ask(text, yes, fn) { openDlg(`<h2>${esc(text)}</h2><div class="row center"><button class="btn" id="dNo">Go back</button><button class="btn hot" id="dYes">${yes}</button></div>`); $('dNo').onclick = closeDlg; $('dYes').onclick = () => { closeDlg(); fn(); }; }
function editScore(i) {
  if (!E) return;
  const t = E.teams[i]; openDlg(`<h2>${esc(t.name)}</h2><p class="score-now" id="sNow">${t.score}</p><div class="row center">${[-5, -1, 1, 5].map(n => `<button class="btn plain" data-n="${n}">${n > 0 ? '+' : '−'}${Math.abs(n)}</button>`).join('')}</div><div class="row center"><button class="btn plain" id="dMake">Customize character</button><button class="btn" id="dNo">Done</button></div>`);
  $('dMake').onclick = () => { closeDlg(); openMaker(i); };
  dlg.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { E.add(t, +b.dataset.n); $('sNow').textContent = t.score; }); $('dNo').onclick = closeDlg;
}
// Teacher keys: O = OK, N = save for later, H = hear, A = answer, 1-3 = mystery box or team
addEventListener('keydown', e => { if (over.hidden || !dlg.hidden || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return; const k = e.key.toLowerCase(), act = { o: 'ok', n: 'work', h: 'hear', a: 'answer' }[k]; const b = act ? over.querySelector(`[data-act="${act}"]`) : /^[1-6]$/.test(k) ? over.querySelectorAll('.gift[data-n],.pickteam')[k - 1] : null; if (b) { e.preventDefault(); b.click(); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.hidden) closeDlg(); });

/* ---------- practice card ---------- */
const STYLES = ['Say it like a robot', 'Whisper it like a secret', 'Say it like a grumpy pirate', 'Say it in a teeny tiny mouse voice', 'Say it like a superhero', 'Say it in slow motion', 'Sing it like an opera star', 'Say it like a sleepy bear', 'Say it with your hands on your head', 'Say it like a queen', 'Say it standing on one foot', 'Say it to your pet dragon'];
const PHRASES = ['The magic word is ___.', 'My robot said ___.', 'I whispered ___ to a llama.', 'The alien wrote ___ on the moon.', 'My grandpa yelled ___!', 'The secret password is ___.', 'A pirate painted ___ on the ship.', 'The parrot keeps saying ___.', 'I wrote ___ in ketchup.', 'The wizard shouted ___!'];
function cardHTML(c, head, buttons) {
  const phrase = c.word && S.level === 'phrase' ? esc(pick(PHRASES)).replace('___', `<mark>${esc(c.word)}</mark>`) : '';
  const how = c.word ? (S.level === 'sentence' ? 'Make up a sentence with this word' : S.silly && Math.random() < .35 ? pick(STYLES) : S.level === 'phrase' ? 'Say the whole sentence 3 times' : 'Say it 3 times') : '';
  const burst = '<svg class="burst-bg" aria-hidden="true" viewBox="0 0 560 520"><path d="M280 10L330 100 430 40 430 150 545 160 460 245 550 330 435 350 440 470 335 420 280 512 225 420 120 470 125 350 10 330 100 245 15 160 130 150 130 40 230 100Z"/></svg>';
  return `<div class="card" role="dialog" aria-modal="true" aria-label="Practice card">
    <div class="panel card-pic">${burst}${pics(c.pic) || `<span class="bigword">${esc((c.word || c.q)[0].toUpperCase())}</span>`}<h2 class="capt">${head.title}</h2></div>
    <div class="bubble"><p class="from">${esc(c.deck || (c.sound.length < 6 ? c.sound + ' sound' : c.sound))}</p>
      <p class="${c.word ? 'word' : 'question'}">${esc(label(c)).replace(/_+/g, '<span class="blank"></span>')}</p>
      ${phrase ? `<p class="phrase">${phrase}</p>` : ''}${how ? `<p class="how">${how}!</p>` : ''}${c.a ? `<p class="answer" hidden>${esc(c.a)}</p>` : ''}</div>
    <div class="card-tools">${c.word ? `<div class="reps" role="group" aria-label="Count each try">${['Pow!', 'Zap!', 'Boom!'].map((w, n) => `<button data-rep="${n + 1}" aria-pressed="false" aria-label="Try ${n + 1}">${w}</button>`).join('')}</div>` : ''}
      <div class="row">${canSpeak ? '<button class="btn plain small" data-act="hear">Hear it</button>' : ''}${c.a ? '<button class="btn plain small" data-act="answer">Show answer</button>' : ''}${buttons.extra || ''}</div></div>
    <p class="panel next">${head.note}</p><div class="acts">${buttons.main}</div></div>`;
}
function wireCard(c, on) {
  over.hidden = false; over.classList.add('page'); over.scrollTop = 0; over.querySelector('.hot')?.focus({ preventScroll: true });
  over.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.rep) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); if (on) sfx.star(+b.dataset.rep); return; }
    const a = b.dataset.act; if (a === 'hear') return speak(c.word || c.q); if (a === 'answer') { const p = over.querySelector('.answer'); p.hidden = !p.hidden; b.textContent = p.hidden ? 'Show answer' : 'Hide answer'; return; }
    if (a) on(a);
  };
}
const closeOver = () => { over.hidden = true; over.classList.remove('page'); over.onclick = null; over.innerHTML = ''; try { speechSynthesis.cancel(); } catch (e) {} };
function flipThrough() {
  const cs = shuffle(pile()); let i = 0;
  const show = () => { over.innerHTML = cardHTML(cs[i], { title: 'Practice time!', note: `Card ${i + 1} of ${cs.length}` }, { extra: '<button class="btn plain small" data-act="close">Close</button>', main: `<button class="btn" data-act="back" ${i ? '' : 'disabled'}>Back</button><button class="btn hot big" data-act="next">${i < cs.length - 1 ? 'Next card' : 'All done'}</button>` });
    wireCard(cs[i], a => { if (a === 'back') i--; else if (a === 'next') { sfx.good(); i++; } if (a === 'close' || i >= cs.length) { closeOver(); $('flip').focus(); if (i >= cs.length) confetti(); } else show(); }); };
  show();
}

/* ---------- power-ups ---------- */
// bad: can take points away. rival: needs another team.
const others = t => E.teams.filter(x => x !== t);
const leader = t => others(t).reduce((a, b) => b.score > a.score ? b : a);
const POWERS = [
  { id: 'double', pic: '🎩', name: 'Double Trouble', say: 'Everything you score this turn counts twice!', do: t => { t.mult = 2; } },
  { id: 'triple', pic: '🌶️', name: 'Super Spicy Pepper', say: 'Your tongue is on fire! This turn counts three times!', rare: 1, do: t => { t.mult = 3; } },
  { id: 'again', pic: '🦘', name: 'Kangaroo Bounce', say: 'Boing! You get an extra turn after this one!', do: t => { t.extra = 1; } },
  { id: 'toilet', pic: '🚽', name: 'The Golden Toilet', say: 'It is shiny. It is clean. It is worth 7 points!', do: t => E.add(t, 7) },
  { id: 'llama', pic: '🦙', name: 'Llama Drama', say: 'A llama likes your haircut. Plus 4 points!', do: t => E.add(t, 4) },
  { id: 'sock', pic: '🧦', name: 'Stinky Sock Shield', say: 'So stinky! The next prank on your team will bounce off.', wild: 1, rival: 1, do: t => { t.shield = true; } },
  { id: 'pizza', pic: '🍕', name: 'Pizza Party', say: 'Pizza for everyone! All teams get 3 points.', rival: 1, do: () => E.teams.forEach(x => E.add(x, 3)) },
  { id: 'rocket', pic: '🚀', name: 'Comeback Rocket', say: 'The team in last place blasts off with 6 points!', rival: 1, do: () => E.add(E.teams.reduce((a, b) => b.score < a.score ? b : a), 6) },
  { id: 'dance', pic: '🪩', name: 'Disco Emergency', say: 'Everybody dance for 5 seconds! Then your team gets 5 points.', do: t => E.add(t, 5) },
  { id: 'burp', pic: '🐸', name: 'Frog Burp', say: 'Do your best frog croak for 3 points. RIBBIT!', do: t => E.add(t, 3) },
  { id: 'thief', pic: '🦝', name: 'Sneaky Raccoon', say: 'Pick a team. The raccoon steals 4 points for you!', bad: 1, rival: 1, choose: 1, do: (t, v) => prank(v, () => { const n = Math.min(4, v.score); E.add(v, -n); E.add(t, n); }) },
  { id: 'banana', pic: '🍌', name: 'Banana Peel', say: 'Pick a team to go WHOOPS and lose 3 points.', bad: 1, rival: 1, choose: 1, do: (t, v) => prank(v, () => { E.add(v, -3); sfx.slip(); }) },
  { id: 'swap', pic: '🎪', name: 'Swaparoo', say: 'Pick a team and swap scores with them!', bad: 1, rival: 1, choose: 1, rare: 1, do: (t, v) => prank(v, () => { const a = t.score, b = v.score; E.add(t, b - a); E.add(v, a - b); }) },
  { id: 'poop', pic: '💩', name: 'Pigeon Surprise', say: 'Splat! A pigeon flew over your team. Lose 2 points.', bad: 1, do: t => { prank(t, () => E.add(t, -2)); sfx.splat(); } },
  { id: 'tax', pic: '👑', name: 'Royal Snack Tax', say: 'The leading rival pays you 3 points for snacks!', bad: 1, rival: 1, do: t => { const v = leader(t); prank(v, () => { const n = Math.min(3, v.score); E.add(v, -n); E.add(t, n); }); } },
];
function prank(v, fn) { if (v.shield) { v.shield = false; toast(`${one('🧦')} The stinky sock blocked it!`, 2000); sfx.boing(); renderScores(); } else fn(); }
function choosePower() {
  const solo = E.teams.length < 2, coop = E.game.coop;
  const ok = POWERS.filter(p => !(p.rival && (solo || coop)) && !((p.bad || p.wild) && S.pranks !== 'wild') && !(coop && p.bad) && !(p.id === 'again' && E.cur.extra) && !(E.game.noMult && /double|triple/.test(p.id)));
  const pool = ok.filter(p => p.id !== E.lastPower).flatMap(p => p.rare ? [p] : [p, p]); const p = pick(pool); E.lastPower = p.id; return p;
}
function mystery(t, p = choosePower(), closed = true) {
  return new Promise(res => {
    over.hidden = false; const me = E;
    const open = () => { sfx.big();
      const rivals = p.choose ? others(t) : [];
      over.innerHTML = `<div class="box power" role="dialog" aria-modal="true" style="--c:${t.color}"><div class="burst">${one(p.pic, 'pop')}</div><h2>${p.name}</h2><p>${p.say}</p><div class="row center">${rivals.length ? rivals.map((r, i) => `<button class="btn pickteam" style="--c:${r.color}" data-v="${i}">${S.virtual ? i + 1 + '. ' : ''}${one(r.pic)} ${esc(r.name)}</button>`).join('') : '<button class="btn hot big" data-ok>OK!</button>'}</div></div>`;
      over.querySelector('button').focus({ preventScroll: true });
      over.onclick = e => { const b = e.target.closest('button'); if (!b || me !== E) return; closeOver(); p.do(t, rivals[b.dataset.v]); renderScores(); setTimeout(res, 500); };
    };
    if (!closed) return open();
    sfx.drum(); over.innerHTML = `<div class="box power" role="dialog" aria-modal="true" style="--c:${t.color}"><h2>Mystery box!</h2>${S.virtual ? `<div class="gifts">${[1, 2, 3].map(n => `<button class="gift" data-n="${n}" aria-label="Open box ${n}">${one('🎁')}<b>${n}</b></button>`).join('')}</div><p>${esc(t.name)}, say a number to open a box</p>` : `<button class="gift" aria-label="Open the mystery box">${one('🎁')}</button><p>${esc(t.name)}, tap to open it</p>`}</div>`;
    over.querySelector('button').focus({ preventScroll: true }); over.onclick = e => { if (e.target.closest('button')) open(); };
  });
}

/* ---------- turns ---------- */
let E = null; // the game being played
const SPEED = () => ({ chill: .6, normal: 1, fast: 1.45 }[S.speed]);
const LEN = (a, b, c) => ({ short: a, medium: b, long: c }[S.length]);
const plus = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
function renderScores() {
  if (!E) return;
  $('scores').innerHTML = E.teams.map((t, i) => `<button class="score${t === E.cur ? ' now' : ''}" data-team="${i}" style="--c:${t.color}" aria-label="${esc(t.name)}: ${t.score} points. Change score">${one(t.pic)}<span><small>${esc(t.name)}</small><b>${t.score}</b></span>${t.shield ? one('🧦', 'badge') : ''}${t.mult > 1 ? `<em>×${t.mult}</em>` : ''}</button>`).join('');
  $('scores').querySelector('.now')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function startGame() {
  const game = Object.create(GAMES.find(g => g.id === S.game));
  E = { game, round: 1, teams: S.teams.slice(0, S.count).map((t, i) => ({ name: t.name.trim() || NAMES[i], pic: teamPic(i), color: teamColor(i), score: 0, shown: 0, mult: 1, extra: 0, said: 0, ok: 0, work: [] })), cards: [], sinceBox: 0,
    add(t, n) { t.score = Math.max(0, t.score + n); if (game.cap) t.score = Math.min(game.cap, t.score); renderScores(); },
    async give(t, n, text) { await alive(this); const k = n > 0 ? n * t.mult : n; this.add(t, k); if (k > 0) { k >= 8 ? (sfx.big(), confetti(50)) : sfx.good(); } toast(`${one(t.pic)} ${text ? esc(text) + ' ' : ''}<b>${plus(k)}</b>`); await wait(900); await alive(this); return k; } };
  E.cur = E.teams[0]; $('home').hidden = true; $('play').hidden = false; $('board').innerHTML = ''; $('board').className = 'board ' + game.id; scrollTo(0, 0); muteLabel(); renderScores();
  game.setup($('board'), E); loop(E);
}
function nextCard() { if (!E.cards.length) { E.cards = shuffle(pile()); if (E.cards.length > 1 && E.cards.at(-1).id === E.lastCard) E.cards.reverse(); } const c = E.cards.pop(); E.lastCard = c.id; return c; }
function askCard(t) {
  return new Promise(res => { const me = E; let c;
    const show = () => { c = nextCard(); const last = E.game.rounds ? `Round ${E.round} of ${E.game.rounds}` : `Round ${E.round}`;
      over.innerHTML = cardHTML(c, { title: `${one(t.pic)} ${esc(t.name)}, go!`, note: `<b>${last}</b> <span>Next up: ${E.game.name}</span>` }, { extra: `<button class="btn plain small" data-act="skip">Different card</button><button class="btn plain small" data-act="work">${S.virtual ? 'Save for later' : 'Needs more practice'}</button>`, main: `<button class="btn hot big" data-act="ok">OK, take your turn!</button>` });
      wireCard(c, a => { if (me !== E) return; if (a === 'skip') return show(); t.said++; if (a === 'ok') t.ok++; else t.work.push(label(c)); closeOver(); sfx.good(); res(); }); };
    show(); });
}
// Leaving a game drops E; a promise that never resolves then stops this loop.
const alive = me => me === E ? null : new Promise(() => {});
async function loop(me) {
  await wait(500); await alive(me);
  for (let i = 0; ; i++) {
    const t = me.cur = me.teams[i % me.teams.length]; me.round = Math.floor(i / me.teams.length) + 1; t.mult = 1; t.extra = 0;
    if (me.game.rounds && me.round > me.game.rounds) break;
    renderScores(); await askCard(t); await alive(me);
    if (S.pranks !== 'off' && !me.game.ownBoxes && (++me.sinceBox > 3 || Math.random() < .3) && i > 0) { me.sinceBox = 0; await mystery(t); await alive(me); }
    for (let go = 0; go < 2 && !me.game.over(); go++) { if (go) { if (!t.extra) break; toast(`${one('🦘')} Extra turn!`, 1200); await wait(1200); await alive(me); } await me.game.turn(t, me); await alive(me); }
    t.mult = 1; if (me.game.over()) break; await wait(500); await alive(me);
  }
  endGame();
}
const AWARDS = [['🗣️', 'Loudest Lungs'], ['🧦', 'Freshest Socks'], ['🤪', 'Silliest Voices'], ['🧠', 'Biggest Brains'], ['🕺', 'Best Dance Moves'], ['🥒', 'Coolest Cucumbers'], ['🦸', 'Super Speakers'], ['🧀', 'Cheesiest Grins']];
function endGame() {
  const e = E; E = null; e.game.stop?.(); $('play').hidden = false; closeDlg();
  const rank = [...e.teams].sort((a, b) => b.score - a.score), top = rank[0].score, win = rank.filter(t => t.score === top), aw = shuffle(AWARDS), coop = e.game.coop;
  const title = coop ? (e.game.over() ? 'You beat the monster!' : 'The monster is getting tired!') : e.teams.length === 1 ? `${top} points! Amazing!` : win.length > 1 ? 'It’s a tie!' : `Winner: ${win[0].name}!`;
  over.hidden = false; over.innerHTML = `<div class="box end" role="dialog" aria-modal="true"><h2>${esc(title)}</h2><div class="podium">${rank.map((t, i) => { const p = coop ? 1 : rank.findIndex(r => r.score === t.score) + 1; return `<div class="p${Math.min(p, 4)}" style="--c:${t.color}">${one(t.pic)}<b>${esc(t.name)}</b><span class="step">${t.score}</span><small>${one(aw[i][0])} ${aw[i][1]}</small></div>`; }).join('')}</div>
    <h3>Practice notes</h3>${S.virtual ? '<button class="btn plain" data-a="notes">Show notes (students may see your screen)</button>' : ''}<div class="scroll"${S.virtual ? ' hidden' : ''}><table><thead><tr><th>Team</th><th>Cards</th><th>OK</th><th>Needs more practice</th></tr></thead><tbody>${e.teams.map(t => `<tr><td>${esc(t.name)}</td><td>${t.said}</td><td>${t.ok}</td><td>${esc([...new Set(t.work)].join(', ')) || 'None marked'}</td></tr>`).join('')}</tbody></table></div>
    <div class="row center"><button class="btn plain" data-a="copy">Copy notes</button><button class="btn" data-a="home">New game</button><button class="btn hot big" data-a="again">Play again</button></div></div>`;
  over.querySelector('[data-a=again]').focus({ preventScroll: true }); sfx.big(); confetti(200);
  over.onclick = ev => { const a = ev.target.closest('button')?.dataset.a; if (a === 'notes') { over.querySelector('.scroll').hidden = false; ev.target.closest('button').remove(); } else if (a === 'again') { closeOver(); startGame(); } else if (a === 'home') { closeOver(); goHome(); }
    else if (a === 'copy') { const s = `Practiced: ${S.decks.map(d => DECKS[d]?.name).filter(Boolean).join(', ')}\n` + e.teams.map(t => `${t.name}: ${t.ok} of ${t.said} cards OK. Needs more practice: ${[...new Set(t.work)].join(', ') || 'none marked'}`).join('\n');
      Promise.resolve().then(() => navigator.clipboard.writeText(s)).then(() => toast('Copied'), () => toast('Copying isn’t allowed here. Select the table instead.', 2500)); } };
}
function goHome() { E?.game.stop?.(); E = null; closeOver(); $('play').hidden = true; $('home').hidden = false; $('board').innerHTML = ''; renderTeams(); renderPile(); scrollTo(0, 0); }

function boot() {
  initChars(); buildDecks(); S.decks = S.decks.filter(d => DECKS[d]); if (!GAMES.some(g => g.id === S.game)) S.game = GAMES[0].id;
  new ResizeObserver(([e]) => document.documentElement.style.setProperty('--tb', e.borderBoxSize[0].blockSize + 'px')).observe(document.querySelector('.topbar'));
  renderMode(); renderGames(); renderQuick(); renderLibrary(); renderTeams(); renderPile(); homeEvents();
}

// Character maker. Each team has a look = { base, shape, skin, ... }; it is drawn as an SVG and used everywhere as picture "@0", "@1"...
const ANIMALS = [...new Set([...MASCOTS, '🐶', '🐱', '🐰', '🐻', '🐮', '🐔', '🦉', '🐺', '🐴', '🦝', '🐹', '🐭', '🐙', '🦈', '🐢', '🎃', '👹', '🤡', '⛄', '🍕'])];
const TEAM_COLORS = [...COLORS, '#d92f45', '#0f7c8f', '#5b46c9', '#4f7d1c', '#8a5a34', '#3d4a66'];
const SKINS = ['#ffdcc2', '#f3c29b', '#d99a6c', '#b06f43', '#8a5230', '#5c3622', '#ffc91f', '#ff9d3b', '#ff6f61', '#ff8fc4', '#b388f5', '#5cb8f2', '#3fd0c0', '#5fce74', '#c4e04f', '#c3c8d8'];
const HAIRS = ['#2b1c18', '#5a3420', '#a35d2a', '#e0a83c', '#f6dc8a', '#d8462b', '#ff6fb5', '#9b5de5', '#1f9ae0', '#17a673', '#c9ccd8', '#ffffff'];
const INK = '#2d1b4e';
const shadeOf = (h, k = .28) => '#' + [1, 3, 5].map((i, j) => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + [45, 27, 78][j] * k).toString(16).padStart(2, '0')).join('');
const ci = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const pa = (d, c, more = '') => `<path d="${d}" fill="${c}" ${more}/>`;
const li = (d, c = INK, w = 1.1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const both = f => f(-1) + f(1);
let layerN = 0;
// a picture from the emoji set placed inside the drawing; ids are renamed so gradients never clash
const stick = (ch, x, y, w, rot = 0) => { const p = 'l' + layerN++, b = (PICS[ch.replace(/\ufe0f/g, '')] || '').replace(/\bid="([^"]+)"/g, `id="${p}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}$1)`).replace(/href="#([^"]+)"/g, `href="#${p}$1"`); return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${w / 32}) translate(-16 -16)">${b}</g>`; };
const spikes = (n, r1, r2) => 'M' + [...Array(n * 2)].map((_, i) => { const a = i * Math.PI / n, r = i % 2 ? r2 : r1; return (16 + Math.cos(a) * r).toFixed(2) + ' ' + (17 + Math.sin(a) * r).toFixed(2); }).join('L') + 'Z';

const PARTS = {
  shape: { name: 'Head', own: 1, opts: {
    round: ['Round', 'M4 17a12 12 0 1 0 24 0a12 12 0 1 0-24 0Z'], square: ['Square', 'M10.5 5.5h11a6 6 0 0 1 6 6v11a6 6 0 0 1-6 6h-11a6 6 0 0 1-6-6v-11a6 6 0 0 1 6-6Z'],
    egg: ['Egg', 'M16 4.5C23 4.5 26.5 12 26.5 18S22 29.5 16 29.5 5.5 24 5.5 18 9 4.5 16 4.500Z'], blob: ['Ghosty', 'M5 29V16C5 8.5 10 4.5 16 4.500S27 8.5 27 16V29L23.3 26.4 19.7 29 16 26.4 12.3 29 8.7 26.400Z'],
    fuzzy: ['Fuzzy', spikes(18, 13.2, 11)], drop: ['Gumdrop', 'M16 4C20 4 28.5 20 28.5 25S23 29.5 16 29.5 3.5 30 3.5 25 12 4 16 4Z'], heart: ['Heart', 'M16 29.500C6 23 3 17 3 12.500A7 7 0 0 1 16 8.500A7 7 0 0 1 29 12.500C29 17 26 23 16 29.500Z'], bean: ['Wide', 'M10 7H22C27 7 29.5 12 29.5 17.500S27 28 22 28H10C5 28 2.5 23 2.5 17.500S5 7 10 7Z'] } },
  pattern: { name: 'Pattern', own: 1, opts: { none: ['Plain', () => ''], spots: ['Spots', d => ci(8, 10, 2.4, d) + ci(24.5, 12, 2, d) + ci(7, 22, 1.8, d) + ci(25, 23, 2.6, d) + ci(16, 7, 1.5, d)], stripes: ['Stripes', d => [5, 10.5, 26].map(y => pa(`M0 ${y}Q16 ${y + 3} 32 ${y}V${y + 2}Q16 ${y + 5} 0 ${y + 2}Z`, d)).join('')], half: ['Half and half', d => pa('M16 0H32V32H16Z', d)], patch: ['Eye patch', d => ci(21, 14.5, 5.5, d)], belly: ['Light chin', () => `<ellipse cx="16" cy="27" rx="10" ry="8" fill="#fff" opacity=".55"/>`] } },
  ears: { name: 'Ears and horns', own: 1, opts: { none: ['None', () => ''], cat: ['Cat', (c, d) => both(s => pa(`M${16 + s * 4} 8L${16 + s * 11} 0L${16 + s * 12} 13Z`, c) + pa(`M${16 + s * 7} 7L${16 + s * 10.2} 3L${16 + s * 10.6} 10Z`, '#ff9fb5'))], bunny: ['Bunny', c => both(s => `<g transform="rotate(${s * 10} 16 10)"><ellipse cx="${16 + s * 5}" cy="1.5" rx="3" ry="7.5" fill="${c}"/><ellipse cx="${16 + s * 5}" cy="2" rx="1.4" ry="5.5" fill="#ff9fb5"/></g>`)], bear: ['Bear', (c, d) => both(s => ci(16 + s * 9, 7, 4, c) + ci(16 + s * 9, 7, 2, d))], people: ['People', c => both(s => ci(16 + s * 12, 18, 2.6, c))], horns: ['Horns', () => both(s => pa(`M${16 + s * 5} 7Q${16 + s * 12} 6 ${16 + s * 11} -1Q${16 + s * 16} 7 ${16 + s * 10} 11Z`, '#ffe9a8'))], antenna: ['Antennas', (c, d) => both(s => li(`M${16 + s * 4} 8Q${16 + s * 5} 3 ${16 + s * 8} 1`, d, 1.3) + ci(16 + s * 8.3, .6, 2, '#ffc91f'))], uni: ['Unicorn', () => pa('M13.5 7L16.5 -4L18.5 7Z', '#ffc91f') + li('M14 5L18 3.500M15 1.500L17.3 .7', '#ff8a1f', .8)] } },
  eyes: { name: 'Eyes', own: 1, opts: {
    round: ['Round', () => both(s => ci(16 + s * 4.6, 15, 3.2, '#fff') + ci(16 + s * 4.2, 15.4, 1.7, INK) + ci(16 + s * 4.2 + .6, 14.7, .55, '#fff'))], dots: ['Dots', () => both(s => ci(16 + s * 4.3, 15.3, 1.5, INK) + ci(16 + s * 4.3 + .5, 14.8, .45, '#fff'))],
    lash: ['Lashes', () => both(s => ci(16 + s * 4.6, 15, 3, '#fff') + ci(16 + s * 4.2, 15.4, 1.7, INK) + li(`M${16 + s * 2} 13.200Q${16 + s * 4.6} 11 ${16 + s * 7.3} 13.200L${16 + s * 8.8} 12M${16 + s * 6} 12.100L${16 + s * 7} 10.5`, INK, .9))], happy: ['Happy', () => both(s => li(`M${16 + s * 4.5 - 2.3} 16Q${16 + s * 4.5} 12.5 ${16 + s * 4.5 + 2.3} 16`, INK, 1.3))],
    wink: ['Wink', () => ci(11.4, 15, 3.2, '#fff') + ci(11.9, 15.3, 1.7, INK) + li('M18.2 15.500Q20.6 13 23 15.5', INK, 1.3)], one: ['One eye', () => ci(16, 14.5, 5, '#fff') + ci(16, 14.8, 2.5, INK) + ci(17, 13.8, .8, '#fff')], three: ['Three eyes', () => both(s => ci(16 + s * 5, 16, 2.6, '#fff') + ci(16 + s * 5, 16.3, 1.3, INK)) + ci(16, 11.8, 2.8, '#fff') + ci(16, 12.1, 1.4, INK)],
    googly: ['Googly', () => ci(11, 14.5, 4, '#fff') + ci(9.6, 15.9, 1.8, INK) + ci(21, 15, 3, '#fff') + ci(22, 13.9, 1.4, INK)], star: ['Stars', () => both(s => `<g transform="translate(${16 + s * 4.8} 15) scale(.62)">${pa('M0-6L1.8-1.9 6-1.9 2.7.9 3.9 5.2 0 2.7-3.9 5.2-2.7.9-6-1.9-1.8-1.900Z', '#ffc91f', `stroke="${INK}" stroke-width=".9"`)}</g>`)], hearts: ['Hearts', () => both(s => `<g transform="translate(${16 + s * 4.8} 15) scale(.23)">${pa('M0 12C-10 5-13 0-13-5A7 7 0 0 1 0-8A7 7 0 0 1 13-5C13 0 10 5 0 12Z', '#e8274b')}</g>`)],
    grump: ['Grumpy', () => both(s => ci(16 + s * 4.5, 15.5, 2.9, '#fff') + ci(16 + s * 4, 15.9, 1.5, INK) + li(`M${16 + s * 1.7} 13.500L${16 + s * 7.5} 11.2`, INK, 1.5))], sleepy: ['Sleepy', () => both(s => li(`M${16 + s * 4.5 - 2.3} 14.800Q${16 + s * 4.5} 17.5 ${16 + s * 4.5 + 2.3} 14.8`, INK, 1.3))] } },
  nose: { name: 'Nose', own: 1, opts: { none: ['None', () => ''], button: ['Button', (c, d) => ci(16, 18.6, 1.2, d)], clown: ['Clown', () => ci(16, 18.6, 2.2, '#f03a47') + ci(16.7, 17.9, .6, '#fff')], pig: ['Pig', () => `<ellipse cx="16" cy="18.9" rx="3" ry="2.1" fill="#ff8fae"/>` + ci(15, 18.9, .6, '#a83a5c') + ci(17, 18.9, .6, '#a83a5c')], kitty: ['Kitty', () => pa('M14.5 18H17.500L16 20Z', '#ff6f8f')], beak: ['Beak', () => pa('M12.8 18.300Q16 16.3 19.2 18.300L16 22Z', '#ff9d1f')], carrot: ['Carrot', () => pa('M15 17.300L25 19.8 15 20.300Z', '#ff8a1f')] } },
  mouth: { name: 'Mouth', own: 1, opts: {
    smile: ['Smile', () => li('M12 22Q16 25.8 20 22', INK, 1.3)], grin: ['Big grin', () => pa('M11 21.500H21Q20.5 27 16 27T11 21.500Z', '#6b1530') + pa('M11.2 21.500H20.800L20.5 23H11.500Z', '#fff')], tongue: ['Tongue out', () => li('M11.5 22Q16 25 20.5 22', INK, 1.3) + pa('M15.5 23.500H19.500V25.500A2 2 0 0 1 15.5 25.500Z', '#ff6f8f')], fangs: ['Fangs', () => pa('M11 21.700Q16 23.7 21 21.700Q20 26.5 16 26.500T11 21.700Z', '#6b1530') + pa('M12.3 22.200L14.5 22.7 13.3 25ZM19.7 22.200L17.5 22.7 18.7 25Z', '#fff')],
    braces: ['Braces', () => pa('M11 21.500H21Q21 26 16 26T11 21.500Z', '#fff', `stroke="${INK}" stroke-width=".7"`) + li('M11.5 23.400H20.5', '#8fa0b8', .6) + [12.8, 14.9, 17.1, 19.2].map(x => `<rect x="${x - .6}" y="22.8" width="1.2" height="1.2" fill="#1f9ae0"/>`).join('')], oh: ['Oh!', () => `<ellipse cx="16" cy="23.5" rx="2.2" ry="2.7" fill="#6b1530"/>`], smirk: ['Smirk', () => li('M12.5 23.500Q17 24.5 20.5 21.3', INK, 1.3)], gap: ['Missing tooth', () => pa('M11 21.500H21Q20.5 27 16 27T11 21.500Z', '#6b1530') + pa('M11.2 21.500H14.800V23.500H11.600ZM17 21.500H20.800L20.4 23.500H17Z', '#fff')], wavy: ['Wobbly', () => li('M11 23.200Q12.7 21.2 14.4 23.200T17.7 23.200T21 23.2', INK, 1.2)] } },
  paint: { name: 'Face paint', opts: { none: ['None', () => ''], blush: ['Rosy cheeks', () => both(s => `<ellipse cx="${16 + s * 8}" cy="20" rx="2.2" ry="1.5" fill="#ff5f7e" opacity=".6"/>`)], freckles: ['Freckles', () => both(s => [[7, 19], [8.7, 20], [7.2, 21]].map(([x, y]) => ci(16 + s * x, y, .5, '#8a4a2a')).join(''))], whiskers: ['Whiskers', () => both(s => li(`M${16 + s * 7} 19.500L${16 + s * 12} 18.300M${16 + s * 7} 21L${16 + s * 12} 21.5`, INK, .7))], bolt: ['Lightning', () => pa('M22 17.500L19.7 21H21.500L20.5 24.5 24.5 20H22.500L24 17.500Z', '#ffc91f', `stroke="${INK}" stroke-width=".4"`)], heart: ['Heart', () => `<g transform="translate(23.5 20.5) scale(.16)">${pa('M0 12C-10 5-13 0-13-5A7 7 0 0 1 0-8A7 7 0 0 1 13-5C13 0 10 5 0 12Z', '#e8274b')}</g>`], stache: ['Mustache', () => pa('M16 20.500Q13 18.5 11 21Q9.5 22.5 8 21Q9 24.5 12.5 23.500Q15 23 16 21.500Q17 23 19.5 23.500Q23 24.5 24 21Q22.5 22.5 21 21Q19 18.5 16 20.500Z', '#3a2318')] } },
  // hair: [name, in front, behind]
  hair: { name: 'Hair', opts: { none: ['None', () => ''],
    short: ['Short', c => pa('M4 14C3 5 10 2 16 2S29 5 28 14Q26 10 22 9Q14 11 9 9Q6 11 4 14Z', c)], bangs: ['Bangs', c => pa('M4 17C2 5 9 2 16 2S30 5 28 17L26 11.500H6Z', c)], swoop: ['Swoop', c => pa('M4 14C3 4 12 0 20 1Q29 3 28 14Q25 8 19 8Q12 13 4 14Z', c)],
    curls: ['Curls', c => [[5, 12, 3.5], [7, 7, 3.8], [12, 4.2, 4], [18, 3.5, 4], [24, 6, 3.9], [27, 11, 3.5]].map(q => ci(...q, c)).join('')], puff: ['Big puff', () => '', c => ci(16, 10, 13.5, c) + ci(5, 14, 6, c) + ci(27, 14, 6, c)], spike: ['Spiky', c => pa('M4 14L2 6 8 8 8 0 13.5 5 17-2 19.5 5 25.5 0 25 8 31 6 28 14Q22 8 16 8.500T4 14Z', c)],
    mohawk: ['Mohawk', c => pa('M12.5 9Q9 0 13-3Q16-5 19-3Q23 0 19.5 9Q16 7.5 12.5 9Z', c)], long: ['Long', c => pa('M4 14C3 5 10 2 16 2S29 5 28 14Q22 11 16 6Q10 11 4 14Z', c), c => pa('M2.5 31V14C2.5 4 9 1 16 1S29.5 4 29.5 14V31Z', c)], tails: ['Pigtails', c => pa('M4 14C3 5 10 2 16 2S29 5 28 14Q22 11 16 6Q10 11 4 14Z', c), c => both(s => `<ellipse cx="${16 + s * 13}" cy="18" rx="3.5" ry="8" fill="${c}" transform="rotate(${-s * 14} ${16 + s * 13} 12)"/>` + ci(16 + s * 12, 11, 1.8, '#ff4f5e'))],
    bun: ['Top bun', c => pa('M4 14C3 5 10 2 16 2S29 5 28 14Q22 8 16 8T4 14Z', c), c => ci(16, 0, 4.5, c)], braids: ['Braids', c => pa('M4 14C3 5 10 2 16 2S29 5 28 14Q22 11 16 6Q10 11 4 14Z', c), c => both(s => [14, 18, 22, 26].map((y, i) => ci(16 + s * 13, y, 3 - i * .3, c)).join('') + ci(16 + s * 13, 28.7, 1.2, '#ffc91f'))] } },
  hat: { name: 'Hat', opts: { none: ['None', () => ''], ...Object.fromEntries([['🎩', 'Top hat', 16, 1, 17], ['👑', 'Crown', 16, 2.5, 16], ['🧢', 'Cap', 16, 4, 21], ['👒', 'Sun hat', 16, 3, 24], ['⛑️', 'Helmet', 16, 3, 20], ['🎓', 'Graduate', 16, 3, 22], ['🎀', 'Bow', 23, 5, 13, 18], ['🌸', 'Flower', 24, 7, 10], ['🍄', 'Mushroom', 16, 1, 18], ['🍕', 'Pizza', 16, 1, 16, 180], ['🍩', 'Donut', 16, 3, 15], ['🐔', 'Chicken', 16, -.5, 15], ['🚽', 'Toilet', 16, -.5, 15], ['🌈', 'Rainbow', 16, 2, 22], ['🦀', 'Crab', 16, 1, 16]].map(([e, n, x, y, w, r]) => [e, [n, () => stick(e, x, y, w, r)]])) } },
  eyewear: { name: 'Glasses', opts: { none: ['None', () => ''], glasses: ['Glasses', () => stick('👓', 16, 15.5, 19)], shades: ['Shades', () => stick('🕶️', 16, 15.5, 20)], goggles: ['Goggles', () => stick('🥽', 16, 15.5, 20)], hero: ['Hero mask', () => pa('M4.5 11.500Q16 9 27.5 11.500Q28 19 21.5 19Q18 19 16 16.500Q14 19 10.5 19Q4 19 4.5 11.500ZM11.4 12.700A2.6 2.6 0 1 0 11.4 17.900A2.6 2.6 0 1 0 11.4 12.700ZM20.6 12.700A2.6 2.6 0 1 0 20.6 17.900A2.6 2.6 0 1 0 20.6 12.700Z', '#e0274b', 'fill-rule="evenodd"')], patch: ['Pirate patch', () => li('M4.5 9L27 13.5', INK, 1) + pa('M17.3 12H24Q24.5 18.5 20.5 18.500T17.3 12Z', INK)] } },
  wear: { name: 'Wearing', opts: { none: ['None', () => ''], bow: ['Bow tie', () => stick('🎀', 16, 29, 11)], scarf: ['Scarf', () => stick('🧣', 16, 28.5, 15)], medal: ['Medal', () => stick('🏅', 16, 28, 10)], beads: ['Beads', () => stick('📿', 16, 27, 17)], phones: ['Headphones', () => stick('🎧', 16, 13.5, 30)], tie: ['Shirt and tie', () => stick('👔', 16, 29, 12)] } },
  hold: { name: 'Holding', opts: { none: ['Nothing', () => ''], ...Object.fromEntries([['🎸', 'Guitar'], ['🍕', 'Pizza'], ['🪄', 'Wand'], ['🍭', 'Lollipop'], ['🎈', 'Balloon'], ['🏀', 'Basketball'], ['⚽', 'Soccer ball'], ['🎮', 'Controller'], ['🧸', 'Teddy'], ['🦴', 'Bone'], ['🎤', 'Microphone'], ['🍦', 'Ice cream'], ['🖍️', 'Crayon'], ['🐟', 'Fish'], ['⭐', 'Star']].map(([e, n]) => [e, [n, () => stick(e, 26.5, 26, 12)]])) } },
};
const OWN = { base: 'own', shape: 'round', skin: '#5fce74', pattern: 'none', ears: 'none', eyes: 'round', nose: 'none', mouth: 'smile' };
const part = (k, v) => (PARTS[k].opts[v] || Object.values(PARTS[k].opts)[0]);
function drawChar(l) {
  layerN = 0; const own = l.base === 'own', hc = l.hairColor || HAIRS[1], hair = part('hair', l.hair), on = k => l[k] && l[k] !== 'none'; let body;
  if (own) { const c = /^#[0-9a-f]{6}$/i.test(l.skin) ? l.skin : OWN.skin, d = shadeOf(c), sh = part('shape', l.shape)[1];
    body = part('ears', l.ears)[1](c, d) + `<clipPath id="hd"><path d="${sh}"/></clipPath>` + pa(sh, d) + `<g clip-path="url(#hd)"><path d="${sh}" fill="${c}" transform="translate(-1 -.9)"/>${part('pattern', l.pattern)[1](shadeOf(c, .22))}</g>` + part('eyes', l.eyes)[1]() + part('mouth', l.mouth)[1]() + part('nose', l.nose)[1](c, shadeOf(c, .4));
  } else body = PICS[(ANIMALS.includes(l.base) ? l.base : '🦊')];
  const inner = (hair[2] ? hair[2](hc) : '') + body + part('paint', l.paint)[1]() + hair[1](hc) + part('eyewear', l.eyewear)[1]() + part('wear', l.wear)[1]() + part('hat', l.hat)[1]() + part('hold', l.hold)[1]();
  const roomy = on('hair') || on('hat') || on('wear') || on('hold') || (own && on('ears'));
  return roomy ? `<g transform="translate(3.5 6) scale(.78)">${inner}</g>` : inner;
}
const charImg = (l, cls = '') => `<img class="pic ${cls}" alt="" draggable="false" src="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="256" height="256" viewBox="0 0 32 32">' + drawChar(l) + '</svg>')}">`;
const teamPic = i => '@' + i, teamColor = i => S.teams[i].color;
function registerChar(i) { const t = S.teams[i], k = teamPic(i); PICS[k] = drawChar(t.look); delete urls[k]; delete sprites[k]; if (E?.teams[i]) { Object.assign(E.teams[i], { name: t.name.trim() || NAMES[i], color: t.color }); renderScores(); } }
// Teams saved before the character maker only had an animal: keep it.
function initChars() { S.roster ||= []; S.teams.forEach((t, i) => { t.look ||= { base: ANIMALS.includes(t.pic) ? t.pic : MASCOTS[i] }; t.color ||= COLORS[i]; registerChar(i); }); }
function setColor(i, c) { const o = S.teams.find((t, j) => j !== i && t.color === c); if (o) { o.color = S.teams[i].color; registerChar(S.teams.indexOf(o)); } S.teams[i].color = c; }
function randomLook(own) {
  const l = own ? { ...OWN, skin: pick(SKINS) } : { base: pick(ANIMALS) };
  for (const [k, p] of Object.entries(PARTS)) { if (p.own && !own) continue; const o = Object.keys(p.opts); l[k] = o[0] !== 'none' ? pick(o) : Math.random() < ({ hat: .5, hair: .5, hold: .5, ears: .5 }[k] ?? .35) ? pick(o.slice(1)) : 'none'; }
  l.hairColor = pick(HAIRS); return l;
}

/* ---------- the maker window ---------- */
let MK = null;
function openMaker(i) {
  const t = S.teams[i]; MK = { i, tab: t.look.base === 'own' ? 'shape' : 'base', was: JSON.stringify([S.teams.map(t => ({ name: t.name, color: t.color, look: t.look }))]) };
  openDlg(`<div class="mk-side"><div class="mk-show" id="mkShow"></div><label for="mkName">Name</label><input id="mkName" maxlength="24" autocomplete="off" value="${esc(t.name)}"><div class="row center"><button class="btn plain small" data-mk="random">Surprise me</button><button class="btn plain small" data-mk="undo">Undo all</button></div></div>
    <div class="mk-main"><div class="row mk-tabs" id="mkTabs" role="tablist" aria-label="Parts"></div><div id="mkOpts"></div></div>
    <div class="row center mk-foot"><button class="btn plain" data-mk="keep">Save to my characters</button><button class="btn hot big" data-mk="done">Done</button></div>`);
  dlg.firstChild.className = 'box maker'; dlg.firstChild.setAttribute('aria-label', 'Make your character'); drawMaker(); dlg.querySelector('[data-mktab][aria-selected=true]').focus({ preventScroll: true });
}
function drawMaker() {
  const t = S.teams[MK.i], l = t.look, own = l.base === 'own', tabs = [['base', 'Character'], ...Object.entries(PARTS).filter(([, p]) => own || !p.own).map(([k, p]) => [k, p.name]), ['color', 'Team color'], ['saved', 'My characters']];
  if (!tabs.some(x => x[0] === MK.tab)) MK.tab = 'base';
  const f = document.activeElement, key = f && dlg.contains(f) && ['part', 'skin', 'hair', 'team', 'base', 'mktab', 'use'].find(k => k in f.dataset), sel = key && `[data-${key}="${CSS.escape(f.dataset[key])}"]`;
  $('mkShow').style.setProperty('--c', t.color); $('mkShow').innerHTML = charImg(l);
  $('mkTabs').innerHTML = tabs.map(([k, n]) => `<button role="tab" class="chip" aria-selected="${MK.tab === k}" aria-pressed="${MK.tab === k}" data-mktab="${k}">${n}</button>`).join('');
  const sw = (list, attr, cur, name) => `<h3>${name}</h3><div class="swatches">${list.map((c, n) => `<button data-${attr}="${c}" style="background:${c}" aria-pressed="${c === cur}" aria-label="${name} ${n + 1}"></button>`).join('')}${attr === 'team' ? '' : `<label class="anycolor">Any color<input type="color" id="any-${attr}" data-any="${attr}" value="${cur}"></label>`}</div>`;
  const choice = (attr, v, on, look, n) => `<button class="pickpart" data-${attr}="${esc(v)}" aria-pressed="${on}">${charImg(look)}<span>${n}</span></button>`;
  let h = ''; const T = MK.tab;
  if (T === 'base') h = `<div class="parts">${choice('base', 'own', own, own ? l : { ...OWN, ...MK.own }, 'Build my own')}${ANIMALS.map(a => `<button class="pickpart" data-base="${a}" aria-pressed="${l.base === a}" aria-label="Character ${ANIMALS.indexOf(a) + 1}">${one(a)}</button>`).join('')}</div><p class="note">Build my own lets you change the head, eyes, nose and mouth too. Hair, hats, glasses and the rest work on every character.</p>`;
  else if (T === 'color') h = sw(TEAM_COLORS, 'team', t.color, 'Team color') + '<p class="note">If another team already has this color, the two teams trade.</p>';
  else if (T === 'saved') h = S.roster.length ? `<div class="parts">${S.roster.map((r, n) => `<div class="kept">${`<button class="pickpart" data-use="${n}">${charImg(r.look)}<span>${esc(r.name)}</span></button>`}<button class="btn plain small" data-drop="${n}" aria-label="Remove ${esc(r.name)}">Remove</button></div>`).join('')}</div><p class="note">Tap a character to use it for this team. They are saved on this device only.</p>` : '<p class="note">Nothing saved yet. Make a character, give it a name, then press Save to my characters. Next time a student can pick theirs right here.</p>';
  else h = (T === 'shape' ? sw(SKINS, 'skin', l.skin || OWN.skin, 'Skin color') + '<h3>Head shape</h3>' : T === 'hair' ? sw(HAIRS, 'hair', l.hairColor || HAIRS[1], 'Hair color') + '<h3>Hair style</h3>' : '') + `<div class="parts">${Object.entries(PARTS[T].opts).map(([k, o]) => choice('part', k, (l[T] || Object.keys(PARTS[T].opts)[0]) === k, { ...l, [T]: k }, o[0])).join('')}</div>`;
  const top = MK.drawn === T ? $('mkOpts').scrollTop : 0; $('mkOpts').innerHTML = h; $('mkOpts').scrollTop = top; MK.drawn = T; if (sel) dlg.querySelector(sel)?.focus({ preventScroll: true });
}
function changed() { registerChar(MK.i); save(); drawMaker(); }
dlg.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!MK || !b || !dlg.querySelector('.maker')) return; const d = b.dataset, t = S.teams[MK.i];
  if (d.mktab) { MK.tab = d.mktab; return drawMaker(); }
  if (d.mk === 'done') return closeDlg();
  sfx.tap();
  if (d.base) { if (t.look.base === 'own') MK.own = t.look; const { hair, hairColor, hat, eyewear, wear, hold, paint } = t.look; t.look = { ...(d.base === 'own' ? { ...OWN, ...MK.own } : { base: d.base }), hair, hairColor, hat, eyewear, wear, hold, paint }; t.look.base = d.base; }
  else if (d.part) t.look[MK.tab] = d.part; else if (d.skin) t.look.skin = d.skin; else if (d.hair) t.look.hairColor = d.hair; else if (d.team) setColor(MK.i, d.team);
  else if (d.use) { const r = S.roster[d.use]; t.look = { ...r.look }; t.name = r.name; $('mkName').value = r.name; }
  else if (d.drop) S.roster.splice(+d.drop, 1);
  else if (d.mk === 'random') t.look = randomLook(t.look.base === 'own' || Math.random() < .5);
  else if (d.mk === 'undo') { JSON.parse(MK.was)[0].forEach((w, j) => { Object.assign(S.teams[j], w); registerChar(j); }); $('mkName').value = t.name; }
  else if (d.mk === 'keep') { const name = t.name.trim() || NAMES[MK.i], r = { name, look: { ...t.look } }, at = S.roster.findIndex(x => x.name.toLowerCase() === name.toLowerCase()); if (at < 0) S.roster.push(r); else S.roster[at] = r; toast(`${esc(name)} is saved`); }
  else return;
  changed();
});
dlg.addEventListener('input', e => { if (!MK) return; const t = S.teams[MK.i]; if (e.target.id === 'mkName') { t.name = e.target.value; registerChar(MK.i); save(); } });
dlg.addEventListener('change', e => { const k = e.target.dataset.any; if (!MK || !k) return; S.teams[MK.i].look[k === 'skin' ? 'skin' : 'hairColor'] = e.target.value; changed(); });

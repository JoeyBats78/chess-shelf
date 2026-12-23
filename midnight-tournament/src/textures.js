// Every texture is painted here at start-up: GPU noise recipes for surfaces, 2D canvas for drawn ornament.
import * as THREE from 'three';
import { rng, lerp } from './util.js';
import { BAYS, HALL } from './layout.js';

const NOISE = /* glsl */`
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p+n+7.1)); }
float vn(vec2 p, vec2 per){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); 
  return mix(mix(h21(mod(i,per)),h21(mod(i+vec2(1,0),per)),f.x),mix(h21(mod(i+vec2(0,1),per)),h21(mod(i+1.,per)),f.x),f.y); }
float fbm(vec2 p, vec2 per, int o){ float s=0.,a=.5; for(int i=0;i<o;i++){ s+=a*vn(p,per); p*=2.; per*=2.; a*=.5; p+=per*.0; } return s/(1.-pow(.5,float(o))); }
vec3 voro(vec2 p, vec2 per){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; float id=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),o=h22(mod(i+g,per)); float d=length(g+o-f); if(d<a){b=a;a=d;id=h21(mod(i+g,per)+3.);}else if(d<b)b=d; } return vec3(a,b,id); }
`;
// recipe returns vec4(tone, roughness mix, height, ao); u in 0..1 tiles
const RECIPES = {
  wood: `float w = fbm(u*vec2(2.,5.), vec2(2.,5.), 4); float fig = fbm(u*vec2(3.,9.)+w*.7, vec2(3.,9.), 3);
    float ring = .5+.5*sin(6.2831*(u.y*14. + (w-.5)*7. )); ring = pow(ring,1.6);
    float fib = vn(u*vec2(12.,420.), vec2(12.,420.))*.6 + vn(u*vec2(30.,900.), vec2(30.,900.))*.4;
    float pr = vn(u*vec2(46.,520.), vec2(46.,520.)); float pore = smoothstep(.80,.9,pr)*smoothstep(.35,.6,vn(u*vec2(8.,60.),vec2(8.,60.)));
    float t = .20 + .17*ring + .42*fig + .24*fib - .32*pore; return vec4(t, .45*fib+.4*fig, .5+.12*fib-.55*pore, 1.-.35*pore);`,
  brass: `float s=0.; for(int i=0;i<5;i++){ float fi=float(i); vec2 f = i==0?vec2(3.,240.):i==1?vec2(260.,4.):i==2?vec2(5.,410.):i==3?vec2(330.,3.):vec2(2.,600.); s += smoothstep(.86,.97,vn(u*f+fi*0.,f))*.35; }
    float c = fbm(u*6.,vec2(6.),5), sm = fbm(u*vec2(17.),vec2(17.),3); float ox = smoothstep(.56,.78,c); return vec4(1.-ox*.55-.12*sm, .25*sm+.65*ox+.35*s, .5+.05*sm-.12*s, 1.-ox*.3);`,
  velvet: `float f = vn(u*vec2(190.),vec2(190.))*.5+vn(u*vec2(410.,330.),vec2(410.,330.))*.5; float p = fbm(u*5.,vec2(5.),4); return vec4(.35+.45*f+.3*(p-.5), .5+.4*f, .45*f+.3*vn(u*90.,vec2(90.)), .75+.25*f);`,
  velvetB: `return vec4(0);`,
  linen: `vec2 q=u*150.; vec2 i=floor(q), f=fract(q)-.5; float ov=mod(i.x+i.y,2.); float th = ov<.5 ? sqrt(max(0.,1.-3.2*f.y*f.y))*(.75+.25*cos(f.x*3.14)) : sqrt(max(0.,1.-3.2*f.x*f.x))*(.75+.25*cos(f.y*3.14));
    float sl = vn(vec2(q.x*.12,i.y),vec2(18.,150.))*.5+vn(vec2(i.x,q.y*.12),vec2(150.,18.))*.5; 
    vec2 dm = fract(u*2.)-.5; float r=length(dm), an=atan(dm.y,dm.x); float pet = smoothstep(.02,-.02, r-.30-.09*cos(an*6.)); pet *= smoothstep(-.02,.02, r-.19-.06*cos(an*6.+3.14)); vec2 dc=abs(dm)-.5; float st = smoothstep(.02,-.02, length(dc)-.07-.035*cos(atan(dc.y,dc.x)*8.)); float dam=max(pet,st);
    return vec4(.22+.22*sl+.16*th+.36*dam, mix(.75,.25,dam), .25*th+.12*sl, .72+.28*th);`,
  plaster: `float a=fbm(u*5.,vec2(5.),6), b=fbm(u*40.,vec2(40.),3); return vec4(.3+.6*a, .3+.5*b, .4*b+.3*a, 1.);`,
  marble: `float w=fbm(u*3.,vec2(3.),6); float v=abs(sin(6.2831*(u.x*2.+u.y*1.+w*2.6))); v=pow(1.-v,7.); float v2=pow(1.-abs(2.*fbm(u*6.+w,vec2(6.),5)-1.),16.); return vec4(clamp(.25*w+v*.8+v2*.45,0.,1.), .4*w, .5, 1.);`,
  leather: `vec3 v=voro(u*70.,vec2(70.)); float c=smoothstep(0.,.35,v.y-v.x); float w=fbm(u*4.,vec2(4.),5); return vec4(.25+.5*w+.15*c, .3+.6*w, .55*c, .7+.3*c);`,
  paper: `float a=fbm(u*8.,vec2(8.),5), f=vn(u*vec2(240.,190.),vec2(240.,190.)); return vec4(.5+.35*a+.12*f, .6, .16*f+.2*a, 1.);`,
  smooth: `float a=fbm(u*5.,vec2(5.),5); return vec4(.4+.4*a, .4*a+.2*vn(u*60.,vec2(60.)), .5, 1.);`,
  frost: `float s=0.; vec2 p=u; float w=fbm(u*6.,vec2(6.),5); for(int i=0;i<3;i++){ float k=5.*pow(2.,float(i)); vec3 v=voro(u*k+w*1.4*0.+vec2(0.),vec2(k)); float an=v.z*6.28; vec2 q=fract(u*k)-.5; float ed=v.y-v.x; float fern=pow(abs(sin((ed*9.+w*8.+an)*(2.+float(i)))),6.); s+=(1.-smoothstep(0.,.16,ed))*.6+fern*.28; }
    return vec4(clamp(s*.55,0.,1.), w, s*.3, fbm(u*3.+.5,vec2(3.),6));`,
  carpet: `float a=vn(u*vec2(170.,210.),vec2(170.,210.)), b=fbm(u*4.,vec2(4.),4), c=vn(u*vec2(60.,240.),vec2(60.,240.)); return vec4(.3+.5*a+.35*(b-.5), .8, .55*a+.3*c, .6+.4*a);`,
};
export async function makeTextures(renderer, size = 1024) {
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); scene.add(quad); quad.frustumCulled = false;
  const an = Math.min(8, renderer.capabilities.getMaxAnisotropy()), out = {};
  const rt = (s, mip) => new THREE.WebGLRenderTarget(s, s, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: mip, minFilter: mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, anisotropy: an, depthBuffer: false });
  const run = (frag, t, un = {}) => { const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: un, vertexShader: 'out vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }', fragmentShader: 'precision highp float; in vec2 u; out vec4 o;\n' + frag, depthTest: false }); quad.material = m; renderer.setRenderTarget(t); renderer.render(scene, cam); m.dispose(); };
  const big = { wood: 2, linen: 1, brass: 1, velvet: 1 };
  for (const [k, src] of Object.entries(RECIPES)) {
    if (k === 'velvetB') continue; const s = big[k] ? size * big[k] : size >> (k === 'smooth' || k === 'plaster' ? 1 : 0), g = rt(s, true), n = rt(s, true);
    run(`${NOISE} vec4 f(vec2 u){ ${src} } void main(){ o = clamp(f(u),0.,1.); }`, g);
    run(`uniform sampler2D t; uniform float e; void main(){ float a=texture(t,u+vec2(e,0)).b-texture(t,u-vec2(e,0)).b, b=texture(t,u+vec2(0,e)).b-texture(t,u-vec2(0,e)).b; vec2 n = -vec2(a,b)*1.6; o = vec4(clamp(n,-1.,1.)*.5+.5, 1., 1.); }`, n, { t: { value: g.texture }, e: { value: 1 / s } });
    out[k] = { g: g.texture, n: n.texture };
  }
  renderer.setRenderTarget(null); return out;
}
export function canvasTex(w, h, draw, { srgb = true, repeat = false } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.userData.ctx = x; return t;
}
const SERIF = 'Georgia, "Times New Roman", "DejaVu Serif", serif';

// ---- piece outlines as constellations (unit square, y up): points and the edges between them
export const STARS = {
  knight: { p: [[.28, .06], [.74, .06], [.70, .20], [.66, .42], [.72, .62], [.62, .80], [.50, .90], [.44, .98], [.40, .85], [.24, .68], [.12, .52], [.20, .44], [.36, .50], [.44, .48], [.34, .32], [.30, .18], [.44, .72]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 0]] },
  king: { p: [[.24, .05], [.76, .05], [.66, .18], [.60, .55], [.72, .66], [.64, .80], [.5, .84], [.36, .80], [.28, .66], [.40, .55], [.34, .18], [.5, .99], [.42, .92], [.58, .92]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0], [6, 11], [12, 13]] },
  queen: { p: [[.24, .05], [.76, .05], [.66, .18], [.60, .55], [.84, .84], [.66, .72], [.5, .95], [.34, .72], [.16, .84], [.40, .55], [.34, .18]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0]] },
  rook: { p: [[.24, .05], [.76, .05], [.66, .2], [.64, .62], [.76, .72], [.76, .92], [.6, .92], [.6, .84], [.4, .84], [.4, .92], [.24, .92], [.24, .72], [.36, .62], [.34, .2]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 0]] },
  bishop: { p: [[.26, .05], [.74, .05], [.64, .2], [.58, .5], [.68, .66], [.60, .82], [.5, .92], [.40, .82], [.32, .66], [.42, .5], [.36, .2], [.5, .99], [.56, .72]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0], [6, 11], [5, 12]] },
  pawn: { p: [[.28, .08], [.72, .08], [.62, .24], [.57, .5], [.66, .66], [.6, .82], [.5, .88], [.4, .82], [.34, .66], [.43, .5], [.38, .24]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0]] },
};
const star = (x, X, Y, r, n = 8) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI, q = i % 2 ? r * .28 : (i % 4 ? r * .62 : r); x.lineTo(X + Math.sin(a) * q, Y - Math.cos(a) * q); } x.closePath(); x.fill(); };
export const vaultTex = () => canvasTex(2048, 4096, (x, W, H) => { // x: arc window side -> mezzanine side, y: along the hall
  const R = rng(77), ppu = H / 40; let g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#1c2c56'); g.addColorStop(.5, '#0e1a40'); g.addColorStop(1, '#1c2a52'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) { const X = R() * W, Y = R() * H, r = 60 + R() * 260; g = x.createRadialGradient(X, Y, 0, X, Y, r); const c = R() < .5 ? '58,86,150' : '10,16,48'; g.addColorStop(0, `rgba(${c},.13)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(X - r, Y - r, 2 * r, 2 * r); }
  const gold = (a = 1) => `rgba(226,174,88,${a})`;
  for (let i = 0; i < 2600; i++) { x.fillStyle = gold(.35 + R() * .6); const r = R() ** 5 * 5 + .9; x.beginPath(); x.arc(R() * W, R() * H, r, 0, 7); x.fill(); }
  const seq = ['rook', 'bishop', 'queen', 'king', 'pawn', 'knight', 'rook', 'queen', 'bishop', 'king'];
  BAYS.forEach((z, i) => { const Y = (z - HALL.z0) * ppu; 
    x.strokeStyle = gold(.55); x.lineWidth = 2.5; x.setLineDash([]); x.beginPath(); x.ellipse(W / 2, Y, W * .40, ppu * 1.5, 0, 0, 7); x.stroke(); x.lineWidth = 1.2; x.beginPath(); x.ellipse(W / 2, Y, W * .408, ppu * 1.56, 0, 0, 7); x.stroke();
    for (let k = 0; k < 72; k++) { const a = k / 72 * 6.2832; x.beginPath(); x.moveTo(W / 2 + Math.cos(a) * W * .40, Y + Math.sin(a) * ppu * 1.5); x.lineTo(W / 2 + Math.cos(a) * W * (k % 6 ? .394 : .384), Y + Math.sin(a) * ppu * (k % 6 ? 1.47 : 1.43)); x.stroke(); }
    const hero = z === 0, S = STARS[seq[i]], sz = ppu * 2.7, cx = hero ? W * .30 : W * (i % 2 ? .36 : .64), oc = hero ? W * .66 : W * (i % 2 ? .68 : .32);
    // the figure's feet point to the windows' side so it reads upright from the aisle
    const at = p => [cx + (p[0] - .5) * sz * 1.15, Y - (p[1] - .5) * sz];
    x.save(); x.strokeStyle = gold(.18); x.lineWidth = 14; x.beginPath(); S.e.forEach(([a, b]) => { x.moveTo(...at(S.p[a])); x.lineTo(...at(S.p[b])); }); x.stroke(); x.strokeStyle = gold(.9); x.lineWidth = 2.6; x.setLineDash([12, 5]); x.beginPath(); S.e.forEach(([a, b]) => { x.moveTo(...at(S.p[a])); x.lineTo(...at(S.p[b])); }); x.stroke(); x.restore();
    x.fillStyle = gold(1); S.p.forEach((p, k) => star(x, ...at(p), k % 3 ? 12 : 21)); 
    // companion ornament: a phase of the moon inside an engraved compass
    x.strokeStyle = gold(.7); for (const r of [.52, .56, .78]) { x.lineWidth = r > .7 ? 1.5 : 2.4; x.beginPath(); x.arc(oc, Y, ppu * r, 0, 7); x.stroke(); }
    for (let k = 0; k < 32; k++) { const a = k / 32 * 6.2832, r0 = .57, r1 = k % 4 ? .66 : .78; x.beginPath(); x.moveTo(oc + Math.cos(a) * ppu * r0, Y + Math.sin(a) * ppu * r0); x.lineTo(oc + Math.cos(a) * ppu * r1, Y + Math.sin(a) * ppu * r1); x.stroke(); }
    x.fillStyle = gold(.92); const ph = (i / 9) * 2 - 1; x.beginPath(); x.arc(oc, Y, ppu * .4, -Math.PI / 2, Math.PI / 2, false); x.ellipse(oc, Y, ppu * .4 * Math.abs(ph), ppu * .4, 0, Math.PI / 2, -Math.PI / 2, ph < 0); x.fill();
  });
});
export const carpetTex = () => canvasTex(1024, 2048, (x, W, H) => {
  const R = rng(5), bg = '#5c0b17', dk = '#260807', go = '#b98435', ro = '#8d2230', gr = '#1f3a2c', iv = '#c9ab78'; x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.fillStyle = dk; x.fillRect(0, 0, 150, H); x.fillRect(W - 150, 0, 150, H); x.fillStyle = go; for (const X of [8, 140, 158]) { x.fillRect(X, 0, 5, H); x.fillRect(W - X - 5, 0, 5, H); }
  const n = 8, s = H / n; const fl = (X, Y, r, k, c1, c2) => { x.save(); x.translate(X, Y); for (let i = 0; i < k; i++) { x.rotate(6.2832 / k); x.fillStyle = c1; x.beginPath(); x.ellipse(0, -r * .62, r * .24, r * .42, 0, 0, 7); x.fill(); x.fillStyle = c2; x.beginPath(); x.ellipse(0, -r * .6, r * .1, r * .27, 0, 0, 7); x.fill(); } x.fillStyle = go; x.beginPath(); x.arc(0, 0, r * .2, 0, 7); x.fill(); x.restore(); };
  for (let i = 0; i < n; i++) for (const sd of [0, 1]) { const X = sd ? W - 78 : 78, Y = (i + .5) * s; fl(X, Y, 48, 8, ro, iv); x.strokeStyle = gr; x.lineWidth = 7; x.beginPath(); x.moveTo(X, Y + 50); x.bezierCurveTo(X + 50, Y + 90, X - 50, Y + 160, X, Y + s - 50); x.stroke(); for (const q of [90, 128, 165]) { x.fillStyle = gr; x.beginPath(); x.ellipse(X + (q === 128 ? 24 : -24), Y + q, 24, 10, q, 0, 7); x.fill(); } }
  // central vine field with medallions
  for (let i = 0; i < 4; i++) { const Y = (i + .5) * H / 4; for (const m of [-1, 1]) for (const v of [-1, 1]) { x.save(); x.translate(W / 2, Y); x.scale(m, v); x.strokeStyle = go; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 176); x.bezierCurveTo(120, 200, 190, 90, 120, 60); x.bezierCurveTo(70, 40, 50, 110, 100, 112); x.stroke(); x.beginPath(); x.moveTo(150, 130); x.bezierCurveTo(240, 120, 330, 170, 300, 240); x.bezierCurveTo(280, 280, 220, 250, 246, 214); x.stroke(); x.strokeStyle = iv; x.lineWidth = 2; x.beginPath(); x.moveTo(190, 60); x.bezierCurveTo(260, 40, 320, 60, 330, 0); x.stroke(); for (const [a, b, r, t] of [[190, 170, 30, .6], [262, 142, 26, -.3], [310, 196, 22, 1.2], [96, 176, 24, 0], [240, 44, 26, .2], [306, 44, 20, .7]]) { x.fillStyle = r > 25 ? gr : ro; x.beginPath(); x.ellipse(a, b, r, r * .42, t, 0, 7); x.fill(); } x.restore(); }
    x.fillStyle = dk; x.beginPath(); x.ellipse(W / 2, Y, 92, 118, 0, 0, 7); x.fill(); x.strokeStyle = go; x.lineWidth = 6; x.stroke(); fl(W / 2, Y, 84, 12, i % 2 ? gr : ro, iv); fl(W / 2, Y + H / 8, 50, 6, gr, go); }
  for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${R() < .5 ? '0,0,0' : '255,190,140'},${R() * .05})`; x.fillRect(R() * W, R() * H, 2 + R() * 26, 1.5); }
}, { repeat: true });
export const parquetTex = () => canvasTex(2048, 2048, (x, W) => { // herringbone: tile = 1.6 m
  const R = rng(9), L = W / 4, B = L / 4; x.fillStyle = '#1c0b05'; x.fillRect(0, 0, W, W);
  const plank = (X, Y, w, h) => { const v = R(), hue = 17 + R() * 9, l = 13 + v * 9; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const a = X + ox, b = Y + oy; if (a > W || b > W || a + w < 0 || b + h < 0) continue; const g = x.createLinearGradient(a, b, w > h ? a : a + w, w > h ? b + h : b); g.addColorStop(0, `hsl(${hue},58%,${l - 2}%)`); g.addColorStop(.5, `hsl(${hue},56%,${l + 2}%)`); g.addColorStop(1, `hsl(${hue},58%,${l - 1}%)`); x.fillStyle = g; x.fillRect(a + 1.5, b + 1.5, w - 3, h - 3); }
    x.save(); x.globalAlpha = .16; x.strokeStyle = '#120502'; for (let i = 0; i < 26; i++) { const t = R(), q = (R() - .5) * 8; x.lineWidth = .6 + R() * 1.6; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const a = X + ox, b = Y + oy; if (a > W || b > W || a + w < 0 || b + h < 0) continue; x.beginPath(); if (w > h) { x.moveTo(a + 3, b + 3 + t * (h - 6)); x.bezierCurveTo(a + w * .3, b + 3 + t * (h - 6) + q * t, a + w * .6, b + 3 + t * (h - 6) - q * (1 - t), a + w - 3, b + 3 + t * (h - 6)); } else { x.moveTo(a + 3 + t * (w - 6), b + 3); x.bezierCurveTo(a + 3 + t * (w - 6) + q * t, b + h * .3, a + 3 + t * (w - 6) - q * (1 - t), b + h * .6, a + 3 + t * (w - 6), b + h - 3); } x.stroke(); } } x.restore(); };
  // period of this herringbone is 2L along the diagonal step grid
  for (let r = -4; r < 20; r++) for (let c = -2; c < 4; c++) { const X = ((r * B + c * 2 * L) % W + W) % W, Y = ((r * B) % W + W) % W; if (r >= 0 && r < 16 && c >= 0 && c < 2) { plank(X, Y, L, B); plank(X + L, Y - L + B, B, L); } }
}, { repeat: true });

// ---- small drawn things
export const paperTex = (seed, draw) => canvasTex(512, 720, (x, W, H) => { const R = rng(seed); x.fillStyle = '#efe2c4'; x.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { const X = R() * W, Y = R() * H, r = 20 + R() * 120, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, `rgba(150,105,50,${R() * .06})`); g.addColorStop(1, 'rgba(150,105,50,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); } draw(x, W, H, R); });
export function scrawl(x, R, X, Y, w, size = 12, ink = '#1b2440') { // an unreadable but believable longhand line
  x.strokeStyle = ink; x.lineCap = 'round'; x.lineJoin = 'round'; let a = X; const end = X + w;
  while (a < end) { const n = 2 + (R() * 7 | 0); x.lineWidth = size * .09 + R() * .5; x.beginPath(); x.moveTo(a, Y); for (let i = 0; i < n && a < end; i++) { const s = size * (.34 + R() * .22), up = R() < .22 ? size * 1.0 : R() < .12 ? -size * .75 : size * .42; x.bezierCurveTo(a + s * .2, Y - up, a + s * .75, Y - up * 1.05, a + s * .55, Y - size * .05); x.quadraticCurveTo(a + s * .7, Y + size * .05, a + s, Y - size * .14); a += s; } x.stroke(); a += size * .5; }
}
export const sheetTex = (g, n, seed, note) => paperTex(seed, (x, W, H, R) => {
  const ink = '#2a1c12'; x.fillStyle = ink; x.textAlign = 'center'; x.font = `600 25px ${SERIF}`; x.fillText('THE MIDNIGHT TOURNAMENT', W / 2, 46); x.font = `italic 15px ${SERIF}`; x.fillText('Score of the Game', W / 2, 68); x.fillStyle = '#7b5a2c'; star(x, W / 2, 84, 8);
  x.strokeStyle = 'rgba(60,40,20,.5)'; x.lineWidth = 1; x.textAlign = 'left'; x.fillStyle = ink; x.font = `14px ${SERIF}`; x.fillText('White', 36, 112); x.fillText('Black', 270, 112); x.fillStyle = '#1b2440'; x.font = `italic 17px ${SERIF}`; x.fillText(g.white, 80, 112); x.fillText(g.black, 314, 112);
  const mv = g.moves.split(' ').slice(0, n), rows = 22, y0 = 142, dy = 25; for (let r = 0; r <= rows; r++) { x.beginPath(); x.moveTo(36, y0 + r * dy); x.lineTo(W - 36, y0 + r * dy); x.stroke(); } for (const X of [36, 66, 156, 256, 286, 376, W - 36]) { x.beginPath(); x.moveTo(X, y0); x.lineTo(X, y0 + rows * dy); x.stroke(); }
  for (let r = 0; r < rows * 2; r++) { const c = r / rows | 0, X = 36 + c * 220, Y = y0 + (r % rows) * dy + 18; x.fillStyle = '#6d5a42'; x.font = `12px ${SERIF}`; x.fillText(r + 1, X + 6, Y); for (const k of [0, 1]) { const m = mv[r * 2 + k]; if (!m) continue; x.save(); x.translate(X + 38 + k * 92 + R() * 4, Y - R() * 2); x.rotate((R() - .5) * .05); x.fillStyle = '#17213d'; x.font = `italic ${17 + R() * 2}px ${SERIF}`; x.fillText(m, 0, 0); if (note === 'coffee' && r * 2 + k === mv.length - 1) { x.strokeStyle = '#17213d'; x.lineWidth = 2; x.beginPath(); x.moveTo(-4, -4); x.lineTo(50, -8); x.moveTo(-3, -9); x.lineTo(48, -2); x.stroke(); } x.restore(); } }
  if (note === 'coffee') { x.strokeStyle = 'rgba(90,45,15,.35)'; x.lineWidth = 7; x.beginPath(); x.arc(380, 610, 66, .3, 6); x.stroke(); }
  scrawl(x, R, 330, H - 16, 130, 18);
});
export const dialTex = (h, m, moon) => canvasTex(512, 512, (x, W) => {
  const c = W / 2, g = x.createRadialGradient(c, c, 20, c, c, c); g.addColorStop(0, '#f6ecd2'); g.addColorStop(.85, '#eaddba'); g.addColorStop(1, '#c4ad7e'); x.fillStyle = g; x.fillRect(0, 0, W, W); x.translate(c, c); x.strokeStyle = x.fillStyle = '#17110b';
  for (let i = 0; i < 60; i++) { x.save(); x.rotate(i * Math.PI / 30); x.lineWidth = i % 5 ? 2 : 5; x.beginPath(); x.moveTo(0, -236); x.lineTo(0, i % 5 ? -224 : -214); x.stroke(); x.restore(); } x.lineWidth = 2; for (const r of [238, 222]) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 46px ${SERIF}`; ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { x.save(); x.rotate(i * Math.PI / 6); x.translate(0, -180); x.fillText(t, 0, 0); x.restore(); });
  x.font = `italic 22px ${SERIF}`; x.fillText(moon || 'Mitternacht', 0, 78); x.fillStyle = '#8a6a34'; star(x, 0, -92, 16);
  if (h !== null) { const hand = (a, l, w) => { x.save(); x.rotate(a); x.fillStyle = '#1d2744'; x.beginPath(); x.moveTo(-w, 26); x.lineTo(-w * .5, -l * .62); x.quadraticCurveTo(-w * 2.6, -l * .74, 0, -l); x.quadraticCurveTo(w * 2.6, -l * .74, w * .5, -l * .62); x.lineTo(w, 26); x.fill(); x.restore(); }; hand((h % 12 + m / 60) * Math.PI / 6, 126, 7); hand(m * Math.PI / 30, 200, 5); x.fillStyle = '#b98a3c'; x.beginPath(); x.arc(0, 0, 11, 0, 7); x.fill(); }
});
export const pageTex = seed => paperTex(seed, (x, W, H, R) => { x.fillStyle = '#2a1c12'; x.textAlign = 'center'; x.font = `italic 20px ${SERIF}`; x.fillText('On the Nature of the Opening', W / 2, 54); const s = 22, bx = W / 2 - 4 * s, by = 90; for (let i = 0; i < 64; i++) { x.fillStyle = (i % 8 + (i >> 3)) % 2 ? '#a5875a' : '#efe2c4'; x.fillRect(bx + i % 8 * s, by + (i >> 3) * s, s, s); if (i < 16 && R() < .8 || i > 47 && R() < .8) { x.fillStyle = i < 16 ? '#1e130b' : '#fbf3df'; x.strokeStyle = '#1e130b'; x.lineWidth = 1.4; x.beginPath(); x.arc(bx + (i % 8 + .5) * s, by + ((i >> 3) + .42) * s, 5, 0, 7); x.rect(bx + (i % 8 + .25) * s, by + ((i >> 3) + .7) * s, s * .5, 3); x.fill(); x.stroke(); } } x.strokeStyle = '#2a1c12'; x.strokeRect(bx, by, 8 * s, 8 * s);
  x.fillStyle = 'rgba(42,28,18,.75)'; for (let y = 300; y < H - 60; y += 19) { let a = 54 + (R() < .15 ? 24 : 0); while (a < W - 60) { const w = 8 + R() * 38; if (a + w > W - 50) break; x.fillRect(a, y, w, 5.5); a += w + 7; } } });
export const letterTex = seed => paperTex(seed, (x, W, H, R) => { x.fillStyle = '#1b2440'; x.font = `italic 26px ${SERIF}`; x.fillText('My dearest,', 50, 90); for (let y = 140; y < H * .62; y += 36) scrawl(x, R, 50 + R() * 6, y, W - 110 - R() * 40, 21); scrawl(x, R, 50, H * .66, 120, 21); });
export const newsTex = () => paperTex(31, (x, W, H, R) => { x.fillStyle = '#1e1712'; x.textAlign = 'center'; x.font = `700 40px ${SERIF}`; x.fillText('ALPINE COURIER', W / 2, 60); x.fillRect(30, 76, W - 60, 3); x.font = `600 24px ${SERIF}`; x.fillText('SNOW CLOSES THE PASS', W / 2, 112); x.font = `italic 17px ${SERIF}`; x.fillText('Masters remain to finish their games', W / 2, 138); for (let c = 0; c < 3; c++) for (let y = 160; y < H - 30; y += 11) { if (c === 1 && y < 330) continue; x.globalAlpha = .6; x.fillRect(34 + c * 152, y, 100 + R() * 38, 4); } x.globalAlpha = 1; const g = x.createLinearGradient(0, 160, 0, 320); g.addColorStop(0, '#6c5d48'); g.addColorStop(1, '#cbb78e'); x.fillStyle = g; x.fillRect(186, 160, 138, 160); x.fillStyle = '#3a3025'; x.beginPath(); x.moveTo(186, 300); x.lineTo(230, 200); x.lineTo(256, 262); x.lineTo(286, 188); x.lineTo(324, 290); x.lineTo(324, 320); x.lineTo(186, 320); x.fill(); });
export const postcardTex = () => canvasTex(512, 340, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#24406b'); g.addColorStop(.6, '#b99a82'); g.addColorStop(1, '#e2cfa8'); x.fillStyle = '#efe2c4'; x.fillRect(0, 0, W, H); x.fillStyle = g; x.fillRect(18, 18, W - 36, H - 36); x.fillStyle = '#5d5a66'; x.beginPath(); x.moveTo(18, 230); x.lineTo(120, 110); x.lineTo(190, 190); x.lineTo(300, 80); x.lineTo(420, 200); x.lineTo(494, 150); x.lineTo(494, 322); x.lineTo(18, 322); x.fill(); x.fillStyle = '#244e63'; x.fillRect(18, 236, W - 36, 86); x.fillStyle = '#efe2c4'; x.beginPath(); x.moveTo(250, 280); x.lineTo(252, 180); x.lineTo(310, 274); x.fill(); x.font = `italic 28px ${SERIF}`; x.fillText('Lago Maggiore', 40, 58); });
export const glassTex = moon => canvasTex(1024, 2048, (x, W, H) => { // leaded glass for the doors: sun king / moon queen
  const R = rng(moon ? 3 : 4), cx = W / 2, cy = 640, cols = moon ? ['#1b3f7d', '#24598f', '#173265', '#2f6f9e', '#3b3f86'] : ['#a4521a', '#c67a1e', '#8c2f1c', '#d79a35', '#7a3416']; x.fillStyle = '#0a0705'; x.fillRect(0, 0, W, H); x.lineJoin = 'round'; x.strokeStyle = '#0a0705';
  const pane = (c, w = 11) => { x.fillStyle = c; x.fill(); x.lineWidth = w; x.stroke(); };
  for (let k = 0; k < 24; k++) for (let r = 0; r < 6; r++) { const a0 = k / 24 * 6.2832, a1 = (k + 1) / 24 * 6.2832, r0 = 330 + r * 240, r1 = r0 + 240; x.beginPath(); x.arc(cx, cy, r0, a0, a1); x.arc(cx, cy, r1, a1, a0, true); x.closePath(); x.globalAlpha = 1; pane(cols[(k * 7 + r * 3 + (R() * 2 | 0)) % 5]); }
  for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832, L = k % 2 ? 400 : 520; x.beginPath(); x.moveTo(cx + Math.cos(a - .1) * 270, cy + Math.sin(a - .1) * 270); x.quadraticCurveTo(cx + Math.cos(a + (k % 2 ? .1 : -.02)) * 380, cy + Math.sin(a + .1) * 380, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.lineTo(cx + Math.cos(a + .1) * 270, cy + Math.sin(a + .1) * 270); x.closePath(); pane(moon ? (k % 2 ? '#c9d8ea' : '#8fb0d4') : (k % 2 ? '#f0b545' : '#ffd77a'), 9); }
  x.beginPath(); x.arc(cx, cy, 262, 0, 7); pane(moon ? '#dfe7ee' : '#ffd98a', 14); if (moon) { x.beginPath(); x.arc(cx, cy, 262, -1.2, 1.2); x.quadraticCurveTo(cx + 10, cy, cx + 95, cy - 244); pane('#7f9cc2', 10); }
  // face
  x.lineWidth = 9; x.beginPath(); for (const s of [-1, 1]) { x.moveTo(cx + s * 34, cy - 34); x.quadraticCurveTo(cx + s * 84, cy - 74, cx + s * 130, cy - 34); x.moveTo(cx + s * 44, cy - 14); x.quadraticCurveTo(cx + s * 84, cy + 14, cx + s * 122, cy - 14); } x.moveTo(cx - 8, cy - 40); x.quadraticCurveTo(cx - 34, cy + 60, cx + 14, cy + 62); x.moveTo(cx - 62, cy + 112); x.quadraticCurveTo(cx, cy + 156, cx + 62, cy + 112); x.stroke();
  // crown: king's cross or queen's coronet
  x.beginPath(); if (moon) { x.moveTo(cx - 170, cy - 210); for (let i = 0; i <= 8; i++) x.lineTo(cx - 200 + i * 50, cy - (i % 2 ? 260 : 380 + 20 * Math.sin(i * .8))); x.lineTo(cx + 170, cy - 210); x.quadraticCurveTo(cx, cy - 280, cx - 170, cy - 210); } else { x.moveTo(cx - 150, cy - 216); x.bezierCurveTo(cx - 260, cy - 400, cx - 60, cy - 420, cx, cy - 330); x.bezierCurveTo(cx + 60, cy - 420, cx + 260, cy - 400, cx + 150, cy - 216); x.quadraticCurveTo(cx, cy - 280, cx - 150, cy - 216); } pane(moon ? '#b9cfe6' : '#e9982b', 12); if (!moon) { x.beginPath(); x.moveTo(cx - 18, cy - 350); x.lineTo(cx - 18, cy - 410); x.lineTo(cx - 56, cy - 410); x.lineTo(cx - 56, cy - 440); x.lineTo(cx - 18, cy - 440); x.lineTo(cx - 18, cy - 485); x.lineTo(cx + 18, cy - 485); x.lineTo(cx + 18, cy - 440); x.lineTo(cx + 56, cy - 440); x.lineTo(cx + 56, cy - 410); x.lineTo(cx + 18, cy - 410); x.lineTo(cx + 18, cy - 350); x.closePath(); pane('#ffe09a', 9); }
  // lilies rising from the foot
  for (const s of [-1, 0, 1]) { const X = cx + s * 270; x.strokeStyle = '#0a0705'; x.lineWidth = 24; x.beginPath(); x.moveTo(cx + s * 60, H); x.bezierCurveTo(X - s * 160, 1800, X + s * 60, 1650, X, 1440 - (s ? 0 : 60)); x.stroke(); x.strokeStyle = '#2f6b45'; x.lineWidth = 12; x.stroke(); x.strokeStyle = '#0a0705'; const Y = 1430 - (s ? 0 : 60); for (const q of [-1, 1, 0]) { x.beginPath(); x.moveTo(X, Y + 40); x.bezierCurveTo(X + q * 110 - 40, Y - 30, X + q * 120 - 20, Y - 130, X + q * 96, Y - 180); x.bezierCurveTo(X + q * 60 + 40, Y - 110, X + 50, Y - 20, X, Y + 40); pane(moon ? '#e6e9f0' : '#f7e2b4', 8); } }
  for (let i = 0; i < 26; i++) { x.fillStyle = 'rgba(255,255,255,.05)'; x.beginPath(); x.arc(R() * W, R() * H, 40 + R() * 160, 0, 7); x.fill(); }
});
export const bigClockTex = () => canvasTex(1024, 1024, (x, W) => { const c = W / 2; const g = x.createRadialGradient(c, c, 60, c, c, c); g.addColorStop(0, '#1a2a5a'); g.addColorStop(1, '#0c1433'); x.fillStyle = g; x.fillRect(0, 0, W, W); x.translate(c, c); const G = '#e2ae58'; x.strokeStyle = x.fillStyle = G; for (const r of [500, 486, 392, 384, 236]) { x.lineWidth = r === 392 ? 5 : 2.5; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 78px ${SERIF}`; ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { x.save(); x.rotate(i * Math.PI / 6); x.translate(0, -438); x.fillText(t, 0, 0); x.restore(); }); const names = ['knight', 'king', 'queen', 'rook', 'bishop', 'pawn']; for (let i = 0; i < 12; i++) { const S = STARS[names[i % 6]]; x.save(); x.rotate((i + .5) * Math.PI / 6); x.translate(0, -312); x.lineWidth = 2; x.beginPath(); S.e.forEach(([a, b]) => { x.moveTo((S.p[a][0] - .5) * 104, (.5 - S.p[a][1]) * 104); x.lineTo((S.p[b][0] - .5) * 104, (.5 - S.p[b][1]) * 104); }); x.stroke(); S.p.forEach(p => star(x, (p[0] - .5) * 104, (.5 - p[1]) * 104, 5)); x.restore(); } const R = rng(8); for (let i = 0; i < 160; i++) { const a = R() * 7, r = R() * 225; x.beginPath(); x.arc(Math.cos(a) * r, Math.sin(a) * r, .8 + R() ** 4 * 4, 0, 7); x.fill(); } });
export { star, SERIF };

// Light rig, occluder data and light probes for the carriage.
import * as THREE from 'three';
import { C, bayX, rng, TAU } from './layout.js';
import { U } from './materials.js';
import { NL } from './glsl.js';

// Candle flicker: sum of sines whose frequencies are whole numbers of cycles per 60 s (so the film loops).
export function flicker(seed, t) {
  const f = (n, s) => Math.sin(TAU * (n * t / 60 + s));
  return 0.84 + 0.08 * f(389, seed) + 0.05 * f(557, seed * 1.7) + 0.04 * f(233, seed * 2.3) + 0.07 * Math.pow(Math.abs(f(41, seed * 0.7)), 8);
}

export function buildLights(carriage, props) {
  const L = [];
  const add = (p, col, k, type, radius, range, shadows, table = -1, extra = {}) => L.push({ p, col, k, type, radius, range, shadows, table, ...extra });
  const r = rng(99);
  // 0-11 table lamps: warm, each a little different in temperature and strength
  for (const t of carriage.tables.sort((a, b) => a.idx - b.idx)) {
    const warm = r();
    add(t.lamp, [1, 0.56 + warm * 0.08, 0.26 + warm * 0.08], 1.15 + r() * 0.3, 1, 0.045, 2.8, true, t.idx);
  }
  // 12-25 wall sconces
  for (const s of carriage.sconces) add(s, [1, 0.6, 0.32], 0.55 + r() * 0.15, 4, 0.04, 2.3, true);
  // 26-31 ceiling domes (dim)
  for (let k = 0; k < C.nBays; k++) add([bayX(k), C.HC - 0.05, 0], [1, 0.68, 0.42], 0.32, 3, 0.09, 2.6, true);
  // candles
  for (const c of props.candles) add(c.p, [1, 0.5, 0.2], 0.075, 0, 0.012, 1.1, true, c.ti, { candle: c.seed });
  // bounce lights: the lamp-lit cloth glows upward onto cups, faces of the seats and the lamp shade
  for (let i = 0; i < 12; i++) { const l = L[i]; add([l.p[0], C.tabY + 0.003, l.p[2] + (l.p[2] < 0 ? 0.15 : -0.15)], [1, 0.72, 0.5], l.k * 0.35, 2, 0.25, 0.9, false); }
  // gangway lamp
  add([-0.6, 2.0, 0.2], [1, 0.72, 0.45], 0.35, 0, 0.03, 3.5, false);
  if (L.length > NL) throw new Error('too many lights ' + L.length);
  for (let i = 0; i < NL; i++) {
    const l = L[i];
    if (!l) { U.uLX.value[i].set(0, 0, 0, 0); continue; }
    U.uLP.value[i].set(...l.p, l.radius);
    U.uLC.value[i].set(l.col[0] * l.k, l.col[1] * l.k, l.col[2] * l.k, l.type);
    U.uLX.value[i].set(l.range, l.shadows ? 1 : 0, l.table, 0);
  }
  // table rects and seat backs
  for (const t of carriage.tables) U.uTab.value[t.idx].set(t.x - C.tabHX, t.x + C.tabHX, t.zr[0], t.zr[1]);
  for (let k = 0; k <= C.nBays; k++) {
    const x = C.bay0 + k * C.pitch;
    U.uBack.value[k].set(x, -C.ZW, C.aisle[0], C.backTop);
    U.uBack.value[k + 7].set(x, C.aisle[1], C.ZW, C.backTop);
  }
  // sphere occluders texture
  const data = new Float32Array(48 * 12 * 4);
  props.occ.forEach((list, ti) => list.slice(0, 48).forEach((s, j) => data.set(s, (ti * 48 + j) * 4)));
  const tex = new THREE.DataTexture(data, 48, 12, THREE.RGBAFormat, THREE.FloatType);
  tex.needsUpdate = true; U.uOcc.value = tex;

  function update(t) {
    for (let i = 0; i < L.length; i++) {
      const l = L[i];
      if (l.candle === undefined) continue;
      const f = flicker(l.candle, t);
      U.uLC.value[i].set(l.col[0] * l.k * f, l.col[1] * l.k * f, l.col[2] * l.k * f, l.type);
      const sw = 0.002 * Math.sin(TAU * (113 * t / 60 + l.candle));
      U.uLP.value[i].set(l.p[0] + sw, l.p[1], l.p[2] + 0.6 * sw, l.radius);
    }
  }
  return { lights: L, update };
}

// Render the light probes (two bounces) with the carriage at rest.
export function captureProbes(renderer, scene, hideList) {
  const res = 64;
  const mk = () => new THREE.WebGLCubeRenderTarget(res, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const pass1 = Array.from({ length: 8 }, mk), pass2 = Array.from({ length: 8 }, mk);
  const vis = hideList.map(o => o.visible); hideList.forEach(o => o.visible = false);
  const bg = scene.background; scene.background = new THREE.Color(0.018, 0.026, 0.045);
  const camPrev = U.uCamW.value.clone();
  const run = (targets, mode) => {
    U.uProbeMode.value = mode;
    targets.forEach((rt, i) => {
      const cam = new THREE.CubeCamera(0.03, 40, rt);
      cam.layers.set(0);
      cam.children.forEach(c => c.layers.set(0));
      const p = new THREE.Vector3(0.5 + 2 * i, 1.25, 0.2);
      cam.position.copy(p); cam.updateMatrixWorld();
      U.uCamW.value.copy(p);
      cam.update(renderer, scene);
    });
  };
  const atlasA = new THREE.WebGLRenderTarget(384, 192, { type: THREE.HalfFloatType, depthBuffer: false });
  const atlasB = new THREE.WebGLRenderTarget(384, 192, { type: THREE.HalfFloatType, depthBuffer: false });
  run(pass1, 0);
  toAtlas(renderer, pass1, atlasA); U.uPrA.value = atlasA.texture;
  run(pass2, 1);
  toAtlas(renderer, pass2, atlasB); U.uPrA.value = atlasB.texture;
  U.uProbeMode.value = 1;
  pass1.forEach(rt => rt.dispose()); pass2.forEach(rt => rt.dispose()); atlasA.dispose();
  hideList.forEach((o, i) => o.visible = vis[i]);
  scene.background = bg;
  U.uCamW.value.copy(camPrev);
}

// Pack the probe cube maps into one octahedral atlas: 8 probes across, 4 blur levels down.
function toAtlas(renderer, cubes, target) {
  const u = { c0: {}, c1: {}, c2: {}, c3: {}, c4: {}, c5: {}, c6: {}, c7: {} };
  cubes.forEach((rt, i) => u['c' + i] = { value: rt.texture });
  const m = new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform samplerCube c0,c1,c2,c3,c4,c5,c6,c7; varying vec2 vUv;
      vec3 octDec(vec2 f){ f=f*2.-1.; vec3 n=vec3(f.x,1.-abs(f.x)-abs(f.y),f.y); float t=max(-n.y,0.); n.x+=n.x>=0.?-t:t; n.z+=n.z>=0.?-t:t; return normalize(n); }
      vec3 smp(int i, vec3 d, float l){ if(i==0) return textureLod(c0,d,l).rgb; if(i==1) return textureLod(c1,d,l).rgb; if(i==2) return textureLod(c2,d,l).rgb; if(i==3) return textureLod(c3,d,l).rgb;
        if(i==4) return textureLod(c4,d,l).rgb; if(i==5) return textureLod(c5,d,l).rgb; if(i==6) return textureLod(c6,d,l).rgb; return textureLod(c7,d,l).rgb; }
      void main(){ vec2 g=vUv*vec2(8.,4.); int i=int(g.x); float lvl=floor(g.y); vec2 o=(fract(g)-1./48.)*48./46.; o=clamp(o,0.,1.);
        vec3 d=octDec(o); vec3 c=smp(i,d,lvl*1.55);
        gl_FragColor=vec4(c,1.); }` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); const s = new THREE.Scene(); s.add(q);
  renderer.setRenderTarget(target); renderer.render(s, new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)); renderer.setRenderTarget(null);
}

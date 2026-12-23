// One hand-written physically based shader for the whole interior.
import * as THREE from 'three';
import { LIGHTS, GRID, TABLES, HALL, MOON_DIR, HERO, LAMP_H, COVE } from './layout.js';

export const CELL = { x0: -7, z0: -22, nx: 14, nz: 40, k: 12 };
const NL = LIGHTS.length;
const lightData = new Float32Array(NL * 2 * 4);
LIGHTS.forEach((l, i) => { lightData.set([...l.p, l.r], i * 4); lightData.set([...l.c, l.type === 1 ? 10 + l.tile : l.size], (NL + i) * 4); });
export const lightTex = new THREE.DataTexture(lightData, NL, 2, THREE.RGBAFormat, THREE.FloatType); lightTex.needsUpdate = true;
const base = lightData.slice();
export function setLight(i, k, dx = 0, dy = 0, dz = 0) { const o = (NL + i) * 4; for (let c = 0; c < 3; c++) lightData[o + c] = base[o + c] * k; lightData[i * 4] = base[i * 4] + dx; lightData[i * 4 + 1] = base[i * 4 + 1] + dy; lightData[i * 4 + 2] = base[i * 4 + 2] + dz; lightTex.needsUpdate = true; }
const cells = new Float32Array(CELL.nx * CELL.nz * CELL.k).fill(-1); // 3 RGBA texels per cell
for (let z = 0; z < CELL.nz; z++) for (let x = 0; x < CELL.nx; x++) {
  const X = CELL.x0 + x, Z = CELL.z0 + z, L = [];
  LIGHTS.forEach((l, i) => { const d = Math.hypot(Math.max(X - l.p[0], 0, l.p[0] - X - 1), Math.max(Z - l.p[2], 0, l.p[2] - Z - 1)); if (d < l.r) L.push([l.c[0] * (1 - d / l.r), i]); });
  L.sort((a, b) => b[0] - a[0]).slice(0, CELL.k).forEach(([, i], k) => cells[(z * CELL.nx + x) * CELL.k + k] = i);
}
const cellTex = new THREE.DataTexture(cells, CELL.nx * 3, CELL.nz, THREE.RGBAFormat, THREE.FloatType); cellTex.needsUpdate = true;

export const TILES = 4, TILE = 512;
export const SPOT_FOV = 140, SPOT_NEAR = 0.05, SPOT_FAR = 1.6;
export const U = { // shared uniforms
  uLight: { value: lightTex }, uCell: { value: cellTex }, uTime: { value: 0 },
  uV0: { value: null }, uV1: { value: null }, uV2: { value: null }, uV3: { value: null },
  uAtlas: { value: null }, uMoonMap: { value: null }, uMoonHero: { value: null },
  uMoonM: { value: new THREE.Matrix4() }, uMoonHM: { value: new THREE.Matrix4() },
  uMoonDir: { value: new THREE.Vector3(...MOON_DIR) }, uMoonCol: { value: new THREE.Vector3() },
  uEnvA: { value: null }, uEnvH: { value: null }, uEnvOn: { value: 0 }, uFlip: { value: new THREE.Vector3(1, 1, 1) }, uEnvAP: { value: new THREE.Vector3(0, 2.4, -2) }, uEnvHP: { value: new THREE.Vector3(HERO.x + .15, 1.12, HERO.z + .1) },
  uRefl: { value: null }, uReflOn: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uClipY: { value: -1e3 }, uFr: { value: 0 }, uSoft: { value: 16 },
};
export function setGI(buf) {
  const a = new Uint16Array(buf), [x, y, z] = GRID.n, N = x * y * z, T = [0, 1, 2].map(() => new Uint16Array(N * 4));
  for (let i = 0; i < N; i++) for (let k = 0; k < 12; k++) T[k >> 2][i * 4 + (k & 3)] = a[i * 12 + k];
  T.forEach((d, i) => { const t = new THREE.Data3DTexture(d, x, y, z); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U['uV' + i].value = t; });
}

export const LIGHT_GLSL = /* glsl */`
precision highp sampler3D;
uniform sampler2D uLight, uCell, uAtlas, uMoonMap, uMoonHero; uniform sampler3D uV0, uV1, uV2;
uniform samplerCube uEnvA, uEnvH; uniform float uEnvOn, uTime, uSoft; uniform vec3 uFlip, uEnvAP, uEnvHP, uMoonDir, uMoonCol; uniform mat4 uMoonM, uMoonHM; uniform float uFr;
const float PI = 3.14159265;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056,.00583715)))); }
vec2 vogel(float i, float n, float r){ float a = i*2.39996323 + r; return sqrt((i+.5)/n)*vec2(cos(a), sin(a)); }
void gi(vec3 p, vec3 n, out vec3 irr, out vec3 mean){
  vec3 q = (p + n*.16 - vec3(${GRID.min.map(v => v.toFixed(2))}))/vec3(${GRID.max.map((v, i) => (v - GRID.min[i]).toFixed(2))});
  vec4 a = texture(uV0,q), b = texture(uV1,q), c = texture(uV2,q);
  mean = a.rgb; vec3 bx = vec3(a.a,b.rg), by = vec3(b.ba,c.r), bz = c.gba;
  irr = max(a.rgb + bx*n.x + by*n.y + bz*n.z, a.rgb*.12);
}
// percentage-closer soft shadows: sharp where things touch, soft further away
float spotShadow(int tile, vec3 lp, vec3 p, vec3 n, float rnd){
  vec3 d = p + n*.004 - lp; float z = -d.y; if (z < ${SPOT_NEAR.toFixed(2)}) return 1.;
  float k = 1./tan(radians(${(SPOT_FOV / 2).toFixed(1)})); vec2 uv = vec2(d.x, -d.z)/z*k; if (max(abs(uv.x), abs(uv.y)) > .97) return 1.;
  vec2 org = vec2(float(tile%${TILES}), float(tile/${TILES}))/${TILES}.; float s = 1./${TILES}.; vec2 c = org + (uv*.5+.5)*s;
  float N = ${SPOT_NEAR.toFixed(2)}, F = ${SPOT_FAR.toFixed(2)}; if (z > F) z = F; 
  float search = .034*k/z*.5*s*2.2, bl = 0., cnt = 0.; vec2 lo = org + .002, hi = org + s - .002;
  for (float i=0.;i<8.;i++){ float e = texture(uAtlas, clamp(c + vogel(i,8.,rnd)*search, lo, hi)).r; float ez = N*F/(F - e*(F-N)); if (ez < z - .004){ bl += ez; cnt++; } }
  if (cnt < .5) return 1.; bl /= cnt;
  float pen = clamp(.055*(z-bl)/bl*k/z*.5*s, .00025, .02), sh = 0.;
  for (float i=0.;i<uSoft;i++){ float e = texture(uAtlas, clamp(c + vogel(i,uSoft,rnd)*pen, lo, hi)).r; float ez = N*F/(F - e*(F-N)); sh += smoothstep(.006, .002, z - ez); }
  return sh/uSoft;
}
float orthoShadow(sampler2D m, vec3 q, float texel, float zr, float size, float rnd, float bias){
  float bl = 0., cnt = 0.; for (float i=0.;i<8.;i++){ float e = texture(m, q.xy + vogel(i,8.,rnd)*max(.045/size, texel*2.)).r; if (e < q.z - bias/zr){ bl += e; cnt++; } }
  if (cnt < .5) return 1.; float pen = clamp((q.z - bl/cnt)*zr*.014/size, texel*.8, .06/size), s = 0.;
  for (float i=0.;i<uSoft;i++) s += step(q.z - bias/zr, texture(m, q.xy + vogel(i,uSoft,rnd)*pen).r); return s/uSoft;
}
#ifdef FLOOR
#define MOONHI .05
#define MOONCO .03
#else
#define MOONHI 4.
#define MOONCO .09
#endif
vec3 roll(vec3 c, float m){ return c/(1.+max(c.r,max(c.g,c.b))/m); }
float moonShadow(vec3 p, vec3 n, float rnd){
  vec3 h = (uMoonHM*vec4(p + n*.003, 1.)).xyz*.5+.5; if (all(lessThan(abs(h-.5), vec3(.48)))) return orthoShadow(uMoonHero, h, 1./2048., 14., 2.6, rnd, .006);
  vec3 q = (uMoonM*vec4(p + n*.03, 1.)).xyz*.5+.5; if (any(greaterThan(abs(q-.5), vec3(.5)))) return 0.; return orthoShadow(uMoonMap, q, 1./2048., 50., 42., rnd, .06);
}
float lobe(float c){ return .10 + smoothstep(.28,.66,c) + .55*smoothstep(.62,.92,-c); }
vec3 boxProject(vec3 p, vec3 r, vec3 c){ vec3 a = (vec3(${HALL.x0}.,0.,${HALL.z0}.) - p)/r, b = (vec3(${HALL.x1}.,9.2,${HALL.z1}.) - p)/r, m = max(a,b); float t = max(min(min(m.x,m.y),m.z), 0.); return p + r*t - c; }
vec3 env(vec3 p, vec3 r, float rough){
  if (uEnvOn < .5) return vec3(0); float lod = sqrt(rough)*7.;
  float h = smoothstep(1.7,.9,distance(p, uEnvHP)); vec3 a = vec3(0), b = vec3(0);
  if (h < 1.) a = textureLod(uEnvA, boxProject(p,r,uEnvAP)*uFlip, lod).rgb;
  if (h > 0.) b = textureLod(uEnvH, (r*1.2 + (p-uEnvHP)*.8)*uFlip, lod).rgb; return min(mix(a,b,h), vec3(6.));
}
float D(float a, float nh){ float a2=a*a, d=nh*nh*(a2-1.)+1.; return a2/(PI*d*d); }
float Vis(float a, float nv, float nl){ return .5/(mix(2.*nl*nv, nl+nv, a)+1e-4); }
`;

const VERT = /* glsl */`
attribute vec3 color; varying vec3 vP, vN, vC, vO; varying vec2 vUv; varying float vSeed; uniform float uTime, uSway; uniform vec4 uPivot;
#ifdef SKIN
#endif
void main(){
  vec4 p = vec4(position,1.); vec3 n = normal; vO = position; vC = color; vUv = uv; vSeed = 0.;
  #ifdef USE_INSTANCING
    p = instanceMatrix*p; n = mat3(instanceMatrix)*n; vSeed = fract(dot(instanceMatrix[3].xyz, vec3(7.13,3.71,5.17)));
    #ifdef USE_INSTANCING_COLOR
      vC *= instanceColor;
    #endif
  #endif
  p = modelMatrix*p; n = mat3(modelMatrix)*n;
  #ifdef CURTAIN
    { float k = smoothstep(6.4, .7, p.y); float a = sin(uTime*.43 + p.z*1.7) + .6*sin(uTime*.71 + p.z*3.1 + p.y); p.x += .012*k*a; p.z += .008*k*sin(uTime*.37 + p.z*2.3); }
  #endif
  vP = p.xyz; vN = n; gl_Position = projectionMatrix*viewMatrix*p;
}`;
const FRAG = /* glsl */`
${LIGHT_GLSL}
varying vec3 vP, vN, vC, vO; varying vec2 vUv; varying float vSeed;
uniform sampler2D tG, tN, tMap, uRefl; uniform float uReflOn, uClipY; uniform vec2 uRes;
uniform vec3 uA, uB; uniform vec2 uR, uUV; uniform float uMetal, uBump, uCoat, uSheen, uTrans, uEmis, uSpec; uniform vec3 uSheenC;
out vec4 outC;
vec3 bumpN(vec3 N, vec2 uv, vec2 t, float k){
  vec3 dp1 = dFdx(vP), dp2 = dFdy(vP); vec2 d1 = dFdx(uv), d2 = dFdy(uv); vec3 a = cross(dp2,N), b = cross(N,dp1);
  vec3 T = a*d1.x + b*d2.x, B = a*d1.y + b*d2.y; float m = max(dot(T,T), dot(B,B)); if (m < 1e-20) return N; return normalize(N + (T*t.x + B*t.y)*inversesqrt(m)*k);
}
void main(){
  if (vP.y < uClipY) discard;
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN); if (dot(N, cross(dFdx(vP), dFdy(vP))) < 0.) N = -N; vec3 Ng = N;
  vec2 uv = vUv*uUV; vec3 alb; float rough, ao = 1., metal = uMetal; vec4 g; vec3 emis = vec3(0); float opac = 1.;
  #if defined(SOLID)
    vec3 o = vO*uUV.x + vSeed*vec3(3.1,7.7,1.9); vec3 w = abs(normalize(vN)); float wx = w.x/(w.x+w.z+1e-3);
    g = mix(texture(tG, o.yx), texture(tG, o.yz+.37), smoothstep(.3,.7,wx)); uv = mix(o.yx, o.yz, step(.5,wx));
  #else
    g = texture(tG, uv);
  #endif
  vec2 nt = texture(tN, uv).xy*2.-1.; 
  alb = mix(uA, uB, g.r)*vC; rough = mix(uR.x, uR.y, g.g); ao *= mix(1., g.a, .8);
  #if defined(MAP)
    vec4 mp = texture(tMap, vUv); alb = mp.rgb*vC*mix(.82,1.1,g.r); 
    #ifdef GILD
      metal = smoothstep(.02,.2, mp.r - mp.b*1.05); rough = mix(rough,.32,metal);
    #endif
  #endif
  #if defined(BOARD)
    // vUv: square units, playing field 0..8
    vec2 s = floor(vUv), f = fract(vUv); vec2 aa = fwidth(vUv); float inF = step(0.,vUv.x)*step(vUv.x,8.)*step(0.,vUv.y)*step(vUv.y,8.);
    float dk = mod(s.x+s.y,2.); vec2 su = vUv*.055*uUV.x; if (inF > .5) su = (mod(s.x*3.+s.y,4.)<2. ? f.xy : f.yx)*.055*uUV.x + fract(sin(vec2(dot(s,vec2(12.9,78.2)),dot(s,vec2(39.3,11.1))))*437.5)*5.;
    vec2 gx = dFdx(vUv)*.055*uUV.x, gy = dFdy(vUv)*.055*uUV.x; g = textureGrad(tG, su, gx, gy); float tone = fract(sin(dot(s,vec2(41.3,17.7)))*917.3);
    vec3 lt = mix(vec3(.60,.39,.19), vec3(.74,.53,.29), g.r)*(.88+.2*tone), dd = mix(vec3(.10,.032,.014), vec3(.205,.075,.032), g.r)*(.8+.4*tone);
    alb = inF > .5 ? mix(lt, dd, 1.-dk) : mix(vec3(.075,.024,.012), vec3(.15,.052,.022), g.r);
    vec2 e = min(f, 1.-f); float ln = min(e.x/max(aa.x,.012), e.y/max(aa.y,.012)); alb *= inF > .5 ? mix(.45,1.,clamp(ln,0.,1.)) : 1.;
    vec2 q = abs(vUv-4.); float m = max(q.x,q.y), wd = fwidth(m); float inl = smoothstep(wd+.035,.035,abs(m-4.14)); alb = mix(alb, vec3(.62,.42,.18), inl);
    rough = mix(.26,.42,g.g) + .1*smoothstep(.35,.0,length(f-.5))*inF; nt = textureGrad(tN, su, gx, gy).xy*2.-1.;
  #endif
  #if defined(CARPET)
    rough = 1.;
  #endif
  N = bumpN(N, uv, nt, uBump);
  float nv = clamp(dot(N,V), .02, 1.), rnd = ign(gl_FragCoord.xy + 5.588238*uFr)*6.2831;
  #ifdef VELVETY
    // crushed pile: nap direction changes the sheen in soft patches
    float nap = texture(tG, uv*.07).b*2.-1.; alb *= 1. + .35*nap;
  #endif
  vec3 F0 = mix(vec3(uSpec), alb, metal), dif = alb*(1.-metal); float a = max(rough*rough, .002);
  vec3 irr, mean; gi(vP, N, irr, mean); 
  vec3 Ld = irr*ao, Ls = vec3(0), Lc = vec3(0), Lsh = mean*1.3*pow(1.-nv, 3.), Lt = vec3(0);
  vec2 cu = floor(vP.xz - vec2(${CELL.x0}., ${CELL.z0}.)); cu = clamp(cu, vec2(0), vec2(${CELL.nx - 1}., ${CELL.nz - 1}.));
  for (int k=0;k<3;k++){ vec4 ids = texelFetch(uCell, ivec2(int(cu.x)*3+k, int(cu.y)), 0);
    for (int j=0;j<4;j++){ int id = int(ids[j]); if (ids[j] < -.5) { k = 3; break; }
      vec4 P = texelFetch(uLight, ivec2(id,0), 0), C = texelFetch(uLight, ivec2(id,1), 0); vec3 l = P.xyz - vP; float d2 = dot(l,l); if (d2 > P.w*P.w) continue;
      float d = sqrt(d2); l /= d; float w = 1.-pow(d/P.w,4.); w *= w; float nl = dot(N,l); float size = C.w; float sh = 1., in0 = w/(d2+.004+(size < 1. ? size*size*2. : 0.));
      if (C.w > 9.5){ size = .05; in0 = w/(d2+.07)*lobe(l.y); if (l.y > .2 && nl > -.3) sh = spotShadow(int(C.w-9.5), P.xyz, vP, Ng, rnd); }
      vec3 E = C.rgb*in0*sh; float wl = uTrans*.5; Ld += E*max((nl+wl)/(1.+wl), 0.)*step(0., dot(Ng,l)+.05+wl); Lt += E*max(-nl,0.);
      if (nl > 0.){ vec3 h = normalize(l+V); float nh = max(dot(N,h),0.), vh = max(dot(V,h),0.), a2 = min(1., a + size/d*.5), nm = a/a2; nm *= nm; vec3 F = F0 + (1.-F0)*pow(1.-vh,5.);
        Ls += E*nl*D(a2,nh)*nm*Vis(a2,nv,nl)*F*PI*(a2 > a*1.01 ? 1.5 : 1.);
        if (uCoat > 0.){ float ac = min(1.,.018 + size/d*.5), ngh = max(dot(normalize(mix(Ng,N,.25)),h),0.); float cn = .018/ac; Lc += E*nl*D(ac,ngh)*cn*cn*1.8*Vis(ac,nv,nl)*(.04+.96*pow(1.-vh,5.))*PI; }
        Lsh += E*nl*pow(1.-nh*nh, 1.5)*.9*(.35+.65*pow(1.-nv,2.)); } } }
  { vec3 l = uMoonDir; float nl = dot(N,l); if (nl > 0. || uTrans > 0.) { float sh = moonShadow(vP, Ng*sign(nl), rnd); vec3 E = uMoonCol*sh; Ld += E*max(nl,0.)*step(-.05,dot(Ng,l)); Lt += E*max(-nl,0.);
      if (nl > 0.){ vec3 h = normalize(l+V); float nh = max(dot(N,h),0.), vh = max(dot(V,h),0.), a2 = max(a,.012); vec3 F = F0+(1.-F0)*pow(1.-vh,5.); Ls += roll(E*nl*D(a2,nh)*Vis(a2,nv,nl)*F*PI, MOONHI);
        if (uCoat > 0.) Lc += roll(E*nl*D(.02, max(dot(Ng,h),0.))*Vis(.02,nv,nl)*(.04+.96*pow(1.-vh,5.))*PI, MOONCO); Lsh += E*nl*pow(1.-nh*nh,1.5)*(.35+.65*pow(1.-nv,2.)); } } }
  if (vP.y > 6.8) for (float s=-1.;s<2.;s+=2.){ vec2 d=vec2(s*${COVE.x},${COVE.y})-vP.xy; float r=length(d)+.12; Ld += vec3(${COVE.c})*max(dot(N.xy,d)/r,0.)*smoothstep(-.05,.35,-d.y)/r; }
  // environment reflections, dimmed where the probes say little light arrives
  vec3 R = reflect(-V,N); vec3 Fe = F0 + (max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.); vec2 ab = vec2(-1.04,1.04)*(min((1.-rough)*(1.-rough), exp2(-9.28*nv))*(1.-rough)+.04-.0425*rough*0.) + vec2(1.-rough*.6, 0.);
  float occ = clamp(dot(mean+irr,vec3(.33))*22., .12, 1.)*mix(1.,ao,.6);
  vec3 En = mix(env(vP, R, min(rough,.5)), mean*1.1, smoothstep(.42,.72,rough)); vec3 spec = Ls + En*Fe*occ*mix(1.,.55,rough); 
  float cf = 0.; vec3 coatE = vec3(0);
  if (uCoat > 0.){ vec3 Nc = normalize(mix(Ng,N,.25)); vec3 Rc = reflect(-V,Nc); cf = .04+.96*pow(1.-clamp(dot(Nc,V),0.,1.),5.); coatE = env(vP, Rc, .07)*occ;
    #ifdef FLOOR
      if (uReflOn > .5){ vec2 su = gl_FragCoord.xy/uRes; su.x = su.x; vec2 off = (N.xz-Ng.xz)*.10; float ld = 1.+g.g*2.; vec3 r = vec3(0); for (float i=0.;i<5.;i++) r += textureLod(uRefl, su + off + vogel(i,5.,rnd)*vec2(.0035,.009), ld).rgb; coatE = r/5.; cf = .055 + .85*pow(1.-clamp(dot(Ng,V),0.,1.),4.5); }
    #endif
    cf *= uCoat; }
  vec3 col = dif*Ld*(1.-cf) + spec*(1.-cf*.5) + Lc*uCoat + coatE*cf + uSheenC*uSheen*Lsh + (dif*.6+uSheenC*.0)*Lt*uTrans + emis;
  #if defined(MAP)
    col += mp.rgb*uEmis;
  #else
    col += alb*uEmis;
  #endif
  outC = vec4(min(col, vec3(24.)), opac);
}`;
export const mats = {};
export function mat(name, o = {}, tex) {
  const d = { glslVersion: THREE.GLSL3 };
  const defines = {}; for (const f of o.defs || []) defines[f] = 1;
  const v3 = c => new THREE.Vector3(...c);
  const m = new THREE.ShaderMaterial({ ...d, vertexShader: VERT.replaceAll('attribute', 'in').replaceAll('varying', 'out'), fragmentShader: FRAG.replaceAll('varying', 'in'), defines, side: THREE.DoubleSide,
    uniforms: { ...U, tG: { value: tex[o.tex].g }, tN: { value: tex[o.tex].n }, tMap: { value: o.map || null }, uA: { value: v3(o.a || [1, 1, 1]) }, uB: { value: v3(o.b || o.a || [1, 1, 1]) }, uR: { value: new THREE.Vector2(...(o.r || [.5, .6])) }, uUV: { value: new THREE.Vector2(...(Array.isArray(o.uv) ? o.uv : [o.uv || 1, o.uv || 1])) },
      uMetal: { value: o.metal || 0 }, uBump: { value: o.bump ?? 1 }, uCoat: { value: o.coat || 0 }, uSheen: { value: o.sheen || 0 }, uSheenC: { value: v3(o.sheenC || [1, 1, 1]) }, uTrans: { value: o.trans || 0 }, uEmis: { value: o.emis || 0 }, uSpec: { value: o.spec ?? .04 } } });
  m.name = name; return mats[name] = m;
}

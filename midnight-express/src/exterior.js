// The winter world outside: terrain, forests, a ravine with a stone viaduct, a frozen lake, cabins,
// valley mist, and the night sky (moon, stars, clouds, aurora).
// World coordinates: X along the track (Xw), the exterior group moves by -trainDistance each frame.
// Near the track the world is periodic in X with period S, so the 60-second film loops seamlessly.
import * as THREE from 'three';
import { C, rng, TAU, clamp, lerp, smooth, fbm3, ridged3, pnoise } from './layout.js';
import { COMMON } from './glsl.js';
import { U } from './materials.js';

const S = C.S;
export const EXT = {
  uSkyCube: { value: null }, uSkyTex: { value: null }, uSkyVP: { value: new THREE.Matrix4() },
  uDens: { value: null }, uCabins: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) },
  uSampleJ: { value: 0 },
};

// ---------------------------------------------------------------- terrain function
const openX = X => smooth(150, 240, X) * (1 - smooth(690, 790, X));
const LAKE = { x: 650, z: -250, rx: 170, rz: 140, y: -7 };
const RAV = { x: 395, floor: -112 };
export function heightAt(X, Z) {
  const az = Math.abs(Z);
  const o = openX(X);
  // periodic micro-terrain near the track
  let near = pnoise(X, Z, 0.012, S, 4) * 7 + pnoise(X, Z, 0.05, S, 3) * 1.6;
  // non-periodic large scale terrain further away
  const big = fbm3(X * 0.0025, 1.3, Z * 0.0025, 5) * 40 + fbm3(X * 0.01, 4.1, Z * 0.01, 4) * 8;
  const wb = smooth(70, 160, az);
  let h = -2.6 + lerp(near, near * 0.4 + big, wb);
  if (Z > 0) {
    // right: the hillside falls away to a broad valley
    const fall = o * (smooth(6, 380, Z) * 175 - smooth(300, 900, Z) * 10);
    h -= fall + (1 - o) * smooth(200, 700, Z) * 60;
    h += smooth(900, 1800, Z) * 260 * (0.6 + 0.4 * fbm3(X * 0.002, 7, Z * 0.002, 3));
  } else {
    // left: rolling hills rising slowly
    h += smooth(30, 600, az) * (25 + 30 * o) + smooth(600, 1500, az) * 120;
    // frozen lake basin
    const ld = Math.hypot((X - LAKE.x) / LAKE.rx, (Z - LAKE.z) / LAKE.rz) + fbm3(X * 0.01, 2, Z * 0.01, 3) * 0.25;
    const lk = 1 - smooth(0.85, 1.25, ld);
    h = lerp(h, LAKE.y - 1.5 * (1 - smooth(0.0, 0.9, ld)), lk);
  }
  // the ravine crossing under the viaduct
  const dx = Math.abs(X - RAV.x);
  const w = 1 - smooth(18, 95, dx + fbm3(Z * 0.01, 3, X * 0.01, 3) * 25);
  if (w > 0) {
    const floor = RAV.floor - 65 * smooth(0, 400, Z) + fbm3(X * 0.02, 5, Z * 0.02, 3) * 6;
    const k = Math.pow(w, 0.6);
    h = lerp(h, Math.min(h, floor), k);
  }
  // embankment: flat ballast shoulder near the rails (not on the viaduct)
  const onV = 1 - smooth(85, 100, dx);
  const shoulder = -1.55 - Math.max(0, az - 2.2) * 0.35;
  const e = (1 - smooth(2.5, 10, az)) * (1 - onV);
  h = lerp(h, Math.max(shoulder, Math.min(h, shoulder + 0.4)), e);
  return h;
}
export function densityAt(X, Z) {
  const az = Math.abs(Z);
  if (az < 4.2) return 0;
  const o = openX(X);
  const cl = fbm3(X * 0.02, 9.1, Z * 0.02, 3);
  let d;
  if (az < 160) {
    // near band uses periodic noise so the seam matches
    const pc = pnoise(X, Z, 0.03, S, 3);
    const forest = 0.92 - 0.25 * smooth(0.25, 0.5, pc);
    const right = Z > 0 ? (0.05 + 0.25 * smooth(0.05, 0.3, pc)) * smooth(8, 30, az) : (0.15 + 0.6 * smooth(0.0, 0.25, pc));
    d = lerp(forest, right, o);
  } else d = 0.25 + 0.55 * smooth(-0.05, 0.25, cl);
  // nothing on the lake, the ravine floor or the steep walls, sparse on the valley floor
  if (Z < 0) { const ld = Math.hypot((X - LAKE.x) / LAKE.rx, (Z - LAKE.z) / LAKE.rz); d *= smooth(1.0, 1.2, ld); }
  const dx = Math.abs(X - RAV.x); d *= 0.15 + 0.85 * smooth(70, 110, dx);
  if (Z > 0 && o > 0) d *= lerp(1, 0.35 + 0.5 * smooth(0, 0.3, cl), smooth(250, 450, Z) * o);
  return clamp(d, 0, 1);
}

// ---------------------------------------------------------------- shared exterior GLSL
const EXTGL = /* glsl */`
uniform vec3 uMoonDir; uniform vec3 uMoonCol; uniform vec3 uCamW;
#ifndef MCOL
#define MCOL (uMoonCol*.3)
#endif
uniform samplerCube uSkyCube;
uniform vec4 uCabins[4];
uniform float uSampleJ;
vec3 skyAmb(vec3 n){ return textureLod(uSkyCube,n,5.).rgb; }
float mistD(vec3 p){
  float X=p.x+uTrainD;
  float a=6.2832*uTime/60.;
  vec3 q=vec3(X*.0045,p.y*.012,p.z*.0045)+vec3(cos(a),0.,sin(a))*.35+vec3(uTime*.0,0.,0.);
  float n=vnoise(q)*.6+vnoise(q*2.3+4.)*.4;
  float valley=exp(-max(p.y+128.,0.)/16.);
  float ground=exp(-max(p.y+3.,0.)/3.)*.18;
  return (valley*smoothstep(.3,.75,n)*1.2+valley*.18+ground*smoothstep(.35,.7,n))*.0065;
}
vec3 fogApply(vec3 col, vec3 wp){
  vec3 rd=wp-uCamW; float d=length(rd); rd/=d;
  // thin moonlit haze thickening with distance and towards low altitude
  float H=320.; float y0=uCamW.y+200.; float k=.00011;
  float dy=rd.y*d; float od= abs(dy)>.01 ? k*H*exp(-y0/H)*(1.-exp(-dy/H))/(dy/d) : k*d*exp(-y0/H);
  od=max(od,0.)*d/max(d,1e-3);
  // valley mist banks: a few jittered samples along the ray
  float md=min(d,4000.); float mo=0.; float j=fract(uSampleJ*.618+hash12(gl_FragCoord.xy));
  for(int i=0;i<6;i++){ float t=(float(i)+j)/6.; t=t*t; vec3 p=uCamW+rd*md*t; mo+=mistD(p); }
  mo*=md/6.*1.7;
  float ph=pow(max(dot(rd,uMoonDir),0.),6.);
  vec3 fc=textureLod(uSkyCube,normalize(vec3(rd.x,max(rd.y,.04),rd.z)),3.).rgb*1.1+MCOL*(.012+.05*ph);
  vec3 mc=MCOL*(.11+.25*ph)+skyAmb(vec3(0,1,0))*.6;
  float T=exp(-od), Tm=exp(-mo);
  col=col*T+fc*(1.-T);
  col=col*Tm+mc*(1.-Tm);
  return col;
}
vec3 cabinGlow(vec3 wp){
  vec3 g=vec3(0.);
  for(int i=0;i<4;i++){ vec4 c=uCabins[i]; if(c.w<=0.) continue; vec3 d=wp-vec3(c.x-uTrainD,c.y,c.z); float r2=dot(d,d); g+=vec3(1.,.55,.22)*c.w/(r2*.05+1.)*exp(-r2*.0012); }
  return g;
}
`;

const VERT = /* glsl */`
attribute vec2 aT;
varying vec3 vW; varying vec3 vN; varying vec2 vT; varying float vSeed;
void main(){
  vec4 lp=vec4(position,1.); vec3 n=normal; vSeed=0.;
#ifdef USE_INSTANCING
  lp=instanceMatrix*lp; n=mat3(instanceMatrix)*n; vSeed=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.311);
#endif
  vec4 wp=modelMatrix*lp; vW=wp.xyz; vN=normalize(mat3(modelMatrix)*n); vT=aT;
  gl_Position=projectionMatrix*viewMatrix*wp;
}`;

function extMat(frag, opts = {}) {
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, ...EXT, ...(opts.uniforms || {}) },
    vertexShader: VERT,
    fragmentShader: `${COMMON}\n${EXTGL}\nvarying vec3 vW; varying vec3 vN; varying vec2 vT; varying float vSeed;\n${frag}`,
    side: opts.side ?? THREE.FrontSide,
  });
  m.extensions = { derivatives: true };
  return m;
}

const SNOWLIT = /* glsl */`
vec3 snowShade(vec3 alb, vec3 N, vec3 V, vec3 wp, float ao, float sparkle){
  float nl=dot(N,uMoonDir);
  vec3 L=MCOL*(sat(nl*.85+.15)*.95);
  vec3 amb=skyAmb(N)*1.35*ao;
  vec3 col=alb*(L/PI*ao*.9+amb);
  // blue shadows: shaded snow picks up the sky
  col+=alb*vec3(.015,.03,.07)*(1.-sat(nl))*ao;
  // glints
  vec3 h=normalize(uMoonDir+V); float sp=pow(sat(dot(N,h)),300.)*sparkle;
  col+=MCOL*sp*6.;
  col+=alb*cabinGlow(wp)*ao;
  return col;
}`;

const TERRAIN_FRAG = /* glsl */`
uniform sampler2D uDens;
${SNOWLIT}
void main(){
  vec3 wp=vW; float X=wp.x+uTrainD; vec3 P=vec3(X,wp.y,wp.z);
  vec3 N=normalize(vN);
  float dist=length(uCamW-wp);
  float fade=1.-smoothstep(80.,600.,dist);
  // wind-carved drifts and fine snow detail
  float h=fbm3o(P*vec3(.15,.3,.15))*.6+vnoise(P*1.8)*.12*fade+vnoise(P*7.)*.03*fade;
  N=bumpN(N,wp,h,.6);
  float slope=1.-N.y;
  float rn=fbm3o(P*.05);
  float rock=smoothstep(.42,.62,slope+rn*.25-.08);
  vec2 duv=vec2((X+500.)/(${(S + 1000).toFixed(1)}),(wp.z+700.)/1400.);
  float dens= (duv.x>0.&&duv.x<1.&&duv.y>0.&&duv.y<1.) ? texture(uDens,duv).r : .3;
  vec3 snow=vec3(.82,.86,.92)*(.92+.08*rn);
  vec3 rk=vec3(.05,.045,.045)*(.6+.8*fbm3o(P*.4));
  vec3 alb=mix(snow,rk,rock);
  // forest floor under the trees: needles, shade and footprints of animals
  float ff=smoothstep(.2,.9,dens);
  alb*=1.-ff*.35*smoothstep(.4,.8,vnoise(P*.5));
  float ao=1.-ff*.45;
  vec3 V=normalize(uCamW-wp);
  float spk=step(.994,hash13(floor(P*45.)))*(1.-rock)*fade;
  vec3 col=snowShade(alb,N,V,wp,ao,spk);
  col=fogApply(col,wp);
  gl_FragColor=vec4(col,0.);
}`;

const FAR_FRAG = /* glsl */`
${SNOWLIT}
void main(){
  vec3 wp=vW; float X=wp.x+uTrainD; vec3 P=vec3(X,wp.y,wp.z);
  vec3 N=normalize(vN);
  float h=fbm3o(P*.02)*1.5+vnoise(P*.08)*.4;
  N=bumpN(N,wp,h,.8);
  float slope=1.-N.y;
  float rn=fbm3o(P*.004);
  float rock=smoothstep(.38,.62,slope+rn*.35-.12+vnoise(P*.03)*.15);
  float forest=smoothstep(900.,300.,wp.y)*smoothstep(.55,.35,slope)*smoothstep(.35,.6,vnoise(P*.012)*.7+vnoise(P*.05)*.3);
  vec3 alb=mix(vec3(.8,.84,.9),vec3(.045,.045,.05),rock);
  alb=mix(alb,vec3(.03,.045,.04),forest*.85);
  vec3 V=normalize(uCamW-wp);
  vec3 col=snowShade(alb,N,V,wp,1.-forest*.4,0.);
  col=fogApply(col,wp);
  gl_FragColor=vec4(col,0.);
}`;

const TREE_FRAG = /* glsl */`
void main(){
  vec3 wp=vW; float X=wp.x+uTrainD; vec3 P=vec3(X,wp.y,wp.z);
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  float dist=length(uCamW-wp);
  float n=vnoise(P*6.)*.5+vnoise(P*22.)*.3+vnoise(P*1.5)*.2;
  N=bumpN(N,wp,n*.06,1.);
  float snowAmt=smoothstep(.45,.75,N.y*.55+vT.x*.65+(n-.5)*.5+vSeed*.15-.05);
  vec3 needle=vec3(.012,.03,.022)*(.7+.6*vSeed)*(.7+.6*n);
  vec3 snow=vec3(.8,.85,.92);
  vec3 alb=mix(needle,snow,snowAmt);
  float ao=mix(.35,1.,vT.y);
  float nl=dot(N,uMoonDir);
  vec3 col=alb*(MCOL*sat(nl*.7+.3)*ao/PI*.95+skyAmb(N)*1.3*ao);
  col+=alb*cabinGlow(wp)*ao;
  vec3 V=normalize(uCamW-wp); vec3 h=normalize(uMoonDir+V);
  col+=MCOL*pow(sat(dot(N,h)),200.)*snowAmt*step(.97,hash13(floor(P*40.)))*3.*(1.-smoothstep(30.,200.,dist));
  col=fogApply(col,wp);
  gl_FragColor=vec4(col,0.);
}`;

const STONE_FRAG = /* glsl */`
${SNOWLIT}
void main(){
  vec3 wp=vW; float X=wp.x+uTrainD; vec3 P=vec3(X,wp.y,wp.z);
  vec3 N=normalize(vN);
  // ashlar blocks
  vec2 q = abs(N.x)>.5 ? P.zy : (abs(N.z)>.5 ? P.xy : P.xz);
  q*=vec2(1./.9,1./.45); q.x+=step(1.,mod(floor(q.y),2.))*.5;
  vec2 f=fract(q); float mortar=smoothstep(.0,.06,min(min(f.x,1.-f.x)*.5,min(f.y,1.-f.y)));
  float bid=hash12(floor(q));
  float rn=fbm3o(P*2.);
  N=bumpN(N,wp,mortar*.04+rn*.02,1.);
  vec3 alb=vec3(.16,.15,.14)*(.7+.5*bid)*(.75+.4*rn)*(.6+.4*mortar);
  float sn=smoothstep(.55,.8,N.y+rn*.3);
  sn=max(sn,smoothstep(.6,.2,mortar)*.0);
  alb=mix(alb,vec3(.8,.84,.9),sn);
  vec3 V=normalize(uCamW-wp);
  float ao=mix(.6,1.,smoothstep(-90.,-5.,wp.y));
  vec3 col=snowShade(alb,N,V,wp,ao,0.);
  col=fogApply(col,wp);
  gl_FragColor=vec4(col,0.);
}`;

const ICE_FRAG = /* glsl */`
uniform sampler2D uSkyTex; uniform mat4 uSkyVP;
${SNOWLIT}
void main(){
  vec3 wp=vW; float X=wp.x+uTrainD; vec3 P=vec3(X,wp.y,wp.z);
  vec3 N=vec3(0,1,0);
  vec3 V=normalize(uCamW-wp);
  float cr=1.-abs(gnoise(P*.15)); cr=pow(sat(cr),30.);
  float cr2=1.-abs(gnoise(P*.6+3.)); cr2=pow(sat(cr2),40.);
  float snowP=smoothstep(.45,.65,fbm3o(P*.03)+vnoise(P*.4)*.15);
  float rough=.03+cr*.2+snowP;
  vec3 nb=normalize(N+vec3(gnoise(P*2.)*.012,0.,gnoise(P*2.+7.)*.012));
  vec3 r=reflect(-V,nb);
  vec3 refl=textureLod(uSkyCube,r,rough*6.).rgb;
  float F=.02+.98*pow(1.-sat(dot(N,V)),5.);
  vec3 ice=vec3(.01,.02,.03)+vec3(.03,.06,.08)*cr2;
  vec3 col=ice*(skyAmb(N)*1.2+MCOL*.05)+refl*mix(F*2.5,.0,snowP);
  col+=MCOL*pow(sat(dot(r,uMoonDir)),400.)*12.*(1.-snowP);
  vec3 sn=snowShade(vec3(.8,.85,.92),normalize(N+vec3(0,0,0)),V,wp,1.,step(.995,hash13(floor(P*40.))));
  col=mix(col,sn,snowP*.9);
  col+=vec3(.6,.75,.9)*cr*.02;
  col=fogApply(col,wp);
  gl_FragColor=vec4(col,0.);
}`;

const LOG_FRAG = /* glsl */`
${SNOWLIT}
void main(){
  vec3 wp=vW; float X=wp.x+uTrainD; vec3 P=vec3(X,wp.y,wp.z);
  vec3 N=normalize(vN);
  vec3 V=normalize(uCamW-wp);
  vec3 col;
  if(vT.x>1.5){ // window: warm lamplight with mullions
    vec2 q=fract(vT.y*vec2(2.,1.)*0.+vec2(0.));
    col=vec3(1.,.55,.2)*3.2*(.8+.2*vnoise(P*3.));
  } else if(vT.x>.5){ // snow on the roof
    col=snowShade(vec3(.82,.86,.92),N,V,wp,1.,step(.993,hash13(floor(P*40.))));
  } else {
    float logs=sin(wp.y*26.)*.5+.5;
    N=bumpN(N,wp,logs*.03,1.);
    vec3 alb=vec3(.07,.045,.03)*(.6+.5*logs)*(.8+.4*vnoise(P*4.));
    col=snowShade(alb,N,V,wp,mix(.6,1.,logs),0.)+alb*vec3(1.,.55,.22)*.15;
  }
  col=fogApply(col,wp);
  gl_FragColor=vec4(col,0.);
}`;

// ---------------------------------------------------------------- sky
export const SKY_GL = /* glsl */`
uniform vec3 uMoonDir; uniform vec3 uMoonCol;
#ifndef MCOL
#define MCOL (uMoonCol*.3)
#endif
float tri(float x){return clamp(abs(fract(x)-.5),.01,.49);}
vec2 tri2(vec2 p){return vec2(tri(p.x)+tri(p.y),tri(p.y+tri(p.x)));}
mat2 mm2(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float triNoise2d(vec2 p, float ang){
  float z=1.8, z2=2.5, rz=0.; p*=mm2(p.x*.06); vec2 bp=p;
  for(int i=0;i<4;i++){ vec2 dg=tri2(bp*1.85)*.75; dg*=mm2(ang); p-=dg/z2; bp*=1.3; z2*=.45; z*=.42; p*=1.21+(rz-1.)*.02; rz+=tri(p.x+tri(p.y))*z; p*=-mat2(.95534,.29552,-.29552,.95534); }
  return clamp(1./pow(rz*29.,1.3),0.,.55);
}
vec3 aurora(vec3 rd){
  if(rd.y<.02) return vec3(0.);
  vec3 col=vec3(0.), avg=vec3(0.);
  float ang=6.2832*uTime/60.;
  for(int i=0;i<28;i++){
    float fi=float(i);
    float pt=((.8+pow(fi*1.6,1.4)*.002))/(rd.y*2.+.4);
    vec3 bp=pt*rd; vec2 p=bp.zx*1.1+vec2(1.5,-0.6);
    float rzt=triNoise2d(p,ang);
    vec3 c2=(sin(1.-vec3(2.15,-.5,1.2)+fi*1.6*.043)*.5+.5)*rzt;
    avg=mix(avg,c2,.5);
    col+=avg*exp2(-fi*1.6*.065-2.5)*smoothstep(0.,5.,fi*1.6);
  }
  col*=sat(rd.y*15.+.4);
  // keep the aurora away from the moon, strongest to the left and overhead
  col*=.55+.45*smoothstep(.2,-.6,dot(normalize(rd.xz),normalize(uMoonDir.xz)));
  return col*vec3(.75,1.15,1.)*2.6;
}
float cloudDen(vec3 rd){
  if(rd.y<.01) return 0.;
  vec2 uv=rd.xz/(rd.y+.06)*1.6;
  float a=6.2832*uTime/60.;
  vec3 q=vec3(uv,0.)+vec3(cos(a),sin(a),0.)*.08;
  float n=fbm(q*1.3)*.65+fbm(q*3.7+2.)*.35;
  float md=dot(rd,uMoonDir);
  float band=smoothstep(.95,.995,md)*.25;   // a thin veil drifting over the moon
  return smoothstep(.5,.78,n+band)*smoothstep(.01,.12,rd.y);
}
vec3 skyBase(vec3 rd){
  float h=max(rd.y,0.);
  vec3 zen=vec3(.004,.009,.028), hor=vec3(.035,.055,.085);
  vec3 c=mix(hor,zen,pow(h,.42));
  if(rd.y<0.) c=hor*mix(1.,.6,sat(-rd.y*4.));
  float md=max(dot(rd,uMoonDir),0.);
  c+=MCOL*(.006*pow(md,2.)+.03*pow(md,16.)+.15*pow(md,200.));
  // faint 22-degree halo
  c+=MCOL*.004*smoothstep(.02,0.,abs(acos(min(md,1.))-.384));
  return c;
}
vec3 skyNoStars(vec3 rd, float ak){
  vec3 c=skyBase(rd);
  // milky way
  vec3 mwN=normalize(vec3(.3,.6,-.7)); float mw=exp(-sq(dot(rd,mwN))*18.)*(fbm(rd*9.)*.7+fbm(rd*30.)*.3);
  c+=vec3(.025,.028,.04)*mw*smoothstep(0.,.2,rd.y);
  c+=aurora(rd)*ak;
  float cd=cloudDen(rd);
  float md=max(dot(rd,uMoonDir),0.);
  vec3 cl=vec3(.025,.032,.05)+MCOL*(.02+.35*pow(md,10.)+1.2*pow(md,120.));
  c=mix(c,cl,cd*.9);
  return c;
}`;

const SKYDOME_FRAG = /* glsl */`
${SKY_GL}
uniform sampler2D uSkyTex; uniform mat4 uSkyVP;
varying vec3 vDir;
float starField(vec3 rd, float scale, float th){
  vec3 q=rd*scale; vec3 id=floor(q); vec3 f=fract(q)-.5; vec3 h=hash33(id);
  if(h.x<th) return 0.;
  vec3 off=(h-.5)*.6; float d=length(f-off);
  float b=pow((h.x-th)/(1.-th),3.);
  return b*smoothstep(.12,.0,d);
}
void main(){
  vec3 rd=normalize(vDir);
  vec4 sp=uSkyVP*vec4(rd,0.); vec2 suv=sp.xy/sp.w*.5+.5;
  vec3 c = (sp.w>0.&&suv.x>-0.02&&suv.x<1.02&&suv.y>-0.02&&suv.y<1.02) ? texture(uSkyTex,clamp(suv,0.,1.)).rgb : skyNoStars(rd,1.);
  float cd=cloudDen(rd);
  // stars of different brightness and temperature, twinkling (periods divide 60 s)
  float s1=starField(rd,420.,.985), s2=starField(rd,170.,.992);
  vec3 h=hash33(floor(rd*420.));
  float tw=.75+.25*sin(6.2832*(uTime*(1.+floor(h.y*4.))/2.+h.z*6.));
  vec3 sc=mix(vec3(.7,.8,1.),vec3(1.,.85,.65),h.z);
  c+=sc*(s1*1.6*tw+s2*4.)*(1.-cd)*smoothstep(0.,.08,rd.y);
  // the moon
  float md=dot(rd,uMoonDir); float R=.0175;
  float ang=acos(clamp(md,-1.,1.));
  if(ang<R*1.2){
    vec3 t1=normalize(cross(uMoonDir,vec3(0,1,0))), t2=cross(t1,uMoonDir);
    vec2 q=vec2(dot(rd,t1),dot(rd,t2))/R;
    float r=length(q);
    float maria=fbm(vec3(q*2.2,1.3))*.6+fbm(vec3(q*6.,4.))*.4;
    float limb=sqrt(max(1.-r*r,0.));
    vec3 mc=vec3(1.,.97,.9)*(.65+.35*smoothstep(.35,.65,maria))*(.55+.45*limb)*22.;
    c=mix(c,mc,smoothstep(1.,.97,r)*(1.-cd*.7));
  }
  gl_FragColor=vec4(c,1.);
}`;

const SKYPASS_FRAG = /* glsl */`
${SKY_GL}
uniform mat4 uInvVP;
varying vec2 vUv;
void main(){
  vec4 p=uInvVP*vec4(vUv*2.-1.,1.,1.); vec3 rd=normalize(p.xyz/p.w);
  gl_FragColor=vec4(skyNoStars(rd,1.),1.);
}`;

// ---------------------------------------------------------------- trees
function spruceGeom(seed, detail) {
  const r = rng(seed);
  const tiers = detail === 2 ? 9 : detail === 1 ? 5 : 3, segs = detail === 2 ? 11 : detail === 1 ? 7 : 5;
  const pos = [], aT = [], idx = [];
  const H = 1, R0 = 0.24 + r() * 0.05;
  let vi = 0;
  for (let t = 0; t < tiers; t++) {
    const f = (t + 1) / tiers;
    const apexY = H - (t / tiers) * 0.82 - 0.02 + (t === 0 ? 0.05 : 0);
    const rad = R0 * Math.pow(f, 0.85) * (0.85 + r() * 0.3);
    const droop = rad * (0.75 + r() * 0.25);
    const a0 = r() * TAU;
    pos.push(0, apexY, 0); aT.push(0.5, 0.7 + 0.3 * (1 - f));
    const apex = vi++;
    const ring1 = [], ring2 = [];
    for (let s = 0; s < segs; s++) {
      const a = a0 + s / segs * TAU + (r() - 0.5) * 0.25;
      const rr = rad * (0.75 + r() * 0.45);
      const ri = rr * 0.45;
      pos.push(Math.cos(a) * ri, apexY - droop * 0.38, Math.sin(a) * ri); aT.push(0.75, 0.6 + 0.3 * (1 - f)); ring1.push(vi++);
      pos.push(Math.cos(a) * rr, apexY - droop * (0.92 + r() * 0.2), Math.sin(a) * rr); aT.push(1.0, 1.0); ring2.push(vi++);
    }
    // underside ring (darker), gives the tier thickness
    const ring3 = [];
    for (let s = 0; s < segs; s++) { const p = ring2[s]; pos.push(pos[p * 3] * 0.55, pos[p * 3 + 1] - droop * 0.05, pos[p * 3 + 2] * 0.55); aT.push(0.0, 0.15); ring3.push(vi++); }
    for (let s = 0; s < segs; s++) {
      const n = (s + 1) % segs;
      idx.push(apex, ring1[n], ring1[s]);
      idx.push(ring1[s], ring1[n], ring2[n], ring1[s], ring2[n], ring2[s]);
      idx.push(ring2[s], ring2[n], ring3[n], ring2[s], ring3[n], ring3[s]);
    }
  }
  // trunk
  const tb = vi;
  for (let s = 0; s < 5; s++) { const a = s / 5 * TAU; pos.push(Math.cos(a) * 0.02, -0.02, Math.sin(a) * 0.02, Math.cos(a) * 0.012, 0.3, Math.sin(a) * 0.012); aT.push(0, 0.1, 0, 0.1); vi += 2; }
  for (let s = 0; s < 5; s++) { const a = tb + s * 2, b = tb + ((s + 1) % 5) * 2; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aT', new THREE.Float32BufferAttribute(aT, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- build
export function buildExterior(renderer) {
  const group = new THREE.Group(); group.name = 'exterior';
  const mTerrain = extMat(TERRAIN_FRAG), mFar = extMat(FAR_FRAG), mTree = extMat(TREE_FRAG, { side: THREE.DoubleSide });
  const mStone = extMat(STONE_FRAG), mIce = extMat(ICE_FRAG), mLog = extMat(LOG_FRAG);
  const X0 = -500, X1 = S + 500;

  // near terrain: chunks along X, non-uniform rows across Z (dense near the track)
  const zs = [];
  { let z = 0, step = 0.9; while (z < 700) { zs.push(z); z += step; step = Math.min(18, 0.9 + z * 0.035); } zs.push(700); }
  const zRows = [...zs.slice(1).reverse().map(z => -z), ...zs];
  const chunkW = 64, dxs = 2.0;
  const chunks = [];
  for (let cx = X0; cx < X1; cx += chunkW) {
    const nx = Math.round(chunkW / dxs);
    const pos = [], idx = [];
    for (let j = 0; j < zRows.length; j++) for (let i = 0; i <= nx; i++) {
      const X = cx + i * dxs, Z = zRows[j]; pos.push(X, heightAt(X, Z), Z);
    }
    for (let j = 0; j < zRows.length - 1; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, d = a + nx + 1;
      idx.push(a, d, b, b, d, c);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    g.setAttribute('aT', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
    const m = new THREE.Mesh(g, mTerrain); m.renderOrder = 2; group.add(m);
    chunks.push({ mesh: m, x: cx + chunkW / 2, kind: 'terrain' });
  }
  // far terrain & mountains (coarse grid); cells inside the near footprint are pushed below ground
  {
    const step = 60, xa = -9000, xb = S + 9000, za = -12000, zb = 12000;
    const nx = Math.round((xb - xa) / step), nz = Math.round((zb - za) / step);
    const pos = [], idx = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const X = xa + i * step, Z = za + j * step, az = Math.abs(Z);
      let h;
      if (az < 640 && X > X0 + 60 && X < X1 - 60) h = heightAt(X, Z) - 60;
      else {
        h = heightAt(X, Z);
        const m = smooth(2600, 7000, az);
        const peaks = ridged3(X * 0.00026, Z * 0.00026, 3.3, 7);
        h += m * (Z > 0 ? 1500 : 1200) * Math.pow(peaks, 1.9) + m * 220 * fbm3(X * 0.0012, 1, Z * 0.0012, 4);
      }
      pos.push(X, h, Z);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, d = a + nx + 1; idx.push(a, d, b, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    g.setAttribute('aT', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
    const m = new THREE.Mesh(g, mFar); m.renderOrder = 3; m.frustumCulled = false; group.add(m);
  }

  // trees: periodic near band (copied at +-S), non-periodic mid band
  const treeVariants = { 2: [1, 2, 3, 4].map(s => spruceGeom(s * 11, 2)), 1: [5, 6, 7].map(s => spruceGeom(s * 13, 1)), 0: [8, 9].map(s => spruceGeom(s * 17, 0)) };
  const trees = [];            // all near trees (for the moon occlusion texture)
  const buckets = new Map();   // chunk -> lod -> variant -> matrices
  const addTree = (X, Z, hgt, w, rot, lod, variant) => {
    const ck = Math.floor((X - X0) / chunkW);
    const key = `${ck}|${lod}|${variant}`;
    if (!buckets.has(key)) buckets.set(key, { ck, lod, variant, m: [] });
    const y = heightAt(X, Z) - 0.3;
    const mtx = new THREE.Matrix4().compose(new THREE.Vector3(X, y, Z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(w, hgt, w));
    buckets.get(key).m.push(mtx);
  };
  {
    const r = rng(4242);
    const cell = 3.1;
    for (let X = 0; X < S; X += cell) for (let Z = -160; Z < 160; Z += cell) {
      const x = X + r() * cell, z = Z + r() * cell; const d = densityAt(x, z);
      const keep = r() < d * 0.8, hr = r(), wr = r(), rot = r() * TAU, vr = r();
      if (!keep || Math.abs(z) < 4.5) continue;
      const hgt = 7 + hr * hr * 16 + (Math.abs(z) > 40 ? 3 : 0), w = hgt * (0.55 + wr * 0.35) * 1.6;
      if (Math.abs(z) - w * 0.32 < 2.6) continue;   // keep branches clear of the train
      const lod = Math.abs(z) < 38 ? 2 : 1;
      const variant = Math.floor(vr * treeVariants[lod].length);
      trees.push({ x, z, y: heightAt(x, z) - 0.3, h: hgt, w });
      for (const off of [-S, 0, S]) { const xx = x + off; if (xx > X0 && xx < X1) addTree(xx, z, hgt, w, rot, lod, variant); }
    }
    const cell2 = 6.5;
    for (let X = X0; X < X1; X += cell2) for (let Z = -700; Z < 700; Z += cell2) {
      if (Math.abs(Z) < 160) continue;
      const x = X + r() * cell2, z = Z + r() * cell2; const d = densityAt(x, z);
      if (r() > d * 0.75) continue;
      const hgt = 9 + r() * 14, w = hgt * (0.6 + r() * 0.3) * 1.6;
      addTree(x, z, hgt, w, r() * TAU, 0, Math.floor(r() * 2));
    }
  }
  for (const b of buckets.values()) {
    const geo = treeVariants[b.lod][b.variant];
    const im = new THREE.InstancedMesh(geo, mTree, b.m.length);
    b.m.forEach((m, i) => im.setMatrixAt(i, m));
    im.computeBoundingSphere(); im.renderOrder = 1;
    group.add(im);
    chunks.push({ mesh: im, x: X0 + (b.ck + 0.5) * chunkW, kind: 'tree' + b.lod });
  }

  // frozen lake and the river at the bottom of the ravine
  {
    const g = new THREE.CircleGeometry(1, 96); g.rotateX(-Math.PI / 2); g.scale(LAKE.rx * 1.1, 1, LAKE.rz * 1.1); g.translate(LAKE.x, LAKE.y + 0.05, LAKE.z);
    g.setAttribute('aT', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const m = new THREE.Mesh(g, mIce); m.renderOrder = 2; group.add(m);
    const pts = [], idx = [];
    for (let i = 0; i <= 120; i++) {
      const Z = -400 + i * 12; const X = RAV.x + Math.sin(Z * 0.012) * 10 + Math.sin(Z * 0.031) * 4;
      const y = heightAt(X, Z) + 0.6; const w = 5 + 2 * Math.sin(Z * 0.05);
      pts.push(X - w, y, Z, X + w, y, Z);
    }
    for (let i = 0; i < 120; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); rg.setIndex(idx); rg.computeVertexNormals();
    rg.setAttribute('aT', new THREE.Float32BufferAttribute(new Float32Array(pts.length / 3 * 2), 2));
    const rm = new THREE.Mesh(rg, mIce); rm.renderOrder = 2; group.add(rm);
  }

  // the viaduct: tapering piers, arches, deck and parapets
  {
    const parts = [];
    const deckY = -1.45, xa = 300, xb = 490, span = 19;
    const box = (cx, cy, cz, sx, sy, sz) => { const g = new THREE.BoxGeometry(sx, sy, sz, Math.max(1, Math.round(sx / 2)), Math.max(1, Math.round(sy / 4)), 1); g.translate(cx, cy, cz); parts.push(g); };
    box((xa + xb) / 2, deckY - 0.6, 0, xb - xa, 1.2, 6.4);
    box((xa + xb) / 2, deckY + 0.45, 3.1, xb - xa, 0.9, 0.45); box((xa + xb) / 2, deckY + 0.45, -3.1, xb - xa, 0.9, 0.45);
    box((xa + xb) / 2, deckY + 0.95, 3.1, xb - xa, 0.12, 0.6); box((xa + xb) / 2, deckY + 0.95, -3.1, xb - xa, 0.12, 0.6);
    for (let x = xa + span / 2; x < xb; x += span) {
      const gy = Math.min(heightAt(x, -4), heightAt(x, 4), heightAt(x, 0));
      if (gy > deckY - 4) continue;
      const hgt = deckY - 1.2 - gy + 3;
      const pg = new THREE.CylinderGeometry(1, 1, 1, 4, 12); pg.rotateY(Math.PI / 4);
      const p = pg.attributes.position;
      for (let i = 0; i < p.count; i++) { const t = p.getY(i) + 0.5; const sx = 1.6 + (1 - t) * hgt * 0.025, sz = 3.3 + (1 - t) * hgt * 0.04; p.setXYZ(i, x + p.getX(i) * sx * 1.414, gy - 3 + t * hgt, p.getZ(i) * sz * 1.414); }
      parts.push(pg);
    }
    // arches: spandrel walls with semicircular openings between piers
    for (let x = xa + span / 2; x < xb - span; x += span) {
      const gy = Math.min(heightAt(x + span / 2, 0), heightAt(x, 0));
      if (gy > deckY - 4) continue;
      const sh = new THREE.Shape(); const w = span, h = 11;
      sh.moveTo(0, 0); sh.lineTo(w, 0); sh.lineTo(w, -h); sh.lineTo(w - 1.6, -h);
      sh.absarc(w / 2, -h, w / 2 - 1.6, 0, Math.PI, false);
      sh.lineTo(0, -h); sh.lineTo(0, 0);
      const eg = new THREE.ExtrudeGeometry(sh, { depth: 6.2, bevelEnabled: false, curveSegments: 20 });
      eg.translate(x, deckY - 1.2, -3.1);
      parts.push(eg);
    }
    const merged = mergeAll(parts);
    merged.setAttribute('aT', new THREE.Float32BufferAttribute(new Float32Array(merged.attributes.position.count * 2), 2));
    const m = new THREE.Mesh(merged, mStone); m.renderOrder = 1; group.add(m);
  }

  // cabins with warm windows
  const cabinSpots = [[255, -150, 0.9], [520, 330, 1.3], [705, -405, 1.1], [-60 + S, -95, 0]];
  cabinSpots.forEach(([X, Z, k], i) => {
    if (k <= 0) return;
    const y = heightAt(X, Z); const rot = (i * 1.3) % TAU;
    const parts = [];
    const add = (g, kind) => { const n = g.attributes.position.count; const a = new Float32Array(n * 2); for (let j = 0; j < n; j++) a[j * 2] = kind; g.setAttribute('aT', new THREE.BufferAttribute(a, 2)); parts.push(g.index ? g.toNonIndexed() : g); };
    const w = 6, d = 4.5, hh = 2.8;
    add(new THREE.BoxGeometry(w, hh, d).translate(0, hh / 2, 0), 0);
    const roof = new THREE.CylinderGeometry(0.01, 1, 1, 3, 1); roof.rotateZ(Math.PI / 2); roof.rotateX(Math.PI / 2); roof.rotateY(Math.PI / 2);
    // simple gable: two slabs
    for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(w + 0.8, 0.35, d / 2 + 0.6).rotateX(s * 0.62).translate(0, hh + 1.15, s * (d / 4 + 0.05)); add(g, 1); }
    add(new THREE.BoxGeometry(0.6, 1.6, 0.6).translate(w * 0.3, hh + 1.6, 0.4), 0);
    for (const [wx, wz] of [[-1.4, d / 2 + 0.01], [1.2, d / 2 + 0.01], [w / 2 + 0.01, 0]]) {
      const g = new THREE.PlaneGeometry(0.8, 0.7); if (wz < d / 2) g.rotateY(Math.PI / 2); g.translate(wx, 1.4, wz); add(g, 2);
      const g2 = g.clone(); g2.rotateY(Math.PI); add(g2.translate(0, 0, 0), 2);
    }
    const mg = mergeAll(parts.map(g => { g.deleteAttribute('uv'); return g; }));
    mg.computeVertexNormals();
    const m = new THREE.Mesh(mg, mLog); m.position.set(X, y - 0.2, Z); m.rotation.y = rot; m.renderOrder = 1; group.add(m);
    EXT.uCabins.value[i].set(X, y + 1.5, Z, k * 1.6);
  });

  // tree density texture (terrain shading)
  {
    const W = Math.round((X1 - X0) / 4), H = 350;
    const data = new Uint8Array(W * H * 4);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = densityAt(X0 + i * 4, -700 + j * 4) * 255; const o = (j * W + i) * 4; data[o] = data[o + 1] = data[o + 2] = v; data[o + 3] = 255; }
    const t = new THREE.DataTexture(data, W, H, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    EXT.uDens.value = t;
  }

  // moon occlusion along the track: rays from the right-hand windows towards the moon through the forest
  {
    const md = U.uMoonDir.value; const N = 8192; const data = new Uint8Array(N * 4);
    const near = trees.filter(t => t.z > 0 && t.z < 90);
    near.sort((a, b) => a.x - b.x);
    const xsArr = near.map(t => t.x);
    const lower = x => { let lo = 0, hi = xsArr.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (xsArr[mid] < x) lo = mid + 1; else hi = mid; } return lo; };
    for (let i = 0; i < N; i++) {
      const X0w = i / N * S; let tr = 1;
      for (const y0 of [1.15, 1.55]) {
        let tt = 1;
        const lo = lower(X0w - 10), hi = lower(X0w + 90 * md.x / md.z + 10);
        for (let k = lo; k < hi && tt > 0.02; k++) {
          const t = near[k]; const s = (t.z - 1.5) / md.z; if (s <= 0) continue;
          const x = X0w + md.x * s, y = y0 + md.y * s;
          const rel = (y - t.y) / t.h; if (rel < 0.04 || rel > 1) continue;
          const rr = t.w * 0.22 * (1 - rel) + 0.05;
          const dd = Math.abs(x - t.x);
          tt *= Math.min(1, Math.max(0.0, (dd - rr * 0.55) / (rr * 0.6)));
        }
        tr *= Math.sqrt(tt);
      }
      // open stretches: nothing to block the moon
      data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = Math.round(tr * 255); data[i * 4 + 3] = 255;
    }
    const t = new THREE.DataTexture(data, N, 1, THREE.RGBAFormat); t.wrapS = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    U.uMoonTex.value = t;
  }

  // sky dome (follows the camera) and the per-frame sky passes
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { ...U, ...EXT },
    vertexShader: `varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww; }`,
    fragmentShader: `${COMMON}\n${SKYDOME_FRAG}`, side: THREE.BackSide, depthWrite: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(100, 64, 32), skyMat); sky.renderOrder = 10; sky.frustumCulled = false;

  const skyPassMat = new THREE.ShaderMaterial({
    uniforms: { ...U, uInvVP: { value: new THREE.Matrix4() } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader: `${COMMON}\n${SKYPASS_FRAG}`, depthTest: false, depthWrite: false,
  });
  const skyQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyPassMat); skyQuad.frustumCulled = false;
  const skyScene = new THREE.Scene(); skyScene.add(skyQuad);
  const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const cubeRT = new THREE.WebGLCubeRenderTarget(64, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  EXT.uSkyCube.value = cubeRT.texture;
  const cubeDome = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({
    uniforms: { ...U }, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,
    fragmentShader: `${COMMON}\n${SKY_GL}\nvarying vec3 vDir; void main(){ vec3 rd=normalize(vDir); gl_FragColor=vec4(skyNoStars(rd,.3),1.); }`,
  }));
  const cubeScene = new THREE.Scene(); cubeScene.add(cubeDome);
  const cubeCam = new THREE.CubeCamera(0.1, 100, cubeRT);
  let skyRT = null;

  function updateSky(camera, w, h) {
    // low-res cube for reflections, ambient and fog colour
    cubeCam.update(renderer, cubeScene);
    // screen-space sky for the base camera of this frame
    if (!skyRT || skyRT.width !== w) { skyRT?.dispose(); skyRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false }); }
    const rot = new THREE.Matrix4().extractRotation(camera.matrixWorld);
    const vp = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, rot.clone().invert());
    skyPassMat.uniforms.uInvVP.value.copy(vp).invert();
    EXT.uSkyVP.value.copy(vp);
    renderer.setRenderTarget(skyRT); renderer.render(skyScene, orthoCam); renderer.setRenderTarget(null);
    EXT.uSkyTex.value = skyRT.texture;
  }

  function update(trainD, camX) {
    group.position.x = -trainD;
    const cx = trainD + camX;
    for (const c of chunks) {
      const d = Math.abs(c.x - cx);
      c.mesh.visible = c.kind === 'terrain' ? d < 1300 : c.kind === 'tree2' ? d < 260 : c.kind === 'tree1' ? d < 520 : d < 1100;
    }
  }
  return { group, sky, update, updateSky, trees };
}

function mergeAll(list) {
  const gs = list.map(g => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'aT'].includes(k)) n.deleteAttribute(k); if (!n.attributes.normal) n.computeVertexNormals(); return n; });
  const hasT = gs.some(g => g.attributes.aT);
  if (hasT) gs.forEach(g => { if (!g.attributes.aT) g.setAttribute('aT', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); });
  let total = 0; gs.forEach(g => total += g.attributes.position.count);
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), at = hasT ? new Float32Array(total * 2) : null;
  let o = 0;
  for (const g of gs) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); if (at) at.set(g.attributes.aT.array, o * 2); o += g.attributes.position.count; }
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); if (at) m.setAttribute('aT', new THREE.BufferAttribute(at, 2));
  return m;
}

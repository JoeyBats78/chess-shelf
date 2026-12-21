// Particles and atmospherics: snowfall outside, steam from tea, candle flames, dust motes, volumetric light.
import * as THREE from 'three';
import { C, rng, TAU, bayX } from './layout.js';
import { COMMON, INTERIOR } from './glsl.js';
import { U } from './materials.js';
import { EXT } from './exterior.js';

const quad = () => { const g = new THREE.InstancedBufferGeometry(); const b = new THREE.PlaneGeometry(2, 2); g.index = b.index; g.attributes.position = b.attributes.position; g.attributes.uv = b.attributes.uv; return g; };

// ---------------------------------------------------------------- snowfall (train frame)
// Each flake wraps around a box; its speeds are whole numbers of box lengths per 60 s, so the loop is exact.
export function buildSnow(count = 9000) {
  const g = quad(); const r = rng(77);
  const a = new Float32Array(count * 4), b = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const side = r() < 0.5 ? -1 : 1;
    const zz = 1.75 + Math.pow(r(), 1.6) * 30;
    a.set([r() * 90, r() * 22, side * zz, r()], i * 4);
    b.set([10 + Math.floor(r() * 4), 1 + Math.floor(r() * 3), 0.0025 + Math.pow(r(), 3) * 0.009 + zz * 0.0006, Math.floor(r() * 3) + 1], i * 4);
  }
  g.setAttribute('aA', new THREE.InstancedBufferAttribute(a, 4));
  g.setAttribute('aB', new THREE.InstancedBufferAttribute(b, 4));
  g.instanceCount = count;
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, ...EXT, uShut: { value: 1 / 48 } },
    vertexShader: /* glsl */`
      uniform float uTime; uniform float uShut; uniform float uP; uniform vec3 uMoonCol;
      attribute vec4 aA; attribute vec4 aB;
      varying vec2 vQ; varying float vA; varying vec3 vC; varying float vLen;
      vec3 flake(float t){
        float L=90., Hh=22.;
        float x=mod(aA.x-aB.x*L/60.*t, L)-35.;
        float y=mod(aA.y-aB.y*Hh/60.*t, Hh)-6.;
        float ph=aA.w*6.2832;
        float z=aA.z+sin(6.2832*aB.w*t/60.*7.+ph)*.5;
        x+=sin(6.2832*aB.w*t/60.*11.+ph*2.)*.35; y+=sin(6.2832*t/60.*13.+ph*3.)*.25;
        return vec3(x,y,z);
      }
      void main(){
        float t0=uTime, t1=uTime+uShut;
        vec3 p0=flake(t0);
        vec3 vel=vec3(-aB.x*90./60.,-aB.y*22./60.,0.);
        vec3 p1=p0+vel*uShut;
        vec4 v0=viewMatrix*vec4(p0,1.), v1=viewMatrix*vec4(p1,1.);
        vec2 d=v1.xy-v0.xy; float l=length(d); vec2 dn= l>1e-6? d/l : vec2(1.,0.); vec2 e=vec2(-dn.y,dn.x);
        float s=aB.z;
        vec2 q=position.xy;
        vec4 vp=mix(v0,v1,q.x*.5+.5); vp.xy+=dn*q.x*s+e*q.y*s;
        gl_Position=projectionMatrix*vp;
        vQ=vec2(q.x*(l*.5+s)/s,q.y); vLen=l*.5/s;
        vA=1./(1.+l/(s*2.)) * smoothstep(1.6,2.1,abs(p0.z));
        // warm spill near the lit windows of the two carriages
        float lx=p0.x-uP*floor((p0.x+1.1)/uP);
        float inX=0.; for(int k=0;k<6;k++){ float cx=1.5+2.*float(k)+1.; inX=max(inX,smoothstep(.9,.4,abs(lx-cx))); }
        float near=exp(-(abs(p0.z)-1.45)*.9)*smoothstep(-1.5,.9,p0.y)*smoothstep(3.2,1.6,p0.y)*step(p0.x,31.3)*step(-1.,p0.x);
        vC=uMoonCol*.07+vec3(.012,.018,.03)+vec3(1.,.55,.25)*near*inX*.35;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vQ; varying float vA; varying vec3 vC; varying float vLen;
      void main(){
        float dx=max(abs(vQ.x)-vLen,0.); float d=length(vec2(dx,vQ.y));
        float a=smoothstep(1.,.2,d)*vA;
        if(a<.002) discard;
        gl_FragColor=vec4(vC*a,a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 5;
  return mesh;
}

// ---------------------------------------------------------------- steam over hot tea (carriage local)
export function buildSteam(steams) {
  const per = 14; const g = quad(); const n = steams.length * per;
  const a = new Float32Array(n * 4), b = new Float32Array(n * 4); const r = rng(5);
  steams.forEach((p, i) => { for (let j = 0; j < per; j++) { const k = i * per + j; a.set([...p, j / per], k * 4); b.set([r(), r(), r(), r()], k * 4); } });
  g.setAttribute('aA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('aB', new THREE.InstancedBufferAttribute(b, 4)); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U },
    vertexShader: /* glsl */`
      uniform float uTime; attribute vec4 aA; attribute vec4 aB; varying vec2 vQ; varying float vF; varying vec4 vB;
      void main(){
        float life=3.; float f=fract(uTime/life+aA.w);
        float a=6.2832*(uTime/6.+aB.x);
        vec3 p=aA.xyz+vec3(sin(a+f*4.)*.012*f+ (aB.y-.5)*.01, f*.16, cos(a*1.3+f*3.)*.01*f);
        float s=.008+f*.035;
        vec4 mv=modelViewMatrix*vec4(p,1.); mv.xy+=position.xy*s;
        gl_Position=projectionMatrix*mv; vQ=position.xy; vF=f; vB=aB;
      }`,
    fragmentShader: /* glsl */`
      ${COMMON}
      varying vec2 vQ; varying float vF; varying vec4 vB;
      void main(){
        float r=length(vQ); float n=vnoise(vec3(vQ*2.5+vB.xy*10.,vF*3.+vB.z*5.));
        float wisp=smoothstep(.3,.8,n)*smoothstep(1.,.1,r);
        float a=wisp*smoothstep(0.,.15,vF)*smoothstep(1.,.45,vF)*.11;
        gl_FragColor=vec4(vec3(1.,.82,.62)*.9*a,a*.6);
      }`,
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 6;
  return mesh;
}

// ---------------------------------------------------------------- candle flames
export function buildFlames(candles) {
  const g = quad(); const n = candles.length; const a = new Float32Array(n * 4);
  candles.forEach((c, i) => a.set([c.p[0], c.p[1] - 0.004, c.p[2], c.seed], i * 4));
  g.setAttribute('aA', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U },
    vertexShader: /* glsl */`
      uniform float uTime; attribute vec4 aA; varying vec2 vQ; varying float vF;
      float fl(float s,float t){ return .84+.08*sin(6.2832*(389.*t/60.+s))+.05*sin(6.2832*(557.*t/60.+s*1.7))+.04*sin(6.2832*(233.*t/60.+s*2.3))+.07*pow(abs(sin(6.2832*(41.*t/60.+s*.7))),8.); }
      void main(){
        float f=fl(aA.w,uTime); vF=f;
        float sw=.002*sin(6.2832*(113.*uTime/60.+aA.w));
        vec3 p=aA.xyz+vec3(sw,0.,sw*.6);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 q=position.xy; mv.xy+=vec2(q.x*.0065, q.y*.016*f+.006);
        // lean the tip with the sway
        mv.x+=sw*2.*(q.y*.5+.5);
        gl_Position=projectionMatrix*mv; vQ=q;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vQ; varying float vF;
      void main(){
        vec2 q=vQ; float y=q.y*.5+.5;
        float w=mix(.95,.08,pow(y,1.4))*(1.-pow(1.-y,6.)*.6);
        float d=abs(q.x)/max(w,.01);
        float body=smoothstep(1.,.55,d)*smoothstep(1.,.85,y)*smoothstep(0.,.12,y);
        float core=smoothstep(.6,.1,d)*smoothstep(.75,.25,y)*smoothstep(.0,.2,y);
        vec3 c=vec3(1.,.42,.08)*body*7.+vec3(1.,.85,.55)*core*22.;
        c+=vec3(.15,.25,1.)*smoothstep(.25,.0,y)*smoothstep(.9,.3,d)*2.;
        c*=vF;
        float a=max(body,core);
        gl_FragColor=vec4(c,0.);
        if(a<.01) discard;
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 7;
  return mesh;
}

// ---------------------------------------------------------------- dust motes (carriage local), lit in the vertex shader
export function buildDust(count = 3000) {
  const g = quad(); const r = rng(13); const a = new Float32Array(count * 4), b = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) { a.set([-0.9 + r() * 15.9, 0.3 + r() * 2.2, -1.35 + r() * 2.7, r()], i * 4); b.set([r(), r(), r(), 0.00035 + r() * r() * 0.0008], i * 4); }
  g.setAttribute('aA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('aB', new THREE.InstancedBufferAttribute(b, 4)); g.instanceCount = count;
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U },
    vertexShader: /* glsl */`
      #define VERTEX_SHADER
      ${COMMON}
      ${INTERIOR}
      attribute vec4 aA; attribute vec4 aB; varying vec2 vQ; varying vec3 vC;
      void main(){
        float a=6.2832*uTime/60.;
        vec3 p=aA.xyz+vec3(sin(a*(1.+floor(aB.x*3.))+aB.y*6.)*.25, sin(a*(1.+floor(aB.y*2.))+aB.z*6.)*.12, cos(a*(1.+floor(aB.z*3.))+aB.x*6.)*.2);
        // lighting: lamps + moonbeams
        vec3 c=vec3(0.);
        for(int i=0;i<NL;i++){ vec4 LX=uLX[i]; if(LX.x<=0.) continue; vec4 LP=uLP[i]; vec3 d=LP.xyz-p; float d2=dot(d,d); if(d2>4.) continue; vec4 LC=uLC[i]; if(LC.w>1.5&&LC.w<2.5) continue; c+=LC.rgb/(d2+.05)*lampProfile(LC.w,normalize(d))*.6; }
        gOff=0.; float tr; float mv=moonVis(p,tr); c+=uMoonCol*mv*2.5;
        vC=c;
        vec4 mvp=modelViewMatrix*vec4(p,1.); mvp.xy+=position.xy*aB.w;
        gl_Position=projectionMatrix*mvp; vQ=position.xy;
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vQ; varying vec3 vC;
      void main(){ float d=length(vQ); float a=smoothstep(1.,.0,d); if(a<.01) discard; gl_FragColor=vec4(vC*a*.35,a*.0); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 8;
  return mesh;
}

// ---------------------------------------------------------------- volumetric in-scattering (fullscreen, half res)
export const VOLUME_FRAG = /* glsl */`
${COMMON}
${INTERIOR}
uniform sampler2D tDepth; uniform mat4 uInvVP; uniform float uJit;
varying vec2 vUv;
// analytic in-scattering of a point light along a ray segment [0,T]
float inscatter(vec3 o, vec3 d, vec3 l, float T){
  vec3 q=o-l; float b=dot(d,q); float c=dot(q,q); float h2=max(c-b*b,1e-5); float h=sqrt(h2);
  return (atan((T+b)/h)-atan(b/h))/h;
}
void main(){
  float z=texture(tDepth,vUv).r;
  vec4 wp=uInvVP*vec4(vUv*2.-1.,z*2.-1.,1.); wp/=wp.w;
  vec3 ow=uCamW; vec3 dw=wp.xyz-ow; float Tw=length(dw); dw/=Tw;
  // into carriage-local frame of the camera's carriage
  vec3 o=(uW2C*vec4(ow,1.)).xyz; float off=uP*floor((o.x+1.1)/uP); o.x-=off;
  vec3 d=normalize(mat3(uW2C)*dw);
  // clip to the inside of the train (through the windows the air is outdoor air)
  float T=Tw;
  if(abs(d.z)>1e-4){ float tz=((d.z>0.?1.45:-1.45)-o.z)/d.z; if(tz>0.) T=min(T,tz); }
  T=min(T,40.);
  vec3 acc=vec3(0.);
  for(int c=0;c<2;c++){
    vec3 oc=o-vec3(float(c)*uP,0.,0.);
    for(int i=0;i<NL;i++){
      vec4 LX=uLX[i]; if(LX.x<=0.) continue; vec4 LC=uLC[i]; if(LC.w>1.5&&LC.w<2.5) continue;
      vec4 LP=uLP[i]; vec3 q=oc-LP.xyz; float b=dot(d,q);
      float tc=clamp(-b,0.,T); vec3 cp=oc+d*tc; float dd=length(cp-LP.xyz); if(dd>2.5) continue;
      float k = LC.w<.5 ? 1. : (LC.w<1.5 ? .35 : (LC.w<3.5 ? .6 : .8));
      acc+=LC.rgb*inscatter(oc,d,LP.xyz,T)*k;
    }
  }
  acc*=.0045/(4.*PI);
  // moonbeams through the right-hand windows
  vec3 mb=vec3(0.);
  float Tm=min(T,12.); float jit=fract(uJit+hash12(gl_FragCoord.xy*1.37));
  for(int i=0;i<20;i++){
    float t=(float(i)+jit)/20.*Tm; vec3 p=o+d*t; gOff=off; float tr;
    if(p.x<0.||p.x>15.) continue;
    mb+=uMoonCol*moonVis(p,tr);
  }
  float ph=1.+.6*pow(max(dot(-d,-uMoonDir),0.),3.)+1.6*pow(max(dot(d,uMoonDir),0.),8.);
  mb*=Tm/20.*.0065*ph;
  gl_FragColor=vec4(acc+mb,1.);
}`;

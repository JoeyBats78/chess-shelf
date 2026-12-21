// Rendering pipeline: per-sample HDR render, exterior motion blur, transparents, volumetric scattering,
// accumulation (antialiasing, depth of field, motion blur), bloom and the final grade.
import * as THREE from 'three';
import { U } from './materials.js';
import { VOLUME_FRAG } from './fx.js';

const QV = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
function pass(frag, uniforms = {}, opts = {}) {
  const m = new THREE.ShaderMaterial({ uniforms, vertexShader: QV, fragmentShader: frag, depthTest: false, depthWrite: false, ...opts });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); mesh.frustumCulled = false;
  const s = new THREE.Scene(); s.add(mesh);
  return { m, s };
}
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

export class Pipeline {
  constructor(renderer, w, h) {
    this.r = renderer; this.resize(w, h);
    this.depthMat = new THREE.ShaderMaterial({ vertexShader: `void main(){ vec4 lp=vec4(position,1.);
#ifdef USE_INSTANCING
      lp=instanceMatrix*lp;
#endif
      vec4 wp=modelMatrix*lp; gl_Position=projectionMatrix*viewMatrix*wp; }`, fragmentShader: 'void main(){ gl_FragColor=vec4(0.); }', colorWrite: false, side: THREE.DoubleSide });
    this.copy = pass(`uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); }`, { t: { value: null } });
    this.depthCopy = pass(`uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=vec4(texture2D(t,vUv).r,0.,0.,1.); }`, { t: { value: null } });
    this.blur = pass(/* glsl */`
      uniform sampler2D tCol; uniform sampler2D tDepth; uniform mat4 uInvVP0; uniform mat4 uVP1; uniform vec3 uDisp; uniform vec2 uRes; uniform float uJ;
      varying vec2 vUv;
      float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
      void main(){
        vec4 c0=texture2D(tCol,vUv); float z=texture2D(tDepth,vUv).r;
        bool ext=c0.a<.5;
        vec4 w=uInvVP0*vec4(vUv*2.-1.,z*2.-1.,1.); w/=w.w;
        vec3 w1=w.xyz+(ext?uDisp:vec3(0.));
        vec4 p1=uVP1*vec4(w1,1.); vec2 uv1=p1.xy/p1.w*.5+.5;
        vec2 vel=uv1-vUv; float lp=length(vel*uRes);
        if(lp<.75||z>=1.){ gl_FragColor=c0; return; }
        int n=int(clamp(lp/1.2,2.,40.));
        vec3 acc=vec3(0.); float wsum=0.; float j=h12(gl_FragCoord.xy+uJ);
        for(int i=0;i<40;i++){ if(i>=n) break; float t=(float(i)+j)/float(n)-.5; vec4 s=texture2D(tCol,vUv+vel*t);
          float ok= ext ? step(s.a,.5) : step(.5,s.a); acc+=s.rgb*ok; wsum+=ok; }
        gl_FragColor=vec4(wsum>0.?acc/wsum:c0.rgb, c0.a);
      }`, { tCol: { value: null }, tDepth: { value: null }, uInvVP0: { value: new THREE.Matrix4() }, uVP1: { value: new THREE.Matrix4() }, uDisp: { value: new THREE.Vector3() }, uRes: { value: new THREE.Vector2() }, uJ: { value: 0 } });
    this.vol = pass(VOLUME_FRAG, { ...U, tDepth: { value: null }, uInvVP: { value: new THREE.Matrix4() }, uJit: { value: 0 } });
    this.vol.m.extensions = { derivatives: true };
    this.accum = pass(`uniform sampler2D tCol; uniform sampler2D tVol; uniform float uW; varying vec2 vUv; void main(){ gl_FragColor=vec4((texture2D(tCol,vUv).rgb+texture2D(tVol,vUv).rgb)*uW,1.); }`,
      { tCol: { value: null }, tVol: { value: null }, uW: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.down = pass(/* glsl */`uniform sampler2D t; uniform vec2 uTx; uniform float uFirst; varying vec2 vUv;
      vec3 s(vec2 o){ vec3 c=texture2D(t,vUv+o*uTx).rgb; return uFirst>.5 ? c/(1.+max(c.r,max(c.g,c.b))*.08) : c; }
      void main(){ vec3 c=s(vec2(0))*.125 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
        + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625 + (s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125;
        gl_FragColor=vec4(c,1.); }`, { t: { value: null }, uTx: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.up = pass(/* glsl */`uniform sampler2D t; uniform sampler2D tPrev; uniform vec2 uTx; uniform float uK; varying vec2 vUv;
      void main(){ vec3 c=vec3(0.); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ float w=(i==0?2.:1.)*(j==0?2.:1.)/16.; c+=texture2D(t,vUv+vec2(i,j)*uTx).rgb*w; }
        gl_FragColor=vec4(texture2D(tPrev,vUv).rgb+c*uK,1.); }`, { t: { value: null }, tPrev: { value: null }, uTx: { value: new THREE.Vector2() }, uK: { value: 1 } });
    this.dof = pass(/* glsl */`
      uniform sampler2D tCol; uniform sampler2D tDepth; uniform vec2 uTx; uniform float uF; uniform float uK; uniform float uNear; uniform float uFar; uniform float uMax;
      varying vec2 vUv;
      float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }
      float coc(float z){ return min(uK*abs(z-uF)/(z*uF), uMax); }
      void main(){
        float zc=lin(texture2D(tDepth,vUv).r); float cc=coc(zc);
        vec3 c0=texture2D(tCol,vUv).rgb;
        if(uMax<.5){ gl_FragColor=vec4(c0,1.); return; }
        vec3 acc=c0; float ws=1.;
        float R=uMax;
        for(int i=0;i<64;i++){
          float fi=float(i)+.5; float r=sqrt(fi/64.); float a=fi*2.39996;
          vec2 o=vec2(cos(a),sin(a))*r*R;
          vec2 uv=vUv+o*uTx;
          float zt=lin(texture2D(tDepth,uv).r); float ct=coc(zt);
          float cmp= zt>zc+.02 ? min(ct,cc) : ct;
          float d=r*R;
          float w=smoothstep(d-1.,d+.5,cmp);
          acc+=texture2D(tCol,uv).rgb*w; ws+=w;
        }
        gl_FragColor=vec4(acc/ws,1.);
      }`, { tCol: { value: null }, tDepth: { value: null }, uTx: { value: new THREE.Vector2() }, uF: { value: 1 }, uK: { value: 0 }, uNear: { value: 0.04 }, uFar: { value: 30000 }, uMax: { value: 0 } });
    this.final = pass(/* glsl */`
      uniform sampler2D tAcc; uniform sampler2D tBloom; uniform float uExp; uniform float uSeed; uniform vec2 uRes; uniform float uFade;
      varying vec2 vUv;
      float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
      vec3 aces(vec3 x){ // Narkowicz-style fit with a gentle shoulder
        const mat3 inM=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);
        const mat3 outM=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
        x=inM*x; vec3 a=x*(x+.0245786)-.000090537; vec3 b=x*(.983729*x+.4329510)+.238081; return clamp(outM*(a/b),0.,1.); }
      vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); }
      void main(){
        vec2 uv=vUv; vec2 cc=uv-.5;
        // subtle lateral chromatic aberration towards the corners
        float ca=dot(cc,cc)*.0025;
        vec3 col=vec3(texture2D(tAcc,uv-cc*ca).r,texture2D(tAcc,uv).g,texture2D(tAcc,uv+cc*ca).b);
        vec3 bl=texture2D(tBloom,uv).rgb;
        col+=bl*.055;
        // halation: a warm red fringe around strong highlights, like film
        col+=bl*vec3(.022,.006,.0);
        col*=uExp;
        // grade in linear: cool the shadows, warm the highlights, keep emerald mids rich
        float l=dot(col,vec3(.2126,.7152,.0722));
        vec3 shadowTint=vec3(.86,.98,1.18), highTint=vec3(1.1,1.0,.86);
        col*=mix(shadowTint,highTint,smoothstep(.02,.9,l));
        col=mix(vec3(l),col,1.06);
        col+=vec3(.0012,.0018,.003);           // lifted, blue-black floor
        col=aces(col*1.05);
        // vignette
        float v=1.-dot(cc*vec2(1.,.9),cc*vec2(1.,.9))*.7; col*=mix(.55,1.,smoothstep(0.,1.,v));
        col=srgb(col);
        // film grain, stronger in the mids
        float g=h12(gl_FragCoord.xy*.73+uSeed*91.7)+h12(gl_FragCoord.xy*1.31+uSeed*17.3)-1.;
        float lum=dot(col,vec3(.33));
        col+=g*.028*(1.-abs(lum-.45)*1.3);
        col*=uFade;
        col+=(h12(gl_FragCoord.xy+uSeed)-.5)/255.;
        gl_FragColor=vec4(col,1.);
      }`, { tAcc: { value: null }, tBloom: { value: null }, uExp: { value: 1 }, uSeed: { value: 0 }, uRes: { value: new THREE.Vector2() }, uFade: { value: 1 } });
  }
  resize(w, h) {
    this.w = w; this.h = h;
    const hf = { type: THREE.HalfFloatType };
    this.rtA?.dispose(); this.rtB?.dispose(); this.rtD?.dispose(); this.rtVol?.dispose(); this.rtAcc?.dispose();
    this.rtA = new THREE.WebGLRenderTarget(w, h, { ...hf, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType), stencilBuffer: false });
    this.rtB = new THREE.WebGLRenderTarget(w, h, { ...hf, depthBuffer: false });
    this.rtD = new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType, format: THREE.RedFormat, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.rtVol = new THREE.WebGLRenderTarget(w >> 1, h >> 1, { ...hf, depthBuffer: false });
    this.rtAcc = new THREE.WebGLRenderTarget(w, h, { ...hf, depthBuffer: false });
    this.mips = []; let mw = w >> 1, mh = h >> 1;
    for (let i = 0; i < 7 && mw > 8; i++) { this.mips.push(new THREE.WebGLRenderTarget(mw, mh, { ...hf, depthBuffer: false })); mw >>= 1; mh >>= 1; }
    this.ups = this.mips.map(m => new THREE.WebGLRenderTarget(m.width, m.height, { ...hf, depthBuffer: false }));
  }
  draw(p, target) { this.r.setRenderTarget(target); this.r.render(p.s, ortho); }
  clearAcc() { this.r.setRenderTarget(this.rtAcc); this.r.setClearColor(0x000000, 1); this.r.clear(true, false, false); }

  // one sub-frame sample
  sample({ scene, camera, vp1, disp, weight, jitter, hide = [] }) {
    const r = this.r;
    r.setRenderTarget(this.rtA); r.setClearColor(0x000000, 1); r.clear(true, true, true);
    camera.layers.set(0);
    // depth pre-pass: every pixel is then shaded exactly once
    hide.forEach(o => o.visible = false);
    scene.overrideMaterial = this.depthMat; r.autoClear = false; r.render(scene, camera); scene.overrideMaterial = null;
    hide.forEach(o => o.visible = true);
    r.render(scene, camera); r.autoClear = true;
    // motion blur of the moving world (and camera motion)
    this.copy.m.uniforms.t.value = this.rtA.texture; this.draw(this.copy, this.rtB);
    this.depthCopy.m.uniforms.t.value = this.rtA.depthTexture; this.draw(this.depthCopy, this.rtD);
    const vp0 = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const bu = this.blur.m.uniforms;
    bu.tCol.value = this.rtB.texture; bu.tDepth.value = this.rtD.texture; bu.uInvVP0.value.copy(vp0).invert(); bu.uVP1.value.copy(vp1);
    bu.uDisp.value.copy(disp); bu.uRes.value.set(this.w, this.h); bu.uJ.value = jitter * 97.1;
    r.autoClear = false;
    this.draw(this.blur, this.rtA);
    // transparents (glass, flames, steam, snow, dust) over the opaque depth
    camera.layers.set(1); r.setRenderTarget(this.rtA); r.render(scene, camera); camera.layers.set(0);
    r.autoClear = true;
    // volumetric scattering at half resolution
    const vu = this.vol.m.uniforms; vu.tDepth.value = this.rtD.texture; vu.uInvVP.value.copy(vp0).invert(); vu.uJit.value = jitter;
    this.draw(this.vol, this.rtVol);
    // accumulate
    const au = this.accum.m.uniforms; au.tCol.value = this.rtA.texture; au.tVol.value = this.rtVol.texture; au.uW.value = weight;
    r.autoClear = false; this.draw(this.accum, this.rtAcc); r.autoClear = true;
  }

  finish({ exposure = 1, seed = 0, fade = 1, target = null, dof = null }) {
    let srcAcc = this.rtAcc;
    if (dof) {
      const u = this.dof.m.uniforms; u.tCol.value = this.rtAcc.texture; u.tDepth.value = this.rtD.texture; u.uTx.value.set(1 / this.w, 1 / this.h);
      u.uF.value = dof.focus; u.uK.value = dof.k; u.uMax.value = dof.max; u.uNear.value = dof.near; u.uFar.value = dof.far;
      this.draw(this.dof, this.rtB); srcAcc = this.rtB;
    }
    // bloom chain
    let src = srcAcc;
    this.mips.forEach((m, i) => { const u = this.down.m.uniforms; u.t.value = src.texture; u.uTx.value.set(1 / src.width, 1 / src.height); u.uFirst.value = i === 0 ? 1 : 0; this.draw(this.down, m); src = m; });
    let prev = this.mips[this.mips.length - 1];
    for (let i = this.mips.length - 2; i >= 0; i--) {
      const u = this.up.m.uniforms; u.t.value = prev.texture; u.tPrev.value = this.mips[i].texture; u.uTx.value.set(1 / prev.width, 1 / prev.height); u.uK.value = 0.85;
      this.draw(this.up, this.ups[i]); prev = this.ups[i];
    }
    const f = this.final.m.uniforms; f.tAcc.value = srcAcc.texture; f.tBloom.value = prev.texture; f.uExp.value = exposure; f.uSeed.value = seed; f.uRes.value.set(this.w, this.h); f.uFade.value = fade;
    this.draw(this.final, target);
  }
}

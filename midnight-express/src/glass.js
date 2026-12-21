// Transparent glass: Fresnel reflections from the light probes (so the warm carriage is mirrored faintly
// in the cold windows), highlights from the lamps, and frost creeping in from the edges of the panes.
import * as THREE from 'three';
import { COMMON, INTERIOR } from './glsl.js';
import { U } from './materials.js';

const VERT = /* glsl */`
varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vUv;
void main(){ vec4 wp=modelMatrix*vec4(position,1.); vW=wp.xyz; vN=normalize(mat3(modelMatrix)*normal); vL=position; vUv=uv; gl_Position=projectionMatrix*viewMatrix*wp; }`;

const FRAG = /* glsl */`
${COMMON}
${INTERIOR}
uniform vec4 uG; // x frost, y reflection strength, z roughness, w body tint/opacity
uniform vec3 uTint;
varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vUv;
void main(){
  vec3 pl=toLocal(vW);
  vec3 N=normalize(mat3(uW2C)*normalize(vN)); if(!gl_FrontFacing) N=-N;
  vec3 V=normalize(mat3(uW2C)*(uCamW-vW));
  float nv=sat(dot(N,V));
  float F=(.04+.96*pow(1.-nv,5.))*uG.y;
  vec3 r=reflect(-V,N);
  bool gang=pl.x<-.02||pl.x>15.02;
  vec3 refl= gang ? uGangAmb*(.8+.4*r.y) : probe(pl,r,uG.z*6.);
  Mat m=defMat(); m.alb=vec3(0.); m.rough=.04; m.f0=vec3(.04); m.spec=1.;
  vec3 spec=directLights(pl,N,V,m,-1);
  vec3 col=refl*F+spec;
  float a=F+uG.w;
  if(uG.x>0.){
    // frost: dendritic crystals growing from the frame, thicker in the lower corners
    vec2 uv=vUv; vec2 d2=min(uv,1.-uv)*vec2(1.24,1.0);
    float e=min(d2.x,d2.y*1.1)+(1.-uv.y)*-.03;
    float n=fbm(vec3(uv*vec2(9.,7.),3.1))*.06+fbm(vec3(uv*40.,1.7))*.025;
    float cr=1.-abs(gnoise(vec3(uv*60.,.5)))*1.; cr=pow(sat(cr),6.);
    float cr2=1.-abs(gnoise(vec3(uv*140.,2.5))); cr2=pow(sat(cr2),8.);
    float reach=.022+n*.55+cr*.02+cr2*.01+ (uv.y<.2? (.2-uv.y)*.12:0.);
    float fr=smoothstep(reach,reach*.35,e);
    float fine=smoothstep(reach*2.2,reach*.9,e)*(cr*.6+cr2*.5)*.6;
    float frost=sat(fr*.8+fine);
    Mat fm=defMat(); fm.alb=vec3(.75,.8,.85); fm.rough=.6; fm.trans=1.2; fm.transCol=vec3(.6,.7,1.); fm.wrap=.3; fm.spec=.4;
    vec3 fc=directLights(pl,N,V,fm,-1)*.45+uAmb*.35+uMoonCol*vec3(.25,.3,.42)*.18;
    fc+=refl*.15;
    col=mix(col,fc,frost); a=mix(a,.85,frost);
  }
  col+=uTint*uG.w;
  gl_FragColor=vec4(max(col,0.),sat(a));
}`;

export function glassMat({ frost = 0, refl = 1, rough = 0.02, tint = [0, 0, 0], opacity = 0 } = {}) {
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, uG: { value: new THREE.Vector4(frost, refl, rough, opacity) }, uTint: { value: new THREE.Color(...tint) } },
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  });
  m.extensions = { derivatives: true };
  return m;
}

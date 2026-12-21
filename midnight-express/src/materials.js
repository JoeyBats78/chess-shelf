// Procedural interior materials. Every material is a ShaderMaterial built from the shared lighting model
// plus a small snippet that fills in the surface description.
import * as THREE from 'three';
import { COMMON, INTERIOR, NL } from './glsl.js';

export const U = {
  uTime: { value: 0 }, uTrainD: { value: 0 },
  uLP: { value: Array.from({ length: NL }, () => new THREE.Vector4()) },
  uLC: { value: Array.from({ length: NL }, () => new THREE.Vector4()) },
  uLX: { value: Array.from({ length: NL }, () => new THREE.Vector4()) },
  uW2C: { value: new THREE.Matrix4() }, uP: { value: 16.2 }, uS: { value: 916.2 },
  uTab: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) },
  uBack: { value: Array.from({ length: 14 }, () => new THREE.Vector4()) },
  uOcc: { value: null }, uMoonTex: { value: null },
  uMoonDir: { value: new THREE.Vector3(0.30, 0.40, 0.88).normalize() }, uMoonCol: { value: new THREE.Vector3(0.80, 0.95, 1.4) },
  uPrA: { value: null },
  uProbeMode: { value: 0 }, uAmb: { value: new THREE.Vector3(0.05, 0.035, 0.025) }, uGangAmb: { value: new THREE.Vector3(0.03, 0.028, 0.03) },
  uCamW: { value: new THREE.Vector3() }, uDoorA: { value: 0 }, uDoorB: { value: 0 },
  uSway: { value: 0 }, uProbePass: { value: 0 }, uDbg: { value: 0 },
};

const VERT = /* glsl */`
varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vUv;
uniform float uTime;
uniform float uSway;
#ifdef CURTAIN
uniform vec4 uPa;
#endif
void main(){
  vec3 pos=position; vec3 nrm=normal;
#ifdef CURTAIN
  // gentle sway, stronger towards the free hem; periods divide 60 s so the motion loops
  float free=sat(1.-uv.y);
  float w=sin(6.2832*(uTime/6.+uPa.x)+pos.y*3.)*.6+sin(6.2832*(uTime/4.+uPa.x*1.7)+pos.y*5.)*.4;
  pos.x+=w*.006*free*free + uSway*.05*free;
  pos.z+=w*.003*free;
#endif
  vec4 lp=vec4(pos,1.);
#ifdef USE_INSTANCING
  lp=instanceMatrix*lp; nrm=mat3(instanceMatrix)*nrm;
#endif
  vec4 wp=modelMatrix*lp;
  vW=wp.xyz; vN=normalize(mat3(modelMatrix)*nrm); vL=position; vUv=uv;
  gl_Position=projectionMatrix*viewMatrix*wp;
}`;
const VERT_PRE = 'float sat(float x){return clamp(x,0.,1.);}\n';

// --- material snippets ------------------------------------------------------------------------
// Available: vec3 pl (carriage local position), N (local normal), V (local view dir), vL, vUv, vW
// Set: Mat m, vec3 emis, float ao, float alpha
const S = {};

S.wood = /* glsl */`
  // mahogany: streaky interlocked grain along uPa.xyz, board-to-board variation, pores, deep varnish
  vec3 ax=normalize(uPa.xyz); vec3 q=vL*uPa.w;
  vec3 t1=normalize(cross(ax, abs(ax.y)<.9? vec3(0,1,0):vec3(1,0,0))); vec3 t2=cross(ax,t1);
  float al=dot(q,ax), c1=dot(q,t1), c2=dot(q,t2);
  float board=floor((c1+c2)*uPb.x+uPb.y);
  float bh=hash11(board*7.13+uPb.z);
  float figure=gnoise(vec3(al*.7,c1*2.2+bh*9.,c2*2.2))*.5+.5;
  float streak=gnoise(vec3(al*1.2,c1*38.+bh*20.,c2*38.))*.5+.5;
  float fine=gnoise(vec3(al*3.,c1*160.,c2*160.))*.5+.5;
  float ribbon=sin(c1*14.+figure*4.+bh*6.)*.5+.5;
  float g=mix(streak,fine,.35);
  vec3 dark=uColA*(.75+.5*bh), light=uColB*(.85+.3*hash11(board*3.1));
  vec3 alb=mix(dark,light,sat(g*.9+figure*.35-.25));
  alb*=.85+.3*ribbon*figure;
  float pore=step(.985,hash13(floor(vec3(al*90.,c1*700.,c2*700.))));
  alb*=1.-pore*.45;
  m.alb=alb; m.rough=.42+.15*fine; m.coat=uPb.w; m.coatRough=.05+.05*figure; m.spec=.5;
  N=bumpN(N,pl,(g*.0006+pore*-.0008)*(1.-uPb.w*.6),1.);
`;
S.velvet = /* glsl */`
  float f=vnoise(vL*900.)*.5+vnoise(vL*2400.)*.5;
  float crush=fbm3o(vL*9.+uPa.xyz);
  m.alb=uColA*(.8+.35*f)*(.85+.3*crush); m.rough=.85; m.spec=.15;
  m.sheen=uColB*(.6+.8*crush); m.wrap=.35;
  N=bumpN(N,pl,f*.00025,1.);
`;
S.brass = /* glsl */`
  float n1=fbm3o(vL*30.); float n2=vnoise(vL*300.);
  vec3 sd=normalize(vec3(.7,.2,.6)+uPa.xyz);
  float scr=step(.93,hash11(floor(dot(vL,sd)*2600.)))*step(.6,vnoise(vL*40.));
  float ox=smoothstep(.55,.8,fbm3o(vL*14.+3.));
  m.metal=1.; m.f0=mix(uColA,uColA*vec3(.55,.5,.35),ox*.6); m.alb=m.f0;
  m.rough=clamp(.16+.18*n1+.1*n2+scr*.12+ox*.25+uPa.w,.05,1.);
`;
S.gold = /* glsl */`
  float n1=fbm3o(vL*60.);
  m.metal=1.; m.f0=uColA*(.85+.3*n1); m.alb=m.f0; m.rough=.22+.2*n1+uPa.w;
`;
S.silver = /* glsl */`
  float n1=fbm3o(vL*50.); float t=smoothstep(.5,.85,fbm3o(vL*20.+7.));
  m.metal=1.; m.f0=mix(vec3(.95,.93,.88),vec3(.6,.5,.42),t*.4); m.alb=m.f0; m.rough=.1+.12*n1+t*.15;
`;
S.linen = /* glsl */`
  vec2 w=vec2(dot(vL,uPa.xyz),dot(vL,cross(uPa.xyz,vec3(0,1,0))+vec3(0,uPa.w,0)))*900.;
  float weave=(sin(w.x)*.5+.5)*(sin(w.y+sin(w.x*.5)*.3)*.5+.5);
  float slub=vnoise(vec3(w*.02,0.))*.5+.5;
  m.alb=uColA*(.9+.08*weave+.06*slub); m.rough=.75; m.spec=.35; m.sheen=uColA*.12; m.trans=.45; m.transCol=vec3(1.,.9,.75); m.wrap=.2;
  N=bumpN(N,pl,weave*.00012,1.);
`;
S.porcelain = /* glsl */`
  float r=length(vL.xz); float y=vL.y;
  float rim=smoothstep(uPa.x-.0045,uPa.x-.003,r)*step(.5,uPa.w)+ (uPa.w<.5 ? smoothstep(uPa.z-.004,uPa.z-.002,y)*step(y,uPa.z+.01) : 0.);
  float band=0.;
  if(uPa.y>0.){ float a=atan(vL.z,vL.x);
    float inb = uPa.w>.5 ? smoothstep(.0015,0.,abs(r-uPa.y)-.004) : smoothstep(.0015,0.,abs(y-uPa.y)-.006);
    float fil=sin(a*36.)*.5+.5; float leaf=smoothstep(.55,.9,sin(a*12.+ (uPa.w>.5? r:y)*900.)*.5+.5);
    band=inb*max(fil*.5,leaf); }
  m.alb=mix(uColA,uColB,band); m.rough=.05; m.coat=1.; m.coatRough=.035; m.spec=.6; m.trans=.25; m.transCol=vec3(1.,.95,.85); m.wrap=.15;
  if(rim>.5){ m.metal=1.; m.f0=vec3(1.,.77,.36); m.alb=m.f0; m.rough=.18; m.coat=0.; m.trans=0.; }
`;
S.plain = /* glsl */`
  float n1=fbm3o(vL*uPa.y+uPa.z);
  m.alb=uColA*(1.-uPa.x*.5+uPa.x*n1); m.rough=uPb.x; m.metal=uPb.y; m.f0=mix(vec3(.04),m.alb,uPb.y); m.coat=uPb.z; m.spec=uPb.w>0.?uPb.w:1.;
`;
S.carpet = /* glsl */`
  // Art Nouveau runner: borders, medallions, worn centre line
  float u=pl.x, v=pl.z-.2; float av=abs(v); float hw=.5;
  float edge=hw-av;
  vec3 burg=vec3(.20,.022,.03), deep=vec3(.09,.01,.018), gold=vec3(.52,.33,.11), navy=vec3(.025,.035,.09), cream=vec3(.6,.5,.33);
  vec3 c=burg;
  float fib=vnoise(vec3(pl.xz*1600.,0.))*.6+vnoise(vec3(pl.xz*500.,1.))*.4;
  if(edge<.035) c=navy; else if(edge<.045) c=gold; else if(edge<.09){
    float k=sin(u*40.)*.5+.5; float vine=smoothstep(.012,.0,abs(edge-.0675-.012*sin(u*31.4)));
    c=mix(deep,burg,k*.3); c=mix(c,gold,vine); }
  else if(edge<.10) c=gold;
  else {
    float cu=u-floor(u/.9)*.9-.45; vec2 q=vec2(cu,v);
    float r=length(q), a=atan(q.y,q.x);
    float petal=smoothstep(.02,0.,abs(r-.11-.035*cos(a*8.)));
    float ring=smoothstep(.006,.0,abs(r-.19-.01*cos(a*16.)));
    float core=smoothstep(.05,.04,r);
    vec2 q2=abs(vec2(u-floor(u/.9)*.9-.0,v)); float corner=smoothstep(.012,.0,abs(length(q2-vec2(0.,.33))-.06));
    float lattice=smoothstep(.006,0.,abs(sin((u+v)*22.)*sin((u-v)*22.)))*.35;
    c=mix(burg,deep,lattice+.2*sin(r*60.));
    c=mix(c,navy,core); c=mix(c,gold,max(petal,ring*.8)); c=mix(c,cream,corner*.6);
  }
  float wear=exp(-v*v/.02)*(.5+.5*vnoise(vec3(u*1.3,v*4.,0.)));
  c=mix(c,c*1.35+vec3(.02,.01,.0),wear*.4);
  m.alb=c*(.72+.5*fib); m.rough=.95; m.spec=.25; m.sheen=c*.5*(1.-wear*.5); m.wrap=.2;
  N=bumpN(N,pl,fib*.0006,1.);
`;
S.ceiling = /* glsl */`
  // midnight lacquer with gilded constellations, a zodiac band along the apex and gilt ribs
  float s=atan(pl.z, pl.y-${(0.1483).toFixed(4)})*2.4717; float u=pl.x;
  float k=floor((u-1.5)/2.); float pu=u-1.5-k*2.;
  float gold=0.;
  // stars on a jittered grid
  vec2 g=vec2(u,s)/.23; vec2 gi=floor(g);
  float lineM=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 c=gi+vec2(i,j); vec2 h=hash22(c); vec2 sp=(c+.15+.7*h)*.23;
    float present=step(.35,hash12(c+7.));
    vec2 d=vec2(u,s)-sp; float r=length(d);
    float sz=.004+.008*hash12(c+3.);
    float ang=atan(d.y,d.x); float ray=pow(abs(cos(ang*2.)),24.);
    float star=smoothstep(sz,sz*.5,r)+smoothstep(sz*2.6,0.,r)*ray*.9;
    gold=max(gold,star*present);
    // constellation lines to the right/upper neighbour
    if(hash12(c+11.)<.55&&present>0.){
      vec2 c2=c+(hash12(c+19.)<.5?vec2(1,0):vec2(1,1)); vec2 sp2=(c2+.15+.7*hash22(c2))*.23;
      if(step(.35,hash12(c2+7.))>0.){
        vec2 pa=vec2(u,s)-sp, ba=sp2-sp; float hh=sat(dot(pa,ba)/dot(ba,ba));
        float dl=length(pa-ba*hh); lineM=max(lineM,smoothstep(.0011,.0004,dl)*step(.012,length(pa-ba*hh*0.)));
      }
    }
  }
  gold=max(gold,lineM*.85);
  // zodiac band
  float as=abs(s);
  float band=smoothstep(.0018,.0006,abs(as-.13))+smoothstep(.0012,.0004,abs(as-.112));
  float zc=u-floor(u/.5)*.5-.25; float zr=length(vec2(zc,s));
  float zod=smoothstep(.0015,.0005,abs(zr-.045))+smoothstep(.007,.005,zr)+smoothstep(.0012,.0004,abs(zr-.03))*step(.5,hash11(floor(u/.5)));
  if(as<.13) gold=max(gold*.0,max(band,zod));
  gold=max(gold,band);
  // crescent moon medallions at the panel centres
  vec2 mq=vec2(pu-1.,s-.62*sign(s+.0001));
  float mo=smoothstep(.002,0.,length(mq)-.07)*smoothstep(-.002,.0,length(mq-vec2(.025,.018))-.062);
  float moring=smoothstep(.0015,.0005,abs(length(mq)-.095));
  gold=max(gold,max(mo,moring));
  // gilt edges along the ribs
  float rib=min(pu,2.-pu);
  gold=max(gold,smoothstep(.0015,.0005,abs(rib-.05))+smoothstep(.0015,.0005,abs(rib-.065))*.6);
  float n=fbm3o(vec3(u,s,0.)*3.);
  vec3 lac=vec3(.012,.02,.055)*(.85+.3*n);
  m.alb=lac; m.rough=.35; m.coat=1.; m.coatRough=.045+.03*n; m.spec=.5;
  if(gold>.02){ m.metal=gold; m.f0=mix(vec3(.04),vec3(1.,.76,.33)*(.8+.3*n),gold); m.alb=mix(lac,m.f0,gold); m.rough=mix(.35,.28,gold); m.coat=1.-gold; }
  // warm cove uplight washing the ceiling
  float coveD=max(0., 2.4717*1.)-0.; float dist=abs(abs(s)-1.52);
  emis+=m.alb*vec3(1.,.62,.32)*1.3*exp(-dist*3.2)*(1.-m.metal*.5) + m.f0*m.metal*vec3(1.,.62,.32)*.5*exp(-dist*4.);
  N=bumpN(N,pl,gold*.0002,1.);
`;
S.stained = /* glsl */`
  // celestial stained glass: crescent moon and stars in leaded cells, lit from behind
  vec2 q=vUv*vec2(1.,1.6);
  vec2 gi=floor(q*11.); vec2 f=fract(q*11.);
  float md=8., md2=8.; vec2 cid=vec2(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 o=vec2(i,j); vec2 h=hash22(gi+o); vec2 r=o+h-f; float d=dot(r,r);
    if(d<md){md2=md;md=d;cid=gi+o;} else if(d<md2) md2=d; }
  float lead=smoothstep(.04,.09,sqrt(md2)-sqrt(md));
  vec2 c=vUv-vec2(.5,.62); c.y*=1.6;
  float r=length(c);
  float moon=smoothstep(.2,.19,r)*smoothstep(.15,.16,length(c-vec2(.07,.05)));
  float ringl=smoothstep(.012,.0,abs(r-.27));
  float h=hash12(cid);
  vec3 col=mix(vec3(.06,.09,.3),vec3(.05,.18,.22),smoothstep(.3,.7,h));
  col=mix(col,vec3(.28,.05,.1),step(.88,h));
  col=mix(col,vec3(.07,.2,.1),step(.94,h));
  col=mix(vec3(dot(col,vec3(.33))),col,.8);
  if(moon>.5) col=vec3(.95,.75,.4);
  float st=0.; for(int i=0;i<7;i++){ float a=float(i)*.8976; vec2 sp=vec2(cos(a),sin(a))*.36+vec2(0.,.02); float d=length(c-sp); st=max(st,smoothstep(.035,.02,d)); }
  col=mix(col,vec3(1.,.66,.2),st);
  float lmask=min(lead,1.-ringl)*(1.-smoothstep(.006,0.,abs(r-.2))*0.);
  float border=smoothstep(.03,.045,min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y)));
  lmask*=border;
  vec3 camL=(uW2C*vec4(uCamW,1.)).xyz; camL.x-=uP*floor((camL.x+1.1)/uP);
  bool outside = camL.x<0.||camL.x>15.;
  float back = outside ? .7 : .08;
  float tex=.85+.3*vnoise(vec3(vUv*60.,0.));
  emis+=col*sqrt(col)*back*lmask*tex*1.6;
  m.alb=mix(vec3(.02),col*.3,lmask); m.rough=.08; m.coat=lmask; m.spec=.8; m.metal=0.;
  if(lmask<.5){ m.metal=1.; m.f0=vec3(.25,.24,.22); m.rough=.45; }
`;
S.shade = /* glsl */`
  // pleated silk lampshade glowing from the bulb inside
  float a=atan(vL.z,vL.x); float pleat=sin(a*uPa.x)*.5+.5;
  vec3 g=emitterGlow(pl,.35);
  emis+=uColA*g*uPa.y*(.75+.25*pleat)*(.8+.2*vnoise(vL*400.));
  m.alb=uColA; m.rough=.7; m.spec=.3; m.trans=.6; m.transCol=uColA;
  N=bumpN(N,pl,pleat*.0008,1.);
`;
S.frost = /* glsl */`
  // frosted / opal glass, glowing
  vec3 g=emitterGlow(pl,.3);
  emis+=uColA*g*uPa.y*(.9+.1*vnoise(vL*200.));
  m.alb=uColA*.8; m.rough=.2; m.coat=1.; m.spec=.5; m.trans=.5;
`;
S.wax = /* glsl */`
  vec3 g=emitterGlow(pl,.25);
  float top=smoothstep(uPa.x-.06,uPa.x,vL.y);
  emis+=uColA*g*(.006+.05*top)*vec3(1.,.7,.45);
  m.alb=uColA; m.rough=.4; m.spec=.4; m.trans=.8; m.transCol=vec3(1.,.75,.5); m.wrap=.4;
`;
S.paper = /* glsl */`
  vec2 uv=vUv;
  float lines=0.;
  if(uPa.x>.5){ // handwriting
    float row=floor(uv.y*uPa.y); float fy=fract(uv.y*uPa.y);
    float ink=smoothstep(.12,.0,abs(fy-.5-.12*sin(uv.x*90.+row*3.)))*step(.08,uv.x)*step(uv.x,.92-hash11(row)*.4);
    float word=step(.25,vnoise(vec3(uv.x*40.,row*5.,0.)));
    float scrib=sin(uv.x*420.+row)*.5+.5;
    lines=ink*word*(.5+.5*scrib)*step(.1,uv.y)*step(uv.y,.9);
  } else if(uPa.x<-.5){ // printed text in two margins
    float row=floor(uv.y*uPa.y); float fy=fract(uv.y*uPa.y);
    float ink=smoothstep(.3,.15,abs(fy-.5))*step(.1,uv.x)*step(uv.x,.9);
    float word=step(.3,vnoise(vec3(uv.x*70.,row*3.,0.)));
    lines=ink*word*step(.08,uv.y)*step(uv.y,.92)*.8*(.6+.4*vnoise(vec3(uv*300.,0.)));
  }
  float age=fbm3o(vec3(uv*6.,uPa.z));
  m.alb=uColA*(.92+.12*age)-vec3(.02,.025,.04)*smoothstep(.35,.0,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
  m.alb=mix(m.alb,uColB,lines);
  m.rough=.8; m.spec=.3; m.trans=.55; m.transCol=vec3(1.,.9,.7); m.wrap=.25;
`;
S.leather = /* glsl */`
  float n=fbm(vL*200.); float edge=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));
  float tool=smoothstep(.006,.0,abs(edge-.06))+smoothstep(.004,.0,abs(edge-.075));
  m.alb=uColA*(.7+.5*n); m.rough=.55-.2*n; m.spec=.6;
  if(tool>.3){ m.metal=1.; m.f0=vec3(1.,.75,.35)*.8; m.alb=m.f0; m.rough=.35; }
  N=bumpN(N,pl,n*.0004,1.);
`;
S.board = /* glsl */`
  // inlaid chessboard; uv 0..1 over the top surface with a frame of uPa.x
  vec2 uv=vUv; float fr=uPa.x;
  vec2 q=(uv-fr)/(1.-2.*fr);
  float n1=gnoise(vec3(q.x*2.,q.y*60.,0.))*.5+.5, n2=gnoise(vec3(q.x*70.,q.y*3.,5.))*.5+.5;
  if(q.x<0.||q.x>1.||q.y<0.||q.y>1.){
    float g=gnoise(vec3(uv.x*3.,uv.y*90.,2.))*.5+.5;
    m.alb=vec3(.16,.05,.025)*(.7+.6*g);
    float inl=smoothstep(.004,.0,abs(min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y))-fr*.5));
    m.alb=mix(m.alb,vec3(.6,.45,.22),inl);
  } else {
    vec2 sq=floor(q*8.); bool light=mod(sq.x+sq.y,2.)>.5;
    float var=hash12(sq);
    m.alb=light? vec3(.62,.44,.24)*(.85+.25*(light? n1:n2))*(.92+.16*var) : vec3(.13,.06,.03)*(.7+.6*n2)*(.9+.2*var);
    float seam=smoothstep(.004,.0,min(abs(fract(q.x*8.+.0)-.0),1.)*0.+min(min(fract(q.x*8.),1.-fract(q.x*8.)),min(fract(q.y*8.),1.-fract(q.y*8.))));
    m.alb*=1.-seam*.3;
  }
  m.rough=.35; m.coat=1.; m.coatRough=.06; m.spec=.5;
`;
S.piece = /* glsl */`
  float g=gnoise(vec3(vL.x*120.,vL.y*20.,vL.z*120.))*.5+.5;
  m.alb=uColA*(.8+.35*g); m.rough=.3; m.coat=.9; m.coatRough=.07; m.spec=.6; m.wrap=.1;
`;
S.liquid = /* glsl */`
  m.alb=uColA; m.rough=.02; m.spec=1.; m.coat=1.; m.coatRough=.02; m.trans=.6; m.transCol=uColA*3.;
`;
S.paint = /* glsl */`
  float n=fbm3o(vL*20.); float wear=smoothstep(.62,.78,fbm3o(vL*7.+2.));
  m.alb=mix(uColA*(.8+.4*n),uColB,wear); m.rough=mix(.45,.3,wear); m.metal=wear*.8; m.f0=mix(vec3(.04),uColB,wear);
`;
S.bellows = /* glsl */`
  float n=fbm(vL*40.);
  m.alb=uColA*(.6+.6*n); m.rough=.75; m.spec=.4; m.wrap=.1;
  N=bumpN(N,pl,n*.001,1.);
`;
S.plate = /* glsl */`
  // chequer steel floor plate
  vec2 q=pl.xz*28.; vec2 c=floor(q); vec2 f=fract(q)-.5; bool o=mod(c.x+c.y,2.)>.5;
  vec2 rf= o? f : f.yx; float bump=smoothstep(.12,.05,length(vec2(rf.x*3.2,rf.y)*vec2(1.,1.))-.25);
  float n=fbm3o(vec3(pl.xz*6.,1.));
  m.alb=vec3(.07,.07,.075)*(.7+.6*n); m.metal=.7; m.f0=vec3(.35,.34,.33)*(.6+.5*n); m.rough=.38+.25*n;
  N=bumpN(N,pl,bump*.0015,1.);
`;
S.fringe = /* glsl */`
  float th=sin(vUv.x*uPa.x)*.5+.5; float t2=vnoise(vec3(vUv.x*uPa.x*.5,vUv.y*20.,0.));
  m.metal=1.; m.f0=vec3(.95,.7,.3)*(.6+.5*th*t2); m.alb=m.f0; m.rough=.38;
  N=bumpN(N,pl,th*.0006,1.);
`;
S.enamel = /* glsl */`
  // clock / watch dial with numerals ticks
  vec2 c=vUv-.5; float r=length(c); float a=atan(c.y,c.x);
  float ticks=smoothstep(.02,.0,abs(fract(a/6.2832*60.+.5)-.5)/60.*6.2832*r*40.)*smoothstep(.40,.42,r)*step(r,.46);
  float hours=smoothstep(.06,.0,abs(fract(a/6.2832*12.+.5)-.5))*smoothstep(.33,.36,r)*step(r,.44);
  float ring=smoothstep(.006,.0,abs(r-.47));
  float ink=max(max(ticks*.7,hours),ring);
  m.alb=mix(uColA,vec3(.02),ink); m.rough=.08; m.coat=1.; m.spec=.7;
`;

const cache = new Map();
export function mat(type, p = {}) {
  const key = JSON.stringify([type, p]);
  if (cache.has(key)) return cache.get(key);
  const uniforms = {
    ...U,
    uColA: { value: new THREE.Color(...(p.a || [0.5, 0.5, 0.5])) },
    uColB: { value: new THREE.Color(...(p.b || [0.5, 0.5, 0.5])) },
    uPa: { value: new THREE.Vector4(...(p.pa || [0, 0, 0, 0])) },
    uPb: { value: new THREE.Vector4(...(p.pb || [0, 0, 0, 0])) },
  };
  const defines = {};
  if (p.curtain) defines.CURTAIN = 1;
  const dbl = p.double !== false; if (dbl) defines.DOUBLE = 1;
  const frag = `${COMMON}\n${INTERIOR}\nuniform vec3 uColA; uniform vec3 uColB; uniform vec4 uPa; uniform vec4 uPb;
varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec2 vUv;
void main(){
  vec3 pl=toLocal(vW);
  vec3 N=normalize(mat3(uW2C)*normalize(vN));
#ifdef DOUBLE
  if(!gl_FrontFacing) N=-N;
#endif
  vec3 V=normalize(mat3(uW2C)*(uCamW-vW));
  Mat m=defMat(); vec3 emis=vec3(0.); float ao=1.; float alpha=1.;
  {
  ${S[type]}
  }
  vec3 col=shadeInterior(pl,N,V,m,ao)+emis;
  gl_FragColor=vec4(max(col,0.),alpha);
}`;
  const m = new THREE.ShaderMaterial({ name: type, uniforms, vertexShader: VERT_PRE + VERT, fragmentShader: frag, defines, side: dbl ? THREE.DoubleSide : THREE.FrontSide });
  m.extensions = { derivatives: true };
  cache.set(key, m);
  return m;
}

// Material palette used across the carriage
export const M = {
  mahog: (axis = [1, 0, 0], extra = {}) => mat('wood', { a: [0.085, 0.022, 0.012], b: [0.32, 0.105, 0.05], pa: [...axis, 1], pb: [6, 0, 1, 1], ...extra }),
  mahogMatte: (axis = [1, 0, 0]) => mat('wood', { a: [0.07, 0.02, 0.012], b: [0.26, 0.09, 0.045], pa: [...axis, 1], pb: [6, 0, 3, 0.6] }),
  burl: (axis = [0, 1, 0]) => mat('wood', { a: [0.2, 0.09, 0.035], b: [0.5, 0.28, 0.12], pa: [...axis, 2.5], pb: [10, 0.3, 5, 1] }),
  ebony: (axis = [1, 0, 0]) => mat('wood', { a: [0.012, 0.008, 0.006], b: [0.05, 0.03, 0.02], pa: [...axis, 2], pb: [8, 0, 9, 1] }),
  velvet: (seed = 0) => mat('velvet', { a: [0.012, 0.085, 0.05], b: [0.12, 0.42, 0.26], pa: [seed, seed * 2, 0, 0] }),
  velvetCurtain: (seed = 0) => mat('velvet', { a: [0.012, 0.075, 0.045], b: [0.10, 0.36, 0.22], pa: [seed, 0, 0, 0], curtain: true, double: true }),
  brass: (rough = 0) => mat('brass', { a: [0.92, 0.70, 0.36], pa: [0, 0, 0, rough] }),
  gold: (rough = 0) => mat('gold', { a: [1.0, 0.76, 0.35], pa: [0, 0, 0, rough] }),
  silver: () => mat('silver', {}),
  linen: (dir = [1, 0, 0]) => mat('linen', { a: [0.62, 0.58, 0.50], pa: [...dir, 0], double: true }),
  porcelainPlate: (R, band) => mat('porcelain', { a: [0.86, 0.85, 0.82], b: [0.05, 0.09, 0.32], pa: [R, band, 0, 1] }),
  porcelainCup: (top, band) => mat('porcelain', { a: [0.86, 0.85, 0.82], b: [0.05, 0.09, 0.32], pa: [0, band, top, 0] }),
  carpet: () => mat('carpet', {}),
  ceiling: () => mat('ceiling', {}),
  stained: () => mat('stained', {}),
  shade: (col = [0.95, 0.62, 0.3], k = 0.02, pleats = 40) => mat('shade', { a: col, pa: [pleats, k, 0, 0], double: true }),
  frost: (col = [1, 0.85, 0.65], k = 0.02) => mat('frost', { a: col, pa: [0, k, 0, 0] }),
  wax: (top) => mat('wax', { a: [0.82, 0.76, 0.62], pa: [top, 0, 0, 0] }),
  paper: (kind = 0, rows = 18, seed = 0, col = [0.78, 0.72, 0.58]) => mat('paper', { a: col, b: kind > 0 ? [0.03, 0.04, 0.12] : [0.05, 0.04, 0.035], pa: [kind, rows, seed, 0], double: true }),
  leather: (col = [0.18, 0.03, 0.025]) => mat('leather', { a: col }),
  board: () => mat('board', { pa: [0.07, 0, 0, 0] }),
  pieceW: () => mat('piece', { a: [0.70, 0.58, 0.40] }),
  pieceB: () => mat('piece', { a: [0.025, 0.018, 0.014] }),
  liquid: (col) => mat('liquid', { a: col }),
  plain: (col, rough = 0.5, metal = 0, var_ = 0.3, freq = 20, coat = 0, spec = 1) => mat('plain', { a: col, pa: [var_, freq, 0, 0], pb: [rough, metal, coat, spec] }),
  paint: (col = [0.02, 0.03, 0.025]) => mat('paint', { a: col, b: [0.35, 0.33, 0.3] }),
  bellows: () => mat('bellows', { a: [0.035, 0.03, 0.028] }),
  plate: () => mat('plate', {}),
  fringe: (k = 900) => mat('fringe', { pa: [k, 0, 0, 0], double: true }),
  enamel: () => mat('enamel', { a: [0.85, 0.82, 0.74] }),
};

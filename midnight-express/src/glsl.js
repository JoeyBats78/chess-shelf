// Shared GLSL: noise, interior lighting model (analytic soft shadows, moonlight through windows,
// box-projected light probes for bounce light and reflections).
export const NL = 56;

export const COMMON = /* glsl */`
#define PI 3.14159265359
uniform float uTime;
uniform float uTrainD;
float sat(float x){return clamp(x,0.,1.);}
vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float hash12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float hash13(vec3 p3){p3=fract(p3*.1031);p3+=dot(p3,p3.zyx+31.32);return fract((p3.x+p3.y)*p3.z);}
vec2 hash22(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
vec3 hash33(vec3 p3){p3=fract(p3*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yxz+33.33);return fract((p3.xxy+p3.yxx)*p3.zyx);}
float vnoise(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash13(i),hash13(i+vec3(1,0,0)),f.x),mix(hash13(i+vec3(0,1,0)),hash13(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash13(i+vec3(0,0,1)),hash13(i+vec3(1,0,1)),f.x),mix(hash13(i+vec3(0,1,1)),hash13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float vnoise2(vec2 x){vec2 i=floor(x);vec2 f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y);}
vec3 ghash(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453123);}
float gnoise(vec3 p){vec3 i=floor(p),f=fract(p);vec3 u=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(dot(ghash(i),f),dot(ghash(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(ghash(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(ghash(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
  mix(mix(dot(ghash(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(ghash(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(ghash(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(ghash(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float fbm3o(vec3 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vnoise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
#ifndef VERTEX_SHADER
// screen-space derivative bump mapping (Mikkelsen); p and N in the same space
vec3 bumpN(vec3 N, vec3 p, float h, float scale){
  vec3 dpdx=dFdx(p), dpdy=dFdy(p); float dhdx=dFdx(h)*scale, dhdy=dFdy(h)*scale;
  vec3 r1=cross(dpdy,N), r2=cross(N,dpdx); float det=dot(dpdx,r1);
  if(abs(det)<1e-12) return N;
  vec3 g=sign(det)*(dhdx*r1+dhdy*r2);
  return normalize(abs(det)*N - g);
}
#endif
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`;

// Interior lighting. All lighting is evaluated in carriage-local space.
export const INTERIOR = /* glsl */`
#define NL ${NL}
uniform vec4 uLP[NL];   // xyz position, w = emitter radius
uniform vec4 uLC[NL];   // rgb * intensity, w = type (0 point, 1 table lamp, 2 bounce, 3 ceiling dome, 4 sconce)
uniform vec4 uLX[NL];   // x range (0 = off), y casts shadows, z table index or -1, w unused
uniform mat4 uW2C;      // world -> carriage local (undoes the carriage roll)
uniform float uP;       // carriage pitch
uniform float uS;       // scenery period
uniform vec4 uTab[12];  // table tops: xmin,xmax,zmin,zmax
uniform vec4 uBack[14]; // seat backs: plane x, zmin, zmax, ytop
uniform sampler2D uOcc; // sphere occluders on each table (48 x 12, xyz r)
uniform vec3 uMoonDir; uniform vec3 uMoonCol;
uniform sampler2D uMoonTex;  // tree occlusion of the moon along the track (period S)
uniform sampler2D uPrA;   // 8 probes x 4 blur levels, octahedral tiles of 48x48
uniform float uProbeMode;  // 0: constant ambient, 1: probes
uniform vec3 uAmb; uniform vec3 uGangAmb;
uniform vec3 uCamW;        // camera world position
uniform float uDoorA; uniform float uDoorB;  // rear / front door opening 0..1
uniform float uDbg;
const float TABY = 0.745;
float gOff = 0.;           // offset of the carriage that the fragment belongs to
float gLampSh = 1.;        // sphere shadow of the table lamp, computed together with the contact AO

struct Mat { vec3 alb; float rough; float metal; vec3 f0; float wrap; vec3 sheen; float coat; float coatRough; float trans; vec3 transCol; float spec; };
Mat defMat(){ Mat m; m.alb=vec3(.5); m.rough=.5; m.metal=0.; m.f0=vec3(.04); m.wrap=0.; m.sheen=vec3(0.); m.coat=0.; m.coatRough=.06; m.trans=0.; m.transCol=vec3(1.); m.spec=1.; return m; }

vec3 toLocal(vec3 w){ vec3 p=(uW2C*vec4(w,1.)).xyz; gOff=uP*floor((p.x+1.1)/uP); p.x-=gOff; return p; }

float sdRect(vec2 p, vec4 r){ vec2 c=vec2(r.x+r.y,r.z+r.w)*.5, h=vec2(r.y-r.x,r.w-r.z)*.5; vec2 d=abs(p-c)-h; return length(max(d,0.))+min(max(d.x,d.y),0.); }
// soft shadow from a horizontal rectangle at height y (penumbra grows with distance from the receiver)
float shH(vec3 p, vec3 l, vec4 r, float y, float rad){
  float a=p.y-y, b=l.y-y; if(a*b>=0.) return 1.;
  float t=a/(a-b); vec2 h=mix(p.xz,l.xz,t); float d=sdRect(h,r); float w=max(rad*t,.004);
  return smoothstep(-w,w,d);
}
// vertical rectangle in the plane x=b.x, z in [b.y,b.z], y in [0,b.w]
float shV(vec3 p, vec3 l, vec4 b, float rad){
  float a=p.x-b.x, c=l.x-b.x; if(a*c>=0.) return 1.;
  float t=a/(a-c); vec2 h=mix(p.zy,l.zy,t); float d=sdRect(h,vec4(b.y,b.z,-1.,b.w)); float w=max(rad*t,.004);
  return smoothstep(-w,w,d);
}
// end walls with door openings
float shEnd(vec3 p, vec3 l, float xw, float open, float rad){
  float a=p.x-xw, c=l.x-xw; if(a*c>=0.) return 1.;
  float t=a/(a-c); vec2 h=mix(p.zy,l.zy,t);
  float hw=.38*open; float d=-sdRect(h,vec4(.2-hw,.2+hw,-1.,2.02)); float w=max(rad*t,.01);
  return 1.-smoothstep(-w,w,d);
}
int bayOf(float x){ return int(floor((x-1.5)/2.)); }
int tableAt(vec3 p){
  int b=bayOf(p.x); if(b<0||b>5||p.y>1.3) return -1;
  return p.z<.2 ? b : b+6;
}
float occl(vec3 p, vec3 l, float rad){
  float s=1.;
  // end walls
  s*=shEnd(p,l,0.,uDoorA,rad); s*=shEnd(p,l,15.,uDoorB,rad);
  if(s<=0.) return 0.;
  // tables of the bays of receiver and light
  int b0=bayOf(p.x), b1=bayOf(l.x);
  for(int k=0;k<2;k++){
    int b = k==0? b0 : b1; if(k==1 && b1==b0) break;
    if(b<0||b>5) continue;
    s*=shH(p,l,uTab[b],TABY,rad); s*=shH(p,l,uTab[b+6],TABY,rad);
  }
  // seat backs between them
  float x0=min(p.x,l.x), x1=max(p.x,l.x);
  for(int k=0;k<7;k++){
    float bx=1.5+2.*float(k); if(bx<x0||bx>x1) continue;
    s*=shV(p,l,uBack[k],rad); s*=shV(p,l,uBack[k+7],rad);
  }
  return s;
}
// one pass over the objects on a table: contact occlusion and the soft shadows they cast from the table lamp
float sphPass(vec3 p, vec3 n, int tab, vec3 lp, float lrad){
  float ao=1., sh=1.;
  vec3 rd=lp-p; float L=length(rd); rd/=L;
  for(int j=0;j<48;j++){
    vec4 sp=texelFetch(uOcc,ivec2(j,tab),0); if(sp.w<=0.) break;
    vec3 oc=sp.xyz-p; float l2=dot(oc,oc); if(l2<sp.w*sp.w*1.3) continue;
    float t=dot(oc,rd);
    if(t>0.&&t<L){ float dd=sqrt(max(l2-t*t,0.))-sp.w; float w=lrad*t/L+.0015; sh*=smoothstep(-w,w,dd); }
    if(l2<.09){ float nl=dot(n,oc)*inversesqrt(l2); ao*=1.-sat(nl)*sp.w*sp.w/l2*.85; }
  }
  gLampSh=sh;
  return ao;
}
// cavities that the probes cannot see: under seats and tables, wall/floor junctions, ceiling coves
float carAO(vec3 p, vec3 n){
  if(p.x<-.05||p.x>15.05) return .65+.35*smoothstep(0.,.5,p.y);
  float ao=mix(.55,1.,smoothstep(0.,.22,p.y))*mix(.6,1.,smoothstep(0.,.18,1.45-abs(p.z)));
  if(p.y>2.){ ao*=mix(.75,1.,smoothstep(2.05,2.2,p.y)); return ao; }
  if(p.y>=TABY-.02) return ao;
  int b=bayOf(p.x);
  if(b<0||b>5) return ao;
  float lx=p.x-(1.5+2.*float(b)+1.);
  vec4 r=uTab[p.z<.2? b : b+6]; float d=sdRect(vec2(p.x,p.z),r+vec4(-.05,.05,-.05,.05));
  ao*=mix(1.,mix(.38,.8,smoothstep(.0,.6,TABY-p.y)),1.-smoothstep(-.08,.08,d));
  if(p.y<.42 && (p.z<-.30||p.z>.70)){ float seat=smoothstep(.40,.46,abs(lx))*smoothstep(1.,.92,abs(lx)); ao*=mix(1.,.3,seat*smoothstep(.42,.3,p.y)); }
  return ao;
}
vec3 brdf(vec3 n, vec3 v, vec3 l, Mat m, float size){
  float nl0=dot(n,l); float nls=sat(nl0); float nlw=sat((nl0+m.wrap)/(1.+m.wrap));
  vec3 h=normalize(l+v); float nh=sat(dot(n,h)), nv=max(dot(n,v),1e-3), vh=sat(dot(v,h));
  float a=max(m.rough*m.rough,.002); float aL=min(a+size*.5,1.); float a2=aL*aL;
  float D=a2/(PI*sq(nh*nh*(a2-1.)+1.));
  float k=a*.5+.0001; float G=1./((nls*(1.-k)+k)*(nv*(1.-k)+k));
  vec3 F=m.f0+(1.-m.f0)*pow(1.-vh,5.);
  vec3 spec=D*G*F*.25*nls*m.spec;
  vec3 dif=m.alb*(1.-m.metal)*nlw/PI;
  vec3 col=dif+spec;
  if(m.sheen.r+m.sheen.g+m.sheen.b>0.){
    // velvet: retro-reflective fibres light up at grazing angles
    float sh=pow(1.-nv,3.5)*1.4+.12*pow(1.-nh,2.);
    col+=m.sheen*sat(nl0*.8+.2)*sh/PI;
  }
  if(m.coat>0.){
    float ac=m.coatRough*m.coatRough; float acL=min(ac+size*.5,1.); float a2c=acL*acL;
    float Dc=a2c/(PI*sq(nh*nh*(a2c-1.)+1.));
    float Fc=.04+.96*pow(1.-vh,5.);
    col=col*(1.-Fc*m.coat)+vec3(Dc*Fc*.25*nls/((nls*.97+.03)*(nv*.97+.03)))*m.coat;
  }
  if(m.trans>0.) col+=m.transCol*m.alb*sat(-nl0)*m.trans/PI;
  return col;
}

float lampProfile(float type, vec3 l){
  if(type<.5) return 1.;
  if(type<1.5) return mix(.08,1.,smoothstep(.2,.72,l.y))+.45*smoothstep(.55,.9,-l.y);  // shade: pool below, glow above
  if(type<2.5) return sat(-l.y);                                                      // bounce from the cloth, upwards
  if(type<3.5) return .25+.75*sat(l.y);
  return .55+.45*sat(-l.y);                                                            // sconce tulip opening upwards
}

vec3 directLights(vec3 p, vec3 n, vec3 v, Mat m, int tab){
  vec3 acc=vec3(0.);
  vec3 ps=p+n*.004;
  for(int i=0;i<NL;i++){
    vec4 LX=uLX[i]; if(LX.x<=0.) continue;
    vec4 LP=uLP[i]; vec3 Ld=LP.xyz-p; float d2=dot(Ld,Ld); float R2=LX.x*LX.x; if(d2>R2) continue;
    vec4 LC=uLC[i];
    float d=sqrt(d2); vec3 l=Ld/d;
    if(dot(n,l)<-.4 && m.trans<=0. && m.wrap<.3) continue;
    float fall=sq(sat(1.-sq(d2/R2)))/(d2+LP.w*LP.w);
    float prof=lampProfile(LC.w,l);
    if((LC.r+LC.g+LC.b)*fall*prof<.006) continue;
    float sh=1.;
    if(LX.y>.5){ sh=occl(ps,LP.xyz,LP.w); if(i==tab) sh*=gLampSh; }
    if(sh<=.001) continue;
    float sz=LC.w>1.5&&LC.w<2.5 ? 1. : LP.w/d;
    vec3 b = LC.w>1.5&&LC.w<2.5 ? m.alb*(1.-m.metal)*sat(dot(n,l))/PI : brdf(n,v,l,m,sz);
    acc+=b*LC.rgb*fall*prof*sh;
  }
  return acc;
}

float moonVis(vec3 p, out float travel){
  vec3 d=uMoonDir; travel=0.; if(d.z<=.01) return 0.;
  float s=(1.45-p.z)/d.z; if(s<=0.) return 0.; travel=s;
  vec3 h=p+d*s;
  float cx=1.5+2.*clamp(floor((h.x-1.5)/2.),0.,5.)+1.;
  float w=.006+s*.014;
  float win=smoothstep(-w,w,.47-abs(h.x-cx))*smoothstep(-w,w,h.y-.88)*smoothstep(-w,w,1.83-h.y);
  if(win<=0.) return 0.;
  float X=h.x+gOff+uTrainD+d.x*3.;
  float tr=texture(uMoonTex,vec2(X/uS,.5)).r;
  return win*tr;
}
vec3 moonLight(vec3 p, vec3 n, vec3 v, Mat m){
  if(p.x<0.||p.x>15.) return vec3(0.);
  float s; float vis=moonVis(p,s); if(vis<=0.) return vec3(0.);
  vec3 h=p+uMoonDir*s;
  vis*=occl(p+n*.004,h,s*.012);
  if(vis<=0.) return vec3(0.);
  return brdf(n,v,uMoonDir,m,.004)*uMoonCol*vis;
}

vec2 octEnc(vec3 n){ n/=(abs(n.x)+abs(n.y)+abs(n.z)); vec2 p=n.xz; if(n.y<0.) p=(1.-abs(p.yx))*vec2(p.x>=0.?1.:-1.,p.y>=0.?1.:-1.); return p*.5+.5; }
vec3 probeTex(int i, vec3 d, float lod){
  vec2 o=octEnc(d)*46./48.+1./48.; float l=clamp(lod/1.55,0.,2.999); float l0=floor(l);
  vec2 uv=(vec2(float(i),l0)+o)/vec2(8.,4.);
  return mix(textureLod(uPrA,uv,0.).rgb,textureLod(uPrA,uv+vec2(0.,.25),0.).rgb,l-l0);
}
vec3 boxDir(vec3 p, vec3 d, float px){
  vec3 bmin=vec3(px-1.1,0.,-1.45), bmax=vec3(px+1.1,2.62,1.45);
  vec3 t1=(bmax-p)/d, t2=(bmin-p)/d; vec3 tm=max(t1,t2); float t=min(min(tm.x,tm.y),tm.z);
  return normalize(p+d*max(t,0.)-vec3(px,1.25,.2));
}
vec3 probe(vec3 p, vec3 d, float lod){
  float fx=clamp((p.x-.5)/2.,0.,6.999); int i=int(fx); float f=smoothstep(0.,1.,fract(fx));
  float x0=.5+2.*float(i);
  return mix(probeTex(i,boxDir(p,d,x0),lod),probeTex(i+1,boxDir(p,d,x0+2.),lod),f);
}

vec3 indirect(vec3 p, vec3 n, vec3 v, Mat m, float ao){
  float nv=max(dot(n,v),1e-3);
  vec3 irr, refl; vec3 r=reflect(-v,n);
  bool gang = p.x<-.02||p.x>15.02;
  if(uProbeMode<.5||gang){
    vec3 a = gang ? uGangAmb : uAmb;
    irr=a*(.75+.25*n.y); refl=a*(.8+.4*r.y);
    if(gang){ float door=smoothstep(-.7,0.,p.x)*uDoorA; irr+=vec3(1.,.62,.3)*.25*door*sat(n.x+.3); refl+=vec3(1.,.6,.3)*.4*door*sat(r.x); }
  } else {
    irr=probe(p,n,4.6);
    refl=probe(p,r,m.rough*5.);
  }
  vec4 c0=vec4(-1.,-.0275,-.572,.022), c1=vec4(1.,.0425,1.04,-.04);
  vec4 rr=m.rough*c0+c1; float a004=min(rr.x*rr.x,exp2(-9.28*nv))*rr.x+rr.y; vec2 AB=vec2(-1.04,1.04)*a004+rr.zw;
  vec3 specE=m.f0*AB.x+AB.y;
  vec3 col=m.alb*(1.-m.metal)*irr + refl*specE*m.spec*mix(1.,ao,.6) / max(ao,.001)*ao;
  if(m.sheen.r+m.sheen.g+m.sheen.b>0.) col+=m.sheen*irr*(pow(1.-nv,3.5)*1.2+.08);
  if(m.coat>0.){ float Fc=.04+.96*pow(1.-nv,5.); vec3 rc=uProbeMode<.5||gang? refl : probe(p,r,m.coatRough*5.); col=col*(1.-Fc*m.coat)+rc*Fc*m.coat*mix(1.,ao,.5); }
  if(m.trans>0.) col+=m.transCol*m.alb*irr*m.trans*.5;
  return col*ao;
}

// glow of translucent emitters (lamp shades, frosted glass, wax) lit by the nearest lights
vec3 emitterGlow(vec3 p, float radius){
  vec3 g=vec3(0.);
  for(int i=0;i<NL;i++){
    vec4 LX=uLX[i]; if(LX.x<=0.) continue;
    vec4 LP=uLP[i]; vec4 LC=uLC[i]; if(LC.w>1.5&&LC.w<2.5) continue;
    vec3 d=LP.xyz-p; float d2=dot(d,d); if(d2>radius*radius) continue;
    g+=LC.rgb/(d2+LP.w*LP.w+.0004);
  }
  return g;
}

vec3 shadeInterior(vec3 p, vec3 n, vec3 v, Mat m, float ao){
  int tab=tableAt(p);
  float a=ao*carAO(p,n);
  gLampSh=1.;
  if(tab>=0 && abs(p.y-TABY)<.3) a*=sphPass(p+n*.004,n,tab,uLP[tab].xyz,uLP[tab].w);
  vec3 c=vec3(0.);
  if(uDbg!=1.) c+=directLights(p,n,v,m,tab)*mix(1.,a,.35);
  if(uDbg!=2.) c+=moonLight(p,n,v,m);
  if(uDbg!=3.) c+=indirect(p,n,v,m,a);
  return c;
}
`;

var df=0,gh=1,pf=2;var Ua=1,mf=2,Dr=3,bs=0,Ln=1,Nn=2,Ys=0,Fr=1,zi=2,vh=3,_h=4,Zs=5;var Ks=100,gf=101,vf=102,_f=103,xf=104,yf=200,Es=201,Mf=202,Sf=203,xh=204,Ur=205,bf=206,Ef=207,Tf=208,wf=209,Af=210,Rf=211,Cf=212,Pf=213,If=214,Do=0,Fo=1,Uo=2,Er=3,Oo=4,Bo=5,zo=6,ko=7,yh=0,Lf=1,Nf=2,ki=0,Mh=1,Sh=2,bh=3,Eh=4,Th=5,wh=6,Ah=7;var Rh=300,ns=301,Ts=302,Oa=303,Ba=304,ps=1e3,Li=1001,Ho=1002,qe=1003,pl=1004;var Ch=1005;var vn=1006,Df=1007;var mi=1008;var wn=1009,Ph=1010,Ih=1011,Or=1012,ml=1013,Jn=1014,Vn=1015,dn=1016,gl=1017,vl=1018,Js=1020,Lh=35902,Nh=35899,Dh=1021,Fh=1022,Qn=1023,Fi=1026,Hi=1027,_l=1028,xl=1029,ws=1030,yl=1031;var Ml=1033,za=33776,ka=33777,Ha=33778,Va=33779,Sl=35840,bl=35841,El=35842,Tl=35843,wl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Ga=37490,Il=37491,Ll=37808,Nl=37809,Dl=37810,Fl=37811,Ul=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,ql=37821,Xl=36492,$l=36494,Yl=36495,Zl=36283,Kl=36284,Wa=36285,Jl=36286;var ha=2300,Vo=2301,Lo=2302,sh=2303,rh=2400,ah=2401,oh=2402;var Ff=3200;var Uh=0,Uf=1,is="",Yn="srgb",Vs="srgb-linear",ua="linear",ke="srgb";var No=7680;var Of=519,Bf=512,zf=513,kf=514,Oh=515,Hf=516,Vf=517,Bh=518,zh=519,Gf=35044;var An="300 es",fi=2e3,fa=2001;function Lp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Np.Float16Array=Float16Array);function Dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wf(){let n=da("canvas");return n.style.display="block",n}var Pu={},Tr=null;function kh(...n){let t="THREE."+n.shift();Tr?Tr("log",t,...n):console.log(t,...n)}function qf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function le(...n){n=qf(n);let t="THREE."+n.shift();if(Tr)Tr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function oe(...n){n=qf(n);let t="THREE."+n.shift();if(Tr)Tr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ni(...n){let t=n.join(" ");t in Pu||(Pu[t]=!0,le(...n))}function Xf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $f={[Do]:Do,[Uo]:zo,[Oo]:Oo,[Er]:Bo,[Fo]:Fo,[zo]:Uo,[ko]:ko,[Bo]:Er},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,Go=180/Math.PI;function Br(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function Fp(n,t){return(n%t+t)%t}function Nc(n,t,e){return(1-e)*n+e*t}function Ql(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Op(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new V,Iu=new In,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],_=s[0],m=s[3],g=s[6],y=s[1],E=s[4],T=s[7],w=s[2],x=s[5],v=s[8];return r[0]=a*_+o*y+l*w,r[3]=a*m+o*E+l*x,r[6]=a*g+o*T+l*v,r[1]=c*_+h*y+f*w,r[4]=c*m+h*E+f*x,r[7]=c*g+h*T+f*v,r[2]=u*_+d*y+p*w,r[5]=u*m+d*E+p*x,r[8]=u*g+d*T+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new ue,Lu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:t,whitePoint:i,transfer:ua,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}var Le=Bp();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cr,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cr===void 0&&(cr=da("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ji(e[i]/255)*255):e[i]=ji(e[i]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var kp=0,Oc=new V,Zn=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Li,s=Li,r=vn,a=mi,o=Qn,l=wn,c=n.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Br(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Rh;Zn.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,T=(d+1)/2,w=(g+1)/2,x=(h+u)/4,v=(f+_)/4,S=(p+m)/4;return E>T&&E>w?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=x/i,r=v/i):T>w?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=x/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pa=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ar=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,p,_,m)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),a=1/hr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Vp)}lookAt(t,e,i){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),hs.crossVectors(i,ii),hs.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),hs.crossVectors(i,ii)),hs.normalize(),eo.crossVectors(ii,hs),s[0]=hs.x,s[4]=eo.x,s[8]=ii.x,s[1]=hs.y,s[5]=eo.y,s[9]=ii.y,s[2]=hs.z,s[6]=eo.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],_=i[6],m=i[10],g=i[14],y=i[3],E=i[7],T=i[11],w=i[15],x=s[0],v=s[4],S=s[8],N=s[12],C=s[1],O=s[5],F=s[9],U=s[13],G=s[2],$=s[6],K=s[10],q=s[14],nt=s[3],Q=s[7],ct=s[11],xt=s[15];return r[0]=a*x+o*C+l*G+c*nt,r[4]=a*v+o*O+l*$+c*Q,r[8]=a*S+o*F+l*K+c*ct,r[12]=a*N+o*U+l*q+c*xt,r[1]=h*x+f*C+u*G+d*nt,r[5]=h*v+f*O+u*$+d*Q,r[9]=h*S+f*F+u*K+d*ct,r[13]=h*N+f*U+u*q+d*xt,r[2]=p*x+_*C+m*G+g*nt,r[6]=p*v+_*O+m*$+g*Q,r[10]=p*S+_*F+m*K+g*ct,r[14]=p*N+_*U+m*q+g*xt,r[3]=y*x+E*C+T*G+w*nt,r[7]=y*v+E*O+T*$+w*Q,r[11]=y*S+E*F+T*K+w*ct,r[15]=y*N+E*U+T*q+w*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*d-c*u,E=o*d-c*f,T=o*u-l*f,w=a*d-c*h,x=a*u-l*h,v=a*f-o*h;return e*(_*y-m*E+g*T)-i*(p*y-m*w+g*x)+s*(p*E-_*w+g*v)-r*(p*T-_*x+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*o-i*a,E=e*l-s*a,T=e*c-r*a,w=i*l-s*o,x=i*c-r*o,v=s*c-r*l,S=h*_-f*p,N=h*m-u*p,C=h*g-d*p,O=f*m-u*_,F=f*g-d*_,U=u*g-d*m,G=y*U-E*F+T*O+w*C-x*N+v*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/G;return t[0]=(o*U-l*F+c*O)*$,t[1]=(s*F-i*U-r*O)*$,t[2]=(_*v-m*x+g*w)*$,t[3]=(u*x-f*v-d*w)*$,t[4]=(l*C-a*U-c*N)*$,t[5]=(e*U-s*C+r*N)*$,t[6]=(m*T-p*v-g*E)*$,t[7]=(h*v-u*T+d*E)*$,t[8]=(a*F-o*C+c*S)*$,t[9]=(i*C-e*F-r*S)*$,t[10]=(p*x-_*T+g*y)*$,t[11]=(f*T-h*x-d*y)*$,t[12]=(o*N-a*O-l*S)*$,t[13]=(e*O-i*N+s*S)*$,t[14]=(_*E-p*w-m*y)*$,t[15]=(h*w-f*E+u*y)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,y=l*c,E=l*h,T=l*f,w=i.x,x=i.y,v=i.z;return s[0]=(1-(_+g))*w,s[1]=(d+T)*w,s[2]=(p-E)*w,s[3]=0,s[4]=(d-T)*x,s[5]=(1-(u+g))*x,s[6]=(m+y)*x,s[7]=0,s[8]=(p+E)*v,s[9]=(m-y)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,f=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,e.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=fi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===fi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===fa)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=fi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===fi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===fa)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},hr=new V,xi=new Qt,Hp=new V(0,0,0),Vp=new V(1,1,1),hs=new V,eo=new V,ii=new V,Du=new Qt,Fu=new In,Oi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Du,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Uu=new V,ur=new In,$i=new Qt,no=new V,ea=new V,Wp=new V,qp=new In,Ou=new V(1,0,0),Bu=new V(0,1,0),zu=new V(0,0,1),ku={type:"added"},Xp={type:"removed"},fr={type:"childadded",child:null},Bc={type:"childremoved",child:null},zc=!0,kc=!0,Ei=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Oi,i=new In,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new ue}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(Bu,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Uu.copy(t).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(Bu,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?no.copy(t):no.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ea,no,this.up):$i.lookAt(no,ea,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),ur.setFromRotationMatrix($i),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),fr.child=t,this.dispatchEvent(fr),fr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=t}};Ei.DEFAULT_UP=new V(0,1,0);var Qi=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=Fp(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hc(a,r,t+1/3),this.g=Hc(a,r,t),this.b=Hc(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let i=Yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return Le.workingToColorSpace(kn.copy(this),t),Math.round(Re(kn.r*255,0,255))*65536+Math.round(Re(kn.g*255,0,255))*256+Math.round(Re(kn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(kn.copy(this),e);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=Yn){Le.workingToColorSpace(kn.copy(this),t);let e=kn.r,i=kn.g,s=kn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Os),yi.s===0&&(yi.h=Os.h),Os.s===0&&(Os.h=yi.h);let i=Nc(yi.h,Os.h,e),s=Nc(yi.s,Os.s,e),r=Nc(yi.l,Os.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new be;be.NAMES=Yf;var di=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new V,Yi=new V,Vc=new V,Zi=new V,dr=new V,pr=new V,Hu=new V,Gc=new V,Wc=new V,qc=new V,Xc=new Xe,$c=new Xe,Yc=new Xe,ma=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),Yi.subVectors(i,e),Vc.subVectors(t,e);let a=Mi.dot(Mi),o=Mi.dot(Yi),l=Mi.dot(Vc),c=Yi.dot(Yi),h=Yi.dot(Vc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xc.setScalar(0),$c.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),Yi.subVectors(t,e),Mi.cross(Yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Mi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,i),pr.subVectors(r,i),Gc.subVectors(t,i);let l=dr.dot(Gc),c=pr.dot(Gc);if(l<=0&&c<=0)return e.copy(i);Wc.subVectors(t,s);let h=dr.dot(Wc),f=pr.dot(Wc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(dr,a);qc.subVectors(t,r);let d=dr.dot(qc),p=pr.dot(qc);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(pr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Hu.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Hu,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(i).addScaledVector(dr,a).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),so.subVectors(this.max,na),mr.subVectors(t.a,na),gr.subVectors(t.b,na),vr.subVectors(t.c,na),!Zc(Yp,mr,gr,vr,so)))return!1;us.subVectors(gr,mr),fs.subVectors(vr,gr),Bs.subVectors(mr,vr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Bs.z,Bs.y,us.z,0,-us.x,fs.z,0,-fs.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Bs.y,Bs.x,0];return Zc(e,mr,gr,vr,so)?(ro.crossVectors(us,fs),e=[ro.x,ro.y,ro.z],Zc(e,mr,gr,vr,so)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new V,new V,new V,new V,new V,new V,new V,new V],Si=new V,io=new Bi,mr=new V,gr=new V,vr=new V,us=new V,fs=new V,Bs=new V,na=new V,so=new V,ro=new V,zs=new V,Yp=[1,0,0,0,1,0,0,0,1];function Zc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zs.fromArray(n,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new V,ao=new Mt,Zp=0,Ce=class extends Ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Op(t,this.array)}};var ga=class extends Ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var va=class extends Ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var De=class extends Ce{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kp=new Bi,ia=new V,Kc=new V,ts=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Kc)),this.expandByPoint(ia.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,ui=new Qt,Jc=new Ei,_r=new V,si=new Bi,sa=new Bi,Pi=new V,oo=new V,lo=new V,an=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?va:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,si.min),lo.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(si.min,sa.min),lo.addVectors(si.max,sa.max),si.expandByPoint(oo),si.expandByPoint(lo)):(si.expandByPoint(sa.min),si.expandByPoint(sa.max))}si.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(t,c),Pi.add(_r)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ce(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new V,l[N]=new V;let h=new V,f=new V,u=new V,d=new Mt,p=new Mt,_=new Mt,m=new V,g=new V;function y(N,C,O){c[N]=c[C]=c[O]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,O),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,O),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(F),o[N].add(m),o[C].add(m),o[O].add(m),l[N].add(g),l[C].add(g),l[O].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,C=E.length;N<C;++N){let O=E[N],F=O.start,U=O.count;for(let G=F,$=Math.min(t.count,F+U);G<$;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let T=new V,w=new V,x=new V,v=new V;function S(N){x.fromBufferAttribute(s,N),v.copy(x);let C=o[N];T.copy(C),T.sub(x.multiplyScalar(x.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),w.crossVectors(v,C);let F=w.dot(l[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,F)}for(let N=0,C=i.count;N<C;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Ce(u,h,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qc=new V,Qp=new V,jp=new ue,bi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qc.subVectors(i,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jp.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},t0=0,ms=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Fr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=Ur,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new V,jc=new V,co=new V,ho=new V,Pr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jc.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),ho.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=ho.dot(this.direction),l=-ho.dot(co),c=ho.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jc).addScaledVector(co,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,E=i.z-a.z,T=Math.abs(l),w=Math.abs(c),x=Math.abs(h),v,S,N,C,O,F,U,G,$,K,q,nt;if(T>=w&&T>=x?(N=l,F=f,$=p,nt=g,l>=0?(v=c,S=h,C=u,O=d,U=_,G=m,K=y,q=E):(v=h,S=c,C=d,O=u,U=m,G=_,K=E,q=y)):w>=x?(N=c,F=u,$=_,nt=y,c>=0?(v=h,S=l,C=d,O=f,U=m,G=p,K=E,q=g):(v=l,S=h,C=f,O=d,U=p,G=m,K=g,q=E)):(N=h,F=d,$=m,nt=E,h>=0?(v=l,S=c,C=f,O=u,U=p,G=_,K=g,q=y):(v=c,S=l,C=u,O=f,U=_,G=p,K=y,q=g)),N===0)return null;let Q=v/N,ct=S/N,xt=1/N,It=C-Q*F,Zt=O-ct*F,rt=U-Q*$,Et=G-ct*$,Ft=K-Q*nt,kt=q-ct*nt,Tt=Ft*Et-kt*rt,Wt=It*kt-Zt*Ft,Ue=rt*Zt-Et*It;if(s){if(Tt<0||Wt<0||Ue<0)return null}else if((Tt<0||Wt<0||Ue<0)&&(Tt>0||Wt>0||Ue>0))return null;let Kt=Tt+Wt+Ue;if(Kt===0)return null;let ce=xt*(Tt*F+Wt*$+Ue*nt);return(Kt>0?ce<0:ce>0)?null:this.at(ce/Kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xo=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new Qt,ks=new Pr,uo=new ts,Gu=new V,fo=new V,po=new V,mo=new V,Wu=new V,qu=new V,Xu=new V,go=new Mt,vo=new Mt,_o=new Mt,th=new Xe,xo=new Xe,$u=new V,yo=new V,Ne=class extends Ei{constructor(t=new an,e=new Xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(th.fromBufferAttribute(a[c],e),o?xo.addScaledVector(th,f):xo.addScaledVector(th.sub(i),f))}i.add(xo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(uo.containsPoint(ks.origin)===!1&&(ks.intersectSphere(uo,Gu)===null||ks.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Vu),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=y,w=E;T<w;T+=3){let x=o.getX(T),v=o.getX(T+1),S=o.getX(T+2);s=Mo(this,g,t,i,c,h,f,x,v,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=o.getX(m),E=o.getX(m+1),T=o.getX(m+2);s=Mo(this,a,t,i,c,h,f,y,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=y,w=E;T<w;T+=3){let x=T,v=T+1,S=T+2;s=Mo(this,g,t,i,c,h,f,x,v,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=m,E=m+1,T=m+2;s=Mo(this,a,t,i,c,h,f,y,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function e0(n,t,e,i,s,r,a,o){let l;if(t.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===bs,o),l===null)return null;yo.copy(o),yo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yo);return c<e.near||c>e.far?null:{distance:c,point:yo.clone(),object:n}}function Mo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,fo),n.getVertexAttribute("position",l,po),n.getVertexAttribute("position",c,mo);let h=e0(n,t,e,i,fo,po,mo,$u);if(h){let f=new V;ma.getBarycoord($u,fo,po,mo,f),s&&(n.getVertexAttribute("uv",o,go),n.getVertexAttribute("uv",l,vo),n.getVertexAttribute("uv",c,_o),h.uv=new Mt().addScaledVector(go,f.x).addScaledVector(vo,f.y).addScaledVector(_o,f.z)),r&&(n.getVertexAttribute("uv1",o,go),n.getVertexAttribute("uv1",l,vo),n.getVertexAttribute("uv1",c,_o),h.uv1=new Mt().addScaledVector(go,f.x).addScaledVector(vo,f.y).addScaledVector(_o,f.z)),a&&(n.getVertexAttribute("normal",o,Wu),n.getVertexAttribute("normal",l,qu),n.getVertexAttribute("normal",c,Xu),h.normal=new V().addScaledVector(Wu,f.x).addScaledVector(qu,f.y).addScaledVector(Xu,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};ma.getNormal(fo,po,mo,u.normal),h.face=u,h.barycoord=f}return h}var gs=class extends Zn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=qe,h=qe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _a=class extends Ce{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Qt,Yu=new Qt,So=[],Zu=new Bi,n0=new Qt,ra=new Ne,aa=new ts,es=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),Zu.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),aa.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Yu.multiplyMatrices(i,xr),ra.matrixWorld=Yu,ra.raycast(t,So);for(let a=0,o=So.length;a<o;a++){let l=So[a];l.instanceId=r,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(s*this.count),s,this.count,_l,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new ts,i0=new Mt(.5,.5),bo=new V,Gs=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],E=r[13],T=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-y).normalize(),s[1].setComponents(c+a,d+h,g+p,w+y).normalize(),s[2].setComponents(c+o,d+f,g+_,w+E).normalize(),s[3].setComponents(c-o,d-f,g-_,w-E).normalize(),i)s[4].setComponents(l,u,m,T).normalize(),s[5].setComponents(c-l,d-u,g-m,w-T).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-T).normalize(),e===fi)s[5].setComponents(c+l,d+u,g+m,w+T).normalize();else if(e===fa)s[5].setComponents(l,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=i0.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new Qt,$o=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gs),i[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Yo=class extends ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ju=new Qt,lh=new Pr,Eo=new ts,To=new V,Ws=class extends Ei{constructor(t=new an,e=new Yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;Ju.copy(s).invert(),lh.copy(t.ray).applyMatrix4(Ju);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let m=c.getX(p);To.fromBufferAttribute(f,m),Qu(To,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)To.fromBufferAttribute(f,p),Qu(To,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qu(n,t,e,i,s,r,a){let o=lh.distanceSqToPoint(n);if(o<e){let l=new V;lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends Zn{constructor(t=[],e=ns,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ya=class extends Zn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends Zn{constructor(t,e,i=Jn,s,r,a,o=qe,l=qe,c,h=Fi,f=1){if(h!==Fi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ma=class extends ri{constructor(t,e=Jn,i=ns,s,r,a=qe,o=qe,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sa=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ir=class n extends an{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function p(_,m,g,y,E,T,w,x,v,S,N){let C=T/v,O=w/S,F=T/2,U=w/2,G=x/2,$=v+1,K=S+1,q=0,nt=0,Q=new V;for(let ct=0;ct<K;ct++){let xt=ct*O-U;for(let It=0;It<$;It++){let Zt=It*C-F;Q[_]=Zt*y,Q[m]=xt*E,Q[g]=G,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[g]=x>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(It/v),f.push(1-ct/S),q+=1}}for(let ct=0;ct<S;ct++)for(let xt=0;xt<v;xt++){let It=u+xt+$*ct,Zt=u+xt+$*(ct+1),rt=u+(xt+1)+$*(ct+1),Et=u+(xt+1)+$*ct;l.push(It,Zt,Et),l.push(Zt,rt,Et),nt+=6}o.addGroup(d,nt,N),d+=nt,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ba=class n extends an{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],o=new V,l=new Qt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends ai{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends Lr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ju=new V,tf=new V,eh=new Vh,nh=new Vh,ih=new Vh,vs=class extends ai{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(tf.subVectors(s[0],s[1]).add(s[0]),c=tf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ju),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),eh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,m),nh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,m),ih.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),nh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ih.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(eh.calc(l),nh.calc(l),ih.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ef(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function s0(n,t){let e=1-n;return e*e*t}function r0(n,t){return 2*(1-n)*n*t}function a0(n,t){return n*n*t}function la(n,t,e,i){return s0(n,t)+r0(n,e)+a0(n,i)}function o0(n,t){let e=1-n;return e*e*e*t}function l0(n,t){let e=1-n;return 3*e*e*n*t}function c0(n,t){return 3*(1-n)*n*n*t}function h0(n,t){return n*n*n*t}function ca(n,t,e,i,s){return o0(n,t)+l0(n,e)+c0(n,i)+h0(n,s)}var Ea=class extends ai{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends ai{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ca(t,s.x,r.x,a.x,o.x),ca(t,s.y,r.y,a.y,o.y),ca(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends ai{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends ai{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends ai{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends ai{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(la(t,s.x,r.x,a.x),la(t,s.y,r.y,a.y),la(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(ef(o,l.x,c.x,h.x,f.x),ef(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},ch=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:vs,CubicBezierCurve:Ea,CubicBezierCurve3:Ko,EllipseCurve:Lr,LineCurve:Ta,LineCurve3:Jo,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Qo,SplineCurve:Aa}),jo=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ch[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ta(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new wa(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ea(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Lr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hn=class extends qs{constructor(t){super(t),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new qs().fromJSON(s))}return this}};function u0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Zf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=g0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ra(r,a,e,o,l,c,0),a}function Zf(n,t,e,i,s){let r;if(s===A0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=nf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=nf(a/i|0,n[a],n[a+1],r);return r&&Nr(r,r.next)&&(Pa(r),r=r.next),r}function Xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Nr(e,e.next)||rn(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ra(n,t,e,i,s,r,a){if(!n)return;!a&&r&&M0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?d0(n,i,s,r):f0(n)){t.push(l.i,n.i,c.i),Pa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=p0(Xs(n),t),Ra(n,t,e,i,s,r,2)):a===2&&m0(n,t,e,i,s,r):Ra(Xs(n),t,e,i,s,r,1);break}}}function f0(n){let t=n.prev,e=n,i=n.next;if(rn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&oa(s,o,r,l,a,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function d0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(rn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),_=Math.max(o,l,c),m=Math.max(h,f,u),g=hh(d,p,t,e,i),y=hh(_,m,t,e,i),E=n.prevZ,T=n.nextZ;for(;E&&E.z>=g&&T&&T.z<=y;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&oa(o,h,l,f,c,u,E.x,E.y)&&rn(E.prev,E,E.next)>=0||(E=E.prevZ,T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&oa(o,h,l,f,c,u,T.x,T.y)&&rn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&oa(o,h,l,f,c,u,E.x,E.y)&&rn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;T&&T.z<=y;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&oa(o,h,l,f,c,u,T.x,T.y)&&rn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function p0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Nr(i,s)&&Jf(i,e,e.next,s)&&Ca(i,s)&&Ca(s,i)&&(t.push(i.i,e.i,s.i),Pa(e),Pa(e.next),e=n=s),e=e.next}while(e!==n);return Xs(e)}function m0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&E0(a,o)){let l=Qf(a,o);a=Xs(a,a.next),l=Xs(l,l.next),Ra(a,t,e,i,s,r,0),Ra(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function g0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Zf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(b0(c))}s.sort(v0);for(let r=0;r<s.length;r++)e=_0(s[r],e);return e}function v0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function _0(n,t){let e=x0(n,t);if(!e)return t;let i=Qf(e,n);return Xs(i,i.next),Xs(e,e.next)}function x0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Nr(n,e))return e;do{if(Nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Kf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Ca(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&y0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function y0(n,t){return rn(n.prev,n,t.prev)<0&&rn(t.next,n,n.next)<0}function M0(n,t,e,i){let s=n;do s.z===0&&(s.z=hh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,S0(s)}function S0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function hh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function b0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Kf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function oa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Kf(n,t,e,i,s,r,a,o)}function E0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!T0(n,t)&&(Ca(n,t)&&Ca(t,n)&&w0(n,t)&&(rn(n.prev,n,t.prev)||rn(n,t.prev,t))||Nr(n,t)&&rn(n.prev,n,n.next)>0&&rn(t.prev,t,t.next)>0)}function rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Nr(n,t){return n.x===t.x&&n.y===t.y}function Jf(n,t,e,i){let s=Ao(rn(n,t,e)),r=Ao(rn(n,t,i)),a=Ao(rn(e,i,n)),o=Ao(rn(e,i,t));return!!(s!==r&&a!==o||s===0&&wo(n,e,t)||r===0&&wo(n,i,t)||a===0&&wo(e,n,i)||o===0&&wo(e,t,i))}function wo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ao(n){return n>0?1:n<0?-1:0}function T0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ca(n,t){return rn(n.prev,n,n.next)<0?rn(n,t,n.next)>=0&&rn(n,n.prev,t)>=0:rn(n,t,n.prev)<0||rn(n,n.next,t)<0}function w0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qf(n,t){let e=uh(n.i,n.x,n.y),i=uh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function nf(n,t,e,i){let s=uh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var fh=class{static triangulate(t,e,i=2){return u0(t,e,i)}},Di=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];sf(t),rf(i,t);let a=t.length;e.forEach(sf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,rf(i,e[l]);let o=fh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function rf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _s=class n extends an{constructor(t=new Hn([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:R0,E,T=!1,w,x,v,S;if(g){E=g.getSpacedPoints(h),T=!0,u=!1;let ot=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ot),x=new V,v=new V,S=new V}u||(m=0,d=0,p=0,_=0);let N=o.extractPoints(c),C=N.shape,O=N.holes;!Di.isClockWise(C)&&(C=C.reverse());for(let ot=0,pt=O.length;ot<pt;ot++){let mt=O[ot];Di.isClockWise(mt)&&(O[ot]=mt.reverse())}function U(ot){let mt=10000000000000001e-36,Nt=ot[0];for(let St=1;St<=ot.length;St++){let ne=St%ot.length,Vt=ot[ne],_e=Vt.x-Nt.x,xe=Vt.y-Nt.y,ye=_e*_e+xe*xe,P=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Ut=mt*P*P;if(ye<=Ut){ot.splice(ne,1),St--;continue}Nt=Vt}}U(C),O.forEach(U);let G=O.length,$=C;for(let ot=0;ot<G;ot++){let pt=O[ot];C=C.concat(pt)}function K(ot,pt,mt){return pt||oe("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(pt,mt)}let q=C.length;function nt(ot,pt,mt){let Nt,St,ne,Vt=ot.x-pt.x,_e=ot.y-pt.y,xe=mt.x-ot.x,ye=mt.y-ot.y,P=Vt*Vt+_e*_e,Ut=Vt*ye-_e*xe;if(Math.abs(Ut)>Number.EPSILON){let Ct=Math.sqrt(P),At=Math.sqrt(xe*xe+ye*ye),st=pt.x-_e/Ct,Gt=pt.y+Vt/Ct,zt=mt.x-ye/At,Ot=mt.y+xe/At,R=((zt-st)*ye-(Ot-Gt)*xe)/(Vt*ye-_e*xe);Nt=st+Vt*R-ot.x,St=Gt+_e*R-ot.y;let M=Nt*Nt+St*St;if(M<=2)return new Mt(Nt,St);ne=Math.sqrt(M/2)}else{let Ct=!1;Vt>Number.EPSILON?xe>Number.EPSILON&&(Ct=!0):Vt<-Number.EPSILON?xe<-Number.EPSILON&&(Ct=!0):Math.sign(_e)===Math.sign(ye)&&(Ct=!0),Ct?(Nt=-_e,St=Vt,ne=Math.sqrt(P)):(Nt=Vt,St=_e,ne=Math.sqrt(P/2))}return new Mt(Nt/ne,St/ne)}let Q=[];for(let ot=0,pt=$.length,mt=pt-1,Nt=ot+1;ot<pt;ot++,mt++,Nt++)mt===pt&&(mt=0),Nt===pt&&(Nt=0),Q[ot]=nt($[ot],$[mt],$[Nt]);let ct=[],xt,It=Q.concat();for(let ot=0,pt=G;ot<pt;ot++){let mt=O[ot];xt=[];for(let Nt=0,St=mt.length,ne=St-1,Vt=Nt+1;Nt<St;Nt++,ne++,Vt++)ne===St&&(ne=0),Vt===St&&(Vt=0),xt[Nt]=nt(mt[Nt],mt[ne],mt[Vt]);ct.push(xt),It=It.concat(xt)}let Zt;if(m===0)Zt=Di.triangulateShape($,O);else{let ot=[],pt=[];for(let mt=0;mt<m;mt++){let Nt=mt/m,St=d*Math.cos(Nt*Math.PI/2),ne=p*Math.sin(Nt*Math.PI/2)+_;for(let Vt=0,_e=$.length;Vt<_e;Vt++){let xe=K($[Vt],Q[Vt],ne);Wt(xe.x,xe.y,-St),Nt===0&&ot.push(xe)}for(let Vt=0,_e=G;Vt<_e;Vt++){let xe=O[Vt];xt=ct[Vt];let ye=[];for(let P=0,Ut=xe.length;P<Ut;P++){let Ct=K(xe[P],xt[P],ne);Wt(Ct.x,Ct.y,-St),Nt===0&&ye.push(Ct)}Nt===0&&pt.push(ye)}}Zt=Di.triangulateShape(ot,pt)}let rt=Zt.length,Et=p+_;for(let ot=0;ot<q;ot++){let pt=u?K(C[ot],It[ot],Et):C[ot];T?(v.copy(w.normals[0]).multiplyScalar(pt.x),x.copy(w.binormals[0]).multiplyScalar(pt.y),S.copy(E[0]).add(v).add(x),Wt(S.x,S.y,S.z)):Wt(pt.x,pt.y,0)}for(let ot=1;ot<=h;ot++)for(let pt=0;pt<q;pt++){let mt=u?K(C[pt],It[pt],Et):C[pt];T?(v.copy(w.normals[ot]).multiplyScalar(mt.x),x.copy(w.binormals[ot]).multiplyScalar(mt.y),S.copy(E[ot]).add(v).add(x),Wt(S.x,S.y,S.z)):Wt(mt.x,mt.y,f/h*ot)}for(let ot=m-1;ot>=0;ot--){let pt=ot/m,mt=d*Math.cos(pt*Math.PI/2),Nt=p*Math.sin(pt*Math.PI/2)+_;for(let St=0,ne=$.length;St<ne;St++){let Vt=K($[St],Q[St],Nt);Wt(Vt.x,Vt.y,f+mt)}for(let St=0,ne=O.length;St<ne;St++){let Vt=O[St];xt=ct[St];for(let _e=0,xe=Vt.length;_e<xe;_e++){let ye=K(Vt[_e],xt[_e],Nt);T?Wt(ye.x,ye.y+E[h-1].y,E[h-1].x+mt):Wt(ye.x,ye.y,f+mt)}}}Ft(),kt();function Ft(){let ot=s.length/3;if(u){let pt=0,mt=q*pt;for(let Nt=0;Nt<rt;Nt++){let St=Zt[Nt];Ue(St[2]+mt,St[1]+mt,St[0]+mt)}pt=h+m*2,mt=q*pt;for(let Nt=0;Nt<rt;Nt++){let St=Zt[Nt];Ue(St[0]+mt,St[1]+mt,St[2]+mt)}}else{for(let pt=0;pt<rt;pt++){let mt=Zt[pt];Ue(mt[2],mt[1],mt[0])}for(let pt=0;pt<rt;pt++){let mt=Zt[pt];Ue(mt[0]+q*h,mt[1]+q*h,mt[2]+q*h)}}i.addGroup(ot,s.length/3-ot,0)}function kt(){let ot=s.length/3,pt=0;Tt($,pt),pt+=$.length;for(let mt=0,Nt=O.length;mt<Nt;mt++){let St=O[mt];Tt(St,pt),pt+=St.length}i.addGroup(ot,s.length/3-ot,1)}function Tt(ot,pt){let mt=ot.length;for(;--mt>=0;){let Nt=mt,St=mt-1;St<0&&(St=ot.length-1);for(let ne=0,Vt=h+m*2;ne<Vt;ne++){let _e=q*ne,xe=q*(ne+1),ye=pt+Nt+_e,P=pt+St+_e,Ut=pt+St+xe,Ct=pt+Nt+xe;Kt(ye,P,Ut,Ct)}}}function Wt(ot,pt,mt){l.push(ot),l.push(pt),l.push(mt)}function Ue(ot,pt,mt){ce(ot),ce(pt),ce(mt);let Nt=s.length/3,St=y.generateTopUV(i,s,Nt-3,Nt-2,Nt-1);re(St[0]),re(St[1]),re(St[2])}function Kt(ot,pt,mt,Nt){ce(ot),ce(pt),ce(Nt),ce(pt),ce(mt),ce(Nt);let St=s.length/3,ne=y.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);re(ne[0]),re(ne[1]),re(ne[3]),re(ne[1]),re(ne[2]),re(ne[3])}function ce(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function re(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return C0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ch[s.type]().fromJSON(s)),new n(i,t.options)}},R0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,a),new Mt(o,l),new Mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-f),new Mt(u,1-p),new Mt(_,1-g)]:[new Mt(o,1-l),new Mt(h,1-f),new Mt(d,1-p),new Mt(m,1-g)]}};function C0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kn=class n extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let E=0;E<c;E++){let T=E*f-r;p.push(T,-y,0),_.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+c*g,T=y+c*(g+1),w=y+1+c*(g+1),x=y+1+c*g;d.push(E,T,x),d.push(T,w,x)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ia=class n extends an{constructor(t=new Hn([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Di.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Di.isClockWise(y)===!0&&(p[m]=y.reverse())}let _=Di.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],E=y[0]+f,T=y[1]+f,w=y[2]+f;i.push(E,T,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return P0(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function P0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var $s=class n extends an{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new V,u=new V,d=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let y=[],E=g/i,T=a+E*o,w=t*Math.cos(T),x=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let N=S/e,C=s+N*r;f.x=-x*Math.cos(C),f.y=w,f.z=x*Math.sin(C),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(N+v,1-E),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let E=h[g][y+1],T=h[g][y],w=h[g+1][y],x=h[g+1][y+1];(g!==0||a>0)&&d.push(E,T,x),(g!==i-1||l<Math.PI)&&d.push(T,w,x)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var La=class n extends an{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new V,d=new V,p=new V;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,T=(s+1)*_+m;l.push(g,y,T),l.push(y,E,T)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(af(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(af(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Gn(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function af(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function I0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var jf={clone:Qs,merge:Gn},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var el=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ro(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=t,o=2*e-i;break;case oh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=t,l=2*i-e;break;case oh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,E=(-1-d)*m+(1.5+d)*_+.5*p,T=d*m-d*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+y*a[c+w]+E*a[l+w]+T*a[f+w];return r}},sl=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},rl=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends xs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*u+p*2,y=f[g],E=f[g+1],T=t*u+p*2,w=h[T],x=h[T+1],v=F0(i,e,y,w,s);r[p]=td(v,_,E,x,m)}return r}};function td(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function D0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function F0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=td(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=D0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ro(t.settings)&&(i.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case Vo:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ro(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ro(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Vo;var ys=class extends oi{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ha;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};ol.prototype.ValueTypeName="color";var ll=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};ll.prototype.ValueTypeName="number";var cl=class extends xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},Na=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends oi{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ha;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new ul,fl=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=new V,Po=new In,Ii=new V,Da=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Co,Po,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Co,Po,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new V,cf=new Mt,hf=new Mt,gn=class extends Da{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pi=class extends Da{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Mr=-90,Sr=1,Ss=class extends Ei{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new gn(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new gn(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new gn(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new gn(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new gn(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dl=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",U0=new RegExp("["+Wh+"]","g"),qh="[^"+Wh+"]",O0="[^"+Wh.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",qh),z0=/(WCOD+)?/.source.replace("WCOD",O0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),V0=new RegExp("^"+B0+z0+k0+H0+"$"),G0=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],dh=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(i)||Io.includes(e.objectIndex)||Io.includes(s)||Io.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=dh;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var uf=new Qt,Fa=class{constructor(t,e,i=0,s=1/0){this.ray=new Pr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(t,e=!0,i=[]){return ph(t,this,i,e),i.sort(ff),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ph(t[s],this,i,e);return i.sort(ff),i}};function ff(n,t){return n.distance-t.distance}function ph(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ph(r[a],t,e,!0)}}var mh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Xh(n,t,e,i){let s=W0(i);switch(e){case Dh:return n*t;case _l:return n*t/s.components*s.byteLength;case xl:return n*t/s.components*s.byteLength;case ws:return n*t*2/s.components*s.byteLength;case yl:return n*t*2/s.components*s.byteLength;case Fh:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case Ml:return n*t*4/s.components*s.byteLength;case za:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:case Tl:return Math.max(n,16)*Math.max(t,8)/4;case Sl:case El:return Math.max(n,8)*Math.max(t,8)/2;case wl:case Al:case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Ga:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xl:case $l:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wa:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W0(n){switch(n){case wn:case Ph:return{byteLength:1,components:1};case Or:case Ih:case dn:return{byteLength:2,components:1};case gl:case vl:return{byteLength:2,components:4};case Jn:case ml:case Vn:return{byteLength:4,components:1};case Lh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function X0(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,am=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,qm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ng=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,t1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,e1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,o1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,u1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,d1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Te={alphahash_fragment:$0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:K0,alphatest_fragment:J0,alphatest_pars_fragment:Q0,aomap_fragment:j0,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,defaultnormal_vertex:vm,displacementmap_pars_vertex:_m,displacementmap_vertex:xm,emissivemap_fragment:ym,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:Em,envmap_common_pars_fragment:Tm,envmap_pars_fragment:wm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Lm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Um,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Wm,lights_fragment_begin:qm,lights_fragment_maps:Xm,lights_fragment_end:$m,lightprobes_pars_fragment:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Qm,map_fragment:jm,map_pars_fragment:tg,map_particle_fragment:eg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:ag,morphnormal_vertex:og,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:bg,dithering_fragment:Eg,dithering_pars_fragment:Tg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Pg,shadowmask_pars_fragment:Ig,skinbase_vertex:Lg,skinning_pars_vertex:Ng,skinning_vertex:Dg,skinnormal_vertex:Fg,specularmap_fragment:Ug,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:zg,transmission_fragment:kg,transmission_pars_fragment:Hg,uv_pars_fragment:Vg,uv_pars_vertex:Gg,uv_vertex:Wg,worldpos_vertex:qg,background_vert:Xg,background_frag:$g,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:Kg,cube_frag:Jg,depth_vert:Qg,depth_frag:jg,distance_vert:t1,distance_frag:e1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:s1,linedashed_frag:r1,meshbasic_vert:a1,meshbasic_frag:o1,meshlambert_vert:l1,meshlambert_frag:c1,meshmatcap_vert:h1,meshmatcap_frag:u1,meshnormal_vert:f1,meshnormal_frag:d1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:v1,meshtoon_vert:_1,meshtoon_frag:x1,points_vert:y1,points_frag:M1,shadow_vert:S1,shadow_frag:b1,sprite_vert:E1,sprite_frag:T1},js=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ir(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Ys});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=vn),new Ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new Ne(new Ir(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ns||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(n,t,e){return new js(n,{minFilter:mi,generateMipmaps:t,type:dn,colorSpace:Vs,depthBuffer:e})}function kr(n,t,e){return new Ke({name:n,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:Ln,blending:Ys,depthTest:!1,depthWrite:!1})}function nd(n){return kr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function id(n){return kr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w1=256,sd=256,A1=512,Zh=class{constructor(t){this._cubeMapGenerator=new ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ql(6/r),16),w1),o=Math.min(2*a,sd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nc(a,!1,!1),i.texture.minFilter=vn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=R1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ns||t.mapping===Ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ql(s),sd),A1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function R1(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Bt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Gi={basic:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Gn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Gn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new be(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Gn([Bt.points,Bt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Gn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Gn([Bt.common,Bt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Gn([Bt.sprite,Bt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Gn([Bt.common,Bt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Gn([Bt.lights,Bt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Gi.physical={uniforms:Gn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var jl={r:0,b:0,g:0},C1=new Qt,Ed=new ue;Ed.set(-1,0,0,0,1,0,0,0,1);function P1(n,t,e,i,s,r){let a=new be(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(w){let x=w.isScene===!0?w.background:null;if(x&&x.isTexture){let v=x.mapping;(v===ns||v===Ts||v===Oa||v===Ba)&&w.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=m(w):x=t.get(x)}return x}function m(w){let x=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==x||v.version!==x.pmremVersion||v.blurriness!==S){let N=x.image;if(!(N&&(x.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Zh(n)),v.renderTarget=p.fromTexture(x,S,v.renderTarget),v.texture!==x&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),x.addEventListener("dispose",v.onTextureDispose),v.texture=x),v.version=x.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let x=!1,v=_(w);v===null?E(a,o):v&&v.isColor&&(E(v,1),x=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,x){let v=_(x);v&&v.isCubeTexture?(c===void 0&&(c=new Ne(new Ir(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Qs(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=Le.getTransfer(v.colorSpace)!==ke,(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ne(new Kn(2,2),new Ke({name:"BackgroundMaterial",uniforms:Qs(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Le.getTransfer(v.colorSpace)!==ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,x){w.getRGB(jl,Gh(n)),e.buffers.color.setClear(jl.r,jl.g,jl.b,x,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),o=x,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:g,addToRenderList:y,dispose:T}}function I1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,F,U,G,$){let K=!1,q=f(O,G,U,F);r!==q&&(r=q,c(r.object)),K=d(O,G,U,$),K&&p(O,G,U,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,T(O,F,U,G),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function f(O,F,U,G){let $=G.wireframe===!0,K=i[F.id];K===void 0&&(K={},i[F.id]=K);let q=O.isInstancedMesh===!0?O.id:0,nt=K[q];nt===void 0&&(nt={},K[q]=nt);let Q=nt[U.id];Q===void 0&&(Q={},nt[U.id]=Q);let ct=Q[$];return ct===void 0&&(ct=u(l()),Q[$]=ct),ct}function u(O){let F=[],U=[],G=[];for(let $=0;$<e;$++)F[$]=0,U[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:G,object:O,attributes:{},index:null}}function d(O,F,U,G){let $=r.attributes,K=F.attributes,q=0,nt=U.getAttributes();for(let Q in nt)if(nt[Q].location>=0){let xt=$[Q],It=K[Q];if(It===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(It=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(It=O.instanceColor)),xt===void 0||xt.attribute!==It||It&&xt.data!==It.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function p(O,F,U,G){let $={},K=F.attributes,q=0,nt=U.getAttributes();for(let Q in nt)if(nt[Q].location>=0){let xt=K[Q];xt===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(xt=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(xt=O.instanceColor));let It={};It.attribute=xt,xt&&xt.data&&(It.data=xt.data),$[Q]=It,q++}r.attributes=$,r.attributesNum=q,r.index=G}function _(){let O=r.newAttributes;for(let F=0,U=O.length;F<U;F++)O[F]=0}function m(O){g(O,0)}function g(O,F){let U=r.newAttributes,G=r.enabledAttributes,$=r.attributeDivisors;U[O]=1,G[O]===0&&(n.enableVertexAttribArray(O),G[O]=1),$[O]!==F&&(n.vertexAttribDivisor(O,F),$[O]=F)}function y(){let O=r.newAttributes,F=r.enabledAttributes;for(let U=0,G=F.length;U<G;U++)F[U]!==O[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function E(O,F,U,G,$,K,q){q===!0?n.vertexAttribIPointer(O,F,U,$,K):n.vertexAttribPointer(O,F,U,G,$,K)}function T(O,F,U,G){_();let $=G.attributes,K=U.getAttributes(),q=F.defaultAttributeValues;for(let nt in K){let Q=K[nt];if(Q.location>=0){let ct=$[nt];if(ct===void 0&&(nt==="instanceMatrix"&&O.instanceMatrix&&(ct=O.instanceMatrix),nt==="instanceColor"&&O.instanceColor&&(ct=O.instanceColor)),ct!==void 0){let xt=ct.normalized,It=ct.itemSize,Zt=t.get(ct);if(Zt===void 0)continue;let rt=Zt.buffer,Et=Zt.type,Ft=Zt.bytesPerElement,kt=Et===n.INT||Et===n.UNSIGNED_INT||ct.gpuType===ml;if(ct.isInterleavedBufferAttribute){let Tt=ct.data,Wt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ue=ct.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Kt=0;Kt<Q.locationSize;Kt++)g(Q.location+Kt,Tt.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Kt=0;Kt<Q.locationSize;Kt++)m(Q.location+Kt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Kt=0;Kt<Q.locationSize;Kt++)E(Q.location+Kt,It/Q.locationSize,Et,xt,Wt*Ft,(Ue+It/Q.locationSize*Kt)*Ft,kt)}else{if(ct.isInstancedBufferAttribute){for(let Tt=0;Tt<Q.locationSize;Tt++)g(Q.location+Tt,ct.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Tt=0;Tt<Q.locationSize;Tt++)m(Q.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Tt=0;Tt<Q.locationSize;Tt++)E(Q.location+Tt,It/Q.locationSize,Et,xt,It*Ft,It/Q.locationSize*Tt*Ft,kt)}}else if(q!==void 0){let xt=q[nt];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(Q.location,xt);break;case 3:n.vertexAttrib3fv(Q.location,xt);break;case 4:n.vertexAttrib4fv(Q.location,xt);break;default:n.vertexAttrib1fv(Q.location,xt)}}}}y()}function w(){N();for(let O in i){let F=i[O];for(let U in F){let G=F[U];for(let $ in G){let K=G[$];for(let q in K)h(K[q].object),delete K[q];delete G[$]}}delete i[O]}}function x(O){if(i[O.id]===void 0)return;let F=i[O.id];for(let U in F){let G=F[U];for(let $ in G){let K=G[$];for(let q in K)h(K[q].object),delete K[q];delete G[$]}}delete i[O.id]}function v(O){for(let F in i){let U=i[F];for(let G in U){let $=U[G];if($[O.id]===void 0)continue;let K=$[O.id];for(let q in K)h(K[q].object),delete K[q];delete $[O.id]}}}function S(O){for(let F in i){let U=i[F],G=O.isInstancedMesh===!0?O.id:0,$=U[G];if($!==void 0){for(let K in $){let q=$[K];for(let nt in q)h(q[nt].object),delete q[nt];delete $[K]}delete U[G],Object.keys(U).length===0&&delete i[F]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function L1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function N1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Qn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==wn&&v!==Vn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:T,maxSamples:w,samples:x}}function D1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new bi,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,E=y*4,T=g.clippingState||null;l.value=T,T=h(p,u,E,d);for(let w=0;w!==E;++w)T[w]=e[w];g.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,T=d;E!==_;++E,T+=4)a.copy(f[E]).applyMatrix4(y,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var rd=256,F1=3,U1=20,Td=256,wd=16,O1=3,B1=new V,z1=new be,ic=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=B1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(z1));let m=new Ss(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,Ql(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Ts?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nc(t,!1,!1),i=Math.log2(t)-F1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k1(),this._integrationMaterial=H1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-O1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function k1(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H1(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function V1(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function G1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Oa||d===Ba)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new js(p.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Oa||d===Ba,_=d===ns||d===Ts;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new ic(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new ic(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Oa?u.mapping=ns:d===Ba&&(u.mapping=Ts),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function W1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ni("WebGLRenderer: "+i+" extension not supported."),s}}}function q1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,E=m.count>=65535?va:ga,T=new E(Math.ceil(y/3)*6,1),w=T.array;if(_!==null){let v=_.array;g=_.version;for(let S=0,N=0;S<y;S+=3){let C=v[S+0],O=v[S+1],F=v[S+2];w[N++]=C,w[N++]=O,w[N++]=O,w[N++]=F,w[N++]=F,w[N++]=C}}else{g=m.version;for(let v=0,S=0;v<y;v+=3){let N=v+0,C=v+1,O=v+2;w[S++]=N,w[S++]=C,w[S++]=C,w[S++]=O,w[S++]=O,w[S++]=N}}T.version=g;let x=r.get(p);x&&t.remove(x),r.set(p,T)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function X1(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Y1(n,t,e){let i=new WeakMap,s=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let N=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let T=o.attributes.position.count*E,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let x=new Float32Array(T*w*4*f),v=new pa(x,T,w,f);v.type=Vn,v.needsUpdate=!0;let S=E*4;for(let C=0;C<f;C++){let O=m[C],F=g[C],U=y[C],G=T*w*4*C;for(let $=0;$<O.count;$++){let K=$*S;d===!0&&(s.fromBufferAttribute(O,$),x[G+K+0]=s.x,x[G+K+1]=s.y,x[G+K+2]=s.z,x[G+K+3]=0),p===!0&&(s.fromBufferAttribute(F,$),x[G+K+4]=s.x,x[G+K+5]=s.y,x[G+K+6]=s.z,x[G+K+7]=0),_===!0&&(s.fromBufferAttribute(U,$),x[G+K+8]=s.x,x[G+K+9]=s.y,x[G+K+10]=s.z,x[G+K+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Mt(T,w)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Z1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var K1={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function J1(n,t,e,i,s,r){let a=new cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,f),d=new pi(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,E=[],T=!1,w=performance.now();this.setSize=function(x,v){a.setSize(x,v),o!==null&&o.setSize(x,v),l!==null&&l.setSize(x,v);for(let S=0;S<E.length;S++){let N=E[S];N.setSize&&N.setSize(x,v)}},this.setEffects=function(x){E=x,T=E.length>0&&E[0].isRenderPass===!0;let v=a.width,S=a.height;E.length>0&&o===null&&(o=new cn(v,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(v,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new ri(v,S),r===!0&&(c.format=Hi,c.type=Js)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<E.length;C++){let O=E[C];O.setSize&&O.setSize(v,S),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(x,v){if(m||x.toneMapping===ki&&E.length===0)return!1;if(y=v,v!==null){let S=v.width,N=v.height;(a.width!==S||a.height!==N)&&this.setSize(S,N)}return T===!1&&x.setRenderTarget(a),g=x.toneMapping,x.toneMapping=ki,!0},this.hasRenderPass=function(){return T},this.end=function(x){x.toneMapping=g,m=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let N=a,C=o;for(let O=0;O<E.length;O++){let F=E[O];F.enabled!==!1&&(F.render(x,C,N,S),F.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(p!==x.outputColorSpace||_!==x.toneMapping){p=x.outputColorSpace,_=x.toneMapping,f.defines={},Le.getTransfer(p)===ke&&(f.defines.SRGB_TRANSFER="");let O=K1[_];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,x.setRenderTarget(y),x.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ad=new Zn,Rd=new ri(1,1),Cd=new Ma(1),Pd=new pa,Id=new Ar,Ld=new xa,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function Hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rc(n,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;hd.set(i),n.uniformMatrix2fv(this.addr,!1,hd),xn(e,i)}}function iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;cd.set(i),n.uniformMatrix3fv(this.addr,!1,cd),xn(e,i)}}function sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;ld.set(i),n.uniformMatrix4fv(this.addr,!1,ld),xn(e,i)}}function rv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function ac(n){return n.version===0&&(n.compareFunction=zh,n.needsUpdate=!0),n}function dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ac(Rd):r=Ad,e.setTexture2D(t||r,s)}function pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Id,s)}function mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ac(Cd):r=Ld,e.setTextureCube(t||r,s)}function gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pd,s)}function vv(n){switch(n){case 5126:return Q1;case 35664:return j1;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function _v(n,t){n.uniform1fv(this.addr,t)}function xv(n,t){let e=Hr(t,this.size,2);n.uniform2fv(this.addr,e)}function yv(n,t){let e=Hr(t,this.size,3);n.uniform3fv(this.addr,e)}function Mv(n,t){let e=Hr(t,this.size,4);n.uniform4fv(this.addr,e)}function Sv(n,t){let e=Hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bv(n,t){let e=Hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ev(n,t){let e=Hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tv(n,t){n.uniform1iv(this.addr,t)}function wv(n,t){n.uniform2iv(this.addr,t)}function Av(n,t){n.uniform3iv(this.addr,t)}function Rv(n,t){n.uniform4iv(this.addr,t)}function Cv(n,t){n.uniform1uiv(this.addr,t)}function Pv(n,t){n.uniform2uiv(this.addr,t)}function Iv(n,t){n.uniform3uiv(this.addr,t)}function Lv(n,t){n.uniform4uiv(this.addr,t)}function Nv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ac(Rd):a=Ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function Fv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ac(Cd):a=Ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function Ov(n){switch(n){case 5126:return _v;case 35664:return xv;case 35665:return yv;case 35666:return Mv;case 35674:return Sv;case 35675:return bv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return wv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Uv}}var Kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vv(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ov(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function ud(n,t){n.seq.push(t),n.map[t.id]=t}function Bv(n,t,e){let i=n.name,s=i.length;for($h.lastIndex=0;;){let r=$h.exec(i),a=$h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ud(e,c===void 0?new Kh(o,n,t):new Jh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Qh(o),ud(e,f)),e=f}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Bv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var zv=37297,kv=0;function Hv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var dd=new ue;function Vv(n){Le._getMatrix(dd,Le.workingColorSpace,n);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case ua:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hv(n.getShaderSource(t),o)}else return r}function Gv(n,t){let e=Vv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wv={[Mh]:"Linear",[Sh]:"Reinhard",[bh]:"Cineon",[Eh]:"ACESFilmic",[wh]:"AgX",[Ah]:"Neutral",[Th]:"Custom"};function qv(n,t){let e=Wv[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tc=new V;function Xv(){Le.getLuminanceCoefficients(tc);let n=tc.x.toFixed(4),t=tc.y.toFixed(4),e=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Yv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xa(n){return n!==""}function md(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(Kv,Jv)}function Jv(n,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(Qv,jv)}function jv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var t_={[Ua]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function e_(n){return t_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n_={[Ts]:"ENVMAP_MODE_REFRACTION"};function i_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":n_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s_={[yh]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Nf]:"ENVMAP_BLENDING_ADD"};function r_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":s_[n.combine]||"ENVMAP_BLENDING_NONE"}function a_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=e_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i_(e),f=r_(e),u=$v(e),d=Yv(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(_=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Te.tonemapping_pars_fragment:"",e.toneMapping!==ki?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),a=jh(a),a=md(a,e),a=gd(a,e),o=jh(o),o=md(o,e),o=gd(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===An?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===An?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+a,E=g+m+o,T=fd(s,s.VERTEX_SHADER,y),w=fd(s,s.FRAGMENT_SHADER,E);s.attachShader(p,T),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function x(C){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(w)||"",G=O.trim(),$=F.trim(),K=U.trim(),q=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,w);else{let Q=pd(s,T,"vertex"),ct=pd(s,w,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+Q+`
`+ct)}else G!==""?le("WebGLProgram: Program Info Log:",G):($===""||K==="")&&(nt=!1);nt&&(C.diagnostics={runnable:q,programLog:G,vertexShader:{log:$,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(T),s.deleteShader(w),v=new zr(s,p),S=Zv(s,p)}let v;this.getUniforms=function(){return v===void 0&&x(this),v};let S;this.getAttributes=function(){return S===void 0&&x(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,zv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=w,this}var o_=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new eu(t),e.set(t,i)),i}},eu=class{constructor(t){this.id=o_++,this.code=t,this.usedTimes=0}};function l_(n){return n===ws||n===Ga||n===Wa}function c_(n,t,e,i,s,r){let a=new Rr,o=new tu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,N,C,O,F){let U=C.fog,G=O.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||$,K),nt=u[v.type],Q=i.precision;v.precision!==null&&(Q=i.getMaxPrecision(v.precision),Q!==v.precision&&le("WebGLProgram.getParameters:",v.precision,"not supported, using",Q,"instead."));let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=ct!==void 0?ct.length:0,It=0;G.morphAttributes.position!==void 0&&(It=1),G.morphAttributes.normal!==void 0&&(It=2),G.morphAttributes.color!==void 0&&(It=3);let Zt,rt,Et,Ft;if(nt){let J=Gi[nt];Zt=J.vertexShader,rt=J.fragmentShader}else{Zt=v.vertexShader,rt=v.fragmentShader;let J=o.getVertexShaderStage(v),ae=o.getFragmentShaderStage(v);o.update(v,J,ae),Et=J.id,Ft=ae.id}let kt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Wt=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,Kt=!!v.map,ce=!!v.matcap,re=!!q,ot=re&&q.isPMREMTexture===!0,pt=!!v.aoMap,mt=!!v.lightMap,Nt=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,ne=!!v.displacementMap,Vt=!!v.emissiveMap,_e=!!v.metalnessMap,xe=!!v.roughnessMap,ye=v.anisotropy>0,P=v.clearcoat>0,Ut=v.diffuseRoughness>0,Ct=v.dispersion>0,At=v.retroreflectivity>0,st=v.iridescence>0,Gt=v.sheen>0,zt=v.transmission>0,Ot=ye&&!!v.anisotropyMap,R=P&&!!v.clearcoatMap,M=P&&!!v.clearcoatNormalMap,W=P&&!!v.clearcoatRoughnessMap,lt=Ut&&!!v.diffuseRoughnessMap,et=st&&!!v.iridescenceMap,_t=st&&!!v.iridescenceThicknessMap,yt=Gt&&!!v.sheenColorMap,it=Gt&&!!v.sheenRoughnessMap,j=!!v.specularMap,vt=!!v.specularColorMap,Pt=!!v.specularIntensityMap,D=zt&&!!v.transmissionMap,tt=zt&&!!v.thicknessMap,ht=!!v.gradientMap,gt=!!v.alphaMap,wt=v.alphaTest>0,bt=!!v.alphaHash,H=!!v.extensions,dt=ki;v.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let te=ot?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ht={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Zt,fragmentShader:rt,defines:v.defines,customVertexShaderID:Et,customFragmentShaderID:Ft,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Q,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&O.instanceColor!==null,instancingMorph:Wt&&O.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Kt,matcap:ce,envMap:re,envMapMode:re&&q.mapping,envMapPMREM:ot,envMapMaxLod:ot?te.length-1:null,envMapSize:ot?te[0].width:null,aoMap:pt,lightMap:mt,bumpMap:Nt,normalMap:St,displacementMap:ne,emissiveMap:Vt,normalMapObjectSpace:St&&v.normalMapType===Uf,normalMapTangentSpace:St&&v.normalMapType===Uh,packedNormalMap:St&&v.normalMapType===Uh&&l_(v.normalMap.format),metalnessMap:_e,roughnessMap:xe,anisotropy:ye,anisotropyMap:Ot,clearcoat:P,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:Ut,diffuseRoughnessMap:lt,dispersion:Ct,retroreflection:At,iridescence:st,iridescenceMap:et,iridescenceThicknessMap:_t,sheen:Gt,sheenColorMap:yt,sheenRoughnessMap:it,specularMap:j,specularColorMap:vt,specularIntensityMap:Pt,transmission:zt,transmissionMap:D,thicknessMap:tt,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Fr&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:wt,alphaHash:bt,combine:v.combine,mapUv:Kt&&d(v.map.channel),aoMapUv:pt&&d(v.aoMap.channel),lightMapUv:mt&&d(v.lightMap.channel),bumpMapUv:Nt&&d(v.bumpMap.channel),normalMapUv:St&&d(v.normalMap.channel),displacementMapUv:ne&&d(v.displacementMap.channel),emissiveMapUv:Vt&&d(v.emissiveMap.channel),metalnessMapUv:_e&&d(v.metalnessMap.channel),roughnessMapUv:xe&&d(v.roughnessMap.channel),anisotropyMapUv:Ot&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(v.sheenRoughnessMap.channel),specularMapUv:j&&d(v.specularMap.channel),specularColorMapUv:vt&&d(v.specularColorMap.channel),specularIntensityMapUv:Pt&&d(v.specularIntensityMap.channel),transmissionMapUv:D&&d(v.transmissionMap.channel),thicknessMapUv:tt&&d(v.thicknessMap.channel),alphaMapUv:gt&&d(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(St||ye),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Kt||gt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:Kt&&v.map.isVideoTexture===!0&&Le.getTransfer(v.map.colorSpace)===ke,decodeVideoTextureEmissive:Vt&&v.emissiveMap.isVideoTexture===!0&&Le.getTransfer(v.emissiveMap.colorSpace)===ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===Ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:H&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&v.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)S.push(N),S.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=u[v.type],N;if(S){let C=Gi[S];N=jf.clone(C.uniforms)}else N=v.uniforms;return N}function E(v,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new a_(n,S,v,s),c.push(N),h.set(S,N)),N}function T(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function x(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:x}}function h_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function u_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},n[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,d,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let E=o(u,d,p,_,m,g);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,d,p,_,m,g){let y=o(u,d,p,_,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||u_),i.length>1&&i.sort(d||xd),s.length>1&&s.sort(d||xd)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function f_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new yd,n.set(i,[a])):s>=r.length?(a=new yd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function d_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new be};break;case"SpotLight":e={position:new V,direction:new V,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function p_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var m_=0;function g_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function v_(n){let t=new d_,e=p_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Qt,a=new Qt;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,m=0,g=0,y=0,E=0,T=0,w=0,x=0,v=0,S=0,N=0;c.sort(g_);for(let O=0,F=c.length;O<F;O++){let U=c[O],G=U.color,$=U.intensity,K=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ws?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*$,f+=G.g*$,u+=G.b*$;else if(U.isSunLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ct=e.get(U);ct.shadowIntensity=Q.intensity,ct.shadowBias=Q.bias,ct.shadowNormalBias=Q.normalBias,ct.shadowRadius=Q.radius,ct.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=ct,i.sunShadowMap[p]=q;let xt=Q.getViewportCount();for(let It=0;It<xt;It++)i.sunShadowMatrix[_+It]=Q.getMatrix(It),i.sunShadowCascade[_+It]=Q._cascadeData[It];_+=xt,p++}i.sun[d]=nt,d++}else if(U.isDirectionalLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,ct=e.get(U);ct.shadowIntensity=Q.intensity,ct.shadowBias=Q.bias,ct.shadowNormalBias=Q.normalBias,ct.shadowRadius=Q.radius,ct.shadowMapSize=Q.mapSize,i.directionalShadow[m]=ct,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=U.shadow.matrix,w++}i.directional[m]=nt,m++}else if(U.isSpotLight){let nt=t.get(U);nt.position.setFromMatrixPosition(U.matrixWorld),nt.color.copy(G).multiplyScalar($),nt.distance=K,nt.coneCos=Math.cos(U.angle),nt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),nt.decay=U.decay,i.spot[y]=nt;let Q=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,Q.updateMatrices(U),U.castShadow&&N++),i.spotLightMatrix[y]=Q.matrix,U.castShadow){let ct=e.get(U);ct.shadowIntensity=Q.intensity,ct.shadowBias=Q.bias,ct.shadowNormalBias=Q.normalBias,ct.shadowRadius=Q.radius,ct.shadowMapSize=Q.mapSize,i.spotShadow[y]=ct,i.spotShadowMap[y]=q,v++}y++}else if(U.isRectAreaLight){let nt=t.get(U);nt.color.copy(G).multiplyScalar($),nt.halfWidth.set(U.width*.5,0,0),nt.halfHeight.set(0,U.height*.5,0),i.rectArea[E]=nt,E++}else if(U.isPointLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),nt.distance=U.distance,nt.decay=U.decay,U.castShadow){let Q=U.shadow,ct=e.get(U);ct.shadowIntensity=Q.intensity,ct.shadowBias=Q.bias,ct.shadowNormalBias=Q.normalBias,ct.shadowRadius=Q.radius,ct.shadowMapSize=Q.mapSize,ct.shadowCameraNear=Q.camera.near,ct.shadowCameraFar=Q.camera.far,i.pointShadow[g]=ct,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=U.shadow.matrix,x++}i.point[g]=nt,g++}else if(U.isHemisphereLight){let nt=t.get(U);nt.skyColor.copy(U.color).multiplyScalar($),nt.groundColor.copy(U.groundColor).multiplyScalar($),i.hemi[T]=nt,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==E||C.hemiLength!==T||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=E,i.point.length=g,i.hemi.length=T,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=E,C.hemiLength=T,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=S,i.version=m_++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let T=c[y];if(T.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(g),f++}else if(T.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(T.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Md(n){let t=new v_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function __(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Md(n),t.set(s,[o])):r>=a.length?(o=new Md(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,M_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],S_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Sd=new Qt,qa=new V,Yh=new V;function b_(n,t,e){let i=new Gs,s=new Mt,r=new Mt,a=new Xe,o=new el,l=new nl,c={},h=e.maxTextureSize,f={[bs]:Ln,[Ln]:bs,[Nn]:Nn},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:x_,fragmentShader:y_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new an;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ne(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let g=this.type;this.render=function(x,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===mf&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ua);let N=n.getRenderTarget(),C=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ys),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=g!==this.type;U&&v.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach($=>$.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,$=x.length;G<$;G++){let K=x[G],q=K.shadow;if(q===void 0){le("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let nt=q.getFrameExtents();s.multiply(nt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,q.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Q,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Dr){if(K.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new cn(s.x,s.y,{format:ws,type:dn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new ri(s.x,s.y,Vn),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=Fi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=qe,q.map.depthTexture.magFilter=qe}else K.isPointLight?(q.map=new js(s.x),q.map.depthTexture=new Ma(s.x,Jn)):(q.map=new cn(s.x,s.y),q.map.depthTexture=new ri(s.x,s.y,Jn)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=Fi,this.type===Ua?(q.map.depthTexture.compareFunction=Q?Bh:Oh,q.map.depthTexture.minFilter=vn,q.map.depthTexture.magFilter=vn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=qe,q.map.depthTexture.magFilter=qe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ct=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,S);let xt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let It=0;It<ct;It++){let Zt=q.getCamera(It);if(K.isPointLight){let rt=q.camera,Et=q.matrix,Ft=K.distance||rt.far;Ft!==rt.far&&(rt.far=Ft,rt.updateProjectionMatrix()),qa.setFromMatrixPosition(K.matrixWorld),rt.position.copy(qa),Yh.copy(rt.position),Yh.add(M_[It]),rt.up.copy(S_[It]),rt.lookAt(Yh),rt.updateMatrixWorld(),Et.makeTranslation(-qa.x,-qa.y,-qa.z),Sd.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Sd,rt.coordinateSystem,rt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,It),n.clear();else{It===0&&(n.setRenderTarget(q.map),n.clear());let rt=q.getViewport(It);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),F.viewport(a)}i=q.getFrustum(It),T(v,S,Zt,K,xt,this.type)}q.isPointLightShadow!==!0&&this.type===Dr&&y(q,S),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,C,O)};function y(x,v){let S=t.update(_);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null?x.mapPass=new cn(s.x,s.y,{format:ws,type:dn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,_,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(v,null,S,d,_,null)}function E(x,v,S,N){let C=null,O=S.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(O!==void 0)C=O;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,U=v.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let $=G[U];$===void 0&&($=C.clone(),G[U]=$,v.addEventListener("dispose",w)),C=$}if(C.visible=v.visible,C.wireframe=v.wireframe,N===Dr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:f[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=S}return C}function T(x,v,S,N,C,O){if(x.visible===!1)return;if(x.layers.test(C)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&O===Dr)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,x.matrixWorld);let G=t.update(x),$=x.material;if(Array.isArray($)){let K=G.groups;for(let q=0,nt=K.length;q<nt;q++){let Q=K[q],ct=$[Q.materialIndex];if(ct&&ct.visible){let xt=E(x,ct,N,O);x.onBeforeShadow(n,x,v,S,G,xt,Q),n.renderBufferDirect(S,null,G,xt,x,Q),x.onAfterShadow(n,x,v,S,G,xt,Q)}}}else if($.visible){let K=E(x,$,N,O);x.onBeforeShadow(n,x,v,S,G,K,null),n.renderBufferDirect(S,null,G,K,x,null),x.onAfterShadow(n,x,v,S,G,K,null)}}let U=x.children;for(let G=0,$=U.length;G<$;G++)T(U[G],v,S,N,C,O)}function w(x){x.target.removeEventListener("dispose",w);for(let S in c){let N=c[S],C=x.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function E_(n,t){function e(){let D=!1,tt=new Xe,ht=null,gt=new Xe(0,0,0,0);return{setMask:function(wt){ht!==wt&&!D&&(n.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){D=wt},setClear:function(wt,bt,H,dt,te){te===!0&&(wt*=dt,bt*=dt,H*=dt),tt.set(wt,bt,H,dt),gt.equals(tt)===!1&&(n.clearColor(wt,bt,H,dt),gt.copy(tt))},reset:function(){D=!1,ht=null,gt.set(-1,0,0,0)}}}function i(){let D=!1,tt=!1,ht=null,gt=null,wt=null;return{setReversed:function(bt){if(tt!==bt){let H=t.get("EXT_clip_control");bt?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),tt=bt;let dt=wt;wt=null,this.setClear(dt)}},getReversed:function(){return tt},setTest:function(bt){bt?Tt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(bt){ht!==bt&&!D&&(n.depthMask(bt),ht=bt)},setFunc:function(bt){if(tt&&(bt=$f[bt]),gt!==bt){switch(bt){case Do:n.depthFunc(n.NEVER);break;case Fo:n.depthFunc(n.ALWAYS);break;case Uo:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case Bo:n.depthFunc(n.GEQUAL);break;case zo:n.depthFunc(n.GREATER);break;case ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=bt}},setLocked:function(bt){D=bt},setClear:function(bt){wt!==bt&&(wt=bt,tt&&(bt=1-bt),n.clearDepth(bt))},reset:function(){D=!1,ht=null,gt=null,wt=null,tt=!1}}}function s(){let D=!1,tt=null,ht=null,gt=null,wt=null,bt=null,H=null,dt=null,te=null;return{setTest:function(Ht){D||(Ht?Tt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Ht){tt!==Ht&&!D&&(n.stencilMask(Ht),tt=Ht)},setFunc:function(Ht,J,ae){(ht!==Ht||gt!==J||wt!==ae)&&(n.stencilFunc(Ht,J,ae),ht=Ht,gt=J,wt=ae)},setOp:function(Ht,J,ae){(bt!==Ht||H!==J||dt!==ae)&&(n.stencilOp(Ht,J,ae),bt=Ht,H=J,dt=ae)},setLocked:function(Ht){D=Ht},setClear:function(Ht){te!==Ht&&(n.clearStencil(Ht),te=Ht)},reset:function(){D=!1,tt=null,ht=null,gt=null,wt=null,bt=null,H=null,dt=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,E=null,T=null,w=null,x=null,v=null,S=new be(0,0,0),N=0,C=!1,O=null,F=null,U=null,G=null,$=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=nt>=1):Q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=nt>=2);let ct=null,xt={},It=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),rt=new Xe().fromArray(It),Et=new Xe().fromArray(Zt);function Ft(D,tt,ht,gt){let wt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(D,bt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<ht;H++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(tt+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return bt}let kt={};kt[n.TEXTURE_2D]=Ft(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(n.DEPTH_TEST),a.setFunc(Er),St(!1),ne(gh),Tt(n.CULL_FACE),mt(Ys);function Tt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Wt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ue(D,tt){return D===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===tt&&u[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),u[n.DRAW_FRAMEBUFFER]=tt,u[n.READ_FRAMEBUFFER]=tt,!0):u[D]===tt?!1:(n.bindFramebuffer(D,tt),u[D]=tt,!0)}function Kt(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),u[D]||null}function ce(D,tt){let ht=p,gt=!1;if(D){ht=d.get(tt),ht===void 0&&(ht=[],d.set(tt,ht));let wt=D.textures;if(ht.length!==wt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,H=wt.length;bt<H;bt++)ht[bt]=n.COLOR_ATTACHMENT0+bt;ht.length=wt.length,gt=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ht)}function re(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let ot={[Ks]:n.FUNC_ADD,[gf]:n.FUNC_SUBTRACT,[vf]:n.FUNC_REVERSE_SUBTRACT};ot[_f]=n.MIN,ot[xf]=n.MAX;let pt={[yf]:n.ZERO,[Es]:n.ONE,[Mf]:n.SRC_COLOR,[xh]:n.SRC_ALPHA,[Af]:n.SRC_ALPHA_SATURATE,[Tf]:n.DST_COLOR,[bf]:n.DST_ALPHA,[Sf]:n.ONE_MINUS_SRC_COLOR,[Ur]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Rf]:n.CONSTANT_COLOR,[Cf]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[If]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(D,tt,ht,gt,wt,bt,H,dt,te,Ht){if(D===Ys){m===!0&&(Wt(n.BLEND),m=!1);return}if(m===!1&&(Tt(n.BLEND),m=!0),D!==Zs){if(D!==g||Ht!==C){if((y!==Ks||w!==Ks)&&(n.blendEquation(n.FUNC_ADD),y=Ks,w=Ks),Ht)switch(D){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zi:n.blendFunc(n.ONE,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",D);break}E=null,T=null,x=null,v=null,S.set(0,0,0),N=0,g=D,C=Ht}return}wt=wt||tt,bt=bt||ht,H=H||gt,(tt!==y||wt!==w)&&(n.blendEquationSeparate(ot[tt],ot[wt]),y=tt,w=wt),(ht!==E||gt!==T||bt!==x||H!==v)&&(n.blendFuncSeparate(pt[ht],pt[gt],pt[bt],pt[H]),E=ht,T=gt,x=bt,v=H),(dt.equals(S)===!1||te!==N)&&(n.blendColor(dt.r,dt.g,dt.b,te),S.copy(dt),N=te),g=D,C=!1}function Nt(D,tt){D.side===Nn?Wt(n.CULL_FACE):Tt(n.CULL_FACE);let ht=D.side===Ln;tt&&(ht=!ht),St(ht),D.blending===Fr&&D.transparent===!1?mt(Ys):mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let gt=D.stencilWrite;o.setTest(gt),gt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(D){O!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),O=D)}function ne(D){D!==df?(Tt(n.CULL_FACE),D!==F&&(D===gh?n.cullFace(n.BACK):D===pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),F=D}function Vt(D){D!==U&&(q&&n.lineWidth(D),U=D)}function _e(D,tt,ht){D?(Tt(n.POLYGON_OFFSET_FILL),(G!==tt||$!==ht)&&(G=tt,$=ht,a.getReversed()&&(tt=-tt,ht=-ht),n.polygonOffset(tt,ht))):Wt(n.POLYGON_OFFSET_FILL)}function xe(D){D?Tt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function ye(D){D===void 0&&(D=n.TEXTURE0+K-1),ct!==D&&(n.activeTexture(D),ct=D)}function P(D,tt,ht){ht===void 0&&(ct===null?ht=n.TEXTURE0+K-1:ht=ct);let gt=xt[ht];gt===void 0&&(gt={type:void 0,texture:void 0},xt[ht]=gt),(gt.type!==D||gt.texture!==tt)&&(ct!==ht&&(n.activeTexture(ht),ct=ht),n.bindTexture(D,tt||kt[D]),gt.type=D,gt.texture=tt)}function Ut(){let D=xt[ct];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function st(){try{n.texSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function R(){try{n.texStorage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function M(){try{n.texStorage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function W(){try{n.texImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function lt(){try{n.texImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function et(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function _t(D,tt){f[D]!==tt&&(n.pixelStorei(D,tt),f[D]=tt)}function yt(D){rt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),rt.copy(D))}function it(D){Et.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Et.copy(D))}function j(D,tt){let ht=c.get(tt);ht===void 0&&(ht=new WeakMap,c.set(tt,ht));let gt=ht.get(D);gt===void 0&&(gt=n.getUniformBlockIndex(tt,D.name),n.uniformBlockBinding(tt,gt,gt),ht.set(D,gt))}function vt(D,tt,ht){let wt=c.get(tt).get(D);l[wt]!==ht&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,ht),l[wt]=ht)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},ct=null,xt={},u={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,E=null,T=null,w=null,x=null,v=null,S=new be(0,0,0),N=0,C=!1,O=null,F=null,U=null,G=null,$=null,rt.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Wt,bindFramebuffer:Ue,getBoundFramebuffer:Kt,drawBuffers:ce,useProgram:re,setBlending:mt,setMaterial:Nt,setFlipSided:St,setCullFace:ne,setLineWidth:Vt,setPolygonOffset:_e,setScissorTest:xe,activeTexture:ye,bindTexture:P,unbindTexture:Ut,compressedTexImage2D:Ct,compressedTexImage3D:At,texImage2D:W,texImage3D:lt,pixelStorei:_t,getParameter:et,updateUBOMapping:j,uniformBlockBinding:vt,texStorage2D:R,texStorage3D:M,texSubImage2D:st,texSubImage3D:Gt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ot,scissor:yt,viewport:it,reset:Pt}}function T_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):da("canvas")}function y(R,M,W){let lt=1,et=Ot(R);if((et.width>W||et.height>W)&&(lt=W/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _t=Math.floor(lt*et.width),yt=Math.floor(lt*et.height);u===void 0&&(u=g(_t,yt));let it=M?g(_t,yt):u;return it.width=_t,it.height=yt,it.getContext("2d").drawImage(R,0,0,_t,yt),le("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+_t+"x"+yt+")."),it}else return"data"in R&&le("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function E(R){return R.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function T(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(R,M,W,lt,et,_t=!1){if(R!==null){if(n[R]!==void 0)return n[R];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=M;if(M===n.RED&&(W===n.FLOAT&&(it=n.R32F),W===n.HALF_FLOAT&&(it=n.R16F),W===n.UNSIGNED_BYTE&&(it=n.R8),W===n.UNSIGNED_SHORT&&yt&&(it=yt.R16_EXT),W===n.SHORT&&yt&&(it=yt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.R8UI),W===n.UNSIGNED_SHORT&&(it=n.R16UI),W===n.UNSIGNED_INT&&(it=n.R32UI),W===n.BYTE&&(it=n.R8I),W===n.SHORT&&(it=n.R16I),W===n.INT&&(it=n.R32I)),M===n.RG&&(W===n.FLOAT&&(it=n.RG32F),W===n.HALF_FLOAT&&(it=n.RG16F),W===n.UNSIGNED_BYTE&&(it=n.RG8),W===n.UNSIGNED_SHORT&&yt&&(it=yt.RG16_EXT),W===n.SHORT&&yt&&(it=yt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.RG8UI),W===n.UNSIGNED_SHORT&&(it=n.RG16UI),W===n.UNSIGNED_INT&&(it=n.RG32UI),W===n.BYTE&&(it=n.RG8I),W===n.SHORT&&(it=n.RG16I),W===n.INT&&(it=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.RGB8UI),W===n.UNSIGNED_SHORT&&(it=n.RGB16UI),W===n.UNSIGNED_INT&&(it=n.RGB32UI),W===n.BYTE&&(it=n.RGB8I),W===n.SHORT&&(it=n.RGB16I),W===n.INT&&(it=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),W===n.UNSIGNED_INT&&(it=n.RGBA32UI),W===n.BYTE&&(it=n.RGBA8I),W===n.SHORT&&(it=n.RGBA16I),W===n.INT&&(it=n.RGBA32I)),M===n.RGB&&(W===n.UNSIGNED_SHORT&&yt&&(it=yt.RGB16_EXT),W===n.SHORT&&yt&&(it=yt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),M===n.RGBA){let j=_t?ua:Le.getTransfer(et);W===n.FLOAT&&(it=n.RGBA32F),W===n.HALF_FLOAT&&(it=n.RGBA16F),W===n.UNSIGNED_BYTE&&(it=j===ke?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&yt&&(it=yt.RGBA16_EXT),W===n.SHORT&&yt&&(it=yt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(R,M){let W;return R?M===null||M===Jn||M===Js?W=n.DEPTH24_STENCIL8:M===Vn?W=n.DEPTH32F_STENCIL8:M===Or&&(W=n.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Jn||M===Js?W=n.DEPTH_COMPONENT24:M===Vn?W=n.DEPTH_COMPONENT32F:M===Or&&(W=n.DEPTH_COMPONENT16),W}function S(R,M){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==qe&&R.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function N(R){let M=new WeakRef(R);i.get(R).__ref=M,p.add(M),_.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function O(R){U(R.target)}function F(R){G(R.target)}function U(R){R.removeEventListener("dispose",O),C(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function G(R){R.removeEventListener("dispose",F),C(R),nt(R)}function $(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):U(M))}p.clear(),f.clear()}function K(R){let M=i.get(R);if(M.__webglInit===void 0)return;let W=R.source,lt=d.get(W);if(lt){let et=lt[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&q(R),Object.keys(lt).length===0&&d.delete(W)}i.remove(R)}function q(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let W=R.source,lt=d.get(W);delete lt[M.__cacheKey],a.memory.textures--}function nt(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&U(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let _t=0;_t<M.__webglFramebuffer[et].length;_t++)n.deleteFramebuffer(M.__webglFramebuffer[et][_t]);else n.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)n.deleteFramebuffer(M.__webglFramebuffer[et]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let lt=R.textures;for(let et=0,_t=lt.length;et<_t;et++){let yt=i.get(lt[et]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(lt[et])}i.remove(R)}let Q=0;function ct(){Q=0}function xt(){return Q}function It(R){Q=R}function Zt(){let R=Q;return R>=s.maxTextures&&le("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,R}function rt(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Et(R,M){let W=i.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let lt=R.image;if(lt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,R,M);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function Ft(R,M){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){mt(W,R,M);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function kt(R,M){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){mt(W,R,M);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function Tt(R,M){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Nt(W,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}let Wt={[ps]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[Ho]:n.MIRRORED_REPEAT},Ue={[qe]:n.NEAREST,[pl]:n.NEAREST_MIPMAP_NEAREST,[Ch]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Df]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},Kt={[Bf]:n.NEVER,[zh]:n.ALWAYS,[zf]:n.LESS,[Oh]:n.LEQUAL,[kf]:n.EQUAL,[Bh]:n.GEQUAL,[Hf]:n.GREATER,[Vf]:n.NOTEQUAL};function ce(R,M){let W=M.magFilter,lt=M.minFilter;if(M.type===Vn&&M.format!==Fi&&M.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((W!==qe||lt!==qe&&lt!==pl)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=qe,lt=lt!==qe&&lt!==vn&&M.mipmaps.length>0?pl:qe),n.texParameteri(R,n.TEXTURE_WRAP_S,Wt[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Wt[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Wt[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ue[W]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ue[lt]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qe||M.minFilter!==Ch&&M.minFilter!==mi||M.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function re(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",O),N(M));let lt=M.source,et=d.get(lt);et===void 0&&(et={},d.set(lt,et));let _t=rt(M);if(_t!==R.__cacheKey){et[_t]===void 0&&(et[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[_t].usedTimes++;let yt=et[R.__cacheKey];yt!==void 0&&(et[R.__cacheKey].usedTimes--,yt.usedTimes===0&&q(M)),R.__cacheKey=_t,R.__webglTexture=et[_t].texture}return W}function ot(R,M,W){return Math.floor(Math.floor(R/W)/M)}function pt(R,M,W,lt){let _t=R.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,W,lt,M.data);else{_t.sort((Pt,D)=>Pt.start-D.start);let yt=0;for(let Pt=1;Pt<_t.length;Pt++){let D=_t[yt],tt=_t[Pt],ht=D.start+D.count,gt=ot(tt.start,M.width,4),wt=ot(D.start,M.width,4);tt.start<=ht+1&&gt===wt&&ot(tt.start+tt.count-1,M.width,4)===gt?D.count=Math.max(D.count,tt.start+tt.count-D.start):(++yt,_t[yt]=tt)}_t.length=yt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Pt=0,D=_t.length;Pt<D;Pt++){let tt=_t[Pt],ht=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),wt=ht%M.width,bt=Math.floor(ht/M.width),H=gt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,wt,bt,H,dt,W,lt,M.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function mt(R,M,W){let lt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=n.TEXTURE_3D);let et=re(R,M),_t=M.source;e.bindTexture(lt,R.__webglTexture,n.TEXTURE0+W);let yt=i.get(_t);if(_t.version!==yt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let dt=Le.getPrimaries(Le.workingColorSpace),te=M.colorSpace===is?null:Le.getPrimaries(M.colorSpace),Ht=M.colorSpace===is||dt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=y(M.image,!1,s.maxTextureSize);j=zt(M,j);let vt=r.convert(M.format,M.colorSpace),Pt=r.convert(M.type),D=x(M.internalFormat,vt,Pt,M.normalized,M.colorSpace,M.isVideoTexture);ce(lt,M);let tt,ht=M.mipmaps,gt=M.isVideoTexture!==!0,wt=yt.__version===void 0||et===!0,bt=_t.dataReady,H=S(M,j);if(M.isDepthTexture)D=v(M.format===Hi,M.type),wt&&(gt?e.texStorage2D(n.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,vt,Pt,null));else if(M.isDataTexture)if(ht.length>0){gt&&wt&&e.texStorage2D(n.TEXTURE_2D,H,D,ht[0].width,ht[0].height);for(let dt=0,te=ht.length;dt<te;dt++)tt=ht[dt],gt?bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,tt.width,tt.height,vt,Pt,tt.data):e.texImage2D(n.TEXTURE_2D,dt,D,tt.width,tt.height,0,vt,Pt,tt.data);M.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(n.TEXTURE_2D,H,D,j.width,j.height),bt&&pt(M,j,vt,Pt)):e.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,vt,Pt,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,H,D,ht[0].width,ht[0].height,j.depth);for(let dt=0,te=ht.length;dt<te;dt++)if(tt=ht[dt],M.format!==Qn)if(vt!==null)if(gt){if(bt)if(M.layerUpdates.size>0){let Ht=Xh(tt.width,tt.height,M.format,M.type);for(let J of M.layerUpdates){let ae=tt.data.subarray(J*Ht/tt.data.BYTES_PER_ELEMENT,(J+1)*Ht/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,J,tt.width,tt.height,1,vt,ae)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,j.depth,vt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,D,tt.width,tt.height,j.depth,0,tt.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,j.depth,vt,Pt,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,D,tt.width,tt.height,j.depth,0,vt,Pt,tt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(n.TEXTURE_2D,H,D,ht[0].width,ht[0].height);for(let dt=0,te=ht.length;dt<te;dt++)tt=ht[dt],M.format!==Qn?vt!==null?gt?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,tt.width,tt.height,vt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,D,tt.width,tt.height,0,tt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,tt.width,tt.height,vt,Pt,tt.data):e.texImage2D(n.TEXTURE_2D,dt,D,tt.width,tt.height,0,vt,Pt,tt.data)}else if(M.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,H,D,j.width,j.height,j.depth),bt)if(M.layerUpdates.size>0){let dt=Xh(j.width,j.height,M.format,M.type);for(let te of M.layerUpdates){let Ht=j.data.subarray(te*dt/j.data.BYTES_PER_ELEMENT,(te+1)*dt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,j.width,j.height,1,vt,Pt,Ht)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,vt,Pt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,vt,Pt,j.data);else if(M.isData3DTexture)gt?(wt&&e.texStorage3D(n.TEXTURE_3D,H,D,j.width,j.height,j.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,vt,Pt,j.data)):e.texImage3D(n.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,vt,Pt,j.data);else if(M.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(n.TEXTURE_2D,H,D,j.width,j.height);else{let dt=j.width,te=j.height;for(let Ht=0;Ht<H;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,D,dt,te,0,vt,Pt,null),dt>>=1,te>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let dt=n.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==dt){dt.appendChild(j),f.add(M),dt.onpaint=ae=>{let Me=ae.changedElements;for(let Ge of f)Me.includes(Ge.image)&&(Ge.needsUpdate=!0)},dt.requestPaint();return}let te;try{te=dt.getElementImageDefaultSize(j)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;dt.requestPaint();return}let Ht=Math.ceil(te.width),J=Math.ceil(te.height);if(Ht===0||J===0)return;(wt||R.__width!==Ht||R.__height!==J)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,J,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ht,R.__height=J),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ht,height:J}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(gt&&wt){let dt=Ot(ht[0]);e.texStorage2D(n.TEXTURE_2D,H,D,dt.width,dt.height)}for(let dt=0,te=ht.length;dt<te;dt++)tt=ht[dt],gt?bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,vt,Pt,tt):e.texImage2D(n.TEXTURE_2D,dt,D,vt,Pt,tt);M.generateMipmaps=!1}else if(gt){if(wt){let dt=Ot(j);e.texStorage2D(n.TEXTURE_2D,H,D,dt.width,dt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Pt,j)}else e.texImage2D(n.TEXTURE_2D,0,D,vt,Pt,j);E(M)&&M.mipmapsAutoUpdate===!0&&T(lt),yt.__version=_t.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Nt(R,M,W){if(M.image.length!==6)return;let lt=re(R,M),et=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let _t=i.get(et);if(et.version!==_t.__version||lt===!0){e.activeTexture(n.TEXTURE0+W);let yt=Le.getPrimaries(Le.workingColorSpace),it=M.colorSpace===is?null:Le.getPrimaries(M.colorSpace),j=M.colorSpace===is||yt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let vt=M.isCompressedTexture||M.image[0].isCompressedTexture,Pt=M.image[0]&&M.image[0].isDataTexture,D=[];for(let J=0;J<6;J++)!vt&&!Pt?D[J]=y(M.image[J],!0,s.maxCubemapSize):D[J]=Pt?M.image[J].image:M.image[J],D[J]=zt(M,D[J]);let tt=D[0],ht=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),wt=x(M.internalFormat,ht,gt,M.normalized,M.colorSpace),bt=M.isVideoTexture!==!0,H=_t.__version===void 0||lt===!0,dt=et.dataReady,te=S(M,tt);ce(n.TEXTURE_CUBE_MAP,M);let Ht;if(M.isDepthTexture){if(wt=v(M.format===Hi,M.type),H)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,tt.width,tt.height);else for(let J=0;J<6;J++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,wt,tt.width,tt.height,0,ht,gt,null)}else if(vt){bt&&H&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,wt,tt.width,tt.height);for(let J=0;J<6;J++){Ht=D[J].mipmaps;for(let ae=0;ae<Ht.length;ae++){let Me=Ht[ae];M.format!==Qn?ht!==null?bt?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae,0,0,Me.width,Me.height,ht,Me.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae,wt,Me.width,Me.height,0,Me.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae,0,0,Me.width,Me.height,ht,gt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae,wt,Me.width,Me.height,0,ht,gt,Me.data)}}}else{if(Ht=M.mipmaps,bt&&H){Ht.length>0&&te++;let J=Ot(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,wt,J.width,J.height)}for(let J=0;J<6;J++)if(Pt){bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,D[J].width,D[J].height,ht,gt,D[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,wt,D[J].width,D[J].height,0,ht,gt,D[J].data);for(let ae=0;ae<Ht.length;ae++){let Ge=Ht[ae].image[J].image;bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae+1,0,0,Ge.width,Ge.height,ht,gt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae+1,wt,Ge.width,Ge.height,0,ht,gt,Ge.data)}}else{bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ht,gt,D[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,wt,ht,gt,D[J]);for(let ae=0;ae<Ht.length;ae++){let Me=Ht[ae];bt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae+1,0,0,ht,gt,Me.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae+1,wt,ht,gt,Me.image[J])}}}E(M)&&M.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),_t.__version=et.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function St(R,M,W,lt,et,_t){let yt=r.convert(W.format,W.colorSpace),it=r.convert(W.type),j=x(W.internalFormat,yt,it,W.normalized,W.colorSpace),vt=i.get(M),Pt=i.get(W);if(Pt.__renderTarget=M,!vt.__hasExternalTextures){let D=Math.max(1,M.width>>_t),tt=Math.max(1,M.height>>_t);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,_t,j,D,tt,M.depth,0,yt,it,null):e.texImage2D(et,_t,j,D,tt,0,yt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),st(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,et,Pt.__webglTexture,0,At(M)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,et,Pt.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(R,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let lt=M.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,_t=v(M.stencilBuffer,et),yt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;st(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(M),_t,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(M),_t,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,_t,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,R)}else{let lt=M.textures;for(let et=0;et<lt.length;et++){let _t=lt[et],yt=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),j=x(_t.internalFormat,yt,it,_t.normalized,_t.colorSpace);st(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(M),j,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(R,M,W){let lt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(M.depthTexture);et.__renderTarget=M;let _t=lt?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||_t.width!==M.width||_t.height!==M.height)&&(_t.width=M.width,_t.height=M.height,M.depthTexture.needsUpdate=!0),lt?Tt(M.depthTexture,0):Et(M.depthTexture,0);let yt=et.__webglTexture,it=At(M),j=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,vt=M.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Fi)st(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,j,yt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,vt,j,yt,0);else if(M.depthTexture.format===Hi)st(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,j,yt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,vt,j,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(R){let M=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),lt){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=lt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let lt=0;lt<6;lt++)Vt(M.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?Vt(M.__webglFramebuffer[0],R,0):Vt(M.__webglFramebuffer,R,0);else if(W){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]===void 0)M.__webglDepthbuffer[lt]=n.createRenderbuffer(),ne(M.__webglDepthbuffer[lt],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=M.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,_t)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ne(M.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(R,M,W){let lt=i.get(R);M!==void 0&&St(lt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&_e(R)}function ye(R){let M=R.texture,W=i.get(R),lt=i.get(M);R.addEventListener("dispose",F),N(R);let et=R.textures,_t=R.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=M.version,a.memory.textures++),_t){W.__webglFramebuffer=[];for(let it=0;it<6;it++)if(M.mipmaps.length>0){W.__webglFramebuffer[it]=[];for(let j=0;j<M.mipmaps.length;j++)W.__webglFramebuffer[it][j]=n.createFramebuffer()}else W.__webglFramebuffer[it]=n.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let it=0;it<M.mipmaps.length;it++)W.__webglFramebuffer[it]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(yt)for(let it=0,j=et.length;it<j;it++){let vt=i.get(et[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&st(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let it=0;it<et.length;it++){let j=et[it];W.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[it]);let vt=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),D=x(j.internalFormat,vt,Pt,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),tt=At(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,D,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,W.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),ce(n.TEXTURE_CUBE_MAP,M);for(let it=0;it<6;it++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)St(W.__webglFramebuffer[it][j],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,j);else St(W.__webglFramebuffer[it],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(M)?T(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let it=0,j=et.length;it<j;it++){let vt=et[it],Pt=i.get(vt),D=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,Pt.__webglTexture),ce(D,vt),St(W.__webglFramebuffer,R,vt,n.COLOR_ATTACHMENT0+it,D,0),E(vt)&&T(D)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,lt.__webglTexture),ce(it,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)St(W.__webglFramebuffer[j],R,M,n.COLOR_ATTACHMENT0,it,j);else St(W.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,it,0);E(M)?T(it):M.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&_e(R)}function P(R){let M=R.textures;for(let W=0,lt=M.length;W<lt;W++){let et=M[W];if(E(et)&&et.mipmapsAutoUpdate===!0){let _t=w(R),yt=i.get(et).__webglTexture;e.bindTexture(_t,yt),T(_t),e.unbindTexture()}}}let Ut=[];function Ct(R){if(R.samples>0){if(st(R)===!1){let M=R.textures,W=R.width,lt=R.height,et=n.COLOR_BUFFER_BIT,_t=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(R),it=M.length>1;if(it)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Pt=i.get(M[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pt,0)}n.blitFramebuffer(0,0,W,lt,0,0,W,lt,et,n.NEAREST),l===!0&&(Ut.length=0,Ut.push(n.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ut.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Pt=i.get(M[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,Pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function At(R){return Math.min(s.maxSamples,R.samples)}function st(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function zt(R,M){let W=R.colorSpace,lt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Vs&&W!==is&&(Le.getTransfer(W)===ke?(lt!==Qn||et!==wn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",W)),M}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=ct,this.getTextureUnits=xt,this.setTextureUnits=It,this.setTexture2D=Et,this.setTexture2DArray=Ft,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=xe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=St,this.useMultisampledRTT=st,this.dispose=$}function w_(n,t){function e(i,s=is){let r,a=Le.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===dn)return n.HALF_FLOAT;if(i===Dh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===Qn)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===_l)return n.RED;if(i===xl)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===za||i===ka||i===Ha||i===Va)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===bl||i===El||i===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===Al||i===Rl||i===Cl||i===Pl||i===Ga||i===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===Al)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cl)return r.COMPRESSED_R11_EAC;if(i===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ga)return r.COMPRESSED_RG11_EAC;if(i===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ll||i===Nl||i===Dl||i===Fl||i===Ul||i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Vl||i===Gl||i===Wl||i===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ll)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xl||i===$l||i===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xl)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===Kl||i===Wa||i===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:A_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Ui{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new nu,g={},y=e.getContextAttributes(),E=null,T=null,w=[],x=[],v=new Mt,S=null,N=null,C=new gn;C.viewport=new Xe;let O=new gn;O.viewport=new Xe;let F=[C,O],U=new dl,G=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let Et=w[rt];return Et===void 0&&(Et=new Cr,w[rt]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(rt){let Et=w[rt];return Et===void 0&&(Et=new Cr,w[rt]=Et),Et.getGripSpace()},this.getHand=function(rt){let Et=w[rt];return Et===void 0&&(Et=new Cr,w[rt]=Et),Et.getHandSpace()};function K(rt){let Et=x.indexOf(rt.inputSource);if(Et===-1)return;let Ft=w[Et];Ft!==void 0&&(Ft.update(rt.inputSource,rt.frame,c||a),Ft.dispatchEvent({type:rt.type,data:rt.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",nt);for(let rt=0;rt<w.length;rt++){let Et=x[rt];Et!==null&&(x[rt]=null,w[rt].disconnect(Et))}G=null,$=null,m.reset();for(let rt in g)delete g[rt];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,T=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),N!==null){let rt=N.camera;rt.fov=N.fov,rt.zoom=N.zoom,rt.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,i.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,kt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=y.stencil?Hi:Fi,kt=y.stencil?Js:Jn);let Wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new cn(u.textureWidth,u.textureHeight,{format:Qn,type:wn,depthTexture:new ri(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new cn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(rt){for(let Et=0;Et<rt.removed.length;Et++){let Ft=rt.removed[Et],kt=x.indexOf(Ft);kt>=0&&(x[kt]=null,w[kt].disconnect(Ft))}for(let Et=0;Et<rt.added.length;Et++){let Ft=rt.added[Et],kt=x.indexOf(Ft);if(kt===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=x.length){x.push(Ft),kt=Wt;break}else if(x[Wt]===null){x[Wt]=Ft,kt=Wt;break}if(kt===-1)break}let Tt=w[kt];Tt&&Tt.connect(Ft)}}function Q(rt,Et){Et===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(Et.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let Et=rt.near,Ft=rt.far;m.texture!==null&&(m.depthNear>0&&(Et=m.depthNear),m.depthFar>0&&(Ft=m.depthFar)),U.near=O.near=C.near=Et,U.far=O.far=C.far=Ft,(G!==U.near||$!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,$=U.far),U.layers.mask=rt.layers.mask|6,C.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let kt=rt.parent,Tt=U.cameras;Q(U,kt);for(let Wt=0;Wt<Tt.length;Wt++)Q(Tt[Wt],kt);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&rt.isPerspectiveCamera&&(N={camera:rt,fov:rt.fov,zoom:rt.zoom}),ct(rt,U,kt)};function ct(rt,Et,Ft){Ft===null?rt.matrix.copy(Et.matrixWorld):(rt.matrix.copy(Ft.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(Et.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(Et.projectionMatrix),rt.projectionMatrixInverse.copy(Et.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Go*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(rt){l=rt,u!==null&&(u.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(rt){return g[rt]};let xt=null;function It(rt,Et){if(h=Et.getViewerPose(c||a),p=Et,h!==null){let Ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let kt=!1;Ft.length!==U.cameras.length&&(U.cameras.length=0,kt=!0);for(let Kt=0;Kt<Ft.length;Kt++){let ce=Ft[Kt],re=null;if(d!==null)re=d.getViewport(ce);else{let pt=f.getViewSubImage(u,ce);re=pt.viewport,Kt===0&&(t.setRenderTargetTextures(T,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(T))}let ot=F[Kt];ot===void 0&&(ot=new gn,ot.layers.enable(Kt),ot.viewport=new Xe,F[Kt]=ot),ot.matrix.fromArray(ce.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ce.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(re.x,re.y,re.width,re.height),Kt===0&&(U.matrix.copy(ot.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),kt===!0&&U.cameras.push(ot)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Kt=f.getDepthInformation(Ft[0]);Kt&&Kt.isValid&&Kt.texture&&m.init(Kt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Kt=0;Kt<Ft.length;Kt++){let ce=Ft[Kt].camera;if(ce){let re=g[ce];re||(re=new Sa,g[ce]=re);let ot=f.getCameraImage(ce);re.sourceTexture=ot}}}}for(let Ft=0;Ft<w.length;Ft++){let kt=x[Ft],Tt=w[Ft];kt!==null&&Tt!==void 0&&Tt.update(kt,Et,c||a)}xt&&xt(rt,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),p=null}let Zt=new bd;Zt.setAnimationLoop(It),this.setAnimationLoop=function(rt){xt=rt},this.dispose=function(){}}},C_=new Qt,Nd=new ue;Nd.set(-1,0,0,0,1,0,0,0,1);function P_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Gh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,E,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,T=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I_(n,t,e,i){let s={},r={};function a(y,E){let T=E.program;i.uniformBlockBinding(y,T,s[y.id])}function o(y,E){let T=s[y.id];T===void 0&&(p(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",m));let w=E.program;i.updateUBOMapping(y,w);let x=t.render.frame;r[y.id]!==x&&(c(y),r[y.id]=x)}function l(y){let E=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],T=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let x=0,v=T.length;x<v;x++){let S=T[x];if(Array.isArray(S))for(let N=0,C=S.length;N<C;N++)h(S[N],x,N,w);else h(S,x,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,E,T,w){if(u(y,E,T,w)===!0){let x=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let N=0;N<v.length;N++){let C=v[N],O=_(C,!0);f(C,y.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,y.__data)}}function f(y,E,T){typeof y=="number"||typeof y=="boolean"?E[T]=y:y.isMatrix3?(E[T]=y.elements[0],E[T+1]=y.elements[1],E[T+2]=y.elements[2],E[T+3]=0,E[T+4]=y.elements[3],E[T+5]=y.elements[4],E[T+6]=y.elements[5],E[T+7]=0,E[T+8]=y.elements[6],E[T+9]=y.elements[7],E[T+10]=y.elements[8],E[T+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-T),T):y.toArray(E,T)}function u(y,E,T,w){let x=y.value,v=E+"_"+T;if(Array.isArray(x)){w[v]===void 0&&(w[v]=[]);let S=w[v],N=!1;for(let C=0;C<x.length;C++)d(x[C],S,C)===!0&&(N=!0);return N}return d(x,w,v)}function d(y,E,T){if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{let w=E[T];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let E=y.uniforms,T=0,w=16;for(let v=0,S=E.length;v<S;v++){let N=Array.isArray(E[v])?E[v]:[E[v]];for(let C=0,O=N.length;C<O;C++){let F=N[C],U=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(E[v])||Array.isArray(F.value),$=T;for(let q=0,nt=U.length;q<nt;q++){let Q=U[q],ct=_(Q,G),xt=T%w,It=xt%ct.boundary,Zt=xt+It;T+=It,Zt!==0&&w-Zt<ct.storage&&(T+=w-Zt),q===0&&($=T),T+=ct.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((T-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let x=T%w;return x>0&&(T+=w-x),y.__size=T,y.__cache={},this}function _(y,E){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):le("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(y){let E=y.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var L_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function N_(){return Vi===null&&(Vi=new gs(L_,16,16,ws,dn),Vi.name="DFG_LUT",Vi.minFilter=vn,Vi.magFilter=vn,Vi.wrapS=Li,Vi.wrapT=Li,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var sc=class{constructor(t={}){let{canvas:e=Wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=wn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Ml,yl,xl]),g=new Set([wn,Jn,Or,Js,gl,vl]),y=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,x=null,v=[],S=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,F=null,U=null,G=null,$=null;this._outputColorSpace=Yn;let K=0,q=0,nt=null,Q=-1,ct=null,xt=new Xe,It=new Xe,Zt=null,rt=new be(0),Et=0,Ft=e.width,kt=e.height,Tt=1,Wt=null,Ue=null,Kt=new Xe(0,0,Ft,kt),ce=new Xe(0,0,Ft,kt),re=!1,ot=new Gs,pt=new $o,mt=!1,Nt=!1,St=new Qt,ne=new V,Vt=new Xe,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function ye(){return nt===null?Tt:1}let P=i;function Ut(b,B){return e.getContext(b,B)}let Ct,At,st,Gt,zt,Ot,R,M,W,lt,et,_t,yt,it,j,vt,Pt,D,tt,ht,gt,wt,bt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",J,!1),P===null){let B="webgl2";if(P=Ut(B,b),P===null)throw Ut(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(b){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",J,!1),oe("WebGLRenderer: "+b.message),b}function H(){Ct=new W1(P),Ct.init(),gt=new w_(P,Ct),At=new N1(P,Ct,t,gt),st=new E_(P,Ct),At.reversedDepthBuffer&&u&&st.buffers.depth.setReversed(!0),U=P.createFramebuffer(),G=P.createFramebuffer(),$=P.createFramebuffer(),Gt=new $1(P),zt=new h_,Ot=new T_(P,Ct,st,zt,At,gt,Gt),R=new G1(C),M=new X0(P),wt=new I1(P,M),W=new q1(P,M,Gt,wt),lt=new Z1(P,W,M,wt,Gt),D=new Y1(P,At,Ot),j=new D1(zt),et=new c_(C,R,Ct,At,wt,j),_t=new P_(C,zt),yt=new f_,it=new __(Ct),Pt=new P1(C,R,st,lt,p,l),vt=new b_(C,lt,At),bt=new I_(P,Gt,At,st),tt=new L1(P,Ct,Gt),ht=new X1(P,Ct,Gt),Gt.programs=et.programs,C.capabilities=At,C.extensions=Ct,C.properties=zt,C.renderLists=yt,C.shadowMap=vt,C.state=st,C.info=Gt}_!==wn&&(N=new J1(_,e.width,e.height,o,s,r));let dt=new iu(C,P);this.xr=dt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=Ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(b){b===void 0||b===Tt||(Tt=b,this.setSize(Ft,kt,!1))},this.getSize=function(b){return b.set(Ft,kt)},this.setSize=function(b,B,Z=!0){if(dt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=b,kt=B,e.width=Math.floor(b*Tt),e.height=Math.floor(B*Tt),Z===!0&&(e.style.width=b+"px",e.style.height=B+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(Ft*Tt,kt*Tt).floor()},this.setDrawingBufferSize=function(b,B,Z){Ft=b,kt=B,Tt=Z,e.width=Math.floor(b*Z),e.height=Math.floor(B*Z),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(_===wn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xt)},this.getViewport=function(b){return b.copy(Kt)},this.setViewport=function(b,B,Z,X){b.isVector4?Kt.set(b.x,b.y,b.z,b.w):Kt.set(b,B,Z,X),st.viewport(xt.copy(Kt).multiplyScalar(ye()).round())},this.getScissor=function(b){return b.copy(ce)},this.setScissor=function(b,B,Z,X){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,B,Z,X),st.scissor(It.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(b){st.setScissorTest(re=b)},this.setOpaqueSort=function(b){Wt=b},this.setTransparentSort=function(b){Ue=b},this.getClearColor=function(b){return b.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,Z=!0){let X=0;if(b){let A=!1;if(nt!==null){let z=nt.texture.format;A=m.has(z)}if(A){let z=nt.texture.type,k=g.has(z),at=Pt.getClearColor(),ut=Pt.getClearAlpha(),Rt=at.r,jt=at.g,Se=at.b;k?(y[0]=Rt,y[1]=jt,y[2]=Se,y[3]=ut,P.clearBufferuiv(P.COLOR,0,y)):(E[0]=Rt,E[1]=jt,E[2]=Se,E[3]=ut,P.clearBufferiv(P.COLOR,0,E))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",J,!1),N!==null&&N.dispose(),Pt.dispose(),yt.dispose(),it.dispose(),Ot.dispose(),zt.dispose(),R.dispose(),lt.dispose(),W.dispose(),wt.dispose(),bt.dispose(),et.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ri),dt.removeEventListener("sessionend",Yt),hi.stop()};function te(b){b.preventDefault(),kh("WebGLRenderer: Context Lost."),O=!0}function Ht(){kh("WebGLRenderer: Context Restored."),O=!1;let b=Gt.autoReset,B=vt.enabled,Z=vt.autoUpdate,X=vt.needsUpdate,A=vt.type;H(),Gt.autoReset=b,vt.enabled=B,vt.autoUpdate=Z,vt.needsUpdate=X,vt.type=A}function J(b){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let B=b.target;B.removeEventListener("dispose",ae),Me(B)}function Me(b){Ge(b),zt.remove(b)}function Ge(b){let B=zt.get(b).programs;B!==void 0&&(B.forEach(function(Z){et.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,Z,X,A,z){B===null&&(B=_e);let k=A.isMesh&&A.matrixWorld.determinantAffine()<0,at=Xn(b,B,Z,X,A);st.setMaterial(X,k);let ut=Z.index,Rt=1;if(X.wireframe===!0){if(ut=W.getWireframeAttribute(Z),ut===void 0)return;Rt=2}let jt=Z.drawRange,Se=Z.attributes.position,Jt=jt.start*Rt,Ae=(jt.start+jt.count)*Rt;z!==null&&(Jt=Math.max(Jt,z.start*Rt),Ae=Math.min(Ae,(z.start+z.count)*Rt)),ut!==null?(Jt=Math.max(Jt,0),Ae=Math.min(Ae,ut.count)):Se!=null&&(Jt=Math.max(Jt,0),Ae=Math.min(Ae,Se.count));let ln=Ae-Jt;if(ln<0||ln===1/0)return;wt.setup(A,X,at,Z,ut);let Ze,We=tt;if(ut!==null&&(Ze=M.get(ut),We=ht,We.setIndex(Ze)),A.isMesh)X.wireframe===!0?(st.setLineWidth(X.wireframeLinewidth*ye()),We.setMode(P.LINES)):We.setMode(P.TRIANGLES);else if(A.isLine){let On=X.linewidth;On===void 0&&(On=1),st.setLineWidth(On*ye()),A.isLineSegments?We.setMode(P.LINES):A.isLineLoop?We.setMode(P.LINE_LOOP):We.setMode(P.LINE_STRIP)}else A.isPoints?We.setMode(P.POINTS):A.isSprite&&We.setMode(P.TRIANGLES);if(A.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))We.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let On=A._multiDrawStarts,Xt=A._multiDrawCounts,$n=A._multiDrawCount,ze=ut?M.get(ut).bytesPerElement:1,Fs=zt.get(X).currentProgram.getUniforms();for(let Bn=0;Bn<$n;Bn++)Fs.setValue(P,"_gl_DrawID",Bn),We.render(On[Bn]/ze,Xt[Bn])}else if(A.isInstancedMesh)We.renderInstances(Jt,ln,A.count);else if(Z.isInstancedBufferGeometry){let On=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Xt=Math.min(Z.instanceCount,On);We.renderInstances(Jt,ln,Xt)}else We.render(Jt,ln)};function ls(b,B,Z,X){F!==null&&b.isNodeMaterial&&F.setObject(X,b),mt===!0&&j.setState(b,Z,!1),b.transparent===!0&&b.side===Nn&&b.forceSinglePass===!1?(b.side=Ln,b.needsUpdate=!0,pe(b,B,X),b.side=bs,b.needsUpdate=!0,pe(b,B,X),b.side=Nn):pe(b,B,X)}this.compile=function(b,B,Z=null){Z===null&&(Z=b),F!==null&&F.renderStart(b,B,Z),x=it.get(Z),x.init(B),S.push(x),Z.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(x.pushLight(A),A.castShadow&&x.pushShadow(A))}),b!==Z&&b.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(x.pushLight(A),A.castShadow&&x.pushShadow(A))}),x.setupLights(),F!==null&&F.updateLights(x.state.lightsArray),Nt=this.localClippingEnabled,mt=j.init(this.clippingPlanes,Nt),mt===!0&&j.setGlobalState(this.clippingPlanes,B),F!==null&&vt.render(x.state.shadowsArray,Z,B);let X=new Set;return b.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let z=A.material;if(z)if(Array.isArray(z))for(let k=0;k<z.length;k++){let at=z[k];ls(at,Z,B,A),X.add(at)}else ls(z,Z,B,A),X.add(z)}),x=S.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(b,B,Z=null){let X=this.compile(b,B,Z);return new Promise(A=>{function z(){if(X.forEach(function(k){let ut=zt.get(k).currentProgram;(ut===void 0||ut.isReady())&&X.delete(k)}),X.size===0){A(b);return}setTimeout(z,10)}Ct.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let un=null;function qi(b){un&&un(b)}function Ri(){hi.stop()}function Yt(){hi.start()}let hi=new bd;hi.setAnimationLoop(qi),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(b){un=b,dt.setAnimationLoop(b),b===null?hi.stop():hi.start()},dt.addEventListener("sessionstart",Ri),dt.addEventListener("sessionend",Yt),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(b,B);let Z=dt.enabled===!0&&dt.isPresenting===!0,X=N!==null&&(nt===null||Z)&&N.begin(C,nt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(B),B=dt.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,B,nt),x=it.get(b,S.length),x.init(B),x.state.textureUnits=Ot.getTextureUnits(),S.push(x),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pt.setFromArrayCamera(B):ot.setFromProjectionMatrix(St,fi,B.reversedDepth),Nt=this.localClippingEnabled,mt=j.init(this.clippingPlanes,Nt),w=yt.get(b,v.length),w.init(),v.push(w),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let k=C.xr.getDepthSensingMesh();k!==null&&Y(k,B,-1/0,C.sortObjects)}Y(b,B,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(x.state.lightsArray),C.sortObjects===!0&&w.sort(Wt,Ue),xe=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,xe&&Pt.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),mt===!0&&j.beginShadows();let A=x.state.shadowsArray;if(vt.render(A,b,B),mt===!0&&j.endShadows(),(X&&N.hasRenderPass())===!1){let k=w.opaque,at=w.transmissive;if(x.setupLights(),B.isArrayCamera){let ut=B.cameras;if(at.length>0)for(let Rt=0,jt=ut.length;Rt<jt;Rt++){let Se=ut[Rt];Lt(k,at,b,Se)}xe&&Pt.render(b);for(let Rt=0,jt=ut.length;Rt<jt;Rt++){let Se=ut[Rt];ft(w,b,Se,Se.viewport)}}else at.length>0&&Lt(k,at,b,B),xe&&Pt.render(b),ft(w,b,B)}nt!==null&&q===0&&(Ot.updateMultisampleRenderTarget(nt),Ot.updateRenderTargetMipmap(nt)),X&&N.end(C),b.isScene===!0&&b.onAfterRender(C,b,B),wt.resetDefaultState(),Q=-1,ct=null,S.pop(),S.length>0?(x=S[S.length-1],Ot.setTextureUnits(x.state.textureUnits),mt===!0&&j.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,F!==null&&F.renderEnd()};function Y(b,B,Z,X){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)x.pushLight(b),b.castShadow&&x.pushShadow(b);else if(b.isSprite){let k=B.isArrayCamera?pt:ot;if(!b.frustumCulled||b.intersectsFrustum(k)){X&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(St);let at=lt.update(b),ut=b.material;ut.visible&&w.push(b,at,ut,Z,Vt.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let k=B.isArrayCamera?pt:ot;if(!b.frustumCulled||b.intersectsFrustum(k)){let at=lt.update(b),ut=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Vt.copy(at.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(St)),Array.isArray(ut)){let Rt=at.groups;for(let jt=0,Se=Rt.length;jt<Se;jt++){let Jt=Rt[jt],Ae=ut[Jt.materialIndex];Ae&&Ae.visible&&w.push(b,at,Ae,Z,Vt.z,Jt,B)}}else ut.visible&&w.push(b,at,ut,Z,Vt.z,null,B)}}}let z=b.children;for(let k=0,at=z.length;k<at;k++)Y(z[k],B,Z,X)}function ft(b,B,Z,X){let{opaque:A,transmissive:z,transparent:k}=b;x.setupLightsView(Z),mt===!0&&j.setGlobalState(C.clippingPlanes,Z),X&&st.viewport(xt.copy(X)),A.length>0&&ie(A,B,Z),z.length>0&&ie(z,B,Z),k.length>0&&ie(k,B,Z),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Lt(b,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[X.id]===void 0){let Jt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[X.id]=new cn(1,1,{generateMipmaps:!0,type:Jt?dn:wn,minFilter:mi,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let z=x.state.transmissionRenderTarget[X.id],k=X.viewport||xt;z.setSize(k.z*C.transmissionResolutionScale,k.w*C.transmissionResolutionScale);let at=C.getRenderTarget(),ut=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(z),C.getClearColor(rt),Et=C.getClearAlpha(),Et<1&&C.setClearColor(16777215,.5),C.clear(),xe&&Pt.render(Z);let jt=C.toneMapping;C.toneMapping=ki;let Se=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),x.setupLightsView(X),mt===!0&&j.setGlobalState(C.clippingPlanes,X),ie(b,Z,X),Ot.updateMultisampleRenderTarget(z),Ot.updateRenderTargetMipmap(z),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ae=0,ln=B.length;Ae<ln;Ae++){let Ze=B[Ae],{object:We,geometry:On,material:Xt,group:$n}=Ze;if(Xt.side===Nn&&We.layers.test(X.layers)){let ze=Xt.side;Xt.side=Ln,Xt.needsUpdate=!0,he(We,Z,X,On,Xt,$n),Xt.side=ze,Xt.needsUpdate=!0,Jt=!0}}Jt===!0&&(Ot.updateMultisampleRenderTarget(z),Ot.updateRenderTargetMipmap(z))}C.setRenderTarget(at,ut,Rt),C.setClearColor(rt,Et),Se!==void 0&&(X.viewport=Se),C.toneMapping=jt}function ie(b,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let A=0,z=b.length;A<z;A++){let k=b[A],{object:at,geometry:ut,group:Rt}=k,jt=k.material;jt.allowOverride===!0&&X!==null&&(jt=X),at.layers.test(Z.layers)&&he(at,B,Z,ut,jt,Rt)}}function he(b,B,Z,X,A,z){F!==null&&A.isNodeMaterial&&F.setObject(b,A),b.onBeforeRender(C,B,Z,X,A,z),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),A.onBeforeRender(C,B,Z,X,b,z),A.transparent===!0&&A.side===Nn&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,C.renderBufferDirect(Z,B,X,A,b,z),A.side=bs,A.needsUpdate=!0,C.renderBufferDirect(Z,B,X,A,b,z),A.side=Nn):C.renderBufferDirect(Z,B,X,A,b,z),b.onAfterRender(C,B,Z,X,A,z)}function de(b){let B=0;for(let Z of b)Z.texture!==null&&B++;return B}function pe(b,B,Z){B.isScene!==!0&&(B=_e);let X=zt.get(b),A=x.state.lights,z=x.state.shadowsArray,k=A.state.version,at=et.getParameters(b,A.state,z,B,Z,x.state.lightProbeGridArray),ut=et.getProgramCacheKey(at),Rt=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=R.get(b.envMap||X.environment,jt),X.envMapRotation=X.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Rt===void 0&&(b.addEventListener("dispose",ae),Rt=new Map,X.programs=Rt,X.programVariants=new Map);let Se=Rt.get(ut);if(Se!==void 0){if(X.currentProgram===Se&&X.lightsStateVersion===k)return Oe(b,at),Se}else at.uniforms=et.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Z,at),b.onBeforeCompile(at,C),Se=et.acquireProgram(at,ut),Rt.set(ut,Se),X.uniforms=at.uniforms;let Jt=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Jt.clippingPlanes=j.uniform),Oe(b,at),X.needsLights=Un(b),X.lightsStateVersion=k,X.needsLights&&(Jt.ambientLightColor.value=A.state.ambient,Jt.sunLights.value=A.state.sun,Jt.sunLightShadows.value=A.state.sunShadow,Jt.directionalLights.value=A.state.directional,Jt.directionalLightShadows.value=A.state.directionalShadow,Jt.spotLights.value=A.state.spot,Jt.spotLightShadows.value=A.state.spotShadow,Jt.rectAreaLights.value=A.state.rectArea,Jt.ltc_1.value=A.state.rectAreaLTC1,Jt.ltc_2.value=A.state.rectAreaLTC2,Jt.pointLights.value=A.state.point,Jt.pointLightShadows.value=A.state.pointShadow,Jt.hemisphereLights.value=A.state.hemi,Jt.sunShadowMatrix.value=A.state.sunShadowMatrix,Jt.sunShadowCascade.value=A.state.sunShadowCascade,Jt.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Jt.spotLightMatrix.value=A.state.spotLightMatrix,Jt.spotLightMap.value=A.state.spotLightMap,Jt.pointShadowMatrix.value=A.state.pointShadowMatrix),X.numLightProbeGrids=de(x.state.lightProbeGridArray),X.currentProgram=Se,X.uniformsList=null,Se}function He(b,B,Z,X,A){let z=zt.get(b),k=z.currentProgram.id+","+X+","+A,at=z.programVariants.get(k);return at===void 0?(at=pe(b,B,Z),z.programVariants.set(k,at)):(z.currentProgram=at,z.uniformsList=null,z.outputColorSpace=X,z.toneMapping=A),at}function tn(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=zr.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Oe(b,B){let Z=zt.get(b);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Xn(b,B,Z,X,A){B.isScene!==!0&&(B=_e),Ot.resetTextureUnits();let z=B.fog,k=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,at=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Le.workingColorSpace,ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Rt=R.get(X.envMap||k,ut),jt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Se=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Jt=!!Z.morphAttributes.position,Ae=!!Z.morphAttributes.normal,ln=!!Z.morphAttributes.color,Ze=ki;X.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ze=C.toneMapping);let We=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,On=We!==void 0?We.length:0,Xt=zt.get(X),$n=x.state.lights;if(mt===!0&&(Nt===!0||b!==ct)){let Qe=b===ct&&X.id===Q;j.setState(X,b,Qe)}let ze=!1,Fs=!1;X.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==$n.state.version||A.isBatchedMesh&&Xt.batching===!1||!A.isBatchedMesh&&Xt.batching===!0||A.isBatchedMesh&&Xt.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Xt.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Xt.instancing===!1||!A.isInstancedMesh&&Xt.instancing===!0||A.isSkinnedMesh&&Xt.skinning===!1||!A.isSkinnedMesh&&Xt.skinning===!0||A.isInstancedMesh&&Xt.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Xt.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Xt.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Xt.instancingMorph===!1&&A.morphTexture!==null||Xt.envMap!==Rt||X.fog===!0&&Xt.fog!==z||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==j.numPlanes||Xt.numIntersection!==j.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==Se||Xt.morphTargets!==Jt||Xt.morphNormals!==Ae||Xt.morphColors!==ln||Xt.morphTargetsCount!==On||Xt.numLightProbeGrids!==de(x.state.lightProbeGridArray)?ze=!0:(Xt.outputColorSpace!==at||Xt.toneMapping!==Ze)&&(Fs=!0):(ze=!0,Xt.__version=X.version);let Bn=Xt.currentProgram;(ze===!0||Fs===!0)&&(Bn=Fs===!0?He(X,B,A,at,Ze):pe(X,B,A),F&&X.isNodeMaterial&&F.onUpdateProgram(X,Bn,Xt));let to=!1,cs=!1,Us=!1,Be=Bn.getUniforms(),Tn=Xt.uniforms;if(st.useProgram(Bn.program)&&(to=!0,cs=!0,Us=!0),X.id!==Q&&(Q=X.id,cs=!0),to||ct!==b){st.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Be.setValue(P,"projectionMatrix",b.projectionMatrix),Be.setValue(P,"viewMatrix",b.matrixWorldInverse);let mn=Be.map.cameraPosition;mn!==void 0&&mn.setValue(P,ne.setFromMatrixPosition(b.matrixWorld)),At.logarithmicDepthBuffer&&Be.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Be.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),ct!==b&&(ct=b,cs=!0,Us=!0)}if(Xt.needsLights&&($n.state.sunShadowMap.length>0&&Be.setValue(P,"sunShadowMap",$n.state.sunShadowMap,Ot),$n.state.directionalShadowMap.length>0&&Be.setValue(P,"directionalShadowMap",$n.state.directionalShadowMap,Ot),$n.state.spotShadowMap.length>0&&Be.setValue(P,"spotShadowMap",$n.state.spotShadowMap,Ot),$n.state.pointShadowMap.length>0&&Be.setValue(P,"pointShadowMap",$n.state.pointShadowMap,Ot)),A.isSkinnedMesh){Be.setOptional(P,A,"bindMatrix"),Be.setOptional(P,A,"bindMatrixInverse");let Qe=A.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Be.setValue(P,"boneTexture",Qe.boneTexture,Ot))}A.isBatchedMesh&&(Be.setOptional(P,A,"batchingTexture"),Be.setValue(P,"batchingTexture",A._matricesTexture,Ot),Be.setOptional(P,A,"batchingIdTexture"),Be.setValue(P,"batchingIdTexture",A._indirectTexture,Ot),Be.setOptional(P,A,"batchingColorTexture"),A._colorsTexture!==null&&Be.setValue(P,"batchingColorTexture",A._colorsTexture,Ot));let _i=Z.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&D.update(A,Z,Bn),(cs||Xt.receiveShadow!==A.receiveShadow)&&(Xt.receiveShadow=A.receiveShadow,Be.setValue(P,"receiveShadow",A.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Tn.envMapIntensity.value=B.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=N_()),cs){if(Be.setValue(P,"toneMappingExposure",C.toneMappingExposure),Xt.needsLights&&en(Tn,Us),z&&X.fog===!0&&_t.refreshFogUniforms(Tn,z),_t.refreshMaterialUniforms(Tn,X,Tt,kt,x.state.transmissionRenderTarget[b.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Qe=T,mn=0;for(let Ci of x.state.lightProbeGridArray)Ci.texture!==null&&(Qe.textures[mn]=Ci.texture,Qe.min[mn]=Ci.boundingBox.min,Qe.max[mn]=Ci.boundingBox.max,Qe.resolution[mn]=Ci.resolution,Qe.intensity[mn]=Ci.intensity,mn++);for(let Ci in Qe)Qe[Ci].length=mn;Tn.probesSH.value=Qe.textures,Tn.probesMin.value=Qe.min,Tn.probesMax.value=Qe.max,Tn.probesResolution.value=Qe.resolution,Tn.probesIntensity.value=Qe.intensity}zr.upload(P,tn(Xt),Tn,Ot)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zr.upload(P,tn(Xt),Tn,Ot),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Be.setValue(P,"center",A.center),Be.setValue(P,"modelViewMatrix",A.modelViewMatrix),Be.setValue(P,"normalMatrix",A.normalMatrix),Be.setValue(P,"modelMatrix",A.matrixWorld),X.uniformsGroups!==void 0){let Qe=X.uniformsGroups;for(let mn=0,Ci=Qe.length;mn<Ci;mn++){let Cu=Qe[mn];bt.update(Cu,Bn),bt.bind(Cu,Bn)}}return Bn}function en(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Un(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(b,B,Z){let X=zt.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),zt.get(b.texture).__webglTexture=B,zt.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let Z=zt.get(b);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,Z=0){nt=b,K=B,q=Z;let X=null,A=!1,z=!1;if(b){let at=zt.get(b);if(at.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(P.FRAMEBUFFER,at.__webglFramebuffer),xt.copy(b.viewport),It.copy(b.scissor),Zt=b.scissorTest,st.viewport(xt),st.scissor(It),st.setScissorTest(Zt),Q=-1;return}else if(at.__webglFramebuffer===void 0)Ot.setupRenderTarget(b);else if(at.__hasExternalTextures)Ot.rebindTextures(b,zt.get(b.texture).__webglTexture,zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let jt=b.depthTexture;if(at.__boundDepthTexture!==jt){if(jt!==null&&zt.has(jt)&&(b.width!==jt.image.width||b.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(b)}}let ut=b.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(z=!0);let Rt=zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Rt[B])?X=Rt[B][Z]:X=Rt[B],A=!0):b.samples>0&&Ot.useMultisampledRTT(b)===!1?X=zt.get(b).__webglMultisampledFramebuffer:Array.isArray(Rt)?X=Rt[Z]:X=Rt,xt.copy(b.viewport),It.copy(b.scissor),Zt=b.scissorTest}else xt.copy(Kt).multiplyScalar(Tt).round(),It.copy(ce).multiplyScalar(Tt).round(),Zt=re;if(Z!==0&&(X=U),st.bindFramebuffer(P.FRAMEBUFFER,X)&&st.drawBuffers(b,X),st.viewport(xt),st.scissor(It),st.setScissorTest(Zt),A){let at=zt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,at.__webglTexture,Z)}else if(z){let at=B;for(let ut=0;ut<b.textures.length;ut++){let Rt=zt.get(b.textures[ut]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ut,Rt.__webglTexture,Z,at)}}else if(b!==null&&Z!==0){let at=zt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,at.__webglTexture,Z)}Q=-1};function Xi(b){let B=zt.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=At.textureFormatReadable(b.format),B.__typeReadable=At.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,Z,X,A,z,k,at=0){if(!(b&&b.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&k!==void 0&&(ut=ut[k]),Array.isArray(ut)&&(ut=ut[0]),ut){let Rt=st.getBoundFramebuffer(P.READ_FRAMEBUFFER);st.bindFramebuffer(P.READ_FRAMEBUFFER,ut);try{let jt=b.textures[at],Se=jt.format,Jt=jt.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+at);let Ae=Xi(jt);if(Ae.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-X&&Z>=0&&Z<=b.height-A&&P.readPixels(B,Z,X,A,gt.convert(Se),gt.convert(Jt),z)}finally{st.bindFramebuffer(P.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(b,B,Z,X,A,z,k,at=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&k!==void 0&&(ut=ut[k]),Array.isArray(ut)&&(ut=ut[0]),ut)if(B>=0&&B<=b.width-X&&Z>=0&&Z<=b.height-A){let Rt=st.getBoundFramebuffer(P.READ_FRAMEBUFFER);st.bindFramebuffer(P.READ_FRAMEBUFFER,ut);let jt=b.textures[at],Se=jt.format,Jt=jt.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+at);let Ae=Xi(jt);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ln),P.bufferData(P.PIXEL_PACK_BUFFER,z.byteLength,P.STREAM_READ),P.readPixels(B,Z,X,A,gt.convert(Se),gt.convert(Jt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),st.bindFramebuffer(P.READ_FRAMEBUFFER,Rt);let Ze=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Xf(P,Ze,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ln),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,z),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ln),P.deleteSync(Ze),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,Z=0){let X=Math.pow(2,-Z),A=Math.floor(b.image.width*X),z=Math.floor(b.image.height*X),k=B!==null?B.x:0,at=B!==null?B.y:0;Ot.setTexture2D(b,0),st.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,k,at,A,z),st.unbindTexture()},this.copyTextureToTexture=function(b,B,Z=null,X=null,A=0,z=0){let k,at,ut,Rt,jt,Se,Jt,Ae,ln,Ze=b.isCompressedTexture?b.mipmaps[z]:b.image;if(Z!==null)k=Z.max.x-Z.min.x,at=Z.max.y-Z.min.y,ut=Z.isBox3?Z.max.z-Z.min.z:1,Rt=Z.min.x,jt=Z.min.y,Se=Z.isBox3?Z.min.z:0;else{let Be=Math.pow(2,-A);k=Math.floor(b.width*Be),at=Math.floor(b.height*Be),b.isDataArrayTexture?ut=Ze.depth:b.isData3DTexture?ut=Math.floor(Ze.depth*Be):ut=1,Rt=0,jt=0,Se=0}X!==null?(Jt=X.x,Ae=X.y,ln=X.z):(Jt=0,Ae=0,ln=0);let We=gt.convert(B.format),On=gt.convert(B.type),Xt;B.isData3DTexture?(Ot.setTexture3D(B,0),Xt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ot.setTexture2DArray(B,0),Xt=P.TEXTURE_2D_ARRAY):(Ot.setTexture2D(B,0),Xt=P.TEXTURE_2D),st.activeTexture(P.TEXTURE0),st.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),st.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),st.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let $n=st.getParameter(P.UNPACK_ROW_LENGTH),ze=st.getParameter(P.UNPACK_IMAGE_HEIGHT),Fs=st.getParameter(P.UNPACK_SKIP_PIXELS),Bn=st.getParameter(P.UNPACK_SKIP_ROWS),to=st.getParameter(P.UNPACK_SKIP_IMAGES);st.pixelStorei(P.UNPACK_ROW_LENGTH,Ze.width),st.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ze.height),st.pixelStorei(P.UNPACK_SKIP_PIXELS,Rt),st.pixelStorei(P.UNPACK_SKIP_ROWS,jt),st.pixelStorei(P.UNPACK_SKIP_IMAGES,Se);let cs=b.isDataArrayTexture||b.isData3DTexture,Us=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let Be=zt.get(b),Tn=zt.get(B),_i=zt.get(Be.__renderTarget),Qe=zt.get(Tn.__renderTarget);st.bindFramebuffer(P.READ_FRAMEBUFFER,_i.__webglFramebuffer),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let mn=0;mn<ut;mn++)cs&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,zt.get(b).__webglTexture,A,Se+mn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,zt.get(B).__webglTexture,z,ln+mn)),P.blitFramebuffer(Rt,jt,Rt+k,jt+at,Jt,Ae,Jt+k,Ae+at,P.DEPTH_BUFFER_BIT,P.NEAREST);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(A!==0||b.isRenderTargetTexture||zt.has(b)){let Be=zt.get(b),Tn=zt.get(B);st.bindFramebuffer(P.READ_FRAMEBUFFER,G),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,$);for(let _i=0;_i<ut;_i++)cs?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.__webglTexture,A,Se+_i):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Be.__webglTexture,A),Us?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tn.__webglTexture,z,ln+_i):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tn.__webglTexture,z),A!==0?P.blitFramebuffer(Rt,jt,Rt+k,jt+at,Jt,Ae,Jt+k,Ae+at,P.COLOR_BUFFER_BIT,P.NEAREST):Us?P.copyTexSubImage3D(Xt,z,Jt,Ae,ln+_i,Rt,jt,k,at):P.copyTexSubImage2D(Xt,z,Jt,Ae,Rt,jt,k,at);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Us?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Xt,z,Jt,Ae,ln,k,at,ut,We,On,Ze.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Xt,z,Jt,Ae,ln,Ze.width,Ze.height,ut,We,Ze.data):P.texSubImage3D(Xt,z,Jt,Ae,ln,k,at,ut,We,On,Ze):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,z,Jt,Ae,k,at,We,On,Ze.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,z,Jt,Ae,Ze.width,Ze.height,We,Ze.data):P.texSubImage2D(P.TEXTURE_2D,z,Jt,Ae,k,at,We,On,Ze);st.pixelStorei(P.UNPACK_ROW_LENGTH,$n),st.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ze),st.pixelStorei(P.UNPACK_SKIP_PIXELS,Fs),st.pixelStorei(P.UNPACK_SKIP_ROWS,Bn),st.pixelStorei(P.UNPACK_SKIP_IMAGES,to),z===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(Xt),st.unbindTexture()},this.initRenderTarget=function(b){zt.get(b).__webglFramebuffer===void 0&&Ot.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ot.setTextureCube(b,0):b.isData3DTexture?Ot.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ot.setTexture2DArray(b,0):Ot.setTexture2D(b,0),st.unbindTexture()},this.resetState=function(){K=0,q=0,nt=null,st.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var I=(n,t,e)=>new V(n,t,e);function nn(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var we=(n,t,e)=>n+(t-n)*e,Pe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ee=(n,t,e)=>{let i=Pe((e-n)/(t-n));return i*i*(3-2*i)},Vr=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function yn(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return we(we(Vr(e,i),Vr(e+1,i),a),we(Vr(e,i+1),Vr(e+1,i+1),a),o)}var L=(n=0,t=0,e=0,i=0,s=0,r=0,a=1)=>new Qt().compose(I(n,t,e),new In().setFromEuler(new Oi(i,s,r,"YXZ")),Array.isArray(a)?I(...a):I(a,a,a));function As(n,t,e,i){let s=new an;return s.setAttribute("position",new De(n,3)),s.setAttribute("uv",new De(e,2)),s.setIndex(i),t?s.setAttribute("normal",new De(t,3)):s.computeVertexNormals(),s}var Dd=1;function Dt(n,t,e,i=.006,s=-1){i=Math.min(i,n*.49,t*.49,e*.49);let r=[n/2,t/2,e/2],a=[],o=[],l=[],c=[],h=s<0?n>=t&&n>=e?0:t>=e?1:2:s,f=Vr(Dd,1.7)*9,u=Vr(Dd++,5.3)*9,d=i>.02?[0,.3,1]:[0,1];for(let p=0;p<3;p++)for(let _ of[-1,1]){let m=(p+1)%3,g=(p+2)%3,y=a.length/3,E=v=>{let S=[];for(let N of d)S.push(-r[v]+i*N);for(let N of[...d].reverse())S.push(r[v]-i*N);return S},T=E(m),w=E(g),x=T.length;for(let v of w)for(let S of T){let N=[0,0,0];N[p]=_*r[p],N[m]=S,N[g]=v;let C=N.map((K,q)=>Pe(K,-r[q]+i,r[q]-i)),O=N.map((K,q)=>K-C[q]),F=Math.hypot(...O)||1;O=O.map(K=>K/F),a.push(...C.map((K,q)=>K+O[q]*i)),o.push(...O);let U=[0,1,2].filter(K=>K!==p),G=U.includes(h)?h:U[0],$=U[0]===G?U[1]:U[0];l.push(N[G]+f,N[$]+u)}for(let v=0;v<x-1;v++)for(let S=0;S<x-1;S++){let N=y+v*x+S;_>0?c.push(N,N+1,N+x+1,N,N+x+1,N+x):c.push(N,N+x+1,N+1,N,N+x,N+x+1)}}return As(a,o,l,c)}function Gr(n,t=6){let e=[];for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1],a=s[2]||!i?s:n[i-1],o=r[2]||i+2>=n.length?r:n[i+2];for(let l=0;l<t;l++){let c=l/t,h=c*c,f=h*c;e.push([0,1].map(u=>.5*(2*s[u]+(r[u]-a[u])*c+(2*a[u]-5*s[u]+4*r[u]-o[u])*h+(3*s[u]-a[u]-3*r[u]+o[u])*f)))}}return e.push(n.at(-1).slice(0,2)),e.map(i=>[Math.max(i[0],0),i[1]])}function $t(n,t=32,e=6,i=null){let s=Gr(n,e).filter((p,_,m)=>!_||Math.hypot(p[0]-m[_-1][0],p[1]-m[_-1][1])>1e-6),r=[],a=[];for(let p=0;p<s.length-1;p++){let _=s[p+1][0]-s[p][0],m=s[p+1][1]-s[p][1],g=Math.hypot(_,m);a.push([m/g,-_/g,g])}let o=0;for(let p=0;p<s.length;p++){let _=a[p-1]||a[p],m=a[p]||_;if(p&&(o+=_[2]),_[0]*m[0]+_[1]*m[1]<.64)r.push([s[p],_,o],[s[p],m,o]);else{let g=_[0]+m[0],y=_[1]+m[1],E=Math.hypot(g,y);r.push([s[p],[g/E,y/E],o])}}let l=[],c=[],h=[],f=[],u=Math.max(...s.map(p=>p[0]));for(let[p,_,m]of r)for(let g=0;g<=t;g++){let y=g/t*Math.PI*2,E=Math.cos(y),T=Math.sin(y),w=i?p[0]*i(y,p[1]):p[0];l.push(w*E,p[1],w*T),c.push(_[0]*E,_[1],_[0]*T),h.push(m,y*u)}for(let p=0;p<r.length-1;p++)for(let _=0;_<t;_++){let m=p*(t+1)+_;f.push(m,m+t+1,m+1,m+1,m+t+1,m+t+2)}let d=As(l,c,h,f);return i&&D_(d,r.length,t),d}function D_(n,t,e){n.computeVertexNormals();let i=n.attributes.normal;for(let s=0;s<t;s++){let r=s*(e+1),a=r+e,o=I(i.getX(r)+i.getX(a),i.getY(r)+i.getY(a),i.getZ(r)+i.getZ(a)).normalize();i.setXYZ(r,o.x,o.y,o.z),i.setXYZ(a,o.x,o.y,o.z)}}function qt(n,t=.01,e=8,i=6,s=!1){let r=new vs(n.map(p=>p.isVector3?p:I(...p)),s),a=Math.max(2,(n.length-(s?0:1))*i),o=r.computeFrenetFrames(a,s),l=[],c=[],h=[],f=[],u=r.getLength(),d=typeof t=="function"?t:()=>t;for(let p=0;p<=a;p++){let _=r.getPointAt(p/a),m=d(p/a);for(let g=0;g<=e;g++){let y=g/e*6.2831853,E=o.normals[p%(a+1)].clone().multiplyScalar(Math.cos(y)).addScaledVector(o.binormals[p],Math.sin(y));l.push(_.x+E.x*m,_.y+E.y*m,_.z+E.z*m),c.push(E.x,E.y,E.z),h.push(p/a*u,y*.02)}}for(let p=0;p<a;p++)for(let _=0;_<e;_++){let m=p*(e+1)+_;f.push(m,m+1,m+e+1,m+1,m+e+2,m+e+1)}return As(l,c,h,f)}var Je=(n,t=16,e=10)=>{let i=new $s(n,t,e);return i.attributes.uv.array.forEach((s,r,a)=>a[r]=s*n*4),i},hn=(n,t,e=8,i=32,s=Math.PI*2)=>{let r=new La(n,t,e,i,s);return r.attributes.uv.array.forEach((a,o,l)=>l[o]=o%2?a*.05:a*n*6),r};function Rn(n,t,e,i=!1,s=3){let r=Gr(n,s),a=t.length,o=[],l=[],c=[],h=[0];for(let d=1;d<r.length;d++)h.push(h[d-1]+Math.hypot(r[d][0]-r[d-1][0],r[d][1]-r[d-1][1]));let f=i?a:a-1,u=0;for(let d=0;d<f;d++){let p=t[d],_=t[(d+1)%a],m=_.clone().sub(p),g=m.length();m.normalize();let y=I(0,0,0).crossVectors(m,e).normalize(),E=(S,N)=>{if(!S||!N)return y.clone();let C=I(0,0,0).crossVectors(S,e).normalize(),O=I(0,0,0).crossVectors(N,e).normalize(),F=C.add(O),U=F.lengthSq();return U<1e-6?y.clone():F.multiplyScalar(2/U)},T=S=>(i?t[(S+1+a)%a].clone().sub(t[(S+a)%a]):S<0||S>=a-1?null:t[S+1].clone().sub(t[S]))?.normalize(),w=E(T(d-1),m),x=E(m,T(d+1)),v=o.length/3;r.forEach((S,N)=>{for(let[C,O,F]of[[p,w,u],[_,x,u+g]])o.push(C.x+O.x*S[0]+e.x*S[1],C.y+O.y*S[0]+e.y*S[1],C.z+O.z*S[0]+e.z*S[1]),l.push(F,h[N]+d*1.37)});for(let S=0;S<r.length-1;S++){let N=v+S*2;c.push(N,N+1,N+2,N+1,N+3,N+2)}u+=g}return As(o,null,l,c)}function ge(n,t,e,i=!1){let s=[],r=[],a=[];for(let o=0;o<=t;o++)for(let l=0;l<=n;l++){let c=e(l/n,o/t);s.push(c[0],c[1],c[2]),r.push(c[3]??l/n,c[4]??o/t)}for(let o=0;o<t;o++)for(let l=0;l<n;l++){let c=o*(n+1)+l;i?a.push(c,c+n+1,c+1,c+1,c+n+1,c+n+2):a.push(c,c+1,c+n+1,c+1,c+n+2,c+n+1)}return As(s,null,r,a)}var gi=(n,t,e=1,i=1)=>ge(1,1,(s,r)=>[(s-.5)*n,(r-.5)*t,0,s*e,r*i]);function Rs(n,t,e,i){let s=e.map((w,x)=>w-t[x]),r=Math.max(...s)/i,a=s.map(w=>Math.ceil(w/r)+2),o=a[0],l=a[1],c=a[2],h=new Float32Array(o*l*c),f=new Int32Array(o*l*c).fill(-1),u=(w,x,v)=>(v*l+x)*o+w,d=(w,x)=>t[x]+(w-.5)*r;for(let w=0;w<c;w++)for(let x=0;x<l;x++)for(let v=0;v<o;v++)h[u(v,x,w)]=n(d(v,0),d(x,1),d(w,2));let p=[],_=[],m=[],g=[],y=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],E=r*.4;for(let w=0;w<c-1;w++)for(let x=0;x<l-1;x++)for(let v=0;v<o-1;v++){let S=[],N=0;for(let nt=0;nt<8;nt++)S[nt]=h[u(v+(nt&1),x+(nt>>1&1),w+(nt>>2))],S[nt]<0&&(N|=1<<nt);if(!N||N===255)continue;let C=0,O=0,F=0,U=0;for(let[nt,Q]of y)if((N>>nt&1)!==(N>>Q&1)){let ct=S[nt]/(S[nt]-S[Q]);C+=we(nt&1,Q&1,ct),O+=we(nt>>1&1,Q>>1&1,ct),F+=we(nt>>2,Q>>2,ct),U++}C=d(v,0)+C/U*r,O=d(x,1)+O/U*r,F=d(w,2)+F/U*r,f[u(v,x,w)]=p.length/3,p.push(C,O,F),m.push(O,C);let G=n(C+E,O,F)-n(C-E,O,F),$=n(C,O+E,F)-n(C,O-E,F),K=n(C,O,F+E)-n(C,O,F-E),q=Math.hypot(G,$,K)||1;_.push(G/q,$/q,K/q)}let T=(w,x,v,S,N)=>{w<0||x<0||v<0||S<0||(N?g.push(w,x,v,w,v,S):g.push(w,v,x,w,S,v))};for(let w=1;w<c-1;w++)for(let x=1;x<l-1;x++)for(let v=1;v<o-1;v++){let S=h[u(v,x,w)]<0;S!==h[u(v+1,x,w)]<0&&T(f[u(v,x-1,w-1)],f[u(v,x,w-1)],f[u(v,x,w)],f[u(v,x-1,w)],S),S!==h[u(v,x+1,w)]<0&&T(f[u(v-1,x,w-1)],f[u(v-1,x,w)],f[u(v,x,w)],f[u(v,x,w-1)],S),S!==h[u(v,x,w+1)]<0&&T(f[u(v-1,x-1,w)],f[u(v,x-1,w)],f[u(v,x,w)],f[u(v-1,x,w)],S)}return As(p,_,m,g)}var Cn=(n,t,e)=>{let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25},vi=(n,t,e)=>-Cn(-n,-t,e),Dn=class{constructor(){this.parts=new Map,this.stack=[new Qt]}get top(){return this.stack.at(-1)}push(t){this.stack.push(this.top.clone().multiply(t))}pop(){this.stack.pop()}at(t,e){this.push(t),e(),this.pop()}add(t,e,i,s=1){return(this.parts.get(t)||this.parts.set(t,[]).get(t)).push([e,i?this.top.clone().multiply(i):this.top.clone(),typeof s=="number"?[s,s,s]:s]),this}chunks(t,e=10){let i=new Map,s=new V;for(let r of this.parts.get(t)){let a=r[0].attributes.position;s.fromBufferAttribute(a,a.count>>1).applyMatrix4(r[1]);let o=Math.floor((s.z+22)/e)+(s.y>3.9&&s.x>4?100:0);(i.get(o)||i.set(o,[]).get(o)).push(r)}return[...i.values()].map(r=>this.build(t,r))}build(t,e=this.parts.get(t)||[]){let i=0,s=0;for(let[p]of e)i+=p.attributes.position.count,s+=p.index.count;let r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Float32Array(i*2),l=new Float32Array(i*3),c=new Uint32Array(s),h=new ue,f=0,u=0;for(let[p,_,m]of e){let g=p.attributes.position.array,y=p.attributes.normal.array,E=_.elements,T=h.getNormalMatrix(_).elements,w=p.attributes.position.count,x=p.attributes.color?.array;for(let N=0;N<w;N++){let C=N*3,O=(f+N)*3,F=g[C],U=g[C+1],G=g[C+2],$=y[C],K=y[C+1],q=y[C+2];r[O]=E[0]*F+E[4]*U+E[8]*G+E[12],r[O+1]=E[1]*F+E[5]*U+E[9]*G+E[13],r[O+2]=E[2]*F+E[6]*U+E[10]*G+E[14];let nt=T[0]*$+T[3]*K+T[6]*q,Q=T[1]*$+T[4]*K+T[7]*q,ct=T[2]*$+T[5]*K+T[8]*q,xt=Math.hypot(nt,Q,ct)||1;a[O]=nt/xt,a[O+1]=Q/xt,a[O+2]=ct/xt,l[O]=m[0]*(x?x[C]:1),l[O+1]=m[1]*(x?x[C+1]:1),l[O+2]=m[2]*(x?x[C+2]:1)}o.set(p.attributes.uv.array,f*2);let v=p.index.array,S=_.determinant()<0;for(let N=0;N<v.length;N+=3)c[u++]=v[N]+f,c[u++]=v[N+(S?2:1)]+f,c[u++]=v[N+(S?1:2)]+f;f+=w}let d=new an;return d.setAttribute("position",new Ce(r,3)),d.setAttribute("normal",new Ce(a,3)),d.setAttribute("uv",new Ce(o,2)),d.setAttribute("color",new Ce(l,3)),d.setIndex(new Ce(c,1)),d}};var oc={title:"Opera Game",white:"P. Morphy",black:"Duke & Count",year:1858,moves:"e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#"},Fd=[{id:"evergreen",white:"A. Anderssen",black:"J. Dufresne",year:1852,stop:37,moves:"e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1"},{id:"reti",white:"R. R\xE9ti",black:"S. Tartakower",year:1910,stop:20,moves:"e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4 Qd8+ Kxd8 Bg5+ Kc7 Bd8#"},{id:"lasker",white:"Em. Lasker",black:"J. Bauer",year:1889,stop:33,moves:"f4 d5 e3 Nf6 b3 e6 Bb2 Be7 Bd3 b6 Nf3 Bb7 Nc3 Nbd7 O-O O-O Ne2 c5 Ng3 Qc7 Ne5 Nxe5 Bxe5 Qc6 Qe2 a6 Nh5 Nxh5 Bxh7+ Kxh7 Qxh5+ Kg8 Bxg7"},{id:"steinitz",white:"W. Steinitz",black:"C. von Bardeleben",year:1895,stop:43,moves:"e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 d5 exd5 Nxd5 O-O Be6 Bg5 Be7 Bxd5 Bxd5 Nxd5 Qxd5 Bxe7 Nxe7 Re1 f6 Qe2 Qd7 Rac1 c6 d5 cxd5 Nd4 Kf7 Ne6 Rhc8 Qg4 g6 Ng5+ Ke8 Rxe7+"},{id:"rubinstein",white:"G. Rotlewi",black:"A. Rubinstein",year:1907,stop:44,moves:"d4 d5 Nf3 e6 e3 c5 c4 Nc6 Nc3 Nf6 dxc5 Bxc5 a3 a6 b4 Bd6 Bb2 O-O Qd2 Qe7 Bd3 dxc4 Bxc4 b5 Bd3 Rd8 Qe2 Bb7 O-O Ne5 Nxe5 Bxe5 f4 Bc7 e4 Rac8 e5 Bb6+ Kh1 Ng4 Be4 Qh4 g3 Rxc3"},{id:"pillsbury",white:"H. Pillsbury",black:"Em. Lasker",year:1896,stop:34,moves:"d4 d5 c4 e6 Nc3 Nf6 Nf3 c5 Bg5 cxd4 Qxd4 Nc6 Qh4 Be7 O-O-O Qa5 e3 Bd7 Kb1 h6 cxd5 exd5 Nd4 O-O Bxf6 Bxf6 Qh5 Nxd4 exd4 Be6 f4 Rac8 f5 Rxc3"},{id:"legal",white:"de L\xE9gal",black:"Saint-Brie",year:1750,stop:13,moves:"e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#"},{id:"edlasker",white:"Ed. Lasker",black:"G. A. Thomas",year:1912,stop:28,moves:"d4 e6 Nf3 f5 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 e4 fxe4 Nxe4 b6 Ne5 O-O Bd3 Bb7 Qh5 Qe7 Qxh7+ Kxh7 Nxf6+ Kh6 Neg4+ Kg5 h4+ Kf4"},{id:"marshall",white:"S. Levitsky",black:"F. Marshall",year:1912,stop:46,moves:"d4 e6 e4 d5 Nc3 c5 Nf3 Nc6 exd5 exd5 Be2 Nf6 O-O Be7 Bg5 O-O dxc5 Be6 Nd4 Bxc5 Nxe6 fxe6 Bg4 Qd6 Bh3 Rae8 Qd2 Bb4 Bxf6 Rxf6 Rad1 Qc5 Qe2 Bxc3 bxc3 Qxc3 Rxd5 Nd4 Qh5 Ref8 Re5 Rh6 Qg5 Rxh3 Rc5 Qg3"},{id:"paulsen",white:"L. Paulsen",black:"P. Morphy",year:1857,stop:34,moves:"e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Re8 Nxc6 dxc6 Bc4 b5 Be2 Nxe4 Nxe4 Rxe4 Bf3 Re6 c3 Qd3 b4 Bb6 a4 bxa4 Qxa4 Bd7 Ra2 Rae8 Qa6 Qxf3"},{id:"zukertort",white:"J. Zukertort",black:"J. Blackburne",year:1883,stop:55,moves:"c4 e6 e3 Nf6 Nf3 b6 Be2 Bb7 O-O d5 d4 Bd6 Nc3 O-O b3 Nbd7 Bb2 Qe7 Nb5 Ne4 Nxd6 cxd6 Nd2 Ndf6 f3 Nxd2 Qxd2 dxc4 Bxc4 d5 Bd3 Rfc8 Rae1 Rc7 e4 Rac8 e5 Ne8 f4 g6 Re3 f5 exf6 Nxf6 f5 Ne4 Bxe4 dxe4 fxg6 Rc2 gxh7+ Kh8 d5+ e5 Qb4"},{id:"mcdonnell",white:"A. McDonnell",black:"L. de La Bourdonnais",year:1834,stop:74,moves:"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nxc6 bxc6 Bc4 Nf6 Bg5 Be7 Qe2 d5 Bxf6 Bxf6 Bb3 O-O O-O a5 exd5 cxd5 Rd1 d4 c4 Qb6 Bc2 Bb7 Nd2 Rae8 Ne4 Bd8 c5 Qc6 f3 Be7 Rac1 f5 Qc4+ Kh8 Ba4 Qh6 Bxe8 fxe4 c6 exf3 Rc2 Qe3+ Kh1 Bc8 Bd7 f2 Rf1 d3 Rc3 Bxd7 cxd7 e4 Qc8 Bd8 Qc4 Qe1 Rc1 d2 Qc5 Rg8 Rd1 e3 Qc3 Qxd1 Rxd1 e2"},{id:"adjourned",white:"P. Morphy",black:"A. Anderssen",year:1858,stop:21,moves:"e4 e5 Nf3 Nc6 Bb5 Nf6 d4 Nxd4 Nxd4 exd4 e5 c6 O-O cxb5 Bg5 Be7 exf6 Bxf6 Re1+ Kf8 Bxf6"}],Ud={id:"immortal",white:"A. Anderssen",black:"L. Kieseritzky",year:1851,stop:35,moves:"e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6"};var me={x0:-7,x1:7,z0:-22,z1:18,spring:7,rise:3.2},Fe={w:2.3,sill:.62,spring:4.6,depth:.55},ss=Array.from({length:10},(n,t)=>-20+t*4),Ve={x:4.9,y:4.05,t:.28,z0:-22,z1:11.6},ni={x0:5.55,x1:6.95,zTop:11.6,zBot:17.2,n:22},sn={z:-16,h:.45,x:4.6},$a={z:0,w:1.5,h:1.15},jn={w:1.5,d:.94,h:.76},Mn={x:-5.25,z:0},wi=F_([-.86,.415,-.2]);function F_(n){let t=Math.hypot(...n);return n.map(e=>e/t)}var lc=n=>me.spring+me.rise*Math.sqrt(Math.max(0,1-(n/me.x1)**2)),U_=["mitten","coffee","envelope","glasses","crane","letter","tipped","watch","plate","scarf","postcard","newspaper","flask"],on=[];{let n=[-12,-8,-4,0,4,8,12],t=0,e=["evergreen","reti","steinitz","lasker","rubinstein","marshall","legal","pillsbury","paulsen","edlasker","zukertort","adjourned","mcdonnell"];for(let i of[-1,1])for(let s of n){if(i===-1&&s===0){on.push({hero:!0,x:Mn.x,z:Mn.z,y:0,rot:0,game:oc,story:"hero",lamp:[.54,-.22],flip:1});continue}let r=e[t],a=U_[t];t++;let o=l=>{let c=Math.sin(t*91.7+l*47.3)*43758.5;return(c-Math.floor(c))*2-1};on.push({x:i*3.7+o(1)*.07,z:s+o(2)*.08,y:0,rot:o(3)*.03,game:Fd.find(l=>l.id===r),story:a,lamp:[(t%3===1?-1:1)*(.55+o(4)*.02),(t%2?-1:1)*.2+o(5)*.05],flip:t%4===2?-1:1,warmth:o(6),dim:.78+.18*o(7)})}on.push({stage:!0,x:0,z:-18.1,y:sn.h,rot:0,game:Ud,story:"champion",lamp:[.55,.2],flip:1,warmth:0,dim:.95})}var rs=.45,li=[];on.forEach((n,t)=>{let e=Math.cos(n.rot),i=Math.sin(n.rot),[s,r]=n.lamp,a=n.warmth??0,o=n.hero?1.05:n.dim;n.lampPos=[n.x+s*e+r*i,n.y+jn.h+rs,n.z-s*i+r*e],li.push({type:1,tile:t,p:n.lampPos,c:[.46*o,(.262+.015*a)*o,(.116+.018*a)*o],r:4.2,size:.05})});var Od=(n,t,e,i=.012)=>li.push({type:2,p:n,c:[.62*t,.29*t,.085*t],r:e,size:i}),cc=(n,t,e,i=.05)=>li.push({type:0,p:n,c:[.62*t,.33*t,.13*t],r:e,size:i}),Cs=[Mn.x-.53,jn.h+.265,Mn.z-.27];Od(Cs,.09,2.2);Od([me.x1-.62,.55,$a.z],1.7,7.5,.22);var tr=[];for(let n of[-18,-10,-6,-2,2,6,10,14])tr.push({x:-6.72,y:2.75,z:n,s:1,k:.2});for(let n of[-14,-6,-2.6,2.6,6,10])tr.push({x:6.7,y:2.3,z:n,s:-1,k:.2});for(let n of[-1.72,1.72])tr.push({x:n,y:2.5,z:me.z1-.06,s:0,ry:Math.PI,k:.32});for(let n of[-2.35,2.35])tr.push({x:n,y:2.9,z:me.z0+.08,s:0,ry:0,k:.26});tr.forEach((n,t)=>cc([n.x+n.s*.12,n.y+.14,n.z+(n.s?0:n.ry?-.13:.13)],n.k*(.85+.3*(t*7%5/5)),3.4));var su=[[0,5.7,-10],[0,5.7,-1],[0,5.7,8]];su.forEach(n=>cc([n[0],n[1]+.1,n[2]],1,7.5,.3));var ru=[[6,Ve.y+1.35,-9],[6,Ve.y+1.35,1],[6,Ve.y+1.35,8.6]];ru.forEach(n=>cc(n,.3,4));var O_=[0,4.75,me.z0+1];cc(O_,1.7,6,.1);var hc={x:6.55,y:6.98,c:[.2,.108,.046]},Ya={n:[36,26,96],min:[-7,0,-22],max:[7,10.4,18]};var B_=`
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p+n+7.1)); }
float vn(vec2 p, vec2 per){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); 
  return mix(mix(h21(mod(i,per)),h21(mod(i+vec2(1,0),per)),f.x),mix(h21(mod(i+vec2(0,1),per)),h21(mod(i+1.,per)),f.x),f.y); }
float fbm(vec2 p, vec2 per, int o){ float s=0.,a=.5; for(int i=0;i<o;i++){ s+=a*vn(p,per); p*=2.; per*=2.; a*=.5; p+=per*.0; } return s/(1.-pow(.5,float(o))); }
vec3 voro(vec2 p, vec2 per){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; float id=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),o=h22(mod(i+g,per)); float d=length(g+o-f); if(d<a){b=a;a=d;id=h21(mod(i+g,per)+3.);}else if(d<b)b=d; } return vec3(a,b,id); }
`,z_={wood:`float w = fbm(u*vec2(2.,5.), vec2(2.,5.), 4); float fig = fbm(u*vec2(3.,9.)+w*.7, vec2(3.,9.), 3);
    float ring = .5+.5*sin(6.2831*(u.y*14. + (w-.5)*7. )); ring = pow(ring,1.6);
    float fib = vn(u*vec2(12.,420.), vec2(12.,420.))*.6 + vn(u*vec2(30.,900.), vec2(30.,900.))*.4;
    float pr = vn(u*vec2(46.,520.), vec2(46.,520.)); float pore = smoothstep(.80,.9,pr)*smoothstep(.35,.6,vn(u*vec2(8.,60.),vec2(8.,60.)));
    float t = .20 + .17*ring + .42*fig + .24*fib - .32*pore; return vec4(t, .45*fib+.4*fig, .5+.12*fib-.55*pore, 1.-.35*pore);`,brass:`float s=0.; for(int i=0;i<5;i++){ float fi=float(i); vec2 f = i==0?vec2(3.,240.):i==1?vec2(260.,4.):i==2?vec2(5.,410.):i==3?vec2(330.,3.):vec2(2.,600.); s += smoothstep(.86,.97,vn(u*f+fi*0.,f))*.35; }
    float c = fbm(u*6.,vec2(6.),5), sm = fbm(u*vec2(17.),vec2(17.),3); float ox = smoothstep(.56,.78,c); return vec4(1.-ox*.55-.12*sm, .25*sm+.65*ox+.35*s, .5+.05*sm-.12*s, 1.-ox*.3);`,velvet:"float f = vn(u*vec2(190.),vec2(190.))*.5+vn(u*vec2(410.,330.),vec2(410.,330.))*.5; float p = fbm(u*5.,vec2(5.),4); return vec4(.35+.45*f+.3*(p-.5), .5+.4*f, .45*f+.3*vn(u*90.,vec2(90.)), .75+.25*f);",velvetB:"return vec4(0);",linen:`vec2 q=u*150.; vec2 i=floor(q), f=fract(q)-.5; float ov=mod(i.x+i.y,2.); float th = ov<.5 ? sqrt(max(0.,1.-3.2*f.y*f.y))*(.75+.25*cos(f.x*3.14)) : sqrt(max(0.,1.-3.2*f.x*f.x))*(.75+.25*cos(f.y*3.14));
    float sl = vn(vec2(q.x*.12,i.y),vec2(18.,150.))*.5+vn(vec2(i.x,q.y*.12),vec2(150.,18.))*.5; 
    vec2 dm = fract(u*2.)-.5; float r=length(dm), an=atan(dm.y,dm.x); float pet = smoothstep(.02,-.02, r-.30-.09*cos(an*6.)); pet *= smoothstep(-.02,.02, r-.19-.06*cos(an*6.+3.14)); vec2 dc=abs(dm)-.5; float st = smoothstep(.02,-.02, length(dc)-.07-.035*cos(atan(dc.y,dc.x)*8.)); float dam=max(pet,st);
    return vec4(.22+.22*sl+.16*th+.36*dam, mix(.75,.25,dam), .25*th+.12*sl, .72+.28*th);`,plaster:"float a=fbm(u*5.,vec2(5.),6), b=fbm(u*40.,vec2(40.),3); return vec4(.3+.6*a, .3+.5*b, .4*b+.3*a, 1.);",marble:"float w=fbm(u*3.,vec2(3.),6); float v=abs(sin(6.2831*(u.x*2.+u.y*1.+w*2.6))); v=pow(1.-v,7.); float v2=pow(1.-abs(2.*fbm(u*6.+w,vec2(6.),5)-1.),16.); return vec4(clamp(.25*w+v*.8+v2*.45,0.,1.), .4*w, .5, 1.);",leather:"vec3 v=voro(u*70.,vec2(70.)); float c=smoothstep(0.,.35,v.y-v.x); float w=fbm(u*4.,vec2(4.),5); return vec4(.25+.5*w+.15*c, .3+.6*w, .55*c, .7+.3*c);",paper:"float a=fbm(u*8.,vec2(8.),5), f=vn(u*vec2(240.,190.),vec2(240.,190.)); return vec4(.5+.35*a+.12*f, .6, .16*f+.2*a, 1.);",smooth:"float a=fbm(u*5.,vec2(5.),5); return vec4(.4+.4*a, .4*a+.2*vn(u*60.,vec2(60.)), .5, 1.);",frost:`float s=0.; vec2 p=u; float w=fbm(u*6.,vec2(6.),5); for(int i=0;i<3;i++){ float k=5.*pow(2.,float(i)); vec3 v=voro(u*k+w*1.4*0.+vec2(0.),vec2(k)); float an=v.z*6.28; vec2 q=fract(u*k)-.5; float ed=v.y-v.x; float fern=pow(abs(sin((ed*9.+w*8.+an)*(2.+float(i)))),6.); s+=(1.-smoothstep(0.,.16,ed))*.6+fern*.28; }
    return vec4(clamp(s*.55,0.,1.), w, s*.3, fbm(u*3.+.5,vec2(3.),6));`,carpet:"float a=vn(u*vec2(170.,210.),vec2(170.,210.)), b=fbm(u*4.,vec2(4.),4), c=vn(u*vec2(60.,240.),vec2(60.,240.)); return vec4(.3+.5*a+.35*(b-.5), .8, .55*a+.3*c, .6+.4*a);"};async function Bd(n,t=1024){let e=new di,i=new pi(-1,1,1,-1,0,1),s=new Ne(new Kn(2,2));e.add(s),s.frustumCulled=!1;let r=Math.min(8,n.capabilities.getMaxAnisotropy()),a={},o=(h,f)=>new cn(h,h,{wrapS:ps,wrapT:ps,generateMipmaps:f,minFilter:f?mi:vn,anisotropy:r,depthBuffer:!1}),l=(h,f,u={})=>{let d=new Ke({glslVersion:An,uniforms:u,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; in vec2 u; out vec4 o;
`+h,depthTest:!1});s.material=d,n.setRenderTarget(f),n.render(e,i),d.dispose()},c={wood:2,linen:1,brass:1,velvet:1};for(let[h,f]of Object.entries(z_)){if(h==="velvetB")continue;let u=c[h]?t*c[h]:t>>(h==="smooth"||h==="plaster"?1:0),d=o(u,!0),p=o(u,!0);l(`${B_} vec4 f(vec2 u){ ${f} } void main(){ o = clamp(f(u),0.,1.); }`,d),l("uniform sampler2D t; uniform float e; void main(){ float a=texture(t,u+vec2(e,0)).b-texture(t,u-vec2(e,0)).b, b=texture(t,u+vec2(0,e)).b-texture(t,u-vec2(0,e)).b; vec2 n = -vec2(a,b)*1.6; o = vec4(clamp(n,-1.,1.)*.5+.5, 1., 1.); }",p,{t:{value:d.texture},e:{value:1/u}}),a[h]={g:d.texture,n:p.texture}}return n.setRenderTarget(null),a}function ti(n,t,e,{srgb:i=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=n,r.height=t;let a=r.getContext("2d");e(a,n,t);let o=new ya(r);return i&&(o.colorSpace=Yn),o.anisotropy=8,s&&(o.wrapS=o.wrapT=ps),o.userData.ctx=a,o}var Sn='Georgia, "Times New Roman", "DejaVu Serif", serif',zd={knight:{p:[[.28,.06],[.74,.06],[.7,.2],[.66,.42],[.72,.62],[.62,.8],[.5,.9],[.44,.98],[.4,.85],[.24,.68],[.12,.52],[.2,.44],[.36,.5],[.44,.48],[.34,.32],[.3,.18],[.44,.72]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,0]]},king:{p:[[.24,.05],[.76,.05],[.66,.18],[.6,.55],[.72,.66],[.64,.8],[.5,.84],[.36,.8],[.28,.66],[.4,.55],[.34,.18],[.5,.99],[.42,.92],[.58,.92]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,0],[6,11],[12,13]]},queen:{p:[[.24,.05],[.76,.05],[.66,.18],[.6,.55],[.84,.84],[.66,.72],[.5,.95],[.34,.72],[.16,.84],[.4,.55],[.34,.18]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,0]]},rook:{p:[[.24,.05],[.76,.05],[.66,.2],[.64,.62],[.76,.72],[.76,.92],[.6,.92],[.6,.84],[.4,.84],[.4,.92],[.24,.92],[.24,.72],[.36,.62],[.34,.2]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,0]]},bishop:{p:[[.26,.05],[.74,.05],[.64,.2],[.58,.5],[.68,.66],[.6,.82],[.5,.92],[.4,.82],[.32,.66],[.42,.5],[.36,.2],[.5,.99],[.56,.72]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,0],[6,11],[5,12]]},pawn:{p:[[.28,.08],[.72,.08],[.62,.24],[.57,.5],[.66,.66],[.6,.82],[.5,.88],[.4,.82],[.34,.66],[.43,.5],[.38,.24]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,0]]}},uc=(n,t,e,i,s=8)=>{n.beginPath();for(let r=0;r<s*2;r++){let a=r/s*Math.PI,o=r%2?i*.28:r%4?i*.62:i;n.lineTo(t+Math.sin(a)*o,e-Math.cos(a)*o)}n.closePath(),n.fill()},kd=()=>ti(2048,4096,(n,t,e)=>{let i=nn(77),s=e/40,r=n.createLinearGradient(0,0,t,0);r.addColorStop(0,"#1c2c56"),r.addColorStop(.5,"#0e1a40"),r.addColorStop(1,"#1c2a52"),n.fillStyle=r,n.fillRect(0,0,t,e);for(let l=0;l<260;l++){let c=i()*t,h=i()*e,f=60+i()*260;r=n.createRadialGradient(c,h,0,c,h,f);let u=i()<.5?"58,86,150":"10,16,48";r.addColorStop(0,`rgba(${u},.13)`),r.addColorStop(1,`rgba(${u},0)`),n.fillStyle=r,n.fillRect(c-f,h-f,2*f,2*f)}let a=(l=1)=>`rgba(226,174,88,${l})`;for(let l=0;l<2600;l++){n.fillStyle=a(.35+i()*.6);let c=i()**5*5+.9;n.beginPath(),n.arc(i()*t,i()*e,c,0,7),n.fill()}let o=["rook","bishop","queen","king","pawn","knight","rook","queen","bishop","king"];ss.forEach((l,c)=>{let h=(l-me.z0)*s;n.strokeStyle=a(.55),n.lineWidth=2.5,n.setLineDash([]),n.beginPath(),n.ellipse(t/2,h,t*.4,s*1.5,0,0,7),n.stroke(),n.lineWidth=1.2,n.beginPath(),n.ellipse(t/2,h,t*.408,s*1.56,0,0,7),n.stroke();for(let y=0;y<72;y++){let E=y/72*6.2832;n.beginPath(),n.moveTo(t/2+Math.cos(E)*t*.4,h+Math.sin(E)*s*1.5),n.lineTo(t/2+Math.cos(E)*t*(y%6?.394:.384),h+Math.sin(E)*s*(y%6?1.47:1.43)),n.stroke()}let f=l===0,u=zd[o[c]],d=s*2.7,p=f?t*.3:t*(c%2?.36:.64),_=f?t*.66:t*(c%2?.68:.32),m=y=>[p+(y[0]-.5)*d*1.15,h-(y[1]-.5)*d];n.save(),n.strokeStyle=a(.18),n.lineWidth=14,n.beginPath(),u.e.forEach(([y,E])=>{n.moveTo(...m(u.p[y])),n.lineTo(...m(u.p[E]))}),n.stroke(),n.strokeStyle=a(.9),n.lineWidth=2.6,n.setLineDash([12,5]),n.beginPath(),u.e.forEach(([y,E])=>{n.moveTo(...m(u.p[y])),n.lineTo(...m(u.p[E]))}),n.stroke(),n.restore(),n.fillStyle=a(1),u.p.forEach((y,E)=>uc(n,...m(y),E%3?12:21)),n.strokeStyle=a(.7);for(let y of[.52,.56,.78])n.lineWidth=y>.7?1.5:2.4,n.beginPath(),n.arc(_,h,s*y,0,7),n.stroke();for(let y=0;y<32;y++){let E=y/32*6.2832,T=.57,w=y%4?.66:.78;n.beginPath(),n.moveTo(_+Math.cos(E)*s*T,h+Math.sin(E)*s*T),n.lineTo(_+Math.cos(E)*s*w,h+Math.sin(E)*s*w),n.stroke()}n.fillStyle=a(.92);let g=c/9*2-1;n.beginPath(),n.arc(_,h,s*.4,-Math.PI/2,Math.PI/2,!1),n.ellipse(_,h,s*.4*Math.abs(g),s*.4,0,Math.PI/2,-Math.PI/2,g<0),n.fill()})}),Hd=()=>ti(1024,2048,(n,t,e)=>{let i=nn(5),s="#5c0b17",r="#260807",a="#b98435",o="#8d2230",l="#1f3a2c",c="#c9ab78";n.fillStyle=s,n.fillRect(0,0,t,e),n.fillStyle=r,n.fillRect(0,0,150,e),n.fillRect(t-150,0,150,e),n.fillStyle=a;for(let d of[8,140,158])n.fillRect(d,0,5,e),n.fillRect(t-d-5,0,5,e);let h=8,f=e/h,u=(d,p,_,m,g,y)=>{n.save(),n.translate(d,p);for(let E=0;E<m;E++)n.rotate(6.2832/m),n.fillStyle=g,n.beginPath(),n.ellipse(0,-_*.62,_*.24,_*.42,0,0,7),n.fill(),n.fillStyle=y,n.beginPath(),n.ellipse(0,-_*.6,_*.1,_*.27,0,0,7),n.fill();n.fillStyle=a,n.beginPath(),n.arc(0,0,_*.2,0,7),n.fill(),n.restore()};for(let d=0;d<h;d++)for(let p of[0,1]){let _=p?t-78:78,m=(d+.5)*f;u(_,m,48,8,o,c),n.strokeStyle=l,n.lineWidth=7,n.beginPath(),n.moveTo(_,m+50),n.bezierCurveTo(_+50,m+90,_-50,m+160,_,m+f-50),n.stroke();for(let g of[90,128,165])n.fillStyle=l,n.beginPath(),n.ellipse(_+(g===128?24:-24),m+g,24,10,g,0,7),n.fill()}for(let d=0;d<4;d++){let p=(d+.5)*e/4;for(let _ of[-1,1])for(let m of[-1,1]){n.save(),n.translate(t/2,p),n.scale(_,m),n.strokeStyle=a,n.lineWidth=6,n.beginPath(),n.moveTo(0,176),n.bezierCurveTo(120,200,190,90,120,60),n.bezierCurveTo(70,40,50,110,100,112),n.stroke(),n.beginPath(),n.moveTo(150,130),n.bezierCurveTo(240,120,330,170,300,240),n.bezierCurveTo(280,280,220,250,246,214),n.stroke(),n.strokeStyle=c,n.lineWidth=2,n.beginPath(),n.moveTo(190,60),n.bezierCurveTo(260,40,320,60,330,0),n.stroke();for(let[g,y,E,T]of[[190,170,30,.6],[262,142,26,-.3],[310,196,22,1.2],[96,176,24,0],[240,44,26,.2],[306,44,20,.7]])n.fillStyle=E>25?l:o,n.beginPath(),n.ellipse(g,y,E,E*.42,T,0,7),n.fill();n.restore()}n.fillStyle=r,n.beginPath(),n.ellipse(t/2,p,92,118,0,0,7),n.fill(),n.strokeStyle=a,n.lineWidth=6,n.stroke(),u(t/2,p,84,12,d%2?l:o,c),u(t/2,p+e/8,50,6,l,a)}for(let d=0;d<9e3;d++)n.fillStyle=`rgba(${i()<.5?"0,0,0":"255,190,140"},${i()*.05})`,n.fillRect(i()*t,i()*e,2+i()*26,1.5)},{repeat:!0}),Vd=()=>ti(2048,2048,(n,t)=>{let e=nn(9),i=t/4,s=i/4;n.fillStyle="#1c0b05",n.fillRect(0,0,t,t);let r=(a,o,l,c)=>{let h=e(),f=17+e()*9,u=13+h*9;for(let d of[-t,0,t])for(let p of[-t,0,t]){let _=a+d,m=o+p;if(_>t||m>t||_+l<0||m+c<0)continue;let g=n.createLinearGradient(_,m,l>c?_:_+l,l>c?m+c:m);g.addColorStop(0,`hsl(${f},58%,${u-2}%)`),g.addColorStop(.5,`hsl(${f},56%,${u+2}%)`),g.addColorStop(1,`hsl(${f},58%,${u-1}%)`),n.fillStyle=g,n.fillRect(_+1.5,m+1.5,l-3,c-3)}n.save(),n.globalAlpha=.16,n.strokeStyle="#120502";for(let d=0;d<26;d++){let p=e(),_=(e()-.5)*8;n.lineWidth=.6+e()*1.6;for(let m of[-t,0,t])for(let g of[-t,0,t]){let y=a+m,E=o+g;y>t||E>t||y+l<0||E+c<0||(n.beginPath(),l>c?(n.moveTo(y+3,E+3+p*(c-6)),n.bezierCurveTo(y+l*.3,E+3+p*(c-6)+_*p,y+l*.6,E+3+p*(c-6)-_*(1-p),y+l-3,E+3+p*(c-6))):(n.moveTo(y+3+p*(l-6),E+3),n.bezierCurveTo(y+3+p*(l-6)+_*p,E+c*.3,y+3+p*(l-6)-_*(1-p),E+c*.6,y+3+p*(l-6),E+c-3)),n.stroke())}}n.restore()};for(let a=-4;a<20;a++)for(let o=-2;o<4;o++){let l=((a*s+o*2*i)%t+t)%t,c=(a*s%t+t)%t;a>=0&&a<16&&o>=0&&o<2&&(r(l,c,i,s),r(l+i,c-i+s,s,i))}},{repeat:!0}),fc=(n,t)=>ti(512,720,(e,i,s)=>{let r=nn(n);e.fillStyle="#efe2c4",e.fillRect(0,0,i,s);for(let a=0;a<90;a++){let o=r()*i,l=r()*s,c=20+r()*120,h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,`rgba(150,105,50,${r()*.06})`),h.addColorStop(1,"rgba(150,105,50,0)"),e.fillStyle=h,e.fillRect(0,0,i,s)}t(e,i,s,r)});function au(n,t,e,i,s,r=12,a="#1b2440"){n.strokeStyle=a,n.lineCap="round",n.lineJoin="round";let o=e,l=e+s;for(;o<l;){let c=2+(t()*7|0);n.lineWidth=r*.09+t()*.5,n.beginPath(),n.moveTo(o,i);for(let h=0;h<c&&o<l;h++){let f=r*(.34+t()*.22),u=t()<.22?r*1:t()<.12?-r*.75:r*.42;n.bezierCurveTo(o+f*.2,i-u,o+f*.75,i-u*1.05,o+f*.55,i-r*.05),n.quadraticCurveTo(o+f*.7,i+r*.05,o+f,i-r*.14),o+=f}n.stroke(),o+=r*.5}}var Gd=(n,t,e,i)=>fc(e,(s,r,a,o)=>{let l="#2a1c12";s.fillStyle=l,s.textAlign="center",s.font=`600 25px ${Sn}`,s.fillText("THE MIDNIGHT TOURNAMENT",r/2,46),s.font=`italic 15px ${Sn}`,s.fillText("Score of the Game",r/2,68),s.fillStyle="#7b5a2c",uc(s,r/2,84,8),s.strokeStyle="rgba(60,40,20,.5)",s.lineWidth=1,s.textAlign="left",s.fillStyle=l,s.font=`14px ${Sn}`,s.fillText("White",36,112),s.fillText("Black",270,112),s.fillStyle="#1b2440",s.font=`italic 17px ${Sn}`,s.fillText(n.white,80,112),s.fillText(n.black,314,112);let c=n.moves.split(" ").slice(0,t),h=22,f=142,u=25;for(let d=0;d<=h;d++)s.beginPath(),s.moveTo(36,f+d*u),s.lineTo(r-36,f+d*u),s.stroke();for(let d of[36,66,156,256,286,376,r-36])s.beginPath(),s.moveTo(d,f),s.lineTo(d,f+h*u),s.stroke();for(let d=0;d<h*2;d++){let p=d/h|0,_=36+p*220,m=f+d%h*u+18;s.fillStyle="#6d5a42",s.font=`12px ${Sn}`,s.fillText(d+1,_+6,m);for(let g of[0,1]){let y=c[d*2+g];y&&(s.save(),s.translate(_+38+g*92+o()*4,m-o()*2),s.rotate((o()-.5)*.05),s.fillStyle="#17213d",s.font=`italic ${17+o()*2}px ${Sn}`,s.fillText(y,0,0),i==="coffee"&&d*2+g===c.length-1&&(s.strokeStyle="#17213d",s.lineWidth=2,s.beginPath(),s.moveTo(-4,-4),s.lineTo(50,-8),s.moveTo(-3,-9),s.lineTo(48,-2),s.stroke()),s.restore())}}i==="coffee"&&(s.strokeStyle="rgba(90,45,15,.35)",s.lineWidth=7,s.beginPath(),s.arc(380,610,66,.3,6),s.stroke()),au(s,o,330,a-16,130,18)}),Wd=(n,t,e)=>ti(512,512,(i,s)=>{let r=s/2,a=i.createRadialGradient(r,r,20,r,r,r);a.addColorStop(0,"#f6ecd2"),a.addColorStop(.85,"#eaddba"),a.addColorStop(1,"#c4ad7e"),i.fillStyle=a,i.fillRect(0,0,s,s),i.translate(r,r),i.strokeStyle=i.fillStyle="#17110b";for(let o=0;o<60;o++)i.save(),i.rotate(o*Math.PI/30),i.lineWidth=o%5?2:5,i.beginPath(),i.moveTo(0,-236),i.lineTo(0,o%5?-224:-214),i.stroke(),i.restore();i.lineWidth=2;for(let o of[238,222])i.beginPath(),i.arc(0,0,o,0,7),i.stroke();if(i.textAlign="center",i.textBaseline="middle",i.font=`600 46px ${Sn}`,["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((o,l)=>{i.save(),i.rotate(l*Math.PI/6),i.translate(0,-180),i.fillText(o,0,0),i.restore()}),i.font=`italic 22px ${Sn}`,i.fillText(e||"Mitternacht",0,78),i.fillStyle="#8a6a34",uc(i,0,-92,16),n!==null){let o=(l,c,h)=>{i.save(),i.rotate(l),i.fillStyle="#1d2744",i.beginPath(),i.moveTo(-h,26),i.lineTo(-h*.5,-c*.62),i.quadraticCurveTo(-h*2.6,-c*.74,0,-c),i.quadraticCurveTo(h*2.6,-c*.74,h*.5,-c*.62),i.lineTo(h,26),i.fill(),i.restore()};o((n%12+t/60)*Math.PI/6,126,7),o(t*Math.PI/30,200,5),i.fillStyle="#b98a3c",i.beginPath(),i.arc(0,0,11,0,7),i.fill()}}),ou=n=>fc(n,(t,e,i,s)=>{t.fillStyle="#2a1c12",t.textAlign="center",t.font=`italic 20px ${Sn}`,t.fillText("On the Nature of the Opening",e/2,54);let r=22,a=e/2-4*r,o=90;for(let l=0;l<64;l++)t.fillStyle=(l%8+(l>>3))%2?"#a5875a":"#efe2c4",t.fillRect(a+l%8*r,o+(l>>3)*r,r,r),(l<16&&s()<.8||l>47&&s()<.8)&&(t.fillStyle=l<16?"#1e130b":"#fbf3df",t.strokeStyle="#1e130b",t.lineWidth=1.4,t.beginPath(),t.arc(a+(l%8+.5)*r,o+((l>>3)+.42)*r,5,0,7),t.rect(a+(l%8+.25)*r,o+((l>>3)+.7)*r,r*.5,3),t.fill(),t.stroke());t.strokeStyle="#2a1c12",t.strokeRect(a,o,8*r,8*r),t.fillStyle="rgba(42,28,18,.75)";for(let l=300;l<i-60;l+=19){let c=54+(s()<.15?24:0);for(;c<e-60;){let h=8+s()*38;if(c+h>e-50)break;t.fillRect(c,l,h,5.5),c+=h+7}}}),qd=n=>fc(n,(t,e,i,s)=>{t.fillStyle="#1b2440",t.font=`italic 26px ${Sn}`,t.fillText("My dearest,",50,90);for(let r=140;r<i*.62;r+=36)au(t,s,50+s()*6,r,e-110-s()*40,21);au(t,s,50,i*.66,120,21)}),Xd=()=>fc(31,(n,t,e,i)=>{n.fillStyle="#1e1712",n.textAlign="center",n.font=`700 40px ${Sn}`,n.fillText("ALPINE COURIER",t/2,60),n.fillRect(30,76,t-60,3),n.font=`600 24px ${Sn}`,n.fillText("SNOW CLOSES THE PASS",t/2,112),n.font=`italic 17px ${Sn}`,n.fillText("Masters remain to finish their games",t/2,138);for(let r=0;r<3;r++)for(let a=160;a<e-30;a+=11)r===1&&a<330||(n.globalAlpha=.6,n.fillRect(34+r*152,a,100+i()*38,4));n.globalAlpha=1;let s=n.createLinearGradient(0,160,0,320);s.addColorStop(0,"#6c5d48"),s.addColorStop(1,"#cbb78e"),n.fillStyle=s,n.fillRect(186,160,138,160),n.fillStyle="#3a3025",n.beginPath(),n.moveTo(186,300),n.lineTo(230,200),n.lineTo(256,262),n.lineTo(286,188),n.lineTo(324,290),n.lineTo(324,320),n.lineTo(186,320),n.fill()}),$d=()=>ti(512,340,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#24406b"),i.addColorStop(.6,"#b99a82"),i.addColorStop(1,"#e2cfa8"),n.fillStyle="#efe2c4",n.fillRect(0,0,t,e),n.fillStyle=i,n.fillRect(18,18,t-36,e-36),n.fillStyle="#5d5a66",n.beginPath(),n.moveTo(18,230),n.lineTo(120,110),n.lineTo(190,190),n.lineTo(300,80),n.lineTo(420,200),n.lineTo(494,150),n.lineTo(494,322),n.lineTo(18,322),n.fill(),n.fillStyle="#244e63",n.fillRect(18,236,t-36,86),n.fillStyle="#efe2c4",n.beginPath(),n.moveTo(250,280),n.lineTo(252,180),n.lineTo(310,274),n.fill(),n.font=`italic 28px ${Sn}`,n.fillText("Lago Maggiore",40,58)}),lu=n=>ti(1024,2048,(t,e,i)=>{let s=nn(n?3:4),r=e/2,a=640,o=n?["#1b3f7d","#24598f","#173265","#2f6f9e","#3b3f86"]:["#a4521a","#c67a1e","#8c2f1c","#d79a35","#7a3416"];t.fillStyle="#0a0705",t.fillRect(0,0,e,i),t.lineJoin="round",t.strokeStyle="#0a0705";let l=(c,h=11)=>{t.fillStyle=c,t.fill(),t.lineWidth=h,t.stroke()};for(let c=0;c<24;c++)for(let h=0;h<6;h++){let f=c/24*6.2832,u=(c+1)/24*6.2832,d=330+h*240,p=d+240;t.beginPath(),t.arc(r,a,d,f,u),t.arc(r,a,p,u,f,!0),t.closePath(),t.globalAlpha=1,l(o[(c*7+h*3+(s()*2|0))%5])}for(let c=0;c<24;c++){let h=c/24*6.2832,f=c%2?400:520;t.beginPath(),t.moveTo(r+Math.cos(h-.1)*270,a+Math.sin(h-.1)*270),t.quadraticCurveTo(r+Math.cos(h+(c%2?.1:-.02))*380,a+Math.sin(h+.1)*380,r+Math.cos(h)*f,a+Math.sin(h)*f),t.lineTo(r+Math.cos(h+.1)*270,a+Math.sin(h+.1)*270),t.closePath(),l(n?c%2?"#c9d8ea":"#8fb0d4":c%2?"#f0b545":"#ffd77a",9)}t.beginPath(),t.arc(r,a,262,0,7),l(n?"#dfe7ee":"#ffd98a",14),n&&(t.beginPath(),t.arc(r,a,262,-1.2,1.2),t.quadraticCurveTo(r+10,a,r+95,a-244),l("#7f9cc2",10)),t.lineWidth=9,t.beginPath();for(let c of[-1,1])t.moveTo(r+c*34,a-34),t.quadraticCurveTo(r+c*84,a-74,r+c*130,a-34),t.moveTo(r+c*44,a-14),t.quadraticCurveTo(r+c*84,a+14,r+c*122,a-14);if(t.moveTo(r-8,a-40),t.quadraticCurveTo(r-34,a+60,r+14,a+62),t.moveTo(r-62,a+112),t.quadraticCurveTo(r,a+156,r+62,a+112),t.stroke(),t.beginPath(),n){t.moveTo(r-170,a-210);for(let c=0;c<=8;c++)t.lineTo(r-200+c*50,a-(c%2?260:380+20*Math.sin(c*.8)));t.lineTo(r+170,a-210),t.quadraticCurveTo(r,a-280,r-170,a-210)}else t.moveTo(r-150,a-216),t.bezierCurveTo(r-260,a-400,r-60,a-420,r,a-330),t.bezierCurveTo(r+60,a-420,r+260,a-400,r+150,a-216),t.quadraticCurveTo(r,a-280,r-150,a-216);l(n?"#b9cfe6":"#e9982b",12),n||(t.beginPath(),t.moveTo(r-18,a-350),t.lineTo(r-18,a-410),t.lineTo(r-56,a-410),t.lineTo(r-56,a-440),t.lineTo(r-18,a-440),t.lineTo(r-18,a-485),t.lineTo(r+18,a-485),t.lineTo(r+18,a-440),t.lineTo(r+56,a-440),t.lineTo(r+56,a-410),t.lineTo(r+18,a-410),t.lineTo(r+18,a-350),t.closePath(),l("#ffe09a",9));for(let c of[-1,0,1]){let h=r+c*270;t.strokeStyle="#0a0705",t.lineWidth=24,t.beginPath(),t.moveTo(r+c*60,i),t.bezierCurveTo(h-c*160,1800,h+c*60,1650,h,1440-(c?0:60)),t.stroke(),t.strokeStyle="#2f6b45",t.lineWidth=12,t.stroke(),t.strokeStyle="#0a0705";let f=1430-(c?0:60);for(let u of[-1,1,0])t.beginPath(),t.moveTo(h,f+40),t.bezierCurveTo(h+u*110-40,f-30,h+u*120-20,f-130,h+u*96,f-180),t.bezierCurveTo(h+u*60+40,f-110,h+50,f-20,h,f+40),l(n?"#e6e9f0":"#f7e2b4",8)}for(let c=0;c<26;c++)t.fillStyle="rgba(255,255,255,.05)",t.beginPath(),t.arc(s()*e,s()*i,40+s()*160,0,7),t.fill()}),Yd=()=>ti(1024,1024,(n,t)=>{let e=t/2,i=n.createRadialGradient(e,e,60,e,e,e);i.addColorStop(0,"#1a2a5a"),i.addColorStop(1,"#0c1433"),n.fillStyle=i,n.fillRect(0,0,t,t),n.translate(e,e);let s="#e2ae58";n.strokeStyle=n.fillStyle=s;for(let o of[500,486,392,384,236])n.lineWidth=o===392?5:2.5,n.beginPath(),n.arc(0,0,o,0,7),n.stroke();n.textAlign="center",n.textBaseline="middle",n.font=`600 78px ${Sn}`,["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((o,l)=>{n.save(),n.rotate(l*Math.PI/6),n.translate(0,-438),n.fillText(o,0,0),n.restore()});let r=["knight","king","queen","rook","bishop","pawn"];for(let o=0;o<12;o++){let l=zd[r[o%6]];n.save(),n.rotate((o+.5)*Math.PI/6),n.translate(0,-312),n.lineWidth=2,n.beginPath(),l.e.forEach(([c,h])=>{n.moveTo((l.p[c][0]-.5)*104,(.5-l.p[c][1])*104),n.lineTo((l.p[h][0]-.5)*104,(.5-l.p[h][1])*104)}),n.stroke(),l.p.forEach(c=>uc(n,(c[0]-.5)*104,(.5-c[1])*104,5)),n.restore()}let a=nn(8);for(let o=0;o<160;o++){let l=a()*7,c=a()*225;n.beginPath(),n.arc(Math.cos(l)*c,Math.sin(l)*c,.8+a()**4*4,0,7),n.fill()}});var Wn={x0:-7,z0:-22,nx:14,nz:40,k:12},mc=li.length,Ps=new Float32Array(mc*2*4);li.forEach((n,t)=>{Ps.set([...n.p,n.r],t*4),Ps.set([...n.c,n.type===1?10+n.tile:n.size],(mc+t)*4)});var cu=new gs(Ps,mc,2,Qn,Vn);cu.needsUpdate=!0;var dc=Ps.slice();function hu(n,t,e=0,i=0,s=0){let r=(mc+n)*4;for(let a=0;a<3;a++)Ps[r+a]=dc[r+a]*t;Ps[n*4]=dc[n*4]+e,Ps[n*4+1]=dc[n*4+1]+i,Ps[n*4+2]=dc[n*4+2]+s,cu.needsUpdate=!0}var Zd=new Float32Array(Wn.nx*Wn.nz*Wn.k).fill(-1);for(let n=0;n<Wn.nz;n++)for(let t=0;t<Wn.nx;t++){let e=Wn.x0+t,i=Wn.z0+n,s=[];li.forEach((r,a)=>{let o=Math.hypot(Math.max(e-r.p[0],0,r.p[0]-e-1),Math.max(i-r.p[2],0,r.p[2]-i-1));o<r.r&&s.push([r.c[0]*(1-o/r.r),a])}),s.sort((r,a)=>a[0]-r[0]).slice(0,Wn.k).forEach(([,r],a)=>Zd[(n*Wn.nx+t)*Wn.k+a]=r)}var Kd=new gs(Zd,Wn.nx*3,Wn.nz,Qn,Vn);Kd.needsUpdate=!0;var as=4,er=512,uu=140,pc=.05,fu=1.6,Ie={uLight:{value:cu},uCell:{value:Kd},uTime:{value:0},uV0:{value:null},uV1:{value:null},uV2:{value:null},uV3:{value:null},uAtlas:{value:null},uMoonMap:{value:null},uMoonHero:{value:null},uMoonM:{value:new Qt},uMoonHM:{value:new Qt},uMoonDir:{value:new V(...wi)},uMoonCol:{value:new V},uEnvA:{value:null},uEnvH:{value:null},uEnvOn:{value:0},uFlip:{value:new V(1,1,1)},uEnvAP:{value:new V(0,2.4,-2)},uEnvHP:{value:new V(Mn.x+.15,1.12,Mn.z+.1)},uRefl:{value:null},uReflOn:{value:0},uRes:{value:new Mt(1,1)},uClipY:{value:-1e3},uFr:{value:0},uSoft:{value:16}};function Jd(n){let t=new Uint16Array(n),[e,i,s]=Ya.n,r=e*i*s,a=[0,1,2].map(()=>new Uint16Array(r*4));for(let o=0;o<r;o++)for(let l=0;l<12;l++)a[l>>2][o*4+(l&3)]=t[o*12+l];a.forEach((o,l)=>{let c=new Ar(o,e,i,s);c.format=Qn,c.type=dn,c.minFilter=c.magFilter=vn,c.needsUpdate=!0,Ie["uV"+l].value=c})}var nr=`
precision highp sampler3D;
uniform sampler2D uLight, uCell, uAtlas, uMoonMap, uMoonHero; uniform sampler3D uV0, uV1, uV2;
uniform samplerCube uEnvA, uEnvH; uniform float uEnvOn, uTime, uSoft; uniform vec3 uFlip, uEnvAP, uEnvHP, uMoonDir, uMoonCol; uniform mat4 uMoonM, uMoonHM; uniform float uFr;
const float PI = 3.14159265;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056,.00583715)))); }
vec2 vogel(float i, float n, float r){ float a = i*2.39996323 + r; return sqrt((i+.5)/n)*vec2(cos(a), sin(a)); }
void gi(vec3 p, vec3 n, out vec3 irr, out vec3 mean){
  vec3 q = (p + n*.16 - vec3(${Ya.min.map(n=>n.toFixed(2))}))/vec3(${Ya.max.map((n,t)=>(n-Ya.min[t]).toFixed(2))});
  vec4 a = texture(uV0,q), b = texture(uV1,q), c = texture(uV2,q);
  mean = a.rgb; vec3 bx = vec3(a.a,b.rg), by = vec3(b.ba,c.r), bz = c.gba;
  irr = max(a.rgb + bx*n.x + by*n.y + bz*n.z, a.rgb*.12);
}
// percentage-closer soft shadows: sharp where things touch, soft further away
float spotShadow(int tile, vec3 lp, vec3 p, vec3 n, float rnd){
  vec3 d = p + n*.004 - lp; float z = -d.y; if (z < ${pc.toFixed(2)}) return 1.;
  float k = 1./tan(radians(${(uu/2).toFixed(1)})); vec2 uv = vec2(d.x, -d.z)/z*k; if (max(abs(uv.x), abs(uv.y)) > .97) return 1.;
  vec2 org = vec2(float(tile%${as}), float(tile/${as}))/${as}.; float s = 1./${as}.; vec2 c = org + (uv*.5+.5)*s;
  float N = ${pc.toFixed(2)}, F = ${fu.toFixed(2)}; if (z > F) z = F; 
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
vec3 boxProject(vec3 p, vec3 r, vec3 c){ vec3 a = (vec3(${me.x0}.,0.,${me.z0}.) - p)/r, b = (vec3(${me.x1}.,9.2,${me.z1}.) - p)/r, m = max(a,b); float t = max(min(min(m.x,m.y),m.z), 0.); return p + r*t - c; }
vec3 env(vec3 p, vec3 r, float rough){
  if (uEnvOn < .5) return vec3(0); float lod = sqrt(rough)*7.;
  float h = smoothstep(1.7,.9,distance(p, uEnvHP)); vec3 a = vec3(0), b = vec3(0);
  if (h < 1.) a = textureLod(uEnvA, boxProject(p,r,uEnvAP)*uFlip, lod).rgb;
  if (h > 0.) b = textureLod(uEnvH, (r*1.2 + (p-uEnvHP)*.8)*uFlip, lod).rgb; return min(mix(a,b,h), vec3(6.));
}
float D(float a, float nh){ float a2=a*a, d=nh*nh*(a2-1.)+1.; return a2/(PI*d*d); }
float Vis(float a, float nv, float nl){ return .5/(mix(2.*nl*nv, nl+nv, a)+1e-4); }
`,k_=`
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
}`,H_=`
${nr}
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
  vec2 cu = floor(vP.xz - vec2(${Wn.x0}., ${Wn.z0}.)); cu = clamp(cu, vec2(0), vec2(${Wn.nx-1}., ${Wn.nz-1}.));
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
  if (vP.y > 6.8) for (float s=-1.;s<2.;s+=2.){ vec2 d=vec2(s*${hc.x},${hc.y})-vP.xy; float r=length(d)+.12; Ld += vec3(${hc.c})*max(dot(N.xy,d)/r,0.)*smoothstep(-.05,.35,-d.y)/r; }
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
}`,ei={};function Qd(n,t={},e){let i={glslVersion:An},s={};for(let o of t.defs||[])s[o]=1;let r=o=>new V(...o),a=new Ke({...i,vertexShader:k_.replaceAll("attribute","in").replaceAll("varying","out"),fragmentShader:H_.replaceAll("varying","in"),defines:s,side:Nn,uniforms:{...Ie,tG:{value:e[t.tex].g},tN:{value:e[t.tex].n},tMap:{value:t.map||null},uA:{value:r(t.a||[1,1,1])},uB:{value:r(t.b||t.a||[1,1,1])},uR:{value:new Mt(...t.r||[.5,.6])},uUV:{value:new Mt(...Array.isArray(t.uv)?t.uv:[t.uv||1,t.uv||1])},uMetal:{value:t.metal||0},uBump:{value:t.bump??1},uCoat:{value:t.coat||0},uSheen:{value:t.sheen||0},uSheenC:{value:r(t.sheenC||[1,1,1])},uTrans:{value:t.trans||0},uEmis:{value:t.emis||0},uSpec:{value:t.spec??.04}}});return a.name=n,ei[n]=a}var se=Math.PI,$e=nn(2024),Wr=(n,t=24)=>{let e=new Ia(n,t);return e.attributes.normal,e.index||e.setIndex([...Array(e.attributes.position.count).keys()]),e};function bn(n,t,e,i,s,r={}){let a=r.frame??.09,o=[I(t+a,e+a,0),I(t+a,e+s-a,0),I(t+i-a,e+s-a,0),I(t+i-a,e+a,0)],l=r.wood||"mahog",c=()=>.82+$e()*.36;for(let[f,u,d,p]of[[t,e,i,a],[t,e+s-a,i,a],[t,e+a,a,s-2*a],[t+i-a,e+a,a,s-2*a]])n.add(l,Dt(d,p,.03,.004),L(f+d/2,u+p/2,.005),c());n.add(l,gi(i-2*a,s-2*a,i-2*a,s-2*a),L(t+i/2,e+s/2,-.012),.8),n.add(l,Rn([[0,.02,1],[-.008,.026],[-.016,.018,1],[-.022,.016],[-.034,-.004],[-.042,-.006,1],[-.046,-.012]].map(f=>[f[0],f[1],f[2]]),o,I(0,0,1),!0),null,1.05);let h=a+.085;if(i>2*h+.08&&s>2*h+.08&&(n.add(l,Dt(i-2*h,s-2*h,.022,.009),L(t+i/2,e+s/2,-.006),c()*1.08),r.inlay!==!1)){let f=h+.035,u=i-2*f,d=s-2*f;if(u>.1&&d>.1){for(let p of[-1,1])n.add("gilt",Dt(u,.004,.003,.001),L(t+i/2,e+s/2+p*d/2,.005)),n.add("gilt",Dt(.004,d,.003,.001),L(t+i/2+p*u/2,e+s/2,.005));r.motif&&u>.25&&V_(n,t+i/2,e+s/2,Math.min(u,d)*.3)}}}function V_(n,t,e,i){for(let s of[-1,1])for(let r of[-1,1])n.add("gilt",qt([[0,.16*r,0],[.25*s,.4*r,0],[.12*s,.85*r,0],[-.18*s,.72*r,0],[-.05*s,.5*r,0]].map(a=>I(t+a[0]*i,e+a[1]*i,.006)),a=>i*.018*(1-a*.6),5,5));n.add("gilt",Je(i*.06,10,6),L(t,e,.005,0,0,0,[1,1,.3]))}function jd(n,t){let{x0:e,x1:i,z0:s,z1:r,spring:a}=me,o=r-s,l=(s+r)/2;n.add("parquet",ge(1,1,(h,f)=>{let u=e-.6+h*(i-e+.6),d=s+f*o;return[u,0,d,u/1.6,d/1.6]},!0)),n.add("carpet",ge(4,40,(h,f)=>{let u=Math.min(h,1-h);return[-1.25+2.5*h,u<.01?.003:.011,-15.2+f*32.4,h,f*6.5]},!0)),n.add("carpet",ge(2,2,(h,f)=>[4.95+1.35*h,.012,-1.25+2.5*f,.16+f*.68,h*.5],!1),null,.9);for(let h of[-1,1])n.add("mahogD",Dt(.09,.02,32.5,.004),L(h*1.29,.004,1),.5);let c=(h,f=0)=>{let u=se*(1-h);return[Math.cos(u)*(i-f),a+Math.sin(u)*(me.rise-f)]};n.add("vault",ge(48,40,(h,f)=>{let[u,d]=c(h);return[u,d,s+f*o,h,1-f]}));for(let h=-18;h<=14;h+=4){n.add("mahog",ge(40,7,(f,u)=>{let d=[[0,-.17],[.1,-.17],[.15,-.12],[.15,-.05],[.19,0],[.15,.05],[.15,.12],[.1,.17],[0,.17]][Math.round(u*7)],[p,_]=c(f,d[0]);return[p,_,h+d[1],f*9,u*.5]}),null,.9);for(let f of[-1,1])n.add("gilt",qt(Array.from({length:17},(u,d)=>{let[p,_]=c(d/16,.115);return I(p,_,h+f*.172)}),.013,6,3));for(let f=1;f<12;f++){let[u,d]=c(f/12,.2);n.add("gilt",Je(.05,12,8),L(u,d,h,0,0,0,[1,.6,1]))}}for(let h of[-1,1]){let f=h*i;n.add("mahog",Rn([[0,-.42,1],[.03,-.42,1],[.05,-.36],[.05,-.28,1],[.09,-.27],[.17,-.17],[.19,-.12,1],[.26,-.11,1],[.27,-.04],[.34,-.01,1],[.36,.02],[.34,.05,1],[0,.06]],h<0?[I(f,a,s),I(f,a,r)]:[I(f,a,r),I(f,a,s)],I(0,1,0)).applyMatrix4(new Qt),null,.95),n.add("gilt",qt([I(f-h*.052,a-.325,s),I(f-h*.052,a-.325,r)],.012,8,1));for(let u=s+.1;u<r;u+=.2)n.add("gilt",Dt(.05,.06,.09,.006),L(f-h*.215,a-.145,u),.9+$e()*.2);n.add("cove",Dt(.03,.012,o-.4,.003),L(f-h*.2,a+.07,l))}for(let h of[-1,1])n.add("mahogD",gi(42,.7,42,.7),L(h*6.99,-.351,-2,0,-h*se/2),.5);for(let[h,f]of[[me.z0+.01,0],[me.z1-.01,se]])n.add("mahogD",gi(14,.7,14,.7),L(0,-.351,h,0,f),.5);G_(n,t),Y_(n),K_(n),Q_(n),j_(n,t),nx(n,t);for(let h of tr)$_(n,h)}function G_(n,t){let{x0:e,z0:i,z1:s,spring:r}=me,a=Fe.w/2,o=Fe.depth,l=new Hn([[i,0],[s,0],[s,r],[i,r]].map(h=>new Mt(...h)));for(let h of ss){let f=new qs;f.moveTo(h-a,.02),f.lineTo(h-a,Fe.spring),f.absarc(h,Fe.spring,a,se,0,!0),f.lineTo(h+a,.02),f.closePath(),l.holes.push(f)}t.wallShadow=Wr(l).applyMatrix4(new Qt().makeRotationY(se/2).setPosition(e,0,0).multiply(new Qt().makeScale(-1,1,1))),n.add("plaster",Wr(l),new Qt().makeRotationY(se/2).premultiply(new Qt().makeScale(1,1,1)).setPosition(e,0,0).multiply(new Qt().makeScale(-1,1,1)));let c=(h,f,u=20)=>{let d=[I(e,.5,h-f),I(e,Fe.spring,h-f)];for(let p=1;p<u;p++){let _=se*(1-p/u);d.push(I(e,Fe.spring+Math.sin(_)*f,h+Math.cos(_)*f))}return d.push(I(e,Fe.spring,h+f),I(e,.5,h+f)),d};for(let h of ss){let f=c(h,a),u=[];f.forEach((x,v)=>u.push([x,v?u[v-1][1]+x.distanceTo(f[v-1]):0])),n.add("mahog",ge(u.length-1,1,(x,v)=>{let[S,N]=u[Math.round(x*(u.length-1))];return[e-v*o,S.y,S.z,N,v*o]},!1),null,.85),n.add("mahog",Rn([[-.02,0,1],[-.02,.05],[.02,.062,1],[.05,.05],[.09,.055],[.13,.03,1],[.15,.03],[.16,0]],f,I(1,0,0)),null,1),n.add("gilt",Rn([[.035,.05],[.045,.07],[.06,.05]],f,I(1,0,0)));let d=e-o+.05,p=(x,v)=>I(d,v,h+x),_=c(h,a-.035).map(x=>I(d,Math.max(x.y,Fe.sill),x.z));n.add("mahogD",qt(_,.042,8,1)),n.add("mahogD",Dt(.07,.08,Fe.w,.012),L(d,Fe.sill,h));for(let x of[-.42,.42])n.add("mahogD",Dt(.05,Fe.spring-Fe.sill+.45,.034,.008),L(d,(Fe.spring+Fe.sill+.45)/2,h+x),1);for(let x of[2.05,3.55])n.add("mahogD",Dt(.05,.034,Fe.w-.06,.008),L(d,x,h));for(let x of[-1,1])n.add("mahogD",qt([p(x*1.1,3.55),p(x*.92,4.1),p(x*.42,4.5),p(x*.18,5.05),p(0,5.72)],.017,8,8)),n.add("mahogD",qt([p(x*.42,4.6),p(x*.62,5),p(x*.86,5.06),p(x*.9,4.8),p(x*.74,4.72)],v=>.015-.006*v,8,8)),n.add("mahogD",qt([p(x*.42,3.55),p(x*.3,4.05),p(0,4.35)],.013,8,6));n.add("gilt",Je(.05,14,10),L(d+.03,4.36,h,0,0,0,[.5,1,1])),n.add("gilt",Je(.035,12,8),L(d+.03,3.55,h,0,0,0,[.6,1,1]));for(let x of[-1,1])n.add("brass",$t([[0,0],[.016,.004],[.016,.012],[.007,.02],[.007,.05],[.012,.055],[0,.06]],14,3),L(d+.03,1.35,h+x*.06,0,0,-se/2)),n.add("brass",qt([p(x*.06,1.35),p(x*.06,1.35)].map((v,S)=>I(v.x+.085,v.y-S*.1+.01,v.z)),.006,8,3));let m=new Hn;m.moveTo(h-a,Fe.sill),m.lineTo(h-a,Fe.spring),m.absarc(h,Fe.spring,a,se,0,!0),m.lineTo(h+a,Fe.sill);let g=Wr(m),y=g.attributes.position,E=new Float32Array(y.count*2),T=new Float32Array(y.count*3),w=new Float32Array(y.count*3);for(let x=0;x<y.count;x++){let v=y.getX(x),S=y.getY(x);T.set([d-.01,S,v],x*3),w.set([1,0,0],x*3),E.set([v-h,S],x*2)}g.setAttribute("position",new Ce(T,3)),g.setAttribute("normal",new Ce(w,3)),g.setAttribute("uv",new Ce(E,2)),t.glass.push(g),n.add("mahog",Dt(.98,.46,Fe.w-.01,.012,2),L(e+.04,.23,h),.9),n.at(L(e+.535,.02,h+a,0,se/2),()=>{for(let x=0;x<3;x++)bn(n,x*Fe.w/3+.02,.02,Fe.w/3-.04,.4,{frame:.05,inlay:!1})}),n.add("mahog",Dt(1.04,.035,Fe.w+.03,.012,2),L(e+.04,.468,h),1.1),pu(n,"velvet",.96,.13,Fe.w-.06,L(e+.03,.545,h),[5,13]);for(let x of[-1,1])(h===Mn.z||$e()<.72)&&q_(n,x>0&&h!==0&&$e()<.4?"velvetR":"velvet",L(e-.1+$e()*.12,.8,h+x*(a-.19),0,x*.12+($e()-.5)*.3,0,[1,1,x]).multiply(L(0,0,0,x*.28,0,0)));for(let x of[-1,1])X_(n,h,x,t);n.add("brass",qt([I(e+.2,6.12,h-1.62),I(e+.2,6.12,h+1.62)],.022,12,2));for(let x of[-1,1])n.add("brass",$t([[0,0],[.03,.01],[.022,.03,1],[.05,.06],[.055,.1],[.02,.15],[0,.19]],18,4),L(e+.2,6.12,h+x*1.62,x*se/2)),n.add("brass",qt([I(e,6.2,h+x*1.45),I(e+.12,6.21,h+x*1.45),I(e+.2,6.13,h+x*1.45)],.014,8,5))}for(let h=-18;h<=16;h+=4)n.add("mahog",Dt(.24,.42,.74,.012,1),L(e+.08,.21,h),.8),n.add("mahog",Dt(.16,5.7,.52,.012,1),L(e+.06,3.2,h),.95),n.at(L(e+.147,.5,h+.24,0,se/2),()=>{bn(n,0,0,.48,1.5,{frame:.06,motif:1}),bn(n,0,1.55,.48,3.6,{frame:.06,motif:1})}),W_(n,L(e+.1,5.95,h),.62);for(let[h,f]of[[i,-21.2]])n.at(L(e+.02,.4,f,0,se/2),()=>bn(n,0,0,.75,2.4))}function W_(n,t,e){n.at(t,()=>{n.add("mahog",Dt(.26,.09,e*1.1,.015,2),L(0,.38,0)),n.add("gilt",Dt(.22,.03,e*1,.008,2),L(0,-.03,0));for(let i of[-1,1])n.add("gilt",qt(Array.from({length:22},(s,r)=>{let a=r/21*4.4*se/2+se/2,o=.105*(1-r/26);return I(.1,.24+Math.sin(a)*o,i*(e*.4+Math.cos(a)*o))}),s=>.017-.009*s,7,2)),n.add("gilt",Je(.024,10,8),L(.105,.24,i*e*.4));for(let i=-3;i<=3;i++)n.add("gilt",gc(.3-Math.abs(i)*.025,.085),L(.085,0,i*e*.125,0,se/2,0).multiply(L(0,0,0,0,0,-i*.07)),.85+$e()*.2)})}function gc(n,t){return ge(4,10,(e,i)=>{let s=Math.sin(Math.pow(i,.75)*se)*.5+.12*(1-i),r=(e-.5)*2;return[r*t*s,i*n,.02+.05*i*i*i*2+(1-r*r)*.016*(1-i)-(e===.5?.004:0),e*t,i*n]})}function pu(n,t,e,i,s,r,[a,o]=[3,3],l=.035){let c=a*6,h=o*6,f=(u,d)=>{let p=u*2-1,_=d*2-1,m=Math.pow(1-Math.pow(Math.abs(p),10),.35)*Math.pow(1-Math.pow(Math.abs(_),10*s/e),.35),g=i*.5*m,y=u*a,E=d*o,T=Math.abs(Math.sin(y*se)*1),w=Math.abs(Math.sin(E*se));return g-=l*(1-Math.pow(T*w+1e-4,.32))*m,[p*e/2*(.985+.015*m),g,_*s/2*(.985+.015*m),u*e,d*s]};n.add(t,ge(c,h,f,!0),r),n.add(t,ge(20,20,(u,d)=>{let p=f(u,d);return[p[0],-i*.5*Math.sqrt(Math.max(0,p[1]/i*2))*.9,p[2],p[3],p[4]]}),r,.8),n.add(t+"P",qt([[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]].flatMap(([u,d],p)=>u&&d?[I(u*(e/2-.05),0,d*(s/2-.004)),I(u*(e/2-.012),0,d*(s/2-.012)),I(u*(e/2-.004),0,d*(s/2-.05))].sort((_,m)=>(u*d>0?1:-1)*(p%1?0:1)*(Math.abs(_.x)-Math.abs(m.x))):[I(u*(e/2-.003),0,d*(s/2-.003))]),.0055,6,3,!0),r);for(let u=1;u<a;u++)for(let d=1;d<o;d++)n.add(t+"P",Je(.011,10,6),r.clone().multiply(L((u/a-.5)*e,i*.5-l+.005,(d/o-.5)*s,0,0,0,[1,.5,1])))}function q_(n,t,e){let s=r=>ge(14,14,(a,o)=>{let l=a*2-1,c=o*2-1,h=1-.12*(1-l*l)*Math.abs(c)-0,f=1-.12*(1-c*c)*Math.abs(l),u=Math.pow(Math.max(0,(1-l*l)*(1-c*c)),.42);return[l*.4/2*f,c*.4/2*h,r*.085*u*(1+.12*Math.sin(l*7+c*3)),a*.4,o*.4]},r<0);n.add(t,s(1),e),n.add(t,s(-1),e);for(let[r,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.add("fringe",$t([[.002,0],[.012,.008],[.008,.02],[.012,.028],[.018,.07],[.012,.075],[0,.072]],10,3),e.clone().multiply(L(r*.4/2,a*.4/2,0,se)))}function X_(n,t,e,i){let a=t+e*(Fe.w/2-.42),o=t+e*1.6,l=$e()*9,c=me.x0+.19;n.add("curtain",ge(76,40,(f,u)=>{let d=6.08*(1-u)+.02*u,p=d>2?ee(6.08,2,d):1-.55*ee(2,.1,d),_=Math.pow(p,d>2?2.1:1),m=we(a,o-e*.36,_),g=we(m,o-e*.02*_,f),y=8.5,E=we(.055,.026,_)*(1+.3*Math.sin(f*5+l)),T=f*y*2*se+l+.8*Math.sin(d*.9+f*4)*(1-_);return[c+E*Math.sin(T)+.02*Math.sin(T*.5+1)+.05*_*Math.sin(f*se),d,g+e*.012*Math.cos(T),f*1.6,d]},e>0));let h=we(o-e*.36,o,.5)-e*.01;n.add("fringe",qt([I(c-.06,2+.06,o+e*.02),I(c+.1,2,o-e*.06),I(c+.135,2-.03,h),I(c+.1,2,o-e*.33),I(c-.02,2+.05,o-e*.39)],.014,8,6)),n.add("fringe",qt([I(c+.13,2-.02,h),I(c+.14,2-.16,h+.01),I(c+.13,2-.26,h)],.007,6,4)),n.add("fringe",$t([[0,0],[.036,.003],[.03,.1],[.016,.17],[.022,.185],[.024,.205],[.01,.23],[0,.235]],20,4,(f,u)=>1+.09*Math.sin(f*18)*(u<.15?1:0)),L(c+.13,2-.48,h)),n.add("fringe",ge(1,80,(f,u)=>{let d=6.05-u*6.0200000000000005,p=d>2?ee(6.08,2,d):1-.55*ee(2,.1,d),_=Math.pow(p,d>2?2.1:1),m=we(a,o-e*.36,_);return[c+we(.055,.026,_)*Math.sin(l+.8*Math.sin(d*.9)*(1-_))+.004,d,m-e*(f*.05-.008)*(1+.08*Math.sin(d*90)),f*.05,d]},e>0))}function $_(n,t){n.at(L(t.x,t.y,t.z,0,t.ry??(t.s>0?se/2:-se/2)),()=>{n.add("brass",$t([[0,0],[.06,0,1],[.066,.008],[.05,.018],[.026,.024],[.02,.04],[0,.044]],26,4),L(0,0,0,se/2).multiply(L(0,0,0,0,0,0,[1,1,1.7]))),n.add("brass",qt([I(0,-.02,.03),I(0,-.09,.07),I(0,-.06,.13),I(0,.03,.12)],e=>.008-.002*e,8,8));for(let e of[-1,1])n.add("brass",qt([I(0,-.03,.02),I(e*.06,-.09,.03),I(e*.09,-.03,.035),I(e*.055,0,.035)],i=>.006-.004*i,7,7));n.add("brass",$t([[0,0],[.012,0],[.03,.014],[.032,.022,1],[.012,.024],[0,.024]],18,3),L(0,.03,.12)),n.add("shade",$t([[.018,0,1],[.045,.03],[.058,.075],[.042,.12],[.046,.15],[.06,.165]],28,5,(e,i)=>1+(i>.12?.1*(i-.12)/.045*Math.sin(e*6):0)),L(0,.05,.12),[1,.1,.55+$e()*.2])})}function Y_(n){let t=me.x1;n.add("mahogD",gi(me.z1-me.z0,7.1,40,7),L(t-.001,3.55,-2,0,-se/2),.8),n.at(L(t-.02,0,0,0,-se/2),()=>{for(let e=-22;e<12;e+=2)Math.abs(e+1)<1.5||(bn(n,e+.02,.14,.96,.9),bn(n,e+1.02,.14,.96,.9),!(e===-2||e===0)&&bn(n,e+.02,1.12,1.96,2.3,{motif:0}));for(let e of[-2,1.02])bn(n,e+.02,.14,.94,.9),bn(n,e+.02,1.12,.94,2.3,{motif:1});for(let e of[12,14,16])bn(n,e+.02,4.3,1.96,2.2,{motif:1});for(let e of[17.3])bn(n,e,.14,.66,3.3);n.add("mahog",Rn([[0,0,1],[.05,0,1],[.05,.1,1],[.04,.115],[.03,.13],[.012,.14,1],[0,.14]],[I(18,0,0),I(.95,0,0)],I(0,1,0))),n.add("mahog",Rn([[0,0,1],[.05,0,1],[.05,.1,1],[.04,.115],[.03,.13],[.012,.14,1],[0,.14]],[I(-.95,0,0),I(-22,0,0)],I(0,1,0)));for(let[e,i]of[[18,.95],[-.95,-22]])n.add("mahog",Rn([[0,0,1],[.014,0,1],[.03,.015],[.036,.035],[.02,.05,1],[0,.06]],[I(e,1.06,0),I(i,1.06,0)],I(0,1,0)),null,1.15)})}function Z_(n,t,e,i){n.at(L(t,0,e),()=>{n.add("mahog",Dt(.4,.12,.4,.012),L(0,.06,0),.8),n.add("mahog",$t([[.18,.12,1],[.19,.15],[.17,.19,1],[.15,.2],[.165,.235],[.14,.27,1],[.135,.28]],40,5)),n.add("brass",hn(.139,.012,8,40).rotateX(se/2),L(0,.3,0)),n.add("mahog",$t([[.13,.3,1],[.134,.8],[.13,1.6],[.112,i-.62],[.11,i-.56,1]],96,5,(s,r)=>1-.055*ee(.42,.5,r)*ee(i-.64,i-.72,r)*Math.pow(Math.abs(Math.cos(s*10)),.7)),null,1),n.add("brass",hn(.114,.012,8,40).rotateX(se/2),L(0,i-.54,0)),n.add("gilt",$t([[.1,i-.53,1],[.105,i-.45],[.14,i-.3],[.18,i-.22,1],[.15,i-.2]],32,5),null,.8);for(let s=0;s<10;s++)n.add("gilt",gc(.32,.13),L(0,i-.53,0,0,s*se/5).multiply(L(0,0,.098,.16)),.85+$e()*.25);n.add("mahog",Dt(.42,.09,.42,.016),L(0,i-.165,0)),n.add("mahog",Dt(.36,.06,.36,.01),L(0,i-.235,0));for(let s of[-1,1])n.add("mahogD",qt([I(0,i-.95,s*.1),I(0,i-.55,s*.22),I(0,i-.28,s*.55),I(0,i-.16,s*.98)],r=>.04-.02*r,8,8)),n.add("gilt",qt([I(0,i-.5,s*.28),I(0,i-.62,s*.48),I(0,i-.48,s*.62),I(0,i-.4,s*.5),I(0,i-.47,s*.44)],r=>.012-.007*r,7,7))})}function du(n,t){let e=Math.round(t/.8),i=t/e;n.add("mahog",Rn([[-.05,0,1],[.05,0,1],[.055,.02],[.045,.05],[.02,.065],[-.02,.065],[-.045,.05],[-.055,.02],[-.05,0]],[I(0,.93,0),I(t,.93,0)],I(0,1,0)),null,1.1),n.add("iron",qt([I(0,.08,0),I(t,.08,0)],.011,7,1)),n.add("iron",qt([I(0,.86,0),I(t,.86,0)],.009,7,1));for(let s=0;s<e;s++)n.at(L((s+.5)*i),()=>{for(let r of[-1,1])n.add("iron",qt([I(0,.08,0),I(r*.1*i,.3,0),I(r*.42*i,.42,0),I(r*.46*i,.68,0),I(r*.28*i,.8,0),I(r*.16*i,.68,0),I(r*.24*i,.58,0)],a=>.01-.004*a,6,5)),n.add("iron",qt([I(r*.06*i,.2,0),I(r*.3*i,.14,0),I(r*.44*i,.22,0),I(r*.36*i,.3,0)],a=>.008-.004*a,6,5)),n.add("gilt",Je(.016,8,6),L(r*.24*i,.58,0));n.add("iron",qt([I(0,.08,0),I(0,.86,0)],.007,6,1)),n.add("gilt",gc(.2,.1),L(0,.42,-.02),1),n.add("gilt",Je(.026,10,8),L(0,.42,0)),n.add("iron",Dt(.012,.86,.012,.002),L(i/2,.47,0))})}function K_(n){let{x:t,y:e,t:i}=Ve,s=Ve.z0,r=Ve.z1,a=r-s,o=(s+r)/2;n.add("mahog",ge(1,1,(f,u)=>[t+f*(7-t),e,s+u*a,u*a,f*2.1],!0),null,.75),n.add("mahogD",ge(1,1,(f,u)=>[t+f*(7-t),e-i,s+u*a,u*a,f*2.1]),null,1.1),n.add("carpet",ge(1,1,(f,u)=>[t+.45+f*.95,e+.008,s+.4+u*(a-.8),.16+f*.68,u*9],!0),null,.8),n.add("mahog",Rn([[-.02,-i-.02,1],[.03,-i-.02,1],[.04,-i+.03],[.025,-i+.05,1],[.025,-.09,1],[.05,-.07],[.075,-.03],[.08,0,1],[-.1,.002]],[I(t,e,r),I(t,e,s)],I(0,1,0)),null,1),n.add("gilt",qt([I(t-.034,e-.16,s),I(t-.034,e-.16,r)],.009,7,1));for(let f=-20;f<r;f+=4)for(let u of[-1,0,1])n.add("gilt",gc(.13,.09),L(t-.03,e-.22,f+u*.5,0,-se/2),1);n.add("mahog",Dt(2.1,e-.1,.1,.01),L(5.95,e/2*0+e-.2,r),1e-4);for(let f=-18;f<=10;f+=4){Z_(n,t+.04,f,e);for(let u of[f])n.add("mahogD",Dt(7-t,.12,.14,.012),L((t+7)/2,e-i-.05,u))}n.at(L(t+.05,e,r,0,se/2),()=>du(n,a));for(let f=-18;f<=r;f+=4)n.add("mahog",Dt(.11,1.06,.11,.012),L(t+.05,e+.53,f)),n.add("brass",Je(.052,18,12),L(t+.05,e+1.12,f));n.add("mahog",Dt(.11,1.06,.11,.012),L(t+.05,e+.53,r)),n.add("brass",Je(.052,18,12),L(t+.05,e+1.12,r)),n.at(L(t+.05,e,r),()=>du(n,ni.x0-t-.05));let l=new Dn,c=[[.26,.05,.04],[.1,.15,.08],[.05,.09,.19],[.33,.2,.08],[.12,.05,.03],[.38,.28,.15],[.17,.04,.09],[.07,.12,.13]],h=2.62;for(let f=s+.1;f<r-.5;f+=1.9){let u=Math.min(1.9,r-f);n.add("mahog",Dt(.42,h,.05,.006),L(6.79,e+h/2,f)),n.add("mahog",Dt(.44,.16,u,.012),L(6.79,e+h+.06,f+u/2),1.1),n.add("gilt",Dt(.45,.012,u,.003),L(6.785,e+h-.02,f+u/2));for(let d=0;d<6;d++){let p=e+.1+d*.42;n.add("mahog",Dt(.38,.025,u-.05,.004),L(6.8,p,f+u/2),.8);let _=f+.06,m=$e()<.3;for(;_<f+u-.1;){if($e()<.06){_+=.04+$e()*.14;continue}let g=.018+$e()*$e()*.05,y=.22+$e()*.13,E=.16+$e()*.06,T=c[($e()*$e()*8+$e()*3|0)%8].map(w=>w*(.55+$e()*.8));if(n.add("books",J_(g*.96,y,E),L(6.98-.02,p+.0125,_+g/2,0,0,$e()<.05?.16:0),T),$e()<.6)for(let w of[.16,.8])n.add("gilt",gi(g*.8,.006),L(6.96-E-g*.145,p+.0125+y*w,_+g/2,0,-se/2));_+=g}}}for(let f of[-15,5]){n.add("mahog",qt([I(6.28,e,f-.24),I(6.5,e+2.45,f-.2)],.02,8,1)),n.add("mahog",qt([I(6.28,e,f+.24),I(6.5,e+2.45,f+.2)],.02,8,1));for(let u=1;u<9;u++)n.add("mahog",qt([I(6.28+.22*u/9,e+2.45*u/9,f-.23),I(6.28+.22*u/9,e+2.45*u/9,f+.23)],.014,7,1))}for(let f of ru)n.at(L(f[0],e,f[2]),()=>{n.add("mahog",$t([[.24,.7,1],[.26,.715],[.25,.735,1],[0,.735]],30,4)),n.add("mahog",$t([[.15,0,1],[.16,.03],[.05,.1],[.03,.35],[.045,.6],[.12,.7,1],[0,.7]],24,5)),n.add("brass",$t([[.075,.735,1],[.08,.75],[.03,.78],[.012,.85],[.018,.95],[.009,1.05],[.009,1.28]],22,5)),n.add("shade",mu(.17,.09,.17),L(0,1.24,0),[1,0,.7]),n.add("books",Dt(.15,.035,.21,.004),L(.08,.755,.13,0,.5),[.2,.05,.06]),n.add("books",Dt(.14,.03,.2,.004),L(.08,.788,.12,0,.2),[.06,.1,.16])})}function J_(n,t,e){let s=[],r=[],a=[],o=[],l=[[0,n/2],[-e,n/2]];for(let f=1;f<4;f++){let u=se*f/4;l.push([-e-Math.sin(u)*n*.28,Math.cos(u)*n/2])}l.push([-e,-n/2],[0,-n/2]);let c=$e()*5;l.forEach(([f,u],d)=>{let p=l[Math.max(0,d-1)],_=l[Math.min(l.length-1,d+1)],m=_[1]-p[1],g=-(_[0]-p[0]),y=Math.hypot(m,g);for(let E of[0,t])s.push(f,E,u),r.push(d===0||d===l.length-1?0:m/y,0,d===0?1:d===l.length-1?-1:g/y),a.push(E+c,d*.02)});for(let f=0;f<l.length-1;f++){let u=f*2;o.push(u,u+2,u+1,u+1,u+2,u+3)}let h=s.length/3;l.forEach(([f,u])=>{s.push(f,t,u),r.push(0,1,0),a.push(f+c,u)});for(let f=1;f<l.length-1;f++)o.push(h,h+f+1,h+f);return As(s,r,a,o)}var mu=(n,t,e)=>$t([[n,0,1],[n*.985,e*.06],[we(n,t,.42)*.95,e*.5],[t,e,1]],72,6,i=>1+.012*Math.sin(i*36));function Q_(n){let{x0:t,x1:e,zTop:i,zBot:s,n:r}=ni,a=Ve.y/r,o=(s-i)/r,l=e-t;for(let d=0;d<r;d++){let p=Ve.y-(d+1)*a,_=i+(d+.5)*o;n.add("mahog",Dt(l,.035,o+.035,.01),L((t+e)/2,p+a-.0175-a+0,_),.95+$e()*.1),p>.01&&n.add("mahogD",Dt(l-.04,p,o,.004),L((t+e)/2,p/2-.03,_)),n.add("carpet",ge(1,3,(m,g)=>{let y=[[0,0],[o-.005,0],[o+.012,-.02],[o+.012,-a]][Math.round(g*3)];return[t+.25+m*(l-.5),p+.004+y[1],_-o/2+y[0],.16+m*.68,d*.06+g*.06]},!0)),n.add("brass",qt([I(t+.2,p+.012,_-o/2+.012),I(e-.2,p+.012,_-o/2+.012)],.006,7,1))}let c=Math.hypot(s-i,Ve.y),h=Math.atan2(Ve.y,s-i),f=new Qt().set(0,0,1,t-.02,-Ve.y/(s-i),1,0,Ve.y,1,0,0,i,0,0,0,1);n.at(f,()=>du(n,s-i));for(let[d,p]of[[s+.06,0],[i,Ve.y]])n.add("mahog",Dt(.15,1.22,.15,.014),L(t-.02,p+.61,d),1.05),n.add("brass",$t([[.04,0,1],[.055,.02],[.03,.045],[.07,.11],[.06,.18],[.02,.22],[0,.26]],24,5),L(t-.02,p+1.22,d));let u=new Hn([[i,0],[s,0],[i,Ve.y-.08]].map(d=>new Mt(...d)));n.add("mahog",Wr(u),L(t-.012,0,0,0,-se/2).multiply(new Qt().makeScale(1,1,1)),.8),n.at(L(t-.03,0,0,0,-se/2),()=>{for(let d=0;d<4;d++){let p=Ve.y*(1-(d+1)/5.6)-.3;p>.5&&bn(n,i+.08+d,.12,.94,p,{motif:d<2})}})}function j_(n,t){let e=r=>{r.moveTo(-7,0),r.lineTo(-7,7);for(let a=1;a<40;a++){let o=-7+14*a/40;r.lineTo(o,lc(o))}r.lineTo(7,7),r.lineTo(7,0),r.closePath()},i=new Hn;e(i),n.add("plaster",Wr(i),L(0,0,me.z0)),n.at(L(0,0,me.z0+.02),()=>{for(let r=0;r<12;r++){let a=-7+r*14/12,o=14/12-.03;bn(n,a+.015,.5,o,1),Math.abs(a+o/2)>1.8&&bn(n,a+.015,1.6,o,2.9,{motif:1})}n.add("mahog",Rn([[0,0,1],[.03,0],[.05,.05],[.1,.09],[.11,.14,1],[0,.15]],[I(-7,4.55,0),I(7,4.55,0)],I(0,1,0)),null,1.05),n.add("gilt",qt([I(-7,4.57,.045),I(7,4.57,.045)],.01,7,1))}),n.at(L(0,1.55,me.z0+.1),()=>{n.add("mahog",Dt(3,3,.08,.02),L(0,1.5,0),.8),n.add("mahog",Rn([[0,0,1],[0,.07],[-.05,.1],[-.1,.07,1],[-.13,.07],[-.17,.03]],[I(-1.5,0,.03),I(-1.5,3,.03),I(1.5,3,.03),I(1.5,0,.03)],I(0,0,1),!0),null,1.1),n.add("gilt",Rn([[-.1,.07],[-.115,.085],[-.13,.07]],[I(-1.5,0,.03),I(-1.5,3,.03),I(1.5,3,.03),I(1.5,0,.03)],I(0,0,1),!0)),n.add("demo",gi(2.68,2.68),L(0,1.5,.045));for(let r of[-1,1])for(let a of[-1,1])n.add("gilt",qt([I(r*.1,3.08,.05),I(r*.5,3.2+.1*a,.05),I(r*.9,3.1,.05),I(r*1.2,3.22,.05),I(r*1.05,3.3,.05)],o=>.02-.012*o,7,7));n.add("gilt",Je(.09,18,12),L(0,3.12,.05,0,0,0,[1,1,.5])),n.add("brass",qt([I(0,3.05,0),I(0,3.35,.1),I(0,3.36,.5),I(0,3.26,.68)],.014,8,8)),n.add("brass",$t([[.05,0,1],[.05,1.1,1]],18,1),L(-.55,3.24,.68,0,0,-se/2)),n.add("shade",Dt(1.06,.012,.05,.004),L(0,3.196,.69),[1,0,1.4])}),n.at(L(0,7.35,me.z0+.08),()=>{n.add("bigclock",ge(48,1,(r,a)=>{let o=r*2*se;return[Math.sin(o)*a*1.12,Math.cos(o)*a*1.12,.05,.5+Math.sin(o)*a*.5,.5+Math.cos(o)*a*.5]},!1)),n.add("mahog",hn(1.24,.13,14,72)),n.add("gilt",hn(1.12,.035,10,72),L(0,0,.06)),n.add("gilt",hn(1.37,.022,8,72),L(0,0,.03));for(let r=0;r<24;r++){let a=r*se/12;n.add("gilt",r%2?Je(.03,10,8):$t([[0,0],[.05,.02],[.03,.12],[0,.26]],8,4),L(Math.sin(a)*1.4,Math.cos(a)*1.4,.02,0,0,-a))}});for(let r of[-1,1])ex(n,r*3.9,me.z0+.34,1.7,5.9,r);let s=sn.x;n.add("mahog",Dt(2*s,sn.h-.06,sn.z-me.z0-.02,.02),L(0,sn.h/2-.03,(sn.z+me.z0)/2),.8),n.add("mahog",Dt(2*s+.1,.06,sn.z-me.z0+.05,.02,0),L(0,sn.h-.03,(sn.z+me.z0)/2+.03),1.1),n.at(L(0,0,sn.z),()=>{for(let r=0;r<8;r++)r!==3&&r!==4&&bn(n,-s+r*s/4+.02,.02,s/4-.04,.35,{frame:.045,inlay:!1})}),n.add("mahog",Dt(2.6,.15,.7,.015),L(0,.075,sn.z+.35)),n.add("mahog",Dt(2.6,.15,.35,.015),L(0,.225,sn.z+.175)),n.add("carpet",ge(1,9,(r,a)=>{let o=[[.95,.006],[.712,.008],[.71,.15],[.7,.158],[.362,.158],[.36,.3],[.35,.308],[.002,.308],[0,.45],[-3.7,.459]][Math.round(a*9)];return[-1.05+2.1*r,o[1],sn.z+o[0],.04+r*.92,a*.8]})),n.at(L(2.35,sn.h,-19.6),()=>{n.add("marble",Dt(.5,.1,.5,.02),L(0,.05,0)),n.add("marble",$t([[.19,.1,1],[.2,.14],[.16,.2,1],[.15,.8],[.17,.92,1],[.21,.97],[.21,1.02,1],[0,1.02]],40,5)),tx(n,1.02)}),i=new Hn,e(i),n.add("plaster",Wr(i),L(0,0,me.z1,0,se)),n.at(L(0,0,me.z1-.02,0,se),()=>{for(let a of[-1,1])for(let o=0;o<4;o++){let c=a>0?2.05+o*1.24:-2.05-o*1.24-1.18;bn(n,c,.14,1.18,.9),bn(n,c,1.12,1.18,3.3,{motif:1})}n.add("mahog",Rn([[0,0,1],[.03,0],[.05,.05],[.1,.09],[.11,.14,1],[0,.15]],[I(-7,4.5,0),I(-2,4.5,0)],I(0,1,0))),n.add("mahog",Rn([[0,0,1],[.03,0],[.05,.05],[.1,.09],[.11,.14,1],[0,.15]],[I(2,4.5,0),I(7,4.5,0)],I(0,1,0)));for(let a of[-1,1])n.add("mahogD",Dt(.94*1.1,3.5,.06,.012,1),L(a*.53,1.77,.02)),n.add(a>0?"glassSun":"glassMoon",gi(.74,2.1),L(a*.53,2.2,.054)),n.add("mahog",Rn([[0,0,1],[0,.03],[-.03,.045],[-.055,.01,1]],[I(a*.53-.43,1.09,.05),I(a*.53-.43,3.31,.05),I(a*.53+.43,3.31,.05),I(a*.53+.43,1.09,.05)],I(0,0,1),!0)),n.at(L(a*.53-.45,.14,.055),()=>bn(n,0,0,.9,.82,{frame:.06,motif:1})),n.add("brass",qt([I(a*.11,1.35,.06),I(a*.11,1.38,.12),I(a*.115,1.62,.13),I(a*.1,1.86,.12),I(a*.11,1.9,.06)],.011,10,8)),n.add("brass",Dt(.05,.66,.008,.003),L(a*.11,1.62,.056));let r=[I(-1.12,0,0),I(-1.12,3.6,0)];for(let a=1;a<20;a++){let o=se*(1-a/20);r.push(I(Math.cos(o)*1.12,3.6+Math.sin(o)*.95,0))}r.push(I(1.12,3.6,0),I(1.12,0,0)),n.add("mahog",Rn([[-.03,0,1],[-.03,.12],[.04,.16],[.1,.12,1],[.16,.13],[.24,.07,1],[.3,.07],[.34,0]],r,I(0,0,1)),null,1.05),n.add("gilt",Rn([[.03,.14],[.045,.175],[.07,.14]],r,I(0,0,1))),n.add("mahogD",Dt(2.2,.1,.1,.01),L(0,3.58,.04)),n.add("glassFan",ge(24,1,(a,o)=>{let l=se*(1-a);return[Math.cos(l)*o*1.1,3.62+Math.sin(l)*o*.92,.03,.5+Math.cos(l)*(.14+o*.34),.69+Math.sin(l)*(.07+o*.17)]},!1));for(let a=1;a<6;a++){let o=se*a/6;n.add("mahogD",qt([I(0,3.62,.04),I(Math.cos(o)*1.1,3.62+Math.sin(o)*.93,.04)],.014,7,1))}})}function tx(n,t){n.add("silver",$t([[.1,0,1],[.105,.012],[.09,.03],[.045,.06],[.022,.1],[.035,.125],[.02,.15],[.03,.17],[.09,.22],[.125,.32],[.12,.42],[.135,.45,1],[.128,.452,1],[.11,.4],[0,.34]],56,6,(e,i)=>1+(i>.18&&i<.36?.02*Math.abs(Math.cos(e*9)):0)),L(0,t,0));for(let e of[-1,1])n.add("silver",qt([I(e*.12,t+.4,0),I(e*.21,t+.44,0),I(e*.23,t+.33,0),I(e*.16,t+.27,0),I(e*.1,t+.235,0)],i=>.009-.003*i,9,8))}function ex(n,t,e,i,s,r){let a=$e()*9;n.add("velvetR",ge(110,24,(o,l)=>{let c=o*11*2*se+a,h=.07*(1+.25*Math.sin(o*7));return[t+(o-.5)*i,sn.h+s*(1-l),e+h*Math.sin(c+.3*Math.sin(l*5))+.02*l,o*i*1.7,l*s]})),n.add("gilt",Dt(i+.16,.22,.3,.02),L(t,sn.h+s+.06,e-.02)),n.add("fringe",ge(110,1,(o,l)=>{let c=o*11*2*se+a;return[t+(o-.5)*i,sn.h+.09-l*.085,e+.07*(1+.25*Math.sin(o*7))*Math.sin(c+.3*Math.sin(5))+.026,o*i,l*.1]}))}function nx(n,t){let e=me.x1,i=$a.w/2,s=$a.h;n.at(L(e,0,$a.z,0,-se/2),()=>{for(let r of[-1,1])n.add("marble",Dt(.34,1.42,.42,.02),L(r*(i+.02),.71,.2)),n.add("marble",$t([[.1,0,1],[.105,.05],[.07,.1],[.06,.5],[.07,1],[.1,1.12,1],[.12,1.16]],32,5),L(r*(i+.02),.1,.46)),n.add("marble",Dt(.36,.1,.62,.015),L(r*(i+.02),.05,.3)),n.add("marble",Dt(.36,.08,.62,.015),L(r*(i+.02),1.29,.3)),n.add("gilt",qt(Array.from({length:18},(a,o)=>{let l=o/17*6+1,c=.09*(1-o/22);return I(r*(i+.02)+Math.cos(l)*c,.85+Math.sin(l)*c,.415)}),a=>.011-.006*a,7,2));n.add("marble",Dt(2,.26,.44,.02),L(0,1.29,.2)),n.add("marble",Dt(2.3,.07,.72,.025),L(0,1.45,.3)),n.add("marble",Dt(2.2,.05,.95,.02),L(0,.012,.55)),n.add("soot",Dt(1.4,.05,.5,.01),L(0,.03,.12)),n.add("soot",gi(1.5,1.3),L(0,.6,.012));for(let r of[-1,1])n.add("soot",gi(.45,1.3),L(r*.6,.6,.2,0,-r*se/2));for(let r of[-1,1])n.add("iron",$t([[.05,0,1],[.03,.04],[.018,.1],[.03,.16],[.014,.22],[.014,.36],[.04,.42],[0,.47]],16,4),L(r*.46,.04,.42)),n.add("iron",qt([I(r*.46,.13,.42),I(r*.44,.13,.05)],.012,6,1));for(let r=0;r<3;r++)n.add("iron",qt([I(-.46,.12+r*.05,.4),I(0,.11+r*.05,.42),I(.46,.12+r*.05,.4)],.008,6,3));for(let[r,a,o,l,c,h,f]of[[-.05,.2,.24,.062,.72,.1,.03],[.1,.19,.12,.055,.66,-.2,-.05],[.02,.3,.18,.048,.56,.35,.1]])n.add("ember",$t([[0,0],[l*.8,.004,1],[l,.03],[l*.94,c*.5],[l*1.02,c-.03],[l*.8,c,1],[0,c]],18,4,(u,d)=>1+.09*Math.sin(u*5+d*30)+.05*Math.sin(u*11)),L(r-c/2*Math.cos(h),a,o+c/2*Math.sin(h),0,h,-se/2+f));n.add("ember",ge(28,14,(r,a)=>{let o=(r-.5)*.95,l=.04+a*.4,c=yn(o*24+9,l*24);return[o,.06+.075*c*(1-(2*r-1)**2)+.03*yn(o*60,l*60),l,o,l]},!0)),n.at(L(-1,1.52,.06),()=>bn(n,0,0,2,1.95,{frame:.1,inlay:!1})),n.add("bigclock",ge(48,1,(r,a)=>{let o=r*2*se;return[Math.sin(o)*a*.62,2.5+Math.cos(o)*a*.62,.09,.5+Math.sin(o)*a*.5,.5+Math.cos(o)*a*.5]}),null,.8),n.add("gilt",hn(.65,.04,12,56),L(0,2.5,.08));for(let r of[-1,1])n.add("brass",$t([[.055,0,1],[.06,.012],[.02,.03],[.012,.09],[.02,.12],[.01,.16],[.026,.19],[.014,.2]],20,4),L(r*.85,1.485,.3)),n.add("wax",$t([[.0105,0,1],[.0108,.12+r*.03],[.009,.125+r*.03,1],[0,.121+r*.03]],14,3),L(r*.85,1.68,.3))})}function tp(n){let t=new Dn;t.add("brass",qt([I(0,0,0),I(0,-n+.55,0)],.011,8,1));for(let e=-.3;e>-n+.7;e-=.55)t.add("brass",Je(.03,12,8),L(0,e,0));t.add("brass",$t([[0,0],[.03,.01],[.06,.05],[.025,.1],[.05,.16],[.11,.24],[.1,.32],[.04,.4],[.03,.5],[.055,.56],[.02,.62],[0,.66]],32,6),L(0,-n-.12,0)),t.add("gilt",hn(.52,.02,10,64).rotateX(se/2),L(0,-n+.02,0)),t.add("gilt",hn(.545,.008,8,64).rotateX(se/2),L(0,-n+.055,0));for(let e=0;e<12;e++)t.at(L(0,-n,0,0,e*se/6),()=>{let i=e%2,s=i?.52:.74,r=i?.16:.02;t.add("brass",qt([I(.08,.12,0),I(.26,-.1,0),I(.5,-.06,0),I(s+.02,r-.05,0),I(s,r+.04,0)],a=>.013-.005*a,8,6)),t.add("brass",qt([I(.3,-.09,0),I(.38,.06,0),I(.3,.13,0),I(.25,.06,0)],a=>.007-.004*a,6,6)),t.add("brass",$t([[0,0],[.02,.004],[.034,.018],[.012,.022],[0,.022]],14,3),L(s,r+.04,0)),t.add("shade",$t([[.014,0,1],[.036,.02],[.05,.06],[.042,.095],[.052,.115]],20,4,(a,o)=>1+(o>.09?.08*Math.sin(a*5):0)),L(s,r+.062,0),[1,.05,.85+.3*$e()])});return t}function ix(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function sx(n,t,e,i,s){let r={move:n,variations:s};return t&&(r.suffix=t),e&&(r.nag=e),i!==null&&(r.comment=i),r}function rx(...n){let[t,...e]=n,i=t;for(let s of e)s!==null&&(i.variations=[s,...s.variations],s.variations=[],i=s);return t}function ax(n,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let i=e.variations[0];if(!i){e.comment=t.marker.comment;break}e=i}}return{headers:n,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function ox(n,t){function e(){this.constructor=n}e.prototype=t.prototype,n.prototype=new e}function Xr(n,t,e,i){var s=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(s,Xr.prototype),s.expected=t,s.found=e,s.location=i,s.name="SyntaxError",s}ox(Xr,Error);function gu(n,t,e){return e=e||" ",n.length>t?n:(t-=n.length,e+=e.repeat(t),n+e.slice(0,t))}Xr.prototype.format=function(n){var t="Error: "+this.message;if(this.location){var e=null,i;for(i=0;i<n.length;i++)if(n[i].source===this.location.source){e=n[i].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(e){var o=this.location.end,l=gu("",r.line.toString().length," "),c=e[s.line-1],h=s.line===o.line?o.column:c.length+1,f=h-s.column||1;t+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+gu("",s.column-1," ")+gu("",f,"^")}else t+=`
 at `+a}return t};Xr.buildMessage=function(n,t){var e={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(f){return Array.isArray(f)?r(f[0])+"-"+r(f[1]):r(f)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function i(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+i(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+i(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+i(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+i(h)})}function a(c){return e[c.type](c)}function o(c){var h=c.map(a),f,u;if(h.sort(),h.length>0){for(f=1,u=1;f<h.length;f++)h[f-1]!==h[f]&&(h[u]=h[f],u++);h.length=u}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(n)+" but "+l(t)+" found."};function lx(n,t){t=t!==void 0?t:{};var e={},i=t.grammarSource,s={pgn:Y},r=Y,a="[",o='"',l="]",c=".",h="O-O-O",f="O-O",u="0-0-0",d="0-0",p="$",_="{",m="}",g=";",y="(",E=")",T="1-0",w="0-1",x="1/2-1/2",v="*",S=/^[a-zA-Z]/,N=/^[^"]/,C=/^[0-9]/,O=/^[.]/,F=/^[a-zA-Z1-8\-=]/,U=/^[+#]/,G=/^[!?]/,$=/^[^}]/,K=/^[^\r\n]/,q=/^[ \t\r\n]/,nt=un("tag pair"),Q=Me("[",!1),ct=Me('"',!1),xt=Me("]",!1),It=un("tag name"),Zt=Ge([["a","z"],["A","Z"]],!1,!1),rt=un("tag value"),Et=Ge(['"'],!0,!1),Ft=un("move number"),kt=Ge([["0","9"]],!1,!1),Tt=Me(".",!1),Wt=Ge(["."],!1,!1),Ue=un("standard algebraic notation"),Kt=Me("O-O-O",!1),ce=Me("O-O",!1),re=Me("0-0-0",!1),ot=Me("0-0",!1),pt=Ge([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),mt=Ge(["+","#"],!1,!1),Nt=un("suffix annotation"),St=Ge(["!","?"],!1,!1),ne=un("NAG"),Vt=Me("$",!1),_e=un("brace comment"),xe=Me("{",!1),ye=Ge(["}"],!0,!1),P=Me("}",!1),Ut=un("rest of line comment"),Ct=Me(";",!1),At=Ge(["\r",`
`],!0,!1),st=un("variation"),Gt=Me("(",!1),zt=Me(")",!1),Ot=un("game termination marker"),R=Me("1-0",!1),M=Me("0-1",!1),W=Me("1/2-1/2",!1),lt=Me("*",!1),et=un("whitespace"),_t=Ge([" ","	","\r",`
`],!1,!1),yt=function(A,z){return ax(A,z)},it=function(A){return Object.fromEntries(A)},j=function(A,z){return[A,z]},vt=function(A,z){return{root:A,marker:z}},Pt=function(A,z){return rx(ix(A),...z.flat())},D=function(A,z,k,at,ut){return sx(A,z,k,at,ut)},tt=function(A){return A},ht=function(A){return A.replace(/[\r\n]+/g," ")},gt=function(A){return A.trim()},wt=function(A){return A},bt=function(A,z){return{result:A,comment:z}},H=t.peg$currPos|0,dt=[{line:1,column:1}],te=H,Ht=t.peg$maxFailExpected||[],J=t.peg$silentFails|0,ae;if(t.startRule){if(!(t.startRule in s))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');r=s[t.startRule]}function Me(A,z){return{type:"literal",text:A,ignoreCase:z}}function Ge(A,z,k){return{type:"class",parts:A,inverted:z,ignoreCase:k}}function ls(){return{type:"end"}}function un(A){return{type:"other",description:A}}function qi(A){var z=dt[A],k;if(z)return z;if(A>=dt.length)k=dt.length-1;else for(k=A;!dt[--k];);for(z=dt[k],z={line:z.line,column:z.column};k<A;)n.charCodeAt(k)===10?(z.line++,z.column=1):z.column++,k++;return dt[A]=z,z}function Ri(A,z,k){var at=qi(A),ut=qi(z),Rt={source:i,start:{offset:A,line:at.line,column:at.column},end:{offset:z,line:ut.line,column:ut.column}};return Rt}function Yt(A){H<te||(H>te&&(te=H,Ht=[]),Ht.push(A))}function hi(A,z,k){return new Xr(Xr.buildMessage(A,z),A,z,k)}function Y(){var A,z,k;return A=H,z=ft(),k=de(),A=yt(z,k),A}function ft(){var A,z,k;for(A=H,z=[],k=Lt();k!==e;)z.push(k),k=Lt();return k=X(),A=it(z),A}function Lt(){var A,z,k,at,ut,Rt,jt;return J++,A=H,X(),n.charCodeAt(H)===91?(z=a,H++):(z=e,J===0&&Yt(Q)),z!==e?(X(),k=ie(),k!==e?(X(),n.charCodeAt(H)===34?(at=o,H++):(at=e,J===0&&Yt(ct)),at!==e?(ut=he(),n.charCodeAt(H)===34?(Rt=o,H++):(Rt=e,J===0&&Yt(ct)),Rt!==e?(X(),n.charCodeAt(H)===93?(jt=l,H++):(jt=e,J===0&&Yt(xt)),jt!==e?A=j(k,ut):(H=A,A=e)):(H=A,A=e)):(H=A,A=e)):(H=A,A=e)):(H=A,A=e),J--,A===e&&J===0&&Yt(nt),A}function ie(){var A,z,k;if(J++,A=H,z=[],k=n.charAt(H),S.test(k)?H++:(k=e,J===0&&Yt(Zt)),k!==e)for(;k!==e;)z.push(k),k=n.charAt(H),S.test(k)?H++:(k=e,J===0&&Yt(Zt));else z=e;return z!==e?A=n.substring(A,H):A=z,J--,A===e&&(z=e,J===0&&Yt(It)),A}function he(){var A,z,k;for(J++,A=H,z=[],k=n.charAt(H),N.test(k)?H++:(k=e,J===0&&Yt(Et));k!==e;)z.push(k),k=n.charAt(H),N.test(k)?H++:(k=e,J===0&&Yt(Et));return A=n.substring(A,H),J--,z=e,J===0&&Yt(rt),A}function de(){var A,z,k;return A=H,z=pe(),X(),k=Z(),k===e&&(k=null),X(),A=vt(z,k),A}function pe(){var A,z,k,at;for(A=H,z=Un(),z===e&&(z=null),k=[],at=He();at!==e;)k.push(at),at=He();return A=Pt(z,k),A}function He(){var A,z,k,at,ut,Rt,jt,Se;if(A=H,X(),tn(),X(),z=Oe(),z!==e){for(k=Xn(),k===e&&(k=null),at=[],ut=en();ut!==e;)at.push(ut),ut=en();for(ut=X(),Rt=Un(),Rt===e&&(Rt=null),jt=[],Se=B();Se!==e;)jt.push(Se),Se=B();A=D(z,k,at,Rt,jt)}else H=A,A=e;return A}function tn(){var A,z,k,at,ut,Rt;for(J++,A=H,z=[],k=n.charAt(H),C.test(k)?H++:(k=e,J===0&&Yt(kt));k!==e;)z.push(k),k=n.charAt(H),C.test(k)?H++:(k=e,J===0&&Yt(kt));if(n.charCodeAt(H)===46?(k=c,H++):(k=e,J===0&&Yt(Tt)),k!==e){for(at=X(),ut=[],Rt=n.charAt(H),O.test(Rt)?H++:(Rt=e,J===0&&Yt(Wt));Rt!==e;)ut.push(Rt),Rt=n.charAt(H),O.test(Rt)?H++:(Rt=e,J===0&&Yt(Wt));z=[z,k,at,ut],A=z}else H=A,A=e;return J--,A===e&&(z=e,J===0&&Yt(Ft)),A}function Oe(){var A,z,k,at,ut,Rt;if(J++,A=H,z=H,n.substr(H,5)===h?(k=h,H+=5):(k=e,J===0&&Yt(Kt)),k===e&&(n.substr(H,3)===f?(k=f,H+=3):(k=e,J===0&&Yt(ce)),k===e&&(n.substr(H,5)===u?(k=u,H+=5):(k=e,J===0&&Yt(re)),k===e&&(n.substr(H,3)===d?(k=d,H+=3):(k=e,J===0&&Yt(ot)),k===e))))if(k=H,at=n.charAt(H),S.test(at)?H++:(at=e,J===0&&Yt(Zt)),at!==e){if(ut=[],Rt=n.charAt(H),F.test(Rt)?H++:(Rt=e,J===0&&Yt(pt)),Rt!==e)for(;Rt!==e;)ut.push(Rt),Rt=n.charAt(H),F.test(Rt)?H++:(Rt=e,J===0&&Yt(pt));else ut=e;ut!==e?(at=[at,ut],k=at):(H=k,k=e)}else H=k,k=e;return k!==e?(at=n.charAt(H),U.test(at)?H++:(at=e,J===0&&Yt(mt)),at===e&&(at=null),k=[k,at],z=k):(H=z,z=e),z!==e?A=n.substring(A,H):A=z,J--,A===e&&(z=e,J===0&&Yt(Ue)),A}function Xn(){var A,z,k;for(J++,A=H,z=[],k=n.charAt(H),G.test(k)?H++:(k=e,J===0&&Yt(St));k!==e;)z.push(k),z.length>=2?k=e:(k=n.charAt(H),G.test(k)?H++:(k=e,J===0&&Yt(St)));return z.length<1?(H=A,A=e):A=z,J--,A===e&&(z=e,J===0&&Yt(Nt)),A}function en(){var A,z,k,at,ut;if(J++,A=H,X(),n.charCodeAt(H)===36?(z=p,H++):(z=e,J===0&&Yt(Vt)),z!==e){if(k=H,at=[],ut=n.charAt(H),C.test(ut)?H++:(ut=e,J===0&&Yt(kt)),ut!==e)for(;ut!==e;)at.push(ut),ut=n.charAt(H),C.test(ut)?H++:(ut=e,J===0&&Yt(kt));else at=e;at!==e?k=n.substring(k,H):k=at,k!==e?A=tt(k):(H=A,A=e)}else H=A,A=e;return J--,A===e&&J===0&&Yt(ne),A}function Un(){var A;return A=Xi(),A===e&&(A=b()),A}function Xi(){var A,z,k,at,ut;if(J++,A=H,n.charCodeAt(H)===123?(z=_,H++):(z=e,J===0&&Yt(xe)),z!==e){for(k=H,at=[],ut=n.charAt(H),$.test(ut)?H++:(ut=e,J===0&&Yt(ye));ut!==e;)at.push(ut),ut=n.charAt(H),$.test(ut)?H++:(ut=e,J===0&&Yt(ye));k=n.substring(k,H),n.charCodeAt(H)===125?(at=m,H++):(at=e,J===0&&Yt(P)),at!==e?A=ht(k):(H=A,A=e)}else H=A,A=e;return J--,A===e&&(z=e,J===0&&Yt(_e)),A}function b(){var A,z,k,at,ut;if(J++,A=H,n.charCodeAt(H)===59?(z=g,H++):(z=e,J===0&&Yt(Ct)),z!==e){for(k=H,at=[],ut=n.charAt(H),K.test(ut)?H++:(ut=e,J===0&&Yt(At));ut!==e;)at.push(ut),ut=n.charAt(H),K.test(ut)?H++:(ut=e,J===0&&Yt(At));k=n.substring(k,H),A=gt(k)}else H=A,A=e;return J--,A===e&&(z=e,J===0&&Yt(Ut)),A}function B(){var A,z,k,at;return J++,A=H,X(),n.charCodeAt(H)===40?(z=y,H++):(z=e,J===0&&Yt(Gt)),z!==e?(k=pe(),k!==e?(X(),n.charCodeAt(H)===41?(at=E,H++):(at=e,J===0&&Yt(zt)),at!==e?A=wt(k):(H=A,A=e)):(H=A,A=e)):(H=A,A=e),J--,A===e&&J===0&&Yt(st),A}function Z(){var A,z,k;return J++,A=H,n.substr(H,3)===T?(z=T,H+=3):(z=e,J===0&&Yt(R)),z===e&&(n.substr(H,3)===w?(z=w,H+=3):(z=e,J===0&&Yt(M)),z===e&&(n.substr(H,7)===x?(z=x,H+=7):(z=e,J===0&&Yt(W)),z===e&&(n.charCodeAt(H)===42?(z=v,H++):(z=e,J===0&&Yt(lt))))),z!==e?(X(),k=Un(),k===e&&(k=null),A=bt(z,k)):(H=A,A=e),J--,A===e&&(z=e,J===0&&Yt(Ot)),A}function X(){var A,z;for(J++,A=[],z=n.charAt(H),q.test(z)?H++:(z=e,J===0&&Yt(_t));z!==e;)A.push(z),z=n.charAt(H),q.test(z)?H++:(z=e,J===0&&Yt(_t));return J--,z=e,J===0&&Yt(et),A}if(ae=r(),t.peg$library)return{peg$result:ae,peg$currPos:H,peg$FAILED:e,peg$maxFailExpected:Ht,peg$maxFailPos:te};if(ae!==e&&H===n.length)return ae;throw ae!==e&&H<n.length&&Yt(ls()),hi(Ht,te<n.length?n.charAt(te):null,te<n.length?Ri(te,te+1):Ri(te,te))}var _c=0xffffffffffffffffn;function vu(n,t){return(n<<t|n>>64n-t)&0xffffffffffffffffn}function ep(n,t){return n*t&_c}function cx(n){return function(){let t=BigInt(n&_c),e=BigInt(n>>64n&_c),i=ep(vu(ep(t,5n),7n),9n);return e^=t,t=(vu(t,24n)^e^e<<16n)&_c,e=vu(e,37n),n=e<<64n|t,i}}var yc=cx(0xa187eb39cdcaed8f31c4b365b102e01en),hx=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>yc()))),ux=Array.from({length:8},()=>yc()),fx=Array.from({length:16},()=>yc()),_u=yc(),qn="w",ci="b",pn="p",bu="n",xc="b",Ka="r",Ns="q",En="k",xu="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",qr=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(t,e){let{color:i,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=e,h=Pn(r),f=Pn(a);this.color=i,this.piece=s,this.from=h,this.to=f,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=h+f,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let u in ve)ve[u]&o&&(this.flags+=ir[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(ir.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(ir.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(ir.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(ir.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(ir.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(ir.BIG_PAWN)>-1}},Fn=-1,ir={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var ve={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Eu={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},dx={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},px={...Eu,...dx},fe={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},yu={b:[16,32,17,15],w:[-16,-32,-17,-15]},np={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},mx=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],gx=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],vx={p:1,n:2,b:4,r:8,q:16,k:32},_x="pnbrqkPNBRQK",ip=[bu,xc,Ka,Ns],xx=7,yx=6,Mx=1,Sx=0,vc={[En]:ve.KSIDE_CASTLE,[Ns]:ve.QSIDE_CASTLE},Is={w:[{square:fe.a1,flag:ve.QSIDE_CASTLE},{square:fe.h1,flag:ve.KSIDE_CASTLE}],b:[{square:fe.a8,flag:ve.QSIDE_CASTLE},{square:fe.h8,flag:ve.KSIDE_CASTLE}]},bx={b:Mx,w:yx},Mu="--";function sr(n){return n>>4}function Ja(n){return n&15}function rp(n){return"0123456789".indexOf(n)!==-1}function Pn(n){let t=Ja(n),e=sr(n);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function Za(n){return n===qn?ci:qn}function Ex(n){let t=n.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let i=parseInt(t[4],10);if(isNaN(i)||i<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=t[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(rp(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of r){if(!o.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((t[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Tx(n,t){let e=n.from,i=n.to,s=n.piece,r=0,a=0,o=0;for(let l=0,c=t.length;l<c;l++){let h=t[l].from,f=t[l].to,u=t[l].piece;s===u&&e!==h&&i===f&&(r++,sr(e)===sr(h)&&a++,Ja(e)===Ja(h)&&o++)}return r>0?a>0&&o>0?Pn(e):o>0?Pn(e).charAt(1):Pn(e).charAt(0):""}function Ls(n,t,e,i,s,r=void 0,a=ve.NORMAL){let o=sr(i);if(s===pn&&(o===xx||o===Sx))for(let l=0;l<ip.length;l++){let c=ip[l];n.push({color:t,from:e,to:i,piece:s,captured:r,promotion:c,flags:a|ve.PROMOTION})}else n.push({color:t,from:e,to:i,piece:s,captured:r,flags:a})}function sp(n){let t=n.charAt(0);return t>="a"&&t<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:pn:(t=t.toLowerCase(),t==="o"?En:t)}function Su(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var $r=class{_board=new Array(128);_turn=qn;_header={};_kings={w:Fn,b:Fn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(t=xu,{skipValidation:e=!1}={}){this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:Fn,b:Fn},this._turn=qn,this._castling={w:0,b:0},this._epSquare=Fn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...px},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:i=!1}={}){let s=t.split(/\s+/);if(s.length>=2&&s.length<6){let o=["-","-","0","1"];t=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=t.split(/\s+/),!e){let{ok:o,error:l}=Ex(t);if(!o)throw new Error(l)}let r=s[0],a=0;this.clear({preserveHeaders:i});for(let o=0;o<r.length;o++){let l=r.charAt(o);if(l==="/")a+=8;else if(rp(l))a+=parseInt(l,10);else{let c=l<"a"?qn:ci;this._put({type:l.toLowerCase(),color:c},Pn(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=ve.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=ve.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=ve.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=ve.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Fn:fe[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,i="";for(let a=fe.a8;a<=fe.h1;a++){if(this._board[a]){e>0&&(i+=e,e=0);let{color:o,type:l}=this._board[a];i+=o===qn?l.toUpperCase():l.toLowerCase()}else e++;a+1&136&&(e>0&&(i+=e),a!==fe.h1&&(i+="/"),e=0,a+=8)}let s="";this._castling[qn]&ve.KSIDE_CASTLE&&(s+="K"),this._castling[qn]&ve.QSIDE_CASTLE&&(s+="Q"),this._castling[ci]&ve.KSIDE_CASTLE&&(s+="k"),this._castling[ci]&ve.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Fn)if(t)r=Pn(this._epSquare);else{let a=this._epSquare+(this._turn===qn?16:-16),o=[a+1,a-1];for(let l of o){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===pn){this._makeMove({color:c,from:l,to:this._epSquare,piece:pn,captured:pn,flags:ve.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=Pn(this._epSquare);break}}}}return[i,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:i}=this._board[t],s={w:0,b:1}[e],r={p:0,n:1,b:2,r:3,q:4,k:5}[i];return hx[s][r][t]}_epKey(){return this._epSquare===Fn?0n:ux[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return fx[t]}_computeHash(){let t=0n;for(let e=fe.a8;e<=fe.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=_u),t}_updateSetup(t){this._history.length>0||(t!==xu?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(xu)}get(t){return this._board[fe[t]]}findPiece(t){let e=[];for(let i=fe.a8;i<=fe.h1;i++){if(i&136){i+=7;continue}!this._board[i]||this._board[i]?.color!==t.color||this._board[i].color===t.color&&this._board[i].type===t.type&&e.push(Pn(i))}return e}put({type:t,color:e},i){return this._put({type:t,color:e},i)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},i){if(_x.indexOf(t.toLowerCase())===-1||!(i in fe))return!1;let s=fe[i];if(t==En&&!(this._kings[e]==Fn||this._kings[e]==s))return!1;let r=this._board[s];return r&&r.type===En&&(this._kings[r.color]=Fn),this._set(s,{type:t,color:e}),t===En&&(this._kings[e]=s),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(fe[t]),e&&e.type===En&&(this._kings[e.color]=Fn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[fe.e1]?.type===En&&this._board[fe.e1]?.color===qn,e=this._board[fe.e8]?.type===En&&this._board[fe.e8]?.color===ci;(!t||this._board[fe.a1]?.type!==Ka||this._board[fe.a1]?.color!==qn)&&(this._castling.w&=-65),(!t||this._board[fe.h1]?.type!==Ka||this._board[fe.h1]?.color!==qn)&&(this._castling.w&=-33),(!e||this._board[fe.a8]?.type!==Ka||this._board[fe.a8]?.color!==ci)&&(this._castling.b&=-65),(!e||this._board[fe.h8]?.type!==Ka||this._board[fe.h8]?.color!==ci)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Fn)return;let t=this._epSquare+(this._turn===qn?-16:16),e=this._epSquare+(this._turn===qn?16:-16),i=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==Za(this._turn)||this._board[e]?.type!==pn){this._hash^=this._epKey(),this._epSquare=Fn;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===pn;i.some(s)||(this._hash^=this._epKey(),this._epSquare=Fn)}_attacked(t,e,i){let s=[];for(let r=fe.a8;r<=fe.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==t)continue;let a=this._board[r],o=r-e;if(o===0)continue;let l=o+119;if(mx[l]&vx[a.type]){if(a.type===pn){if(o>0&&a.color===qn||o<=0&&a.color===ci)if(i)s.push(Pn(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(i){s.push(Pn(r));continue}else return!0;let c=gx[l],h=r+c,f=!1;for(;h!==e;){if(this._board[h]!=null){f=!0;break}h+=c}if(!f)if(i){s.push(Pn(r));continue}else return!0}}return i?s:!1}attackers(t,e){return e?this._attacked(e,fe[t],!0):this._attacked(this._turn,fe[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(Za(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,fe[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],i=0,s=0;for(let r=fe.a8;r<=fe.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let a=this._board[r];a&&(t[a.type]=a.type in t?t[a.type]+1:1,a.type===xc&&e.push(s),i++)}if(i===2)return!0;if(i===3&&(t[xc]===1||t[bu]===1))return!0;if(i===t[xc]+2){let r=0,a=e.length;for(let o=0;o<a;o++)r+=e[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:i=void 0}={}){let s=this._moves({square:e,piece:i});return t?s.map(r=>new qr(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:t=!0,piece:e=void 0,square:i=void 0}={}){let s=i?i.toLowerCase():void 0,r=e?.toLowerCase(),a=[],o=this._turn,l=Za(o),c=fe.a8,h=fe.h1,f=!1;if(s)if(s in fe)c=h=fe[s],f=!0;else return[];for(let d=c;d<=h;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:p}=this._board[d],_;if(p===pn){if(r&&r!==p)continue;_=d+yu[o][0],this._board[_]||(Ls(a,o,d,_,pn),_=d+yu[o][1],bx[o]===sr(d)&&!this._board[_]&&Ls(a,o,d,_,pn,void 0,ve.BIG_PAWN));for(let m=2;m<4;m++)_=d+yu[o][m],!(_&136)&&(this._board[_]?.color===l?Ls(a,o,d,_,pn,this._board[_].type,ve.CAPTURE):_===this._epSquare&&Ls(a,o,d,_,pn,pn,ve.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let m=0,g=np[p].length;m<g;m++){let y=np[p][m];for(_=d;_+=y,!(_&136);){if(!this._board[_])Ls(a,o,d,_,p);else{if(this._board[_].color===o)break;Ls(a,o,d,_,p,this._board[_].type,ve.CAPTURE);break}if(p===bu||p===En)break}}}}if((r===void 0||r===En)&&(!f||h===this._kings[o])){if(this._castling[o]&ve.KSIDE_CASTLE){let d=this._kings[o],p=d+2;!this._board[d+1]&&!this._board[p]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,d+1)&&!this._attacked(l,p)&&Ls(a,o,this._kings[o],p,En,void 0,ve.KSIDE_CASTLE)}if(this._castling[o]&ve.QSIDE_CASTLE){let d=this._kings[o],p=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,d-1)&&!this._attacked(l,p)&&Ls(a,o,this._kings[o],p,En,void 0,ve.QSIDE_CASTLE)}}if(!t||this._kings[o]===-1)return a;let u=[];for(let d=0,p=a.length;d<p;d++)this._makeMove(a[d]),this._isKingAttacked(o)||u.push(a[d]),this._undoMove();return u}move(t,{strict:e=!1}={}){let i=null;if(typeof t=="string")i=this._moveFromSan(t,e);else if(t===null)i=this._moveFromSan(Mu,e);else if(typeof t=="object"){let r=this._moves();for(let a=0,o=r.length;a<o;a++)if(t.from===Pn(r[a].from)&&t.to===Pn(r[a].to)&&(!("promotion"in r[a])||t.promotion===r[a].promotion)){i=r[a];break}}if(!i)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&i.flags&ve.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new qr(this,i);return this._makeMove(i),this._incPositionCount(),s}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,i=Za(e);if(this._push(t),t.flags&ve.NULL_MOVE){e===ci&&this._moveNumber++,this._halfMoves++,this._turn=i,this._epSquare=Fn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&ve.EP_CAPTURE&&(this._turn===ci?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===En){if(this._kings[e]=t.to,t.flags&ve.KSIDE_CASTLE){let s=t.to-1,r=t.to+1;this._movePiece(r,s)}else if(t.flags&ve.QSIDE_CASTLE){let s=t.to+1,r=t.to-2;this._movePiece(r,s)}this._castling[e]=0}if(this._castling[e]){for(let s=0,r=Is[e].length;s<r;s++)if(t.from===Is[e][s].square&&this._castling[e]&Is[e][s].flag){this._castling[e]^=Is[e][s].flag;break}}if(this._castling[i]){for(let s=0,r=Is[i].length;s<r;s++)if(t.to===Is[i][s].square&&this._castling[i]&Is[i][s].flag){this._castling[i]^=Is[i][s].flag;break}}if(this._hash^=this._castlingKey(),t.flags&ve.BIG_PAWN){let s;e===ci?s=t.to-16:s=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===pn&&this._board[t.to-1]?.color===i||!(t.to+1&136)&&this._board[t.to+1]?.type===pn&&this._board[t.to+1]?.color===i?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Fn}else this._epSquare=Fn;t.piece===pn?this._halfMoves=0:t.flags&(ve.CAPTURE|ve.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===ci&&this._moveNumber++,this._turn=i,this._hash^=_u}undo(){let t=this._hash,e=this._undoMove();if(e){let i=new qr(this,e);return this._decPositionCount(t),i}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=_u;let i=this._turn,s=Za(i);if(e.flags&ve.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:i})),e.captured)if(e.flags&ve.EP_CAPTURE){let r;i===ci?r=e.to-16:r=e.to+16,this._set(r,{type:pn,color:s})}else this._set(e.to,{type:e.captured,color:s});if(e.flags&(ve.KSIDE_CASTLE|ve.QSIDE_CASTLE)){let r,a;e.flags&ve.KSIDE_CASTLE?(r=e.to+1,a=e.to-1):(r=e.to-2,a=e.to+1),this._movePiece(a,r)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let i=[],s=!1;for(let u in this._header)this._header[u]&&i.push(`[${u} "${this._header[u]}"]`+t),s=!0;s&&this._history.length&&i.push(t);let r=u=>{let d=this._comments[this.fen()];if(typeof d<"u"){let p=u.length>0?" ":"";u=`${u}${p}{${d}}`}return u},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);let u=a.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else u.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),e===0)return i.join("")+o.join(" ");let c=function(){return i.length>0&&i[i.length-1]===" "?(i.pop(),!0):!1},h=function(u,d){for(let p of d.split(" "))if(p){if(u+p.length>e){for(;c();)u--;i.push(t),u=0}i.push(p),u+=p.length,i.push(" "),u++}return c()&&u--,u},f=0;for(let u=0;u<o.length;u++){if(f+o[u].length>e&&o[u].includes("{")){f=h(f,o[u]);continue}f+o[u].length>e&&u!==0?(i[i.length-1]===" "&&i.pop(),i.push(t),f=0):u!==0&&(i.push(" "),f++),i.push(o[u]),f+=o[u].length}return i.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??Eu[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=Eu[t]||null,!0):!1}getHeaders(){let t={};for(let[e,i]of Object.entries(this._header))i!==null&&(t[e]=i);return t}loadPgn(t,{strict:e=!1,newlineChar:i=`\r?
`}={}){i!==`\r?
`&&(t=t.replace(new RegExp(i,"g"),`
`));let s=lx(t);this.reset();let r=s.headers,a="";for(let c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!e)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){let c=this._moveFromSan(o.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let i="";if(t.flags&ve.KSIDE_CASTLE)i="O-O";else if(t.flags&ve.QSIDE_CASTLE)i="O-O-O";else{if(t.flags&ve.NULL_MOVE)return Mu;if(t.piece!==pn){let s=Tx(t,e);i+=t.piece.toUpperCase()+s}t.flags&(ve.CAPTURE|ve.EP_CAPTURE)&&(t.piece===pn&&(i+=Pn(t.from)[0]),i+="x"),i+=Pn(t.to),t.promotion&&(i+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?i+="#":i+="+"),this._undoMove(),i}_moveFromSan(t,e=!1){let i=Su(t);if(e||(i==="0-0"?i="O-O":i==="0-0-0"&&(i="O-O-O")),i==Mu)return{color:this._turn,from:0,to:0,piece:"k",flags:ve.NULL_MOVE};let s=sp(i),r=this._moves({legal:!0,piece:s});for(let u=0,d=r.length;u<d;u++)if(i===Su(this._moveToSan(r[u],r)))return r[u];if(e)return null;let a,o,l,c,h,f=!1;if(o=i.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(f=!0)):(o=i.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(f=!0))),s=sp(i),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let u=0,d=r.length;u<d;u++)if(l){if((!a||a.toLowerCase()==r[u].piece)&&fe[l]==r[u].from&&fe[c]==r[u].to&&(!h||h.toLowerCase()==r[u].promotion))return r[u];if(f){let p=Pn(r[u].from);if((!a||a.toLowerCase()==r[u].piece)&&fe[c]==r[u].to&&(l==p[0]||l==p[1])&&(!h||h.toLowerCase()==r[u].promotion))return r[u]}}else if(i===Su(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let t=`   +------------------------+
`;for(let e=fe.a8;e<=fe.h1;e++){if(Ja(e)===0&&(t+=" "+"87654321"[sr(e)]+" |"),this._board[e]){let i=this._board[e].type,r=this._board[e].color===qn?i.toUpperCase():i.toLowerCase();t+=" "+r+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),i=0,s=this._turn;for(let r=0,a=e.length;r<a;r++)this._makeMove(e[r]),this._isKingAttacked(s)||(t-1>0?i+=this.perft(t-1):i++),this._undoMove();return i}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let i=fe.a8;i<=fe.h1;i++)this._board[i]==null?e.push(null):e.push({square:Pn(i),type:this._board[i].type,color:this._board[i].color}),i+1&136&&(t.push(e),e=[],i+=8);return t}squareColor(t){if(t in fe){let e=fe[t];return(sr(e)+Ja(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],i=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let s=e.pop();if(!s)break;t?i.push(new qr(this,s)):i.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return i}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},i=s=>{s in this._comments&&(e[s]=this._comments[s])};for(;this._history.length>0;)t.push(this._undoMove());for(i(this.fen());;){let s=t.pop();if(!s)break;this._makeMove(s),i(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let s of[En,Ns])e[s]!==void 0&&(e[s]?this._castling[t]|=vc[s]:this._castling[t]&=~vc[s]);this._updateCastlingRights();let i=this.getCastlingRights(t);return(e[En]===void 0||e[En]===i[En])&&(e[Ns]===void 0||e[Ns]===i[Ns])}getCastlingRights(t){return{[En]:(this._castling[t]&vc[En])!==0,[Ns]:(this._castling[t]&vc[Ns])!==0}}moveNumber(){return this._moveNumber}};var Tu=n=>n.map(t=>[t[0]/100,t[1]/100,t[2]]),rr=(n,t)=>[[n*.93,0,1],[n*.985,.1],[n,.3],[n*.985,.52],[n*.93,.62,1],[n*.9,.66,1],[n*.87,.95],[n*.74,1.28],[n*.66,1.42,1],[n*.69,1.5],[n*.66,1.6,1]],ap={p:[...rr(1.48),[.72,1.95],[.52,2.6],[.46,3.15,1],[.82,3.22],[.84,3.34],[.5,3.46,1],[.42,3.55,1],[.66,3.72],[.8,4.1],[.79,4.35],[.6,4.76],[.3,4.94],[0,5]],r:[...rr(1.72),[.98,2],[.82,2.8],[.8,3.7],[.86,3.95,1],[1.12,4.02],[1.13,4.16],[.92,4.24,1],[1.02,4.4],[1.2,4.66,1],[1.22,5,1],[.86,5,1],[.84,4.86,1],[0,4.82]],b:[...rr(1.62),[.84,2.1],[.56,3.2],[.47,4.35,1],[.98,4.44],[1,4.56],[.6,4.66,1],[.62,4.78],[.78,4.84],[.6,4.94,1],[.45,5]],q:[...rr(1.92),[1.02,2.2],[.66,3.6],[.54,5.3,1],[1.12,5.42],[1.14,5.56],[.66,5.68,1],[.68,5.8],[.88,5.88],[.62,6,1],[.6,6.12],[.74,6.7],[1.06,7.42],[1.08,7.52,1],[.98,7.5,1],[.8,7.38],[.55,7.62],[.2,7.86,1],[.17,7.9],[.3,8.02],[.32,8.16],[.2,8.34],[0,8.4]],k:[...rr(2),[1.08,2.3],[.7,3.9],[.58,5.7,1],[1.18,5.82],[1.2,5.97],[.7,6.1,1],[.72,6.22],[.93,6.3],[.66,6.42,1],[.64,6.56],[.78,7.2],[1.02,7.92],[1.03,8.04],[.9,8.14,1],[.62,8.36],[.24,8.52,1],[.2,8.56],[0,8.6]]};var wx={p:.0148,r:.0172,n:.0168,b:.0162,q:.0192,k:.02},ja=Gr([[1.22,1.35],[1.38,2.1],[1.16,2.9],[.8,3.42],[.86,3.62],[1.22,3.52],[1.66,3.28],[2.05,3.22],[2.28,3.5],[2.26,3.86],[2.02,4.28],[1.68,4.82],[1.34,5.36],[.98,5.82],[.62,6.02],[.12,6.06],[-.48,5.84],[-1.02,5.3],[-1.38,4.5],[-1.54,3.6],[-1.52,2.6],[-1.36,1.9],[-1.3,1.35]].map(n=>[n[0]+9,n[1]]),5).map(n=>[n[0]-9,n[1]]);function Ax(n,t){let e=1e9,i=1;for(let s=0,r=ja.length,a=r-1;s<r;a=s++){let[o,l]=ja[s],[c,h]=ja[a],f=c-o,u=h-l,d=n-o,p=t-l,_=Pe((d*f+p*u)/(f*f+u*u)),m=d-f*_,g=p-u*_;e=Math.min(e,m*m+g*g),l>t!=h>t&&n<f*(t-l)/u+o&&(i=-i)}return i*Math.sqrt(e)}var Yr=(n,t,e,i,s,r)=>(Math.hypot(n/i,t/s,e/r)-1)*Math.min(i,s,r),Qa=(n,t,e,i,s,r,a)=>{let o=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],l=Pe(((n-i[0])*o[0]+(t-i[1])*o[1]+(e-i[2])*o[2])/(o[0]**2+o[1]**2+o[2]**2));return Math.hypot(n-i[0]-o[0]*l,t-i[1]-o[1]*l,e-i[2]-o[2]*l)-(r+(a-r)*l)};function Rx(n,t,e){if(n<-2||n>2.8||t>7.2||Math.abs(e)>1.7)return .6;let i=Math.abs(e),s=Ax(n,t),r=-s,a=ee(3,3.7,t),o=ee(.7,2,n)*a,l=1.22-.4*ee(1.6,3.6,t);l*=1-.36*o,l*=1-.3*ee(4.4,6,t);let c=.95-.3*o,h=1-Math.min(r/c,1),f=(Math.sqrt(h*h+(i/l)**2)-1)*Math.min(c,l)*.9;f=Cn(f,Yr(n-.72,t-4.22,i-.36,.66,.74,.4),.28),f=Cn(f,Yr(n-1.98,t-3.74,i-.22,.34,.36,.27),.22),f=Cn(f,Qa(n,t,i,[.98,5.32,.5],[1.72,4.62,.36],.13,.06),.18),f=vi(f,-Yr(n-1.3,t-4.86,i-.66,.27,.17,.16),.07),f=Cn(f,Yr(n-1.27,t-4.86,i-.54,.15,.12,.1),.02),f=vi(f,-Yr(n-2.13,t-3.86,i-.42,.12,.085,.13),.05),f=vi(f,-Qa(n,t,i,[2.45,3.44,.3],[1.6,3.7,.62],.035,.03),.04),f=vi(f,-Qa(n,t,i,[.35,3.55,.95],[.05,4.5,.86],.1,.03),.16);let u=ee(.98,.6,r)*ee(.75,.1,n)*ee(1.5,2.1,t);if(u>.01){let d=t*1-n*.62+Math.sin(r*3)*.12-r*.55+i*.75,p=Math.abs((d*1.55%1+1)%1-.5)*2;f-=u*(.045+.045*Math.cos(p*Math.PI)),f+=u*.01*Math.sin(d*34+r*5)*(1-p)}return f=Cn(f,Qa(n,t,i,[.62,5.85,.3],[.86,6.62,.4],.215,.03),.1),f=vi(f,-Qa(n,t,i,[.86,6.02,.36],[.93,6.5,.42],.085,.02),.04),vi(f,1.36-t,.05)}function Cx(n,t){let e=t?44:14,i=t?5:2,s=new Dn;if(n==="n"){s.add("g",$t(Tu([...rr(1.68),[1.24,1.68,1],[0,1.68]]),e,i));let c=Rs((h,f,u)=>Rx(h*100,f*100,u*100)/100,[-.018,.0125,-.0135],[.0245,.068,.0135],t?92:30);s.add("g",c)}else s.add("g",$t(Tu(ap[n]),e,i,n==="q"&&t?(c,h)=>h>.0742&&h<.0755?1+.07*Math.pow(Math.abs(Math.cos(c*4.5)),.6)-.05:1:null));if(n==="b"){let c=(h,f,u)=>{let d=Yr(h,f-.0573,u,.0073,.0098,.0073),p=.8,_=.6,m=d,g=h*_+(f-.0615)*p,y=h*p-(f-.0615)*_;return m=vi(m,-Math.max(Math.abs(g)-55e-5,.0015-y),3e-4),m};s.add("g",Rs(c,[-.0085,.0468,-.0085],[.0085,.068,.0085],t?56:16)),s.add("g",Je(.0019,14,10),L(0,.0676,0))}if(n==="r")for(let c=0;c<6;c++){let h=c*Math.PI/3+.13,f=h+Math.PI/3-.26,u=.0086,d=.0122,p=.0062,_=.0495,m=t?8:3,g=(T,w,x)=>[T*Math.cos(w),x,T*Math.sin(w),w*.012,x],y=T=>h+(f-h)*T,E=4e-4;s.add("g",ge(m,1,(T,w)=>g(d,y(T),_+w*(p-E)),!0)),s.add("g",ge(m,1,(T,w)=>g(u,y(T),_+w*(p-E)))),s.add("g",ge(m,3,(T,w)=>{let x=[d,d-E,u+E,u][Math.round(w*3)];return g(x,y(T),_+(w===0||w===1?p-E:p))},!0));for(let[T,w]of[[h,!1],[f,!0]])s.add("g",ge(1,1,(x,v)=>{let S=g(u+(d-u)*x,T,_+v*(p-E));return S[3]=x*.004,S},w))}if(n==="k"){let c=t?7e-4:4e-4;s.add("g",Dt(.0034,.0112,.003,c),L(0,.0908,0)),s.add("g",Dt(.0092,.0034,.003,c),L(0,.0921,0))}let r=wx[n]*.9;s.add("g",ge(e,1,(c,h)=>{let f=c*2*Math.PI;return[r*h*Math.cos(f),2e-4,r*h*Math.sin(f),c,h]},!0));let a=s.build("g"),o=a.attributes.position,l=new Float32Array(o.count*3).fill(1);for(let c=0;c<o.count;c++)Math.abs(o.getY(c)-2e-4)<2e-5&&Math.hypot(o.getX(c),o.getZ(c))<=r*1.001&&l.set([.06,.5,.6],c*3);return a.deleteAttribute("color"),a.setAttribute("color",new Ce(l,3)),a}function op(n){if(n==="n"){let e=Gr(Tu(rr(1.68)).map(i=>[i[0]*100,i[1]*100,i[2]]),3);return[...e,[1.22,1.62],...ja.slice(3,66),[.9,6.65],[.5,6.05],...ja.slice(66,-3),[-1.22,1.62],...e.slice().reverse().map(i=>[-i[0],i[1]])]}let t=Gr(ap[n],4).filter(e=>e[0]>0||e[1]>1);return n==="r"&&(t=[...t.filter(e=>e[1]<5&&e[0]>.87),[1.22,5.6],[.8,5.6],[.8,5.1],[.35,5.1],[.35,5.6],[0,5.6]]),n==="b"&&(t=[...t,[.45,4.95],[.72,5.5],[.62,6.2],[.2,6.66],[.2,6.9],[0,6.95]]),n==="k"&&(t=[...t.filter(e=>e[1]<8.5),[.18,8.5],[.18,8.95],[.5,8.95],[.5,9.3],[.18,9.3],[.18,9.7],[0,9.7]]),[...t,...t.slice().reverse().map(e=>[-e[0],e[1]])]}var Px=["p","r","n","b","q","k"],Zr=class{constructor(t,e,i,s){this.m={};for(let r of Px){let a=Cx(r,s);for(let o of"wb"){let l=Math.min(i,s?10:400),c=new es(a,e[o],l);c.count=0,c.frustumCulled=!1,c.userData.cast=!0,t.add(c),this.m[o+r]=c}}}set(t){for(let e in this.m)this.m[e].count=0;for(let e of t){let i=this.m[e.c+e.t];i.count<i.instanceMatrix.count&&i.setMatrixAt(i.count++,e.m)}for(let e in this.m)this.m[e].instanceMatrix.needsUpdate=!0}};var Ee=Math.PI,Ye=jn.h,Tc=.054,ar=.022,bc=8,gp=3,Ec=0,vp=[],os=n=>(vp.push(n),Ec++),Ds=(n,t,e,i=bc,s=gp)=>[(n%i+.004+t*.992)/i,1-((n/i|0)+1-(.004+e*.992))/s];function _p(){return ti(512*bc,720*gp,n=>vp.forEach((t,e)=>n.drawImage(t.image,e%bc*512,(e/bc|0)*720,512,720)))}function xp(n){return ti(6*340,6*340,t=>n.forEach(([e,i],s)=>t.drawImage(Wd(e,i,["Neuch\xE2tel","Wien","St. Moritz","Gen\xE8ve"][s%4]).image,s%6*340,(s/6|0)*340,340,340)))}var Kr=(n,t,e,i,s,r=.004,a=1)=>n.add("paper",ge(8,10,(o,l)=>{let c=Math.pow(Math.abs(o-.5)*2,3)*Math.pow(Math.abs(l-.5)*2,2);return[(o-.5)*e,.0012+c*r*(o>.5?1.6:.5)+6e-4*Math.sin(l*5+t),(.5-l)*i,...Ds(t,o,l)]}),s,a);function wu(n,t){let e=nn(t),i=[];return n.split(" ")[0].split("/").forEach((s,r)=>{let a=0;for(let o of s){if(/\d/.test(o)){a+=+o;continue}let l=o.toLowerCase(),c=o===l?"b":"w";i.push({t:l,c,f:a,r:7-r,m:wc(c,l,a,7-r,e)}),a++}}),i}var yp=(n,t)=>[(n-3.5)*Tc,(3.5-t)*Tc];function wc(n,t,e,i,s){let[r,a]=yp(e,i);return L(r+(s()-.5)*.006,Ye+ar,a+(s()-.5)*.006,0,(n==="w"?Ee/2:-Ee/2)+(t==="n"?(s()-.5)*.5:t==="k"||t==="b"?(s()-.5)*.3:s()*6))}function Ix(n,t,e){let i=nn(e+5),s={p:8,n:2,b:2,r:2,q:1},r=[];for(let a of"wb"){let o={};n.filter(f=>f.c===a).forEach(f=>o[f.t]=(o[f.t]||0)+1);let l=[];for(let f of"qrbnp")for(let u=o[f]||0;u<s[f];u++)l.push(f);let c=a==="w"?-1:1,h=t;l.forEach((f,u)=>{let d=u/5|0,p=u%5;r.push({t:f,c:a,m:L(h*(.306+d*.042)+(i()-.5)*.008,Ye,c*(.045+p*.042)+(i()-.5)*.008,0,i()*6.28)})})}return r}function Lx(n,t){let e=jn.w/2,i=jn.d/2,s=nn(t),r=[s()*9,s()*9,s()*9],a=[],o=.035,l=(p,_,m)=>{for(let g=0;g<=6;g++){let y=m+g/6*Ee/2;a.push([p+o*Math.cos(y),_+o*Math.sin(y),Math.cos(y),Math.sin(y),g/6*2-1])}},c=(p,_,m,g,y,E)=>{let T=Math.round(Math.hypot(m-p,g-_)/.022);for(let w=1;w<T;w++)a.push([we(p,m,w/T),we(_,g,w/T),y,E,9])};l(e-o,i-o,0),c(e-o,i,-e+o,i,0,1),l(-e+o,i-o,Ee/2),c(-e,i-o,-e,-i+o,-1,0),l(-e+o,-i+o,Ee),c(-e+o,-i,e-o,-i,0,-1),l(e-o,-i+o,Ee*1.5),c(e,-i+o,e,i-o,1,0);let h=a.length,f=0,u=a.map((p,_)=>_?f+=Math.hypot(p[0]-a[_-1][0],p[1]-a[_-1][1]):0),d=[0,.3,.6,.85,.97,1,1.02,1.06,1.15,1.3,1.5,1.7,1.85,2,2.004];n.add("linen",ge(h,d.length-1,(p,_)=>{let m=Math.round(p*h)%h,g=a[m],y=d[Math.round(_*(d.length-1))];if(y<=1)return[g[0]*y,Ye+8e-4*Math.sin(g[0]*y*9+r[0])*y,g[1]*y,g[0]*y+r[1],g[1]*y];let E=y-1,T=g[4]<5?1-Math.abs(g[4]):0,w=Math.min(...[[e,i],[-e,i],[e,-i],[-e,-i]].map(([F,U])=>Math.hypot(g[0]-F,g[1]-U))),x=Math.exp(-w*9),v=.4*E*(1+.16*x),S=Math.min(1,E*2.2),N=.014*Math.sin(u[m]*27+r[2]+1.4*Math.sin(u[m]*5+r[0]))+.008*Math.sin(u[m]*51+r[1]),C=.006*Math.min(1,E*30)+S*(.012+N*(1-x*.4)+x*.055*(.45+.55*Math.cos(w*46)))+E*.012,O=y>2.001?-.004:0;return[g[0]+g[2]*(C+O),Ye-.004*Math.min(1,E*30)-v,g[1]+g[3]*(C+O),g[0]+g[2]*v+r[1],g[1]+g[3]*v]},!0))}function Nx(n){for(let t of[-1,1])for(let e of[-1,1])n.add("mahog",$t([[.012,0,1],[.02,.01],[.018,.05],[.028,.09,1],[.02,.1],[.034,.3],[.022,.42],[.036,.45],[.022,.48,1],[.03,.5],[.03,.62,1]],20,4),L(t*.63,0,e*.36)),n.add("mahog",Dt(.07,.13,.07,.006),L(t*.63,.68,e*.36));n.add("mahog",Dt(1.24,.09,.02,.004),L(0,.69,.36)),n.add("mahog",Dt(1.24,.09,.02,.004),L(0,.69,-.36)),n.add("mahog",qt([I(-.63,.2,-.36),I(-.2,.17,0),I(-.63,.2,.36)],.012,8,8)),n.add("mahog",qt([I(.63,.2,-.36),I(.2,.17,0),I(.63,.2,.36)],.012,8,8)),n.add("mahog",qt([I(-.32,.175,0),I(.32,.175,0)],.013,8,1))}function Mp(){let n=new Dn;for(let s of[-1,1])n.add("mahog",qt([I(s*.23,.4,-.22),I(s*.255,.3,-.25),I(s*.225,.14,-.225),I(s*.235,.04,-.25),I(s*.245,.012,-.275)],r=>.026-.015*ee(.1,.75,r)+.008*ee(.8,1,r),10,6)),n.add("mahog",qt([I(s*.205,0,.31),I(s*.21,.2,.245),I(s*.22,.44,.215),I(s*.225,.75,.25),I(s*.215,1.02,.31),I(s*.17,1.12,.335),I(0,1.165,.34)],r=>.017+.005*Math.sin(r*Ee),10,7)),n.add("mahog",qt([I(s*.222,.7,.24),I(s*.275,.715,.1),I(s*.29,.7,-.07),I(s*.275,.665,-.125),I(s*.262,.645,-.09),I(s*.272,.64,-.065)],r=>.017-.007*r,9,7)),n.add("mahog",qt([I(s*.285,.69,-.05),I(s*.262,.58,-.02),I(s*.26,.44,-.06)],.013,8,6)),n.add("velvet",Dt(.045,.03,.16,.014,2),L(s*.286,.722,.03,0,s*-.06)),n.add("brass",Je(.017,12,8),L(s*.245,.012,-.28));n.add("mahog",Dt(.5,.065,.03,.008),L(0,.405,-.235)),n.add("mahog",Dt(.46,.065,.03,.008),L(0,.405,.215));for(let s of[-1,1])n.add("mahog",Dt(.03,.065,.44,.008),L(s*.235,.405,-.01));n.add("gilt",qt([I(-.07,1.15,.33),I(-.03,1.215,.335),I(0,1.18,.33),I(.03,1.215,.335),I(.07,1.15,.33)],s=>.009*(1.2-Math.abs(s-.5)),8,7)),n.add("gilt",Je(.014,12,8),L(0,1.225,.335)),pu(n,"velvet",.49,.12,.47,L(0,.475,-.01),[3,3],.014);let t=(s,r,a)=>{let o=s*2-1,l=r,c=.195-.01*l+.012*Math.sin(l*Ee),h=1-.16*Math.pow(Math.abs(o),3),f=o*c,u=.545+l*.575*h,d=Math.pow(Math.max(0,(1-Math.pow(Math.abs(o),8))*(1-Math.pow(Math.abs(l*2-1),10))),.4),p=.24+.1*Math.pow(Math.max(0,(u-.55)/.6),1.5);return[f,u,p,d]},e=[4,5],i=(s,r)=>{let a=1;for(let o=0;o<=e[1];o++){let l=o%2?.5:0;for(let c=0;c<=e[0];c++){let h=(s-(c+l)/e[0])*.42,f=(r-(o+.5)/(e[1]+.6))*.56;a=Math.min(a,Math.hypot(h,f)/.052)}}return a};n.add("velvet",ge(44,50,(s,r)=>{let[a,o,l,c]=t(s,r),h=i(s,r);return[a,o,l-c*(.018+.036*Math.pow(Pe(h),.55)),a,o]})),n.add("velvet",ge(10,12,(s,r)=>{let[a,o,l,c]=t(s,r);return[a,o,l+.02*c,a,o]}),null,.9);for(let s=0;s<=e[1];s++)for(let r=0;r<=e[0];r++){let a=(r+(s%2?.5:0))/e[0],o=(s+.5)/(e[1]+.6);if(a<.1||a>.9)continue;let[l,c,h]=t(a,o);n.add("velvetP",Je(.0075,9,6),L(l,c,h-.024,0,0,0,[1,1,.6]))}return n.add("velvetP",qt(Array.from({length:24},(s,r)=>{let a=r/24*2*Ee,o=.5+.5*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.45),l=.5+.5*Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.45),c=t(o,l);return I(c[0],c[1],c[2]-.006)}),.0065,6,3,!0)),n}function Dx(n,t,e,i,s){let r=nn(s),a=s%3;n.at(L(t,Ye,e,0,r()*6),()=>{n.add("lampB",$t([[0,0],[.074,0,1],[.077,.006],[.07,.014],[.052,.02,1],[.047,.024],[.028,.036],[.013,.06],[.011,.1],[.02,.125],[.024,.14],[.011,.16,1],[.0085,.17],[.0075,.3],[.012,.325,1],[.014,.34],[.007,.355]],40,6)),n.add("lampB",hn(.062,.0035,6,40).rotateX(Ee/2),L(0,.017,0));for(let o=0;o<3;o++){let l=o*2*Ee/3,c=Math.cos(l),h=Math.sin(l);n.add("lampB",qt([I(c*.01,.33,h*.01),I(c*.05,.36,h*.05),I(c*.06,rs+.05,h*.06),I(0,rs+.065,0)],.002,5,6)),n.add("lampB",qt([I(c*.045,.03,h*.045),I(c*.055,.07,h*.055),I(c*.028,.1,h*.028),I(c*.018,.075,h*.018)],f=>.0045-.002*f,6,7))}n.add("lampB",$t([[0,0],[.008,.003],[.005,.012],[.009,.02],[0,.034]],14,4),L(0,rs+.062,0)),n.add("lampB",qt([I(.028,.33,0),I(.045,.32,0),I(.047,.27,0)],9e-4,4,5)),n.add("lampB",Je(.005,8,6),L(.047,.266,0)),n.add("shade",Je(.022,16,12),L(0,rs-.02,0,0,0,0,[1,1.3,1]),[1,0,3]),n.add("shade",a===2?$t([[.128,0,1],[.126,.012],[.118,.055],[.09,.1],[.052,.125],[.03,.13,1]],72,6,(o,l)=>1+.022*Math.cos(o*12)*(1-l/.14)):mu(.132,.062+.01*a,.125),L(0,rs-.075,0),[1,0,i]),n.add("lampB",hn(a===2?.128:.132,.0022,6,64).rotateX(Ee/2),L(0,rs-.075,0));for(let o=0;o<40;o++){let l=o/40*2*Ee,c=a===2?.127:.131;n.add("fringeS",$t([[8e-4,0],[.002,.006],[.0016,.014],[0,.016]],5,2),L(Math.cos(l)*c,rs-.093,Math.sin(l)*c))}})}function Fx(n,t,e,i,s=!0){n.at(t,()=>{let r=new Hn;r.moveTo(-.105,0),r.lineTo(.105,0),r.lineTo(.105,.085),r.bezierCurveTo(.105,.15,.03,.135,0,.125),r.bezierCurveTo(-.03,.135,-.105,.15,-.105,.085),r.closePath();let a=new _s(r,{depth:.046,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:16});a.setIndex([...Array(a.attributes.position.count).keys()]),a.attributes.uv.array.forEach((o,l,c)=>c[l]=o+.3*e),n.add("mahog",a,L(0,.014,-.023),1.1),n.add("mahog",Dt(.236,.014,.075,.005),L(0,.007,0));for(let o of[-1,1]){let l=e+(o>0?1:0);n.add("dial",ge(40,1,(c,h)=>{let f=c*2*Ee,u=Math.sin(f)*h,d=Math.cos(f)*h;return[u*.039,d*.039,0,...Ds(l,.5+u*.47,.5+d*.47,6,6)]}),L(o*.052,.078,.0285)),n.add("brass",hn(.04,.0036,10,48),L(o*.052,.078,.029)),n.add("glassS",$t([[.0385,0],[.03,.0035],[.015,.0055],[0,.006]],32,4),L(o*.052,.078,.03,Ee/2)),n.add("brass",$t([[.0055,0,1],[.0055,o===i?.01:.021],[.0085,o===i?.011:.022,1],[.0085,o===i?.014:.025],[0,o===i?.016:.027]],16,3),L(o*.06,.146,0)),n.add("brass",Je(.006,10,8),L(o*.1,.004,.03))}n.add("brass",Dt(.05,.012,.002,8e-4),L(0,.024,.0275))})}function Jr(n,t,e=!0){n.at(t,()=>{let i=(s,r)=>1+.018*Math.cos(s*12)*ee(.005,.05,r);n.add("porc",$t([[0,.004],[.03,.003],[.034,0,1],[.036,.003],[.05,.008],[.072,.015],[.0745,.0175],[.072,.018],[.05,.0115],[.028,.008],[0,.0085]],56,5,(s,r)=>1+.012*Math.cos(s*12)*ee(.008,.017,r))),n.add("porc",$t([[.016,.009,1],[.02,.0095],[.019,.015],[.026,.021],[.037,.036],[.0425,.058],[.0455,.066],[.0445,.0668],[.041,.058],[.0355,.037],[.024,.022],[0,.019]],56,6,i)),n.add("gilt",hn(.0452,7e-4,5,56).rotateX(Ee/2),L(0,.0668,0)),n.add("gilt",hn(.0735,7e-4,5,56).rotateX(Ee/2),L(0,.0181,0)),n.add("porc",qt([I(.04,.054,0),I(.056,.061,0),I(.066,.048,0),I(.056,.032,0),I(.035,.03,0)],s=>.0036-.001*Math.sin(s*Ee),9,8)),e&&n.add("tea",$t([[.0405,0],[.04,2e-4],[0,2e-4]],40,1),L(0,.056,0)),n.add("silver",qt([I(-.02,.021,.058),I(.01,.0195,.056),I(.045,.022,.046),I(.075,.027,.036)],s=>.0016+.0012*s,7,6)),n.add("silver",Je(.011,14,8),L(-.03,.02,.058,0,.1,0,[1.4,.22,.85]))})}function lp(n,t){n.at(t,()=>{n.add("porc",$t([[0,0],[.04,0,1],[.044,.005],[.042,.01],[.07,.045],[.074,.072],[.058,.105],[.036,.12,1],[.034,.121],[.03,.127],[.012,.139],[.006,.142,1],[.011,.15],[.009,.158],[0,.161]],56,6));for(let e of[.119,.012])n.add("gilt",hn(e>.1?.037:.044,.0011,6,48).rotateX(Ee/2),L(0,e,0));n.add("porc",qt([I(.06,.045,0),I(.095,.06,0),I(.105,.095,0),I(.13,.118,0)],e=>.015-.0085*e,12,8)),n.add("porc",qt([I(-.055,.1,0),I(-.1,.112,0),I(-.118,.078,0),I(-.095,.045,0),I(-.066,.042,0)],e=>.0062-.002*Math.sin(e*Ee),10,8))})}function Mc(n,t){n.add("ebony",$t([[0,0],[.0025,.002],[.0042,.02],[.0045,.09,1],[.005,.092],[.005,.096,1],[.0042,.1],[.0032,.125],[.0022,.133,1]],14,3),t.clone().multiply(L(0,.0055,0,Ee/2))),n.add("gilt",$t([[.0022,0],[.0026,.008],[4e-4,.024],[0,.025]],10,3),t.clone().multiply(L(0,.0055,0,Ee/2)).multiply(L(0,.133,0,0,0,0,[1.2,1,.4]))),n.add("gilt",hn(.0046,8e-4,5,18),t.clone().multiply(L(0,.0055,.09)))}function cp(n,t){n.at(t,()=>{n.add("glassD",Dt(.05,.036,.05,.008),L(0,.02,0)),n.add("brass",$t([[.017,0,1],[.018,.006],[.014,.012],[.006,.017],[.007,.024],[0,.027]],20,4),L(0,.038,0))})}function hp(n,t,e,i){n.at(t,()=>{for(let s of[-1,1]){n.add("books",Dt(.132,.004,.198,.0015),L(s*.067,.002,0),[.13,.03,.035]),n.add("paper",ge(14,4,(r,a)=>{let o=r*.126,l=.004+.014*Math.sin(Math.min(1,r*1.25)*Ee*.5)*(1-r*.55)+.006*Math.exp(-r*9);return[s*o,l+.001,(.5-a)*.188,...Ds(s>0?i:e,s>0?r:1-r,a)]},s<0));for(let r=0;r<5;r++)n.add("paper",ge(8,1,(a,o)=>[s*(.03+a*.0965),.0045+r*.0018+.0045*(1-a),.094+o*2e-4,...Ds(e,.1+a*.02,.02)],s<0),null,.7);n.add("paper",ge(1,3,(r,a)=>[s*(.1262-a*0),.004+a*.0075,(r-.5)*.188,...Ds(e,.1+r*.01,.01+a*.01)]),null,.75)}n.add("velvetR",ge(1,14,(s,r)=>[-.004+s*.005,.0205-(r>.75?(r-.75)*.066:0),-.092+r*.235,s*.01,r*.2]))})}function up(n,t){n.at(t,()=>{for(let e of[-1,1])n.add("silver",hn(.0205,.0012,7,36),L(e*.029,.021,0,.12)),n.add("glassS",$t([[.02,0],[.01,.0012],[0,.0016]],28,2),L(e*.029,.021,0,Ee/2+.12)),n.add("silver",qt([I(e*.0495,.025,0),I(e*.053,.026,-.006),I(e*(.05-.01),.012,-.1),I(e*.037,.003,-.122)],.001,6,8));n.add("silver",qt([I(-.0095,.024,0),I(0,.029,.002),I(.0095,.024,0)],.0011,6,6))})}function fp(n,t,e){n.at(t,()=>{n.add("gilt",$t([[0,0],[.02,.001],[.0245,.005],[.0245,.009],[.022,.0115,1],[.0215,.0105],[0,.0105]],48,4)),n.add("dial",ge(40,1,(r,a)=>{let o=r*2*Ee,l=Math.sin(o)*a,c=Math.cos(o)*a;return[l*.0212,.0108,-c*.0212,...Ds(e,.5+l*.47,.5+c*.47,6,6)]})),n.add("glassS",$t([[.0215,.0112],[.015,.0135],[0,.0145]],32,3)),n.add("gilt",hn(.006,.0011,6,20),L(0,.006,-.034,Ee/2)),n.add("gilt",$t([[.003,0],[.0036,.003],[.003,.006]],12,2),L(0,.006,-.0235,-Ee/2));let i=[];for(let r=0;r<=46;r++){let a=r/46;i.push(I(.1*a*Math.sin(a*5)+.01*a,.0016,-.04-.03*Math.sin(a*7)-.05*a))}let s=new vs(i);for(let r=0;r<62;r++){let a=s.getPointAt(r/62),o=s.getTangentAt(r/62);n.add("gilt",hn(.0021,5e-4,4,9),L(a.x,a.y+6e-4,a.z,0,Math.atan2(-o.z,o.x),0,[1.4,1,1]).multiply(L(0,0,0,r%2?Ee/2:.5)))}})}function Ux(n,t){let e=Rs((i,s,r)=>{let a=(c,h,f,u,d,p)=>(Math.hypot((i-c)/u,(s-h)/d,(r-f)/p)-1)*Math.min(u,d,p),o=Cn(a(0,.013,-.012,.034,.013,.046),a(.036,.011,.012,.0125,.0105,.024),.012);o=Cn(o,a(0,.013,.048,.027,.0125,.018),.006);let l=ee(.03,.034,r);return o-=l*.0016*Math.abs(Math.sin(i*420))+(1-l)*5e-4*Math.sin(i*900+Math.sin(r*1300)*.9)*Math.sin(r*1e3),o},[-.042,-.004,-.064],[.056,.032,.07],92);n.add("wool",e,t,[.55,.05,.06]),n.add("wool",qt([I(-.02,.02,.064),I(-.06,.003,.08),I(-.09,.003,.04),I(-.13,.003,.06)],.0022,6,7),t,[.75,.65,.5])}function dp(n,t){let e=(r,a,o,l=1)=>n.add("paper",ge(4,4,(c,h)=>[...[0,1,2].map(u=>we(we(r[u],a[u],c),o[u],h)),...Ds(23,.1+c*.3,.1+h*.3)]),t,[l,l,l*1.03]),i=[0,.064,.044],s=[0,.068,-.052];for(let r of[-1,1]){let a=[0,.034,0],o=[r*.009,0,0],l=[0,.014,.022],c=[0,.014,-.022];e(l,o,a,.92),e(c,o,a,.85),e([r*.002,.03,.017],[r*.002,.03,-.017],[r*.066,.046,-.006]),e([r*.002,.03,.017],[r*.012,.024,.002],[r*.066,.046,-.006],.9),e([r*.004,.016,.012],[0,.026,.012],i,.95),e([r*.004,.016,-.012],[0,.026,-.012],s,.9),e(i,[r*.003,.053,.04],[0,.05,.063],.88)}}function Ox(n,t){n.add("wool",ge(16,60,(e,i)=>{let s=i*2-1,r=(e-.5)*.17,a=Math.abs(s),o=1.175,l=s>0?.335+.035*Math.min(1,a*14):.335-.075*Math.min(1,a*9),c=o-Math.pow(a,1.1)*(s>0?.48:.4)+.006*(1-Math.min(1,a*14));return[r*(1-.15*a)+.05+.03*a*Math.sin(a*5),c,l+.012*Math.sin(e*11+i*4)*Math.min(1,a*5)+(s>0,0),e*.17,i]}),t,[.42,.3,.14])}function pp(n,t,e){n.at(t,()=>{n.add("brass",$t([[0,0],[.048,0,1],[.052,.005],[.046,.01],[.03,.008],[.014,.015],[.009,.035],[.015,.05],[.009,.065],[.012,.08],[.02,.092],[.021,.097,1],[.012,.097],[0,.095]],36,6)),n.add("brass",hn(.012,.002,7,24),L(.058,.012,0)),n.add("wax",$t([[.0105,.09,1],[.0108,.1],[.0104,e-.012],[.0102,e-.004],[.0085,e-.001],[.006,e-.005],[0,e-.006]],24,4,(i,s)=>1+.05*Math.sin(i*3+s*40)*ee(.12,e,s)));for(let[i,s]of[[.6,.05],[2.9,.034],[4.4,.066]])n.add("wax",qt([I(Math.cos(i)*.0098,e-.004,Math.sin(i)*.0098),I(Math.cos(i)*.0112,e-s*.5,Math.sin(i)*.0112),I(Math.cos(i)*.0112,e-s,Math.sin(i)*.0112)],r=>.0014+.0014*r,7,4));n.add("ebony",qt([I(0,e-.008,0),I(5e-4,e+.002,0),I(.0016,e+.008,0)],7e-4,5,4))})}function Sc(n,t,e){n.at(t,()=>{n.add("glassS",$t([[0,.001],[.03,0,1],[.033,.004],[.035,.09],[.0345,.0915],[.033,.09],[.031,.012],[0,.01]],12,4)),e&&n.add("tea",$t([[.0312,0,1],[.0325,.032,1],[0,.032]],24,1),L(0,.012,0))})}var Bx=()=>ti(512,720,(n,t,e)=>{let i=nn(12);n.fillStyle="#e4d2aa",n.fillRect(0,0,t,e),n.strokeStyle="rgba(90,60,30,.45)",n.lineWidth=3,n.beginPath(),n.moveTo(0,0),n.lineTo(t*.52,e*.5),n.lineTo(0,e),n.moveTo(t,0),n.lineTo(t*.5,e*.46),n.lineTo(t,e),n.stroke(),n.save(),n.translate(100,e/2),n.rotate(-Ee/2),n.fillStyle="#1b2440",n.textAlign="center",n.font=`italic 34px ${Sn}`,n.fillText("Adjourned \u2014 sealed move",0,0),n.restore()}),mp=n=>ti(512,720,(t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i)});function Sp(n,t){let e={};for(on.forEach((u,d)=>{e[d]=os(Gd(u.hero?{...u.game,moves:""}:u.game,u.game.stop??0,100+d,u.story))});Ec<15;)os(mp("#efe2c4"));let i=[os(ou(41)),os(ou(42))],s=os(qd(43)),r=os(Xd()),a=os($d()),o=os(Bx());for(;Ec<24;)os(mp(Ec===23?"#c9d6dc":"#efe2c4"));let l=[],c=[],h=[],f=nn(404);for(on.forEach((u,d)=>{let p=[11,10,11,9][d%4];l.push([p,(u.hero?0:7+d*23)%60],[11,(17+d*31)%60])});l.length<36;)l.push([11,58]);return l[0+2*on.findIndex(u=>u.hero)]=[null,0],l[1+2*on.findIndex(u=>u.hero)]=[null,0],on.forEach((u,d)=>n.at(L(u.x,u.y,u.z,0,u.rot),()=>{let[p,_]=u.lamp,m=Math.sign(p),g=Math.sign(_)||1,y=u.flip;Lx(n,60+d),Nx(n),Dx(n,p,_,.85+f()*.25,d+3),n.at(L(0,Ye,0,0,y<0?Ee:0),()=>{n.add("mahogD",Dt(.524,ar-.002,.524,.005),L(0,(ar-.002)/2,0),.9),n.add("board",ge(1,1,(F,U)=>[(F*2-1)*.256,ar,(1-U*2)*.256,4+(F*2-1)*.256/Tc,4+(U*2-1)*.256/Tc]))});let E=new $r;u.hero||u.game.moves.split(" ").slice(0,u.game.stop).forEach(F=>E.move(F));let T=wu(E.fen(),200+d),w=Ix(T,m*y,300+d),x=new Qt().multiplyMatrices(L(u.x,u.y,u.z,0,u.rot),L(0,0,0,0,y<0?Ee:0));if(t[d]={base:x,list:T,cap:w,captureSide:m*y},u.story==="tipped"){let F=T.find($=>$.t==="k"&&$.c===E.turn()),[U,G]=yp(F.f,F.r);F.m=L(U-.012,Ye+ar+.0185,G+.016,0,.7).multiply(L(0,0,0,0,0,Ee/2-.1))}Fx(n,L(-m*(u.hero?.47:.52),Ye,u.hero?0:(f()-.5)*.05,0,m*Ee/2+(f()-.5)*(u.hero?0:.16)),d*2,E.turn()==="w"?1:-1);let v=-m*.53;u.hero||(Kr(n,e[d],.15,.21,L(v,Ye,.3,0,(f()-.5)*.5+.1),.01),u.story!=="envelope"&&Kr(n,e[d],.15,.21,L(v+.02,Ye,-.3,0,Ee+(f()-.5)*.5),.012),Mc(n,L(v+.06*m,Ye+.001,.27,0,f()*1.2-.6)),f()<.7&&Mc(n,L(v-m*.02,Ye+.001,-.33,0,f()*6)),f()<.5&&cp(n,L(v-m*.12,Ye,-.36+.02*f(),0,f())));let S=m*.5,N=-g*.27,C=(F,U,G=0)=>L(S+F,Ye,N+U,0,G+(g>0?Ee:0));({mitten:()=>{Ux(n,C(-m*.02,0,.7)),Jr(n,C(m*.14,-g*.05,1),!0)},coffee:()=>{Jr(n,C(-.02,0,2.4)),n.add("porc",$t([[0,.003],[.05,0],[.085,.012],[.086,.014],[.05,.004],[0,.006]],48,5),C(.09,-g*.1));for(let F=0;F<3;F++)n.add("biscuit",$t([[0,0],[.022,0],[.0245,.004],[.022,.008],[0,.0085]],24,3,U=>1+.03*Math.cos(U*12)),C(.08+.02*F,-g*.1+.012*(F-1)).multiply(L(0,.006+F*.006,0,.1*F,0,.12*F)))},envelope:()=>{Kr(n,o,.115,.175,L(v,Ye,-.3,0,1.2),.002),n.add("seal",$t([[0,.004],[.008,.0035],[.0095,.005],[.0145,.0035],[.0155,.001],[.015,0]],28,4,F=>1+.07*Math.sin(F*5)+.04*Math.sin(F*9)),L(v,Ye+.001,-.3,0,1.2)),n.add("wax",$t([[0,0],[.006,0,1],[.006,.07],[.004,.078],[0,.08]],12,3),C(0,0,.5).multiply(L(0,.006,0,0,0,Ee/2)),[.6,.06,.05]),pp(n,C(.08,-g*.08),.15)},glasses:()=>{hp(n,C(.02,-.01,.3*m),...i),up(n,C(.055,.02,.5).multiply(L(0,.019,0)))},crane:()=>{dp(n,C(0,0,.8)),dp(n,C(.09,-g*.07,2.2)),Sc(n,C(.14,.06),0)},letter:()=>{Kr(n,s,.148,.21,C(0,0,.25),.012),Mc(n,C(.03,.02,-.6).multiply(L(0,.002,0))),cp(n,C(.13,-.09,.3))},tipped:()=>{Sc(n,C(0,0),1),n.add("silver",$t([[0,0],[.016,.001],[.017,.0015],[.016,.002],[0,.002]],28,2),C(-.07,.05)),n.add("gilt",$t([[0,0],[.012,.001],[.0125,.0015],[.012,.002],[0,.002]],28,2),C(-.05,.075))},watch:()=>{fp(n,C(0,.02,.5),34),Jr(n,C(.07,-g*-0-.13*g*-1*-1,.4))},plate:()=>{n.add("porc",$t([[0,.003],[.06,0],[.1,.013],[.102,.015],[.062,.005],[0,.0065]],56,5),C(.02,0)),n.add("biscuit",Rs((F,U,G)=>{let $=Math.atan2(G,F),K=Math.hypot(F,G)-.032,q=.0135*Math.cos($*.44)+.001*Math.sin($*16);return Math.abs($)>2.9?.01:Math.hypot(K,U-.012)-Math.max(.001,q)},[-.05,-.004,-.05],[.05,.03,.05],60),C(.01,0,1.2).multiply(L(0,.004,0))),n.add("silver",qt([I(0,.004,-.09),I(0,.006,0),I(0,.004,.09)],F=>.002+.002*Math.abs(F-.3),7,6),C(.14,.02,.1))},scarf:()=>{n.at(L(0,0,.98+.06,0,.15),()=>Ox(n)),Jr(n,C(0,0,3))},postcard:()=>{let F=C(0,0,.5);n.add("paper",ge(6,6,(U,G)=>[(U-.5)*.148,.0015+.004*U*G,(.5-G)*.1,...Ds(a,U,G)]),F),n.add("paper",gi(.1,.066),C(0,0).multiply(L(-.01,.0014,.012,-Ee/2,0,1.1)),.001),Sc(n,C(.12,-.06),1)},newspaper:()=>{Kr(n,r,.26,.36,L(S+.01,Ye,N+0,0,.15*m+Ee/2*0),.012),n.add("gilt",hn(.024,.0016,8,40),C(.03,.05).multiply(L(0,.016,0,Ee/2-.25))),n.add("glassS",$t([[.0235,0],[0,.003]],32,1),C(.03,.05).multiply(L(0,.015,0,-.25))),n.add("ebony",qt([I(.024,.02,0),I(.09,.006,0)],.0035,8,2),C(.03,.05,.4))},flask:()=>{n.add("silver",Rs((F,U,G)=>{let $=Math.hypot(F/.042,G/.012)-1,K=vi($*.012,Math.abs(U-.055)-.05,.008);return Cn(K,vi(Math.hypot(F,G)-.0095,Math.abs(U-.115)-.012,.003),.006)},[-.045,0,-.015],[.045,.13,.015],70),C(0,0,.6)),Sc(n,C(.09,.05),1)},champion:()=>{lp(n,C(.03,0,2.4)),Jr(n,C(-.1,.08,.5))},hero:()=>{lp(n,L(-.6,Ye,.06+.27,0,-.6)),Jr(n,L(-.42,Ye,.3,0,.5)),pp(n,L(Cs[0]-Mn.x,Ye,Cs[2]-Mn.z),.235),hp(n,L(.555,Ye,.2,0,-.28),...i),up(n,L(.6,Ye+.019,.24,0,.5)),Kr(n,e[d],.15,.21,L(.12,Ye,.372,0,-.1+Ee/2),.008),Mc(n,L(.02,Ye+.002,.36,0,1.9)),fp(n,L(-.16,Ye,.37,0,.3),35),n.add("gilt",$t([[0,0],[.03,.001],[.032,.003],[.012,.006],[.007,.03],[.012,.034],[.03,.05],[.036,.075],[.034,.076],[.028,.052],[0,.036]],36,5),L(.27,Ye,-.385));for(let F=0;F<6;F++)n.add("sugar",Dt(.012,.012,.012,.0012),L(.27+(f()-.5)*.03,Ye+.055+F*.003,-.385+(f()-.5)*.03,f(),f()*6,f()))}})[u.story]?.();for(let F of[-1,1]){let U=F*y>0?u.game.white:u.game.black}for(let F of[-1,1]){let U=d*5+F,G=K=>{let q=Math.sin(U*12.9+K*78.2)*43758.5;return(q-Math.floor(q))*2-1},$=u.hero?F>0?.13:.02:u.story==="tipped"&&F>0?.42:.04+.05*G(1);c.push(new Qt().multiplyMatrices(L(u.x,u.y,u.z,0,u.rot),u.story==="scarf"&&F>0?L(0,0,1.04,0,.15):L(G(2)*.05+(u.story==="tipped"&&F>0?.25:0),0,F*(.98+$),0,(F>0?0:Ee)+G(3)*(u.story==="tipped"&&F>0?.9:.16))))}})),{chairs:c,times:l}}function bp(){let n=zx(),t=n.attributes.position,e=new Float32Array(t.count*3);for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),a=t.getZ(i),o=Math.hypot(s-.115,r-.06,a-.068),l=Math.atan2(a,s+.02),c=.5*Math.sin(r*70+a*40)+.3*Math.sin(s*90-a*50),h=o<.06?ee(.2,.9,Math.sin((a-s)*330))*ee(.07,.1,r):Math.max(ee(0,.7,Math.sin(l*15+c))*ee(.05,.11,Math.hypot(s,a)),.8*(1-ee(.02,.07,Math.hypot(s+.02,a))))*ee(.02,.06,r),f=1-ee(.012,.04,r),u=we(1,.34,h)*we(1,1.25,f*.6);e.set([u,u*.97,u*.94],i*3)}return n.setAttribute("color",new Ce(e,3)),n}function zx(){let n=(t,e,i,s,r,a)=>(Math.hypot(t/s,e/r,i/a)-1)*Math.min(s,r,a);return Rs((t,e,i)=>{let s=Math.atan2(i,t),r=Math.hypot(t,i),a=Cn(n(t+.02,e-.062,i,.165,.066,.135),n(t+.085,e-.072,i-.035,.085,.072,.085),.05);a=Cn(a,n(t,e-.03,i,.172,.034,.142),.03),a=Cn(a,n(t-.122,e-.06,i-.074,.058,.05,.052),.014),a=Cn(a,n(t-.163,e-.046,i-.1,.026,.021,.024),.012);for(let h of[-1,1]){let f=.114+h*.02,u=.076-h*.033,d=t-f,p=e-.104,_=i-u;a=Cn(a,Math.max(Math.hypot(d,_)-.024*(1-Pe((p+.012)/.046)),Math.abs(p-.008)-.02),.008)}let o=Math.max(-1.9,Math.min(1.25,s)),l=.165*Math.cos(o),c=.15*Math.sin(o)+.012;return a=Cn(a,Math.hypot(t-l,e-.024,i-c)-(.021-.004*o),.012),a=Cn(a,n(t-.1,e-.018,i-.115,.05,.017,.018),.01),vi(a,-e+.002,.004)},[-.21,0,-.17],[.21,.15,.18],110)}var Ep=`
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y); }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
vec2 skyUV(vec3 d){ return vec2(atan(d.z,-d.x)/3.6+.5, (asin(clamp(d.y,-1.,1.))+.12)/1.7); }
`,kx=`
uniform sampler2D uSky; uniform vec3 uMoonDir; uniform float uTime, uCloud;
vec3 hazeCol(vec3 d){ float m = max(dot(d,uMoonDir),0.); return vec3(.0050,.0115,.0235) + vec3(.018,.025,.036)*pow(m,5.)*uCloud + texture(uSky, skyUV(normalize(vec3(d.x,abs(d.y)*.5+.16,d.z)))).rgb*.24; }
vec3 fogged(vec3 col, vec3 p, vec3 ro){
  vec3 v = p-ro; float L = length(v); vec3 d = v/L; vec3 hz = hazeCol(d);
  col = mix(col, hz, 1.-exp(-pow(L/4600.,1.25)));
  // valley mist: height-weighted, breathing slowly
  float y0 = ro.y+110., y1 = p.y+110., H = 20.; float k = abs(d.y) > 1e-3 ? (exp(-max(y1,-5.)/H)-exp(-y0/H))*H/(-(d.y)) : exp(-y0/H)*L; k = abs(k);
  float n = fb(p.xz*.0042+vec2(uTime*.0045,uTime*.002)); float a = 1.-exp(-k*.0021*smoothstep(.22,.75,n)*2.);
  return mix(col, hz*1.25+vec3(.0040,.0075,.0130)*uCloud, a*.8)*.86;
}`,jr=[-640,60],Ac=[230,430],Rc=-108;function Tp(n,t,e){let i=0,s=.5,r=1,a=1;for(let o=0;o<e;o++){let l=1-Math.abs(yn(n*r+o*17.3,t*r-o*9.1)*2-1);l*=l*a,a=Pe(l*1.9),i+=l*s,s*=.48,r*=2.13}return i}function Qr(n,t){let e=Math.hypot(n+7,t),i=Math.atan2(t,-n-7),s=yn(n*.004+3,t*.004)*2-1,r=we(-2.6,Rc,Pe(.3*ee(7,62,e)+.7*ee(24,330+60*s,e)));r+=(yn(n*.03,t*.03)-.5)*9*ee(16,90,e)+(yn(n*.11,t*.11)-.5)*1.6*ee(12,40,e);let a=ee(300,760,e)*(1-ee(1e3,1700,e));r+=a*105*Math.pow(yn(n*.0031+40,t*.0031),1.7);let o=ee(980,2300,e),l=.52+.62*yn(i*2.6+5.2,1.7)-.3*Math.exp(-((i+.23)**2)*9);r+=o*(120+1180*l*Tp(n*74e-5+3.1,t*74e-5+1.7,7))+ee(700,1300,e)*60*Tp(n*.003,t*.003,4),r+=ee(.75,1.35,Math.abs(i))*ee(60,420,e)*95*(.5+yn(n*.006,t*.006));let c=Math.hypot((n-jr[0])/Ac[0],(t-jr[1])/Ac[1])+.2*(yn(n*.009,t*.009)-.5)+.1*(yn(n*.03,t*.03)-.5);return we(Rc-3,r,ee(.93,1.35,c))}function wp(n){let t=new di,e=new gn(40,1,1.2,9e3),i={uSky:{value:null},uMoonDir:{value:new V(...wi)},uTime:{value:0},uCloud:{value:1},uPx:{value:1},uTrain:{value:-9999}},s=new cn(n>0?896:512,n>0?448:256,{type:dn,depthBuffer:!1});i.uSky.value=s.texture;let r=new di,a=new pi(-1,1,1,-1,0,1),o=new Ne(new Kn(2,2),new Ke({glslVersion:An,uniforms:i,depthTest:!1,vertexShader:"out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`in vec2 u; out vec4 o; uniform float uTime, uCloud; uniform vec3 uMoonDir; ${Ep}
    void main(){ float az=(u.x-.5)*3.6, el=u.y*1.7-.12; vec3 d=vec3(-cos(el)*cos(az),sin(el),cos(el)*sin(az)); float up=max(d.y,0.);
      vec3 c = mix(vec3(.0062,.0150,.0310), vec3(.0011,.0030,.0105), pow(up,.42)); float t=uTime*.021;
      vec3 au=vec3(0); if(d.y>-.02) for(float i=0.;i<${n>0?"34.":"20."};i++){ float h=1.+i*${n>0?".034":".058"}; vec2 p=d.xz/(d.y+.16)*h; p=p*.62+vec2(1.7,.4);
        vec2 w=vec2(n2(p*.9+t),n2(p*.9+7.-t*.8))-.5; float f=n2(p*vec2(.62,1.25)+w*2.1+vec2(t*.6,-t*.25)); float rib=exp(-abs(f-.5)*30.)+.55*exp(-abs(f-.62)*46.); float st=.55+.75*n2(vec2(f*9.+p.x*5.,p.y*5.)+t*3.); float k=i/${n>0?"34.":"20."};
        vec3 cc=mix(vec3(.05,.95,.52),vec3(.05,.62,.80),smoothstep(0.,.45,k)); cc=mix(cc,vec3(.26,.16,.62),smoothstep(.45,1.,k)); au+=cc*rib*st*exp(-k*2.7)*(.35+n2(p*.35+t*.5+3.)*1.5); }
      au*=${n>0?".041":".070"}*smoothstep(-.02,.16,d.y)*(1.-.55*smoothstep(.75,1.,d.y)); c+=au;
      vec2 cp=d.xz/(max(d.y,.0)+.11)*.55+vec2(uTime*.0035,uTime*.0011); float cl=fb(cp+.7*vec2(fb(cp*1.7),fb(cp*1.7+9.))); float a=smoothstep(.50,.83,cl)*smoothstep(-.02,.12,d.y)*.80; float mo=max(dot(d,uMoonDir),0.);
      vec3 cc=vec3(.006,.0105,.020)+vec3(.24,.30,.40)*pow(mo,42.)*(1.-a*.55)+vec3(.030,.040,.056)*pow(mo,5.)+au*.16; c=mix(c,cc,a); c+=vec3(.020,.028,.042)*pow(mo,36.)*(1.-a*.6)+vec3(.005,.008,.014)*pow(mo,7.); o=vec4(c,a); }`}));o.frustumCulled=!1,r.add(o);let l=(P,Ut,Ct={})=>new Ke({glslVersion:An,uniforms:i,...Ct,vertexShader:Ut||"out vec3 vP,vN; out vec4 vC; in vec4 aux; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=normal; vC=aux; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`${Ep}${kx} in vec3 vP,vN; in vec4 vC; out vec4 o; ${P}`}),c=new Ne(new $s(8e3,48,32),l(`uniform float uPx; void main(){ vec3 d=normalize(vP-cameraPosition); vec4 s=texture(uSky,skyUV(d)); vec3 c=s.rgb; float clear=1.-s.a;
    vec3 g=d*190.; vec3 ad=abs(d); vec2 p; float fc; if(ad.x>ad.y&&ad.x>ad.z){p=d.yz/ad.x;fc=1.;}else if(ad.y>ad.z){p=d.xz/ad.y;fc=2.;}else{p=d.xy/ad.z;fc=3.;}
    for(float k=0.;k<2.;k++){ float S=k<.5?58.:150.; vec2 q=p*S; vec2 i=floor(q),f=fract(q)-.5; float h=h1(i+fc*31.+k*77.); float th=k<.5?.90:.88; if(h>th){ vec2 of=(vec2(h1(i+3.1),h1(i+8.7))-.5)*.7; float r=length(f-of)/S; float m=pow((h-th)/(1.-th),5.)*1.9+.05; float px=max(uPx*.62,.00042*(1.+m*.4)); float st=exp(-r*r/(px*px))*m*(.00080/px); float tw=.72+.28*sin(uTime*(1.3+h1(i+1.)*2.5)+h*90.); c+=mix(vec3(.65,.80,1.),vec3(1.,.82,.62),h1(i+5.))*st*tw*clear*clear*smoothstep(-.02,.2,d.y)*.9; } }
    float mw=fb(vec2(d.z*3.+d.y*2.,d.y*4.-d.z*1.3)*1.4); c+=vec3(.009,.011,.018)*smoothstep(.45,.85,mw)*exp(-pow((d.y-.75+d.z*.55)*3.,2.))*clear;
    float a=acos(clamp(dot(d,uMoonDir),-1.,1.)), R=.0215; vec3 t1=normalize(cross(uMoonDir,vec3(0,1,0))),t2=cross(t1,uMoonDir); vec2 m=vec2(dot(d,t1),dot(d,t2))/R; float disc=smoothstep(R+uPx*1.2,R-uPx*1.2,a);
    float mar=fb(m*1.5+4.), cr=fb(m*5.+1.); float lim=sqrt(max(0.,1.-dot(m,m))); vec3 mc=vec3(1.,.97,.90)*(1.35-.75*smoothstep(.42,.62,mar)-.25*cr)*(.55+.45*pow(lim,.4)); c=mix(c,mc*1.75,disc*(1.-s.a*.72)); c+=vec3(.20,.24,.31)*exp(-a*30.)*(1.-s.a*.4)*.5+vec3(.30,.33,.38)*exp(-a*115.)*.55; o=vec4(c*.80,1.); }`),void 0);c.material.side=Ln,c.material.depthWrite=!1,c.renderOrder=-10,c.frustumCulled=!1,c.geometry.setAttribute("aux",new Ce(new Float32Array(c.geometry.attributes.position.count*4),4)),t.add(c);let h=n>0?620:380,f=n>0?300:200,u=1.72,d=new Float32Array((h+1)*(f+1)*3),p=new Float32Array((h+1)*(f+1)*4),_=[],m=384,g=new Float32Array(m*m),y=-4200,E=-4300,T=4400,w=8600;for(let P=0;P<m;P++)for(let Ut=0;Ut<m;Ut++)g[P*m+Ut]=Qr(y+Ut/(m-1)*T,E+P/(m-1)*w);let x=(P,Ut)=>{let Ct=Pe((P-y)/T)*(m-1.001),At=Pe((Ut-E)/w)*(m-1.001),st=Ct|0,Gt=At|0,zt=Ct-st,Ot=At-Gt;return we(we(g[Gt*m+st],g[Gt*m+st+1],zt),we(g[(Gt+1)*m+st],g[(Gt+1)*m+st+1],zt),Ot)},v=(P,Ut,Ct)=>{let At=1;for(let st=1;st<15;st++){let Gt=28*st*(1+st*.22),zt=x(P+wi[0]*Gt,Ct+wi[2]*Gt)-(Ut+wi[1]*Gt);At=Math.min(At,1-ee(-14-Gt*.05,22,zt))}return At};for(let P=0;P<=f;P++){let Ut=1.5+4100*Math.pow(P/f,3.1);for(let Ct=0;Ct<=h;Ct++){let At=(Ct/h*2-1)*u,st=-7.4-Math.cos(At)*Ut,Gt=Math.sin(At)*Ut,zt=Qr(st,Gt),Ot=P*(h+1)+Ct;d.set([st,zt,Gt],Ot*3);let R=20+Ut*.02,M=Pe(.62+(zt*4-x(st+R,Gt)-x(st-R,Gt)-x(st,Gt+R)-x(st,Gt-R))/R*.1,.3,1);p.set([Ut>60?v(st,zt+2,Gt):1,M,0,0],Ot*4),Ct<h&&P<f&&_.push(Ot,Ot+1,Ot+h+1,Ot+1,Ot+h+2,Ot+h+1)}}let S=new an;S.setAttribute("position",new Ce(d,3)),S.setAttribute("aux",new Ce(p,4)),S.setIndex(_),S.computeVertexNormals();{let P=S.attributes.normal;for(let Ut=0;Ut<P.count;Ut++)P.getY(Ut)<0&&P.setXYZ(Ut,-P.getX(Ut),-P.getY(Ut),-P.getZ(Ut))}let N="vec3 lit(vec3 alb, vec3 n, float sh, float ao){ float nl=dot(n,uMoonDir); vec3 amb=vec3(.0050,.0105,.0215)*(.6+.4*n.y)+texture(uSky,vec2(.5,.42)).rgb*.16*max(n.y,0.); return alb*(vec3(.130,.170,.240)*uCloud*max(nl*.88+.12,0.)*sh + amb*ao*1.5); }",C=new Ne(S,l(`${N} void main(){ vec3 n=normalize(vN); float L=length(vP-cameraPosition); vec2 p=vP.xz; float e=clamp(L*.0012,.05,4.); 
    float a=fb(p*.021), b=fb(p*.021+vec2(e*.3,0.)), c=fb(p*.021+vec2(0.,e*.3)); float ab=fb(p*.16), bb=fb(p*.16+vec2(.12,0.)), cb=fb(p*.16+vec2(0.,.12)); float near=smoothstep(900.,80.,L); n=normalize(n+vec3(a-b,0.,a-c)/max(e*.3,.05)*.10*smoothstep(3500.,300.,L)+vec3(ab-bb,0.,ab-cb)*1.4*near);
    float steep=1.-normalize(vN).y; float strata=fb(vec2(p.x*.02+p.y*.017,vP.y*.045)); float rock=smoothstep(.30,.50,steep+(strata-.5)*.42+(fb(p*.012)-.5)*.22)*smoothstep(-60.,40.,vP.y); vec3 snow=vec3(.80,.87,.97), rk=mix(vec3(.022,.027,.038),vec3(.078,.080,.094),strata);
    // distant forest as a soft darkening of the lower slopes
    float wood=smoothstep(.42,.60,fb(p*.0052+3.)+ (fb(p*.05)-.5)*.35)*smoothstep(330.,120.,vP.y)*smoothstep(-103.,-90.,vP.y)*smoothstep(160.,420.,L)*smoothstep(.55,.30,steep); vec3 alb=mix(snow,rk,rock); alb=mix(alb,vec3(.075,.105,.120)*(.6+.9*fb(p*.12)),wood*.88);
    vec3 col=lit(alb,n,vC.x,vC.y); if(L<60.){ vec2 g=floor(p*140.); float s=h1(g); vec3 h=normalize(uMoonDir+normalize(cameraPosition-vP)); col+=step(.9965,s)*pow(max(dot(normalize(n+(vec3(h1(g+1.),h1(g+2.),h1(g+3.))-.5)*1.2),h),0.),40.)*vec3(.9,1.1,1.4)*smoothstep(60.,12.,L); }
    // warm window light spilling on the terrace snow
    float bay=0.; for(int i=0;i<10;i++){ float zb=-20.+float(i)*4.; bay+=exp(-pow((vP.z-zb)/1.7,2.)); } col+=alb*vec3(.20,.090,.026)*bay*exp(-max(-7.5-vP.x,0.)*.36)*max(n.y,0.);
    o=vec4(fogged(col,vP,cameraPosition),1.); }`));C.frustumCulled=!1,t.add(C);let O=new Ne(new ba(1,64).rotateX(-Math.PI/2).scale(330,1,580).translate(jr[0],Rc-.8,jr[1]),l(`void main(){ vec3 v=vP-cameraPosition; float L=length(v); v/=L; vec2 p=vP.xz; float sn=smoothstep(.47,.66,fb(p*vec2(.012,.007)+2.)+.22*(fb(p*.09)-.5)); vec3 n=normalize(vec3((fb(p*.05)-.5)*.022,1.,(fb(p*.05+9.)-.5)*.022)); vec3 r=reflect(v,n);
    float cr=0.; vec2 w=p*.022+fb(p*.03)*1.1; cr+=1.-smoothstep(.0,.018,abs(n2(w)-.5)); cr+=.6*(1.-smoothstep(0.,.014,abs(n2(w*2.3+5.)-.5))); cr*=smoothstep(1600.,500.,L);
    vec3 s=vec3(0); for(float i=-2.;i<3.;i++) s+=texture(uSky,skyUV(normalize(r+vec3(0.,i*.022+.012,0.)))).rgb; s/=5.; float el=r.y; float az=atan(r.z,-r.x); float hor=.115+.075*(n2(vec2(az*7.,1.))-.5)+.035*(n2(vec2(az*23.,4.))-.5); s=mix(vec3(.012,.020,.034),s,smoothstep(hor-.012,hor+.016,el));
    vec3 mr=uMoonDir; float md=length(vec2((atan(r.z,-r.x)-atan(mr.z,-mr.x))*3.4,(asin(r.y)-asin(mr.y))*.95)); s+=vec3(.95,.92,.82)*uCloud*(exp(-md*md*420.)*1.0+exp(-md*9.)*.16);
    float f=.10+.90*pow(1.-max(dot(-v,n),0.),4.); vec3 ice=vec3(.007,.017,.026); vec3 col=ice+s*min(f*1.7,1.)+cr*vec3(.018,.026,.034); vec3 snow=vec3(.80,.87,.97)*(vec3(.130,.170,.240)*uCloud*.45+vec3(.012,.022,.038)); col=mix(col,snow*.62,sn*.85); o=vec4(fogged(col,vP,cameraPosition),1.); }`));O.geometry.setAttribute("aux",new Ce(new Float32Array(O.geometry.attributes.position.count*4),4)),O.renderOrder=1,t.add(O);let F=nn(4242),U=(P,Ut,Ct)=>{let At=nn(Ct),st=[],Gt=[],zt=[],Ot=[],R=(W,lt,et)=>{let _t=st.length/3;st.push(...W.slice(0,3),...lt.slice(0,3),...et.slice(0,3));let yt=I(...lt).sub(I(...W)),it=I(...et).sub(I(...W)).cross(yt).normalize();it.y<0&&it.negate();for(let j of[W,lt,et]){let vt=I(j[0],0,j[2]).normalize().multiplyScalar(.55).add(it).normalize();Gt.push(vt.x,vt.y,vt.z),zt.push(j[3],j[4],0,0)}Ot.push(_t,_t+1,_t+2)};for(let W=0;W<P;W++){let lt=W/P,et=.1+.84*Math.pow(lt,.92),_t=.215*Math.pow(1-lt,.82)+.012,yt=.2*(1-lt*.62),it=At()*6,j=[(At()-.5)*.008,Math.min(1,et+yt),(At()-.5)*.008,1,.25],vt=[];for(let Pt=0;Pt<Ut*2;Pt++){let D=it+Pt/Ut*Math.PI+(At()-.5)*.22,tt=(Pt%2?.56+At()*.16:.82+At()*.42)*_t;vt.push([Math.cos(D)*tt,et-(Pt%2?-.012:.03+At()*.03)*(1.2-lt),Math.sin(D)*tt,Pt%2?.3:1,Pt%2?.55:1])}for(let Pt=0;Pt<vt.length;Pt++){let D=vt[Pt],tt=vt[(Pt+1)%vt.length];if(P>4){let ht=bt=>[bt[0]*.5+j[0]*.5,we(bt[1],j[1],.5)-.014-.01*At(),bt[2]*.5+j[2]*.5,bt[3],.6],gt=ht(D),wt=ht(tt);R(j,gt,wt),R(gt,D,tt),R(gt,tt,wt)}else R(j,D,tt)}}for(let W=0;W<5;W++){let lt=W/5*6.283,et=(W+1)/5*6.283;R([Math.cos(lt)*.016,-.04,Math.sin(lt)*.016,0,.4],[Math.cos(et)*.016,-.04,Math.sin(et)*.016,0,.4],[0,.3,0,0,.4])}let M=new an;return M.setAttribute("position",new De(st,3)),M.setAttribute("normal",new De(Gt,3)),M.setAttribute("aux",new De(zt,4)),M.setIndex(Ot),M},G=l(`${N} void main(){ vec3 n=normalize(vN); float up=n.y; float nz=n2(vec2(vP.x+vP.z*.7,vP.z-vP.y*.8)*4.7)*.6+n2(vec2(vP.x-vP.z,vP.y*1.3+vP.z)*11.)*.4; float s=smoothstep(.30,.62,up*.75+vC.x*.32+(nz-.5)*.55-.12); vec3 alb=mix(vec3(.018,.034,.034)*(.6+.8*nz),vec3(.74,.82,.93),s); float ao=vC.y; vec3 col=lit(alb,n,vC.z*(.35+.65*ao),ao); o=vec4(fogged(col,vP,cameraPosition),1.); }`,"out vec3 vP,vN; out vec4 vC; in vec4 aux; uniform float uTime; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vec3 b=instanceMatrix[3].xyz; float sw=position.y*position.y*length(instanceMatrix[1].xyz)*.006; p.x+=sw*sin(uTime*.8+b.z*.13)+sw*.5*sin(uTime*1.7+b.x); p.z+=sw*.7*sin(uTime*.63+b.x*.2); vP=p.xyz; vN=normalize(mat3(instanceMatrix)*normal); vC=vec4(aux.xy,instanceColor.x,0.); gl_Position=projectionMatrix*viewMatrix*p; }"),$=(P,Ut)=>{let Ct=new es(P,G,Ut.length);Ut.forEach((At,st)=>{Ct.setMatrixAt(st,L(At[0],At[1]-.02*At[3],At[2],(F()-.5)*.06,F()*6.28,(F()-.5)*.06,[At[3]*At[4],At[3],At[3]*At[4]])),Ct.setColorAt(st,new be(At[5],0,0))}),Ct.frustumCulled=!1,t.add(Ct)},K=[[],[],[]],q=[],nt=0,Q=n>0?270:150,ct=n>0?6500:2500;for(;K[0].length+K[1].length+K[2].length<Q&&nt++<6e4;){let P=(F()*2-1)*1.62,Ut=13+210*F()**1.3,Ct=-7.4-Math.cos(P)*Ut,At=Math.sin(P)*Ut,st=Qr(Ct,At),Gt=Math.exp(-Math.pow(Math.abs(P-.06)/.5,4)),zt=8+F()*11;yn(Ct*.035,At*.035)+.35*F()<.42+.8*Gt||st+zt>(Ut<60?5+Math.abs(P)*11:1+14*Math.abs(P))-9*Gt||K[F()*3|0].push([Ct,st,At,zt,.85+F()*.4,1])}for(nt=0;q.length<ct&&nt++<2e5;){let P=(F()*2-1)*1.6,Ut=200+1500*Math.sqrt(F()),Ct=-7.4-Math.cos(P)*Ut,At=Math.sin(P)*Ut,st=x(Ct,At);st<Rc+1.5||st>230||yn(Ct*.0062+7,At*.0062)+.25*yn(Ct*.03,At*.03)+.1*F()<.56||Math.hypot((Ct-jr[0])/Ac[0],(At-jr[1])/Ac[1])<1.12||q.push([Ct,Qr(Ct,At),At,11+F()*15,.9+F()*.5,v(Ct,st+9,At)])}K.forEach((P,Ut)=>$(U(n>0?15:10,n>0?13:9,900+Ut*7),P)),$(U(4,6,77),q);let xt=new Dn,It=-455,Zt=-58,rt=-430,Et=520,Ft=P=>It-55*Math.cos(P*.0042),kt=26;for(let P=rt;P<Et;P+=kt){let Ut=Ft(P+kt/2),Ct=Math.min(x(Ut,P)-8,Zt-16),At=Math.atan2(Ft(P+kt)-Ft(P),kt);xt.add("v",Dt(6,Zt-Ct-12,5,.3),L(Ft(P),(Zt-12+Ct)/2,P,0,At));let st=new Hn;st.moveTo(-13,-13),st.lineTo(-13,2.2),st.lineTo(13,2.2),st.lineTo(13,-13),st.lineTo(10.5,-13),st.absarc(0,-13,10.5,0,Math.PI,!1),st.closePath();let Gt=new _s(st,{depth:5,bevelEnabled:!1,curveSegments:14});Gt.setIndex([...Array(Gt.attributes.position.count).keys()]),xt.add("v",Gt,L(Ut,Zt,P+kt/2,0,At+Math.PI/2).multiply(L(0,0,-2.5)))}let Tt=xt.build("v");Tt.setAttribute("aux",new Ce(new Float32Array(Tt.attributes.position.count*4).fill(1),4)),t.add(new Ne(Tt,l(`${N} void main(){ vec3 n=normalize(vN); float br=fb(vec2(vP.x+vP.z,vP.y)*.5); vec3 alb=mix(vec3(.10,.10,.11)*(.6+.8*br),vec3(.8,.87,.97),smoothstep(.5,.8,n.y)); o=vec4(fogged(lit(alb,n,1.,.8),vP,cameraPosition),1.); }`)));let Wt=new Dn,Ue=8;for(let P=0;P<Ue;P++)Wt.add("t",Dt(3,3.4,P?17:14,.4),L(0,2.3,-P*18.6));let Kt=Wt.build("t"),ce=new Float32Array(Kt.attributes.position.count*4);for(let P=0;P<ce.length/4;P++)ce[P*4]=Kt.attributes.position.getZ(P),ce[P*4+1]=Kt.attributes.position.getY(P);Kt.setAttribute("aux",new Ce(ce,4));let re=new Ne(Kt,l(`${N} void main(){ vec3 n=normalize(vN); float z=vC.x, y=vC.y; float w=step(z,-9.)*smoothstep(.18,.30,abs(fract(z/2.32)-.5))*step(2.1,y)*step(y,3.3); vec3 c=lit(mix(vec3(.02,.04,.05),vec3(.7,.8,.9),step(.6,n.y)),n,1.,1.); c+=vec3(2.6,1.35,.42)*w*step(abs(n.y),.5)*(.7+.5*h1(floor(vec2(z/2.32,3.)))); if(z>5.) c+=vec3(3.,2.1,1.1)*step(.8,abs(n.z)); o=vec4(mix(c,fogged(c,vP,cameraPosition),.7),1.); }`,`out vec3 vP,vN; out vec4 vC; in vec4 aux; uniform float uTrain; void main(){ float z=position.z+uTrain; float bx=${It.toFixed(1)}-55.*cos(z*.0042); vec4 p=vec4(position.x+bx,position.y+${(Zt+2.2).toFixed(1)},z,1.); vP=p.xyz; vN=normal; vC=aux; gl_Position=projectionMatrix*viewMatrix*p; }`));re.frustumCulled=!1,t.add(re);let ot=new Dn,pt=[],mt=[];for(let[P,Ut,Ct]of[[-395,285,1],[-372,300,.8],[-410,-190,1],[-1010,-90,1.2],[-1040,260,1.1],[-985,285,1],[-300,150,.8],[-1120,90,1.2],[-860,-470,1]]){let At=Qr(P,Ut),st=Math.atan2(-P,-Ut)+.5,Gt=new Hn;Gt.moveTo(-4,0),Gt.lineTo(4,0),Gt.lineTo(4,3),Gt.lineTo(0,6.4),Gt.lineTo(-4,3),Gt.closePath();let zt=new _s(Gt,{depth:9,bevelEnabled:!1});zt.setIndex([...Array(zt.attributes.position.count).keys()]),ot.add("c",zt,L(P,At,Ut,0,st,0,Ct).multiply(L(0,0,-4.5)),.1);for(let Ot of[-1,1])ot.add("c",Dt(6,.7,10.6,.2),L(P,At,Ut,0,st,0,Ct).multiply(L(Ot*2.35,4.8,0,0,0,-Ot*.7)),1);for(let Ot of[-1.8,1.8])ot.add("c",Dt(1.3,1.5,.2,.02),L(P,At,Ut,0,st,0,Ct).multiply(L(Ot,1.7,4.55)),3);for(let Ot of[-2.4,.3,2.6])for(let R of[-1,1])ot.add("c",Dt(.2,1.4,1.2,.02),L(P,At,Ut,0,st,0,Ct).multiply(L(R*4.05,1.7,Ot)),3)}let Nt=ot.build("c"),St=new Float32Array(Nt.attributes.position.count*4);for(let P=0;P<St.length/4;P++)St[P*4]=Nt.attributes.color.getX(P);Nt.setAttribute("aux",new Ce(St,4)),t.add(new Ne(Nt,l(`${N} void main(){ vec3 n=normalize(vN); vec3 c=vC.x>2.?vec3(3.2,1.55,.45):lit(vC.x>.5?vec3(.8,.87,.97):vec3(.07,.045,.03),n,1.,1.); o=vec4(mix(c,fogged(c,vP,cameraPosition),vC.x>2.?.55:1.),1.); }`)));let ne=n>0?9e3:4200,Vt=new Float32Array(ne*3),_e=new Float32Array(ne*4);for(let P=0;P<ne;P++){Vt.set([F(),F(),F()],P*3);let Ut=P%9===0?0:P%3?2:1;_e.set([Ut,F(),F(),.5+F()**3*1.6],P*4)}let xe=new an;xe.setAttribute("position",new Ce(Vt,3)),xe.setAttribute("aux",new Ce(_e,4));let ye=new Ws(xe,new Ke({glslVersion:An,uniforms:i,transparent:!0,depthWrite:!1,blending:zi,vertexShader:`in vec4 aux; uniform float uTime,uPx; out float a; out vec3 c; void main(){ float l=aux.x; vec3 B=l<.5?vec3(2.6,7.,42.):l<1.5?vec3(12.,14.,50.):vec3(70.,44.,120.); float gust=.5+.5*sin(uTime*.11)+.6*max(0.,sin(uTime*.047+1.)); float v=(.55+.5*aux.y)*(l<.5?1.:l<1.5?1.15:1.5); vec3 p=position; p.y=fract(p.y-uTime*v/B.y); p.z=fract(p.z+(uTime*(.35+.5*aux.z)+1.6*gust)/B.z); 
      vec3 w=vec3(-7.75-p.x*B.x,(p.y-.28)*B.y,(p.z-.5)*B.z-2.); w.x+=.14*sin(uTime*(.7+aux.y)+aux.z*40.); w.z+=.22*sin(uTime*(.5+aux.z)+aux.y*40.)+.35*gust*sin(w.y*.8+aux.z*6.); w.x=min(w.x,-7.62); if(l>.5) w.x-=2.6; vec4 q=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*q; float s=.0065*aux.w*(l>1.5?1.9:1.), px=s/max(-q.z,.3)/uPx; gl_PointSize=clamp(px*2.4,1.6,46.); a=min(1.,px*px*1.4)*(l>1.5?.5:.62)*smoothstep(0.,.06,p.y)*smoothstep(1.,.94,p.y); a*=clamp(18./max(px,18.),.12,1.); c=vec3(.26,.34,.46)+vec3(.55,.27,.10)*exp(-max(-7.6-w.x,0.)*.8); }`,fragmentShader:"in float a; in vec3 c; out vec4 o; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(c*a*exp(-r*r*3.2)*smoothstep(1.,.7,r),1.); }"}));return ye.frustumCulled=!1,ye.renderOrder=5,t.add(ye),{scene:t,cam:e,un:i,height:Qr,renderSky(P){P.setRenderTarget(s),P.render(r,a),P.setRenderTarget(null)}}}var Ap=jn.h,ta=n=>{let t=I(0,0,0),e=new In,i=I(1,1,1);return n.decompose(t,e,i),{p:t,q:e}},Cc=class{constructor(t,e){this.base=t,this.onMove=e,this.R=nn(1858),this.moves=oc.moves.split(" "),this.reset(),this.anims=[],this.wait=7,this.t=0,this.dirty=!0}reset(){this.c=new $r,this.ply=0,this.list=wu(this.c.fen(),1858).map(t=>({...t,...ta(t.m),home:ta(t.m),sq:"abcdefgh"[t.f]+(t.r+1)})),this.cap={w:0,b:0},this.over=!1,this.turnAt=0}at(t){return this.list.find(e=>e.sq===t)}move(t,e,i,s,r,a){this.anims.push({p:t,a:{p:t.p.clone(),q:t.q.clone()},b:e,t:-i,dur:s,lift:r,then:a})}spot(t){let e=this.cap[t]++,i=e/5|0,s=e%5,r=t==="w"?-1:1;return ta(L(.306+i*.042+(this.R()-.5)*.006,Ap,r*(.045+s*.042)+(this.R()-.5)*.006,0,this.R()*6))}play(){let t=this.c.move(this.moves[this.ply++]),e=this.at(t.from),i=t.to.charCodeAt(0)-97,s=+t.to[1]-1,r=0;if(t.captured){let l=this.at(t.to);l.sq=null,this.move(l,this.spot(l.c),0,1.9,.085),r=1.05}e.sq=t.to;let a=ta(wc(e.c,e.t,i,s,this.R)),o=Math.hypot(a.p.x-e.p.x,a.p.z-e.p.z);if(this.move(e,a,r,1.5+o*2.2,e.t==="n"?.1:.03+o*.11,()=>this.onMove(this.c,t)),/[kq]/.test(t.flags)){let l=t.to[1],c=t.flags.includes("k")?["h","f"]:["a","d"],h=this.at(c[0]+l);h.sq=c[1]+l,this.move(h,ta(wc(h.c,"r",c[1].charCodeAt(0)-97,+l-1,this.R)),r+1.7,1.7,.06)}if(this.c.isCheckmate()){this.over=!0;let l=this.list.find(h=>h.t==="k"&&h.c===this.c.turn()),c=l.p;this.move(l,ta(L(c.x+.012,Ap+ar+.0185,c.z-.012,0,.785).multiply(L(0,0,0,0,0,Math.PI/2-.1))),r+6,2.6,0),this.anims.at(-1).fall=!0,this.wait=55}else this.wait=20+this.R()*20}update(t){this.t+=t,this.wait-=t,this.wait<=0&&!this.anims.length&&(this.over?(this.list.forEach((s,r)=>this.move(s,s.home,r*.32,2.6,.07+.05*this.R())),this.wait=16,this.over=!1,this.ply=-1):this.ply===-1?(this.reset(),this.onMove(this.c,null),this.wait=14):this.play());let e=this.anims.length>0;for(let s of this.anims){if(s.t+=t,s.t<0)continue;s.on||(s.on=1,s.a.p.copy(s.p.p),s.a.q.copy(s.p.q));let r=Pe(s.t/s.dur);if(s.fall){let a=r*r*(1+0*r),o=r>.92?.02*Math.sin((r-.92)*39):0;s.p.q.slerpQuaternions(s.a.q,s.b.q,Pe(a-o)),s.p.p.lerpVectors(s.a.p,s.b.p,a)}else{let a=ee(.1,.9,r),o=a*a*(3-2*a)*.35+a*.65,l=ee(0,.3,r)*(1-Math.pow(ee(.62,1,r),1.25));s.p.p.lerpVectors(s.a.p,s.b.p,o),s.p.p.y=we(s.a.p.y,s.b.p.y,o)+s.lift*l,s.p.q.slerpQuaternions(s.a.q,s.b.q,o);let c=.13*Math.sin(Pe((r-.1)/.8)*Math.PI)*Math.min(1,s.a.p.distanceTo(s.b.p)*5),h=s.b.p.x-s.a.p.x,f=s.b.p.z-s.a.p.z,u=Math.hypot(h,f)||1;s.p.q.premultiply(new In().setFromAxisAngle(I(f/u,0,-h/u),c*(1-2*ee(.35,.75,r))))}r>=1&&(s.p.p.copy(s.b.p),s.p.q.copy(s.b.q),s.done=1,s.then?.())}this.anims=this.anims.filter(s=>!s.done);let i=e||this.dirty;return this.dirty=!1,i}matrices(){return this.list.map(t=>({t:t.t,c:t.c,m:new Qt().multiplyMatrices(this.base,new Qt().compose(t.p,t.q,I(1,1,1)))}))}};function Rp(){let n={};for(let s of"prnbqk")n[s]=op(s);let t=null,e=(s,r)=>{let a=i.userData.ctx,o=1024,l=72,c=(o-2*l)/8,h=nn(3);a.fillStyle="#2a120a",a.fillRect(0,0,o,o),a.strokeStyle="#b98a45",a.lineWidth=3,a.strokeRect(l-8,l-8,8*c+16,8*c+16);for(let f=0;f<8;f++)for(let u=0;u<8;u++){let d=l+u*c,p=l+f*c,_=(f+u)%2===0;a.fillStyle=_?`hsl(37,40%,${62+h()*5}%)`:`hsl(150,24%,${17+h()*3}%)`,a.fillRect(d,p,c,c);let m="abcdefgh"[u]+(8-f);r&&(r.from===m||r.to===m)&&(a.fillStyle="rgba(214,150,52,.38)",a.fillRect(d,p,c,c)),a.fillStyle="#7d5a2a",a.beginPath(),a.arc(d+c/2,p+10,3,0,7),a.fill();let g=s.get(m);if(!g)continue;let y=c/11.6;a.save(),a.translate(d+c/2,p+c-9),a.scale(y,-y),a.beginPath(),n[g.type].forEach(([E,T],w)=>w?a.lineTo(E,T):a.moveTo(E,T)),a.closePath(),a.shadowColor="rgba(0,0,0,.6)",a.shadowBlur=9,a.shadowOffsetY=5,a.shadowOffsetX=3,a.fillStyle=g.color==="w"?"#f3e3bd":"#1a0e0a",a.fill(),a.shadowColor="transparent",a.lineWidth=.22,a.strokeStyle=g.color==="w"?"#6d4a1e":"#c99a4e",a.stroke(),a.restore()}a.fillStyle="#d9ab5e",a.textAlign="center",a.textBaseline="middle",a.font=`600 30px ${Sn}`;for(let f=0;f<8;f++)a.fillText("ABCDEFGH"[f],l+(f+.5)*c,o-30),a.fillText("ABCDEFGH"[f],l+(f+.5)*c,32),a.fillText(8-f,30,l+(f+.5)*c),a.fillText(8-f,o-30,l+(f+.5)*c);i.needsUpdate=!0},i=ti(1024,1024,()=>{});return{tex:i,draw:e}}var Hx=li.length,Vx="out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",Pc=class{constructor(t,e){this.r=t,this.scene=new di,this.cam=new pi(-1,1,1,-1,0,1),this.q=new Ne(new Kn(2,2)),this.q.frustumCulled=!1,this.scene.add(this.q),this.un={tC:{value:null},tD:{value:null},tA:{value:null},tV:{value:null},tB:{value:null},tP:{value:null},tL:{value:null},uPI:{value:new Qt},uVI:{value:new Qt},uP:{value:new Qt},uCam:{value:new V},uR:{value:new Mt},uT:{value:0},uExp:{value:1.32},uDof:{value:0},uFocus:{value:2},uMix:{value:0},uFade:{value:1},uDir:{value:new Mt},uFar:{value:80},uNear:{value:.02},uVol:{value:1},tH:{value:null},uPrev:{value:new Qt},uKeep:{value:0},...Ie};let i="uniform mat4 uPI,uVI,uP; uniform vec3 uCam; uniform vec2 uR,uDir; uniform float uT,uNear,uFar; float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); } vec3 vpos(vec2 u,float d){ vec4 p=uPI*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }",s=(r,a)=>new Ke({glslVersion:An,uniforms:this.un,vertexShader:Vx,fragmentShader:`${a?nr:"float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056,.00583715)))); } uniform float uFr;"}
${i} in vec2 u; out vec4 o; uniform sampler2D tC,tD,tA,tV,tB,tP,tL;
${r}`,depthTest:!1,depthWrite:!1});this.ao=s(`void main(){ float d=texture(tD,u).r; if(d>=.99999){o=vec4(1.);return;} vec3 p=vpos(u,d); vec3 n=normalize(cross(dFdx(p),dFdy(p))); 
      vec2 e=1./uR; vec3 l=p-vpos(u-vec2(e.x,0),texture(tD,u-vec2(e.x,0)).r), r=vpos(u+vec2(e.x,0),texture(tD,u+vec2(e.x,0)).r)-p, b=p-vpos(u-vec2(0,e.y),texture(tD,u-vec2(0,e.y)).r), t=vpos(u+vec2(0,e.y),texture(tD,u+vec2(0,e.y)).r)-p; vec3 dx=abs(l.z)<abs(r.z)?l:r, dy=abs(b.z)<abs(t.z)?b:t; n=normalize(cross(dx,dy));
      float a=0., rn=ign(gl_FragCoord.xy+5.588238*uFr)*6.2831; for(int k=0;k<2;k++){ float R=k==0?.035:.28; float R2=min(R,-p.z*.35); float s=0.; for(float i=0.;i<${e>0?"8.":"5."};i++){ float an=i*2.399963+rn+float(k); float q=(i+.5)/${e>0?"8.":"5."}; vec2 of=vec2(cos(an),sin(an))*q*R2/-p.z*vec2(uP[0][0],uP[1][1])*.5; vec2 w=u+of; vec3 v=vpos(w,texture(tD,w).r)-p; float L=length(v); s+=max(dot(v/L,n)-.08,0.)*smoothstep(R2*1.6,R2*.4,L); } a+=s/${e>0?"8.":"5."}*(k==0?.9:1.15); } o=vec4(clamp(1.-a,0.,1.),lin(d)/uFar,0.,1.); }`),this.blur=s("void main(){ vec4 c=texture(tA,u); float s=0.,w=0.; vec2 e=uDir/uR; for(float i=-2.;i<=2.;i++){ vec4 q=texture(tA,u+e*i*1.0); float k=exp(-i*i*.25)*exp(-abs(q.g-c.g)*uFar*14.); s+=q.r*k; w+=k; } o=vec4(s/w,c.g,0.,1.); }"),this.vol=s(`void main(){ float d=texture(tD,u).r; vec3 vp=vpos(u,min(d,.99999)); vec3 w=(uVI*vec4(vp,1.)).xyz; vec3 rd=w-uCam; float L=length(rd); rd/=L; L=min(L,40.); if(rd.x<0.) L=min(L,(uCam.x+7.05)/-rd.x); vec3 c=vec3(0);
      // light halos: closed-form in-scattering from every lamp along the ray
      for(int i=0;i<${Hx};i++){ vec4 P=texelFetch(uLight,ivec2(i,0),0), C=texelFetch(uLight,ivec2(i,1),0); vec3 q=P.xyz-uCam; float b=dot(q,rd), h=max(dot(q,q)-b*b,.0004); float s=sqrt(h+.004); if(s>P.w) continue; float I=(atan((L-b)/s)-atan(-b/s))/s; float f=1.-s/P.w; c+=C.rgb*I*f*f*(C.w>.2&&C.w<.25?.00018:.0011); }
      // moon shafts: march the shadow map
      float st=min(L,16.)/${e>0?"18.":"9."}, t=st*ign(gl_FragCoord.xy+5.588238*uFr), m=0.; float ph=.32+.7*pow(max(dot(rd,uMoonDir),0.),3.); for(int i=0;i<${e>0?18:9};i++){ vec3 p=uCam+rd*t; vec3 q=(uMoonM*vec4(p,1.)).xyz*.5+.5; m+=step(q.z-.0012,texture(uMoonMap,q.xy).r)*st*(.75+.25*sin(p.y*2.1+p.z*1.3+uTime*.13)); t+=st; } c+=uMoonCol*m*ph*.0032; o=vec4(c,1.); }`,!0),this.vblur=s("void main(){ vec3 s=vec3(0); float w=0.; vec2 e=1./uR; float d0=lin(texture(tD,u).r); for(float y=-2.;y<=2.;y++) for(float x=-2.;x<=2.;x++){ vec2 q=u+vec2(x,y)*e; float k=exp(-(x*x+y*y)*.14)*exp(-abs(lin(texture(tD,q).r)-d0)*1.2)+1e-4; s+=texture(tV,q).rgb*k; w+=k; } o=vec4(s/w,1.); }"),this.merge=s("void main(){ vec3 c=texture(tC,u).rgb; float a=texture(tA,u).r; float lum=dot(c,vec3(.3,.6,.1)); a=mix(a,1.,smoothstep(.8,2.5,lum)); c*=mix(vec3(a),vec3(1.),vec3(.12,.05,.06)*(1.-a)); o=vec4(max(c+texture(tV,u).rgb,0.),1.); }"),this.taa=s(`uniform sampler2D tH; uniform mat4 uPrev; uniform float uKeep; vec3 T(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 I(vec3 c){ return c/max(1.-max(c.r,max(c.g,c.b)),1e-3); }
      void main(){ vec2 e=1./uR; vec3 c=T(texture(tC,u).rgb), m1=c, m2=c*c; float dm=texture(tD,u).r; vec2 bo=vec2(0); for(int i=0;i<8;i++){ vec2 q=vec2(i==0||i==3||i==5?-1.:i==1||i==6?0.:1., i<3?-1.:i<5?0.:1.); vec3 s=T(texture(tC,u+q*e).rgb); m1+=s; m2+=s*s; float d=texture(tD,u+q*e).r; if(d<dm){dm=d;bo=q;} } m1/=9.; vec3 sd=sqrt(max(m2/9.-m1*m1,0.));
        vec3 w=(uVI*vec4(vpos(u+bo*e,min(dm,.999999)),1.)).xyz; vec4 p=uPrev*vec4(w,1.); vec2 h=p.xy/p.w*.5+.5-bo*e; vec3 H=T(max(texture(tH,h).rgb,0.)); H=clamp(H,m1-sd*1.35-.002,m1+sd*1.35+.002); float k=any(greaterThan(abs(h-.5),vec2(.5)))||p.w<0.?0.:uKeep; float mv=length((h-u)*uR); k*=mix(1.,.90,smoothstep(1.,14.,mv)); o=vec4(I(mix(c,H,k)),1.); }`),this.down=s("void main(){ vec2 e=.5/uR; vec3 c=texture(tB,u).rgb*4.; for(int i=0;i<4;i++){ vec2 q=vec2(i&1,i>>1)*2.-1.; c+=min(texture(tB,u+q*e*2.).rgb,vec3(12.)); } o=vec4(c/8.,1.); }"),this.up=s("void main(){ vec2 e=1./uR; vec3 c=vec3(0); for(float y=-1.;y<=1.;y++) for(float x=-1.;x<=1.;x++) c+=texture(tB,u+vec2(x,y)*e).rgb*(2.-abs(x))*(2.-abs(y)); o=vec4(c/16.,1.); }"),this.up.blending=Zs,this.up.blendSrc=Es,this.up.blendDst=Es,this.up.transparent=!0,this.dof=s(`uniform float uDof,uFocus; float coc(float z){ return clamp((z-uFocus)/z*uDof,-1.,1.); } void main(){ float z0=lin(texture(tD,u).r); float c0=abs(coc(z0)); vec3 s=texture(tC,u).rgb; float w=1.; vec2 as=vec2(uR.y/uR.x,1.)*.0135; float rn=ign(gl_FragCoord.xy)*6.2831; for(float i=0.;i<${e>0?"36.":"18."};i++){ float r=sqrt((i+.5)/${e>0?"36.":"18."}); vec2 of=vec2(cos(i*2.399963+rn),sin(i*2.399963+rn))*r; vec2 q=u+of*as; float z=lin(texture(tD,q).r); float c=abs(coc(z)); if(z>z0) c=min(c,c0*1.4); float k=smoothstep(r-.12,r+.06,c); s+=min(texture(tC,q).rgb,vec3(9.))*k; w+=k; } o=vec4(s/w,1.); }`),this.comp=s(`uniform float uExp,uMix,uFade;
      vec3 agx(vec3 v){ const mat3 m=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); v=m*v; v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; 
        float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.27,1.30,1.25)); l=dot(v,vec3(.2126,.7152,.0722)); v=l+(v-l)*1.36; const mat3 n=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return max(n*v,0.); }
      void main(){ vec2 q=u-.5; float r2=dot(q,q); vec3 c=texture(tC,u).rgb; vec2 ca=q*r2*.0045; c.r=texture(tC,u-ca).r; c.b=texture(tC,u+ca).b; vec3 b=texture(tB,u).rgb; c=mix(c,b/6.,.045)+max(b/6.-.55,0.)*.045; c*=uExp*(1.-r2*.85);
        c=agx(c); float l=dot(c,vec3(.2126,.7152,.0722)); c+=vec3(-.004,-.0005,.006)*(1.-smoothstep(0.,.30,l)); c*=mix(vec3(1.),vec3(1.03,1.,.955),smoothstep(.35,.95,l)); 
        c=mix(c,texture(tL,u).rgb*texture(tL,u).rgb,uMix); c*=uFade; o=vec4(sqrt(max(c,0.)),1.); }`),this.final=s(`uniform vec2 uOut; float L(vec3 c){ return dot(c,vec3(.3,.6,.1)); } float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){ vec2 e=1./uR; vec3 c=texture(tP,u).rgb; float m=L(c),a=L(texture(tP,u+vec2(-e.x,-e.y)).rgb),b=L(texture(tP,u+vec2(e.x,-e.y)).rgb),g=L(texture(tP,u+vec2(-e.x,e.y)).rgb),d=L(texture(tP,u+e).rgb); float mn=min(m,min(min(a,b),min(g,d))),mx=max(m,max(max(a,b),max(g,d))); if(mx-mn>max(.045,mx*.13)){ vec2 dir=vec2(-((a+b)-(g+d)),(a+g)-(b+d)); float rm=1./(min(abs(dir.x),abs(dir.y))+max((a+b+g+d)*.03,.008)); dir=clamp(dir*rm,-6.,6.)*e; vec3 A=.5*(texture(tP,u+dir*(-.1667)).rgb+texture(tP,u+dir*.1667).rgb),B=A*.5+.25*(texture(tP,u-dir*.5).rgb+texture(tP,u+dir*.5).rgb); float lb=L(B); c=lb<mn||lb>mx?A:B; }
        c=c*c; c=mix(c*12.92,1.055*pow(max(c,1e-6),vec3(1./2.4))-.055,step(.0031308,c)); float n=h(gl_FragCoord.xy+fract(uT*7.13)*vec2(311.,173.))+h(gl_FragCoord.xy*1.3+fract(uT*3.7)*vec2(97.,211.))-1.; c+=n*.020*(1.-.6*L(c)); o=vec4(c,1.); }`)}resize(t,e,i){this.rts?.forEach(f=>{f.depthTexture?.dispose(),f.dispose()});let s=dn,r=(f,u,d={})=>new cn(Math.max(1,f|0),Math.max(1,u|0),{type:s,depthBuffer:!1,...d}),a=Math.ceil(t/2),o=Math.ceil(e/2),l=new ri(t,e,Jn);l.minFilter=l.magFilter=qe,this.main=r(t,e,{depthBuffer:!0,depthTexture:l,samples:i}),this.a1=r(a,o,{type:wn}),this.a2=r(a,o,{type:wn}),this.v1=r(a,o),this.v2=r(a,o),this.m1=r(t,e),this.m2=r(t,e),this.h1=r(t,e),this.h2=r(t,e),this.fresh=!0,this.l1=r(t,e,{type:wn}),this.hold=r(t,e,{type:wn}),this.bl=[];let c=t,h=e;for(let f=0;f<6;f++)c=Math.max(2,c>>1),h=Math.max(2,h>>1),this.bl.push(r(c,h));this.rts=[this.main,this.a1,this.a2,this.v1,this.v2,this.m1,this.m2,this.h1,this.h2,this.l1,this.hold,...this.bl],this.w=t,this.h=e}pass(t,e,i=e?.width,s=e?.height){this.un.uR.value.set(i,s),this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}freeze(){this.fresh=!0;let t=this.l1;this.l1=this.hold,this.hold=t,this.un.uMix.value=1}run(t){let e=this.un,i=this.r.autoClear;this.r.autoClear=!1,e.tD.value=this.main.depthTexture,e.uPI.value.copy(t.projectionMatrixInverse),e.uP.value.copy(t.projectionMatrix),e.uVI.value.copy(t.matrixWorld),e.uCam.value.setFromMatrixPosition(t.matrixWorld),e.uNear.value=t.near,e.uFar.value=t.far,this.pass(this.ao,this.a1),e.tA.value=this.a1.texture,e.uDir.value.set(1,0),this.pass(this.blur,this.a2),e.tA.value=this.a2.texture,e.uDir.value.set(0,1),this.pass(this.blur,this.a1),e.tA.value=this.a1.texture,this.pass(this.vol,this.v1),e.tV.value=this.v1.texture,this.pass(this.vblur,this.v2),e.tV.value=this.v2.texture,e.tC.value=this.main.texture,this.pass(this.merge,this.m1),e.tC.value=this.m1.texture,e.tH.value=this.h1.texture,e.uKeep.value=this.fresh?0:.91,this.fresh=!1,this.pass(this.taa,this.h2);let s=this.h1;this.h1=this.h2,this.h2=s,e.uPrev.value.multiplyMatrices(t.userData.P0,t.matrixWorldInverse);let r=this.h1;e.uDof.value>.001&&(e.tC.value=r.texture,this.pass(this.dof,this.m2),r=this.m2);let a=r;for(let o of this.bl)e.tB.value=a.texture,this.pass(this.down,o),a=o;for(let o=4;o>=0;o--)e.tB.value=this.bl[o+1].texture,this.pass(this.up,this.bl[o]);e.tB.value=this.bl[0].texture,e.tC.value=r.texture,e.tL.value=this.hold.texture,this.pass(this.comp,this.l1),e.tP.value=this.l1.texture,this.pass(this.final,null,this.w,this.h),this.r.autoClear=i}};var Gx=jn.h,or=[{n:"macro",p:[-5.02,.93,.5],q:[-5.36,.905,.47],a:[-5.3,.8,-.03],b:[-5.22,.805,-.07],mm:40,f:.34,d:13},{n:"aisle",p:[.35,1.42,15.2],q:[-.25,1.62,3.2],a:[-.3,2.1,-4],b:[0,2.75,-20],mm:26,f:.05,d:13},{n:"ceiling",p:[.6,1.7,2.6],q:[-.4,1.9,.2],a:[-2.2,9.2,-1.6],b:[-1.6,9.6,-3.4],mm:24,f:0,d:9},{n:"stage",p:[-2.75,1.42,-14.9],q:[-1.95,1.58,-16],a:[.55,1.95,-21],b:[.6,2.1,-21],mm:29,f:.07,d:11},{n:"mezzanine",p:[5.35,5.35,10.4],q:[5.3,5.45,5.2],a:[-3.2,.9,-1.5],b:[-3.4,.7,-7],mm:28,f:.04,d:13},{n:"hearth",p:[5.62,1.22,3.5],q:[5.32,.92,2.75],a:[6.15,.72,-.05],b:[6.05,.52,.15],mm:32,f:.08,d:10},{n:"window",p:[-3.05,1.46,.62],q:[-3.95,1.4,.5],a:[-9.5,1.92,-.2],b:[-12,2.16,-.48],mm:27,f:.05,d:19}],Ic=class{constructor(t,e,i){Object.assign(this,{cam:t,dom:e,reduced:i,mode:i?"free":"tour",shot:0,st:0,idle:0,keys:{},yaw:Math.PI/2-.4,pitch:0,pos:I(-4.35,1.3,1.1),y:0,vel:I(0,0,0),seat:null,goal:null,fov:46,joy:null,look:null,onCut:()=>{},focus:1,dof:0,bob:0}),this.seats=[],on.forEach((s,r)=>{for(let a of[-1,1])this.seats.push({p:I(s.x+a*0,s.y+1.2,s.z+a*.8),hit:I(s.x,s.y+.7,s.z+a*1),l:I(s.x,s.y+Gx+.02,s.z-a*.02),t:r})});for(let s of ss)if(s>-14)for(let r of[-1,1])this.seats.push({p:I(-6.8,1.42,s+r*.52),hit:I(-6.8,.6,s+r*.5),l:I(-12,1.55,s-r*1.6),t:-1});this.boxes=[[-7.6,-6.35,me.z0,me.z1,0,9],[6.55,7.5,me.z0,me.z1,0,9],[-9,9,-30,me.z0+.75,0,9],[-9,9,me.z1-.35,30,0,9],[5.9,7,-1.35,1.35,0,1.6],[ni.x0-.15,ni.x0+.05,ni.zTop,ni.zBot+.1,0,9],[Ve.x-.1,Ve.x+.12,-22,Ve.z1+.05,3,9],[Ve.x,ni.x0,Ve.z1-.08,Ve.z1+.1,3,9],[2,2.7,-20,-19.2,0,3],[6.52,7.1,-22,11.6,3,9]],on.forEach(s=>{this.boxes.push([s.x-.75,s.x+.75,s.z-.47,s.z+.47,0,s.y+1.5]);for(let r of[-1,1])this.boxes.push([s.x-.26,s.x+.26,s.z+r*1.02-.27,s.z+r*1.02+.27,0,s.y+1.5])});for(let s=-18;s<=10;s+=4)this.boxes.push([4.8,5.1,s-.16,s+.16,0,3.5]);this.bind()}wake(){if(this.idle=0,this.mode==="tour"){let t=this.cam.getWorldDirection(I(0,0,0));this.mode="free",this.yaw=Math.atan2(-t.x,-t.z),this.pitch=Math.asin(Pe(t.y,-1,1)),this.pos.copy(this.cam.position),this.fov=this.cam.fov,this.y=this.ground(this.pos.x,this.pos.z,this.pos.y-1),this.seat=null,this.goal=null,this.settle=1,this.onWake?.()}}ground(t,e,i){let s=0,r=[];Math.abs(t)<sn.x&&e<sn.z?r.push(sn.h):Math.abs(t)<1.3&&e<sn.z+.7&&r.push(e<sn.z+.35?.3:.15),t>Ve.x&&e<Ve.z1&&r.push(Ve.y),t>ni.x0&&e>=Ve.z1&&e<ni.zBot&&r.push(Ve.y*(1-(e-ni.zTop)/(ni.zBot-ni.zTop)));for(let a of r)a<=i+.55&&a>s&&(s=a);return s}solve(t,e,i){for(let r=0;r<3;r++)for(let a of this.boxes)if(!(i+1.4<a[4]||i+.3>a[5])&&t>a[0]-.24&&t<a[1]+.24&&e>a[2]-.24&&e<a[3]+.24){let o=[t-a[0]+.24,a[1]+.24-t,e-a[2]+.24,a[3]+.24-e],l=Math.min(...o),c=o.indexOf(l);c===0&&(t=a[0]-.24),c===1&&(t=a[1]+.24),c===2&&(e=a[2]-.24),c===3&&(e=a[3]+.24)}return[Pe(t,-6.1,6.7),Pe(e,me.z0+.9,me.z1-.5)]}sit(t){this.wake(),this.seat=t;let e=t.l.clone().sub(t.p).normalize(),i=Math.atan2(-e.x,-e.z);this.goal={t:0,p0:this.pos.clone(),y0:this.yaw,q0:this.pitch,f0:this.fov,dy:Math.atan2(Math.sin(i-this.yaw),Math.cos(i-this.yaw)),q1:Math.asin(e.y),dur:Pe(this.pos.distanceTo(t.p)*.45,1.2,4)}}pick(t,e){let i=new Fa;i.setFromCamera(new Mt(t/innerWidth*2-1,1-e/innerHeight*2),this.cam);let s=null,r=9;for(let a of this.seats){let o=i.ray.distanceToPoint(a.hit),l=this.cam.position.distanceTo(a.hit);o<.42&&l<r&&a!==this.seat&&(r=l,s=a)}return s}bind(){let t=this.dom,e={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"s",ShiftRight:"s"};addEventListener("keydown",s=>{if(!(s.metaKey||s.ctrlKey||s.altKey)&&(e[s.code]&&(this.wake(),this.keys[e[s.code]]=1,this.seat&&e[s.code]!=="s"&&!s.repeat&&this.stand(),s.preventDefault()),s.code==="KeyE"||s.code==="Space")){if(s.preventDefault(),s.repeat)return;if(this.wake(),this.seat)this.stand();else{let r=this.seats.map(a=>[a.p.distanceTo(this.pos),a]).sort((a,o)=>a[0]-o[0])[0];r[0]<2.6&&this.sit(r[1])}}}),addEventListener("keyup",s=>{e[s.code]&&(this.keys[e[s.code]]=0)}),addEventListener("blur",()=>this.keys={}),t.addEventListener("pointerdown",s=>{this.wake(),t.setPointerCapture?.(s.pointerId);let r={id:s.pointerId,x:s.clientX,y:s.clientY,x0:s.clientX,y0:s.clientY,t:performance.now()};s.pointerType==="touch"&&s.clientX<innerWidth*.42&&!this.joy?this.joy={...r,dx:0,dy:0}:this.look=r}),t.addEventListener("pointermove",s=>{if(this.look?.id===s.pointerId){let r=.0032*(this.fov/50)*(s.pointerType==="touch"?1.5:1);this.goal||(this.yaw+=(s.clientX-this.look.x)*r,this.pitch=Pe(this.pitch+(s.clientY-this.look.y)*r,-1.35,1.35)),this.look.x=s.clientX,this.look.y=s.clientY,this.idle=0}this.joy?.id===s.pointerId&&(this.joy.dx=Pe((s.clientX-this.joy.x0)/60,-1,1),this.joy.dy=Pe((s.clientY-this.joy.y0)/60,-1,1),this.idle=0,this.seat&&Math.hypot(this.joy.dx,this.joy.dy)>.5&&this.stand())});let i=s=>{for(let r of["look","joy"])if(this[r]?.id===s.pointerId){let a=this[r];if(this[r]=null,s.type==="pointerup"&&Math.hypot(s.clientX-a.x0,s.clientY-a.y0)<7&&performance.now()-a.t<350){let o=this.pick(s.clientX,s.clientY);o&&this.sit(o)}}};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",s=>{s.preventDefault(),this.wake(),this.fov=Pe(this.fov+s.deltaY*.02,18,62)},{passive:!1})}stand(){let t=this.seat;if(!t)return;this.seat=null,this.goal=null;let e=t.t<0?-5.95:this.pos.x+(this.pos.x<0?1.15:-1.15);this.y=this.ground(e,this.pos.z,this.pos.y-.9);let i=this.solve(e,this.pos.z,this.y);this.slide={t:0,a:this.pos.clone(),b:I(i[0],0,i[1])}}setShot(t,e=0){let i=or[t];this.shot=t,this.st=e*i.d}update(t,e){let i=this.cam,s=i.aspect;if(this.mode==="tour"){let a=or[this.shot];this.st+=t,this.st>a.d&&(this.onCut(),this.shot=(this.shot+1)%or.length,this.st=0,a=or[this.shot]);let o=this.st/a.d,l=we(o,ee(0,1,o),.55);i.position.set(...a.p.map((h,f)=>we(h,a.q[f],l)));let c=I(...a.a.map((h,f)=>we(h,a.b[f],l)));i.position.y+=.003*Math.sin(e*.7),c.x+=.006*Math.sin(e*.43),c.y+=.005*Math.sin(e*.57),i.lookAt(c),i.fov=2*Math.atan(12/a.mm)*57.2958,s<1&&(i.fov=Math.min(74,i.fov*we(1,1.42,Pe((1-s)*2)))),this.focus=i.position.distanceTo(c),a.n==="window"&&(this.focus=2.6),a.n==="aisle"&&(this.focus=7),a.n==="mezzanine"&&(this.focus=11),this.dof=a.f,i.updateProjectionMatrix();return}if(this.idle+=t,this.idle>60&&!this.reduced)return this.onCut(),this.mode="tour",this.st=0,this.shot=(this.shot+1)%or.length,this.update(0,e);this.dof=Math.max(0,this.dof-t*.4);let r=s<1?64:50;if((this.fov>62||this.settle)&&(this.fov+=(r-this.fov)*Math.min(1,t*1.2),Math.abs(this.fov-r)<.5&&(this.settle=0)),this.goal){let a=this.goal;a.t+=t/a.dur;let o=ee(0,1,Pe(a.t)),l=ee(.35,1,Pe(a.t));this.pos.lerpVectors(a.p0,this.seat.p,o),this.pos.y+=Math.sin(o*Math.PI)*.22*Pe(a.p0.distanceTo(this.seat.p)/3),this.yaw=a.y0+a.dy*l,this.pitch=we(a.q0,a.q1,l),a.t>=1&&(this.goal=null),this.idle=0}else if(this.slide){let a=this.slide;a.t+=t/.9;let o=ee(0,1,Pe(a.t));this.pos.set(we(a.a.x,a.b.x,o),we(a.a.y,this.y+1.62,o),we(a.a.z,a.b.z,o)),a.t>=1&&(this.slide=null)}else if(!this.seat){let a=this.keys,o=this.joy,l=(a.f?1:0)-(a.b?1:0)-(o?o.dy:0),c=(a.r?1:0)-(a.l?1:0)+(o?o.dx:0),h=Math.max(1,Math.hypot(l,c)),f=(a.s?2.6:1.45)/h;(l||c)&&(this.idle=0);let u=(-Math.sin(this.yaw)*l+Math.cos(this.yaw)*c)*f,d=(-Math.cos(this.yaw)*l-Math.sin(this.yaw)*c)*f,p=1-Math.exp(-t*7);this.vel.x+=(u-this.vel.x)*p,this.vel.z+=(d-this.vel.z)*p;let _=Math.hypot(this.vel.x,this.vel.z);if(_>.01){let[m,g]=this.solve(this.pos.x+this.vel.x*t,this.pos.z+this.vel.z*t,this.y);this.pos.x=m,this.pos.z=g,this.y=this.ground(m,g,this.y),this.bob+=_*t}if(l||c||this.walked){this.walked=1;let m=this.y+1.62+(this.reduced?0:.014*Math.sin(this.bob*8.2)*Math.min(1,_));this.pos.y+=(m-this.pos.y)*(1-Math.exp(-t*8))}}i.position.copy(this.pos),!this.reduced&&(this.seat||!this.walked)&&(i.position.y+=.0025*Math.sin(e*1.3)),i.rotation.set(this.pitch,this.yaw,0,"YXZ"),Math.abs(i.fov-this.fov)>.01&&(i.fov=this.fov),i.updateProjectionMatrix()}};var Wi=new URLSearchParams(location.search),Wx=matchMedia("(pointer: coarse)").matches,Cp=matchMedia("(prefers-reduced-motion: reduce)").matches,Ai=Wi.has("q")?+Wi.get("q"):Wx?0:1,Ru=document.getElementById("veil"),Au=document.getElementById("hint"),lr=()=>new Promise(n=>setTimeout(n,0)),Pp=document.getElementById("c"),Ip="float hh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y); }";async function qx(){let n=new sc({canvas:Pp,antialias:!1,powerPreference:"high-performance",depth:!1,stencil:!1});n.info.autoReset=!1,n.setPixelRatio(1),n.outputColorSpace=Vs,n.debug.checkShaderErrors=Wi.has("debug");let t=fetch("data/gi.bin").then(Y=>{if(!Y.ok)throw new Error("light bake "+Y.status);return Y.arrayBuffer()}),e=await Bd(n,Ai>0?1024:512);await lr();let i=new di,s=new gn(45,1,.025,70);s.rotation.order="YXZ";let r=new Dn,a={glass:[]},o={};jd(r,a),await lr();let{chairs:l,times:c}=Sp(r,o);await lr();let h=Rp(),f=on.findIndex(Y=>Y.hero),u=(Y,ft)=>Qd(Y,ft,e),d={tex:"wood",r:[.24,.46],bump:.22,coat:.8,uv:1.25};u("mahog",{...d,a:[.055,.0155,.0068],b:[.31,.115,.046]}),u("mahogD",{...d,a:[.028,.0085,.0045],b:[.15,.052,.022]});let p={tex:"brass",metal:1,bump:.25,r:[.17,.6],uv:2.2};u("brass",{...p,a:[.3,.15,.045],b:[.9,.6,.25]}),u("lampB",{...p,uv:5,a:[.3,.15,.045],b:[.92,.62,.26]}),u("gilt",{...p,r:[.26,.62],a:[.34,.17,.045],b:[.95,.62,.22]}),u("silver",{...p,uv:4,r:[.13,.5],a:[.35,.32,.28],b:[.93,.9,.84]}),u("iron",{...p,metal:.6,r:[.42,.7],a:[.018,.017,.018],b:[.07,.065,.062]});let _={tex:"velvet",r:[.75,.95],bump:.55,uv:7,defs:["VELVETY"],spec:.025};u("velvet",{..._,a:[.0022,.024,.0125],b:[.0085,.08,.042],sheen:.26,sheenC:[.16,.62,.4]}),u("velvetR",{..._,a:[.032,.0025,.006],b:[.125,.013,.024],sheen:.24,sheenC:[.75,.2,.2],trans:.15}),u("curtain",{..._,uv:5,a:[.0022,.024,.0135],b:[.009,.078,.043],sheen:.3,sheenC:[.16,.6,.42],trans:.5,defs:["VELVETY","CURTAIN"]});for(let Y of["velvet","velvetR"])u(Y+"P",{..._,a:[.12,.062,.016],b:[.44,.25,.075],sheen:.22,sheenC:[.9,.6,.3],bump:.4});u("fringe",{..._,uv:[20,60],a:[.17,.085,.02],b:[.66,.39,.12],sheen:.3,sheenC:[1,.7,.3],bump:1,trans:.3}),u("fringeS",{..._,a:[.3,.17,.05],b:[.8,.5,.2],sheen:.3,sheenC:[1,.7,.3],trans:.6}),u("linen",{tex:"linen",r:[.72,.95],a:[.52,.455,.355],b:[.77,.705,.59],uv:3,bump:.55,sheen:.05,sheenC:[1,.92,.8],trans:.3}),u("wool",{..._,uv:9,a:[.6,.6,.6],b:[1,1,1],bump:1.4,sheen:.12,sheenC:[1,.7,.6]}),u("marble",{tex:"marble",r:[.22,.34],a:[.42,.385,.345],b:[.13,.1,.085],coat:.5,bump:.1}),u("plaster",{tex:"plaster",r:[.7,.9],a:[.115,.098,.078],b:[.185,.155,.118],uv:.6,bump:.5}),u("books",{tex:"leather",r:[.38,.68],a:[.55,.55,.55],b:[1.25,1.2,1.1],uv:4,bump:.6}),u("porc",{tex:"smooth",r:[.22,.3],a:[.76,.74,.7],b:[.84,.82,.78],coat:1,bump:0,trans:.35}),u("wax",{tex:"smooth",r:[.42,.5],a:[.8,.72,.56],b:[.88,.8,.64],trans:.8,bump:0,emis:.05}),u("seal",{tex:"smooth",r:[.25,.4],a:[.24,.012,.012],b:[.34,.02,.018],coat:.5}),u("ebony",{...d,a:[.008,.006,.005],b:[.022,.017,.014],uv:5}),u("biscuit",{tex:"plaster",r:[.8,.9],a:[.28,.13,.045],b:[.52,.29,.12],uv:14,bump:1.5}),u("sugar",{tex:"plaster",r:[.6,.9],a:[.8,.78,.74],b:[.95,.93,.9],uv:40,bump:1,trans:.4}),u("tea",{tex:"smooth",r:[.05,.08],a:[.1,.022,.004],b:[.13,.032,.006],coat:1,bump:0}),u("soot",{tex:"plaster",r:[.8,1],spec:.004,a:[.0025,.0022,.002],b:[.01,.0085,.0075],uv:2}),u("glassD",{tex:"smooth",r:[.06,.1],a:[.012,.016,.03],b:[.016,.02,.036],coat:1,bump:0}),u("paper",{tex:"paper",r:[.7,.85],map:_p(),uv:6,bump:.25,defs:["MAP"],trans:.4}),u("dial",{tex:"smooth",r:[.5,.6],map:xp(c),defs:["MAP"],coat:0,bump:0}),u("parquet",{tex:"wood",r:[.2,.4],map:Vd(),uv:.7,bump:.1,coat:1,defs:["MAP","FLOOR"]}),u("carpet",{tex:"carpet",r:[.9,1],map:Hd(),uv:[3.2,3.2],bump:.9,defs:["MAP","CARPET"],sheen:.1,sheenC:[.8,.35,.3],spec:.02}),u("vault",{tex:"plaster",r:[.28,.42],map:kd(),uv:[4,10],bump:.1,defs:["MAP","GILD"],coat:.35,emis:.045}),u("board",{tex:"wood",r:[.24,.4],uv:2.2,bump:.12,coat:.75,defs:["BOARD"]}),u("demo",{tex:"smooth",r:[.4,.55],map:h.tex,defs:["MAP"],bump:0,coat:.3}),u("bigclock",{tex:"smooth",r:[.3,.45],map:Yd(),defs:["MAP","GILD"],bump:0,coat:.6});let m=lu(!1),g=lu(!0);u("glassSun",{tex:"smooth",r:[.1,.2],map:m,defs:["MAP"],bump:.5,uv:4,coat:.8,emis:.3}),u("glassFan",{tex:"smooth",r:[.1,.2],map:m,defs:["MAP"],bump:.5,uv:4,coat:.8,emis:.3}),u("glassMoon",{tex:"smooth",r:[.1,.2],map:g,defs:["MAP"],bump:.5,uv:4,coat:.8,emis:.3});let y={...d,defs:["SOLID"],bump:.1,coat:.9},E={w:u("box",{...y,uv:6,r:[.24,.38],a:[.42,.225,.08],b:[.72,.465,.2]}),b:u("ebo",{...y,uv:6,r:[.2,.36],a:[.0085,.0055,.0042],b:[.034,.019,.013]})};u("cat",{..._,uv:16,a:[.1,.078,.06],b:[.26,.2,.15],bump:1.3,sheen:.22,sheenC:[.9,.6,.4]});let T=(Y,ft={})=>new Ke({glslVersion:An,uniforms:Ie,side:Nn,...Object.fromEntries(Object.entries(ft).filter(([Lt])=>Lt!=="lib")),vertexShader:"in vec3 color; out vec3 vP,vN,vC; out vec2 vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; vC=color; vU=uv; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`${ft.lib||""}${Ip} in vec3 vP,vN,vC; in vec2 vU; out vec4 o; ${ft.lib?"":"uniform float uTime;"} ${Y}`});ei.shade=T("void main(){ vec3 V=normalize(cameraPosition-vP); float nv=abs(dot(normalize(vN),V)); float w=.86+.14*nn(vU*vec2(260.,900.))*nn(vU*vec2(900.,260.)+3.); float fl=1.+.025*sin(uTime*1.7+floor(vP.x+vP.z*3.))*sin(uTime*.9+vP.z); vec3 c=mix(vec3(.98,.33,.065),vec3(1.,.60,.235),pow(nv,.8)); if(vC.z>2.) c=vec3(1.,.74,.42); o=vec4(c*vC.z*w*fl*1.75,1.); }"),ei.cove=T("void main(){ o=vec4(vec3(1.,.52,.19)*1.1,1.); }"),ei.ember=T("void main(){ float n=nn(vU*vec2(38.,30.)+vP.y*30.)*.6+nn(vU*110.+vP.yz*60.)*.4; float g=.62+.38*nn(vec2(uTime*.7,vP.z*7.))+.25*nn(vec2(uTime*2.3,vP.z*17.)); float d=clamp(dot(normalize(vN),vec3(0,-1,0))*.5+.62,0.,1.); float h=smoothstep(.50,.78,n+d*.22-.05)*g; o=vec4(vec3(.018,.014,.013)*(.5+n)+vec3(1.7,.23,.012)*h+vec3(1.1,.50,.05)*smoothstep(.8,1.,h),1.); }");let w=new Set(["shade","lampB","fringeS","glassS","parquet","carpet","cove","ember","gilt","vault","plaster","bigclock","demo"]),x=new Set(["vault","plaster","lampB"]),v=[],S=(Y,ft)=>(Y.frustumCulled=!1,Y.layers.enable(0),w.has(ft)?x.has(ft)&&Y.layers.enable(2):(Y.layers.enable(1),Y.layers.enable(2)),i.add(Y),v.push(Y),Y),N="glassS";for(let Y of r.parts.keys())if(Y!==N){if(!ei[Y])throw new Error("no material "+Y);for(let ft of["vault","plaster","parquet","mahogD"].includes(Y)?[r.build(Y)]:r.chunks(Y))ft.computeBoundingSphere(),S(new Ne(ft,ei[Y]),Y).frustumCulled=!0;Y==="parquet"&&(i.userData.floor=v.at(-1))}await lr();{let Y=Mp();for(let ft of Y.parts.keys()){let Lt=new es(Y.build(ft),ei[ft],l.length);l.forEach((ie,he)=>{Lt.setMatrixAt(he,ie);let de=.85+.3*yn(he*7.7,3);Lt.setColorAt(he,new be(de,de,de))}),S(Lt,ft)}}{let Y=new Ne(a.wallShadow,ei.plaster);Y.position.x=-.13,Y.layers.set(2),Y.frustumCulled=!1,i.add(Y)}let C=new Ne(bp(),ei.cat);C.position.set(5.45,.012,.62),C.rotation.y=-1.35,S(C,"cat");let O=su.map(Y=>{let ft=lc(Y[0])-.18,Lt=ft-Y[1],ie=new Qi,he=tp(Lt);ie.position.set(Y[0],ft,Y[2]);for(let de of he.parts.keys()){let pe=new Ne(he.build(de),ei[de]);pe.frustumCulled=!1,ie.add(pe)}return i.add(ie),ie}),F=new Zr(i,E,400,!1),U=new Zr(i,E,64,!0),G=new Zr(i,E,64,!0);for(let Y of[F,U,G])for(let ft in Y.m)Y.m[ft].layers.enable(1),Y.m[ft].layers.enable(2);let $=Y=>[...o[Y].list,...o[Y].cap].map(ft=>({t:ft.t,c:ft.c,m:new Qt().multiplyMatrices(o[Y].base,ft.m)})),K=on.map((Y,ft)=>Y.hero?[]:$(ft)),q=-1,nt=Y=>{q=Y,F.set(K.flatMap((ft,Lt)=>Lt===Y?[]:ft)),U.set(Y<0?[]:K[Y])},Q={value:li.filter(Y=>Y.type===1).map(Y=>new Xe(Y.p[0],Y.p[1]-.012,Y.p[2],.115))},ct=new Ke({glslVersion:An,uniforms:{...Ie,tF:{value:e.frost.g},tFn:{value:e.frost.n},uLamp:Q},transparent:!0,depthWrite:!1,side:Nn,blending:Zs,blendSrc:Es,blendDst:Ur,vertexShader:"out vec3 vP; out vec2 vU; void main(){ vP=position; vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${nr} in vec3 vP; in vec2 vU; out vec4 o; uniform sampler2D tF,tFn; uniform vec4 uLamp[${Q.value.length}];
    void main(){ vec3 V=normalize(cameraPosition-vP); vec2 p=vU; vec4 f=texture(tF,vP.zy*.62), f2=texture(tF,vP.zy*1.9+.3);
      // frost creeps in from every glazing bar, deepest in the lower corners
      float dx=min(min(abs(p.x-.42),abs(p.x+.42)),${(Fe.w/2).toFixed(2)}-abs(p.x)); float dy=min(min(p.y-${Fe.sill.toFixed(2)},abs(p.y-2.05)),abs(p.y-3.55)); float r=p.y>${Fe.spring.toFixed(1)}?${(Fe.w/2).toFixed(2)}-length(vec2(p.x,p.y-${Fe.spring.toFixed(1)})):9.; float below=min(p.y<2.05?p.y-${Fe.sill.toFixed(2)}:p.y<3.55?p.y-2.05:p.y-3.55,1.); float e=min(min(dx,r),dy); float crn=exp(-dx*7.)*exp(-below*6.); float patchy=smoothstep(.40,.66,f.a); float reach=.018+.085*patchy+.055*exp(-below*7.)+.17*crn+.10*exp(-max(p.y-${Fe.sill.toFixed(2)},0.)*3.)*f.g; float k=smoothstep(reach,reach*.08,e+(f.r-.4)*.035); float fr=clamp(k*(.10+f.r*1.25+f2.r*.45*k),0.,1.); fr*=.86;
      vec3 N=vec3(1.,0.,0.); if(V.x<0.) N=-N; float w=sin(vP.y*5.+sin(vP.z*3.)*1.3)*.0035; vec3 n=normalize(N+vec3(0.,w,sin(vP.z*4.+vP.y*2.)*.003)); float nv=max(dot(n,V),0.); vec3 R=reflect(-V,n); float F=.045+.955*pow(1.-nv,5.);
      vec3 c=env(vP,R,.012)*1.0; for(int i=0;i<${Q.value.length};i++){ vec3 q=uLamp[i].xyz-vP; float b=dot(q,R); if(b>0.){ float h=length(q-R*b); c+=vec3(1.,.55,.21)*(1.4*smoothstep(.125,.095,h)+.10*exp(-h*9.)); } } c*=F*1.55;
      vec3 irr,mean; gi(vP+vec3(.3,0,0),N,irr,mean); vec3 fn=normalize(N+vec3(0.,(texture(tFn,vP.zy*1.9+.3).xy*2.-1.)*1.2)); float back=pow(max(dot(-V,uMoonDir),0.),6.); vec3 fc=vec3(.62,.76,.90)*(irr*.9+uMoonCol*(.075+.9*back)*(.6+.6*f2.r)+vec3(.010,.022,.032)); fc+=vec3(.9,.95,1.)*pow(max(dot(fn,normalize(V+uMoonDir)),0.),24.)*uMoonCol*.25*f2.r; o=vec4(c*(1.-fr)+fc*fr, fr*.93); }`}),xt=new Dn;a.glass.forEach(Y=>xt.add("p",Y));let It=new Ne(xt.build("p"),ct);It.frustumCulled=!1,It.renderOrder=10,i.add(It);let Zt=new Ne(r.build(N),T("uniform float uDummy; void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N; float nv=dot(N,V), F=.05+.95*pow(1.-nv,5.); vec3 R=reflect(-V,N); vec3 c=env(vP,R,.02)*F*1.6; vec3 irr,mean; gi(vP,N,irr,mean); c+=(irr+.02)*pow(1.-nv,2.6)*.35; vec2 cu=clamp(floor(vP.xz-vec2(-7.,-22.)),vec2(0),vec2(13.,39.)); vec4 ids=texelFetch(uCell,ivec2(int(cu.x)*3,int(cu.y)),0); for(int j=0;j<4;j++){ if(ids[j]<-.5) break; vec4 P=texelFetch(uLight,ivec2(int(ids[j]),0),0),C=texelFetch(uLight,ivec2(int(ids[j]),1),0); vec3 l=P.xyz-vP; float d2=dot(l,l); l/=sqrt(d2); c+=C.rgb/(d2+.01)*pow(max(dot(N,normalize(l+V)),0.),420.)*3.; } c+=uMoonCol*pow(max(dot(N,normalize(uMoonDir+V)),0.),500.)*3.*moonShadow(vP,N,0.); o=vec4(min(c,vec3(8.)),.02+.30*pow(1.-nv,3.)); }",{lib:nr,transparent:!0,depthWrite:!1,blending:Zs,blendSrc:Es,blendDst:Ur}));Zt.frustumCulled=!1,Zt.renderOrder=11,i.add(Zt);let rt=(Y,ft,Lt,ie,he)=>new Ke({glslVersion:An,uniforms:{uTime:Ie.uTime,uSeed:{value:0},uK:{value:1}},transparent:!0,depthWrite:!1,blending:ie,side:Nn,vertexShader:he||`out vec2 u; void main(){ u=uv; vec3 c=modelMatrix[3].xyz; vec3 r=normalize(cross(vec3(0,1,0),cameraPosition-c)); vec3 p=c+r*position.x*${Y.toFixed(4)}+vec3(0,1,0)*(position.y+.5)*${ft.toFixed(4)}; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`${Ip} in vec2 u; out vec4 o; uniform float uTime,uSeed,uK; ${Lt}`}),Et=[],Ft=(Y,ft,Lt,ie,he)=>{let de=rt(.05*ie,.075*ie,"void main(){ vec2 p=vec2((u.x-.5)*2.,u.y); float t=uTime*1.3+uSeed*17.; float sw=(nn(vec2(t*1.1,uSeed))-.5)*.9*p.y*p.y+(nn(vec2(t*3.7,p.y*2.-t))-.5)*.16*p.y; p.x+=sw; float H=.74+.10*(nn(vec2(t*2.1,4.))-.5); float y=p.y/H; float w=.34*sqrt(max(y+.03,0.))*pow(max(1.-y,0.),.62)*1.55; float d=abs(p.x)/max(w,.001); float b=smoothstep(1.,.35,d)*step(y,1.); float core=smoothstep(.9,.0,d)*smoothstep(1.,.35,y); vec3 c=mix(vec3(1.,.34,.05),vec3(1.,.76,.34),core)*b*(1.6+3.6*core); c*=mix(.25,1.,smoothstep(.0,.30,y)); c+=vec3(.05,.13,.55)*b*smoothstep(.22,.0,y)*.8; c+=vec3(1.,.42,.12)*exp(-dot(vec2(p.x*1.6,(p.y-.36)*1.9),vec2(p.x*1.6,(p.y-.36)*1.9))*5.)*.05*smoothstep(0.,.2,1.-max(abs(u.x-.5)*2.,abs(u.y-.5)*2.)); o=vec4(c*uK,1.); }",zi);de.uniforms.uSeed.value=Et.length*1.37;let pe=new Ne(new Kn(1,1),de);pe.position.set(Y,ft,Lt),pe.renderOrder=12,pe.frustumCulled=!1,i.add(pe),Et.push(pe)};Ft(Cs[0]+.001,Cs[1]-.031,Cs[2],1);for(let Y of[-1,1])Ft(6.7,1.8+Y*.03,Y*-.85,.9);{let Y=on.findIndex(de=>de.story==="envelope"),ft=on[Y],Lt=Math.sign(ft.lamp[0]),ie=Math.sign(ft.lamp[1]),he=I(Lt*.58,jn.h+.147,-ie*.35).applyMatrix4(L(ft.x,0,ft.z,0,ft.rot));Ft(he.x,he.y,he.z,1)}for(let Y=0;Y<5;Y++){let ft=rt(.34-.03*Y,.3+.05*(Y%3),"void main(){ vec2 p=u; float t=uTime*.55+uSeed*9.; float n=nn(vec2(p.x*5.+uSeed*7.,p.y*3.5-t*2.4))*.6+nn(vec2(p.x*11.,p.y*8.-t*4.6))*.4; float m=n*1.15-p.y*.95-pow(abs(p.x-.5)*2.,2.2)*.8-.02; float a=smoothstep(.02,.30,m)*smoothstep(0.,.10,p.y); o=vec4(mix(vec3(1.3,.17,.008),vec3(1.7,.62,.09),smoothstep(.12,.5,m))*a*.62,1.); }",zi);ft.uniforms.uSeed.value=Y*3.3;let Lt=new Ne(new Kn(1,1),ft);Lt.position.set(6.78+.03*(Y%2),.22,(Y-2)*.15),Lt.renderOrder=9,Lt.frustumCulled=!1,i.add(Lt)}let kt=(Y,ft,Lt,ie)=>{let he=rt(.11,.3,"void main(){ vec2 p=u; float t=uTime*.16+uSeed; float bend=(nn(vec2(p.y*2.3-t*2.2,uSeed))-.5)*.62*p.y+(nn(vec2(p.y*5.-t*4.1,uSeed+4.))-.5)*.20*p.y; float x=p.x-.5+bend; float w=.045+.19*p.y; float a=exp(-pow(x/w,2.))*.55+.6*exp(-pow((x-.10*sin(p.y*8.-t*7.))/(w*.42),2.)); a*=smoothstep(0.,.10,p.y)*pow(1.-p.y,1.5)*(.35+.9*nn(vec2(x*9.+uSeed,p.y*5.-t*6.))); a*=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x); o=vec4(vec3(.36,.31,.27)*a*uK,1.); }",zi);he.uniforms.uSeed.value=Y*3.1+Lt,he.uniforms.uK.value=ie;let de=new Ne(new Kn(1,1),he);de.position.set(Y,ft,Lt),de.renderOrder=13,de.frustumCulled=!1,i.add(de)};kt(Mn.x-.42,jn.h+.055,Mn.z+.3,.55),kt(on.at(-1).x-.6,Tt()+jn.h+.055,on.at(-1).z-.19,.4);function Tt(){return on.at(-1).y}{let Y=Ai>0?2600:900,ft=nn(66),Lt=new Float32Array(Y*3),ie=new Float32Array(Y);for(let pe=0;pe<Y;pe++)Lt.set(pe%3?[-7+14*ft(),.2+4.6*ft(),-21+38*ft()]:[Mn.x+(ft()-.5)*3.2,.4+ft()*1.6,Mn.z+(ft()-.5)*3.2],pe*3),ie[pe]=ft();let he=new an;he.setAttribute("position",new Ce(Lt,3)),he.setAttribute("sd",new Ce(ie,1));let de=new Ws(he,new Ke({glslVersion:An,uniforms:{...Ie,uPx:{value:.001}},transparent:!0,depthWrite:!1,blending:zi,vertexShader:`${nr} in float sd; uniform float uPx; out vec3 c; void main(){ vec3 p=position; float t=uTime*.06; p+=vec3(sin(t*2.1+sd*60.)*.22+sin(t*5.+sd*31.)*.05,sin(t*1.3+sd*90.)*.18,cos(t*1.7+sd*47.)*.22); vec4 q=viewMatrix*vec4(p,1.); vec3 irr,mean; gi(p,vec3(0,1,0),irr,mean); vec3 L=mean*.5; vec2 cu=clamp(floor(p.xz-vec2(-7.,-22.)),vec2(0),vec2(13.,39.)); vec4 ids=texelFetch(uCell,ivec2(int(cu.x)*3,int(cu.y)),0); for(int j=0;j<4;j++){ if(ids[j]<-.5) break; vec4 P=texelFetch(uLight,ivec2(int(ids[j]),0),0),C=texelFetch(uLight,ivec2(int(ids[j]),1),0); vec3 l=P.xyz-p; float d2=dot(l,l); L+=C.rgb/(d2+.05)*(C.w>9.5?lobe(l.y/sqrt(d2)):1.)*.5; } L+=uMoonCol*moonShadow(p,vec3(0),0.)*1.2; float s=(.0009+.0016*fract(sd*13.7))/max(-q.z,.1)/uPx; float a=min(1.,s*s); c=L*a*.16*(.35+.65*pow(.5+.5*sin(uTime*(.5+sd)+sd*80.),3.))*smoothstep(.35,1.1,-q.z); gl_PointSize=clamp(s*2.,1.5,5.); gl_Position=projectionMatrix*q; }`,fragmentShader:"in vec3 c; out vec4 o; void main(){ float r=length(gl_PointCoord-.5)*2.; o=vec4(c*exp(-r*r*3.),1.); }"}));de.frustumCulled=!1,de.renderOrder=14,i.add(de),i.userData.dust=de}let Wt=(Y,ft,Lt,ie)=>{let he=new Dn;he.add("h",Dt(Y,ft,Lt,Y*.3),L(0,ft*.5-ft*.12,0)),he.add("h",Je(Y*1.3,10,6),L(0,0,0,0,0,0,[1,1,.4]));let de=new Ne(he.build("h"),ei[ie]);return de.frustumCulled=!1,i.add(de),de},Ue=[Wt(.05,.62,.02,"gilt"),Wt(.035,.98,.02,"gilt")];Ue.forEach((Y,ft)=>Y.position.set(0,7.35,me.z0+.15+ft*.012));let Kt=L(-.47,jn.h,0,0,Math.PI/2),ce=[-1,1].map(Y=>[Wt(.003,.024,6e-4,"ebony"),Wt(.0021,.036,6e-4,"ebony"),Wt(7e-4,.037,4e-4,"seal"),Y]);await lr();let re=wp(Ai);await lr(),Ie.uV0&&Jd(await t);let ot=new Pc(n,Ai),pt=new Ic(s,Pp,Cp),mt=new Cc(o[f].base,(Y,ft)=>h.draw(Y,ft));h.draw(mt.c,null),nt(-1),G.set(mt.matrices());let Nt=(Y,ft)=>{let Lt=new ri(Y,ft,Jn);return Lt.minFilter=Lt.magFilter=qe,new cn(Y,ft,{depthTexture:Lt})},St=Nt(as*er,as*er),ne=Nt(2048,2048),Vt=Nt(2048,2048);Ie.uAtlas.value=Ie.uMoonMap.value=Ie.uMoonHero.value=null;let _e=new Ke({side:Nn,vertexShader:`void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 gl_Position=projectionMatrix*modelViewMatrix*p; }`,fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),xe=Y=>{let ft=new gn(uu,1,pc,fu),Lt=li[Y].p;return ft.position.set(...Lt),ft.up.set(0,0,-1),ft.lookAt(Lt[0],Lt[1]-1,Lt[2]),ft.layers.set(1),ft},ye=(Y,ft,Lt)=>{i.overrideMaterial=_e,n.setRenderTarget(ft),Lt&&(ft.viewport.set(...Lt),ft.scissor.set(...Lt),ft.scissorTest=!0,n.setRenderTarget(ft));let ie=n.autoClear;n.autoClear=!0,n.render(i,Y),n.autoClear=ie,i.overrideMaterial=null,n.setRenderTarget(null)},P=Y=>ye(xe(Y),St,[Y%as*er,(Y/as|0)*er,er,er]),Ut=(Y,ft,Lt,ie,he,de)=>{let pe=new pi(-ie,ie,ie,-ie,0,de);return pe.position.set(Y+wi[0]*he,ft+wi[1]*he,Lt+wi[2]*he),pe.lookAt(Y,ft,Lt),pe.layers.set(2),pe.updateMatrixWorld(),pe},Ct=Ut(-2,2.5,-2,21,25,50),At=Ut(Mn.x,.85,Mn.z,1.3,9,14);for(let[Y,ft]of[[Ct,"uMoonM"],[At,"uMoonHM"]])Y.updateProjectionMatrix(),Ie[ft].value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse);let st=[...Et,It,Zt,i.userData.dust],Gt=Y=>{st.forEach(ft=>ft.visible=!1),Y(),st.forEach(ft=>ft.visible=!0)},zt=()=>Gt(()=>{P(f),ye(At,Vt)});Gt(()=>{on.forEach((Y,ft)=>P(ft)),ye(Ct,ne),ye(At,Vt)}),Ie.uAtlas.value=St.depthTexture,Ie.uMoonMap.value=ne.depthTexture,Ie.uMoonHero.value=Vt.depthTexture;let Ot=new cn(4,4,{type:dn,generateMipmaps:!0,minFilter:mi}),R=new gn;R.matrixAutoUpdate=R.matrixWorldAutoUpdate=!1;let M=new Qt().makeScale(1,-1,1),W=0,lt=0,et=Wi.has("s")?+Wi.get("s"):Math.min(devicePixelRatio,Ai>0?1.5:1.25),_t=et,yt=()=>{W=Math.max(2,Math.round(innerWidth*et)),lt=Math.max(2,Math.round(innerHeight*et)),n.setSize(W,lt,!1),ot.resize(W,lt,Ai>0?4:2),Ot.setSize(W>>1,lt>>1),Ie.uRes.value.set(W,lt),s.aspect=W/lt,s.updateProjectionMatrix()};addEventListener("resize",yt),yt();let it=ss.flatMap(Y=>[[-1.15,.6],[1.15,.6],[-1.15,5.8],[1.15,5.8]].map(([ft,Lt])=>I(-7.45,Lt,Y+ft))),j=I(0,0,0),vt=()=>{let Y=9,ft=-9,Lt=9,ie=-9,he=!1;for(let Oe=0;Oe<it.length;Oe+=4){let Xn=0,en=[];for(let Z=0;Z<4;Z++)j.copy(it[Oe+Z]).applyMatrix4(s.matrixWorldInverse),j.z>-.03&&Xn++,j.applyMatrix4(s.projectionMatrix),en.push([j.x,j.y]);if(Xn===4)continue;if(Xn){Y=Lt=-1,ft=ie=1,he=!0;continue}let Un=Math.min(...en.map(Z=>Z[0])),Xi=Math.max(...en.map(Z=>Z[0])),b=Math.min(...en.map(Z=>Z[1])),B=Math.max(...en.map(Z=>Z[1]));Xi<-1||Un>1||B<-1||b>1||(he=!0,Y=Math.min(Y,Un),ft=Math.max(ft,Xi),Lt=Math.min(Lt,b),ie=Math.max(ie,B))}if(!he)return null;let de=Math.floor((Pe(Y,-1,1)*.5+.5)*W),pe=Math.ceil((Pe(ft,-1,1)*.5+.5)*W),He=Math.floor((Pe(Lt,-1,1)*.5+.5)*lt),tn=Math.ceil((Pe(ie,-1,1)*.5+.5)*lt);return pe>de&&tn>He?[de,He,pe-de,tn-He]:null},Pt=new be(.006,.012,.024);n.setClearColor(Pt,1),n.autoClear=!1;let D=Y=>{let ft=new js(256,{type:dn,generateMipmaps:!0,minFilter:mi}),Lt=new Ss(.06,60,ft);return Lt.position.copy(Y),[Lt,ft]};Ie.uMoonCol.value.set(.64,.82,1.06).multiplyScalar(.62);let tt=[[],[]].map(()=>[D(Ie.uEnvAP.value),D(Ie.uEnvHP.value)]);n.setClearColor(new be(.014,.03,.052),1),n.autoClear=!0,Wi.has("fast")||Gt(()=>{for(let Y=0;Y<2;Y++){let[ft,Lt]=tt[Y];ft[0].update(n,i),Lt[0].update(n,i),Ie.uEnvA.value=ft[1].texture,Ie.uEnvH.value=Lt[1].texture,Ie.uEnvOn.value=1}}),tt[0].forEach(Y=>Y[1].dispose()),n.autoClear=!1,n.setClearColor(Pt,1);let ht=Wi.has("t")?+Wi.get("t"):0,gt=0,wt=0,bt=38,H=0,dt=new In,te=new Qt,Ht=new Qt,J=(Y,ft)=>{let Lt=(ie,he)=>yn(Y*ie+ft*13.1,ft*7.7+he)-.5;return 1+.16*Lt(1.3,0)+.2*Lt(4.7,3)+.1*Lt(11,6)-.22*Math.max(0,Lt(.6,9)-.22)*2};function ae(Y){ht+=Y,Ie.uTime.value=ht;let ft=Cp?.25:1;li.forEach((He,tn)=>{if(He.type===2){let Oe=J(ht,tn);He.r>5?hu(tn,.78+.3*Oe,.03*(Oe-1),.05*(Oe-1),.06*Math.sin(ht*2.3)*ft):hu(tn,Oe,.004*(Oe-1),.006*(Oe-1),.003*Math.sin(ht*3.1))}});let Lt=.8+.2*Math.sin(ht*.031+.9)*Math.sin(ht*.017+1.3)+.08*Math.sin(ht*.07);re.un.uCloud.value=Lt,Ie.uMoonCol.value.set(.64,.82,1.06).multiplyScalar(.7*Lt),re.un.uTime.value=ht,O.forEach((He,tn)=>{He.rotation.x=.004*ft*Math.sin(ht*(.61+tn*.05)+tn*2),He.rotation.z=.0032*ft*Math.sin(ht*(.53+tn*.04)+tn)}),C.scale.set(1,1+.018*Math.sin(ht*1.15)+.006*Math.sin(ht*2.3+1),1+.006*Math.sin(ht*1.15)),bt-=Y,bt<0&&(bt=175,re.un.uTrain.value=-420),re.un.uTrain.value>-9e3&&(re.un.uTrain.value+=Y*17,re.un.uTrain.value>700&&(re.un.uTrain.value=-9999)),mt.update(Y)&&(G.set(mt.matrices()),(gt%2===0||!mt.anims.length)&&zt());let ie=52+Math.min(7.4,ht/60);Ue[1].rotation.z=-ie/60*6.28318,Ue[0].rotation.z=-(11+ie/60)/12*6.28318;let he=mt.c.turn()==="w";mt.tw=(mt.tw||0)+(he?Y:0),mt.tb=(mt.tb||0)+(he?0:Y),ce.forEach(([He,tn,Oe,Xn])=>{let en=Xn>0,Un=(en?mt.tw:mt.tb)+(en?2520:2100),Xi=Math.floor(Un)+ee(0,.18,Un%1);Ht.multiplyMatrices(o[f].base,Kt).multiply(L(Xn*.052,.078,.0292)),[[He,(11+Un/3600)/12],[tn,Un/3600],[Oe,Xi/60]].forEach(([b,B],Z)=>{b.matrixAutoUpdate=!1,b.matrix.copy(Ht).multiply(L(0,0,6e-4*Z,0,0,-B*6.28318)),b.matrixWorldNeedsUpdate=!0})}),pt.update(Y,ht),ot.un.uMix.value=Math.max(0,ot.un.uMix.value-Y/1.6);let de=-1,pe=2.3;on.forEach((He,tn)=>{if(He.hero)return;let Oe=Math.hypot(s.position.x-He.x,s.position.y-He.y-.9,s.position.z-He.z);Oe<pe-(tn===q?.3:0)&&(pe=Oe,de=tn)}),de!==q&&nt(de)}function Me(){gt++,n.info.reset(),s.updateMatrixWorld(),Ie.uFr.value=gt%64;let Y=(Oe,Xn)=>{let en=1,Un=0;for(;Oe;)en/=Xn,Un+=en*(Oe%Xn),Oe=Oe/Xn|0;return Un-.5},ft=(s.userData.P0||=new Qt).copy(s.projectionMatrix),Lt=Y(gt%8+1,2)*2/W,ie=Y(gt%8+1,3)*2/lt,he=Oe=>{Oe.projectionMatrix.elements[8]+=Lt,Oe.projectionMatrix.elements[9]+=ie,Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert()};he(s);let de=2*Math.tan(s.fov*.00872665)/lt;if(re.un.uPx.value=de,i.userData.dust.material.uniforms.uPx.value=de,(gt%(Ai>0?2:4)===1||gt<3)&&re.renderSky(n),Ai>0&&H<1){R.projectionMatrix.copy(ft),R.projectionMatrixInverse.copy(s.projectionMatrixInverse),R.matrixWorld.multiplyMatrices(M,s.matrixWorld),R.matrixWorldInverse.multiplyMatrices(s.matrixWorldInverse,M),Ie.uClipY.value=-.7,Ie.uReflOn.value=0,Ie.uSoft.value=3,i.userData.floor.visible=It.visible=!1;let Oe=[U,G,F].flatMap(en=>Object.values(en.m)).concat([i.userData.dust,Zt],v.filter(en=>/P$|^(carpet|lampB|books|porc|paper|fringe|fringeS)$/.test(en.material.name)));Oe.forEach(en=>en.visible=!1);let Xn=Ie.uRefl.value;Ie.uRefl.value=null,ei.parquet.uniforms.uRefl.value=null,n.setClearColor(new be(.02,.04,.066),1),n.setRenderTarget(Ot),n.clear(),n.render(i,R),n.setClearColor(Pt,1),Oe.forEach(en=>en.visible=!0),i.userData.floor.visible=It.visible=!0,Ie.uClipY.value=-1e3,Ie.uRefl.value=Ot.texture,ei.parquet.uniforms.uRefl.value=Ot.texture,Ie.uReflOn.value=1}Ie.uSoft.value=Ai>1?24:Ai>0&&H<2?12:7;let pe=ot.main;n.setRenderTarget(pe),pe.scissorTest=!1,n.setRenderTarget(pe),n.clear();let He=re.cam,tn=vt();He.position.copy(s.position),He.quaternion.copy(s.quaternion),He.fov=s.fov,He.aspect=s.aspect,He.updateProjectionMatrix(),he(He),tn&&(pe.scissor.set(...tn),pe.scissorTest=!0,n.setRenderTarget(pe),n.render(re.scene,He),pe.scissorTest=!1,n.setRenderTarget(pe),n.clearDepth()),n.render(i,s),s.projectionMatrix.copy(s.userData.P0),ot.un.uT.value=ht%100,ot.un.uDof.value=pt.dof*(s.fov<60?1:.6),ot.un.uFocus.value=pt.focus,ot.run(s)}pt.onCut=()=>ot.freeze(),pt.onWake=()=>{Au.classList.remove("on")};let Ge={rig:pt,cam:s,scene:i,post:ot,U:Ie,out:re,game:mt,SHOTS:or,step:ae,draw:Me,r:n,get lean(){return H},mats:ei,resize:yt,setScale(Y){et=Y,yt()},get T(){return ht},manual:Wi.has("manual"),async look(Y,ft,Lt=45,ie=0,he=1){pt.mode="free",pt.settle=0,pt.pos.set(...Y);let de=I(...ft).sub(pt.pos).normalize();pt.yaw=Math.atan2(-de.x,-de.z),pt.pitch=Math.asin(de.y),pt.fov=Lt,pt.idle=-1e6,ae(1e-4),pt.dof=ie,pt.focus=he,ot.fresh=!0;for(let pe=0;pe<(Ge.N||5);pe++)Me()}};window.__mt=Ge,ae(.016),Me(),await lr();let ls=performance.now(),un=0,qi=0,Ri=0,Yt=[];Ge.stats=Yt;let hi=Y=>{if(Ge.manual)return;let ft=Y-ls;if(ls=Y,!document.hidden&&(ae(Math.min(.1,ft/1e3)),Me(),ft<500&&(un+=ft,qi++),qi>=45)){let Lt=un/qi;if(Yt.push(Lt),Yt.length>40&&Yt.shift(),un=qi=0,Ri--<=0&&!Wi.has("s")){let ie=Ai>0?19.5:36;Lt>ie&&et>.5?(et=Math.max(.5,et*Pe(Math.sqrt(ie/Lt)*.97,.7,.95)),yt(),Ri=1):Lt>ie&&H<2?(H++,Ie.uReflOn.value=0,Ri=2):Lt<ie*.62&&et<_t&&(et=Math.min(_t,et*1.1),yt(),Ri=6)}}requestAnimationFrame(hi)};requestAnimationFrame(Y=>{ls=Y,hi(Y)}),Ru.classList.add("off"),setTimeout(()=>Au.classList.add("on"),3200),setTimeout(()=>Au.classList.remove("on"),11500),document.documentElement.dataset.ready="1"}qx().catch(n=>{console.error(n),Ru.querySelector("p").textContent="This hall needs WebGL 2 to light its lamps.",Ru.classList.add("err")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/

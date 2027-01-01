const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./EffectComposer-B-hGOjk1.js","./CopyShader-CHGAmNbz.js","./Pass-DSCynt13.js","./RenderPass-BERaxqXA.js","./UnrealBloomPass-CNmVD6ZU.js","./OutputPass-D4ey_Y3a.js"])))=>i.map(i=>d[i]);
var o=Object.create,s=Object.defineProperty,l=Object.getOwnPropertyDescriptor,or=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),t=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)s(n,r,{get:e[r],enumerable:!0});return t&1||s(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},c=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of or(t))!a.call(e,i)&&i!==n&&(r=l(t,i),s(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},n=(e,t,n)=>(n=e==null?{}:o(i(e)),c(t||!e||!e.__esModule||!a.call(e,`default`)?s(n,`default`,{value:e,enumerable:!0}):n,e)),u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,N=1022,ee=1023,P=1026,te=1027,F=1028,ne=1029,re=1030,ie=1031,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,I=35841,L=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,et=37816,tt=37817,nt=37818,rt=37819,it=37820,at=37821,ot=36492,st=36494,R=36495,ct=36283,lt=36284,ut=36285,z=36286,dt=2300,B=2301,V=2302,ft=2303,pt=2400,mt=2401,ht=2402,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=2e3;function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,H(...e))}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new K,hn=new pn,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new q,_n=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=Tt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new K,tr=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=ee,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=ln(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new K,lr=new sr,ur=new K(0,0,0),dr=new K(1,1,1),fr=new K,pr=new K,mr=new K,hr=new sr,gr=new pn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new K,xr=new pn,Sr=new sr,Cr=new K,wr=new K,Tr=new K,Er=new pn,ei=new K(1,0,0),ti=new K(0,1,0),ni=new K(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new _r,r=new pn,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new q}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new K(0,1,0);var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=pi[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return J.workingToColorSpace(_i.copy(this),e),Math.round(W(_i.r*255,0,255))*65536+Math.round(W(_i.g*255,0,255))*256+Math.round(W(_i.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=_t){J.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi),mi.s===0&&(mi.h=hi.h),hi.s===0&&(hi.h=mi.h);let n=un(mi.h,hi.h,t),r=un(mi.s,hi.s,t),i=un(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new Y;Y.NAMES=pi;var vi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Y(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new K,xi=new K,Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new K,ea=new K,ta=new K,na=new K,ra=new nr,ia=new nr,aa=new nr,oa=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new K,new K,new K,new K,new K,new K,new K,new K],la=new K,ua=new sa,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=new K,va=new K,ya=new K,ba=new K,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new K,wa=new G,Ta=0,Ea=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},eo=class extends Ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},no=class extends Ea{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new sa,io=new K,ao=new K,oo=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new sr,lo=new li,uo=new K,fo=new sa,po=new sa,mo=new K,ho=new K,go=new K,_o=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new no(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ea(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=new K,yo=new K,bo=new q,xo=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(yo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bo.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},So=0,Co=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wo=new K,To=new K,Eo=new K,es=new K,ts=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){To.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(To);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=es.dot(this.direction),s=-es.dot(Eo),c=es.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(To).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let n=wo.dot(this.direction),r=wo.dot(wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,F=T-ee*D,ne=E-P*D,re=O-ee*A,ie=k-P*A,ae=j-ee*N,oe=M-P*N,se=ae*ie-oe*re,ce=F*oe-ne*ae,le=re*ne-ie*F;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let I=te*(se*D+ce*A+le*N);return(ue>0?I<0:I>0)?null:this.at(I/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=new sr,is=new ts,as=new oo,os=new K,ss=new K,cs=new K,ls=new K,us=new K,ds=new K,fs=new K,ps=new G,ms=new G,hs=new G,gs=new nr,_s=new nr,vs=new K,ys=new K,bs=class extends li{constructor(e=new _o,t=new ns){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_s.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gs.fromBufferAttribute(a[e],t),o?_s.addScaledVector(gs,r):_s.addScaledVector(gs.sub(n),r))}n.add(_s)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),is.copy(e.ray).recast(e.near),as.containsPoint(is.origin)===!1&&(is.intersectSphere(as,os)===null||is.origin.distanceToSquared(os)>(e.far-e.near)**2)||(rs.copy(i).invert(),is.copy(e.ray).applyMatrix4(rs),(n.boundingBox===null||is.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ss),e.getVertexAttribute(`position`,c,cs),e.getVertexAttribute(`position`,l,ls);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ys.copy(s),ys.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ys);return c<n.near||c>n.far?null:{distance:c,point:ys.clone(),object:e}}(e,t,n,r,ss,cs,ls,vs);if(u){let t=new K;oa.getBarycoord(vs,ss,cs,ls,t),i&&(e.getVertexAttribute(`uv`,s,ps),e.getVertexAttribute(`uv`,c,ms),e.getVertexAttribute(`uv`,l,hs),u.uv=new G().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ps),e.getVertexAttribute(`uv1`,c,ms),e.getVertexAttribute(`uv1`,l,hs),u.uv1=new G().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),o&&(e.getVertexAttribute(`normal`,s,us),e.getVertexAttribute(`normal`,c,ds),e.getVertexAttribute(`normal`,l,fs),u.normal=new K().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};oa.getNormal(ss,cs,ls,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends Ea{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new sr,Ts=new sr,Es=[],ec=new sa,tc=new sr,nc=new bs,rc=new oo,ic=class extends bs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,F,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ac=new oo,oc=new G(.5,.5),sc=new K,cc=class{constructor(e=new xo,t=new xo,n=new xo,r=new xo,i=new xo,a=new xo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new sr,uc=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends Co{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new K,pc=new K,mc=new sr,hc=new ts,gc=new oo,_c=new K,vc=new K,yc=class extends li{constructor(e=new _o,t=new dc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fc.fromBufferAttribute(t,e-1),pc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fc.distanceTo(pc);e.setAttribute(`lineDistance`,new no(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),gc.radius+=i,e.ray.intersectsSphere(gc)===!1)return;mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bc(this,e,hc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bc(this,e,hc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bc(this,e,hc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bc(this,e,hc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fc.fromBufferAttribute(s,i),pc.fromBufferAttribute(s,a),n.distanceSqToSegment(fc,pc,_c,vc)>r)return;_c.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:vc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xc=new K,Sc=new K,Cc=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new no(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wc=class extends Co{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tc=new sr,Ec=new ts,el=new oo,tl=new K,nl=class extends li{constructor(e=new _o,t=new wc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=i,e.ray.intersectsSphere(el)===!1)return;Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tl.fromBufferAttribute(l,n),rl(tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tl.fromBufferAttribute(l,a),rl(tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rl(e,t,n,r,i,a,o){let s=Ec.distanceSqToPoint(e);if(s<n){let n=new K;Ec.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var il=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class extends tr{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=P,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends ol{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=P){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cl=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ll=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ul=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class e extends ul{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fl=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new no(i,3)),this.setAttribute(`normal`,new no(i.slice(),3)),this.setAttribute(`uv`,new no(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new sr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ml=class extends pl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends ml{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _l=new K,vl=new K,yl=new gl,bl=new gl,xl=new gl,Sl=class extends pl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vl.subVectors(n[0],n[1]).add(n[0]),s=vl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_l.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_l),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yl.calc(o),bl.calc(o),xl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Tl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var El=class extends pl{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tl(e,n.x,r.x,i.x,a.x),Tl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eu=class extends pl{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tl(e,n.x,r.x,i.x,a.x),Tl(e,n.y,r.y,i.y,a.y),Tl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tu=class extends pl{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends pl{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends pl{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(wl(e,n.x,r.x,i.x),wl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends pl{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(wl(e,n.x,r.x,i.x),wl(e,n.y,r.y,i.y),wl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends pl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cl(a,o.x,s.x,c.x,l.x),Cl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},ou=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Sl,CubicBezierCurve:El,CubicBezierCurve3:eu,EllipseCurve:ml,LineCurve:tu,LineCurve3:nu,QuadraticBezierCurve:ru,QuadraticBezierCurve3:iu,SplineCurve:au}),su=class extends pl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ou[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ou[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cu=class extends su{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tu(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ru(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new El(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new au([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ml(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lu=class extends cu{constructor(e){super(e),this.uuid=ln(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cu().fromJSON(n))}return this}};function uu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=du(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=du(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Su(o))}i.sort(vu);for(let e=0;e<i.length;e++)n=yu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pu(a,o,n,s,c,l,0),o}function du(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=od(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=od(i/r|0,e[i],e[i+1],a);return a&&ed(a,a.next)&&(sd(a),a=a.next),a}function fu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ed(n,n.next)||Eu(n.prev,n,n.next)===0)){if(sd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=xu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hu(e,r,i,a):mu(e))t.push(c.i,e.i,l.i),sd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gu(fu(e),t),pu(e,t,n,r,i,a,2)):o===2&&_u(e,t,n,r,i,a):pu(fu(e),t,n,r,i,a,1);break}}}function mu(e){let t=e.prev,n=e.next;if(Eu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&wu(r,o,i,s,a,c,p.x,p.y)&&Eu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hu(e,t,n,r){let i=e.prev,a=e.next;if(Eu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=xu(f,p,t,n,r),_=xu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wu(o,l,s,u,c,d,v.x,v.y)&&Eu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wu(o,l,s,u,c,d,y.x,y.y)&&Eu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wu(o,l,s,u,c,d,v.x,v.y)&&Eu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wu(o,l,s,u,c,d,y.x,y.y)&&Eu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ed(r,i)&&td(r,n,n.next,i)&&id(r,i)&&id(i,r)&&(t.push(r.i,n.i,i.i),sd(n),sd(n.next),n=e=i),n=n.next}while(n!==e);return fu(n)}function _u(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Tu(o,e)){let s=ad(o,e);o=fu(o,o.next),s=fu(s,s.next),pu(o,t,n,r,i,a,0),pu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ed(e,n))return n;do{if(ed(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Cu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);id(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ad(n,e);return fu(r,r.next),fu(n,n.next)}function bu(e,t){return Eu(e.prev,e,t.prev)<0&&Eu(t.next,e,e.next)<0}function xu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Su(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Cu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Cu(e,t,n,r,i,a,o,s)}function Tu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&td(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(id(e,t)&&id(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Eu(e.prev,e,t.prev)||Eu(e,t.prev,t))||ed(e,t)&&Eu(e.prev,e,e.next)>0&&Eu(t.prev,t,t.next)>0)}function Eu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ed(e,t){return e.x===t.x&&e.y===t.y}function td(e,t,n,r){let i=rd(Eu(e,t,n)),a=rd(Eu(e,t,r)),o=rd(Eu(n,r,e)),s=rd(Eu(n,r,t));return!!(i!==a&&o!==s||i===0&&nd(e,n,t)||a===0&&nd(e,r,t)||o===0&&nd(n,e,r)||s===0&&nd(n,t,r))}function nd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rd(e){return e>0?1:e<0?-1:0}function id(e,t){return Eu(e.prev,e,e.next)<0?Eu(e,t,e.next)>=0&&Eu(e,e.prev,t)>=0:Eu(e,t,e.prev)<0||Eu(e,e.next,t)<0}function ad(e,t){let n=cd(e.i,e.x,e.y),r=cd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function od(e,t,n,r){let i=cd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function sd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ld=class{static triangulate(e,t,n=2){return uu(e,t,n)}},ud=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];dd(e),fd(n,e);let a=e.length;t.forEach(dd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fd(n,t[e]);let o=ld.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function dd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var pd=class e extends fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},md=class e extends fl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hd=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gd=class e extends _o{constructor(e=new lu([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new no(r,3)),this.setAttribute(`normal`,new no(i,3)),this.setAttribute(`uv`,new no(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ud.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ud.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ud.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},_d=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bd(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yd(e){let t={};for(let n=0;n<e.length;n++){let r=vd(e[n]);for(let e in r)t[e]=r[e]}return t}function bd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var Sd={clone:vd,merge:yd},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Td=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ed=class extends Td{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ef=class extends Co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tf=class extends ef{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return W(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},nf=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rf=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function af(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function of(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cf=class extends sf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mt:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mt:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},df=class extends sf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mf(n,t,g,y,r);i[p]=ff(x,o,_,b,m)}return i}};function ff(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ff(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=af(t,this.TimeBufferType),this.values=af(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:af(e.times,Array),values:af(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),of(e.settings)&&(n.settings={inTangents:af(e.settings.inTangents,Array),outTangents:af(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new df(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case B:t=this.InterpolantFactoryMethodLinear;break;case V:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return B;case this.InterpolantFactoryMethodSmooth:return V;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;of(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;of(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===V,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,of(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _f(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hf.prototype.ValueTypeName=``,hf.prototype.TimeBufferType=Float32Array,hf.prototype.ValueBufferType=Float32Array,hf.prototype.DefaultInterpolation=B;var vf=class extends hf{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`bool`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=dt,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`color`;var bf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`number`;var xf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}};Sf.prototype.ValueTypeName=`quaternion`,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends hf{constructor(e,t,n){super(e,t,n)}};Cf.prototype.ValueTypeName=`string`,Cf.prototype.ValueBufferType=Array,Cf.prototype.DefaultInterpolation=dt,Cf.prototype.InterpolantFactoryMethodLinear=void 0,Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};wf.prototype.ValueTypeName=`vector`;var Tf=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ef=class extends Tf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ep=new sr,tp=new K,np=new K,rp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ep.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ep,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ep)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ip=new K,ap=new pn,op=new K,sp=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cp=new K,lp=new G,up=new G,dp=class extends sp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cp.x,cp.y).multiplyScalar(-e/cp.z),cp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cp.x,cp.y).multiplyScalar(-e/cp.z)}getViewSize(e,t){return this.getViewBounds(e,lp,up),t.subVectors(up,lp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fp=class extends rp{constructor(){super(new dp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pp=class extends Tf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new fp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mp=class extends sp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hp=class extends rp{constructor(){super(new mp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gp=class extends Tf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_p=-90,vp=1,yp=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dp(_p,vp,e,t);r.layers=this.layers,this.add(r);let i=new dp(_p,vp,e,t);i.layers=this.layers,this.add(i);let a=new dp(_p,vp,e,t);a.layers=this.layers,this.add(a);let o=new dp(_p,vp,e,t);o.layers=this.layers,this.add(o);let s=new dp(_p,vp,e,t);s.layers=this.layers,this.add(s);let c=new dp(_p,vp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bp=class extends dp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sp.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Sp(){this._document.hidden===!1&&this.reset()}var Cp=RegExp(`[\\[\\]\\.:\\/]`,`g`),wp=`[^\\[\\]\\.:\\/]`,Tp=`((?:WC+[\\/:])*)`.replace(`WC`,wp),Ep=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wp),em=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wp),tm=RegExp(`^`+Tp+`([^\\[\\]:\\/]+)?`+Ep+em+`$`),nm=[`material`,`materials`,`bones`,`map`],rm=[`__proto__`,`constructor`,`prototype`],im=class{constructor(e,t,n){let r=n||am.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},am=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cp,``)}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(rm.includes(r)||rm.includes(n.objectIndex)||rm.includes(i)||rm.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};am.Composite=im,am.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},am.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},am.prototype.GetterByBindingType=[am.prototype._getValue_direct,am.prototype._getValue_array,am.prototype._getValue_arrayElement,am.prototype._getValue_toArray],am.prototype.SetterByBindingTypeAndVersioning=[[am.prototype._setValue_direct,am.prototype._setValue_direct_setNeedsUpdate,am.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[am.prototype._setValue_array,am.prototype._setValue_array_setNeedsUpdate,am.prototype._setValue_array_setMatrixWorldNeedsUpdate],[am.prototype._setValue_arrayElement,am.prototype._setValue_arrayElement_setNeedsUpdate,am.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[am.prototype._setValue_fromArray,am.prototype._setValue_fromArray_setNeedsUpdate,am.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var om=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),sm=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),om.floatView[0]=e;let t=om.uint32View[0],n=t>>23&511;return om.baseTable[n]+((t&8388607)>>om.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return om.uint32View[0]=om.mantissaTable[om.offsetTable[t]+(e&1023)]+om.exponentTable[t],om.floatView[0]}(e)}};function cm(e,t,n,r){let i=function(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case M:return e*t;case F:case ne:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case ee:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case de:return Math.max(e,16)*Math.max(t,8)/4;case ue:case L:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ot:case st:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case z:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function um(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},dm=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new il(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ll(5,5,5),i=new Td({name:`CubemapFromEquirect`,uniforms:vd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new yp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yp(1,10,null),this._boxMesh=new bs(new ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pm(e,t,n){return new dm(e,{minFilter:v,generateMipmaps:t,type:E,colorSpace:vt,depthBuffer:n})}function mm(e,t,n){return new Td({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hm(e){return mm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function gm(e){return mm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _m=256,vm=256,ym=512,bm=class{constructor(e){this._cubeMapGenerator=new fm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),_m),o=Math.min(2*a,vm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pm(a,!1,!1),n.texture.minFilter=g);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),vm),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},xm={basic:{uniforms:yd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:yd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:yd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:yd([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:yd([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:yd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:yd([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:yd([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:yd([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:yd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:yd([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:yd([Z.common,Z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:yd([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};xm.physical={uniforms:yd([xm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Sm={r:0,b:0,g:0},Cm=new sr,wm=new q;wm.set(-1,0,0,0,1,0,0,0,1);function Tm(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Sm,xd(e)),n.buffers.color.setClear(Sm.r,Sm.g,Sm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new bs(new ll(1,1,1),new Td({name:`BackgroundCubeMaterial`,uniforms:vd(xm.backgroundCube.uniforms),vertexShader:xm.backgroundCube.vertexShader,fragmentShader:xm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wm),l.material.toneMapped=J.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bs(new hd(2,2),new Td({name:`BackgroundMaterial`,uniforms:vd(xm.background.uniforms),vertexShader:xm.background.vertexShader,fragmentShader:xm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Em(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function eh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function nh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xo,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rh=256,ih=3,ah=20,oh=256,sh=16,ch=3,lh=new K,uh=new Y,dh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(uh));let h=new yp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rh,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pm(e,!1,!1),n=Math.log2(e)-ih;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oh}u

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
	`),this._integrationMaterial=mm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ch)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(oh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ah}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function fh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new dm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ph(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function _h(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ar(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function vh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bh(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new no([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new no([0,2,0,0,2,0],2));let d=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bs(u,d),p=new mp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ir(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ol(t,n),a===!0&&(l.format=te,l.type=k)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var xh=new tr,Sh=new ol(1,1),Ch=new sl(1),wh=new ar,Th=new r,Eh=new il,eg=[],tg=[],ng=new Float32Array(16),rg=new Float32Array(9),ig=new Float32Array(4);function ag(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=eg[i];if(a===void 0&&(a=new Float32Array(i),eg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function og(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cg(e,t){let n=tg[t];n===void 0&&(n=new Int32Array(t),tg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2fv(this.addr,t),sg(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(og(n,t))return;e.uniform3fv(this.addr,t),sg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4fv(this.addr,t),sg(n,t)}}function pg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;ig.set(r),e.uniformMatrix2fv(this.addr,!1,ig),sg(n,r)}}function mg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;rg.set(r),e.uniformMatrix3fv(this.addr,!1,rg),sg(n,r)}}function hg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(og(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sg(n,t)}else{if(og(n,r))return;ng.set(r),e.uniformMatrix4fv(this.addr,!1,ng),sg(n,r)}}function gg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2iv(this.addr,t),sg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(og(n,t))return;e.uniform3iv(this.addr,t),sg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4iv(this.addr,t),sg(n,t)}}function bg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(og(n,t))return;e.uniform2uiv(this.addr,t),sg(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(og(n,t))return;e.uniform3uiv(this.addr,t),sg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(og(n,t))return;e.uniform4uiv(this.addr,t),sg(n,t)}}function wg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wg(Sh):xh,n.setTexture2D(t||a,i)}function Eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Th,i)}function e_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wg(Ch):Eh,n.setTextureCube(t||a,i)}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wh,i)}function n_(e,t){e.uniform1fv(this.addr,t)}function r_(e,t){let n=ag(t,this.size,2);e.uniform2fv(this.addr,n)}function i_(e,t){let n=ag(t,this.size,3);e.uniform3fv(this.addr,n)}function a_(e,t){let n=ag(t,this.size,4);e.uniform4fv(this.addr,n)}function o_(e,t){let n=ag(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s_(e,t){let n=ag(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c_(e,t){let n=ag(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l_(e,t){e.uniform1iv(this.addr,t)}function u_(e,t){e.uniform2iv(this.addr,t)}function d_(e,t){e.uniform3iv(this.addr,t)}function f_(e,t){e.uniform4iv(this.addr,t)}function p_(e,t){e.uniform1uiv(this.addr,t)}function m_(e,t){e.uniform2uiv(this.addr,t)}function h_(e,t){e.uniform3uiv(this.addr,t)}function g_(e,t){e.uniform4uiv(this.addr,t)}function __(e,t,n){let r=this.cache,i=t.length,a=cg(n,i),o;og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wg(Sh):xh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i);og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Th,a[e])}function y_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i),o;og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wg(Ch):Eh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b_(e,t,n){let r=this.cache,i=t.length,a=cg(n,i);og(r,a)||(e.uniform1iv(this.addr,a),sg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wh,a[e])}var x_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return hg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return xg;case 36295:return Sg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}(t.type)}},S_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return n_;case 35664:return r_;case 35665:return i_;case 35666:return a_;case 35674:return o_;case 35675:return s_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return h_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}(t.type)}},C_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w_=/(\w+)(\])?(\[|\.)?/g;function T_(e,t){e.seq.push(t),e.map[t.id]=t}function E_(e,t,n){let r=e.name,i=r.length;for(w_.lastIndex=0;;){let a=w_.exec(r),o=w_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T_(n,l===void 0?new x_(s,e,t):new S_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C_(s),T_(n,e)),n=e}}}var e1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function t1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var n1=37297,r1=0,i1=new q;function a1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var o1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},s1=new K;function c1(e){return e!==``}function l1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function f1(e){return e.replace(d1,p1)}function p1(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return f1(n)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h1(e){return e.replace(m1,g1)}function g1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var v1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},y1={302:`ENVMAP_MODE_REFRACTION`},b1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function x1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return v1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:y1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:b1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(c1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c1).join(`
`)).length>0&&(g+=`
`)):(h=[_1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(c1).join(`
`),g=[_1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=o1[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){J._getMatrix(i1,J.workingColorSpace,e);let t=`mat3( ${i1.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(s1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${s1.x.toFixed(4)}, ${s1.y.toFixed(4)}, ${s1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(c1).join(`
`)),o=f1(o),o=l1(o,n),o=u1(o,n),s=f1(s),s=l1(s,n),s=u1(s,n),o=h1(o),s=h1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=t1(i,i.VERTEX_SHADER,v),x=t1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=a1(i,b,`vertex`),n=a1(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new e1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,n1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var S1=0,C1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w1(e),t.set(e,n)),n}},w1=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};function T1(e,t,n,r,i,a){let o=new vr,s=new C1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,ne=F&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,I=i.anisotropy>0,L=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=I&&!!i.anisotropyMap,ve=L&&!!i.clearcoatMap,ye=L&&!!i.clearcoatNormalMap,be=L&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,R=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?lt.length-1:null,envMapSize:ne?lt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:I,anisotropyMap:_e,clearcoat:L,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||I),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xm[t];n=Sd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new x1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function E1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e0),r.length>1&&r.sort(t||t0),i.length>1&&i.sort(t||t0)}}}function r0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n0,e.set(t,[i])):n>=r.length?(i=new n0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var a0=0;function o0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s0(e){let t=new i0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c0(e){let t=new s0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c0(e),t.set(n,[a])):r>=i.length?(a=new c0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`,f0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],p0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],m0=new sr,h0=new K,g0=new K;function _0(e,t,n){let r=new cc,i=new G,a=new G,o=new nr,s=new nf,c=new rf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Td({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new _o;h.setAttribute(`position`,new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new bs(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ir(i.x,i.y,{format:re,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ol(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=P,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new dm(i.x),d.map.depthTexture=new sl(i.x,w)):(d.map=new ir(i.x,i.y),d.map.depthTexture=new ol(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=P,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h0.setFromMatrixPosition(l.matrixWorld),e.position.copy(h0),g0.copy(e.position),g0.add(f0[t]),e.up.copy(p0[t]),e.lookAt(g0),e.updateMatrixWorld(),n.makeTranslation(-h0.x,-h0.y,-h0.z),m0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(m0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(i.x,i.y,{format:re,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v0(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new nr().fromArray(P),ne=new nr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),I(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function I(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function L(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),L(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:I,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:L,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function D(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,F),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(L(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===te,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},ue={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},I={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&nn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=p,s=s!==1003&&s!==1006&&a.mipmaps.length>0?m:p),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,I[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=xe(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===te,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=cm(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=cm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function b0(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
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

}`,C0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Td({vertexShader:x0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bs(new hd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w0=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new C0,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new G,T=null,E=null,D=new dp;D.viewport=new nr;let O=new dp;O.viewport=new nr;let A=[D,O],j=new bp,M=null,N=null;function F(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new fi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new fi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new fi,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?te:P,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ir(d.textureWidth,d.textureHeight,{format:ee,type:y,depthTexture:new ol(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ir(f.framebufferWidth,f.framebufferHeight,{format:ee,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new lm;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new dp,o.layers.enable(n),o.viewport=new nr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},T0=new sr,E0=new q;E0.set(-1,0,0,0,1,0,0,0,1);function ev(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rv=null,iv=class{constructor(e={}){let{canvas:t=function(){let e=Tt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=y}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,_=new Set([ae,ie,ne]),b=new Set([y,w,S,k,D,O]),x=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],N=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,te=!1,F=null,oe=null,se=null,ce=null;this._outputColorSpace=_t;let le=0,ue=0,I=null,L=-1,de=null,fe=new nr,pe=new nr,me=null,he=new Y(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new nr(0,0,_e,ve),Ce=new nr(0,0,_e,ve),we=!1,Te=new cc,Ee=new uc,et=!1,tt=!1,nt=new sr,rt=new K,it=new nr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return I===null?ye:1}let R=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,z,dt,B,V,ft,pt,mt,ht,gt,vt,yt,bt,xt,St,Ct,Et,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,W,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),R===null){let t=`webgl2`;if((R=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,W,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),U(`WebGLRenderer: `+e.message),e}function sn(){lt=new ph(R),lt.init(),rn=new b0(R,lt),ut=new th(R,lt,e,rn),z=new v0(R,lt),ut.reversedDepthBuffer&&f&&z.buffers.depth.setReversed(!0),oe=R.createFramebuffer(),se=R.createFramebuffer(),ce=R.createFramebuffer(),dt=new gh(R),B=new E1,V=new y0(R,lt,z,B,ut,rn,dt),ft=new fh(P),pt=new um(R),an=new Em(R,pt),mt=new mh(R,pt,dt,an),ht=new vh(R,mt,pt,an,dt),Et=new _h(R,ut,V),xt=new nh(B),gt=new T1(P,ft,lt,ut,an,xt),vt=new ev(P,B),yt=new r0,bt=new l0(lt),Ct=new Tm(P,ft,z,ht,m,s),St=new _0(P,ht,ut),on=new tv(R,dt,ut,z),tn=new eh(R,lt,dt),nn=new hh(R,lt,dt),dt.programs=gt.programs,P.capabilities=ut,P.extensions=lt,P.properties=B,P.renderLists=yt,P.shadowMap=St,P.state=z,P.info=dt}h!==1009&&(ee=new bh(h,t.width,t.height,o,r,i));let cn=new w0(P,R);function ln(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),te=!0}function W(){en(`WebGLRenderer: Context Restored.`),te=!1;let e=dt.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;sn(),dt.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function un(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function fn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),et===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=cn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=_.has(t)}if(e){let e=I.texture.type,t=b.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferuiv(R.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,R.clearBufferiv(R.COLOR,0,C))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,W,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),ee!==null&&ee.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),V.dispose(),B.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,pn),cn.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=at),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:J.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=j.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===L;xt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===u&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===bn(j.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,_):xn(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,w,b));let D=!1,O=!1,k=!1,A=w.getUniforms(),M=b.uniforms;if(z.useProgram(w.program)&&(k=O=D=!0),r.id!==L&&(L=r.id,O=!0),D||de!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,k=O=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,x.state.sunShadowMap,V),x.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,V),x.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,x.state.spotShadowMap,V),x.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,x.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&Et.update(i,n,w),(O||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(rv===null&&(rv=new Ss(nv,16,16,re,E),rv.name=`DFG_LUT`,rv.minFilter=g,rv.magFilter=g,rv.wrapS=d,rv.wrapT=d,rv.generateMipmaps=!1,rv.needsUpdate=!0),rv)),O){if(A.setValue(R,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&vt.refreshFogUniforms(M,a),vt.refreshMaterialUniforms(M,r,ye,ve,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=T,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}e1.upload(R,Sn(b),M,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(e1.upload(R,Sn(b),M,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,f=n.attributes.position,p=u.start*l,m=(u.start+u.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let h=m-p;if(h<0||h===1/0)return;an.setup(i,r,s,n,c);let _,v=tn;if(c!==null&&(_=pt.get(c),(v=nn).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*st()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*st()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),j=bt.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),F!==null&&F.updateLights(j.state.lightsArray),tt=this.localClippingEnabled,(et=xt.init(this.clippingPlanes,tt))===!0&&xt.setGlobalState(this.clippingPlanes,t),F!==null&&St.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),j=N.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let G=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new lm;function q(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=ht.update(e),a=e.material;a.visible&&A.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,it.z,s,t)}}else a.visible&&A.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)q(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),et===!0&&xt.setGlobalState(P.clippingPlanes,n),r&&z.viewport(fe.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(he),(ge=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ot&&Ct.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),et===!0&&xt.setGlobalState(P.clippingPlanes,r),vn(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(he,ge),d!==void 0&&(r.viewport=d),P.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=at);let r=B.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=gt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=e1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){G&&G(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){G=e,cn.setAnimationLoop(e),e===null?hn.stop():hn.start()},cn.addEventListener(`sessionstart`,pn),cn.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;F!==null&&F.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=ee!==null&&(I===null||n)&&ee.begin(P,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,I),j=bt.get(e,N.length),j.init(t),j.state.textureUnits=V.getTextureUnits(),N.push(j),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,wt,t.reversedDepth),tt=this.localClippingEnabled,et=xt.init(this.clippingPlanes,tt),A=yt.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&q(e,t,-1/0,P.sortObjects)}q(e,t,0,P.sortObjects),A.finish(),F!==null&&F.updateLights(j.state.lightsArray),P.sortObjects===!0&&A.sort(be,xe),(ot=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Ct.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&xt.beginShadows();let i=j.state.shadowsArray;if(St.render(i,e,t),et===!0&&xt.endShadows(),(r&&ee.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);ot&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(A,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),ot&&Ct.render(e),gn(A,e,t)}I!==null&&ue===0&&(V.updateMultisampleRenderTarget(I),V.updateRenderTargetMipmap(I)),r&&ee.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),an.resetDefaultState(),L=-1,de=null,N.pop(),N.length>0?(j=N[N.length-1],V.setTextureUnits(j.state.textureUnits),et===!0&&xt.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,z.viewport(fe),z.scissor(pe),z.setScissorTest(me),L=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=oe),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(fe),z.scissor(pe),z.setScissorTest(me),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}L=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,se),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){le=0,ue=0,I=null,z.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},av=1/60,ov=(e,t,n)=>Math.max(t,Math.min(n,e)),sv=e=>Math.atan2(Math.sin(e),Math.cos(e));function cv(e){return{spec:e,x:0,z:0,heading:0,vf:0,vs:0,steer:0,drift:!1,nitro:.5,boosting:!1}}function lv(e,t,n){let r=e.spec,i=n===`verge`,a={loose:[.74,.82,.86],wetsand:[.86,.95,.96],shallow:[.66,.5,.7]}[n],o=r.grip*(i?.6:n===`wet`?.88:a?.[0]??1),s=(Math.abs(t.steer)<Math.abs(e.steer)?9.5:6.5)*av;e.steer+=ov(t.steer-e.steer,-s,s),e.boosting=!!t.nitro&&e.nitro>0&&e.vf>5,e.boosting&&(e.nitro=Math.max(0,e.nitro-av/r.nitroTime));let c=r.top*(e.boosting?1.12:1)*(i?.6:a?.[1]??1),l=r.accel*(e.boosting?1.45:1)*(i?.7:a?.[2]??1);e.vf=e.vf<c?Math.min(c,e.vf+t.throttle*l*(1-(Math.max(0,e.vf)/c)**1.6)*av):Math.max(c,e.vf-(i||n===`shallow`?25:a?10:5)*av),t.throttle<.05&&(e.vf-=Math.sign(e.vf)*Math.min(Math.abs(e.vf),(1.2+.03*Math.abs(e.vf))*av)),t.brake>0&&(e.vf=e.vf>.5?Math.max(0,e.vf-t.brake*r.brake*(i?.6:1)*av):Math.max(-12,e.vf-t.brake*6*av));let u=Math.abs(e.vf);t.handbrake&&u>14&&Math.abs(e.steer)>.3&&(e.drift=!0);let d=Math.atan2(e.vs,Math.max(1,u));e.drift&&!t.handbrake&&(Math.abs(d)<.08||u<10)&&(e.drift=!1),t.handbrake&&(e.vf-=Math.sign(e.vf)*Math.min(u,3*av));let f=Math.min(u/5,o/Math.max(u,1))*(1+.2*t.brake);e.drift&&(f*=1.55);let p=e.steer*f*Math.sign(e.vf);e.drift&&d*e.steer<0&&(p*=ov(1-(Math.abs(d)-.45)/.25,0,1));let m=p*av;e.heading+=m;let h=Math.cos(m),g=Math.sin(m),_=e.vf*h+e.vs*g,v=-e.vf*g+e.vs*h,y=Math.hypot(_,v),b=o*(e.drift?.8:1.25)*av;v-=ov(v,-b,b);let x=Math.sqrt(Math.max(0,y*y-v*v));e.vf=Math.sign(_)*(Math.abs(_)+(x-Math.abs(_))*(e.drift?.6:.9)),e.vs=v,!e.boosting&&e.vf>14&&(e.nitro=Math.min(1,e.nitro+(e.drift&&Math.abs(d)>.15?.24:.016)*av));let S=e.heading;e.x+=(Math.cos(S)*e.vf-Math.sin(S)*e.vs)*av,e.z+=(Math.sin(S)*e.vf+Math.cos(S)*e.vs)*av}function uv(e,t=!1){let n=t?[e.p[0],...e.p.slice(1).reverse()]:e.p,r=n.length,i=[],a=(e,t)=>Math.sqrt(Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]));for(let e=0;e<r;e++){let t=[n[(e+r-1)%r],n[e],n[(e+1)%r],n[(e+2)%r]],o=a(t[0],t[1]),s=o+a(t[1],t[2]),c=s+a(t[2],t[3]);for(let e=0;e<200;e++){let n=o+(s-o)*e/200,r=(e,t,r,i)=>e.map((e,a)=>(e*(i-n)+t[a]*(n-r))/(i-r)),a=r(t[0],t[1],0,o),l=r(t[1],t[2],o,s),u=r(t[2],t[3],s,c);i.push(r(r(a,l,0,s),r(l,u,o,c),o,s))}}let o=[0];for(let e=1;e<=i.length;e++){let t=i[e%i.length],n=i[e-1];o.push(o[e-1]+Math.hypot(t[0]-n[0],t[1]-n[1]))}let s=o[i.length],c=Math.round(s/4),l=s/c,u=[];for(let e=0,t=0;e<c;e++){for(;o[t+1]<e*l;)t++;let n=(e*l-o[t])/(o[t+1]-o[t]),r=i[t],a=i[(t+1)%i.length];u.push(r.map((e,t)=>e+(a[t]-e)*n))}let d=u.map((e,t)=>{let n=u[(t+c-1)%c],r=u[(t+1)%c],i=Math.hypot(r[0]-n[0],r[1]-n[1]);return[(r[0]-n[0])/i,(r[1]-n[1])/i]}),f=u.map((e,t)=>{let n=d[(t+c-3)%c],r=d[(t+3)%c];return Math.atan2(n[0]*r[1]-n[1]*r[0],n[0]*r[0]+n[1]*r[1])/(6*l)});return{width:e.width,verge:5,surf:u.map(e=>+(e[3]>.5)),pts:u,dir:d,bend:f,N:c,ds:l,length:s}}function dv(e,t){let n=1/0,r=e.idx;for(let i=-4;i<=8;i++){let a=(e.idx+i+t.N)%t.N,o=t.pts[a],s=(e.x-o[0])**2+(e.z-o[1])**2;s<n&&(n=s,r=a)}let i=r-e.idx;i>t.N/2&&(i-=t.N),i<-t.N/2&&(i+=t.N),e.prog+=i,e.idx=r,e.off=-(e.x-t.pts[r][0])*t.dir[r][1]+(e.z-t.pts[r][1])*t.dir[r][0]}function fv(e,t,n,r){let i=(n%t.N+t.N)%t.N;e.x=t.pts[i][0]-t.dir[i][1]*r,e.z=t.pts[i][1]+t.dir[i][0]*r,e.heading=Math.atan2(t.dir[i][1],t.dir[i][0]),e.vf=e.vs=e.steer=0,e.drift=!1,e.idx=i,e.prog=n,e.off=r}function pv(e,t,n){let r=Math.cos(e.heading),i=Math.sin(e.heading);e.vf=t*r+n*i,e.vs=-t*i+n*r}function mv(e){let t=Math.cos(e.heading),n=Math.sin(e.heading);return[t*e.vf-n*e.vs,n*e.vf+t*e.vs]}function hv(e,t){let n=1/0;for(let r=0;r<t.N;r++){let i=t.pts[r],a=(e.x-i[0])**2+(e.z-i[1])**2;a<n&&(n=a,e.idx=r)}let r=e.idx;e.off=-(e.x-t.pts[r][0])*t.dir[r][1]+(e.z-t.pts[r][1])*t.dir[r][0]}function gv(e,t,n){let r=t.width/2+t.verge-1.35;if(Math.abs(e.off)<=r||n.ok(e.x,e.z))return e.was=[e.x,e.z,Math.abs(e.off)<=r],0;if(!e.was||e.was[2])return _v(e,t);let[i,a]=e.was,o=Math.abs(e.vf);return n.ok(e.x,a)?e.z=a:n.ok(i,e.z)?e.x=i:[e.x,e.z]=[i,a],e.vf*=.96,e.vs*=.5,hv(e,t),e.x===i&&e.z===a&&(e.vf*=.4),o>8&&e.x===i&&e.z===a?o*.25:0}function _v(e,t){let n=t.width/2+t.verge-1.35;if(Math.abs(e.off)<=n)return 0;let r=Math.sign(e.off),[i,a]=t.dir[e.idx],o=-a*r,s=i*r,c=Math.abs(e.off)-n;e.x-=o*c,e.z-=s*c,e.off=r*n;let[l,u]=mv(e),d=l*o+u*s;if(d<=0)return 0;let f=1-Math.min(.3,.015+d*.03);l=(l-o*d*1.25)*f,u=(u-s*d*1.25)*f;let p=Math.atan2(a,i)-e.heading;return p=sv(p),Math.abs(p)<2&&(e.heading+=p*.12),pv(e,l,u),d}function vv(e,t){if((e.x-t.x)**2+(e.z-t.z)**2>4.4**2)return 0;let n=0;for(let r of[1.1,-1.1])for(let i of[1.1,-1.1]){let a=t.x+Math.cos(t.heading)*i-(e.x+Math.cos(e.heading)*r),o=t.z+Math.sin(t.heading)*i-(e.z+Math.sin(e.heading)*r),s=Math.hypot(a,o);if(s>=2.1||s<.001)continue;let c=a/s,l=o/s,u=(2.1-s)/2;e.x-=c*u,e.z-=l*u,t.x+=c*u,t.z+=l*u;let d=mv(e),f=mv(t),p=(d[0]-f[0])*c+(d[1]-f[1])*l;if(p<=0)continue;let m=p*.55;pv(e,d[0]-c*m,d[1]-l*m),pv(t,f[0]+c*m,f[1]+l*m),n=Math.max(n,p)}return n}var yv=new URL(`auto-CdQkG9Nd.bin`,import.meta.url).href,bv=new URL(`banana-DbffjgLS.bin`,import.meta.url).href,xv=new URL(`bigred-BC1S178m.bin`,import.meta.url).href,Sv=new URL(`boug-CIW4cOOr.bin`,import.meta.url).href,Cv=new URL(`buggy-BeBdBBny.bin`,import.meta.url).href,wv=new URL(`bus-DYTmZHUE.bin`,import.meta.url).href,Tv=new URL(`bush1-CXepq2yL.bin`,import.meta.url).href,Ev=new URL(`bush2-BULJnmL6.bin`,import.meta.url).href,ey=new URL(`church-DOUCN9e4.bin`,import.meta.url).href,ty=new URL(`concept-DX3w1MCt.bin`,import.meta.url).href,ny=new URL(`cow-CTp8Ocsp.bin`,import.meta.url).href,ry=new URL(`cow2-DVjnpbHB.bin`,import.meta.url).href,iy=new URL(`cruise-BAlMq0kP.bin`,import.meta.url).href,ay=new URL(`dog-BTdgnB84.bin`,import.meta.url).href,oy=new URL(`dolfin-BUwxexbT.bin`,import.meta.url).href,sy=new URL(`dray-Bqrw_bId.bin`,import.meta.url).href,cy=new URL(`ember-D5XKyL-3.bin`,import.meta.url).href,ly=new URL(`fish-BOJm7Ndg.bin`,import.meta.url).href,uy=new URL(`grass-DwPGgwkC.bin`,import.meta.url).href,dy=new URL(`h_3040-D3UltiY3.bin`,import.meta.url).href,fy=new URL(`h_apt-HhHQsxeU.bin`,import.meta.url).href,py=new URL(`h_braz-CiqZ2lqD.bin`,import.meta.url).href,my=new URL(`h_euro-DyviAfS9.bin`,import.meta.url).href,hy=new URL(`h_flor-DGV2HzA1.bin`,import.meta.url).href,gy=new URL(`h_hotel-Bw0PdOu0.bin`,import.meta.url).href,_y=new URL(`h_market-Mnt4ZADE.bin`,import.meta.url).href,vy=new URL(`h_marla-B0d9mkne.bin`,import.meta.url).href,yy=new URL(`h_shop-BGmmYVGb.bin`,import.meta.url).href,by=new URL(`h_sobr-D3kyv8ug.bin`,import.meta.url).href,xy=new URL(`h_tin-Bdi6Hv1P.bin`,import.meta.url).href,Sy=new URL(`h_vill-BfFSWQCz.bin`,import.meta.url).href,Cy=new URL(`hatch-CB7rq2eC.bin`,import.meta.url).href,wy=new URL(`hopper-BdrpQMwG.bin`,import.meta.url).href,Ty=new URL(`hut1-ClNyd-Ig.bin`,import.meta.url).href,Ey=new URL(`hut2-N5MXfGo9.bin`,import.meta.url).href,e2=new URL(`kit-CN6zSw6u.bin`,import.meta.url).href,t2=new URL(`lounger-BC86sKOr.bin`,import.meta.url).href,n2=new URL(`manta-Dh94MB9t.bin`,import.meta.url).href,r2=new URL(`marlin-BamdieIv.bin`,import.meta.url).href,i2=new URL(`marlow-D3HsuxoD.bin`,import.meta.url).href,a2=new URL(`osprey-CDt5Ua81.bin`,import.meta.url).href,o2=new URL(`outrig-CsSa7OaO.bin`,import.meta.url).href,s2=new URL(`p_f1-CWiH5F0c.bin`,import.meta.url).href,c2=new URL(`p_f2-_IF5MuaY.bin`,import.meta.url).href,l2=new URL(`p_m1-Dem3t4mY.bin`,import.meta.url).href,u2=new URL(`p_m2-QCbI5Z33.bin`,import.meta.url).href,d2=new URL(`p_m3-BynjaHHE.bin`,import.meta.url).href,f2=new URL(`p_ride-BqzFIfKU.bin`,import.meta.url).href,p2=new URL(`packer-CixX78Uj.bin`,import.meta.url).href,m2=new URL(`palm1-CLL9TlEB.bin`,import.meta.url).href,h2=new URL(`palm2-CJA2p2sB.bin`,import.meta.url).href,g2=new URL(`pickup-BnZiAY9f.bin`,import.meta.url).href,_2=new URL(`piko-CzBeDy20.bin`,import.meta.url).href,v2=new URL(`pilot-br1viLTg.bin`,import.meta.url).href,y2=new URL(`quad-DfQAzHwY.bin`,import.meta.url).href,b2=new URL(`regent-Cb6cAzEs.bin`,import.meta.url).href,x2=new URL(`rock1-D9d0edAy.bin`,import.meta.url).href,S2=new URL(`rock2-CiVhYwaF.bin`,import.meta.url).href,C2=new URL(`rover-Ca85rxJR.bin`,import.meta.url).href,w2=new URL(`row-BpHG9lW5.bin`,import.meta.url).href,T2=new URL(`scooter-CYoJcxjk.bin`,import.meta.url).href,E2=new URL(`sedan-BzRrIJdy.bin`,import.meta.url).href,e4=new URL(`shack-Bua6xOix.bin`,import.meta.url).href,t4=new URL(`stall-CoIpEh78.bin`,import.meta.url).href,n4=new URL(`tea-Di90B57s.bin`,import.meta.url).href,r4=new URL(`tower-DwSU08RZ.bin`,import.meta.url).href,i4=new URL(`tree1-BOFWwVXs.bin`,import.meta.url).href,a4=new URL(`tree2-DH_v4qEr.bin`,import.meta.url).href,o4=new URL(`tree3-CGyTO78I.bin`,import.meta.url).href,s4=new URL(`tusk-BIbk7I4p.bin`,import.meta.url).href,c4=new URL(`umbrella-DNa-vYZX.bin`,import.meta.url).href,l4=new URL(`vesper-Dhx9SgmV.bin`,import.meta.url).href,u4=new URL(`warden-Do3mpI9v.bin`,import.meta.url).href,d4=new URL(`zenith-CtADDmRs.bin`,import.meta.url).href,f4=new URL(`auto_c-CP2VYyhV.webp`,import.meta.url).href,p4=new URL(`auto_p-DhSt1kqw.webp`,import.meta.url).href,m4=new URL(`autof_c-Bz7o72Qm.webp`,import.meta.url).href,h4=new URL(`autof_p-DyniYzDi.webp`,import.meta.url).href,g4=new URL(`banana_c-D5yJu2EF.webp`,import.meta.url).href,_4=new URL(`banana_p-MdR26QzV.webp`,import.meta.url).href,v4=new URL(`boug_c-xa5-R_Ah.webp`,import.meta.url).href,y4=new URL(`boug_p-Dn2puSMx.webp`,import.meta.url).href,b4=new URL(`bus_c-BbdiyUcz.webp`,import.meta.url).href,x4=new URL(`bus_p-DOdko1FL.webp`,import.meta.url).href,S4=new URL(`busf_c-B_dMyZ3q.webp`,import.meta.url).href,C4=new URL(`busf_p-BqGGvfJm.webp`,import.meta.url).href,w4=new URL(`bush1_c-rTJD1ylu.webp`,import.meta.url).href,T4=new URL(`bush2_c-D-HVFuY-.webp`,import.meta.url).href,E4=new URL(`church_c-0j24xUL2.webp`,import.meta.url).href,e3=new URL(`church_p-Da7kBJe0.webp`,import.meta.url).href,t3=new URL(`churchf_c-BeafAIkn.webp`,import.meta.url).href,n3=new URL(`churchf_p-DYIA_YI3.webp`,import.meta.url).href,r3=new URL(`cow2_c-Dq9KRgZq.webp`,import.meta.url).href,i3=new URL(`cow2_p-CxsXelyT.webp`,import.meta.url).href,a3=new URL(`cow2f_c-Ba4eCy2d.webp`,import.meta.url).href,o3=new URL(`cow2f_p-BY0Q4Vh0.webp`,import.meta.url).href,s3=new URL(`cow_c-C1YcywHm.webp`,import.meta.url).href,c3=new URL(`cow_p-Cy7W4Ny7.webp`,import.meta.url).href,l3=new URL(`cowf_c-DO-qtDPl.webp`,import.meta.url).href,u3=new URL(`cowf_p-CwhLdTUq.webp`,import.meta.url).href,d3=new URL(`cruise_c-b8iuXvOK.webp`,import.meta.url).href,f3=new URL(`cruise_p-BaYN7mDV.webp`,import.meta.url).href,p3=new URL(`cruisef_c-CP5t6zAX.webp`,import.meta.url).href,m3=new URL(`cruisef_p-CppI7940.webp`,import.meta.url).href,h3=new URL(`dog_c-CQ86BhWX.webp`,import.meta.url).href,g3=new URL(`dog_p-g_TFfEBH.webp`,import.meta.url).href,_3=new URL(`dogf_c-DCyYjxCx.webp`,import.meta.url).href,v3=new URL(`dogf_p-DKv_hLGq.webp`,import.meta.url).href,y3=new URL(`fish_c-Dc8B6gEd.webp`,import.meta.url).href,b3=new URL(`fish_p-Bv3SYuWn.webp`,import.meta.url).href,x3=new URL(`fishf_c-Cyh1DOQc.webp`,import.meta.url).href,S3=new URL(`fishf_p-0WowsoGG.webp`,import.meta.url).href,C3=new URL(`grass_c-BwInuiE2.webp`,import.meta.url).href,w3=new URL(`hut1_c-BVnysMk1.webp`,import.meta.url).href,T3=new URL(`hut1_p-C4l9H4n0.webp`,import.meta.url).href,E3=new URL(`hut1f_c-Dr8Rplnn.webp`,import.meta.url).href,e6=new URL(`hut1f_p-D67lW2IJ.webp`,import.meta.url).href,t6=new URL(`hut2_c-DwIybfYB.webp`,import.meta.url).href,n6=new URL(`hut2_p-D02KyKb1.webp`,import.meta.url).href,r6=new URL(`hut2f_c-psTdbn9A.webp`,import.meta.url).href,i6=new URL(`hut2f_p-oYEPtOa2.webp`,import.meta.url).href,a6=new URL(`lounger_c-Btkz1uOb.webp`,import.meta.url).href,o6=new URL(`lounger_p-CqSuyiC1.webp`,import.meta.url).href,s6=new URL(`loungerf_c-CtixBjB4.webp`,import.meta.url).href,c6=new URL(`loungerf_p-CCWtWBIX.webp`,import.meta.url).href,l6=new URL(`outrig_c-CI3JLeNj.webp`,import.meta.url).href,u6=new URL(`outrig_p-BKGKp3G2.webp`,import.meta.url).href,d6=new URL(`outrigf_c-D1KAsosE.webp`,import.meta.url).href,f6=new URL(`outrigf_p-sKph6tqB.webp`,import.meta.url).href,p6=new URL(`p_f1_c-CImeHPSV.webp`,import.meta.url).href,m6=new URL(`p_f2_c-DdmMk43y.webp`,import.meta.url).href,h6=new URL(`p_m1_c-DUwe3OOw.webp`,import.meta.url).href,g6=new URL(`p_m2_c-I5WLylR6.webp`,import.meta.url).href,_6=new URL(`p_m3_c-2dmvtFth.webp`,import.meta.url).href,v6=new URL(`p_ride_c-KH8_-5C4.webp`,import.meta.url).href,y6=new URL(`palm1_c-c7Lq2pKk.webp`,import.meta.url).href,b6=new URL(`palm2_c-BxyS5qAS.webp`,import.meta.url).href,x6=new URL(`pickup_c-DDFnXd3z.webp`,import.meta.url).href,S6=new URL(`pickup_p-BRB139Ai.webp`,import.meta.url).href,C6=new URL(`pickupf_c-CLwazTyv.webp`,import.meta.url).href,w6=new URL(`pickupf_p-B3jlSSwg.webp`,import.meta.url).href,T6=new URL(`pilot_c-DFdkGZjJ.webp`,import.meta.url).href,E6=new URL(`pilot_p-ncdfjsxY.webp`,import.meta.url).href,eb=new URL(`pilotf_c-DghQuZmH.webp`,import.meta.url).href,tb=new URL(`pilotf_p-8MiDlh8c.webp`,import.meta.url).href,nb=new URL(`rock1_c-CtFEBKdm.webp`,import.meta.url).href,rb=new URL(`rock2_c-D6bJiT2f.webp`,import.meta.url).href,ib=new URL(`row_c-NY3At5Uf.webp`,import.meta.url).href,ab=new URL(`row_p-b5G9dHY7.webp`,import.meta.url).href,ob=new URL(`rowf_c-Cs8xmT0c.webp`,import.meta.url).href,sb=new URL(`rowf_p-oIq-BV-s.webp`,import.meta.url).href,cb=new URL(`scooter_c-BdZz_yYs.webp`,import.meta.url).href,lb=new URL(`scooter_p-8lgQtTFn.webp`,import.meta.url).href,ub=new URL(`scooterf_c-DM-Xc2p9.webp`,import.meta.url).href,db=new URL(`scooterf_p-CeRU7_tZ.webp`,import.meta.url).href,fb=new URL(`shack_c-B5ulV6HS.webp`,import.meta.url).href,pb=new URL(`shack_p-BP_h2RB_.webp`,import.meta.url).href,mb=new URL(`shackf_c-hJcVrf4p.webp`,import.meta.url).href,hb=new URL(`shackf_p-CowWKWac.webp`,import.meta.url).href,gb=new URL(`stall_c-Vmkfql_l.webp`,import.meta.url).href,_b=new URL(`stall_p-CPNUpnX2.webp`,import.meta.url).href,vb=new URL(`stallf_c-mtyj4r3O.webp`,import.meta.url).href,yb=new URL(`stallf_p-Crl4tE8i.webp`,import.meta.url).href,bb=new URL(`tea_c-G6qNCWm0.webp`,import.meta.url).href,xb=new URL(`tea_p-vVafHV4i.webp`,import.meta.url).href,Sb=new URL(`teaf_c-CXrYxSYt.webp`,import.meta.url).href,Cb=new URL(`teaf_p-DFrvdxbT.webp`,import.meta.url).href,wb=new URL(`tower_c-C4mJIt1T.webp`,import.meta.url).href,Tb=new URL(`tower_p-CH-d6tgl.webp`,import.meta.url).href,Eb=new URL(`towerf_c-BJQl6eMA.webp`,import.meta.url).href,e8=new URL(`towerf_p-BHdYkOyr.webp`,import.meta.url).href,t8=new URL(`tree1_c-nYaA8MLS.webp`,import.meta.url).href,n8=new URL(`tree2_c-DyUZBs20.webp`,import.meta.url).href,r8=new URL(`tree3_c-OvX4Sqnr.webp`,import.meta.url).href,i8=new URL(`umbrella_c-Dqze4A3g.webp`,import.meta.url).href,a8=new URL(`umbrella_p-BbrDnfZ6.webp`,import.meta.url).href,o8=new URL(`umbrellaf_c-Dg99ybIm.webp`,import.meta.url).href,s8=new URL(`umbrellaf_p-B46al-RR.webp`,import.meta.url).href;function c8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?T:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ea(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var u8=[[1,1,1,.35,.17],[.055,.062,.07,.55,.05],[.016,.016,.018,.1,.2],[.022,.022,.023,0,.66],[.86,.87,.9,1,.09],[.55,.57,.6,.85,.07],[.36,.012,.01,.1,.1],[.014,.014,.015,.2,.5],[.022,.022,.023,0,.78],[1,1,1,.8,.26],[.36,.36,.38,1,.34],[.62,.035,.025,.2,.32],[.85,.27,.02,.05,.14],[.02,.021,.024,.2,.22],[.05,.043,.04,0,.72],[.82,.82,.78,0,.4],[.03,.031,.034,.35,.28],[.02,.021,.023,.45,.12],[1,1,1,0,.1],[.01,.01,.01,0,.9]],d8=e=>e.toFixed(4),f8=`const vec3 PC[20]=vec3[20](${u8.map(e=>`vec3(${e.slice(0,3).map(d8)})`)});const vec2 PM[20]=vec2[20](${u8.map(e=>`vec2(${e.slice(3).map(d8)})`)});`;function p8({u:e,coat:t=!1,night:n=!1,accent:r}={}){let i=t?new tf({clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15}):new ef({envMapIntensity:1.15});i.roughness=i.metalness=1,i.defines={...i.defines,CLEAN:1,...e&&{ONE:1}};let a=e??{brakeG:{value:1},glow:{value:n?1.7:.75},accentC:{value:new Y(r??`#0C0D10`)}};return i.onBeforeCompile=n=>{Object.assign(n.uniforms,a),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vIn;varying vec2 vPart;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vIn=position;vPart=uv;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vIn;varying vec2 vPart;uniform float brakeG,glow;uniform vec3 accentC;
#ifdef ONE
uniform vec3 paintC,rimC;uniform float dark,dirt;
#endif
${f8}int pid;vec2 pm;float flake=.5,grime=0.;
float grit(vec3 p){return fract(sin(dot(floor(p),vec3(12.9898,78.233,37.719)))*43758.5453);}`).replace(`#include <color_fragment>`,`pid=int(vPart.x*32.);pm=PM[pid];vec3 body=vec3(1.),acc=accentC,rimT=vec3(.62,.64,.68);
#ifdef ONE
body=paintC;rimT=rimC;
#elif defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)
body=vColor.rgb;
#endif
vec3 pc=PC[pid];
if(pid==0){pc=body;pc=mix(pc,vec3(.36,.27,.19),.16*(1.-smoothstep(.12,.55,vIn.y)));}
else if(pid==13)pc=acc;
else if(pid==9)pc=rimT;
else if(pid==7){vec2 h=vec2(vIn.x+vIn.z,vIn.y)*62.;float w=max(fwidth(h.x),fwidth(h.y));vec2 a=abs(fract(vec2(h.x,h.y+.5*floor(h.x)))-.5);float e=smoothstep(.36-w,.36+w,max(a.x,a.y));pc=mix(pc*.45,vec3(.075),e*(1.-smoothstep(.5,1.4,w)));}
else if(pid==8){float r=length(vIn.yz);float g=smoothstep(.3,.42,abs(fract(vIn.x*17.)-.5));pc*=1.+.5*smoothstep(.0,1.,fract(r*30.))*.4-.45*g;}
else if(pid==10){float r=length(vIn.yz);pc*=.8+.25*sin(r*900.);}
else if(pid==15){vec2 h=vec2(vIn.x*22.,(vIn.y)*30.);vec2 c=floor(h*vec2(1.,1.));vec2 q=fract(h);float k=fract(sin(dot(c,vec2(12.9,78.2)))*43758.5);pc*=1.-.0*k;}
else if(pid==16){vec2 h=vec2(vIn.x+vIn.y,vIn.z)*110.;float w=max(fwidth(h.x),fwidth(h.y));pc*=1.+.8*(step(.5,fract((floor(h.x)+floor(h.y))*.5+.25))-.5)*(1.-smoothstep(.3,1.,w));}
if(pid==0){
// metal flakes in the paint: each speck catches the light its own way, and they blend away with distance
vec3 h=vIn*190.;float far=1.-smoothstep(.5,1.4,max(max(fwidth(h.x),fwidth(h.y)),fwidth(h.z)));flake=mix(.5,grit(h),far);pc*=1.+(flake-.5)*.42+step(.965,flake)*.5;}
diffuseColor.rgb=pc*mix(.65,1.,vPart.y);
#ifdef ONE
{float n=grit(vIn*23.)*.35+grit(vIn*7.)*.65;
// beach sand thrown up by the wheels settles low on the body and on the tyres
grime=dirt*(pid==8||pid==9?.55:(1.-smoothstep(.15,1.05,vIn.y+(n-.5)*.3)))*(.55+.45*n);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.29,.17),grime);}
diffuseColor.rgb*=1.-dark*.97;
#endif`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor=pm.x;roughnessFactor=pm.y;
if(pid==0){metalnessFactor=.52;roughnessFactor=.24+(flake-.5)*.22;}
#ifdef ONE
roughnessFactor=mix(roughnessFactor,.92,grime);metalnessFactor*=1.-grime;
roughnessFactor=mix(roughnessFactor,1.,dark);metalnessFactor*=1.-dark;
#endif`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{vec3 e=vec3(0.);if(pid==5){float face=abs(dot(normal,normalize(vViewPosition)));float rings=.82+.18*sin(vIn.y*310.)*sin((vIn.x+vIn.z)*310.);e=vec3(1.,.95,.86)*glow*(vIn.y>1.42?.4:1.25)*mix(.1,1.,face*face*face*face*face)*rings;}else if(pid==18)e=vec3(.92,.96,1.)*(1.+glow);else if(pid==6)e=vec3(1.,.025,.012)*(.1+.22*glow)*brakeG;else if(pid==12)e=vec3(1.,.32,.02)*.08*glow;
#ifdef ONE
e*=1.-dark;
#endif
totalEmissiveRadiance+=e;}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{float s=vPart.y;reflectedLight.indirectDiffuse*=s;reflectedLight.indirectSpecular*=mix(s*s,1.,.12);}`),t&&(n.fragmentShader=n.fragmentShader.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat*=(pid==0||pid==13||pid==16?1.:0.)`+(e?`*(1.-dark)*(1.-grime*.9)`:``)+`;`))},i.customProgramCacheKey=()=>`car`+!!e+t,i}var m8=e=>e.toFixed(3),h8=[[.8,.8,.8,0,.86],[.72,.7,.65,0,.8],[.42,.13,.06,0,.82],[.2,.235,.26,.85,.06],[.6,.58,.54,0,.5],[.17,.085,.045,0,.62],[.36,.38,.39,.45,.45],[.36,.35,.33,0,.9],[.045,.043,.042,.4,.5],[.42,.43,.44,.6,.4],[.025,.026,.028,0,.42],[.6,.6,.6,0,.5],[.33,.14,.085,0,.92],[.03,.027,.025,0,.95]],g8=`const vec3 HC[14]=vec3[14](${h8.map(e=>`vec3(${e.slice(0,3).map(m8)})`)});const vec2 HM[14]=vec2[14](${h8.map(e=>`vec2(${e.slice(3).map(m8)})`)});`;function _8({night:e,far:t}){let n=new ef({roughness:1,metalness:1});return n.defines={...n.defines,CLEAN:1,...e&&{NIGHT:1},...t&&{FAR:1}},n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vPart;varying vec3 vWn;varying float vId;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPart=uv;vWn=objectNormal;vId=0.;
#ifdef USE_INSTANCING
{mat3 im=mat3(instanceMatrix);vWn=im*(objectNormal/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));vId=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5);}
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vPart;varying vec3 vWn;varying float vId;${g8}int pid;vec2 pm;vec3 wn0,tU,bump;float rnd;
float hh(float n){return fract(sin(n*91.7)*4375.5);}`).replace(`#include <color_fragment>`,`float pu=vPart.x*32.;pid=int(pu);rnd=floor(clamp((fract(pu)-.05)/.9,0.,.999)*20.)/20.;pm=HM[pid];wn0=normalize(vWn);bump=vec3(0.);
tU=abs(wn0.y)>.98?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),wn0));vec3 tV=cross(wn0,tU);
vec2 at=vec2(dot(vRw,tU),dot(vRw,tV));float px=max(fwidth(at.x),fwidth(at.y))+1e-4,id2=hh(rnd*7.3+vId*3.1);
vec3 pc=HC[pid],tint=vec3(1.);
#if defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)
tint=vColor.rgb;
#endif
if(pid==0){pc=mix(tint,vec3(dot(tint,vec3(.33))),.12)*.86;}
if(pid==0||pid==1||pid==7){float a=vn3(vRw*.7),b=vn3(vRw*3.3+5.),s=vn3(vec3(at.x*2.6,vRw.y*.16,at.x*.3+3.)),fl=vRh/3.1;
 pc*=.86+.16*a+.08*b;float wall=1.-abs(wn0.y);
 pc=mix(pc,pc*vec3(.42,.38,.33),wall*smoothstep(.5,.85,s)*(.2+.5*smoothstep(.55,1.,fract(fl)))*(.35+.65*vId));
 pc=mix(pc,vec3(.2,.11,.07),wall*(1.-smoothstep(.05,1.1,vRh+b*.7-.25))*.5);
 bump=tU*(vn3(vRw*9.)-.5)*.10*(1.-smoothstep(.01,.05,px));}
else if(pid==2){float r=length(wn0.xz),v=at.y/.33,u=at.x/.24;float fade=1.-smoothstep(.10,.32,px);float row=fract(v),wv=cos(u*6.2832);
 float k=hh(floor(u)+floor(v)*17.3);pc*=mix(1.,.72+.5*k,fade);pc=mix(pc,vec3(.10,.085,.06),smoothstep(.45,.8,vn3(vRw*.55+2.))*.55);
 pc*=mix(1.,(.62+.38*smoothstep(0.,.16,row))*(.74+.26*wv),fade);bump=(tU*sin(u*6.2832)*.55-tV*smoothstep(.16,0.,row)*.5)*fade;}
else if(pid==3){float c=step(.45,id2);vec2 g=vec2(at.x,vRw.y);vec3 cur=mix(vec3(.62,.52,.40),vec3(.36,.45,.50),hh(id2*9.));cur*=.7+.3*sin(at.x*34.);
 pc=mix(pc,cur*.6,c*.8);pm=mix(pm,vec2(.25,.09),c);}
else if(pid==4){pc=mix(pc,vId<.35?vec3(.13,.075,.045):pc,1.);}
else if(pid==5){float w=hh(vId*5.7);pc=w<.35?pc:w<.55?vec3(.05,.17,.115):w<.75?vec3(.07,.16,.27):w<.88?vec3(.55,.53,.47):vec3(.27,.075,.05);float gr=vn3(vec3(at.x*22.,vRw.y*1.4,3.));pc*=.72+.45*gr;}
else if(pid==6){float w=hh(rnd*4.+vId*9.);pc=w<.4?pc:w<.6?vec3(.10,.23,.36):w<.8?vec3(.13,.29,.2):vec3(.38,.33,.27);float s=at.y/.085,fd=1.-smoothstep(.03,.08,px);pc*=mix(1.,.72+.28*sin(s*6.2832),fd);bump=tV*cos(s*6.2832)*.5*fd;pc=mix(pc,vec3(.2,.085,.035),smoothstep(.55,.9,vn3(vRw*1.6+4.))*.6);}
else if(pid==11){float w=hh(rnd*11.+vId*5.);pc=w<.18?vec3(.62,.05,.04):w<.36?vec3(.03,.2,.42):w<.5?vec3(.75,.48,.03):w<.64?vec3(.03,.3,.17):w<.8?vec3(.7,.68,.62):w<.9?vec3(.32,.07,.3):vec3(.8,.26,.03);pc*=.85+.2*vn3(vRw*1.3);}
else if(pid==12){vec2 b=vec2(at.x/.42+.5*floor(at.y/.24),at.y/.24);vec2 e=abs(fract(b)-.5);float j=smoothstep(.43,.47,max(e.x,e.y))*(1.-smoothstep(.05,.16,px));pc*=.84+.26*hh(floor(b.x)*3.1+floor(b.y)*7.7);pc=mix(pc,pc*.62,j);}
diffuseColor.rgb=pc*mix(.75,1.,vPart.y);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor=pm.x;roughnessFactor=pm.y;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(normal+mat3(viewMatrix)*bump);if(pid==3)normal=normalize(normal+mat3(viewMatrix)*(tU*(hh(rnd*3.+vId)-.5)+vec3(0.,hh(rnd*5.+vId)-.5,0.))*.05);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
#ifdef NIGHT
if(pid==3&&id2>.42){vec3 w=id2>.9?vec3(.55,.75,1.):vec3(1.,.62,.28);totalEmissiveRadiance+=w*(.35+1.1*hh(id2*13.))*(.75+.25*sin(at.x*34.));}
if(pid==11)totalEmissiveRadiance+=diffuseColor.rgb*.9*step(.4,id2);
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.56,.24)*.8*exp(-abs(vRh-2.4)*.5)*smoothstep(.38,.62,vn3(vRw*vec3(.13,0.,.13)))*(1.-step(.5,abs(wn0.y)));
#endif`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{float s=vPart.y;reflectedLight.indirectDiffuse*=mix(.55,1.,s);reflectedLight.indirectSpecular*=pid==3?mix(.6,1.,s):s*s;}`)},n.customProgramCacheKey=()=>`house`+!!e+!!t,n}var v8=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),y8={},b8={},x8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},S8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return x8(y8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?b8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:v8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete b8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(b8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},C8=e=>e().catch(()=>new Promise(e=>setTimeout(e,700)).then(e)),w8=e=>C8(()=>new Promise((t,n)=>{let r=new Image;r.onload=()=>r.decode().then(()=>t(r),()=>t(r)),r.onerror=()=>n(Error(`picture `+e)),r.src=e}));async function T8(e,t,n=4){if(!e)return;let r=new tr(await w8(e));return t&&(r.colorSpace=_t),r.wrapS=r.wrapT=u,r.anisotropy=n,r.keep=r.needsUpdate=!0,r}var E8={},ex={};try{E8=Object.assign({"./real/auto.bin":yv,"./real/banana.bin":bv,"./real/bigred.bin":xv,"./real/boug.bin":Sv,"./real/buggy.bin":Cv,"./real/bus.bin":wv,"./real/bush1.bin":Tv,"./real/bush2.bin":Ev,"./real/church.bin":ey,"./real/concept.bin":ty,"./real/cow.bin":ny,"./real/cow2.bin":ry,"./real/cruise.bin":iy,"./real/dog.bin":ay,"./real/dolfin.bin":oy,"./real/dray.bin":sy,"./real/ember.bin":cy,"./real/fish.bin":ly,"./real/grass.bin":uy,"./real/h_3040.bin":dy,"./real/h_apt.bin":fy,"./real/h_braz.bin":py,"./real/h_euro.bin":my,"./real/h_flor.bin":hy,"./real/h_hotel.bin":gy,"./real/h_market.bin":_y,"./real/h_marla.bin":vy,"./real/h_shop.bin":yy,"./real/h_sobr.bin":by,"./real/h_tin.bin":xy,"./real/h_vill.bin":Sy,"./real/hatch.bin":Cy,"./real/hopper.bin":wy,"./real/hut1.bin":Ty,"./real/hut2.bin":Ey,"./real/kit.bin":e2,"./real/lounger.bin":t2,"./real/manta.bin":n2,"./real/marlin.bin":r2,"./real/marlow.bin":i2,"./real/osprey.bin":a2,"./real/outrig.bin":o2,"./real/p_f1.bin":s2,"./real/p_f2.bin":c2,"./real/p_m1.bin":l2,"./real/p_m2.bin":u2,"./real/p_m3.bin":d2,"./real/p_ride.bin":f2,"./real/packer.bin":p2,"./real/palm1.bin":m2,"./real/palm2.bin":h2,"./real/pickup.bin":g2,"./real/piko.bin":_2,"./real/pilot.bin":v2,"./real/quad.bin":y2,"./real/regent.bin":b2,"./real/rock1.bin":x2,"./real/rock2.bin":S2,"./real/rover.bin":C2,"./real/row.bin":w2,"./real/scooter.bin":T2,"./real/sedan.bin":E2,"./real/shack.bin":e4,"./real/stall.bin":t4,"./real/tea.bin":n4,"./real/tower.bin":r4,"./real/tree1.bin":i4,"./real/tree2.bin":a4,"./real/tree3.bin":o4,"./real/tusk.bin":s4,"./real/umbrella.bin":c4,"./real/vesper.bin":l4,"./real/warden.bin":u4,"./real/zenith.bin":d4}),ex=Object.assign({"./real/auto_c.webp":f4,"./real/auto_p.webp":p4,"./real/autof_c.webp":m4,"./real/autof_p.webp":h4,"./real/banana_c.webp":g4,"./real/banana_p.webp":_4,"./real/boug_c.webp":v4,"./real/boug_p.webp":y4,"./real/bus_c.webp":b4,"./real/bus_p.webp":x4,"./real/busf_c.webp":S4,"./real/busf_p.webp":C4,"./real/bush1_c.webp":w4,"./real/bush2_c.webp":T4,"./real/church_c.webp":E4,"./real/church_p.webp":e3,"./real/churchf_c.webp":t3,"./real/churchf_p.webp":n3,"./real/cow2_c.webp":r3,"./real/cow2_p.webp":i3,"./real/cow2f_c.webp":a3,"./real/cow2f_p.webp":o3,"./real/cow_c.webp":s3,"./real/cow_p.webp":c3,"./real/cowf_c.webp":l3,"./real/cowf_p.webp":u3,"./real/cruise_c.webp":d3,"./real/cruise_p.webp":f3,"./real/cruisef_c.webp":p3,"./real/cruisef_p.webp":m3,"./real/dog_c.webp":h3,"./real/dog_p.webp":g3,"./real/dogf_c.webp":_3,"./real/dogf_p.webp":v3,"./real/fish_c.webp":y3,"./real/fish_p.webp":b3,"./real/fishf_c.webp":x3,"./real/fishf_p.webp":S3,"./real/grass_c.webp":C3,"./real/hut1_c.webp":w3,"./real/hut1_p.webp":T3,"./real/hut1f_c.webp":E3,"./real/hut1f_p.webp":e6,"./real/hut2_c.webp":t6,"./real/hut2_p.webp":n6,"./real/hut2f_c.webp":r6,"./real/hut2f_p.webp":i6,"./real/lounger_c.webp":a6,"./real/lounger_p.webp":o6,"./real/loungerf_c.webp":s6,"./real/loungerf_p.webp":c6,"./real/outrig_c.webp":l6,"./real/outrig_p.webp":u6,"./real/outrigf_c.webp":d6,"./real/outrigf_p.webp":f6,"./real/p_f1_c.webp":p6,"./real/p_f2_c.webp":m6,"./real/p_m1_c.webp":h6,"./real/p_m2_c.webp":g6,"./real/p_m3_c.webp":_6,"./real/p_ride_c.webp":v6,"./real/palm1_c.webp":y6,"./real/palm2_c.webp":b6,"./real/pickup_c.webp":x6,"./real/pickup_p.webp":S6,"./real/pickupf_c.webp":C6,"./real/pickupf_p.webp":w6,"./real/pilot_c.webp":T6,"./real/pilot_p.webp":E6,"./real/pilotf_c.webp":eb,"./real/pilotf_p.webp":tb,"./real/rock1_c.webp":nb,"./real/rock2_c.webp":rb,"./real/row_c.webp":ib,"./real/row_p.webp":ab,"./real/rowf_c.webp":ob,"./real/rowf_p.webp":sb,"./real/scooter_c.webp":cb,"./real/scooter_p.webp":lb,"./real/scooterf_c.webp":ub,"./real/scooterf_p.webp":db,"./real/shack_c.webp":fb,"./real/shack_p.webp":pb,"./real/shackf_c.webp":mb,"./real/shackf_p.webp":hb,"./real/stall_c.webp":gb,"./real/stall_p.webp":_b,"./real/stallf_c.webp":vb,"./real/stallf_p.webp":yb,"./real/tea_c.webp":bb,"./real/tea_p.webp":xb,"./real/teaf_c.webp":Sb,"./real/teaf_p.webp":Cb,"./real/tower_c.webp":wb,"./real/tower_p.webp":Tb,"./real/towerf_c.webp":Eb,"./real/towerf_p.webp":e8,"./real/tree1_c.webp":t8,"./real/tree2_c.webp":n8,"./real/tree3_c.webp":r8,"./real/umbrella_c.webp":i8,"./real/umbrella_p.webp":a8,"./real/umbrellaf_c.webp":o8,"./real/umbrellaf_p.webp":s8})}catch{}var tx={},nx={};function rx(e){let t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),r={},i=4+t;for(let t of n.parts){let{v:n,i:a}=t,o=(t,r,a,o,s=0)=>{for(let c=0,l=0,u=a;c<n;c++,u+=r){let r=e[i+c]|e[i+n+c]<<8;l=l+(r>>>1^-(r&1))<<16>>16,t[u]=(o<0?l:l&65535)*Math.abs(o)+s}i+=n*2},s=new Float32Array(n*3),c=new Float32Array(n*2),l=new Float32Array(n*3),u=new(n>65535?Uint32Array:Uint16Array)(a);for(let e=0;e<3;e++)o(s,3,e,t.s[e]/t.q[e],t.lo[e]);for(let e=0;e<2;e++)o(c,2,e,1/4095);for(let e=0;e<3;e++)o(l,3,e,-1/127);for(let t=0,n=0;t<a;t++){let r=e[i+t]|e[i+a+t]<<8;u[t]=n-r,r||n++}i+=a*2;let d=new _o;d.setAttribute(`position`,new Ea(s,3)),d.setAttribute(`normal`,new Ea(l,3)),d.setAttribute(`uv`,new Ea(c,2)),d.setIndex(new Ea(u,1)),d.keep=!0,r[t.n]=d}return r.body&&(r.body.computeBoundingBox(),n.size=r.body.boundingBox.getSize(new K).toArray(),n.size[1]=r.body.boundingBox.max.y),{...n,geo:r}}var ix=e=>!!E8[`./real/${e}.bin`],ax=e=>tx[e],ox=new _o;for(let[e,t]of[[`position`,3],[`normal`,3],[`uv`,2]])ox.setAttribute(e,new Ea(new Float32Array(3*t),t));ox.setIndex([0,1,2]);var sx={size:[1,1,1],geo:{body:ox,bodyFar:ox}},cx=e=>tx[e]??sx,lx=(e,t)=>Promise.all([...new Set(e)].filter(ix).map(e=>(nx[e]??=Promise.all([(e=>C8(async()=>{let t=await fetch(e);if(!t.ok)throw Error(`file `+t.status);if(globalThis.DecompressionStream)return new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let{gunzipSync:n}=await S8(async()=>{let{gunzipSync:e}=await import(`./fflate.module-CeMQ-ZwX.js`);return{gunzipSync:e}},[],import.meta.url);return n(new Uint8Array(await t.arrayBuffer()))}))(E8[`./real/${e}.bin`]).then(rx),T8(ex[`./real/${e}_c.webp`],!0),T8(ex[`./real/${e}_p.webp`]),T8(ex[`./real/${e}f_c.webp`],!0),T8(ex[`./real/${e}f_p.webp`])]).then(([t,n,r,i,a])=>tx[e]={...t,map:n,info:r,map2:i??n,info2:a??r}).catch(t=>{throw delete nx[e],t})).catch(e=>{if(!t)throw e}))),ux={};function dx(e,t,n,r=[0,0,0],i=0){let a=[e,t,n,r,i].join(`|`),o=cx(e);if(ux[a])return ux[a];let s=o.size,c=t===`far`&&o.geo.body?fx(o,`Far`):o.geo.body?fx(o,``):o.geo[t].clone(),l=Array.isArray(n)?n.map((e,t)=>e/s[t]):[0,1,2].map(()=>n/Math.max(...s));return c.scale(...l),i&&c.rotateY(i),c.translate(...r),tx[e]&&(c.keep=!0,ux[a]=c),c}function fx(e,t){if(!e.geo.wheel)return e.geo[`body`+t].clone();let n=(n,r,i,a)=>{let o=e.geo[`wheel`+t].clone();return a&&o.rotateY(Math.PI),o.scale(i/e.wr*(r<0?e.ww??1:1),i/e.wr,i/e.wr).translate(n,i,r)};return c8([e.geo[`body`+t].clone(),n(e.tr,e.af,e.wr),n(-e.tr,e.af,e.wr,1),n(e.tr2,e.ab,e.wr2),n(-e.tr2,e.ab,e.wr2,1)])}function px(e,{night:t,far:n,lit:r=t,dusk:i,...a}={}){let o=cx(e);if(o.smith)return Object.assign(p8({night:i,accent:e===`hopper`?`#E9B21C`:void 0}),{name:e});if(o.house)return Object.assign(_8({night:t,far:n}),{name:e});let s=n?{...o,map:o.map2,info:o.info2}:o,c=!!s.alpha,l=new ef({map:s.map,roughness:s.info?1:c?.7:.86,metalness:+!!s.info,...s.info&&{roughnessMap:s.info,metalnessMap:s.info},...c&&{alphaTest:.4,alphaToCoverage:!0,side:2},...a});if(l.name=e,l.shade=function(e){if(hx(e))return _x[e]??=(()=>{let t=new nf(tx[e].alpha?{map:tx[e].map,alphaTest:.4,side:2}:{});return t.onBeforeCompile=t=>gx(t,e),t.customProgramCacheKey=()=>`shade`+vx(e),t.keep=!0,t})()}(e),l.defines={...l.defines,...c&&{LEAF:1},...r&&{LIT:1},...e.startsWith(`p_`)&&{SKIN:1,CLEAN:1}},l.onBeforeCompile=t=>{gx(t,e),r&&(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;varying float vUpN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 at4=vec4(transformed,1.);
#ifdef USE_INSTANCING
at4=instanceMatrix*at4;
#endif
vAt=(modelMatrix*at4).xyz;vUpN=objectNormal.y;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;varying float vUpN;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {vec3 cell=floor(vAt/vec3(2.4,2.9,2.4));float h=fract(sin(dot(cell,vec3(12.98,78.23,37.7)))*43758.5),l=dot(diffuseColor.rgb,vec3(.3,.6,.1));
        float win=(1.-smoothstep(.13,.3,l))*(1.-smoothstep(1.8,2.6,diffuseColor.r/max(diffuseColor.b,.004)))*(1.-step(.35,abs(vUpN)));totalEmissiveRadiance+=vec3(1.,.6,.25)*step(.5,h)*win*(1.1+1.6*h)
        #ifdef USE_COLOR
        *(1.-mk)
        #endif
        ;
        #ifdef USE_FOG
        // lamps beside doors and under roofs warm the walls
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.56,.24)*1.1*exp(-abs(vRh-2.4)*.5)*smoothstep(.38,.62,vn3(vAt*vec3(.13,0.,.13)))*(1.-step(.5,abs(vUpN)));
        #endif
        }`)),s.info&&(t.fragmentShader=t.fragmentShader.replace(`#include <color_fragment>`,`#ifdef USE_COLOR
float mk=texture2D(roughnessMap,vRoughnessMapUv).r;diffuseColor.rgb*=mix(vec3(1.),vColor.rgb*4.6,mk);
#endif`))},e===`shack`){let e=l.onBeforeCompile;l.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace(`#include <alphamap_fragment>`,`{vec3 c=diffuseColor.rgb;diffuseColor.rgb=mix(c,dot(c,vec3(.2126,.7152,.0722))*vec3(1.4,1.,.56),smoothstep(.8,.96,c.g/max(c.r,.001)));}`)}}return l.customProgramCacheKey=()=>`real`+!!s.info+!!r+vx(e)+(e===`shack`),l}var mx={value:0},hx=e=>{let t=`
vec3 lv=position;float lph=0.;mat3 li=mat3(1.);
#ifdef USE_INSTANCING
lph=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5);li=mat3(instanceMatrix);
#endif
`;return tx[e]?.alpha?{place:`{${t}float g=.55+.45*sin(now*.45+instAt.x*.02+instAt.y*.013),h=max(lv.y,0.),r=length(lv.xz);
vec3 wd=vec3(.8,0.,.6)*li;wd/=max(length(wd),.001);
transformed+=wd*(min(h*h*.0021,h*.03)*(g*1.3+.5*sin(now*1.25+lph*6.3)));
float fl=r*.045*(.4+g);transformed+=vec3(sin(now*2.7+lv.y*1.7+lph*9.),sin(now*3.3+lv.x*2.3+lv.z*1.9+lph*7.)*1.3,cos(now*2.4+lv.x*1.9))*fl*smoothstep(.15,.8,r);}`}:e===`p_m3`||e===`p_f2`?{turn:`${t}float wu=fract(now*.078+lph)*2.,ws=fract(wu),wa=3.14159*(floor(wu)+smoothstep(.92,1.,ws));mat2 wr=mat2(cos(wa),-sin(wa),sin(wa),cos(wa));`,place:`{float c=cos(now*6.1+lph*40.),e=sin(now*6.1+lph*40.),x=lv.x,y=lv.y,sd=smoothstep(-.03,.03,x)*2.-1.;
float am=smoothstep(.68,.74,y)*(1.-smoothstep(1.3,1.42,y))*max(smoothstep(.165,.2,abs(x)),(1.-step(0.,x))*smoothstep(.2,.26,lv.z));
float lg=(1.-smoothstep(.72,.95,y))*(1.-am);
transformed.z+=sd*.33*(.93-min(y,.93))*(c-1.)*lg;
transformed.y+=.13*max(0.,-e*sd)*(1.-smoothstep(.1,.75,y))*lg+.022*(1.-abs(c))*smoothstep(.6,.95,y);
transformed.z+=sd*.39*max(0.,1.4-y)*(1.-c)*am;
transformed.xz=wr*transformed.xz;transformed.z+=(wu<1.?ws*2.-1.:1.-ws*2.)*${4 .toFixed(1)};}`}:e.startsWith(`p_`)&&e!==`p_ride`?{place:`{${t}float y=max(lv.y,0.),b=now*(.8+lph*.5)+lph*30.;transformed.x+=y*(.016*sin(b)+.007*sin(b*2.3));transformed.z+=y*.011*cos(b*.77);
float up=smoothstep(1.3,1.95,y)*smoothstep(.22,.5,abs(lv.x));transformed.x+=up*.13*sin(now*7.+lph*20.);transformed.y+=up*.10*cos(now*7.+lph*20.+lv.x);
transformed.y+=${e===`p_m2`?`abs(sin(now*4.5+lph*20.))*.09`:`0.`};}`}:null};function gx(e,t){let n=hx(t);n&&(e.uniforms.now=mx,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float now;`).replace(`void main() {`,`void main() {
vec2 instAt=vec2(0.);
#ifdef USE_INSTANCING
instAt=instanceMatrix[3].xz;
#endif
${n.turn??``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>`+(n.turn?`
objectNormal.xz=wr*objectNormal.xz;`:``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+n.place))}var _x={},vx=e=>tx[e]?.alpha?`leaf`:e===`p_m3`||e===`p_f2`?`walk`:e===`p_m2`?`wave`:e.startsWith(`p_`)&&e!==`p_ride`?`idle`:``,yx=`h_braz h_vill h_flor h_euro h_sobr h_marla h_3040 h_tin h_market h_shop h_apt h_hotel church shack hut1 hut2 palm1 palm2 banana tree1 tree2 tree3 bush1 bush2 grass boug rock1 rock2 p_m1 p_f1 p_m2 p_f2 p_m3 p_ride cow cow2 dog row outrig umbrella lounger dolfin tower fish sedan hatch auto scooter bus pickup pilot dray hopper`.split(` `),bx={marlow:`27`,hopper:`03`,dray:`44`,piko:`8`,vesper:`15`,warden:`77`,regent:`61`,bigred:`9`,zenith:`1`,ember:`12`},xx={marlow:[[.86,.64,.12,.46],[0,.915,1,.5]],hopper:[[.86,.62,.5,.4],[0,.925,1.05,.5]],dray:[[.87,.72,.1,.52],[0,1.93,-.4,.7]],piko:[[.82,.56,.1,.4],[0,.77,.98,.44]],vesper:[[.87,.52,.1,.42],[0,.76,1.02,.5]],warden:[[.9,.64,.1,.5],[0,.94,1.15,.52]],regent:[[.88,.4,.05,.36],[0,.57,1.2,.5]],bigred:[[.93,.36,-.1,.32],[0,.4,1.45,.46]],zenith:[[.86,.4,.1,.34],[0,.51,1.35,.46]],ember:[[0,.52,1.55,.26]]},Sx=(e,t,n,r,i,a,o,s,c,l)=>({name:e,cls:t,kind:n,top:r,accel:i,grip:a,brake:o,price:s,paint:c,text:l}),Q={marlow:Sx(`Poi`,`STREET`,`road`,190,7,13,16,0,`OCEAN`,`A rally hatchback. Loves sand, forgives mistakes.`),hopper:Sx(`Kali Pili`,`STREET`,`road`,185,7.6,12.4,16,5e3,`MIDNIGHT`,`A black and yellow Goan taxi, tuned for racing.`),dray:Sx(`Tempo`,`STREET`,`road`,198,7,12.4,15,7e3,`MIDNIGHT`,`The black tempo you see all over Goa, with a race engine.`),piko:Sx(`Choriz`,`SPORT`,`road`,235,9.6,15.6,19,15e3,`ROSSO`,`A tiny, spicy coupe that sticks to corners.`),vesper:Sx(`Cafreal`,`SPORT`,`road`,250,9,15,19,22e3,`LIME`,`A wide GT racer that is good at everything.`),warden:Sx(`Xacuti`,`SPORT`,`road`,245,9.4,14.6,20,28e3,`SUNSET`,`A big V8 touring car. Loud, heavy and quick.`),regent:Sx(`Solkadhi`,`SUPER`,`road`,290,11.2,16.6,22,6e4,`ROSE`,`A long-tail endurance racer for fast straights.`),ember:Sx(`Vindaloo`,`SUPER`,`road`,310,12.2,18,24,9e4,`ROSSO`,`An open-wheel formula car. The hottest dish here.`),bigred:Sx(`Recheado`,`SUPER`,`road`,300,13.4,15.8,21,1e5,`SNOW`,`A closed-roof prototype built for 24-hour races.`),zenith:Sx(`Sunshine One`,`SUPER`,`road`,325,12.6,18.8,25,12e4,`LEMON`,`The fastest car in the game.`),rover:Sx(`Susegad`,`STREET`,`sand`,165,7.2,12.4,15,0,`FOREST`,`An open-top beach jeep. Relaxed, but never slow.`),packer:Sx(`Packer`,`STREET`,`sand`,175,8,12,15,8e3,`OCEAN`,`Strong acceleration with a heavy feel.`),quad:Sx(`Kokum`,`SPORT`,`sand`,200,10.2,13.6,17,16e3,`ROSE`,`A tiny quad bike that jumps out of corners.`),tusk:Sx(`Tusk`,`SPORT`,`sand`,220,9.6,14,18,24e3,`GRAPHITE`,`Pulls hard out of slow corners.`),buggy:Sx(`Bebinca`,`SUPER`,`sand`,265,12.4,15.6,21,75e3,`LEMON`,`A wild dune buggy with giant rear wheels.`),dolfin:Sx(`Dolfin`,`STREET`,`water`,150,7,10.6,12,0,`SNOW`,`A friendly water scooter for your first waves.`),marlin:Sx(`Marlin`,`SPORT`,`water`,190,9.2,12,14,18e3,`SUNSET`,`Long, sharp and quick across the bay.`),manta:Sx(`Manta`,`SUPER`,`water`,225,11.6,13.4,16,65e3,`VIOLET`,`Flat, wide and glued to the water.`),osprey:Sx(`Osprey`,`SUPER`,`water`,240,11,12.8,15,85e3,`ROSSO`,`A roaring speedboat with a huge wake.`)},Cx=Object.keys(Q),wx=e=>Cx.filter(t=>Q[t].kind===e),Tx={road:`marlow`,sand:`rover`,water:`dolfin`},Ex=Object.values(Tx),e5={SUNSET:`#FF7A2F`,ROSSO:`#D9252A`,LEMON:`#FFD21F`,LIME:`#7ED321`,FOREST:`#1E7A46`,OCEAN:`#1F6FEB`,VIOLET:`#7B4DFF`,ROSE:`#FF5C9A`,SNOW:`#F2F4F7`,SILVER:`#A9B1BD`,GRAPHITE:`#3B4252`,MIDNIGHT:`#161B2E`},t5={DARK:`#3A3F4A`,STEEL:`#C5CBD6`,GOLD:`#D6A93A`,WHITE:`#FFFFFF`},n5={ENGINE:[`top`,.02],TURBO:[`accel`,.04],TYRES:[`grip`,.025],BRAKES:[`brake`,.05]},r5={STREET:[1e3,2e3,4e3],SPORT:[3e3,6e3,12e3],SUPER:[8e3,16e3,32e3]};function i5(e,t={}){let n=Q[e],r={};for(let[e,[i,a]]of Object.entries(n5))r[i]=n[i]*(1+a*(t[e]||0));return r.rating=Math.round(r.top*1.2+r.accel*20+r.grip*15+r.brake*5),r}var a5=1.55,o5=(e,t)=>{let n=i5(e,t);return{top:n.top/3.6,accel:n.accel,grip:n.grip*a5,brake:n.brake,nitroTime:4}},s5={packer:{L:2.2,wr:.39,tr:.82,af:1.4,ab:-1.28},tusk:{L:2.1,wr:.43,tr:.84,af:1.3,ab:-1.28},rover:{L:1.95,wr:.42,tr:.82,af:1.2,ab:-1.2},quad:{L:1.2,wr:.36,tr:.62,af:.85,ab:-.85},buggy:{L:1.95,wr:.5,tr:.92,af:1.35,ab:-1.15},dolfin:{L:1.6,wr:.3,tr:.4,af:1,ab:-1.6},marlin:{L:1.85,wr:.3,tr:.4,af:1,ab:-1.85},manta:{L:2.2,wr:.3,tr:.4,af:1,ab:-2},osprey:{L:2.6,wr:.3,tr:.4,af:1,ab:-2.6},marlow:{L:1.98,wr:.35,tr:.86,af:1.28,ab:-1.24},hopper:{L:2.12,wr:.35,tr:.86,af:1.32,ab:-1.28},dray:{L:1.98,wr:.36,tr:.86,af:1.45,ab:-1.3},piko:{L:1.92,wr:.35,tr:.85,af:1.2,ab:-1.14},vesper:{L:2.26,wr:.36,tr:.9,af:1.4,ab:-1.3},warden:{L:2.34,wr:.37,tr:.89,af:1.45,ab:-1.38},regent:{L:2.5,wr:.36,tr:.91,af:1.45,ab:-1.38},bigred:{L:2.42,wr:.36,tr:.9,af:1.42,ab:-1.4},zenith:{L:2.4,wr:.37,tr:.92,af:1.45,ab:-1.36},ember:{L:2.55,wr:.36,tr:.86,af:1.62,ab:-1.42}},c5={},l5=new li,u5={dolfin:{rider:[0,.06,-.32],sink:.27},marlin:{rider:[0,.06,-.36],sink:.27},manta:{sink:.3},osprey:{sink:.6},quad:{rider:[0,.14,-.3]}},d5={hopper:`#E9B21C`,vesper:`#8A1016`,zenith:`#8A1016`},f5={},p5={vesper:`concept`,zenith:`concept`},m5=new Set([`marlow`,`hopper`,`dray`,`piko`,`warden`,`regent`,`bigred`]),h5=new Set([...m5,`packer`,`tusk`]),g5=e=>p5[e]??e,_5=e=>!!p5[e]||h5.has(e),v5=e=>ax(g5(e))&&(!_5(e)||ax(`kit`)),y5=e=>lx([...e.map(g5),...e.some(_5)?[`kit`]:[],`p_ride`]),b5={},x5,S5,C5;function w5(e,t){if(!x5){let e=new Uint8Array(16384),t=(e,t)=>Math.min(1,(1-Math.abs((e+.5)/32-1))/t);for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=t(r,.5)*t(n,.3);e[(n*64+r)*4+3]=190*i*i*(3-2*i)}let n=new Ss(e,64,64);n.magFilter=n.minFilter=g,n.needsUpdate=!0,x5=new hd(1,1).rotateX(-Math.PI/2),S5=new ns({map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})}if(!e)return[x5,S5];C5??=Object.assign(S5.clone(),{color:new Y(`#04222B`),opacity:.62});let n=new bs(x5,t?C5:S5);return n.scale.set(t?2.1:2.9,1,e*2+(t?.5:1.1)),n.position.y=.05,n}function T5(e,{paint:t,rim:n=t5.STEEL,shadow:r=!0,silhouette:i=!1,shiny:a=!1,night:o=!1,under:s=!0,hero:c=a}={}){let l=s5[e],u=u5[e]??{},d={paintC:{value:new Y(`#fff`)},rimC:{value:new Y(`#ccc`)},accentC:{value:new Y(`#111`)},glow:{value:o?1.7:.75},brakeG:{value:1},dark:{value:+!!i},dirt:{value:0}},f={},p=new ui,m=new ui,h,g,_,v,y,b,x=1,S,C=1,w=[0,0];p.rotation.order=`YXZ`,m.position.y=-(u.sink??0),p.add(m),s&&p.add(w5(l.L,Q[e].kind===`water`));let T=()=>{let t=ax(g5(e));if(!S&&v5(e)){if(b=function(e,t,n){let r=ax(`kit`);return!_5(e)||!r?t:b5[e+n]??=(()=>{let i={...t.geo};if(p5[e]||m5.has(e)){let a=p5[e]?1:t.wr/r.wr,o=e=>{if(a===1)return e;let t=e.clone().scale(a,a,a);return t.keep=!0,t};Object.assign(i,{wheel:o(n?r.geo.wheel:r.geo.wheelMid),wheelFar:o(r.geo.wheelFar),caliper:o(r.geo.caliper)})}return p5[e]?n?i.cabin=r.geo.cabin:Object.assign(i,{body:t.geo.bodyMid,glass:null}):n&&Object.assign(i,function(e,t){let n=e.attributes.uv,r=e.attributes.position,i=e.index.array,a=[],o=[],s=new sa,c=new K;for(let e=0;e<i.length;e+=3){let t=Math.floor(n.getX(i[e])*32)===1&&r.getY(i[e])>.75;if((t?o:a).push(i[e],i[e+1],i[e+2]),t)for(let t=0;t<3;t++)s.expandByPoint(c.fromBufferAttribute(r,i[e+t]))}if(!o.length||!t)return{};let l=t=>{let n=new _o;for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setIndex(t),n.keep=!0,n};t.computeBoundingBox();let u=t.boundingBox,d=s.max.x-s.min.x,f=s.max.z-s.min.z,p=s.max.y-s.min.y,m=Math.min(d*.94/(u.max.x-u.min.x),f*1.1/(u.max.z-u.min.z)),h=t.clone().scale(m,m,m);return h.translate(0,s.min.y+p*.66-u.max.y*m,s.max.z-f*.12-u.max.z*m),h.keep=!0,{body:l(a),glass:l(o),cabin:h}}(t.geo.body,r.geo.cabin)),{...t,geo:i}})()}(e,t,c&&!i),x=l.L/b.L||1,f.car=p8({u:d,coat:a}),h=new bs(b.geo.body,f.car),h.scale.setScalar(x),m.add(h),b.geo.glass&&(f.car.side=2),b.geo.cabin&&(y=new bs(b.geo.cabin,f.car),h.add(y)),b.geo.glass&&(f.glass=new ef({color:`#0D151C`,metalness:.75,roughness:.04,envMapIntensity:1.9,transparent:!0,opacity:.55,depthWrite:!1}),v=new bs(b.geo.glass,f.glass),h.add(v)),b.geo.wheel){g=new ic(b.geo.wheel,f.wheel=p8({u:d}),4),g.frustumCulled=!1,p.add(g),b.geo.caliper&&(_=new ic(b.geo.caliper,f.wheel,4),_.frustumCulled=!1,p.add(_)),Object.assign(E,{wheelR:b.wr*x,axleBack:b.ab*x,track:b.tr*x});let n=h5.has(e)?t:b,r=n.geo.body===t.geo.body,a=!i&&(f5[e+(r?``:`-`)]??={g:function(e,t,n){let r=t.geo.body.attributes.position.array,i=t.geo.body.index.array,a=[];for(let[o,,s,c]of xx[e]??[])for(let e of o?[1,-1]:[0]){let[o,l,u]=e?[2,1,0]:[0,2,1],d=e||1,f=new hd(c*.92,c*.92,6,6),p=f.attributes.position,m=Array.from({length:p.count},(r,i)=>e?[(s*.6-e*p.getX(i))/n,t.size[1]*.42+p.getY(i)/n]:[-p.getX(i)/n,(s+p.getY(i))/n]),h=m.map(()=>-9),g=c/n,[_,v]=e?[s*.6/n,t.size[1]*.42]:[0,s/n];for(let e=0;e<i.length;e+=3){let t=i[e]*3,n=i[e+1]*3,a=i[e+2]*3,s=r[t+o],c=r[t+l];if(Math.abs(s-_)>g*3||Math.abs(c-v)>g*3)continue;let f=r[n+o]-s,p=r[n+l]-c,y=r[a+o]-s,b=r[a+l]-c,x=f*b-p*y;Math.abs(x)<1e-12||m.forEach(([e,i],o)=>{let l=((e-s)*b-(i-c)*y)/x,m=(f*(i-c)-p*(e-s))/x;l<-1e-4||m<-1e-4||l+m>1.0002||(h[o]=Math.max(h[o],d*(r[t+u]+l*(r[n+u]-r[t+u])+m*(r[a+u]-r[t+u]))))})}let y=Math.min(...h),b=Math.max(...h);y<-1||b-y>(e?.09:.16)||(m.forEach(([t,r],i)=>e?p.setXYZ(i,e*(h[i]*n+.012),r*n,t*n):p.setXYZ(i,t*n,h[i]*n+.012,r*n)),f.computeVertexNormals(),a.push(f))}return a.length?c8(a):null}(e,n,x)}).g;a&&m.add(new bs(a,f.num=new ef({map:function(e){return c5[e]??=(()=>{let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=new al(t),i=()=>{n.clearRect(0,0,128,128),n.fillStyle=`#fff`,n.beginPath(),n.arc(64,64,60,0,7),n.fill(),n.fillStyle=`#0E0E10`,n.font=`700 76px Ubuntu, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,61,69),r.needsUpdate=!0};return i(),document.fonts?.load(`700 76px Ubuntu`).then(i).catch(()=>{}),r.colorSpace=_t,r.anisotropy=4,r})()}(bx[e]),transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})))}if(u.rider&&ax(`p_ride`)&&!i){let e=ax(`p_ride`),t=new bs(e.geo.near,f.man=new ef({map:e.map,roughness:.8}));t.position.set(...u.rider),t.castShadow=r,m.add(t)}for(let e of[h,g])e&&(e.castShadow=e.receiveShadow=r);E.roll(...w),C<1&&E.setOpacity(C)}},E={id:e,kind:Q[e].kind,root:p,body:m,wheelR:l.wr,L:l.L,axleBack:l.ab,track:l.tr,lean:0,dip:0,roll(e,t){if(w=[e,t],g){for(let n=0;n<4;n++){let r=n<2,i=n%2,a=r?b.wr:b.wr2,o=(r?b.tr:b.tr2)*x;l5.position.set(i?-o:o,a*x,(r?b.af:b.ab)*x),l5.rotation.set(i?-e:e,(r?t:0)+(i?Math.PI:0),0,`YXZ`),l5.scale.setScalar(a/b.wr*x),r||(l5.scale.x*=b.ww),l5.updateMatrix(),g.setMatrixAt(n,l5.matrix),_&&(l5.rotation.set(i?Math.PI:0,(r?t:0)+(i?Math.PI:0),0,`YXZ`),l5.updateMatrix(),_.setMatrixAt(n,l5.matrix))}g.instanceMatrix.needsUpdate=!0,_&&(_.instanceMatrix.needsUpdate=!0)}},small(e){h&&(g&&(g.geometry=e?b.geo.wheelFar:b.geo.wheel),_&&(_.visible=!e),v&&(v.visible=!e),y&&(y.visible=!e),h.geometry=e?b.geo.bodyFar:b.geo.body)},setPaint(t){let n=d.paintC.value.set(t).getHSL({});d.paintC.value.setHSL(n.h,n.s*.86,n.l*.88),d.accentC.value.set(d5[e]??(n.l<.3?`#D9DCE0`:`#0C0D10`))},setRim(e){d.rimC.value.set(e)},setOpacity(e){C=e;for(let t of Object.values(f)){let n=e<1||t===f.num||t===f.glass;t.transparent!==n&&(t.transparent=n,t.needsUpdate=!0),t.opacity=t===f.glass?e*.55:e}},brake(e){d.brakeG.value=e?4:1},soil(e){d.dirt.value=Math.max(0,Math.min(.85,d.dirt.value+e))},dispose(){S=!0,p.removeFromParent(),g?.dispose(),_?.dispose();for(let e of Object.values(f))e.dispose()}};return E.setPaint(t||e5[Q[e].paint]),E.setRim(n),v5(e)?T():y5([e]).then(T,()=>{}),E}var E5={baga:{road:{width:15,p:[[-94.9,-330,1.5,1],[-88.6,-316.4,1.5,1],[-82.2,-302.8,1.5,1],[-75.9,-289.2,1.5,1],[-69.5,-275.6,1.5,1],[-63.1,-262,1.5,1],[-56.7,-248.4,1.5,1],[-50.4,-234.8,1.5,1],[-44,-221.1,1.5,1],[-37.6,-207.5,1.5,1],[-31.3,-193.9,1.5,1],[-25.1,-180.2,1.5,1],[-19.3,-166.4,1.5,1],[-13.9,-152.4,1.5,1],[-8.8,-138.2,1.5,1],[-3.8,-124.1,1.5,1],[1.2,-109.9,1.5,1],[6.2,-95.7,1.5,1],[11.2,-81.6,1.5,1],[16.2,-67.4,1.5,1],[21.2,-53.2,1.5,1],[26.2,-39.1,1.5,1],[31.2,-24.9,1.5,1],[36.2,-10.7,1.5,1],[41,3.5,1.5,1],[45.7,17.8,1.5,1],[50.4,32.1,1.5,1],[55,46.4,1.5,1],[59.6,60.7,1.5,1],[64.3,75,1.5,1],[68.9,89.3,1.5,1],[73.5,103.6,1.5,1],[78.1,117.9,1.51,1],[82.8,132.1,1.53,1],[87.8,146.1,1.57,1],[93.9,159.2,1.64,1],[102.3,170.4,1.77,1],[113.3,179.4,1.98,1],[125.9,186.5,2.29,0],[139.2,191.1,2.71,0],[153.1,192.2,3.26,0],[167.4,190.4,3.91,0],[181.9,187.2,4.63,0],[196.5,183.7,5.39,0],[211.1,180.3,6.16,0],[225.8,177,6.9,0],[240.5,174,7.6,0],[255.2,171.3,8.24,0],[269.8,169.2,8.81,0],[283.7,168.9,9.33,0],[296.9,171.1,9.78,0],[309.5,174.5,10.18,0],[322.4,176.1,10.51,0],[335.1,174.3,10.79,0],[346,169.3,11.02,0],[353.9,161.4,11.19,0],[358.2,151,11.33,0],[359.2,138.4,11.43,0],[357.7,124.4,11.5,0],[355.2,109.9,11.54,0],[352.3,95.2,11.58,0],[349.2,80.4,11.6,0],[346.1,65.8,11.61,0],[342.8,51.1,11.61,0],[340.2,36.5,11.6,0],[339,21.7,11.59,0],[339.4,7,11.58,0],[340.3,-7.6,11.55,0],[340.3,-21.3,11.52,0],[340.2,-33.4,11.48,0],[341.7,-43.5,11.43,0],[346.2,-51.6,11.39,0],[354.2,-57.8,11.34,0],[365.4,-62.1,11.29,0],[378.9,-65,11.23,0],[393.4,-67.3,11.18,0],[408.3,-69.3,11.11,0],[423.2,-71,11.04,0],[438.1,-72.5,10.96,0],[452.6,-74.3,10.85,0],[466,-77.2,10.74,0],[477.2,-81.9,10.61,0],[485.3,-89.3,10.47,0],[490.2,-99.3,10.32,0],[492.4,-111.6,10.18,0],[492.8,-124.9,10.06,0],[491.7,-137.7,9.95,0],[490.4,-148.5,9.86,0],[490,-155.7,9.79,0],[490.3,-159.3,9.74,0],[490.9,-161,9.7,0],[491.6,-161.8,9.68,0],[492.4,-162.5,9.66,0],[493.4,-163.9,9.65,0],[494.5,-167,9.63,0],[495.4,-173.5,9.62,0],[495.6,-184.2,9.6,0],[494.2,-197.6,9.57,0],[490.7,-211.7,9.54,0],[485,-225.1,9.49,0],[476.9,-237.4,9.44,0],[467.4,-248.8,9.37,0],[457.3,-259.9,9.3,0],[447.1,-270.9,9.21,0],[436.7,-281.7,9.13,0],[426.1,-292.3,9.05,0],[415.2,-302.8,8.99,0],[404.3,-313.1,8.94,0],[393.1,-323,8.92,0],[381.4,-332.3,8.92,0],[369.2,-340.8,8.94,0],[357,-349.4,8.96,0],[345.7,-359,8.99,0],[335.2,-369.6,9,0],[325.3,-380.8,8.99,0],[316,-392.6,8.94,0],[307.3,-404.8,8.86,0],[299.3,-417.4,8.74,0],[291.6,-430.4,8.58,0],[284.1,-443.4,8.38,0],[276.8,-456.5,8.13,0],[269.6,-469.7,7.84,0],[262.5,-483,7.51,0],[255.4,-496.2,7.15,0],[248.3,-509.4,6.76,0],[241.2,-522.7,6.34,0],[234,-535.9,5.9,0],[227,-549.1,5.46,0],[219.9,-561.9,5.01,0],[212.1,-573.4,4.58,0],[202.3,-582.3,4.17,0],[190,-588.3,3.78,0],[176.1,-592.2,3.43,0],[161.6,-595.4,3.12,0],[146.9,-598.4,2.84,0],[132.2,-601.4,2.6,0],[117.4,-604.3,2.38,0],[102.7,-607.3,2.18,0],[88,-610.2,2.01,0],[73.2,-613.2,1.87,1],[58.5,-616.2,1.75,1],[43.8,-619.1,1.66,1],[29,-622.1,1.59,1],[14.3,-625.1,1.55,1],[-.4,-628,1.53,1],[-15.2,-630.9,1.51,1],[-29.8,-633.6,1.5,1],[-44.2,-635.2,1.5,1],[-58,-634.1,1.5,1],[-71,-629.3,1.5,1],[-83.3,-621.8,1.5,1],[-95.3,-613,1.5,1],[-107.3,-604,1.5,1],[-119.2,-594.9,1.5,1],[-131.1,-585.7,1.5,1],[-142.3,-576.3,1.5,1],[-151.8,-566.2,1.5,1],[-158.1,-554.7,1.5,1],[-160.5,-541.7,1.5,1],[-160.1,-527.5,1.5,1],[-158.5,-512.7,1.5,1],[-156.5,-497.9,1.5,1],[-154.4,-483,1.5,1],[-152.1,-468.2,1.5,1],[-148.9,-453.7,1.5,1],[-144.4,-439.5,1.5,1],[-138.7,-425.7,1.5,1],[-132.6,-412,1.5,1],[-126.3,-398.3,1.5,1],[-120,-384.6,1.5,1],[-113.8,-371,1.5,1],[-107.5,-357.3,1.5,1],[-101.2,-343.7,1.5,1]]},sand:{width:17,p:[[-114.8,-295.6,1.8,1],[-107.5,-282.6,2.22,1],[-99.9,-269.6,2.34,1],[-92.2,-256.7,2.07,1],[-84.3,-243.9,1.6,1],[-76.5,-231.1,1.28,1],[-68.7,-218.3,1.33,1],[-61.2,-205.3,1.72,1],[-54,-192.1,2.17,1],[-47.1,-178.7,2.35,1],[-40.5,-165.2,2.13,1],[-34.2,-151.6,1.67,1],[-28,-137.9,1.31,1],[-22.1,-124.1,1.3,1],[-16.4,-110.3,1.65,1],[-10.9,-96.3,2.11,1],[-5.6,-82.2,2.35,1],[-.7,-68,2.19,1],[4,-53.8,1.75,1],[8.4,-39.4,1.35,1],[12.7,-25,1.27,1],[16.9,-10.6,1.58,1],[21.1,3.8,2.05,1],[25.2,18.3,2.34,1],[29.4,32.7,2.24,1],[33.6,47.1,1.82,1],[37.9,61.5,1.39,1],[42.4,75.8,1.26,1],[47,90.1,1.51,1],[51.7,104.4,1.98,1],[56.6,118.6,2.31,1],[61.6,132.7,2.28,1],[66.7,146.9,1.9,1],[71.8,161,1.45,1],[76.9,175.1,1.25,1],[81.9,189.3,1.45,1],[86.7,203.5,1.9,1],[91.5,217.8,2.28,1],[96,232.1,2.31,1],[100.4,246.4,1.97,1],[104.5,260.9,1.51,1],[108.4,275.4,1.25,1],[112,290,1.4,1],[115.3,304.6,1.83,1],[120.2,318.5,2.24,1],[131,327.5,2.33,1],[145,328,2.04,1],[156.2,319.7,1.57,1],[160,306.1,1.27,1],[157.2,291.6,1.35,1],[153.2,277.1,1.75,1],[149.3,262.6,2.19,1],[145.5,248,2.35,1],[141.8,233.5,2.11,1],[138.1,218.9,1.65,1],[134.4,204.4,1.3,1],[130.8,189.8,1.31,1],[127,175.3,1.68,1],[123.2,160.8,2.13,1],[119.1,146.3,2.35,1],[114.9,131.9,2.17,1],[110.5,117.5,1.72,1],[105.9,103.2,1.33,1],[101,89,1.28,1],[96,74.8,1.61,1],[90.9,60.7,2.07,1],[85.7,46.7,2.34,1],[80.3,32.6,2.22,1],[75,18.6,1.8,1],[69.7,4.5,1.37,1],[64.4,-9.5,1.26,1],[59.2,-23.6,1.54,1],[54.2,-37.8,2,1],[49.3,-52,2.32,1],[44.5,-66.2,2.26,1],[39.7,-80.4,1.87,1],[35,-94.7,1.43,1],[30.4,-109,1.25,1],[25.7,-123.2,1.47,1],[20.9,-137.5,1.93,1],[16.1,-151.7,2.29,1],[11.1,-165.9,2.3,1],[6,-180,1.95,1],[.6,-194,1.48,1],[-5.3,-207.8,1.25,1],[-11.6,-221.4,1.42,1],[-18.6,-234.8,1.86,1],[-26,-247.8,2.26,1],[-33.9,-260.6,2.33,1],[-42.1,-273.2,2.02,1],[-50.5,-285.6,1.55,1],[-58.9,-298,1.26,1],[-67.3,-310.5,1.36,1],[-75.6,-323,1.78,1],[-83.6,-335.7,2.21,1],[-91.3,-348.6,2.34,1],[-98.7,-361.7,2.08,1],[-105.6,-375,1.62,1],[-112.3,-388.4,1.28,1],[-118.8,-402,1.32,1],[-125.2,-415.6,1.71,1],[-131.6,-429.1,2.16,1],[-138.2,-442.6,2.35,1],[-145,-456,2.15,1],[-152.1,-469.2,1.69,1],[-160.4,-481.6,1.32,1],[-172.5,-489.1,1.29,1],[-186.6,-487.9,1.63,1],[-197.3,-478.6,2.1,1],[-200.3,-464.8,2.35,1],[-195.1,-451.2,2.2,1],[-187.1,-438.5,1.77,1],[-179.4,-425.6,1.36,1],[-172.1,-412.5,1.27,1],[-165.2,-399.2,1.56,1],[-158.6,-385.7,2.03,1],[-152.2,-372.1,2.33,1],[-145.9,-358.5,2.25,1],[-139.6,-344.8,1.84,1],[-133.1,-331.3,1.41,1],[-126.5,-317.8,1.25,1],[-119.6,-304.5,1.5,1]]},water:{width:24,p:[[-195.5,-285.1,0,1],[-189.6,-271.2,0,1],[-183.5,-257.5,0,1],[-177,-243.9,0,1],[-170.2,-230.5,0,1],[-163,-217.3,0,1],[-155.5,-204.3,0,1],[-147.7,-191.4,0,1],[-139.8,-178.6,0,1],[-131.9,-165.9,0,1],[-124,-153,0,1],[-116.3,-140.1,0,1],[-108.8,-127.1,0,1],[-101.4,-114,0,1],[-94.3,-100.7,0,1],[-87.6,-87.3,0,1],[-81.2,-73.7,0,1],[-75.4,-59.9,0,1],[-70,-45.8,0,1],[-65.2,-31.6,0,1],[-60.9,-17.2,0,1],[-57,-2.7,0,1],[-53.4,11.9,0,1],[-50.1,26.6,0,1],[-46.9,41.3,0,1],[-43.8,56,0,1],[-40.6,70.7,0,1],[-37.3,85.4,0,1],[-33.7,100,0,1],[-29.9,114.5,0,1],[-25.6,128.9,0,1],[-21,143.2,0,1],[-16,157.4,0,1],[-10.6,171.4,0,1],[-5,185.4,0,1],[.9,199.2,0,1],[6.8,213,0,1],[12.8,226.8,0,1],[18.6,240.7,0,1],[24.2,254.6,0,1],[29.5,268.7,0,1],[34.3,283,0,1],[38.4,297.4,0,1],[41.6,312,0,1],[43.5,326.7,0,1],[43.3,341.3,0,1],[39.9,355.1,0,1],[32.8,367.2,0,1],[22.5,376.5,0,1],[9.7,382.1,0,1],[-4.1,383.6,0,1],[-17.8,380.6,0,1],[-29.8,373.6,0,1],[-39.3,363.2,0,1],[-45.6,350.4,0,1],[-49.5,336.3,0,1],[-52.2,321.6,0,1],[-54.6,306.7,0,1],[-57.2,291.9,0,1],[-60.1,277.2,0,1],[-63.4,262.5,0,1],[-67.2,248,0,1],[-71.4,233.6,0,1],[-76.2,219.3,0,1],[-81.4,205.2,0,1],[-87.1,191.3,0,1],[-93.2,177.5,0,1],[-99.4,163.9,0,1],[-105.7,150.2,0,1],[-111.9,136.5,0,1],[-117.9,122.7,0,1],[-123.7,108.9,0,1],[-129.1,94.8,0,1],[-134.1,80.7,0,1],[-138.7,66.4,0,1],[-143,51.9,0,1],[-146.8,37.4,0,1],[-150.4,22.8,0,1],[-153.9,8.2,0,1],[-157.3,-6.5,0,1],[-160.7,-21.1,0,1],[-164.4,-35.7,0,1],[-168.3,-50.2,0,1],[-172.6,-64.6,0,1],[-177.4,-78.9,0,1],[-182.7,-92.9,0,1],[-188.6,-106.7,0,1],[-195.2,-120.2,0,1],[-202.5,-133.3,0,1],[-210.5,-146,0,1],[-219,-158.4,0,1],[-227.9,-170.5,0,1],[-237.1,-182.4,0,1],[-246.4,-194.3,0,1],[-255.5,-206.2,0,1],[-264.3,-218.4,0,1],[-272.6,-230.9,0,1],[-280.4,-243.7,0,1],[-287.5,-256.9,0,1],[-294,-270.5,0,1],[-300,-284.2,0,1],[-305.7,-298.2,0,1],[-311.2,-312.2,0,1],[-316.6,-326.2,0,1],[-322.2,-340.1,0,1],[-328,-353.9,0,1],[-333,-367.7,0,1],[-335.5,-381.8,0,1],[-333.9,-395.6,0,1],[-328,-408.1,0,1],[-318.4,-417.8,0,1],[-306,-423.9,0,1],[-292.3,-425.4,0,1],[-278.7,-422.4,0,1],[-266.5,-415.3,0,1],[-256,-405.2,0,1],[-247,-393.4,0,1],[-239,-380.7,0,1],[-231.8,-367.6,0,1],[-225,-354.2,0,1],[-218.7,-340.6,0,1],[-212.7,-326.8,0,1],[-206.9,-312.9,0,1],[-201.2,-299,0,1]]}},anjuna:{road:{width:15,p:[[-53.7,-150.6,1.5,1],[-59.2,-164.5,1.5,1],[-64.1,-178.7,1.5,1],[-68.7,-192.9,1.5,1],[-73.2,-207.3,1.5,1],[-77.8,-221.6,1.5,1],[-82.4,-235.9,1.5,1],[-87.3,-250,1.5,1],[-92.8,-264,1.5,1],[-99,-277.6,1.5,1],[-105.6,-291.1,1.5,1],[-112.3,-304.6,1.5,1],[-119,-318,1.51,1],[-125.5,-331.3,1.53,1],[-131.3,-344.4,1.57,1],[-135.1,-356.8,1.64,1],[-135.8,-367.9,1.78,1],[-132.6,-377.5,1.99,1],[-125.6,-385.7,2.29,1],[-115.1,-392.6,2.67,1],[-102.4,-398.6,3.11,1],[-88.7,-404.2,3.54,0],[-74.8,-409.6,3.91,0],[-60.9,-414.5,4.18,0],[-47.4,-417.7,4.31,0],[-35.1,-417.9,4.31,0],[-24.8,-414.6,4.21,0],[-17,-407.6,4.02,0],[-11.5,-397.3,3.78,0],[-7.7,-384.5,3.53,0],[-4.3,-370.3,3.29,0],[-.8,-355.9,3.06,0],[2.7,-341.4,2.86,0],[5.5,-327.1,2.7,0],[6.3,-313.6,2.57,0],[4.1,-301.8,2.46,0],[-1.2,-292.1,2.38,0],[-7.9,-284,2.32,0],[-13.6,-276.2,2.27,0],[-16.5,-267.4,2.23,0],[-16.2,-257,2.2,0],[-13.4,-245.2,2.19,0],[-8.8,-232.8,2.2,0],[-2.9,-221.9,2.23,0],[4.9,-214,2.27,0],[14.7,-209.8,2.32,0],[26.2,-208.5,2.38,0],[38.6,-208.3,2.44,0],[50.6,-206.3,2.5,0],[61.7,-200.7,2.55,0],[71.2,-191.3,2.59,0],[78.9,-179.4,2.61,0],[85.5,-166.2,2.62,0],[91.9,-153.2,2.6,0],[99.4,-141.6,2.56,0],[108.8,-132.9,2.5,0],[120,-127,2.41,0],[131.5,-121.6,2.31,0],[141.5,-114.2,2.2,0],[149.1,-103.6,2.09,0],[154.6,-90.7,1.99,0],[158.8,-76.6,1.92,0],[162.4,-62.2,1.87,0],[166.3,-47.8,1.87,0],[170.1,-33.4,1.91,0],[173.1,-18.8,2,0],[175.5,-4,2.14,0],[177.6,10.8,2.31,0],[179.7,25.7,2.5,0],[181.6,40.6,2.7,0],[183.2,55.5,2.91,0],[183.8,70.4,3.09,0],[183.5,85.4,3.25,0],[183.1,100.4,3.37,0],[183.1,115.4,3.45,0],[183.6,130.4,3.49,0],[184.5,145.3,3.5,0],[186,160.3,3.47,0],[188,175.1,3.42,0],[190.5,189.9,3.35,0],[193.3,204.7,3.27,0],[196.3,219.4,3.19,0],[200.1,233.7,3.1,0],[205.3,247.3,3.02,0],[212.4,259.2,2.94,0],[221.9,268.1,2.85,0],[233.6,273.7,2.77,0],[246.3,277.4,2.71,0],[258.4,281.9,2.65,0],[268.5,289.5,2.64,0],[276.1,300.2,2.67,0],[281.3,312.7,2.76,0],[283.5,325.2,2.92,0],[282.1,336.6,3.16,0],[277.8,346.7,3.46,0],[273.1,356.6,3.8,0],[270.3,367.2,4.15,0],[269.6,378.5,4.45,0],[268.9,389.5,4.66,0],[266.1,399.2,4.72,0],[259.8,407.1,4.58,0],[250.1,413.2,4.27,0],[237.8,417.7,3.81,0],[224.2,420.7,3.28,1],[211.1,421.6,2.76,1],[199.5,419.5,2.31,1],[189.9,413.5,1.98,1],[182.2,403.9,1.76,1],[175.8,391.8,1.63,1],[170.2,378.2,1.55,1],[164.7,364.3,1.52,1],[159.3,350.3,1.51,1],[154,336.3,1.5,1],[148.6,322.2,1.5,1],[143.2,308.2,1.5,1],[137.9,294.1,1.5,1],[132.7,280.1,1.5,1],[127.5,266,1.5,1],[122.3,251.9,1.5,1],[117.2,237.8,1.5,1],[112,223.6,1.5,1],[106.8,209.5,1.5,1],[101.7,195.4,1.5,1],[96.5,181.3,1.5,1],[91.3,167.2,1.5,1],[86.1,153.1,1.5,1],[81,139,1.5,1],[75.8,124.9,1.5,1],[70.6,110.8,1.5,1],[65.5,96.7,1.5,1],[60.3,82.6,1.5,1],[55.1,68.5,1.5,1],[49.9,54.4,1.5,1],[44.8,40.3,1.5,1],[39.5,26.2,1.5,1],[34.1,12.2,1.5,1],[28.1,-1.5,1.5,1],[21.3,-14.8,1.5,1],[14.1,-28,1.5,1],[6.7,-41.1,1.5,1],[-.7,-54.2,1.5,1],[-8.1,-67.2,1.5,1],[-15.5,-80.3,1.5,1],[-22.9,-93.4,1.5,1],[-30.3,-106.4,1.5,1],[-37.7,-119.5,1.5,1],[-44.9,-132.7,1.5,1]]},sand:{width:17,p:[[-110.5,-253.1,1.8,1],[-104.2,-239.4,2.22,1],[-97.7,-225.9,2.34,1],[-90.8,-212.5,2.08,1],[-83.3,-199.5,1.61,1],[-75.2,-186.9,1.28,1],[-66.5,-174.6,1.32,1],[-57.4,-162.7,1.7,1],[-48.2,-150.8,2.15,1],[-39,-138.9,2.35,1],[-30.3,-126.7,2.16,1],[-22,-114.1,1.71,1],[-14.3,-101.2,1.33,1],[-7.3,-88,1.28,1],[-.7,-74.4,1.6,1],[5.4,-60.7,2.07,1],[11.2,-46.9,2.34,1],[16.8,-32.9,2.23,1],[22.3,-18.9,1.81,1],[27.7,-4.9,1.39,1],[32.8,9.2,1.26,1],[37.6,23.5,1.51,1],[41.8,37.9,1.98,1],[45.4,52.5,2.31,1],[48.4,67.2,2.28,1],[50.9,82,1.91,1],[53.1,96.9,1.46,1],[55.3,111.7,1.25,1],[57.5,126.6,1.43,1],[59.8,141.4,1.88,1],[62.2,156.3,2.27,1],[64.7,171.1,2.32,1],[67.5,185.9,2,1],[70.4,200.6,1.54,1],[73.7,215.2,1.26,1],[77.5,229.8,1.37,1],[81.9,244.1,1.78,1],[86.9,258.3,2.21,1],[92.5,272.3,2.34,1],[98.3,286.1,2.09,1],[104.3,299.9,1.63,1],[110.2,313.7,1.29,1],[117.1,326.7,1.31,1],[128.6,334.2,1.68,1],[141.9,333.3,2.13,1],[151.6,324.3,2.35,1],[154.1,310.8,2.17,1],[149.8,296.6,1.73,1],[144.4,282.6,1.34,1],[139.2,268.5,1.27,1],[134.3,254.3,1.59,1],[130,239.9,2.05,1],[126.2,225.4,2.34,1],[123,210.7,2.24,1],[120.3,196,1.83,1],[117.8,181.1,1.4,1],[115.5,166.3,1.25,1],[113.2,151.4,1.5,1],[110.7,136.6,1.96,1],[108.1,121.8,2.3,1],[105.3,107.1,2.29,1],[102.4,92.3,1.93,1],[99.3,77.6,1.47,1],[96,63,1.25,1],[92.2,48.4,1.42,1],[87.9,34,1.86,1],[83.1,19.8,2.26,1],[77.8,5.7,2.33,1],[72.4,-8.3,2.02,1],[66.8,-22.2,1.56,1],[61.4,-36.3,1.27,1],[56.2,-50.3,1.35,1],[51.1,-64.5,1.76,1],[46,-78.6,2.19,1],[40.8,-92.7,2.35,1],[35.3,-106.7,2.11,1],[29.4,-120.5,1.65,1],[22.8,-134,1.3,1],[15.6,-147.2,1.3,1],[7.7,-160,1.66,1],[-.7,-172.4,2.12,1],[-9.6,-184.6,2.35,1],[-18.6,-196.6,2.19,1],[-27.6,-208.6,1.75,1],[-36.4,-220.8,1.35,1],[-44.8,-233.2,1.27,1],[-52.8,-245.9,1.57,1],[-60.4,-258.9,2.03,1],[-67.7,-272,2.33,1],[-74.8,-285.3,2.25,1],[-81.6,-298.7,1.85,1],[-88.3,-312.1,1.41,1],[-94.8,-325.7,1.25,1],[-101.2,-339.3,1.48,1],[-107.6,-352.9,1.94,1],[-114.1,-366.4,2.3,1],[-121,-379.7,2.3,1],[-128.4,-392.8,1.95,1],[-136.5,-405.5,1.49,1],[-144.6,-418.1,1.25,1],[-154.4,-428.7,1.41,1],[-168.2,-432.4,1.84,1],[-181.7,-427.7,2.25,1],[-190.2,-416.3,2.33,1],[-190.5,-402.2,2.04,1],[-182.5,-390,1.58,1],[-173.5,-378,1.27,1],[-165,-365.6,1.34,1],[-157.1,-352.8,1.74,1],[-149.8,-339.7,2.18,1],[-143.1,-326.3,2.35,1],[-136.7,-312.7,2.13,1],[-130.6,-299,1.67,1],[-124.6,-285.2,1.31,1],[-118.6,-271.4,1.3,1]]},water:{width:24,p:[[-195.6,-253.4,0,1],[-190.4,-239.3,0,1],[-185.2,-225.2,0,1],[-179.8,-211.2,0,1],[-174,-197.4,0,1],[-167.6,-183.9,0,1],[-160.5,-170.7,0,1],[-152.6,-158,0,1],[-144,-145.8,0,1],[-134.6,-134.1,0,1],[-124.8,-122.8,0,1],[-114.8,-111.6,0,1],[-104.9,-100.3,0,1],[-95.3,-88.8,0,1],[-86.4,-76.8,0,1],[-78.3,-64.2,0,1],[-70.9,-51.2,0,1],[-64.3,-37.8,0,1],[-58.3,-24,0,1],[-52.9,-10,0,1],[-48,4.1,0,1],[-43.5,18.4,0,1],[-39.5,32.9,0,1],[-35.9,47.4,0,1],[-32.9,62.1,0,1],[-30.3,76.9,0,1],[-28.2,91.7,0,1],[-26.3,106.6,0,1],[-24.5,121.5,0,1],[-22.6,136.4,0,1],[-20.5,151.2,0,1],[-18,166,0,1],[-15.2,180.8,0,1],[-12,195.4,0,1],[-8.4,210,0,1],[-4.5,224.4,0,1],[-0,238.8,0,1],[4.9,252.9,0,1],[10.3,266.9,0,1],[16.1,280.8,0,1],[22.1,294.5,0,1],[28.1,308.3,0,1],[33.9,322.1,0,1],[39.2,336.1,0,1],[43.7,350.3,0,1],[46.6,364.7,0,1],[46.9,379,0,1],[43.5,392.6,0,1],[36.2,404.6,0,1],[25.7,413.7,0,1],[12.9,419.3,0,1],[-.9,420.7,0,1],[-14.6,417.8,0,1],[-26.9,411,0,1],[-36.9,401,0,1],[-44.8,388.7,0,1],[-50.9,375.2,0,1],[-56.1,361.2,0,1],[-60.8,346.9,0,1],[-65.2,332.6,0,1],[-69.1,318.1,0,1],[-72.7,303.5,0,1],[-75.8,288.9,0,1],[-78.6,274.1,0,1],[-81.1,259.4,0,1],[-83.5,244.5,0,1],[-85.8,229.7,0,1],[-88.4,214.9,0,1],[-91.2,200.2,0,1],[-94.3,185.5,0,1],[-97.9,171,0,1],[-101.7,156.5,0,1],[-105.9,142.1,0,1],[-110.3,127.7,0,1],[-115,113.5,0,1],[-120,99.3,0,1],[-125.1,85.2,0,1],[-130.4,71.2,0,1],[-135.5,57.1,0,1],[-140.5,42.9,0,1],[-145.3,28.7,0,1],[-149.9,14.4,0,1],[-154.6,.2,0,1],[-159.5,-14,0,1],[-164.9,-28,0,1],[-170.9,-41.7,0,1],[-177.6,-55.1,0,1],[-184.8,-68.2,0,1],[-192.6,-81.1,0,1],[-200.6,-93.7,0,1],[-208.8,-106.3,0,1],[-217,-118.8,0,1],[-225.3,-131.4,0,1],[-233.5,-143.9,0,1],[-241.7,-156.5,0,1],[-249.9,-169,0,1],[-258.1,-181.6,0,1],[-266.2,-194.2,0,1],[-274.3,-206.9,0,1],[-282.3,-219.5,0,1],[-290.3,-232.2,0,1],[-298.3,-245,0,1],[-306.2,-257.7,0,1],[-314,-270.5,0,1],[-321.4,-283.5,0,1],[-328.4,-296.8,0,1],[-334.6,-310.4,0,1],[-340.1,-324.4,0,1],[-344.6,-338.6,0,1],[-347.7,-353,0,1],[-348.6,-367.5,0,1],[-346,-381.2,0,1],[-339.3,-393.2,0,1],[-329,-402.2,0,1],[-316.2,-407.1,0,1],[-302.6,-407.3,0,1],[-289.5,-402.9,0,1],[-278.2,-394.5,0,1],[-268.7,-383.5,0,1],[-260,-371.4,0,1],[-251.7,-359,0,1],[-243.3,-346.5,0,1],[-235.1,-334,0,1],[-227.2,-321.2,0,1],[-219.7,-308.2,0,1],[-212.9,-294.9,0,1],[-206.7,-281.2,0,1],[-201,-267.4,0,1]]}},vagator:{road:{width:15,p:[[-113.8,-60.2,1.52,1],[-115.8,-75,1.51,1],[-117.1,-90,1.5,1],[-118.2,-104.9,1.5,1],[-119.3,-119.9,1.5,1],[-120.3,-134.9,1.5,1],[-121.4,-149.8,1.5,1],[-122.5,-164.8,1.5,1],[-123.6,-179.8,1.5,1],[-124.6,-194.8,1.5,1],[-125.7,-209.7,1.5,1],[-126.8,-224.7,1.5,1],[-127.8,-239.7,1.5,1],[-128.9,-254.7,1.5,1],[-130,-269.6,1.5,1],[-131,-284.6,1.5,1],[-132.1,-299.6,1.5,1],[-133.1,-314.6,1.5,1],[-133.9,-329.5,1.51,1],[-134.1,-344.5,1.52,1],[-133.5,-359.4,1.57,1],[-132.3,-373.7,1.68,1],[-129.9,-386.4,1.94,1],[-125.7,-396.3,2.46,1],[-119.3,-402.9,3.43,1],[-110.8,-406.3,5.02,1],[-100.2,-406.3,7.35,1],[-87.8,-403.6,10.42,1],[-74.2,-399.1,14.04,1],[-60.2,-394,17.88,0],[-46.1,-388.7,21.55,0],[-32.1,-383.6,24.73,0],[-17.9,-378.8,27.27,0],[-3.5,-374.8,29.18,0],[11.2,-371.9,30.61,0],[26,-369.7,31.7,0],[40.8,-367.7,32.57,0],[55.5,-364.9,33.27,0],[69.6,-360.8,33.76,0],[82.4,-354.6,34.03,0],[92.9,-345.4,34.04,0],[100.9,-333.6,33.8,0],[108,-320.8,33.34,0],[115.6,-308.2,32.73,0],[124.5,-296.5,32.01,0],[134.1,-285.2,31.21,0],[144.1,-274.4,30.33,0],[154.3,-264.4,29.39,0],[163.4,-254.4,28.37,0],[169.8,-243.1,27.29,0],[173,-230,26.18,0],[174.7,-216.3,25.09,0],[177.1,-203.8,24.08,0],[181.5,-194,23.2,0],[187.8,-187.6,22.47,0],[194.8,-184.5,21.89,0],[201.2,-183.5,21.45,0],[206.5,-183,21.12,0],[210.7,-181.4,20.87,0],[214.1,-178,20.68,0],[217.3,-171.7,20.54,0],[221.2,-162.1,20.48,0],[227.5,-150.9,20.49,0],[236.9,-140.5,20.59,0],[248.3,-131.2,20.79,0],[260.4,-122.5,21.07,0],[272.6,-113.9,21.43,0],[285,-105.4,21.85,0],[297.4,-97,22.33,0],[309.9,-88.6,22.89,0],[322.4,-80.3,23.53,0],[335.1,-72.4,24.27,0],[348.2,-65.4,25.13,0],[362,-60,26.12,0],[376.3,-56.3,27.21,0],[391,-53.4,28.41,0],[405.6,-50.3,29.67,0],[420,-46.2,30.97,0],[433.9,-40.9,32.27,0],[447.1,-34.3,33.55,0],[459.1,-25.9,34.77,0],[469.1,-15.7,35.93,0],[476.6,-3.4,37,0],[482.5,10.1,37.97,0],[487.9,24.1,38.84,0],[493.3,38.1,39.61,0],[498.7,52.1,40.28,0],[504.2,66.1,40.84,0],[509.9,79.9,41.31,0],[516.2,93.4,41.67,0],[523.1,106.4,41.94,0],[529.5,118.7,42.1,0],[533.2,129.7,42.17,0],[533.1,138.8,42.14,0],[529.9,145.9,42,0],[523.9,151,41.76,0],[515,154.2,41.41,0],[503,155.7,40.95,0],[489,156.8,40.37,0],[474.2,158,39.69,0],[459.3,159.2,38.92,0],[444.3,160.2,38.08,0],[429.4,161.1,37.2,0],[414.4,161.8,36.3,0],[399.4,162,35.43,0],[384.4,161.5,34.59,0],[369.4,160.5,33.79,0],[354.5,159.3,33.03,0],[339.6,157.8,32.29,0],[324.7,156,31.56,0],[309.8,154,30.82,0],[294.9,151.8,30.05,0],[280.1,149.4,29.23,0],[265.4,146.8,28.39,0],[251,143.1,27.53,0],[237.1,137.8,26.68,0],[223.9,131.2,25.86,0],[211,124,25.11,0],[198.8,117.2,24.44,0],[188.2,111.6,23.86,0],[178.2,107.4,23.37,0],[166.7,103.5,22.96,0],[153.4,99.2,22.61,0],[139.4,94.6,22.32,0],[125,90.4,22.07,0],[110.7,86.4,21.82,0],[96.7,81.7,21.56,0],[82.8,76.4,21.25,0],[68.7,71.8,20.87,0],[54.2,68.6,20.36,0],[39.6,65.9,19.68,0],[25.2,62.4,18.75,0],[11.1,57.5,17.51,0],[-2.8,52,15.93,0],[-16.8,46.6,14.01,0],[-30.9,41.6,11.83,0],[-45.1,36.8,9.55,0],[-59.2,31.9,7.37,1],[-72.6,26.4,5.48,1],[-84.4,19.3,3.99,1],[-93.3,9.6,2.93,1],[-99.5,-2.6,2.25,1],[-103.9,-16.5,1.86,1],[-107.6,-30.9,1.65,1],[-111,-45.5,1.56,1]]},sand:{width:17,p:[[-216.9,-408.6,1.8,1],[-213.9,-393.9,2.21,1],[-210.9,-379.1,2.34,1],[-207.8,-364.4,2.1,1],[-204.8,-349.7,1.65,1],[-201.6,-334.9,1.3,1],[-198.4,-320.3,1.29,1],[-195,-305.6,1.63,1],[-191.4,-291,2.08,1],[-187.7,-276.4,2.34,1],[-183.8,-261.9,2.23,1],[-179.8,-247.3,1.82,1],[-175.8,-232.8,1.4,1],[-171.7,-218.3,1.25,1],[-167.8,-203.8,1.48,1],[-163.9,-189.3,1.93,1],[-160.2,-174.7,2.29,1],[-156.8,-160,2.31,1],[-153.7,-145.3,1.99,1],[-151,-130.5,1.53,1],[-148.6,-115.7,1.26,1],[-146.4,-100.8,1.36,1],[-144.5,-85.9,1.76,1],[-142.7,-70.9,2.19,1],[-141.1,-55.9,2.35,1],[-139.7,-41,2.14,1],[-138.5,-26,1.69,1],[-137.7,-11,1.32,1],[-134.3,3.2,1.28,1],[-124.2,13.2,1.59,1],[-110.1,15.4,2.05,1],[-97.4,9.1,2.33,1],[-90.8,-3.5,2.25,1],[-91.4,-18.2,1.86,1],[-93.4,-33.1,1.43,1],[-95.6,-48,1.25,1],[-97.8,-62.9,1.45,1],[-100,-77.8,1.88,1],[-102,-92.7,2.27,1],[-103.9,-107.6,2.33,1],[-105.8,-122.6,2.03,1],[-107.6,-137.5,1.57,1],[-109.6,-152.4,1.27,1],[-111.8,-167.3,1.33,1],[-114.1,-182.2,1.72,1],[-116.7,-197,2.15,1],[-119.5,-211.8,2.35,1],[-122.6,-226.5,2.17,1],[-125.9,-241.2,1.74,1],[-129.4,-255.8,1.35,1],[-133.2,-270.4,1.27,1],[-137.1,-284.9,1.55,1],[-141.2,-299.4,2.01,1],[-145.4,-313.8,2.32,1],[-149.7,-328.3,2.28,1],[-153.9,-342.7,1.91,1],[-158.1,-357.1,1.46,1],[-162.3,-371.6,1.25,1],[-166.3,-386.1,1.41,1],[-170.1,-400.7,1.84,1],[-173.7,-415.3,2.24,1],[-177.2,-429.9,2.34,1],[-180.4,-444.6,2.07,1],[-183.5,-459.4,1.61,1],[-186.4,-474.1,1.29,1],[-189.3,-488.9,1.31,1],[-192.1,-503.7,1.67,1],[-194.8,-518.5,2.12,1],[-198,-533.1,2.35,1],[-205.1,-545.7,2.2,1],[-217.8,-552.1,1.78,1],[-231.8,-549.8,1.37,1],[-241.9,-539.8,1.26,1],[-244.4,-525.7,1.52,1],[-241.1,-511.1,1.97,1],[-237.2,-496.6,2.31,1],[-233.5,-482,2.3,1],[-230,-467.4,1.95,1],[-226.6,-452.7,1.5,1],[-223.3,-438,1.26,1],[-220.1,-423.3,1.39,1]]},water:{width:24,p:[[-294.1,-415.5,0,1],[-291.5,-400.7,0,1],[-289.1,-385.9,0,1],[-286.9,-371,0,1],[-284.8,-356.1,0,1],[-282.7,-341.3,0,1],[-280.5,-326.4,0,1],[-278.1,-311.6,0,1],[-275.4,-296.9,0,1],[-272.3,-282.2,0,1],[-268.8,-267.6,0,1],[-264.8,-253.1,0,1],[-260.4,-238.8,0,1],[-255.7,-224.5,0,1],[-250.8,-210.3,0,1],[-245.8,-196.2,0,1],[-240.9,-182,0,1],[-236.2,-167.7,0,1],[-231.8,-153.4,0,1],[-228,-138.9,0,1],[-224.6,-124.3,0,1],[-221.9,-109.5,0,1],[-219.7,-94.7,0,1],[-218,-79.8,0,1],[-216.7,-64.8,0,1],[-215.9,-49.9,0,1],[-215.7,-34.9,0,1],[-217,-20.2,0,1],[-220.5,-6.2,0,1],[-227.3,6.1,0,1],[-237.3,15.7,0,1],[-249.9,21.7,0,1],[-263.6,23.4,0,1],[-277.2,20.7,0,1],[-289.3,13.8,0,1],[-298.7,3.4,0,1],[-305.2,-9.4,0,1],[-309.1,-23.5,0,1],[-311.6,-38.2,0,1],[-313.2,-53.1,0,1],[-314.4,-68.1,0,1],[-315.4,-83,0,1],[-316.4,-98,0,1],[-317.4,-113,0,1],[-318.6,-128,0,1],[-320.2,-142.9,0,1],[-322.1,-157.8,0,1],[-324.4,-172.6,0,1],[-327.3,-187.3,0,1],[-330.5,-202,0,1],[-334.3,-216.5,0,1],[-338.5,-230.9,0,1],[-343.1,-245.2,0,1],[-348.1,-259.3,0,1],[-353.2,-273.4,0,1],[-358.4,-287.5,0,1],[-363.6,-301.6,0,1],[-368.7,-315.7,0,1],[-373.4,-330,0,1],[-377.8,-344.3,0,1],[-381.8,-358.8,0,1],[-385.2,-373.4,0,1],[-388.2,-388.1,0,1],[-390.7,-402.9,0,1],[-392.9,-417.7,0,1],[-394.9,-432.6,0,1],[-396.7,-447.5,0,1],[-398.4,-462.4,0,1],[-399.9,-477.3,0,1],[-400.5,-492,0,1],[-398.8,-506.2,0,1],[-393.3,-518.9,0,1],[-384,-529,0,1],[-371.8,-535.2,0,1],[-358.3,-536.8,0,1],[-345,-533.5,0,1],[-333.4,-526,0,1],[-324.3,-515.1,0,1],[-317.5,-502.1,0,1],[-312.2,-488.2,0,1],[-307.7,-473.9,0,1],[-303.8,-459.4,0,1],[-300.2,-444.8,0,1],[-297,-430.2,0,1]]}},miramar:{road:{width:15,p:[[-119,500,1.5,1],[-118.2,485,1.5,1],[-117,470.1,1.5,1],[-115.5,455.1,1.5,1],[-114,440.2,1.5,1],[-112.5,425.2,1.5,1],[-111,410.2,1.5,1],[-109.5,395.3,1.5,1],[-108,380.3,1.5,1],[-106.5,365.4,1.5,1],[-104.8,350.4,1.5,1],[-103,335.5,1.5,1],[-101.1,320.6,1.5,1],[-99.1,305.7,1.5,1],[-97.1,290.8,1.5,1],[-95.1,275.9,1.5,1],[-93.1,261,1.5,1],[-91.1,246.1,1.5,1],[-89.1,231.2,1.5,1],[-87.1,216.3,1.5,1],[-84.9,201.4,1.5,1],[-82.5,186.6,1.5,1],[-79.9,171.8,1.5,1],[-77.3,157,1.5,1],[-74.7,142.2,1.5,1],[-72,127.4,1.5,1],[-69.4,112.6,1.5,1],[-66.7,97.8,1.5,1],[-63.7,83.2,1.51,1],[-59.5,69.2,1.52,1],[-53,56.5,1.54,1],[-43.9,45.1,1.58,1],[-33.6,34.4,1.63,1],[-22.8,23.9,1.71,0],[-12,13.6,1.83,0],[-.8,3.9,1.98,0],[11.3,-4,2.17,0],[24.7,-9.3,2.4,0],[39.1,-12.6,2.68,0],[53.8,-15.1,2.98,0],[68.5,-17.2,3.32,0],[82.9,-17.8,3.67,0],[96.6,-15.5,4.03,0],[109.3,-9.6,4.4,0],[121.5,-1.5,4.78,0],[133.5,7.5,5.14,0],[145.2,16.9,5.5,0],[156.6,26.6,5.83,0],[167.7,36.7,6.14,0],[178.7,47,6.42,0],[189.7,57.2,6.66,0],[200.7,67.5,6.87,0],[211.7,77.8,7.03,0],[222.7,88,7.16,0],[233.7,98.2,7.24,0],[244.8,108.3,7.28,0],[256,118.4,7.27,0],[267.2,128.5,7.23,0],[278.3,138.5,7.14,0],[289.5,148.6,7.02,0],[300.7,158.6,6.87,0],[311.9,168.7,6.7,0],[323.1,178.7,6.52,0],[334.4,188.5,6.33,0],[345.9,198.3,6.16,0],[357.3,208,6,0],[368.8,217.7,5.88,0],[380.3,227.4,5.78,0],[391.8,237.1,5.71,0],[403.2,246.9,5.67,0],[413.9,257.1,5.64,0],[423.2,268.4,5.63,0],[430.4,281.1,5.62,0],[436.3,294.8,5.6,0],[441.5,308.8,5.57,0],[445.9,323,5.51,0],[448.8,337.5,5.42,0],[450.1,352.4,5.28,0],[450.6,367.3,5.09,0],[450.9,382.4,4.84,0],[451.1,397.4,4.52,0],[451.4,412.4,4.15,0],[451.6,427.5,3.74,0],[451.7,442.5,3.32,0],[451.7,457.5,2.91,0],[451.6,472.5,2.55,0],[451.3,487.6,2.25,0],[451,502.6,2.04,0],[450.7,517.6,1.92,0],[450.1,532.5,1.88,0],[448.2,546.8,1.92,0],[443.6,559.9,2.02,0],[435.6,571.2,2.18,0],[425.1,580.8,2.36,0],[412.8,587.9,2.55,0],[399.1,591.8,2.73,0],[384.5,593.7,2.88,0],[369.6,594.9,2.99,0],[354.6,595.9,3.06,0],[339.7,597.1,3.09,0],[324.9,599.3,3.09,0],[310.6,602.9,3.06,0],[296.5,608,3.02,0],[282.6,613.6,2.97,0],[268.9,619.7,2.92,0],[255.6,626.5,2.87,0],[242.9,634.3,2.84,0],[230.5,642.8,2.82,0],[218.3,651.5,2.82,0],[205.9,659.7,2.82,0],[193,666.2,2.83,0],[179.2,669.8,2.84,0],[164.7,670.9,2.84,0],[149.8,670.7,2.84,0],[134.7,670.3,2.83,0],[119.7,669.8,2.81,0],[104.7,669.4,2.76,0],[89.7,669,2.69,0],[74.7,668.9,2.6,0],[59.7,669.5,2.48,0],[44.9,671.2,2.34,0],[30,673.6,2.18,0],[15.3,676.2,2.03,0],[.5,678.9,1.88,0],[-14.3,681.5,1.76,1],[-28.9,683.7,1.66,1],[-42.9,684.4,1.59,1],[-55.8,682.2,1.55,1],[-67.2,676,1.52,1],[-77.4,666.6,1.51,1],[-87,655.4,1.5,1],[-96.1,643.7,1.5,1],[-104.6,631.6,1.5,1],[-111,618.7,1.5,1],[-114.5,604.7,1.5,1],[-116.1,590.1,1.5,1],[-116.9,575.1,1.5,1],[-117.5,560.1,1.5,1],[-118.1,545.1,1.5,1],[-118.7,530,1.5,1],[-119.1,515,1.5,1]]},sand:{width:17,p:[[-92.7,50.6,1.8,1],[-94.4,65.5,2.21,1],[-96.1,80.4,2.35,1],[-97.7,95.4,2.11,1],[-99.3,110.3,1.66,1],[-100.8,125.3,1.31,1],[-102.1,140.3,1.29,1],[-103.3,155.3,1.61,1],[-104.5,170.3,2.06,1],[-105.6,185.2,2.34,1],[-106.7,200.2,2.25,1],[-108,215.2,1.85,1],[-109.5,230.2,1.43,1],[-111.3,245.1,1.25,1],[-113.3,260,1.45,1],[-115.6,274.9,1.88,1],[-118.1,289.7,2.26,1],[-120.7,304.5,2.33,1],[-123.4,319.3,2.04,1],[-126.1,334.1,1.58,1],[-128.9,348.8,1.28,1],[-131.7,363.6,1.32,1],[-134.4,378.4,1.69,1],[-137,393.2,2.13,1],[-139.5,408.1,2.35,1],[-141.7,422.9,2.19,1],[-143.8,437.8,1.77,1],[-145.6,452.7,1.37,1],[-147.2,467.7,1.26,1],[-148.5,482.7,1.52,1],[-149.7,497.7,1.96,1],[-150.7,512.7,2.3,1],[-151.4,527.7,2.3,1],[-151.5,542.7,1.96,1],[-148.1,556.8,1.51,1],[-138.1,567,1.26,1],[-124.1,569.6,1.37,1],[-111.2,563.7,1.78,1],[-103.7,551.5,2.2,1],[-101.4,536.8,2.35,1],[-100.4,521.8,2.13,1],[-99.6,506.8,1.69,1],[-98.9,491.7,1.32,1],[-98.3,476.7,1.28,1],[-97.6,461.7,1.59,1],[-96.7,446.7,2.04,1],[-95.7,431.7,2.33,1],[-94.4,416.7,2.26,1],[-92.8,401.8,1.88,1],[-90.8,386.9,1.44,1],[-88.5,372,1.25,1],[-85.9,357.2,1.43,1],[-83,342.4,1.86,1],[-80,327.7,2.25,1],[-76.7,313,2.34,1],[-73.5,298.4,2.06,1],[-70.2,283.7,1.61,1],[-67,269,1.29,1],[-64,254.3,1.31,1],[-61.3,239.5,1.67,1],[-59,224.6,2.11,1],[-57.1,209.7,2.35,1],[-55.5,194.7,2.21,1],[-54.3,179.8,1.79,1],[-53.4,164.8,1.38,1],[-52.7,149.7,1.26,1],[-52.1,134.7,1.5,1],[-51.5,119.7,1.94,1],[-51,104.7,2.29,1],[-50.4,89.6,2.31,1],[-49.7,74.6,1.98,1],[-48.9,59.6,1.53,1],[-47.9,44.6,1.26,1],[-46.8,29.6,1.36,1],[-45.4,14.6,1.75,1],[-43.9,-.3,2.18,1],[-42.4,-15.3,2.35,1],[-40.8,-30.2,2.15,1],[-39.4,-45.2,1.71,1],[-38.2,-60.2,1.33,1],[-37.6,-75.2,1.27,1],[-37.6,-90.2,1.57,1],[-39.9,-104.8,2.02,1],[-48.7,-115.9,2.32,1],[-62.3,-119.9,2.27,1],[-75.8,-115.4,1.9,1],[-84.2,-103.9,1.46,1],[-85.3,-89.3,1.25,1],[-84.4,-74.4,1.41,1],[-84.2,-59.3,1.84,1],[-84.6,-44.3,2.24,1],[-85.3,-29.3,2.34,1],[-86.3,-14.3,2.08,1],[-87.6,.7,1.63,1],[-89,15.7,1.3,1],[-90.5,30.6,1.3,1]]},water:{width:24,p:[[-166.1,45.3,0,1],[-168.2,60.2,0,1],[-170.4,75.1,0,1],[-172.8,89.9,0,1],[-175.3,104.8,0,1],[-177.7,119.6,0,1],[-180,134.5,0,1],[-182.1,149.4,0,1],[-184,164.3,0,1],[-185.7,179.2,0,1],[-187.1,194.2,0,1],[-188.4,209.2,0,1],[-189.6,224.2,0,1],[-190.9,239.2,0,1],[-192.2,254.2,0,1],[-193.5,269.2,0,1],[-195.1,284.1,0,1],[-196.8,299.1,0,1],[-198.7,314,0,1],[-200.9,328.9,0,1],[-203.3,343.7,0,1],[-205.9,358.5,0,1],[-208.6,373.3,0,1],[-211.4,388.1,0,1],[-214.3,402.9,0,1],[-217.1,417.7,0,1],[-219.9,432.5,0,1],[-222.5,447.3,0,1],[-224.9,462.1,0,1],[-227,477,0,1],[-228.9,491.9,0,1],[-230.4,506.9,0,1],[-231.7,521.8,0,1],[-233.5,536.5,0,1],[-237.2,550.4,0,1],[-244.3,562.2,0,1],[-254.9,570.8,0,1],[-267.8,574.9,0,1],[-281.3,573.9,0,1],[-293.6,568.1,0,1],[-303,558.2,0,1],[-308.9,545.5,0,1],[-311.8,531.3,0,1],[-313.3,516.4,0,1],[-314.2,501.4,0,1],[-314.7,486.4,0,1],[-314.8,471.3,0,1],[-314.5,456.3,0,1],[-313.7,441.3,0,1],[-312.3,426.3,0,1],[-310.5,411.4,0,1],[-308.2,396.6,0,1],[-305.5,381.8,0,1],[-302.4,367,0,1],[-299.1,352.4,0,1],[-295.5,337.7,0,1],[-291.9,323.1,0,1],[-288.3,308.5,0,1],[-284.7,293.9,0,1],[-281.3,279.3,0,1],[-278.2,264.6,0,1],[-275.4,249.8,0,1],[-273,234.9,0,1],[-271.1,220,0,1],[-269.7,205.1,0,1],[-268.8,190.1,0,1],[-268.5,175,0,1],[-268.4,160,0,1],[-268.5,144.9,0,1],[-268.5,129.9,0,1],[-268.3,114.9,0,1],[-267.8,99.8,0,1],[-266.8,84.8,0,1],[-265.3,69.9,0,1],[-263.5,54.9,0,1],[-261.2,40.1,0,1],[-258.8,25.2,0,1],[-256.1,10.4,0,1],[-253.5,-4.4,0,1],[-250.8,-19.2,0,1],[-248.5,-34,0,1],[-246.5,-48.8,0,1],[-244,-63.3,0,1],[-239.3,-76.6,0,1],[-231,-87.7,0,1],[-219.6,-95.4,0,1],[-206.3,-98.6,0,1],[-192.6,-97.2,0,1],[-180.3,-91.2,0,1],[-170.6,-81.3,0,1],[-164.4,-68.7,0,1],[-161.4,-54.5,0,1],[-160.5,-39.6,0,1],[-160.5,-24.6,0,1],[-161,-9.6,0,1],[-162,5.4,0,1],[-163.3,20.4,0,1],[-164.9,35.3,0,1]]}},palolem:{road:{width:15,p:[[254.4,135.6,1.5,1],[243.5,125.3,1.5,1],[232.3,115.3,1.5,1],[221,105.4,1.5,1],[209.7,95.6,1.5,1],[198.3,85.7,1.5,1],[187,75.9,1.5,1],[175.7,66,1.5,1],[164.3,56.2,1.5,1],[153,46.3,1.5,1],[141.9,36.2,1.5,1],[130.8,26.1,1.5,1],[119.9,15.8,1.5,1],[109,5.4,1.5,1],[98.2,-5,1.5,1],[87.3,-15.4,1.5,1],[76.5,-25.8,1.5,1],[65.6,-36.1,1.5,1],[54.8,-46.5,1.5,1],[43.9,-56.8,1.5,1],[32.8,-67,1.5,1],[21.3,-76.6,1.5,1],[9.4,-85.6,1.5,1],[-2.9,-94.3,1.5,1],[-15.2,-102.8,1.5,1],[-27.6,-111.4,1.5,1],[-39.9,-119.9,1.5,1],[-52.3,-128.5,1.5,1],[-64.6,-137,1.5,1],[-77,-145.6,1.5,1],[-89.4,-154.1,1.5,1],[-101.9,-162.4,1.51,1],[-114.6,-170.4,1.51,1],[-127.4,-178.1,1.52,1],[-140.4,-185.7,1.53,1],[-153.3,-193.3,1.54,1],[-166.2,-200.9,1.55,0],[-178.9,-208.6,1.57,0],[-190.4,-216.6,1.58,0],[-199.6,-225.3,1.6,0],[-205.2,-235.1,1.64,0],[-206.6,-246,1.71,0],[-204.3,-258.1,1.83,0],[-199.2,-271,2.06,0],[-192.9,-284.2,2.42,0],[-186.1,-297.6,2.93,0],[-179.3,-310.9,3.61,0],[-172.5,-324.3,4.4,0],[-165.7,-337.7,5.24,0],[-158.8,-351.1,6.06,0],[-152,-364.4,6.76,0],[-145,-377.3,7.32,0],[-137.5,-389,7.72,0],[-129.1,-398,7.98,0],[-119.2,-403.3,8.14,0],[-107.8,-404.5,8.24,0],[-95.3,-402.1,8.32,0],[-82.1,-397.1,8.39,0],[-68.8,-390.7,8.48,0],[-55.6,-383.6,8.58,0],[-42.4,-376.5,8.71,0],[-29.2,-369.3,8.86,0],[-16.3,-361.7,9.01,0],[-3.8,-353.5,9.17,0],[8.1,-344.4,9.32,0],[19.4,-334.6,9.46,0],[30.3,-324.3,9.57,0],[41.2,-314,9.65,0],[52.4,-304.1,9.7,0],[64.4,-295.2,9.73,0],[77,-287.2,9.75,0],[89.9,-279.6,9.77,0],[102.8,-272,9.81,0],[115.6,-264,9.88,0],[128.1,-255.8,9.98,0],[140.6,-247.4,10.12,0],[153,-239,10.28,0],[165.3,-230.3,10.46,0],[177.4,-221.4,10.64,0],[189.3,-212.3,10.8,0],[201.2,-203.1,10.95,0],[212.8,-193.6,11.06,0],[224.3,-184,11.15,0],[235.8,-174.2,11.2,0],[247.2,-164.5,11.24,0],[258.6,-154.7,11.27,0],[270,-145,11.28,0],[281.5,-135.3,11.29,0],[293.1,-125.7,11.31,0],[304.7,-116.2,11.32,0],[316.4,-106.9,11.32,0],[328.2,-97.7,11.31,0],[339.6,-88.9,11.28,0],[349.8,-80.8,11.24,0],[357.6,-73.4,11.17,0],[362.9,-65.7,11.07,0],[367.5,-57,10.95,0],[374.1,-47.6,10.82,0],[383.8,-38.4,10.67,0],[395.5,-29.9,10.53,0],[408,-21.8,10.38,0],[420.3,-13.8,10.23,0],[431.6,-5.8,10.06,0],[441.2,1.6,9.88,0],[448.5,8.9,9.67,0],[452.9,17.3,9.42,0],[454,27.6,9.13,0],[452.6,39.8,8.82,0],[449.6,53.5,8.52,0],[445.6,67.6,8.24,0],[440.4,81.5,8.03,0],[434,94.9,7.91,0],[427.5,108.2,7.89,0],[422.2,122,7.97,0],[417.6,135.9,8.13,0],[411.7,149.1,8.33,0],[403.6,160.9,8.54,0],[394.8,171.7,8.71,0],[387.8,182.4,8.76,0],[384,193.3,8.64,0],[382.2,203.6,8.27,0],[379.9,212.5,7.65,0],[375.1,219.6,6.79,0],[367.3,224.6,5.76,0],[356.9,226.4,4.7,1],[345.2,224.1,3.72,1],[333.8,217.6,2.92,1],[322.9,208.2,2.33,1],[312.5,197.7,1.94,1],[302.2,186.8,1.71,1],[292.1,175.7,1.59,1],[281.9,164.6,1.54,1],[271.8,153.6,1.51,1],[261.5,142.7,1.5,1]]},sand:{width:17,p:[[-190.8,-172.2,1.8,1],[-178.4,-163.7,2.22,1],[-166.1,-155.1,2.34,1],[-153.7,-146.5,2.09,1],[-141.4,-138,1.63,1],[-129,-129.4,1.29,1],[-116.7,-120.9,1.31,1],[-104.3,-112.3,1.66,1],[-91.9,-103.8,2.12,1],[-79.6,-95.2,2.35,1],[-67.4,-86.5,2.2,1],[-55.3,-77.6,1.77,1],[-43.3,-68.5,1.36,1],[-31.4,-59.3,1.26,1],[-19.7,-49.9,1.54,1],[-8.2,-40.2,2,1],[3.2,-30.4,2.32,1],[14.3,-20.4,2.28,1],[25.4,-10.2,1.9,1],[36.4,.1,1.46,1],[47.3,10.5,1.25,1],[58.1,20.9,1.43,1],[68.9,31.3,1.86,1],[79.7,41.7,2.26,1],[90.6,52.1,2.33,1],[101.5,62.5,2.03,1],[112.5,72.6,1.58,1],[123.9,82.5,1.27,1],[135.5,92,1.34,1],[147.5,101.1,1.73,1],[159.8,109.7,2.17,1],[172.2,118.1,2.35,1],[184.8,126.4,2.15,1],[197.1,134.9,1.71,1],[209.1,144,1.33,1],[220.6,153.6,1.28,1],[231.5,163.9,1.59,1],[241.8,174.9,2.05,1],[251.5,186.4,2.34,1],[262.1,196.5,2.24,1],[275.5,200.1,1.84,1],[288,194.7,1.41,1],[294.6,182.6,1.25,1],[292.2,168.7,1.48,1],[284.9,155.6,1.93,1],[276.6,143.2,2.29,1],[267.5,131.2,2.31,1],[257.7,119.8,1.98,1],[247.1,109.2,1.52,1],[235.8,99.3,1.26,1],[223.9,90.1,1.38,1],[211.6,81.5,1.79,1],[199,73.3,2.21,1],[186.4,65.2,2.35,1],[173.8,56.9,2.1,1],[161.4,48.4,1.64,1],[149.3,39.6,1.3,1],[137.3,30.5,1.3,1],[125.5,21.2,1.65,1],[113.8,11.8,2.11,1],[102.2,2.3,2.35,1],[90.7,-7.4,2.2,1],[79.4,-17.3,1.78,1],[68.2,-27.3,1.37,1],[57.2,-37.6,1.26,1],[46.3,-47.9,1.53,1],[35.5,-58.4,1.99,1],[24.7,-68.9,2.31,1],[14,-79.4,2.28,1],[3.1,-89.8,1.92,1],[-7.8,-100,1.47,1],[-18.9,-110.1,1.25,1],[-30.3,-120,1.42,1],[-41.8,-129.6,1.85,1],[-53.6,-139,2.25,1],[-65.5,-148.1,2.33,1],[-77.7,-156.9,2.04,1],[-90,-165.5,1.58,1],[-102.5,-173.9,1.28,1],[-115.1,-182,1.33,1],[-127.8,-190,1.72,1],[-140.6,-197.9,2.16,1],[-153.5,-205.6,2.35,1],[-166.4,-213.3,2.16,1],[-179.4,-220.8,1.72,1],[-192.5,-228.3,1.33,1],[-205.6,-235.6,1.28,1],[-218.7,-242.9,1.58,1],[-232,-250,2.04,1],[-245.2,-257.1,2.33,1],[-258.5,-264.1,2.25,1],[-271.8,-271.1,1.85,1],[-285.1,-278,1.42,1],[-298.5,-284.8,1.25,1],[-312.2,-290.9,1.47,1],[-326.4,-291.5,1.92,1],[-338,-283.6,2.28,1],[-342.2,-270.4,2.31,1],[-337.3,-257.2,1.99,1],[-325.6,-248.6,1.53,1],[-311.9,-242.5,1.26,1],[-298.3,-236,1.37,1],[-284.9,-229.3,1.78,1],[-271.6,-222.3,2.2,1],[-258.5,-215,2.35,1],[-245.4,-207.5,2.11,1],[-232.6,-199.8,1.65,1],[-219.9,-191.7,1.3,1],[-207.3,-183.5,1.3,1]]},water:{width:24,p:[[-249.2,-119.5,0,1],[-237.3,-110.3,0,1],[-225.5,-101,0,1],[-213.8,-91.7,0,1],[-202,-82.4,0,1],[-190,-73.3,0,1],[-178,-64.3,0,1],[-165.7,-55.6,0,1],[-153.3,-47.2,0,1],[-140.8,-38.9,0,1],[-128.2,-30.7,0,1],[-115.5,-22.7,0,1],[-102.9,-14.6,0,1],[-90.3,-6.4,0,1],[-77.8,1.9,0,1],[-65.5,10.5,0,1],[-53.3,19.3,0,1],[-41.4,28.4,0,1],[-29.7,37.9,0,1],[-18.3,47.6,0,1],[-7.2,57.7,0,1],[3.6,68.1,0,1],[14.2,78.8,0,1],[24.5,89.7,0,1],[34.6,100.7,0,1],[44.7,111.9,0,1],[54.7,123.1,0,1],[64.9,134.1,0,1],[75.4,144.8,0,1],[86.3,155.2,0,1],[97.6,165,0,1],[109.4,174.3,0,1],[121.5,183.2,0,1],[133.7,191.8,0,1],[145.9,200.5,0,1],[158,209.4,0,1],[169.7,218.7,0,1],[180.8,228.7,0,1],[190,239.7,0,1],[195.9,252.2,0,1],[197.1,265.7,0,1],[193.4,278.8,0,1],[185.3,289.7,0,1],[173.8,297.1,0,1],[160.5,299.9,0,1],[146.9,298,0,1],[134.2,291.8,0,1],[122.5,283.1,0,1],[110.9,273.7,0,1],[98.8,264.9,0,1],[86.2,256.8,0,1],[73.3,249.1,0,1],[60.3,241.7,0,1],[47.3,234.1,0,1],[34.6,226.1,0,1],[22.2,217.7,0,1],[10.1,208.9,0,1],[-1.7,199.5,0,1],[-13,189.7,0,1],[-24.1,179.6,0,1],[-34.7,169,0,1],[-45.1,158.2,0,1],[-55.3,147.1,0,1],[-65.3,135.9,0,1],[-75.1,124.6,0,1],[-85,113.3,0,1],[-95,102.1,0,1],[-105.2,91,0,1],[-115.6,80.3,0,1],[-126.5,69.9,0,1],[-137.7,60,0,1],[-149.3,50.4,0,1],[-161.2,41.4,0,1],[-173.5,32.8,0,1],[-186.1,24.6,0,1],[-198.9,16.7,0,1],[-211.8,9.1,0,1],[-224.9,1.7,0,1],[-238,-5.6,0,1],[-251.2,-12.8,0,1],[-264.4,-20,0,1],[-277.5,-27.3,0,1],[-290.6,-34.7,0,1],[-303.6,-42.2,0,1],[-316.5,-49.8,0,1],[-329.4,-57.6,0,1],[-342.2,-65.4,0,1],[-355,-73.3,0,1],[-367.7,-81.2,0,1],[-380.4,-89.2,0,1],[-392.4,-97.6,0,1],[-402.8,-107.5,0,1],[-410.1,-119.5,0,1],[-413.4,-133,0,1],[-412.3,-146.8,0,1],[-406.8,-159.6,0,1],[-397.7,-170,0,1],[-385.6,-177,0,1],[-372,-180,0,1],[-357.7,-179.1,0,1],[-343.6,-175.1,0,1],[-329.9,-169.3,0,1],[-316.5,-162.6,0,1],[-303.4,-155.4,0,1],[-290.5,-147.7,0,1],[-277.8,-139.7,0,1],[-265.4,-131.2,0,1]]}}},e7={baga:{name:`Baga`,full:`Baga Beach`,area:`North Goa`,map:[73.751,15.556],text:`One long row of shacks and sunbeds, with the town packed in right behind.`},anjuna:{name:`Anjuna`,full:`Anjuna Beach`,area:`North Goa`,map:[73.74,15.576],text:`Black rocks, flea-market stalls and coconut palms.`},vagator:{name:`Vagator`,full:`Vagator Beach`,area:`North Goa`,map:[73.735,15.601],text:`Red cliffs, with the walls of old Chapora Fort on the hill above.`},miramar:{name:`Miramar`,full:`Miramar Beach`,area:`Panjim`,map:[73.808,15.483],text:`The city beach where the Mandovi river meets the sea. Flats behind, casino boats in front.`},palolem:{name:`Palolem`,full:`Palolem Beach`,area:`South Goa`,map:[74.0235,15.0095],text:`A quiet curved bay lined with palms and painted wooden huts.`}},t7=Object.keys(e7),n7=[`DAY`,`SUNSET`,`NIGHT`],r7={road:{name:`Circuit`,ride:`Racing Car`},sand:{name:`Sand`,ride:`Off-Roader`},water:{name:`Water`,ride:`Water Ride`}},i7={baga:200,anjuna:165,vagator:150,miramar:215,palolem:180},a7=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},o7={},s7=(e,t,n)=>`${e}-${t}${n?`-reverse`:``}`,c7={road:{baga:1,anjuna:2,vagator:2,miramar:0,palolem:1},sand:{baga:0,anjuna:1,vagator:2,miramar:1,palolem:1},water:{baga:0,anjuna:1,vagator:2,miramar:0,palolem:1}},l7=(e,t,n)=>`${e7[e].name} ${r7[t].name}${n?` Reverse`:``}`,u7=(e,t,n)=>{let r=t.lastIndexOf(`?`),i=e[r===-1||r<t.lastIndexOf(`/`)?t:t.slice(0,r)];return i?typeof i==`function`?i():Promise.resolve(i):new Promise((e,r)=>{(typeof queueMicrotask==`function`?queueMicrotask:setTimeout)(r.bind(null,Error(`Unknown variable dynamic import: `+t+(t.split(`/`).length===n?``:`. Note that variables only represent file names one level deep.`))))})},d7={},f7=e=>{let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<n.length;e++)n[e]=t.charCodeAt(e);return n};function p7(e,t,n,r,i,a,o){return(s,c)=>{let l=ov((s-r)/a,0,t-1.001),u=ov((c-i)/a,0,n-1.001),d=l|0,f=u|0,p=l-d,m=u-f,h=f*t+d;return o((e[h]*(1-p)+e[h+1]*p)*(1-m)+(e[h+t]*(1-p)+e[h+t+1]*p)*m)}}async function m7(e){if(d7[e])return d7[e];let t=(await u7(Object.assign({"./maps/anjuna.js":()=>S8(()=>import(`./anjuna-Cerl651h.js`),[],import.meta.url),"./maps/baga.js":()=>S8(()=>import(`./baga-wg28J_e-.js`),[],import.meta.url),"./maps/miramar.js":()=>S8(()=>import(`./miramar-B3vKqrDy.js`),[],import.meta.url),"./maps/palolem.js":()=>S8(()=>import(`./palolem-LjMo0iOG.js`),[],import.meta.url),"./maps/vagator.js":()=>S8(()=>import(`./vagator-eTnvcUhA.js`),[],import.meta.url)}),`./maps/${e}.js`,3)).default,n=f7(t.sdf),r=f7(t.sand),i=[];for(let e=0;e<t.b.length;e+=8){let[n,r,a,o,s,c,l,u]=t.b.slice(e,e+8);i.push({x:n,z:r,w:a,d:o,a:s*Math.PI/180,type:c,floors:l,onSand:u})}return d7[e]={...t,x1:t.x0+(t.nx-1)*10,z1:t.z0+(t.nz-1)*10,sdfBytes:n,buildings:i,sea:p7(n,t.nx,t.nz,t.x0,t.z0,10,e=>(e-128)*2),sandAt:p7(r,t.nx,t.nz,t.x0,t.z0,10,e=>e/255),hill:p7(f7(t.elev),t.ex,t.ez,t.x0,t.z0,20,e=>e/2)}}var h7=new URL(`asphalt_c-DgULBqga.webp`,import.meta.url).href,g7=new URL(`asphalt_n-BC6WW_lt.webp`,import.meta.url).href,_7=new URL(`asphalt_r-Br10fo1H.webp`,import.meta.url).href,v7=new URL(`sand_c-Co0J4RYL.webp`,import.meta.url).href,y7=new URL(`sand_n-DH8XTitG.webp`,import.meta.url).href,b7=new URL(`sand_r-nan_zSbU.webp`,import.meta.url).href,x7=new URL(`soil_c-DMgtmLLm.webp`,import.meta.url).href,S7=new URL(`soil_n-DboHpIcw.webp`,import.meta.url).href,C7=new URL(`soil_r-BYOQlpX5.webp`,import.meta.url).href,w7=new URL(`thatch_c-ooreT6dV.webp`,import.meta.url).href,T7=new URL(`thatch_n-DaZ-oXXV.webp`,import.meta.url).href,E7=new URL(`thatch_r-BoZineDb.webp`,import.meta.url).href,e9=new URL(`water_n-Qs4KlUwf.webp`,import.meta.url).href,t9=new URL(`wood_c-D1RtmkH4.webp`,import.meta.url).href,n9=new URL(`wood_n-CFuXjjU4.webp`,import.meta.url).href,r9=new URL(`wood_r-BtQyj8B3.webp`,import.meta.url).href,i9={SUNSET:new URL(new URL(`sunset-Da27cfqu.webp`,import.meta.url).href,``+import.meta.url),DAY:new URL(new URL(`day-BKdLqU_W.webp`,import.meta.url).href,``+import.meta.url),NIGHT:new URL(new URL(`night-DPqzI2tI.webp`,import.meta.url).href,``+import.meta.url),RAIN:new URL(new URL(`rain-Cm9Aly6-.webp`,import.meta.url).href,``+import.meta.url),STUDIO:new URL(new URL(`studio-QmHYzyl5.webp`,import.meta.url).href,``+import.meta.url)},a9=Object.assign({"./pbr/asphalt_c.webp":h7,"./pbr/asphalt_n.webp":g7,"./pbr/asphalt_r.webp":_7,"./pbr/sand_c.webp":v7,"./pbr/sand_n.webp":y7,"./pbr/sand_r.webp":b7,"./pbr/soil_c.webp":x7,"./pbr/soil_n.webp":S7,"./pbr/soil_r.webp":C7,"./pbr/thatch_c.webp":w7,"./pbr/thatch_n.webp":T7,"./pbr/thatch_r.webp":E7,"./pbr/water_n.webp":e9,"./pbr/wood_c.webp":t9,"./pbr/wood_n.webp":n9,"./pbr/wood_r.webp":r9}),o9=24,s9=Float32Array.from({length:256},(e,t)=>(2**(t/255*Math.log2(1153))-1)/o9),c9=Uint16Array.from(s9,e=>sm.toHalfFloat(e)),l9=sm.toHalfFloat(1),u9={},d9={};function f9(e){return u9[e]??=w8(i9[e].href).then(t=>{let n=t.width,r=t.height,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(t,0,0);let o=a.getImageData(0,0,n,r).data,s=new Uint16Array(n*r*4);for(let e=0;e<r;e++)for(let t=0,i=e*n*4,a=(r-1-e)*n*4;t<n;t++,i+=4,a+=4)s[a]=c9[o[i]],s[a+1]=c9[o[i+1]],s[a+2]=c9[o[i+2]],s[a+3]=l9;if(e!==`STUDIO`){let e=r/2-3,t=[0,0,0];for(let r=0;r<n;r++)for(let i=0;i<3;i++)t[i]+=Math.min(2,s9[o[(e*n+r)*4+i]])/n;let i=t.map(e=>sm.toHalfFloat(e*.5));for(let e=0;e<(r/2-1)*n*4;e+=4)s[e]=i[0],s[e+1]=i[1],s[e+2]=i[2]}let c=new Ss(s,n,r,ee,E);return c.mapping=303,c.magFilter=c.minFilter=g,c.wrapS=u,c.needsUpdate=!0,c.keep=!0,c.low=e=>{let t=Math.round(r*(.5-e/180)),i=[];for(let e=0;e<n;e++){let r=(t*n+e)*4;i.push([s9[o[r]],s9[o[r+1]],s9[o[r+2]]])}i.sort((e,t)=>e[0]+e[1]+e[2]-t[0]-t[1]-t[2]);let a=i.slice(n*.3|0,n*.8|0);return new Y(...[0,1,2].map(e=>a.reduce((t,n)=>t+n[e],0)/a.length))},c}).catch(t=>{throw delete u9[e],t})}function p9(e,t){if(!t.light){let n=new dh(e);t.light=n.fromEquirectangular(t).texture,n.dispose()}return t.light}async function m9(){await Promise.all([`sand`,`asphalt`,`soil`,`thatch`,`wood`,`water`].map(async e=>{if(d9[e])return;let[t,n,r]=await Promise.all([`c`,`n`,`r`].map(t=>T8(a9[`./pbr/${e}_${t}.webp`],t===`c`,8)));d9[e]={map:t,normalMap:n,roughnessMap:r}}))}var h9=(e,t=1,n=!0)=>({map:d9[e].map,normalMap:d9[e].normalMap,normalScale:new G(t,t),...n&&{roughnessMap:d9[e].roughnessMap},roughness:1,metalness:0}),g9=X,_9={};for(let e of[`fog_pars_vertex`,`fog_vertex`,`fog_pars_fragment`,`fog_fragment`,`alphahash_fragment`,`aomap_fragment`,`tonemapping_pars_fragment`])_9[e]=g9[e];var v9=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`,y9=e=>`vec3(${e.map(e=>e.toFixed(4)).join()})`,b9={DAY:[1.04,1,[1,1,1.01],[1.02,1.005,.975]],SUNSET:[1.11,1.08,[.96,.98,1.06],[1.07,1,.91]],NIGHT:[1.05,.94,[.95,.99,1.09],[1.03,1,.95]],RAIN:[1.05,.88,[.97,1,1.03],[1,1,1]]};function x9({name:e,fine:t,sunDir:n,sun:r,power:i,bounce:a,glow:o,haze:s}){let[c,l,u,d]=b9[e],f=y9(n.toArray()),p=y9(e===`DAY`?[1.75,1,.75]:[1,1,1]);g9.tonemapping_pars_fragment=_9.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping(vec3 color){vec3 c=ACESFilmicToneMapping(color);c=.18*pow(max(c,vec3(1e-5))/.18,vec3(${c}));float l=dot(c,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),c,${l.toFixed(2)})*mix(${y9(u)},${y9(d)},min(1.,sqrt(l)*1.1)),0.,1.);}`),g9.fog_pars_vertex=_9.fog_pars_vertex+`
#ifdef USE_FOG
varying vec3 vRw;varying float vRh;
#endif`,g9.fog_vertex=_9.fog_vertex+`
#ifdef USE_FOG
vRw=cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz;vRh=99.;
#if defined(USE_INSTANCING)&&defined(STANDARD)
vRh=(instanceMatrix*vec4(transformed,1.)).y-instanceMatrix[3].y;
#endif
#endif`,g9.fog_pars_fragment=_9.fog_pars_fragment+`
#ifdef USE_FOG
varying vec3 vRw;varying float vRh;${v9}
#endif`,g9.fog_fragment=`#ifdef USE_FOG
vec3 rd=vRw-cameraPosition;float rl=length(rd);rd/=max(rl,.001);float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
fogFactor=max(fogFactor,(1.-exp(-rl*${s.toFixed(5)}))*exp(-max(vRw.y-4.,0.)*.018)*.8);
float sg=pow(max(dot(rd,${f}),0.),6.)*${o.toFixed(2)};gl_FragColor.rgb=mix(gl_FragColor.rgb,min(fogColor*(vec3(1.)+${y9(r)}*sg),vec3(1.2)),fogFactor);
#endif`,g9.alphahash_fragment=_9.alphahash_fragment+(t?`
#if defined(USE_FOG)&&defined(STANDARD)&&!defined(CLEAN)&&!defined(LEAF)
{float n1=vn3(vRw*.31);
#ifdef USE_INSTANCING
float n2=vn3(vRw*1.9+7.);diffuseColor.rgb*=.86+.2*n1+.1*n2;
float dirt=(1.-smoothstep(.1,1.5,vRh+n2*.9-.3))*.42*step(vRh,50.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.095,.06),dirt*step(-.5,vRh));
#else
float pw=max(length(dFdx(vRw)),length(dFdy(vRw)));diffuseColor.rgb*=(.93+.12*n1)*mix(1.,.74+.52*vn3(vRw*24.),1.-smoothstep(.015,.07,pw));
vec3 gn=normalize(cross(dFdx(vRw),dFdy(vRw)));float sl=smoothstep(.1,.42,1.-abs(gn.y));if(sl>0.){float e1=1.-abs(2.*vn3(vec3(vRw.x*.55,vRw.y*.1,vRw.z*.55))-1.),e2=1.-abs(2.*vn3(vec3(vRw.x*1.7,vRw.y*.25,vRw.z*1.7)+9.)-1.);diffuseColor.rgb*=mix(1.,.55+.6*e1*(.55+.45*e2),sl*.75);}
#endif
}
#endif`:``),g9.aomap_fragment=_9.aomap_fragment+`
#if defined(USE_FOG)&&defined(STANDARD)
{vec3 wn=inverseTransformDirection(normal,viewMatrix);float ao=mix(.62,1.,smoothstep(-.9,.35,wn.y));
#ifdef USE_INSTANCING
ao*=mix(.5,1.,smoothstep(-.1,1.1,vRh));
#endif
reflectedLight.indirectDiffuse*=${p}*ao;reflectedLight.indirectSpecular*=ao;
reflectedLight.indirectDiffuse+=diffuseColor.rgb*${y9(a)}*(.5-.5*wn.y)*exp(-clamp(vRh,0.,30.)*.09)*step(vRh,50.);
#ifdef LEAF
{vec3 v=normalize(vRw-cameraPosition);float bk=max(0.,-dot(wn,${f})),th=pow(max(0.,dot(v,${f})),5.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.25,.45)*${y9(r)}*${i.toFixed(2)}*(bk*.16+th*.3);}
#endif
#ifdef SKIN
{float wr=max(0.,(dot(wn,${f})+.45)/1.45)-max(0.,dot(wn,${f}));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.42,.28)*${y9(r)}*${i.toFixed(2)}*wr*.22;}
#endif
}
#endif`}function S9(e,{size:t,steps:n,sunDir:r,sun:i,shade:a,cover:o}){let s=new ir(t,t,{type:E,depthBuffer:!1}),c=new Td({depthTest:!1,toneMapped:!1,uniforms:{S:{value:r},sunC:{value:i},shC:{value:a},cover:{value:o}},vertexShader:`varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 q;uniform vec3 S,sunC,shC;uniform float cover;${v9}
float fb(vec3 p){return vn3(p)*.52+vn3(p*2.1+3.)*.26+vn3(p*4.3+9.)*.14+vn3(p*8.9+2.)*.08;}
float den(vec3 p){float h=(p.y-1.)/.55;if(h<0.||h>1.)return 0.;float b=smoothstep(0.,.16,h)*(1.-smoothstep(.35,1.,h));return max(0.,fb(p*vec3(1.25,1.9,1.25)+vec3(4.,0.,8.))-(1.-cover)-(1.-b)*.3)*3.4;}
void main(){float r2=dot(q,q);if(r2>1.){gl_FragColor=vec4(0.);return;}vec3 d=normalize(vec3(2.*q.x,1.-r2,2.*q.y));if(d.y<.035){gl_FragColor=vec4(0.);return;}
float a=1./d.y,b=1.55/d.y,st=(b-a)/${n}.,T=1.;vec3 c=vec3(0.);float mu=dot(d,S),ph=.55+.9*pow(max(mu,0.),8.)+.25*mu*mu;vec3 p=d*(a+st*h31(vec3(q*913.,1.)));
for(int i=0;i<${n};i++){float n=den(p);if(n>.002){float l=den(p+S*.07)+den(p+S*.17)+den(p+S*.32);float li=exp(-l*.9)*(1.-.6*exp(-n*3.)),k=exp(-n*st*7.);c+=T*(1.-k)*(sunC*li*ph*1.7+shC*(.6+.7*(p.y-1.)));T*=k;if(T<.02)break;}p+=d*st;}
float f=smoothstep(.035,.2,d.y);gl_FragColor=vec4(c*f,(1.-T)*f);}`}),l=new yi,u=new bs(new hd(2,2),c),d=new sp,f=e.getRenderTarget(),p=e.shadowMap.autoUpdate;u.frustumCulled=!1,l.add(u),e.shadowMap.autoUpdate=!1,s.scissorTest=!0;for(let n=0;n<8;n++)s.scissor.set(0,n*t/8,t,t/8),e.setRenderTarget(s),e.render(l,d);return e.setRenderTarget(f),e.shadowMap.autoUpdate=p,u.geometry.dispose(),c.dispose(),s}var C9=t({box:()=>E9,cone:()=>tS,crumble:()=>nS,cyl:()=>eS,para:()=>oS,rock:()=>rS,seeded:()=>w9,shape:()=>T9,temple:()=>aS});function w9(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}function T9(...e){return c8(e.map(([e,t,n=0,r=0,i=0])=>{e.index&&(e=e.toNonIndexed());for(let t of Object.keys(e.attributes))t!==`position`&&e.deleteAttribute(t);e.translate(n,r,i),e.computeVertexNormals();let a=new Y(t),o=e.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([a.r,a.g,a.b],e*3);return e.setAttribute(`color`,new Ea(s,3)),e}))}var E9=(e,t,n)=>new ll(e,t,n),eS=(e,t,n,r=6)=>new ul(e,t,n,r),tS=(e,t,n=7)=>new dl(e,t,n);function nS(e,t,n){let r=e.attributes.position,i={},a=w9(n);for(let e=0;e<r.count;e++){let n=[r.getX(e),r.getY(e),r.getZ(e)].map(e=>e.toFixed(2)).join(),o=i[n]??=[a()-.5,a()-.5,a()-.5];r.setXYZ(e,r.getX(e)+o[0]*t,r.getY(e)+o[1]*t,r.getZ(e)+o[2]*t)}return e}var rS=(e,t)=>nS(new pd(e,1),e*.5,t),iS=(e,t,n,r=.45)=>{let i=e/2,a=n/2,o=i*r,s=[],c=(...e)=>s.push(...e.flat()),l=[-i,0,a],u=[i,0,a],d=[i,0,-a],f=[-i,0,-a],p=[-o,t,0],m=[o,t,0];c(l,u,m,l,m,p,d,f,p,d,p,m,u,d,m,f,l,p);let h=new _o;return h.setAttribute(`position`,new no(s,3)),h},aS=()=>T9([E9(12,4.4,16),`#F6D9A8`,0,2.2],[iS(14,3,18),`#B5533A`,0,4.4],[eS(3.4,3.8,4,24),`#F0894A`,0,7.4,-4],[new _d(3.6,28,14,0,6.3,0,1.57),`#F6F1E6`,0,9.3,-4],[eS(.1,.3,2,6),`#E0A82E`,0,13.6,-4],[eS(1.5,2,9,20),`#F6F1E6`,0,4.5,14],...[2,4,6,8].map(e=>[eS(2,2,.3,20),`#F0894A`,0,e,14]),[eS(.1,1.2,1.4,20),`#F0894A`,0,9.8,14],[E9(6,3.2,.3),`#8A4A2C`,0,1.7,8.05]),oS=()=>T9(...Array.from({length:12},(e,t)=>[new _d(4.6,3,9,t*6.2832/12,.5236,0,1.2).scale(1,.82,1),t%2?`#F5F7FA`:`#ffffff`,0,26]),[E9(.5,1.1,.4),`#23262E`,0,21.5],...[-4,-1.4,1.4,4].map(e=>[E9(.03,Math.hypot(6,e),.03).rotateZ(-Math.atan(e/6)),`#D9DCE0`,e*.5,24.7]),[E9(5,.9,1.8),`#F5F7FA`,22,.4],[E9(1.2,.8,1.4),`#1D5FA8`,21,1],[E9(.05,.05,30).rotateX(.75).rotateY(1.571),`#F5F7FA`,11,11]),sS=[[27,.24,8],[17,.2,-31],[11,.15,37],[7.1,.105,-58],[4.6,.065,66],[3.1,.04,14],[2.05,.025,-40],[1.33,.015,81],[.83,.0085,25]].map(([e,t,n])=>{let r=6.2832/e,i=n*Math.PI/180;return[Math.cos(i),Math.sin(i),r,t,Math.sqrt(9.81*r)]}),cS=6;function lS(e,t,n,r={}){let i=e+4*Math.sin(t*.031),a=t+4*Math.sin(e*.031+1.7),o=0,s=0,c=0;for(let e=0;e<cS;e++){let[t,r,l,u,d]=sS[e],f=(t*i+r*a)*l-d*n,p=Math.exp(Math.sin(f)-1),m=2*p*Math.cos(f)*u*l;o+=(2*p-.93)*u,s+=t*m,c+=r*m,i-=t*m*6,a-=r*m*6}return r.y=o,r.sx=s,r.sz=c,r}var uS=e=>e.toFixed(4),dS=`
const vec4 WV[${sS.length}]=vec4[${sS.length}](${sS.map(e=>`vec4(${e.slice(0,4).map(uS).join()})`).join()});
// foot: how much sea one dot of the picture covers; waves smaller than that melt away instead of flickering
vec3 waves(vec2 q,float t,float foot,int many){
vec2 p=q+4.*sin(q.yx*.031+vec2(0.,1.7));vec3 o=vec3(0.);
for(int i=0;i<many;i++){vec4 v=WV[i];float f=dot(v.xy,p)*v.z-sqrt(9.81*v.z)*t,e=exp(sin(f)-1.),s=2.*e*cos(f)*v.w*v.z,see=1.-smoothstep(1.2,3.6,foot*v.z);o+=vec3((2.*e-.93)*v.w,v.xy*s)*see;p-=v.xy*s*6.;}
return o;}
`;function fS(e,t,{high:n=`1.`,head:r=``,fine:i=!0}={}){e.uniforms.now=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vWp;varying float vAmp,vHi;uniform float now;${r}${dS}`).replace(`#include <begin_vertex>`,`vec3 transformed=position;vec2 wq=(modelMatrix*vec4(position,1.)).xz;vWp=wq;vAmp=${n};vHi=waves(wq,now,0.,${cS}).x*vAmp;transformed.y+=vHi;
#ifdef USE_NORMALMAP
vNormalMapUv=wq/9.;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vWp;varying float vAmp,vHi;uniform float now;vec3 wv;float farOut;${dS}`).replace(`void main() {`,`void main() {
farOut=length(fwidth(vWp));wv=waves(vWp,now,farOut,${i?sS.length:cS})*vec3(vAmp,vec2(max(vAmp,.3)));`).replace(`#include <normal_fragment_begin>`,`float faceDirection=1.;vec3 normal=normalize((viewMatrix*vec4(-wv.y,1.,-wv.z,0.)).xyz);
#ifdef USE_NORMALMAP_TANGENTSPACE
mat3 tbn=getTangentFrame(-vViewPosition,normal,vNormalMapUv);
#endif
vec3 nonPerturbedNormal=normal;`).replace(`#include <normal_fragment_maps>`,X.normal_fragment_maps.replace(`mapN.xy *= normalScale;`,`mapN.xy=(texture2D(normalMap,vNormalMapUv+vec2(now*.05,now*.031)).xy*2.-1.)*.6+(texture2D(normalMap,vNormalMapUv.yx*1.73+vec2(-now*.043,now*.057)).xy*2.-1.)*.6;mapN.xy*=normalScale*(1.-smoothstep(.02,.5,farOut)*.85);`)).replace(`#include <envmap_physical_pars_fragment>`,X.envmap_physical_pars_fragment.replace(`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );`,`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );reflectVec.y=abs(reflectVec.y)+.03;reflectVec=normalize(reflectVec);`))}function pS(e,t=2600){let n=e?144:80,r=e?76:40,i=[0,0,0],a=[];for(let e=0;e<r;e++)for(let a=0;a<n;a++){let o=1.2*(t/1.2)**(e/(r-1)),s=(a+e%2/2)/n*6.2832;i.push(Math.cos(s)*o,0,Math.sin(s)*o)}for(let e=0;e<n;e++){a.push(0,1+(e+1)%n,1+e);for(let t=0;t<r-1;t++){let r=1+t*n+e,i=1+t*n+(e+1)%n;a.push(r,i,r+n,i,i+n,r+n)}}let o=new _o,s=i.length/3;return o.setAttribute(`position`,new no(i,3)),o.setAttribute(`normal`,new no(new Float32Array(s*3).fill(0).map((e,t)=>+(t%3==1)),3)),o.setAttribute(`uv`,new no(new Float32Array(s*2),2)),o.setIndex(a),o}var{shape:mS,box:hS,cyl:gS,crumble:_S,rock:vS,seeded:yS}=C9,bS=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},xS=(e,t,n)=>e+(t-e)*n,SS=e=>new Y(e),CS=(...e)=>e.map(SS);function wS(e,t,n,r){let i=e.pts[t],a=e.dir[t],o=(n-i[0])*a[0]+(r-i[1])*a[1],s=e.pts[(t+(o>=0?1:e.N-1))%e.N];return i[2]+(s[2]-i[2])*Math.min(1,Math.abs(o)/e.ds)}var TS={tempo:`dray`,taxi:`hopper`,sedan:`sedan`,hatch:`hatch`,auto:`auto`,scooter:`scooter`,pilot:`pilot`,bus:`bus`,pickup:`pickup`},ES={tempo:4.1,taxi:4.2,sedan:4.24,hatch:3.96,auto:2.7,scooter:1.85,pilot:2.1,bus:9.4,pickup:4.4},eC={scooter:[0,-.02,-.25],pilot:[0,0,-.3]},tC=[1.2,1.3,3.1],nC={tempo:[`#101114`,`#101114`,`#16171B`,`#F2F2EE`],taxi:[`#121317`,`#121317`,`#F2F2EE`],sedan:[`#F6F7F8`,`#F6F7F8`,`#C9CDD3`,`#7E1F26`,`#24405E`,`#3A3D42`],hatch:[`#F6F7F8`,`#B3242B`,`#2D5C94`,`#C9CDD3`,`#5B6066`],auto:[`#15161A`,`#15161A`,`#1E7A46`],scooter:[`#B9342A`,`#F4F1EA`,`#2F6AA8`,`#23262C`,`#D8AE3A`,`#5F8F8A`],pickup:[`#F4F1EA`,`#D9A62E`,`#3E7F66`]},rC={LOW:{ratio:1.25,shadow:0,area:0,amount:.5,view:620,smoke:40,bloom:!1,cell:8},MEDIUM:{ratio:1.5,shadow:1024,area:90,amount:.8,view:900,smoke:120,bloom:!1,cell:5},HIGH:{ratio:2,shadow:2048,area:150,amount:1,view:1300,smoke:250,bloom:!0,cell:5}},iC={DAY:{sun:`#FFF1D6`,power:3.5,high:46,fog:1500,hide:[3,3,3],light:.85},SUNSET:{sun:`#FFAE6E`,power:3.3,high:10,fog:1300,hide:[34,2.2,5.5],light:1.15},NIGHT:{sun:`#9DB4E8`,power:.55,high:42,fog:800,hide:[16,16,16],light:2.4},RAIN:{sun:`#DCE6F2`,power:.5,high:50,fog:520,hide:[17,17,17],light:1}},aC={baga:{green:`#8E9A58`,dust:`#C6A683`,sand:`#EBCF9E`,shack:14.5,huts:0,palms:230,trees:110,rocks:10,water:[`#5FA9A0`,`#1D6C86`],people:150,sails:4},anjuna:{green:`#7F9150`,dust:`#B98A62`,sand:`#DDB987`,shack:25,huts:.25,palms:330,trees:190,rocks:150,water:[`#5AA39A`,`#1B667F`],people:80,sails:1},vagator:{green:`#8D9250`,dust:`#B0704A`,sand:`#E0BE8C`,shack:30,huts:.15,palms:240,trees:190,rocks:130,water:[`#4F9F9C`,`#175F7C`],people:60,sails:1},miramar:{green:`#74904C`,dust:`#B9AD9C`,sand:`#D9BE94`,shack:70,huts:0,palms:170,trees:170,rocks:6,water:[`#7DA08C`,`#33707A`],people:70,sails:0},palolem:{green:`#64883F`,dust:`#AD8357`,sand:`#EED7AC`,shack:17,huts:.62,palms:560,trees:260,rocks:46,water:[`#5BB5AA`,`#15738A`],people:80,sails:1}},oC=[`SUSEGAD SHACK`,`FISH THALI`,`KOKUM CORNER`,`SOL KADI BAR`,`BEACH KITCHEN`,`PALM & POI`,`COCONUT CLUB`,`SUNSET GRILL`,`BEBINCA BAY`,`TODDY TREE`,`CHILLI PRAWNS`,`MANGO MOON`,`WATER SPORTS`,`COLD COCONUTS`,`SEA BREEZE`,`HAMMOCK HOUSE`],sC=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new al(r);return i.colorSpace=_t,i.anisotropy=4,i},cC=()=>globalThis.scheduler?.yield?.()??new Promise(e=>setTimeout(e));async function lC(e,t,n,r,i,a,o,{time:s=`SUNSET`,weather:c=`CLEAR`,quality:l=`MEDIUM`,stop:d,open:f=!1}={}){let p=rC[l],m=c===`RAIN`,h=s===`NIGHT`,_=m&&!h?iC.RAIN:iC[s],v=aC[a],y=yS(a.length*77+5),b=new ui,x=[],S=new Set,C=l!==`LOW`,{sea:w,sandAt:T,hill:D}=r;e.add(b);let O=o===`water`,k=o===`sand`,A=o===`road`,j=n.width/2,M=j+n.verge,N=p.view;e.environment=p9(t,i),e.environmentIntensity=_.light*(m&&h?.7:1);let ee=_.high*Math.PI/180,P=new K(-.951*Math.cos(ee),Math.sin(ee),.309*Math.cos(ee)),te=i.low(Math.max(2.5,_.hide[0])).multiplyScalar(h?1.1:1),ne=Math.min(N*.98,_.fog*(m&&h?.7:1)),re=m?`RAIN`:s,ie=new Y(_.sun);e.fog=new vi(p.bloom?te:function(e,t){let[n,r,i,a]=b9[t],o=[e.r,e.g,e.b].map(e=>Math.max(0,.18*(e/.18)**n)),s=.2126*o[0]+.7152*o[1]+.0722*o[2],c=Math.min(1,Math.sqrt(s)*1.1);return e.setRGB(...o.map((e,t)=>Math.min(1,Math.max(0,(s+(e-s)*r)*(i[t]+(a[t]-i[t])*c)))))}(function(e,t){let n=t/.6,r=e.r*n,i=e.g*n,a=e.b*n,o=e=>(e*(e+.0245786)-90537e-9)/(e*(.983729*e+.432951)+.238081),s=o(.59719*r+.35458*i+.04823*a),c=o(.076*r+.90834*i+.01566*a),l=o(.0284*r+.13383*i+.83777*a),u=e=>Math.max(0,Math.min(1,e));return new Y(u(1.60475*s-.53108*c-.07367*l),u(-.10208*s+1.10813*c-.00605*l),u(-.00327*s-.07276*c+1.07602*l))}(te,t.toneMappingExposure),re),ne*.22,ne),x9({name:re,fine:C,sunDir:P,sun:ie.toArray(),power:_.power,bounce:new Y(v.dust??`#B08A60`).lerp(SS(`#C9B08A`),.5).multiply(ie).multiplyScalar(_.power*Math.sin(ee)*.09+.01).toArray(),glow:h?.1:m?.05:s===`SUNSET`?.9:.35,haze:m?.0016:s===`SUNSET`?7e-4:4e-4});let ae=!m&&S9(t,{size:{LOW:384,MEDIUM:640,HIGH:1024}[l],steps:{LOW:12,MEDIUM:18,HIGH:30}[l],sunDir:P,sun:ie.clone().multiplyScalar(h?.07:s===`SUNSET`?1.5:1.9),shade:h?SS(`#0B1020`):s===`SUNSET`?SS(`#8C7088`).multiplyScalar(.7):SS(`#A9BCD2`).multiplyScalar(.9),cover:h?.44:s===`SUNSET`?.52:.5}),oe={value:0},se={sunD:{value:P},sunL:{value:new Y(h?`#BFD0FF`:s===`SUNSET`?`#FF9A45`:`#FFF1D2`)},sunK:{value:m?0:h?.16:s===`SUNSET`?1:.55},dusk:{value:+(!m&&s===`SUNSET`)}},ce=new bs(new _d(1,48,32),new Td({side:1,depthWrite:!1,fog:!1,uniforms:{sky:{value:i},hide:{value:new K(..._.hide).multiplyScalar(Math.PI/180)},fogC:{value:te},haze:{value:m?.5:.16},cl:{value:ae?ae.texture:null},drift:oe,...se},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}`,fragmentShader:`uniform sampler2D sky,cl;uniform float drift;uniform vec3 hide;uniform vec3 fogC;uniform float haze,sunK,dusk;uniform vec3 sunD,sunL;varying vec3 d;void main(){vec3 v=normalize(d);float az=atan(v.z,v.x),e=asin(clamp(v.y,-1.,1.)),s=(v.x*-.951+v.z*.309)/max(.001,length(v.xz)),m=mix(hide.x,mix(hide.z,hide.y,smoothstep(.985,.998,s)),smoothstep(.42,.72,s));e=max(e,0.);
      float q=m+e*(1.-m/1.5708);vec3 c=texture2D(sky,vec2(az/6.28318+.5,q/3.14159+.5)).rgb;${ae?`if(v.y>.03){vec2 k=v.xz/(1.+v.y);float cs=cos(drift),sn=sin(drift);k=mat2(cs,sn,-sn,cs)*k;vec4 cc=texture2D(cl,k*.5+.5);c=c*(1.-cc.a)+cc.rgb;}`:``}c=mix(c,fogC,(1.-smoothstep(0.,haze,e))*(1.-.75*smoothstep(.5,.95,s)));float mu=max(0.,dot(v,sunD)),open=1.${ae?`-.8*texture2D(cl,v.xz/(1.+max(v.y,0.))*.5+.5).a`:``};c=mix(c,vec3(1.,.5,.2),dusk*pow(max(s,0.),5.)*(1.-smoothstep(0.,.3,e))*.55);c+=sunL*sunK*open*(smoothstep(.99962,.99982,mu)*9.+pow(mu,700.)*1.6+pow(mu,48.)*.2+dusk*pow(mu,7.)*.1);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.006;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));ce.scale.setScalar(N*.97),ce.renderOrder=2,ce.frustumCulled=!1,S.add(ce),b.add(ce);let le=new gp(_.sun,_.power);if(p.shadow){le.castShadow=!0,le.shadow.mapSize.set(p.shadow,p.shadow),le.shadow.bias=-12e-5,le.shadow.normalBias=.045;let e=p.area/2;Object.assign(le.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:420})}S.add(le).add(le.target),b.add(le,le.target);let ue=performance.now(),I=async()=>(performance.now()-ue>8&&(await cC(),ue=performance.now()),d?.()&&ae?.dispose?.(),d?.()),L=(e={})=>new ef({roughness:.85,...e}),de=m?.45:1,fe=(e,t,n={})=>{let r={...h9(e,t,C),...n};return r.roughness*=de,r},pe=(e,t,r=0)=>{e=(e%n.N+n.N)%n.N;let i=n.pts[e],a=n.dir[e];return[i[0]-a[1]*t,i[2]+r,i[1]+a[0]*t]},me=(e,t,r)=>{let i=e/n.ds,a=Math.floor(i),o=pe(a,t,r),s=pe(a+1,t,r);return o.map((e,t)=>e+(s[t]-e)*(i-a))},he=(e,t,n)=>{let r=new bs(e,t);return r.receiveShadow=!0,r.castShadow=!!n&&!!p.shadow,b.add(r),r},ge=(e,t,n,r,i)=>e.push(...t,...i,...r,...t,...r,...n),_e=(e,t,n)=>{let r=new _o;return r.setAttribute(`position`,new no(e,3)),r.computeVertexNormals(),he(r,L({color:t,roughness:.6,side:2,...n}))},ve=(e,t,{ok:r=()=>!0,along:i=0,shadow:a,lanes:o}={})=>{let s=[],c=[],l=[],u=[];for(let t of e){let e=t.length,a=s.length/3;for(let r=0;r<=n.N;r++)t.forEach(([t,a],u)=>{let d=pe(r,t,a);s.push(d[0],d[1],d[2]),o&&c.push(t,r*n.ds),i?l.push(u/(e-1),r*n.ds/i):l.push(d[0]/5,d[2]/5)});for(let i=0;i<n.N;i++)if(r(i,Math.sign(t[0][0])))for(let t=0;t<e-1;t++){let n=a+i*e+t;u.push(n,n+e,n+1,n+1,n+e,n+e+1)}}if(!u.length)return null;let d=new _o;return d.setAttribute(`position`,new no(s,3)),d.setAttribute(`uv`,new no(l,2)),o&&d.setAttribute(`lane`,new no(c,2)),d.setIndex(u),d.computeVertexNormals(),t.side=2,he(d,t,a)},ye=[-1,1],be=(e,t,n,r)=>ve(ye.flatMap(n=>t.map(([t,r])=>[[n*(M-e),t],[n*(M-e),r],[n*(M+e),r],[n*(M+e),t]])),n,{shadow:!0,...r}),xe=({gloss:e=[.7,0],side:t,glow:n}={})=>{let r=L({vertexColors:!0,roughness:e[0],metalness:e[1],flatShading:!0,...t&&{side:t}});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vShine;`).replace(`#include <color_vertex>`,`#include <color_vertex>
vShine=min(color.r,min(color.g,color.b))>.985?1.:max(color.r,max(color.g,color.b))<.03&&color.b>color.r*1.25?2.:0.;
#ifdef USE_INSTANCING_COLOR
if(vShine<.5||vShine>1.5)vColor.rgb=color.rgb;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vShine;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
if(vShine>1.5){roughnessFactor=.07;metalnessFactor=.4;}else if(vShine<.5){roughnessFactor=max(roughnessFactor,.72);metalnessFactor*=.3;}`),(h||n)&&(e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if(distance(vColor.rgb,vec3(1.,.921,.701))<.05||distance(vColor.rgb,vec3(1.,.694,.254))<.05)totalEmissiveRadiance+=vColor.rgb*1.6;`))},r.customProgramCacheKey=()=>`painted`+h+!!n,r},Se=new li,Ce=SS(`#fff`),we=(e,t,n,r=!0)=>{if(!t.length)return null;let i=new ic(e,n??xe(),t.length);return t.forEach(([e,t,n,r,a=1,o,s=0],c)=>{Se.position.set(e,t,n),Se.rotation.set(s,r,0,`YXZ`),Array.isArray(a)?Se.scale.set(...a):Se.scale.setScalar(a),Se.updateMatrix(),i.setMatrixAt(c,Se.matrix),i.setColorAt(c,o||Ce)}),i.castShadow=r&&!!p.shadow,n?.shade&&(i.customDepthMaterial=n.shade),i.receiveShadow=!0,b.add(i),i},Te=[],Ee=(e,t,n=xe(),r=!0,i=120,{far:a,tiny:o,thin:s=n,swap:c=150,cut:l=1e9}={})=>{if(!t.length)return;let u={};for(let e of t)(u[Math.floor(e[0]/i)+`,`+Math.floor(e[2]/i)]??=[]).push(e);e.computeBoundingSphere();let d=e.boundingSphere.radius+e.boundingSphere.center.length(),f=[],p=0;for(let[e,t]of Object.entries(u)){let[n,r]=e.split(`,`),a=new oo().setFromPoints(t.map(e=>new K(e[0],e[1],e[2])));a.radius+=d*Math.max(...t.flatMap(e=>e[4]??1)),f.push({sphere:a,from:p,n:t.length,x:(+n+.5)*i,z:(+r+.5)*i,r:i*.6,level:0,lit:!1}),p+=t.length}let m=Object.values(u).flat(),h=we(e,m,n,r),g=[h,a&&we(a,m,s,r),o&&we(o,m,s,!1)].filter(Boolean);for(let e of g)e.frustumCulled=!1,e.boundingSphere=new oo,e.instanceMatrix.setUsage(Ct),e.instanceColor.setUsage(Ct),e.onBeforeShadow=()=>e.count=e.lit,e.onBeforeRender=()=>e.count=e.all;Te.push({meshes:g,cells:f,swap:c,cut:l,casts:h.castShadow,matrix:h.instanceMatrix.array.slice(),colour:h.instanceColor.array.slice()})},et=new cc,tt=new sr,nt=(e,t,n)=>{let r=0;for(let i of[!0,!1]){for(let a of e.cells)a.level===n&&a.lit===i&&(t.instanceMatrix.array.set(e.matrix.subarray(a.from*16,(a.from+a.n)*16),r*16),t.instanceColor.array.set(e.colour.subarray(a.from*3,(a.from+a.n)*3),r*3),r+=a.n);i&&(t.lit=r)}t.count=t.all=r,t.visible=r>0;for(let[e,n]of[[t.instanceMatrix,16],[t.instanceColor,3]])e.clearUpdateRanges(),e.addUpdateRange(0,r*n),e.needsUpdate=!0},rt=le.shadow.getFrustum(),it=e=>{e.updateMatrixWorld(),et.setFromProjectionMatrix(tt.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),p.shadow&&(le.updateMatrixWorld(),le.target.updateMatrixWorld(),le.shadow.updateMatrices(le))},at=e=>{for(let t of Te){let n=!1;for(let r of t.cells){let i=Math.sqrt((e.x-r.x)**2+(e.z-r.z)**2)-r.r,a=i<t.cut&&t.casts&&rt.intersectsSphere(r.sphere),o=i<t.cut&&(a||et.intersectsSphere(r.sphere))?t.meshes[2]&&i>t.swap*3+40?3:t.meshes[1]&&i>t.swap?2:1:0;(o!==r.level||a!==r.lit)&&(r.level=o,r.lit=a,n=!0)}(n||!t.ready)&&t.meshes.forEach((e,n)=>nt(t,e,n+1)),t.ready=!0}},ot={},st=(e,t,n)=>ot[e+!!t+!!n]??=px(e,{night:t&&h,far:n,dusk:h}),R={LOW:.4,MEDIUM:.6,HIGH:1.3}[l],ct=(e,t,{swap:n=60,cut:r,lit:i,shadow:a=!0,size:o=60}={})=>e.forEach(([s,c,u,d],f)=>Ee(dx(s,`near`,c,u,d),t.filter((t,n)=>n%e.length===f),st(s,i),a,o,{far:dx(s,`far`,c,u,d),thin:st(s,i,!0),swap:n*R,tiny:cx(s).geo.tiny&&dx(s,`tiny`,c,u,d),cut:r&&r*(l===`LOW`?.7:1)})),lt=e=>Math.round(e*p.amount),ut=e=>e[Math.floor(y()*e.length)];if(await I())return null;let z=new Map;O||n.pts.forEach((e,t)=>{let n=Math.floor(e[0]/44)*4096+Math.floor(e[1]/44);z.has(n)?z.get(n).push(t):z.set(n,[t])});let dt=(e,t)=>{let r=1e9,i=-1,a=Math.floor(e/44),o=Math.floor(t/44);for(let s=a-1;s<=a+1;s++)for(let a=o-1;a<=o+1;a++)for(let o of z.get(s*4096+a)||[]){let a=n.pts[o],s=(a[0]-e)**2+(a[1]-t)**2;s<r&&(r=s,i=o)}return[Math.sqrt(r),i]},B=[];if(f&&k&&!O){let e=[];for(let t=0;t<n.N;t++){let[r,i]=n.pts[t],a=w(r,i);if(a>-27||a<-110)continue;let o=w(r+14,i)-w(r-14,i),s=w(r,i+14)-w(r,i-14),c=Math.hypot(o,s)||1,l=[o/c,s/c],u=-l[0]*n.dir[t][1]+l[1]*n.dir[t][0];if(Math.abs(u)<.75)continue;let d=0;for(;w(r+l[0]*d,i+l[1]*d)<-9&&d<160;)d+=3;d<160&&e.push({i:t,x:r,z:i,a:l,len:d,side:Math.sign(u)})}e.sort((e,t)=>e.len-t.len);for(let t of e)B.length<4&&B.every(e=>Math.min(Math.abs(t.i-e.i),n.N-Math.abs(t.i-e.i))>n.N/7)&&B.push(t)}let V=(e,t,n=0)=>B.some(r=>{let i=(e-r.x)*r.a[0]+(t-r.z)*r.a[1],a=Math.abs((e-r.x)*r.a[1]-(t-r.z)*r.a[0]);return i>0&&i<r.len+6&&a<12+n}),ft=(e,t)=>B.some(r=>t===r.side&&Math.min(Math.abs(e-r.i),n.N-Math.abs(e-r.i))<=4),pt=(e,t)=>{let n=w(e,t);return n>=0?-.12-Math.min(5,n*.07):xS((1.6+D(e,t)*bS(4,46,-n))*bS(0,9,-n),Math.min(1.5,.06-n*.075),bS(.25,.75,T(e,t)))},mt=(e,t,[r,i]=dt(e,t))=>{let a=pt(e,t);return i<0||r>42?a:xS(wS(n,i,e,t),a,bS(15,k?24:40,r))},ht=(e,t,n,r,i)=>{let a=Math.cos(i),o=Math.sin(i),s=[mt(e,t)];for(let i of[-.5,.5])for(let c of[-.5,.5])s.push(mt(e+a*i*n+o*c*r,t-o*i*n+a*c*r));return[Math.min(...s),Math.max(...s)]},gt=(e,t,n=0)=>e>r.x0+n&&e<r.x1-n&&t>r.z0+n&&t<r.z1-n,_t=Math.ceil((r.x1-r.x0)/40)+1,vt=new Float32Array(_t*(Math.ceil((r.z1-r.z0)/40)+2));for(let e of r.buildings){let t=(e.x-r.x0)/40,n=(e.z-r.z0)/40;for(let e of[0,1])for(let r of[0,1])vt[(Math.floor(n)+r)*_t+Math.floor(t)+e]+=(e?t%1:1-t%1)*(r?n%1:1-n%1)*.32}let yt=(e,t)=>{if(!gt(e,t,1))return 0;let n=(e-r.x0)/40,i=(t-r.z0)/40,a=n|0,o=i|0,s=o*_t+a,c=n-a,l=i-o;return Math.min(1,(vt[s]*(1-c)+vt[s+1]*c)*(1-l)+(vt[s+_t]*(1-c)+vt[s+_t+1]*c)*l)},bt=SS(v.sand),xt=SS(v.sand).multiplyScalar(.52),St=SS(v.green),wt=SS(v.dust),Tt=SS(`#A4552F`),Et=SS(v.green).multiplyScalar(.62),en=new Y,tn=L(fe(`sand`,.9)),H=h9(`soil`,1,C),U=new Ss(r.sdfBytes,r.nx,r.nz,F),nn={value:0},rn=new nr(r.x0-5,r.z0-5,r.nx*10,r.nz*10);U.magFilter=U.minFilter=g,U.needsUpdate=!0,tn.vertexColors=!0,tn.onBeforeCompile=e=>{an(e),e.uniforms.map2={value:H.map},e.uniforms.nrm2={value:H.normalMap},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float splat;varying float vSplat;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSplat=splat;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D map2,nrm2;varying float vSplat;`).replace(`#include <map_fragment>`,`vec4 g1=texture2D(map,vMapUv),g2=texture2D(map2,vMapUv*.8);float gs=smoothstep(.3,.7,vSplat+(g2.g-.75)*.6);diffuseColor*=mix(g1,g2,gs)*(.86+.28*texture2D(map2,vMapUv*.071).g);`).replace(`texture2D( normalMap, vNormalMapUv ).xyz`,`mix(texture2D(normalMap,vNormalMapUv),texture2D(nrm2,vNormalMapUv*.8),gs).xyz`)};let an=e=>{Object.assign(e.uniforms,{sdfW:{value:U},boxW:{value:rn},tide:nn}),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D sdfW;uniform vec4 boxW;uniform float tide;float soak;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
{float w=(texture2D(sdfW,(vRw.xz-boxW.xy)/boxW.zw).r*255.-128.)*2.;soak=smoothstep(0.,2.5,w+7.+2.2*sin(tide*.8+vRw.z*.03)+1.1*sin(vRw.z*.17));diffuseColor.rgb*=1.-.34*soak;roughnessFactor=mix(roughnessFactor,.09,soak);}`)},on=new Map,sn=(e,t)=>{let n=dt(e,t),i=n[0]>16&&on.get(Math.floor((e-r.x0)/160)+`,`+Math.floor((t-r.z0)/160));if(!i)return mt(e,t,n);let a=(e-i.x0)/i.size,o=(t-i.z0)/i.size,s=Math.min(i.nx-1,Math.floor(a)),c=Math.min(i.nx-1,Math.floor(o)),l=a-s,u=o-c,d=c*(i.nx+1)+s,f=i.h,p=d+i.nx+1;return l+u<1?f[d]+(f[d+1]-f[d])*l+(f[p]-f[d])*u:f[p+1]+(f[p]-f[p+1])*(1-l)+(f[d+1]-f[p+1])*(1-u)},cn={},ln=(e,t,n,i,a,o,s)=>{let c=Math.round(n/a),l=Math.round(i/a),{pos:u,uv:d,col:f,sp:p,idx:h}=cn[s]??={pos:[],uv:[],col:[],sp:[],idx:[]},g=u.length/3,_=(e,t,n)=>{let r=o(e,t),i=bS(9,20,r),a=bS(.3,.7,T(e,t))*(1-i),s=w(e,t),c=Math.max(bS(-26,-10,s),k?1-bS(26,44,dt(e,t)[0]):0),l=Math.hypot(pt(e+6,t)-pt(e-6,t),pt(e,t+6)-pt(e,t-6))/12,h=Math.max(a,c*(1-bS(4,9,r)));en.copy(St).lerp(wt,Math.min(1,.15+yt(e,t)*1.1+.25*Math.sin(e*.021+t*.013)*Math.sin(t*.017))).lerp(Et,i*(.7+.3*Math.sin(e*.11)*Math.sin(t*.13+e*.05))).lerp(Tt,bS(.28,.55,l)),en.lerp(bt,h).lerp(xt,h*bS(-9,-2.5,s)),m&&en.multiplyScalar(.72),u.push(e,r-n,t),d.push(e/5,t/5),f.push(en.r,en.g,en.b),p.push(1-h)};for(let n=0;n<=l;n++)for(let r=0;r<=c;r++)_(e+r*a,t+n*a,0);n===160&&on.set(Math.floor((e-r.x0)/160)+`,`+Math.floor((t-r.z0)/160),{x0:e,z0:t,size:a,nx:c,h:Float32Array.from({length:(c+1)*(l+1)},(e,t)=>u[(g+t)*3+1])});for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=g+e*(c+1)+t,r=n+c+1;h.push(n,r,n+1,n+1,r,r+1)}let v=[];for(let e=0;e<c;e++)v.push([e,0]);for(let e=0;e<l;e++)v.push([c,e]);for(let e=c;e>0;e--)v.push([e,l]);for(let e=l;e>0;e--)v.push([0,e]);let y=u.length/3;for(let[n,r]of v)_(e+n*a,t+r*a,2.5);v.forEach(([e,t],n)=>{let r=(n+1)%v.length,i=g+t*(c+1)+e,a=g+v[r][1]*(c+1)+v[r][0];h.push(i,a,y+n,a,y+r,y+n)})},W=(e,t)=>{let n=dt(e,t);return mt(e,t,n)-(1-bS(13,22,n[0]))*(p.cell>5?1.5:1)};for(let e=r.x0;e<r.x1;e+=160)for(let t=r.z0;t<r.z1;t+=160){let r=e+80,i=t+80,a=1e9;if(!O)for(let e=0;e<n.N;e+=4)a=Math.min(a,Math.max(Math.abs(n.pts[e][0]-r),Math.abs(n.pts[e][1]-i))-80);let o=!0;for(let n=0;n<5&&o;n++)for(let r=0;r<5;r++)if(w(e+n*40,t+r*40)<60){o=!1;break}if(o||ln(e,t,160,160,a<46?p.cell:O&&Math.abs(w(r,i))<130?10:20,W,[e,t].map(e=>Math.floor(e/160/3)).join()),await I())return null}{let e=r.x0,t=r.z0,n=e+Math.ceil((r.x1-e)/160)*160,i=t+Math.ceil((r.z1-t)/160)*160,o=(r,o)=>{let s=w(r,o),c=Math.max(e-r,r-n,t-o,o-i,0),l=.5+.3*Math.sin(r*.007+1)*Math.cos(o*.006)+.2*Math.sin(r*.017+o*.011);return pt(r,o)+(s>-30?0:bS(60,620,Math.min(c,-s))*l*({palolem:95,miramar:26}[a]??52))};for(let[r,a,s,c]of[[n,t-640,1280,i-t+1280],[e,t-640,n-e,640],[e,i,n-e,640]])if(ln(r,a,s,c,40,o,`beyond`+r),await I())return null}for(let{pos:e,uv:t,col:n,sp:r,idx:i}of Object.values(cn)){let a=new _o;for(let[i,o,s]of[[`position`,e,3],[`uv`,t,2],[`color`,n,3],[`splat`,r,1]])a.setAttribute(i,new no(o,s));if(a.setIndex(i),a.computeVertexNormals(),he(a,tn),await I())return null}if(await I())return null;let un=h9(`water`).normalMap.clone();un.needsUpdate=!0;let dn=h?.22:m?.8:1,fn=he(pS(C),L({color:`#fff`,roughness:.13,normalMap:un,normalScale:new G(.34,.34),transparent:!0,envMapIntensity:.5}));fn.position.y=-.02,S.add(fn),fn.frustumCulled=!1,fn.renderOrder=-1;let mn={uniforms:{sdf:{value:U},box:{value:rn}},head:`uniform sampler2D sdf;uniform vec4 box;`,high:`smoothstep(0.,34.,(texture2D(sdf,(wq-box.xy)/box.zw).r*255.-128.)*2.)`},hn=(e,t)=>{let n=lS(e,t,nn.value),r=bS(0,34,w(e,t));return n.y*=r,n.sx*=r,n.sz*=r,n},q=(e,t,n=1)=>{if(!e)return;let r=new K(0,1,0),i=new K,a=new pn;S.add(e),x.push((o,s,c,l)=>{t.forEach(([t,o,s,c=0,u=1],d)=>{if((t-l.x)**2+(s-l.z)**2>48400)return;let f=hn(t,s);Se.position.set(t,o+f.y,s),Se.quaternion.setFromUnitVectors(r,i.set(-f.sx*n,1,-f.sz*n).normalize()).multiply(a.setFromAxisAngle(r,c)),Se.scale.setScalar(u),Se.updateMatrix(),e.setMatrixAt(d,Se.matrix)}),e.instanceMatrix.needsUpdate=!0})},gn=[],_n=p.bloom&&!h?function(e){let t=new ir(e,e/2,{type:E}),n=new dp,r=new sr,i=new sr,a=new xo(new K(0,1,0),0),o={mir:{value:t.texture},mirM:{value:new sr},mirY:{value:0}};return{u:o,render(e,s,c,l,u){i.set(1,0,0,0,0,-1,0,2*l,0,0,1,0,0,0,0,1),r.multiplyMatrices(i,c.matrixWorld),n.projectionMatrix.copy(c.projectionMatrix),n.matrixAutoUpdate=!1,n.matrix.copy(r).multiply(new sr().makeScale(1,-1,1)),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrix).invert(),n.matrixWorldAutoUpdate=!1,n.projectionMatrixInverse.copy(c.projectionMatrixInverse),o.mirM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),o.mirY.value=l,a.constant=-l-.02;let d=u.map(e=>e.visible),f=e.shadowMap.autoUpdate,p=e.getRenderTarget(),m=e.clippingPlanes;u.forEach(e=>e.visible=!1),e.shadowMap.autoUpdate=!1,e.clippingPlanes=[a],e.setRenderTarget(t),e.clear(),e.render(s,n),e.setRenderTarget(p),e.clippingPlanes=m,e.shadowMap.autoUpdate=f,u.forEach((e,t)=>e.visible=d[t])},dispose:()=>t.dispose()}}(1024):null,vn=(e,t)=>{Object.assign(e.uniforms,_n.u),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D mir;uniform mat4 mirM;uniform float mirY;`).replace(`#include <opaque_fragment>`,`{vec4 mp=mirM*vec4(vRw.x,mirY,vRw.z,1.);vec3 mn=inverseTransformDirection(normal,viewMatrix);vec2 mu=mp.xy/mp.w*.5+.5+mn.xz*${t.shake};float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),${t.edge});float mk=clamp(fr*${t.much},0.,.85)*(1.-smoothstep(.4,1.2,abs(vRw.y-mirY)));mk*=step(0.,min(mu.x,mu.y))*step(max(mu.x,mu.y),1.);outgoingLight=mix(outgoingLight,texture2D(mir,mu).rgb,mk);}
          #include <opaque_fragment>`)};if(fn.material.onBeforeCompile=e=>{_n&&!(m&&A)&&vn(e,{shake:`.12`,edge:`3.`,much:`.8`}),Object.assign(e.uniforms,mn.uniforms,{near:{value:SS(v.water[0]).multiplyScalar(dn)},deep:{value:SS(v.water[1]).multiplyScalar(dn*.75)},foamC:{value:new Y(1,1,1).multiplyScalar(h?.35:.95)}}),fS(e,nn,{...mn,fine:C}),Object.assign(e.uniforms,se),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 sunD,sunL;uniform float sunK;`).replace(`#include <opaque_fragment>`,`{vec3 rr=reflect(normalize(vRw-cameraPosition),inverseTransformDirection(normal,viewMatrix));float gl=max(0.,dot(normalize(vec3(rr.x,abs(rr.y),rr.z)),sunD));outgoingLight+=sunL*sunK*(1.-foam)*(pow(gl,380.)*6.+pow(gl,40.)*.32);}
#include <opaque_fragment>`).replace(`#include <common>`,`#include <common>
uniform sampler2D sdf;uniform vec4 box;uniform vec3 near,deep,foamC;float foam;`).replace(`#include <map_fragment>`,`float w=(texture2D(sdf,(vWp-box.xy)/box.zw).r*255.-128.)*2.;float br=texture2D(normalMap,vWp*.045).r,b2=texture2D(normalMap,vWp*.23+now*.01).g;float ph=fract(w/19.+now*.13+.55*sin(vWp.y*.021+sin(vWp.x*.017)*1.7)+br*.35);foam=smoothstep(0.,.05,ph)*(1.-smoothstep(.05,.42,ph))*(1.-smoothstep(14.,70.,w))*smoothstep(.36,.62,b2+(1.-ph)*.22)*${O?`.3*(1.-smoothstep(10.,30.,w))`:`1.`};float sw=w+1.8+sin(now*.8+vWp.y*.03)*2.2+br*3.;foam=max(foam,(1.-smoothstep(1.5,6.,sw))*smoothstep(.34,.6,b2+.12));foam=clamp(foam,0.,1.);vec3 body=mix(near,deep,smoothstep(2.,105.,w));float hi=wv.x*vAmp;body*=1.+clamp(hi,-.6,.6)*.75;body+=near*max(hi,0.)*1.3*pow(max(0.,1.-abs(normalize(vViewPosition).y)),2.);foam=max(foam,smoothstep(.55,1.05,hi+b2*.2)*smoothstep(.54,.72,texture2D(normalMap,vWp.yx*.61-now*.02).g*.6+texture2D(normalMap,mat2(.8,.6,-.6,.8)*vWp*.137).r*.5)*.75);diffuseColor.rgb=mix(body,foamC,foam);diffuseColor.a=mix(${O?`.8`:`.62`},.97,smoothstep(0.,26.,w));diffuseColor.a=max(diffuseColor.a,foam);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(mix(roughness,.34,smoothstep(.1,2.5,farOut)),.85,foam);`)},x.push((e,t)=>{nn.value=mx.value=t,O||(fn.position.y=-.02+Math.sin(t*.7)*.05)}),await I())return null;let J=e=>k||A&&n.surf[e],yn=e=>A&&!n.surf[e],bn=CS(`#F07A2A`,`#1D5FA8`,`#FFC81F`,`#D9356B`,`#1E9E8A`);if(O){let e=[],t=[],r=Math.floor(n.length/7),i=Math.floor(n.length/42);for(let t=0;t<r;t++)for(let i of[-1,1])e.push([...me(t*n.length/r,i*M,0),0,1,SS(t%2?`#F0561D`:`#F5F7FA`)]);for(let e=0;e<i;e++)for(let i of[-1,1])t.push([...me((e*6+2.5)*n.length/r,i*(M+.4),0),0,1,bn[e%5]]);let a=we(new _d(.55,12,8),e,L({roughness:.3})),o=we(new dl(1,3,12).translate(0,1.3,0),t,L({roughness:.35}));q(a,e),q(o,t);let s=L({color:`#F5F7FA`});s.onBeforeCompile=e=>{Object.assign(e.uniforms,mn.uniforms,{now:nn}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float now;${mn.head}${dS}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec2 wq=(modelMatrix*vec4(position,1.)).xz;transformed.y+=waves(wq,now,0.,6).x*${mn.high};`)},be(.03,[[.02,.08]],s)}else{let e=L(fe(`asphalt`,.4,{color:`#CFC5B6`,...m&&{roughness:.25}})),t=e=>{let t=L(fe(`sand`,s===`SUNSET`?.7:1.1));return t.color.copy(bt).multiplyScalar(e*(m?.72:1)),t},r=L(fe(`soil`,1));e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 lane;varying vec2 vLane;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLane=lane;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv*=2.6;vNormalMapUv*=2.6;
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv*=2.6;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLane;float oily,dusty;`).replace(`#include <map_fragment>`,`#include <map_fragment>
{float o=vLane.x,m=vLane.y,n=vn3(vRw*.8),n2=vn3(vRw*3.1+4.);float a=abs(abs(o)-${(j/2).toFixed(2)});
float track=exp(-pow((a-.85)/.38,2.)*1.4);diffuseColor.rgb*=1.-.2*track*(.6+.5*n);
vec2 c=vec2(floor(m/23.),step(0.,o));float h=fract(sin(dot(c,vec2(12.98,78.23)))*43758.5),h2=fract(h*91.3);
vec2 p=vec2(m-(c.x*23.+4.+h2*14.),abs(o)-${(j/2).toFixed(2)}-(h2-.5)*1.4),e=vec2(1.2+h2*2.6,.7+h*.7);
vec2 d=abs(p)-e;float sq=(1.-smoothstep(0.,.05,max(d.x,d.y)))*step(h,.42),rim=(1.-smoothstep(.03,.09,abs(max(d.x,d.y))))*step(h,.42);
diffuseColor.rgb*=mix(1.,h2>.5?.66:1.22,sq);diffuseColor.rgb*=1.-.55*rim;
oily=smoothstep(.7,.86,vn3(vec3(o*1.5,m*.8,2.)))*exp(-pow(a/.5,2.));diffuseColor.rgb*=1.-.5*oily;
dusty=smoothstep(${(j-1.7).toFixed(2)},${(j+.1).toFixed(2)},abs(o)+(n-.5)*1.5+(n2-.5)*.5)*${m?`.25`:`.8`};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(DUST)*(.75+.4*n2),dusty);}`.replace(`DUST`,wt.toArray().map(e=>(e*.62).toFixed(3)).join(`,`))).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(roughnessFactor,.35,oily*.7),.95,dusty);`),m&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_fragment>`,`float pool=smoothstep(.52,.7,vn3(vRw*vec3(.22,1.,.22))*.7+vn3(vRw*.9+3.)*.3);roughnessFactor=mix(.5,.1,pool);
#include <lights_physical_fragment>`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectSpecular*=.3+.45*pool;reflectedLight.directSpecular*=.35+.4*pool;
#include <aomap_fragment>`)),_n&&m&&vn(e,{shake:`.05`,edge:`2.2`,much:`1.`})},r.color.copy(wt).multiplyScalar(m?.72:1);let i=ve([[[-j,0],[0,.05],[j,0]]],e,{ok:yn,lanes:!0});i&&gn.push(i);let a=sC(512,512,e=>{let t=h9(`sand`).map.image;e.drawImage(t,0,0,512,512);let n=yS(5);for(let t=0;t<26;t++){let r=40+n()*420,i=8+n()*8;for(let a=0;a<512;a+=7)e.fillStyle=`rgba(110,74,40,${.04+n()*.08})`,e.fillRect(r+Math.sin(a/512*6.283+t)*9,a,i,4)}});a.wrapS=a.wrapT=u;let o=t(.93);o.map=a,o.normalScale.set(.6,.6),ve([[[-j,0],[0,0],[j,0]]],o,{ok:J,along:16}),ve(ye.map(e=>[[e*j,0],[e*(M+.6),.02],[e*16.5,0],[e*19,-1.4]]),r,{ok:yn}),ve(ye.map(e=>[[e*j,0],[e*(j+.7),.2],[e*(j+1.8),.03],[e*(M+.6),.05],[e*16.5,0],[e*19,-1.4]]),t(1),{ok:J}),ve(ye.map(e=>[[e*(j-.55),.03],[e*(j-.38),.03]]),L({color:`#E9E6DC`,roughness:.6}),{ok:yn});let c=[],l=Math.floor(n.length/9);for(let e=0;e<l;e++){let t=e*n.length/l;if(yn(Math.floor(t/n.ds)%n.N))for(let[e,n]of[[0,1.6],[1.6,3.2]])ge(c,me(t+e,-.08,.07),me(t+e,.08,.07),me(t+n,.08,.07),me(t+n,-.08,.07))}c.length&&_e(c,`#E9E6DC`);let d=sC(256,256,e=>{let t=yS(9);e.fillStyle=`#6f675e`,e.fillRect(0,0,256,256);for(let n=0;n<8;n++)for(let r=0;r<8;r++){let i=112+t()*26;e.fillStyle=(r+n)%4==0?`rgb(${i*1.02},${i*.76},${i*.64})`:`rgb(${i},${i*.95},${i*.86})`,e.fillRect(r*32+1,n*32+1,30,30),e.fillStyle=`rgba(40,30,22,${t()*.22})`,e.fillRect(r*32+1+t()*14,n*32+1+t()*14,16,16)}});d.wrapS=d.wrapT=u,d.anisotropy=8;for(let e of ye){let t=Array.from({length:n.N},(t,n)=>{let r=pe(n,e*(M+.4+2.5));return yn(n)&&dt(r[0],r[2])[0]>M+2.5-.4}),r=e=>t[e]&&t[(e+1)%n.N];ve([[[e*(M+.42),.17],[e*(M+.4+2.5),.17]]],L({map:d,roughness:m?.35:.85}),{ok:r,along:2.5}),ve([[[e*(M+.18),0],[e*(M+.2),.19],[e*(M+.42),.19]],[[e*(M+.4+2.5),.19],[e*(M+.6+2.5),.19],[e*(M+.62+2.5),-.1]]],L({color:m?`#77736C`:`#A8A297`,roughness:.9}),{ok:r,along:3})}let f=[],p=[];for(let e=37;e<n.length-30;e+=61)yn(Math.floor(e/n.ds)%n.N)&&f.push([...me(e,(e%2?1:-1)*j*.42,.062),0,1]);for(let e=190;e<n.length-90;e+=340){let t=Math.floor(e/n.ds)%n.N;if(yn(t)&&yn((t+3)%n.N))for(let t=-j+.8;t<j-.9;t+=1.1)ge(p,me(e,t,.068),me(e,t+.55,.068),me(e+3,t+.55,.068),me(e+3,t,.068))}we(gS(.36,.36,.012,18),f,L({color:`#2B2A29`,roughness:.45,metalness:.7}),!1),p.length&&_e(p,`#D9D5CA`);let h=sC(64,16,e=>{let t=yS(3);e.fillStyle=`#C7A548`,e.fillRect(0,0,64,16),e.fillStyle=`#34322F`,e.fillRect(0,0,32,16);for(let n=0;n<90;n++)e.fillStyle=`rgba(${t()<.5?`70,58,44`:`190,180,160`},${t()*.4})`,e.fillRect(t()*64,t()*16,1+t()*5,1+t()*2)});h.wrapS=h.wrapT=u,h.rotation=Math.PI/2,be(.16,[[-.2,.46]],L({map:h,roughness:.7}),{ok:yn,along:3}),be(.035,[.42,.8].map(e=>[e,e+.06]),L({color:`#D8B26A`,roughness:.9}),{ok:(e,t)=>J(e)&&!ft(e,t)});let g=[],_=[];for(let e=0;e<n.N;e++)if(J(e))for(let t of[-1,1])ft(e,t)||(g.push([...pe(e,t*M,.45),0,1]),e%5==0&&_.push([...pe(e,t*(M+.1),0),Math.atan2(-n.dir[e][1],n.dir[e][0]),1,bn[(e/5|0)%5]]));let v=L(fe(`wood`,1));we(gS(.06,.07,1.3),g,v),we(mS([gS(.035,.045,3.6,5),`#CDA768`,0,1.8],[hS(.95,2.1,.03),`#ffffff`,.5,2.4]),_,xe({side:2}))}let xn=[],Sn=[];for(let e=0;e<3;e++)for(let t=0;t<n.width*2;t++){let n=e*.5,r=-j+t*.5;ge((e+t)%2?xn:Sn,me(n,r,.08),me(n,r+.5,.08),me(n+.5,r+.5,.08),me(n+.5,r,.08))}O||(_e(xn,`#14151A`),_e(Sn,`#F5F3EC`));let Cn=new ui;Cn.position.set(...pe(0,0)),Cn.rotation.y=-Math.atan2(n.dir[0][1],n.dir[0][0]),b.add(Cn);let wn=L({color:`#2B2E35`,roughness:.4,metalness:.8}),Tn=mS([hS(.5,9.6,.5),`#ffffff`,0,4.6]);for(let e of[-1,1]){let t=new bs(Tn,L({color:`#FFC81F`,roughness:.45}));t.position.set(0,0,e*(M+1)),t.castShadow=!!p.shadow,Cn.add(t)}let En=sC(2048,256,()=>{}),er=()=>{let e=En.image.getContext(`2d`);e.fillStyle=`#FFC81F`,e.fillRect(0,0,2048,256),e.fillStyle=`#14151A`,e.fillRect(0,0,2048,14),e.fillRect(0,242,2048,14),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 170px Ubuntu, sans-serif`,e.fillText(e7[a].name.toUpperCase(),1024,134,1200),e.font=`700 62px Ubuntu, sans-serif`,e.fillText(`SUNSHINE`,220,134),e.fillText(`GOA`,1840,134);for(let t of[470,1690])e.beginPath(),e.arc(t,128,34,Math.PI,0),e.fill(),e.fillRect(t-50,138,100,9);En.needsUpdate=!0};er(),document.fonts?.load(`700 170px Ubuntu`).then(er).catch(()=>{});let tr=L({map:En,roughness:.5,emissive:`#fff`,emissiveMap:En,emissiveIntensity:h?.8:.12}),rr=new bs(hS(.4,3,M*2+2.6),[tr,tr,wn,wn,wn,wn]);rr.position.y=8.1,rr.castShadow=!!p.shadow,Cn.add(rr);let ar={1:[],"-1":[]};for(let e=0,t=-99;e<n.N;e++)if(Math.abs(n.bend[e])>1/75){if(e-t>9)for(let t=0;t<6;t++)ar[Math.sign(n.bend[e])].push([e-4+t*3,-Math.sign(n.bend[e])]);t=e}for(let e of[1,-1])if(ar[e].length){let t=sC(128,128,t=>{t.fillStyle=`#FFC81F`,t.fillRect(0,0,128,128),t.strokeStyle=`#14151A`,t.lineWidth=26,e<0&&(t.translate(128,0),t.scale(-1,1)),t.beginPath(),t.moveTo(42,18),t.lineTo(90,64),t.lineTo(42,110),t.stroke(),t.strokeStyle=`#8D9399`,t.lineWidth=9,t.strokeRect(0,0,128,128)}),r=L({color:`#6E747A`,roughness:.5,metalness:.4}),i=L({map:t,roughness:.4,emissive:`#fff`,emissiveMap:t,emissiveIntensity:h?.7:.1}),a=hS(1.6,1.6,.1),o=a.attributes.uv,s=[],c=ar[e].map(([e,t])=>{let r=pe(e,t*(M+1.1),1.75),i=n.dir[(e%n.N+n.N)%n.N];return s.push([...pe(e,t*(M+1.15),.4),0,1]),[...r,Math.atan2(-i[0],-i[1]),1]});for(let e=0;e<o.count;e++)(e<16||e>19)&&o.setXY(e,.012,.5);we(a,c,i).receiveShadow=!1,we(hS(.1,1.9,.1),s,r)}if(await I())return null;let or=Math.ceil((r.x1-r.x0)/4)+2,cr=new Uint8Array(or*(Math.ceil((r.z1-r.z0)/4)+2)),lr=(e,t,n,i)=>{let a=Math.max(0,Math.floor((e-n-r.x0)/4)),o=Math.min(or-1,Math.floor((e+n-r.x0)/4)),s=Math.max(0,Math.floor((t-n-r.z0)/4)),c=Math.min(cr.length/or-1,Math.floor((t+n-r.z0)/4));for(let e=s;e<=c;e++)for(let t=a;t<=o;t++)if(i(e*or+t))return!0;return!1},ur=(e,t,n,r)=>{lr(e,t,n,e=>{cr[e]|=r})},dr=(e,t,n,r=15)=>lr(e,t,n,e=>cr[e]&r),fr=(e,t,n)=>{if(B.length){let r=w(e,t);if(r>-11-n&&r<7||V(e,t,n))return!1}return O||dt(e,t)[0]>M+.9+n};if(!O)for(let e of n.pts)ur(e[0],e[1],M-1,1);let pr=n.pts.reduce((e,t)=>e+t[0],0)/n.N,mr=n.pts.reduce((e,t)=>e+t[1],0)/n.N,hr=(e,t)=>{let n=w(e+14,t)-w(e-14,t),r=w(e,t+14)-w(e,t-14),i=Math.hypot(n,r)||1;return[n/i,r/i]};{let e=[],t=[],n=[],i=[];for(let a of r.roads){let r=a[0]/2,o=[];for(let e=1;e<a.length-2;e+=2){let[t,n,r,i]=a.slice(e,e+4),s=Math.hypot(r-t,i-n),c=Math.max(1,Math.ceil(s/9));for(let a=+(e>1);a<=c;a++)o.push([t+(r-t)*a/c,n+(i-n)*a/c])}let s=0,c;o.forEach((i,a)=>{let l=o[Math.max(0,a-1)],u=o[Math.min(o.length-1,a+1)],d=Math.hypot(u[0]-l[0],u[1]-l[1])||1,f=-(u[1]-l[1])/d,p=(u[0]-l[0])/d;ur(i[0],i[1],r+.3,4);let m=e.length/3,h=mt(...i),g=Math.abs(mt(i[0]+f*r,i[1]+p*r)-mt(i[0]-f*r,i[1]-p*r))/(2*r),_=(O||dt(...i)[0]>15)&&g<.3&&Math.abs(h-(c??h))<3;c=h;for(let n of[-1,1]){let a=i[0]+f*r*n,o=i[1]+p*r*n;e.push(a,Math.max(mt(a,o),mt(...i))+.16,o),t.push(a/5,o/5)}_&&s&&n.push(m-2,m,m-1,m-1,m,m+1),s=_}),a[0]>=4&&o.length>9&&i.push(o)}let a=new _o;a.setAttribute(`position`,new no(e,3)),a.setAttribute(`uv`,new no(t,2)),a.setIndex(n),a.computeVertexNormals();let o=L(fe(`asphalt`,.7,{color:`#C4BBAE`}));o.side=2,o.polygonOffset=!0,o.polygonOffsetFactor=-1,n.length&&he(a,o),r.ways=i}let gr={h_braz:5,h_vill:5.4,h_flor:5.2,h_euro:8.4,h_sobr:8.8,h_marla:7.2,h_3040:8.2,h_tin:3.3,h_market:7.4,h_shop:7.8,h_apt:14.5,h_hotel:19},_r={v1:[`h_braz`,`h_vill`,`h_flor`],v2:[`h_euro`,`h_sobr`,`h_marla`],f1:[`h_braz`,`h_3040`,`h_vill`],f2:[`h_3040`,`h_marla`,`h_sobr`],tin:[`h_tin`],shop:[`h_market`,`h_shop`],h3:[`h_apt`,`h_hotel`,`h_market`],h3t:[`h_apt`,`h_shop`,`h_euro`]},vr=Object.fromEntries(Object.keys(gr).map(e=>[e,[]])),yr=[],br=[],xr=CS(`#F3E9D2`,`#F2C14E`,`#E98B5A`,`#7FB2D6`,`#F4F1EA`,`#E8A6B0`,`#9CC7A0`,`#F0D79A`,`#D9694A`,`#FFFFFF`,`#C9DCE4`,`#B8A3D1`),Sr=[],Cr=[];for(let e of r.buildings){if(e.onSand&&k||r.fort&&Math.max(e.w,e.d)>60&&Math.hypot(e.x-r.fort[0],e.z-r.fort[1])<200||(Math.max(e.w,e.d)/2,!O&&dt(e.x,e.z)[0]<M+1+Math.min(e.w,e.d)/2))continue;let t=e.a;if(!O){let r=1e9,i;for(let t=0;t<n.N;t+=5){let a=(n.pts[t][0]-e.x)**2+(n.pts[t][1]-e.z)**2;a<r&&(r=a,i=n.pts[t])}(i[0]-e.x)*Math.sin(t)+(i[1]-e.z)*Math.cos(t)<0&&(t+=Math.PI),e.road=Math.sqrt(r)}let[i,o]=ht(e.x,e.z,e.w,e.d,e.a);if(o-i>2.6)continue;let s=i-.35,c=[e.x,s,e.z,t];for(let t of e.w>16?[-.33,0,.33]:[0])ur(e.x+Math.cos(e.a)*t*e.w,e.z-Math.sin(e.a)*t*e.w,Math.max(e.d,Math.min(e.w,12))/2,2);if(e.type===3){c[1]=xS(i,o,.5),Sr.push(c);continue}if(e.type===4){Cr.push(c);continue}if(e.type===1){br.push([e,c]);continue}let l=e.w*e.d,u=y(),{m:d,n:f,r2:p,W:m,D:h}=_r[l>330||e.floors>2?u<.7?`h3`:`h3t`:a===`miramar`?u<.3?`f2`:u<.5?`h3`:u<.75?`v2`:`shop`:l<45?u<.55?`tin`:`f1`:e.road<34&&u<.3?`shop`:u<.52?`v1`:u<.72?`v2`:u<.86?`f2`:`f1`].map(t=>{let n=cx(t).size,r=gr[t]/n[1],i=n[0]*r,a=n[2]*r,o=Math.max(1,Math.round(e.w/i)),s=Math.max(1,Math.round(e.d/a));return{m:t,n:o,r2:s,W:i,D:a,cost:Math.abs(Math.log(e.w/o/i))+Math.abs(Math.log(e.d/s/a))+y()*.7}}).sort((e,t)=>e.cost-t.cost)[0],g=e.w/f,_=e.d/p,v=xS(i,o,.5),b=gr[d]*Math.min(1.25,Math.max(.78,Math.sqrt(g*_/(m*h)))),x=ut(xr);v-i>.25&&yr.push([e.x,v+.04,e.z,t,[e.w*.98,v-i+.8,e.d*.98]]);for(let n=0;n<f;n++)for(let r=0;r<p;r++){let i=(n-(f-1)/2)*g,a=(r-(p-1)/2)*_;vr[d].push([e.x+Math.cos(t)*i+Math.sin(t)*a,v,e.z-Math.sin(t)*i+Math.cos(t)*a,t,[g,b,_],f>2?ut(xr):x])}}for(let[e,t]of Object.entries(vr))if(ct([[e,[1,1,1]]],t,{swap:85,lit:!0}),await I())return null;{let e=L(fe(`soil`,1.4));e.color.set(`#A5654A`),we(hS(1,1,1).translate(0,-.5,0),yr,e)}if(!Sr.length&&a===`baga`)for(let e=0;e<400;e++){let e=pr+(y()-.2)*500,t=mr+(y()-.5)*600;if(T(e,t)<.1&&fr(e,t,15)&&!dr(e,t,14)){Sr.push([e,pt(e,t)-.3,t,-Math.PI/2]),ur(e,t,13,2);break}}if(ct([[`church`,[15,17,20]]],Sr,{swap:160,lit:!0}),await I())return null;if(we(aS(),Cr.map(e=>[...e,.75]),L({vertexColors:!0,flatShading:!0,roughness:.8,emissive:`#fff`,emissiveIntensity:h?.06:0})),r.fort){let[e,t]=r.fort,n=Array.from({length:22},(n,r)=>{let i=r/22*6.283,a=62+16*Math.sin(i*3+1)+9*Math.sin(i*5);return[e+Math.cos(i)*a*1.25,t+Math.sin(i)*a*.8]}),i=[],a=[];n.forEach(([e,t],r)=>{let[o,s]=n[(r+1)%22],c=Math.hypot(o-e,s-t),l=pt(e,t),u=pt(o,s);ur(e,t,8,2),r!==9&&i.push([(e+o)/2,(l+u)/2-1,(t+s)/2,-Math.atan2(s-t,o-e),[c+.6,1,1]]),r%3==0&&a.push([e,l-1,t,r,1])});let o=L(fe(`soil`,1.6));o.color.set(`#8C4228`),we(hS(1,7,2.2).translate(0,3.2,0),i,o),we(gS(3.4,4.4,9,12).translate(0,4.2,0),a,o);let s=[];for(let e of i)for(let t=0;t<6;t++){let n=(t/5-.5)*e[4][0];s.push([e[0]+Math.cos(e[3])*n,e[1]+7.1,e[2]-Math.sin(e[3])*n,e[3],1])}we(hS(1.4,1,2.3),s,o)}let wr=[],Tr=[],Er=[];for(let e=r.x0+20;e<r.x1-20;e+=5)for(let t=r.z0+20;t<r.z1-20;t+=5){let n=T(e,t),r=w(e,t);if(n<.3||n>.72||r>-34)continue;let[i,a]=hr(e,t);T(e+i*16,t+a*16)<.8||(e-pr)**2+(t-mr)**2>760**2||Er.push([e,t,y()])}Er.sort((e,t)=>e[2]-t[2]);for(let[e,t]of Er){let n=y()<v.huts,r=n?4:6.6;if(!fr(e,t,r)||dr(e,t,r)||[...wr,...Tr].some(r=>Math.hypot(r[0]-e,r[2]-t)<(n?9:v.shack)))continue;let[i,a]=hr(e,t),[o,s]=ht(e,t,r*2,r*1.8,Math.atan2(i,a));s-o>1.3||(ur(e,t,r-.5,2),(n?Tr:wr).push([e,s-.05,t,Math.atan2(i,a),.94+y()*.16]))}for(let[e,t]of br){let[n,r]=hr(e.x,e.z),i=Math.atan2(n,r);if(!fr(e.x,e.z,5))continue;let[o,s]=ht(e.x,e.z,10,10,i);s-o>1.3||(t[1]=s-.35,e.w*e.d>75&&a!==`palolem`?wr.push([t[0],t[1]+.3,t[2],i,Math.min(1.25,Math.sqrt(e.w*e.d)/10)]):Tr.push([t[0],t[1]+.3,t[2],i,1]))}we(hS(13,1.5,10.6).translate(0,-.76,0),wr.map(e=>e.slice(0,5)),L({color:`#B79A74`})),we(hS(4.6,1.5,5).translate(0,-.76,0),Tr.map(e=>e.slice(0,5)),L({color:`#8A6B4B`}));let ei=(e,t)=>e.map(e=>[...e.slice(0,5),ut(t)]);if(ct([[`shack`,[13.4,8,11.6],[0,-1.35,0]]],wr,{swap:90,lit:!0}),await I()||(ct([[`hut2`,[4.6,5,5.6],[0,-.3,0]],[`hut1`,[5.4,4.4,5.6]],[`shack`,[6,5.2,5.8],[0,-.4,0]]],Tr,{swap:70,lit:!0}),await I()))return null;let ti=sC(1024,1024,()=>{}),ni=()=>{let e=ti.image.getContext(`2d`),t=[`#1D5FA8`,`#FFC81F`,`#D9356B`,`#1E8E7A`,`#14151A`,`#F07A2A`];oC.forEach((n,r)=>{let i=r%2*512,a=(r>>1)*128,o=t[r%6];e.fillStyle=o,e.fillRect(i,a,512,128),e.strokeStyle=`#F7F1E2`,e.lineWidth=8,e.strokeRect(i+8,a+8,496,112),e.fillStyle=o===`#FFC81F`?`#14151A`:`#FFF6DC`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 52px Ubuntu, sans-serif`,e.fillText(n,i+256,a+68,450)}),ti.needsUpdate=!0};ni(),document.fonts?.load(`700 52px Ubuntu`).then(ni).catch(()=>{});{let e=[],t=[];if(wr.forEach(([n,r,i,a,o],s)=>{let c=Math.cos(a),l=Math.sin(a),u=s*5%16,d=u%2/2,f=1-(u>>1)/8,p=(e,t,a)=>[n+(c*e*a+l*5.2*a)*o,r+t*o,i+(-l*e*a+c*5.2*a)*o];for(let n of[1,-1])e.push(...p(-2.7,3.9,n),...p(2.7,3.9,n),...p(2.7,5.25,n),...p(-2.7,3.9,n),...p(2.7,5.25,n),...p(-2.7,5.25,n)),t.push(d,f-.125,d+.5,f-.125,d+.5,f,d,f-.125,d+.5,f,d,f)}),e.length){let n=new _o;n.setAttribute(`position`,new no(e,3)),n.setAttribute(`uv`,new no(t,2)),n.computeVertexNormals(),he(n,L({map:ti,roughness:.6,emissive:`#fff`,emissiveMap:ti,emissiveIntensity:h?.8:s===`SUNSET`?.3:.05}))}}if(h||s===`SUNSET`){let e=[];for(let t=0;t<13;t++)e.push([new md(.12),[`#FFD98A`,`#FF9AC0`,`#9AF0E0`][t%3],-6+t,3.35-Math.sin(t/12*9.42)**2*.3,5.2]);Ee(mS(...e),wr,new ns({vertexColors:!0,color:new Y(h?2:1.3,h?1.9:1.2,h?1.7:1.1)}),!1)}let ri=[];for(let[e,,t,n]of wr){let r=Math.cos(n),i=Math.sin(n);for(let a of[12,16.5,21])for(let o of[-4.6,0,4.6]){if(y()>p.amount+.1)continue;let s=e+r*o+i*a,c=t-i*o+r*a;w(s,c)>-11||T(s,c)<.6||!fr(s,c,1.8)||dr(s,c,1.4)||(ur(s,c,.5,8),ri.push([s,mt(s,c),c,n,1,bn[(e*7+t|0)%5&7]??bn[0]]))}}if(ct([[`umbrella`,[2.9,2.6,2.9]]],ri,{swap:40,cut:420}),await I()||(ct([[`lounger`,1.95]],ri.flatMap(([e,t,n,r])=>[-1.05,1.05].map(i=>[e+Math.cos(r)*i,t,n-Math.sin(r)*i,r+(y()-.5)*.16,1])),{swap:30,cut:220}),await I()))return null;let ii=[];for(let e=r.x0+10;e<r.x1-10;e+=6)for(let t=r.z0+10;t<r.z1-10;t+=6)T(e,t)>.7&&w(e,t)<-3&&(e-pr)**2+(t-mr)**2<720**2&&ii.push([e,t]);let ai=(e,t,n,r,i)=>{let a=[];for(let o=0;o<e*60&&a.length<e;o++){let e=ut(ii),o=e[0]+y()*6-3,s=e[1]+y()*6-3,c=w(o,s);if(c<n||c>r||!fr(o,s,t)||dr(o,s,t))continue;ur(o,s,t*.7,8);let[l,u]=hr(o,s);a.push([o,sn(o,s),s,i?i(Math.atan2(l,u)):y()*6.283,.94+y()*.12])}return a},oi=[],si=(e,t,n)=>{for(let[r,i,a,o,s=1]of e)oi.push([r,i+.03,a,o,[t*(s[0]??s),1,n*(s[0]??s)]]);return e},ci=CS(`#2F78C4`,`#D9412F`,`#3E9C5E`,`#F0B632`,`#F4F1EA`);if(ct([[`row`,5.6,[0,-.5,0]],[`outrig`,7.4,[0,-.4,0]]],ei(si(ai(lt(a===`miramar`?8:26),4,-20,-5,e=>e+(y()-.5)*.7),2.9,6.6),ci),{swap:50,cut:420}),await I()||(ct([[`dolfin`,tC,[0,-.1,0]]],ei(ai(lt(a===`baga`?26:8),1.6,-11,-4,e=>e+y()*.3),CS(`#D9252A`,`#FFC81F`,`#1D5FA8`,`#F4F1EA`)),{swap:35,cut:320}),await I())||(ct([[`tower`,[3.6,4.4,3.8]]],ai(a===`palolem`?2:4,2.4,-34,-20,e=>e),{swap:60}),await I()))return null;let di=CS(`#ffffff`,`#E8CDB8`,`#D9B79C`,`#F2DCCB`,`#C9A488`),fi=[[`p_m1`],[`p_f1`],[`p_m3`],[`p_f2`],[`p_m2`]].map(([e])=>[e,cx(e).size]),pi=[fi[0],fi[1]],mi=[fi[2],fi[3]];if(ct(pi,ei(si(ai(lt(v.people*.55),.5,-70,-3),.95,.75),di),{swap:26,cut:190}),await I()||(ct(mi,ei(ai(lt(v.people*.8),.5,-60,-2.5,e=>e+Math.PI/2+(y()-.5)*.3).filter(([e,t,n,r])=>[-1,-.5,.5,1].every(i=>{let a=e+Math.sin(r)*4*i,o=n+Math.cos(r)*4*i;return fr(a,o,.4)&&!dr(a,o,.4,4)&&Math.abs(mt(a,o)-t)<.16})),di),{swap:26,cut:190}),await I())||(ct([[`cow`,2.3],[`cow2`,2.3]],si(ai(lt(9),1.4,-80,-9),1.1,2.4),{swap:40,cut:300}),await I())||(ct([[`dog`,.8]],ei(si(ai(lt(14),.6,-80,-6),.45,.95),CS(`#ffffff`,`#E8D9BC`,`#B8A08A`)),{swap:22,cut:170}),await I()))return null;if(a===`anjuna`||a===`vagator`){let e=[];for(let[t,n]of Er.slice().reverse())if(e.length<lt(a===`anjuna`?60:16)&&fr(t,n,2.6)&&!dr(t,n,2.4)){let[r,i]=hr(t,n);ur(t,n,2,2),e.push([t,sn(t,n),n,Math.atan2(r,i),1])}ct([[`stall`,[3,2.9,2.6]],[`tea`,[2.9,2.9,2.4]]],ei(e,CS(`#E8483C`,`#F2A62E`,`#3A9BC4`,`#8A5AC0`,`#4FAE6A`,`#F4EBD8`)),{swap:45,cut:340})}{let e=[];for(let t=0;t<v.rocks*80&&e.length<lt(v.rocks);t++){let t=r.x0+y()*(r.x1-r.x0),n=r.z0+y()*(r.z1-r.z0),i=w(t,n),a=T(t,n);if(i>16||i<-7||Math.abs(n-mr)>620||a>.5&&y()>.3||!fr(t,n,2.4)||O&&i>8)continue;let o=1+y()*2.2;e.push([t,Math.max(mt(t,n),-.7)-.2,n,y()*6,[o,o*(.5+y()*.5),o*(.7+y()*.6)]])}ct([[`rock1`,2.6,[0,-.15,0]],[`rock2`,2.6,[0,-.15,0]]],ei(e,CS(...a===`vagator`?[`#8A7468`,`#A08878`,`#6E5E58`]:[`#8C8684`,`#A39A92`,`#6C6866`])),{swap:70})}let hi=(e,t,r,i,a=.6)=>{let o=[],s=pr-620,c=mr-640;for(let l=0;l<e*40&&o.length<e;l++){let e=s+y()*1240,l=c+y()*1280;if(!O&&y()<a){let r=pe(Math.floor(y()*n.N),(y()<.5?-1:1)*(M+1.5+t+y()**1.6*70));e=r[0],l=r[2]}if(!gt(e,l,6)||w(e,l)>-14||!fr(e,l,t)||dr(e,l,t)||!r(e,l))continue;ur(e,l,t*.6,8);let u=i[0]+y()*(i[1]-i[0]);o.push([e,sn(e,l)-.25,l,y()*6.283,u])}return o},gi=hi(lt(v.palms),1.6,(e,t)=>{let n=T(e,t);return n>.75?a===`palolem`&&w(e,t)<-58:n>.08||y()<.6},[.8,1.35]);for(let[e,,t,n]of[...wr,...Tr])for(let[r,i]of[[-4,-8.5],[3.5,-9.5],[7.4,-5]]){if(y()>.75*p.amount+.1)continue;let a=e+Math.cos(n)*r+Math.sin(n)*i,o=t-Math.sin(n)*r+Math.cos(n)*i;fr(a,o,1.2)&&!dr(a,o,.6,7)&&gi.push([a,sn(a,o)-.25,o,y()*6.283,.85+y()*.5])}let _i=CS(`#ffffff`,`#E4ECCB`,`#F1F4DC`,`#D4DFB9`);if(ct([[`palm1`,cx(`palm1`).size],[`palm2`,cx(`palm2`).size]],ei(gi,_i),{swap:80}),await I()||(ct([[`tree1`,cx(`tree1`).size],[`tree2`,cx(`tree2`).size],[`tree3`,cx(`tree3`).size],[`tree1`,[8,11.5,8.4]]],ei(hi(lt(v.trees*1.3),3,(e,t)=>T(e,t)<.05&&y()>yt(e,t)*.75,[.75,1.3]),_i),{swap:65}),await I())||(ct([[`bush1`,cx(`bush1`).size],[`bush2`,cx(`bush2`).size],[`banana`,[2.8,3.6,2.8]],[`boug`,[2.6,2.3,2.6],[0,-.2,0]],[`bush1`,[3.4,2,3.2]]],hi(lt(v.trees*1.4),1.4,(e,t)=>T(e,t)<.12,[.6,1.2]),{swap:40,cut:260}),await I()))return null;if(l!==`LOW`){let e=[];for(let t=0;t<lt(16e3)&&e.length<lt(5200);t++){let t=pr-560+y()*1120,r=mr-560+y()*1120;if(!O&&y()<.8){let e=pe(Math.floor(y()*n.N),(y()<.5?-1:1)*(M+(k?6:3.4)+y()**2*34));t=e[0],r=e[2]}if(!gt(t,r,6)||w(t,r)>-18||T(t,r)>.35||!fr(t,r,.5)||dr(t,r,.3,14))continue;let i=1+Math.floor(y()*4);for(let n=0;n<i;n++){let n=t+(y()-.5)*2.2,i=r+(y()-.5)*2.2;fr(n,i,A?2.4:.4)&&e.push([n,sn(n,i)-.04,i,y()*6.283,.6+y()*.8])}}ct([[`grass`,cx(`grass`).size]],ei(e,CS(`#ffffff`,`#F2E6BE`,`#DDE6B8`,`#E8CF98`)),{swap:30,cut:110,shadow:!1})}if(await I())return null;let yi=Object.fromEntries(Object.keys(TS).map(e=>[e,[]])),bi=[`tempo`,`tempo`,`taxi`,`sedan`,`hatch`,`hatch`,`auto`,`auto`,`scooter`,`scooter`,`scooter`,`pilot`,`pickup`],xi=Object.fromEntries(Object.entries(nC).map(([e,t])=>[e,CS(...t)])),Si=e=>[TS[e],ES[e]];if(A)for(let e=2,t=1;e<n.N;e+=1,t=-t)for(let r of[t,-t]){if(!yn(e)||!yn((e+3)%n.N)||y()>.55*p.amount+.1)continue;let t=ut(bi),i=ES[t],a=pe(e,r*(M+1.7+(t===`bus`?.3:0)),0);if(dt(a[0],a[2])[0]<M+1.35||dr(a[0],a[2],1,14)||dr(a[0]+n.dir[e][0]*i/2,a[2]+n.dir[e][1]*i/2,.5,14))continue;ur(a[0],a[2],i/2,8);let o=n.dir[e],s=t===`scooter`||t===`pilot`;yi[t].push([a[0],a[1]-.02,a[2],Math.atan2(o[0],o[1])+(r>0?0:Math.PI)+(s?1.3*r:0),1,xi[t]?ut(xi[t]):Ce])}for(let e of r.ways)for(let t=3;t<e.length-3;t+=3){if(y()>.3*p.amount)continue;let[n,r]=e[t],[i,a]=e[t+1],o=Math.hypot(i-n,a-r),s=ut(bi),c=y()<.5?1:-1,l=n-(a-r)/o*3.6*c,u=r+(i-n)/o*3.6*c;fr(l,u,2)&&!dr(l,u,1.2,10)&&(ur(l,u,2,8),yi[s].push([l,mt(l,u)+.05,u,Math.atan2(i-n,a-r),1,xi[s]?ut(xi[s]):Ce]))}for(let[e,t]of Object.entries(yi))if(t.length&&ct([Si(e)],t,{swap:32,cut:300}),await I())return null;let Ci=r.ways.filter(e=>e.length>12&&e.every(e=>fr(e[0],e[1],3)&&gt(...e,20))).sort((e,t)=>t.length-e.length).slice(0,14),wi={};Ci.forEach((e,t)=>{for(let n=0;n<(p.amount>.6?2:1);n++){let r=[`tempo`,`taxi`,`auto`,`sedan`,`bus`,`scooter`,`pilot`,`hatch`][(t*3+n)%8];(wi[r]??=[]).push({P:e,d:y()*e.length,v:(r===`bus`?6:8+y()*4)/9*(n?-1:1)})}});for(let[e,t]of Object.entries(wi)){let n=t.map(()=>[0,-50,0,0,1]),r=we(dx(TS[e],l===`HIGH`?`near`:`far`,ES[e]),n,st(TS[e],!1,l!==`HIGH`)),i=eC[e]&&we(dx(`p_ride`,`near`,cx(`p_ride`).size,eC[e]),n,st(`p_ride`)),a=t.map(()=>xi[e]?ut(xi[e]):Ce),o=new oo(void 0,6);r.frustumCulled=!1,i&&(i.frustumCulled=!1),x.push(e=>{let n=0;t.forEach((t,s)=>{let c=t.P.length-1;t.d+=t.v*e,(t.d>=c||t.d<=0)&&(t.d=Math.max(0,Math.min(c,t.d)),t.v=-t.v);let l=Math.min(c-1,Math.floor(t.d)),u=t.P[l],d=t.P[l+1],f=t.d-l,m=Math.hypot(d[0]-u[0],d[1]-u[1])||1,h=Math.sign(t.v),g=(d[0]-u[0])/m*h,_=(d[1]-u[1])/m*h,v=xS(u[0],d[0],f)+_*1.3,y=xS(u[1],d[1],f)-g*1.3,b=Math.atan2(g,_)-(t.h??Math.atan2(g,_));b=sv(b),t.h=(t.h??Math.atan2(g,_))+b*Math.min(1,e*5),Se.position.set(v,mt(v,y)+.2,y),o.center.copy(Se.position),(et.intersectsSphere(o)||p.shadow&&rt.intersectsSphere(o))&&(Se.rotation.set(0,t.h,0),Se.scale.setScalar(1),Se.updateMatrix(),r.setMatrixAt(n,Se.matrix),i?.setMatrixAt(n,Se.matrix),r.setColorAt(n++,a[s]))}),i&&(i.count=n,i.visible=n>0,i.instanceMatrix.needsUpdate=!0),r.count=n,r.visible=n>0,r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0})}if(A){let e=[];for(let t=0;t<lt(120);t++){let t=Math.floor(y()*n.N),r=pe(t,(y()<.5?-1:1)*(M+1.5+y()*1.1),.17),i=n.dir[t];yn(t)&&fr(r[0],r[2],0)&&!dr(r[0],r[2],.5,14)&&e.push([...r,Math.atan2(i[0],i[1])+(y()<.5?0:Math.PI),.94+y()*.12,ut(di)])}let t=e.filter(([e,t,n,r],i)=>i%5<3&&[-1,-.5,.5,1].every(t=>{let i=e+Math.sin(r)*4*t,a=n+Math.cos(r)*4*t,o=dt(i,a)[0];return o>M+.7&&o<M+2.7&&!dr(i,a,.3,14)}));ct(mi,t,{swap:26,cut:170}),ct(pi,e.filter(e=>!t.includes(e)).map(e=>[e[0],e[1],e[2],e[3]+1.2,e[4],e[5]]),{swap:26,cut:170})}if(A){let e=[],t=[],r=[],i=null;for(let a=0;a<n.N;a+=8){if(!yn(a)){i=null;continue}let o=pe(a,M+1.1,0),s=Math.atan2(-n.dir[a][1],n.dir[a][0]);if(!(dt(o[0],o[2])[0]<M+.8)){if(e.push([o[0],o[1]-.3,o[2],s,1]),r.push([...pe(a,M-1.4,7.05),s,1]),i)for(let e of[-.7,0,.7])for(let n=0;n<4;n++)for(let r of[n/4,(n+1)/4])t.push(xS(i[0],o[0],r),xS(i[1],o[1],r)+7.9-Math.sin(r*3.14)*.7,xS(i[2],o[2],r)+e);i=o}}if(we(mS([gS(.12,.17,8.4,7),`#B8B2A6`,0,4.2],[hS(.12,.12,1.9),`#8A857A`,0,8],[hS(.08,.08,2.6),`#8A857A`,0,7.2,-1.2],[hS(.3,.1,.7),`#D8D4CA`,0,7.15,-2.4]),e),t.length){let e=new _o;e.setAttribute(`position`,new no(t,3)),b.add(new Cc(e,new dc({color:`#1E1E20`,transparent:!0,opacity:.55})))}if(h){let e=sC(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,190,110,.8)`),t.addColorStop(1,`rgba(255,190,110,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)});we(new hd(20,20).rotateX(-Math.PI/2),r.map(e=>[e[0],e[1]-6.95,e[2],0,1]),new ns({map:e,transparent:!0,blending:2,depthWrite:!1,opacity:.6,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),!1),we(hS(.5,.1,.8),r,new ns({color:new Y(3,2.3,1.4)}),!1)}}if(await I())return null;let Ti=(e,t,i,a=34)=>{let o=[];for(let s=0;s<e*200&&o.length<e;s++){let e=r.x0+y()*(r.x1-r.x0),s=mr+(y()-.5)*1100,c=w(e,s);c<t||c>i||o.some(t=>Math.hypot(t[0]-e,t[2]-s)<(a>40?130:40))||O&&n.pts.some(t=>Math.hypot(t[0]-e,t[1]-s)<a)||o.push([e,-.25,s,y()*6,1.1])}return o};{let e=ei(Ti(lt(14),B.length?48:22,110),ci);[[`fish`,9,[0,-.7,0]],[`outrig`,7.4,[0,-.24,0]]].forEach(([t,n,r],i)=>{let a=e.filter((e,t)=>t%2===i);q(we(dx(t,`near`,n,r),a,st(t)),a,.6)})}if(v.sails&&!m&&!h){let e=we(oS(),Ti(v.sails,180,250).map((e,t)=>[e[0],0,e[2],t,1,bn[t%5]]),xe({side:2}));e&&(S.add(e),x.push((t,n)=>{e.position.z=Math.sin(n*.06)*60}))}if(a===`miramar`){let e=Ti(4,215,300,62).map((e,t)=>[e[0],-.4,e[2],1.4+t*.15,1]);we(dx(`cruise`,`near`,[13,17,64],[0,-2,0]),e,st(`cruise`,!0))}if(a===`palolem`){let e=r.x0+60,t=mr-420,n=_S(new _d(1,16,8,0,6.283,0,1.57),.16,3).scale(66,24,44),i=L(fe(`soil`,1));i.color.set(`#56773A`),we(n,[[e,-1.5,t,.3,1]],i);let a=[];for(let n=0;n<150;n++){let n=y()*6.283,r=Math.sqrt(y())*.8;a.push([e+Math.cos(n)*r*58,22*Math.sqrt(1-r*r)-3,t+Math.sin(n)*r*38,y()*6,.9+y()*.4])}[`palm1`,`tree1`,`tree2`].forEach((e,t)=>we(dx(e,`far`,cx(e).size),a.filter((e,n)=>n%3===t),st(e)))}let Ei=[];for(let[e,t]of[[8,1],[14,-1],[-10,1]])for(let r=0;r<40*p.amount+10;r++){let i=me((e*n.ds+r%14*.85+n.length)%n.length,t*(M+1.3+Math.floor(r/14)*.9+y()*.5),0),a=n.dir[(e%n.N+n.N)%n.N];O||Ei.push([...i,Math.atan2(-a[0],-a[1])+t*Math.PI/2*-1,.95+y()*.12,ut(di),0,{8:0,14:1}[e]??2])}si(Ei,.8,.6);let[ea,ta]=w5();we(ea,oi,Object.assign(ta.clone(),{opacity:.6}),!1);let na=[fi[0],fi[4],fi[1],fi[4]],ra=[0,1,2].flatMap(e=>na.map(([t,n],r)=>{let i=Ei.filter((t,n)=>t[7]===e&&n%na.length===r),a=we(dx(t,`far`,n),i,st(t),l===`HIGH`);return a&&{mesh:a,l:i,far:a.geometry,near:dx(t,`near`,n),x:i[0][0],z:i[0][2]}}).filter(Boolean)),ia=pe(4,0);if(x.push((e,t,n,r)=>{for(let e of ra)e.mesh.geometry=(r.x-e.x)**2+(r.z-e.z)**2<(24+14*R)**2?e.near:e.far;if(ra.length&&n.some(({car:e})=>e&&Math.abs(e.vf)>3&&Math.hypot(e.x-ia[0],e.z-ia[2])<75))for(let{mesh:e,l:n}of ra)n.forEach((n,r)=>{Se.position.set(n[0],n[1]+Math.max(0,Math.sin(t*9+r*1.7))*.22,n[2]),Se.rotation.set(0,n[3],0),Se.scale.setScalar(n[4]),Se.updateMatrix(),e.setMatrixAt(r,Se.matrix)}),e.instanceMatrix.needsUpdate=!0}),m){let e=l===`LOW`?350:900,t=[],n=yS(3);for(let r=0;r<e;r++){let e=n()*40-20,r=n()*20,i=n()*40-20;t.push(e,r,i,e+.06,r+.9,i)}let r=new _o;r.setAttribute(`position`,new no(t,3));let i=Float32Array.from(t),a=new Cc(r,new dc({color:`#C9D6E6`,transparent:!0,opacity:.35,fog:!1}));a.frustumCulled=!1,S.add(a),b.add(a);let o=0;x.push((t,n,s,c)=>{o=(o+t*24)%20;let l=r.attributes.position;for(let t=0;t<e;t++){let e=(i[t*6+1]-o+20)%20;l.array[t*6+1]=e,l.array[t*6+4]=e+.9}l.needsUpdate=!0,a.position.set(c.x,c.y-8,c.z)})}e.matrixAutoUpdate=!1,b.traverse(e=>{S.has(e)||(e.updateMatrix(),e.matrixAutoUpdate=!1)});let aa=0;return{root:b,night:h,rain:m,far:N,sunDir:P,heightAt:mt,lie:sn,free:(e,t,n)=>!dr(e,t,n,14),seaAt:w,open:B.length?{ok:(e,t)=>{let n=w(e,t);return n>-10.5&&n<3.5||V(e,t,-2)},sea:w,lie:sn,gaps:B,road:(e,t,r)=>wS(n,e,t,r)}:null,sea:w,water:hn,swell:{...mn,now:nn},shacks:[...wr,...Tr].map(e=>[e[0],e[2]]),reflect(n){_n&&_n.render(t,e,n,m&&A?le.target.position.y:0,m&&A?gn:[fn])},update(e,t,n,r){if(aa+=e,ce.position.copy(r.position),oe.value=aa*.0022,fn.position.x=r.position.x,fn.position.z=r.position.z,fn.updateMatrix(),fn.updateMatrixWorld(!0),p.shadow){let e=p.area/p.shadow;le.target.position.set(Math.round(t.x/e)*e,t.y,Math.round(t.z/e)*e)}else le.target.position.copy(t);le.position.copy(P).multiplyScalar(200).add(le.target.position),it(r);for(let t of x)t(e,aa,n,r.position);at(r.position)},dispose(){b.removeFromParent(),e.fog=null,e.environment=null,le.shadow.map?.dispose();let t=new Set([U,un]),n=e=>{e&&!e.keep&&!t.has(e)&&(t.add(e),e.dispose?.())};U.dispose(),_n?.dispose(),ae&&ae.dispose(),un.dispose();for(let e of ra)[e.near,e.far].forEach(n);b.traverse(e=>{n(e.geometry),e.isInstancedMesh&&e.dispose();for(let t of[e.material].flat())if(t){for(let e of[`map`,`emissiveMap`])n(t[e]);n(t)}})}}}function uC(e,t,n,r){let i=e.spec.grip*r,a=2*e.spec.brake*.8*t.ds,o=t.N,s=1/0;for(let e=0,r=n;e<70;e++){let n=i/Math.max(1e-4,Math.abs(t.bend[r]))+a*e;n<s&&(s=n),++r===o&&(r=0)}return Math.sqrt(s)}function dC(e,t,n,r,i){let a=e.spec,o=r;for(let n of i){if(n===e)continue;let r=(n.idx-e.idx+t.N)%t.N*t.ds;r>0&&r<8+e.vf*.6&&n.vf<e.vf+1&&Math.abs(n.off-e.off)<2.6&&(o=n.off>0?n.off-3.4:n.off+3.4)}let s=t.width/2-2;e.lane=(e.lane??r)+ov(ov(o,-s,s)-(e.lane??r),-.06,.06);let c=Math.max(2,Math.round((6+e.vf*.35)/t.ds)),l=(e.idx+c)%t.N,u=t.pts[l][0]-t.dir[l][1]*e.lane,d=t.pts[l][1]+t.dir[l][0]*e.lane,f=Math.atan2(d-e.z,u-e.x)-e.heading;f=sv(f);let p=Math.min(uC(e,t,e.idx,n),a.top*(.7+.3*n)),m=2*Math.sin(f)*e.vf/Math.max(4,c*t.ds),h=Math.max(.01,Math.min(e.vf/5,a.grip/Math.max(e.vf,1)));return{throttle:e.vf<p?Math.min(1,.8+.25*n):0,brake:+(e.vf>p+1),steer:e.vf<2?0:ov(m/h,-1,1),handbrake:!1,nitro:e.nitro>(e.boosting?.05:.6)&&p>a.top*.95&&n>.8}}var fC={EASY:[.47,.8,0],MEDIUM:[.59,1,0],HARD:[.7,1.25,1],EXPERT:[.83,1.5,2]},pC={race:`Race`,trial:`Time Trial`,elim:`Knockout`,drift:`Drift`,free:`Free Drive`},mC={road:[1500,800,300],sand:[1200,600,250],water:[2400,1200,500]},hC={};function gC(e,t,n,r){if(hC[e+n])return hC[e+n];let i=[.97,.88,0].map(t=>{let i=cv(o5(n));fv(i,r,-50,0);let a=0,o=0;for(i.nitro=0;i.prog<r.N&&o<15600;){let n=Math.abs(i.off)>r.width/2?`verge`:e.includes(`road`)&&!r.surf[i.idx]?`road`:`wet`,s=dC(i,r,t||.9,0,[i]);t||Object.assign(s,{throttle:1,brake:0,steer:Math.abs(s.steer)>.35?Math.sign(s.steer):0}),lv(i,{...s,nitro:!1},n),i.nitro=0,dv(i,r),_v(i,r),!a&&i.prog>=0&&(a=o),o++}return(o-a)*av*(t?1:.98)});return hC[e+n]=[1,1.045,1.13].map(e=>Math.ceil(Math.min(...i)*e*2)/2)}function _C(e,t,n){return t?n.findIndex(n=>e===`drift`?t>=n:t<=n)+1:0}var vC=(e,t,n,r,i,a,o,s,c)=>({id:e,name:t,mode:n,place:r,kind:i,rev:a,laps:o,time:s,weather:c,chapter:+e[0],final:e[2]===`7`}),yC=[vC(`1.1`,`First Light`,`race`,`baga`,`road`,!1,1,`SUNSET`,`CLEAR`),vC(`1.2`,`Shack To Shack`,`race`,`baga`,`sand`,!1,2,`SUNSET`,`CLEAR`),vC(`1.3`,`First Splash`,`race`,`baga`,`water`,!1,2,`DAY`,`CLEAR`),vC(`1.4`,`Last One Out`,`elim`,`anjuna`,`road`,!1,0,`DAY`,`CLEAR`),vC(`1.5`,`Sand Slide`,`drift`,`vagator`,`sand`,!1,0,`SUNSET`,`CLEAR`),vC(`1.6`,`Flea Market Clock`,`trial`,`anjuna`,`sand`,!1,0,`DAY`,`CLEAR`),vC(`1.7`,`North Goa Final`,`race`,`vagator`,`road`,!1,3,`SUNSET`,`CLEAR`),vC(`2.1`,`Monsoon Palms`,`race`,`palolem`,`road`,!0,2,`DAY`,`RAIN`),vC(`2.2`,`River Clock`,`trial`,`miramar`,`water`,!1,0,`SUNSET`,`CLEAR`),vC(`2.3`,`Night Shift`,`race`,`miramar`,`road`,!1,2,`NIGHT`,`CLEAR`),vC(`2.4`,`Bay Survival`,`elim`,`palolem`,`water`,!1,0,`SUNSET`,`CLEAR`),vC(`2.5`,`City Sands`,`race`,`miramar`,`sand`,!0,3,`DAY`,`CLEAR`),vC(`2.6`,`Bay Slide`,`drift`,`palolem`,`road`,!1,0,`SUNSET`,`CLEAR`),vC(`2.7`,`South Goa Final`,`race`,`palolem`,`road`,!1,3,`SUNSET`,`CLEAR`),vC(`3.1`,`Shore Storm`,`race`,`baga`,`sand`,!0,2,`NIGHT`,`RAIN`),vC(`3.2`,`City Clock`,`trial`,`miramar`,`road`,!0,0,`NIGHT`,`CLEAR`),vC(`3.3`,`Red Walls`,`race`,`vagator`,`road`,!0,3,`SUNSET`,`CLEAR`),vC(`3.4`,`Dark Water`,`elim`,`anjuna`,`water`,!0,0,`NIGHT`,`CLEAR`),vC(`3.5`,`Neon Slide`,`drift`,`miramar`,`road`,!1,0,`NIGHT`,`RAIN`),vC(`3.6`,`Black Rocks`,`race`,`anjuna`,`road`,!0,2,`SUNSET`,`CLEAR`),vC(`3.7`,`Sunshine Final`,`race`,`baga`,`road`,!0,3,`NIGHT`,`CLEAR`)],bC=[{title:`Chapter 1: North Goa`,diff:`EASY`,prize:`piko`},{title:`Chapter 2: Panjim & South`,diff:`MEDIUM`,prize:`marlin`},{title:`Chapter 3: All Goa`,diff:`HARD`,prize:`ember`}],xC=(e,t)=>yC.filter(e=>e.chapter===t).reduce((t,n)=>t+(e.stars[n.id]||0),0),SC=e=>yC.reduce((t,n)=>t+(e.stars[n.id]||0),0),CC=(e,t)=>t<=e.chapters,wC={STREET:[3e3,2e3,1200,500],SPORT:[9e3,6e3,3600,1500],SUPER:[21e3,14e3,8400,3500]},TC={1:.5,2:1,3:1.5},EC=e=>Math.round(e/10)*10,ew=(e,t,n,r,i=1)=>EC(wC[e][Math.min(i,4)-1]*fC[t][1]*(r===`race`?TC[n]??1:1)),tw=[`Nova`,`Rico`,`Mina`,`Theo`,`Zara`,`Otto`,`Lila`],nw=[3,-1.5,1.5,0,-2.5,2.5,-3],rw={EASY:.2,MEDIUM:.1,HARD:.06,EXPERT:.04},iw={road:`vesper`,sand:`tusk`,water:`marlin`},aw={throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1},ow=class{constructor(e,t,n=()=>{},r=Math.random){Object.assign(this,{cfg:e,track:t,emit:n,mode:e.mode,state:`ready`,t:0,count:0,order:[],history:[],rewinds:3,tick:0});let i=this.mode===`race`||this.mode===`elim`,a=this.mode===`trial`||this.mode===`online`;this.entries=[];let o=(e,t,n,r=e)=>{let i={car:cv(o5(r,n)),id:e,laps:0,lapStart:0,best:0,last:0,finish:0,out:0,place:0,last2:[0,0],...t};return this.entries.push(i),i};if(i){let t=function(e){let t=wx(Q[e].kind).filter(t=>Q[t].cls===Q[e].cls),n=t.length<3?wx(Q[e].kind).filter(t=>Q[t].cls!==Q[e].cls):[];return[...t,...t,...n].map((n,r)=>({look:n,drives:Q[n].cls===Q[e].cls?n:t[r%t.length]}))}(e.carId),n=Object.entries(e5).filter(([t,n])=>n!==e.paint&&!/LIME|VIOLET|ROSE/.test(t)).map(([,e])=>e).sort(()=>r()-.5),[i,,a]=fC[e.diff],s={ENGINE:a,TURBO:a,TYRES:a,BRAKES:a};for(let a=0;a<7;a++){let c=i+(a-3)*.02+(r()-.5)*.02,{look:l,drives:u}=t[Math.floor(r()*t.length)];o(l,{name:tw[a],paint:(l===`hopper`||l===`dray`)&&e.paint!==e5.MIDNIGHT?e5.MIDNIGHT:n[a%n.length],skill:c,base:c,lane:nw[a]},s,u)}}if(this.mode===`online`)for(let t of e.players)o(t.car,{name:t.name,paint:t.paint,player:t.me,remote:!t.me,pid:t.id},void 0,e.equal?iw[e.kind]:t.car);else o(e.carId,{name:`You`,paint:e.paint,rim:e.rim,player:!0,lane:0},a?void 0:e.upgrades);this.me=this.entries.find(e=>e.player),this.me.rim=e.rim,this.entries.forEach((e,n)=>{e.start=this.mode===`trial`?-50:i||this.mode===`online`?-2-2*n:-2,fv(e.car,t,e.start,i||this.mode===`online`?n%2?3:-3:0)}),a&&(this.me.car.nitro=this.mode===`trial`?0:.5),this.clock=this.mode===`elim`?45:this.mode===`drift`?90:0,this.drift={bank:0,wait:0,mult:1,slide:0,idle:0},this.lap={valid:!1,verge:0,running:!1,quarter:0,splits:[],rec:[]},this.bestSplits=e.bestSplits||null,this.bestLap=e.bestLap||0,this.coins=new Set(e.coins||[]),this.stats={distance:0,speed:0,drift:0,driftNow:0},this.bumper={},this.live=[],this.solid=[],this.cars=[],this.rank()}begin(){this.state=`count`,this.count=3,this.held=0,this.emit(`count`,3)}go(){this.state=`run`,this.emit(`go`)}surface(e){if(this.open&&Math.abs(e.off)>this.track.width/2){let t=this.open.sea(e.x,e.z);return t>-.3?`shallow`:t>-8?`wetsand`:`loose`}return Math.abs(e.off)>this.track.width/2?`verge`:this.cfg.weather===`RAIN`||this.cfg.kind===`sand`||this.track.surf[e.idx]||this.cfg.kind===`water`?`wet`:`road`}helped(e){let t=this.me.car,n=this.cfg.helps||{},r=this.track,{steer:i,brake:a,throttle:o}=e;if(n.steer&&Math.abs(i)<.1&&t.vf>3&&!t.drift){let e=(t.idx+3)%r.N,n=Math.atan2(r.dir[e][1],r.dir[e][0])-t.heading;n=sv(n),Math.abs(n)<1.2&&(i=ov(n*1.6,-.25,.25))}return n.brake&&t.vf>uC(t,r,t.idx,.95)&&(a=Math.max(a,.7),o=0),{...e,steer:i,brake:a,throttle:o}}step(e){if(this.state===`count`){this.held=e.throttle>.5?this.held+av:0;let t=Math.ceil(this.count-1e-6);this.count-=av;let n=Math.ceil(this.count-1e-6);this.count<=1e-6?(this.held>.2&&this.held<.65&&(this.me.car.vf+=4,this.emit(`perfect`)),this.go()):n<t&&this.emit(`count`,n);return}if(this.state===`resume`){let e=Math.ceil(this.count/.5-1e-6);this.count-=av;let t=Math.ceil(this.count/.5-1e-6);this.count<=1e-6?this.state=`run`:t<e&&this.emit(`resume`,t);return}if(this.state!==`run`&&this.state!==`after`)return;let t=this.track,n=this.me;this.t+=av,this.tick++,this.mode===`online`&&this.follow();let{live:r,solid:i,cars:a}=this;r.length=i.length=a.length=0;for(let e of this.entries)e.gone||e.remote||(r.push(e),e.out||(i.push(e),a.push(e.car)));for(let n of r){let r;r=n.player&&!n.finish&&!n.out&&this.state===`run`?this.helped(e):n.out?{...aw,brake:.4}:dC(n.car,t,n.finish?.7:n.skill??.8,n.lane??0,a),(n.finish||this.mode===`trial`)&&(r.nitro=!1),n.input=r,lv(n.car,r,this.surface(n.car))}if(this.mode===`trial`&&(n.car.nitro=0),this.mode!==`online`)for(let e=0;e<i.length;e++)for(let t=e+1;t<i.length;t++){let r=vv(i[e].car,i[t].car);r>2&&(i[e]===n||i[t]===n)&&this.emit(`crash`,r,n)}for(let e of r)dv(e.car,t),this.open&&Math.abs(e.car.off)>18&&this.tick%10==0&&hv(e.car,t);for(let e of r){let r=this.open?gv(e.car,t,this.open):_v(e.car,t);if(this.open){let t=e.car,n=Math.min(1,Math.max(0,(Math.abs(t.off)-13)/5));t.ground=n?this.open.road(t.idx,t.x,t.z)*(1-n)+this.open.lie(t.x,t.z)*n:void 0}r>1.5&&(e===n&&this.emit(`crash`,r,e),e===n&&r>4&&this.mode===`drift`&&this.drift.wait>0&&(this.drift={...this.drift,wait:0,mult:1,slide:0},this.emit(`message`,`Drift Lost`,`bad`)))}for(let e of r)this.laps(e);this.rules(n),this.tick%6==0&&this.rank(),this.canRewind&&this.tick%6==0&&(this.history.push(this.snapshot()),this.history.length>41&&this.history.shift())}follow(){for(let e of this.entries){if(!e.remote||e.gone||!e.net)continue;let t=e.car,n=e.net;n.age=(n.age||0)+av,n.age>1.5&&(n.vf*=.97,n.vs*=.9,t.vf=n.vf);let r=Math.cos(n.h),i=Math.sin(n.h);n.x+=(r*n.vf-i*n.vs)*av,n.z+=(i*n.vf+r*n.vs)*av;let a=Math.hypot(n.x-t.x,n.z-t.z)>12?1:.16;t.x+=(n.x-t.x)*a,t.z+=(n.z-t.z)*a;let o=sv(n.h-t.heading);t.heading+=o*a;let s=vv(this.me.car,Object.assign(this.bumper,t));s>2&&this.emit(`crash`,s,this.me)}let e=1/0,t=0;for(let n of this.entries)n.gone||(n.finish&&(e=Math.min(e,n.finish)),t=Math.max(t,n.finish||1/0));(this.t-t>2||this.t-e>40)&&(this.state=`done`,this.rank(),this.emit(`done`))}laps(e){let t=this.track.N,n=e.car;if(!(e.finish||e.out)&&(this.mode===`trial`&&e.player&&this.trial(e),n.prog>=(e.laps+1)*t)){e.laps++;let t=this.t-e.lapStart;e.lapStart=this.t,this.mode!==`trial`&&(e.last=t,e.best=e.best?Math.min(e.best,t):t,e.player&&this.mode!==`drift`&&this.emit(`lap`,t,e.laps));let n=this.cfg.laps;(this.mode===`race`||this.mode===`online`)&&e.laps>=n?(e.finish=this.t,e.place=this.entries.filter(e=>e.finish).length,this.lastFinish=this.t,e.player&&(this.state=`after`,this.after=2,this.emit(`finish`,e.place))):e.player&&(this.mode===`race`||this.mode===`online`)&&e.laps===n-1&&this.emit(`message`,`Final Lap`)}}trial(e){let t=e.car,n=this.track.N,r=this.lap,i=t.prog-e.laps*n;if(!r.running){t.prog>=0&&!r.done&&(r.running=!0,this.startLap(e));return}Math.abs(t.off)>this.track.width/2&&(r.verge+=av,r.verge>1.5&&r.valid&&this.spoil()),this.tick%6==0&&r.rec.push([+t.x.toFixed(2),+t.z.toFixed(2),+t.heading.toFixed(3)]);let a=Math.floor(i/n*4),o=this.t-e.lapStart;if(a>r.quarter&&a<4&&(r.quarter=a,r.splits[a-1]=o,this.bestSplits?.[a-1]&&this.emit(`split`,o-this.bestSplits[a-1])),t.prog>=(e.laps+1)*n){if(r.valid&&r.splits.length===3){e.last=o,(!e.best||o<e.best)&&(e.best=o),this.bestLap&&this.emit(`split`,o-this.bestLap);let t=!this.bestLap||o<this.bestLap;t&&(this.bestLap=o,this.bestSplits=[...r.splits]),this.emit(`lap`,o,e.laps+1,t,r.rec)}r.done=(r.done||0)+1,r.done>=3?(r.running=!1,this.state=`after`,this.after=2,this.emit(`finish`,0)):this.startLap(e)}}startLap(e){e.lapStart=this.t,Object.assign(this.lap,{valid:!0,verge:0,quarter:0,splits:[],rec:[]})}spoil(){this.lap.running&&this.lap.valid&&(this.lap.valid=!1,this.emit(`message`,`Lap Not Counted`,`bad`))}rules(e){let t=e.car,n=this.track,r=this.mode===`race`||this.mode===`elim`;this.stats.distance+=Math.abs(t.vf)*av,this.stats.speed=Math.max(this.stats.speed,t.vf*3.6);let i=Math.min(45,Math.abs(Math.atan2(t.vs,Math.max(.01,t.vf)))*180/Math.PI);if(this.stats.driftNow=t.drift&&i>9&&t.vf>14?this.stats.driftNow+av:0,this.stats.drift=Math.max(this.stats.drift,this.stats.driftNow),r)for(let e of this.entries){if(e.player||e.gone)continue;let r=(e.car.prog-t.prog)*n.ds,i=Math.min(1,e.base+(r<-60?.03:r>40?-rw[this.cfg.diff]:0));e.skill+=ov(i-e.skill,-.04*av,.025*av),this.tick%240==0&&!e.out&&(Math.hypot(e.car.x-e.last2[0],e.car.z-e.last2[1])<2&&this.recentre(e),e.last2=[e.car.x,e.car.z])}let a=t.vf*(Math.cos(t.heading)*n.dir[t.idx][0]+Math.sin(t.heading)*n.dir[t.idx][1]);if(this.wrong=a<-3?(this.wrong||0)+av:0,this.mode===`elim`&&this.state===`run`){let t=Math.ceil(this.clock);this.clock-=av;let n=Math.ceil(this.clock);if(n<t&&n>0&&n<=5&&this.emit(`beep`),this.clock<=0){this.rank();let t=this.entries.filter(e=>!e.out),n=this.order.filter(e=>!e.out).pop();n.out=this.t,n.place=t.length,this.emit(`out`,n),this.clock=20,n===e?(this.state=`after`,this.after=2,this.emit(`finish`,n.place)):t.length===2&&(e.place=1,e.finish=this.t,this.state=`after`,this.after=2,this.emit(`finish`,1))}}for(let e of this.entries)e.out&&this.t-e.out>2&&(e.gone=!0);if(this.mode===`drift`&&this.state===`run`){let e=this.drift;this.clock-=av,t.drift&&t.vf*3.6>50&&i>9&&Math.abs(t.off)<=n.width/2?(e.slide+=av,e.idle=0,e.mult=Math.min(5,1+Math.floor(e.slide/3)),e.wait+=t.vf*i*.1*e.mult*av):(e.idle+=av,e.idle>=1&&(e.wait>0&&this.emit(`bank`,Math.round(e.wait)),e.bank+=e.wait,Object.assign(e,{wait:0,mult:1,slide:0}))),this.clock<=0&&(this.clock=0,e.bank=Math.round(e.bank+e.wait),e.wait=0,this.state=`after`,this.after=2,this.emit(`finish`,0))}this.mode===`free`&&this.cfg.coinSpots&&this.cfg.coinSpots.forEach((e,n)=>{!this.coins.has(n)&&Math.hypot(e[0]-t.x,e[2]-t.z)<2.5&&(this.coins.add(n),this.emit(`coin`,n))}),this.mode===`race`&&this.state===`run`&&this.entries.filter(e=>e.finish).length===7&&this.t-this.lastFinish>60&&(e.place=8,e.finish=this.t,this.state=`after`,this.after=0,this.emit(`finish`,8)),this.state===`after`&&this.mode!==`online`&&(this.after-=av,this.after<=0&&(this.state=`done`,this.rank(),this.emit(`done`)))}along(e){let t=e.car,n=this.track,r=n.pts[t.idx],i=n.dir[t.idx];return t.prog+ov(((t.x-r[0])*i[0]+(t.z-r[1])*i[1])/n.ds,-.99,.99)}rank(){let e=e=>e.out?-1e6+e.out:this.along(e);this.order=[...this.entries].sort((t,n)=>t.finish&&n.finish?t.finish-n.finish||t.place-n.place:t.finish?-1:n.finish?1:e(n)-e(t));let t=this.order.indexOf(this.me)+1;this.pos&&t!==this.pos&&this.emit(`position`,t,this.pos),this.pos=t}recentre(e){let t=e.car,n=t.prog;fv(t,this.track,t.idx,0),t.prog=n,t.lane=void 0,e.jump=!0}reset(){return this.state!==`run`||this.t-(this.resetAt??-9)<3?!1:(this.resetAt=this.t,this.recentre(this.me),this.mode===`trial`&&this.spoil(),!0)}table(){let e=(this.cfg.laps||0)*this.track.N;return this.order.map((t,n)=>{let r=t.finish||t.out||0,i=!1;if((this.mode===`race`||this.mode===`online`)&&!t.finish){let n=Math.max(5,(t.car.prog-t.start)/Math.max(1,this.t));r=this.t+Math.max(.5,(e-t.car.prog)/n),i=!0}return{e:t,place:this.mode===`elim`&&t.place||n+1,name:t.name,car:Q[t.id].name,time:r,best:t.best,guess:i,me:!!t.player}})}get canRewind(){return this.mode===`race`||this.mode===`elim`}snapshot(){return{t:this.t,clock:this.clock,tick:this.tick,wrong:0,lastFinish:this.lastFinish,resetAt:this.resetAt,stats:{...this.stats},entries:this.entries.map(e=>({...e,last2:[...e.last2],car:{...e.car}}))}}restore(e){let{entries:t,stats:n,...r}=e;Object.assign(this,r,{stats:{...n}}),t.forEach((e,t)=>{let n=this.entries[t],r=n.car;for(let t of Object.keys(n))t in e||delete n[t];for(let t of Object.keys(r))t in e.car||delete r[t];Object.assign(n,e,{car:r,jump:!0,last2:[...e.last2]}),Object.assign(r,e.car)}),this.pos=0,this.rank()}rewind(){return!this.canRewind||this.state!==`run`||this.rewinds<1||this.history.length<41?!1:(this.rewinds--,this.restore(this.history[0]),this.history=[],this.state=`resume`,this.count=1.5,this.emit(`resume`,3),!0)}},sw=[`chase`,`far`,`bonnet`,`drone`],cw={chase:[6.5,2.6,58],far:[9.5,3.8,56],bonnet:[-.4,1.35,68],drone:[12.5,9,54]},lw=class{constructor(e){this.cam=new dp(62,1,.1,e*1.05),this.view=`chase`,this.cut(),this.boost=0,this.hit=0}cut(){this.yaw=null}next(){return this.view=sw[(sw.indexOf(this.view)+1)%sw.length],this.view}bump(e){this.hit=Math.min(1,e/14),this.hitAt=performance.now()}fov(e,t=.75){let n=Math.max(1,t/this.cam.aspect);n>1&&(e=Math.atan(Math.tan(e*Math.PI/360)*n)*360/Math.PI),Math.abs(e-this.cam.fov)>.01&&(this.cam.fov=e,this.cam.updateProjectionMatrix())}update(e,t,n,r,i,a,o,s,c){let[l,u,d]=cw[this.view],f=[`dray`,`tusk`,`rover`,`packer`].includes(s)?1.95:1.35,p=this.view===`bonnet`;p&&(u=f);let m=Math.min(1,Math.abs(r.vf)/r.spec.top),h=t=>1-Math.exp(-e/t),g=this.cam,_=n+(r.vf>3?Math.atan2(r.vs,r.vf):0);this.yaw===null&&(this.yaw=_,this.y=t.y),this.yaw+=sv(_-this.yaw)*h(.18),this.y+=(t.y-this.y)*h(this.sea?.45:.09),this.boost+=((r.boosting?6:0)-this.boost)*h(.15);let v=Math.min(1,Math.abs(r.vf)*3.6/280);this.fov(d+14*v*v*(3-2*v)+this.boost);let y=(p?n:this.yaw)+(a?Math.PI:0),b=Math.cos(y),x=Math.sin(y),S=p?t.y:this.y,C=performance.now()/1e3,w=this.hit*Math.max(0,1-(performance.now()-(this.hitAt||0))/250),T=o?.02*m**3+.12*w:0;g.position.set(t.x-b*l+T*Math.sin(C*39),S+u+T*Math.sin(C*47),t.z-x*l),p?g.lookAt(g.position.x+b*10,g.position.y+10*i*(a?-1:1)-.5,g.position.z+x*10):this.view===`drone`?g.lookAt(t.x+b*5,S+.4,t.z+x*5):g.lookAt(t.x+b*6,S+(c?.3:.9),t.z+x*6)}orbit(e,t,n,r,i=.8,a=50){this.fov(a,1);let o=this.sea?e.y*.2:e.y;this.cam.position.set(e.x+Math.cos(t)*n,o+r,e.z+Math.sin(t)*n),this.cam.lookAt(e.x,o+i,e.z)}},uw=`sunline.save`,dw=()=>typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,fw=()=>({version:2,layouts:2,credits:2e3,owned:[...Ex],car:Ex[0],rides:{...Tx},paint:{},wheels:{},upgrades:{},stars:{},chapters:1,finals:[],best:{},medals:{},coins:{},name:``,driven:!1,settings:{graphics:dw()&&!/iPhone|iPad/.test(globalThis.navigator?.userAgent||``)?`LOW`:`MEDIUM`,master:80,engine:70,effects:80,music:50,unit:`KM/H`,camera:`chase`,steerHelp:dw(),autoGo:!1,brakeHelp:!1,line:!0,shake:!(typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches),vibrate:!0,immersive:!1},setup:{place:`baga`,kind:`road`,rev:!1,laps:2,diff:`EASY`,time:`SUNSET`,weather:`CLEAR`},stats:{finished:0,won:0,distance:0,drift:0,driftScore:0,speed:0}}),pw={settings:{graphics:[`LOW`,`MEDIUM`,`HIGH`],camera:sw,unit:[`KM/H`,`MPH`]},setup:{place:t7,kind:Object.keys(r7),laps:[1,2,3],diff:Object.keys(fC),time:n7,weather:[`CLEAR`,`RAIN`]}},mw=(e,t)=>typeof t==`string`&&Object.hasOwn(e,t),hw=(e,t)=>Object.fromEntries(Object.entries(e).map(([e,n])=>[e,t(n,e)]).filter(([,e])=>e!==void 0)),gw=(e,t)=>Number.isInteger(e)&&e>0?Math.min(e,t):void 0;function _w(e){if(!e||typeof e!=`object`||![1,2].includes(e.version))throw Error(`bad save`);let t=fw(),n={...t};for(let r of Object.keys(t))typeof e[r]==typeof t[r]&&e[r]!==null&&Array.isArray(e[r])===Array.isArray(t[r])&&(n[r]=e[r]);for(let r of[`settings`,`setup`,`stats`,`rides`]){n[r]={...t[r]};for(let i of Object.keys(t[r]))typeof e[r]?.[i]==typeof t[r][i]&&(n[r][i]=e[r][i])}if(e.version===1&&(n.best={},n.medals={},n.coins={}),e.layouts!==t.layouts){for(let e of[`best`,`medals`])n[e]=Object.fromEntries(Object.entries(n[e]).filter(([e])=>!/-(sand|water)/.test(e)));n.layouts=t.layouts}n.version=2;for(let[e,r]of Object.entries(pw))for(let[i,a]of Object.entries(r))a.includes(n[e][i])||(n[e][i]=t[e][i]);for(let e of[`master`,`engine`,`effects`,`music`])n.settings[e]=Math.max(0,Math.min(100,n.settings[e]));if(n.paint=hw(n.paint,(e,t)=>mw(Q,t)&&mw(e5,e)?e:void 0),n.wheels=hw(n.wheels,(e,t)=>mw(Q,t)&&mw(t5,e)?e:void 0),n.upgrades=hw(n.upgrades,(e,t)=>mw(Q,t)&&e?hw(e,(e,t)=>mw(n5,t)?gw(e,3):void 0):void 0),n.stars=hw(n.stars,(e,t)=>yC.some(e=>e.id===t)?gw(e,3):void 0),n.finals=n.finals.filter(e=>yC.some(t=>t.id===e&&t.final)),n.chapters=gw(Math.floor(n.chapters),bC.length)??1,n.best=hw(n.best,e=>e?.time>0&&Array.isArray(e.splits)&&e.splits.every(Number.isFinite)?e:void 0),n.medals=hw(n.medals,e=>gw(e,3)),n.coins=hw(n.coins,e=>Array.isArray(e)?[...new Set(e.filter(e=>Number.isInteger(e)&&e>=0&&e<10))]:void 0),n.name=n.name.slice(0,12),!Number.isFinite(n.credits)||n.credits<0)throw Error(`bad credits`);n.owned=[...new Set([...Ex,...n.owned.filter(e=>mw(Q,e))])],n.owned.includes(n.car)||(n.car=t.car);for(let e of Object.keys(t.rides))n.owned.includes(n.rides[e])&&Q[n.rides[e]].kind===e||(n.rides[e]=t.rides[e]);return n}var vw=(e,t)=>e5[e.paint[t]]||e5[Q[t].paint],yw=(e,t)=>t5[e.wheels[t]]||t5.STEEL,bw={KeyW:`throttle`,ArrowUp:`throttle`,KeyS:`brake`,ArrowDown:`brake`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,Space:`drift`,ShiftLeft:`nitro`,ShiftRight:`nitro`,KeyB:`back`,KeyR:`reset`,KeyC:`camera`,KeyQ:`rewind`},xw=[`reset`,`camera`,`rewind`,`pause`],Sw=[0,.18,.32,.48,.65,.82,1],Cw={STREET:[45,115],SPORT:[55,145],SUPER:[65,185]},ww=e=>{for(let t=1;t<7;t++)if(e<=Sw[t])return t;return 6},Tw=class{constructor(e){this.set=e,this.voices=[],this.drums=!1,this.duck=1}start(){if(this.ctx){this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-8,n.ratio.value=20,n.attack.value=.002,n.release.value=.12,n.connect(t.destination);let r=e=>{let n=t.createGain();return n.connect(e),n};this.master=r(n),this.eng=r(this.master),this.fx=r(this.master),this.mus=r(this.master),this.volumes();let i=t.createBuffer(1,t.sampleRate*2,t.sampleRate),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;this.noise=i;let o=(e,n,r=1)=>{let a=t.createBufferSource();a.buffer=i,a.loop=!0;let o=t.createBiquadFilter();o.type=e,o.frequency.value=n,o.Q.value=r;let s=t.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.fx),a.start(),{g:s.gain,f:o.frequency}};this.tyre=o(`bandpass`,900,2),this.wind=o(`lowpass`,400),this.rain=o(`highpass`,1500,.5),this.rush=o(`bandpass`,1500,.8),this.sea=o(`lowpass`,700,.5);for(let e=0;e<4;e++){let e=t.createOscillator(),n=t.createOscillator(),r=t.createBufferSource(),a=t.createBiquadFilter(),o=t.createGain(),s=t.createStereoPanner?t.createStereoPanner():null,c=t.createGain(),l=t.createGain(),u=t.createGain();e.type=`sawtooth`,n.type=`square`,r.buffer=i,r.loop=!0,c.gain.value=.5,l.gain.value=.35,u.gain.value=.12,a.type=`lowpass`,a.Q.value=2,o.gain.value=0,e.connect(c).connect(a),n.connect(l).connect(a),r.connect(u).connect(a),a.connect(o),s?o.connect(s).connect(this.eng):o.connect(this.eng),e.start(),n.start(),r.start(),this.voices.push({a:e.frequency,b:n.frequency,f:a.frequency,g:o.gain,p:s?.pan,gear:1,shift:0})}let s=t.createOscillator(),c=t.createGain();c.gain.value=0,s.connect(c).connect(this.eng),s.start(),this.turbo={g:c.gain,f:s.frequency},this.next=t.currentTime+.1,this.beat=0,setInterval(()=>this.music(),60),document.addEventListener(`visibilitychange`,()=>(document.hidden?t.suspend():t.resume()).catch(()=>{}))}volumes(){if(!this.ctx)return;let e=this.set(),t=this.ctx.currentTime,n=(e,n)=>e.gain.setTargetAtTime(n,t,.05);n(this.master,(e.master/100)**1.4),n(this.eng,e.engine/100*.3),n(this.fx,e.effects/100*.7),n(this.mus,e.music/100*.3*this.duck)}tone(e,t,{type:n=`sine`,v:r=.25,at:i=0,to:a=this.fx}={}){if(!this.ctx)return;let o=this.ctx,s=o.currentTime+i,c=o.createOscillator(),l=o.createGain();c.type=n,c.frequency.value=e,l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r,s+.006),l.gain.setValueAtTime(r,s+t/1e3*.6),l.gain.exponentialRampToValueAtTime(8e-4,s+t/1e3+.03),c.connect(l).connect(a),c.start(s),c.stop(s+t/1e3+.06)}burst(e,t,n,r=0,i=this.fx,a=`lowpass`){if(!this.ctx)return;let o=this.ctx,s=o.currentTime+r,c=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain();c.buffer=this.noise,l.type=a,l.frequency.value=t,u.gain.setValueAtTime(n,s),u.gain.exponentialRampToValueAtTime(.001,s+e/1e3),c.connect(l).connect(u).connect(i),c.start(s,Math.random()),c.stop(s+e/1e3+.02)}sweep(e,t,n,r,i=0){if(!this.ctx)return;let a=this.ctx,o=a.currentTime+i,s=a.createOscillator(),c=a.createGain();s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n/1e3),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(r,o+.03),c.gain.exponentialRampToValueAtTime(8e-4,o+n/1e3),s.connect(c).connect(this.fx),s.start(o),s.stop(o+n/1e3+.05)}play(e,t=1){let n=(e,t,n)=>e.forEach((e,r)=>this.tone(e,t,{...n,at:r*t/1e3}));({move:()=>this.tone(520,35,{v:.1}),choose:()=>n([660,880],50,{v:.16}),back:()=>this.tone(330,60,{v:.14}),count:()=>this.tone(440,180,{type:`triangle`,v:.4}),go:()=>this.tone(880,500,{type:`triangle`,v:.45}),beep:()=>this.tone(700,90,{type:`square`,v:.12}),coin:()=>n([988,1319],80,{type:`triangle`,v:.3}),lap:()=>n([784,988],90,{type:`triangle`,v:.26}),last:()=>n([784,784,1175],110,{type:`triangle`,v:.34}),up:()=>n([587,784],55,{type:`triangle`,v:.16}),down:()=>n([494,392],55,{type:`triangle`,v:.12}),full:()=>n([1047,1568],60,{v:.16}),win:()=>n([523,659,784,1047],130,{type:`triangle`,v:.35}),crash:()=>{this.burst(150,1800,Math.min(1,.15+t/18)),this.tone(70,140,{v:Math.min(.8,.2+t/18)})},splash:()=>this.burst(380,1300,Math.min(.7,.12+t/22),0,this.fx,`bandpass`),gull:()=>{let e=.85+Math.random()*.3;for(let t=0;t<2+(Math.random()*2|0);t++)this.sweep(2300*e,1200*e,260,.05,t*.34)},thunder:()=>{let e=.4+Math.random()*1.4;this.burst(700,900,.3,e),this.burst(2800,220,.9,e+.08),this.burst(2200,120,.7,e+.7)},blow:()=>this.burst(320,2800,.2,0,this.fx,`highpass`),crackle:()=>{for(let e=0;e<6;e++)this.burst(30,700+Math.random()*900,.5,.08+e*.06+Math.random()*.04,this.eng)},nitro:()=>{for(let e=0;e<6;e++)this.burst(90,500+e*420,.16,e*.05,this.fx,`bandpass`)}})[e]?.()}drive(e,t){if(!this.ctx)return;let n=this.ctx.currentTime,r=(e,t,r=.05)=>e.setTargetAtTime(t,n,r);this.voices.forEach((t,i)=>{let a=e[i];if(!a)return r(t.g,0);let o=ww(a.ratio),s=Sw[o-1],c=.25+.75*Math.min(1,(a.ratio-s)/(Sw[o]-s)),[l,u]=Cw[a.cls];o!==t.gear&&(t.gear=o,t.shift=n+.09);let d=l+u*c;r(t.a,d,.03),r(t.b,d/2,.03),r(t.f,400+2e3*a.throttle*(.5+c/2)),r(t.g,(.35+.4*a.throttle)*(n<t.shift?.5:1)*(i?.5/(1+(a.dist/14)**2):1),.03),t.p&&r(t.p,Math.max(-1,Math.min(1,a.pan||0)))}),r(this.tyre.g,t.slide*(t.water?.12:.3)),r(this.tyre.f,t.loose?480:900),r(this.wind.g,t.speed**2*.35),r(this.rain.g,t.rain?.08:0),r(this.rush.g,t.nitro?.14:0),r(this.sea.g,t.water?.1+t.speed*.25:.02+(t.near??0)*(.09+.06*Math.sin(n*.75)),.2),r(this.turbo.g,(t.turbo??0)*.03),r(this.turbo.f,1500+3e3*(t.turbo??0),.12)}hush(){this.ctx&&(this.drive([],{slide:0,speed:0}),this.sea.g.setTargetAtTime(0,this.ctx.currentTime,.1))}music(){let e=this.ctx;if(e.state!==`running`)this.next=e.currentTime+.1;else for(this.next<e.currentTime-.5&&(this.next=e.currentTime+.05);this.next<e.currentTime+.2;){let t=this.next-e.currentTime,n=this.beat%32,r=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]][n>>3],i={at:t,to:this.mus};n%2==0&&this.tone(r[0]/2,210,{...i,type:`triangle`,v:.5}),this.tone(r[[0,1,2,1,2,0,1,2][n%8]]*2,120,{...i,type:`triangle`,v:.11}),this.drums&&(n%4==0&&this.tone(60,90,{...i,v:.6}),n%4==2&&this.burst(90,2200,.22,t,this.mus,`bandpass`),this.burst(30,7e3,.09,t,this.mus,`highpass`)),this.next+=.26785714285714285,this.beat++}}},Ew=class{constructor(e,t,n,r,i){let a=this.n=t+260;this.p=Array.from({length:a},()=>({life:0})),this.i=0,this.root=new ui,e.add(this.root);let o=this.g=new _o,s=(e,t)=>{let n=new Ea(new Float32Array(a*t),t);return n.setUsage(Ct),o.setAttribute(e,n),n.array};this.pos=s(`position`,3),this.col=s(`tint`,4),this.size=s(`size`,1),this.mat=new Td({transparent:!0,depthWrite:!1,uniforms:{h:{value:n}},vertexShader:`attribute vec4 tint;attribute float size;uniform float h;varying vec4 c;varying float vR;void main(){c=tint;vR=fract(tint.r*7.+float(gl_VertexID)*.618);vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(180.,size*h*projectionMatrix[1][1]*.5/max(.1,-m.z));}`,fragmentShader:`varying vec4 c;varying float vR;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=gl_PointCoord-.5;float a=vR*6.283;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;float n=n2(q*7.+vR*40.)*.6+n2(q*17.+vR*90.)*.4,d=length(p)*2.;float k=smoothstep(1.,.15,d+(n-.5)*.9)*(.35+.65*n);gl_FragColor=vec4(c.rgb*(1.05-.35*gl_PointCoord.y),c.a*k*1.15);if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
}`});let c=this.points=new nl(o,this.mat);c.frustumCulled=!1,this.root.add(c);let l=this.N=r?1200:i?2400:500,u=this.mg=new _o;this.strip=[`position`,`out0`,`born`].map((e,t)=>{let n=new Ea(new Float32Array(l*6*[3,2,2][t]),[3,2,2][t]).setUsage(Ct);return u.setAttribute(e,n),n}),this.mi=0,this.time=100,this.keep=r?3.4:i?45:12,this.swell=r,this.mm=new Td({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:2,uniforms:{c:{value:new Y(`#0c0d10`)},time:{value:0},keep:{value:this.keep},...r?.uniforms,now:r?.now??{value:0}},vertexShader:`attribute vec2 out_,born;uniform float time,keep,now;varying float v,ac,old;varying vec2 at;${r?r.head+dS:``}
void main(){int k=gl_VertexID%6;ac=(k==1||k==2||k==4)?1.:0.;float age=time-born.x;old=age/keep;v=born.y*max(0.,1.-old)${r?`*smoothstep(0.,.14,age)`:``};vec3 p=position;p.xz+=out_*age;at=p.xz;
${r?`vec2 wq=p.xz;p.y+=waves(wq,now,0.,6).x*${r.high};`:``}gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);if(old>1.)gl_Position=vec4(2.,2.,2.,1.);}`.replaceAll(`out_`,`out0`),fragmentShader:r?`uniform vec3 c;varying float v,ac,old;varying vec2 at;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){float n=n2(at*2.3)*.55+n2(at*6.1)*.3+n2(at*14.)*.15,e=1.-pow(abs(ac*2.-1.),2.);float a=v*min(1.,e*2.)*smoothstep(.16+old*.4,.44+old*.4,n*(.45+.75*e));if(a<.01)discard;gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`:`uniform vec3 c;varying float v;void main(){if(v<.01)discard;gl_FragColor=vec4(c,v);}`});let d=new bs(u,this.mm);d.frustumCulled=!1,this.root.add(d)}emit(e,t,n,r,i,a,o,s,c,l,u,d=0){let f=this.p[this.i];this.i=(this.i+1)%this.n,f.x=e,f.y=t,f.z=n,f.vx=r,f.vy=i,f.vz=a,f.life=f.max=o,f.s0=s,f.s1=c,f.r=l.r,f.g=l.g,f.b=l.b,f.alpha=u,f.fall=d,this.busy=!0}mark(e,t,n,r,i,a,o,s=.7,c=null,l=0){let u=(e.ax-t)**2+(e.az-n)**2,d=c??[0,0,0,0],f=this.time-l;if(e.on&&o>0&&u<30){e.at??=this.mi++%this.N;let c=e.at*6,[l,p,m]=this.strip,h=c,g=(e,t,n,r,i,a,o)=>{l.setXYZ(h,e,t,n),p.setXY(h,r,i),m.setXY(h++,a,o)},_=()=>g(e.ax,e.y,e.az,e.o[0],e.o[1],e.t,e.s),v=()=>g(r,a,i,d[2],d[3],f,o);_(),g(e.bx,e.y,e.bz,e.o[2],e.o[3],e.t,e.s),v(),_(),v(),g(t,a,n,d[0],d[1],f,o);for(let e of this.strip)e.addUpdateRange(c*e.itemSize,6*e.itemSize),e.needsUpdate=!0;if(u<s*s)return}e.on=o>0,e.at=null,Object.assign(e,{ax:t,az:n,bx:r,bz:i,y:a,o:d,t:f,s:o})}update(e){if(this.busy){this.busy=!1;let{p:t,pos:n,col:r,size:i}=this;for(let a=0;a<this.n;a++){let o=t[a];if(!(o.life>0)){i[a]=0;continue}this.busy=!0,o.life-=e,o.vy-=o.fall*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e;let s=Math.max(0,o.life/o.max);n[a*3]=o.x,n[a*3+1]=o.y,n[a*3+2]=o.z,r[a*4]=o.r,r[a*4+1]=o.g,r[a*4+2]=o.b,r[a*4+3]=o.alpha*Math.min(1,s*1.6),i[a]=o.s1+(o.s0-o.s1)*s}this.points.visible=this.busy;let a=this.g.attributes;a.position.needsUpdate=a.tint.needsUpdate=a.size.needsUpdate=!0}this.mm.uniforms.time.value=this.time+=e}confetti(e,t,n){let r=[`#FF7A2F`,`#2FD6C3`,`#FFD24A`,`#FF5C9A`,`#5BE08A`,`#7B4DFF`].map(e=>new Y(e));for(let i=0;i<150;i++)this.emit(e+(Math.random()-.5)*9,t+3+Math.random()*3,n+(Math.random()-.5)*9,(Math.random()-.5)*3,1+Math.random()*3,(Math.random()-.5)*3,2+Math.random(),.16,.13,r[i%6],1,2.6)}coins(e,t){let n=new ul(.6,.6,.12,20).rotateX(Math.PI/2);this.coin=e.map((e,r)=>{let i=new bs(n,this.coinM??=new ef({color:`#FFD24A`,metalness:.6,roughness:.3,emissive:`#B07A00`,emissiveIntensity:.6}));return i.position.set(...e),i.visible=!t.has(r),this.root.add(i),i})}line(e,t){let n=(...e)=>{let t=new lu;return e.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t},r=e=>{let t=Math.cos(e),r=Math.sin(e),i=(e,n)=>[e*t-n*r,e*r+n*t];return n(i(-.6,-.13),i(.6,-.13),i(.6,.13),i(-.6,.13))};this.lines=[[`#5BE08A`,[n([-.6,-.35],[0,.35],[.6,-.35],[.6,0],[0,.7],[-.6,0])]],[`#FFD24A`,[r(0)]],[`#FF6E6E`,[r(.785),r(-.785)]]].map(([e,t])=>{let n=new ic(new gd(t).scale(1,2.6,1).rotateX(-Math.PI/2).rotateY(-Math.PI/2),new ns({color:e,transparent:!0,opacity:.95,side:2,forceSinglePass:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),30);return n.frustumCulled=!1,this.root.add(n),n}),this.lineTrack=e,this.water=t}guide(e){let t=this.lineTrack,n=this.o??=new li,r=this.used??=[0,0,0];r.fill(0);for(let i=2;i<32;i++){let a=(e.idx+i)%t.N,o=e.vf-uC(e,t,a,.95),s=o>3?2:+(o>-3),c=t.pts[a],l=t.dir[a],u=t.pts[(a+1)%t.N],d=this.water?.(c[0],c[1]);n.position.set(c[0],d?d.y+.16:c[2]+.06,c[1]),n.rotation.set(0,-Math.atan2(l[1],l[0]),0),n.rotateZ(Math.atan(d?d.sx*l[0]+d.sz*l[1]:(u[2]-c[2])/t.ds)),n.updateMatrix(),this.lines[s].setMatrixAt(r[s]++,n.matrix)}for(let e=0;e<3;e++){let t=this.lines[e];t.count=r[e],t.instanceMatrix.needsUpdate=!0}}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.(),e.isInstancedMesh&&e.dispose()})}},eT=(e,t,n)=>new ll(e,t,n),tT=6,nT=.38,rT={road:[],sand:[`palm1`,`palm2`,`outrig`,`umbrella`,`lounger`,`rock1`],water:[`palm1`,`palm2`,`tree1`,`tree2`,`outrig`,`fish`]},iT=class{constructor(e,t){this.data=e,this.scene=new yi,this.scene.background=new Y(`#1B1D22`),this.scene.backgroundBlurriness=.12,this.scene.environmentIntensity=1.25,this.scene.backgroundIntensity=.55,this.cam=new dp(42,1,.1,200),this.angle=1.05,this.dist=7,this.x=0,this.cars=[],this.now={value:0},this.shadows=t;let n=this.key=new gp(`#FFF0DA`,2.4);n.position.set(4,9,6),n.castShadow=t,n.shadow.mapSize.set(1024,1024),n.shadow.normalBias=.03,Object.assign(n.shadow.camera,{left:-9,right:9,top:9,bottom:-9}),this.scene.add(n,n.target,new Ef(`#DCE4F5`,`#6B5A48`,.25))}light(e,t,n){Object.assign(this.scene,{background:e,environment:t,backgroundBlurriness:n?.3:.05,backgroundIntensity:n?.55:1,environmentIntensity:n?1.25:1})}open(e,t){this.ready=!1,this.kind=e,this.ids=wx(e),this.focus(t)}room(){let e=this.data(),t=[this.kind,...this.ids.map(t=>[e.owned.includes(t),vw(e,t),yw(e,t)])].join();if(this.r&&this.made===t)return;this.dropRoom(),this.made=t;let n=this.ids,r=n.length*tT+10,i=(n.length-1)*tT/2,a=this.r=new ui;this.scene.add(a);let o=(e,t,n,r,i)=>{let o=new bs(e,t);return o.position.set(n,r,i),o.receiveShadow=!0,a.add(o),o},s=(e,t={})=>{let n=o(T9(...e),(e=>new ef({roughness:.8,...e}))({vertexColors:!0,flatShading:!0,...t}),0,0,0);n.castShadow=this.shadows},c=(e,t,n,r={})=>{let i=h9(e,t);for(let e of[`map`,`normalMap`,`roughnessMap`])i[e]&&(i[e]=i[e].clone(),i[e].keep=!1,i[e].repeat.set(...n));return new ef({...i,...r})},l=(e,t,n,r,i)=>{if(!ax(e))return;let o=new ic(dx(e,`near`,t,r,i),px(e),n.length),s=new li;n.forEach(([e,t,n,r=0,i=1,a=`#fff`],c)=>{s.position.set(e,t,n),s.rotation.y=r,s.scale.setScalar(i),s.updateMatrix(),o.setMatrixAt(c,s.matrix),o.setColorAt(c,new Y(a))}),o.castShadow=o.receiveShadow=this.shadows,o.frustumCulled=!1,a.add(o)},u=e=>ax(e)?.size;if(this.kind===`road`){o(eT(r+60,.2,60),c(`asphalt`,.12,[(r+60)/4,15],{color:`#45464C`,roughness:.24,roughnessMap:null,metalness:.2}),i,-.1,0);let e=[];for(let t=0;t<n.length;t++){let n=t*tT;for(let t of[-2.3,2.3])e.push([eT(.1,.02,6),`#FF9446`,n+t,.02,0]);e.push([eT(4.7,.02,.1),`#FF9446`,n,.02,-3])}s(e)}else if(this.kind===`sand`){o(eT(r+90,.2,60),c(`sand`,1,[(r+90)/5,12]),i,-.1,0),o(new hd(260,90).rotateX(-Math.PI/2),this.rolls(c(`water`,.5,[1,1],{map:null,color:`#1B6E80`,roughness:.14})),i,.02,-66);let e=[];for(let t=-4;t<=r-6;t+=5.5)e.push([new ul(.1,.13,5.4,14),`#A98A5C`,t,2.6,-4.4],[new ul(.1,.13,4.2,14),`#A98A5C`,t,2,4.4]);s(e,{flatShading:!1}),o(eT(r+5,.32,7.6).rotateX(-.12),c(`thatch`,1.3,[r/3,2.4],{color:`#C8B79C`}),i,5.45,-2.6);let t=n.length;l(`palm1`,u(`palm1`),[-12,-5,6,15,27,38].map((e,t)=>[e,0,-13-t*7%9,t*2,.9+t%3*.12])),l(`palm2`,u(`palm2`),[-8,1,11,21,33].map((e,t)=>[e,0,-16-t*5%8,t*1.7,.85+t%2*.14])),l(`outrig`,7,[[4,-.1,-20,.5],[19,-.1,-24,1],[31,-.1,-21,.2]],[0,0,0]),l(`umbrella`,[2.9,2.6,2.9],[[8.5,0,-11,0,1,`#D2602E`],[24,0,-12,0,1,`#2F6F9E`]]),l(`lounger`,1.95,[7.4,9.6,22.9,25.1].map(e=>[e,0,-11,Math.PI])),l(`rock1`,2.2,Array.from({length:t},(e,t)=>[t*tT+3,-.1,-4.6,t*1.3,.55,`#A39A92`]));let a=[];for(let e=-4;e<r-5;e+=1.1)a.push([new _d(.06,10,8),[`#FFD98A`,`#FFC27A`][Math.round(e*3)&1],e,4.7-Math.abs(Math.sin(e*.57))*.3,.4]);o(T9(...a),new ns({vertexColors:!0,color:new Y(1.8,1.7,1.5)}),0,0,0)}else{this.sea=o(pS(!0,170),this.rolls(c(`water`,.3,[1,1],{map:null,color:`#0E4F58`,roughness:.2,envMapIntensity:.45})),i,0,0);let e=c(`wood`,1,[.35,1.2],{color:`#B8A88F`});for(let t=-6;t<r-2;t+=1)o(eT(.9,.12,3.1),e,t,.5,-4.5);let t=[];for(let e=-6;e<r;e+=tT)t.push([new ul(.15,.19,3.4,16),`#5F4A35`,e+3,.1,-2.9],[new ul(.15,.19,3.4,16),`#5F4A35`,e+3,.1,-6.1]);t.push([eT(r+10,.22,.2),`#5F4A35`,i,.32,-3.1],[eT(r+10,.22,.2),`#5F4A35`,i,.32,-5.9]),s(t,{flatShading:!1}),l(`outrig`,7.4,[[2,-.72,-13,1.2],[14,-.72,-17,1.8]]),l(`fish`,9,[[24,-1.05,-24,1.1],[-8,-1.05,-30,2]]),o(new _d(1,40,12,0,6.3,0,1.57).scale(90,4,16),c(`sand`,1,[30,4]),i,-1.2,-70);let n=Array.from({length:60},(e,t)=>[i-74+t*2.5,1.4+Math.sin(t*1.9)*.5,-64-t*37%14,t*2.4,.8+t*13%7*.07]);[`palm1`,`tree1`,`palm2`,`tree2`].forEach((e,t)=>l(e,u(e),n.filter((e,n)=>n%4===t)))}this.place(this.x/tT)}rolls(e){return e.onBeforeCompile=e=>fS(e,this.now,{high:nT.toFixed(2)}),e}place(e){let t=this.ids[e],n=this.data().owned.includes(t),r=T5(t,{shiny:!0,paint:vw(this.data(),t),rim:yw(this.data(),t),shadow:this.shadows,silhouette:!n});this.cars[e]?.dispose(),this.cars[e]=r,r.root.position.x=e*tT,r.root.rotation.y=Math.PI*25/180,this.r.add(r.root)}async fill(e){for(;;){let t=this.ids.map((e,t)=>t).filter(e=>!this.cars[e]).sort((e,t)=>Math.abs(e*tT-this.x)-Math.abs(t*tT-this.x))[0];if(t===void 0||(await y5([this.ids[t]]),await new Promise(e=>setTimeout(e,30)),!e()))return;this.place(t)}}dropRoom(){this.r&&(this.cars.forEach(e=>e.dispose()),this.r.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[`map`,`normalMap`,`roughnessMap`])e.material[t]&&!e.material[t].keep&&e.material[t].dispose();e.material.dispose()}}),this.r.removeFromParent(),this.r=this.made=null,this.warm=!1,this.cars=[])}focus(e){this.x=this.ids.indexOf(e)*tT}get here(){return!!this.cars[this.x/tT]}refresh(){this.place(this.x/tT)}shine(){this.sweep=1}update(e,t,n,r=0){this.now.value+=e,this.kind===`water`&&(this.sea.position.x=this.x,this.cars.forEach((e,t)=>{let n=t*tT,r=e.root.rotation.y,i=e.L*.8,a=(e,t)=>lS(n+Math.sin(r)*e+Math.cos(r)*t,Math.cos(r)*e-Math.sin(r)*t,this.now.value).y*nT,[o,s,c,l]=[a(i,0),a(-i,0),a(0,.7),a(0,-.7)];e.root.position.y=(o+s+c+l)/4,e.root.rotation.x=-Math.atan((o-s)/(2*i)),e.root.rotation.z=Math.atan((c-l)/1.4)})),this.sweep>0?(this.sweep-=e,this.key.intensity=2.4+Math.sin(this.sweep*Math.PI)*5):this.key.intensity=2.4;let i=this.cam;i.aspect=t,i.fov=Math.atan(Math.tan(.3665)*Math.max(1,1.12/t))*360/Math.PI,i.position.set(this.x+Math.cos(this.angle)*this.dist,2,Math.sin(this.angle)*this.dist),i.lookAt(this.x,.75,0),i.setViewOffset(1e3,1e3/t,n*1e3,r*1e3/t,1e3,1e3/t),i.updateProjectionMatrix(),this.key.position.set(this.x+4,9,6),this.key.target.position.set(this.x,0,0)}dispose(){this.dropRoom(),this.key.dispose()}},aT=1<<30;async function oT(e,t,n,r,{target:i=null,slice:a=7,after:o,inView:s}={}){let c=performance.now(),l=async()=>(performance.now()-c<a||(await new Promise(e=>setTimeout(e,4)),c=performance.now()),r()),u=t=>{e.setRenderTarget(i);let n=t();return e.setRenderTarget(null),n},d=[],f=new Map,p=new Set,m=[],h=s&&new cc().setFromProjectionMatrix(new sr().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),g=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!e.frustumCulled||h.intersectsObject(e)};t.traverse(e=>{if(e.material&&(d.push(e),!h||g(e))){m.push(e);for(let t of[e.material].flat())f.has(t)||f.set(t,e)}});let _=e=>e?.isTexture&&!e.isRenderTargetTexture&&p.add(e);for(let e of f.keys()){Object.values(e).forEach(_);for(let t of Object.values(e.uniforms??{}))_(t?.value)}for(let t of p)if(e.initTexture(t),!await l())return!1;let v=[];for(let r of new Set(f.values()))if(v.push(u(()=>e.compileAsync(r,n,t))),!await l())return!1;if(await Promise.all(v),!r())return!1;for(let r=0;r<m.length;){let a=[];for(let e=0;r<m.length&&e<2e4&&a.length<8;r++)e+=m[r].geometry?.attributes.position?.count??0,a.push(m[r]);let s=d.map(e=>[e,e.layers.mask,e.visible,e.frustumCulled]);try{for(let e of d)e.layers.mask=aT,e.frustumCulled=!1;for(let e of a)e.layers.mask=1,e.visible=!0;i&&(i.scissorTest=!0,i.scissor.set(0,0,1,1)),e.setScissorTest(!0),e.setScissor(0,0,1,1),u(()=>e.render(t,n))}finally{e.setScissorTest(!1),i&&(i.scissorTest=!1);for(let[e,t,n,r]of s)e.layers.mask=t,e.visible=n,e.frustumCulled=r}if(o?.(),!await l())return!1}return!0}var sT=25e3,cT=`ABCDEFGHJKMNPQRSTUVWXYZ`,lT=e=>new Promise(t=>setTimeout(t,e)),uT=()=>Array.from(crypto.getRandomValues(new Uint8Array(4)),e=>cT[e%23]).join(``),dT=e=>String(e).toUpperCase().replace(/[^A-Z]/g,``).slice(0,4),fT=e=>String(e??``).replace(/[^\p{L}\p{N} _.-]/gu,``).trim().slice(0,12)||`Racer`,pT=e=>Array.isArray(e)&&e.length===13&&e.every(Number.isFinite),mT=(e,t)=>typeof e==`string`&&Q[e]?.kind===t?e:null,hT=e=>/^#[0-9a-f]{6}$/i.test(e)?e:null;function gT(e){if(typeof e?.n!=`string`)return null;let t={n:fT(e.n),h:0,rides:{},paint:{},rd:Number.isInteger(e.rd)?e.rd:0,car:pT(e.car)?e.car:null};for(let n of Object.keys(r7)){let r=mT(e.rides?.[n],n);r&&(t.rides[n]=r,hT(e.paint?.[r])&&(t.paint[r]=e.paint[r]))}return t}function _T(e){return!t7.includes(e?.place)||!Object.keys(r7).includes(e.kind)?null:{place:e.place,kind:e.kind,laps:[1,2,3].includes(e.laps)?e.laps:2,time:n7.includes(e.time)?e.time:`DAY`,weather:e.weather===`RAIN`?`RAIN`:`CLEAR`,rev:!!e.rev,equal:!!e.equal}}var vT=e=>Object.assign(Error(e),{friendly:!0}),yT=class{constructor(e,t){this.code=e,this.host=t,this.state={},this.notes=new Map,this.links=new Map,this.changed=()=>{},this.lost=()=>{}}set(e){Object.assign(this.state,e),this.send?.(e)}hostNote(){if(this.host)return this.state;let e=this.list().filter(e=>e.s.h===1),t=e.find(e=>e.id===this.boss)??e[0];return t&&(this.boss=t.id),t?.s}async waitForHost(e){let t=Date.now()+e;for(;Date.now()<t;){if(this.hostNote())return;if(this.closed)break;await lT(200)}throw this.leave(),vT(this.why??`No room has the code ${this.code}. Check it with your friend.`)}async open(e){let{Peer:t}=await S8(async()=>{let{Peer:e}=await import(`./bundler-DZPnNxjp.js`);return{Peer:e}},[],import.meta.url),n=window.SUNLINE_PEER||{},r=e=>`sunshine-goa-race-`+e.toLowerCase();this.state={...e,h:+!!this.host},await new Promise((e,i)=>{let a=this.peer=this.host?new t(r(this.code),n):new t(n),o=setTimeout(()=>i(vT(`Could not connect. Check your internet and try again.`)),15e3),s=e=>t=>{clearTimeout(o),e(t)};a.on(`error`,e=>{let t=e.type;if(t===`unavailable-id`)return s(i)(Object.assign(vT(`That code is busy. Try again.`),{busy:!0}));if(t===`peer-unavailable`)return s(i)(vT(`No room has the code ${this.code}. Check it with your friend.`));t===`webrtc`&&this.links.size||s(i)(vT(`Could not connect. Check your internet and try again.`))}),a.on(`open`,t=>{if(this.me=t,this.host)return s(e)();let n=a.connect(r(this.code),{reliable:!1,serialization:`json`});n.on(`open`,()=>{this.links.set(`host`,n),n.send({s:this.state}),s(e)()}),n.on(`data`,e=>{if(e?.full)this.leave(),this.lost(this.why=`This room is full. 8 people can race.`);else{if(this.heard=Date.now(),e?.all&&!(e.i<=this.got))this.got=e.i,this.notes=new Map(Object.entries(e.all));else if(e?.cars)for(let[t,n]of Object.entries(e.cars))this.notes.get(t)&&(this.notes.get(t).car=n);else return;this.changed()}}),n.on(`close`,()=>this.gone())}),a.on(`connection`,e=>{e.on(`open`,()=>{this.links.size>=7?(e.send({full:1}),setTimeout(()=>e.close(),500)):(this.links.set(e.peer,e),e.heard=Date.now(),e.count=0)}),e.on(`data`,t=>{if(!this.links.has(e.peer)||++e.count>60)return;e.heard=Date.now();let n=this.notes.get(e.peer);if(t?.s){let n=gT(t.s);n&&this.notes.set(e.peer,n)}else if(n&&pT(t?.c))n.car=t.c;else return;this.changed()}),e.on(`close`,()=>{this.links.delete(e.peer),this.notes.delete(e.peer),this.changed()})})}),this.heard=Date.now();let i=0,a=0,o=0,s=0;this.timer=setInterval(()=>{let e=Date.now(),t=e-i>600,n=e-(this.beat||e)>4e3;if(this.beat=e,n){this.heard=e;for(let t of this.links.values())t.heard=e}if(this.peer.disconnected&&!this.peer.destroyed&&e-a>3e3){a=e;try{this.peer.reconnect()}catch{}}if(this.host){for(let[t,n]of this.links)e-n.heard>sT&&(n.close(),this.links.delete(t),this.notes.delete(t),this.changed());let n=null;if(this.dirty||t)i=e,n={i:++s,all:{[this.me]:this.state,...Object.fromEntries(this.notes)}};else if(this.racing){n={cars:{[this.me]:this.state.car}};for(let[e,t]of this.notes)t.car&&(n.cars[e]=t.car)}if(e-o>1e3){o=e;for(let e of this.links.values())e.count=0}if(n)for(let e of this.links.values())e.open&&e.send(n)}else this.dirty||t?(i=e,this.links.get(`host`)?.send({s:this.state})):this.moved&&this.links.get(`host`)?.send({c:this.state.car}),e-this.heard>sT&&this.gone();this.dirty=this.moved=!1},50),this.send=e=>{Object.keys(e).join()===`car`?this.moved=!0:this.dirty=!0},this.host||await this.waitForHost(8e3)}gone(){this.closed||(this.leave(),this.lost(`The host left, so the room is closed.`))}list(){let e=[...this.notes].filter(([e,t])=>e!==this.me&&t&&typeof t.n==`string`).map(([e,t])=>({id:e,me:!1,s:t}));return[{id:this.me,me:!0,s:this.state},...e]}leave(){this.closed=!0,clearInterval(this.timer),this.peer?.destroy()}};async function bT(e,t,n){for(let r=0;;r++){let i=new yT(e,t);try{return await i.open(n),i}catch(t){if(i.leave(),t.busy&&r<3){e=uT();continue}throw t.friendly?t:(console.error(t),vT(`Could not open the room. Please try again.`))}}}var xT=(e,t)=>{let n=e.me,r=n.car,i=(e,t)=>Math.round(e*t)/t;return[t,i(r.x,100),i(r.z,100),i(r.heading,1e3),i(r.vf,10),i(r.vs,10),i(r.steer,10),r.prog,n.laps,i(n.finish,1e3),i(n.best,1e3),+!!r.boosting,+!!r.drift]};function ST(e,t,n,r=3){if(!pT(t)||t[0]<=e.seq)return;let[i,a,o,s,c,l,u,d,f,p,m]=t,h=(e,t)=>Math.abs(e)<=t,g=f===r&&d>=r*n&&p>r*n*4/110;if(!(h(a,1e4)&&h(o,1e4)&&h(s,1e4)&&h(c,150)&&h(l,150))||!(Number.isInteger(d)&&d>=-n&&d<=(r+4)*n)||!(Number.isInteger(f)&&f>=0&&f<=r&&m>=0)||!(p===0||g))return;e.seq=i;let _=e.car;e.net={x:a,z:o,h:s,vf:c,vs:l},_.vf=c,_.vs=l,_.steer=Math.max(-1,Math.min(1,u)),_.prog=d,_.idx=(d%n+n)%n,e.laps=f,e.best=m,_.boosting=!!t[11],_.drift=!!t[12],p&&(e.finish||=p)}var CT=e=>document.querySelector(e),$=(e,t,...n)=>{let[r,...i]=e.split(`.`),a=document.createElement(r);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t||{}))n===void 0||n===!1||(e.startsWith(`on`)?a.addEventListener(e.slice(2),n):e===`html`?a.innerHTML=n:e in a&&e!==`list`?a[e]=n:a.setAttribute(e,n===!0?``:n));return a.append(...n.flat().filter(e=>e!=null&&e!==!1)),a},wT=e=>Math.round(e).toLocaleString(`en-US`),TT=e=>{if(!e)return`--:--.--`;let t=Math.round(e*100);return`${Math.floor(t/6e3)}:${String(Math.floor(t/100)%60).padStart(2,`0`)}.${String(t%100).padStart(2,`0`)}`},ET=e=>String(e).toLowerCase().replace(/(^|[\s\-(/])([a-z])/g,(e,t,n)=>t+n.toUpperCase()),eE={race:`8 drivers, first to the line wins`,trial:`3 laps alone, your best one counts`,elim:`Last place is out after 45 seconds, then every 20`,drift:`90 seconds to slide long and score big`,free:`No clock, just the beach and 10 hidden coins`},tE={race:`Race`,trial:`Time Trial`,elim:`Knockout`,drift:`Drift`,free:`Free Drive`},nE={road:`Racing Car`,sand:`Off-Roader`,water:`Water Ride`},rE={set:`M4 7h9M17 7h3M4 17h3M11 17h9M13 4v6M7 14v6`,stats:`M5 20V11M12 20V4M19 20v-6`,info:`M12 11v6M12 7v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z`,prev:`M15 4 7 12l8 8`,next:`m9 4 8 8-8 8`,road:`M3 16v-4l3-1 3-4h6l4 4 2 1v4h-2M7 16h10M5 16a2 2 0 1 0 4 0 2 2 0 0 0-4 0M15 16a2 2 0 1 0 4 0 2 2 0 0 0-4 0`,sand:`M4 14V9h3l2-4h7l2 4h2v5M4 12h16M3 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0M15 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0`,water:`M4 13h13l4-4h-7l-2-3H9l1 5M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0`,friends:`M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 20c0-4 3-6 6-6s6 2 6 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14c2 1 3 3 3 6`,career:`M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v3M8 20h8M9.5 20l.5-3h4l.5 3`,garage:`M3 20V9l9-5 9 5v11M7 20v-7h10v7M7 16.5h10`,go:`M5 12h13M12 5l7 7-7 7`},iE=e=>$(`span.ic`,{html:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${rE[e]}"/></svg>`}),aE=(e,t)=>{let n=$(`img`,{alt:``,decoding:`sync`});return e.thumb(t).then(e=>n.src=e,()=>{}),n},oE=class{constructor(e){this.g=e,this.root=CT(`#ui`),this.backTo=null,this.hud={};for(let e of[`pos`,`lap`,`time`,`best`,`dist`,`near`,`msg`,`speed`,`gear`,`tl`,`tc`])this.hud[e]=CT(`#`+e);this.hud.nitro=CT(`#nitro i`),this.hud.unit=CT(`#unit i`),CT(`#drops`).replaceChildren(...Array.from({length:34},(e,t)=>{let n=e=>Math.abs(Math.sin((t+1)*e))%1,r=8+n(91.7)*n(47.3)*34;return $(`i`,{style:`left:${(n(12.9)*100).toFixed(1)}%;top:${(n(78.2)*100).toFixed(1)}%;width:${r.toFixed(0)}px;height:${(r*(1.05+n(5.3)*.5)).toFixed(0)}px`})})),this.bars=Array.from({length:18},(e,t)=>$(`i`+(t>13?`.hot`:``))),CT(`#tacho`).replaceChildren(...this.bars),this.map=CT(`#map`).getContext(`2d`),this.old={}}get d(){return this.g.save.data}screen(e,t,...n){this.backTo=t,this.sheetOpen=e.includes(`sheet`),this.lobbyDraw=null,this.keysOff?.();let r=$(`div.screen.`+e,{},...n);return this.root.replaceChildren(r),this.root.scrollTop=0,this.focusFirst(r),r}focusFirst(e){this.g.input?.touch||(e.querySelector(`.main:not(:disabled)`)||e.querySelector(`button:not(:disabled)`))?.focus({preventScroll:!0,focusVisible:!1})}clear(){this.root.replaceChildren(),this.backTo=null}btn(e,t,n=``){return $(`button.btn`+(n?`.`+n:``),{onclick:()=>{this.g.sound.play(`choose`),t()}},e)}head(e,t,n=!0){return $(`div.head`,{},t&&$(`button.btn.small`,{onclick:()=>this.back(),"aria-label":`Back`},iE(`prev`),`Back`),$(`h1`,{},e),n&&$(`span.money`,{},wT(this.d.credits)+` Cr`))}back(){CT(`#pop`).hidden?this.backTo&&(this.g.sound.play(`back`),this.backTo()):this.popBack?.()}choice(e,t,n,r,i=``){return $(`div`,{},$(`div.label`,{},e),$(`div.row`+(i?`.`+i:``),{role:`group`,"aria-label":e},t.map(([e,t])=>$(`button`,{"aria-pressed":String(e===n),onclick:()=>{this.g.sound.play(`choose`),r(e)}},t))))}toast(e){let t=CT(`#toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(this.tt),this.tt=setTimeout(()=>t.classList.remove(`on`),2500)}pop(e,t,n,r){let i=CT(`#pop`),a=document.activeElement,o=e=>{i.hidden=!0,i.replaceChildren(),a?.isConnected&&a.focus({preventScroll:!0}),e?.()};i.replaceChildren($(`div.card`,{role:`dialog`,"aria-modal":`true`,"aria-label":e},$(`h2`,{},e),$(`p`,{},t),$(`div.btns`,{},n.map(([e,t,n])=>this.btn(e,()=>o(t),n))))),i.hidden=!1,this.popBack=()=>o(r??n[0][1]),this.focusFirst(i)}move(e,t){let n=[...(CT(`#pop`).hidden?this.root:CT(`#pop`)).querySelectorAll(`button:not(:disabled),input,[tabindex='0']`)].filter(e=>e.offsetParent!==null||e.ownerSVGElement),r=document.activeElement;if(!n.length)return;let i=n.includes(r)?r:null;if(!i)return this.focusOn(n[0]);if(i.type===`range`&&e){i.stepUp(e*5),i.dispatchEvent(new Event(`input`));return}let a=e=>{let t=e.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}},o=a(i),s=null,c=1e9;for(let r of n){if(r===i)continue;let n=a(r),l=(n.x-o.x)*e+(n.y-o.y)*t,u=Math.abs((n.x-o.x)*t)+Math.abs((n.y-o.y)*e);if(l<4)continue;let d=l+u*2.2;d<c&&(c=d,s=r)}s&&this.focusOn(s)}focusOn(e){e.focus({focusVisible:!0}),e.scrollIntoView?.({block:`nearest`,inline:`nearest`}),this.g.sound.play(`move`)}choose(){let e=document.activeElement;e&&e!==document.body&&e.closest(`#ui,#pop,#hud`)?e.click?.():this.move(0,1)}turnBeach(e){let t=this.d.setup,n=t7.indexOf(t.place);this.pickBeach(t7[(n+e+t7.length)%t7.length])}pickBeach(e){let t=this.d.setup;t.place!==e&&(t.place=e,this.g.save.write(),this.g.sound.play(`choose`),this.g.showHome(),this.again())}again(){let e=()=>[...this.root.querySelectorAll(`button`)],t=e().indexOf(document.activeElement),n=this.root.querySelector(`.scroll`)?.scrollTop||0;this.redraw();let r=this.root.querySelector(`.scroll`);r&&(r.scrollTop=n),t>=0&&e()[t]?.focus({preventScroll:!0})}swipe(e){let t=null;e.addEventListener(`pointerdown`,e=>{t=e.target.closest(`button,.panel`)?null:[e.clientX,e.clientY]}),e.addEventListener(`pointerup`,e=>{if(!t)return;let n=e.clientX-t[0];t=null,Math.abs(n)>45&&this.turnBeach(n<0?1:-1)})}beach(){let e=this.d.setup,t=e7[e.place];return $(`div.beach`,{},$(`div.where`,{},[t.area,`${(this.g.trackLength(e.place,e.kind)/1e3).toFixed(1)} km`,((e,t)=>[`Fast`,`Mixed`,`Twisty`][c7[t][e]])(e.place,e.kind)].map(e=>$(`span`,{},e))),this.course(e),$(`div.pick`,{},$(`button.arrow`,{"aria-label":`Previous beach`,onclick:()=>this.turnBeach(-1)},iE(`prev`)),$(`h1.name`,{},t.name),$(`button.arrow`,{"aria-label":`Next beach`,onclick:()=>this.turnBeach(1)},iE(`next`))),$(`p.about`,{},t.text),$(`div.dots5`,{role:`group`,"aria-label":`Beaches`},t7.map(t=>$(`button`,{"aria-label":e7[t].name,"aria-pressed":String(t===e.place),onclick:()=>this.pickBeach(t)},$(`span`,{},e7[t].name)))))}course(e){let t=this.g.track(e.place,e.kind,e.rev),n=t.pts.map(e=>e[0]),r=t.pts.map(e=>e[1]),i=Math.min(...n),a=Math.min(...r),o=Math.max(...n)-i,s=Math.max(...r)-a,c=88/Math.max(o,s),l=e=>[((t.pts[e%t.N][0]-i-o/2)*c+50).toFixed(1),((t.pts[e%t.N][1]-a-s/2)*c+50).toFixed(1)],u=Math.atan2(t.dir[0][1],t.dir[0][0])*180/Math.PI,d=``;for(let e=0;e<t.N;e+=3)d+=(e?`L`:`M`)+l(e).join(` `);return $(`div.course`,{html:`<svg viewBox="0 0 100 100" role="img" aria-label="Course map"><path d="${d}Z"/><path class="way" d="M6 0-5-6-5 6Z" transform="translate(${l(0).join(` `)}) rotate(${u.toFixed(0)})"/></svg>`})}get alwaysClear(){return this.backdropMode===`trial`}home(){let e=this.g;this.backdropMode=``,e.hangUp(),e.showHome(),this.redraw=()=>this.home();let t=this.d.setup,n=this.screen(`home`,null,$(`div.top`,{},$(`div.logo`,{role:`heading`,"aria-level":2},`Goa Sunshine`,$(`small`,{},`Car Racing Game`)),$(`div.wallet`,{},$(`span.stars`,{"aria-label":`${SC(this.d)} stars`},`★ `+SC(this.d)),$(`span.money`,{},wT(this.d.credits)+` Cr`),[[`set`,`Settings`,()=>this.settings(()=>this.home())],[`stats`,`Stats`,()=>this.stats()],[`info`,`About`,()=>this.credits()]].map(([t,n,r])=>$(`button.icon`,{"aria-label":n,title:n,onclick:()=>{e.sound.play(`choose`),r()}},iE(t))))),$(`div.base`,{},this.beach(),$(`nav`,{},$(`div.kinds`,{role:`group`,"aria-label":`Your ride`},Object.keys(r7).map(n=>$(`button`,{"aria-pressed":String(n===t.kind),onclick:()=>{e.sound.play(`choose`),t.kind=n,e.save.write(),this.again()}},iE(n),nE[n]))),$(`button.plate.race.main`,{onclick:()=>{e.sound.play(`choose`),this.setup()}},`Race`,iE(`go`)),$(`div.plates`,{},[[`friends`,`Friends`,()=>this.friends()],[`career`,`Career`,()=>this.career()],[`garage`,`Garage`,()=>this.garage(t.kind)]].map(([t,n,r])=>$(`button.plate.white`,{onclick:()=>{e.sound.play(`choose`),r()}},iE(t),n))))));this.swipe(n)}options(e,t,{race:n,many:r,trial:i}){return[r&&this.choice(`Drivers`,Object.keys(fC).map(e=>[e,ET(e)]),e.diff,e=>t(`diff`,e)),$(`div.pair`,{},n&&this.choice(`Laps`,[[1,`1 Lap`],[2,`2 Laps`],[3,`3 Laps`]],e.laps,e=>t(`laps`,e)),this.choice(`Direction`,[[!1,`Forward`],[!0,`Reverse`]],e.rev,e=>t(`rev`,e))),$(`div.pair`,{},this.choice(`Time`,n7.map(e=>[e,ET(e)]),e.time,e=>t(`time`,e)),!i&&this.choice(`Weather`,[[`CLEAR`,`Clear`],[`RAIN`,`Rain`]],e.weather,e=>t(`weather`,e))),i&&$(`p.fixed`,{},`Weather is always clear, so every lap time is fair`)]}setup(e=this.mode||`race`){let t=this.g,n=this.d,r=n.setup;this.mode=this.backdropMode=e,this.redraw=()=>this.setup(),t.showHome();let i=(e,n)=>{r[e]=n,t.save.write(),this.again()},a=e===`race`,o=n.rides[r.kind],s=Q[o],c=this.screen(`sheet`,()=>this.home(),$(`div.left`,{},$(`div.head`,{},$(`button.btn.small`,{"aria-label":`Back`,onclick:()=>this.back()},iE(`prev`),`Back`)),this.beach()),$(`div.panel`,{},$(`div.modes`,{role:`group`,"aria-label":`Mode`},Object.keys(tE).map(n=>$(`button`,{"aria-pressed":String(n===e),onclick:()=>{t.sound.play(`choose`),this.mode=n,this.again()}},tE[n]))),$(`p.muted`,{},eE[e],(a||e===`elim`)&&$(`span.prize`,{},`Winner gets ${wT(ew(s.cls,r.diff,r.laps,e))} Cr, all rides are ${ET(s.cls)} class`)),$(`div.scroll`,{},this.choice(`Your Ride`,Object.keys(r7).map(e=>[e,nE[e]]),r.kind,e=>i(`kind`,e)),this.options(r,i,{race:a,many:a||e===`elim`,trial:e===`trial`})),$(`div.foot2`,{},$(`button.ride`,{"aria-label":`Change ride`,onclick:()=>{t.sound.play(`choose`),this.garage(r.kind,()=>this.setup(e))}},aE(t,o),$(`span`,{},$(`b`,{},s.name),$(`small`,{},`Change`))),$(`button.plate.main`,{onclick:()=>{t.sound.play(`choose`),t.start({mode:e,place:r.place,kind:r.kind,rev:r.rev,laps:a?r.laps:0,diff:r.diff,time:r.time,weather:e===`trial`?`CLEAR`:r.weather,carId:o})}},`Start`))));this.swipe(c)}keys(e,t,n,r,i){let a=n=>{this.g.sound.play(`move`),n===`⌫`?e=e.slice(0,-1):e.length<t&&(e+=n),r(e)},o=$(`div.keys`,{role:`group`,"aria-label":`Letters`},[...n,`⌫`].map(e=>$(`button`,{"aria-label":e===`⌫`?`Delete`:e,onclick:()=>a(e)},e))),s=e=>{if(e.ctrlKey||e.metaKey||!CT(`#pop`).hidden)return;let t=e.key.toUpperCase();if(t===`BACKSPACE`)a(`⌫`);else if(t.length===1&&n.includes(t))a(t);else if(t===`ENTER`&&i&&!e.target.closest?.(`button`))i();else return;e.preventDefault(),e.stopPropagation()};return queueMicrotask(()=>{this.keysOff?.(),addEventListener(`keydown`,s,!0),this.keysOff=()=>{removeEventListener(`keydown`,s,!0),this.keysOff=null}}),o}friends(e=``){let t=this.d;if(e=dT(e),!t.name)return this.rename(()=>this.friends(e));this.g.showHome();let n=$(`div.slots`,{"aria-label":`Room code`,role:`status`}),r=$(`button.plate.main`,{onclick:()=>this.enter(e,!1)},`Join`),i=t=>{e=t,n.replaceChildren(...[0,1,2,3].map(e=>$(`span`+(t[e]?`.full`:``),{},t[e]||``))),r.disabled=t.length<4};i(e),this.screen(`solid`,()=>this.home(),this.head(`Race With Friends`,!0,!1),$(`div.two.rooms`,{},$(`section`,{},$(`h2`,{},`Start A Room`),$(`p`,{},`Send your friends the 4-letter code, up to 8 can race`),$(`button.plate.main`,{onclick:()=>this.enter(uT(),!0)},`Create Room`),$(`div.who`,{},$(`span`,{},`You race as `,$(`b`,{},t.name)),this.btn(`Change Name`,()=>this.rename(()=>this.friends(e)),`small`))),$(`section`,{},$(`h2`,{},`Join A Room`),$(`div.joinrow`,{},n,r),this.keys(e,4,`ABCDEFGHJKMNPQRSTUVWXYZ`,i,()=>e.length===4&&this.enter(e,!1)))))}invited(e){if((e=dT(e)).length<4)return this.home();this.g.showHome(),this.d.name?this.enter(e,!1):this.rename(()=>this.enter(e,!1))}rename(e){let t=this.d.name,n=$(`div.slots.name`,{role:`status`,"aria-label":`Your name`}),r=$(`button.plate.main`,{onclick:()=>a()},`OK`),i=e=>{t=e,n.replaceChildren($(`span.full`,{},e||` `)),r.disabled=!e.trim()},a=()=>{t.trim()&&(this.d.name=fT(t),this.g.save.write(),e())};i(t.toUpperCase()),this.screen(`solid`,()=>this.d.name?e():this.home(),this.head(`Your Name`,!0,!1),$(`p`,{},`Your friends will see this name in the race`),$(`div.joinrow`,{},n,r),this.keys(t.toUpperCase(),10,`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`,i,a))}async enter(e,t){if(!this.joining){this.joining=!0,this.g.sound.play(`choose`),this.screen(`solid`,null,$(`div.wait`,{role:`status`},$(`div.logo`,{},e),$(`p`,{},t?`Opening your room…`:`Looking for the room…`)));try{await this.g.connect(e,t,this.d.name),this.joining=!1,this.lobby()}catch(n){this.joining=!1,this.friends(t?``:e),this.pop(`No Room Yet`,n.friendly?n.message:`Something went wrong. Please try again.`,[[`OK`,null,`main`]])}}}lobby(){let e=this.g,t=e.net,n=this.d;if(!t)return this.home();if(t.host&&!t.state.opt){let e=n.setup;t.set({opt:{place:e.place,kind:e.kind,laps:e.laps,time:e.time,weather:e.weather,rev:e.rev,equal:!0}})}this.redraw=()=>this.lobby();let r=``,i=`${location.origin}${location.pathname}?room=${t.code}`,a=()=>this.pop(`Leave The Room?`,t.host?`The room will close for everyone`:`You can join again with the same code`,[[`Stay`],[`Leave`,()=>{e.hangUp(),this.home()},`danger`]]),o=$(`div.people`),s=$(`div.scroll`),c=$(`div.foot2`);this.screen(`solid lobby`,a,$(`div.head`,{},$(`button.btn.small`,{"aria-label":`Leave room`,onclick:()=>this.back()},iE(`prev`),`Leave`),$(`div.code`,{},$(`small`,{},`Room Code`),$(`b`,{},t.code)),this.btn(`Invite`,async()=>{let n=`Race me in Goa Sunshine! Room code: ${t.code}`;e.sound.play(`choose`);try{navigator.share?await navigator.share({title:`Goa Sunshine (Car Racing Game)`,text:n,url:i}):(await navigator.clipboard.writeText(`${n} ${i}`),this.toast(`Copied. Paste it to your friends.`))}catch(e){e.name!==`AbortError`&&this.toast(`Tell your friends the code: ${t.code}`)}})),$(`div.two`,{},$(`section`,{},o),$(`section`,{},s,c))),this.lobbyDraw=()=>{if(!o.isConnected||e.net!==t)return;let i=t.list(),a=t.hostNote(),l=_T(a?.opt);if(!l)return;let u=JSON.stringify([i.map(e=>[e.id,e.s.n,e.s.rides,e.s.h]),l,a.open,n.rides]);if(u===r)return;r=u,e.busy||e.showHome(),o.replaceChildren(...i.slice(0,8).map(e=>$(`div.person`+(e.me?`.me`:``),{},$(`b`,{},String(e.s.n).slice(0,12)),$(`span`,{},((e,t)=>Q[e.s.rides?.[t]]?.kind===t?Q[e.s.rides[t]].name:`…`)(e,l.kind)),(e.me?t.host:e.s.h===1)&&$(`em`,{},`Host`))),...i.length<2?[$(`p.muted`,{},`Send the code to your friends`)]:[]);let d=(e,n)=>{t.set({opt:{...l,[e]:n}}),this.lobbyDraw()},f=wx(l.kind).filter(e=>n.owned.includes(e)),p=$(`div`,{},$(`div.label`,{},`Your ${r7[l.kind].ride}`),$(`div.row.wrap`,{role:`group`},f.map(r=>$(`button`,{"aria-pressed":String(n.rides[l.kind]===r),onclick:()=>{e.sound.play(`choose`),n.rides[l.kind]=r,e.save.write(),t.set({rides:{...n.rides},paint:e.card().paint}),this.lobbyDraw()}},Q[r].name)))),m=s.scrollTop;s.replaceChildren(...t.host?[this.choice(`Beach`,t7.map(e=>[e,e7[e].name]),l.place,e=>d(`place`,e),`wrap`),this.choice(`Rides`,Object.keys(r7).map(e=>[e,nE[e]]),l.kind,e=>d(`kind`,e)),p,this.choice(`Laps`,[[1,`1`],[2,`2`],[3,`3`]],l.laps,e=>d(`laps`,e)),this.choice(`Time`,n7.map(e=>[e,ET(e)]),l.time,e=>d(`time`,e)),this.choice(`Weather`,[[`CLEAR`,`Clear`],[`RAIN`,`Rain`]],l.weather,e=>d(`weather`,e)),this.choice(`Direction`,[[!1,`Forward`],[!0,`Reverse`]],!!l.rev,e=>d(`rev`,e)),this.choice(`Speed`,[[!0,`Same For All`],[!1,`Your Own`]],!!l.equal,e=>d(`equal`,e))]:[$(`h2`,{},l7(l.place,l.kind,!!l.rev)),$(`p`,{style:`margin:6px 0 14px`},`${nE[l.kind]}s, ${l.laps} lap${l.laps>1?`s`:``}, ${ET(l.time)}${l.weather===`RAIN`?`, Rain`:``}`),$(`p.muted`,{},l.equal?`Every ride has the same speed, choose the one you like`:`Each ride has its own speed`),p]),s.scrollTop=m,c.replaceChildren(t.host?$(`button.plate.main`,{disabled:i.length<2,onclick:()=>{e.sound.play(`choose`),e.hostStart(t.state.opt)}},i.length<2?`Need 1 Friend`:`Start Race`):$(`p.tag`,{},a.open?`Waiting for the host to start`:`A race is running, you are in the next one`))},this.lobbyDraw()}career(e){let t=this.d;e??=this.ch??t.chapters,this.ch=e;let n=CC(t,e),r=yC.find(t=>t.chapter===e-1&&t.final);this.screen(`solid`,()=>this.home(),this.head(`Career`,!0),$(`div.tabs`,{},bC.map((t,n)=>$(`button`,{"aria-pressed":String(n+1===e),onclick:()=>{this.g.sound.play(`choose`),this.career(n+1)}},t.title))),$(`div.head`,{},$(`span.stars`,{},`★ ${xC(t,e)}/21`),$(`span.muted`,{},n?`Final prize ${Q[bC[e-1].prize].name}, ${ET(bC[e-1].diff)} drivers`:`Finish the ${r.name} in the top 3`)),$(`div.scroll`,{},$(`div.events`,{},yC.filter(t=>t.chapter===e).map(r=>{let i=((e,t)=>CC(e,t.chapter)&&(!t.final||xC(e,t.chapter)>=8))(t,r),a=8-xC(t,e);return $(`button.card`,{disabled:!i,onclick:()=>{this.g.sound.play(`choose`),this.event(r)}},$(`div.label`,{},`${pC[r.mode]}${r.laps?`, ${r.laps} Lap${r.laps>1?`s`:``}`:``}`),$(`h3`,{},(i?``:`🔒 `)+r.name),$(`p.muted`,{},l7(r.place,r.kind,r.rev)),$(`div.stars`,{"aria-label":`${t.stars[r.id]||0} of 3 stars`},(e=>`★`.repeat(e)+`☆`.repeat(3-e))(t.stars[r.id]||0)),!i&&n&&$(`p`,{},`Win ${a} more stars`))}))))}event(e){let t=this.g,n=this.d,r=wx(e.kind).filter(e=>n.owned.includes(e)),i=n.rides[e.kind];this.screen(`solid`,()=>this.career(),this.head(e.name,!0),$(`div.scroll`,{},$(`p.tag`,{},`${pC[e.mode]} at ${l7(e.place,e.kind,e.rev)}`),$(`p`,{},eE[e.mode]),$(`p.muted`,{},[e.laps?`${e.laps} lap${e.laps>1?`s`:``}`:``,ET(e.time),ET(e.weather),(e.mode===`race`||e.mode===`elim`)&&`${ET(bC[e.chapter-1].diff)} drivers in your class`].filter(Boolean).join(`, `)),$(`p`,{style:`margin:12px 0`},`1st place or gold gives 3 stars, 2nd gives 2, 3rd gives 1`),$(`div.label`,{},`Choose Your ${r7[e.kind].ride}`),$(`div.grid.own`,{},r.map(r=>$(`button.card`+(r===i?`.on`:``),{"aria-pressed":String(r===i),onclick:()=>{n.rides[e.kind]=r,t.save.write(),this.event(e)}},aE(t,r),$(`h3`,{},Q[r].name),$(`span.badge.`+Q[r].cls,{},ET(Q[r].cls)))))),$(`div.foot2`,{},this.btn(`Garage`,()=>this.garage(e.kind,()=>this.event(e))),this.btn(`Start`,()=>t.start({mode:e.mode,place:e.place,kind:e.kind,rev:e.rev,laps:e.laps,diff:bC[e.chapter-1].diff,time:e.time,weather:e.weather,carId:n.rides[e.kind],event:e}),`main`)))}garage(e=`road`,t=()=>this.home(),n){this.gk={kind:e,back:t,id:n||this.d.rides[e],view:`main`},this.g.showGarage(e,this.gk.id),this.drawGarage()}speed(e){return this.d.settings.unit===`MPH`?Math.round(e*.621371)+` mph`:Math.round(e)+` km/h`}drawGarage(){let e=this.g,t=this.d,{kind:n,back:r,id:i,view:a}=this.gk,o=Q[i],s=t.owned.includes(i),c=t.upgrades[i]||{},l=i5(i,s?c:{}),u=wx(n),d=()=>this.drawGarage(),f=this.root.querySelector(`.side`)?.scrollTop||0,p=t=>{let r=[`road`,`sand`,`water`].flatMap(wx),a=r[(r.indexOf(i)+t+r.length)%r.length];this.gk.view=`main`,this.gk.id=a,Q[a].kind===n?e.garage.focus(a):(this.gk.kind=Q[a].kind,e.showGarage(this.gk.kind,a)),d()},m=(e,t,n,r)=>$(`div.stat`,{},$(`span`,{},e),$(`span`,{},r),$(`i`,{},$(`b`,{style:`width:${Math.min(100,t/n*100)}%`}))),h;if(a===`up`)h=[$(`h2`,{},`Upgrade`),...Object.entries(n5).map(([n,[r,a]])=>{let s=c[n]||0,l=r5[o.cls][s];return $(`div.up`,{},$(`div`,{},$(`h3`,{},ET(n)),$(`div.dots`,{"aria-label":`Level ${s} of 3`},`●`.repeat(s)+`○`.repeat(3-s)),$(`div.label`,{},s<3?`${r===`top`?`Top Speed`:{accel:`Acceleration`,grip:`Grip`,brake:`Brakes`}[r]} +${a*100}%`:``)),s>=3?$(`b`,{},`Max`):$(`button.btn`,{disabled:t.credits<l,onclick:()=>{(function(e,t,n){let r=e.upgrades[t]??={},i=r[n]||0,a=r5[Q[t].cls][i];return!n5[n]||i>=3||e.credits<a||!e.owned.includes(t)?!1:(e.credits-=a,r[n]=i+1,!0)})(t,i,n)&&(e.sound.play(`coin`),e.save.write(),d())}},wT(l)+` Cr`))}),this.btn(`Back`,()=>{this.gk.view=`main`,d()})];else if(a===`paint`)h=[$(`h2`,{},`Paint`),$(`div.swatches`,{},Object.entries(e5).map(([n,r])=>$(`button`,{style:`background:${r}`,title:ET(n),"aria-label":ET(n),"aria-pressed":String(vw(t,i)===r),onclick:()=>{t.paint[i]=n,e.save.write(),e.sound.play(`choose`),e.garage.cars[u.indexOf(i)]?.setPaint(r),delete e.thumbs[i],d()}}))),n!==`water`&&$(`div.label`,{},`Wheels`),n!==`water`&&$(`div.swatches`,{},Object.entries(t5).map(([n,r])=>$(`button`,{style:`background:${r}`,title:ET(n),"aria-label":ET(n)+` Wheels`,"aria-pressed":String(yw(t,i)===r),onclick:()=>{t.wheels[i]=n,e.save.write(),e.sound.play(`choose`),e.garage.cars[u.indexOf(i)]?.setRim(r),delete e.thumbs[i],d()}}))),this.btn(`Back`,()=>{this.gk.view=`main`,d()})];else{let r=o.price-t.credits,a=t.rides[n]===i;h=[$(`div`,{},$(`span.badge.`+o.cls,{},ET(o.cls)),$(`h1`,{style:`margin-top:6px`},o.name)),$(`p.muted`,{},o.text),$(`h3`,{},`Rating ${l.rating}`),$(`div.bars`,{},m(`Top Speed`,l.top,350,this.speed(l.top)),m(`Acceleration`,l.accel,16,l.accel.toFixed(1)),m(`Grip`,l.grip,21,l.grip.toFixed(1)),m(`Brakes`,l.brake,30,l.brake.toFixed(1))),s?[a?$(`div.label`,{style:`text-align:center;padding:8px;color:var(--good);font-size:18px`},`✓ Selected`):this.btn(`Select `+(n===`road`?`Car`:`Ride`),()=>{t.rides[n]=i,t.car=i,e.save.write(),d()},`main`),$(`div.duo`,{},this.btn(`Upgrade`,()=>{this.gk.view=`up`,d()}),this.btn(`Paint`,()=>{this.gk.view=`paint`,d()}))]:[$(`button.btn.main`,{disabled:r>0,onclick:()=>this.pop(`Buy ${o.name}?`,`This costs ${wT(o.price)} credits`,[[`Cancel`],[`Buy`,()=>{(function(e,t){let n=Q[t];return e.owned.includes(t)||e.credits<n.price?!1:(e.credits-=n.price,e.owned.push(t),!0)})(t,i)&&(t.rides[n]=i,t.car=i,e.save.write(),e.sound.play(`win`),e.garage.refresh(),e.garage.shine(),this.toast(`${o.name} Is Yours`),d())},`main`]])},`Buy For ${wT(o.price)} Cr`),r>0&&$(`p.muted`,{},`You need ${wT(r)} more credits`)],this.btn(`Test Drive`,()=>e.start({mode:`free`,place:t.setup.place,kind:n,rev:!1,laps:0,diff:`EASY`,time:t.setup.time,weather:t.setup.weather,carId:i,test:!0}))].flat()}let g={road:`Racing Cars`,sand:`Off-Roaders`,water:`Water Rides`};this.screen(`garage`,()=>{a===`main`?(e.closeGarage(),r()):(this.gk.view=`main`,d())},this.head(`Garage`,!0),$(`div.tabs`,{style:`pointer-events:auto`},Object.keys(g).map(t=>$(`button`,{"aria-pressed":String(t===n),onclick:()=>{e.sound.play(`choose`),this.garage(t,r)}},g[t]))),$(`div.card.side`,{},h),$(`div.arrows`,{},$(`button.btn`,{"aria-label":`Previous`,onclick:()=>{e.sound.play(`move`),p(-1)}},`‹`),$(`button.btn`,{"aria-label":`Next`,onclick:()=>{e.sound.play(`move`),p(1)}},`›`))),this.root.querySelector(`.side`).scrollTop=a===this.gk.last?f:0,this.gk.last=a}settings(e){let t=this.g,n=this.d.settings,r=()=>{t.save.write(),t.applySettings()},i=[],a=(e,t)=>i.push($(`label`,{},e),t),o=(i,o,s)=>a(i,$(`div.row`,{},s.map(([i,a])=>$(`button`,{"aria-pressed":String(n[o]===i),onclick:()=>{n[o]=i,r(),t.sound.play(`choose`);let a=this.root.querySelector(`.scroll`).scrollTop;this.settings(e),this.root.querySelector(`.scroll`).scrollTop=a}},a)))),s=(e,i)=>{let o=$(`input`,{type:`range`,min:0,max:100,value:n[i],"aria-label":e}),s=()=>o.style.setProperty(`--v`,o.value+`%`);s(),o.addEventListener(`input`,()=>{n[i]=+o.value,s(),t.sound.volumes()}),o.addEventListener(`change`,r),a(e,o)},c=(e,i)=>a(e,$(`button.switch`,{role:`switch`,"aria-label":e,"aria-checked":String(!!n[i]),onclick:e=>{n[i]=!n[i],e.currentTarget.setAttribute(`aria-checked`,n[i]),r(),t.sound.play(`choose`)}}));o(`Graphics`,`graphics`,[`LOW`,`MEDIUM`,`HIGH`].map(e=>[e,ET(e)])),s(`Master Volume`,`master`),s(`Engine Volume`,`engine`),s(`Effects Volume`,`effects`),s(`Music Volume`,`music`),o(`Speed Unit`,`unit`,[[`KM/H`,`km/h`],[`MPH`,`mph`]]),o(`Camera`,`camera`,[[`chase`,`Chase`],[`far`,`Far`],[`bonnet`,`Bonnet`],[`drone`,`Drone`]]),c(`Auto Accelerate`,`autoGo`),c(`Steering Help`,`steerHelp`),c(`Braking Help`,`brakeHelp`),c(`Racing Line`,`line`),c(`Camera Shake`,`shake`),c(`Immersive View`,`immersive`),navigator.vibrate&&c(`Vibration`,`vibrate`),this.screen(`solid`,e,this.head(`Settings`,!0,!1),$(`div.scroll`,{},$(`div.set`,{},i),t.session?null:this.btn(`Delete Saved Game`,()=>this.pop(`Delete Saved Game?`,`All cars, credits, stars and records will be removed. This cannot be undone.`,[[`Cancel`],[`Delete`,()=>{t.save.wipe(),t.applySettings(),t.thumbs={},this.home()},`danger`]]),`danger`)))}stats(){let e=this.d,t=e.stats,n=Object.values(e.coins).reduce((e,t)=>e+t.length,0),r=[[`Races Finished`,t.finished],[`Races Won`,t.won],[`Total Distance`,(t.distance/1e3).toFixed(1)+` km`],[`Longest Drift`,t.drift.toFixed(1)+` s`],[`Best Drift Score`,wT(t.driftScore)],[`Highest Speed`,this.speed(t.speed)],[`Coins Found`,`${n}/${t7.length*Object.keys(r7).length*10}`],[`Vehicles Owned`,`${e.owned.length}/${Cx.length}`],[`Stars`,`${SC(e)}/63`]],i=Object.entries(e.best).map(([e,t])=>{let[n,r]=e.split(`.`),[i,a,o]=n.split(`-`);return $(`tr`,{},$(`td`,{},l7(i,a,!!o)),$(`td`,{},ET(r)),$(`td`,{},TT(t.time)))});this.screen(`solid`,()=>this.home(),this.head(`Stats`,!0,!1),$(`div.scroll`,{},$(`table`,{style:`max-width:560px`},$(`tbody`,{},r.map(([e,t])=>$(`tr`,{},$(`td`,{},e),$(`td`,{},String(t)))))),$(`h2`,{style:`margin:16px 0 8px`},`Best Laps`),i.length?$(`table`,{style:`max-width:560px`},$(`tbody`,{},i)):$(`p.muted`,{},`Finish a Time Trial lap to see it here`)))}credits(){this.screen(`solid`,()=>this.home(),this.head(`About`,!0,!1),$(`div.scroll.read`,{},[`Car Concept by Darmstadt Graphics Group GmbH and Eric Chadwick, CC BY 4.0, from the Khronos glTF sample models: the Cafreal and Sunshine One bodies, the wheels of the other road cars with roofs, and the seats behind the windows of the older cars. Logos removed, made lighter, and a rear wing added.`,`Other racing cars, trucks, boats, houses, trees and grass: made for this game. Shacks, church, small boats, scooters, buses and animals: free AI-made models from Mint, mint.gg (CC0), changed for this game.`,`People: Microsoft Rocketbox avatars (MIT licence).`,`Palm bark, rocks and ground: photographs and scans from Poly Haven (CC0). Sounds were made in code.`,`Beach shapes, streets and house positions: © OpenStreetMap contributors and Overture Maps Foundation (ODbL).`,`Hill heights: Mapzen terrain tiles on AWS, from public elevation data.`,`Sky lighting: photographed HDRI skies from Poly Haven (CC0).`,`Built with three.js and PeerJS. Font: Ubuntu.`,`House colours, shacks, signs and traffic are imagined. The course joins the sand to nearby streets, so it is not an exact road guide. This game is not linked to any real business.`].map(e=>$(`p`,{},e)),$(`p`,{},$(`a`,{href:`./LICENSES.txt`,target:`_blank`,rel:`noopener`},`Full licence texts`)),$(`p`,{},$(`a`,{href:`../#projects`},`More Apps By Atif`))))}pause(){let e=this.g,t=e.session,n=t.mode===`online`,r=t.mode===`free`,i=t.mode===`trial`,a=()=>this.pause();this.screen(`pause`,()=>e.resume(),$(`div.card`,{},$(`h1`,{},n?`Menu`:`Paused`),n&&$(`p.muted`,{},`The race is still running`),this.btn(`Resume`,()=>e.resume(),`main`),i&&this.btn(`Finish`,()=>{e.resume(`now`),e.finishTrial()}),this.btn(`Reset Car`,()=>{e.resume(`now`),e.reset()}),!n&&this.btn(`Restart`,()=>this.pop(`Restart This Event?`,`Your current progress will be lost`,[[`Cancel`],[`Restart`,()=>e.restart(),`main`]])),!n&&this.btn(`Photo Mode`,()=>e.photoStart()),this.btn(`Settings`,()=>this.settings(a)),this.btn(`Quit`,()=>r?e.quit():this.pop(`Quit This Event?`,n?`You will leave the room`:`You will not earn any credits`,[[`Cancel`],[`Quit`,()=>e.quit(),`danger`]]),`danger`)))}results(e){let t=this.g;t.session;let n=e.mode===`trial`||e.mode===`drift`,r=n?[`No Medal`,`Gold`,`Silver`,`Bronze`][e.medal]:`${(e=>[`1st`,`2nd`,`3rd`][e-1]||e+`th`)(e.place)} Place`,i=[`var(--text)`,`var(--gold)`,`#C9D1DC`,`#D08A4E`][n?e.medal:e.place<=3?e.place:0],a=$(`span.money`,{style:`font-size:26px`},`0 Cr`),o=e.mode===`trial`?$(`div`,{},$(`p.tag`,{},`Best Lap ${TT(e.time)}`),$(`p.muted`,{},`Gold ${TT(e.times[0])}, Silver ${TT(e.times[1])}, Bronze ${TT(e.times[2])}`)):e.mode===`drift`?$(`div`,{},$(`p.tag`,{},`Score ${wT(e.score)}`),$(`p.muted`,{},`Gold ${wT(e.goals[0])}, Silver ${wT(e.goals[1])}, Bronze ${wT(e.goals[2])}`)):$(`table`,{},$(`thead`,{},$(`tr`,{},[``,`Driver`,`Ride`,...e.mode===`elim`?[]:[`Time`,`Best Lap`]].map(e=>$(`th`,{},e)))),$(`tbody`,{},e.table.map(t=>$(`tr`+(t.me?`.me`:``),{},$(`td`,{},String(t.place)),$(`td`,{},t.name),$(`td`,{},t.car),e.mode!==`elim`&&$(`td`,{},(t.guess?`~`:``)+TT(t.time)),e.mode!==`elim`&&$(`td`,{},TT(t.best))))));this.screen(`results`,null,$(`div`,{role:`status`},$(`div.title`,{style:`color:${i}`},r),e.event&&$(`div.stars`,{style:`font-size:34px`,"aria-label":`${e.won.stars} stars`},[1,2,3].map(t=>t<=e.won.stars?$(`span.pop3`,{style:`animation-delay:${t*.25}s`},`★`):$(`span`,{},`☆`))),a),$(`div.scroll`,{},o),$(`div.btns`,{},(e.mode===`online`?[t.net?.host&&this.btn(`Race Again`,()=>{if(!t.net||t.net.list().length<2)return this.toast(`You need 1 friend in the room`);t.hostStart(t.net.state.opt)},`main`),this.btn(`Back To Room`,()=>{t.leave(),t.showHome(),t.net?this.lobby():this.home()},t.net?.host?``:`main`),this.btn(`Leave Room`,()=>{t.leave(),this.home()})]:[this.btn(`Continue`,()=>{let n=e.event;t.leave(),n?this.career(n.chapter):this.setup(e.mode)},`main`),this.btn(e.place===1?`Race Again`:`Try Again`,()=>t.restart()),this.btn(`Garage`,()=>{t.leave(),this.garage(e.kind,()=>e.event?this.event(e.event):this.setup(e.mode))})]).filter(Boolean)));let s=performance.now(),c=()=>{let t=Math.min(1,(performance.now()-s)/800);a.textContent=`+`+wT(e.won.credits*t)+` Cr`,t<1&&a.isConnected&&requestAnimationFrame(c)};c();let{won:l}=e;l.prize&&this.pop(l.champion?`Goa Champion`:`Prize`,l.champion?`You finished the career. Thanks for playing!`:l.prizeCredits?`You already own ${Q[l.prize].name}, so you get ${wT(l.prizeCredits)} credits.${l.opened?` The next chapter is open!`:``}`:`You won the ${Q[l.prize].name}!${l.opened?` The next chapter is open!`:``}`,[[`Continue`,null,`main`]])}setHud(e,t){this.old={},this.wait=this.n=0,this.hud.lap.style.color=e.mode===`elim`?`var(--danger)`:``,this.hud.tc.className=`chip`,CT(`#hud`).hidden=!1,this.hud.msg.textContent=``,this.hud.near.replaceChildren(),CT(`#near`).hidden=e.mode!==`race`&&e.mode!==`online`,CT(`#tc`).hidden=e.mode===`free`,CT(`#tl`).hidden=!!t.test,CT(`#map`).hidden=!1;let n=CT(`#touch [data-k=rewind]`);n.hidden=!e.canRewind,this.rewindLeft=CT(`#rewinds`),this.hud.pos.className=e.mode===`race`||e.mode===`elim`||e.mode===`online`?``:`text`,this.hud.unit.textContent=this.d.settings.unit.toLowerCase(),CT(`#sky`).textContent=`${ET(t.time)}, ${t.weather===`RAIN`?`Rain`:`Clear`}`,this.hud.dist.textContent=``;let r=e.track,i=r.pts.map(e=>e[0]),a=r.pts.map(e=>e[1]),o=Math.min(...i),s=Math.min(...a),c=Math.max(...i)-o,l=Math.max(...a)-s,u=210/Math.max(c,l,Math.hypot(c,l)*.82);this.m=e=>[150+(e[0]-o-c/2)*u,150+(e[1]-s-l/2)*u];let d=this.base=document.createElement(`canvas`);d.width=d.height=300;let f=d.getContext(`2d`);f.lineJoin=`round`,f.beginPath(),r.pts.forEach((e,t)=>{let n=this.m(e);t?f.lineTo(...n):f.moveTo(...n)}),f.closePath(),f.strokeStyle=`rgba(18,18,20,.9)`,f.lineWidth=15,f.stroke(),f.strokeStyle=`#F4F1EA`,f.lineWidth=8,f.stroke();let p=this.m(r.pts[0]);f.fillStyle=`#F5F7FA`,f.fillRect(p[0]-3,p[1]-9,6,18)}wet(e,t){this.water=Math.max(e,(this.water||0)-t*.45);let n=Math.round(this.water*20)/20;n!==this.old.wet&&(this.old.wet=n,CT(`#drops`).style.opacity=n)}flash(){let e=CT(`#flash`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)}photo(e){let t=this.g,n=t=>e.dist=Math.max(3.4,Math.min(18,e.dist*t)),r=$(`div.pad`,{"aria-label":`Drag to move the camera`}),i=null,a=new Map;r.addEventListener(`pointerdown`,e=>{try{r.setPointerCapture(e.pointerId)}catch{}a.set(e.pointerId,[e.clientX,e.clientY]),i=null}),r.addEventListener(`pointermove`,t=>{let r=a.get(t.pointerId);if(r){if(a.set(t.pointerId,[t.clientX,t.clientY]),a.size>1){let[e,t]=[...a.values()],r=Math.hypot(e[0]-t[0],e[1]-t[1]);i&&n(i/r),i=r}else e.a+=(t.clientX-r[0])*.008,e.high=Math.max(.35,Math.min(9,e.high+(t.clientY-r[1])*.025))}});let o=e=>{a.delete(e.pointerId),i=null};r.addEventListener(`pointerup`,o),r.addEventListener(`pointercancel`,o),r.addEventListener(`wheel`,e=>n(e.deltaY>0?1.08:.93),{passive:!0});let s=$(`input`,{type:`range`,min:60,max:150,value:100,"aria-label":`Light`}),c=()=>s.style.setProperty(`--v`,(s.value-60)/90*100+`%`);c(),s.addEventListener(`input`,()=>{c(),t.photoLight(s.value/100)});let l=()=>{t.photoEnd(),this.pause()};this.screen(`photo`,l,r,$(`div.card.bar2`,{},$(`label`,{},`Light`,s),this.btn(`Zoom In`,()=>n(.85)),this.btn(`Zoom Out`,()=>n(1.18)),this.btn(`Save Picture`,()=>t.photoSave(),`main`),this.btn(`Done`,l)))}rush(e){(e=Math.round(e*20)/20)!==this.old.rush&&(this.old.rush=e,CT(`#speedlines`).style.opacity=e)}look(e,t){this.old[`.`+e]!==t&&(this.hud[e].className=this.old[`.`+e]=t)}text(e,t){this.old[e]!==t&&(this.old[e]=t,this.hud[e].textContent=t)}message(e,t=``,n=1100){let r=this.hud.msg;r.textContent=e,r.className=``,r.offsetWidth,r.className=`pop `+t,clearTimeout(this.mt),n&&(this.mt=setTimeout(()=>{r.textContent=``},n))}goal(e,t,n,r){let i=[2,1,0].find(n=>!r(t,e[n]));return i===void 0?`Gold Won`:`${[`Gold`,`Silver`,`Bronze`][i]} ${n(e[i])}`}moved(e){let t=this.hud.pos;t.className=e?`up`:`down`,clearTimeout(this.pt),this.pt=setTimeout(()=>{t.className=``},600)}frame(e,t,n){if((this.wait-=t)>0)return;this.wait=.03,this.n++;let r=e.me.car,i=this.d.settings.unit===`MPH`?2.23694:3.6;this.text(`speed`,String(Math.round(Math.abs(r.vf)*i))),this.text(`gear`,Math.abs(r.vf)<.15?`N`:r.vf<0?`R`:String(n));let a=Sw[n-1],o=Math.abs(r.vf)<.15?.08:.25+.75*Math.min(1,(Math.abs(r.vf)/r.spec.top-a)/(Sw[n]-a)),s=Math.round(Math.max(.08,o)*this.bars.length);if(s!==this.old.lit&&(this.bars.forEach((e,t)=>e.classList.toggle(`on`,t<s)),CT(`#tacho`).classList.toggle(`shift`,s>=17&&n<6),this.old.lit=s),(e.mode===`race`||e.mode===`online`)&&this.n%6==1){let t=Math.max(0,e.cfg.laps*e.track.N-r.prog)*e.track.ds;this.text(`dist`,e.me.finish?``:t>999?`${(t/1e3).toFixed(1)} km To Finish`:`${Math.round(t/10)*10} m To Finish`)}this.hud.nitro.style.transform=`scaleX(${r.nitro})`;let c=Math.max(0,e.t-(e.mode===`trial`?e.me.lapStart:0));if((e.mode===`race`||e.mode===`online`)&&(this.text(`pos`,`${e.pos}/${e.entries.length}`),this.text(`lap`,`Lap ${Math.min(e.me.laps+1,e.cfg.laps)}/${e.cfg.laps}`),this.text(`time`,TT(e.me.finish||e.t||.001)),this.text(`best`,e.me.best?`Best ${TT(e.me.best)}`:``)),e.canRewind&&this.old.rewinds!==e.rewinds&&(this.rewindLeft.textContent=this.old.rewinds=e.rewinds),e.mode===`elim`){let t=e.entries.filter(e=>!e.out).length,n=e.pos===t&&e.state===`run`;this.text(`pos`,`${Math.min(e.pos,t)}/${t}`),this.text(`lap`,n?`Last Place`:``),this.text(`time`,Math.max(0,e.clock).toFixed(1)),this.look(`tc`,`chip`+(n?` last`:``)),this.text(`best`,``)}if(e.mode===`trial`&&(this.text(`pos`,`Best ${TT(e.bestLap)}`),this.text(`lap`,e.lap.running?e.lap.valid?`Lap ${(e.lap.done||0)+1}/3`:`Lap Not Counted`:e.lap.done?``:`Get Up To Speed`),this.text(`time`,e.lap.running?TT(c||.001):`0:00.00`),this.text(`best`,this.goal(e.goals,e.bestLap,TT,(e,t)=>e>0&&e<=t))),e.mode===`drift`&&(this.text(`pos`,wT(e.drift.bank)),this.text(`lap`,e.drift.wait>0?`+${wT(e.drift.wait)}  ×${e.drift.mult}`:`Slide To Score`),this.text(`time`,e.clock.toFixed(1)),this.text(`best`,this.goal(e.goals,e.drift.bank,wT,(e,t)=>e>=t))),e.mode===`free`&&(this.text(`pos`,`Coins ${e.coins.size}/10`),this.text(`lap`,``)),e.wrong>2?this.wrong||(this.wrong=!0,this.message(`Wrong Way`,`bad`,0)):this.wrong&&(this.wrong=!1,this.hud.msg.textContent=``),(e.mode===`race`||e.mode===`online`)&&this.n%6==0){let t=e.order,n=t.indexOf(e.me),i=Math.max(0,Math.min(t.length-4,n-2));this.hud.near.replaceChildren(...t.slice(i,i+4).map((t,n)=>{let a=(t.car.prog-r.prog)*e.track.ds/Math.max(12,r.vf);return $(`div`+(t===e.me?`.me`:``),{},$(`span`,{},String(i+n+1)),$(`span`,{},t.name),$(`span`,{},t===e.me?``:(a>0?`-`:`+`)+Math.abs(a).toFixed(1)))}))}if(this.n%2)return;let l=this.map;l.clearRect(0,0,300,300),l.drawImage(this.base,0,0);for(let t of e.entries)if(t!==e.me&&!t.gone){let[e,n]=this.m([t.car.x,t.car.z]);l.beginPath(),l.arc(e,n,7,0,7),l.fillStyle=`#F5F7FA`,l.strokeStyle=`#121214`,l.lineWidth=2,l.fill(),l.stroke()}let[u,d]=this.m([r.x,r.z]);l.save(),l.translate(u,d),l.rotate(r.heading),l.beginPath(),l.moveTo(15,0),l.lineTo(-10,10),l.lineTo(-5,0),l.lineTo(-10,-10),l.closePath(),l.fillStyle=`#FFC81F`,l.strokeStyle=`#121214`,l.lineWidth=2,l.fill(),l.stroke(),l.restore()}hideHud(){this.wet(0,9),CT(`#hud`).hidden=!0,this.rush(0)}},sE=new Y(`#FFD24A`),cE=()=>Math.random()-.5,lE={throttle:0,brake:.3,steer:0,handbrake:!1,nitro:!1},uE=e=>document.querySelector(e),dE=uE(`#app`),fE=uE(`#load`),pE=Math.PI/180,mE=[`Press accelerate just before GO for a flying start.`,`Drifting fills your nitro fast.`,`Rubbing the wall slows you down. Brake before the corner.`,`Upgrades are your edge. Other drivers do not have yours.`,`Free Drive has 10 coins on every course.`,`Each beach has three courses, and each one can be driven in reverse.`,`On sand and water, the bends flow together. Look far ahead.`],hE=e=>dE.style.setProperty(`--poster`,`url(${e})`),gE=e=>new Promise(t=>setTimeout(t,e)),_E=(e,t=``)=>((fE.classList.contains(`done`)||e===10)&&(fE.querySelector(`small`).textContent=mE[Math.floor(Math.random()*mE.length)]),fE.classList.remove(`done`),fE.querySelector(`i`).style.width=e+`%`,fE.querySelector(`p`).textContent=`Loading ${t} ${e}%`,new Promise(e=>setTimeout(e,12))),vE=(e,t)=>{fE.classList.remove(`done`),fE.querySelector(`p`).textContent=e,fE.querySelector(`.bar`).hidden=!0;let n=fE.querySelector(`button`);n.hidden=!t,n.onclick=()=>location.reload()},yE={road:`STUDIO`,sand:`SUNSET`,water:`DAY`},bE=class e{constructor(t,n,r,i){this.g=t,this.car=n,this.id=r,this.water=Q[r].kind===`water`;let a=t.world;this.m=T5(r,{...i,shadow:rC[t.set.graphics].shadow>0,night:a.night,shiny:t.set.graphics===`HIGH`||t.set.graphics===`MEDIUM`&&!!i.me,hero:!!i.me&&t.set.graphics!==`LOW`}),a.root.add(this.m.root),this.o={x:n.x,z:n.z,h:n.heading},this.p=new K,this.h=n.heading,this.t=Math.random()*6,this.acc=0,this.vf=0,this.puff=0,this.own=i.me,this.turned=0,this.trails=[{},{},{}];let o=this.m;if(this.flames=[-1,1].map(t=>{let n=new bs(e.cone??=e.fire(),e.flame??=new ns({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0}));return n.position.set(t*.42,this.water?.15:o.wheelR+.02,-o.L-.02),n.visible=!1,o.root.add(n),n}),a.night&&i.me){let t=new bs(e.plane??=new hd(1,1).rotateX(-Math.PI/2),e.beam??=new ns({map:e.lamps(),transparent:!0,blending:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));t.scale.set(12,1,30),t.position.set(0,.1,o.L+15.2),o.root.add(t);let n=this.lamp=new pp(`#FFF0D0`,90,75,.5,.6,1.4);n.position.set(0,1.1,o.L),n.target.position.set(0,0,o.L+18),o.root.add(n,n.target)}}static fire(){let e=new dl(.1,.9,10,5,!0).rotateX(-Math.PI/2).translate(0,0,-.45),t=e.attributes.position,n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let r=Math.max(0,1+t.getZ(e)/.9);n.set([.55*r**4,.7*r**2.6,.95*r**1.7],e*3)}return e.setAttribute(`color`,new Ea(n,3))}static lamps(){let e=new Uint8Array(32768).fill(255);for(let t=0;t<128;t++)for(let n=0;n<64;n++){let r=(1-(t+.5)/128)*30,i=((n+.5)/64-.5)*12,a=.55+r*.13,o=[-.6,.6].reduce((e,t)=>e+Math.exp(-(((i-t*(1+r*.05))/a)**2)),0)*Math.min(1,r/6)*Math.exp(-r/18)*Math.min(1,(30-r)/8)*Math.min(1,(6-Math.abs(i))/2);e.set([255,238,205,Math.min(255,o*135)],(t*64+n)*4)}let t=new Ss(e,64,128);return t.colorSpace=_t,t.magFilter=t.minFilter=g,t.needsUpdate=!0,t}keep(){let e=this.car;this.o.x=e.x,this.o.z=e.z,this.o.h=e.heading}after(){this.acc+=((this.car.vf-this.vf)/av-this.acc)*.1,this.vf=this.car.vf}update(e,t,n,r){let i=this.car,a=this.o;this.loose=this.g.place.kind===`sand`||n.surf[i.idx]===1&&this.g.place.kind===`road`;let o=this.m,s=this.p;Math.hypot(i.x-a.x,i.z-a.z)>6&&this.keep();let c=i.heading-a.h;c=sv(c);let l=this.h=a.h+c*t;s.x=a.x+(i.x-a.x)*t,s.z=a.z+(i.z-a.z)*t,s.y=i.ground??wS(n,i.idx,s.x,s.z),this.t+=e;let u=n.dir[i.idx],d=((e,t)=>(e.pts[(t+1)%e.N][2]-e.pts[(t+e.N-1)%e.N][2])/(2*e.ds))(n,i.idx),f=Math.cos(l),p=Math.sin(l),m=i.ground===void 0?d*(u[0]*f+u[1]*p):0,h=i.ground===void 0?d*(-u[0]*p+u[1]*f):0;if(this.water){let t=(e,t)=>this.g.world.water(s.x+f*e-p*t,s.z+p*e+f*t).y,n=o.L*.8,[r,i,a,c]=[t(n,0),t(-n,0),t(0,.7),t(0,-.7)],l=e>0&&this.sat!==void 0?1-Math.exp(-e/.07):1;this.sat=(this.sat??0)+((r+i+a+c)/4-(this.sat??0))*l,this.pitch=(this.pitch??0)+((r-i)/(2*n)-(this.pitch??0))*l,this.roll=(this.roll??0)+((a-c)/1.4*.8-(this.roll??0))*l,s.y=this.sat,m=this.pitch,h=this.roll}this.slope=m;let g=Math.abs(i.vf),_=Math.min(1,g/i.spec.top),v=1-Math.exp(-e/.15),y=ov(i.steer*Math.min(g/6.5,i.spec.grip/Math.max(1,g))*i.vf/i.spec.grip,-1,1),b=this.water?-15:3;o.lean+=(-y*b*pE-o.lean)*v,o.dip+=(-ov(this.acc/8,-1,1)*2*pE-(this.water?_*5*pE:0)-o.dip)*v;let x=0;this.water?x=Math.sin(this.t*(9+_*9))*.03*_+_*.03:Q[this.id].kind===`sand`&&(x=Math.abs(Math.sin(this.t*11))*.035*_),s.y+=this.water?0:.02,o.root.position.set(s.x,s.y+x,s.z),o.root.rotation.set(-Math.atan(m),Math.PI/2-l,-Math.atan(h)),o.body.rotation.set(o.dip,0,o.lean),this.turned=(this.turned+i.vf*e/o.wheelR)%6.2832,o.roll(this.turned,-i.steer*28*pE),o.small(!this.own&&this.g.cam.position.distanceToSquared(s)>900);let S=r?.brake??0;o.brake(S>0);let C=this.g.session?.open,w=C?C.sea(s.x,s.z):-100,T=w>-.6;e>0&&o.soil(T?-e*.3:this.water||this.g.world.rain?-e*.06:this.loose&&g>4?e*(.012+.012*_):0);for(let e of this.flames)e.visible=!!i.boosting,e.scale.setScalar(.8+Math.random()*.4);this.puff-=e;let E=this.g.fx;if(!E||e<=0)return;let D=s.x-f*o.L*.75,O=s.z-p*o.L*.75,k=i.drift&&Math.abs(i.vs)>1.2,A=Math.abs(i.off)>n.width/2;if(this.puff<=0&&g>4){let e=this.g.cam&&this.g.cam.position.distanceTo(s)>70;this.puff=e?.2:this.water?.022:.035;let[t,n,r]=this.g.tones;if(this.water){for(let e=-1;e<2;e+=2)E.emit(D-p*e*.4,s.y+.15,O+f*e*.4,-f*g*.12-p*e*(1+_*2.5)+cE(),1.2+_*3.2,-p*g*.12+f*e*(1+_*2.5)+cE(),.55,.3,.9+_*.7,r,.6,8);if(g>7&&!e)for(let e=-1;e<2;e+=2)E.emit(s.x+f*o.L*.35-p*e*.45,s.y+.12,s.z+p*o.L*.35+f*e*.45,f*g*.45-p*e*(1.5+_*3.5)+cE(),.7+_*1.6+Math.max(0,-this.slope)*9,p*g*.45+f*e*(1.5+_*3.5)+cE(),.45,.3,.8+_*.7,r,.32,7);k&&E.emit(D,s.y+.3,O,cE()*4+p*i.vs*.4,4.5,cE()*4-f*i.vs*.4,.7,.5,1.9,r,.7,9)}else if(T)for(let e=-1;e<2;e+=2)for(let t of[o.axleBack,o.L*.62]){let n=s.x+f*t-p*e*o.track,i=s.z+p*t+f*e*o.track;E.emit(n,s.y+.25,i,f*g*.3-p*e*(1.5+_*4)+cE(),1.8+_*4+cE(),p*g*.3+f*e*(1.5+_*4)+cE(),.6,.25,.8+_*1.2,r,.6,9)}else if(this.loose||A)E.emit(D+cE()*1.4,s.y+.15,O+cE()*1.4,cE(),.8+_*1.4,cE(),k?1:.75,.5,k?2.6:1.7,n,k?.6:.32+_*.15);else if(k)for(let e=-1;e<2;e+=2)E.emit(D-p*e*o.track,s.y+.15,O+f*e*o.track,cE(),.7,cE(),.9,.4,1.8,t,.42);else this.g.world.rain&&g>12&&E.emit(D+cE(),s.y+.2,O+cE(),cE(),1.4,cE(),.45,.3,1.2,r,.3)}let j=this.water?g>5?.5:0:this.loose?T?0:k?.34:this.own&&g>1.5?.16:0:k||S>.8&&g>16&&this.car===this.g.session?.me.car?.5:0;if((j||this.laid)&&this.water){let e=.7+g*.11,t=s.x-f*o.L*.8,n=s.z-p*o.L*.8,r=(e,r,i,a,o,s)=>E.mark(this.trails[e],t-p*r,n+f*r,t-p*i,n+f*i,.03,j*s,1.5,[-p*a,f*a,-p*o,f*o]);r(0,.1,.65,e*.6,e,1.5),r(1,-.1,-.65,-e*.6,-e,1.5),this.g.cam.position.distanceToSquared(s)<14400&&r(2,-.6,.6,-.8,.8,1.4)}else if(j||this.laid)for(let e=-1;e<2;e+=2){let t=s.x+f*o.axleBack-p*e*o.track,n=s.z+p*o.axleBack+f*e*o.track;E.mark(this.trails[+(e>0)],t-p*.11,n+f*.11,t+p*.11,n-f*.11,s.y+.03,j,.7,null,w>-7?E.keep*.8:0)}this.laid=j}dispose(){this.m.dispose(),this.lamp?.dispose()}};new class{constructor(){this.tracks={},this.thumbs={},this.views=[],this.bank=0,this.last=performance.now(),this.turnNo=0,this.tones=[`#F2F4F7`,`#E3C791`,`#FFFFFF`].map(e=>new Y(e))}get set(){return this.save.data.settings}track(e,t,n=!1){return this.tracks[s7(e,t,n)]??=uv(t===`road`?E5[e].road:o7[e+t]??=function(e,t,n){let r=e.p,i=r.length,a=r.reduce((e,t)=>e+t[0],0)/i,o=r.reduce((e,t)=>e+t[1],0)/i,s=0,c=0,l=0;for(let e of r){let t=e[0]-a,n=e[1]-o;s+=t*t,c+=t*n,l+=n*n}let u=.5*Math.atan2(2*c,s-l),d=Math.cos(u),f=Math.sin(u),p=f>0?-1:1,m=r.map(e=>(e[0]-a)*d+(e[1]-o)*f),h=Math.min(...m),g=Math.max(...m),[_,v]=t===`sand`?[7.5,.7]:[12,0];return{...e,p:r.map((e,t)=>{let r=m[t],i=a7((Math.min(r-h,g-r)-60)/70)*a7((Math.abs(r-m[0])-72)/60),a=p*_*i*(Math.sin((r-m[0])/n*6.28318)+v);return[e[0]-f*a,e[1]+d*a,...e.slice(2)]})}}(E5[e][t],t,i7[e]),n)}posterOf(e,t,n=this.save.data.rides[t]){let r=this.save.data;return(e=>new URL(`p/${e}${innerHeight>innerWidth?`-tall`:``}.webp`,document.baseURI).href)(`${e}-${t}${n!==Tx[t]||r.paint[n]||r.wheels[n]?`-empty`:``}`)}trackLength(e,t){return this.track(e,t).length}async boot(){let e;try{e=localStorage}catch{e={getItem(){throw 0},setItem(){throw 0}}}this.save=function(e){let t={data:fw(),blocked:!1,broken:!1,write(){try{e.setItem(uw,JSON.stringify(t.data))}catch{t.blocked=!0}},wipe(){try{for(let t of Object.keys(e))t.startsWith(`sunline.`)&&e.removeItem(t)}catch{t.blocked=!0}t.data=fw(),t.write()},ghost(t,n,r){let i=`sunline.ghost${/-(sand|water)/.test(t)?3:2}.${t}.${n}`;try{if(r)e.setItem(i,JSON.stringify(r));else{let t=JSON.parse(e.getItem(i));return t?.length&&t.every(e=>e?.length===3&&e.every(Number.isFinite))?t:null}}catch{return null}}},n=null;try{n=e.getItem(uw),e.setItem(`sunline.test`,`1`),e.removeItem(`sunline.test`)}catch{t.blocked=!0}if(n)try{t.data=_w(JSON.parse(n))}catch{t.broken=!0;try{e.setItem(`sunline.broken`,n)}catch{}t.write()}return t}(e);let t=uE(`#view`),n=t.getContext(`webgl2`,{antialias:!0,powerPreference:`high-performance`,alpha:!1});if(!n)return vE(`This browser cannot show 3D games. Please update it or try Chrome.`);let r=this.r=new iv({canvas:t,context:n});x9({name:`DAY`,fine:!0,sunDir:new K(0,1,0),sun:[1,1,1],power:1,bounce:[0,0,0],glow:0,haze:0}),r.toneMapping=5,r.toneMappingExposure=1.08,r.shadowMap.type=1,r.debug.checkShaderErrors=!1,r.debug.checkShaderErrors=!1,this.sound=new Tw(()=>this.set);let i=()=>this.sound.start();for(let e of[`pointerdown`,`keydown`,`touchend`])addEventListener(e,i,!0);this.ui=new oE(this),this.input=function(e){let t=new Set,n=new Map,r=document.getElementById(`touch`),i=document.getElementById(`app`),a={},o=matchMedia(`(pointer: coarse)`).matches?`touch`:`keyboard`,s=0,c=!1,l=!1,u=0,d=()=>{r.hidden=o!==`touch`||!l,i.classList.toggle(`touching`,o===`touch`),i.classList.toggle(`racing`,l)},f=e=>{e!==o&&(o=e,d())},p=()=>{t.clear(),n.clear(),r.querySelectorAll(`.on`).forEach(e=>e.classList.remove(`on`))};addEventListener(`keydown`,n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let r=/^(text|search)$/.test(n.target.type||``);if(n.code===`Escape`){n.preventDefault(),f(`keyboard`),n.repeat||(l?e.tap(`pause`):e.back());return}if(l){let r=bw[n.code];if(!r)return;n.preventDefault(),f(`keyboard`),!n.repeat&&xw.includes(r)&&e.tap(r),t.add(n.code);return}let i={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[n.code];i&&!r&&(n.target.type===`range`&&i[0]||(n.preventDefault(),f(`keyboard`),e.move(...i)))}),addEventListener(`keyup`,e=>t.delete(e.code)),addEventListener(`blur`,()=>{p(),e.tap(`hidden`)}),document.addEventListener(`visibilitychange`,()=>{p(),document.hidden&&e.tap(`hidden`)}),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&f(`touch`)},!0),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`gamepaddisconnected`,()=>{o===`pad`&&e.tap(`hidden`)}),r.querySelectorAll(`button`).forEach(t=>{let i=t.dataset.k;t.addEventListener(`pointerdown`,r=>{r.preventDefault();try{t.setPointerCapture(r.pointerId)}catch{}t.classList.add(`on`),xw.includes(i)?e.tap(i):n.set(r.pointerId,i)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,e=>{r.querySelector(`[data-k="${n.get(e.pointerId)}"]`)?.classList.remove(`on`),n.delete(e.pointerId),t.classList.remove(`on`)});xw.includes(i)&&t.addEventListener(`click`,t=>{t.detail===0&&e.tap(i)})}),addEventListener(`pointermove`,e=>{if(!n.has(e.pointerId))return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest?.(`#touch button`),i=r.querySelector(`[data-k="${n.get(e.pointerId)}"]`);t&&t!==i&&t.parentElement===i.parentElement&&!xw.includes(t.dataset.k)&&(i.classList.remove(`on`),t.classList.add(`on`),n.set(e.pointerId,t.dataset.k))});let m=()=>{for(let e of navigator.getGamepads?.()??[])if(e?.mapping===`standard`)return e},h=e=>{for(let n of t)if(bw[n]===e)return 1;for(let t of n.values())if(t===e)return 1;return 0};return{get kind(){return o},get touch(){return o===`touch`},set playing(e){l=e,p(),d()},get playing(){return l},read(){let t=m(),r=e=>t?.buttons[e]?.value??0,i=e=>{let t=r(e)>.5,n=t&&!a[e];return a[e]=t,n},o=t?.axes[0]??0,d=t?.axes[1]??0,p=Math.abs(o)<.12?0:Math.sign(o)*(Math.abs(o)-.12)/.88;t&&(p||t.buttons.some(e=>e.pressed))&&f(`pad`);let g=i(0),_=i(1),v=i(3),y=i(5),b=i(9),x=(r(15)||o>.6?1:0)-(r(14)||o<-.6?1:0),S=(r(13)||d>.6?1:0)-(r(12)||d<-.6?1:0);if(l)b&&e.tap(`pause`),v&&e.tap(`rewind`),y&&e.tap(`camera`),r(1)?(s||=performance.now(),!c&&performance.now()-s>500&&(c=!0,e.tap(`reset`))):(s=0,c=!1);else if(t){g&&e.choose(),_&&e.back();let t=performance.now();x||S?t>u&&(e.move(x,x?0:S),u=t+220):u=0}let C=Math.max(h(`brake`),r(6)),w=[...n.values()].some(e=>e===`nitro`||e===`drift`);return{throttle:!C&&l&&(w||e.auto?.())?1:Math.max(h(`throttle`),r(7)),brake:C,steer:Math.max(-1,Math.min(1,h(`right`)-h(`left`)+p)),handbrake:!!(h(`drift`)||r(0)),nitro:!!(h(`nitro`)||r(2)),back:!!(h(`back`)||r(4))}},rumble(e){m()?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:160,strongMagnitude:e,weakMagnitude:e*.6}).catch(()=>{}),o===`touch`&&navigator.vibrate?.(Math.round(20+e*60))}}}({tap:e=>this.tap(e),move:(e,t)=>this.ui.move(e,t),choose:()=>this.ui.choose(),back:()=>this.ui.back(),auto:()=>this.set.autoGo&&this.session?.state!==`count`}),new ResizeObserver(()=>this.stale=!0).observe(dE),addEventListener(`resize`,()=>this.stale=!0),this.applySettings(!0),this.resize(),this.dragGarage(t),uE(`#skip`).addEventListener(`click`,()=>{this.intro>0&&(this.intro=.001)}),t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),vE(`Your phone paused the picture. Tap to go on.`,!0)}),t.addEventListener(`webglcontextrestored`,()=>location.reload());let a=new URLSearchParams(location.search).get(`room`);a?(history.replaceState(null,``,location.pathname),this.ui.invited(a)):this.ui.home(),this.done(),requestAnimationFrame(e=>this.frame(e)),this.save.broken?this.ui.toast(`Your saved game could not be read, so a new one was started.`):this.save.blocked&&this.ui.toast(`Progress cannot be saved in this browser.`)}done(){fE.classList.add(`done`),this.last=performance.now()}resize(){let e=dE.getBoundingClientRect(),t=this.W=Math.max(1,Math.round(e.width)),n=this.H=Math.max(1,Math.round(e.height));this.stale=this.still=!1,this.tall=n>t*1.1,dE.classList.toggle(`tall`,this.tall),dE.classList.toggle(`low`,this.set.graphics===`LOW`),dE.classList.toggle(`short`,Math.min(t,n)<520),dE.classList.toggle(`tiny`,n<370),this.r.setPixelRatio(Math.min(devicePixelRatio,rC[this.set.graphics].ratio,this.auto??9)),this.r.setSize(t,n,!1),this.composer?.setPixelRatio(this.r.getPixelRatio()),this.composer?.setSize(t,n),this.fx&&(this.fx.mat.uniforms.h.value=n*this.r.getPixelRatio())}shift(e,t){let n=1e3*this.W/this.H;this.cam.setViewOffset(n,1e3,e*n,t*1e3,n,1e3)}applySettings(e){let t=this.set.graphics;this.r.shadowMap.enabled=rC[t].shadow>0,dE.classList.toggle(`low`,t===`LOW`),dE.classList.toggle(`immersive`,!!this.set.immersive),this.sound.volumes(),this.chase&&this.session&&(this.chase.view=this.set.camera),this.session&&(this.session.cfg.helps={steer:this.set.steerHelp,brake:this.set.brakeHelp}),t!==this.quality&&(this.auto=void 0),!e&&t!==this.quality&&(this.resize(),this.dropGarage(),this.session?this.ui.toast(`Graphics change fully from the next race.`):this.showHome(!0)),this.quality=t}dropGarage(){this.garage?.dispose(),this.garage=null}homeCourse(){let e=this.net?.hostNote()?.opt,t=e7[e?.place]&&r7[e.kind]?e:this.save.data.setup;return{place:t.place,kind:t.kind,rev:!!t.rev,time:[`DAY`,`SUNSET`,`NIGHT`].includes(t.time)?t.time:`SUNSET`,weather:t.weather===`RAIN`&&!this.ui.alwaysClear?`RAIN`:`CLEAR`}}files(e,t,n){return Promise.all([m7(e),f9(t!==`NIGHT`&&n===`RAIN`?`RAIN`:t),m9(),lx(((e,t)=>[...yx.filter(n=>!(e===`miramar`&&/^(h_braz|h_vill|h_flor|h_tin|church|hut\d)$/.test(n))&&(t!==`LOW`||n!==`grass`)),...e===`miramar`?[`cruise`]:[],...e===`anjuna`||e===`vagator`?[`stall`,`tea`]:[]])(e,this.set.graphics),!0)])}sigOf(e){return[e.place,e.kind,!!e.rev,e.time,e.weather,this.set.graphics,!!e.open].join()}async course(e,t,n){let r=this.sigOf(e),i=rC[this.set.graphics],a=t=>n?0:_E(t,e7[e.place].name),o=()=>t!==this.turnNo;if(this.world&&this.sig===r)this.dropCourse(!0);else{if(await a(40),o())return!1;if(this.build?.sig!==r){this.dropCourse();let t=this.build,n=this.build={sig:r};t?.made.then(e=>e?.world.dispose(),()=>{}),n.made=this.make(e,n)}let t=await this.build.made;if(o()||!t)return!1;this.build=null,Object.assign(this,t),this.chase=new lw(this.world.far),this.cam=this.chase.cam}this.place=e,this.fx=new Ew(this.scene,i.smoke,this.H*this.r.getPixelRatio(),e.kind===`water`?this.world.swell:null,e.kind===`sand`),this.chase.sea=e.kind===`water`;let s=this.world.night?[.5,.45,.6]:[1,1,1];if([`#F2F4F7`,((e,t)=>t===`water`?`#EAF7FA`:aC[e].sand)(e.place,e.kind),`#FFFFFF`].forEach((e,t)=>this.tones[t].set(e).multiplyScalar(s[t])),e.kind===`water`?this.fx.mm.uniforms.c.value.set(this.world.night?`#9FB6D8`:`#F4FDFF`):e.kind===`sand`&&this.fx.mm.uniforms.c.value.set(this.world.night?`#0c0d10`:`#4A301B`),this.sig!==r){if(await a(85),await this.bloom(i.bloom,o),o())return!1;this.sig=r}return!0}async make(e,t){try{let[n,r]=await this.files(e.place,e.time,e.weather);if(this.build!==t)return null;let i=new yi,a=this.track(e.place,e.kind,e.rev),o=await lC(i,this.r,a,n,r,e.place,e.kind,{time:e.time,weather:e.weather,quality:this.set.graphics,open:!!e.open,stop:()=>this.build!==t});return o&&{scene:i,t:a,world:o}}catch(e){if(this.build!==t)return null;throw this.build=null,e}}async bloom(e,t){if(this.composer?.passes.forEach(e=>e.dispose()),this.composer?.dispose(),this.composer=null,!e)return;let[{EffectComposer:n},{RenderPass:r},{UnrealBloomPass:i},{OutputPass:a},{FullScreenQuad:o,Pass:s}]=await Promise.all([S8(()=>import(`./EffectComposer-B-hGOjk1.js`),__vite__mapDeps([0,1,2]),import.meta.url),S8(()=>import(`./RenderPass-BERaxqXA.js`),__vite__mapDeps([3,2]),import.meta.url),S8(()=>import(`./UnrealBloomPass-CNmVD6ZU.js`),__vite__mapDeps([4,2,1]),import.meta.url),S8(()=>import(`./OutputPass-D4ey_Y3a.js`),__vite__mapDeps([5,2]),import.meta.url),S8(()=>import(`./Pass-DSCynt13.js`).then(e=>e.r),[],import.meta.url)]);if(t())return;let c=this.composer=new n(this.r);c.renderTarget1.samples=c.renderTarget2.samples=4,c.addPass(new r(this.scene,this.cam));for(let e of[c.renderTarget1,c.renderTarget2])e.depthTexture=new ol(4,4,T);c.addPass(new(function(e,t){return class extends t{constructor(t,n){super(),this.cam=t,this.old=new sr,this.strength=n,this.q=new e(new Td({depthTest:!1,depthWrite:!1,uniforms:{c:{value:null},z:{value:null},P:{value:new sr},iP:{value:new sr},iVP:{value:new sr},old:{value:this.old},amt:{value:0},px:{value:new G}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D c,z;uniform mat4 P,iP,iVP,old;uniform float amt;uniform vec2 px;
vec3 at(vec2 q){vec4 p=iP*vec4(q*2.-1.,texture2D(z,q).r*2.-1.,1.);return p.xyz/p.w;}
void main(){float d=texture2D(z,u).r;vec3 col=texture2D(c,u).rgb;if(d<.99999){vec3 p=at(u);
vec3 n=normalize(cross(dFdx(p),dFdy(p)));float o=0.,g=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));float R=.55;
if(p.z>-90.){for(int i=0;i<14;i++){float a=(float(i)+g)*2.4,r=sqrt((float(i)+.5)/14.)*R/-p.z*P[1][1]*.5;r=min(r,.09);vec3 s=at(u+vec2(cos(a)*px.y/px.x,sin(a))*r)-p;float l=length(s);o+=max(0.,dot(s/max(l,.001),n)-.12)*(1.-smoothstep(R*.6,R*1.6,l));}col*=1.-min(.6,o/14.*1.5)*(1.-smoothstep(50.,90.,-p.z));}
vec4 w=iVP*vec4(u*2.-1.,d*2.-1.,1.);vec4 b=old*vec4(w.xyz/w.w,1.);vec2 v=(u-(b.xy/b.w*.5+.5))*amt;float keep=smoothstep(8.,13.,-p.z);v*=keep;float l=length(v);if(l>.0006){v*=min(1.,.028/l);vec3 s=col;float k=1.;for(int i=1;i<7;i++){vec2 q=u-v*(float(i)+g-.5)/6.;float dz=at(q).z;float ok=step(dz,-8.);s+=texture2D(c,q).rgb*ok;k+=ok;}col=s/k;}}
gl_FragColor=vec4(col,1.);}`}))}setSize(e,t){this.q.material.uniforms.px.value.set(e,t)}render(e,t,n){let r=this.q.material.uniforms,i=new sr().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);r.c.value=n.texture,r.z.value=n.depthTexture,r.P.value.copy(this.cam.projectionMatrix),r.iP.value.copy(this.cam.projectionMatrixInverse),r.iVP.value.copy(i).invert(),r.amt.value=this.seen?this.strength():0,e.setRenderTarget(this.renderToScreen?null:t),this.q.render(e),this.old.copy(i),this.seen=!0}dispose(){this.q.material.dispose(),this.q.dispose()}}}(o,s))(this.cam,()=>this.set.shake&&!this.paused&&!this.inGarage?.42:0)),c.addPass(new i(new G(this.W,this.H),.09,.3,2.6)),c.addPass(new a),c.setPixelRatio(this.r.getPixelRatio()),c.setSize(this.W,this.H)}async warm(e){let t=this.views.filter(e=>e!==this.me);this.views.forEach(e=>e.update(0,1,this.t)),this.cam.aspect=this.W/this.H,this.cam.updateProjectionMatrix(),this.chase.orbit(this.me.p,this.me.h+Math.PI,12,4),this.world.update(0,this.me.p,this.views,this.cam),this.cfg.mode===`elim`&&(t.forEach(e=>e.m.setOpacity(.35)),await(()=>{this.r.setRenderTarget(this.composer?.renderTarget1??null);let e=this.r.compileAsync(this.scene,this.cam);return this.r.setRenderTarget(null),e})(),t.forEach(e=>e.m.setOpacity(1))),await this.settle(this.scene,this.cam,e,{target:this.composer?.renderTarget1,slice:24})&&(this.settled=this.sig)}draw(){this.world.reflect(this.cam),this.composer?this.composer.render():this.r.render(this.scene,this.cam)}dropCourse(e){this.views.forEach(e=>e.dispose()),this.views=[],this.ghost?.dispose(),this.ghost=null,this.podium?.g.removeFromParent(),this.podium?.g.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),this.podium=null,this.demo=null,this.fx?.dispose(),this.fx=null,e||(this.world?.dispose(),this.world=this.sig=this.settled=null)}async studio(){return p9(this.r,await f9(`STUDIO`))}showHome(e){this.session=null,this.input.playing=!1,this.ui.hideHud(),this.sound.hush(),this.sound.drums=!1,this.inGarage=!1,this.stopLoading();let t=this.homeCourse(),n=++this.turnNo;this.world&&this.sig===this.sigOf(t)&&this.settled===this.sig?(!this.fx||this.podium||this.views.length>1?this.course(t,n,!0).then(e=>e&&this.showDemo()):this.showDemo(),uE(`#veil`).classList.remove(`on`)):(hE(this.demo?.look===this.lookOf(t.kind)&&this.place.place===t.place&&this.place.kind===t.kind?this.snap():this.posterOf(t.place,t.kind)),uE(`#veil`).classList.remove(`plain`),uE(`#veil`).classList.add(`on`),clearTimeout(this.vt),this.vt=setTimeout(async()=>{try{if(n!==this.turnNo)return;let e=y5([this.save.data.rides[t.kind]]);if(e.catch(()=>{}),!await this.course(t,n,!0)||(await e,n!==this.turnNo))return;this.showDemo(),this.demoCam(0),this.world.update(0,this.views[0].p,this.views,this.cam);let r=this.composer?.renderTarget1;if(!await this.settle(this.scene,this.cam,n,{target:r,inView:!0}))return;this.settled=this.sig,requestAnimationFrame(()=>requestAnimationFrame(()=>n===this.turnNo&&uE(`#veil`).classList.remove(`on`)));let i={target:r,after:r?null:()=>this.draw()};if(!await oT(this.r,this.scene,this.cam,()=>n===this.turnNo&&!this.inGarage,i))return;this.ahead(t,n)}catch(e){if(console.error(e),n!==this.turnNo)return;uE(`#veil`).classList.remove(`on`),this.ui.toast(`That beach did not load. Check your internet.`)}},e||!this.world?0:260))}async ahead(e,t){let n=this.save.data,r=t7.indexOf(e.place)+t7.length;if(await gE(300),t===this.turnNo){for(let t of Object.keys(r7))t!==e.kind&&(new Image().src=this.posterOf(e.place,t));for(let t of[1,-1])new Image().src=this.posterOf(t7[(r+t)%t7.length],e.kind);await y5(wx(e.kind)).catch(()=>{}),t===this.turnNo&&await this.warmGarage(e.kind,n.rides[e.kind],t).catch(()=>{})}}async warmGarage(e,t,n){let r=()=>n===this.turnNo&&!this.inGarage,i=yE[e],[a]=await Promise.all([f9(i),m9(),lx(rT[e],!0),y5([t])]);if(!r())return;let o=this.garage??=new iT(()=>this.save.data,rC[this.set.graphics].shadow>0);o.open(e,t),o.light(a,p9(this.r,a),i!==`DAY`),o.room(),o.here||o.place(o.ids.indexOf(t)),o.update(0,...this.garageView()),o.warm=await oT(this.r,o.scene,o.cam,r,{after:()=>this.draw()})}async settle(e,t,n,r){let i=this.settling,a=this.settling=(async()=>(await i?.catch(()=>{}),oT(this.r,e,t,()=>n===this.turnNo,r)))();try{return await a}finally{this.settling===a&&(this.settling=null)}}snap(){this.draw();let e=document.createElement(`canvas`);return e.width=this.W,e.height=this.H,e.getContext(`2d`).drawImage(this.r.domElement,0,0,this.W,this.H),e.toDataURL(`image/jpeg`,.8)}lookOf(e){let t=this.save.data,n=t.rides[e];return n+t.paint[n]+t.wheels[n]}stopLoading(){this.busy&&(this.turnNo++,this.busy=!1,this.done())}showDemo(){let e=this.save.data,t=e.rides[this.place.kind],n=this.lookOf(this.place.kind);if(this.demo?.look===n&&this.views.length===1)return;this.views.forEach(e=>e.dispose()),this.views=[];let r={spec:{top:24,accel:6,grip:13,brake:15,nitroTime:4},x:0,z:0,heading:0,vf:0,vs:0,steer:0,drift:!1,nitro:0,boosting:!1},[i,a,o,s]=this.posterSpot(this.place.kind),c=this.world;r.x=i,r.z=a,r.idx=s,this.place.kind!==`water`&&(r.ground=c.lie(i,a)),this.cfg=null,r.heading=o+Math.PI-.72,this.demo={look:n,car:r,t:0,a:o+Math.PI},this.views.push(new bE(this,r,t,{paint:vw(e,t),rim:yw(e,t),me:!0}))}posterSpot(e){let t=this.t,n=this.world,r=Math.atan2(n.sunDir.z,n.sunDir.x),i=-1e9,a=[t.pts[12][0],t.pts[12][1],r+.6,12];for(let o=10;o<t.N-10;o+=3){let[s,c]=t.pts[o],l=Math.atan2(n.sea(s,c+14)-n.sea(s,c-14),n.sea(s+14,c)-n.sea(s-14,c));if(e!==`water`){let e=0;for(;n.sea(s,c)<-7.5&&e++<120;)s+=Math.cos(l)*2,c+=Math.sin(l)*2;if(n.sea(s,c)<-10||n.sea(s,c)>-3||!n.free(s,c,4))continue}for(let t of[.5,-.5,.75,-.75,1,-1]){let l=r+t,u=-Math.abs(Math.abs(t)-.6);if(e!==`water`&&[2,4,6,8].some(e=>!n.free(s-Math.cos(l)*e,c-Math.sin(l)*e,1.5)))continue;for(let e of[60,140,300])n.sea(s+Math.cos(l)*e,c+Math.sin(l)*e)>4&&(u+=.5);let d=0;for(let e of n.shacks){let t=e[0]-s,n=e[1]-c,r=Math.hypot(t,n),i=(t*Math.cos(l)+n*Math.sin(l))/r;r<12?u-=2:r<150&&i>.55&&(d+=1-r/170)}(u+=Math.min(4,d))>i&&(i=u,a=[s,c,l,o])}}return a}demoCam(e){let t=this.demo,n=this.views[0];t.t+=e,this.cam.aspect=this.W/this.H,this.chase.orbit(n.p,t.a+Math.sin(t.t*.16)*.22,this.tall?this.ui.sheetOpen?10.5:7.8:this.ui.sheetOpen?8.2:6.4,1.35+Math.sin(t.t*.11)*.25,1.05,46);let r=dE.classList.contains(`short`);return this.tall?this.shift(this.ui.sheetOpen?0:-.03,this.ui.sheetOpen?.34:.17):this.ui.sheetOpen?this.shift(r?.2:.24,r?.1:.04):this.shift(r?.15:.06,r?.125:.08),this.cam.updateProjectionMatrix(),n.p}async showGarage(e,t){let n=rC[this.set.graphics].shadow>0,r=this.garage??=new iT(()=>this.save.data,n),i=++this.turnNo,a=()=>i===this.turnNo,o=yE[e],s=uE(`#veil`);this.r.shadowMap.enabled=n,this.inGarage=!0,r.open(e,t),y5(r.ids).catch(()=>{}),s.classList.add(`on`,`plain`);try{let[n]=await Promise.all([f9(o),m9(),lx(rT[e],!0),y5([t])]);if(!a()||(r.light(n,p9(this.r,n),o!==`DAY`),await gE(4),!a())||(r.room(),r.update(0,...this.garageView()),!r.warm&&!await this.settle(r.scene,r.cam,i)))return;r.warm=r.ready=!0,await r.fill(a)}catch(e){console.error(e),a()&&this.ui.toast(`The garage did not load. Check your internet.`)}}garageView(){return[this.W/this.H,...this.tall?[0,.2]:[this.W>700?.17:.15,0]]}closeGarage(){this.turnNo++,this.inGarage=!1,this.demo=null}dragGarage(e){let t=new Map,n=0;e.addEventListener(`pointerdown`,e=>{t.set(e.pointerId,[e.clientX,e.clientY])});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{t.delete(e.pointerId),n=0});addEventListener(`pointermove`,e=>{let r=t.get(e.pointerId);if(!r)return;let i=e.clientX-r[0];if(t.set(e.pointerId,[e.clientX,e.clientY]),!this.inGarage)return;let a=this.garage;if(t.size===2){let[e,r]=[...t.values()],i=Math.hypot(e[0]-r[0],e[1]-r[1]);n&&(a.dist=ov(a.dist*n/i,5,10)),n=i}else a.angle+=i*.008}),e.addEventListener(`wheel`,e=>{this.inGarage&&(this.garage.dist=ov(this.garage.dist+e.deltaY*.005,5,10))},{passive:!0})}async thumb(e){let t=this.save.data;if(!t.paint[e]&&!t.wheels[e])return this.thumbs[e]=new URL(`p/ride/${e}.webp`,document.baseURI).href;if(this.thumbs[e]||(await y5([e]),this.thumbs[e]))return this.thumbs[e];let n=new yi;n.background=new Y(`#33363D`),n.environment=await this.studio(),n.environmentIntensity=1.3;let r=T5(e,{shiny:!0,hero:!1,paint:vw(this.save.data,e),rim:yw(this.save.data,e),shadow:!1,under:!1}),i=new gp(`#fff`,2.4);i.position.set(3,6,4),n.add(r.root,i,new Ef(`#DCE4F5`,`#6B5A48`,1.4));let a=new dp(28,452/256,.1,50);a.position.set(5.2,2.6,6.2).multiplyScalar(e===`osprey`?1.25:1),a.lookAt(0,.65,0);let o=new ir(452,256,{samples:4}),s=new Uint8Array(462848);o.texture.colorSpace=_t,this.r.setRenderTarget(o),this.r.render(n,a),this.r.readRenderTargetPixels(o,0,0,452,256,s),this.r.setRenderTarget(null),o.dispose(),r.dispose();let c=document.createElement(`canvas`);c.width=452,c.height=256;let l=c.getContext(`2d`),u=l.createImageData(452,256);for(let e=0;e<256;e++)u.data.set(s.subarray((255-e)*452*4,(256-e)*452*4),e*452*4);for(let e=3;e<u.data.length;e+=4)u.data[e]=255;return l.putImageData(u,0,0),this.thumbs[e]=c.toDataURL(`image/jpeg`,.85)}async start(e){let t=++this.turnNo;hE(this.posterOf(e.place,e.kind,e.carId)),uE(`#veil`).classList.remove(`on`);let n=this.save.data,r=e.carId,i=this.lay=s7(e.place,e.kind,e.rev),a=this.key=`${i}.${Q[r].cls}`;this.inGarage=!1,this.ui.clear(),this.busy=!0,this.sound.start(),this.session=null,this.input.playing=!1,this.cfg=e;let o=e=>{console.error(e),t===this.turnNo&&(this.stopLoading(),this.hangUp(),this.ui.pop(`No Internet`,`That beach did not load. Check your internet.`,[[`OK`,()=>this.ui.home(),`main`]]))};try{if(!await this.course({...e,open:e.mode===`free`&&e.kind===`sand`},t))return}catch(e){return o(e)}let s=e.mode===`free`&&!e.test,c=this.coinKey=`${e.place}-${e.kind}`,l=s?(e=>Array.from({length:10},(t,n)=>{let r=Math.floor((n+.5)*e.N/10),i=(e.width/2-2)*(n%2?-1:1),a=e.pts[r],o=e.dir[r];return[a[0]-o[1]*i,a[2]+1,a[1]+o[0]*i]}))(this.track(e.place,e.kind)):null,u=n.best[a],d=new ow({...e,paint:vw(n,r),rim:yw(n,r),upgrades:n.upgrades[r],helps:{steer:this.set.steerHelp,brake:this.set.brakeHelp},coinSpots:l,coins:n.coins[c]||[],bestLap:e.mode===`trial`?u?.time:0,bestSplits:u?.splits},this.t,(...e)=>this.event(...e));e.mode===`free`&&(d.open=this.world.open);try{await y5(d.entries.map(e=>e.id))}catch(e){return o(e)}t===this.turnNo&&(this.session=d,this.views=d.entries.map(e=>{let t=new bE(this,e.car,e.id,{paint:e.paint,rim:e.rim||t5.STEEL,me:e.player});return t.e=e,e.view=t,t}),this.me=d.me.view,l&&this.fx.coins(l,d.coins),this.set.line&&this.fx.line(this.t,e.kind===`water`?this.world.water:null),this.chase.view=this.set.camera,e.mode===`trial`&&(d.goals=gC(i,Q[r].cls,r,this.t),this.ghostData=this.save.ghost(i,Q[r].cls),this.ghostData&&this.makeGhost(r)),e.mode===`drift`&&(d.goals=mC[e.kind]),await this.warm(t),t===this.turnNo&&(this.ui.setHud(d,e),this.bank=this.ft=this.fc=0,this.softer=null,this.capped=!1,this.paused=!1,this.result=null,this.intro=d.mode===`race`||d.mode===`elim`?4:0,this.introUi(),this.input.playing=!0,this.sound.drums=!0,this.sound.duck=1,this.sound.volumes(),this.busy=!1,this.done(),uE(`#view`).focus({preventScroll:!0}),d.mode===`free`||d.mode===`trial`?d.go():d.mode===`online`?(this.net.set({rd:e.n}),this.waited=0,this.ui.message(`Waiting For Friends`,`gold`,0)):this.intro||d.begin(),d.mode!==`race`&&d.mode!==`elim`&&this.ui.message(e7[e.place].name,`gold`,1800),!n.stats.finished&&!n.driven&&this.input.touch&&(n.driven=!0,this.ui.toast(`Hold ▲ to drive. Steer with ◀ ▶.`)),document.hidden&&this.pause()))}introUi(){uE(`#skip`).hidden=!this.intro,dE.classList.toggle(`introing`,!!this.intro)}makeGhost(e){this.ghost?.dispose(),this.ghost=T5(e,{paint:`#F5F7FA`,shadow:!1,under:!1}),this.ghost.setOpacity(.35),this.ghost.root.visible=!1,this.world.root.add(this.ghost.root)}leave(){this.keepStats(),this.session=null,this.paused=!1,this.result=null,this.input.playing=!1,this.ui.hideHud(),this.sound.hush()}keepStats(){let e=this.session,t=this.save.data.stats;e&&!e.kept&&(e.kept=!0,t.distance+=e.stats.distance,t.drift=Math.max(t.drift,e.stats.drift),t.speed=Math.max(t.speed,e.stats.speed),this.save.write())}async connect(e,t,n){let r=this.save.data;r.name=n,this.save.write(),this.net=await bT(e,t,this.card()),this.raceNo=this.net.hostNote()?.cfg?.n||0,t&&this.net.set({cfg:null,open:1}),this.net.changed=()=>this.netTick(),this.net.lost=e=>{this.net=null,(this.busy||this.session?.mode===`online`||this.result?.mode===`online`)&&(this.stopLoading(),this.leave()),this.ui.pop(`Room Closed`,e,[[`OK`,()=>this.ui.home(),`main`]])}}card(){let e=this.save.data,t=Object.fromEntries(Object.values(e.rides).map(t=>[t,vw(e,t)]));return{n:e.name,rides:{...e.rides},paint:t}}hangUp(){let e=this.net;this.net=null,e?.leave()}hostStart(e){let t=(this.raceNo||0)+1,n=this.net.list().slice(0,8).map(t=>({id:t.id,n:t.s.n,c:t.s.rides?.[e.kind],p:t.s.paint?.[t.s.rides?.[e.kind]]}));this.net.set({go:0,open:0,cfg:{n:t,...e,players:n}}),this.netTick()}netTick(){let e=this.net;if(!e)return;let t=e.hostNote(),n=this.session;if(clearTimeout(this.lostT),!t){this.lostT=setTimeout(()=>{this.net!==e||e.hostNote()||(e.leave(),e.lost(`The host left, so the room is closed.`))},2500);return}let r=t.cfg;if(Number.isInteger(r?.n)&&r.n>(this.raceNo||0)&&!this.busy){this.raceNo=r.n;let t=function(e,t){let n=_T(e);return!n||!Array.isArray(e.players)?null:(n.players=e.players.filter(e=>typeof e?.id==`string`).slice(0,8).map(e=>({id:e.id,name:fT(e.n),car:mT(e.c,n.kind)??Tx[n.kind],paint:hT(e.p)??e5.SNOW,me:e.id===t})),n.players.some(e=>e.me)?n:null)}(r,e.me);if(!t){this.ui.toast(`This race has started. You can join the next one.`);return}e.racing=!0,this.start({...t,mode:`online`,n:r.n,diff:`MEDIUM`,carId:t.players.find(e=>e.me).car})}else{if(n?.mode===`online`&&!this.busy&&!this.result){let r=e.list();for(let e of n.entries)if(e.remote){let t=r.find(t=>t.id===e.pid);t?(ST(e,t.s.rd>=this.cfg.n?t.s.car:null,this.t.N,this.cfg.laps),e.away=0):!e.gone&&(e.away=(e.away||0)+1)>20&&(e.gone=!0,this.ui.toast(`${e.name} Left`))}n.state===`ready`&&(e.host&&t.go!==this.cfg.n&&(this.waited>20||n.entries.every(e=>!e.remote||e.gone||r.find(t=>t.id===e.pid)?.s.rd===this.cfg.n))&&e.set({go:this.cfg.n}),e.hostNote()?.go===this.cfg.n&&n.begin())}this.ui.lobbyDraw?.()}}netSend(e){let t=this.net,n=this.session;t&&n?.mode===`online`&&(this.waited=(this.waited||0)+e,this.sendIn=(this.sendIn||0)-e,this.sendIn>0||(this.sendIn=.06,t.set({car:xT(n,this.seq=(this.seq||0)+1)}),this.netTick()))}quit(){if(this.cfg.mode===`online`){this.leave(),this.hangUp(),this.ui.home();return}let{test:e,event:t,kind:n}=this.cfg,r=this.cfg.carId;this.leave(),e?this.ui.garage(n,this.ui.gk.back,r):t?this.ui.career(t.chapter):this.ui.setup()}restart(){this.keepStats(),this.start(this.cfg)}weather(e){this.world.rain?(this.bolt=(this.bolt??4)-e)<=0&&(this.bolt=8+Math.random()*14,this.ui.flash(),this.sound.play(`thunder`)):!this.world.night&&(this.gull=(this.gull??3)-e)<=0&&(this.gull=6+Math.random()*12,this.sound.play(`gull`))}photoStart(){this.photo={a:this.me.h+Math.PI*.8,high:1.7,dist:7.5,fov:44,light:1},dE.classList.add(`photo`),this.ui.photo(this.photo)}photoLight(e){this.photo.light=e,this.r.toneMappingExposure=1.08*e}photoEnd(){this.photo&&(this.photo=null,this.r.toneMappingExposure=1.08,dE.classList.remove(`photo`),this.chase.cut(),this.still=!1)}photoSave(){this.draw();let e=uE(`#view`).toDataURL(`image/jpeg`,.94),t=`goa-sunshine-${Date.now()}.jpg`,n=atob(e.split(`,`)[1]),r=new File([Uint8Array.from(n,e=>e.charCodeAt(0))],t,{type:`image/jpeg`}),i=()=>{let n=document.createElement(`a`);n.href=e,n.download=t,n.click(),this.ui.toast(`Picture Saved`)};this.input.touch&&navigator.canShare?.({files:[r]})?navigator.share({files:[r]}).catch(e=>e.name!==`AbortError`&&i()):i()}pause(){!this.session||this.paused||this.result||this.busy||(this.paused=!0,this.input.playing=!1,this.sound.hush(),this.sound.duck=.5,this.sound.volumes(),this.ui.pause())}resume(e){e!==`now`&&this.session?.state===`run`&&this.session.mode!==`online`&&Math.abs(this.session.me.car.vf)>3&&(this.session.state=`resume`,this.session.count=1.5,this.event(`resume`,3)),this.photoEnd(),this.paused=!1,this.ui.clear(),this.input.playing=!0,this.sound.duck=1,this.sound.volumes(),this.last=performance.now(),uE(`#view`).focus({preventScroll:!0})}reset(){this.session?.reset()&&(this.chase.cut(),this.me.keep())}tap(e){if(e===`hidden`)this.input?.playing&&this.pause();else if(!(!this.session||this.paused||this.result)){if(e===`pause`)return this.pause();if(e===`camera`&&(this.set.camera=this.chase.next(),this.save.write()),e===`reset`&&this.reset(),e===`rewind`&&this.session.canRewind){if(this.session.rewind()){this.chase.cut();for(let e of this.views)e.m.setOpacity(e.e.out?.35:1);let e=this.session.rewinds;this.ui.toast(e?`${e} rewind${e>1?`s`:``} left`:`That was your last rewind`)}else this.session.rewinds?this.session.state===`run`&&this.ui.toast(`Drive a little first, then you can rewind`):this.ui.toast(`No rewinds left`)}}}event(e,t,n,r,i){let a=this.ui,o=this.session,s=this.sound;if(o){if(e===`count`)s.play(`count`),a.message(String(t),`gold`,950);else if(e===`go`)o.mode!==`free`&&o.mode!==`trial`&&(s.play(`go`),a.message(`Go!`,`good`,900));else if(e===`perfect`)setTimeout(()=>a.message(`Perfect Start`,`gold`,1e3),500);else if(e===`resume`)s.play(`count`),a.message(String(t),``,480);else if(e===`message`)t===`Final Lap`&&s.play(`last`),a.message(t,n,1800);else if(e===`position`)a.moved(t<n),o.t>6&&o.t-(this.passAt||0)>1&&s.play(t<n?`up`:`down`),this.passAt=o.t;else if(e===`beep`)s.play(`beep`);else if(e===`crash`){if(s.play(this.cfg.kind===`water`?`splash`:`crash`,t),t>4){this.chase.bump(t);let e=this.me.p,n=this.cfg.kind===`water`?this.tones[2]:sE;for(let t=0;t<12;t++)this.fx.emit(e.x+(Math.random()-.5)*2,e.y+.6,e.z+(Math.random()-.5)*2,(Math.random()-.5)*9,2+Math.random()*4,(Math.random()-.5)*9,.4,.14,.06,n,1,12);this.set.vibrate&&this.input.rumble(Math.min(1,t/14))}}else if(e===`lap`){if(o.mode!==`trial`)(o.me.laps<o.cfg.laps-1||o.mode!==`race`&&o.mode!==`online`)&&(s.play(`lap`),a.toast(`Lap ${n}: ${TT(t)}`));else if(a.message(TT(t),r?`gold`:``,2e3),!r)s.play(`lap`);else{s.play(`win`);let e=this.save.data;e.best[this.key]={time:t,splits:[...o.bestSplits]},this.ghostData=i,this.save.ghost(this.lay,Q[this.cfg.carId].cls,i),this.makeGhost(this.cfg.carId),this.save.write()}}else if(e===`split`)a.toast((t<=0?`▲ -`:`▼ +`)+Math.abs(t).toFixed(2));else if(e===`bank`)a.toast(`+${t.toLocaleString(`en-US`)} Points`);else if(e===`coin`){s.play(`coin`),this.fx.coin[t].visible=!1;let e=this.save.data;(e.coins[this.coinKey]??=[]).push(t),e.credits+=500,a.toast(`+500 Cr`),this.save.write()}else if(e===`out`)a.toast(t===o.me?`You Are Out`:`${t.name} Is Out`),t!==o.me&&t.view.m.setOpacity(.35);else if(e===`finish`){let e=t===1;if(a.message(o.mode===`drift`?`Time!`:e?`You Win!`:o.mode===`elim`?`Out!`:`Finish!`,e?`gold`:``,1900),e){s.play(`win`);let e=this.me.p;this.fx.confetti(e.x+Math.cos(o.me.car.heading)*9,e.y,e.z+Math.sin(o.me.car.heading)*9)}}else e===`done`&&this.finish()}}finishTrial(){this.session.state=`done`,this.finish()}finish(){let e=this.session,t=this.cfg,n=this.save.data,r=Q[t.carId].cls,i={mode:e.mode,kind:t.kind,cls:r,diff:t.diff,laps:t.laps,layout:this.lay,event:t.event};e.mode===`race`||e.mode===`elim`||e.mode===`online`?(i.table=e.table().sort((e,t)=>e.place-t.place),i.place=e.mode===`elim`?e.me.place:i.table.find(e=>e.me).place):e.mode===`trial`?(i.time=e.me.best,i.times=gC(this.lay,r,t.carId,this.t),i.medal=_C(`trial`,i.time,i.times)):(i.score=Math.round(e.drift.bank),i.medal=_C(`drift`,i.score,i.goals=mC[t.kind]),n.stats.driftScore=Math.max(n.stats.driftScore,i.score)),i.won=function(e,t){let n={credits:0,stars:0,opened:0,prize:null,prizeCredits:0,champion:!1},r=wC[t.cls];if(t.mode===`race`||t.mode===`elim`)n.credits=ew(t.cls,t.diff,t.laps,t.mode,t.place);else if(t.mode===`trial`||t.mode===`drift`){if(t.medal){let i=`${t.mode}.${t.layout}.${t.cls}`,a=e.medals[i]||9;n.credits=EC(r[t.medal-1]*(t.medal<a?1:.25)),e.medals[i]=Math.min(a,t.medal)}}else t.mode===`online`&&(n.credits=1e3);if(e.credits+=n.credits,t.event){let r=t.place||t.medal||9,i=t.event;if(n.stars=r<=3?4-r:0,e.stars[i.id]=Math.max(e.stars[i.id]||0,n.stars),i.final&&n.stars&&!e.finals.includes(i.id)){e.finals.push(i.id);let t=bC[i.chapter-1].prize;e.owned.includes(t)?(n.prizeCredits=Q[t].price/2,e.credits+=n.prizeCredits):e.owned.push(t),n.prize=t,i.chapter<3?(e.chapters=Math.max(e.chapters,i.chapter+1),n.opened=i.chapter+1):n.champion=!0}}return n}(n,i),n.stats.finished++,i.place===1&&n.stats.won++,this.keepStats(),this.save.write(),this.result=i,this.input.playing=!1,this.ui.hideHud(),this.sound.hush(),this.sound.drums=!1,i.place&&this.makePodium(i.table),e.mode===`online`&&(this.net&&(this.net.racing=!1),this.net?.host&&this.net.set({open:1}),this.ui.clear(),this.paused=!1),this.ui.results(i),this.slowGame&&!i.won?.prize&&this.askSlow()}makePodium(e){let t=e.slice(0,3),n=this.t,r=n.pts[7],i=n.dir[7],a=Math.atan2(i[1],i[0]),o=new ui;o.position.set(r[0],r[2],r[1]),o.rotation.y=Math.PI/2-a+Math.PI;for(let e of this.views)e.m.root.visible=!1;for(let e of this.fx.lines??[])e.visible=!1;[[0,1.5,`#FFD24A`],[-4.6,1,`#C9D1DC`],[4.6,.6,`#D08A4E`]].forEach(([e,n,r],i)=>{let a=new bs(new ll(4.2,n,5.6),new ef({color:r,roughness:.5}));a.position.set(e,n/2,0),a.castShadow=a.receiveShadow=!0,o.add(a);let s=t[i]?.e;if(!s)return;let c=T5(s.id,{paint:s.paint,rim:s.rim||t5.STEEL});c.root.position.set(e,n+.02,0),c.root.rotation.y=.35,o.add(c.root),this.views.push({m:{root:c.root},dispose:()=>c.dispose(),still:!0})}),this.world.root.add(o),this.podium={g:o,at:new K(r[0],r[2]+.6,r[1]),h:a,t:0,next:0}}frame(e){requestAnimationFrame(e=>this.frame(e));let t=(e-this.last)/1e3,n=ov(t,0,.1);this.last=e;let r=this.ctl=this.input.read(),i=this.session,a=this.ui;if(this.busy||this.settling||!this.inGarage&&(!this.sig||this.settled!==this.sig))return;if(this.stale&&this.resize(),this.inGarage){if(!this.garage.ready)return;uE(`#veil`).classList.toggle(`on`,!this.garage.here),this.garage.update(n,...this.garageView()),this.r.render(this.garage.scene,this.garage.cam);return}if(!this.world||!this.fx||!fE.classList.contains(`done`))return;this.cam.aspect=this.W/this.H;let o=this.views[0]?.p??this.cam.position,s=i?.mode===`online`;if(s&&!this.result&&this.netSend(n),i&&!this.result){if(!this.paused||s){this.intro>0&&(this.intro-=n,this.intro<=0&&(this.intro=0,this.introUi(),this.chase.cut(),i.begin()));let c=this.bank+(s?t:n);for(this.bank=Math.min(c,5*av),s&&(i.state===`run`||i.state===`after`)&&(i.t+=c-this.bank);this.bank>=.016666665666666667&&!this.result;){this.bank-=av;for(let e of this.views)e.keep();if(this.intro||i.step(this.paused?lE:r),this.result)return;for(let e of this.views)e.after(),e.e.jump&&(e.e.jump=!1,e.keep())}if(this.result||!this.session)return;let l=ov(this.bank/av,0,1);for(let e of this.views)e.m.root.visible=!e.e.gone,e.update(n,l,this.t,e.e.input);let u=this.me,d=i.me.car,f=ov(Math.abs(d.vf)/d.spec.top,0,1);if(o=u.p,this.intro){let e=1-this.intro/4,t=this.views[Math.max(0,this.views.length-4)].p;this.chase.orbit(e<.55?t:u.p,i.me.car.heading+Math.PI*(.85-e*.9),15-e*7,6-e*3.6)}else this.chase.update(n,u.p,u.h,d,u.slope,r.back,this.set.shake,i.me.id,this.input.touch);for(let e of this.views)e!==u&&e.p.distanceTo(this.cam.position)<5&&(e.m.root.visible=!1);if(this.fx.lines){let e=this.set.line&&!this.intro&&i.mode!==`drift`;for(let t of this.fx.lines)t.visible=e;e&&this.fx.guide(d)}if(this.fx.coin)for(let t=0;t<this.fx.coin.length;t++)this.fx.coin[t].rotation.y=e/1e3*Math.PI+t;if(this.ghost&&this.ghostData&&i.lap.running){let e=(i.t-i.me.lapStart)*10-1,t=Math.floor(e),n=this.ghostData[Math.max(0,t)],r=this.ghostData[Math.max(0,t+1)],a=this.ghost.root;if(a.visible=!!r,r){let i=ov(e-t,0,1),o=n[0]+(r[0]-n[0])*i,s=n[1]+(r[1]-n[1])*i;this.gc??={idx:0,prog:0},this.gc.x=o,this.gc.z=s,t<2&&(this.gc.idx=0),dv(this.gc,this.t),a.position.set(o,this.chase.sea?this.world.water(o,s).y:wS(this.t,this.gc.idx,o,s),s);let c=r[2]-n[2];a.rotation.y=Math.PI/2-n[2]-c*i}}else this.ghost&&(this.ghost.root.visible=!1);a.rush(d.boosting?.5:f>.85?(f-.85)*1.6:0),d.boosting&&!this.wasBoost&&this.sound.play(`nitro`),d.nitro>=1&&this.wasNitro<1&&i.t>3&&this.sound.play(`full`),this.wasNitro=d.nitro,this.wasBoost=d.boosting,((this.soundIn-=n)<=0||!this.soundIn)&&(this.soundIn=.05,this.engines(i,r,f)),a.frame(i,n,ww(f));let p=i.open&&i.open.sea(u.p.x,u.p.z)>-.6&&f>.08;a.wet(p?1:this.world.rain?.6:0,n),this.fps(t)}else o=this.me.p}else if(this.podium){let e=this.podium;e.t+=n,o=e.at,e.t>e.next&&e.t<6&&(e.next=e.t+1.3,this.fx.confetti(e.at.x,e.at.y+2,e.at.z)),this.chase.orbit(e.at,e.h+Math.PI+.25*Math.sin(e.t*.3)+.15,21,4.6,1,46),this.tall?this.shift(0,.3):this.shift(-.29,0)}else if(i){this.chase.orbit(this.me.p,this.me.h+Math.PI*.75+e/9e3,9,2.6);for(let e of this.views)e.update?.(0,1,this.t);o=this.me.p}else this.demo&&(this.views[0].update(0,1,this.t),o=this.demoCam(n));i&&!this.podium&&(this.tall?this.shift(0,this.result?.2:.07):this.cam.view&&this.cam.clearViewOffset()),this.cam.updateProjectionMatrix(),!this.paused&&this.world&&this.weather(n),this.photo&&i&&this.chase.orbit(this.me.p,this.photo.a,this.photo.dist,this.photo.high,.6,this.photo.fov),(!this.still||!this.paused||this.photo||s||!i||this.result)&&(this.still=this.paused,this.fx.update(this.paused?0:n),this.world.update(this.paused?0:n,o,this.views,this.cam),this.draw())}engines(e,t,n){let r=this.me,i=e.me.car,a=(e,t=0,n=0)=>({cls:Q[e.id].cls,ratio:Math.abs(e.car.vf)/e.car.spec.top,throttle:e.input?.throttle??0,dist:t,pan:n}),o=this.views.filter(e=>e!==r&&!e.e.gone).map(e=>({v:e,dist:e.p.distanceTo(r.p)})).sort((e,t)=>e.dist-t.dist).slice(0,3);this.sound.drive([e.state===`count`?{...a(e.me),ratio:t.throttle*.14,throttle:t.throttle}:a(e.me),...o.map(({v:e,dist:t})=>a(e.e,t,((e.p.x-r.p.x)*-Math.sin(r.h)+(e.p.z-r.p.z)*Math.cos(r.h))/Math.max(4,t)))],{slide:i.drift?ov(Math.abs(Math.atan2(i.vs,Math.max(1,Math.abs(i.vf))))*2.2,0,1):0,speed:n,rain:this.world.rain,nitro:i.boosting,water:this.cfg.kind===`water`,loose:r.loose||Math.abs(i.off)>this.t.width/2,near:Math.max(0,Math.min(1,1+(this.world.seaAt(r.p.x,r.p.z)+5)/55)),turbo:t.throttle>.5?Math.min(1,n*1.2+(i.boosting?.3:0)):0}),this.wasThrottle>.8&&t.throttle<.1&&n>.45&&this.cfg.kind!==`water`&&(this.sound.play(`blow`),n>.62&&this.sound.play(`crackle`)),this.wasThrottle=t.throttle}fps(e){if(e>.5||(this.ft=(this.ft||0)+e,this.fc=(this.fc||0)+1,this.ft<1.5))return;let t=this.fc/this.ft,n=Math.min(devicePixelRatio,rC[this.set.graphics].ratio),r=Math.min(n,Math.max(.75,n*.55)),i=this.r.getPixelRatio(),a=this.softer;this.ft=this.fc=0,this.softer=null;let o=i;a&&t<a.f*1.08?(this.capped=!0,o=a.from):t<50?(this.good=0,i>r+.01&&!this.capped?(this.softer={f:t,from:i},o=Math.max(r,i*(t<32?.75:.87)),i<n-.01&&(this.top=o)):t<26&&!this.asked&&this.set.graphics!==`LOW`&&(this.asked=this.slowGame=!0)):t>56&&i<Math.min(n,this.top??n)-.01&&(this.good=(this.good||0)+1)>=6&&(this.good=0,o=Math.min(n,i*1.12)),o!==i&&this.sharp(o)}sharp(e){this.auto=e,this.r.setPixelRatio(e),this.r.setSize(this.W,this.H,!1),this.composer?.setPixelRatio(e)}askSlow(){this.slowGame=!1,this.ui.pop(`Slow Game`,`The game ran slowly on this device. Use lower graphics from now on?`,[[`Keep`,()=>this.resize()],[`Lower`,()=>{this.set.graphics=this.set.graphics===`HIGH`?`MEDIUM`:`LOW`,this.save.write(),this.applySettings(!0),this.resize(),this.dropGarage()},`main`]])}}().boot().catch(e=>{console.error(e),vE(`Something did not load. Check your internet and try again.`,!0)});export{e as _,E as a,mp as c,Td as d,xp as f,ir as g,K as h,no as i,Ed as l,G as m,Y as n,bs as o,Sd as p,J as r,ns as s,_o as t,bt as u,t as v,n as y};
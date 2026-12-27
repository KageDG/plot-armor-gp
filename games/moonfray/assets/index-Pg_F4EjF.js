(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var pi=`attached`,su=1e3,mp=1001,th=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,et=37812,tt=37813,nt=37814,rt=37815,it=37816,at=37817,ot=37818,st=37819,ct=37820,lt=37821,ut=36492,dt=36494,ft=36495,pt=36283,mt=36284,ht=36285,gt=36286,_t=2300,en=2301,tn=2302,P=2303,nn=2400,rn=2401,an=2402,F=3200,on=`srgb`,sn=`srgb-linear`,I=`linear`,cn=`srgb`,ln=7680,un=35044,dn=35048,fn=2e3;function pn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var mn={};function hn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=gn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=gn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _n(...e){let t=e.join(` `);t in mn||(mn[t]=!0,L(...e))}var er={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rr=Math.PI/180,ir=180/Math.PI;function ar(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nr[e&255]+nr[e>>8&255]+nr[e>>16&255]+nr[e>>24&255]+`-`+nr[t&255]+nr[t>>8&255]+`-`+nr[t>>16&15|64]+nr[t>>24&255]+`-`+nr[n&63|128]+nr[n>>8&255]+`-`+nr[n>>16&255]+nr[n>>24&255]+nr[r&255]+nr[r>>8&255]+nr[r>>16&255]+nr[r>>24&255]).toLowerCase()}function or(e,t,n){return Math.max(t,Math.min(n,e))}function sr(e,t,n){return(1-n)*e+n*t}function cr(e){return 2**Math.floor(Math.log2(e))}function lr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(or(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ur=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(or(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this.z=or(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this.z=or(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dr.copy(this).projectOnVector(e),this.sub(dr)}reflect(e){return this.sub(dr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(or(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dr=new B,fr=new ur,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _n(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pr.makeScale(e,t)),this}rotate(e){return _n(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pr.makeRotation(-e)),this}translate(e,t){return _n(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pr=new V,mr=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hr=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gr=function(){let e={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_r(e.r),e.g=_r(e.g),e.b=_r(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ei(e.r),e.g=ei(e.g),e.b=ei(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?I:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[sn]:{primaries:t,whitePoint:r,transfer:I,toXYZ:mr,fromXYZ:hr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:mr,fromXYZ:hr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),e}();function _r(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ei(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ti,ni=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ti===void 0&&(ti=pn(`canvas`)),ti.width=e.width,ti.height=e.height;let t=ti.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_r(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_r(t[e]/255)*255):t[e]=_r(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ri=0,ii=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ai(r[t].image)):e.push(ai(r[t]))}else e=ai(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ai(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ni.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var oi=0,si=new B,ci=class e extends tr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=mp,i=mp,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=ar(),this.name=``,this.source=new ii(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(si).x}get height(){return this.source.getSize(si).y}get depth(){return this.source.getSize(si).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case su:e.x-=Math.floor(e.x);break;case mp:e.x=e.x<0?0:1;break;case th:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case su:e.y-=Math.floor(e.y);break;case mp:e.y=e.y<0?0:1;break;case th:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null,ci.DEFAULT_MAPPING=300,ci.DEFAULT_ANISOTROPY=1;var li=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=or(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this.z=or(this.z,e.z,t.z),this.w=or(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this.z=or(this.z,e,t),this.w=or(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ui=class extends tr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new li(0,0,e,t),this.scissorTest=!1,this.viewport=new li(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ci({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ii(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},di=class extends ui{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fi=class extends ci{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=mp,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ci{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=mp,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hi.setFromMatrixColumn(e,0).length(),i=1/hi.setFromMatrixColumn(e,1).length(),a=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_i,e,ea)}lookAt(e,t,n){let r=this.elements;return ra.subVectors(e,t),ra.lengthSq()===0&&(ra.z=1),ra.normalize(),ta.crossVectors(n,ra),ta.lengthSq()===0&&(Math.abs(n.z)===1?ra.x+=1e-4:ra.z+=1e-4,ra.normalize(),ta.crossVectors(n,ra)),ta.normalize(),na.crossVectors(ra,ta),r[0]=ta.x,r[4]=na.x,r[8]=ra.x,r[1]=ta.y,r[5]=na.y,r[9]=ra.y,r[2]=ta.z,r[6]=na.z,r[10]=ra.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hi.set(r[0],r[1],r[2]).length(),o=hi.set(r[4],r[5],r[6]).length(),s=hi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gi.copy(this);let c=1/a,l=1/o,u=1/s;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=l,gi.elements[5]*=l,gi.elements[6]*=l,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hi=new B,gi=new mi,_i=new B(0,0,0),ea=new B(1,1,1),ta=new B,na=new B,ra=new B,ia=new mi,aa=new ur,oa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(or(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-or(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(or(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-or(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(or(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-or(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ia.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ia,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return aa.setFromEuler(this),this.setFromQuaternion(aa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oa.DEFAULT_ORDER=`XYZ`;var sa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ca=0,la=new B,ua=new ur,da=new mi,fa=new B,pa=new B,ma=new B,ha=new ur,ga=new B(1,0,0),_a=new B(0,1,0),eo=new B(0,0,1),to={type:`added`},no={type:`removed`},ro={type:`childadded`,child:null},io={type:`childremoved`,child:null},ao=!0,oo=!0,so=class e extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=ar(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new oa,r=new ur,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mi},normalMatrix:{value:new V}}),this.matrix=new mi,this.matrixWorld=new mi,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(ga,e)}rotateY(e){return this.rotateOnAxis(_a,e)}rotateZ(e){return this.rotateOnAxis(eo,e)}translateOnAxis(e,t){return la.copy(e).applyQuaternion(this.quaternion),this.position.add(la.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ga,e)}translateY(e){return this.translateOnAxis(_a,e)}translateZ(e){return this.translateOnAxis(eo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(da.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?da.lookAt(pa,fa,this.up):da.lookAt(fa,pa,this.up),this.quaternion.setFromRotationMatrix(da),r&&(da.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(da),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(no),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),da.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),da.multiply(e.parent.matrixWorld)),e.applyMatrix4(da),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,ma),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,ha,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _n(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_n(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ao=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _n(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_n(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oo=e}};so.DEFAULT_UP=new B(0,1,0);var co=class extends so{constructor(){super(),this.isGroup=!0,this.type=`Group`}},lo={type:`move`},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new co,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new co,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new co,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new co;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},po={h:0,s:0,l:0},mo={h:0,s:0,l:0};function ho(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gr.workingColorSpace){return this.r=e,this.g=t,this.b=n,gr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gr.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=or(t,0,1),n=or(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ho(i,r,e+1/3),this.g=ho(i,r,e),this.b=ho(i,r,e-1/3)}return gr.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=fo[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return gr.workingToColorSpace(go.copy(this),e),Math.round(or(go.r*255,0,255))*65536+Math.round(or(go.g*255,0,255))*256+Math.round(or(go.b*255,0,255))}getHexString(e=on){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gr.workingColorSpace){gr.workingToColorSpace(go.copy(this),t);let n=go.r,r=go.g,i=go.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gr.workingColorSpace){return gr.workingToColorSpace(go.copy(this),t),e.r=go.r,e.g=go.g,e.b=go.b,e}getStyle(e=on){gr.workingToColorSpace(go.copy(this),e);let t=go.r,n=go.g,r=go.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(po),this.setHSL(po.h+e,po.s+t,po.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(po),e.getHSL(mo),po.s===0&&(po.h=mo.h),mo.s===0&&(mo.h=po.h);let n=sr(po.h,mo.h,t),r=sr(po.s,mo.s,t),i=sr(po.l,mo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},go=new H;H.NAMES=fo;var _o=class extends so{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oa,this.environmentIntensity=1,this.environmentRotation=new oa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new B,ts=new B,ns=new B,rs=new B,is=new B,as=new B,os=new B,ss=new B,cs=new B,ls=new B,us=new li,ds=new li,fs=new li,ps=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),es.subVectors(e,t),r.cross(es);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){es.subVectors(r,t),ts.subVectors(n,t),ns.subVectors(e,t);let a=es.dot(es),o=es.dot(ts),s=es.dot(ns),c=ts.dot(ts),l=ts.dot(ns),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rs)!==null&&rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rs.x),s.addScaledVector(a,rs.y),s.addScaledVector(o,rs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return us.setScalar(0),ds.setScalar(0),fs.setScalar(0),us.fromBufferAttribute(e,t),ds.fromBufferAttribute(e,n),fs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(us,i.x),a.addScaledVector(ds,i.y),a.addScaledVector(fs,i.z),a}static isFrontFacing(e,t,n,r){return es.subVectors(n,t),ts.subVectors(e,t),es.cross(ts).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),es.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;is.subVectors(r,n),as.subVectors(i,n),ss.subVectors(e,n);let s=is.dot(ss),c=as.dot(ss);if(s<=0&&c<=0)return t.copy(n);cs.subVectors(e,r);let l=is.dot(cs),u=as.dot(cs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(is,a);ls.subVectors(e,i);let f=is.dot(ls),p=as.dot(ls);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(as,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return os.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(os,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(is,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ms=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gs):gs.fromBufferAttribute(r,t),gs.applyMatrix4(e.matrixWorld),this.expandByPoint(gs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gs),gs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oc),sc.subVectors(this.max,oc),ec.subVectors(e.a,oc),tc.subVectors(e.b,oc),nc.subVectors(e.c,oc),!dc(uc,ec,tc,nc,sc)))return!1;rc.subVectors(tc,ec),ic.subVectors(nc,tc),ac.subVectors(ec,nc);let t=[0,-rc.z,rc.y,0,-ic.z,ic.y,0,-ac.z,ac.y,rc.z,0,-rc.x,ic.z,0,-ic.x,ac.z,0,-ac.x,-rc.y,rc.x,0,-ic.y,ic.x,0,-ac.y,ac.x,0];return dc(t,ec,tc,nc,sc)?(cc.crossVectors(rc,ic),t=[cc.x,cc.y,cc.z],dc(t,ec,tc,nc,sc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new B,new B,new B,new B,new B,new B,new B,new B],gs=new B,_s=new ms,ec=new B,tc=new B,nc=new B,rc=new B,ic=new B,ac=new B,oc=new B,sc=new B,cc=new B,lc=new B,uc=[1,0,0,0,1,0,0,0,1];function dc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lc.fromArray(e,a);let o=i.x*Math.abs(lc.x)+i.y*Math.abs(lc.y)+i.z*Math.abs(lc.z),s=t.dot(lc),c=n.dot(lc),l=r.dot(lc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fc=new B,pc=new z,mc=0,hc=class extends tr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=un,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:lr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix4(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyNormalMatrix(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.transformDirection(e),this.setXYZ(t,fc.x,fc.y,fc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=lr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=lr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},gc=class extends hc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_c=class extends hc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},el=class extends hc{constructor(e,t,n){super(new Float32Array(e),t,n)}},tl=new ms,nl=new B,rl=new B,il=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?tl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);let t=nl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(nl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(rl)),this.expandByPoint(nl.copy(e.center).sub(rl)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},al=0,ol=new mi,sl=new so,cl=new B,ll=new ms,ul=new ms,dl=new B,fl=new B,pl=new B,ml=class e extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=ar(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_c:gc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ol.makeRotationFromQuaternion(e),this.applyMatrix4(ol),this}rotateX(e){return ol.makeRotationX(e),this.applyMatrix4(ol),this}rotateY(e){return ol.makeRotationY(e),this.applyMatrix4(ol),this}rotateZ(e){return ol.makeRotationZ(e),this.applyMatrix4(ol),this}translate(e,t,n){return ol.makeTranslation(e,t,n),this.applyMatrix4(ol),this}scale(e,t,n){return ol.makeScale(e,t,n),this.applyMatrix4(ol),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cl).negate(),this.translate(cl.x,cl.y,cl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new el(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ll.setFromBufferAttribute(n),this.morphTargetsRelative?(fl.addVectors(this.boundingBox.min,ll.min),pl.addVectors(this.boundingBox.max,ll.max),this.boundingBox.expandByPoint(fl),this.boundingBox.expandByPoint(pl)):(this.boundingBox.expandByPoint(ll.min),this.boundingBox.expandByPoint(ll.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new il);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ll.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ul.setFromBufferAttribute(n),this.morphTargetsRelative?(fl.addVectors(ll.min,ul.min),pl.addVectors(ll.max,ul.max),ll.expandByPoint(fl),ll.expandByPoint(pl)):(ll.expandByPoint(ul.min),ll.expandByPoint(ul.max))}ll.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dl.fromBufferAttribute(a,t),o&&(cl.fromBufferAttribute(e,t),dl.add(cl)),r=Math.max(r,n.distanceToSquared(dl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dl.fromBufferAttribute(e,t),dl.normalize(),e.setXYZ(t,dl.x,dl.y,dl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hc(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},hl=new B,gl=new B,_l=new V,eu=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hl.subVectors(n,t).cross(gl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(hl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_l.getNormalMatrix(e),r=this.coplanarPoint(hl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tu=0,nu=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=ar(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ln,this.stencilZFail=ln,this.stencilZPass=ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new eu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ru=new B,iu=new B,au=new B,ou=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ru)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ru.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ru.copy(this.origin).addScaledVector(this.direction,t),ru.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){iu.copy(e).add(t).multiplyScalar(.5),au.copy(t).sub(e).normalize(),ou.copy(this.origin).sub(iu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(au),o=ou.dot(this.direction),s=-ou.dot(au),c=ou.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(iu).addScaledVector(au,d),f}intersectSphere(e,t){if(e.radius<0)return null;ru.subVectors(e.center,this.origin);let n=ru.dot(this.direction),r=ru.dot(ru)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ru)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cu=class extends nu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lu=new mi,uu=new t,du=new il,fu=new B,pu=new B,mu=new B,hu=new B,gu=new B,_u=new B,ed=new B,td=new z,nd=new z,rd=new z,id=new li,ad=new li,od=new B,sd=new B,cd=class extends so{constructor(e=new ml,t=new cu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ad.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(id.fromBufferAttribute(a[e],t),o?ad.addScaledVector(id,r):ad.addScaledVector(id.sub(n),r))}n.add(ad)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(i),uu.copy(e.ray).recast(e.near),du.containsPoint(uu.origin)===!1&&(uu.intersectSphere(du,fu)===null||uu.origin.distanceToSquared(fu)>(e.far-e.near)**2)||(lu.copy(i).invert(),uu.copy(e.ray).applyMatrix4(lu),(n.boundingBox===null||uu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,uu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ld(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ld(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ld(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ld(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ld(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pu),e.getVertexAttribute(`position`,c,mu),e.getVertexAttribute(`position`,l,hu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;sd.copy(s),sd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(sd);return c<n.near||c>n.far?null:{distance:c,point:sd.clone(),object:e}}(e,t,n,r,pu,mu,hu,od);if(u){let t=new B;ps.getBarycoord(od,pu,mu,hu,t),i&&(e.getVertexAttribute(`uv`,s,td),e.getVertexAttribute(`uv`,c,nd),e.getVertexAttribute(`uv`,l,rd),u.uv=new z().addScaledVector(td,t.x).addScaledVector(nd,t.y).addScaledVector(rd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,td),e.getVertexAttribute(`uv1`,c,nd),e.getVertexAttribute(`uv1`,l,rd),u.uv1=new z().addScaledVector(td,t.x).addScaledVector(nd,t.y).addScaledVector(rd,t.z)),o&&(e.getVertexAttribute(`normal`,s,gu),e.getVertexAttribute(`normal`,c,_u),e.getVertexAttribute(`normal`,l,ed),u.normal=new B().addScaledVector(gu,t.x).addScaledVector(_u,t.y).addScaledVector(ed,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ps.getNormal(pu,mu,hu,n.normal),u.face=n,u.barycoord=t}return u}var ud=new li,dd=new li,fd=new li,pd=new li,md=new li,hd=new B,gd=new il,_d=new mi,ef=new t,tf=class extends cd{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=pi,this.bindMatrix=new mi,this.bindMatrixInverse=new mi,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ms),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hd),this.boundingBox.expandByPoint(hd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new il),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hd),this.boundingSphere.expandByPoint(hd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gd.copy(this.boundingSphere),gd.applyMatrix4(r),e.ray.intersectsSphere(gd)!==!1&&(_d.copy(r).invert(),ef.copy(e.ray).applyMatrix4(_d),this.boundingBox===null||ef.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ef))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(md.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,md),n.x=md.x,n.y=md.y,n.z=md.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new li,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;dd.fromBufferAttribute(r.attributes.skinIndex,e),fd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ud.copy(t),t.set(0,0,0,0)):(ud.set(t.x,t.y,t.z,1),t.set(0,0,0)),ud.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=fd.getComponent(e);if(r!==0){let i=dd.getComponent(e);pd.copy(ud).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(pd,r)}}return t.isVector4&&(t.w=ud.w),t.applyMatrix4(this.bindMatrixInverse)}},nf=class extends so{constructor(){super(),this.isBone=!0,this.type=`Bone`}},rf=class extends ci{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new mi,of=new mi,sf=class e{constructor(e=[],t=[]){this.uuid=ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new mi)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new mi;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:of;af.multiplyMatrices(i,t[r]),af.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rf(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new nf),this.bones.push(i),this.boneInverses.push(new mi().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},cf=class extends hc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lf=new mi,uf=new mi,df=[],ff=new ms,pf=new mi,mf=new cd,hf=new il,gf=class extends cd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lf),ff.copy(e.boundingBox).applyMatrix4(lf),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new il),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lf),hf.copy(e.boundingSphere).applyMatrix4(lf),this.boundingSphere.union(hf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mf.geometry=this.geometry,mf.material=this.material,mf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hf.copy(this.boundingSphere),hf.applyMatrix4(n),e.ray.intersectsSphere(hf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lf),uf.multiplyMatrices(n,lf),mf.matrixWorld=uf,mf.raycast(e,df);for(let e=0,n=df.length;e<n;e++){let n=df[e];n.instanceId=i,n.object=this,t.push(n)}df.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rf(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_f=new il,ep=new z(.5,.5),tp=new B,np=class{constructor(e=new eu,t=new eu,n=new eu,r=new eu,i=new eu,a=new eu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_f.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_f.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_f)}intersectsSprite(e){return _f.center.set(0,0,0),_f.radius=.7071067811865476+ep.distanceTo(e.center),_f.applyMatrix4(e.matrixWorld),this.intersectsSphere(_f)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tp.x=r.normal.x>0?e.max.x:e.min.x,tp.y=r.normal.y>0?e.max.y:e.min.y,tp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rp=new mi,ip=class e{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new np),n[e].setFromProjectionMatrix(rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new np),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ap=class extends ci{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},op=class extends ci{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sp=class extends ci{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ii(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cp=class extends sp{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lp=class extends ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},up=class e extends ml{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new el(c,3)),this.setAttribute(`normal`,new el(l,3)),this.setAttribute(`uv`,new el(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dp=class e extends ml{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new el(u,3)),this.setAttribute(`normal`,new el(d,3)),this.setAttribute(`uv`,new el(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fp=class e extends ml{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new el(p,3)),this.setAttribute(`normal`,new el(m,3)),this.setAttribute(`uv`,new el(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function pp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hp(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=pp(e[n]);for(let e in r)t[e]=r[e]}return t}function hp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gr.workingColorSpace}var _p={clone:pp,merge:n},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nm=class extends nu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new li().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rm=class extends nm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},im=class extends nu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},am=class extends nu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function om(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lm=class extends cm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nn,endingEnd:nn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rn:i=e,o=2*t-n;break;case an:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rn:a=e,s=2*n-t;break;case an:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},um=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fm=class extends cm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hm(n,t,g,y,r);i[p]=pm(x,o,_,b,m)}return i}};function pm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=om(t,this.TimeBufferType),this.values=om(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:om(e.times,Array),values:om(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sm(e.settings)&&(n.settings={inTangents:om(e.settings.inTangents,Array),outTangents:om(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _t:t=this.InterpolantFactoryMethodDiscrete;break;case en:t=this.InterpolantFactoryMethodLinear;break;case tn:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _t;case this.InterpolantFactoryMethodLinear:return en;case this.InterpolantFactoryMethodSmooth:return tn;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sm(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sm(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _m(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gm.prototype.ValueTypeName=``,gm.prototype.TimeBufferType=Float32Array,gm.prototype.ValueBufferType=Float32Array,gm.prototype.DefaultInterpolation=en;var r=class extends gm{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=_t,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};nh.prototype.ValueTypeName=`color`;var rh=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};rh.prototype.ValueTypeName=`number`;var ih=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ur.slerpFlat(i,0,a,c-o,a,c,s);return i}},ah=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}};ah.prototype.ValueTypeName=`quaternion`,ah.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends gm{constructor(e,t,n){super(e,t,n)}};oh.prototype.ValueTypeName=`string`,oh.prototype.ValueBufferType=Array,oh.prototype.DefaultInterpolation=_t,oh.prototype.InterpolantFactoryMethodLinear=void 0,oh.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};sh.prototype.ValueTypeName=`vector`;var ch=new B,lh=new ur,uh=new B,dh=class extends so{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mi,this.projectionMatrix=new mi,this.projectionMatrixInverse=new mi,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ch,lh,uh),uh.x===1&&uh.y===1&&uh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ch,lh,uh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ch,lh,uh),uh.x===1&&uh.y===1&&uh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ch,lh,uh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fh=new B,ph=new z,mh=new z,hh=class extends dh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fh.x,fh.y).multiplyScalar(-e/fh.z),fh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fh.x,fh.y).multiplyScalar(-e/fh.z)}getViewSize(e,t){return this.getViewBounds(e,ph,mh),t.subVectors(mh,ph)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gh=class extends dh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends ml{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},eg=-90,tg=1,ng=class extends so{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hh(eg,tg,e,t);r.layers=this.layers,this.add(r);let i=new hh(eg,tg,e,t);i.layers=this.layers,this.add(i);let a=new hh(eg,tg,e,t);a.layers=this.layers,this.add(a);let o=new hh(eg,tg,e,t);o.layers=this.layers,this.add(o);let s=new hh(eg,tg,e,t);s.layers=this.layers,this.add(s);let c=new hh(eg,tg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rg=class extends hh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ig=RegExp(`[\\[\\]\\.:\\/]`,`g`),ag=`[^\\[\\]\\.:\\/]`,og=`((?:WC+[\\/:])*)`.replace(`WC`,ag),sg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ag),cg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ag),lg=RegExp(`^`+og+`([^\\[\\]:\\/]+)?`+sg+cg+`$`),ug=[`material`,`materials`,`bones`,`map`],dg=[`__proto__`,`constructor`,`prototype`],fg=class{constructor(e,t,n){let r=n||pg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ig,``)}static parseTrackName(e){let t=lg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ug.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(dg.includes(r)||dg.includes(n.objectIndex)||dg.includes(i)||dg.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function mg(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ut:case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}pg.Composite=fg,pg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pg.prototype.GetterByBindingType=[pg.prototype._getValue_direct,pg.prototype._getValue_array,pg.prototype._getValue_arrayElement,pg.prototype._getValue_toArray],pg.prototype.SetterByBindingTypeAndVersioning=[[pg.prototype._setValue_direct,pg.prototype._setValue_direct_setNeedsUpdate,pg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pg.prototype._setValue_array,pg.prototype._setValue_array_setNeedsUpdate,pg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pg.prototype._setValue_arrayElement,pg.prototype._setValue_arrayElement_setNeedsUpdate,pg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pg.prototype._setValue_fromArray,pg.prototype._setValue_fromArray_setNeedsUpdate,pg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_g=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ap(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new up(5,5,5),i=new nm({name:`CubemapFromEquirect`,uniforms:pp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new cd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ng(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},e_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ng(1,10,null),this._boxMesh=new cd(new up(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=i_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function t_(e,t,n){return new _g(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:sn,depthBuffer:n})}function n_(e,t,n){return new nm({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function r_(e){return n_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function i_(e){return n_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a_=256,o_=256,s_=512,c_=class{constructor(e){this._cubeMapGenerator=new e_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cr(6/i),16),a_),o=Math.min(2*a,o_),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=t_(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cr(n),o_),s_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=t_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},l_={basic:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:n([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:n([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:n([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:n([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:n([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:n([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:n([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:n([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:n([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:n([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};l_.physical={uniforms:n([l_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var u_={r:0,b:0,g:0},d_=new mi,f_=new V;f_.set(-1,0,0,0,1,0,0,0,1);function p_(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new c_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(u_,gp(e)),n.buffers.color.setClear(u_.r,u_.g,u_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new cd(new up(1,1,1),new nm({name:`BackgroundCubeMaterial`,uniforms:pp(l_.backgroundCube.uniforms),vertexShader:l_.backgroundCube.vertexShader,fragmentShader:l_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f_),l.material.toneMapped=gr.getTransfer(i.colorSpace)!==cn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new cd(new fp(2,2),new nm({name:`BackgroundMaterial`,uniforms:pp(l_.background.uniforms),vertexShader:l_.background.vertexShader,fragmentShader:l_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gr.getTransfer(i.colorSpace)!==cn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function m_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function h_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function g_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function __(e){let t=this,n=null,r=0,i=!1,a=!1,o=new eu,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var e1=256,t1=3,n1=20,r1=256,i1=16,a1=3,o1=new B,s1=new H,c1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new e_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=o1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(s1));let h=new ng(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e1,cr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?e1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=t_(e,!1,!1),n=Math.log2(e)-t1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=t_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r1}u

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
	`),this._integrationMaterial=n_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i1}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/i1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-a1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(r1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n1}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function l1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new c1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new c1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _g(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function u1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_n(`WebGLRenderer: `+e+` extension not supported.`),t}}}function d1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_c:gc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function f1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function p1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function m1(e,t,n){let r=new WeakMap,i=new li;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new fi(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function h1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var g1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _1(e,t,n,r,i,a){let o=new di(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ml;u.setAttribute(`position`,new el([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new el([0,2,0,0,2,0],2));let d=new rm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cd(u,d),p=new gh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new di(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new di(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sp(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=g1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var e0=new ci,t0=new sp(1,1),n0=new cp(1),r0=new fi,i0=new e,a0=new ap,o0=[],s0=[],c0=new Float32Array(16),l0=new Float32Array(9),u0=new Float32Array(4);function d0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=o0[i];if(a===void 0&&(a=new Float32Array(i),o0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function f0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function p0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function m0(e,t){let n=s0[t];n===void 0&&(n=new Int32Array(t),s0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function h0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f0(n,t))return;e.uniform2fv(this.addr,t),p0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(f0(n,t))return;e.uniform3fv(this.addr,t),p0(n,t)}}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f0(n,t))return;e.uniform4fv(this.addr,t),p0(n,t)}}function tv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),p0(n,t)}else{if(f0(n,r))return;u0.set(r),e.uniformMatrix2fv(this.addr,!1,u0),p0(n,r)}}function nv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),p0(n,t)}else{if(f0(n,r))return;l0.set(r),e.uniformMatrix3fv(this.addr,!1,l0),p0(n,r)}}function rv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),p0(n,t)}else{if(f0(n,r))return;c0.set(r),e.uniformMatrix4fv(this.addr,!1,c0),p0(n,r)}}function iv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function av(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f0(n,t))return;e.uniform2iv(this.addr,t),p0(n,t)}}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f0(n,t))return;e.uniform3iv(this.addr,t),p0(n,t)}}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f0(n,t))return;e.uniform4iv(this.addr,t),p0(n,t)}}function cv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f0(n,t))return;e.uniform2uiv(this.addr,t),p0(n,t)}}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f0(n,t))return;e.uniform3uiv(this.addr,t),p0(n,t)}}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f0(n,t))return;e.uniform4uiv(this.addr,t),p0(n,t)}}function fv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?fv(t0):e0,n.setTexture2D(t||a,i)}function mv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||i0,i)}function hv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?fv(n0):a0,n.setTextureCube(t||a,i)}function gv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||r0,i)}function _v(e,t){e.uniform1fv(this.addr,t)}function ey(e,t){let n=d0(t,this.size,2);e.uniform2fv(this.addr,n)}function ty(e,t){let n=d0(t,this.size,3);e.uniform3fv(this.addr,n)}function ny(e,t){let n=d0(t,this.size,4);e.uniform4fv(this.addr,n)}function ry(e,t){let n=d0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function iy(e,t){let n=d0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ay(e,t){let n=d0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function oy(e,t){e.uniform1iv(this.addr,t)}function sy(e,t){e.uniform2iv(this.addr,t)}function cy(e,t){e.uniform3iv(this.addr,t)}function ly(e,t){e.uniform4iv(this.addr,t)}function uy(e,t){e.uniform1uiv(this.addr,t)}function dy(e,t){e.uniform2uiv(this.addr,t)}function fy(e,t){e.uniform3uiv(this.addr,t)}function py(e,t){e.uniform4uiv(this.addr,t)}function my(e,t,n){let r=this.cache,i=t.length,a=m0(n,i),o;f0(r,a)||(e.uniform1iv(this.addr,a),p0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fv(t0):e0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hy(e,t,n){let r=this.cache,i=t.length,a=m0(n,i);f0(r,a)||(e.uniform1iv(this.addr,a),p0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||i0,a[e])}function gy(e,t,n){let r=this.cache,i=t.length,a=m0(n,i),o;f0(r,a)||(e.uniform1iv(this.addr,a),p0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?fv(n0):a0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _y(e,t,n){let r=this.cache,i=t.length,a=m0(n,i);f0(r,a)||(e.uniform1iv(this.addr,a),p0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||r0,a[e])}var e2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return h0;case 35664:return g0;case 35665:return _0;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return rv;case 5124:case 35670:return iv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return sv;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return gv}}(t.type)}},t2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return _v;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return ry;case 35675:return iy;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return sy;case 35668:case 35672:return cy;case 35669:case 35673:return ly;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return _y}}(t.type)}},n2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r2=/(\w+)(\])?(\[|\.)?/g;function i2(e,t){e.seq.push(t),e.map[t.id]=t}function a2(e,t,n){let r=e.name,i=r.length;for(r2.lastIndex=0;;){let a=r2.exec(r),o=r2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i2(n,l===void 0?new e2(s,e,t):new t2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n2(s),i2(n,e)),n=e}}}var o2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c2=37297,l2=0,u2=new V;function d2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p2=new B;function m2(e){return e!==``}function h2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _2=/^[ \t]*#include +<([\w\d./]+)>/gm;function e4(e){return e.replace(_2,t4)}function t4(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return e4(n)}var n4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r4(e){return e.replace(n4,i4)}function i4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function a4(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var o4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},s4={302:`ENVMAP_MODE_REFRACTION`},c4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function l4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return o4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:s4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:c4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m2).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m2).join(`
`)).length>0&&(g+=`
`)):(h=[a4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m2).join(`
`),g=[a4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f2[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=function(e){gr._getMatrix(u2,gr.workingColorSpace,e);let t=`mat3( ${u2.elements.map(e=>e.toFixed(4))} )`;switch(gr.getTransfer(e)){case I:return[t,`LinearTransferOETF`];case cn:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gr.getLuminanceCoefficients(p2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p2.x.toFixed(4)}, ${p2.y.toFixed(4)}, ${p2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m2).join(`
`)),o=e4(o),o=h2(o,n),o=g2(o,n),s=e4(s),s=h2(s,n),s=g2(s,n),o=r4(o),s=r4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s2(i,i.VERTEX_SHADER,v),x=s2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d2(i,b,`vertex`),n=d2(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o2(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var u4=0,d4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new f4(e),t.set(e,n)),n}},f4=class{constructor(e){this.id=u4++,this.code=e,this.usedTimes=0}};function p4(e,t,n,r,i,a){let o=new sa,s=new d4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=l_[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,et=i.iridescence>0,tt=i.sheen>0,nt=i.transmission>0,rt=pe&&!!i.anisotropyMap,it=me&&!!i.clearcoatMap,at=me&&!!i.clearcoatNormalMap,ot=me&&!!i.clearcoatRoughnessMap,st=he&&!!i.diffuseRoughnessMap,ct=et&&!!i.iridescenceMap,lt=et&&!!i.iridescenceThicknessMap,ut=tt&&!!i.sheenColorMap,dt=tt&&!!i.sheenRoughnessMap,ft=!!i.specularMap,pt=!!i.specularColorMap,mt=!!i.specularIntensityMap,ht=nt&&!!i.transmissionMap,gt=nt&&!!i.thicknessMap,_t=!!i.gradientMap,en=!!i.alphaMap,tn=i.alphaTest>0,P=!!i.alphaHash,nn=!!i.extensions,rn=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(rn=e.toneMapping);let an=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?an.length-1:null,envMapSize:N?an[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:rt,clearcoat:me,clearcoatMap:it,clearcoatNormalMap:at,clearcoatRoughnessMap:ot,diffuseRoughness:he,diffuseRoughnessMap:st,dispersion:ge,retroreflection:_e,iridescence:et,iridescenceMap:ct,iridescenceThicknessMap:lt,sheen:tt,sheenColorMap:ut,sheenRoughnessMap:dt,specularMap:ft,specularColorMap:pt,specularIntensityMap:mt,transmission:nt,transmissionMap:ht,thicknessMap:gt,gradientMap:_t,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:en,alphaTest:tn,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:rt&&p(i.anisotropyMap.channel),clearcoatMapUv:it&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:at&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(i.sheenRoughnessMap.channel),specularMapUv:ft&&p(i.specularMap.channel),specularColorMapUv:pt&&p(i.specularColorMap.channel),specularIntensityMapUv:mt&&p(i.specularIntensityMap.channel),transmissionMapUv:ht&&p(i.transmissionMap.channel),thicknessMapUv:gt&&p(i.thicknessMap.channel),alphaMapUv:en&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||en),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rn,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&gr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&gr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nn&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=l_[t];n=_p.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new l4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function m4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function h4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||h4),r.length>1&&r.sort(t||g4),i.length>1&&i.sort(t||g4)}}}function e3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _4,e.set(t,[i])):n>=r.length?(i=new _4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var n3=0;function r3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i3(e){let t=new t3,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new mi,o=new mi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a3(e){let t=new i3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a3(e),t.set(n,[a])):r>=i.length?(a=new a3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c3=`uniform sampler2D shadow_pass;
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
}`,l3=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],u3=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],d3=new mi,f3=new B,p3=new B;function m3(e,t,n){let r=new np,a=new z,o=new z,c=new li,l=new im,u=new am,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new nm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:s3,fragmentShader:c3}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new ml;y.setAttribute(`position`,new hc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new cd(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new di(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new sp(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new _g(a.x),p.map.depthTexture=new cp(a.x,h)):(p.map=new di(a.x,a.y),p.map.depthTexture=new sp(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f3.setFromMatrixPosition(d.matrixWorld),e.position.copy(f3),p3.copy(e.position),p3.add(l3[t]),e.up.copy(u3[t]),e.lookAt(p3),e.updateMatrixWorld(),n.makeTranslation(-f3.x,-f3.y,-f3.z),d3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(d3,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new di(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h3(e,t){let n=new function(){let t=!1,n=new li,r=null,i=new li(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=er[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new li().fromArray(ne),N=new li().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g3(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new z,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):pn(`canvas`)}function w(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?I:gr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=gr.getPrimaries(gr.workingColorSpace),r=i.colorSpace===``?null:gr.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=it(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=at(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[su]:e.REPEAT,[mp]:e.CLAMP_TO_EDGE,[th]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&_n(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=gr.getPrimaries(gr.workingColorSpace),r=i.colorSpace===``?null:gr.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=it(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=mg(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=mg(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=at(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=at(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,nt(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);rt(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=nt(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)rt(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(u.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&et(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&rt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function _3(e,t){return{convert:function(n,r=``){let i,a=gr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t6=`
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

}`,n6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nm({vertexShader:e6,fragmentShader:t6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cd(new fp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r6=class extends tr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new n6,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new z,O=null,k=null,A=new hh;A.viewport=new li;let te=new hh;te.viewport=new li;let j=[A,te],M=new rg,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new uo,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new uo,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new uo,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new di(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new sp(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new di(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ir*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new hg;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new hh,o.layers.enable(n),o.viewport=new li,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new lp,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},i6=new mi,a6=new V;a6.set(-1,0,0,0,1,0,0,0,1);function o6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function s6(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var c6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l6=null,u6=class{constructor(e={}){let{canvas:t=function(){let e=pn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=on;let ue=0,de=0,fe=null,pe=-1,me=null,he=new li,ge=new li,_e=null,et=new H(0),tt=0,nt=t.width,rt=t.height,it=1,at=null,ot=null,st=new li(0,0,nt,rt),ct=new li(0,0,nt,rt),lt=!1,ut=new np,dt=new ip,ft=!1,pt=!1,mt=new mi,ht=new B,gt=new li,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function tn(){return fe===null?it:1}let P=n;function nn(e,n){return t.getContext(e,n)}let rn,an,F,sn,I,cn,ln,un,dn,mn,gn,_n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,z;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fr,!1),t.addEventListener(`webglcontextrestored`,V,!1),t.addEventListener(`webglcontextcreationerror`,pr,!1),P===null){let t=`webgl2`;if((P=nn(t,e))===null)throw nn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ur()}catch(e){throw t.removeEventListener(`webglcontextlost`,fr,!1),t.removeEventListener(`webglcontextrestored`,V,!1),t.removeEventListener(`webglcontextcreationerror`,pr,!1),R(`WebGLRenderer: `+e.message),e}function ur(){rn=new u1(P),rn.init(),cr=new _3(P,rn),an=new g_(P,rn,e,cr),F=new h3(P,rn),an.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),sn=new p1(P),I=new m4,cn=new g3(P,rn,F,I,an,cr,sn),ln=new l1(N),un=new gg(P),lr=new m_(P,un),dn=new d1(P,un,sn,lr),mn=new h1(P,dn,un,lr,sn),ar=new m1(P,an,cn),nr=new __(I),gn=new p4(N,ln,rn,an,lr,nr),_n=new o6(N,I),er=new e3,tr=new o3(rn),ir=new p_(N,ln,F,mn,S,c),rr=new m3(N,mn,an),z=new s6(P,sn,an,F),or=new h_(P,rn,sn),sr=new f1(P,rn,sn),sn.programs=gn.programs,N.capabilities=an,N.extensions=rn,N.properties=I,N.renderLists=er,N.shadowMap=rr,N.state=F,N.info=sn}C!==1009&&(ie=new _1(C,t.width,t.height,o,r,i));let dr=new r6(N,P);function fr(e){e.preventDefault(),hn(`WebGLRenderer: Context Lost.`),ae=!0}function V(){hn(`WebGLRenderer: Context Restored.`),ae=!1;let e=sn.autoReset,t=rr.enabled,n=rr.autoUpdate,r=rr.needsUpdate,i=rr.type;ur(),sn.autoReset=e,rr.enabled=t,rr.autoUpdate=n,rr.needsUpdate=r,rr.type=i}function pr(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mr(e){let t=e.target;t.removeEventListener(`dispose`,mr),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){gn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gn.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hr(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),ft===!0&&nr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ui(e,t,r),e.side=0,e.needsUpdate=!0,ui(e,t,r),e.side=2):ui(e,t,r)}this.xr=dr,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=rn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(e){e!==void 0&&e!==it&&(it=e,this.setSize(nt,rt,!1))},this.getSize=function(e){return e.set(nt,rt)},this.setSize=function(e,n,r=!0){dr.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(nt=e,rt=n,t.width=Math.floor(e*it),t.height=Math.floor(n*it),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(nt*it,rt*it).floor()},this.setDrawingBufferSize=function(e,n,r){nt=e,rt=n,it=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(st)},this.setViewport=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),F.viewport(he.copy(st).multiplyScalar(tn()).round())},this.getScissor=function(e){return e.copy(ct)},this.setScissor=function(e,t,n,r){e.isVector4?ct.set(e.x,e.y,e.z,e.w):ct.set(e,t,n,r),F.scissor(ge.copy(ct).multiplyScalar(tn()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(e){F.setScissorTest(lt=e)},this.setOpaqueSort=function(e){at=e},this.setTransparentSort=function(e){ot=e},this.getClearColor=function(e){return e.copy(ir.getClearColor())},this.setClearColor=function(){ir.setClearColor(...arguments)},this.getClearAlpha=function(){return ir.getClearAlpha()},this.setClearAlpha=function(){ir.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=ir.getClearColor(),r=ir.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fr,!1),t.removeEventListener(`webglcontextrestored`,V,!1),t.removeEventListener(`webglcontextcreationerror`,pr,!1),ie!==null&&ie.dispose(),ir.dispose(),er.dispose(),tr.dispose(),cn.dispose(),I.dispose(),ln.dispose(),mn.dispose(),dn.dispose(),lr.dispose(),z.dispose(),gn.dispose(),dr.dispose(),dr.removeEventListener(`sessionstart`,ei),dr.removeEventListener(`sessionend`,ti),ni.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_t);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=_t),cn.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:gr.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ln.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(ft===!0&&(pt===!0||e!==me)){let t=e===me&&r.id===pe;nr.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nr.numPlanes||b.numIntersection!==nr.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ci(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ui(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):ui(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ht.setFromMatrixPosition(e.matrixWorld)),an.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,cn),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,cn),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,cn),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,cn)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,cn))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,cn),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,cn),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,cn));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&ar.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(l6===null&&(l6=new rf(c6,16,16,k,_),l6.name=`DFG_LUT`,l6.minFilter=s,l6.magFilter=s,l6.wrapS=mp,l6.wrapT=mp,l6.generateMipmaps=!1,l6.needsUpdate=!0),l6)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&_n.refreshFogUniforms(A,a),_n.refreshMaterialUniforms(A,r,it,rt,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}o2.upload(P,fi(b),A,cn)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o2.upload(P,fi(b),A,cn),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];z.update(n,w),z.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=dn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;lr.setup(i,r,c,n,l);let g,v=or;if(l!==null&&(g=un.get(l),(v=sr).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*tn()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*tn()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(rn.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?un.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=tr.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),pt=this.localClippingEnabled,(ft=nr.init(this.clippingPlanes,pt))===!0&&nr.setGlobalState(this.clippingPlanes,t),oe!==null&&rr.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hr(o,n,t,e),r.add(o)}else hr(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _r=null;function ei(){ni.stop()}function ti(){ni.start()}let ni=new hg;function ri(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?dt:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&gt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(mt);let i=mn.update(e),a=e.material;a.visible&&j.push(e,i,a,n,gt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?dt:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),gt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),gt.copy(e.boundingSphere.center)),gt.applyMatrix4(e.matrixWorld).applyMatrix4(mt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,gt.z,s,t)}}else a.visible&&j.push(e,i,a,n,gt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ri(i[e],t,n,r)}function ii(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),ft===!0&&nr.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&oi(i,t,n),a.length>0&&oi(a,t,n),o.length>0&&oi(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function ai(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=rn.has(`EXT_color_buffer_half_float`)||rn.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new di(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,an.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gr.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(et),(tt=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),en&&ir.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),ft===!0&&nr.setGlobalState(N.clippingPlanes,r),oi(e,n,r),cn.updateMultisampleRenderTarget(a),cn.updateRenderTargetMipmap(a),rn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,si(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(cn.updateMultisampleRenderTarget(a),cn.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(et,tt),p!==void 0&&(r.viewport=p),N.toneMapping=f}function oi(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&si(o,t,n,s,l,c)}}function si(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function ci(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ui(e,t,n){t.isScene!==!0&&(t=_t);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=gn.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=gn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ln.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pi(e,s),d}else s.uniforms=gn.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=gn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nr.uniform),pi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ci(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pi(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function hi(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=an.textureFormatReadable(e.format),t.__typeReadable=an.textureTypeReadable(e.type)),t}ni.setAnimationLoop(function(e){_r&&_r(e)}),typeof self<`u`&&ni.setContext(self),this.setAnimationLoop=function(e){_r=e,dr.setAnimationLoop(e),e===null?ni.stop():ni.start()},dr.addEventListener(`sessionstart`,ei),dr.addEventListener(`sessionend`,ti),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dr.enabled===!0&&dr.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dr.enabled===!0&&dr.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dr.cameraAutoUpdate===!0&&dr.updateCamera(t),t=dr.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=tr.get(e,re.length),M.init(t),M.state.textureUnits=cn.getTextureUnits(),re.push(M),mt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?dt.setFromArrayCamera(t):ut.setFromProjectionMatrix(mt,fn,t.reversedDepth),pt=this.localClippingEnabled,ft=nr.init(this.clippingPlanes,pt),j=er.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dr.enabled===!0&&dr.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&ri(e,t,-1/0,N.sortObjects)}ri(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(at,ot),(en=dr.enabled===!1||dr.isPresenting===!1||dr.hasDepthSensing()===!1)&&ir.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),ft===!0&&nr.beginShadows();let i=M.state.shadowsArray;if(rr.render(i,e,t),ft===!0&&nr.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ai(n,r,e,i[t]);en&&ir.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ii(j,e,n,n.viewport)}}else r.length>0&&ai(n,r,e,t),en&&ir.render(e),ii(j,e,t)}fe!==null&&de===0&&(cn.updateMultisampleRenderTarget(fe),cn.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),lr.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],cn.setTextureUnits(M.state.textureUnits),ft===!0&&nr.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)cn.setupRenderTarget(e);else if(o.__hasExternalTextures)cn.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);cn.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&cn.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(st).multiplyScalar(it).round(),ge.copy(ct).multiplyScalar(it).round(),_e=lt;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=hi(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cr.convert(c),cr.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=hi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cr.convert(u),cr.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;cn.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cr.convert(t.format),_=cr.convert(t.type),v;t.isData3DTexture?(cn.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(cn.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(cn.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&cn.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?cn.setTextureCube(e,0):e.isData3DTexture?cn.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?cn.setTexture2DArray(e,0):cn.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),lr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gr._getDrawingBufferColorSpace(e),t.unpackColorSpace=gr._getUnpackColorSpace()}},d6=new Map,f6=new Map;async function p6(e){let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);let n=await t.arrayBuffer(),r=new Uint8Array(n,0,2);r[0]===31&&r[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let i=new DataView(n).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i)));for(let e in a)d6.set(e,{h:a[e],buf:n,off:4+i})}function m6(e){let t=f6.get(e);if(t)return t;let n=d6.get(e);if(!n)throw Error(`missing model `+e);let{h:r,buf:i,off:a}=n,o=r.n;t=new ml;let s=new Uint16Array(i,a+r.pos,o*3),c=new Float32Array(o*3);for(let e=0;e<o*3;e++)c[e]=r.lo[e%3]+s[e]/65535*r.s[e%3];t.setAttribute(`position`,new hc(c,3));let l=e=>{let t=new Int8Array(i,a+e,o*3),n=new Float32Array(o*3);for(let e=0;e<n.length;e++)n[e]=t[e]/127;return new hc(n,3)};return t.setAttribute(`normal`,l(r.nor)),t.setAttribute(`aSn`,l(r.sn)),t.setAttribute(`aCol`,new hc(new Uint8Array(i,a+r.col,o*4),4,!0)),t.setAttribute(`aPar`,new hc(new Uint8Array(i,a+r.par,o*4),4,!0)),r.uv!==void 0&&t.setAttribute(`uv`,new hc(new Uint16Array(i,a+r.uv,o*2),2,!0)),r.joi!==void 0&&(t.setAttribute(`skinIndex`,new hc(new Uint8Array(i,a+r.joi,o*4),4)),t.setAttribute(`skinWeight`,new hc(new Uint8Array(i,a+r.wei,o*4),4,!0))),t.setIndex(new hc(new Uint16Array(i,a+r.idx,r.i),1)),t.computeBoundingSphere(),t.computeBoundingBox(),f6.set(e,t),t}function h6(e){let t=d6.get(e).h.bones,n=t.map(([e])=>{let t=new nf;return t.name=e,t.rotation.order=`YXZ`,t}),r={},i={};return t.forEach(([e,a,o,s,c],l)=>{let u=n[l];if(a>=0){let e=t[a];u.position.set(o-e[2],s-e[3],c-e[4]),n[a].add(u)}else u.position.set(o,s,c);r[e]=u,i[e]=u.position.clone()}),n[0].updateMatrixWorld(!0),{root:n[0],b:r,rest:i,skel:new sf(n)}}var g6=(e=0,t=0,n=0)=>new B(e,t,n),G={uTime:{value:0},uSun:{value:g6(-.45,.8,.4).normalize()},uSunCol:{value:new H(1.12,1.04,.92)},uShade:{value:new H(.46,.42,.72)},uAmb:{value:new H(.1,.1,.16)},uRimCol:{value:new H(.9,.95,1.2)},uFog:{value:new H(`#1b1838`)},uFogTop:{value:0},uPL:{value:Array.from({length:8},()=>new li(0,-99,0,1))},uPC:{value:Array.from({length:8},()=>new H(0,0,0))},uSM:{value:null},uSMat:{value:new mi},uSTex:{value:1/1024},uCookie:{value:0},uDark:{value:0},uHero:{value:g6()},uBrush:{value:null},uRes:{value:new z(800,600)},uLine:{value:1},uHalf:{value:new z(50,50)}},_6={uFlash:{value:0},uFlashCol:{value:new H(1,1,1)},uDis:{value:0},uDisCol:{value:new H(`#ff7a5a`)},uTint:{value:new li(1,1,1,0)},uRim:{value:0},uGlow:{value:1},uEnv:{value:0}},eb=(e={})=>({flash:0,dis:0,rim:0,glow:1,env:0,...e}),tb=new li(1,1,1,0),nb=new H(1,1,1),rb=new H(`#ff7a5a`),ib=`
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}`,ab=`
attribute vec3 aSn; attribute vec4 aCol; attribute vec4 aPar;
#include <common>
#include <skinning_pars_vertex>
`,ob=`
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
#ifdef USE_INSTANCING
  transformed=(instanceMatrix*vec4(transformed,1.)).xyz; objectNormal=mat3(instanceMatrix)*objectNormal;
#endif
vec4 wp=modelMatrix*vec4(transformed,1.);`,sb=new nm({uniforms:{...G,..._6},vertexShader:ab+`
varying vec4 vCol,vPar; varying vec3 vN,vW,vV;
#ifdef USE_INSTANCING_COLOR
varying vec3 vIC;
#endif
void main(){${ob}
  vN=mat3(modelMatrix)*objectNormal; vN/=max(length(vN),1e-4); vW=wp.xyz; vV=cameraPosition-wp.xyz; vCol=aCol; vPar=aPar;
#ifdef USE_INSTANCING_COLOR
  vIC=instanceColor;
#endif
  gl_Position=projectionMatrix*viewMatrix*wp;}`,fragmentShader:`
precision highp float; precision highp sampler2DShadow;
varying vec4 vCol,vPar; varying vec3 vN,vW,vV;
#ifdef USE_INSTANCING_COLOR
varying vec3 vIC;
#endif
uniform float uTime,uFlash,uDis,uRim,uGlow,uEnv,uCookie,uDark,uSTex,uFogTop; uniform vec3 uSun,uSunCol,uShade,uAmb,uRimCol,uFog,uFlashCol,uDisCol,uHero; uniform vec4 uTint; uniform vec2 uHalf;
uniform vec4 uPL[8]; uniform vec3 uPC[8]; uniform sampler2DShadow uSM; uniform mat4 uSMat; uniform sampler2D uBrush;
${ib}
float shadow(vec3 w,vec3 n){vec4 s=uSMat*vec4(w+n*.045,1.);s.xyz=s.xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;s.z-=.0016;float r=0.;
  r+=texture(uSM,s.xyz+vec3(.7,.3,0)*uSTex);r+=texture(uSM,s.xyz+vec3(-.3,.7,0)*uSTex);r+=texture(uSM,s.xyz+vec3(-.7,-.3,0)*uSTex);r+=texture(uSM,s.xyz+vec3(.3,-.7,0)*uSTex);return r*.25;}
void main(){
  vec3 n=vN/max(length(vN),1e-3),v=normalize(vV); vec3 base=pow(vCol.rgb,vec3(2.2));
#ifdef USE_INSTANCING_COLOR
  base*=vIC;
#endif
  float em=vPar.x,metal=vPar.y,ao=vPar.z;
  vec3 an=abs(n); vec2 tuv=an.y>.6?vW.xz:(an.x>an.z?vW.zy:vW.xy);
  vec3 br=texture2D(uBrush,tuv*.16).rgb;
  if(uEnv>.5&&em<.5){ // painted surface variation for scenery
    float big=fbm(vW.xz*.23+vW.y*.2); base*=mix(vec3(.86,.9,1.08),vec3(1.1,1.05,.94),smoothstep(.35,.65,big)); base*=.80+br.r*.42;
    float hl=smoothstep(.62,.66,br.g)*an.y; base*=1.+hl*.13;
  }
  base*=uTint.rgb;
  float sh=shadow(vW,n);
  if(uCookie>0.){float c=smoothstep(.44,.5,fbm(vW.xz*.42+vec2(uTime*.035,uTime*.02)+vW.y*.1)+.06*sin(uTime*.7+vW.x));sh*=mix(1.,c,uCookie);}
  float ndl=dot(n,uSun);
  float l=ndl*.5+.5; l+=(ao-1.)*.42; if(uEnv>.5)l+=(br.b-.5)*.10;
  float lit=smoothstep(.5,.535,l)*sh; float half_=smoothstep(.27,.31,l);
  vec3 shade=uShade*mix(.72,1.,half_);
  vec3 lightc=mix(shade,uSunCol,lit); 
  lightc*=mix(vec3(.55,.5,.72),vec3(1.),smoothstep(.05,.75,ao));
  vec3 c=base*(lightc*(1.-uDark*.94)+uAmb*(1.-uDark*.6));
  if(metal>.7){vec3 r=reflect(-v,n);float b=r.y*.6+r.x*.35+.12*sin(r.z*5.);float s1=smoothstep(.36,.40,b)-smoothstep(.62,.66,b);float s2=smoothstep(.74,.77,b);c=mix(c*.78,base*1.5+.16,(s1*.55+s2)*mix(.35,1.,lit)*(1.-uDark*.8));}
  else if(metal>.3){vec3 h=normalize(uSun+v);float t=dot(n,h)+.05*sin(atan(n.x,n.z)*22.);float ring=smoothstep(.80,.815,t)-smoothstep(.885,.90,t);c+=base*ring*.75*mix(.3,1.,lit)*(1.-uDark*.8)+ring*.05;}
  for(int i=0;i<8;i++){vec3 d=uPL[i].xyz-vW;float q=length(d);float a=clamp(1.-q/uPL[i].w,0.,1.);if(a>0.){float w=dot(n,d/q)*.5+.5;a*=a;a=mix(a,floor(a*5.+.5)/5.,.45);c+=base*uPC[i]*a*w*(.4+.6*ao);}}
  float f=1.-max(dot(n,v),0.);
  if(uRim>0.){float r=smoothstep(.62,.68,f+max(dot(n,normalize(vec3(uSun.x,.2,-abs(uSun.z)))),0.)*.18);c+=uRimCol*base*r*uRim+uRimCol*r*.07*uRim;}
  c=mix(c,base*(.95+uGlow*.75)+base*base*base*uGlow*.35,em);
  c=mix(c,uTint.rgb*1.4,uTint.a);
  c=mix(c,uFlashCol*1.6,uFlash);
  if(uDis>0.){float k=vn(vW.xz*7.+vW.y*9.)*.7+vn(vW.xy*15.)*.3;if(k<uDis)discard;c=mix(uDisCol*3.,c,smoothstep(uDis,uDis+.09,k));}
  if(uEnv>.5){float dep=smoothstep(-.15,-3.2,vW.y);vec2 o=max(abs(vW.xz)-uHalf,0.);dep=max(dep,smoothstep(1.3,4.6,length(o)));c=mix(c,uFog,dep);}
  gl_FragColor=vec4(clamp(c,0.,24.),1.);}`}),cb=new nm({uniforms:{...G,..._6},side:1,vertexShader:ab+`
varying vec3 vC,vW; varying float vE; uniform vec2 uRes; uniform float uLine;
void main(){
  #include <beginnormal_vertex>
  objectNormal=aSn;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 wp=modelMatrix*vec4(transformed,1.); vec4 mv=viewMatrix*wp; vec3 vn=mat3(viewMatrix)*mat3(modelMatrix)*objectNormal; vn/=max(length(vn),1e-4);
  float px=-mv.z/(projectionMatrix[1][1]*uRes.y*.5); mv.xyz+=vn*px*uLine*aCol.a*2.; mv.z-=.012;
  vC=pow(aCol.rgb,vec3(2.2)); vW=wp.xyz; vE=aPar.x; gl_Position=projectionMatrix*mv; if(aCol.a<.02)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`
precision highp float; varying vec3 vC,vW; varying float vE; uniform float uFlash,uDis,uEnv,uDark; uniform vec3 uFog; uniform vec2 uHalf; uniform vec4 uTint;
${ib}
void main(){ if(uDis>0.&&vn(vW.xz*7.+vW.y*9.)*.7+vn(vW.xy*15.)*.3<uDis+.04)discard;
 vec3 c=mix(vC*vC*.30*vec3(.9,.7,1.1)+vec3(.012,.007,.028),vC*.55,vE); c=mix(c,vec3(1.),uFlash*.6);
 if(uEnv>.5){vec2 o=max(abs(vW.xz)-uHalf,0.);c=mix(c*(1.-uDark*.5),uFog,max(smoothstep(-.15,-3.2,vW.y),smoothstep(1.3,4.6,length(o))));}
 gl_FragColor=vec4(c,1.);}`}),lb=new nm({uniforms:{..._6},side:2,vertexShader:ab+`varying vec3 vW; void main(){${ob} vW=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp;}`,fragmentShader:`varying vec3 vW; uniform float uDis; ${ib} void main(){ if(uDis>0.&&vn(vW.xz*7.+vW.y*9.)*.7+vn(vW.xy*15.)*.3<uDis)discard; gl_FragColor=vec4(1.);}`});function ub(e,t,n=!0,r=!0){return n&&e.layers.enable(1),r&&e.layers.enable(2),e.onBeforeRender=(e,n,r,i,a)=>{let o=a.uniforms;o&&o.uDis&&(_6.uFlash.value=t.flash,_6.uFlashCol.value.copy(t.flashCol??nb),_6.uDis.value=t.dis,_6.uDisCol.value.copy(t.disCol??rb),_6.uTint.value.copy(t.tint??tb),_6.uRim.value=t.rim,_6.uGlow.value=t.glow,_6.uEnv.value=t.env,a.uniformsNeedUpdate=!0)},e}var db=`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fb=(e,t,n=!1)=>new nm({vertexShader:db,fragmentShader:`varying vec2 vUv;`+e,uniforms:t,depthTest:!1,depthWrite:!1,...n?{blending:2,transparent:!0}:{}}),pb=class{canvas;r;scene=new _o;cam=new hh(32,1,1,90);sun=new gh(-15,15,15,-15,1,60);sm;rt;mips=[];q=new cd(new fp(2,2));qs=new _o;qc=new gh(-1,1,1,-1,0,1);down=fb(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,vUv).rgb*4.;c+=texture2D(t,vUv+px*vec2(1,1)).rgb+texture2D(t,vUv+px*vec2(-1,1)).rgb+texture2D(t,vUv+px*vec2(1,-1)).rgb+texture2D(t,vUv+px*vec2(-1,-1)).rgb;c/=8.;if(th>0.){c=min(c,vec3(6.));float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.55,m);}gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new z},th:{value:0}});up=fb(`uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,vUv).rgb*4.;for(int i=0;i<4;i++){float a=float(i)*1.5708;vec2 d=vec2(cos(a),sin(a));c+=texture2D(t,vUv+px*d*1.6).rgb*2.+texture2D(t,vUv+px*vec2(d.x-d.y,d.x+d.y)*1.1).rgb;}gl_FragColor=vec4(c/16.*k,1.);}`,{t:{value:null},px:{value:new z},k:{value:1}},!0);grade={t:{value:null},b:{value:null},uBloom:{value:.55},uVig:{value:.42},uVigCol:{value:new H(`#120d2b`)},uSat:{value:1.12},uLift:{value:new H(.012,.008,.03)},uHurt:{value:0},uFlash:{value:0},uFlashC:{value:new H(1,1,1)},uFade:{value:0},uAsp:{value:1},uAb:{value:0},uIris:{value:new B(.5,.5,9)},uMono:{value:0}};comp=fb(`uniform sampler2D t,b;uniform float uBloom,uVig,uSat,uHurt,uFlash,uFade,uAsp,uAb,uMono;uniform vec3 uVigCol,uLift,uFlashC,uIris;
  void main(){vec2 d=vUv-.5;vec3 c=texture2D(t,vUv).rgb;if(uAb>.001){c.r=texture2D(t,vUv+d*uAb).r;c.b=texture2D(t,vUv-d*uAb).b;}
  c+=texture2D(b,vUv).rgb*uBloom; c+=uLift;
  c=mix(c,1.-exp(-(c-.72)*1.6)*.28,step(.72,c)*vec3(1.)); 
  float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,uSat);c=max(c,0.);
  if(uMono>0.)c=mix(c,mix(vec3(.03,.0,.08),vec3(1.),smoothstep(.18,.24,l)),uMono);
  float v=dot(d,d)*2.;c=mix(c,uVigCol*.35,smoothstep(.25,1.15,v)*uVig);c=mix(c,vec3(.75,.02,.09),smoothstep(.12,.9,v)*uHurt);
  c=mix(c,uFlashC,uFlash);c=pow(c,vec3(1./2.2));
  vec2 q=(vUv-uIris.xy)*vec2(uAsp,1.);c=mix(c,vec3(.07,.055,.15),max(uFade,smoothstep(uIris.z,uIris.z+.006,length(q))));
  gl_FragColor=vec4(c,1.);}`,this.grade);quality=`high`;scale=1;w=1;h=1;focus=new B;drawCalls=0;constructor(e){this.canvas=e,this.r=new u6({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.r.autoClear=!1,this.r.info.autoReset=!1,this.r.outputColorSpace=sn,this.qs.add(this.q),this.q.frustumCulled=!1,G.uBrush.value=function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=[],r=5,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<3;e++){t.fillStyle=`#808080`,t.fillRect(0,0,256,256);for(let n=0;n<(e===1?260:520);n++){let n=e===1?i()>.7?215:90:70+i()*120,r=.1+i()*.22,a=6+i()*46,o=2+i()*(e===2?26:9),s=i()*256,c=i()*256,l=(i()-.5)*1.1;t.fillStyle=`rgba(${n},${n},${n},${r})`;for(let e of[-256,0,256])for(let n of[-256,0,256])t.save(),t.translate(s+e,c+n),t.rotate(l),t.beginPath(),t.ellipse(0,0,a,o,0,0,7),t.fill(),t.restore()}n.push(t.getImageData(0,0,256,256).data)}let a=new Uint8Array(262144);for(let e=0;e<65536;e++){for(let t=0;t<3;t++)a[e*4+t]=Math.max(0,Math.min(255,(n[t][e*4]-128)*1.9+128));a[e*4+3]=255}let o=new rf(a,256,256);return o.wrapS=o.wrapT=su,o.magFilter=s,o.minFilter=l,o.generateMipmaps=!0,o.needsUpdate=!0,o}(),this.setQuality(`high`)}setQuality(e){this.quality=e;let t=e===`high`?2048:e===`medium`?1024:768;this.sm?.dispose(),this.sm=new di(t,t,{depthBuffer:!0,type:u});let n=new sp(t,t,h);n.compareFunction=515,n.minFilter=n.magFilter=s,this.sm.depthTexture=n,G.uSM.value=n,G.uSTex.value=1.25/t,this.resize()}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,this.quality===`high`?2:this.quality===`medium`?1.6:1.1)*this.scale;this.w=Math.max(2,Math.round(e*n)),this.h=Math.max(2,Math.round(t*n)),this.r.setPixelRatio(1),this.r.setSize(this.w,this.h,!1),this.canvas.style.width=e+`px`,this.canvas.style.height=t+`px`,this.rt?.dispose(),this.mips.forEach(e=>e.dispose()),this.rt=new di(this.w,this.h,{type:_,samples:this.quality===`low`?0:4}),this.mips=[];let r=this.w>>1,i=this.h>>1;for(let e=0;e<5;e++)this.mips.push(new di(Math.max(2,r),Math.max(2,i),{type:_,depthBuffer:!1})),r>>=1,i>>=1;G.uRes.value.set(this.w,this.h),G.uLine.value=Math.max(1.1,1.25*n),this.grade.uAsp.value=e/t,this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.qs,this.qc)}render(){let{r:e,scene:t,cam:n}=this;e.info.reset();let r=30/this.sm.width;this.sun.position.copy(G.uSun.value).multiplyScalar(30),this.sun.up.set(0,1,0),this.sun.lookAt(0,0,0),this.sun.updateMatrixWorld();let i=this.focus.clone().applyMatrix4(this.sun.matrixWorldInverse);i.x=Math.round(i.x/r)*r,i.y=Math.round(i.y/r)*r,i.z=-30,i.applyMatrix4(this.sun.matrixWorld),this.sun.position.copy(G.uSun.value).multiplyScalar(30).add(i.sub(new B)),this.sun.updateMatrixWorld(),G.uSMat.value.multiplyMatrices(this.sun.projectionMatrix,this.sun.matrixWorldInverse),t.updateMatrixWorld(),t.matrixWorldAutoUpdate=!1,G.uSM.value=null,t.overrideMaterial=lb,this.sun.layers.set(2),e.setRenderTarget(this.sm),e.clear(),e.render(t,this.sun),G.uSM.value=this.sm.depthTexture,t.overrideMaterial=null,e.setRenderTarget(this.rt),e.setClearColor(G.uFog.value,1),e.clear(),n.layers.set(0),e.render(t,n),t.overrideMaterial=cb,n.layers.set(1),e.render(t,n),t.overrideMaterial=null,n.layers.set(3),e.render(t,n),n.layers.set(0),t.matrixWorldAutoUpdate=!0,this.drawCalls=e.info.render.calls;let a=this.quality===`low`?3:5,o=this.rt;for(let e=0;e<a;e++){let t=this.down.uniforms;t.t.value=o.texture,t.px.value.set(1/o.width,1/o.height),t.th.value=e?0:1.12,this.pass(this.down,this.mips[e]),o=this.mips[e]}for(let e=a-1;e>0;e--){let t=this.up.uniforms;t.t.value=this.mips[e].texture,t.px.value.set(1/this.mips[e].width,1/this.mips[e].height),t.k.value=.85,this.pass(this.up,this.mips[e-1])}this.grade.t.value=this.rt.texture,this.grade.b.value=this.mips[0].texture,this.pass(this.comp,null)}},mb={Space:`dodge`,ShiftLeft:`dodge`,KeyQ:`art`,KeyE:`skill`,KeyF:`use`,Enter:`use`,Escape:`pause`,KeyP:`pause`},hb=class{keys=new Set;pressed=new Set;mx=0;my=0;touch=matchMedia(`(pointer:coarse)`).matches;mouseMoved=!1;pad=!1;stick={id:-1,x0:0,y0:0,x:0,y:0};stickEl;padBtn=[];enabled=!0;onMode;constructor(e){addEventListener(`keydown`,e=>{if(e.target?.tagName!==`INPUT`){if([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&this.enabled&&e.preventDefault(),!e.repeat){this.keys.add(e.code);let t=mb[e.code];t&&this.pressed.add(t)}this.mode(!1)}}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.drop()}),e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`?(this.mx=e.clientX,this.my=e.clientY,this.mouseMoved=!0,this.pad=!1):e.pointerId===this.stick.id&&this.moveStick(e.clientX,e.clientY)}),e.addEventListener(`pointerdown`,t=>{t.pointerType===`mouse`?(this.mode(!1),t.button===0&&this.pressed.add(`skill`),t.button===2&&this.pressed.add(`art`)):(this.mode(!0),this.stick.id<0&&(this.stick={id:t.pointerId,x0:t.clientX,y0:t.clientY,x:0,y:0},e.setPointerCapture?.(t.pointerId),this.draw()))});let t=e=>{e.pointerId===this.stick.id&&this.drop()};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault())}mode(e){e!==this.touch&&(this.touch=e,this.onMode?.())}attach(e){this.stickEl=e}moveStick(e,t){let n=this.stick,r=e-n.x0,i=t-n.y0,a=Math.hypot(r,i);a>78&&(n.x0+=r*(1-78/a),n.y0+=i*(1-78/a),r=e-n.x0,i=t-n.y0);let o=Math.hypot(r,i)||1,s=Math.min(1,o/52);n.x=r/o*s,n.y=i/o*s,this.draw()}drop(){this.stick.id=-1,this.stick.x=this.stick.y=0,this.draw()}draw(){let e=this.stickEl,t=this.stick;e&&(e.classList.toggle(`on`,t.id>=0),t.id>=0&&(e.style.transform=`translate(${t.x0}px,${t.y0}px)`,e.firstElementChild.style.transform=`translate(${t.x*40}px,${t.y*40}px)`))}move(){let e=this.stick.x,t=this.stick.y,n=this.keys;(n.has(`KeyA`)||n.has(`ArrowLeft`))&&--e,(n.has(`KeyD`)||n.has(`ArrowRight`))&&(e+=1),(n.has(`KeyW`)||n.has(`ArrowUp`))&&--t,(n.has(`KeyS`)||n.has(`ArrowDown`))&&(t+=1);let r=[];try{r=navigator.getGamepads?.()??[]}catch{}for(let n of r)if(n){let[r,i]=n.axes;Math.hypot(r,i)>.2&&(e+=r,t+=i,this.pad=!0),[[`dodge`,0],[`skill`,2],[`art`,3],[`use`,1],[`pause`,9],[`dodge`,7]].forEach(([e,t])=>{let r=!!n.buttons[t]?.pressed;r&&!this.padBtn[t]&&this.pressed.add(e),this.padBtn[t]=r})}let i=Math.hypot(e,t);return i<.12?[0,0]:i>1?[e/i,t/i]:[e,t]}take(e){return this.pressed.delete(e)}flush(){this.pressed.clear()}},gb=e=>{try{navigator.vibrate?.(e)}catch{}},_b=e=>(e.layers.set(3),e.traverse(e=>e.layers.set(3)),e),e8={transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205},K={glow:0,spark:1,puff:2,streak:3,petal:4,ring:5,diamond:6,orb:7,arrow:8,crescent:9,star:10,flame:11,needle:12,shadow:13,ice:14,void:15,heart:16,cross:17},t8=class{cap;mesh;n=0;a;b;c;A;B;C;constructor(e,t=!1){this.cap=e;let n=new fp(1,1);this.a=new Float32Array(e*4),this.b=new Float32Array(e*4),this.c=new Float32Array(e*4),n.setAttribute(`iA`,this.A=new cf(this.a,4)),n.setAttribute(`iB`,this.B=new cf(this.b,4)),n.setAttribute(`iC`,this.C=new cf(this.c,4)),[this.A,this.B,this.C].forEach(e=>e.setUsage(dn));let r=new nm({...e8,uniforms:G,depthTest:!0,vertexShader:`attribute vec4 iA,iB,iC;varying vec2 p;varying vec4 vC;varying float vT,vS;void main(){p=position.xy*2.;vC=vec4(iC.rgb,iB.w);vS=floor(iB.z);vT=iC.a;float r=iB.x,s=sin(r),c=cos(r);vec2 q=position.xy*vec2(iA.w*iB.y,iA.w);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);
      ${t?`vec4 mv=viewMatrix*vec4(iA.x+q.x,iA.y,iA.z-q.y,1.);`:`vec4 mv=viewMatrix*vec4(iA.xyz,1.);mv.xy+=q;`} gl_Position=projectionMatrix*mv;}`,fragmentShader:`precision highp float;varying vec2 p;varying vec4 vC;varying float vT,vS;uniform float uTime;${ib}
      void main(){vec3 c=pow(vC.rgb,vec3(2.2));float a=0.,add=1.,d=length(p),al=vC.a;vec3 o=c;int s=int(vS+.5);
      if(s==0){a=pow(max(0.,1.-d),2.2);o=c*1.05+a*.2;}
      else if(s==1){float k=max(0.,1.-abs(p.x))*max(0.,1.-abs(p.y)*9.*(.4+abs(p.x)))+max(0.,1.-abs(p.y))*max(0.,1.-abs(p.x)*9.*(.4+abs(p.y)));a=min(k,1.);o=mix(c*1.5,vec3(1.9),a*.6);}
      else if(s==2){float n=vn(p*2.6+vT*37.);float r=.94-.22*n;float k=smoothstep(r,r-.03,d);float cut=smoothstep(vT*1.25-.18,vT*1.25-.15,n+.12*(1.-d));a=k*cut;float sh=smoothstep(.05,.0,p.y*.6+p.x*-.3+.15-n*.2);o=mix(c,c*vec3(.62,.58,.8),sh);add=0.;}
      else if(s==3){float w=1.-abs(p.x);a=smoothstep(0.,.35,w)*smoothstep(1.,.2,abs(p.y)/max(.08,(p.x*.5+.5)));o=mix(c*1.5,vec3(1.8),smoothstep(.6,.1,abs(p.y)/max(.08,(p.x*.5+.5)))*.7);}
      else if(s==4){float k=length(vec2(p.x*1.,p.y*2.+p.x*p.x*.8));a=step(k,.8);o=c*mix(.8,1.25,step(p.y,0.));add=0.;}
      else if(s==5){float r=.9;a=smoothstep(.10,.05,abs(d-r));o=c*2.;}
      else if(s==6){a=step(abs(p.x)+abs(p.y),.9);o=c*(1.4+.8*step(p.x+p.y,0.));add=.6;}
      else if(s==7){float k=smoothstep(.70,.66,d);float w=smoothstep(.40,.34,d);a=k;o=mix(c*1.7,vec3(2.2),w);float dk=smoothstep(.98,.90,d);o=mix(vec3(.05,.01,.09),o,k);a=dk;add=0.;}
      else if(s==8){float sh=step(abs(p.y),.10)*step(-.92,p.x)*step(p.x,.4);float hd=step(.35,p.x)*step(abs(p.y),(0.98-p.x)*.62);float f=step(p.x,-.55)*step(-.98,p.x)*step(abs(p.y),.38-abs(p.x+.75)*.4)*step(.08,abs(p.y));a=max(sh,max(hd,f));o=mix(vec3(1.,.8,.5),c*1.9,max(hd,f));float g=max(0.,1.-abs(p.y)*1.6)*smoothstep(-1.,1.,p.x)*.4*(1.-a);o=o*a+c*g*1.4;a=max(a,.001);gl_FragColor=vec4(o*al,a*al);if(a+g<.01)discard;return;}
      else if(s==9){float k=smoothstep(.92,.88,d)*smoothstep(.70,.76,length(p+vec2(.46,0.)));a=k;o=mix(c*1.8,vec3(2.8),smoothstep(.62,.92,d));add=.8;}
      else if(s==10){float an=atan(p.y,p.x);float r=.45+.42*pow(abs(cos(an*2.5)),2.2);a=smoothstep(r,r-.05,d);o=mix(c*1.25,vec3(1.9),smoothstep(.3,.08,d));o=mix(vec3(.10,.02,.16),o,smoothstep(r-.02,r-.1,d));add=0.;}
      else if(s==11){float n=vn(vec2(p.x*2.5+uTime*9.+vT*20.,p.y*3.));float w=(.62-.25*n)*smoothstep(-1.,.35,p.x)*sqrt(max(0.,1.-pow(max(0.,(p.x-.35)/.6),2.)));float k=step(abs(p.y),w);float k2=step(abs(p.y),w*.55-.05);a=k;o=mix(c*1.5,vec3(2.6,2.2,1.4),k2);add=.5;}
      else if(s==12){a=step(abs(p.y),.34*(1.-abs(p.x)));o=mix(c*1.6,vec3(2.4),step(abs(p.y),.14*(1.-abs(p.x))));add=.4;}
      else if(s==13){a=smoothstep(1.,.62,d)*.42;o=vec3(.03,.02,.10);add=0.;}
      else if(s==14){float k=max(abs(p.y)*1.9+abs(p.x)*.55,abs(p.x));a=step(k,.86);o=c*mix(1.1,1.9,step(p.y,0.));o=mix(o,vec3(2.3),step(k,.32));add=.2;}
      else if(s==15){float k=smoothstep(.8,.76,d);o=mix(c*2.2,vec3(.02,.0,.05),smoothstep(.62,.54,d+.05*sin(atan(p.y,p.x)*5.+uTime*14.)));a=k;float g=max(0.,1.-d)*(1.-k);add=0.;}
      else if(s==16){vec2 q=vec2(abs(p.x),p.y*1.05+.18);a=step(length(q-vec2(.36,.34)),.42);a=max(a,step(q.x*.9-q.y*.72,.44)*step(q.y,.42)*step(-.72,q.y-q.x*.0)*step(q.x+(-q.y)*.95,.72));o=c*1.3;add=0.;}
      else {float t=.2;a=max(step(abs(p.x),t)*step(abs(p.y),.8),step(abs(p.y),t)*step(abs(p.x),.8));o=c*1.6;add=.3;}
      if(a<.004)discard;gl_FragColor=vec4(o*a*al,a*al*(1.-add));}`});this.mesh=_b(new gf(n,r,e)),this.mesh.frustumCulled=!1,this.mesh.count=0;let i=new mi;for(let t=0;t<e;t++)this.mesh.setMatrixAt(t,i)}begin(){this.n=0}put(e,t,n,r,i,a,o,s,c,l,u,d=0){if(this.n>=this.cap)return;let f=this.n++*4;this.a[f]=e,this.a[f+1]=t,this.a[f+2]=n,this.a[f+3]=r,this.b[f]=i,this.b[f+1]=a,this.b[f+2]=o+.1,this.b[f+3]=s,this.c[f]=c,this.c[f+1]=l,this.c[f+2]=u,this.c[f+3]=d}end(){this.mesh.count=this.n;for(let e of[this.A,this.B,this.C])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},n8=new Map,r8=e=>{let t=n8.get(e);return t||(t=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),n8.set(e,t)),t},i8=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),a8=new nm({...e8,side:2,uniforms:{k:{value:0},c1:{value:new H},c2:{value:new H},seed:{value:0},dirn:{value:1},heavy:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 u;uniform float k,seed,dirn,heavy;uniform vec3 c1,c2;${ib}
  void main(){float a=(dirn>0.?u.x:1.-u.x)*.92+(1.-u.y)*.14;float head=smoothstep(0.,.42,k)*1.25;float tail=smoothstep(.18,1.,k)*1.3-.25;float body=smoothstep(head,head-.03,a)*smoothstep(tail-.02,tail+.42,a);
  float n=fbm(vec2(a*2.2-k*1.5+seed,u.y*7.+seed));float edge=u.y;float thick=.15+.85*smoothstep(tail,head,a);float r=smoothstep(1.-thick,1.-thick+.14,edge)*smoothstep(1.,.965,edge);
  float m=body*r;m*=smoothstep(k*1.05-.42,k*1.05-.36,n*.9+.1*edge);if(m<.01)discard;float core=smoothstep(.72,.9,edge)*smoothstep(.0,.5,(a-tail)/(head-tail+.001));float st=step(.55,fract(edge*5.+n*1.3))*.25;
  vec3 c=mix(c2*1.05,c1*1.0,smoothstep(.35,.85,edge+n*.2))+st*c1*.25;c=mix(c,vec3(1.55),core*(1.-k*.7));gl_FragColor=vec4(c*m*.92,m*.72);}`}),o8=new nm({...e8,uniforms:{k:{value:0},c:{value:new H},ty:{value:0},al:{value:1},asp:{value:1},ang:{value:1},uTime:G.uTime,seed:{value:0}},polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`varying vec2 p;varying vec3 w;void main(){p=uv*2.-1.;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;varying vec2 p;varying vec3 w;uniform float k,al,asp,ang,uTime,seed;uniform int ty;uniform vec3 c;${ib}
  void main(){float d=length(p),a=0.,add=.5;vec3 o=c;
  if(ty==0){float rim=smoothstep(.055,.03,abs(d-.955));float fill=step(d,k*.93)*.42+step(d,.95)*.16;float str=step(.5,fract((p.x+p.y)*4.-uTime*1.2))*.10*step(d,.95);a=rim+fill+str;o=c*(1.+rim+step(.95,k)*1.5);}
  else if(ty==1){vec2 q=vec2(p.x,p.y);float e=max(abs(q.x),1.-(1.-abs(q.y))*asp);float rim=smoothstep(.88,.93,max(abs(q.x),e))*step(max(abs(q.x),abs(q.y)),1.);float fill=step(q.y*.5+.5,k)*.42+.16;float ch=step(.5,fract((q.y*asp+abs(q.x))*1.-uTime*2.))*.12;a=rim*.8+fill+ch;o=c*(1.+rim);}
  else if(ty==2){float an=abs(atan(p.x,p.y));float in_=step(an,ang);float rim=max(smoothstep(.05,.02,abs(d-.96)),smoothstep(.05,.02,abs(an-ang)*d))*step(d,.98);a=(rim+step(d,k*.95)*.42+step(d,.95)*.16)*max(in_,smoothstep(.05,.02,abs(an-ang)*d)*step(d,.96));o=c*(1.+rim);}
  else if(ty==3){float r=k*.98;float n=fbm(p*5.+seed);float th=.22*(1.-k)+.02;a=smoothstep(r-th,r-th*.4,d)*smoothstep(r+.01,r-.01,d)*step(k*.9-.15,n+.25);o=mix(c,vec3(2.),smoothstep(r-th*.4,r,d)*(1.-k));a*=1.-k*k;add=.8;}
  else if(ty==4){float an=atan(p.y,p.x)+uTime*.5;float r1=smoothstep(.03,.012,abs(d-.93)),r2=smoothstep(.025,.01,abs(d-.76));float tick=step(.86,cos(an*12.))*step(.78,d)*step(d,.9);float s=0.;for(int i=0;i<3;i++){float b=float(i)*2.0944-uTime*.5;vec2 e=vec2(cos(b),sin(b));s=max(s,smoothstep(.022,.008,abs(dot(p,e)-.36))*step(d,.75));}for(int i=0;i<3;i++){float b=float(i)*2.0944-uTime*.5+3.14159;vec2 e=vec2(cos(b),sin(b));s=max(s,smoothstep(.022,.008,abs(dot(p,e)-.36))*step(d,.75));}a=(r1+r2+tick*.8+s*.9)*smoothstep(0.,.15,k)*smoothstep(1.,.8,k);a+=(1.-smoothstep(.0,.95,d))*.14*smoothstep(1.,.8,k);o=c*1.6;add=.9;}
  else if(ty==5){float n=fbm(w.xz*1.4+vec2(uTime*.18,0.)+seed),n2=vn(w.xz*3.-vec2(0.,uTime*.4));float e=.93-.16*vn(p*3.+seed);a=smoothstep(e,e-.03,d)*smoothstep(0.,.06,k)*smoothstep(1.,.94,k);float cr=smoothstep(.46,.5,n+.15*n2);o=mix(c*vec3(.9,.45,.5),c*1.9,cr);o=mix(o,c*2.6+.3,smoothstep(.6,.64,n+.15*n2));float rim=smoothstep(e-.1,e-.05,d);o=mix(o,c*.35,rim*.8);add=0.;}
  else if(ty==6){a=smoothstep(1.,.2,d)*.8;o=c;add=1.;}
  else if(ty==7){float an=atan(p.y,p.x);float n=vn(vec2(an*3.,seed));float r=.35+.6*n;a=smoothstep(r,r-.2,d)*(1.-smoothstep(.6,1.,k))*.75;o=c;add=0.;}
  else {float x=abs(p.x);float n=fbm(vec2(p.y*asp*2.-uTime*3.,seed));a=smoothstep(1.,.3,x+.25*n)*smoothstep(0.,.1,k)*smoothstep(1.,.8,k);o=mix(c*1.5,vec3(3.),smoothstep(.45,.2,x));add=.9;}
  a*=al;if(a<.004)discard;gl_FragColor=vec4(o*a,min(a,1.)*(1.-add));}`}),s8={circle:0,line:1,cone:2,wave:3,magic:4,pool:5,light:6,scorch:7,beam:8},c8=class{root=new co;parts=[];spr=new t8(1700);shots=new t8(700);flat=new t8(400,!0);slashFree=[];tmp=[];decals=[];decFree=[];boltFree=[];pilFree=[];lights=[];density=1;shakeAmt=0;constructor(e){e.add(this.root),this.root.add(this.flat.mesh,this.spr.mesh,this.shots.mesh),this.flat.mesh.renderOrder=1,this.spr.mesh.renderOrder=6,this.shots.mesh.renderOrder=7}p(e,t=`#ffffff`){if(this.parts.length>1600)return;let n=r8(t);this.parts.push({y:.6,vx:0,vy:0,vz:0,t:0,life:.5,s0:.3,s1:0,rot:0,vr:0,shape:0,r:n[0],g:n[1],b:n[2],drag:2,grav:0,asp:1,al:1,seed:Math.random(),...e})}cnt(e){return Math.max(1,Math.round(e*this.density))}spark(e,t,n,r,i=8,a=7,o=0,s=0){for(let c=this.cnt(i);c--;){let i=i8(6.28),c=i8(.3,1)*a;this.p({x:e,y:t,z:n,vx:Math.cos(i)*c+o*a*.8,vz:Math.sin(i)*c+s*a*.8,vy:i8(-.2,1)*a*.6,shape:K.streak,s0:i8(.12,.26),s1:.02,asp:3.2,life:i8(.16,.36),drag:4,grav:9},r)}}puff(e,t,n,r,i=5,a=2,o=.7){for(let s=this.cnt(i);s--;){let i=i8(6.28),s=i8(.3,1)*a;this.p({x:e+Math.cos(i)*.15,y:t,z:n+Math.sin(i)*.15,vx:Math.cos(i)*s,vz:Math.sin(i)*s,vy:i8(.2,1),shape:K.puff,s0:o*i8(.35,.6),s1:o*i8(.8,1.25),rot:i8(6),vr:i8(-1,1),life:i8(.4,.75),drag:3.4},r)}}glow(e,t,n,r,i=1.6,a=.16){this.p({x:e,y:t,z:n,s0:i,s1:i*.3,life:a,shape:K.glow},r)}star(e,t,n,r,i=1.4,a=.18){this.p({x:e,y:t,z:n,s0:i,s1:i*.2,life:a,shape:K.spark,rot:i8(.6),vr:2},r)}hit(e,t,n,r,i=0,a=0,o=!1){this.star(e,t,n,r,o?3:1.7,o?.24:.15),this.glow(e,t,n,r,o?2.6:1.4,.12),this.spark(e,t,n,r,o?14:6,o?11:8,i,a)}burst(e,t,n,r=2,i=n){this.decal(s8.wave,e,t,r,r,0,.38,n),this.glow(e,.7,t,n,r*1.8,.2),this.spark(e,.7,t,i,12,r*4.5),this.puff(e,.4,t,i,6,r*2,r*.55),this.light(e,1,t,n,r*2.6,2.4,.3)}death(e,t,n,r,i=1){this.puff(e,t,n,`#fff4ff`,5,2.4,.8*i),this.puff(e,t,n,r,5,3,.6*i),this.spark(e,t,n,`#ff5a78`,7,7);for(let a=this.cnt(5);a--;)this.p({x:e,y:t,z:n,vx:i8(-3,3),vz:i8(-3,3),vy:i8(2,6),shape:K.diamond,s0:i8(.1,.2)*i,s1:0,life:i8(.4,.8),grav:12,vr:i8(-9,9),drag:1},r)}light(e,t,n,r,i=4,a=1.5,o=.25){this.lights.length>14&&this.lights.shift(),this.lights.push({x:e,y:t,z:n,r:i,c:new H(r),i:a,t:0,life:o})}text;slash(e,t,n,r,i,a,o,s,c={}){let l=this.slashFree.pop();l||(l=_b(new cd(new ml,a8.clone())),l.renderOrder=5,l.frustumCulled=!1);let u=c.inner??.34,d=[],f=[],p=[];for(let e=0;e<=26;e++){let t=e/26,n=(t-.5)*a,r=Math.sin(n),o=Math.cos(n);for(let e of[0,1]){let n=i*(u+(1-u)*e);d.push(r*n,0,o*n),f.push(1-t,e)}if(e<26){let t=e*2;p.push(t,t+1,t+2,t+1,t+3,t+2)}}l.geometry.dispose(),l.geometry=new ml,l.geometry.setAttribute(`position`,new el(d,3)),l.geometry.setAttribute(`uv`,new el(f,2)),l.geometry.setIndex(p);let m=l.material.uniforms;return m.c1.value.set(o),m.c2.value.set(s),m.seed.value=i8(10),m.dirn.value=-(c.dir??1),m.heavy.value=c.heavy??0,m.k.value=0,l.position.set(e,t,n),l.rotation.set(0,0,0),l.rotation.order=`YXZ`,l.rotation.y=r,l.rotation.z=c.tilt??0,l.rotation.x=c.pitch??0,this.root.add(l),this.tmp.push({o:l,t:0,life:c.life??.3,free:this.slashFree,f:(e,t)=>{t.material.uniforms.k.value=e}}),l}decal(e,t,n,r,i,a,o,s,c=1,l=1){let u=this.decFree.pop();u||(u=_b(new cd(new fp(2,2).rotateX(-Math.PI/2).rotateY(Math.PI),o8.clone())),u.material.uniforms.uTime=G.uTime,u.frustumCulled=!1);let d=u.material.uniforms;d.ty.value=e,d.c.value.set(s),d.al.value=c,d.asp.value=i/r,d.ang.value=l,d.k.value=0,d.seed.value=i8(20),u.position.set(t,e===s8.pool||e===s8.scorch?.025:.05,n),u.scale.set(r,1,i),u.rotation.y=a,u.renderOrder=e===s8.pool||e===s8.scorch?0:2,this.root.add(u);let f={o:u,t:0,life:o,dead:!1};return this.decals.push(f),f}strip(e,t,n,r,i,a,o,s,c=1){return this.decal(e,t+Math.sin(r)*i/2,n+Math.cos(r)*i/2,a,i/2,r,o,s,c)}bolt(e,t,n,r,i,a,o,s=.16,c=.18){let l=this.boltFree.pop();l||(l=_b(new cd(new ml,new nm({...e8,side:2,uniforms:{c:{value:new H},k:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform vec3 c;uniform float k;void main(){float d=abs(u.y-.5)*2.;float w=1.-k;float a=smoothstep(w,w*.3,d);if(a<.01)discard;gl_FragColor=vec4(mix(c*1.6,vec3(1.9),smoothstep(w*.4,w*.1,d))*a,a*.4);}`}))),l.frustumCulled=!1,l.renderOrder=8);let u=[],d=[],f=[],p=Math.hypot(r-e,a-n,i-t)||1,m=-(a-n)/p,h=(r-e)/p,g=Math.abs(i-t)>Math.hypot(r-e,a-n);for(let o=0;o<=9;o++){let c=o/9,l=o&&o<9?i8(-1,1)*Math.min(.5,p*.12):0,_=g?l:m*l,v=g?0:h*l,y=s*(1+i8(.5)),b=e+(r-e)*c+_,x=t+(i-t)*c+(g?0:Math.abs(l)*.4),S=n+(a-n)*c+v,C=g?y:m*y,w=g?0:h*y,T=g?0:y*.55*Math.abs(m);if(u.push(b-C,x-T,S-w,b+C,x+T,S+w),d.push(c,0,c,1),o<9){let e=o*2;f.push(e,e+1,e+2,e+1,e+3,e+2)}}l.geometry.dispose(),l.geometry=new ml,l.geometry.setAttribute(`position`,new el(u,3)),l.geometry.setAttribute(`uv`,new el(d,2)),l.geometry.setIndex(f),l.material.uniforms.c.value.set(o),this.root.add(l),this.tmp.push({o:l,t:0,life:c,free:this.boltFree,f:(e,t)=>{t.material.uniforms.k.value=e}})}pillar(e,t,n,r,i,a=.5){let o=this.pilFree.pop();o||(o=_b(new cd(new dp(1,1,1,24,1,!0).translate(0,.5,0),new nm({...e8,side:2,uniforms:{c:{value:new H},k:{value:0},uTime:G.uTime},vertexShader:`varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);f=abs(n.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 u;varying float f;uniform vec3 c;uniform float k,uTime;${ib} void main(){float n=vn(vec2(u.x*22.,u.y*3.-uTime*6.));float a=(1.-u.y)*(.25+.75*step(.5,n))*smoothstep(1.,.5,k)*f;a+=pow(f,4.)*(1.-u.y)*.5*(1.-k);if(a<.01)discard;gl_FragColor=vec4(c*2.*a,a*.12);}`}))),o.frustumCulled=!1,o.renderOrder=5),o.material.uniforms.c.value.set(i),o.position.set(e,0,t),this.root.add(o),this.tmp.push({o,t:0,life:a,free:this.pilFree,f:(e,t)=>{t.material.uniforms.k.value=e;let i=n*(e<.12?e/.12:1-(e-.12)*.7);t.scale.set(Math.max(.01,i),r,Math.max(.01,i))}})}update(e){let t=this.spr;t.begin();for(let n=this.parts.length-1;n>=0;n--){let r=this.parts[n];r.t+=e;let i=r.t/r.life;if(i>=1){this.parts[n]=this.parts[this.parts.length-1],this.parts.pop();continue}let a=Math.exp(-r.drag*e);r.vx*=a,r.vz*=a,r.vy=r.vy*a-r.grav*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<.04&&r.grav>0&&(r.y=.04,r.vy*=-.35),r.rot+=r.vr*e;let o=r.s0+(r.s1-r.s0)*(r.shape===K.puff?Math.sqrt(i):i),s=r.shape===K.streak?Math.atan2(r.vy*.62-r.vz*.79,r.vx):r.rot;t.put(r.x,r.y,r.z,o,s,r.asp,r.shape,r.al*(r.shape===K.puff?1:1-i*i),r.r,r.g,r.b,r.shape===K.puff?i*.9+.02:r.seed)}t.end();for(let t=this.tmp.length-1;t>=0;t--){let n=this.tmp[t];n.t+=e,n.t>=n.life?(this.root.remove(n.o),n.free.push(n.o),this.tmp.splice(t,1)):n.f?.(n.t/n.life,n.o)}for(let t=this.decals.length-1;t>=0;t--){let n=this.decals[t];n.t+=e,n.t>=n.life||n.dead?(n.dead=!0,this.root.remove(n.o),this.decFree.push(n.o),this.decals.splice(t,1)):n.o.material.uniforms.k.value=n.hold?.5:n.t/n.life}for(let t=this.lights.length-1;t>=0;t--){let n=this.lights[t];n.t+=e,n.t>=n.life&&this.lights.splice(t,1)}this.shakeAmt*=Math.exp(-7*e)}clear(){for(let e of this.decals)e.dead=!0,this.root.remove(e.o),this.decFree.push(e.o);this.decals=[],this.parts=[],this.lights=[]}},l8=class{scene;list=[];constructor(e){this.scene=e}add(e,t,n=.32){let r=new co,i=new nm({...e8,uniforms:{c:{value:new H(t)},k:{value:0}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
varying float f;void main(){
      #include <beginnormal_vertex>
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      vec4 mv=modelViewMatrix*vec4(transformed,1.);f=1.-abs(dot(normalize(normalMatrix*objectNormal),normalize(mv.xyz)));gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying float f;uniform vec3 c;uniform float k;void main(){float a=(.18+f*.9)*(1.-k)*(1.-k);gl_FragColor=vec4(c*a*1.3,a*.25);}`});e.traverse(e=>{if(!e.isSkinnedMesh||e.material.polygonOffset)return;let t=new tf(e.geometry,i),n=new sf(e.skeleton.bones,e.skeleton.boneInverses);n.update(),n.update=()=>{},t.bind(n,e.bindMatrix),t.frustumCulled=!1,r.add(t)}),r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),_b(r),this.scene.add(r),this.list.push({g:r,t:0,life:n,m:i})}update(e){for(let t=this.list.length-1;t>=0;t--){let n=this.list[t];n.t+=e,n.m.uniforms.k.value=n.t/n.life,n.t>=n.life&&(this.scene.remove(n.g),n.m.dispose(),n.g.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()}),this.list.splice(t,1))}}},u8=[`#ffe4d6`,`#ffd3b8`,`#f3b994`,`#dc9a6c`,`#b87447`,`#8a5233`,`#5f3826`,`#b9c8f2`],d8=[`#2b2540`,`#5a3a2e`,`#a8623a`,`#f2c25c`,`#fff1d6`,`#d83a4a`,`#ff8fb0`,`#8f63e0`,`#4a7df0`,`#3fc6c0`,`#6fd06a`,`#cfd6ee`],f8=[`#e0484f`,`#f08a2c`,`#f5c93a`,`#4fc46a`,`#2fc3c9`,`#3f82f5`,`#9a62f0`,`#f26fb5`,`#8a5a3c`,`#7d88a8`],p8=[`#fff3e2`,`#353152`,`#c8323f`,`#f0763b`,`#f2bf4a`,`#5cae5c`,`#1f8a86`,`#2f6fd6`,`#6a48c0`,`#e271a5`,`#7a4f3a`,`#8d99bd`],m8=[`spiky`,`messy`,`bob`,`ponytail`,`twintails`,`long`,`topknot`,`braid`,`none`],h8=[`wanderer`,`ronin`,`vanguard`,`moonweaver`],g8=[`none`,`horns`,`catears`,`witchhat`,`halo`,`foxmask`],_8=[`none`,`scarf`,`cape`],ex={name:`Aki`,hair:0,hairCol:11,skin:1,eyes:0,eyeCol:0,mouth:0,mark:0,fit:0,pri:1,sec:0,acc:2,head:0,back:1},tx=(e=`Aki`)=>{let t=e=>Math.floor(Math.random()*e);return{name:e,hair:t(8),hairCol:t(12),skin:t(7),eyes:t(5),eyeCol:t(10),mouth:t(5),mark:Math.random()<.5?0:t(6),fit:t(4),pri:t(12),sec:t(12),acc:t(12),head:Math.random()<.5?0:t(6),back:t(3)}},nx=(e,t)=>{let n=new H(e),r={h:0,s:0,l:0};return n.getHSL(r),n.setHSL((r.h+(t<0?.96:.02))%1,Math.min(1,r.s*1.08),Math.max(0,Math.min(1,r.l+t))),`#`+n.getHexString()};function rx(e,t,n){e.clearRect(0,0,512,512),e.lineCap=`round`,e.lineJoin=`round`;let r=`#2a1a33`,i=f8[t.eyeCol],a=u8[t.skin],o=d8[t.hairCol],s=nx(a,-.13);for(let t of[-1,1]){e.save(),e.translate(256+t*142,372),e.scale(1,.55);let n=e.createRadialGradient(0,0,4,0,0,40);n.addColorStop(0,`rgba(255,96,110,.55)`),n.addColorStop(1,`rgba(255,96,110,0)`),e.fillStyle=n,e.beginPath(),e.arc(0,0,40,0,7),e.fill(),e.restore()}if(t.mark===1){e.strokeStyle=`#d23a48`,e.lineWidth=9;for(let t of[-1,1])for(let n=0;n<2;n++)e.beginPath(),e.moveTo(256+t*178,352+n*24),e.lineTo(256+t*132,360+n*20),e.stroke()}if(t.mark===2&&(e.strokeStyle=`#b0525c`,e.lineWidth=8,e.beginPath(),e.moveTo(330,196),e.lineTo(392,408),e.stroke()),t.mark===3&&(e.fillStyle=`#ffd36b`,e.beginPath(),e.arc(256,158,24,.6,5.4),e.arc(266,158,18,5.2,.8,!0),e.fill()),t.mark===4){e.fillStyle=nx(a,-.2);for(let[t,n]of[[-88,356],[-66,368],[-108,366],[88,356],[66,368],[108,366]])e.beginPath(),e.arc(256+t,n,5,0,7),e.fill()}if(t.mark===5){e.fillStyle=`#4fd2e8`;for(let t of[-1,1])e.beginPath(),e.moveTo(256+t*108,362),e.quadraticCurveTo(256+t*124,390,256+t*108,398),e.quadraticCurveTo(256+t*92,390,256+t*108,362),e.fill()}for(let a of[-1,1]){e.save(),e.translate(256+a*101,288),e.scale(a,1);let s=t.eyes,c=[47,48,47,46,51][s],l=[62,47,42,56,67][s];if(e.strokeStyle=e.fillStyle=r,n===`blink`||n===`happy`)e.lineWidth=13,e.beginPath(),n===`happy`?(e.moveTo(-c*.85,18),e.quadraticCurveTo(0,-44,c*.95,16)):(e.moveTo(-c*.9,12),e.quadraticCurveTo(0,40,c,6)),e.stroke();else if(n===`hurt`)e.lineWidth=14,e.beginPath(),e.moveTo(c*.8,-28),e.lineTo(-c*.5,6),e.lineTo(c*.8,36),e.stroke();else{let t=s===1||s===3,n=-l,o=t?12:s===2?-4:3;e.save(),e.beginPath(),e.moveTo(-c,8+o*.4),e.bezierCurveTo(-c*.8,n*(s===2?.8:1.05),c*.55,n*1.12-o*.4,c*1.02,-6-o),e.bezierCurveTo(c*.95,l*.75,c*.35,l*.98,0,l*.95),e.bezierCurveTo(-c*.45,l*.92,-c*.9,l*.6,-c,8+o*.4),e.closePath(),e.fillStyle=`#fffdfb`,e.fill(),e.clip(),e.fillStyle=`rgba(120,96,160,.38)`,e.fillRect(-60,n*1.2,130,l*.62);let u=c*.74,d=l*.9,f=e.createLinearGradient(0,-d,0,d);if(f.addColorStop(0,nx(i,-.36)),f.addColorStop(.42,nx(i,-.08)),f.addColorStop(1,nx(i,.2)),e.fillStyle=nx(i,-.42),e.beginPath(),e.ellipse(0,2,u,d,0,0,7),e.fill(),e.fillStyle=f,e.beginPath(),e.ellipse(0,3,u-5,d-5,0,0,7),e.fill(),e.fillStyle=nx(i,-.46),e.beginPath(),s===3?e.ellipse(0,0,u*.16,d*.62,0,0,7):e.ellipse(0,-2,u*.42,d*.44,0,0,7),e.fill(),e.fillStyle=nx(i,.3),e.globalAlpha=.75,e.beginPath(),e.ellipse(0,d*.56,u*.58,d*.22,0,0,7),e.fill(),e.globalAlpha=1,e.fillStyle=`#fff`,e.beginPath(),e.ellipse(-u*.36*a,-d*.42,u*.34,d*.27,-.3,0,7),e.fill(),e.beginPath(),e.arc(u*.4*a,d*.34,u*.16,0,7),e.fill(),s===4){e.translate(u*.3*a,-d*.1),e.beginPath();for(let t=0;t<8;t++){let n=t%2?4:13;e.lineTo(Math.cos(t*.785)*n,Math.sin(t*.785)*n)}e.fill()}e.restore(),e.fillStyle=r,e.beginPath(),e.moveTo(-c-2,10+o*.4),e.bezierCurveTo(-c*.82,n*(s===2?.8:1.08)-2,c*.55,n*1.16-o*.4,c*1.05,-6-o),e.lineTo(c*1.36,-20-o*1.6),e.bezierCurveTo(c*.85,n*1.42-o*.5,-c*.55,n*1.42,-c-2,10+o*.4),e.fill(),e.strokeStyle=r,e.lineWidth=5,e.beginPath(),e.moveTo(c*.85,l*.5),e.quadraticCurveTo(c*.4,l*.98,-c*.1,l*.97),e.stroke(),(s===4||s===0)&&(e.lineWidth=6,e.beginPath(),e.moveTo(c*1.05,-2),e.lineTo(c*1.36,8),e.stroke())}e.strokeStyle=nx(o,-.18),e.lineWidth=11,e.beginPath();let u=+(n===`fierce`||s===1),d=-l-32;n===`hurt`?(e.moveTo(-c*.7,d-8),e.lineTo(c*.8,d+14)):(e.moveTo(-c*.75,d+6+u*14),e.quadraticCurveTo(c*.2,d-12-u*2,c*.98,d+6-u*6)),e.stroke(),e.restore()}e.strokeStyle=s,e.lineWidth=6,e.beginPath(),e.moveTo(253,356),e.lineTo(259,360),e.stroke(),e.strokeStyle=`#7a2f3f`,e.fillStyle=`#a63b4c`,e.lineWidth=8,e.beginPath();let c=n===`hurt`?9:n===`happy`?1:t.mouth;c===0?(e.moveTo(232,408),e.quadraticCurveTo(256,425,280,408),e.stroke()):c===1?(e.moveTo(226,404),e.quadraticCurveTo(256,412,286,404),e.quadraticCurveTo(278,442,256,442),e.quadraticCurveTo(234,442,226,404),e.fill(),e.stroke()):c===2?(e.moveTo(236,412),e.lineTo(276,412),e.stroke()):c===3?(e.moveTo(232,414),e.quadraticCurveTo(262,422,288,400),e.stroke(),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(266,416),e.lineTo(280,410),e.lineTo(276,428),e.fill()):(c===4?(e.moveTo(230,408),e.quadraticCurveTo(243,426,256,410),e.quadraticCurveTo(269,426,282,408)):(e.ellipse(256,416,17,21,0,0,7),e.fill()),e.stroke())}function ix(e,t){let n=e.clone(),r=e.attributes.aCol.array,i=e.attributes.aPar.array,a=new Uint8Array(r),o=[null,u8[t.skin],d8[t.hairCol],p8[t.pri],p8[t.sec],p8[t.acc]].map(e=>e?[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)):null);for(let e=0;e<a.length;e+=4){let t=o[i[e+3]];if(t)for(let n=0;n<3;n++)a[e+n]=r[e+n]*t[n]/255}return n.setAttribute(`aCol`,new hc(a,4,!0)),n}var ax=class{group=new co;rig;fx=eb({rim:1});look;handR=new co;handL=new co;parts=[];cv={};fm;expr=`idle`;constructor(e){this.look=e,this.rig=h6(`hero_head`),this.group.add(this.rig.root),this.rig.b.handR.add(this.handR),this.rig.b.handL.add(this.handL),this.setLook(e)}setLook(e){this.look={...e};for(let e of this.parts)this.group.remove(e),e.geometry?.dispose();this.parts=[];let t=[`hero_head`,`fit_`+h8[e.fit]],n=g8[e.head];m8[e.hair]!==`none`&&t.push(`hair_`+m8[e.hair]),n!==`none`&&t.push(`acc_`+n),e.back&&t.push(`back_`+_8[e.back]);for(let n of t){let t=new tf(ix(m6(n),e),sb);t.bind(this.rig.skel,new mi),t.frustumCulled=!1,ub(t,this.fx),this.group.add(t),this.parts.push(t)}for(let e in this.cv)this.cv[e].dispose();this.cv={};for(let t of[`idle`,`blink`,`hurt`,`happy`,`fierce`]){let n=document.createElement(`canvas`);n.width=n.height=512,rx(n.getContext(`2d`),e,t);let r=new op(n);r.anisotropy=4,r.flipY=!1,r.premultiplyAlpha=!0,this.cv[t]=r}this.fm=(e=>new nm({uniforms:{...G,map:{value:e},uFlash:{value:0},uDis:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`#include <common>
#include <skinning_pars_vertex>
varying vec2 vUv;varying vec3 vN;void main(){vUv=uv;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vN=normalize(mat3(modelMatrix)*objectNormal);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(transformed,1.);}`,fragmentShader:`varying vec2 vUv;varying vec3 vN;uniform sampler2D map;uniform vec3 uSun,uSunCol,uShade;uniform float uFlash,uDis,uDark;void main(){vec4 c=texture2D(map,vUv);if(c.a<.02||uDis>.3)discard;c.rgb=pow(c.rgb/max(c.a,.001),vec3(2.2));float l=smoothstep(.4,.55,dot(normalize(vN),uSun)*.5+.5);c.rgb*=mix(vec3(.72,.68,.86),vec3(1.05),l)*(1.-uDark*.55);c.rgb=mix(c.rgb,vec3(1.6),uFlash);gl_FragColor=c;}`}))(this.cv.idle);let r=new tf(m6(`hero_face`).clone(),this.fm);r.bind(this.rig.skel,new mi),r.frustumCulled=!1,r.renderOrder=1,r.onBeforeRender=()=>{this.fm.uniforms.uFlash.value=this.fx.flash,this.fm.uniforms.uDis.value=this.fx.dis},this.group.add(r),this.parts.push(r),this.expr=`idle`}setExpr(e){e!==this.expr&&(this.expr=e,this.fm.uniforms.map.value=this.cv[e])}},ox=`moonfray-save-1`,sx=()=>({v:1,look:{...ex},silk:0,meta:{},arts:{nova:1},art:`nova`,wclass:`kt`,fray:0,frayMax:0,seen:[],knots:[],weapons:[],best:0,runs:0,wins:0,fresh:!0,lang:``,music:.7,sound:.8,quality:`auto`,shake:!0,numbers:!0,autoaim:!1}),q=sx();function cx(){try{localStorage.setItem(ox,JSON.stringify(q))}catch{}}var lx=(e,t)=>{q[e].includes(t)||(q[e].push(t),cx())},ux=null,dx,fx,px=new Map,mx=new Map,hx=null,gx=``,_x=`swing1.swing2.heavy.hit1.hit2.crit.kill.hurt.dodge.arrow.orb.boom.coin.silk.heal.level.pick.click.open.gate.block.freeze.zap.warn.roar.dash.magic.star.knot.die.win.shot.slam.perfect`.split(`.`),e5={camp:3840/76,moss:3840/126,forge:3840/116,palace:4320/138,boss:25.6};async function t5(){if(ux)ux.state===`suspended`&&ux.resume();else try{ux=new AudioContext,dx=ux.createGain(),fx=ux.createGain();let e=ux.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,dx.connect(e),fx.connect(e),e.connect(ux.destination),n5(),document.addEventListener(`visibilitychange`,()=>document.hidden?ux.suspend():ux.resume());let t=async e=>{try{let t=await fetch(`./audio/${e}.mp3`);px.set(e,await ux.decodeAudioData(await t.arrayBuffer())),e===gx&&r5(gx)}catch{}};_x.forEach(t),[`camp`,`moss`,`forge`,`palace`,`boss`].forEach(t)}catch{ux=null}}function n5(){ux&&(dx.gain.value=q.music*.55,fx.gain.value=q.sound*.8)}function J(e,t=1,n=1,r=.035){let i=px.get(e);if(!ux||!i||q.sound<=0)return;let a=ux.currentTime;if(a-(mx.get(e)??-1)<r)return;mx.set(e,a);let o=ux.createBufferSource(),s=ux.createGain();o.buffer=i,o.playbackRate.value=n*(1+(Math.random()-.5)*.09),s.gain.value=t,o.connect(s),s.connect(fx),o.start()}function r5(e){gx=e;let t=px.get(e);if(!ux||hx&&hx.name===e)return;let n=ux.currentTime;if(hx&&=(hx.g.gain.linearRampToValueAtTime(0,n+.8),hx.src.stop(n+.9),null),!t)return;let r=ux.createBufferSource(),i=ux.createGain();r.buffer=t,r.loop=!0,r.loopStart=.1,r.loopEnd=.1+e5[e],i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(1,n+1.2),r.connect(i),i.connect(dx),r.start(),hx={src:r,g:i,name:e}}var i5=[`en`,`de`,`tr`],a5=0,o5=e=>{a5=Math.max(0,i5.indexOf(e)),document.documentElement.lang=e},Y=e=>e[a5],s5={tagline:[`The moon is coming undone. Go and mend it.`,`Der Mond löst sich auf. Geh und flicke ihn.`,`Ay çözülüyor. Git ve onar.`],start:[`Tap to begin`,`Tippen zum Starten`,`Başlamak için dokun`],startk:[`Click or press any key`,`Klicken oder Taste drücken`,`Tıkla ya da bir tuşa bas`],loading:[`Threading the needle`,`Faden wird eingefädelt`,`İğneye iplik geçiriliyor`],descend:[`Descend`,`Hinabsteigen`,`Aşağı in`],loom:[`Loom`,`Webstuhl`,`Dokuma Tezgâhı`],arts:[`Arts`,`Künste`,`Sanatlar`],look:[`Appearance`,`Aussehen`,`Görünüm`],codex:[`Codex`,`Kodex`,`Kodeks`],settings:[`Settings`,`Einstellungen`,`Ayarlar`],back:[`Back`,`Zurück`,`Geri`],loomInfo:[`Woven once, kept forever.`,`Einmal gewebt, für immer dein.`,`Bir kez dokunur, sonsuza dek senin.`],artInfo:[`Take one art into every run. Strengthen it with moon silk.`,`Nimm eine Kunst mit in jeden Lauf. Stärke sie mit Mondseide.`,`Her tura bir sanat götür. Ay ipeğiyle güçlendir.`],equip:[`Equip`,`Ausrüsten`,`Kuşan`],equipped:[`Equipped`,`Ausgerüstet`,`Kuşanıldı`],unlock:[`Unlock`,`Freischalten`,`Aç`],upgrade:[`Strengthen`,`Verstärken`,`Güçlendir`],maxed:[`Complete`,`Vollendet`,`Tamamlandı`],level:[`Level`,`Stufe`,`Seviye`],choose:[`Choose your weapon`,`Wähle deine Waffe`,`Silahını seç`],chooseInfo:[`You start with a simple one. Better ones wait below.`,`Du startest mit einer einfachen. Bessere warten unten.`,`Basit bir silahla başlarsın. Daha iyileri aşağıda.`],begin:[`Begin the run`,`Lauf beginnen`,`Turu başlat`],power:[`Damage`,`Schaden`,`Hasar`],tempo:[`Speed`,`Tempo`,`Hız`],reach:[`Reach`,`Reichweite`,`Menzil`],guard:[`Guard`,`Schutz`,`Savunma`],skill:[`Weapon skill`,`Waffenfähigkeit`,`Silah yeteneği`],fray:[`Fray`,`Riss`,`Yırtık`],frayInfo:[`Tougher enemies, more silk`,`Stärkere Gegner, mehr Seide`,`Daha güçlü düşman, daha çok ipek`],pick:[`Pick a thread`,`Wähle einen Faden`,`Bir iplik seç`],reroll:[`Reroll`,`Neu würfeln`,`Yeniden çek`],skip:[`Skip for 10 coins`,`Überspringen für 10 Münzen`,`10 altın için geç`],ties:[`Ties a knot`,`Knüpft einen Knoten`,`Düğüm atar`],knot:[`Knot tied`,`Knoten geknüpft`,`Düğüm atıldı`],take:[`Take`,`Nehmen`,`Al`],buy:[`Buy`,`Kaufen`,`Satın al`],open:[`Open`,`Öffnen`,`Aç`],swap:[`Swap`,`Tauschen`,`Değiştir`],pray:[`Offer`,`Opfern`,`Adak ver`],next:[`Step through`,`Hindurchgehen`,`İçinden geç`],current:[`Now`,`Aktuell`,`Şimdiki`],altarT:[`Blood altar`,`Blutaltar`,`Kan sunağı`],altarD:[`Give 30% of your maximum health for an epic thread.`,`Gib 30 % deiner maximalen Lebenspunkte für einen epischen Faden.`,`Destansı bir iplik için azami canının %30’unu ver.`],heal:[`Warm tea`,`Warmer Tee`,`Sıcak çay`],healD:[`Heals 40 health.`,`Heilt 40 Lebenspunkte.`,`40 can iyileştirir.`],whet:[`Whetstone`,`Wetzstein`,`Bileği taşı`],whetD:[`Your weapon deals 20% more damage.`,`Deine Waffe macht 20 % mehr Schaden.`,`Silahın %20 fazla hasar verir.`],mystery:[`Thread`,`Faden`,`İplik`],poor:[`Not enough coins`,`Zu wenig Münzen`,`Yeterli altın yok`],poorS:[`Not enough silk`,`Zu wenig Seide`,`Yeterli ipek yok`],cleared:[`Room cleared`,`Raum geräumt`,`Oda temizlendi`],f0:[`Mossveil Cloister`,`Kloster Moosschleier`,`Yosunperde Manastırı`],f1:[`Ember Foundry`,`Glutschmiede`,`Kor Dökümhanesi`],f2:[`Frayed Moon Palace`,`Zerfranster Mondpalast`,`Yıpranmış Ay Sarayı`],floor:[`Floor`,`Ebene`,`Kat`],bramble:[`Old Bramble`,`Alter Dornbart`,`Yaşlı Diken`],smelter:[`The Twin Smelters`,`Die Schmelzzwillinge`,`İkiz Dökümcüler`],marionettist:[`The Marionettist`,`Der Marionettist`,`Kuklacı`],toad:[`Mother Morel`,`Mutter Morchel`,`Kuzugöbeği Ana`],colossus:[`The Forge Colossus`,`Der Schmiedekoloss`,`Ocak Devi`],weaver:[`Selene Unspun`,`Selene, die Entsponnene`,`Çözülen Selene`],toadS:[`She who swallowed the light`,`Die das Licht verschluckte`,`Işığı yutan`],colossusS:[`It hammers a sky of iron`,`Er hämmert einen Himmel aus Eisen`,`Demirden bir gök döver`],weaverS:[`The last hand on the thread`,`Die letzte Hand am Faden`,`İpliği tutan son el`],brambleS:[`Grudge with roots`,`Ein Groll mit Wurzeln`,`Kök salmış kin`],smelterS:[`One rests, one burns`,`Einer ruht, einer brennt`,`Biri dinlenir, biri yanar`],marionettistS:[`Every string has two ends`,`Jede Schnur hat zwei Enden`,`Her ipin iki ucu vardır`],dead:[`Unravelled`,`Aufgetrennt`,`Çözüldün`],won:[`The moon holds`,`Der Mond hält`,`Ay dayandı`],deadI:[`The silk you gathered stays with you.`,`Die gesammelte Seide bleibt dir.`,`Topladığın ipek sende kalır.`],wonI:[`For one more night the sky stays whole. Fray {n} is open.`,`Noch eine Nacht bleibt der Himmel ganz. Riss {n} ist offen.`,`Gökyüzü bir gece daha bütün kaldı. Yırtık {n} açıldı.`],time:[`Time`,`Zeit`,`Süre`],kills:[`Defeated`,`Besiegt`,`Yenilen`],rooms:[`Rooms`,`Räume`,`Odalar`],gained:[`Moon silk`,`Mondseide`,`Ay ipeği`],camp:[`Back to camp`,`Zurück zum Lager`,`Kampa dön`],again:[`Run again`,`Neuer Lauf`,`Yeni tur`],best:[`Best floor`,`Beste Ebene`,`En iyi kat`],paused:[`Paused`,`Pause`,`Duraklatıldı`],resume:[`Continue`,`Weiter`,`Devam`],giveup:[`Give up run`,`Lauf aufgeben`,`Turu bırak`],threads:[`Threads`,`Fäden`,`İplikler`],knots:[`Knots`,`Knoten`,`Düğümler`],none:[`Nothing woven yet`,`Noch nichts gewebt`,`Henüz bir şey dokunmadı`],weapons:[`Weapons`,`Waffen`,`Silahlar`],name:[`Name`,`Name`,`İsim`],hair:[`Hair`,`Frisur`,`Saç`],hairCol:[`Hair colour`,`Haarfarbe`,`Saç rengi`],skin:[`Skin`,`Haut`,`Ten`],eyes:[`Eyes`,`Augen`,`Gözler`],eyeCol:[`Eye colour`,`Augenfarbe`,`Göz rengi`],mouth:[`Mouth`,`Mund`,`Ağız`],mark:[`Markings`,`Zeichen`,`İşaret`],fit:[`Outfit`,`Kleidung`,`Kıyafet`],pri:[`Main colour`,`Hauptfarbe`,`Ana renk`],sec:[`Second colour`,`Zweitfarbe`,`İkinci renk`],acc:[`Accent`,`Akzent`,`Vurgu`],head:[`Headwear`,`Kopfschmuck`,`Başlık`],backI:[`Back`,`Rücken`,`Sırt`],random:[`Surprise me`,`Überrasch mich`,`Şaşırt beni`],done:[`Done`,`Fertig`,`Tamam`],face:[`Face`,`Gesicht`,`Yüz`],body:[`Outfit`,`Kleidung`,`Kıyafet`],lang:[`Language`,`Sprache`,`Dil`],music:[`Music`,`Musik`,`Müzik`],sound:[`Sound`,`Effekte`,`Ses`],quality:[`Graphics`,`Grafik`,`Grafik`],low:[`Low`,`Niedrig`,`Düşük`],medium:[`Medium`,`Mittel`,`Orta`],high:[`High`,`Hoch`,`Yüksek`],shake:[`Screen shake`,`Bildwackeln`,`Ekran sarsıntısı`],numbers:[`Damage numbers`,`Schadenszahlen`,`Hasar sayıları`],autoaim:[`Auto aim with mouse`,`Zielhilfe mit Maus`,`Fareyle otomatik nişan`],on:[`On`,`An`,`Açık`],off:[`Off`,`Aus`,`Kapalı`],reset:[`Delete progress`,`Fortschritt löschen`,`İlerlemeyi sil`],resetQ:[`Tap again to delete everything`,`Noch mal tippen, um alles zu löschen`,`Her şeyi silmek için tekrar dokun`],helpT:[`Drag anywhere to move. Attacks are automatic.`,`Irgendwo ziehen zum Laufen. Angriffe laufen automatisch.`,`Hareket için sürükle. Saldırılar otomatik.`],helpK:[`WASD move · Mouse aim · Space dodge · Q art · E weapon skill · F interact`,`WASD laufen · Maus zielen · Leertaste ausweichen · Q Kunst · E Waffenfähigkeit · F benutzen`,`WASD hareket · Fare nişan · Boşluk kaçın · Q sanat · E silah yeteneği · F etkileşim`],dodge:[`Dodge`,`Ausweichen`,`Kaçın`],art:[`Art`,`Kunst`,`Sanat`],undiscovered:[`Not found yet`,`Noch nicht gefunden`,`Henüz bulunmadı`],perfect:[`Perfect`,`Perfekt`,`Kusursuz`],blocked:[`Block`,`Block`,`Blok`],hearts:[`Health`,`Leben`,`Can`]},X=(e,t)=>{let n=s5[e]?.[a5]??e;if(t)for(let e in t)n=n.replace(`{${e}}`,String(t[e]));return n},c5={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]},l5={n:`s`,s:`n`,e:`w`,w:`e`},u5=class{s;constructor(e){this.s=e,this.s=(e*48271+11)%0x7fffffff||1}f(){return(this.s=this.s*48271%0x7fffffff)/0x7fffffff}r(e,t){return e+this.f()*(t-e)}i(e){return Math.floor(this.f()*e)}pick(e){return e[this.i(e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){let n=this.i(t+1);[e[t],e[n]]=[e[n],e[t]]}return e}},d5=(e,t=1)=>new H(e).multiplyScalar(t),f5=[{p:`m`,sun:[1.22,1.12,.84],shade:[.34,.46,.64],amb:[.05,.09,.1],fog:`#0f3a42`,cookie:.7,rim:[1,1.05,.85],vig:`#04161c`,sat:1.14,dir:[-.5,.8,.42],solid:[[`m_column`,.55],[`m_statue`,.5],[`m_mushroom`,.55],[`m_log`,.75]],small:[`m_flowers`,`m_flowers`,`m_rubble`],edge:[[`m_bush0`,.5],[`m_bush1`,.5],[`m_mushroom`,.5],[`m_lamp`,.2]],light:{m_lamp:[`#ffc870`,4.2,1.33],m_mushroom:[`#5ae0d0`,3,.9],m_statue:[`#8affd8`,3,1.3]}},{p:`e`,sun:[1.18,.84,.68],shade:[.46,.3,.54],amb:[.13,.055,.05],fog:`#3a1220`,cookie:0,rim:[1.3,.75,.5],vig:`#180410`,sat:1.16,dir:[.42,.85,.38],solid:[[`e_column`,.55],[`e_anvil`,.55],[`e_crystal`,.55],[`e_gear`,.65],[`e_brazier`,.42]],small:[`e_rocks`,`e_rocks`],edge:[[`e_barrel`,.4],[`e_crate`,.5],[`e_brazier`,.42],[`e_crystal`,.5]],light:{e_brazier:[`#ff8a30`,4.6,1.1],e_crystal:[`#ff6a30`,3.6,.7],e_column:[`#ff9a40`,3.4,2.2]}},{p:`p`,sun:[.95,.92,1.08],shade:[.4,.34,.74],amb:[.07,.06,.14],fog:`#1c1450`,cookie:.28,rim:[1,.95,1.35],vig:`#07041c`,sat:1.12,dir:[-.42,.84,.4],solid:[[`p_column`,.55],[`p_spool`,.5],[`p_crystal`,.55],[`p_loom`,.8]],small:[`p_books`,`p_books`],edge:[[`p_vase`,.35],[`p_lamp`,.25],[`p_crystal`,.5],[`p_spool`,.5]],light:{p_lamp:[`#ffe0a0`,4.4,1.55],p_crystal:[`#9a80ff`,3.4,.8]}}],p5=new nm({uniforms:G,vertexShader:`varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`precision highp float;varying vec3 w;uniform vec3 uFog;uniform float uTime,uDark;${ib}void main(){float a=fbm(w.xz*.12+vec2(uTime*.04,uTime*.015)),b=fbm(w.xz*.3-vec2(uTime*.05,0.)+a*2.);float s=smoothstep(.42,.46,a)*.35+smoothstep(.55,.58,b)*.35+smoothstep(.66,.68,b)*.3;gl_FragColor=vec4(uFog*(1.+s*1.1)*(1.-uDark*.7),1.);}`}),m5=new nm({uniforms:{...G,a:{value:new H},b:{value:new H}},side:2,vertexShader:`attribute vec4 iP;varying float h;varying vec3 w;varying float s;uniform float uTime;uniform vec3 uHero;${ib}void main(){h=position.y;s=iP.w;float c=cos(iP.w*40.),n=sin(iP.w*40.);vec3 q=position*vec3(1.,.7+.6*fract(iP.w*7.),1.)*iP.y;q.xz=vec2(q.x*c-q.z*n,q.x*n+q.z*c);w=vec3(iP.x,0.,iP.z)+q;float g=vn(iP.xz*.5+uTime*.9)-.4;w.x+=g*h*h*.34;w.z+=g*h*h*.14;vec2 d=w.xz-uHero.xz;float l=length(d);w.xz+=d/max(l,.05)*max(0.,.75-l)*h*.9;w.y-=max(0.,.75-l)*h*.25;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`precision highp float;varying float h;varying vec3 w;varying float s;uniform vec3 a,b,uSunCol,uShade;uniform float uTime,uCookie,uDark;uniform vec4 uPL[8];uniform vec3 uPC[8];${ib}void main(){float c=mix(1.,smoothstep(.44,.5,fbm(w.xz*.42+vec2(uTime*.035,uTime*.02))+.06*sin(uTime*.7+w.x)),uCookie);vec3 k=mix(a,b,smoothstep(.25,.3,h)*.55+smoothstep(.62,.66,h)*.45)*(.85+.3*fract(s*13.));vec3 o=k*mix(uShade,uSunCol,c*smoothstep(.0,.4,h))*(1.-uDark*.88);for(int i=0;i<8;i++){float q=clamp(1.-distance(uPL[i].xyz,w)/uPL[i].w,0.,1.);o+=k*uPC[i]*q*q*.7;}gl_FragColor=vec4(o,1.);}`}),h5=class{node;v;fx;root=new co;cols=[];lights=[];doors=[];hx;hz;biome;spikes=[];lava=[];pools=[];geos=[];amb=0;constructor(e,t,n,r,i){this.node=e,this.v=n,this.fx=r;let a=this.biome=f5[t%3],o=new u5(e.seed),s=this.hx=e.hx,c=this.hz=e.hz,l=[],u=(e,t,n=0,r=1,i=0)=>new mi().compose(new B(e,i,t),new ur().setFromEuler(new oa(0,n,0)),new B(r,r,r)),d=(e,t,n,r=0,i=1,o)=>l.push({name:`${a.p}_${e}`,m:u(t,n,r,i),tint:o}),f=()=>{let e=o.r(.93,1.06);return new H(e*o.r(.98,1.02),e,e*o.r(.98,1.03))},p=o.i(3);for(let t=0;t<s;t++)for(let n=0;n<c;n++){let r=-s+1+t*2,i=-c+1+n*2,a=Math.abs(t-(s-1)/2),l=Math.abs(n-(c-1)/2),u=o.f()<.55?0:1;p===0&&a<.6&&l<.6&&(u=2),p===1&&a===l&&a%2==0&&(u=2),p===2&&a<.6&&(u=e.id%2?2:0),o.f()<.06&&(u=3),d(`floor`+u,r,i,o.i(4)*Math.PI/2,1,f())}let m=(e,t)=>{for(let n=0;n<e;n++)t(n)},h=()=>`wall`+(o.f()<.5?0:o.f()<.5?1:2);m(s,t=>{let n=-s+1+t*2,r=Math.abs(n)<.5;r&&e.doors.n!==void 0||d(h(),n,-c,0,1,f()),r&&e.doors.s!==void 0||d(`low`,n,c,Math.PI,1,f())}),m(c,t=>{let n=-c+1+t*2,r=Math.abs(n)<.5;r&&e.doors.w!==void 0||d(h(),-s,n,Math.PI/2,1,f()),r&&e.doors.e!==void 0||d(h(),s,n,-Math.PI/2,1,f())}),d(`column`,-s-.3,-c-.3,0,1.12),d(`column`,s+.3,-c-.3,0,1.12),d(`doorlow`,-s-.3+1.2,c+.3,Math.PI),d(`doorlow`,s+.3-1.2,c+.3,Math.PI);let g={n:[0,-c,0],s:[0,c,Math.PI],w:[-s,0,Math.PI/2],e:[s,0,-Math.PI/2]};for(let t of Object.keys(e.doors)){let[n,r,i]=g[t];d(t===`s`?`doorlow`:`door`,n,r,i);for(let e of[-2,0])d(`floor0`,n+(t===`w`?-1+e:t===`e`?1-e:0),r+(t===`n`?-1+e:t===`s`?1-e:0));let a=new co,o=ub(new cd(m6(`gate`),sb),eb({rim:.4}));a.add(o),a.position.set(n+(t===`w`?-.3:t===`e`?.3:0),-2.3,r+(t===`n`?-.3:t===`s`?.3:0)),a.rotation.y=i,t===`s`&&(o.scale.y=.45),this.root.add(a),this.doors.push({dir:t,x:n,z:r,to:e.doors[t],gate:a,k:0})}let _=(e,t,n=o.pick(a.solid),r=1)=>{Math.abs(e)<1.7&&Math.abs(t)>c-2.4||Math.abs(t)<1.7&&Math.abs(e)>s-2.4||(l.push({name:n[0],m:u(e,t,o.f()*6.28*(n[0].includes(`loom`)||n[0].includes(`anvil`)||n[0].includes(`statue`)?.06:1),r)}),this.cols.push({x:e,z:t,r:n[1]*r}),this.prop(n[0],e,t))};if(e.type===`fight`||e.type===`elite`){let n=e.type===`elite`?0:o.i(7),i=o.pick(a.solid),l=o.pick(a.solid),u=s*.5,d=c*.5;if(n===0)for(let e of[-1,1])for(let t of[-1,1])_(e*u,t*d,i);if(n===1){_(0,0,i,1.15);for(let e of[-1,1])for(let t of[-1,1])_(e*u*1.15,t*d*1.15,l)}if(n===2)for(let e of[-1,1])for(let t of[-1,0,1])_(e*u,t*d*1.15,t?i:l);if(n===3)for(let e=0;e<6;e++){let t=e/6*6.283+.5;_(Math.cos(t)*u*1.05,Math.sin(t)*d*1.05,e%2?i:l)}if(n===4)for(let e of[-1,1])for(let t of[-1,0,1])(t!==0||c>7)&&_(t*1.3+e*u*.7,e*d*.8,i);if(n===5)for(let e=0;e<5;e++)_(o.r(-s+2,s-2),o.r(-c+2.5,c-2.5));let f=(e,t,n)=>this.cols.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n);if(o.f()<.4)for(let[e,t]of o.pick([[[-1,0],[1,0]],[[0,-1],[0,1]],[[-1,-1],[1,1]]])){let n=e*s*.45,r=t*c*.45;f(n,r,.9)&&this.spike(n,r)}if(t%3==1&&o.f()<.55)for(let e of[-1,1]){let t=e*s*.28,n=-e*c*.26,i=o.r(.9,1.3);if(f(t,n,i)){this.lava.push({x:t,z:n,r:i});let e=r.decal(s8.pool,t,n,i,i,0,1e9,`#ff6a20`);e.hold=!0,this.pools.push(e),this.lights.push({x:t,y:.5,z:n,r:i*3.2,c:d5(`#ff6a20`,1.4),i:1,f:.2})}}}if(e.type===`boss`)for(let e of[-1,1])for(let t of[-1,1])_(e*(s-1.3),t*(c-1.5),a.solid[0]);let v=e.type===`boss`?6:5+o.i(4);for(let e=0;e<v;e++){let e=o.i(4),t=o.pick(a.edge),n=o.r(-s+.8,s-.8),r=o.r(-c+.8,c-.8);e===0&&(r=-c+.62),e===1&&(n=-s+.62),e===2&&(n=s-.62),e===3&&(r=c-.7,t[0].includes(`mush`)||t[0].includes(`spool`))||Math.abs(n)<1.9&&Math.abs(r)>c-1.5||Math.abs(r)<1.9&&Math.abs(n)>s-1.5||this.cols.some(e=>Math.hypot(e.x-n,e.z-r)<e.r+t[1]+.2)||(l.push({name:t[0],m:u(n,r,o.f()*6.28,o.r(.8,1.05))}),this.cols.push({x:n,z:r,r:t[1]*.85}),this.prop(t[0],n,r))}for(let e=0;e<8;e++){let e=o.r(-s+.8,s-.8),t=o.r(-c+.8,c-.8);Math.abs(e)+Math.abs(t)<4||this.cols.some(n=>Math.hypot(n.x-e,n.z-t)<n.r+.5)||l.push({name:o.pick(a.small),m:u(e,t,o.f()*6.28,o.r(.6,.9))})}let y=function(e){let t=0,n=0;for(let r of e){let e=m6(r.name);t+=e.attributes.position.count,n+=e.index.count}let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Uint8Array(t*4),s=new Uint8Array(t*4),c=new Uint32Array(n),l=0,u=0,d=new V;for(let{name:t,m:n,tint:f}of e){let e=m6(t),p=n.elements,m=d.getNormalMatrix(n).elements,h=e.attributes.position.count,g=e.attributes.position.array,_=e.attributes.normal.array,v=e.attributes.aSn.array,y=e.attributes.aCol.array,b=e.attributes.aPar.array,x=n.determinant()<0;for(let e=0;e<h;e++){let t=e*3,n=(l+e)*3,c=g[t],u=g[t+1],d=g[t+2];r[n]=p[0]*c+p[4]*u+p[8]*d+p[12],r[n+1]=p[1]*c+p[5]*u+p[9]*d+p[13],r[n+2]=p[2]*c+p[6]*u+p[10]*d+p[14];for(let[e,r]of[[_,i],[v,a]]){let i=e[t],a=e[t+1],o=e[t+2],s=m[0]*i+m[3]*a+m[6]*o,c=m[1]*i+m[4]*a+m[7]*o,l=m[2]*i+m[5]*a+m[8]*o,u=1/Math.hypot(s,c,l);r[n]=s*u,r[n+1]=c*u,r[n+2]=l*u}let h=(l+e)*4,x=e*4;f?(o[h]=Math.min(255,y[x]*f.r),o[h+1]=Math.min(255,y[x+1]*f.g),o[h+2]=Math.min(255,y[x+2]*f.b)):(o[h]=y[x],o[h+1]=y[x+1],o[h+2]=y[x+2]),o[h+3]=y[x+3],s[h]=b[x],s[h+1]=b[x+1],s[h+2]=b[x+2],s[h+3]=b[x+3]}let S=e.index.array;for(let e=0;e<S.length;e+=3)c[u++]=S[e]+l,x?(c[u++]=S[e+2]+l,c[u++]=S[e+1]+l):(c[u++]=S[e+1]+l,c[u++]=S[e+2]+l);l+=h}let f=new ml;return f.setAttribute(`position`,new hc(r,3)),f.setAttribute(`normal`,new hc(i,3)),f.setAttribute(`aSn`,new hc(a,3)),f.setAttribute(`aCol`,new hc(o,4,!0)),f.setAttribute(`aPar`,new hc(s,4,!0)),f.setIndex(new hc(c,1)),f}(l);this.geos.push(y);let b=ub(new cd(y,sb),eb({env:1}));b.frustumCulled=!1,this.root.add(b);let x=new cd(new fp(90,90).rotateX(-Math.PI/2),p5);x.position.y=-3.6,this.root.add(x),this.geos.push(x.geometry),t%3==0&&i>0&&this.grass(o,Math.round(2600*i)),this.apply()}prop(e,t,n){let r=this.biome.light[e];r&&this.lights.push({x:t+(e===`m_lamp`?.2:0),y:r[2],z:n,r:r[1],c:d5(r[0],1.25),i:1,f:Math.random()})}spike(e,t){let n=ub(new cd(m6(`spikebase`),sb),eb({env:1})),r=ub(new cd(m6(`spikes`),sb),eb({env:0}));n.position.set(e,0,t),r.position.set(e,-.6,t),this.root.add(n,r),this.spikes.push({x:e,z:t,m:r,t:Math.random()*2,hit:!1})}grass(e,t){let n=new _h;n.setAttribute(`position`,new el([-.05,0,0,.05,0,0,.03,.5,.02,-.03,.5,.02,.02,1,.08],3)),n.setIndex([0,1,2,0,2,3,3,2,4]);let r=[],i=[];for(let t=0;t<38;t++){let t=e.f()<.66,n=e.r(-this.hx,this.hx),r=e.r(-this.hz,this.hz);t&&(e.f()<.5?n=Math.sign(n)*(this.hx-e.r(.1,.9)):r=Math.sign(r)*(this.hz-e.r(.1,.9))),i.push([n,r,e.r(.35,1)])}for(let n=0;n<t;n++){let t=e.pick(i),n=e.f()*6.28,a=Math.sqrt(e.f())*t[2],o=t[0]+Math.cos(n)*a,s=t[1]+Math.sin(n)*a;Math.abs(o)>this.hx-.08||Math.abs(s)>this.hz-.08||r.push(o,e.r(.22,.42)*(1.15-a/t[2]*.5),s,e.f())}n.setAttribute(`iP`,new cf(new Float32Array(r),4)),n.instanceCount=r.length/4,m5.uniforms.a.value.set(`#1f6a50`),m5.uniforms.b.value.set(`#8fd44e`);let a=new cd(n,m5);a.frustumCulled=!1,this.root.add(a),this.geos.push(n)}apply(){let e=this.biome;G.uSun.value.set(...e.dir).normalize(),G.uSunCol.value.setRGB(...e.sun),G.uShade.value.setRGB(...e.shade),G.uAmb.value.setRGB(...e.amb),G.uFog.value.copy(d5(e.fog)),G.uCookie.value=e.cookie,G.uRimCol.value.setRGB(...e.rim),G.uHalf.value.set(this.hx+1.2,this.hz+1.2),this.v.grade.uVigCol.value.copy(d5(e.vig)),this.v.grade.uSat.value=e.sat}update(e,t,n,r,i){for(let t of this.doors)t.k+=(+!!r-t.k)*Math.min(1,e*9),t.gate.position.y=-2.3+t.k*2.3,t.gate.visible=t.k>.02;for(this.amb+=e*9*i;this.amb>1;){this.amb--;let e=t+(Math.random()-.5)*18,r=n+(Math.random()-.5)*22,i=this.biome.p;i===`m`?Math.random()<.35?this.fx.p({x:e,y:4.5,z:r,vx:.9,vy:-.7,vz:.4,shape:K.petal,s0:.2,s1:.17,rot:Math.random()*6,vr:2,life:5,drag:0,asp:1.2,al:.9},Math.random()<.5?`#c8f07a`:`#8fd060`):this.fx.p({x:e,y:Math.random()*2.5,z:r,vx:Math.random()-.5,vy:.2,vz:Math.random()-.5,shape:K.glow,s0:.22,s1:.05,life:3,drag:0,al:.8},`#e8ffa0`):i===`e`?this.fx.p({x:e,y:Math.random(),z:r,vx:(Math.random()-.5)*1.4,vy:1.3+Math.random(),vz:Math.random()-.5,shape:K.diamond,s0:.09,s1:.02,rot:Math.random()*6,vr:3,life:3,drag:.1},Math.random()<.5?`#ffb040`:`#ff6a30`):Math.random()<.4?this.fx.p({x:e,y:4.5,z:r,vx:-.6,vy:-.65,vz:.3,shape:K.petal,s0:.17,s1:.15,rot:Math.random()*6,vr:1.6,life:5,drag:0,asp:1.2,al:.9},Math.random()<.5?`#ffd0ec`:`#c8b8ff`):this.fx.p({x:e,y:Math.random()*3,z:r,vy:.15,shape:K.spark,s0:.22,s1:.02,life:1.8,drag:0,al:.9},`#fff0c0`)}}collide(e,t,n=!1,r=!1){let i=!1,a=this.hx-t,o=this.hz-t;if(Math.abs(e.x)>a&&(r&&this.doors.find(n=>n.dir===(e.x>0?`e`:`w`)&&Math.abs(e.z)<1-t*.4)?e.z=Math.max(-1+t,Math.min(1-t,e.z)):(e.x=Math.sign(e.x)*a,i=!0)),Math.abs(e.z)>o&&(r&&this.doors.find(n=>n.dir===(e.z>0?`s`:`n`)&&Math.abs(e.x)<1-t*.4)?e.x=Math.max(-1+t,Math.min(1-t,e.x)):(e.z=Math.sign(e.z)*o,i=!0)),!n)for(let n of this.cols){let r=e.x-n.x,a=e.z-n.z,o=Math.hypot(r,a),s=n.r+t;if(o<s){let t=o>1e-4?s/o:1;e.x=n.x+(o>1e-4?r*t:s),e.z=n.z+a*t,i=!0}}return i}blocked(e,t,n=.1){if(Math.abs(e)>this.hx-n||Math.abs(t)>this.hz-n)return!0;for(let r of this.cols)if(Math.hypot(e-r.x,t-r.z)<r.r+n)return!0;return!1}dispose(){this.geos.forEach(e=>e.dispose()),this.pools.forEach(e=>{e.hold=!1,e.dead=!0}),this.root.removeFromParent()}},g5={none:[`#fff6e0`,`#8fb4ff`],fire:[`#ffe08a`,`#ff5a20`],ice:[`#e8fbff`,`#4ab8ff`],volt:[`#fffbc0`,`#ffc21a`],venom:[`#e6ffa0`,`#58c840`],moon:[`#fff4d8`,`#a884ff`],blood:[`#ffd0d0`,`#ff2f50`]},_5=[`#b9c2dc`,`#5ab4ff`,`#c07aff`,`#ffc24a`],e7=[[`Common`,`Gewöhnlich`,`Sıradan`],[`Rare`,`Selten`,`Nadir`],[`Epic`,`Episch`,`Destansı`],[`Legendary`,`Legendär`,`Efsanevi`]],t7={gs:{name:[`Greatsword`,`Breitschwert`,`Büyük Kılıç`],hint:[`Slow, huge arcs. Every third swing is a slam. You shrug off part of the damage while swinging.`,`Langsame, riesige Schwünge. Jeder dritte Hieb ist ein Wuchtschlag. Beim Schwingen steckst du weniger Schaden ein.`,`Yavaş ama devasa savuruşlar. Her üçüncü vuruş yere çakılır. Savururken daha az hasar alırsın.`],dmg:26,rate:1.02,range:2.75,arc:2.75,crit:.05,armor:.05,skill:`meteor`,cd:9,bars:[5,2,3,3]},kt:{name:[`Katana`,`Katana`,`Katana`],hint:[`Fast combos and high crit. Rewards staying close and dodging late.`,`Schnelle Kombos und viele Krits. Belohnt Nähe und spätes Ausweichen.`,`Hızlı kombolar, yüksek kritik. Yakın durup son anda kaçınanı ödüllendirir.`],dmg:13.5,rate:.4,range:2.3,arc:2,crit:.15,armor:.05,skill:`iai`,cd:8,bars:[3,5,2,2]},ss:{name:[`Sword & Shield`,`Schwert & Schild`,`Kılıç ve Kalkan`],hint:[`Sturdy. The shield blocks shots from the front and hits recharge your guard.`,`Standfest. Der Schild fängt Geschosse von vorn ab, Treffer laden deine Deckung auf.`,`Sağlam. Kalkan önden gelen mermileri durdurur, vuruşların savunmanı doldurur.`],dmg:14.5,rate:.56,range:2.15,arc:2.1,crit:.05,armor:.16,skill:`bash`,cd:7.5,bars:[3,3,2,5]},bw:{name:[`Bow`,`Bogen`,`Yay`],hint:[`Long reach, light hits. Shoots faster while you stand still.`,`Große Reichweite, leichte Treffer. Schießt schneller, wenn du stehst.`,`Uzun menzil, hafif vuruş. Dururken daha hızlı atar.`],dmg:17.5,rate:.58,range:9.5,arc:0,crit:.1,armor:.08,skill:`rain`,cd:10,ranged:!0,bars:[2,3,5,1]},st:{name:[`Mage Staff`,`Magierstab`,`Büyücü Asası`],hint:[`Slow orbs that burst on impact. Control the crowd, never the duel.`,`Langsame Kugeln, die beim Einschlag platzen. Stark gegen Gruppen, schwach im Duell.`,`Çarpınca patlayan yavaş küreler. Kalabalığa karşı güçlü, düelloda zayıf.`],dmg:27,rate:.8,range:8,arc:0,crit:.05,armor:.1,skill:`well`,cd:11,ranged:!0,bars:[3,2,4,1]}},n7={meteor:{name:[`Meteor Cleave`,`Meteorhieb`,`Meteor Darbesi`],desc:[`Leap to your target and shatter the ground.`,`Springe zum Ziel und zerschmettere den Boden.`,`Hedefe sıçra ve zemini paramparça et.`],icon:`meteor`},iai:{name:[`Severing Step`,`Trennender Schritt`,`Kesen Adım`],desc:[`Dash through enemies. A breath later the cuts land.`,`Gleite durch Gegner. Einen Atemzug später sitzen die Schnitte.`,`Düşmanların içinden geç. Kesikler bir nefes sonra iner.`],icon:`iai`},bash:{name:[`Shield Rush`,`Schildstoß`,`Kalkan Hücumu`],desc:[`Charge behind the shield, stun enemies and return shots to sender.`,`Stürme hinter dem Schild vor, betäube Gegner und schicke Geschosse zurück.`,`Kalkanla hücum et, düşmanları sersemlet, mermileri geri yolla.`],icon:`bash`},rain:{name:[`Needle Rain`,`Nadelregen`,`İğne Yağmuru`],desc:[`Arrows pour onto your target and slow everything below.`,`Pfeile prasseln auf dein Ziel und verlangsamen alles darunter.`,`Hedefin üstüne oklar yağar, alttaki her şey yavaşlar.`],icon:`rain`},well:{name:[`Moonwell`,`Mondbrunnen`,`Ay Kuyusu`],desc:[`A dark moon drags enemies together, then bursts.`,`Ein dunkler Mond zieht Gegner zusammen und zerplatzt.`,`Karanlık bir ay düşmanları içine çeker ve patlar.`],icon:`well`}},r7=[{id:`gs0`,c:`gs`,r:0,el:`none`,m:`w_gs0`,name:[`Worn Slab`,`Alter Brocken`,`Yıpranmış Levha`]},{id:`gs1`,c:`gs`,r:1,el:`venom`,m:`w_gs1`,name:[`Gravedigger`,`Totengräber`,`Mezar Kazıcı`],perk:[`Slain enemies burst into spores.`,`Besiegte Gegner zerplatzen zu Sporen.`,`Ölen düşmanlar sporlara patlar.`]},{id:`gs2`,c:`gs`,r:2,el:`fire`,m:`w_gs2`,name:[`Molten Maw`,`Glutrachen`,`Erimiş Ağız`],perk:[`Slams leave burning ground.`,`Wuchtschläge hinterlassen brennenden Boden.`,`Yere çakmalar yanan zemin bırakır.`]},{id:`gs3`,c:`gs`,r:3,el:`moon`,m:`w_gs3`,name:[`Moonsplitter`,`Mondspalter`,`Ay Yaran`],perk:[`Every swing sends out a crescent.`,`Jeder Schwung schickt eine Mondsichel los.`,`Her savuruş bir hilal fırlatır.`]},{id:`kt0`,c:`kt`,r:0,el:`none`,m:`w_kt0`,name:[`Plain Uchigatana`,`Schlichtes Uchigatana`,`Sade Uchigatana`]},{id:`kt1`,c:`kt`,r:1,el:`blood`,m:`w_kt1`,name:[`Crimson Petal`,`Purpurblüte`,`Kızıl Yaprak`],perk:[`Critical hits heal you a little.`,`Kritische Treffer heilen dich ein wenig.`,`Kritik vuruşlar seni biraz iyileştirir.`]},{id:`kt2`,c:`kt`,r:2,el:`volt`,m:`w_kt2`,name:[`Raijin’s Fang`,`Raijins Reißzahn`,`Raijin’in Dişi`],perk:[`Every fourth cut calls lightning.`,`Jeder vierte Schnitt ruft einen Blitz.`,`Her dördüncü kesik yıldırım çağırır.`]},{id:`kt3`,c:`kt`,r:3,el:`moon`,m:`w_kt3`,name:[`Silent Void`,`Stille Leere`,`Sessiz Boşluk`],perk:[`Every fifth cut splits the whole room.`,`Jeder fünfte Schnitt zerteilt den ganzen Raum.`,`Her beşinci kesik tüm odayı yarar.`]},{id:`ss0`,c:`ss`,r:0,el:`none`,m:`w_ss0`,s:`s_ss0`,name:[`Militia Set`,`Milizrüstzeug`,`Milis Takımı`]},{id:`ss1`,c:`ss`,r:1,el:`venom`,m:`w_ss1`,s:`s_ss1`,name:[`Thornwall`,`Dornenwall`,`Diken Duvarı`],perk:[`Attackers are poisoned and hurt.`,`Angreifer werden verletzt und vergiftet.`,`Saldıranlar yaralanır ve zehirlenir.`]},{id:`ss2`,c:`ss`,r:2,el:`ice`,m:`w_ss2`,s:`s_ss2`,name:[`Winter Aegis`,`Winterägide`,`Kış Kalkanı`],perk:[`Blocking releases a frost nova.`,`Blocken löst eine Frostnova aus.`,`Blok yapınca buz halkası yayılır.`]},{id:`ss3`,c:`ss`,r:3,el:`fire`,m:`w_ss3`,s:`s_ss3`,name:[`Sunkeeper`,`Sonnenwacht`,`Güneş Bekçisi`],perk:[`A full guard explodes on your next hit.`,`Volle Deckung explodiert beim nächsten Treffer.`,`Dolan savunma bir sonraki vuruşta patlar.`]},{id:`bw0`,c:`bw`,r:0,el:`none`,m:`w_bw0`,name:[`Twig Bow`,`Zweigbogen`,`Dal Yay`]},{id:`bw1`,c:`bw`,r:1,el:`none`,m:`w_bw1`,name:[`Twinstring`,`Zwillingssehne`,`İkiz Kiriş`],perk:[`Looses two arrows at once.`,`Schießt zwei Pfeile auf einmal.`,`Aynı anda iki ok atar.`]},{id:`bw2`,c:`bw`,r:2,el:`volt`,m:`w_bw2`,name:[`Stormcaller`,`Sturmrufer`,`Fırtına Çağıran`],perk:[`Arrows chain lightning to neighbours.`,`Pfeile springen als Blitz auf Nachbarn über.`,`Oklar komşu düşmanlara şimşek sıçratır.`]},{id:`bw3`,c:`bw`,r:3,el:`moon`,m:`w_bw3`,name:[`Comet Bow`,`Kometenbogen`,`Kuyrukluyıldız Yayı`],perk:[`Every third shot is a piercing comet.`,`Jeder dritte Schuss ist ein durchschlagender Komet.`,`Her üçüncü atış delip geçen bir kuyrukluyıldızdır.`]},{id:`st0`,c:`st`,r:0,el:`none`,m:`w_st0`,name:[`Novice Rod`,`Novizenstab`,`Çırak Asası`]},{id:`st1`,c:`st`,r:1,el:`fire`,m:`w_st1`,name:[`Emberwick`,`Glutdocht`,`Kor Fitili`],perk:[`Orbs set enemies on fire.`,`Kugeln setzen Gegner in Brand.`,`Küreler düşmanları tutuşturur.`]},{id:`st2`,c:`st`,r:2,el:`ice`,m:`w_st2`,name:[`Frostbloom`,`Frostblüte`,`Buz Çiçeği`],perk:[`Orbs shatter into icicles.`,`Kugeln zersplittern in Eiszapfen.`,`Küreler buz sarkıtlarına parçalanır.`]},{id:`st3`,c:`st`,r:3,el:`moon`,m:`w_st3`,name:[`Eclipse Scepter`,`Finsternis-Zepter`,`Tutulma Asası`],perk:[`Orbs pull enemies in and hit repeatedly.`,`Kugeln saugen Gegner an und treffen mehrfach.`,`Küreler düşmanları çeker ve üst üste vurur.`]}],i7=[{id:`nova`,col:`#ffe08a`,cost:0,cd:12,name:[`Crescent Nova`,`Sichelnova`,`Hilal Patlaması`],desc:[`Moonlight bursts around you, hurts and throws enemies back, and wipes out shots.`,`Mondlicht bricht um dich aus, verletzt Gegner, wirft sie zurück und löscht Geschosse.`,`Ay ışığı çevrende patlar; düşmanları yaralar, iter ve mermileri siler.`],up:[[`Level 3: a second wave follows.`,`Stufe 3: Eine zweite Welle folgt.`,`Seviye 3: ardından ikinci bir dalga gelir.`],[`Level 5: hit enemies are stunned.`,`Stufe 5: Getroffene Gegner sind betäubt.`,`Seviye 5: vurulan düşmanlar sersemler.`]]},{id:`fox`,col:`#8ae0ff`,cost:60,cd:20,name:[`Spirit Fox`,`Geisterfuchs`,`Ruh Tilkisi`],desc:[`Call a fox that hunts beside you.`,`Rufe einen Fuchs, der an deiner Seite jagt.`,`Yanında avlanan bir tilki çağır.`],up:[[`Level 3: its bites freeze.`,`Stufe 3: Seine Bisse frieren ein.`,`Seviye 3: ısırıkları dondurur.`],[`Level 5: two foxes answer.`,`Stufe 5: Zwei Füchse folgen dem Ruf.`,`Seviye 5: çağrına iki tilki gelir.`]]},{id:`snare`,col:`#ff5a78`,cost:80,cd:15,name:[`Red Thread Snare`,`Rote Fadenfalle`,`Kızıl İplik Tuzağı`],desc:[`Bind nearby enemies together. Bound enemies cannot move and share their pain.`,`Fessle nahe Gegner aneinander. Sie können sich nicht bewegen und teilen ihren Schmerz.`,`Yakındaki düşmanları birbirine bağla. Kımıldayamazlar ve acıyı paylaşırlar.`],up:[[`Level 3: more damage is shared.`,`Stufe 3: Mehr Schaden wird geteilt.`,`Seviye 3: daha fazla hasar paylaşılır.`],[`Level 5: the thread snaps in an explosion.`,`Stufe 5: Der Faden reißt mit einer Explosion.`,`Seviye 5: iplik patlayarak kopar.`]]},{id:`ward`,col:`#a8ffd8`,cost:100,cd:18,name:[`Moon Ward`,`Mondschutz`,`Ay Koruması`],desc:[`A dome that stops shots and mends you while you stand in it.`,`Eine Kuppel, die Geschosse stoppt und dich heilt, solange du darin stehst.`,`Mermileri durduran ve içinde durdukça seni iyileştiren bir kubbe.`],up:[[`Level 3: you hit harder inside.`,`Stufe 3: Darin schlägst du härter zu.`,`Seviye 3: içindeyken daha sert vurursun.`],[`Level 5: the dome follows you.`,`Stufe 5: Die Kuppel folgt dir.`,`Seviye 5: kubbe seni takip eder.`]]},{id:`stars`,col:`#c8a0ff`,cost:140,cd:16,name:[`Starfall`,`Sternenfall`,`Yıldız Yağmuru`],desc:[`Falling stars seek out your enemies.`,`Fallende Sterne suchen deine Gegner.`,`Düşen yıldızlar düşmanlarını bulur.`],up:[[`Level 3: impacts leave stardust that burns.`,`Stufe 3: Einschläge hinterlassen brennenden Sternenstaub.`,`Seviye 3: çarpma noktasında yakan yıldız tozu kalır.`],[`Level 5: one giant star ends the shower.`,`Stufe 5: Ein Riesenstern beendet den Schauer.`,`Seviye 5: yağmuru dev bir yıldız bitirir.`]]},{id:`time`,col:`#f0f4ff`,cost:180,cd:24,name:[`Loose Seconds`,`Lose Sekunden`,`Gevşek Saniyeler`],desc:[`The world slows down. You do not.`,`Die Welt wird langsamer. Du nicht.`,`Dünya yavaşlar. Sen yavaşlamazsın.`],up:[[`Level 3: you also attack faster.`,`Stufe 3: Du greifst zusätzlich schneller an.`,`Seviye 3: ayrıca daha hızlı saldırırsın.`],[`Level 5: shots stand completely still.`,`Stufe 5: Geschosse bleiben völlig stehen.`,`Seviye 5: mermiler tamamen durur.`]]}],a7=e=>[0,40,80,140,220][e]??0,o7=[{id:`vital`,max:6,cost:[15,30,50,80,120,170],name:[`Tight Weave`,`Dichtes Gewebe`,`Sıkı Dokuma`],desc:[`More maximum health`,`Mehr maximale Lebenspunkte`,`Daha fazla azami can`],v:e=>`+${e*10}`},{id:`edge`,max:6,cost:[20,35,60,90,130,180],name:[`Honed Edge`,`Geschliffene Klinge`,`Bilenmiş Ağız`],desc:[`More damage`,`Mehr Schaden`,`Daha fazla hasar`],v:e=>`+${e*5}%`},{id:`swift`,max:4,cost:[25,50,90,140],name:[`Light Step`,`Leichter Schritt`,`Hafif Adım`],desc:[`Move faster, dodge sooner`,`Schneller laufen, früher ausweichen`,`Daha hızlı koş, daha sık kaçın`],v:e=>`+${e*4}%`},{id:`crit`,max:4,cost:[25,55,95,150],name:[`Weak Seams`,`Schwache Nähte`,`Zayıf Dikişler`],desc:[`Higher critical chance`,`Höhere kritische Chance`,`Daha yüksek kritik şansı`],v:e=>`+${e*4}%`},{id:`purse`,max:4,cost:[15,30,60,100],name:[`Deep Pockets`,`Tiefe Taschen`,`Derin Cepler`],desc:[`Start with coins`,`Starte mit Münzen`,`Altınla başla`],v:e=>`+${e*15}`},{id:`reroll`,max:3,cost:[40,90,160],name:[`Second Thoughts`,`Zweiter Gedanke`,`İkinci Düşünce`],desc:[`Rerolls when choosing threads`,`Neu würfeln bei der Fadenwahl`,`İplik seçerken yeniden çekme hakkı`],v:e=>`${e}×`},{id:`gift`,max:2,cost:[80,200],name:[`Parting Gift`,`Abschiedsgeschenk`,`Veda Hediyesi`],desc:[`Begin the run with extra threads`,`Beginne den Lauf mit zusätzlichen Fäden`,`Tura fazladan iplikle başla`],v:e=>`+${e}`},{id:`arms`,max:3,cost:[60,130,240],name:[`Armoury Key`,`Rüstkammerschlüssel`,`Cephanelik Anahtarı`],desc:[`Better weapons appear`,`Bessere Waffen tauchen auf`,`Daha iyi silahlar çıkar`],v:e=>`+${e*15}%`},{id:`silk`,max:4,cost:[30,60,110,170],name:[`Silk Finder`,`Seidenspürer`,`İpek Avcısı`],desc:[`More moon silk`,`Mehr Mondseide`,`Daha fazla ay ipeği`],v:e=>`+${e*12}%`},{id:`revive`,max:2,cost:[150,350],name:[`Knotted Fate`,`Verknotetes Schicksal`,`Düğümlü Kader`],desc:[`Rise again after death`,`Steh nach dem Tod wieder auf`,`Ölünce yeniden doğ`],v:e=>`${e}×`}],Z=(e,t,n,r,i,a)=>({id:e,r:t,el:n,max:r,name:i,desc:a}),s7=[Z(`twin`,2,`moon`,2,[`Twin Stitch`,`Doppelstich`,`Çift Dikiş`],[`Attacks echo: one more projectile, or a second slash.`,`Angriffe hallen nach: ein Geschoss mehr oder ein zweiter Hieb.`,`Saldırılar yankılanır: bir mermi ya da bir savuruş daha.`]),Z(`wide`,0,`none`,3,[`Long Thread`,`Langer Faden`,`Uzun İplik`],[`Attacks are 20% larger.`,`Angriffe sind 20 % größer.`,`Saldırılar %20 daha büyük.`]),Z(`ember`,1,`fire`,3,[`Ember Yarn`,`Glutgarn`,`Kor Yünü`],[`Hits set enemies on fire.`,`Treffer setzen Gegner in Brand.`,`Vuruşlar düşmanı tutuşturur.`]),Z(`frost`,1,`ice`,3,[`Frost Lace`,`Frostspitze`,`Buz Danteli`],[`Hits chill. Enough chill freezes solid.`,`Treffer kühlen ab. Genug Kälte friert ein.`,`Vuruşlar üşütür. Yeterince soğuyan donar.`]),Z(`volt`,1,`volt`,3,[`Static Wool`,`Statische Wolle`,`Statik Yün`],[`Every fourth hit jumps to nearby enemies.`,`Jeder vierte Treffer springt auf nahe Gegner über.`,`Her dördüncü vuruş yakındaki düşmanlara sıçrar.`]),Z(`venom`,1,`venom`,3,[`Nettle Fibre`,`Nesselfaser`,`Isırgan Lifi`],[`Hits poison. Poison stacks without limit.`,`Treffer vergiften. Gift stapelt sich endlos.`,`Vuruşlar zehirler. Zehir sınırsız birikir.`]),Z(`crescent`,1,`moon`,2,[`Crescent Hem`,`Sichelsaum`,`Hilal Kenarı`],[`Every fourth attack throws a piercing crescent.`,`Jeder vierte Angriff wirft eine durchschlagende Sichel.`,`Her dördüncü saldırı delici bir hilal fırlatır.`]),Z(`shard`,1,`ice`,2,[`Splinter Button`,`Splitterknopf`,`Kıymık Düğme`],[`Hits can fling a shard at another enemy.`,`Treffer schleudern manchmal einen Splitter auf andere Gegner.`,`Vuruşlar bazen başka bir düşmana kıymık fırlatır.`]),Z(`crowd`,0,`none`,2,[`Crowd Cutter`,`Mengenschneider`,`Kalabalık Biçen`],[`+35% damage when several enemies are close together. Shots pierce once more.`,`+35 % Schaden, wenn mehrere Gegner dicht beieinander stehen. Geschosse durchschlagen einen mehr.`,`Düşmanlar bir aradayken +%35 hasar. Mermiler bir kez daha deler.`]),Z(`orbit`,1,`moon`,3,[`Orbiting Shears`,`Kreisende Scheren`,`Dönen Makaslar`],[`Two blades circle you.`,`Zwei Klingen umkreisen dich.`,`Çevrende iki bıçak döner.`]),Z(`needles`,1,`blood`,2,[`Pin Cushion`,`Nadelkissen`,`İğnelik`],[`Critical hits fire homing needles.`,`Kritische Treffer verschießen suchende Nadeln.`,`Kritik vuruşlar güdümlü iğneler fırlatır.`]),Z(`heavy`,1,`none`,2,[`Lead Bobbin`,`Bleispule`,`Kurşun Makara`],[`+45% damage and bigger attacks, but 18% slower.`,`+45 % Schaden und größere Angriffe, aber 18 % langsamer.`,`+%45 hasar ve daha büyük saldırılar, ama %18 daha yavaş.`]),Z(`flurry`,0,`none`,4,[`Quick Fingers`,`Flinke Finger`,`Çevik Parmaklar`],[`+15% attack speed.`,`+15 % Angriffstempo.`,`+%15 saldırı hızı.`]),Z(`might`,0,`none`,5,[`Strong Fibre`,`Starke Faser`,`Güçlü Lif`],[`+15% damage.`,`+15 % Schaden.`,`+%15 hasar.`]),Z(`execute`,2,`blood`,1,[`Snip`,`Schnipp`,`Kırt`],[`Enemies below 18% health are cut from the weave.`,`Gegner unter 18 % Leben werden aus dem Gewebe geschnitten.`,`Canı %18’in altındaki düşmanlar dokudan kesilir.`]),Z(`phantom`,1,`moon`,2,[`Phantom Edge`,`Phantomklinge`,`Hayalet Ağız`],[`The first hit after a dodge deals +150%.`,`Der erste Treffer nach dem Ausweichen macht +150 %.`,`Kaçındıktan sonraki ilk vuruş +%150.`]),Z(`leech`,2,`blood`,2,[`Blood Thread`,`Blutfaden`,`Kan İpliği`],[`Heal for 2% of the damage you deal.`,`Heile dich um 2 % des verursachten Schadens.`,`Verdiğin hasarın %2’si kadar iyileş.`]),Z(`glass`,2,`moon`,1,[`Glass Moon`,`Glasmond`,`Cam Ay`],[`+70% damage. You take 40% more.`,`+70 % Schaden. Du nimmst 40 % mehr.`,`+%70 hasar. %40 fazla hasar alırsın.`]),Z(`rage`,1,`blood`,2,[`Fraying Temper`,`Reißender Geduldsfaden`,`Yıpranan Sabır`],[`The lower your health, the harder you hit (up to +70%).`,`Je weniger Leben, desto härter triffst du (bis +70 %).`,`Canın azaldıkça daha sert vurursun (en çok +%70).`]),Z(`crit`,0,`none`,4,[`Keen Eye`,`Scharfes Auge`,`Keskin Göz`],[`+10% critical chance.`,`+10 % kritische Chance.`,`+%10 kritik şansı.`]),Z(`nova`,2,`fire`,1,[`Supernova`,`Supernova`,`Süpernova`],[`Critical hits explode.`,`Kritische Treffer explodieren.`,`Kritik vuruşlar patlar.`]),Z(`trail`,1,`fire`,2,[`Singed Heels`,`Versengte Fersen`,`Yanık Topuklar`],[`Dodging leaves a trail of fire.`,`Ausweichen hinterlässt eine Feuerspur.`,`Kaçınma arkanda ateş izi bırakır.`]),Z(`thunder`,1,`volt`,2,[`Thunder Step`,`Donnerschritt`,`Gök Gürültüsü Adımı`],[`Dodging strikes where you started and landed.`,`Ausweichen lässt Blitze an Start und Ziel einschlagen.`,`Kaçınma başladığın ve indiğin yere yıldırım düşürür.`]),Z(`dash`,1,`none`,2,[`Spare Shoelace`,`Ersatzschnürsenkel`,`Yedek Bağcık`],[`One more dodge charge.`,`Eine Ausweichladung mehr.`,`Bir kaçınma hakkı daha.`]),Z(`decoy`,1,`none`,1,[`Straw Double`,`Strohdouble`,`Saman İkiz`],[`Dodging leaves a scarecrow that enemies attack.`,`Ausweichen hinterlässt eine Strohpuppe, die Gegner angreifen.`,`Kaçınma, düşmanların saldıracağı bir korkuluk bırakır.`]),Z(`focus`,2,`moon`,1,[`Held Breath`,`Angehaltener Atem`,`Tutulan Nefes`],[`A last-moment dodge slows time.`,`Ausweichen im letzten Moment verlangsamt die Zeit.`,`Son anda kaçınmak zamanı yavaşlatır.`]),Z(`hp`,0,`blood`,5,[`Thick Hide`,`Dickes Fell`,`Kalın Deri`],[`+25 maximum health and heal 25.`,`+25 maximale Lebenspunkte und 25 Heilung.`,`+25 azami can ve 25 iyileşme.`]),Z(`barrier`,1,`ice`,2,[`Quilted Veil`,`Gesteppter Schleier`,`Kapitone Tül`],[`Enter each fight with a barrier.`,`Beginne jeden Kampf mit einer Barriere.`,`Her dövüşe bir bariyerle gir.`]),Z(`thorns`,0,`venom`,2,[`Barbed Lining`,`Stachelfutter`,`Dikenli Astar`],[`Hurting you hurts them more.`,`Wer dich verletzt, leidet mehr.`,`Seni yaralayan daha çok yaralanır.`]),Z(`regen`,0,`blood`,3,[`Mending Kit`,`Flickzeug`,`Tamir Kiti`],[`Heal after every cleared room.`,`Heile dich nach jedem geräumten Raum.`,`Temizlenen her odadan sonra iyileş.`]),Z(`wisp`,1,`moon`,3,[`Lantern Wisp`,`Laternenlicht`,`Fener Ruhu`],[`A wisp fights at your side.`,`Ein Irrlicht kämpft an deiner Seite.`,`Bir ışık ruhu yanında savaşır.`]),Z(`moth`,1,`none`,2,[`Hungry Moths`,`Hungrige Motten`,`Aç Güveler`],[`Moths eat shots that come close.`,`Motten fressen Geschosse, die dir nahe kommen.`,`Güveler yaklaşan mermileri yer.`]),Z(`haste`,0,`none`,3,[`Hourglass Bead`,`Sanduhrperle`,`Kum Saati Boncuğu`],[`Abilities recharge 18% faster.`,`Fähigkeiten laden 18 % schneller.`,`Yetenekler %18 daha hızlı dolar.`]),Z(`echo`,2,`moon`,1,[`Refrain`,`Refrain`,`Nakarat`],[`Weapon skills repeat at half strength.`,`Waffenfähigkeiten wiederholen sich mit halber Kraft.`,`Silah yetenekleri yarı güçle tekrarlanır.`]),Z(`rush`,1,`volt`,2,[`Tailwind`,`Rückenwind`,`Arka Rüzgâr`],[`Using an ability: +40% attack speed for 4 s.`,`Nach einer Fähigkeit: +40 % Angriffstempo für 4 s.`,`Yetenek kullanınca 4 sn +%40 saldırı hızı.`]),Z(`reap`,1,`blood`,1,[`Reaper’s Tally`,`Schnitterliste`,`Azrail Çetelesi`],[`Kills shorten ability cooldowns.`,`Siege verkürzen Abklingzeiten.`,`Öldürmek bekleme sürelerini kısaltır.`]),Z(`corpse`,1,`fire`,2,[`Powder Stuffing`,`Pulverfüllung`,`Barut Dolgu`],[`Slain enemies explode.`,`Besiegte Gegner explodieren.`,`Ölen düşmanlar patlar.`]),Z(`souls`,1,`moon`,2,[`Loose Souls`,`Lose Seelen`,`Başıboş Ruhlar`],[`Slain enemies release a seeking soul.`,`Besiegte Gegner setzen eine suchende Seele frei.`,`Ölen düşmanlardan güdümlü bir ruh çıkar.`]),Z(`speed`,0,`none`,3,[`Running Stitch`,`Vorstich`,`Koşu Dikişi`],[`+10% movement speed.`,`+10 % Lauftempo.`,`+%10 hareket hızı.`]),Z(`static`,1,`volt`,2,[`Carpet Shuffle`,`Teppichschlurfen`,`Halı Sürtünmesi`],[`Running builds charge that zaps enemies.`,`Laufen baut Ladung auf, die Gegner trifft.`,`Koştukça biriken yük düşmanları çarpar.`]),Z(`comet`,1,`moon`,2,[`Comet Soles`,`Kometensohlen`,`Kuyrukluyıldız Tabanı`],[`Stars drop behind you as you run.`,`Beim Laufen fallen Sterne hinter dir herab.`,`Koşarken arkana yıldızlar düşer.`]),Z(`gold`,0,`none`,2,[`Gold Thread`,`Goldfaden`,`Altın İplik`],[`More coins, and coins make you stronger.`,`Mehr Münzen, und Münzen machen dich stärker.`,`Daha çok altın; altınlar seni güçlendirir.`]),Z(`luck`,0,`none`,2,[`Four-leaf Patch`,`Vierblättriger Flicken`,`Dört Yapraklı Yama`],[`Better threads and weapons appear.`,`Bessere Fäden und Waffen tauchen auf.`,`Daha iyi iplikler ve silahlar çıkar.`]),Z(`tiny`,1,`none`,1,[`Shrinking Wash`,`Zu heiß gewaschen`,`Çeken Çamaşır`],[`You shrink: harder to hit, faster on your feet.`,`Du schrumpfst: schwerer zu treffen, schneller zu Fuß.`,`Küçülürsün: vurması zor, ayağı çabuk.`]),Z(`pull`,1,`moon`,1,[`Gravity Knit`,`Schwerkraftstrick`,`Yerçekimi Örgüsü`],[`Attacks drag enemies toward the centre of the hit.`,`Angriffe ziehen Gegner zur Trefferstelle.`,`Saldırılar düşmanları vuruşun merkezine çeker.`]),Z(`molasses`,0,`none`,2,[`Molasses Air`,`Sirupluft`,`Pekmez Havası`],[`Enemy shots fly 22% slower.`,`Gegnerische Geschosse fliegen 22 % langsamer.`,`Düşman mermileri %22 daha yavaş uçar.`]),Z(`slayer`,1,`blood`,2,[`Giant’s Bane`,`Riesenfluch`,`Dev Kâbusu`],[`+30% damage to elites and bosses.`,`+30 % Schaden gegen Elite und Bosse.`,`Seçkinlere ve boss’lara +%30 hasar.`]),Z(`wild`,2,`fire`,1,[`Tangled Fate`,`Verhedderte Fügung`,`Dolaşık Kader`],[`Each attack carries a random element.`,`Jeder Angriff trägt ein zufälliges Element.`,`Her saldırı rastgele bir element taşır.`])],c7=Object.fromEntries(s7.map(e=>[e.id,e])),l7=(e,t,n,r)=>({id:e,need:t,name:n,desc:r}),u7=[l7(`shock`,[`ember`,`frost`],[`Thermal Shock`,`Thermoschock`,`Isı Şoku`],[`Burning, chilled enemies burst for heavy damage.`,`Brennende, gekühlte Gegner platzen mit hohem Schaden.`,`Hem yanan hem üşüyen düşmanlar ağır hasarla patlar.`]),l7(`blight`,[`ember`,`venom`],[`Blightfire`,`Seuchenfeuer`,`Salgın Ateşi`],[`Burning enemies who are poisoned spread both when they die.`,`Brennende, vergiftete Gegner verbreiten beides beim Tod.`,`Yanan ve zehirli düşmanlar ölünce ikisini de yayar.`]),l7(`super`,[`volt`,`frost`],[`Superconductor`,`Supraleiter`,`Süperiletken`],[`Lightning jumps twice as far and shatters frozen enemies.`,`Blitze springen doppelt so oft und zerschmettern Gefrorene.`,`Şimşek iki kat sıçrar ve donmuşları parçalar.`]),l7(`fullmoon`,[`twin`,`crescent`],[`Full Moon`,`Vollmond`,`Dolunay`],[`Crescents fly in every direction.`,`Sicheln fliegen in alle Richtungen.`,`Hilaller her yöne uçar.`]),l7(`halo`,[`orbit`,`ember`],[`Solar Halo`,`Sonnenkranz`,`Güneş Halesi`],[`Two more shears, all of them ablaze.`,`Zwei Scheren mehr, und alle brennen.`,`İki makas daha, hepsi alev alev.`]),l7(`requiem`,[`corpse`,`souls`],[`Requiem`,`Requiem`,`Ağıt`],[`Souls explode where they land.`,`Seelen explodieren beim Einschlag.`,`Ruhlar düştükleri yerde patlar.`]),l7(`troupe`,[`phantom`,`decoy`],[`Shadow Troupe`,`Schattentruppe`,`Gölge Kumpanyası`],[`The scarecrow explodes when it falls.`,`Die Strohpuppe explodiert, wenn sie fällt.`,`Korkuluk devrilince patlar.`]),l7(`maiden`,[`thorns`,`barrier`],[`Iron Quilt`,`Eiserne Decke`,`Demir Yorgan`],[`A breaking barrier hurls spikes everywhere.`,`Bricht die Barriere, fliegen Stacheln in alle Richtungen.`,`Bariyer kırılınca her yana dikenler saçılır.`]),l7(`pact`,[`rage`,`leech`],[`Crimson Pact`,`Purpurpakt`,`Kızıl Anlaşma`],[`Below half health you steal three times the life.`,`Unter halbem Leben stiehlst du dreimal so viel.`,`Canın yarının altındayken üç kat can çalarsın.`]),l7(`horizon`,[`heavy`,`pull`],[`Event Horizon`,`Ereignishorizont`,`Olay Ufku`],[`Every sixth attack opens a small black hole.`,`Jeder sechste Angriff öffnet ein kleines Schwarzes Loch.`,`Her altıncı saldırı küçük bir kara delik açar.`]),l7(`constellation`,[`wisp`,`needles`],[`Constellation`,`Sternbild`,`Takımyıldız`],[`Wisps fire homing needles too.`,`Auch Irrlichter verschießen suchende Nadeln.`,`Işık ruhları da güdümlü iğne atar.`]),l7(`raijin`,[`thunder`,`static`],[`Raijin’s Dance`,`Raijins Tanz`,`Raijin’in Dansı`],[`Dodging releases all charge as a storm.`,`Ausweichen entlädt alles in einem Gewitter.`,`Kaçınma tüm yükü fırtına olarak boşaltır.`]),l7(`refrain`,[`echo`,`haste`],[`Endless Refrain`,`Endloser Refrain`,`Bitmeyen Nakarat`],[`Echoed skills strike at full strength.`,`Wiederholte Fähigkeiten treffen mit voller Kraft.`,`Tekrarlanan yetenekler tam güçle vurur.`]),l7(`stitches`,[`crit`,`needles`,`flurry`],[`Thousand Stitches`,`Tausend Stiche`,`Bin Dikiş`],[`Twice as many needles.`,`Doppelt so viele Nadeln.`,`İki kat fazla iğne.`]),l7(`starroad`,[`comet`,`speed`],[`Star Road`,`Sternenstraße`,`Yıldız Yolu`],[`Fallen stars explode.`,`Gefallene Sterne explodieren.`,`Düşen yıldızlar patlar.`]),l7(`storm`,[`volt`,`crit`],[`Eye of the Storm`,`Auge des Sturms`,`Fırtınanın Gözü`],[`Critical hits always chain lightning.`,`Kritische Treffer springen immer als Blitz über.`,`Kritik vuruşlar her zaman şimşek sıçratır.`])],d7=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),f7=Math.PI,p7=f7/180,m7=(e,t,n)=>Math.max(t,Math.min(n,e)),Q=(...e)=>e.map((e,t)=>t===12?e:e*p7),h7={gs:Q(-8,4,-12,0,-18,-118,88,0,8,0,16,-18,0,0),kt:Q(-14,6,-6,0,-14,-42,98,0,-18,0,12,-40,.02,0),ss:Q(14,4,14,0,-18,-50,98,0,-34,14,8,-66,.02,0),bw:Q(-10,2,4,0,-14,-34,0,0,-26,0,18,-36,0,0),st:Q(-6,2,-30,0,-16,-44,0,0,6,0,16,-22,0,0)},g7={gs:[[[0,Q(-8,4,-12,0,-18,-118,88,0,8,0,16,-18,0,0)],[.24,Q(-58,-4,-82,-70,0,-40,150,0,-30,-40,20,-30,.04,-20)],[.44,Q(62,14,-84,62,0,-6,180,0,30,0,50,-30,.1,20)],[.72,Q(66,14,-78,78,0,-12,180,0,30,0,50,-30,.08,18)]],[[0,Q(66,12,-70,70,0,-14,178,0,20,0,40,-30,.05,10)],[.24,Q(64,6,-80,88,0,-30,170,0,10,0,40,-30,.05,16)],[.44,Q(-60,12,-86,-52,0,-4,180,0,-20,0,50,-30,.1,-24)],[.72,Q(-62,12,-82,-66,0,-10,178,0,-20,0,50,-30,.07,-20)]],[[0,Q(-30,0,-90,-40,0,-30,150,0,-50,0,10,-40,.02,0)],[.3,Q(-10,-26,-186,0,-6,-20,150,0,-176,0,10,-20,-.05,0)],[.46,Q(8,42,-58,0,4,0,178,0,-50,0,-10,-10,.16,0)],[.78,Q(8,40,-52,0,4,0,176,0,-46,0,-10,-10,.15,0)]]],kt:[[[0,Q(-14,6,-6,0,-14,-42,98,0,-18,0,12,-40,.02,0)],[.2,Q(-48,-2,-120,-46,0,-50,150,0,-20,0,20,-50,.02,-12)],[.42,Q(48,16,-56,56,0,-4,182,0,34,0,30,-30,.09,14)],[.75,Q(50,14,-50,66,0,-10,180,0,34,0,30,-30,.07,12)]],[[0,Q(48,12,-50,60,0,-14,178,0,20,0,24,-30,.05,10)],[.2,Q(50,8,-58,82,0,-34,172,0,10,0,24,-40,.05,12)],[.42,Q(-46,6,-104,-48,0,-4,180,0,-26,0,40,-30,.07,-16)],[.75,Q(-46,6,-100,-56,0,-10,176,0,-26,0,40,-30,.05,-12)]],[[0,Q(-40,0,-70,-50,0,-80,130,0,-20,0,20,-50,.04,-20)],[.22,Q(-52,4,-62,-70,0,-100,160,0,-60,20,0,-30,.08,-30)],[.4,Q(34,18,-88,8,0,-2,180,0,50,0,30,-10,.12,20)],[.75,Q(34,16,-86,10,0,-8,180,0,46,0,30,-10,.1,18)]]],ss:[[[0,Q(14,4,14,0,-18,-50,98,0,-34,14,8,-66,.02,0)],[.24,Q(-44,0,-96,-60,0,-50,150,0,-52,20,6,-60,.03,-10)],[.44,Q(44,12,-74,52,0,-4,180,0,-20,0,30,-76,.08,12)],[.74,Q(44,12,-66,62,0,-12,178,0,-20,0,30,-76,.06,10)]],[[0,Q(40,8,-60,60,0,-20,176,0,-24,0,26,-70,.04,10)],[.24,Q(48,6,-70,84,0,-34,172,0,-24,0,26,-70,.04,10)],[.44,Q(-40,8,-88,-48,0,-4,180,0,-50,20,6,-60,.07,-12)],[.74,Q(-40,8,-84,-56,0,-10,178,0,-50,20,6,-60,.05,-10)]]]},_7=[[0,Q(-30,2,-40,0,-14,-70,0,0,-88,10,0,-4,.02,-20)],[.3,Q(-58,0,-84,-56,0,-112,0,0,-90,52,0,0,.04,-28)],[.42,Q(-52,-4,-70,-86,0,-60,0,0,-90,48,0,0,.04,-26)],[.8,Q(-30,2,-30,-20,-14,-50,0,0,-80,26,0,-8,.02,-18)]],e9=[[0,Q(-10,0,-60,0,-10,-50,0,0,0,0,16,-30,0,0)],[.28,Q(-34,-12,-140,-30,0,-40,-24,0,-30,0,30,-40,-.02,-10)],[.44,Q(26,18,-78,20,0,-6,46,0,30,0,40,-20,.08,10)],[.8,Q(18,12,-70,14,0,-16,36,0,24,0,30,-20,.05,6)]],t9=Q(0,48,-70,20,10,-100,100,0,-70,-20,-10,-100,.2,0),n9=Q(0,-16,-165,0,-10,-10,170,0,-160,0,10,-10,-.03,0),r9=Q(24,14,20,0,-20,-70,100,0,-80,24,0,-20,.1,0),i9=Q(0,-8,-170,0,-20,0,178,0,-20,0,14,-100,0,0),a9=e=>e*e*(3-2*e),o9=(e,t)=>{let n=0;for(;n<e.length-1&&e[n+1][0]<t;)n++;if(n>=e.length-1)return e[e.length-1][1];let r=e[n],i=e[n+1],a=n===1?(e=>1-(1-e)**3)((t-r[0])/(i[0]-r[0])):a9((t-r[0])/(i[0]-r[0]));return r[1].map((e,t)=>e+(i[1][t]-e)*a)},s9=class e{g;x=0;z=0;vx=0;vz=0;r=.42;face=0;hp=100;st;pow=new Map;knots=new Set;w;tier=0;oldTier=0;whet=1;maxCut=1;model;lock=!1;dead=!1;rollT=0;rollX=0;rollZ=1;charges=1;dodgeCd=0;inv=0;atkT=0;atkDur=0;atkU=-1;struck=!1;combo=0;atkN=0;skillCd=0;artCd=0;hurtFx=0;barrier=0;guard=0;phantom=0;rush=0;charge=0;lookX=0;lookZ=0;dummy=null;freezeShots=0;hitN=0;ph=0;lava=0;blinkT=3;exprT=0;pose=h7.kt.slice();act=null;dash=null;sec={a:0,b:0,va:0,vb:0,yaw:0};orbs;orbT=0;wispT=[];fox=[];mothT=0;step=0;cometT=0;ward=null;timeT=0;wmesh=[];aim=null;mv=0;dealt=0;taken=0;smooth=0;get rolling(){return this.rollT>0}get cls(){return t7[this.w.c]}n(e){return this.pow.get(e)??0}k(e){return this.knots.has(e)}constructor(e,t){this.g=e,this.w=r7.find(e=>e.c===t&&e.r===0),this.model=new ax(q.look),e.v.scene.add(this.model.group),this.orbs=ub(new gf(m6(`orbitblade`),sb,10),eb({rim:1}),!1,!1),this.orbs.count=0,this.orbs.frustumCulled=!1,e.v.scene.add(this.orbs),this.recalc(),this.hp=this.st.hp,this.mount(),this.charges=this.st.dodges}dispose(){this.model.group.removeFromParent(),this.orbs.removeFromParent(),this.dummy?.o.removeFromParent(),this.fox.forEach(e=>e.o.removeFromParent()),this.fox=[],this.model.fx.dis=1}mount(){let e=this.model;for(let e of this.wmesh)e.removeFromParent();this.wmesh=[];let t=(t,n)=>{let r=ub(new cd(m6(t),sb),e.fx);return r.frustumCulled=!1,n.add(r),this.wmesh.push(r),r};this.w.c===`bw`?t(this.w.m,e.handL):t(this.w.m,e.handR),this.w.s&&t(this.w.s,e.handL).position.set(0,.02,.07),e.handL.rotation.set(0,0,0),e.handR.rotation.set(0,0,0)}equip(e,t){this.oldTier=this.tier,this.w=e,this.tier=t,this.whet=1,this.combo=this.atkN=0,this.atkU=-1,this.guard=e.c===`ss`?25:0,this.mount(),this.recalc(),lx(`weapons`,e.id),this.exprT=1,this.model.setExpr(`happy`)}gain(e){this.pow.set(e,this.n(e)+1),lx(`seen`,e);let t=c7[e];this.g.text(this.x,2.2,this.z,Y(t.name),`#fff3d6`,17),e===`hp`&&(this.recalc(),this.heal(25));for(let e of u7)!this.knots.has(e.id)&&e.need.every(e=>this.n(e))&&(this.knots.add(e.id),lx(`knots`,e.id),J(`knot`),this.g.ui.knot(e),this.g.fx.pillar(this.x,this.z,1.1,6,`#ff5a78`,1));this.recalc(),this.exprT=1,this.model.setExpr(`happy`),e===`barrier`&&(this.barrier=Math.max(this.barrier,20*this.n(`barrier`)))}recalc(){let e=q.meta,t=this.cls,n=e=>this.n(e),r=1+.15*n(`flurry`);this.st={hp:Math.round((100+(e.vital??0)*10+n(`hp`)*25)*this.maxCut),dmg:(1+(e.edge??0)*.05+n(`might`)*.15+n(`heavy`)*.45+(n(`glass`)?.7:0))*this.whet,as:r*(1-.18*Math.min(2,n(`heavy`))*.9),speed:5.1*(1+(e.swift??0)*.04+n(`speed`)*.1+(n(`tiny`)?.1:0)),crit:t.crit+(e.crit??0)*.04+n(`crit`)*.1,critMul:1.8,area:1+n(`wide`)*.2+n(`heavy`)*.14,armor:t.armor,cdr:1/(1+n(`haste`)*.18),dodgeCd:1.15/(1+(e.swift??0)*.05),dodges:1+n(`dash`)},this.hp=Math.min(this.hp,this.st.hp);let i=n(`tiny`)?.72:1;this.r=.42*i,this.model.group.scale.setScalar(1.08*i)}wdmg(){return this.cls.dmg*[1,1.28,1.6,1.95][this.w.r]*(1+this.tier*.42)*this.st.dmg}heal(e){if(this.dead)return;let t=Math.min(e,this.st.hp-this.hp);if(t<=.5)this.hp+=Math.max(0,t);else if(this.hp+=t,t>=3){this.g.text(this.x,2,this.z,`+`+Math.round(t),`#8dffa8`,17),J(`heal`,.5,1,.3);for(let e=0;e<6;e++)this.g.fx.p({x:this.x+d7(-.5,.5),y:d7(.3,1.2),z:this.z+d7(-.4,.4),vy:1.6,shape:K.cross,s0:.26,s1:.05,life:.8,drag:.5},`#8dffa8`)}}onRoom(){this.rollT=0,this.dash=null,this.inv=.8,this.barrier=Math.max(this.barrier,0),this.n(`barrier`)&&!this.g.node.cleared&&(this.barrier=20*this.n(`barrier`)),this.killDummy(!1),this.ward=null,this.aim=null,this.fox.forEach(e=>{e.x=this.x,e.z=this.z}),this.freezeShots=0}onClear(){this.n(`regen`)&&this.heal(5*this.n(`regen`)),this.exprT=1.2,this.model.setExpr(`happy`)}hit(e,t,n){if(e.dead||e.hidden)return 0;let r=this.g,i=e=>this.n(e),a=this.wdmg()*t,o=n.src!==`proc`;i(`rage`)&&(a*=1+.7*i(`rage`)/1.4*(1-this.hp/this.st.hp)),i(`crowd`)&&r.inR(e.x,e.z,1.8).length>2&&(a*=1+.35*i(`crowd`)),i(`slayer`)&&(e.boss||e.elite)&&(a*=1+.3*i(`slayer`)),i(`gold`)&&(a*=1+Math.min(.5,r.coins*.0025*i(`gold`))),this.ward&&this.artLv>=3&&Math.hypot(this.x-this.ward.x,this.z-this.ward.z)<this.ward.r&&(a*=1.3);let s=!!n.big;this.phantom>0&&n.src===`atk`&&(a*=1+1.5*i(`phantom`),s=!0,this.phantom=Math.min(this.phantom,.12));let c=!n.noCrit&&Math.random()<this.st.crit+(n.src===`proc`?-.05:0);c&&(a*=this.st.critMul,s=!0);let l=i(`wild`)&&o?[`fire`,`ice`,`volt`,`venom`][Math.floor(d7(4))]:n.el??this.w.el,u=g5[l],d=n.kx??0,f=n.kz??0,p=e.damage(a,{src:n.src,crit:c,x:this.x,z:this.z,kx:d*(n.kb??3),kz:f*(n.kb??3),col:u[0]});if(p<=0)return 0;if(this.dealt+=p,r.fx.hit(e.x-d*e.r*.6,e.y+e.h*.55,e.z-f*e.r*.6,c?`#ffe08a`:u[1],d,f,s),n.src===`atk`&&J(c?`crit`:Math.random()<.5?`hit1`:`hit2`,c?.75:.5),c?(r.hitstop(.045),r.shake(.16)):s&&r.shake(.14),n.stun&&e.stun(n.stun),i(`leech`)&&this.heal2(p*.02*i(`leech`)*(this.k(`pact`)&&this.hp<this.st.hp*.5?3:1)),c&&this.w.id===`kt1`&&this.heal2(.8),o){let t=i(`ember`)+ +(l===`fire`),a=i(`frost`)+ +(l===`ice`),o=i(`volt`)+ +(l===`volt`&&this.w.id!==`kt2`),s=i(`venom`)+ +(l===`venom`);if(t&&e.burn(this.wdmg()*.16*(1+.5*(t-1)),3),s&&(e.poison+=this.wdmg()*.05*s),a&&e.chillUp((n.src===`skill`?.3:.17)*(1+.4*(a-1))*Math.min(1.6,this.cls.rate*1.6)),this.hitN++,o&&(this.hitN%4==0||c&&this.k(`storm`))?this.chain(e,.5+.15*o,(this.k(`super`)?6:3)+ +(o>1)):c&&this.k(`storm`)&&this.chain(e,.5,3),this.k(`shock`)&&e.burnT>0&&e.chill>.3){e.burnT=0,e.chill=0,r.fx.burst(e.x,e.z,`#ff9a5a`,1.9,`#a0e8ff`),J(`boom`,.5,1.4);for(let t of r.inR(e.x,e.z,1.9))this.hit(t,1.5,{src:`proc`,el:`fire`})}if(i(`shard`)&&Math.random()<.28*i(`shard`)){let t=r.nearest(e.x,e.z,7,new Set([e]));t&&r.shoot({x:e.x,z:e.z,ang:Math.atan2(t.x-e.x,t.z-e.z),sp:13,bad:!1,sh:K.ice,col:`#8ae0ff`,size:.6,dmg:.45,src:`proc`,el:`ice`,hit:new Set([e]),life:1.2})}if(c&&i(`needles`)&&this.needles(e.x,e.z,(1+i(`needles`))*(this.k(`stitches`)?2:1)),c&&i(`nova`)){r.fx.burst(e.x,e.z,`#ffb040`,1.7),J(`boom`,.35,1.5);for(let t of r.inR(e.x,e.z,1.7))t!==e&&this.hit(t,.6,{src:`proc`,el:`fire`,noCrit:!0})}if(i(`execute`)&&!e.boss&&!e.dead&&e.hp<e.max*.18&&(r.fx.slash(e.x,1,e.z,d7(6),1.6,3,`#ffffff`,`#ff2f50`,{tilt:.7}),r.text(e.x,2,e.z,`✂`,`#ff5a78`,24),e.damage(e.hp+1,{src:`proc`})),i(`pull`)&&n.src===`atk`)for(let t of r.inR(e.x,e.z,2.8))t!==e&&!t.boss&&(t.kx+=(e.x-t.x)*2.2,t.kz+=(e.z-t.z)*2.2)}return p}heal2(e){this.hp=Math.min(this.st.hp,this.hp+e)}chain(e,t,n){let r=this.g,i=new Set([e]),a=e;J(`zap`,.4);for(let e=0;e<n;e++){let e=r.nearest(a.x,a.z,4.4,i);if(!e)break;r.fx.bolt(a.x,a.y+a.h*.5,a.z,e.x,e.y+e.h*.5,e.z,`#ffe14a`),r.fx.light(e.x,1,e.z,`#ffe14a`,3,1.6,.15),this.k(`super`)&&e.frozen>0?(e.frozen=0,r.fx.burst(e.x,e.z,`#a0e8ff`,1.4),this.hit(e,t*2.2,{src:`proc`,el:`ice`})):this.hit(e,t,{src:`proc`,el:`volt`}),i.add(e),a=e}}needles(e,t,n){for(let r=0;r<n;r++)this.g.shoot({x:e,z:t,y:.9,ang:d7(6.28),sp:11,bad:!1,sh:K.needle,col:`#ff8a9a`,size:.85,asp:1,dmg:.32,src:`proc`,home:9,life:1.6,el:`none`,trail:`#ff5a78`})}crescent(e,t=.8,n=1){this.g.shoot({x:this.x,z:this.z,y:.7,ang:e,sp:12,bad:!1,sh:K.crescent,col:`#c8a8ff`,size:1.7*n*this.st.area,r:.75*n*this.st.area,dmg:t,src:`proc`,el:`moon`,pierce:9,life:.85,trail:`#a884ff`})}boomAt(e,t,n,r,i,a={}){this.g.fx.burst(e,t,g5[i][1],n,g5[i][0]);for(let o of this.g.inR(e,t,n)){let n=Math.hypot(o.x-e,o.z-t)||1;this.hit(o,r,{src:`proc`,el:i,kx:(o.x-e)/n,kz:(o.z-t)/n,kb:5,...a})}}pool(e,t,n,r,i,a){let o=this.g,s=o.fx.decal(s8.pool,e,t,n,n,d7(6),i,g5[a][1],.85),c=0,l=()=>{if(!(c++*.35>i||s.dead)){for(let i of o.inR(e,t,n*.9))this.hit(i,r,{src:`proc`,el:a,noCrit:!0}),a===`fire`&&i.burn(this.wdmg()*.12,1.5);o.fx.p({x:e+d7(-n,n)*.6,y:.1,z:t+d7(-n,n)*.6,vy:2,shape:K.flame,rot:f7/2,s0:.8,s1:.2,life:.5,drag:0},g5[a][0]),o.after(.35,l)}};l()}shotHit(e,t){let n=this.g,r=Math.hypot(e.vx,e.vz)||1;if(this.hit(t,e.dmg,{src:e.src,el:e.el,kx:e.vx/r,kz:e.vz/r,kb:e.src===`atk`?2.4:1}),e.splash){n.fx.burst(e.x,e.z,g5[e.el===`none`?`moon`:e.el][1],e.splash),J(`boom`,.3,1.5);for(let r of n.inR(e.x,e.z,e.splash))if(r!==t){let t=Math.hypot(r.x-e.x,r.z-e.z)||1;this.hit(r,e.dmg*.6,{src:e.src,el:e.el,kx:(r.x-e.x)/t,kz:(r.z-e.z)/t,kb:3})}if(this.w.id===`st2`&&e.src===`atk`)for(let r=0;r<5;r++)n.shoot({x:e.x,z:e.z,ang:r*1.2566+d7(.5),sp:11,bad:!1,sh:K.ice,col:`#8ae0ff`,size:.6,dmg:e.dmg*.3,src:`proc`,el:`ice`,life:.6,hit:new Set([t])})}}startAtk(){let e=this.st,t=this.cls.rate/(e.as*(this.rush>0?1.4:1)*(this.timeT>0&&this.artLv>=3?1.35:1));this.atkDur=t,this.atkU=0,this.struck=!1,this.atkN++;let n=g7[this.w.c];this.combo=n?(this.combo+1)%n.length:0}strike(){let e=this.g,t=this.w.c,n=this.cls,r=this.face,i=this.w.el,a=g5[this.n(`wild`)?[`fire`,`ice`,`volt`,`venom`][Math.floor(d7(4))]:i===`none`?this.n(`ember`)?`fire`:this.n(`frost`)?`ice`:this.n(`volt`)?`volt`:this.n(`venom`)?`venom`:`none`:i],o=this.st.area;if(!n.ranged){let i=t===`gs`&&this.combo===2,s=t===`kt`&&this.combo===2,c=n.range*o*(i?1.02:s?1.2:1),l=i?2.2:s?1.25:n.arc,u=i?1.55:s?1.35:1;if(J(t===`gs`?`heavy`:Math.random()<.5?`swing1`:`swing2`,.5),this.arcHit(r,c,l,u,i?.3:0,t===`gs`?4.5:2.6,i),i){let t=this.x+Math.sin(r)*c*.62,n=this.z+Math.cos(r)*c*.62;e.fx.slash(this.x,1,this.z,r,c,2.4,a[0],a[1],{tilt:1.45,life:.3,inner:.3}),e.fx.burst(t,n,a[1],1.7*o,`#fff0d8`),e.fx.decal(s8.scorch,t,n,1.2,1.2,d7(6),1.6,`#1a1028`),e.shake(.32),J(`slam`,.6),this.w.id===`gs2`&&this.pool(t,n,1.35*o,.28,3.2,`fire`)}else e.fx.slash(this.x,.78,this.z,r,c*1.04,l+.5,a[0],a[1],{dir:t===`gs`?this.combo===0?1:-1:s?1:this.combo%2==1?-1:1,tilt:s?0:this.combo%2?-.22:.22,life:t===`gs`?.36:.24,inner:t===`gs`?.28:.38});if(this.n(`twin`))for(let t=1;t<=this.n(`twin`);t++)e.after(.11*t,()=>{this.dead||(e.fx.slash(this.x,.8,this.z,this.face,c*1.12,l+.4,`#efe4ff`,`#a884ff`,{dir:t%2?-1:1,tilt:.35,life:.26,inner:.5}),this.arcHit(this.face,c*1.08,l,u*.42,0,1))});if(this.w.id===`gs3`&&this.crescent(r,.55,1.15),this.w.id===`kt2`&&this.atkN%4==0){let t=e.nearest(this.x+Math.sin(r)*1.5,this.z+Math.cos(r)*1.5,4);t&&this.lightning(t.x,t.z,1.5)}if(this.w.id===`kt3`&&this.atkN%5==0){e.fx.strip(s8.beam,this.x,this.z,r,24,.5,.3,`#b98aff`),e.impact(.35),e.shake(.3),J(`crit`,.8,.7);for(let t of[...e.foes]){let e=t.x-this.x,n=t.z-this.z,i=e*Math.sin(r)+n*Math.cos(r),a=Math.abs(e*Math.cos(r)-n*Math.sin(r));i>-.5&&a<.7+t.r&&this.hit(t,1.7,{src:`skill`,el:`moon`,big:!0})}}this.w.id===`ss3`&&this.guard>=30&&(this.guard=5,this.boomAt(this.x+Math.sin(r)*1.4,this.z+Math.cos(r)*1.4,2.6,1.8,`fire`,{src:`skill`}),e.shake(.35),J(`boom`,.7))}else if(t===`bw`){J(`arrow`,.55);let t=+(this.w.id===`bw1`),s=1+t+this.n(`twin`),c=t?.64:s>1?.85:1,l=this.w.id===`bw3`&&this.atkN%3==0;for(let t=0;t<s;t++){let u=(t-(s-1)/2)*.13;e.shoot({x:this.x+Math.sin(r)*.5,z:this.z+Math.cos(r)*.5,y:.85,ang:r+u,sp:l?20:17,bad:!1,sh:l?K.star:K.arrow,col:l?`#ffb8e0`:a[1]===`#8fb4ff`?`#cfe0ff`:a[1],size:(l?1.5:1.35)*o,r:(l?.5:.24)*o,dmg:(l?1.9:1)*c,pierce:(l?9:0)+this.n(`crowd`),life:n.range*1.15/17,el:i,spin:l?14:void 0,trail:l?`#ff90c8`:void 0})}e.fx.star(this.x+Math.sin(r)*.8,.85,this.z+Math.cos(r)*.8,a[0],1,.1)}else{J(`orb`,.5);let t=1+this.n(`twin`),s=this.w.id===`st3`;for(let c=0;c<t;c++)e.shoot({x:this.x+Math.sin(r)*.7,z:this.z+Math.cos(r)*.7,y:.95,ang:r+(c-(t-1)/2)*.3,sp:s?5.2:9.5,bad:!1,sh:s?K.void:i===`fire`?K.flame:i===`ice`?K.ice:K.orb,col:i===`none`?`#7ab8ff`:a[1],size:(s?1.3:i===`fire`?1.4:.85)*o,r:(s?.6:.32)*o,dmg:(t>1?.72:1)*(s?.42:1),pierce:s?99:this.n(`crowd`),life:s?1.9:n.range/9.5,el:i,splash:s?0:1.25*o,home:3,trail:a[1],tick:s?(t,n)=>{t.spin=3;for(let r of e.inR(t.x,t.z,2.6))r.boss||(r.kx+=(t.x-r.x)*n*26,r.kz+=(t.z-r.z)*n*26);((t.t-n)/.24|0)!=(t.t/.24|0)&&t.hit.clear()}:void 0})}if(this.n(`crescent`)&&this.atkN%4==0){let e=this.k(`fullmoon`)?8:this.n(`crescent`);for(let t=0;t<e;t++)this.crescent(r+(e===8?t*f7/4:(t-(e-1)/2)*.4),.7+.15*this.n(`crescent`))}if(this.k(`horizon`)&&this.atkN%6==0){let e=this.aim;e&&this.hole(e.x,e.z,2.2,.25,1.1)}}arcHit(e,t,n,r,i,a,o=!1){let s=this.g,c=0;for(let l of[...s.foes]){if(l.dead||l.hidden)continue;let s=l.x-this.x,u=l.z-this.z,d=Math.hypot(s,u);d>t+l.r||d>l.r+.5&&Math.abs(gS(e,Math.atan2(s,u)))>n/2+Math.asin(Math.min(1,l.r/d))*.8||this.hit(l,r,{src:`atk`,kx:s/(d||1),kz:u/(d||1),kb:a,stun:i,big:o})>0&&c++}c&&this.w.c===`ss`&&(this.guard=Math.min(30,this.guard+2+c)),c&&s.hitstop(this.w.c===`gs`?.06:.028);for(let r of s.shots)if(r.bad&&!r.dead&&!r.ghost){let i=r.x-this.x,a=r.z-this.z;Math.hypot(i,a)<t+.2&&Math.abs(gS(e,Math.atan2(i,a)))<n/2+.1&&(r.dead=!0,s.fx.star(r.x,r.y,r.z,r.col,1.1),s.fx.spark(r.x,r.y,r.z,r.col,4,5))}}lightning(e,t,n,r=1.1){let i=this.g;i.fx.bolt(e+d7(-1,1),9,t,e,0,t,`#ffe14a`,.3,.24),i.fx.burst(e,t,`#ffd040`,r,`#fffbd0`),J(`zap`,.6),i.shake(.18);for(let a of i.inR(e,t,r))this.hit(a,n,{src:`proc`,el:`volt`})}hole(e,t,n,r,i,a){let o=this.g,s=o.shoot({x:e,z:t,y:.8,ang:0,sp:0,bad:!1,sh:K.void,col:`#a070ff`,size:n*.75,r:0,dmg:0,life:i,ghost:!0,spin:4,tick:(i,a)=>{for(let r of o.inR(e,t,n*1.35)){let n=Math.hypot(r.x-e,r.z-t)||1;r.boss||(r.kx+=(e-r.x)/n*a*46,r.kz+=(t-r.z)/n*a*46)}if(((i.t-a)/.25|0)!=(i.t/.25|0)){for(let i of o.inR(e,t,n))this.hit(i,r,{src:`proc`,el:`moon`,kb:0});o.fx.p({x:e+d7(-n,n),y:.8,z:t+d7(-n,n),shape:K.spark,s0:.5,s1:0,life:.3},`#c8a8ff`)}},end:a});s.pierce=999,o.fx.decal(s8.magic,e,t,n,n,0,i,`#a070ff`),J(`magic`,.5,.7)}used(){this.n(`rush`)&&(this.rush=4*(this.n(`rush`)>1?1.6:1)),this.exprT=.7,this.model.setExpr(`fierce`),gb(12)}skill(){this.skillCd>0||this.dead||this.rolling||this.dash||(this.skillCd=this.cls.cd*this.st.cdr,this.used(),this.doSkill(1),this.n(`echo`)&&this.g.after(.55,()=>{this.dead||this.doSkill(this.k(`refrain`)?1:.5,!0)}))}doSkill(e,t=!1){let n=this.g,r=this.cls.skill,i=this.aim??n.nearest(this.x,this.z,9),a=i?Math.atan2(i.x-this.x,i.z-this.z):this.face,o=g5[this.w.el===`none`?`moon`:this.w.el],s=this.st.area;if(t||(this.face=a),this.atkU=-1,r===`meteor`){let r=i?Math.min(6,Math.hypot(i.x-this.x,i.z-this.z)):3,c=this.x+Math.sin(a)*r,l=this.z+Math.cos(a)*r,u=()=>{let t=2.9*s;n.fx.burst(this.x,this.z,o[1],t,o[0]),n.fx.pillar(this.x,this.z,1.3,7,o[1],.5),n.fx.decal(s8.scorch,this.x,this.z,t*.8,t*.8,d7(6),3,`#1a1028`),n.shake(.75),n.hitstop(.09),n.impact(.5),J(`slam`,1,.8);for(let r of n.inR(this.x,this.z,t)){let t=Math.hypot(r.x-this.x,r.z-this.z)||1;this.hit(r,3.1*e,{src:`skill`,kx:(r.x-this.x)/t,kz:(r.z-this.z)/t,kb:7,stun:1,big:!0})}this.w.id===`gs2`&&this.pool(this.x,this.z,2.4,.35,4,`fire`)};if(t){u();return}this.inv=.75,this.play(n9,.42),J(`dash`,.7),this.dash={t:0,d:.42,vx:(c-this.x)/.42,vz:(l-this.z)/.42,f:e=>{this.model.group.position.y=Math.sin(e*f7)*2.6},e:()=>{this.play(g7.gs[2].map(([e,t])=>[Math.max(0,(e-.4)/.6),t]),.35),u()}}}else if(r===`iai`){let r=this.x,i=this.z,c=()=>{let t=n.foes.filter(e=>{let t=e.x-r,n=e.z-i,o=t*Math.sin(a)+n*Math.cos(a),c=Math.abs(t*Math.cos(a)-n*Math.sin(a));return!e.dead&&!e.hidden&&o>-.8&&o<7.2&&c<1.3*s+e.r});n.after(.2,()=>{t.length&&(n.hitstop(.1),n.impact(.55),n.shake(.4),J(`crit`,1,.8));for(let r of t)for(let t=0;t<3;t++)n.after(t*.06,()=>{n.fx.slash(r.x,r.y+.7,r.z,d7(6.28),1.7,3,`#ffffff`,o[1],{tilt:d7(-1.2,1.2),life:.22,inner:.55}),this.hit(r,1.05*e,{src:`skill`,big:!0,kb:1})})})};if(t){c();return}this.inv=.4,this.play(g7.kt[2][2][1],.4),J(`dash`,.8,1.2),n.fx.strip(s8.beam,r,i,a,6.2,.45,.35,o[1]),this.dash={t:0,d:.15,vx:Math.sin(a)*6.2/.15,vz:Math.cos(a)*6.2/.15,f:()=>n.ghosts.add(this.model.group,o[1],.35),e:c}}else if(r===`bash`){let r=new Set,i=()=>{let t=this.x+Math.sin(this.face)*.8,i=this.z+Math.cos(this.face)*.8;for(let a of n.inR(t,i,1.35*s))r.has(a)||(r.add(a),this.hit(a,2.2*e,{src:`skill`,kx:Math.sin(this.face),kz:Math.cos(this.face),kb:11,stun:1.5,big:!0}),n.hitstop(.07),n.shake(.4),J(`block`,.9,.8));for(let e of n.shots)e.bad&&!e.dead&&!e.ghost&&Math.hypot(e.x-t,e.z-i)<1.8&&this.reflect(e);n.fx.puff(this.x,.2,this.z,`#fff0e0`,1,1,.7)};if(t){n.fx.burst(this.x,this.z,o[1],2.4,o[0]);for(let t of n.inR(this.x,this.z,2.4))this.hit(t,1.8*e,{src:`skill`,stun:.8,kb:5});return}this.inv=.55,this.guard=30,this.play(r9,.5),J(`dash`,.8,.8),n.fx.slash(this.x,.8,this.z,a,1.7,2,o[0],o[1],{inner:.6}),this.dash={t:0,d:.42,vx:Math.sin(a)*13,vz:Math.cos(a)*13,f:i}}else if(r===`rain`){let r=i?.x??this.x+Math.sin(a)*4,c=i?.z??this.z+Math.cos(a)*4,l=2.7*s;if(!t){this.play(n9,.5),J(`arrow`,.9,.8);for(let e=0;e<5;e++)n.fx.p({x:this.x,y:1.4,z:this.z,vy:16,vx:d7(-2,2),vz:d7(-2,2),shape:K.streak,s0:.7,s1:.4,asp:4,life:.4,drag:0},o[0])}n.fx.decal(s8.magic,r,c,l,l,0,2.3,o[1]);for(let t=0;t<11;t++)n.after(.3+t*.17,()=>{for(let e=0;e<4;e++){let e=d7(6.28),t=Math.sqrt(d7())*l,i=r+Math.cos(e)*t,a=c+Math.sin(e)*t;n.fx.bolt(i+.5,7,a-.4,i,0,a,o[0],.05,.12),n.fx.spark(i,.1,a,o[1],3,4)}J(`arrow`,.25,1.4);for(let t of n.inR(r,c,l))this.hit(t,.42*e,{src:`skill`,kb:0}),t.slowT=.6})}else if(r===`well`){let r=i?.x??this.x+Math.sin(a)*4,c=i?.z??this.z+Math.cos(a)*4,l=2.9*s;t||this.play(e9,.5),this.hole(r,c,l,.24*e,1.7,()=>{n.fx.burst(r,c,o[1],l,`#ffffff`),n.fx.pillar(r,c,1.4,6,o[1],.5),n.shake(.6),n.impact(.4),J(`boom`,1);for(let t of n.inR(r,c,l))this.hit(t,2.4*e,{src:`skill`,big:!0,stun:.5})})}}reflect(e){e.bad=!1,e.vx*=-1.7,e.vz*=-1.7,e.dmg=.9,e.src=`proc`,e.el=`none`,e.home=5,e.life=2,e.hit.clear(),e.reflected=!0,this.g.fx.star(e.x,e.y,e.z,`#ffffff`,1.3)}get artLv(){return q.arts[q.art]??1}art(){if(this.artCd>0||this.dead)return;let e=i7.find(e=>e.id===q.art),t=this.artLv,n=this.g,r=1+.28*(t-1),i=this.x,a=this.z;if(this.artCd=e.cd*this.st.cdr,this.used(),this.play(n9,.4),J(`magic`,.8),e.id===`nova`){let e=(e,r)=>{n.fx.burst(this.x,this.z,`#ffd36b`,e,`#fff4d0`),n.fx.slash(this.x,.7,this.z,0,e,6.28,`#fff4d0`,`#ffb84a`,{life:.4,inner:.5}),n.shake(.5),J(`boom`,.8,1.1);for(let i of n.inR(this.x,this.z,e)){let e=Math.hypot(i.x-this.x,i.z-this.z)||1;this.hit(i,r,{src:`skill`,el:`moon`,kx:(i.x-this.x)/e,kz:(i.z-this.z)/e,kb:10,stun:t>=5?1.3:.2,big:!0})}for(let t of n.shots)t.bad&&Math.hypot(t.x-this.x,t.z-this.z)<e+.6&&(t.dead=!0,n.fx.star(t.x,t.y,t.z,t.col,.9))};e(3.3,2*r),t>=3&&n.after(.4,()=>e(4.3,1.3*r))}else if(e.id===`fox`)for(let e=0;e<(t>=5?2:1);e++){let r=new co,o=h6(`fox`),s=new tf(m6(`fox`),sb);r.add(o.root,s),s.bind(o.skel,new mi),s.frustumCulled=!1,ub(s,eb({rim:1,glow:.7})),r.scale.setScalar(1.25),n.v.scene.add(r),this.fox.push({x:i+(e?1:-1),z:a,f:0,t:9+t*.8,cd:0,o:r,rig:o}),n.fx.burst(i+(e?1:-1),a,`#8ae0ff`,1.3)}else if(e.id===`snare`){let e=n.inR(i,a,6).sort((e,t)=>Math.hypot(e.x-i,e.z-a)-Math.hypot(t.x-i,t.z-a)).slice(0,5+t),o=3+t*.25;for(let i of e)i.stun(i.boss?1.1:o),i.bond={l:e,t:o,k:t>=3?.5:.32},n.fx.decal(s8.magic,i.x,i.z,i.r+.5,i.r+.5,0,o,`#ff5a78`),this.hit(i,.8*r,{src:`skill`,el:`blood`});let s=i=>{if(i<=0){if(t>=5)for(let t of e)t.dead||this.boomAt(t.x,t.z,1.7,1.2*r,`blood`);return}let a={x:this.x,y:0,z:this.z,h:1.6};for(let t of e)t.dead||(n.fx.bolt(a.x,a.y+a.h*.5,a.z,t.x,t.y+t.h*.5,t.z,`#ff3a5a`,.05,.12),a=t);n.after(.08,()=>s(i-.08))};s(o)}else if(e.id===`ward`)this.ward={x:i,z:a,t:5+t*.3,r:2.5,d:n.fx.decal(s8.magic,i,a,2.5,2.5,0,5+t*.3,`#8dffd0`)},this.heal(4+3*t);else if(e.id===`stars`){let e=7+t*2;for(let i=0;i<e;i++)n.after(.15+i*.13,()=>{let e=n.foes.filter(e=>!e.dead&&!e.hidden),i=e[Math.floor(d7(e.length))],a=i?i.x+d7(-.4,.4):this.x+d7(-4,4),o=i?i.z+d7(-.4,.4):this.z+d7(-4,4);this.star(a,o,1.25,.95*r,()=>{t>=3&&this.pool(a,o,.9,.12,2,`moon`)})});t>=5&&n.after(.4+e*.13,()=>{let e=n.nearest(this.x,this.z);this.star(e?.x??this.x,e?.z??this.z,3.2,3*r,()=>{n.impact(.6),n.shake(.8)})})}else if(e.id===`time`){let e=3.2+t*.35;n.slowmo(e,.22),this.timeT=e,t>=5&&(this.freezeShots=e),n.v.grade.uFlash.value=.35,n.fx.decal(s8.wave,i,a,12,12,0,.8,`#c8d8ff`)}}star(e,t,n,r,i){let a=this.g;a.fx.decal(s8.magic,e,t,n,n,0,.4,`#c8a0ff`,.7);let o=a.shoot({x:e-2,z:t-1.2,y:8,ang:0,sp:0,bad:!1,sh:K.star,col:`#e0c8ff`,size:n*1.1,r:0,dmg:0,life:.36,ghost:!0,spin:12,trail:`#c8a0ff`,tick:n=>{let r=Math.min(1,n.t/.36);n.x=e-2*(1-r),n.z=t-1.2*(1-r),n.y=8*(1-r)+.3},end:()=>{a.fx.burst(e,t,`#c8a0ff`,n,`#fff4d0`),J(`star`,.5),a.shake(.16);for(let i of a.inR(e,t,n))this.hit(i,r,{src:`skill`,el:`moon`});i?.()}});o.pierce=99}roll(e,t){if(this.charges<=0||this.rolling||this.dead||this.dash&&this.dash.t<this.dash.d*.5)return;let n=Math.hypot(e,t);n<.1?(e=Math.sin(this.face),t=Math.cos(this.face)):(e/=n,t/=n);let r=this.g;if(this.dash=null,this.model.group.position.y=0,this.n(`focus`),(r.shots.some(e=>e.bad&&!e.ghost&&Math.hypot(e.x-this.x,e.z-this.z)<1.5)||r.foes.some(e=>e.threat>0&&Math.hypot(e.x-this.x,e.z-this.z)<3.4+e.r))&&(r.text(this.x,2.1,this.z,X(`perfect`),`#a8f0ff`,18),J(`perfect`,.7),this.dodgeCd=Math.min(this.dodgeCd,.1),this.skillCd=Math.max(0,this.skillCd-.8),r.fx.star(this.x,1,this.z,`#c8f8ff`,2.6,.3),this.n(`focus`)&&r.slowmo(1.5,.3)),this.charges--,this.dodgeCd<=0&&(this.dodgeCd=this.st.dodgeCd),this.rollT=.36,this.rollX=e,this.rollZ=t,this.inv=Math.max(this.inv,.34),this.atkU=-1,J(`dodge`,.6),r.fx.puff(this.x,.15,this.z,`#f4ecff`,5,2.4,.6),this.n(`phantom`)&&(this.phantom=1.8),this.n(`thunder`)){let e=.9*(1+.5*(this.n(`thunder`)-1));this.lightning(this.x,this.z,e,1.5),r.after(.36,()=>this.lightning(this.x,this.z,e,1.5))}if(this.k(`raijin`)&&this.charge>.15&&(r.foes.filter(e=>!e.dead&&!e.hidden).slice(0,2+Math.floor(this.charge*6)).forEach((e,t)=>r.after(t*.06,()=>this.lightning(e.x,e.z,1))),this.charge=0),this.n(`decoy`)&&!this.dummy){let e=ub(new cd(m6(`decoy`),sb),eb({rim:1}));e.position.set(this.x,0,this.z),r.v.scene.add(e),this.dummy={x:this.x,z:this.z,hp:40*r.dmgMul(),t:3.6,o:e}}}killDummy(e=!0){let t=this.dummy;t&&(t.o.removeFromParent(),this.dummy=null,e&&(this.g.fx.puff(t.x,.6,t.z,`#f0cf8a`,8,3),this.k(`troupe`)&&(this.boomAt(t.x,t.z,2.6,2.4,`moon`),this.g.shake(.4),J(`boom`,.8))))}hitByShot(e){if(this.inv>0||this.rolling)return!1;let t=Math.atan2(e.x-this.x,e.z-this.z);return this.ward&&Math.hypot(this.x-this.ward.x,this.z-this.ward.z)<this.ward.r+.3||(this.w.c===`ss`&&this.guard>=4&&Math.abs(gS(this.face,t))<1.25?(this.guard-=4,this.g.fx.star(e.x,.9,e.z,`#ffffff`,1.4),this.g.fx.spark(e.x,.9,e.z,`#ffe08a`,6,6),this.g.text(this.x,1.9,this.z,X(`blocked`),`#cfe4ff`,14),J(`block`,.5),this.onBlock()):this.hurt(e.dmg,e.x,e.z)),!0}blockT=0;onBlock(){if(this.w.id===`ss2`&&this.blockT<=0){this.blockT=.8,this.g.fx.burst(this.x,this.z,`#6ad0ff`,2.6,`#e8fbff`),J(`freeze`,.6);for(let e of this.g.inR(this.x,this.z,2.6))this.hit(e,.6,{src:`proc`,el:`ice`}),e.chillUp(.55)}}hurt(e,t,n,r){if(this.inv>0||this.rolling||this.dead||this.g.state!==`run`||this.lock)return;let i=this.g;if(e*=(1-this.st.armor)*(this.n(`glass`)?1.4:1),this.w.c===`gs`&&this.atkU>=0&&(e*=.85),this.guard>0){let t=Math.min(this.guard,e*.6);this.guard-=t,e-=t,t>3&&(J(`block`,.6),this.onBlock())}if(this.barrier>0){let t=Math.min(this.barrier,e);if(this.barrier-=t,e-=t,i.fx.burst(this.x,this.z,`#8ad8ff`,1),this.barrier<=0&&this.k(`maiden`))for(let e=0;e<14;e++)i.shoot({x:this.x,z:this.z,ang:e/14*6.283,sp:13,bad:!1,sh:K.needle,col:`#a8ff8a`,size:1,dmg:1,src:`proc`,el:`venom`,pierce:3,life:.7})}if(r&&(this.n(`thorns`)||this.w.id===`ss1`)){let e=this.n(`thorns`)*1.4+(this.w.id===`ss1`?1.2:0);this.hit(r,e,{src:`proc`,el:`venom`}),r.poison+=this.wdmg()*.12}if(e<.5){this.inv=.35;return}e=Math.round(e),this.hp-=e,this.taken+=e,this.inv=.7,this.hurtFx=.8,this.model.fx.flash=1,this.exprT=.5,this.model.setExpr(`hurt`),i.shake(.5),i.hitstop(.07),i.v.grade.uAb.value=.025,J(`hurt`,.9),gb(45),i.text(this.x,2,this.z,`-`+e,`#ff6a7a`,20),i.fx.hit(this.x,.9,this.z,`#ff4d5e`);let a=Math.hypot(this.x-t,this.z-n)||1;this.vx+=(this.x-t)/a*7,this.vz+=(this.z-n)/a*7,this.hp<=0&&this.die()}scald(e){if(this.lava+=e,this.lava>.1){this.lava=-.45;let e=this.inv;this.inv=0,this.hurt(6*this.g.dmgMul(),this.x,this.z+.1),this.inv=Math.max(e,.2)}}die(){let e=this.g;if(e.revives>0){e.revives--,this.hp=this.st.hp*.5,this.inv=2.4,e.fx.pillar(this.x,this.z,1.5,9,`#ff5a78`,1.4),e.fx.burst(this.x,this.z,`#ff5a78`,5,`#fff0d0`),e.slowmo(.8,.2),J(`knot`);for(let t of e.inR(this.x,this.z,5)){let e=Math.hypot(t.x-this.x,t.z-this.z)||1;t.kx+=(t.x-this.x)/e*12,t.kz+=(t.z-this.z)/e*12,t.stun(1)}for(let t of e.shots)t.bad&&(t.dead=!0)}else this.hp=0,this.dead=!0,e.slowmo(1.6,.2),e.shake(.9),e.impact(.7),J(`die`,.9),e.keep=1,e.after(.36,()=>e.finish(!1))}onKill(e){let t=this.g;if(J(`kill`,.5),this.heal2(this.w.c===`kt`?1:.7),this.n(`reap`)&&(this.skillCd=Math.max(0,this.skillCd-1),this.artCd=Math.max(0,this.artCd-1)),this.n(`corpse`)||this.w.id===`gs1`){let n=!this.n(`corpse`);t.after(.05,()=>{if(this.boomAt(e.x,e.z,1.9,.7+.35*this.n(`corpse`),n?`venom`:`fire`),J(`boom`,.4,1.2),n||this.w.id===`gs1`)for(let n of t.inR(e.x,e.z,1.9))n.poison+=this.wdmg()*.15})}if(this.k(`blight`)&&e.burnT>0&&e.poison>0){t.fx.burst(e.x,e.z,`#a8ff4a`,2.6,`#ff8a3a`);for(let n of t.inR(e.x,e.z,2.6))n.burn(this.wdmg()*.2,3),n.poison+=e.poison*.7}if(this.n(`souls`))for(let n=0;n<this.n(`souls`);n++)t.shoot({x:e.x,z:e.z,y:.9,ang:d7(6.28),sp:8,bad:!1,sh:K.flame,col:`#b8a0ff`,size:1.1,dmg:.7,src:`proc`,el:`moon`,home:7,life:2.4,trail:`#c8b8ff`,splash:this.k(`requiem`)?1.7:0})}play(e,t){this.act={K:e,t:0,d:t}}pickAim(){let e=this.g,t=e.input,n=t.touch||t.pad||e.bot||q.autoaim,r=null,i=1e9;for(let t of e.foes)if(!t.dead&&!t.hidden){let e=Math.hypot(t.x-this.x,t.z-this.z)-t.r;t===this.aim&&(e-=.9),this.cls.ranged&&this.los(t)&&(e+=3),t.shield>1e6&&(e+=9),e<i&&(i=e,r=t)}return this.aim=r,n}los(e){for(let t of this.g.room.cols){let n=e.x-this.x,r=e.z-this.z,i=Math.hypot(n,r)||1,a=((t.x-this.x)*n+(t.z-this.z)*r)/i;if(a>0&&a<i&&Math.abs((t.x-this.x)*r-(t.z-this.z)*n)/i<t.r)return!0}return!1}update(e){let t=this.g,n=t.input,r=this.model,i=this.st;if(this.dead){r.fx.dis=Math.min(1,r.fx.dis+e*1.1),r.fx.flash*=.9,r.setExpr(`hurt`),this.pose[1]+=(.9-this.pose[1])*e*5,this.pose[12]+=(.34-this.pose[12])*e*5,this.apply(0,e);return}this.inv-=e,this.hurtFx*=Math.exp(-e*6),r.fx.flash*=Math.exp(-e*13),this.skillCd=Math.max(0,this.skillCd-e),this.artCd=Math.max(0,this.artCd-e),this.phantom-=e,this.rush-=e,this.blockT-=e,this.timeT-=e,this.freezeShots-=e,this.lava=Math.min(0,this.lava+e*.5),this.charges<i.dodges&&(this.dodgeCd-=e,this.dodgeCd<=0&&(this.charges++,this.charges<i.dodges&&(this.dodgeCd=i.dodgeCd))),this.w.c===`ss`&&this.guard<30&&(this.guard+=e*1.2);let[a,o]=this.lock?[0,0]:t.botMove?t.botMove:n.move(),s=this.pickAim(),c=Math.hypot(a,o)>.15;this.lock||(n.take(`dodge`)&&this.roll(a,o),n.take(`skill`)&&this.skill(),n.take(`art`)&&this.art());let l=a*i.speed,u=o*i.speed;if(this.atkU>=0&&!this.cls.ranged&&(l*=this.w.c===`gs`?.72:.88,u*=this.w.c===`gs`?.72:.88),this.rolling){this.rollT-=e;let n=11.6*(.55+this.rollT*1.7)*(this.n(`tiny`)?1.12:1);this.vx=this.rollX*n,this.vz=this.rollZ*n,this.face=Math.atan2(this.rollX,this.rollZ),Math.random()<e*34&&t.ghosts.add(r.group,`#a8b8ff`,.26),this.n(`trail`)&&(this.step+=e,this.step>.075&&(this.step=0,this.pool(this.x,this.z,.8,.2*this.n(`trail`),2.2,`fire`)))}else if(this.dash){let t=this.dash;t.t+=e,this.vx=t.vx,this.vz=t.vz,t.f?.(Math.min(1,t.t/t.d)),t.t>=t.d&&(this.dash=null,this.vx*=.15,this.vz*=.15,r.group.position.y=0,t.e?.())}else{let t=1-Math.exp(-e*15);this.vx+=(l-this.vx)*t,this.vz+=(u-this.vz)*t}let d=Math.ceil(Math.hypot(this.vx,this.vz)*e/.3)||1;for(let n=0;n<d;n++)this.x+=this.vx*e/d,this.z+=this.vz*e/d,t.room.collide(this,this.r*.85,!1,!t.locked&&!this.dash&&t.node.cleared&&t.pending===0);for(let e of t.foes)if(!e.dead&&!e.hidden&&!e.fly&&!this.rolling&&!this.dash){let t=this.x-e.x,n=this.z-e.z,r=Math.hypot(t,n),i=this.r*.7+e.r*.85;r<i&&r>.01&&(this.x+=t/r*(i-r)*.5,this.z+=n/r*(i-r)*.5)}let f=this.aim,p=f?Math.hypot(f.x-this.x,f.z-this.z)-f.r:99,m=this.cls.range*i.area,h=c?Math.atan2(a,o):this.face,g=this.cls.ranged?m+1.5:m+.15,_=!1;if(s)f&&p<g*(this.cls.ranged?1:1.25)&&(h=Math.atan2(f.x-this.x,f.z-this.z),_=p<g);else{let[e,r]=t.ground(n.mx,n.my);h=Math.atan2(e-this.x,r-this.z),_=this.cls.ranged?!!f:!!f&&p<g+1.2}if(!this.rolling&&!this.dash){let t=gS(this.face,h);this.face+=t*Math.min(1,e*(this.atkU>=0&&this.struck?7:22))}this.mv=this.cls.ranged&&c?Math.min(1,this.mv+e*5):Math.max(0,this.mv-e*7),this.atkU>=0&&(this.atkU+=e/this.atkDur*(this.cls.ranged?1-.28*this.mv:1),!this.struck&&this.atkU>=.34&&(this.struck=!0,this.strike()),this.atkU>=1&&(this.atkU=-1)),this.atkU<0&&_&&!this.rolling&&!this.dash&&!this.act&&!this.lock&&t.spawning<.3&&this.startAtk(),this.lookX+=((s?Math.sin(this.face)*.7:m7((n.mx/innerWidth-.5)*3.4,-1.8,1.8))-this.lookX)*e*3,this.lookZ+=((s?Math.cos(this.face)*.9:m7((n.my/innerHeight-.5)*3.2,-1.7,1.7))-this.lookZ)*e*3,this.gadgets(e,c),this.exprT-=e,this.exprT<=0&&(this.blinkT-=e,this.blinkT<0?(r.setExpr(`blink`),this.blinkT<-.11&&(this.blinkT=d7(1.8,4.6))):r.setExpr(this.atkU>=0?`fierce`:`idle`)),c&&!this.rolling&&Math.random()<e*7&&t.fx.puff(this.x-Math.sin(this.face)*.2,.08,this.z,`#efe6ff`,1,.6,.36),r.fx.rim=1,this.inv>.1&&!this.rolling&&!this.dash&&this.hurtFx>.02&&(r.fx.flash=Math.max(r.fx.flash,Math.sin(t.time*40)>.3?.45:0)),this.animate(e,c)}gadgets(e,t){let n=this.g,r=e=>this.n(e);if(t&&r(`static`)){if(this.charge=Math.min(1,this.charge+e*.4*r(`static`)),this.charge>=1&&!this.k(`raijin`)){let e=n.nearest(this.x,this.z,5);e&&(this.charge=0,n.fx.bolt(this.x,1,this.z,e.x,e.y+.6,e.z,`#ffe14a`,.2),this.hit(e,1.1,{src:`proc`,el:`volt`}),this.chain(e,.6,2))}this.charge>.5&&Math.random()<e*12&&n.fx.p({x:this.x+d7(-.4,.4),y:d7(.1,1.4),z:this.z+d7(-.4,.4),shape:K.spark,s0:.4,s1:0,life:.14},`#ffe14a`)}if(t&&r(`comet`)&&n.locked&&(this.cometT-=e,this.cometT<0)){this.cometT=1.1/r(`comet`);let e=n.nearest(this.x,this.z,5),t=e?e.x:this.x-+Math.sin(this.face),i=e?e.z:this.z-Math.cos(this.face);this.star(t,i,this.k(`starroad`)?1.9:1.1,this.k(`starroad`)?1:.55)}let i=r(`orbit`)?r(`orbit`)*2+(this.k(`halo`)?2:0):0;if(this.orbs.count=i,i){this.orbT+=e;let t=2.05*(.9+.1*Math.sin(this.orbT*2));for(let r=0;r<i;r++){let a=this.orbT*3.6+r/i*6.283,o=this.x+Math.cos(a)*t,s=this.z+Math.sin(a)*t;c9.compose(l9.set(o,.8,s),u9.setFromEuler(d9.set(f7/2,0,+-a+this.orbT*-9)),f9.setScalar(1.35)),this.orbs.setMatrixAt(r,c9),this.k(`halo`)&&Math.random()<e*16&&n.fx.p({x:o,y:.8,z:s,shape:K.flame,rot:f7/2,s0:.7,s1:.1,life:.3,vy:1},`#ff8a30`);for(let e of n.foes)!e.dead&&!e.hidden&&e.orbT<=0&&Math.hypot(e.x-o,e.z-s)<e.r+.45&&(e.orbT=.4,this.hit(e,.42,{src:`proc`,el:this.k(`halo`)?`fire`:`moon`,kb:1.2}),this.k(`halo`)&&e.burn(this.wdmg()*.2,2))}this.orbs.instanceMatrix.needsUpdate=!0}for(;this.wispT.length<r(`wisp`);)this.wispT.push(d7());for(let t=0;t<r(`wisp`);t++)if(this.wispT[t]-=e,this.wispT[t]<=0){let[e,r]=this.wispAt(t),i=n.nearest(e,r,8);i&&(this.wispT[t]=.95,n.shoot({x:e,z:r,y:1.2,ang:Math.atan2(i.x-e,i.z-r),sp:12,bad:!1,sh:K.glow,col:`#a0d8ff`,size:.8,dmg:.34,src:`proc`,el:`moon`,home:3,trail:`#a0d8ff`}),this.k(`constellation`)&&this.needles(e,r,1))}if(r(`moth`)&&(this.mothT-=e,this.mothT<=0)){let e=n.shots.find(e=>e.bad&&!e.dead&&!e.ghost&&Math.hypot(e.x-this.x,e.z-this.z)<2.3);e&&(e.dead=!0,this.mothT=1.5/r(`moth`),n.fx.star(e.x,e.y,e.z,`#fff0c0`,1.2),n.fx.puff(e.x,e.y,e.z,`#fff4d8`,3,1,.4))}if(this.dummy&&(this.dummy.t-=e,this.dummy.o.rotation.z=Math.sin(n.time*9)*.06,this.dummy.t<=0||this.dummy.hp<=0)&&this.killDummy(),this.ward){let t=this.ward;t.t-=e,this.artLv>=5&&(t.x+=(this.x-t.x)*e*6,t.z+=(this.z-t.z)*e*6,t.d.o.position.x=t.x,t.d.o.position.z=t.z),Math.hypot(this.x-t.x,this.z-t.z)<t.r&&this.heal2(e*(2.2+this.artLv*.55));for(let e of n.shots)e.bad&&!e.dead&&!e.ghost&&Math.hypot(e.x-t.x,e.z-t.z)<t.r&&(e.dead=!0,n.fx.star(e.x,e.y,e.z,`#8dffd0`,1.2));if(Math.random()<e*12){let e=d7(6.28);n.fx.p({x:t.x+Math.cos(e)*t.r,y:.1,z:t.z+Math.sin(e)*t.r,vy:2.2,shape:K.glow,s0:.5,s1:0,life:.7,drag:0},`#8dffd0`)}t.t<=0&&(this.ward=null)}for(let t of this.fox){t.t-=e,t.cd-=e;let r=n.nearest(t.x,t.z),i=r??{x:this.x-Math.sin(this.face)*1.4,z:this.z-Math.cos(this.face)*1.4,r:0},a=i.x-t.x,o=i.z-t.z,s=Math.hypot(a,o),c=s>i.r+.6;if(c){let n=Math.min(s,7.5*e);t.x+=a/s*n,t.z+=o/s*n}t.f+=gS(t.f,Math.atan2(a,o))*Math.min(1,e*12),r&&!c&&t.cd<=0&&(t.cd=.5,this.hit(r,.55*(1+.28*(this.artLv-1)),{src:`proc`,el:`ice`}),this.artLv>=3&&r.chillUp(.3),n.fx.slash(r.x,.7,r.z,t.f,1.1,2.4,`#ffffff`,`#8ae0ff`,{tilt:.6,life:.2}));let l=n.time*14;t.o.position.set(t.x,c?Math.abs(Math.sin(l))*.22:0,t.z),t.o.rotation.y=t.f,t.rig.b.legR.rotation.x=c?Math.sin(l)*.8:0,t.rig.b.legL.rotation.x=c?-Math.sin(l)*.8:0,t.rig.b.tail.rotation.y=Math.sin(n.time*5)*.3,Math.random()<e*14&&n.fx.p({x:t.x,y:.6,z:t.z,shape:K.glow,s0:.6,s1:0,life:.5},`#8ae0ff`),t.t<=0&&(t.o.removeFromParent(),n.fx.burst(t.x,t.z,`#8ae0ff`,1))}this.fox=this.fox.filter(e=>e.t>0)}wispAt(e){let t=this.g.time*1.3+e*2.1;return[this.x+Math.cos(t)*1.15,this.z+Math.sin(t)*.9]}sprites(e,t){t.put(this.x,.055,this.z,1.15*this.model.group.scale.x,0,1,K.shadow,.6,0,0,0);for(let t=0;t<this.n(`wisp`);t++){let[n,r]=this.wispAt(t),i=1.25+Math.sin(this.g.time*3+t)*.15;e.put(n,i,r,1.1,0,1,K.glow,.8,.5,.8,1),e.put(n,i,r,.6,f7/2,1,K.flame,1,.7,.9,1,t*.3)}for(let t=0;t<this.n(`moth`)*2;t++){let n=this.g.time*2.4+t*1.7,r=this.x+Math.cos(n)*(1.5+.3*Math.sin(n*2.3)),i=this.z+Math.sin(n*1.1)*1.3,a=.45+.55*Math.abs(Math.sin(this.g.time*18+t));e.put(r,1.2+Math.sin(n*3)*.3,i,.46,0,a,K.heart,1,1,.92,.7)}r8(`#ffffff`),this.barrier>0&&e.put(this.x,.85,this.z,2.5,0,1,K.ring,.4,.5,.85,1)}animate(e,t){let n=this.g;this.model;let r=this.w.c,i=h7[r],a=14,o=Math.hypot(this.vx,this.vz);if(this.rolling)i=t9,a=40;else if(this.act){let t=this.act;t.t+=e,i=Array.isArray(t.K[0])?o9(t.K,t.t/t.d):t.K,a=30,t.t>=t.d&&(this.act=null)}else if(this.atkU>=0)i=o9(r===`bw`?_7:r===`st`?e9:g7[r][this.combo],this.atkU),a=46;else if(t){i=i.slice();let e=Math.sin(this.ph);r!==`gs`&&(i[2]+=e*.45),i[8]-=e*(r===`ss`?.12:.6),i[1]+=.1}else i=i.slice(),i[12]+=Math.sin(n.time*2.4)*.008,i[1]+=Math.sin(n.time*2.4)*.02;let s=1-Math.exp(-e*a);for(let e=0;e<14;e++)this.pose[e]+=(i[e]-this.pose[e])*s;this.ph+=o*e*2.35,this.smooth+=((t&&!this.rolling?Math.min(1,o/4):0)-this.smooth)*Math.min(1,e*14),this.apply(this.smooth,e)}apply(e,t){let n=this.model,r=n.rig.b,i=this.pose,a=this.w.c,o=n.group;o.position.x=this.x,o.position.z=this.z,o.rotation.y=this.face;let s=Math.sin(this.face),c=Math.cos(this.face),l=this.vx*s+this.vz*c,u=this.vx*c-this.vz*s,d=Math.hypot(u,l),f=d>.5?Math.atan2(u,l):0,p=1;Math.abs(f)>1.75&&(f=gS(f7,f),p=-1),f=m7(f,-.95,.95)*e,this.sec.yaw+=(f-this.sec.yaw)*Math.min(1,t*12);let m=this.sec.yaw,h=Math.sin(this.ph*p),g=Math.cos(this.ph*p);r.hips.rotation.y=m+i[13],r.hips.position.y=n.rig.rest.hips.y-i[12]+Math.abs(g)*.055*e,r.spine.rotation.set(i[1]*.4+.1*e,-m*.4+i[0]*.35,0),r.chest.rotation.set(i[1]*.6,-m*.6-i[13]+i[0]*.65-h*.1*e,0),r.head.rotation.set(-i[1]*.75-.16,-i[0]*.82+h*.05*e,-m*.08),r.armR1.rotation.set(i[2],i[3],i[4]),r.armR2.rotation.x=i[5],r.armL1.rotation.set(i[8],i[9],i[10]),r.armL2.rotation.x=i[11];let _=i[12]*2.2;if(r.legR1.rotation.x=-h*.95*e-_,r.legL1.rotation.x=h*.95*e-_,r.legR2.rotation.x=Math.max(0,.35+g*.95)*e+_*1.9,r.legL2.rotation.x=Math.max(0,.35-g*.95)*e+_*1.9,r.footR.rotation.x=-_*.8+h*.3*e,r.footL.rotation.x=-_*.8-h*.3*e,this.atkU>=0&&e<.3&&(r.legR1.rotation.x-=.25,r.legL1.rotation.x+=.3),a===`st`?n.handR.rotation.x=-(i[2]+i[5])+i[6]:n.handR.rotation.x=i[6],a===`bw`?(n.handL.rotation.order=`XYZ`,n.handL.rotation.set(-(i[8]+i[11])-i[1]*.8,f7/2,0)):this.w.s&&n.handL.rotation.set(-(i[8]+i[11])-.1,0,0),this.rolling){let e=a9(1-this.rollT/.36)*6.283;r.root.rotation.x=e,r.root.position.set(0,.62-Math.cos(e)*.62*.8+.02,-Math.sin(e)*.62*.8)}else r.root.rotation.x=0,r.root.position.set(0,0,0);let v=this.sec,y=m7(l*.13,-.5,1.05)+(this.rolling?.4:0),b=m7(-u*.09,-.6,.6);v.va+=((y-v.a)*90-v.va*11)*t,v.vb+=((b-v.b)*90-v.vb*11)*t,v.a+=v.va*t,v.b+=v.vb*t;let x=e=>Math.sin(this.g.time*5+e)*(.035+.05*Math.min(1,d/5)),S=-i[1]*.3;r.cape0.rotation.set(v.a*.55+x(0)+.06,0,v.b*.4),r.cape1.rotation.set(v.a*.3+x(1),0,v.b*.3),r.cape2.rotation.set(v.a*.2+x(2),0,v.b*.3),r.hairB0.rotation.set(v.a*.4+x(.5)+S,0,v.b*.6),r.hairB1.rotation.set(v.a*.35+x(1.4),0,v.b*.4),r.hairB2.rotation.set(v.a*.35+x(2.4),0,v.b*.4),r.tailR0.rotation.set(v.a*.5+x(1),0,v.b*.5-v.va*.01),r.tailL0.rotation.set(v.a*.5+x(2),0,v.b*.5+v.va*.01),r.tailR1.rotation.set(v.a*.5+x(2),0,v.b*.5),r.tailL1.rotation.set(v.a*.5+x(3),0,v.b*.5),r.scarf0.rotation.set(v.a*.75+x(0)*1.6,0,v.b),r.scarf1.rotation.set(v.a*.5+x(1.5)*2.4,x(3),v.b*.6)}static showcase(t,n,r,i,a=0){let o={model:t,pose:(r?h7[r]:Q(0,0,6,0,-9,-14,98,0,6,0,9,-14,0,0)).slice(),w:{c:r??`kt`,s:+(r===`ss`)},x:t.group.position.x,z:t.group.position.z,face:t.group.rotation.y,vx:0,vz:0,sec:t.sec??={a:0,b:0,va:0,vb:0,yaw:0},ph:0,atkU:-1,rolling:!1,g:{time:n}};a&&(o.pose=o.pose.map((e,t)=>e+(i9[t]-e)*a)),o.pose[12]+=Math.sin(n*2.2)*.008,o.pose[1]+=Math.sin(n*2.2)*.02,e.prototype.apply.call(o,0,i),t.rig.b.head.rotation.x+=.1,t.rig.b.head.rotation.y+=Math.sin(n*.6)*.16;let s=n%4.2;t.setExpr(s<.12?`blink`:a>.5?`happy`:`idle`)}},c9=new mi,l9=new B,u9=new ur,d9=new oa,f9=new B,$=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),p9=Math.PI,m9=class{g;d;x;z;y=0;vx=0;vz=0;kx=0;kz=0;mx=0;mz=0;face=0;turn=7;hp;max;r;h;dead=!1;gone=!1;hidden=!1;armored=!1;boss=!1;elite=!1;mod=``;fly;o=new co;rig;fx=eb({rim:.75,dis:1});dmg;xp;id;name=``;burnT=0;burnD=0;poison=0;chill=0;frozen=0;stunT=0;slowT=0;orbT=0;bond=null;shield=0;shieldMax=0;threat=0;t=Math.random()*9;a=0;b=0;hurtT=0;light=null;dot=0;gen;deadT=0;scale;speedK=1;sq=0;onDie;canDie;extra=[];hitText=0;phase=0;constructor(e,t,n,r,i,a=n){this.g=e,this.d=t,this.id=n,this.x=r,this.z=i,this.max=this.hp=t.hp*e.hpMul(),this.r=t.r,this.h=t.h,this.fly=!!t.fly,this.dmg=t.dmg*e.dmgMul(),this.xp=t.xp,this.scale=t.scale,this.face=Math.atan2(e.pl.x-r,e.pl.z-i),this.rig=h6(a);let o=new tf(m6(a),sb);this.o.add(this.rig.root,o),o.bind(this.rig.skel,new mi),o.frustumCulled=!1,ub(o,this.fx),e.v.scene.add(this.o),this.gen=t.ai(this),this.gen.next(0),this.place()}dispose(){this.o.removeFromParent(),this.rig.skel.dispose(),this.extra.forEach(e=>e.removeFromParent())}get dist(){let e=this.g.target();return Math.hypot(e.x-this.x,e.z-this.z)}get toP(){let e=this.g.target();return Math.atan2(e.x-this.x,e.z-this.z)}*wait(e,t){let n=0;for(;n<e;){let r=yield;n+=r,t?.(Math.min(1,n/e),r)}}go(e,t=1){this.mx=Math.sin(e)*this.d.sp*t,this.mz=Math.cos(e)*this.d.sp*t}halt(){this.mx=this.mz=0}look(e,t,n=1){this.face+=Math.max(-this.turn*n*t,Math.min(this.turn*n*t,gS(this.face,e)))}*chase(e,t,n){let r=0;for(;r<t&&this.dist>n;){let t=yield;r+=t,this.go(this.toP,e),this.look(this.toP,t)}this.halt()}*strafe(e,t,n=1){let r=Math.random()<.5?1:-1;yield*this.wait(e,(e,i)=>{let a=this.toP,o=this.dist,s=a+r*1.45;o>t+.8&&(s=a+r*.5),o<t-.8&&(s=a+p9-r*.5),this.go(s,n),this.look(a,i)}),this.halt()}circle(e,t,n,r,i=`#ff4a5e`){return this.g.fx.decal(s8.circle,e,t,n,n,0,r,i)}line(e,t,n,r,i=`#ff4a5e`,a=this.x,o=this.z){return this.g.fx.strip(s8.line,a,o,e,t,n,r,i)}cone(e,t,n,r,i=`#ff4a5e`){return this.g.fx.decal(s8.cone,this.x,this.z,t,t,e,r,i,1,n)}shot(e,t,n={}){return this.g.shoot({x:this.x+Math.sin(e)*this.r,z:this.z+Math.cos(e)*this.r,y:this.y+this.h*.5,ang:e,sp:t,dmg:this.dmg*.8,...n})}ring(e,t,n=0,r={}){for(let i=0;i<e;i++)this.shot(n+i/e*p9*2,t,r);J(`shot`,.5)}damage(e,t){if(this.dead||this.hidden)return 0;let n=this.g;if(this.armored&&t.src!==`dot`&&t.x!==void 0&&Math.abs(gS(this.face,Math.atan2(t.x-this.x,t.z-this.z)))<1.15&&(e*=t.src===`skill`?.6:.16,n.fx.star(this.x+Math.sin(this.face)*.7,.9,this.z+Math.cos(this.face)*.7,`#ffffff`,1),J(`block`,.3)),this.frozen>0&&(e*=1.25),this.shield>0){let t=Math.min(this.shield,e);if(this.shield-=t,e-=t,n.fx.star(this.x,this.y+this.h*.6,this.z,`#7ac8ff`,1.2),this.shield<=0&&(n.fx.burst(this.x,this.z,`#7ac8ff`,1.8),J(`freeze`,.5)),e<=0)return t}this.hp-=e,this.fx.flash=Math.max(this.fx.flash,t.src===`dot`?.16:this.boss?.28:.5),this.hurtT=1.6,t.src!==`dot`&&(this.sq=.16);let r=this.boss?0:1/(this.d.heavy??1);if(this.kx+=(t.kx??0)*r*2.2,this.kz+=(t.kz??0)*r*2.2,this.hitText+=e,this.hitText>=1&&(n.text(this.x+$(-.3,.3),this.y+this.h+.35,this.z,String(Math.round(this.hitText)),t.crit?`#ffd84a`:t.src===`dot`?`#ff9a5a`:`#ffffff`,t.crit?24:t.src===`atk`||t.src===`skill`?17:13),this.hitText=0),this.bond&&t.src!==`dot`){let t=this.bond;for(let n of t.l)n!==this&&!n.dead&&n.damage(e*t.k,{src:`dot`})}return this.hp<=0&&(!this.canDie||this.canDie())&&this.die(),e}burn(e,t){this.burnD=Math.max(this.burnD*+(this.burnT>0),e),this.burnT=t}stun(e){this.boss&&(e*=.3),this.stunT=Math.max(this.stunT,e),!this.boss&&this.threat<=0&&this.halt()}chillUp(e){this.frozen>0||(this.chill+=e*(this.boss?.22:this.elite?.5:1),this.chill>=1&&(this.chill=0,this.frozen=this.boss?.8:1.7,this.g.fx.burst(this.x,this.z,`#8ae0ff`,1.1,`#ffffff`),J(`freeze`,.45)))}die(){if(this.dead)return;this.dead=!0,this.hp=0,this.halt(),this.threat=0;let e=this.g;e.fx.death(this.x,this.y+this.h*.5,this.z,this.d.col,this.boss?2.4:1),e.onKill(this),this.mod===`volatile`&&e.after(.1,()=>{this.ring(10,4.6,$(6),{col:`#ff8a3a`})}),this.onDie?.(),this.light=null}update(e){let t=this.g;if(this.t+=e,this.dead){this.deadT+=e,this.fx.dis=Math.min(1,this.deadT/(this.boss?1.6:.45)),this.fx.flash=Math.max(0,.9-this.deadT*2.5),this.deadT>(this.boss?1.7:.48)&&(this.gone=!0),this.place();return}if(this.fx.dis>0&&(this.fx.dis=Math.max(0,this.fx.dis-e*2.4)),this.fx.flash*=Math.exp(-e*14),this.hurtT-=e,this.orbT-=e,this.sq*=Math.exp(-e*10),this.threat-=e,this.bond&&(this.bond.t-=e)<=0&&(this.bond=null),this.dot+=e,this.dot>.4){let e=this.dot;if(this.dot=0,this.burnT>0&&(this.burnT-=e,this.damage(this.burnD*e*2,{src:`dot`}),t.fx.p({x:this.x+$(-.3,.3),y:this.y+this.h*.5,z:this.z+.2,vy:1.8,shape:K.flame,rot:p9/2,s0:.8*this.scale,s1:.2,life:.45,drag:0},`#ff8a30`)),this.poison>.5&&!this.dead){let n=this.poison*.22*e/.4;this.poison*=.87,this.damage(n,{src:`dot`}),t.fx.p({x:this.x+$(-.3,.3),y:this.y+this.h*.7,z:this.z,vy:1,shape:K.orb,s0:.22,s1:.05,life:.5},`#7ae04a`)}if(this.dead)return}this.frozen<=0&&(this.chill=Math.max(0,this.chill-e*.07));let n=this.fx;this.frozen>0?(this.frozen-=e,n.tint=h9):n.tint=this.chill>.3?g9:this.elite&&!this.boss?_9:void 0;let r=this.speedK*(1-Math.min(.45,this.chill*.5));this.slowT>0&&(this.slowT-=e,r*=.5),this.stunT>0&&(this.stunT-=e,Math.random()<e*8&&t.fx.p({x:this.x+Math.cos(this.t*6)*.4,y:this.y+this.h+.25,z:this.z+Math.sin(this.t*6)*.3,shape:K.star,s0:.3,s1:.1,life:.3},`#ffe08a`));let i=this.stunT<=0&&this.frozen<=0;i&&this.gen.next(e*(this.mod===`swift`?1.3:1)*(this.slowT>0?.7:1)),this.kx*=Math.exp(-e*9),this.kz*=Math.exp(-e*9);let a=(i?this.mx*r:0)+this.kx,o=(i?this.mz*r:0)+this.kz;if(this.vx=a,this.vz=o,this.x+=a*e,this.z+=o*e,!this.boss||this.d.sp>0){for(let e of t.foes)if(e!==this&&!e.dead&&!e.hidden&&!this.hidden){let t=this.x-e.x,n=this.z-e.z,r=Math.hypot(t,n),i=(this.r+e.r)*.9;if(r<i&&r>.001){let a=e.boss?1:.5;this.x+=t/r*(i-r)*a*.3,this.z+=n/r*(i-r)*a*.3}}this.hidden||t.room.collide(this,Math.min(this.r,.9),this.fly)}i&&this.d.anim(this,this.rig.b,this.t,e),this.place()}place(){let e=this.scale,t=this.sq;this.o.position.set(this.x,this.y,this.z),this.o.rotation.y=this.face,this.o.scale.set(e*(1+t),e*(1-t*1.1),e*(1+t)),this.o.visible=!this.hidden,this.light&&(this.light.x=this.x,this.light.z=this.z)}sprites(e,t){this.hidden||this.dead||(t.put(this.x,.055,this.z,this.r*3*(1-Math.min(.5,this.y*.15)),0,1,K.shadow,.65,0,0,0),this.shield>0&&e.put(this.x,this.y+this.h*.5,this.z,this.h*1.9+this.r,0,1,K.ring,this.shield>1e6?.22:.55,.48,.8,1),this.elite&&!this.boss&&t.put(this.x,.06,this.z,this.r*3.6,0,1,K.ring,.8,1,.7,.2))}},h9=new li(.55,.9,1.5,.28),g9=new li(.75,.92,1.3,0),_9=new li(1.12,.95,.8,0),eS=(e,t,n,r=.06,i=4)=>{t.body.position.y=e.rig.rest.body.y+Math.sin(n*i)*r},tS=(e,t,n,r=.8)=>{let i=Math.min(1,Math.hypot(e.mx,e.mz)/2),a=n*11;t.legR.rotation.x=Math.sin(a)*r*i,t.legL.rotation.x=-Math.sin(a)*r*i,t.body.position.y=e.rig.rest.body.y+Math.abs(Math.cos(a))*.06*i},nS={mosling:{hp:44,r:.45,h:.75,sp:2,dmg:9,xp:3,cost:1,col:`#8fe07a`,scale:1.05,*ai(e){for(yield*e.wait($(.2,.8));;){yield*e.wait($(.45,.85),(t,n)=>{e.a=t*.22,e.look(e.toP,n)}),e.g.target();let t=Math.min(3,e.dist),n=e.toP+$(-.25,.25),r=e.x+Math.sin(n)*t,i=e.z+Math.cos(n)*t;e.circle(r,i,.95,.5),e.threat=.55;let a=e.x,o=e.z;e.a=-.18,yield*e.wait(.5,t=>{e.x=a+(r-a)*t,e.z=o+(i-o)*t,e.y=Math.sin(t*p9)*1.5}),e.y=0,e.a=.3,e.g.strike(e.x,e.z,.95,e.dmg,`#8fe07a`,{boom:!1,by:e}),e.g.fx.decal(s8.wave,e.x,e.z,1.1,1.1,0,.25,`#c8ff9a`),e.g.fx.puff(e.x,.1,e.z,`#bdf09a`,4,2,.45)}},anim(e,t,n,r){e.b+=(e.a-e.b)*Math.min(1,r*18);let i=e.b+Math.sin(n*4)*.025;t.body.scale.set(1+i*.7,1-i,1+i*.7),t.leaf.rotation.x=Math.sin(n*5)*.15-e.b,e.y<=0&&(e.a*=Math.exp(-r*4))}},thornback:{hp:92,r:.55,h:.95,sp:2.1,dmg:15,xp:6,cost:2,col:`#a8704f`,scale:1.1,heavy:1.6,*ai(e){for(yield*e.wait($(.3,.9));;){yield*e.strafe($(.6,1.2),4.8,.9);let t=e.toP;e.line(t,9,.6,.72),J(`warn`,.3),e.threat=.8,yield*e.wait(.72,(n,r)=>{e.a=n,e.look(t,r,2)}),e.a=-1;let n=0,r=!1;for(e.threat=.5;n<.75;){let i=yield;n+=i,e.x+=Math.sin(t)*12*i,e.z+=Math.cos(t)*12*i,!r&&Math.hypot(e.g.pl.x-e.x,e.g.pl.z-e.z)<e.r+.55&&(r=!0,e.g.pl.hurt(e.dmg,e.x,e.z,e)),Math.random()<i*30&&e.g.fx.puff(e.x,.1,e.z,`#e0c8b0`,1,1,.5);let a={x:e.x,z:e.z};if(e.g.room.collide(a,e.r)){e.g.shake(.25),J(`slam`,.4),e.g.fx.puff(e.x,.4,e.z,`#fff0e0`,6,3),e.kx=-Math.sin(t)*5,e.kz=-Math.cos(t)*5,e.a=0,e.stun(1.1);break}}e.a=0,yield*e.wait(.55)}},anim(e,t,n){let r=e.a<0?1:Math.min(1,Math.hypot(e.mx,e.mz)/2),i=n*(e.a<0?26:12);t.legR1.rotation.x=t.legL2.rotation.x=Math.sin(i)*.8*r,t.legL1.rotation.x=t.legR2.rotation.x=-Math.sin(i)*.8*r,t.head.rotation.x=e.a>0?.5*e.a:e.a<0?.45:Math.sin(n*2)*.06,e.a>0&&(t.legR1.rotation.x=Math.sin(n*22)*.5),t.body.rotation.x=e.a>0?-.12*e.a:0}},sporecap:{hp:74,r:.48,h:1,sp:.7,dmg:11,xp:5,cost:1.7,col:`#ff7a6a`,scale:1.15,*ai(e){for(yield*e.wait($(.4,1.2));;){if(yield*e.strafe($(1,1.6),5,1),e.dist<2.3)e.circle(e.x,e.z,2.2,.75),e.threat=.8,yield*e.wait(.75,t=>{e.a=t}),e.a=-.5,e.g.strike(e.x,e.z,2.2,e.dmg,`#ff9ac0`,{by:e}),e.g.fx.puff(e.x,.5,e.z,`#ffb8d8`,10,5,1);else{yield*e.wait(.4,t=>{e.a=t}),e.a=-.5,J(`shot`,.4);let t=e.g.target();for(let n=0;n<3;n++)rS(e,t.x+$(-1.8,1.8)*(n?1:.2),t.z+$(-1.8,1.8)*(n?1:.2),1.05,.95+n*.12,`#ff9ac0`)}yield*e.wait(.9)}},anim(e,t,n,r){e.b+=(e.a-e.b)*Math.min(1,r*14),e.a<0&&(e.a*=Math.exp(-r*5)),t.cap.scale.set(1+e.b*.22,1-e.b*.3,1+e.b*.22),t.body.rotation.z=Math.sin(n*6)*.07*Math.min(1,Math.hypot(e.mx,e.mz)*2)}},needlewing:{hp:42,r:.4,h:1,sp:3.4,dmg:10,xp:5,cost:1.5,col:`#ffc27a`,fly:!0,scale:1.1,*ai(e){for(yield*e.wait($(.3,1));;){yield*e.strafe($(1.3,2.1),5.2,1),e.threat=.5,J(`warn`,.15,1.6),yield*e.wait(.42,(t,n)=>{e.a=t,e.look(e.toP,n)}),e.a=0;let t=e.face;for(let n of[-.26,0,.26])e.shot(t+n,7.2,{sh:K.needle,col:`#ffb040`,size:.95,r:.16});J(`shot`,.4,1.3),e.kx=-Math.sin(t)*3,e.kz=-Math.cos(t)*3,yield*e.wait(.3)}},anim(e,t,n){eS(e,t,n,.12,3.4);let r=Math.sin(n*26)*.65;t.wingR.rotation.z=-r,t.wingL.rotation.z=r,t.tail.rotation.x=-.2-e.a*.7+Math.sin(n*4)*.1}},cinderimp:{hp:92,r:.42,h:1.15,sp:3.1,dmg:11,xp:7,cost:1.7,col:`#ff7a50`,scale:1.08,*ai(e){for(yield*e.wait($(.3,.9));;){if(yield*e.strafe($(.7,1.3),5,1),e.dist<2.2&&Math.random()<.8){e.g.fx.puff(e.x,.5,e.z,`#ff8a4a`,8,3);let t=e.toP+p9+$(-.9,.9);e.x+=Math.sin(t)*4,e.z+=Math.cos(t)*4,e.g.room.collide(e,.5),e.g.fx.puff(e.x,.5,e.z,`#ff8a4a`,8,3),J(`dash`,.3,1.4)}yield*e.wait(.45,(t,n)=>{e.a=t,e.look(e.toP,n,2)}),e.a=-1;for(let t=0;t<3;t++)e.shot(e.toP+$(-.08,.08),6.6+t*.6,{sh:K.flame,col:`#ff7a30`,size:1.15,r:.2,trail:`#ff9a40`}),J(`shot`,.4,.9),yield*e.wait(.17,(t,n)=>e.look(e.toP,n,2));e.a=0}},anim(e,t,n){tS(e,t,n),t.armR.rotation.x=e.a>0?-2.6*e.a:e.a<0?-1.2:Math.sin(n*5)*.25,t.armL.rotation.x=e.a>0?-1.4*e.a:-Math.sin(n*5)*.25,t.head.rotation.z=Math.sin(n*3)*.08,t.flame.scale.set(1+Math.sin(n*17)*.1,1+Math.sin(n*13)*.18+Math.max(0,e.a)*.5,1)}},ironclad:{hp:150,r:.6,h:1.25,sp:1.55,dmg:19,xp:10,cost:2.6,col:`#aab6d6`,scale:1.15,heavy:2.4,*ai(e){for(e.armored=!0,e.turn=2.3,yield*e.wait(.4);;){yield*e.chase(1,9,2.3);let t=e.toP;e.cone(e.face=t,2.9,.8,.8),e.threat=.85,J(`warn`,.3,.8),yield*e.wait(.8,t=>{e.a=t}),e.a=-1,e.armored=!1,e.g.strikeCone(e.x,e.z,t,2.9,.8,e.dmg,e),e.g.fx.slash(e.x,.8,e.z,t,2.9,1.8,`#fff0d0`,`#ff8a40`,{life:.28}),e.g.shake(.25),J(`heavy`,.6,.8),yield*e.wait(1.5,t=>{t>.3&&(e.a=0)}),e.armored=!0}},anim(e,t,n,r){tS(e,t,n,.6),e.b+=(e.a-e.b)*Math.min(1,r*16),t.armR.rotation.set(e.b>0?-2.3*e.b:e.b*.9,e.b<0?1.1*-e.b:-.5*Math.max(0,e.b),0),t.shield.rotation.y=e.armored?0:.9,t.shield.position.x=e.armored?0:.28,t.body.rotation.y=e.b*-.4}},bombkin:{hp:48,r:.4,h:.85,sp:3.9,dmg:21,xp:4,cost:1.2,col:`#ffb040`,scale:1.05,*ai(e){let t=!1;e.onDie=()=>{if(!t){e.circle(e.x,e.z,1.7,.5,`#ff9a40`);let{x:t,z:n}=e;e.g.after(.5,()=>{e.g.strike(t,n,1.7,e.dmg*.7,`#ff8a30`);for(let r of e.g.inR(t,n,1.7))r.damage(35*e.g.hpMul(),{src:`proc`})})}},yield*e.wait($(.2,.7)),yield*e.chase(1,99,1.5),t=!0,e.circle(e.x,e.z,2.1,.8),e.threat=.85,J(`warn`,.4,1.5),yield*e.wait(.8,t=>{e.a=t,e.fx.flash=Math.sin(t*t*50)>0?.7:0}),(()=>{e.g.strike(e.x,e.z,2.1,e.dmg,`#ff8a30`);for(let t of e.g.inR(e.x,e.z,2.1))t!==e&&t.damage(45*e.g.hpMul(),{src:`proc`})})(),e.die()},anim(e,t,n){tS(e,t,n*1.4,1);let r=e.a*.25;t.body.scale.setScalar(1+r+Math.sin(n*30)*e.a*.05),t.fuse.rotation.z=Math.sin(n*9)*.2,Math.random()<.3&&e.g.fx.p({x:e.x,y:1.1,z:e.z,vx:$(-1,1),vy:2,vz:$(-1,1),shape:K.spark,s0:.3,s1:0,life:.25},`#ffe08a`)}},slagworm:{hp:135,r:.5,h:1.45,sp:0,dmg:15,xp:9,cost:2.2,col:`#8a5a6a`,scale:1.1,heavy:9,*ai(e){for(;;){e.a=1,yield*e.wait(.3,t=>{e.y=-1.7*t}),e.hidden=!0,e.chill=0;let t=$(1,1.6);yield*e.wait(t,(t,n)=>{let r=e.g.target();e.x+=(r.x-e.x)*n*1.8,e.z+=(r.z-e.z)*n*1.8,e.g.room.collide(e,.6),Math.random()<n*26&&e.g.fx.puff(e.x,.05,e.z,`#a07a80`,1,1.5,.6)}),e.circle(e.x,e.z,1.35,.7),e.threat=.75,J(`warn`,.3),yield*e.wait(.7),e.hidden=!1,e.g.strike(e.x,e.z,1.35,e.dmg,`#ff8a40`,{by:e,slam:!0}),e.a=-1,yield*e.wait(.16,t=>{e.y=-1.7*(1-t)}),e.y=0,yield*e.wait(.35),e.ring(9,4.4,$(6),{col:`#ff7a30`}),yield*e.wait(.55,(t,n)=>e.look(e.toP,n)),(e.g.floor>1||e.elite)&&e.ring(9,4.4,$(6),{col:`#ff7a30`}),e.a=0,yield*e.wait(1.35,(t,n)=>e.look(e.toP,n))}},anim(e,t,n){let r=e=>Math.sin(n*3+e*.9)*.13;t.s1.rotation.set(r(0),0,r(1.5)),t.s2.rotation.set(r(1),0,r(2.5)),t.s3.rotation.set(r(2)+.12,0,r(3.5))}},threadwraith:{hp:128,r:.42,h:1.25,sp:3.6,dmg:17,xp:11,cost:2,col:`#7a68cc`,fly:!0,scale:1.1,*ai(e){for(yield*e.wait($(.2,.7));;){yield*e.strafe($(.5,1),4.2,1);let t=e.toP;e.line(t,5.6,.75,.5),e.threat=.6,J(`warn`,.25,1.3),yield*e.wait(.5,(n,r)=>{e.a=n,e.look(t,r,3)}),e.a=-1;let n=!1;J(`swing1`,.5,.8),yield*e.wait(.2,(r,i)=>{e.x+=Math.sin(t)*5.6/.2*i,e.z+=Math.cos(t)*5.6/.2*i,e.g.fx.p({x:e.x,y:.9,z:e.z,shape:K.glow,s0:1.4,s1:0,life:.3},`#8a70ff`),!n&&Math.hypot(e.g.pl.x-e.x,e.g.pl.z-e.z)<1&&(n=!0,e.g.pl.hurt(e.dmg,e.x,e.z,e))}),e.g.fx.slash(e.x,.9,e.z,t,1.8,3,`#f0e8ff`,`#8a60ff`,{life:.3}),e.a=0,yield*e.wait(1.25)}},anim(e,t,n){eS(e,t,n,.09,2.6);let r=e.a;t.armR.rotation.set(r>0?-2.4*r:r<0?-.4:Math.sin(n*3)*.15,r<0?1.2:0,0),t.armL.rotation.set(r>0?-2.4*r:r<0?-.4:-Math.sin(n*3)*.15,r<0?-1.2:0,0),t.body.rotation.x=r<0?.55:.1}},loommage:{hp:118,r:.42,h:1.4,sp:2,dmg:13,xp:11,cost:2.1,col:`#ff6a88`,fly:!0,scale:1.08,*ai(e){yield*e.wait($(.4,1));for(let t=+(Math.random()<.5);;t++){if(yield*e.strafe($(.8,1.4),6,1),t%2){yield*e.wait(.5,t=>{e.a=t});let t=$(6);for(let n=0;n<14;n++)e.shot(t,4.6,{sh:K.needle,col:`#ff6a9a`,size:.85,r:.15}),e.shot(t+p9,4.6,{sh:K.needle,col:`#ff6a9a`,size:.85,r:.15}),t+=.42,n%3==0&&J(`shot`,.3,1.3),yield*e.wait(.09)}else{let t=e.g.target(),n=$(0,p9),r=[];for(let e of[-1.5,0,1.5])r.push([t.x+Math.cos(n)*e-Math.sin(n)*12,t.z-Math.sin(n)*e-Math.cos(n)*12,n]);for(let[t,n,i]of r)e.line(i,24,.32,.95,`#ff4a8a`,t,n);e.threat=1,J(`warn`,.3,1.1),yield*e.wait(.95,t=>{e.a=t});for(let[t,n,i]of r)e.g.fx.strip(s8.beam,t,n,i,24,.45,.35,`#ff5a9a`),e.g.strikeLine(t,n,i,24,.32,e.dmg);J(`zap`,.6,.8),e.g.shake(.2)}e.a=0,yield*e.wait(.7)}},anim(e,t,n){eS(e,t,n,.1,2.4),t.ring.rotation.y=n*(1+e.a*7),t.ring.rotation.x=Math.sin(n)*.15,t.armR.rotation.x=t.armL.rotation.x=-e.a*1.8+Math.sin(n*2)*.1}},starjelly:{hp:142,r:.5,h:1.15,sp:1.3,dmg:12,xp:11,cost:2.1,col:`#a0f0ff`,fly:!0,scale:1.12,*ai(e){for(yield*e.wait($(.5,1.2));;){yield*e.strafe($(1,1.7),4.4,1),yield*e.wait(.6,t=>{e.a=t}),e.a=-1;let t=$(6);e.ring(11,3.9,t,{sh:K.star,col:`#5a8aff`,size:.85,spin:5}),yield*e.wait(.38),e.ring(11,3.9,t+p9/11,{sh:K.star,col:`#ff5ac0`,size:.85,spin:-5}),e.a=0,yield*e.wait(.7)}},anim(e,t,n,r){eS(e,t,n,.14,2.2),e.b+=(e.a-e.b)*Math.min(1,r*10);let i=e.b*.22+Math.sin(n*4)*.05;t.body.scale.set(1+i,1-i,1+i);for(let e=0;e<6;e++)t[`t`+e].rotation.set(Math.sin(n*3+e)*.25,0,Math.cos(n*2.6+e*2)*.25)}},puppet:{hp:178,r:.45,h:1.4,sp:3,dmg:14,xp:13,cost:2.4,col:`#c83a58`,scale:1.1,heavy:1.3,*ai(e){for(yield*e.wait($(.2,.6));;){yield*e.chase(1,5,2.1);for(let t=0;t<3;t++){let n=e.toP;e.cone(n,2.4,.75,t?.36:.5),e.threat=.55,yield*e.wait(t?.36:.5,(t,r)=>{e.a=t,e.look(n,r,3)}),e.a=-1-t,e.g.strikeCone(e.x,e.z,n,2.4,.75,e.dmg,e),e.g.fx.slash(e.x,.8,e.z,n,2.4,1.9,`#fff4ff`,`#ff5a88`,{dir:t%2?-1:1,life:.22}),J(`swing2`,.5,.9),e.kx=Math.sin(n)*6,e.kz=Math.cos(n)*6,yield*e.wait(.15)}e.a=0,yield*e.wait(1.15)}},anim(e,t,n,r){tS(e,t,n),e.b+=((e.a>0?e.a:e.a<0?-1:0)-e.b)*Math.min(1,r*24),t.armR.rotation.set(-1-Math.max(0,e.b)*1.4,e.b<0?1.1:-.7*Math.max(0,e.b),0),t.armL.rotation.x=-.5+Math.sin(n*6)*.3,t.head.rotation.z=Math.sin(n*7)*.12,t.body.rotation.y=e.b*-.4}},gazer:{hp:122,r:.45,h:1.3,sp:1.2,dmg:18,xp:11,cost:2,col:`#ff5a7a`,fly:!0,scale:1.1,*ai(e){for(e.turn=3,yield*e.wait($(.4,1.2));;){yield*e.strafe($(1,1.8),6.5,1);let t=e.line(e.face,18,.1,9,`#ff3a5a`);e.threat=1.2,J(`warn`,.25,1.7),yield*e.wait(.75,(n,r)=>{e.a=n,e.look(e.toP,r,.9),t.o.rotation.y=e.face,t.o.position.set(e.x+Math.sin(e.face)*9,.05,e.z+Math.cos(e.face)*9)}),t.dead=!0;let n=e.face;e.line(n,18,.42,.34),yield*e.wait(.34),e.a=-1,e.g.fx.strip(s8.beam,e.x,e.z,n,18,.62,.4,`#ff4a7a`),e.g.strikeLine(e.x,e.z,n,18,.42,e.dmg,e),e.g.shake(.25),J(`zap`,.8,.6),e.kx=-Math.sin(n)*5,e.kz=-Math.cos(n)*5,yield*e.wait(.8),e.a=0}},anim(e,t,n){eS(e,t,n,.13,2),t.ring.rotation.z=Math.sin(n*.8)*.3+(e.a>0?e.a*6:0);let r=e.a>0?1-e.a*.45:e.a<0?1.3:1;t.iris.scale.set(r,1,1),t.iris.scale.y=r}}};function rS(e,t,n,r,i,a,o=e.dmg,s){let c=e.g.room;t=Math.max(-c.hx+.5,Math.min(c.hx-.5,t)),n=Math.max(-c.hz+.5,Math.min(c.hz-.5,n)),e.circle(t,n,r,i);let l=e.x,u=e.z,d=e.y+e.h*.8;e.g.shoot({x:l,z:u,y:d,ang:0,sp:0,ghost:!0,life:i,sh:K.orb,col:a,size:.8,r:-9,trail:a,tick:e=>{let r=Math.min(1,e.t/i);e.x=l+(t-l)*r,e.z=u+(n-u)*r,e.y=d*(1-r)+Math.sin(r*p9)*3.4},end:()=>{e.g.strike(t,n,r,o,a),s?.()}})}function iS(e,t,n,r,i=!1){let a=new m9(e,nS[t],t,n,r);return i&&(a.elite=!0,a.max=a.hp*=2.4,a.scale*=1.28,a.r*=1.2,a.h*=1.25,a.xp=Math.round(a.xp*2.6),a.dmg*=1.15,a.mod=[`swift`,`volatile`,`warded`][Math.floor($(3))],a.mod===`warded`&&(a.shield=a.shieldMax=a.max*.35)),e.foes.push(a),e.fx.burst(n,r,i?`#ffb040`:`#ff5a90`,1.1),a}var aS=Math.PI,oS=(e,t,n)=>Math.max(t,Math.min(n,e)),sS=(e,t,n,r,i=1,a=`#ffb070`)=>{e.g.strike(t,n,r,e.dmg*i,a,{by:e,slam:!0}),e.g.fx.puff(t,.2,n,`#fff0e0`,8,r*2.6,1)};function*cS(e,t,n,r,i,a,o){let s=r/i;e.g.fx.decal(s8.wave,t,n,r,r,0,s*1.02,o);let c=.4,l=!1;for(;c<r;){let r=yield;c+=i*r;let o=e.g.pl,s=Math.hypot(o.x-t,o.z-n);!l&&Math.abs(s-c)<.38&&!o.rolling&&o.inv<=0&&(l=!0,o.hurt(a,t,n))}}var lS=(e,t)=>{e.jobs??=[],e.jobs.push(t)},uS=(e,t)=>{let n=e.jobs;n&&(e.jobs=n.filter(e=>!e.next(t).done))},dS=e=>function*(t){let n=e(t);for(;;){let e=yield;uS(t,e),n.next(e)}},fS={bramble:{hp:1150,r:.95,h:2.1,sp:1.7,dmg:16,xp:40,cost:0,col:`#a8e06a`,scale:1.25,heavy:99,ai:dS(function*(e){yield*e.wait(1);for(let t=0;;t++){let n=e.hp<e.max*.5;if(yield*e.chase(n?1.3:1,2.2,2.6),t%3==0){let t=e.toP;e.cone(e.face=t,4.2,.95,.85),e.threat=.9,yield*e.wait(.85,t=>{e.a=t}),e.a=-1,e.g.strikeCone(e.x,e.z,t,4.2,.95,e.dmg*1.1,e),e.g.fx.slash(e.x,.9,e.z,t,4.3,2.2,`#f0ffc0`,`#6ac04a`,{life:.35}),e.g.shake(.45),J(`slam`,.8),yield*e.wait(.8),e.a=0}else if(t%3==1){yield*e.wait(.6,t=>{e.b=t}),e.b=-1,sS(e,e.x,e.z,1.8,.8,`#8fd060`);let t=n?6:4,r=e.toP;for(let n=0;n<t;n++){let i=r+n/t*aS*2;lS(e,(function*(){let t=e.x,n=e.z;e.g.target();for(let r=0;r<8;r++){if(t+=Math.sin(i)*1.45,n+=Math.cos(i)*1.45,Math.abs(t)>e.g.room.hx||Math.abs(n)>e.g.room.hz)return;let r=t,a=n;e.circle(r,a,.75,.55,`#ff7a4a`),e.g.after(.55,()=>{e.dead||(e.g.strike(r,a,.75,e.dmg*.8,`#8fd060`,{boom:!1}),e.g.fx.pillar(r,a,.5,2,`#8fd060`,.3),e.g.fx.puff(r,.2,a,`#a8806a`,3,2,.6))}),yield*e.wait(.13)}})())}J(`slam`,.7,.7),yield*e.wait(1.5),e.b=0}else{for(let t=0;t<(n?7:5);t++){let t=e.g.target();e.b=.5,rS(e,t.x+$(-2.4,2.4),t.z+$(-2.4,2.4),1.15,1,`#ff6a8a`,e.dmg*.75,()=>{n&&e.g.foes.length<6&&Math.random()<.25&&iS(e.g,`mosling`,e.x+$(-2,2),e.z+$(-2,2))}),J(`shot`,.4,.8),yield*e.wait(.2)}e.b=0,yield*e.wait(.9)}if(n&&e.phase===0){e.phase=1,J(`roar`,.8),e.g.shake(.6);for(let t=0;t<2;t++)iS(e.g,`mosling`,e.x+$(-3,3),e.z+$(-3,3))}}}),anim(e,t,n){let r=Math.min(1,Math.hypot(e.mx,e.mz)),i=n*6;t.legR.rotation.x=Math.sin(i)*.6*r,t.legL.rotation.x=-Math.sin(i)*.6*r,t.body.rotation.z=Math.sin(i)*.05*r,t.body.rotation.y=e.a<0?.5:-.5*e.a,t.armR.rotation.x=e.b?-2.2*Math.max(0,e.b):e.a>0?-1.6*e.a:e.a<0?-.9:-Math.sin(i)*.4*r,t.armR.rotation.y=e.a<0?1.3:e.a*-.9,t.armL.rotation.x=e.b?-2.2*Math.max(0,e.b):Math.sin(i)*.4*r,t.crown.rotation.z=Math.sin(n*1.7)*.05,t.crown.scale.setScalar(1+Math.sin(n*2.1)*.015)}},smelter:{hp:720,r:.8,h:1.7,sp:2.4,dmg:18,xp:45,cost:0,col:`#ff8a40`,scale:1.2,heavy:99,ai:dS(function*(e){yield*e.wait(.8);for(let t=0;;t++)if(e.phase===1){yield*e.chase(1.15,2.6,2.5);let n=e.toP;if(t%2==0||e.dist>3.4){e.g.target();let t=oS(e.dist,1.5,6),r=e.x+Math.sin(n)*t,i=e.z+Math.cos(n)*t;e.circle(r,i,2,.85),e.threat=.9,e.face=n;let a=e.x,o=e.z;yield*e.wait(.85,t=>{if(e.a=t,t>.45){let s=(t-.45)/.55;e.y=Math.sin(s*aS)*2.6,e.x=a+(r-Math.sin(n)*1.1-a)*s,e.z=o+(i-Math.cos(n)*1.1-o)*s}}),e.y=0,e.a=-1,sS(e,r,i,2,1.1),lS(e,cS(e,r,i,6,7,e.dmg*.6,`#ff9a4a`)),e.g.fx.decal(s8.pool,r,i,1.3,1.3,0,3.5,`#ff6a20`);let s=e.g.time;lS(e,(function*(){for(;e.g.time-s<3.4;){let t=yield,n=e.g.pl;Math.hypot(n.x-r,n.z-i)<1.1&&!n.rolling&&n.scald(t)}})()),yield*e.wait(.9)}else for(let t=0;t<2;t++){let n=e.toP;e.cone(n,3.1,1.05,.55),e.threat=.6,e.face=n,yield*e.wait(.55,t=>{e.a=t}),e.a=-1,e.g.strikeCone(e.x,e.z,n,3.1,1.05,e.dmg,e),e.g.fx.slash(e.x,.8,e.z,n,3.2,2.6,`#ffe0a0`,`#ff5a20`,{life:.3,dir:t?-1:1}),J(`heavy`,.7),yield*e.wait(.3)}e.a=0,yield*e.wait(.5)}else{yield*e.strafe(1.4,6.5,.7);let t=e.toP;yield*e.wait(.4,t=>{e.a=t*.6});for(let n=-1;n<=1;n++)e.shot(t+n*.3,5.4,{sh:K.flame,col:`#ff8a40`,size:1.3,r:.24});J(`shot`,.5),e.a=0,yield*e.wait(.8)}}),anim(e,t,n){let r=Math.min(1,Math.hypot(e.mx,e.mz)),i=n*8;t.legR.rotation.x=Math.sin(i)*.7*r,t.legL.rotation.x=-Math.sin(i)*.7*r,t.armR.rotation.x=e.a>0?-2.9*e.a:e.a<0?-.35:-.35+Math.sin(i)*.2*r,t.armR.rotation.y=e.a<0?.7:0,t.armL.rotation.x=e.a>0?-2.4*e.a:-Math.sin(i)*.4*r,t.head.rotation.x=-.1,t.body.rotation.x=e.a>0?-.2*e.a:e.a<0?.3:.05}},marionettist:{hp:1050,r:.8,h:2.2,sp:3.2,dmg:18,xp:55,cost:0,col:`#7a68cc`,scale:1.22,heavy:99,ai:dS(function*(e){yield*e.wait(.9);for(let t=0;;t++){if(!e.g.foes.filter(e=>e.id===`puppet`&&!e.dead).length&&t%4==0){yield*e.wait(.8,t=>{e.b=t});for(let t of[-1,1]){let n=iS(e.g,`puppet`,oS(e.x+t*3,-e.g.room.hx+1,e.g.room.hx-1),e.z+1);n.max=n.hp*=.6}e.b=0,J(`roar`,.5,1.4)}yield*e.strafe($(.7,1.2),4.5,1);let n=t%3;if(n===0){for(let t=0;t<3;t++){let t=e.toP;e.line(t,7,.7,.5),e.threat=.55,yield*e.wait(.5,(n,r)=>{e.a=n,e.look(t,r,3)});let n=!1;e.a=-1,J(`swing1`,.6,.7),yield*e.wait(.22,(r,i)=>{e.x+=Math.sin(t)*28*i,e.z+=Math.cos(t)*28*i,e.g.room.collide(e,.9),!n&&Math.hypot(e.g.pl.x-e.x,e.g.pl.z-e.z)<1.25&&(n=!0,e.g.pl.hurt(e.dmg,e.x,e.z,e)),e.g.fx.p({x:e.x,y:1,z:e.z,shape:K.glow,s0:2,s1:0,life:.3},`#8a70ff`)}),e.g.fx.slash(e.x,.9,e.z,t,2.2,3.4,`#ffffff`,`#ff5a88`,{life:.25})}e.a=0,yield*e.wait(1)}else if(n===1){yield*e.wait(.5,t=>{e.b=t});let t=e.toP;for(let n=0;n<5;n++){for(let r=-3;r<=3;r++)e.shot(t+r*.24+n%2*.12,5.6,{sh:K.needle,col:`#ff8ab0`,size:.95,r:.16});J(`shot`,.5,1.2),yield*e.wait(.42,(t,n)=>e.look(e.toP,n)),t=e.toP}e.b=0,yield*e.wait(.7)}else{let t=e.g.room,n=[];for(let r=0;r<4;r++){let i=r%2;n.push(i?[oS(e.g.pl.x+$(-2.5,2.5),-t.hx,t.hx),-t.hz,0,t.hz*2]:[-t.hx,oS(e.g.pl.z+$(-2.5,2.5),-t.hz,t.hz),aS/2,t.hx*2])}for(let[t,r,i,a]of n)e.line(i,a,.3,1,`#ff4a6a`,t,r);e.threat=1.05,J(`warn`,.4),yield*e.wait(1,t=>{e.b=t});for(let[t,r,i,a]of n)e.g.fx.strip(s8.beam,t,r,i,a,.42,.4,`#ff3a5a`),e.g.strikeLine(t,r,i,a,.3,e.dmg*.9);e.g.shake(.3),J(`zap`,.7),e.b=0,yield*e.wait(.8)}}}),anim(e,t,n){let r=Math.min(1,Math.hypot(e.mx,e.mz)/2)+ +(e.a<0),i=n*13;for(let e=0;e<4;e++)t[`leg`+e].rotation.set(Math.sin(i+e*1.8)*.22*r,Math.cos(i+e*1.8)*.2*r,0);t.body.position.y=e.rig.rest.body.y+Math.sin(n*2.6)*.05,t.armR.rotation.x=e.a>0?-1.4*e.a:e.a<0?.3:Math.sin(n*2)*.1,t.armR.rotation.y=e.a<0?1.2:-.5*Math.max(0,e.a),t.armL.rotation.x=-1.9*e.b+Math.sin(n*2)*.1,t.head.rotation.z=Math.sin(n*1.4)*.15,t.body.rotation.x=e.a<0?.3:0}},toad:{hp:1950,r:1.5,h:1.7,sp:0,dmg:17,xp:90,cost:0,col:`#5ab88a`,scale:1.12,heavy:99,ai:dS(function*(e){e.turn=3.4,yield*e.wait(1);for(let t=0;;t++){e.phase===0&&e.hp<e.max*.55&&(e.phase=1,yield*e.wait(.7,t=>{e.b=-t}),J(`roar`,1),e.g.shake(.8),e.g.darkT=1,e.g.ui.sub(X(`toadS`)),yield*e.wait(1.1),e.b=0);let n=e.phase===1,r=t%4;if(r===0||r===2){for(let t=0;t<(n?3:2);t++){let t=e.toP,r=Math.min(7,e.dist),i=oS(e.x+Math.sin(t)*r,-e.g.room.hx+1.6,e.g.room.hx-1.6),a=oS(e.z+Math.cos(t)*r,-e.g.room.hz+1.6,e.g.room.hz-1.6);e.circle(i,a,2.5,1),e.threat=1.05,yield*e.wait(.35,(n,r)=>{e.b=n,e.look(t,r,3)});let o=e.x,s=e.z;e.b=-.6,J(`dash`,.7,.6),yield*e.wait(.65,t=>{e.x=o+(i-o)*t,e.z=s+(a-s)*t,e.y=Math.sin(t*aS)*3.6}),e.y=0,e.b=1,sS(e,i,a,2.5,1,`#8fe0a0`),e.g.shake(.7),lS(e,cS(e,i,a,9,6.4,e.dmg*.7,`#a8ffd0`)),yield*e.wait(n?.55:.8),e.b=0}yield*e.wait(.5)}else if(r===1){let t=e.toP;yield*e.wait(.15),e.line(t,8.5,.5,.7),e.threat=.8,yield*e.wait(.7,(n,r)=>{e.a=n*.6,e.look(t,r,4)}),e.a=1;let n=ub(new cd(m6(`toad_tongue`),sb),e.fx),r=ub(new cd(m6(`toad_tip`),sb),e.fx);e.g.v.scene.add(n,r),e.extra=[n,r];let i=t=>{let i=1.2+7.3*t;n.position.set(e.x+Math.sin(e.face)*1,.8,e.z+Math.cos(e.face)*1),n.rotation.y=e.face,n.scale.set(1.3,1.3,Math.max(.1,i-1)),r.position.set(e.x+Math.sin(e.face)*i,.8,e.z+Math.cos(e.face)*i),r.rotation.y=e.face,r.scale.setScalar(1.4)};J(`swing1`,.9,.5);let a=!1;yield*e.wait(.13,e=>{i(e)}),e.g.strikeLine(e.x,e.z,e.face,8.9,.55,e.dmg,e);let o=e.g.pl;a=o.hurtFx>.7,yield*e.wait(.35,t=>{if(i(1-t),a&&!o.dead){let n=1.8+6.7*(1-t);o.x=e.x+Math.sin(e.face)*n,o.z=e.z+Math.cos(e.face)*n}});for(let t of e.extra)t.removeFromParent();e.extra=[],e.a=0,yield*e.wait(.8,(t,n)=>e.look(e.toP,n))}else{yield*e.wait(.5,t=>{e.b=t*.7});for(let t=0;t<(n?4:3);t++){e.a=.7;let r=n?14:12,i=e.face+t*.17;for(let n=0;n<r;n++)n%6!=t%6&&e.shot(i+n/r*aS*2,4.1,{col:`#7ae8a0`,size:.85,r:.26});J(`shot`,.7,.7),yield*e.wait(.24),e.a=0,yield*e.wait(.42,(t,n)=>e.look(e.toP,n))}if(e.b=0,n&&e.g.foes.length<4)for(let t=0;t<2;t++)iS(e.g,`needlewing`,$(-6,6),$(-6,6));yield*e.wait(.8)}}}),anim(e,t,n,r){let i=e.b*.16+Math.sin(n*2.4)*.02;t.body.scale.set(1+i*.8,1-i,1+i*.8);let a=+(e.y>0);t.legR.rotation.x+=((a?.9:0)-t.legR.rotation.x)*r*14,t.legL.rotation.x=t.legR.rotation.x,t.armR.rotation.x+=((a?-.7:0)-t.armR.rotation.x)*r*14,t.armL.rotation.x=t.armR.rotation.x,t.lure.rotation.x=Math.sin(n*2.2)*.14+e.b*.25,t.lure.rotation.z=Math.sin(n*1.7)*.12;let o=n%3.4<.14?.75:0;t.lid.rotation.x=o,e.light||={x:0,y:2,z:0,r:7,c:new H(1,.72,.3),i:.7},e.light.i=.5+e.g.dark*1,e.light.x=e.x+Math.sin(e.face)*1.6,Math.random()<.5&&e.g.fx.p({x:e.x+Math.sin(e.face)*1.9,y:2+e.y,z:e.z+Math.cos(e.face)*1.9,shape:K.glow,s0:1.7,s1:1.3,life:.12,al:.6},`#ffc860`),e.light.z=e.z+Math.cos(e.face)*1.6}},colossus:{hp:2100,r:1.35,h:2.3,sp:0,dmg:20,xp:120,cost:0,col:`#6a6488`,scale:1.35,heavy:99,ai:dS(function*(e){let t=e.g,n=t.room,r=[-1,1].map(e=>{let r=new m9(t,pS,`hand`,e*3.6,-n.hz+4.2,`colossus_hand`);return r.boss=!0,r.name=`hand`,r.phase=e,r.face=0,r.home=[e*3.8,-n.hz+4],r.canDie=()=>!1,e>0&&(r.scale=pS.scale),t.foes.push(r),r});e.hands=r,e.x=0,e.z=-n.hz+1.7,e.face=0,e.armored=!1;let i=()=>r.filter(e=>e.hp<=0);for(let t of r)t.max=t.hp=e.max*.16;let a=function*(t,n,r,i,a){let o=t.x,s=t.z,c=t.y;yield*e.wait(a,e=>{let a=e*e*(3-2*e);t.x=o+(n-o)*a,t.z=s+(r-s)*a,t.y=c+(i-c)*a})};e.shield=1e9,yield*e.wait(1.2);for(let o=0;;o++){if(i().length===2){e.shield=0,e.phase=1,e.a=1,J(`roar`,.9,.8),t.shake(.8),t.fx.burst(e.x,e.z+1.6,`#80f0ff`,3,`#ffffff`),e.z=-n.hz+2.9,yield*e.wait(6.2,t=>{e.b=t}),e.a=0,e.phase=0,e.z=-n.hz+1.7;for(let e of r)e.hp=e.max,e.hidden=!1,e.fx.dis=1;e.shield=1e9,e.ring(18,4.6,0,{col:`#ff8a30`}),lS(e,cS(e,e.x,e.z,14,7.5,e.dmg*.7,`#ffb060`)),yield*e.wait(.8)}let s=r.filter(e=>e.hp>0);if(!s.length){yield*e.wait(.1);continue}let c=s[o%s.length],l=t.target(),u=e.hp<e.max*.5?.78:1;if(o%3==0)for(let n=0;n<(u<1?3:2)&&!(c.hp<=0);n++){let n=t.target();yield*a(c,n.x,n.z,3,.5*u);let r=t.target().x,i=t.target().z;e.circle(r,i,2.1,.6),e.threat=c.threat=.65,yield*a(c,r,i,3.2,.4),yield*a(c,r,i,0,.2),sS(c,r,i,2.1,1.1),e.threat=0,u<1&&c.ring(8,4.4,$(6),{col:`#ff9a40`}),yield*e.wait(.75*u)}else if(o%3==1){let r=c.phase,i=oS(l.z,-n.hz+4,n.hz-1.5);yield*a(c,r*(n.hx-1.2),i,.2,.7*u),e.line(-r*aS/2,n.hx*2-1,1.1,.75,`#ff4a5e`,c.x+r,i),c.threat=.8,J(`warn`,.4,.7),yield*e.wait(.75);let o=!1;c.a=1,yield*e.wait(.5,(e,a)=>{c.x=r*(n.hx-1.2)*(1-2*e),!o&&Math.abs(t.pl.x-c.x)<1.3&&Math.abs(t.pl.z-i)<1.35&&(o=!0,t.pl.hurt(c.dmg,c.x+r,i,c)),Math.random()<a*60&&t.fx.spark(c.x+r,.1,i+$(-1,1),`#ffb040`,3,6)}),c.a=0,t.shake(.4),yield*e.wait(.7)}else{e.a=.7,yield*e.wait(.7);let t=Math.atan2(l.x-e.x,l.z-e.z);for(let n=0;n<(u<1?30:22);n++){let r=t+Math.sin(n*.42)*1;e.shot(r,6,{sh:K.flame,col:`#ff8a30`,size:1.25,r:.24}),n%2==0&&J(`shot`,.4,.8),yield*e.wait(.085)}e.a=0;for(let t=0;t<4;t++)rS(e,$(-n.hx+1,n.hx-1),$(-n.hz+5,n.hz-1),1.3,1.1+t*.1,`#ff8a30`,e.dmg*.8);yield*e.wait(.9)}if(c.hp>0){let[t,n]=c.home;lS(e,a(c,t,n,0,.6)),yield*e.wait(.4*u)}}}),anim(e,t,n){t.body.position.y=Math.sin(n*1.6)*.05-(e.phase?.35:0),t.body.rotation.x=e.phase?.3:.04,t.jaw.rotation.x=e.a*.5+Math.sin(n*1.6)*.03,t.core.scale.setScalar(e.phase?1.3+Math.sin(n*14)*.12:.8),e.light||={x:0,y:1.6,z:0,r:8,c:new H(1,.45,.12),i:1}}},weaver:{hp:3e3,r:.8,h:2.1,sp:2.4,dmg:20,xp:200,cost:0,col:`#e8e0ff`,fly:!0,scale:1.32,heavy:99,ai:dS(function*(e){let t=e.g,n=t.room,r=[];e.phase=1;let i=function*(n,r){t.fx.puff(e.x,.8,e.z,`#e8dcff`,10,3,1),yield*e.wait(.18,t=>{e.fx.dis=t}),e.x=n,e.z=r,e.face=e.toP,t.fx.puff(n,.8,r,`#e8dcff`,10,3,1),J(`dash`,.5,1.3),yield*e.wait(.2,t=>{e.fx.dis=1-t}),e.fx.dis=0},a=function*(r,i,a=!1){let o=[],s=$(-1,1);for(let e=0;e<r;e++){let t=(e+.5)/r*2-1;a?o.push([t*(n.hx+n.hz)*.8-n.hz*.8+s,-n.hz,aS/4*.82,34]):e%2?o.push([t*n.hx+s,-n.hz,0,n.hz*2]):o.push([-n.hx,t*n.hz+s,aS/2,n.hx*2])}for(let[t,n,r,a]of o)e.line(r,a,.3,i,`#ff4a6a`,t,n);e.threat=i,J(`warn`,.4,1.2),yield*e.wait(i);for(let[n,r,i,a]of o)t.fx.strip(s8.beam,n,r,i,a,.44,.42,`#ff3a5a`),t.strikeLine(n,r,i,a,.3,e.dmg*.85);t.shake(.35),J(`zap`,.8)},o=function*(t,n,r){let i=e.toP,a=0,o=Math.random()<.5?1:-1;yield*e.wait(t,(t,s)=>{for(a+=s;a>.13;){a-=.13,i+=.23*o;for(let t=0;t<n;t++)e.shot(i+t/n*aS*2,r,{sh:K.star,col:t%2?`#ff4ab0`:`#6a80ff`,size:.88,r:.2,spin:4});Math.random()<.4&&J(`shot`,.3,1.4)}})};yield*e.wait(1.2);for(let s=0;;s++){let c=e.hp/e.max;if(e.phase===1&&c<.68&&(e.phase=2,yield*i(0,0),J(`roar`,.8,1.5),t.shake(.6),t.ui.sub(X(`weaverS`)),e.b=1,e.shield=1e9,r=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([r,i])=>{let a=new m9(t,mS,`spool`,r*(n.hx-3),i*(n.hz-3.5));return a.max=a.hp=e.max*.045,t.foes.push(a),t.fx.burst(a.x,a.z,`#ff5a78`,1.5),a})),e.phase===2){let n=r.filter(e=>!e.dead);if(!n.length){e.phase=3,e.shield=0,e.b=0,e.a=0,t.fx.burst(e.x,e.z,`#ffe9a0`,4,`#ffffff`),t.impact(.5),t.shake(.7),J(`knot`),e.stun(9),yield*e.wait(2.4);continue}lS(e,(function*(){let r=0;for(;r<3&&e.phase===2;){r+=yield;for(let r of n)!r.dead&&Math.random()<.5&&t.fx.bolt(r.x,.9,r.z,e.x,1.6,e.z,`#ff3a5a`,.05,.08)}})()),s%2?yield*o(2.4,3,3.7):(yield*a(6,1.15),yield*e.wait(.4)),yield*e.wait(.5);continue}e.phase===3&&c<.34&&(e.phase=4,yield*i(0,-n.hz*.35),t.darkT=.8,J(`roar`,1,1.3),t.shake(.8),t.v.grade.uFlash.value=.5);let l=e.phase===4,u=s%5;if(u===0){for(let r=0;r<(l?4:3);r++){let r=t.target(),a=$(6.28);yield*i(oS(r.x+Math.sin(a)*3,-n.hx+1,n.hx-1),oS(r.z+Math.cos(a)*3,-n.hz+1,n.hz-1));let o=e.toP;e.cone(o,3.4,.9,.48),e.threat=.55,yield*e.wait(.48,t=>{e.a=t}),e.a=-1,t.strikeCone(e.x,e.z,o,3.4,.9,e.dmg,e),t.fx.slash(e.x,1,e.z,o,3.5,2.3,`#ffffff`,`#b98aff`,{life:.3}),J(`swing2`,.8,.7),yield*e.wait(.32),e.a=0}yield*e.wait(.9)}else if(u===1)yield*i($(-2,2),-n.hz*.4),e.b=1,l&&lS(e,a(5,1.4)),yield*o(l?3.4:2.6,l?4:3,4),e.b=0,yield*e.wait(1);else if(u===2){e.b=1;for(let t=0;t<(l?3:2);t++)yield*a(l?8:6,l?.95:1.1,t%2==1),yield*e.wait(.25);e.b=0,yield*e.wait(.9)}else if(u===3){yield*i(0,-n.hz*.5),e.b=1;let r=oS(t.pl.x+$(-3,3),-n.hx+2.5,n.hx-2.5),a=oS(t.pl.z+$(-3,3),-n.hz+2.5,n.hz-2.5),o=l?1.7:2.1;t.fx.decal(s8.magic,r,a,2.1,2.1,0,o,`#ffe9a0`),t.fx.decal(s8.light,r,a,2.6,2.6,0,o,`#ffd070`,.6),e.circle(0,0,14,o,`#8a2a6a`),e.threat=.1;let s=t.darkT;t.darkT=Math.max(s,.6),J(`warn`,.6,.6),yield*e.wait(o),t.darkT=s,t.v.grade.uFlash.value=.6,t.shake(.8),J(`boom`,1,.7);for(let e=0;e<26;e++)t.fx.pillar($(-n.hx,n.hx),$(-n.hz,n.hz),.5,5,`#b98aff`,.5);Math.hypot(t.pl.x-r,t.pl.z-a)>2.15&&t.pl.hurt(e.dmg*1.5,e.x,e.z),e.b=0,yield*e.wait(1.1)}else{yield*e.strafe(1,5,1);for(let n=0;n<(l?9:6);n++){let n=t.target();rS(e,n.x+$(-1.6,1.6),n.z+$(-1.6,1.6),1.2,.95,`#d8c0ff`,e.dmg*.8),J(`shot`,.4,1.2),yield*e.wait(.2)}yield*e.wait(.8)}}}),anim(e,t,n){t.body.position.y=e.rig.rest.body.y+.12+Math.sin(n*1.9)*.09,t.halo.rotation.z=Math.sin(n*.7)*.12+(e.b?n*1.3%6.283:0),t.hair.rotation.x=.12+Math.sin(n*1.6)*.07,t.hair.rotation.z=Math.sin(n*1.1)*.06,t.armR.rotation.set(e.a>0?-1.6*e.a:e.a<0?-.8:-e.b*1.5+Math.sin(n*1.7)*.08,e.a<0?1.2:-.6*Math.max(0,e.a),e.b*.3),t.armL.rotation.set(-e.b*1.5+Math.sin(n*1.7+1)*.08,0,-e.b*.3),t.head.rotation.z=Math.sin(n*1.2)*.06,e.light||={x:0,y:2.4,z:0,r:7,c:new H(.8,.7,1),i:.8},e.light.i=.7+e.g.dark,Math.random()<.3&&e.g.fx.p({x:e.x+$(-1,1),y:$(.3,2.4),z:e.z+$(-1,1),vy:.4,shape:K.spark,s0:.4,s1:0,life:.7},`#fff0c0`)}}},pS={hp:340,r:.85,h:1,sp:0,dmg:20,xp:0,cost:0,col:`#ff8a40`,scale:1.35,fly:!0,heavy:99,*ai(e){for(;;)if(yield,e.hp<=0&&!e.hidden){e.hidden=!0,e.y=0,e.g.fx.burst(e.x,e.z,`#ff8a40`,2.2,`#ffe0a0`),e.g.fx.death(e.x,.5,e.z,`#8a84a8`,2),e.g.shake(.5),e.g.hitstop(.1),J(`boom`,.8,.8);let[t,n]=e.home;e.x=t,e.z=n}},anim(e,t,n){t.fing.rotation.x=e.y>.5?-.45:Math.sin(n*2)*.05,t.body.rotation.z=e.a?e.phase*1.2:0}},mS={hp:150,r:.5,h:1.1,sp:0,dmg:10,xp:0,cost:0,col:`#ff6a80`,scale:1.1,heavy:99,*ai(e){for(;;)yield*e.wait(9)},anim(e,t,n){t.root.rotation.y=n*4}},hS=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),gS=(e,t)=>{let n=(t-e)%6.28319;return n>Math.PI&&(n-=6.28319),n<-Math.PI&&(n+=6.28319),n},_S=class{v;input;fx;ghosts;ui;state=`menu`;floor=0;rooms=[];node;room;pl;foes=[];shots=[];picks=[];timers=[];time=0;slow=0;slowK=1;stop=0;locked=!1;waves=[];elapsed=0;kills=0;cleared=0;silkRun=0;coins=0;xp=0;lvl=1;pending=0;rerolls=0;revives=0;fray=0;boss=null;dark=0;darkT=0;trans=0;near=null;cam=new B;zoom=1;zoomT=1;focusT=0;focus=new B;iconTex=new Map;bot=!1;seen=new Set;combo=0;dens=1;noGen=!1;constructor(e,t){this.v=e,this.input=t,this.fx=new c8(e.scene),this.ghosts=new l8(e.scene)}after(e,t){this.timers.push({t:e,f:t})}startRun(e){this.floor=0,this.elapsed=this.kills=this.cleared=this.silkRun=this.xp=this.pending=0,this.lvl=1,this.coins=(q.meta.purse??0)*15,this.rerolls=q.meta.reroll??0,this.revives=q.meta.revive??0,this.fray=q.fray,this.seen.clear(),this.trans=this.slow=this.stop=this.spawning=0,this.zoomT=1,this.timers=[],this.pl?.dispose(),this.pl=new s9(this,e),q.wclass=e,q.runs++,cx(),this.state=`run`,this.enterFloor(0),this.pending=(q.meta.gift??0)+1,this.after(1.1,()=>this.levelCheck())}enterFloor(e){this.floor=e,this.rooms=function(e,t){let n=new u5(t);for(let t=0;;t++){let r=10+e,i=[],a=new Map,o=(e,t)=>{let r={id:i.length,x:e,y:t,type:`fight`,doors:{},cleared:!1,visited:!1,seen:!1,seed:n.i(1e9),hx:7,hz:9,drops:[],init:!1,dist:0};return a.set(e+`,`+t,r.id),i.push(r),r};o(0,0);for(let e=0;i.length<r&&e<400;e++){let e=n.pick(i),t=n.pick([`n`,`e`,`s`,`w`]),r=e.x+c5[t][0],s=e.y+c5[t][1];if(!(a.has(r+`,`+s)||Math.abs(r)>3||Math.abs(s)>3)&&!(Object.keys(c5).filter(e=>a.has(`${r+c5[e][0]},${s+c5[e][1]}`)).length>1&&n.f()<.85)&&!(e.id===0&&Object.keys(e.doors).length>=3)){o(r,s);for(let e of i){e.doors={};for(let t of Object.keys(c5)){let n=a.get(`${e.x+c5[t][0]},${e.y+c5[t][1]}`);n!==void 0&&(e.doors[t]=n)}}}}let s=[0],c=new Set([0]);for(;s.length;){let e=i[s.shift()];for(let t of Object.values(e.doors))c.has(t)||(c.add(t),i[t].dist=e.dist+1,s.push(t))}let l=i.filter(e=>e.id&&Object.keys(e.doors).length===1).sort((e,t)=>t.dist-e.dist);if((l.length<4||l[0].dist<3)&&t<200)continue;i[0].type=`start`,i[0].cleared=!0;let u=[`boss`,`treasure`,`shop`,`elite`,`altar`],d=i.filter(e=>e.id&&!l.includes(e));n.shuffle(d);for(let e of u){let t=l.shift()??d.shift();t&&(t.type=e)}for(let e of i)e.type===`fight`?[e.hx,e.hz]=n.pick([[7,9],[7,9],[7,7],[9,9],[7,11],[9,7]]):e.type===`boss`?(e.hx=9,e.hz=11):e.type===`elite`?(e.hx=9,e.hz=9):(e.hx=5,e.hz=7,e.cleared=!0);return i[0].hx=7,i[0].hz=7,i}}(e,Math.floor(Math.random()*1e9)),this.enterRoom(0,null),this.ui.banner(X(`f`+e%3),`${X(`floor`)} ${e+1}`),r5([`moss`,`forge`,`palace`][e%3]),e>q.best&&(q.best=e,cx())}hpMul(){return[1.22,2.6,4.9][this.floor]*(1+this.fray*.22)}dmgMul(){return[1.15,1.6,2.1][this.floor]*(1+this.fray*.12)}enterRoom(e,t){this.room&&(this.node.drops=this.picks.filter(e=>!e.used&&e.k!==`coin`&&e.k!==`silk`).map(e=>{let{o:t,rig:n,icon:r,...i}=e;return i}),this.room.dispose());for(let e of this.picks)e.o?.removeFromParent();this.picks=[];for(let e of this.foes)e.dispose();this.foes=[],this.shots=[],this.timers=this.timers.filter(e=>e.keep),this.fx.clear(),this.boss=null,this.ui.boss(null),this.darkT=0,this.locked=!1,this.waves=[],this.near=null;let n=this.node=this.rooms[e];n.visited=n.seen=!0;for(let e of Object.values(n.doors))this.rooms[e].seen=!0;this.room=new h5(n,this.floor,this.v,this.fx,this.dens),this.v.scene.add(this.room.root);let r=this.pl;if(t){let[e,i]=c5[l5[t]];r.x=e*(n.hx-1),r.z=i*(n.hz-1)}else r.x=0,r.z=n.hz*.35;r.vx=r.vz=0,r.onRoom(),this.cam.set(r.x,0,r.z),n.init||(n.init=!0,this.furnish(n));for(let e of n.drops)this.addPick(e);n.drops=[],this.after(.7,()=>this.levelCheck()),n.cleared||(n.type===`boss`||n.type===`elite`?this.after(.55,()=>this.beginBoss(n)):(this.plan(n),this.after(.45,()=>{this.locked=!0,J(`gate`),this.wave()}))),this.ui.map()}furnish(e){let t=e.drops;if(e.type===`treasure`&&t.push({k:`power`,id:this.rollPower(1).id,x:-1.9,z:-1.2},{k:`chest`,gold:!0,x:1.9,z:-1.2}),e.type===`shop`){t.push({k:`npc`,x:0,z:-4.1});let e=[{k:`power`,id:this.rollPower(0).id,price:28,x:-3,z:-.8},{k:`power`,id:this.rollPower(1).id,price:42,x:-1,z:-.8},{k:`heal`,price:18,x:1,z:-.8},Math.random()<.5?{k:`whet`,price:35,x:3,z:-.8}:{k:`weapon`,id:this.rollWeapon(1).id,price:40,x:3,z:-.8}];for(let n of e)n.price=Math.round(n.price*(1+this.floor*.25)),t.push(n)}e.type===`altar`&&t.push({k:`altar`,x:0,z:-2})}plan(e){let t=[[`mosling`,`mosling`,`thornback`,`sporecap`,`needlewing`],[`cinderimp`,`ironclad`,`bombkin`,`bombkin`,`slagworm`,`needlewing`],[`threadwraith`,`loommage`,`starjelly`,`puppet`,`gazer`,`puppet`]][this.floor],n=5.2+this.floor*1+Math.min(4,e.dist*.55)+this.fray*.8+(e.hx*e.hz>80?1.5:0),r=e.dist>1&&Math.random()<.6?2:Math.random()<.25?3:1,i=[t[Math.floor(hS(t.length))],t[Math.floor(hS(t.length))],t[Math.floor(hS(t.length))]];for(let e=0;e<r;e++){let e=n/r*1.25,t=[];for(;e>0&&t.length<8;){let n=i[Math.floor(hS(3))];t.push(n),e-=nS[n].cost}this.waves.push(t)}e.dist>1&&Math.random()<.28+this.fray*.06&&(this.waves[0][0]=`*`+this.waves[0][0])}wave(){let e=this.waves.shift();if(!e)return;let t=0;for(let n of e){let e=0,r=0;for(let t=0;t<40&&(e=hS(-this.room.hx+1.5,this.room.hx-1.5),r=hS(-this.room.hz+1.5,this.room.hz-1.5),!(!this.room.blocked(e,r,.8)&&Math.hypot(e-this.pl.x,r-this.pl.z)>4.6&&this.foes.every(t=>Math.hypot(t.x-e,t.z-r)>1.2)));t++);let i=n[0]===`*`,a=i?n.slice(1):n,o=.12*t++;this.fx.decal(s8.magic,e,r,i?1.5:1,i?1.5:1,0,.95+o,i?`#ffb040`:`#ff5a90`),this.after(.7+o,()=>{iS(this,a,e,r,i),J(`magic`,.35,1.3)})}this.spawning=.75+.12*t}spawning=0;lvT=0;beginBoss(e){this.locked=!0,J(`gate`);let t=e.type===`boss`?[`toad`,`colossus`,`weaver`][this.floor]:[`bramble`,`smelter`,`marionettist`][this.floor];this.spawning=2.2,e.type===`boss`&&r5(`boss`),J(`roar`),this.ui.intro(X(t),X(t+`S`),e.type===`boss`),this.after(1.2,()=>{{let e=this,n=t,r=e.room,i=n===`toad`||n===`colossus`||n===`weaver`,a=(t,r)=>{let i=new m9(e,fS[n],n,t,r,n===`colossus`?`colossus_head`:n);return i.boss=!0,i.elite=!0,i.name=X(n),i.face=0,e.foes.push(i),e.fx.burst(t,r,`#ff5a78`,3,`#ffffff`),e.fx.pillar(t,r,2,9,`#ff5a78`,.9),i};if(e.shake(.7),J(`slam`,1,.7),n===`smelter`){let t=a(-3,-3),n=a(3,-3);n.fx.tint=void 0;let r=(t,n)=>{t.phase=1,n.phase=0,t.shield=0,n.shield=1e9,e.fx.burst(t.x,t.z,`#ff7a20`,2.4,`#ffe08a`),J(`boom`,.5,.8)};r(t,n);let i=0,o=()=>{if(t.dead&&n.dead)return;i+=.1;let a=t.phase?t:n,s=t.phase?n:t;a.dead?s.phase===0&&(r(s,a),s.speedK=1.35):i>7&&!s.dead&&(i=0,r(s,a)),a.phase&&!a.dead&&e.fx.p({x:a.x+$(-.6,.6),y:$(.3,1.6),z:a.z+$(-.3,.5),vy:2,shape:K.flame,rot:aS/2,s0:1,s1:.2,life:.5},`#ff8a30`),e.after(.1,o)};o(),t.max=t.hp,e.boss=t,e.ui.boss([t,n])}else{let t=a(0,n===`colossus`?-r.hz+1.7:-r.hz*.35);e.boss=t,e.ui.boss([t])}i&&(e.zoomT=1.12,e.boss.onDie=()=>{e.zoomT=1,e.slowmo(1.6,.22),e.impact(.8),e.shake(1),e.v.grade.uFlash.value=.5,J(`boom`,1,.6);for(let t of e.foes)t.dead||(t.hidden=!1,t.onDie=void 0,t.die());for(let t of e.shots)t.bad&&(t.dead=!0);for(let t=0;t<6;t++)e.after(t*.12,()=>e.fx.burst(e.boss?e.boss.x+$(-1.5,1.5):0,e.boss?e.boss.z+$(-1.5,1.5):0,t%2?`#ffe9a0`:`#ff5a78`,2.6,`#ffffff`));e.darkT=0})}})}clearRoom(){let e=this.node;e.cleared=!0,this.locked=!1,this.cleared++,J(`open`),this.pl.onClear();let t=this.room;for(let e of this.shots)e.bad&&(e.dead=!0,this.fx.star(e.x,e.y,e.z,e.col,.8));e.type===`fight`&&(Math.random()<.3+.06*this.pl.n(`luck`)+(q.meta.arms??0)*.04?this.dropAt(0,0,{k:`chest`,x:0,z:0}):Math.random()<.34&&this.dropAt(0,0,{k:`heart`,x:0,z:0,n:18})),e.type===`elite`&&(this.dropAt(-1.4,0,{k:`chest`,gold:!0,x:0,z:0}),this.dropAt(1.4,0,{k:`power`,id:this.rollPower(1).id,x:0,z:0}),this.addSilk(8+this.floor*6,0,1),this.dropAt(0,1.4,{k:`heart`,x:0,z:0,n:30})),e.type===`boss`&&(this.addSilk(22+this.floor*16,0,1),this.floor<2?(this.dropAt(0,-t.hz+3.2,{k:`portal`,x:0,z:0},!0),this.dropAt(-2,0,{k:`power`,id:this.rollPower(2).id,x:0,z:0}),this.dropAt(2,0,{k:`chest`,gold:!0,x:0,z:0}),this.pl.heal(this.pl.st.hp*.35),r5([`moss`,`forge`,`palace`][this.floor])):this.after(2.4,()=>this.finish(!0))),this.ui.map(),this.levelCheck()}finish(e){if(this.state===`over`)return;this.state=`over`;let t=Math.round(this.silkRun*(1+(q.meta.silk??0)*.12)*(1+this.fray*.25))+(e?40:0);q.silk+=t,e&&(q.wins++,this.fray>=q.frayMax&&(q.frayMax=Math.min(8,this.fray+1))),cx(),J(e?`win`:`die`),this.ui.over(e,t)}leave(){this.state=`menu`;for(let e of this.foes)e.dispose();this.foes=[];for(let e of this.picks)e.o?.removeFromParent();this.picks=[],this.shots=[],this.timers=[],this.fx.clear(),this.room?.dispose(),this.room=null,this.pl?.dispose(),this.boss=null,this.dark=this.darkT=0,G.uDark.value=0}rollPower(e=0,t=[]){let n=this.pl,r=n.n(`luck`),i=s7.filter(r=>n.n(r.id)<r.max&&!t.includes(r.id)&&r.r>=Math.min(e,2)),a=i.length?i:s7.filter(e=>n.n(e.id)<e.max&&!t.includes(e.id));if(!a.length)return s7[0];let o=a.map(e=>[10,6+r*2,2.4+r*1.5][e.r]*(u7.some(t=>t.need.includes(e.id)&&!n.n(e.id)&&t.need.every(t=>t===e.id||n.n(t)))?2.4:1)),s=hS(o.reduce((e,t)=>e+t,0));for(let e=0;e<a.length;e++)if((s-=o[e])<=0)return a[e];return a[0]}rollWeapon(e=0){let t=this.pl.n(`luck`)*.5+(q.meta.arms??0)*.35+this.floor*.55,n=r7.filter(t=>t.r>=e&&t.id!==this.pl.w.id),r=n.map(e=>[this.floor?0:5,5,2+t*1.6,.5+t*1][e.r]*(e.c===this.pl.w.c?1.8:1)),i=hS(r.reduce((e,t)=>e+t,0));for(let e=0;e<r.length;e++)if((i-=r[e])<=0)return n[e];return n[0]}dropAt(e,t,n,r=!1){if(!r)for(let n=0;n<40&&this.room.blocked(e,t,.7);n++)e+=hS(-1,1),t+=hS(-1,1);n.x=e,n.z=t,this.addPick(n),this.fx.burst(e,t,n.k===`power`?`#ffd36b`:`#c8b8ff`,1.2,`#ffffff`)}icons;card(e,t){let n=this.iconTex.get(e);return n||(n=new op(this.icons(e,t)),this.iconTex.set(e,n)),n}addPick(e){let t=new co,n=(n,r=1,i=0,a=0)=>{let o=m6(n),s;if(o.attributes.skinIndex){e.rig=h6(n);let r=new tf(o,sb);t.add(e.rig.root),r.bind(e.rig.skel,new mi),r.frustumCulled=!1,s=r}else s=new cd(o,sb);return ub(s,eb({rim:.8,glow:1+a})),s.scale.setScalar(r),s.position.y=i,t.add(s),s},r=e.k===`power`&&s7.find(t=>t.id===e.id),i=e.k===`weapon`&&r7.find(t=>t.id===e.id);if(e.k===`coin`&&n(`coin`,1,.3),e.k===`silk`&&n(`silk`,1.1,.4),e.k===`heart`&&n(`heart`,1.35,.55),e.k===`chest`&&n(e.gold?`chest_gold`:`chest`,1.1),e.k===`altar`&&n(`altar`,1.15),e.k===`portal`&&n(`portal`,1),e.k===`npc`){let t=n(`stall`,1.15);t.position.z=.9;let r=n(`merchant`,1.3);r.position.set(-2.35,0,.9),e.rig.root.position.set(-2.35,0,.9),e.rig.root.scale.setScalar(1.3),r.position.set(0,0,0),r.scale.setScalar(1)}if((e.k===`heal`||e.k===`whet`||r||i)&&n(`pedestal`,.95),e.k===`heal`&&(n(`heart`,1.7,1.25).name=`spin`),e.k===`whet`&&(n(`e_anvil`,.6,.75).name=`spin`),i){let e=n(i.m,.85,1.35);if(e.name=`spin`,e.rotation.z=.5,i.s){let e=n(i.s,.8,1.3);e.position.x=.35}}if(r){let n=new cd(new fp(.95,.95),new cu({map:this.card(r.id,r.r),transparent:!0,side:2}));n.position.y=1.45,n.rotation.x=-.62,n.name=`bob`,n.layers.set(3),t.add(n),e.icon=n}t.position.set(e.x,0,e.z),e.o=t,e.t=hS(6),e.y=0,this.v.scene.add(t),this.picks.push(e),[`chest`,`altar`,`npc`,`power`,`weapon`,`heal`,`whet`].includes(e.k)&&!this.room.cols.some(t=>t.x===e.x&&t.z===e.z)&&this.room.cols.push({x:e.x,z:e.k===`npc`?e.z+.5:e.z,r:e.k===`npc`?1.5:e.k===`altar`?.8:.42})}scatter(e,t,n,r){for(let i=0;i<n;i++){let n=hS(6.28),i=hS(1.5,4),a={k:r,x:e,z:t,n:1,vx:Math.cos(n)*i,vz:Math.sin(n)*i,vy:hS(3,5.5)};this.addPick(a)}}addSilk(e,t,n){let r=Math.min(12,e);for(let i=0;i<r;i++)this.scatter(t,n,1,`silk`),this.picks[this.picks.length-1].n=e/r}freeCol(e){let t=this.room.cols,n=t.findIndex(t=>t.x===e.x&&Math.abs(t.z-e.z)<.6);n>=0&&t.splice(n,1)}remove(e){e.used=!0,e.o?.removeFromParent(),this.freeCol(e),this.picks=this.picks.filter(t=>t!==e),this.near===e&&(this.near=null,this.ui.prompt(null))}use(e){if(e.price&&this.coins<e.price){this.ui.toast(X(`poor`)),J(`block`,.5);return}let t=()=>{e.price&&(this.coins-=e.price,J(`coin`))};if(e.k===`power`)t(),this.remove(e),this.pl.gain(e.id),J(`pick`),this.fx.burst(e.x,e.z,_5[s7.find(t=>t.id===e.id).r],1.6);else if(e.k===`weapon`){t();let n=this.pl.w;this.remove(e),this.pl.equip(r7.find(t=>t.id===e.id),e.tier??this.floor),this.addPick({k:`weapon`,id:n.id,tier:this.pl.oldTier,x:e.x,z:e.z}),J(`pick`),this.fx.burst(e.x,e.z,`#ffd36b`,1.4)}else if(e.k===`chest`){this.remove(e),J(`open`);let t=e.o;this.v.scene.add(t);let n=e.rig.b.lid,r=0,i=()=>{r=Math.min(1,r+.07),n.rotation.x=-1.9*(1-(1-r)**3),r<1&&this.after(.016,i)};i(),this.fx.pillar(e.x,e.z,.55,5,e.gold?`#ffc0f0`:`#ffe08a`,.9),this.fx.spark(e.x,.8,e.z,`#ffe08a`,18,6),this.after(.35,()=>{this.scatter(e.x,e.z,(e.gold?14:8)+this.floor*3,`coin`),this.dropAt(e.x,e.z+1.7,{k:`weapon`,id:this.rollWeapon(+!!e.gold).id,tier:this.floor,x:0,z:0})}),this.after(1.4,()=>t.removeFromParent())}else e.k===`heal`?(t(),this.remove(e),this.pl.heal(40)):e.k===`whet`?(t(),this.remove(e),this.pl.whet*=1.2,this.pl.recalc(),J(`knot`),this.fx.spark(e.x,1.2,e.z,`#ffe08a`,20,7)):e.k===`altar`?(this.remove(e),this.v.scene.add(e.o),this.room.root.attach(e.o),this.pl.maxCut*=.7,this.pl.recalc(),this.pl.hp=Math.min(this.pl.hp,this.pl.st.hp),J(`roar`,.6,1.4),this.fx.pillar(e.x,e.z,.9,6,`#ff3a5a`,1.1),this.shake(.5),this.after(.5,()=>this.dropAt(e.x,e.z+1.9,{k:`power`,id:this.rollPower(2).id,x:0,z:0}))):e.k===`portal`&&(this.remove(e),this.go(()=>this.enterFloor(this.floor+1)))}need(){return Math.round(13+this.lvl*8.5+this.lvl*this.lvl*.55)}gainXp(e){for(this.xp+=e;this.xp>=this.need();)this.xp-=this.need(),this.lvl++,this.pending++}levelCheck(){this.pending>0&&this.state===`run`&&!this.locked&&(this.pending--,J(`level`),this.fx.pillar(this.pl.x,this.pl.z,1,5,`#ffe08a`,.8),this.offer())}offer(){let e=[];for(let t=0;t<3;t++)e.push(this.rollPower(0,e.map(e=>e.id)));this.state=`pause`,this.ui.choose(e,e=>{this.state=`run`,this.input.flush(),e?this.pl.gain(e):this.coins+=10,this.after(.25,()=>this.levelCheck())})}shake(e){q.shake&&(this.fx.shakeAmt=Math.min(1.1,Math.max(this.fx.shakeAmt,e)))}hitstop(e){this.stop=Math.max(this.stop,e)}slowmo(e,t=.3){this.slow=Math.max(this.slow,e),this.slowK=t}shoot(e){let{ang:t,sp:n,...r}=e,i={y:.7,vx:Math.sin(t)*n,vz:Math.cos(t)*n,r:.2,dmg:10,life:4,bad:!0,sh:K.orb,col:`#ff4d8d`,size:.62,pierce:0,bounce:0,home:0,hit:new Set,el:`none`,src:`atk`,t:0,...r};return this.shots.push(i),i}nearest(e,t,n=99,r){let i=null,a=n;for(let o of this.foes)if(!o.dead&&!o.hidden&&!r?.has(o)){let r=Math.hypot(o.x-e,o.z-t)-o.r,s=r+(o.shield>1e6?9:0);r<n&&(s<a||!i)&&(a=s,i=o)}return i}inR(e,t,n){return this.foes.filter(r=>!r.dead&&!r.hidden&&Math.hypot(r.x-e,r.z-t)<n+r.r)}strike(e,t,n,r,i=`#ff6a8a`,a={}){let o=this.pl;a.boom!==!1&&(this.fx.burst(e,t,i,n),this.fx.decal(s8.scorch,e,t,n*.8,n*.8,hS(6),2.2,`#1a1028`),this.shake(Math.min(.55,.12+n*.09)),J(a.slam?`slam`:`boom`,Math.min(1,.3+n*.15))),Math.hypot(o.x-e,o.z-t)<n+o.r*.6&&o.hurt(r,e,t,a.by),o.dummy&&Math.hypot(o.dummy.x-e,o.dummy.z-t)<n+.3&&(o.dummy.hp-=r)}strikeLine(e,t,n,r,i,a,o){let s=this.pl,c=s.x-e,l=s.z-t,u=c*Math.sin(n)+l*Math.cos(n),d=Math.abs(c*Math.cos(n)-l*Math.sin(n));u>-.2&&u<r&&d<i+s.r*.6&&s.hurt(a,e,t,o)}strikeCone(e,t,n,r,i,a,o){let s=this.pl,c=Math.hypot(s.x-e,s.z-t);c<r+s.r*.5&&(c<.5||Math.abs(gS(n,Math.atan2(s.x-e,s.z-t)))<i+.12)&&s.hurt(a,e,t,o)}text(e,t,n,r,i,a=16){this.ui.float(e,t,n,r,i,a)}target(){return this.pl.dummy??this.pl}go(e){this.trans>0||(this.trans=1,this.pl.lock=!0,this.ui.wipe(()=>{e(),this.trans=0,this.pl.lock=!1}))}update(e){let t=Math.min(e,.05);if(this.state===`menu`)return;if(this.state===`pause`){this.fx.update(0),this.camera(t);return}let n=t;this.stop>0&&(this.stop-=t,n*=.04);let r=1;this.slow>0&&(this.slow-=t,r=this.slowK);let i=n*r;this.time+=n,this.state===`run`&&(this.elapsed+=t);for(let e=0;e<this.timers.length;e++){let t=this.timers[e];if(t.t-=i,t.t<=0&&(this.timers.splice(e--,1),t.f(),!this.room))return}this.pl.update(this.slow>0&&r<.35?n*Math.max(r,.82):n);for(let e of[...this.foes])e.update(i*(e.boss&&this.slow>0?1.4:1));if(this.foes=this.foes.filter(e=>(e.gone&&e.dispose(),!e.gone)),this.updShots(i,n),this.updPicks(n),this.hazards(i),this.spawning>0?this.spawning-=i:this.locked&&this.state===`run`&&!this.foes.some(e=>!e.dead)&&(this.waves.length?this.wave():this.clearRoom()),this.room.update(n,this.cam.x,this.cam.z,this.locked,this.dens),this.fx.update(i),this.ghosts.update(n),this.dark+=(this.darkT-this.dark)*Math.min(1,n*2.4),G.uDark.value=this.dark,!this.locked&&this.node.cleared&&this.trans===0&&this.state===`run`&&this.pending===0)for(let e of this.room.doors){let t=this.pl;if(e.dir===`n`&&t.z<e.z+.15||e.dir===`s`&&t.z>e.z-.15||e.dir===`w`&&t.x<e.x+.15||e.dir===`e`&&t.x>e.x-.15){J(`dash`,.4,.8),this.go(()=>this.enterRoom(e.to,e.dir));break}}this.input.take(`use`)&&this.near&&this.use(this.near),this.pending>0&&!this.locked&&this.node.cleared&&(this.lvT+=t)>.8&&(this.lvT=0,this.levelCheck()),this.lights(n),this.camera(t),this.ui.hud()}hazards(e){let t=this.pl;for(let n of this.room.spikes){n.t+=e;let r=n.t%3.4,i=r>2.2;if(n.m.position.y=i?Math.min(0,-.6+(r-2.2)*9):r>1.7?-.46:Math.max(-.62,0-r*3),i&&!n.hit){n.hit=!0,Math.abs(t.x-n.x)<.95&&Math.abs(t.z-n.z)<.95&&t.hurt(10*this.dmgMul(),n.x,n.z);for(let e of this.foes)!e.dead&&!e.fly&&!e.boss&&Math.abs(e.x-n.x)<.9&&Math.abs(e.z-n.z)<.9&&e.damage(26*this.hpMul(),{src:`proc`})}i||(n.hit=!1)}for(let n of this.room.lava)Math.hypot(t.x-n.x,t.z-n.z)<n.r*.82&&!t.rolling&&t.scald(e)}updShots(e,t){let n=this.pl,r=this.fx.shots,i=this.fx.flat;r.begin(),i.begin();let a=(n.n(`molasses`)?1-.22*n.n(`molasses`):1)*(n.freezeShots>0?0:1);for(let o of this.shots){let s=o.bad?e*a:t;if(o.t+=s,o.life-=s,o.tick&&o.tick(o,s),o.acc){let e=Math.exp(o.acc*s);o.vx*=e,o.vz*=e}if(o.home){let e=o.bad?n:this.nearest(o.x,o.z,9,o.hit);if(e){let t=Math.hypot(o.vx,o.vz),n=Math.atan2(o.vx,o.vz),r=n+Math.max(-o.home*s,Math.min(o.home*s,gS(n,Math.atan2(e.x-o.x,e.z-o.z))));o.vx=Math.sin(r)*t,o.vz=Math.cos(r)*t}}if(o.x+=o.vx*s,o.z+=o.vz*s,o.life<=0&&(o.dead=!0),!o.ghost&&!o.dead){let e=Math.abs(o.x)>this.room.hx-.1||Math.abs(o.z)>this.room.hz-.1,t=!e&&o.y<1.4&&this.room.cols.find(e=>Math.hypot(e.x-o.x,e.z-o.z)<e.r+o.r*.4);if(e||t){if(o.bounce>0){if(o.bounce--,t){let e=o.x-t.x,n=o.z-t.z,r=Math.hypot(e,n)||1,i=2*(o.vx*e+o.vz*n)/r/r;o.vx-=i*e,o.vz-=i*n}else Math.abs(o.x)>this.room.hx-.1&&(o.vx=-Math.sign(o.x)*Math.abs(o.vx)),Math.abs(o.z)>this.room.hz-.1&&(o.vz=-Math.sign(o.z)*Math.abs(o.vz));o.hit.clear()}else o.dead=!0,this.fx.star(o.x,o.y,o.z,o.col,.7,.12)}}if(!o.dead){if(o.bad)Math.hypot(o.x-n.x,o.z-n.z)<o.r+n.r*.72?n.hitByShot(o)&&(o.dead=!0):n.dummy&&Math.hypot(o.x-n.dummy.x,o.z-n.dummy.z)<o.r+.4&&(n.dummy.hp-=o.dmg,o.dead=!0);else for(let e of this.foes)if(!e.dead&&!e.hidden&&!o.hit.has(e)&&Math.hypot(o.x-e.x,o.z-e.z)<o.r+e.r&&(o.hit.add(e),n.shotHit(o,e),o.pierce--<=0)){o.dead=!0;break}}o.dead&&o.end?.(o),o.trail&&Math.random()<t*40&&this.fx.p({x:o.x,y:o.y,z:o.z,shape:K.glow,s0:o.size*.55,s1:0,life:.28},o.trail);let c=r8(o.col),l=o.spin?o.t*o.spin:Math.atan2(-o.vz*.79,o.vx);r.put(o.x,o.y,o.z,o.size*Math.min(1,.4+o.t*9),l,o.asp??1,o.sh,1,c[0],c[1],c[2],o.t),i.put(o.x,.06,o.z,o.size*.7,0,1,K.shadow,.8,0,0,0)}this.shots=this.shots.filter(e=>!e.dead),n.sprites(r,i);for(let e of this.foes)e.sprites(r,i);r.end(),i.end()}updPicks(e){let t=this.pl,n=null,r=1.55;for(let i of[...this.picks]){i.t+=e;let a=i.o,o=Math.hypot(i.x-t.x,i.z-t.z);if(i.k===`coin`||i.k===`silk`||i.k===`heart`){if(i.vy!==void 0){i.vy-=14*e,i.y+=i.vy*e,i.x+=i.vx*e,i.z+=i.vz*e;let t={x:i.x,z:i.z};this.room.collide(t,.2),i.x=t.x,i.z=t.z,i.y<0&&(i.y=0,i.vy*=-.45,i.vx*=.6,i.vz*=.6,Math.abs(i.vy)<1&&(i.vy=void 0))}if((i.k!==`heart`||t.hp<t.st.hp)&&i.t>.35&&(!this.locked||o<2.4)&&(o<2.6||!this.locked&&i.k!==`heart`)){let n=Math.min(o,e*(6+i.t*5));i.x+=(t.x-i.x)/(o||1)*n,i.z+=(t.z-i.z)/(o||1)*n}if(o<.55&&i.t>.2&&(i.k!==`heart`||t.hp<t.st.hp)){i.k===`coin`?(this.coins+=1+(t.n(`gold`)&&Math.random()<.3*t.n(`gold`)?1:0),J(`coin`,.45,1,.03)):i.k===`silk`?(this.silkRun+=i.n,J(`silk`,.5,1,.04)):t.heal(i.n),this.fx.star(i.x,.6,i.z,i.k===`coin`?`#ffe08a`:i.k===`silk`?`#d8c8ff`:`#ff8aa0`,.9),i.used=!0,a.removeFromParent(),this.picks=this.picks.filter(e=>e!==i);continue}a.position.set(i.x,(i.y??0)+Math.sin(i.t*3)*.05,i.z),a.rotation.y=i.t*2.6}else{for(let e of a.children)e.name===`spin`&&(e.rotation.y=i.t*1.4),e.name===`bob`&&(e.position.y=1.45+Math.sin(i.t*2.2)*.08);if(i.k===`npc`&&i.rig&&(i.rig.b.head.rotation.z=Math.sin(i.t*1.6)*.07,i.rig.b.body.scale.y=1+Math.sin(i.t*2.2)*.02),i.k===`portal`&&Math.random()<e*30){let e=hS(6.28);this.fx.p({x:i.x+Math.cos(e)*1.1,y:1.3+Math.sin(e)*1.1,z:i.z,vx:-Math.cos(e)*1.6,vy:-Math.sin(e)*1.6,shape:K.glow,s0:.4,s1:0,life:.6,drag:0},`#c8a0ff`)}i.k!==`npc`&&!this.locked&&o<(i.k===`portal`?1.4:r)&&(n=i,r=o)}}n!==this.near&&(this.near=n,this.ui.prompt(n))}lights(e){let t=[],n=this.pl;for(let e of this.fx.lights)t.push({...e,i:e.i*(1-e.t/e.life)});t.push({x:n.x,y:1.5,z:n.z+.3,r:4.2+this.dark*1.6,c:tC,i:.1+this.dark*.75});for(let e of this.foes)e.light&&t.push(e.light);let r=this.room.lights.map(e=>({...e,i:e.i*(.88+.12*Math.sin(this.time*9+e.f*50)*Math.sin(this.time*5.3+e.f*20)),d:Math.hypot(e.x-this.cam.x,e.z-this.cam.z)-e.r})).sort((e,t)=>e.d-t.d);t.push(...r);for(let e=0;e<8;e++){let n=t[e],r=G.uPL.value[e],i=G.uPC.value[e];n?(r.set(n.x,n.y,n.z,n.r),i.copy(n.c).multiplyScalar(n.i)):r.set(0,-99,0,.1)}}camera(e){let t=this.pl,n=this.v.cam,r=n.aspect,i=this.room;if(!i)return;let a=r<.8;this.focusT>0&&(this.focusT-=e);let o=t.x+t.lookX*(a?.5:1),s=t.z+t.lookZ*(a?.9:.8);this.boss&&!this.boss.dead&&(o+=(this.boss.x-t.x)*.18,s+=(this.boss.z-t.z)*(a?.3:.22)),this.focusT>0&&(o=this.focus.x,s=this.focus.z),this.zoom+=(this.zoomT-this.zoom)*Math.min(1,e*3);let c=a?.98:.92,l=Math.tan(n.fov*Math.PI/360),u=(a?9.9:15)*this.zoom,d=(a?15:10.8)*this.zoom,f=Math.max(u/2/(l*r),d/2/l*.9),p=f*l*r,m=f*l/Math.sin(c),h=Math.max(0,i.hx+.9-p),g=Math.max(0,i.hz+1.2-m*.85);o=Math.max(-h,Math.min(h,o)),s=Math.max(-g-.5,Math.min(g+(a?.9:.4),s));let _=1-Math.exp(-e*5.5);this.cam.x+=(o-this.cam.x)*_,this.cam.z+=(s-this.cam.z)*_;let v=this.fx.shakeAmt,y=this.time*60,b=v*.32*Math.sin(y*1.1),x=v*.32*Math.sin(y*1.37+2);n.position.set(this.cam.x+b,Math.sin(c)*f,this.cam.z+Math.cos(c)*f+x),n.lookAt(this.cam.x+b,.3,this.cam.z+x),n.updateMatrixWorld(),this.v.focus.set(this.cam.x,0,this.cam.z),G.uHero.value.set(t.x,0,t.z);let S=this.v.grade;S.uHurt.value+=((t.hp/t.st.hp<.28?.34+.12*Math.sin(this.time*5):0)+t.hurtFx-S.uHurt.value)*Math.min(1,e*9),S.uAb.value*=Math.exp(-e*9),S.uFlash.value*=Math.exp(-e*11),S.uMono.value=Math.max(0,S.uMono.value-e*9)}project(e,t,n){return eC.set(e,t,n).project(this.v.cam),[(eC.x*.5+.5)*innerWidth,(-eC.y*.5+.5)*innerHeight]}ground(e,t){eC.set(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(this.v.cam);let n=this.v.cam.position,r=(.6-n.y)/(eC.y-n.y);return[n.x+(eC.x-n.x)*r,n.z+(eC.z-n.z)*r]}impact(e=.6){this.v.grade.uMono.value=e,this.v.grade.uAb.value=.02,gb(20)}onKill(e){this.kills++,this.gainXp(e.xp),this.scatter(e.x,e.z,Math.random()<.55||e.elite?e.elite?5:1+Math.floor(hS(2)):0,`coin`),e.elite&&!e.boss&&this.addSilk(2+this.floor,e.x,e.z),this.pl.onKill(e),e.id&&this.seen.add(e.id)}},eC=new B,tC=new H(1,.9,.72),nC={twin:`<path d="M5 20 15 4l1 5-8 12zM11 21 21 7l0 5-8 9z"/>`,wide:`<path d="M3 17C6 7 18 7 21 17c-4-6-14-6-18 0z"/><path class="b" d="M7 21c2-4 8-4 10 0-3-2-7-2-10 0z"/>`,ember:`<path d="M12 2c1 5 7 7 6 13a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 2-3 2-6 1-10z"/><path class="b" d="M12 13c1 2 3 3 2 5a2 2 0 0 1-4 0c0-2 1-3 2-5z"/>`,frost:`<path d="M11 2h2v20h-2zM2.8 7.9l1-1.8 17.4 10-1 1.8zM20.2 6.1l1 1.8-17.4 10-1-1.8z"/><circle class="b" cx="12" cy="12" r="3"/>`,volt:`<path d="M14 2 5 13h5l-2 9 10-12h-6z"/>`,venom:`<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/><path class="b" d="M9.500 14a2.500 2.500 0 0 0 2.500 3v1.500a4 4 0 0 1-4-4.500z"/>`,crescent:`<path d="M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3z"/>`,shard:`<path d="M4 20 8 9l4 4zM12 12 14 3l5 6zM13 14l8-1-6 7z"/>`,crowd:`<path d="M2 20 20 5l2 3L5 21z"/><circle class="b" cx="7" cy="7" r="2.500"/><circle class="b" cx="17" cy="17" r="2.500"/>`,orbit:`<circle class="b" cx="12" cy="12" r="3"/><path d="M12 2c6 0 9 4 9 8-2-4-5-6-9-6zM12 22c-6 0-9-4-9-8 2 4 5 6 9 6z"/>`,needles:`<path d="M3 21 12 8l1.500 1zM9 22l6-15 1.500.7zM15 22l3-15h2z"/><circle class="b" cx="13.500" cy="6" r="2"/><circle class="b" cx="19" cy="4.500" r="2"/>`,heavy:`<path d="M8 8a4 4 0 1 1 8 0h2l3 13H3L6 8zm2 0h4a2 2 0 0 0-4 0z"/>`,flurry:`<path d="M3 6h11l-2-3h3l5 5-5 5h-3l2-4H3zM3 15h8l-1-2h2l4 4-4 4h-2l1-3H3z"/>`,might:`<path d="M4 13c0-5 3-8 6-9l1 4c3-1 7 0 8 4 1 5-3 9-8 9-4 0-7-3-7-8z"/><path class="b" d="M11 11c3-1 5 1 5 3h-2c0-1-1-1.500-3-1z"/>`,execute:`<path d="M5 3l8 9-2 2-8-9zM19 3l-8 9 2 2 8-9z"/><circle class="b" cx="7" cy="18" r="3.500"/><circle class="b" cx="17" cy="18" r="3.500"/>`,phantom:`<path d="M3 21 16 4l5-1-2 5L6 22z"/><path class="b" d="M3 13 11 4h3L4 16zM10 21l9-9v3l-6 6z"/>`,leech:`<path d="M12 21C5 16 3 12 3 8a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 4-2 8-9 13z"/><path class="b" d="M11 8h2v3h3v2h-3v3h-2v-3H8v-2h3z"/>`,glass:`<path d="M12 2a10 10 0 1 0 0 20l-2-7 4-3-3-4z"/><path class="b" d="M14 2.500a10 10 0 0 1 1 19l-2-6 4-3-4-4z"/>`,rage:`<path d="M4 4l5 3h6l5-3-2 8c0 6-3 9-6 9s-6-3-6-9z"/><path class="b" d="M8 11l3 2-3 1zM16 11l-3 2 3 1z"/>`,crit:`<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle class="b" cx="12" cy="12" r="3.500"/>`,nova:`<path d="m12 1 2 7 7-3-4 6 6 3-7 1 2 7-6-5-6 5 2-7-7-1 6-3-4-6 7 3z"/><circle class="b" cx="12" cy="12.500" r="2.500"/>`,trail:`<path d="M4 21c-2-4 2-5 1-8 3 2 3 5 2 8zM10 21c-3-5 2-7 1-12 5 4 4 8 2 12zM17 21c-3-5 3-9 1-16 6 5 5 12 2 16z"/>`,thunder:`<path d="M8 2 4 9h3l-2 6 6-8H8zM18 5l-4 7h3l-2 6 6-8h-3z"/><path class="b" d="M3 19h18v2H3z"/>`,dash:`<path d="M3 17h13c3 0 5 1 5 3H3zM5 16 4 7h7l1 4 6 3v2z"/><path class="b" d="M13 4h8v1.500h-8zM15 7h6v1.500h-6z"/>`,decoy:`<circle cx="12" cy="7" r="4"/><path d="M3 12h18v2h-7v8h-4v-8H3z"/>`,focus:`<path d="M5 2h14v3l-5 7 5 7v3H5v-3l5-7-5-7z"/><path class="b" d="M9 6h6l-3 4zM12 15l3 4H9z"/>`,hp:`<path d="M12 21C5 16 3 12 3 8a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 4-2 8-9 13z"/>`,barrier:`<path d="M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z"/><path class="b" d="M12 5v14c3-2 5-4 5-7V7z"/>`,thorns:`<path d="m12 2 2 6 6-3-3 6 5 3-6 1 1 6-5-4-5 4 1-6-6-1 5-3-3-6 6 3z"/><circle class="b" cx="12" cy="12" r="2.500"/>`,regen:`<path d="M4 8 8 4l12 12-4 4z"/><path class="b" d="M9 12l3-3 1 1-3 3zM12 15l3-3 1 1-3 3z"/>`,wisp:`<path d="M12 2c3 4 6 6 6 11a6 6 0 0 1-12 0c0-5 5-6 6-11z"/><circle class="b" cx="12" cy="14" r="3"/>`,moth:`<path d="M12 9C9 3 2 4 2 8c0 4 3 5 6 5-3 1-4 6-1 7s5-4 5-7c0 3 2 8 5 7s2-6-1-7c3 0 6-1 6-5 0-4-7-5-10 1z"/><circle class="b" cx="6" cy="8" r="1.500"/><circle class="b" cx="18" cy="8" r="1.500"/>`,haste:`<circle cx="12" cy="13" r="9"/><path d="M9 1h6v3H9z"/><path class="b" d="M11 7h2v6l4 2-1 2-5-3z"/>`,echo:`<path d="M4 5h4v14H4z"/><path class="b" d="M10 7h4v10h-4zM16 9h4v6h-4z"/>`,rush:`<path d="M2 8h12a3 3 0 1 0-3-3H8a6 6 0 1 1 6 6H2z"/><path class="b" d="M2 13h16a4 4 0 1 1-4 4h3a1 1 0 1 0 1-1H2z"/>`,reap:`<path d="M4 21 14 5l2 1L6 22zM13 4c5-3 9 0 9 6-2-3-5-4-8-3z"/>`,corpse:`<circle cx="11" cy="14" r="8"/><path d="m16 7 3-3 2 2-3 3z"/><path class="b" d="M7 13a4 4 0 0 1 4-4v2a2 2 0 0 0-2 2z"/>`,souls:`<path d="M5 21V10a7 7 0 0 1 14 0v11l-3-2-2 2-2-2-2 2-2-2z"/><circle class="b" cx="9.500" cy="11" r="1.500"/><circle class="b" cx="14.500" cy="11" r="1.500"/>`,speed:`<path d="M3 5l8 7-8 7zM12 5l8 7-8 7z"/>`,static:`<path d="M3 18h18v3H3z"/><path d="m10 2-4 8h4l-2 6 7-8h-4l3-6z"/><path class="b" d="m18 6-2 4h2l-1 4 4-6h-2z"/>`,comet:`<path d="M2 3c8 1 13 5 16 10l-5 5C9 14 4 11 2 3z"/><path class="b" d="m17 12 1.500 3 3.500.5-2.500 2.500.5 3.500-3-1.500-3 1.500.5-3.500-2.500-2.500 3.500-.5z"/>`,gold:`<circle cx="12" cy="12" r="9.500"/><path class="b" d="m12 6 4 6-4 6-4-6z"/>`,luck:`<path d="M11 11C5 12 3 8 5 5s6-1 6 6zM13 11c-1-6 3-8 6-6s1 6-6 6zM13 13c6-1 8 3 6 6s-6 1-6-6zM11 13c1 6-3 8-6 6s-1-6 6-6z"/>`,tiny:`<path d="M2 2h7L6.500 4.500 11 9 9 11 4.500 6.500 2 9zM22 22h-7l2.500-2.500L13 15l2-2 4.500 4.500L22 15z"/><circle class="b" cx="12" cy="12" r="2"/>`,pull:`<path d="M12 2a10 10 0 0 1 10 10h-4a6 6 0 0 0-6-6zM12 22A10 10 0 0 1 2 12h4a6 6 0 0 0 6 6z"/><circle class="b" cx="12" cy="12" r="3.500"/>`,molasses:`<path d="M3 3h18v5c-2 0-2 5-4 5s-1-3-3-3-1 9-4 9-1-8-3-8-2 3-3 3-1-6-1-6z"/>`,slayer:`<path d="M12 2l3 5 6-1-2 6 2 5-6 1-3 4-3-4-6-1 2-5-2-6 6 1z"/><path class="b" d="M11 7h2v6h-2zM11 15h2v2h-2z"/>`,wild:`<path d="M4 4h7v7H4z"/><path class="b" d="M13 4h7v7h-7zM4 13h7v7H4z"/><path d="M13 13h7v7h-7z"/>`,meteor:`<path d="M14 2 6 14l4 2 8-11z"/><path class="b" d="M2 21l6-4 3 2 3-2 8 4z"/>`,iai:`<path d="M2 15C10 14 17 9 22 3c-2 9-10 14-20 15z"/><path class="b" d="M12 19h10v1.500H12zM15 16h7v1.500h-7z"/>`,bash:`<path d="M6 2l9 3v7c0 5-5 8-9 10z"/><path class="b" d="M17 6l5-2-1 4zM18 11h5v2h-5zM17 18l5 2-1-4z"/>`,rain:`<path d="M5 2h2v10H9l-3 5-3-5h2zM12 6h2v10h2l-3 5-3-5h2zM18 2h2v9h2l-3 5-3-5h2z"/>`,well:`<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5" fill="#120d2b"/><path class="b" d="M12 2a10 10 0 0 1 9 6 8 8 0 0 0-9-3z"/>`,a_nova:`<path d="M12 5a7 7 0 1 0 7 9 6 6 0 0 1-7-9z"/><path class="b" d="M11 0h2v3h-2zM21 11h3v2h-3zM11 21h2v3h-2zM0 11h3v2H0zM19 3l1.500 1.500-2 2L17 5z"/>`,a_fox:`<path d="M3 3l5 4h8l5-4-1 10-8 9-8-9z"/><path class="b" d="M7 11l3 2-3 1zM17 11l-3 2 3 1zM11 18h2l-1 2z"/>`,a_snare:`<path d="M3 5l2-2 7 7 7-7 2 2-7 7 7 7-2 2-7-7-7 7-2-2 7-7z"/><circle class="b" cx="12" cy="12" r="3"/>`,a_ward:`<path d="M2 18a10 10 0 0 1 20 0z"/><path class="b" d="M11 10h2v2h2v2h-2v2h-2v-2H9v-2h2zM2 19.500h20V21H2z"/>`,a_stars:`<path d="m15 9 2 4 5 .5-3.500 3 1 5-4.500-2.500-4.500 2.500 1-5-3.500-3 5-.5z"/><path class="b" d="M2 2l8 8-1.500 1zM9 2l5 6-1.500 1zM2 9l5 5-1.500 1z"/>`,a_time:`<circle cx="12" cy="12" r="10"/><path class="b" d="M11 5h2v7.500l4.500 3-1 1.600L11 13.500z"/>`,dodge:`<path d="M4 5c8-3 15 2 14 9l3-1-4 7-6-5 3-.5C14.500 9 10 6 4 5z"/><path class="b" d="M3 11h6v1.500H3zM5 15h5v1.500H5z"/>`,coin:`<circle cx="12" cy="12" r="10"/><path class="b" d="m12 6 4 6-4 6-4-6z"/>`,silk:`<path d="M7 7c-5 0-5 10 0 10 4 0 6-10 10-10 5 0 5 10 0 10-4 0-6-10-10-10z" fill="none" stroke="currentColor" stroke-width="3"/>`,skull:`<path d="M12 2a9 9 0 0 0-5 16v4h10v-4a9 9 0 0 0-5-16z"/><path fill="#120d2b" d="M7 11h4v4H7zM13 11h4v4h-4z"/>`,lock:`<path d="M6 10V8a6 6 0 0 1 12 0v2h2v12H4V10zm3 0h6V8a3 3 0 0 0-6 0z"/>`,gear:`<path d="M10 1h4l.6 3 2.500 1 2.600-1.600 2.800 2.800L20.900 9l1 2.400 3 .6h0v2l-3 .6-1 2.400 1.600 2.700-2.800 2.800L17 19.900l-2.400 1L14 24h-4l-.6-3.100-2.400-1-2.700 1.600-2.800-2.800L3.100 16 2 13.600 0 13v-2l2.100-.6 1-2.400L1.500 5.300l2.800-2.800L7 4.100l2.400-1z"/><circle cx="12" cy="12" r="4" fill="#1b1838"/>`,pause:`<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>`,chest:`<path d="M3 11V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3zM3 13h18v8H3z"/><path class="b" d="M10 10h4v5h-4z"/>`,shop:`<path d="M3 3h18l1 7c0 2-3 3-4 1-1 2-4 2-5 0h-2c-1 2-4 2-5 0-1 2-4 1-4-1zM4 13h16v8H4z"/>`,altar:`<path d="M4 8h16v4H4zM7 12h10v9H7z"/><path class="b" d="M12 1c2 2 2 5 0 6-2-1-2-4 0-6z"/>`,elite:`<path d="M2 4l5 4 5-6 5 6 5-4-2 13H4zM4 19h16v2H4z"/>`},rC=(e,t=`currentColor`,n=24)=>`<svg class="ic" viewBox="0 0 24 24" width="${n}" height="${n}" style="color:${t}" aria-hidden="true">${nC[e]??nC.nova}</svg>`;function iC(e,t,n,r,i,a,o=0,s=0){let c=new _o;c.add(t);let l=new gh(-a,a,a,-a,.1,40);l.position.set(r+Math.sin(o)*Math.cos(s)*10,i+Math.sin(s)*10,Math.cos(o)*Math.cos(s)*10),l.lookAt(r,i,0),l.updateMatrixWorld();let u=new di(n,n,{samples:4}),d=e.r,f={m:G.uSMat.value.clone(),res:G.uRes.value.clone(),line:G.uLine.value,sun:G.uSun.value.clone(),sc:G.uSunCol.value.clone(),sh:G.uShade.value.clone(),a:G.uAmb.value.clone(),ck:G.uCookie.value,dk:G.uDark.value,cc:d.getClearColor(new H).clone(),ca:d.getClearAlpha()};G.uSMat.value.makeTranslation(9,0,0),G.uRes.value.set(n,n),G.uSun.value.set(-.5,.7,.6).normalize(),G.uSunCol.value.setRGB(.92,.9,.88),G.uShade.value.setRGB(.5,.45,.7),G.uAmb.value.setRGB(.08,.08,.1),G.uCookie.value=0,G.uDark.value=0,G.uLine.value=.02,d.setRenderTarget(u),d.setClearColor(0,0),d.clear(),l.layers.set(0),d.render(c,l),c.overrideMaterial=cb,l.layers.set(1),d.render(c,l),c.overrideMaterial=null;let p=new Uint8Array(n*n*4);d.readRenderTargetPixels(u,0,0,n,n,p),d.setRenderTarget(null),u.dispose(),c.remove(t),G.uSMat.value.copy(f.m),G.uRes.value.copy(f.res),G.uLine.value=f.line,G.uSun.value.copy(f.sun),G.uSunCol.value.copy(f.sc),G.uShade.value.copy(f.sh),G.uAmb.value.copy(f.a),G.uCookie.value=f.ck,G.uDark.value=f.dk,d.setClearColor(f.cc,f.ca);let m=document.createElement(`canvas`);m.width=m.height=n;let h=m.getContext(`2d`),g=h.createImageData(n,n);for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=((n-1-e)*n+t)*4,i=(e*n+t)*4,a=p[r+3];for(let e=0;e<3;e++)g.data[i+e]=a?Math.min(1,p[r+e]/a)**(1/2.2)*255:0;g.data[i+3]=a}return h.putImageData(g,0,0),m}var aC=new Map;function oC(e,t,n){let r=aC.get(t);if(r)return r;let i=new co,a=e=>{let t=ub(new cd(m6(e),sb),eb({rim:.5}));return i.add(t),t},o=a(t),s=o.geometry.boundingBox,c=s.max.y-s.min.y;o.position.y=-(s.max.y+s.min.y)/2,o.position.x=-(s.max.x+s.min.x)/2;let l=new co;return l.add(o),i.add(l),l.rotation.z=-.72,n&&(l.position.set(.12,.08,0),a(n).position.set(-.16,-.14,.3)),r=iC(e,i,160,0,0,n?.5:Math.max(.42,c*.43)).toDataURL(),aC.set(t,r),r}var sC=(e,t=document)=>t.querySelector(e),cC=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),lC=class{v;camp;root;hudEl;scr;cv;cx;fl=[];screen=`title`;g;bosses=null;el={};last={};portrait=``;tab=`face`;pickCb=null;offers=[];wipeQ=null;cls=`kt`;resetArm=0;onQuality;ctab=`threads`;from=`home`;guardT=0;constructor(e,t){this.v=e,this.camp=t,this.root=sC(`#ui`),this.root.innerHTML=`<canvas id="fl"></canvas><div id="hud" hidden></div><div id="stick"><i></i></div><div id="scr"></div><div id="ban" aria-live="polite"></div><div id="toast" role="status"></div>`,this.hudEl=sC(`#hud`),this.scr=sC(`#scr`),this.cv=sC(`#fl`),this.cx=this.cv.getContext(`2d`),this.root.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);if(!t||t.hasAttribute(`disabled`))return;let[n,...r]=t.dataset.a.split(`:`);n!==`none`&&J(`click`,.5),this.act(n,r.join(`:`))}),this.root.addEventListener(`input`,e=>{let t=e.target;t.name===`nm`&&(q.look.name=t.value.slice(0,12),cx()),(t.name===`music`||t.name===`sound`)&&(q[t.name]=+t.value,n5(),cx(),t.name===`sound`&&J(`click`,.5))}),addEventListener(`resize`,()=>this.resize()),this.resize(),addEventListener(`keydown`,e=>{if(this.screen===`choose`&&[`Digit1`,`Digit2`,`Digit3`].includes(e.code)){let t=this.offers[e.code.slice(5)-1];t&&this.act(`pick`,t.id)}e.code===`Escape`&&this.screen!==`title`&&this.screen!==`choose`&&this.screen!==`over`&&(this.screen===`pause`?this.act(`resume`,``):this.screen&&this.screen!==`home`&&this.act(`back`,``))})}resize(){let e=Math.min(2,devicePixelRatio||1);this.cv.width=innerWidth*e,this.cv.height=innerHeight*e,this.cx.setTransform(e,0,0,e,0,0)}bind(e){this.g=e,e.input.attach(sC(`#stick`)),e.input.onMode=()=>this.buildHud()}face(){let e=new ax(q.look);e.rig.b.head.rotation.set(0,.28,0),e.rig.root.updateMatrixWorld(!0),this.portrait=iC(this.v,e.group,168,0,1.3,.52,0,.1).toDataURL()}show(e){this.screen=e;let t=this.scr;t.className=e;let n=this.camp;n.mode=e===`look`?this.tab===`face`?`face`:`look`:e===`weapon`?`weapon`:[`loom`,`arts`,`codex`,`settings`].includes(e)&&this.from===`home`?`panel`:`home`,e!==`weapon`&&n.cls&&n.arm(null),n.yaw=0;let r={title:()=>this.title(),home:()=>this.home(),loom:()=>this.loom(),arts:()=>this.arts(),look:()=>this.look(),weapon:()=>this.weapon(),codex:()=>this.codex(),settings:()=>this.settings(),choose:()=>this.chooseH(),pause:()=>this.pauseH(),over:()=>``};t.innerHTML=e&&r[e]?r[e]():``,this.hudEl.hidden=this.g?.state!==`run`&&this.g?.state!==`pause`||e===`over`||e===`pause`||e===`settings`,this.faces()}bar(e,t=``){return`<header class="top"><button class="ib" data-a="back" aria-label="${X(`back`)}"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M15 3 6 12l9 9 2-2-7-7 7-7z"/></svg></button><div><h2>${e}</h2>${t?`<p>${t}</p>`:``}</div><span class="silk">${rC(`silk`,`#d8c8ff`,20)}${q.silk}</span></header>`}logo(){return`<div class="logo" role="img" aria-label="Moonfray"><b>Moon</b><b>fray</b><svg viewBox="0 0 400 40" aria-hidden="true"><path d="M2 22c40-16 70 12 112 2s60-18 102-4 70 14 104 0 44-10 76 8" /></svg></div>`}title(){return`<button class="cover" data-a="begin0">${this.logo()}<p class="tag">${X(`tagline`)}</p><span class="tap">${matchMedia(`(pointer:coarse)`).matches?X(`start`):X(`startk`)}</span></button>`}home(){return`<div class="hm">${this.logo()}<div class="hmb"><p class="who"><strong>${cC(q.look.name||`Aki`)}</strong><span class="silk">${rC(`silk`,`#d8c8ff`,20)}${q.silk}</span></p><button class="go" data-a="go:weapon">${X(`descend`)}</button><nav>${[[`loom`,`chest`,`loom`],[`arts`,`a_nova`,`arts`],[`look`,`dash`,`look`],[`codex`,`echo`,`codex`]].map(([e,t,n])=>`<button data-a="go:${e}">${e===`look`?`<svg class="ic" viewBox="0 0 24 24" width="24" height="24"><path d="M12 2a5.500 5.500 0 0 1 5.500 5.500c0 3-2.500 6-5.500 6s-5.500-3-5.500-6A5.500 5.500 0 0 1 12 2zM2 22c0-5 4-7 7-7h6c3 0 7 2 7 7z"/></svg>`:e===`loom`?`<svg class="ic" viewBox="0 0 24 24" width="24" height="24"><path d="M2 2h3v20H2zM19 2h3v20h-3zM6 4h12v2.500H6zM6 17.500h12V20H6z"/><path class="b" d="M8 8h1.500v8H8zM11.200 8h1.600v8h-1.600zM14.500 8H16v8h-1.500z"/></svg>`:e===`codex`?`<svg class="ic" viewBox="0 0 24 24" width="24" height="24"><path d="M3 3h8v18c-2-2-5-2-8-2zM13 3h8v16c-3 0-6 0-8 2z"/><path class="b" d="M15 7h4v1.500h-4zM15 11h4v1.500h-4z"/></svg>`:rC(t)}<span>${X(n)}</span></button>`).join(``)}</nav></div><button class="ib gearb" data-a="go:settings" aria-label="${X(`settings`)}">${rC(`gear`)}</button></div>`}loom(){return`${this.bar(X(`loom`),X(`loomInfo`))}<div class="sheet"><div class="list">${o7.map(e=>{let t=q.meta[e.id]??0,n=t>=e.max,r=e.cost[t];return`<div class="row ${n?`full`:``}"><div class="rt"><h3>${Y(e.name)}</h3><p>${Y(e.desc)}${t?` <em>${e.v(t)}</em>`:``}</p><span class="pips" aria-label="${X(`level`)} ${t}/${e.max}">${Array.from({length:e.max},(e,n)=>`<i class="${n<t?`on`:``}"></i>`).join(``)}</span></div><button class="buy" data-a="meta:${e.id}" ${n||q.silk<r?`disabled`:``}>${n?X(`maxed`):`${rC(`silk`,`#d8c8ff`,18)}${r}`}</button></div>`}).join(``)}</div></div>`}arts(){return`${this.bar(X(`arts`),X(`artInfo`))}<div class="sheet"><div class="list">${i7.map(e=>{let t=q.arts[e.id]??0,n=q.art===e.id,r=t?a7(t):e.cost,i=t>=5;return`<div class="row art ${n?`eq`:``} ${t?``:`lock`}" style="--c:${e.col}"><span class="medal">${rC(`a_`+e.id,e.col,34)}</span><div class="rt"><h3>${Y(e.name)}${t?` <small>${X(`level`)} ${t}</small>`:``}</h3><p>${Y(e.desc)}</p><p class="ups"><span class="${t>=3?`on`:``}">${Y(e.up[0])}</span> <span class="${t>=5?`on`:``}">${Y(e.up[1])}</span></p><div class="btns">${t?`<button data-a="equip:${e.id}" ${n?`disabled`:``}>${X(n?`equipped`:`equip`)}</button>`:``}<button class="buy" data-a="artup:${e.id}" ${i||q.silk<r?`disabled`:``}>${i?X(`maxed`):`${X(t?`upgrade`:`unlock`)} ${rC(`silk`,`#d8c8ff`,18)}${r}`}</button></div></div></div>`}).join(``)}</div></div>`}look(){let e=q.look,t=(t,n)=>`<div class="opt"><h4>${X(t)}</h4><div class="sws">${n.map((n,r)=>`<button class="sw ${e[t]===r?`on`:``}" style="background:${n}" data-a="set:${t}:${r}" aria-label="${X(t)} ${r+1}"></button>`).join(``)}</div></div>`,n=(t,n,r=t)=>`<div class="opt"><h4>${X(r)}</h4><div class="step"><button data-a="stepk:${t}:-1:${n}" aria-label="−">‹</button><span>${e[t]+1} / ${n}</span><button data-a="stepk:${t}:1:${n}" aria-label="+">›</button></div></div>`,r=(t,n)=>`<div class="opt"><h4>${X(t)}</h4><div class="fcs">${Array.from({length:n},(n,r)=>`<button class="${e[t]===r?`on`:``}" data-a="set:${t}:${r}" aria-label="${X(t)} ${r+1}"><canvas width="96" height="96" data-face="${t}:${r}"></canvas></button>`).join(``)}</div></div>`;return`${this.bar(X(`look`))}<div class="sheet lk"><div class="tabs"><button class="${this.tab===`face`?`on`:``}" data-a="tab:face">${X(`face`)}</button><button class="${this.tab===`body`?`on`:``}" data-a="tab:body">${X(`body`)}</button><button data-a="random">${X(`random`)}</button></div><div class="list">${this.tab===`face`?`<label class="opt"><h4>${X(`name`)}</h4><input name="nm" maxlength="12" value="${cC(e.name)}" autocomplete="off" spellcheck="false"></label>`+n(`hair`,m8.length)+t(`hairCol`,d8)+t(`skin`,u8)+r(`eyes`,5)+t(`eyeCol`,f8)+r(`mouth`,5)+r(`mark`,6)+n(`head`,g8.length):n(`fit`,h8.length)+t(`pri`,p8)+t(`sec`,p8)+t(`acc`,p8)+n(`back`,_8.length,`backI`)+n(`head`,g8.length)}</div><button class="go sm" data-a="back">${X(`done`)}</button></div>`}faces(){for(let e of this.scr.querySelectorAll(`[data-face]`)){let[t,n]=e.dataset.face.split(`:`),r=document.createElement(`canvas`);r.width=r.height=512,rx(r.getContext(`2d`),{...q.look,[t]:+n},`idle`),e.getContext(`2d`).drawImage(r,t===`mouth`?176:86,t===`mouth`?320:130,t===`mouth`?160:340,t===`mouth`?160:340,0,0,96,96)}}weapon(){let e=t7[this.cls],t=n7[e.skill],n=(e,t)=>`<div class="bar"><span>${X(e)}</span><i>${[1,2,3,4,5].map(e=>`<u class="${e<=t?`on`:``}"></u>`).join(``)}</i></div>`;return`${this.bar(X(`choose`),X(`chooseInfo`))}<div class="sheet wp"><div class="wrow">${Object.keys(t7).map(e=>{let t=r7.find(t=>t.c===e&&!t.r);return`<button class="${e===this.cls?`on`:``}" data-a="cls:${e}" aria-label="${Y(t7[e].name)}"><img src="${oC(this.v,t.m,t.s)}" alt=""></button>`}).join(``)}</div><h3 class="wn">${Y(e.name)}</h3><p>${Y(e.hint)}</p><div class="bars">${n(`power`,e.bars[0])}${n(`tempo`,e.bars[1])}${n(`reach`,e.bars[2])}${n(`guard`,e.bars[3])}</div><p class="sk">${rC(t.icon,`#ffd36b`,26)}<span><strong>${Y(t.name)}</strong> ${Y(t.desc)}</span></p>${q.frayMax?`<div class="step fr"><button data-a="fray:-1" aria-label="−">‹</button><span><strong>${X(`fray`)} ${q.fray}</strong><small>${X(`frayInfo`)}</small></span><button data-a="fray:1" aria-label="+">›</button></div>`:``}<button class="go" data-a="run">${X(`begin`)}</button></div>`}codex(){let e=this.ctab,t={threads:[q.seen.length,s7.length],knots:[q.knots.length,u7.length],weapons:[q.weapons.length,r7.length]},n=e===`threads`?s7.map(e=>q.seen.includes(e.id)?this.mini(e):`<div class="cx no">${rC(`lock`,`#6b659a`,22)}<p>${X(`undiscovered`)}</p></div>`).join(``):e===`knots`?u7.map(e=>`<div class="cx ${q.knots.includes(e.id)?`kn`:`no`}"><span class="pair">${e.need.map(e=>rC(e,q.seen.includes(e)?_5[c7[e].r]:`#544e80`,24)).join(``)}</span><p>${q.knots.includes(e.id)?`<strong>${Y(e.name)}</strong> ${Y(e.desc)}`:X(`undiscovered`)}</p></div>`).join(``):r7.map(e=>q.weapons.includes(e.id)||!e.r?`<div class="cx"><img src="${oC(this.v,e.m,e.s)}" alt=""><p><strong style="color:${_5[e.r]}">${Y(e.name)}</strong> ${e.perk?Y(e.perk):Y(t7[e.c].name)}</p></div>`:`<div class="cx no">${rC(`lock`,`#6b659a`,22)}<p>${X(`undiscovered`)}</p></div>`).join(``);return`${this.bar(X(`codex`))}<div class="sheet"><div class="tabs">${[`threads`,`knots`,`weapons`].map(n=>`<button class="${n===e?`on`:``}" data-a="ctab:${n}">${X(n)} <small>${Math.min(t[n][0],t[n][1])}/${t[n][1]}</small></button>`).join(``)}</div><div class="list grid">${n}</div></div>`}mini(e,t=0){return`<div class="cx"><span class="chip" style="--r:${_5[e.r]}">${rC(e.id,g5[e.el][0],24)}</span><p><strong>${Y(e.name)}${t>1?` ×${t}`:``}</strong> ${Y(e.desc)}</p></div>`}settings(){let e=(e,t,n)=>`<div class="opt"><h4>${X(e)}</h4><div class="seg">${t.map(([t,r])=>`<button class="${t===n?`on`:``}" data-a="opt:${e}:${t}">${r}</button>`).join(``)}</div></div>`,t=[[`1`,X(`on`)],[`0`,X(`off`)]];return`${this.bar(X(`settings`))}<div class="sheet"><div class="list">${e(`lang`,[[`en`,`English`],[`de`,`Deutsch`],[`tr`,`Türkçe`]],i5[a5])}<label class="opt"><h4>${X(`music`)}</h4><input type="range" name="music" min="0" max="1" step=".05" value="${q.music}"></label><label class="opt"><h4>${X(`sound`)}</h4><input type="range" name="sound" min="0" max="1" step=".05" value="${q.sound}"></label>${e(`quality`,[[`low`,X(`low`)],[`medium`,X(`medium`)],[`high`,X(`high`)]],this.v.quality)}${e(`shake`,t,q.shake?`1`:`0`)}${e(`numbers`,t,q.numbers?`1`:`0`)}${e(`autoaim`,t,q.autoaim?`1`:`0`)}<p class="help">${this.g?.input.touch?X(`helpT`):X(`helpK`)}</p>${this.from===`home`?`<button class="warn" data-a="wipe">${this.resetArm?X(`resetQ`):X(`reset`)}</button>`:``}</div></div>`}choose(e,t){this.offers=e,this.pickCb=t,this.guardT=performance.now()+350,this.show(`choose`)}chooseH(){let e=this.g.pl;return`<div class="ch"><h2>${X(`pick`)}</h2><div class="cards">${this.offers.map((t,n)=>{let r=u7.find(n=>n.need.includes(t.id)&&!e.k(n.id)&&n.need.every(n=>n===t.id||e.n(n)));return`<button class="card r${t.r}" style="--r:${_5[t.r]};--i:${n}" data-a="pick:${t.id}"><span class="chip">${rC(t.id,g5[t.el][0],40)}</span><span class="ct"><strong>${Y(t.name)}</strong><small>${Y(e7[t.r])}${e.n(t.id)?` · ${e.n(t.id)} → ${e.n(t.id)+1}`:``}</small><span>${Y(t.desc)}</span>${r?`<em>${X(`ties`)}: ${Y(r.name)}</em>`:``}</span></button>`}).join(``)}</div><div class="btns">${this.g.rerolls?`<button data-a="reroll">${X(`reroll`)} (${this.g.rerolls})</button>`:``}<button data-a="pick:">${X(`skip`)}</button></div></div>`}pauseH(){let e=this.g.pl,t=[...e.pow];return`<div class="ps"><header class="top"><div><h2>${X(`paused`)}</h2><p>${X(`f`+this.g.floor)}</p></div></header><div class="btns"><button class="go sm" data-a="resume">${X(`resume`)}</button><button data-a="go:settings">${X(`settings`)}</button><button class="warn" data-a="giveup">${X(`giveup`)}</button></div><div class="list grid"><div class="cx"><img src="${oC(this.v,e.w.m,e.w.s)}" alt=""><p><strong style="color:${_5[e.w.r]}">${Y(e.w.name)}</strong> ${e.w.perk?Y(e.w.perk):Y(t7[e.w.c].hint)}</p></div>${u7.filter(t=>e.k(t.id)).map(e=>`<div class="cx kn"><span class="pair">${e.need.map(e=>rC(e,_5[c7[e].r],22)).join(``)}</span><p><strong>${Y(e.name)}</strong> ${Y(e.desc)}</p></div>`).join(``)}${t.length?t.map(([e,t])=>this.mini(c7[e],t)).join(``):`<p>${X(`none`)}</p>`}</div></div>`}over(e,t){this.show(`over`);let n=this.g,r=Math.floor(n.elapsed/60),i=Math.floor(n.elapsed%60);this.scr.innerHTML=`<div class="ov ${e?`won`:``}"><h1>${X(e?`won`:`dead`)}</h1><p>${e?X(`wonI`,{n:q.frayMax}):X(`deadI`)}</p><dl><div><dt>${X(`floor`)}</dt><dd>${n.floor+1}</dd></div><div><dt>${X(`time`)}</dt><dd>${r}:${String(i).padStart(2,`0`)}</dd></div><div><dt>${X(`kills`)}</dt><dd>${n.kills}</dd></div><div><dt>${X(`rooms`)}</dt><dd>${n.cleared}</dd></div></dl><p class="gain">${rC(`silk`,`#d8c8ff`,30)}<strong>+${t}</strong> ${X(`gained`)}</p><div class="chips">${[...n.pl.pow.keys()].map(e=>`<span class="chip" style="--r:${_5[c7[e].r]}" title="${cC(Y(c7[e].name))}">${rC(e,g5[c7[e].el][0],20)}</span>`).join(``)}</div><div class="btns"><button class="go sm" data-a="again">${X(`again`)}</button><button data-a="tocamp">${X(`camp`)}</button></div></div>`}act(e,t){let n=this.g;if(e===`begin0`)this.camp.happy=1.2,this.show(`home`);else if(e===`go`)t===`weapon`&&(this.cls=q.wclass||`kt`,this.camp.arm(this.cls)),this.from=this.screen===`pause`?`pause`:`home`,this.show(t);else if(e===`back`)this.screen===`look`&&this.face(),this.show(this.from===`pause`&&n.state===`pause`?`pause`:`home`);else if(e===`tab`)this.tab=t,this.show(`look`);else if(e===`set`||e===`stepk`){let[n,r,i]=t.split(`:`),a=q.look;a[n]=e===`set`?+r:(a[n]+ +r+ +i)%+i,cx(),this.camp.hero.setLook(q.look);let o=sC(`.list`,this.scr).scrollTop;this.show(`look`),sC(`.list`,this.scr).scrollTop=o}else if(e===`random`)q.look=tx(q.look.name),cx(),this.camp.hero.setLook(q.look),this.camp.happy=.9,this.show(`look`);else if(e===`meta`){let e=o7.find(e=>e.id===t),n=q.meta[t]??0;if(n<e.max&&q.silk>=e.cost[n]){q.silk-=e.cost[n],q.meta[t]=n+1,cx(),J(`knot`,.8),this.camp.happy=.8;let r=sC(`.list`).scrollTop;this.show(`loom`),sC(`.list`).scrollTop=r}}else if(e===`artup`){let e=i7.find(e=>e.id===t),n=q.arts[t]??0,r=n?a7(n):e.cost;if(n<5&&q.silk>=r){q.silk-=r,q.arts[t]=n+1,n||(q.art=t),cx(),J(`knot`,.8),this.camp.happy=.8;let e=sC(`.list`).scrollTop;this.show(`arts`),sC(`.list`).scrollTop=e}}else if(e===`equip`){q.art=t,cx();let e=sC(`.list`).scrollTop;this.show(`arts`),sC(`.list`).scrollTop=e}else if(e===`cls`)this.cls=t,this.camp.arm(this.cls),J(`pick`,.5),this.show(`weapon`);else if(e===`fray`)q.fray=Math.max(0,Math.min(q.frayMax,q.fray+ +t)),cx(),this.show(`weapon`);else if(e===`run`||e===`again`){let t=e===`run`?this.cls:q.wclass;this.wipe(()=>{n.room&&n.leave(),this.camp.show(!1),this.camp.arm(null),this.start(t)})}else if(e===`tocamp`||e===`giveup`){if(e===`giveup`){n.state=`run`,this.show(``),n.finish(!1);return}this.wipe(()=>{n.leave(),this.camp.show(!0),this.from=`home`,this.show(`home`),r5(`camp`)})}else if(e===`pick`){if(performance.now()<this.guardT)return;let e=this.pickCb;this.pickCb=null,this.show(``),J(`pick`,.8),e?.(t||null)}else if(e===`reroll`){if(n.rerolls>0){n.rerolls--;let e=this.pickCb,t=[];for(let e=0;e<3;e++)t.push(n.rollPower(0,t.map(e=>e.id)));this.choose(t,e)}}else if(e===`pause`)this.pause();else if(e===`resume`)this.show(``),n.state=`run`,n.input.flush();else if(e===`ctab`)this.ctab=t,this.show(`codex`);else if(e===`opt`){let[e,r]=t.split(`:`);e===`lang`?(q.lang=r,o5(q.lang),n.state!==`menu`&&this.buildHud()):e===`quality`?(q.quality=r,this.onQuality?.()):q[e]=r===`1`,cx(),this.show(`settings`)}else e===`wipe`?this.resetArm?(this.resetArm=0,function(){let e={lang:q.lang,music:q.music,sound:q.sound,quality:q.quality};q={...sx(),...e},cx()}(),this.camp.hero.setLook(q.look),this.face(),this.show(`home`)):(this.resetArm=1,this.show(`settings`),setTimeout(()=>{this.resetArm=0},4e3)):e===`act`?n.input.pressed.add(t):e===`use`&&n.near&&n.use(n.near)}start(e){this.from=`home`,this.portrait||this.face(),this.show(``),this.g.startRun(e),this.buildHud(),this.show(``),this.g.after(2.6,()=>this.toast(this.g.input.touch?X(`helpT`):X(`helpK`),5200))}pause(){let e=this.g;e.state!==`run`||e.trans>0||(e.state=`pause`,e.input.drop(),this.from=`pause`,this.show(`pause`))}buildHud(){let e=this.g;if(!e?.pl||e.state===`menu`)return;let t=e.input.touch,n=e=>t?``:`<kbd>${e}</kbd>`,r=i7.find(e=>e.id===q.art),i=n7[t7[e.pl.w.c].skill];this.hudEl.className=t?`touch`:``,this.hudEl.innerHTML=`<div class="hp"><span class="pt"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29"/><circle class="xp" cx="32" cy="32" r="29" pathLength="100"/></svg><img src="${this.portrait}" alt=""><b id="lv"></b></span><div><div class="hb" id="hb"><i id="hf"></i><u id="hs"></u><span id="hn"></span></div><p class="cur"><span>${rC(`coin`,`#ffd36b`,17)}<b id="cn">0</b></span><span>${rC(`silk`,`#d8c8ff`,17)}<b id="sn">0</b></span></p></div></div><div class="tr"><button class="ib" data-a="pause" aria-label="${X(`paused`)}">${rC(`pause`,`currentColor`,18)}</button><canvas id="mp" width="260" height="260"></canvas></div><div id="bs" hidden></div><div id="pr" hidden></div><div class="ab"><button class="b2" id="bA" data-a="none" style="--c:${r.col}" aria-label="${Y(r.name)}">${rC(`a_`+r.id,r.col,30)}<s></s>${n(`Q`)}</button><button class="b2" id="bS" data-a="none" style="--c:#ffd36b" aria-label="${Y(i.name)}">${rC(i.icon,`#ffd36b`,32)}<s></s>${n(`E`)}</button><button class="b1" id="bD" data-a="none" aria-label="${X(`dodge`)}">${rC(`dodge`,`#f4ecff`,36)}<s></s><em id="dc"></em>${n(`␣`)}</button></div>`;for(let e of[`lv`,`hf`,`hs`,`hn`,`cn`,`sn`,`hb`,`bs`,`pr`,`bA`,`bS`,`bD`,`dc`,`mp`])this.el[e]=sC(`#`+e);this.last={};for(let[t,n]of[[`bA`,`art`],[`bS`,`skill`],[`bD`,`dodge`]])this.el[t].addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),e.input.pressed.add(n)});this.map(),this.bosses&&this.boss(this.bosses),e.near&&this.prompt(e.near)}set(e,t,n){let r=e+t;this.last[r]!==n&&this.el[e]&&(this.last[r]=n,t===`t`?this.el[e].textContent=n:t===`cls`?this.el[e].className=n:this.el[e].style.setProperty(t,n))}hud(){let e=this.g,t=e.pl,n=t.st;if(!this.el.hf)return;let r=t.barrier+(t.w.c===`ss`?t.guard:0);this.set(`hf`,`--v`,(t.hp/n.hp).toFixed(3)),this.set(`hs`,`--v`,Math.min(1,r/n.hp).toFixed(3)),this.set(`hn`,`t`,`${Math.ceil(t.hp)} / ${n.hp}`),this.set(`hb`,`cls`,`hb`+(t.hp/n.hp<.3?` low`:``)),this.set(`cn`,`t`,String(e.coins)),this.set(`sn`,`t`,String(Math.round(e.silkRun))),this.set(`lv`,`t`,String(e.lvl)),this.hudEl.style.setProperty(`--xp`,String(Math.round(e.xp/e.need()*100)));let i=(e,t,n)=>{this.set(e,`--cd`,t>0?(t/n).toFixed(2):`0`),this.el[e].classList.toggle(`rdy`,t<=0)};i(`bA`,t.artCd,i7.find(e=>e.id===q.art).cd*n.cdr),i(`bS`,t.skillCd,t.cls.cd*n.cdr),i(`bD`,t.charges>0?0:t.dodgeCd,n.dodgeCd),this.set(`dc`,`t`,n.dodges>1?String(t.charges):``),this.bosses&&this.bosses.forEach((e,t)=>{let n=document.getElementById(`bb`+t);n&&(n.style.setProperty(`--v`,Math.max(0,e.hp/e.max).toFixed(3)),n.classList.toggle(`grd`,e.shield>1e6&&!e.dead))}),e.input.take(`pause`)&&this.pause()}skillIcon=``;refreshSkill(){let e=n7[t7[this.g.pl.w.c].skill];this.skillIcon!==e.icon&&(this.skillIcon=e.icon,this.buildHud())}map(){let e=this.el.mp,t=this.g;if(!e||!t.node)return;this.refreshSkill();let n=e.getContext(`2d`);n.clearRect(0,0,260,260);let r=t.rooms,i=t.node,a=(e,t)=>[130+(e-i.x)*44,130+(t-i.y)*44];n.lineCap=`round`;for(let e of r)if(e.seen)for(let t of Object.values(e.doors)){let i=r[t];if(i.id<e.id||!i.seen)continue;let[o,s]=a(e.x,e.y),[c,l]=a(i.x,i.y);n.strokeStyle=e.visited&&i.visited?`#ff4d5e`:`rgba(255,255,255,.35)`,n.lineWidth=5,n.setLineDash([7,7]),n.beginPath(),n.moveTo(o,s),n.lineTo(c,l),n.stroke()}n.setLineDash([]);let o={boss:`#ff4d5e`,elite:`#ff9a4a`,treasure:`#ffd36b`,shop:`#5fd6c2`,altar:`#d05aff`,start:`#a49ede`,fight:`#a49ede`};for(let e of r)if(e.seen){let[t,r]=a(e.x,e.y),s=e===i;n.fillStyle=e.visited?o[e.type]:`#37325f`,n.strokeStyle=s?`#fff6e0`:e.visited?`#1b1838`:o[e.type],n.lineWidth=s?6:4,n.beginPath(),n.roundRect(t-13,r-13,26,26,8),n.fill(),n.stroke(),e.type!==`fight`&&e.type!==`start`&&!s&&(n.fillStyle=e.visited?`#1b1838`:o[e.type],n.beginPath(),e.type===`boss`?n.arc(t,r-1,6,0,7):e.type===`treasure`?(n.moveTo(t,r-7),n.lineTo(t+7,r),n.lineTo(t,r+7),n.lineTo(t-7,r)):e.type===`shop`?n.rect(t-5,r-5,10,10):e.type===`altar`?(n.moveTo(t,r-7),n.lineTo(t+7,r+6),n.lineTo(t-7,r+6)):(n.moveTo(t-7,r+5),n.lineTo(t-7,r-6),n.lineTo(t,r),n.lineTo(t+7,r-6),n.lineTo(t+7,r+5)),n.fill())}}boss(e){this.bosses=e;let t=this.el.bs;t&&(t.hidden=!e,e&&(t.innerHTML=e.map((e,t)=>`<div class="bb" id="bb${t}">${t?``:`<span>${e.name}</span>`}<i></i></div>`).join(``)))}prompt(e){let t=this.el.pr;if(!t||(t.hidden=!e,!e))return;let n=this.g,r=n.input.touch?``:`<kbd>F</kbd>`,i=``,a=``,o=X(`take`),s=``,c=`#fff3d6`;if(e.k===`power`){let t=c7[e.id];i=Y(t.name),a=Y(t.desc),s=`<span class="chip" style="--r:${_5[t.r]}">${rC(t.id,g5[t.el][0],30)}</span>`,c=_5[t.r];let r=u7.find(e=>e.need.includes(t.id)&&!n.pl.k(e.id)&&e.need.every(e=>e===t.id||n.pl.n(e)));r&&(a+=` <em>${X(`ties`)}: ${Y(r.name)}</em>`)}else if(e.k===`weapon`){let t=r7.find(t=>t.id===e.id),r=n.pl.w,l=(e,t)=>t7[e.c].dmg*[1,1.28,1.6,1.95][e.r]*(1+t*.42),u=Math.round(l(t,e.tier??n.floor)),d=Math.round(l(r,n.pl.tier)*n.pl.whet);i=Y(t.name),c=_5[t.r],s=`<img src="${oC(this.v,t.m,t.s)}" alt="">`,a=`<b class="${t.c===r.c?u>=d?`up`:`dn`:``}">${X(`power`)} ${u}</b> · ${Y(t7[t.c].name)} · ${Y(e7[t.r])}${t.perk?`<br>${Y(t.perk)}`:``}<br><small>${X(`current`)}: ${Y(r.name)} (${d})</small>`,o=X(`swap`)}else e.k===`chest`?o=X(`open`):e.k===`heal`?(i=X(`heal`),a=X(`healD`)):e.k===`whet`?(i=X(`whet`),a=X(`whetD`)):e.k===`altar`?(i=X(`altarT`),a=X(`altarD`),o=X(`pray`),c=`#ff7a94`):e.k===`portal`&&(o=X(`next`));e.price&&(o=`${X(`buy`)} ${rC(`coin`,`#ffd36b`,18)}${e.price}`),t.className=i?``:`bare`,t.innerHTML=`${s}<div>${i?`<strong style="color:${c}">${i}</strong>`:``}${a?`<p>${a}</p>`:``}</div><button class="${e.price&&n.coins<e.price?`poor`:``}" data-a="use">${o}${r}</button>`}ban(e,t,n){let r=sC(`#ban`);r.className=``,r.offsetWidth,r.innerHTML=e,r.className=`on `+t,clearTimeout(this.bt),this.bt=setTimeout(()=>{r.className=``},n)}banner(e,t){this.ban(`<small>${t}</small><h1>${e}</h1>`,`floor`,2800)}intro(e,t,n){this.ban(`<h1>${e}</h1><small>${t}</small>`,n?`boss`:`mini`,n?2600:1900)}sub(e){this.ban(`<small>${e}</small>`,`subt`,1900)}knot(e){this.ban(`<small>${X(`knot`)}</small><h1>${Y(e.name)}</h1><p>${Y(e.desc)}</p>`,`knot`,3400)}toast(e,t=1800){let n=sC(`#toast`);n.textContent=e,n.className=`on`,clearTimeout(this.tt),this.tt=setTimeout(()=>{n.className=``},t)}float(e,t,n,r,i,a){(q.numbers||!/^\d/.test(r))&&(this.fl.length>60&&this.fl.shift(),this.fl.push({x:e,y:t,z:n,s:r,c:i,size:a,t:0,vx:(Math.random()-.5)*.8}))}wipe(e){(!this.wipeQ||this.wipeQ.done)&&(this.wipeQ={t:0,f:e,done:!1})}frame(e){let t=this.cx;t.clearRect(0,0,innerWidth,innerHeight);let n=this.g;if(n&&n.state!==`menu`){t.textAlign=`center`,t.lineJoin=`round`;for(let r of this.fl){r.t+=n.state===`pause`?0:e;let i=r.t/.75,a=r.t<.1?.5+r.t*8:r.t<.18?1.3-(r.t-.1)*3.7:1,[o,s]=n.project(r.x+r.vx*r.t,r.y+1.1*(1-(1-Math.min(1,i))**2),r.z),c=r.size*a*(innerWidth<700?.95:1.15);t.globalAlpha=Math.min(1,(1-i)*3),t.font=`800 ${c}px "Alegreya Sans",sans-serif`,t.strokeStyle=`#170f2e`,t.lineWidth=Math.max(3,c*.24),t.strokeText(r.s,o,s),t.fillStyle=r.c,t.fillText(r.s,o,s)}if(t.globalAlpha=1,this.fl=this.fl.filter(e=>e.t<.75),n.state===`run`){for(let e of n.picks)if(e.price){let[r,i]=n.project(e.x,.1,e.z+.75),a=String(e.price),o=n.coins>=e.price;t.font=`800 17px "Alegreya Sans",sans-serif`;let s=t.measureText(a).width+34;t.fillStyle=`#17122fdd`,t.beginPath(),t.roundRect(r-s/2,i-12,s,24,12),t.fill(),t.fillStyle=`#ffd36b`,t.beginPath(),t.arc(r-s/2+13,i,6.5,0,7),t.fill(),t.fillStyle=o?`#fff3d6`:`#ff8a97`,t.fillText(a,r+9,i+6)}}if(n.state!==`over`){for(let e of n.foes)if(!e.dead&&!e.hidden&&(!e.boss||e.id===`hand`)&&(e.hurtT>0||e.elite)&&e.hp<e.max){let[r,i]=n.project(e.x,e.y+e.h*e.scale*1.05+.25,e.z),a=e.elite?52:34;t.fillStyle=`#170f2e`,t.beginPath(),t.roundRect(r-a/2-2,i-4,a+4,8,4),t.fill(),t.fillStyle=e.elite?`#ffb040`:`#ff5a6e`,t.beginPath(),t.roundRect(r-a/2,i-2,Math.max(0,a*e.hp/e.max),4,2),t.fill()}}}else this.fl=[];let r=this.wipeQ,i=this.v.grade.uIris.value;if(r){r.t+=e;let t=Math.hypot(this.v.grade.uAsp.value,1),a=[innerWidth/2,innerHeight/2];if(n?.pl&&n.state!==`menu`&&n.room&&(a=n.project(n.pl.x,.8,n.pl.z)),i.x=a[0]/innerWidth,i.y=1-a[1]/innerHeight,r.done){let e=Math.min(1,r.t/.39);i.z=t*e*e,e>=1&&(i.z=9,this.wipeQ=null)}else{let e=Math.min(1,r.t/.3);i.z=t*(1-e)**2,e>=1&&(r.done=!0,r.t=0,r.f())}}}},uC=new nm({depthWrite:!1,depthTest:!1,uniforms:{uTime:G.uTime,uA:{value:1},uM:{value:new B(0,.3,.34)}},vertexShader:`varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`precision highp float;varying vec2 u;uniform float uTime,uA;uniform vec3 uM;${ib}
void main(){vec2 p=u*vec2(uA,1.);float y=u.y*.5+.5;vec3 c=mix(vec3(.085,.045,.19),vec3(.012,.012,.055),smoothstep(0.,.95,y));c+=vec3(.16,.05,.16)*pow(max(0.,1.-y*1.6),2.);
 vec2 g=p*17.;vec2 id=floor(g),f=fract(g)-.5;float h=h21(id);vec2 o=vec2(fract(h*37.),fract(h*91.))-.5;float s=step(.76,h)*smoothstep(.055*(.4+h),0.,length(f-o*.7))*(.5+.5*sin(uTime*(1.+h*3.)+h*50.));c+=s*vec3(1.4,1.3,1.6);
 float neb=fbm(p*1.6+vec2(uTime*.01,3.));c+=vec3(.12,.04,.2)*smoothstep(.45,.75,neb)*.8;
 vec2 q=p-uM.xy;float R=uM.z,d=length(q);float bite=fbm(q/max(d,.001)*1.7+vec2(5.,uTime*.03))*.16+max(0.,q.x*.55-q.y*.35)*.85;float rr=R*(1.-max(0.,bite-.10));float disc=smoothstep(rr+.004,rr-.004,d);
 float crat=fbm(q*5.+2.);vec3 mc=mix(vec3(.80,.72,1.),vec3(1.25,1.16,1.02),smoothstep(.40,.44,crat));mc=mix(mc,vec3(.64,.56,.92),smoothstep(.60,.63,crat)*.8);mc*=mix(.62,1.12,smoothstep(-.6,.5,dot(q/R,normalize(vec2(-.6,.5)))));c=mix(c,mc,disc);
 c+=vec3(.55,.42,.75)*pow(max(0.,1.-max(0.,d-rr)/(R*1.5)),5.)*(1.-disc)*.75;
 float th=0.;for(int i=0;i<11;i++){float k=float(i),a=-.35+k*.105-.45;vec2 s0=vec2(cos(a),sin(a))*R*.82;vec2 v=q-s0;float t=dot(v,normalize(vec2(.86,-.5)));float n=dot(v,normalize(vec2(.5,.86)));float w=sin(t*(6.+k)+uTime*(.5+k*.07)+k*1.7)*.035*smoothstep(0.,.5,t)*(1.+k*.12)+t*t*(k-5.)*.055;th+=smoothstep(.0042,.0012,abs(n-w))*smoothstep(0.,.03,t)*smoothstep(1.5+.2*sin(k*3.),.35,t);}
 c=mix(c,vec3(1.3,1.12,1.25),min(th,1.)*.85);float rt=q.y+q.x*.45+.02+sin(q.x*7.+uTime*.6)*.03;c=mix(c,vec3(1.5,.13,.24),smoothstep(.006,.002,abs(rt))*smoothstep(-R*2.4,-R*.2,q.x)*step(-1.,disc));gl_FragColor=vec4(c,1.);}`}),dC=class{v;fx;root=new co;hero;sky;t=0;mode=`home`;yaw=0;cur={x:0,y:1.1,z:0,d:9,yaw:0,sx:0,sy:0};cls=null;held=[];win=0;happy=0;on=!1;constructor(e,t,n){this.v=e,this.fx=t,this.hero=new ax(n),this.root.add(this.hero.group),this.hero.group.position.y=.13,this.sky=new cd(new fp(2,2),uC),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.root.add(this.sky);let r=(e,t,n,r=0,i=1)=>{let a=ub(new cd(m6(e),sb),eb({env:1}));a.position.set(t,0,n),a.rotation.y=r,a.scale.setScalar(i),this.root.add(a)};r(`camp`,0,0),r(`p_loom`,-2.5,-1.5,.7,1.05),r(`p_lamp`,2.45,-1.3,-.4,1.1),r(`p_spool`,2.6,.9,.6,.8),r(`p_books`,-2.7,.9,.5,.9),r(`p_vase`,1.2,-2.5,0,.9),r(`p_crystal`,-1.2,-2.8,0,.8)}show(e){e!==this.on&&(this.on=e,e?this.v.scene.add(this.root):this.root.removeFromParent(),e&&(G.uSun.value.set(-.5,.72,.5).normalize(),G.uSunCol.value.setRGB(1.05,.98,1.12),G.uShade.value.setRGB(.42,.36,.76),G.uAmb.value.setRGB(.08,.06,.15),G.uFog.value.setRGB(.02,.015,.07),G.uCookie.value=0,G.uDark.value=0,G.uHalf.value.set(60,60),G.uRimCol.value.setRGB(1.1,1,1.5),this.v.grade.uVigCol.value.setRGB(.01,.005,.05),this.v.grade.uSat.value=1.12,this.v.grade.uHurt.value=0,this.v.grade.uMono.value=0,this.v.focus.set(0,0,0)))}arm(e){this.cls=e;for(let e of this.held)e.removeFromParent();if(this.held=[],!e)return;let t=r7.find(t=>t.c===e&&t.r===0),n=(e,t)=>{let n=ub(new cd(m6(e),sb),this.hero.fx);return t.add(n),this.held.push(n),n};n(t.m,e===`bw`?this.hero.handL:this.hero.handR),t.s&&n(t.s,this.hero.handL).position.set(0,.02,.07),this.fx.burst(0,.2,`#c8b8ff`,1.2,`#fff4d0`)}update(e){this.t+=e;let t=innerWidth<innerHeight*.85,n=this.v.cam,r=this.mode;this.happy-=e,this.win+=(+(this.happy>0)-this.win)*Math.min(1,e*9);let i=r===`home`?{y:t?1.35:1.15,d:t?12.6:9.6,sx:t?0:.3,sy:t?-.1:0}:r===`face`?{y:1.32,d:4,sx:t?0:-.36,sy:t?.42:0}:r===`panel`?{y:1.2,d:t?13:10,sx:t?0:-.5,sy:t?.6:0}:{y:1,d:t?7.6:6.6,sx:t?0:-.36,sy:t?.4:0},a=1-Math.exp(-e*5),o=this.cur;o.y+=(i.y-o.y)*a,o.d+=(i.d-o.d)*a,o.sx+=(i.sx-o.sx)*a,o.sy+=(i.sy-o.sy)*a,o.yaw+=(this.yaw-o.yaw)*a;let s=o.d;n.position.set(0,o.y+Math.sin(.13)*s,Math.cos(.13)*s),n.lookAt(0,o.y,0);let c=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.translateX(-o.sx*c*s*n.aspect*1),n.translateY(-o.sy*c*s),n.updateMatrixWorld(),this.hero.group.rotation.y=o.yaw+(r===`home`?t?-.18:-.35:-.1),s9.showcase(this.hero,this.t,this.cls,e,this.win),uC.uniforms.uA.value=n.aspect;let l=uC.uniforms.uM.value;t?l.set(-.02,r===`home`?.36:.56,r===`home`?.285:.24):l.set(r===`home`?.3*n.aspect:-.5*n.aspect,.16,.62),Math.random()<e*8&&this.fx.p({x:(Math.random()-.5)*8,y:Math.random()*4,z:(Math.random()-.5)*5,vx:.25,vy:.12,shape:Math.random()<.5?K.spark:K.glow,s0:.16,s1:0,life:2.5,drag:0,al:.8},`#ffe9c0`);for(let e=0;e<8;e++)G.uPL.value[e].set(0,-99,0,.1);G.uPL.value[0].set(2.45,1.7,-1.3,4),G.uPC.value[0].setRGB(1.1,.7,.3),G.uPL.value[1].set(-1.2,.8,-2.6,3),G.uPC.value[1].setRGB(.4,.3,1)}},fC=document.getElementById(`game`),pC=document.getElementById(`load`),mC=pC.querySelector(`i`);(async function(){if(function(){try{let e=JSON.parse(localStorage.getItem(ox)??`null`);e&&e.v===1&&(q={...sx(),...e,look:{...ex,...e.look}})}catch{}return q}(),!q.lang){let e=navigator.language.slice(0,2);q.lang=i5.includes(e)?e:`en`}o5(q.lang),pC.querySelector(`span`).textContent=X(`loading`);let e=[`hero`,`weapons`,`monsters`,`bosses`,`world`],t=0,n=()=>mC.style.setProperty(`--p`,String(++t/(e.length+1)));await Promise.all([...e.map(e=>p6(`./assets/${e}.bin`).then(n)),document.fonts.load(`700 40px "Grenze Gotisch"`),document.fonts.load(`800 20px "Alegreya Sans"`)]);let r=new pb(fC),i=new hb(fC),a=new _S(r,i),o=new Map;await Promise.all(s7.map(e=>new Promise(t=>{let n=document.createElement(`canvas`);n.width=n.height=160;let r=n.getContext(`2d`);r.fillStyle=`#17122f`,r.strokeStyle=_5[e.r],r.lineWidth=11,r.beginPath(),r.roundRect(9,9,142,142,34),r.fill(),r.stroke(),o.set(e.id,n);let i=new Image;i.onload=()=>{r.drawImage(i,36,36,88,88),t()},i.onerror=()=>t(),i.src=`data:image/svg+xml,`+encodeURIComponent(rC(e.id).replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" fill="${g5[e.el][0]}" `).replace(/class="b"/g,`fill="#ffffff" opacity=".8"`).replace(/currentColor/g,g5[e.el][0]))}))),a.icons=e=>o.get(e);let s=new dC(r,a.fx,q.look),c=new lC(r,s);a.ui=c,c.bind(a);let l=()=>{let e=q.quality===`auto`?i.touch?`medium`:`high`:q.quality;r.scale=1,a.dens=a.fx.density=e===`high`?1:e===`medium`?.7:.4,r.setQuality(e)};c.onQuality=l,l(),s.show(!0),s.update(.016),r.render(),c.face(),c.show(`title`),n(),pC.classList.add(`off`),setTimeout(()=>pC.remove(),700),addEventListener(`resize`,()=>r.resize());let u=()=>{t5().then(()=>r5(a.state===`menu`?`camp`:[`moss`,`forge`,`palace`][a.floor]))};addEventListener(`pointerdown`,u,{once:!0}),addEventListener(`keydown`,e=>{u(),c.screen===`title`&&e.key!==`Tab`&&c.show(`home`)},{once:!0}),addEventListener(`blur`,()=>{window.noblur||c.pause()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&c.pause()});let d=-1,f=0;fC.addEventListener(`pointerdown`,e=>{a.state===`menu`&&(d=e.pointerId,f=e.clientX)}),addEventListener(`pointermove`,e=>{e.pointerId===d&&(s.yaw+=(e.clientX-f)*.011,f=e.clientX)}),addEventListener(`pointerup`,()=>{d=-1});let p=performance.now(),m=0,h=0,g=e=>{G.uTime.value+=e,a.state===`menu`?(i.move(),i.flush(),s.update(e),a.fx.update(e)):a.update(e),c.frame(e)},_=e=>{requestAnimationFrame(_);let t=(e-p)/1e3;p=e,window.hold||(g(Math.min(t,.05)),r.render(),t<.3&&(m+=t,++h>=90&&(m/h*1e3>24&&r.scale>.6&&document.visibilityState===`visible`&&(r.scale=Math.max(.6,r.scale*.86),r.resize()),m=h=0)))};requestAnimationFrame(_),Object.assign(window,{ready:!0,mf:{g:a,ui:c,v:r,camp:s,save:q,store:cx,frame:g,input:i,weapon:e=>r7.find(t=>t.id===e)}}),`serviceWorker`in navigator&&location.protocol===`https:`&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{})})().catch(e=>{console.error(e),pC.querySelector(`span`).textContent=`Moonfray could not start: `+(e?.message??e)});
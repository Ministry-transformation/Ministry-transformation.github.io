/*! The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */

(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jl=0,Ro=1,ec=2;var Io=1,Xr=2,en=3,fn=0,At=1,Ht=2,yn=0,Wn=1,Po=2,Lo=3,Do=4,tc=5,Cn=100,nc=101,ic=102,sc=103,rc=104,ac=200,oc=201,lc=202,cc=203,mr=204,gr=205,hc=206,uc=207,dc=208,fc=209,pc=210,mc=211,gc=212,yc=213,_c=214,qr=0,Yr=1,Zr=2,Xn=3,Kr=4,Jr=5,$r=6,Qr=7,Uo=0,vc=1,xc=2,_n=0,bc=1,Mc=2,Sc=3,wc=4,Tc=5,Ac=6,Ec=7;var Fo=300,jn=301,ei=302,Di=303,jr=304,Ps=306,wi=1e3,En=1001,yr=1002,It=1003,Cc=1004;var Ls=1005;var Ft=1006,ea=1007;var Dn=1008;var tn=1009,ko=1010,No=1011,Ui=1012,ta=1013,Un=1014,nn=1015,Fn=1016,na=1017,ia=1018,ti=1020,Oo=35902,Bo=1021,zo=1022,Pt=1023,Vo=1024,Go=1025,Hn=1026,qn=1027,Ho=1028,sa=1029,Wo=1030,ra=1031;var aa=1033,Ds=33776,Us=33777,Fs=33778,ks=33779,oa=35840,la=35841,ca=35842,ha=35843,ua=36196,da=37492,fa=37496,pa=37808,ma=37809,ga=37810,ya=37811,_a=37812,va=37813,xa=37814,ba=37815,Ma=37816,Sa=37817,wa=37818,Ta=37819,Aa=37820,Ea=37821,Ns=36492,Ca=36494,Ra=36495,Xo=36283,Ia=36284,Pa=36285,La=36286;var ji=2300,_r=2301,pr=2302,yo=2400,_o=2401,vo=2402;var Rc=3200,Ic=3201;var qo=0,Pc=1,vn="",bt="srgb",Yn="srgb-linear",es="linear",je="srgb";var Gn=7680;var xo=519,Lc=512,Dc=513,Uc=514,Yo=515,Fc=516,kc=517,Nc=518,Oc=519,bo=35044;var Zo="300 es",jt=2e3,ts=2001,pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,vr=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e){return(i%e+e)%e}function Xa(i,e,t){return(1-t)*i+t*e}function qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class i{constructor(e,t,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],b=s[4],_=s[7],P=s[2],R=s[5],E=s[8];return r[0]=a*v+o*y+l*P,r[3]=a*m+o*b+l*R,r[6]=a*p+o*_+l*E,r[1]=h*v+c*y+u*P,r[4]=h*m+c*b+u*R,r[7]=h*p+c*_+u*E,r[2]=d*v+f*y+g*P,r[5]=d*m+f*b+g*R,r[8]=d*p+f*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*h-c*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(c*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-h*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new Be;function Ko(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ti(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bc(){let i=Ti("canvas");return i.style.display="block",i}var Il={};function ni(i){i in Il||(Il[i]=!0,console.warn(i))}function zc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Vc(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gc(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Pl=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ou(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=dn(s.r),s.g=dn(s.g),s.b=dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?es:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:es,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var Ze=ou();function dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ci,xr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ci===void 0&&(ci=Ti("canvas")),ci.width=e.width,ci.height=e.height;let n=ci.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ci}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ti("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=dn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(dn(t[n]/255)*255):t[n]=dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lu=0,ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ya(s[a].image)):r.push(Ya(s[a]))}else r=Ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cu=0,Mt=class i extends pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=Ft,a=Dn,o=Pt,l=tn,h=i.DEFAULT_ANISOTROPY,c=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Fi(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mt.DEFAULT_IMAGE=null;Mt.DEFAULT_MAPPING=Fo;Mt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,_=(f+1)/2,P=(p+1)/2,R=(c+d)/4,E=(u+v)/4,I=(g+m)/4;return b>_&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=E/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=E/r,s=I/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},br=class extends pn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ns(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends br{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends Mt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mr=class extends Mt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||h!==f||c!==g){let m=1-o,p=l*d+h*f+c*g+u*v,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let P=Math.sqrt(b),R=Math.atan2(P,p*y);m=Math.sin(m*R)/P,o=Math.sin(o*R)/P}let _=o*y;if(l=l*m+d*_,h=h*m+f*_,c=c*m+g*_,u=u*m+v*_,m===1-o){let P=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=P,h*=P,c*=P,u*=P}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+c*u+l*f-h*d,e[t+1]=l*g+c*d+h*u-o*f,e[t+2]=h*g+c*f+o*d-l*u,e[t+3]=c*g-o*u-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),c=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new k,Dl=new Jt,Rn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(r,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Zs.subVectors(this.max,Yi),hi.subVectors(e.a,Yi),ui.subVectors(e.b,Yi),di.subVectors(e.c,Yi),xn.subVectors(ui,hi),bn.subVectors(di,ui),On.subVectors(hi,di);let t=[0,-xn.z,xn.y,0,-bn.z,bn.y,0,-On.z,On.y,xn.z,0,-xn.x,bn.z,0,-bn.x,On.z,0,-On.x,-xn.y,xn.x,0,-bn.y,bn.x,0,-On.y,On.x,0];return!Ka(t,hi,ui,di,Zs)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,hi,ui,di,Zs))?!1:(Ks.crossVectors(xn,bn),t=[Ks.x,Ks.y,Ks.z],Ka(t,hi,ui,di,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},an=[new k,new k,new k,new k,new k,new k,new k,new k],Yt=new k,Ys=new Rn,hi=new k,ui=new k,di=new k,xn=new k,bn=new k,On=new k,Yi=new k,Zs=new k,Ks=new k,Bn=new k;function Ka(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bn.fromArray(i,r);let o=s.x*Math.abs(Bn.x)+s.y*Math.abs(Bn.y)+s.z*Math.abs(Bn.z),l=e.dot(Bn),h=t.dot(Bn),c=n.dot(Bn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var hu=new Rn,Zi=new k,Ja=new k,Ai=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);let t=Zi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(Ja)),this.expandByPoint(Zi.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},on=new k,$a=new k,Js=new k,Mn=new k,Qa=new k,$s=new k,ja=new k,Sr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$a.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),Mn.copy(this.origin).sub($a);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Js),o=Mn.dot(this.direction),l=-Mn.dot(Js),h=Mn.lengthSq(),c=Math.abs(1-a*a),u,d,f,g;if(c>0)if(u=a*l-o,d=a*o-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($a).addScaledVector(Js,d),f}intersectSphere(e,t){on.subVectors(e.center,this.origin);let n=on.dot(this.direction),s=on.dot(on)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,n,s,r){Qa.subVectors(t,e),$s.subVectors(n,e),ja.crossVectors(Qa,$s);let a=this.direction.dot(ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,e);let l=o*this.direction.dot($s.crossVectors(Mn,$s));if(l<0)return null;let h=o*this.direction.dot(Qa.cross(Mn));if(h<0||l+h>a)return null;let c=-o*Mn.dot(ja);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,s,r,a,o,l,h,c,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,c,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,l,h,c,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fi.setFromMatrixColumn(e,0).length(),r=1/fi.setFromMatrixColumn(e,1).length(),a=1/fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*c,f=a*u,g=o*c,v=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=f+g*h,t[5]=d-v*h,t[9]=-o*l,t[2]=v-d*h,t[6]=g+f*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*c,f=l*u,g=h*c,v=h*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*c,f=l*u,g=h*c,v=h*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*c,t[9]=v-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*c,f=a*u,g=o*c,v=o*u;t[0]=l*c,t[4]=g*h-f,t[8]=d*h+v,t[1]=l*u,t[5]=v*h+d,t[9]=f*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*h,g=o*l,v=o*h;t[0]=l*c,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*h,g=o*l,v=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+v,t[5]=a*c,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*c,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uu,e,du)}lookAt(e,t,n){let s=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),Sn.crossVectors(n,Dt),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),Sn.crossVectors(n,Dt)),Sn.normalize(),Qs.crossVectors(Dt,Sn),s[0]=Sn.x,s[4]=Qs.x,s[8]=Dt.x,s[1]=Sn.y,s[5]=Qs.y,s[9]=Dt.y,s[2]=Sn.z,s[6]=Qs.z,s[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],b=n[7],_=n[11],P=n[15],R=s[0],E=s[4],I=s[8],w=s[12],M=s[1],T=s[5],U=s[9],D=s[13],G=s[2],X=s[6],L=s[10],F=s[14],N=s[3],ae=s[7],ue=s[11],de=s[15];return r[0]=a*R+o*M+l*G+h*N,r[4]=a*E+o*T+l*X+h*ae,r[8]=a*I+o*U+l*L+h*ue,r[12]=a*w+o*D+l*F+h*de,r[1]=c*R+u*M+d*G+f*N,r[5]=c*E+u*T+d*X+f*ae,r[9]=c*I+u*U+d*L+f*ue,r[13]=c*w+u*D+d*F+f*de,r[2]=g*R+v*M+m*G+p*N,r[6]=g*E+v*T+m*X+p*ae,r[10]=g*I+v*U+m*L+p*ue,r[14]=g*w+v*D+m*F+p*de,r[3]=y*R+b*M+_*G+P*N,r[7]=y*E+b*T+_*X+P*ae,r[11]=y*I+b*U+_*L+P*ue,r[15]=y*w+b*D+_*F+P*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*h*u-r*o*d+n*h*d+s*o*f-n*l*f)+v*(+t*l*f-t*h*d+r*a*d-s*a*f+s*h*c-r*l*c)+m*(+t*h*u-t*o*f-r*a*u+n*a*f+r*o*c-n*h*c)+p*(-s*o*c-t*l*u+t*o*d+s*a*u-n*a*d+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*h-v*d*h+v*l*f-o*m*f-u*l*p+o*d*p,b=g*d*h-c*m*h-g*l*f+a*m*f+c*l*p-a*d*p,_=c*v*h-g*u*h+g*o*f-a*v*f-c*o*p+a*u*p,P=g*u*l-c*v*l-g*o*d+a*v*d+c*o*m-a*u*m,R=t*y+n*b+s*_+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return e[0]=y*E,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*E,e[2]=(o*m*r-v*l*r+v*s*h-n*m*h-o*s*p+n*l*p)*E,e[3]=(u*l*r-o*d*r-u*s*h+n*d*h+o*s*f-n*l*f)*E,e[4]=b*E,e[5]=(c*m*r-g*d*r+g*s*f-t*m*f-c*s*p+t*d*p)*E,e[6]=(g*l*r-a*m*r-g*s*h+t*m*h+a*s*p-t*l*p)*E,e[7]=(a*d*r-c*l*r+c*s*h-t*d*h-a*s*f+t*l*f)*E,e[8]=_*E,e[9]=(g*u*r-c*v*r-g*n*f+t*v*f+c*n*p-t*u*p)*E,e[10]=(a*v*r-g*o*r+g*n*h-t*v*h-a*n*p+t*o*p)*E,e[11]=(c*o*r-a*u*r-c*n*h+t*u*h+a*n*f-t*o*f)*E,e[12]=P*E,e[13]=(c*v*s-g*u*s+g*n*d-t*v*d-c*n*m+t*u*m)*E,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*E,e[15]=(a*u*s-c*o*s+c*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,g=r*u,v=a*c,m=a*u,p=o*u,y=l*h,b=l*c,_=l*u,P=n.x,R=n.y,E=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+_)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(d+p))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(g+b)*E,s[9]=(m-y)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fi.set(s[0],s[1],s[2]).length(),a=fi.set(s[4],s[5],s[6]).length(),o=fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zt.copy(this);let h=1/r,c=1/a,u=1/o;return Zt.elements[0]*=h,Zt.elements[1]*=h,Zt.elements[2]*=h,Zt.elements[4]*=c,Zt.elements[5]*=c,Zt.elements[6]*=c,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,t.setFromRotationMatrix(Zt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=jt){let l=this.elements,h=2*r/(t-e),c=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===jt)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ts)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jt){let l=this.elements,h=1/(t-e),c=1/(n-s),u=1/(a-r),d=(t+e)*h,f=(n+s)*c,g,v;if(o===jt)g=(a+r)*u,v=-2*u;else if(o===ts)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fi=new k,Zt=new rt,uu=new k(0,0,0),du=new k(1,1,1),Sn=new k,Qs=new k,Dt=new k,Ul=new rt,Fl=new Jt,$t=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fu=0,kl=new k,pi=new Jt,ln=new rt,js=new k,Ki=new k,pu=new k,mu=new Jt,Nl=new k(1,0,0),Ol=new k(0,1,0),Bl=new k(0,0,1),zl={type:"added"},gu={type:"removed"},mi={type:"childadded",child:null},eo={type:"childremoved",child:null},St=class i extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new $t,n=new Jt,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Be}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.multiply(pi),this}rotateOnWorldAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.premultiply(pi),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Ol,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Ol,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?js.copy(e):js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Ki,js,this.up):ln.lookAt(js,Ki,this.up),this.quaternion.setFromRotationMatrix(ln),s&&(ln.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(ln),this.quaternion.premultiply(pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),mi.child=e,this.dispatchEvent(mi),mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gu),eo.child=e,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,e,pu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,mu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};St.DEFAULT_UP=new k(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=new k,cn=new k,to=new k,hn=new k,gi=new k,yi=new k,Vl=new k,no=new k,io=new k,so=new k,ro=new at,ao=new at,oo=new at,An=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kt.subVectors(e,t),s.cross(Kt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kt.subVectors(s,t),cn.subVectors(n,t),to.subVectors(e,t);let a=Kt.dot(Kt),o=Kt.dot(cn),l=Kt.dot(to),h=cn.dot(cn),c=cn.dot(to),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(a,hn.y),l.addScaledVector(o,hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ro.setScalar(0),ao.setScalar(0),oo.setScalar(0),ro.fromBufferAttribute(e,t),ao.fromBufferAttribute(e,n),oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ro,r.x),a.addScaledVector(ao,r.y),a.addScaledVector(oo,r.z),a}static isFrontFacing(e,t,n,s){return Kt.subVectors(n,t),cn.subVectors(e,t),Kt.cross(cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Kt.cross(cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;gi.subVectors(s,n),yi.subVectors(r,n),no.subVectors(e,n);let l=gi.dot(no),h=yi.dot(no);if(l<=0&&h<=0)return t.copy(n);io.subVectors(e,s);let c=gi.dot(io),u=yi.dot(io);if(c>=0&&u<=c)return t.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(gi,a);so.subVectors(e,r);let f=gi.dot(so),g=yi.dot(so);if(g>=0&&f<=g)return t.copy(r);let v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(n).addScaledVector(yi,o);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return Vl.subVectors(r,s),o=(u-c)/(u-c+(f-g)),t.copy(s).addScaledVector(Vl,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(gi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},er={h:0,s:0,l:0};function lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=au(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lo(a,r,e+1/3),this.g=lo(a,r,e),this.b=lo(a,r,e-1/3)}return Ze.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Ze.fromWorkingColorSpace(xt.copy(this),e),Math.round(Xe(xt.r*255,0,255))*65536+Math.round(Xe(xt.g*255,0,255))*256+Math.round(Xe(xt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(xt.copy(this),t);let n=xt.r,s=xt.g,r=xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=bt){Ze.fromWorkingColorSpace(xt.copy(this),e);let t=xt.r,n=xt.g,s=xt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(er);let n=Xa(wn.h,er.h,t),s=Xa(wn.s,er.s,t),r=Xa(wn.l,er.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new Ge;Ge.NAMES=Hc;var yu=0,mn=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Wn,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mr,this.blendDst=gr,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gn,this.stencilZFail=Gn,this.stencilZPass=Gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wn&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mr&&(n.blendSrc=this.blendSrc),this.blendDst!==gr&&(n.blendDst=this.blendDst),this.blendEquation!==Cn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},un=_u();function _u(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function vu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Xe(i,-65504,65504),un.floatView[0]=i;let e=un.uint32View[0],t=e>>23&511;return un.baseTable[t]+((e&8388607)>>un.shiftTable[t])}function xu(i){let e=i>>10;return un.uint32View[0]=un.mantissaTable[un.offsetTable[e]+(i&1023)]+un.exponentTable[e],un.floatView[0]}var ki={toHalfFloat:vu,fromHalfFloat:xu},ht=new k,tr=new ve,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bo,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bo&&(e.usage=this.usage),e}};var rs=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var as=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bu=0,Bt=new rt,co=new St,_i=new k,Ut=new Rn,Ji=new Rn,ft=new k,gt=class i extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ko(e)?as:rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bt.makeRotationFromQuaternion(e),this.applyMatrix4(Bt),this}rotateX(e){return Bt.makeRotationX(e),this.applyMatrix4(Bt),this}rotateY(e){return Bt.makeRotationY(e),this.applyMatrix4(Bt),this}rotateZ(e){return Bt.makeRotationZ(e),this.applyMatrix4(Bt),this}translate(e,t,n){return Bt.makeTranslation(e,t,n),this.applyMatrix4(Bt),this}scale(e,t,n){return Bt.makeScale(e,t,n),this.applyMatrix4(Bt),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(ft.addVectors(Ut.min,Ji.min),Ut.expandByPoint(ft),ft.addVectors(Ut.max,Ji.max),Ut.expandByPoint(ft)):(Ut.expandByPoint(Ji.min),Ut.expandByPoint(Ji.max))}Ut.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ft.fromBufferAttribute(o,h),l&&(_i.fromBufferAttribute(e,h),ft.add(_i)),s=Math.max(s,n.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let h=new k,c=new k,u=new k,d=new ve,f=new ve,g=new ve,v=new k,m=new k;function p(I,w,M){h.fromBufferAttribute(n,I),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(T),o[I].add(v),o[w].add(v),o[M].add(v),l[I].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,w=y.length;I<w;++I){let M=y[I],T=M.start,U=M.count;for(let D=T,G=T+U;D<G;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new k,_=new k,P=new k,R=new k;function E(I){P.fromBufferAttribute(s,I),R.copy(P);let w=o[I];b.copy(w),b.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(R,w);let T=_.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,T)}for(let I=0,w=y.length;I<w;++I){let M=y[I],T=M.start,U=M.count;for(let D=T,G=T+U;D<G;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,h=new k,c=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new pt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gl=new rt,zn=new Sr,nr=new Ai,Hl=new k,ir=new k,sr=new k,rr=new k,ho=new k,ar=new k,Wl=new k,or=new k,yt=class extends St{constructor(e=new gt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(ho.fromBufferAttribute(u,e),a?ar.addScaledVector(ho,c):ar.addScaledVector(ho.sub(t),c))}t.add(ar)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),zn.copy(e.ray).recast(e.near),!(nr.containsPoint(zn.origin)===!1&&(zn.intersectSphere(nr,Hl)===null||zn.origin.distanceToSquared(Hl)>(e.far-e.near)**2))&&(Gl.copy(r).invert(),zn.copy(e.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,P=b;_<P;_+=3){let R=o.getX(_),E=o.getX(_+1),I=o.getX(_+2);s=lr(this,p,e,n,h,c,u,R,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=lr(this,a,e,n,h,c,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,P=b;_<P;_+=3){let R=_,E=_+1,I=_+2;s=lr(this,p,e,n,h,c,u,R,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,b=m+1,_=m+2;s=lr(this,a,e,n,h,c,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Mu(i,e,t,n,s,r,a,o){let l;if(e.side===At?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===fn,o),l===null)return null;or.copy(o),or.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(or);return h<t.near||h>t.far?null:{distance:h,point:or.clone(),object:i}}function lr(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,ir),i.getVertexPosition(l,sr),i.getVertexPosition(h,rr);let c=Mu(i,e,t,n,ir,sr,rr,Wl);if(c){let u=new k;An.getBarycoord(Wl,ir,sr,rr,u),s&&(c.uv=An.getInterpolatedAttribute(s,o,l,h,u,new ve)),r&&(c.uv1=An.getInterpolatedAttribute(r,o,l,h,u,new ve)),a&&(c.normal=An.getInterpolatedAttribute(a,o,l,h,u,new k),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new k,materialIndex:0};An.getNormal(ir,sr,rr,d.normal),c.face=d,c.barycoord=u}return c}var Ei=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2));function g(v,m,p,y,b,_,P,R,E,I,w){let M=_/E,T=P/I,U=_/2,D=P/2,G=R/2,X=E+1,L=I+1,F=0,N=0,ae=new k;for(let ue=0;ue<L;ue++){let de=ue*T-D;for(let fe=0;fe<X;fe++){let ge=fe*M-U;ae[v]=ge*y,ae[m]=de*b,ae[p]=G,h.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[p]=R>0?1:-1,c.push(ae.x,ae.y,ae.z),u.push(fe/E),u.push(1-ue/I),F+=1}}for(let ue=0;ue<I;ue++)for(let de=0;de<E;de++){let fe=d+de+X*ue,ge=d+de+X*(ue+1),Z=d+(de+1)+X*(ue+1),le=d+(de+1)+X*ue;l.push(fe,ge,le),l.push(ge,Z,le),N+=6}o.addGroup(f,N,w),f+=N,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wt(i){let e={};for(let t=0;t<i.length;t++){let n=ii(i[t]);for(let s in n)e[s]=n[s]}return e}function Su(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Wc={clone:ii,merge:wt},wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ii(e.uniforms),this.uniformsGroups=Su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},os=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=jt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tn=new k,Xl=new ve,ql=new ve,Rt=class extends os{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-e/Tn.z)}getViewSize(e,t){return this.getViewBounds(e,Xl,ql),t.subVectors(ql,Xl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vi=-90,xi=1,wr=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(vi,xi,e,t);s.layers=this.layers,this.add(s);let r=new Rt(vi,xi,e,t);r.layers=this.layers,this.add(r);let a=new Rt(vi,xi,e,t);a.layers=this.layers,this.add(a);let o=new Rt(vi,xi,e,t);o.layers=this.layers,this.add(o);let l=new Rt(vi,xi,e,t);l.layers=this.layers,this.add(l);let h=new Rt(vi,xi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ls=class extends Mt{constructor(e,t,n,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:jn,super(e,t,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ls(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ft}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:yn});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Ft),new wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var cs=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hs=class extends Mt{constructor(e=null,t=1,n=1,s,r,a,o,l,h=It,c=It,u,d){super(null,a,o,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=new k,Au=new k,Eu=new Be,zt=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uo.subVectors(n,t).cross(Au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eu.getNormalMatrix(e),s=this.coplanarPoint(uo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vn=new Ai,cr=new k,Ci=class{constructor(e=new zt,t=new zt,n=new zt,s=new zt,r=new zt,a=new zt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jt){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,d-h,m-f,_-p).normalize(),n[1].setComponents(l+r,d+h,m+f,_+p).normalize(),n[2].setComponents(l+a,d+c,m+g,_+y).normalize(),n[3].setComponents(l-a,d-c,m-g,_-y).normalize(),n[4].setComponents(l-o,d-u,m-v,_-b).normalize(),t===jt)n[5].setComponents(l+o,d+u,m+v,_+b).normalize();else if(t===ts)n[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(e){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cr.x=s.normal.x>0?e.max.x:e.min.x,cr.y=s.normal.y>0?e.max.y:e.min.y,cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gn=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}};var us=class extends Mt{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends Mt{constructor(e,t,n,s,r,a,o,l,h,c=Hn){if(c!==Hn&&c!==qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Hn&&(n=Un),n===void 0&&c===qn&&(n=ti),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:It,this.minFilter=l!==void 0?l:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(a-c)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,s=[],r=[],a=[],o=new k,l=new rt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ri=class extends kt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ar=class extends Ri{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $o(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,f*=c,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var hr=new k,fo=new $o,po=new $o,mo=new $o,Er=class extends kt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(hr.subVectors(s[0],s[1]).add(s[0]),h=hr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=hr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fo.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,v,m),po.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,v,m),mo.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(fo.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),po.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),mo.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(fo.calc(l),po.calc(l),mo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yl(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Cu(i,e){let t=1-i;return t*t*e}function Ru(i,e){return 2*(1-i)*i*e}function Iu(i,e){return i*i*e}function $i(i,e,t,n){return Cu(i,e)+Ru(i,t)+Iu(i,n)}function Pu(i,e){let t=1-i;return t*t*t*e}function Lu(i,e){let t=1-i;return 3*t*t*i*e}function Du(i,e){return 3*(1-i)*i*i*e}function Uu(i,e){return i*i*i*e}function Qi(i,e,t,n,s){return Pu(i,e)+Lu(i,t)+Du(i,n)+Uu(i,s)}var fs=class extends kt{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(e,s.x,r.x,a.x,o.x),Qi(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends kt{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(e,s.x,r.x,a.x,o.x),Qi(e,s.y,r.y,a.y,o.y),Qi(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ps=class extends kt{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends kt{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ms=class extends kt{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($i(e,s.x,r.x,a.x),$i(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends kt{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($i(e,s.x,r.x,a.x),$i(e,s.y,r.y,a.y),$i(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gs=class extends kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yl(o,l.x,h.x,c.x,u.x),Yl(o,l.y,h.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Mo=Object.freeze({__proto__:null,ArcCurve:Ar,CatmullRomCurve3:Er,CubicBezierCurve:fs,CubicBezierCurve3:Cr,EllipseCurve:Ri,LineCurve:ps,LineCurve3:Rr,QuadraticBezierCurve:ms,QuadraticBezierCurve3:Ir,SplineCurve:gs}),Pr=class extends kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mo[s.type]().fromJSON(s))}return this}},ys=class extends Pr{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ps(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ms(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fs(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let h=new Ri(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_s=class i extends gt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/t,u=new k,d=new ve,f=new k,g=new k,v=new k,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){let b=n+y*c*s,_=Math.sin(b),P=Math.cos(b);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*_,u.y=e[R].y,u.z=e[R].x*P,a.push(u.x,u.y,u.z),d.x=y/t,d.y=R/(e.length-1),o.push(d.x,d.y);let E=l[3*R+0]*_,I=l[3*R+1],w=l[3*R+0]*P;h.push(E,I,w)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,P=_,R=_+e.length,E=_+e.length+1,I=_+1;r.push(P,R,I),r.push(E,I,R)}this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vs=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function y(){let _=new k,P=new k,R=0,E=(t-e)/n;for(let I=0;I<=r;I++){let w=[],M=I/r,T=M*(t-e)+e;for(let U=0;U<=s;U++){let D=U/s,G=D*l+o,X=Math.sin(G),L=Math.cos(G);P.x=T*X,P.y=-M*n+m,P.z=T*L,u.push(P.x,P.y,P.z),_.set(X,E,L).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-M),w.push(g++)}v.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let M=v[w][I],T=v[w+1][I],U=v[w+1][I+1],D=v[w][I+1];(e>0||w!==0)&&(c.push(M,T,D),R+=3),(t>0||w!==r-1)&&(c.push(T,U,D),R+=3)}h.addGroup(p,R,0),p+=R}function b(_){let P=g,R=new ve,E=new k,I=0,w=_===!0?e:t,M=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let T=g;for(let U=0;U<=s;U++){let G=U/s*l+o,X=Math.cos(G),L=Math.sin(G);E.x=w*L,E.y=m*M,E.z=w*X,u.push(E.x,E.y,E.z),d.push(0,M,0),R.x=X*.5+.5,R.y=L*.5*M+.5,f.push(R.x,R.y),g++}for(let U=0;U<s;U++){let D=P+U,G=T+U;_===!0?c.push(G,G+1,D):c.push(G+1,G,D),I+=3}h.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lr=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new k,_=new k,P=new k;for(let R=0;R<t.length;R+=3)f(t[R+0],b),f(t[R+1],_),f(t[R+2],P),l(b,_,P,y)}function l(y,b,_,P){let R=P+1,E=[];for(let I=0;I<=R;I++){E[I]=[];let w=y.clone().lerp(_,I/R),M=b.clone().lerp(_,I/R),T=R-I;for(let U=0;U<=T;U++)U===0&&I===R?E[I][U]=w:E[I][U]=w.clone().lerp(M,U/T)}for(let I=0;I<R;I++)for(let w=0;w<2*(R-I)-1;w++){let M=Math.floor(w/2);w%2===0?(d(E[I][M+1]),d(E[I+1][M]),d(E[I][M])):(d(E[I][M+1]),d(E[I+1][M+1]),d(E[I+1][M]))}}function h(y){let b=new k;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function c(){let y=new k;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(_,1-P)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],P=a[y+4],R=Math.max(b,_,P),E=Math.min(b,_,P);R>.9&&E<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function g(){let y=new k,b=new k,_=new k,P=new k,R=new ve,E=new ve,I=new ve;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),R.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),P.copy(y).add(b).add(_).divideScalar(3);let T=m(P);v(R,M+0,y,T),v(E,M+2,b,T),v(I,M+4,_,T)}}function v(y,b,_,P){P<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ii=class extends ys{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ys().fromJSON(s))}return this}},Fu={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xc(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,u,d,f;if(n&&(r=zu(i,e,r,t)),i.length>80*t){o=h=i[0],l=c=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return xs(r,a,t,o,l,f,0),a}};function Xc(i,e,t,n,s){let r,a;if(s===$u(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Zl(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Zl(r,i[r],i[r+1],a);return a&&Da(a,a.next)&&(Ms(a),a=a.next),a}function Kn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Da(t,t.next)||st(t.prev,t,t.next)===0)){if(Ms(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xu(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?Nu(i,n,s,r):ku(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),Ms(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Ou(Kn(i),e,t),xs(i,e,t,n,s,r,2)):a===2&&Bu(i,e,t,n,s,r):xs(Kn(i),e,t,n,s,r,1);break}}}function ku(i){let e=i.prev,t=i,n=i.next;if(st(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,h=n.y,c=s<r?s<a?s:a:r<a?r:a,u=o<l?o<h?o:h:l<h?l:h,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>h?o:h:l>h?l:h,g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&bi(s,o,r,l,a,h,g.x,g.y)&&st(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nu(i,e,t,n){let s=i.prev,r=i,a=i.next;if(st(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,u=r.y,d=a.y,f=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,p=So(f,g,e,t,n),y=So(v,m,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&bi(o,c,l,u,h,d,b.x,b.y)&&st(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&bi(o,c,l,u,h,d,_.x,_.y)&&st(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&bi(o,c,l,u,h,d,b.x,b.y)&&st(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&bi(o,c,l,u,h,d,_.x,_.y)&&st(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ou(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Da(s,r)&&qc(s,n,n.next,r)&&bs(s,r)&&bs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ms(n),Ms(n.next),n=i=r),n=n.next}while(n!==i);return Kn(n)}function Bu(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zu(a,o)){let l=Yc(a,o);a=Kn(a,a.next),l=Kn(l,l.next),xs(a,e,t,n,s,r,0),xs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function zu(i,e,t,n){let s=[],r,a,o,l,h;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,h=Xc(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(Yu(h));for(s.sort(Vu),r=0;r<s.length;r++)t=Gu(s[r],t);return t}function Vu(i,e){return i.x-e.x}function Gu(i,e){let t=Hu(i,e);if(!t)return e;let n=Yc(t,i);return Kn(n,n.next),Kn(t,t.next)}function Hu(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&bi(a<h?r:n,a,l,h,a<h?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),bs(t,i)&&(u<c||u===c&&(t.x>s.x||t.x===s.x&&Wu(s,t)))&&(s=t,c=u)),t=t.next;while(t!==o);return s}function Wu(i,e){return st(i.prev,i,e.prev)<0&&st(e.next,i,i.next)<0}function Xu(i,e,t,n){let s=i;do s.z===0&&(s.z=So(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qu(s)}function qu(i){let e,t,n,s,r,a,o,l,h=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,h*=2}while(a>1);return i}function So(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bi(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Zu(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ku(i,e)&&(bs(i,e)&&bs(e,i)&&Ju(i,e)&&(st(i.prev,i,e.prev)||st(i,e.prev,e))||Da(i,e)&&st(i.prev,i,i.next)>0&&st(e.prev,e,e.next)>0)}function st(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Da(i,e){return i.x===e.x&&i.y===e.y}function qc(i,e,t,n){let s=dr(st(i,e,t)),r=dr(st(i,e,n)),a=dr(st(t,n,i)),o=dr(st(t,n,e));return!!(s!==r&&a!==o||s===0&&ur(i,t,e)||r===0&&ur(i,n,e)||a===0&&ur(t,i,n)||o===0&&ur(t,e,n))}function ur(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dr(i){return i>0?1:i<0?-1:0}function Ku(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function bs(i,e){return st(i.prev,i,i.next)<0?st(i,e,i.next)>=0&&st(i,i.prev,e)>=0:st(i,e,i.prev)<0||st(i,i.next,e)<0}function Ju(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yc(i,e){let t=new wo(i.i,i.x,i.y),n=new wo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zl(i,e,t,n){let s=new wo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ms(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wo(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $u(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Kl(e),Jl(n,e);let a=e.length;t.forEach(Kl);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Jl(n,t[l]);let o=Fu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Kl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ss=class i extends gt{constructor(e=new Ii([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Qu,b,_=!1,P,R,E,I;p&&(b=p.getSpacedPoints(c),_=!0,d=!1,P=p.computeFrenetFrames(c,!1),R=new k,E=new k,I=new k),d||(m=0,f=0,g=0,v=0);let w=o.extractPoints(h),M=w.shape,T=w.holes;if(!Si.isClockWise(M)){M=M.reverse();for(let j=0,se=T.length;j<se;j++){let x=T[j];Si.isClockWise(x)&&(T[j]=x.reverse())}}let D=Si.triangulateShape(M,T),G=M;for(let j=0,se=T.length;j<se;j++){let x=T[j];M=M.concat(x)}function X(j,se,x){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(se,x)}let L=M.length,F=D.length;function N(j,se,x){let q,O,Y,te=j.x-se.x,pe=j.y-se.y,J=x.x-j.x,A=x.y-j.y,S=te*te+pe*pe,B=te*A-pe*J;if(Math.abs(B)>Number.EPSILON){let ee=Math.sqrt(S),re=Math.sqrt(J*J+A*A),ne=se.x-pe/ee,Se=se.y+te/ee,xe=x.x-A/re,Ee=x.y+J/re,We=((xe-ne)*A-(Ee-Se)*J)/(te*A-pe*J);q=ne+te*We-j.x,O=Se+pe*We-j.y;let ye=q*q+O*O;if(ye<=2)return new ve(q,O);Y=Math.sqrt(ye/2)}else{let ee=!1;te>Number.EPSILON?J>Number.EPSILON&&(ee=!0):te<-Number.EPSILON?J<-Number.EPSILON&&(ee=!0):Math.sign(pe)===Math.sign(A)&&(ee=!0),ee?(q=-pe,O=te,Y=Math.sqrt(S)):(q=te,O=pe,Y=Math.sqrt(S/2))}return new ve(q/Y,O/Y)}let ae=[];for(let j=0,se=G.length,x=se-1,q=j+1;j<se;j++,x++,q++)x===se&&(x=0),q===se&&(q=0),ae[j]=N(G[j],G[x],G[q]);let ue=[],de,fe=ae.concat();for(let j=0,se=T.length;j<se;j++){let x=T[j];de=[];for(let q=0,O=x.length,Y=O-1,te=q+1;q<O;q++,Y++,te++)Y===O&&(Y=0),te===O&&(te=0),de[q]=N(x[q],x[Y],x[te]);ue.push(de),fe=fe.concat(de)}for(let j=0;j<m;j++){let se=j/m,x=f*Math.cos(se*Math.PI/2),q=g*Math.sin(se*Math.PI/2)+v;for(let O=0,Y=G.length;O<Y;O++){let te=X(G[O],ae[O],q);K(te.x,te.y,-x)}for(let O=0,Y=T.length;O<Y;O++){let te=T[O];de=ue[O];for(let pe=0,J=te.length;pe<J;pe++){let A=X(te[pe],de[pe],q);K(A.x,A.y,-x)}}}let ge=g+v;for(let j=0;j<L;j++){let se=d?X(M[j],fe[j],ge):M[j];_?(E.copy(P.normals[0]).multiplyScalar(se.x),R.copy(P.binormals[0]).multiplyScalar(se.y),I.copy(b[0]).add(E).add(R),K(I.x,I.y,I.z)):K(se.x,se.y,0)}for(let j=1;j<=c;j++)for(let se=0;se<L;se++){let x=d?X(M[se],fe[se],ge):M[se];_?(E.copy(P.normals[j]).multiplyScalar(x.x),R.copy(P.binormals[j]).multiplyScalar(x.y),I.copy(b[j]).add(E).add(R),K(I.x,I.y,I.z)):K(x.x,x.y,u/c*j)}for(let j=m-1;j>=0;j--){let se=j/m,x=f*Math.cos(se*Math.PI/2),q=g*Math.sin(se*Math.PI/2)+v;for(let O=0,Y=G.length;O<Y;O++){let te=X(G[O],ae[O],q);K(te.x,te.y,u+x)}for(let O=0,Y=T.length;O<Y;O++){let te=T[O];de=ue[O];for(let pe=0,J=te.length;pe<J;pe++){let A=X(te[pe],de[pe],q);_?K(A.x,A.y+b[c-1].y,b[c-1].x+x):K(A.x,A.y,u+x)}}}Z(),le();function Z(){let j=s.length/3;if(d){let se=0,x=L*se;for(let q=0;q<F;q++){let O=D[q];oe(O[2]+x,O[1]+x,O[0]+x)}se=c+m*2,x=L*se;for(let q=0;q<F;q++){let O=D[q];oe(O[0]+x,O[1]+x,O[2]+x)}}else{for(let se=0;se<F;se++){let x=D[se];oe(x[2],x[1],x[0])}for(let se=0;se<F;se++){let x=D[se];oe(x[0]+L*c,x[1]+L*c,x[2]+L*c)}}n.addGroup(j,s.length/3-j,0)}function le(){let j=s.length/3,se=0;H(G,se),se+=G.length;for(let x=0,q=T.length;x<q;x++){let O=T[x];H(O,se),se+=O.length}n.addGroup(j,s.length/3-j,1)}function H(j,se){let x=j.length;for(;--x>=0;){let q=x,O=x-1;O<0&&(O=j.length-1);for(let Y=0,te=c+m*2;Y<te;Y++){let pe=L*Y,J=L*(Y+1),A=se+q+pe,S=se+O+pe,B=se+O+J,ee=se+q+J;_e(A,S,B,ee)}}}function K(j,se,x){l.push(j),l.push(se),l.push(x)}function oe(j,se,x){ce(j),ce(se),ce(x);let q=s.length/3,O=y.generateTopUV(n,s,q-3,q-2,q-1);be(O[0]),be(O[1]),be(O[2])}function _e(j,se,x,q){ce(j),ce(se),ce(q),ce(se),ce(x),ce(q);let O=s.length/3,Y=y.generateSideWallUV(n,s,O-6,O-3,O-2,O-1);be(Y[0]),be(Y[1]),be(Y[3]),be(Y[1]),be(Y[2]),be(Y[3])}function ce(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function be(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ju(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mo[s.type]().fromJSON(s)),new i(n,e.options)}},Qu={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],h=e[s*3],c=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(h,c)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[n*3],c=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new ve(a,1-l),new ve(h,1-u),new ve(d,1-g),new ve(v,1-p)]:[new ve(o,1-l),new ve(c,1-u),new ve(f,1-g),new ve(m,1-p)]}};function ju(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ws=class i extends Lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var In=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){let y=p*d-a;for(let b=0;b<h;b++){let _=b*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+h*p,_=y+h*(p+1),P=y+1+h*(p+1),R=y+1+h*p;f.push(b,_,R),f.push(_,P,R)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Jn=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new k,d=new k,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],b=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){let R=P/t;u.x=-e*Math.cos(s+R*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+R*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+_,1-b),y.push(h++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=c[p][y+1],_=c[p][y],P=c[p+1][y],R=c[p+1][y+1];(p!==0||a>0)&&f.push(b,_,R),(p!==n-1||l<Math.PI)&&f.push(_,P,R)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ts=class extends mn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var As=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dr=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ur=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $n=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fr=class extends $n{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yo,endingEnd:yo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _o:r=e,o=2*t-n;break;case vo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _o:a=e,l=2*n-t;break;case vo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let P=0;P!==o;++P)r[P]=p*a[c+P]+y*a[h+P]+b*a[l+P]+_*a[u+P];return r}},kr=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(n-t)/(s-t),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},Nr=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ji:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case pr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ji;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return pr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ed(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gt.prototype.TimeBufferType=Float32Array;Gt.prototype.ValueBufferType=Float32Array;Gt.prototype.DefaultInterpolation=_r;var Pn=class extends Gt{constructor(e,t,n){super(e,t,n)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=ji;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Gt{};Or.prototype.ValueTypeName="color";var Br=class extends Gt{};Br.prototype.ValueTypeName="number";var zr=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)Jt.slerpFlat(r,0,a,h-o,a,h,l);return r}},Es=class extends Gt{InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends Gt{constructor(e,t,n){super(e,t,n)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=ji;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Gt{};Vr.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Zc=new Gr,Pi=class{constructor(e){this.manager=e!==void 0?e:Zc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=To.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ti("img");function l(){c(),To.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(u){c(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Cs=class extends Pi{constructor(e){super(e)}load(e,t,n,s){let r=new Mt,a=new Hr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Rs=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Is=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},go=new rt,$l=new k,Ql=new k,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),Ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ql),t.updateMatrixWorld(),go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qn=class extends os{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eo=class extends Ao{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Eo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wr=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Qo="\\[\\]\\.:\\/",td=new RegExp("["+Qo+"]","g"),jo="[^"+Qo+"]",nd="[^"+Qo.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",jo),sd=/(WCOD+)?/.source.replace("WCOD",nd),rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),od=new RegExp("^"+id+sd+rd+ad+"$"),ld=["material","materials","bones","map"],Co=class{constructor(e,t,n){let s=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(td,"")}static parseTrackName(e){let t=od.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=Co;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $0=new Float32Array(1);function el(i,e,t,n){let s=cd(n);switch(t){case Bo:return i*e;case Vo:return i*e;case Go:return i*e*2;case Ho:return i*e/s.components*s.byteLength;case sa:return i*e/s.components*s.byteLength;case Wo:return i*e*2/s.components*s.byteLength;case ra:return i*e*2/s.components*s.byteLength;case zo:return i*e*3/s.components*s.byteLength;case Pt:return i*e*4/s.components*s.byteLength;case aa:return i*e*4/s.components*s.byteLength;case Ds:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:case ha:return Math.max(i,16)*Math.max(e,8)/4;case oa:case ca:return Math.max(i,8)*Math.max(e,8)/2;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ns:case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xo:case Ia:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cd(i){switch(i){case tn:case ko:return{byteLength:1,components:1};case Ui:case No:case Fn:return{byteLength:2,components:1};case na:case ia:return{byteLength:2,components:4};case Un:case ta:case nn:return{byteLength:4,components:1};case Oo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _h(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yd(i){let e=new WeakMap;function t(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ld=`#ifdef USE_BUMPMAP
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,uf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,yf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_f=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cf=`#if defined( USE_POINTS_UV )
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
#endif`,Rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ip=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ap=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kp=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zp=`#define PHONG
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
}`,Vp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Wp=`#define TOON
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
}`,Xp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qp=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Kp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:_d,alphahash_pars_fragment:vd,alphamap_fragment:xd,alphamap_pars_fragment:bd,alphatest_fragment:Md,alphatest_pars_fragment:Sd,aomap_fragment:wd,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Ed,begin_vertex:Cd,beginnormal_vertex:Rd,bsdfs:Id,iridescence_fragment:Pd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Dd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:kd,color_fragment:Nd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:zd,common:Vd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:Zd,colorspace_pars_fragment:Kd,envmap_fragment:Jd,envmap_common_pars_fragment:$d,envmap_pars_fragment:Qd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:uf,envmap_vertex:ef,fog_vertex:tf,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:rf,gradientmap_pars_fragment:af,lightmap_pars_fragment:of,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:df,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:yf,lights_fragment_begin:_f,lights_fragment_maps:vf,lights_fragment_end:xf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:wf,map_fragment:Tf,map_pars_fragment:Af,map_particle_fragment:Ef,map_particle_pars_fragment:Cf,metalnessmap_fragment:Rf,metalnessmap_pars_fragment:If,morphinstance_vertex:Pf,morphcolor_vertex:Lf,morphnormal_vertex:Df,morphtarget_pars_vertex:Uf,morphtarget_vertex:Ff,normal_fragment_begin:kf,normal_fragment_maps:Nf,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:zf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Xf,opaque_fragment:qf,packing:Yf,premultiplied_alpha_fragment:Zf,project_vertex:Kf,dithering_fragment:Jf,dithering_pars_fragment:$f,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:jf,shadowmap_pars_fragment:ep,shadowmap_pars_vertex:tp,shadowmap_vertex:np,shadowmask_pars_fragment:ip,skinbase_vertex:sp,skinning_pars_vertex:rp,skinning_vertex:ap,skinnormal_vertex:op,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:up,transmission_fragment:dp,transmission_pars_fragment:fp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:yp,background_vert:_p,background_frag:vp,backgroundCube_vert:xp,backgroundCube_frag:bp,cube_vert:Mp,cube_frag:Sp,depth_vert:wp,depth_frag:Tp,distanceRGBA_vert:Ap,distanceRGBA_frag:Ep,equirect_vert:Cp,equirect_frag:Rp,linedashed_vert:Ip,linedashed_frag:Pp,meshbasic_vert:Lp,meshbasic_frag:Dp,meshlambert_vert:Up,meshlambert_frag:Fp,meshmatcap_vert:kp,meshmatcap_frag:Np,meshnormal_vert:Op,meshnormal_frag:Bp,meshphong_vert:zp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Hp,meshtoon_vert:Wp,meshtoon_frag:Xp,points_vert:qp,points_frag:Yp,shadow_vert:Zp,shadow_frag:Kp,sprite_vert:Jp,sprite_frag:$p},Me={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},sn={basic:{uniforms:wt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:wt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:wt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:wt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:wt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:wt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:wt([Me.points,Me.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:wt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:wt([Me.common,Me.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:wt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:wt([Me.sprite,Me.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:wt([Me.common,Me.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:wt([Me.lights,Me.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};sn.physical={uniforms:wt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ua={r:0,b:0,g:0},si=new $t,Qp=new rt;function jp(i,e,t,n,s,r,a){let o=new Ge(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1,P=g(b);P===null?p(o,l):P&&P.isColor&&(p(P,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let P=g(_);P&&(P.isCubeTexture||P.mapping===Ps)?(c===void 0&&(c=new yt(new Ei(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:ii(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),si.copy(_.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),c.material.uniforms.envMap.value=P,c.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(si)),c.material.toneMapped=Ze.getTransfer(P.colorSpace)!==je,(u!==P||d!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):P&&P.isTexture&&(h===void 0&&(h=new yt(new In(2,2),new Qt({name:"BackgroundMaterial",uniforms:ii(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Ze.getTransfer(P.colorSpace)!==je,P.matrixAutoUpdate===!0&&P.updateMatrix(),h.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function p(b,_){b.getRGB(Ua,Jo(i)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,_,a)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:m,dispose:y}}function em(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,T,U,D,G){let X=!1,L=u(D,U,T);r!==L&&(r=L,h(r.object)),X=f(M,D,U,G),X&&g(M,D,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(M,T,U,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,T,U){let D=U.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let X=G[T.id];X===void 0&&(X={},G[T.id]=X);let L=X[D];return L===void 0&&(L=d(l()),X[D]=L),L}function d(M){let T=[],U=[],D=[];for(let G=0;G<t;G++)T[G]=0,U[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:U,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,T,U,D){let G=r.attributes,X=T.attributes,L=0,F=U.getAttributes();for(let N in F)if(F[N].location>=0){let ue=G[N],de=X[N];if(de===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),ue===void 0||ue.attribute!==de||de&&ue.data!==de.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function g(M,T,U,D){let G={},X=T.attributes,L=0,F=U.getAttributes();for(let N in F)if(F[N].location>=0){let ue=X[N];ue===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let de={};de.attribute=ue,ue&&ue.data&&(de.data=ue.data),G[N]=de,L++}r.attributes=G,r.attributesNum=L,r.index=D}function v(){let M=r.newAttributes;for(let T=0,U=M.length;T<U;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){let U=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;U[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),G[M]!==T&&(i.vertexAttribDivisor(M,T),G[M]=T)}function y(){let M=r.newAttributes,T=r.enabledAttributes;for(let U=0,D=T.length;U<D;U++)T[U]!==M[U]&&(i.disableVertexAttribArray(U),T[U]=0)}function b(M,T,U,D,G,X,L){L===!0?i.vertexAttribIPointer(M,T,U,G,X):i.vertexAttribPointer(M,T,U,D,G,X)}function _(M,T,U,D){v();let G=D.attributes,X=U.getAttributes(),L=T.defaultAttributeValues;for(let F in X){let N=X[F];if(N.location>=0){let ae=G[F];if(ae===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){let ue=ae.normalized,de=ae.itemSize,fe=e.get(ae);if(fe===void 0)continue;let ge=fe.buffer,Z=fe.type,le=fe.bytesPerElement,H=Z===i.INT||Z===i.UNSIGNED_INT||ae.gpuType===ta;if(ae.isInterleavedBufferAttribute){let K=ae.data,oe=K.stride,_e=ae.offset;if(K.isInstancedInterleavedBuffer){for(let ce=0;ce<N.locationSize;ce++)p(N.location+ce,K.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ce=0;ce<N.locationSize;ce++)m(N.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let ce=0;ce<N.locationSize;ce++)b(N.location+ce,de/N.locationSize,Z,ue,oe*le,(_e+de/N.locationSize*ce)*le,H)}else{if(ae.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)p(N.location+K,ae.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let K=0;K<N.locationSize;K++)m(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let K=0;K<N.locationSize;K++)b(N.location+K,de/N.locationSize,Z,ue,de*le,de/N.locationSize*K*le,H)}}else if(L!==void 0){let ue=L[F];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(N.location,ue);break;case 3:i.vertexAttrib3fv(N.location,ue);break;case 4:i.vertexAttrib4fv(N.location,ue);break;default:i.vertexAttrib1fv(N.location,ue)}}}}y()}function P(){I();for(let M in n){let T=n[M];for(let U in T){let D=T[U];for(let G in D)c(D[G].object),delete D[G];delete T[U]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let U in T){let D=T[U];for(let G in D)c(D[G].object),delete D[G];delete T[U]}delete n[M.id]}function E(M){for(let T in n){let U=n[T];if(U[M.id]===void 0)continue;let D=U[M.id];for(let G in D)c(D[G].object),delete D[G];delete U[M.id]}}function I(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function tm(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),t.update(c,n,u))}function o(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,n,1)}function l(h,c,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function nm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Pt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==tn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==nn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:P,maxSamples:R}}function im(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zt,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let y=r?0:n,b=y*4,_=p.clippingState||null;l.value=_,_=c(g,d,b,f);for(let P=0;P!==b;++P)_[P]=t[P];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==v;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function sm(i){let e=new WeakMap;function t(a,o){return o===Di?a.mapping=jn:o===jr&&(a.mapping=ei),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Di||o===jr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Tr(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Oi=4,Kc=[.125,.215,.35,.446,.526,.582],oi=20,tl=new Qn,Jc=new Ge,nl=null,il=0,sl=0,rl=!1,ai=(1+Math.sqrt(5))/2,Ni=1/ai,$c=[new k(-ai,Ni,0),new k(ai,Ni,0),new k(-Ni,0,ai),new k(Ni,0,ai),new k(0,ai,-Ni),new k(0,ai,Ni),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],zi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jn||e.mapping===ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:Fn,format:Pt,colorSpace:Yn,depthBuffer:!1},s=Qc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(r)),this._blurMaterial=am(r,e,t)}return s}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,tl)}_sceneToCubeUV(e,t,n,s){let o=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Jc),c.toneMapping=_n,c.autoClear=!1;let f=new Zn({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),g=new yt(new Ei,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Jc),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let b=this._cubeSize;Fa(s,y*b,p>2?b:0,b,b),c.setRenderTarget(s),v&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===jn||e.mapping===ei;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Fa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$c[(s-r-1)%$c.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new yt(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*oi-1),v=r/g,m=isFinite(r)?1+Math.floor(c*v):oi;m>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);let p=[],y=0;for(let E=0;E<oi;++E){let I=E/v,w=Math.exp(-I*I/2);p.push(w),E===0?y+=w:E<m&&(y+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],P=3*_*(s>b-Oi?s-b+Oi:0),R=4*(this._cubeSize-_);Fa(t,P,R,3*_,2*_),l.setRenderTarget(t),l.render(u,tl)}};function rm(i){let e=[],t=[],n=[],s=i,r=i-Oi+1+Kc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Oi?l=Kc[a-i+Oi-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let R=0;R<f;R++){let E=R%3*2/3-1,I=R>2?0:-1,w=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];y.set(w,v*g*R),b.set(d,m*g*R);let M=[R,R,R,R,R,R];_.set(M,p*g*R)}let P=new gt;P.setAttribute("position",new pt(y,v)),P.setAttribute("uv",new pt(b,m)),P.setAttribute("faceIndex",new pt(_,p)),e.push(P),s>Oi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qc(i,e,t){let n=new Vt(i,e,t);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function am(i,e,t){let n=new Float32Array(oi),s=new k(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function jc(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function eh(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function ml(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function om(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Di||l===jr,c=l===jn||l===ei;if(h||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new zi(i)),u=h?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(t===null&&(t=new zi(i)),u=h?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function lm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function h(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let b=0,_=y.length;b<_;b+=3){let P=y[b+0],R=y[b+1],E=y[b+2];d.push(P,R,R,E,E,P)}}else if(g!==void 0){let y=g.array;v=g.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let P=b+0,R=b+1,E=b+2;d.push(P,R,R,E,E,P)}}else return;let m=new(Ko(d)?as:rs)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function hm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function c(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function um(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dm(i,e,t){let n=new WeakMap,s=new at;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*P*4*u),E=new is(R,_,P,u);E.type=nn,E.needsUpdate=!0;let I=b*4;for(let M=0;M<u;M++){let T=m[M],U=p[M],D=y[M],G=_*P*4*M;for(let X=0;X<T.count;X++){let L=X*I;f===!0&&(s.fromBufferAttribute(T,X),R[G+L+0]=s.x,R[G+L+1]=s.y,R[G+L+2]=s.z,R[G+L+3]=0),g===!0&&(s.fromBufferAttribute(U,X),R[G+L+4]=s.x,R[G+L+5]=s.y,R[G+L+6]=s.z,R[G+L+7]=0),v===!0&&(s.fromBufferAttribute(D,X),R[G+L+8]=s.x,R[G+L+9]=s.y,R[G+L+10]=s.z,R[G+L+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new ve(_,P)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fm(i,e,t,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=e.get(l,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var vh=new Mt,th=new ds(1,1),xh=new is,bh=new Mr,Mh=new ls,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function Vi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2fv(this.addr,e),dt(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;i.uniform3fv(this.addr,e),dt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4fv(this.addr,e),dt(t,e)}}function _m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),dt(t,n)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),dt(t,n)}}function xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),dt(t,n)}}function bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2iv(this.addr,e),dt(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3iv(this.addr,e),dt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4iv(this.addr,e),dt(t,e)}}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2uiv(this.addr,e),dt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3uiv(this.addr,e),dt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4uiv(this.addr,e),dt(t,e)}}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(th.compareFunction=Yo,r=th):r=vh,t.setTexture2D(e||r,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bh,s)}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mh,s)}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xh,s)}function Dm(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return ym;case 35674:return _m;case 35675:return vm;case 35676:return xm;case 5124:case 35670:return bm;case 35667:case 35671:return Mm;case 35668:case 35672:return Sm;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Am;case 36295:return Em;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Um(i,e){i.uniform1fv(this.addr,e)}function Fm(i,e){let t=Vi(e,this.size,2);i.uniform2fv(this.addr,t)}function km(i,e){let t=Vi(e,this.size,3);i.uniform3fv(this.addr,t)}function Nm(i,e){let t=Vi(e,this.size,4);i.uniform4fv(this.addr,t)}function Om(i,e){let t=Vi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bm(i,e){let t=Vi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zm(i,e){let t=Vi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vm(i,e){i.uniform1iv(this.addr,e)}function Gm(i,e){i.uniform2iv(this.addr,e)}function Hm(i,e){i.uniform3iv(this.addr,e)}function Wm(i,e){i.uniform4iv(this.addr,e)}function Xm(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function Ym(i,e){i.uniform3uiv(this.addr,e)}function Zm(i,e){i.uniform4uiv(this.addr,e)}function Km(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||vh,r[a])}function Jm(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bh,r[a])}function $m(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Mh,r[a])}function Qm(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xh,r[a])}function jm(i){switch(i){case 5126:return Um;case 35664:return Fm;case 35665:return km;case 35666:return Nm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Qm}}var ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dm(t.type)}},ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jm(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function oh(i,e){i.seq.push(e),i.map[e.id]=e}function e0(i,e,t){let n=i.name,s=n.length;for(al.lastIndex=0;;){let r=al.exec(n),a=al.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){oh(t,h===void 0?new ol(o,i,e):new ll(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new cl(o),oh(t,u)),t=u}}}var Bi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);e0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t0=37297,n0=0;function i0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ch=new Be;function s0(i){Ze._getMatrix(ch,Ze.workingColorSpace,i);let e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case es:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+i0(i.getShaderSource(e),a)}else return s}function r0(i,e){let t=s0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a0(i,e){let t;switch(e){case bc:t="Linear";break;case Mc:t="Reinhard";break;case Sc:t="Cineon";break;case wc:t="ACESFilmic";break;case Ac:t="AgX";break;case Ec:t="Neutral";break;case Tc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ka=new k;function o0(){Ze.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function c0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Os(i){return i!==""}function uh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(u0,f0)}var d0=new Map;function f0(i,e){let t=He[e];if(t===void 0){let n=d0.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hl(t)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(i){return i.replace(p0,m0)}function m0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function g0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===en&&(e="SHADOWMAP_TYPE_VSM"),e}function y0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jn:case ei:e="ENVMAP_TYPE_CUBE";break;case Ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ei&&(e="ENVMAP_MODE_REFRACTION"),e}function v0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uo:e="ENVMAP_BLENDING_MULTIPLY";break;case vc:e="ENVMAP_BLENDING_MIX";break;case xc:e="ENVMAP_BLENDING_ADD";break}return e}function x0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function b0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g0(t),h=y0(t),c=_0(t),u=v0(t),d=x0(t),f=l0(t),g=c0(r),v=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(m=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?He.tonemapping_pars_fragment:"",t.toneMapping!==_n?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,r0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=hl(a),a=uh(a,t),a=dh(a,t),o=hl(o),o=uh(o,t),o=dh(o,t),a=fh(a),o=fh(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+m+a,_=y+p+o,P=lh(s,s.VERTEX_SHADER,b),R=lh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,P),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(T){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(R).trim(),X=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,R);else{let F=hh(s,P,"vertex"),N=hh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+F+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||G==="")&&(L=!1);L&&(T.diagnostics={runnable:X,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(P),s.deleteShader(R),I=new Bi(s,v),w=h0(s,v)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,t0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}var M0=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dl(e),t.set(e,n)),n}},dl=class{constructor(e){this.id=M0++,this.code=e,this.usedTimes=0}};function S0(i,e,t,n,s,r,a){let o=new ss,l=new ul,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,M,T,U,D){let G=U.fog,X=D.geometry,L=w.isMeshStandardMaterial?U.environment:null,F=(w.isMeshStandardMaterial?t:e).get(w.envMap||L),N=F&&F.mapping===Ps?F.image.height:null,ae=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,de=ue!==void 0?ue.length:0,fe=0;X.morphAttributes.position!==void 0&&(fe=1),X.morphAttributes.normal!==void 0&&(fe=2),X.morphAttributes.color!==void 0&&(fe=3);let ge,Z,le,H;if(ae){let Qe=sn[ae];ge=Qe.vertexShader,Z=Qe.fragmentShader}else ge=w.vertexShader,Z=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),H=l.getFragmentShaderID(w);let K=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,be=!!w.map,j=!!w.matcap,se=!!F,x=!!w.aoMap,q=!!w.lightMap,O=!!w.bumpMap,Y=!!w.normalMap,te=!!w.displacementMap,pe=!!w.emissiveMap,J=!!w.metalnessMap,A=!!w.roughnessMap,S=w.anisotropy>0,B=w.clearcoat>0,ee=w.dispersion>0,re=w.iridescence>0,ne=w.sheen>0,Se=w.transmission>0,xe=S&&!!w.anisotropyMap,Ee=B&&!!w.clearcoatMap,We=B&&!!w.clearcoatNormalMap,ye=B&&!!w.clearcoatRoughnessMap,Ie=re&&!!w.iridescenceMap,Fe=re&&!!w.iridescenceThicknessMap,ke=ne&&!!w.sheenColorMap,Pe=ne&&!!w.sheenRoughnessMap,qe=!!w.specularMap,Ve=!!w.specularColorMap,tt=!!w.specularIntensityMap,z=Se&&!!w.transmissionMap,we=Se&&!!w.thicknessMap,ie=!!w.gradientMap,he=!!w.alphaMap,Ce=w.alphaTest>0,Ae=!!w.alphaHash,ze=!!w.extensions,ot=_n;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ot=i.toneMapping);let _t={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:ge,fragmentShader:Z,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:H,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Yn,alphaToCoverage:!!w.alphaToCoverage,map:be,matcap:j,envMap:se,envMapMode:se&&F.mapping,envMapCubeUVHeight:N,aoMap:x,lightMap:q,bumpMap:O,normalMap:Y,displacementMap:d&&te,emissiveMap:pe,normalMapObjectSpace:Y&&w.normalMapType===Pc,normalMapTangentSpace:Y&&w.normalMapType===qo,metalnessMap:J,roughnessMap:A,anisotropy:S,anisotropyMap:xe,clearcoat:B,clearcoatMap:Ee,clearcoatNormalMap:We,clearcoatRoughnessMap:ye,dispersion:ee,iridescence:re,iridescenceMap:Ie,iridescenceThicknessMap:Fe,sheen:ne,sheenColorMap:ke,sheenRoughnessMap:Pe,specularMap:qe,specularColorMap:Ve,specularIntensityMap:tt,transmission:Se,transmissionMap:z,thicknessMap:we,gradientMap:ie,opaque:w.transparent===!1&&w.blending===Wn&&w.alphaToCoverage===!1,alphaMap:he,alphaTest:Ce,alphaHash:Ae,combine:w.combine,mapUv:be&&v(w.map.channel),aoMapUv:x&&v(w.aoMap.channel),lightMapUv:q&&v(w.lightMap.channel),bumpMapUv:O&&v(w.bumpMap.channel),normalMapUv:Y&&v(w.normalMap.channel),displacementMapUv:te&&v(w.displacementMap.channel),emissiveMapUv:pe&&v(w.emissiveMap.channel),metalnessMapUv:J&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:xe&&v(w.anisotropyMap.channel),clearcoatMapUv:Ee&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(w.sheenRoughnessMap.channel),specularMapUv:qe&&v(w.specularMap.channel),specularColorMapUv:Ve&&v(w.specularColorMap.channel),specularIntensityMapUv:tt&&v(w.specularIntensityMap.channel),transmissionMapUv:z&&v(w.transmissionMap.channel),thicknessMapUv:we&&v(w.thicknessMap.channel),alphaMapUv:he&&v(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Y||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(be||he),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:oe,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:be&&w.map.isVideoTexture===!0&&Ze.getTransfer(w.map.colorSpace)===je,decodeVideoTextureEmissive:pe&&w.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(w.emissiveMap.colorSpace)===je,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ht,flipSided:w.side===At,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ze&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&w.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _t.vertexUv1s=h.has(1),_t.vertexUv2s=h.has(2),_t.vertexUv3s=h.has(3),h.clear(),_t}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(y(M,w),b(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let M=g[w.type],T;if(M){let U=sn[M];T=Wc.clone(U.uniforms)}else T=w.uniforms;return T}function P(w,M){let T;for(let U=0,D=c.length;U<D;U++){let G=c[U];if(G.cacheKey===M){T=G,++T.usedTimes;break}}return T===void 0&&(T=new b0(i,M,w,r),c.push(T)),T}function R(w){if(--w.usedTimes===0){let M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),w.destroy()}}function E(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:R,releaseShaderCache:E,programs:c,dispose:I}}function w0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function h(u,d){t.length>1&&t.sort(u||T0),n.length>1&&n.sort(d||mh),s.length>1&&s.sort(d||mh)}function c(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function A0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gh,i.set(n,[a])):s>=r.length?(a=new gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ge};break;case"SpotLight":t={position:new k,direction:new k,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R0=0;function I0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P0(i){let e=new E0,t=C0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new k);let s=new k,r=new rt,a=new rt;function o(h){let c=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,b=0,_=0,P=0,R=0,E=0;h.sort(I0);for(let w=0,M=h.length;w<M;w++){let T=h[w],U=T.color,D=T.intensity,G=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=U.r*D,u+=U.g*D,d+=U.b*D;else if(T.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(T.sh.coefficients[L],D);E++}else if(T.isDirectionalLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,N=t.get(T);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=L,f++}else if(T.isSpotLight){let L=e.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(U).multiplyScalar(D),L.distance=G,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,n.spot[v]=L;let F=T.shadow;if(T.map&&(n.spotLightMap[P]=T.map,P++,F.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[v]=F.matrix,T.castShadow){let N=t.get(T);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=X,_++}v++}else if(T.isRectAreaLight){let L=e.get(T);L.color.copy(U).multiplyScalar(D),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=L,m++}else if(T.isPointLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){let F=T.shadow,N=t.get(T);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=T.shadow.matrix,b++}n.point[g]=L,g++}else if(T.isHemisphereLight){let L=e.get(T);L.skyColor.copy(T.color).multiplyScalar(D),L.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==P||I.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=P,I.numLightProbes=E,n.version=R0++)}function l(h,c){let u=0,d=0,f=0,g=0,v=0,m=c.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){let b=h[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function yh(i){let e=new P0(i),t=[],n=[];function s(c){h.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function L0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yh(i),e.set(s,[o])):r>=a.length?(o=new yh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function F0(i,e,t){let n=new Ci,s=new ve,r=new ve,a=new at,o=new Dr({depthPacking:Ic}),l=new Ur,h={},c=t.maxTextureSize,u={[fn]:At,[At]:fn,[Ht]:Ht},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:D0,fragmentShader:U0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let p=this.type;this.render=function(R,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),U=i.state;U.setBlending(yn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==en&&this.type===en,G=p===en&&this.type!==en;for(let X=0,L=R.length;X<L;X++){let F=R[X],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let ae=N.getFrameExtents();if(s.multiply(ae),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ae.x),s.x=r.x*ae.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ae.y),s.y=r.y*ae.y,N.mapSize.y=r.y)),N.map===null||D===!0||G===!0){let de=this.type!==en?{minFilter:It,magFilter:It}:{};N.map!==null&&N.map.dispose(),N.map=new Vt(s.x,s.y,de),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let ue=N.getViewportCount();for(let de=0;de<ue;de++){let fe=N.getViewport(de);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),U.viewport(a),N.updateMatrices(F,de),n=N.getFrustum(),_(E,I,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===en&&y(N,I),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,T)};function y(R,E){let I=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Vt(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,I,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,I,f,v,null)}function b(R,E,I,w){let M=null,T=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)M=T;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=M.uuid,D=E.uuid,G=h[U];G===void 0&&(G={},h[U]=G);let X=G[D];X===void 0&&(X=M.clone(),G[D]=X,E.addEventListener("dispose",P)),M=X}if(M.visible=E.visible,M.wireframe=E.wireframe,w===en?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=I}return M}function _(R,E,I,w,M){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===en)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let D=e.update(R),G=R.material;if(Array.isArray(G)){let X=D.groups;for(let L=0,F=X.length;L<F;L++){let N=X[L],ae=G[N.materialIndex];if(ae&&ae.visible){let ue=b(R,ae,w,M);R.onBeforeShadow(i,R,E,I,D,ue,N),i.renderBufferDirect(I,null,D,ue,R,N),R.onAfterShadow(i,R,E,I,D,ue,N)}}}else if(G.visible){let X=b(R,G,w,M);R.onBeforeShadow(i,R,E,I,D,X,null),i.renderBufferDirect(I,null,D,X,R,null),R.onAfterShadow(i,R,E,I,D,X,null)}}let U=R.children;for(let D=0,G=U.length;D<G;D++)_(U[D],E,I,w,M)}function P(R){R.target.removeEventListener("dispose",P);for(let I in h){let w=h[I],M=R.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var k0={[qr]:Yr,[Zr]:$r,[Kr]:Qr,[Xn]:Jr,[Yr]:qr,[$r]:Zr,[Qr]:Kr,[Jr]:Xn};function N0(i,e){function t(){let z=!1,we=new at,ie=null,he=new at(0,0,0,0);return{setMask:function(Ce){ie!==Ce&&!z&&(i.colorMask(Ce,Ce,Ce,Ce),ie=Ce)},setLocked:function(Ce){z=Ce},setClear:function(Ce,Ae,ze,ot,_t){_t===!0&&(Ce*=ot,Ae*=ot,ze*=ot),we.set(Ce,Ae,ze,ot),he.equals(we)===!1&&(i.clearColor(Ce,Ae,ze,ot),he.copy(we))},reset:function(){z=!1,ie=null,he.set(-1,0,0,0)}}}function n(){let z=!1,we=!1,ie=null,he=null,Ce=null;return{setReversed:function(Ae){if(we!==Ae){let ze=e.get("EXT_clip_control");we?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let ot=Ce;Ce=null,this.setClear(ot)}we=Ae},getReversed:function(){return we},setTest:function(Ae){Ae?K(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Ae){ie!==Ae&&!z&&(i.depthMask(Ae),ie=Ae)},setFunc:function(Ae){if(we&&(Ae=k0[Ae]),he!==Ae){switch(Ae){case qr:i.depthFunc(i.NEVER);break;case Yr:i.depthFunc(i.ALWAYS);break;case Zr:i.depthFunc(i.LESS);break;case Xn:i.depthFunc(i.LEQUAL);break;case Kr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ae}},setLocked:function(Ae){z=Ae},setClear:function(Ae){Ce!==Ae&&(we&&(Ae=1-Ae),i.clearDepth(Ae),Ce=Ae)},reset:function(){z=!1,ie=null,he=null,Ce=null,we=!1}}}function s(){let z=!1,we=null,ie=null,he=null,Ce=null,Ae=null,ze=null,ot=null,_t=null;return{setTest:function(Qe){z||(Qe?K(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Qe){we!==Qe&&!z&&(i.stencilMask(Qe),we=Qe)},setFunc:function(Qe,Xt,rn){(ie!==Qe||he!==Xt||Ce!==rn)&&(i.stencilFunc(Qe,Xt,rn),ie=Qe,he=Xt,Ce=rn)},setOp:function(Qe,Xt,rn){(Ae!==Qe||ze!==Xt||ot!==rn)&&(i.stencilOp(Qe,Xt,rn),Ae=Qe,ze=Xt,ot=rn)},setLocked:function(Qe){z=Qe},setClear:function(Qe){_t!==Qe&&(i.clearStencil(Qe),_t=Qe)},reset:function(){z=!1,we=null,ie=null,he=null,Ce=null,Ae=null,ze=null,ot=null,_t=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,b=null,_=null,P=null,R=null,E=new Ge(0,0,0),I=0,w=!1,M=null,T=null,U=null,D=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),L=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),L=F>=2);let ae=null,ue={},de=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),ge=new at().fromArray(de),Z=new at().fromArray(fe);function le(z,we,ie,he){let Ce=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(z,Ae),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ie;ze++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(we+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ae}let H={};H[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Xn),O(!1),Y(Ro),K(i.CULL_FACE),x(yn);function K(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function oe(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function _e(z,we){return u[z]!==we?(i.bindFramebuffer(z,we),u[z]=we,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function ce(z,we){let ie=f,he=!1;if(z){ie=d.get(we),ie===void 0&&(ie=[],d.set(we,ie));let Ce=z.textures;if(ie.length!==Ce.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,ze=Ce.length;Ae<ze;Ae++)ie[Ae]=i.COLOR_ATTACHMENT0+Ae;ie.length=Ce.length,he=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,he=!0);he&&i.drawBuffers(ie)}function be(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let j={[Cn]:i.FUNC_ADD,[nc]:i.FUNC_SUBTRACT,[ic]:i.FUNC_REVERSE_SUBTRACT};j[sc]=i.MIN,j[rc]=i.MAX;let se={[ac]:i.ZERO,[oc]:i.ONE,[lc]:i.SRC_COLOR,[mr]:i.SRC_ALPHA,[pc]:i.SRC_ALPHA_SATURATE,[dc]:i.DST_COLOR,[hc]:i.DST_ALPHA,[cc]:i.ONE_MINUS_SRC_COLOR,[gr]:i.ONE_MINUS_SRC_ALPHA,[fc]:i.ONE_MINUS_DST_COLOR,[uc]:i.ONE_MINUS_DST_ALPHA,[mc]:i.CONSTANT_COLOR,[gc]:i.ONE_MINUS_CONSTANT_COLOR,[yc]:i.CONSTANT_ALPHA,[_c]:i.ONE_MINUS_CONSTANT_ALPHA};function x(z,we,ie,he,Ce,Ae,ze,ot,_t,Qe){if(z===yn){v===!0&&(oe(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),z!==tc){if(z!==m||Qe!==w){if((p!==Cn||_!==Cn)&&(i.blendEquation(i.FUNC_ADD),p=Cn,_=Cn),Qe)switch(z){case Wn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Do:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Do:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,b=null,P=null,R=null,E.set(0,0,0),I=0,m=z,w=Qe}return}Ce=Ce||we,Ae=Ae||ie,ze=ze||he,(we!==p||Ce!==_)&&(i.blendEquationSeparate(j[we],j[Ce]),p=we,_=Ce),(ie!==y||he!==b||Ae!==P||ze!==R)&&(i.blendFuncSeparate(se[ie],se[he],se[Ae],se[ze]),y=ie,b=he,P=Ae,R=ze),(ot.equals(E)===!1||_t!==I)&&(i.blendColor(ot.r,ot.g,ot.b,_t),E.copy(ot),I=_t),m=z,w=!1}function q(z,we){z.side===Ht?oe(i.CULL_FACE):K(i.CULL_FACE);let ie=z.side===At;we&&(ie=!ie),O(ie),z.blending===Wn&&z.transparent===!1?x(yn):x(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let he=z.stencilWrite;o.setTest(he),he&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function Y(z){z!==jl?(K(i.CULL_FACE),z!==T&&(z===Ro?i.cullFace(i.BACK):z===ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),T=z}function te(z){z!==U&&(L&&i.lineWidth(z),U=z)}function pe(z,we,ie){z?(K(i.POLYGON_OFFSET_FILL),(D!==we||G!==ie)&&(i.polygonOffset(we,ie),D=we,G=ie)):oe(i.POLYGON_OFFSET_FILL)}function J(z){z?K(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function A(z){z===void 0&&(z=i.TEXTURE0+X-1),ae!==z&&(i.activeTexture(z),ae=z)}function S(z,we,ie){ie===void 0&&(ae===null?ie=i.TEXTURE0+X-1:ie=ae);let he=ue[ie];he===void 0&&(he={type:void 0,texture:void 0},ue[ie]=he),(he.type!==z||he.texture!==we)&&(ae!==ie&&(i.activeTexture(ie),ae=ie),i.bindTexture(z,we||H[z]),he.type=z,he.texture=we)}function B(){let z=ue[ae];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(z){ge.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ge.copy(z))}function Pe(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function qe(z,we){let ie=h.get(we);ie===void 0&&(ie=new WeakMap,h.set(we,ie));let he=ie.get(z);he===void 0&&(he=i.getUniformBlockIndex(we,z.name),ie.set(z,he))}function Ve(z,we){let he=h.get(we).get(z);l.get(we)!==he&&(i.uniformBlockBinding(we,he,z.__bindingPointIndex),l.set(we,he))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ae=null,ue={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,b=null,_=null,P=null,R=null,E=new Ge(0,0,0),I=0,w=!1,M=null,T=null,U=null,D=null,G=null,ge.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:oe,bindFramebuffer:_e,drawBuffers:ce,useProgram:be,setBlending:x,setMaterial:q,setFlipSided:O,setCullFace:Y,setLineWidth:te,setPolygonOffset:pe,setScissorTest:J,activeTexture:A,bindTexture:S,unbindTexture:B,compressedTexImage2D:ee,compressedTexImage3D:re,texImage2D:Ie,texImage3D:Fe,updateUBOMapping:qe,uniformBlockBinding:Ve,texStorage2D:We,texStorage3D:ye,texSubImage2D:ne,texSubImage3D:Se,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ee,scissor:ke,viewport:Pe,reset:tt}}function O0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ve,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):Ti("canvas")}function v(A,S,B){let ee=1,re=J(A);if((re.width>B||re.height>B)&&(ee=B/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ne=Math.floor(ee*re.width),Se=Math.floor(ee*re.height);u===void 0&&(u=g(ne,Se));let xe=S?g(ne,Se):u;return xe.width=ne,xe.height=Se,xe.getContext("2d").drawImage(A,0,0,ne,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ne+"x"+Se+")."),xe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,S,B,ee,re=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ne=S;if(S===i.RED&&(B===i.FLOAT&&(ne=i.R32F),B===i.HALF_FLOAT&&(ne=i.R16F),B===i.UNSIGNED_BYTE&&(ne=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.R8UI),B===i.UNSIGNED_SHORT&&(ne=i.R16UI),B===i.UNSIGNED_INT&&(ne=i.R32UI),B===i.BYTE&&(ne=i.R8I),B===i.SHORT&&(ne=i.R16I),B===i.INT&&(ne=i.R32I)),S===i.RG&&(B===i.FLOAT&&(ne=i.RG32F),B===i.HALF_FLOAT&&(ne=i.RG16F),B===i.UNSIGNED_BYTE&&(ne=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.RG8UI),B===i.UNSIGNED_SHORT&&(ne=i.RG16UI),B===i.UNSIGNED_INT&&(ne=i.RG32UI),B===i.BYTE&&(ne=i.RG8I),B===i.SHORT&&(ne=i.RG16I),B===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),B===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),B===i.UNSIGNED_INT&&(ne=i.RGB32UI),B===i.BYTE&&(ne=i.RGB8I),B===i.SHORT&&(ne=i.RGB16I),B===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),B===i.UNSIGNED_INT&&(ne=i.RGBA32UI),B===i.BYTE&&(ne=i.RGBA8I),B===i.SHORT&&(ne=i.RGBA16I),B===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),S===i.RGBA){let Se=re?es:Ze.getTransfer(ee);B===i.FLOAT&&(ne=i.RGBA32F),B===i.HALF_FLOAT&&(ne=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ne=Se===je?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(A,S){let B;return A?S===null||S===Un||S===ti?B=i.DEPTH24_STENCIL8:S===nn?B=i.DEPTH32F_STENCIL8:S===Ui&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Un||S===ti?B=i.DEPTH_COMPONENT24:S===nn?B=i.DEPTH_COMPONENT32F:S===Ui&&(B=i.DEPTH_COMPONENT16),B}function P(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==It&&A.minFilter!==Ft?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){let S=A.target;S.removeEventListener("dispose",R),I(S),S.isVideoTexture&&c.delete(S)}function E(A){let S=A.target;S.removeEventListener("dispose",E),M(S)}function I(A){let S=n.get(A);if(S.__webglInit===void 0)return;let B=A.source,ee=d.get(B);if(ee){let re=ee[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(A),Object.keys(ee).length===0&&d.delete(B)}n.remove(A)}function w(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let B=A.source,ee=d.get(B);delete ee[S.__cacheKey],a.memory.textures--}function M(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let re=0;re<S.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=A.textures;for(let ee=0,re=B.length;ee<re;ee++){let ne=n.get(B[ee]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(B[ee])}n.remove(A)}let T=0;function U(){T=0}function D(){let A=T;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),T+=1,A}function G(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function X(A,S){let B=n.get(A);if(A.isVideoTexture&&te(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,A,S);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function L(A,S){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Z(B,A,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function F(A,S){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Z(B,A,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function N(A,S){let B=n.get(A);if(A.version>0&&B.__version!==A.version){le(B,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let ae={[wi]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},ue={[It]:i.NEAREST,[Cc]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},de={[Lc]:i.NEVER,[Oc]:i.ALWAYS,[Dc]:i.LESS,[Yo]:i.LEQUAL,[Uc]:i.EQUAL,[Nc]:i.GEQUAL,[Fc]:i.GREATER,[kc]:i.NOTEQUAL};function fe(A,S){if(S.type===nn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ft||S.magFilter===ea||S.magFilter===Ls||S.magFilter===Dn||S.minFilter===Ft||S.minFilter===ea||S.minFilter===Ls||S.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ae[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ae[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ae[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ue[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ue[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,de[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===It||S.minFilter!==Ls&&S.minFilter!==Dn||S.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ge(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));let ee=S.source,re=d.get(ee);re===void 0&&(re={},d.set(ee,re));let ne=G(S);if(ne!==A.__cacheKey){re[ne]===void 0&&(re[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),re[ne].usedTimes++;let Se=re[A.__cacheKey];Se!==void 0&&(re[A.__cacheKey].usedTimes--,Se.usedTimes===0&&w(S)),A.__cacheKey=ne,A.__webglTexture=re[ne].texture}return B}function Z(A,S,B){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);let re=ge(A,S),ne=S.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+B);let Se=n.get(ne);if(ne.version!==Se.__version||re===!0){t.activeTexture(i.TEXTURE0+B);let xe=Ze.getPrimaries(Ze.workingColorSpace),Ee=S.colorSpace===vn?null:Ze.getPrimaries(S.colorSpace),We=S.colorSpace===vn||xe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ye=v(S.image,!1,s.maxTextureSize);ye=pe(S,ye);let Ie=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),ke=b(S.internalFormat,Ie,Fe,S.colorSpace,S.isVideoTexture);fe(ee,S);let Pe,qe=S.mipmaps,Ve=S.isVideoTexture!==!0,tt=Se.__version===void 0||re===!0,z=ne.dataReady,we=P(S,ye);if(S.isDepthTexture)ke=_(S.format===qn,S.type),tt&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,ke,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,ke,ye.width,ye.height,0,Ie,Fe,null));else if(S.isDataTexture)if(qe.length>0){Ve&&tt&&t.texStorage2D(i.TEXTURE_2D,we,ke,qe[0].width,qe[0].height);for(let ie=0,he=qe.length;ie<he;ie++)Pe=qe[ie],Ve?z&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Pe.width,Pe.height,Ie,Fe,Pe.data):t.texImage2D(i.TEXTURE_2D,ie,ke,Pe.width,Pe.height,0,Ie,Fe,Pe.data);S.generateMipmaps=!1}else Ve?(tt&&t.texStorage2D(i.TEXTURE_2D,we,ke,ye.width,ye.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye.width,ye.height,Ie,Fe,ye.data)):t.texImage2D(i.TEXTURE_2D,0,ke,ye.width,ye.height,0,Ie,Fe,ye.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ve&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,ke,qe[0].width,qe[0].height,ye.depth);for(let ie=0,he=qe.length;ie<he;ie++)if(Pe=qe[ie],S.format!==Pt)if(Ie!==null)if(Ve){if(z)if(S.layerUpdates.size>0){let Ce=el(Pe.width,Pe.height,S.format,S.type);for(let Ae of S.layerUpdates){let ze=Pe.data.subarray(Ae*Ce/Pe.data.BYTES_PER_ELEMENT,(Ae+1)*Ce/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ae,Pe.width,Pe.height,1,Ie,ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Pe.width,Pe.height,ye.depth,Ie,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,ke,Pe.width,Pe.height,ye.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Pe.width,Pe.height,ye.depth,Ie,Fe,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,ke,Pe.width,Pe.height,ye.depth,0,Ie,Fe,Pe.data)}else{Ve&&tt&&t.texStorage2D(i.TEXTURE_2D,we,ke,qe[0].width,qe[0].height);for(let ie=0,he=qe.length;ie<he;ie++)Pe=qe[ie],S.format!==Pt?Ie!==null?Ve?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,ke,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?z&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Pe.width,Pe.height,Ie,Fe,Pe.data):t.texImage2D(i.TEXTURE_2D,ie,ke,Pe.width,Pe.height,0,Ie,Fe,Pe.data)}else if(S.isDataArrayTexture)if(Ve){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,ke,ye.width,ye.height,ye.depth),z)if(S.layerUpdates.size>0){let ie=el(ye.width,ye.height,S.format,S.type);for(let he of S.layerUpdates){let Ce=ye.data.subarray(he*ie/ye.data.BYTES_PER_ELEMENT,(he+1)*ie/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ye.width,ye.height,1,Ie,Fe,Ce)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ie,Fe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ye.width,ye.height,ye.depth,0,Ie,Fe,ye.data);else if(S.isData3DTexture)Ve?(tt&&t.texStorage3D(i.TEXTURE_3D,we,ke,ye.width,ye.height,ye.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ie,Fe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ye.width,ye.height,ye.depth,0,Ie,Fe,ye.data);else if(S.isFramebufferTexture){if(tt)if(Ve)t.texStorage2D(i.TEXTURE_2D,we,ke,ye.width,ye.height);else{let ie=ye.width,he=ye.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,ke,ie,he,0,Ie,Fe,null),ie>>=1,he>>=1}}else if(qe.length>0){if(Ve&&tt){let ie=J(qe[0]);t.texStorage2D(i.TEXTURE_2D,we,ke,ie.width,ie.height)}for(let ie=0,he=qe.length;ie<he;ie++)Pe=qe[ie],Ve?z&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Ie,Fe,Pe):t.texImage2D(i.TEXTURE_2D,ie,ke,Ie,Fe,Pe);S.generateMipmaps=!1}else if(Ve){if(tt){let ie=J(ye);t.texStorage2D(i.TEXTURE_2D,we,ke,ie.width,ie.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Fe,ye)}else t.texImage2D(i.TEXTURE_2D,0,ke,Ie,Fe,ye);m(S)&&p(ee),Se.__version=ne.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function le(A,S,B){if(S.image.length!==6)return;let ee=ge(A,S),re=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let ne=n.get(re);if(re.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);let Se=Ze.getPrimaries(Ze.workingColorSpace),xe=S.colorSpace===vn?null:Ze.getPrimaries(S.colorSpace),Ee=S.colorSpace===vn||Se===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let We=S.isCompressedTexture||S.image[0].isCompressedTexture,ye=S.image[0]&&S.image[0].isDataTexture,Ie=[];for(let he=0;he<6;he++)!We&&!ye?Ie[he]=v(S.image[he],!0,s.maxCubemapSize):Ie[he]=ye?S.image[he].image:S.image[he],Ie[he]=pe(S,Ie[he]);let Fe=Ie[0],ke=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),qe=b(S.internalFormat,ke,Pe,S.colorSpace),Ve=S.isVideoTexture!==!0,tt=ne.__version===void 0||ee===!0,z=re.dataReady,we=P(S,Fe);fe(i.TEXTURE_CUBE_MAP,S);let ie;if(We){Ve&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,qe,Fe.width,Fe.height);for(let he=0;he<6;he++){ie=Ie[he].mipmaps;for(let Ce=0;Ce<ie.length;Ce++){let Ae=ie[Ce];S.format!==Pt?ke!==null?Ve?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,Ae.width,Ae.height,ke,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,qe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,Ae.width,Ae.height,ke,Pe,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,qe,Ae.width,Ae.height,0,ke,Pe,Ae.data)}}}else{if(ie=S.mipmaps,Ve&&tt){ie.length>0&&we++;let he=J(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,qe,he.width,he.height)}for(let he=0;he<6;he++)if(ye){Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ie[he].width,Ie[he].height,ke,Pe,Ie[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,qe,Ie[he].width,Ie[he].height,0,ke,Pe,Ie[he].data);for(let Ce=0;Ce<ie.length;Ce++){let ze=ie[Ce].image[he].image;Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,ze.width,ze.height,ke,Pe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,qe,ze.width,ze.height,0,ke,Pe,ze.data)}}else{Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ke,Pe,Ie[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,qe,ke,Pe,Ie[he]);for(let Ce=0;Ce<ie.length;Ce++){let Ae=ie[Ce];Ve?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,ke,Pe,Ae.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,qe,ke,Pe,Ae.image[he])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),ne.__version=re.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function H(A,S,B,ee,re,ne){let Se=r.convert(B.format,B.colorSpace),xe=r.convert(B.type),Ee=b(B.internalFormat,Se,xe,B.colorSpace),We=n.get(S),ye=n.get(B);if(ye.__renderTarget=S,!We.__hasExternalTextures){let Ie=Math.max(1,S.width>>ne),Fe=Math.max(1,S.height>>ne);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,Ee,Ie,Fe,S.depth,0,Se,xe,null):t.texImage2D(re,ne,Ee,Ie,Fe,0,Se,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Y(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,re,ye.__webglTexture,0,O(S)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,re,ye.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(A,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let ee=S.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,ne=_(S.stencilBuffer,re),Se=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=O(S);Y(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ne,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,A)}else{let ee=S.textures;for(let re=0;re<ee.length;re++){let ne=ee[re],Se=r.convert(ne.format,ne.colorSpace),xe=r.convert(ne.type),Ee=b(ne.internalFormat,Se,xe,ne.colorSpace),We=O(S);B&&Y(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Ee,S.width,S.height):Y(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,Ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let re=ee.__webglTexture,ne=O(S);if(S.depthTexture.format===Hn)Y(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(S.depthTexture.format===qn)Y(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function _e(A){let S=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ee}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");oe(S.__webglFramebuffer,A)}else if(B){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),K(S.__webglDepthbuffer[ee],A,!1);else{let re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),K(S.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(A,S,B){let ee=n.get(A);S!==void 0&&H(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&_e(A)}function be(A){let S=A.texture,B=n.get(A),ee=n.get(S);A.addEventListener("dispose",E);let re=A.textures,ne=A.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,a.memory.textures++),ne){B.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)B.__webglFramebuffer[xe][Ee]=i.createFramebuffer()}else B.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let xe=0;xe<S.mipmaps.length;xe++)B.__webglFramebuffer[xe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Se)for(let xe=0,Ee=re.length;xe<Ee;xe++){let We=n.get(re[xe]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Y(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let xe=0;xe<re.length;xe++){let Ee=re[xe];B.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[xe]);let We=r.convert(Ee.format,Ee.colorSpace),ye=r.convert(Ee.type),Ie=b(Ee.internalFormat,We,ye,Ee.colorSpace,A.isXRRenderTarget===!0),Fe=O(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,B.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),K(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),fe(i.TEXTURE_CUBE_MAP,S);for(let xe=0;xe<6;xe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)H(B.__webglFramebuffer[xe][Ee],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else H(B.__webglFramebuffer[xe],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let xe=0,Ee=re.length;xe<Ee;xe++){let We=re[xe],ye=n.get(We);t.bindTexture(i.TEXTURE_2D,ye.__webglTexture),fe(i.TEXTURE_2D,We),H(B.__webglFramebuffer,A,We,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(We)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ee.__webglTexture),fe(xe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)H(B.__webglFramebuffer[Ee],A,S,i.COLOR_ATTACHMENT0,xe,Ee);else H(B.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,xe,0);m(S)&&p(xe),t.unbindTexture()}A.depthBuffer&&_e(A)}function j(A){let S=A.textures;for(let B=0,ee=S.length;B<ee;B++){let re=S[B];if(m(re)){let ne=y(A),Se=n.get(re).__webglTexture;t.bindTexture(ne,Se),p(ne),t.unbindTexture()}}}let se=[],x=[];function q(A){if(A.samples>0){if(Y(A)===!1){let S=A.textures,B=A.width,ee=A.height,re=i.COLOR_BUFFER_BIT,ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(A),xe=S.length>1;if(xe)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let We=n.get(S[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,B,ee,0,0,B,ee,re,i.NEAREST),l===!0&&(se.length=0,x.length=0,se.push(i.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.resolveDepthBuffer===!1&&(se.push(ne),x.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,x)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ee]);let We=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function O(A){return Math.min(s.maxSamples,A.samples)}function Y(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function te(A){let S=a.render.frame;c.get(A)!==S&&(c.set(A,S),A.update())}function pe(A,S){let B=A.colorSpace,ee=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Yn&&B!==vn&&(Ze.getTransfer(B)===je?(ee!==Pt||re!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function J(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=ce,this.setupRenderTarget=be,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Y}function B0(i,e){function t(n,s=vn){let r,a=Ze.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ko)return i.BYTE;if(n===No)return i.SHORT;if(n===Ui)return i.UNSIGNED_SHORT;if(n===ta)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Bo)return i.ALPHA;if(n===zo)return i.RGB;if(n===Pt)return i.RGBA;if(n===Vo)return i.LUMINANCE;if(n===Go)return i.LUMINANCE_ALPHA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===sa)return i.RED_INTEGER;if(n===Wo)return i.RG;if(n===ra)return i.RG_INTEGER;if(n===aa)return i.RGBA_INTEGER;if(n===Ds||n===Us||n===Fs||n===ks)if(a===je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===la||n===ca||n===ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===da||n===fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===da)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===ya||n===_a||n===va||n===xa||n===ba||n===Ma||n===Sa||n===wa||n===Ta||n===Aa||n===Ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ns||n===Ca||n===Ra)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ns)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===Ia||n===Pa||n===La)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ns)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z0={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Mt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:V0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends pn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,v=new fl,m=t.getContextAttributes(),p=null,y=null,b=[],_=[],P=new ve,R=null,E=new Rt;E.viewport=new at;let I=new Rt;I.viewport=new at;let w=[E,I],M=new Wr,T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=b[Z];return le===void 0&&(le=new Bs,b[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=b[Z];return le===void 0&&(le=new Bs,b[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=b[Z];return le===void 0&&(le=new Bs,b[Z]=le),le.getHandSpace()};function D(Z){let le=_.indexOf(Z.inputSource);if(le===-1)return;let H=b[le];H!==void 0&&(H.update(Z.inputSource,Z.frame,h||a),H.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<b.length;Z++){let le=_[Z];le!==null&&(_[Z]=null,b[Z].disconnect(le))}T=null,U=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vt(f.framebufferWidth,f.framebufferHeight,{format:Pt,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,H=null,K=null;m.depth&&(K=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?qn:Hn,H=m.stencil?ti:Un);let oe={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Vt(d.textureWidth,d.textureHeight,{format:Pt,type:tn,depthTexture:new ds(d.textureWidth,d.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Z){for(let le=0;le<Z.removed.length;le++){let H=Z.removed[le],K=_.indexOf(H);K>=0&&(_[K]=null,b[K].disconnect(H))}for(let le=0;le<Z.added.length;le++){let H=Z.added[le],K=_.indexOf(H);if(K===-1){for(let _e=0;_e<b.length;_e++)if(_e>=_.length){_.push(H),K=_e;break}else if(_[_e]===null){_[_e]=H,K=_e;break}if(K===-1)break}let oe=b[K];oe&&oe.connect(H)}}let L=new k,F=new k;function N(Z,le,H){L.setFromMatrixPosition(le.matrixWorld),F.setFromMatrixPosition(H.matrixWorld);let K=L.distanceTo(F),oe=le.projectionMatrix.elements,_e=H.projectionMatrix.elements,ce=oe[14]/(oe[10]-1),be=oe[14]/(oe[10]+1),j=(oe[9]+1)/oe[5],se=(oe[9]-1)/oe[5],x=(oe[8]-1)/oe[0],q=(_e[8]+1)/_e[0],O=ce*x,Y=ce*q,te=K/(-x+q),pe=te*-x;if(le.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(pe),Z.translateZ(te),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),oe[10]===-1)Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let J=ce+te,A=be+te,S=O-pe,B=Y+(K-pe),ee=j*be/A*J,re=se*be/A*J;Z.projectionMatrix.makePerspective(S,B,ee,re,J,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ae(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let le=Z.near,H=Z.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(H=v.depthFar)),M.near=I.near=E.near=le,M.far=I.far=E.far=H,(T!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,U=M.far),E.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,M.layers.mask=E.layers.mask|I.layers.mask;let K=Z.parent,oe=M.cameras;ae(M,K);for(let _e=0;_e<oe.length;_e++)ae(oe[_e],K);oe.length===2?N(M,E,I):M.projectionMatrix.copy(E.projectionMatrix),ue(Z,M,K)};function ue(Z,le,H){H===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(H.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let de=null;function fe(Z,le){if(c=le.getViewerPose(h||a),g=le,c!==null){let H=c.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let K=!1;H.length!==M.cameras.length&&(M.cameras.length=0,K=!0);for(let _e=0;_e<H.length;_e++){let ce=H[_e],be=null;if(f!==null)be=f.getViewport(ce);else{let se=u.getViewSubImage(d,ce);be=se.viewport,_e===0&&(e.setRenderTargetTextures(y,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(y))}let j=w[_e];j===void 0&&(j=new Rt,j.layers.enable(_e),j.viewport=new at,w[_e]=j),j.matrix.fromArray(ce.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ce.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(be.x,be.y,be.width,be.height),_e===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),K===!0&&M.cameras.push(j)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let _e=u.getDepthInformation(H[0]);_e&&_e.isValid&&_e.texture&&v.init(e,_e,s.renderState)}}for(let H=0;H<b.length;H++){let K=_[H],oe=b[H];K!==null&&oe!==void 0&&oe.update(K,le,h||a)}de&&de(Z,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let ge=new _h;ge.setAnimationLoop(fe),this.setAnimationLoop=function(Z){de=Z},this.dispose=function(){}}},ri=new $t,H0=new rt;function W0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jo(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===At&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===At&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,ri.copy(_),ri.x*=-1,ri.y*=-1,ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler(ri)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===At&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let _=b.program;n.uniformBlockBinding(y,_)}function h(y,b){let _=s[y.id];_===void 0&&(g(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(y,P);let R=e.render.frame;r[y.id]!==R&&(d(y),r[y.id]=R)}function c(y){let b=u();y.__bindingPointIndex=b;let _=i.createBuffer(),P=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],_=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,E=_.length;R<E;R++){let I=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,M=I.length;w<M;w++){let T=I[w];if(f(T,R,w,P)===!0){let U=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],G=0;for(let X=0;X<D.length;X++){let L=D[X],F=v(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,U+G,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,G),G+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,_,P){let R=y.value,E=b+"_"+_;if(P[E]===void 0)return typeof R=="number"||typeof R=="boolean"?P[E]=R:P[E]=R.clone(),!0;{let I=P[E];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return P[E]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(y){let b=y.uniforms,_=0,P=16;for(let E=0,I=b.length;E<I;E++){let w=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,T=w.length;M<T;M++){let U=w[M],D=Array.isArray(U.value)?U.value:[U.value];for(let G=0,X=D.length;G<X;G++){let L=D[G],F=v(L),N=_%P,ae=N%F.boundary,ue=N+ae;_+=ae,ue!==0&&P-ue<F.storage&&(_+=P-ue),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=F.storage}}}let R=_%P;return R>0&&(_+=P-R),y.__size=_,y.__cache={},this}function v(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Na=class{constructor(e={}){let{canvas:t=Bc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=_n,this.toneMappingExposure=1;let _=this,P=!1,R=0,E=0,I=null,w=-1,M=null,T=new at,U=new at,D=null,G=new Ge(0),X=0,L=t.width,F=t.height,N=1,ae=null,ue=null,de=new at(0,0,L,F),fe=new at(0,0,L,F),ge=!1,Z=new Ci,le=!1,H=!1,K=new rt,oe=new rt,_e=new k,ce=new at,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function se(){return I===null?N:1}let x=n;function q(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),x===null){let V="webgl2";if(x=q(V,C),x===null)throw q(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let O,Y,te,pe,J,A,S,B,ee,re,ne,Se,xe,Ee,We,ye,Ie,Fe,ke,Pe,qe,Ve,tt,z;function we(){O=new lm(x),O.init(),Ve=new B0(x,O),Y=new nm(x,O,e,Ve),te=new N0(x,O),Y.reverseDepthBuffer&&d&&te.buffers.depth.setReversed(!0),pe=new um(x),J=new w0,A=new O0(x,O,te,J,Y,Ve,pe),S=new sm(_),B=new om(_),ee=new yd(x),tt=new em(x,ee),re=new cm(x,ee,pe,tt),ne=new fm(x,re,ee,pe),ke=new dm(x,Y,A),ye=new im(J),Se=new S0(_,S,B,O,Y,tt,ye),xe=new W0(_,J),Ee=new A0,We=new L0(O),Fe=new jp(_,S,B,te,ne,f,l),Ie=new F0(_,ne,Y),z=new X0(x,pe,Y,te),Pe=new tm(x,O,pe),qe=new hm(x,O,pe),pe.programs=Se.programs,_.capabilities=Y,_.extensions=O,_.properties=J,_.renderLists=Ee,_.shadowMap=Ie,_.state=te,_.info=pe}we();let ie=new pl(_,x);this.xr=ie,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let C=O.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=O.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(L,F,!1))},this.getSize=function(C){return C.set(L,F)},this.setSize=function(C,V,$=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,F=V,t.width=Math.floor(C*N),t.height=Math.floor(V*N),$===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(L*N,F*N).floor()},this.setDrawingBufferSize=function(C,V,$){L=C,F=V,N=$,t.width=Math.floor(C*$),t.height=Math.floor(V*$),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(de)},this.setViewport=function(C,V,$,Q){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,V,$,Q),te.viewport(T.copy(de).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,V,$,Q){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,V,$,Q),te.scissor(U.copy(fe).multiplyScalar(N).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(C){te.setScissorTest(ge=C)},this.setOpaqueSort=function(C){ae=C},this.setTransparentSort=function(C){ue=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(C=!0,V=!0,$=!0){let Q=0;if(C){let W=!1;if(I!==null){let me=I.texture.format;W=me===aa||me===ra||me===sa}if(W){let me=I.texture.type,Te=me===tn||me===Un||me===Ui||me===ti||me===na||me===ia,Re=Fe.getClearColor(),Le=Fe.getClearAlpha(),Ne=Re.r,Oe=Re.g,De=Re.b;Te?(g[0]=Ne,g[1]=Oe,g[2]=De,g[3]=Le,x.clearBufferuiv(x.COLOR,0,g)):(v[0]=Ne,v[1]=Oe,v[2]=De,v[3]=Le,x.clearBufferiv(x.COLOR,0,v))}else Q|=x.COLOR_BUFFER_BIT}V&&(Q|=x.DEPTH_BUFFER_BIT),$&&(Q|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Fe.dispose(),Ee.dispose(),We.dispose(),J.dispose(),S.dispose(),B.dispose(),ne.dispose(),tt.dispose(),z.dispose(),Se.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Sl),ie.removeEventListener("sessionend",wl),kn.stop()};function he(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let C=pe.autoReset,V=Ie.enabled,$=Ie.autoUpdate,Q=Ie.needsUpdate,W=Ie.type;we(),pe.autoReset=C,Ie.enabled=V,Ie.autoUpdate=$,Ie.needsUpdate=Q,Ie.type=W}function Ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ze(C){let V=C.target;V.removeEventListener("dispose",ze),ot(V)}function ot(C){_t(C),J.remove(C)}function _t(C){let V=J.get(C).programs;V!==void 0&&(V.forEach(function($){Se.releaseProgram($)}),C.isShaderMaterial&&Se.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,$,Q,W,me){V===null&&(V=be);let Te=W.isMesh&&W.matrixWorld.determinant()<0,Re=tu(C,V,$,Q,W);te.setMaterial(Q,Te);let Le=$.index,Ne=1;if(Q.wireframe===!0){if(Le=re.getWireframeAttribute($),Le===void 0)return;Ne=2}let Oe=$.drawRange,De=$.attributes.position,Ye=Oe.start*Ne,Je=(Oe.start+Oe.count)*Ne;me!==null&&(Ye=Math.max(Ye,me.start*Ne),Je=Math.min(Je,(me.start+me.count)*Ne)),Le!==null?(Ye=Math.max(Ye,0),Je=Math.min(Je,Le.count)):De!=null&&(Ye=Math.max(Ye,0),Je=Math.min(Je,De.count));let ct=Je-Ye;if(ct<0||ct===1/0)return;tt.setup(W,Q,Re,$,Le);let lt,Ke=Pe;if(Le!==null&&(lt=ee.get(Le),Ke=qe,Ke.setIndex(lt)),W.isMesh)Q.wireframe===!0?(te.setLineWidth(Q.wireframeLinewidth*se()),Ke.setMode(x.LINES)):Ke.setMode(x.TRIANGLES);else if(W.isLine){let Ue=Q.linewidth;Ue===void 0&&(Ue=1),te.setLineWidth(Ue*se()),W.isLineSegments?Ke.setMode(x.LINES):W.isLineLoop?Ke.setMode(x.LINE_LOOP):Ke.setMode(x.LINE_STRIP)}else W.isPoints?Ke.setMode(x.POINTS):W.isSprite&&Ke.setMode(x.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ke.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))Ke.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ue=W._multiDrawStarts,mt=W._multiDrawCounts,$e=W._multiDrawCount,qt=Le?ee.get(Le).bytesPerElement:1,li=J.get(Q).currentProgram.getUniforms();for(let Lt=0;Lt<$e;Lt++)li.setValue(x,"_gl_DrawID",Lt),Ke.render(Ue[Lt]/qt,mt[Lt])}else if(W.isInstancedMesh)Ke.renderInstances(Ye,ct,W.count);else if($.isInstancedBufferGeometry){let Ue=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,mt=Math.min($.instanceCount,Ue);Ke.renderInstances(Ye,ct,mt)}else Ke.render(Ye,ct)};function Qe(C,V,$){C.transparent===!0&&C.side===Ht&&C.forceSinglePass===!1?(C.side=At,C.needsUpdate=!0,qs(C,V,$),C.side=fn,C.needsUpdate=!0,qs(C,V,$),C.side=Ht):qs(C,V,$)}this.compile=function(C,V,$=null){$===null&&($=C),p=We.get($),p.init(V),b.push(p),$.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Q=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let Re=me[Te];Qe(Re,$,W),Q.add(Re)}else Qe(me,$,W),Q.add(me)}),b.pop(),p=null,Q},this.compileAsync=function(C,V,$=null){let Q=this.compile(C,V,$);return new Promise(W=>{function me(){if(Q.forEach(function(Te){J.get(Te).currentProgram.isReady()&&Q.delete(Te)}),Q.size===0){W(C);return}setTimeout(me,10)}O.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Xt=null;function rn(C){Xt&&Xt(C)}function Sl(){kn.stop()}function wl(){kn.start()}let kn=new _h;kn.setAnimationLoop(rn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(C){Xt=C,ie.setAnimationLoop(C),C===null?kn.stop():kn.start()},ie.addEventListener("sessionstart",Sl),ie.addEventListener("sessionend",wl),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(V),V=ie.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,I),p=We.get(C,b.length),p.init(V),b.push(p),oe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Z.setFromProjectionMatrix(oe),H=this.localClippingEnabled,le=ye.init(this.clippingPlanes,H),m=Ee.get(C,y.length),m.init(),y.push(m),ie.enabled===!0&&ie.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&Ga(me,V,-1/0,_.sortObjects)}Ga(C,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ae,ue),j=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,j&&Fe.addToRenderList(m,C),this.info.render.frame++,le===!0&&ye.beginShadows();let $=p.state.shadowsArray;Ie.render($,C,V),le===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,W=m.transmissive;if(p.setupLights(),V.isArrayCamera){let me=V.cameras;if(W.length>0)for(let Te=0,Re=me.length;Te<Re;Te++){let Le=me[Te];Al(Q,W,C,Le)}j&&Fe.render(C);for(let Te=0,Re=me.length;Te<Re;Te++){let Le=me[Te];Tl(m,C,Le,Le.viewport)}}else W.length>0&&Al(Q,W,C,V),j&&Fe.render(C),Tl(m,C,V);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(_,C,V),tt.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],le===!0&&ye.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ga(C,V,$,Q){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){Q&&ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(oe);let Te=ne.update(C),Re=C.material;Re.visible&&m.push(C,Te,Re,$,ce.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let Te=ne.update(C),Re=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ce.copy(C.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ce.copy(Te.boundingSphere.center)),ce.applyMatrix4(C.matrixWorld).applyMatrix4(oe)),Array.isArray(Re)){let Le=Te.groups;for(let Ne=0,Oe=Le.length;Ne<Oe;Ne++){let De=Le[Ne],Ye=Re[De.materialIndex];Ye&&Ye.visible&&m.push(C,Te,Ye,$,ce.z,De)}}else Re.visible&&m.push(C,Te,Re,$,ce.z,null)}}let me=C.children;for(let Te=0,Re=me.length;Te<Re;Te++)Ga(me[Te],V,$,Q)}function Tl(C,V,$,Q){let W=C.opaque,me=C.transmissive,Te=C.transparent;p.setupLightsView($),le===!0&&ye.setGlobalState(_.clippingPlanes,$),Q&&te.viewport(T.copy(Q)),W.length>0&&Xs(W,V,$),me.length>0&&Xs(me,V,$),Te.length>0&&Xs(Te,V,$),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Al(C,V,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Vt(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?Fn:tn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let me=p.state.transmissionRenderTarget[Q.id],Te=Q.viewport||T;me.setSize(Te.z,Te.w);let Re=_.getRenderTarget();_.setRenderTarget(me),_.getClearColor(G),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),j&&Fe.render($);let Le=_.toneMapping;_.toneMapping=_n;let Ne=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),le===!0&&ye.setGlobalState(_.clippingPlanes,Q),Xs(C,$,Q),A.updateMultisampleRenderTarget(me),A.updateRenderTargetMipmap(me),O.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let De=0,Ye=V.length;De<Ye;De++){let Je=V[De],ct=Je.object,lt=Je.geometry,Ke=Je.material,Ue=Je.group;if(Ke.side===Ht&&ct.layers.test(Q.layers)){let mt=Ke.side;Ke.side=At,Ke.needsUpdate=!0,El(ct,$,Q,lt,Ke,Ue),Ke.side=mt,Ke.needsUpdate=!0,Oe=!0}}Oe===!0&&(A.updateMultisampleRenderTarget(me),A.updateRenderTargetMipmap(me))}_.setRenderTarget(Re),_.setClearColor(G,X),Ne!==void 0&&(Q.viewport=Ne),_.toneMapping=Le}function Xs(C,V,$){let Q=V.isScene===!0?V.overrideMaterial:null;for(let W=0,me=C.length;W<me;W++){let Te=C[W],Re=Te.object,Le=Te.geometry,Ne=Q===null?Te.material:Q,Oe=Te.group;Re.layers.test($.layers)&&El(Re,V,$,Le,Ne,Oe)}}function El(C,V,$,Q,W,me){C.onBeforeRender(_,V,$,Q,W,me),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(_,V,$,Q,C,me),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=At,W.needsUpdate=!0,_.renderBufferDirect($,V,Q,W,C,me),W.side=fn,W.needsUpdate=!0,_.renderBufferDirect($,V,Q,W,C,me),W.side=Ht):_.renderBufferDirect($,V,Q,W,C,me),C.onAfterRender(_,V,$,Q,W,me)}function qs(C,V,$){V.isScene!==!0&&(V=be);let Q=J.get(C),W=p.state.lights,me=p.state.shadowsArray,Te=W.state.version,Re=Se.getParameters(C,W.state,me,V,$),Le=Se.getProgramCacheKey(Re),Ne=Q.programs;Q.environment=C.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(C.isMeshStandardMaterial?B:S).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ne===void 0&&(C.addEventListener("dispose",ze),Ne=new Map,Q.programs=Ne);let Oe=Ne.get(Le);if(Oe!==void 0){if(Q.currentProgram===Oe&&Q.lightsStateVersion===Te)return Rl(C,Re),Oe}else Re.uniforms=Se.getUniforms(C),C.onBeforeCompile(Re,_),Oe=Se.acquireProgram(Re,Le),Ne.set(Le,Oe),Q.uniforms=Re.uniforms;let De=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(De.clippingPlanes=ye.uniform),Rl(C,Re),Q.needsLights=iu(C),Q.lightsStateVersion=Te,Q.needsLights&&(De.ambientLightColor.value=W.state.ambient,De.lightProbe.value=W.state.probe,De.directionalLights.value=W.state.directional,De.directionalLightShadows.value=W.state.directionalShadow,De.spotLights.value=W.state.spot,De.spotLightShadows.value=W.state.spotShadow,De.rectAreaLights.value=W.state.rectArea,De.ltc_1.value=W.state.rectAreaLTC1,De.ltc_2.value=W.state.rectAreaLTC2,De.pointLights.value=W.state.point,De.pointLightShadows.value=W.state.pointShadow,De.hemisphereLights.value=W.state.hemi,De.directionalShadowMap.value=W.state.directionalShadowMap,De.directionalShadowMatrix.value=W.state.directionalShadowMatrix,De.spotShadowMap.value=W.state.spotShadowMap,De.spotLightMatrix.value=W.state.spotLightMatrix,De.spotLightMap.value=W.state.spotLightMap,De.pointShadowMap.value=W.state.pointShadowMap,De.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Oe,Q.uniformsList=null,Oe}function Cl(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Bi.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Rl(C,V){let $=J.get(C);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function tu(C,V,$,Q,W){V.isScene!==!0&&(V=be),A.resetTextureUnits();let me=V.fog,Te=Q.isMeshStandardMaterial?V.environment:null,Re=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Yn,Le=(Q.isMeshStandardMaterial?B:S).get(Q.envMap||Te),Ne=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Oe=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),De=!!$.morphAttributes.position,Ye=!!$.morphAttributes.normal,Je=!!$.morphAttributes.color,ct=_n;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ct=_.toneMapping);let lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ke=lt!==void 0?lt.length:0,Ue=J.get(Q),mt=p.state.lights;if(le===!0&&(H===!0||C!==M)){let Tt=C===M&&Q.id===w;ye.setState(Q,C,Tt)}let $e=!1;Q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==mt.state.version||Ue.outputColorSpace!==Re||W.isBatchedMesh&&Ue.batching===!1||!W.isBatchedMesh&&Ue.batching===!0||W.isBatchedMesh&&Ue.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ue.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ue.instancing===!1||!W.isInstancedMesh&&Ue.instancing===!0||W.isSkinnedMesh&&Ue.skinning===!1||!W.isSkinnedMesh&&Ue.skinning===!0||W.isInstancedMesh&&Ue.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ue.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ue.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ue.instancingMorph===!1&&W.morphTexture!==null||Ue.envMap!==Le||Q.fog===!0&&Ue.fog!==me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ye.numPlanes||Ue.numIntersection!==ye.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==Oe||Ue.morphTargets!==De||Ue.morphNormals!==Ye||Ue.morphColors!==Je||Ue.toneMapping!==ct||Ue.morphTargetsCount!==Ke)&&($e=!0):($e=!0,Ue.__version=Q.version);let qt=Ue.currentProgram;$e===!0&&(qt=qs(Q,V,W));let li=!1,Lt=!1,Xi=!1,it=qt.getUniforms(),Nt=Ue.uniforms;if(te.useProgram(qt.program)&&(li=!0,Lt=!0,Xi=!0),Q.id!==w&&(w=Q.id,Lt=!0),li||M!==C){te.buffers.depth.getReversed()?(K.copy(C.projectionMatrix),Vc(K),Gc(K),it.setValue(x,"projectionMatrix",K)):it.setValue(x,"projectionMatrix",C.projectionMatrix),it.setValue(x,"viewMatrix",C.matrixWorldInverse);let Et=it.map.cameraPosition;Et!==void 0&&Et.setValue(x,_e.setFromMatrixPosition(C.matrixWorld)),Y.logarithmicDepthBuffer&&it.setValue(x,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&it.setValue(x,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Lt=!0,Xi=!0)}if(W.isSkinnedMesh){it.setOptional(x,W,"bindMatrix"),it.setOptional(x,W,"bindMatrixInverse");let Tt=W.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),it.setValue(x,"boneTexture",Tt.boneTexture,A))}W.isBatchedMesh&&(it.setOptional(x,W,"batchingTexture"),it.setValue(x,"batchingTexture",W._matricesTexture,A),it.setOptional(x,W,"batchingIdTexture"),it.setValue(x,"batchingIdTexture",W._indirectTexture,A),it.setOptional(x,W,"batchingColorTexture"),W._colorsTexture!==null&&it.setValue(x,"batchingColorTexture",W._colorsTexture,A));let Ot=$.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&ke.update(W,$,qt),(Lt||Ue.receiveShadow!==W.receiveShadow)&&(Ue.receiveShadow=W.receiveShadow,it.setValue(x,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Nt.envMap.value=Le,Nt.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Nt.envMapIntensity.value=V.environmentIntensity),Lt&&(it.setValue(x,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&nu(Nt,Xi),me&&Q.fog===!0&&xe.refreshFogUniforms(Nt,me),xe.refreshMaterialUniforms(Nt,Q,N,F,p.state.transmissionRenderTarget[C.id]),Bi.upload(x,Cl(Ue),Nt,A)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Bi.upload(x,Cl(Ue),Nt,A),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&it.setValue(x,"center",W.center),it.setValue(x,"modelViewMatrix",W.modelViewMatrix),it.setValue(x,"normalMatrix",W.normalMatrix),it.setValue(x,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Tt=Q.uniformsGroups;for(let Et=0,Ha=Tt.length;Et<Ha;Et++){let Nn=Tt[Et];z.update(Nn,qt),z.bind(Nn,qt)}}return qt}function nu(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function iu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,V,$){J.get(C.texture).__webglTexture=V,J.get(C.depthTexture).__webglTexture=$;let Q=J.get(C);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let $=J.get(C);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,$=0){I=C,R=V,E=$;let Q=!0,W=null,me=!1,Te=!1;if(C){let Le=J.get(C);if(Le.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(x.FRAMEBUFFER,null),Q=!1;else if(Le.__webglFramebuffer===void 0)A.setupRenderTarget(C);else if(Le.__hasExternalTextures)A.rebindTextures(C,J.get(C.texture).__webglTexture,J.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let De=C.depthTexture;if(Le.__boundDepthTexture!==De){if(De!==null&&J.has(De)&&(C.width!==De.image.width||C.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(C)}}let Ne=C.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Te=!0);let Oe=J.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Oe[V])?W=Oe[V][$]:W=Oe[V],me=!0):C.samples>0&&A.useMultisampledRTT(C)===!1?W=J.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[$]:W=Oe,T.copy(C.viewport),U.copy(C.scissor),D=C.scissorTest}else T.copy(de).multiplyScalar(N).floor(),U.copy(fe).multiplyScalar(N).floor(),D=ge;if(te.bindFramebuffer(x.FRAMEBUFFER,W)&&Q&&te.drawBuffers(C,W),te.viewport(T),te.scissor(U),te.setScissorTest(D),me){let Le=J.get(C.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,$)}else if(Te){let Le=J.get(C.texture),Ne=V||0;x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,Le.__webglTexture,$||0,Ne)}w=-1},this.readRenderTargetPixels=function(C,V,$,Q,W,me,Te){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){te.bindFramebuffer(x.FRAMEBUFFER,Re);try{let Le=C.texture,Ne=Le.format,Oe=Le.type;if(!Y.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Q&&$>=0&&$<=C.height-W&&x.readPixels(V,$,Q,W,Ve.convert(Ne),Ve.convert(Oe),me)}finally{let Le=I!==null?J.get(I).__webglFramebuffer:null;te.bindFramebuffer(x.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(C,V,$,Q,W,me,Te){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(Re=Re[Te]),Re){let Le=C.texture,Ne=Le.format,Oe=Le.type;if(!Y.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-Q&&$>=0&&$<=C.height-W){te.bindFramebuffer(x.FRAMEBUFFER,Re);let De=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,De),x.bufferData(x.PIXEL_PACK_BUFFER,me.byteLength,x.STREAM_READ),x.readPixels(V,$,Q,W,Ve.convert(Ne),Ve.convert(Oe),0);let Ye=I!==null?J.get(I).__webglFramebuffer:null;te.bindFramebuffer(x.FRAMEBUFFER,Ye);let Je=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await zc(x,Je,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,De),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,me),x.deleteBuffer(De),x.deleteSync(Je),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,$=0){C.isTexture!==!0&&(ni("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let Q=Math.pow(2,-$),W=Math.floor(C.image.width*Q),me=Math.floor(C.image.height*Q),Te=V!==null?V.x:0,Re=V!==null?V.y:0;A.setTexture2D(C,0),x.copyTexSubImage2D(x.TEXTURE_2D,$,0,0,Te,Re,W,me),te.unbindTexture()};let su=x.createFramebuffer(),ru=x.createFramebuffer();this.copyTextureToTexture=function(C,V,$=null,Q=null,W=0,me=null){C.isTexture!==!0&&(ni("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1],V=arguments[2],me=arguments[3]||0,$=null),me===null&&(W!==0?(ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let Te,Re,Le,Ne,Oe,De,Ye,Je,ct,lt=C.isCompressedTexture?C.mipmaps[me]:C.image;if($!==null)Te=$.max.x-$.min.x,Re=$.max.y-$.min.y,Le=$.isBox3?$.max.z-$.min.z:1,Ne=$.min.x,Oe=$.min.y,De=$.isBox3?$.min.z:0;else{let Ot=Math.pow(2,-W);Te=Math.floor(lt.width*Ot),Re=Math.floor(lt.height*Ot),C.isDataArrayTexture?Le=lt.depth:C.isData3DTexture?Le=Math.floor(lt.depth*Ot):Le=1,Ne=0,Oe=0,De=0}Q!==null?(Ye=Q.x,Je=Q.y,ct=Q.z):(Ye=0,Je=0,ct=0);let Ke=Ve.convert(V.format),Ue=Ve.convert(V.type),mt;V.isData3DTexture?(A.setTexture3D(V,0),mt=x.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(A.setTexture2DArray(V,0),mt=x.TEXTURE_2D_ARRAY):(A.setTexture2D(V,0),mt=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,V.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,V.unpackAlignment);let $e=x.getParameter(x.UNPACK_ROW_LENGTH),qt=x.getParameter(x.UNPACK_IMAGE_HEIGHT),li=x.getParameter(x.UNPACK_SKIP_PIXELS),Lt=x.getParameter(x.UNPACK_SKIP_ROWS),Xi=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,lt.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,lt.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Ne),x.pixelStorei(x.UNPACK_SKIP_ROWS,Oe),x.pixelStorei(x.UNPACK_SKIP_IMAGES,De);let it=C.isDataArrayTexture||C.isData3DTexture,Nt=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Ot=J.get(C),Tt=J.get(V),Et=J.get(Ot.__renderTarget),Ha=J.get(Tt.__renderTarget);te.bindFramebuffer(x.READ_FRAMEBUFFER,Et.__webglFramebuffer),te.bindFramebuffer(x.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let Nn=0;Nn<Le;Nn++)it&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,J.get(C).__webglTexture,W,De+Nn),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,J.get(V).__webglTexture,me,ct+Nn)),x.blitFramebuffer(Ne,Oe,Te,Re,Ye,Je,Te,Re,x.DEPTH_BUFFER_BIT,x.NEAREST);te.bindFramebuffer(x.READ_FRAMEBUFFER,null),te.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||J.has(C)){let Ot=J.get(C),Tt=J.get(V);te.bindFramebuffer(x.READ_FRAMEBUFFER,su),te.bindFramebuffer(x.DRAW_FRAMEBUFFER,ru);for(let Et=0;Et<Le;Et++)it?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Ot.__webglTexture,W,De+Et):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Ot.__webglTexture,W),Nt?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Tt.__webglTexture,me,ct+Et):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Tt.__webglTexture,me),W!==0?x.blitFramebuffer(Ne,Oe,Te,Re,Ye,Je,Te,Re,x.COLOR_BUFFER_BIT,x.NEAREST):Nt?x.copyTexSubImage3D(mt,me,Ye,Je,ct+Et,Ne,Oe,Te,Re):x.copyTexSubImage2D(mt,me,Ye,Je,Ne,Oe,Te,Re);te.bindFramebuffer(x.READ_FRAMEBUFFER,null),te.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else Nt?C.isDataTexture||C.isData3DTexture?x.texSubImage3D(mt,me,Ye,Je,ct,Te,Re,Le,Ke,Ue,lt.data):V.isCompressedArrayTexture?x.compressedTexSubImage3D(mt,me,Ye,Je,ct,Te,Re,Le,Ke,lt.data):x.texSubImage3D(mt,me,Ye,Je,ct,Te,Re,Le,Ke,Ue,lt):C.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,me,Ye,Je,Te,Re,Ke,Ue,lt.data):C.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,me,Ye,Je,lt.width,lt.height,Ke,lt.data):x.texSubImage2D(x.TEXTURE_2D,me,Ye,Je,Te,Re,Ke,Ue,lt);x.pixelStorei(x.UNPACK_ROW_LENGTH,$e),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,qt),x.pixelStorei(x.UNPACK_SKIP_PIXELS,li),x.pixelStorei(x.UNPACK_SKIP_ROWS,Lt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Xi),me===0&&V.generateMipmaps&&x.generateMipmap(mt),te.unbindTexture()},this.copyTextureToTexture3D=function(C,V,$=null,Q=null,W=0){return C.isTexture!==!0&&(ni("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Q=arguments[1]||null,C=arguments[2],V=arguments[3],W=arguments[4]||0),ni('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,$,Q,W)},this.initRenderTarget=function(C){J.get(C).__webglFramebuffer===void 0&&A.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){R=0,E=0,I=null,te.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Ba=new Set(["black","red","brown","grey"]);function Sh(i,e){let s=new Uint16Array(524288);for(let o=0;o<256;o++)for(let l=0;l<512;l++){let h=l/512,c=o/256,u=(y,b,_,P)=>Math.exp(-(Math.abs((h-y)/_)**10+Math.abs((c-b)/P)**8)),d=.18+.17*Math.max(0,.5-c),f=.11+.47*Math.max(0,c-.49)+.39*Math.exp(-(((c-.56)*10)**2)),g=c<.5?d:f,v=3.45*u(.185,.66,.077,.122)+1.2*u(.313,.59,.017,.19)+2.5*u(.795,.72,.061,.092),m=2.76*u(.587,.59,.034,.21)+.87*u(.415,.69,.096,.065),p=(o*512+l)*4;s[p]=ki.toHalfFloat(g+v*.94+m),s[p+1]=ki.toHalfFloat(g+v+m*.937),s[p+2]=ki.toHalfFloat(g+v*1.07+m*.845),s[p+3]=ki.toHalfFloat(1)}let r=new hs(s,512,256,Pt,Fn);r.mapping=Di,r.needsUpdate=!0;let a=new zi(i);e.environment=a.fromEquirectangular(r).texture,e.environmentIntensity=.69,a.dispose(),r.dispose()}function wh(i,e,t,n){let s=new Vt(512,512,{minFilter:Ft,depthBuffer:!0}),r=new zt(new k(0,-1,0),5e3);i.clippingPlanes=[r];let a={stoneReflection:{value:null},stoneLevel:{value:-500},stoneSize:{value:new ve},stoneGloss:{value:0}};function o(h){h.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=`varying vec3 stonePos;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 stonePos = (modelMatrix * vec4(transformed,1.)).xyz;`),c.fragmentShader=`varying vec3 stonePos; uniform sampler2D stoneReflection; uniform vec2 stoneSize; uniform float stoneLevel,stoneGloss;
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 float mineral = dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
 roughnessFactor = clamp(roughnessFactor + .048 * (sqrt(mineral)-.24),.095,.32);`).replace("#include <opaque_fragment>",`
 if(stoneGloss>0. && abs(stonePos.y-stoneLevel)<.045){
  vec2 st=gl_FragCoord.xy/stoneSize;
  vec2 px=vec2(1.3*roughnessFactor)/vec2(textureSize(stoneReflection,0));
  vec4 refl=(texture2D(stoneReflection,st+px)+texture2D(stoneReflection,st-px)+texture2D(stoneReflection,st+vec2(px.x,-px.y))+texture2D(stoneReflection,st+vec2(-px.x,px.y)))*.25;
  outgoingLight=outgoingLight*(1.-stoneGloss*refl.a)+stoneGloss*refl.rgb;
 }
 #include <opaque_fragment>`)}}function l(h,c,u,d,f){let g=h.userData.surface;if(a.stoneGloss.value=0,a.stoneReflection.value=null,f||d<.055||d>.945||!Number.isFinite(g))return;let v=Math.min(1,768/Math.max(c,u));s.setSize(Math.max(1,Math.round(c*v)),Math.max(1,Math.round(u*v))),a.stoneSize.value.set(c,u);let m=i.shadowMap.autoUpdate;try{n.visible=!1,h.scale.y=-1,h.position.y=2*g,r.constant=g-.09,i.shadowMap.autoUpdate=!1,i.setRenderTarget(s),i.render(e,t)}finally{i.setRenderTarget(null),i.shadowMap.autoUpdate=m,h.scale.y=1,h.position.y=0,r.constant=5e3,n.visible=!0}a.stoneReflection.value=s.texture,a.stoneLevel.value=g,a.stoneGloss.value=.065+.31*(1-d)**3}return{finish:o,render:l}}var gl=[["A26","Тихий схил","b b - m o","0 0 1 0 1 .93 C.68 .925 .37 1.07 0 .947"],["A27","Вузька романська арка","b b - g o l=r","0 0 1 0 1 .80 C1 1.067 0 1.067 0 .80"],["A28","Арка з уступами","b b - m o",".095 0 .905 0 1 .175 1 .79 .91 .79 .96 .955 Q.50 1.045 .04 .955 .09 .79 0 .79 0 .175"],["A29","Косий верх із плечем","b b - m p",".06 0 .935 0 1 .155 .93 .155 .93 .794 1 .794 .939 .847 1 1 Q.38 .99 0 .914 Q.22 .63 0 .15 .08 .15"],["A30","Хвиля із завуженням","b b - g o v=l",".065 0 .935 0 .88 .109 C1 .215 .905 .54 1 .91 C.64 .886 .39 1.067 0 .965 Q.112 .64 0 .108 .145 .108"],["A31","М’яка корона","b b - m o",".09 0 .91 0 C1 .32 .84 .62 1 .93 Q.83 .92 .5 1 Q.17 .92 0 .93 C.16 .62 0 .32 .09 0"],["A32","Стела з підхватами","b b - r o","0 0 1 0 .90 .12 1 .185 Q.876 .55 1 .923 C.58 .902 .55 1.05 0 .94 Q.124 .55 0 .185 .10 .12"],["A33","Пласка арка з фаскою","b b - g s","0 0 1 0 1 .943 Q.5 1.057 0 .943"],["A34","Овальний верх","g b - g o","0 0 1 0 1 .688 C1 1.104 0 1.104 0 .688"],["A35","Подвійна складка","b b - m o",".125 0 .875 0 1 .135 .921 .16 1 .206 .935 .234 Q.855 .57 1 .919 C.72 .89 .41 1.09 0 .95 Q.145 .57 .065 .234 0 .206 .079 .16 0 .135"],["A36","Вигнутий парус","b b - g p v=r",".07 0 .85 0 Q1 .18 .95 .59 Q1 .978 0 1 C.16 .68 -.04 .57 .04 .23 L.14 .2 0 .128"],["A37","Пряма з канелюрами","b b - m o l=l","0 0 1 0 1 .96 .93 1 .07 1 0 .96"],["D26","Спільна стела з уступами","b b - m o",".07 0 .93 0 .93 .18 1 .18 .97 .93 Q.79 .93 .69 .97 Q.5 1.03 .31 .97 Q.21 .93 .03 .93 0 .18 .07 .18"],["D27","Хвиля з піднятими краями","b b - m o",".06 0 .94 0 Q1 .24 1 .937 C.74 .79 .66 1 .5 1 C.34 1 .26 .79 0 .937 Q0 .24 .06 0"],["D28","Горизонтальна класика","b b - g o","0 0 1 0 1 1 0 1"],["D29","Спільна ліра","b b - m p v=b",".12 0 .88 0 1 .22 Q.925 .54 .945 .902 C.737 .843 .45 1.182 .078 .86 Q.08 .48 0 .22"],["D30","Пологий дах","g b - g o","0 0 1 0 1 .92 Q.81 .918 .5 1 Q.19 .918 0 .92"],["D31","Дві пологі дуги","b b - r o l=b",".045 0 .955 0 1 .17 1 .94 Q.766 1.06 .5 .94 Q.234 1.06 0 .94 0 .17"],["D32","Барокові плечі","b b - m s",".108 0 .892 0 Q1 .12 .98 .56 Q.93 .76 .932 .92 Q.818 .88 .738 .951 Q.50 1.06 .262 .951 Q.182 .88 .068 .92 Q.07 .76 .02 .56 Q0 .12 .108 0"],["D33","Парні стели з прорізом","b b - b o","0 0 1 0 1 .616 .76 .616 .76 .758 1 .758 1 .965 Q.694 1.062 .38 .935 L0 .861"],["C32","Хрест на лівій грані","b b g m o","0 0 1 0 1 .872 C.62 .86 .597 1 .106 1 Q.176 .65 .08 .32 L0 .24 .12 .18"],["C33","Хрест на прямій стелі","b b g g s v=l","0 0 1 0 1 1 0 1"],["G30","Сірий бічний зріз","b b g g o p=q","0 0 1 0 1 .854 Q.36 .92 0 1"],["G31","Червона дуга за стелою","b b r r p v=r",".04 0 .96 0 1 .82 C.57 .8 .49 1 .05 .944 Q.12 .61 .04 0"]],W_=gl.map(i=>i[0]),Th=Object.fromEntries(gl.map(([i,,,e])=>["trad"+i,e]));function Ah(i,e){for(let[t,n,s]of gl)i(t,n,"traditional","trad"+t,s),t==="A27"&&(e[t][3]=[[90,40,8],[110,45,8],[130,52,10]]),t==="D28"&&(e[t][3]=[[55,100,8],[65,120,8],[75,145,10]]),t==="D33"&&(e[t][3]=[[90,100,8],[105,120,10],[120,140,12]])}var Eh=[["C26","Троянди праворуч","b b g b o","Різьблені троянди та хрест на правому краї"],["G26","Багряна вершина","b b r r p v=r,b=r,p=q","Червоне крило, прямокутна рамка та лавка"],["F26","Срібний згин","b b g g o","Хвилясті краї та подвійна світла складка"],["C27","Хрест над плитою","b b - b o v=r,l=l,b=l","Восьмикінцевий хрест і горизонтальна плита"],["C28","Хрест із кіотом","b b - g o v=l,l=r","Високий хрест та овальне обрамлення зі зворотного боку"],["V26","Меморіальна арка","b b g b o f=f,v=b,b=r,p=q","Дві стели під аркою з колонами та центральним хрестом"],["F27","Сувій із хрестом","b b g g o","Різьблений верх і складки біля основи"],["G27","Багряна вершина · медальйон","b b r r p v=r,b=r","Варіант G26 з овальним кіотом на звороті"],["C29","Пелюстка на червоному","b b r r p v=r,l=l,p=q","Хрест зліва, поличка та відкрита квітниця"],["G28","Світле крило","b b g g o v=r,l=l","Сіра вставка з хрестом і чорна стела"],["F28","Картуш із портретом","b b - g s p=o","Фігурна стела з арковою вершиною та закритою плитою"],["F29","Картуш без оздоблення","b b - g s","Чистий силует F28 з гладким зворотом і подвійним цоколем"],["L26","Портик із балюстрадою","b b r r c f=f","Три колони, ступінчастий карниз і точена огорожа"],["C30","Пелюстка з огорожею","b b r r p v=r,l=l,f=f,p=q","Версія C29 з фігурною огорожею та кулями"],["C31","Сірий хрест поруч","b b g b p v=l,l=r,p=q","Окремий хрест ліворуч від прямої стели"],["G29","Хвиля на балясинах","b b g b o v=l,l=r,p=q","Бічна колона й піднята квітниця на точених опорах"]],q_=Eh.map(i=>i[0]);function Ch(i,e){for(let[t,n,s,r]of Eh)i(t,n,"studio","",s),e[t][2]=r,["C27","C28","C31"].includes(t)&&(e[t][3]=[[110,56,10],[140,70,12],[165,80,14]]),["F28","F29"].includes(t)&&(e[t][3]=[[70,72,8],[72,82,10],[82,85,12]]),["V26","L26"].includes(t)&&(e[t][3]=[[115,110,10],[138,135,12],[158,155,14]])}function Rh(i){let e={A:`Плавний зріз|arc
Подільська|crest
Високі плечі|pillar
Низький звід|flat
Подвійний уступ|notch
Гранований верх|facet
Округлені кути|soft
Стрілчастий верх|point
Симетрична хвиля|swell
Східний схил|east
Ліве плече|left
Розкритий звід|valley
Звужена арка|reed`,F:`Перо з обідком|feather inset
Контур ліри|lyre inset
Хвиля з листям|slope willow
Квіткова арка|crest wings
Грань у грані|gem inset
Тюльпан зі стрічкою|tulip belt
Пелюстка у рамі|petal rim
Вузьке вітрило|sail inset
Гранітний лист|willow rim
Крапля з ореолом|drop halo
Лотос у рамці|lotus rim
Книга з крилами|book wings
Різьблений кант|carve inset`,G:`Подільська дуга|arc gravis
Високе плече|pillar backR
Готичний вставний щит|gothic inset
Подвійний схил|east backL
Три вершини|point guard
Хвиля з крилами|slope wings
Червоний уступ|steps backR
Арка з пілонами|round guard
Контрастний уступ|notch inset
Дві пелюстки збоку|petal backL
Фігурне тло|swell backR
Тонка смуга|soft belt
Двоколірний овал|oval inset`,D:`Подвійний купол|pair gothic
Дві корони|pair crest
Парні сходинки|pair steps
Зустрічні схили|pair cut
Два щити|pair shield
Парні обеліски|pair obelisk
Подвійна ліра|pair lyre
Парні арки|pair round
Спільний обрій|pair arc
Дві трапеції|pair trapeze
Парний уступ|pair notch
Дві стріли|pair point
Парні плечі|pair shoulder`,R:`Ряд обелісків|trio obelisk
Три уступи|trio notch
Чотири щити|quad shield
Потрійний обрій|trio arc
Панорама|wall flat
Чотири плечі|quad shoulder
Три куполи|trio crest
Зубчасте склепіння|wall steps
Ряд арок|quad pillar
Три грані|trio facet
Родинна хвиля|wall swell
Чотири вершини|quad point
Три тюльпани|trio tulip`,C:`Хрест біля хвилі|slope sidecross
Хрест на книзі|book topcross
Хрест біля арки|round rightcross
Козацьке завершення|facet highcross
Бічний хрест і сходи|steps sidecross
Хрест в овалі|latin rays
Трилисник у колі|trefoil halo
Хрест над плечима|shoulder topcross
Хрест біля овалу|oval sidecross
Хрест над схилом|flat highcross
Хрест і зріз|east rightcross
Хрест біля щита|shield sidecross
Хрест на постаменті|rect highcross`,K:`Серце з крилами|heart wings
Маленька хмарка|cloud inset
Книга з сердечком|book smallheart
Крила під аркою|round wings
Серце в колі|circle medal
Пелюстка з крилами|petal wings
Серце над книгою|storybook smallheart
Квітка в обрамленні|flower inset
Сонце з крилами|circle wings
Дзвін із серцем|bell smallheart
Крапля з крилами|drop wings
Тихе серце|round medal
Метелик у рамці|butterfly inset`,T:`Крила світла|oval wings
Горизонт|arc sunrise
Хвиля спогадів|slope inset
Арка з листям|flat laurel
Висока брама|pillar guard
Світанок над книгою|book sunrise
Висока грань|point belt
Серце в ореолі|heart halo
Струни|soft line
Два вітрила|sail wings
Тиха течія|swell ripples
Перо на світанку|willow sunrise
Крило над водою|feather ripples`,V:`Щит із шевроном|military chevron
Прапор на граніті|rect flag
Медальйон на щиті|shield medal
Хрест на обеліску|obelisk milcross
Меч і арка|round sword
Полум’я на щиті|military fire
Прапор на щиті|shield flag
Військова відзнака|facet sunbadge
Варта пам’яті|obelisk guard
Стріла і шеврон|point chevron
Хрест захисника|pillar milcross
Лаври на щиті|military laurel
Медальйон на стелі|flat medal`,L:`Купол над аркою|round dome
Класична ніша|round classic
Колона і хвиля|surf one
Фігурна колона|shoulder solomon
Стрілчаста брама|point frame
Ступінчастий двір|steps peak
Здвоєна арка|round double
Колонна книга|book arch
Портик зі щитом|shield teeth
Овальна ніша|oval arch
Дві вежі|gothic tower
Колона зі схилом|east one
Звід над книгою|book step`};for(let[t,n]of Object.entries(e))n.split(`
`).forEach((s,r)=>{let[a,o]=s.split("|"),[l,h=""]=o.split(" "),c=t+(t==="K"?15:13)+"",u;["sidecross","backL","gravis","flag","sword","laurel","willow","line"].includes(h)&&(u=[h==="gravis"?.67:.65,.46,.315,.29]),["rightcross","backR"].includes(h)&&(u=[.337,.44,.32,.28]),["topcross","highcross"].includes(h)&&(u=[.5,.345,.39,.255]),["smallheart","milcross","sunbadge","sunrise"].includes(h)&&(u=[.5,.434,.3,.255]),["fire","chevron","belt","ripples","medal"].includes(h)&&(u=[.5,.55,.31,.267]),["heart","drop","sail","butterfly","feather"].includes(l)&&!u&&(u=[.5,.49,.28,.24]),["latin","trefoil"].includes(l)&&(u=[.5,.345,.24,.25]);let d=h&&l!=="pair"&&l!=="quad"&&l!=="wall"?["r","g","m"][r%3]:"-",f=["b b","b r","g b","b b","b m","r b"][r%6]+" "+d+" "+["g","b","m"][r%3]+" "+["s","c","o","p"][r%4]+" "+(t==="R"?["f=f","b=r","f=k","v=b"][r%4]:["v=r","l=l","","v=l","l=b"][r%5]);i(t+(Number(c.slice(1))+r),a,l,h,f,u)})}var Ih={A:["Класичні","Одинарний"],F:["Фігурні","Фігурний"],G:["Комбіновані","Комбінований"],D:["Подвійні","Подвійний"],R:["Родинні","Родинний комплекс"],C:["З хрестом","З хрестом"],K:["Дитячі","Дитячий"],T:["Для молоді","Для молоді"],V:["Військові","Військовий"],L:["З колонами","Архітектурний"]},Wi={},yl={},Gi=i=>"DR".includes(i[0]),Hi=i=>i[0]==="K",za=i=>i[0]==="T",Ph=i=>i==="G1"||!!Wi[i]?.accent,q0={A:[[80,45,8],[100,50,8],[120,60,8]],F:[[85,50,8],[105,60,10],[125,68,12]],G:[[90,54,8],[110,62,10],[130,72,12]],D:[[65,110,8],[80,130,10],[90,150,12]],R:[[85,145,10],[105,170,12],[120,195,14]],K:[[54,56,8],[66,68,8],[78,80,10]],T:[[100,48,8],[120,56,10],[145,65,12]],V:[[110,60,10],[130,70,12],[150,80,14]],C:[[90,58,8],[115,68,10],[135,78,12]],L:[[100,66,8],[120,76,10],[140,88,12]]},Lh=i=>({h:i[0]==="R"?[75,155]:Gi(i)?[45,120]:Hi(i)?[45,95]:[70,170],w:["V26","L26"].includes(i)?[100,165]:i[0]==="R"?[135,220]:Gi(i)?[90,170]:Hi(i)?[44,96]:i[0]==="L"?[58,105]:[38,85],t:[6,20]});function Dh(i){for(let t in Ih)yl[t]=[];function e(t,n,s,r="",a="",o=null){let l=t[0],h=q0[l],[c,u,d,f,g,v=""]=a.split(" "),m={b:"black",r:"red",g:"grey",m:"brown"},p={stone:m[c]||"black",base:m[u]||"black",tile:m[f]||"grey",cover:{s:"solid",p:"cut",c:"chips",o:"grass"}[g]||"grass"};d&&d!=="-"&&(p.accent=m[d]);for(let y of v.split(",")){let[b,_]=y.split("="),P={v:"vase",a:"shelf",f:"border",l:"lamp",b:"bench",t:"table",p:"portrait",x:"cross",z:"stripe"}[b];P&&(p[P]={l:"left",r:"right",b:"both",o:"oval",q:"rect",f:"fence",k:"low",y:"yes"}[_])}Wi[t]={form:s,detail:r,act:p,zone:o,accent:!!p.accent},i[t]=[n,Ih[l][1],n,h]}e("A1","Пряма стела","rect","","b b - m o"),e("A4","Бічний хрест","slope","crossL","b b g g c v=r",[.61,.49,.42,.38]),e("A5","Фігурна арка","shoulder","","b b - g o"),e("A6","Скошені кути","chamfer","","m m - g s l=l"),e("A7","Півколо","round","","b b - g c x=y"),e("A8","Трапеція","trapeze","","g b - b o v=r"),e("A9","Готичне склепіння","gothic","","b b - m p"),e("A10","Кам’яний щит","shield","","r b - g o"),e("A11","Сходинки","steps","","b b - g s z=y"),e("A12","Діагональний зріз","cut","","b b - m p l=r"),e("F1","Тюльпан","tulip","","b r - g o"),e("F2","Пелюстка","petal","","r b - g c v=l"),e("F3","Вітрило","sail","","b b - g p v=r"),e("F4","Гребінь хвилі","surf","","b g - b o l=l"),e("F5","Ліра","lyre","","m b - g s z=y"),e("F6","Полум’я","flame","","b r - g c"),e("F7","Щит із вирізами","carve","","b b - m p"),e("F8","Краплина","drop","","b g - g c v=r"),e("F9","М’які грані","gem","","r b - g s l=l"),e("F10","Плакуча верба","willow","willow","b b g m o v=r",[.59,.48,.43,.36]),e("F11","Перо","feather","quill","g b b g p",[.59,.49,.39,.33]),e("F12","Лотос","lotus","","b b - m o x=y"),e("G2","Подвійний контур","round","inset","b r r g c v=r"),e("G3","Висока вставка","slope","backR","b b g g s l=l",[.4,.5,.45,.37]),e("G4","Діагональ","cut","slash","b b r g s v=l",[.62,.55,.42,.34]),e("G5","Хвиля в камені","surf","wave","b m m g p",[.54,.6,.42,.29]),e("G6","Дві дуги","round","backL","b r r g o v=l",[.6,.5,.46,.39]),e("G7","Кутова рама","rect","corner","b b g g s l=r"),e("G8","Обрій","shield","belt","g b b m c x=y",[.5,.57,.45,.36]),e("G9","Бічні крила","gothic","wings","b b r g o v=b",[.5,.51,.38,.35]),e("G10","Відкрита книга","book","pages","b r r g p",[.5,.5,.43,.37]),e("G11","Півмісяць","oval","moon","b b g g s",[.59,.51,.39,.34]),e("G12","Вкладена арка","shoulder","inset","b b m g c l=b"),e("D2","Широка дуга","round","","b b - g c v=b"),e("D3","Проріз-хрест","pair","void","b b - m s"),e("D4","Дві плити","pair","split","b b g g s z=y"),e("D5","Дві стели","pair","tulip","b r - g p v=b"),e("D6","Зустріч хвиль","pair","surf","b b - g o"),e("D7","Арки з хрестом","pair","chapel","b b g g s l=b"),e("D8","Розгорнута книга","book","spine","b m m g c"),e("D9","Парні овали","pair","oval","r b - g o v=b"),e("D10","Дві висоти","pair","offset","b b g m p"),e("D11","Серця поруч","pair","heart","b b - g c v=b"),e("D12","Фігурна перемичка","twin","keystone","b r r g s l=l"),e("R1","Три арки","trio","round","b b - g s v=b,f=k"),e("R2","Висока середина","trio","gothic","b r r g p f=f"),e("R3","Родинна книга","trio","book","b b g g o v=b,b=r"),e("R4","Єдина плита","wall","chamfer","b b - m s f=f,l=b"),e("R5","Три хвилі","trio","surf","b b - g c v=b"),e("R6","Центральний хрест","trio","cross","b b r g s f=k,v=b"),e("R7","Ступінчастий комплекс","trio","steps","b m m g o f=f,b=l"),e("R8","Чотири стели","quad","round","b b - m s v=b"),e("R9","Аркада","quad","gothic","b b g g p f=k,l=b"),e("R10","Високі крила","trio","wings","b b r g o f=f,v=b"),e("R11","Спільне склепіння","wall","round","b g - b c b=r,t=r"),e("R12","Родинний триптих","trio","frame","g b b g s f=k,v=b"),e("C1","Прямий хрест","latin","","b b - g o v=r",[.5,.36,.19,.25]),e("C2","Хрест із розширенням","patee","","g b - g s l=l",[.5,.36,.2,.25]),e("C3","Трилисник","trefoil","","b b - m c v=l",[.5,.34,.18,.24]),e("C4","Хрест на арці","round","topcross","b b r g p",[.5,.34,.47,.29]),e("C5","Хрест і вітрило","sail","sidecross","b b g g s v=r",[.66,.47,.31,.33]),e("C6","Хрест у колі","latin","halo","b b m g c",[.5,.31,.18,.2]),e("C7","Хрест із фаскою","flared","rim","b r r g o",[.5,.36,.17,.22]),e("C8","Хрест на щиті","shield","highcross","b b g m s",[.5,.35,.47,.29]),e("C9","Арка з хрестом","gothic","frontcross","g b b g p",[.5,.33,.41,.25]),e("C10","Кам’яна каплиця","steps","topcross","r b b g c v=r",[.5,.33,.5,.27]),e("C11","Хрест і плече","cut","rightcross","b r r g o",[.32,.45,.38,.35]),e("C12","Хрест із круглим тлом","patee","rays","b b g g s l=b",[.5,.33,.2,.24]),e("K2","Метелик","butterfly","body","g b r g p",[.5,.42,.28,.22]),e("K4","Серце в рамці","heart","inset","b r r g c v=l",[.5,.56,.37,.31]),e("K7","Хмаринка","cloud","","g b - b o v=l",[.5,.47,.4,.32]),e("K8","Маленька книга","storybook","pages","b g r g c",[.5,.48,.42,.36]),e("K9","Два крила","angel","lines","g b b g s",[.5,.43,.28,.28]),e("K10","Квітка","flower","","r b - g c",[.5,.5,.36,.36]),e("K11","Сонечко","sun","rays","g b m g o",[.5,.5,.39,.35]),e("K12","Серце під аркою","round","smallheart","g g r b s",[.5,.4,.4,.34]),e("K13","Тихий місяць","oval","moon","b b g g c l=l",[.6,.42,.33,.31]),e("K14","Дзвіночок","bell","","r b - g o",[.5,.48,.39,.37]),e("T2","Особистий знак","chamfer","medal","b b g g s p=q",[.5,.56,.56,.5]),e("T3","Крило й серце","feather","wingheart","b b r g p",[.52,.594,.42,.3]),e("T4","Портрет під склом","round","rails","b b g g s p=q,l=r",[.5,.55,.63,.61]),e("T5","Широке серце","heart","rim","b b g g p",[.5,.58,.34,.31]),e("T6","Висока хвиля","slope","line","b b r g c p=o",[.55,.55,.47,.38]),e("T7","Світанок","gothic","sunrise","b g m g o p=o",[.5,.54,.51,.41]),e("T8","Стела з обрамленням","cut","inset","b b g g s p=q",[.5,.5,.6,.48]),e("T9","Дві пелюстки","drop","petalL","b r r g p",[.57,.48,.35,.29]),e("T10","Смуга світла","rect","siderail","b b g m s p=q",[.57,.54,.54,.61]),e("T11","Тиха вода","lyre","ripples","g b b g c p=o",[.5,.54,.45,.35]),e("T12","Високе вітрило","sail","foot","b m m g o",[.52,.52,.43,.29]),e("V1","Козацький хрест","patee","inset","b b g g s",[.5,.32,.18,.25]),e("V2","Щит честі","military","shieldrim","b b g g c l=b",[.5,.55,.48,.36]),e("V3","Обеліск","obelisk","sunbadge","b b g m s v=l",[.5,.49,.43,.4]),e("V4","Прапор","slope","flag","b b g g p",[.61,.452,.4,.32]),e("V5","Шеврон","chamfer","chevron","g b b g s p=o",[.5,.58,.47,.35]),e("V6","Пам’ятний знак","steps","milcross","b g g g o",[.5,.43,.48,.35]),e("V7","Почесна варта","military","guard","b b m g s v=b",[.5,.55,.43,.33]),e("V8","Вічний вогонь","cut","fire","b b r g c",[.5,.586,.4,.245]),e("V9","Щит і меч","shield","sword","b b g g s",[.61,.49,.39,.37]),e("V10","Лаврова гілка","round","laurel","b b g g p p=o",[.55,.57,.45,.4]),e("V11","Хрест над щитом","military","topcross","g b b g c",[.5,.36,.39,.26]),e("V12","Стяг і хрест","rect","banner","b b g g s f=k",[.52,.44,.45,.35]),e("L1","Доричний портик","rect","classic","b b g g s v=b"),e("L2","Дві колони","round","round","b b r g c"),e("L3","Гострий фронтон","rect","peak","g b b g p"),e("L4","Капітель","chamfer","step","b m m g o v=r"),e("L5","Портал","rect","frame","b b g g s"),e("L6","Колона з кільцями","slope","solomon","b b r g p"),e("L7","Купол","rect","dome","b g g g c"),e("L8","Асиметричний портик","cut","one","b b m g s v=r"),e("L9","Кам’яна ніша","gothic","arch","b b g m o"),e("L10","Подвійна колона","shield","double","g b b g s l=l"),e("L11","Зубчастий карниз","rect","teeth","b b r g c"),e("L12","Східчастий портал","steps","tower","b b g g p v=l"),Rh(e),Ch(e,i),Ah(e,i),i.T5[3]=[[70,68,8],[77,78,10],[82,85,12]];for(let t of Object.keys(i))yl[t[0]].push(t);for(let t of Object.values(yl))t.sort((n,s)=>+n.slice(1)-Number(s.slice(1)))}var Uh=2*Math.PI;function _l(){let i=[],e=[];function t(s,r,a){let o=i.length/3;for(let l=0;l<=r;l++)for(let h=0;h<=s;h++){i.push(...a(h/s,l/r));let c=o+l*(s+1)+h;h&&l&&e.push(c-s-2,c-s-1,c,c-s-2,c,c-1)}}function n(){let s=new gt;return s.setAttribute("position",new et(i,3)),s.setIndex(e),s.computeVertexNormals(),s}return{grid:t,finish:n}}function Fh(i,e,t,n,s,r,a,o){let l=Math.cos(s),h=Math.sin(s);i.grid(14,32,(c,u)=>{let d=2*c-1,f=Math.sin(Math.PI*(.003+.994*u))**.81,g=a*d*f*(.966+.034*Math.cos(16*Math.PI*u)),v=r*u,m=1-Math.abs(d),p=Math.cos(12*Math.PI*(u-.146*Math.abs(d))),y=n+o*f*(.19+.57*m+.16*Math.exp(-100*d*d)+.039*p);return[e+l*v+h*g,t+h*v-l*g,y]})}function kh(i,e,t,n,s,r){let a=_l();for(let o=0;o<9;o++){let l=o/9,h=.85*Math.sin(l*3.8),c=l*r;for(let u of[-1,1])Fh(a,h,c,-.05,Math.PI/2+u*(.39+.32*Math.sin(l*3)),r*.161,r*.029,r*.025)}a.grid(8,48,(o,l)=>[.85*Math.sin(l*3.8)+.53*(o-.5),r*l,.27*Math.sin(o*Math.PI)]),i(a.finish(),"Carved leaves",e,t,n,s)}function Vs(i,e,t,n,s,r,a){let o=_l(),l=_l();for(let c of[r,r+.66,r+Math.PI-.14])Fh(l,.29*s*Math.cos(c),.29*s*Math.sin(c),-.08,c,1.43*s,.36*s,.22*s);i(l.finish(),"Rose leaves",a,e,t,n);let h=r;for(let[c,u,d,f]of[[8,.32,1,.28],[7,.225,.808,.411],[6,.141,.624,.49],[5,.072,.46,.54],[4,.028,.32,.57],[3,.008,.18,.59],[2,0,.088,.606]]){for(let g=0;g<c;g++){let v=h+Uh*g/c,m=d*(.97+.039*Math.cos(v*5.4));o.grid(16,8,(p,y)=>{let b=1-2*p,_=1-b*b,P=.18*y+.14*Math.sin(Math.PI*y),R=v+b*(.74+.37*y)*Uh/c*.73+P,E=y*y,I=u+(m-u)*(.21*y+.79*E)*(.71+.295*_+.042*Math.sin(6*b+v)),w=f*Math.sin(y*2.15)*(.53+.485*_+.062*Math.sin(v+6*b))+.034*b*y-.05*(1-y);return[s*I*Math.cos(R),s*I*Math.sin(R),s*w]})}h+=2.39996}i(o.finish(),"Rose petals",a,e,t,n)}var Nh=Math.PI,Oh={...Th,studioRise:".14 0 1 0 1 1 C.55 1 .48 .86 0 .817 0 .15 Q.14 .10 .14 0",studioCrest:"0 0 .82 0 Q.82 .08 1 .15 1 .879 C.44 .91 .4 1 0 1",studioSlant:"0 .53 1 0 1 .47 0 1",studioArch:"0 0 C0 .55 .22 1 .5 1 C.78 1 1 .55 1 0",studioShield:".11 0 .89 0 C1 .08 1 .15 .93 .49 Q.88 .71 1 .78 Q.93 .8 .91 .89 C.74 .89 .69 1 .5 1 C.31 1 .26 .89 .09 .89 Q.07 .8 0 .78 Q.12 .71 .07 .49 C0 .15 0 .08 .11 0",studioBend:".13 0 .92 0 1 .17 .94 .235 C1 .38 .88 .65 1 .95 C.65 1.08 .62 .93 0 .88 C-.06 .6 .2 .67 .04 .17",studioScroll:".12 0 .87 0 .96 .14 .93 .18 1 .22 .95 .26 C1 .39 .89 .71 .96 .94 C.7 1.1 .54 .92 0 .96 C.1 .72 .01 .48 .1 .29 L.06 .24 .1 .2 .04 .15",studioFold:"0 0 Q.78 .21 1 1 L.96 .57 Q.8 .06 0 0",studioWave:".17 0 1 0 1 .91 C.63 .93 .48 1.06 .11 .966 L.11 .52 0 .49 .075 .433 .03 .407 .11 .355 Q-.06 .2 .17 0",studioPetal:".5 0 Q1.54 .46 0 1 L.12 .901 Q.83 .46 .5 0",arc:"0 0 1 0 1 .76 Q.53 1.13 0 .94",crest:"0 0 1 0 1 .8 C.75 .8 .82 1 .5 1 C.18 1 .25 .8 0 .8",pillar:"0 0 1 0 1 .72 .86 .72 .86 .94 Q.5 1.06 .14 .94 .14 .72 0 .72",flat:"0 0 1 0 1 .88 Q.5 1.12 0 .88",notch:"0 0 1 0 1 .67 .9 .67 .9 .86 .75 1 .25 1 .1 .86 .1 .67 0 .67",facet:"0 0 1 0 1 .65 .84 .89 .5 1 .16 .89 0 .65",soft:"0 0 1 0 1 .82 Q1 1 .8 1 .2 1 Q0 1 0 .82",point:"0 0 1 0 1 .66 .5 1 0 .66",swell:"0 0 1 0 1 .92 Q.8 .8 .65 .95 Q.5 1.05 .35 .95 Q.2 .8 0 .92",east:"0 0 1 0 1 .7 .28 1 0 1",left:"0 0 1 0 1 1 .43 1 Q.34 .78 0 .78",valley:"0 0 1 0 1 1 Q.5 .68 0 1",reed:".12 0 .88 0 1 .78 C1 1.07 0 1.07 0 .78",rect:"0 0 1 0 1 1 0 1",shoulder:"0 0 1 0 1 .77 .91 .77 Q.78 .77 .78 .89 Q.5 1.11 .22 .89 Q.22 .77 .09 .77 0 .77",chamfer:"0 0 1 0 1 .84 .79 1 .21 1 0 .84",round:"0 0 1 0 1 .735 C1 1.085 0 1.085 0 .735",trapeze:".15 0 .85 0 1 1 0 1",gothic:"0 0 1 0 1 .65 Q1 .86 .5 1 Q0 .86 0 .65",shield:".09 0 .91 0 1 .88 .5 1 0 .88",steps:"0 0 1 0 1 .8 .87 .8 .87 .90 .71 .90 .71 1 .29 1 .29 .90 .13 .90 .13 .8 0 .8",cut:"0 0 1 0 1 1 0 .78",slope:"0 0 1 0 1 .98 C.7 1.1 .29 .71 0 .82",tulip:".1 0 .9 0 C.7 .43 .99 .82 1 .96 Q.8 .91 .68 .92 L.5 1 .32 .92 Q.2 .91 0 .96 C.01 .82 .30 .43 .1 0",petal:".22 0 .73 0 C1.2 .4 1.02 .78 .69 1 C.12 .89 -.23 .48 .22 0",sail:"0 0 .95 0 Q.69 .40 1 1 C.33 .9 -.07 .6 0 0",surf:".07 0 .9 0 Q.76 .31 1 .79 C.42 .78 .58 1.17 0 .94 Q.18 .49 .07 0",lyre:"0 0 1 0 1 .07 Q.62 .33 .99 .9 Q.76 1.11 .5 .94 Q.24 1.11 .01 .9 Q.38 .33 0 .07",flame:".21 0 .76 0 C1.08 .32 1.01 .48 .99 .69 Q.93 .63 .86 .62 C.96 .81 .74 .93 .49 1 C.58 .77 .02 .79 .07 .46 L0 .53 Q-.04 .24 .21 0",carve:".02 0 .98 0 .92 .13 Q.76 .19 .94 .30 L1 .74 Q.77 .81 .97 .92 Q.50 1.09 .03 .92 Q.23 .81 0 .74 L.06 .30 Q.24 .19 .08 .13 L.02 0",drop:".34 0 .66 0 C1.37 .22 .82 .78 .50 1 C.18 .78 -.37 .22 .34 0",gem:".20 0 .80 0 1 .24 .94 .82 .64 1 .2 .9 0 .69 0 .16",willow:".09 0 .97 0 Q.85 .24 .98 .68 C1.09 1.10 .52 1.08 .11 .84 Q-.08 .25 .09 0",feather:".14 0 .64 0 Q.88 .11 .95 .36 L.83 .32 Q1 .49 1 .83 L.6 1 C.08 .85 -.01 .5 .14 0",lotus:".11 0 .89 0 Q.84 .50 1 .85 Q.86 .84 .79 .77 Q.71 .89 .5 1 Q.29 .89 .21 .77 Q.14 .84 0 .85 Q.16 .50 .11 0",oval:".315 0 .685 0 C1.18 .22 1.08 1 .5 1 C-.08 1 -.18 .22 .315 0",storybook:"0 .07 .11 .01 .44 .05 .5 0 .56 .05 .89 .01 1 .07 1 .87 .91 .83 .86 1 .54 .91 .5 .83 .46 .91 .14 1 .09 .83 0 .87",book:"0 0 .43 .025 .50 0 .57 .025 1 0 1 .92 Q.74 1.07 .50 .87 Q.26 1.07 0 .92",twin:"0 0 1 0 1 .77 Q.88 1.16 .58 .84 L.5 1 .42 .84 Q.12 1.16 0 .77",heart:".45 0 .55 0 C.68 .14 1 .35 1 .69 C1 1.03 .68 1.12 .50 .86 C.32 1.12 0 1.03 0 .69 C0 .35 .32 .14 .45 0",latin:".32 0 .68 0 .68 .60 1 .60 1 .77 .68 .77 .68 1 .32 1 .32 .77 0 .77 0 .6 .32 .6",flared:".22 0 .78 0 .65 .12 .65 .57 .85 .57 1 .51 1 .82 .85 .76 .65 .76 .65 .9 .78 1 .22 1 .35 .9 .35 .76 .15 .76 0 .82 0 .51 .15 .57 .35 .57 .35 .12",patee:".18 0 .82 0 Q.66 .3 .65 .59 Q.84 .59 1 .51 L1 .87 Q.81 .77 .65 .77 Q.65 .91 .8 1 L.2 1 Q.35 .91 .35 .77 Q.19 .77 0 .87 L0 .51 Q.16 .59 .35 .59 Q.34 .3 .18 0",trefoil:".31 0 .69 0 .66 .58 .83 .58 C.88 .52 1 .55 .96 .63 C1.1 .64 1.1 .73 .96 .74 Q.98 .85 .83 .78 L.66 .78 .66 .86 C.79 .9 .66 .99 .59 .94 Q.5 1.09 .41 .94 C.34 .99 .21 .9 .34 .86 L.34 .78 .17 .78 Q.02 .85 .04 .74 C-.1 .73 -.1 .64 .04 .63 C0 .55 .12 .52 .17 .58 L.34 .58",butterfly:".4 0 .6 0 .6 .11 C.89 -.18 1.05 .31 .78 .4 C1.35 1.35 .75 1.03 .5 .63 C.25 1.03 -.35 1.35 .22 .4 C-.05 .31 .11 -.18 .4 .11",cloud:".17 0 .83 0 .83 .22 C1.12 .24 1.03 .69 .86 .65 C.98 .91 .67 1.12 .53 .93 Q.17 1.1 .17 .74 C-.1 .77 -.04 .25 .17 .27",angel:".36 0 .64 0 Q1 .12 .94 .48 L.81 .41 Q1 .56 .99 .73 L.83 .61 Q1 .8 1 1 Q.57 .91 .50 .62 Q.43 .91 0 1 Q0 .8 .17 .61 L.01 .73 Q0 .56 .19 .41 L.06 .48 Q0 .12 .36 0",bell:"0 0 1 0 1 .1 C.72 .3 1 .91 .6 .9 Q.5 1.1 .4 .9 C0 .91 .28 .3 0 .1",military:".18 0 .82 0 Q1 .15 1 .34 L1 .84 .50 1 0 .84 0 .34 Q0 .15 .18 0",obelisk:"0 0 1 0 .8 .89 .5 1 .2 .89",void:"0 0 .96 0 .96 .54 .56 .54 .56 .69 .96 .69 .96 1 .2 .92 0 .78",corner:"0 0 1 0 1 .16 .24 .16 .24 1 0 1",chevron:"0 1 .5 .46 1 1 1 .58 .5 0 0 .58",blade:".5 0 .68 .15 .68 .79 1 .79 1 .84 .62 .84 .62 .95 .73 1 .27 1 .38 .95 .38 .84 0 .84 0 .79 .32 .79 .32 .15",triangle:"0 0 1 0 .5 1",slash:"0 0 1 0 0 1",wave:"0 0 1 0 1 .38 C.65 .25 .29 1 0 .76",wing:"0 0 1 0 1 .75 Q.5 1 0 1 Q.32 .42 0 0",moon:".65 0 1 .1 C.12 .18 .04 .75 .96 1 C-.1 .97 -.56 .3 .65 0",featherline:"0 0 1 1 .12 .25",roof:"0 0 1 0 1 .25 .5 1 0 .25",dome:"0 0 1 0 C.96 .58 .73 .6 .50 1 C.27 .60 .04 .58 0 0",banner:"0 0 .5 .20 1 0 1 1 0 1"},vl=new Map;function Y0(i){if(Array.isArray(i))return i;if(vl.has(i))return vl.get(i);let e=[];if(["flower","sun","circle"].includes(i)){let t=96;for(let n=0;n<t;n++){let s=Nh/2+n*2*Nh/t,r=i==="flower"?.88+.12*Math.cos(8*s):i==="sun"?.89+.11*Math.cos(12*s):1;e.push([r*Math.cos(s),r*Math.sin(s)])}}else{if(!Oh[i])throw Error("Missing profile "+i);let t=Oh[i].replace(/([LQC])/g," $1 ").trim().split(/\s+/),n=()=>[+t.shift(),+t.shift()];for(;t.length;){let s=t[0];if(!["C","Q","L"].includes(s)){e.push(n());continue}if(t.shift(),s==="L"){e.push(n());continue}let r=e.at(-1),a=n(),o=n(),l=s==="C"?n():null,h=l?22:14;for(let c=1;c<=h;c++){let u=c/h,d=1-u;e.push([0,1].map(f=>l?d**3*r[f]+3*d*d*u*a[f]+3*d*u*u*o[f]+u**3*l[f]:d*d*r[f]+2*d*u*a[f]+u*u*o[f]))}}}Math.hypot(...e[0].map((t,n)=>t-e.at(-1)[n]))<1e-5&&e.pop();for(let t=0;t<2;t++){let n=Math.min(...e.map(r=>r[t])),s=Math.max(...e.map(r=>r[t]));for(let r of e)r[t]=(r[t]-n)/(s-n)}return vl.set(i,e),e}function Bh(i,e,{add:t,solid:n,box:s,turn:r,bottom:a,head:o,rod:l,bead:h}){let{id:c,h:u,w:d,t:f,stone:g,base:v,accent:m=v}=e,{form:p,detail:y}=i,b=o+f/2,_=[],P=0;function R(T=.5,U=.52,D=.46,G=.36,X=P){_.push({x:T,y:U,pw:D,ph:G,z:X})}function E(T,U,D=0,G=0,X=1,L=1,F=f,N=o,ae=!1,ue="Stele"){let de=Math.min(["latin","flared","trefoil","patee"].includes(T)?1.02:.66,F*.26,X*d*.05,L*u*.055),fe=Y0(T).map(([H,K])=>[(D-.5)*d+de+(ae?1-H:H)*(X*d-de*2),de+G*u+K*(L*u-2*de)]),ge=n(fe,F,de);ge.computeBoundingBox();let Z=ge.boundingBox.min.clone(),le=ge.boundingBox.max.clone();ge.translate(-Z.x,-Z.y,0),ge.scale(X*d/(le.x-Z.x),L*u/(le.y-Z.y),1),t(ge,ue,U,(D-.5)*d,a+G*u,N)}let I=(T,U,D,G,X,L,F=1.6,N=0,ae=!1)=>E(T,U,D,G,X,L,F,b+N+F/2-.022,ae,"Relief"),w=(T,U,D,G,X,L=1.6,F=0)=>I("rect",T,U,D,G,X,L,F),M=(T,U,D,G,X,L=.35,F=0)=>l(T,[(U-.5)*d,a+D*u,b+F],[(G-.5)*d,a+X*u,b+F],L);if(p==="traditional"){if(c==="D33")for(let T=0;T<2;T++)E(y,g,T*.539,0,.461,1,f,o,!!T),R(T?.79:.21,.465,.26,.409);else if(c[0]==="D"){E(y,g);for(let T of[.261,.739])R(T,.494,.297,.47)}else if(c[0]==="C"){let T=c==="C32",U=T?.165:.823;E(y,g,0,0,1,T?.943:1),T&&(E("rect",g,.114,.43,.102,.57),E("rect",g,0,.846,.341,.068)),w(m,U-.033,T?.39:.552,.066,T?.604:.396,1),w(m,U-.151,T?.855:.827,.302,.044,1.14),R(T?.593:.407,.495,.448,.46)}else if(c==="G30")E(y,g,.205,0,.795,.91),E("east",m,0,0,.204,1,f+1,o,!0),R(.596,.463,.505,.488);else if(c==="G31")E("flat",m,.04,0,.96,1,f*.59,o-.795*f),E(y,g,0,0,.903,.929),R(.446,.461,.445,.436);else{if(E(y,g),c==="A33"&&I(y,g,.034,.014,.932,.966,1.1),c==="A37")for(let T of[.065,.104,.896,.935])w("grey",T-.006,.036,.012,.903,.27);R(.5,.5,.5,.467,c==="A33"?1.08:0)}return _}if(p==="studio"){let D=function(L,F,N,ae,ue,de=.6){w(ue,L-N*.077,F,N*.154,ae,de),w(ue,L-N*.5,F+ae*.69,N,ae*.091,de+.08),I("circle",ue,L-N*.122,F+ae*.735-N*d*.122/u,N*.244,N*d*.244/u,.27,de+.06)},G=function(L,F,N,ae){for(let[ue,de]of[[1,"grey"],[.94,g],[.86,"grey"],[.83,g]])E("circle",de,L-ue*N/2,F-ue*ae/2,ue*N,ue*ae,.32,o-f/2-.16-(1-ue)*5)},X=function(L,F,N,ae,ue,de){for(let fe=0;fe<de;fe++)r("Turned column",ue,(L-.5)*d,a+(F+fe*N/de)*u,o,[[0,0],[1,0],[1,.09],[.65,.17],[.96,.4],[1,.58],[.62,.83],[1,.91],[1,1],[0,1]].map(([ge,Z])=>[ge*ae*d,Z*u*N/de]),24)},T="studioWave",U=g==="grey"?"black":"grey";if(["G26","G27","G28"].includes(c)){let L=c==="G28"?.71:.65;E("studioRise",g,0,0,L,.925),E("studioCrest",m,L,0,1-L,1,f+.8),D((1+L)/2,.65,.13,.23,"gold",.98),c==="G27"&&G(.32,.44,.55,.57),R(L/2,.49,L*.67,.51)}else if(["C27","C28"].includes(c)){let L=c==="C27"?.28:.26,F=c==="C27"?1:-1;E("rect",g,.02,0,.96,L),E("rect",g,.39,L,.22,1-L),E("rect",g,.05,.635,.9,.09),E("rect",g,.16,.825,.68,.085),E("studioSlant",g,.16,.369,.68,.145,f+.1,o,F<0),c==="C28"?G(.5,.13,.52,.245):D(.5,.52,.33,.23,U),R(.5,L*.57,.53,L*.57)}else if(c==="C31")E("rect",g,.395,0,.605,.74),E("rect",m,.21,0,.11,1),E("rect",m,0,.775,.54,.065),E("studioSlant",m,.15,.235,.24,.21),R(.695,.416,.42,.45);else if(c==="V26"){for(let L of[0,1]){let F=L?.946:.054;E("rect",g,L?.596:.111,0,.293,.693);for(let N of[0,.596])E("rect",g,F-.046,N,.092,.097,f+.4);X(F,.097,.499,.041,m,5)}E("rect",m,0,.693,1,.034,f+5),E("studioArch",g,.18,.727,.64,.273),I("studioArch",m,.26,.727,.48,.207,.65),E("rect",g,.47,0,.06,.33),E("rect",m,.477,.33,.046,.29),E("rect",m,.418,.492,.164,.062);for(let L of[.474,.5,.526])M("gold",L,.783,L,.86,.54,.9);M("gold",.474,.805,.5,.78,.55,.9),M("gold",.5,.78,.526,.805,.55,.9),R(.258,.39,.244,.48),R(.742,.408,.232,.392)}else if(c==="L26"){E("rect",g,.284,0,.432,.915);for(let L of[.09,.796,.931]){r("Shaft",m,(L-.5)*d,a+.05*u,o,[[0,0],[.055*d,0],[.055*d,.82*u],[0,.82*u]],32);for(let F of[0,.87])E("rect",g,L-.066,F,.132,.05,f+3)}for(let L=0;L<3;L++)E("rect",m,.02-L*.01,.916+L*.028,.96+L*.02,.028,f+4+L*4);R(.5,.49,.34,.58)}else if(["F28","F29"].includes(c))E("studioShield",g),c==="F28"&&(I("studioShield",U,.01,.01,.98,.98,.6),I("studioShield",g,.026,.014,.948,.946,.7,.59),D(.81,.55,.12,.24,U,1.8)),R(.5,.54,.44,.54,c==="F28"?1.26:0);else if(c==="F26"||c==="F27"||c==="G29"){let L=c==="F27",F=c==="G29",N=F?.775:1;E(L?"studioScroll":"studioBend",g,0,0,N,F?.92:1,f,o,L),F?(E("studioCrest",m,N,0,1-N,1),D(.886,.72,.125,.23,"gold")):D(L?.158:.8,L?.66:.77,.22,L?.32:.17,m);for(let ae=0;ae<(L?3:2);ae++)I("studioFold",m,.066,.15+ae*.036,N-.132,.103,.58+ae*.12,0,L);L&&(I("circle",m,.323,.142,.115,.06,1.05),I("circle",g,.343,.152,.075,.04,.5,1)),R(N*.51,.558,N*.53,.335)}else{let L=c==="C26",F=N=>L?1-N:N;E(T,g,L?0:.1,0,.9,.98,f,o,L),E("rect",g,F(.164)-.063,.31,.126,.69),E("rect",g,L?.596:0,.84,.404,.064),D(F(.164),.418,.369,.575,"frost",.89),w(g,F(.164)-.019,.431,.038,.548,1.08),w(g,F(.164)-.156,.824,.312,.034,1.14);for(let N=0;N<3;N++)I("studioPetal",N===1?U:g,L?.61+N*.035:.035+N*.035,.001,.32-N*.07,.51-N*.045,1.1,N*1.04,L);L&&(Vs(t,-.169*d,a+u*.887,b,Math.min(d*.126,u*.088),-.14,"frost"),Vs(t,.31*d,a+u*.438,b+.45,Math.min(d*.123,u*.087),1.93,"frost")),R(F(.615),.53,.48,.493)}return _}if(p==="pair"){for(let T=0;T<2;T++){let U=y==="chapel"?.2:y==="void"?.058:.05,D=(1-U)*.5,G=y==="offset"&&!T?.77:y==="chapel"?.81:1,X={offset:"chamfer",chapel:"round",split:"cut"}[y]||y;E(X,y==="offset"&&!T?m:g,T*(1-D),0,D,G,f,o,!!T),y==="void"?R(T?.83:.17,.445,.187,.3):R(T?1-D/2:D/2,.51*G,D*.56,(X==="heart"?.31:.37)*G)}if(y==="split")for(let T of[.02,.95])w(m,T,.03,.03,.68,1.9);y==="chapel"&&E("latin",m,.407,0,.186,1,f+.55)}else if(p==="trio"||p==="quad"){let T=p==="trio"?3:4,U=(1-(T-1)*.025)/T;for(let D=0;D<T;D++){let G=D===1&&T===3,X=y==="wings"?G?.73:1:T===4?D===1||D===2?1:.87:G?1:y==="surf"?.91:y==="cross"?.75:.84,L={wings:G?"gothic":"sail",cross:G?"latin":"round",frame:"chamfer"}[y]||y,F=D*(U+.025);E(L,G&&i.accent&&y!=="frame"?m:g,F,0,U,X,f,o,D===0&&y==="wings"),y==="frame"&&I("chamfer",m,F+.02,.04,U-.04,X-.09,2),L==="sail"?R(F+U*.5,.415*X,.44*U,X*.31):(y!=="cross"||!G)&&R(F+U*.5,.53*X,.62*U,X*.36,y==="frame"?2:0)}}else if(p==="wall"){E(y,g);for(let T of[1/3,2/3])w("gold",T-.002,.1,.004,.65,.27);for(let T of[1/6,.5,5/6])R(T,.51,.22,.38)}else if(c[0]==="L"){let T=["round","arch"].includes(y),U=["one","solomon"].includes(y),D=["frame","tower"].includes(y),G=U?.255:.148,X=U?.745:.704,L=T||U?1:["peak","dome"].includes(y)?.79:.865;E(p,g,G,0,X,L);for(let F of U?[0]:[0,1]){let N=U?.125:F?.91:.09,ae=(N-.5)*d,ue=U?y==="one"?.79:.94:T?.73:L,de=U?.239:.178,fe=d*de*.34;if(D)E("rect",m,N-de/2,0,de,ue,f+2),y==="tower"&&E("rect",v,N-de*.31,0,de*.62,ue+.07,f+4);else{for(let ge of y==="double"?[-1,1]:[0]){let Z=fe*(ge?.59:1),le=(ue-.15)*u;r("Column",m,ae+ge*fe*.66,a+.075*u,o,[[0,0],[Z*1.14,0],[Z*1.14,.04*le],[Z*.9,.075*le],[Z*.82,.9*le],[Z*1.15,.975*le],[Z*1.15,le],[0,le]],32)}if(y==="solomon")for(let ge=1;ge<=6;ge++)r("Ring","gold",ae,a+(.09+ge*.105)*u,o,[[0,0],[fe,.1],[fe,.88],[0,1]])}for(let ge of[0,ue-.075])s("Capital",v,ae,a+ge*u,o,de*d,.075*u,Math.max(f+4,fe*2.6),.54)}if(!U&&!T)if(["peak","dome"].includes(y))E(y==="peak"?"roof":"dome",m,0,L,1,1-L,f+3),y==="peak"&&I("triangle",g,.205,.85,.59,.096,1.3,1.48);else{if(E("rect",m,0,.942,1,.058,f+4),E("rect",y==="step"?g:m,.05,.861,.9,.081,f+1.6),y==="teeth")for(let F=0;F<9;F++)w(v,.086+F*.097,.869,.049,.063,2,.79);y==="classic"&&w("gold",.09,.901,.82,.007,.32,.78)}R(G+X/2,.48,X*.65,.37)}else{if(y==="gravis")E("arc",m),I("arc",g,.205,.01,.79,.927,2),I("arc",m,0,0,.32,.78,3),P=2;else if(y==="sidecross"||y==="rightcross"){let T=y==="sidecross";E(p,g,T?.324:0,0,.676,.89,f,o,!T),E("latin",m,T?0:.677,0,.323,1,f+.4)}else if(y==="topcross"||y==="highcross")E(p,g,0,0,1,.68),E(y==="topcross"?"latin":"flared",m,.31,.632,.38,.368,f*.85);else if(y==="inset"||y==="shieldrim")E(p,m),I(p,g,.058,.035,.884,.901,2.4),P=2.4;else if(y==="backL"||y==="backR"){let T=y==="backL";E(p,g,T?.22:0,0,.78,.825),E(T?"sail":"round",m,T?0:.62,0,.38,1,f*.72,o-f*.86,T)}else if(y==="wings"){E(p,g,.187,0,.626,1);for(let T of[0,1])E("wing",m,T?.82:0,0,.18,.79,f,o,!!T)}else if(y==="guard"){E(p,g,.17,0,.66,1);for(let T of[0,1])E("obelisk",m,T?.853:0,0,.147,.86,f+1.4)}else y==="rim"?(E(p,m),I(p,g,.037,.023,.926,.941,1.8),P=1.8):y==="halo"?(E("circle",m,.078,.43,.844,.5,f*.45,o-.725*f),E(p,g)):(y==="rays"&&c[0]==="C"&&E("circle",m,.048,.42,.904,.545,f*.5,o-.75*f),E(p,g));if(y==="crossL"&&I("latin",m,.013,.045,.3,.767,3.8),(y==="willow"||y==="laurel")&&(kh(t,m,-.338*d,a+.155*u,b,Math.min(u*.546,d*1.14)),c==="F15"&&Vs(t,-.31*d,a+.683*u,b+.26,Math.min(d*.125,u*.082),.22,"frost")),c==="F16"&&Vs(t,0,a+.827*u,b,Math.min(d*.144,u*.097),.15,"frost"),y==="quill"||y==="line")for(let T=0;T<3;T++)M(m,.13+T*.04,.12,.19+T*.04,.66,.55);if(y==="slash"&&I("slash",m,0,0,.69,.78,3),y==="wave"&&I("wave",m,.108,.023,.758,.338,2),y==="corner"&&I("corner",m,0,0,.77,.94,2.6),y==="belt"&&w(m,.077,.105,.846,.115,1.8),y==="pages"){I("book",m,.04,.063,.92,c==="K8"?.755:.839,1.5);for(let T of[.105,.796])w("gold",.483,T,.034,.01,.5,1.48);if(c!=="K8")for(let T=0;T<3;T++)w("gold",.26,.126+T*.041,.48,.007,.4,1.48);P=1.5}if(y==="moon"&&I("moon",m,.01,.05,.46,.88,2.3),y==="keystone"&&I("shield",m,.442,.15,.116,.75,2),y==="spine"||y==="split"){w(m,.484,.02,.032,.88,1.75);for(let T of[.08,.79])w("gold",.48,T,.04,.031,.45,1.73)}if(y==="body")for(let T of[0,1])I("drop",m,T?.59:.14,.47,.27,.39,1.6,0,!!T);if(y==="lines")for(let T of[0,1])for(let U=0;U<4;U++)M(m,T?.68:.32,.22+U*.107,T?.875:.125,.37+U*.106,.57);if(y==="smallheart"&&I("heart",m,.335,.61,.33,.32,1.8),y==="rays"&&p==="sun"&&(I("circle",m,.175,.175,.65,.65,1.5),P=1.5),y==="frontcross"&&I("latin",m,.286,.49,.428,.396,2.1),y==="sunbadge"&&(I("circle",m,.365,.738,.27,.15,1.2),I("patee","gold",.404,.756,.192,.112,.88,1.18)),y==="medal"&&I(c[0]==="K"?"heart":"circle","gold",.365,c[0]==="V"?.726:.081,.27,.137,1.5),y==="wingheart"&&I("heart",m,.23,.059,.4,.233,2.5),y==="rails")for(let T of[.05,.92])w(m,T,.05,.03,.77,1.5);if(y==="siderail"&&w(m,0,0,.182,1,2.7),y==="sunrise"&&I("circle",m,.36,.755,.28,.117,1.4),y==="petalL"&&I("petal",m,.092,.063,.27,.45,2.4),y==="ripples")for(let T=0;T<3;T++)w(m,.23+T*.052,.104+T*.039,.54-T*.104,.018,.82);if(y==="foot"&&I("wave",m,.02,.02,.885,.25,2.2),y==="flag"){w(m,.047,.01,.053,.805,1.8);for(let T=0;T<2;T++)I("slope",T?"blue":"yellow",.1,.635+T*.09,.5,.105,.85)}if(y==="chevron")for(let T=0;T<2;T++)I("chevron",m,.2,.061+T*.094,.6,.133,1.65);y==="milcross"&&I("patee",m,.31,.657,.38,.261,1.85),y==="fire"&&I("flame",m,.32,.032,.36,.32,2.15),y==="sword"&&I("blade",m,.056,.067,.265,.796,1.8),y==="banner"&&(I("banner",m,.28,.674,.44,.326,2.4),I("patee","gold",.386,.78,.228,.151,.93,2.39)),p==="book"&&c[0]==="D"?(R(.24,.5,.295,.398),R(.76,.5,.295,.398)):p==="twin"?(R(.255,.5,.275,.37),R(.745,.5,.275,.37)):i.zone?R(...i.zone):R(.5,p==="drop"?.425:.49,p==="lyre"?.39:.44,.34)}return _}function Vh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new gt,h=0;for(let c=0;c<i.length;++c){let u=i[c],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(t){let c=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=i[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=zh(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[c].length;++v)f.push(a[c][v][d]);let g=zh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function zh(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new pt(a,t,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<t;g++){let v=c.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}function Gh(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new k,new k,new k],r=new k,a=new k,o=new k,l=new k;function h(v){let m=~~(v.x*n),p=~~(v.y*n),y=~~(v.z*n);return`${m},${p},${y}`}let c=i.index?i.toNonIndexed():i,u=c.attributes.position,d={};for(let v=0,m=u.count/3;v<m;v++){let p=3*v,y=s[0].fromBufferAttribute(u,p+0),b=s[1].fromBufferAttribute(u,p+1),_=s[2].fromBufferAttribute(u,p+2);r.subVectors(_,b),a.subVectors(y,b);let P=new k().crossVectors(r,a).normalize();for(let R=0;R<3;R++){let E=s[R],I=h(E);I in d||(d[I]=[]),d[I].push(P)}}let f=new Float32Array(u.count*3),g=new pt(f,3,!1);for(let v=0,m=u.count/3;v<m;v++){let p=3*v,y=s[0].fromBufferAttribute(u,p+0),b=s[1].fromBufferAttribute(u,p+1),_=s[2].fromBufferAttribute(u,p+2);r.subVectors(_,b),a.subVectors(y,b),o.crossVectors(r,a).normalize();for(let P=0;P<3;P++){let R=s[P],E=h(R),I=d[E];l.set(0,0,0);for(let w=0,M=I.length;w<M;w++){let T=I[w];o.dot(T)>t&&l.add(T)}l.normalize(),g.setXYZ(p+P,l.x,l.y,l.z)}}return c.setAttribute("normal",g),c}function Hh(i){let{id:e,h:t,w:n,t:s}=i,r=Hi(e),a=za(e),o=Gi(e),l=Math.max(o?n<=105?n+20:n+10:r?n+12:n+10,45),h=o&&n>105?20:a?18:15,c=Math.max(20,s+10),u=["V26","L26"].includes(e)?180:o?120:a?132:r?102:t>=115?120:100,d=t<=85&&!o&&!r?8:10,f=["V26","L26"].includes(e)?Math.max(58,n*.52):l+(a?6:0),g=Math.max(l+34,f+34,o?164:r?108:a?99:102),v=(I,w)=>I===w||I==="both";function m(I){return Math.max(0,v(i.shelf,I)?l/2+(a?39:30)-g/2:0)+(v(i.bench,I)||v(i.table,I)?60:0)}["V26","L26"].includes(e)&&(g+=52);let p=m("left"),y=m("right"),b=i.border==="none"?0:13,_=g/2+p+b,P=g/2+y+b,R=u+c+38+2*b,E=e==="G29"?27:["F28","F29","C31"].includes(e)?21:a?19:8;return{wt:l,ht:h,dt:c,len:u,rail:d,span:f,width:g,L:_,R:P,depth:R,pl:E,totalH:Math.max(t+h+E,i.table!=="none"?76:0),totalW:_+P}}var xl={G1:["Два граніти","Комбінований","Хвиляста стела з кольоровою бічною накладкою.",[[90,54,8],[110,62,10],[130,72,12]]],A2:["Полога дуга","Одинарний","Симетрична стела з м’яким заокругленням.",[[80,45,8],[100,50,8],[120,60,8]]],A3:["Хвиля","Одинарний","Плавний перехід від високого лівого краю до правого.",[[80,45,8],[100,50,8],[120,60,8]]],D1:["Подвійна хвиля","Подвійний","Спільне поле для двох портретів і широкий квітник.",[[60,100,8],[60,120,8],[70,140,8]]],K1:["Червоне серце","Дитячий","Асиметричне серце зі світлою крихтою у квітнику.",[[54,56,8],[66,68,8],[78,80,10]]],T1:["Висока стела","Для молоді","Вертикальна рамка для портрета та ярусна основа.",[[110,48,8],[130,55,10],[150,62,12]]]};Dh(xl);var Hs={blue:["#265eaf",.41],yellow:["#f4cb29",.42],frost:["#a2a19a",.67],black:["#202225",.126],grey:["#a4a3a1",.205],red:["#853e32",.164],brown:["#624b42",.176],grass:["#445a29",.96],gold:["#d4a654",.225,.84],glass:["#202b34",.12,.24],iron:["#292a28",.39,.6],ivory:["#dedad0",.7],cream:["#aca699",.78],dark:["#151615",.6],wax:["#ffda99",.56]};var Gs=Math.PI*2;function Wt(i,e,t,n=!1){let s=new Ii(i.map(([o,l])=>new ve(o,l))),r=Math.min(t,e*.36),a=new Ss(s,{depth:e-2*r,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:4,steps:1,curveSegments:32});return a.translate(0,0,r-e/2),n&&a.rotateX(-Math.PI/2),Gh(a,.53)}function Z0(i,e){let t={black:23,grey:36,red:44,brown:38}[e]||48,n=i.attributes.position,s=i.attributes.normal,r=new Float32Array(n.count*2);for(let a=0;a<n.count;a+=3){let o=new k().fromBufferAttribute(n,a),l=new k().fromBufferAttribute(n,a+1),h=new k().fromBufferAttribute(n,a+2),c=l.sub(o).cross(h.sub(o)),u=Math.abs(c.x),d=Math.abs(c.y),f=Math.abs(c.z);for(let g=a;g<Math.min(a+3,n.count);g++)r[g*2]=(u>=d&&u>f?n.getZ(g):n.getX(g))/t+.5,r[g*2+1]=(d>u&&d>f?n.getZ(g):n.getY(g))/t+.5}return i.setAttribute("uv",new pt(r,2)),i}function bl(i,e){let t=new gn;t.name="Granit_"+i.id;let n=13,s=()=>(n=n*16807%2147483647)/2147483647,{id:r,w:a,h:o,t:l,stone:h,base:c,tile:u}=i,d=Hi(r),f=za(r),g=Gi(r),v=Hh(i),{wt:m,ht:p,dt:y,len:b,rail:_,span:P,width:R,L:E,R:I,depth:w,pl:M}=v,T=M+p,U=-b/2,D=U+y/2,G=D+b,X=(I-E)/2;function L(x,q,O,Y,te,pe,J=!0){x.index&&(x=x.toNonIndexed()),x.translate(Y-X,te,pe),J&&Z0(x,O);let A=new yt(x,e[O]);return A.name=q,A.castShadow=A.receiveShadow=!0,A.userData.mat=O,t.add(A),A}function F(x,q,O,Y,te,pe,J,A,S=.42){let B=Math.min(S,J*.32,A*.25,pe*.25),ee=pe/2-B,re=J/2-B;return L(Wt([[-ee,-re],[ee,-re],[ee,re],[-ee,re]],A,B),x,q,O,Y+J/2,te)}function N(x,q,O,Y,te,pe,J=40){let A=new _s(pe.map(([S,B])=>new ve(S,B)),J);return L(A,x,q,O,Y,te)}let ae=(x,q)=>x===q||x==="both",ue=E+I;if(r==="L26"){let x=-m*.45;F("Book stand",c,x,8,0,15,37,15);for(let q of[-1,1]){let O=F("Book",h,x+q*7.5,46,0,15,3,20);O.geometry.translate(X-x,-46,0),O.geometry.rotateZ(-q*.11),O.geometry.translate(x-X,46,0)}F("Insignia plinth",c,x,8,-38,22,66,21);for(let q of[-1,0,1])F("Emblem","gold",x+q*5,57,-27.35,1,13,1);F("Emblem","gold",x,57,-27.35,11,1,1)}if(F("Foundation","dark",X,0,0,ue-2,3,w-2,.55),F("Paving",u,X,3,0,ue,5,w,.63),!f)for(let x of[-1,1])F("Joint","dark",x*(P/2+4),7.99,0,.24,.1,w-1,.02),F("Joint","dark",X,7.99,x*(b+y)/2,ue-1,.1,.25,.02);if(f&&(F("Tomb",c,0,8,0,P+16,2,y+b+16),F("Tomb frieze",u,0,10,0,P+12,7,y+b+12),F("Cornice",c,0,17,0,P+17,2,y+b+17)),F("Pedestal",c,0,M,U,m,p,y,.76),["F28","F29","G29","C31"].includes(r)&&(F("Upper foundation",c,0,8,0,r==="G29"?P-10:P+15,M-11,y+b+14),F("Upper cap",r==="G29"?i.accent:u,0,M-3,0,P+21,3,y+b+21),r==="G29"))for(let x of[-1,1])for(let q of[-1,1])N("Carved foot",i.accent,x*(P/2+5),8,q*((y+b)/2+4),[[0,0],[5,0],[5,2],[3,3],[5,7],[4,12],[3,14],[5,15],[5,16],[0,16]],24);["G26","G27","G28","C29","C30","V26","L26"].includes(r)&&F("Pedestal cap",i.accent,0,T-5,U,m+3,5,y+2);let de=.78,fe=a/2-de,ge=o-2*de,Z=[[-fe,0],[fe,0]];function le(x,q,O,Y,te=30,pe=0){for(let J=pe;J<=te;J++){let A=J/te,S=1-A;Z.push([0,1].map(B=>x[B]*S**3+3*q[B]*S*S*A+3*O[B]*S*A*A+Y[B]*A**3))}}let H;if(Wi[r]){let x=function(q,O,Y,te){let pe=new k(...O),J=new k(...Y),A=J.clone().sub(pe),S=pe.add(J).multiplyScalar(.5),B=new vs(te,te,A.length()+te*.4,12);B.applyQuaternion(new Jt().setFromUnitVectors(new k(0,1,0),A.normalize())),L(B,"Inlay",q,S.x,S.y,S.z)};H=Bh(Wi[r],i,{add:L,solid:Wt,box:F,turn:N,bottom:T,head:U,rod:x})}else{if(r==="A2"){let x=a*.118;for(let q=0;q<=48;q++){let O=1-q/24;Z.push([O*fe,ge-x*(1-Math.sqrt(1-O*O*.48))/(1-Math.sqrt(.52))])}}else if(r==="G1"){le([fe,ge*.95],[.34*fe,ge*1.1],[-.32*fe,ge*.8],[-fe,ge*.858],52);let x=Math.max(...Z.map(O=>O[1]));for(let O of Z)O[1]*=ge/x;let q=[[-fe,0],[-.12*fe,0]];for(let O=1;O<=38;O++){let Y=O/38;q.push([fe*(-.12-.87*Y-.25*Math.sin(Y*Math.PI)),ge*.795*Y])}q.push([-1.045*fe,ge*.79],[-1.045*fe,.015*ge]),L(Wt(q,3.8,.56),"Accent",i.accent||"red",0,T+.57,U+l/2+1.85)}else if(r==="A3")for(let x=0;x<=60;x++){let q=1-x/60;Z.push([fe*(2*q-1),ge-a*.082*(1-Math.cos((q-.27)*Math.PI*1.25))])}else if(g)Z=[[-fe*.89,0],[fe*.89,0],[fe,ge*.115],[.92*fe,ge*.88]],le([.92*fe,.88*ge],[.82*fe,.96*ge],[.52*fe,.96*ge],[.36*fe,.91*ge],12,1),le([.36*fe,.91*ge],[.17*fe,1.03*ge],[-.17*fe,1.03*ge],[-.36*fe,.91*ge],24,1),le([-.36*fe,.91*ge],[-.52*fe,.96*ge],[-.82*fe,.96*ge],[-.92*fe,.88*ge],12,1),Z.push([-fe,ge*.115]);else if(d){Z=[];let x=(Y,te)=>[Y*fe,te*ge];le(x(.02,0),x(-.34,.12),x(-1,.38),x(-1,.69)),le(x(-1,.69),x(-1,1.02),x(-.36,1.09),x(-.035,.887),24,1),le(x(-.035,.887),x(.41,1.13),x(1,1.01),x(1,.68),24,1),le(x(1,.68),x(1,.4),x(.61,.26),x(.29,.094),24,1),Z.push(x(.23,0));let q=Math.max(...Z.map(Y=>Y[1]));for(let Y of Z)Y[1]*=ge/q;let O=[[-fe*.94,0],[fe*.29,0],[fe*.2,ge*.43],[-fe*.75,ge*.84],[-fe*1.21,ge*.86],[-fe*1.09,ge*.64]];L(Wt(O,5,.44),"Heart backing",c,0,T+.44,U-l/2-2.5),F("Heart foot",c,0,T,U,m*.57,6,y-1,.65)}else Z.push([fe,ge],[-fe,ge]);L(Wt(Z,l,de),"Stele",h,0,T+de,U)}let K=U+l/2;if(i.stripe==="yes"){F("Trim","gold",0,M+p-2.65,D,m-3,.34,.18,.045);for(let x of[-1,1])F("Trim","gold",x*(P/2-_/2),M+8,D+b/2,.27,.12,b-4,.04)}let oe=i.portrait;if(oe!=="none")for(let x of H||(g?[-a*.23,a*.23]:[r==="G1"?a*.1:0])){let q=H?(x.x-.5)*a:x,O=K+(H?x.z:0),Y=f?o*.66:d?o*.34:g?o*.44:o*.405,te=Math.min(f?a*.76:d?a*.33:g?a*.3:r==="G1"?a*.43:a*.56,Y*.8),pe=T+o*(f?.605:d?.59:.56);if(H&&(Y=x.ph*o,te=Math.min(x.pw*a,Y*.82),pe=T+x.y*o),(t.userData.anchors??=[]).push({x:q-X,y:pe,z:O+1.12,w:te,h:Y}),oe==="oval")for(let J of[0,1]){let A=[];for(let S=0;S<60;S++)A.push([(te/2-J*.94)*Math.cos(S*Gs/60),(Y/2-J*.94)*Math.sin(S*Gs/60)]);L(Wt(A,.48,.12),J?"Oval insert":"Oval frame",J?"glass":"gold",q,pe,O+.23+J*.45)}else F("Portrait mount",f?"iron":"gold",q,pe-Y/2,O+.34,te,.99*Y,.7,.14),F("Photo glass","glass",q,pe-Y/2+1,O+.85,te-2,.99*Y-2,.44,.12)}if(i.cross==="yes"){let x=Math.min(14,o*.17,a*.24),q=T+(d?.305:f?.15:oe==="none"?.71:.235)*o,O=[[-.8,0],[.8,0],[.61,.91],[.61,6.42],[2.65,6.42],[3.35,6.19],[3.35,7.83],[2.65,7.6],[.61,7.6],[.61,10.22],[.84,11],[-.84,11],[-.61,10.22],[-.61,7.6],[-2.65,7.6],[-3.35,7.83],[-3.35,6.19],[-2.65,6.42],[-.61,6.42],[-.61,.91]];if(H)for(let Y of H){if(["C27","C28"].includes(r)){let pe=o*.088;L(Wt(O.map(([J,A])=>[J*pe/11,(A-5.5)*pe/11]),.65,.06),"Cross","gold",a*.334,T+o*.128,K+.32);continue}let te=Math.min(11,o*.11,Y.pw*a*.58);L(Wt(O.map(([pe,J])=>[pe*te/11,(J-5.5)*te/11]),.65,.085),"Cross","gold",(Y.x-.5)*a,T+o*(Y.y+(oe==="none"?0:(r==="T2"||r==="G5"||r==="V8"||r==="V18"?1:-1)*(Y.ph*.5+.08))),K+Y.z+.32)}else L(Wt(O.map(([Y,te])=>[Y*x/11,(te-5.5)*x/11]),.65,.085),"Cross","gold",r==="G1"?a*.305:0,r==="G1"?T+o*.84:q,K+.32)}for(let x of[-1,1])F("Border rail",c,x*(P-_)/2,M,D+b/2,_,8,b,.46);F("Foot rail",c,0,M,G-_/2,P-2*_,8,_,.42);let _e=P-2*_,ce=b-_,be=D+ce/2;if(i.cover==="solid"){if(F("Ledger",f?u:c,0,M+8,D+b/2,P-3,f?5:3.5,b-3,.7),["D32","D4","D5","D7","D10","D11","R1","R4","R6","R8","R12"].includes(r)){let x=r==="R6"?2:H.length;for(let q=1;q<x;q++)F("Ledger joint",i.accent||"grey",P*(q/x-.5),M+11.46,D+b/2,.72,.14,b-5,.03)}if(f){let x=(P-11)/2,q=[[-x,-6.5],[x,-6.5],[x,-b+13]];for(let O=0;O<=30;O++)q.push([x*(1-O/15),-b+12-6*Math.sin(O*Math.PI/30)]);L(Wt(q,2.4,.45,!0),"Raised ledger",u,0,M+14.2,D)}}else if(i.cover==="grass"||i.cover==="cut"){if(F("Flower bed","grass",0,M,be,_e-.15,6.6,ce-.15,.32),["D26","D28","D30","D31","D33"].includes(r)&&F("Double garden divider",c,0,M,be,7,8,ce),i.cover==="cut")if(["C29","C30","C31","G26","G27"].includes(r))for(let x of[.12,.88])F("Paired ledgers",i.accent,0,M+8,D+b*x,P-1,4,b*.23,.68);else if(r==="D5"||r==="D29")for(let x of[-1,1])F("Partial ledger",u,x*P/4,M+8,D+b*.265,P/2-3,4,b*.5,.62);else F("Partial ledger",u,0,M+8,D+b*.265,P-1,4,b*.5,.62)}else{F("Pebble bed","cream",0,M,be,_e-.1,5.6,ce-.15,.3);let x=[[],[],[]],q=new ws(1,0),O=Math.floor(ce/3.5),Y=Math.floor(_e/3.6),te=_e/Y,pe=ce/O;for(let J=0;J<O;J++)for(let A=0;A<Y;A++){let S=(A-(Y-1)/2+(s()-.5)*.24)*te,B=(J+.47+(s()-.5)*.26)*pe,ee=q.clone();ee.scale(te*(.5+.14*s()),.95+s()*.91,pe*(.52+.16*s())),ee.rotateY(s()*Gs),ee.translate(S,5.9,B),x[s()<.68?0:s()<.8?1:2].push(ee)}for(let J=0;J<3;J++)x[J].length&&L(Vh(x[J]),"Pebbles",["ivory","cream","grey"][J],0,M,D)}if(r==="K1"&&!["cut","solid"].includes(i.cover)){let x=[[-P/2+.5,-1],[P/2-.5,-1],[P/2-.5,-11]];for(let q=0;q<=32;q++){let O=q/32;x.push([(P/2-.5)*(1-2*O),-18-b*.55*Math.pow(O,3.8)])}L(Wt(x,2.8,.33,!0),"Curved ledger",c,0,M+9.4,D)}function j(x,q,O){N("Vase",c,x,q,O,[[0,0],[6.1,0],[6.6,.6],[6.6,1.7],[5.3,2.7],[4.2,3.2],[3.3,4.6],[3.3,6],[5.6,8.7],[6.4,10.7],[6.67,13.2],[6.26,16.3],[5,19.5],[4.4,21.6],[4.36,23.3],[5.5,25.6],[5.65,26.5],[5.2,27],[4,27],[3.55,26],[3.2,11],[0,11]]),N("Vase ring","gold",x,q,O,[[4.41,22.2],[4.5,22.3],[4.5,23],[4.41,23.1]])}function se(x,q,O){N("Lantern","iron",x,q,O,[[0,0],[5.5,0],[5.9,1],[5,2.3],[5,3],[0,3]]),N("Candle","wax",x,q,O,[[0,3],[3.6,3],[3.6,12.7],[0,12.7]]),N("Lantern dome","gold",x,q,O,[[0,12.7],[5,12.7],[5.45,13.6],[3.8,14.4],[2.5,16],[.9,16.9],[1.3,17.6],[0,19]]);for(let Y=0;Y<6;Y++)F("Cage","gold",x+4.2*Math.sin(Y*Gs/6),q+3,O+4.2*Math.cos(Y*Gs/6),.54,10,.54,.07)}for(let[x,q]of[["left",-1],["right",1]]){let O=q*(m/2+(f?19:10)),Y=ae(i.shelf,x);Y&&(F("Side plinth",c,O,8,U,19,M+p-10,y+2,.65),F("Side cap",u,O,M+p-2,U,20,2,y+3,.35));let te=i.cover==="solid"?f?15.4:11.5:i.cover==="cut"?12:r==="K1"?10.8:8;if(ae(i.vase,x))if(Y)j(O,M+p,U);else{let J=q*(P/2-(f&&i.cover==="solid"?13:9)),A=D+(f&&i.cover==="solid"?15:10);!["solid","cut"].includes(i.cover)&&r!=="K1"&&F("Vase pad",c,J,M+8,A,17.5,2,17,.32),j(J,M+te+(!["solid","cut"].includes(i.cover)&&r!=="K1"?2:0),A)}if(ae(i.lamp,x)){let J=G-(f&&i.cover==="solid"?19:14),A=q*(P/2-(f&&i.cover==="solid"?13:9));i.cover!=="solid"&&F("Lantern pad",c,A,M+8,J,16,2,16,.32),se(A,M+(i.cover==="solid"?te:10),J)}let pe=q*((q<0?E:I)-(i.border==="none"?0:13)-29);if(i.bench===x){let J=G-38;for(let A of[-1,1])F("Bench foot",u,pe,8,J+A*26,31,4,14,.6),F("Bench support",c,pe,12,J+A*26,24,34,10,.8);F("Bench seat",c,pe,46,J,34,5,81,1)}if(i.table===x){let J=U+10;F("Table foot",c,pe,8,J,29,5,29,.65),N("Table column",c,pe,13,J,[[0,0],[9,0],[9,3],[6,5],[5,54],[10,57],[10,59],[0,59]]),F("Table top",u,pe,72,J,43,4,42,1)}}if(i.border==="fence"&&["V26","L26","C30"].includes(r)){let x=r==="L26"?i.accent:c;for(let q of[-1,1]){let O=X+q*(ue/2-6),Y=w/2-6;for(let J=-2;J<=2;J++)r==="C30"&&J!==2&&J!==-2||(F("Gate post",c,O,8,J*Y/2,11,26,11),L(new Jn(5,20,16),"Finial",r==="C30"?c:i.accent,O,39,J*Y/2));if(r!=="C30"){F("Balustrade",x,O,29,0,6,4,Y*2),F("Sill",x,O,8,0,7,5,Y*2);for(let J=0;J<16;J++)N("Baluster",r==="V26"?i.accent:c,O,13,Y*((J+.5)/8-1),[[0,0],[3,0],[3,2],[1.7,3],[3,6],[3,8],[1.6,13],[3,15],[3,16],[0,16]],18)}let te=ue*.31,pe=[];for(let J of[1,-1])for(let A=0;A<=24;A++){let S=J===1?A/24:1-A/24;pe.push([-q*te*S,(r==="C30"?6:3)*Math.cos(S*Math.PI)+(J===1?9:r==="C30"?2:-4)])}L(Wt(pe,6,.37),"Wave railing",c,O,18,Y),r!=="C30"&&(F("End pillar",c,O-q*te,8,Y,10,26,10),L(new Jn(5,16,12),"Finial",i.accent,O-q*te,39,Y),F("Flank",i.accent,O-q*te/2,8,Y,te,10,5))}}else if(i.border!=="none")for(let x of[-1,1]){let q=X+x*(ue/2-6),O=x*(w/2-6);if(F("Kerb",c,q,8,0,8,10,w-12,.68),F("Kerb",c,X,8,O,ue-20,10,8,.68),i.border==="fence"){F("Railing",c,q,36,0,6,5,w-12,.64),x===-1&&F("Railing",c,X,36,O,ue-12,5,6,.64);for(let Y of[-1,0,1])F("Post",u,q,8,Math.abs(O)*Y,11,35,11,.85),L(new Jn(5.4,18,14),"Finial",c,q,47.5,Math.abs(O)*Y)}}return t.userData.dims=v,t}function Wh(i,e){let t={asset:{version:"2.0",generator:"Granit Studio"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],accessors:[],materials:[],images:[],textures:[],bufferViews:[]},n=[],s=0,r={};function a(u,d){let f=new Uint8Array(u.buffer,u.byteOffset,u.byteLength),g=t.bufferViews.length;return t.bufferViews.push({buffer:0,byteLength:f.length,byteOffset:s,target:d}),n.push([s,f]),s+=Math.ceil(f.length/4)*4,g}function o(u,d){let f={bufferView:a(u,34962),componentType:5126,count:u.length/d,type:"VEC"+d};if(d===3){let g=[1/0,1/0,1/0],v=[-1/0,-1/0,-1/0];for(let m=0;m<u.length;m++){let p=m%3;g[p]=Math.min(g[p],u[m]),v[p]=Math.max(v[p],u[m])}f.min=g,f.max=v}return t.accessors.push(f)-1}for(let u of i.children){let d=u.userData.mat;if(r[d]===void 0){let[_,P,R=0]=Hs[d],E={roughnessFactor:P,metallicFactor:R};if(e[d]){let I=t.images.length;t.images.push({name:d,mimeType:"image/jpeg",bufferView:a(e[d])}),t.textures.push({source:I}),E.baseColorTexture={index:I}}else E.baseColorFactor=[...new Ge(_).toArray(),1];r[d]=t.materials.push({name:d,doubleSided:!0,pbrMetallicRoughness:E})-1}let f=u.geometry,g=f.attributes.position.array.map(_=>_*.01),v=f.attributes.normal.array.slice(),m=f.attributes.uv.array.map((_,P)=>P%2?1-_:_);for(let _=0;_<v.length;_+=3){let P=Math.hypot(v[_],v[_+1],v[_+2]);P<.001?(v[_]=0,v[_+1]=1,v[_+2]=0):(v[_]/=P,v[_+1]/=P,v[_+2]/=P)}let p={POSITION:o(g,3),NORMAL:o(v,3),TEXCOORD_0:o(m,2)},y=u.name+" "+(t.nodes.length+1),b=t.meshes.push({name:y,primitives:[{attributes:p,material:r[d]}]})-1;t.scenes[0].nodes.push(t.nodes.push({name:y,mesh:b})-1)}t.buffers=[{byteLength:s}];let l=new TextEncoder().encode(JSON.stringify(t)),h=Math.ceil(l.length/4)*4,c=new Uint8Array(28+h+s);return c.fill(32,20,20+h),c.set(l,20),new Uint32Array(c.buffer,0,5).set([1179937895,2,c.length,h,1313821514]),new Uint32Array(c.buffer,20+h,2).set([s,5130562]),n.forEach(([u,d])=>c.set(d,28+h+u)),c}function makeBrandedLayer(render){
 const T={Scene:cs,OrthographicCamera:Qn,CanvasTexture:us,SRGBColorSpace:bt,Mesh:yt,PlaneGeometry:In,MeshBasicMaterial:Zn}
 const initial='M106 76L100 88L92 86C104 98 99 123 70 123Q61 123 55 121C48 122 45 130 56 130L79 130C119 130 104 183 61 183C28 183 20 154 49 145C35 143 37 125 51 120C31 110 39 78 69 78C82 78 80 83 106 76Z M68 82C53 82 54 119 70 119C85 119 83 82 68 82Z M54 146C39 151 42 179 63 179C89 179 102 146 73 146Z'
const letters=[initial,
'M106 143L106 142Q114 141 114 132V98Q114 89 106 87L130 77V94Q142 72 158 79L151 95Q138 87 130 97V132Q130 141 140 142V143Z',
'M160 97Q162 77 188 77C220 77 201 138 229 143C211 146 205 140 201 129C182 155 154 144 154 126Q154 105 196 101C193 75 172 78 160 97Z M196 104C161 107 170 152 200 126Z',
'M207 79H238Q229 81 233 90L249 124L263 90Q266 82 255 79H277Q270 81 266 91L243 144H241L218 91Q214 81 207 79Z',
'M273 143V142Q282 141 282 132V98Q282 89 274 87L299 77V132Q299 141 307 142V143Z',
'M356 99Q349 81 335 81C320 81 324 94 339 101C354 108 361 111 361 124C361 146 334 148 313 141V118Q321 140 340 140C354 140 351 128 337 121C322 114 311 111 312 96C313 76 338 74 356 81Z'].join(' ')
const dot='M289 53L300 64L289 75L278 64Z'
function makeGravisMark(renderer){
 const logo=document.createElement('canvas')
 logo.width=720;logo.height=300
 const pen=logo.getContext('2d')
 pen.scale(2,2);pen.translate(-14,-42)
 const outline=new Path2D(letters+' '+dot)
 pen.lineJoin='round'
 pen.strokeStyle='rgba(6,29,25,.86)';pen.lineWidth=5
 pen.stroke(outline)
 pen.fillStyle='white';pen.fill(outline,'evenodd')
 let layer,lens,mesh
 if(renderer){
  layer=new T.Scene()
  lens=new T.OrthographicCamera(-1,1,1,-1,.1,10)
  lens.position.z=2
  const map=new T.CanvasTexture(logo)
  map.colorSpace=T.SRGBColorSpace
  mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
   map,transparent:true,opacity:.225,depthTest:false,depthWrite:false,toneMapped:false
  }))
  layer.add(mesh)
 }
 return function mark(ctx,W,H,modelW,modelH,close){
  const w=Math.min(W*.25,H*.31,Math.max(Math.min(W,H)*.17,modelW*.24))
  const h=w*logo.height/logo.width
  const cy=close?H*.85:Math.min(H*.82,H*.5+modelH*.275)
  const cx=close?W*.21:W*.5
  if(!renderer){
   ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.225
   ctx.drawImage(logo,cx-w/2,cy-h/2,w,h);ctx.restore()
   return
  }
  mesh.scale.set(2*w/W,2*h/H,1)
  mesh.position.set(2*cx/W-1,1-2*cy/H,0)
  const clear=renderer.autoClear
  try{renderer.autoClear=false;renderer.render(layer,lens)}
  finally{renderer.autoClear=clear}
 }
}

return makeGravisMark(render)
}
function Ml(i,e){let t=new cs,n=new Qn(-1,1,1,-1,.1,1500),s={},r={},a=new Cs,o,l=!1,h,c,u,d=.52,f=.445,g=1,v=!1,m=!0,p=0,y=0,b=navigator.connection?.saveData||/^(slow-)?2g$/.test(navigator.connection?.effectiveType),_=b||matchMedia("(max-width: 800px)").matches,P=!0,R=0;function E(){m=!0,P&&!R&&(R=requestAnimationFrame(L))}let I=(H,K,oe)=>Math.max(K,Math.min(H,oe));try{let H=i.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!0});if(H){h=new Na({canvas:i,context:H,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),h.shadowMap.enabled=!0,h.shadowMap.type=Xr,Sh(h,t);let K=new Li(16774891,1.97);K.position.set(-291,462,246),K.castShadow=!0,K.shadow.mapSize.setScalar(_?1024:2048),Object.assign(K.shadow.camera,{left:-255,right:255,bottom:-255,top:255,near:.1,far:1100}),K.shadow.camera.updateProjectionMatrix(),K.shadow.bias=-15e-5,K.shadow.normalBias=.11,K.shadow.radius=3;let oe=new Li(14806271,1.37);oe.position.set(170,170,-360),t.add(K,oe,new Is(16383231,14603463,.45));let _e=new yt(new In(1250,1250),new Ts({opacity:.235}));_e.rotation.x=-Math.PI/2,_e.position.y=-.12,_e.receiveShadow=!0,t.add(_e),o=wh(h,t,n,_e)}}catch(H){console.warn(H)}h||(c=i.getContext("2d"),i.classList.add("soft"));let w=new Map,M=Promise.resolve();function T(H,K=!1){if(!e[H])return;let oe=K?768:b?320:480,_e=w.get(H);if(_e&&_e.w>=oe)return _e.job;let ce=oe===768?e[H]:e[H].replace(".webp","-"+oe+".webp"),be=new Promise(j=>{a.load(ce,se=>{if(w.get(H)?.w!==oe){se.dispose(),j();return}let x=s[H];if(!h){let q=document.createElement("canvas"),O=q.getContext("2d");r[H]=[];for(let Y=512;Y>=32;Y/=2)q.width=q.height=Y,O.imageSmoothingQuality="high",O.drawImage(se.image,0,0,Y,Y),r[H].push(O.getImageData(0,0,Y,Y).data)}se.colorSpace=bt,se.wrapS=se.wrapT=wi,se.anisotropy=4,x.map?.dispose(),x.map=se,x.color.set("white"),Ba.has(H)&&(x.bumpMap=se),x.needsUpdate=!0,E(),j()},void 0,()=>{w.get(H)?.w===oe&&w.delete(H),j()})});return w.set(H,{w:oe,job:be}),be}function U(H=!1,K=u){return Promise.all([...new Set(K.children.map(oe=>oe.userData.mat))].map(oe=>T(oe,H)))}for(let[H,[K,oe,_e=0]]of Object.entries(Hs)){let ce=s[H]=new As({color:K,roughness:oe,metalness:_e,side:Ht});Ba.has(H)&&(ce.bumpScale=H==="black"?.014:.006,o?.finish(ce)),H==="wax"&&(ce.emissive=new Ge("#ff9f45"),ce.emissiveIntensity=.33)}function D(H,K,oe){let _e=H.children.find(ce=>ce.name===(K.cover==="solid"?"Ledger":K.id==="G29"||["C31","F28","F29"].includes(K.id)?"Upper cap":"Paving"));_e?.geometry.computeBoundingBox(),H.userData.surface=_e?.geometry.boundingBox.max.y??8,H.userData.focus={x:(oe.L-oe.R)*.5,y:oe.pl+oe.ht+K.h*.5,z:-oe.len*.5,w:K.w,h:K.h}}function G(H,K){u&&(t.remove(u),u.children.forEach(ce=>{ce.geometry.dispose(),ce.userData.art&&(ce.material.map.dispose(),ce.material.dispose())})),u=bl(H,s),M=U(l||g>1.3);let oe=u.userData.dims;D(u,H,oe);let _e=K?.(u.userData.anchors)||[];return u.userData.anchors?.forEach(({x:ce,y:be,z:j,w:se,h:x},q)=>{let O=_e[q];if(!O)return;let Y=new us(O);Y.colorSpace=bt,Y.anisotropy=4;let te=new yt(new In(se*.99,x*.99).toNonIndexed().translate(ce,be,j),new Zn({map:Y,alphaTest:.5,toneMapped:!1}));te.userData={mat:"glass",art:!0,data:h?null:O.getContext("2d").getImageData(0,0,O.width,O.height)},u.add(te)}),t.add(u),E(),u.userData.dims}const stampGravis=makeBrandedLayer(h);function X(H=0){if(!u)return;let K=H||i.clientWidth,oe=H||i.clientHeight;if(!K||!oe)return;let _e=H?1:Math.min(_&&(v||de.size)?1:h?2:1.55,devicePixelRatio||1,(h?2200:1250)/Math.max(K,oe)),ce=Math.round(K*_e),be=Math.round(oe*_e);(i.width!==ce||i.height!==be)&&(h?h.setSize(ce,be,!1):(i.width=ce,i.height=be));let j=Math.sin(d),se=Math.cos(d),x=Math.sin(f),q=Math.cos(f),O=new k(se,0,-j),Y=new k(-j*x,q,-se*x),te=new k(j*q,x,se*q),pe=1e6,J=-1e6,A=1e6,S=-1e6;for(let ne of u.children){let Se=ne.geometry.attributes.position.array;for(let xe=0;xe<Se.length;xe+=3){let Ee=se*Se[xe]-j*Se[xe+2],We=q*Se[xe+1]-x*(j*Se[xe]+se*Se[xe+2]);pe=Math.min(Ee,pe),J=Math.max(Ee,J),A=Math.min(We,A),S=Math.max(We,S)}}let B=Math.min(ce/(J-pe),be/(S-A))*.92*g,ee=(pe+J)/2,re=(A+S)/2;if(l&&!H){let ne=u.userData.focus;B=Math.min(ce/(ne.w+6),be/(ne.h+4))*.95*g,ee=se*ne.x-j*ne.z,re=q*ne.y-x*(j*ne.x+se*ne.z)}if(h){let ne=O.multiplyScalar(ee).addScaledVector(Y,re);n.position.copy(ne).addScaledVector(te,750),n.lookAt(ne),n.top=be*.5/B,n.bottom=-n.top,n.right=ce*.5/B,n.left=-n.right,n.updateProjectionMatrix(),o?.render(u,ce,be,x,!H&&(v||de.size>0)),h.render(t,n)}else qh(c,u,ce,be,B,te,Y,O,ee,re,r,!H&&(v||de.size>0));stampGravis(c,ce,be,(J-pe)*B,(S-A)*B,l&&!H)}function L(H){R=0,!(!P||i.hasAttribute("aria-busy"))&&(v&&(d+=Math.min(.06,(H-p)/1e3)*.46,m=!0),p=H,m&&(m=!1,X()),v&&E())}"IntersectionObserver"in window&&new IntersectionObserver(([H])=>{P=H.isIntersecting,P&&E()}).observe(i),new ResizeObserver(E).observe(i.parentElement);let F=H=>document.getElementById(H);function N(H=-1,K=!1){y=H,v=K,F("spin").classList.toggle("on",v),F("spin").setAttribute("aria-pressed",v),document.querySelectorAll("[data-angle]").forEach(oe=>oe.classList.toggle("on",Number(oe.dataset.angle)===H)),E()}function ae(H){u&&(H>1.3||l)&&(M=U(!0)),g=I(H,.55,3.8),F("zoom").textContent=Math.round(g*100)+"%",E()}function ue(H=0){l=H===5,F("detailView").setAttribute("aria-pressed",String(l)),[d,f]=[[.52,.445],[0,.002],[Math.PI/2,.002],[0,Math.PI/2-1e-4],[Math.PI,.105],[.095,.055]][H],ae(1),N(H)}F("detailView").onclick=()=>ue(l?0:5),F("spin").onclick=()=>N(-1,!v),F("plus").onclick=()=>ae(g*1.16),F("minus").onclick=()=>ae(g/1.16),F("home").onclick=()=>ue(),document.querySelectorAll("[data-angle]").forEach(H=>H.onclick=()=>ue(+H.dataset.angle)),F("expand").onclick=()=>{let H=F("stage").classList.toggle("full");F("expand").title=H?"Згорнути":"На весь екран",F("expand").setAttribute("aria-label",F("expand").title),document.body.style.overflow=H?"hidden":""},window.addEventListener("keydown",H=>{H.key==="Escape"&&F("stage").classList.contains("full")&&F("expand").click()});let de=new Map,fe=()=>{let[H,K]=[...de.values()];return Math.hypot(H[0]-K[0],H[1]-K[1])};function ge(){de.clear(),p=performance.now(),E()}i.addEventListener("webglcontextlost",H=>{H.preventDefault(),de.clear(),i.setAttribute("aria-busy","true")}),i.addEventListener("webglcontextrestored",()=>{i.removeAttribute("aria-busy"),ge()}),window.addEventListener("pageshow",ge),document.addEventListener("visibilitychange",()=>{document.hidden||ge()}),window.addEventListener("online",()=>{u&&(M=U(l||g>1.3))}),i.onpointerdown=H=>{try{i.setPointerCapture(H.pointerId)}catch{return}de.set(H.pointerId,[H.clientX,H.clientY]),N()},i.onpointerup=i.onpointercancel=i.onlostpointercapture=H=>{de.delete(H.pointerId),E()},i.onpointermove=H=>{let K=de.get(H.pointerId);if(!K)return;let oe=de.size===2?fe():0;de.set(H.pointerId,[H.clientX,H.clientY]),oe>0?ae(g*fe()/oe):(d-=(H.clientX-K[0])*.009,f=I(f+(H.clientY-K[1])*.009,.002,1.5706),E())},i.addEventListener("wheel",H=>{H.preventDefault(),ae(g*Math.exp(-H.deltaY*.0012))},{passive:!1}),i.onkeydown=H=>{let K=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].indexOf(H.key);K<0||(H.preventDefault(),N(),d+=[-.14,.14,0,0][K],f=I(f+[0,0,.1,-.1][K],.002,1.5706))},ue();async function Z(H){let K=bl(H,s);D(K,H,K.userData.dims);try{await U(!1,K)}catch(ce){throw K.children.forEach(be=>be.geometry.dispose()),ce}let oe=u,_e=[d,f,g];t.remove(oe),u=null;try{return u=K,t.add(u),d=.52,f=.445,g=.97,X(400),i.toDataURL("image/png")}finally{u&&(t.remove(u),u.children.forEach(ce=>{ce.geometry.dispose(),ce.userData.art&&(ce.material.map.dispose(),ce.material.dispose())})),u=oe,t.add(u),[d,f,g]=_e,E()}}function le(H){let K=[d,f,g],oe=document.createElement("canvas");oe.width=oe.height=1160;try{return[d,f,g]=H?[0,.002,1]:[.52,.445,1],X(1160),oe.getContext("2d").drawImage(i,0,0),oe}finally{[d,f,g]=K,E()}}return{rebuild:G,reset:ue,paint:X,preview:Z,full:()=>U(!0),get ready(){return M},capture:le,async glb(){let H={children:u.children.filter(oe=>!oe.userData.art)},K={};return await Promise.all([...new Set(H.children.map(oe=>oe.userData.mat))].filter(oe=>e[oe]).map(async oe=>{await T(oe,!0);let _e=s[oe].map.image,ce=document.createElement("canvas");ce.width=_e.naturalWidth,ce.height=_e.naturalHeight,ce.getContext("2d").drawImage(_e,0,0);let be=await new Promise(j=>ce.toBlob(j,"image/jpeg",.94));if(!be||be.type!=="image/jpeg")throw Error("JPEG");K[oe]=new Uint8Array(await be.arrayBuffer())})),Wh(H,K)}}}function qh(i,e,t,n,s,r,a,o,l,h,c,u,d=!1){let f=e.userData.surface,g=!d&&!u&&r.y>.055&&r.y<.945?qh(i,e,t,n,s,r,a,o,l,h,c,!0,!0):null,v=i.createImageData(t,n),m=v.data,p=new Float32Array(t*n).fill(-1e8);for(let y of e.children){let b=y.userData.mat,_=c[b],P=parseInt(Hs[b][0].slice(1),16),R=y.geometry.attributes.position.array,E=y.geometry.attributes.uv.array,I=y.geometry.attributes.normal.array,M=Math.max(0,Math.min(4,Math.round(Math.log2(512/((b==="black"?23:b==="grey"?36:b==="red"?44:b==="brown"?38:48)*s*1.1)))));_&&(_=_[M]);let T=512>>M,U=[],D=[],G=[],X=[],L=[],F=[],N=Ba.has(b);if(!(d&&["Foundation","Paving","Joint","Tomb","Upper cap","Ledger"].includes(y.name)))for(let ae=0;ae<R.length;ae+=9){for(let ce=0;ce<3;ce++){let be=ae+ce*3,j=R[be],se=R[be+1],x=R[be+2];F[ce]=se,d&&(se=2*f-se),U[ce]=(o.x*j+o.z*x-l)*s+t/2,D[ce]=(h-a.x*j-a.y*se-a.z*x)*s+n/2,G[ce]=r.x*j+r.y*se+r.z*x;let q=-.49*I[be]+.76*I[be+1]+.43*I[be+2],O=Math.max(0,(-.49+r.x)*I[be]+(.76+r.y)*I[be+1]+(.43+r.z)*I[be+2])/Math.hypot(r.x-.49,r.y+.76,r.z+.43),Y=I[be+1],te=Math.abs(I[be]*r.x+Y*r.y+I[be+2]*r.z),pe=Math.pow(1-Math.min(1,te),4),J=N?Math.exp(-((Math.sin(r.x*3.1+I[be]*4-se*.0024+j*.0038-.36)*3.9)**2)):0;L[ce]=N||b==="gold"||b==="glass"?2+Math.max(0,Y)*13+Math.max(0,q)*7+Math.pow(O,54)*132+25*pe+J*14:0,X[ce]=b==="frost"?.32+.83*Math.max(0,q)+.1*Math.max(0,Y)+Math.pow(O,19)*.23:.53+.6*Math.max(0,q)+.1*Math.max(0,Y)+Math.pow(O,26)*.31}let ue=U[0]-U[2],de=U[1]-U[2],fe=D[0]-D[2],ge=D[1]-D[2],Z=ue*ge-de*fe;if(Math.abs(Z)<.001)continue;let le=Math.max(0,Math.ceil(Math.min(U[0],U[1],U[2]))),H=Math.min(t-1,Math.floor(Math.max(U[0],U[1],U[2]))),K=Math.max(0,Math.ceil(Math.min(D[0],D[1],D[2]))),oe=Math.min(n-1,Math.floor(Math.max(D[0],D[1],D[2]))),_e=ae/3*2;for(let ce=K;ce<=oe;ce++)for(let be=le;be<=H;be++){let j=((be-U[2])*ge-(ce-D[2])*de)/Z;if(j<-1e-5)continue;let se=((ce-D[2])*ue-(be-U[2])*fe)/Z,x=1-j-se;if(se<-1e-5||x<-1e-5)continue;let q=ce*t+be,O=j*G[0]+se*G[1]+x*G[2];if(p[q]>O)continue;let Y=F[0]*j+F[1]*se+F[2]*x;if(d&&Y<f+.08)continue;let te=y.userData.data;if(te){let re=Xh(E[_e]*j+E[_e+2]*se+E[_e+4]*x,te.width),ne=Xh(1-E[_e+1]*j-E[_e+3]*se-E[_e+5]*x,te.height),Se=4*(ne*te.width+re);if(r.z<=0||te.data[Se+3]<128)continue;p[q]=O,m.set(te.data.subarray(Se,Se+4),q*4);continue}p[q]=O;let pe=X[0]*j+X[1]*se+X[2]*x,J=P>>16,A=P>>8&255,S=P&255;if(_){let re=Math.floor(T*(E[_e]*j+E[_e+2]*se+E[_e+4]*x))&T-1,ne=Math.floor(-T*(E[_e+1]*j+E[_e+3]*se+E[_e+5]*x))&T-1,Se=(ne*T+re)*4;J=_[Se],A=_[Se+1],S=_[Se+2]}let B=q*4,ee=L[0]*j+L[1]*se+L[2]*x;if(_){let re=b==="red"?[130,66,55]:b==="black"?[24,25,26]:b==="grey"?[154,152,152]:b==="grass"?[58,87,27]:[85,63,54],ne=Math.max(.085,.29-.04*s);J+=(re[0]-J)*ne,A+=(re[1]-A)*ne,S+=(re[2]-S)*ne}if(g&&N&&Math.abs(Y-f)<.045&&g[B+3]){let re=.17+.27*(1-r.y)**3;m[B]=(J*pe+ee)*(1-re)+g[B]*re,m[B+1]=(A*pe+ee)*(1-re)+g[B+1]*re,m[B+2]=(S*pe+ee)*(1-re)+g[B+2]*re,m[B+3]=255;continue}m[B]=J*pe+ee,m[B+1]=A*pe+ee,m[B+2]=S*pe+ee,m[B+3]=255}}}if(d)return m;if(!u){let y=Math.max(1,Math.round(s*.96)),b=[y,y*t,(t+1)*y,(t-1)*y];for(let _=y;_<n-y;_++)for(let P=y;P<t-y;P++){let R=_*t+P,E=p[R];if(E<-1e6)continue;let I=0;for(let T=0;T<4;T++){let U=b[T],D=p[R+U]-E,G=p[R-U]-E,X=Math.max(D,G);D+G>.28&&X>.33&&X<12&&(I+=Math.min(1,(D+G)*.88)*(1-X/12))}let w=R*4,M=1-I*.108;m[w]*=M,m[w+1]*=M,m[w+2]*=M}}i.putImageData(v,0,0)}function Xh(i,e){return Math.max(0,Math.min(e-1,Math.floor(i*e)))}var Zh=["stone","base","tile","cover","vase","shelf","lamp","bench","table","border","portrait","cross","stripe","accent"],Va=["black","grey","red","brown"],Ws=["none","left","right","both"],Yh=["no","yes"],Kh=[Va,Va,Va,["grass","chips","cut","solid"],Ws,Ws,Ws,Ws.slice(0,3),Ws.slice(0,3),["none","low","fence"],["none","rect","oval"],Yh,Yh,Va];function Jh(i){let e=Zh.map((t,n)=>Math.max(0,Kh[n].indexOf(i[t]))).join("");return"v1-"+[i.id,i.h,i.w,i.t,e].join("-")}function $h(i){let e=/^v1-([A-Z][0-9]{1,2})-(\d{2,3})-(\d{2,3})-(\d{1,2})-([0-3]{14})$/.exec(i);if(!e)return;let[,t,n,s,r,a]=e,o={id:t,h:+n,w:+s,t:+r};for(let[l,h]of Zh.entries()){let c=Kh[l][+a[l]];if(!c)return;(h!=="accent"||Ph(t))&&(o[h]=c)}return o}var K0=i=>Jh(i)+(i.install?"-m":"");function Qh(i,e){if(typeof i!="string"||i.length>70)return;let t=$h(i.replace(/-m$/,""));if(!(!t||!Object.hasOwn(e,t.id))){for(let[n,[s,r]]of Object.entries(Lh(t.id)))if(t[n]<s||t[n]>r)return;if(t.install=i.endsWith("-m"),K0(t)===i)return t}}var jh={mat:{black:"media/tekstura-chorne-habro.webp",red:"media/tekstura-chervonyi-hranit.webp",grey:"media/tekstura-siryi-hranit.webp",brown:"media/tekstura-korychnevyi-hranit.webp",grass:"media/tekstura-hazon-kvitnyka.webp"},thumbs:{G1:"media/pamiatnyk-kombinovanyi-dva-hranity-g1-360.webp",A2:"media/pamiatnyk-klasychnyi-poloha-duha-a2-360.webp",A3:"media/pamiatnyk-klasychnyi-khvylya-a3-360.webp",D1:"media/pamiatnyk-podviinyi-podviyna-khvylya-d1-360.webp",K1:"media/pamiatnyk-dytiachyi-chervone-sertse-k1-360.webp",T1:"media/pamiatnyk-dlia-molodi-vysoka-stela-t1-360.webp",A1:"media/pamiatnyk-klasychnyi-pryama-stela-a1-360.webp",A4:"media/pamiatnyk-klasychnyi-bichnyy-khrest-a4-360.webp",A5:"media/pamiatnyk-klasychnyi-fihurna-arka-a5-360.webp",A6:"media/pamiatnyk-klasychnyi-skosheni-kuty-a6-360.webp",A7:"media/pamiatnyk-klasychnyi-pivkolo-a7-360.webp",A8:"media/pamiatnyk-klasychnyi-trapetsiya-a8-360.webp",A9:"media/pamiatnyk-klasychnyi-hotychne-sklepinnya-a9-360.webp",A10:"media/pamiatnyk-klasychnyi-kamyanyy-shchyt-a10-360.webp",A11:"media/pamiatnyk-klasychnyi-skhodynky-a11-360.webp",A12:"media/pamiatnyk-klasychnyi-diahonalnyy-zriz-a12-360.webp",F1:"media/pamiatnyk-fihurnyi-tyulpan-f1-360.webp",F2:"media/pamiatnyk-fihurnyi-pelyustka-f2-360.webp",F3:"media/pamiatnyk-fihurnyi-vitrylo-f3-360.webp",F4:"media/pamiatnyk-fihurnyi-hrebin-khvyli-f4-360.webp",F5:"media/pamiatnyk-fihurnyi-lira-f5-360.webp",F6:"media/pamiatnyk-fihurnyi-polumya-f6-360.webp",F7:"media/pamiatnyk-fihurnyi-shchyt-iz-vyrizamy-f7-360.webp",F8:"media/pamiatnyk-fihurnyi-kraplyna-f8-360.webp",F9:"media/pamiatnyk-fihurnyi-myaki-hrani-f9-360.webp",F10:"media/pamiatnyk-fihurnyi-plakucha-verba-f10-360.webp",F11:"media/pamiatnyk-fihurnyi-pero-f11-360.webp",F12:"media/pamiatnyk-fihurnyi-lotos-f12-360.webp",G2:"media/pamiatnyk-kombinovanyi-podviynyy-kontur-g2-360.webp",G3:"media/pamiatnyk-kombinovanyi-vysoka-vstavka-g3-360.webp",G4:"media/pamiatnyk-kombinovanyi-diahonal-g4-360.webp",G5:"media/pamiatnyk-kombinovanyi-khvylya-v-kameni-g5-360.webp",G6:"media/pamiatnyk-kombinovanyi-dvi-duhy-g6-360.webp",G7:"media/pamiatnyk-kombinovanyi-kutova-rama-g7-360.webp",G8:"media/pamiatnyk-kombinovanyi-obriy-g8-360.webp",G9:"media/pamiatnyk-kombinovanyi-bichni-kryla-g9-360.webp",G10:"media/pamiatnyk-kombinovanyi-vidkryta-knyha-g10-360.webp",G11:"media/pamiatnyk-kombinovanyi-pivmisyats-g11-360.webp",G12:"media/pamiatnyk-kombinovanyi-vkladena-arka-g12-360.webp",D2:"media/pamiatnyk-podviinyi-shyroka-duha-d2-360.webp",D3:"media/pamiatnyk-podviinyi-proriz-khrest-d3-360.webp",D4:"media/pamiatnyk-podviinyi-dvi-plyty-d4-360.webp",D5:"media/pamiatnyk-podviinyi-dvi-stely-d5-360.webp",D6:"media/pamiatnyk-podviinyi-zustrich-khvyl-d6-360.webp",D7:"media/pamiatnyk-podviinyi-arky-z-khrestom-d7-360.webp",D8:"media/pamiatnyk-podviinyi-rozhornuta-knyha-d8-360.webp",D9:"media/pamiatnyk-podviinyi-parni-ovaly-d9-360.webp",D10:"media/pamiatnyk-podviinyi-dvi-vysoty-d10-360.webp",D11:"media/pamiatnyk-podviinyi-sertsya-poruch-d11-360.webp",D12:"media/pamiatnyk-podviinyi-fihurna-peremychka-d12-360.webp",R1:"media/pamiatnyk-rodynnyi-try-arky-r1-360.webp",R2:"media/pamiatnyk-rodynnyi-vysoka-seredyna-r2-360.webp",R3:"media/pamiatnyk-rodynnyi-rodynna-knyha-r3-360.webp",R4:"media/pamiatnyk-rodynnyi-yedyna-plyta-r4-360.webp",R5:"media/pamiatnyk-rodynnyi-try-khvyli-r5-360.webp",R6:"media/pamiatnyk-rodynnyi-tsentralnyy-khrest-r6-360.webp",R7:"media/pamiatnyk-rodynnyi-stupinchastyy-kompleks-r7-360.webp",R8:"media/pamiatnyk-rodynnyi-chotyry-stely-r8-360.webp",R9:"media/pamiatnyk-rodynnyi-arkada-r9-360.webp",R10:"media/pamiatnyk-rodynnyi-vysoki-kryla-r10-360.webp",R11:"media/pamiatnyk-rodynnyi-spilne-sklepinnya-r11-360.webp",R12:"media/pamiatnyk-rodynnyi-rodynnyy-tryptykh-r12-360.webp",C1:"media/pamiatnyk-z-khrestom-pryamyy-khrest-c1-360.webp",C2:"media/pamiatnyk-z-khrestom-khrest-iz-rozshyrennyam-c2-360.webp",C3:"media/pamiatnyk-z-khrestom-trylysnyk-c3-360.webp",C4:"media/pamiatnyk-z-khrestom-khrest-na-artsi-c4-360.webp",C5:"media/pamiatnyk-z-khrestom-khrest-i-vitrylo-c5-360.webp",C6:"media/pamiatnyk-z-khrestom-khrest-u-koli-c6-360.webp",C7:"media/pamiatnyk-z-khrestom-khrest-iz-faskoyu-c7-360.webp",C8:"media/pamiatnyk-z-khrestom-khrest-na-shchyti-c8-360.webp",C9:"media/pamiatnyk-z-khrestom-arka-z-khrestom-c9-360.webp",C10:"media/pamiatnyk-z-khrestom-kamyana-kaplytsya-c10-360.webp",C11:"media/pamiatnyk-z-khrestom-khrest-i-pleche-c11-360.webp",C12:"media/pamiatnyk-khrest-iz-kruhom-c12-360.webp",K2:"media/pamiatnyk-dytiachyi-metelyk-k2-360.webp",K4:"media/pamiatnyk-dytiachyi-sertse-v-ramtsi-k4-360.webp",K7:"media/pamiatnyk-dytiachyi-khmarynka-k7-360.webp",K8:"media/pamiatnyk-knyha-k8-360.webp",K9:"media/pamiatnyk-dytiachyi-dva-kryla-k9-360.webp",K10:"media/pamiatnyk-dytiachyi-kvitka-k10-360.webp",K11:"media/pamiatnyk-dytiachyi-sonechko-k11-360.webp",K12:"media/pamiatnyk-dytiachyi-sertse-pid-arkoyu-k12-360.webp",K13:"media/pamiatnyk-tykhyi-misiats-k13-360.webp",K14:"media/pamiatnyk-dytiachyi-dzvinochok-k14-360.webp",T2:"media/pamiatnyk-osobystyi-znak-t2-360.webp",T3:"media/pamiatnyk-dlia-molodi-krylo-y-sertse-t3-360.webp",T4:"media/pamiatnyk-dlia-molodi-portret-pid-sklom-t4-360.webp",T5:"media/pamiatnyk-dlia-molodi-shyroke-sertse-t5-360.webp",T6:"media/pamiatnyk-dlia-molodi-vysoka-khvylya-t6-360.webp",T7:"media/pamiatnyk-dlia-molodi-svitanok-t7-360.webp",T8:"media/pamiatnyk-dlia-molodi-stela-z-obramlennyam-t8-360.webp",T9:"media/pamiatnyk-dlia-molodi-dvi-pelyustky-t9-360.webp",T10:"media/pamiatnyk-dlia-molodi-smuha-svitla-t10-360.webp",T11:"media/pamiatnyk-dlia-molodi-tykha-voda-t11-360.webp",T12:"media/pamiatnyk-dlia-molodi-vysoke-vitrylo-t12-360.webp",V1:"media/pamiatnyk-viiskovyi-kozatskyy-khrest-v1-360.webp",V2:"media/pamiatnyk-viiskovyi-shchyt-chesti-v2-360.webp",V3:"media/pamiatnyk-viiskovyi-obelisk-v3-360.webp",V4:"media/pamiatnyk-viiskovyi-prapor-v4-360.webp",V5:"media/pamiatnyk-viiskovyi-shevron-v5-360.webp",V6:"media/pamiatnyk-viiskovyi-pamyatnyy-znak-v6-360.webp",V7:"media/pamiatnyk-viiskovyi-pochesna-varta-v7-360.webp",V8:"media/pamiatnyk-viiskovyi-vichnyy-vohon-v8-360.webp",V9:"media/pamiatnyk-viiskovyi-shchyt-i-mech-v9-360.webp",V10:"media/pamiatnyk-viiskovyi-lavrova-hilka-v10-360.webp",V11:"media/pamiatnyk-viiskovyi-khrest-nad-shchytom-v11-360.webp",V12:"media/pamiatnyk-viiskovyi-styah-i-khrest-v12-360.webp",L1:"media/pamiatnyk-z-kolonamy-dorychnyy-portyk-l1-360.webp",L2:"media/pamiatnyk-z-kolonamy-dvi-kolony-l2-360.webp",L3:"media/pamiatnyk-z-kolonamy-hostryy-fronton-l3-360.webp",L4:"media/pamiatnyk-z-kolonamy-kapitel-l4-360.webp",L5:"media/pamiatnyk-z-kolonamy-portal-l5-360.webp",L6:"media/pamiatnyk-z-kolonamy-kolona-z-kiltsyamy-l6-360.webp",L7:"media/pamiatnyk-z-kolonamy-kupol-l7-360.webp",L8:"media/pamiatnyk-z-kolonamy-asymetrychnyy-portyk-l8-360.webp",L9:"media/pamiatnyk-z-kolonamy-kamyana-nisha-l9-360.webp",L10:"media/pamiatnyk-z-kolonamy-podviyna-kolona-l10-360.webp",L11:"media/pamiatnyk-z-kolonamy-zubchastyy-karnyz-l11-360.webp",L12:"media/pamiatnyk-z-kolonamy-skhidchastyy-portal-l12-360.webp",A13:"media/pamiatnyk-klasychnyi-plavnyy-zriz-a13-360.webp",A14:"media/pamiatnyk-klasychnyi-podilska-a14-360.webp",A15:"media/pamiatnyk-klasychnyi-vysoki-plechi-a15-360.webp",A16:"media/pamiatnyk-klasychnyi-nyzkyy-zvid-a16-360.webp",A17:"media/pamiatnyk-klasychnyi-podviynyy-ustup-a17-360.webp",A18:"media/pamiatnyk-klasychnyi-hranovanyy-verkh-a18-360.webp",A19:"media/pamiatnyk-klasychnyi-okruhleni-kuty-a19-360.webp",A20:"media/pamiatnyk-klasychnyi-strilchastyy-verkh-a20-360.webp",A21:"media/pamiatnyk-klasychnyi-symetrychna-khvylya-a21-360.webp",A22:"media/pamiatnyk-klasychnyi-skhidnyy-skhyl-a22-360.webp",A23:"media/pamiatnyk-klasychnyi-live-pleche-a23-360.webp",A24:"media/pamiatnyk-klasychnyi-rozkrytyy-zvid-a24-360.webp",A25:"media/pamiatnyk-klasychnyi-zvuzhena-arka-a25-360.webp",F13:"media/pamiatnyk-fihurnyi-pero-z-obidkom-f13-360.webp",F14:"media/pamiatnyk-fihurnyi-kontur-liry-f14-360.webp",F15:"media/pamiatnyk-fihurnyi-khvylya-z-lystyam-f15-360.webp",F16:"media/pamiatnyk-fihurnyi-kvitkova-arka-f16-360.webp",F17:"media/pamiatnyk-fihurnyi-hran-u-hrani-f17-360.webp",F18:"media/pamiatnyk-fihurnyi-tyulpan-zi-strichkoyu-f18-360.webp",F19:"media/pamiatnyk-fihurnyi-pelyustka-u-rami-f19-360.webp",F20:"media/pamiatnyk-fihurnyi-vuzke-vitrylo-f20-360.webp",F21:"media/pamiatnyk-fihurnyi-hranitnyy-lyst-f21-360.webp",F22:"media/pamiatnyk-fihurnyi-kraplya-z-oreolom-f22-360.webp",F23:"media/pamiatnyk-fihurnyi-lotos-u-ramtsi-f23-360.webp",F24:"media/pamiatnyk-fihurnyi-knyha-z-krylamy-f24-360.webp",F25:"media/pamiatnyk-fihurnyi-rizblenyy-kant-f25-360.webp",G13:"media/pamiatnyk-kombinovanyi-podilska-duha-g13-360.webp",G14:"media/pamiatnyk-kombinovanyi-vysoke-pleche-g14-360.webp",G15:"media/pamiatnyk-kombinovanyi-hotychnyy-vstavnyy-shchyt-g15-360.webp",G16:"media/pamiatnyk-kombinovanyi-podviynyy-skhyl-g16-360.webp",G17:"media/pamiatnyk-kombinovanyi-try-vershyny-g17-360.webp",G18:"media/pamiatnyk-kombinovanyi-khvylya-z-krylamy-g18-360.webp",G19:"media/pamiatnyk-kombinovanyi-chervonyy-ustup-g19-360.webp",G20:"media/pamiatnyk-kombinovanyi-arka-z-pilonamy-g20-360.webp",G21:"media/pamiatnyk-kombinovanyi-kontrastnyy-ustup-g21-360.webp",G22:"media/pamiatnyk-kombinovanyi-dvi-pelyustky-zboku-g22-360.webp",G23:"media/pamiatnyk-kombinovanyi-fihurne-tlo-g23-360.webp",G24:"media/pamiatnyk-kombinovanyi-tonka-smuha-g24-360.webp",G25:"media/pamiatnyk-kombinovanyi-dvokolirnyy-oval-g25-360.webp",D13:"media/pamiatnyk-podviinyi-podviynyy-kupol-d13-360.webp",D14:"media/pamiatnyk-podviinyi-dvi-korony-d14-360.webp",D15:"media/pamiatnyk-podviinyi-parni-skhodynky-d15-360.webp",D16:"media/pamiatnyk-podviinyi-zustrichni-skhyly-d16-360.webp",D17:"media/pamiatnyk-podviinyi-dva-shchyty-d17-360.webp",D18:"media/pamiatnyk-podviinyi-parni-obelisky-d18-360.webp",D19:"media/pamiatnyk-podviinyi-podviyna-lira-d19-360.webp",D20:"media/pamiatnyk-podviinyi-parni-arky-d20-360.webp",D21:"media/pamiatnyk-podviinyi-spilnyy-obriy-d21-360.webp",D22:"media/pamiatnyk-podviinyi-dvi-trapetsiyi-d22-360.webp",D23:"media/pamiatnyk-podviinyi-parnyy-ustup-d23-360.webp",D24:"media/pamiatnyk-podviinyi-dvi-strily-d24-360.webp",D25:"media/pamiatnyk-podviinyi-parni-plechi-d25-360.webp",R13:"media/pamiatnyk-rodynnyi-ryad-obeliskiv-r13-360.webp",R14:"media/pamiatnyk-rodynnyi-try-ustupy-r14-360.webp",R15:"media/pamiatnyk-rodynnyi-chotyry-shchyty-r15-360.webp",R16:"media/pamiatnyk-rodynnyi-potriynyy-obriy-r16-360.webp",R17:"media/pamiatnyk-rodynnyi-panorama-r17-360.webp",R18:"media/pamiatnyk-rodynnyi-chotyry-plechi-r18-360.webp",R19:"media/pamiatnyk-rodynnyi-try-kupoly-r19-360.webp",R20:"media/pamiatnyk-rodynnyi-zubchaste-sklepinnya-r20-360.webp",R21:"media/pamiatnyk-rodynnyi-ryad-arok-r21-360.webp",R22:"media/pamiatnyk-rodynnyi-try-hrani-r22-360.webp",R23:"media/pamiatnyk-rodynnyi-rodynna-khvylya-r23-360.webp",R24:"media/pamiatnyk-rodynnyi-chotyry-vershyny-r24-360.webp",R25:"media/pamiatnyk-rodynnyi-try-tyulpany-r25-360.webp",C13:"media/pamiatnyk-z-khrestom-khrest-bilya-khvyli-c13-360.webp",C14:"media/pamiatnyk-z-khrestom-khrest-na-knyzi-c14-360.webp",C15:"media/pamiatnyk-z-khrestom-khrest-bilya-arky-c15-360.webp",C16:"media/pamiatnyk-z-khrestom-kozatske-zavershennya-c16-360.webp",C17:"media/pamiatnyk-z-khrestom-bichnyy-khrest-i-skhody-c17-360.webp",C18:"media/pamiatnyk-khrest-v-ovali-c18-360.webp",C19:"media/pamiatnyk-z-khrestom-trylysnyk-u-koli-c19-360.webp",C20:"media/pamiatnyk-z-khrestom-khrest-nad-plechyma-c20-360.webp",C21:"media/pamiatnyk-z-khrestom-khrest-bilya-ovalu-c21-360.webp",C22:"media/pamiatnyk-z-khrestom-khrest-nad-skhylom-c22-360.webp",C23:"media/pamiatnyk-z-khrestom-khrest-i-zriz-c23-360.webp",C24:"media/pamiatnyk-z-khrestom-khrest-bilya-shchyta-c24-360.webp",C25:"media/pamiatnyk-z-khrestom-khrest-na-postamenti-c25-360.webp",K15:"media/pamiatnyk-dytiachyi-sertse-z-krylamy-k15-360.webp",K16:"media/pamiatnyk-dytiachyi-malenka-khmarka-k16-360.webp",K17:"media/pamiatnyk-dytiachyi-knyha-z-serdechkom-k17-360.webp",K18:"media/pamiatnyk-dytiachyi-kryla-pid-arkoyu-k18-360.webp",K19:"media/pamiatnyk-sertse-v-koli-k19-360.webp",K20:"media/pamiatnyk-dytiachyi-pelyustka-z-krylamy-k20-360.webp",K21:"media/pamiatnyk-dytiachyi-sertse-nad-knyhoyu-k21-360.webp",K22:"media/pamiatnyk-dytiachyi-kvitka-v-obramlenni-k22-360.webp",K23:"media/pamiatnyk-dytiachyi-sontse-z-krylamy-k23-360.webp",K24:"media/pamiatnyk-dytiachyi-dzvin-iz-sertsem-k24-360.webp",K25:"media/pamiatnyk-dytiachyi-kraplya-z-krylamy-k25-360.webp",K26:"media/pamiatnyk-tykhe-sertse-k26-360.webp",K27:"media/pamiatnyk-dytiachyi-metelyk-u-ramtsi-k27-360.webp",T13:"media/pamiatnyk-dlia-molodi-kryla-svitla-t13-360.webp",T14:"media/pamiatnyk-dlia-molodi-horyzont-t14-360.webp",T15:"media/pamiatnyk-dlia-molodi-khvylya-spohadiv-t15-360.webp",T16:"media/pamiatnyk-dlia-molodi-arka-z-lystyam-t16-360.webp",T17:"media/pamiatnyk-dlia-molodi-vysoka-brama-t17-360.webp",T18:"media/pamiatnyk-dlia-molodi-svitanok-nad-knyhoyu-t18-360.webp",T19:"media/pamiatnyk-dlia-molodi-vysoka-hran-t19-360.webp",T20:"media/pamiatnyk-dlia-molodi-sertse-v-oreoli-t20-360.webp",T21:"media/pamiatnyk-dlia-molodi-struny-t21-360.webp",T22:"media/pamiatnyk-dlia-molodi-dva-vitryla-t22-360.webp",T23:"media/pamiatnyk-dlia-molodi-tykha-techiya-t23-360.webp",T24:"media/pamiatnyk-dlia-molodi-pero-na-svitanku-t24-360.webp",T25:"media/pamiatnyk-dlia-molodi-krylo-nad-vodoyu-t25-360.webp",V13:"media/pamiatnyk-viiskovyi-shchyt-iz-shevronom-v13-360.webp",V14:"media/pamiatnyk-viiskovyi-prapor-na-hraniti-v14-360.webp",V15:"media/pamiatnyk-medalion-na-shchyti-v15-360.webp",V16:"media/pamiatnyk-viiskovyi-khrest-na-obelisku-v16-360.webp",V17:"media/pamiatnyk-viiskovyi-mech-i-arka-v17-360.webp",V18:"media/pamiatnyk-viiskovyi-polumya-na-shchyti-v18-360.webp",V19:"media/pamiatnyk-viiskovyi-prapor-na-shchyti-v19-360.webp",V20:"media/pamiatnyk-viiskovyi-viyskova-vidznaka-v20-360.webp",V21:"media/pamiatnyk-viiskovyi-varta-pamyati-v21-360.webp",V22:"media/pamiatnyk-viiskovyi-strila-i-shevron-v22-360.webp",V23:"media/pamiatnyk-viiskovyi-khrest-zakhysnyka-v23-360.webp",V24:"media/pamiatnyk-viiskovyi-lavry-na-shchyti-v24-360.webp",V25:"media/pamiatnyk-medalion-na-steli-v25-360.webp",L13:"media/pamiatnyk-z-kolonamy-kupol-nad-arkoyu-l13-360.webp",L14:"media/pamiatnyk-z-kolonamy-klasychna-nisha-l14-360.webp",L15:"media/pamiatnyk-z-kolonamy-kolona-i-khvylya-l15-360.webp",L16:"media/pamiatnyk-z-kolonamy-fihurna-kolona-l16-360.webp",L17:"media/pamiatnyk-z-kolonamy-strilchasta-brama-l17-360.webp",L18:"media/pamiatnyk-z-kolonamy-stupinchastyy-dvir-l18-360.webp",L19:"media/pamiatnyk-z-kolonamy-zdvoyena-arka-l19-360.webp",L20:"media/pamiatnyk-z-kolonamy-kolonna-knyha-l20-360.webp",L21:"media/pamiatnyk-z-kolonamy-portyk-zi-shchytom-l21-360.webp",L22:"media/pamiatnyk-z-kolonamy-ovalna-nisha-l22-360.webp",L23:"media/pamiatnyk-z-kolonamy-dvi-vezhi-l23-360.webp",L24:"media/pamiatnyk-z-kolonamy-kolona-zi-skhylom-l24-360.webp",L25:"media/pamiatnyk-z-kolonamy-zvid-nad-knyhoyu-l25-360.webp",C26:"media/pamiatnyk-z-khrestom-troyandy-pravoruch-c26-360.webp",G26:"media/pamiatnyk-kombinovanyi-bahryana-vershyna-g26-360.webp",F26:"media/pamiatnyk-fihurnyi-sribnyy-zhyn-f26-360.webp",C27:"media/pamiatnyk-z-khrestom-khrest-nad-plytoyu-c27-360.webp",C28:"media/pamiatnyk-z-khrestom-khrest-iz-kiotom-c28-360.webp",V26:"media/pamiatnyk-viiskovyi-memorialna-arka-v26-360.webp",F27:"media/pamiatnyk-fihurnyi-suviy-iz-khrestom-f27-360.webp",G27:"media/pamiatnyk-kombinovanyi-bahryana-vershyna-medalyon-g27-360.webp",C29:"media/pamiatnyk-z-khrestom-pelyustka-na-chervonomu-c29-360.webp",G28:"media/pamiatnyk-kombinovanyi-svitle-krylo-g28-360.webp",F28:"media/pamiatnyk-fihurnyi-kartush-iz-portretom-f28-360.webp",F29:"media/pamiatnyk-fihurnyi-kartush-bez-ozdoblennya-f29-360.webp",L26:"media/pamiatnyk-z-kolonamy-portyk-iz-balyustradoyu-l26-360.webp",C30:"media/pamiatnyk-z-khrestom-pelyustka-z-ohorozheyu-c30-360.webp",C31:"media/pamiatnyk-z-khrestom-siryy-khrest-poruch-c31-360.webp",G29:"media/pamiatnyk-kombinovanyi-khvylya-na-balyasynakh-g29-360.webp",A26:"media/pamiatnyk-klasychnyi-tykhyy-skhyl-a26-360.webp",A27:"media/pamiatnyk-klasychnyi-vuzka-romanska-arka-a27-360.webp",A28:"media/pamiatnyk-klasychnyi-arka-z-ustupamy-a28-360.webp",A29:"media/pamiatnyk-klasychnyi-kosyy-verkh-iz-plechem-a29-360.webp",A30:"media/pamiatnyk-klasychnyi-khvylya-iz-zavuzhennyam-a30-360.webp",A31:"media/pamiatnyk-klasychnyi-myaka-korona-a31-360.webp",A32:"media/pamiatnyk-klasychnyi-stela-z-pidkhvatamy-a32-360.webp",A33:"media/pamiatnyk-klasychnyi-plaska-arka-z-faskoyu-a33-360.webp",A34:"media/pamiatnyk-klasychnyi-ovalnyy-verkh-a34-360.webp",A35:"media/pamiatnyk-klasychnyi-podviyna-skladka-a35-360.webp",A36:"media/pamiatnyk-klasychnyi-vyhnutyy-parus-a36-360.webp",A37:"media/pamiatnyk-klasychnyi-pryama-z-kanelyuramy-a37-360.webp",D26:"media/pamiatnyk-podviinyi-spilna-stela-z-ustupamy-d26-360.webp",D27:"media/pamiatnyk-podviinyi-khvylya-z-pidnyatymy-krayamy-d27-360.webp",D28:"media/pamiatnyk-podviinyi-horyzontalna-klasyka-d28-360.webp",D29:"media/pamiatnyk-podviinyi-spilna-lira-d29-360.webp",D30:"media/pamiatnyk-podviinyi-polohyy-dakh-d30-360.webp",D31:"media/pamiatnyk-podviinyi-dvi-polohi-duhy-d31-360.webp",D32:"media/pamiatnyk-podviinyi-barokovi-plechi-d32-360.webp",D33:"media/pamiatnyk-podviinyi-parni-stely-z-prorizom-d33-360.webp",C32:"media/pamiatnyk-z-khrestom-khrest-na-liviy-hrani-c32-360.webp",C33:"media/pamiatnyk-z-khrestom-khrest-na-pryamiy-steli-c33-360.webp",G30:"media/pamiatnyk-kombinovanyi-siryy-bichnyy-zriz-g30-360.webp",G31:"media/pamiatnyk-kombinovanyi-chervona-duha-za-steloyu-g31-360.webp"},alt:{G1:"Пам’ятник G1 «Два граніти». Хвиляста стела з кольоровою бічною накладкою.",A2:"Пам’ятник A2 «Полога дуга». Симетрична стела з м’яким заокругленням.",A3:"Пам’ятник A3 «Хвиля». Плавний перехід від високого лівого краю до правого.",D1:"Пам’ятник D1 «Подвійна хвиля». Спільне поле для двох портретів і широкий квітник.",K1:"Пам’ятник K1 «Червоне серце». Асиметричне серце зі світлою крихтою у квітнику.",T1:"Пам’ятник T1 «Висока стела». Вертикальна рамка для портрета та ярусна основа.",A1:"Пам’ятник A1 «Пряма стела». Пряма стела",A4:"Пам’ятник A4 «Бічний хрест». Бічний хрест",A5:"Пам’ятник A5 «Фігурна арка». Фігурна арка",A6:"Пам’ятник A6 «Скошені кути». Скошені кути",A7:"Пам’ятник A7 «Півколо». Півколо",A8:"Пам’ятник A8 «Трапеція». Трапеція",A9:"Пам’ятник A9 «Готичне склепіння». Готичне склепіння",A10:"Пам’ятник A10 «Кам’яний щит». Кам’яний щит",A11:"Пам’ятник A11 «Сходинки». Сходинки",A12:"Пам’ятник A12 «Діагональний зріз». Діагональний зріз",F1:"Пам’ятник F1 «Тюльпан». Тюльпан",F2:"Пам’ятник F2 «Пелюстка». Пелюстка",F3:"Пам’ятник F3 «Вітрило». Вітрило",F4:"Пам’ятник F4 «Гребінь хвилі». Гребінь хвилі",F5:"Пам’ятник F5 «Ліра». Ліра",F6:"Пам’ятник F6 «Полум’я». Полум’я",F7:"Пам’ятник F7 «Щит із вирізами». Щит із вирізами",F8:"Пам’ятник F8 «Краплина». Краплина",F9:"Пам’ятник F9 «М’які грані». М’які грані",F10:"Пам’ятник F10 «Плакуча верба». Плакуча верба",F11:"Пам’ятник F11 «Перо». Перо",F12:"Пам’ятник F12 «Лотос». Лотос",G2:"Пам’ятник G2 «Подвійний контур». Подвійний контур",G3:"Пам’ятник G3 «Висока вставка». Висока вставка",G4:"Пам’ятник G4 «Діагональ». Діагональ",G5:"Пам’ятник G5 «Хвиля в камені». Хвиля в камені",G6:"Пам’ятник G6 «Дві дуги». Дві дуги",G7:"Пам’ятник G7 «Кутова рама». Кутова рама",G8:"Пам’ятник G8 «Обрій». Обрій",G9:"Пам’ятник G9 «Бічні крила». Бічні крила",G10:"Пам’ятник G10 «Відкрита книга». Відкрита книга",G11:"Пам’ятник G11 «Півмісяць». Півмісяць",G12:"Пам’ятник G12 «Вкладена арка». Вкладена арка",D2:"Пам’ятник D2 «Широка дуга». Широка дуга",D3:"Пам’ятник D3 «Проріз-хрест». Проріз-хрест",D4:"Пам’ятник D4 «Дві плити». Дві плити",D5:"Пам’ятник D5 «Дві стели». Дві стели",D6:"Пам’ятник D6 «Зустріч хвиль». Зустріч хвиль",D7:"Пам’ятник D7 «Арки з хрестом». Арки з хрестом",D8:"Пам’ятник D8 «Розгорнута книга». Розгорнута книга",D9:"Пам’ятник D9 «Парні овали». Парні овали",D10:"Пам’ятник D10 «Дві висоти». Дві висоти",D11:"Пам’ятник D11 «Серця поруч». Серця поруч",D12:"Пам’ятник D12 «Фігурна перемичка». Фігурна перемичка",R1:"Пам’ятник R1 «Три арки». Три арки",R2:"Пам’ятник R2 «Висока середина». Висока середина",R3:"Пам’ятник R3 «Родинна книга». Родинна книга",R4:"Пам’ятник R4 «Єдина плита». Єдина плита",R5:"Пам’ятник R5 «Три хвилі». Три хвилі",R6:"Пам’ятник R6 «Центральний хрест». Центральний хрест",R7:"Пам’ятник R7 «Ступінчастий комплекс». Ступінчастий комплекс",R8:"Пам’ятник R8 «Чотири стели». Чотири стели",R9:"Пам’ятник R9 «Аркада». Аркада",R10:"Пам’ятник R10 «Високі крила». Високі крила",R11:"Пам’ятник R11 «Спільне склепіння». Спільне склепіння",R12:"Пам’ятник R12 «Родинний триптих». Родинний триптих",C1:"Пам’ятник C1 «Прямий хрест». Прямий хрест",C2:"Пам’ятник C2 «Хрест із розширенням». Хрест із розширенням",C3:"Пам’ятник C3 «Трилисник». Трилисник",C4:"Пам’ятник C4 «Хрест на арці». Хрест на арці",C5:"Пам’ятник C5 «Хрест і вітрило». Хрест і вітрило",C6:"Пам’ятник C6 «Хрест у колі». Хрест у колі",C7:"Пам’ятник C7 «Хрест із фаскою». Хрест із фаскою",C8:"Пам’ятник C8 «Хрест на щиті». Хрест на щиті",C9:"Пам’ятник C9 «Арка з хрестом». Арка з хрестом",C10:"Пам’ятник C10 «Кам’яна каплиця». Кам’яна каплиця",C11:"Пам’ятник C11 «Хрест і плече». Хрест і плече",C12:"Пам’ятник C12 «Хрест із круглим тлом» з граніту, вигляд під кутом",K2:"Пам’ятник K2 «Метелик». Метелик",K4:"Пам’ятник K4 «Серце в рамці». Серце в рамці",K7:"Пам’ятник K7 «Хмаринка». Хмаринка",K8:"Пам’ятник K8 «Маленька книга» з граніту, вигляд під кутом",K9:"Пам’ятник K9 «Два крила». Два крила",K10:"Пам’ятник K10 «Квітка». Квітка",K11:"Пам’ятник K11 «Сонечко». Сонечко",K12:"Пам’ятник K12 «Серце під аркою». Серце під аркою",K13:"Пам’ятник K13 «Тихий місяць» з граніту, вигляд під кутом",K14:"Пам’ятник K14 «Дзвіночок». Дзвіночок",T2:"Пам’ятник T2 «Особистий знак» з граніту, вигляд під кутом",T3:"Пам’ятник T3 «Крило й серце». Крило й серце",T4:"Пам’ятник T4 «Портрет під склом». Портрет під склом",T5:"Пам’ятник T5 «Широке серце». Широке серце",T6:"Пам’ятник T6 «Висока хвиля». Висока хвиля",T7:"Пам’ятник T7 «Світанок». Світанок",T8:"Пам’ятник T8 «Стела з обрамленням». Стела з обрамленням",T9:"Пам’ятник T9 «Дві пелюстки». Дві пелюстки",T10:"Пам’ятник T10 «Смуга світла». Смуга світла",T11:"Пам’ятник T11 «Тиха вода». Тиха вода",T12:"Пам’ятник T12 «Високе вітрило». Високе вітрило",V1:"Пам’ятник V1 «Козацький хрест». Козацький хрест",V2:"Пам’ятник V2 «Щит честі». Щит честі",V3:"Пам’ятник V3 «Обеліск». Обеліск",V4:"Пам’ятник V4 «Прапор». Прапор",V5:"Пам’ятник V5 «Шеврон». Шеврон",V6:"Пам’ятник V6 «Пам’ятний знак». Пам’ятний знак",V7:"Пам’ятник V7 «Почесна варта». Почесна варта",V8:"Пам’ятник V8 «Вічний вогонь». Вічний вогонь",V9:"Пам’ятник V9 «Щит і меч». Щит і меч",V10:"Пам’ятник V10 «Лаврова гілка». Лаврова гілка",V11:"Пам’ятник V11 «Хрест над щитом». Хрест над щитом",V12:"Пам’ятник V12 «Стяг і хрест». Стяг і хрест",L1:"Пам’ятник L1 «Доричний портик». Доричний портик",L2:"Пам’ятник L2 «Дві колони». Дві колони",L3:"Пам’ятник L3 «Гострий фронтон». Гострий фронтон",L4:"Пам’ятник L4 «Капітель». Капітель",L5:"Пам’ятник L5 «Портал». Портал",L6:"Пам’ятник L6 «Колона з кільцями». Колона з кільцями",L7:"Пам’ятник L7 «Купол». Купол",L8:"Пам’ятник L8 «Асиметричний портик». Асиметричний портик",L9:"Пам’ятник L9 «Кам’яна ніша». Кам’яна ніша",L10:"Пам’ятник L10 «Подвійна колона». Подвійна колона",L11:"Пам’ятник L11 «Зубчастий карниз». Зубчастий карниз",L12:"Пам’ятник L12 «Східчастий портал». Східчастий портал",A13:"Пам’ятник A13 «Плавний зріз». Плавний зріз",A14:"Пам’ятник A14 «Подільська». Подільська",A15:"Пам’ятник A15 «Високі плечі». Високі плечі",A16:"Пам’ятник A16 «Низький звід». Низький звід",A17:"Пам’ятник A17 «Подвійний уступ». Подвійний уступ",A18:"Пам’ятник A18 «Гранований верх». Гранований верх",A19:"Пам’ятник A19 «Округлені кути». Округлені кути",A20:"Пам’ятник A20 «Стрілчастий верх». Стрілчастий верх",A21:"Пам’ятник A21 «Симетрична хвиля». Симетрична хвиля",A22:"Пам’ятник A22 «Східний схил». Східний схил",A23:"Пам’ятник A23 «Ліве плече». Ліве плече",A24:"Пам’ятник A24 «Розкритий звід». Розкритий звід",A25:"Пам’ятник A25 «Звужена арка». Звужена арка",F13:"Пам’ятник F13 «Перо з обідком». Перо з обідком",F14:"Пам’ятник F14 «Контур ліри». Контур ліри",F15:"Пам’ятник F15 «Хвиля з листям». Хвиля з листям",F16:"Пам’ятник F16 «Квіткова арка». Квіткова арка",F17:"Пам’ятник F17 «Грань у грані». Грань у грані",F18:"Пам’ятник F18 «Тюльпан зі стрічкою». Тюльпан зі стрічкою",F19:"Пам’ятник F19 «Пелюстка у рамі». Пелюстка у рамі",F20:"Пам’ятник F20 «Вузьке вітрило». Вузьке вітрило",F21:"Пам’ятник F21 «Гранітний лист». Гранітний лист",F22:"Пам’ятник F22 «Крапля з ореолом». Крапля з ореолом",F23:"Пам’ятник F23 «Лотос у рамці». Лотос у рамці",F24:"Пам’ятник F24 «Книга з крилами». Книга з крилами",F25:"Пам’ятник F25 «Різьблений кант». Різьблений кант",G13:"Пам’ятник G13 «Подільська дуга». Подільська дуга",G14:"Пам’ятник G14 «Високе плече». Високе плече",G15:"Пам’ятник G15 «Готичний вставний щит». Готичний вставний щит",G16:"Пам’ятник G16 «Подвійний схил». Подвійний схил",G17:"Пам’ятник G17 «Три вершини». Три вершини",G18:"Пам’ятник G18 «Хвиля з крилами». Хвиля з крилами",G19:"Пам’ятник G19 «Червоний уступ». Червоний уступ",G20:"Пам’ятник G20 «Арка з пілонами». Арка з пілонами",G21:"Пам’ятник G21 «Контрастний уступ». Контрастний уступ",G22:"Пам’ятник G22 «Дві пелюстки збоку». Дві пелюстки збоку",G23:"Пам’ятник G23 «Фігурне тло». Фігурне тло",G24:"Пам’ятник G24 «Тонка смуга». Тонка смуга",G25:"Пам’ятник G25 «Двоколірний овал». Двоколірний овал",D13:"Пам’ятник D13 «Подвійний купол». Подвійний купол",D14:"Пам’ятник D14 «Дві корони». Дві корони",D15:"Пам’ятник D15 «Парні сходинки». Парні сходинки",D16:"Пам’ятник D16 «Зустрічні схили». Зустрічні схили",D17:"Пам’ятник D17 «Два щити». Два щити",D18:"Пам’ятник D18 «Парні обеліски». Парні обеліски",D19:"Пам’ятник D19 «Подвійна ліра». Подвійна ліра",D20:"Пам’ятник D20 «Парні арки». Парні арки",D21:"Пам’ятник D21 «Спільний обрій». Спільний обрій",D22:"Пам’ятник D22 «Дві трапеції». Дві трапеції",D23:"Пам’ятник D23 «Парний уступ». Парний уступ",D24:"Пам’ятник D24 «Дві стріли». Дві стріли",D25:"Пам’ятник D25 «Парні плечі». Парні плечі",R13:"Пам’ятник R13 «Ряд обелісків». Ряд обелісків",R14:"Пам’ятник R14 «Три уступи». Три уступи",R15:"Пам’ятник R15 «Чотири щити». Чотири щити",R16:"Пам’ятник R16 «Потрійний обрій». Потрійний обрій",R17:"Пам’ятник R17 «Панорама». Панорама",R18:"Пам’ятник R18 «Чотири плечі». Чотири плечі",R19:"Пам’ятник R19 «Три куполи». Три куполи",R20:"Пам’ятник R20 «Зубчасте склепіння». Зубчасте склепіння",R21:"Пам’ятник R21 «Ряд арок». Ряд арок",R22:"Пам’ятник R22 «Три грані». Три грані",R23:"Пам’ятник R23 «Родинна хвиля». Родинна хвиля",R24:"Пам’ятник R24 «Чотири вершини». Чотири вершини",R25:"Пам’ятник R25 «Три тюльпани». Три тюльпани",C13:"Пам’ятник C13 «Хрест біля хвилі». Хрест біля хвилі",C14:"Пам’ятник C14 «Хрест на книзі». Хрест на книзі",C15:"Пам’ятник C15 «Хрест біля арки». Хрест біля арки",C16:"Пам’ятник C16 «Козацьке завершення». Козацьке завершення",C17:"Пам’ятник C17 «Бічний хрест і сходи». Бічний хрест і сходи",C18:"Пам’ятник C18 «Хрест в овалі» з граніту, вигляд під кутом",C19:"Пам’ятник C19 «Трилисник у колі». Трилисник у колі",C20:"Пам’ятник C20 «Хрест над плечима». Хрест над плечима",C21:"Пам’ятник C21 «Хрест біля овалу». Хрест біля овалу",C22:"Пам’ятник C22 «Хрест над схилом». Хрест над схилом",C23:"Пам’ятник C23 «Хрест і зріз». Хрест і зріз",C24:"Пам’ятник C24 «Хрест біля щита». Хрест біля щита",C25:"Пам’ятник C25 «Хрест на постаменті». Хрест на постаменті",K15:"Пам’ятник K15 «Серце з крилами». Серце з крилами",K16:"Пам’ятник K16 «Маленька хмарка». Маленька хмарка",K17:"Пам’ятник K17 «Книга з сердечком». Книга з сердечком",K18:"Пам’ятник K18 «Крила під аркою». Крила під аркою",K19:"Пам’ятник K19 «Серце в колі» з граніту, вигляд під кутом",K20:"Пам’ятник K20 «Пелюстка з крилами». Пелюстка з крилами",K21:"Пам’ятник K21 «Серце над книгою». Серце над книгою",K22:"Пам’ятник K22 «Квітка в обрамленні». Квітка в обрамленні",K23:"Пам’ятник K23 «Сонце з крилами». Сонце з крилами",K24:"Пам’ятник K24 «Дзвін із серцем». Дзвін із серцем",K25:"Пам’ятник K25 «Крапля з крилами». Крапля з крилами",K26:"Пам’ятник K26 «Тихе серце» з граніту, вигляд під кутом",K27:"Пам’ятник K27 «Метелик у рамці». Метелик у рамці",T13:"Пам’ятник T13 «Крила світла». Крила світла",T14:"Пам’ятник T14 «Горизонт». Горизонт",T15:"Пам’ятник T15 «Хвиля спогадів». Хвиля спогадів",T16:"Пам’ятник T16 «Арка з листям». Арка з листям",T17:"Пам’ятник T17 «Висока брама». Висока брама",T18:"Пам’ятник T18 «Світанок над книгою». Світанок над книгою",T19:"Пам’ятник T19 «Висока грань». Висока грань",T20:"Пам’ятник T20 «Серце в ореолі». Серце в ореолі",T21:"Пам’ятник T21 «Струни». Струни",T22:"Пам’ятник T22 «Два вітрила». Два вітрила",T23:"Пам’ятник T23 «Тиха течія». Тиха течія",T24:"Пам’ятник T24 «Перо на світанку». Перо на світанку",T25:"Пам’ятник T25 «Крило над водою». Крило над водою",V13:"Пам’ятник V13 «Щит із шевроном». Щит із шевроном",V14:"Пам’ятник V14 «Прапор на граніті». Прапор на граніті",V15:"Пам’ятник V15 «Медальйон на щиті» з граніту, вигляд під кутом",V16:"Пам’ятник V16 «Хрест на обеліску». Хрест на обеліску",V17:"Пам’ятник V17 «Меч і арка». Меч і арка",V18:"Пам’ятник V18 «Полум’я на щиті». Полум’я на щиті",V19:"Пам’ятник V19 «Прапор на щиті». Прапор на щиті",V20:"Пам’ятник V20 «Військова відзнака». Військова відзнака",V21:"Пам’ятник V21 «Варта пам’яті». Варта пам’яті",V22:"Пам’ятник V22 «Стріла і шеврон». Стріла і шеврон",V23:"Пам’ятник V23 «Хрест захисника». Хрест захисника",V24:"Пам’ятник V24 «Лаври на щиті». Лаври на щиті",V25:"Пам’ятник V25 «Медальйон на стелі» з граніту, вигляд під кутом",L13:"Пам’ятник L13 «Купол над аркою». Купол над аркою",L14:"Пам’ятник L14 «Класична ніша». Класична ніша",L15:"Пам’ятник L15 «Колона і хвиля». Колона і хвиля",L16:"Пам’ятник L16 «Фігурна колона». Фігурна колона",L17:"Пам’ятник L17 «Стрілчаста брама». Стрілчаста брама",L18:"Пам’ятник L18 «Ступінчастий двір». Ступінчастий двір",L19:"Пам’ятник L19 «Здвоєна арка». Здвоєна арка",L20:"Пам’ятник L20 «Колонна книга». Колонна книга",L21:"Пам’ятник L21 «Портик зі щитом». Портик зі щитом",L22:"Пам’ятник L22 «Овальна ніша». Овальна ніша",L23:"Пам’ятник L23 «Дві вежі». Дві вежі",L24:"Пам’ятник L24 «Колона зі схилом». Колона зі схилом",L25:"Пам’ятник L25 «Звід над книгою». Звід над книгою",C26:"Пам’ятник C26 «Троянди праворуч». Різьблені троянди та хрест на правому краї",G26:"Пам’ятник G26 «Багряна вершина». Червоне крило, прямокутна рамка та лавка",F26:"Пам’ятник F26 «Срібний згин». Хвилясті краї та подвійна світла складка",C27:"Пам’ятник C27 «Хрест над плитою». Восьмикінцевий хрест і горизонтальна плита",C28:"Пам’ятник C28 «Хрест із кіотом». Високий хрест та овальне обрамлення зі зворотного боку",V26:"Пам’ятник V26 «Меморіальна арка». Дві стели під аркою з колонами та центральним хрестом",F27:"Пам’ятник F27 «Сувій із хрестом». Різьблений верх і складки біля основи",G27:"Пам’ятник G27 «Багряна вершина · медальйон». Варіант G26 з овальним кіотом на звороті",C29:"Пам’ятник C29 «Пелюстка на червоному». Хрест зліва, поличка та відкрита квітниця",G28:"Пам’ятник G28 «Світле крило». Сіра вставка з хрестом і чорна стела",F28:"Пам’ятник F28 «Картуш із портретом». Фігурна стела з арковою вершиною та закритою плитою",F29:"Пам’ятник F29 «Картуш без оздоблення». Чистий силует F28 з гладким зворотом і подвійним цоколем",L26:"Пам’ятник L26 «Портик із балюстрадою». Три колони, ступінчастий карниз і точена огорожа",C30:"Пам’ятник C30 «Пелюстка з огорожею». Версія C29 з фігурною огорожею та кулями",C31:"Пам’ятник C31 «Сірий хрест поруч». Окремий хрест ліворуч від прямої стели",G29:"Пам’ятник G29 «Хвиля на балясинах». Бічна колона й піднята квітниця на точених опорах",A26:"Пам’ятник A26 «Тихий схил». Тихий схил",A27:"Пам’ятник A27 «Вузька романська арка». Вузька романська арка",A28:"Пам’ятник A28 «Арка з уступами». Арка з уступами",A29:"Пам’ятник A29 «Косий верх із плечем». Косий верх із плечем",A30:"Пам’ятник A30 «Хвиля із завуженням». Хвиля із завуженням",A31:"Пам’ятник A31 «М’яка корона». М’яка корона",A32:"Пам’ятник A32 «Стела з підхватами». Стела з підхватами",A33:"Пам’ятник A33 «Пласка арка з фаскою». Пласка арка з фаскою",A34:"Пам’ятник A34 «Овальний верх». Овальний верх",A35:"Пам’ятник A35 «Подвійна складка». Подвійна складка",A36:"Пам’ятник A36 «Вигнутий парус». Вигнутий парус",A37:"Пам’ятник A37 «Пряма з канелюрами». Пряма з канелюрами",D26:"Пам’ятник D26 «Спільна стела з уступами». Спільна стела з уступами",D27:"Пам’ятник D27 «Хвиля з піднятими краями». Хвиля з піднятими краями",D28:"Пам’ятник D28 «Горизонтальна класика». Горизонтальна класика",D29:"Пам’ятник D29 «Спільна ліра». Спільна ліра",D30:"Пам’ятник D30 «Пологий дах». Пологий дах",D31:"Пам’ятник D31 «Дві пологі дуги». Дві пологі дуги",D32:"Пам’ятник D32 «Барокові плечі». Барокові плечі",D33:"Пам’ятник D33 «Парні стели з прорізом». Парні стели з прорізом",C32:"Пам’ятник C32 «Хрест на лівій грані». Хрест на лівій грані",C33:"Пам’ятник C33 «Хрест на прямій стелі». Хрест на прямій стелі",G30:"Пам’ятник G30 «Сірий бічний зріз». Сірий бічний зріз",G31:"Пам’ятник G31 «Червона дуга за стелою». Червона дуга за стелою"},photo:{field2:{w:900,h:1200,src:"media/gravis-bahryana-vershyna-900.webp",small:"media/gravis-bahryana-vershyna-450.webp"},field9:{w:900,h:1200,src:"media/gravis-pelyustka-na-chervonomu-900.webp",small:"media/gravis-pelyustka-na-chervonomu-450.webp"},field7:{w:675,h:1200,src:"media/gravis-suviy-iz-khrestom-675.webp",small:"media/gravis-suviy-iz-khrestom-450.webp"},field5:{w:600,h:1200,src:"media/gravis-khrest-iz-kiotom-600.webp",small:"media/gravis-khrest-iz-kiotom-450.webp"},field3:{w:900,h:1200,src:"media/gravis-sribnyy-zhyn-900.webp",small:"media/gravis-sribnyy-zhyn-450.webp"},field4:{w:600,h:1200,src:"media/gravis-khrest-nad-plytoyu-600.webp",small:"media/gravis-khrest-nad-plytoyu-450.webp"},img7:{w:768,h:960,src:"media/gravis-dva-vidtinky-hranitu-768.webp",small:"media/gravis-dva-vidtinky-hranitu-450.webp"},old3:{w:600,h:362,src:"media/gravis-spilna-stela-600.webp",small:"media/gravis-spilna-stela-450.webp"},im8:{w:300,h:400,src:"media/gravis-asymetrychna-khvylya-300.webp",small:"media/gravis-asymetrychna-khvylya-300.webp"},im7:{w:300,h:400,src:"media/gravis-fihurnyy-verkh-300.webp",small:"media/gravis-fihurnyy-verkh-300.webp"},old4:{w:387,h:600,src:"media/gravis-fihurne-nakryttya-387.webp",small:"media/gravis-fihurne-nakryttya-387.webp"},im10:{w:300,h:400,src:"media/gravis-relyefnyy-khrest-300.webp",small:"media/gravis-relyefnyy-khrest-300.webp"},old5:{w:600,h:400,src:"media/gravis-dva-kvitnyky-600.webp",small:"media/gravis-dva-kvitnyky-450.webp"},old6:{w:600,h:400,src:"media/gravis-rodynnyy-portret-600.webp",small:"media/gravis-rodynnyy-portret-450.webp"},im9:{w:300,h:400,src:"media/gravis-portret-na-hraniti-300.webp",small:"media/gravis-portret-na-hraniti-300.webp"},im11:{w:300,h:400,src:"media/gravis-svitla-stela-300.webp",small:"media/gravis-svitla-stela-300.webp"},im12:{w:300,h:400,src:"media/gravis-ovalna-ramka-300.webp",small:"media/gravis-ovalna-ramka-300.webp"},im13:{w:300,h:400,src:"media/gravis-khrest-iz-relyefom-300.webp",small:"media/gravis-khrest-iz-relyefom-300.webp"},old2:{w:378,h:600,src:"media/gravis-betonnyy-pamyatnyk-378.webp",small:"media/gravis-betonnyy-pamyatnyk-378.webp"},img0:{w:540,h:960,src:"media/gravis-hraviyuvannya-portreta-540.webp",small:"media/gravis-hraviyuvannya-portreta-450.webp"}}};window.gravisViewer=Ml;var eu;window.drawModel=i=>{eu??=Ml(document.getElementById("view"),Object.fromEntries(Object.entries(jh.mat).map(([e,t])=>[e,"/gravis/"+t]))),eu.rebuild(Qh(i,xl))};})();

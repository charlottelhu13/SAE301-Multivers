/* Multivers Escape · univers Totally Spies — FICHIER GÉNÉRÉ, ne pas modifier à la main.
   Version tout-en-un de js/totally-spies/ + data/totally-spies.json + Three.js 0.170 (licence MIT), utilisée quand totally-spies.html est ouvert par double-clic.
   Le code source lisible est dans js/totally-spies/. */
(()=>{var Yh="170";var $g=0,hd=1,Yg=2;var Sp=1,Zh=2,Ji=3,Ss=0,wn=1,St=2,zi=0,Es=1,Fi=2,fd=3,dd=4,Zg=5,Qs=100,Jg=101,jg=102,Kg=103,Qg=104,ey=200,ty=201,ny=202,iy=203,Tu=204,Su=205,sy=206,ry=207,oy=208,ay=209,ly=210,cy=211,uy=212,hy=213,fy=214,wu=0,Au=1,Ru=2,Zr=3,Cu=4,Pu=5,Iu=6,Lu=7,wp=0,dy=1,py=2,bs=0,Jh=1,jh=2,Kh=3,ga=4,my=5,Qh=6,ef=7;var Ap=300,Jr=301,jr=302,Du=303,Uu=304,tc=306,An=1e3,tr=1001,Nu=1002,pn=1003,gy=1004;var Ga=1005;var Ui=1006,Gc=1007;var nr=1008;var ts=1009,Rp=1010,Cp=1011,na=1012,tf=1013,ir=1014,Ni=1015,Ei=1016,nf=1017,sf=1018,Kr=1020,Pp=35902,Ip=1021,Lp=1022,xi=1023,Dp=1024,Up=1025,qr=1026,Qr=1027,ya=1028,rf=1029,Np=1030,of=1031;var af=1033,xl=33776,_l=33777,Ml=33778,El=33779,zu=35840,Fu=35841,Bu=35842,Ou=35843,Hu=36196,ku=37492,Gu=37496,Vu=37808,Wu=37809,Xu=37810,qu=37811,$u=37812,Yu=37813,Zu=37814,Ju=37815,ju=37816,Ku=37817,Qu=37818,eh=37819,th=37820,nh=37821,bl=36492,ih=36494,sh=36495,zp=36283,rh=36284,oh=36285,ah=36286;var Tl=2300,lh=2301,Vc=2302,pd=2400,md=2401,gd=2402;var yy=3200,vy=3201;var lf=0,xy=1,Vn="",fn="srgb",ao="srgb-linear",nc="linear",Rt="srgb";var Sr=7680;var yd=519,_y=512,My=513,Ey=514,Fp=515,by=516,Ty=517,Sy=518,wy=519,ch=35044;var vd="300 es",Ki=2e3,Sl=2001,ws=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,uh=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function dn(n,e,t){return Math.max(e,Math.min(t,n))}function Ay(n,e){return(n%e+e)%e}function Xc(n,e,t){return(1-t)*n+t*e}function Di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var j=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],y=s[0],m=s[3],p=s[6],b=s[1],_=s[4],v=s[7],D=s[2],R=s[5],I=s[8];return r[0]=o*y+a*b+l*D,r[3]=o*m+a*_+l*R,r[6]=o*p+a*v+l*I,r[1]=c*y+u*b+h*D,r[4]=c*m+u*_+h*R,r[7]=c*p+u*v+h*I,r[2]=f*y+d*b+g*D,r[5]=f*m+d*_+g*R,r[8]=f*p+d*v+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qc.makeScale(e,t)),this}rotate(e){return this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new ut;function Bp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ry(){let n=wl("canvas");return n.style.display="block",n}var xd={};function jo(n){n in xd||(xd[n]=!0,console.warn(n))}function Cy(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Py(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Iy(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mt={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Rt&&(n.r=es(n.r),n.g=es(n.g),n.b=es(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(n.r=$r(n.r),n.g=$r(n.g),n.b=$r(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Vn?nc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _d=[.64,.33,.3,.6,.15,.06],Md=[.2126,.7152,.0722],Ed=[.3127,.329],bd=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[ao]:{primaries:_d,whitePoint:Ed,transfer:nc,toXYZ:bd,fromXYZ:Td,luminanceCoefficients:Md,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:_d,whitePoint:Ed,transfer:Rt,toXYZ:bd,fromXYZ:Td,luminanceCoefficients:Md,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var wr,hh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wr===void 0&&(wr=wl("canvas")),wr.width=e.width,wr.height=e.height;let i=wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ly=0,Al=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dy=0,Bn=class n extends ws{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=tr,s=tr,r=Ui,o=nr,a=xi,l=ts,c=n.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Qi(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Nu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Nu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Ap;Bn.DEFAULT_ANISOTROPY=1;var Nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,D=(p+1)/2,R=(u+f)/4,I=(h+y)/4,C=(g+m)/4;return _>v&&_>D?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=R/i,r=I/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=R/s,r=C/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=I/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-y)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fh=class extends ws{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends fh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rl=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*y,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let D=Math.sqrt(_),R=Math.atan2(D,p*b);m=Math.sin(m*R)/D,a=Math.sin(a*R)/D}let v=a*b;if(l=l*m+f*v,c=c*m+d*v,u=u*m+g*v,h=h*m+y*v,m===1-a){let D=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=D,c*=D,u*=D,h*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new w,Sd=new Qn,ns=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Wa.subVectors(this.max,ko),Ar.subVectors(e.a,ko),Rr.subVectors(e.b,ko),Cr.subVectors(e.c,ko),ms.subVectors(Rr,Ar),gs.subVectors(Cr,Rr),qs.subVectors(Ar,Cr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-qs.z,qs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,qs.z,0,-qs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-qs.y,qs.x,0];return!Zc(t,Ar,Rr,Cr,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Ar,Rr,Cr,Wa))?!1:(Xa.crossVectors(ms,gs),t=[Xa.x,Xa.y,Xa.z],Zc(t,Ar,Rr,Cr,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xi=[new w,new w,new w,new w,new w,new w,new w,new w],gi=new w,Va=new ns,Ar=new w,Rr=new w,Cr=new w,ms=new w,gs=new w,qs=new w,ko=new w,Wa=new w,Xa=new w,$s=new w;function Zc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),u=i.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Uy=new ns,Go=new w,Jc=new w,As=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Uy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Jc)),this.expandByPoint(Go.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new w,jc=new w,qa=new w,ys=new w,Kc=new w,$a=new w,Qc=new w,ia=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=ys.dot(this.direction),l=-ys.dot(qa),c=ys.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jc).addScaledVector(qa,f),d}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){Kc.subVectors(t,e),$a.subVectors(i,e),Qc.crossVectors(Kc,$a);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,e);let l=a*this.direction.dot($a.crossVectors(ys,$a));if(l<0)return null;let c=a*this.direction.dot(Kc.cross(ys));if(c<0||l+c>o)return null;let u=-a*ys.dot(Qc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,g,y,m)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ny,e,zy)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),vs.crossVectors(i,kn),vs.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),vs.crossVectors(i,kn)),vs.normalize(),Ya.crossVectors(kn,vs),s[0]=vs.x,s[4]=Ya.x,s[8]=kn.x,s[1]=vs.y,s[5]=Ya.y,s[9]=kn.y,s[2]=vs.z,s[6]=Ya.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],b=i[3],_=i[7],v=i[11],D=i[15],R=s[0],I=s[4],C=s[8],E=s[12],x=s[1],L=s[5],O=s[9],F=s[13],H=s[2],X=s[6],V=s[10],ne=s[14],q=s[3],he=s[7],Me=s[11],Se=s[15];return r[0]=o*R+a*x+l*H+c*q,r[4]=o*I+a*L+l*X+c*he,r[8]=o*C+a*O+l*V+c*Me,r[12]=o*E+a*F+l*ne+c*Se,r[1]=u*R+h*x+f*H+d*q,r[5]=u*I+h*L+f*X+d*he,r[9]=u*C+h*O+f*V+d*Me,r[13]=u*E+h*F+f*ne+d*Se,r[2]=g*R+y*x+m*H+p*q,r[6]=g*I+y*L+m*X+p*he,r[10]=g*C+y*O+m*V+p*Me,r[14]=g*E+y*F+m*ne+p*Se,r[3]=b*R+_*x+v*H+D*q,r[7]=b*I+_*L+v*X+D*he,r[11]=b*C+_*O+v*V+D*Me,r[15]=b*E+_*F+v*ne+D*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+y*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=h*m*c-y*f*c+y*l*d-a*m*d-h*l*p+a*f*p,_=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,v=u*y*c-g*h*c+g*a*d-o*y*d-u*a*p+o*h*p,D=g*h*l-u*y*l-g*a*f+o*y*f+u*a*m-o*h*m,R=t*b+i*_+s*v+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=b*I,e[1]=(y*f*r-h*m*r-y*s*d+i*m*d+h*s*p-i*f*p)*I,e[2]=(a*m*r-y*l*r+y*s*c-i*m*c-a*s*p+i*l*p)*I,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*I,e[4]=_*I,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*I,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*I,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*I,e[8]=v*I,e[9]=(g*h*r-u*y*r-g*i*d+t*y*d+u*i*p-t*h*p)*I,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*p+t*a*p)*I,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*I,e[12]=D*I,e[13]=(u*y*s-g*h*s+g*i*f-t*y*f-u*i*m+t*h*m)*I,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*m-t*a*m)*I,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,y=o*u,m=o*h,p=a*h,b=l*c,_=l*u,v=l*h,D=i.x,R=i.y,I=i.z;return s[0]=(1-(y+p))*D,s[1]=(d+v)*D,s[2]=(g-_)*D,s[3]=0,s[4]=(d-v)*R,s[5]=(1-(f+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+_)*I,s[9]=(m-b)*I,s[10]=(1-(f+y))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yi.copy(this);let c=1/r,u=1/o,h=1/a;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ki){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(a===Ki)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Sl)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ki){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*c,d=(i+s)*u,g,y;if(a===Ki)g=(o+r)*h,y=-2*h;else if(a===Sl)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new w,yi=new Et,Ny=new w(0,0,0),zy=new w(1,1,1),vs=new w,Ya=new w,kn=new w,wd=new Et,Ad=new Qn,ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fy=0,Rd=new w,Ir=new Qn,$i=new Et,Za=new w,Vo=new w,By=new w,Oy=new Qn,Cd=new w(1,0,0),Pd=new w(0,1,0),Id=new w(0,0,1),Ld={type:"added"},Hy={type:"removed"},Lr={type:"childadded",child:null},eu={type:"childremoved",child:null},gn=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new w,t=new ei,i=new Qn,s=new w(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new ut}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Za.copy(e):Za.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Vo,Za,this.up):$i.lookAt(Za,Vo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix($i),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hy),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};gn.DEFAULT_UP=new w(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new w,Yi=new w,tu=new w,Zi=new w,Dr=new w,Ur=new w,Dd=new w,nu=new w,iu=new w,su=new w,ru=new Nt,ou=new Nt,au=new Nt,Ms=class n{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){vi.subVectors(s,t),Yi.subVectors(i,t),tu.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(Yi),l=vi.dot(tu),c=Yi.dot(Yi),u=Yi.dot(tu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,i),au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(e,t,i,s){return vi.subVectors(i,t),Yi.subVectors(e,t),vi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),vi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,i),Ur.subVectors(r,i),nu.subVectors(e,i);let l=Dr.dot(nu),c=Ur.dot(nu);if(l<=0&&c<=0)return t.copy(i);iu.subVectors(e,s);let u=Dr.dot(iu),h=Ur.dot(iu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Dr,o);su.subVectors(e,r);let d=Dr.dot(su),g=Ur.dot(su);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ur,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Dd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Dd,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function lu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Ay(e,1),t=dn(t,0,1),i=dn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=Op[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return mt.fromWorkingColorSpace(Tn.copy(this),e),Math.round(dn(Tn.r*255,0,255))*65536+Math.round(dn(Tn.g*255,0,255))*256+Math.round(dn(Tn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=fn){mt.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Ja);let i=Xc(xs.h,Ja.h,t),s=Xc(xs.s,Ja.s,t),r=Xc(xs.l,Ja.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new pe;pe.NAMES=Op;var ky=0,Bi=class extends ws{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=Qi(),this.name="",this.blending=Es,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Su,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tu&&(i.blendSrc=this.blendSrc),this.blendDst!==Su&&(i.blendDst=this.blendDst),this.blendEquation!==Qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gt=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new w,ja=new j,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ch,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}};var Cl=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pl=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qe=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gy=0,Kn=new Et,cu=new gn,Nr=new w,Gn=new ns,Wo=new ns,hn=new w,pt=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bp(e)?Pl:Cl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Gn.min,Wo.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,Wo.max),Gn.expandByPoint(hn)):(Gn.expandByPoint(Wo.min),Gn.expandByPoint(Wo.max))}Gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)hn.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),hn.add(Nr)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new w,l[C]=new w;let c=new w,u=new w,h=new w,f=new j,d=new j,g=new j,y=new w,m=new w;function p(C,E,x){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,x),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(L),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),a[C].add(y),a[E].add(y),a[x].add(y),l[C].add(m),l[E].add(m),l[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,E=b.length;C<E;++C){let x=b[C],L=x.start,O=x.count;for(let F=L,H=L+O;F<H;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new w,v=new w,D=new w,R=new w;function I(C){D.fromBufferAttribute(s,C),R.copy(D);let E=a[C];_.copy(E),_.sub(D.multiplyScalar(D.dot(E))).normalize(),v.crossVectors(R,E);let L=v.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,E=b.length;C<E;++C){let x=b[C],L=x.start,O=x.count;for(let F=L,H=L+O;F<H;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,u=new w,h=new w;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Vt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ud=new Et,Ys=new ia,Ka=new As,Nd=new w,Qa=new w,el=new w,tl=new w,uu=new w,nl=new w,zd=new w,il=new w,ie=class extends gn{constructor(e=new pt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(uu.fromBufferAttribute(h,e),o?nl.addScaledVector(uu,u):nl.addScaledVector(uu.sub(t),u))}t.add(nl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(Ka.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Ka,Nd)===null||Ys.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Ud),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,D=_;v<D;v+=3){let R=a.getX(v),I=a.getX(v+1),C=a.getX(v+2);s=sl(this,p,e,i,c,u,h,R,I,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=sl(this,o,e,i,c,u,h,b,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,D=_;v<D;v+=3){let R=v,I=v+1,C=v+2;s=sl(this,p,e,i,c,u,h,R,I,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=m,_=m+1,v=m+2;s=sl(this,o,e,i,c,u,h,b,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vy(n,e,t,i,s,r,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ss,a),l===null)return null;il.copy(a),il.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:n}}function sl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Qa),n.getVertexPosition(l,el),n.getVertexPosition(c,tl);let u=Vy(n,e,t,i,Qa,el,tl,zd);if(u){let h=new w;Ms.getBarycoord(zd,Qa,el,tl,h),s&&(u.uv=Ms.getInterpolatedAttribute(s,a,l,c,h,new j)),r&&(u.uv1=Ms.getInterpolatedAttribute(r,a,l,c,h,new j)),o&&(u.normal=Ms.getInterpolatedAttribute(o,a,l,c,h,new w),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new w,materialIndex:0};Ms.getNormal(Qa,el,tl,f.normal),u.face=f,u.barycoord=h}return u}var ve=class n extends pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2));function g(y,m,p,b,_,v,D,R,I,C,E){let x=v/I,L=D/C,O=v/2,F=D/2,H=R/2,X=I+1,V=C+1,ne=0,q=0,he=new w;for(let Me=0;Me<V;Me++){let Se=Me*L-F;for(let je=0;je<X;je++){let xt=je*x-O;he[y]=xt*b,he[m]=Se*_,he[p]=H,c.push(he.x,he.y,he.z),he[y]=0,he[m]=0,he[p]=R>0?1:-1,u.push(he.x,he.y,he.z),h.push(je/I),h.push(1-Me/C),ne+=1}}for(let Me=0;Me<C;Me++)for(let Se=0;Se<I;Se++){let je=f+Se+X*Me,xt=f+Se+X*(Me+1),K=f+(Se+1)+X*(Me+1),ce=f+(Se+1)+X*Me;l.push(je,xt,ce),l.push(xt,K,ce),q+=6}a.addGroup(d,q,E),d+=q,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function In(n){let e={};for(let t=0;t<n.length;t++){let i=eo(n[t]);for(let s in i)e[s]=i[s]}return e}function Wy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Cs={clone:eo,merge:In},Xy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xy,this.fragmentShader=qy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=Wy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Il=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new w,Fd=new j,Bd=new j,Sn=class extends Il{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uh*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Bd),t.subVectors(Bd,Fd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zr=-90,Fr=1,ph=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(zr,Fr,e,t);s.layers=this.layers,this.add(s);let r=new Sn(zr,Fr,e,t);r.layers=this.layers,this.add(r);let o=new Sn(zr,Fr,e,t);o.layers=this.layers,this.add(o);let a=new Sn(zr,Fr,e,t);a.layers=this.layers,this.add(a);let l=new Sn(zr,Fr,e,t);l.layers=this.layers,this.add(l);let c=new Sn(zr,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ll=class extends Bn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Jr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mh=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ll(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:zi});r.uniforms.tEquirect.value=t;let o=new ie(s,r),a=t.minFilter;return t.minFilter===nr&&(t.minFilter=Ui),new ph(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},hu=new w,$y=new w,Yy=new ut,ji=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hu.subVectors(i,t).cross($y.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yy.getNormalMatrix(e),s=this.coplanarPoint(hu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new As,rl=new w,ra=class{constructor(e=new ji,t=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ki){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],b=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-d,v-p).normalize(),i[1].setComponents(l+r,f+c,m+d,v+p).normalize(),i[2].setComponents(l+o,f+u,m+g,v+b).normalize(),i[3].setComponents(l-o,f-u,m-g,v-b).normalize(),i[4].setComponents(l-a,f-h,m-y,v-_).normalize(),t===Ki)i[5].setComponents(l+a,f+h,m+y,v+_).normalize();else if(t===Sl)i[5].setComponents(a,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zy(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wt=class n extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let _=0;_<c;_++){let v=_*h-r;g.push(v,-b,0),y.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,v=b+c*(p+1),D=b+1+c*(p+1),R=b+1+c*p;d.push(_,v,R),d.push(v,D,R)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Jy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jy=`#ifdef USE_ALPHAHASH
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
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cv=`#ifdef USE_IRIDESCENCE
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
#endif`,uv=`#ifdef USE_BUMPMAP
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xv=`#define PI 3.141592653589793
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
} // validated`,_v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kv=`uniform bool receiveShadow;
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
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Yv=`struct PhysicalMaterial {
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
}`,Zv=`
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,n_=`#if DEPTH_PACKING == 3200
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
}`,i_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,p_=`#define MATCAP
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
}`,m_=`#define NORMAL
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
}`,g_=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,x_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,E_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,T_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Jy,alphahash_pars_fragment:jy,alphamap_fragment:Ky,alphamap_pars_fragment:Qy,alphatest_fragment:ev,alphatest_pars_fragment:tv,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:lv,iridescence_fragment:cv,bumpmap_pars_fragment:uv,clipping_planes_fragment:hv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:yv,color_vertex:vv,common:xv,cube_uv_reflection_fragment:_v,defaultnormal_vertex:Mv,displacementmap_pars_vertex:Ev,displacementmap_vertex:bv,emissivemap_fragment:Tv,emissivemap_pars_fragment:Sv,colorspace_fragment:wv,colorspace_pars_fragment:Av,envmap_fragment:Rv,envmap_common_pars_fragment:Cv,envmap_pars_fragment:Pv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Gv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Uv,fog_fragment:Nv,fog_pars_fragment:zv,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:Bv,lights_lambert_fragment:Ov,lights_lambert_pars_fragment:Hv,lights_pars_begin:kv,lights_toon_fragment:Vv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:$v,lights_physical_pars_fragment:Yv,lights_fragment_begin:Zv,lights_fragment_maps:Jv,lights_fragment_end:jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:ux,morphtarget_pars_vertex:hx,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:yx,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:Ex,opaque_fragment:bx,packing:Tx,premultiplied_alpha_fragment:Sx,project_vertex:wx,dithering_fragment:Ax,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:Nx,skinning_pars_vertex:zx,skinning_vertex:Fx,skinnormal_vertex:Bx,specularmap_fragment:Ox,specularmap_pars_fragment:Hx,tonemapping_fragment:kx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:$x,worldpos_vertex:Yx,background_vert:Zx,background_frag:Jx,backgroundCube_vert:jx,backgroundCube_frag:Kx,cube_vert:Qx,cube_frag:e_,depth_vert:t_,depth_frag:n_,distanceRGBA_vert:i_,distanceRGBA_frag:s_,equirect_vert:r_,equirect_frag:o_,linedashed_vert:a_,linedashed_frag:l_,meshbasic_vert:c_,meshbasic_frag:u_,meshlambert_vert:h_,meshlambert_frag:f_,meshmatcap_vert:d_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:y_,meshphong_frag:v_,meshphysical_vert:x_,meshphysical_frag:__,meshtoon_vert:M_,meshtoon_frag:E_,points_vert:b_,points_frag:T_,shadow_vert:S_,shadow_frag:w_,sprite_vert:A_,sprite_frag:R_},ge={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Li={basic:{uniforms:In([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:In([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new pe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:In([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:In([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:In([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new pe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:In([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:In([ge.points,ge.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:In([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:In([ge.common,ge.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:In([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:In([ge.sprite,ge.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:In([ge.common,ge.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:In([ge.lights,ge.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Li.physical={uniforms:In([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ol={r:0,b:0,g:0},Js=new ei,C_=new Et;function P_(n,e,t,i,s,r,o){let a=new pe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function y(b){let _=!1,v=g(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===tc)?(u===void 0&&(u=new ie(new ve(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:eo(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Js.copy(_.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Js)),u.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,(h!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ie(new Wt(2,2),new Kt({name:"BackgroundMaterial",uniforms:eo(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(ol,Hp(n)),i.buffers.color.setClear(ol.r,ol.g,ol.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:y,addToRenderList:m}}function I_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(x,L,O,F,H){let X=!1,V=h(F,O,L);r!==V&&(r=V,c(r.object)),X=d(x,F,O,H),X&&g(x,F,O,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(x,L,O,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,L,O){let F=O.wireframe===!0,H=i[x.id];H===void 0&&(H={},i[x.id]=H);let X=H[L.id];X===void 0&&(X={},H[L.id]=X);let V=X[F];return V===void 0&&(V=f(l()),X[F]=V),V}function f(x){let L=[],O=[],F=[];for(let H=0;H<t;H++)L[H]=0,O[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:F,object:x,attributes:{},index:null}}function d(x,L,O,F){let H=r.attributes,X=L.attributes,V=0,ne=O.getAttributes();for(let q in ne)if(ne[q].location>=0){let Me=H[q],Se=X[q];if(Se===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(Se=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(Se=x.instanceColor)),Me===void 0||Me.attribute!==Se||Se&&Me.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(x,L,O,F){let H={},X=L.attributes,V=0,ne=O.getAttributes();for(let q in ne)if(ne[q].location>=0){let Me=X[q];Me===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(Me=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(Me=x.instanceColor));let Se={};Se.attribute=Me,Me&&Me.data&&(Se.data=Me.data),H[q]=Se,V++}r.attributes=H,r.attributesNum=V,r.index=F}function y(){let x=r.newAttributes;for(let L=0,O=x.length;L<O;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){let O=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;O[x]=1,F[x]===0&&(n.enableVertexAttribArray(x),F[x]=1),H[x]!==L&&(n.vertexAttribDivisor(x,L),H[x]=L)}function b(){let x=r.newAttributes,L=r.enabledAttributes;for(let O=0,F=L.length;O<F;O++)L[O]!==x[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function _(x,L,O,F,H,X,V){V===!0?n.vertexAttribIPointer(x,L,O,H,X):n.vertexAttribPointer(x,L,O,F,H,X)}function v(x,L,O,F){y();let H=F.attributes,X=O.getAttributes(),V=L.defaultAttributeValues;for(let ne in X){let q=X[ne];if(q.location>=0){let he=H[ne];if(he===void 0&&(ne==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),ne==="instanceColor"&&x.instanceColor&&(he=x.instanceColor)),he!==void 0){let Me=he.normalized,Se=he.itemSize,je=e.get(he);if(je===void 0)continue;let xt=je.buffer,K=je.type,ce=je.bytesPerElement,Ue=K===n.INT||K===n.UNSIGNED_INT||he.gpuType===tf;if(he.isInterleavedBufferAttribute){let fe=he.data,Xe=fe.stride,nt=he.offset;if(fe.isInstancedInterleavedBuffer){for(let Je=0;Je<q.locationSize;Je++)p(q.location+Je,fe.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Je=0;Je<q.locationSize;Je++)m(q.location+Je);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let Je=0;Je<q.locationSize;Je++)_(q.location+Je,Se/q.locationSize,K,Me,Xe*ce,(nt+Se/q.locationSize*Je)*ce,Ue)}else{if(he.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)p(q.location+fe,he.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<q.locationSize;fe++)m(q.location+fe);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let fe=0;fe<q.locationSize;fe++)_(q.location+fe,Se/q.locationSize,K,Me,Se*ce,Se/q.locationSize*fe*ce,Ue)}}else if(V!==void 0){let Me=V[ne];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(q.location,Me);break;case 3:n.vertexAttrib3fv(q.location,Me);break;case 4:n.vertexAttrib4fv(q.location,Me);break;default:n.vertexAttrib1fv(q.location,Me)}}}}b()}function D(){C();for(let x in i){let L=i[x];for(let O in L){let F=L[O];for(let H in F)u(F[H].object),delete F[H];delete L[O]}delete i[x]}}function R(x){if(i[x.id]===void 0)return;let L=i[x.id];for(let O in L){let F=L[O];for(let H in F)u(F[H].object),delete F[H];delete L[O]}delete i[x.id]}function I(x){for(let L in i){let O=i[L];if(O[x.id]===void 0)continue;let F=O[x.id];for(let H in F)u(F[H].object),delete F[H];delete O[x.id]}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function L_(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*f[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function D_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==xi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ts&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ni&&!C)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:D,maxSamples:R}}function U_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ji,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let b=r?0:i,_=b*4,v=p.clippingState||null;l.value=v,v=u(g,f,_,d);for(let D=0;D!==_;++D)v[D]=t[D];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==y;++_,v+=4)o.copy(h[_]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function N_(n){let e=new WeakMap;function t(o,a){return a===Du?o.mapping=Jr:a===Uu&&(o.mapping=jr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Du||a===Uu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var to=class extends Il{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wr=4,Od=[.125,.215,.35,.446,.526,.582],er=20,fu=new to,Hd=new pe,du=null,pu=0,mu=0,gu=!1,Ks=(1+Math.sqrt(5))/2,Br=1/Ks,kd=[new w(-Ks,Br,0),new w(Ks,Br,0),new w(-Br,0,Ks),new w(Br,0,Ks),new w(0,Ks,-Br),new w(0,Ks,Br),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],Dl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(du,pu,mu),this._renderer.xr.enabled=gu,e.scissorTest=!1,al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:Ei,format:xi,colorSpace:ao,depthBuffer:!1},s=Gd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z_(r)),this._blurMaterial=F_(r,e,t)}return s}_compileMaterial(e){let t=new ie(this._lodPlanes[0],e);this._renderer.compile(t,fu)}_sceneToCubeUV(e,t,i,s){let a=new Sn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Hd),u.toneMapping=bs,u.autoClear=!1;let d=new gt({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new ie(new ve,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(Hd),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;al(s,b*_,p>2?_:0,_,_),u.setRenderTarget(s),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Jr||e.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;al(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,fu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kd[(s-r-1)%kd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*er-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):er;m>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${er}`);let p=[],b=0;for(let I=0;I<er;++I){let C=I/y,E=Math.exp(-C*C/2);p.push(E),I===0?b+=E:I<m&&(b+=2*E)}for(let I=0;I<p.length;I++)p[I]=p[I]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[s],D=3*v*(s>_-Wr?s-_+Wr:0),R=4*(this._cubeSize-v);al(t,D,R,3*v,2*v),l.setRenderTarget(t),l.render(h,fu)}};function z_(n){let e=[],t=[],i=[],s=n,r=n-Wr+1+Od.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Wr?l=Od[o-n+Wr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let R=0;R<d;R++){let I=R%3*2/3-1,C=R>2?0:-1,E=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];b.set(E,y*g*R),_.set(f,m*g*R);let x=[R,R,R,R,R,R];v.set(x,p*g*R)}let D=new pt;D.setAttribute("position",new Vt(b,y)),D.setAttribute("uv",new Vt(_,m)),D.setAttribute("faceIndex",new Vt(v,p)),e.push(D),s>Wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gd(n,e,t){let i=new Ln(n,e,t);return i.texture.mapping=tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function al(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function F_(n,e,t){let i=new Float32Array(er),s=new w(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Vd(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Wd(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function cf(){return`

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
	`}function B_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Du||l===Uu,u=l===Jr||l===jr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Dl(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Dl(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function O_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function H_(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let _=0,v=b.length;_<v;_+=3){let D=b[_+0],R=b[_+1],I=b[_+2];f.push(D,R,R,I,I,D)}}else if(g!==void 0){let b=g.array;y=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let D=_+0,R=_+1,I=_+2;f.push(D,R,R,I,I,D)}}else return;let m=new(Bp(f)?Pl:Cl)(f,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function k_(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function h(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*y[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function G_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function V_(n,e,t){let i=new WeakMap,s=new Nt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let E=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let v=a.attributes.position.count*_,D=1;v>e.maxTextureSize&&(D=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*D*4*h),I=new Rl(R,v,D,h);I.type=Ni,I.needsUpdate=!0;let C=_*4;for(let x=0;x<h;x++){let L=m[x],O=p[x],F=b[x],H=v*D*4*x;for(let X=0;X<L.count;X++){let V=X*C;d===!0&&(s.fromBufferAttribute(L,X),R[H+V+0]=s.x,R[H+V+1]=s.y,R[H+V+2]=s.z,R[H+V+3]=0),g===!0&&(s.fromBufferAttribute(O,X),R[H+V+4]=s.x,R[H+V+5]=s.y,R[H+V+6]=s.z,R[H+V+7]=0),y===!0&&(s.fromBufferAttribute(F,X),R[H+V+8]=s.x,R[H+V+9]=s.y,R[H+V+10]=s.z,R[H+V+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new j(v,D)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function W_(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ul=class extends Bn{constructor(e,t,i,s,r,o,a,l,c,u=qr){if(u!==qr&&u!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===qr&&(i=ir),i===void 0&&u===Qr&&(i=Kr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gp=new Bn,Xd=new Ul(1,1),Vp=new Rl,Wp=new dh,Xp=new Ll,qd=[],$d=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ic(n,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function Z_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;Jd.set(i),n.uniformMatrix2fv(this.addr,!1,Jd),on(t,i)}}function J_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),on(t,i)}}function j_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),on(t,i)}}function K_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function nM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function oM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Xd.compareFunction=Fp,r=Xd):r=Gp,t.setTexture2D(e||r,s)}function aM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wp,s)}function lM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xp,s)}function cM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vp,s)}function uM(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return $_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return j_;case 5124:case 35670:return K_;case 35667:case 35671:return Q_;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return nM;case 36294:return iM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}function hM(n,e){n.uniform1fv(this.addr,e)}function fM(n,e){let t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function dM(n,e){let t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function pM(n,e){let t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function mM(n,e){let t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gM(n,e){let t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yM(n,e){let t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vM(n,e){n.uniform1iv(this.addr,e)}function xM(n,e){n.uniform2iv(this.addr,e)}function _M(n,e){n.uniform3iv(this.addr,e)}function MM(n,e){n.uniform4iv(this.addr,e)}function EM(n,e){n.uniform1uiv(this.addr,e)}function bM(n,e){n.uniform2uiv(this.addr,e)}function TM(n,e){n.uniform3uiv(this.addr,e)}function SM(n,e){n.uniform4uiv(this.addr,e)}function wM(n,e,t){let i=this.cache,s=e.length,r=ic(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gp,r[o])}function AM(n,e,t){let i=this.cache,s=e.length,r=ic(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wp,r[o])}function RM(n,e,t){let i=this.cache,s=e.length,r=ic(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xp,r[o])}function CM(n,e,t){let i=this.cache,s=e.length,r=ic(t,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vp,r[o])}function PM(n){switch(n){case 5126:return hM;case 35664:return fM;case 35665:return dM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return yM;case 5124:case 35670:return vM;case 35667:case 35671:return xM;case 35668:case 35672:return _M;case 35669:case 35673:return MM;case 5125:return EM;case 36294:return bM;case 36295:return TM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}var gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=uM(t.type)}},yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PM(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},yu=/(\w+)(\])?(\[|\.)?/g;function jd(n,e){n.seq.push(e),n.map[e.id]=e}function IM(n,e,t){let i=n.name,s=i.length;for(yu.lastIndex=0;;){let r=yu.exec(i),o=yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jd(t,c===void 0?new gh(a,n,e):new yh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new vh(a),jd(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);IM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Kd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var LM=37297,DM=0;function UM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Qd=new ut;function NM(n){mt._getMatrix(Qd,mt.workingColorSpace,n);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case nc:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ep(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+UM(n.getShaderSource(e),o)}else return s}function zM(n,e){let t=NM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function FM(n,e){let t;switch(e){case Jh:t="Linear";break;case jh:t="Reinhard";break;case Kh:t="Cineon";break;case ga:t="ACESFilmic";break;case Qh:t="AgX";break;case ef:t="Neutral";break;case my:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new w;function BM(){mt.getLuminanceCoefficients(ll);let n=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function HM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ko(n){return n!==""}function tp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GM=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(n){return n.replace(GM,WM)}var VM=new Map;function WM(n,e){let t=ot[e];if(t===void 0){let i=VM.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xh(t)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(n){return n.replace(XM,qM)}function qM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $M(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function YM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Jr:case jr:e="ENVMAP_TYPE_CUBE";break;case tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ZM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case jr:e="ENVMAP_MODE_REFRACTION";break}return e}function JM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wp:e="ENVMAP_BLENDING_MULTIPLY";break;case dy:e="ENVMAP_BLENDING_MIX";break;case py:e="ENVMAP_BLENDING_ADD";break}return e}function jM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function KM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$M(t),c=YM(t),u=ZM(t),h=JM(t),f=jM(t),d=OM(t),g=HM(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),p.length>0&&(p+=`
`)):(m=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),p=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?ot.tonemapping_pars_fragment:"",t.toneMapping!==bs?FM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,zM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=xh(o),o=tp(o,t),o=np(o,t),a=xh(a),a=tp(a,t),a=np(a,t),o=ip(o),a=ip(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+o,v=b+p+a,D=Kd(s,s.VERTEX_SHADER,_),R=Kd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,D),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(R).trim(),X=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,D,R);else{let ne=ep(s,D,"vertex"),q=ep(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+ne+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(V=!1);V&&(L.diagnostics={runnable:X,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(R),C=new Yr(s,y),E=kM(s,y)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,LM)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=R,this}var QM=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mh(e),t.set(e,i)),i}},Mh=class{constructor(e){this.id=QM++,this.code=e,this.usedTimes=0}};function e1(n,e,t,i,s,r,o){let a=new sa,l=new _h,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,x,L,O,F){let H=O.fog,X=F.geometry,V=E.isMeshStandardMaterial?O.environment:null,ne=(E.isMeshStandardMaterial?t:e).get(E.envMap||V),q=ne&&ne.mapping===tc?ne.image.height:null,he=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=Me!==void 0?Me.length:0,je=0;X.morphAttributes.position!==void 0&&(je=1),X.morphAttributes.normal!==void 0&&(je=2),X.morphAttributes.color!==void 0&&(je=3);let xt,K,ce,Ue;if(he){let Lt=Li[he];xt=Lt.vertexShader,K=Lt.fragmentShader}else xt=E.vertexShader,K=E.fragmentShader,l.update(E),ce=l.getVertexShaderID(E),Ue=l.getFragmentShaderID(E);let fe=n.getRenderTarget(),Xe=n.state.buffers.depth.getReversed(),nt=F.isInstancedMesh===!0,Je=F.isBatchedMesh===!0,Mt=!!E.map,ee=!!E.matcap,le=!!ne,P=!!E.aoMap,Oe=!!E.lightMap,re=!!E.bumpMap,Ce=!!E.normalMap,me=!!E.displacementMap,Ye=!!E.emissiveMap,Ae=!!E.metalnessMap,A=!!E.roughnessMap,M=E.anisotropy>0,B=E.clearcoat>0,Z=E.dispersion>0,te=E.iridescence>0,J=E.sheen>0,Ne=E.transmission>0,ye=M&&!!E.anisotropyMap,Re=B&&!!E.clearcoatMap,dt=B&&!!E.clearcoatNormalMap,oe=B&&!!E.clearcoatRoughnessMap,Pe=te&&!!E.iridescenceMap,Ze=te&&!!E.iridescenceThicknessMap,tt=J&&!!E.sheenColorMap,Ie=J&&!!E.sheenRoughnessMap,_t=!!E.specularMap,ht=!!E.specularColorMap,Ft=!!E.specularIntensityMap,U=Ne&&!!E.transmissionMap,xe=Ne&&!!E.thicknessMap,$=!!E.gradientMap,Q=!!E.alphaMap,we=E.alphaTest>0,Ee=!!E.alphaHash,lt=!!E.extensions,Yt=bs;E.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let En={shaderID:he,shaderType:E.type,shaderName:E.name,vertexShader:xt,fragmentShader:K,defines:E.defines,customVertexShaderID:ce,customFragmentShaderID:Ue,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Je,batchingColor:Je&&F._colorsTexture!==null,instancing:nt,instancingColor:nt&&F.instanceColor!==null,instancingMorph:nt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ao,alphaToCoverage:!!E.alphaToCoverage,map:Mt,matcap:ee,envMap:le,envMapMode:le&&ne.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:Oe,bumpMap:re,normalMap:Ce,displacementMap:f&&me,emissiveMap:Ye,normalMapObjectSpace:Ce&&E.normalMapType===xy,normalMapTangentSpace:Ce&&E.normalMapType===lf,metalnessMap:Ae,roughnessMap:A,anisotropy:M,anisotropyMap:ye,clearcoat:B,clearcoatMap:Re,clearcoatNormalMap:dt,clearcoatRoughnessMap:oe,dispersion:Z,iridescence:te,iridescenceMap:Pe,iridescenceThicknessMap:Ze,sheen:J,sheenColorMap:tt,sheenRoughnessMap:Ie,specularMap:_t,specularColorMap:ht,specularIntensityMap:Ft,transmission:Ne,transmissionMap:U,thicknessMap:xe,gradientMap:$,opaque:E.transparent===!1&&E.blending===Es&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:we,alphaHash:Ee,combine:E.combine,mapUv:Mt&&y(E.map.channel),aoMapUv:P&&y(E.aoMap.channel),lightMapUv:Oe&&y(E.lightMap.channel),bumpMapUv:re&&y(E.bumpMap.channel),normalMapUv:Ce&&y(E.normalMap.channel),displacementMapUv:me&&y(E.displacementMap.channel),emissiveMapUv:Ye&&y(E.emissiveMap.channel),metalnessMapUv:Ae&&y(E.metalnessMap.channel),roughnessMapUv:A&&y(E.roughnessMap.channel),anisotropyMapUv:ye&&y(E.anisotropyMap.channel),clearcoatMapUv:Re&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:dt&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&y(E.sheenRoughnessMap.channel),specularMapUv:_t&&y(E.specularMap.channel),specularColorMapUv:ht&&y(E.specularColorMap.channel),specularIntensityMapUv:Ft&&y(E.specularIntensityMap.channel),transmissionMapUv:U&&y(E.transmissionMap.channel),thicknessMapUv:xe&&y(E.thicknessMap.channel),alphaMapUv:Q&&y(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ce||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Mt||Q),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Xe,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:je,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Mt&&E.map.isVideoTexture===!0&&mt.getTransfer(E.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ye&&E.emissiveMap.isVideoTexture===!0&&mt.getTransfer(E.emissiveMap.colorSpace)===Rt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===St,flipSided:E.side===wn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:lt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&E.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return En.vertexUv1s=c.has(1),En.vertexUv2s=c.has(2),En.vertexUv3s=c.has(3),c.clear(),En}function p(E){let x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)x.push(L),x.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(b(x,E),_(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function b(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function _(E,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let x=g[E.type],L;if(x){let O=Li[x];L=Cs.clone(O.uniforms)}else L=E.uniforms;return L}function D(E,x){let L;for(let O=0,F=u.length;O<F;O++){let H=u[O];if(H.cacheKey===x){L=H,++L.usedTimes;break}}return L===void 0&&(L=new KM(n,x,E,r),u.push(L)),L}function R(E){if(--E.usedTimes===0){let x=u.indexOf(E);u[x]=u[u.length-1],u.pop(),E.destroy()}}function I(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:R,releaseShaderCache:I,programs:u,dispose:C}}function t1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function n1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function op(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,g,y,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function a(h,f,d,g,y,m){let p=o(h,f,d,g,y,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,y,m){let p=o(h,f,d,g,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||n1),i.length>1&&i.sort(f||rp),s.length>1&&s.sort(f||rp)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function i1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new op,n.set(i,[o])):s>=r.length?(o=new op,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function s1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new pe};break;case"SpotLight":t={position:new w,direction:new w,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new w,halfWidth:new w,halfHeight:new w};break}return n[e.id]=t,t}}}function r1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var o1=0;function a1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function l1(n){let e=new s1,t=r1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new w);let s=new w,r=new Et,o=new Et;function a(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,b=0,_=0,v=0,D=0,R=0,I=0;c.sort(a1);for(let E=0,x=c.length;E<x;E++){let L=c[E],O=L.color,F=L.intensity,H=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=O.r*F,h+=O.g*F,f+=O.b*F;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],F);I++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ne=L.shadow,q=t.get(L);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=L.shadow.matrix,b++}i.directional[d]=V,d++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(O).multiplyScalar(F),V.distance=H,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[y]=V;let ne=L.shadow;if(L.map&&(i.spotLightMap[D]=L.map,D++,ne.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[y]=ne.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=X,v++}y++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(O).multiplyScalar(F),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=V,m++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let ne=L.shadow,q=t.get(L);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,q.shadowCameraNear=ne.camera.near,q.shadowCameraFar=ne.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=V,g++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(F),V.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==D||C.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+D-R,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,C.directionalLength=d,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=D,C.numLightProbes=I,i.version=o1++)}function l(c,u){let h=0,f=0,d=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function ap(n){let e=new l1(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function c1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ap(n),e.set(s,[a])):r>=o.length?(a=new ap(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Eh=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bh=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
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
}`;function f1(n,e,t){let i=new ra,s=new j,r=new j,o=new Nt,a=new Eh({depthPacking:vy}),l=new bh,c={},u=t.maxTextureSize,h={[Ss]:wn,[wn]:Ss,[St]:St},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:u1,fragmentShader:h1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sp;let p=this.type;this.render=function(R,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let E=n.getRenderTarget(),x=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(zi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==Ji&&this.type===Ji,H=p===Ji&&this.type!==Ji;for(let X=0,V=R.length;X<V;X++){let ne=R[X],q=ne.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let he=q.getFrameExtents();if(s.multiply(he),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,q.mapSize.y=r.y)),q.map===null||F===!0||H===!0){let Se=this.type!==Ji?{minFilter:pn,magFilter:pn}:{};q.map!==null&&q.map.dispose(),q.map=new Ln(s.x,s.y,Se),q.map.texture.name=ne.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let Me=q.getViewportCount();for(let Se=0;Se<Me;Se++){let je=q.getViewport(Se);o.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),O.viewport(o),q.updateMatrices(ne,Se),i=q.getFrustum(),v(I,C,q.camera,ne,this.type)}q.isPointLightShadow!==!0&&this.type===Ji&&b(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,x,L)};function b(R,I){let C=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(I,null,C,f,y,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(I,null,C,d,y,null)}function _(R,I,C,E){let x=null,L=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)x=L;else if(x=C.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let O=x.uuid,F=I.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let X=H[F];X===void 0&&(X=x.clone(),H[F]=X,I.addEventListener("dispose",D)),x=X}if(x.visible=I.visible,x.wireframe=I.wireframe,E===Ji?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:h[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=n.properties.get(x);O.light=C}return x}function v(R,I,C,E,x){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Ji)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let F=e.update(R),H=R.material;if(Array.isArray(H)){let X=F.groups;for(let V=0,ne=X.length;V<ne;V++){let q=X[V],he=H[q.materialIndex];if(he&&he.visible){let Me=_(R,he,E,x);R.onBeforeShadow(n,R,I,C,F,Me,q),n.renderBufferDirect(C,null,F,Me,R,q),R.onAfterShadow(n,R,I,C,F,Me,q)}}}else if(H.visible){let X=_(R,H,E,x);R.onBeforeShadow(n,R,I,C,F,X,null),n.renderBufferDirect(C,null,F,X,R,null),R.onAfterShadow(n,R,I,C,F,X,null)}}let O=R.children;for(let F=0,H=O.length;F<H;F++)v(O[F],I,C,E,x)}function D(R){R.target.removeEventListener("dispose",D);for(let C in c){let E=c[C],x=R.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}var d1={[wu]:Au,[Ru]:Iu,[Cu]:Lu,[Zr]:Pu,[Au]:wu,[Iu]:Ru,[Lu]:Cu,[Pu]:Zr};function p1(n,e){function t(){let U=!1,xe=new Nt,$=null,Q=new Nt(0,0,0,0);return{setMask:function(we){$!==we&&!U&&(n.colorMask(we,we,we,we),$=we)},setLocked:function(we){U=we},setClear:function(we,Ee,lt,Yt,En){En===!0&&(we*=Yt,Ee*=Yt,lt*=Yt),xe.set(we,Ee,lt,Yt),Q.equals(xe)===!1&&(n.clearColor(we,Ee,lt,Yt),Q.copy(xe))},reset:function(){U=!1,$=null,Q.set(-1,0,0,0)}}}function i(){let U=!1,xe=!1,$=null,Q=null,we=null;return{setReversed:function(Ee){if(xe!==Ee){let lt=e.get("EXT_clip_control");xe?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);let Yt=we;we=null,this.setClear(Yt)}xe=Ee},getReversed:function(){return xe},setTest:function(Ee){Ee?fe(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(Ee){$!==Ee&&!U&&(n.depthMask(Ee),$=Ee)},setFunc:function(Ee){if(xe&&(Ee=d1[Ee]),Q!==Ee){switch(Ee){case wu:n.depthFunc(n.NEVER);break;case Au:n.depthFunc(n.ALWAYS);break;case Ru:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case Cu:n.depthFunc(n.EQUAL);break;case Pu:n.depthFunc(n.GEQUAL);break;case Iu:n.depthFunc(n.GREATER);break;case Lu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=Ee}},setLocked:function(Ee){U=Ee},setClear:function(Ee){we!==Ee&&(xe&&(Ee=1-Ee),n.clearDepth(Ee),we=Ee)},reset:function(){U=!1,$=null,Q=null,we=null,xe=!1}}}function s(){let U=!1,xe=null,$=null,Q=null,we=null,Ee=null,lt=null,Yt=null,En=null;return{setTest:function(Lt){U||(Lt?fe(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Lt){xe!==Lt&&!U&&(n.stencilMask(Lt),xe=Lt)},setFunc:function(Lt,pi,Vi){($!==Lt||Q!==pi||we!==Vi)&&(n.stencilFunc(Lt,pi,Vi),$=Lt,Q=pi,we=Vi)},setOp:function(Lt,pi,Vi){(Ee!==Lt||lt!==pi||Yt!==Vi)&&(n.stencilOp(Lt,pi,Vi),Ee=Lt,lt=pi,Yt=Vi)},setLocked:function(Lt){U=Lt},setClear:function(Lt){En!==Lt&&(n.clearStencil(Lt),En=Lt)},reset:function(){U=!1,xe=null,$=null,Q=null,we=null,Ee=null,lt=null,Yt=null,En=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,b=null,_=null,v=null,D=null,R=null,I=new pe(0,0,0),C=0,E=!1,x=null,L=null,O=null,F=null,H=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=ne>=2);let he=null,Me={},Se=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),xt=new Nt().fromArray(Se),K=new Nt().fromArray(je);function ce(U,xe,$,Q){let we=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(U,Ee),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<$;lt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(xe+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Ee}let Ue={};Ue[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(Zr),re(!1),Ce(hd),fe(n.CULL_FACE),P(zi);function fe(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Xe(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function nt(U,xe){return h[U]!==xe?(n.bindFramebuffer(U,xe),h[U]=xe,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=xe),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function Je(U,xe){let $=d,Q=!1;if(U){$=f.get(xe),$===void 0&&($=[],f.set(xe,$));let we=U.textures;if($.length!==we.length||$[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,lt=we.length;Ee<lt;Ee++)$[Ee]=n.COLOR_ATTACHMENT0+Ee;$.length=we.length,Q=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,Q=!0);Q&&n.drawBuffers($)}function Mt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let ee={[Qs]:n.FUNC_ADD,[Jg]:n.FUNC_SUBTRACT,[jg]:n.FUNC_REVERSE_SUBTRACT};ee[Kg]=n.MIN,ee[Qg]=n.MAX;let le={[ey]:n.ZERO,[ty]:n.ONE,[ny]:n.SRC_COLOR,[Tu]:n.SRC_ALPHA,[ly]:n.SRC_ALPHA_SATURATE,[oy]:n.DST_COLOR,[sy]:n.DST_ALPHA,[iy]:n.ONE_MINUS_SRC_COLOR,[Su]:n.ONE_MINUS_SRC_ALPHA,[ay]:n.ONE_MINUS_DST_COLOR,[ry]:n.ONE_MINUS_DST_ALPHA,[cy]:n.CONSTANT_COLOR,[uy]:n.ONE_MINUS_CONSTANT_COLOR,[hy]:n.CONSTANT_ALPHA,[fy]:n.ONE_MINUS_CONSTANT_ALPHA};function P(U,xe,$,Q,we,Ee,lt,Yt,En,Lt){if(U===zi){y===!0&&(Xe(n.BLEND),y=!1);return}if(y===!1&&(fe(n.BLEND),y=!0),U!==Zg){if(U!==m||Lt!==E){if((p!==Qs||v!==Qs)&&(n.blendEquation(n.FUNC_ADD),p=Qs,v=Qs),Lt)switch(U){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fi:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,_=null,D=null,R=null,I.set(0,0,0),C=0,m=U,E=Lt}return}we=we||xe,Ee=Ee||$,lt=lt||Q,(xe!==p||we!==v)&&(n.blendEquationSeparate(ee[xe],ee[we]),p=xe,v=we),($!==b||Q!==_||Ee!==D||lt!==R)&&(n.blendFuncSeparate(le[$],le[Q],le[Ee],le[lt]),b=$,_=Q,D=Ee,R=lt),(Yt.equals(I)===!1||En!==C)&&(n.blendColor(Yt.r,Yt.g,Yt.b,En),I.copy(Yt),C=En),m=U,E=!1}function Oe(U,xe){U.side===St?Xe(n.CULL_FACE):fe(n.CULL_FACE);let $=U.side===wn;xe&&($=!$),re($),U.blending===Es&&U.transparent===!1?P(zi):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Q=U.stencilWrite;a.setTest(Q),Q&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){x!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),x=U)}function Ce(U){U!==$g?(fe(n.CULL_FACE),U!==L&&(U===hd?n.cullFace(n.BACK):U===Yg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),L=U}function me(U){U!==O&&(V&&n.lineWidth(U),O=U)}function Ye(U,xe,$){U?(fe(n.POLYGON_OFFSET_FILL),(F!==xe||H!==$)&&(n.polygonOffset(xe,$),F=xe,H=$)):Xe(n.POLYGON_OFFSET_FILL)}function Ae(U){U?fe(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+X-1),he!==U&&(n.activeTexture(U),he=U)}function M(U,xe,$){$===void 0&&(he===null?$=n.TEXTURE0+X-1:$=he);let Q=Me[$];Q===void 0&&(Q={type:void 0,texture:void 0},Me[$]=Q),(Q.type!==U||Q.texture!==xe)&&(he!==$&&(n.activeTexture($),he=$),n.bindTexture(U,xe||Ue[U]),Q.type=U,Q.texture=xe)}function B(){let U=Me[he];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(U){xt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),xt.copy(U))}function Ie(U){K.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function _t(U,xe){let $=c.get(xe);$===void 0&&($=new WeakMap,c.set(xe,$));let Q=$.get(U);Q===void 0&&(Q=n.getUniformBlockIndex(xe,U.name),$.set(U,Q))}function ht(U,xe){let Q=c.get(xe).get(U);l.get(xe)!==Q&&(n.uniformBlockBinding(xe,Q,U.__bindingPointIndex),l.set(xe,Q))}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},he=null,Me={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,b=null,_=null,v=null,D=null,R=null,I=new pe(0,0,0),C=0,E=!1,x=null,L=null,O=null,F=null,H=null,xt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Xe,bindFramebuffer:nt,drawBuffers:Je,useProgram:Mt,setBlending:P,setMaterial:Oe,setFlipSided:re,setCullFace:Ce,setLineWidth:me,setPolygonOffset:Ye,setScissorTest:Ae,activeTexture:A,bindTexture:M,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:te,texImage2D:Pe,texImage3D:Ze,updateUBOMapping:_t,uniformBlockBinding:ht,texStorage2D:dt,texStorage3D:oe,texSubImage2D:J,texSubImage3D:Ne,compressedTexSubImage2D:ye,compressedTexSubImage3D:Re,scissor:tt,viewport:Ie,reset:Ft}}function lp(n,e,t,i){let s=m1(i);switch(t){case Ip:return n*e;case Dp:return n*e;case Up:return n*e*2;case ya:return n*e/s.components*s.byteLength;case rf:return n*e/s.components*s.byteLength;case Np:return n*e*2/s.components*s.byteLength;case of:return n*e*2/s.components*s.byteLength;case Lp:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case af:return n*e*4/s.components*s.byteLength;case xl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:case Ou:return Math.max(n,16)*Math.max(e,8)/4;case zu:case Bu:return Math.max(n,8)*Math.max(e,8)/2;case Hu:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $u:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ju:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case ih:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zp:case rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oh:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m1(n){switch(n){case ts:case Rp:return{byteLength:1,components:1};case na:case Cp:case Ei:return{byteLength:2,components:1};case nf:case sf:return{byteLength:2,components:4};case ir:case tf:case Ni:return{byteLength:4,components:1};case Pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function g1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new j,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return d?new OffscreenCanvas(A,M):wl("canvas")}function y(A,M,B){let Z=1,te=Ae(A);if((te.width>B||te.height>B)&&(Z=B/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(Z*te.width),Ne=Math.floor(Z*te.height);h===void 0&&(h=g(J,Ne));let ye=M?g(J,Ne):h;return ye.width=J,ye.height=Ne,ye.getContext("2d").drawImage(A,0,0,J,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Ne+")."),ye}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(A,M,B,Z,te=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=M;if(M===n.RED&&(B===n.FLOAT&&(J=n.R32F),B===n.HALF_FLOAT&&(J=n.R16F),B===n.UNSIGNED_BYTE&&(J=n.R8)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.R8UI),B===n.UNSIGNED_SHORT&&(J=n.R16UI),B===n.UNSIGNED_INT&&(J=n.R32UI),B===n.BYTE&&(J=n.R8I),B===n.SHORT&&(J=n.R16I),B===n.INT&&(J=n.R32I)),M===n.RG&&(B===n.FLOAT&&(J=n.RG32F),B===n.HALF_FLOAT&&(J=n.RG16F),B===n.UNSIGNED_BYTE&&(J=n.RG8)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RG8UI),B===n.UNSIGNED_SHORT&&(J=n.RG16UI),B===n.UNSIGNED_INT&&(J=n.RG32UI),B===n.BYTE&&(J=n.RG8I),B===n.SHORT&&(J=n.RG16I),B===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGB8UI),B===n.UNSIGNED_SHORT&&(J=n.RGB16UI),B===n.UNSIGNED_INT&&(J=n.RGB32UI),B===n.BYTE&&(J=n.RGB8I),B===n.SHORT&&(J=n.RGB16I),B===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),B===n.UNSIGNED_INT&&(J=n.RGBA32UI),B===n.BYTE&&(J=n.RGBA8I),B===n.SHORT&&(J=n.RGBA16I),B===n.INT&&(J=n.RGBA32I)),M===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),M===n.RGBA){let Ne=te?nc:mt.getTransfer(Z);B===n.FLOAT&&(J=n.RGBA32F),B===n.HALF_FLOAT&&(J=n.RGBA16F),B===n.UNSIGNED_BYTE&&(J=Ne===Rt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(A,M){let B;return A?M===null||M===ir||M===Kr?B=n.DEPTH24_STENCIL8:M===Ni?B=n.DEPTH32F_STENCIL8:M===na&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ir||M===Kr?B=n.DEPTH_COMPONENT24:M===Ni?B=n.DEPTH_COMPONENT32F:M===na&&(B=n.DEPTH_COMPONENT16),B}function D(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==pn&&A.minFilter!==Ui?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function R(A){let M=A.target;M.removeEventListener("dispose",R),C(M),M.isVideoTexture&&u.delete(M)}function I(A){let M=A.target;M.removeEventListener("dispose",I),x(M)}function C(A){let M=i.get(A);if(M.__webglInit===void 0)return;let B=A.source,Z=f.get(B);if(Z){let te=Z[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&E(A),Object.keys(Z).length===0&&f.delete(B)}i.remove(A)}function E(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let B=A.source,Z=f.get(B);delete Z[M.__cacheKey],o.memory.textures--}function x(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let te=0;te<M.__webglFramebuffer[Z].length;te++)n.deleteFramebuffer(M.__webglFramebuffer[Z][te]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=A.textures;for(let Z=0,te=B.length;Z<te;Z++){let J=i.get(B[Z]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(B[Z])}i.remove(A)}let L=0;function O(){L=0}function F(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function H(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function X(A,M){let B=i.get(A);if(A.isVideoTexture&&me(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,A,M);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function V(A,M){let B=i.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function ne(A,M){let B=i.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function q(A,M){let B=i.get(A);if(A.version>0&&B.__version!==A.version){ce(B,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let he={[An]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[Nu]:n.MIRRORED_REPEAT},Me={[pn]:n.NEAREST,[gy]:n.NEAREST_MIPMAP_NEAREST,[Ga]:n.NEAREST_MIPMAP_LINEAR,[Ui]:n.LINEAR,[Gc]:n.LINEAR_MIPMAP_NEAREST,[nr]:n.LINEAR_MIPMAP_LINEAR},Se={[_y]:n.NEVER,[wy]:n.ALWAYS,[My]:n.LESS,[Fp]:n.LEQUAL,[Ey]:n.EQUAL,[Sy]:n.GEQUAL,[by]:n.GREATER,[Ty]:n.NOTEQUAL};function je(A,M){if(M.type===Ni&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ui||M.magFilter===Gc||M.magFilter===Ga||M.magFilter===nr||M.minFilter===Ui||M.minFilter===Gc||M.minFilter===Ga||M.minFilter===nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,he[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,he[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,he[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Me[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==Ga&&M.minFilter!==nr||M.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function xt(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",R));let Z=M.source,te=f.get(Z);te===void 0&&(te={},f.set(Z,te));let J=H(M);if(J!==A.__cacheKey){te[J]===void 0&&(te[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),te[J].usedTimes++;let Ne=te[A.__cacheKey];Ne!==void 0&&(te[A.__cacheKey].usedTimes--,Ne.usedTimes===0&&E(M)),A.__cacheKey=J,A.__webglTexture=te[J].texture}return B}function K(A,M,B){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);let te=xt(A,M),J=M.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+B);let Ne=i.get(J);if(J.version!==Ne.__version||te===!0){t.activeTexture(n.TEXTURE0+B);let ye=mt.getPrimaries(mt.workingColorSpace),Re=M.colorSpace===Vn?null:mt.getPrimaries(M.colorSpace),dt=M.colorSpace===Vn||ye===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let oe=y(M.image,!1,s.maxTextureSize);oe=Ye(M,oe);let Pe=r.convert(M.format,M.colorSpace),Ze=r.convert(M.type),tt=_(M.internalFormat,Pe,Ze,M.colorSpace,M.isVideoTexture);je(Z,M);let Ie,_t=M.mipmaps,ht=M.isVideoTexture!==!0,Ft=Ne.__version===void 0||te===!0,U=J.dataReady,xe=D(M,oe);if(M.isDepthTexture)tt=v(M.format===Qr,M.type),Ft&&(ht?t.texStorage2D(n.TEXTURE_2D,1,tt,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,tt,oe.width,oe.height,0,Pe,Ze,null));else if(M.isDataTexture)if(_t.length>0){ht&&Ft&&t.texStorage2D(n.TEXTURE_2D,xe,tt,_t[0].width,_t[0].height);for(let $=0,Q=_t.length;$<Q;$++)Ie=_t[$],ht?U&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ie.width,Ie.height,Pe,Ze,Ie.data):t.texImage2D(n.TEXTURE_2D,$,tt,Ie.width,Ie.height,0,Pe,Ze,Ie.data);M.generateMipmaps=!1}else ht?(Ft&&t.texStorage2D(n.TEXTURE_2D,xe,tt,oe.width,oe.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Pe,Ze,oe.data)):t.texImage2D(n.TEXTURE_2D,0,tt,oe.width,oe.height,0,Pe,Ze,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&Ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,tt,_t[0].width,_t[0].height,oe.depth);for(let $=0,Q=_t.length;$<Q;$++)if(Ie=_t[$],M.format!==xi)if(Pe!==null)if(ht){if(U)if(M.layerUpdates.size>0){let we=lp(Ie.width,Ie.height,M.format,M.type);for(let Ee of M.layerUpdates){let lt=Ie.data.subarray(Ee*we/Ie.data.BYTES_PER_ELEMENT,(Ee+1)*we/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Ee,Ie.width,Ie.height,1,Pe,lt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ie.width,Ie.height,oe.depth,Pe,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,tt,Ie.width,Ie.height,oe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ie.width,Ie.height,oe.depth,Pe,Ze,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,tt,Ie.width,Ie.height,oe.depth,0,Pe,Ze,Ie.data)}else{ht&&Ft&&t.texStorage2D(n.TEXTURE_2D,xe,tt,_t[0].width,_t[0].height);for(let $=0,Q=_t.length;$<Q;$++)Ie=_t[$],M.format!==xi?Pe!==null?ht?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Ie.width,Ie.height,Pe,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,$,tt,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?U&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ie.width,Ie.height,Pe,Ze,Ie.data):t.texImage2D(n.TEXTURE_2D,$,tt,Ie.width,Ie.height,0,Pe,Ze,Ie.data)}else if(M.isDataArrayTexture)if(ht){if(Ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,tt,oe.width,oe.height,oe.depth),U)if(M.layerUpdates.size>0){let $=lp(oe.width,oe.height,M.format,M.type);for(let Q of M.layerUpdates){let we=oe.data.subarray(Q*$/oe.data.BYTES_PER_ELEMENT,(Q+1)*$/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,Pe,Ze,we)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Pe,Ze,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,oe.width,oe.height,oe.depth,0,Pe,Ze,oe.data);else if(M.isData3DTexture)ht?(Ft&&t.texStorage3D(n.TEXTURE_3D,xe,tt,oe.width,oe.height,oe.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Pe,Ze,oe.data)):t.texImage3D(n.TEXTURE_3D,0,tt,oe.width,oe.height,oe.depth,0,Pe,Ze,oe.data);else if(M.isFramebufferTexture){if(Ft)if(ht)t.texStorage2D(n.TEXTURE_2D,xe,tt,oe.width,oe.height);else{let $=oe.width,Q=oe.height;for(let we=0;we<xe;we++)t.texImage2D(n.TEXTURE_2D,we,tt,$,Q,0,Pe,Ze,null),$>>=1,Q>>=1}}else if(_t.length>0){if(ht&&Ft){let $=Ae(_t[0]);t.texStorage2D(n.TEXTURE_2D,xe,tt,$.width,$.height)}for(let $=0,Q=_t.length;$<Q;$++)Ie=_t[$],ht?U&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Pe,Ze,Ie):t.texImage2D(n.TEXTURE_2D,$,tt,Pe,Ze,Ie);M.generateMipmaps=!1}else if(ht){if(Ft){let $=Ae(oe);t.texStorage2D(n.TEXTURE_2D,xe,tt,$.width,$.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ze,oe)}else t.texImage2D(n.TEXTURE_2D,0,tt,Pe,Ze,oe);m(M)&&p(Z),Ne.__version=J.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ce(A,M,B){if(M.image.length!==6)return;let Z=xt(A,M),te=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let J=i.get(te);if(te.version!==J.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);let Ne=mt.getPrimaries(mt.workingColorSpace),ye=M.colorSpace===Vn?null:mt.getPrimaries(M.colorSpace),Re=M.colorSpace===Vn||Ne===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,Pe=[];for(let Q=0;Q<6;Q++)!dt&&!oe?Pe[Q]=y(M.image[Q],!0,s.maxCubemapSize):Pe[Q]=oe?M.image[Q].image:M.image[Q],Pe[Q]=Ye(M,Pe[Q]);let Ze=Pe[0],tt=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),_t=_(M.internalFormat,tt,Ie,M.colorSpace),ht=M.isVideoTexture!==!0,Ft=J.__version===void 0||Z===!0,U=te.dataReady,xe=D(M,Ze);je(n.TEXTURE_CUBE_MAP,M);let $;if(dt){ht&&Ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,_t,Ze.width,Ze.height);for(let Q=0;Q<6;Q++){$=Pe[Q].mipmaps;for(let we=0;we<$.length;we++){let Ee=$[we];M.format!==xi?tt!==null?ht?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we,0,0,Ee.width,Ee.height,tt,Ee.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we,_t,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we,0,0,Ee.width,Ee.height,tt,Ie,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we,_t,Ee.width,Ee.height,0,tt,Ie,Ee.data)}}}else{if($=M.mipmaps,ht&&Ft){$.length>0&&xe++;let Q=Ae(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,_t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){ht?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe[Q].width,Pe[Q].height,tt,Ie,Pe[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_t,Pe[Q].width,Pe[Q].height,0,tt,Ie,Pe[Q].data);for(let we=0;we<$.length;we++){let lt=$[we].image[Q].image;ht?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we+1,0,0,lt.width,lt.height,tt,Ie,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we+1,_t,lt.width,lt.height,0,tt,Ie,lt.data)}}else{ht?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,tt,Ie,Pe[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_t,tt,Ie,Pe[Q]);for(let we=0;we<$.length;we++){let Ee=$[we];ht?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we+1,0,0,tt,Ie,Ee.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,we+1,_t,tt,Ie,Ee.image[Q])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),J.__version=te.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ue(A,M,B,Z,te,J){let Ne=r.convert(B.format,B.colorSpace),ye=r.convert(B.type),Re=_(B.internalFormat,Ne,ye,B.colorSpace),dt=i.get(M),oe=i.get(B);if(oe.__renderTarget=M,!dt.__hasExternalTextures){let Pe=Math.max(1,M.width>>J),Ze=Math.max(1,M.height>>J);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Re,Pe,Ze,M.depth,0,Ne,ye,null):t.texImage2D(te,J,Re,Pe,Ze,0,Ne,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,te,oe.__webglTexture,0,re(M)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,te,oe.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(A,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let Z=M.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,J=v(M.stencilBuffer,te),Ne=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=re(M);Ce(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,J,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,A)}else{let Z=M.textures;for(let te=0;te<Z.length;te++){let J=Z[te],Ne=r.convert(J.format,J.colorSpace),ye=r.convert(J.type),Re=_(J.internalFormat,Ne,ye,J.colorSpace),dt=re(M);B&&Ce(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Re,M.width,M.height):Ce(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let te=Z.__webglTexture,J=re(M);if(M.depthTexture.format===qr)Ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(M.depthTexture.format===Qr)Ce(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function nt(A){let M=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Z}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Xe(M.__webglFramebuffer,A)}else if(B){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),fe(M.__webglDepthbuffer[Z],A,!1);else{let te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),fe(M.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(A,M,B){let Z=i.get(A);M!==void 0&&Ue(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&nt(A)}function Mt(A){let M=A.texture,B=i.get(A),Z=i.get(M);A.addEventListener("dispose",I);let te=A.textures,J=A.isWebGLCubeRenderTarget===!0,Ne=te.length>1;if(Ne||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,o.memory.textures++),J){B.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ye]=[];for(let Re=0;Re<M.mipmaps.length;Re++)B.__webglFramebuffer[ye][Re]=n.createFramebuffer()}else B.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)B.__webglFramebuffer[ye]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let ye=0,Re=te.length;ye<Re;ye++){let dt=i.get(te[ye]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Ce(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ye=0;ye<te.length;ye++){let Re=te[ye];B.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ye]);let dt=r.convert(Re.format,Re.colorSpace),oe=r.convert(Re.type),Pe=_(Re.internalFormat,dt,oe,Re.colorSpace,A.isXRRenderTarget===!0),Ze=re(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Pe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,B.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),je(n.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Ue(B.__webglFramebuffer[ye][Re],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re);else Ue(B.__webglFramebuffer[ye],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ye=0,Re=te.length;ye<Re;ye++){let dt=te[ye],oe=i.get(dt);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),je(n.TEXTURE_2D,dt),Ue(B.__webglFramebuffer,A,dt,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,0),m(dt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,Z.__webglTexture),je(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Ue(B.__webglFramebuffer[Re],A,M,n.COLOR_ATTACHMENT0,ye,Re);else Ue(B.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ye,0);m(M)&&p(ye),t.unbindTexture()}A.depthBuffer&&nt(A)}function ee(A){let M=A.textures;for(let B=0,Z=M.length;B<Z;B++){let te=M[B];if(m(te)){let J=b(A),Ne=i.get(te).__webglTexture;t.bindTexture(J,Ne),p(J),t.unbindTexture()}}}let le=[],P=[];function Oe(A){if(A.samples>0){if(Ce(A)===!1){let M=A.textures,B=A.width,Z=A.height,te=n.COLOR_BUFFER_BIT,J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(A),ye=M.length>1;if(ye)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Re]);let dt=i.get(M[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,te,n.NEAREST),l===!0&&(le.length=0,P.length=0,le.push(n.COLOR_ATTACHMENT0+Re),A.depthBuffer&&A.resolveDepthBuffer===!1&&(le.push(J),P.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Re]);let dt=i.get(M[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,dt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function re(A){return Math.min(s.maxSamples,A.samples)}function Ce(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Ye(A,M){let B=A.colorSpace,Z=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ao&&B!==Vn&&(mt.getTransfer(B)===Rt?(Z!==xi||te!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=ne,this.setTextureCube=q,this.rebindTextures=Je,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Ce}function y1(n,e){function t(i,s=Vn){let r,o=mt.getTransfer(s);if(i===ts)return n.UNSIGNED_BYTE;if(i===nf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rp)return n.BYTE;if(i===Cp)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===tf)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===Ip)return n.ALPHA;if(i===Lp)return n.RGB;if(i===xi)return n.RGBA;if(i===Dp)return n.LUMINANCE;if(i===Up)return n.LUMINANCE_ALPHA;if(i===qr)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===ya)return n.RED;if(i===rf)return n.RED_INTEGER;if(i===Np)return n.RG;if(i===of)return n.RG_INTEGER;if(i===af)return n.RGBA_INTEGER;if(i===xl||i===_l||i===Ml||i===El)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zu||i===Fu||i===Bu||i===Ou)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hu||i===ku||i===Gu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hu||i===ku)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vu||i===Wu||i===Xu||i===qu||i===$u||i===Yu||i===Zu||i===Ju||i===ju||i===Ku||i===Qu||i===eh||i===th||i===nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$u)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ju)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ju)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ku)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===th)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===ih||i===sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zp||i===rh||i===oh||i===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Th=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},He=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},v1={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:x1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends ws{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,y=new Sh,m=t.getContextAttributes(),p=null,b=null,_=[],v=[],D=new j,R=null,I=new Sn;I.viewport=new Nt;let C=new Sn;C.viewport=new Nt;let E=[I,C],x=new Th,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=_[K];return ce===void 0&&(ce=new Qo,_[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=_[K];return ce===void 0&&(ce=new Qo,_[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=_[K];return ce===void 0&&(ce=new Qo,_[K]=ce),ce.getHandSpace()};function F(K){let ce=v.indexOf(K.inputSource);if(ce===-1)return;let Ue=_[ce];Ue!==void 0&&(Ue.update(K.inputSource,K.frame,c||o),Ue.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let K=0;K<_.length;K++){let ce=v[K];ce!==null&&(v[K]=null,_[K].disconnect(ce))}L=null,O=null,y.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,b=null,xt.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ln(d.framebufferWidth,d.framebufferHeight,{format:xi,type:ts,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ce=null,Ue=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?Qr:qr,Ue=m.stencil?Kr:ir);let Xe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ln(f.textureWidth,f.textureHeight,{format:xi,type:ts,depthTexture:new Ul(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(K){for(let ce=0;ce<K.removed.length;ce++){let Ue=K.removed[ce],fe=v.indexOf(Ue);fe>=0&&(v[fe]=null,_[fe].disconnect(Ue))}for(let ce=0;ce<K.added.length;ce++){let Ue=K.added[ce],fe=v.indexOf(Ue);if(fe===-1){for(let nt=0;nt<_.length;nt++)if(nt>=v.length){v.push(Ue),fe=nt;break}else if(v[nt]===null){v[nt]=Ue,fe=nt;break}if(fe===-1)break}let Xe=_[fe];Xe&&Xe.connect(Ue)}}let V=new w,ne=new w;function q(K,ce,Ue){V.setFromMatrixPosition(ce.matrixWorld),ne.setFromMatrixPosition(Ue.matrixWorld);let fe=V.distanceTo(ne),Xe=ce.projectionMatrix.elements,nt=Ue.projectionMatrix.elements,Je=Xe[14]/(Xe[10]-1),Mt=Xe[14]/(Xe[10]+1),ee=(Xe[9]+1)/Xe[5],le=(Xe[9]-1)/Xe[5],P=(Xe[8]-1)/Xe[0],Oe=(nt[8]+1)/nt[0],re=Je*P,Ce=Je*Oe,me=fe/(-P+Oe),Ye=me*-P;if(ce.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ye),K.translateZ(me),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Xe[10]===-1)K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Ae=Je+me,A=Mt+me,M=re-Ye,B=Ce+(fe-Ye),Z=ee*Mt/A*Ae,te=le*Mt/A*Ae;K.projectionMatrix.makePerspective(M,B,Z,te,Ae,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function he(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ce=K.near,Ue=K.far;y.texture!==null&&(y.depthNear>0&&(ce=y.depthNear),y.depthFar>0&&(Ue=y.depthFar)),x.near=C.near=I.near=ce,x.far=C.far=I.far=Ue,(L!==x.near||O!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,O=x.far),I.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,x.layers.mask=I.layers.mask|C.layers.mask;let fe=K.parent,Xe=x.cameras;he(x,fe);for(let nt=0;nt<Xe.length;nt++)he(Xe[nt],fe);Xe.length===2?q(x,I,C):x.projectionMatrix.copy(I.projectionMatrix),Me(K,x,fe)};function Me(K,ce,Ue){Ue===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(Ue.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=uh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let Se=null;function je(K,ce){if(u=ce.getViewerPose(c||o),g=ce,u!==null){let Ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let fe=!1;Ue.length!==x.cameras.length&&(x.cameras.length=0,fe=!0);for(let nt=0;nt<Ue.length;nt++){let Je=Ue[nt],Mt=null;if(d!==null)Mt=d.getViewport(Je);else{let le=h.getViewSubImage(f,Je);Mt=le.viewport,nt===0&&(e.setRenderTargetTextures(b,le.colorTexture,f.ignoreDepthValues?void 0:le.depthStencilTexture),e.setRenderTarget(b))}let ee=E[nt];ee===void 0&&(ee=new Sn,ee.layers.enable(nt),ee.viewport=new Nt,E[nt]=ee),ee.matrix.fromArray(Je.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Je.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),nt===0&&(x.matrix.copy(ee.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),fe===!0&&x.cameras.push(ee)}let Xe=s.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")){let nt=h.getDepthInformation(Ue[0]);nt&&nt.isValid&&nt.texture&&y.init(e,nt,s.renderState)}}for(let Ue=0;Ue<_.length;Ue++){let fe=v[Ue],Xe=_[Ue];fe!==null&&Xe!==void 0&&Xe.update(fe,ce,c||o)}Se&&Se(K,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),g=null}let xt=new kp;xt.setAnimationLoop(je),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}},js=new ei,M1=new Et;function E1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,js.copy(v),js.x*=-1,js.y*=-1,js.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler(js)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function b1(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;i.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(g(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",m));let D=_.program;i.updateUBOMapping(b,D);let R=e.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function u(b){let _=h();b.__bindingPointIndex=_;let v=n.createBuffer(),D=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],v=b.uniforms,D=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let R=0,I=v.length;R<I;R++){let C=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,x=C.length;E<x;E++){let L=C[E];if(d(L,R,E,D)===!0){let O=L.__offset,F=Array.isArray(L.value)?L.value:[L.value],H=0;for(let X=0;X<F.length;X++){let V=F[X],ne=y(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+H,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,_,v,D){let R=b.value,I=_+"_"+v;if(D[I]===void 0)return typeof R=="number"||typeof R=="boolean"?D[I]=R:D[I]=R.clone(),!0;{let C=D[I];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return D[I]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function g(b){let _=b.uniforms,v=0,D=16;for(let I=0,C=_.length;I<C;I++){let E=Array.isArray(_[I])?_[I]:[_[I]];for(let x=0,L=E.length;x<L;x++){let O=E[x],F=Array.isArray(O.value)?O.value:[O.value];for(let H=0,X=F.length;H<X;H++){let V=F[H],ne=y(V),q=v%D,he=q%ne.boundary,Me=q+he;v+=he,Me!==0&&D-Me<ne.storage&&(v+=D-Me),O.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=ne.storage}}}let R=v%D;return R>0&&(v+=D-R),b.__size=v,b.__cache={},this}function y(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Nl=class{constructor(e={}){let{canvas:t=Ry(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=bs,this.toneMappingExposure=1;let v=this,D=!1,R=0,I=0,C=null,E=-1,x=null,L=new Nt,O=new Nt,F=null,H=new pe(0),X=0,V=t.width,ne=t.height,q=1,he=null,Me=null,Se=new Nt(0,0,V,ne),je=new Nt(0,0,V,ne),xt=!1,K=new ra,ce=!1,Ue=!1,fe=new Et,Xe=new Et,nt=new w,Je=new Nt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function le(){return C===null?q:1}let P=i;function Oe(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yh}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),P===null){let N="webgl2";if(P=Oe(N,T),P===null)throw Oe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let re,Ce,me,Ye,Ae,A,M,B,Z,te,J,Ne,ye,Re,dt,oe,Pe,Ze,tt,Ie,_t,ht,Ft,U;function xe(){re=new O_(P),re.init(),ht=new y1(P,re),Ce=new D_(P,re,e,ht),me=new p1(P,re),Ce.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Ye=new G_(P),Ae=new t1,A=new g1(P,re,me,Ae,Ce,ht,Ye),M=new N_(v),B=new B_(v),Z=new Zy(P),Ft=new I_(P,Z),te=new H_(P,Z,Ye,Ft),J=new W_(P,te,Z,Ye),tt=new V_(P,Ce,A),oe=new U_(Ae),Ne=new e1(v,M,B,re,Ce,Ft,oe),ye=new E1(v,Ae),Re=new i1,dt=new c1(re),Ze=new P_(v,M,B,me,J,d,l),Pe=new f1(v,J,Ce),U=new b1(P,Ye,Ce,me),Ie=new L_(P,re,Ye),_t=new k_(P,re,Ye),Ye.programs=Ne.programs,v.capabilities=Ce,v.extensions=re,v.properties=Ae,v.renderLists=Re,v.shadowMap=Pe,v.state=me,v.info=Ye}xe();let $=new wh(v,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(V,ne,!1))},this.getSize=function(T){return T.set(V,ne)},this.setSize=function(T,N,k=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,ne=N,t.width=Math.floor(T*q),t.height=Math.floor(N*q),k===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(V*q,ne*q).floor()},this.setDrawingBufferSize=function(T,N,k){V=T,ne=N,q=k,t.width=Math.floor(T*k),t.height=Math.floor(N*k),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Se)},this.setViewport=function(T,N,k,G){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,N,k,G),me.viewport(L.copy(Se).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(je)},this.setScissor=function(T,N,k,G){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,N,k,G),me.scissor(O.copy(je).multiplyScalar(q).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(T){me.setScissorTest(xt=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(T=!0,N=!0,k=!0){let G=0;if(T){let z=!1;if(C!==null){let ue=C.texture.format;z=ue===af||ue===of||ue===rf}if(z){let ue=C.texture.type,be=ue===ts||ue===ir||ue===na||ue===Kr||ue===nf||ue===sf,ze=Ze.getClearColor(),Fe=Ze.getClearAlpha(),it=ze.r,ct=ze.g,Be=ze.b;be?(g[0]=it,g[1]=ct,g[2]=Be,g[3]=Fe,P.clearBufferuiv(P.COLOR,0,g)):(y[0]=it,y[1]=ct,y[2]=Be,y[3]=Fe,P.clearBufferiv(P.COLOR,0,y))}else G|=P.COLOR_BUFFER_BIT}N&&(G|=P.DEPTH_BUFFER_BIT),k&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Re.dispose(),dt.dispose(),Ae.dispose(),M.dispose(),B.dispose(),J.dispose(),Ft.dispose(),U.dispose(),Ne.dispose(),$.dispose(),$.removeEventListener("sessionstart",id),$.removeEventListener("sessionend",sd),Xs.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=Ye.autoReset,N=Pe.enabled,k=Pe.autoUpdate,G=Pe.needsUpdate,z=Pe.type;xe(),Ye.autoReset=T,Pe.enabled=N,Pe.autoUpdate=k,Pe.needsUpdate=G,Pe.type=z}function Ee(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function lt(T){let N=T.target;N.removeEventListener("dispose",lt),Yt(N)}function Yt(T){En(T),Ae.remove(T)}function En(T){let N=Ae.get(T).programs;N!==void 0&&(N.forEach(function(k){Ne.releaseProgram(k)}),T.isShaderMaterial&&Ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,k,G,z,ue){N===null&&(N=Mt);let be=z.isMesh&&z.matrixWorld.determinant()<0,ze=Wg(T,N,k,G,z);me.setMaterial(G,be);let Fe=k.index,it=1;if(G.wireframe===!0){if(Fe=te.getWireframeAttribute(k),Fe===void 0)return;it=2}let ct=k.drawRange,Be=k.attributes.position,Tt=ct.start*it,Bt=(ct.start+ct.count)*it;ue!==null&&(Tt=Math.max(Tt,ue.start*it),Bt=Math.min(Bt,(ue.start+ue.count)*it)),Fe!==null?(Tt=Math.max(Tt,0),Bt=Math.min(Bt,Fe.count)):Be!=null&&(Tt=Math.max(Tt,0),Bt=Math.min(Bt,Be.count));let Ot=Bt-Tt;if(Ot<0||Ot===1/0)return;Ft.setup(z,G,ze,k,Fe);let Fn,wt=Ie;if(Fe!==null&&(Fn=Z.get(Fe),wt=_t,wt.setIndex(Fn)),z.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*le()),wt.setMode(P.LINES)):wt.setMode(P.TRIANGLES);else if(z.isLine){let Ge=G.linewidth;Ge===void 0&&(Ge=1),me.setLineWidth(Ge*le()),z.isLineSegments?wt.setMode(P.LINES):z.isLineLoop?wt.setMode(P.LINE_LOOP):wt.setMode(P.LINE_STRIP)}else z.isPoints?wt.setMode(P.POINTS):z.isSprite&&wt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)wt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))wt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ge=z._multiDrawStarts,Wi=z._multiDrawCounts,At=z._multiDrawCount,mi=Fe?Z.get(Fe).bytesPerElement:1,Tr=Ae.get(G).currentProgram.getUniforms();for(let Hn=0;Hn<At;Hn++)Tr.setValue(P,"_gl_DrawID",Hn),wt.render(Ge[Hn]/mi,Wi[Hn])}else if(z.isInstancedMesh)wt.renderInstances(Tt,Ot,z.count);else if(k.isInstancedBufferGeometry){let Ge=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Wi=Math.min(k.instanceCount,Ge);wt.renderInstances(Tt,Ot,Wi)}else wt.render(Tt,Ot)};function Lt(T,N,k){T.transparent===!0&&T.side===St&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,ka(T,N,k),T.side=Ss,T.needsUpdate=!0,ka(T,N,k),T.side=St):ka(T,N,k)}this.compile=function(T,N,k=null){k===null&&(k=T),p=dt.get(k),p.init(N),_.push(p),k.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==k&&T.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let G=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ue=z.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let ze=ue[be];Lt(ze,k,z),G.add(ze)}else Lt(ue,k,z),G.add(ue)}),_.pop(),p=null,G},this.compileAsync=function(T,N,k=null){let G=this.compile(T,N,k);return new Promise(z=>{function ue(){if(G.forEach(function(be){Ae.get(be).currentProgram.isReady()&&G.delete(be)}),G.size===0){z(T);return}setTimeout(ue,10)}re.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let pi=null;function Vi(T){pi&&pi(T)}function id(){Xs.stop()}function sd(){Xs.start()}let Xs=new kp;Xs.setAnimationLoop(Vi),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(T){pi=T,$.setAnimationLoop(T),T===null?Xs.stop():Xs.start()},$.addEventListener("sessionstart",id),$.addEventListener("sessionend",sd),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,C),p=dt.get(T,_.length),p.init(N),_.push(p),Xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Xe),Ue=this.localClippingEnabled,ce=oe.init(this.clippingPlanes,Ue),m=Re.get(T,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&kc(ue,N,-1/0,v.sortObjects)}kc(T,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(he,Me),ee=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ee&&Ze.addToRenderList(m,T),this.info.render.frame++,ce===!0&&oe.beginShadows();let k=p.state.shadowsArray;Pe.render(k,T,N),ce===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ue=N.cameras;if(z.length>0)for(let be=0,ze=ue.length;be<ze;be++){let Fe=ue[be];od(G,z,T,Fe)}ee&&Ze.render(T);for(let be=0,ze=ue.length;be<ze;be++){let Fe=ue[be];rd(m,T,Fe,Fe.viewport)}}else z.length>0&&od(G,z,T,N),ee&&Ze.render(T),rd(m,T,N);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,N),Ft.resetDefaultState(),E=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],ce===!0&&oe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function kc(T,N,k,G){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){G&&Je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xe);let be=J.update(T),ze=T.material;ze.visible&&m.push(T,be,ze,k,Je.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let be=J.update(T),ze=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Je.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Je.copy(be.boundingSphere.center)),Je.applyMatrix4(T.matrixWorld).applyMatrix4(Xe)),Array.isArray(ze)){let Fe=be.groups;for(let it=0,ct=Fe.length;it<ct;it++){let Be=Fe[it],Tt=ze[Be.materialIndex];Tt&&Tt.visible&&m.push(T,be,Tt,k,Je.z,Be)}}else ze.visible&&m.push(T,be,ze,k,Je.z,null)}}let ue=T.children;for(let be=0,ze=ue.length;be<ze;be++)kc(ue[be],N,k,G)}function rd(T,N,k,G){let z=T.opaque,ue=T.transmissive,be=T.transparent;p.setupLightsView(k),ce===!0&&oe.setGlobalState(v.clippingPlanes,k),G&&me.viewport(L.copy(G)),z.length>0&&Ha(z,N,k),ue.length>0&&Ha(ue,N,k),be.length>0&&Ha(be,N,k),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function od(T,N,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ln(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ei:ts,minFilter:nr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ue=p.state.transmissionRenderTarget[G.id],be=G.viewport||L;ue.setSize(be.z,be.w);let ze=v.getRenderTarget();v.setRenderTarget(ue),v.getClearColor(H),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),ee&&Ze.render(k);let Fe=v.toneMapping;v.toneMapping=bs;let it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ce===!0&&oe.setGlobalState(v.clippingPlanes,G),Ha(T,k,G),A.updateMultisampleRenderTarget(ue),A.updateRenderTargetMipmap(ue),re.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Be=0,Tt=N.length;Be<Tt;Be++){let Bt=N[Be],Ot=Bt.object,Fn=Bt.geometry,wt=Bt.material,Ge=Bt.group;if(wt.side===St&&Ot.layers.test(G.layers)){let Wi=wt.side;wt.side=wn,wt.needsUpdate=!0,ad(Ot,k,G,Fn,wt,Ge),wt.side=Wi,wt.needsUpdate=!0,ct=!0}}ct===!0&&(A.updateMultisampleRenderTarget(ue),A.updateRenderTargetMipmap(ue))}v.setRenderTarget(ze),v.setClearColor(H,X),it!==void 0&&(G.viewport=it),v.toneMapping=Fe}function Ha(T,N,k){let G=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ue=T.length;z<ue;z++){let be=T[z],ze=be.object,Fe=be.geometry,it=G===null?be.material:G,ct=be.group;ze.layers.test(k.layers)&&ad(ze,N,k,Fe,it,ct)}}function ad(T,N,k,G,z,ue){T.onBeforeRender(v,N,k,G,z,ue),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(v,N,k,G,T,ue),z.transparent===!0&&z.side===St&&z.forceSinglePass===!1?(z.side=wn,z.needsUpdate=!0,v.renderBufferDirect(k,N,G,z,T,ue),z.side=Ss,z.needsUpdate=!0,v.renderBufferDirect(k,N,G,z,T,ue),z.side=St):v.renderBufferDirect(k,N,G,z,T,ue),T.onAfterRender(v,N,k,G,z,ue)}function ka(T,N,k){N.isScene!==!0&&(N=Mt);let G=Ae.get(T),z=p.state.lights,ue=p.state.shadowsArray,be=z.state.version,ze=Ne.getParameters(T,z.state,ue,N,k),Fe=Ne.getProgramCacheKey(ze),it=G.programs;G.environment=T.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(T.isMeshStandardMaterial?B:M).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,it===void 0&&(T.addEventListener("dispose",lt),it=new Map,G.programs=it);let ct=it.get(Fe);if(ct!==void 0){if(G.currentProgram===ct&&G.lightsStateVersion===be)return cd(T,ze),ct}else ze.uniforms=Ne.getUniforms(T),T.onBeforeCompile(ze,v),ct=Ne.acquireProgram(ze,Fe),it.set(Fe,ct),G.uniforms=ze.uniforms;let Be=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=oe.uniform),cd(T,ze),G.needsLights=qg(T),G.lightsStateVersion=be,G.needsLights&&(Be.ambientLightColor.value=z.state.ambient,Be.lightProbe.value=z.state.probe,Be.directionalLights.value=z.state.directional,Be.directionalLightShadows.value=z.state.directionalShadow,Be.spotLights.value=z.state.spot,Be.spotLightShadows.value=z.state.spotShadow,Be.rectAreaLights.value=z.state.rectArea,Be.ltc_1.value=z.state.rectAreaLTC1,Be.ltc_2.value=z.state.rectAreaLTC2,Be.pointLights.value=z.state.point,Be.pointLightShadows.value=z.state.pointShadow,Be.hemisphereLights.value=z.state.hemi,Be.directionalShadowMap.value=z.state.directionalShadowMap,Be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Be.spotShadowMap.value=z.state.spotShadowMap,Be.spotLightMatrix.value=z.state.spotLightMatrix,Be.spotLightMap.value=z.state.spotLightMap,Be.pointShadowMap.value=z.state.pointShadowMap,Be.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=ct,G.uniformsList=null,ct}function ld(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Yr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function cd(T,N){let k=Ae.get(T);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Wg(T,N,k,G,z){N.isScene!==!0&&(N=Mt),A.resetTextureUnits();let ue=N.fog,be=G.isMeshStandardMaterial?N.environment:null,ze=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ao,Fe=(G.isMeshStandardMaterial?B:M).get(G.envMap||be),it=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,ct=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!k.morphAttributes.position,Tt=!!k.morphAttributes.normal,Bt=!!k.morphAttributes.color,Ot=bs;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ot=v.toneMapping);let Fn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,wt=Fn!==void 0?Fn.length:0,Ge=Ae.get(G),Wi=p.state.lights;if(ce===!0&&(Ue===!0||T!==x)){let jn=T===x&&G.id===E;oe.setState(G,T,jn)}let At=!1;G.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Wi.state.version||Ge.outputColorSpace!==ze||z.isBatchedMesh&&Ge.batching===!1||!z.isBatchedMesh&&Ge.batching===!0||z.isBatchedMesh&&Ge.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ge.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ge.instancing===!1||!z.isInstancedMesh&&Ge.instancing===!0||z.isSkinnedMesh&&Ge.skinning===!1||!z.isSkinnedMesh&&Ge.skinning===!0||z.isInstancedMesh&&Ge.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ge.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ge.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ge.instancingMorph===!1&&z.morphTexture!==null||Ge.envMap!==Fe||G.fog===!0&&Ge.fog!==ue||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==it||Ge.vertexTangents!==ct||Ge.morphTargets!==Be||Ge.morphNormals!==Tt||Ge.morphColors!==Bt||Ge.toneMapping!==Ot||Ge.morphTargetsCount!==wt)&&(At=!0):(At=!0,Ge.__version=G.version);let mi=Ge.currentProgram;At===!0&&(mi=ka(G,N,z));let Tr=!1,Hn=!1,Oo=!1,Ht=mi.getUniforms(),Ii=Ge.uniforms;if(me.useProgram(mi.program)&&(Tr=!0,Hn=!0,Oo=!0),G.id!==E&&(E=G.id,Hn=!0),Tr||x!==T){me.buffers.depth.getReversed()?(fe.copy(T.projectionMatrix),Py(fe),Iy(fe),Ht.setValue(P,"projectionMatrix",fe)):Ht.setValue(P,"projectionMatrix",T.projectionMatrix),Ht.setValue(P,"viewMatrix",T.matrixWorldInverse);let ds=Ht.map.cameraPosition;ds!==void 0&&ds.setValue(P,nt.setFromMatrixPosition(T.matrixWorld)),Ce.logarithmicDepthBuffer&&Ht.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ht.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Hn=!0,Oo=!0)}if(z.isSkinnedMesh){Ht.setOptional(P,z,"bindMatrix"),Ht.setOptional(P,z,"bindMatrixInverse");let jn=z.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Ht.setValue(P,"boneTexture",jn.boneTexture,A))}z.isBatchedMesh&&(Ht.setOptional(P,z,"batchingTexture"),Ht.setValue(P,"batchingTexture",z._matricesTexture,A),Ht.setOptional(P,z,"batchingIdTexture"),Ht.setValue(P,"batchingIdTexture",z._indirectTexture,A),Ht.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Ht.setValue(P,"batchingColorTexture",z._colorsTexture,A));let Ho=k.morphAttributes;if((Ho.position!==void 0||Ho.normal!==void 0||Ho.color!==void 0)&&tt.update(z,k,mi),(Hn||Ge.receiveShadow!==z.receiveShadow)&&(Ge.receiveShadow=z.receiveShadow,Ht.setValue(P,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ii.envMap.value=Fe,Ii.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Ii.envMapIntensity.value=N.environmentIntensity),Hn&&(Ht.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&Xg(Ii,Oo),ue&&G.fog===!0&&ye.refreshFogUniforms(Ii,ue),ye.refreshMaterialUniforms(Ii,G,q,ne,p.state.transmissionRenderTarget[T.id]),Yr.upload(P,ld(Ge),Ii,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Yr.upload(P,ld(Ge),Ii,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ht.setValue(P,"center",z.center),Ht.setValue(P,"modelViewMatrix",z.modelViewMatrix),Ht.setValue(P,"normalMatrix",z.normalMatrix),Ht.setValue(P,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let jn=G.uniformsGroups;for(let ds=0,ps=jn.length;ds<ps;ds++){let ud=jn[ds];U.update(ud,mi),U.bind(ud,mi)}}return mi}function Xg(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function qg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,N,k){Ae.get(T.texture).__webglTexture=N,Ae.get(T.depthTexture).__webglTexture=k;let G=Ae.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let k=Ae.get(T);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,k=0){C=T,R=N,I=k;let G=!0,z=null,ue=!1,be=!1;if(T){let Fe=Ae.get(T);if(Fe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(Fe.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Fe.__hasExternalTextures)A.rebindTextures(T,Ae.get(T.texture).__webglTexture,Ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Be=T.depthTexture;if(Fe.__boundDepthTexture!==Be){if(Be!==null&&Ae.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let it=T.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(be=!0);let ct=Ae.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ct[N])?z=ct[N][k]:z=ct[N],ue=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?z=Ae.get(T).__webglMultisampledFramebuffer:Array.isArray(ct)?z=ct[k]:z=ct,L.copy(T.viewport),O.copy(T.scissor),F=T.scissorTest}else L.copy(Se).multiplyScalar(q).floor(),O.copy(je).multiplyScalar(q).floor(),F=xt;if(me.bindFramebuffer(P.FRAMEBUFFER,z)&&G&&me.drawBuffers(T,z),me.viewport(L),me.scissor(O),me.setScissorTest(F),ue){let Fe=Ae.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Fe.__webglTexture,k)}else if(be){let Fe=Ae.get(T.texture),it=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Fe.__webglTexture,k||0,it)}E=-1},this.readRenderTargetPixels=function(T,N,k,G,z,ue,be){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(ze=ze[be]),ze){me.bindFramebuffer(P.FRAMEBUFFER,ze);try{let Fe=T.texture,it=Fe.format,ct=Fe.type;if(!Ce.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-G&&k>=0&&k<=T.height-z&&P.readPixels(N,k,G,z,ht.convert(it),ht.convert(ct),ue)}finally{let Fe=C!==null?Ae.get(C).__webglFramebuffer:null;me.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,N,k,G,z,ue,be){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(ze=ze[be]),ze){let Fe=T.texture,it=Fe.format,ct=Fe.type;if(!Ce.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-G&&k>=0&&k<=T.height-z){me.bindFramebuffer(P.FRAMEBUFFER,ze);let Be=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Be),P.bufferData(P.PIXEL_PACK_BUFFER,ue.byteLength,P.STREAM_READ),P.readPixels(N,k,G,z,ht.convert(it),ht.convert(ct),0);let Tt=C!==null?Ae.get(C).__webglFramebuffer:null;me.bindFramebuffer(P.FRAMEBUFFER,Tt);let Bt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cy(P,Bt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Be),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ue),P.deleteBuffer(Be),P.deleteSync(Bt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,k=0){T.isTexture!==!0&&(jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-k),z=Math.floor(T.image.width*G),ue=Math.floor(T.image.height*G),be=N!==null?N.x:0,ze=N!==null?N.y:0;A.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,be,ze,z,ue),me.unbindTexture()},this.copyTextureToTexture=function(T,N,k=null,G=null,z=0){T.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],N=arguments[2],z=arguments[3]||0,k=null);let ue,be,ze,Fe,it,ct,Be,Tt,Bt,Ot=T.isCompressedTexture?T.mipmaps[z]:T.image;k!==null?(ue=k.max.x-k.min.x,be=k.max.y-k.min.y,ze=k.isBox3?k.max.z-k.min.z:1,Fe=k.min.x,it=k.min.y,ct=k.isBox3?k.min.z:0):(ue=Ot.width,be=Ot.height,ze=Ot.depth||1,Fe=0,it=0,ct=0),G!==null?(Be=G.x,Tt=G.y,Bt=G.z):(Be=0,Tt=0,Bt=0);let Fn=ht.convert(N.format),wt=ht.convert(N.type),Ge;N.isData3DTexture?(A.setTexture3D(N,0),Ge=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Ge=P.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Wi=P.getParameter(P.UNPACK_ROW_LENGTH),At=P.getParameter(P.UNPACK_IMAGE_HEIGHT),mi=P.getParameter(P.UNPACK_SKIP_PIXELS),Tr=P.getParameter(P.UNPACK_SKIP_ROWS),Hn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,it),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ct);let Oo=T.isDataArrayTexture||T.isData3DTexture,Ht=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Ii=Ae.get(T),Ho=Ae.get(N),jn=Ae.get(Ii.__renderTarget),ds=Ae.get(Ho.__renderTarget);me.bindFramebuffer(P.READ_FRAMEBUFFER,jn.__webglFramebuffer),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let ps=0;ps<ze;ps++)Oo&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(T).__webglTexture,z,ct+ps),T.isDepthTexture?(Ht&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.get(N).__webglTexture,z,Bt+ps),P.blitFramebuffer(Fe,it,ue,be,Be,Tt,ue,be,P.DEPTH_BUFFER_BIT,P.NEAREST)):Ht?P.copyTexSubImage3D(Ge,z,Be,Tt,Bt+ps,Fe,it,ue,be):P.copyTexSubImage2D(Ge,z,Be,Tt,Bt+ps,Fe,it,ue,be);me.bindFramebuffer(P.READ_FRAMEBUFFER,null),me.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ht?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ge,z,Be,Tt,Bt,ue,be,ze,Fn,wt,Ot.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ge,z,Be,Tt,Bt,ue,be,ze,Fn,Ot.data):P.texSubImage3D(Ge,z,Be,Tt,Bt,ue,be,ze,Fn,wt,Ot):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,z,Be,Tt,ue,be,Fn,wt,Ot.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,z,Be,Tt,Ot.width,Ot.height,Fn,Ot.data):P.texSubImage2D(P.TEXTURE_2D,z,Be,Tt,ue,be,Fn,wt,Ot);P.pixelStorei(P.UNPACK_ROW_LENGTH,Wi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At),P.pixelStorei(P.UNPACK_SKIP_PIXELS,mi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Tr),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Hn),z===0&&N.generateMipmaps&&P.generateMipmap(Ge),me.unbindTexture()},this.copyTextureToTexture3D=function(T,N,k=null,G=null,z=0){return T.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,T=arguments[2],N=arguments[3],z=arguments[4]||0),jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,k,G,z)},this.initRenderTarget=function(T){Ae.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){R=0,I=0,C=null,me.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var zl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fl=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ah=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new w,Bl=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},en=class extends Bi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,Xo=new w,Hr=new w,kr=new w,Gr=new j,qo=new j,qp=new Et,cl=new w,$o=new w,ul=new w,cp=new j,vu=new j,up=new j,an=class extends gn{constructor(e=new en){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ah(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new Bl(i,3,0,!1)),Or.setAttribute("uv",new Bl(i,2,3,!1))}this.geometry=Or,this.material=e,this.center=new j(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),qp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-kr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;hl(cl.set(-.5,-.5,0),kr,o,Hr,s,r),hl($o.set(.5,-.5,0),kr,o,Hr,s,r),hl(ul.set(.5,.5,0),kr,o,Hr,s,r),cp.set(0,0),vu.set(1,0),up.set(1,1);let a=e.ray.intersectTriangle(cl,$o,ul,!1,Xo);if(a===null&&(hl($o.set(-.5,.5,0),kr,o,Hr,s,r),vu.set(0,1),a=e.ray.intersectTriangle(cl,ul,$o,!1,Xo),a===null))return;let l=e.ray.origin.distanceTo(Xo);l<e.near||l>e.far||t.push({distance:l,point:Xo.clone(),uv:Ms.getInterpolation(Xo,cl,$o,ul,cp,vu,up,new j),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function hl(n,e,t,i,s,r){Gr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(qo.x=r*Gr.x-s*Gr.y,qo.y=s*Gr.x+r*Gr.y):qo.copy(Gr),n.copy(e),n.x+=qo.x,n.y+=qo.y,n.applyMatrix4(qp)}var oa=class extends Bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=pn,u=pn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=class extends Vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Et,hp=new Et,fl=[],fp=new ns,T1=new Et,Yo=new ie,Zo=new As,sr=class extends ie{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,T1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vr),fp.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vr),Zo.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),e.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),hp.multiplyMatrices(i,Vr),Yo.matrixWorld=hp,Yo.raycast(e,fl);for(let o=0,a=fl.length;o<a;o++){let l=fl[o];l.instanceId=r,l.object=this,t.push(l)}fl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,ya,Ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _i=class extends Bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dp=new Et,Rh=new ia,dl=new As,pl=new w,Oi=class extends gn{constructor(e=new pt,t=new _i){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;dp.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);pl.fromBufferAttribute(h,m),pp(pl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,y=d;g<y;g++)pl.fromBufferAttribute(h,g),pp(pl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pp(n,e,t,i,s,r,o){let a=Rh.distanceSqToPoint(n);if(a<t){let l=new w;Rh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var rr=class extends Bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new j:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new w,s=[],r=[],o=[],a=new w,l=new Et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends ti{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new j){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ch=class extends aa{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ml=new w,xu=new uf,_u=new uf,Mu=new uf,la=class extends ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new w){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ml.subVectors(s[0],s[1]).add(s[0]),c=ml);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ml.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ml),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),xu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,y,m),_u.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,y,m),Mu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),_u.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Mu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(xu.calc(l),_u.calc(l),Mu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function S1(n,e){let t=1-n;return t*t*e}function w1(n,e){return 2*(1-n)*n*e}function A1(n,e){return n*n*e}function ea(n,e,t,i){return S1(n,e)+w1(n,t)+A1(n,i)}function R1(n,e){let t=1-n;return t*t*t*e}function C1(n,e){let t=1-n;return 3*t*t*n*e}function P1(n,e){return 3*(1-n)*n*n*e}function I1(n,e){return n*n*n*e}function ta(n,e,t,i,s){return R1(n,e)+C1(n,t)+P1(n,i)+I1(n,s)}var Hl=class extends ti{constructor(e=new j,t=new j,i=new j,s=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new j){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ph=class extends ti{constructor(e=new w,t=new w,i=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new w){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y),ta(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends ti{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new j){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ih=class extends ti{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends ti{constructor(e=new j,t=new j,i=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new j){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends ti{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y),ea(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new j){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(mp(a,l.x,c.x,u.x,h.x),mp(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Ch,CatmullRomCurve3:la,CubicBezierCurve:Hl,CubicBezierCurve3:Ph,EllipseCurve:aa,LineCurve:kl,LineCurve3:Ih,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:no,SplineCurve:Vl}),Lh=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Wl[s.type]().fromJSON(s))}return this}},ca=class extends Lh{constructor(e){super(),this.type="Path",this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kl(this.currentPoint.clone(),new j(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Gl(this.currentPoint.clone(),new j(e,t),new j(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Hl(this.currentPoint.clone(),new j(e,t),new j(i,s),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new aa(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},or=class n extends pt{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=dn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new w,f=new j,d=new w,g=new w,y=new w,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let b=0;b<=t;b++){let _=i+b*u*s,v=Math.sin(_),D=Math.cos(_);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*v,h.y=e[R].y,h.z=e[R].x*D,o.push(h.x,h.y,h.z),f.x=b/t,f.y=R/(e.length-1),a.push(f.x,f.y);let I=l[3*R+0]*v,C=l[3*R+1],E=l[3*R+0]*D;c.push(I,C,E)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,D=v,R=v+e.length,I=v+e.length+1,C=v+1;r.push(D,R,C),r.push(I,C,R)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Hi=class n extends or{constructor(e=1,t=1,i=4,s=8){let r=new ca;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},ln=class n extends pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new w,u=new j;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Te=class n extends pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,y=[],m=i/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function b(){let v=new w,D=new w,R=0,I=(t-e)/i;for(let C=0;C<=r;C++){let E=[],x=C/r,L=x*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,H=F*l+a,X=Math.sin(H),V=Math.cos(H);D.x=L*X,D.y=-x*i+m,D.z=L*V,h.push(D.x,D.y,D.z),v.set(X,I,V).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-x),E.push(g++)}y.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let x=y[E][C],L=y[E+1][C],O=y[E+1][C+1],F=y[E][C+1];(e>0||E!==0)&&(u.push(x,L,F),R+=3),(t>0||E!==r-1)&&(u.push(L,O,F),R+=3)}c.addGroup(p,R,0),p+=R}function _(v){let D=g,R=new j,I=new w,C=0,E=v===!0?e:t,x=v===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let H=O/s*l+a,X=Math.cos(H),V=Math.sin(H);I.x=E*V,I.y=m*x,I.z=E*X,h.push(I.x,I.y,I.z),f.push(0,x,0),R.x=X*.5+.5,R.y=V*.5*x+.5,d.push(R.x,R.y),g++}for(let O=0;O<s;O++){let F=D+O,H=L+O;v===!0?u.push(H,H+1,F):u.push(H+1,H,F),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ni=class n extends Te{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xl=class n extends pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new w,v=new w,D=new w;for(let R=0;R<t.length;R+=3)d(t[R+0],_),d(t[R+1],v),d(t[R+2],D),l(_,v,D,b)}function l(b,_,v,D){let R=D+1,I=[];for(let C=0;C<=R;C++){I[C]=[];let E=b.clone().lerp(v,C/R),x=_.clone().lerp(v,C/R),L=R-C;for(let O=0;O<=L;O++)O===0&&C===R?I[C][O]=E:I[C][O]=E.clone().lerp(x,O/L)}for(let C=0;C<R;C++)for(let E=0;E<2*(R-C)-1;E++){let x=Math.floor(E/2);E%2===0?(f(I[C][x+1]),f(I[C+1][x]),f(I[C][x])):(f(I[C][x+1]),f(I[C+1][x+1]),f(I[C+1][x]))}}function c(b){let _=new w;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let b=new w;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=m(b)/2/Math.PI+.5,D=p(b)/Math.PI+.5;o.push(v,1-D)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let _=o[b+0],v=o[b+2],D=o[b+4],R=Math.max(_,v,D),I=Math.min(_,v,D);R>.9&&I<.1&&(_<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),D<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,_){let v=b*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let b=new w,_=new w,v=new w,D=new w,R=new j,I=new j,C=new j;for(let E=0,x=0;E<r.length;E+=9,x+=6){b.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),R.set(o[x+0],o[x+1]),I.set(o[x+2],o[x+3]),C.set(o[x+4],o[x+5]),D.copy(b).add(_).add(v).divideScalar(3);let L=m(D);y(R,x+0,b,L),y(I,x+2,_,L),y(C,x+4,v,L)}}function y(b,_,v,D){D<0&&b.x===1&&(o[_]=b.x-1),v.x===0&&v.z===0&&(o[_]=D/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var On=class extends ca{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ca().fromJSON(s))}return this}},L1={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=$p(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,d;if(i&&(r=F1(n,e,r,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return ua(r,o,t,a,l,d,0),o}};function $p(n,e,t,i,s){let r,o;if(s===Y1(n,e,t,i)>0)for(r=e;r<t;r+=i)o=gp(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=gp(r,n[r],n[r+1],o);return o&&sc(o,o.next)&&(fa(o),o=o.next),o}function ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(sc(t,t.next)||Gt(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ua(n,e,t,i,s,r,o){if(!n)return;!o&&r&&G1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?U1(n,i,s,r):D1(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),fa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=N1(ar(n),e,t),ua(n,e,t,i,s,r,2)):o===2&&z1(n,e,t,i,s,r):ua(ar(n),e,t,i,s,r,1);break}}}function D1(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Xr(s,a,r,l,o,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function U1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,y=a>l?a>c?a:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,p=Dh(d,g,e,t,i),b=Dh(y,m,e,t,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xr(a,u,l,h,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xr(a,u,l,h,c,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xr(a,u,l,h,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xr(a,u,l,h,c,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function N1(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!sc(s,r)&&Yp(s,i,i.next,r)&&ha(s,r)&&ha(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),fa(i),fa(i.next),i=n=r),i=i.next}while(i!==n);return ar(i)}function z1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&X1(o,a)){let l=Zp(o,a);o=ar(o,o.next),l=ar(l,l.next),ua(o,e,t,i,s,r,0),ua(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function F1(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=$p(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(W1(c));for(s.sort(B1),r=0;r<s.length;r++)t=O1(s[r],t);return t}function B1(n,e){return n.x-e.x}function O1(n,e){let t=H1(n,e);if(!t)return e;let i=Zp(t,n);return ar(i,i.next),ar(t,t.next)}function H1(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Xr(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),ha(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&k1(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function k1(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function G1(n,e,t,i){let s=n;do s.z===0&&(s.z=Dh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,V1(s)}function V1(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Dh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function W1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Xr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function X1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!q1(n,e)&&(ha(n,e)&&ha(e,n)&&$1(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||sc(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function sc(n,e){return n.x===e.x&&n.y===e.y}function Yp(n,e,t,i){let s=yl(Gt(n,e,t)),r=yl(Gt(n,e,i)),o=yl(Gt(t,i,n)),a=yl(Gt(t,i,e));return!!(s!==r&&o!==a||s===0&&gl(n,t,e)||r===0&&gl(n,i,e)||o===0&&gl(t,n,i)||a===0&&gl(t,e,i))}function gl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function yl(n){return n>0?1:n<0?-1:0}function q1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ha(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function $1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zp(n,e){let t=new Uh(n.i,n.x,n.y),i=new Uh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function gp(n,e,t,i){let s=new Uh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Y1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ts=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];yp(e),vp(i,e);let o=e.length;t.forEach(yp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,vp(i,t[l]);let a=L1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function vp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var io=class n extends pt{constructor(e=new On([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Z1,_,v=!1,D,R,I,C;p&&(_=p.getSpacedPoints(u),v=!0,f=!1,D=p.computeFrenetFrames(u,!1),R=new w,I=new w,C=new w),f||(m=0,d=0,g=0,y=0);let E=a.extractPoints(c),x=E.shape,L=E.holes;if(!Ts.isClockWise(x)){x=x.reverse();for(let ee=0,le=L.length;ee<le;ee++){let P=L[ee];Ts.isClockWise(P)&&(L[ee]=P.reverse())}}let F=Ts.triangulateShape(x,L),H=x;for(let ee=0,le=L.length;ee<le;ee++){let P=L[ee];x=x.concat(P)}function X(ee,le,P){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(le,P)}let V=x.length,ne=F.length;function q(ee,le,P){let Oe,re,Ce,me=ee.x-le.x,Ye=ee.y-le.y,Ae=P.x-ee.x,A=P.y-ee.y,M=me*me+Ye*Ye,B=me*A-Ye*Ae;if(Math.abs(B)>Number.EPSILON){let Z=Math.sqrt(M),te=Math.sqrt(Ae*Ae+A*A),J=le.x-Ye/Z,Ne=le.y+me/Z,ye=P.x-A/te,Re=P.y+Ae/te,dt=((ye-J)*A-(Re-Ne)*Ae)/(me*A-Ye*Ae);Oe=J+me*dt-ee.x,re=Ne+Ye*dt-ee.y;let oe=Oe*Oe+re*re;if(oe<=2)return new j(Oe,re);Ce=Math.sqrt(oe/2)}else{let Z=!1;me>Number.EPSILON?Ae>Number.EPSILON&&(Z=!0):me<-Number.EPSILON?Ae<-Number.EPSILON&&(Z=!0):Math.sign(Ye)===Math.sign(A)&&(Z=!0),Z?(Oe=-Ye,re=me,Ce=Math.sqrt(M)):(Oe=me,re=Ye,Ce=Math.sqrt(M/2))}return new j(Oe/Ce,re/Ce)}let he=[];for(let ee=0,le=H.length,P=le-1,Oe=ee+1;ee<le;ee++,P++,Oe++)P===le&&(P=0),Oe===le&&(Oe=0),he[ee]=q(H[ee],H[P],H[Oe]);let Me=[],Se,je=he.concat();for(let ee=0,le=L.length;ee<le;ee++){let P=L[ee];Se=[];for(let Oe=0,re=P.length,Ce=re-1,me=Oe+1;Oe<re;Oe++,Ce++,me++)Ce===re&&(Ce=0),me===re&&(me=0),Se[Oe]=q(P[Oe],P[Ce],P[me]);Me.push(Se),je=je.concat(Se)}for(let ee=0;ee<m;ee++){let le=ee/m,P=d*Math.cos(le*Math.PI/2),Oe=g*Math.sin(le*Math.PI/2)+y;for(let re=0,Ce=H.length;re<Ce;re++){let me=X(H[re],he[re],Oe);fe(me.x,me.y,-P)}for(let re=0,Ce=L.length;re<Ce;re++){let me=L[re];Se=Me[re];for(let Ye=0,Ae=me.length;Ye<Ae;Ye++){let A=X(me[Ye],Se[Ye],Oe);fe(A.x,A.y,-P)}}}let xt=g+y;for(let ee=0;ee<V;ee++){let le=f?X(x[ee],je[ee],xt):x[ee];v?(I.copy(D.normals[0]).multiplyScalar(le.x),R.copy(D.binormals[0]).multiplyScalar(le.y),C.copy(_[0]).add(I).add(R),fe(C.x,C.y,C.z)):fe(le.x,le.y,0)}for(let ee=1;ee<=u;ee++)for(let le=0;le<V;le++){let P=f?X(x[le],je[le],xt):x[le];v?(I.copy(D.normals[ee]).multiplyScalar(P.x),R.copy(D.binormals[ee]).multiplyScalar(P.y),C.copy(_[ee]).add(I).add(R),fe(C.x,C.y,C.z)):fe(P.x,P.y,h/u*ee)}for(let ee=m-1;ee>=0;ee--){let le=ee/m,P=d*Math.cos(le*Math.PI/2),Oe=g*Math.sin(le*Math.PI/2)+y;for(let re=0,Ce=H.length;re<Ce;re++){let me=X(H[re],he[re],Oe);fe(me.x,me.y,h+P)}for(let re=0,Ce=L.length;re<Ce;re++){let me=L[re];Se=Me[re];for(let Ye=0,Ae=me.length;Ye<Ae;Ye++){let A=X(me[Ye],Se[Ye],Oe);v?fe(A.x,A.y+_[u-1].y,_[u-1].x+P):fe(A.x,A.y,h+P)}}}K(),ce();function K(){let ee=s.length/3;if(f){let le=0,P=V*le;for(let Oe=0;Oe<ne;Oe++){let re=F[Oe];Xe(re[2]+P,re[1]+P,re[0]+P)}le=u+m*2,P=V*le;for(let Oe=0;Oe<ne;Oe++){let re=F[Oe];Xe(re[0]+P,re[1]+P,re[2]+P)}}else{for(let le=0;le<ne;le++){let P=F[le];Xe(P[2],P[1],P[0])}for(let le=0;le<ne;le++){let P=F[le];Xe(P[0]+V*u,P[1]+V*u,P[2]+V*u)}}i.addGroup(ee,s.length/3-ee,0)}function ce(){let ee=s.length/3,le=0;Ue(H,le),le+=H.length;for(let P=0,Oe=L.length;P<Oe;P++){let re=L[P];Ue(re,le),le+=re.length}i.addGroup(ee,s.length/3-ee,1)}function Ue(ee,le){let P=ee.length;for(;--P>=0;){let Oe=P,re=P-1;re<0&&(re=ee.length-1);for(let Ce=0,me=u+m*2;Ce<me;Ce++){let Ye=V*Ce,Ae=V*(Ce+1),A=le+Oe+Ye,M=le+re+Ye,B=le+re+Ae,Z=le+Oe+Ae;nt(A,M,B,Z)}}}function fe(ee,le,P){l.push(ee),l.push(le),l.push(P)}function Xe(ee,le,P){Je(ee),Je(le),Je(P);let Oe=s.length/3,re=b.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);Mt(re[0]),Mt(re[1]),Mt(re[2])}function nt(ee,le,P,Oe){Je(ee),Je(le),Je(Oe),Je(le),Je(P),Je(Oe);let re=s.length/3,Ce=b.generateSideWallUV(i,s,re-6,re-3,re-2,re-1);Mt(Ce[0]),Mt(Ce[1]),Mt(Ce[3]),Mt(Ce[1]),Mt(Ce[2]),Mt(Ce[3])}function Je(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Mt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return J1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wl[s.type]().fromJSON(s)),new n(i,e.options)}},Z1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new j(r,o),new j(a,l),new j(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new j(o,1-l),new j(c,1-h),new j(f,1-g),new j(y,1-p)]:[new j(a,1-l),new j(u,1-h),new j(d,1-g),new j(m,1-p)]}};function J1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ql=class n extends Xl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},da=class n extends Xl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$l=class n extends pt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new w,g=new j;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let b=p+m,_=b,v=b+i+1,D=b+i+2,R=b+1;a.push(_,v,R),a.push(v,D,R)}}this.setIndex(a),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rs=class n extends pt{constructor(e=new On([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Ts.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Ts.isClockWise(b)===!0&&(g[m]=b.reverse())}let y=Ts.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=y.length;m<p;m++){let b=y[m],_=b[0]+h,v=b[1]+h,D=b[2]+h;i.push(_,v,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return j1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function j1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ke=class n extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new w,f=new w,d=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let b=[],_=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let D=0;D<=t;D++){let R=D/t;h.x=-e*Math.cos(s+R*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(R+v,1-_),b.push(c++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let _=u[p][b+1],v=u[p][b],D=u[p+1][b],R=u[p+1][b+1];(p!==0||o>0)&&d.push(_,v,R),(p!==i-1||l<Math.PI)&&d.push(v,D,R)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ct=class n extends pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new w,h=new w,f=new w;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(y,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pa=class n extends pt{constructor(e=new no(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,l=new w,c=new j,u=new w,h=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function y(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),b(),p()}function m(_){u=e.getPointAt(_/t,u);let v=o.normals[_],D=o.binormals[_];for(let R=0;R<=s;R++){let I=R/s*Math.PI*2,C=Math.sin(I),E=-Math.cos(I);l.x=E*v.x+C*D.x,l.y=E*v.y+C*D.y,l.z=E*v.z+C*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let D=(s+1)*(_-1)+(v-1),R=(s+1)*_+(v-1),I=(s+1)*_+v,C=(s+1)*(_-1)+v;g.push(D,R,C),g.push(R,I,C)}}function b(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Yl=class extends Kt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ve=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends Ve{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zl=class extends Bi{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function vl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function K1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var so=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nh=class extends so{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case md:r=e,a=2*t-i;break;case gd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case md:o=e,l=2*i-t;break;case gd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let D=0;D!==a;++D)r[D]=p*o[u+D]+b*o[c+D]+_*o[l+D]+v*o[h+D];return r}},zh=class extends so{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Fh=class extends so{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Tl:t=this.InterpolantFactoryMethodDiscrete;break;case lh:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tl;case this.InterpolantFactoryMethodLinear:return lh;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&K1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=lh;var lr=class extends Mi{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Tl;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bh=class extends Mi{};Bh.prototype.ValueTypeName="color";var Oh=class extends Mi{};Oh.prototype.ValueTypeName="number";var Hh=class extends so{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jl=class extends Mi{InterpolantFactoryMethodLinear(e){return new Hh(this.times,this.values,this.getValueSize(),e)}};Jl.prototype.ValueTypeName="quaternion";Jl.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Mi{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Tl;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Mi{};kh.prototype.ValueTypeName="vector";var Gh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Q1=new Gh,Vh=class{constructor(e){this.manager=e!==void 0?e:Q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jl=class extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new Et,xp=new w,_p=new w,Kl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mp=new Et,Jo=new w,bu=new w,Wh=class extends Kl{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Jo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Jo),bu.copy(i.position),bu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(bu),i.updateMatrixWorld(),s.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Mp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mp)}},Ql=class extends ma{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xh=class extends Kl{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ec=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ro=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ep(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ep();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ep(){return performance.now()}var hf="\\[\\]\\.:\\/",eE=new RegExp("["+hf+"]","g"),ff="[^"+hf+"]",tE="[^"+hf.replace("\\.","")+"]",nE=/((?:WC+[\/:])*)/.source.replace("WC",ff),iE=/(WCOD+)?/.source.replace("WCOD",tE),sE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),rE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),oE=new RegExp("^"+nE+iE+sE+rE+"$"),aE=["material","materials","bones","map"],qh=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eE,"")}static parseTrackName(e){let t=oE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);aE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=qh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pT=new Float32Array(1);var bp=new Et,oo=class{constructor(e,t,i=0,s=1/0){this.ray=new ia(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,i=[]){return $h(e,this,i,t),i.sort(Tp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)$h(e[s],this,i,t);return i.sort(Tp),i}};function Tp(n,e){return n.distance-e.distance}function $h(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)$h(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yh);var Pt={univers:{slug:"totally-spies",nom:"Totally Spies",couleur:"#e22384",sous:"Missions, gadgets et alarmes"},scene:{titre:"Boulevard des Espionnes",description:"Une ville ensoleill\xE9e au bord de la mer : un grand boulevard bord\xE9 de palmiers, un centre commercial, une villa avec piscine, une rue de boutiques dont on saute de toit en toit, l\u2019Agence et son couloir \xE0 lasers, un laboratoire surveill\xE9 par des cam\xE9ras, une antenne sur la colline et un port. Six contacts confient chacun une mission ; chaque mission r\xE9ussie donne un gadget. Douze gadgets sont \xE0 trouver. Au bout du ponton, un objet venu d\u2019un autre univers attend qu\u2019on le touche."},points:[{id:"p-panneau",type:"anecdote",modele:"panneau",libelle:"Panneau du boulevard",texte_alt:"Panneau pr\xE8s du point d\u2019arriv\xE9e : quiz sur les voix fran\xE7aises de la s\xE9rie",x:4.5,z:31,face:.2},{id:"p-poudrier",type:"anecdote",modele:"poudrier",libelle:"Poudrier oubli\xE9 sur un banc",texte_alt:"Un poudrier rose pos\xE9 sur un banc : on peut l\u2019ouvrir, il cache un message",x:-5,z:14.5,face:.6},{id:"p-terminal",type:"anecdote",modele:"terminal",libelle:"Terminal de l\u2019Agence",texte_alt:"Un terminal devant l\u2019Agence : on peut lancer un diagnostic sur une ancienne intelligence artificielle",x:11.5,z:-9,face:-.6},{id:"p-affiche",type:"anecdote",modele:"affiche",libelle:"Affiche du centre commercial",texte_alt:"Grande affiche \xE0 c\xF4t\xE9 du centre commercial : avant et apr\xE8s, de Beverly Hills en 2001 \xE0 Singapour en 2024",x:-11.5,z:9.5,face:1.2},{id:"p-boite",type:"anecdote",modele:"boite",libelle:"Bo\xEEte aux lettres des voyageurs",texte_alt:"Bo\xEEte aux lettres devant l\u2019Agence : une lettre diff\xE9rente selon l\u2019univers par lequel on est entr\xE9",x:6,z:-26.5,face:0},{id:"p-objet",type:"portail",modele:"objet",libelle:"Objet \xE9trange",texte_alt:"Un objet venu d\u2019un autre univers, au bout du ponton",x:0,y:.55,z:63.5}],anecdotes:[{id:"ts-voix",point:"p-panneau",univers_entree:null,type:"quiz",densite:"essentiel",priorite:1,titre:"Une voix pour deux ennemies",consigne:null,contenu:"Dans la version fran\xE7aise, Sam est doubl\xE9e par Claire Guyot, Clover par Fily Keita et Alex par C\xE9line Mauge. D\xE9tail que peu de fans remarquent : C\xE9line Mauge pr\xEAte aussi sa voix \xE0 Mandy, la rivale des trois espionnes au lyc\xE9e. La gentille et la peste de la s\xE9rie parlent donc avec la m\xEAme voix.",donnees_interaction:{question:"Dans la version fran\xE7aise, quelle com\xE9dienne double \xE0 la fois Alex et sa rivale Mandy ?",choix:["C\xE9line Mauge","Claire Guyot","Fily Keita","Laura Pr\xE9jean"],bonne:0},sources:[{titre:"Wikip\xE9dia (en) : Totally Spies!",url:"https://en.wikipedia.org/wiki/Totally_Spies!"},{titre:"Allocin\xE9 : Totally Spies! (distribution)",url:"https://www.allocine.fr/series/ficheserie_gen_cserie=4580.html"}],actif:!0},{id:"ts-groupe",point:"p-poudrier",univers_entree:null,type:"objet",densite:"essentiel",priorite:2,titre:"Le groupe de musique qui n\u2019a jamais exist\xE9",consigne:"Un poudrier rose est rest\xE9 sur le banc. Il y a peut-\xEAtre un message dedans\u2026",contenu:"Le message cach\xE9 dans le poudrier raconte un projet oubli\xE9 : pendant la diffusion, la soci\xE9t\xE9 qui g\xE9rait les produits d\xE9riv\xE9s voulait faire des Totally Spies un vrai groupe de musique. Son directeur g\xE9n\xE9ral, Dirk Fabarius, expliquait vouloir sortir tout un album et promouvoir les trois espionnes comme un groupe r\xE9el. L\u2019id\xE9e n\u2019a jamais abouti, et la s\xE9rie a \xE9t\xE9 mise en avant par d\u2019autres produits.",donnees_interaction:{action:"Ouvrir le poudrier"},sources:[{titre:"Wikip\xE9dia (en) : Totally Spies!",url:"https://en.wikipedia.org/wiki/Totally_Spies!"}],actif:!0},{id:"ts-gladis",point:"p-terminal",univers_entree:null,type:"objet",densite:"riche",priorite:3,titre:"L\u2019intelligence artificielle mise au recyclage",consigne:"Un vieux terminal de l\u2019Agence clignote. Un programme oubli\xE9 tourne encore dessus.",contenu:"Diagnostic termin\xE9 : le programme s\u2019appelait G.L.A.D.I.S., l\u2019ordinateur qui fournissait les gadgets dans les saisons 3 et 4 (doubl\xE9 en fran\xE7ais par Laura Pr\xE9jean). Les fans ne l\u2019aimaient pas : il a \xE9t\xE9 retir\xE9 de la s\xE9rie au d\xE9but de la saison 5, presque uniquement \xE0 cause de leurs plaintes. Dans l\u2019histoire, Jerry l\u2019envoie au centre de recyclage de l\u2019agence.",donnees_interaction:{action:"Lancer le diagnostic"},sources:[{titre:"Wikip\xE9dia (miroir IPFS) : Totally Spies!, G.L.A.D.I.S. et la distribution fran\xE7aise",url:"https://ipfs.ssi.eecc.de/ipns/en.wikipedia-on-ipfs.org/wiki/Totally_Spies!"},{titre:"Wikip\xE9dia (en) : Totally Spies!",url:"https://en.wikipedia.org/wiki/Totally_Spies!"}],actif:!0},{id:"ts-singapour",point:"p-affiche",univers_entree:null,type:"avant_apres",densite:"riche",priorite:4,titre:"De Beverly Hills \xE0 Singapour",consigne:null,contenu:"Apr\xE8s onze ans d\u2019absence, la s\xE9rie revient le 12 mai 2024 sur Gulli avec une saison 7. Les trois espionnes quittent Beverly Hills pour Singapour, et on aper\xE7oit dans les \xE9pisodes des lieux r\xE9els de la ville comme Marina Bay Sands ou la grande roue Singapore Flyer. L\u2019agence a aussi une nouvelle patronne : Zerlina, la fille de Jerry.",donnees_interaction:{avant:{titre:"2001 \xB7 Beverly Hills",texte:"Lyc\xE9e, centre commercial, villas : les espionnes vivent en Californie et Jerry dirige l\u2019agence."},apres:{titre:"2024 \xB7 Singapour",texte:"Saison 7 sur Gulli : nouvelle ville, universit\xE9, et Zerlina, la fille de Jerry, \xE0 la t\xEAte de l\u2019agence."}},sources:[{titre:"Ozap : le retour de Totally Spies sur Gulli (nouvelle ville, nouveau look)",url:"https://www.ozap.com/actu/-totally-spies-date-de-diffusion-nouvelle-ville-nouveau-look-tout-savoir-sur-le-retour-de-la-serie-animee-phenomene-sur-gulli/643648"},{titre:"Mothership : des lieux de Singapour dans la saison 7",url:"https://mothership.sg/2024/05/totally-spies-singapore"},{titre:"Wikip\xE9dia (en) : Totally Spies!",url:"https://en.wikipedia.org/wiki/Totally_Spies!"}],actif:!0},{id:"ts-tf1",point:"p-boite",univers_entree:"totally-spies",type:"texte",densite:"essentiel",priorite:0,titre:"Achet\xE9e en deux minutes",consigne:null,contenu:"Tu as commenc\xE9 ton voyage ici m\xEAme. Bon choix : selon Vincent Chalvon-Demersay, cocr\xE9ateur de la s\xE9rie avec David Michel, TF1 a achet\xE9 Totally Spies! \xAB en deux minutes chrono \xBB. En avril 2002, la s\xE9rie finissait premi\xE8re en France chez les 4-14 ans, filles et gar\xE7ons confondus.",donnees_interaction:{},sources:[{titre:"Kidscreen (juillet 2002) : Totally Spies!, laur\xE9at cat\xE9gorie filles",url:"https://kidscreen.com/?p=10685"}],actif:!0},{id:"ts-consoles",point:"p-boite",univers_entree:"mario",type:"texte",densite:"essentiel",priorite:0,titre:"Des espionnes sur consoles Nintendo",consigne:null,contenu:"Tu arrives du royaume de Mario ? Les espionnes ont eu leurs jeux sur Game Boy Advance et DS, comme Totally Spies! 2 : Undercover, un party-game de 25 niveaux avec des mini-jeux d\u2019infiltration et de course. Apr\xE8s une derni\xE8re apparition sur Wii et DS en 2008, il a fallu attendre 2024 et Totally Spies! Cyber Mission pour les revoir sur consoles.",donnees_interaction:{},sources:[{titre:"Jeuxvideo.com : test de Totally Spies! 2 : Undercover",url:"https://www.jeuxvideo.com/jeux/jeu-64821/"},{titre:"Journal du Geek : un nouveau jeu vid\xE9o Totally Spies (mai 2024)",url:"https://www.journaldugeek.com/2024/05/23/totally-spies-la-nouvelle-serie-saccompagnera-bientot-dun-jeu-video/"}],actif:!0},{id:"ts-demenage",point:"p-boite",univers_entree:"tomodachi",type:"texte",densite:"essentiel",priorite:0,titre:"Elles aussi ont d\xE9m\xE9nag\xE9",consigne:null,contenu:"Tu viens de l\u2019\xEEle de l\u2019amiti\xE9, o\xF9 les habitants ont quitt\xE9 leur immeuble pour des maisons ? Les espionnes aussi ont d\xE9m\xE9nag\xE9 : dans la saison 7, elles quittent les villas de Beverly Hills pour les tours de Singapour, une ville pr\xE9sent\xE9e comme un symbole de modernit\xE9 et de protection de l\u2019environnement.",donnees_interaction:{},sources:[{titre:"VL Media : on regarde ou pas la nouvelle saison sur Gulli ?",url:"https://vl-media.fr/on-regarde-ou-pas-la-nouvelle-saison-des-totally-spies-sur-gulli/"}],actif:!0},{id:"ts-roblox",point:"p-boite",univers_entree:"minecraft",type:"texte",densite:"essentiel",priorite:0,titre:"Une mission dans un monde de blocs",consigne:null,contenu:"Venu d\u2019un monde de blocs ? Les espionnes en ont visit\xE9 un aussi : pour la saison 7, un \xE9v\xE9nement Totally Spies a \xE9t\xE9 organis\xE9 sur Roblox, o\xF9 il fallait soigner son timing et ses mouvements pour devenir une espionne acrobate et gagner un objet aux couleurs de la s\xE9rie.",donnees_interaction:{},sources:[{titre:"Animation Magazine : la saison 7 sur Cartoon Network et des aventures sur Roblox",url:"https://animationmagazine.net/2024/11/totally-spies-s7-sets-cartoon-network-emea-premiere-roblox-adventures"}],actif:!0},{id:"ts-mystery",point:"p-boite",univers_entree:"backrooms",type:"texte",densite:"essentiel",priorite:0,titre:"Un chasseur de paranormal chez les espionnes",consigne:null,contenu:"Tu sors des couloirs jaunes ? Le paranormal, \xE7a se partage : dans l\u2019\xE9pisode \xAB Totally Mystery Much? \xBB (saison 5), les espionnes travaillent avec Martin Myst\xE8re, chasseur de monstres d\u2019une autre s\xE9rie du m\xEAme studio. Sa patronne et Jerry y flirtent entre deux hologrammes.",donnees_interaction:{},sources:[{titre:"Wikip\xE9dia (en) : Martin Mystery (\xE9pisode crossover)",url:"https://en.wikipedia.org/wiki/Martin_Mystery"}],actif:!0},{id:"ts-spiez",point:"p-boite",univers_entree:"stranger-things",type:"texte",densite:"essentiel",priorite:0,titre:"Une bande d\u2019enfants espions",consigne:null,contenu:"Tu arrives de Hawkins et de sa bande d\u2019enfants ? La s\xE9rie a eu sa propre bande : The Amazing Spiez! (SpieZ! Nouvelle G\xE9n\xE9ration), suite d\xE9riv\xE9e avec quatre fr\xE8res et s\u0153urs de dix ans recrut\xE9s par la m\xEAme agence. D\xE9tail jamais dit dans la s\xE9rie : la famille habite \xE0 Toronto, au Canada.",donnees_interaction:{},sources:[{titre:"Animation Magazine : Marathon pr\xE9sente The Amazing Spiez",url:"https://animationmagazine.net/?p=8496"},{titre:"TV Tropes : The Amazing Spiez!",url:"https://tvtropes.org/pmwiki/pmwiki.php/WesternAnimation/TheAmazingSpiez"}],actif:!0},{id:"ts-ipcress",point:"p-boite",univers_entree:"rick-morty",type:"texte",densite:"essentiel",priorite:0,titre:"Une agence au nom qui sonne familier",consigne:null,contenu:"Fan de clins d\u2019\u0153il ? Le nom de l\u2019agence, WOOHP (prononc\xE9 comme \xAB whoop \xBB), ressemble beaucoup \xE0 WOOC(P), l\u2019employeur du h\xE9ros des romans d\u2019espionnage de Len Deighton, dont Ipcress, danger imm\xE9diat. Et dans un \xE9pisode, un m\xE9chant d\xE9guis\xE9 en Jerry appelle Alex \xAB Farrah \xBB, comme l\u2019actrice de Dr\xF4les de Dames.",donnees_interaction:{},sources:[{titre:"TV Tropes : clins d\u2019\u0153il dans Totally Spies!",url:"https://www.tvtropes.org/pmwiki/pmwiki.php/ShoutOut/TotallySpies"}],actif:!0}],gadgets:[{id:"g-nova",nom:"Rouge \xE0 l\xE8vres laser",modele:"rouge",indice:"Agente Nova s\u2019est fait voler une puce : elle est au fond du couloir \xE0 lasers.",condition:"contact:nova",x:0,y:0,z:0,couleur:"#e22384",fait:{titre:"Record de long\xE9vit\xE9",texte:"En 2008, avec cinq saisons et 130 \xE9pisodes de 26 minutes, Totally Spies! \xE9tait pr\xE9sent\xE9e comme la s\xE9rie anim\xE9e fran\xE7aise qui avait dur\xE9 le plus longtemps.",sources:[{titre:"World Screen (TV Kids, janvier 2008) : fiche Totally Spies!",url:"https://worldscreen.com/?p=91645"}]}},{id:"g-kai",nom:"Lunettes \xE0 rayons X",modele:"lunettes",indice:"Kai a besoin d\u2019un d\xE9guisement. La boutique du centre commercial en vend.",condition:"contact:kai",x:0,y:0,z:0,couleur:"#f7e528",fait:{titre:"Une premi\xE8re \xE0 Versailles",texte:"En 2013, la s\xE9rie revient pour une saison 6, lanc\xE9e lors d\u2019un \xE9v\xE9nement organis\xE9 au ch\xE2teau de Versailles.",sources:[{titre:"Wikip\xE9dia (en) : liste des \xE9pisodes de Totally Spies!",url:"https://en.wikipedia.org/wiki/List_of_Totally_Spies!_episodes"}]}},{id:"g-lina",nom:"S\xE8che-cheveux grappin",modele:"sechoir",indice:"La Dre Lina veut qu\u2019on coupe les trois cam\xE9ras pirat\xE9es du laboratoire, en arrivant par derri\xE8re.",condition:"contact:lina",x:0,y:0,z:0,couleur:"#55873a",fait:{titre:"Avant-premi\xE8re au Grand Rex",texte:"Le film Totally Spies! (2009), qui raconte comment les trois filles sont devenues espionnes, a eu sa premi\xE8re mondiale au Grand Rex de Paris le 28 juin 2009, avant de sortir dans 272 salles le 22 juillet.",sources:[{titre:"Wikip\xE9dia (en) : Totally Spies! The Movie",url:"https://en.wikipedia.org/wiki/Totally_Spies!_The_Movie"}]}},{id:"g-rio",nom:"Poudrier communicateur",modele:"poudrier",indice:"Rio est un t\xE9moin \xE0 prot\xE9ger. Escorte-le jusqu\u2019au van de l\u2019Agence, devant le b\xE2timent.",condition:"contact:rio",x:0,y:0,z:0,couleur:"#fe98c1",fait:{titre:"Un film qui n\u2019a pas fait le plein",texte:"Le film de 2009 a rapport\xE9 environ 572 000 dollars lors de son premier week-end en France, \xE0 la 9e place du box-office. Il a \xE9t\xE9 consid\xE9r\xE9 comme une d\xE9ception commerciale.",sources:[{titre:"Wikip\xE9dia (en) : Totally Spies! The Movie",url:"https://en.wikipedia.org/wiki/Totally_Spies!_The_Movie"},{titre:"Box Office Mojo : Totally Spies! The Movie",url:"https://www.boxofficemojo.com/title/tt1042916"}]}},{id:"g-chloe",nom:"Parfum endormant",modele:"parfum",indice:"Chlo\xE9 a perdu son sac sur les toits de la rue des boutiques.",condition:"contact:chloe",x:0,y:0,z:0,couleur:"#c96bff",fait:{titre:"Du rock canadien au g\xE9n\xE9rique",texte:"Le g\xE9n\xE9rique de d\xE9but et de fin du film Totally Spies! (2009) est la chanson \xAB Gold Guns Girls \xBB du groupe de rock canadien Metric.",sources:[{titre:"Wikip\xE9dia (en, archive) : Totally Spies! The Movie",url:"https://kaweah.freedombox.rocks/kiwix/wikipedia_en_all_maxi_2023-10/Totally_Spies!_The_Movie"}]}},{id:"g-max",nom:"Montre-ordinateur",modele:"montre",indice:"Max a besoin d\u2019un code d\u2019acc\xE8s. Agente Nova l\u2019a, devant l\u2019Agence.",condition:"contact:max",x:0,y:0,z:0,couleur:"#3fb6e8",fait:{titre:"La voix de Jerry",texte:"En fran\xE7ais, Jerry, le fondateur de l\u2019agence, est doubl\xE9 par Jean-Claude Donda. En anglais, il a eu deux voix : Jess Harnell pour les saisons 1 et 2, puis Adrian Truss.",sources:[{titre:"Wikip\xE9dia (en) : Totally Spies!",url:"https://en.wikipedia.org/wiki/Totally_Spies!"}]}},{id:"g-agence",nom:"Talons-ressorts",modele:"talon",indice:"Un escalier de secours grimpe le long de l\u2019Agence, c\xF4t\xE9 est, jusqu\u2019au toit.",condition:"toujours",x:0,y:7.8,z:-36,couleur:"#e22384",fait:{titre:"Un m\xE9lange de com\xE9die et d\u2019action",texte:"En 2002, Vincent Chalvon-Demersay d\xE9crivait la s\xE9rie comme un vrai m\xE9lange de com\xE9die et d\u2019action, un \xE9quilibre que beaucoup de producteurs cherchent sans le trouver. Elle \xE9tait pr\xE9sent\xE9e comme la rencontre de Clueless et de Dr\xF4les de Dames.",sources:[{titre:"Kidscreen (juillet 2002) : Totally Spies!, laur\xE9at cat\xE9gorie filles",url:"https://kidscreen.com/?p=10685"}]}},{id:"g-antenne",nom:"Boucles d\u2019oreilles micro",modele:"boucles",indice:"En haut de l\u2019antenne de l\u2019Agence, sur la colline \xE0 l\u2019est.",condition:"toujours",x:24,y:13.7,z:-8,couleur:"#f7e528",fait:{titre:"Inspir\xE9e par les mangas pour filles",texte:"La s\xE9rie s\u2019inspire de l\u2019animation japonaise, en particulier des mangas pour filles (sh\u014Djo). Sa suite d\xE9riv\xE9e, The Amazing Spiez!, s\u2019inspire aussi des comics am\xE9ricains.",sources:[{titre:"TV Tropes : The Amazing Spiez!",url:"https://tvtropes.org/pmwiki/pmwiki.php/WesternAnimation/TheAmazingSpiez"},{titre:"Wikip\xE9dia (en) : Totally Spies!",url:"https://en.wikipedia.org/wiki/Totally_Spies!"}]}},{id:"g-phare",nom:"Rouge \xE0 l\xE8vres grappin",modele:"rouge",indice:"Au port, tout en haut du phare. Les caisses aident \xE0 grimper.",condition:"toujours",x:14,y:7.2,z:50,couleur:"#fe98c1",fait:{titre:"Une adaptation avec de vrais acteurs",texte:"En 2024, une s\xE9rie avec de vrais acteurs est annonc\xE9e, produite notamment par l\u2019acteur Will Ferrell, en d\xE9veloppement avec Amazon MGM Studios. Le dessin anim\xE9, lui, a \xE9t\xE9 diffus\xE9 dans plus de 220 territoires.",sources:[{titre:"L\u2019\xC9claireur Fnac : Will Ferrell va produire une s\xE9rie live-action (juin 2024)",url:"https://leclaireur.fnac.com/article/492919-totally-spies-will-ferrell-va-produire-une-serie-live-action-de-la-saga-culte/"}]}},{id:"g-toits",nom:"Sac \xE0 main parachute",modele:"sac",indice:"Tout en haut de la rue des boutiques : on y saute de toit en toit.",condition:"toujours",x:-19.5,y:9,z:31.2,couleur:"#55873a",fait:{titre:"Le premier film tir\xE9 d\u2019une s\xE9rie TFOU",texte:"Le film de 2009 est le premier long-m\xE9trage au cin\xE9ma adapt\xE9 d\u2019une s\xE9rie anim\xE9e de TFOU, la case jeunesse de TF1. C\u2019est une coproduction franco-italienne.",sources:[{titre:"Wikip\xE9dia (en, 2026) : Totally Spies! The Movie",url:"https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Totally_Spies!_The_Movie"},{titre:"Wikip\xE9dia (en) : Totally Spies! The Movie",url:"https://en.wikipedia.org/wiki/Totally_Spies!_The_Movie"}]}},{id:"g-diamants",nom:"Bracelet aimant\xE9",modele:"bracelet",indice:"Ramasse 30 diamants dans la ville : un gadget appara\xEEtra au rond-point.",condition:"pieces:30",x:0,y:3.8,z:0,couleur:"#3fb6e8",fait:{titre:"Un jeu o\xF9 l\u2019on change d\u2019espionne",texte:"Totally Spies! Cyber Mission, d\xE9velopp\xE9 par Balio Studio et \xE9dit\xE9 par Microids, sort le 31 octobre 2024. On y passe d\u2019une espionne \xE0 l\u2019autre selon la situation, dans une histoire qui se d\xE9roule \xE0 Singapour.",sources:[{titre:"Game Developer : Totally Spies! Cyber Mission est sorti (31 octobre 2024)",url:"https://www.gamedeveloper.com/press-release/totally-spies-cyber-mission-is-out-today"}]}},{id:"g-anecdotes",nom:"Brosse \xE0 cheveux radar",modele:"brosse",indice:"D\xE9couvre toutes les anecdotes de la ville : un gadget appara\xEEtra devant l\u2019Agence.",condition:"anecdotes",x:-3,y:1.6,z:-24,couleur:"#e22384",fait:{titre:"Une saison 8 d\xE9j\xE0 pr\xE9vue",texte:"Apr\xE8s la saison 7, Warner Bros. Discovery confirme une saison 8, pendant qu\u2019Amazon MGM Studios d\xE9veloppe une adaptation en prises de vues r\xE9elles pour les jeunes adultes.",sources:[{titre:"Game Developer : premier teaser de Cyber Mission (juillet 2024)",url:"https://www.gamedeveloper.com/press-release/discover-the-first-teaser-of-the-video-game-totally-spies-cyber-mission"}]}}],contacts:[{id:"nova",coiffure:"queue",nom:"Agente Nova",couleur:"#e22384",cheveux:"#2a1e3a",peau:"#c98e64",x:-2.5,z:-26.5,lunettes:!0,mission:"objet",veut:"puce",donne:"code",bulle:"Un voleur a cach\xE9 ma puce-m\xE9moire au fond du couloir \xE0 lasers, \xE0 gauche de l\u2019Agence. Ne touche surtout pas les rayons !",merci:"Ma puce ! Le voleur ne pourra plus rien en tirer. Beau travail, agent."},{id:"kai",coiffure:"court",nom:"Kai",couleur:"#f7e528",cheveux:"#e8c46a",peau:"#f3cfb0",x:-7.5,z:6,mission:"tenue",veut:"lunettes",bulle:"Je dois filer un suspect au centre commercial, mais tout le monde me reconna\xEEt. Il me faudrait des lunettes noires !",merci:"Parfait, personne ne me reconna\xEEtra. Merci pour le d\xE9guisement !"},{id:"lina",coiffure:"chignon",nom:"Dre Lina",couleur:"#55873a",cheveux:"#c9c9d6",peau:"#e9b98f",x:10,z:-16.5,blouse:!0,mission:"cameras",veut:null,bulle:"Les trois cam\xE9ras de mon labo ont \xE9t\xE9 pirat\xE9es ! Coupe-les en arrivant par derri\xE8re, sans te faire rep\xE9rer.",merci:"Les cam\xE9ras sont coup\xE9es, le labo est sauv\xE9. Merci !"},{id:"rio",coiffure:"pique",nom:"Rio",couleur:"#fe98c1",cheveux:"#1d1a2b",peau:"#8d5a3b",x:10,z:14,mission:"escorte",veut:null,bulle:"J\u2019ai tout vu\u2026 et le voleur le sait. Tu peux m\u2019escorter jusqu\u2019au van de l\u2019Agence ?",merci:"Je suis en s\xE9curit\xE9 dans le van. Merci de m\u2019avoir prot\xE9g\xE9 !"},{id:"chloe",coiffure:"carre",nom:"Chlo\xE9",couleur:"#c96bff",cheveux:"#3b2a4a",peau:"#f5d6c0",x:-11.5,z:22,mission:"objet",veut:"sac",bulle:"Un pickpocket a jet\xE9 mon sac sur les toits des boutiques en s\u2019enfuyant ! Tu peux grimper le chercher ?",merci:"Mon sac ! Il y a toutes mes affaires dedans. Merci !"},{id:"max",coiffure:"boucles",nom:"Max",couleur:"#3fb6e8",cheveux:"#3a2a1c",peau:"#f6d2b5",x:6.5,z:24,lunettes:!0,mission:"code",veut:"code",aupres:"nova",bulle:"Je dois envoyer un message \xE0 l\u2019Agence, mais il me manque le code d\u2019acc\xE8s. Agente Nova l\u2019a, devant le b\xE2timent.",merci:"Le code marche, le message est parti ! Merci, coll\xE8gue."}],objets_ville:[{id:"lunettes",nom:"Lunettes noires",prix:8,lieu:"boutique",couleur:"#2a2233"},{id:"perruque",nom:"Perruque rose",prix:6,lieu:"boutique",couleur:"#fe98c1"},{id:"foulard",nom:"Foulard \xE0 pois",prix:5,lieu:"boutique",couleur:"#e22384"},{id:"smoothie",nom:"Smoothie fraise",prix:3,lieu:"smoothie",couleur:"#ff6b9a"},{id:"mangue",nom:"Smoothie mangue",prix:3,lieu:"smoothie",couleur:"#ffb43a"},{id:"code",nom:"Code d\u2019acc\xE8s de Nova",prix:0,lieu:"nova",couleur:"#e22384"},{id:"puce",nom:"Puce-m\xE9moire",prix:0,lieu:"lasers",couleur:"#3fb6e8",x:-17,y:1.1,z:-40.3},{id:"sac",nom:"Sac de Chlo\xE9",prix:0,lieu:"toits",couleur:"#c96bff",x:-19.5,y:7.05,z:26.4}],pouvoirs:[],univers_liste:[{slug:"minecraft",nom:"Minecraft",couleur:"#5fbf3b"},{slug:"mario",nom:"Mario",couleur:"#e83a3a"},{slug:"rick-morty",nom:"Rick & Morty",couleur:"#7ee04b"},{slug:"backrooms",nom:"Backrooms",couleur:"#e2c85a"},{slug:"stranger-things",nom:"Stranger Things",couleur:"#ff7a2f"},{slug:"totally-spies",nom:"Totally Spies",couleur:"#e22384"},{slug:"tomodachi",nom:"Tomodachi Life",couleur:"#35c6d6"}],liens:{minecraft:{backrooms:.9,"stranger-things":.6,"rick-morty":.55,mario:.5,"totally-spies":.35},mario:{minecraft:.9,"rick-morty":.6,"totally-spies":.55,"stranger-things":.5,backrooms:.4},backrooms:{"stranger-things":.85,"rick-morty":.7,minecraft:.6,mario:.35,"totally-spies":.3},"stranger-things":{backrooms:.8,"rick-morty":.7,minecraft:.55,"totally-spies":.45,mario:.4},"rick-morty":{"stranger-things":.75,backrooms:.7,minecraft:.65,"totally-spies":.5,mario:.45},"totally-spies":{mario:.7,tomodachi:.7,"stranger-things":.65,"rick-morty":.55,minecraft:.5,backrooms:.3},tomodachi:{mario:.8,"totally-spies":.75,minecraft:.6,"rick-morty":.5,"stranger-things":.4,backrooms:.3}},objets:{minecraft:"Un bloc d\u2019herbe parfaitement cubique, qui n\u2019a rien \xE0 faire ici",backrooms:"Un morceau de mur jaune qui bourdonne sous un n\xE9on","stranger-things":"Une guirlande de No\xEBl qui clignote toute seule","rick-morty":"Un tourbillon vert qui flotte dans le vide","totally-spies":"Un poudrier rose qui cache un gadget",mario:"Une grosse pi\xE8ce dor\xE9e qui tourne toute seule",tomodachi:"Un c\u0153ur rose qui bat tout seul"}};var Y=n=>document.querySelector(n),bi=n=>[...document.querySelectorAll(n)],Le=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ti=(n,e,t)=>n<e?e:n>t?t:n,co=(n,e,t)=>n+(e-n)*t,ii=(n,e,t)=>{let i=Ti((t-n)/(e-n),0,1);return i*i*(3-2*i)},ur=(n,e,t,i)=>co(n,e,1-Math.exp(-t*i)),hr=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function Xt(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var lE=Xt(1985),qt=(n,e)=>n+lE()*(e-n),is=()=>new Promise(n=>setTimeout(n,0));var cn="totally-spies",W={mode:"loading",time:0,coins:0,scene:null,camera:null,renderer:null};var df=(n,e)=>{try{return JSON.parse(localStorage.getItem(n)||"null")??e}catch{return e}},pf=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},de=df("multivers-hall",{});de.reduce??(de.reduce=matchMedia("(prefers-reduced-motion: reduce)").matches);de.quality=de.quality==="basse"?"basse":"haute";de.amb=["jour","aurore","nuit"].includes(de.amb)?de.amb:"jour";de.sound=de.sound!==!1;de.music=de.music!==!1;var Si=()=>pf("multivers-hall",de),fr=new URLSearchParams(location.search),cE=Pt.univers_liste.map(n=>n.slug),oc=n=>n==="exploration"||n==="explorateur"?"exploration":n==="guide"||n==="destin"?"guide":null,ac=n=>n==="riche"||n==="essentiel"?n:null,Jt=df("multivers-parcours",null);if(!Jt||Jt.statut==="termine"||Date.now()-(Jt.maj||0)>30*60*1e3){let n=fr.get("entree");Jt={id:"local-"+Math.random().toString(36).slice(2,10),mode:oc(fr.get("mode"))||oc(de.mode)||"guide",densite:ac(fr.get("densite"))||ac(de.densite)||"essentiel",entree:cE.includes(n)?n:cn,visites:[],reactions:{},decouvertes:[],avis:{},statut:"en_cours",debut:Date.now()}}oc(fr.get("mode"))&&(Jt.mode=oc(fr.get("mode")));ac(fr.get("densite"))&&(Jt.densite=ac(fr.get("densite")));Jt.visites||(Jt.visites=[]);Jt.reactions||(Jt.reactions={});Jt.decouvertes||(Jt.decouvertes=[]);Jt.avis||(Jt.avis={});Jt.visites.includes(cn)||Jt.visites.push(cn);Jt.courant=cn;var $e=Jt,wi=()=>{$e.maj=Date.now(),pf("multivers-parcours",$e)};wi();var rc=df("multivers-totally-spies",null);(!rc||rc.parcours!==$e.id)&&(rc={parcours:$e.id,gadgets:[],pieces:0,ramassees:[],objet:null,resolus:[],etapes:{}});var Qe=rc,vn=()=>pf("multivers-totally-spies",Qe),Wn=n=>Pt.univers_liste.find(e=>e.slug===n)||{slug:n,nom:n,couleur:"#ffffff"},lc={guide:"Mode guid\xE9",exploration:"Mode exploration"};var Jp=new EventTarget,It=(n,e)=>Jp.addEventListener(n,t=>e(t.detail)),rt=(n,e)=>Jp.dispatchEvent(new CustomEvent(n,{detail:e}));var ss={api:null,hall:"index.html",pages:{}};async function uo(n,e,t){let i=await fetch(ss.api+e,{method:n,credentials:"same-origin",body:t?JSON.stringify(t):void 0,headers:{"Content-Type":"application/json","X-CSRF-Token":document.querySelector("meta[name=csrf]")?.content||""}});if(!i.ok)throw new Error("API "+i.status);return i.status===204?null:i.json()}var va=async(n,e)=>{if(ss.api)try{return await n()}catch(t){console.warn(t)}return e()};function uE(n){let e=n.filter(t=>t.actif&&(!t.univers_entree||t.univers_entree===$e.entree)&&($e.densite==="riche"||t.densite==="essentiel"));return e.sort((t,i)=>t.priorite-i.priorite),e.slice(0,$e.densite==="riche"?5:3)}function hE(n){let e=Pt.liens[cn]||{};return Object.entries(e).filter(([t])=>!$e.visites.includes(t)&&t!==$e.entree&&t!==cn).sort((t,i)=>i[1]-t[1]).slice(0,n).map(([t,i])=>({slug:t,nom:Wn(t).nom,couleur:Wn(t).couleur,score:i}))}var si={scene:()=>va(()=>uo("GET",`/univers/${cn}/scene?parcours=${encodeURIComponent($e.id)}`),()=>({points:Pt.points,anecdotes:uE(Pt.anecdotes)})),entrer:()=>va(()=>uo("POST",`/parcours/${$e.id}/univers`,{slug:cn}),()=>null),reaction:(n,e)=>va(()=>uo("POST",`/anecdotes/${n}/reaction`,{reaction:e}),()=>null),avis:(n,e,t)=>ss.api?uo("POST",`/univers/${cn}/avis`,{note:n,texte:e,pseudo:t}):Promise.resolve({statut:"en_attente"}),listeAvis:()=>va(()=>uo("GET",`/univers/${cn}/avis`),()=>[]),suivant:()=>va(()=>uo("GET",`/parcours/${$e.id}/suivant`),()=>hE($e.mode==="exploration"?2:1))};var cc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fE=new to(-1,1,1,-1,0,1),mf=class extends pt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},dE=new mf,Ps=class{constructor(e){this._mesh=new ie(dE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ho=class extends Xn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cs.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ps(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xa=class extends Xn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},uc=class extends Xn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new j);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ho(cc),this.copyPass.material.blending=zi,this.clock=new ro}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(o instanceof xa?i=!0:o instanceof uc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new j);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fc=class extends Xn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var jp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var fo=class n extends Xn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new j(e.x,e.y):new j(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:Ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ln(r,o,{type:Ei});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ln(r,o,{type:Ei});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=jp;this.highPassUniforms=Cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new j(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=cc;this.copyUniforms=Cs.clone(u.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Fi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new gt,this.fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new j(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new j(.5,.5)},direction:{value:new j(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};fo.BlurDirectionX=new j(1,0);fo.BlurDirectionY=new j(0,1);var Kp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var dc=class extends Xn{constructor(){super();let e=Kp;this.uniforms=Cs.clone(e.uniforms),this.material=new Yl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ef&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Is=null,pc=null,pE={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(l), c.rgb, 1.15);                                   // saturation
      c.rgb = c.rgb * 0.97 + vec3(0.02, 0.024, 0.034) * (1.0 - l);         // ombres un peu plus douces et bleut\xE9es
      c.rgb += vec3(0.025, 0.012, -0.01) * smoothstep(0.55, 1.0, l);        // hautes lumi\xE8res un peu dor\xE9es
      vec2 d = vUv - 0.5; float v = smoothstep(0.85, 0.32, length(d * vec2(1.0, 0.85)));
      c.rgb *= mix(0.92, 1.0, v);                                           // vignettage doux
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 1.0), c.a);
    }`},po=4;function Qp(){let n;try{n=new Nl({antialias:!0,powerPreference:"high-performance"})}catch{return!1}n.setSize(innerWidth,innerHeight),n.outputColorSpace=fn,n.toneMapping=ga,n.toneMappingExposure=1.08,n.shadowMap.type=Zh,n.domElement.tabIndex=0,n.domElement.setAttribute("aria-label","Sc\xE8ne 3D de l\u2019univers Totally Spies. Utilise la liste des points (touche Tab) pour naviguer sans la souris."),document.body.prepend(n.domElement),po=Math.min(8,n.capabilities.getMaxAnisotropy());let e=new Fl,t=new Sn(60,innerWidth/innerHeight,.1,1500);return W.renderer=n,W.scene=e,W.camera=t,Is=new hc(n),Is.addPass(new fc(e,t)),pc=new fo(new j(innerWidth,innerHeight),.42,.55,.86),Is.addPass(pc),Is.addPass(new dc),Is.addPass(new ho(pE)),addEventListener("resize",em),gf(),!0}function em(){let{renderer:n,camera:e}=W;e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),n.setSize(innerWidth,innerHeight),Is.setSize(innerWidth,innerHeight)}function gf(){let n=de.quality==="haute",{renderer:e,scene:t}=W;e.setPixelRatio(Math.min(devicePixelRatio,n?2:1)),e.shadowMap.enabled=n,Is.setPixelRatio(e.getPixelRatio()),em(),t.traverse(i=>{i.material&&[].concat(i.material).forEach(s=>{s.needsUpdate=!0})})}function tm(n){pc&&(pc.strength=n)}function nm(){de.quality==="haute"?Is.render():W.renderer.render(W.scene,W.camera)}var We={x:0,z:0,run:!1,jump:!1,jumpHeld:!1,dash:!1,pound:!1,act:!1,lookX:0,lookY:0,zoom:0,usingPad:!1},Ma=new Set,_a={fwd:["KeyW","KeyZ","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","KeyQ","ArrowLeft"],right:["KeyD","ArrowRight"],run:["ShiftLeft","ShiftRight"],jump:["Space"],dash:["KeyF"],pound:["KeyC","ControlLeft","ControlRight"],act:["KeyE","Enter"]},mo=n=>_a[n].some(e=>Ma.has(e)),mE=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);addEventListener("keydown",n=>{mE()||W.mode!=="play"||((n.code==="Space"||n.code.startsWith("Arrow"))&&n.preventDefault(),!n.repeat&&(Ma.add(n.code),_a.jump.includes(n.code)&&(We.jump=!0),_a.dash.includes(n.code)&&(We.dash=!0),_a.pound.includes(n.code)&&(We.pound=!0),(_a.act.includes(n.code)&&document.activeElement===W.renderer?.domElement||n.code==="KeyE")&&(We.act=!0)))});addEventListener("keyup",n=>Ma.delete(n.code));addEventListener("blur",()=>Ma.clear());var sm=()=>{Ma.clear(),We.jump=We.dash=We.pound=We.act=!1},qn=null;function rm(n){n.addEventListener("pointerdown",t=>{t.target===n&&(qn={id:t.pointerId,x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t:performance.now()},n.setPointerCapture(t.pointerId),n.focus())}),n.addEventListener("pointermove",t=>{if(!qn||t.pointerId!==qn.id)return;let i=t.pointerType==="touch"?1.6:1;We.lookX+=(t.clientX-qn.x)*i,We.lookY+=(t.clientY-qn.y)*i,qn.x=t.clientX,qn.y=t.clientY});let e=t=>{if(!qn||t.pointerId!==qn.id)return;let i=Math.hypot(t.clientX-qn.sx,t.clientY-qn.sy),s=performance.now()-qn.t<350;i<7&&s&&W.mode==="play"&&rt("click3d",{x:t.clientX/innerWidth*2-1,y:-(t.clientY/innerHeight)*2+1}),qn=null};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e),n.addEventListener("wheel",t=>{We.zoom+=Math.sign(t.deltaY),t.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",t=>t.preventDefault()),gE()}var $n={id:null,x:0,y:0};function gE(){let n=Y("#joy"),e=Y("#joyK");if(!n)return;let t=(o,a)=>{e.style.transform=`translate(${o}px, ${a}px)`};n.addEventListener("pointerdown",o=>{$n.id=o.pointerId,n.setPointerCapture(o.pointerId),i(o)});let i=o=>{if(o.pointerId!==$n.id)return;let a=n.getBoundingClientRect(),l=a.width/2,c=o.clientX-a.left-l,u=o.clientY-a.top-l,h=Math.hypot(c,u);h>l&&(c*=l/h,u*=l/h),$n.x=c/l,$n.y=u/l,t(c,u)};n.addEventListener("pointermove",i);let s=o=>{o.pointerId===$n.id&&($n.id=null,$n.x=$n.y=0,t(0,0))};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s);let r=(o,a,l)=>{let c=Y(o);c&&(c.addEventListener("pointerdown",u=>{u.preventDefault(),a()}),c.addEventListener("pointerup",()=>l&&l()),c.addEventListener("pointerleave",()=>l&&l()))};r("#tJump",()=>{We.jump=!0,yf=!0},()=>{yf=!1}),r("#tPound",()=>{We.pound=!0}),r("#tAct",()=>{We.act=!0})}var yf=!1,im={};function yE(){let n=navigator.getGamepads?.()?.find(r=>r&&r.connected);if(!n)return null;let e=r=>Math.abs(r)<.18?0:r,t=r=>!!n.buttons[r]?.pressed,i=(r,o)=>{let a=t(r),l=im[o];return im[o]=a,a&&!l},s={x:e(n.axes[0]||0),y:e(n.axes[1]||0),rx:e(n.axes[2]||0),ry:e(n.axes[3]||0)};return(s.x||s.y||s.rx||s.ry||n.buttons.some(r=>r.pressed))&&(We.usingPad=!0),i(0,"a")&&(We.jump=!0),i(2,"x")&&(We.dash=!0),(i(1,"b")||i(6,"lt"))&&(We.pound=!0),i(3,"y")&&(We.act=!0),s.jumpHeld=t(0),s.run=t(5)||t(7),s}function om(n){let e=(mo("right")?1:0)-(mo("left")?1:0),t=(mo("fwd")?1:0)-(mo("back")?1:0),i=mo("jump")||yf,s=mo("run");$n.id!==null&&(e=$n.x,t=-$n.y,s=Math.hypot($n.x,$n.y)>.85);let r=yE();r&&(r.x||r.y)&&(e=r.x,t=-r.y,s=s||r.run||Math.hypot(r.x,r.y)>.9),r&&(i=i||r.jumpHeld,We.lookX+=r.rx*520*n,We.lookY+=r.ry*360*n);let o=Math.hypot(e,t);o>1&&(e/=o,t/=o),We.x=e,We.z=t,We.run=s,We.jumpHeld=i}function am(){We.jump=We.dash=We.pound=We.act=!1,We.lookX=We.lookY=We.zoom=0}var dr=null,go=null,Ea=[];function ba(){return dr||(dr=new(window.AudioContext||window.webkitAudioContext),go=dr.createGain(),go.gain.value=.55,go.connect(dr.destination)),dr.state==="suspended"&&dr.resume(),dr}var Ls=()=>ba(),vf=()=>(ba(),go);function Dt(n,e,t,i,s,r,o=go){let a=ba(),l=a.createOscillator(),c=a.createGain();l.type=n,l.frequency.setValueAtTime(e,i),t!==e&&l.frequency.exponentialRampToValueAtTime(t,i+s),c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(r,i+.012),c.gain.exponentialRampToValueAtTime(1e-4,i+s),l.connect(c).connect(o),l.start(i),l.stop(i+s+.02),Ea.push(l),l.onended=()=>{Ea=Ea.filter(u=>u!==l)}}var mc=null;function ri(n,e,t,i=1200){let s=ba();if(!mc){mc=s.createBuffer(1,s.sampleRate*.6,s.sampleRate);let l=mc.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1}let r=s.createBufferSource(),o=s.createBiquadFilter(),a=s.createGain();r.buffer=mc,o.type="bandpass",o.frequency.value=i,o.Q.value=.8,a.gain.setValueAtTime(t,n),a.gain.exponentialRampToValueAtTime(1e-4,n+e),r.connect(o).connect(a).connect(go),r.start(n),r.stop(n+e+.02)}function yt(n){if(!de.sound)return;let e=ba().currentTime+.01;switch(n){case"coin":Dt("sine",880,880,e,.09,.22),Dt("sine",1760,1760,e+.07,.22,.18);break;case"bonk":Dt("triangle",180,90,e,.12,.35);break;case"break":ri(e,.25,.5,900),Dt("square",220,70,e,.18,.12);break;case"jump":Dt("sine",330,620,e,.14,.14);break;case"jump2":Dt("sine",440,990,e,.16,.16),Dt("sine",660,1320,e+.03,.12,.08);break;case"dash":ri(e,.22,.35,2400),Dt("sawtooth",300,600,e,.12,.05);break;case"pound":Dt("sine",520,260,e,.18,.12);break;case"impact":ri(e,.3,.6,300),Dt("sine",110,45,e,.3,.5);break;case"bounce":Dt("sine",200,700,e,.22,.3),Dt("triangle",400,1100,e+.02,.18,.1);break;case"glide":ri(e,.4,.12,600);break;case"step":ri(e,.05,.05,1800);break;case"power":[523.25,659.25,783.99,1046.5,1318.5].forEach((t,i)=>Dt("triangle",t,t,e+i*.07,.25,.16));break;case"moon":[392,523.25,659.25,783.99,1046.5,1567.98].forEach((t,i)=>{Dt("sine",t,t,e+i*.09,.5,.18),Dt("triangle",t*2,t*2,e+i*.09,.3,.05)});break;case"appear":[783.99,987.77,1174.66,1567.98].forEach((t,i)=>Dt("sine",t,t,e+i*.06,.3,.12));break;case"ripple":[523.25,622.25,739.99,880].forEach((t,i)=>Dt("sine",t,t*1.01,e+i*.05,.6,.08)),Dt("triangle",260,520,e,.5,.06);break;case"splash":ri(e,.35,.45,1500),ri(e+.05,.25,.2,3500);break;case"swim":ri(e,.18,.18,900),Dt("sine",300,420,e,.12,.05);break;case"geyser":ri(e,.6,.5,2200),Dt("sine",180,900,e,.5,.2);break;case"stomp":Dt("square",300,120,e,.12,.08),Dt("sine",520,1040,e+.06,.14,.14),ri(e,.08,.15,900);break;case"hurt":Dt("square",420,160,e,.22,.07),Dt("sine",260,130,e,.25,.18);break;case"flag":[392,493.88,587.33,783.99].forEach((t,i)=>Dt("triangle",t,t,e+i*.08,.3,.16));break;case"fanfare":[523.25,659.25,783.99,1046.5,783.99,1046.5,1318.5].forEach((t,i)=>{Dt("triangle",t,t,e+i*.13,i===6?.9:.25,.16),Dt("sine",t/2,t/2,e+i*.13,.3,.1)});break;case"firework":ri(e,.5,.35,700),Dt("sine",900,300,e,.4,.05);break;case"warp":Dt("sine",200,1600,e,1.1,.2),ri(e,1.2,.15,3e3);break}}function lm(){Ea.forEach(n=>{try{n.stop()}catch{}}),Ea=[]}var vE=124,Ds=60/vE/2,xE=n=>440*Math.pow(2,(n-69)/12),_E={Am:[45,48,52],F:[41,45,48],C:[48,52,55],G:[43,47,50],Dm:[50,53,57],E:[40,44,47]},ME=["Am","Am","F","G","Am","Am","Dm","E"],EE=["F","G","C","Am","Dm","F","E","E"],bE=[[[69,1],[0,1],[69,1],[72,1],[0,1],[71,1],[69,2]],[[64,1],[67,1],[69,2],[0,2],[76,2]],[[77,1],[76,1],[74,1],[72,1],[0,1],[74,1],[72,2]],[[71,2],[67,1],[71,1],[74,4]],[[69,1],[0,1],[69,1],[72,1],[0,1],[76,1],[75,1],[76,1]],[[81,3],[79,1],[76,4]],[[77,1],[77,1],[76,1],[74,1],[72,2],[74,2]],[[71,2],[68,2],[64,4]]],TE=[[[72,2],[72,1],[74,1],[76,2],[77,2]],[[79,3],[77,1],[74,4]],[[76,1],[79,1],[84,2],[83,1],[79,1],[76,2]],[[81,2],[76,2],[72,4]],[[74,1],[77,1],[81,2],[79,1],[77,1],[74,2]],[[72,2],[77,2],[81,4]],[[80,1],[0,1],[80,1],[83,1],[0,1],[80,1],[76,2]],[[71,2],[74,2],[76,4]]],cm=[["A",0],["A",1],["B",0],["A",0]],tn=null,Us=null,yo=null,vo=!1,dm=0,gc=0,pm=0,mm=!1,gm={};function SE(){let n=Ls();if(tn)return n;tn=n.createGain(),tn.gain.value=0,Us=n.createBiquadFilter(),Us.type="lowpass",Us.frequency.value=16e3,Us.Q.value=.7;let e=n.createDelay(1),t=n.createDelay(1),i=n.createGain(),s=n.createBiquadFilter();e.delayTime.value=.13,t.delayTime.value=.21,i.gain.value=.38,s.type="lowpass",s.frequency.value=2600,yo=n.createGain(),yo.gain.value=0,tn.connect(Us),Us.connect(vf()),Us.connect(e),e.connect(s),s.connect(t),t.connect(i),i.connect(e),s.connect(yo),t.connect(yo),yo.connect(vf());for(let r of[.5,.25]){let a=new Float32Array(32),l=new Float32Array(32);for(let c=1;c<32;c++)l[c]=2/(c*Math.PI)*Math.sin(c*Math.PI*r);gm[r]=n.createPeriodicWave(a,l)}return n}function xf(n,e,t,i,s){if(!e)return;let r=Ls(),o=r.createOscillator(),a=r.createGain();n==="tri"?o.type="triangle":o.setPeriodicWave(gm[n]),o.frequency.value=xE(e),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(s,t+.01),a.gain.setValueAtTime(s,t+i*.7),a.gain.linearRampToValueAtTime(1e-4,t+i*.97),o.connect(a).connect(tn),o.start(t),o.stop(t+i)}function wE(n,e){let t=Ls(),i=Math.floor(t.sampleRate*.04),s=t.createBuffer(1,i,t.sampleRate),r=s.getChannelData(0);for(let c=0;c<i;c++)r[c]=(Math.random()*2-1)*(1-c/i);let o=t.createBufferSource(),a=t.createBiquadFilter(),l=t.createGain();o.buffer=s,a.type="highpass",a.frequency.value=6e3,l.gain.value=e,o.connect(a).connect(l).connect(tn),o.start(n)}function AE(n,e){let t=cm[Math.floor(n/8)%cm.length],i=n%8,s=t[0]==="A",r=_E[(s?ME:EE)[i]],o=(s?bE:TE)[i];[[r[0]-12,0,2],[r[2]-12,2,1],[r[0],3,1],[r[0]-12,4,2],[r[2]-12,6,1],[r[1]-12,7,1]].forEach(([l,c,u])=>xf("tri",l,e+c*Ds,u*Ds,.2));for(let l=0;l<8;l++)xf(.25,r[[0,1,2,1][l%4]]+12,e+l*Ds,Ds*.9,.025);let a=0;for(let[l,c]of o)xf(.5,l&&t[1]===1&&i===7?l+12:l,e+a*Ds,c*Ds,.045),a+=c;for(let l=1;l<8;l+=2)wE(e+l*Ds,.03)}function um(){let n=Ls();for(;gc<n.currentTime+.35;)AE(pm++,gc),gc+=8*Ds}function RE(){if(vo)return;let n=SE();vo=!0,gc=n.currentTime+.1,pm=0,tn.gain.cancelScheduledValues(n.currentTime),tn.gain.setValueAtTime(tn.gain.value,n.currentTime),tn.gain.linearRampToValueAtTime(.9,n.currentTime+1.5),um(),dm=setInterval(um,120)}function CE(){if(!vo)return;let n=Ls();vo=!1,clearInterval(dm),tn.gain.cancelScheduledValues(n.currentTime),tn.gain.setValueAtTime(tn.gain.value,n.currentTime),tn.gain.linearRampToValueAtTime(0,n.currentTime+.4)}var PE=()=>de.sound!==!1&&de.music!==!1;function yc(){mm&&(PE()?RE():CE())}function ym(){let n=()=>{mm=!0,removeEventListener("keydown",n),removeEventListener("pointerdown",n),yc()};addEventListener("keydown",n),addEventListener("pointerdown",n)}function vc(n=2.5){if(!vo)return;let e=Ls(),t=e.currentTime;tn.gain.cancelScheduledValues(t),tn.gain.setValueAtTime(tn.gain.value,t),tn.gain.linearRampToValueAtTime(.15,t+.15),tn.gain.setValueAtTime(.15,t+n),tn.gain.linearRampToValueAtTime(.9,t+n+1.2)}var hm=-1,fm=-1;function vm(n,e){if(!vo)return;let t=Ls().currentTime;n!==hm&&(hm=n,Us.frequency.setTargetAtTime(n?650:16e3,t,.12)),e!==fm&&(fm=e,yo.gain.setTargetAtTime(e?.55:0,t,.3))}var De={};function st(n,e,{H:t=n,srgb:i=!0,repeat:s=!1,nearest:r=!1}={}){let o=document.createElement("canvas");o.width=n,o.height=t;let a=o.getContext("2d");e(a,n,t);let l=new rr(o);return l.colorSpace=i?fn:Vn,l.anisotropy=po,s&&(l.wrapS=l.wrapT=An),r&&(l.magFilter=pn,l.minFilter=pn,l.generateMipmaps=!1),l}function Yn(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function _c(n,e,t,i,s,r=5,o=-Math.PI/2){n.beginPath();for(let a=0;a<r*2;a++){let l=o+a*Math.PI/r,c=a%2?s:i;n.lineTo(e+Math.cos(l)*c,t+Math.sin(l)*c)}n.closePath()}function xc(n,e,t,i,s,r){let o=Xt(r);for(let a=0;a<t;a++){n.fillStyle=i[o()*i.length|0];let l=s*(.5+o());n.fillRect(o()*e,o()*e,l,l)}}function _m(){De.grass=st(256,(e,t)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,t);let i=Xt(7);for(let s=0;s<2600;s++){let r=200+i()*55|0;e.fillStyle=`rgb(${r},${r},${r})`;let o=i()*t,a=i()*t;e.fillRect(o,a,1.5,3+i()*4)}for(let s=0;s<40;s++)e.fillStyle="rgba(255,255,255,.35)",e.beginPath(),e.arc(i()*t,i()*t,6+i()*14,0,6.283),e.fill()},{repeat:!0}),De.sand=st(256,(e,t)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,t),xc(e,t,2600,["rgba(160,120,60,.12)","rgba(255,255,255,.9)","rgba(120,90,40,.08)"],2,31)},{repeat:!0}),De.caustic=st(256,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=3;let i=Xt(77);for(let s=0;s<26;s++){e.beginPath();let r=i()*t,o=i()*t;e.moveTo(r,o);for(let a=0;a<5;a++)r+=(i()-.5)*70,o+=(i()-.5)*70,e.quadraticCurveTo(r+(i()-.5)*30,o+(i()-.5)*30,r,o);e.stroke()}},{repeat:!0,srgb:!1}),De.stream=st(64,(e,t,i)=>{let s=Xt(5);e.fillStyle="rgba(255,255,255,.35)",e.fillRect(0,0,t,i);for(let r=0;r<40;r++)e.fillStyle=`rgba(255,255,255,${.4+s()*.5})`,e.fillRect(s()*t,s()*i,1+s()*3,8+s()*30)},{H:256,repeat:!0}),De.path=st(256,(e,t)=>{e.fillStyle="#f2dfb0",e.fillRect(0,0,t,t),xc(e,t,900,["#e6cf98","#f8ead0","#d9bf86"],3,11);let i=Xt(5);for(let s=0;s<26;s++)e.fillStyle=["#d6c3a0","#c8b48e","#efe2c6"][s%3],e.beginPath(),e.ellipse(i()*t,i()*t,4+i()*7,3+i()*5,i()*3,0,6.283),e.fill()},{repeat:!0}),De.brick=st(128,(e,t)=>{e.fillStyle="#efc79a",e.fillRect(0,0,t,t);let i=t/4;for(let s=0;s<4;s++)for(let r=-1;r<2;r++){let o=r*t/2+s%2*t/4+3,a=s*i+3,l=t/2-6,c=i-6,u=e.createLinearGradient(0,a,0,a+c);u.addColorStop(0,"#d9773a"),u.addColorStop(1,"#a9471f"),e.fillStyle=u,Yn(e,o,a,l,c,5),e.fill(),e.fillStyle="rgba(255,230,190,.45)",e.fillRect(o+4,a+3,l-8,3)}});let n=e=>st(128,(t,i)=>{let s=t.createLinearGradient(0,0,i,i);s.addColorStop(0,e?"#b88a5a":"#ffe27a"),s.addColorStop(1,e?"#8a5f3a":"#f0a51e"),t.fillStyle=s,t.fillRect(0,0,i,i),t.strokeStyle=e?"#6b4526":"#b86a0c",t.lineWidth=8,t.strokeRect(4,4,i-8,i-8),t.fillStyle=e?"#6b4526":"#b86a0c";for(let[r,o]of[[16,16],[i-16,16],[16,i-16],[i-16,i-16]])t.beginPath(),t.arc(r,o,6,0,6.283),t.fill();e||(t.font='700 92px Fredoka, "Trebuchet MS", sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=10,t.strokeStyle="#a2520a",t.strokeText("?",i/2+3,i/2+8),t.fillStyle="#fffdf2",t.fillText("?",i/2,i/2+4))});De.q=n(!1),De.qUsed=n(!0),De.stone=st(128,(e,t)=>{e.fillStyle="#b9b2a6",e.fillRect(0,0,t,t);let i=Xt(3);for(let s=0;s<2;s++)for(let r=0;r<2;r++){let o=205+i()*30|0;e.fillStyle=`rgb(${o},${o-6},${o-16})`,Yn(e,s*64+3,r*64+3,58,58,8),e.fill()}xc(e,t,300,["rgba(0,0,0,.06)","rgba(255,255,255,.12)"],3,9)},{repeat:!0}),De.castle=st(256,(e,t)=>{e.fillStyle="#d9cfc0",e.fillRect(0,0,t,t);let i=Xt(21),s=8,r=t/s;for(let o=0;o<s;o++)for(let a=-1;a<4;a++){let l=236+i()*16|0;e.fillStyle=`rgb(${l},${l-8},${l-22})`,Yn(e,a*72+o%2*36+2,o*r+2,68,r-4,5),e.fill()}},{repeat:!0}),De.roof=st(128,(e,t)=>{e.fillStyle="#b8323a",e.fillRect(0,0,t,t);for(let i=0;i<8;i++)for(let s=-1;s<9;s++){let r=s*16+i%2*8,o=i*16,a=e.createRadialGradient(r,o,2,r,o,13);a.addColorStop(0,"#f2606a"),a.addColorStop(1,"#c23a44"),e.fillStyle=a,e.beginPath(),e.arc(r,o,10,0,Math.PI),e.fill()}},{repeat:!0}),De.wood=st(128,(e,t)=>{for(let i=0;i<4;i++){let s=e.createLinearGradient(0,i*32,0,i*32+32);s.addColorStop(0,"#c98d52"),s.addColorStop(1,"#a86d38"),e.fillStyle=s,e.fillRect(0,i*32,t,31),e.fillStyle="#7d4d26",e.fillRect(0,i*32+30,t,2)}xc(e,t,120,["rgba(90,50,20,.25)"],2,4)}),De.starPad=st(256,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,10,t/2,t/2,t/2);i.addColorStop(0,"#5b7cff"),i.addColorStop(1,"#2c3c9c"),e.fillStyle=i,e.fillRect(0,0,t,t),e.strokeStyle="#ffe680",e.lineWidth=10,e.beginPath(),e.arc(t/2,t/2,t/2-14,0,6.283),e.stroke(),_c(e,t/2,t/2,88,38),e.fillStyle="#ffd23a",e.fill(),e.lineWidth=6,e.strokeStyle="#fff4c0",e.stroke()}),De.cloud=st(128,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);i.addColorStop(0,"#ffffff"),i.addColorStop(1,"#e8f2ff"),e.fillStyle=i,e.fillRect(0,0,t,t)}),De.glow=st(128,(e,t)=>{let i=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),De.spark=st(64,(e,t)=>{e.fillStyle="#fff",_c(e,t/2,t/2,30,6,4,0),e.fill();let i=e.createRadialGradient(t/2,t/2,0,t/2,t/2,14);i.addColorStop(0,"#fff"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,t,t)}),De.markTodo=xm(!1),De.markDone=xm(!0)}function xm(n){return st(128,(e,t)=>{e.fillStyle="rgba(0,0,0,.18)",e.beginPath(),e.arc(t/2+3,t/2+5,t/2-10,0,6.283),e.fill();let i=e.createRadialGradient(t/2-12,t/2-14,6,t/2,t/2,t/2);i.addColorStop(0,n?"#7ef08e":"#fff3a8"),i.addColorStop(1,n?"#22a03a":"#f5a51c"),e.fillStyle=i,e.strokeStyle="#2a2233",e.lineWidth=7,e.beginPath(),e.arc(t/2,t/2,t/2-12,0,6.283),e.fill(),e.stroke(),e.fillStyle="#fff",e.strokeStyle="#2a2233",e.lineWidth=6,e.font="700 64px Fredoka, sans-serif",e.textAlign="center",e.textBaseline="middle",e.strokeText(n?"\u2713":"!",t/2,t/2+4),e.fillText(n?"\u2713":"!",t/2,t/2+4)})}var Ta={c:{value:new pe("#d8ebff")},k:{value:.32}};function mn(n,e=1,t=2.5){return n.onBeforeCompile=i=>{i.uniforms.uRimC=Ta.c,i.uniforms.uRimK=Ta.k,i.fragmentShader=`uniform vec3 uRimC; uniform float uRimK;
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${t.toFixed(2)}); totalEmissiveRadiance += uRimC * fr * uRimK * ${e.toFixed(2)}; }`)},n.customProgramCacheKey=()=>"rim"+e+t,n}var _e={},$t=n=>new Ve(Object.assign({roughness:.7},n)),IE=(n,e,t)=>{let i=n.clone();return i.repeat.set(e,t),i.needsUpdate=!0,i};function Mm(){_e.ground=$t({map:De.grass,vertexColors:!0,roughness:.9}),_e.beach=$t({map:De.sand,vertexColors:!0,roughness:.95}),_e.cliff=$t({vertexColors:!0,roughness:.95,side:St}),_e.stone=mn($t({map:De.stone,roughness:.8}),.5),_e.brick=mn($t({map:De.brick,roughness:.55}),.6),_e.q=mn($t({map:De.q,roughness:.35,metalness:.15,emissive:"#5a3500",emissiveIntensity:.25}),.8),_e.qUsed=$t({map:De.qUsed,roughness:.7}),_e.hidden=new gt({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),_e.pipe=mn(new yn({color:"#2fbf4a",roughness:.28,clearcoat:.8,clearcoatRoughness:.2}),.7),_e.pipeIn=$t({color:"#0c3a14",roughness:1}),_e.capPink=mn(new yn({color:"#ff5fa2",roughness:.35,clearcoat:.6}),.8),_e.capTeal=mn(new yn({color:"#2ec4c9",roughness:.35,clearcoat:.6}),.8),_e.capOrange=mn(new yn({color:"#ff9a2e",roughness:.35,clearcoat:.6}),.8),_e.spot=$t({color:"#fff8ee",roughness:.5}),_e.stem=mn($t({color:"#f7e8cf",roughness:.6}),.5),_e.castle=mn($t({map:De.castle,roughness:.85}),.35),_e.roof=mn($t({map:De.roof,roughness:.5}),.5),_e.gold=new Ve({color:"#ffcf3a",metalness:.9,roughness:.25,emissive:"#7a4a00",emissiveIntensity:.6}),_e.coin=new Ve({color:"#ffd23a",metalness:.85,roughness:.22,emissive:"#c07a00",emissiveIntensity:.9}),_e.wood=$t({map:De.wood,roughness:.8}),_e.trunk=$t({color:"#9a6a3c",roughness:.9}),_e.leaf=mn($t({color:"#3fbf4f",roughness:.6}),.8,2),_e.leaf2=mn($t({color:"#66d65a",roughness:.6}),.8,2),_e.cloud=mn($t({color:"#ffffff",roughness:.95,emissive:"#cfe0ff",emissiveIntensity:.12}),1.2,1.6),_e.water=new yn({color:"#4fc6ff",roughness:.08,transmission:0,transparent:!0,opacity:.78,clearcoat:1}),_e.white=$t({color:"#ffffff",roughness:.5}),_e.ink=$t({color:"#2a2233",roughness:.6}),_e.red=mn($t({color:"#e8383f",roughness:.45}),.6),_e.blue=$t({color:"#3f7cff",roughness:.45}),_e.starPad=$t({map:De.starPad,roughness:.4,emissive:"#ffd23a",emissiveMap:De.starPad,emissiveIntensity:.25}),_e.flowers=["#ff5a7a","#ffd23a","#ffffff","#b98bff","#ff8a3a"].map(n=>$t({color:n,roughness:.6,emissive:n,emissiveIntensity:.08})),_e.rep=IE}var Em={jour:{top:"#3d9dff",hor:"#ffe6f0",fog:"#fde8f2",sun:"#fff0d6",sunI:2.6,hemiS:"#ffe9f3",hemiG:"#a6d98a",hemiI:1.3,cloud:"#ffffff",rim:"#fff0f6",rimK:.32,stars:0,bloom:.36,exp:1.1},aurore:{top:"#4a4fb8",hor:"#ffb27a",fog:"#ffc8a0",sun:"#ffc48a",sunI:2.2,hemiS:"#ffd0b0",hemiG:"#8a7a5a",hemiI:.95,cloud:"#ffe2d0",rim:"#ffd2a8",rimK:.42,stars:.25,bloom:.55,exp:1.05},nuit:{top:"#070c2e",hor:"#27306a",fog:"#1c2350",sun:"#a9bcff",sunI:.9,hemiS:"#5a6ad0",hemiG:"#1a2a3a",hemiI:.75,cloud:"#9aa6d8",rim:"#7f9cff",rimK:.55,stars:1,bloom:.75,exp:1.15}},_f={top:{value:new pe},hor:{value:new pe}},Sa,oi,pr,Mc,LE=new w(.45,.8,.35).normalize();function bm(){let{scene:n}=W,e=new ie(new Ke(900,32,16),new Kt({side:wn,depthWrite:!1,fog:!1,uniforms:_f,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float h = clamp(vP.y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(hor, top, pow(h, 0.8)), 1.0); }"}));e.renderOrder=-10,n.add(e),n.fog=new zl("#cfeeff",90,420),Sa=new jl("#cfe9ff","#7bc46a",1.1),n.add(Sa),oi=new ec("#fff3d6",2.6),oi.castShadow=!0,oi.shadow.mapSize.set(2048,2048),Object.assign(oi.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:220}),oi.shadow.bias=-4e-4,oi.shadow.normalBias=.03,n.add(oi,oi.target),pr=new an(new en({map:De.glow,color:"#fff6dc",fog:!1,depthWrite:!1,transparent:!0})),pr.scale.setScalar(110),n.add(pr);let t=Xt(42),i=900,s=new Float32Array(i*3);for(let u=0;u<i;u++){let h=t()*2-1,f=t()*6.283,d=Math.sqrt(1-h*h);s.set([Math.cos(f)*d*800,Math.abs(h)*800+40,Math.sin(f)*d*800],u*3)}let r=new pt;r.setAttribute("position",new Vt(s,3)),Mc=new Oi(r,new _i({color:"#ffffff",size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),n.add(Mc);let o=new ql(1,2),a=new He;for(let u=0;u<26;u++){let h=new He,f=t()*6.283,d=140+t()*220;for(let g=0;g<4+(t()*4|0);g++){let y=new ie(o,_e.cloud);y.scale.set(6+t()*6,3+t()*3,5+t()*5),y.position.set(g*7-10,t()*2,t()*5),h.add(y)}h.position.set(Math.cos(f)*d,25+t()*60,Math.sin(f)*d),h.rotation.y=t()*6,a.add(h)}let l=new Ve({color:"#6fd05e",roughness:1}),c=new Ve({color:"#f1d9a0",roughness:1});for(let u=0;u<7;u++){let h=u/7*6.283+.4,f=170+t()*120,d=9+t()*14,g=new He,y=new ie(new Ke(d,24,10,0,6.283,0,Math.PI/2),l);y.scale.y=.3,g.add(y);let m=new ie(new Te(d*1.12,d*1.2,.8,32),c);m.position.y=-.2,g.add(m);for(let p=0;p<3;p++){let b=new ie(new Ke(d*(.12+t()*.1),12,8),l);b.position.set((t()-.5)*d,d*.28,(t()-.5)*d*.6),g.add(b)}g.position.set(Math.cos(h)*f,-.6,Math.sin(h)*f),a.add(g)}n.add(a),xo()}function xo(){let n=Em[de.amb]||Em.jour,{scene:e,renderer:t}=W;_f.top.value.set(n.top),_f.hor.value.set(n.hor),e.fog.color.set(n.fog),Sa.color.set(n.hemiS),Sa.groundColor.set(n.hemiG),Sa.intensity=n.hemiI,oi.color.set(n.sun),oi.intensity=n.sunI,pr.material.color.set(n.sun);let i=de.amb==="aurore"?new w(.8,.28,.3).normalize():de.amb==="nuit"?new w(-.4,.75,-.3).normalize():LE;pr.userData.dir=i.clone(),Mc.material.opacity=n.stars,_e.cloud.color.set(n.cloud),Ta.c.value.set(n.rim),Ta.k.value=n.rimK,t.toneMappingExposure=n.exp,tm(n.bloom),document.querySelectorAll("[data-amb]").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.amb===de.amb)))}function Tm(n){let e=pr.userData.dir;oi.position.copy(n).addScaledVector(e,90),oi.target.position.copy(n),pr.position.copy(W.camera.position).addScaledVector(e,700),Mc.position.copy(W.camera.position)}var _o=38,Mo=48,ai=-.45,rs=(n,e)=>Math.pow(Math.pow(Math.abs(n)/_o,4)+Math.pow(Math.abs(e)/Mo,4),.25),Eo=(n,e,t=1)=>Math.pow(Math.abs(n)/_o,4)+Math.pow(Math.abs(e)/Mo,4)<t,Sm=()=>!1,DE=[{x:24,z:-8,r:9,h:3.4},{x:30,z:30,r:6,h:1},{x:-30,z:-24,r:7,h:1.4}];function UE(n,e){let t=0;for(let i of DE){let s=Math.hypot(n-i.x,e-i.z)/i.r;s<1&&(t+=i.h*(1-s*s)*(1-s*s))}return t}function li(n,e){let t=rs(n,e);return UE(n,e)*(1-ii(.7,.86,t))-2.6*ii(.82,1.18,t)-1.6*ii(1.2,1.6,t)}var nn=(n,e)=>rs(n,e)<1.75?li(n,e):-4.2,NE=[[0,46,0,-28,2.8],[-8,0,-13,0,2.4],[6,6,11,14,2],[-5,7,-13,18,2.2],[-13,18,-13,36,2],[6,-6,12,-17,2],[12,-17,24,-19,2.4],[-4,-25,-17,-25,2.2],[7,-3,17,-7,1.8]];function zE(n,e,[t,i,s,r]){let o=s-t,a=r-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-o*l,e-i-a*l)}function Ec(n,e){let t=1-ii(8.4,9.4,Math.hypot(n,e));t=Math.max(t,Math.abs(n)<11&&e<-23&&e>-43?1-ii(10,11,Math.abs(n)):0),t=Math.max(t,n>12&&n<29&&e>-26&&e<-15?1:0),t=Math.max(t,n>-23&&n<-11&&e>-42&&e<-24?1:0),t=Math.max(t,n>12&&n<27&&e>8&&e<29?.85:0);for(let i of NE)t=Math.max(t,1-ii(i[4]*.7,i[4],zE(n,e,i)));return t}var bo=(n,e)=>Math.max(ii(.78,.84,rs(n,e)),Ec(n,e));function wm(){let t=new pe,i=new pe("#58c64a"),s=new pe("#8fe05a"),r=new pe("#b6ec6a"),o=new pe("#f2e4e8"),a=new pe("#f6e2b0"),l=new pe("#d9b877"),c=new pe("#7fe0d0"),u=new pe("#1a9fb8"),h=[],f=[],d=[],g=[];for(let b=0;b<=130;b++){let _=Math.pow(b/130,.85)*1.7;for(let v=0;v<=300;v++){let D=v/300*Math.PI*2,R=Math.cos(D),I=Math.sin(D),C=1/Math.pow(Math.pow(Math.abs(R)/_o,4)+Math.pow(Math.abs(I)/Mo,4),.25)*_,E=R*C,x=I*C,L=li(E,x);h.push(E,L,x),d.push(E/6,x/6);let O=.5+.5*Math.sin(E*.21+Math.sin(x*.17)*2)*Math.cos(x*.13);if(L<ai)t.copy(c).lerp(u,ii(ai,-3,L));else{t.copy(i).lerp(s,O*.7).lerp(r,Math.min(1,L/4)*.6);let F=new pe().copy(l).lerp(a,ii(ai,ai+.6,L));t.lerp(F,ii(.78,.84,rs(E,x)));let H=Ec(E,x);H>0&&t.lerp(o,H*(1-ii(.76,.8,rs(E,x))))}f.push(t.r,t.g,t.b)}}let y=301;for(let b=0;b<130;b++)for(let _=0;_<300;_++){let v=b*y+_,D=v+y;g.push(v,v+1,D,v+1,D+1,D)}let m=new pt;m.setAttribute("position",new qe(h,3)),m.setAttribute("color",new qe(f,3)),m.setAttribute("uv",new qe(d,2)),m.setIndex(g),m.computeVertexNormals();let p=new ie(m,_e.ground);p.receiveShadow=!0,W.scene.add(p)}var bc=n=>.93/Math.pow(Math.pow(Math.abs(Math.cos(n))/_o,4)+Math.pow(Math.abs(Math.sin(n))/Mo,4),.25);var Zn=[],Dn=(n,e,t,i,s,r,o={})=>{let a={type:"box",x0:n,y0:e,z0:t,x1:i,y1:s,z1:r,...o};return Zn.push(a),a},jt=(n,e,t,i,s,r={})=>{let o={type:"cyl",x:n,z:e,r:t,y0:i,y1:s,...r};return Zn.push(o),o},Am=n=>{let e=Zn.indexOf(n);e>=0&&Zn.splice(e,1)};function mr(n,e,t,i){if(n.type==="cyl")return Math.hypot(e-n.x,t-n.z)<n.r+i;let s=Math.max(n.x0,Math.min(e,n.x1)),r=Math.max(n.z0,Math.min(t,n.z1));return(e-s)**2+(t-r)**2<i*i}var Mf=n=>!n.off&&!n.hidden;function Rm(n,e,t,i,s){for(let r of Zn)if(!(!Mf(r)||r.y1<=t||r.y0>=i)&&!(s!==null&&r.y1<=s))if(r.type==="cyl"){let o=n.x-r.x,a=n.z-r.z,l=Math.hypot(o,a),c=r.r+e;l<c&&(l>1e-4?(n.x=r.x+o/l*c,n.z=r.z+a/l*c):n.x=r.x+c)}else{let o=Math.max(r.x0,Math.min(n.x,r.x1)),a=Math.max(r.z0,Math.min(n.z,r.z1)),l=n.x-o,c=n.z-a,u=l*l+c*c;if(u>=e*e)continue;if(u>1e-8){let h=Math.sqrt(u),f=(e-h)/h;n.x+=l*f,n.z+=c*f}else{let h=[[n.x-r.x0+e,-1,0],[r.x1-n.x+e,1,0],[n.z-r.z0+e,0,-1],[r.z1-n.z+e,0,1]].sort((f,d)=>f[0]-d[0])[0];n.x+=h[1]*h[0],n.z+=h[2]*h[0]}}}function ci(n,e,t,i){let s=nn(n,e),r=null;for(let o of Zn)Mf(o)&&o.y1<=i&&o.y1>s&&mr(o,n,e,t)&&(s=o.y1,r=o);return{h:s,ref:r}}function Cm(n,e,t,i,s){let r=null;for(let o of Zn)o.off||o.y0<i-.05||o.y0>s||!mr(o,n,e,t)||(!r||o.y0<r.y0)&&(r=o);return r}function Pm(n,e,t,i,s){return!Zn.some(r=>Mf(r)&&r.y0<e+s&&r.y1>e+.05&&mr(r,n,t,i))}function Im(n,e,t){let i=t;for(let s of Zn){if(!s.cam||s.off)continue;let r=0,o=i,a=!0;for(let[l,c,u,h]of[[n.x,e.x,s.x0,s.x1],[n.y,e.y,s.y0,s.y1],[n.z,e.z,s.z0,s.z1]]){if(Math.abs(c)<1e-8){if(l<u||l>h){a=!1;break}continue}let f=(u-l)/c,d=(h-l)/c;if(f>d&&([f,d]=[d,f]),r=Math.max(r,f),o=Math.min(o,d),r>o){a=!1;break}}a&&r>0&&r<i&&(i=r)}return i}var Nm=Xt(2013),Ef=(n,e)=>n+Nm()*(e-n),ae=n=>new Ve(Object.assign({roughness:.6},n));function se(n,e,t=0,i=0,s=0,r=W.scene,o=!0){let a=new ie(n,e);return a.position.set(t,i,s),a.castShadow=o,a.receiveShadow=!0,r.add(a),a}function ft(n,e,t,i,s,r,o,a={}){return se(new ve(i-n,s-e,r-t),o,(n+i)/2,(e+s)/2,(t+r)/2),Dn(n,e,t,i,s,r,a)}var Aa=(n,e,t=8)=>st(128,(i,s)=>{for(let r=0;r<t;r++)i.fillStyle=r%2?e:n,i.fillRect(r*s/t,0,s/t+1,s)}),yr=(n,e,t,i=512,s=128,r=64,o='Fredoka, "Arial Rounded MT Bold", sans-serif')=>st(i,(a,l,c)=>{a.fillStyle=e,Yn(a,4,4,l-8,c-8,26),a.fill(),a.lineWidth=8,a.strokeStyle="rgba(42,34,51,.85)",a.stroke(),a.fillStyle=t,a.font=`700 ${r}px ${o}`,a.textAlign="center",a.textBaseline="middle",a.fillText(n,l/2,c/2+4)},{H:s}),Sc='"Libre Baskerville", Georgia, serif',at={agence:{x0:-8,x1:8,z0:-42,z1:-30,top:6.6},lasers:{x0:-21,x1:-13,z0:-41,z1:-27,entree:{x:-17,z:-25}},labo:{x0:15,x1:27,z0:-36,z1:-27,cour:{x0:12,x1:29,z0:-27,z1:-15},entree:{x:10,z:-14}},mall:{x0:-27,x1:-13,z0:-7,z1:7},boutique:{x:-11.2,z:-3.2,r:2.6},smoothie:{x:-11.2,z:3.8,r:2.4},villa:{x0:14,x1:25,z0:9,z1:17},van:{x:6.5,z:-21.5,r:4.6},boutiques:{x0:-23,x1:-16},antenne:{x:24,z:-8},lighthouse:{x:14,z:50}},Tf=[-31.4,-33.8,-36.2,-38.6].map((n,e)=>({x0:8,x1:10.5,z0:n-.8,z1:n+.8,top:+(1.3*(e+1)).toFixed(2),x:9.25,z:n})),Ra=[0,1,2,3,4].map(n=>({x0:-23,x1:-16,z0:10+n*4.8,z1:14+n*4.8,top:+(3+n*1.2).toFixed(2),x:-19.5,z:12+n*4.8})),zm=()=>!1,Sf=[],Fm=[],Ns=[],un="#e22384",gr="#fe98c1",wc="#f7e528",wa="#55873a",Bm="#2a2233",FE=(n,e,t,i=0)=>n>t.x0-i&&n<t.x1+i&&e>t.z0-i&&e<t.z1+i,BE=(n,e)=>[at.agence,at.lasers,at.labo,at.labo.cour,at.mall,at.villa,{x0:14,x1:25,z0:18,z1:28},{x0:-24,x1:-15,z0:9,z1:35}].some(t=>FE(n,e,t,1.5)),OE=(()=>{let n=new On,e=2.6;n.moveTo(0,0);for(let s=0;s<=10;s++){let r=s/10;n.lineTo(r*e,Math.sin(r*Math.PI)*.42+(s%2?.12:0))}for(let s=10;s>=0;s--){let r=s/10;n.lineTo(r*e,-Math.sin(r*Math.PI)*.42-(s%2?.12:0))}let t=new Rs(n,3),i=t.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s);i.setXYZ(s,r,-.12*r*r,o)}return t.computeVertexNormals(),t})();function Tc(n,e,t=1,i=.4){let s=nn(n,e),r=new He;r.position.set(n,s,e),r.rotation.y=Ef(0,6.28),W.scene.add(r);let o=ae({color:"#b88a58",roughness:.9}),a=ae({color:"#9a6e42",roughness:.9}),l=0,c=0,u=9,h=.62*t;for(let g=0;g<u;g++){let y=g/u,m=i*y*y,p=(.26-y*.08)*t,b=se(new Te(p*.92,p,h,10),g%2?a:o,l,c+h/2,0,r);b.rotation.z=-m,l+=Math.sin(m)*h,c+=Math.cos(m)*h}let f=ae({color:"#3fbf4f",side:St}),d=ae({color:"#5fd65a",side:St});for(let g=0;g<8;g++){let y=se(OE,g%2?f:d,l,c,0,r);y.rotation.set(0,g/8*6.283,.25),y.scale.setScalar(t)}jt(n,e,.3*t,s,s+2.2*t)}function HE(n,e,t=1){let i=nn(n,e);se(new Te(.22*t,.32*t,2.2*t,10),_e.trunk,n,i+1.1*t,e);let s=se(new Ke(1.5*t,24,16),Nm()<.5?_e.leaf:_e.leaf2,n,i+3.1*t,e);s.scale.y=.9,se(new Ke(.9*t,18,12),_e.leaf2,n+.7*t,i+3.7*t,e+.4*t),jt(n,e,.32*t,i,i+2.2*t),jt(n,e,1.25*t,i+2.4*t,i+4.25*t)}function bf(n,e,t=0){let i=nn(n,e),s=new He;s.position.set(n,i,e),s.rotation.y=t,W.scene.add(s);let r=ae({color:"#c98d52",roughness:.8}),o=ae({color:"#3a3550",roughness:.5});se(new ve(2.2,.1,.6),r,0,.5,0,s),se(new ve(2.2,.5,.08),r,0,.85,-.28,s);for(let l of[-.95,.95])se(new ve(.08,.5,.55),o,l,.25,0,s);let a=Math.abs(Math.cos(t))>.5;Dn(n-(a?1.1:.35),i,e-(a?.35:1.1),n+(a?1.1:.35),i+.55,e+(a?.35:1.1))}function Om(n,e){let t=nn(n,e);se(new Te(.07,.1,3,8),ae({color:"#3a3550",roughness:.4,metalness:.4}),n,t+1.5,e);let i=se(new Ke(.26,14,10),ae({color:"#fff4c8",emissive:"#ffd27a",emissiveIntensity:.2}),n,t+3.1,e,W.scene,!1),s=new an(new en({map:De.glow,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1}));s.scale.setScalar(2.4),s.position.set(n,t+3.1,e),W.scene.add(s),Sf.push({bulb:i,gl:s}),jt(n,e,.12,t,t+3)}function kE(){let n=new Ke(.12,8,6),e=new Te(.02,.02,.3,4),t=60,i=new Et,s=new Qn,r=new w(1,1,1),o=new w,a=new sr(e,_e.leaf,t*_e.flowers.length),l=0;_e.flowers.forEach(c=>{let u=new sr(n,c,t),h=0,f=0;for(;h<t&&f++<4e3;){let d=Ef(-34,34),g=Ef(-44,44);if(rs(d,g)>.74||bo(d,g)>.1||BE(d,g))continue;let y=li(d,g);o.set(d,y+.32,g),i.compose(o,s,r),u.setMatrixAt(h,i),o.set(d,y+.15,g),i.compose(o,s,r),a.setMatrixAt(l++,i),h++}u.count=h,W.scene.add(u)}),a.count=l,W.scene.add(a)}function Lm(n,e){return st(256,(t,i)=>{let s=t.createLinearGradient(0,0,i,i);s.addColorStop(0,n),s.addColorStop(.5,"#6d7aa8"),s.addColorStop(1,n),t.fillStyle=s,t.fillRect(0,0,i,i),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=3;for(let r=0;r<=4;r++)t.beginPath(),t.moveTo(r*i/4,0),t.lineTo(r*i/4,i),t.stroke();t.fillStyle=e,t.fillRect(0,i-26,i,26),t.fillStyle="rgba(255,255,255,.18)",t.beginPath(),t.moveTo(30,0),t.lineTo(90,0),t.lineTo(20,i-26),t.lineTo(-40,i-26),t.fill()})}function To(n){let e=ae({map:n,roughness:.15,metalness:.3,emissive:"#ffd2e6",emissiveMap:n,emissiveIntensity:0});return Fm.push(e),e}function GE(){let n=at.agence,e=6.2,t=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2,s=Lm("#2c3150",un);s.wrapS=An,s.repeat.set(4,1);let r=Lm("#2c3150",un);r.wrapS=An,r.repeat.set(3,1);let o=To(s),a=To(r),l=ae({color:"#f7f4fa",roughness:.4});se(new ve(n.x1-n.x0,e,n.z1-n.z0),[a,a,l,l,o,o],t,e/2,i),Dn(n.x0,0,n.z0,n.x1,n.top,n.z1,{cam:!0}),ft(n.x0-.3,e,n.z0-.3,n.x1+.3,n.top,n.z1+.3,l);for(let m of[.33,.66])se(new ve(n.x1-n.x0+.08,.18,n.z1-n.z0+.08),ae({color:un,roughness:.4}),t,e*m,i);let c=ae({color:"#ffffff",roughness:.5});ft(n.x0-.3,n.top,n.z0-.3,n.x1+.3,n.top+.5,n.z0,c),ft(n.x0-.3,n.top,n.z1,n.x1+.3,n.top+.5,n.z1+.3,c),ft(n.x0-.3,n.top,n.z0,n.x0,n.top+.5,n.z1,c),ft(n.x1,n.top,-36.6,n.x1+.3,n.top+.5,n.z1,c);let u=st(256,(m,p)=>{m.fillStyle="#3a3550",m.beginPath(),m.arc(p/2,p/2,p/2-4,0,6.283),m.fill(),m.strokeStyle=wc,m.lineWidth=12,m.beginPath(),m.arc(p/2,p/2,p/2-22,0,6.283),m.stroke(),m.fillStyle="#ffffff",m.font="700 120px Arial, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText("H",p/2,p/2+6)});se(new ln(3,40),ae({map:u,transparent:!0}),-2.5,n.top+.02,i,W.scene,!1).rotation.x=-Math.PI/2,se(new Te(.06,.06,2.6,6),_e.ink,5.5,n.top+1.3,-40.5);let h=se(new Ke(.7,16,8,0,6.283,0,1.2),c,5.5,n.top+2.4,-40.5);h.rotation.x=2.3,Ns.push(m=>{h.rotation.z=Math.sin(m*.5)*.6});let f=st(256,(m,p)=>{m.fillStyle="#ffffff",m.beginPath(),m.arc(p/2,p/2,p/2-4,0,6.283),m.fill(),m.fillStyle=un,m.beginPath(),m.arc(p/2,p/2,p/2-18,0,6.283),m.fill(),m.strokeStyle="#ffffff",m.lineWidth=14,m.beginPath(),m.ellipse(p/2,p/2,78,44,0,0,6.283),m.stroke(),m.fillStyle="#ffffff",m.beginPath(),m.arc(p/2,p/2,26,0,6.283),m.fill(),m.fillStyle=Bm,m.beginPath(),m.arc(p/2,p/2,12,0,6.283),m.fill()}),d=se(new Te(1.5,1.5,.3,40),ae({color:"#cfd2de",metalness:.8,roughness:.25}),t,1.6,n.z1+.1);d.rotation.x=Math.PI/2,se(new ln(1.15,40),ae({map:f}),t,1.6,n.z1+.27,W.scene,!1),se(new Wt(6,1.3),ae({map:yr("L\u2019AGENCE","#ffffff",un,768,160,96,Sc),transparent:!0}),t,4.4,n.z1+.04,W.scene,!1),ft(t-2.4,0,n.z1,t+2.4,.22,n.z1+1.6,ae({color:"#e8e4ee"}));for(let m of[-1,1])se(new Te(.35,.4,.9,12),ae({color:un}),t+m*3.4,.45,n.z1+.9),se(new Ke(.55,14,10),_e.leaf2,t+m*3.4,1.2,n.z1+.9),jt(t+m*3.4,n.z1+.9,.4,0,.9);let g=ae({color:"#4a4566",roughness:.5,metalness:.5}),y=ae({color:un,roughness:.4});for(let m of Tf){ft(m.x0,m.top-.22,m.z0,m.x1,m.top,m.z1,g),ft(m.x1-.12,m.top,m.z0,m.x1,m.top+.8,m.z1,y);for(let p of[.15,.85])se(new ve(.06,m.top,.06),g,m.x1-.1,m.top/2,m.z0+(m.z1-m.z0)*p)}}function VE(){let n=at.lasers,e=4.6,t=ae({color:"#3a3550",roughness:.5,metalness:.3}),i=ae({color:un,emissive:un,emissiveIntensity:.4});ft(n.x0-.4,0,n.z0,n.x0,e,n.z1,t,{cam:!0}),ft(n.x1,0,n.z0,n.x1+.4,e,n.z1,t,{cam:!0}),ft(n.x0-.4,0,n.z0-.4,n.x1+.4,e,n.z0,t,{cam:!0});for(let r of[n.x0-.2,n.x1+.2])se(new ve(.46,.12,n.z1-n.z0),i,r,e+.06,(n.z0+n.z1)/2,W.scene,!1);let s=st(128,(r,o)=>{r.fillStyle="#26223a",r.fillRect(0,0,o,o),r.strokeStyle="rgba(226,35,132,.35)",r.lineWidth=2;for(let a=0;a<=4;a++)r.beginPath(),r.moveTo(a*32,0),r.lineTo(a*32,o),r.moveTo(0,a*32),r.lineTo(o,a*32),r.stroke()});s.wrapS=s.wrapT=An,s.repeat.set(2,3.5),se(new Wt(n.x1-n.x0,n.z1-n.z0),ae({map:s,roughness:.3,metalness:.4}),(n.x0+n.x1)/2,.03,(n.z0+n.z1)/2,W.scene,!1).rotation.x=-Math.PI/2,ft(n.x0-.4,e-.6,n.z1,n.x1+.4,e,n.z1+.4,t),se(new Wt(6.4,.9),ae({map:yr("ZONE S\xC9CURIS\xC9E",wc,Bm,768,112,64),transparent:!0}),(n.x0+n.x1)/2,e-1.1,n.z1+.42,W.scene,!1),ft(-17.6,0,-40.9,-16.4,.6,-39.7,ae({color:"#cfd2de",metalness:.7,roughness:.3})),se(new Te(.75,.75,.05,24),i,-17,.63,-40.3,W.scene,!1)}function WE(){let n=at.labo,e=5,t=ae({color:"#f6f8f4",roughness:.5}),i=ae({color:wa,roughness:.5}),s=st(256,(c,u)=>{c.fillStyle="#f6f8f4",c.fillRect(0,0,u,u);for(let h=0;h<3;h++)c.fillStyle="#9fd8ef",Yn(c,18+h*80,70,60,110,8),c.fill(),c.fillStyle="rgba(255,255,255,.5)",c.fillRect(26+h*80,78,12,50);c.fillStyle=wa,c.fillRect(0,u-24,u,24)});s.wrapS=An,s.repeat.set(4,1);let r=To(s);se(new ve(n.x1-n.x0,e,n.z1-n.z0),[r,r,t,t,r,r],(n.x0+n.x1)/2,e/2,(n.z0+n.z1)/2),Dn(n.x0,0,n.z0,n.x1,e,n.z1,{cam:!0});let o=se(new Ke(2.6,28,14,0,6.283,0,Math.PI/2),ae({color:"#cfe8f0",metalness:.5,roughness:.2}),23,e,-31.5);se(new ve(.5,3,.5),t,23,e+3.2,-31.5).rotation.z=.5,se(new Wt(5,1.1),ae({map:yr("LABORATOIRE","#ffffff",wa,640,128,70),transparent:!0}),21,3.9,n.z1+.03,W.scene,!1),ft(19.6,0,n.z1,22.4,2.5,n.z1+.08,ae({color:"#cfe8f0",metalness:.4,roughness:.2}));let a=ae({color:"#ffffff",roughness:.5});for(let c=n.cour.x0+2;c<=n.cour.x1;c+=1)se(new ve(.08,.9,.08),a,c,.45,n.cour.z1);ft(n.cour.x0+2,.75,n.cour.z1-.05,n.cour.x1,.85,n.cour.z1+.05,a),Dn(n.cour.x0+2,0,n.cour.z1-.1,n.cour.x1,.95,n.cour.z1+.1);for(let c=n.cour.z0;c<=n.cour.z1;c+=1)se(new ve(.08,.9,.08),a,n.cour.x1,.45,c);ft(n.cour.x1-.05,.75,n.cour.z0,n.cour.x1+.05,.85,n.cour.z1,a),Dn(n.cour.x1-.1,0,n.cour.z0,n.cour.x1+.1,.95,n.cour.z1);let l=ae({map:De.wood,color:"#c9d6b0"});for(let[c,u,h]of[[17,-21,1.3],[21.5,-18.5,1.1],[24,-22.5,1.4],[18.5,-24.5,1]])ft(c-h/2,0,u-h/2,c+h/2,h,u+h/2,l)}function XE(){let n=at.mall,e=7,t=(n.z0+n.z1)/2,i=st(256,(l,c)=>{l.fillStyle="#fffafc",l.fillRect(0,0,c,c),l.fillStyle=gr;for(let u=0;u<8;u++)l.fillRect(u*32,0,14,c);l.fillStyle=un,l.fillRect(0,c-30,c,30)});i.wrapS=An,i.repeat.set(3,1);let s=ae({map:i,roughness:.6});se(new ve(n.x1-n.x0,e,n.z1-n.z0),s,(n.x0+n.x1)/2,e/2,t),Dn(n.x0,0,n.z0,n.x1,e,n.z1,{cam:!0}),ft(n.x0-.3,e,n.z0-.3,n.x1+.3,e+.4,n.z1+.3,ae({color:"#ffffff"}));let r=st(128,(l,c)=>{l.fillStyle="#8fd8ff",l.fillRect(0,0,c,c),l.strokeStyle="#ffffff",l.lineWidth=6,l.strokeRect(0,0,c,c),l.beginPath(),l.moveTo(c/2,0),l.lineTo(c/2,c),l.moveTo(0,c/2),l.lineTo(c,c/2),l.stroke(),l.fillStyle="rgba(255,255,255,.35)",l.fillRect(14,10,18,60)}),o=To(r);se(new Wt(4.4,4.6),o,n.x1+.03,2.3,t,W.scene,!1).rotation.y=Math.PI/2;let a=se(new Ct(2.4,.18,10,30,Math.PI),ae({color:un}),n.x1+.1,4.5,t);a.rotation.y=Math.PI/2,se(new Wt(9,1.5),ae({map:yr("Centre commercial","#ffffff",un,1024,170,96,Sc),transparent:!0}),n.x1+.05,6.1,t,W.scene,!1).rotation.y=Math.PI/2,Dm(at.boutique,"Chic & Secret",un,(l,c)=>{for(let[u,h]of[[-1.1,gr],[1.1,wc]]){let f=at.boutique.x-1.3,d=at.boutique.z+u;se(new Te(.22,.36,.9,16),ae({color:h}),f,c+1.5,d),se(new Ke(.17,12,10),ae({color:"#f4f0ec"}),f,c+2.12,d),se(new ve(.06,.07,.3),_e.ink,f+.16,c+2.14,d,W.scene,!1)}}),Dm(at.smoothie,"Smoothie Bar",wa,(l,c)=>{let u=at.smoothie,h=ae({color:"#ff4f7a",roughness:.4}),f=se(new Ke(.75,18,14),h,u.x-1.3,c+4.2,u.z);f.scale.y=1.2;let d=se(new ni(.5,.4,6),_e.leaf2,u.x-1.3,c+5.15,u.z);d.rotation.x=Math.PI,Ns.push(g=>{f.rotation.y=g*.8})})}function Dm(n,e,t,i){let s=nn(n.x,n.z),r=at.mall.x1,o=n.x-.6;ft(r,s,n.z-1.7,o+.4,s+1.05,n.z+1.7,ae({color:"#ffffff"})),se(new ve(o+.6-r,.1,3.6),ae({color:t}),(r+o+.6)/2,s+1.1,n.z);for(let l of[-1.6,1.6])se(new Te(.05,.05,2,8),ae({color:"#ffffff"}),o+.35,s+2.1,n.z+l);let a=se(new ve(2.2,.12,3.8),ae({map:Aa(t,"#ffffff",10)}),(r+o+.6)/2+.2,s+3.2,n.z);a.rotation.z=.22,se(new Wt(3.4,.8),ae({map:yr(e,t,"#ffffff",512,120,60),transparent:!0}),o+.42,s+1.62,n.z,W.scene,!1).rotation.y=Math.PI/2,i(null,s)}function qE(){let n=at.villa,e=ae({color:"#ffffff",roughness:.45}),t=ae({color:"#c9935e",roughness:.7}),i=st(128,(c,u)=>{c.fillStyle="#9fdcff",c.fillRect(0,0,u,u),c.fillStyle="rgba(255,255,255,.45)",c.fillRect(10,0,18,u),c.fillRect(50,0,6,u),c.strokeStyle="#ffffff",c.lineWidth=6,c.strokeRect(0,0,u,u)});i.wrapS=An,i.repeat.set(4,1);let s=To(i);ft(n.x0,0,n.z0,n.x1,3.2,n.z1,e,{cam:!0}),se(new Wt(n.x1-n.x0-2,2.6),s,(n.x0+n.x1)/2,1.5,n.z1+.02,W.scene,!1),ft(n.x0+2,3.2,n.z0,n.x1,6,n.z1-2.5,e,{cam:!0}),se(new Wt(n.x1-n.x0-4,2.2),s,(n.x0+n.x1)/2+1,4.6,n.z1-2.48,W.scene,!1),ft(n.x0-.4,6,n.z0-.4,n.x1+.4,6.3,n.z1-2.1,ae({color:gr})),ft(n.x0-.4,3.2,n.z0-.4,n.x1+.4,3.45,n.z1+.4,ae({color:gr})),ft(n.x0+2,3.45,n.z1-.15,n.x1,4.2,n.z1+.05,ae({color:"#cfeaff",transparent:!0,opacity:.5})),se(new ve(1.2,2.4,.08),t,n.x0+1.2,1.2,n.z1+.04);let r=st(128,(c,u)=>{for(let h=0;h<8;h++)c.fillStyle=h%2?"#d8a46a":"#cc9a60",c.fillRect(0,h*16,u,15)});r.wrapS=r.wrapT=An,r.repeat.set(3,3),se(new ve(12,.12,10.5),ae({map:r,roughness:.8}),19.5,.06,23,W.scene,!1);let o=ae({color:"#f4f1ea"});ft(15,0,20,24,.3,20.4,o),ft(15,0,25.6,24,.3,26,o),ft(15,0,20.4,15.4,.3,25.6,o),ft(23.6,0,20.4,24,.3,25.6,o);let a=st(64,(c,u)=>{c.fillStyle="#4fc8e8",c.fillRect(0,0,u,u),c.strokeStyle="rgba(255,255,255,.4)",c.lineWidth=2;for(let h=0;h<=4;h++)c.beginPath(),c.moveTo(h*16,0),c.lineTo(h*16,u),c.moveTo(0,h*16),c.lineTo(u,h*16),c.stroke()});a.wrapS=a.wrapT=An,a.repeat.set(6,4),se(new Wt(8.2,5.2),ae({map:a}),19.5,.13,23,W.scene,!1).rotation.x=-Math.PI/2;let l=se(new Wt(8.2,5.2),new yn({color:"#5fe0ff",roughness:.05,clearcoat:1,transparent:!0,opacity:.55,emissive:"#d8fbff",emissiveMap:De.caustic,emissiveIntensity:.3}),19.5,.26,23,W.scene,!1);l.rotation.x=-Math.PI/2,Ns.push(c=>{l.material.emissiveMap.offset.set(c*.03,Math.sin(c*.4)*.05)});for(let[c,u]of[[21.5,gr],[24.5,wc]]){let h=new He;h.position.set(26,0,c),W.scene.add(h),se(new ve(1.8,.12,.7),ae({color:u}),0,.4,0,h);let f=se(new ve(.7,.12,.7),ae({color:u}),.95,.65,0,h);f.rotation.z=.7;for(let d of[-.7,.7])se(new ve(.06,.4,.6),_e.ink,d,.2,0,h);Dn(25,0,c-.4,27.2,.5,c+.4)}se(new Te(.05,.05,2.6,8),e,27.2,1.3,23),se(new ni(1.7,.6,12),ae({map:Aa(un,"#ffffff",12)}),27.2,2.7,23);for(let[c,u,h]of[[13,19,1.05],[26,9,1.1],[12.5,27,.95]])Tc(c,u,h,.4)}function $E(){let n=[gr,"#fff1a8","#cdeccb","#e7d6ff","#ffd7c2"],e=[un,"#d6a800",wa,"#8b5cf6","#ff7a45"],t=["Bijoux","Caf\xE9","Fleurs","Disques","Glaces"];Ra.forEach((s,r)=>{let o=ae({color:n[r],roughness:.7});if(ft(s.x0,-1,s.z0,s.x1,s.top,s.z1,o,{cam:!0}),ft(s.x0-.15,s.top-.25,s.z0-.15,s.x1+.15,s.top,s.z1+.15,ae({color:e[r]})),se(new Wt(3.2,2),To(st(128,(a,l)=>{a.fillStyle="#9fdcff",a.fillRect(0,0,l,l),a.fillStyle="rgba(255,255,255,.45)",a.fillRect(12,0,16,l),a.strokeStyle="#ffffff",a.lineWidth=8,a.strokeRect(0,0,l,l)})),s.x1+.03,1.3,s.z-.3,W.scene,!1).rotation.y=Math.PI/2,se(new Wt(3.4,.7),ae({map:yr(t[r],"#ffffff",e[r],512,104,64,Sc),transparent:!0}),s.x1+.04,2.6,s.z,W.scene,!1).rotation.y=Math.PI/2,r>0){let a=se(new ve(1.1,.08,3.4),ae({map:Aa(e[r],"#ffffff",10)}),s.x1+.5,2.25,s.z-.3,W.scene,!1);a.rotation.z=.35}se(new ve(.8,.5,.8),ae({color:"#cfd2de",metalness:.5}),s.x0+1,s.top+.25,s.z1-.8),Dn(s.x0+.6,s.top,s.z1-1.2,s.x0+1.4,s.top+.5,s.z1-.4)});let i=ae({map:De.wood,color:"#d8a46a"});ft(-15.6,0,10.6,-14.4,1.5,11.8,i)}function YE(){let n=at.van,e=new He;e.position.set(n.x,0,n.z),e.rotation.y=0,W.scene.add(e);let t=ae({color:"#f7f4fa",roughness:.35,metalness:.2}),i=ae({color:un,roughness:.35}),s=ae({color:"#2c3150",roughness:.2,metalness:.4});se(new ve(2.2,1.9,4.6),t,0,1.35,0,e),se(new ve(2.24,.3,4.64),i,0,1.1,0,e),se(new ve(2,.8,1.2),s,0,1.75,2,e);for(let a of[-1,1])for(let l of[-1.5,1.5]){let c=se(new Te(.42,.42,.3,18),_e.ink,a*1.05,.42,l,e);c.rotation.z=Math.PI/2}let r=se(new ve(1.4,.15,.3),i,0,2.38,.8,e),o=se(new Ke(.16,12,8),ae({color:"#ff3b6b",emissive:"#ff3b6b",emissiveIntensity:.8}),0,2.52,.8,e,!1);Ns.push(a=>{o.material.emissiveIntensity=.4+Math.max(0,Math.sin(a*6))*1.2}),Dn(n.x-1.1,0,n.z-2.3,n.x+1.1,2.3,n.z+2.3)}function ZE(){for(let n of[27,19])for(let e of[-1,1])Tc(e*4.8,n,1.05,.25);for(let n of[-12,-19])Tc(-4.8,n,1,.2);for(let[n,e,t]of[[-28,-14,1.1],[-30,14,1],[28,-18,1],[30,4,1.1],[-8,30,.9],[9,32,1],[-30,-30,1.1],[-8,-42,.9]])HE(n,e,t);for(let[n,e]of[[-6,20],[6,20]])Om(n,e);bf(-5,14.5,.6),bf(5,14.5,-.6)}function JE(){let n=new yn({color:"#ff9cc8",roughness:.05,clearcoat:1,transparent:!0,opacity:.8,emissive:"#ffe0ef",emissiveMap:De.caustic,emissiveIntensity:.35}),e=ae({color:"#f4ecdf",roughness:.6}),t=ae({color:"#e22384",roughness:.4});se(new Te(3.4,3.6,.7,40),e,0,.35,0),se(new Ct(3.3,.14,8,40),t,0,.7,0).rotation.x=Math.PI/2,se(new Te(3.05,3.05,.05,40),n,0,.62,0,W.scene,!1),se(new Te(.45,.6,2.6,16),e,0,1.3,0),se(new Te(1.5,.6,.4,28),e,0,2.2,0),se(new Te(1.3,1.3,.05,28),n,0,2.4,0,W.scene,!1),se(new Te(.8,.35,.3,24),e,0,3,0);let i=se(new Ke(.35,14,10),ae({color:"#ffffff",emissive:"#bff6ff",emissiveIntensity:.6,transparent:!0,opacity:.85}),0,3.35,0,W.scene,!1);Ns.push(s=>{i.scale.set(1,1+Math.sin(s*6)*.25,1)}),jt(0,0,3.5,0,.7),jt(0,0,.6,.7,2.4),jt(0,0,1.5,2,2.4);for(let s=0;s<6;s++){let r=s/6*6.283+.26;Om(Math.cos(r)*8.6,Math.sin(r)*8.6)}for(let s=0;s<4;s++){let r=s/4*6.283+Math.PI/4;bf(Math.cos(r)*6,Math.sin(r)*6,-r+Math.PI/2)}}function jE(){let{x:n,z:e}=at.antenne,t=li(n,e),i=ae({color:"#f4ecdf",roughness:.7}),s=ae({color:"#3a3550",roughness:.4,metalness:.4}),r=t+.68*13;se(new Te(1.35,1.6,r-t,24),i,n,(r+t)/2,e),jt(n,e,1.5,t-1,r),se(new Te(1.9,1.9,.25,32),s,n,r+.12,e),jt(n,e,1.9,r,r+.25);for(let a=0;a<10;a++){let l=a/10*6.283;se(new ve(.08,.8,.08),s,n+Math.cos(l)*1.85,r+.65,e+Math.sin(l)*1.85)}se(new Ct(1.85,.05,6,40),s,n,r+1.05,e).rotation.x=Math.PI/2;let o=ae({color:"#e22384",roughness:.5});for(let a=0;a<12;a++){let l=a*.56+1.9,c=n+Math.cos(l)*2.35,u=e+Math.sin(l)*2.35,h=t+.68*(a+1),f=se(new ve(1.1,.22,.9),o,c,h-.11,u);f.rotation.y=-l,Dn(c-.5,h-.3,u-.5,c+.5,h,u+.5)}at.antenne.top=r+.25}function KE(){let n=_e.wood,e=ae({color:"#7a5a3a"});ft(-1.8,.2,38,1.8,.5,66,n);for(let c=40;c<=66;c+=4)for(let u of[-1.6,1.6])se(new Te(.14,.14,2.4,8),e,u,-.7,c);ft(-1.4,.5,62,1.4,.55,65,ae({color:"#ffd43b"})),ft(1.8,.2,49,11.6,.5,51,n);let t=at.lighthouse,i=ae({color:"#9aa0aa",roughness:.95});se(new Te(3.2,3.8,3.6,20),i,t.x,-1.3,t.z),jt(t.x,t.z,3.2,-3,.5);let s=ae({color:"#ffffff"}),r=ae({color:"#e22384"});for(let c=0;c<4;c++)se(new Te(1.15-c*.05,1.2-c*.05,.95,20),c%2?r:s,t.x,.5+.475+c*.95,t.z);jt(t.x,t.z,1.2,.5,4),se(new Te(1.9,1.9,.25,28),_e.ink,t.x,4.12,t.z),jt(t.x,t.z,1.9,4,4.25);let o=se(new Te(.75,.75,1.2,16),ae({color:"#fff6c0",emissive:"#ffd27a",emissiveIntensity:.6,transparent:!0,opacity:.9}),t.x,4.85,t.z,W.scene,!1);se(new ni(1,.7,16),r,t.x,5.8,t.z),jt(t.x,t.z,.95,4.25,6);let a=new an(new en({map:De.glow,color:"#ffe8a0",transparent:!0,opacity:.5,depthWrite:!1}));a.scale.setScalar(5),a.position.set(t.x,4.85,t.z),W.scene.add(a),Sf.push({bulb:o,gl:a,always:!0});let l=ae({map:De.wood,color:"#d8a46a"});ft(16.6,.5,49.2,17.8,1.7,50.4,l),ft(16.6,.5,50.6,17.8,2.9,51.8,l);for(let[c,u,h,f]of[[-7,54,"#ff7bac",.4],[7,60,"#35c6d6",-.2],[-12,46,"#ffd43b",1.2]]){let d=new He;d.position.set(c,ai,u),d.rotation.y=f,W.scene.add(d);let g=se(new Te(1,.7,.7,16,1,!1,0,Math.PI),ae({color:h}),0,0,0,d);g.rotation.set(Math.PI,0,Math.PI/2),g.scale.set(1,2.6,1),se(new ve(.06,2.4,.06),e,0,1.3,0,d);let y=se(new Wt(1.2,1.6),ae({color:"#ffffff",side:St}),.62,1.5,0,d);y.rotation.y=Math.PI/2,Ns.push(m=>{d.position.y=ai+Math.sin(m*1.3+c)*.08,d.rotation.z=Math.sin(m*1.1+u)*.06})}for(let[c,u,h,f]of[[-10,38,1,.5],[10,37,1.1,.4],[-26,36,.9,.6],[26,36,1.05,.45],[-33,14,1,.35],[33,10,1.15,.55],[-33,-20,.95,.4],[32,-28,.9,.5],[-18,41,1,.45],[18,42,.95,.5]])Tc(c,u,h,f);for(let[c,u,h]of[[-6,41,"#ff7bac"],[8,42,"#35c6d6"],[-22,39,"#ffd43b"]]){let f=nn(c,u);se(new Te(.05,.05,2.4,6),_e.white,c,f+1.2,u),se(new ni(1.5,.6,12),ae({map:Aa(h,"#ffffff",12)}),c,f+2.5,u),se(new ve(1,.03,1.9),ae({color:h}),c+1.1,f+.03,u+.4,W.scene,!1)}}function QE(){let n=nn(0,33),e=ae({color:un,roughness:.4});for(let s of[-2.8,2.8])ft(s-.3,n,32.7,s+.3,n+4.2,33.3,e);se(new ve(7.2,1.1,.3),ae({map:yr("Boulevard des Espionnes","#ffffff",un,1024,150,76,Sc),transparent:!0}),0,n+4.5,33);let t=new He;t.position.set(-30,26,-44),W.scene.add(t),se(new Ke(3,24,18),ae({map:Aa(un,"#ffffff",12)}),0,0,0,t).scale.set(2.2,1,1);for(let s of[-1,1]){let r=se(new ve(1.6,.1,1.8),ae({color:gr}),-5.6,s*.9,0,t);r.rotation.x=s*.6}se(new ve(1.6,.6,.9),ae({color:"#3a3550"}),0,-3.2,0,t),Ns.push(s=>{t.position.y=26+Math.sin(s*.4)*1.2,t.position.x=-30+Math.sin(s*.07)*14,t.rotation.y=Math.cos(s*.07)>0?0:Math.PI})}function Hm(){GE(),VE(),WE(),XE(),qE(),$E(),YE(),JE(),ZE(),jE(),KE(),QE(),kE()}var Um=null;function km(n,e,t){if(!t)for(let i of Ns)i(e);if(de.amb!==Um){Um=de.amb;let i=de.amb==="nuit",s=de.amb==="aurore";for(let r of Fm)r.emissiveIntensity=i?.75:s?.3:0;for(let r of Sf)r.gl.material.opacity=i?.85:s?.45:r.always?.3:0,r.bulb.material.emissiveIntensity=i?1.4:s?.8:.3}}var Pa={x:1e5,z:1e5,r:0,v:0},Ac=92,So,Ca,Rc=(n,e)=>nn(n,e)<ai-.02?ai:null;function Gm(){let n=W.scene,e=De.caustic.clone();e.repeat.set(130,130),e.needsUpdate=!0,So=new ie(new ln(420,96).rotateX(-Math.PI/2),new yn({color:"#2fc4d6",roughness:.08,clearcoat:1,transparent:!0,opacity:.74,emissive:"#d8fbff",emissiveMap:e,emissiveIntensity:.2,depthWrite:!1})),So.position.y=ai,So.renderOrder=2,n.add(So);let t=240,i=[],s=[];for(let o=0;o<=t;o++){let a=o/t*Math.PI*2,l=bc(a);for(let c of[-.9,.5])i.push(Math.cos(a)*(l+c),ai+.03,Math.sin(a)*(l+c));if(o<t){let c=o*2;s.push(c,c+1,c+2,c+1,c+3,c+2)}}let r=new pt;r.setAttribute("position",new qe(i,3)),r.setIndex(s),Ca=new ie(r,new gt({color:"#ffffff",transparent:!0,opacity:.55,depthWrite:!1,side:St})),Ca.renderOrder=3,n.add(Ca)}function Vm(n,e,t){if(!So)return;let i=So.material.emissiveMap;i.offset.x=e*.01,i.offset.y=Math.sin(e*.2)*.03,Ca.material.opacity=.4+Math.sin(e*1.4)*.18,Ca.position.y=t?0:Math.sin(e*1.4)*.03}var wf=7e3,eb=2200,Af={uTime:{value:0},uPlayer:{value:new w(0,-99,0)}},Un=null;function tb(){let n=[],e=[],t=[];for(let r=0;r<3;r++){let o=r*Math.PI/3+.3,a=Math.cos(o),l=Math.sin(o),c=.07,u=.42+r*.05,h=(r-1)*.06,f=n.length/3;n.push(-c*a,0,-c*l,c*a,0,c*l,-c*.6*a+h,u*.55,-c*.6*l,c*.6*a+h,u*.55,c*.6*l,h*1.8,u,0),e.push(0,0,1,0,0,.55,1,.55,.5,1),t.push(f,f+1,f+3,f,f+3,f+2,f+2,f+3,f+4)}let i=new pt;i.setAttribute("position",new qe(n,3)),i.setAttribute("uv",new qe(e,2)),i.setIndex(t),i.computeVertexNormals();let s=i.attributes.normal;for(let r=0;r<s.count;r++)s.setXYZ(r,0,1,0);return i}function nb(){let n=new Ve({color:"#ffffff",roughness:.9,side:St});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,Af),e.vertexShader=`uniform float uTime; uniform vec3 uPlayer; varying float vH;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vH = uv.y;
      vec4 wp = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float k = uv.y * uv.y;
      float gust = sin(uTime * 1.7 + wp.x * 0.31 + wp.z * 0.23) + 0.5 * sin(uTime * 3.1 + wp.x * 0.9);
      transformed.x += gust * 0.09 * k;
      transformed.z += gust * 0.05 * k;
      vec2 away = wp.xz - uPlayer.xz; float d = length(away);
      float push = (1.0 - smoothstep(0.3, 1.25, d)) * step(abs(wp.y - uPlayer.y), 1.2);
      transformed.xz += normalize(away + 1e-4) * push * 0.32 * k;
      transformed.y -= push * 0.18 * k;`),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",ot.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")),e.fragmentShader=`varying float vH;
`+e.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      diffuseColor.rgb *= mix(0.5, 1.08, vH);`)},n.customProgramCacheKey=()=>"herbe-v2",n}function Wm(){let n=Xt(77),e=new Et,t=new Qn,i=new ei,s=new w,r=new w,o=["#6fd04f","#5cc444","#86dc5e","#4fb83c","#9be26a"].map(c=>new pe(c));Un=new sr(tb(),nb(),wf),Un.receiveShadow=!0,Un.castShadow=!1,Un.frustumCulled=!1;let a=0,l=0;for(;a<wf&&l++<wf*6;){let c=(n()*2-1)*_o,u=(n()*2-1)*Mo;if(!Eo(c,u,.9)||bo(c,u)>.2)continue;let h=li(c,u);if(Zn.some(d=>!d.off&&d.y0<h+.4&&d.y1>h+.05&&mr(d,c,u,.15)))continue;let f=.75+n()*.7;i.set(0,n()*Math.PI*2,(n()-.5)*.25),t.setFromEuler(i),s.set(f,f*(.8+n()*.5),f),r.set(c,h-.02,u),e.compose(r,t,s),Un.setMatrixAt(a,e),Un.setColorAt(a,o[Math.floor(n()*o.length)].clone().multiplyScalar(.92+n()*.16)),a++}Un.userData.total=a,Un.count=a,Un.instanceMatrix.needsUpdate=!0,Un.instanceColor.needsUpdate=!0,W.scene.add(Un)}function Xm(n,e){Un&&(Af.uTime.value=de.reduce?0:n,Af.uPlayer.value.copy(e.pos),Un.count=de.quality==="basse"?Math.min(eb,Un.userData.total):Un.userData.total)}var Nn=Xt(2017),qm=[],$m=[],vr=null,Rf=null,wo=null,Cc=140;function ib(n,e){return st(128,(t,i)=>{t.clearRect(0,0,i,i),t.fillStyle=n,t.beginPath(),t.ellipse(i*.42,i*.36,i*.36,i*.26,-.5,0,6.283),t.fill(),t.beginPath(),t.ellipse(i*.36,i*.72,i*.22,i*.17,.4,0,6.283),t.fill(),t.fillStyle=e,t.beginPath(),t.arc(i*.46,i*.32,i*.08,0,6.283),t.fill(),t.strokeStyle="rgba(40,30,60,0.6)",t.lineWidth=4,t.beginPath(),t.ellipse(i*.42,i*.36,i*.36,i*.26,-.5,0,6.283),t.stroke()})}function sb(n,e){let t=new He,i=new gt({map:ib(n,e),transparent:!0,alphaTest:.3,side:St}),s=new Wt(.34,.34);s.translate(.17,0,0),s.rotateX(-Math.PI/2);let r=new ie(s,i),o=new ie(s,i);o.scale.x=-1;let a=new ie(new Hi(.02,.16,3,6),new gt({color:"#2a2233"}));return a.rotation.x=Math.PI/2,t.add(r,o,a),t.userData={L:r,R:o},t}function rb(){let n=new He,e=new gt({color:"#3a3550",side:St}),t=new pt;t.setAttribute("position",new qe([0,0,-.3,0,0,.35,1.4,0,.05],3));let i=new ie(t,e),s=new ie(t,e);return s.scale.x=-1,n.add(i,s),n.userData={L:i,R:s},n.scale.setScalar(1.3),n}function Ym(){let n=W.scene,e=[["#ffd23a","#ff8a3a"],["#7fd0ff","#ffffff"],["#ff8fc4","#ffffff"],["#c49bff","#ffe066"],["#ffffff","#ff6a5a"]];for(let i=0;i<12;i++){let s,r;do s=(Nn()*2-1)*28,r=(Nn()*2-1)*38;while(!Eo(s,r,.75)||s>-23&&s<12&&r<-23);let[o,a]=e[i%e.length],l=sb(o,a);n.add(l),qm.push({m:l,home:new j(s,r),r:1.5+Nn()*2.5,sp:.35+Nn()*.35,ph:Nn()*6.28,h:.7+Nn()*1.6})}for(let i=0;i<6;i++){let s=rb();n.add(s),$m.push({m:s,r:55+Nn()*25,y:24+Nn()*12,sp:.08+Nn()*.05,ph:Nn()*6.28,cx:10+(Nn()-.5)*20})}Rf=new Float32Array(Cc*3),wo=new Float32Array(Cc*4);for(let i=0;i<Cc;i++)wo.set([Nn()*2-1,Nn(),Nn()*2-1,Nn()*6.28],i*4);let t=new pt;t.setAttribute("position",new Vt(Rf,3)),vr=new Oi(t,new _i({map:De.glow,color:"#fff2b0",size:.22,transparent:!0,opacity:.7,depthWrite:!1,blending:Fi})),vr.frustumCulled=!1,n.add(vr)}function Zm(n,e,t){let i=de.reduce;for(let o of qm){let a=e*o.sp+o.ph,l=o.home.x+Math.cos(a)*o.r+Math.sin(a*2.3)*.6,c=o.home.y+Math.sin(a*1.3)*o.r,u=li(l,c)+o.h+Math.sin(e*2.1+o.ph)*.25,h=l-o.m.position.x,f=c-o.m.position.z;o.m.position.set(l,u,c),h*h+f*f>1e-6&&(o.m.rotation.y=Math.atan2(h,f));let d=i?.4:Math.sin(e*18+o.ph)*1.1;o.m.userData.L.rotation.z=d,o.m.userData.R.rotation.z=-d}for(let o of $m){let a=e*o.sp+o.ph;o.m.position.set(o.cx+Math.cos(a)*o.r,o.y+Math.sin(a*3)*1.5,Math.sin(a)*o.r),o.m.rotation.y=-a,o.m.rotation.z=.25;let l=i?.2:Math.sin(e*6+o.ph)*.5;o.m.userData.L.rotation.z=l,o.m.userData.R.rotation.z=-l}let s=de.amb==="nuit",r=12;vr.material.color.set(s?"#c8ff7a":"#fff2b0"),vr.material.size=s?.3:.2,vr.material.opacity=s?.95:.55;for(let o=0;o<Cc;o++){let a=wo[o*4],l=wo[o*4+1],c=wo[o*4+2],u=wo[o*4+3],h=i?0:e,f=a*r+Math.sin(h*.3+u)*1.2,d=c*r+Math.cos(h*.25+u)*1.2;f=((f-t.pos.x)%(2*r)+3*r)%(2*r)-r+t.pos.x,d=((d-t.pos.z)%(2*r)+3*r)%(2*r)-r+t.pos.z;let g=t.pos.y+.3+l*4+Math.sin(h*.6+u*2)*.4;Rf.set([f,g,d],o*3)}vr.geometry.attributes.position.needsUpdate=!0}var Ia=class{constructor(e,t,i){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.grav=new Float32Array(e);let s=new pt;s.setAttribute("position",new Vt(this.pos,3)),s.setAttribute("color",new Vt(this.col,3)),this.mat=new _i({map:t,size:.5,vertexColors:!0,transparent:!0,depthWrite:!1,blending:i?Fi:Es,opacity:i?1:.85}),this.pts=new Oi(s,this.mat),this.pts.frustumCulled=!1,this.geo=s;for(let r=0;r<e;r++)this.pos[r*3+1]=-9999;W.scene.add(this.pts)}emit(e,t,i,s,r){let o=this.i=(this.i+1)%this.n,a=new pe(i);this.pos.set([e.x,e.y,e.z],o*3),this.vel.set([t.x,t.y,t.z],o*3),this.col.set([a.r,a.g,a.b],o*3),this.life[o]=s,this.max[o]=s,this.grav[o]=r}update(e){for(let t=0;t<this.n;t++){if(this.life[t]<=0)continue;if(this.life[t]-=e,this.life[t]<=0){this.pos[t*3+1]=-9999;continue}this.vel[t*3+1]-=this.grav[t]*e;for(let s=0;s<3;s++)this.pos[t*3+s]+=this.vel[t*3+s]*e;let i=Math.min(1,this.life[t]/this.max[t]*2.5);for(let s=0;s<3;s++)this.col[t*3+s]*=.985+.015*i}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},Pf,If,La,Pc=[],Cf=[],Jm=new $l(.8,1,40);Jm.rotateX(-Math.PI/2);var dw=new ve(.32,.32,.32),os=new w;function jm(){Pf=new Ia(500,De.spark,!0),If=new Ia(260,De.glow,!1),La=new Ia(1200,De.spark,!0),La.mat.size=1.7}var Km=()=>de.reduce||de.quality==="basse";function sn(n,e="#ffe680",t=18,i=4,s=2){for(let r=0;r<(Km()?t>>1:t);r++)os.set(qt(-1,1),qt(-.2,1),qt(-1,1)).normalize().multiplyScalar(i*qt(.4,1)),os.y+=s,Pf.emit(n,os,e,qt(.4,.9),6)}function Lf(n,e,t=90,i=8){let s=new pe(e).offsetHSL(.08,0,.15);for(let r=0;r<(Km()?t>>1:t);r++)os.set(qt(-1,1),qt(-1,1),qt(-1,1)).normalize().multiplyScalar(i*qt(.75,1)),La.emit(n,os,r%3?e:s,qt(1.1,1.8),3.2)}function Qm(n,e){os.set(qt(-.3,.3),qt(-1.5,-.5),qt(-.3,.3)),La.emit(n,os,e,.45,1)}function zs(n,e=8,t="#ffffff"){for(let i=0;i<e;i++){let s=qt(0,6.283);os.set(Math.cos(s)*qt(1,2.5),qt(.3,1.2),Math.sin(s)*qt(1,2.5)),If.emit(n,os,t,qt(.35,.6),1.5)}}function Df(n,e="#ffffff"){let t=new ie(Jm,new gt({color:e,transparent:!0,opacity:.85,depthWrite:!1,side:St}));t.position.copy(n),t.position.y+=.06,W.scene.add(t),Pc.push({m:t,t:0})}function e0(n){Pf.update(n),If.update(n),La.update(n);for(let e=Pc.length-1;e>=0;e--){let t=Pc[e];t.t+=n;let i=t.t/.45;t.m.scale.setScalar(1+i*4.5),t.m.material.opacity=.85*(1-i),i>=1&&(W.scene.remove(t.m),t.m.material.dispose(),Pc.splice(e,1))}for(let e=Cf.length-1;e>=0;e--){let t=Cf[e];t.t+=n,t.v.y-=28*n,t.m.position.addScaledVector(t.v,n),t.m.rotation.x+=t.r.x*n,t.m.rotation.y+=t.r.y*n,t.m.scale.setScalar(Math.max(.01,1-t.t/1.2)),t.t>1.2&&(W.scene.remove(t.m),Cf.splice(e,1))}}var xn=(n,e,t=1)=>[n,Math.max(li(n,e),0)+t,e],t0=[...[33,29,25,21,17,13].map(n=>xn(0,n)),...Array.from({length:8},(n,e)=>xn(Math.cos(e/8*6.283)*5.6,Math.sin(e/8*6.283)*5.6)),xn(-9,-1.5),xn(-9,2.5),xn(8,9),xn(10,12),...[-6,-10,-14,-18,-22].map(n=>xn(0,n)),...Tf.map(n=>[n.x,n.top+.8,n.z]),[4,7.4,-33],[0,7.4,-40],[-5,7.4,-38],...Ra.map(n=>[n.x+1.5,n.top+.8,n.z]),...[1,4,7,10].map(n=>{let e=n*.56+1.9;return[24+Math.cos(e)*2.35,li(24,-8)+.68*(n+1)+.8,-8+Math.sin(e)*2.35]}),[0,1.3,46],[0,1.3,50],[0,1.3,54],[0,1.3,60],[6,1.3,50],[9,1.3,50],[17.2,2.5,49.8],[17.2,3.7,51.2],xn(15,-18.5),xn(26,-20),xn(19.5,-22.5),[-17,1,-28.5],[-15,1,-34.8],[-19,1,-36.8],xn(20,22.5,.9),xn(-13,26),xn(-13,32),xn(28,-2),xn(-28,-12),xn(-24,11),xn(11,-30)],n0=[],Uf=[],ob=(()=>{let n=[[0,-.42],[.34,.05],[.24,.2],[0,.2]].map(([t,i])=>new j(t,i)),e=new or(n,8);return e.computeVertexNormals(),e})(),ab=new Ve({color:"#ff7ab8",metalness:.3,roughness:.08,emissive:"#e22384",emissiveIntensity:.35,flatShading:!0});function lb(){let n=new ie(ob,ab);return n.castShadow=!0,n}function i0(){t0.forEach(([n,e,t],i)=>{if(Qe.ramassees.includes(i))return;let s=lb();s.position.set(n,e,t),W.scene.add(s),n0.push({i,m:s,got:!1})}),W.coins=Qe.pieces,rt("coins",W.coins)}var Sw=t0.length;function cb(n=1){W.coins+=n,Qe.pieces=W.coins,vn(),yt("coin"),rt("coins",W.coins)}function s0(n,e,t,i){let s=t.pos.y+i*.5;for(let r of n0){if(r.got)continue;r.m.rotation.y=e*3+r.i;let o=r.m.position.x-t.pos.x,a=r.m.position.z-t.pos.z,l=r.m.position.y-s;o*o+a*a<.85&&Math.abs(l)<i*.5+.35&&(r.got=!0,r.m.visible=!1,Qe.ramassees.push(r.i),sn(r.m.position,"#ffe680",10,3,1.5),cb())}for(let r=Uf.length-1;r>=0;r--){let o=Uf[r];o.t+=n,o.m.rotation.y+=n*18,o.m.position.y=o.y0+Math.sin(Math.min(1,o.t/.5)*Math.PI*.5)*1.6,o.t>.55&&(sn(o.m.position,"#ffe680",10,3,1),W.scene.remove(o.m),Uf.splice(r,1))}}var Ai=[],o0;(o0=Qe).gadgets||(o0.gadgets=[]);var a0;(a0=Qe).apparues||(a0.apparues=[]);var zt=(n,e,t={})=>new Ve(Object.assign({color:n,metalness:.35,roughness:.25,emissive:n,emissiveIntensity:e?.08:.25,transparent:e,opacity:e?.3:1,depthWrite:!e},t)),bt=(n,e,t,i=0,s=0,r=0,o=0,a=0,l=0)=>{let c=new ie(e,t);return c.position.set(i,s,r),c.rotation.set(o,a,l),c.castShadow=!0,n.add(c),c},r0={rouge(n,e,t){let i=zt("#e8c35a",t,{metalness:.8});bt(n,new Te(.16,.16,.45,20),i,0,-.15,0),bt(n,new Te(.12,.12,.3,20),zt(e,t),0,.2,0),bt(n,new Ke(.12,16,10,0,6.283,0,1.2),zt(e,t),0,.37,0,.5)},lunettes(n,e,t){let i=zt(e,t),s=zt("#2a2233",t,{metalness:.9,roughness:.05});for(let r of[-1,1])bt(n,new Ct(.2,.04,8,24),i,r*.26,0,0),bt(n,new ln(.19,24),s,r*.26,0,.005),bt(n,new ve(.04,.04,.5),i,r*.47,.02,-.25);bt(n,new Ct(.08,.03,6,12,Math.PI),i,0,.05,0)},sechoir(n,e,t){let i=zt(e,t);bt(n,new Te(.2,.17,.55,20),i,0,.12,0,0,0,Math.PI/2),bt(n,new Te(.08,.1,.45,12),i,.12,-.22,0),bt(n,new Ct(.15,.03,8,20),zt("#2a2233",t),-.3,.12,0,0,Math.PI/2,0)},poudrier(n,e,t){let i=zt(e,t);bt(n,new Te(.32,.32,.1,32),i,0,-.05,0,Math.PI/2);let s=bt(n,new Te(.32,.32,.06,32),i,0,.27,-.12,Math.PI/2-.9);bt(n,new ln(.26,32),zt("#cfe8ff",t,{metalness:1,roughness:0}),0,.27,-.08,-.9+Math.PI/2-Math.PI/2),bt(n,new Ct(.33,.02,6,32),zt("#e8c35a",t,{metalness:.8}),0,-.05,.05)},parfum(n,e,t){bt(n,new ve(.38,.42,.22),zt(e,t,{transparent:!0,opacity:t?.3:.75}),0,-.05,0),bt(n,new Te(.05,.05,.1,10),zt("#e8c35a",t,{metalness:.8}),0,.2,0),bt(n,new Ke(.1,14,10),zt("#ff9cc8",t),0,.31,0)},montre(n,e,t){bt(n,new Ct(.25,.06,10,28),zt(e,t),0,0,0),bt(n,new Te(.17,.17,.08,24),zt("#e8c35a",t,{metalness:.8}),0,.27,0,Math.PI/2),bt(n,new ln(.13,24),zt("#1d2a40",t,{emissive:"#3fb6e8",emissiveIntensity:.6}),0,.27,.045)},talon(n,e,t){let i=zt(e,t),s=new On;s.moveTo(-.35,0),s.lineTo(.3,0),s.quadraticCurveTo(.38,.05,.36,.12),s.lineTo(-.05,.18),s.quadraticCurveTo(-.3,.5,-.36,.42),s.lineTo(-.35,0),bt(n,new io(s,{depth:.18,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),i,0,-.15,-.09),bt(n,new Te(.025,.035,.32,8),i,-.32,-.3,0),bt(n,new Ct(.07,.025,8,14),zt("#7ae0ff",t),-.33,-.5,0,Math.PI/2)},boucles(n,e,t){for(let i of[-1,1])bt(n,new Ct(.13,.025,8,20),zt("#e8c35a",t,{metalness:.8}),i*.18,.12,0),bt(n,new da(.12),zt(e,t,{metalness:.2,roughness:.05}),i*.18,-.12,0)},sac(n,e,t){let i=zt(e,t);bt(n,new ve(.55,.38,.22),i,0,-.08,0),bt(n,new Ct(.17,.03,8,20,Math.PI),zt("#e8c35a",t,{metalness:.8}),0,.11,0),bt(n,new ve(.12,.08,.04),zt("#e8c35a",t,{metalness:.8}),0,.02,.12)},bracelet(n,e,t){bt(n,new Ct(.26,.06,10,28),zt("#e8c35a",t,{metalness:.85}),0,0,0);for(let i=0;i<6;i++){let s=i/6*6.283;bt(n,new da(.06),zt(e,t),Math.cos(s)*.26,Math.sin(s)*.26,.06)}},brosse(n,e,t){let i=zt(e,t);bt(n,new Te(.2,.2,.08,24),i,0,.15,0,Math.PI/2),bt(n,new Te(.05,.06,.45,10),i,0,-.2,0);for(let s=0;s<9;s++)bt(n,new Te(.015,.015,.08,4),zt("#ffffff",t),(s%3-1)*.1,.15+(Math.floor(s/3)-1)*.1,.07,Math.PI/2)}};function ub(n,e){let t=new He,i=new He;if(t.add(i),(r0[n.modele]||r0.poudrier)(i,n.couleur,e),i.scale.setScalar(1.25),!e){let s=new an(new en({map:De.glow,color:n.couleur,transparent:!0,opacity:.55,depthWrite:!1}));s.scale.setScalar(2.4),t.add(s),t.userData.glow=s;let r=new ie(new Ct(.62,.025,6,40),new gt({color:"#ffffff",transparent:!0,opacity:.7}));r.rotation.x=Math.PI/2,r.position.y=-.55,t.add(r),t.userData.ring=r}return t.userData.inner=i,t}var Nf=()=>null,l0=n=>{Nf=n};function c0(){for(let n of Pt.gadgets){let e=Qe.gadgets.includes(n.id),t=n.condition==="toujours"||Qe.apparues.includes(n.id),i={...n,got:e,state:e?"got":t?"shown":"wait",rest:new w(n.x,n.y,n.z),t:Math.random()*6};i.obj=ub(n,e),i.obj.position.copy(i.rest),i.obj.visible=i.state==="shown"||e&&t,W.scene.add(i.obj),Ai.push(i)}It("coins",n=>{n>=30&&Ro(Ao("pieces:30"))}),It("anecdotes:all",()=>Ro(Ao("anecdotes"))),It("contact:ok",n=>Ro(Ao("contact:"+n.id))),rt("gadgets",xr())}var Ao=n=>Ai.find(e=>e.condition===n),xr=()=>({got:Ai.filter(n=>n.got).length,total:Ai.length});function Ro(n,e=!1){if(!n||n.state!=="wait")return;let t=n.condition.startsWith("contact:")?Nf(n.condition.slice(8)):null;t&&(n.rest.copy(t).y+=2.4,n.depart=[t.x,t.y+1.2,t.z]),n.state="shown",n.obj.visible=!0,n.obj.position.copy(n.rest),Qe.apparues.includes(n.id)||(Qe.apparues.push(n.id),vn()),!e&&n.depart&&(n.anim={from:new w(...n.depart),t:0},n.obj.position.copy(n.anim.from)),yt("appear"),sn(n.obj.position,n.couleur,24,4,2),rt("gadget:appear",n)}function u0(n,e,t,i){for(let s of Ai){if(!s.obj.visible)continue;s.t+=n;let r=s.obj.userData.inner;if(s.fly){s.fly+=n,s.obj.position.y+=n*4,r.rotation.y+=n*14,s.obj.scale.setScalar(Math.max(.01,1-s.fly/.9)),s.fly>.9&&(s.obj.visible=!1,s.fly=0);continue}if(s.anim){s.anim.t+=n;let c=Math.min(1,s.anim.t/1.3),u=1-Math.pow(1-c,3);s.obj.position.lerpVectors(s.anim.from,s.rest,u),c>=1&&(s.anim=null)}else s.obj.position.y=s.rest.y+Math.sin(s.t*2)*.12;if(r.rotation.y+=n*(s.state==="got"?.6:1.8),s.obj.userData.ring&&s.obj.userData.ring.scale.setScalar(1+Math.sin(s.t*3)*.08),s.obj.userData.glow&&(s.obj.userData.glow.material.opacity=.45+Math.sin(s.t*3)*.12),s.state!=="shown"||s.anim)continue;let o=s.obj.position.x-t.pos.x,a=s.obj.position.z-t.pos.z,l=s.obj.position.y;o*o+a*a<1.2&&l>t.pos.y-.6&&l<t.pos.y+i+.9&&hb(s)}}function hb(n){n.state="got",n.got=!0,n.fly=1e-4,Qe.gadgets.includes(n.id)||(Qe.gadgets.push(n.id),vn()),sn(n.obj.position,n.couleur,40,6,3),sn(n.obj.position,"#ffffff",20,4,2),yt("moon"),rt("gadget:get",n),rt("gadgets",xr())}function h0(n){W.coins>=30&&Ro(Ao("pieces:30"),!0),n&&Ro(Ao("anecdotes"),!0);for(let e of Qe.resolus)Ro(Ao("contact:"+e),!0);for(let e of Ai)if(e.got&&e.condition.startsWith("contact:")){let t=Nf(e.condition.slice(8));t?(e.rest.copy(t).y+=2.4,e.obj.position.copy(e.rest),e.obj.visible=!0):e.obj.visible=!1}}var ls=[],x0=[],m0;(m0=Qe).sac||(m0.sac=[]);var g0;(g0=Qe).trouves||(g0.trouves=[]);var y0;(y0=Qe).etapes||(y0.etapes={});var v0;(v0=Qe).resolus||(v0.resolus=[]);var Fs=Xt(2001);var f0={objet:(n,e)=>{n.fillStyle="#e22384",n.font="700 64px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText("?",e/2,e/2+4)},tenue:(n,e)=>{n.fillStyle="#2a2233";for(let t of[-1,1])n.beginPath(),n.ellipse(e/2+t*20,e/2+2,17,12,0,0,6.283),n.fill();n.fillRect(e/2-6,e/2-4,12,5)},cameras:(n,e)=>{n.fillStyle="#4a4566",Yn(n,e/2-30,e/2-14,46,28,6),n.fill(),n.beginPath(),n.moveTo(e/2+14,e/2-6),n.lineTo(e/2+32,e/2-16),n.lineTo(e/2+32,e/2+16),n.lineTo(e/2+14,e/2+6),n.fill(),n.fillStyle="#ff2a55",n.beginPath(),n.arc(e/2-18,e/2-3,5,0,6.283),n.fill()},escorte:(n,e)=>{n.fillStyle="#e22384",n.beginPath(),n.moveTo(e/2,e/2-30),n.lineTo(e/2+26,e/2-20),n.lineTo(e/2+22,e/2+10),n.quadraticCurveTo(e/2+12,e/2+26,e/2,e/2+32),n.quadraticCurveTo(e/2-12,e/2+26,e/2-22,e/2+10),n.lineTo(e/2-26,e/2-20),n.closePath(),n.fill(),n.fillStyle="#fff",n.fillRect(e/2-4,e/2-16,8,30),n.fillRect(e/2-15,e/2-5,30,8)},code:(n,e)=>{n.fillStyle="#3fb6e8",Yn(n,e/2-30,e/2-22,60,44,8),n.fill(),n.fillStyle="#fff",n.font="700 22px monospace",n.textAlign="center",n.textBaseline="middle",n.fillText("* * *",e/2,e/2+2)},ok:(n,e)=>{n.strokeStyle="#55873a",n.lineWidth=12,n.lineCap="round",n.beginPath(),n.moveTo(e/2-22,e/2+2),n.lineTo(e/2-4,e/2+20),n.lineTo(e/2+26,e/2-18),n.stroke()}},d0=n=>st(128,(e,t)=>{e.fillStyle="#ffffff",e.strokeStyle="rgba(226,35,132,.9)",e.lineWidth=5,e.beginPath(),e.ellipse(t/2,t/2-8,54,44,0,0,6.283),e.fill(),e.stroke(),e.beginPath(),e.moveTo(t/2-22,t/2+30),e.lineTo(t/2-34,t-4),e.lineTo(t/2-6,t/2+33),e.fill(),e.save(),e.translate(0,-8),(f0[n]||f0.objet)(e,t),e.restore()}),fb=(n,e)=>st(256,(t,i,s)=>{t.fillStyle=e,Yn(t,6,6,i-12,s-12,22),t.fill(),t.fillStyle="#fff",t.font='700 36px "Libre Baskerville", Georgia, serif',t.textAlign="center",t.textBaseline="middle",t.fillText(n,i/2,s/2+2)},{H:64}),_0=1.62,db=(()=>{let n=new oa(new Uint8Array([110,190,255]),3,1,ya);return n.minFilter=n.magFilter=pn,n.needsUpdate=!0,n})(),as=n=>new Zl({color:n,gradientMap:db}),pb=(()=>{let n=[[0,.78],[.2,.8],[.22,.92],[.17,1.08],[.2,1.26],[.16,1.36],[.07,1.4],[0,1.41]].map(([e,t])=>new j(e,t));return new or(n,22)})();function mb(n,e,t){let i=(o,a,l,c,u=1,h=1,f=1)=>{let d=new ie(o,t);return d.position.set(a,l,c),d.scale.set(u,h,f),d.castShadow=!0,n.add(d),d},s=(o,a=20,l=14)=>new Ke(o,a,l),r=i(new Ke(.31,26,16,0,6.283,0,1.7),0,.03,-.02,1.06,1,1.02);if(r.rotation.x=-.4,e!=="pique"&&i(s(.14),.05,.19,.2,1.9,.5,.7).rotation.set(.5,0,-.25),e==="queue"){let o=i(new ni(.13,.75,12),0,-.2,-.36);o.rotation.x=2.75,i(new Ct(.06,.025,8,14),0,.12,-.32).rotation.x=1.2}if(e==="chignon"&&i(s(.14),0,.33,-.12),e==="carre")for(let o of[-1,1])i(s(.14),o*.25,-.1,-.02,.6,1.5,1.15);if(e==="court")for(let o of[-1,1])i(s(.06),o*.29,-.03,.04,.6,1.4,.8);if(e==="pique")for(let o=0;o<7;o++){let a=(o/6-.5)*2.2;i(new ni(.08,.26,10),Math.sin(a)*.21,.29+Math.cos(a)*.03,.04-Math.abs(a)*.04).rotation.set(.45,0,-a*.6)}if(e==="boucles")for(let o=0;o<11;o++){let a=o/11*6.283;i(s(.085,12,10),Math.cos(a)*.25,.18+Math.sin(o*1.7)*.04,Math.sin(a)*.21-.04)}}function gb(n){let e=new He,t=e.userData,i=as(n.couleur),s=as(n.peau),r=as(n.cheveux),o=as(n.blouse?"#3a3550":"#2c3150"),a=as(n.couleur),l=new gt({color:"#1d1726"}),c=new gt({color:"#ffffff"}),u=new ie(pb,n.blouse?as("#f7f8f4"):i);u.castShadow=!0,e.add(u);let h=new ie(new Ct(.205,.03,8,22),as(n.blouse?n.couleur:"#2a2233"));if(h.rotation.x=Math.PI/2,h.position.y=.9,e.add(h),n.blouse){let C=new ie(new Te(.1,.16,.3,14),i);C.position.set(0,1.22,.05),e.add(C)}let f=new ie(new Te(.06,.07,.14,10),s);f.position.y=1.44,e.add(f);for(let C of[-1,1]){let E=new He;E.position.set(.1*C,.8,0),e.add(E),t["leg"+C]=E;let x=new ie(new Hi(.075,.55,4,10),o);x.position.y=-.36,E.add(x);let L=new ie(new Ke(.09,14,10),a);L.scale.set(.85,.55,1.55),L.position.set(0,-.74,.05),L.castShadow=!0,E.add(L);let O=new He;O.position.set(.22*C,1.32,0),O.rotation.z=.18*C,e.add(O),t["arm"+C]=O;let F=new ie(new Hi(.055,.42,4,10),n.blouse?as("#f7f8f4"):i);F.position.y=-.25,O.add(F);let H=new ie(new Ke(.06,12,10),s);H.position.y=-.52,O.add(H)}let d=new He;d.position.y=_0,e.add(d);let g=new ie(new Ke(.28,30,22),s);g.scale.set(.95,1.08,.95),g.castShadow=!0,d.add(g);let y=new ie(new Ke(.16,16,12),s);y.scale.set(1,.8,.9),y.position.set(0,-.15,.07),d.add(y),mb(d,n.coiffure||"court",r);let m=[];for(let C of[-1,1]){let E=new He;E.position.set(.095*C,0,.245),E.rotation.y=.35*C,d.add(E),m.push(E);let x=new ie(new Ke(.055,16,12),c);x.scale.set(1,1.35,.35),E.add(x);let L=new ie(new Ke(.04,14,10),new gt({color:new pe(n.couleur).lerp(new pe("#1d1726"),.45)}));L.scale.set(1,1.4,.4),L.position.z=.012,E.add(L);let O=new ie(new Ke(.02,10,8),l);O.scale.set(1,1.4,.4),O.position.z=.022,E.add(O);let F=new ie(new Ke(.012,8,6),c);F.position.set(-.012,.025,.03),E.add(F);let H=new ie(new Ct(.055,.009,4,12,Math.PI),l);H.scale.set(1,1.3,1),H.position.set(0,.01,.018),E.add(H);let X=new ie(new Hi(.008,.06,3,6),as(new pe(n.cheveux).lerp(new pe("#1d1726"),.4)));X.rotation.z=Math.PI/2+.15*C,X.position.set(.1*C,.1,.25),X.rotation.y=.35*C,d.add(X)}let p=new ie(new Ct(.03,.008,6,12,Math.PI),new gt({color:"#9a2c52"}));p.position.set(0,-.13,.25),p.rotation.z=Math.PI,d.add(p);let b=new ie(new ln(.045,16,Math.PI,Math.PI),new gt({color:"#8a2440"}));b.position.set(0,-.11,.252),b.visible=!1,d.add(b);let _=null;if(n.lunettes||n.id==="kai"){_=new He,_.position.set(0,0,.27),d.add(_);let C=new Ve({color:"#1d1726",metalness:.9,roughness:.1});for(let E of[-1,1]){let x=new ie(new ln(.07,18),C);x.scale.set(1.2,.85,1),x.position.x=.095*E,x.rotation.y=.3*E,_.add(x)}_.add(new ie(new ve(.06,.015,.01),C)),_.visible=n.id!=="kai"}let v=new ie(new ln(.34,24),new gt({color:"#000000",transparent:!0,opacity:.16,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=.02,e.add(v);let D=new an(new en({map:d0(n.mission),transparent:!0,depthWrite:!1}));D.scale.setScalar(.9),D.position.y=2.65,e.add(D);let R=new an(new en({map:fb(n.nom,n.couleur),transparent:!0,depthWrite:!1}));R.scale.set(1,.25,1),R.position.y=2.12,e.add(R);let I=new He;return[...e.children].forEach(C=>I.add(C)),e.add(I),Object.assign(t,{rig:I,head:d,bubble:D,tag:R,eyes:m,mouthN:p,mouthH:b,shades:_,okTex:d0("ok"),blink:1+Fs()*3,hop:0}),e}function yb(n){let e=new He,t=new Ve({color:n.couleur,metalness:.4,roughness:.3,emissive:n.couleur,emissiveIntensity:.3});if(n.id==="puce"){e.add(new ie(new ve(.42,.06,.32),new Ve({color:"#1d2a40",metalness:.5,roughness:.3})));let s=new ie(new ve(.18,.04,.14),t);s.position.y=.05,e.add(s);for(let r=0;r<6;r++){let o=new ie(new ve(.03,.02,.06),new Ve({color:"#e8c35a",metalness:.9}));o.position.set(-.16+r*.065,0,.18),e.add(o)}e.rotation.x=.5}else{e.add(new ie(new ve(.5,.36,.2),t));let s=new ie(new Ct(.16,.03,8,20,Math.PI),new Ve({color:"#e8c35a",metalness:.8}));s.position.y=.18,e.add(s)}let i=new an(new en({map:De.glow,color:n.couleur,transparent:!0,opacity:.6,depthWrite:!1}));return i.scale.setScalar(1.4),e.add(i),e.position.set(n.x,n.y,n.z),e}var vb=(n,e,t)=>Zn.some(i=>!i.off&&i.y0<t+.9&&i.y1>t+.3&&mr(i,n,e,.35));function M0(){for(let n of Pt.contacts){let e=ci(n.x,n.z,.3,1.5).h,t=gb(n);t.position.set(n.x,e,n.z),W.scene.add(t);let i={...n,m:t,pos:t.position,home:new w(n.x,e,n.z),target:new w(n.x,e,n.z),dir:Fs()*6.28,t:Fs()*3,walk:0,mode:"flane",ok:Qe.resolus.includes(n.id)};ls.push(i),E0(i)}for(let n of Pt.objets_ville.filter(e=>e.x!==void 0)){if(Qe.trouves.includes(n.id))continue;let e=yb(n);W.scene.add(e),x0.push({o:n,g:e,t:Fs()*6})}l0(n=>ls.find(e=>e.id===n)?.pos.clone()||null)}function E0(n){let e=n.m.userData;n.ok&&(e.bubble.material.map=e.okTex,e.bubble.material.needsUpdate=!0,e.bubble.scale.setScalar(.6)),e.shades&&(e.shades.visible=n.id==="kai"?n.ok:!0,n.ok&&n.id!=="kai"&&(e.shades.position.set(0,.2,.22),e.shades.rotation.x=-.5))}var zf=n=>ls.find(e=>e.id===n);function b0(n){let e=null,t=2.4;for(let i of ls){let s=Math.hypot(i.pos.x-n.pos.x,i.pos.z-n.pos.z);s<t&&Math.abs(i.pos.y-n.pos.y)<1.6&&(e=i,t=s)}return e}var T0=(n,e)=>Math.hypot(n.pos.x-e.x,n.pos.z-e.z)<e.r&&n.pos.y<2,Bs=n=>Qe.sac.includes(n);function Ff(n){Bs(n)||(Qe.sac.push(n),vn(),rt("sac",Qe.sac))}function xb(n){Qe.sac=Qe.sac.filter(e=>e!==n),vn(),rt("sac",Qe.sac)}function S0(n){return W.coins<n.prix||Bs(n.id)?!1:(W.coins-=n.prix,Qe.pieces=W.coins,Ff(n.id),vn(),yt("coin"),rt("coins",W.coins),!0)}function Da(n){n.ok||(n.veut&&Bs(n.veut)&&xb(n.veut),n.ok=!0,Qe.resolus.push(n.id),vn(),E0(n),n.m.userData.hop=1,yt("power"),sn(n.pos.clone().setY(n.pos.y+1.6),n.couleur,36,5,3),rt("contact:ok",n))}function w0(n){Ff(n),Qe.etapes[n]=!0,vn()}function A0(n){n.mode="suit"}var p0=n=>Math.hypot(n.x-at.van.x,n.z-at.van.z)<at.van.r;function R0(n,e,t){let i=de.reduce;for(let s of ls){let r=null,o=1,a=new w(t.pos.x-s.pos.x,0,t.pos.z-s.pos.z),l=a.length();if(s.mode==="suit")l>2.2&&(r=a,o=Math.min(6,2+l));else if(s.mode==="retour")r=new w(s.home.x-s.pos.x,0,s.home.z-s.pos.z),o=2.5,r.length()<.5&&(s.mode="flane");else if(s.mode!=="van")if(l<3.2&&W.mode!=="warp")s.dir+=hr(s.dir,Math.atan2(a.x,a.z))*Math.min(1,n*5);else{if(s.t-=n,s.t<=0){s.t=2+Fs()*3;let y=Fs()*6.28,m=Fs()*2.5;s.target.set(s.home.x+Math.cos(y)*m,0,s.home.z+Math.sin(y)*m)}let g=new w(s.target.x-s.pos.x,0,s.target.z-s.pos.z);g.length()>.3&&(r=g)}let c=!1;if(r){s.dir+=hr(s.dir,Math.atan2(r.x,r.z))*Math.min(1,n*6);let g=s.pos.x+Math.sin(s.dir)*o*n,y=s.pos.z+Math.cos(s.dir)*o*n,m=ci(g,y,.3,s.pos.y+.8),p=s.mode==="suit"||s.mode==="retour";m.h>-.4&&(p?m.h-s.pos.y<1.2:Math.abs(m.h-s.pos.y)<.4)&&(p||!vb(g,y,s.pos.y))?(s.pos.x=g,s.pos.z=y,s.pos.y+=(m.h-s.pos.y)*Math.min(1,n*12),c=!0):p&&l>14?(s.pos.copy(t.pos).add(new w(-1.5,0,1)),s.pos.y=ci(s.pos.x,s.pos.z,.3,t.pos.y+1).h):s.t=0}s.m.rotation.y=s.dir;let u=s.m.userData;s.walk+=n*(c?8:0);let h=i?0:Math.sin(s.walk)*(c?.55:0);u["leg-1"].rotation.x=h,u.leg1.rotation.x=-h,u["arm-1"].rotation.x=-h*.8,u.arm1.rotation.x=h*.8,u.head.position.y=_0+(i?0:Math.abs(Math.sin(s.walk))*.02+Math.sin(e*2+s.home.x)*.008),u.head.rotation.x=i?0:Math.sin(e*1.3+s.home.z)*.04,u.blink-=n;let f=u.blink<.12;u.blink<0&&(u.blink=2+Fs()*3.5);for(let g of u.eyes)g.scale.y=f&&!i?.12:1;let d=s.ok||l<3.2;u.mouthH.visible=d,u.mouthN.visible=!d,u.hop>0&&(u.hop=Math.max(0,u.hop-n*1.4)),u.rig.position.y=u.hop>0&&!i?Math.abs(Math.sin(u.hop*Math.PI*3))*.4*u.hop:0,u.bubble.position.y=2.65+(i?0:Math.sin(e*2.4+s.home.z)*.06),!s.ok&&!i&&u.bubble.scale.setScalar(.9*(1+Math.max(0,Math.sin(e*3+s.home.x))*.06)),s.mission==="escorte"&&!s.ok&&s.mode==="suit"&&p0(t.pos)&&p0(s.pos)&&(s.mode="van",vc(2),yt("fanfare"),Da(s),rt("escorte",s))}for(let s of x0)s.g.visible&&(s.t+=n,s.g.rotation.y+=n*1.5,s.g.position.y=s.o.y+Math.sin(s.t*2)*.1,Math.hypot(s.g.position.x-t.pos.x,s.g.position.z-t.pos.z)<1.1&&Math.abs(s.g.position.y-(t.pos.y+.8))<1.4&&(s.g.visible=!1,Qe.trouves.push(s.o.id),Ff(s.o.id),yt("power"),sn(s.g.position,s.o.couleur,24,4,2),rt("objet:trouve",s.o)))}var _b=["ressort"],Co=n=>_b.includes(n);var Ua=new w;function ui(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ua.copy(e),Ua[i]=0,Ua.normalize();let c=.5*o/(o+a),u=1-Ua.angleTo(n)/l;return Math.sign(Ua[t])===1?u*c:a/(o+a)+c+c*(1-u)}var _r=class extends ve{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new w,l=new w,c=new w(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new w,y=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*r,u[m+1]=c.y*Math.sign(a.y)+l.y*r,u[m+2]=c.z*Math.sign(a.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=ui(g,l,"z","y",r,i),f[p+1]=1-ui(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-ui(g,l,"z","y",r,i),f[p+1]=1-ui(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-ui(g,l,"x","z",r,e),f[p+1]=ui(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-ui(g,l,"x","z",r,e),f[p+1]=1-ui(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-ui(g,l,"x","y",r,e),f[p+1]=1-ui(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=ui(g,l,"x","y",r,e),f[p+1]=1-ui(g,l,"y","x",r,t);break}}};var Os=w,Po={};function _n(n,e,{x:t=0,y:i=0,z:s=0,cast:r=!0,recv:o=!1}={}){let a=new ie(n,e);return a.position.set(t,i,s),a.castShadow=r,a.receiveShadow=o,a}function Mb(n){let e=Xt(n),t=256,i=new Float32Array(t*t);for(let s=0;s<i.length;s++)i[s]=e();return(s,r,o,a)=>{let l=Math.floor(s),c=Math.floor(r),u=s-l,h=r-c,f=D=>(D%o+o)%o,d=D=>(D%a+a)%a,g=(D,R)=>i[f(D)*t+d(R)],y=u*u*(3-2*u),m=h*h*(3-2*h),p=g(l,c),b=g(l+1,c),_=g(l,c+1),v=g(l+1,c+1);return p+(b-p)*y+(_-p)*m+(p-b-_+v)*y*m}}var Eb=Mb(77),bb=(n,e,t,i,s)=>{let r=0,o=.5,a=0;for(let l=0;l<s;l++)r+=o*Eb(n*t,e*i,t,i),a+=o,o*=.5,t*=2,i*=2;return r/a},C0=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Bf(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d"),s=i.createImageData(n,n),r=s.data;for(let a=0;a<n;a++)for(let l=0;l<n;l++){let c=e(l/n,a/n,l,a),u=(a*n+l)*4;r[u]=c[0]*255,r[u+1]=c[1]*255,r[u+2]=c[2]*255,r[u+3]=255}i.putImageData(s,0,0);let o=new rr(t);return o.wrapS=o.wrapT=An,o.colorSpace=Vn,o.anisotropy=po,o}var Of=n=>[n,n,n];function Tb(n,e,t=!0,i=n){let s=document.createElement("canvas");s.width=n,s.height=i;let r=s.getContext("2d");e(r,n,i);let o=new rr(s);return o.colorSpace=t?fn:Vn,o.anisotropy=po,o}function Ic(n,e=1,t=1){let i=Po[n].clone();return i.repeat.set(e,t),i.needsUpdate=!0,i}function P0(){let n=new He,e=Ic("fuzz",3,3),t=Ic("knit",14,2),i=Ic("knit",2,3),s=Ic("weave",2,2),r=(X,V={})=>mn(new yn(Object.assign({color:X,roughness:.85,sheen:1,sheenRoughness:.5,sheenColor:new pe("#ffffff"),bumpMap:e,bumpScale:.5},V))),o=r("#f7f3ea"),a=r("#ffb3c3",{bumpMap:null}),l=r("#22b5ff",{map:t,bumpMap:t,bumpScale:1.6,sheenColor:new pe("#bfe9ff")}),c=r("#22b5ff",{map:i,bumpMap:i,bumpScale:1.6,sheenColor:new pe("#bfe9ff")}),u=X=>mn(new Ve({color:X,map:s,bumpMap:s,bumpScale:1.2,roughness:.9}),.7),h=u("#4e9a3a"),f=u("#6cbf4f"),d=u("#5aa843"),g=new Ve({color:"#e8cf86",metalness:.9,roughness:.3}),y=new yn({color:"#17202c",roughness:.15,clearcoat:1,clearcoatRoughness:.05}),m=new gt({color:"#ffffff"}),p=mn(new yn({color:"#253041",roughness:.55,sheen:.4,sheenColor:new pe("#8fa6c8")}),.6),b=new Ve({color:"#d8cfbd",roughness:.8}),_=new Ve({map:Po.leaf1,side:St,roughness:.55}),v=new Ve({color:"#4fae3e",roughness:.6}),D=_n(new Hi(.42,.5,10,28),o,{y:.8}),R=new He;R.position.y=1.62,R.add(_n(new Ke(.47,40,30),o));for(let X of[-1,1]){let V=_n(new Ke(.065,20,14),y,{x:.16*X,y:.06,z:.42,cast:!1});V.scale.y=1.45,R.add(V),R.add(_n(new Ke(.019,10,8),m,{x:.16*X+.022,y:.11,z:.474,cast:!1}));let ne=_n(new Ke(.075,14,10),a,{x:.27*X,y:-.07,z:.37,cast:!1});ne.scale.z=.4,R.add(ne)}R.add(_n(new pa(new no(new Os(0,.42,0),new Os(-.03,.56,0),new Os(.02,.68,0)),8,.024,6),v));let I=new He;I.position.set(.02,.68,0),I.rotation.z=.5,R.add(I);{let ne=new On;ne.moveTo(0,0),ne.bezierCurveTo(.34*.3,.09*1.6,.34*.75,.09*1.2,.34,0),ne.bezierCurveTo(.34*.75,-.09*1.2,.34*.3,-.09*1.6,0,0);let q=new Rs(ne,14),he=q.attributes.position,Me=q.attributes.uv;for(let Se=0;Se<he.count;Se++){let je=he.getX(Se),xt=he.getY(Se);Me.setXY(Se,je/.34,xt/(.09*2.6)+.5),he.setXYZ(Se,je,(je/.34)**2*.06+Math.abs(xt)*.35,xt)}q.computeVertexNormals(),I.add(_n(q,_))}let C=_n(new Ct(.36,.115,18,48),l,{y:1.26});C.rotation.x=Math.PI/2;let E=new He;E.position.set(.14,1.24,-.34),E.add(_n(new _r(.2,.56,.07,2,.03),c,{y:-.26}));for(let X=0;X<4;X++)E.add(_n(new Te(.013,.01,.09,5),c,{x:-.07+X*.047,y:-.58,cast:!1}));let x=_n(new _r(.52,.56,.26,3,.08),h,{y:.98,z:-.42});x.add(_n(new _r(.55,.22,.29,3,.07),f,{y:.2,cast:!1})),x.add(_n(new _r(.32,.2,.08,2,.035),f,{y:-.1,z:-.15,cast:!1})),x.add(_n(new ve(.09,.065,.02),g,{y:.12,z:-.152,cast:!1}));for(let X of[-1,1]){let V=new la([new Os(.17*X,.95,-.47),new Os(.21*X,1.17,-.38),new Os(.27*X,1.31,0),new Os(.31*X,1.12,.29),new Os(.335*X,.86,.265)]),ne=_n(new pa(V,24,.028,6),d,{cast:!1});ne.scale.set(1,1,1),n.add(ne)}let L=_n(new Ke(.16,18,12),p,{x:-.19,y:.12,z:.04});L.scale.set(1,.7,1.35);let O=_n(new Ke(.165,16,8),b,{y:-.07,cast:!1});O.scale.set(1.02,.35,1.02),L.add(O);let F=L.clone();F.position.x=.19;let H=new He;return H.add(D,R,C,E,x,L,F),n.children.slice().forEach(X=>{n.remove(X),H.add(X)}),n.add(H),{g:n,model:H,body:D,headG:R,tail:E,fl:L,fr:F,sprout:I}}function I0(){Po.fuzz=Bf(256,(n,e,t,i)=>Of(Ti(.8+.12*bb(n,e,32,32,3)+(C0(t,i)-.5)*.16,0,1))),Po.knit=Bf(256,(n,e)=>{let t=n*8,i=e*16,s=t-Math.floor(t)-.5,r=i-Math.floor(i),o=s<0?-1:1,a=s-o*.24,l=r-.5,c=Math.cos(o*.55),u=Math.sin(o*.55),h=(a*c-l*u)/.2,f=(a*u+l*c)/.62;return Of(Ti(.35+.65*Math.sqrt(Math.max(0,1-h*h-f*f)),0,1))}),Po.weave=Bf(256,(n,e,t,i)=>{let s=n*40,r=e*40,o=Math.floor(s),a=Math.floor(r),l=s-o,c=r-a,u=o+a&1?Math.sin(c*Math.PI)*(.75+.25*Math.sin(l*Math.PI)):Math.sin(l*Math.PI)*(.75+.25*Math.sin(c*Math.PI));return Of(Ti(.62+.3*u+(C0(t,i)-.5)*.08,0,1))}),Po.leaf1=Tb(256,(n,e)=>{let t=n.createLinearGradient(0,0,e,0);t.addColorStop(0,"#3f9a32"),t.addColorStop(1,"#93df5c"),n.fillStyle=t,n.fillRect(0,0,e,e),n.strokeStyle="rgba(225,255,195,.6)",n.lineWidth=7,n.beginPath(),n.moveTo(0,e/2),n.lineTo(e,e/2),n.stroke(),n.lineWidth=3;for(let i=1;i<7;i++){let s=i/7*e*.92;for(let r of[-1,1])n.beginPath(),n.moveTo(s,e/2),n.quadraticCurveTo(s+e*.08,e/2+r*e*.18,s+e*.17,e/2+r*e*.42),n.stroke()}})}var et={yaw:0,pitch:.34,dist:8.5,target:new w,idle:0,shake:0},u2=new w,Hf=new w,Lc=0;It("shake",n=>{de.reduce||(et.shake=Math.max(et.shake,n))});function Hs(n){et.yaw=n.facing+Math.PI,et.target.copy(n.pos).y+=1.5,kf(0,n,!0)}function kf(n,e,t=!1){let i=We.lookX||We.lookY;et.yaw-=We.lookX*.0055,et.pitch=Ti(et.pitch+We.lookY*.0042*(de.invert?-1:1),-.2,1.25),et.dist=Ti(et.dist+We.zoom*.9,3.5,15),et.idle=i?0:et.idle+n;let s=Math.hypot(e.vel.x,e.vel.z);et.idle>1.6&&s>3&&We.z>.3&&(et.yaw+=hr(et.yaw,e.facing+Math.PI)*(1-Math.exp(-.8*n)));let r=e.pos.x,o=e.pos.y+1.5,a=e.pos.z;t?et.target.set(r,o,a):(et.target.x=ur(et.target.x,r,14,n),et.target.z=ur(et.target.z,a,14,n),et.target.y=ur(et.target.y,o,e.onGround?10:4,n),Math.abs(et.target.y-o)>3&&(et.target.y=o-Math.sign(o-et.target.y)*3)),Lc=ur(Lc,zm(e.pos.x,e.pos.y,e.pos.z)?1:0,4,t?1e3:n);let l=et.pitch-Lc*Math.max(0,et.pitch-.22),c=et.dist-Lc*Math.max(0,et.dist-5),u=Math.cos(l);Hf.set(Math.sin(et.yaw)*u,Math.sin(l),Math.cos(et.yaw)*u);let h=Im(et.target,Hf,c),f=W.camera;f.position.copy(et.target).addScaledVector(Hf,Math.max(.6,h-.35));let d=nn(f.position.x,f.position.z);d>-100&&f.position.y<d+.6&&(f.position.y=d+.6),et.shake>0&&(et.shake=Math.max(0,et.shake-n*3),f.position.x+=(Math.random()-.5)*et.shake*.5,f.position.y+=(Math.random()-.5)*et.shake*.5),f.lookAt(et.target)}var Dc=.32,us=1.7,Sb=5.2,Xf=8.6,wb=42,Ab=18,Rb=10.2,Cb=9.2,Gf=28,Vf=.55,Pb=4.4,Ib=6,Wf=1.15,Lb=1.1,Db=9.5,L0=20,Ub=.28,N0=.22,Nb=32,S={pos:new w,vel:new w,vy:0,facing:Math.PI,onGround:!1,coyote:0,buffer:0,jumps:0,cut:!0,dashT:0,dashCd:0,dashUsed:!1,dashDir:new w,pound:0,poundT:0,lock:0,glide:0,spin:0,squash:0,walk:0,safe:new w,safeT:0,hint:{},swim:!1,wade:0,diveT:0,strokeT:0,hurtT:0},hi=null;function z0(n,e,t){return I0(),hi=P0(),hi.g.scale.setScalar(.9),W.scene.add(hi.g),hi.sproutBase={pos:hi.sprout.position.clone(),rz:hi.sprout.rotation.z},ks(n,ci(n,e,Dc,50).h,e,t),hi}var F0=()=>hi.g;function ks(n,e,t,i=S.facing){S.pos.set(n,e,t),S.vel.set(0,0,0),S.vy=0,S.facing=i,S.onGround=!0,S.pound=0,S.dashT=0,S.glide=0,S.safe.copy(S.pos)}var D0=new w,U0=new w,cs=new w;function B0(n){U0.set(-Math.sin(et.yaw),0,-Math.cos(et.yaw)),D0.set(Math.cos(et.yaw),0,-Math.sin(et.yaw)),cs.set(0,0,0).addScaledVector(D0,We.x).addScaledVector(U0,We.z);let e=Math.min(1,cs.length());e>.01&&cs.normalize(),S.lock>0&&(S.lock-=n,cs.set(0,0,0)),S.hurtT>0&&(S.hurtT-=n);let t=Rc(S.pos.x,S.pos.z),i=t===null?-1:t-S.pos.y;t!==null&&Math.hypot(S.pos.x-Pa.x,S.pos.z-Pa.z)<Pa.r&&i>-.2&&S.vy<12&&(S.vy=Pa.v,S.swim=!1,S.onGround=!1,S.jumps=1,S.cut=!1,S.pound=0,S.diveT=0,yt("geyser"),sn(S.pos.clone().setY(t),"#dffcff",30,6,4),rt("shake",.3));let s=S.swim;S.swim=i>Wf-.1&&S.vy<6,S.wade=t!==null&&i>.25?Math.min(1,i/Wf):0,S.swim&&!s&&(S.vy<-6&&(yt("splash"),sn(S.pos.clone().setY(t),"#dffcff",22,4,3),Df(S.pos.clone().setY(t),"#dffcff")),S.vy*=.25,S.pound=0,S.glide=0,S.dashT=0,S.jumps=0),We.jump&&(S.buffer=S.swim?0:.13),S.swim&&(We.jump&&(S.vy=7.4,S.strokeT=.35,S.diveT=0,yt("swim"),zs(S.pos.clone().setY(t),4,"#dffcff")),We.pound&&(S.diveT=.7,yt("swim"))),S.buffer-=n,S.coyote-=n,S.dashCd-=n,S.buffer>0&&S.pound===0&&!S.swim&&(S.onGround||S.coyote>0?(S.vy=Rb,S.onGround=!1,S.coyote=0,S.jumps=1,S.cut=!0,S.buffer=0,yt("jump"),zs(S.pos,5),S.squash=-.6):Co("ressort")&&S.jumps<2?(S.vy=Cb,S.jumps=2,S.cut=!1,S.buffer=0,S.spin=1,S.glide=0,yt("jump2"),sn(S.pos.clone().setY(S.pos.y+.3),"#7df09a",14,3,-1)):!S.onGround&&S.jumps>=1&&!Co("ressort")&&!S.hint.ressort&&(S.hint.ressort=!0,rt("hint","ressort"))),!We.jumpHeld&&S.cut&&S.vy>4&&(S.vy=4,S.cut=!1),We.dash&&Co("turbo")&&S.dashT<=0&&S.dashCd<=0&&!S.dashUsed&&S.pound===0&&(S.dashT=Ub,S.dashCd=.45,S.dashUsed=!S.onGround,S.glide=0,S.dashDir.copy(e>.1?cs:new w(Math.sin(S.facing),0,Math.cos(S.facing))),S.facing=Math.atan2(S.dashDir.x,S.dashDir.z),S.onGround||(S.vy=Math.max(S.vy,1.5)),yt("dash"),zs(S.pos,6)),We.pound&&!S.swim&&Co("pilonnage")&&!S.onGround&&S.pound===0&&(S.pound=1,S.poundT=N0,S.vel.set(0,0,0),S.vy=0,S.dashT=0,S.glide=0,yt("pound"));let r=!S.swim&&Co("plume")&&!S.onGround&&S.vy<0&&We.jumpHeld&&S.pound===0&&S.dashT<=0;if(r&&S.glide===0&&yt("glide"),S.glide=r?Math.min(1,S.glide+n*5):Math.max(0,S.glide-n*6),S.dashT>0)S.dashT-=n,S.vel.copy(S.dashDir).multiplyScalar(L0),S.dashT<=0&&S.vel.multiplyScalar(Xf*1.05/L0);else if(S.pound)S.vel.set(0,0,0);else{let c=(S.swim?We.run?Ib:Pb:r?Db:(We.run?Xf:Sb)*(1-S.wade*.35))*e,u=cs.x*c,h=cs.z*c,f=(S.onGround?wb:Ab)*n,d=u-S.vel.x,g=h-S.vel.z,y=Math.hypot(d,g);y<=f?(S.vel.x=u,S.vel.z=h):(S.vel.x+=d/y*f,S.vel.z+=g/y*f)}e>.1&&S.pound===0&&S.dashT<=0&&(S.facing+=hr(S.facing,Math.atan2(cs.x,cs.z))*(1-Math.exp(-(S.onGround?16:7)*n))),S.swim?(S.strokeT-=n,S.diveT>0?(S.diveT-=n,S.vy=-4.5):S.strokeT<=0?S.vy+=((t-Wf-S.pos.y)*10-S.vy*3)*n:S.vy-=Gf*.5*n):S.pound===1?(S.vy=0,S.poundT-=n,S.poundT<=0&&(S.pound=2,S.vy=-Nb)):S.dashT>0&&!S.onGround?S.vy=Math.max(S.vy-Gf*.15*n,0):(S.vy-=Gf*n,r&&(S.vy=Math.max(S.vy,-Lb)),S.vy=Math.max(S.vy,-40));let o=Math.ceil(n/.01),a=n/o;for(let c=0;c<o;c++)zb(a);S.pos.y<-40&&(rt("respawn"),ks(S.safe.x,S.safe.y+.05,S.safe.z),rt("hint","chute"));let l=Math.hypot(S.pos.x,S.pos.z);l>Ac&&(S.pos.x*=Ac/l,S.pos.z*=Ac/l,S.hint.courant||(S.hint.courant=!0,rt("hint","courant"))),S.safeT-=n,S.onGround&&!S.ground&&S.safeT<=0&&!S.wade&&(Eo(S.pos.x,S.pos.z,.82)||Sm(S.pos.x,S.pos.z,.75))&&(S.safe.copy(S.pos),S.safeT=.4),Bb(n)}function zb(n){S.pos.x+=S.vel.x*n,S.pos.z+=S.vel.z*n,Rm(S.pos,Dc,S.pos.y,S.pos.y+us,S.onGround?S.pos.y+Vf:S.pos.y+.06);let e=S.pos.y+S.vy*n;if(S.vy>0){let i=Cm(S.pos.x,S.pos.z,Dc*.7,S.pos.y+us,e+us);i&&(e=i.y0-us-.001,S.vy=-1.5,S.cut=!1,yt("bonk"))}let t=ci(S.pos.x,S.pos.z,Dc*.75,S.pos.y+(S.onGround?Vf:.06));S.vy<=0&&e<=t.h?Fb(t):S.onGround&&S.vy<=0&&S.pos.y-t.h<Vf?(S.pos.y=t.h,S.ground=t.ref):(S.onGround&&(S.onGround=!1,S.coyote=.1,S.jumps=Math.max(S.jumps,1)),S.pos.y=e)}function Fb(n){let e=S.pound===2,t=n.ref,i=-S.vy;if(S.pos.y=n.h,t?.bounce){S.vy=e?t.bounce*1.24:t.bounce,S.onGround=!1,S.jumps=1,S.pound=0,S.dashUsed=!1,S.cut=!1,yt("bounce"),sn(S.pos,"#ffffff",10,3,1),S.squash=.8;return}e?(S.pound=0,S.lock=.22,Df(S.pos),zs(S.pos,14),yt("impact"),rt("shake",.7)):i>9&&(zs(S.pos,6),S.squash=Math.min(1,i/22)),S.vy=0,S.onGround=!0,S.ground=t,S.jumps=0,S.dashUsed=!1,S.glide=0}function Bb(n){let{g:e,model:t,fl:i,fr:s,tail:r,sprout:o,headG:a}=hi,l=de.reduce;e.position.copy(S.pos),e.rotation.y=S.facing;let c=Math.hypot(S.vel.x,S.vel.z),u=S.onGround?Math.min(1,c/Xf):0;S.walk+=n*(4+c*1.5);let h=Math.sin(S.walk)*u;i.position.z=.04+h*.22,s.position.z=.04-h*.22,i.position.y=.12+Math.max(0,h)*.1,s.position.y=.12+Math.max(0,-h)*.1,t.position.y=Math.abs(Math.sin(S.walk))*.07*u,S.squash=ur(S.squash,0,10,n);let f=l?0:S.squash;t.scale.set(1+f*.16,1-f*.24,1+f*.16),S.spin=Math.max(0,S.spin-n*2.4),t.rotation.y=l?0:(1-S.spin)*Math.PI*2*(S.spin>0?1:0),t.rotation.x=S.swim?.25+Math.min(.9,c*.15)+Math.sin(S.walk*1.5)*.05:S.pound===1?(1-S.poundT/N0)*Math.PI*2:S.dashT>0?.55:S.glide*.2+(S.onGround?c*.012:0),r.rotation.x=-Math.min(1.1,c*.09+(S.onGround?0:.4))-Math.sin(S.walk*.5)*.08;let d=S.glide,g=co(1,4.2,d);o.scale.setScalar(g),o.rotation.z=co(hi.sproutBase.rz,0,d),o.rotation.y+=n*d*3,o.position.set(co(hi.sproutBase.pos.x,0,d),co(hi.sproutBase.pos.y,.85,d),0),a.rotation.x=S.glide*-.15,e.visible=l||!(S.hurtT>.4&&Math.floor(S.hurtT*16)%2)}var k0;(k0=Qe).cameras||(k0.cameras=[]);var Na=at.lasers,Lo=Na.x0,Do=Na.x1,hs="#ff2a55",Ob=[{kind:"fixe",z:-29.5,y:.45},{kind:"fixe",z:-31.8,y:3.6},{kind:"fixe",z:-31.8,y:.35},{kind:"vertical",z:-34,speed:.55},{kind:"clignotant",z:-36.2,y:1,period:2.4},{kind:"monte",z:-38.4,speed:.6}],G0=[],Hb=()=>new gt({color:hs,transparent:!0,opacity:.9,depthWrite:!1});function O0(n,e){let t=new He,i=new ie(new Te(.035,.035,n,8),Hb()),s=new ie(new Te(.11,.11,n,10),new gt({color:hs,transparent:!0,opacity:.25,depthWrite:!1}));return e&&(i.rotation.z=s.rotation.z=Math.PI/2),t.add(i,s),t.userData={core:i,halo:s},t}function Uc(n,e,t){let i=new ie(new ve(.22,.22,.22),new Ve({color:"#2c3150",metalness:.6,roughness:.3,emissive:hs,emissiveIntensity:.3}));return i.position.set(n,e,t),W.scene.add(i),i}function kb(){let n=Do-Lo,e=(Lo+Do)/2;for(let t of Ob){let i={...t,on:!0,t:Math.random()*3};t.kind==="vertical"?(i.g=O0(4.4,!1),i.g.position.set(e,2.2,t.z),i.x=e,i.rails=[Uc(e,4.5,t.z),Uc(e,.1,t.z)]):(i.g=O0(n,!0),i.g.position.set(e,t.y??1,t.z),i.y=t.y??1,i.rails=[Uc(Lo+.1,i.y,t.z),Uc(Do-.1,i.y,t.z)]),W.scene.add(i.g),G0.push(i)}}var Gb=[{id:"cam-1",x:13.2,z:-16.2,base:2.36,sweep:.55,speed:.55},{id:"cam-2",x:28.2,z:-16.4,base:-2.36,sweep:.6,speed:.48},{id:"cam-3",x:21,z:-26.6,base:0,sweep:.85,speed:.4}],V0=10,W0=.36,Nc=3.4,Uo=[];function Vb(){for(let n of Gb){let e=new He;e.position.set(n.x,0,n.z),W.scene.add(e);let t=new ie(new Te(.08,.1,Nc,10),new Ve({color:"#4a4566",metalness:.5,roughness:.4}));t.position.y=Nc/2,t.castShadow=!0,e.add(t),jt(n.x,n.z,.18,0,Nc);let i=new He;i.position.y=Nc,e.add(i);let s=new ie(new ve(.34,.3,.62),new Ve({color:"#f4f1ea",roughness:.4}));s.position.z=.2,s.castShadow=!0,i.add(s);let r=new ie(new Te(.11,.13,.12,16),new Ve({color:"#1d1a2b",metalness:.6,roughness:.2}));r.rotation.x=Math.PI/2,r.position.z=.55,i.add(r);let o=new ie(new Ke(.05,10,8),new Ve({color:hs,emissive:hs,emissiveIntensity:1.2}));o.position.set(.12,.17,.35),i.add(o);let a=V0,l=Math.tan(W0)*a,c=new ie(new ni(l,a,24,1,!0),new gt({color:hs,transparent:!0,opacity:.1,depthWrite:!1,side:St}));c.rotation.x=-Math.PI/2,c.position.z=.55+a/2,i.add(c);let u=new On;u.moveTo(0,0),u.lineTo(-l,a),u.absarc(0,a,l,Math.PI,0,!0),u.lineTo(0,0);let h=new ie(new Rs(u,16),new gt({color:hs,transparent:!0,opacity:.22,depthWrite:!1}));h.rotation.x=Math.PI/2,h.position.y=.05,e.add(h),i.rotation.order="YXZ",i.rotation.x=.28;let f={...n,g:e,head:i,led:o,cone:c,floor:h,off:Qe.cameras.includes(n.id),a:n.base,t:Math.random()*6};Uo.push(f),X0(f,f.off,!0)}}function X0(n,e,t){n.off=e,n.cone.visible=n.floor.visible=!e;let i=e?"#4ade80":hs;n.led.material.color.set(i),n.led.material.emissive.set(i),e&&!t&&(Qe.cameras.includes(n.id)||Qe.cameras.push(n.id),vn(),yt("power"),sn(n.head.getWorldPosition(new w),"#4ade80",20,3,2),rt("camera:off",$f()))}var $f=()=>Uo.filter(n=>n.off).length;function q0(n){for(let e of Uo)if(!e.off&&Math.hypot(n.pos.x-e.x,n.pos.z-e.z)<1.7&&n.pos.y<1.5)return e;return null}function $0(n){X0(n,!0)}var qf=0,Io=0;function H0(n,e){qf=1.2,yt("hurt");let t=n==="lasers"?Na.entree:at.labo.entree;sn(S.pos.clone().setY(S.pos.y+1),hs,30,5,3),ks(t.x,.02,t.z,n==="lasers"?Math.PI:-1.9),Hs(S),rt("alarme",e)}function Y0(){kb(),Vb()}function Z0(n,e){let t=de.reduce;for(let s of G0){s.t+=n,s.kind==="vertical"&&(s.x=(Lo+Do)/2+Math.sin(s.t*s.speed*2)*((Do-Lo)/2-.3),s.g.position.x=s.x,s.rails.forEach(a=>a.position.x=s.x)),s.kind==="monte"&&(s.y=1.45+Math.sin(s.t*s.speed*2)*1.15,s.g.position.y=s.y,s.rails.forEach(a=>a.position.y=s.y)),s.kind==="clignotant"&&(s.on=s.t%s.period<s.period*.55,s.g.visible=s.on);let r=t?.25:.2+Math.sin(e*20+s.z)*.06;if(s.g.userData.halo.material.opacity=r,!s.on||W.mode!=="play"||S.pos.x<Lo||S.pos.x>Do||S.pos.z<Na.z0-.5||S.pos.z>Na.z1+.5)continue;let o=!1;if(s.kind==="vertical"?o=Math.hypot(S.pos.x-s.x,S.pos.z-s.z)<.3:o=Math.abs(S.pos.z-s.z)<.28&&s.y>S.pos.y+.05&&s.y<S.pos.y+us-.05,o){H0("lasers","Alarme ! Un laser t\u2019a touch\xE9 : retour \xE0 l\u2019entr\xE9e du couloir.");break}}let i=!1;for(let s of Uo){if(s.off||(s.t+=n,s.a=s.base+Math.sin(s.t*s.speed)*s.sweep,s.head.rotation.y=s.a,s.floor.rotation.set(Math.PI/2,0,-s.a),s.led.material.emissiveIntensity=.8+Math.sin(e*8)*.4,W.mode!=="play"))continue;let r=S.pos.x-s.x,o=S.pos.z-s.z,a=Math.hypot(r,o);if(a>V0||a<.8)continue;let l=Math.atan2(r,o)-s.a;l=Math.atan2(Math.sin(l),Math.cos(l)),Math.abs(l)<W0&&!Xb(s,S)&&(i=!0)}Io=i?Io+n:Math.max(0,Io-n*2),rt("vu",Math.min(1,Io/.55)),Io>.55&&(Io=0,H0("labo","Rep\xE9r\xE9 par une cam\xE9ra ! Retour \xE0 l\u2019entr\xE9e de la cour.")),qf>0&&(qf-=n)}var Wb=[[17,-21,1.3],[21.5,-18.5,1.1],[24,-22.5,1.4],[18.5,-24.5,1]];function Xb(n,e){for(let[t,i,s]of Wb){let r=e.pos.x-n.x,o=e.pos.z-n.z,a=Math.hypot(r,o),l=r/a,c=o/a,u=t-n.x,h=i-n.z,f=u*l+h*c;if(f<0||f>a-.3)continue;if(Math.abs(u*c-h*l)<s/2+.15&&e.pos.y+1.2<s+.6)return!0}return!1}var fs=[{id:"arrivee",nom:"L\u2019arche du boulevard",x:2.4,z:35.6,face:Math.PI,couleur:"#f7e528",ax:0,az:37},{id:"rondpoint",nom:"Le rond-point",x:6.4,z:7.4,face:Math.PI,couleur:"#fe98c1"},{id:"agence",nom:"Devant l\u2019Agence",x:9.6,z:-25.5,face:Math.PI,couleur:"#e22384"},{id:"toit",nom:"Sur le toit de l\u2019Agence",x:-6.4,z:-31.6,face:Math.PI,couleur:"#c96bff",ax:-4.5,az:-32.5},{id:"port",nom:"Le port",x:3.4,z:39.4,face:0,couleur:"#55873a",ax:0,az:40.5}],K0;(K0=Qe).balises||(K0.balises=[]);var ki=n=>Qe.balises.includes(n.id),J0=n=>st(128,(e,t)=>{e.clearRect(0,0,t,t),e.beginPath(),e.moveTo(0,8),e.lineTo(t-4,t/2),e.lineTo(0,t-8),e.closePath(),e.fillStyle=n,e.fill(),e.lineWidth=6,e.strokeStyle="rgba(42,34,51,0.85)",e.stroke(),_c(e,t*.3,t/2,22,10),e.fillStyle="#ffffff",e.fill()}),j0=null;function Q0(){j0=J0("#b8b2bf");for(let n of fs){let e=ci(n.x,n.z,.2,50).h,t=new He;t.position.set(n.x,e,n.z),t.rotation.y=n.face,W.scene.add(t);let i=new ie(new Te(.32,.4,.25,16),_e.stone);i.position.y=.12,i.castShadow=i.receiveShadow=!0,t.add(i);let s=new ie(new Te(.05,.06,2.6,10),new Ve({color:"#f4f1ea",roughness:.3,metalness:.2}));s.position.y=1.4,s.castShadow=!0,t.add(s);let r=new ie(new Ke(.11,14,10),new Ve({color:n.couleur,emissive:n.couleur,emissiveIntensity:.4}));r.position.y=2.75,t.add(r);let o=J0(n.couleur),a=new ie(new Wt(.95,.65,8,1),new Ve({map:j0,transparent:!0,alphaTest:.4,side:St,roughness:.8}));a.geometry.translate(.475,0,0),a.castShadow=!0,t.add(a);let l=new an(new en({map:De.glow,color:n.couleur,transparent:!0,opacity:0,depthWrite:!1}));l.position.y=2.75,l.scale.setScalar(1.6),t.add(l),jt(n.x,n.z,.36,e,e+.25),Object.assign(n,{y:e,g:t,flag:a,glow:l,onTex:o,h:ki(n)?2.35:.75,t:Math.random()*6,base:a.geometry.attributes.position.array.slice()}),ki(n)&&(a.material.map=o,l.material.opacity=.5),a.position.y=n.h}}function qb(n){Qe.balises.push(n.id),vn(),n.flag.material.map=n.onTex,n.flag.material.needsUpdate=!0,sn(n.g.position.clone().setY(n.y+2.4),n.couleur,30,4,3),zs(n.g.position,8),yt("flag"),rt("flag:on",n)}function eg(n,e,t){for(let i of fs){i.t+=n;let s=ki(i)?2.35:.75;if(i.h+=(s-i.h)*Math.min(1,n*3),i.flag.position.y=i.h,de.reduce||(i.g.rotation.y=i.face+Math.sin(i.t*.7)*.35),i.glow.material.opacity+=((ki(i)?.45+Math.sin(i.t*3)*.12:0)-i.glow.material.opacity)*Math.min(1,n*4),!de.reduce){let a=i.flag.geometry.attributes.position,l=a.array;for(let c=0;c<a.count;c++){let u=i.base[c*3];l[c*3+2]=Math.sin(u*5-i.t*6)*.08*u}a.needsUpdate=!0}if(W.mode!=="play"||ki(i))continue;let r=t.pos.x-i.x,o=t.pos.z-i.z;r*r+o*o<1&&t.pos.y>i.y-.5&&t.pos.y<i.y+2.8&&qb(i)}}function tg(n){let e=n.ax??n.x-Math.cos(n.face)*1.4,t=n.az??n.z+Math.sin(n.face)*1.4;return{x:e,y:ci(e,t,.32,n.y+1).h,z:t,face:n.face}}var ng=["#ffd23a","#ff6a9a","#5ad0ff","#7df09a","#c49bff","#ff9a3c","#ffffff"],zc=[],Fc=0,Bc=0,$b=0,za=null;function ig(n=10){Fc=n,Bc=.3,yt("fanfare"),vc(3),de.amb!=="nuit"&&za===null&&(za=de.amb,de.amb="nuit",xo())}function Yb(){za!==null&&(de.amb==="nuit"&&(de.amb=za,xo()),za=null)}function sg(n,e){if(Fc>0&&(Fc-=n,Bc-=n,Fc<=0&&setTimeout(Yb,2500),Bc<=0)){Bc=de.reduce?1.1:.42;let t=Math.atan2(-Math.cos(et.yaw),-Math.sin(et.yaw))+(Math.random()-.5)*2.2,i=10+Math.random()*8,s=new w(e.pos.x+Math.cos(t)*i,e.pos.y+.5,e.pos.z+Math.sin(t)*i);zc.push({p:s,v:new w((Math.random()-.5)*2,13+Math.random()*4,(Math.random()-.5)*2),t:.8+Math.random()*.35,c:ng[$b++%ng.length]})}for(let t=zc.length-1;t>=0;t--){let i=zc[t];i.t-=n,i.v.y-=9*n,i.p.addScaledVector(i.v,n),Qm(i.p,i.c),i.t<=0&&(Lf(i.p,i.c),de.reduce||Lf(i.p,"#ffffff",16,4),yt("firework"),zc.splice(t,1))}}var Mn=[],Zf=new He,Yf=[];function Rn(n,e,t,i,s,r){let o=new ie(n,e);return o.position.set(t,i,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}function Zb(n){let e=new He,t=nn(n.x,n.z);e.position.set(n.x,t,n.z),e.rotation.y=n.face||0;for(let o of[-.55,.55])Rn(new Te(.07,.08,1.5,8),_e.wood,o,.75,0,e);let i=st(256,(o,a,l)=>{o.fillStyle="#ffffff",o.fillRect(0,0,a,l),o.fillStyle="#e22384",o.fillRect(0,0,a,14),o.fillRect(0,l-14,a,14),o.font='700 120px "Libre Baskerville", Georgia, serif',o.textAlign="center",o.textBaseline="middle",o.lineWidth=10,o.strokeStyle="#7a1048",o.strokeText("?",a/2,l/2+6),o.fillStyle="#fe98c1",o.fillText("?",a/2,l/2+6)},{H:160}),s=[_e.wood,_e.wood,_e.wood,_e.wood,new Ve({map:i,roughness:.8}),_e.wood];Rn(new ve(1.5,.95,.12),s,0,1.45,0,e);let r=Dn(n.x-.8,t,n.z-.3,n.x+.8,t+1.95,n.z+.3,{kind:"point"});return{g:e,at:new w(n.x,t+1,n.z),top:t+2.6,cols:[r]}}function Jb(n){let e=new He,t=nn(n.x,n.z);e.position.set(n.x,t+.56,n.z),e.rotation.y=n.face||0;let i=new Ve({color:"#fe98c1",roughness:.3,metalness:.3}),s=new Ve({color:"#e8c35a",metalness:.8,roughness:.25});return Rn(new Te(.2,.2,.06,28),i,0,.03,0,e),Rn(new Te(.2,.2,.05,28),i,0,.09,0,e),Rn(new Ct(.2,.012,6,28),s,0,.06,0,e).rotation.x=Math.PI/2,Rn(new ln(.08,18),s,0,.12,0,e).rotation.x=-Math.PI/2,{g:e,at:new w(n.x,t+.6,n.z),top:t+1.7,cols:[]}}function jb(n){let e=new He,t=nn(n.x,n.z);e.position.set(n.x,t,n.z),e.rotation.y=n.face||0;let i=new Ve({color:"#3a3550",roughness:.4,metalness:.4}),s=new Ve({color:"#e22384",roughness:.4});Rn(new ve(.9,1.1,.6),i,0,.55,0,e),Rn(new ve(.94,.08,.64),s,0,1.1,0,e);let r=st(256,(l,c,u)=>{l.fillStyle="#0c1424",l.fillRect(0,0,c,u),l.fillStyle="#3fb6e8",l.font="700 22px monospace",["> AGENCE OS","> diagnostic ?","> programme : G...","> [ E ] lancer"].forEach((h,f)=>l.fillText(h,14,40+f*34)),l.strokeStyle="#e22384",l.lineWidth=6,l.strokeRect(3,3,c-6,u-6)},{H:180}),o=Rn(new ve(.9,.62,.08),[i,i,i,i,new Ve({map:r,emissive:"#ffffff",emissiveMap:r,emissiveIntensity:.6}),i],0,1.55,-.05,e);o.rotation.x=-.25;let a=Dn(n.x-.55,t,n.z-.45,n.x+.55,t+1.9,n.z+.45,{kind:"point"});return{g:e,at:new w(n.x,t+1.2,n.z),top:t+2.7,cols:[a]}}function Kb(n){let e=new He,t=nn(n.x,n.z);e.position.set(n.x,t,n.z),e.rotation.y=n.face||0;for(let r of[-1.1,1.1])Rn(new Te(.09,.1,2.6,8),_e.wood,r,1.3,0,e);let i=st(512,(r,o,a)=>{r.fillStyle="#fffaf0",r.fillRect(0,0,o,a),r.fillStyle="#ffb36b",Yn(r,16,16,o/2-32,a-32,18),r.fill(),r.fillStyle="#f7e528",r.beginPath(),r.arc(o/4+40,70,26,0,6.283),r.fill(),r.fillStyle="#55873a";for(let l of[70,150]){r.fillRect(l,120,8,90);for(let c=0;c<5;c++)r.beginPath(),r.ellipse(l+4+Math.cos(c*1.26)*22,120+Math.sin(c*1.26)*10,24,8,c*1.26,0,6.283),r.fill()}r.fillStyle="#5b7bd5",Yn(r,o/2+16,16,o/2-32,a-32,18),r.fill(),r.fillStyle="#2c3150";for(let[l,c]of[[300,120],[340,160],[380,100]])r.fillRect(l,230-c,30,c);r.strokeStyle="#fe98c1",r.lineWidth=6,r.beginPath(),r.arc(450,140,40,0,6.283),r.stroke(),r.fillStyle="#fff",r.textAlign="center",r.font='700 50px "Libre Baskerville", Georgia, serif',r.fillText("2001",o/4,238),r.fillText("2024",o*3/4,238),r.fillStyle="#e22384",r.font="700 70px Georgia, serif",r.fillText("\u2192",o/2,140)},{H:256});Rn(new ve(2.6,1.3,.12),[_e.wood,_e.wood,_e.wood,_e.wood,new Ve({map:i,roughness:.7}),_e.wood],0,2.2,0,e);let s=[-1.1,1.1].map(r=>{let o=n.x+Math.cos(n.face||0)*r,a=n.z-Math.sin(n.face||0)*r;return jt(o,a,.15,t,t+2.9,{kind:"point"})});return{g:e,at:new w(n.x,t+1.2,n.z),top:t+3.3,cols:s}}function Qb(n){let e=new He,t=nn(n.x,n.z);e.position.set(n.x,t,n.z),e.rotation.y=n.face||0,Rn(new Te(.07,.08,1.1,8),_e.ink,0,.55,0,e);let i=new Ve({color:"#e22384",roughness:.4});Rn(new ve(.7,.5,.9),i,0,1.3,0,e);let s=Rn(new Te(.35,.35,.9,16,1,!1,0,Math.PI),i,0,1.55,0,e);s.rotation.set(0,0,Math.PI/2),s.rotation.x=Math.PI/2,Rn(new ve(.4,.05,.02),_e.ink,0,1.45,.46,e);let r=Rn(new ve(.05,.4,.2),new Ve({color:"#f7e528"}),.38,1.6,.2,e);r.rotation.z=-.2;let o=jt(n.x,n.z,.5,t,t+1.9,{kind:"point"});return{g:e,at:new w(n.x,t+1.1,n.z),top:t+2.6,cols:[o]}}async function Jf(){let n=await si.scene();Yf=n.anecdotes;let e=new Set(Yf.map(t=>t.point));for(let t of n.points){if(t.type!=="anecdote"||!e.has(t.id))continue;let i;if(t.modele==="panneau"?i=Zb(t):t.modele==="poudrier"?i=Jb(t):t.modele==="terminal"?i=jb(t):t.modele==="affiche"?i=Kb(t):t.modele==="boite"&&(i=Qb(t)),!i)continue;Zf.add(i.g);let s=new an(new en({map:De.markTodo,transparent:!0,depthWrite:!1}));s.scale.setScalar(.8),s.position.set(i.at.x,i.top,i.at.z),s.userData.y=i.top,W.scene.add(s);let r={...t,...i,marker:s,anec:Yf.find(o=>o.point===t.id),done:!1,model:i.g};r.done=$e.decouvertes.includes(r.anec.id),r.done&&(s.material.map=De.markDone),Mn.push(r)}W.scene.add(Zf),rt("points",Mn)}async function og(){for(let n of Mn)W.scene.remove(n.marker),n.cols.forEach(Am);Zf.clear(),Mn.length=0,await Jf()}function No(n){n.done||(n.done=!0,n.marker.material.map=De.markDone,$e.decouvertes.includes(n.anec.id)||($e.decouvertes.push(n.anec.id),wi()),rt("points",Mn),Mn.every(e=>e.done)&&rt("anecdotes:all"))}var ag=()=>Mn.length>0&&Mn.every(n=>n.done),rg=new oo;function lg(n){let e=null,t=2.9;for(let i of Mn){if(i.block)continue;let s=Math.hypot(i.at.x-n.pos.x,i.at.z-n.pos.z);s<t&&Math.abs(i.at.y-(n.pos.y+1))<2.4&&(t=s,e=i)}return e}function cg(n,e){rg.setFromCamera(n,W.camera);for(let t of Mn){let i=[t.marker,t.model,t.block?.mesh].filter(Boolean);if(rg.intersectObjects(i,!0).length&&t.at.distanceTo(e.pos)<16)return t}return null}function ug(n,e){for(let t of Mn)t.marker.position.y=t.marker.userData.y+(e?0:Math.sin(n*2.5+t.at.x)*.12)}var vt={pt:null,g:null,cible:null,suivants:[],spin:null,light:null,pts:null},Gs=n=>new Ve(Object.assign({roughness:.6},n)),zo=(n,e,t=0)=>{let i=new ie(n,e);return i.position.y=t,i.castShadow=!0,i};function eT(n){let e=new He,t=null,i="#ffffff";if(n==="minecraft"){let s=l=>st(16,c=>{for(let u=0;u<16;u++)for(let h=0;h<16;h++){let f=Xt(u*16+h+(l?999:0))();c.fillStyle=l||u<4+(f<.4?1:0)?["#5d9b34","#6aa83c","#78b446"][f*3|0]:["#86603f","#79553a","#946b49"][f*3|0],c.fillRect(h,u,1,1)}},{nearest:!0}),r=Gs({map:s(!1)}),o=Gs({map:s(!0)}),a=Gs({color:"#79553a"});t=zo(new ve(.95,.95,.95),[r,r,o,a,r,r],1.1),e.add(t),i="#b8ff9a"}else if(n==="backrooms")t=new He,t.position.y=1.1,e.add(t),t.add(zo(new ve(.9,1.3,.25),Gs({color:"#d8c46e",roughness:.95}))),t.add(zo(new ve(.8,.08,.2),new gt({color:"#ffffff"}),.72)),i="#fff6c0";else if(n==="stranger-things"){t=new He,t.position.y=1.1,e.add(t);let s=["#ff3b3b","#3bff6a","#3b8bff","#ffd83b"],r=new ie(new Ct(.5,.015,6,48),Gs({color:"#2a2a2a"}));r.rotation.x=Math.PI/2,t.add(r);for(let o=0;o<12;o++){let a=o/12*6.283,l=new ie(new Ke(.08,10,8),new Ve({color:s[o%4],emissive:s[o%4],emissiveIntensity:1.5}));l.position.set(Math.cos(a)*.5,-.05,Math.sin(a)*.5),t.add(l)}i="#ff9a7a"}else if(n==="rick-morty"){let s=st(128,r=>{for(let o=64;o>0;o-=4)r.fillStyle=o%8?"#7ee04b":"#d4ff9a",r.beginPath(),r.arc(64+Math.sin(o)*3,64+Math.cos(o)*3,o,0,6.283),r.fill()});t=new ie(new ln(.7,40),new gt({map:s,side:St,transparent:!0})),t.position.y=1.2,e.add(t),i="#9bff6a"}else if(n==="mario"){let s=new He;s.position.y=1.1,e.add(s),t=s;let r=Gs({color:"#ffd23a",metalness:.85,roughness:.22,emissive:"#c07a00",emissiveIntensity:.7}),o=zo(new Te(.6,.6,.14,40),r);o.rotation.x=Math.PI/2,s.add(o);let a=new ie(new Ct(.52,.05,8,40),r);a.position.z=.07,s.add(a);let l=new On;for(let u=0;u<10;u++){let h=Math.PI/2+u*Math.PI/5,f=u%2?.12:.3;u?l.lineTo(Math.cos(h)*f,Math.sin(h)*f):l.moveTo(Math.cos(h)*f,Math.sin(h)*f)}let c=new ie(new io(l,{depth:.04,bevelEnabled:!1}),r);c.position.z=.07,s.add(c),i="#ffe680"}else{t=new He,t.position.y=1,e.add(t),t.add(zo(new Te(.4,.4,.12,32),Gs({color:"#ff5fb3",metalness:.4,roughness:.3})));let s=zo(new Te(.4,.4,.06,32),Gs({color:"#ff8fd0",metalness:.4,roughness:.3}));s.position.set(0,.25,-.3),s.rotation.x=-1.1,t.add(s),i="#ff9ad0"}return{g:e,spin:t,color:i}}async function fg(){let n=Pt.points.find(o=>o.type==="portail");vt.suivants=await si.suivant(),vt.cible=vt.suivants[0]?.slug||"minecraft";let e=eT(vt.cible);e.g.position.set(n.x,n.y,n.z),W.scene.add(e.g),vt.light=new Ql(e.color,8,9,1.6),vt.light.position.set(n.x,n.y+1.6,n.z),W.scene.add(vt.light);let t=new an(new en({map:De.glow,color:e.color,transparent:!0,opacity:.6,depthWrite:!1}));t.scale.setScalar(3.2),t.position.y=1.1,e.g.add(t);let i=36,s=new Float32Array(i*3);for(let o=0;o<i;o++)s.set([qt(-.9,.9),qt(.2,2.2),qt(-.9,.9)],o*3);let r=new pt;r.setAttribute("position",new Vt(s,3)),vt.pts=new Oi(r,new _i({map:De.spark,color:e.color,size:.25,transparent:!0,depthWrite:!1,blending:Fi})),e.g.add(vt.pts),Object.assign(vt,{pt:{...n,at:new w(n.x,n.y+1,n.z)},g:e.g,spin:e.spin})}async function dg(){vt.suivants=await si.suivant()}var hg=new oo,pg=n=>(hg.setFromCamera(n,W.camera),hg.intersectObject(vt.g,!0).some(e=>e.object.type!=="Points")),mg=n=>vt.pt&&Math.hypot(vt.pt.at.x-n.pos.x,vt.pt.at.z-n.pos.z)<2.6&&Math.abs(vt.pt.at.y-(n.pos.y+1))<2.2;function gg(n,e,t){vt.g&&(vt.spin&&!t&&(vt.spin.rotation.y+=n*1.2,vt.spin.position.y=1.1+Math.sin(e*2)*.12),vt.pts&&!t&&(vt.pts.rotation.y+=n*.8),vt.light.intensity=7+Math.sin(e*3)*1.5)}var Vs=null,Fa=null,yg=()=>!!Vs;function Cn(n){fi(!0),Fa=document.activeElement,Vs=Y(n),Vs.hidden=!1,W.mode!=="warp"&&(W.mode="dialog"),sm(),Vs.querySelector("h2")?.focus()}function fi(n=!1){Vs&&(Vs.hidden=!0,Vs=null,lm(),"speechSynthesis"in window&&speechSynthesis.cancel(),W.mode==="dialog"&&(W.mode="play"),!n&&Fa&&document.contains(Fa)&&Fa!==document.body?Fa.focus():W.renderer?.domElement.focus())}function vg(){bi(".win").forEach(n=>{n.addEventListener("click",e=>{(e.target===n||e.target.closest("[data-close]"))&&fi()}),n.addEventListener("keydown",e=>{if(e.key!=="Tab")return;let t=[...n.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),[tabindex="0"]')].filter(r=>r.offsetParent!==null);if(!t.length)return;let i=t[0],s=t[t.length-1];e.shiftKey&&document.activeElement===i?(s.focus(),e.preventDefault()):!e.shiftKey&&document.activeElement===s&&(i.focus(),e.preventDefault())})}),addEventListener("keydown",n=>{n.key==="Escape"&&Vs&&(fi(),n.preventDefault())})}function Ri(n,e){Y("#loadTxt").textContent=n,Y("#loadBar").style.width=e+"%"}function Eg(){let n=Y("#loader");n.classList.add("done"),setTimeout(()=>n.remove(),700)}var xg=0;function zn(n,e=4200){let t=Y("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(xg),xg=setTimeout(()=>t.classList.remove("on"),e)}function Jn(n){let e=Y("#live");e.textContent="",setTimeout(()=>{e.textContent=n},50)}var _g=0;function Mr(n,e,t="#ffd23a"){let i=Y("#banner");i.style.setProperty("--c",t),i.querySelector("strong").textContent=n,i.querySelector("span").textContent=e||"",i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),clearTimeout(_g),_g=setTimeout(()=>i.classList.remove("on"),2300)}var Mg="";function jf(n){if(n===Mg)return;Mg=n;let e=Y("#prompt");e.innerHTML=n,e.classList.toggle("on",!!n)}function Er(){Y("#chipEntree").textContent="Entr\xE9e : "+Wn($e.entree).nom,Y("#chipMode").textContent=lc[$e.mode],Y("#chipDens").textContent=$e.densite==="riche"?"Beaucoup d\u2019anecdotes (5)":"Peu d\u2019anecdotes (3)",document.querySelectorAll("[data-mode]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.mode===$e.mode))),document.querySelectorAll("[data-dens]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.dens===$e.densite))),document.querySelectorAll("[data-q]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.q===de.quality))),Y("#optReduce").checked=!!de.reduce,Y("#optInvert").checked=!!de.invert,Y("#optSound").checked=de.sound,Y("#optMusic").checked=de.music}function bg(){It("coins",t=>{Y("#coinTxt").textContent=t;let i=Y("#coins");i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")}),It("gadgets",t=>{Y("#moonTxt").textContent=`${t.got} / ${t.total}`}),It("points",t=>{let i=t.filter(s=>s.done).length;Y("#progTxt").textContent=`Anecdotes ${i}/${t.length}`,Y("#gems").innerHTML=t.map(s=>`<i class="gem${s.done?" on":""}"></i>`).join("")}),It("gadget:appear",t=>{zn(`Un gadget est apparu : \xAB ${t.nom} \xBB`),Jn(`Un gadget est apparu : ${t.nom}.`)}),It("flag:on",t=>{Mr("Balise r\xE9veill\xE9e !",t.nom,t.couleur),Jn(`Balise r\xE9veill\xE9e : ${t.nom}. Tu peux y revenir avec le bouton Voyage ou la touche T.`)}),It("respawn",()=>{let t=Y("#fade");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")});let n={chute:"Oups ! Retour sur la terre ferme.",courant:"Le courant te ram\xE8ne vers la ville : on ne peut pas nager plus loin."},e=new Set;It("hint",t=>{t!=="chute"&&e.has(t)||(e.add(t),zn(n[t]||t,4600))})}var tT={texte:"Anecdote",quiz:"Quiz",voix:"Voix",avant_apres:"Avant / apr\xE8s",objet:"Objet \xE0 ouvrir"},Oc=null;function nT(n,e,t){if(!("speechSynthesis"in window))return!1;speechSynthesis.cancel();let i=new SpeechSynthesisUtterance(n);i.lang="fr-FR",i.pitch=e,i.rate=t;let s=speechSynthesis.getVoices().find(r=>r.lang&&r.lang.startsWith("fr"));return s&&(i.voice=s),speechSynthesis.speak(i),!0}var Kf=n=>`<h3>Sources</h3><ul>${n.map(e=>`<li><a href="${Le(e.url)}" target="_blank" rel="noopener">${Le(e.titre)}</a></li>`).join("")}</ul>`;function Fo(n){let e=n.anec;Oc=e,Y("#anTags").innerHTML=`<span class="tag">${tT[e.type]}</span>`+(e.univers_entree?`<span class="tag cond">Parce que tu es entr\xE9 par ${Le(Wn(e.univers_entree).nom)}</span>`:""),Y("#anT").textContent=e.titre;let t=Y("#anBody"),i=e.donnees_interaction||{};if(e.type==="quiz")t.innerHTML=`<p>${Le(i.question)}</p><div class="quiz" role="group" aria-label="Choix de r\xE9ponse">${i.choix.map((r,o)=>`<button class="btn alt" data-i="${o}">${Le(r)}</button>`).join("")}</div><p class="verdict" id="qzV" role="status"></p><div id="qzE" hidden><p>${Le(e.contenu)}</p></div>`,t.querySelectorAll(".quiz .btn").forEach(r=>r.addEventListener("click",()=>{let o=+r.dataset.i,a=o===i.bonne;t.querySelectorAll(".quiz .btn").forEach(l=>{l.disabled=!0,+l.dataset.i===i.bonne&&(l.classList.add("good"),l.textContent="\u2713 "+l.textContent)}),a||(r.classList.add("bad"),r.textContent="\u2717 "+r.textContent),Y("#qzV").textContent=a?"Bonne r\xE9ponse !":"Pas tout \xE0 fait\u2026",Y("#qzE").hidden=!1,No(n)}));else if(e.type==="voix")t.innerHTML=`<p>${Le(e.contenu)}</p><div class="voix">
      <label for="vxP">Hauteur</label><input type="range" id="vxP" min="0.2" max="2" step="0.1" value="1.3">
      <label for="vxR">Vitesse</label><input type="range" id="vxR" min="0.5" max="1.8" step="0.1" value="1.1">
      <button class="btn" id="vxGo">\u25B6 \xC9couter la voix</button></div>
      <p class="trans" id="vxT"><strong>Transcription :</strong> ${Le(i.transcription)}</p>`,Y("#vxGo").addEventListener("click",()=>{nT(i.phrase,+Y("#vxP").value,+Y("#vxR").value)||Y("#vxT").insertAdjacentHTML("afterbegin",'<span class="small">Ton navigateur ne propose pas de synth\xE8se vocale : lis la transcription. </span>'),No(n)});else if(e.type==="avant_apres"){let r=(l,c)=>`<div class="bacard ${l}" id="ba_${l}"><span class="yr">${Le(c.titre)}</span><span>${Le(c.texte)}</span></div>`;t.innerHTML=`<p>${Le(e.contenu)}</p><div class="ba"><div class="bacards">${r("av",i.avant)}${r("ap",i.apres)}</div>
      <label class="lb" for="baR">Glisse de \xAB ${Le(i.avant.titre)} \xBB \xE0 \xAB ${Le(i.apres.titre)} \xBB</label><input type="range" id="baR" min="0" max="100" value="0"><p class="vals" id="baV" aria-live="polite"></p></div>`;let o=Y("#baR"),a=()=>{let l=o.value/100,c=l>=.5?i.apres:i.avant;Y("#ba_av").style.opacity=String(Ti(1-l*1.6,0,1)),Y("#ba_ap").style.opacity=String(Ti((l-.375)*1.6,0,1)),Y("#baV").textContent=`${c.titre} : ${c.texte}`,o.setAttribute("aria-valuetext",Y("#baV").textContent)};o.addEventListener("input",()=>{a(),o.value>90&&No(n)}),a()}else e.type==="objet"?(t.innerHTML=(e.consigne?`<p class="small">${Le(e.consigne)}</p>`:"")+`<button class="btn" id="obGo">${Le(i.action||"Ouvrir")}</button><div id="obTxt" hidden><p>${Le(e.contenu)}</p></div>`,Y("#obGo").addEventListener("click",()=>{Y("#obTxt").hidden=!1,Y("#obGo").remove(),No(n)})):(t.innerHTML=`<p>${Le(e.contenu)}</p>`,No(n));Y("#anSrc").innerHTML=Kf(e.sources);let s=$e.reactions[e.id];bi("#wAnec [data-r]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.r===s))),Cn("#wAnec")}function Tg(){bi("#wAnec [data-r]").forEach(n=>n.addEventListener("click",()=>{Oc&&($e.reactions[Oc.id]=n.dataset.r,wi(),si.reaction(Oc.id,n.dataset.r),bi("#wAnec [data-r]").forEach(e=>e.setAttribute("aria-pressed",String(e===n))))})),It("anecdote:open",Fo)}function Sg(n){Y("#luTag").textContent="Le saviez-vous ?",Y("#luT").textContent=n.fait.titre,Y("#luNom").textContent=`Gadget \xAB ${n.nom} \xBB`,Y("#luTxt").textContent=n.fait.texte,Y("#luSrc").innerHTML=Kf(n.fait.sources),Y("#wLune").style.setProperty("--c",n.couleur),Cn("#wLune")}function Qf(){let n=xr();Y("#jrCount").textContent=`${n.got} gadget${n.got>1?"s":""} sur ${n.total}`,Y("#jrList").innerHTML=Ai.map((e,t)=>e.got?`<li class="got" style="--c:${e.couleur}"><span class="mn" aria-hidden="true"></span><div><b>${t+1}. ${Le(e.nom)}</b><p>${Le(e.fait.titre)}</p><button class="btn alt small" data-fact="${e.id}">Relire l\u2019anecdote</button></div></li>`:`<li><span class="mn" aria-hidden="true"></span><div><b>${t+1}. ${Le(e.nom)}</b><p class="small">Indice : ${Le(e.indice)}</p></div></li>`).join(""),Y("#jrEnd").innerHTML=n.got===n.total?'<strong>Ville s\xE9curis\xE9e : toutes les missions sont r\xE9ussies !</strong> <button class="btn alt small" id="jrFete">Revoir le feu d\u2019artifice</button>':"",Y("#jrFete")?.addEventListener("click",()=>{fi(),rt("gadgets:all")}),Y("#jrList").querySelectorAll("[data-fact]").forEach(e=>e.addEventListener("click",()=>Sg(Ai.find(t=>t.id===e.dataset.fact)))),Cn("#wJournal")}function wg(){It("gadget:get",n=>{let e=xr();Mr("Gadget obtenu !",`${n.nom} \xB7 ${e.got}/${e.total}`,n.couleur),Jn(`Gadget obtenu : ${n.nom}. ${e.got} sur ${e.total}.`),W.mode="cutscene",setTimeout(()=>{W.mode==="cutscene"&&(W.mode="play"),yg()||Sg(n),e.got===e.total&&setTimeout(()=>{Mr("Tous les gadgets !","Mission accomplie, agent : la ville n\u2019a plus de secret pour toi","#e22384"),Jn("Tous les gadgets sont trouv\xE9s. Feu d\u2019artifice !"),rt("gadgets:all")},400)},1500)}),Y("#btnLunes").addEventListener("click",Qf)}var br=n=>Pt.objets_ville.find(e=>e.id===n),Ag=["Reste discret, on ne sait jamais qui \xE9coute.","Le Smoothie Bar fait le meilleur smoothie fraise de la ville.","Tu as vu le dirigeable rose ? Il tourne au-dessus de la mer depuis ce matin.","Un bon agent regarde toujours o\xF9 sont les cam\xE9ras.","Le soir, les vitres de l\u2019Agence s\u2019allument en rose."],iT={boutique:n=>`Le kiosque \xAB Chic & Secret \xBB, devant le centre commercial, en vend (${n.prix} diamants).`,smoothie:n=>`Le Smoothie Bar en vend (${n.prix} diamants).`,lasers:()=>"Elle est sur un socle, tout au fond du couloir \xE0 lasers.",toits:()=>"Grimpe sur les caisses au bout de la rue des boutiques, puis saute de toit en toit."};function Ws(n){let e=Y("#habBody");Y("#habT").textContent=n.nom,Y("#wHab").style.setProperty("--c",n.couleur);let t="",i=[];if(n.ok)t=`<p class="bulle">${Le(n.merci)}</p><p class="small">${Le(Ag[(n.nom.length+Math.floor(W.time/20))%Ag.length])}</p>`;else if(t=`<p class="bulle">${Le(n.bulle)}</p>`,n.mission==="escorte")t+=n.mode==="suit"?'<p class="small">Rio te suit. Emm\xE8ne-le jusqu\u2019au van rose gar\xE9 devant l\u2019Agence, au bout du boulevard.</p>':"",n.mode!=="suit"&&i.push(["Je t\u2019escorte !",()=>{A0(n),fi(),zn("Rio te suit : direction le van de l\u2019Agence, au nord du boulevard.",4200)}]);else if(n.mission==="cameras"){let s=$f();t+=`<p class="small">Cam\xE9ras coup\xE9es : <strong>${s} / 3</strong>. Approche-toi d\u2019une cam\xE9ra par derri\xE8re, hors de son c\xF4ne rouge, et appuie sur E. Les caisses de la cour cachent du regard.</p>`,s>=3&&i.push(["Les trois cam\xE9ras sont coup\xE9es",()=>{Da(n),Ws(n)}])}else if(n.mission==="code")Qe.etapes["demande-"+n.id]=!0,vn(),Bs(n.veut)?i.push([`Donner : ${br(n.veut).nom}`,()=>{Da(n),Ws(n)}]):t+=`<p class="small">${Le(zf(n.aupres)?.nom||"Ton contact")} l\u2019a. Va la voir.</p>`;else if(n.veut&&Bs(n.veut))i.push([`Donner : ${br(n.veut).nom}`,()=>{Da(n),Ws(n)}]);else if(n.veut){let s=br(n.veut);t+=`<p class="small">${Le((iT[s.lieu]||(()=>"Cherche bien, \xE7a doit briller quelque part."))(s))}</p>`}for(let s of Pt.contacts){if(s.aupres!==n.id)continue;let r=zf(s.id);r&&!r.ok&&Qe.etapes["demande-"+r.id]&&!Bs(r.veut)&&(t+=`<p class="bulle">${Le(r.nom)} a besoin de mon code ? Tiens, le voici. Ne le perds pas !</p>`,i.push([`Prendre : ${br(r.veut).nom}`,()=>{w0(r.veut),zn(`Tu as re\xE7u \xAB ${br(r.veut).nom} \xBB. Apporte-le \xE0 ${r.nom}.`,4200),Ws(n)}]))}e.innerHTML=t+(i.length?`<div class="dest">${i.map((s,r)=>`<button class="btn${r?" alt":""}" data-a="${r}">${Le(s[0])}</button>`).join("")}</div>`:""),e.querySelectorAll("[data-a]").forEach(s=>s.addEventListener("click",()=>i[+s.dataset.a][1]())),Cn("#wHab")}var Rg={boutique:["Chic & Secret","Kiosque \xB7 d\xE9guisements"],smoothie:["Smoothie Bar","Kiosque \xB7 boissons"]};function Pg(n){let e=Pt.objets_ville.filter(i=>i.lieu===n);Y("#shopT").textContent=Rg[n][0],Y("#shopTag").textContent=Rg[n][1];let t=()=>{Y("#shopBody").innerHTML=`<p class="small">Tu as <strong>${W.coins}</strong> diamant${W.coins>1?"s":""}.</p><ul class="shop">`+e.map(i=>{let s=Bs(i.id),r=W.coins<i.prix;return`<li><span class="ic" style="--c:${i.couleur}" aria-hidden="true"></span><b>${Le(i.nom)}</b><span class="prix">${i.prix} diamants</span>
        <button class="btn alt small" data-buy="${i.id}" ${s||r?"disabled":""}>${s?"Dans ton sac":r?"Pas assez":"Acheter"}</button></li>`}).join("")+"</ul>",Y("#shopBody").querySelectorAll("[data-buy]").forEach(i=>i.addEventListener("click",()=>{let s=br(i.dataset.buy);S0(s)&&(Jn(`${s.nom} ajout\xE9 \xE0 ton sac.`),t())}))};t(),Cn("#wShop")}function Cg(n){Y("#bag").innerHTML=n.length?n.map(e=>{let t=br(e);return`<li style="--c:${t.couleur}" title="${Le(t.nom)}"><span class="ic"></span>${Le(t.nom)}</li>`}).join(""):'<li class="vide">Sac vide</li>'}function Ig(){It("sac",Cg),Cg(Qe.sac),It("contact:ok",n=>{Mr("Mission r\xE9ussie !",n.nom+" te remercie",n.couleur),Jn(`Mission r\xE9ussie pour ${n.nom} : un gadget appara\xEEt au-dessus de sa t\xEAte.`)}),It("objet:trouve",n=>zn(`Tu as r\xE9cup\xE9r\xE9 : ${n.nom}. C\u2019est dans ton sac.`,3600)),It("camera:off",n=>{zn(n>=3?"Les trois cam\xE9ras sont coup\xE9es ! Retourne voir la Dre Lina.":`Cam\xE9ra coup\xE9e (${n} / 3).`,3600),Jn(`Cam\xE9ra coup\xE9e, ${n} sur 3.`)}),It("alarme",n=>{Mr("Alarme !","Retour au point de d\xE9part","#ff2a55"),zn(n,3800),Jn(n),document.body.classList.add("alarme"),setTimeout(()=>document.body.classList.remove("alarme"),900)}),It("vu",n=>{let e=Y("#vu");e&&(e.style.setProperty("--k",n),e.classList.toggle("on",n>.02))})}var Bo=0;function ed(){let n=$e.avis[cn];Y("#stars").innerHTML=[1,2,3,4,5].map(e=>`<button type="button" class="star" role="radio" aria-checked="false" aria-label="${e} sur 5" data-n="${e}">\u2605</button>`).join(""),Y("#stars").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>Hc(+e.dataset.n))),Y("#stars").onkeydown=e=>{(e.key==="ArrowRight"||e.key==="ArrowUp")&&(Hc(Math.min(5,Bo+1)),e.preventDefault()),(e.key==="ArrowLeft"||e.key==="ArrowDown")&&(Hc(Math.max(1,Bo-1)),e.preventDefault())},Hc(n?n.note:0),Y("#avForm").querySelectorAll("textarea,input,button").forEach(e=>{e.disabled=!!n}),Y("#avTxt").value=n?n.texte:"",Y("#avPseudo").value=n?n.pseudo:"",Dg(),Y("#avMsg").innerHTML=n?`<p class="msg">Tu as not\xE9 ${Le(Pt.univers.nom)} ${n.note}/5. Avis envoy\xE9, visible apr\xE8s validation.</p>`:"",si.listeAvis().then(e=>{e&&e.length&&(Y("#avListTxt").outerHTML="<ul>"+e.map(t=>`<li><strong>${Le(t.pseudo||"Anonyme")}</strong> \xB7 ${"\u2605".repeat(t.note)} \u2014 ${Le(t.texte||"")}</li>`).join("")+"</ul>")}),Cn("#wAvis")}function Hc(n){Bo=n,Y("#stars").querySelectorAll("button").forEach(e=>{let t=+e.dataset.n;e.setAttribute("aria-checked",String(t===n)),e.classList.toggle("on",t<=n),e.tabIndex=t===(n||1)?0:-1}),n&&Y("#stars").querySelector(`[data-n="${n}"]`)?.focus()}var Dg=()=>{Y("#avCount").textContent=`${Y("#avTxt").value.length} / 500 caract\xE8res`},Lg=n=>`<li><a href="${Le(n.url)}" target="_blank" rel="noopener">${Le(n.titre)}</a></li>`;function sT(){Y("#srBody").innerHTML='<h3 class="sec">Anecdotes des points</h3>'+Pt.anecdotes.map(n=>`<div class="srcs"><h3>${Le(n.titre)}${n.univers_entree?` <span class="small">(voyageurs entr\xE9s par ${Le(Wn(n.univers_entree).nom)})</span>`:""}</h3><ul>${n.sources.map(Lg).join("")}</ul></div>`).join("")+'<h3 class="sec">Faits des gadgets</h3>'+Pt.gadgets.map(n=>`<div class="srcs"><h3>${Le(n.fait.titre)} <span class="small">(gadget \xAB ${Le(n.nom)} \xBB)</span></h3><ul>${n.fait.sources.map(Lg).join("")}</ul></div>`).join(""),Cn("#wSrc")}function Ug(){Y("#btnAvis").addEventListener("click",ed),Y("#btnSrc").addEventListener("click",sT),Y("#btnSet").addEventListener("click",()=>{Er(),Cn("#wSet")}),Y("#avTxt").addEventListener("input",Dg),Y("#avForm").addEventListener("submit",async n=>{if(n.preventDefault(),!Bo){Y("#avMsg").innerHTML='<p class="msg warn">Choisis une note de 1 \xE0 5 \xE9toiles.</p>',Y("#stars button")?.focus();return}let e=Y("#avTxt").value.trim().slice(0,500),t=Y("#avPseudo").value.trim().slice(0,30);try{await si.avis(Bo,e,t)}catch{Y("#avMsg").innerHTML='<p class="msg warn">Envoi impossible pour le moment, r\xE9essaie plus tard.</p>';return}$e.avis[cn]={note:Bo,texte:e,pseudo:t,statut:"en_attente",date:Date.now()},wi(),Y("#avForm").querySelectorAll("textarea,input,button").forEach(i=>{i.disabled=!0}),Y("#avMsg").innerHTML='<p class="msg">Avis envoy\xE9, visible apr\xE8s validation.</p>'}),bi("[data-amb]").forEach(n=>n.addEventListener("click",()=>{de.amb=n.dataset.amb,Si(),xo()})),bi("[data-mode]").forEach(n=>n.addEventListener("click",async()=>{$e.mode=n.dataset.mode,de.mode=$e.mode,Si(),wi(),await dg(),Er(),zn(lc[$e.mode]+" activ\xE9.")})),bi("[data-dens]").forEach(n=>n.addEventListener("click",async()=>{$e.densite!==n.dataset.dens&&($e.densite=n.dataset.dens,de.densite=$e.densite,Si(),wi(),await og(),Er(),zn($e.densite==="riche"?"Beaucoup d\u2019anecdotes : jusqu\u2019\xE0 5 points dans la ville.":"Peu d\u2019anecdotes : 3 points dans la ville."))})),bi("[data-q]").forEach(n=>n.addEventListener("click",()=>{de.quality=n.dataset.q,Si(),gf(),Er()})),Y("#optReduce").addEventListener("change",n=>{de.reduce=n.target.checked,Si()}),Y("#optInvert").addEventListener("change",n=>{de.invert=n.target.checked,Si()}),Y("#optSound").addEventListener("change",n=>{de.sound=n.target.checked,Si(),yc()}),Y("#optMusic").addEventListener("change",n=>{de.music=n.target.checked,Si(),yc()})}function Ba(){let n=Y("#poBody"),e=$e.mode==="exploration",t=!!$e.avis[cn],i=vt.suivants,s=Pt.objets[vt.cible]||"Un objet venu d\u2019ailleurs";if(!i.length)n.innerHTML='<p>Tu as d\xE9j\xE0 visit\xE9 tous les univers de ce parcours.</p><div class="dest"><button class="btn big" data-go="hall">Retourner \xE0 l\u2019\xEEle principale</button></div>';else if(e)n.innerHTML=`<p><strong>${Le(s)}.</strong> Deux mondes t\u2019appellent \xE0 travers lui. Choisis ta destination :</p>
      <div class="dest">${i.map(o=>`<button class="btn alt" data-go="${o.slug}"><span class="sw" style="background:${o.couleur}"></span>${Le(o.nom)}</button>`).join("")}</div>`;else{let o=i[0];n.innerHTML=`<p><strong>${Le(s)}.</strong> Il vient de l\u2019univers <strong>${Le(o.nom)}</strong>. Le multivers l\u2019a choisi pour toi, d\u2019apr\xE8s les voyageurs entr\xE9s comme toi par ${Le(Wn($e.entree).nom)}.</p>
      <div class="dest"><button class="btn big" data-go="${o.slug}"><span class="sw" style="background:${o.couleur}"></span>Toucher l\u2019objet</button></div>`}let r=i.some(o=>ss.pages[o.slug]);n.insertAdjacentHTML("beforeend",(r?"":'<p class="small">Cet univers est encore en construction : pour l\u2019instant, toucher l\u2019objet te ram\xE8ne sur l\u2019\xEEle principale, au hall des portails.</p>')+(t?"":`<p class="small">Avant de partir : <button class="btn alt small" id="poAvis">Noter ${Le(Pt.univers.nom)}</button></p>`)),n.querySelectorAll("[data-go]").forEach(o=>o.addEventListener("click",()=>rT(o.dataset.go))),Y("#poAvis")?.addEventListener("click",()=>{fi(!0),ed()}),Cn("#wPortal"),Jn("Objet-portail : un objet venu d\u2019un autre univers.")}var Ci=null;function rT(n){fi(!0),W.mode="warp",Y("#warp").style.setProperty("--c",n==="hall"?"#ffffff":Wn(n).couleur),Ci={t:0,slug:n,y:S.pos.y},n!=="hall"&&($e.dernierChoix=n,wi()),yt("warp"),Jn(ss.pages[n]?`T\xE9l\xE9portation vers ${Wn(n).nom}\u2026`:"Retour \xE0 l\u2019\xEEle principale."),window.dispatchEvent(new CustomEvent("multivers:portail",{detail:{depuis:cn,slug:n,mode:$e.mode,densite:$e.densite}}))}function Ng(n){if(!Ci)return;let e=F0();Ci.t+=n;let t=Math.min(1,Ci.t/1.2);if(e.rotation.y+=n*14*t,e.scale.setScalar(Math.max(.05,.9*(1-t*.95))),e.position.y=Ci.y+t*1.2,Ci.t>.45&&Y("#warp").classList.add("on"),Ci.t>1.4&&!Ci.done){Ci.done=!0;let i=ss.pages[Ci.slug]||ss.hall,s=i.includes("?")?"&":"?";location.href=`${i}${s}retour=${cn}&suivant=${encodeURIComponent(Ci.slug)}&mode=${$e.mode}&densite=${$e.densite}`}}var Gi=128,Pi=Gi/140,zg=0,Fg=8,di=(n,e)=>[Gi/2+(n-zg)*Pi,Gi/2+(e-Fg)*Pi],Oa=null,ke=null;function oT(n,e,t,i,s){n.fillStyle=s,n.strokeStyle="#ffffff",n.lineWidth=1,n.beginPath(),n.moveTo(e,t-i),n.lineTo(e+i,t),n.lineTo(e,t+i),n.lineTo(e-i,t),n.closePath(),n.fill(),n.stroke()}function Bg(){ke=Y("#map").getContext("2d"),Oa=document.createElement("canvas"),Oa.width=Oa.height=Gi;let e=Oa.getContext("2d");e.fillStyle="#3fc6d6",e.fillRect(0,0,Gi,Gi),e.beginPath();for(let i=0;i<=120;i++){let s=i/120*Math.PI*2,r=bc(s),[o,a]=di(Math.cos(s)*r,Math.sin(s)*r);i?e.lineTo(o,a):e.moveTo(o,a)}e.fillStyle="#62c851",e.fill(),e.strokeStyle="#2a2233",e.lineWidth=1.5,e.stroke();for(let i=0;i<Gi;i+=2)for(let s=0;s<Gi;s+=2){let r=(i-Gi/2)/Pi+zg,o=(s-Gi/2)/Pi+Fg;rs(r,o)<.93&&bo(r,o)>.5&&(e.fillStyle=Ec(r,o)>.5?"#f2e4e8":"#f3dca8",e.fillRect(i,s,2,2))}let t=(i,s)=>{let[r,o]=di(i.x0,i.z0);e.fillStyle=s,e.fillRect(r,o,(i.x1-i.x0)*Pi,(i.z1-i.z0)*Pi),e.strokeRect(r,o,(i.x1-i.x0)*Pi,(i.z1-i.z0)*Pi)};e.strokeStyle="#2a2233",e.lineWidth=1,t(at.agence,"#e22384"),t(at.lasers,"#3a3550"),t(at.labo,"#55873a"),t(at.mall,"#fe98c1"),t(at.villa,"#ffffff"),t({x0:15,x1:24,z0:20,z1:26},"#5fe0ff");for(let i of Ra)t(i,"#f7e528");{let[i,s]=di(0,0);e.fillStyle="#ff9cc8",e.beginPath(),e.arc(i,s,3.4*Pi,0,6.283),e.fill()}{let[i,s]=di(-1.8,38);e.fillStyle="#b07a48",e.fillRect(i,s,3.6*Pi,28*Pi)}for(let[i,s,r]of[[at.van.x,at.van.z,"#ffffff"],[at.antenne.x,at.antenne.z,"#3a3550"],[at.lighthouse.x,at.lighthouse.z,"#e22384"]]){let[o,a]=di(i,s);e.fillStyle=r,e.beginPath(),e.arc(o,a,2.4,0,6.283),e.fill(),e.stroke()}}function Og(n,e){ke.drawImage(Oa,0,0);for(let s of Mn){let[r,o]=di(s.at.x,s.at.z);ke.fillStyle=s.done?"#2f9e3f":"#ffc83a",ke.strokeStyle="#2a2233",ke.lineWidth=1.5,ke.beginPath(),ke.arc(r,o,3,0,6.283),ke.fill(),ke.stroke()}for(let s of Uo){if(s.off)continue;let[r,o]=di(s.x,s.z);ke.fillStyle="#ff2a55",ke.beginPath(),ke.arc(r,o,1.8,0,6.283),ke.fill()}for(let s of ls){let[r,o]=di(s.pos.x,s.pos.z);ke.fillStyle=s.couleur,ke.strokeStyle="#ffffff",ke.lineWidth=1,ke.beginPath(),ke.arc(r,o,2.2,0,6.283),ke.fill(),ke.stroke()}for(let s of Ai){if(s.state!=="shown")continue;let[r,o]=di(s.rest.x,s.rest.z);oT(ke,r,o,2.8,s.couleur)}for(let s of fs){let[r,o]=di(s.x,s.z),a=ki(s);ke.strokeStyle="#2a2233",ke.lineWidth=1.2,ke.beginPath(),ke.moveTo(r,o+3),ke.lineTo(r,o-5),ke.stroke(),ke.fillStyle=a?s.couleur:"#cfc9d4",ke.beginPath(),ke.moveTo(r,o-5),ke.lineTo(r+5,o-3),ke.lineTo(r,o-1),ke.closePath(),ke.fill(),ke.stroke()}if(vt.pt){let[s,r]=di(vt.pt.x,vt.pt.z);ke.fillStyle="#ffffff",ke.strokeStyle="#ff7bac",ke.lineWidth=2,ke.beginPath(),ke.arc(s,r,3.2,0,6.283),ke.fill(),ke.stroke()}let[t,i]=di(n.pos.x,n.pos.z);ke.save(),ke.translate(t,i),ke.rotate(-e+Math.PI),ke.fillStyle="#22b5ff",ke.strokeStyle="#ffffff",ke.lineWidth=1.5,ke.beginPath(),ke.moveTo(0,-6),ke.lineTo(4.5,4.5),ke.lineTo(0,2.5),ke.lineTo(-4.5,4.5),ke.closePath(),ke.fill(),ke.stroke(),ke.restore()}function td(n){for(let[e,t]of[[0,2],[2,0],[-2,0],[0,-2],[1.5,1.5],[-1.5,1.5],[1.5,-1.5],[-1.5,-1.5]]){let i=n.x+e,s=n.z+t,r=ci(i,s,.3,n.y+.5);if(r.h>-100&&Pm(i,r.h,s,.32,1.7)){ks(i,r.h,s,Math.atan2(n.x-i,n.z-s)),Hs(S);return}}}function aT(){let n=Y("#srnav");n.innerHTML="";let e=(t,i,s)=>{let r=document.createElement("button");r.className="btn",r.textContent=t,r.setAttribute("aria-label",i),r.addEventListener("click",s),n.appendChild(r)};for(let t of Mn)e("Anecdote : "+t.libelle,"Anecdote. "+t.texte_alt,()=>{td(t.at),Fo(t)});vt.pt&&e("Objet-portail : "+vt.pt.libelle,"Objet-portail. "+vt.pt.texte_alt,()=>{td(vt.pt.at),Ba()});for(let t of ls)e("Parler \xE0 "+t.nom,`Contact : ${t.nom}. ${t.ok?"Mission r\xE9ussie.":t.bulle}`,()=>{td(t.pos.clone().setY(t.pos.y+.5)),Ws(t)});e("Dossier des gadgets","Dossier des gadgets : indices et anecdotes des gadgets trouv\xE9s",Qf)}function Hg(){It("points",aT)}function kg(){let n=fs.filter(ki).length;Y("#voCount").textContent=n?`${n} balise${n>1?"s":""} r\xE9veill\xE9e${n>1?"s":""} sur ${fs.length}`:"Aucune balise r\xE9veill\xE9e pour l\u2019instant : touche un m\xE2t \xE0 fanion pour le r\xE9veiller.",Y("#voList").innerHTML=fs.map(e=>ki(e)?`<li style="--c:${e.couleur}"><span class="fl" aria-hidden="true"></span><button class="btn alt" data-go="${e.id}">${Le(e.nom)}</button></li>`:'<li class="off"><span class="fl" aria-hidden="true"></span><span class="small">Balise endormie</span></li>').join(""),Y("#voList").querySelectorAll("[data-go]").forEach(e=>e.addEventListener("click",()=>lT(fs.find(t=>t.id===e.dataset.go)))),Cn("#wVoyage")}function lT(n){fi(!0);let e=tg(n);rt("respawn"),yt("warp"),setTimeout(()=>{ks(e.x,e.y,e.z,e.face),S.swim=!1,Hs(S),W.renderer?.domElement.focus(),zn(`Arriv\xE9e : ${n.nom}`,2200)},180)}function Gg(){Y("#btnVoyage").addEventListener("click",kg),addEventListener("keydown",n=>{n.code==="KeyT"&&W.mode==="play"&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"")&&kg()})}var nd={x:0,z:36,facing:Math.PI},cT=[["boutique","acheter un d\xE9guisement"],["smoothie","commander un smoothie"]];function uT(){Y("#loader")?.remove();let n=Y("#nogl");n.hidden=!1;let e=t=>`<li><a href="${Le(t.url)}" target="_blank" rel="noopener">${Le(t.titre)}</a></li>`;Y("#noglList").innerHTML=Pt.anecdotes.filter(t=>!t.univers_entree||t.univers_entree===$e.entree).map(t=>`<article><h3>${Le(t.titre)}</h3><p>${Le(t.contenu)}</p><ul>${t.sources.map(e).join("")}</ul></article>`).join("")+Pt.gadgets.map(t=>`<article><h3>Gadget : ${Le(t.fait.titre)}</h3><p>${Le(t.fait.texte)}</p><ul>${t.fait.sources.map(e).join("")}</ul></article>`).join("")}function hT(){if(mg(S))return{k:"portal",txt:"toucher l\u2019objet venu d\u2019ailleurs",go:Ba};let n=b0(S);if(n)return{k:"hab",txt:`parler \xE0 ${n.nom}`,go:()=>Ws(n)};let e=q0(S);if(e)return{k:"cam",txt:"couper la cam\xE9ra",go:()=>$0(e)};for(let[i,s]of cT)if(T0(S,at[i]))return{k:i,txt:s,go:()=>Pg(i)};let t=lg(S);return t?{k:t.id,txt:t.libelle,go:()=>Fo(t)}:null}async function fT(){if(matchMedia("(pointer: coarse)").matches&&document.body.classList.add("touch"),!Qp()){uT();return}let{scene:n,camera:e,renderer:t}=W;Ri("Peinture des textures\u2026",10),await is(),_m(),Mm(),jm(),Ri("Le soleil se l\xE8ve sur la ville\u2026",22),await is();try{await Promise.race([document.fonts.load('700 64px "Libre Baskerville"'),new Promise(i=>setTimeout(i,1500))])}catch{}bm(),Ri("Les rues de la ville se dessinent\u2026",38),await is(),wm(),Hm(),Gm(),Y0(),Ri("Les diamants et les gadgets\u2026",55),await is(),i0(),c0(),Q0(),Ri("L\u2019herbe pousse, les papillons s\u2019envolent\u2026",66),await is(),Wm(),Ym(),Ri("Le Voyageur d\xE9barque\u2026",74),await is(),z0(nd.x,nd.z,nd.facing),Hs(S),Ri("Les contacts prennent position\u2026",82),await is(),M0(),Ri("Les anecdotes s\u2019installent\u2026",90),await is(),await Jf(),await fg(),si.entrer(),vg(),bg(),Tg(),wg(),Ig(),Ug(),Hg(),Gg(),ym(),rm(t.domElement),Bg(),Er(),rt("points",Mn),rt("coins",W.coins),rt("gadgets",xr()),h0(ag()),It("gadgets:all",()=>ig()),It("click3d",i=>{if(pg(i)){Ba();return}let s=cg(i,S);s&&Fo(s)}),Ri("C\u2019est parti !",100),t.compile(n,e),Eg(),W.mode="play",t.domElement.focus(),zn($e.decouvertes.length||de.visiteSpies?"Bon retour en mission, agent !":`Bienvenue sur le Boulevard des Espionnes ! ${Pt.contacts.length} contacts ont une mission pour toi. Chaque mission r\xE9ussie donne un gadget : ${Pt.gadgets.length} gadgets en tout. Attention aux lasers et aux cam\xE9ras !`,6200),de.visiteSpies=!0,Si(),requestAnimationFrame(Vg)}var dT=new ro;function Vg(){requestAnimationFrame(Vg);let n=Math.min(dT.getDelta(),1/20),e=W.time+=n,t=!!de.reduce;if(om(n),W.mode==="play"){B0(n);let i=hT();jf(i?`<span class="k">E</span> ${Le(i.txt)}`:""),We.act&&i&&i.go()}else jf("");W.mode==="warp"&&Ng(n),Xm(e,S),Zm(n,e,S),R0(n,e,S),Z0(n,e),eg(n,e,S),sg(n,S);{let i=Rc(S.pos.x,S.pos.z);vm(i!==null&&S.pos.y+1.3<i,!1)}s0(n,e,S,us),u0(n,e,S,us),e0(n),km(n,e,t),Vm(n,e,t),ug(e,t),gg(n,e,t),kf(n,S),Tm(S.pos),Og(S,S.facing),nm(),am()}fT().catch(n=>{console.error(n),Ri("Oups, la sc\xE8ne n\u2019a pas pu se charger. Recharge la page.",100)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

// Hoehenmodell, Bodenkarte, Gelaendekacheln, Wasser
import * as THREE from 'three';
import {WELT} from './plan.js';
import {roh,grund,bodenMalen,seen,baeche,wasserBei} from './relief.js';
import {ss,rausch} from './rausch.js';
export {roh,rausch,wasserBei};
import {uni,bodenMaterial,wasserMaterial} from './material.js';
export const ebenen=[];      // eingeebnete Bauplaetze {x,z,w,d,r,h}
export function ebene(x,z,w,d,r=0,h=null,rand=6){ ebenen.push({x,z,w:w/2,d:d/2,c:Math.cos(r),s:Math.sin(r),h,rand}); }

export const C=4, NX=(WELT.x1-WELT.x0)/C+1, NZ=(WELT.z1-WELT.z0)/C+1;
let H=null;
export function hoehenBauen(){
  H=new Float32Array(NX*NZ);
  for(let k=0;k<NZ;k++) for(let i=0;i<NX;i++) H[k*NX+i]=roh(WELT.x0+i*C,WELT.z0+k*C);
  for(const e of ebenen){ if(e.h===null){ let s=0,n=0; for(let u=-1;u<=1;u++) for(let v=-1;v<=1;v++){ const lx=u*e.w,lz=v*e.d; s+=hoehe(e.x+lx*e.c+lz*e.s,e.z-lx*e.s+lz*e.c); n++; } e.h=s/n; }
    const R=Math.hypot(e.w,e.d)+e.rand+C, i0=Math.max(0,Math.floor((e.x-R-WELT.x0)/C)),i1=Math.min(NX-1,Math.ceil((e.x+R-WELT.x0)/C)),k0=Math.max(0,Math.floor((e.z-R-WELT.z0)/C)),k1=Math.min(NZ-1,Math.ceil((e.z+R-WELT.z0)/C));
    for(let k=k0;k<=k1;k++) for(let i=i0;i<=i1;i++){ const dx=WELT.x0+i*C-e.x,dz=WELT.z0+k*C-e.z,lx=dx*e.c-dz*e.s,lz=dx*e.s+dz*e.c; const d=Math.hypot(Math.max(0,Math.abs(lx)-e.w-3),Math.max(0,Math.abs(lz)-e.d-3)); if(d<e.rand){ const q=k*NX+i; H[q]+=(e.h-H[q])*(1-ss(0,e.rand,d)); } } }
}
export function hoehe(x,z){ // genau wie die Dreiecke der Kachel
  const fx=(x-WELT.x0)/C,fz=(z-WELT.z0)/C; if(fx<0||fz<0||fx>=NX-1||fz>=NZ-1) return roh(x,z);
  const i=fx|0,k=fz|0,u=fx-i,v=fz-k,q=k*NX+i,a=H[q],b=H[q+1],c=H[q+NX],d=H[q+NX+1];
  return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v); }

// ---- Bodenkarte: R Fahrweg, G Gras, B dunkler Boden/Kohle, A Sand · zweite Karte: Lage quer zur Strasse und Staerke der Radspuren
export const T=2,TX=(WELT.x1-WELT.x0)/T,TZ=(WELT.z1-WELT.z0)/T; let boden,spur; export const kohle=[];
export function bodenBauen(gaerten){
  boden=new Uint8Array(TX*TZ*4); spur=new Uint8Array(TX*TZ*4); const F=new Float32Array(TX*TZ*4); 
  for(let k=0;k<TZ;k++) for(let i=0;i<TX;i++){ const x=WELT.x0+(i+.5)*T,z=WELT.z0+(k+.5)*T,q=(k*TX+i)*4; F[q+1]=.92; spur[q]=128; 
    grund(x,z,F,q); }
  const flaeche=(x0,z0,x1,z1,f)=>{ for(let k=Math.max(0,Math.floor((z0-WELT.z0)/T));k<Math.min(TZ,(z1-WELT.z0)/T);k++) for(let i=Math.max(0,Math.floor((x0-WELT.x0)/T));i<Math.min(TX,(x1-WELT.x0)/T);i++) f((k*TX+i)*4,WELT.x0+(i+.5)*T,WELT.z0+(k+.5)*T); };
  bodenMalen({flaeche,F,spur,TX,TZ,T});
  for(const [x,z,r] of kohle) flaeche(x-r-4,z-r-4,x+r+4,z+r+4,(q,px,pz)=>{ const w=ss(r+4,r-1,Math.hypot(px-x,pz-z)+(rausch(px*.3,pz*.3)-.5)*4); F[q+2]=Math.max(F[q+2],w); F[q+1]*=1-w; });
  for(const g of gaerten) flaeche(g.x-14,g.z-14,g.x+14,g.z+14,(q,px,pz)=>{ const dx=px-g.x,dz=pz-g.z,lx=Math.abs(dx*g.c-dz*g.s),lz=Math.abs(dx*g.s+dz*g.c); if(lx<g.w/2&&lz<g.d/2){ F[q+1]*=.25; F[q]=.35; F[q+2]=.38; } });
  for(let i=0;i<F.length;i++) boden[i]=Math.max(0,Math.min(255,F[i]*255));
  const tx=(d)=>{ const t=new THREE.DataTexture(d,TX,TZ,THREE.RGBAFormat); t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true; t.needsUpdate=true; return t; };
  uni.uBoden.value=tx(boden); const sp=tx(spur); sp.minFilter=THREE.LinearFilter; sp.generateMipmaps=false; uni.uSpur.value=sp;
  const ht=new THREE.DataTexture(H,NX,NZ,THREE.RedFormat,THREE.FloatType); ht.needsUpdate=true; uni.uHoehe.value=ht;
  uni.uWelt.value.set(WELT.x0,WELT.z0,WELT.x1-WELT.x0,WELT.z1-WELT.z0); uni.uHWelt.value.copy(uni.uWelt.value);
}
export const bodenBei=(x,z)=>{ const i=(x-WELT.x0)/T|0,k=(z-WELT.z0)/T|0; if(i<0||k<0||i>=TX||k>=TZ||!boden) return [0,1,0,0]; const q=(k*TX+i)*4; return [boden[q]/255,boden[q+1]/255,boden[q+2]/255,boden[q+3]/255]; };

// ---- Kacheln
function gitter(x0,z0,n,c,f,schuerze){ const m=n+1,P=new Float32Array((m*m+4*m)*3),N=new Float32Array(P.length),I=[]; let p=0;
  const setz=(x,z,ab=0)=>{ const e=C,y=f(x,z); P[p]=x;P[p+1]=y-ab;P[p+2]=z; const dx=(f(x+e,z)-f(x-e,z))/(2*e),dz=(f(x,z+e)-f(x,z-e))/(2*e),l=1/Math.hypot(dx,1,dz); N[p]=-dx*l;N[p+1]=l;N[p+2]=-dz*l; p+=3; };
  for(let k=0;k<m;k++) for(let i=0;i<m;i++) setz(x0+i*c,z0+k*c);
  for(let k=0;k<n;k++) for(let i=0;i<n;i++){ const a=k*m+i,b=a+1,d=a+m; I.push(a,d,b,b,d,d+1); }
  const s0=m*m; for(let i=0;i<m;i++) setz(x0+i*c,z0,schuerze); for(let i=0;i<m;i++) setz(x0+i*c,z0+n*c,schuerze); for(let i=0;i<m;i++) setz(x0,z0+i*c,schuerze); for(let i=0;i<m;i++) setz(x0+n*c,z0+i*c,schuerze);
  for(let i=0;i<n;i++){ let a=i,b=s0+i; I.push(a,a+1,b,b,a+1,b+1); a=n*m+i;b=s0+m+i; I.push(a,b,a+1,a+1,b,b+1); a=i*m;b=s0+2*m+i; I.push(a,b,a+m,a+m,b,b+1); a=i*m+n;b=s0+3*m+i; I.push(a,a+m,b,b,a+m,b+1); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('normal',new THREE.BufferAttribute(N,3)); g.setIndex(I); g.computeBoundingSphere(); return g; }
const KA=160, kacheln=[];
export function gelaendeBauen(S){ const mat=bodenMaterial();
  for(let z=WELT.z0;z<WELT.z1;z+=KA) for(let x=WELT.x0;x<WELT.x1;x+=KA){ const l=[[40,4],[10,16]].map(([n,c],j)=>{ const m=new THREE.Mesh(gitter(x,z,n,c,hoehe,j?5:1.5),mat); m.receiveShadow=true; m.castShadow=false; m.visible=false; S.add(m); return m; }); kacheln.push({x:x+KA/2,z:z+KA/2,l}); }
  // Umland bis zum Horizont
  const W=80,g=[]; for(let z=-4960;z<5440;z+=800) for(let x=-5120;x<6080;x+=800){ const m=new THREE.Mesh(fern(x,z,10,W),mat); if(m.geometry.index.count){ m.receiveShadow=false; S.add(m); } }
}
function fern(x0,z0,n,c){ const g=gitter(x0,z0,n,c,(x,z)=>hoehe(x,z)-(x>WELT.x0&&x<WELT.x1&&z>WELT.z0&&z<WELT.z1?3:0),0),I=[],m=n+1; for(let k=0;k<n;k++) for(let i=0;i<n;i++){ const x=x0+i*c,z=z0+k*c; if(x>=WELT.x0&&x+c<=WELT.x1&&z>=WELT.z0&&z+c<=WELT.z1) continue; const a=k*m+i; I.push(a,a+m,a+1,a+1,a+m,a+m+1); } g.setIndex(I); return g; }
export function gelaendeStufe(p){ for(const k of kacheln){ const d=Math.hypot(k.x-p.x,k.z-p.z)-KA*.7-p.y*.0; const n=d<260; k.l[0].visible=n; k.l[1].visible=!n; } }

// ---- Wasser
export function wasserBauen(S){ const mat=wasserMaterial(), form=(p,y)=>{ const s=new THREE.Shape(p.map(q=>new THREE.Vector2(q[0],-q[1]))),g=new THREE.ShapeGeometry(s); g.rotateX(-Math.PI/2); const m=new THREE.Mesh(g,mat); m.position.y=y; m.renderOrder=1; m.receiveShadow=true; S.add(m); return m; };
  for(const [p,y] of seen) form(p,y);
  for(const p of baeche){ const P=[],I=[]; p.forEach((a,i)=>{ const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)]; let tx=b[0]-c[0],tz=b[1]-c[1]; const l=Math.hypot(tx,tz); tx/=l;tz/=l; const w=a[2]+3; P.push(a[0]-tz*w,a[3],a[1]+tx*w,a[0]+tz*w,a[3],a[1]-tx*w); if(i){ const q=i*2; I.push(q-2,q,q-1,q-1,q,q+1); } });
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(P.length/3*2).fill(0),2)); g.setIndex(I); const m=new THREE.Mesh(g,mat); m.receiveShadow=true; m.renderOrder=1; S.add(m); }
}

// Gelaende der Gegend: eine Hoehenkarte fuer alles, Bodenkarte und feines Netz nur rund um den Betrachter
import * as THREE from 'three';
import {WELT,imWald} from './plan.js';
import {roh,grund,bodenMalen,seen,wasserBei} from './relief.js';
import {ss,rausch} from '../rausch.js';
import {uni,bodenMaterial,wasserMaterial} from '../material.js';
export {roh,rausch,wasserBei};
export const ebenen=[],kohle=[]; export function ebene(x,z,w,d,r=0,h=null,rand=6){ ebenen.push({x,z,w:w/2,d:d/2,c:Math.cos(r),s:Math.sin(r),h,rand}); }
export const C=4, NX=(WELT.x1-WELT.x0)/C+1, NZ=(WELT.z1-WELT.z0)/C+1; let H=null;
export async function hoehenBauen(pause){ H=new Float32Array(NX*NZ); for(let k=0;k<NZ;k++){ for(let i=0;i<NX;i++) H[k*NX+i]=roh(WELT.x0+i*C,WELT.z0+k*C); if(k%160===0) await pause?.(k/NZ); }
  for(const e of ebenen){ if(e.h===null){ let s=0,n=0; for(let u=-1;u<=1;u++) for(let v=-1;v<=1;v++){ const lx=u*e.w,lz=v*e.d; s+=hoehe(e.x+lx*e.c+lz*e.s,e.z-lx*e.s+lz*e.c); n++; } e.h=s/n; }
    const R=Math.hypot(e.w,e.d)+e.rand+C, i0=Math.max(0,Math.floor((e.x-R-WELT.x0)/C)),i1=Math.min(NX-1,Math.ceil((e.x+R-WELT.x0)/C)),k0=Math.max(0,Math.floor((e.z-R-WELT.z0)/C)),k1=Math.min(NZ-1,Math.ceil((e.z+R-WELT.z0)/C));
    for(let k=k0;k<=k1;k++) for(let i=i0;i<=i1;i++){ const dx=WELT.x0+i*C-e.x,dz=WELT.z0+k*C-e.z,lx=dx*e.c-dz*e.s,lz=dx*e.s+dz*e.c; const d=Math.hypot(Math.max(0,Math.abs(lx)-e.w-3),Math.max(0,Math.abs(lz)-e.d-3)); if(d<e.rand){ const q=k*NX+i; H[q]+=(e.h-H[q])*(1-ss(0,e.rand,d)); } } }
  const t=new THREE.DataTexture(H,NX,NZ,THREE.RedFormat,THREE.FloatType); t.needsUpdate=true; uni.uHoehe.value=t; uni.uHWelt.value.set(WELT.x0,WELT.z0,WELT.x1-WELT.x0,WELT.z1-WELT.z0); uni.uSteppe.value=1; }
export function hoehe(x,z){ const fx=(x-WELT.x0)/C,fz=(z-WELT.z0)/C; if(fx<0||fz<0||fx>=NX-1||fz>=NZ-1) return roh(x,z); const i=fx|0,k=fz|0,u=fx-i,v=fz-k,q=k*NX+i,a=H[q],b=H[q+1],c=H[q+NX],d=H[q+NX+1]; return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v); }

// ---- Bodenkarte: Ausschnitt [X0,Z0] mit NxM Punkten zu je T Metern
function* malen(X0,Z0,N,M,T,ab){ const boden=new Uint8Array(N*M*4),spur=new Uint8Array(N*M*4),feld=new Uint8Array(N*M*4),F=new Float32Array(N*M*4); const zeilen=Math.max(4,Math.round(6000/N));
  for(let k=0;k<M;k++){ for(let i=0;i<N;i++){ const q=(k*N+i)*4; spur[q]=128; F[q+1]=.92; const x=X0+(i+.5)*T,z=Z0+(k+.5)*T; grund(x,z,F,q); if(x<-300) feld[q]=feld[q+3]=61*ss(-8,16,imWald(x,z)); } /* 61 in rot und alpha: Wald, von weitem dunkelgruen */ if(k%zeilen===0) yield; }
  const X1=X0+N*T,Z1=Z0+M*T, beruehrt=(x0,z0,x1,z1)=>x1>X0&&x0<X1&&z1>Z0&&z0<Z1;
  const flaeche=(x0,z0,x1,z1,f)=>{ for(let k=Math.max(0,Math.floor((z0-Z0)/T));k<Math.min(M,(z1-Z0)/T);k++) for(let i=Math.max(0,Math.floor((x0-X0)/T));i<Math.min(N,(x1-X0)/T);i++) f((k*N+i)*4,X0+(i+.5)*T,Z0+(k+.5)*T); };
  yield* bodenMalen({flaeche,F,spur,feld,beruehrt}); yield; for(let i=0;i<F.length;i++) boden[i]=Math.max(0,Math.min(255,F[i]*255)); yield;
  const tx=(d,mip)=>{ const t=new THREE.DataTexture(d,N,M,THREE.RGBAFormat); t.magFilter=THREE.LinearFilter; t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter; t.generateMipmaps=mip; t.needsUpdate=true; return t; };
  ab({daten:boden,X0,Z0,N,M,T,uBoden:{value:tx(boden,true)},uSpur:{value:tx(spur,false)},uFeld:{value:tx(feld,true)},uWelt:{value:new THREE.Vector4(X0,Z0,N*T,M*T)}}); }
const fertig=g=>{ while(!g.next().done); };
const KT=960,RAND=80,GX=Math.ceil((WELT.x1-WELT.x0)/KT),GZ=Math.ceil((WELT.z1-WELT.z0)/KT); let grob=null,grobMat=null,aktiv=null,auftrag=null; const stuecke=[];
export async function bodenBauen(_,pause){ const T=8,N=(WELT.x1-WELT.x0)/T,M=(WELT.z1-WELT.z0)/T,g=malen(WELT.x0,WELT.z0,N,M,T,s=>grob=s); let n=0; while(!g.next().done) if(++n%60===0) await pause?.(n); grobMat=bodenMaterial(grob); for(let k=0;k<GZ;k++) for(let i=0;i<GX;i++) stuecke.push({x:WELT.x0+(i+.5)*KT,z:WELT.z0+(k+.5)*KT,i,k,satz:null,mat:null}); waehlen(null); }
const stueckBei=(x,z)=>{ const i=Math.floor((x-WELT.x0)/KT),k=Math.floor((z-WELT.z0)/KT); return i<0||k<0||i>=GX||k>=GZ?null:stuecke[k*GX+i]; };
function waehlen(s){ const a=s?.satz||grob; if(a===aktiv) return; aktiv=a; for(const k of ['uBoden','uSpur','uFeld']) uni[k].value=a[k].value; uni.uWelt.value.copy(a.uWelt.value); }
const auftragFuer=s=>({s,g:malen(WELT.x0+s.i*KT-RAND,WELT.z0+s.k*KT-RAND,(KT+2*RAND)/2,(KT+2*RAND)/2,2,a=>{ s.satz=a; s.mat=bodenMaterial(a); neu=true; })});
const abstand=(s,p)=>Math.hypot(Math.max(0,Math.abs(s.x-p.x)-KT/2),Math.max(0,Math.abs(s.z-p.z)-KT/2)); let neu=false;
function kartenTakt(p,alles){ for(const s of stuecke) if(s.satz&&abstand(s,p)>620){ for(const k of ['uBoden','uSpur','uFeld']) s.satz[k].value.dispose(); s.mat.dispose(); if(aktiv===s.satz) aktiv=null; s.satz=s.mat=null; neu=true; }
  const t0=performance.now(); for(;;){ if(auftrag&&abstand(auftrag.s,p)>620) auftrag=null; if(!auftrag){ let b=null,bd=alles?140:380; for(const s of stuecke) if(!s.satz){ const d=abstand(s,p); if(d<bd){ bd=d;b=s; } } if(!b) break; auftrag=auftragFuer(b); } if(alles){ fertig(auftrag.g); auftrag=null; continue; } if(auftrag.g.next().done) auftrag=null; if(performance.now()-t0>5) break; }
  waehlen(stueckBei(p.x,p.z)); if(neu){ neu=false; for(const k of kacheln){ k.mitte.material=matFuer(k); if(k.fein) k.fein.material=k.mitte.material; } } }
const matFuer=k=>stueckBei(k.x,k.z)?.mat||grobMat;
export const bodenBei=(x,z)=>{ const a=stueckBei(x,z)?.satz||grob; if(!a) return [0,1,0,0]; const i=(x-a.X0)/a.T|0,k=(z-a.Z0)/a.T|0; if(i<0||k<0||i>=a.N||k>=a.M) return [0,1,0,0]; const q=(k*a.N+i)*4,d=a.daten; return [d[q]/255,d[q+1]/255,d[q+2]/255,d[q+3]/255]; };

// ---- Netze: fern 640 m, mittel 160 m, fein 160 m mit 4-m-Maschen (nur nah, bei Bedarf gebaut)
function gitter(x0,z0,n,c,f,schuerze){ const m=n+1,P=new Float32Array((m*m+4*m)*3),N=new Float32Array(P.length),I=[]; let p=0;
  const setz=(x,z,ab=0)=>{ const e=C,y=f(x,z); P[p]=x;P[p+1]=y-ab;P[p+2]=z; const dx=(f(x+e,z)-f(x-e,z))/(2*e),dz=(f(x,z+e)-f(x,z-e))/(2*e),l=1/Math.hypot(dx,1,dz); N[p]=-dx*l;N[p+1]=l;N[p+2]=-dz*l; p+=3; };
  for(let k=0;k<m;k++) for(let i=0;i<m;i++) setz(x0+i*c,z0+k*c);
  for(let k=0;k<n;k++) for(let i=0;i<n;i++){ const a=k*m+i,b=a+1,d=a+m; I.push(a,d,b,b,d,d+1); }
  const s0=m*m; for(let i=0;i<m;i++) setz(x0+i*c,z0,schuerze); for(let i=0;i<m;i++) setz(x0+i*c,z0+n*c,schuerze); for(let i=0;i<m;i++) setz(x0,z0+i*c,schuerze); for(let i=0;i<m;i++) setz(x0+n*c,z0+i*c,schuerze);
  for(let i=0;i<n;i++){ let a=i,b=s0+i; I.push(a,a+1,b,b,a+1,b+1); a=n*m+i;b=s0+m+i; I.push(a,b,a+1,a+1,b,b+1); a=i*m;b=s0+2*m+i; I.push(a,b,a+m,a+m,b,b+1); a=i*m+n;b=s0+3*m+i; I.push(a,a+m,b,b,a+m,b+1); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('normal',new THREE.BufferAttribute(N,3)); g.setIndex(I); g.computeBoundingSphere(); return g; }
const KA=160,GR=640,kacheln=[],gross=[]; let S0;
const netz=(g,mat)=>{ const m=new THREE.Mesh(g,mat); m.receiveShadow=true; m.visible=false; m.matrixAutoUpdate=false; S0.add(m); return m; };
export function gelaendeBauen(S){ S0=S; for(let z=WELT.z0;z<WELT.z1;z+=GR) for(let x=WELT.x0;x<WELT.x1;x+=GR){ const g={x:x+GR/2,z:z+GR/2,fern:netz(gitter(x,z,16,40,hoehe,14),grobMat),k:[]}; for(let b=0;b<4;b++) for(let a=0;a<4;a++){ const k={x:x+(a+.5)*KA,z:z+(b+.5)*KA,x0:x+a*KA,z0:z+b*KA,fein:null,mitte:netz(gitter(x+a*KA,z+b*KA,10,16,hoehe,5),grobMat)}; g.k.push(k); kacheln.push(k); } gross.push(g); }
  const F=1280,W=128; for(let z=WELT.z0-4*F;z<WELT.z1+4*F;z+=F) for(let x=WELT.x0-4*F;x<WELT.x1+4*F;x+=F){ if(x>=WELT.x0+W&&x+F+W<=WELT.x1&&z>=WELT.z0+W&&z+F+W<=WELT.z1) continue; const g=gitter(x,z,10,W,(x,z)=>hoehe(x,z)-(x>WELT.x0&&x<WELT.x1&&z>WELT.z0&&z<WELT.z1?3:0),0),I=[]; for(let k=0;k<10;k++) for(let i=0;i<10;i++){ const a0=x+i*W,b0=z+k*W; if(a0>=WELT.x0+W&&a0+2*W<=WELT.x1&&b0>=WELT.z0+W&&b0+2*W<=WELT.z1) continue; const a=k*11+i; I.push(a,a+11,a+1,a+1,a+11,a+12); } g.setIndex(I); if(I.length){ const m=netz(g,grobMat); m.receiveShadow=false; m.visible=true; } } }
export function gelaendeStufe(p,alles=false){ kartenTakt(p,alles); let bau=alles?99:1; for(const g of gross){ const d=Math.hypot(Math.max(0,Math.abs(g.x-p.x)-GR/2),Math.max(0,Math.abs(g.z-p.z)-GR/2)),nah=d<900+p.y; g.fern.visible=!nah; for(const k of g.k){ const e=nah?Math.hypot(Math.max(0,Math.abs(k.x-p.x)-KA/2),Math.max(0,Math.abs(k.z-p.z)-KA/2)):1e9; if(e<190&&!k.fein&&bau>0){ bau--; k.fein=netz(gitter(k.x0,k.z0,40,4,hoehe,1.5),matFuer(k)); } else if(k.fein&&e>420){ k.fein.geometry.dispose(); S0.remove(k.fein); k.fein=null; } const f=!!k.fein&&e<260; if(k.fein) k.fein.visible=f; k.mitte.visible=nah&&!f; } } }
export function wasserBauen(S){ const mat=wasserMaterial(); for(const [p,y] of seen){ const s=new THREE.Shape(p.map(q=>new THREE.Vector2(q[0],-q[1]))),g=new THREE.ShapeGeometry(s); g.rotateX(-Math.PI/2); const m=new THREE.Mesh(g,mat); m.position.y=y; m.renderOrder=1; m.receiveShadow=true; S.add(m); } }

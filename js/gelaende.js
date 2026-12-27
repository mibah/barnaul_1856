// Hoehenmodell, Bodenkarte, Gelaendekacheln, Wasser
import * as THREE from 'three';
import {WELT,OB,TEICH,A,teich,damm,berg,hohlweg,strassen,plaetze,bloecke,schraeg,werk,barnaulka,nordkanal,ob,friedhof,sTeich,sBerg,sOb,flussAn,abstandLinie,innen} from './plan.js';
import {uni,bodenMaterial,wasserMaterial} from './material.js';
const ss=(a,b,x)=>{ x=(x-a)/(b-a); x=x<0?0:x>1?1:x; return x*x*(3-2*x); };
const h2=(x,z)=>{ let n=Math.imul(x,374761393)+Math.imul(z,668265263)|0; n=Math.imul(n^n>>>13,1274126177); return ((n^n>>>16)>>>0)/4294967296; };
export function rausch(x,z){ const i=Math.floor(x),k=Math.floor(z),f=x-i,g=z-k,u=f*f*(3-2*f),v=g*g*(3-2*g); return (h2(i,k)*(1-u)+h2(i+1,k)*u)*(1-v)+(h2(i,k+1)*(1-u)+h2(i+1,k+1)*u)*v; }
const fbm=(x,z)=>rausch(x,z)*.55+rausch(x*2.1+7,z*2.1)*.3+rausch(x*4.3,z*4.3+3)*.15;
export const ebenen=[];      // eingeebnete Bauplaetze {x,z,w,d,r,h}
export function ebene(x,z,w,d,r=0,h=null,rand=6){ ebenen.push({x,z,w:w/2,d:d/2,c:Math.cos(r),s:Math.sin(r),h,rand}); }

export function roh(x,z){
  // Stadtterrasse, nach Nordwesten leicht ansteigend; das Werk liegt hinter dem Damm tiefer
  let y=z<59?9.5+.0105*(59-z):x>420?9.5-4.2*ss(59,380,z):x>-40?9.5-(ss(62,135,z)*3.9+ss(135,420,z)*.6)*ss(-40,0,x):10.1;
  if(x>380&&x<470&&z>59){ const k=ss(380,470,x); const a=9.5-(ss(62,135,z)*3.9+ss(135,420,z)*.6); y=a+(9.5-4.2*ss(59,380,z)-a)*k; }
  if(x>900) y-=1.6*ss(900,1300,x)*ss(200,-200,-z+200);
  y+=(fbm(x*.013,z*.013)-.5)*1.1+(rausch(x*.11,z*.11)-.5)*.10;
  // Berg
  if(z>520){ const b=sBerg(x,z)+(fbm(x*.021,z*.021)-.5)*52; if(b>0){ let k=ss(0,62,b); const top=33+7*fbm(x*.004+3,z*.004)+ (fbm(x*.03,z*.03)-.5)*3; y=y+(top-y)*k; }
    const [d,i,t]=abstandLinie(hohlweg,x,z); if(d<60){ const hw=hohlweg[i][2]+(hohlweg[i+1][2]-hohlweg[i][2])*t; const g=hw+Math.max(0,d-6)*.62; y=Math.min(y,g); if(d<16) y=y+(hw+Math.max(0,d-6)*.35-y)*(1-ss(5,16,d)); } }
  // Teich
  const t=x<120?sTeich(x,z):1e3; if(t<26){ const u=t<0?TEICH-.25-Math.min(3.4,-t*.16):TEICH-.25+Math.min(t*.30,8); if(t<0) y=u; else y=Math.min(y,u+Math.max(0,t-6)*.45),y=Math.max(y,TEICH+.35*ss(0,4,t)); }
  // Damm
  if(x<60&&x>-110){ const d=abstandLinie(damm,x,z)[0]; if(d<40){ const g=10.5-Math.max(0,d-12.5)*.47; if(t>-.5||d<13) y=Math.max(y,Math.min(g,t<3?TEICH-.2+Math.max(0,t+3)*.42:99)); } }
  // Barnaulka und Nordkanal
  if(x>0&&z>30){ for(const p of [barnaulka,nordkanal]){ const [d,w,h]=flussAn(p,x,z); if(d<w+40){ const g=h-1.3+Math.max(0,d-w+2.2)*(p===nordkanal?1.1:.55); y=Math.min(y,g); } } }
  // Ob
  const o=sOb(x,z); if(o<130){ const ost=x>1500||z>1100&&x>1250; if(o<=0) y=OB-.2-Math.min(4,-o*.09); else if(innenOst(x,z)) y=Math.min(OB+.05+o*.05,1.4+1.8*fbm(x*.01,z*.01)); else y=Math.min(y,OB-.05+o*.075+Math.max(0,o-12)*.42); } else if(innenOst(x,z)) y=1.6+2.4*fbm(x*.006,z*.006);
  return y;
}
const ostGrenze=[...ob.slice(ob.length/2|0)];
function innenOst(x,z){ // jenseits des Ostufers
  for(let i=18;i<ob.length-1;i++){ const a=ob[i],b=ob[i+1]; if((z<=a[1]&&z>=b[1])){ const t=(z-a[1])/(b[1]-a[1]); return x>a[0]+(b[0]-a[0])*t; } } return x>2300; }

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
    const y=hoehe(x,z),n=rausch(x*.05,z*.05);
    if(y<2.0) { const s=ss(1.9,.4,y); F[q+3]=s; F[q+1]*=1-s; }
    if(x<120&&z>100&&z<960){ const t=sTeich(x,z); if(t<7&&t>-20){ const s=ss(7,2,t)*.8; F[q+3]=Math.max(F[q+3],s); F[q+1]*=1-s; } } }
  const flaeche=(x0,z0,x1,z1,f)=>{ for(let k=Math.max(0,Math.floor((z0-WELT.z0)/T));k<Math.min(TZ,(z1-WELT.z0)/T);k++) for(let i=Math.max(0,Math.floor((x0-WELT.x0)/T));i<Math.min(TX,(x1-WELT.x0)/T);i++) f((k*TX+i)*4,WELT.x0+(i+.5)*T,WELT.z0+(k+.5)*T); };
  for(const b of bloecke) flaeche(...A(b[0],b[2]),...A(b[1],b[3]),(q,x,z)=>{ const n=rausch(x*.09,z*.09); F[q]=Math.max(F[q],.55*ss(.42,.7,n)); F[q+1]=Math.min(F[q+1],.95-.55*ss(.45,.75,n)); });
  for(const p of plaetze) flaeche(p.x0,p.z0,p.x1,p.z1,(q,x,z)=>{ const n=fbm(x*.035,z*.035); const r=ss(.40,.58,n); F[q]=Math.max(F[q],.25+.7*r); F[q+1]=.75*(1-r); });
  flaeche(werk.x0+8,werk.z0,werk.x1,werk.z1,(q,x,z)=>{ const n=fbm(x*.04,z*.04); if(F[q+3]<.5){ F[q]=.75+.25*n; F[q+1]=.38*ss(.6,.35,n); F[q+2]=.5*ss(.3,.7,n)*ss(120,260,z); } });
  for(const s of strassen){ const x=s.achse==='x',hb=s.b/2; flaeche(x?s.von:s.c-hb-3,x?s.c-hb-3:s.von,x?s.bis:s.c+hb+3,x?s.c+hb+3:s.bis,(q,px,pz)=>{ const l=(x?pz:px)-s.c+(rausch(px*.03,pz*.03)-.5)*3,a=Math.abs(l),n=rausch(px*.12,pz*.12); if(hoehe(px,pz)<2.2) return;
      const w=ss(hb*.98,hb*.55,a+(n-.5)*4); F[q]=Math.max(F[q],w); F[q+1]=Math.min(F[q+1],1-w*.97); if(F[q+3]<.5) F[q+3]=Math.max(F[q+3],w*.45*ss(.35,.8,rausch(px*.021+5,pz*.021)));
      const g=ss(8,3,a)*.9; const alt=spur[q+1]; if(alt>30&&g>.1){ spur[q+1]=0; } else if(g*255>alt){ spur[q]=128+Math.max(-127,Math.min(127,l*8)); spur[q+1]=g*255; spur[q+2]=x?0:255; } }); }
  { const x0=-80,x1=60; flaeche(-140,90,80,770,(q,x,z)=>{ const d=abstandLinie(damm,x,z)[0]; const w=ss(7,3,d); F[q]=Math.max(F[q],w); F[q+1]=Math.min(F[q+1],1-w); }); }
  flaeche(150,720,460,1300,(q,x,z)=>{ const d=abstandLinie(hohlweg,x,z)[0],w=ss(7,3,d); F[q]=Math.max(F[q],w); F[q+1]=Math.min(F[q+1],1-w); });
  for(const [x,z,r] of kohle) flaeche(x-r-4,z-r-4,x+r+4,z+r+4,(q,px,pz)=>{ const w=ss(r+4,r-1,Math.hypot(px-x,pz-z)+(rausch(px*.3,pz*.3)-.5)*4); F[q+2]=Math.max(F[q+2],w); F[q+1]*=1-w; });
  // steile Haenge: nackte Erde
  for(let k=1;k<TZ-1;k++) for(let i=1;i<TX-1;i++){ const x=WELT.x0+(i+.5)*T,z=WELT.z0+(k+.5)*T; if(z<700&&x<1200) continue; const g=Math.hypot(hoehe(x+3,z)-hoehe(x-3,z),hoehe(x,z+3)-hoehe(x,z-3))/6; if(g>.42){ const w=ss(.42,.72,g+(rausch(x*.1,z*.1)-.5)*.2),q=(k*TX+i)*4; F[q+1]*=1-w*.85; F[q]=Math.max(F[q],w*.6); F[q+3]=Math.max(F[q+3],w*.4); } }
  for(const g of gaerten) flaeche(g.x-14,g.z-14,g.x+14,g.z+14,(q,px,pz)=>{ const dx=px-g.x,dz=pz-g.z,lx=Math.abs(dx*g.c-dz*g.s),lz=Math.abs(dx*g.s+dz*g.c); if(lx<g.w/2&&lz<g.d/2){ F[q+1]*=.25; F[q]=.35; F[q+2]=.38; } });
  for(let i=0;i<F.length;i++) boden[i]=Math.max(0,Math.min(255,F[i]*255));
  const tx=(d)=>{ const t=new THREE.DataTexture(d,TX,TZ,THREE.RGBAFormat); t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true; t.needsUpdate=true; return t; };
  uni.uBoden.value=tx(boden); const sp=tx(spur); sp.minFilter=THREE.LinearFilter; sp.generateMipmaps=false; uni.uSpur.value=sp;
  const ht=new THREE.DataTexture(H,NX,NZ,THREE.RedFormat,THREE.FloatType); ht.needsUpdate=true; uni.uHoehe.value=ht;
  uni.uWelt.value.set(WELT.x0,WELT.z0,WELT.x1-WELT.x0,WELT.z1-WELT.z0);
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
  form(teich,TEICH); form(ob,OB);
  for(const p of [barnaulka,nordkanal]){ const P=[],I=[]; p.forEach((a,i)=>{ const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)]; let tx=b[0]-c[0],tz=b[1]-c[1]; const l=Math.hypot(tx,tz); tx/=l;tz/=l; const w=a[2]+3; P.push(a[0]-tz*w,a[3],a[1]+tx*w,a[0]+tz*w,a[3],a[1]-tx*w); if(i){ const q=i*2; I.push(q-2,q,q-1,q-1,q,q+1); } });
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(P.length/3*2).fill(0),2)); g.setIndex(I); const m=new THREE.Mesh(g,mat); m.receiveShadow=true; m.renderOrder=1; S.add(m); }
}
export function wasserBei(x,z){ let w=-99; if(x<100&&z>90&&innen(teich,x,z)) w=TEICH; if(x>600&&innen(ob,x,z)) w=OB; for(const p of [barnaulka,nordkanal]){ const [d,b,h]=flussAn(p,x,z); if(d<b+1&&hoehe(x,z)<h) w=Math.max(w,h); } return w; }

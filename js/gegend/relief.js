// Steppe im Osten, Sandruecken des Bandwaldes im Westen, Teiche und feuchte Senken. Alle Masse aus plan.js
import {teiche,salze,ellipse,imWald,wege,felder,friedhoefe,plaetze,huegel,breit,blank,gefaelle,SALZ,abstandLinie} from './plan.js';
import {ss,rausch,fbm} from '../rausch.js';
import {hoehe} from '../gelaende.js';
import {hoefe} from './haeuser.js';
const kreis=(e,k)=>Array.from({length:36},(_,i)=>{ const w=i/36*Math.PI*2; return [e.x+Math.cos(w)*e.a*k,e.z+Math.sin(w)*e.b*k]; });
export const seen=[...teiche.map(t=>[kreis(t,1.25),t.h]),...salze.map(s=>[kreis(s,1.0),SALZ])], baeche=[];
export function roh(x,z){ let y=13+(fbm(x*.0036+3,z*.0036)-.5)*4.2+(fbm(x*.02,z*.02)-.5)*.7+(rausch(x*.13,z*.13)-.5)*.07+gefaelle(x,z);
  const w=imWald(x,z); if(w>-70){ const k=ss(-70,120,w); y+=k*(1.5+8*Math.pow(fbm(x*.0085+9,z*.0065),1.4)+2.2*(fbm(x*.03,z*.024)-.5)); }
  for(const [hx,hz,hh,hb] of huegel){ if(z>hz+190||z<hz-190) continue; const m=Math.hypot(x-hx,z-hz); if(m<190) y+=hh*Math.exp(-m*m/hb); }
  for(const e of teiche){ if(Math.abs(z-e.z)>e.b*4) continue; const t=ellipse(e,x,z),TEICH=e.h; if(t<4){ y+=(TEICH+.75-y)*(1-ss(1.5,4,t)); if(t<1.5) y=Math.min(y,TEICH+.75-1.05*(1-ss(.9,1.5,t))-1.5*(1-ss(.2,1.05,t))); } }
  for(const e of salze){ if(Math.abs(z-e.z)>e.b*1.7) continue; const s=ellipse(e,x,z); if(s<1.7){ const g=SALZ+(fbm(x*.012,z*.012)-.56)*2.2; y+=(g-y)*(1-ss(.75,1.7,s)); } }
  return y; }
export const wasserBei=(x,z)=>{ for(const e of teiche) if(ellipse(e,x,z)<1.2) return e.h; for(const e of salze) if(ellipse(e,x,z)<.98) return SALZ; return -99; };
export function grund(x,z,F,q){ const n=fbm(x*.03,z*.03),w=imWald(x,z); F[q+1]=.98-.34*ss(.5,.74,n); F[q]=.12*ss(.55,.75,n);
  if(w>-12){ const k=ss(-12,30,w),l=fbm(x*.05+4,z*.05); F[q+3]=k*(.24+.5*ss(.45,.7,l)); F[q+1]*=1-k*(.35+.4*ss(.4,.65,l)); }
  for(const e of teiche){ const t=ellipse(e,x,z); if(t<1.6){ const k=ss(1.45,1.0,t+(n-.5)*.4); F[q]=Math.max(F[q],k); F[q+1]*=1-k; F[q+2]=.3*k; } }
  for(const e of salze) if(ellipse(e,x,z)<1.25){ const k=ss(SALZ+1.1,SALZ+.15,hoehe(x,z)); F[q+3]=Math.max(F[q+3],k*.95); F[q+1]*=1-k; } }
// malt ein Kartenstueck; yield gibt zwischendurch an das Bild ab. beruehrt(x0,z0,x1,z1): liegt das im Stueck?
export function* bodenMalen({flaeche,F,spur,feld,beruehrt}){
  for(const p of plaetze) flaeche(p.x0,p.z0,p.x1,p.z1,(q,x,z)=>{ const k=ss(.36,.6,fbm(x*.06,z*.06)); F[q]=Math.max(F[q],.8*k); F[q+1]=Math.min(F[q+1],1-.85*k); });
  // Dorfstrasse: festgefahrene Mitte, an den Raendern niedergetretenes Gras
  for(const g of breit) for(let i=0;i<g.p.length-1;i++){ const a=g.p[i],b=g.p[i+1],L=[a,b],R=g.b; if(!beruehrt(Math.min(a[0],b[0])-R,Math.min(a[1],b[1])-R,Math.max(a[0],b[0])+R,Math.max(a[1],b[1])+R)) continue; yield; const k0=R/15,lx=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/lx,uz=(b[1]-a[1])/lx; flaeche(Math.min(a[0],b[0])-R,Math.min(a[1],b[1])-R,Math.max(a[0],b[0])+R,Math.max(a[1],b[1])+R,(q,x,z)=>{ const u=(x-a[0])*ux+(z-a[1])*uz,d=abstandLinie(L,x,z)[0]+(rausch(x*.1,z*.1)-.5)*5,e=(i?1:ss(0,35,u))*(i<g.p.length-2?1:1-ss(lx-50,lx,u)); const k=ss(9.5*k0,3.5*k0,d)*e*(.55+.45*ss(.3,.55,rausch(x*.07+3,z*.05))); F[q]=Math.max(F[q],k); F[q+1]=Math.min(F[q+1],1-k*.9); }); }
  // Hoefe: blanke Erde um Haus und Stall
  let nr=0; for(const h of hoefe){ if(!beruehrt(h.x-75,h.z-75,h.x+75,h.z+75)) continue; if(++nr%12===0) yield; flaeche(h.cx-48,h.cz-48,h.cx+48,h.cz+48,(q,x,z)=>{ const dx=x-h.x,dz=z-h.z,u=dx*h.c-dz*h.s,v=dx*h.s+dz*h.c; if(Math.abs(u)>h.b/2||v>2||v<-h.t) return; const k=ss(.30,.62,fbm(x*.08,z*.08)+.28*ss(-h.t,-8,v)); F[q]=Math.max(F[q],.85*k); F[q+1]=Math.min(F[q+1],1-.8*k); }); }
  for(const f of felder){ if(!beruehrt(f.x0,f.z0,f.x1,f.z1)) continue; yield; flaeche(f.x0-3,f.z0-3,f.x1+3,f.z1+3,(q,x,z)=>{ const r=(rausch(x*.09,z*.09)-.5)*3,i=Math.min(x-f.x0,f.x1-x,z-f.z0,f.z1-z)+r; if(i<0) return; const g=q; F[q+1]=f.art==='stoppel'?.2:.12; F[q]=.5; F[q+3]=0; F[q+2]=0; feld[g+({weizen:0,sonne:1,stoppel:2}[f.art])]=255; }); }
  for(const w of wege) for(let i=0;i<w.p.length-1;i++){ const a=w.p[i],b=w.p[i+1],R=w.b/2+7,L=[a,b]; if(!beruehrt(Math.min(a[0],b[0])-R,Math.min(a[1],b[1])-R,Math.max(a[0],b[0])+R,Math.max(a[1],b[1])+R)) continue; yield; const lx=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/lx,nz=(b[0]-a[0])/lx,quer=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1]); flaeche(Math.min(a[0],b[0])-R,Math.min(a[1],b[1])-R,Math.max(a[0],b[0])+R,Math.max(a[1],b[1])+R,(q,x,z)=>{ const d=abstandLinie(L,x,z)[0]; if(d>R) return; const l=(x-a[0])*nx+(z-a[1])*nz,k=ss(w.b*.75,w.b*.3,d+(rausch(x*.12,z*.12)-.5)*2.2)*Math.min(1,w.s+.25); F[q]=Math.max(F[q],k); F[q+1]=Math.min(F[q+1],1-k*.93); for(let j=0;j<3;j++) if(d<w.b*.7+1) feld[q+j]=0;
      const g=ss(7,3.4,d)*w.s*.95*255; if(g>spur[q+1]){ spur[q]=128+Math.max(-127,Math.min(127,l*8)); spur[q+1]=g; spur[q+2]=quer?0:255; } }); }
  for(const f of friedhoefe) flaeche(f.x-f.w/2,f.z-f.d/2,f.x+f.w/2,f.z+f.d/2,(q)=>{ F[q+1]=Math.max(F[q+1],.8); });
  // Lehmgrube und Dreschplatz
  for(const [x0,z0,r,dunkel] of blank) flaeche(x0-r,z0-r,x0+r,z0+r,(q,x,z)=>{ const k=ss(r,r*.7,Math.hypot(x-x0,z-z0)+(rausch(x*.2,z*.2)-.5)*5); F[q]=Math.max(F[q],k); F[q+1]*=1-k; if(dunkel) F[q+2]=Math.max(F[q+2],k*.18); });
  // Sonnenblumenstreifen am Rand der Gemuesegaerten
  for(const h of hoefe) if(h.garten&&beruehrt(h.garten.x-30,h.garten.z-30,h.garten.x+30,h.garten.z+30)){ const g=h.garten; if(++nr%16===0) yield; flaeche(g.x-22,g.z-22,g.x+22,g.z+22,(q,x,z)=>{ const dx=x-g.x,dz=z-g.z,u=dx*g.c-dz*g.s,v=dx*g.s+dz*g.c; if(Math.abs(u)<g.w/2&&Math.abs(v)<g.d/2){ if(u>g.w/2-3.2) feld[q+1]=255; else feld[q+3]=255; } }); } }

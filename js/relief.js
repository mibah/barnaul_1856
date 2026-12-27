// Barnaul: Gelaendeform, Bodenkarte und Gewaesser
import {WELT,OB,TEICH,A,teich,damm,berg,hohlweg,strassen,plaetze,bloecke,schraeg,werk,barnaulka,nordkanal,ob,friedhof,sTeich,sBerg,sOb,flussAn,abstandLinie,innen} from './plan.js';
import {ss,rausch,fbm} from './rausch.js';
import {hoehe} from './gelaende.js';
export const seen=[[teich,TEICH],[ob,OB]], baeche=[barnaulka,nordkanal];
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

// Grundton je Bodenpunkt
export function grund(x,z,F,q){
    const y=hoehe(x,z),n=rausch(x*.05,z*.05);
    if(y<2.0) { const s=ss(1.9,.4,y); F[q+3]=s; F[q+1]*=1-s; }
    if(x<120&&z>100&&z<960){ const t=sTeich(x,z); if(t<7&&t>-20){ const s=ss(7,2,t)*.8; F[q+3]=Math.max(F[q+3],s); F[q+1]*=1-s; } } }
export function bodenMalen({flaeche,F,spur,TX,TZ,T}){
  for(const b of bloecke) flaeche(...A(b[0],b[2]),...A(b[1],b[3]),(q,x,z)=>{ const n=rausch(x*.09,z*.09); F[q]=Math.max(F[q],.55*ss(.42,.7,n)); F[q+1]=Math.min(F[q+1],.95-.55*ss(.45,.75,n)); });
  for(const p of plaetze) flaeche(p.x0,p.z0,p.x1,p.z1,(q,x,z)=>{ const n=fbm(x*.035,z*.035); const r=ss(.40,.58,n); F[q]=Math.max(F[q],.25+.7*r); F[q+1]=.75*(1-r); });
  flaeche(werk.x0+8,werk.z0,werk.x1,werk.z1,(q,x,z)=>{ const n=fbm(x*.04,z*.04); if(F[q+3]<.5){ F[q]=.75+.25*n; F[q+1]=.38*ss(.6,.35,n); F[q+2]=.5*ss(.3,.7,n)*ss(120,260,z); } });
  for(const s of strassen){ const x=s.achse==='x',hb=s.b/2; flaeche(x?s.von:s.c-hb-3,x?s.c-hb-3:s.von,x?s.bis:s.c+hb+3,x?s.c+hb+3:s.bis,(q,px,pz)=>{ const l=(x?pz:px)-s.c+(rausch(px*.03,pz*.03)-.5)*3,a=Math.abs(l),n=rausch(px*.12,pz*.12); if(hoehe(px,pz)<2.2) return;
      const w=ss(hb*.98,hb*.55,a+(n-.5)*4); F[q]=Math.max(F[q],w); F[q+1]=Math.min(F[q+1],1-w*.97); if(F[q+3]<.5) F[q+3]=Math.max(F[q+3],w*.45*ss(.35,.8,rausch(px*.021+5,pz*.021)));
      const g=ss(8,3,a)*.9; const alt=spur[q+1]; if(alt>30&&g>.1){ spur[q+1]=0; } else if(g*255>alt){ spur[q]=128+Math.max(-127,Math.min(127,l*8)); spur[q+1]=g*255; spur[q+2]=x?0:255; } }); }
  { const x0=-80,x1=60; flaeche(-140,90,80,770,(q,x,z)=>{ const d=abstandLinie(damm,x,z)[0]; const w=ss(7,3,d); F[q]=Math.max(F[q],w); F[q+1]=Math.min(F[q+1],1-w); }); }
  flaeche(150,720,460,1300,(q,x,z)=>{ const d=abstandLinie(hohlweg,x,z)[0],w=ss(7,3,d); F[q]=Math.max(F[q],w); F[q+1]=Math.min(F[q+1],1-w); });
  // steile Haenge: nackte Erde
  for(let k=1;k<TZ-1;k++) for(let i=1;i<TX-1;i++){ const x=WELT.x0+(i+.5)*T,z=WELT.z0+(k+.5)*T; if(z<700&&x<1200) continue; const g=Math.hypot(hoehe(x+3,z)-hoehe(x-3,z),hoehe(x,z+3)-hoehe(x,z-3))/6; if(g>.42){ const w=ss(.42,.72,g+(rausch(x*.1,z*.1)-.5)*.2),q=(k*TX+i)*4; F[q+1]*=1-w*.85; F[q]=Math.max(F[q],w*.6); F[q+3]=Math.max(F[q+3],w*.4); } }
}
export function wasserBei(x,z){ let w=-99; if(x<100&&z>90&&innen(teich,x,z)) w=TEICH; if(x>600&&innen(ob,x,z)) w=OB; for(const p of [barnaulka,nordkanal]){ const [d,b,h]=flussAn(p,x,z); if(d<b+1&&hoehe(x,z)<h) w=Math.max(w,h); } return w; }

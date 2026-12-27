// Laptew Log 1928: Markttag am Sonntag, dem 5. August. Figuren aus Borisowka, dazu Verkaeufer, Priester, Lehrerin, Feldscher, Maschinist
import {person} from '../figuren.js';
import {TYP as GRUND} from '../borisowka/leute.js';
import {teich,friedhof,DAMPF,MUEHLEN,SCHMIEDEN,zufall} from './plan.js';
const H2=Math.PI/2,B=(c,l)=>Object.assign([...c],{l});
export const TYP=()=>[...GRUND(),
 person({rock:[.40,.44,.50],hose:[.18,.18,.20],schuerze:true,bart:B([.30,.20,.12],.35),muetze:'kartus',mc:[.20,.20,.24]}),                                   // Verkaeufer der Genossenschaft
 person({rock:[.055,.055,.065],lang:.06,kreuz:true,bart:B([.50,.46,.40],1.7),haar:[.46,.42,.36],muetze:'skufia'}),                                            // Priester
 person({frau:1,rock:[.20,.20,.26],hemd:[.88,.87,.83],tuch:[.26,.16,.09]}),                                                                                    // Lehrerin mit Bubikopf
 person({rock:[.92,.92,.89],lang:.55,hose:[.20,.20,.22],bart:B([.34,.24,.15],.4),haar:[.34,.24,.15],tasche:true}),                                             // Feldscher
 person({rock:[.18,.19,.22],hose:[.14,.14,.16],guertel:[.2,.12,.07],bart:B([.12,.09,.07],.4),haar:[.12,.09,.07],muetze:'kartus',mc:[.08,.08,.09],hammer:true})]; // Maschinist
// arbeitet im Rahmen von Laptew Log; steh, gruppe, karren und hoehe rechnen den Versatz ein
export function aufstellen({O,q,steh,gruppe,karren,hoehe,hoefe,dx,dz}){ const h=O.haus,im=(t,lx,lz,r,a,b)=>{ const p=h.W(lx,h.h.sockel,lz); steh(t,p[0]-dx,p[2]-dz,h.r+r,a,b,p[1]); }; const wagen=(t,x,z,r)=>karren.push({t,x,z,r,gespann:true,fest:true,ph:0,y:hoehe(x,z)});
  im(6,-h.k*1.25,2.35,h.k*2.4,-.3,-.5); im(4,h.k*.62,3.6,h.k*1.5,-.9,-.7); im(8,-h.k*.55,.85,h.k*.2,-.9,-.9);
  // Markt: hinter jedem Stand ein Verkaeufer, davor Kunden
  O.staende.forEach(([x,z,r],i)=>{ const s=r?-1:1; steh([4,0,15,5,9,1,10,0][i%8],x+(q()-.5),z-s*.55,r,-.5,-.6); const n=1+(q()*2.4|0); for(let k=0;k<n;k++) steh([0,4,5,1,7,6,8,0][(i*3+k*5)%8],x-1+k*1.05+(q()-.5)*.3,z+s*(1.75+q()*.5),r+Math.PI+(q()-.5)*.6,-(q()<.4?.7:.1),-(q()<.3?.8:.1)); });
  gruppe(112,581,[0,1,0],1.1); gruppe(96,585,[4,6,5],1); gruppe(184,559,[9,0],.9); gruppe(142,557,[7,8,7],.9); gruppe(60,500,[3,0,1,2],1.3); gruppe(34,566,[4,5],1); gruppe(196,520,[5,4],.9); gruppe(128,584,[5,8,4],.9); gruppe(76,580,[0,0],.9);
  wagen(0,148,572,.2); wagen(1,154,572.5,-.05); wagen(1,173,572,-.15); wagen(2,179,573,.1); wagen(0,190,575,.35);
  steh(3,44,481.5,.2,-.1,-.2); steh(2,49,481.8,-.4,-.1,-.5); steh(15,82,480.6,0,-.4,-.3); gruppe(86,484,[4,6],.9); steh(0,118,481,-.5); steh(18,198.8,536.6,-H2,-.1,-.1); steh(6,196.8,538,1.8,-.4,-.1); gruppe(196,504,[7,8],.8);
  steh(17,70,719.4,Math.PI,-.2,-.6); for(let i=0;i<6;i++) steh(i%2?7:8,65+i*2+(q()-.5),714-(i%3),(q()-.5)*.6,-.1,-(q()<.3?1.6:.1)); steh(2,O.denkmal.x-2.9,O.denkmal.z+.4,H2,-.05,-.05); steh(1,O.denkmal.x-3.1,O.denkmal.z-1.1,H2,-.2,-.5);
  // Kirche
  { const k=O.kirche,y=k.y+.6,in_=(t,x,z,r,a,b)=>steh(t,k.x+x,k.z+z,r,a,b,y); in_(16,6.2,0,-H2,-.7,-.7); in_(6,2.2,-1.9,H2,-.5,-.5); in_(4,1.1,-2.8,H2,-.4,-1.0); in_(1,1.8,2.1,H2,-.3,-.9); in_(6,.4,3.1,H2,-.5,-.5); in_(8,1.0,-1.2,H2,-.3,-.3); gruppe(k.x-19,k.z+4,[6,4],.9); }
  for(const [x,z,r] of SCHMIEDEN){ const s=Math.sin(r),c=Math.cos(r); steh(11,x+s*.75+c*.6,z+c*.75-s*.6,r+Math.PI,-.35,-1.25); if(q()<.8) steh(0,x+s*4.6,z+c*4.6,r+Math.PI,-.1,-.4); }
  DAMPF.forEach(([x,z,r],i)=>{ const V=(u,o)=>[x+u*Math.cos(r)+o*Math.sin(r),z-u*Math.sin(r)+o*Math.cos(r)]; let p=V(-4.6,8.4); steh(13,...p,r+.3,-.2,-.2); p=V(9.5,6); steh(19,...p,r,-.1,-.5); p=V(-1.2,10); steh(0,...p,r+Math.PI,-.8,-.7); p=V(-2.4,10.6); steh(0,...p,r+2.6,-.1,-.1); wagen(1,...V(3.5,11.5),r+1.4); wagen(i?2:0,...V(-8,13),r+1.8); });
  MUEHLEN.forEach(([x,z,r],i)=>{ const b=(u,o)=>[x-Math.sin(r)*o+Math.cos(r)*u,z-Math.cos(r)*o-Math.sin(r)*u]; steh(13,...b(2.6,5.6),r+2.5,-.2,-.2); if(i%2===0) wagen(1,...b(7,3),r+.5); });
  steh(5,O.steg[0],O.steg[1]-.4,H2*-1,-.8,-.8,O.steg[2]); steh(4,O.steg[0]+1.6,O.steg[1]+.5,-H2+.5,-.7,-.9,O.steg[2]); steh(6,friedhof.x+6,friedhof.z-4,-1.4,-.4,-.4); steh(1,friedhof.x-9,friedhof.z+6,1.2); gruppe(330,589,[4,15,5],1.1); wagen(1,342,588,1.2);
  steh(12,-560,470,.9,-.1,-.7); steh(7,-548,482,-1.7); gruppe(700,-1290,[0,7],1); wagen(0,676,-1240,.05);
  // Gespraeche vor den Haustoren, ueber das ganze Dorf verteilt
  const g=zufall(55); for(const o of hoefe) if(g()<.085){ const [x,z]=o.X((g()-.5)*10,3.6+g()*1.5); gruppe(x-dx,z-dz,[[4,6],[0,1],[5,4,8],[7,7],[0,0],[6,6,1],[8,7]][g()*7|0],.85); } }
export function TIERE({q,hoefe,dx,dz}){ const l=[],w=(art,x,z,R=6,o={})=>l.push({art,x,z,R,...o}),s=(art,x,z,...r)=>w(art,x+dx,z+dz,...r); for(let i=0;i<38;i++) s(i%3?'kuh':'kuh2',-570+(q()-.5)*90,500+(q()-.5)*90,30,{unruhe:.25,g:i%9===8?.62:1}); for(let i=0;i<60;i++) s('schaf',-560+(q()-.5)*80,610+(q()-.5)*60,20,{unruhe:.3,g:i%6===5?.6:1}); s('kamel',188,563,2.5,{unruhe:.05}); s('kamel',192,566,2.5,{unruhe:.05});
  for(const h of hoefe){ const X=(u,v)=>h.X(u,v),n=1+(q()*4|0); for(let i=0;i<n;i++){ const p=X((q()-.5)*(h.b-10)-h.seite*4,-h.d*.5-4-q()*12); w(q()<.62?'huhn':'huhnw',p[0],p[1],6,{unruhe:.55}); } if(h.nr%5===0){ const p=X(-h.seite*(h.b/2-6),-6); w('hund',p[0],p[1],5,{unruhe:.35}); } if(h.nr%6===1){ const p=X(-h.seite*4,-h.t*.62-8); w('pferd',p[0],p[1],5,{unruhe:.12}); } if(h.nr%9===2){ const p=X(h.seite*3,-h.t*.62-7); w('kuh',p[0],p[1],5,{unruhe:.12}); } }
  for(let i=0;i<16;i++) s('gans',teich.x+(q()-.5)*30,teich.z-104+(q()-.5)*14,12,{unruhe:.4}); for(let i=0;i<8;i++) s('gans',9+(q()-.5)*5,330+(q()-.5)*8,8,{unruhe:.4}); for(let i=0;i<4;i++) s('hund',100+q()*50,580+q()*8,12,{unruhe:.6}); return l; }

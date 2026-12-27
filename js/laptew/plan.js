// Laptew Log (heute Rajon Uglowskoje, Region Altai) im August 1928: 810 Hoefe und 4.273 Einwohner in der Zaehlung von 1926.
// Strassen, Landstrasse, Waldrand und Friedhof: heutige OpenStreetMap-Karte (© OpenStreetMap contributors, ODbL), abgegriffen bei Zoom 15
// (3,22 m je Bildpunkt) und um 27,5 Grad gedreht, so dass die langen Strassen entlang Z laufen. Kleine Knicke sind begradigt.
// Angenommen: mittlere Strasse, Dorfplatz mit Kirche, See, Muehlen, Lage der einzelnen Hoefe.
import {zufall,abstandLinie,innen} from '../rausch.js';
export {zufall,abstandLinie,innen};
export const WELT={x0:-1120,x1:1120,z0:-1440,z1:3040};
export const OB=0, TEICH=12.0, SALZ=0;
export const teich={x:-282,z:712,a:44,b:92}, salz=null;
export const ellipse=(e,x,z)=>Math.hypot((x-e.x)/e.a,(z-e.z)/e.b);
export const waldrand=[[-760,-2600],[-815,-1321],[-923,-901],[-1092,-631],[-947,-179],[-905,217],[-759,741],[-980,910],[-1112,1201],[-874,1673],[-668,1929],[-827,2357],[-834,2797],[-682,3263],[-640,4800]];
export const imWald=(x,z)=>{ let i=0; while(i<waldrand.length-2&&z>waldrand[i+1][1]) i++; const a=waldrand[i],b=waldrand[i+1],t=Math.max(0,Math.min(1,(z-a[1])/(b[1]-a[1]))); return a[0]+(b[0]-a[0])*t-x; };
const KUSN=[[372,1262],[285,1470],[82,1484],[-51,1927],[-149,2331],[-267,2629],[-315,2880]], STEP=[[620,700],[640,984],[600,1130],[490,1417],[331,2172],[250,2640]], UNTEN=[[228,740],[280,868],[288,1075],[372,1262],[490,1417]];
export const TRAKT=[[600,-1560],[668,-1460],[682,-610],[718,-156],[882,613],[1022,1195],[1056,1540],[619,2167],[239,2693],[202,2832],[170,3060]];
const Q=(n,p,b,s=.7)=>({n,p,b,s});
export const wege=[Q('',[[0,-1330],[0,1040],[120,1290]],7,.9),Q('',[[-390,-1330],[-390,1260],[-420,1420]],7,.8),Q('',[[-195,-1240],[-195,900]],6,.6),Q('',[[226,-800],[226,740],...UNTEN.slice(1)],7,.8),Q('',[[472,-860],[472,372],[600,492],[660,600],...STEP],7,.8),Q('',KUSN,6,.8),
 Q('',[[-1090,560],[-810,516],[-640,452],[-390,449],[0,449],[226,449]],6,.8),Q('',[[-390,-4],[656,-4],[706,-60]],6,.7),Q('',[[-390,-620],[472,-620]],5,.5),Q('',[[226,574],[377,574],[520,600],[882,613]],7,.9),
 Q('',TRAKT,9,1),Q('',[[882,613],[1064,508],[1300,420]],7,.8),Q('',[[-655,430],[-655,452]],3,.2),Q('',[[-390,-700],[-545,-700]],3.5,.4),Q('',[[-390,1010],[-545,1010]],3.5,.4),Q('',[[718,150],[790,150]],3.5,.4),Q('',[[682,-560],[620,-560]],3.5,.4),Q('',[[682,-1000],[615,-1000]],3.5,.4),Q('',[[850,470],[790,470]],5,.7),Q('',[[1040,1350],[900,1350]],5,.7)];
const schraeg=(n,p,b=22)=>p.slice(1).map((e,i)=>{ const a=p[i],L=Math.hypot(e[0]-a[0],e[1]-a[1]); return {n,achse:'z',c:0,von:6,bis:L-6,b,s:L>140?.8:0,w:Math.atan2(e[0]-a[0],e[1]-a[1]),px:a[0],pz:a[1]}; });
export const strassen=[
 {n:'Kooperatiwnaja · Кооперативная улица',achse:'z',c:0,von:-1300,bis:1020,b:26,s:1},{n:'Borowaja · Боровая улица',achse:'z',c:-390,von:-1300,bis:1230,b:26,s:1},
 {n:'Mittlere Straße · Средняя улица',achse:'z',c:-195,von:-1210,bis:880,b:24,s:.8},{n:'Molodjoschnaja · Молодёжная улица',achse:'z',c:226,von:-780,bis:735,b:26,s:1},{n:'Ostseite · Восточная сторона',achse:'z',c:472,von:-840,bis:365,b:26,s:.8},
 {n:'Weg zum Wald · Дорога в бор',achse:'x',c:449,von:-620,bis:222,b:18,s:1},{n:'',achse:'x',c:-4,von:-388,bis:640,b:18,s:1},{n:'',achse:'x',c:-620,von:-388,bis:470,b:16,s:.6},
 ...schraeg('Stepnaja · Степная улица',STEP),...schraeg('Kusnetschnaja · Кузнечная улица',KUSN),...schraeg('',UNTEN),...schraeg('Landstraße · Тракт',TRAKT.slice(1,8),20)];
export const breit=[{p:[[0,-1340],[0,1040]],b:15},{p:[[-390,-1340],[-390,1260]],b:15},{p:[[-195,-1250],[-195,910]],b:13},{p:[[226,-810],[226,740],...UNTEN.slice(1)],b:15},{p:[[472,-870],[472,380]],b:15},{p:STEP,b:14},{p:KUSN,b:13}];
export const plaetze=[{n:'Dorfplatz · Базарная площадь',x0:14,x1:212,z0:462,z1:742}];
export const felder=[{art:'weizen',x0:760,z0:-1400,x1:1090,z1:-900},{art:'stoppel',x0:760,z0:-880,x1:1090,z1:-420},{art:'sonne',x0:800,z0:-400,x1:1090,z1:-140},{art:'weizen',x0:900,z0:-60,x1:1100,z1:440},{art:'weizen',x0:700,z0:700,x1:960,z1:1260},{art:'sonne',x0:690,z0:1400,x1:990,z1:1560},{art:'stoppel',x0:-760,z0:-560,x1:-500,z1:-90},{art:'weizen',x0:-760,z0:-60,x1:-500,z1:340},{art:'weizen',x0:-240,z0:1130,x1:40,z1:1400},{art:'weizen',x0:-560,z0:1500,x1:-160,z1:1880},{art:'stoppel',x0:760,z0:2200,x1:1090,z1:2900},{art:'weizen',x0:440,z0:2560,x1:740,z1:3000}];
export const friedhof={x:-655,z:400,w:62,d:46};       // heutiger Friedhof nahe am Wald
// ---- Besondere Bauten: Mitte, Drehung, Breite, Tiefe
const amWeg=(p,i,t,seite,ab)=>{ const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,nx=-uz*seite,nz=ux*seite; return [Math.round(a[0]+(b[0]-a[0])*t+nx*ab),Math.round(a[1]+(b[1]-a[1])*t+nz*ab),Math.atan2(-nx,-nz)]; };
const H=Math.PI/2;
export const KIRCHE=[112,628], SCHMIEDEN=[amWeg(KUSN,0,.5,1,17),amWeg(KUSN,1,.55,1,17),amWeg(KUSN,2,.5,-1,17),amWeg(KUSN,3,.55,1,17)], MUEHLEN=[[-565,-700,.6],[598,-1000,2.2],[600,-560,1.9],[810,150,2.4],[-565,1010,.9]], DAMPF=[[772,470,H],[880,1350,H]];
export const HAEUSER={sowjet:[44,474,0,9,10],laden:[82,474,0,8,9],kredit:[118,474,0,7,9],lawka:[205,505,-H,7,9],feldscher:[205,536,-H,7,9],schule:[70,726,Math.PI,20,9],lehrer:[118,727,Math.PI,7,9],butter:[330,600,Math.PI,13,8]};
export const MARKT=[108,566];
export const huegel=[...MUEHLEN.map(([x,z])=>[x,z,2.6,3600]),[KIRCHE[0],KIRCHE[1],.9,2600]];
export const blank=[...SCHMIEDEN.map(([x,z])=>[x,z,9,1]),...DAMPF.map(([x,z])=>[x,z,21,1]),[330,592,14,0],[MARKT[0],MARKT[1],46,0],[-300,1290,15,0],[-560,470,14,1]];
export const gefaelle=(x,z)=>-Math.max(0,x)*.0012;
export const ZAHL=810, BAUART=[.56,.93,.62,.62];
// Hofstellen beiderseits der Strassen; was sich ueberschneidet, auf Wegen, Platz oder Wasser liegt, entfaellt. Uebrig bleiben genau 810
export function grundstuecke(){ const l=[],q=zufall(1892); const linien=[wege[0].p.slice(0,2),wege[1].p.slice(0,2),wege[2].p,[[226,-800],[226,740],...UNTEN.slice(1)],[[472,-860],[472,372]],STEP,KUSN];
  const zonen=[[plaetze[0].x0-6,plaetze[0].z0-6,plaetze[0].x1+4,plaetze[0].z1+6],[300,560,360,625]], punkte=[...SCHMIEDEN,...MUEHLEN,...DAMPF].map(([x,z],i)=>[x,z,i<4?13:26]);
  const quer=[wege[6].p,wege[7].p,wege[8].p,wege[9].p,wege[10].p,[[600,492],[660,600],[620,700]],[[472,372],[600,492]],[[0,1040],[120,1290],[280,1500]],[[-390,1260],[-420,1420]]];
  const drin=(h,x,z,r)=>{ const dx=x-h.x,dz=z-h.z,u=dx*h.c-dz*h.s,v=dx*h.s+dz*h.c; return Math.abs(u)<h.b/2+r&&v<1&&v>-h.t-r; };
  const proben=h=>{ const o=[]; for(const u of [-.5,0,.5]) for(const v of [-.5,-h.t*.33,-h.t*.66,-h.t]) o.push([h.x+u*h.b*h.c+v*h.s,h.z-u*h.b*h.s+v*h.c]); return o; };
  const passt=h=>{ for(const [x,z] of proben(h)){ if(x<WELT.x0+40||x>WELT.x1-30||z<WELT.z0+30||z>WELT.z1-40||imWald(x,z)>-14||ellipse(teich,x,z)<1.28) return false; for(const y of zonen) if(x>y[0]&&x<y[2]&&z>y[1]&&z<y[3]) return false; for(const p of punkte) if(Math.hypot(x-p[0],z-p[1])<p[2]) return false; for(const w of quer) if(abstandLinie(w,x,z)[0]<8) return false; for(const f of felder) if(x>f.x0&&x<f.x1&&z>f.z0&&z<f.z1) return false; for(const w of linien) if(w!==h.linie&&abstandLinie(w,x,z)[0]<12) return false; if(abstandLinie(h.linie,x,z)[0]<9.5) return false; }
    for(const g of l) if(Math.abs(g.x-h.x)<130&&Math.abs(g.z-h.z)<130){ for(const [x,z] of proben(h)) if(drin(g,x,z,-1)) return false; for(const [x,z] of proben(g)) if(drin(h,x,z,-1)) return false; } return true; };
  for(const p of linien) for(let i=0;i<p.length-1;i++){ const a=p[i],e=p[i+1],L=Math.hypot(e[0]-a[0],e[1]-a[1]),ux=(e[0]-a[0])/L,uz=(e[1]-a[1])/L; for(const seite of [-1,1]){ const nx=-uz*seite,nz=ux*seite; let u=2+q()*6; while(u<L-20){ const b=29.6+q()*3.4,d=12.8+q()*1.3,m=u+b/2,t=Math.min(p===wege[2].p?56:58,46+q()*10),r=Math.atan2(-nx,-nz),h={x:a[0]+ux*m+nx*d,z:a[1]+uz*m+nz*d,r,b:b-1.4,t,c:Math.cos(r),s:Math.sin(r),linie:p}; if(passt(h)){ l.push(h); u+=b+(q()<.05?6:0); } else u+=6; } } }
  // zu viele: am Dorfrand auslichten
  if(l.length>ZAHL){ const rand=l.map((h,i)=>[Math.hypot(h.x-60,(h.z-300)*.55)*(.45+q()),i]).sort((x,y)=>y[0]-x[0]).slice(0,l.length-ZAHL).map(x=>x[1]); const weg=new Set(rand); for(let i=l.length-1;i>=0;i--) if(weg.has(i)) l.splice(i,1); }
  let best=null,bd=1e9; l.forEach((h,i)=>{ h.nr=i+1; h.reich=q()<.05; h.offen=false; h.seite0=h.x<0?-1:1; delete h.linie; const d=Math.hypot(h.x+13,h.z-385); if(d<bd&&h.x<0&&h.x>-30){ bd=d;best=h; } }); best.offen=true; best.reich=false; return l; }

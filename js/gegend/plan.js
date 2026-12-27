// Die Gegend: Borisowka und Laptew Log in einer Welt, im echten Abstand (8,1 km). Alles in Metern im Rahmen von Borisowka.
// Lage zueinander, Landstrasse und Waldrand dazwischen: OpenStreetMap (© OpenStreetMap contributors, ODbL), Zoom 14, 6,0 m je Bildpunkt.
// Laptew Log ist gegen die Karte um 4,3 Grad gedreht, damit seine langen Strassen gerade in der Welt liegen.
import * as B from '../borisowka/plan.js';
import * as L from '../laptew/plan.js';
import {zufall,abstandLinie,innen} from '../rausch.js';
export {zufall,abstandLinie,innen};
export const DX=16, DZ=8080, GRENZE=3900;      // Versatz von Laptew Log; Grenze: welches Dorf ist naeher
export const WELT={x0:-1120,x1:2080,z0:-1120,z1:11680};
const v=p=>p.map(([x,z,...r])=>[x+DX,z+DZ,...r]), vo=o=>({...o,x:o.x+DX,z:o.z+DZ}), vr=o=>({...o,x0:o.x0+DX,x1:o.x1+DX,z0:o.z0+DZ,z1:o.z1+DZ});
export const ellipse=(e,x,z)=>Math.hypot((x-e.x)/e.a,(z-e.z)/e.b);
export const SALZ=8.35;
export const teiche=[{...B.teich,h:B.TEICH},{...vo(L.teich),h:L.TEICH}], salze=[B.salz,{x:1890,z:1423,a:170,b:190}];      // zwei feuchte Senken der Karte
export const waldrand=[...B.waldrand.filter(p=>p[1]<1100),[-500,1458],[-519,1871],[-446,2320],[-476,2962],[-472,3352],[-558,3682],[-424,4048],[-398,4380],[-443,4650],[-402,5080],[-428,5380],[-486,5557],[-430,5833],[-509,5958],[-592,6451],[-710,6632],...v(L.waldrand.filter(p=>p[1]>-1400))];
export const imWald=(x,z)=>{ let i=0; while(i<waldrand.length-2&&z>waldrand[i+1][1]) i++; const a=waldrand[i],b=waldrand[i+1],t=Math.max(0,Math.min(1,(z-a[1])/(b[1]-a[1]))); return a[0]+(b[0]-a[0])*t-x; };
// Landstrasse von Nord nach Sued durch die ganze Welt
const ZW=[[-405,1757],[-405,2214],[-400,2826],[-380,3560],[-375,3897],[-303,4095],[-290,4500],[-258,5022],[-235,5501],[-184,5851],[22,6057],[403,6337]];
export const LANDSTRASSE=[...B.wege[1].p.slice(0,-1),...ZW,...v(L.TRAKT.slice(1))];
const Lw=L.wege.filter(w=>w.p!==L.TRAKT).map(w=>({...w,p:v(w.p)}));
export const wege=[...B.wege.filter((w,i)=>i!==1).map((w,i)=>i?w:{...w,p:[...w.p.slice(0,-1),[-60,1290],[-250,1480],[-407,1700]]}),{p:LANDSTRASSE,b:8.5,s:1},...Lw,
 {p:[[-398,2950],[-120,3060],[400,3120],[1100,3380]],b:4,s:.5},{p:[[-300,4300],[-420,4330],[-620,4420],[-1090,4390]],b:4,s:.5},{p:[[-245,5300],[200,5160],[760,5240]],b:4,s:.5},{p:[[16,6750],[10,6420],[60,6090]],b:4,s:.5},{p:[[-374,6750],[-330,6300],[-190,5870]],b:3.5,s:.4}];
export const kurz=wege.map(w=>{ const x=w.p.map(p=>p[0]),z=w.p.map(p=>p[1]); return [Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)]; });      // Rahmen, damit die Suche schnell bleibt
const seg=(n,p,b,s)=>{ const kette=p.slice(1).map((e,i)=>{ const a=p[i],l=Math.hypot(e[0]-a[0],e[1]-a[1]); return {n,achse:'z',c:0,von:4,bis:l-4,b,s:l>90?s:0,w:Math.atan2(e[0]-a[0],e[1]-a[1]),px:a[0],pz:a[1],i}; }); for(const s of kette) s.kette=kette; return kette; };      // Glieder einer Kette: wer am Ende ankommt, geht im naechsten weiter
const vs=s=>s.w?{...s,px:s.px+DX,pz:s.pz+DZ}:s.achse==='x'?{...s,c:s.c+DZ,von:s.von+DX,bis:s.bis+DX}:{...s,c:s.c+DX,von:s.von+DZ,bis:s.bis+DZ};
export const strassen=[...B.strassen.slice(0,2),...L.strassen.filter(s=>!s.n.startsWith('Landstraße')).map(vs),...seg('Landstraße · Тракт',LANDSTRASSE,20,.9)];
export const breit=[...B.breit,...L.breit.map(g=>({...g,p:v(g.p)}))], plaetze=[...B.plaetze,...L.plaetze.map(vr)], blank=[...B.blank,...v(L.blank),[-277,4527,18,0]], huegel=[...B.huegel,...v(L.huegel)], friedhoefe=[B.friedhof,vo(L.friedhof)];
export const felder=[...B.felder,...L.felder.map(vr),{art:'weizen',x0:-330,z0:1560,x1:120,z1:1980},{art:'stoppel',x0:160,z0:1560,x1:560,z1:2040},{art:'sonne',x0:-320,z0:2240,x1:60,z1:2560},{art:'weizen',x0:-310,z0:3180,x1:240,z1:3720},{art:'stoppel',x0:300,z0:3220,x1:700,z1:3700},{art:'weizen',x0:-150,z0:4640,x1:420,z1:5080},{art:'sonne',x0:-130,z0:5360,x1:180,z1:5700},{art:'stoppel',x0:240,z0:5340,x1:700,z1:5760}];
export const gefaelle=x=>-Math.max(0,Math.min(1500,x))*.0014;
// Hofstellen beider Doerfer; dorf: 0 Borisowka, 1 Laptew Log
export function grundstuecke(){ return [...B.grundstuecke().map(h=>({...h,dorf:0,bauart:B.BAUART})),...L.grundstuecke().map(h=>({...h,x:h.x+DX,z:h.z+DZ,dorf:1,bauart:L.BAUART}))]; }
// Laenge entlang der Landstrasse und Wegpfosten an jedem Kilometer, gezaehlt ab der Abzweigung nach Borisowka
export const ABZWEIG=[-533,-34], ZIEL=[882+DX,613+DZ];
const laenge=[0]; LANDSTRASSE.forEach((p,i)=>{ if(i) laenge.push(laenge[i-1]+Math.hypot(p[0]-LANDSTRASSE[i-1][0],p[1]-LANDSTRASSE[i-1][1])); });
const anStelle=(x,z)=>{ const [,i,t]=abstandLinie(LANDSTRASSE,x,z); return laenge[i]+(laenge[i+1]-laenge[i])*t; };
export const VON=anStelle(...ABZWEIG), BIS=anStelle(...ZIEL);
export const strasseBei=s=>{ let i=0; while(i<laenge.length-2&&s>laenge[i+1]) i++; const t=(s-laenge[i])/(laenge[i+1]-laenge[i]),a=LANDSTRASSE[i],b=LANDSTRASSE[i+1]; return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[0]-a[0],b[1]-a[1])]; };
export const pfosten=Array.from({length:Math.floor((BIS-VON-500)/1000)},(_,i)=>i+1).map(km=>[km,Math.round((BIS-VON)/1000)-km,...strasseBei(VON+km*1000)]);
export const HALBWEG=[-289,4527];

// Die besonderen Orte des Dorfes: begehbares Bauernhaus, Lesestube, Muehle, Schmiede, Lehmgrube, Dreschplatz, Friedhof, Jurten, Felder
import * as THREE from 'three';
import {Bau,T} from '../bau.js';
import {hausBauen,heuhaufen,ziehbrunnen} from '../gegend/haeuser.js';
import {fass} from '../teile.js';
import {O,hoehe,ebene,sperre,freihalten,rauchAn,zeichner,stelle,ton,tafel,muehle,schmiede,tenne,garben,gottesacker,halmdach,bauernhaus,innenLicht} from '../gegend/bauten.js';
import {friedhof,teich,zufall} from './plan.js';
const H=Math.PI/2;
const ORT={lese:[41,-17,-H,7,10.5],muehle:[150,-150,.55,7,7],schmiede:[-34,-176,H,6,5.5]};
export function vorbereiten(){ for(const k in ORT){ const [x,z,r,w,d]=ORT[k]; const q=Math.abs(Math.sin(r))>.7; ebene(x,z,w+2,d+2,r,null,7); freihalten({x,z,w:(q?d:w)+8,d:(q?w:d)+8}); } freihalten({x:friedhof.x,z:friedhof.z,w:friedhof.w,d:friedhof.d}); ebene(12,17,4,4,0,null,5); }
export function bauen(S,mat){ const Q=zeichner(S,mat);
  Q(G=>bauernhaus(G)); O.innen=innenLicht();
  // ===== Lesestube am Dorfplatz
  { const [x,z,r]=ORT.lese,y=hoehe(x,z); O.lese={x,z,r,y}; const c=Math.cos(r),s=Math.sin(r),h={seed:8,offen:false,reich:false,art:'izba',dach:'brett',w:7,d:10.5,hoch:2.9,sockel:.45,dh:2.0,seite:-1,hx:0,hz:0,cx:x,cz:z,x,z,r,c,s,b:20,t:20,y,lo:y-.3,holz:[1.05,.98,.86],farbe:[1,1,1],laden:[.22,.38,.55],rahmen:[.88,.88,.86],stroh:[1,1,1],erde:[1,1,1],X:(a,t)=>[x+a*c+t*s,z-a*s+t*c],zaun:[],neben:[],heu:[],tor:null,zh:1}; Q(G=>{ hausBauen(G,h,true); G.pose(x,y,z,r); const f=G.wand(0,7,10.5); G.stab(f(2.9,3.35,.05),f(3.3,5.4,1.25),.03,T.DIELE,[1.5,1.4,1.2],6); G.quad(f(3.0,4.05,.42),f(3.2,4.0,.55),f(3.55,5.0,1.35),f(3.27,5.2,1.15),T.STOFF,[.72,.05,.04]); const P=f(3.27,5.25,1.15); const nach=(u,yy)=>[P[0]+u,P[1]-yy,P[2]]; G.quad(nach(0,.75),nach(1.15,.85),nach(1.15,.1),nach(0,0),T.STOFF,[.72,.05,.04]); G.quad(nach(1.15,.85),nach(0,.75),nach(0,0),nach(1.15,.1),T.STOFF,[.62,.04,.03]);
      for(const u of [-2,2]){ G.leiste(f,u-.9,.35,.45,u+.9,.42,.82,T.DIELE,[1.6,1.5,1.3],{}); for(const e of [-.7,.7]) G.leiste(f,u+e-.05,-.3,.5,u+e+.05,.35,.76,T.DIELE); } }); sperre(x,z,7.1,10.6,r,y-1,y+4.4);
    const V=(u,yy,o)=>[x+u*c+(5.25+o)*s,y+yy,z-u*s+(5.25+o)*c]; tafel(S,'ИЗБА-ЧИТАЛЬНЯ',...V(0,3.13,.10),r,3.4,.5,{bg:'#8e1c14',fg:'#f3e6c8',rand:'#e9d9b0',gr:.62}); tafel(S,['ДОЛОЙ','НЕГРАМОТНОСТЬ!'],...V(-2.75,1.55,.035),r,.85,1.05,{bg:'#efe4c6',fg:'#9c1f14',rand:'#9c1f14',gr:.55}); tafel(S,['ХЛЕБ —','СТРАНЕ'],...V(2.75,1.5,.035),r,.8,1.0,{bg:'#b02318',fg:'#f5e8c9',rand:null,gr:.6}); }
  // ===== Dorfbrunnen, Glockenbalken, Wegtafel
  Q(G=>{ let sp=stelle(G,12,17,.7); ziehbrunnen(G); sp(0,0,1.3,1.3,-1,.86); sp(1.95,-.05,2,.7,-1,.5); O.brunnen={x:12,z:17};
    sp=stelle(G,27,14,.3); for(const s of [-1,1]){ G.stab([s*1.1,-.4,0],[s*1.1,2.5,0],.09,T.DIELE,[1.3,1.2,1],7); sp(s*1.1,0,.25,.25,-1,2.5); } G.stab([-1.35,2.42,0],[1.35,2.42,0],.08,T.DIELE,[1.4,1.3,1.1],7); G.stab([0,2.4,0],[0,1.95,0],.012,T.METALL,[.3,.28,.25],4); G.stab([-.42,1.86,0],[.42,1.92,0],.05,T.METALL,[.34,.22,.15],6);      // Schienenstueck als Alarmglocke
    sp=stelle(G,-509,-24,0); for(const s of [-.75,.75]) G.stab([s,-.4,0],[s,2.25,0],.07,T.DIELE,[1.5,1.4,1.2],6); sp(0,0,1.8,.2,-1,2.3); for(const [sx,k] of [[1,0],[-1,1]]) for(let i=0;i<3;i++) G.kugel(sx*(3+i*.5),.1,k*.6,.18,T.STEIN,[1,.95,.9],6); });
  { const y=hoehe(-509,-24); for(const k of [0,1]) tafel(S,['БОРИСОВКА','дворов 33 · жителей 211'],-509,y+1.75,-24+(k?-.075:.075),k?Math.PI:0,1.9,.8); }
  muehle(Q,S,mat,...ORT.muehle);
  schmiede(Q,...ORT.schmiede);
  // ===== Lehmgrube: Ziegel zum Trocknen
  Q(G=>{ const q=zufall(21),X=-128,Z=250; O.lehm={x:X,z:Z}; for(let r=0;r<9;r++) for(let i=0;i<15;i++){ if(q()<.05) continue; const x=X-9+i*.62,z=Z-6+r*.85; G.pose(x,hoehe(x,z),z,(q()-.5)*.12); G.kasten(-.2,0,-.1,.2,.14,.1,T.PUTZ,ton([.60,.45,.30],.85+q()*.25)); } for(let k=0;k<3;k++){ const x=X+4+k*2.6,z=Z-5; G.pose(x,hoehe(x,z),z,.1*k); for(let y=0;y<6;y++) for(let i=0;i<5;i++) G.kasten(-.95+i*.40,y*.15,-.4+(y%2)*.05,-.58+i*.40,y*.15+.14,.4,T.PUTZ,ton([.70,.54,.37],.88+q()*.2),{ohne:'u'}); sperre(x,z,2,.9,.1*k,hoehe(x,z)-1,hoehe(x,z)+.9); }
    const g=stelle(G,X+6,Z+5,0); G.dreh([[3.3,-.12],[3.0,.10],[2.6,.14],[.01,.05]],18,0,0,T.PUTZ,[.36,.26,.17],{glatt:true}); g(0,0,.1,.1,-1,-.9); let sp=stelle(G,X+10.5,Z+1,.4); heuhaufen(G,1.3,1,[1.05,1,.85]); sp(0,0,2,2,-1,1.9); sp=stelle(G,X+1.5,Z+6,.8); fass(G,0,0); sp(0,0,.6,.6,-1,.85); G.kasten(1.0,0,-.2,1.5,.17,.05,T.BRETT,[1.2,1.1,1],{ohne:'uo'}); G.kasten(1.05,0,.3,1.55,.17,.55,T.BRETT,[1.2,1.1,1],{ohne:'uo'}); });
  tenne(Q,92,482);
  garben(Q);
  gottesacker(Q);
  // ===== Jurten der kasachischen Nachbarn
  Q(G=>{ const J=[[520,-420,2.3],[531,-409,2.9]]; O.jurte={x:520,z:-420}; J.forEach(([x,z,r],i)=>{ const sp=stelle(G,x,z,r),k=i?.88:1,R=2.9*k,f=i?[.70,.64,.54]:[.86,.82,.73]; G.dreh([[R,-.1],[R,1.5*k],[R*.86,2.0*k],[R*.5,2.65*k],[R*.24,2.9*k]],26,0,0,T.STOFF,f,{glatt:true}); G.dreh([[R*.25,2.88*k],[R*.2,3.0*k],[.01,3.08*k]],16,0,0,T.STOFF,[.40,.32,.25],{glatt:true}); for(const [y,c] of [[1.45,[.55,.16,.11]],[.75,[.62,.52,.36]],[.15,[.45,.34,.22]]]) G.dreh([[R+.015,y*k],[R+.02,(y+.10)*k]],26,0,0,T.STOFF,c); for(let j=0;j<10;j++){ const a=j/10*6.283+.3; G.stab([Math.cos(a)*(R+.02),1.5*k,Math.sin(a)*(R+.02)],[Math.cos(a+.25)*R*.5,2.67*k,Math.sin(a+.25)*R*.5],.018,T.STOFF,[.50,.38,.26],4); }
        G.kasten(-.55,-.1,R-.22,.55,1.55*k,R+.09,T.DIELE,[1.1,.62,.42],{}); G.kasten(-.44,.02,R+.05,-.02,1.42*k,R+.12,T.FARBE,[.52,.13,.08],{}); G.kasten(.02,.02,R+.05,.44,1.42*k,R+.12,T.FARBE,[.52,.13,.08],{}); for(const u of [-.23,.23]) G.kugel(u,.85*k,R+.12,.10,T.FARBE,[.82,.62,.22],8,[1,1.6,.2]); for(let j=0;j<8;j++) sp(0,0,R*1.98,R*.78,-1,2.4,j*Math.PI/8); });
    const x=525,z=-411.5; G.pose(x,hoehe(x,z),z,0); for(let i=0;i<9;i++){ const a=i/9*6.283; G.kugel(Math.cos(a)*.45,.06,Math.sin(a)*.45,.13,T.STEIN,[.8,.76,.7],6); } G.kasten(-.2,.02,-.2,.2,.07,.2,T.GLUT,[1,.36,.08]); for(let i=0;i<3;i++){ const a=i*2.094; G.stab([Math.cos(a)*.6,0,Math.sin(a)*.6],[0,1.5,0],.025,T.DIELE,[1.2,1,.8],4); } G.kugel(0,.55,0,.27,T.METALL,[.16,.15,.15],12,[1,.8,1]); G.stab([0,.7,0],[0,1.45,0],.01,T.METALL,[.2,.2,.2],3); sperre(x,z,.8,.8,0,0,hoehe(x,z)+1); rauchAn(x,hoehe(x,z)+.9,z,.16); });
  // ===== Holzplatz am Waldrand, Waschsteg am Teich, lange Skirda
  Q(G=>{ O.wald={x:-560,z:-6}; const q=zufall(14); for(const [x,z,r,n] of [[-572,-8,1.45,5],[-566,30,1.6,4],[-590,48,1.2,4]]){ const sp=stelle(G,x,z,r); for(let j=0;j<n;j++) for(let i=0;i<n+2-j;i++) G.stab([(i-(n+1-j)/2)*.42,.2+j*.36,-3.4+q()*.4],[(i-(n+1-j)/2)*.42,.2+j*.36,3.2+q()*.5],.20,T.DACH,[1.0+q()*.2,.72,.52],8,.17); sp(0,0,(n+1)*.42,6.8,-1,.3+n*.34); } let sp=stelle(G,-556,12,.6); for(const s of [-1,1]) for(const e of [-1,1]) G.stab([s*1.0-.0,-.1,e*.5],[s*1.0,1.25,-e*.5],.06,T.DIELE,[1.4,1.3,1.1],6); G.stab([-2,.92,0],[2.1,.98,0],.17,T.DACH,[1.05,.74,.52],8); sp(0,0,4,1,-1,1.1); for(let i=0;i<16;i++) G.dreh([[.2,.0],[.2,.42]],9,2.8+q()*2.2,-1+q()*2.4,T.DIELE,[1.7,1.35,.95]); for(let i=0;i<9;i++){ const x=-590-q()*60,z=-20+q()*90; G.pose(x,hoehe(x,z),z); G.dreh([[.24,-.1],[.20,.30]],9,0,0,T.DACH,[1,.75,.55]); G.dreh([[.20,.30],[.01,.301]],9,0,0,T.DIELE,[1.9,1.5,1.0]); }
    { const x=teich.x+24,z=teich.z+30; G.pose(x,11.35,z,-2.2); G.kasten(-.7,0,-1,.7,.08,6,T.DIELE,[1.4,1.3,1.15],{}); for(const a of [-.6,.6]) for(const b of [1,3.2,5.6]) G.stab([a,-1.6,b],[a,.35,b],.07,T.DIELE,[1.1,1,.9],6); sperre(x+2.5*Math.sin(-2.2),z+2.5*Math.cos(-2.2),1.4,7,-2.2,10,11.43); O.teich={x:teich.x,z:teich.z}; } });
  halmdach(Q);
}

// Baut beide Doerfer in eine Welt und dazu die Landstrasse mit Wegpfosten und Rastplatz
import * as THREE from 'three';
import * as B from '../borisowka/denkmal.js';
import * as L from '../laptew/denkmal.js';
import * as BP from '../borisowka/plan.js';
import * as LP from '../laptew/plan.js';
import {rahmen,rauch,rauchAn,zeichner,stelle,tafel,hoehe,ton,halmdach,garben} from './bauten.js';
import {frei,ziehbrunnen,heuhaufen,zaun} from './haeuser.js';
import {fass} from '../teile.js';
import {Bau,T} from '../bau.js';
import {ebene} from '../gelaende.js';
import {DX,DZ,felder,wege,pfosten,HALBWEG,GRENZE} from './plan.js';
export {rauch};
const OB={},OL={}; export const O={b:OB};      // l: Laptew Log in Weltkoordinaten, kommt in bauen()
const RB={dx:0,dz:0,dorf:0,felder:BP.felder,wege:BP.wege,friedhof:BP.friedhof},RL={dx:DX,dz:DZ,dorf:1,felder:LP.felder,wege:LP.wege,friedhof:LP.friedhof},RZ={dx:0,dz:0,dorf:2,felder:felder.slice(BP.felder.length+LP.felder.length),wege,friedhof:null};
export const lokal=OL;
export function vorbereiten(){ rahmen(OB,RB); B.vorbereiten(); rahmen(OL,RL); L.vorbereiten(); ebene(HALBWEG[0]+18,HALBWEG[1],20,18,0,null,10); frei.push({x:HALBWEG[0]+18,z:HALBWEG[1],w:34,d:30}); }
const netze=[];
export function bauen(S,mat){ const vor=S.children.length; rahmen(OB,RB); B.bauen(S,mat); const g=new THREE.Group(); g.position.set(DX,0,DZ); S.add(g); rahmen(OL,RL); L.bauen(g,mat); unterwegs(S,mat); g.updateMatrixWorld(true);
  // Laptew Log in Weltkoordinaten fuer Licht, Karte und Klang
  const p3=a=>[a[0]+DX,a[1],a[2]+DZ],p2=a=>[a[0]+DX,a[1]+DZ,...a.slice(2)],w={}; for(const k in OL){ const v=OL[k]; w[k]=k==='haus'||k==='innen'||k==='fluegel'?v:['kerzen','kirchfenster'].includes(k)?v.map(p3):k==='esse'?p3(v):k==='steg'?[v[0]+DX,v[1]+DZ,v[2]]:Array.isArray(v)?v.map(a=>Array.isArray(a)?p2(a):{...a,x:a.x+DX,z:a.z+DZ}):{...v,x:v.x+DX,z:v.z+DZ}; } O.l=w; O.fluegel=[...OB.fluegel,...OL.fluegel]; O.kirche=w.kirche;
  for(const m of [...S.children.slice(vor),...g.children]) if(m.isMesh){ m.geometry.computeBoundingSphere(); const c=m.geometry.boundingSphere,q=m.parent===g?[DX,DZ]:[0,0]; netze.push([m,m.position.x+c.center.x+q[0],m.position.z+c.center.z+q[1],420+c.radius*260+c.radius]); } }
// Was klein und weit weg ist, wird nicht gezeichnet
export function denkmalStufe(p){ for(const [m,x,z,r] of netze) m.visible=Math.hypot(x-p.x,z-p.z)<r+p.y*3; }
function unterwegs(S,mat){ rahmen({},RZ); const Q=zeichner(S,mat); halmdach(Q); garben(Q);
  for(const [a,b,x,z,r] of pfosten){ const px=x+Math.cos(r)*7.5,pz=z-Math.sin(r)*7.5; Q(G=>{ const sp=stelle(G,px,pz,r); G.kasten(-.13,-.5,-.13,.13,2.3,.13,T.DIELE,[1.5,1.4,1.25],{}); for(let i=0;i<5;i++) G.kasten(-.14,.2+i*.36,-.14,.14,.38+i*.36,.14,T.FARBE,i%2?[.16,.15,.15]:[.90,.88,.82],{}); G.dreh([[.24,2.3],[.001,2.55]],4,0,0,T.DIELE,[1.2,1.1,1],{phase:Math.PI/4,kantig:true}); sp(0,0,.3,.3,-1,2.4); }); const y=hoehe(px,pz); tafel(S,['ЛАПТЕВ ЛОГ',b+' км'],px-Math.sin(r)*.16,y+1.98,pz-Math.cos(r)*.16,r+Math.PI,.95,.42,{gr:.62,klein:1.25}); tafel(S,['БОРИСОВКА',a+' км'],px+Math.sin(r)*.16,y+1.98,pz+Math.cos(r)*.16,r,.95,.42,{gr:.62,klein:1.25}); }
  // Rastplatz auf halbem Weg: Brunnen, Pferdestange, Bank
  const [x,z]=HALBWEG; Q(G=>{ let sp=stelle(G,x+16,z-4,.9); ziehbrunnen(G); sp(0,0,1.3,1.3,-1,.86); sp(1.95,-.05,2,.7,-1,.5); sp=stelle(G,x+21,z+5,.2); for(const u of [-2.6,0,2.6]) G.stab([u,-.3,0],[u,1.1,0],.07,T.DIELE,[1.3,1.2,1],6); G.stab([-3,1.05,0],[3,1.05,0],.055,T.DIELE,[1.5,1.4,1.2],6); sp(0,0,6,.2,-1,1.1); sp=stelle(G,x+27,z-2,.4); heuhaufen(G,1.2,1); sp(0,0,2,2,-1,1.7); sp=stelle(G,x+14,z+4,-1.3); G.kasten(-1.1,.42,-.2,1.1,.48,.2,T.DIELE,[1.6,1.5,1.3],{}); for(const u of [-.9,.9]) G.kasten(u-.06,-.3,-.16,u+.06,.42,.16,T.DIELE,[1.3,1.2,1]); sp(0,0,2.2,.4,-1,.48); }); O.rast={x:x+16,z:z-4}; }

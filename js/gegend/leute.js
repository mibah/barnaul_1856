// Leute und Tiere der Gegend: beide Doerfer, dazu die, die auf der Landstrasse unterwegs sind
import * as B from '../borisowka/leute.js';
import * as L from '../laptew/leute.js';
import {hoehe} from '../gelaende.js';
import {hoefe} from './haeuser.js';
import {DX,DZ,plaetze,HALBWEG,ABZWEIG,strasseBei,VON} from './plan.js';
import {lokal} from './denkmal.js';
export const TYP=L.TYP, GEHER=84, WAGEN=9;
export const mischung=w=>w<.25?0:w<.33?1:w<.36?2:w<.38?17:w<.60?4:w<.72?5:w<.80?6:w<.90?7:w<.975?8:16;
// Anteil der Passanten je nach Gegend: viel in Laptew Log, wenig in Borisowka, vereinzelt auf der Landstrasse
const fern=p=>[Math.max(0,Math.abs(p.z-DZ-740)-2050),Math.max(0,Math.abs(p.z-250)-560)], je=(p,l,b,s)=>{ const [a,c]=fern(p); return a<150?l:c<150?b:s; };
export const dichte=p=>je(p,1,.28,.045), dichteWagen=p=>je(p,1,.34,.34), weite=p=>je(p,125,125,330);
const P=plaetze[plaetze.length-1];
export const verboten=(x,z)=>Math.hypot(x-12,z-17)<4||x>P.x0+4&&x<P.x1-4&&z>P.z0&&z<P.z1||x>2040;
export const vogelorte=(O,i)=>i<14?[O.b.muehle.x,O.b.muehle.y+20,O.b.muehle.z]:i<26?[-580,34,20]:i<34?[330,34,-420]:i<44?[-420,34,3600]:i<64?[O.kirche.x,O.kirche.y+22,O.kirche.z]:i<74?[O.l.teich.x,30,O.l.teich.z]:[O.l.dampf[0].x,34,O.l.dampf[0].z];
export function aufstellen({O,q,steh,gruppe,karren,leute}){ B.aufstellen({O:O.b,q,steh,gruppe,karren});
  L.aufstellen({O:lokal,q,hoefe:hoefe.filter(h=>h.dorf===1),dx:DX,dz:DZ,hoehe:(x,z)=>hoehe(x+DX,z+DZ),steh:(t,x,z,...r)=>steh(t,x+DX,z+DZ,...r),gruppe:(x,z,...r)=>gruppe(x+DX,z+DZ,...r),karren:{push:k=>karren.push({...k,x:k.x+DX,z:k.z+DZ})}});
  // Rast auf halbem Weg und Fuhrwerke am Strassenrand
  const [x,z]=HALBWEG; gruppe(x+17,z+1.5,[0,9,1],1.1); steh(7,x+20,z-6,-1.2,-.5,-.6); karren.push({t:1,x:x+22,z:z+9,r:1.7,gespann:true,fest:true,ph:0,y:hoehe(x+22,z+9)}); steh(4,x+13.4,z+3.2,1.4); const w=(km,t,a,s)=>{ const [px,pz,r]=strasseBei(VON+km*1000),vx=Math.cos(r)*a,vz=-Math.sin(r)*a; karren.push({t,x:px+vx,z:pz+vz,r:r+(s?Math.PI:0),gespann:true,fest:true,ph:0,y:hoehe(px+vx,pz+vz)}); steh(0,px+vx*1.55,pz+vz*1.55,r+1.2,-.6,-.4); }; w(1.55,0,6.5,0); w(6.4,1,-7,1); gruppe(ABZWEIG[0]+11,ABZWEIG[1]+16,[1,4],1); }
export function TIERE({q}){ const l=[...B.TIERE({q,hoefe:hoefe.filter(h=>h.dorf===0)}),...L.TIERE({q,hoefe:hoefe.filter(h=>h.dorf===1),dx:DX,dz:DZ})],[x,z]=HALBWEG,s=(art,x,z,R=6,o={})=>l.push({art,x,z,R,...o});
  // Reitpferde an den Startpunkten, an der Abzweigung und am Rastplatz: gesattelt, bleiben stehen
  for(const [a,b,r] of [[11.2,108,.25],[11.6,111.4,.05],[ABZWEIG[0]+14,ABZWEIG[1]+9,1.2],[DX+129,DZ+543.5,-.3],[DX+132,DZ+543,-.15],[DX+640,DZ+585,1.4],[x+19,z+7.4,3.2],[x+22.5,z+7.2,3.1]]) s('reitpferd',a,b,.6,{unruhe:0,r}); for(let i=0;i<20;i++) s('kuh',-60+(q()-.5)*90,2760+(q()-.5)*90,30,{unruhe:.25}); for(let i=0;i<34;i++) s('schaf',90+(q()-.5)*70,4230+(q()-.5)*60,20,{unruhe:.3}); s('hund',x+15,z+2,4,{unruhe:.4}); return l; }

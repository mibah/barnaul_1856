// Hoefe in Zellen: grob immer da, fein nur in der Naehe
import * as THREE from 'three';
import {Bau} from './bau.js';
import {hoefe,hausBauen} from './haeuser.js';
const ZE=112,zellen=new Map(); let S,mat; const schlange=[];
export function haeuserBauen(szene,material){ S=szene;mat=material; for(const h of hoefe){ const k=Math.floor(h.x/ZE)+','+Math.floor(h.z/ZE); let z=zellen.get(k); if(!z) zellen.set(k,z={x:(Math.floor(h.x/ZE)+.5)*ZE,z:(Math.floor(h.z/ZE)+.5)*ZE,h:[],grob:null,fein:null,bau:null,i:0}); z.h.push(h); } }
export async function grobBauen(pause){ let n=0; for(const z of zellen.values()){ const G=new Bau(6000); for(const h of z.h) hausBauen(G,h,false); z.grob=netz(G,true); if(++n%12===0) await pause(n/zellen.size); } }
function netz(G,s){ const m=new THREE.Mesh(G.geo(),mat); m.castShadow=m.receiveShadow=s; m.matrixAutoUpdate=false; S.add(m); return m; }
export function haeuserStufe(p,budget=5,weit=190){ const t0=performance.now(); let ziel=null,bd=1e9,offen=0; for(const z of zellen.values()){ const d=Math.hypot(z.x-p.x,z.z-p.z); if(d<weit){ if(!z.fein){ offen++; if(d<bd){ bd=d; ziel=z; } } else { z.fein.visible=true; z.grob.visible=false; } } else if(z.fein){ z.grob.visible=true; z.fein.visible=false; if(d>weit+140){ z.fein.geometry.dispose(); S.remove(z.fein); z.fein=null; } } }
  while(ziel&&performance.now()-t0<budget){ if(!ziel.bau){ ziel.bau=new Bau(60000); ziel.i=0; } hausBauen(ziel.bau,ziel.h[ziel.i++],true); if(ziel.i>=ziel.h.length){ ziel.fein=netz(ziel.bau,true); ziel.bau=null; ziel.grob.visible=false; return offen-1; } } return offen; }

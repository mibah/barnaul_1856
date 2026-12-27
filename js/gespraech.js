// Gespraeche: erfundene Worte auf belegtem Hintergrund. h = woher der Inhalt stammt, wo = nur an diesem Ort, zeit = 'nacht' nur nachts
import {ru} from './sprache.js';
import {LEUTE_RU,NAMEN_RU} from './russisch.js';
import * as RE from './reden.js';
const {K,NAMEN,GRUSS,ENDE,reihe,wache}=RE, schluessel=RE.schluessel||((o,t)=>t);
for(const k in K) K[k].z.forEach((z,i)=>z.ru=LEUTE_RU[k][1][i]);      // gleiche Reihenfolge
const satz=(z,rest)=>({text:ru()?z.ru[0]:z[0],her:ru()?z.ru[1]:z[1],rest});
let lauf=0; const misch=a=>{ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }; const gehoert=new Set();
export function person(o){ if(!o.wer){ const t=schluessel(o,o.wagen||o.gespann?'fuhr':o.t),k=K[t]; const i=lauf++; o.wer={typ:t,rolle:k.r,nr:i,rest:null,mal:0}; } return o.wer; }
export const rolle=o=>{ const w=person(o); return ru()?LEUTE_RU[w.typ][0]:w.rolle; };
export const name=o=>{ const {typ:t,nr:i}=person(o),R=ru()?NAMEN_RU:NAMEN,k=K[t],l=R[k.n||(k.m?'m':'f')]; return l[i*(l.length%5?5:3)%l.length]; };
export function stimme(o){ return K[person(o).typ].f; }
// Liefert die naechste Aeusserung oder null, wenn das Gespraech zu Ende ist
export function beginne(o,ort,uhr){ const w=person(o),n=uhr<4||uhr>=21.4; const g=w.mal++?GRUSS.wieder:n?(w.typ===wache?GRUSS.wache:GRUSS.nacht):uhr<10.5?GRUSS.morgen:uhr<17?GRUSS.tag:GRUSS.abend; if(!w.rest||!w.rest.length){ const l=K[w.typ].z.filter(z=>!z[2]||z[2]===ort||(z[2]==='nacht'&&n)),hier=misch(l.filter(z=>z[2])),neu=misch(l.filter(z=>!z[2]&&!gehoert.has(z[0]))),alt=misch(l.filter(z=>!z[2]&&gehoert.has(z[0]))); if(w.typ===reihe) neu.sort((a,b)=>K[reihe].z.indexOf(a)-K[reihe].z.indexOf(b)); w.rest=[...hier,...neu,...alt].slice(0,4); } const z=w.rest.shift(); gehoert.add(z[0]); return {ru:g[0],de:ru()?'':g[1],...satz(z,w.rest.length)}; }
export function weiter(o){ const w=person(o); if(w.rest?.length){ const z=w.rest.shift(); gehoert.add(z[0]); return satz(z,w.rest.length); } return null; }
export const abschied=()=>{ const e=ENDE[Math.random()*ENDE.length|0]; return [e[0],ru()?'':e[1]]; };
export const ALLE=K;

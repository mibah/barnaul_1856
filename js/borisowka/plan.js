// Borisowka (heute Rajon Uglowskoje, Region Altai) im August 1928.
// Lage von Dorfstrasse, Landstrasse, Waldrand, Teich und Salzwiese: heutige OpenStreetMap-Karte (© OpenStreetMap contributors, ODbL),
// abgegriffen bei Zoom 15 (3,0 m je Bildpunkt) und so gedreht, dass die Dorfstrasse entlang Z laeuft.
// Weltsystem in Metern: Z- zeigt nach Nordnordost (23 Grad), X nach Ostsuedost (113 Grad), Nullpunkt ist die Wegkreuzung im Dorf.
import {zufall,abstandLinie,innen} from '../rausch.js';
export {zufall,abstandLinie,innen};
export const WELT={x0:-1080,x1:2120,z0:-1120,z1:1280};
export const OB=0, TEICH=11.1, SALZ=8.35;
// Ellipsen: Mitte, Halbachsen
export const teich={x:-167,z:-930,a:25,b:44}, salz={x:1760,z:59,a:300,b:360};
export const ellipse=(e,x,z)=>Math.hypot((x-e.x)/e.a,(z-e.z)/e.b);
export const waldrand=[[-690,-2600],[-686,-1120],[-660,-900],[-600,-700],[-575,-450],[-590,-200],[-612,40],[-628,326],[-591,662],[-578,1073],[-560,1400],[-560,2800]];
export const imWald=(x,z)=>{ let i=0; while(i<waldrand.length-2&&z>waldrand[i+1][1]) i++; const a=waldrand[i],b=waldrand[i+1],t=Math.max(0,Math.min(1,(z-a[1])/(b[1]-a[1]))); return a[0]+(b[0]-a[0])*t-x; };      // positiv: so viele Meter im Wald
// Wege: Linienzug, Breite der Fahrspur, Staerke der Radspuren
export const wege=[
 {p:[[6,-700],[4,-523],[0,-200],[0,0],[-3,300],[-5,583],[6,900],[11,1130],[-60,1290]],b:7,s:.9},                              // Dorfstrasse, frueher wie heute die laengste
 {p:[[-530,-1130],[-545,-448],[-531,-60],[-521,315],[-446,671],[-443,1251],[-430,1300]],b:8,s:1},                              // Landstrasse Kruglenkoje – Laptew Log
 {p:[[-533,-34],[-357,-10],[0,0]],b:6,s:.8},                                                                                    // Zufahrt
 {p:[[0,0],[60,24],[228,75],[450,22],[900,-140],[1399,-329]],b:5,s:.7},                                                         // Feldweg nach Osten
 {p:[[450,22],[640,170],[1000,520],[1300,900]],b:4,s:.5},
 {p:[[-480,560],[-250,575],[-5,583]],b:4,s:.6},{p:[[-545,-30],[-640,10],[-800,30],[-1060,-40]],b:4,s:.6},                         // Holzweg in den Wald
 {p:[[0,-200],[70,-190],[150,-150]],b:3.5,s:.4},{p:[[10,470],[95,480],[200,500]],b:3.5,s:.6},{p:[[4,-560],[-90,-820],[-150,-885]],b:4,s:.2},{p:[[-250,-8],[-262,-90]],b:3,s:.1}];
// Strecken, auf denen Leute gehen und Wagen fahren (achsenparallel)
export const strassen=[
 {n:'Dorfstraße · Деревенская улица',achse:'z',c:0,von:-190,bis:700,b:26,s:1},
 {n:'Weg zur Landstraße · Дорога на тракт',achse:'x',c:-5,von:-330,bis:-12,b:15,s:1},
 {n:'Landstraße nach Laptew Log · Тракт на Лаптев Лог',achse:'z',c:-526,von:-420,bis:330,b:22,s:0}];
export const plaetze=[{n:'Dorfplatz · Площадь',x0:-14,x1:72,z0:-30,z1:32}];
// Felder im Sommer 1928 (Lage angenommen, Fruechte fuer den Rajon belegt)
export const felder=[
 {art:'weizen',x0:120,z0:120,x1:330,z1:400},{art:'stoppel',x0:120,z0:412,x1:330,z1:640},{art:'weizen',x0:332,z0:120,x1:560,z1:640},
 {art:'sonne',x0:210,z0:-300,x1:400,z1:-70},{art:'weizen',x0:120,z0:660,x1:480,z1:960},{art:'sonne',x0:-260,z0:640,x1:-90,z1:860},{art:'stoppel',x0:-420,z0:110,x1:-240,z1:380}];
export const friedhof={x:-300,z:-118,w:44,d:38};
// Daten fuer das gemeinsame Gelaendemodul
export const huegel=[[150,-150,3.4,5200]];                         // x, z, Hoehe, Breite: Muehle
export const breit=[{p:[[0,-175],[0,690]],b:15}];                    // Dorfstrassen: Mitte festgefahren, Raender niedergetretenes Gras
export const blank=[[-128,250,17,1],[92,482,15,0],[-34,-176,10,1]];  // nackte Erde: x, z, Radius, dunkel
export const gefaelle=x=>-Math.max(0,Math.min(1500,x))*.0014;
export const ZAHL=33, BAUART=[.40,.80,.45,.35];      // Anteile: Blockhaus, bis Lehmhaus, Bretterdach auf Blockhaus, Baum vorm Haus
// 33 Hofstellen: 17 im Westen, 16 im Osten der Strasse
export function grundstuecke(){ const l=[]; let nr=0; const reihe=(seite,z0,anz,luecken)=>{ let z=z0; for(let i=0;i<anz;i++){ const q=zufall(++nr*7919+3),b=36+q()*6; for(const [a,e] of luecken) if(z<e&&z+b>a) z=e; l.push({nr,x:seite*(13.5+q()*1.6),z:z+b/2,r:seite<0?Math.PI/2:-Math.PI/2,b:b-2,t:52+q()*10,seite0:seite,offen:false,reich:nr===4||nr===21||nr===27}); z+=b+(q()<.18?9:.5); } };
  reihe(-1,-138,17,[[-20,9]]); reihe(1,-128,16,[[-34,34]]); let best=null,bd=1e9; for(const h of l) if(h.seite0<0&&Math.abs(h.z-70)<bd){ bd=Math.abs(h.z-70); best=h; } best.offen=true; best.reich=false; return l; }

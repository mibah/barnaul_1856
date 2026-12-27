// Barnaul 1856: wer in der Stadt lebt und wo die Leute stehen
import {person} from './figuren.js';
import {werk} from './plan.js';
import {hoehe} from './gelaende.js';
const H2=Math.PI/2;
export const TYP=()=>[
 person({rock:[.42,.36,.28],lang:.52,guertel:[.45,.12,.08],bart:[.30,.18,.09],muetze:'kartus',mc:[.18,.16,.15]}),            // Huettenarbeiter
 person({rock:[.78,.73,.63],guertel:[.55,.10,.08],hose:[.20,.23,.30],bart:[.42,.28,.14],muetze:'filz'}),                        // Bauer im Hemd
 person({rock:[.10,.14,.13],lang:.62,knoepfe:2,epau:true,hose:[.12,.14,.15],muetze:'kartus',mc:[.09,.13,.12],band:[.12,.25,.42],bart:Object.assign([.24,.15,.08],{l:.35})}), // Bergoffizier
 person({rock:[.13,.11,.12],lang:.38,bart:Object.assign([.46,.42,.38],{l:1.5}),muetze:'kartus',mc:[.10,.10,.12],stock:true}),      // Kaufmann
 person({rock:[.055,.055,.065],lang:.06,kreuz:true,bart:Object.assign([.34,.28,.22],{l:1.7}),haar:[.30,.24,.18],muetze:'skufia'}), // Priester
 person({frau:1,rock:[.52,.10,.09],hemd:[.86,.83,.76],tuch:[.80,.28,.20]}), person({frau:1,rock:[.15,.22,.38],hemd:[.82,.79,.72],tuch:[.86,.82,.72]}), person({frau:1,rock:[.30,.24,.18],hemd:[.42,.20,.16],tuch:[.36,.42,.30],last:true}),
 person({frau:'dame',rock:[.30,.34,.44],hemd:[.27,.30,.40],haar:[.28,.17,.09]}), person({rock:[.17,.16,.20],lang:.60,hose:[.42,.40,.38],muetze:'zylinder',stock:true,bart:Object.assign([.20,.13,.08],{l:.5})}),
 person({rock:[.66,.55,.44],guertel:[.3,.2,.12],hose:[.24,.22,.2],k:.72,muetze:'kartus',mc:[.25,.2,.16]}),                         // Junge
 person({rock:[.62,.58,.50],hose:[.22,.19,.17],schuerze:true,bart:[.18,.12,.08],muetze:'filz',schaufel:true}),                    // Schmelzer
 person({rock:[.30,.30,.31],lang:.48,guertel:[.85,.83,.78],knoepfe:1,muetze:'kartus',mc:[.10,.12,.16],band:[.55,.14,.10],flinte:true,bart:Object.assign([.26,.17,.10],{l:.3})}) ]; // Wachsoldat
export const GEHER=110,WAGEN=9;
export const mischung=w=>w<.22?0:w<.38?1:w<.45?2:w<.52?3:w<.54?4:w<.66?5:w<.76?6:w<.85?7:w<.90?8:w<.94?9:10;
export const verboten=(x,z)=>x>werk.x0&&x<werk.x1&&z>werk.z0&&z<werk.z1;
export const vogelorte=(O,i)=>i<34?[O.dom.x-8,O.dom.y+30,O.dom.z]:i<56?[O.odig.x-6,O.odig.y+30,O.odig.z]:i<72?[120,34,620]:[1330,14,420];
export function aufstellen({O,q,steh,gruppe,karren}){
  gruppe(-22,26,[2,9]); gruppe(26,34,[8,2,5]); gruppe(-28,-30,[3,0]); steh(12,-9.5,91,Math.PI); steh(12,3.5,85,Math.PI); steh(2,52,-76,0); gruppe(-58,38,[8,9]); steh(7,18,70,.4);
  for(let i=0;i<9;i++) steh([3,1,5,6,3,7][i%6],652+(i*2%11)*8.6+(q()-.5),(i*2<11?370.6:399.4),i*2<11?0:Math.PI,-.5,-.4); for(let i=0;i<10;i++) gruppe(648+q()*92,378+q()*14,[[1,5],[6,7],[0,3],[10,6],[4,5]][i%5],.8); gruppe(700,340,[3,9,1]); gruppe(716,300,[5,6]);
  gruppe(O.dom.x-26,O.dom.z+6,[4,5,6]); steh(4,O.dom.x+11.5,O.dom.z,-H2,-.7,-.7,O.dom.y+.7); steh(5,O.dom.x+5,O.dom.z-2.4,H2,-.6,-.6,O.dom.y+.7); steh(6,O.dom.x+3.6,O.dom.z+2.2,H2,-.5,-.3,O.dom.y+.7); steh(3,O.dom.x+6.2,O.dom.z+3.4,H2,-.5,-.2,O.dom.y+.7);
  for(let i=0;i<6;i++){ const f=O.oefen[i]; steh(i===2?2:11,f[0]+(i===2?6.5:3.4),f[2]+(i%2?1.5:-1.4),-H2,-.8,-1.0,O.f1.y); } steh(0,O.f1.x+5,O.f1.z+22,2,-.4,-.4,O.f1.y); steh(0,O.f1.x+6.4,O.f1.z+43,.6,-.7,-.9,O.f1.y);
  gruppe(140,360,[0,11]); gruppe(210,500,[11,0,1]); gruppe(1346,344,[1,0,3]); steh(1,1362,362,2.4,-.6,-.6); gruppe(O.taufer.x-34,O.taufer.z+14,[1,11,1]); steh(10,-60,150,-1.2,-.9,-.2); steh(10,-59,152,-1.5,-.3,-.8);
  for(const [t,x,z,r] of [[0,742,352,1.4],[1,640,430,.3],[2,760,410,2.6],[1,1332,330,.8],[2,196,520,1.2],[0,20,-60,.7]]) karren.push({t,x,z,r,gespann:true,fest:true,ph:0,y:hoehe(x,z)});
}
export const TIERE=()=>[];

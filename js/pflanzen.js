// Barnaul: wo Baeume stehen
import {WELT,A,sBerg,sTeich,hohlweg,abstandLinie,innen,friedhof} from './plan.js';
import {hoehe,roh,rausch} from './gelaende.js';
export const sektor=(x,z)=>((Math.atan2(z-240,x-480)/6.2832+1)*8|0)%8;      // Fernbaeume in Himmelsrichtungen gebuendelt
export function pflanzen({q,alle,passt,imHof}){
  // Allee auf dem Damm und Spitalgarten (Lithografie um 1850)
  for(let i=0;i<46;i++){ const z=100+i*14.2; for(const s of [-1,1]){ if(q()<.18||Math.abs(z-411)<9||Math.abs(z-112)<8) continue; const x=-33+s*8.5+(q()-.5)*2; if(sTeich(x,z)>1.5) alle.push({x,z,y:hoehe(x,z),s:.72+q()*.45,t:q()<.55?1:0}); } }
  for(let i=0;i<60;i++){ const x=-205+q()*100,z=-55+q()*150; if(passt(x,z)||x<-96) alle.push({x,z,y:hoehe(x,z),s:.7+q()*.5,t:q()<.5?1:q()<.5?0:3}); }
  for(let i=0;i<15;i++) alle.push({x:40+i*4.1,z:-88+(i%2)*.4,y:hoehe(40+i*4.1,-88),s:.42,t:1});
  // Wald auf dem Berg
  for(let i=0;i<9000&&alle.length<6900;i++){ const x=WELT.x0+q()*2300,z=560+q()*880; const b=sBerg(x,z); if(b<16) continue; const n=rausch(x*.008,z*.008); if(q()>(n-.28)*2.2) continue; if(innen(friedhof,x,z)||abstandLinie(hohlweg,x,z)[0]<9||imHof(x,z)||!passt(x,z)) continue; if(x>250&&x<560&&z>960&&n<.6) continue; const y=hoehe(x,z); if(Math.abs(hoehe(x+3,z)-y)>2.0||Math.abs(hoehe(x,z+3)-y)>2.0) continue; alle.push({x,z,y,s:.75+q()*.5,t:q()<.72?2:0}); }
  for(let i=0;i<500;i++){ const t=q(),k=q()*4|0,a=A(...[[1290,690],[1205,812],[1142,962],[1094,1150],[1050,1600]][k]),b=A(...[[1290,690],[1205,812],[1142,962],[1094,1150],[1050,1600]][k+1]),x=a[0]+(b[0]-a[0])*t-8-q()*30,z=a[1]+(b[1]-a[1])*t+(q()-.5)*20; const y=hoehe(x,z); if(y>1.2&&z<WELT.z1&&!imHof(x,z)) alle.push({x,z,y,s:.4+q()*.4,t:3}); }
  for(let i=0;i<520;i++){ const x=1500+q()*580,z=-900+q()*2300,y=hoehe(x,z); if(y>1.5&&x>1450) alle.push({x,z,y,s:.5+q()*.6,t:q()<.7?1:0}); }
}
export function ferne({q,F}){ for(let i=0;i<26000&&F[2].length+F[0].length<9500;i++){ const a=q()*6.283,r=900+Math.pow(q(),.8)*3700,x=480+Math.cos(a)*r,z=240+Math.sin(a)*r; if(x>WELT.x0&&x<WELT.x1&&z>WELT.z0&&z<WELT.z1) continue; const ost=x>1500; const d=rausch(x*.0021,z*.0021); if(q()>(ost?(d-.42)*3:(z>300||x<-900?(d-.18)*2.4:(d-.5)*2.4))) continue; const y=roh(x,z)-1; if(y<.6) continue; F[ost?1:q()<.8?2:0].push({x,z,y,s:.9+q()*.5,t:0}); } }
// Graeser: Anzahl, Bilder im Laubatlas, Hoehe, halbe Breite, Saat
export const HALME=[[19000,[[0,2]],.34,.25,1],[1500,[[1,2],[0,2]],.55,.22,2],[1700,[[3,2],[2,2]],.30,.24,3],[700,[[2,1],[1,3]],.5,.25,4]], saat=null;

// Borisowka 1928: Figuren, Standorte, Vieh. 211 Einwohner waren es 1926.
import {person} from '../figuren.js';
import {hoehe} from '../gelaende.js';
import {teich,salz} from './plan.js';
const H2=Math.PI/2, B=(c,l)=>Object.assign([...c],{l});
export const TYP=()=>[
 person({rock:[.72,.68,.60],guertel:[.30,.18,.10],hose:[.17,.17,.20],bart:B([.40,.27,.14],.45),muetze:'kartus',mc:[.16,.16,.18]}),      // Bauer
 person({rock:[.55,.50,.42],guertel:[.45,.12,.08],hose:[.24,.22,.20],bart:B([.62,.60,.56],1.6),haar:[.62,.60,.56],muetze:'filz',stock:true}), // alter Bauer
 person({rock:[.36,.36,.25],guertel:[.28,.17,.09],hose:[.27,.27,.20],muetze:'budjonowka',haar:[.24,.16,.09]}),                           // Leiter der Lesestube
 person({rock:[.10,.085,.075],lang:.62,guertel:[.22,.13,.07],hose:[.14,.14,.16],muetze:'kartus',mc:[.10,.10,.12],tasche:true,bart:B([.20,.13,.08],.3)}), // Bevollmaechtigter
 person({frau:1,rock:[.34,.18,.16],hemd:[.86,.83,.76],tuch:[.88,.86,.80]}), person({frau:1,rock:[.18,.25,.36],hemd:[.76,.52,.44],tuch:[.76,.12,.09]}),
 person({frau:1,rock:[.15,.14,.15],hemd:[.22,.20,.22],tuch:[.16,.15,.17],stock:true,k:.93}),
 person({rock:[.70,.62,.50],guertel:[.3,.2,.12],hose:[.24,.24,.26],k:.70,haar:[.52,.38,.20]}), person({frau:1,rock:[.55,.28,.20],hemd:[.80,.74,.60],tuch:[.62,.60,.72],k:.66}),
 person({rock:[.30,.26,.34],lang:.40,guertel:[.55,.38,.16],hose:[.42,.36,.28],muetze:'tymak',mc:[.25,.16,.16],bart:B([.14,.10,.07],.6),haar:[.08,.07,.06]}), // kasachischer Hirte
 person({frau:1,rock:[.42,.14,.12],hemd:[.20,.18,.30],tuch:[.93,.92,.88]}),
 person({rock:[.44,.38,.32],hose:[.16,.15,.15],schuerze:true,bart:B([.16,.11,.07],1),muetze:'kartus',mc:[.14,.13,.13],hammer:true}),
 person({rock:[.50,.44,.34],lang:.55,guertel:[.35,.25,.15],hose:[.30,.27,.22],bart:B([.45,.36,.24],1),muetze:'filz',peitsche:true}),
 person({rock:[.86,.84,.78],guertel:[.4,.3,.2],hose:[.45,.42,.38],bart:B([.72,.70,.66],.9),haar:[.7,.68,.64],muetze:'kartus',mc:[.62,.60,.55]}),       // Mueller
 person({rock:[.82,.78,.70],guertel:[.55,.10,.08],hose:[.22,.24,.30],bart:B([.50,.34,.18],.5),haar:[.50,.34,.18],sense:true}) ];                          // Schnitter
export function aufstellen({O,q,steh,gruppe,karren}){ const h=O.haus,W=(lx,lz)=>h.W(lx,h.h.sockel,lz), im=(t,lx,lz,r,a,b)=>{ const p=W(lx,lz); steh(t,p[0],p[2],h.r+r,a,b,p[1]); };
  im(6,-h.k*1.25,2.35,h.k*2.4,-.3,-.5); im(4,h.k*.62,3.6,h.k*1.5,-.9,-.7); im(8,-h.k*.55,.85,h.k*.2,-.9,-.9);
  gruppe(30,-14,[2,7,8,5],1.3); steh(3,22,-22,.9,-.1,-.05); gruppe(17,22,[4,5],.9); gruppe(-6,-30,[1,0,1],1.1); steh(6,-10.5,96,H2,-.5,-.5); gruppe(7,150,[0,0,3],1.1); gruppe(-7,262,[4,6],.8); steh(7,4,210,.5,-.3,-.9); steh(7,5.5,212,-2.2,-.9,-.2); steh(8,-6,330,1.2); gruppe(6,430,[1,4],.9);
  { const s=O.schmiede; steh(11,s.x+Math.sin(s.r)*.75+Math.cos(s.r)*.6,s.z+Math.cos(s.r)*.75-Math.sin(s.r)*.6,s.r+Math.PI,-.35,-1.25); steh(0,s.x+Math.sin(s.r)*4.6,s.z+Math.cos(s.r)*4.6,s.r+Math.PI,-.1,-.4); }
  { const m=O.muehle,b=(u,o)=>[m.x-Math.sin(m.r)*o+Math.cos(m.r)*u,m.z-Math.cos(m.r)*o-Math.sin(m.r)*u]; const [x,z]=b(2.6,5.6); steh(13,x,z,m.r+Math.PI*.8,-.2,-.2); const [x1,z1]=b(4,6.4); steh(0,x1,z1,m.r-.9,-.5,-.4); karren.push({t:1,x:b(7,3)[0],z:b(7,3)[1],r:m.r+.5,gespann:true,fest:true,ph:0,y:hoehe(...b(7,3))}); }
  steh(0,-134,241.2,.2,-.7,-.7); steh(4,-126,256.4,2.9,-.8,-.6); steh(7,-121,258,-1.6,-.4,-.9); steh(5,-122.5,247,-1.3,-.5,-.6);
  steh(0,87.2,477.2,.8,-.9,-.8); steh(5,89.5,474.6,-.4,-.8,-.9); steh(4,95.5,485.8,2.4,-.8,-.7); steh(1,99,476,-.7,-.2,-.2); steh(0,84,484,1.9,-.9,-.5); karren.push({t:0,x:100,z:492,r:.7,gespann:true,fest:true,ph:0,y:hoehe(100,492)});
  for(let i=0;i<5;i++) steh(14,331.5+i*.4,436+i*3.4,H2+.35,-.75,-.85); for(let i=0;i<4;i++) steh([4,5,4,5][i],324-i*1.5,438+i*4.2,H2-.3+i*.4,-.8,-.7); steh(8,318,432,1); karren.push({t:0,x:306,z:452,r:2.6,gespann:true,fest:true,ph:0,y:hoehe(306,452)}); gruppe(250,520,[0,4],1); steh(14,-245,250,-1.2,-.7,-.8); steh(4,-250,254,.5,-.8,-.7);
  steh(9,526.3,-414.4,1.2,-.1,-.3); steh(10,523,-413.2,1.9,-.8,-.7); steh(9,566,-372,-2.2,-.1,-.6); steh(8,528.5,-416.5,-2.6,-.2,-.2);
  steh(12,296,-392,.9,-.1,-.7); steh(7,316,-430,-1.7,-.1,-.1); steh(0,-558.5,12.6,H2+.6,-.9,-.9); steh(0,-553.5,11.4,-H2+.6,-.9,-.9); steh(1,-566,16,2.2); karren.push({t:2,x:-548,z:-8,r:-1.2,gespann:true,fest:true,ph:0,y:hoehe(-548,-8)}); steh(6,-300,-122,-1.4,-.4,-.4); steh(5,teich.x+20.5,teich.z+27.5,-2.2,-.8,-.8,11.43); }
// Vieh: Dorfherde, Schafe der Nachbarn, Hofhunde, Huehner, Gaense
export function TIERE({q,hoefe}){ const l=[],s=(art,x,z,R=6,o={})=>l.push({art,x,z,R,...o}); for(let i=0;i<34;i++) s(i%3?'kuh':'kuh2',310+(q()-.5)*110,-410+(q()-.5)*80,30,{unruhe:.25,g:i%9===8?.62:1}); for(let i=0;i<26;i++) s('schaf',352+(q()-.5)*50,-452+(q()-.5)*40,16,{unruhe:.3}); for(let i=0;i<48;i++) s('schaf',572+(q()-.5)*70,-362+(q()-.5)*50,22,{unruhe:.3,g:i%6===5?.6:1}); s('kamel',541,-424,7,{unruhe:.12}); s('kamel',546,-418,7,{unruhe:.12}); for(let i=0;i<5;i++) s('pferd',500+q()*30,-390+q()*18,14,{unruhe:.2}); s('hund',527,-405,6,{unruhe:.5});
  for(const h of hoefe){ const X=(u,v)=>h.X(u,v),n=2+(q()*5|0); for(let i=0;i<n;i++){ const p=X((q()-.5)*(h.b-10)-h.seite*4,-h.d*.5-4-q()*12); s(q()<.62?'huhn':'huhnw',p[0],p[1],6,{unruhe:.55}); } if(h.nr%3===0){ const p=X(-h.seite*(h.b/2-6),-6); s('hund',p[0],p[1],5,{unruhe:.35}); } if(h.nr%5===1){ const p=X(-h.seite*4,-h.t*.62-8); s('pferd',p[0],p[1],5,{unruhe:.12}); } if(h.nr%6===2){ const p=X(h.seite*3,-h.t*.62-7); s('kuh',p[0],p[1],5,{unruhe:.12}); } }
  for(let i=0;i<9;i++) s('gans',9+(q()-.5)*6,112+(q()-.5)*7,9,{unruhe:.4}); for(let i=0;i<8;i++) s('gans',-8+(q()-.5)*5,372+(q()-.5)*7,8,{unruhe:.4}); for(let i=0;i<11;i++) s('gans',teich.x-26+(q()-.5)*8,teich.z+34+(q()-.5)*10,10,{unruhe:.4}); for(let i=0;i<14;i++) s('schaf',salz.x-330+(q()-.5)*40,salz.z+(q()-.5)*40,14,{unruhe:.3}); return l; }

// Stadtgrundriss nach dem Plan von 1826 (Wikimedia Commons, Barnaulplan1826.jpg).
// Abgegriffen in Bildpunkten der dreifachen Vergroesserung; Massstabsbalken: 150 Saschen = 320 m, also 1,6 m je Punkt.
// Weltsystem: X laeuft im Plan nach rechts (Azimut 54 Grad), Z nach unten, Nullpunkt ist die Demidow-Saeule.
export const M=1.6, OX=612, OY=195;
export const A=(ax,ay)=>[(ax-OX)*M,(ay-OY)*M];
const L=p=>p.map(q=>A(q[0],q[1]));
export function zufall(s){ let a=(s*2654435761)>>>0||1; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
export const WELT={x0:-1120,x1:2080,z0:-960,z1:1440};      // begehbare Karte
export const OB=0, TEICH=8.6;

// ---- Wasser
export const teich=L([[-700,430],[-640,335],[-420,300],[-150,290],[0,286],[100,284],[250,286],[400,283],[480,286],[535,294],[562,322],[572,400],[574,500],[572,600],[556,640],[470,652],[412,692],[376,736],[340,722],[282,682],[212,622],[150,594],[100,592],[70,562],[42,512],[0,492],[-150,520],[-330,500],[-520,530],[-660,500]]);
export const obWest=L([[1850,-2400],[1838,-900],[1815,-300],[1800,-60],[1730,30],[1640,150],[1570,230],[1500,330],[1450,410],[1425,530],[1380,600],[1325,650],[1278,690],[1205,810],[1140,960],[1092,1150],[1050,1600],[960,3200]]);
export const obOst=L([[1400,3200],[1420,1600],[1500,1000],[1620,710],[1670,600],[1720,500],[1800,360],[1920,180],[2060,-100],[2110,-900],[2140,-2400]]);
export const ob=[...obWest,...obOst];
// Barnaulka: [ax, ay, halbe Breite in m, Wasserspiegel]
export const barnaulka=[[604,452,4,3.3],[640,452,5,3.1],[700,454,5.5,3.0],[790,457,6,2.8],[845,461,7,2.6],[900,474,8,2.3],[960,482,9,2.0],[1020,484,9,1.7],[1068,482,9,1.5],[1105,510,10,1.2],[1135,560,11,.9],[1150,600,11,.7],[1182,638,12,.45],[1230,664,14,.2],[1285,682,18,0],[1340,692,24,0]].map(([a,b,w,h])=>[...A(a,b),w,h]);
export const nordkanal=[[600,268,3.2,6.2],[618,262,3.2,6.0],[640,280,3.2,5.4],[675,316,3.2,4.7],[740,388,3.4,3.9],[806,456,3.6,2.9]].map(([a,b,w,h])=>[...A(a,b),w,h]);
export const damm=L([[590,258],[593,350],[593,450],[596,560],[590,664]]);
export const berg=L([[-3000,900],[-900,640],[-300,604],[20,612],[110,642],[180,646],[250,722],[330,782],[402,772],[480,702],[650,687],[760,697],[880,702],[950,762],[990,850],[1000,980],[960,1200],[900,1600],[800,3200],[-3000,3200]]);
export const hohlweg=[[812,664,6.5],[776,690,9],[757,730,14],[749,800,23],[747,880,31],[745,960,35.5]].map(([a,b,h])=>[...A(a,b),h]);
export const friedhof=L([[806,770],[868,756],[895,772],[896,850],[868,908],[842,922],[770,905],[755,880],[757,812],[778,792]]);

// ---- Strassen (Namen: Stand um 1856; "?" = Zuordnung angenommen)
const Q=(n,ay,a0,a1,b,s=1)=>({n,achse:'x',c:(ay-OY)*M,von:(a0-OX)*M,bis:(a1-OX)*M,b,s});
const S=(n,ax,a0,a1,b,s=1)=>({n,achse:'z',c:(ax-OX)*M,von:(a0-OY)*M,bis:(a1-OY)*M,b,s});
export const strassen=[
 Q('',-221,-190,1790,22),Q('',-124,-190,1790,20),Q('',-34,-190,1720,20),
 Q('Kusnezkaja-Straße · Кузнецкая улица',57,-190,1640,20),
 Q('Irkutskaja-Straße · Иркутская улица',141.5,-190,1560,21),
 Q('Petropawlowskaja-Straße · Петропавловская улица',231.5,570,1530,23,.8),
 Q('Große Tobolskaja · Большая Тобольская улица',322,890,1480,25),
 Q('Kleine Tobolskaja · Малая Тобольская улица',413,890,1440,18),
 Q('Teichufer · берег заводского пруда',273,-190,568,14,.7),
 Q('',473.5,1140,1400,12),Q('',557,1170,1380,14),Q('',603,905,1000,14),
 S('',-191,-330,280,20),S('',92,-330,280,16),S('',259,-330,280,28),
 S('Ostroschny-Gasse · Острожный переулок',416,-330,280,18),
 S('Konjuschenny-Gasse · Конюшенный переулок',618,-330,141,30),
 S('Soborny-Gasse · Соборный переулок',897,-330,470,22),
 S('Moskowski-Gasse · Московский переулок',1105,-330,430,46),
 S('',1302,-330,640,20),S('',1422,-330,470,28),S('',1554,-330,140,22),
];
// ---- Bloecke [ax0, ax1, ay0, ay1, Flaggen]
const spalten=[[-180,82],[102,250],[268,406],[426,602],[634,886],[908,1080],[1124,1292],[1310,1410],[1432,1546],[1561,1742]];
const zeilen=[[-300,-231],[-211,-133],[-115,-42],[-26,49],[65,133]];
export const bloecke=[];
for(const z of zeilen) for(const s of spalten) bloecke.push([s[0],s[1],z[0],z[1]]);
bloecke.push([-180,82,150,262],[102,250,150,262],[268,406,150,262],[426,566,150,262,'spital'],[660,868,150,223,'mitte'],[960,1080,150,223,'mitte'],[1124,1292,150,223,'mitte'],[1310,1410,150,223],[1432,1546,150,223],
 [908,1080,240,311,'mitte'],[1124,1292,240,311,'mitte'],[1310,1410,240,311],[1432,1530,240,311],
 [908,1004,333,404,'mitte'],[1186,1292,333,404,'mitte'],[1310,1460,333,404],[1135,1292,423,466],[1310,1420,423,466],[1145,1292,482,549],[1310,1400,482,549],[1180,1292,566,628],[1310,1360,566,628],
 [912,1010,506,590],[912,1000,615,662]);
export const schraeg=[  // rechtes Ufer und Bergviertel: Mitte, Laenge, Tiefe, Drehung
 [1052,572,110,44,.70],[1010,690,190,26,.12],[1000,722,180,24,.12],[1130,690,110,60,.55],[640,905,200,60,.03],[640,985,200,60,.03],[420,870,170,56,.12],[420,950,170,56,.12],[860,1010,170,56,.0]].map(([a,b,w,d,r])=>({c:A(a,b),w:w*M,d:d*M,r}));

export const plaetze=[   // x0,z0,x1,z1 in Punkten
 ['Demidow-Platz · Демидовская площадь',568,143,657,246],['Kathedralplatz · Соборная площадь',868,145,960,240],['Handelsplatz · Торговая площадь',1004,325,1124,470],['Heumarkt · Сенная площадь',204,-86,308,8]].map(([n,a,b,c,d])=>({n,x0:(a-OX)*M,z0:(b-OY)*M,x1:(c-OX)*M,z1:(d-OY)*M}));
export const werk={x0:(576-OX)*M,z0:(248-OY)*M,x1:(860-OX)*M,z1:(664-OY)*M};

// ---- Geometriehilfen
export function abstandLinie(p,x,z){ let d=1e9,i0=0,t0=0; for(let i=0;i<p.length-1;i++){ const a=p[i],b=p[i+1],ux=b[0]-a[0],uz=b[1]-a[1]; let t=((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz); t=t<0?0:t>1?1:t; const dx=x-a[0]-ux*t,dz=z-a[1]-uz*t,q=dx*dx+dz*dz; if(q<d){ d=q;i0=i;t0=t; } } return [Math.sqrt(d),i0,t0]; }
export function innen(p,x,z){ let c=false; for(let i=0,j=p.length-1;i<p.length;j=i++){ const a=p[i],b=p[j]; if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; }
const zu=p=>[...p,p[0]]; const tZ=zu(teich),bZ=zu(berg);
export const sTeich=(x,z)=>{ const d=abstandLinie(tZ,x,z)[0]; return innen(teich,x,z)?-d:d; };
export const sBerg=(x,z)=>{ const d=abstandLinie(bZ,x,z)[0]; return innen(berg,x,z)?d:-d; };      // positiv im Berg
export const sOb=(x,z)=>{ const d=Math.min(abstandLinie(obWest,x,z)[0],abstandLinie(obOst,x,z)[0]); return innen(ob,x,z)?-d:d; };
export const flussAn=(p,x,z)=>{ const [d,i,t]=abstandLinie(p,x,z),a=p[i],b=p[i+1]; return [d,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t]; };

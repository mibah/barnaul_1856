// Rauschen und weiche Stufen, von allen Orten genutzt
export const ss=(a,b,x)=>{ x=(x-a)/(b-a); x=x<0?0:x>1?1:x; return x*x*(3-2*x); };
const h2=(x,z)=>{ let n=Math.imul(x,374761393)+Math.imul(z,668265263)|0; n=Math.imul(n^n>>>13,1274126177); return ((n^n>>>16)>>>0)/4294967296; };
export function rausch(x,z){ const i=Math.floor(x),k=Math.floor(z),f=x-i,g=z-k,u=f*f*(3-2*f),v=g*g*(3-2*g); return (h2(i,k)*(1-u)+h2(i+1,k)*u)*(1-v)+(h2(i,k+1)*(1-u)+h2(i+1,k+1)*u)*v; }
export const fbm=(x,z)=>rausch(x,z)*.55+rausch(x*2.1+7,z*2.1)*.3+rausch(x*4.3,z*4.3+3)*.15;
// Zufall mit Saat, Abstand zu einem Linienzug, Punkt im Vieleck
export function zufall(s){ let a=(s*2654435761)>>>0||1; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
export function abstandLinie(p,x,z){ let d=1e9,i0=0,t0=0; for(let i=0;i<p.length-1;i++){ const a=p[i],b=p[i+1],ux=b[0]-a[0],uz=b[1]-a[1]; let t=((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz); t=t<0?0:t>1?1:t; const dx=x-a[0]-ux*t,dz=z-a[1]-uz*t,q=dx*dx+dz*dz; if(q<d){ d=q;i0=i;t0=t; } } return [Math.sqrt(d),i0,t0]; }
export function innen(p,x,z){ let c=false; for(let i=0,j=p.length-1;i<p.length;j=i++){ const a=p[i],b=p[j]; if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; }
// Strassen duerfen schraeg liegen: s.w dreht um (s.px,s.pz). Umrechnung in den Rahmen der Strasse und zurueck
export const strLok=(s,x,z)=>{ if(!s.w) return [x,z]; const c=Math.cos(s.w),i=Math.sin(s.w),dx=x-s.px,dz=z-s.pz; return [dx*c-dz*i,dx*i+dz*c]; };
export const strWelt=(s,x,z)=>{ if(!s.w) return [x,z]; const c=Math.cos(s.w),i=Math.sin(s.w); return [s.px+x*c+z*i,s.pz-x*i+z*c]; };

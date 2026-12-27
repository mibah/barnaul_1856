// Ich-Perspektive: Tastatur bewegt, Maus richtet nur den Blick
import * as THREE from 'three';
import {nahe} from './bau.js';
import {hoehe,wasserBei} from './gelaende.js';
import {WELT} from './plan.js';
import {nachbarn} from './leben.js';
export const S={x:0,y:12,z:34,vx:0,vy:0,vz:0,gier:Math.PI,neig:0,auge:1.68,boden:true,flug:false,wasser:false,innen:false,schritt:0,tempo:0,empf:1,ritt:null};
export const tasten=new Set(); const RUHE=matchMedia('(prefers-reduced-motion:reduce)').matches; const R=.34, HOCH=1.74;
export function boden(x,z,y){ let h=hoehe(x,z),art='erde'; for(const o of nahe(x,z,.4)){ if(o.y1>y+.52||o.y1<=h) continue; const dx=x-o.x,dz=z-o.z; if(Math.abs(dx*o.c-dz*o.s)<o.w+.12&&Math.abs(dx*o.s+dz*o.c)<o.d+.12){ h=o.y1; art='fest'; } } return [h,art]; }
function schieben(p,y,hoch,R){ for(let k=0;k<3;k++){ let r=false; for(const o of nahe(p.x,p.z,R+.1)){ if(o.y1<=y+.52||o.y0>=y+hoch) continue; const dx=p.x-o.x,dz=p.z-o.z,u=dx*o.c-dz*o.s,v=dx*o.s+dz*o.c,cu=Math.max(-o.w,Math.min(o.w,u)),cv=Math.max(-o.d,Math.min(o.d,v)); let eu=u-cu,ev=v-cv,d=Math.hypot(eu,ev); if(d>=R) continue; let nu,nv; if(d>1e-5){ const k=(R-d)/d; nu=eu*k;nv=ev*k; } else { const a=o.w-Math.abs(u),b=o.d-Math.abs(v); if(a<b){ nu=(a+R)*Math.sign(u||1);nv=0; } else { nv=(b+R)*Math.sign(v||1);nu=0; } } p.x+=nu*o.c+nv*o.s; p.z+=-nu*o.s+nv*o.c; r=true; } if(!r) break; } }
export function takt(dt,frei){ const T=c=>frei&&tasten.has(c), vor=(T('KeyW')||T('ArrowUp')?1:0)-(T('KeyS')||T('ArrowDown')?1:0)+(frei&&(S.stickY||(S.auto?1:0))||0), sei=(T('KeyD')||T('ArrowRight')?1:0)-(T('KeyA')||T('ArrowLeft')?1:0)+(frei&&S.stickX||0); const renn=T('ShiftLeft')||T('ShiftRight')||S.stickR||S.rennAn,duck=T('KeyC')||T('ControlLeft'); let l=Math.hypot(vor,sei); const n=l>1?1/l:1,s=Math.sin(S.gier),c=Math.cos(S.gier);
  let wx=(s*vor-c*sei)*n,wz=(c*vor+s*sei)*n;
  if(S.flug){ const v=renn?95:26,cp=Math.cos(S.neig),sp=Math.sin(S.neig); const hx=(s*vor*cp-c*sei)*n,hz=(c*vor*cp+s*sei)*n,hy=vor*sp*n+(T('Space')?1:0)-(duck?1:0),k=1-Math.exp(-dt*5); S.vx+=(hx*v-S.vx)*k;S.vz+=(hz*v-S.vz)*k;S.vy+=(hy*v-S.vy)*k; S.x+=S.vx*dt;S.z+=S.vz*dt;S.y+=S.vy*dt; const g=hoehe(S.x,S.z); if(S.y<g+.4){ S.y=g+.4; } S.y=Math.min(S.y,420); grenze(); S.augeY=S.y+S.auge; S.tempo=0; return; }
  const reit=!!S.ritt; const w=wasserBei(S.x,S.z),g0=hoehe(S.x,S.z); S.wasser=w-g0>1.15&&S.y<w-.9; const tief=Math.max(0,Math.min(1,(w-S.y)/1.1));
  // Pferd: Schritt, Trab, Galopp
  const v=(reit?(duck?1.9:renn?13:5.5)*(vor<0?.35:1)*(vor===0?.45:1):duck?1.7:renn?8.2:3.5)*(S.wasser?.45:1-.45*tief), k=1-Math.exp(-dt*(reit?1.9:S.boden?13:2.2)); S.vx+=(wx*v-S.vx)*k;S.vz+=(wz*v-S.vz)*k;
  // steile Haenge bremsen
  { const sp=Math.hypot(S.vx,S.vz); if(sp>.2&&S.boden){ const st=(hoehe(S.x+S.vx/sp*.7,S.z+S.vz/sp*.7)-g0)/.7; if(st>.55&&Math.abs(S.y-g0)<.3){ const f=Math.max(st>1.35?0:.18,1-(st-.55)*1.1); S.vx*=f;S.vz*=f; } } }
  if(T('Space')&&S.boden&&!S.sprung){ S.vy=reit?5.6:5.0; S.boden=false; S.sprung=true; S.ereignis='sprung'; } if(!T('Space')) S.sprung=false;
  const N=Math.max(1,Math.ceil(Math.hypot(S.vx,S.vz)*dt/.2)),h=reit?2.3:duck?1.15:HOCH,RR=reit?.62:R,ax=S.x,az=S.z; for(let i=0;i<N;i++){ S.x+=S.vx*dt/N;S.z+=S.vz*dt/N; for(const [x,z,r,y] of nachbarn){ const dx=S.x-x,dz=S.z-z,d=Math.hypot(dx,dz); if(d<r+RR&&d>1e-4&&Math.abs(S.y-y)<1.6){ S.x+=dx/d*(r+RR-d);S.z+=dz/d*(r+RR-d); } } schieben(S,S.y,h,RR); } grenze();
  const weg=Math.hypot(S.x-ax,S.z-az); S.tempo=weg/Math.max(dt,1e-4); if(S.tempo<Math.hypot(S.vx,S.vz)*.5){ S.vx=(S.x-ax)/Math.max(dt,1e-3);S.vz=(S.z-az)/Math.max(dt,1e-3); }
  const [b,art]=boden(S.x,S.z,S.y); S.art=art; if(S.wasser){ const z=w-1.32; S.vy+=((z-S.y)*4-S.vy)*Math.min(1,dt*5); S.y+=S.vy*dt; S.boden=true; }
  else { S.vy-=14.5*dt; S.y+=S.vy*dt; if(S.y<=b||(S.boden&&S.vy<=0&&S.y-b<.55)){ if(!S.boden&&S.vy<-3) S.ereignis='landung'; S.y=b; S.vy=0; S.boden=true; } else if(S.y>b+.06) S.boden=false; }
  if(S.boden&&S.tempo>.4){ S.schritt+=weg; const L=reit?(S.tempo>8?1.75:.95):renn?1.5:duck?.6:.82; if(S.schritt>L){ S.schritt=0; S.fuss=true; } }
  const a=reit?2.32:duck?1.02:1.68; S.auge+=(a-S.auge)*Math.min(1,dt*10); S.wipp=(S.wipp||0)+weg*(reit?(S.tempo>8?1.7:2.6):renn?2.1:3.8); S.amp=(S.amp||0)+((S.boden?Math.min(1,S.tempo/4):0)-(S.amp||0))*Math.min(1,dt*8); const z=S.y+S.auge; S.augeY=S.augeY===undefined||Math.abs(S.augeY-z)>1.6?z:S.augeY+(z-S.augeY)*Math.min(1,dt*(S.boden?16:60)); }
function grenze(){ S.x=Math.max(WELT.x0+30,Math.min(WELT.x1-30,S.x)); S.z=Math.max(WELT.z0+25,Math.min(WELT.z1-25,S.z)); }
export function kamera(cam){ const b=S.flug||RUHE?0:S.amp||0; const h=S.ritt?.30:0; cam.position.set(S.x-Math.sin(S.gier)*h+Math.cos(S.gier)*Math.cos(S.wipp*.5||0)*.016*b,S.augeY+Math.sin(S.wipp||0)*(S.ritt?.06:.026)*b,S.z-Math.cos(S.gier)*h); cam.rotation.set(S.neig,S.gier+Math.PI,0,'YXZ'); }
export function setzen(x,z,gier,neig=0){ Object.assign(S,{x,z,gier,neig,vx:0,vy:0,vz:0,flug:false,boden:true}); let y=hoehe(x,z); for(const o of nahe(x,z,.4)){ const dx=x-o.x,dz=z-o.z; if(Math.abs(dx*o.c-dz*o.s)<o.w&&Math.abs(dx*o.s+dz*o.c)<o.d&&o.y1>y&&o.y1<y+1.4) y=o.y1; } S.y=y; S.augeY=undefined; }
export function schauen(dx,dy){ if(Math.abs(dx)>420||Math.abs(dy)>420) return; const k=.0021*S.empf; S.gier-=dx*k; S.neig=Math.max(-1.52,Math.min(1.52,S.neig-dy*k)); }

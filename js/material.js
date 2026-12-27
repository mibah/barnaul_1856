// Materialien: eine Texturreihe fuer alles Gebaute, dazu Boden, Laub, Wasser, Himmel
import * as THREE from 'three';
export const uni={ uZeit:{value:0}, uSonne:{value:new THREE.Vector3(0,1,0)}, uSonneFarbe:{value:new THREE.Color(1,1,1)}, uNacht:{value:0}, uDunst:{value:new THREE.Color(.6,.7,.8)}, uDunstDichte:{value:1.6e-4},
  uFarbe:{value:null}, uRelief:{value:null}, uBodenF:{value:null}, uBodenR:{value:null}, uBoden:{value:null}, uSpur:{value:null}, uHoehe:{value:null}, uWelt:{value:new THREE.Vector4(0,0,1,1)}, uHWelt:{value:new THREE.Vector4(0,0,1,1)}, uRausch:{value:null}, uWellen:{value:null}, uLaub:{value:null},
  uInnen:{value:Array.from({length:4},()=>new THREE.Vector4(1e6,1e6,1,1))}, uInnenY:{value:Array.from({length:4},()=>new THREE.Vector2(0,1))}, uLicht:{value:Array.from({length:10},()=>new THREE.Vector4(0,-1e3,0,0))}, uLichtF:{value:Array.from({length:10},()=>new THREE.Color(0,0,0))},
  uZenit:{value:new THREE.Color()}, uHorizont:{value:new THREE.Color()}, uGlut:{value:new THREE.Color()}, uWolken:{value:.5}, uMond:{value:new THREE.Vector3(0,1,0)}, uAuge:{value:new THREE.Vector3()}, uWind:{value:1}, uFeld:{value:null}, uSteppe:{value:0}, uTag:{value:new THREE.Color(1,1,1)} };

// --- Eingriffe in three: Dunst mit Hoehe und Sonnenton, zwei Schattenstufen fuer ein Sonnenlicht
const SC=THREE.ShaderChunk;
SC.fog_pars_vertex='#ifdef USE_FOG\n varying vec3 vDw;\n#endif'; SC.fog_vertex='#ifdef USE_FOG\n vDw=(inverse(viewMatrix)*mvPosition).xyz;\n#endif';
SC.fog_pars_fragment=`#ifdef USE_FOG
 varying vec3 vDw; uniform vec3 fogColor; uniform float fogDensity; uniform vec3 uSonne,uSonneFarbe;
 vec3 dunst(vec3 c,vec3 w){ vec3 d=w-cameraPosition; float l=length(d); d/=max(l,.001); float hm=max(0.,.5*(w.y+cameraPosition.y)); float f=1.-exp(-pow(l*fogDensity*exp(-hm/420.),1.12)); float s=max(dot(d,uSonne),0.); return mix(c,fogColor+uSonneFarbe*(.013*pow(s,4.)+.028*pow(s,24.)),f); }
#endif`; SC.fog_fragment='#ifdef USE_FOG\n gl_FragColor.rgb=dunst(gl_FragColor.rgb,vDw);\n#endif';
{ const a=SC.lights_fragment_begin, i=a.indexOf('#if ( NUM_DIR_LIGHTS > 0 )'), j=a.indexOf('#endif',a.indexOf('#pragma unroll_loop_end',i))+6;
  SC.lights_fragment_begin=a.slice(0,i)+`
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
 { DirectionalLight dl=directionalLights[0]; getDirectionalLightInfo(dl,directLight);
 #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
  if(receiveShadow){ DirectionalLightShadow q0=directionalLightShadows[0],q1=directionalLightShadows[1]; vec3 c0=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w; float e=max(abs(c0.x-.5),abs(c0.y-.5)); float k=smoothstep(.40,.485,e); float s=1.;
   if(k<1.) s=getShadow(directionalShadowMap[0],q0.shadowMapSize,q0.shadowIntensity,q0.shadowBias,q0.shadowRadius,vDirectionalShadowCoord[0]);
   if(k>0.) s=mix(s,getShadow(directionalShadowMap[1],q1.shadowMapSize,q1.shadowIntensity,q1.shadowBias,q1.shadowRadius,vDirectionalShadowCoord[1]),k);
   directLight.color*=s; }
 #endif
 RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight); }
#endif`+a.slice(j); }
SC.opaque_fragment+=`
 { uvec3 nb=floatBitsToUint(gl_FragColor.rgb)&uvec3(0x7f800000u); if(nb.x==0x7f800000u||nb.y==0x7f800000u||nb.z==0x7f800000u) gl_FragColor.rgb=vec3(0.); gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(14.)); }`;

{ const t=new THREE.DataTexture(new Uint8Array(4),1,1); t.needsUpdate=true; uni.uFeld.value=t; }      // Orte ohne Felder
const KOPF=`
 uniform highp sampler2D uRausch; varying vec3 vWp;
 uniform vec4 uInnen[4]; uniform vec2 uInnenY[4]; uniform vec4 uLicht[10]; uniform vec3 uLichtF[10]; uniform float uNacht,uZeit; uniform vec3 uTag;
 float r1(vec2 p){ return texture2D(uRausch,p).r; }
 float drin(vec3 w){ float k=0.; for(int i=0;i<4;i++){ vec4 b=uInnen[i]; vec2 d=abs(w.xz-b.xy)-b.zw; if(w.y>uInnenY[i].x&&w.y<uInnenY[i].y) k=max(k,smoothstep(.2,.06,max(d.x,d.y))); } return k; }
 vec3 reliefN(vec3 N,vec3 m,vec2 uv,vec3 vp){ vec3 q0=dFdx(vp),q1=dFdy(vp); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 a=cross(q1,N),b=cross(N,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float d=max(dot(T,T),dot(B,B)); float s=d==0.?0.:inversesqrt(d); return normalize(T*(m.x*s)+B*(m.y*s)+N*m.z); }`;
const INNENLICHT=`#include <lights_fragment_maps>
  float dk=drin(vWp); if(dk>0.){ float ik=mix(1.,.16,dk); irradiance*=ik; radiance*=mix(1.,.10,dk);
   vec3 wn=inverseTransformDirection(normal,viewMatrix),su=vec3(0.); for(int i=0;i<10;i++){ vec3 d=uLicht[i].xyz-vWp; float q=dot(d,d); if(q<1200.) su+=uLichtF[i]*uLicht[i].w*(.25+.75*max(dot(wn,d*inversesqrt(q)),0.))/(1.+q*.32); } irradiance+=su*dk*(.92+.08*sin(uZeit*9.)*sin(uZeit*6.3)); }`;
const vWP=s=>s.replace('#include <common>','#include <common>\n varying vec3 vWp;').replace('#include <project_vertex>',`#include <project_vertex>
  { vec4 w=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   w=instanceMatrix*w;
  #endif
  vWp=(modelMatrix*w).xyz; }`);
const mit=(m,...n)=>{ for(const k of n) m.uniforms[k]=uni[k]; };
const ALLG=['uRausch','uInnen','uInnenY','uLicht','uLichtF','uNacht','uZeit','uSonne','uSonneFarbe','uTag'];

// Schichten der Texturreihe
export const T={LOG:0,BRETT:1,PUTZ:2,KALK:3,DACH:4,STEIN:5,FARBE:6,BLECH:7,ZIEGEL:8,KOHLE:9,DIELE:10,PFLASTER:11,STOFF:12,GLAS:13,METALL:14,HEU:15,GLUT:16,GOLD:17,LICHT:18};
export const MASS=[.5,.62,.25,.55,.62,.42,.9,.7,.55,.3,.55,.4,1.2,.3,.5,.6,1,1,.3];       // Wiederholungen je Meter

// Gehen: Teil 1/2 Beine, 3/4 Arme, 5 Rad
const GANG=`attribute float teil; attribute vec4 gang; attribute vec3 gelenk;
 mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0.,0.,c,s,0.,-s,c); }
 void gehen(inout vec3 p,inout vec3 n){ float a=0.; int t=int(teil+.5); float w=sin(gang.x);
  if(t==1) a=w*gang.y; else if(t==2) a=-w*gang.y; else if(t==3) a=-w*gang.y*.8+gang.z; else if(t==4) a=w*gang.y*.8+gang.w; else if(t==5) a=-gang.x*.8; else if(t==0) p.y+=abs(cos(gang.x))*.03*gang.y;
  if(a!=0.){ mat3 R=rx(a); p=R*(p-gelenk)+gelenk; n=R*n; } }`;
const gangV=s=>s.replace('#include <common>','#include <common>\n'+GANG).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n vec3 gp=position; gehen(gp,objectNormal);').replace('#include <begin_vertex>','vec3 transformed=gp;');

// feld: Halmdach reifer Felder; um den Betrachter bleibt es offen, dort stehen einzelne Pflanzen
export function weltMaterial({figur=false,feld=false,seiten=THREE.FrontSide}={}){
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0,side:seiten,shadowSide:THREE.DoubleSide});
  m.onBeforeCompile=s=>{ mit(s,...ALLG,'uFarbe','uRelief');
    let v=vWP(s.vertexShader); if(figur) v=gangV(v);
    s.vertexShader=v.replace('#include <common>','#include <common>\n attribute float lage; attribute vec2 uvw; varying float vLage; varying vec2 vUvw;').replace('#include <project_vertex>','#include <project_vertex>\n vLage=lage; vUvw=uvw;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+KOPF+`\n uniform highp sampler2DArray uFarbe,uRelief; varying float vLage; varying vec2 vUvw;`)
     .replace('#include <map_fragment>',`float lg=floor(vLage+.5); float ls=min(lg,14.); if(lg==15.) ls=15.; if(lg==16.) ls=14.; vec3 ta=texture(uFarbe,vec3(vUvw,ls)).rgb,tn=texture(uRelief,vec3(vUvw,ls)).rgb; diffuseColor.rgb*=ta;
       { float g=r1(vWp.xz*.013+vWp.y*.021)*.6+r1(vWp.zx*.07+vWp.y*.09)*.4; diffuseColor.rgb*=mix(.84,1.14,g); }${feld?`
       { float e=distance(vWp,cameraPosition); bool so=vColor.g>vColor.r*1.02; if(e<(so?9.+9.*r1(vWp.xz*.23):3.2+4.*r1(vWp.xz*.31))) discard; diffuseColor.rgb*=mix(.74,1.22,r1(vWp.xz*(so?.21:.043))*.6+r1(vWp.zx*.17)*.4); if(so){ vec2 z=floor(vWp.xz*1.35); float h=fract(sin(dot(z,vec2(12.99,78.23)))*43758.5); float k=smoothstep(.46,.18,length(fract(vWp.xz*1.35)-.5+.25*(vec2(h,fract(h*7.7))-.5)))*step(.25,h); k=mix(k,.30,smoothstep(60.,170.,e)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.42,.015),k*.85); } }`:''}`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=lg==17.?.28:tn.b;').replace('#include <metalnessmap_fragment>','float metalnessFactor=lg==17.?1.:0.;')
     .replace('#include <normal_fragment_maps>',`{ vec3 mm=vec3((tn.rg*2.-1.)*(gl_FrontFacing?1.:-1.),0.); mm.z=sqrt(max(.05,1.-dot(mm.xy,mm.xy))); normal=reliefN(normal,mm,vUvw,-vViewPosition); }`)
     .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
       if(lg==16.) totalEmissiveRadiance+=diffuseColor.rgb*(5.+2.*r1(vWp.xy*.3+uZeit*.15)*r1(vWp.zy*.5-uZeit*.11));
       if(lg==18.) totalEmissiveRadiance+=uTag*diffuseColor.rgb*(.75+.5*r1(vUvw*.4));
       if(lg==13.&&uNacht>.02){ float h=fract(sin(dot(floor(vWp.xz*.13),vec2(12.99,78.2)))*43758.5); totalEmissiveRadiance+=vec3(1.,.52,.18)*uNacht*step(.62,h)*(.55+.45*fract(h*17.))*1.5; }`)
     .replace('#include <lights_fragment_maps>',INNENLICHT); };
  m.customProgramCacheKey=()=>'welt'+figur+feld; return m; }
export function gangTiefe(){ const m=new THREE.MeshDepthMaterial({side:THREE.DoubleSide}); m.onBeforeCompile=s=>{ s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+GANG).replace('#include <begin_vertex>','vec3 transformed=position; vec3 nn=vec3(0.,1.,0.); gehen(transformed,nn);'); }; return m; }

// satz: eigene uBoden, uSpur, uFeld, uWelt fuer ein Kartenstueck, sonst die gemeinsamen
export function bodenMaterial(satz=null){ const m=new THREE.MeshStandardMaterial({roughness:1,side:THREE.DoubleSide});
  m.onBeforeCompile=s=>{ mit(s,...ALLG,'uBodenF','uBodenR','uBoden','uSpur','uWelt','uFeld','uSteppe'); if(satz) Object.assign(s.uniforms,satz); s.vertexShader=vWP(s.vertexShader);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+KOPF+`\n uniform highp sampler2DArray uBodenF,uBodenR; uniform sampler2D uBoden,uSpur,uFeld; uniform vec4 uWelt; uniform float uSteppe; vec3 bn; float bR;
      void lage(int i,vec2 uv,out vec3 c,out vec3 n){ c=texture(uBodenF,vec3(uv,float(i))).rgb; n=texture(uBodenR,vec3(uv,float(i))).rgb; }`)
     .replace('#include <map_fragment>',`{ vec2 p=vWp.xz, k=(p-uWelt.xy)/uWelt.zw; bool drau=k.x<0.||k.x>1.||k.y<0.||k.y>1.; vec4 b=drau?vec4(.05,1.,0.,0.):texture2D(uBoden,k), sp=drau?vec4(0.):texture2D(uSpur,k);
      float d=length(vWp-cameraPosition), n1=r1(p*.0023),n2=r1(p*.0087+.3),n3=r1(p.yx*.053+.7), nah=smoothstep(140.,30.,d), weit=uSteppe*smoothstep(90.,420.,d); if(weit>0.) n3=mix(n3,r1(p*.0171+vec2(.2,.6))*.5+r1(p.yx*.0061+.4)*.5,weit);      // von weitem keine sichtbaren Kacheln
      float grob=(n2-.5)*.55+(n3-.5)*.5; vec3 c0,c1,c2,c3,r0,r1_,r2,r3; vec2 q=p*.24, qf=p.yx*.041;
      lage(0,q,c0,r0); lage(1,p*.31,c1,r1_); lage(2,q*1.1,c2,r2); lage(3,p*.2,c3,r3);
      vec3 f0=texture(uBodenF,vec3(qf,0.)).rgb; c0=mix(c0,sqrt(c0*f0),.5)*mix(.72,1.26,n2*.55+n3*.45); { vec3 g2=texture(uBodenF,vec3(p.yx*.053,1.)).rgb; if(weit>0.) g2=mix(g2,textureLod(uBodenF,vec3(.5,.5,1.),12.).rgb,weit); c1=mix(sqrt(c1*g2),g2,smoothstep(25.,160.,d)*.6)*mix(1.0,1.45,n3); } c1*=mix(vec3(.80,.88,.70),vec3(1.25,1.12,.80),n1*.6+n2*.4); c1=mix(c1,c1*vec3(1.35,1.18,.7),smoothstep(.55,.8,r1(p*.0013+.13))*.6);
      if(uSteppe>0.){ float tr=smoothstep(.25,.75,n1*.5+n2*.35+n3*.25); vec3 hb=vec3(3.35,2.62,1.18)*dot(c1,vec3(.3,.6,.1))*mix(.85,1.2,tr); c1=mix(c1,hb,uSteppe*mix(.55,.97,tr)); }
      float wg=smoothstep(.30,.62,b.g+grob*.75), ws=smoothstep(.30,.72,b.a+grob*.6), wd=smoothstep(.25,.75,b.b+grob*.5);
      vec3 c=mix(c0,c2,ws), rr=mix(r0,r2,ws); c=mix(c,c3*vec3(.52,.50,.50),wd); 
      // Radspuren und festgefahrene Mitte
      float rv=0.; if(sp.g>.02&&nah>0.){ float l=(sp.r*255.-128.)/8., la=sp.b>.5?p.y:p.x, sw=(r1(vec2(la*.006,.37))-.5)*3.2+(r1(vec2(la*.021,.71))-.5)*.9; for(int i=0;i<2;i++){ float m=float(i)*4.4-2.2+sw*(i==0?1.:-.8); for(int j=0;j<2;j++){ float e=l-m-(float(j)*1.5-.75); rv+=exp(-e*e*26.)*(.6+.8*r1(vec2(la*.05,float(i)+e*.1))); } } rv*=sp.g*nah*(1.-wg); c*=1.-.40*min(rv,1.); float ml=min(abs(l-2.2-sw*.0),abs(l+2.2)); wg=max(wg,smoothstep(.5,.72,n3+.12)*smoothstep(3.6,5.6,abs(l))*.55*sp.g); }
      c=mix(c,c1,wg); rr=mix(rr,r1_,wg); c*=mix(.86,1.12,n1); 
      { vec4 fe=drau?vec4(0.):texture2D(uFeld,k); if(fe.r+fe.g+fe.b+fe.a>.02){ float rz=.5+.5*sin(p.x*13.+n3*3.); c=mix(c,c*vec3(1.05,.86,.62),smoothstep(.3,.7,fe.r)); c=mix(c,c*vec3(.62,.62,.42),smoothstep(.3,.7,fe.g)); c=mix(c,mix(c,vec3(.40,.28,.115)*mix(.75,1.25,n3),.62+.25*rz*nah),smoothstep(.3,.7,fe.b)*.85); float gb=.5+.5*sin(p.x*7.4); c=mix(c,mix(c*.75,vec3(.055,.085,.022)*mix(.7,1.4,n3),smoothstep(.35,.75,gb+(n3-.5)*.5)),smoothstep(.4,.6,fe.a)*.9); } }
      if(uSteppe>0.){ vec4 fw=texture2D(uFeld,k); float wa=smoothstep(.10,.20,min(fw.r,fw.a))*(1.-smoothstep(.3,.4,max(fw.r,fw.a)))*smoothstep(260.,900.,length(vWp-cameraPosition)); c=mix(c,vec3(.030,.052,.017)*mix(.45,1.7,n3*.6+n2*.4),wa*.93); }
      if(uSteppe>0.){ float sy=vWp.y+(n2-.5)*.5; c=mix(c,vec3(.17,.052,.035)*mix(.7,1.35,n3),smoothstep(9.15,8.95,sy)*smoothstep(8.55,8.75,sy)*smoothstep(.40,.62,n3*.5+n2*.5)*.72); c=mix(c,vec3(.62,.60,.56)*mix(.75,1.1,n3),smoothstep(8.85,8.5,sy)*.5); c*=mix(1.,.35,smoothstep(8.36,8.2,vWp.y)); }
      diffuseColor.rgb=c; bn=vec3(rr.rg*2.-1.,0.)*mix(1.1,.3,smoothstep(20.,180.,d)); bR=mix(rr.b,1.,.4); }`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(bR,.55,1.);').replace('#include <aomap_fragment>','#include <aomap_fragment>\n reflectedLight.directSpecular*=.22; reflectedLight.indirectSpecular*=.3;')
     .replace('#include <normal_fragment_maps>','{ vec3 mm=vec3(bn.xy,sqrt(max(.1,1.-dot(bn.xy,bn.xy)))); normal=reliefN(normal,mm,vWp.xz*vec2(1.,-1.),-vViewPosition); }')
     .replace('#include <lights_fragment_maps>',INNENLICHT); };
  m.customProgramCacheKey=()=>'boden'; return m; }

// gras: Halme rund um den Betrachter; feld: {kanal:'r|g', weit, map, ton} statt Gras eine Feldfrucht
export function laubMaterial(gras=false,feld=null){ const m=new THREE.MeshStandardMaterial({map:feld?.map||uni.uLaub.value,alphaTest:.42,side:THREE.DoubleSide,roughness:.82,vertexColors:!gras});
  m.onBeforeCompile=s=>{ mit(s,'uZeit','uSonne','uSonneFarbe','uWind','uBoden','uHoehe','uWelt','uAuge','uRausch','uFeld','uSteppe','uHWelt');
    if(gras){ s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      uniform float uZeit,uWind; uniform vec3 uAuge; uniform vec4 uWelt,uHWelt; uniform sampler2D uBoden,uRausch,uFeld; uniform float uSteppe; uniform highp sampler2D uHoehe; attribute vec4 halm; varying float vH; varying vec3 vT;
      float hh(vec2 p){ vec2 f=(p-uHWelt.xy)/4.; ivec2 i=ivec2(floor(f)); vec2 u=fract(f); float a=texelFetch(uHoehe,i,0).r,b=texelFetch(uHoehe,i+ivec2(1,0),0).r,c=texelFetch(uHoehe,i+ivec2(0,1),0).r,d=texelFetch(uHoehe,i+ivec2(1,1),0).r; return u.x+u.y<1.?a+(b-a)*u.x+(c-a)*u.y:d+(c-d)*(1.-u.x)+(b-d)*(1.-u.y); }`)
      .replace('#include <begin_vertex>',`vec3 transformed; { const float R=${(feld?.weit||46).toFixed(1)}; vec2 o=halm.xy*R*2.; vec2 p=o+floor((uAuge.xz-o)/(R*2.)+.5)*R*2.; float d=length(p-uAuge.xz); vec4 b=texture2D(uBoden,(p-uWelt.xy)/uWelt.zw); float n=texture2D(uRausch,p*.017).r; ${feld?`float g=step(.55,texture2D(uFeld,(p-uWelt.xy)/uWelt.zw).${feld.kanal})*smoothstep(R,R*.86,d)*step(halm.w,smoothstep(R,R*.25,d)*.75+.35);`:`float g=smoothstep(.45,.8,b.g+(n-.5)*.7)*smoothstep(R,R*.7,d)*step(halm.w,smoothstep(R,8.,d)*.8+.25);`}
        float a=halm.z*6.283, gr=g*${feld?'(.86+.26*fract(halm.w*13.7))':'(.55+.8*fract(halm.w*13.7))*(.6+.8*n)'}; vec3 q=vec3(position.x*cos(a)-position.z*sin(a),position.y,position.x*sin(a)+position.z*cos(a))*gr; float w=q.y*uWind; q.xz+=w*vec2(.16*sin(uZeit*1.7+p.x*.35+p.y*.22),.12*cos(uZeit*1.3+p.y*.4)); vH=position.y; vT=${feld?`vec3(${feld.ton.map(v=>v.toFixed(3)).join(',')})*mix(.82,1.15,n)`:'mix(mix(vec3(.72,.92,.60),vec3(1.05,1.05,.66),n),mix(vec3(1.05,1.0,.62),vec3(1.75,1.42,.80),n),uSteppe)'}; transformed=g<.02?vec3(0.,-1e4,0.):vec3(p.x+q.x,hh(p)+q.y-.03,p.y+q.z); }`)
      .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n varying float vH; varying vec3 vT;').replace('#include <map_fragment>',`#include <map_fragment>\n diffuseColor.rgb*=vT*mix(.42,1.05,clamp(vH*${feld?(1/feld.hoch).toFixed(2):'2.2'},0.,1.));`).replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);'); }
    else { s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n uniform float uZeit,uWind;').replace('#include <begin_vertex>',`#include <begin_vertex>
      #ifdef USE_INSTANCING
       { vec3 o=instanceMatrix[3].xyz; float k=color.a*uWind; transformed.x+=k*(.10*sin(uZeit*1.1+o.x*.3+position.y*.35)+.035*sin(uZeit*4.1+position.x*2.+position.y)); transformed.z+=k*(.07*cos(uZeit*.9+o.z*.3+position.x*.3)+.03*sin(uZeit*3.7+position.z*2.)); }
      #endif`); 
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>')
       .replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal=normalize(vNormal);')
       .replace('#include <emissivemap_fragment>',`{ vec3 L=(viewMatrix*vec4(uSonne,0.)).xyz; float t=pow(max(dot(normalize(-vViewPosition),L),0.),3.); totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.15,.5)*uSonneFarbe*(.010+.075*t); }`); }
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`vec2 mu=vMapUv*2048.; float mip=max(0.,.5*log2(max(dot(dFdx(mu),dFdx(mu)),dot(dFdy(mu),dFdy(mu))))); #include <map_fragment>\n diffuseColor.a*=1.+min(mip,4.)*.10;`.replace('; #include','; \n#include')).replace('#include <aomap_fragment>','#include <aomap_fragment>\n reflectedLight.directSpecular*=.25; reflectedLight.indirectSpecular*=.3;'); };
  m.customProgramCacheKey=()=>'laub'+gras+(feld?feld.kanal:''); return m; }

export function wasserMaterial(){ const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.07,metalness:0,transparent:true,side:THREE.DoubleSide});
  m.onBeforeCompile=s=>{ mit(s,...ALLG,'uHoehe','uHWelt','uWellen'); s.vertexShader=vWP(s.vertexShader);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+KOPF+`\n uniform highp sampler2D uHoehe; uniform vec4 uHWelt; uniform sampler2D uWellen; float wT;
     float hw(vec2 p){ vec2 f=(p-uHWelt.xy)/4.; if(f.x<0.||f.y<0.||f.x>uHWelt.z/4.-1.||f.y>uHWelt.w/4.-1.) return -9.; ivec2 i=ivec2(floor(f)); vec2 u=fract(f); return mix(mix(texelFetch(uHoehe,i,0).r,texelFetch(uHoehe,i+ivec2(1,0),0).r,u.x),mix(texelFetch(uHoehe,i+ivec2(0,1),0).r,texelFetch(uHoehe,i+ivec2(1,1),0).r,u.x),u.y); }`)
     .replace('#include <map_fragment>',`wT=max(0.,vWp.y-hw(vWp.xz)); float an=1.-exp(-wT*2.6); vec3 fl=vec3(.115,.095,.055),ti=vWp.y>4.?vec3(.022,.030,.024):vec3(.036,.040,.032); diffuseColor.rgb=mix(fl,ti,1.-exp(-wT*.9)); diffuseColor.a=an*mix(.72,.985,1.-exp(-wT*1.1));`)
     .replace('#include <normal_fragment_maps>',`{ vec2 p=vWp.xz; float d=length(vWp-cameraPosition),k=1./(1.+d*.012); vec2 f=vWp.y<4.?vec2(-.35,-.5):vec2(.07,.05); vec2 w=(texture2D(uWellen,p*.055+f*uZeit*.045).rg-.5)*1.1+(texture2D(uWellen,p.yx*.19-uZeit*vec2(.021,.03)).rg-.5)*.8*k+(texture2D(uWellen,p*.013+uZeit*.004).rg-.5)*1.3; float st=(vWp.y<4.?.20:.10)*smoothstep(0.,.5,wT); normal=normalize((viewMatrix*vec4(w.x*st,1.,w.y*st,0.)).xyz); }`)
     .replace('#include <lights_fragment_maps>',INNENLICHT); };
  m.customProgramCacheKey=()=>'wasser'; return m; }

// --- Himmel
export const HIMMEL=`uniform vec3 uSonne,uMond,uSonneFarbe,uZenit,uHorizont,uGlut; uniform float uZeit,uNacht,uWolken; uniform sampler2D uRausch; varying vec3 vD;
 float wn(vec2 p){ return texture2D(uRausch,p).r; }
 float wolke(vec2 p){ float s=wn(p*.09)*.50+wn(p*.21+.31)*.27+wn(p*.47+.7)*.14+wn(p*1.1+.13)*.09; return s; }
 vec3 himmel(vec3 d,bool scheibe){ float y=max(d.y,0.), m=dot(d,uSonne); vec3 c=mix(uHorizont,uZenit,1.-pow(1.-y,3.2)); float ho=exp(-y*7.); c+=uGlut*ho*pow(max(.5+.5*m,0.),3.5); c+=uSonneFarbe*(.007*pow(max(m,0.),8.)+.036*pow(max(m,0.),180.));
  if(uNacht>.01&&d.y>0.){ vec2 q=d.xz/(1.+d.y)*180.; vec2 i=floor(q); float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5453); float s=smoothstep(.09,.0,length(fract(q)-.5-.3*(vec2(h,fract(h*91.))-.5)))*step(.985,h); c+=vec3(.8,.85,1.)*s*uNacht*.9*smoothstep(.02,.25,d.y); if(scheibe){ float mo=dot(d,uMond); c+=vec3(1.5,1.45,1.3)*smoothstep(.99985,.9999,mo)*uNacht; c+=vec3(.10,.12,.16)*pow(max(mo,0.),300.)*uNacht; } }
  if(d.y>.005){ vec2 p=d.xz/(d.y+.16)*2.3+uZeit*vec2(.0035,.0018); float w=wolke(p); float de=smoothstep(1.-uWolken-.03,1.-uWolken+.16,w); if(de>0.){ vec2 sd=normalize(uSonne.xz+1e-4)*.16; float l=clamp((w-wolke(p+sd))*4.2+.55,0.,1.); vec3 hell=uSonneFarbe*.145+uZenit*.55+uHorizont*.42, dun=uZenit*.42+uHorizont*.40; vec3 wc=mix(dun,hell,l*(1.-de*.32)); wc+=uSonneFarbe*.07*pow(max(m,0.),12.)*(1.-de*.6); wc+=uGlut*.22*l; c=mix(c,wc,de*.93*smoothstep(.01,.14,d.y)); } }
  if(scheibe) c+=uSonneFarbe*9.*smoothstep(.99990,.99996,m)*step(-.02,d.y); if(d.y<0.) c=mix(c,uHorizont*.55,smoothstep(0.,-.12,d.y)); return c; }`;
export function himmelMesh(scheibe=true){ const u={}; for(const k of ['uSonne','uMond','uSonneFarbe','uZenit','uHorizont','uGlut','uZeit','uNacht','uWolken','uRausch']) u[k]=uni[k];
  const m=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.ShaderMaterial({uniforms:u,side:THREE.BackSide,depthWrite:false,depthTest:scheibe,fog:false,toneMapped:false,
   vertexShader:'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(position*50.),1.); gl_Position=p.xyww; }',
   fragmentShader:HIMMEL+`void main(){ gl_FragColor=vec4(himmel(normalize(vD),${scheibe}),1.); }`})); m.frustumCulled=false; m.renderOrder=-10; return m; }

// --- Laden
const bild=u=>new Promise((ok,nein)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=()=>nein(new Error('Bild fehlt: '+u)); i.src=u; });
async function reihe(R,namen,g,farbe,melde){ const d=new Uint8Array(g*g*4*namen.length); const c=document.createElement('canvas'); c.width=c.height=g; const x=c.getContext('2d',{willReadFrequently:true}); 
  await Promise.all(namen.map(async(n,i)=>{ const b=await bild(n); x.setTransform(1,0,0,-1,0,g); x.drawImage(b,0,0,g,g); d.set(x.getImageData(0,0,g,g).data,g*g*4*i); melde(); }));
  const t=new THREE.DataArrayTexture(d,g,g,namen.length); t.format=THREE.RGBAFormat; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true; t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy()); if(farbe) t.colorSpace=THREE.SRGBColorSpace; t.needsUpdate=true; t.onUpdate=()=>{ t.image.data=null; t.onUpdate=null; }; return t; }
export async function texturenLaden(R,g,melde){ const a=[],n=[]; for(let i=0;i<16;i++){ a.push(`tex/a${i}.webp`); n.push(`tex/n${i}.jpg`); }
  const N=256,r=new Uint8Array(N*N*4),w=new Uint8Array(N*N*4); let z=1856; const zf=()=>{ z=(z*16807)%2147483647; return z/2147483647; };
  const feld=(k)=>{ const f=new Float32Array(k*k).map(zf); return (x,y)=>{ x*=k;y*=k; const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),q=(m,n)=>f[((n%k+k)%k)*k+((m%k+k)%k)]; return (q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b; }; };
  const F=[8,16,32,64].map(feld); let lo=9,hi=-9; const v=new Float32Array(N*N); for(let y=0;y<N;y++) for(let x=0;x<N;x++){ let s=0; F.forEach((f,i)=>s+=f(x/N,y/N)*[.5,.27,.15,.08][i]); v[y*N+x]=s; lo=Math.min(lo,s); hi=Math.max(hi,s); }
  for(let i=0;i<N*N;i++){ const q=(v[i]-lo)/(hi-lo)*255; r[i*4]=r[i*4+1]=r[i*4+2]=q; r[i*4+3]=255; }
  const hoe=(x,y)=>v[((y+N)%N)*N+((x+N)%N)]; for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const i=(y*N+x)*4; w[i]=128+(hoe(x+1,y)-hoe(x-1,y))*1500; w[i+1]=128+(hoe(x,y+1)-hoe(x,y-1))*1500; w[i+2]=255;w[i+3]=255; }
  const dt=d=>{ const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true; t.anisotropy=8; t.needsUpdate=true; return t; };
  uni.uRausch.value=dt(r); uni.uWellen.value=dt(w);
  const lb=bild('tex/laub.webp').then(b=>{ const t=new THREE.Texture(b); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; t.needsUpdate=true; uni.uLaub.value=t; melde(); });
  const [A,B,C,D]=await Promise.all([reihe(R,a,g,true,melde),reihe(R,n,g,false,melde),reihe(R,[0,1,2,3].map(i=>`tex/ga${i}.webp`),g,true,melde),reihe(R,[0,1,2,3].map(i=>`tex/gn${i}.jpg`),g,false,melde),lb]);
  uni.uFarbe.value=A; uni.uRelief.value=B; uni.uBodenF.value=C; uni.uBodenR.value=D; }
export const DATEIEN=41;

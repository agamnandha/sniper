// ---------- visuals ----------
// Six upgrades to how the game looks. None of them changes where anything is or how anything plays.
//  1. Erosion    the mountain ring is a heightmap of ridged, warped noise worn down by simulated rain
//  2. Materials  triplanar rock, strata and snow on the mountains; chipped paint, bare steel and rust on metal; broken
//                plaster over brick; grime; puddles; and a cube map of each map for the reflections
//  3. Waves      water is a sum of waves that each travel at their physical speed, with reflection, glitter and foam
//  4. Air        a scattering-style sky, haze that thins with height and warms toward the sun, and light shafts
//  5. Clouds     a raymarched cloud layer with self-shadowing and a bright rim toward the sun
//  6. Film       motion blur from turning, a filmic highlight curve, split toning, vignette, fringing and grain

// 4a. Haze. Every lit surface fades into the sky by distance as before, but the haze now lies low (peaks stand clear
// of it) and takes on the colour of the sun when you look toward it.
{const F='gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',c=THREE.ShaderChunk.fog_fragment;
 if(c.includes(F))THREE.ShaderChunk.fog_fragment=c.replace(F,`vec3 fogC=fogColor;
#if (defined(STANDARD)||defined(PHONG)) && NUM_DIR_LIGHTS>0 && !defined(FOG_EXP2)
 {float fa=max(cameraPosition.y,0.0),fb=max(cameraPosition.y-dot(viewMatrix[1].xyz,vViewPosition),0.0),fd=fb-fa,fk=0.011;
  float fav=abs(fd)<1.0?exp(-fk*fa):(exp(-fk*fa)-exp(-fk*fb))/(fk*fd);
  fogFactor*=mix(1.0,clamp(fav,0.0,1.0),0.9*smoothstep(120.0,300.0,fogFar));
  float fm=max(dot(normalize(-vViewPosition),directionalLights[0].direction),0.0);
  fogC+=directionalLights[0].color*(pow(fm,5.0)*0.1+pow(fm,36.0)*0.12);}
#endif
gl_FragColor.rgb = mix( gl_FragColor.rgb, fogC, fogFactor );`);}

const VIS=(()=>{const gl2=renderer.capabilities.isWebGL2,sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);},rng=s=>()=>(s=s*16807%2147483647)/2147483647;
 // seeded 2D value noise, -1..1
 const vnoise=seed=>{const p=new Uint8Array(514),g=new Float32Array(256),r=rng(seed|0||1);for(let i=0;i<256;i++){p[i]=i;g[i]=r()*2-1;}for(let i=255;i>0;i--){const j=r()*(i+1)|0,t=p[i];p[i]=p[j];p[j]=t;}for(let i=0;i<258;i++)p[i+256]=p[i];
  return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),X=xi&255,Y=yi&255,a=g[p[X+p[Y]]],b=g[p[X+1+p[Y]]],c=g[p[X+p[Y+1]]],d=g[p[X+1+p[Y+1]]];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;};};

 // ---- shared sky uniforms: the sky, the water and the reflection map all read the same palette ----
 const U={top:{value:new THREE.Color()},hor:{value:new THREE.Color()},md:{value:new THREE.Color()},sd:{value:new V3(0,1,0)},sc:{value:new THREE.Color()},cc:{value:new THREE.Color(1,1,1)},gl:{value:1},night:{value:0},tm:{value:0},cov:{value:0},hdr:{value:1},nz:{value:null}};

 // ---- 4b and 5. sky and clouds ----
 const skyFS=`uniform vec3 top,hor,md,sd,sc,cc;uniform float gl,night,tm,cov,hdr;varying vec3 d;
#ifdef CLOUDS
precision highp sampler3D;uniform sampler3D nz;
float cden(vec3 p,float fine){float hf=(p.y-340.0)/300.0;if(hf<0.0||hf>1.0)return 0.0;vec3 q=p*0.00034+vec3(tm*0.0035,0.0,tm*0.0014);float pr=smoothstep(0.0,0.2,hf)*(1.0-smoothstep(0.5,1.0,hf)),dn=texture(nz,q).r*pr-(1.0-cov);
 if(fine>0.5&&dn>-0.12)dn-=texture(nz,q*4.3+vec3(0.0,tm*0.002,0.0)).g*0.16;return clamp(dn*3.0,0.0,1.0);}
#endif
float hg(float mu,float g){return (1.0-g*g)/pow(1.0+g*g-2.0*g*mu,1.5);}
void main(){vec3 n=normalize(d);float h=max(n.y,0.0),mu=dot(n,sd),low=1.0-smoothstep(0.0,0.5,sd.y),day=1.0-night;
 vec3 c=mix(top,md,exp(-h*2.4));c=mix(c,hor,exp(-h*9.0));
 c*=mix(1.0,0.86+0.14*(1.0+mu*mu),0.7*day);
 c+=sc*gl*(hdr>2.0?1.0:0.55)*(hg(mu,0.76)*0.15*exp(-h*(2.5+3.5*(1.0-low)))+pow(max(mu,0.0),5.0)*0.12*(0.4+0.6*low));
 c=mix(c,c*vec3(0.85,0.91,1.06),low*(1.0-smoothstep(-0.8,0.3,mu))*exp(-h*5.0)*0.55*day);
 c+=sc*day*hdr*(smoothstep(0.99972,0.99988,mu)+pow(max(mu,0.0),900.0)*0.35);
#ifdef ENVV
 if(n.y<0.0)c=mix(c,hor*0.42,(1.0-smoothstep(-0.25,0.0,n.y)));
#endif
#ifdef CLOUDS
 if(n.y>0.035&&cov>0.01){float t0=340.0/n.y,t1=min(640.0/n.y,t0+2800.0),dt=(t1-t0)/12.0,t=t0+dt*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715)))),T=1.0;vec3 L=vec3(0.0);
  float ph=0.35+0.4*min(hg(mu,0.6),4.0)+0.9*pow(max(mu,0.0),14.0);vec3 amb=mix(top,hor,0.55)*0.75+vec3(0.06)*day;
  for(int i=0;i<12;i++){vec3 p=n*t;float dn=cden(p,1.0);
   if(dn>0.004){float sh=exp(-(cden(p+sd*60.0,0.0)+cden(p+sd*150.0,0.0))*1.6),a=1.0-exp(-dn*dt*0.014);L+=T*a*cc*(sc*gl*sh*ph*1.1+amb*(0.55+0.45*(p.y-340.0)/300.0));T*=1.0-a;if(T<0.03)break;}t+=dt;}
  L=mix(L,(1.0-T)*mix(c,hor,0.5),smoothstep(1800.0,7000.0,t0));c=c*T+L;}
#endif
 gl_FragColor=vec4(c,1.0);
#ifdef ENVV
 gl_FragColor=linearToOutputTexel(gl_FragColor);
#endif
}`,skyVS='varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
 const SKYM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:U,vertexShader:skyVS,fragmentShader:skyFS,defines:{}});sky.material=SKYM;
 // the cloud noise: one tiling 3D texture, a soft base shape in red and cell detail in green
 function noise3(){const N=32,d=new Uint8Array(N*N*N*4),R=rng(4242),cells=k=>{const a=new Float32Array(k*k*k*3);for(let i=0;i<a.length;i++)a[i]=R();return a;},lat=k=>{const a=new Float32Array(k*k*k);for(let i=0;i<a.length;i++)a[i]=R();return a;};
  const wor=(pts,k,x,y,z)=>{const fx=x*k,fy=y*k,fz=z*k,ix=Math.floor(fx),iy=Math.floor(fy),iz=Math.floor(fz);let m=9;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const o=(((iz+c+k)%k*k+(iy+b+k)%k)*k+(ix+a+k)%k)*3,dx=ix+a+pts[o]-fx,dy=iy+b+pts[o+1]-fy,dz=iz+c+pts[o+2]-fz,q=dx*dx+dy*dy+dz*dz;if(q<m)m=q;}return 1-Math.min(1,Math.sqrt(m));};
  const val=(g,k,x,y,z)=>{const fx=x*k,fy=y*k,fz=z*k,ix=Math.floor(fx),iy=Math.floor(fy),iz=Math.floor(fz),s=t=>t*t*(3-2*t),u=s(fx-ix),v=s(fy-iy),w=s(fz-iz),at=(a,b,c)=>g[((iz+c)%k*k+(iy+b)%k)*k+(ix+a)%k],l=(a,b,t)=>a+(b-a)*t;
   return l(l(l(at(0,0,0),at(1,0,0),u),l(at(0,1,0),at(1,1,0),u),v),l(l(at(0,0,1),at(1,0,1),u),l(at(0,1,1),at(1,1,1),u),v),w);};
  const w3=cells(3),w6=cells(6),w12=cells(12),v4=lat(4),v8=lat(8),v16=lat(16);let i=0;
  for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=(x+.5)/N,b=(y+.5)/N,c=(z+.5)/N,pv=val(v4,4,a,b,c)*.55+val(v8,8,a,b,c)*.3+val(v16,16,a,b,c)*.15,wa=wor(w6,6,a,b,c),wb=wor(w12,12,a,b,c);
   d[i++]=Math.max(0,Math.min(255,(pv*.62+(wor(w3,3,a,b,c)*.6+wa*.4)*.5-.06)*255));d[i++]=(wa*.55+wb*.45)*255;d[i++]=wb*255;d[i++]=255;}
  const t=new THREE.DataTexture3D(d,N,N,N);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t;}
 const COV={'Counter-Sniper':.64,'Dead Calm':.54,'Overwatch':.52,'Brownout':.4,'Quiet Harvest':.48,'Border Run':.5,'Avalanche':.54,'Powder Keg':.5};
 let volOn=false;
 function sync(){const e=MS&&MS.env,want=!!(gl2&&THREE.DataTexture3D&&GF===2&&e&&e.cloud&&U.cov.value>0);if(want&&!U.nz.value){try{U.nz.value=noise3();}catch(err){return;}}
  if(want!==volOn){volOn=want;if(want)SKYM.defines.CLOUDS=1;else delete SKYM.defines.CLOUDS;SKYM.needsUpdate=true;}
  if(e){clouds.forEach(c=>c.visible=!!e.cloud&&!volOn);sunGlow.visible=false;sunDisc.visible=!!MS.night;}U.hdr.value=POST&&POST.ok&&POST.hdr&&GF===2?7:1.15;SURFS.forEach(surfSet);if(world&&(GF>=1)!==(SU.sCubeK.value>.5))capT=2;}

 // ---- 2a. reflections: a small blurred copy of the sky that metal picks up ----
 const pm=new THREE.PMREMGenerator(renderer),envS=new THREE.Scene(),METS=[];let ENVRT=null;
 envS.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,14),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:U,vertexShader:skyVS,fragmentShader:skyFS,defines:{ENVV:1}})));
 function envMake(){try{const h=U.hdr.value;U.hdr.value=3;const old=ENVRT;ENVRT=pm.fromScene(envS,0,.1,200);U.hdr.value=h;if(old)old.dispose();const t=ENVRT.texture;METS.forEach(m=>{const first=!m.envMap;m.envMap=t;if(first)m.needsUpdate=true;});vmS.environment=t;}catch(err){}}
 // wear maps: one for colour (grime, scratches, bright worn edges on every face) and one for roughness (edges and scratches polished)
 const wear=(()=>{const mk=rough=>{const c=cnv(256),x=c.getContext('2d'),R=rng(rough?91:37);x.fillStyle=rough?'#c8c8c8':'#9a9a9a';x.fillRect(0,0,256,256);
   for(let i=0;i<26;i++){const bx=R()*256,by=R()*256,br=20+R()*60,g=x.createRadialGradient(bx,by,0,bx,by,br);g.addColorStop(0,rough?'rgba(255,255,255,.3)':'rgba(0,0,0,.22)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(bx-br,by-br,br*2,br*2);}
   for(let i=0;i<5000;i++){const v=R()<.5?0:255;x.fillStyle=`rgba(${v},${v},${v},${R()*.1})`;x.fillRect(R()*256,R()*256,1+R()*2,1+R()*2);}
   x.lineCap='round';for(let i=0;i<70;i++){x.strokeStyle=rough?`rgba(40,40,40,${.25+R()*.4})`:`rgba(255,255,255,${.2+R()*.45})`;x.lineWidth=.5+R()*1.2;const sx=R()*256,sy=R()*256,a=R()*6.28,l=6+R()*46;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+Math.cos(a)*l,sy+Math.sin(a)*l);x.stroke();}
   for(let k=0;k<9;k++){x.strokeStyle=rough?`rgba(30,30,30,${.26-k*.028})`:`rgba(255,255,255,${.42-k*.045})`;x.lineWidth=1;x.strokeRect(k+.5,k+.5,255-k*2,255-k*2);}
   for(let i=0;i<60;i++){const e=R()*4|0,t=R()*256,l=3+R()*16,w=2+R()*7;x.fillStyle=rough?'rgba(30,30,30,.4)':'rgba(255,255,255,.35)';if(e<2)x.fillRect(t,e?256-w:0,l,w);else x.fillRect(e===2?0:256-w,t,w,l);}
   const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;};return{a:mk(false),r:mk(true)};})();
 // ---- 2c. surfaces: one layered shader, switched on per material, that wears every kind of surface ----
 //  paint   noise chips the paint, mostly along edges; bare steel shows first (smooth, mirror-like), rust behind it (rough, dull); thin scratches
 //  plaster breaks away in patches and at corners to show courses of brick
 //  grime   dirt in blotches, in streaks down walls and along their feet
 //  puddles standing water on flat ground that mirrors a cube map captured from the middle of the map
 const SU={sWet:{value:0},sRain:{value:0},sCubeK:{value:0},sCube:{value:null},sCubeP:{value:new V3()},sHor:U.hor,sTop:U.top,sTm:U.tm,sPudC:{value:new V3(.34,.34,.34)},sDamp:{value:.62},sF0:{value:.04}},SURFS=new Set();
 const surfP=`varying vec3 vWP;varying vec3 vOP;
#ifdef FE
varying vec4 vFE;
#endif
uniform float sWet,sRain,sCubeK,sTm,sDamp,sF0;uniform samplerCube sCube;uniform vec3 sCubeP,sHor,sTop,sPudC;
float sh3(vec3 p){p=fract(p*0.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float sn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(sh3(i),sh3(i+vec3(1.0,0.0,0.0)),f.x),mix(sh3(i+vec3(0.0,1.0,0.0)),sh3(i+vec3(1.0,1.0,0.0)),f.x),f.y),mix(mix(sh3(i+vec3(0.0,0.0,1.0)),sh3(i+vec3(1.0,0.0,1.0)),f.x),mix(sh3(i+vec3(0.0,1.0,1.0)),sh3(i+vec3(1.0)),f.x),f.y),f.z);}
float sfb(vec3 p){return sn3(p)*0.55+sn3(p*2.3+7.1)*0.3+sn3(p*5.9+3.3)*0.15;}`,
 surfM=`float sPud=0.0;
#if defined(SURF_PLASTER)||defined(SURF_GRIME)||defined(SURF_PUD)
vec3 sWN=normalize(cross(dFdx(vWP),dFdy(vWP)));
#endif
#ifdef SURF_PAINT
{
#ifdef SURF_WORLD
 vec3 pp=vWP;
#else
 vec3 pp=vOP;
#endif
 float n=sfb(pp*float(CHIP)),n2=sfb(pp*1.9+17.0),eg=0.0,scr=0.0;
#ifdef FE
 vec2 fc=vFE.xy*vFE.zw;eg=1.0-smoothstep(0.0,float(BAND),min(min(vFE.x,1.0-vFE.x)*vFE.z,min(vFE.y,1.0-vFE.y)*vFE.w));
 float sk=(1.0-smoothstep(4.0,12.0,length(vViewPosition)))*smoothstep(0.42,0.6,n2);
 if(sk>0.0){vec2 qa=vec2(fc.x*0.94+fc.y*0.34,fc.y*0.94-fc.x*0.34),qb=vec2(fc.x*0.42-fc.y*0.91,fc.y*0.42+fc.x*0.91);
  scr=sk*max(smoothstep(0.86,0.9,sn3(vec3(qa.x*1.7,qa.y*170.0,3.0))),smoothstep(0.88,0.92,sn3(vec3(qb.x*2.3,qb.y*210.0,9.0))));}
#endif
 float v=n*0.72+n2*0.28+eg*float(EDGE)+float(WEAR),lost=max(smoothstep(0.61,0.64,v),scr*0.8),rust=smoothstep(0.03,0.085,v-0.61-eg*float(EDGE)*0.85)*float(RUST);
 diffuseColor.rgb*=1.0-0.4*smoothstep(0.58,0.61,v)*(1.0-smoothstep(0.61,0.64,v));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.56,0.57,0.6)*(0.78+0.44*n)*float(STEEL),lost);
 if(rust>0.0)diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.2,0.085,0.035),vec3(0.38,0.18,0.065),sn3(pp*21.0)),rust);
 roughnessFactor=mix(mix(roughnessFactor,0.22,lost),0.97,rust);metalnessFactor=mix(mix(metalnessFactor,1.0,lost),0.06,rust);}
#endif
#ifdef SURF_PLASTER
if(abs(sWN.y)<0.5){vec2 bp=abs(sWN.x)>abs(sWN.z)?vWP.zy:vWP.xy;float eg=0.0,lowk=0.0;
#ifdef FE
 eg=1.0-smoothstep(0.0,0.45,min(min(vFE.x,1.0-vFE.x)*vFE.z,min(vFE.y,1.0-vFE.y)*vFE.w));lowk=1.0-smoothstep(0.0,1.5,vFE.y*vFE.w);
#endif
 float v=sfb(vWP*0.42)*0.8+eg*0.09+lowk*0.06;if(v>0.4)v+=sn3(vWP*3.3)*0.13+sn3(vWP*12.0)*0.07;
 if(v>0.6){vec2 b=bp/vec2(0.34,0.115);b.x+=mod(floor(b.y),2.0)*0.5;vec2 f=fract(b),id=floor(b);float fw=fwidth(b.y),fd=1.0-smoothstep(0.3,0.9,fw);
  float br=mix(0.82,smoothstep(0.015,0.05+fw,f.x)*smoothstep(0.04,0.13+fw,f.y),fd),brk=smoothstep(0.648,0.655,v);
  vec3 bc=mix(vec3(0.46,0.43,0.38),vec3(0.43,0.23,0.16)*mix(1.0,0.66+0.68*sh3(vec3(id,1.0)),fd),br)*(0.78+0.36*sn3(vWP*5.0));bc=mix(bc,diffuseColor.rgb*0.8,0.18);
  diffuseColor.rgb=mix(diffuseColor.rgb*(1.0+0.16*smoothstep(0.62,0.648,v)),bc*(1.0-0.5*(1.0-smoothstep(0.655,0.7,v))),brk);roughnessFactor=mix(roughnessFactor,0.98,brk);}}
#endif
#ifdef SURF_GRIME
{float g=sfb(vWP*0.31+31.0),wall=1.0-smoothstep(0.3,0.6,abs(sWN.y)),st=wall>0.0?sn3(vec3((abs(sWN.x)>abs(sWN.z)?vWP.z:vWP.x)*2.6,vWP.y*0.2,9.0)):0.0,d=smoothstep(0.46,0.74,g*0.66+mix(wall<1.0?sn3(vWP*1.7+5.0):0.0,st,wall)*0.34);
#ifdef FE
 d=max(d,wall*(1.0-smoothstep(0.0,0.6,vFE.y*vFE.w))*(0.35+0.5*g));
#endif
 d*=float(GRIME);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.5,0.45,0.39),d);roughnessFactor=mix(roughnessFactor,1.0,d*0.7);}
#endif
#ifdef SURF_PUD
if(sWN.y>0.985&&sWet>0.0){float pn=sn3(vec3(vWP.xz*0.105,1.7))*0.62+sn3(vec3(vWP.xz*0.33,8.3))*0.38,T=mix(0.8,0.55,sWet),damp=smoothstep(T-0.085,T,pn);sPud=smoothstep(T,T+0.012,pn);
#ifdef SURF_GROUND
 float gk=1.0-smoothstep(150.0,188.0,length(vWP.xz));damp*=gk;sPud*=gk;
#endif
 diffuseColor.rgb*=mix(vec3(mix(1.0,sDamp,damp)),sPudC,sPud);roughnessFactor=mix(mix(roughnessFactor,0.5,damp),0.03,sPud);}
#endif`,
 surfN=`
#ifdef SURF_PUD
if(sPud>0.0)normal=normalize(mix(normal,normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz),sPud));
#endif`,
 surfR=`
#ifdef SURF_PUD
if(sPud>0.0){vec3 Vw=normalize(cameraPosition-vWP),Nw=vec3(0.0,1.0,0.0);
 if(sRain>0.0){vec2 rp=vWP.xz*7.0;Nw=normalize(vec3((sn3(vec3(rp,sTm*2.6))-0.5)*0.14*sRain,1.0,(sn3(vec3(rp+31.7,sTm*2.6))-0.5)*0.14*sRain));}
 vec3 Rw=reflect(-Vw,Nw),ev;Rw.y=abs(Rw.y);float fr=sF0+(1.0-sF0)*pow(1.0-max(dot(Vw,Nw),0.0),5.0);
 if(sCubeK>0.5){vec3 o=vWP-sCubeP;float b=dot(o,Rw),c=dot(o,o)-max(8100.0,dot(o,o)*1.21);ev=textureCube(sCube,o+Rw*(-b+sqrt(b*b-c))).rgb;}
 else ev=mix(sHor,sTop,pow(Rw.y,0.55));
 reflectedLight.indirectSpecular+=ev*fr*sPud;}
#endif`;
 function surfHook(s){Object.assign(s.uniforms,SU);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vOP;\n#ifdef FE\nattribute vec4 fe;varying vec4 vFE;\n#endif').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;vWP=(modelMatrix*vec4(transformed,1.0)).xyz;\n#ifdef FE\nvFE=fe;\n#endif');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+surfP).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+surfM).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+surfN).replace('#include <lights_fragment_end>','#include <lights_fragment_end>'+surfR);}
 // the surface layers are left off on Low
 const surfSet=m=>{const off=GF<1;if(m.userData.off===off)return;m.userData.off=off;const d={};for(const k in m.defines)if(!(k in m.userData.sd))d[k]=m.defines[k];m.defines=off?d:Object.assign(d,m.userData.sd);m.needsUpdate=true;};
 function surf(m,defs){m.userData.sd=defs;m.userData.pbr=1;m.onBeforeCompile=surfHook;SURFS.add(m);surfSet(m);return m;}
 const MV=new Map(),lum=c=>c.r*.3+c.g*.59+c.b*.11,PD={CHIP:'8.0',BAND:'0.06',EDGE:'0.14',WEAR:'0.0',RUST:'1.0',STEEL:'1.0'};
 function metalOf(m,kind,fe){if(!m||!m.isMeshStandardMaterial||m.userData.pbr)return m;const key=m.uuid+kind+(fe?1:0);let v=MV.get(key);
  if(!v){const l=lum(m.color),gun=kind==='gun',sheet=kind==='sheet',dark=l<.1,col=m.color.clone();if(gun)col.multiplyScalar(1.9).addScalar(.035);else if(!m.map)col.multiplyScalar(1.45);
   v=new THREE.MeshStandardMaterial({color:col,map:m.map||wear.a,bumpMap:m.bumpMap,bumpScale:m.bumpScale,roughnessMap:wear.r,roughness:gun?.8:sheet?.75:dark?.55:.5,metalness:gun?.75:sheet?.3:dark?.6:.1,flatShading:m.flatShading,envMap:ENVRT?ENVRT.texture:null,envMapIntensity:gun?.45:.9});
   const d=Object.assign({SURF_PAINT:1},PD);if(fe)d.FE=1;if(gun)Object.assign(d,{CHIP:'60.0',BAND:'0.004',EDGE:'0.42',WEAR:'-0.3',RUST:'0.0',STEEL:'0.8'});else if(sheet)Object.assign(d,{SURF_WORLD:1,CHIP:'5.0',BAND:'0.12',WEAR:m.map===TXC.rust?'0.14':'0.04'});else if(dark)d.WEAR='-0.05';
   MV.set(key,surf(v,d));METS.push(v);}return v;}
 // what each kind of built surface gets, and how rough it is where it is clean
 const SK={plaster:[{SURF_PLASTER:1,SURF_GRIME:1,GRIME:'0.55'},.93],conc:[{SURF_GRIME:1,SURF_PUD:1,GRIME:'0.85'},.86],road:[{SURF_GRIME:1,SURF_PUD:1,GRIME:'0.6'},.9],tile:[{SURF_GRIME:1,GRIME:'1.0'},.5],brick:[{SURF_GRIME:1,GRIME:'0.8'},.92],wood:[{SURF_GRIME:1,GRIME:'0.5'},.8],rock:[{SURF_GRIME:1,GRIME:'0.35'},.95]};
 function surfOf(m,kind,fe){if(!m||!m.isMeshStandardMaterial||m.userData.pbr)return m;const key=m.uuid+kind+(fe?1:0);let v=MV.get(key);
  if(!v){v=m.clone();v.roughness=SK[kind][1];const d=Object.assign({},SK[kind][0]);if(fe)d.FE=1;MV.set(key,surf(v,d));}return v;}
 // cylinders get the same edge data as boxes: how far each point is from the rim
 function feCyl(g){if(g.attributes.fe||g.type!=='CylinderGeometry')return;const p=g.attributes.position,nr=g.attributes.normal,q=g.parameters,R=Math.max(q.radiusTop,q.radiusBottom),a=new Float32Array(p.count*4);
  for(let i=0;i<p.count;i++){const cap=Math.abs(nr.getY(i))>.99;a[i*4]=.5;a[i*4+2]=1e3;a[i*4+1]=cap?.5*(1-Math.hypot(p.getX(i),p.getZ(i))/R):p.getY(i)/q.height+.5;a[i*4+3]=cap?2*R:q.height;}g.setAttribute('fe',new THREE.BufferAttribute(a,4));}
 const paint=o=>{if(!o.isMesh||!o.material||o.material.userData.pbr||o.isInstancedMesh||o.userData.rub)return;if(o.geometry.type==='CylinderGeometry'&&lum(o.material.color)<.15&&!o.userData.fuel)return;feCyl(o.geometry);o.material=metalOf(o.material,'paint',!!o.geometry.attributes.fe);};
 // anything tagged as metal when it was built is switched to worn paint; sheet, walls, floors and the ground get their own layers
 let terM=null;
 function sweep(){if(!world)return;if(TER&&TER.m&&TER.m.parent&&!TER.m.userData.vd){TER.m.userData.vd=1;if(terM)SURFS.delete(terM);terM=surf(TER.m.material,{SURF_PUD:1,SURF_GROUND:1});}
  for(const o of world.children){if(o.userData.vd)continue;if(o.userData.metal){o.userData.vd=1;o.traverse(paint);}
   else if(o.isMesh&&o.material&&o.material.map&&!o.isInstancedMesh){o.userData.vd=1;const fe=!!o.geometry.attributes.fe;if(o.material.map===TXC.ribs||o.material.map===TXC.rust)o.material=metalOf(o.material,'sheet',fe);else{const k=SK[o.userData.mt]?o.userData.mt:Object.keys(SK).find(q=>TXC[q]===o.material.map);if(k)o.material=surfOf(o.material,k,fe);}}}}
 function guns(){vmS.traverse(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial||o.material.userData.pbr)return;const h={};o.material.color.getHSL(h);if(h.s<.16&&h.l<.62)o.material=metalOf(o.material,'gun',!!o.geometry.attributes.fe);});}
 // ---- 2d. the scene's own reflection: six views from an open spot near the middle of the map, taken once the map is built ----
 let CUBE=null,CCAM=null,capT=0;
 function capture(){SU.sCubeK.value=0;SU.sCube.value=null;if(GF<1||!world)return;
  try{if(!CUBE){CUBE=new THREE.WebGLCubeRenderTarget(256,{format:THREE.RGBAFormat,type:gl2&&renderer.extensions.get('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType,generateMipmaps:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});CCAM=new THREE.CubeCamera(.3,1400,CUBE);}
   let cx=0,cz=0,cy=0,ok=false;for(const r of[0,8,16,26,40,60]){for(let a=0;a<(r?8:1)&&!ok;a++){const x=Math.cos(a*.785)*r,z=Math.sin(a*.785)*r,y=floorAt(x,z,1);if(!blocked(x,z,y,1.6)&&!boxes.some(b=>x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&b.bot>y+1)){cx=x;cz=z;cy=y;ok=true;}}if(ok)break;}
   CCAM.position.set(cx,cy+2.3,cz);const h=U.hdr.value;U.hdr.value=3;CCAM.update(renderer,scene);U.hdr.value=h;
   SU.sCubeP.value.copy(CCAM.position);SU.sCube.value=CUBE.texture;SU.sCubeK.value=1;
   const old=ENVRT;ENVRT=pm.fromCubemap(CUBE.texture);if(old)old.dispose();const t=ENVRT.texture;METS.forEach(m=>{m.envMap=t;});vmS.environment=t;}catch(err){SU.sCubeK.value=0;SU.sCube.value=null;}}

 // ---- 1 and 2b. mountains ----
 const MTC={};
 function mtnMap(seed,snow,q){const G=q?161:113,S=1300,cell=S/(G-1),h=new Float32Array(G*G),n=vnoise(seed),ph=n(3.3,7.7)*3;
  for(let j=0;j<G;j++)for(let i=0;i<G;i++){const x=(i/(G-1)-.5)*S,z=(j/(G-1)-.5)*S,r=Math.hypot(x,z);if(r<280||r>662)continue;const e=sm((r-292)/150)*(1-sm((r-552)/106));if(e<=0)continue;
   const wx=x+70*n(x*.0035+11,z*.0035+5),wz=z+70*n(x*.0035-7,z*.0035+19);let f=1/300,a=1,sum=0,w=1,tot=0;for(let o=0;o<5;o++){let v=1-Math.abs(n(wx*f+o*17,wz*f-o*13));v*=v;sum+=v*a*w;tot+=a;w=Math.min(1,v*1.6+.25);a*=.5;f*=2.05;}
   h[j*G+i]=e*(22+(snow?250:205)*Math.pow(sum/tot,1.2)*(.5+.5*(.5+.5*Math.sin(Math.atan2(z,x)+ph)))*1.7);}
  const h0=h.slice(),inv=1/cell,R=rng(seed*7+3),rad=2,br=[];for(let dz=-rad;dz<=rad;dz++)for(let dx=-rad;dx<=rad;dx++){const d=Math.hypot(dx,dz);if(d<=rad)br.push([dz*G+dx,1-d/(rad+.5)]);}const bs=br.reduce((a,b)=>a+b[1],0);
  for(let i=0;i<h.length;i++)h[i]*=inv;
  // rain: each drop runs downhill, lifts rock where it speeds up and sets it down where it slows
  for(let k=0,nd=q?42000:12000;k<nd;k++){let x=3+R()*(G-7),z=3+R()*(G-7),dx=0,dz=0,sp=1,wat=1,sed=0;if(h[(z|0)*G+(x|0)]<.5)continue;
   for(let life=0;life<34;life++){const xi=x|0,zi=z|0,u=x-xi,v=z-zi,i=zi*G+xi,a=h[i],b=h[i+1],c=h[i+G],d=h[i+G+1],gx=(b-a)*(1-v)+(d-c)*v,gz=(c-a)*(1-u)+(d-b)*u,ha=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v;
    dx=dx*.08-gx*.92;dz=dz*.08-gz*.92;const l=Math.hypot(dx,dz);if(l<1e-6)break;dx/=l;dz/=l;const nx=x+dx,nz=z+dz;if(nx<3||nx>=G-4||nz<3||nz>=G-4)break;
    const xj=nx|0,zj=nz|0,uu=nx-xj,vv=nz-zj,j=zj*G+xj,hb=h[j]*(1-uu)*(1-vv)+h[j+1]*uu*(1-vv)+h[j+G]*(1-uu)*vv+h[j+G+1]*uu*vv,dh=hb-ha,cap=Math.max(-dh,.01)*sp*wat*.9;
    if(sed>cap||dh>0){const dep=dh>0?Math.min(dh,sed):(sed-cap)*.3;sed-=dep;h[i]+=dep*(1-u)*(1-v);h[i+1]+=dep*u*(1-v);h[i+G]+=dep*(1-u)*v;h[i+G+1]+=dep*u*v;}
    else{const er=Math.min((cap-sed)*.3,-dh);for(const[o,w]of br)h[i+o]-=er*w/bs;sed+=er;}
    sp=Math.sqrt(Math.max(0,sp*sp-dh*4));wat*=.985;x=nx;z=nz;}}
  for(let i=0;i<h.length;i++){h[i]*=cell;if(h0[i]===0)h[i]=0;}return{G,S,h,h0};}
 const mtnFS=`uniform sampler2D tRock;uniform vec3 uRock,uSoil,uGround;uniform float uSnow,uSoilK;varying vec3 vMP;varying vec3 vMN;
float tri(vec3 p,vec3 w){return texture2D(tRock,p.zy).g*w.x+texture2D(tRock,p.xz).g*w.y+texture2D(tRock,p.xy).g*w.z;}`;
 function mountains(col,snow){const low=GF<1,key=MI+(low?'l':'h');let m=MTC[key];if(!m)m=MTC[key]=mtnMap(977+MI*131,snow,!low);const{G,S,h,h0}=m,pos=new Float32Array(G*G*3),ca=new Float32Array(G*G*3),idx=[];
  for(let j=0;j<G;j++)for(let i=0;i<G;i++){const k=(j*G+i)*3,x=(i/(G-1)-.5)*S,z=(j/(G-1)-.5)*S,e=sm((Math.hypot(x,z)-292)/80),dv=Math.max(-.24,Math.min(.1,(h[j*G+i]-h0[j*G+i])/7))*sm((h[j*G+i]-14)/40);pos[k]=x;pos[k+1]=terH(x,z)*(1-e)-1.5*(1-e)+h[j*G+i];pos[k+2]=z;ca[k]=ca[k+1]=ca[k+2]=1+dv;}
  for(let j=0;j<G-1;j++)for(let i=0;i<G-1;i++){const x=((i+.5)/(G-1)-.5)*S,z=((j+.5)/(G-1)-.5)*S,r=Math.hypot(x,z);if(r<284||r>656)continue;const A=j*G+i,B=A+1,C=A+G,D=C+1;idx.push(A,C,B,B,C,D);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(ca,3));g.setIndex(idx);g.computeVertexNormals();
  const mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.92,metalness:0,emissive:new THREE.Color(MS.env.sky).multiplyScalar(MS.night?.05:.11)}),un={tRock:{value:tex('rock')},uRock:{value:mixC(col,0x6a625a,.62)},uSoil:{value:snow?new THREE.Color(0xdfe6ec):mixC(col,0x8a8452,.3)},uSnow:{value:snow?34:MS.night?170:158},uSoilK:{value:snow?.9:.8},uGround:{value:new THREE.Color(col)}};
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,un);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMP;varying vec3 vMN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMP=position;vMN=normal;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+mtnFS).replace('#include <map_fragment>',`#include <map_fragment>
 vec3 mN=normalize(vMN),mw=pow(abs(mN),vec3(4.0));mw/=mw.x+mw.y+mw.z;float r1=tri(vMP*0.085,mw),r2=tri(vMP*0.021,mw),r3=tri(vMP*0.0061,mw),rk=r1*0.5+r2*0.3+r3*0.2,slope=1.0-mN.y;
 float st=mix(1.0,0.87+0.2*(sin((vMP.y+r3*40.0)*0.42)*0.5+0.5),smoothstep(0.22,0.6,slope));
 vec3 mc=mix(uRock*(0.5+0.8*rk)*st,uSoil*(0.78+0.34*r2),(1.0-smoothstep(0.2,0.44,slope+(r2-0.75)*0.3))*uSoilK);
 float sn=smoothstep(uSnow-20.0,uSnow+24.0,vMP.y+(r2-0.75)*70.0)*(1.0-smoothstep(0.36,0.66,slope));mc=mix(mc,vec3(0.93,0.95,0.98)*(0.88+0.14*r1),sn);float lowk=1.0-smoothstep(5.0,30.0,vMP.y);mc=mix(mc,uGround*(0.9+0.14*r2),lowk);diffuseColor.rgb*=mc;`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(0.95,0.8,slope),0.5,sn);')
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float bh=(r1*0.7+r2*1.6)*(1.0-sn*0.8)*(1.0-lowk);vec2 dH=vec2(dFdx(bh),dFdy(bh))*1.3;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),R1=cross(sy,normal),R2=cross(normal,sx);float fDet=dot(sx,R1);normal=normalize(abs(fDet)*normal-sign(fDet)*(dH.x*R1+dH.y*R2));}`);};
  const mesh=new THREE.Mesh(g,mat);mesh.receiveShadow=false;world.add(mesh);return mesh;}

 // ---- 3. water ----
 const WAVES=(()=>{const a=[],R=rng(77);for(let i=0;i<24;i++){const L=34*Math.pow(.86,i)*(.85+R()*.3),k=6.2832/L,ang=.5+(R()-.5)*(i<4?.9:2.8);a.push(new THREE.Vector4(Math.cos(ang)*k,Math.sin(ang)*k,Math.sqrt(9.81*k),L*.011*(i<4?1:.8)));}return a;})();
 const watVS=`uniform float tm,amp;uniform vec4 wv[24];varying vec3 vW;varying float vH;
#include <fog_pars_vertex>
void main(){vec4 wp=modelMatrix*vec4(position,1.0);float hh=0.0;for(int i=0;i<4;i++){vec4 w=wv[i];hh+=w.w*sin(dot(w.xy,wp.xz)-w.z*tm);}wp.y+=hh*amp;vH=hh;vW=wp.xyz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,watFS=`uniform float tm,amp,op,gl,hdr,shore;uniform vec3 col,top,hor,sd,sc;uniform vec4 wv[24];uniform sampler2D ft;varying vec3 vW;varying float vH;
#include <fog_pars_fragment>
void main(){float dist=length(cameraPosition-vW);vec2 g=vec2(0.0);
 for(int i=0;i<24;i++){vec4 w=wv[i];float f=i<4?1.0:exp(-dist*length(w.xy)/340.0);if(f<0.02)continue;g+=w.xy*(w.w*cos(dot(w.xy,vW.xz)-w.z*tm)*f);}
 vec3 n=normalize(vec3(-g.x*amp*1.7,1.0,-g.y*amp*1.7)),V=normalize(cameraPosition-vW);float fr=0.02+0.98*pow(1.0-max(dot(n,V),0.0),5.0);
 vec3 R=reflect(-V,n);R.y=abs(R.y);float mu=max(dot(R,sd),0.0),lit=clamp(sd.y*1.5+0.25,0.2,1.0);
 vec3 sk=mix(hor,top,pow(R.y,0.55))+sc*gl*pow(mu,10.0)*0.25,body=col*(0.4+0.6*lit)+col*vec3(0.5,0.9,0.8)*max(vH,0.0)*amp*0.5;
 vec3 c=mix(body,sk,fr)+sc*gl*(pow(mu,380.0)*hdr*1.3+pow(mu,50.0)*0.28);
 float fn=texture2D(ft,vW.xz*0.07+vec2(tm*0.02,tm*0.011)).g,foam=smoothstep(0.62,0.98,vH*1.5+fn*0.55)*0.45;
 if(shore>-9000.0)foam=max(foam,(1.0-smoothstep(0.0,4.5,abs(vW.z-shore)+(fn-0.5)*3.0-sin(tm*0.8+vW.x*0.25)*0.8))*0.75);
 c=mix(c,(hor*0.5+vec3(0.5))*(0.45+0.55*lit),foam);gl_FragColor=vec4(c,mix(op,1.0,max(fr,foam)));
#include <fog_fragment>
}`;
 function waterMat(col,op,amp,shore){return new THREE.ShaderMaterial({uniforms:Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog),{tm:U.tm,top:U.top,hor:U.hor,sd:U.sd,sc:U.sc,gl:U.gl,hdr:U.hdr,wv:{value:WAVES},ft:{value:waterTex},col:{value:new THREE.Color(col)},op:{value:op},amp:{value:amp},shore:{value:shore===undefined||shore===null?-9999:shore}}),vertexShader:watVS,fragmentShader:watFS,transparent:op<1,fog:true});}
 function water(x,y,z,w,d,col,op){const big=d>60,m=new THREE.Mesh(new THREE.PlaneGeometry(w,d,Math.max(1,Math.min(170,Math.round(w/9.5))),Math.max(1,Math.min(96,Math.round(d/9.5)))),waterMat(col,op,big?.5:.12,big?WZ:null));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);world.add(m);return m;}

 // ---- 6. the film pass (High only): scene into a floating-point target, then bloom, light shafts, blur, tone and grade ----
 const POSTX=(()=>{try{if(!gl2||!THREE.WebGLMultisampleRenderTarget)return null;const hdr=!!renderer.extensions.get('EXT_color_buffer_float');let A,B,C,D,ok=true;const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;sc.add(quad);
  const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}',mk=(f,u)=>new THREE.ShaderMaterial({uniforms:Object.assign({t:{value:null},d:{value:new THREE.Vector2()}},u||{}),vertexShader:vs,fragmentShader:f,depthTest:false,depthWrite:false}),
   bright=mk('uniform sampler2D t;uniform float th;varying vec2 v;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(12.0));float l=dot(c,vec3(0.299,0.587,0.114));gl_FragColor=vec4(c*smoothstep(th,th+0.3,l),1.0);}',{th:{value:.86}}),
   blur=mk('uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*0.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*0.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*0.0703;gl_FragColor=vec4(c,1.0);}'),
   rays=mk('uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec2 st=(d-v)/22.0*0.9,p=v;vec3 a=vec3(0.0);float w=1.0;for(int i=0;i<22;i++){p+=st;a+=texture2D(t,clamp(p,0.0,1.0)).rgb*w;w*=0.94;}gl_FragColor=vec4(a/12.0,1.0);}'),
   comp=mk(`uniform sampler2D t,b,r;uniform float k,rk,tm,mb,sat,con,bri,film;uniform mat4 rp;varying vec2 v;
void main(){vec3 c;vec4 pc=rp*vec4(v*2.0-1.0,1.0,1.0);vec2 vel=(v-(pc.xy/pc.w*0.5+0.5))*mb;float vl=length(vel);if(vl>0.035)vel*=0.035/vl;
 if(vl>0.0012&&pc.w>0.0){vec3 a=vec3(0.0);for(int i=0;i<8;i++)a+=texture2D(t,v-vel*(float(i)/7.0-0.5)).rgb;c=a/8.0;}else c=texture2D(t,v).rgb;
 vec2 q=v-0.5;float r2=dot(q,q);c.r=mix(c.r,texture2D(t,v+q*r2*0.014).r,0.7*film);c.b=mix(c.b,texture2D(t,v-q*r2*0.014).b,0.7*film);
 c+=texture2D(b,v).rgb*k+texture2D(r,v).rgb*rk;
 float m=max(c.r,max(c.g,c.b));if(m>0.8){float n=0.8+0.2*tanh((m-0.8)/0.2*0.6);c=mix(c*(n/m),vec3(n),smoothstep(1.0,5.0,m)*0.55);}
 float l=dot(c,vec3(0.299,0.587,0.114));c=mix(vec3(l),c,sat);c=((c-0.5)*con+0.5)*bri;
 c*=mix(vec3(1.0),mix(vec3(0.96,1.0,1.055),vec3(1.03,1.0,0.955),smoothstep(0.12,0.85,l)),film);
 c*=1.0-0.3*film*smoothstep(0.16,0.62,r2);c+=(fract(sin(dot(v*913.0+tm,vec2(12.9898,78.233)))*43758.5453)-0.5)*0.02*film;gl_FragColor=vec4(max(c,0.0),1.0);}`,{b:{value:null},r:{value:null},k:{value:.5},rk:{value:0},tm:{value:0},mb:{value:0},sat:{value:1},con:{value:1},bri:{value:1},film:{value:1},rp:{value:new THREE.Matrix4()}});
  const prevR=new THREE.Matrix4(),curR=new THREE.Matrix4(),tmpM=new THREE.Matrix4(),sunV=new V3();let first=true;
  const size=()=>{const z=renderer.getDrawingBufferSize(new THREE.Vector2()),lin={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType};[A,B,C,D].forEach(r=>r&&r.dispose());
   A=new THREE.WebGLMultisampleRenderTarget(z.x,z.y,{type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType});A.samples=4;B=new THREE.WebGLRenderTarget(z.x>>2,z.y>>2,lin);C=new THREE.WebGLRenderTarget(z.x>>2,z.y>>2,lin);D=new THREE.WebGLRenderTarget(z.x>>2,z.y>>2,lin);},
   pass=(m,src,dst,dx,dy)=>{quad.material=m;m.uniforms.t.value=src.texture;m.uniforms.d.value.set(dx,dy);renderer.setRenderTarget(dst);renderer.render(sc,cam);};
  return{size,hdr,get ok(){return ok;},k:.5,sat:1.14,con:1.05,bri:1,render(fp){try{if(!A)size();const u=comp.uniforms;
    // motion blur: where each pixel was last frame, from the change in the camera's direction alone
    curR.copy(camera.matrixWorldInverse);curR.elements[12]=curR.elements[13]=curR.elements[14]=0;if(first){prevR.copy(curR);first=false;}
    tmpM.copy(curR).invert();u.rp.value.copy(camera.projectionMatrix).multiply(prevR).multiply(tmpM).multiply(camera.projectionMatrixInverse);prevR.copy(curR);
    u.mb.value=SET.mb===0||(P&&P.scoped)||state!=='play'?0:.55;u.tm.value=(performance.now()%100000)/1000;u.sat.value=this.sat;u.con.value=this.con;u.bri.value=this.bri;u.film.value=1;
    renderer.setRenderTarget(A);renderer.autoClear=true;renderer.render(scene,camera);
    bright.uniforms.th.value=hdr?1.02:.86;pass(bright,A,B,0,0);
    // light shafts: smear the brightest sky toward the sun's place on screen, so whatever stands in front of it cuts shadows into the air
    sunV.copy(U.sd.value).multiplyScalar(700).add(camera.position).project(camera);const front=sunV.z<1&&Math.abs(sunV.x)<1.6&&Math.abs(sunV.y)<1.6&&!(MS&&MS.night);
    if(front){pass(rays,B,D,sunV.x*.5+.5,sunV.y*.5+.5);u.rk.value=.3*Math.max(0,1-Math.max(Math.abs(sunV.x),Math.abs(sunV.y))/1.6);}else u.rk.value=0;
    for(const m of[1,2.2,4])
     {pass(blur,B,C,m/B.width,0);pass(blur,C,B,0,m/B.height);}
    quad.material=comp;u.t.value=A.texture;u.b.value=B.texture;u.r.value=D.texture;u.k.value=this.k;renderer.setRenderTarget(null);renderer.render(sc,cam);
    if(fp){renderer.autoClear=false;renderer.clearDepth();renderer.render(vmS,vmC);renderer.autoClear=true;}}catch(e){ok=false;renderer.setRenderTarget(null);}}};}catch(e){return null;}})();

 let fr=0;
 return{U,S:SU,POST:POSTX,sync,mountains,water,waterMat,sweep,guns,tag:g=>{g.userData.metal=1;return g;},
  frame(){U.tm.value=(performance.now()%3600000)/1000;if(++fr%45===0)sweep();if(capT&&--capT===0)capture();BAT.frame();},
  // called once a contract is built: palette extras, clouds, reflections and the grade for this map
  load(){const e=MS.env,n=!!MS.night;U.night.value=n?1:0;U.cov.value=e.cloud?(MS.cov!==undefined?MS.cov:COV[MS.name]||.5):0;U.cc.value.set(e.cloud||0xffffff).lerp(new THREE.Color(0xffffff),.4);{const wx=(DF&&DF.wx)||MS.wx;SU.sRain.value=wx==='rain'?1:0;SU.sWet.value=wx==='rain'?(MS.wx==='rain'&&MS.wet!==undefined?MS.wet:.85):MS.wet!==undefined?MS.wet:wx==='storm'?.08:MS.snow?.3:n?.2:.13;if(MS.snow){SU.sPudC.value.set(.5,.62,.74);SU.sDamp.value=.88;SU.sF0.value=.1;}else{SU.sPudC.value.set(.34,.34,.34);SU.sDamp.value=.62;SU.sF0.value=.04;}}
   SU.sCubeK.value=0;SU.sCube.value=null;sync();envMake();guns();sweep();capT=2;vmH.intensity*=.74;
   if(POSTX){const g=MS.grade||'saturate(1.14) contrast(1.05)',f=(k,d)=>{const m=g.match(new RegExp(k+'\\(([\\d.]+)\\)'));return m?+m[1]:d;};POSTX.sat=f('saturate',1);POSTX.con=f('contrast',1);POSTX.bri=f('brightness',1);}}};})();
const POST=VIS.POST;
// The colour grade is done in the film pass when that is running, and by a page filter otherwise.
const baseFilter=()=>GF===2&&MS&&!(POST&&POST.ok)?(MS.grade||'saturate(1.14) contrast(1.05)'):'none';
function drawFrame(){VIS.frame();const fp=FP()&&!P.scoped&&!(ROPE&&ROPE.hold);if(POST&&POST.ok&&GF===2){POST.render(fp);return;}renderer.autoClear=true;renderer.render(scene,camera);if(fp){renderer.autoClear=false;renderer.clearDepth();renderer.render(vmS,vmC);renderer.autoClear=true;}}

// ---------- first-person viewmodel ----------
const vmS=new THREE.Scene(),vmC=new THREE.PerspectiveCamera(52,innerWidth/innerHeight,.02,10),vmH=new THREE.HemisphereLight(0xffffff,0x555555,.8),vmD=new THREE.DirectionalLight(0xffffff,.8);vmS.add(vmH,vmD);
const VM=(()=>{const root=new THREE.Group(),guns=[],arms=[],mags=[],la=[],MZ=[-1.02,-.68,-.4];let bolt=null,sup=null;vmS.add(root);
 const bx=(p,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(BX(w,h,d),M(c));m.position.set(x,y,z);p.add(m);return m;},
  cy=(p,r,l,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,10),M(c));m.rotation.x=Math.PI/2;m.position.set(x,y,z);p.add(m);return m;},
  arm=(p,x,y,z,ry,rx,len)=>{const a=new THREE.Group();a.position.set(x,y,z);a.rotation.set(rx,ry,0);p.add(a);arms.push(bx(a,.07,.072,len,0x4f5a38,0,0,len/2+.05));bx(a,.076,.078,.05,0x3c4529,0,0,.075);bx(a,.064,.07,.1,0x2a221a,0,0,0);return a;};
 for(let k=0;k<3;k++){const g=new THREE.Group();root.add(g);guns.push(g);
  if(k===0){bx(g,.055,.11,.34,0x5a3d26,0,-.04,.22);bx(g,.06,.08,.32,0x2b2b26,0,0,-.08);bx(g,.056,.06,.3,0x5a3d26,0,-.02,-.37);bx(g,.028,.028,.52,0x1a1a18,0,.012,-.74);bx(g,.042,.042,.06,0x111111,0,.012,-1);sup=cy(g,.03,.22,0x0e0e0e,0,.012,-1.13);
   cy(g,.027,.3,0x1c1c1a,0,.088,-.1);cy(g,.038,.07,0x1c1c1a,0,.088,-.28);cy(g,.034,.05,0x1c1c1a,0,.088,.07);bx(g,.02,.03,.03,0x1c1c1a,0,.055,-.19);bx(g,.02,.03,.03,0x1c1c1a,0,.055,-.01);
   bolt=bx(g,.05,.018,.018,0x8a8a84,.05,.02,.03);bx(g,.045,.06,.08,0x1a1a18,0,-.07,-.1);bx(g,.012,.035,.07,0x1a1a18,0,-.065,.02);arm(g,.0,-.1,.09,.12,.45,.42);la[0]=arm(g,-.012,-.068,-.36,-.62,.8,.42);}
  else if(k===1){bx(g,.06,.09,.34,0x30302c,0,0,-.02);bx(g,.058,.066,.26,0x3a3d33,0,0,-.32);bx(g,.026,.026,.2,0x151515,0,.01,-.54);bx(g,.036,.036,.05,0x101010,0,.01,-.66);bx(g,.05,.08,.24,0x30302c,0,-.01,.27);bx(g,.055,.12,.04,0x1c1c1a,0,-.02,.4);
   mags[1]=bx(g,.045,.2,.075,0x1c1c1a,0,-.14,-.08);mags[1].rotation.x=.16;bx(g,.045,.1,.05,0x1c1c1a,0,-.09,.11).rotation.x=-.25;bx(g,.012,.05,.012,0x151515,0,.065,-.43);bx(g,.04,.045,.07,0x1c1c1a,0,.068,.02);bx(g,.03,.006,.05,0xe8452c,0,.07,.02).material=new THREE.MeshBasicMaterial({color:0xff5a3c});
   arm(g,.0,-.13,.13,.12,.45,.42);la[1]=arm(g,-.012,-.055,-.32,-.62,.8,.42);}
  else{bx(g,.036,.046,.2,0x1c1c1a,0,.03,-.06);bx(g,.034,.11,.05,0x242424,0,-.045,.02).rotation.x=.2;cy(g,.022,.2,0x2e2e2a,0,.032,-.26);bx(g,.01,.03,.06,0x1c1c1a,0,-.02,-.05);mags[2]=bx(g,.026,.1,.04,0x0e0e0e,0,-.06,.024);mags[2].rotation.x=.2;arm(g,.0,-.085,.05,.1,.4,.42);la[2]=arm(g,-.02,-.085,.03,-.55,.5,.42);}}
 const ex={dmr:[bx(guns[0],.046,.13,.07,0x1a1a18,0,-.12,-.1)],
  shot:[cy(guns[1],.024,.42,0x151515,0,.012,-.5),cy(guns[1],.02,.3,0x1c1c1a,0,-.03,-.46),bx(guns[1],.07,.062,.15,0x5a3d26,0,-.032,-.42),bx(guns[1],.05,.08,.26,0x5a3d26,0,-.01,.27)],
  lmg:[bx(guns[1],.12,.12,.12,0x2c3326,-.07,-.13,-.08),cy(guns[1],.02,.3,0x151515,0,.01,-.72),bx(guns[1],.012,.2,.012,0x1c1c1a,-.05,-.1,-.6),bx(guns[1],.012,.2,.012,0x1c1c1a,.05,-.1,-.6),bx(guns[1],.03,.03,.3,0x1c1c1a,0,.06,-.3)]};
 ex.lmg[2].rotation.z=-.35;ex.lmg[3].rotation.z=.35;Object.values(ex).flat().forEach(m=>m.visible=false);
 const arm_=(a,b)=>{ex.dmr.forEach(m=>m.visible=a==='dmr');if(bolt)bolt.visible=a!=='dmr';ex.shot.forEach(m=>m.visible=b==='shot');ex.lmg.forEach(m=>m.visible=b==='lmg');if(mags[1])mags[1].visible=b==='carb';MZ[0]=a==='dmr'?-.96:-1.02;MZ[1]=b==='carb'?-.68:b==='shot'?-.72:-.88;};
 [...mags,...la].forEach(m=>{if(m)m.userData.y=m.position.y;});
 const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffd9a0,transparent:true,opacity:0,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));flash.scale.setScalar(.34);root.add(flash);
 root.scale.setScalar(.74);return{root,guns,arms,flash,MZ,mags,la,bolt,sup,arm:arm_,ly:0,lp:0,sx:0,sy:0,fl:0};})();
const FP=()=>SET.view===1&&state==='play'&&!kc&&!DR.on;
function vmMuzzle(){VM.root.updateMatrixWorld(true);return camera.localToWorld(VM.root.localToWorld(new V3(0,.012,VM.MZ[P.w])));}
function updVM(dt){const g=VM.root,sl=P.slK,air=P.vy!==0,w=W[P.w];
 let dy=P.yaw-VM.ly,dp=P.pitch-VM.lp;VM.ly=P.yaw;VM.lp=P.pitch;dy=Math.max(-.1,Math.min(.1,dy));dp=Math.max(-.1,Math.min(.1,dp));
 VM.sx+=(dy*2.4-VM.sx)*Math.min(1,dt*9);VM.sy+=(dp*2.4-VM.sy)*Math.min(1,dt*9);
 const bob=P.amp*(air?0:1),bx=Math.cos(P.ph)*.012*bob,by=Math.abs(Math.sin(P.ph))*.015*bob,run=Math.max(0,Math.min(1,(P.moving-5.5)/3))*(1-sl),rl=P.reload>0?Math.sin(Math.PI*Math.min(1,1-P.reload/w.rel)):0,sw=Math.min(1,P.swT/.3),bt=W[P.w].bolt&&P.bolt>0&&!rl?Math.sin(Math.PI*Math.min(1,P.bolt/w.rof)):0;
 g.position.set(.215+bx-sl*.1+VM.sx*.25,-.2-by+sl*.03-run*.035-rl*.06-sw*.3+Math.max(-.05,Math.min(.05,-P.vy*.006))-P.land*.05,-.58+P.rec*.06+sl*.02+bt*.03);
 g.rotation.set(P.rec*.14+VM.sy*.9+rl*.2-sw*.9+run*.04+sl*.22,VM.sx*1.1+run*.24+sl*.2+rl*.22,sl*.7+bx*2+rl*.5+bt*.28-P.roll*1.4);
 {const rp=P.reload>0?Math.min(1,1-P.reload/w.rel):-1,mg=VM.mags[P.w],lh=VM.la[P.w];if(mg){const out=rp<0?0:rp<.2?rp/.2:rp<.55?1:rp<.8?1-(rp-.55)/.25:0;mg.position.y=mg.userData.y-out*.24;mg.visible=!(rp>.22&&rp<.52);}
  if(lh)lh.position.y=lh.userData.y-(rp<0?0:Math.sin(Math.PI*Math.min(1,rp/.85)))*(P.w===0?.06:.17);VM.sup.visible=!!KIT.sup;VM.bolt.position.z=.03+bt*.075;VM.bolt.position.y=.02+bt*.02;}
 VM.guns.forEach((q,i)=>q.visible=i===P.w);VM.fl=Math.max(0,VM.fl-dt*13);VM.flash.material.opacity=VM.fl;VM.flash.position.set(0,.012,VM.MZ[P.w]-.05);
 vmD.position.copy(sunOff).normalize().applyQuaternion(camera.quaternion.clone().invert());}
const POST=(()=>{try{if(!renderer.capabilities.isWebGL2||!THREE.WebGLMultisampleRenderTarget)return null;let A,B,C,ok=true;const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;sc.add(quad);
 const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.0,1.0);}',mk=f=>new THREE.ShaderMaterial({uniforms:{t:{value:null},b:{value:null},d:{value:new THREE.Vector2()},k:{value:.5}},vertexShader:vs,fragmentShader:f,depthTest:false,depthWrite:false}),
  bright=mk('uniform sampler2D t;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb;float l=dot(c,vec3(0.299,0.587,0.114));gl_FragColor=vec4(c*smoothstep(0.86,1.0,l),1.0);}'),
  blur=mk('uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*0.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*0.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*0.0703;gl_FragColor=vec4(c,1.0);}'),
  comp=mk('uniform sampler2D t;uniform sampler2D b;uniform float k;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,v).rgb+texture2D(b,v).rgb*k,1.0);}'),lin={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
 const size=()=>{const z=renderer.getDrawingBufferSize(new THREE.Vector2());[A,B,C].forEach(r=>r&&r.dispose());A=new THREE.WebGLMultisampleRenderTarget(z.x,z.y);A.samples=4;B=new THREE.WebGLRenderTarget(z.x>>2,z.y>>2,lin);C=new THREE.WebGLRenderTarget(z.x>>2,z.y>>2,lin);},pass=(m,src,dst,dx,dy)=>{quad.material=m;m.uniforms.t.value=src.texture;m.uniforms.d.value.set(dx,dy);renderer.setRenderTarget(dst);renderer.render(sc,cam);};
 return{size,get ok(){return ok;},k:.5,render(fp){try{if(!A)size();renderer.setRenderTarget(A);renderer.autoClear=true;renderer.render(scene,camera);if(fp){renderer.autoClear=false;renderer.clearDepth();renderer.render(vmS,vmC);renderer.autoClear=true;}
   pass(bright,A,B,0,0);for(const m of[1,2.2]){pass(blur,B,C,m/B.width,0);pass(blur,C,B,0,m/B.height);}quad.material=comp;comp.uniforms.t.value=A.texture;comp.uniforms.b.value=B.texture;comp.uniforms.k.value=this.k;renderer.setRenderTarget(null);renderer.render(sc,cam);}catch(e){ok=false;renderer.setRenderTarget(null);}}};}catch(e){return null;}})();
const emkC=$('emk'),emkX=emkC.getContext('2d'),emkV=new V3();
const EC=()=>SET.cb?{en:'#ffd21e',en2:'#cdb24e',ho:'#4aa3ff',sup:'#ffffff'}:{en:'#ff3b2b',en2:'#e07a6c',ho:'#f08a3c',sup:'#8fb36a'},applyCB=()=>{document.documentElement.style.setProperty('--en',SET.cb?'#ffd21e':'#ff4a30d9');if(typeof mapLabel==='function'&&P)mapLabel();};
function emk(){const dpr=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight,cw=Math.round(w*dpr),chh=Math.round(h*dpr);if(emkC.width!==cw||emkC.height!==chh){emkC.width=cw;emkC.height=chh;}
 const x=emkX;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);if(state!=='play'||kc||!P)return;
 const u=Math.min(w,h),s=Math.max(6,Math.min(10,u*.013))*(MOB?1.3:1),scR=u*.38,rx=Math.min(w*.34,u*.5),ry=h*.34,edge=[];x.lineJoin='round';
 for(const e of enemies){if(!e.alive||e.hidden||!e.g.visible||e.civ||e.dum)continue;const cmb=e.state==='combat'&&!e.duel;if(!(cmb||(e.spotted&&!e.duel)||e.ping>0))continue;
  emkV.set(e.x,e.y+(e.dog?1.25:e.heavy?2.55:2.25)-.6*e.cr,e.z).applyMatrix4(camera.matrixWorldInverse);const cx=emkV.x,cz=emkV.z,d=Math.hypot(e.x-P.x,e.z-P.z);emkV.applyMatrix4(camera.projectionMatrix);
  const px=(emkV.x*.5+.5)*w,py=(-emkV.y*.5+.5)*h,on=cz<0&&px>12&&px<w-12&&py>12&&py<h-12&&(!P.scoped||Math.hypot(px-w/2,py-h/2)<scR);
  if(on){x.globalAlpha=cmb&&e.see?1:.62;x.fillStyle=EC().en;x.strokeStyle=e.target?'#ffe08a':'rgba(0,0,0,.75)';x.lineWidth=e.target?2:1.5;x.beginPath();
   if(e.target){const q=s*1.15;x.moveTo(px,py);x.lineTo(px+q,py-q*1.3);x.lineTo(px,py-q*2.6);x.lineTo(px-q,py-q*1.3);}else{x.moveTo(px,py);x.lineTo(px+s,py-s*1.5);x.lineTo(px-s,py-s*1.5);}
   x.closePath();x.fill();x.stroke();}
  else if(cmb&&!P.scoped&&d<150)edge.push([Math.atan2(cx,-cz),d,e.see]);}
 edge.sort((a,b)=>a[1]-b[1]);x.font=`600 ${Math.round(s*1.5)}px "Barlow Condensed",system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';
 for(const[a,d,see]of edge.slice(0,6)){const ex=w/2+Math.sin(a)*rx,ey=h/2-Math.cos(a)*ry;x.globalAlpha=see?1:.6;x.save();x.translate(ex,ey);x.rotate(a);x.fillStyle=EC().en;x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=1.5;
  x.beginPath();x.moveTo(0,-s*1.6);x.lineTo(s*1.1,s*.7);x.lineTo(0,s*.15);x.lineTo(-s*1.1,s*.7);x.closePath();x.fill();x.stroke();x.restore();
  x.fillStyle='#fff';x.shadowColor='#000';x.shadowBlur=4;x.fillText(Math.round(d)+' m',ex-Math.sin(a)*s*2.6,ey+Math.cos(a)*s*2.6);x.shadowBlur=0;}
 // objectives: a yellow marker over every place the player still has to go, and an arrow at the screen edge when it is out of view
 // They hold back at first so the player finds the way in: shown once no guard is left standing, or ninety seconds in. Settings can show them from the start or hide them.
 const G=[],gm=SET.mk||0,gOn=gm===1||MS.train||(gm===0&&(stats.t>=90||!enemies.some(e=>e.alive&&!e.dog&&!e.civ&&!e.dum&&!e.script)));
 if(gOn){for(const o of hostages)if(!o.freed)G.push([o.x,o.y+1.85,o.z,'FREE']);
 for(const c of charges)if(!c.done)G.push([c.m.position.x,c.m.position.y+.55,c.m.position.z,CFG.docs?'TAKE':'PLANT']);
 if(convoy&&!convoy.halted&&convoy.t<=0&&vehicles[0])G.push([vehicles[0].x,3.3,vehicles[0].z,'STOP']);
 if(CFG.marks)for(const m of CFG.marks())if(m[2]!=='#e8452c')G.push([m[0],floorAt(m[0],m[1],P.y+1)+2.3,m[1],m[4]||'GO']);
 if(allDone()&&!CFG.noExfil)G.push([EX.x,EX.y+2.4,EX.z,/oard/.test(CFG.exLabel||'')?'BOARD':'EXIT']);}
 for(const q of grenades)if(q.en)G.push([q.p.x,q.p.y+.6,q.p.z,'GRENADE',0,'#ff3b2b']);
 const gs=s*1.45,bob=Math.sin(performance.now()/240)*gs*.22,GY='#f2d04a';x.font=`700 ${Math.round(s*1.6)}px "Barlow Condensed",system-ui,sans-serif`;x.lineWidth=2;x.strokeStyle='rgba(0,0,0,.85)';
 G.forEach(g=>{g[4]=Math.hypot(g[0]-P.x,g[2]-P.z);});G.sort((a,b)=>a[4]-b[4]);
 for(const[gx,gy,gz,lab,d,gc]of G.slice(0,8)){emkV.set(gx,gy,gz).applyMatrix4(camera.matrixWorldInverse);const cx=emkV.x,cz=emkV.z;emkV.applyMatrix4(camera.projectionMatrix);
  const px=(emkV.x*.5+.5)*w,py=(-emkV.y*.5+.5)*h,on=cz<0&&px>20&&px<w-20&&py>34&&py<h-20&&(!P.scoped||Math.hypot(px-w/2,py-h/2)<scR),txt=lab+' '+Math.round(d)+' m';
  x.globalAlpha=d<3&&!gc?.45:1;x.fillStyle=gc||GY;
  if(on){const ty=py-gs*.3+bob;x.beginPath();x.moveTo(px,ty);x.lineTo(px+gs,ty-gs*1.6);x.lineTo(px-gs,ty-gs*1.6);x.closePath();x.fill();x.stroke();x.lineWidth=3;x.strokeText(txt,px,ty-gs*2.5);x.lineWidth=2;x.fillText(txt,px,ty-gs*2.5);}
  else if(!P.scoped){const a=Math.atan2(cx,-cz),ex=w/2+Math.sin(a)*rx*1.16,ey=h/2-Math.cos(a)*ry*1.16;x.save();x.translate(ex,ey);x.rotate(a);x.beginPath();x.moveTo(0,-gs*1.7);x.lineTo(gs*1.15,gs*.6);x.lineTo(-gs*1.15,gs*.6);x.closePath();x.fill();x.stroke();x.restore();
   const tx=ex-Math.sin(a)*gs*3,ty=ey+Math.cos(a)*gs*2.4;x.lineWidth=3;x.strokeText(txt,tx,ty);x.lineWidth=2;x.fillText(txt,tx,ty);}}
 x.globalAlpha=1;}
function drawFrame(){const fp=FP()&&!P.scoped;if(POST&&POST.ok&&GF===2){POST.render(fp);return;}renderer.autoClear=true;renderer.render(scene,camera);if(fp){renderer.autoClear=false;renderer.clearDepth();renderer.render(vmS,vmC);renderer.autoClear=true;}}
// Mantling. A second press of jump near a ledge too high to step onto pulls the player up and over it.
// Player only: it reads the collision boxes and changes nothing the guards use.
function ledge(){if(!P||P.mt||P.drag)return null;const fx_=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),base=Math.min(P.gy===undefined?P.y:P.gy,P.y);
 for(const r of[.55,.8,1.05,1.3]){const x=P.x+fx_*r,z=P.z+fz*r;let top=-1;
  for(const b of boxes)if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&b.bot<P.y+1.7&&b.top>top)top=b.top;
  if(top<0)continue;
  if(top-P.y<.35)continue;if(top-base>2.7)return null;
  let lx=x+fx_*.2,lz=z+fz*.2;if(floorAt(lx,lz,top)!==top){lx=x;lz=z;}
  if(Math.abs(lx)>BOUND||Math.abs(lz)>BOUND||(WZ!==null&&lz<WZ&&top<.6))return null;
  if(blocked(lx,lz,top,.3)||blocked(P.x,P.z,top,.3)||blocked((P.x+lx)/2,(P.z+lz)/2,top,.2))return null;
  return{x:lx,y:top,z:lz,fx:fx_,fz};}
 return null;}
function mantle(){const l=ledge();if(!l)return false;const h=l.y-P.y;P.mt={t:0,d:.26+.13*h,x0:P.x,y0:P.y,z0:P.z,x1:l.x,y1:l.y,z1:l.z,fx:l.fx,fz:l.fz};P.vx=P.vz=P.vy=0;P.slide=0;P.crouch=false;P.scoped=false;P.swT=Math.max(P.swT,P.mt.d+.1);P.shk=Math.max(P.shk,.2);
 stats.mantle=(stats.mantle||0)+1;nz(.11,320,.07);nz(.09,600,.26,'bandpass',.03,.8);nz(.05,1800,.12,'bandpass',.12,1.5);enemies.forEach(e=>hear(e,Ppos(),.3,8));return true;}
function mantleStep(dt){const m=P.mt;m.t+=dt;const k=Math.min(1,m.t/m.d),e=q=>q*q*(3-2*q),u=e(Math.min(1,k/.64)),v=e(Math.max(0,(k-.36)/.64));
 P.y=m.y0+(m.y1+.02-m.y0)*u;P.x=m.x0+(m.x1-m.x0)*v;P.z=m.z0+(m.z1-m.z0)*v;P.vx=P.vz=P.vy=0;
 if(k>=1){P.mt=null;P.y=P.gy=m.y1;P.vx=m.fx*3.4;P.vz=m.fz*3.4;P.land=.3;foot(.07,surfAt(P));}}
function jump(){if(P.mt||CFG.lockMove||P.car||DR.on)return;const g=P.y<=floorAt(P.x,P.z,P.y)+.01;if((!g||tNow-(P.jT||-9)<.5)&&mantle())return;if(!g)P.mq=tNow+.55;
 if(g){P.jT=tNow;P.vy=6.5;P.crouch=false;if(P.slide>0){P.slide=0;P.slcd=.12;}nz(.05,400,.08);}}
function setView(v){SET.view=v;saveSet();document.querySelectorAll('#vlist button,#sview button').forEach(b=>b.classList.toggle('sel',+b.dataset.v===v));}


// ---------- weapons ----------
// Weapons. Slot 1 is the long gun, slot 2 the close gun, slot 3 the pistol. The first two have variants picked on the contract screen.
const ARMS={rifle:{k:'rifle',bolt:true,n:'Long rifle',d:'Bolt action, one shot kills, scope 4 to 12x',mag:5,res:20,v:320,rof:1.05,auto:false,dmg:100,zoom:[4,8,12],noise:18,spread:.0025,ss:0,rel:2.3,kick:.02,snd:[.55,1700,.32]},
 dmr:{k:'dmr',n:'Marksman rifle',d:'Semi-automatic, ten rounds, scope 3 to 6x. Two body hits, one to the head',mag:10,res:40,v:300,rof:.3,auto:false,dmg:70,zoom:[3,6],noise:30,spread:.004,ss:.0008,rel:2.1,kick:.014,snd:[.5,1900,.26]},
 carb:{k:'carb',n:'Carbine',d:'Automatic, two body hits, scope 2 to 4x, loud',mag:20,res:60,v:260,rof:.12,auto:true,dmg:50,zoom:[2,4],noise:42,spread:.014,ss:.004,rel:1.9,kick:.008,snd:[.4,2400,.16]},
 shot:{k:'shot',n:'Shotgun',d:'Pump action, eight pellets a shell. Deadly inside twenty metres, no scope',mag:6,res:30,v:190,rof:.8,auto:false,dmg:26,pel:8,zoom:null,noise:42,spread:.075,ss:.075,rel:2.6,kick:.03,snd:[.6,900,.3]},
 lmg:{k:'lmg',n:'Machine gun',d:'Sixty-round belt, automatic, scope 2x. Heavy: slower on the move and slow to reload',mag:60,res:120,v:270,rof:.095,auto:true,dmg:45,zoom:[2],noise:46,spread:.022,ss:.007,rel:4.2,kick:.011,mv:.86,snd:[.45,2000,.18]},
 pistol:{k:'pistol',n:'Silenced pistol',d:'Quiet, short range, two body hits, no scope',mag:9,res:27,v:170,rof:.22,auto:false,dmg:50,zoom:null,noise:4,spread:.01,ss:.01,rel:1.4,kick:.012,snd:[.07,700,.08]}},
 ARMSEL=[['rifle','dmr'],['carb','shot','lmg']],W=[ARMS.rifle,ARMS.carb,ARMS.pistol];
function setArms(){const a=SET.arm||{},tr=!MS||MS.train;[0,1].forEach(q=>{W[q]=Object.assign({},ARMS[!tr&&ARMSEL[q].includes(a[q])?a[q]:ARMSEL[q][0]]);});W[2]=ARMS.pistol;VM.arm(W[0].k,W[1].k);}
const keys={};let curX=innerWidth/2,curY=innerHeight/2,mDown=false;
function fire(){if(state!=='play'||kc||P.drag||P.reload>0||P.bolt>0||P.mt)return;const w=W[P.w];
 if(P.am[P.w]<=0){if(!smp('click',.6))tick(220,.05);reload();return;}
 P.safe=false;P.am[P.w]--;P.bolt=w.rof;stats.shots++;shotSnd(P.w);P.rec=1;P.shk=Math.max(P.shk,w.k==='shot'?.7:P.w===0?(w.bolt?.55:.4):P.w===1?.26:.12);VM.fl=P.w===2||(P.w===0&&KIT.sup)?.3:1;VM.flash.material.rotation=Math.random()*6;
 const dir=new V3();if(!P.scoped&&!locked&&!MOB&&!PAD.on){rc.setFromCamera({x:curX/innerWidth*2-1,y:1-curY/innerHeight*2},camera);dir.copy(rc.ray.direction);}else camera.getWorldDirection(dir);
 if(MOB&&SET.assist&&!P.scoped){const a=aimNear(4.5);if(a&&los(camera.position,new V3(a.e.x,a.e.y+1.15,a.e.z)))dir.lerp(a.v,.75).normalize();}
 const sp=P.scoped?w.ss:w.spread;if(sp){dir.x+=(Math.random()-.5)*sp;dir.y+=(Math.random()-.5)*sp;dir.z+=(Math.random()-.5)*sp;dir.normalize();}
 const o=camera.position.clone().add(dir.clone().multiplyScalar(P.scoped||FP()?.3:3.7*camK));{const mp=P.scoped?camera.position.clone().addScaledVector(dir,1.1).add(new V3(0,-.1,0)):FP()?vmMuzzle():pm.guns[P.w].localToWorld(new V3(0,.02,P.w===2?-.4:-.85));if(P.scoped){if(P.w!==2&&!(P.w===0&&KIT.sup)){flash.position.copy(mp);flash.intensity=1.1;}puff(camera.position.clone().addScaledVector(dir,5).add(new V3(0,-.6,0)),MS.night?0x6c7078:0xb9b4a8,.1,.7,new V3(0,.5,0),.22);}else muzzle(mp,dir,P.w===0,P.w===2||(P.w===0&&KIT.sup));if(!P.scoped){const sh=new THREE.Mesh(BX(.03,.03,.09),new THREE.MeshBasicMaterial({color:0xd0a63a,transparent:true}));sh.position.copy(mp).addScaledVector(dir,-.7);scene.add(sh);fx.push({m:sh,t:0,life:.9,k:'shell',v:new V3(Math.cos(P.yaw)*2.2,2.6,-Math.sin(P.yaw)*2.2)});}}
 const sg=w.pel?{h:0}:null;for(let q=1;q<(w.pel||1);q++){const d2=dir.clone();d2.x+=(Math.random()-.5)*w.spread;d2.y+=(Math.random()-.5)*w.spread*.8;d2.z+=(Math.random()-.5)*w.spread;d2.normalize();const m2=new THREE.Line(new THREE.BufferGeometry().setFromPoints([o,o]),new THREE.LineBasicMaterial({color:0xfff0c0,transparent:true,opacity:.5}));m2.frustumCulled=false;scene.add(m2);bullets.push({p:o.clone(),v:d2.multiplyScalar(w.v),dmg:w.dmg,t:0,m:m2,wi:P.w,sg,life:.22});}
 const m=new THREE.Line(new THREE.BufferGeometry().setFromPoints([o,o]),new THREE.LineBasicMaterial({color:0xfff0c0,transparent:true,opacity:.75}));m.frustumCulled=false;scene.add(m);
 const b={p:o,v:dir.multiplyScalar(w.v),dmg:w.dmg,t:0,m,wi:P.w,sg,life:w.pel?.22:0};bullets.push(b);
 if(kcOn&&P.w===0&&P.scoped){const pr=predict(o,b.v);if(pr&&pr.part==='head'&&pr.d>60&&(pr.ent.target||pr.d>110||Math.random()<.45)){b.ball=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),new THREE.MeshBasicMaterial({color:0xffe9a8}));scene.add(b.ball);kc={b,phase:'fly',t:0,victim:pr.ent};tone(90,.12,1.6,'sine',45);}}
 P.pitch+=w.kick*(P.scoped?.6:1);
 enemies.forEach(e=>hear(e,Ppos(),.55,w.noise));}
function reload(){const w=W[P.w];if(P.reload>0||P.am[P.w]>=w.mag||P.rs[P.w]<=0)return;P.reload=w.rel;if(!smp('click',.5,{rate:.7})||!smp('click',.4,{when:w.rel*.5,rate:.9})||!smp('click',.55,{when:w.rel*.9,rate:1.2})){click(0);click(w.rel*.5,2200);click(w.rel*.9,3000);click(w.rel*.96,2600);}
 nz(.05,1500,.12,'bandpass',.06,1);tone(150,.07,.06,'sine',90,w.rel*.5+.02);nz(.04,900,.1,'bandpass',w.rel*.5,1);smp('click',.3,{when:w.rel*.96,rate:1.5});}
function swap(i){if(i===P.w||state!=='play')return;P.swT=.3;P.w=i;P.reload=0;P.bolt=.45;P.zi=0;if(!W[i].zoom)P.scoped=false;tick(420,.04,.05);}
function noiseAt(p,r,s,ex){const q={x:p.x,y:floorAt(p.x,p.z,p.y+.5),z:p.z};enemies.forEach(o=>{if(o!==ex)hear(o,q,s,r);});}
function hm(k){hmT=.2;$('hm').style.color=k?'#e8452c':'#fff';tone(k?1250:1750,.04,.05,'square',k?720:0);}
function impact(b,h){const u=h.object.userData,e=u.ent,a=att(Math.hypot(h.point.x-P.x,h.point.z-P.z),70);
 if(e&&e.host){puff(h.point,0x8a1a12,.18);finish(false,'A hostage was hit.');return;}
 if(e&&e.guest){puff(h.point,0x8a1a12,.18);finish(false,'You shot a wedding guest.');return;}
 if(e&&e.friend){puff(h.point,0x8a1a12,.18);say('You hit one of your own.',3);friendDown(e);return;}
 if(e&&e.dog){puff(h.point,MS.night?0x6c7078:0xb9b4a8,.12);dogFlee(e);return;}
 if(e){if(!b.sg||!b.sg.h++)stats.hits++;puff(h.point,0x8a1a12,.18);puff(h.point.clone().addScaledVector(b.v,.002),0x6a1410,.13,.9);nz(.25*a,450,.1);nz(.3*a+.03,170,.09);tone(96,.16*a+.02,.1,'sine',58);if(u.part==='head')nz(.2*a+.03,3300,.03,'bandpass',0,2);
  const head=u.part==='head',part=head?'head':h.point.y-e.y<.75?'leg':'body',dmg=b.dmg>=100?100:b.dmg*(part==='leg'?.6:1);
  const ko=!!CFG.noKill&&b.wi===2;if(e.heavy&&!head&&!ko){tone(2100,.09*a+.03,.12,'triangle',1300);for(let i=0;i<3;i++){const cm=new THREE.Mesh(BX(.04,.04,.04),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true}));cm.position.copy(h.point);scene.add(cm);fx.push({m:cm,t:0,life:.4,k:'shell',v:new V3((Math.random()-.5)*4,1+Math.random()*2,(Math.random()-.5)*4)});}if(!impact.told){impact.told=true;say('Armoured. Aim for the head',3);}}
  if(ko||head||(e.hp-=dmg)<=0){hm(true);stats.long=Math.max(stats.long||0,Math.hypot(e.x-P.x,e.z-P.z));kill(e,head,{dir:b.v.clone().normalize(),part,ko});killFx(e,head,h.point,b);}else{hm(false);e.fl=.45;if(part==='leg')e.limp=true;bark(e,'pain');combat(e);}}
 else if(u.veh){puff(h.point,0x555555,.3);nz(.2*a,2200,.06,'bandpass');tone(1500,.1*a,.2,'triangle',1100);hitVeh(u.veh,b.dmg*.5);}
 else if(u.alarmBox){tone(1900,.1*a,.15,'triangle',900);breakAlarm(h.point);}
 else if(u.gen){if(CFG.genDown)CFG.genDown(h.point);}
 else if(u.lamp){const l=u.lamp;l.shot=true;if(l.on){l.on=false;l.hl.visible=false;l.l.intensity=0;l.b.material.color.set(0x2a2a2a);tone(3000,.1*a,.12,'sine');nz(.12*a,5000,.2,'highpass');noiseAt(h.point,22,.4);}}
 else{puff(h.point,0xcdb48a,.35);if(h.face){const nn=h.face.normal.clone().transformDirection(h.object.matrixWorld),dm=new THREE.Mesh(new THREE.CircleGeometry(.055,8),new THREE.MeshBasicMaterial({color:0x14110d,transparent:true,opacity:.8,depthWrite:false}));dm.position.copy(h.point).addScaledVector(nn,.015);dm.lookAt(dm.position.clone().add(nn));scene.add(dm);fx.push({m:dm,t:0,life:30,k:'hole'});
   for(let i=0;i<4;i++){const cm=new THREE.Mesh(BX(.05,.05,.05),new THREE.MeshBasicMaterial({color:0xb9a27c,transparent:true}));cm.position.copy(h.point);scene.add(cm);fx.push({m:cm,t:0,life:.7,k:'shell',v:nn.clone().multiplyScalar(1.5+Math.random()*2).add(new V3((Math.random()-.5)*2.5,1+Math.random()*2,(Math.random()-.5)*2.5))});}}nz(.18*a,2600,.05,'bandpass');for(let i=0;i<3;i++)nz(.05*a,1800+Math.random()*2500,.03,'bandpass',.06+Math.random()*.3,4);if(Math.random()<.4)tone(2400+Math.random()*800,.05*a,.28,'sine',900);}
 if(!e||!e.alive)noiseAt(h.point,10,.5,e);}
const hitList=()=>{const list=solids.slice();enemies.forEach(e=>{if(e.alive&&!e.hidden)list.push(...e.hits);});hostages.forEach(h=>{if(h.g.visible)list.push(...h.hits);});friends.forEach(f=>{if(f.alive)list.push(...f.hits);});civs.forEach(c=>{if(!c.gone)list.push(...c.hits);});return list;};
function predict(o,v){const list=hitList(),p=o.clone(),vel=v.clone(),h=.016;for(let t=0;t<1.2;t+=h){const st=vel.clone().multiplyScalar(h);st.y-=4.9*h*h;const L=st.length();rc.set(p,st.clone().divideScalar(L));rc.near=0;rc.far=L;const hit=rc.intersectObjects(list,false)[0];
  if(hit){const e=hit.object.userData.ent;return e&&!e.host?{ent:e,part:hit.object.userData.part,d:o.distanceTo(hit.point)}:null;}p.add(st);vel.y-=9.8*h;vel.x+=WIND*.5*h;if(p.y<0)return null;}return null;}
function kcHold(){const v=kc.victim,c=new V3(v.x,v.y+1.2,v.z),d=kc.dir.clone();d.y=0;d.normalize();const side=new V3(-d.z,0,d.x);let pos=null;
 for(const sg of[1,-1]){const q=c.clone().addScaledVector(side,4.5*sg).addScaledVector(d,-2);q.y+=.5;if(los(c,q)){pos=q;break;}}
 kc.cam=pos||c.clone().addScaledVector(d,-5).add(new V3(0,1,0));kc.look=c;}
function updBullets(dt){if(!bullets.length)return;const list=hitList();
 for(let i=bullets.length-1;i>=0;i--){const b=bullets[i],step=b.v.clone().multiplyScalar(dt);step.y-=4.9*dt*dt;const L=step.length();
  rc.set(b.p,step.clone().divideScalar(L));rc.near=0;rc.far=L;const h=rc.intersectObjects(list,false)[0];b.t+=dt;
  {const tm=h?h.distance/L:1,he=h&&h.object.userData.ent;for(const e of enemies){if(e===he||!e.alive||e.script||e.civ||e.dog||e.ride||e.duel||e.hidden||(e.nmT||0)>tNow)continue;const ex=e.x-b.p.x,ey=e.y+1.2-b.p.y,ez=e.z-b.p.z,t=Math.max(0,Math.min(tm,(ex*step.x+ey*step.y+ez*step.z)/(L*L))),qx=ex-step.x*t,qy=ey-step.y*t,qz=ez-step.z*t;
   if(qx*qx+qy*qy+qz*qz<3.2){e.nmT=tNow+1.6;e.duck=.9;e.fl=.3;if(e.state==='patrol'||e.state==='search'){e.sus=Math.min(.95,e.sus+.3);bark(e,'search');}}}}
  if(!h&&b.life&&b.t>b.life){drop(b.m);bullets.splice(i,1);continue;}
  if(h||b.p.y+step.y<0||b.t>4){if(h)impact(b,h);else if(b.t<=4){const g=b.p.clone().add(step.multiplyScalar(b.p.y/-step.y));puff(g,0xcdb48a,.35);noiseAt(g,10,.5);}drop(b.m);if(b.ball)drop(b.ball);bullets.splice(i,1);continue;}
  const tail=b.p.clone();b.p.add(step);
  b.v.y-=9.8*dt;b.v.x+=WIND*.5*dt;b.m.geometry.setFromPoints([tail,b.p]);}}
function throwG(){if(state!=='play'||P.gren<=0||P.gcd>0)return;P.safe=false;P.gren--;P.gcd=1;const dir=new V3();camera.getWorldDirection(dir);
 const m=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),M(0x2f3a22));const p=new V3(P.x,P.y+1.5,P.z).add(dir.clone().multiplyScalar(.9));m.position.copy(p);scene.add(m);
 grenades.push({p,v:dir.multiplyScalar(17).add(new V3(0,5,0)),t:2.6,m});tick(260,.04,.06);}
function explode(p,pk=1){const xd=Math.hypot(p.x-P.x,p.z-P.z);P.shk=Math.max(P.shk,1.6*att(xd,16));at(p.x,p.z,()=>rv(.7,()=>{boom(.9*att(xd,60)+.12,500,.9);boom(.5*att(xd,40),2500,.3);tone(55,.5*att(xd,45),.5,'sine',30);}));for(let i=0;i<5;i++)nz(.05*att(xd,25),1500+Math.random()*3000,.05,'bandpass',.35+Math.random()*.9,3);flash.position.copy(p);flash.position.y+=1;flash.intensity=9;
 const m=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffb347,transparent:true,opacity:.85,depthWrite:false}));m.position.copy(p);scene.add(m);fx.push({m,t:0,life:.45,k:'blast'});
 for(let i=0;i<5;i++)puff(p.clone().add(new V3((Math.random()-.5)*4,Math.random()*2,(Math.random()-.5)*4)),0x6b5a45,.9,1.2);
 const o=p.clone();o.y+=.6;
 enemies.slice().forEach(e=>{if(!e.alive)return;const c=new V3(e.x,e.y+1.1,e.z),d=c.distanceTo(o);if(d<7.5&&(d<2.5||los(o,c)))kill(e,false,{blast:p});});
 hostages.forEach(h=>{if(h.g.visible){const c=new V3(h.x,h.y+.8,h.z),d=c.distanceTo(o);if(d<5&&(d<2||los(o,c)))finish(false,'A hostage was caught in the blast.');}});
 vehicles.forEach(v=>{if(Math.hypot(v.x-p.x,v.z-p.z)<5)hitVeh(v,100);});
 const pc=chest(),pd=pc.distanceTo(o);if(pd<7&&los(o,pc))hurt((1-pd/7)*90*pk,p);
 noiseAt(p,70,.7);}
function updGrenades(dt){for(let i=grenades.length-1;i>=0;i--){const g=grenades[i];g.t-=dt;g.v.y-=14*dt;const step=g.v.clone().multiplyScalar(dt),L=step.length();
  rc.set(g.p,step.clone().divideScalar(L||1));rc.near=0;rc.far=L+.1;const h=rc.intersectObjects(solids,false)[0];
  if(h&&h.face){const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);g.v.addScaledVector(n,-2*g.v.dot(n)).multiplyScalar(.4);g.p.copy(h.point).addScaledVector(n,.12);tone(900,.03,.04);}
  else g.p.add(step);
  if(g.p.y<.1){if(g.v.y<-2)tone(700,.03,.04);g.p.y=.1;g.v.y=Math.abs(g.v.y)*.35;g.v.x*=.6;g.v.z*=.6;}
  g.m.position.copy(g.p);if(g.t<=0){const k0=stats.kills;explode(g.p.clone());if(g.en){stats.kills=k0;hsT=0;}drop(g.m);grenades.splice(i,1);}}}


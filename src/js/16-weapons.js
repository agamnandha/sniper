// ---------- weapons ----------
// Weapons. Slot 1 is the long gun, slot 2 the close gun, slot 3 the pistol. The first two have variants picked on the contract screen.
const ARMS={rifle:{k:'rifle',bolt:true,n:'Long rifle',d:'Bolt action, one shot kills, scope 4 to 12x',mag:5,res:20,v:320,rof:1.05,auto:false,dmg:100,zoom:[4,8,12],noise:18,spread:.0025,ss:0,rel:2.3,kick:.02,snd:[.55,1700,.32]},
 dmr:{k:'dmr',n:'Marksman rifle',d:'Semi-automatic, ten rounds, scope 3 to 6x. Two body hits, one to the head',mag:10,res:40,v:300,rof:.3,auto:false,dmg:70,zoom:[3,6],noise:30,spread:.004,ss:.0008,rel:2.1,kick:.014,snd:[.5,1900,.26]},
 carb:{k:'carb',n:'Carbine',d:'Automatic, two body hits, scope 2 to 4x, loud',mag:20,res:60,v:260,rof:.12,auto:true,dmg:50,zoom:[2,4],noise:42,spread:.014,ss:.004,rel:1.9,kick:.008,snd:[.4,2400,.16]},
 shot:{k:'shot',n:'Shotgun',d:'Pump action, eight pellets a shell. Deadly inside twenty metres, no scope',mag:6,res:30,v:190,rof:.8,auto:false,dmg:26,pel:8,zoom:null,noise:42,spread:.075,ss:.075,rel:2.6,kick:.03,snd:[.6,900,.3]},
 lmg:{k:'lmg',n:'Machine gun',d:'Sixty-round belt, automatic, scope 2x. Heavy: slower on the move and slow to reload',mag:60,res:120,v:270,rof:.095,auto:true,dmg:45,zoom:[2],noise:46,spread:.022,ss:.007,rel:4.2,kick:.011,mv:.86,snd:[.45,2000,.18]},
 pistol:{k:'pistol',n:'Silenced pistol',d:'Quiet, short range, two body hits, no scope',mag:9,res:27,v:170,rof:.22,auto:false,dmg:50,zoom:null,noise:4,spread:.01,ss:.01,rel:1.4,kick:.012,snd:[.07,700,.08]}},
 ARMSEL=[['rifle','dmr'],['carb','shot','lmg']],W=[ARMS.rifle,ARMS.carb,ARMS.pistol];
function setArms(){const a=SET.arm||{},tr=!MS||MS.train;[0,1].forEach(q=>{W[q]=Object.assign({},ARMS[!tr&&ARMSEL[q].includes(a[q])?a[q]:ARMSEL[q][0]]);});W[2]=Object.assign({},ARMS.pistol);if(!tr)W.forEach(w=>{w.zoom=w.zoom&&w.zoom.slice();attFor(w.k).forEach(t=>t.f(w));});VM.arm(W[0].k,W[1].k);}
// ---------- weapon workshop ----------
// Parts that change how a gun handles. Each is unlocked by a total of stars earned on contracts, and a gun takes two.
const ATT=[{k:'long',n:'Long barrel',d:'Faster round and a tighter group, a little slower on the move',g:['rifle','dmr','carb','lmg'],s:3,f:w=>{w.v*=1.12;w.spread*=.8;w.ss*=.8;w.mv=(w.mv||1)*.96;}},
 {k:'ext',n:'Extended magazine',d:'Half as many rounds again, slower to reload',g:['dmr','carb','shot','pistol'],s:5,f:w=>{w.mag=Math.round(w.mag*1.5);w.rel*=1.15;}},
 {k:'brake',n:'Muzzle brake',d:'Half the kick and a tighter scoped group, but louder',g:['dmr','carb','shot','lmg'],s:8,f:w=>{w.kick*=.5;w.noise*=1.2;w.ss*=.8;}},
 {k:'optic',n:'High-power optic',d:'One more step of zoom',g:['dmr','carb','lmg'],s:11,f:w=>{const z=w.zoom,t=z[z.length-1];w.zoom=[...z,t+(t>=4?3:2)];}},
 {k:'bipod',n:'Bipod',d:'Crouch and keep still for a far steadier scope and tighter fire',g:['rifle','dmr','lmg'],s:14,f:w=>{w.bipod=true;}},
 {k:'light',n:'Light stock',d:'Quicker on the move and quicker to reload',g:['carb','shot','lmg'],s:17,f:w=>{w.mv=(w.mv||1)*1.07;w.rel*=.85;}}];
const starsAll=()=>ORDER.concat(RETIRED).reduce((a,i)=>a+(best[i]||0),0),attOpen=a=>!!SET.gearAll||starsAll()>=a.s,attFor=g=>((SET.att||{})[g]||[]).map(k=>ATT.find(a=>a.k===k)).filter(a=>a&&a.g.includes(g)&&attOpen(a)).slice(0,2),braced=w=>!!(w.bipod&&P&&P.crouch&&P.moving<.3&&!P.car);
function attToggle(g,k){const a=ATT.find(q=>q.k===k);if(!a||!attOpen(a))return;SET.att=SET.att||{};const L=(SET.att[g]||[]).filter(q=>ATT.some(t=>t.k===q&&t.g.includes(g)&&attOpen(t))),i=L.indexOf(k);if(i>=0)L.splice(i,1);else{L.push(k);if(L.length>2)L.shift();}SET.att[g]=L;}
function attUI(){const st=starsAll(),guns=[0,1].map(q=>{const a=(SET.arm||{})[q];return ARMSEL[q].includes(a)?a:ARMSEL[q][0];}).concat('pistol');
 if(!(MGUN>=0&&MGUN<guns.length))MGUN=0;
 return`<div class="kh"><b>Workshop</b><span>${st} star${st===1?'':'s'} earned. Each gun takes two parts.</span></div><div class="mq">`+guns.map((g,q)=>`<button class="mg${q===MGUN?' sel':''}" data-q="${q}">${ARMS[g].n}<span>${attFor(g).length} of 2 fitted</span></button>`).join('')+'</div>'+guns.map((g,q)=>{const on=attFor(g).map(a=>a.k);return`<div class="kw"${q===MGUN?'':' hidden'}><s class="gp"><s class="pv pv-wp-${g}"></s><canvas class="gl" data-g="${g}"></canvas></s>`+ATT.filter(a=>a.g.includes(g)).map(a=>{const un=attOpen(a),f=on.includes(a.k);return`<button class="ka kt ${un?f?'on':'':'lk'}" data-g="${g}" data-t="${a.k}"${un?'':' disabled'}><b>${a.n}</b><span>${a.d}</span><em>${un?f?'Fitted':'Not fitted':'Needs '+a.s+' stars'}</em></button>`;}).join('')+'</div>';}).join('');}

const keys={};let curX=innerWidth/2,curY=innerHeight/2,mDown=false;
function fire(){if(state!=='play'||kc||P.drag||P.reload>0||P.bolt>0||P.mt||DR.on)return;const w=W[P.w];
 if(P.am[P.w]<=0){if(!smp('click',.6))tick(220,.05);reload();return;}
 P.safe=false;P.shotAt=tNow;P.am[P.w]--;if(P.am[P.w]<=0&&P.rs[P.w]>0)P.arl=.3;P.bolt=w.rof;stats.shots++;shotSnd(P.w);P.rec=1;P.shk=Math.max(P.shk,w.k==='shot'?.7:P.w===0?(w.bolt?.55:.4):P.w===1?.26:.12);VM.fl=P.w===2||(P.w===0&&KIT.sup)?.3:1;VM.flash.material.rotation=Math.random()*6;
 const dir=new V3();if(!P.scoped&&!locked&&!MOB&&!PAD.on){rc.setFromCamera({x:curX/innerWidth*2-1,y:1-curY/innerHeight*2},camera);dir.copy(rc.ray.direction);}else camera.getWorldDirection(dir);
 if(MOB&&SET.assist&&!P.scoped){const a=aimNear(4.5);if(a&&los(camera.position,new V3(a.e.x,a.e.y+1.15,a.e.z)))dir.lerp(a.v,.75).normalize();}
 const sp=(P.scoped?w.ss:w.spread)*(braced(w)?.5:1);if(sp){dir.x+=(Math.random()-.5)*sp;dir.y+=(Math.random()-.5)*sp;dir.z+=(Math.random()-.5)*sp;dir.normalize();}
 const o=camera.position.clone().add(dir.clone().multiplyScalar(P.scoped||FP()?.3:3.7*camK));{const mp=P.scoped?camera.position.clone().addScaledVector(dir,1.1).add(new V3(0,-.1,0)):FP()?vmMuzzle():pm.guns[P.w].localToWorld(new V3(0,.02,P.w===2?-.4:-.85));if(P.scoped){if(P.w!==2&&!(P.w===0&&KIT.sup)){flash.position.copy(mp);flash.intensity=1.1;}puff(camera.position.clone().addScaledVector(dir,5).add(new V3(0,-.6,0)),MS.night?0x6c7078:0xb9b4a8,.1,.7,new V3(0,.5,0),.22);}else muzzle(mp,dir,P.w===0,P.w===2||(P.w===0&&KIT.sup));if(!P.scoped){const sh=new THREE.Mesh(BX(.03,.03,.09),new THREE.MeshBasicMaterial({color:0xd0a63a,transparent:true}));sh.position.copy(mp).addScaledVector(dir,-.7);scene.add(sh);fx.push({m:sh,t:0,life:.9,k:'shell',v:new V3(Math.cos(P.yaw)*2.2,2.6,-Math.sin(P.yaw)*2.2)});}}
 const sg=w.pel?{h:0}:null;for(let q=1;q<(w.pel||1);q++){const d2=dir.clone();d2.x+=(Math.random()-.5)*w.spread;d2.y+=(Math.random()-.5)*w.spread*.8;d2.z+=(Math.random()-.5)*w.spread;d2.normalize();const m2=new THREE.Line(new THREE.BufferGeometry().setFromPoints([o,o]),new THREE.LineBasicMaterial({color:0xfff0c0,transparent:true,opacity:.5}));m2.frustumCulled=false;scene.add(m2);bullets.push({p:o.clone(),v:d2.multiplyScalar(w.v),dmg:w.dmg,t:0,m:m2,wi:P.w,sg,life:.22});}
 const m=new THREE.Line(new THREE.BufferGeometry().setFromPoints([o,o]),new THREE.LineBasicMaterial({color:0xfff0c0,transparent:true,opacity:.75}));m.frustumCulled=false;scene.add(m);
 const b={p:o,v:dir.multiplyScalar(w.v),dmg:w.dmg,t:0,m,wi:P.w,sg,life:w.pel?.22:0};bullets.push(b);
 if(kcOn&&P.w===0&&P.scoped){const pr=predict(o,b.v);if(pr&&pr.part==='head'&&pr.d>60&&(pr.ent.target||pr.d>110||Math.random()<.45)){b.ball=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),new THREE.MeshBasicMaterial({color:0xffe9a8}));scene.add(b.ball);kc={b,phase:'fly',t:0,victim:pr.ent};tone(90,.12,1.6,'sine',45);}}
 P.pitch+=w.kick*(P.scoped?.6:1);
 enemies.forEach(e=>hear(e,Ppos(),.55,w.noise));}
function reload(){const w=W[P.w];if(P.reload>0||P.am[P.w]>=w.mag||P.rs[P.w]<=0)return;P.reload=w.rel;if(!smp('click',.5,{rate:.7})||!smp('click',.4,{when:w.rel*.5,rate:.9})||!smp('click',.55,{when:w.rel*.9,rate:1.2})){click(0);click(w.rel*.5,2200);click(w.rel*.9,3000);click(w.rel*.96,2600);}
 nz(.05,1500,.12,'bandpass',.06,1);tone(150,.07,.06,'sine',90,w.rel*.5+.02);nz(.04,900,.1,'bandpass',w.rel*.5,1);smp('click',.3,{when:w.rel*.96,rate:1.5});}
function swap(i){if(i===P.w||state!=='play')return;if(CFG.only!==undefined&&i!==CFG.only){say(W[CFG.only].n+' only on this contract',1.4);return;}P.swT=.3;P.w=i;P.reload=0;P.bolt=.45;P.zi=0;if(!W[i].zoom)P.scoped=false;tick(420,.04,.05);}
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
  if(ko||head||(e.hp-=dmg)<=0){hm(true);stats.long=Math.max(stats.long||0,Math.hypot(e.x-P.x,e.z-P.z));kill(e,head,{dir:b.v.clone().normalize(),part,ko});killFx(e,head,h.point,b);}else{hm(false);e.fl=.45;{const d=b.v.clone().normalize(),c=Math.cos(e.yaw),s=Math.sin(e.yaw),sd=d.x*c-d.z*s,fw=-d.x*s-d.z*c;e.flD={leg:part==='leg',s:sd>0?1:-1,f:fw<0?1:-1};}if(part==='leg')e.limp=true;bark(e,'pain');combat(e);}}
 else if(u.cam){camShot(u.cam,h.point);}
 else if(u.decoy){decoyHit(u.decoy,h.point);}
 else if(u.fuel){puff(h.point,0x555555,.3);nz(.2*a,2200,.06,'bandpass');tone(1500,.1*a,.2,'triangle',1100);hitDrum(u.fuel,b);}
 else if(u.veh){puff(h.point,0x555555,.3);nz(.2*a,2200,.06,'bandpass');tone(1500,.1*a,.2,'triangle',1100);hitVeh(u.veh,b.dmg*.5);}
 else if(u.alarmBox){tone(1900,.1*a,.15,'triangle',900);breakAlarm(h.point);}
 else if(u.gen){if(CFG.genDown)CFG.genDown(h.point);}
 else if(u.lamp){const l=u.lamp;l.shot=true;if(l.on){l.on=false;l.hl.visible=false;l.l.intensity=0;l.b.material.color.set(0x2a2a2a);tone(3000,.1*a,.12,'sine');nz(.12*a,5000,.2,'highpass');noiseAt(h.point,22,.4);}}
 else{const sk=hitSurf(h);chipCrate(h.object,b.dmg>=100?3:b.wi===2?1:2,h.point);hitFx(sk,h.point,h.face&&h.face.normal.clone().transformDirection(h.object.matrixWorld),h.object);if(h.face){const nn=h.face.normal.clone().transformDirection(h.object.matrixWorld),dm=new THREE.Mesh(new THREE.CircleGeometry(.055,8),new THREE.MeshBasicMaterial({color:0x14110d,transparent:true,opacity:.8,depthWrite:false}));dm.position.copy(h.point).addScaledVector(nn,.015);dm.lookAt(dm.position.clone().add(nn));scene.add(dm);fx.push({m:dm,t:0,life:30,k:'hole'});
   for(let i=0;i<4;i++){const cm=new THREE.Mesh(BX(.05,.05,.05),new THREE.MeshBasicMaterial({color:0xb9a27c,transparent:true}));cm.position.copy(h.point);scene.add(cm);fx.push({m:cm,t:0,life:.7,k:'shell',v:nn.clone().multiplyScalar(1.5+Math.random()*2).add(new V3((Math.random()-.5)*2.5,1+Math.random()*2,(Math.random()-.5)*2.5))});}}hitSnd(sk,a,h.point);}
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
  {const tm=h?h.distance/L:1,he=h&&h.object.userData.ent;for(const e of enemies){if(e===he||!e.alive||e.script||e.civ||e.dog||e.ride||(e.duel&&!e.stalk)||e.hidden||(e.nmT||0)>tNow)continue;const ex=e.x-b.p.x,ey=e.y+1.2-b.p.y,ez=e.z-b.p.z,t=Math.max(0,Math.min(tm,(ex*step.x+ey*step.y+ez*step.z)/(L*L))),qx=ex-step.x*t,qy=ey-step.y*t,qz=ez-step.z*t;
   if(qx*qx+qy*qy+qz*qz<3.2){e.nmT=tNow+1.6;e.duck=.9;e.fl=.3;if(e.state==='patrol'||e.state==='search'){e.sus=Math.min(.95,e.sus+.3);bark(e,'search');}}}}
  if(!h&&b.life&&b.t>b.life){drop(b.m);bullets.splice(i,1);continue;}
  if(h){const th=pierce(b,h);if(th){const mt=h.object.userData.mt,d=b.v.clone().normalize();impact(b,h);b.p.copy(h.point).addScaledVector(d,th);b.dmg*=mt==='cloth'?.9:.6;b.v.multiplyScalar(.9);b.pen=(b.pen||0)+1;puff(b.p,0xcdb48a,.25);continue;}}
  let gy=0;if(HILL&&!h){const my=hillAt(b.p.x+step.x*.5,b.p.z+step.z*.5);if(my>b.p.y+step.y*.5){gy=my;step.multiplyScalar(.5);}else gy=hillAt(b.p.x+step.x,b.p.z+step.z);}
  if(h||b.p.y+step.y<gy||b.t>4){if(h)impact(b,h);else if(b.t<=4){const g=gy>0?new V3(b.p.x+step.x,gy,b.p.z+step.z):b.p.clone().add(step.multiplyScalar(b.p.y/-step.y)),gk=groundSurf(g);hitFx(gk,g);hitSnd(gk,att(Math.hypot(g.x-P.x,g.z-P.z),70),g);noiseAt(g,10,.5);}drop(b.m);if(b.ball)drop(b.ball);bullets.splice(i,1);continue;}
  const tail=b.p.clone();b.p.add(step);
  b.v.y-=9.8*dt;b.v.x+=WIND*.5*dt;b.m.geometry.setFromPoints([tail,b.p]);}}
function throwG(){if(state!=='play'||P.gren<=0||P.gcd>0)return;P.safe=false;P.gren--;P.gcd=1;const dir=new V3();camera.getWorldDirection(dir);
 const m=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),M(0x2f3a22));const p=new V3(P.x,P.y+1.5,P.z).add(dir.clone().multiplyScalar(.9));m.position.copy(p);scene.add(m);
 grenades.push({p,v:dir.multiplyScalar(17).add(new V3(0,5,0)),t:2.6,m});tick(260,.04,.06);}
function explode(p,pk=1,sz=1){const xd=Math.hypot(p.x-P.x,p.z-P.z);P.shk=Math.max(P.shk,1.6*att(xd,16),(.4+.3*sz)*att(xd,75),.14);if(sz>1.3)tone(36,.5*att(xd,80),1,'sine',20);at(p.x,p.z,()=>rv(.7,()=>{boom(.9*att(xd,60)+.12,500,.9);boom(.5*att(xd,40),2500,.3);tone(55,.5*att(xd,45),.5,'sine',30);}));for(let i=0;i<5;i++)nz(.05*att(xd,25),1500+Math.random()*3000,.05,'bandpass',.35+Math.random()*.9,3);flash.position.copy(p);flash.position.y+=1;flash.distance=20+14*sz;flash.intensity=11+5*sz;
 {const R=Math.random,r=()=>R()-.5,gy=floorAt(p.x,p.z,p.y+.5),low=p.y-gy<3.5,G=[];
  const m=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshBasicMaterial({color:0xffb347,transparent:true,opacity:.85,depthWrite:false}));m.position.copy(p);m.renderOrder=2;scene.add(m);G.push({m,t:0,life:.5,k:'blast',s:1.25*sz});
  const c=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),new THREE.MeshBasicMaterial({color:0xfff3cf,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending}));c.position.copy(p);scene.add(c);G.push({m:c,t:0,life:.22,k:'blast',s:1.1*sz});
  for(let i=0;i<8;i++){const f=puff(p.clone().add(new V3(r()*2.2*sz,R()*1.4*sz,r()*2.2*sz)),[0xfff1c4,0xffc04d,0xff8a2a,0xe2571c][i%4],(.8+R()*.8)*sz,.55+R()*.5,new V3(r()*3.5,2.2+R()*4.5,r()*3.5).multiplyScalar(sz),.9,1);f.m.renderOrder=3;G.push(f);}
  for(let i=0;i<9;i++){const f=puff(p.clone().add(new V3(r()*2*sz,.8+R()*1.8*sz,r()*2*sz)),i%2?0x1d1a17:0x3a332c,(1+R()*.9)*sz,2.4+R()*2,new V3(r()*1.6,2.2+R()*2.6,r()*1.6),.72);f.t=-.1-R()*.3;f.m.visible=false;G.push(f);}
  for(let i=0;i<5;i++){const f=puff(p.clone().add(new V3(r()*1.6*sz,.5+R()*sz,r()*1.6*sz)),i%2?0xff9a2e:0xffc65a,(.7+R()*.6)*sz,.7+R()*.5,new V3(r()*2,3+R()*3,r()*2).multiplyScalar(sz),.85,1);f.t=-.12-i*.07;f.m.visible=false;f.m.renderOrder=3;G.push(f);}
  for(let i=0;i<7;i++){const a=i/7*6.283+R();G.push(puff(new V3(p.x+Math.cos(a)*1.2,(low?gy:p.y)+.4,p.z+Math.sin(a)*1.2),0x6b5a45,.9*sz,1.3,new V3(Math.cos(a)*5.5*sz,.5,Math.sin(a)*5.5*sz),.55));}
  for(let i=0;i<22;i++){const sp=i>11,d=new THREE.Mesh(BX(sp?.05:.1+R()*.16,sp?.05:.08+R()*.1,sp?.05:.1+R()*.16),new THREE.MeshBasicMaterial({color:sp?0xffd27a:i%3?0x1c1a18:0x4a3a2c,transparent:true}));d.position.copy(p);scene.add(d);
   G.push({m:d,t:0,life:sp?.5+R()*.5:1+R()*.8,k:'shell',v:new V3(r()*(sp?20:13),3+R()*(sp?11:9),r()*(sp?20:13)).multiplyScalar(.7+.3*sz)});}
  if(low){const rg=new THREE.Mesh(new THREE.RingGeometry(.82,1,30),new THREE.MeshBasicMaterial({color:0xe9dcc0,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));rg.rotation.x=-Math.PI/2;rg.position.set(p.x,gy+.08,p.z);scene.add(rg);G.push({m:rg,t:0,life:.55,k:'ring',s:9*sz});
   const sc=new THREE.Mesh(new THREE.CircleGeometry(1.5*sz,16),new THREE.MeshBasicMaterial({color:0x14110d,transparent:true,opacity:.8,depthWrite:false}));sc.rotation.x=-Math.PI/2;sc.position.set(p.x,gy+.035,p.z);scene.add(sc);G.push({m:sc,t:0,life:40,k:'hole'});}
  for(const f of G){f.gd=1;if(fx.indexOf(f)<0)fx.push(f);}}
 const o=p.clone();o.y+=.6;
 enemies.slice().forEach(e=>{if(!e.alive)return;const c=new V3(e.x,e.y+1.1,e.z),d=c.distanceTo(o);if(d<7.5&&(d<2.5||los(o,c)))kill(e,false,{blast:p});});
 hostages.forEach(h=>{if(h.g.visible){const c=new V3(h.x,h.y+.8,h.z),d=c.distanceTo(o);if(d<5&&(d<2||los(o,c)))finish(false,'A hostage was caught in the blast.');}});
 vehicles.forEach(v=>{if(Math.hypot(v.x-p.x,v.z-p.z)<5)hitVeh(v,100);});
 const pc=chest(),pd=pc.distanceTo(o);if(pd<7&&los(o,pc))hurt((1-pd/7)*90*pk,p);
 blastFx(p);noiseAt(p,70,.7);}
function updGrenades(dt){for(let i=grenades.length-1;i>=0;i--){const g=grenades[i];g.t-=dt;g.v.y-=14*dt;const step=g.v.clone().multiplyScalar(dt),L=step.length();
  rc.set(g.p,step.clone().divideScalar(L||1));rc.near=0;rc.far=L+.1;const h=rc.intersectObjects(solids,false)[0];
  if(h&&h.face){const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);g.v.addScaledVector(n,-2*g.v.dot(n)).multiplyScalar(.4);g.p.copy(h.point).addScaledVector(n,.12);tone(900,.03,.04);}
  else g.p.add(step);
  if(g.p.y<.1){if(g.v.y<-2)tone(700,.03,.04);g.p.y=.1;g.v.y=Math.abs(g.v.y)*.35;g.v.x*=.6;g.v.z*=.6;}
  g.m.position.copy(g.p);if(g.t<=0){const k0=stats.kills;explode(g.p.clone());if(g.en){stats.kills=k0;hsT=0;}drop(g.m);grenades.splice(i,1);}}}

// ---------- destruction and penetration ----------
// Rounds pass through wood, canvas and thin sheet metal and lose force doing it. Wooden crates break up under fire or a
// blast. Fuel drums burn when holed and then go up, and a blast sets off the drums around it. A vehicle that is already
// knocked out explodes if it is hit hard again.
let drums=[];
const PEN={wood:[1.35,.3,.12],cloth:[3,3,3],ribs:[.2,0,0],rust:[.12,0,0]},penCls=b=>b.dmg>=100?0:b.wi===2?2:1;
// How far a round has to travel through this object, or 0 if it stops in it.
function pierce(b,h){const o=h.object,mt=o.userData.mt;if(!mt||o.userData.ent||(b.pen||0)>=2||b.sg)return 0;const mx=(PEN[mt]||[0,0,0])[penCls(b)];if(!mx)return 0;
 const d=b.v.clone().normalize(),far=h.point.clone().addScaledVector(d,mx+.05);rc.set(far,d.clone().negate());rc.near=0;rc.far=mx+.05;const back=rc.intersectObject(o,false)[0];return back?h.point.distanceTo(back.point)+.03:0;}
const isCrate=o=>{const g=o.geometry&&o.geometry.parameters;return o.userData.mt==='wood'&&g&&g.width<=1.6&&g.height<=1.6&&g.depth<=1.6&&g.width>=.5&&g.height>=.5&&g.depth>=.5;};
function chipCrate(o,n,pt){if(!isCrate(o)||o.userData.gone)return;o.userData.hp=(o.userData.hp===undefined?6:o.userData.hp)-n;if(o.userData.hp<=0)smash(o,pt);}
function smash(o,pt){if(o.userData.gone)return;o.userData.gone=true;const p=o.position.clone(),g=o.geometry.parameters,a=att(Math.hypot(p.x-P.x,p.z-P.z),50);
 world.remove(o);let i=solids.indexOf(o);if(i>=0)solids.splice(i,1);i=boxes.findIndex(b=>b.m===o);if(i>=0)boxes.splice(i,1);
 for(let k=0;k<9;k++){const s=.12+Math.random()*.28,m=new THREE.Mesh(BX(s,s*.3,s*1.6),new THREE.MeshBasicMaterial({color:k%3?0x7b5a36:0x5a4630,transparent:true}));m.position.set(p.x+(Math.random()-.5)*g.width,p.y+(Math.random()-.5)*g.height,p.z+(Math.random()-.5)*g.depth);m.rotation.set(Math.random()*3,Math.random()*3,0);scene.add(m);fx.push({m,t:0,life:1.1,k:'shell',v:new V3((Math.random()-.5)*5,2+Math.random()*3.5,(Math.random()-.5)*5)});}
 puff(p,0x9a8466,.9,.9);nz(.3*a,700,.18,'bandpass');nz(.2*a,2200,.08,'bandpass',.03);noiseAt(p,26,.6);
 // anything wooden that was resting on it comes down with it
 solids.slice().forEach(q=>{if(q!==o&&isCrate(q)&&!q.userData.gone&&Math.abs(q.position.x-p.x)<g.width*.7&&Math.abs(q.position.z-p.z)<g.depth*.7&&Math.abs(q.position.y-q.geometry.parameters.height/2-(p.y+g.height/2))<.15)smash(q);});}
function hitDrum(d,b){if(d.dead)return;if(b.dmg>=100||d.fuse){d.fuse=Math.min(d.fuse||1e9,tNow+.05);}else{d.fuse=tNow+2.2;say('The drum is burning',1.6);}}
function blowDrum(d){if(d.dead)return;d.dead=true;world.remove(d.m);world.remove(d.r);let i=solids.indexOf(d.m);if(i>=0)solids.splice(i,1);i=boxes.indexOf(d.bx);if(i>=0)boxes.splice(i,1);explode(new V3(d.x,.6,d.z));
 const sc=new THREE.Mesh(new THREE.CircleGeometry(2.4,14),new THREE.MeshBasicMaterial({color:0x14110d,transparent:true,opacity:.55,depthWrite:false}));sc.rotation.x=-Math.PI/2;sc.position.set(d.x,.05,d.z);world.add(sc);d.smoke=tNow+7;}
function blowVeh(v){if(v.boom)return;v.boom=true;v.dead=true;v.g.traverse(o=>{if(o.isMesh){o.material=M(0x1c1a18);}});explode(new V3(v.x,.9,v.z));v.smoke=tNow+12;if(convoy&&!convoy.halted)halt();}
// Called for every blast: what else it sets off.
function blastFx(p){drums.forEach(d=>{if(!d.dead&&Math.hypot(d.x-p.x,d.z-p.z)<6.5)d.fuse=Math.min(d.fuse||1e9,tNow+.15+Math.random()*.3);});
 solids.slice().forEach(o=>{if(isCrate(o)&&!o.userData.gone&&Math.hypot(o.position.x-p.x,o.position.z-p.z)<4.2&&Math.abs(o.position.y-p.y)<3)smash(o);});
 vehicles.forEach(v=>{if(v.dead&&!v.boom&&v.hp<=-60&&Math.hypot(v.x-p.x,v.z-p.z)<6)v.fuse=Math.min(v.fuse||1e9,tNow+.25+Math.random()*.3);});}
function updBoom(dt){for(const d of drums){if(d.dead){if(d.smoke>tNow&&Math.random()<dt*6)puff(new V3(d.x+(Math.random()-.5),.4,d.z+(Math.random()-.5)),0x1c1a18,.8,1.6,new V3(.3,1.6,.1),.4);continue;}
  if(d.fuse){if(tNow>=d.fuse)blowDrum(d);else if(Math.random()<dt*22){puff(new V3(d.x+(Math.random()-.5)*.3,1.15,d.z+(Math.random()-.5)*.3),Math.random()<.5?0xff8a2a:0xffc24a,.22,.35,new V3(0,1.6,0),.8);if(Math.random()<.2)nz(.05*att(Math.hypot(d.x-P.x,d.z-P.z),30),900,.2,'bandpass');}}}
 for(const v of vehicles){if(v.fuse&&!v.boom&&tNow>=v.fuse)blowVeh(v);if(v.smoke>tNow&&Math.random()<dt*7)puff(new V3(v.x+(Math.random()-.5)*2,1.4,v.z+(Math.random()-.5)),0x1c1a18,1,1.8,new V3(.3,1.8,.1),.45);}}
// ---------- recon and gadgets ----------
// A recon drone that tags guards (4), night vision (X), a thermal picture through the scope (Z), tripwire charges (5),
// and security cameras that raise the alarm unless they are avoided or shot out.
let DR={on:false,p:null,bat:0,tag:0},NV=0,TH=0,thOn=false,thT=0,trips=[],cams=[];const thMat=new THREE.MeshBasicMaterial({color:0xfff4d8,fog:false});
function gearReset(){if(thOn)thermalSet(false);DR={on:false,p:new V3(),bat:22,tag:0,hp:0};NV=0;TH=0;thOn=false;trips=[];P.trip=MS.train||CFG.lockMove?0:2;visFx();}
function visFx(){hemi.intensity=MS.env.hemi[2]*(NV?(MS.night?3.2:1.25):1);if(NV)cv.style.filter='grayscale(1) brightness(1.3) contrast(1.15) sepia(1) hue-rotate(62deg) saturate(2.3)';else if(thOn)cv.style.filter='grayscale(1) brightness(.68) contrast(1.55)';else cv.style.filter=baseFilter();}
function thermalSet(on){thOn=on;enemies.forEach(e=>{const hot=on&&e.alive&&!e.hidden;e.g.traverse(o=>{if(!o.isMesh||o.isSprite)return;if(hot){if(o.material!==thMat){o.userData.om=o.material;o.material=thMat;}}else if(o.userData.om){o.material=o.userData.om;o.userData.om=null;}});});}
function toggleNV(){if(state!=='play')return;NV=NV?0:1;if(NV&&thOn)thermalSet(false);tick(NV?900:500,.04,.07);say(NV?'Night vision on':'Night vision off',1.2);visFx();}
function toggleTH(){if(state!=='play')return;TH=TH?0:1;tick(TH?1100:600,.04,.07);say(TH?'Thermal scope on. Guards glow through the scope':'Thermal scope off',1.8);}
function droneToggle(){if(state!=='play'||kc)return;if(DR.on){droneBack('Drone recalled');return;}if(P.car||P.mt||P.drag||P.vy!==0||CFG.lockMove){say('Not from here',1.2);return;}if(DR.bat<=1){say('The drone battery is flat',1.6);return;}
 DR.on=true;DR.hp=P.hp;DR.p.set(P.x,P.y+2.2,P.z);DR.alt=P.y+11;P.scoped=false;P.crouch=true;P.vx=P.vz=0;nz(.1,2400,.4,'bandpass');say(MOB?'Drone up. Look at guards to tag them':'Drone up. Look at guards to tag them. Space and C change height, 4 brings it back',4);}
function droneBack(why){if(!DR.on)return;DR.on=false;if(why)say(why,1.8);tick(400,.04,.07);}
function droneStep(dt,mx,mz){DR.bat-=dt;if(DR.bat<=0){DR.bat=0;droneBack('The drone battery is flat');return;}if(P.hp<DR.hp-.5){droneBack('You are hit. Drone recalled');return;}DR.hp=P.hp;
 const c=Math.cos(P.yaw),sn=Math.sin(P.yaw),l=Math.hypot(mx,mz)||1,k=Math.min(1,Math.hypot(mx,mz))*11*dt,nx=DR.p.x+(mx*c+mz*sn)/l*k,nzz=DR.p.z+(-mx*sn+mz*c)/l*k;DR.alt=Math.max(P.y+3,Math.min(P.y+32,DR.alt+((keys.Space?1:0)-(keys.KeyC?1:0))*7*dt));
 const ny=Math.max(floorAt(nx,nzz,DR.p.y+40)+1.2,DR.p.y+(DR.alt-DR.p.y)*Math.min(1,dt*2.5)),to=new V3(Math.max(-BOUND,Math.min(BOUND,nx)),ny,Math.max(-BOUND,Math.min(BOUND,nzz))),d=to.clone().sub(DR.p),L=d.length();
 if(L>1e-4){rc.set(DR.p,d.clone().divideScalar(L));rc.near=0;rc.far=L+.5;if(!rc.intersectObjects(solids,false).length)DR.p.copy(to);else DR.p.y+=Math.min(.3,(DR.alt-DR.p.y)*dt);}
 const fx=-sn*Math.cos(P.pitch),fy=Math.sin(P.pitch),fz=-c*Math.cos(P.pitch);for(const e of enemies){if(!e.alive||e.spotted||e.hidden||e.civ||e.dog||e.duel)continue;const vx=e.x-DR.p.x,vy=e.y+1.2-DR.p.y,vz=e.z-DR.p.z,ds=Math.hypot(vx,vy,vz);
  if(ds<120&&(vx*fx+vy*fy+vz*fz)/ds>.975&&los(DR.p,new V3(e.x,e.y+1.2,e.z))){e.spotted=true;DR.tag++;tone(1400,.05,.07,'sine');say(`Guard tagged (${DR.tag})`,1);}}
 if(Math.random()<dt*9)nz(.02,2600,.07,'bandpass');}
function droneCam(){if(!DR.on)return;camera.position.copy(DR.p);camera.lookAt(DR.p.x-Math.sin(P.yaw)*Math.cos(P.pitch),DR.p.y+Math.sin(P.pitch),DR.p.z-Math.cos(P.yaw)*Math.cos(P.pitch));if(camera.fov!==72){camera.fov=72;camera.updateProjectionMatrix();}}
function placeTrip(){if(state!=='play'||kc||DR.on)return;if(P.car||P.vy!==0||P.mt||CFG.lockMove){say('Not from here',1.2);return;}if(!(P.trip>0)){say('No tripwires left',1.4);return;}
 const x=P.x-Math.sin(P.yaw)*.9,z=P.z-Math.cos(P.yaw)*.9;if(blocked(x,z,P.y,.2)){say('No room for a tripwire here',1.4);return;}P.trip--;
 const y=floorAt(x,z,P.y),m=new THREE.Mesh(BX(.22,.14,.12),M(0x3a4030));m.position.set(x,y+.07,z);world.add(m);const ln=new THREE.Mesh(BX(2.6,.012,.012),new THREE.MeshBasicMaterial({color:0xe8dcb8,transparent:true,opacity:.55}));ln.position.set(x,y+.14,z);ln.rotation.y=P.yaw;world.add(ln);
 trips.push({x,y,z,m,ln,arm:tNow+1.5});tick(500,.05,.08);say(`Tripwire set. ${P.trip} left`,1.8);}
function mkCam(x,y,z,yaw,sw=.8){const g=new THREE.Group();g.rotation.order='YXZ';const b=new THREE.Mesh(BX(.24,.2,.44),M(0x2a2c30));g.add(b);const led=new THREE.Mesh(new THREE.SphereGeometry(.04,6,5),new THREE.MeshBasicMaterial({color:0xff3020,fog:false}));led.position.set(.07,.04,-.23);g.add(led);
 const cone=new THREE.Mesh(new THREE.ConeGeometry(9,22,14,1,true),new THREE.MeshBasicMaterial({color:0xff4030,transparent:true,opacity:.045,side:THREE.DoubleSide,depthWrite:false,fog:false}));cone.rotation.x=Math.PI/2;cone.position.z=-11;g.add(cone);
 const arm=new THREE.Mesh(BX(.06,.3,.06),M(0x2a2c30));arm.position.set(x,y+.22,z);world.add(arm);g.position.set(x,y,z);g.rotation.x=-.32;world.add(g);solids.push(b);const c={g,b,led,cone,x,y,z,yaw0:yaw,sw,t:Math.random()*6,see:0,warn:0,dead:false};b.userData.cam=c;cams.push(c);return c;}
function camShot(c,pt){if(c.dead)return;c.dead=true;c.cone.visible=false;c.led.material.color.set(0x1a1a1a);c.g.rotation.x=-1.1;for(let i=0;i<5;i++){const s=new THREE.Mesh(BX(.04,.04,.04),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true}));s.position.copy(pt);scene.add(s);fx.push({m:s,t:0,life:.4,k:'shell',v:new V3((Math.random()-.5)*3,1+Math.random()*2,(Math.random()-.5)*3)});}
 tone(2600,.06,.1,'sine',700);nz(.1,4000,.12,'highpass');noiseAt(pt,9,.3);say('Camera out',1.2);}
function camAlarm(c){stats.seen=true;stats.cam=(stats.cam||0)+1;const p=Ppos();say('A camera has you. They know where you are',3.2);tone(880,.08,.25,'square');tone(880,.08,.25,'square',0,.35);enemies.forEach(e=>{if(e.alive&&!e.ride&&dist(e,P)<80)hear(e,p,1);});raise(p);}
function updGear(dt){
 for(const c of cams){if(c.dead)continue;c.t+=dt;const yaw=c.yaw0+Math.sin(c.t*.45)*c.sw;c.g.rotation.y=yaw;const dx=P.x-c.x,dz=P.z-c.z,d=Math.hypot(dx,dz),vis=d<(P.crouch?15:22)&&d>.4&&(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/d>.84&&P.y<c.y+.5&&!P.safe&&los(new V3(c.x-Math.sin(yaw)*.4,c.y-.1,c.z-Math.cos(yaw)*.4),chest());
  if(vis){c.see+=dt*(MS.night&&!lit()?.55:1);if(!c.warn){c.warn=1;say('A camera is on you. Get out of its view',2);tone(1200,.04,.08);}if(c.see>=1.4){c.see=-6;camAlarm(c);}}else{c.see=c.see<0?Math.min(0,c.see+dt):Math.max(0,c.see-dt*.6);if(c.see<=0)c.warn=0;}
  c.led.material.color.set(vis?(Math.sin(tNow*24)>0?0xffffff:0xff3020):Math.sin(c.t*3)>0?0xff3020:0x401008);c.cone.material.opacity=vis?.11:.045;}
 for(let i=trips.length-1;i>=0;i--){const t=trips[i];if(tNow<t.arm)continue;if(enemies.some(e=>e.alive&&!e.ride&&!e.dog&&Math.abs(e.y-t.y)<1.2&&Math.hypot(e.x-t.x,e.z-t.z)<1.7)){world.remove(t.m);world.remove(t.ln);trips.splice(i,1);explode(new V3(t.x,t.y+.3,t.z));}}
 const want=!!(TH&&!NV&&P.scoped&&!DR.on);if(want!==thOn){thermalSet(want);visFx();}else if(thOn){thT-=dt;if(thT<=0){thT=.3;thermalSet(true);}}}

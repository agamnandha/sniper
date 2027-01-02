// ---------- AI ----------
function hear(o,p,s,r){if(r)r*=WX.hear;if(!o.alive||o.ride||o.script||o.state==='combat'||o.state==='alarm'||o.state==='flee')return;if(r&&Math.hypot(o.x-p.x,o.z-p.z)>r)return;
 if(o.state==='patrol')bark(o,'search');o.state='search';o.sp={x:p.x,y:p.y||0,z:p.z};o.spT=7;o.spW=0;o.sus=Math.max(o.sus,s);o.route=null;}
function raise(p){if(!alarm||alarm.on||!alarm.pos)return;if(p)alarm.know=p;if((alarm.runner&&alarm.runner.alive)||alarm.cool>0)return;
 const c=enemies.filter(e=>e.alive&&!e.static&&!e.ride&&!e.target&&e.state!=='flee').sort((a,b)=>dist(a,alarm.pos)-dist(b,alarm.pos))[0];if(!c)return;
 if(alarm.sent>=3)return;alarm.sent++;c.state='alarm';c.useT=0;c.hes=2;c.route=null;c.spotted=true;alarm.runner=c;barkT=0;bark(c,'run');say('A guard is going for the alarm. Stop him or shoot the alarm box.',4);}
function breakAlarm(p){if(!alarm.pos||alarm.on)return;const r=alarm.runner;alarm.pos=null;alarm.runner=null;alarm.lm.material.color.set(0x111111);puff(p,0xffd27a,.3);tick(1900,.06,.1);
 if(r&&r.alive){r.state='search';r.sp=alarm.know||{x:r.x,y:r.y,z:r.z};r.spT=8;r.spW=0;r.route=null;}say('Alarm box destroyed. They cannot call for help.',3.5);}
function soundAlarm(e){alarm.on=true;alarm.runner=null;stats.alarm=true;reinfT=15;siren();alarm.lm.material.color.set(0xff3020);say('The alarm is up. Reinforcements on the way.',3.5);
 const k=alarm.know||{x:e.x,y:0,z:e.z};e.state='search';e.sp={...k};e.spT=8;e.spW=0;e.sus=.8;e.route=null;enemies.forEach(o=>{if(o!==e)hear(o,k,.7);});}
function combat(e){if(!e.alive||e.state==='combat'||e.ride)return;if(e.body){e.body.rep=true;e.body=null;}stats.seen=true;e.state='combat';e.sus=1;e.fireT=.9+Math.random()*.8;e.last=Ppos();e.lostT=0;e.spotted=true;e.route=null;e.fw=null;
 e.mode=!e.static&&e.flanker&&dist(e,P)>40?'flank':'peek';e.modeT=1.5+Math.random()*2;bark(e,'alert');
 enemies.forEach(o=>{if(o!==e&&dist(o,e)<35)hear(o,Ppos(),.85);});raise(Ppos());
 if(e.spot&&!e.called){e.called=true;say('The spotter has called in your position',4);tone(1200,.05,.08,'square');tone(1200,.05,.08,'square',0,.14);enemies.forEach(o=>{if(o!==e&&o.alive&&!o.script&&!o.civ&&!o.duel&&!o.hunt&&!o.ride&&dist(o,e)<95){hear(o,Ppos(),.95);if(dist(o,P)<110)combat(o);}});}}
function kill(e,head,info){if(!e.alive)return;e.alive=false;if(e.h.blob)e.h.blob.visible=false;if(e.glint)e.glint.visible=false;e.dT=0;stats.kills++;if(head)stats.hs++;hsT=1.1;$('hs').textContent=head?'Headshot':'Target down';
 if(info&&info.ko){stats.kills--;if(head)stats.hs--;$('hs').textContent='Knocked out';}else if(CFG.noKill)finish(false,'The order was no bodies. A guard is dead.');
 if(e.target){say(CFG.targets>1?'Lieutenant down':'Target down');if(CFG.onDown)CFG.onDown();}else if(e.duel)say('Marksman down',3);
 const i=info||{};let ty=Math.random()<.5?'back':'front';
 if(i.blast){ty='thrown';const dx=e.x-i.blast.x,dz=e.z-i.blast.z,l=Math.hypot(dx,dz)||1;e.dv={x:dx/l*6,y:5.5,z:dz/l*6,land:false};}
 else if(i.part==='leg')ty='knees';
 else if(i.dir){const f=-i.dir.x*Math.sin(e.yaw)-i.dir.z*Math.cos(e.yaw),sd=i.dir.x*Math.cos(e.yaw)-i.dir.z*Math.sin(e.yaw);ty=Math.abs(sd)>Math.abs(f)*1.3?(sd>0?'right':'left'):(f>0||(e.amp>.5&&!head))?'front':'back';}
 if(e.ride)ty='back';
 e.death=ty;e.dRate=(head?2.7:1.9)+Math.random()*.6;
 if(!e.ride&&e.h.guns[0]){const r=e.h.guns[0];world.attach(r);e.gd={m:r,vy:1+Math.random()*2,vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,fl:e.y+.06,sp:(Math.random()-.5)*8,done:false};}
 const at=new V3(e.x,e.y+1.2,e.z);let w=null;
 enemies.forEach(o=>{if(o.alive&&!o.ride&&dist(o,e)<45&&los(new V3(o.x,o.y+1.7,o.z),at)){hear(o,{x:e.x,y:e.y,z:e.z},.8);w=w||o;}});
 if(w){barkT=0;bark(w,'down');}if(e.ride&&convoy&&!convoy.halted)halt();}
// Kill feedback for the player's own shots: a beat of slow motion, a camera punch, blood, a shove on the body, sound and a banner.
let SLO=0,sloT=-9,KS={n:0,t:-9};
function killFx(e,head,pt,b){const dir=b.v.clone().normalize(),d=Math.hypot(e.x-P.x,e.z-P.z),big=b.dmg>=100,ko=!!CFG.noKill&&b.wi===2;
 KS.n=tNow-KS.t<4?KS.n+1:1;KS.t=tNow;
 if(kcOn&&!kc&&tNow-sloT>.9){SLO=head?.2:big?.14:.09;sloT=tNow;}
 P.kp=1;P.shk=Math.max(P.shk,head?.6:.4);
 const kf=$('kf');kf.className='';void kf.offsetWidth;kf.className=head?'on h':'on';const hm_=$('hm');hm_.classList.remove('k');void hm_.offsetWidth;hm_.classList.add('k');hmT=.42;
 const hs=$('hs'),n=KS.n;hs.textContent=(ko?'Knocked out':n===2?'Double kill':n===3?'Triple kill':n>3?n+' kills':head?'Headshot':'Target down')+(n>1&&head?' · headshot':'')+(d>=40?' · '+Math.round(d)+' m':'');hs.classList.remove('pop');void hs.offsetWidth;hs.classList.add('pop');hsT=1.5;
 if(!(head&&!ko&&smp('head',.7))){tone(72,.24,.24,'sine',36);nz(.15,230,.13);if(head){[2550,3034,3786,4684].forEach((f,q)=>tone(f*(.98+Math.random()*.04),.055-.009*q,.36-.05*q,'sine'));nz(.1,5200,.07,'bandpass',0,2);}}if(n>1)tone(520*Math.pow(1.122,Math.min(n,8)),.06,.16,'triangle',0,.08);
 try{if(MOB&&navigator.vibrate)navigator.vibrate(head?45:25);if(PAD.on)for(const g of navigator.getGamepads())if(g&&g.vibrationActuator)g.vibrationActuator.playEffect('dual-rumble',{duration:head?170:110,strongMagnitude:head?.9:.6,weakMagnitude:.5});}catch(er){}
 enemies.forEach(o=>{if(o!==e&&o.alive&&!o.script&&!o.civ&&dist(o,e)<9){o.duck=Math.max(o.duck||0,.7);o.fl=Math.max(o.fl||0,.25);}});
 if(!e.ride&&!e.aboard){const k=big?3.4:1.8;e.kb={x:dir.x*k,z:dir.z*k};}if(CFG.heal&&!ko)P.hp=Math.min(P.max,P.hp+CFG.heal);
 if(ko)return;
 for(let i=0;i<(head?16:10);i++){const m=new THREE.Mesh(BX(.045,.045,.045),new THREE.MeshBasicMaterial({color:i%3?0x7a100c:0x4a0806,transparent:true}));m.position.copy(pt);scene.add(m);fx.push({m,t:0,life:.5+Math.random()*.4,k:'shell',v:dir.clone().multiplyScalar(2+Math.random()*(big?6:4)).add(new V3((Math.random()-.5)*3,.6+Math.random()*2.6,(Math.random()-.5)*3))});}
 puff(pt.clone().addScaledVector(dir,.25),0x7a1410,head?.5:.36,.55,dir.clone().multiplyScalar(2.2).add(new V3(0,.5,0)),.6);
 {const gx=e.x+dir.x*.9,gz=e.z+dir.z*.9,ok=!blocked(gx,gz,e.y,.15),x=ok?gx:e.x,z=ok?gz:e.z,dm=new THREE.Mesh(new THREE.CircleGeometry(.45+Math.random()*.4,12),new THREE.MeshBasicMaterial({color:0x420806,transparent:true,opacity:.8,depthWrite:false}));dm.rotation.x=-Math.PI/2;dm.position.set(x,floorAt(x,z,e.y+.3)+.03,z);dm.scale.set(1,.6+Math.random()*.5,1);dm.rotation.z=Math.random()*6;scene.add(dm);fx.push({m:dm,t:0,life:45,k:'hole',gd:1});}
 rc.set(pt,dir);rc.near=.3;rc.far=3.5;const w=rc.intersectObjects(solids,false)[0];
 if(w&&w.face){const nn=w.face.normal.clone().transformDirection(w.object.matrixWorld);for(let i=0;i<3;i++){const dm=new THREE.Mesh(new THREE.CircleGeometry(i?.07+Math.random()*.1:.24+Math.random()*.2,10),new THREE.MeshBasicMaterial({color:0x4a0a08,transparent:true,opacity:.8,depthWrite:false}));dm.position.copy(w.point).addScaledVector(nn,.02).add(new V3((Math.random()-.5)*.7*i,(Math.random()-.5)*.6*i,(Math.random()-.5)*.7*i).projectOnPlane(nn));dm.lookAt(dm.position.clone().add(nn));scene.add(dm);if(w.object.userData.veh)w.object.attach(dm);fx.push({m:dm,t:0,life:45,k:'hole'});}}
 if(head&&e.h.hat&&!e.hatFx){const m=e.h.hat;world.attach(m);e.hatFx={m,vy:3.5+Math.random()*2,vx:dir.x*2.5+(Math.random()-.5)*2,vz:dir.z*2.5+(Math.random()-.5)*2,fl:floorAt(e.x,e.z,e.y+.3)+.08,sp:(Math.random()-.5)*14,done:false};}}
// ---------- guard animation ----------
// Layered on the walk cycle and visual only: nothing here moves a guard or changes what he does.
//  weapon   slung low across the chest on patrol, half raised on a search, shouldered and tracking the player's height in a fight
//  recoil   a kick through the weapon and shoulders on each shot
//  idle     looking about and shifting weight when standing, sweeping the muzzle on a search
//  flinch   by where the round landed: knocked back and twisted off a hit to the body, a buckled knee and a limp off a hit to the leg
//  lean     leaning out past cover to shoot, and back in between shots
function guardAnim(e,dt){const H=e.h;if(!H.armed)return;const cb=e.state==='combat',sr=e.state==='search',still=1-Math.min(1,e.amp*2.5),t=tNow+(e.ph||0),up=H.up,gun=H.gun;
 e.rdy=(e.rdy||0)+((cb?1:sr?.55:e.sus>.3?.3:0)-(e.rdy||0))*Math.min(1,dt*7);const r=e.rdy;
 let pit=0;if(cb&&e.see)pit=Math.max(-.6,Math.min(.6,Math.atan2(P.y+1.15-(e.y+1.4),Math.hypot(P.x-e.x,P.z-e.z)||1)));e.pit=(e.pit||0)+(pit-(e.pit||0))*Math.min(1,dt*8);e.rk=Math.max(0,(e.rk||0)-dt*8);
 gun.rotation.x=-.4*(1-r)+e.pit*r+e.rk*.14;gun.rotation.y=.42*(1-r)+(sr?Math.sin(t*1.6)*.3*still:0);gun.position.z=e.rk*.05;
 up.rotation.y+=(sr?Math.sin(t*1.6)*.35:Math.sin(t*.55)*.28*(1-r))*still;up.rotation.x+=e.rk*.05-.05*r*still;let rz=Math.sin(t*.42)*.03*still*(1-r);
 if(e.fl>0){const q=Math.sin(Math.min(1,e.fl/.45)*Math.PI),D=e.flD;
  if(!D)up.rotation.x+=q*.5;
  else if(D.leg){H.hip.position.y-=.17*q;(D.s>0?H.L:H.R).k.rotation.x-=.95*q;(D.s>0?H.L:H.R).h.rotation.x+=.5*q;up.rotation.x-=.28*q;rz+=D.s*.24*q;}
  else{up.rotation.x+=D.f*.42*q;up.rotation.y+=D.s*.6*q;rz-=D.s*.16*q;gun.rotation.x-=.35*q;}}
 if(e.limp&&e.amp>.05){const s=Math.sin(e.wp);H.R.k.rotation.x*=.3;H.hip.position.y-=Math.max(0,s)*.07*e.amp;rz+=s*.13*e.amp;}
 e.lnT=(e.lnT||0)-dt;if(e.lnT<=0){e.lnT=.4;let sd=0;if(cb&&e.see&&e.amp<.15&&!e.cr){const px=Math.cos(e.yaw),pz=-Math.sin(e.yaw),L=blocked(e.x-px*.8,e.z-pz*.8,e.y,.15),R=blocked(e.x+px*.8,e.z+pz*.8,e.y,.15);sd=L&&!R?1:R&&!L?-1:0;}e.lnS=sd;}
 e.ln=(e.ln||0)+((e.lnS||0)*(e.fireT<.8?1:.3)-(e.ln||0))*Math.min(1,dt*6);rz-=e.ln*.17;up.rotation.z=rz;
 // the head's hit shape follows the lean so a round at the head he shows still lands
 if(e.hits[1])e.hits[1].position.x=Math.sin(-rz)*.9;}
function limp(H,k){H.aR.sh.rotation.set(.5*(1-k)-.4*k,0,-.3-.5*k);H.aR.el.rotation.x=1.2*(1-k)+.2*k;H.aL.sh.rotation.set(1.2*(1-k)-.3*k,0,.7*(1-k)+.8*k);H.aL.el.rotation.x=.2;}
function deathAnim(e,dt){const H=e.h,g=e.g;if(e.gone)return;
 if(e.hatFx&&!e.hatFx.done){const q=e.hatFx,m=q.m;q.vy-=12*dt;m.position.x+=q.vx*dt;m.position.z+=q.vz*dt;m.position.y+=q.vy*dt;m.rotation.x+=q.sp*dt;m.rotation.z+=q.sp*.6*dt;if(m.position.y<=q.fl&&q.vy<0){m.position.y=q.fl;q.done=true;const fd=dist(e,P);if(fd<30)nz(.05*att(fd,12),2800,.05,'bandpass',0,3);}}
 if(e.kb&&e.dT<1){const q=e.kb,nx=e.x+q.x*dt,nzz=e.z+q.z*dt;if(!blocked(nx,nzz,e.y,.3)&&floorAt(nx,nzz,e.y+.3)>=e.y-.3){e.x=nx;e.z=nzz;}const f=Math.max(0,1-dt*4);q.x*=f;q.z*=f;}
 if(e.gd&&!e.gd.done){const q=e.gd,m=q.m;q.vy-=12*dt;m.position.x+=q.vx*dt;m.position.z+=q.vz*dt;m.position.y+=q.vy*dt;m.rotation.x+=q.sp*dt;if(m.position.y<=q.fl){m.position.y=q.fl;m.rotation.set(0,m.rotation.y,Math.PI/2);q.done=true;}}
 if(e.death==='thrown'){const v=e.dv;if(!v.land){v.y-=14*dt;const nx=e.x+v.x*dt,nzz=e.z+v.z*dt;if(!blocked(nx,nzz,e.y,.3)){e.x=nx;e.z=nzz;}e.y+=v.y*dt;g.rotation.x+=7*dt;const f=floorAt(e.x,e.z,e.y+.3);if(e.y<=f&&v.y<0){e.y=f;v.land=true;e.dT=1;g.rotation.x=Math.PI/2;}limp(H,1);}
  g.position.set(e.x,e.y+.2,e.z);return;}
 if(e.dT>=1){if(e.ride)g.position.set(e.x,e.y+.2,e.z);return;}
 e.dT=Math.min(1,e.dT+dt*e.dRate);const k=e.dT*e.dT,t=e.death;if(e.dT>.8&&!e.thud){e.thud=true;const fd=dist(e,P);if(fd<45)at(e.x,e.z,()=>{nz(.26*att(fd,16),150,.16);nz(.07*att(fd,14),2400,.07,'bandpass',.03,2);});}
 if(t==='knees'){const a=Math.min(1,e.dT*2),b=Math.max(0,e.dT*2-1),bb=b*b;H.hip.position.y=.9-.4*a;H.L.k.rotation.x=H.R.k.rotation.x=-1.5*a;H.L.h.rotation.x=H.R.h.rotation.x=0;H.up.rotation.x=-.3*a;g.rotation.x=-bb*Math.PI/2;g.position.set(e.x,e.y+.2*bb,e.z);}
 else{// the knees go first and the body follows them down: arching back, folding forward, or twisting to the side it was hit from.
  // It bounces once where it lands, and the arms are thrown out on the way.
  if(e.dy0===undefined)e.dy0=g.rotation.y;const a=Math.min(1,e.dT/.34),b=Math.max(0,(e.dT-.28)/.72),bb=b*b,u=a*(1-b),sg=t==='back'?1:t==='front'?-1:0,sd=t==='left'?1:t==='right'?-1:0,bn=e.dT>.86?Math.sin((e.dT-.86)/.14*Math.PI)*.05:0,fl=Math.sin(e.dT*Math.PI);
  if(sg)g.rotation.x=sg*(bb*Math.PI/2+bn*.7);else{g.rotation.z=sd*(bb*Math.PI/2+bn*.7);g.rotation.y=e.dy0+sd*.55*bb;}
  H.hip.position.y=.9-.32*u;H.L.k.rotation.x=-1.25*u-.5*bb;H.R.k.rotation.x=-1.05*u-.12*bb;H.L.h.rotation.x=.65*u+.35*bb;H.R.h.rotation.x=.5*u-.15*bb;
  H.up.rotation.x=sg>0?.55*u:sg<0?-.85*u:.15*u;H.up.rotation.y=sd*.55*u;H.up.rotation.z*=1-a;g.position.set(e.x,e.y+.2*bb+bn,e.z);
  limp(H,Math.min(1,e.dT*1.3));H.aL.sh.rotation.z+=fl*.75;H.aR.sh.rotation.z-=fl*.75;H.aL.sh.rotation.x-=fl*.5*sg;H.aR.sh.rotation.x-=fl*.5*sg;return;}
 H.up.rotation.z*=1-Math.min(1,e.dT*3);limp(H,k);}
function hurt(n,src){if(ROPE&&ROPE.hold)return;if(JOB)jobClose('Interrupted');stats.hurt++;P.shk=Math.max(P.shk,.7);nz(.22,300,.12);tone(170,.07,.16,'sawtooth',100);P.hp-=n;const el=$('dmg');el.className='hud'+(P.scoped?' sc':'');el.style.transition='none';el.style.opacity=Math.min(1,.5+n/36);clearTimeout(hurt.t);hurt.t=setTimeout(()=>{el.style.transition='opacity .7s';el.style.opacity=0;},160);
 if(src){const dx=src.x-P.x,dz=src.z-P.z,c=Math.cos(P.yaw),sn=Math.sin(P.yaw),h=$('hitdir');h.style.transform=`translate(-50%,-50%) rotate(${Math.atan2(dx*c-dz*sn,-(dx*sn+dz*c))}rad)`;h.style.opacity=1;clearTimeout(hurt.t2);hurt.t2=setTimeout(()=>h.style.opacity=0,650);}
 if(P.hp<=0){P.hp=0;finish(false,'You were cut down before the job was done.');}}
function enemyFire(e){e.rk=1;const d=dist(e,P);let p=e.mark?Math.min(.8,.5*DF.acc):Math.min(.92,Math.min(.55,Math.max(.05,.62-d/150))*DF.acc*(e.acc||1));if(tNow<P.grT)p*=.12;if(P.crouch)p*=.65;if(P.moving>6)p*=.75;if(P.slide>0)p*=.6;if(P.car&&Math.abs(P.car.v)>8)p*=.6;if(MS.night&&!lit())p*=.6;
 at(e.x,e.z,()=>rv(.45,()=>{if(!smp(e.gd||e.gk===0?'rifle':'carb',.8*att(d,95)+.035,{lp:Math.max(650,9000/(1+d/32)),rate:.9,when:Math.min(.4,d/343)})){nz(.3*att(d,110)+.03,1100,.22);nz(.08*att(d,110),450,.5,'lowpass',.12);}}));const to=chest(),from=e.gd?new V3(e.x,e.y+1.45,e.z):e.h.guns[0].localToWorld(new V3(0,.02,-.6));muzzle(from,to.clone().sub(from).normalize(),false);{const fd=camera.position.distanceTo(from);if(fd>20){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffe2a0,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));m.position.copy(from);m.scale.setScalar(Math.min(5,fd*.03*camera.fov/70));scene.add(m);fx.push({m,t:0,life:.11,k:'flash'});}}
 const hit=Math.random()<p;if(!hit)to.add(new V3((Math.random()-.5)*3,(Math.random()-.2)*2,(Math.random()-.5)*3));tracer(from,to,0xffe08a);if(hit){P.grT=tNow+DF.grace;hurt((11+Math.random()*7)*DF.dmg*(e.mark?2.1:1),e);}else{nz(.2,5000,.03,'highpass');tone(2200,.05,.14,'sine',700);}}
const lit=()=>lamps.some(l=>l.on&&Math.hypot(l.x-P.x,l.z-P.z)<(l.r||9))||fires.some(f=>Math.hypot(f.x-P.x,f.z-P.z)<7)||!!(CFG.beam&&CFG.beam.hit);
const inBush=()=>P.crouch&&hides.some(h=>Math.abs(P.y-(h.y||0))<1&&Math.hypot(h.x-P.x,h.z-P.z)<h.r);
function findCover(e){const pc=chest();for(const r of[3,6,10])for(let k=0;k<10;k++){const a=k*.628+r,x=e.x+Math.cos(a)*r,z=e.z+Math.sin(a)*r;
 if(blocked(x,z,e.y,.45)||floorAt(x,z,e.y)!==e.y)continue;const c={x,y:e.y,z};if(!los(new V3(x,e.y+1.25,z),pc)&&canWalk(e,c))return c;}return null;}

function updEnemy(e,dt){
 if(e.ride){const v=e.ride;e.x=v.x+e.off.x;e.z=v.z+e.off.z;e.y=(v.ry||0)+e.off.y;}
 if(!e.alive){deathAnim(e,dt);return;}
 if(e.duel){if(e.stalk)updStalk(e,dt);else updDuel(e,dt);return;}
 if(e.hunt){updHunter(e,dt);return;}
 if(e.civ){if(e.tx===undefined){e.tx=e.x;e.tz=e.z;e.wait=1;e.sp=1.1;e.stk=0;}civStep(e,dt);return;}
 if(e.script)return;
 if(e.carried){e.wp+=dt*3;e.cr+=(1-e.cr)*Math.min(1,dt*8);e.px=e.x;e.pz=e.z;pose(e.h,e.wp,.25,e.cr);place(e);return;}
 if(e.hidden&&e.state!=='patrol'){e.hidden=false;e.g.visible=true;}
 if(e.glint){const on=e.mark?e.state==='combat'&&e.see&&e.fireT<1.1:Math.sin(tNow*1.9+e.ph)>.55;e.glint.visible=on;if(on){const cd=camera.position.distanceTo(e.g.position);e.glint.position.set(e.x-Math.sin(e.yaw)*.35,e.y+1.66-.4*e.cr,e.z-Math.cos(e.yaw)*.35);e.glint.scale.setScalar(Math.max(.35,cd*(e.mark?.02:.013))*camera.fov/70);}}
 // crews sit: astride a bike, on a seat in a car, truck or helicopter. The gunner in the back of a pursuit car stays crouched to fire over the cab.
 if(e.ride){e.yaw=e.rideYaw!==undefined?e.rideYaw:-Math.PI/2;const v=e.ride;if(v.k==='car'&&e.sh)pose(e.h,0,0,.9);else{sit(e.h,v.k==='bike');e.sat=1;}e.h.gun.rotation.x=-.3;place(e);return;}
 if(e.sat){e.sat=0;e.h.L.h.rotation.z=e.h.R.h.rotation.z=0;}
 e.chk-=dt;
 if(e.chk<=0){if(!e.static&&blocked(e.x,e.z,e.y,.05))unstick(e);e.chk=.15+Math.random()*.05;const eye=new V3(e.x,e.y+1.7-.4*e.cr,e.z),pc=chest(),d=eye.distanceTo(pc),vis=MS.night?(lit()?1.15:.4):1;
  const R=Math.min(CFG.seeMax||1e9,e.state==='combat'?170*Math.max(vis,.6)*WX.see:Math.min(e.range*DF.see,e.rmax)*WX.see*vis*(P.crouch?.6:1)*(inBush()?.3:1)*(e.state!=='patrol'?1.3:1)*(alarm.on?1.25:1));
  let ok=d<R&&e.cr<.5&&!e.hidden;if(ok&&e.state!=='combat'){const fx_=-Math.sin(e.yaw),fz=-Math.cos(e.yaw);ok=((pc.x-e.x)*fx_+(pc.z-e.z)*fz)/Math.max(.01,Math.hypot(pc.x-e.x,pc.z-e.z))>.42;}
  e.see=ok&&!P.safe&&los(eye,pc);e.seeD=d;e.R=R;
  // A body: a guard notices one in front of him, from closer in the dark unless it lies under a lamp. He walks over and kneels
  // by it, and only then is the alarm raised and the men nearby told. Kill him first and the body is undiscovered again.
  if(e.state!=='combat'&&e.state!=='flee'&&e.state!=='alarm'&&!e.body){const fx_=-Math.sin(e.yaw),fz=-Math.cos(e.yaw);for(const b of enemies){if(b.alive||b.ride||b.gone||b.dT<1||b.rep||(b.found&&b.fby&&b.fby.alive&&b.fby.body===b))continue;
    const bd=dist(b,e),far=24*WX.see*(MS.night&&!lamps.some(l=>l.on&&Math.hypot(l.x-b.x,l.z-b.z)<(l.r||9))?.5:1);if(bd>far||(bd>3&&((b.x-e.x)*fx_+(b.z-e.z)*fz)/bd<.2)||!los(eye,new V3(b.x,b.y+.4,b.z)))continue;
    b.found=true;b.fby=e;e.body=b;e.bodyT=0;hear(e,{x:b.x,y:b.y,z:b.z},.75);say(CFG.noKill?'A guard has seen a man down':'A guard has seen a body');break;}}}
 if(e.state==='patrol'||e.state==='search'){if(e.see){e.sus+=dt*DF.rate*(P.sneak||1)*(.22+1*Math.max(0,1-e.seeD/e.R))*(e.state==='search'?1.4:1);if(e.sus>=1)combat(e);}else e.sus=Math.max(0,e.sus-dt*.16);}
 e.crT=0;if(e.duck>0){e.duck-=dt;e.crT=1;}const mob=!e.static;
 if(e.state==='combat'){
  if(e.see){e.lostT=0;e.last=Ppos();}else e.lostT+=dt;
  const shoot=()=>{turnTo(e,P.x,P.z,dt*8);e.fireT-=dt;if(e.fireT<=0){e.fireT=e.mark?(3.3+Math.random()*1.2)/DF.fire:(1.2+Math.random()*.9)*(e.rof||1)/DF.fire;enemyFire(e);}};
  if(!mob){if(e.see)shoot();else turnTo(e,e.last.x,e.last.z,dt*3);}
  else if(e.help)helpStep(e,dt);
  else{e.modeT-=dt;
   if(e.mode==='peek'){if(e.see){shoot();if(e.modeT<=0){if((e.aggr||DF.aggr)&&e.seeD>(e.close?e.close+8:65)&&Math.random()<(e.aggr||DF.aggr)){e.mode='adv';e.modeT=4+Math.random()*3;}else{const c=findCover(e);if(c){e.cover=c;e.peek={x:e.x,y:e.y,z:e.z};e.mode='hide';e.modeT=2.5+Math.random()*2;}else e.modeT=2;}}}
    else if(e.lostT>2){e.mode=e.flanker?'flank':'push';e.fw=null;}}
   else if(e.mode==='adv'){navTo(e,e.last,4.4,dt);if(e.see&&Math.random()<.3)shoot();if(e.modeT<=0||(e.see&&e.seeD<(e.close||55))){e.mode='peek';e.modeT=2;}}
   else if(e.mode==='hide'){if(navTo(e,e.cover,4.2,dt))e.crT=1;if(e.modeT<=0)e.mode='back';}
   else if(e.mode==='back'){if(navTo(e,e.peek,3.6,dt)||e.see){e.mode='peek';e.modeT=2+Math.random()*2;}}
   else if(e.mode==='push'){if(e.see&&e.seeD<(e.close?e.close+14:70)){e.mode='peek';e.modeT=2+Math.random()*2;}else{if(navTo(e,e.last,e.close?4.6:3.6,dt)&&!e.see)e.yaw+=dt*1.5;if(e.see)shoot();}}
   else{if(!e.fw){const dx=e.last.x-e.x,dz=e.last.z-e.z,l=Math.hypot(dx,dz)||1;e.fw={x:clampB(e.last.x-dz/l*22*e.side),y:0,z:clampB(e.last.z+dx/l*22*e.side)};e.fs=0;e.fT=0;}
    if(e.see&&e.seeD<45){e.mode='peek';e.modeT=2.5;}
    else if(e.fs===0){e.fT+=dt;if(navTo(e,e.fw,4.6,dt)||e.fT>14)e.fs=1;}
    else if(navTo(e,e.last,4.2,dt))e.mode='push';}}
  if(e.lostT>18){e.state='search';e.sp={...e.last};e.spT=8;e.spW=0;e.sus=.9;e.route=null;}}
 else if(e.state==='search'){e.spW+=dt;
  if(e.body&&!e.see){const b=e.body,at=!mob||dist(b,e)<2.3||e.spW>14;if(mob&&!at)navTo(e,b,3.2,dt);else{turnTo(e,b.x,b.z,dt*4);if(mob)e.crT=1;e.bodyT+=dt;
    if(e.bodyT>(mob?2.6:3.4)){const bp={x:b.x,y:b.y,z:b.z};b.rep=true;e.body=null;e.spT=6;e.sus=Math.max(e.sus,.75);say(CFG.noKill?'A guard found a man down':'A guard found a body');raise(bp);for(const o of enemies)if(o!==e&&o.alive&&o.state==='patrol'&&dist(o,e)<30)hear(o,bp,.5);}}}
  else if(mob&&!e.see){if(navTo(e,e.sp,2.8,dt)||e.spW>14){e.yaw+=dt*1.3;e.spT-=dt;}}else{turnTo(e,e.see?P.x:e.sp.x,e.see?P.z:e.sp.z,dt*3);e.spT-=dt;}
  if(e.spT<=0&&!e.body){if(e.sus<.5){e.state='patrol';e.route=null;}else e.spT=3;}}
 else if(e.state==='alarm'){if(!alarm.pos)e.state='patrol';else if(e.hes>0){e.hes-=dt;turnTo(e,alarm.pos.x,alarm.pos.z,dt*4);}else if(navTo(e,alarm.pos,4.4,dt)){e.useT+=dt;if(e.useT>2.5)soundAlarm(e);}}
 else if(e.state==='flee'){if(navTo(e,CFG.flee,4.6,dt))finish(false,'The officer slipped away.');}
 else if(e.path){if(e.wait>0){e.wait-=dt;if(e.wait<=0&&e.hidden){e.hidden=false;e.g.visible=true;}}else if(navTo(e,e.path[e.pi],e.speed,dt)){const hd=e.path[e.pi].hide;e.pi=(e.pi+1)%e.path.length;e.wait=hd||1.5+Math.random()*1.5;if(hd){e.hidden=true;e.g.visible=false;e.spotted=false;}}}
 else if(e.static)e.yaw=e.home+Math.sin(tNow*.35+e.ph)*(e.spot?1.25:.75);
 const d=Math.hypot(e.x-e.px,e.z-e.pz),sp=dt>0?d/dt:0;e.px=e.x;e.pz=e.z;e.sd=(e.sd||0)+d;if(e.sd>1.9*(e.heavy?1.2:1)){e.sd=0;const fd=dist(e,P);if(fd<26)at(e.x,e.z,()=>foot(.12*att(fd,9),surfAt(e)));}if(!(e.wp===e.wp))e.wp=0;e.wp+=d*4.2/(1+sp*.12);e.amp+=((d>1e-4?Math.min(.85,.3+sp*.09):0)-e.amp)*Math.min(1,dt*10);
 e.cr+=(e.crT-e.cr)*Math.min(1,dt*8);e.aim+=((e.state==='combat'?0:e.state==='search'?-.12:-.32)-e.aim)*Math.min(1,dt*6);e.h.gun.rotation.x=e.aim;pose(e.h,e.wp,e.amp,e.cr);place(e);
 if(e.fl>0){e.fl-=dt;e.fireT=Math.max(e.fireT,.5);if(e.fl<=0)e.flD=null;}guardAnim(e,dt);
 const st=Math.floor(e.wp/Math.PI);if(st!==e.st){e.st=st;if(e.amp>.2){const dd=dist(e,P);if(dd<28)nz(.04*att(dd,10),220,.07);}}}


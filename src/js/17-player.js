// ---------- player ----------
function throwS(){if(state!=='play'||P.scd>0||P.drag)return;P.scd=1.2;const dir=new V3();camera.getWorldDirection(dir);const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.07,0),new THREE.MeshStandardMaterial({color:0x77726a,flatShading:true}));
 const p=new V3(P.x,P.y+1.5,P.z).addScaledVector(dir,.9);m.position.copy(p);scene.add(m);stones.push({p,v:dir.multiplyScalar(19).add(new V3(0,4.5,0)),t:6,m,hit:false,rest:false});stats.stones=(stats.stones||0)+1;tick(240,.03,.05);}
function updStones(dt){for(let i=stones.length-1;i>=0;i--){const g=stones[i];g.t-=dt;if(!g.rest){g.v.y-=14*dt;const step=g.v.clone().multiplyScalar(dt),L=step.length();rc.set(g.p,step.clone().divideScalar(L||1));rc.near=0;rc.far=L+.1;const h=rc.intersectObjects(solids,false)[0];let b=false;
   if(h&&h.face){const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);g.v.addScaledVector(n,-2*g.v.dot(n)).multiplyScalar(.3);g.p.copy(h.point).addScaledVector(n,.1);b=true;}else g.p.add(step);
   if(g.p.y<.07){g.p.y=.07;b=b||g.v.y<-1.5;g.v.y=Math.abs(g.v.y)*.25;g.v.x*=.5;g.v.z*=.5;if(g.v.length()<.6)g.rest=true;}
   if(b&&!g.hit){g.hit=true;const a=att(Math.hypot(g.p.x-P.x,g.p.z-P.z),40);nz(.22*a,1800,.05,'bandpass');tone(600,.05*a,.05);noiseAt(g.p,18,.35);enemies.forEach(o=>{if(o.dog&&o.alive&&o.state!=='flee'&&Math.hypot(o.x-g.p.x,o.z-g.p.z)<24){o.fetch=14;o.state='patrol';o.spotted=false;o.tx=g.p.x;o.tz=g.p.z;o.route=null;}});}
   g.m.position.copy(g.p);}
  if(g.t<=0){drop(g.m);stones.splice(i,1);}}}
function nearEnemy(){let b=null,bd=2.3;for(const e of enemies){if(!e.alive||e.ride||e.dog)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd&&Math.abs(e.y-P.y)<1.5){bd=d;b=e;}}
 if(!b)return null;const behind=(P.x-b.x)*-Math.sin(b.yaw)+(P.z-b.z)*-Math.cos(b.yaw)<0;return b.state!=='combat'||behind?b:null;}
function nearBody(){let b=null,bd=2.3;for(const e of enemies){if(e.alive||e.ride||e.dT<1)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd&&Math.abs(e.y-P.y)<1.5){bd=d;b=e;}}return b;}
function useE(){if(P.drag){P.drag=null;tick(200,.04,.06);return;}const e=nearEnemy();
 if(e){nz(.12,500,.1);tone(140,.05,.12,'sawtooth',90);kill(e,false,{dir:new V3(-Math.sin(P.yaw),0,-Math.cos(P.yaw)),part:'body',ko:!!CFG.noKill});$('hs').textContent=CFG.noKill?'Knocked out':'Silent takedown';stats.td=(stats.td||0)+1;return;}
 const b=nearBody();if(b){P.drag=b;P.scoped=false;tick(260,.04,.06);}}
function freeHost(h){h.freed=true;h.h.bound=false;if(h.h.blind)h.h.blind.visible=false;freed++;h.t=0;const dx=EX.x-h.x,dz=EX.z-h.z,l=Math.hypot(dx,dz)||1;h.dir={x:dx/l,z:dz/l};h.g.rotation.y=Math.atan2(-dx,-dz);say(`Hostage freed (${freed}/${hostages.length})`);}
function allDone(){return(!CFG.targets||tgtLeft()===0)&&freed===hostages.length&&(CFG.optCharges||planted===charges.length)&&(!convoy||convoy.halted)&&!CFG.team&&(!CFG.hold||CFG.hold.done);}
const tgtLeft=()=>enemies.filter(e=>e.target&&e.alive).length;
function updPlayer(dt){
 if(P.bolt>0)P.bolt-=dt;if(P.gcd>0)P.gcd-=dt;if(P.scd>0)P.scd-=dt;if(P.safe&&(Math.hypot(P.x-CFG.start.x,P.z-CFG.start.z)>5||(CFG.safeT&&stats.t>CFG.safeT)))P.safe=false;const w=W[P.w];
 if(P.arl>0){P.arl-=dt;if(P.arl<=0&&P.am[P.w]<=0)reload();}
 if(P.reload>0){P.reload-=dt;if(P.reload<=0){const n=Math.min(w.mag-P.am[P.w],P.rs[P.w]);P.am[P.w]+=n;P.rs[P.w]-=n;}}
 if(mDown&&w.auto&&(locked||fallback||MOB||PAD.on))fire();
 const wade=CFG.wade&&P.y<.5&&Math.abs(P.z)<CFG.wade?.6:1,grd=P.vy===0,sprint=(keys.ShiftLeft||TJ.run)&&!P.scoped&&!P.crouch&&!P.drag,sp=(P.drag?2.3:P.scoped?2:P.crouch?2.6:sprint?8.5:5)*wade*(W[P.w].mv||1);
 let mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),mz=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);mx+=TJ.x;mz+=TJ.y;if(DR.on){droneStep(dt,mx,mz);mx=mz=0;P.slReq=false;}if(P.car){driveStep(dt,mx,mz);mx=mz=0;P.slReq=false;P.vx=P.vz=0;}if(P.mt||CFG.lockMove){mx=mz=0;P.slReq=false;}
 const l=Math.hypot(mx,mz),c=Math.cos(P.yaw),sn=Math.sin(P.yaw);let hs=Math.hypot(P.vx,P.vz);if(P.slcd>0)P.slcd-=dt;
 if(P.slReq){P.slReq=false;if(grd&&!P.slide&&!P.drag&&!P.scoped&&wade===1&&hs>5.6&&P.slcd<=0){const v0=Math.min(13.5,Math.max(hs*1.35,11));P.vx*=v0/hs;P.vz*=v0/hs;P.slide=1.15;P.crouch=false;P.shk=Math.max(P.shk,.3);nz(.16,900,.7,'bandpass',0,.8);nz(.1,300,.5);enemies.forEach(e=>hear(e,Ppos(),.35,11));}else if(grd&&!P.slide)P.crouch=!P.crouch;}
 if(P.slide>0){P.slide-=dt;hs=Math.hypot(P.vx,P.vz);const nh=Math.max(0,hs-(grd?7.2:1)*dt);if(l&&hs>.1){P.vx+=(mx*c+mz*sn)/l*6*dt;P.vz+=(-mx*sn+mz*c)/l*6*dt;hs=Math.hypot(P.vx,P.vz);}if(hs>0){P.vx*=nh/hs;P.vz*=nh/hs;}
  if(grd&&Math.random()<dt*24)puff(new V3(P.x-P.vx*.04,P.y+.1,P.z-P.vz*.04),MS.env.dust,.3,.7,new V3(0,.5,0),.3);if(nh<4.2||P.slide<=0||wade<1){P.slide=0;P.slcd=.3;}}
 else if(grd){const k=Math.min(1,l)*sp,a=Math.min(1,dt*(l?11:14));P.vx+=((l?(mx*c+mz*sn)/l*k:0)-P.vx)*a;P.vz+=((l?(-mx*sn+mz*c)/l*k:0)-P.vz)*a;}
 else if(l){const k=Math.min(1,l)*Math.max(sp,Math.min(hs,13.5)),a=Math.min(1,dt*2.4);P.vx+=((mx*c+mz*sn)/l*k-P.vx)*a;P.vz+=((-mx*sn+mz*c)/l*k-P.vz)*a;}
 if(P.mq>tNow&&!P.mt&&P.vy!==0&&mantle())P.mq=0;
 if(P.mt)mantleStep(dt);else if(dt>0){const ox=P.x,oz=P.z;moveEnt(P,P.vx*dt,P.vz*dt,.4);if(Math.abs(P.x-ox)<Math.abs(P.vx*dt)*.5)P.vx=0;if(Math.abs(P.z-oz)<Math.abs(P.vz*dt)*.5)P.vz=0;}
 hs=Math.hypot(P.vx,P.vz);P.moving=hs>.3?hs:0;
 P.slK+=((P.slide>0?1:0)-P.slK)*Math.min(1,dt*13);P.roll+=((P.slide>0?.11:P.mt?.07:0)-(l&&hs>1?mx/Math.max(1,l):0)*.02-P.roll)*Math.min(1,dt*9);P.fovK+=((P.car?Math.abs(P.car.v)*.3:P.slide>0?11:sprint&&hs>6?5:0)-P.fovK)*Math.min(1,dt*7);P.rec=Math.max(0,P.rec-dt*7);P.kp=Math.max(0,(P.kp||0)-dt*5.5);P.shk=Math.max(0,P.shk-dt*2.6);P.land=Math.max(0,P.land-dt*4.5);P.swT=Math.max(0,P.swT-dt);
 P.ph+=P.moving*dt*4.2/(1+P.moving*.12);P.amp+=((P.moving?Math.min(.85,.3+P.moving*.09)*(P.crouch?.6:1):0)-P.amp)*Math.min(1,dt*10);P.crk+=((P.car?.25:P.slide>0?1.35:P.crouch?1:P.mt?.75:0)-P.crk)*Math.min(1,dt*(P.slide>0?16:10));
 const fl=floorAt(P.x,P.z,P.y);if(!P.mt){const gr=P.vy===0;P.vy-=20*dt;P.y+=P.vy*dt;if(gr&&HILL&&fl>.02&&P.y-fl<.5&&hillAt(P.x,P.z)>=fl-.01)P.y=fl;if(P.y<=fl){if(P.vy<-5){P.land=Math.min(1,-P.vy/11);nz(.07,220,.12);}P.y=fl;P.vy=0;P.gy=fl;}}
 if(WZ!==null&&P.z<WZ&&P.y<.6&&P.vy===0)for(let k=0;k<60;k++){const x=P.x+(k%2?1:-1)*Math.ceil(k/2)*.8;if(!blocked(x,WZ+.7,0,.4)){puff(new V3(P.x,.3,P.z),0xcfe0ea,.8,.8,new V3(0,2,0),.5);P.x=x;P.z=WZ+.7;P.y=0;P.vx=P.vz=0;P.slide=0;P.drag=null;nz(.2,500,.4);enemies.forEach(e=>hear(e,Ppos(),.4,16));say('You hauled yourself out of the water',2.5);break;}}
 const stp=Math.floor(P.ph/Math.PI);if(stp!==P.st){P.st=stp;if(P.moving&&P.vy===0){foot(.05*(P.crouch?.35:P.moving>6?1.5:1),surfAt(P));if(P.moving>6){enemies.forEach(e=>hear(e,Ppos(),.3,9));puff(new V3(P.x,P.y+.12,P.z),MS.env.dust,.22,.8,new V3(0,.3,0),.3);}}}
 if(P.scoped&&keys.ShiftLeft&&P.breath>0)P.breath=Math.max(0,P.breath-dt/4);else P.breath=Math.min(1,P.breath+dt/5);
 let hint='',prog=-1;const f=keys.KeyF,near=(o,r)=>Math.hypot(o.x-P.x,o.z-P.z)<r&&Math.abs((o.y||0)-P.y)<2.5;
 for(const h of hostages){if(h.freed)continue;if(near(h,3)){hint='Hold F to cut the hostage free';if(f){h.prog+=dt/1.6;prog=h.prog;if(h.prog>=1)freeHost(h);}else h.prog=0;}else h.prog=0;}
 for(const c of charges){if(c.done)continue;if(near(c,3)){hint=CFG.chargeHint||'Hold F to plant a charge';if(f){c.prog+=dt/2;prog=c.prog;if(c.prog>=1){c.done=true;planted++;c.m.visible=!CFG.docs;tick(900,.05,.1);say(`${CFG.chargeSay||'Charge set'} (${planted}/${charges.length})`);if(CFG.docs){flash.position.set(c.x,1.6,c.z);flash.intensity=2.5;}}}else c.prog=0;}else c.prog=0;}
 for(const c of crates)if(!c.used&&near(c,2.6)){hint='Press F for supplies';if(f&&!P.fPrev){c.used=true;c.lid.visible=false;W.forEach((q,i)=>P.rs[i]+=q.mag*2);P.gren=Math.min(4,P.gren+1);P.med=Math.min(3,P.med+1);tick(600,.05,.1);say('Ammunition, a grenade and a medkit');}}
 if(P.car){if(Math.abs(P.car.v)<3&&!hint){hint='Press F to get out';if(f&&!P.fPrev)rideOut();}}else if(!hint&&!P.drag)for(const r of rides)if(near(r,3.2)){hint=`Press F to drive the ${r.name}`;if(f&&!P.fPrev)rideIn(r);break;}
 if(P.drag){const b=P.drag;b.x=P.x+Math.sin(P.yaw)*1.1;b.z=P.z+Math.cos(P.yaw)*1.1;b.y=P.y;b.g.position.set(b.x,b.y+.2,b.z);}
 if(!hint&&P.vy!==0&&!P.mt&&ledge())hint=MOB?'Tap JUMP again to climb':'Jump again to climb';
 if(!hint){if(P.drag)hint='Press E to drop the body';else if(nearEnemy())hint=CFG.noKill?'Press E to knock him out':'Press E for a silent takedown';else if(nearBody())hint='Press E to drag the body';}
 if(allDone()&&(CFG.noExfil||(Math.hypot(EX.x-P.x,EX.z-P.z)<6&&Math.abs(EX.y-P.y)<3)))finish(true,CFG.win);
 if(DR.on)hint=`Drone battery ${Math.ceil(DR.bat)} s. Press F to bring it back`;
 P.fPrev=f;P.hintF=/\bF\b/.test(hint);P.hintE=/\bE\b/.test(hint);P.hintT=hint;$('hint').firstElementChild.textContent=tk(hint);const hb=$('hint').querySelector('.bar');hb.style.display=prog>=0?'block':'none';if(prog>=0)hb.firstElementChild.style.width=prog*100+'%';}
function zoomOf(){const z=W[P.w].zoom;return z?z[Math.min(P.zi,z.length-1)]:1;}
function updCamera(){if(state==='title'){pm.g.visible=false;const a=tNow*.045+.6;camera.position.set(Math.cos(a)*58,13+Math.sin(tNow*.11)*2,Math.sin(a)*58);camera.lookAt(0,3.5,0);if(camera.fov!==52){camera.fov=52;camera.updateProjectionMatrix();}return;}
 if(BENCH){pm.g.visible=false;const a=BENCH.t/6600*1.9+.6;camera.position.set(Math.cos(a)*56,9,Math.sin(a)*56);camera.lookAt(0,2.5,0);if(camera.fov!==60){camera.fov=60;camera.updateProjectionMatrix();}return;}
 // behind the menu the camera circles the chosen map, as it does on the title
 if(state==='menu'){pm.g.visible=false;const a=tNow*.03+.6;camera.position.set(Math.cos(a)*60,16+Math.sin(tNow*.08)*1.5,Math.sin(a)*60);camera.lookAt(0,3,0);if(camera.fov!==52){camera.fov=52;camera.updateProjectionMatrix();}return;}
 const ch=1.62-.57*P.crk;
 const fp=FP();pm.g.visible=!P.scoped&&!fp;pm.g.position.set(P.x,P.y,P.z);pm.g.rotation.y=P.yaw;pm.g.rotation.x=-P.slK*.55;pose(pm,P.ph,P.amp,Math.min(1,P.crk));{const w=W[P.w],rl=P.reload>0?Math.sin(Math.PI*Math.min(1,1-P.reload/w.rel)):0,bt=W[P.w].bolt&&P.bolt>0&&!rl?Math.sin(Math.PI*Math.min(1,P.bolt/w.rof)):0;pm.gun.rotation.x=P.pitch*.9-rl*.55+P.rec*.16-bt*.12;pm.gun.rotation.y=rl*.35+bt*.18;pm.aL.sh.rotation.x=1.25-rl*.7;pm.aR.el.rotation.x=1.25+bt*.5;}pm.guns.forEach((g,i)=>g.visible=i===P.w);pm.sup.visible=!!KIT.sup;
 if(kc){pm.g.visible=true;if(kc.phase==='fly'){const b=kc.b,d=b.v.clone().normalize(),r=new V3(-d.z,0,d.x).normalize();camera.position.copy(b.p).addScaledVector(d,-2.6).addScaledVector(r,.35);camera.position.y+=.22;camera.lookAt(b.p.clone().addScaledVector(d,12));if(b.ball)b.ball.position.copy(b.p);}
  else{camera.position.copy(kc.cam);camera.lookAt(kc.look);}if(camera.fov!==50){camera.fov=50;camera.updateProjectionMatrix();}return;}
 const fx_=-Math.sin(P.yaw)*Math.cos(P.pitch),fy=Math.sin(P.pitch),fz=-Math.cos(P.yaw)*Math.cos(P.pitch);let sx=0,sy=0,fov=baseFov();camK=Math.min(1.75,.7002/Math.tan(fov*Math.PI/360));
 if(P.scoped){const steady=keys.ShiftLeft&&P.breath>0?.1:1,k=.0024*steady*(P.crouch?.5:1)*(P.moving>1?2.2:1)*(KIT.scope&&P.w===0?.7:1)*(braced(W[P.w])?.35:1);sx=Math.sin(tNow*.9)*k+Math.sin(tNow*2.3)*k*.18;sy=Math.sin(tNow*1.3)*k*.8;
  camera.position.set(P.x+fx_*.3,P.y+ch,P.z+fz*.3);fov=70/zoomOf()*(1-.05*(P.kp||0));}
 else{const bob=P.amp*(P.vy===0?1:0),bxo=Math.cos(P.ph)*.03*bob;camera.position.set(P.x+Math.cos(P.yaw)*bxo,P.y+ch+.03-Math.abs(Math.sin(P.ph))*.05*bob-P.land*.17,P.z-Math.sin(P.yaw)*bxo);fov+=8+P.fovK-3.5*(P.kp||0);}
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
 const sk=P.shk*.014*(P.scoped?Math.min(1,2/zoomOf()):1);camera.rotation.set(P.pitch+sy+(Math.random()-.5)*sk+(P.scoped?0:P.rec*.01),P.yaw+sx+(Math.random()-.5)*sk,P.scoped?0:P.roll+(Math.random()-.5)*sk);}


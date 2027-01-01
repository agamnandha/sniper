// ---------- loop ----------
let last=performance.now();
function loop(now){requestAnimationFrame(loop);if(mnOn!==(state==='menu')){mnOn=state==='menu';document.body.classList.toggle('mn',mnOn);}{const w=MOB&&(state==='play'||editing);if(tcEl.hidden===w)tcEl.hidden=!w;}fpsWatch(now-last);if(BENCH)benchTick(now-last);const rdt=Math.max(.001,Math.min(.05,(now-last)/1000)),dt=rdt*(kc&&state==='play'?.16:SLO>0&&state==='play'?(SLO-=rdt,.2):1);last=now;tNow+=dt;
 if(smoke){smoke.material.opacity=(.22+Math.sin(tNow*2)*.08)*Math.max(0,Math.min(1,(Math.hypot(camera.position.x-EX.x,camera.position.z-EX.z)-3.5)/6));smoke.scale.x=smoke.scale.z=1+Math.sin(tNow*1.3)*.08;}
 if(state==='play'){stats.t+=dt;
  if(convoy&&!convoy.halted){if(convoy.t>0){convoy.t-=dt;if(convoy.t<=0)say('The convoy is entering the canyon from the west',3.5);}
   else{vehicles.forEach(v=>{v.x+=6.5*dt;v.g.position.x=v.x;});if(vehicles[0].x>166)finish(false,'The convoy got through.');}}
  updBoom(dt);updGear(dt);if(CFG.tick)CFG.tick(dt);
  if(sail){const G=CFG.boat;
   if(sail.sunk){G.position.y=Math.max(-4.6,G.position.y-dt*.7);G.rotation.z=Math.min(.2,G.rotation.z+dt*.035);}
   else{if(!sail.go&&charges.length&&planted===charges.length&&Math.hypot(P.x,P.z-CFG.boatZ)>24)sinkBoat();
    else if(!sail.go){const o=sail.t;sail.t-=dt;if(o>60&&sail.t<=60&&tgtLeft()>0)say('One minute until the boat sails',3);
     if(sail.t<=0){sail.go=true;tone(110,.16,1.8,'sawtooth',104);boxes=boxes.filter(b=>!b.boat);enemies.forEach(e=>{if(e.aboard&&e.alive){e.static=true;e.path=null;e.route=null;e.hidden=false;e.g.visible=true;}});
      if(P.z<WZ-.5&&P.y>1)finish(false,'You were still aboard when she cast off.');else if(tgtLeft()>0)say('The boat is casting off',3);}}
    else{sail.v=Math.min(4,sail.v+.4*dt);const dx=sail.v*dt;G.position.x+=dx;enemies.forEach(e=>{if(e.aboard){e.x+=dx;e.px=e.x;if(!e.alive)e.g.position.x+=dx;}});if(G.position.x>90&&tgtLeft()>0)finish(false,'The boat sailed with the target aboard.');}}}
  vehicles.forEach(v=>{if(v.dead){v.sm-=dt;if(v.sm<=0){v.sm=.35;puff(new V3(v.x+v.len/2-.6,1.5,0),0x2a2a2a,.5,1.4);}}});
  if(!kc)updPlayer(dt);enemies.forEach(e=>updEnemy(e,dt));squad(dt);updBullets(dt);updGrenades(dt);updStones(dt);ambTick(rdt);
  if(kc){kc.t+=rdt;if(kc.phase==='fly'){if(!bullets.includes(kc.b)){if(kc.victim.alive)kc=null;else{kc.phase='hold';kc.t=0;kc.dir=kc.b.v.clone().normalize();kcHold();}}else if(kc.t>9)kc=null;}else if(kc.t>1.7)kc=null;}
  alarm.cool-=dt;if(!alarm.on){if(alarm.runner&&!alarm.runner.alive){alarm.runner=null;alarm.cool=10;say('Runner down');}else if(alarm.runner&&alarm.runner.state!=='alarm'){alarm.runner=null;alarm.cool=2;}else if(!alarm.runner&&alarm.cool<=0&&enemies.some(e=>e.alive&&e.state==='combat'))raise();}
  if(alarm.on){alarm.lm.material.color.set(Math.sin(tNow*10)>0?0xff3020:0x5a1a14);if(reinfT>0){reinfT-=dt;if(reinfT<=0){const k=alarm.know||Ppos();for(let i=0;i<DF.reinf;i++){const e=spawn({x:CFG.reinf[0]-DF.reinf+1+i*2,z:CFG.reinf[1]+(i%2)*1.5,y:CFG.reinf[2]||0},i,true);e.state='combat';e.sus=1;e.last={...k};e.lostT=3;e.mode=e.flanker?'flank':'push';}say('Reinforcements have arrived',3);}}}
  for(const h of hostages){if(h.ride&&!h.freed){h.x=h.ride.x+h.off.x;h.z=h.off.z;h.g.position.set(h.x,h.y,h.z);}
   if(h.freed&&h.g.visible){h.t+=dt;h.x+=h.dir.x*dt*2.6;h.z+=h.dir.z*dt*2.6;h.y=Math.max(0,h.y-dt*3);h.g.position.set(h.x,h.y,h.z);pose(h.h,h.t*7,.55,0);if(h.t>2.6)h.g.visible=false;}}
  {const r=alarm.runner;runMark.visible=!!(r&&r.alive);if(runMark.visible){runMark.position.set(r.x,r.y+2.8,r.z);runMark.rotation.y+=dt*3;runMark.scale.setScalar(Math.max(1,camera.position.distanceTo(runMark.position)*.02*camera.fov/70));}}
  if(state==='play')hud(dt);}
 for(const f of anims)f(dt);
 if(flash.intensity>0)flash.intensity=Math.max(0,flash.intensity-dt*60);
 for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;if(f.t<0)continue;if(!f.m.visible)f.m.visible=true;const k=f.t/f.life;
  if(f.k==='puff'){f.m.scale.setScalar(f.s*(1+k*2.2));f.m.material.opacity=f.op*(1-k);if(f.v)f.m.position.addScaledVector(f.v,dt);}else if(f.k==='flash')f.m.material.opacity=1-k;else if(f.k==='blast'){f.m.scale.setScalar((1+k*6)*(f.s||1));f.m.material.opacity=.85*(1-k);}else if(f.k==='ring'){f.m.scale.setScalar(1+k*f.s);f.m.material.opacity=.5*(1-k)*(1-k);}else if(f.k==='shell'){f.v.y-=12*dt;f.m.position.addScaledVector(f.v,dt);f.m.rotation.x+=dt*16;f.m.material.opacity=k>.7?(1-k)/.3:1;}else f.m.material.opacity=.8*(1-k);
  if(k>=1){drop(f.m);fx.splice(i,1);}}
 if(P){updCamera();droneCam();const tx=Math.round(P.x/8)*8,tz=Math.round(P.z/8)*8;sun.target.position.set(tx,0,tz);sun.position.set(tx+sunOff.x,sunOff.y,tz+sunOff.z);}grassT.value=tNow;skyG.position.copy(camera.position);updDust(dt);if(FP())updVM(Math.min(.05,dt||.016));if(state==='play'&&!kc){wxTick(Math.min(.05,dt||0));introTick(Math.min(.05,dt||0));}else if(state==='menu'&&WX.kind==='rain'){rainFall(Math.min(.05,dt||0));rain.visible=true;}drawFrame();emk();musTick(rdt);padTick(rdt);}


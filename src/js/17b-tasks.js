// ---------- objective tasks ----------
// An objective opens a small task on screen in place of a held key. The world keeps running behind it,
// so a guard can still walk in. Being hit closes the task, and the work done so far is kept.
const jobEl=$('job'),jsh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;},jri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const JF=['Ilya','Marta','Dov','Sefa','Noor','Pavel','Rhea','Tomas','Anika','Jonas'],JS=['Voss','Keel','Harlan','Orin','Castell','Dunn','Lindt','Vey','Brandt','Sorel'],
 JR=['Site manager','Shift engineer','Security chief','Pump operator','Loading foreman','Accounts clerk','Chemist','Driver','Night watchman'],
 JC=['Drilling pipe','Valve assemblies','Catalyst drums','Pump spares','Diesel additive','Steel plate','Sealed crates, unmarked'],JP=['Port Sarn','Kessa','Dalmere','Orrin Quay','Tavik','Low Marsh'],JB=['Kessa Mercantile','Dalmere Trust','Sarn Provincial'];
// a photocopied staff portrait: the hair, glasses and beard vary so no two pages look alike
function jobFace(){const h=jri(0,3),gl=Math.random()<.4,bd=Math.random()<.4;
 return`<svg viewBox="0 0 60 72"><rect width="60" height="72" fill="#a9a392"/><path d="M6 72c1-13 10-19 24-19s23 6 24 19z" fill="#3e3f3a"/><rect x="25" y="43" width="10" height="11" fill="#7d7566"/><ellipse cx="30" cy="31" rx="11.5" ry="14.5" fill="#8f8675"/>`+
  ['','<path d="M18 28c0-10 6-13 12-13s12 3 12 13c-3-5-7-7-12-7s-9 2-12 7z" fill="#2c2a26"/>','<path d="M17 45c-2-20 3-31 13-31s15 11 13 31c-2-8-3-16-5-20-4 2-12 2-16 0-2 4-3 12-5 20z" fill="#2c2a26"/>','<path d="M17 26c1-8 6-11 13-11s12 3 13 11zM14 25h33v3H14z" fill="#33382c"/>'][h]+
  (bd?'<path d="M20 36c1 9 5 12 10 12s9-3 10-12c-3 3-6 4-10 4s-7-1-10-4z" fill="#3a352e"/>':'')+'<rect x="23" y="31.5" width="3.4" height="1.3" fill="#2c2a26"/><rect x="33.6" y="31.5" width="3.4" height="1.3" fill="#2c2a26"/>'+
  (gl?'<path d="M20 29.5h8.5v5.5H20zM31.5 29.5H40v5.5h-8.5zM28.5 32h3" fill="none" stroke="#1d1c1a" stroke-width="1.3"/>':'')+'</svg>';}
const jobLines=n=>'<div class="pl">'+Array.from({length:n},(_,i)=>`<i style="width:${i===n-1?jri(30,55):jri(74,96)}%"></i>`).join('')+'</div>',jobHead=t=>`<div class="ph"><b>Halden Refining</b><span>${t}</span></div>`;
// one folder: seven pages, one of them the page asked for and two that differ from it by a single detail
function jobDocs(kind){let task,pages;const f=jsh(JF),s=jsh(JS);
 if(kind===0){const r=jsh(JR),who=[[f[0],s[0]],[f[0],s[1]],[f[1],s[0]],[f[2],s[2]],[f[3],s[3]],[f[4],s[4]],[f[5],s[5]]];task=`Photograph the staff record of ${f[0]} ${s[0]}`;
  pages=who.map(([a,b],i)=>jobHead('Personnel record')+`<div class="pr">${jobFace()}<div class="pi"><b>${a} ${b}</b><span>${r[i%r.length]}</span><span>Badge ${jri(1100,9800)}</span><span>Section ${'ABCDE'[jri(0,4)]}</span></div></div>`+jobLines(4));}
 else if(kind===1){const L=jsh(['K','R','T','M','X']),d=jsh([1,2,3,4,5,6,7,8,9]),c0=`${L[0]}-${d[0]}${d[1]}${d[2]}`,cs=[c0,`${L[0]}-${d[0]}${d[2]}${d[1]}`,`${L[1]}-${d[0]}${d[1]}${d[2]}`,`${L[0]}-${d[1]}${d[0]}${d[2]}`,`${L[2]}-${d[3]}${d[4]}${d[5]}`,`${L[3]}-${d[2]}${d[5]}${d[6]}`,`${L[1]}-${d[6]}${d[3]}${d[0]}`];task=`Photograph the manifest for consignment ${c0}`;
  pages=cs.map((c,i)=>jobHead('Shipping manifest')+`<div class="pc">Consignment<b>${c}</b></div><table class="pt"><tr><td>Cargo</td><td>${JC[(i+jri(0,6))%JC.length]}</td></tr><tr><td>Weight</td><td>${jri(4,38)} t</td></tr><tr><td>Bound for</td><td>${JP[jri(0,JP.length-1)]}</td></tr><tr><td>Berth</td><td>${jri(1,9)}</td></tr></table>`+jobLines(2));}
 else{const n=a=>`${a[0]} ${a[1]}`,who=[[f[0],s[0]],[f[1],s[1]],[f[2],s[2]],[f[3],s[3]]],rows=[[who[0],'PAID'],[who[0],'HELD'],[who[0],'VOID'],[who[1],'PAID'],[who[2],'PAID'],[who[3],'HELD'],[who[1],'VOID']];task=`Photograph the payment order to ${n(who[0])} that is stamped PAID`;
  pages=rows.map(([w,st])=>jobHead('Payment order')+`<table class="pt"><tr><td>Pay to</td><td>${n(w)}</td></tr><tr><td>Sum</td><td>${jri(12,96)},${jri(1,9)}00</td></tr><tr><td>Through</td><td>${JB[jri(0,2)]}</td></tr><tr><td>Ref</td><td>${jri(10000,99999)}</td></tr></table>`+jobLines(2)+`<div class="ps ${st[0].toLowerCase()}">${st}</div>`);}
 // shuffle, keeping the wanted page off the top of the pile
 const ord=jsh(pages.map((_,i)=>i));if(ord[0]===0){const k=jri(2,ord.length-1);ord[0]=ord[k];ord[k]=0;}
 return{task,pages:ord.map(i=>pages[i]),ans:ord.indexOf(0)};}
const jkn=d=>{if(MOB)return{KeyA:'\u2039',KeyD:'\u203a',KeyF:'USE',KeyS:'\u00d7'}[d];const b=BINDS.find(q=>q[2]===d);return keyName(b?keyOf(b[0]):d);};
function jobShell(title,task,body,ks){jobEl.innerHTML=`<div class="jw"><div class="jh"><b>${title}</b><span>${task}</span><em class="jm"></em></div><div class="jb">${body}</div><div class="jk">${ks.map(([c,l])=>`<button data-j="${c}"><kbd>${jkn(c)}</kbd>${l}</button>`).join('')}</div></div>`;}
function jobMsg(t,ok){const m=jobEl.querySelector('.jm');if(m){m.textContent=t;m.className='jm'+(ok?' ok':'');}}
// finishing a charge, a folder or the case
function plant(c){c.done=true;planted++;c.m.visible=!CFG.docs;tick(900,.05,.1);say(`${CFG.chargeSay||'Charge set'} (${planted}/${charges.length})`);if(CFG.docs){flash.position.set(c.x,1.6,c.z);flash.intensity=2.5;}}
const JOBS={
 // flip through the folder and photograph the page the brief asks for
 docs:{open(J){const o=J.o;if(!o.doc)o.doc=jobDocs(Math.max(0,charges.indexOf(o))%3);J.i=o.pg||0;
   jobShell('Document folder',o.doc.task,'<div class="jfold" data-j="KeyF"><div class="jpage"></div><div class="jvf"><i></i><i></i><i></i><i></i></div><div class="jfl"></div></div><div class="jn"></div>',[['KeyA','Back'],['KeyD','Next'],['KeyF','Photograph'],['KeyS','Close']]);this.show(J,0);},
  show(J,d){const D=J.o.doc,pg=jobEl.querySelector('.jpage');pg.className='jpage';pg.innerHTML=D.pages[J.i];if(d){void pg.offsetWidth;pg.className='jpage '+(d>0?'r':'l');}jobEl.querySelector('.jn').textContent=`Page ${J.i+1} of ${D.pages.length}`;},
  move(J,d){const n=J.o.doc.pages.length,i=Math.max(0,Math.min(n-1,J.i+d));if(i===J.i){tick(180,.03,.04);return;}J.i=J.o.pg=i;jobMsg('');this.show(J,d);nz(.05,2400,.09,'bandpass',0,1.2);},
  act(J){const fl=jobEl.querySelector('.jfl');fl.className='jfl';void fl.offsetWidth;fl.className='jfl on';click(0,3200,.1);click(.07,1800,.08);
   if(J.i===J.o.doc.ans){J.end=.55;J.fin=plant;jobMsg('Got it',1);tone(880,.05,.1,'sine',0,.12);}else{J.lock=.9;jobMsg('Wrong page. Keep looking');tone(150,.05,.16,'square',0,.1);}}},
 // stop the moving blade on the frayed part of each strand; the case opens the same way, one latch at a time
 cut:{cfg(J){return J.kind==='case'?{N:2,w:[.17,.13],sp:[1,1.35],t:'Open the case',d:'Stop the pick on each latch',a:'Spring it',miss:'The pick slipped',fin:plant}:{N:3,w:[.2,.16,.125],sp:[.85,1.1,1.4],t:'Cut the bindings',d:'Stop the blade on the frayed part of each strand',a:'Cut',miss:'The blade slipped',fin:freeHost};},
  open(J){const C=J.C=this.cfg(J);J.n=Math.min(C.N-1,J.o.cut||0);J.x=Math.random();J.dir=1;J.z=.15+Math.random()*.7;
   jobShell(C.t,C.d,`<div class="jrope n${C.N}">${Array.from({length:C.N},()=>'<i class="js"></i>').join('')}<i class="jz"></i><i class="jbl"></i></div><div class="jn"></div>`,[['KeyF',C.a],['KeyS','Step back']]);jobEl.querySelector('.jrope').dataset.j='KeyF';this.draw(J);},
  draw(J){const C=J.C,R=jobEl.querySelector('.jrope'),z=R.querySelector('.jz');R.querySelectorAll('.js').forEach((s,i)=>s.className='js'+(i<J.n?' cut':i===J.n?' on':''));const w=C.w[Math.min(J.n,C.N-1)];z.style.left=(J.z-w/2)*100+'%';z.style.width=w*100+'%';z.style.top=(100/(C.N+1)*(Math.min(J.n,C.N-1)+1))+'%';z.style.display=J.n>=C.N?'none':'';jobEl.querySelector('.jn').textContent=J.kind==='case'?`Latch ${Math.min(J.n+1,C.N)} of ${C.N}`:`Strand ${Math.min(J.n+1,C.N)} of ${C.N}`;},
  tick(J,dt){if(J.end)return;J.x+=J.dir*J.C.sp[Math.min(J.n,J.C.N-1)]*dt;if(J.x>1){J.x=1;J.dir=-1;}else if(J.x<0){J.x=0;J.dir=1;}jobEl.querySelector('.jbl').style.left=J.x*100+'%';},
  move(){},
  act(J){const C=J.C,w=C.w[J.n];if(Math.abs(J.x-J.z)<=w/2){J.n++;J.o.cut=J.n;nz(.1,2600,.07,'bandpass',0,2);tick(J.kind==='case'?1300:420,.05,.05);jobMsg('');if(J.n>=C.N){J.end=.4;J.fin=C.fin;jobMsg(J.kind==='case'?'Open':'Free',1);}else{let z;do z=.15+Math.random()*.7;while(Math.abs(z-J.z)<.2);J.z=z;}this.draw(J);}
   else{J.lock=.45;jobMsg(C.miss);tone(150,.05,.14,'square');}}},
 // throw the four switches in the order printed on the charge
 arm:{open(J){J.seq=jsh([0,1,2,3]);J.n=0;J.c=0;
   jobShell('Arm the charge','Throw the switches in the order shown',`<div class="jord">${J.seq.map(s=>`<b>${s+1}</b>`).join('')}</div><div class="jsw">${[0,1,2,3].map(i=>`<i data-j="sw${i}"><u></u><em>${i+1}</em></i>`).join('')}</div>`,[['KeyA','Left'],['KeyD','Right'],['KeyF','Throw'],['KeyS','Step back']]);this.draw(J);},
  draw(J){jobEl.querySelectorAll('.jord b').forEach((b,i)=>b.className=i<J.n?'done':i===J.n?'next':'');jobEl.querySelectorAll('.jsw i').forEach((s,i)=>s.className=(J.seq.indexOf(i)<J.n?'up':'')+(i===J.c?' sel':''));},
  move(J,d){J.c=(J.c+d+4)%4;tick(700,.02,.02);this.draw(J);},
  act(J){if(J.seq.indexOf(J.c)<J.n)return;if(J.c===J.seq[J.n]){J.n++;click(0,2200,.1);tick(500+J.n*110,.04,.05);jobMsg('');if(J.n>=4){J.end=.5;J.fin=plant;jobMsg('Armed',1);tone(990,.05,.09,'sine',0,.1);tone(990,.05,.09,'sine',0,.26);}}else{J.n=0;J.lock=.6;jobMsg('Wrong switch. Start again');tone(150,.05,.18,'square');}this.draw(J);}}};
JOBS.case=JOBS.cut;
function jobOpen(kind,o){if(JOB||state!=='play'||P.car||P.drag||DR.on)return;P.scoped=false;tcReset();for(const k of['KeyW','KeyA','KeyS','KeyD','KeyF','Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','ShiftLeft'])keys[k]=false;
 JOB={kind,o,t:0,lock:0,end:0,fin:null,sx:0};jobEl.className=kind+(MOB?' mob':'');jobEl.hidden=false;JOBS[kind].open(JOB);tick(520,.04,.05);}
function jobClose(why){if(!JOB)return;JOB=null;jobEl.hidden=true;jobEl.innerHTML='';if(why)say(why,2);}
function jobKey(c){const J=JOB;if(!J||J.end||state!=='play')return;if(c==='KeyS'||c==='ArrowDown'||c==='KeyQ'||c==='Backspace'){jobClose();return;}if(J.lock>0)return;
 if(c.startsWith('sw')&&J.kind==='arm'){J.c=+c[2];JOBS.arm.draw(J);c='KeyF';}
 const d=c==='KeyA'||c==='ArrowLeft'?-1:c==='KeyD'||c==='ArrowRight'?1:0;if(d)JOBS[J.kind].move(J,d);else if(c==='KeyF'||c==='Space'||c==='Enter')JOBS[J.kind].act(J);}
function jobTick(dt){const J=JOB;if(!J)return;J.t+=dt;if(J.lock>0)J.lock-=dt;if(Math.hypot(J.o.x-P.x,J.o.z-P.z)>4.5){jobClose();return;}
 const sx=Math.abs(TJ.x)>.6?Math.sign(TJ.x):0;if(sx&&sx!==J.sx)jobKey(sx<0?'KeyA':'KeyD');J.sx=sx;
 const G=JOBS[J.kind];if(G.tick)G.tick(J,dt);if(J.end>0){J.end-=dt;if(J.end<=0){const o=J.o,f=J.fin;jobClose();f(o);}}}
jobEl.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-j]');if(b){e.preventDefault();e.stopPropagation();jobKey(b.dataset.j);}});

// ---------- rope insertion and extraction ----------
// On the hostage contracts the helicopter never lands. It holds a hover over the start and the player slides
// down a rope; when the work is done it comes back to the flare, lowers the rope again and winches the player out.
const ROPED=[0,2,3,5,13],RH=17;
function ropeInit(i){ROPE=null;if(QUICK||!ROPED.includes(i)||CFG.noExfil||CFG.noFlare||state==='title')return;
 const H=mkHeli(),rope=new THREE.Mesh(new THREE.CylinderGeometry(.017,.017,1,6).translate(0,-.5,0),M(0x5c5038));rope.userData.dyn=1;rope.visible=false;world.add(rope);
 const rig=VM.ropeRig();rig.visible=false;rig.userData.dyn=1;world.add(rig);
 ROPE={H,rope,rig,mode:'in',t:0,u:0,hold:true,fast:0,x:P.x,z:P.z,gy:P.y,yaw:(CFG.yaw||0)+.5,snd:0,len:0,called:0,F0:new V3(),HV:new V3()};
 if(!CFG.exLabel)CFG.exLabel='Clip on to the rope at the red flare';P.y=ROPE.gy+RH;P.pitch=-.45;}
const ropeFwd=k=>({x:P.x-Math.sin(P.yaw)*k,z:P.z-Math.cos(P.yaw)*k});
function ropeHint(){const R=ROPE;if(!R||R.hold||!R.called||Math.hypot(EX.x-P.x,EX.z-P.z)>9)return'';return R.mode==='wait'?'Walk up to the rope to clip on':'The helicopter is on its way';}
function ropeTick(dt){const R=ROPE;if(!R)return;const H=R.H,g=H.g,rope=R.rope;
 if(R.mode==='idle'){if(!R.called&&allDone()){R.called=1;R.mode='come';R.t=0;const sx=EX.x>0?-1:1;R.HV.set(EX.x,EX.y+RH+2.9,EX.z);R.F0.set(EX.x+sx*150,EX.y+70,EX.z+60);R.yaw=Math.atan2(-(R.HV.x-R.F0.x),-(R.HV.z-R.F0.z));say('Helicopter inbound. Get to the flare',3.5);tone(660,.07,.2,'sine');}else return;}
 H.rot.rotation.y+=dt*26;H.tr.rotation.x+=dt*40;R.snd-=dt;if(R.snd<=0){R.snd=.11;nz(.17*att(Math.hypot(g.position.x-P.x,g.position.y-P.y-1.6,g.position.z-P.z),40)+.006,120,.09);}
 R.t+=dt;const bob=Math.sin(tNow*1.7)*.1,hands=()=>{R.rig.visible=true;R.rig.position.set(P.x,P.y+1.62-.57*P.crk,P.z);R.rig.rotation.y=P.yaw;R.rig.children[0].position.y=Math.sin(tNow*5)*.004;},
  still=h=>{const q=Math.max(0,1-dt*9);P.vx=P.vz=P.vy=0;P.moving=0;P.amp*=q;P.crk*=q;P.slK*=q;P.roll*=q;P.fovK*=q;P.slide=0;P.scoped=false;P.crouch=false;P.shk=Math.max(0,P.shk-dt*2.6);P.land=Math.max(0,P.land-dt*4.5);P.fPrev=true;if(P.hintT!==h){P.hintT=h;P.hintF=/\bF\b/.test(h);P.hintE=false;$('hint').firstElementChild.textContent=tk(h);$('hint').querySelector('.bar').style.display='none';}};
 if(R.mode==='in'){g.position.set(R.x,R.gy+RH+2.9+bob,R.z);g.rotation.set(0,R.yaw,0);if(R.t>.9)R.u=Math.min(1,R.u+dt/(R.fast?1.35:3.2));const k=R.u*R.u*(3-2*R.u);
  P.x=R.x;P.z=R.z;P.y=R.gy+RH*(1-k);still(R.fast||R.u>.8?'':'Press F to drop faster');hands();const f=ropeFwd(.36);rope.visible=true;rope.position.set(f.x,g.position.y+.6,f.z);rope.scale.y=g.position.y+.6-R.gy;
  if(R.u>0&&R.u<1&&Math.random()<dt*14)nz(.035,1700,.08,'bandpass',0,1.5);
  if(R.u>=1){P.y=R.gy;P.land=.8;P.shk=Math.max(P.shk,.2);nz(.12,170,.16);foot(.09,surfAt(P));R.mode='away';R.t=0;R.hold=false;R.rig.visible=false;R.len=rope.scale.y;R.rx=rope.position.x;R.rz=rope.position.z;}}
 else if(R.mode==='away'){const k=R.t;g.position.y+=dt*(1+k*1.3);const v=Math.max(0,k-1.2)*4.5;g.position.x-=Math.sin(R.yaw)*v*dt;g.position.z-=Math.cos(R.yaw)*v*dt;g.rotation.x=-Math.min(.16,Math.max(0,k-1.2)*.1);
  R.len=Math.max(0,R.len-dt*8);R.rx+=(g.position.x-R.rx)*Math.min(1,dt*2);R.rz+=(g.position.z-R.rz)*Math.min(1,dt*2);rope.position.set(R.rx,g.position.y+.6,R.rz);rope.scale.y=Math.max(.01,R.len);rope.visible=R.len>0;
  if(k>9){g.position.y=-200;rope.visible=false;R.mode='idle';}}
 else if(R.mode==='come'){const u=Math.min(1,R.t/7),k=1-(1-u)*(1-u);g.position.lerpVectors(R.F0,R.HV,k);g.position.y+=bob*k;g.rotation.set(-.2*(1-k),R.yaw,0);if(u>=1){R.mode='drop';R.t=0;R.len=0;}}
 else{g.position.set(R.HV.x,R.HV.y+bob,R.HV.z);const top=g.position.y+.6,full=top-EX.y;
  if(R.mode==='drop'){R.len=Math.min(full,R.len+dt*11);rope.visible=true;rope.position.set(EX.x,top,EX.z);rope.scale.y=Math.max(.01,R.len);if(R.len>=full){R.mode='wait';say('The rope is down. Clip on at the flare',3);tick(700,.05,.08);}}
  else if(R.mode==='wait'){rope.position.set(EX.x,top,EX.z);rope.scale.y=full;
   if(state==='play'&&!P.car&&!DR.on&&P.vy===0&&Math.hypot(EX.x-P.x,EX.z-P.z)<2.4&&Math.abs(EX.y-P.y)<3){R.mode='up';R.t=0;R.u=0;R.hold=true;R.gy=P.y;R.sx=P.x;R.sz=P.z;P.safe=true;P.drag=null;jobClose();mDown=false;click(0,2400,.1);tick(520,.05,.06);}}
  else if(R.mode==='out')return;else if(R.mode==='up'){const a=Math.min(1,R.t/.6),e=a*a*(3-2*a),tx=EX.x+Math.sin(P.yaw)*.36,tz=EX.z+Math.cos(P.yaw)*.36;P.x=R.sx+(tx-R.sx)*e;P.z=R.sz+(tz-R.sz)*e;if(R.t>.7)R.u=Math.min(1,R.u+dt/3.6);P.y=R.gy+RH*R.u*R.u;still('');hands();
   rope.position.set(EX.x,top,EX.z);rope.scale.y=full;if(R.u>0&&Math.random()<dt*10)nz(.03,900,.1,'bandpass',0,1.2);
   if(R.u>=1){R.mode='out';finish(true,CFG.win);}}}}

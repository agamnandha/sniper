// ---------- settings, title and touch controls ----------
const touchDev=matchMedia('(pointer:coarse)').matches||(navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<820);
const SET=Object.assign({lock:0,gearAll:0,kit:{},keys:{},cb:0,mus:1,fps:0,mk:0,dev:-1,sens:1,tsens:1,inv:0,size:1,hand:0,assist:1,gfx:-1,fov:-1,lay:{}},(()=>{try{return JSON.parse(localStorage.getItem('dustline-set1'))||{};}catch(e){return{};}})());
const saveSet=()=>{try{localStorage.setItem('dustline-set1',JSON.stringify(SET));}catch(e){}};
const TB={joy:[.13,.74,22],fire:[.89,.78,20],scope:[.765,.69,14],crouch:[.775,.9,12],jump:[.945,.49,12],reload:[.855,.49,12],swap:[.765,.47,12],zoom:[.675,.55,12],use:[.64,.72,13],knife:[.64,.9,12],nade:[.05,.44,11],med:[.125,.44,11],stone:[.2,.44,11],steady:[.29,.84,13],ctx:[.3,.6,10.5],pause:[.04,.095,10.5]};
const tcEl=$('tc'),TJ={x:0,y:0,id:null,ox:0,oy:0,run:false},LK={id:null,x:0,y:0},HOLD={};let ctxKey='',editing=false,ctlBack='menu',drag=null;
const BINDS=[['fwd','Move forward','KeyW'],['back','Move back','KeyS'],['left','Move left','KeyA'],['right','Move right','KeyD'],['sprint','Sprint / hold breath','ShiftLeft'],['jump','Jump, twice at a ledge to climb','Space'],['crouch','Crouch / slide','KeyC'],['scope','Scope on / off','KeyQ'],['reload','Reload','KeyR'],['use','Interact','KeyF'],['act','Takedown / drag body','KeyE'],['nade','Grenade','KeyG'],['med','Medkit','KeyH'],['stone','Throw a stone','KeyT'],['map','Map range','KeyM'],['nv','Night vision','KeyX'],['therm','Thermal scope','KeyZ'],['drone','Recon drone','Digit4'],['trip','Tripwire charge','Digit5'],['inv','Inventory (hold)','Tab'],['det','Detonate (The Bridge)','KeyB'],['skip','Skip the wait (The Bridge)','KeyN']],DEFK=new Set(BINDS.map(b=>b[2]));
let REV={},bindWait=null;const keyName=c=>c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c.startsWith('Shift')?'Shift':c.startsWith('Control')?'Ctrl':c.startsWith('Alt')?'Alt':c.startsWith('Arrow')?c.slice(5):c.startsWith('Numpad')?'Num '+c.slice(6):c,
 keyOf=a=>(SET.keys||{})[a]||BINDS.find(b=>b[0]===a)[2],mkRev=()=>{REV={};BINDS.forEach(([a,,d])=>{REV[keyOf(a)]=d;});},kmap=c=>{const r=REV[c];return r!==undefined?r:DEFK.has(c)?'':c;};
function rbk(s){const m={};BINDS.forEach(([a,,d])=>{const c=keyOf(a);if(c!==d)m[keyName(d)]=keyName(c);});const ks=Object.keys(m);if(!ks.length)return s;const L=ks.join('|');return s.replace(new RegExp('((?:Press|press|Hold|hold) )('+L+')\\b|\\(('+L+')\\)|\\b('+L+')(?= to )','g'),(t,p,a,b,c)=>a?p+m[a]:b?'('+m[b]+')':m[c]);}
function keysUI(){const fx_=[['Look','Mouse'],['Fire','Left mouse'],['Zoom','Scroll'],['Weapons','1 2 3'],['Slide','Crouch key while sprinting'],['Pause','Esc']];$('keys').innerHTML=BINDS.map(([a,n])=>`<span>${n} <button class="kb${bindWait===a?' w':''}" data-a="${a}">${bindWait===a?'Press a key':keyName(keyOf(a))}</button></span>`).join('')+fx_.map(([n,k])=>`<span>${n} <em>${k}</em></span>`).join('');
 $('zh').textContent=tk(' · scroll to zoom · Shift to steady · Q to lower');mapLabel();}
function bindKey(a,c){if(/^(Digit[123]|Escape|F\d+|Meta.*)$/.test(c))return;SET.keys=SET.keys||{};const old=keyOf(a),o=BINDS.find(b=>b[0]!==a&&keyOf(b[0])===c);if(o)SET.keys[o[0]]=old;SET.keys[a]=c;BINDS.forEach(([q,,d])=>{if(SET.keys[q]===d)delete SET.keys[q];});mkRev();saveSet();}
function layTC(){const u=Math.min(innerWidth,innerHeight,540)/100*SET.size;for(const k in TB){const el=$('b-'+k),d=TB[k],p=SET.lay[k]||d,s=d[2]*u;el.style.left=(SET.hand?1-p[0]:p[0])*100+'%';el.style.top=p[1]*100+'%';el.style.width=(k==='ctx'?s*2.9:s)+'px';el.style.height=s+'px';el.style.fontSize=Math.max(9,s*.2)+'px';}
 const mp=$('b-map').style;mp.right=SET.hand?'auto':'10px';mp.left=SET.hand?'10px':'auto';}
// Frame-rate watch. On Auto, three seconds in a row under 28 frames a second drops the detail one step, at most twice.
let fpsN=0,fpsT=0,fpsLow=0,gAuto=0;
function fpsWatch(raw){if(state!=='play'||raw>400)return;fpsN++;fpsT+=raw;if(fpsT<1000)return;const f=fpsN*1000/fpsT;fpsN=fpsT=0;if(SET.fps)$('fps').textContent=Math.round(f)+' fps';
 if(SET.gfx<0&&GF>0){fpsLow=f<28?fpsLow+1:0;if(fpsLow>=3){fpsLow=0;gAuto++;applyGfx();say('Detail lowered to keep the game smooth. Change it under Graphics in Settings',4);}}}
function applyGfx(){const g=SET.gfx<0?Math.max(0,(MOB?1:2)-gAuto):SET.gfx;GF=g;renderer.setPixelRatio(g===2?Math.min(devicePixelRatio,2):g===1?Math.min(devicePixelRatio,1.5):1);renderer.setSize(innerWidth,innerHeight);sun.castShadow=g>0;const ms=g===2?2048:1024;
 if(sun.shadow.mapSize.x!==ms){sun.shadow.mapSize.set(ms,ms);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}cv.style.filter=baseFilter();if(POST)POST.size();VIS.sync();}
// Benchmark. For twenty seconds the camera circles the loaded map while each graphics level is drawn in turn. Each level's
// average frame rate and its dips (the slowest twentieth of frames) are reported, and the highest level that holds 50 on
// average and 30 in the dips is chosen. A level that costs nothing next to Low also passes, so a capped display is not marked down.
const BL=[2,1,0],BN=['High','Medium','Low'];
function benchStart(){if(BENCH)return;BENCH={i:0,t:0,ft:[],res:[],keep:SET.gfx,ga:gAuto};$('ctl').hidden=true;$('bench').hidden=false;document.body.classList.add('bn');SET.gfx=BL[0];applyGfx();$('bnl').textContent='Benchmark: High';}
function benchTick(raw){const B=BENCH;B.t+=raw;$('bnb').style.width=Math.min(100,(B.i*6600+B.t)/198)+'%';if(B.t>1200&&raw<3000)B.ft.push(raw);if(B.t<6600)return;
 const f=B.ft.sort((a,b)=>b-a),n=f.length,k=Math.max(1,Math.ceil(n*.05)),sum=a=>a.reduce((x,y)=>x+y,0);B.res.push(n?[n*1000/sum(f),1000*k/sum(f.slice(0,k))]:[0,0]);B.i++;B.t=0;B.ft=[];
 if(B.i<3){SET.gfx=BL[B.i];applyGfx();$('bnl').textContent='Benchmark: '+BN[B.i];return;}
 const lo=B.res[2];let pick=B.res.findIndex(r=>(r[0]>=50&&r[1]>=30)||(r[0]>=lo[0]*.93&&r[1]>=lo[1]*.8));if(pick<0)pick=2;
 SET.bench=B.res.map((r,i)=>BN[i]+' '+Math.round(r[0])+' fps (dips to '+Math.round(r[1])+')').join(', ')+'. Graphics set to '+BN[pick]+'.';SET.gfx=BL[pick];gAuto=0;benchEnd();}
function benchEnd(cancel){const B=BENCH;if(!B)return;BENCH=null;if(cancel){SET.gfx=B.keep;gAuto=B.ga;}applyGfx();saveSet();$('bench').hidden=true;document.body.classList.remove('bn');$('ctl').hidden=false;syncCtl();if(!cancel)$('benchr').scrollIntoView({block:'center'});}
$('sbench').onclick=benchStart;$('bench').onclick=()=>benchEnd(true);
function setDev(m,user){MOB=!!m;SET.dev=MOB?1:0;document.body.classList.toggle('mob',MOB);applyGfx();layTC();$('ptxt').textContent=MOB?'Tap resume to continue.':'Click resume to recapture the mouse.';saveSet();
 if(MOB&&touchDev&&user){try{const el=document.documentElement,p=el.requestFullscreen&&el.requestFullscreen({navigationUI:'hide'});if(p&&p.then)p.then(()=>{try{const q=screen.orientation.lock('landscape');if(q&&q.catch)q.catch(()=>{});}catch(e){}}).catch(()=>{});}catch(e){}}}
function showTitle(){state='title';document.body.classList.add('title');$('menu').hidden=$('pause').hidden=$('end').hidden=$('ctl').hidden=true;$('title').hidden=false;const sug=SET.dev<0?(touchDev?1:0):SET.dev;document.querySelectorAll('.dv').forEach(b=>{const on=+b.dataset.m===sug;b.classList.toggle('sug',on);b.firstElementChild.textContent=on?(SET.dev<0?'Detected':'Last used'):'';});if(MI!==8)load(8);}
document.querySelectorAll('.dv').forEach(b=>b.onclick=()=>{audio();setDev(+b.dataset.m,true);document.body.classList.remove('title');$('title').hidden=true;dailyOn=false;MP='home';const go=()=>{load(best.some(v=>v)?0:TRAIN);toMenu();};if(QUICK)go();else loadScr('Dustline','Getting ready',go);});
function syncCtl(){const seg=(id,v)=>$(id).querySelectorAll('button').forEach(b=>b.classList.toggle('sel',+b.dataset.v===v));seg('sdev',MOB?1:0);seg('sinv',SET.inv);seg('sgfx',SET.gfx<0?-1:SET.gfx);seg('sfps',SET.fps?1:0);seg('smk',SET.mk||0);seg('smb',SET.mb===0?0:1);seg('shand',SET.hand);seg('sass',SET.assist);seg('smus',SET.mus?1:0);seg('sopen',SET.lock?1:0);seg('sgear',SET.gearAll?1:0);seg('scb',SET.cb?1:0);$('benchr').textContent=SET.bench||'';$('benchr').hidden=!SET.bench;
 const sv=MOB?SET.tsens:SET.sens;$('ssens').value=sv;$('osens').textContent=sv.toFixed(2);$('ssize').value=SET.size;$('osize').textContent=Math.round(SET.size*100)+'%';$('sfov').value=baseFov();$('ofov').textContent=baseFov()+'°';$('mset').hidden=!MOB;$('keys').hidden=$('kxtra').hidden=MOB;if(!MOB)keysUI();}
function openCtl(from){if(from)ctlBack=from;$('menu').hidden=$('pause').hidden=true;$('ctl').hidden=false;syncCtl();}
const segOn=(id,fn)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;fn(+b.dataset.v);saveSet();syncCtl();};

segOn('sdev',v=>setDev(v,true));segOn('sinv',v=>SET.inv=v);segOn('sfps',v=>{SET.fps=v;$('fps').textContent='';});segOn('smk',v=>SET.mk=v);segOn('smb',v=>SET.mb=v);segOn('sgfx',v=>{SET.gfx=v;gAuto=0;applyGfx();});segOn('shand',v=>{SET.hand=v;layTC();});segOn('sass',v=>SET.assist=v);segOn('smus',v=>SET.mus=v);segOn('sopen',v=>SET.lock=v);segOn('sgear',v=>SET.gearAll=v);segOn('scb',v=>{SET.cb=v;applyCB();});$('keys').onclick=e=>{const b=e.target.closest('.kb');if(!b)return;bindWait=b.dataset.a;keysUI();};$('kreset').onclick=()=>{SET.keys={};bindWait=null;mkRev();saveSet();keysUI();};
$('ssens').oninput=e=>{const v=+e.target.value;if(MOB)SET.tsens=v;else SET.sens=v;$('osens').textContent=v.toFixed(2);saveSet();};
$('sfov').oninput=e=>{SET.fov=+e.target.value;$('ofov').textContent=SET.fov+'°';saveSet();};
$('ssize').oninput=e=>{SET.size=+e.target.value;$('osize').textContent=Math.round(SET.size*100)+'%';layTC();saveSet();};
$('sreset').onclick=$('ereset').onclick=()=>{SET.lay={};layTC();saveSet();};
function editLayout(on){editing=on;tcEl.classList.toggle('edit',on);$('ebar').hidden=!on;$('ctl').hidden=on;if(on){const L={scope:'Scope',swap:'Weapon',zoom:'Zoom',knife:'Action',ctx:'Detonate',use:'Use',steady:'Steady',nade:'Nade',med:'Med',crouch:'Crouch'};for(const k in L)$('b-'+k).lastElementChild.textContent=L[k];}else{saveSet();syncCtl();}}
$('sedit').onclick=()=>editLayout(true);$('edone').onclick=()=>editLayout(false);
$('sdone').onclick=()=>{$('ctl').hidden=true;if(ctlBack==='pause'&&state==='pause')$('pause').hidden=false;else $('menu').hidden=false;menu();};
$('keysb').onclick=()=>openCtl('menu');$('recb').onclick=()=>{recUI();$('menu').hidden=true;$('rec').hidden=false;};$('rdone').onclick=()=>{$('rec').hidden=true;$('menu').hidden=false;menu();};$('pcopy').onclick=()=>{const t=$('pcode');t.value=progCode();t.select();let ok=false;try{ok=document.execCommand('copy');}catch(e){}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).then(()=>$('pmsg').textContent='Copied.',()=>{$('pmsg').textContent=ok?'Copied.':'Select the code and copy it by hand.';});else $('pmsg').textContent=ok?'Copied.':'Select the code and copy it by hand.';};$('pload').onclick=()=>{const m=progLoad($('pcode').value);recUI();$('pmsg').textContent=m;};$('pctl').onclick=()=>openCtl('pause');$('todev').onclick=showTitle;
const PAD={on:false,b:[]};
function padTick(dt){let g=null;try{for(const q of navigator.getGamepads?navigator.getGamepads():[])if(q&&q.connected&&q.axes.length>=4){g=q;break;}}catch(e){}
 if(!g){if(PAD.on){PAD.on=false;if(TJ.id===null){TJ.x=TJ.y=0;TJ.run=false;}}return;}
 const dz=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84,lx=dz(g.axes[0]),ly=dz(g.axes[1]),rx=dz(g.axes[2]),ry=dz(g.axes[3]),B=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.4));
 if(!PAD.on){if(lx||ly||rx||ry||g.buttons.some(b=>b.pressed))PAD.on=true;else return;}
 if(state==='pause'){if(B(9)&&!PAD.b[9])play();PAD.b[9]=B(9);return;}
 if(TJ.id===null){TJ.x=lx;TJ.y=ly;if(B(10)&&!PAD.b[10])TJ.run=!TJ.run;if(Math.hypot(lx,ly)<.3)TJ.run=false;}PAD.b[10]=B(10);
 if(rx||ry)lookBy(rx*Math.abs(rx)*dt*560,ry*Math.abs(ry)*dt*400);
 const mp={0:'jump',1:'crouch',2:'reload',3:'swap',4:'nade',5:'knife',6:'scope',7:'fire',8:ctxKey?'ctx':'map',9:'pause',11:'steady',12:'med',13:'zoom',14:'stone',15:'use'};
 for(const i in mp){const on=B(+i),was=!!PAD.b[i];if(on&&!was)press(mp[i]);else if(!on&&was)release(mp[i]);PAD.b[i]=on;}}
function aimNear(deg){const d=new V3();camera.getWorldDirection(d);let best=null,bc=Math.cos(deg*Math.PI/180*(camera.fov/70));for(const e of enemies){if(!e.alive||e.hidden)continue;const v=new V3(e.x-camera.position.x,e.y+1.15-camera.position.y,e.z-camera.position.z),L=v.length();if(L>(P.scoped?400:90)||L<2)continue;v.divideScalar(L);const c=v.dot(d);if(c>bc){bc=c;best={e,v,L};}}return best;}
function lookBy(dx,dy){if(state!=='play'||kc)return;const s=.0046*SET.tsens*(camera.fov/70)*(SET.assist&&aimNear(P.scoped?1.1:3.2)?.55:1);P.yaw-=dx*s;P.pitch=Math.max(-1.35,Math.min(1.2,P.pitch-dy*s*(SET.inv?-1:1)));}
function useMed(){if(P.med>0&&P.hp<P.max){P.med--;P.hp=Math.min(P.max,P.hp+50);tick(700,.05,.12);say('Medkit used');}}
function press(k){if(k==='pause'){if(state==='play')pauseGame();return;}if(state!=='play')return;if(kc){kc=null;return;}if(JOB){jobKey(k==='use'||k==='fire'?'KeyF':k==='crouch'||k==='jump'?'KeyS':'');return;}if(ROPE&&ROPE.hold){ROPE.fast=1;return;}if(DR.on&&k!=='map'){if(k==='use'||k==='fire')droneBack('Drone recalled');return;}
 if(k==='fire'){mDown=true;fire();}else if(k==='scope'){if(P.drag);else if(W[P.w].zoom)P.scoped=!P.scoped;else say('The pistol has no scope',1.5);}
 else if(k==='jump')jump();else if(k==='crouch')P.slReq=true;else if(k==='reload')reload();else if(k==='swap')swap((P.w+1)%W.length);
 else if(k==='use')keys.KeyF=true;else if(k==='knife')useE();else if(k==='nade')throwG();else if(k==='stone')throwS();else if(k==='med')useMed();
 else if(k==='zoom'){const z=W[P.w].zoom;if(z)P.zi=(P.zi+1)%z.length;}else if(k==='steady')keys.ShiftLeft=true;else if(k==='ctx'){if(CFG.onKey&&ctxKey)CFG.onKey(ctxKey);}else if(k==='map')showInv(!invOn);}
function release(k){if(k==='fire')mDown=false;else if(k==='use')keys.KeyF=false;else if(k==='steady')keys.ShiftLeft=false;}
function tcReset(){for(const id in HOLD){release(HOLD[id].k);HOLD[id].b.classList.remove('on');delete HOLD[id];}TJ.id=LK.id=null;TJ.x=TJ.y=0;TJ.run=false;mDown=false;keys.KeyF=keys.ShiftLeft=false;const j=$('b-joy');j.firstElementChild.style.transform='';layTC();}
function tcUpd(){const sc=P.scoped,show=(k,v)=>{const el=$('b-'+k);if(el.hidden===!!v)el.hidden=!v;},txt=(k,t)=>{const el=$('b-'+k).lastElementChild;if(el.textContent!==t)el.textContent=t;};
 show('jump',!sc);show('swap',!sc&&CFG.only===undefined);show('nade',!sc);show('med',!sc);show('stone',!sc&&!P.drag);show('zoom',sc);show('steady',sc);show('scope',!!W[P.w].zoom&&!P.drag);show('use',P.hintF);show('knife',P.hintE&&!sc);
 txt('scope',sc?'Exit':'Scope');$('b-scope').classList.toggle('act',sc);txt('zoom',zoomOf()+'x');txt('nade','Nade '+P.gren);txt('med','Med '+P.med);txt('swap',['Rifle','Carbine','Pistol'][P.w]);txt('crouch',P.crouch?'Stand':'Crouch');$('b-crouch').classList.toggle('act',P.crouch);
 txt('knife',P.drag?'Drop':/drag/.test(P.hintT||'')?'Drag':CFG.noKill?'Knock out':'Knife');const c=CFG.ctx&&CFG.ctx();show('ctx',!!c);if(c){txt('ctx',c[0]);ctxKey=c[1];}else ctxKey='';$('b-joy').classList.toggle('run',TJ.run);}
const tk=s=>!MOB?rbk(s):s.replace(/Hold F\b/g,'Hold USE').replace(/Press F\b/g,'Tap USE').replace(/Press E\b/g,'Tap the action button').replace(/Press B\b/g,'Tap DETONATE').replace(/press B\b/g,'tap DETONATE').replace(/Press N\b/g,'Tap SKIP WAIT').replace(/press N\b/g,'tap SKIP WAIT').replace('N skips the wait','SKIP WAIT jumps').replace(' (B)','').replace('(E)','(action button)');mkRev();
tcEl.addEventListener('pointerdown',e=>{if(e.target.closest('#ebar'))return;e.preventDefault();const b=e.target.closest('.tb');try{tcEl.setPointerCapture(e.pointerId);}catch(_){}
 if(editing){if(b&&b.id!=='b-map')drag={id:e.pointerId,k:b.id.slice(2)};return;}
 if(b){const k=b.dataset.k;b.classList.add('on');HOLD[e.pointerId]={k,b,x:e.clientX,y:e.clientY};press(k);return;}
 if(state!=='play')return;if(kc){kc=null;return;}if(invOn){showInv(false);return;}
 const side=SET.hand?e.clientX>innerWidth*.58:e.clientX<innerWidth*.42;
 if(side&&e.clientY>innerHeight*.26&&TJ.id===null){TJ.id=e.pointerId;TJ.ox=e.clientX;TJ.oy=e.clientY;const j=$('b-joy');j.style.left=e.clientX+'px';j.style.top=e.clientY+'px';}
 else if(LK.id===null){LK.id=e.pointerId;LK.x=e.clientX;LK.y=e.clientY;}});
tcEl.addEventListener('pointermove',e=>{const id=e.pointerId;
 if(editing){if(drag&&drag.id===id){const x=Math.max(.03,Math.min(.97,e.clientX/innerWidth)),y=Math.max(.05,Math.min(.95,e.clientY/innerHeight));SET.lay[drag.k]=[SET.hand?1-x:x,y];layTC();}return;}
 const h=HOLD[id];if(h){if(h.k==='fire'){lookBy(e.clientX-h.x,e.clientY-h.y);h.x=e.clientX;h.y=e.clientY;}return;}
 if(id===TJ.id){const j=$('b-joy'),R=j.offsetWidth/2;let dx=e.clientX-TJ.ox,dy=e.clientY-TJ.oy,d=Math.hypot(dx,dy);if(d>R*2){TJ.ox+=dx*(1-R*2/d);TJ.oy+=dy*(1-R*2/d);j.style.left=TJ.ox+'px';j.style.top=TJ.oy+'px';dx=e.clientX-TJ.ox;dy=e.clientY-TJ.oy;d=R*2;}
  const m=Math.min(1,d/R);if(m<.14){TJ.x=TJ.y=0;}else{TJ.x=dx/d*m;TJ.y=dy/d*m;}TJ.run=d>R*1.55;const kd=Math.min(d,R*1.6);j.firstElementChild.style.transform=d?`translate(${dx/d*kd}px,${dy/d*kd}px)`:'';}
 else if(id===LK.id){lookBy(e.clientX-LK.x,e.clientY-LK.y);LK.x=e.clientX;LK.y=e.clientY;}});
const tUp=e=>{const id=e.pointerId;if(drag&&drag.id===id){drag=null;saveSet();}const h=HOLD[id];if(h){release(h.k);h.b.classList.remove('on');delete HOLD[id];}
 if(id===TJ.id){TJ.id=null;TJ.x=TJ.y=0;TJ.run=false;$('b-joy').firstElementChild.style.transform='';layTC();}if(id===LK.id)LK.id=null;};
tcEl.addEventListener('pointerup',tUp);tcEl.addEventListener('pointercancel',tUp);tcEl.addEventListener('contextmenu',e=>e.preventDefault());
tcEl.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play'&&MOB)pauseGame();});
addEventListener('resize',layTC);

applyCB();layTC();showTitle();requestAnimationFrame(loop);
// the first loading screen comes down once a frame has been drawn
requestAnimationFrame(()=>requestAnimationFrame(()=>{if(LD)return;$('load').classList.add('out');setTimeout(()=>{if(!LD)$('load').hidden=true;},280);}));
}

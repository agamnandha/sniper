// ---------- menu + input ----------
// The menu is a set of pages over the live scene, and none of them scrolls: a home page of bars, then Contracts (a grid of
// levels in three groups, with the chosen one described beside it), Weapons, Mods and Gear under tabs.
let mnOn=false,MGUN=0,pick=0,MP='home',MG=0,QUICK=false,prevT=0,LD=0,tipI=Math.random()*8|0;
const LVG=[['Dustline',()=>[TRAIN].concat(ORDER.slice(0,ORDER.indexOf(18)))],['Cold Front',()=>ORDER.slice(ORDER.indexOf(18))],['Special',()=>[HOLDI]]],
 // Tips for the loading screen. A pair is [keyboard wording, touch wording].
 TIPS=['Bullets take time to arrive and fall on the way. Hold over at distance.','Shoot the red alarm box early. Once it is gone, nobody can call for help. It is marked in orange.',['In the scope, scroll to zoom and hold Shift to steady your aim.','In the scope, steady your aim before the shot. Wind and distance both move the bullet.'],
  ['Press Space twice at a wall or a crate to climb over it.','Tap JUMP twice at a wall or a crate to climb over it.'],'A thrown stone pulls a guard away from his post.','Markers for the task appear after 90 seconds. Settings can show them from the start.','Crouch while sprinting to slide. Jump during a slide to keep the speed.','Stars open parts in the workshop. Career points open gear.',
  'An empty magazine reloads by itself. Reload early behind cover and you will not be caught short.','Crouch and you are harder to see. Inside a bush you are almost invisible.','A guard who sees a body walks over to check it before he raises the alarm. That is your chance to stop him.','Once the alarm is up, reinforcements come and every guard sees further.','If a guard runs for the alarm, stop him or shoot the box before he reaches it.',
  'Every slope can be climbed, but guards keep to the worn path.','Use a medkit before a fight, not in the middle of one.'],
 LTIP={0:['Shoot the red alarm box before anything else. With it gone, nobody can call for help.','The commander wears a red beret. Once he is down, free the hostages and get to the flare. The helicopter lowers a rope there.','To free a hostage, stop the blade on the frayed part of each strand. A hit breaks your grip, so clear the room first.'],
  1:['Shoot out a lamp and the ground under it goes dark. Guards see poorly at night.','Break the alarm box before you plant the first charge.','Each charge has four switches. Throw them in the order printed above them.'],
  2:['Kill a driver, or put two rifle rounds into a vehicle, and the convoy stops.','The officer in the rear jeep runs when the shooting starts. Take him first if you can.'],
  3:['Marksmen watch from the roofs. Find them before you show yourself.','Outside stairs lead up most buildings. Height gives you the shot.'],
  5:['The boat sails in five minutes. Two charges sink it if you cannot get the shot.','Work forward to the tall stack in the yard for a view of the deck.'],
  6:[['Nobody may die here. Knock a guard out from close up with E, or put him to sleep with a pistol dart.','Nobody may die here. Knock a guard out from close up, or put him to sleep with a pistol dart.'],'There is a cut in the west fence, in the dark between two floodlights. Long grass hides you when you crouch.','Shoot the green generator by the south fence and the floodlights go out for a while.','Each folder holds one page the brief asks for. Check the name or the number twice before you photograph it.'],
  7:['Your team slows to a crawl under fire. Every attacker you drop gets them moving again.','From the second wave a marksman hunts you. Watch for the flash of his scope.'],
  8:['Crouch behind the sandbags and stand to fire.','When the mortar starts ranging, do not stay in one place.'],
  9:[['Wade under the bridge to set the charges. Wait for a vehicle on the span before you press B.','Wade under the bridge to set the charges. Wait for a vehicle on the span before you tap DETONATE.'],'A searchlight sweeps the river. Move when it has passed.'],
  11:['The crates refill every minute. Use the lulls to restock.','When the mortar starts ranging, do not stay in one place.'],
  12:['There is a hard crosswind. Use the wind marks in the scope, or work closer through the rocks.','Once they know you are there, the Broker is rushed to his plane. Stay quiet until you have the shot.'],
  13:['Move while a dust front is passing. Hold still when it clears.','Shoot the alarm box while the dust hides you.'],
  14:['Stay ahead of the mortar barrage. Keep pushing north.','Reload behind cover, not in the street.'],
  15:['Jump the alley and press jump again to catch the far edge.','Get off the street early. A bin, a low roof or an outside stair will take you up.'],
  16:['Hit the driver or the engine to stop a car. A bike stops when its rider goes down.','Cars pull alongside to ram the truck. Stop them before they get there.'],
  17:[['Walk up to the jeep or the motorbike and press F. Keep aiming with the mouse while you drive.','Walk up to the jeep or the motorbike and tap USE. Keep aiming while you drive.'],'Ram the car or shoot it until it quits. Either stops the courier.'],
  18:['Each camera sweeps slowly and shows a faint red cone. Stay out of the cone or shoot the camera out.','A camera that holds you for more than a second raises the alarm.'],
  19:[['Night vision is X. The thermal scope is Z, and it makes every guard glow.','Night vision shows you the lake. The thermal scope makes every guard glow.'],'Keep away from the fires. Their light gives you away.'],
  20:['A rifle round sets a drum off at once, and the drums beside it follow.','When every drum at a dump has gone, the tank goes too.'],
  21:['Break a roadblock with rifle fire or a grenade, or leave the road and go round it.',['Press F at the jeep or the motorbike to drive.','Tap USE at the jeep or the motorbike to drive.']],
  22:[['The worn path is their only way up your hill. Put tripwires (5) on it.','The worn path is their only way up your hill. Put tripwires on it.'],'When the charges turn red, shoot all three with the rifle.']},tipN={};
// the preview pictures arrive as one object, IMG; each becomes a class that paints it as a background
{const st=document.createElement('style');st.textContent=Object.keys(IMG).map(k=>`.pv-${k}{background-image:url(${IMG[k]})}`).join('');document.head.appendChild(st);}
const grpOf=i=>Math.max(0,LVG.findIndex(g=>g[1]().includes(i)));
function menuPage(p){if(p)MP=p;const home=MP==='home';$('mhome').hidden=!home;$('mbody').hidden=home;for(const t of['lv','wp','md','gr'])$('p-'+t).hidden=MP!==t;$('mtabs').querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.t===MP));if(MP==='md')gunPics();}
function menu(){if(NV||thOn||DR.on){NV=0;TH=0;DR.on=false;if(thOn)thermalSet(false);if(MS)visFx();}
 const st=i=>{const n=best[i]||0;return'★'.repeat(n)+'<u>'+'★'.repeat(3-n)+'</u>';},num=i=>i===TRAIN?'T':i===HOLDI?'H':String(ORDER.indexOf(i)+1).padStart(2,'0'),
  row=(i,r,t)=>`<button class="ms${isOpen(i)?'':' lock'}${!dailyOn&&i===pick?' sel':''}" data-i="${i}"><s class="pv pv-lv-${i}"></s><em>${num(i)}</em><b>${MISSIONS[i].name}</b><span>${MISSIONS[i].tag}</span><i${t||!isOpen(i)?' class="tx"':''}>${isOpen(i)?r:'Locked'}</i></button>`,db=scores['d'+DAILY.key],hw=scores['w'+diff];
 $('mgrp').innerHTML=LVG.map((g,k)=>{const L=k<2?g[1]():[],got=L.reduce((a,i)=>a+(best[i]||0),0);return`<button class="mg${k===MG?' sel':''}" data-g="${k}">${g[0]}${k<2?`<span>${got} of ${L.length*3} stars</span>`:''}</button>`;}).join('');
 // every level is in the page; only the chosen group shows
 $('mlist').innerHTML=LVG.map((g,k)=>`<div class="lg${k===2?' sp':''}"${k===MG?'':' hidden'}>`+(k<2?g[1]().map(i=>row(i,st(i))).join(''):row(HOLDI,hw?'Best wave '+hw:'No run yet',1)+`<button class="ms dly${dailyOn?' sel':''}" data-d="1"><s class="pv pv-lv-${DAILY.mi}"></s><em>D</em><b>Daily contract</b><span>${MISSIONS[DAILY.mi].name}, with ${DAILY.mods.map(m=>m[0]).join(' and ')}</span><i class="tx">${db?fmN(db):DAILY.label}</i></button>`+`<button class="ms run" data-r="1"><s class="pv p3"><s class="pv-lv-2"></s><s class="pv-lv-9"></s><s class="pv-lv-19"></s></s><em>R</em><b>Run</b><span>Five random contracts, one life, an upgrade after each. Starts at once</span><i class="tx">${runBest?'Best '+fmN(runBest):'No run yet'}</i></button>`)+'</div>').join('');
 $('dlist').innerHTML=DIFFS.map((d,i)=>`<button class="df${i===diff?' sel':''}" data-i="${i}">${d.n}</button>`).join('');
 $('mimg').className='pv pv-lv-'+pick;$('mname').textContent=dailyOn?'Daily contract':MISSIONS[pick].name;$('mtag').innerHTML=(dailyOn?MISSIONS[pick].name+', '+DAILY.label:MISSIONS[pick].tag)+(dailyOn||pick===HOLDI?'':`<i>${st(pick)}</i>`);$('mpick').textContent=(dailyOn?'Daily contract':MISSIONS[pick].name)+', '+(dailyOn?'Regular':DIFFS[diff].n);
 $('mbrief').textContent=dailyOn?`Daily contract for ${DAILY.label}: ${MISSIONS[pick].name}, with ${DAILY.mods.map(m=>m[0]+' ('+m[1]+')').join(' and ')}. Difficulty is fixed at Regular and the score counts one and a half times. ${db?'Best today: '+fmN(db)+'. ':''}`+tk(MISSIONS[pick].brief):tk(MISSIONS[pick].brief)+' '+DIFFS[diff].n+': '+DIFFS[diff].d+(scores[pick+'-'+diff]?' Best score: '+fmN(scores[pick+'-'+diff])+'.':'');$('dlist').style.opacity=dailyOn?.35:1;
 const lk=!dailyOn&&!isOpen(pick);$('go').disabled=lk;$('mstory').textContent=dailyOn?'':MISSIONS[pick].story||'';if(lk)$('mbrief').textContent=pick===HOLDI?'Locked. Finish Last Stand to open the Holdout.':`Locked. Finish ${MISSIONS[ORDER[Math.max(0,ORDER.indexOf(pick)-1)]].name} first, or set Contracts to All open in Settings.`;kitUI();drawSketch();$('msk').classList.toggle('old',pick!==MI);menuPage();}
// Choosing a level shows its map behind the menu. The map is built a moment after the last choice, so stepping through
// the grid stays quick, and a note in the footer says when it is being built.
function preview(){clearTimeout(prevT);if(QUICK){load(pick);drawSketch();$('msk').classList.remove('old');return;}$('mbusy').hidden=false;const id=++LD;prevT=setTimeout(()=>{if(id!==LD||state!=='menu')return;load(pick);$('mbusy').hidden=true;drawSketch();$('msk').classList.remove('old');},320);}
// The loading screen. It goes up before a map is built, stays while the first frames are drawn (shaders are compiled and
// the still scenery is batched in those frames), and comes down as play starts. The mouse is asked for inside the click.
// hold keeps it up for at least that many milliseconds, so the tip can be read.
const tipText=t=>Array.isArray(t)?t[MOB?1:0]:t;
// The tip for a contract's loading screen: its own tips on the first visits, then the general ones in turn.
function tipFor(i){const own=LTIP[i]||[],n=tipN[i]=tipN[i]===undefined?0:tipN[i]+1;return tipText(n<own.length?own[n]:TIPS[tipI++%TIPS.length]);}
function loadScr(name,tag,build,start,tip,hold=0){clearTimeout(prevT);$('mbusy').hidden=true;const L=$('load'),id=++LD,tS=performance.now();$('ldn').textContent=name;$('ldt').textContent=tag;$('ldp').textContent=tip||tipText(TIPS[tipI++%TIPS.length]);L.classList.remove('out');L.hidden=false;
 if(start&&!MOB&&!PAD.on&&performance.now()-escT>1350)lock();
 const down=()=>{L.classList.add('out');setTimeout(()=>{if(id===LD)L.hidden=true;},280);};
 requestAnimationFrame(()=>setTimeout(()=>{if(id!==LD)return;build();let n=0;const t0=performance.now(),k=()=>{if(id!==LD)return;if((++n<10&&performance.now()-t0<1200)||performance.now()-tS<hold){requestAnimationFrame(k);return;}if(start)start();const t1=performance.now(),h=()=>{if(id!==LD)return;if(!start||state==='play'||performance.now()-t1>1700)down();else requestAnimationFrame(h);};h();};requestAnimationFrame(k);},0));}
function deploy(i,after){const st=()=>{play();if(after)after();};if(QUICK){load(i);st();return;}const tip=tipFor(i);loadScr(MISSIONS[i].name,MISSIONS[i].tag,()=>load(i),st,tip,tipN[i]<2?3000:1400);}
$('kit').onclick=e=>{const mq=e.target.closest('.mg');if(mq){MGUN=+mq.dataset.q;kitUI();return;}if(e.target.closest('#kgall')){SET.gearAll=SET.gearAll?0:1;saveSet();kitUI();return;}const wt=e.target.closest('.kt');if(wt){if(!wt.disabled){attToggle(wt.dataset.g,wt.dataset.t);saveSet();kitUI();}return;}const wa=e.target.closest('.ka');if(wa){SET.arm=SET.arm||{};SET.arm[wa.dataset.q]=wa.dataset.a;saveSet();kitUI();return;}const b=e.target.closest('.kg');if(!b||b.disabled)return;const k=b.dataset.k;SET.kit=SET.kit||{};SET.kit[k]=SET.kit[k]===0?1:0;saveSet();kitUI();};
$('dlist').onclick=e=>{const b=e.target.closest('.df');if(!b)return;diff=+b.dataset.i;try{localStorage.setItem('dustline-diff3',diff);}catch(e){}menu();};
$('mlist').onclick=e=>{const b=e.target.closest('.ms');if(!b)return;if(b.dataset.r){runStart();return;}const d=!!b.dataset.d,ch=d!==dailyOn;dailyOn=d;pick=d?DAILY.mi:+b.dataset.i;menu();if(pick!==MI||ch)preview();};
$('mgrp').onclick=e=>{const b=e.target.closest('.mg');if(!b)return;MG=+b.dataset.g;menu();};$('mtabs').onclick=e=>{const b=e.target.closest('button');if(b)menuPage(b.dataset.t);};$('mplay').onclick=()=>menuPage('lv');$('mload').onclick=()=>menuPage('wp');$('mback').onclick=()=>menuPage('home');
function toMenu(){clearTimeout(resT);$('resume').textContent='Resume';RUN=null;$('again').hidden=false;stopAmb();state='menu';try{document.exitPointerLock();}catch(e){}$('pause').hidden=$('end').hidden=$('ctl').hidden=$('rec').hidden=true;$('menu').hidden=false;pick=MI;if(MP!=='home')MP='lv';MG=dailyOn?2:grpOf(pick);menu();}
// Mouse lock. Chrome refuses a new lock for 1.25 seconds after the player leaves one with Esc, even from a click. A resume
// inside that window waits on the pause screen and locks as soon as the browser allows it. A lock refused for any other
// reason, once this browser has shown it can lock, also holds on the pause screen: play never carries on with a loose cursor.
// Free-cursor aiming is kept only for browsers and frames that never grant a lock at all, and for play on a gamepad.
const PTXT='Click resume to recapture the mouse.';let lockT=0,lockRe=0,resT=0,escT=-1e9,everLk=false;
function lockFail(){clearTimeout(lockRe);if(MOB||locked)return;
 if(everLk&&!PAD.on){if(state==='play'){pauseGame();$('ptxt').textContent='The browser did not lock the mouse. Click Resume to try again.';}return;}
 fallback=true;lockRe=setTimeout(()=>{if(state==='play'&&!locked&&!MOB){lockT=0;lock(true);}},1300);}
function lock(again){if(MOB||locked)return;const now=performance.now();if(now-lockT<400)return;lockT=now;try{const r=cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{if(!again)lockFail();});}catch(e){if(!again)lockFail();}}
document.addEventListener('pointerlockerror',()=>{if(!fallback)lockFail();});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===cv;if(locked){everLk=true;fallback=false;clearTimeout(lockRe);}document.documentElement.classList.toggle('lk',locked);if(!locked&&state==='play'&&!fallback){escT=performance.now();pauseGame();}});
function pauseGame(){jobClose();$('restart').textContent=RUN?'Abandon the run':'Restart mission';stopAmb();state='pause';P.scoped=false;mDown=false;showInv(false);tcReset();if(!MOB)$('ptxt').textContent=PTXT;$('pause').hidden=false;}
function play(){audio();clearTimeout(resT);const wait=MOB||PAD.on||!everLk?0:escT+1350-performance.now();
 if(wait>0){$('resume').textContent='Resuming';resT=setTimeout(play,wait);return;}
 $('resume').textContent='Resume';$('menu').hidden=$('pause').hidden=$('end').hidden=true;state='play';last=performance.now();startAmb();
 // if the browser neither grants nor refuses, treat it as refused
 if(!MOB){clearTimeout(lockRe);lockRe=setTimeout(()=>{if(state==='play'&&!locked&&!fallback)lockFail();},1500);lockT=0;lock();}}
$('go').onclick=()=>{if(!dailyOn&&!isOpen(pick))return;deploy(pick);};$('resume').onclick=play;
$('restart').onclick=$('again').onclick=()=>{if(RUN){toMenu();return;}deploy(MI);};$('erun').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!RUN)return;RUN.perks.push(b.dataset.p);deploy(RUN.list[RUN.i],()=>say(`Run: contract ${RUN.i+1} of ${RUN.list.length}. ${MS.name}`,4));};
$('next').onclick=()=>deploy(MI===TRAIN?0:ORDER[ORDER.indexOf(MI)+1]);$('quit').onclick=$('tomenu').onclick=toMenu;
$('snd').onclick=()=>{sndOn=!sndOn;if(master)master.gain.value=sndOn?1:0;$('snd').textContent='Sound: '+(sndOn?'on':'off');};$('kcb').onclick=()=>{kcOn=!kcOn;$('kcb').textContent='Kill cam and slow motion: '+(kcOn?'on':'off');};
addEventListener('mousemove',e=>{if(MOB)return;curX=e.clientX;curY=e.clientY;if(state!=='play'||kc||JOB||!(locked||fallback))return;const s=.0022*(camera.fov/70)*SET.sens;P.yaw-=e.movementX*s;P.pitch=Math.max(-1.35,Math.min(1.2,P.pitch-e.movementY*s*(SET.inv?-1:1)));});
cv.addEventListener('mousedown',e=>{if(state!=='play'||MOB)return;if(!locked){lock();if(!fallback)return;}if(kc){kc=null;return;}if(JOB){if(e.button===0)jobKey('KeyF');return;}if(ROPE&&ROPE.hold){ROPE.fast=1;return;}if(e.button===0){mDown=true;fire();}if(e.button===2&&W[P.w].zoom)P.scoped=true;});
addEventListener('mouseup',e=>{if(e.button===0)mDown=false;if(e.button===2&&P)P.scoped=false;});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();if(JOB){if(state==='play')jobKey(e.deltaY>0?'KeyD':'KeyA');return;}const z=W[P.w].zoom;if(state==='play'&&P.scoped&&z)P.zi=Math.max(0,Math.min(z.length-1,P.zi+(e.deltaY<0?1:-1)));},{passive:false});
addEventListener('keydown',e=>{if(bindWait){e.preventDefault();e.stopPropagation();const a=bindWait;bindWait=null;if(e.code!=='Escape')bindKey(a,e.code);keysUI();return;}
 if(['Space','Tab','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();const c=kmap(e.code);keys[c]=true;if(e.code==='ShiftRight'&&!REV.ShiftRight)keys.ShiftLeft=true;
 if(e.code==='Escape'&&state==='menu'&&MP!=='home'&&!$('menu').hidden&&$('load').hidden){menuPage('home');return;}
 if(JOB&&state==='play'){keys[c]=false;if(!e.repeat)jobKey(c);return;}if(ROPE&&ROPE.hold&&state==='play'){if(c==='Space'||c==='KeyF')ROPE.fast=1;return;}
 if(state!=='play'||e.repeat||kc)return;if(DR.on){if(c==='Digit4'||c==='KeyF')droneBack('Drone recalled');return;}if(CFG.onKey)CFG.onKey(c);
 if(c==='KeyR')reload();else if(c==='KeyT')throwS();else if(c==='KeyE')useE();else if(c==='KeyQ'){if(P.drag);else if(W[P.w].zoom)P.scoped=!P.scoped;else say('The pistol has no scope',1.5);}
 else if(c==='KeyC')P.slReq=true;else if(c==='KeyG')throwG();
 else if(c==='KeyH')useMed();else if(c==='KeyX')toggleNV();else if(c==='KeyZ')toggleTH();else if(c==='Digit4')droneToggle();else if(c==='Digit5')placeTrip();
 else if(c==='KeyM'){mapR=mapR===120?60:mapR===60?200:120;mapLabel();}
 else if(c==='Digit1')swap(0);else if(c==='Digit2')swap(1);else if(c==='Digit3')swap(2);else if(c==='Tab')showInv(true);
 else if(c==='Space')jump();
 else if(c==='Escape'&&(fallback||MOB))pauseGame();});
addEventListener('keyup',e=>{const c=kmap(e.code);keys[c]=false;if(e.code==='ShiftRight'&&!REV.ShiftRight)keys.ShiftLeft=false;if(c==='Tab')showInv(false);});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;mDown=false;showInv(false);});


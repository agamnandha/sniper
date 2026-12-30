// ---------- menu + input ----------
// The menu is a set of pages over the live scene, and none of them scrolls: a home page of bars, then Contracts (a grid of
// levels in three groups, with the chosen one described beside it), Weapons, Mods and Gear under tabs.
let mnOn=false,MGUN=0,pick=0,MP='home',MG=0,QUICK=false,prevT=0,LD=0,tipI=Math.random()*8|0;
const LVG=[['Dustline',()=>[TRAIN].concat(ORDER.slice(0,ORDER.indexOf(18)))],['Cold Front',()=>ORDER.slice(ORDER.indexOf(18),ORDER.indexOf(23))],['Special',()=>[23,HOLDI]]],
 TIPS=['Bullets take time to arrive and fall on the way. Hold over at distance.','Each site has a red alarm box. Shoot it and nobody can call for help.','In the scope, scroll to zoom and hold Shift to steady your aim.','Press Space twice at a wall or a crate to climb over it.','A thrown stone pulls a guard away from his post.','Markers for the task appear after 90 seconds. Settings can show them from the start.','Crouch while sprinting to slide. Jump during a slide to keep the speed.','Stars open parts in the workshop. Career points open gear.'];
// the preview pictures arrive as one object, IMG; each becomes a class that paints it as a background
{const st=document.createElement('style');st.textContent=Object.keys(IMG).map(k=>`.pv-${k}{background-image:url(${IMG[k]})}`).join('');document.head.appendChild(st);}
const grpOf=i=>Math.max(0,LVG.findIndex(g=>g[1]().includes(i)));
function menuPage(p){if(p)MP=p;const home=MP==='home';$('mhome').hidden=!home;$('mbody').hidden=home;for(const t of['lv','wp','md','gr'])$('p-'+t).hidden=MP!==t;$('mtabs').querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.t===MP));}
function menu(){if(NV||thOn||DR.on){NV=0;TH=0;DR.on=false;if(thOn)thermalSet(false);if(MS)visFx();}
 const st=i=>{const n=best[i]||0;return'★'.repeat(n)+'<u>'+'★'.repeat(3-n)+'</u>';},num=i=>i===TRAIN?'T':i===HOLDI?'H':String(ORDER.indexOf(i)+1).padStart(2,'0'),
  row=(i,r,t)=>`<button class="ms${isOpen(i)?'':' lock'}${!dailyOn&&i===pick?' sel':''}" data-i="${i}"><s class="pv pv-lv-${i}"></s><em>${num(i)}</em><b>${MISSIONS[i].name}</b><span>${MISSIONS[i].tag}</span><i${t||!isOpen(i)?' class="tx"':''}>${isOpen(i)?r:'Locked'}</i></button>`,db=scores['d'+DAILY.key],hw=scores['w'+diff];
 $('mgrp').innerHTML=LVG.map((g,k)=>{const L=k<2?g[1]():[],got=L.reduce((a,i)=>a+(best[i]||0),0);return`<button class="mg${k===MG?' sel':''}" data-g="${k}">${g[0]}${k<2?`<span>${got} of ${L.length*3} stars</span>`:''}</button>`;}).join('');
 // every level is in the page; only the chosen group shows
 $('mlist').innerHTML=LVG.map((g,k)=>`<div class="lg${k===2?' sp':''}"${k===MG?'':' hidden'}>`+(k<2?g[1]().map(i=>row(i,st(i))).join(''):row(23,st(23))+row(HOLDI,hw?'Best wave '+hw:'No run yet',1)+`<button class="ms dly${dailyOn?' sel':''}" data-d="1"><s class="pv pv-lv-${DAILY.mi}"></s><em>D</em><b>Daily contract</b><span>${MISSIONS[DAILY.mi].name}, with ${DAILY.mods.map(m=>m[0]).join(' and ')}</span><i class="tx">${db?fmN(db):DAILY.label}</i></button>`+`<button class="ms run" data-r="1"><s class="pv p3"><s class="pv-lv-2"></s><s class="pv-lv-9"></s><s class="pv-lv-19"></s></s><em>R</em><b>Run</b><span>Five random contracts, one life, an upgrade after each. Starts at once</span><i class="tx">${runBest?'Best '+fmN(runBest):'No run yet'}</i></button>`)+'</div>').join('');
 $('dlist').innerHTML=DIFFS.map((d,i)=>`<button class="df${i===diff?' sel':''}" data-i="${i}">${d.n}</button>`).join('');
 $('mimg').className='pv pv-lv-'+pick;$('mname').textContent=dailyOn?'Daily contract':MISSIONS[pick].name;$('mtag').innerHTML=(dailyOn?MISSIONS[pick].name+', '+DAILY.label:MISSIONS[pick].tag)+(dailyOn||pick===HOLDI?'':`<i>${st(pick)}</i>`);$('mpick').textContent=(dailyOn?'Daily contract':MISSIONS[pick].name)+', '+(dailyOn?'Regular':DIFFS[diff].n);
 $('mbrief').textContent=dailyOn?`Daily contract for ${DAILY.label}: ${MISSIONS[pick].name}, with ${DAILY.mods.map(m=>m[0]+' ('+m[1]+')').join(' and ')}. Difficulty is fixed at Regular and the score counts one and a half times. ${db?'Best today: '+fmN(db)+'. ':''}`+tk(MISSIONS[pick].brief):tk(MISSIONS[pick].brief)+' '+DIFFS[diff].n+': '+DIFFS[diff].d+(scores[pick+'-'+diff]?' Best score: '+fmN(scores[pick+'-'+diff])+'.':'');$('dlist').style.opacity=dailyOn?.35:1;
 const lk=!dailyOn&&!isOpen(pick);$('go').disabled=lk;$('mstory').textContent=dailyOn?'':MISSIONS[pick].story||'';if(lk)$('mbrief').textContent=pick===HOLDI?'Locked. Finish Last Stand to open the Holdout.':`Locked. Finish ${MISSIONS[ORDER[Math.max(0,ORDER.indexOf(pick)-1)]].name} first, or set Contracts to All open in Settings.`;kitUI();drawSketch();$('msk').classList.toggle('old',pick!==MI);menuPage();}
// Choosing a level shows its map behind the menu. The map is built a moment after the last choice, so stepping through
// the grid stays quick, and a note in the footer says when it is being built.
function preview(){clearTimeout(prevT);if(QUICK){load(pick);drawSketch();$('msk').classList.remove('old');return;}$('mbusy').hidden=false;const id=++LD;prevT=setTimeout(()=>{if(id!==LD||state!=='menu')return;load(pick);$('mbusy').hidden=true;drawSketch();$('msk').classList.remove('old');},320);}
// The loading screen. It goes up before a map is built, stays while the first frames are drawn (shaders are compiled and
// the still scenery is batched in those frames), and comes down as play starts. The mouse is asked for inside the click.
function loadScr(name,tag,build,start){clearTimeout(prevT);$('mbusy').hidden=true;const L=$('load'),id=++LD;$('ldn').textContent=name;$('ldt').textContent=tag;$('ldp').textContent=TIPS[tipI++%TIPS.length];L.classList.remove('out');L.hidden=false;
 if(start&&!MOB&&!PAD.on&&performance.now()-escT>1350)lock();
 const down=()=>{L.classList.add('out');setTimeout(()=>{if(id===LD)L.hidden=true;},280);};
 requestAnimationFrame(()=>setTimeout(()=>{if(id!==LD)return;build();let n=0;const t0=performance.now(),k=()=>{if(id!==LD)return;if(++n<10&&performance.now()-t0<1200){requestAnimationFrame(k);return;}if(start)start();const t1=performance.now(),h=()=>{if(id!==LD)return;if(!start||state==='play'||performance.now()-t1>1700)down();else requestAnimationFrame(h);};h();};requestAnimationFrame(k);},0));}
function deploy(i,after){const st=()=>{play();if(after)after();};if(QUICK){load(i);st();return;}loadScr(MISSIONS[i].name,MISSIONS[i].tag,()=>load(i),st);}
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
function pauseGame(){$('restart').textContent=RUN?'Abandon the run':'Restart mission';stopAmb();state='pause';P.scoped=false;mDown=false;showInv(false);tcReset();if(!MOB)$('ptxt').textContent=PTXT;$('pause').hidden=false;}
function play(){audio();clearTimeout(resT);const wait=MOB||PAD.on||!everLk?0:escT+1350-performance.now();
 if(wait>0){$('resume').textContent='Resuming';resT=setTimeout(play,wait);return;}
 $('resume').textContent='Resume';$('menu').hidden=$('pause').hidden=$('end').hidden=true;state='play';last=performance.now();startAmb();
 // if the browser neither grants nor refuses, treat it as refused
 if(!MOB){clearTimeout(lockRe);lockRe=setTimeout(()=>{if(state==='play'&&!locked&&!fallback)lockFail();},1500);lockT=0;lock();}}
$('go').onclick=()=>{if(!dailyOn&&!isOpen(pick))return;deploy(pick);};$('resume').onclick=play;
$('restart').onclick=$('again').onclick=()=>{if(RUN){toMenu();return;}deploy(MI);};$('erun').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!RUN)return;RUN.perks.push(b.dataset.p);deploy(RUN.list[RUN.i],()=>say(`Run: contract ${RUN.i+1} of ${RUN.list.length}. ${MS.name}`,4));};
$('next').onclick=()=>deploy(MI===TRAIN?0:ORDER[ORDER.indexOf(MI)+1]);$('quit').onclick=$('tomenu').onclick=toMenu;
$('snd').onclick=()=>{sndOn=!sndOn;if(master)master.gain.value=sndOn?1:0;$('snd').textContent='Sound: '+(sndOn?'on':'off');};$('kcb').onclick=()=>{kcOn=!kcOn;$('kcb').textContent='Kill cam and slow motion: '+(kcOn?'on':'off');};
addEventListener('mousemove',e=>{if(MOB)return;curX=e.clientX;curY=e.clientY;if(state!=='play'||kc||!(locked||fallback))return;const s=.0022*(camera.fov/70)*SET.sens;P.yaw-=e.movementX*s;P.pitch=Math.max(-1.35,Math.min(1.2,P.pitch-e.movementY*s*(SET.inv?-1:1)));});
cv.addEventListener('mousedown',e=>{if(state!=='play'||MOB)return;if(!locked){lock();if(!fallback)return;}if(kc){kc=null;return;}if(e.button===0){mDown=true;fire();}if(e.button===2&&W[P.w].zoom)P.scoped=true;});
addEventListener('mouseup',e=>{if(e.button===0)mDown=false;if(e.button===2&&P)P.scoped=false;});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();const z=W[P.w].zoom;if(state==='play'&&P.scoped&&z)P.zi=Math.max(0,Math.min(z.length-1,P.zi+(e.deltaY<0?1:-1)));},{passive:false});
addEventListener('keydown',e=>{if(bindWait){e.preventDefault();e.stopPropagation();const a=bindWait;bindWait=null;if(e.code!=='Escape')bindKey(a,e.code);keysUI();return;}
 if(['Space','Tab','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();const c=kmap(e.code);keys[c]=true;if(e.code==='ShiftRight'&&!REV.ShiftRight)keys.ShiftLeft=true;
 if(e.code==='Escape'&&state==='menu'&&MP!=='home'&&!$('menu').hidden&&$('load').hidden){menuPage('home');return;}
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


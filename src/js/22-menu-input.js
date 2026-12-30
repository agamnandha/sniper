// ---------- menu + input ----------
let pick=0;
function menu(){if(NV||thOn||DR.on){NV=0;TH=0;DR.on=false;if(thOn)thermalSet(false);if(MS)visFx();}const st=i=>'★'.repeat(best[i]||0)+'☆'.repeat(3-(best[i]||0)),row=(i,r,x)=>`<button class="ms${x||''}${isOpen(i)?'':' lock'}${!dailyOn&&i===pick?' sel':''}" data-i="${i}"><i>${isOpen(i)?r:'Locked'}</i><b>${MISSIONS[i].name}</b><span>${MISSIONS[i].tag}</span></button>`,db=scores['d'+DAILY.key],hw=scores['w'+diff];
 $('mlist').innerHTML=row(TRAIN,st(TRAIN),' wide')+ORDER.map(i=>(i===18?'<div class="mh">Second campaign · Cold Front</div>':i===23?'<div class="mh">Duel</div>':'')+row(i,st(i))).join('')+row(HOLDI,hw?'Best wave '+hw:'No run yet')+`<button class="ms dly${dailyOn?' sel':''}" data-d="1"><i>${db?fmN(db):DAILY.label}</i><b>Daily contract</b><span>${MISSIONS[DAILY.mi].name} · ${DAILY.mods.map(m=>m[0]).join(', ')}</span></button>`+`<button class="ms run" data-r="1"><i>${runBest?'Best '+fmN(runBest):'No run yet'}</i><b>Run</b><span>Five random contracts, one life, an upgrade after each. Starts at once</span></button>`;
 $('dlist').innerHTML=DIFFS.map((d,i)=>`<button class="df${i===diff?' sel':''}" data-i="${i}">${d.n}</button>`).join('');
 $('mbrief').textContent=dailyOn?`Daily contract for ${DAILY.label}: ${MISSIONS[pick].name}, with ${DAILY.mods.map(m=>m[0]+' ('+m[1]+')').join(' and ')}. Difficulty is fixed at Regular and the score counts one and a half times. ${db?'Best today: '+fmN(db)+'. ':''}`+tk(MISSIONS[pick].brief):tk(MISSIONS[pick].brief)+' '+DIFFS[diff].n+': '+DIFFS[diff].d+(scores[pick+'-'+diff]?' Best score: '+fmN(scores[pick+'-'+diff])+'.':'');$('dlist').style.opacity=dailyOn?.35:1;
 const lk=!dailyOn&&!isOpen(pick);$('go').disabled=lk;$('mstory').textContent=dailyOn?'':MISSIONS[pick].story||'';if(lk)$('mbrief').textContent=pick===HOLDI?'Locked. Finish Last Stand to open the Holdout.':`Locked. Finish ${MISSIONS[ORDER[Math.max(0,ORDER.indexOf(pick)-1)]].name} first, or set Contracts to All open in Settings.`;kitUI();drawSketch();}
$('kit').onclick=e=>{if(e.target.closest('#kgall')){SET.gearAll=SET.gearAll?0:1;saveSet();kitUI();return;}const wt=e.target.closest('.kt');if(wt){if(!wt.disabled){attToggle(wt.dataset.g,wt.dataset.t);saveSet();kitUI();}return;}const wa=e.target.closest('.ka');if(wa){SET.arm=SET.arm||{};SET.arm[wa.dataset.q]=wa.dataset.a;saveSet();kitUI();return;}const b=e.target.closest('.kg');if(!b||b.disabled)return;const k=b.dataset.k;SET.kit=SET.kit||{};SET.kit[k]=SET.kit[k]===0?1:0;saveSet();kitUI();};
$('dlist').onclick=e=>{const b=e.target.closest('.df');if(!b)return;diff=+b.dataset.i;try{localStorage.setItem('dustline-diff3',diff);}catch(e){}menu();};
$('mlist').onclick=e=>{const b=e.target.closest('.ms');if(!b)return;if(b.dataset.r){runStart();return;}const d=!!b.dataset.d,ch=d!==dailyOn;dailyOn=d;pick=d?DAILY.mi:+b.dataset.i;menu();if(pick!==MI||ch)load(pick);};
function toMenu(){clearTimeout(resT);$('resume').textContent='Resume';RUN=null;$('again').hidden=false;stopAmb();state='menu';try{document.exitPointerLock();}catch(e){}$('pause').hidden=$('end').hidden=$('ctl').hidden=$('rec').hidden=true;$('menu').hidden=false;pick=MI;menu();}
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
$('go').onclick=()=>{if(!dailyOn&&!isOpen(pick))return;load(pick);play();};$('resume').onclick=play;
$('restart').onclick=$('again').onclick=()=>{if(RUN){toMenu();return;}load(MI);play();};$('erun').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!RUN)return;RUN.perks.push(b.dataset.p);load(RUN.list[RUN.i]);play();say(`Run: contract ${RUN.i+1} of ${RUN.list.length}. ${MS.name}`,4);};
$('next').onclick=()=>{load(MI===TRAIN?0:ORDER[ORDER.indexOf(MI)+1]);play();};$('quit').onclick=$('tomenu').onclick=toMenu;
$('snd').onclick=()=>{sndOn=!sndOn;if(master)master.gain.value=sndOn?1:0;$('snd').textContent='Sound: '+(sndOn?'on':'off');};$('kcb').onclick=()=>{kcOn=!kcOn;$('kcb').textContent='Kill cam and slow motion: '+(kcOn?'on':'off');};
addEventListener('mousemove',e=>{if(MOB)return;curX=e.clientX;curY=e.clientY;if(state!=='play'||kc||!(locked||fallback))return;const s=.0022*(camera.fov/70)*SET.sens;P.yaw-=e.movementX*s;P.pitch=Math.max(-1.35,Math.min(1.2,P.pitch-e.movementY*s*(SET.inv?-1:1)));});
cv.addEventListener('mousedown',e=>{if(state!=='play'||MOB)return;if(!locked){lock();if(!fallback)return;}if(kc){kc=null;return;}if(e.button===0){mDown=true;fire();}if(e.button===2&&W[P.w].zoom)P.scoped=true;});
addEventListener('mouseup',e=>{if(e.button===0)mDown=false;if(e.button===2&&P)P.scoped=false;});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();const z=W[P.w].zoom;if(state==='play'&&P.scoped&&z)P.zi=Math.max(0,Math.min(z.length-1,P.zi+(e.deltaY<0?1:-1)));},{passive:false});
addEventListener('keydown',e=>{if(bindWait){e.preventDefault();e.stopPropagation();const a=bindWait;bindWait=null;if(e.code!=='Escape')bindKey(a,e.code);keysUI();return;}
 if(['Space','Tab','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();const c=kmap(e.code);keys[c]=true;if(e.code==='ShiftRight'&&!REV.ShiftRight)keys.ShiftLeft=true;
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


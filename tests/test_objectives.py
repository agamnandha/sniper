"""Objective tasks (the document folder, cutting hostages free, arming charges, the case), the rope insertion and
extraction on hostage contracts, the burning flare, per-contract puddles and the Holdout wave gaps."""
import sys
from common import build_page,game,start,quit_contract,check
NEAR="const P=d.P;P.x=c.x+1.2;P.z=c.z+1;P.y=c.y||0;P.vx=P.vz=P.vy=0;P.hp=1e9;d.en.forEach(e=>{e.x=e.px=900;});d.jobClose();"
DOCS="""()=>{const d=__d,o={hint:d.CFG.chargeHint,n:d.charges.length,sets:[]};
  for(let k=0;k<d.charges.length;k++){const c=d.charges[k];"""+NEAR+"""d.jobOpen('docs',c);const J=d.JOB,D=c.doc,tmp=document.createElement('div'),txt=D.pages.map(h=>{tmp.innerHTML=h;return tmp.textContent;});
   // the words the brief asks for, taken from the task line, must pick out exactly one page
   const want=k===0?[D.task.replace('Photograph the staff record of ','')]:k===1?[D.task.replace('Photograph the manifest for consignment ','')]:[D.task.replace('Photograph the payment order to ','').replace(' that is stamped PAID',''),'PAID'];
   const match=txt.map((t,i)=>want.every(w=>t.includes(w))?i:-1).filter(i=>i>=0);
   const wrong=D.ans===1?2:1;while(J.i<wrong)d.jobKey('KeyD');d.jobKey('KeyF');const w=[J.lock>0,d.planted,J.end];d.jobKey('KeyF');const lk=d.planted;d.jobTick(1);
   let n=0;while(J.i!==D.ans&&n++<20)d.jobKey(J.i<D.ans?'KeyD':'KeyA');d.jobKey('KeyA');d.jobKey('KeyD');d.jobKey('KeyF');const e=J.end;for(let i=0;i<8;i++)d.jobTick(.1);
   o.sets.push({pages:D.pages.length,ans:D.ans,match,wrong:w,lk,end:e,open:!!d.JOB,planted:d.planted,done:c.done,hid:document.getElementById('job').hidden});}
  return o}"""
HELD="""()=>{const d=__d,c=d.charges[0],o={};"""+NEAR+"""d.jobOpen('docs',c);const x=P.x,z=P.z;d.keys.KeyW=true;for(let i=0;i<10;i++)d.updPlayer(.05);o.moved=Math.hypot(P.x-x,P.z-z);d.keys.KeyW=false;
  o.hint=document.querySelector('#hint span').textContent;d.jobKey('KeyD');d.jobKey('KeyD');o.i=d.JOB.i;d.jobKey('KeyS');o.closed=!d.JOB;d.jobOpen('docs',c);o.kept=d.JOB.i;
  P.hp=100;d.hurt(5);o.hit=!d.JOB;o.msg=document.getElementById('msg').textContent;P.hp=1e9;
  // walking away closes it; holding the key no longer completes anything, it only opens the task
  d.jobOpen('docs',c);P.x+=8;d.jobTick(.05);o.away=!d.JOB;P.x-=8;P.fPrev=false;d.keys.KeyF=true;for(let i=0;i<60;i++){d.updPlayer(.05);d.jobTick(.05);}o.hold=[!!d.JOB,d.planted,c.done];d.keys.KeyF=false;d.jobClose();return o}"""
CUT="""()=>{const d=__d,c=d.hostages[0],o={};"""+NEAR+"""d.updPlayer(.016);o.hint=document.querySelector('#hint span').textContent;d.jobOpen('cut',c);const J=d.JOB;o.N=J.C.N;
  J.x=J.z>.5?.05:.95;d.jobKey('KeyF');o.miss=[J.n,J.lock>0];d.jobTick(.6);const x0=J.x;d.jobTick(.1);o.sweeps=J.x!==x0;
  J.x=J.z;d.jobKey('KeyF');o.one=J.n;d.P.hp=100;d.hurt(5);d.P.hp=1e9;d.jobOpen('cut',c);const K=d.JOB;o.kept=K.n;
  K.x=K.z;d.jobKey('KeyF');K.x=K.z;d.jobKey('KeyF');o.end=K.end;for(let i=0;i<8;i++)d.jobTick(.1);o.freed=[d.freed,c.freed,!d.JOB];return o}"""
ARM="""()=>{const d=__d,c=d.charges[0],o={};"""+NEAR+"""d.jobOpen('arm',c);const J=d.JOB,go=i=>{while(J.c!==i)d.jobKey('KeyD');d.jobKey('KeyF');};o.seq=J.seq.slice().sort().join('');
  go(J.seq[0]);go(J.seq[1]);o.two=J.n;go(J.seq[3]);o.reset=[J.n,J.lock>0];d.jobTick(.7);for(const s of J.seq)go(s);o.end=J.end;for(let i=0;i<8;i++)d.jobTick(.1);o.done=[d.planted,c.done,c.m.visible,!d.JOB];return o}"""
CASE="""()=>{const d=__d,o={job:d.CFG.job,hint:d.CFG.chargeHint};d.charges.push({x:d.P.x+1,y:0,z:d.P.z,done:false,prog:0,m:{visible:false}});const c=d.charges[0];"""+NEAR+"""d.jobOpen(d.CFG.job,c);const J=d.JOB;o.N=J.C.N;
  J.x=J.z;d.jobKey('KeyF');J.x=J.z;d.jobKey('KeyF');for(let i=0;i<8;i++)d.jobTick(.1);o.done=[d.planted,c.done,!d.JOB];return o}"""
ROPE_IN="""()=>{const d=__d,P=d.P,o={quick:!d.ROPE};d.quick=false;d.ropeInit(d.MI);d.quick=true;const R=d.ROPE;if(!R)return o;o.top=+(P.y-R.gy).toFixed(1);o.hold=R.hold;o.label=d.CFG.exLabel;
  d.ropeTick(.016);o.heli=+(R.H.g.position.y-R.gy).toFixed(1);o.rope=[R.rope.visible,+R.rope.scale.y.toFixed(1)];o.hands=R.rig.visible;P.hp=100;d.hurt(40);o.safe=[P.hp,P.safe];P.hp=1e9;
  let t=0;const ys=[];while(R.mode==='in'&&t<12){d.ropeTick(.05);t+=.05;ys.push(P.y);}o.t=+t.toFixed(1);o.mono=ys.every((y,i)=>!i||y<=ys[i-1]+1e-6);o.land=[+(P.y-R.gy).toFixed(2),R.hold,R.mode,R.rig.visible];
  for(let i=0;i<200;i++)d.ropeTick(.05);o.gone=[R.mode,R.H.g.position.y<-100,R.rope.visible];
  // a fast slide takes less than half the time
  d.quick=false;d.ropeInit(d.MI);d.quick=true;const Q=d.ROPE;Q.fast=1;t=0;while(Q.mode==='in'&&t<12){d.ropeTick(.05);t+=.05;}o.fast=+t.toFixed(1);for(let i=0;i<200;i++)d.ropeTick(.05);return o}"""
ROPE_OUT="""()=>{const d=__d,P=d.P,R=d.ROPE,o={};d.en.forEach(e=>{if(e.alive)d.kill(e,false,{dir:new d.V3(0,0,1),part:'body'})});d.hostages.forEach(h=>{if(!h.freed)d.freeHost(h)});if(d.CFG.hold)d.CFG.hold.done=true;
  o.all=d.allDone();P.x=d.EX.x+.5;P.z=d.EX.z+.5;P.y=d.EX.y;P.vy=0;d.updPlayer(.016);o.atFlare=d.state;d.ropeTick(.05);o.called=[R.mode,R.called];d.updPlayer(.016);o.hint=document.querySelector('#hint span').textContent;
  P.x=d.EX.x+30;let t=0;while(R.mode!=='wait'&&t<20){d.ropeTick(.05);t+=.05;}o.wait=[R.mode,+t.toFixed(1),+Math.hypot(R.H.g.position.x-d.EX.x,R.H.g.position.z-d.EX.z).toFixed(1),+(R.H.g.position.y-d.EX.y).toFixed(0),+R.rope.scale.y.toFixed(0)];
  d.ropeTick(.05);o.far=[R.mode,d.state];P.x=d.EX.x+1;P.z=d.EX.z+1;P.y=d.EX.y;P.vy=0;d.ropeTick(.05);o.clip=[R.mode,R.hold,P.safe];
  t=0;let mid=0;while(d.state==='play'&&t<12){d.ropeTick(.05);t+=.05;if(Math.abs(t-2.5)<.03)mid=P.y-d.EX.y;}o.up=[d.state,+t.toFixed(1),mid>1&&mid<16,+(P.y-d.EX.y).toFixed(0),!document.getElementById('end').hidden];return o}"""
FLARE="""()=>{const d=__d,F=d.flare,o={has:!!F};if(!F)return o;for(let i=0;i<200;i++)d.updFlare(F,.05);o.at=[+(F.g.position.x-d.EX.x).toFixed(2),+(F.g.position.z-d.EX.z).toFixed(2)];o.smoke=F.sm.length;o.sparks=F.sk.length;
  o.top=Math.max(...F.sm.map(s=>s.position.y));o.seen=F.sm.filter(s=>s.material.opacity>.05).length;o.core=F.core.scale.x>0&&F.halo.material.opacity>0&&F.pool.material.opacity>0;o.night=F.n;
  const a=F.core.scale.x;let fl=false;for(let i=0;i<10;i++){d.updFlare(F,.03);if(Math.abs(F.core.scale.x-a)>.005)fl=true;}o.flicker=fl;return o}"""
WET="()=>({w:__d.VIS.S.sWet.value,pud:(()=>{let n=0;for(let x=-60;x<=60;x+=4)for(let z=-60;z<=60;z+=4)if(__d.pudAt(x,z))n++;return n})()})"
WAVES="""()=>{const d=__d,C=d.CFG,o={};d.P.hp=1e9;const nx=()=>{const m=/Next wave in (\\d+) s/.exec(C.warn());return m?+m[1]:-1};
  let t=0;while(!d.en.some(e=>e.alive&&e.wave)&&t<30){C.tick(.1);t+=.1;}o.first=+t.toFixed(1);o.gap=nx();
  d.en.forEach(e=>{if(e.alive&&e.wave)d.kill(e,false,{dir:new d.V3(0,0,1),part:'body'})});C.tick(.1);o.cleared=nx();
  t=0;while(!d.en.some(e=>e.alive&&e.wave)&&t<30){C.tick(.1);t+=.1;}o.next=+t.toFixed(1);return o}"""
def main():
    build_page();ok=True
    with game() as (pg,errs):
        start(pg,6,wait=1500);r=pg.evaluate(DOCS)
        ok&=check('Documents: each folder has seven pages and exactly one matches the brief, never the top page',r['n']==3 and all(s['pages']==7 and s['match']==[s['ans']] and s['ans']>0 for s in r['sets']),r)
        ok&=check('Documents: a wrong page locks the camera for a moment and counts for nothing',all(s['wrong'][0] and s['wrong'][2]==0 and s['lk']==s['wrong'][1] for s in r['sets']) and [s['wrong'][1] for s in r['sets']]==[0,1,2],r['sets'])
        ok&=check('Documents: photographing the right page completes the folder and closes the task',[s['planted'] for s in r['sets']]==[1,2,3] and all(s['done'] and not s['open'] and s['hid'] and s['end']>0 for s in r['sets']) and 'Press F' in r['hint'],r)
        quit_contract(pg);start(pg,6,wait=1500);r=pg.evaluate(HELD)
        ok&=check('Tasks: the player cannot walk while one is open and the prompt is hidden',r['moved']<.01 and r['hint']=='',r)
        ok&=check('Tasks: stepping back closes it and the page reached is kept',r['i']==2 and r['closed'] and r['kept']==2,r)
        ok&=check('Tasks: taking a hit or walking away closes it',r['hit'] and r['msg']=='Interrupted' and r['away'],r)
        ok&=check('Tasks: holding the key only opens the task and completes nothing',r['hold']==[True,0,False],r);quit_contract(pg)
        start(pg,0,wait=1500);r=pg.evaluate(CUT)
        ok&=check('Hostages: the prompt asks for a press, and the task has three strands under a moving blade','Press F to cut' in r['hint'] and r['N']==3 and r['sweeps'],r)
        ok&=check('Hostages: a miss cuts nothing, a cut strand is kept after an interruption, and the third cut frees the hostage',r['miss']==[0,True] and r['one']==1 and r['kept']==1 and r['end']>0 and r['freed']==[1,True,True],r)
        rp=pg.evaluate(ROPE_IN)
        ok&=check('Rope: the player starts 17 m up under a hovering helicopter, hands on the rope, and cannot be hurt',rp['top']==17 and rp['hold'] and rp['heli']>19 and rp['rope'][0] and rp['rope'][1]>19 and rp['hands'] and rp['safe'][0]==100 and 'rope' in rp['label'],rp)
        ok&=check('Rope: the slide only goes down, lands on the start and hands control back',rp['mono'] and rp['land'][0]==0 and rp['land'][1] is False and rp['land'][2]=='away' and not rp['land'][3] and 3<rp['t']<5.5,rp)
        ok&=check('Rope: the helicopter leaves afterwards, and a fast slide takes less than half as long',rp['gone']==['idle',True,False] and rp['fast']<rp['t']*.6,rp)
        ro=pg.evaluate(ROPE_OUT)
        ok&=check('Rope: with the work done the flare no longer ends the contract at once; the helicopter is called in',ro['all'] and ro['atFlare']=='play' and ro['called']==['come',1] and 'helicopter' in ro['hint'].lower(),ro)
        ok&=check('Rope: the helicopter hovers over the flare and lowers a rope to the ground',ro['wait'][0]=='wait' and ro['wait'][1]<12 and ro['wait'][2]<1 and 18<=ro['wait'][3]<=21 and ro['wait'][4]>=19 and ro['far']==['wait','play'],ro)
        ok&=check('Rope: walking to it clips on, lifts the player out and ends the contract as a win',ro['clip']==['up',True,True] and ro['up'][0]=='end' and 3<ro['up'][1]<6 and ro['up'][2] and ro['up'][3]>=16,ro);quit_contract(pg)
        start(pg,1,wait=1500);r=pg.evaluate(ARM);rp=pg.evaluate("()=>{const d=__d;d.quick=false;d.ropeInit(d.MI);d.quick=true;return !!d.ROPE}")
        ok&=check('Charges: four switches, a wrong one resets the order, the right order arms the charge',r['seq']=='0123' and r['two']==2 and r['reset']==[0,True] and r['end']>0 and r['done']==[1,True,True,True],r)
        ok&=check('Rope: contracts without hostages start and end on foot as before',rp is False,rp)
        f=pg.evaluate(FLARE);w=pg.evaluate(WET)
        ok&=check('Flare: a stick at the exit with a flickering tip, a ground glow, sparks and smoke that climbs past 12 m',f['has'] and abs(f['at'][0])<.01 and abs(f['at'][1])<.01 and f['smoke']>=20 and f['sparks']>=6 and f['top']>12 and f['seen']>=10 and f['core'] and f['flicker'] and f['night'],f)
        ok&=check('Puddles: Lamplight keeps a few',0<w['w']<=.12 and w['pud']>0,w);quit_contract(pg)
        start(pg,2,wait=1500);w=pg.evaluate(WET);ok&=check('Puddles: Narrow Road has none',w['w']==0 and w['pud']==0,w);quit_contract(pg)
        start(pg,5,wait=1500);w=pg.evaluate(WET);ok&=check('Puddles: Dead Calm is as wet as before',abs(w['w']-.13)<1e-6 and w['pud']>0,w);quit_contract(pg)
        start(pg,7,wait=1500);f=pg.evaluate(FLARE);ok&=check('Flare: none on a contract with no exit',not f['has'],f);quit_contract(pg)
        start(pg,17,wait=1500);r=pg.evaluate(CASE)
        ok&=check('The case: two latches under a moving pick, then it is yours',r['job']=='case' and r['N']==2 and r['done']==[1,True,True] and 'Press F' in r['hint'],r);quit_contract(pg)
        start(pg,11,wait=1500);r=pg.evaluate(WAVES)
        ok&=check('Holdout: the next wave is at most 22 s away, and 3 s or less once a wave is cleared',0<r['gap']<=22 and 0<=r['cleared']<=3 and r['next']<=3.1,r);quit_contract(pg)
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e],errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

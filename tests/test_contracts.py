"""The action contracts run start to finish: Gauntlet (blocks wake, barrage advances, hold, helicopter, board),
Roofline (alarm on the first charge, reinforcements, helicopter after the third charge, board), Border Run (chasers
arrive, wreck the truck if ignored, go down when shot, border reached) and Cut Off (driving, ramming, stopping the
courier, taking the case). The player is moved by hand."""
import sys
from common import build_page,game,start,quit_contract,check
STEP="""(a)=>{const d=__d,S=d.CFG.st,P=d.P;P.hp=1e9;if(a.pre)eval(a.pre);if(a.z!==undefined){P.x=a.x||0;P.z=a.z;P.y=a.y||0;P.vx=P.vz=P.vy=0;}
  for(let i=0;i<a.n&&d.state==='play';i++){d.tNow=d.tNow+.05;d.CFG.tick(.05);d.en.forEach(e=>d.updEnemy(e,.05));d.squad(.05);d.updGrenades(.05);}
  return {t:S.t,st:S.st,bz:S.bz,act:(S.act||[]).join(''),loud:S.loud,hp:S.hp,hold:S.hold.done,alive:d.en.filter(e=>e.alive).length,total:d.en.length,kills:d.stats.kills,state:d.state}}"""
CHASE="""(a)=>{const d=__d,S=d.CFG.st,P=d.P;window.__base=window.__base||d.solids.length;for(let i=0;i<a.n&&d.state==='play';i++){P.hp=1e9;if(a.pre)eval(a.pre);d.tNow=d.tNow+.05;d.CFG.tick(.05);d.en.forEach(e=>d.updEnemy(e,.05));d.updPlayer(.05);}
  return {t:S.t,hp:S.hp,down:S.down,yaw:P.yaw,ch:d.CFG.ch.map(c=>c.k),state:d.state,solids:d.solids.length,base:window.__base}}"""
DRIVE="""(a)=>{const d=__d,S=d.CFG.st,P=d.P,x0=P.x,z0=P.z,y0=P.yaw;P.hp=1e9;if(a.pre0)eval(a.pre0);for(const k of ['KeyW','KeyS','KeyA','KeyD'])d.keys[k]=(a.keys||'').includes(k[3]);
  for(let i=0;i<a.n&&d.state==='play';i++){P.hp=1e9;d.tNow=d.tNow+.05;if(a.tick)d.CFG.tick(.05);d.en.forEach(e=>d.updEnemy(e,.05));d.updPlayer(.05);}for(const k of ['KeyW','KeyS','KeyA','KeyD'])d.keys[k]=false;const C=d.CFG.car;
  return {car:!!P.car,v:P.car?P.car.v:0,moved:Math.hypot(P.x-x0,P.z-z0),dyaw:P.yaw-y0,stuck:d.blocked(P.x,P.z,0,.35),parked:d.rides.every(r=>r===P.car||!!r.box),seg:S.seg,esc:d.CFG.esc.map(b=>Math.hypot(b.x-C.x,b.z-C.z)),hp:C.hp,stop:S.stop,charges:d.charges.length,state:d.state}}"""
END="()=>[__d.state,document.getElementById('etitle').textContent]"
def main():
    build_page();ok=True
    with game() as (pg,errs):
        start(pg,14)
        r=pg.evaluate(STEP,{'n':400});ok&=check('Gauntlet: first block wakes, barrage has started',r['act'][0]=='1' and r['bz']<178,r)
        for z in (112,60,2,-40): r=pg.evaluate(STEP,{'n':200,'z':z})
        ok&=check('Gauntlet: all four blocks woke',r['act']=='1111',r)
        r=pg.evaluate(STEP,{'n':700,'z':-100,'x':6});ok&=check('Gauntlet: helicopter lands after the hold',r['st']==1 and r['hold'],r)
        ok&=check('Gauntlet: the barrage is not credited as the player\'s kills',r['kills']==0,r)
        pg.evaluate(STEP,{'n':2,'z':-121,'x':1});pg.wait_for_timeout(1500);e=pg.evaluate(END);ok&=check('Gauntlet: boarding ends the contract as a win',e==['end','Mission complete'],e);quit_contract(pg)
        start(pg,15)
        r=pg.evaluate(STEP,{'n':200});ok&=check('Roofline: quiet until something happens',not r['loud'],r)
        r=pg.evaluate(STEP,{'n':300,'pre':"const c=d.charges[0];c.done=true;d.planted=1;"});ok&=check('Roofline: first charge raises the alarm',r['loud']==1,r)
        r=pg.evaluate(STEP,{'n':560,'pre':"d.charges.forEach(c=>c.done=true);d.planted=3;"});ok&=check('Roofline: helicopter lands after the third charge',r['hp']==3 and r['hold'],r)
        pg.evaluate(STEP,{'n':2,'pre':"P.x=d.EX.x+2;P.z=d.EX.z+2;P.y=d.EX.y;P.vy=0;"});pg.wait_for_timeout(1500);e=pg.evaluate(END);ok&=check('Roofline: boarding ends the contract as a win',e==['end','Mission complete'],e)
        quit_contract(pg);start(pg,16)
        r=pg.evaluate(CHASE,{'n':700});ok&=check('Border Run: chasers arrive and the truck takes damage when nothing is shot',len(r['ch'])>=3 and r['hp']<100 and r['yaw']>3,r)
        r=pg.evaluate(CHASE,{'n':900});ok&=check('Border Run: the truck is wrecked if they are left alone',r['state']=='end' and r['hp']<=0,r);quit_contract(pg)
        start(pg,16);r=pg.evaluate(CHASE,{'n':1500,'pre':"d.CFG.ch.forEach(c=>{if(c.t>4&&!c.dead&&c.k!=='car')c.hp=0;if(c.t>4&&c.k==='car'&&c.crew[0].alive)d.kill(c.crew[0],true);});"})
        ok&=check('Border Run: bikes and helicopters go down, a car stops when its driver dies',r['down']>=5 and r['hp']>50,r)
        r=pg.evaluate(CHASE,{'n':3000,'pre':"d.CFG.ch.forEach(c=>{if(c.t>4&&!c.dead)c.hp=0;});"});pg.wait_for_timeout(1500);e=pg.evaluate(END)
        ok&=check('Border Run: reaching the border ends the contract as a win',e==['end','Mission complete'] and r['solids']==r['base'],[e,r])
        quit_contract(pg);start(pg,17)
        r=pg.evaluate(DRIVE,{'n':60,'keys':'W','pre0':"d.rideIn(d.rides[1]);"});ok&=check('Cut Off: the motorbike drives off under throttle',r['car'] and r['v']>15 and r['moved']>20,r)
        r=pg.evaluate(DRIVE,{'n':20,'keys':'WA'});ok&=check('Cut Off: steering turns the vehicle and the view with it',abs(r['dyaw'])>.3,r)
        r=pg.evaluate(DRIVE,{'n':60,'keys':'S'});r=pg.evaluate(DRIVE,{'n':4,'pre0':"P.car.v=0;d.rideOut();"});ok&=check('Cut Off: getting out leaves the player on clear ground and parks the vehicle',not r['car'] and not r['stuck'] and r['parked'],r)
        r=pg.evaluate(DRIVE,{'n':500,'tick':1});ok&=check('Cut Off: the courier follows the track with both outriders',r['seg']>=1 and all(x<14 for x in r['esc']),r)
        r=pg.evaluate(DRIVE,{'n':6,'tick':1,'pre0':"const j=d.rides[0],C=d.CFG.car;P.x=j.x+3;P.z=j.z;d.rideIn(j);j.x=C.x+1.5;j.z=C.z+1;j.v=12;"});ok&=check('Cut Off: ramming damages the car',r['hp']<420,r)
        r=pg.evaluate(DRIVE,{'n':120,'tick':1,'pre0':"P.car.v=0;d.rideOut();d.kill(d.CFG.car.crew[0],true);"});ok&=check('Cut Off: the car stops when the driver is shot and the case can be taken',r['stop']==1 and r['charges']==1,r)
        r=pg.evaluate(DRIVE,{'n':10,'tick':1,'pre0':"d.charges[0].done=true;d.planted=1;"});pg.evaluate(DRIVE,{'n':3,'pre0':"P.x=d.EX.x+1;P.z=d.EX.z+1;P.y=0;P.vx=P.vz=0;"});pg.wait_for_timeout(1500);e=pg.evaluate(END)
        ok&=check('Cut Off: bringing the case to the flare wins',e==['end','Mission complete'],e);quit_contract(pg)
        start(pg,17);r=pg.evaluate(DRIVE,{'n':2900,'tick':1});pg.wait_for_timeout(1200);e=pg.evaluate(END);ok&=check('Cut Off: the contract fails if the courier reaches the helicopter',e==['end','Mission failed'],[e,r])
        ok&=check('no page errors',not errs,errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

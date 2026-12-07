"""The two action contracts run start to finish: Gauntlet (blocks wake, barrage advances, hold, helicopter, board) and
Roofline (alarm on the first charge, reinforcements, helicopter after the third charge, board). The player is moved by hand."""
import sys
from common import build_page,game,start,quit_contract,check
STEP="""(a)=>{const d=__d,S=d.CFG.st,P=d.P;P.hp=1e9;if(a.pre)eval(a.pre);if(a.z!==undefined){P.x=a.x||0;P.z=a.z;P.y=a.y||0;P.vx=P.vz=P.vy=0;}
  for(let i=0;i<a.n&&d.state==='play';i++){d.tNow=d.tNow+.05;d.CFG.tick(.05);d.en.forEach(e=>d.updEnemy(e,.05));d.squad(.05);d.updGrenades(.05);}
  return {t:S.t,st:S.st,bz:S.bz,act:(S.act||[]).join(''),loud:S.loud,hp:S.hp,hold:S.hold.done,alive:d.en.filter(e=>e.alive).length,total:d.en.length,kills:d.stats.kills,state:d.state}}"""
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
        ok&=check('no page errors',not errs,errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

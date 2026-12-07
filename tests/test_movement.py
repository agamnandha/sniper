"""Climbing. A second press of jump mantles ledges up to about 2.7 m and nothing higher; a leap across an alley catches the far roof."""
import sys
from common import build_page,game,start,quit_contract,check
LEAP="""([x,y,z,yaw,edge,axis,sprint,mode])=>{const d=__d,P=d.P,dt=1/60;P.x=x;P.y=y;P.z=z;P.gy=y;P.vy=0;P.vx=P.vz=0;P.yaw=yaw;P.mt=null;P.mq=0;P.slide=0;P.crouch=false;d.keys.KeyW=true;d.keys.ShiftLeft=!!sprint;let j=0,tj=0,m0=d.stats.mantle||0,top=y;
  for(let i=0;i<260;i++){d.tNow=d.tNow+dt;d.updPlayer(dt);top=Math.max(top,d.floorAt(P.x,P.z,P.y+.1));const v=axis==='z'?P.z:P.x,past=edge.dir<0?v<edge.at:v>edge.at;
    if(j===0&&past){d.jump();j=1;tj=i;}else if(j===1&&(mode==='early'?i-tj>=4:mode==='late'?P.vy<-1:P.vy<3)){d.jump();j=2;}}
  d.keys.KeyW=false;d.keys.ShiftLeft=false;return {mantles:(d.stats.mantle||0)-m0,top:+top.toFixed(2)}}"""
def main():
    build_page();ok=True
    with game() as (pg,errs):
        start(pg,10)   # training course: walls of known height
        def dbl(x,z,yaw=0):
            pg.evaluate("([x,z,yaw])=>{const P=__d.P;P.x=x;P.z=z;P.y=0;P.vy=0;P.vx=P.vz=0;P.yaw=yaw;P.mt=null;P.gy=0;P.jT=-9;P.mq=0}",[x,z,yaw])
            return pg.evaluate("()=>{const d=__d,P=d.P,dt=1/60;d.jump();for(let i=0;i<14;i++){d.tNow=d.tNow+dt;d.updPlayer(dt);}d.jump();for(let i=0;i<120;i++){d.tNow=d.tNow+dt;d.updPlayer(dt);}return +P.y.toFixed(2)}")
        ok&=check('2.0 m wall is climbed',dbl(0,37.4)==2.0)
        ok&=check('1.2 m crate is climbed',abs(dbl(33.5,13.2)-1.2)<.01)
        ok&=check('6 m cliff is not',dbl(0,-134.9)==0)
        ok&=check('open ground: just a jump',dbl(5,20)==0)
        ok&=check('facing away from the wall: no climb',dbl(0,37.4,3.1416)==0)
        quit_contract(pg)
        start(pg,15)   # rooftops
        pg.evaluate("()=>{const d=__d;d.en.forEach(e=>{if(e.alive){e.alive=false;e.gone=true;e.g.visible=false;}});d.P.hp=1e9}")
        for label,args,want in [('leap up 1.0 m',[0,3.6,86,0,{'at':79.7,'dir':-1},'z',True,'mid'],4.6),('leap up 2.2 m and catch the edge',[0,6.2,50,0,{'at':37.3,'dir':-1},'z',True,'mid'],8.4),
                                ('second press early still catches',[0,6.2,50,0,{'at':37.3,'dir':-1},'z',True,'early'],8.4),('second press late still catches',[0,6.2,50,0,{'at':37.3,'dir':-1},'z',True,'late'],8.4),
                                ('walking pace also makes it',[0,6.2,50,0,{'at':37.2,'dir':-1},'z',False,'mid'],8.4),('2.6 m up to the pad roof',[-18,6.4,-64.4,-1.5708,{'at':-14.9,'dir':1},'x',True,'mid'],9.0)]:
            r=pg.evaluate(LEAP,args);ok&=check(label,r['top']>=want-.01,r)
        ok&=check('no page errors',not errs,errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

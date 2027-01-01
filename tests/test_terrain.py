"""Raised starts: the walkable hill and the way up it, and watch towers that cannot be walked through."""
import sys
from common import build_page,game,start,quit_contract,check
# walk the player in a straight line with the forward key held, and report where he ends up
WALK="""([x,z,tx,tz,n])=>{const d=__d,P=d.P;P.hp=1e9;P.x=x;P.z=z;P.y=d.floorAt(x,z,40);P.vy=0;P.vx=P.vz=0;P.yaw=Math.atan2(-(tx-x),-(tz-z));P.pitch=0;P.crouch=false;P.scoped=false;
  d.keys.KeyW=true;let air=0,top=P.y;for(let i=0;i<n;i++){d.updPlayer(1/60);if(P.y-d.floorAt(P.x,P.z,P.y+.3)>.5)air++;top=Math.max(top,P.y);}d.keys.KeyW=false;return {x:P.x,y:P.y,z:P.z,air,top,left:Math.hypot(P.x-tx,P.z-tz)};}"""
HILL="""()=>{const d=__d,H=d.HILL,s=H.sp[0],b=H.b;return {h:b.top,sp:[s.x,s.z,s.dx,s.dz,s.run],box:[b.x0,b.x1,b.z0,b.z1],steps:d.boxes.filter(q=>q.top<b.top&&q.top>.2&&q.x1-q.x0<4&&q.z1-q.z0<1&&q.x0>s.x-6&&q.x1<s.x+6&&q.z0>s.z-2&&q.z1<s.z+s.run+2).length,
  foot:{x:s.x-s.dx*3,y:0,z:s.z-s.dz*3},start:d.CFG.start}}"""
TOWER="""()=>{const d=__d,t=d.boxes.filter(b=>b.top===7.8&&Math.abs((b.x1-b.x0)-3.8)<.01).map(b=>[(b.x0+b.x1)/2,(b.z0+b.z1)/2]);const [x,z]=t[0];
  return {n:t.length,at:[x,z],inside:d.blocked(x,z,0,.4),beside:d.blocked(x+4,z,0,.4),deck:d.floorAt(x,z,8.4),round:!!d.findPath({x:x-8,y:0,z},{x:x+8,y:0,z})}}"""
def main():
    build_page();ok=True
    with game() as (pg,errs):
        for mi,name in((0,'Quiet Harvest'),(1,'Lamplight'),(2,'Narrow Road'),(6,'Blackout'),(7,'Overwatch'),(12,'Crosswind'),(22,'Avalanche')):
            start(pg,mi,wait=1500);h=pg.evaluate(HILL);sx,sz,dx,dz,run=h['sp'];top=[sx+dx*(run+4),sz+dz*(run+4)];foot=[sx-dx*4,sz-dz*4]
            up=pg.evaluate(WALK,[foot[0],foot[1],top[0],top[1],int((run+8)/4.2*60)+200])
            ok&=check(f'{name}: no staircase, and the way up is walked from the bottom to the top',h['steps']==0 and abs(up['y']-h['h'])<.1 and up['air']<=3,[h['steps'],up])
            dn=pg.evaluate(WALK,[top[0],top[1],foot[0]-dx*4,foot[1]-dz*4,int((run+12)/4.2*60)+200])
            ok&=check(f'{name}: walking back down keeps the feet on the ground',dn['y']<.15 and dn['air']<=3,dn)
            r=pg.evaluate("([a,b])=>({walk:__d.canWalk(a,{x:b.x,y:b.y,z:b.z}),path:!!__d.findPath(a,{x:b.x,y:b.y,z:b.z})})",[h['foot'],h['start']])
            ok&=check(f'{name}: guards can find a route from the ground to the start point',r['path'],r)
            if mi==0:
                # straight up the open face of the hill, away from the prepared way up
                x0,x1,z0,z1=h['box'];side=pg.evaluate(WALK,[x0-16,(z0+z1)/2+8,x0+10,(z0+z1)/2+8,900])
                ok&=check('Quiet Harvest: the open face of the hill can be climbed too',abs(side['y']-h['h'])<.1,side)
                t=pg.evaluate(TOWER);ok&=check('Watch tower: its footprint is solid, the deck still holds a guard and the ground route goes round it',t['n']==4 and t['inside'] and not t['beside'] and abs(t['deck']-8.2)<.01 and t['round'],t)
                w=pg.evaluate(WALK,[t['at'][0]-7,t['at'][1],t['at'][0]+7,t['at'][1],240]);ok&=check('Watch tower: the player cannot walk through it',w['x']<t['at'][0]-1.8,w)
            quit_contract(pg)
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e],errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

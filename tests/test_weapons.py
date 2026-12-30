"""Loadout: each weapon can be picked on the contract screen, loads with its own magazine, and kills a guard at ten metres."""
import sys
from common import build_page,game,quit_contract,check
AIM="""(w)=>{const d=__d,P=d.P;P.hp=1e9;d.CFG.st.bz=178;d.CFG.st.t=3;const e=d.en.filter(e=>e.alive&&e.y<1&&!e.heavy).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];
  for(let r=8;r<20;r++){let ok=false;for(let a=0;a<6.3;a+=.4){const x=e.x+Math.cos(a)*r,z=e.z+Math.sin(a)*r;if(!d.blocked(x,z,0,.6)&&d.floorAt(x,z,0)===0){P.x=x;P.z=z;P.y=0;ok=true;break;}}if(ok)break;}
  P.vx=P.vz=0;const dx=e.x-P.x,dz=e.z-P.z,L=Math.hypot(dx,dz);P.yaw=Math.atan2(-dx,-dz);P.pitch=Math.atan2(e.y+1.15-(P.y+1.62),L);P.w=w;P.bolt=0;P.reload=0;e.static=true;e.state='patrol';return [d.W[w].n,P.am[w]]}"""
def main():
    build_page();ok=True
    with game(1000,760) as (pg,errs):
        pg.dispatch_event('.ms[data-i="14"]','click')
        for long_gun,close_gun,slot,name,mag in [('rifle','carb',0,'Long rifle',5),('dmr','carb',0,'Marksman rifle',10),('rifle','carb',1,'Carbine',20),('rifle','shot',1,'Shotgun',6),('rifle','lmg',1,'Machine gun',60)]:
            pg.dispatch_event('.ka[data-q="0"][data-a="%s"]'%long_gun,'click');pg.dispatch_event('.ka[data-q="1"][data-a="%s"]'%close_gun,'click');pg.dispatch_event('#go','click');pg.wait_for_timeout(1200)
            got=pg.evaluate(AIM,slot);pg.wait_for_timeout(400)
            for _ in range(3): pg.evaluate("()=>{const d=__d;d.P.bolt=0;d.fire()}");pg.wait_for_timeout(200)
            pg.wait_for_timeout(300);k=pg.evaluate("()=>__d.stats.kills")
            ok&=check('%s: picked, %d in the magazine, kills'%(name,mag),got==[name,mag] and k>=1,(got,k));quit_contract(pg)
        ok&=check('no page errors',not errs,errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

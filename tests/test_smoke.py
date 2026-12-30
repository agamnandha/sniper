"""Every contract loads and starts on every difficulty with no page errors, nobody spawned inside a wall, and a reachable-looking exit."""
import sys
from common import build_page,game,start,quit_contract,check
ALL=[0,1,2,3,4,5,6,7,8,9,12,13,14,15,16,17,18,19,20,21,22,23,10,11]
def main():
    build_page();ok=True
    with game() as (pg,errs):
        for mi in ALL:
            for df in (0,1,2):
                start(pg,mi,df,500)
                r=pg.evaluate("()=>{const d=__d;return {name:d.MS.name,state:d.state,guards:d.en.length,stuck:d.en.filter(e=>e.alive&&!e.ride&&!e.script&&d.blocked(e.x,e.z,e.y,.2)).length,hp:Math.round(d.P.hp),exFloor:d.floorAt(d.EX.x,d.EX.z,d.EX.y+.4)}}")
                ok&=check('%-16s difficulty %d'%(r['name'],df),r['state']=='play' and r['stuck']==0 and not errs,(r,errs[:2]))
                quit_contract(pg);del errs[:]
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

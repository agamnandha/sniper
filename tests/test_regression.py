"""Guard behaviour baseline. Each of the nine original contracts still in the game is stepped for twelve simulated seconds with the player untouched;
the contract must still be running and hold the same number of guards as the recorded baseline. A change here means guard code
or a map changed behaviour, on purpose or not. Last Stand spawns on a timer and may differ by one."""
import sys
from common import build_page,game,start,quit_contract,check
BASE={0:'p11',1:'p10',2:'p9',3:'p11',5:'p14',6:'p13',7:'p0',8:'p2',9:'p16'}
STEP="()=>{const d=window.__d;d.P.hp=1e9;for(let i=0;i<240&&d.state==='play';i++){if(d.CFG.tick)d.CFG.tick(.05);d.en.forEach(e=>d.updEnemy(e,.05));d.updPlayer(.05);}return d.state[0]+d.en.length}"
def main():
    build_page();ok=True
    with game(900,600) as (pg,errs):
        for df in (0,1,2):
            row=[]
            for mi in BASE:
                start(pg,mi,df,500);row.append(pg.evaluate(STEP));quit_contract(pg)
            same=all(a==BASE[mi] or (mi==8 and a[0]=='p' and abs(int(a[1:])-int(BASE[mi][1:]))<=1) for mi,a in zip(BASE,row))
            ok&=check('difficulty %d matches the baseline'%df,same and not errs,(row,errs[:2]))
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

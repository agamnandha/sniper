"""Mouse lock. The browser's lock is replaced by a stand-in that follows Chrome's rule: after the player leaves the lock with
Esc, any new request inside 1.25 seconds is refused, even from a click. Play must never continue with a loose cursor once
the browser has shown it can lock; free-cursor aiming is only for browsers that never grant a lock at all."""
import sys
from common import build_page,game,start,quit_contract,check
FAKE="""(mode)=>{const cv=__d.renderer.domElement,L=window.__pl={el:null,mode,esc:-1e9,calls:0,refused:0};
 Object.defineProperty(document,'pointerLockElement',{get:()=>L.el,configurable:true});
 const ev=n=>document.dispatchEvent(new Event(n));
 cv.requestPointerLock=()=>{L.calls++;const no=L.mode==='never'||L.mode==='refuse'||performance.now()-L.esc<1250;
  if(no){L.refused++;ev('pointerlockerror');return Promise.reject(new DOMException('The user has exited the lock before this request was completed.','SecurityError'));}
  L.el=cv;ev('pointerlockchange');return Promise.resolve();};
 document.exitPointerLock=()=>{if(L.el){L.el=null;ev('pointerlockchange');}};
 L.userEsc=()=>{L.el=null;L.esc=performance.now();ev('pointerlockchange');};}"""
ST="()=>({state:__d.state,locked:__d.locked,fallback:__d.fallback,pause:!document.getElementById('pause').hidden,refused:__pl.refused})"
def main():
    build_page();ok=True
    with game(900,600) as (pg,errs):
        pg.evaluate("()=>{__d.SET.gfx=0;__d.applyGfx()}");pg.evaluate(FAKE,'chrome');start(pg,0,wait=600);r=pg.evaluate(ST)
        ok&=check('Deploy locks the mouse and starts play',r['state']=='play' and r['locked'] and not r['fallback'],r)
        m,r=pg.evaluate("()=>{const st="+ST+";__pl.userEsc();const m=st();document.getElementById('resume').click();return [m,st()]}")
        ok&=check('Esc leaves the lock and pauses',m['state']=='pause' and m['pause'] and not m['locked'],m)
        ok&=check('Resume straight after Esc waits on the pause screen, never plays with a loose cursor',r['state']=='pause' and r['pause'] and not r['fallback'] and r['refused']==0,r)
        pg.wait_for_timeout(1900);r=pg.evaluate(ST)
        ok&=check('It locks and resumes by itself once the browser allows it',r['state']=='play' and r['locked'] and not r['fallback'],r)
        pg.evaluate("()=>{__pl.userEsc()}");pg.wait_for_timeout(1600);r=pg.evaluate("()=>{__pl.mode='refuse';document.getElementById('resume').click();return ("+ST+")()}")
        ok&=check('A refused lock later on holds on the pause screen instead of freeing the cursor',r['state']=='pause' and r['pause'] and not r['fallback'] and r['refused']>=1,r)
        r=pg.evaluate("()=>{__pl.mode='chrome';document.getElementById('resume').click();return ("+ST+")()}")
        ok&=check('The next click on Resume locks and plays',r['state']=='play' and r['locked'],r);quit_contract(pg)
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e and 'SecurityError' not in e],errs[:3])
    with game(900,600) as (pg,errs):
        pg.evaluate("()=>{__d.SET.gfx=0;__d.applyGfx()}");pg.evaluate(FAKE,'never');start(pg,0,wait=600);r=pg.evaluate(ST)
        ok&=check('A browser that never grants a lock still plays, with free-cursor aiming',r['state']=='play' and r['fallback'] and not r['locked'],r);quit_contract(pg)
    sys.exit(0 if ok else 1)
if __name__=='__main__': main()

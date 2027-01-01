"""Destruction, gadgets, the weapon workshop and run mode."""
import sys
from common import build_page,game,start,quit_contract,check
CRATE="""()=>{const d=__d,V3=d.V3,cr=d.solids.find(o=>o.userData.mt==='wood'&&o.geometry.parameters.width===1.2&&o.position.y<1);
  const mk=(dmg,wi)=>({p:new V3(cr.position.x-3,cr.position.y,cr.position.z),v:new V3(300,0,0),dmg,wi,t:0,m:{geometry:{setFromPoints(){},dispose(){}}}});
  const run=b=>{d.bullets.length=0;d.bullets.push(b);let n=0;while(d.bullets.length&&n<12){d.updBullets(.004);n++;}return {x:b.p.x-cr.position.x,pen:b.pen||0,dmg:b.dmg,gone:!!cr.userData.gone};};
  const s0=d.solids.length;return {carb:run(mk(50,1)),rifle:run(mk(100,0)),rifle2:run(mk(100,0)),ds:d.solids.length-s0}}"""
DRUM="""()=>{const d=__d,dr=d.drums[0],near=d.drums.filter(q=>q!==dr&&Math.hypot(q.x-dr.x,q.z-dr.z)<6.5).length;d.P.hp=1e9;d.impact({dmg:50,wi:1,v:new d.V3(1,0,0)},{object:dr.m,point:new d.V3(dr.x,.6,dr.z)});
  const fuse=dr.fuse-d.tNow;for(let i=0;i<200;i++){d.tNow+=.05;d.updBoom(.05);}return {fuse,dead:dr.dead,near,deadAll:d.drums.filter(q=>q.dead).length}}"""
GEAR="""()=>{const d=__d,P=d.P,o={};P.hp=1e9;P.safe=true;const cv=document.querySelector('canvas');d.toggleNV();o.nv=[d.NV,cv.style.filter.includes('hue-rotate')];d.toggleNV();o.nvOff=!cv.style.filter.includes('hue-rotate');
  const e=d.en.filter(e=>e.alive)[0];d.toggleTH();P.w=0;P.scoped=true;d.updGear(.02);let hot=0;e.g.traverse(q=>{if(q.isMesh&&q.material===d.thMat)hot++;});o.hot=hot;P.scoped=false;d.updGear(.02);let left=0;d.en.forEach(g=>g.g.traverse(q=>{if(q.isMesh&&q.material===d.thMat)left++;}));o.left=left;d.toggleTH();
  d.droneToggle();o.drone=d.DR.on;const x0=P.x,z0=P.z,p0=d.DR.p.clone();d.keys.KeyW=true;for(let i=0;i<40;i++){d.tNow+=.05;d.updPlayer(.05);}d.keys.KeyW=false;o.flew=d.DR.p.distanceTo(p0);o.still=Math.hypot(P.x-x0,P.z-z0);
  const t=d.en.filter(g=>g.alive&&!g.spotted)[0];d.DR.p.set(t.x+6,t.y+9,t.z+6);d.DR.alt=d.DR.p.y;const ex=t.x-d.DR.p.x,ey=t.y+1.2-d.DR.p.y,ez=t.z-d.DR.p.z;P.yaw=Math.atan2(-ex,-ez);P.pitch=Math.atan2(ey,Math.hypot(ex,ez));d.updPlayer(.02);o.tagged=t.spotted;d.droneToggle();o.back=!d.DR.on;
  P.yaw=0;P.pitch=0;d.placeTrip();const tr=d.trips[0],v=d.en.filter(g=>g.alive)[0];P.x+=30;v.x=tr.x+.5;v.z=tr.z;v.y=tr.y;d.tNow+=2;d.updGear(.02);o.trip=[P.trip,d.trips.length,!v.alive];
  P.safe=false;const c=d.mkCam(P.x,P.y+3,P.z-10,Math.PI,.01);for(let i=0;i<60;i++){d.tNow+=.05;d.updGear(.05);}o.cam=[c.see<0,!!d.stats.seen];d.impact({dmg:50,wi:1,v:new d.V3(0,0,-1)},{object:c.b,point:new d.V3(c.x,c.y,c.z)});o.camDead=c.dead;return o}"""
def main():
    build_page();ok=True
    with game(height=800) as (pg,errs):
        st=pg.evaluate("()=>[__d.starsAll(),document.querySelectorAll('.kt').length,document.querySelectorAll('.kt.lk').length]")
        ok&=check('Workshop: every part is locked with no stars',st[0]==0 and st[1]>0 and st[1]==st[2],st)
        pg.evaluate("()=>{__d.SET.gearAll=1;__d.SET.kit={sup:0,scope:0};__d.kitUI()}")
        for g,t in (('rifle','long'),('rifle','bipod'),('carb','ext'),('carb','optic'),('carb','light'),('pistol','ext')): pg.dispatch_event('.kt[data-g="%s"][data-t="%s"]'%(g,t),'click')
        a=pg.evaluate("()=>__d.SET.att");ok&=check('Workshop: a gun takes two parts and a third replaces the oldest',a=={'rifle':['long','bipod'],'carb':['optic','light'],'pistol':['ext']},a)
        start(pg,0);w=pg.evaluate("()=>{const d=__d;d.P.crouch=true;d.P.moving=0;return {v:d.W[0].v,z:d.W[1].zoom,mag:d.W[2].mag,am:d.P.am[2],br:d.braced(d.W[0]),br1:d.braced(d.W[1])}}")
        ok&=check('Workshop: fitted parts change the guns in the contract',abs(w['v']-358.4)<.1 and w['z']==[2,4,7] and w['mag']==14 and w['am']==14 and w['br'] and not w['br1'],w)
        r=pg.evaluate(CRATE);ok&=check('Destruction: a carbine round stops in a crate, a rifle round goes through and loses force',r['carb']['pen']==0 and r['rifle']['pen']==1 and r['rifle']['x']>.6 and r['rifle']['dmg']<100,r)
        ok&=check('Destruction: a crate breaks up under rifle fire and leaves no collision behind',r['rifle2']['gone'] and r['ds']<0,r)
        r=pg.evaluate(DRUM);ok&=check('Destruction: a holed drum burns, explodes and sets off the drum beside it',1.5<r['fuse']<3 and r['dead'] and r['deadAll']==1+r['near'],r);quit_contract(pg)
        start(pg,2);r=pg.evaluate("()=>{const d=__d,v=d.vehicles[0];d.P.hp=1e9;d.hitVeh(v,100);const a=[v.dead,!!v.fuse];d.hitVeh(v,70);for(let i=0;i<30;i++){d.tNow+=.05;d.updBoom(.05);}return {a,boom:!!v.boom}}")
        ok&=check('Destruction: a knocked-out vehicle explodes only when it is hit hard again',r['a']==[True,False] and r['boom'],r);quit_contract(pg)
        start(pg,1);r=pg.evaluate(GEAR)
        ok&=check('Gadgets: night vision switches on and off',r['nv']==[1,True] and r['nvOff'],r)
        ok&=check('Gadgets: the thermal scope lights guards only while scoped',r['hot']>5 and r['left']==0,r)
        ok&=check('Gadgets: the drone flies, tags a guard and comes back while the player stays put',r['drone'] and r['flew']>5 and r['still']<.01 and r['tagged'] and r['back'],r)
        ok&=check('Gadgets: a tripwire goes off under a guard',r['trip']==[1,0,True],r)
        ok&=check('Gadgets: a camera raises the alarm and can be shot out',r['cam']==[True,True] and r['camDead'],r);quit_contract(pg)
        pg.evaluate("()=>{__d.SET.lock=0;localStorage.removeItem('dustline-run1')}");pg.dispatch_event('.ms.run','click');pg.wait_for_timeout(700)  # read the result before the 1.5 s mouse-lock check, which pauses a page that cannot lock
        r=pg.evaluate("()=>({n:__d.RUN.list.length,state:__d.state})");ok&=check('Run: starts on a random contract',r['n']==5 and r['state']=='play',r)
        r=pg.evaluate("()=>{const d=__d;d.stats.t=100;d.finish(true,'ok');return {again:document.getElementById('again').hidden,btn:[...document.querySelectorAll('#erun [data-p]')].map(b=>b.dataset.p)}}")
        ok&=check('Run: a win offers three upgrades and no redeploy',r['again'] and len(r['btn'])==3,r)
        pg.click('#erun [data-p="%s"]'%r['btn'][0]);pg.wait_for_timeout(700);r2=pg.evaluate("()=>({i:__d.RUN.i,perks:__d.RUN.perks,state:__d.state})");ok&=check('Run: the upgrade is kept and the next contract starts',r2['i']==1 and r2['perks']==[r['btn'][0]] and r2['state']=='play',r2)
        r=pg.evaluate("()=>{const d=__d;d.finish(false,'dead');return {run:d.RUN,best:d.runBest,saved:localStorage.getItem('dustline-run1'),txt:document.getElementById('erun').innerText}}")
        ok&=check('Run: dying ends the run and the score is kept as the best',r['run'] is None and r['best']>0 and r['saved']==str(r['best']) and 'RUN OVER' in r['txt'].upper(),r)
        ok&=check('no page errors',not errs,errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

"""The second campaign, Cold Front: each contract's own objective runs through to a win."""
import sys
from common import build_page,game,start,quit_contract,check
END="()=>[__d.state,document.getElementById('etitle').textContent]"
def main():
    build_page();ok=True
    with game() as (pg,errs):
        pg.evaluate("()=>{__d.SET.lock=0;__d.menu()}")
        start(pg,18);r=pg.evaluate("()=>{const d=__d,P=d.P,c=d.cams[0];P.hp=1e9;P.safe=false;P.x=c.x;P.z=c.z+11;P.y=0;for(let i=0;i<260&&!d.stats.cam;i++){d.tNow+=.05;d.updGear(.05);}const a={cams:d.cams.length,cam:d.stats.cam||0};d.charges.forEach(q=>q.done=true);d.planted=3;P.x=d.EX.x+1;P.z=d.EX.z+1;d.updPlayer(.05);return a}")
        pg.wait_for_timeout(900);e=pg.evaluate(END);ok&=check('Cable Station: three cameras, one catches a player in its view, charges and exit win',r['cams']==3 and r['cam']>=1 and e==['end','Mission complete'],[r,e]);quit_contract(pg)
        start(pg,19);r=pg.evaluate("()=>{const d=__d,P=d.P;P.hp=1e9;const n=d.CFG.targets;d.en.filter(e=>e.target).forEach(e=>d.kill(e,true));P.x=d.EX.x+1;P.z=d.EX.z+1;d.updPlayer(.05);return {n,night:!!d.MS.night}}")
        pg.wait_for_timeout(900);e=pg.evaluate(END);ok&=check('Black Ice: two targets at night, both down and exit wins',r=={'n':2,'night':True} and e==['end','Mission complete'],[r,e]);quit_contract(pg)
        start(pg,20);r=pg.evaluate("""()=>{const d=__d,P=d.P;P.hp=1e9;const out=[];for(let k=0;k<3;k++){const dr=d.drums.find(q=>!q.dead&&!q.fuse);d.impact({dmg:100,wi:0,v:new d.V3(0,0,-1)},{object:dr.m,point:new d.V3(dr.x,.6,dr.z)});for(let i=0;i<60;i++){d.tNow+=.05;d.updBoom(.05);d.CFG.tick(.05);}out.push(d.CFG.st.n);}P.x=d.EX.x+1;P.z=d.EX.z+1;d.updPlayer(.05);return out}""")
        pg.wait_for_timeout(900);e=pg.evaluate(END);ok&=check('Powder Keg: one rifle round a dump burns all three, then exit wins',r==[1,2,3] and e==['end','Mission complete'],[r,e]);quit_contract(pg)
        start(pg,21);r=pg.evaluate("""()=>{const d=__d,P=d.P;P.hp=1e9;const o={rides:d.rides.length,host:(d.CFG.host||[]).length,cams:d.cams.length};d.rideIn(d.rides[0]);d.keys.KeyW=true;for(let i=0;i<40;i++){d.tNow+=.05;d.updPlayer(.05);}d.keys.KeyW=false;o.drove=150-P.z;return o}""")
        ok&=check('Snowline: a jeep and a bike at the start, two captives, a camera, and the jeep drives',r['rides']==2 and r['host']==2 and r['cams']==1 and r['drove']>8,r);quit_contract(pg)
        start(pg,22);r=pg.evaluate("""()=>{const d=__d,P=d.P,S=d.CFG.st,o={};const step=T=>{for(let i=0;i<T*20&&d.state==='play';i++){P.hp=1e9;d.tNow+=.05;d.stats.t+=.05;d.CFG.tick(.05);d.en.forEach(e=>d.updEnemy(e,.05));d.squad(.05);}};step(40);o.wave=S.w;o.alive=d.en.filter(e=>e.alive).length;o.trip=P.trip;
          d.CFG.genDown(new d.V3(-46,17,-71));o.early=S.hit;step(40);o.armed=S.armed;for(const[x,y]of[[-46,17],[2,24],[50,19]])d.CFG.genDown(new d.V3(x,y,-71));o.hit=S.hit;step(8);o.kills=d.stats.kills;return o}""")
        pg.wait_for_timeout(900);e=pg.evaluate(END)
        ok&=check('Avalanche: waves come, charges ignore early shots, arm on time, and three hits bury the pass',r['wave']>=2 and r['alive']>=3 and r['trip']==4 and r['early']==0 and r['armed']==1 and r['hit']==3 and r['kills']==0 and e==['end','Mission complete'],[r,e])
        ok&=check('no page errors',not errs,errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

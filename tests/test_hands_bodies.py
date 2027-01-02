"""The detailed guns in the player's hands and the parts fitted to them, guards who find a body, seated crews, the rebuilt
trucks and jeeps, Blackout's way in, and the explosion sound."""
import sys
from common import build_page,game,start,quit_contract,check
# triangles and meshes of a gun as it is held, leaving out the hands (they sit in groups of their own)
GUN="""(s)=>{const d=__d,g=d.VM.guns[s];let tri=0,mesh=0;g.children.forEach(c=>{if(d.VM.arms.some(a=>a.parent===c))return;c.traverse(o=>{if(o.isMesh&&o.visible){mesh++;const p=o.geometry;tri+=(p.index?p.index.count:p.attributes.position.count)/3;}});});
  return {tri:Math.round(tri),mesh,kids:g.children.length,mz:+d.VM.MZ[s].toFixed(3),mag:!!d.VM.mags[s]}}"""
FIT="""([arm,att])=>{const d=__d;d.SET.gearAll=1;d.SET.arm=arm;d.SET.att=att;d.setArms();}"""
BODY="""()=>{const d=__d,P=d.P,o={};P.hp=1e9;P.x=150;P.z=150;P.y=0;P.safe=true;const B=d.en.find(e=>e.alive&&!e.static&&e.y<.5&&e.state==='patrol'),free=d.en.filter(e=>e.alive&&e!==B&&e.y<.5&&!e.target),[A,C]=free;
  const put=(e,x,z,yaw)=>{e.x=e.px=x;e.z=e.pz=z;e.y=0;e.yaw=yaw;e.route=null;e.path=null;e.state='patrol';e.sus=0;e.chk=0;e.wait=99;};
  // A dies in the open at (60,60) with nobody near enough to see him fall. B then stands 20 m south of him, first with his back
  // to the body, then facing it.
  put(A,60,60,0);put(B,60,170,Math.PI);put(C,100,100,0);d.en.forEach(e=>{if(e!==A&&e!==B)e.chk=1e9;});d.kill(A,false);A.dT=1;A.found=false;A.gone=false;
  const step=(e,n)=>{for(let i=0;i<n;i++){e.chk=Math.min(e.chk,0);d.updEnemy(e,.05);}};
  put(B,60,80,Math.PI);step(B,4);o.back=[B.state,!!B.body];B.yaw=0;step(B,2);o.seen=[B.state,B.body===A,!!d.alarm.runner,document.getElementById('msg').textContent];
  let t=0;while(t<12&&!(B.cr>.6)){step(B,1);t+=.05;}o.kneel=[+B.cr.toFixed(2),+Math.hypot(B.x-A.x,B.z-A.z).toFixed(1),!!A.rep];
  t=0;while(t<6&&!A.rep){step(B,1);t+=.05;}o.told=[!!A.rep,!!d.alarm.runner||d.alarm.sent>0,document.getElementById('msg').textContent,+t.toFixed(1)];
  // a second body: the man who sees it is put down before he reaches it, and the body is there to be found again
  const D=free[2],E=free[3],F=free[4];o.n=free.length;put(D,-60,60,0);put(E,-60,170,0);put(F,-170,60,-Math.PI/2);d.kill(D,false);D.dT=1;D.found=false;put(E,-60,78,0);step(E,2);o.second=[E.body===D,D.found];
  d.kill(E,false);E.dT=0;put(F,-78,60,-Math.PI/2);F.state='patrol';step(F,2);o.again=[F.body===D,!!D.rep];return o}"""
SEAT="""()=>{const d=__d,r=d.en.filter(e=>e.ride&&e.alive);r.forEach(e=>{e.chk=1e9;d.updEnemy(e,.016);});return r.map(e=>[e.ride.k||e.ride.kind,+e.h.hip.position.y.toFixed(2),+e.h.L.h.rotation.x.toFixed(2),+e.h.L.k.rotation.x.toFixed(2),!!e.sh])}"""
def main():
    build_page();ok=True
    with game() as (pg,errs):
        pg.evaluate(FIT,[{'0':'rifle','1':'carb'},{}]);start(pg,0,wait=1300)
        base=[pg.evaluate(GUN,s) for s in (0,1,2)]
        ok&=check('In hand: the carbine and pistol are the detailed models, merged to a few meshes, each with a magazine that drops',base[1]['tri']>5000 and base[1]['mesh']<=20 and base[1]['mag'] and base[2]['tri']>1500 and base[2]['mesh']<=16 and base[2]['mag'] and base[1]['mz']==-.684,base)
        r=pg.evaluate("()=>{const d=__d,P=d.P;P.w=1;P.reload=d.W[1].rel*.6;d.updVM(.016);const m=d.VM.mags[1],y=m.position.y;P.reload=0;d.updVM(.016);return [+y.toFixed(2),+m.position.y.toFixed(2),m.visible]}")
        ok&=check('In hand: the magazine comes out during a reload and is back afterwards',r[0]<-.15 and r[1]==0 and r[2],r);quit_contract(pg)
        for arm,att,slot,more in (({'0':'rifle','1':'carb'},{'carb':['long','optic']},1,'carbine with long barrel and optic'),({'0':'dmr','1':'shot'},{'shot':['brake','light']},1,'shotgun with brake and light stock'),({'0':'rifle','1':'lmg'},{'lmg':['bipod','optic']},1,'machine gun with bipod and optic')):
            pg.evaluate(FIT,[arm,att]);a=pg.evaluate(GUN,slot);k=list(att)[0];pg.evaluate(FIT,[arm,{}]);b=pg.evaluate(GUN,slot)
            ok&=check(f'In hand: fitted parts show on the {more}',a['tri']>b['tri']+200 and (k!='carb' or a['mz']<b['mz']-.05),[a,b])
        # the rifle is this game's own model: parts go on, come off, and do not pile up
        n=[]
        for att in ({},{'rifle':['bipod','long']},{},{'rifle':['bipod','long']},{}):
            pg.evaluate(FIT,[{'0':'rifle','1':'carb'},att]);n.append(pg.evaluate(GUN,0))
        ok&=check('In hand: the rifle takes a bipod and a long barrel, and gives them back cleanly',n[1]['kids']>n[0]['kids'] and n[1]['mz']<n[0]['mz']-.1 and n[2]==n[0] and n[3]==n[1] and n[4]==n[0],[q['kids'] for q in n]+[q['mz'] for q in n])
        pg.evaluate(FIT,[{'0':'rifle','1':'carb'},{}])
        start(pg,0,wait=1300);r=pg.evaluate(BODY)
        ok&=check('Bodies: a guard with his back to a body does not notice it; facing it, he goes to look and nobody is told yet',r['back']==['patrol',False] and r['seen'][0]=='search' and r['seen'][1] and not r['seen'][2] and 'seen a body' in r['seen'][3],r)
        ok&=check('Bodies: he kneels beside it, and only then is the alarm raised',r['kneel'][0]>.6 and r['kneel'][1]<2.6 and not r['kneel'][2] and r['told'][0] and r['told'][1] and r['told'][3]>1.5,r)
        ok&=check('Bodies: stop the man who saw it before he gets there and the body can be found again',r['second']==[True,True] and r['again']==[True,False],r);quit_contract(pg)
        start(pg,2,wait=1300);r=pg.evaluate(SEAT);tri=pg.evaluate("()=>__d.vehicles.map(v=>{let t=0;v.g.traverse(o=>{if(o.isMesh){const p=o.geometry;t+=(p.index?p.index.count:p.attributes.position.count)/3;}});return [v.kind,Math.round(t)]})")
        ok&=check('Seats: the convoy crews sit with their knees bent and feet down',len(r)>=5 and all(q[1]==.5 and q[2]==1.45 and q[3]==-1.45 for q in r),r)
        ok&=check('Vehicles: the convoy trucks and jeeps carry the extra detail',all(t>3500 for k,t in tri),tri);quit_contract(pg)
        start(pg,16,wait=1500);r=pg.evaluate("()=>{const d=__d,S=d.CFG.st;d.P.hp=1e9;S.hp=1e9;for(let t=0;t<24;t+=.25){S.hp=1e9;d.CFG.tick(.25);}return 1}");r=pg.evaluate(SEAT)
        bike=[q for q in r if q[0]=='bike'];car=[q for q in r if q[0]=='car']
        ok&=check('Seats: bike riders sit astride, car drivers sit, and the gunner in the back stays crouched',bike and all(q[1]==.62 and q[2]==1.2 for q in bike) and any(q[1]==.5 and not q[4] for q in car) and any(q[4] and q[1]!=.5 for q in car),r);quit_contract(pg)
        start(pg,6,wait=1500);r=pg.evaluate("""()=>{const d=__d,P=d.P,o={at:[P.x,P.y,P.z],w:d.W[P.w].k,ex:[d.CFG.ex.x,d.CFG.ex.z]};o.cut=[d.blocked(-50,8,0,.3),d.blocked(-50,4,0,.3),d.blocked(-50,12,0,.3)];o.path=!!d.findPath({x:P.x,y:0,z:P.z},{x:-44,y:0,z:8});
          const lane=[[-40,72],[-44,57],[-57,48],[-61,44.5],[-64.5,37],[-65,28],[-63.5,19],[-59,13],[-56.5,10]];o.seen=0;P.safe=false;for(const [x,z] of lane){P.x=x;P.z=z;P.crouch=true;for(const e of d.en){e.chk=0;d.updEnemy(e,.0001);if(e.see)o.seen++;}}
          P.x=o.at[0];P.z=o.at[2];P.crouch=false;for(const e of d.en){e.chk=0;d.updEnemy(e,.0001);}o.standing=d.en.filter(e=>e.see).length;o.far=Math.hypot(P.x+50,P.z-8);return o}""")
        ok&=check('Blackout: the start is on the ground by the rocks, out of sight, with the exit beside it',r['at'][1]==0 and abs(r['at'][0]+40)<1 and abs(r['at'][2]-72)<1 and r['standing']==0 and ((r['ex'][0]-r['at'][0])**2+(r['ex'][1]-r['at'][2])**2)**.5<28 and r['w']=='pistol',r)
        ok&=check('Blackout: there is a cut in the west fence, a walkable route to it, and the lane can be crawled unseen at the start',r['cut']==[False,True,True] and r['path'] and r['seen']==0 and r['far']<70,r)
        r=pg.evaluate("()=>{const d=__d,P=d.P;try{d.blastSnd({x:P.x+8,z:P.z},8,1);d.blastSnd({x:P.x+200,z:P.z},200,2.4);return 'ok'}catch(e){return String(e)}}")
        ok&=check('Explosion sound: plays up close and from far away without error',r=='ok',r);quit_contract(pg)
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e],errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

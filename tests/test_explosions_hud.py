"""Explosions and their shake, Border Run, Blackout's pistol, automatic reloading, the scoped display, the retired duels,
Overwatch's pace and the Workshop's live picture."""
import sys
from common import build_page,game,start,quit_contract,check
BOOM="""()=>{const d=__d,P=d.P,V3=d.V3;P.hp=1e9;const o={};const n0=d.fx.length;P.shk=0;d.explode(new V3(P.x+90,d.floorAt(P.x+90,P.z-90,1)+.5,P.z-90),0);o.far=P.shk;o.made=d.fx.length-n0;o.kinds=[...new Set(d.fx.slice(n0).map(f=>f.k))].sort();
  P.shk=0;d.explode(new V3(P.x+9,P.y,P.z),0);o.near=P.shk;P.shk=0;d.explode(new V3(P.x+40,P.y,P.z),0,2.2);o.big=P.shk;P.shk=0;d.explode(new V3(P.x+40,P.y,P.z),0);o.mid=P.shk;return o;}"""
CHASE="""()=>{const d=__d,S=d.CFG.st,P=d.P,o={};P.hp=1e9;S.hp=1e9;o.solid=d.CFG.ch.length;
  // a guard shot on the road leaves a stain; it has to ride back with the road, and so does the scorch of a blast
  const e=d.en.find(q=>q.alive)||null;d.explode(new d.V3(3,.5,20),0,2);const sc=d.fx.filter(f=>f.gd&&f.k==='hole');o.marks=sc.length;const z0=sc.map(f=>f.m.position.z);
  for(let i=0;i<30;i++)d.CFG.tick(1/30);o.moved=sc.map((f,i)=>f.m.position.z-z0[i]);o.v=S.v;return o;}"""
WAVES="""()=>{const d=__d,S=d.CFG.st;d.P.hp=1e9;let gap=0,last=0,n0=S.next;for(let t=0;t<240&&d.state==='play';t+=.25){S.hp=1e9;const k=S.next;d.CFG.tick(.25);if(S.next>k){if(last)gap=Math.max(gap,S.t-last);last=S.t;}
   for(const c of [...d.CFG.ch])if(c.t>6&&!c.dead)c.hp=0;}return {n:S.next,gap,end:d.state};}"""
def main():
    build_page();ok=True
    with game(1100,620) as (pg,errs):
        start(pg,0,wait=1200);r=pg.evaluate(BOOM)
        ok&=check('Explosions: every blast shakes the camera, a little from far away and hard from close by',.1<r['far']<.35 and r['near']>1 and r['far']<r['mid']<r['near'],r)
        ok&=check('Explosions: a bigger blast shakes more, and each one throws fire, smoke, debris, a ring and a scorch mark',r['big']>r['mid'] and r['made']>45 and r['kinds']==['blast','hole','puff','ring','shell'],r)
        r=pg.evaluate("()=>{const d=__d,P=d.P;P.am[0]=1;P.bolt=0;P.safe=false;P.reload=0;d.fire();const a=P.am[0],b=P.reload;for(let i=0;i<8;i++)d.updPlayer(.05);const c=P.reload;for(let i=0;i<90;i++)d.updPlayer(.05);return {a,b,c,full:P.am[0],mag:d.W[0].mag}}")
        ok&=check('Reload: the last round out of the magazine starts a reload by itself',r['a']==0 and r['b']==0 and r['c']>0 and r['full']==r['mag'],r)
        pg.evaluate("()=>{const d=__d;d.P.scoped=true;d.say('Grenade',20);}");pg.wait_for_timeout(700)
        r=pg.evaluate("""()=>{const top=id=>{const e=document.getElementById(id),q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return getComputedStyle(e).display!=='none'&&+getComputedStyle(e).zIndex>=1;};
          return {scope:getComputedStyle(document.getElementById('scope')).display,z:getComputedStyle(document.getElementById('scope')).zIndex,hp:top('hp'),ammo:top('ammo'),msg:top('msg'),status:top('status'),txt:document.getElementById('msg').textContent}}""")
        ok&=check('Scope: health, ammunition with its reloading line, and messages are drawn above the scope',r['scope']=='block' and r['z']=='auto' and r['hp'] and r['ammo'] and r['msg'] and r['status'] and r['txt']=='Grenade',r);quit_contract(pg)
        start(pg,6,wait=1500);r=pg.evaluate("()=>{const d=__d,P=d.P,o={drums:d.drums.length,w:P.w,name:d.W[P.w].k,gren:P.gren,slots:document.getElementById('slots').textContent};d.swap(0);o.after=P.w;o.rain=d.scene.children.find(q=>q.isLineSegments&&q.visible).geometry.attributes.position.count/2;return o}")
        ok&=check('Blackout: no barrels, and the silenced pistol is the only weapon',r['drums']==0 and r['w']==2 and r['name']=='pistol' and r['after']==2 and r['gren']==0 and 'rifle' not in r['slots'].lower(),r)
        ok&=check('Rain: a little lighter than it was',r['rain']==310,r);quit_contract(pg)
        start(pg,16,wait=1800);r=pg.evaluate(CHASE)
        ok&=check('Border Run: stains and scorch marks ride back with the road',r['marks']>=1 and all(abs(m-r['v'])<.5 for m in r['moved']),r)
        w=pg.evaluate(WAVES);ok&=check('Border Run: more pursuers with shorter gaps, and the run still ends at the border',w['n']>=33 and w['gap']<=11 and w['end']=='end',w);quit_contract(pg)
        start(pg,7,wait=1500);r=pg.evaluate("()=>{const d=__d,T=d.CFG.team;d.P.hp=1e9;d.stats.t=10;const s0=T.s;for(let i=0;i<60;i++)d.CFG.tick(1/30);return (T.s-s0)/2}")
        ok&=check('Overwatch: the team moves at a jog and does not wait long to set off',2.9<r<3.3,r);quit_contract(pg)
        r=pg.evaluate("""()=>{const d=__d,o={};o.order=d.ORDER.includes(4)||d.ORDER.includes(23);o.rows=document.querySelectorAll('.ms[data-i="4"],.ms[data-i="23"]').length;o.daily=d.DAILY.mi;const b=d.best;const keep=[b[4],b[23]];b[4]=3;b[23]=2;const s1=d.starsAll();b[4]=0;b[23]=0;o.count=s1-d.starsAll();b[4]=keep[0];b[23]=keep[1];
          o.imgs=[4,23].map(i=>getComputedStyle(document.body).getPropertyValue('--x')||document.querySelectorAll('.pv-lv-'+i).length);return o}""")
        ok&=check('Retired duels: in no list, never the daily contract, and stars earned on them still count',not r['order'] and r['rows']==0 and r['daily'] not in (4,23) and r['count']==5,r)
        pg.evaluate("()=>{__d.SET.gearAll=1;__d.SET.att={};__d.kitUI();__d.menuPage('md');}");pg.wait_for_timeout(900)
        PIX="()=>{const c=document.querySelector('#p-md .kw:not([hidden]) canvas.gl'),x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0,h=0;for(let i=3;i<x.length;i+=4)if(x[i]>40){n++;h=(h*31+x[i-1]+x[i-2]*3+i)>>>0;}return {live:c.parentNode.classList.contains('live'),shown:getComputedStyle(c).display,n,h,w:c.width}}"
        a=pg.evaluate(PIX);pg.dispatch_event('#p-md .kw:not([hidden]) .kt[data-t="bipod"]','click');pg.wait_for_timeout(500);b=pg.evaluate(PIX)
        pg.dispatch_event('#p-md .kw:not([hidden]) .kt[data-t="bipod"]','click');pg.wait_for_timeout(500);c=pg.evaluate(PIX);vm=pg.evaluate("()=>[__d.VM.guns.length,Object.keys(__d.GPIC).length]")
        ok&=check('Workshop: the picture is drawn live and shows the gun',a['live'] and a['shown']=='block' and a['n']>2000,a)
        ok&=check('Workshop: fitting a part changes the picture and taking it off changes it back',b['n']>a['n']+150 and b['h']!=a['h'] and c['h']==a['h'] and vm[1]==2,[a,b,c,vm])
        # the health bar and the hold bar are plain bars again, the alarm box is marked until it is broken, and no dog is left
        start(pg,0,wait=1200);r=pg.evaluate("""()=>{const d=__d,o={};const g=q=>{const b=document.querySelector(q),i=b.firstElementChild,cs=getComputedStyle(b),r=b.getBoundingClientRect(),f=i.getBoundingClientRect();return [cs.paddingLeft,cs.clipPath,cs.display,Math.round(f.left-r.left),Math.round(r.height)];};
          o.hp=g('#hp .bar');document.querySelector('#hint .bar').style.display='block';o.hint=g('#hint .bar');o.home=getComputedStyle(document.querySelector('.bars .bar')).clipPath!=='none';
          const c=document.getElementById('emk'),n=()=>{d.emk();const x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let k=0;for(let i=0;i<x.length;i+=4)if(x[i]>240&&Math.abs(x[i+1]-138)<14&&Math.abs(x[i+2]-42)<20&&x[i+3]>200)k++;return k;};
          d.P.yaw=Math.atan2(-(d.alarm.pos.x-d.P.x),-(d.alarm.pos.z-d.P.z));d.P.pitch=-.08;d.updCamera&&d.updCamera();d.drawFrame();o.before=n();d.breakAlarm(new d.V3(d.alarm.pos.x,2.5,d.alarm.pos.z));o.after=n();o.tail=d.en.filter(e=>e.h.tail||e.dog).length;return o}""")
        ok&=check('Health bar: a plain bar that fills from its left edge, as does the hold bar, while the menu keeps its slanted bars',r['hp']==['0px','none','block',0,10] and r['hint'][:4]==['0px','none','block',0] and r['home'],r)
        ok&=check('Alarm box: marked in orange while it can be used, and the marker goes when it is shot out',r['before']>60 and r['after']==0,r)
        ok&=check('Guard dog: gone',r['tail']==0,r);quit_contract(pg)
        r=pg.evaluate("""async()=>{const d=__d,o={};o.first=d.tipFor(0);o.second=d.tipFor(0);o.third=d.tipFor(0);o.every=d.ORDER.every(i=>(d.LTIP[i]||[]).length>=2);o.general=d.TIPS.length;
          const t0=performance.now();await new Promise(r=>d.loadScr('Test','Hold',()=>{},()=>{o.held=performance.now()-t0;r();},'A tip',2600));return o}""")
        ok&=check('Loading tips: a contract shows its own tips first, every contract has some, and the screen stays up long enough to read one','alarm box' in r['first'] and r['second']!=r['first'] and r['third'] not in (r['first'],r['second']) and r['every'] and r['general']>=12 and r['held']>=2600,r)
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e],errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

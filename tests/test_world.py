"""The benchmark, surface sounds, guard animation, dressed props, buildings you can go into, and the Glint duel."""
import sys,json
from common import build_page,game,start,quit_contract,check
PI=3.14159265
WALK="""(a)=>{const d=__d,P=d.P;P.safe=true;P.hp=1e9;P.x=a[0];P.z=a[1];P.y=a[2];P.vx=P.vz=P.vy=0;P.yaw=a[3];P.pitch=0;for(const k in d.keys)d.keys[k]=false;d.keys.KeyW=true;for(let t=0;t<a[4];t+=1/60)d.updPlayer(1/60);d.keys.KeyW=false;return [P.x,P.y,P.z]}"""
BENCH="""()=>{const d=__d;document.getElementById('menu').hidden=true;document.getElementById('ctl').hidden=false;const g0=d.SET.gfx;d.benchStart();const on=!!d.BENCH,hid=document.body.classList.contains('bn');let g=0;
  while(d.BENCH&&g++<9000)d.benchTick([25,11,7][d.BENCH.i]);const r={on,hid,done:!d.BENCH,gfx:d.SET.gfx,txt:document.getElementById('benchr').textContent,back:!document.getElementById('ctl').hidden&&!document.body.classList.contains('bn')};
  d.benchStart();document.getElementById('bench').firstElementChild.click();r.cancel=!d.BENCH&&d.SET.gfx===r.gfx;document.getElementById('ctl').hidden=true;document.getElementById('menu').hidden=false;return r}"""
PROPS="""()=>{const d=__d,o={};const cr=d.solids.find(q=>q.userData.mt==='wood'&&q.geometry.parameters&&q.geometry.parameters.width===1.2);o.crate=!!cr&&cr.children.length===1&&cr.geometry.attributes.position.count>36&&!!cr.geometry.attributes.fe;
  let hubs=0,kits=0;d.world.traverse(q=>{if(q.userData.rub&&q.children.length===1)hubs++;if(q.isGroup&&q.parent&&q.parent.userData.metal&&q.children.length>=4)kits++;});o.hubs=hubs;o.kits=kits;
  o.drum=d.drums.length&&d.drums[0].m.children.length===1;o.merged=d.world.children.filter(q=>q.isMesh&&!q.userData.mt&&q.geometry.attributes.fe&&q.geometry.attributes.position.count>1500).length;return o}"""
SURF="""()=>{const d=__d,P=d.P,o={err:''};try{d.audio();for(let k=0;k<8;k++){d.foot(.05,k);d.hitSnd(k,.5,new d.V3(P.x+3,0,P.z));d.hitFx(k,new d.V3(P.x+3,1,P.z),new d.V3(0,1,0),null);}}catch(e){o.err=String(e)}
  const cls={};for(const b of d.boxes){if(!b.m||!b.m.userData.mt)continue;const k=d.surfAt({x:(b.x0+b.x1)/2,z:(b.z0+b.z1)/2,y:b.top});(cls[b.m.userData.mt]=cls[b.m.userData.mt]||{})[k]=1;}
  o.wood=Object.keys(cls.wood||{}).join();o.plaster=Object.keys(cls.plaster||{}).join();o.ground=d.surfAt({x:P.x,z:P.z,y:0});o.gs=d.groundSurf(new d.V3(P.x,0,P.z));
  const veh=d.world.children.find(q=>q.isGroup&&q.userData.metal);o.metal=veh?d.hitSurf({object:veh.children[0],point:new d.V3(),face:null}):-1;let n=0;for(let x=-60;x<=60;x+=4)for(let z=-60;z<=60;z+=4)if(d.pudAt(x,z))n++;o.pud=n;return o}"""
ANIM="""()=>{const d=__d,P=d.P,e=d.en.find(e=>e.alive&&!e.dog&&!e.target&&e.y<1),H=e.h,o={};P.hp=1e9;P.safe=false;e.path=null;e.static=true;P.x=e.x-Math.sin(e.yaw)*14;P.z=e.z-Math.cos(e.yaw)*14;P.y=0;
  for(let i=0;i<20;i++)d.updEnemy(e,.05);o.carry=H.gun.rotation.x<-.2&&H.gun.rotation.y>.2;e.state='combat';e.sus=1;e.mode='peek';e.modeT=99;e.fireT=9;e.last={x:P.x,y:0,z:P.z};for(let i=0;i<30;i++)d.updEnemy(e,.05);o.aim=e.rdy>.9&&Math.abs(H.gun.rotation.y)<.05;
  const y0=H.up.rotation.y;e.fl=.225;e.flD={leg:false,s:1,f:1};d.updEnemy(e,.001);o.flinch=Math.abs(H.up.rotation.y-y0)>.3;e.fl=.225;e.flD={leg:true,s:1,f:1};d.updEnemy(e,.001);o.leg=H.hip.position.y<.8;e.fl=0;
  e.lnS=1;e.lnT=9;e.fireT=.3;for(let i=0;i<20;i++){e.lnT=9;e.fireT=.3;d.updEnemy(e,.05);}o.lean=H.up.rotation.z<-.1&&e.hits[1].position.x>.05;
  d.kill(e,false,{dir:new d.V3(-Math.sin(e.yaw),0,-Math.cos(e.yaw)).negate(),part:'body'});const ty=e.death;let mid=0;for(let i=0;i<200&&e.dT<1;i++){d.updEnemy(e,.02);if(e.dT>.25&&e.dT<.35)mid=H.hip.position.y;}
  o.fall=ty+':'+(mid>0&&mid<.75)+':'+(Math.abs(Math.abs(e.g.rotation.x)-Math.PI/2)<.05||Math.abs(Math.abs(e.g.rotation.z)-Math.PI/2)<.05);let bad=0;e.g.traverse(q=>{if(!isFinite(q.rotation.x+q.rotation.y+q.rotation.z+q.position.y))bad++;});o.bad=bad;return o}"""
ROOMS="""()=>{const d=__d,o={};o.rooms=d.boxes.filter(b=>b.top===-1).length;const f=(a,b)=>!!d.findPath(a,b);o.inn=f({x:-18,y:0,z:4},{x:-18,y:0,z:14});o.up=f({x:-18,y:0,z:4},{x:-16,y:3.1,z:-12});o.down=f({x:-16,y:3.1,z:-12},{x:-18,y:0,z:4});
  o.blockedWall=d.blocked(-18,17,0,.3)&&d.blocked(-22,14,0,.3);o.clearDoor=!d.blocked(-18,11.15,0,.35);o.clearInside=!d.blocked(-18,14,0,.4);return o}"""
DUEL="""()=>{const d=__d,e=d.en[0],P=d.P,o={};P.hp=1e9;P.safe=false;P.x=0;P.z=79;P.y=0;let tele=0,arr=0;for(let t=0;t<110;t+=1/30){const bx=e.x,bz=e.z,b=e.dm;d.updEnemy(e,1/30);if(b==='move'&&e.dm==='settle'){if(Math.hypot(e.x-bx,e.z-bz)>1.5)tele++;else arr++;}}
  o.walked=arr;o.jumped=tele;o.dec=d.CFG.decoys.filter(q=>q.g.visible&&q.gl.visible).length;
  // stand in the open below his window with the scope on him
  e.dm='watch';e.t2=30;e.hidden=false;e.g.visible=true;const n=d.CFG.nests[1];e.x=n.x;e.y=n.y;e.z=n.z;e.px=e.x;e.pz=e.z;e.nest=1;e.conf=0;e.gl=0;P.x=e.x;P.z=e.z+34;P.y=0;P.crouch=false;P.scoped=true;P.yaw=Math.atan2(-(e.x-P.x),-(e.z-P.z));P.pitch=Math.atan2(e.y,34);
  let t=0;for(;t<3&&e.dm!=='aim';t+=1/30)d.updEnemy(e,1/30);o.flash=e.dm==='aim'?Math.round(t*10)/10:-1;const h0=d.stats.hurt;for(let i=0;i<300&&e.dm==='aim';i++)d.updEnemy(e,1/30);o.shot=e.dm!=='aim'&&(d.stats.hurt>h0||e.ping>0);
  const q=d.CFG.decoys[0];e.conf=0;e.fast=0;d.impact({dmg:100,wi:0,v:new d.V3(0,0,-300)},{object:q.hit,point:q.hit.getWorldPosition(new d.V3())});o.dummy=q.down&&e.conf===1&&e.fast===1;
  P.scoped=false;d.kill(e,true,{});d.updPlayer(.05);o.state=d.state;return o}"""
def main():
    build_page();ok=True
    with game(1000,640) as (pg,errs):
        pg.evaluate("()=>{__d.SET.gfx=1;__d.applyGfx()}")
        r=pg.evaluate(BENCH);ok&=check('Benchmark: runs the three levels, reports each and sets one, and can be cancelled',r['on'] and r['hid'] and r['done'] and r['gfx']==1 and 'Graphics set to Medium' in r['txt'] and r['back'] and r['cancel'],r)
        start(pg,0,wait=2500)
        r=pg.evaluate(PROPS);ok&=check('Props: bevelled crates with frames, wheels with hubs, dressed vehicles and drums',r['crate'] and r['hubs']>=4 and r['kits']>=1 and r['drum'] and r['merged']>=2,r)
        r=pg.evaluate(SURF);ok&=check('Surfaces: every footstep and impact sound plays, and wood, stone, metal and ground are told apart',not r['err'] and r['wood']=='4' and r['plaster']=='1' and r['ground'] in (0,6) and r['metal']==5,r)
        r=pg.evaluate(ROOMS);ok&=check('Buildings: walls still block, the doorway is open, and there are paths in, up the stairs and down again',r['rooms']>=3 and r['inn'] and r['up'] and r['down'] and r['blockedWall'] and r['clearDoor'] and r['clearInside'],r)
        p=pg.evaluate(WALK,[-18,8,0,PI,3.0]);ok&=check('Buildings: the player walks in through the door',p[2]>12 and abs(p[0]+18)<1,p)
        p=pg.evaluate(WALK,[-21.0,-7.9,0,-PI/2,6.0]);ok&=check('Buildings: and up the stairs inside to the upper floor',abs(p[1]-3.1)<.05 and p[0]>-13,p)
        r=pg.evaluate(ANIM);ok&=check('Guards: weapon carried low then shouldered, flinch by hit location, lean with the head shape following, and a staged fall',r['carry'] and r['aim'] and r['flinch'] and r['leg'] and r['lean'] and r['fall'].endswith('true:true') and r['bad']==0,r);quit_contract(pg)
        start(pg,1,wait=2000);r=pg.evaluate("()=>{const d=__d,b=d.world.children.filter(q=>q.userData.mt==='bag');return {bags:b.filter(q=>!q.geometry.parameters&&q.visible).length,walls:b.filter(q=>q.geometry.parameters&&!q.visible&&d.solids.includes(q)).length}}")
        ok&=check('Props: sandbag walls are drawn as bags over an unseen wall that still stops rounds',r['bags']>=1 and r['bags']==r['walls'],r);quit_contract(pg)
        start(pg,6,wait=2000);r=pg.evaluate("()=>{const d=__d;let n=0;for(let x=-80;x<=80;x+=4)for(let z=-80;z<=80;z+=4)if(d.pudAt(x,z))n++;return {n,wet:d.VIS.S.sWet.value}}")
        ok&=check('Surfaces: in rain a good share of the ground is puddle for the splash sounds',r['wet']>.7 and 150<r['n']<900,r);quit_contract(pg)
        start(pg,23,wait=2500);r=pg.evaluate(DUEL)
        ok&=check('Glint: the marksman walks between windows and stands dummies',r['walked']>=2 and r['jumped']<=1 and r['dec']==3,r)
        ok&=check('Glint: a scope held on him is seen, he aims and fires',0<r['flash']<=2.2 and r['shot'],r)
        ok&=check('Glint: shooting a dummy marks the player, and killing him wins',r['dummy'] and r['state']=='end',r)
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e],errs[:3])
    sys.exit(0 if ok else 1)
if __name__=='__main__': main()

"""Static batching: still things that share a material are drawn together, and nothing about the picture or the game changes."""
import sys
from common import build_page,game,start,quit_contract,check
# batches form a few frames after a map loads; then count the draws through the batches and through the original meshes,
# and compare the two frames pixel by pixel
DRAW="""()=>{const d=__d,B=d.BAT,R=d.renderer,I=R.info,gl=R.getContext(),o={};for(let i=0;i<14;i++)d.drawFrame();o.n=B.n;o.meshes=B.meshes;
  let hid=0,stray=0;const inb=new Set();for(const b of B.list())for(const s of b.src)if(s.q)inb.add(s.q);d.world.traverse(q=>{if(q.layers.mask!==1){hid++;if(!inb.has(q))stray++;}});o.hid=hid;o.stray=stray;
  const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,grab=()=>{const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;};
  const show=on=>{for(const b of B.list()){if(!b.m)continue;b.m.visible=on;for(const s of b.src)if(s.q)s.q.layers.mask=on?2:1;}};
  B.hold=true;I.autoReset=false;I.reset();d.drawFrame();o.calls=I.render.calls;const a=grab();show(false);I.reset();d.drawFrame();o.calls0=I.render.calls;const b=grab();show(true);I.autoReset=true;B.hold=false;
  let diff=0,lit=0;for(let i=0;i<a.length;i+=4){if(a[i]+a[i+1]+a[i+2]>30)lit++;if(Math.abs(a[i]-b[i])>24||Math.abs(a[i+1]-b[i+1])>24||Math.abs(a[i+2]-b[i+2])>24)diff++;}o.diff=diff/(w*h);o.lit=lit/(w*h);
  let g=0;const e=d.en.find(e=>e.alive&&!e.dog);if(e)e.g.traverse(q=>{if(q.isMesh&&q.material.visible!==false)g++;});o.guard=g;return o}"""
# a batched wall still stops a line of sight, a smashed crate leaves its batch, and so does anything that moves or is repainted
LOGIC="""()=>{const d=__d,B=d.BAT,o={};const rec=q=>{for(const b of B.list())for(const s of b.src)if(s.q===q)return {b,s};return null;},gone=r=>{const a=r.b.m?r.b.m.geometry.attributes.position.array:null;if(!a)return true;for(let i=r.s.o*3;i<(r.s.o+r.s.c)*3;i++)if(a[i]!==0)return false;return true;};
  const wall=d.solids.find(q=>rec(q)&&q.geometry.parameters&&q.geometry.parameters.height>=2&&q.geometry.parameters.width>=2&&q.geometry.parameters.depth<=.8);o.wall=!!wall;
  if(wall){const c=wall.getWorldPosition(new d.V3());o.blocks=!d.los(new d.V3(c.x,c.y,c.z-4),new d.V3(c.x,c.y,c.z+4));}
  const cr=d.solids.find(q=>{const g=q.geometry.parameters;return q.userData.mt==='wood'&&g&&g.width>=.5&&g.width<=1.6&&g.height>=.5&&g.height<=1.6&&g.depth>=.5&&g.depth<=1.6&&q.children.length&&rec(q)&&rec(q.children[0]);});o.crate=!!cr;if(cr){const r=rec(cr),kid=cr.children[0],rk=kid&&rec(kid);d.smash(cr,cr.getWorldPosition(new d.V3()));d.drawFrame();o.smashed=cr.layers.mask===1&&kid.layers.mask===1&&gone(r)&&gone(rk)&&!d.solids.includes(cr);}
  const mv=d.world.children.find(q=>q.isMesh&&rec(q)&&q!==wall);o.mv=!!mv;if(mv){const r=rec(mv);mv.position.y+=1;d.drawFrame();d.drawFrame();o.moved=mv.layers.mask===1&&gone(r)&&!rec(mv);mv.position.y-=1;}
  const pt=d.world.children.find(q=>q.isMesh&&rec(q)&&q!==wall&&q!==mv);o.pt=!!pt;if(pt){const r=rec(pt);pt.material=pt.material.clone();d.drawFrame();o.painted=pt.layers.mask===1&&gone(r);}
  const hd=d.world.children.find(q=>q.isMesh&&rec(q)&&q!==wall&&q!==mv&&q!==pt);o.hd=!!hd;if(hd){const r=rec(hd);hd.visible=false;d.drawFrame();o.hidden=hd.layers.mask===1&&gone(r);hd.visible=true;}
  for(let i=0;i<3;i++)d.drawFrame();o.left=B.n;return o}"""
def main():
    build_page();ok=True
    with game(1000,640) as (pg,errs):
        pg.evaluate("()=>{__d.SET.gfx=1;__d.applyGfx()}")
        for mi,name in((0,'Quiet Harvest'),(6,'Blackout'),(19,'Black Ice')):
            start(pg,mi,wait=2500);r=pg.evaluate(DRAW)
            ok&=check('Batching on %s: still meshes are grouped, and every hidden original belongs to a batch'%name,r['n']>=10 and r['meshes']>=200 and r['hid']==r['meshes'] and r['stray']==0,r)
            ok&=check('Batching on %s: far fewer draws for the same frame (under 1 pixel in 50 differs)'%name,r['calls']<r['calls0']*.75 and r['lit']>.5 and r['diff']<.02,r)
            ok&=check('Batching on %s: a guard is drawn in at most 16 steps'%name,0<r['guard']<=16,r)
            if mi==0:
                r=pg.evaluate(LOGIC);ok&=check('Batching: a batched wall still blocks sight',r['wall'] and r['blocks'],r)
                ok&=check('Batching: a smashed crate, and anything moved, repainted or hidden, leaves its batch and draws on its own',r['crate'] and r['smashed'] and r['mv'] and r['moved'] and r['pt'] and r['painted'] and r['hd'] and r['hidden'] and r['left']>=10,r)
            quit_contract(pg)
        start(pg,0,wait=2500);r=pg.evaluate(DRAW);ok&=check('Batching: loading a map again leaves nothing hidden from the last one',r['n']>=10 and r['stray']==0 and r['hid']==r['meshes'],r);quit_contract(pg)
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e],errs[:3])
    sys.exit(0 if ok else 1)
if __name__=='__main__': main()

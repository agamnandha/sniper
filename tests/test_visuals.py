"""The visual upgrades: the film pass, sky and clouds, eroded mountains, wave water, the surface layers (chipped paint,
plaster over brick, grime, puddles), the scene cube map, the rebuilt guards and the graphics levels.
These check that everything is wired up and that no shader fails to compile; how it looks is judged by eye."""
import sys
from common import build_page,game,start,quit_contract,check
PTS=7000  # points in a guard's visible meshes: the detail stays even though it is drawn in fewer steps
INFO="""()=>{const d=__d,o={GF:d.GF,post:!!(d.POST&&d.POST.ok),hdr:!!(d.POST&&d.POST.hdr),clouds:!!d.sky.material.defines.CLOUDS,cov:d.VIS.U.cov.value,filter:document.querySelector('canvas').style.filter};
  let mtn=0,wat=0,metal=0,tagged=0;d.world.traverse(q=>{if(!q.isMesh)return;const m=q.material;if(m.onBeforeCompile&&m.vertexColors&&q.geometry.index&&q.geometry.attributes.position.count>10000)mtn=q.geometry.attributes.position.count;if(m.isShaderMaterial&&m.uniforms.wv)wat++;if(m.userData&&m.userData.pbr)metal++;});
  d.world.children.forEach(q=>{if(q.userData.metal)tagged++;});o.mtn=mtn;o.wat=wat;o.metal=metal;o.tagged=tagged;let peak=0;d.world.traverse(q=>{if(q.isMesh&&q.geometry.attributes.position.count===mtn){const p=q.geometry.attributes.position;for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i),p.getZ(i));if(r<270&&p.getY(i)>20)o.inside=1;peak=Math.max(peak,p.getY(i));}}});o.peak=peak;return o}"""
SURF="""()=>{const d=__d,c={paint:0,plaster:0,grime:0,pud:0,fe:0},seen=new Set();d.world.traverse(q=>{if(!q.isMesh||seen.has(q.material))return;seen.add(q.material);const f=q.material.defines||{};if(f.SURF_PAINT)c.paint++;if(f.SURF_PLASTER)c.plaster++;if(f.SURF_GRIME)c.grime++;if(f.SURF_PUD)c.pud++;if(f.FE)c.fe++;});
  c.cube=d.VIS.S.sCubeK.value;c.tex=!!d.VIS.S.sCube.value;c.wet=d.VIS.S.sWet.value;c.rain=d.VIS.S.sRain.value;return c}"""
GUARD="""()=>{const d=__d,e=d.en.find(e=>e.alive&&!e.dog&&!e.target&&e.h.hat)||d.en.find(e=>e.alive&&!e.dog),h=e.h;let n=0,v=0,pts=0;e.g.traverse(q=>{if(q.isMesh){n++;if(q.material.visible!==false){pts+=q.geometry.attributes.position.count;if(q.geometry.attributes.position.count>100)v++;}}});
  return{meshes:n,big:v,pts,hits:e.hits.map(m=>m.userData.part).sort().join(),hat:!!(h.hat&&h.hat.isGroup),joints:!!(h.hip&&h.up&&h.gun&&h.L.h&&h.L.k&&h.R.h&&h.R.k&&h.aL.sh&&h.aL.el&&h.aR.sh&&h.aR.el),vl:!!document.getElementById('vlist')}}"""
def main():
    build_page();ok=True
    with game() as (pg,errs):
        pg.evaluate("()=>{__d.SET.lock=0;__d.SET.gfx=2;__d.applyGfx();__d.menu()}")
        start(pg,5,wait=2500);r=pg.evaluate(INFO)
        ok&=check('High: the film pass runs and takes over the colour grade',r['GF']==2 and r['post'] and r['filter'] in('','none'),r)
        ok&=check('High: raymarched clouds are on where the map has cloud',r['clouds'] and r['cov']>0,r)
        ok&=check('Water: the harbour sea is the wave shader',r['wat']>=1,r)
        ok&=check('Metal: containers and vehicles carry the worn-metal material',r['metal']>=6,r)
        pg.wait_for_timeout(600);r=pg.evaluate(SURF)
        ok&=check('Surfaces: chipped paint, plaster over brick, grime and puddles are all switched on, with edge data',r['paint']>=2 and r['plaster']>=1 and r['grime']>=2 and r['pud']>=1 and r['fe']>=4,r)
        ok&=check('Reflections: a cube map of the map has been captured and the puddles read it',r['cube']==1 and r['tex'] and 0<r['wet']<.5,r)
        r=pg.evaluate(GUARD);ok&=check('Guards: built from jointed parts with gear, same two hit shapes, helmet a separate part',r['joints'] and r['hat'] and r['hits']=='body,head' and r['big']>=9 and r['pts']>=PTS,r)
        ok&=check('First person only: no view picker and no saved view',not r['vl'],r)
        quit_contract(pg)
        start(pg,1,wait=2000);r=pg.evaluate(INFO);ok&=check('Night: no cloud layer, film pass still running',not r['clouds'] and r['post'],r);quit_contract(pg)
        start(pg,12,wait=2500);r=pg.evaluate(INFO);ok&=check('Mountains: an eroded heightmap rings the map, tall, and clear of the playable ground',r['mtn']>20000 and 90<r['peak']<420 and not r.get('inside'),r);quit_contract(pg)
        start(pg,17,wait=2000);r=pg.evaluate(INFO);ok&=check('Vehicles are tagged and painted as metal',r['tagged']>=3 and r['metal']>=8,r);quit_contract(pg)
        pg.evaluate("()=>{__d.SET.gfx=1;__d.applyGfx()}");start(pg,5,wait=2000);r=pg.evaluate(INFO)
        ok&=check('Medium: no volumetric clouds, the page filter does the grade, water still the wave shader',r['GF']==1 and not r['clouds'] and r['wat']>=1,r);quit_contract(pg)
        pg.evaluate("()=>{__d.SET.gfx=0;__d.applyGfx()}");start(pg,7,wait=2000);r=pg.evaluate(INFO)
        ok&=check('Low: a lighter mountain mesh',r['GF']==0 and 5000<r['mtn']<14000,r)
        pg.wait_for_timeout(600);r=pg.evaluate(SURF);ok&=check('Low: the surface layers and the cube map are off',r['paint']+r['plaster']+r['grime']+r['pud']==0 and r['cube']==0,r);quit_contract(pg)
        pg.evaluate("()=>{__d.SET.gfx=1;__d.applyGfx()}");start(pg,6,wait=2500);pg.wait_for_timeout(600);r=pg.evaluate(SURF)
        ok&=check('Rain: puddles spread and ripple, and the layers come back on Medium',r['rain']==1 and r['wet']>.7 and r['pud']>=1 and r['cube']==1,r);quit_contract(pg)
        pg.evaluate("()=>{__d.SET.gfx=2;__d.applyGfx()}");start(pg,16,wait=2500);pg.wait_for_timeout(1500)
        ok&=check('no shader or page errors on any of them',not errs,errs[:3])
    return 0 if ok else 1
if __name__=='__main__': sys.exit(main())

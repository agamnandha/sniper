"""The menu: a home page of bars, then pages under tabs, none of which scrolls, and a loading screen around every map."""
import sys
from common import build_page,game,check
VIS="(id)=>{const e=document.getElementById(id);return !!e&&!e.hidden&&e.offsetParent!==null}"
# no page is taller than its space, and every control on it is inside the window
FIT="""()=>{const out={};for(const id of['p-lv','p-wp','p-md','p-gr']){const e=document.getElementById(id);if(e.hidden)continue;let off=0;e.querySelectorAll('button').forEach(b=>{if(b.offsetParent===null)return;const r=b.getBoundingClientRect();if(r.bottom>innerHeight+1||r.right>innerWidth+1||r.top<-1||r.left<-1)off++;});out[id]=[e.scrollHeight-e.clientHeight,off];}
  const g=document.getElementById('go').getBoundingClientRect();out.go=g.bottom<=innerHeight+1&&g.width>80;out.doc=document.documentElement.scrollHeight-innerHeight;return out}"""
def tap(pg,mobile,sel): (pg.tap if mobile else pg.click)(sel)
def pages(pg,mobile,name):
    ok=True
    home=pg.evaluate("()=>({bars:[...document.querySelectorAll('#mhome .bar')].filter(b=>b.offsetParent!==null).map(b=>b.textContent),hud:getComputedStyle(document.getElementById('hp')).display,state:__d.state,logo:document.querySelector('.logo h1').getBoundingClientRect().right>innerWidth*.6})")
    ok&=check('Menu (%s): the home page shows the name at the top right, five bars, and no game readouts'%name,home['bars']==['Play','Loadout','Service record','Settings','Change device'] and home['hud']=='none' and home['logo'] and home['state']=='menu',home)
    tap(pg,mobile,'#mplay');pg.wait_for_timeout(150);fit={}
    # every level can be reached with two taps: its group, then its tile
    seen=[]
    for g in (0,1,2):
        tap(pg,mobile,'.mg[data-g="%d"]'%g);pg.wait_for_timeout(100)
        seen+=pg.evaluate("()=>[...document.querySelectorAll('#mlist .ms')].filter(b=>b.offsetParent!==null).map(b=>b.dataset.i||(b.dataset.d?'daily':'run'))");fit['lv%d'%g]=pg.evaluate(FIT)
    n=pg.evaluate("()=>__d.ORDER.length")
    ok&=check('Menu (%s): the three groups hold every contract, the range, the holdout, the daily and the run'%name,len(seen)==n+4 and len(set(seen))==len(seen) and 'daily' in seen and 'run' in seen,seen)
    for t in ('wp','md','gr'):
        tap(pg,mobile,'#mtabs [data-t="%s"]'%t);pg.wait_for_timeout(100);fit[t]=pg.evaluate(FIT)
    # every level, weapon and piece of gear shows a picture of itself
    pic=pg.evaluate("""()=>{const has=e=>getComputedStyle(e).backgroundImage.startsWith('url("data:image/webp'),all=q=>[...document.querySelectorAll(q)];
      return {lv:all('#mlist .ms[data-i]').filter(b=>has(b.querySelector('.pv'))).length,lvN:all('#mlist .ms[data-i]').length,panel:has(document.getElementById('mimg')),wp:all('#p-wp .wc').filter(b=>has(b.querySelector('.pv'))).length,gr:all('#p-gr .kg').filter(b=>has(b.querySelector('.pv'))).length,md:all('#p-md .gp .pv').filter(has).length}}""")
    ok&=check('Menu (%s): every level, all six weapons and all five pieces of gear show a picture'%name,pic['lv']==pic['lvN']==n+2 and pic['panel'] and pic['wp']==6 and pic['gr']==5 and pic['md']==3,pic)
    bad={k:v for k,v in fit.items() if v['doc']>0 or not v['go'] or any(isinstance(x,list) and (x[0]>1 or x[1]) for x in v.values())}
    ok&=check('Menu (%s): no page scrolls and every control is inside the window'%name,not bad,bad or fit['lv0'])
    return ok
def main():
    build_page();ok=True
    with game(1280,720) as (pg,errs):
        ok&=pages(pg,False,'desktop')
        # choosing a level describes it at once and builds its map a moment later. A watcher notes what the game was doing each
        # time the footer note or the loading screen appeared or went, because the build itself holds the page still.
        pg.evaluate("""()=>{__d.quick=false;window.__log=[];for(const id of['mbusy','load'])new MutationObserver(()=>{const e=document.getElementById(id);window.__log.push([id,!e.hidden&&!e.classList.contains('out'),__d.state,__d.MI,document.getElementById('mname').textContent]);}).observe(document.getElementById(id),{attributes:true});}""")
        pg.click('#mtabs [data-t="lv"]');pg.click('.mg[data-g="0"]');pg.click('.ms[data-i="3"]');pg.wait_for_function("()=>__d.MI===3&&document.getElementById('mbusy').hidden",timeout=20000)
        lg=pg.evaluate("()=>window.__log.splice(0)");up=[e for e in lg if e[0]=='mbusy' and e[1]];dn=[e for e in lg if e[0]=='mbusy' and not e[1]]
        ok&=check('Menu: a chosen level is described at once and its map is built a moment later',bool(up) and up[0][3]!=3 and up[0][4]=='High Ground' and bool(dn) and dn[-1][3]==3 and dn[-1][2]=='menu',lg)
        # weapons, mods and gear each have a page, and a choice made there is kept
        pg.click('#mtabs [data-t="wp"]');pg.click('.ka[data-q="0"][data-a="dmr"]');pg.click('#mtabs [data-t="md"]');pg.click('#p-md .mg[data-q="1"]')
        w=pg.evaluate("""()=>({arm:(__d.SET.arm||{})[0],carried:document.querySelector('.wc.on[data-q]').dataset.a,tabs:[...document.querySelectorAll('#p-md .mg')].map(b=>b.firstChild.textContent),rows:[...document.querySelectorAll('#p-md .kw')].map(r=>!r.hidden)})""")
        ok&=check('Menu: weapons and mods are separate pages; a gun chosen on one is the gun shown on the other',w['arm']=='dmr' and w['carried']=='dmr' and w['tabs'][0]=='Marksman rifle' and w['rows']==[False,True,False],w)
        pg.dispatch_event('.ka[data-q="0"][data-a="rifle"]','click')
        # Deploy puts the loading screen up, builds the map under it, and takes it down as play starts
        pg.evaluate("()=>{__d.load(0);window.__log.length=0}");pg.click('#mtabs [data-t="lv"]');pg.click('#go')
        pg.wait_for_function("()=>__d.state==='play'&&document.getElementById('load').hidden",timeout=30000)
        lg=pg.evaluate("()=>window.__log.splice(0)");up=[e for e in lg if e[0]=='load' and e[1]];dn=[e for e in lg if e[0]=='load' and not e[1]]
        b=pg.evaluate("()=>({mi:__d.MI,name:document.getElementById('ldn').textContent,tip:document.getElementById('ldp').textContent.length>20,menu:document.getElementById('menu').hidden,hud:getComputedStyle(document.getElementById('hp')).display,en:__d.en.length})")
        ok&=check('Loading screen: up before the map is built, down when play starts',bool(up) and up[0][2]=='menu' and up[0][3]==0 and bool(dn) and dn[-1][2]=='play' and dn[-1][3]==3 and b['name']=='High Ground' and b['tip'] and b['mi']==3 and b['menu'] and b['hud']!='none' and b['en']>0,[lg,b])
        # restart from the pause screen goes through it too
        pg.evaluate("()=>__d.pauseGame()");pg.dispatch_event('#restart','click');pg.wait_for_function("()=>__d.state==='play'&&document.getElementById('load').hidden",timeout=30000)
        lg=pg.evaluate("()=>window.__log.splice(0)");up=[e for e in lg if e[0]=='load' and e[1]]
        ok&=check('Loading screen: a restart shows it as well',bool(up) and up[0][2]=='pause',lg)
        # back from a contract the menu opens on the grid, at that contract's group; Esc steps back to the bars
        pg.dispatch_event('#quit','click');pg.wait_for_timeout(200)
        a=pg.evaluate("()=>({page:__d.MP,grp:__d.MG,sel:document.querySelector('.ms.sel').dataset.i,grid:!document.getElementById('p-lv').hidden})");pg.keyboard.press('Escape');pg.wait_for_timeout(100);b=pg.evaluate("()=>__d.MP")
        ok&=check('Menu: leaving a contract returns to the grid with it chosen, and Esc goes back to the bars',a['page']=='lv' and a['grp']==0 and a['sel']=='3' and a['grid'] and b=='home',[a,b])
        fov=pg.evaluate("()=>{const e=document.getElementById('sfov');e.value=90;e.dispatchEvent(new Event('input'));return [e.max,__d.SET.fov,document.getElementById('ofov').textContent]}")
        ok&=check('Settings: the field of view goes up to 90',fov[0]=='90' and fov[1]==90 and fov[2].startswith('90'),fov)
        pg.evaluate("()=>{__d.SET.fov=-1}")
        ok&=check('no page errors',not [e for e in errs if 'ERR_' not in e],errs[:3])
    with game(844,390,mobile=True) as (pg,errs):
        ok&=pages(pg,True,'phone')
        ok&=check('no page errors on the phone',not [e for e in errs if 'ERR_' not in e],errs[:3])
    sys.exit(0 if ok else 1)
if __name__=='__main__': main()

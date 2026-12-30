#!/usr/bin/env python3
"""Render the preview pictures the menu shows: one for every level, weapon and piece of gear.

  python3 tools/make_previews.py [levels] [weapons] [gear]     (no argument renders all three)

The pictures are drawn by the game's own engine in a headless Chrome, at High graphics and twice the size they are kept at,
then scaled down and saved as WebP in src/img. build.py puts whatever is in src/img into the page. Run tests/make_test_page.py
first; this script adds a camera override and a few more internals to that page. Needs Playwright, Pillow and CHROME set.
"""
import base64,io,json,math,os,sys
from playwright.sync_api import sync_playwright
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(here);img=os.path.join(root,'src','img');page=os.path.join(root,'tests','_page')
KEEP=(960,540)  # level pictures are drawn at 1600x900 and kept at this size
ARGS=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']
# the view of each level: ('o',k) circles the middle of the map, ('e',k) circles the guards, ('m',from,to,fov) is placed by hand
VIEWS={0:('o',0),1:('o',2),2:('e',1),3:('o',2),4:('o',1),5:('o',1),6:('o',1),7:('m',[47.8,16,36.3],[0,3,0],52),8:('o',0),9:('o',0),10:('m',[4,3.2,-18],[10,1.6,-60],40),11:('o',2),
 12:('m',[45.9,16.6,-87.9],[10,2.5,-56],50),13:('o',0),14:('o',2),15:('o',3),16:('o',0),17:('m',[140,5,166],[154,1,146],50),18:('o',2),19:('e',2),20:('e',0),21:('o',2),22:('o',1),23:('m',[-24,12,34],[0,3,-52],45)}
def make_page():
    s=open(os.path.join(page,'index.html'),encoding='utf-8').read()
    a='function updCamera(){';assert s.count(a)==1
    s=s.replace(a,a+'if(window.__cam){camera.fov=window.__cam.f||50;camera.updateProjectionMatrix();camera.position.set(...window.__cam.p);camera.lookAt(new THREE.Vector3(...window.__cam.l));pm.g.visible=false;return;}')
    a='layTC();showTitle();requestAnimationFrame(loop);';assert s.count(a)==1
    s=s.replace(a,'window.__p={VM,vmS,vmC,M,BV,BX,softTex,camera};'+a)
    open(os.path.join(page,'preview.html'),'w',encoding='utf-8').write(s)
def png(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])))
def save(im,name,q=76):
    p=os.path.join(img,name+'.webp');im.save(p,'WEBP',quality=q,method=6);return os.path.getsize(p)
def open_game(p,w,h):
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=ARGS);pg=b.new_page(viewport={'width':w,'height':h});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.goto('file://'+os.path.join(page,'preview.html'));pg.wait_for_timeout(1500);pg.click('.dv[data-m="0"]');pg.wait_for_timeout(600)
    pg.evaluate("()=>{__d.SET.gfx=2;__d.applyGfx();document.getElementById('menu').hidden=true}");return b,pg,errs
def levels(only=None):
    with sync_playwright() as p:
        b,pg,errs=open_game(p,1600,900);tot=0
        for mi,v in VIEWS.items():
            if only and mi not in only: continue
            px,pz,cx,cz,r=pg.evaluate("(i)=>{__d.load(i);const P=__d.P,E=__d.en.filter(e=>!e.dog);let cx=0,cz=0;for(const e of E){cx+=e.x;cz+=e.z;}cx/=E.length||1;cz/=E.length||1;let r=0;for(const e of E)r+=Math.hypot(e.x-cx,e.z-cz);return [P.x,P.z,cx,cz,r/(E.length||1)]}",mi)
            if v[0]=='o': a=.6+v[1]*1.57;cam=[[math.cos(a)*52,13,math.sin(a)*52],[0,3,0],50]
            elif v[0]=='e': R=min(48,r*1.25+16);a=math.atan2(pz-cz,px-cx)+[-.6,.6,2.3,3.9][v[1]];cam=[[cx+math.cos(a)*R,7+R*.2,cz+math.sin(a)*R],[cx,2.5,cz],50]
            else: cam=[v[1],v[2],v[3]]
            # the camera is placed by the game's own loop, so let it run a frame before drawing
            u=pg.evaluate("async(c)=>{window.__cam={p:c[0],l:c[1],f:c[2]};await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));for(let i=0;i<18;i++)__d.drawFrame();return __d.renderer.domElement.toDataURL('image/png')}",cam)
            n=save(png(u).convert('RGB').resize(KEEP,Image.LANCZOS),'lv-%d'%mi,80);tot+=n;print('level',mi,n,flush=True)
        print('levels',tot,errs[:3]);b.close()
if __name__=='__main__':
    what=[a for a in sys.argv[1:] if a in ('levels','weapons','gear')] or ['levels','weapons','gear'];only=[int(a) for a in sys.argv[1:] if a.isdigit()]
    os.makedirs(img,exist_ok=True);make_page()
    if 'levels' in what: levels(only)
    if 'weapons' in what or 'gear' in what:
        sys.path.insert(0,here);import make_models;make_models.run(sync_playwright,open_game,png,save,[w for w in what if w!='levels'],[a for a in sys.argv[1:] if a in make_models.WEAPONS or a in make_models.GEAR])

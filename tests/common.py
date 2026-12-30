"""Shared helpers for the browser tests (Playwright, headless Chrome with software WebGL)."""
import os,subprocess,sys
from contextlib import contextmanager
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));PAGE='file://'+os.path.join(HERE,'_page','index.html')
ARGS=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']
QUIT="()=>{try{document.exitPointerLock()}catch(e){};const q=id=>document.getElementById(id);if(window.__d.state==='end')q('tomenu').click();else q('quit').click()}"

def build_page():
    subprocess.check_call([sys.executable,os.path.join(HERE,'make_test_page.py')])

@contextmanager
def game(width=1000,height=600,mobile=False):
    """Open the game on the contract screen. Yields (page, errors)."""
    with sync_playwright() as p:
        kw={'args':ARGS}
        if os.environ.get('CHROME'): kw['executable_path']=os.environ['CHROME']
        b=p.chromium.launch(**kw)
        cx=b.new_context(viewport={'width':width,'height':height},has_touch=mobile,is_mobile=mobile)
        pg=cx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' else None)
        pg.goto(PAGE);pg.wait_for_timeout(1500)
        (pg.tap if mobile else pg.click)('.dv[data-m="%d"]'%(1 if mobile else 0));pg.wait_for_timeout(500)
        try: yield pg,errs
        finally: b.close()

def start(pg,mission,difficulty=1,wait=900):
    pg.dispatch_event('.df[data-i="%d"]'%difficulty,'click');pg.dispatch_event('.ms[data-i="%d"]'%mission,'click');pg.dispatch_event('#go','click');pg.wait_for_timeout(wait)

def quit_contract(pg):
    pg.evaluate(QUIT);pg.wait_for_timeout(250)

def check(name,ok,detail=''):
    print(('ok   ' if ok else 'FAIL ')+name+(' '+str(detail) if detail and not ok else ''),flush=True)
    return bool(ok)

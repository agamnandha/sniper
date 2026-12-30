"""Photograph the weapon and gear models in tools/preview_models.js. Called by make_previews.py."""
import os
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__))
# name: (kept width, kept height, camera bearing, camera height, how much of the frame to fill)
WEAPONS={'rifle':(880,330,-.42,.2,.93),'dmr':(880,330,-.42,.2,.93),'carb':(880,330,-.42,.2,.93),'shot':(880,330,-.42,.2,.93),'lmg':(880,330,-.5,.2,.93),'pistol':(880,330,-.5,.2,.86)}
GEAR={'pack':(560,420,-1.02,.24,.9),'sup':(560,420,-.75,.32,.86),'scope':(560,420,-.6,.26,.9),'vest':(560,420,-1.1,.16,.9),'comp':(560,420,-1.18,.22,.88)}
def run(sync_playwright,open_game,png,save,what,only=None):
    with sync_playwright() as p:
        b,pg,errs=open_game(p,900,600);pg.add_script_tag(path=os.path.join(here,'preview_models.js'));pg.wait_for_timeout(300);tot=0
        for kind,tab,pre in(('weapons',WEAPONS,'wp-'),('gear',GEAR,'gr-')):
            if kind not in what: continue
            for name,(w,h,az,el,fill) in tab.items():
                if only and name not in only: continue
                im=png(pg.evaluate("([n,w,h,az,el,f])=>window.__shot(n,w,h,az,el,f)",[name,w*4,h*4,az,el,.92])).convert('RGBA')
                # crop to the model with a little air around it, at the kept shape, then scale down
                l,t,r,b_=im.getbbox();cw,ch=r-l,b_-t;k=max(cw/(w*fill),ch/(h*fill));W2,H2=int(w*k),int(h*k);cx_,cy_=(l+r)//2,(t+b_)//2
                big=Image.new('RGBA',(W2,H2),(0,0,0,0));big.paste(im,(W2//2-cx_,H2//2-cy_));im=big.convert('RGBa').resize((w,h),Image.LANCZOS).convert('RGBA');n=save(im,pre+name,88);tot+=n;print(kind,name,n,flush=True)
        print('models',tot,errs[:5]);b.close()

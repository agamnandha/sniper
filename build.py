#!/usr/bin/env python3
"""Build index.html from src/.

  python3 build.py                  write index.html
  python3 build.py --check          exit 1 if index.html is not what src/ builds
  python3 build.py --recordings F   replace the recordings object with the one in F (see src/js/*-audio.js)
  python3 build.py -o OUT           write somewhere else

The game is one self-contained page. src/index.html is the page with two placeholders, src/style.css fills
/*STYLE*/ and the files in src/js, joined in name order, fill /*SCRIPT*/. Nothing is transformed or minified.
The pictures in src/img (made by tools/make_previews.py) go in ahead of the script as one object, IMG, keyed by file name.
"""
import argparse,base64,glob,os,re,sys
here=os.path.dirname(os.path.abspath(__file__))
def build(recordings=None):
    rd=lambda p:open(os.path.join(here,p),encoding='utf-8').read()
    js=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(here,'src','js','*.js'))))
    if recordings:
        m=re.findall(r'^const SMP_SRC=\{.*\};$',js,re.M)
        if len(m)!=1: sys.exit('build: expected exactly one "const SMP_SRC={...};" line in src/js')
        js=js.replace(m[0],'const SMP_SRC='+open(recordings,encoding='utf-8').read().strip()+';')
    imgs=sorted(glob.glob(os.path.join(here,'src','img','*.webp')))
    js='const IMG={'+','.join('"%s":"data:image/webp;base64,%s"'%(os.path.basename(f)[:-5],base64.b64encode(open(f,'rb').read()).decode()) for f in imgs)+'};\n'+js
    page=rd('src/index.html')
    for ph in('/*STYLE*/','/*SCRIPT*/'):
        if page.count(ph)!=1: sys.exit('build: src/index.html must contain %s exactly once'%ph)
    return page.replace('/*STYLE*/',rd('src/style.css')).replace('/*SCRIPT*/',js)
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--check',action='store_true');ap.add_argument('--recordings');ap.add_argument('-o','--out',default=os.path.join(here,'index.html'))
    a=ap.parse_args();out=build(a.recordings)
    if a.check:
        cur=open(a.out,encoding='utf-8').read() if os.path.exists(a.out) else ''
        if cur!=out: sys.exit('index.html is out of date: run python3 build.py')
        print('index.html is up to date');sys.exit(0)
    open(a.out,'w',encoding='utf-8').write(out);print('wrote',os.path.relpath(a.out),len(out),'bytes')

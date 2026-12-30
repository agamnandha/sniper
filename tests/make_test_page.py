#!/usr/bin/env python3
"""Build the page the tests drive: index.html with a small hook (window.__d) that exposes the game's internals,
and three.js loaded from a local copy so the tests run offline.

  python3 tests/make_test_page.py [--three PATH_TO_three.min.js]

Writes tests/_page/index.html. Get three.js r128 with:  npm install three@0.128.0
"""
import argparse,os,shutil,sys
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(here)
ap=argparse.ArgumentParser();ap.add_argument('--three',default=os.environ.get('THREE_JS',os.path.join(root,'node_modules','three','build','three.min.js')));a=ap.parse_args()
if not os.path.exists(a.three): sys.exit('three.js not found at %s. Run: npm install three@0.128.0  (or pass --three)'%a.three)
s=open(os.path.join(root,'index.html'),encoding='utf-8').read()
cdn='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
assert s.count(cdn)==1,'three.js script tag not found';s=s.replace(cdn,'three.min.js')
hook="window.__d={BAT,get en(){return enemies},get rides(){return rides},get world(){return world},get sky(){return sky},VIS,get POST(){return POST},get GF(){return GF},applyGfx,renderer,get drums(){return drums},get DR(){return DR},get RUN(){return RUN},get runBest(){return runBest},runStart,PERKS,ATT,attFor,attToggle,starsAll,setArms,braced,kitUI,get NV(){return NV},get thOn(){return thOn},get cams(){return cams},get trips(){return trips},droneToggle,droneStep,toggleNV,toggleTH,placeTrip,mkCam,updGear,thMat,smash,blowDrum,explode,pierce,updBoom,updBullets,get bullets(){return bullets},get vehicles(){return vehicles},hitVeh,impact,rideIn,rideOut,driveStep,mkRide,get P(){return P},get state(){return state},get scene(){return scene},get lightsOn(){return 0},hitSnd,hitFx,groundSurf,audio,pudAt,surfAt,hitSurf,foot,get SLABS(){return SLABS},get boxes(){return boxes},get TER(){return TER},get BENCH(){return BENCH},benchStart,benchTick,get locked(){return locked},get fallback(){return fallback},get CFG(){return CFG},get boxes(){return boxes},get stats(){return stats},get fr(){return friends},get nodes(){return nodes},get solids(){return solids},get charges(){return charges},get crates(){return crates},get planted(){return planted},set planted(v){planted=v},get alarm(){return alarm},get EX(){return EX},get WZ(){return WZ},get fx(){return fx},get SMP(){return SMP},get SHOT(){return SHOT},get SLABS(){return SLABS},los,V3,squad,updGrenades,get grenades(){return grenades},get SQ(){return SQ},synthShot,synthClick,smp,jump,ledge,mantle,get boxes2(){return boxes},floorAt,blocked,get POST(){return POST},get VM(){return VM},jump,drawFrame,get MOB(){return MOB},get TJ(){return TJ},get kc(){return kc},SET,press,release,get MS(){return MS},cam:camera,combat,kill,load,updEnemy,blocked,floorAt,findPath,soundAlarm,canWalk,lit,allDone,updPlayer,keys,hear,hurt,enemyFire,fire,say,get tNow(){return tNow},set tNow(v){tNow=v},get DF(){return DF},get MI(){return MI},get scores(){return scores},get DAILY(){return DAILY},get dailyOn(){return dailyOn},get MUS(){return MUS},get ac(){return ac},finish,throwS,useE,breakAlarm,get WX(){return WX},wxTick,get WIND(){return WIND},get diff(){return diff},get stones(){return stones},TRAIN,HOLDI,menu,career,rankOf,isOpen,get KIT(){return KIT},get best(){return best},set best(v){best=v},W,drawSketch,LIFE,MEDALS,ORDER,PAD,padTick,get REV(){return REV},EC,dogFlee,pauseGame,menuPage,loadScr,deploy,get MP(){return MP},get MG(){return MG},get quick(){return QUICK},set quick(v){QUICK=v}};QUICK=true;\n"
tail='layTC();showTitle();requestAnimationFrame(loop);'
assert s.count(tail)==1,'end of script not found';s=s.replace(tail,hook+tail)
out=os.path.join(here,'_page');os.makedirs(out,exist_ok=True);shutil.copy(a.three,os.path.join(out,'three.min.js'))
open(os.path.join(out,'index.html'),'w',encoding='utf-8').write(s);print('wrote',os.path.relpath(os.path.join(out,'index.html')))

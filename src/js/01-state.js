// ---------- state ----------
let anims=[],fires=[],hides=[],stones=[],friends=[],civs=[],WZ=null,sail=null,WIND=0,WON=false;
let MI=0,MS=null,CFG=null,world=null,solids=[],boxes=[],manual=[],nodes=[],lamps=[],crates=[],charges=[],vehicles=[],enemies=[],hostages=[],fx=[],bullets=[],grenades=[],BOUND=175;
let MOB=false,GF=2,camK=1,BENCH=null;const baseFov=()=>SET.fov>0?SET.fov:MOB?46:70;
let hmT=0,P=null,stats,state='menu',alarm,reinfT=0,freed=0,planted=0,convoy=null,EX,flare=null,JOB=null,ROPE=null,locked=false,fallback=false,msgT=0,hsT=0,tNow=0,mapR=120,best=[];
try{best=JSON.parse(localStorage.getItem('dustline-stars')||'[]')||[];}catch(e){best=[];}


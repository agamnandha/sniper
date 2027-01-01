// ---------- special guards ----------
const TYPE={heavy:{look:()=>({cloth:0x23262c,gear:0x131418,gun:1,head:'helmet',pack:true}),set(e){e.heavy=true;e.hp=250;e.speed=1.35;e.acc=1.1;e.rof=.55;e.g.scale.setScalar(1.15);}},
 spot:{look:()=>({cloth:0x7d6f52,gear:0x4a4234,gun:2,head:'cap'}),set(e){e.spot=true;e.range=Math.max(e.range*1.8,135);e.acc=.5;e.rmax=Math.max(e.rmax,e.range);const b=new THREE.Mesh(BX(.2,.09,.16),M(0x151515));b.position.set(0,.9,-.24);e.h.up.add(b);}},
 mark:{look:()=>({cloth:0x2c2f2a,gear:0x1a1c18,gun:0,head:'wrap',scarf:0x3a3d32}),set(e){e.mark=true;e.range=Math.max(e.range*1.5,150);e.rmax=Math.max(e.rmax,e.range);}}};
// gap: one draw is spent where a guard dog used to be chosen, so the heavies and spotters stay where they have always been
function assignTypes(){const T=MS.ty;if(!T)return;let q=97+MI*31;const r=()=>(q=q*16807%2147483647)/2147483647,free=f=>CFG.spawns.filter(s=>!s.target&&!s.script&&!s.duel&&!s.ride&&!s.hunt&&!s.civ&&!s.type&&!s.look&&!s.aboard&&s.gun===undefined&&f(s)),pick=a=>a.length?a[Math.floor(r()*a.length)]:null;
 for(const[t,n0]of Object.entries(T)){const n=n0+(diff===2&&!dailyOn&&t==='heavy'?1:0);for(let k=0;k<n;k++){if(t==='gap'){pick(free(s=>s.path))||pick(free(()=>true));}else{let c=t==='heavy'?free(s=>s.path):free(s=>!s.path);if(!c.length)c=free(()=>true);if(t!=='heavy'){const hi=c.filter(s=>(s.y||0)>2);if(hi.length)c=hi;}const s=pick(c);if(s)s.type=t;}}}}
function spawn(s,i,reinf){const ty=s.type&&TYPE[s.type],h=makeHuman(ty?ty.look():s.look?s.look:s.target?{cloth:0x2f3a4a,gear:0x24303e,beret:true,helmet:false,gun:s.gun===undefined?1:s.gun}:{cloth:tint(MS.cloth||0x33363f),gear:0x1d1c1e,gun:s.gun===undefined?1:s.gun,head:['helmet','helmet','wrap','cap'][Math.random()*4|0],scarf:[0xd8cfb8,0x8a3a2a,0x5a6a4a,0x2f3a4a][Math.random()*4|0],pack:Math.random()<.35});world.add(h.g);
 const path=s.path&&s.path.map(p=>({x:p[0],z:p[1],y:p[2]||0,hide:p[3]||0}));
 const e={g:h.g,h,hits:h.hits,x:s.x!==undefined?s.x:path?path[0].x:0,z:s.z!==undefined?s.z:path?path[0].z:0,y:s.y!==undefined?s.y:path?path[0].y:0,yaw:s.yaw||0,home:s.yaw||0,path,pi:0,wait:0,static:!path&&!reinf&&!s.ride,
  range:s.range||70,speed:s.speed||1.7,hp:100,alive:true,state:'patrol',sus:0,see:false,seeD:0,R:1,chk:Math.random()*.2,fireT:2,lostT:0,last:null,sp:null,spT:0,spW:0,target:!!s.target,dT:0,found:false,
  gk:s.gun===undefined?1:s.gun,ph:Math.random()*6,px:0,pz:0,wp:Math.random()*6,amp:0,aim:-.32,cr:0,crT:0,mode:'peek',modeT:0,flanker:i%2===1&&!s.target,side:i%4<2?1:-1,route:null,rg:{x:0,z:0},rp:0,stk:0,useT:0,hes:0,fT:0,spotted:false,ride:s.ride||null,off:s.off||null,duel:!!s.duel,aboard:!!s.aboard,hunt:!!s.hunt,seeF:false,civ:!!s.civ,script:!!s.script,hidden:false,ping:0,inSight:false};
 if(s.stalk)e.stalk=true;if(e.duel){e.glint=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));e.glint.visible=false;world.add(e.glint);}
 if(ty){ty.set(e);e.gk=ty.look().gun;}if(s.hg)e.hg=true;if(e.spot||e.mark){e.glint=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));e.glint.visible=false;world.add(e.glint);}
 h.hits.forEach(m=>m.userData.ent=e);e.px=e.x;e.pz=e.z;e.rmax=Math.max(e.rmax||0,e.range,Math.hypot(e.x-CFG.start.x,e.z-CFG.start.z)-6);enemies.push(e);place(e);return e;}
function place(e){e.g.position.set(e.x,e.y,e.z);e.g.rotation.y=e.yaw;}
function addHostage(s){const h=makeHuman({cloth:0xd8641e,gear:0xc85a18,helmet:false,blind:true,bound:true,skin:0xb98560});world.add(h.g);
 const o={g:h.g,h,hits:h.hits,x:s.x,y:s.y||0,z:s.z,freed:false,prog:0,t:0,host:true,ride:s.ride||null,off:s.off||null,dir:null};
 h.hits.forEach(m=>m.userData.ent=o);h.g.position.set(o.x,o.y,o.z);h.g.rotation.y=Math.PI;pose(h,0,0,0);h.hip.position.y=.58;h.L.k.rotation.x=h.R.k.rotation.x=-1.5;hostages.push(o);}


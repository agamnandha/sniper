// ---------- missions ----------
function buildCompound(){terrain(0xc9a67a,0xc0915f);mist(-90,90,-40,120,7,0xf0d9b0,.07,1.5);const n={nav:true},WALL=0xcaa877,WH=3.2;
 box(0,6,132.5,90,12,35,0xc29a6a,n);spur(0,93.4,0,1,12,6);addNode(0,118,12);
 box(0,WH/2,-30,61,WH,1,WALL,n);box(-30,WH/2,0,1,WH,61,WALL,n);box(30,WH/2,0,1,WH,61,WALL,n);box(-17.75,WH/2,30,25.5,WH,1,WALL,n);box(17.75,WH/2,30,25.5,WH,1,WALL,n);
 box(-5.3,2.2,30,1.4,4.4,1.4,0x9c7b55);box(5.3,2.2,30,1.4,4.4,1.4,0x9c7b55);
 building(-16,-12,12,6,10,0xc4a172);building(16,-8,10,5,14,0xbd9a6c);building(0,-22,18,7,9,0xb8946a);building(-18,14,8,3.5,6,0xc7a678);building(18,16,8,4,10,0xc09d70);
 tower(-28,28);tower(28,28);tower(-28,-28);tower(28,-28);
 [[-8,-2],[6,6],[12,24],[-24,-6],[22,-28],[-12,38],[10,42],[-3,44]].forEach(([x,z],i)=>crateStack(x,z,i));
 for(let i=0;i<14;i++){const x=(rnd()*2-1)*70,z=48+rnd()*40;if(Math.abs(x)<9)continue;rock(x,z,1.2+rnd()*2.4,rnd()<.5?0x9a7d62:0x8a6d52);}
 box(0,.03,62,5,.06,60,0xb89a70,{solid:false,t:'road'});
 for(const[x,z]of[[46,6],[52.5,6],[46,15]])tent(x,z,4.5,6,2.4,0x8a8460,'z');campfire(50,-2);barrel(44,-4,0x7a2f24);barrel(45,-5.2,0x35402e);barrel(55,12,0x35402e);mkVehicle('jeep',18,0x5a5f3c,46,true);
 flag(0,7,-22,0x8a1f1a);flag(5.3,4.4,30,0x8a1f1a);box(-12,6,-27,.25,12,.25,0x333330,{col:false});blink(-12,12.2,-27);
 for(const[x,z]of[[-40,-10],[42,-24],[-44,26],[41,33],[-36,44],[60,2]])palm(x,z,5+rnd()*2.5);
 grass(-26,48,5,0xa9a45a);grass(24,54,5,0xa9a45a);grass(0,72,4.5,0xa9a45a);grass(-44,6,4.5,0xa9a45a);grass(44,26,4,0xa9a45a);birds(6);tumble(5);
 scrub(0x7d7a45,60);
 return{start:{x:0,y:12,z:134},ex:{x:0,y:12,z:138},alarm:{x:6,z:-14.5},kill:'Eliminate the commander (red beret)',win:'Commander eliminated and all three hostages out.',
  spawns:[{x:-28,z:28,y:8.2,yaw:Math.PI,range:95,gun:0},{x:28,z:28,y:8.2,yaw:Math.PI,range:95,gun:0},{x:-7,z:33,yaw:Math.PI+.3},{x:7,z:33,yaw:Math.PI-.3},{x:-16,z:-12,y:6,yaw:Math.PI+.4},{x:24,z:-17,yaw:Math.PI},
   {path:[[-36,37],[36,37],[37,-37],[-37,-37]]},{path:[[-10,20],[10,20],[8,4],[-8,4]]},{path:[[-25,4],[-25,-20]]},{path:[[0,-14],[-6,-5],[6,-5]],target:true,speed:1.2}],
  host:[{x:-4,z:12},{x:24,z:-24},{x:-24,z:-25}],crates:[[-12,22,0],[8,127,12]],reinf:[0,40]};}
function buildCamp(){terrain(0x5f5a4c);mist(-60,60,-50,60,9,0x8f9bb0,.07,.8);const n={nav:true},SB=0x8a7d5e,T=0x4a5238;
 box(0,2.5,95,50,5,24,0x57523f,n);spur(0,73.4,0,1,5,5);addNode(0,86,5);
 box(-20,.55,34,22,1.1,1.2,SB,n);box(20,.55,34,22,1.1,1.2,SB,n);box(-38,.55,0,1.2,1.1,50,SB,n);box(38,.55,0,1.2,1.1,50,SB,n);box(0,.55,-36,60,1.1,1.2,SB,n);
 [[-24,10],[-24,-2],[-12,-24],[24,6],[12,-26]].forEach(([x,z])=>tent(x,z,4.5,6,2.6,T,'x'));
 tent(0,-14,7,10,3.4,0x525a3e,'x');box(-6.5,7,-17,.3,14,.3,0x333330,{col:false});blink(-6.5,14.2,-17);
 mkVehicle('truck',22,0x3d4630,22,true);mkVehicle('truck',-18,0x3d4630,24,true);mkVehicle('jeep',27,0x4a5238,-4,true);
 campfire(5,4.5);campfire(-17,-13);flag(-6,0,-9,0x8a1f1a);barrel(8,7,0x35402e);barrel(9,8,0x7a2f24);barrel(-30,6,0x35402e);
 grass(-52,-6,4.5,0x262c1f);grass(46,20,4.5,0x262c1f);grass(0,-48,5,0x262c1f);grass(-10,50,5,0x262c1f);grass(16,58,5,0x262c1f);grass(-30,42,4,0x262c1f);
 tower(-34,30);tower(34,-32);
 const cs=[[-28,-24],[26,-20],[8,18]];cs.forEach(([x,z],i)=>{box(x,.6,z,1.3,1.2,1.3,0x6a5a3a,n);box(x+1.4,.6,z+.3,1.3,1.2,1.3,0x6a5a3a);box(x+.6,1.7,z,1.2,1,1.2,0x73633f);
  for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.1,10),M(k%2?0x7a2f24:0x35402e));b.position.set(x-1.3+k*.1,.55,z-1+k*.95);b.castShadow=true;world.add(b);solids.push(b);}
  boxes.push({x0:x-1.8,x1:x-.8,z0:z-1.5,z1:z+1.4,top:1.1,bot:0});});
 [[-10,8],[14,-6],[-27,-15],[25,-12],[5,24],[0,-27]].forEach(([x,z])=>lamp(x,z));
 scrub(0x4d5238,50);
 return{start:{x:0,y:5,z:92},ex:{x:0,y:5,z:100},alarm:{x:6.5,z:-8.5},charges:cs,win:'All three caches wired. They will know when you are gone.',
  spawns:[{x:-34,z:30,y:8.2,yaw:Math.PI,range:80,gun:0},{x:34,z:-32,y:8.2,yaw:Math.PI/2+.6,range:80,gun:0},{x:-25,z:-21,yaw:Math.PI},{x:23.5,z:-17,yaw:Math.PI},{x:10.5,z:15,yaw:Math.PI},
   {path:[[-31.4,27.4],[31.4,27.4],[31.4,-31],[-31.4,-31]]},{path:[[0,30],[0,2]]},{path:[[-46,-30],[-46,30]]},{path:[[-12,-4],[14,-3],[14,10],[-12,11]]}],
  host:[],crates:[[8,90,5],[-15,20,0]],reinf:[0,-62]};}
function buildCanyon(){terrain(0xb5825c,0xa5704c);mist(-170,170,-14,14,10,0xf0b890,.09,1.2);const n={nav:true},RK=0x9a6b4c,RK2=0x8b5e42;
 box(0,.03,0,360,.06,9,0x6b5d50,{solid:false});
 for(let x=-160;x<=160;x+=40)box(x,9+rnd()*4,-40-rnd()*6,40,18+rnd()*8,22,rnd()<.5?RK:RK2,n);
 box(0,4.5,82,70,9,30,RK,n);spur(-20,51,0,1,9,5);addNode(-20,70,9);
 for(const s of[-1,1])box(s*187,10,0,44,20,80,RK2,{col:false});
 for(let i=0;i<16;i++){const x=(rnd()*2-1)*150,z=10+rnd()*36;if(Math.abs(x+20)<6&&z>40)continue;rock(x,z,1.3+rnd()*2.2,rnd()<.5?RK:RK2);}
 for(let i=0;i<8;i++)rock((rnd()*2-1)*150,-9-rnd()*14,1.2+rnd()*1.6,RK2);
 box(45,1.4,-9,5,2.8,4,0x7d6a50,n);box(45,2.95,-9,5.6,.3,4.6,0x5d4e3a,{solid:false});box(40,.55,7,6,1.1,1.2,0x8a7d5e,n);box(52,.55,7,5,1.1,1.2,0x8a7d5e,n);
 for(const[x,z]of[[58,-13],[66,-13]])tent(x,z,4.5,6,2.4,0x8a7a58,'x');campfire(62,-7.5);barrel(54,-6,0x35402e);barrel(55,-7,0x7a2f24);flag(48.4,0,-6.4,0x8a1f1a);
 for(let i=0;i<14;i++){const x=(rnd()*2-1)*160,z=rnd()<.6?8+rnd()*40:-8-rnd()*16;if(!blocked(x,z,0,1))cactus(x,z,1.6+rnd()*1.6);}
 grass(-30,30,5,0xb0984e);grass(22,26,5,0xb0984e);grass(64,22,4.5,0xb0984e);grass(-70,18,4.5,0xb0984e);birds(5);tumble(6);
 scrub(0x7a6a40,50);
 const a=mkVehicle('jeep',-172,0x5a5f3c),b=mkVehicle('truck',-183,0x4b5236),c=mkVehicle('jeep',-194,0x5a5f3c);
 return{start:{x:0,y:9,z:74},ex:{x:12,y:9,z:90},alarm:{x:49.5,z:-9},kill:'Eliminate the officer (red beret)',flee:{x:168,y:0,z:0},convoy:25,win:'Convoy stopped, officer down, prisoners out.',
  spawns:[{x:44,z:-5.6,yaw:Math.PI/2},{x:46,z:6,yaw:Math.PI/2+.4},{path:[[32,6.5],[74,6.5]],range:58},
   {ride:a,off:{x:.2,y:.5,z:-.5}},{ride:a,off:{x:.2,y:.5,z:.5}},{ride:b,off:{x:-1.6,y:1,z:-.45}},{ride:b,off:{x:-2.7,y:1,z:-.45}},{ride:c,off:{x:.2,y:.5,z:-.5}},{ride:c,off:{x:-1,y:.5,z:.45},target:true}],
  host:[{x:0,z:0,y:1,ride:b,off:{x:-1.6,y:1,z:.5}},{x:0,z:0,y:1,ride:b,off:{x:-2.7,y:1,z:.5}}],crates:[[-8,88,9],[41,-10.5,0]],reinf:[160,0]};}
function buildTown(){terrain(0xbfae90);mist(-70,70,-60,80,7,0xe6dcc4,.06,1.5);const n={nav:true};
 [[-32,-38,16,6,14,0xd2c0a0,1],[0,-40,18,8,12,0xc9b592,0],[32,-38,16,5,14,0xd8c7a8,1],[-34,-8,14,4.5,18,0xcdb999,1],[34,-8,14,7,18,0xc4b08c,1],[-32,24,16,5.5,14,0xd5c3a3,0],[0,26,18,4,12,0xcbb794,1],[32,24,16,6.5,14,0xd0bd9c,1],[0,80,18,9,12,0xc6b28f,1]]
  .forEach(([x,z,w,h,d,c,st])=>building(x,z,w,h,d,c,st));
 box(0,.4,-8,3.4,.8,3.4,0x9c9484,n);box(0,1.2,-8,.8,1.6,.8,0x8a8274,{col:false});
 [[-9,-14],[9,-15],[-10,-1],[10,0],[-3,6],[14,-22],[-16,8]].forEach(([x,z],i)=>{box(x,.55,z,2.6,1.1,1.4,0x7b5a36,n);box(x,2.3,z,3,.12,1.9,[0xb3402e,0x2f6f8e,0xc9a13a][i%3],{solid:false});for(const s of[-1,1])box(x+s*1.35,1.7,z,.1,1.2,.1,0x5a4630,{solid:false});});
 [[-20,44],[20,46],[-48,10],[48,-22],[-12,60],[14,58]].forEach(([x,z],i)=>crateStack(x,z,i));
 box(-52,1,-30,1,2,40,0xb7a585,n);box(52,1,6,1,2,40,0xb7a585,n);
 box(0,.04,-8,44,.08,40,0xb5a88e,{solid:false,t:'road'});
 for(const[x,z]of[[-43,-28],[43,2],[-12,-30],[12,14],[-44,34],[44,34],[-22,62],[26,66]])palm(x,z,5+rnd()*3);
 laundry(-30,-31,-30,-17,3.6);laundry(-24,24,-9,24,3.4);laundry(30,1,30,17,3.8);chickens(-12,8,4);chickens(10,-20,3);chickens(-28,50,3);
 for(const[x,z]of[[-30,56],[30,58]])tent(x,z,4.5,6,2.4,0x9a8a68,'x');campfire(-23,60);mkVehicle('truck',40,0x6a6a52,48,true);barrel(-3.5,-20.5,0x2f6f8e);barrel(7,8,0x7a2f24);barrel(-14,-4,0x35402e);
 flag(0,8,-40,0x8a1f1a);flag(34,7,-8,0x8a1f1a);stack(4,8,-43);stack(-34,5.5,26);
 grass(-14,50,4.5,0x8f9a58);grass(14,66,4.5,0x8f9a58);grass(-50,20,4,0x8f9a58);grass(48,-36,4.5,0x8f9a58);grass(-20,-58,4.5,0x8f9a58);birds(7);
 scrub(0x7f8455,40);
 return{start:{x:0,y:9,z:80},ex:{x:5,y:9,z:82},alarm:{x:4.6,z:-10.6},kill:'Eliminate the lieutenants (red berets)',win:'Both lieutenants down and the captives walking free.',
  spawns:[{x:32,z:-34,y:5,yaw:Math.PI/2+.5,range:80,gun:0},{x:32,z:28,y:6.5,yaw:.9,range:70,gun:0},{x:0,z:-37,y:8,yaw:Math.PI,range:85,gun:0},
   {path:[[-37,-13,4.5],[-31,-2,4.5]]},{path:[[31,-13,7],[37,-3,7]],target:true,speed:1.2},{path:[[-5,-12],[5,-3],[-5,-2]],target:true,speed:1.2},
   {path:[[-19,-26],[19,-26],[19,12],[-19,12]]},{path:[[-46,39],[46,39]]},{path:[[-21,-52],[-21,-28]]},{x:-7,z:-17,yaw:Math.PI},{x:8,z:3,yaw:Math.PI-.5}],
  host:[{x:-33,z:-40,y:6},{x:0,z:-52}],crates:[[-5,79,9],[-20,2,0]],reinf:[0,-64]};}
function duelShot(e){const d=dist(e,P),to=chest(),from=e.h.guns[0].localToWorld(new V3(0,.02,-.85));muzzle(from,to.clone().sub(from).normalize(),true);
 const dl=Math.min(.5,d/340);nz(.45*att(d,200)+.06,1500,.3,'lowpass',dl);nz(.16,420,.7,'lowpass',dl+.12);
 const moved=Math.hypot(P.x-e.ax,P.z-e.az),p=Math.min(.96,(moved>2.5?.25:.8)*(P.crouch?.85:1)*Math.sqrt(DF.acc)),hit=Math.random()<p;
 if(!hit)to.add(new V3((Math.random()-.5)*1.6,(Math.random()-.3)*1.2,(Math.random()-.5)*1.6));tracer(from,to,0xfff0c0);
 if(hit)hurt(55*DF.dmg,e);else{nz(.3,5000,.03,'highpass');tone(2400,.07,.16,'sine',700);puff(to,0xcdb48a,.3);}e.ping=3.5;}
function pickNest(e){const N=CFG.nests,pc=chest(),c=N.map((n,i)=>i).filter(i=>i!==e.nest),vis=c.filter(i=>los(new V3(N[i].x,N[i].y+1.55,N[i].z),pc)),pool=vis.length&&Math.random()<.8?vis:c;return pool[Math.random()*pool.length|0];}
function updDuel(e,dt){const N=CFG.nests,pc=chest(),eye=new V3(e.x,e.y+1.55,e.z),d=dist(e,P),A=CFG.aim/DF.fire;if(e.ping>0)e.ping-=dt;e.inSight=false;
 if(e.dm===undefined){e.dm='hide';e.t2=2.5;e.nest=N.findIndex(n=>n.x===e.x&&n.z===e.z);e.hidden=true;e.g.visible=false;e.cr=1;e.crT=1;}
 if(d<14&&Math.abs(e.y-P.y)<4&&!P.safe){e.hidden=false;e.g.visible=true;e.crT=0;e.dm='close';turnTo(e,P.x,P.z,dt*6);e.fireT-=dt;if(e.fireT<=0&&los(eye,pc)){e.fireT=1.1/DF.fire;enemyFire(e);}}
 else if(e.dm==='close'){e.dm='duck';e.t2=.3;}
 else if(e.dm==='hide'){e.crT=1;if(!P.safe)e.t2-=dt;if(e.t2<=0){e.dm='aim';e.t2=A;e.hidden=false;e.g.visible=true;e.ax=P.x;e.az=P.z;e.shots=0;turnTo(e,P.x,P.z,1);}}
 else if(e.dm==='aim'){e.crT=0;turnTo(e,P.x,P.z,dt*5);e.t2-=dt;const see=!inBush()&&los(eye,pc);e.inSight=see&&e.t2<A*.5;
  if(e.t2<=0){if(see){duelShot(e);e.shots++;if(e.shots>(DF.aggr>0?1:0)){e.dm='duck';e.t2=.35;}else{e.t2=1.2/DF.fire;e.ax=P.x;e.az=P.z;}}else if(e.t2<-1.6){e.dm='duck';e.t2=.35;}}}
 else if(e.dm==='duck'){e.crT=1;e.t2-=dt;if(e.t2<=0){const k=pickNest(e),n=N[k],tr=Math.hypot(n.x-e.x,n.z-e.z);e.nest=k;e.x=n.x;e.y=n.y;e.z=n.z;e.px=e.x;e.pz=e.z;e.hidden=true;e.g.visible=false;e.spotted=false;e.dm='hide';e.t2=(1.5+tr/7)/Math.sqrt(DF.fire);}}
 e.cr+=(e.crT-e.cr)*Math.min(1,dt*9);pose(e.h,0,0,e.cr);e.h.gun.rotation.x=e.dm==='aim'?Math.atan2(pc.y-eye.y,d)*.9:-.3;place(e);
 const g=e.glint;g.visible=e.dm==='aim'&&e.cr<.6;if(g.visible){g.position.copy(eye).addScaledVector(pc.clone().sub(eye).normalize(),.6);g.scale.setScalar(Math.max(.35,camera.position.distanceTo(g.position)*.011*camera.fov/70)*(.8+Math.sin(tNow*17)*.2));}}
function sinkBoat(){sail.sunk=true;boxes=boxes.filter(b=>!b.boat);charges.forEach(c=>explode(new V3(c.x,.6,c.z-1.6)));enemies.forEach(e=>{if(e.aboard&&e.alive)kill(e,false,{blast:{x:e.x+(Math.random()-.5),z:CFG.boatZ+4}});});say('She is going down.',3.5);}
function container(x,z,c,lv,ax){const w=ax==='z'?2.5:6,d=ax==='z'?6:2.5;for(let i=0;i<(lv||1);i++)box(x,1.3+i*2.6,z,w,2.6,d,c[i%c.length],{nav:i===0,t:'ribs'});}
function deadTree(x,z){const c=0x3a332c,h=3.5+rnd()*2,tr=new THREE.Mesh(new THREE.CylinderGeometry(.12,.22,h,6),M(c));tr.position.set(x,h/2,z);tr.rotation.z=(rnd()-.5)*.15;tr.castShadow=true;world.add(tr);solids.push(tr);
 for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.08,1.4+rnd(),5),M(c));b.position.set(x,h*(.55+i*.12),z);b.rotation.set((rnd()-.5)*1.6,rnd()*6,.9+rnd()*.5);b.translateY(.6);b.castShadow=true;world.add(b);}
 boxes.push({x0:x-.25,x1:x+.25,z0:z-.25,z1:z+.25,top:h,bot:0});}
function ruin(x,z,w,h,ax){const n=Math.max(2,Math.round(w/2.2)),sw=w/n;for(let i=0;i<n;i++){const hh=h*(.55+rnd()*.45),o=-w/2+sw*(i+.5),e=i===0||i===n-1;if(ax==='z')box(x,hh/2,z+o,.5,hh,sw,0xa39a86,{nav:e,t:'plaster'});else box(x+o,hh/2,z,sw,hh,.5,0xa39a86,{nav:e,t:'plaster'});}}
function crane(x,z){const c=0xc9a13a,dc={solid:false};for(const a of[-5,5])for(const b of[-4,4])box(x+a,9,z+b,.6,18,.6,c);
 box(x,18.3,z,11,.6,9,c,dc);box(x-2,19.9,z,3,2.4,3,0xd8d4c8,dc);box(x,21.4,z-13,1,1,40,c,dc);box(x,23.5,z,.5,4,.5,c,dc);
 world.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([new V3(x,25.4,z),new V3(x,21.9,z-32),new V3(x,25.4,z),new V3(x,21.9,z+6),new V3(x,20.9,z-26),new V3(x,9,z-26)]),new THREE.LineBasicMaterial({color:0x222222})));
 box(x,8.6,z-26,.5,.8,.5,0x333333,dc);blink(x,22.3,z-32.5);}
function buildVillage(){terrain(0x9a9482);mist(-85,85,-80,80,14,0xc9cccf,.12,1);const PL=[0xb5ab96,0xa89f8c,0xbcb3a0,0x9f9684],nests=[];
 const nb=(x,z,w,h,d,c)=>{building(x,z,w,h,d,c,0);box(x,h+.5,z+d/2-.25,2.6,1,.3,0x8f8674,{col:false,t:'plaster'});nests.push({x,y:h,z:z+d/2-.95});};
 nb(-46,-30,14,6,12,PL[0]);nb(-24,-44,12,9,12,PL[1]);nb(-4,-28,14,5,12,PL[2]);nb(18,-46,12,8,12,PL[3]);nb(40,-30,14,6.5,12,PL[0]);nb(-60,-58,12,7,10,PL[2]);
 box(8,7.5,-66,6,15,6,PL[1],{nav:true,t:'plaster'});box(8,15.5,-63.25,2.6,1,.3,0x8f8674,{col:false,t:'plaster'});nests.push({x:8,y:15,z:-63.95});
 for(const a of[-2.6,2.6])for(const b of[-2.6,2.6])box(8+a,16.4,-66+b,.4,2.8,.4,PL[1],{solid:false});box(8,18,-66,6.6,.5,6.6,0x6f5a48,{solid:false});flag(8,18.2,-66,0x5a2a26);
 box(0,1.15,58,14,2.3,.5,PL[2],{nav:true,t:'plaster'});
 ruin(-30,50,10,2.5);ruin(26,54,9,2.4);ruin(-14,38,8,1.25);ruin(13,34,8,1.25);ruin(40,42,10,2.7);ruin(-46,36,8,2.5,'z');ruin(0,20,10,1.2);ruin(-28,14,8,2.4);ruin(30,10,8,1.25,'z');ruin(-6,2,6,2.5,'z');ruin(18,-6,8,1.25);ruin(-44,-4,9,2.3);ruin(52,16,8,2.4,'z');
 building(-30,72,12,5,10,PL[3],1);building(32,74,12,6,10,PL[1],1);
 box(-10,.5,-10,3,1,3,0x8a8274,{nav:true});box(-10,1.6,-10,.3,1.2,.3,0x5a4630,{col:false});
 for(let i=0;i<16;i++){const x=(rnd()*2-1)*62,z=-8+rnd()*62;if(Math.abs(x)<9&&z>52)continue;if(!blocked(x,z,0,1.8))rock(x,z,.7+rnd()*1.1,rnd()<.5?0x8a857a:0x7a756c);}
 for(const[x,z]of[[-20,26],[22,44],[-52,52],[50,60],[6,46],[-36,-12],[34,-10],[-8,-18],[58,-18]])deadTree(x,z);
 mkVehicle('truck',-12,0x3a3632,27,true);mkVehicle('jeep',24,0x44403a,23,true);barrel(-26,48.6,0x4a4a44);barrel(27,52.6,0x5a3a30);barrel(2,56.6,0x4a4a44);
 stack(-28,2.2,13.6);stack(41,2.5,41.6);grass(-40,24,4.5,0x8a8a62);grass(22,16,4.5,0x8a8a62);grass(-4,46,4,0x8a8a62);grass(48,30,4,0x8a8a62);birds(6);scrub(0x6f6f55,40);
 return{start:{x:0,y:0,z:62},ex:{x:0,y:0,z:62},noExfil:true,nests,aim:2.4,safeT:8,kill:'Kill the marksman',win:'The marksman is down.',star2:['Never hit',()=>!stats.hurt],
  spawns:[{x:nests[2].x,y:nests[2].y,z:nests[2].z,yaw:Math.PI,target:true,duel:true,gun:0}],host:[],crates:[[4,64,0]],reinf:[0,-90]};}
function buildHarbour(){WZ=-30;const BZ=-35.5,CC=[0xb3402e,0x2f6f8e,0x6a8a5a,0xc9a13a,0x8a8f96,0x7a4a2a],dc={solid:false};
 box(0,-1.5,85,1000,3,230,0x8c8c86,{solid:false,t:'road'});
 water(0,-1.1,-480,1600,900,0x4f7f90,1);mist(-130,130,-75,-33,14,0xffe2cc,.15,.4);
 box(0,-.2,-190,420,1.8,5,0x5a5a56,dc);box(190,6,-190,3,14,3,0xd8d4c8,dc);blink(190,13.6,-190);
 const bg=new THREE.Group();world.add(bg);const bb=(x,y,z,w,h,d,c,o)=>{const k=boxes.length,m=box(x,y,z,w,h,d,c,o);bg.attach(m);for(let i=k;i<boxes.length;i++)boxes[i].boat=true;return m;},rail=(x0,x1,z0,z1)=>{boxes.push({x0,x1,z0,z1,top:2.6,bot:1.6,boat:true});bb((x0+x1)/2,2.5,(z0+z1)/2,Math.max(.08,x1-x0),.08,Math.max(.08,z1-z0),0xd8d4c8,dc);};
 bb(0,.2,BZ,34,2.8,9,0x2c3236,{nav:true});bb(18.5,.2,BZ,3,2.8,5,0x2c3236);bb(0,-.55,BZ,34.1,.5,9.1,0x8a2a22,dc);bb(0,1.62,BZ,33.6,.04,8.6,0x7b5a36,dc);
 rail(-17,17,BZ-4.5,BZ-4.4);rail(-17,5,BZ+4.4,BZ+4.5);rail(7,17,BZ+4.4,BZ+4.5);rail(-17,-16.9,BZ-4.5,BZ+4.5);rail(19.9,20,BZ-2.5,BZ+2.5);
 for(let x=-16;x<=16;x+=4)for(const sz of[-4.45,4.45])if(!(sz>0&&x>4&&x<8))bb(x,2.05,BZ+sz,.07,.9,.07,0xd8d4c8,dc);
 bb(-11,4.1,BZ,8,5,7,0xd8d4c8);bb(-11,5.3,BZ+3.52,6.6,1,.06,0x26323a,dc);bb(-6.98,5.3,BZ,.06,1,5.6,0x26323a,dc);bb(-13,8,BZ,1.6,2.8,1.6,0x8a2a22,{col:false});
 bb(1,2.9,BZ-2.6,6,2.6,2.5,CC[1],{t:'ribs'});bb(9,2.9,BZ-2.6,6,2.6,2.5,CC[0],{t:'ribs'});bb(13,5,BZ-3.6,.2,7,.2,0x444444,{col:false});blink(13,8.7,BZ-3.6);
 let fm=0;anims.push(dt=>{fm-=dt;if(fm<=0&&!sail.sunk){fm=.4;puff(new V3(-13+bg.position.x,9.6,BZ),0x55524e,.35,3,new V3(.7,1.2,.2),.3);}});
 stairs(6,-27.9,0,-1,1.6,1.6,0x6a6a66);addNode(6,-32.4,1.6);addNode(-4,-33.3,1.6);addNode(13,-33.3,1.6);
 for(const x of[-24,-18,-6,0,6,18,24])container(x,-7,[CC[(x+30)/6%6|0],CC[(x+48)/6%6|0]],2);
 container(0,20,[CC[3],CC[1],CC[4]],3);container(0,22.5,[CC[2],CC[0],CC[5]],3);stairs(17.4,20,-1,0,7.8,1.6,0x6a6a66);addNode(0,20,7.8);
 box(-82,1.2,41,.3,2.4,42,0x6a6f72,{nav:true});box(-82,1.2,86,.3,2.4,32,0x6a6f72,{nav:true});for(const z of[62,70])box(-82,1.6,z,.7,3.2,.7,0x8c8c86);blink(-82,3.5,62);
 container(0,62,[CC[4],CC[1]],2);container(0,64.5,[CC[0],CC[2]],2);stairs(-12.6,62,1,0,5.2,1.6,0x6a6a66);addNode(0,62,5.2);
 container(-22,40,[CC[0],CC[3]],2);container(-22,43,[CC[2]],1);container(-30,20,[CC[1],CC[4]],2,'z');container(-19,6,[CC[5]],1);container(20,44,[CC[3],CC[1]],2);container(20,47,[CC[4]],1);container(28,22,[CC[2],CC[0]],2,'z');container(17,4,[CC[1]],1);container(36,-4,[CC[5],CC[3]],2);
 container(-18,-15,[CC[2]],1);container(20,-15,[CC[0],CC[4]],2);container(-36,52,[CC[1],CC[5]],2,'z');container(38,56,[CC[2]],1,'z');container(-8,84,[CC[3]],1);container(12,88,[CC[4],CC[0]],2);
 building(-52,34,18,7,30,0x8a949a,1);building(56,30,18,6,26,0x9a9488,0);crane(-30,-16);crane(34,-16);
 for(let x=-44;x<=44;x+=8)if(Math.abs(x-6)>2)box(x,.25,-29.3,.4,.5,.4,0x2a2a2a,{col:false});
 [[-38,-8],[42,10],[-14,52],[14,70]].forEach(([x,z],i)=>crateStack(x,z,i));mkVehicle('jeep',-34,0xc9a13a,-4,true);mkVehicle('truck',42,0x4f5a66,24,true);
 [[-9,-21,0x2f6f8e],[-10,-22,0x7a2f24],[24,-22,0x35402e],[-41,12,0x4a4a44],[9,58,0x7a2f24]].forEach(([x,z,c])=>barrel(x,z,c));flag(-52,7,34,0x2f6f8e);stack(60,6,34);birds(9);
 return{start:{x:0,y:5.2,z:62},ex:{x:-78,y:0,z:66},onDown:()=>{const q=Ppos();enemies.forEach(o=>{if(o.alive&&!o.aboard)hear(o,q,.9);});},alarm:{x:-41.6,z:16},boat:bg,boatZ:BZ,sail:300,optCharges:true,chargeLabel:'Or sink her: charges on the hull',charges:[[-8,-29.3,.6,-1.5],[11,-29.3,.6,-1.5]],
  kill:'Kill the smuggler before the boat sails',win:'The smuggler never left port.',
  spawns:[{path:[[13,-33.3,1.6],[-6.2,-33.3,1.6,16]],target:true,speed:1.1,aboard:true},{x:-11,z:BZ,y:6.6,yaw:Math.PI,range:85,gun:0,aboard:true},{x:16,z:-35.5,y:1.6,yaw:Math.PI,aboard:true},
   {x:3.6,z:-25.5,yaw:Math.PI},{x:8.4,z:-25.5,yaw:Math.PI},{path:[[-40,-24],[40,-24]]},{path:[[-14,10],[20,10],[20,32],[-14,32]]},{x:-48,z:22,y:7,yaw:0,range:80,gun:0},{x:30,z:-10,yaw:Math.PI,range:60},{path:[[-40,-2],[-40,18]]},{x:-25,z:23.5,yaw:Math.PI/2+.6,range:45},{x:33.5,z:25,yaw:-Math.PI/2-.6,range:45},{path:[[-66,58],[-66,74]],range:50}],
  host:[{x:-27,z:20},{x:31.2,z:22}],crates:[[1.8,64.6,5.2],[-30,-9,0]],reinf:[-110,30]};}
function addFriend(){const h=makeHuman({cloth:0x5f7a96,gear:0x34465a,gun:1,skin:0xb98560});world.add(h.g);const f={g:h.g,h,hits:h.hits,x:0,y:0,z:0,yaw:0,alive:true,hp:100,friend:true,wp:Math.random()*6,amp:0,cr:0,aim:-.3,fireT:1+Math.random()*2,dT:0};h.hits.forEach(m=>m.userData.ent=f);friends.push(f);return f;}
function friendDown(f){if(!f.alive)return;f.alive=false;f.h.blob.visible=false;f.dT=0;f.death=Math.random()<.5?'back':'front';f.dRate=2.2;const n=friends.filter(q=>q.alive).length;tone(180,.08,.5,'sawtooth',90);say(`A team member is down. ${n} left.`,3.5);if(n<2)finish(false,'Too many of the team were lost.');}
function updHunter(e,dt){let f=null,bd=1e9;for(const q of friends)if(q.alive){const d=dist(e,q);if(d<bd){bd=d;f=q;}}let firing=false;
 if(f){e.chk-=dt;if(e.chk<=0){e.chk=.25;e.seeF=bd<62&&los(new V3(e.x,e.y+1.6,e.z),new V3(f.x,1.1,f.z));}
  if(bd>32||!e.seeF)navTo(e,{x:f.x,y:0,z:f.z},4.2,dt);
  else{firing=true;turnTo(e,f.x,f.z,dt*6);e.fireT-=dt;if(e.fireT<=0){e.fireT=(2+Math.random())/DF.fire;e.spotted=true;const from=e.gd?new V3(e.x,e.y+1.45,e.z):e.h.guns[0].localToWorld(new V3(0,.02,-.6)),to=new V3(f.x,1.1,f.z),pd=dist(e,P);
    muzzle(from,to.clone().sub(from).normalize(),false);nz(.3*att(pd,110)+.03,1100,.22,'lowpass',Math.min(.4,pd/340));const hit=Math.random()<.11*DF.acc;if(!hit)to.add(new V3((Math.random()-.5)*2.4,(Math.random()-.3)*1.5,(Math.random()-.5)*2.4));tracer(from,to,0xffe08a);
    if(hit){f.hp-=34;puff(to,0x8a1a12,.16);if(f.hp<=0)friendDown(f);}}}}
 const d2=Math.hypot(e.x-e.px,e.z-e.pz),sp=d2/dt;e.px=e.x;e.pz=e.z;e.wp+=d2*4.2/(1+sp*.12);e.amp+=((d2>1e-4?Math.min(.85,.3+sp*.09):0)-e.amp)*Math.min(1,dt*10);e.aim+=((firing?0:-.2)-e.aim)*Math.min(1,dt*6);e.h.gun.rotation.x=e.aim;pose(e.h,e.wp,e.amp,0);place(e);}
function lampAt(x,y,z,col,int,dst,r,flood){const b=new THREE.Mesh(new THREE.SphereGeometry(flood?.3:.14,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));b.position.set(x,y,z);world.add(b);solids.push(b);
 const l=new THREE.PointLight(col,int,dst,1.4);l.position.set(x,y-.2,z);world.add(l);const hl=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:col,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending}));hl.position.set(x,y,z);hl.scale.setScalar(flood?6:1.8);world.add(hl);
 const o={x,z,on:true,l,b,hl,r,flood:!!flood,i0:int};b.userData.lamp=o;lamps.push(o);return o;}
function buildRefinery(){terrain(0x4c4a44);mist(-60,60,-45,35,8,0x8f9bb0,.06,.8);const n={nav:true},dc={solid:false},nc={col:false},FM=new THREE.MeshStandardMaterial({color:0x9aa0a4,transparent:true,opacity:.26,side:THREE.DoubleSide,roughness:1});
 const fence=(x,z,w,d)=>{const m=new THREE.Mesh(BX(w,2.4,d),FM);m.position.set(x,1.2,z);world.add(m);boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,top:2.4,bot:0,nav:true});const L=Math.max(w,d),k=Math.round(L/6);for(let i=0;i<=k;i++)box(w>d?x-w/2+L*i/k:x,1.3,w>d?z:z-d/2+L*i/k,.12,2.6,.12,0x3a3d40,dc);};
 fence(-29,35,42,.15);fence(29,35,42,.15);fence(0,-45,100,.15);fence(50,-5,.15,80);fence(-50,-27.5,.15,35);fence(-50,2,.15,8);fence(-50,22.5,.15,25);blink(-8,2.8,35);blink(8,2.8,35);
 // The quiet way in, for a man with only a pistol: from the rocks where he starts, broken walls and long grass run up the west
 // side to a cut in the fence, in the dark between two floodlights. The loose mesh hangs outward beside it.
 {const m=new THREE.Mesh(BX(.04,2.2,2.4),FM);m.position.set(-50.9,1.05,10.6);m.rotation.set(.12,.55,.3);world.add(m);const w=0x5f5d57;
  box(-51,.62,51,4.4,1.25,.45,w);box(-47.2,.45,51,2.2,.9,.45,w);box(-63.5,.62,37,.45,1.25,4.4,w);box(-63.5,.4,33.6,.45,.8,1.6,w);box(-62,.62,19,.45,1.25,4,w);box(-54,.62,4.4,.45,1.25,2.6,w);
  rock(-36,68.4,1.8,0x4a4842);rock(-34.2,71.2,1.25,0x45433d);rock(-38.6,66.6,.95,0x4a4842);grass(-44,57,4,0x4d5236);grass(-61,44.5,4,0x4d5236);grass(-65,28,3.6,0x4d5236);grass(-56.5,10,3.6,0x4d5236);}
 box(0,2,96,40,4,20,0x45433d,n);spur(0,78,0,1,4,4);addNode(0,88,4);box(0,.02,56,6,.04,42,0x3a3833,{solid:false,t:'road'});
 const tank=(x,z,r,h)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),M(0xb9b6ac));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;world.add(m);solids.push(m);const s=r*.75;boxes.push({x0:x-s,x1:x+s,z0:z-s,z1:z+s,top:h,bot:0,nav:true});
  for(const[yy,c,t]of[[h*.33,0x7a4a34,.5],[h-.15,0x8a8880,.3]]){const b=new THREE.Mesh(new THREE.CylinderGeometry(r+.06,r+.06,t,20),M(c));b.position.set(x,yy,z);world.add(b);}box(x,h/2,z+r+.1,.5,h,.08,0x3a3d40,dc);blink(x,h+.4,z);};
 tank(-30,-25,7,9);tank(-12,-28,6,8);tank(28,-26,8,10);tank(34,6,6,8);
 for(const x of[6,11]){const m=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.6,22,12),M(0x9a9c9e));m.position.set(x,11,-32);m.castShadow=true;world.add(m);solids.push(m);boxes.push({x0:x-1.3,x1:x+1.3,z0:-33.3,z1:-30.7,top:22,bot:0,nav:true});for(const yy of[7,14,20]){const rg=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,.15,12),M(0x3a3d40));rg.position.set(x,yy,-32);world.add(rg);}blink(x,22.4,-32);}
 const pipe=(x0,z0,x1,z1,y,c)=>{const L=Math.hypot(x1-x0,z1-z0),m=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,L,8),M(c));m.position.set((x0+x1)/2,y,(z0+z1)/2);if(x0===x1)m.rotation.x=Math.PI/2;else m.rotation.z=Math.PI/2;m.castShadow=true;world.add(m);solids.push(m);};
 pipe(-40,-12,20,-12,3.2,0x8a8880);pipe(-40,-12.6,20,-12.6,3.2,0x7a4a34);pipe(-40,-11.4,20,-11.4,3.7,0x9a9c9e);pipe(18,-12,18,9,3.2,0x8a8880);pipe(18.6,-12,18.6,9,3.2,0x7a4a34);
 for(let x=-40;x<=20;x+=10)for(const dz of[-13,-11])box(x,1.9,dz,.2,3.8,.2,0x3a3d40,nc);for(let z=-6;z<=6;z+=6)box(18.3,1.6,z,.2,3.2,.2,0x3a3d40,nc);
 let sv=0;anims.push(dt=>{sv-=dt;if(sv<=0){sv=.5;puff(new V3(-18+Math.random(),3.6,-12),0x9aa0a6,.25,2.2,new V3(.3,1.1,.1),.22);puff(new V3(18.3,3.5,2),0x9aa0a6,.22,2,new V3(.2,1,.2),.2);}});
 box(44,13,-39,.5,26,.5,0x3a3d40,nc);{const fl=[0xff8a2a,0xffd070].map((c,i)=>{const q=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));q.position.set(44,27+i*.5,-39);world.add(q);return q;}),l=new THREE.PointLight(0xff9a40,1,90,1.3);l.position.set(44,26,-39);world.add(l);
  anims.push(()=>{const f=.85+Math.sin(tNow*11)*.1+Math.sin(tNow*6.3)*.08;fl[0].scale.set(3.4*f,5*f,1);fl[1].scale.set(1.8*f,3*f,1);l.intensity=.9*f;});}
 building(-34,12,12,4,10,0x6a7074,0);building(-4,22,10,3.5,8,0x70706a,0);building(20,12,8,3.5,6,0x6a7074,0);stack(-36,4,10);
 const docs=[[-24,21],[2,-22],[40,22]];docs.forEach(([x,z])=>{box(x,2.7,z,4.6,.16,3.6,0x4a4f52,nc);for(const a of[-2.1,2.1])for(const b of[-1.6,1.6])box(x+a,1.35,z+b,.12,2.7,.12,0x3a3d40,nc);box(x,.42,z,1.5,.84,.8,0x5a4630);
  const pp=new THREE.Mesh(BX(.5,.02,.36),new THREE.MeshBasicMaterial({color:0xf2efe6}));pp.position.set(x-.2,.86,z);world.add(pp);lampAt(x+.55,1.2,z,0xffd9a0,.7,9,5,false);});
 {const g=box(24,1,31.5,3,2,1.8,0x4f5a3e);g.userData.gen=true;box(25,2.4,31.5,.25,.9,.25,0x2a2a2a,nc);lampAt(22.2,2.3,31.5,0xff5040,.35,5,.5,false);}
 for(const[x,z]of[[-46,31],[46,31],[-46,-41],[46,-41],[0,-5]]){box(x,4.5,z,.22,9,.22,0x3a3d40,nc);box(x,9.1,z,1.2,.4,.5,0x2a2c2e,dc);lampAt(x,8.8,z,0xdfe8ff,1.7,50,17,true);}
 const gen={down:false,t:0};
 [[-14,10],[8,-30],[42,-2],[-40,-34]].forEach(([x,z],i)=>crateStack(x,z,i));mkVehicle('truck',-16,0x4a5058,-2,true);mkVehicle('jeep',6,0x5a5f3c,31,true);
 grass(-20,50,5,0x4d5236);grass(18,47,4.5,0x4d5236);grass(-60,-18,4.5,0x4d5236);grass(60,6,4.5,0x4d5236);grass(-2,64,4,0x4d5236);grass(-58,26,4,0x4d5236);scrub(0x3f4238,40);
 return{start:{x:-40,y:0,z:72},ex:{x:-40,y:0,z:75},alarm:{x:-27.4,z:9},noKill:true,only:2,docs:true,gen,star2:['Never spotted',()=>!stats.seen],charges:docs.map(([x,z])=>[x,z+1]),chargeLabel:'Photograph the documents',chargeHint:'Press F to open the folder',chargeSay:'Documents photographed',win:'Three sets of papers on film and nobody dead.',
  genDown(p){if(gen.down)return;gen.down=true;gen.t=90/Math.sqrt(DF.fire);lamps.forEach(l=>{if(l.flood&&l.on){l.on=false;l.l.intensity=0;l.hl.visible=false;l.b.material.color.set(0x2a2a2a);}});for(let i=0;i<4;i++)puff(p.clone().add(new V3((Math.random()-.5),Math.random(),(Math.random()-.5))),0xffd27a,.2,.5);tone(220,.12,1.2,'sawtooth',40);noiseAt(p,30,.5);say('Generator down. The floodlights are out.',3.5);},
  tick(dt){if(alarm.on&&planted<charges.length)return finish(false,'The alarm went up and the papers were burned before you reached them.');if(gen.down){gen.t-=dt;if(gen.t<=0){gen.down=false;lamps.forEach(l=>{if(l.flood&&!l.shot){l.on=true;l.l.intensity=l.i0;l.hl.visible=true;l.b.material.color.set(0xffffff);}});tone(60,.1,1,'sawtooth',180);say('Backup power is on. The floodlights are back.',3.5);}}},
  spawns:[{x:-30,z:-25,y:9,yaw:Math.PI,range:70,gun:0},{x:-5,z:37.6,yaw:Math.PI},{x:5,z:37.6,yaw:Math.PI},{x:-52.5,z:-6,yaw:Math.PI/2},{path:[[-45,27],[45,27],[45,-41],[-45,-41]]},{path:[[-22,2],[8,2],[8,-16],[-22,-16]]},{path:[[26.5,15],[45,15],[45,-15],[26.5,-15]]},{path:[[-44,-4],[-24,-4]]},
   {x:-20.4,z:21.5,yaw:-Math.PI/2},{x:5.6,z:-22.6,yaw:Math.PI},{x:36.4,z:22,yaw:Math.PI/2},{x:20.2,z:31.6,yaw:Math.PI},{path:[[-12,11],[10,13]]}],
  host:[],crates:[[-42.5,74,0],[-46,-8,0]],reinf:[0,-72]};}
function pine(x,z,h){const tr=new THREE.Mesh(new THREE.CylinderGeometry(.14,.2,h*.35,6),M(0x4a3a2a));tr.position.set(x,h*.175,z);world.add(tr);solids.push(tr);
 for(let i=0;i<3;i++){const r=h*(.3-.07*i),c=new THREE.Mesh(new THREE.ConeGeometry(r,h*.38,7),M(i===2?0xe8eef2:0x2f4a34));c.position.set(x,h*(.42+.22*i),z);c.rotation.y=rnd()*6;c.castShadow=true;world.add(c);solids.push(c);
  if(i<2){const sn=new THREE.Mesh(new THREE.ConeGeometry(r*.72,h*.14,7),M(0xe8eef2));sn.position.set(x,h*(.42+.22*i)+h*.13,z);world.add(sn);}}
 boxes.push({x0:x-.3,x1:x+.3,z0:z-.3,z1:z+.3,top:h,bot:0});}
function buildPass(){terrain(0xe6ebef,0xc9d1d8);mist(-165,165,-45,45,16,0xffffff,.16,1.2);const n={nav:true},PT=[[-120,4],[-80,-6],[-45,2],[-10,-8],[25,0],[60,-8],[95,2],[125,-4]],SEG=[];let LEN=0;
 for(let i=0;i<PT.length-1;i++){const dx=PT[i+1][0]-PT[i][0],dz=PT[i+1][1]-PT[i][1],l=Math.hypot(dx,dz);SEG.push({x:PT[i][0],z:PT[i][1],dx:dx/l,dz:dz/l,l,s:LEN});LEN+=l;
  const m=new THREE.Mesh(BX(l+1,.05,2.4),M(0xaab6c2));m.position.set(PT[i][0]+dx/2,.03,PT[i][1]+dz/2);m.rotation.y=-Math.atan2(dz,dx);m.receiveShadow=true;world.add(m);}
 const at=sd=>{let g=SEG[0];for(const q of SEG)if(sd>=q.s)g=q;const t=sd-g.s;return{x:g.x+g.dx*t,z:g.z+g.dz*t,yaw:Math.atan2(-g.dx,-g.dz)};},nearPath=(x,z)=>{for(let sd=-10;sd<=LEN+10;sd+=4){const q=at(sd);if(Math.hypot(q.x-x,q.z-z)<6)return true;}return false;};
 const NS=[{x:-64,y:0,z:-54},{x:-8,y:0,z:-60},{x:36,y:0,z:-58},{x:62,y:3.5,z:-30.2},{x:104,y:0,z:-52}],nearNest=(x,z)=>NS.some(q=>Math.hypot(q.x-x,q.z-z)<6);
 for(const q of NS)if(!q.y)box(q.x,.45,q.z+.9,2.4,.9,.5,0xcfd6dc,{col:false});
 box(0,7,86,300,14,30,0xaab2b9,n);spur(22,46.2,0,1,14,5);for(let x=-130;x<=130;x+=26)addNode(x,80,14);for(let x=-121;x<=121;x+=22)box(x,14.55,71.7,3.2,1.1,.8,0x8a7d5e);box(0,14.04,86,300,.08,30,0xe8eef2,{solid:false});box(0,.03,-24,340,.06,6,0xb5d3e2,{solid:false});
 building(62,-32,8,3.5,6,0x6a5a48,0);box(62,3.95,-32,8.8,.4,6.8,0xe8eef2,{solid:false});stack(64,3.5,-33);box(20,.5,-24,3,1,8,0x5a4630,{solid:false,t:'wood'});
 for(let i=0;i<60;i++){const x=(rnd()*2-1)*165,z=-70+rnd()*132;if(nearPath(x,z)||nearNest(x,z)||z>62||blocked(x,z,0,1.2))continue;pine(x,z,5+rnd()*4);}
 for(let i=0;i<26;i++){const x=(rnd()*2-1)*150,z=-58+rnd()*112;if(nearPath(x,z)||nearNest(x,z)||blocked(x,z,0,2.5))continue;rock(x,z,1+rnd()*1.8,rnd()<.6?0xcfd6dc:0x9aa2a8);}
 for(const[x,z,w]of[[-60,24,9],[-5,22,8],[44,22,9],[96,-26,8],[-100,-26,8]])box(x,.6,z,w,1.2,.25,0x7a6a55,n);
 birds(5);
 const T={s:0,len:LEN,w:0},free=(x,z)=>{for(let r=0;r<8;r+=1.5)for(let a=0;a<6.3;a+=.8){const qx=x+Math.cos(a)*r,qz=z+Math.sin(a)*r;if(!blocked(qx,qz,0,.6))return[qx,qz];}return[x,z];};
 const WV=[{at:14,m:'Contact north',p:[[-92,-44],[-84,-48],[-76,-42]]},{at:62,m:'Contact south, below your ridge',p:[[-30,46],[-22,50],[-14,44],[-38,48]]},{at:108,m:'Contact north',p:[[10,-50],[18,-46],[26,-52],[34,-44]]},
  {at:152,m:'Contact on both sides',p:[[62,-42],[70,-44],[78,-38],[58,44],[66,48]]},{at:198,m:'Last push. Contact all round',p:[[120,-36],[128,-30],[132,-40],[110,40],[118,44],[142,8]]}];
 for(let i=0;i<4;i++){const f=addFriend(),q=at(-i*2.6);f.x=q.x;f.z=q.z;f.yaw=q.yaw;f.g.position.set(f.x,0,f.z);f.g.rotation.y=f.yaw;}
 return{start:{x:-100,y:14,z:74},ex:{x:-100,y:14,z:74},noExfil:true,team:T,ammo:20,nests:NS,aim:2.4,safeT:1,win:'The team is across the pass.',star2:['No one lost',()=>friends.every(f=>f.alive)],star3:['Accuracy of 60% or better',()=>stats.shots>0&&stats.hits/stats.shots>=.6],
  tick(dt){const hs=enemies.filter(e=>e.alive&&e.hunt);if(stats.t>2)T.s+=(hs.length?1:3.1)*dt;
   if(T.w<WV.length&&T.s>=WV[T.w].at){const w=WV[T.w++],pts=w.p.slice();for(let k=0;k<Math.max(0,diff-1);k++)pts.push([w.p[k][0]+4,w.p[k][1]+3]);pts.forEach(([x,z],k)=>{const[fx,fz]=free(x,z),e=spawn({x:fx,z:fz,hunt:true},k,true);e.fireT=1+Math.random();});if((T.w===2||T.w===4)&&!enemies.some(e=>e.alive&&e.duel)){const q=NS[T.w];spawn({x:q.x,y:q.y,z:q.z,yaw:Math.PI,duel:true,gun:0},0,true);say(w.m+'. A marksman is hunting you',4.5);}else say(w.m,3.5);tone(520,.06,.12);tone(520,.06,.12,'square',0,.2);}
   friends.forEach((f,i)=>{if(!f.alive){deathAnim(f,dt);return;}const q=at(T.s-i*2.6),mv=Math.hypot(q.x-f.x,q.z-f.z),sp=mv/dt;f.x=q.x;f.z=q.z;let tg=null,bd=58;for(const e of hs){const d=dist(e,f);if(d<bd){bd=d;tg=e;}}
    if(tg){turnTo(f,tg.x,tg.z,dt*5);f.fireT-=dt;if(f.fireT<=0){f.fireT=2+Math.random()*1.5;const from=f.h.guns[0].localToWorld(new V3(0,.02,-.6)),to=new V3(tg.x,tg.y+1.1,tg.z);if(los(from,to)){muzzle(from,to.clone().sub(from).normalize(),false);nz(.25*att(dist(f,P),110)+.03,1300,.2);tracer(from,to.clone().add(new V3((Math.random()-.5)*2,Math.random(),(Math.random()-.5)*2)),0xcfe6ff);if(Math.random()<.03){kill(tg,false,{dir:to.clone().sub(from).normalize(),part:'body'});stats.kills--;hsT=0;}}}}
    else f.yaw+=wrap(q.yaw-f.yaw)*Math.min(1,dt*5);
    f.wp+=mv*4.2/(1+sp*.12);f.amp+=((mv>1e-4?Math.min(.85,.3+sp*.09):0)-f.amp)*Math.min(1,dt*10);f.cr+=((tg?.9:0)-f.cr)*Math.min(1,dt*6);f.aim+=((tg?0:-.3)-f.aim)*Math.min(1,dt*6);f.h.gun.rotation.x=f.aim;pose(f.h,f.wp,f.amp,f.cr);f.g.position.set(f.x,0,f.z);f.g.rotation.y=f.yaw;});
   if(T.s-3*2.6>=LEN&&!hs.length)finish(true,this.win);},
  spawns:[],host:[],crates:[[-96,78,14],[-20,78,14],[60,78,14]],reinf:[0,-90]};}
function civStep(c,dt){if(c.gone)return;const S=CFG.spots,ox=c.x,oz=c.z;
 if(c.panic){const d=CFG.door,dx=d.x-c.x,dz=d.z-c.z,l=Math.hypot(dx,dz);if(l<1.3){c.gone=true;c.g.visible=false;if(c.target){c.hidden=true;finish(false,'He got inside the house and will not come out again today.');}return;}turnTo(c,d.x,d.z,dt*8);moveEnt(c,dx/l*4.4*dt,dz/l*4.4*dt,.3);if(Math.hypot(c.x-ox,c.z-oz)<.02){c.x+=dx/l*4.4*dt;c.z+=dz/l*4.4*dt;}}
 else if(c.still){}
 else if(c.wait>0){c.wait-=dt;if(c.look&&!c.hidden)turnTo(c,c.look.x,c.look.z,dt*2);if(c.wait<=0){if(c.hidden){c.hidden=false;c.g.visible=true;}
   let s,tx,tz,k=0;do{s=S[Math.random()*S.length|0];tx=s.x+(Math.random()-.5)*2*s.r;tz=s.z+(Math.random()-.5)*2*s.r;}while(blocked(tx,tz,0,.5)&&++k<20);
   if(c.target&&Math.random()<.28){c.tx=CFG.door.x;c.tz=CFG.door.z+1.2;c.toDoor=true;}else{c.tx=tx;c.tz=tz;c.toDoor=false;}c.look=s;c.stk=0;}}
 else{const dx=c.tx-c.x,dz=c.tz-c.z,l=Math.hypot(dx,dz);if(l<.6||c.stk>2.5){if(c.toDoor&&l<.6){c.hidden=true;c.g.visible=false;c.spotted=false;c.wait=9+Math.random()*6;}else c.wait=4+Math.random()*9;c.toDoor=false;}
  else{turnTo(c,c.tx,c.tz,dt*5);moveEnt(c,dx/l*c.sp*dt,dz/l*c.sp*dt,.3);if(Math.hypot(c.x-ox,c.z-oz)<c.sp*dt*.3)c.stk+=dt;else c.stk=0;}}
 const mv=Math.hypot(c.x-ox,c.z-oz),sp=mv/dt;c.wp+=mv*4.2/(1+sp*.12);c.amp+=((mv>1e-4?Math.min(.85,.3+sp*.09):0)-c.amp)*Math.min(1,dt*10);pose(c.h,c.wp,c.amp,0);c.g.position.set(c.x,c.y,c.z);c.g.rotation.y=c.yaw;}
function freeSpot(x,z){for(let r=0;r<9;r+=1.5)for(let a=0;a<6.3;a+=.8){const qx=x+Math.cos(a)*r,qz=z+Math.sin(a)*r;if(!blocked(qx,qz,0,.6)&&floorAt(qx,qz,0)===0)return[qx,qz];}return[x,z];}
function buildRange(){terrain(0xc9a67a,0xc0915f);const SB=0x8a7d5e,dc={solid:false},DL={cloth:0xd8cdb0,gear:0xb9ab88,skin:0xcbbd9c,helmet:false},dm=(x,z)=>({x,z,y:0,script:true,look:DL,yaw:Math.PI});
 box(0,.03,45,7,.06,34,0xb89a70,{solid:false,t:'road'});flag(0,0,50,0xf2efe6);box(0,.3,43,8,.6,.7,SB);box(0,1,36.5,7,2,.7,0xcaa877,{t:'plaster'});box(0,.5,29,12,1,.7,SB);box(0,1.04,29,11.6,.1,.5,0x7d7154,dc);
 for(const sx of[-1,1]){for(let z=34;z<=62;z+=4)box(sx*7,.5,z,.14,1,.14,0x6b5136,dc);box(sx*7,.85,48,.08,.08,28,0x6b5136,dc);}
 box(0,3,-138,90,6,5,0xb58d5f,{t:'rock'});for(const[x,z,d]of[[-6,-20,50],[5,-120,150],[15,-70,100]]){box(x-2.4,.6,z,.12,1.2,.12,0x4a4030,dc);box(x-2.4,1.35,z,.9,.5,.06,0xe8e2d0,dc);}
 box(0,.12,-50,34,.24,.5,0x4a4030,dc);
 tent(31,3,4.5,6,2.4,0x8a8460,'z');tent(37,9,4.5,6,2.4,0x8a8460,'z');box(33.5,.6,12,1.2,1.2,1.2,0x7b5a36);barrel(29,-2,0x35402e);box(20,1.1,8,.6,2.2,7,0xcaa877,{t:'plaster'});
 for(let i=0;i<16;i++){const x=(rnd()*2-1)*120,z=(rnd()*2-1)*110-10;if(Math.abs(x)<24&&z>-130)continue;if(!blocked(x,z,0,3))rock(x,z,1.2+rnd()*2,rnd()<.5?0x9a7d62:0x8a6d52);}
 for(const[x,z]of[[-18,40],[22,52],[-30,8],[44,30],[-26,-40],[30,-60]])palm(x,z,5+rnd()*2.5);grass(-16,56,4,0xa9a45a);grass(18,38,4,0xa9a45a);scrub(0x9a8a5a,40);birds(3);
 const S={i:0,hold:{done:false},h0:0,hp0:0,t:0},T=MOB?['Push the left stick to walk to the white flag','Push the stick past its ring to sprint, then tap CROUCH to slide','Tap JUMP to clear the low wall','Tap JUMP twice at the tall wall to climb over it, then go to the sandbags','Tap SCOPE, aim, then tap FIRE to hit the near dummy, 50 m out','Hit the far dummy at 150 m. Bullets drop, so aim with the lower marks. The zoom button changes magnification','Hold STEADY while scoped to calm your aim. Score a headshot on one of the three dummies','Hit the moving dummy. Aim a little ahead of it','Shoot the red alarm box on its post to your left','Look at the guard by the tents on your right to mark him','Tap STONE to throw a stone. Guards walk over to check the noise','Tap CROUCH, come up behind the guard and tap the action button','Tap USE at the green crate for supplies','Tap MED to use a medkit']
  :['Walk to the white flag with W A S D','Hold Shift to sprint, then press C to slide','Press Space to jump the low wall','Press Space twice at the tall wall to climb over it, then go to the sandbags','Press Q to scope and shoot the near dummy, 50 m out','Shoot the far dummy at 150 m. Bullets drop, so aim with the lower marks. Scroll to zoom','Hold Shift while scoped to steady your aim. Score a headshot on one of the three dummies','Hit the moving dummy. Aim a little ahead of it','Shoot the red alarm box on its post to your left','Look at the guard by the tents on your right to mark him','Press T to throw a stone. Guards walk over to check the noise','Press C to crouch, come up behind the guard and press E','Press F at the green crate for supplies','Press H to use a medkit'];
 const E=k=>enemies[k],heads=()=>enemies.filter(e=>e.hd),C=[()=>Math.hypot(P.x,P.z-50)<3,()=>P.slide>0,()=>P.z<42&&Math.abs(P.x)<9,()=>(stats.mantle||0)>0&&P.z<34&&Math.abs(P.x)<9,()=>!E(0).alive,()=>!E(1).alive,()=>stats.hs>S.h0,()=>!E(5).alive,()=>!alarm.pos,()=>E(6).spotted,()=>(stats.stones||0)>0,()=>!E(6).alive,()=>crates[0].used,()=>P.hp>S.hp0+1],
  MK=[[0,50],null,[0,41],[0,35],[-6,-20],[5,-120],[15,-70],null,[-14,14],[26,8],null,[26,8],[-10,22],null];
 const enter=()=>{if(S.i>=C.length){S.hold.done=true;say('Course complete. Go to the red flare',5);tone(660,.07,.2,'sine');tone(880,.07,.3,'sine',0,.16);return;}say(tk(T[S.i]),8);tick(700,.05,.08);if(S.i===6){S.h0=stats.hs;heads().forEach(e=>e.hd=2);}if(S.i===13){P.hp=Math.min(P.hp,P.max*.5);S.hp0=P.hp;P.med=Math.max(1,P.med);}};
 return{start:{x:0,y:0,z:60},ex:{x:14,y:0,z:64},alarm:{x:-14,z:14,dz:0},hold:S.hold,st:S,win:'Course complete. You are ready for the contracts.',
  star2:['Finished inside 5:00',()=>stats.t<=300],star3:['Accuracy of 50% or better',()=>stats.shots>0&&stats.hits/stats.shots>=.5],
  objs(){return S.hold.done?[[true,'Finish the training course']]:[[false,`Training step ${S.i+1} of ${C.length}`],[false,T[S.i]]];},
  marks(){const m=S.hold.done?null:MK[S.i];return m?[[m[0],m[1],'#ffffff','x','GO']]:[];},
  tick(dt){S.t+=dt;if(S.t<1.2)return;if(!S.on){S.on=true;enter();}
   const d=E(5);if(d&&d.alive){d.mt=(d.mt||0)+dt;const a=d.mt*.26;d.x=Math.sin(a)*12;d.yaw=Math.cos(a)>0?-Math.PI/2:Math.PI/2;pose(d.h,d.mt*5,.5,0);place(d);}
   if(S.i===6&&stats.hs<=S.h0&&!enemies.some(e=>e.hd&&e.alive)){S.rs=(S.rs||0)+dt;if(S.rs>1.2){S.rs=0;for(const x of[12,15,18]){const q=spawn(dm(x,-70),0);q.hd=2;q.dum=true;}say('Body hits do not count here. Aim for the head',4);}}
   if(!S.hold.done&&C[S.i]()){S.i++;enter();}},
  spawns:[dm(-6,-20),dm(5,-120),dm(12,-70),dm(15,-70),dm(18,-70),dm(0,-50),{x:26,z:8,y:0,script:true,yaw:-Math.PI/2}],host:[],crates:[[-10,22,0]],reinf:[0,-150]};}
function buildStrip(){terrain(0xc4a57c,0xb08a62);mist(-110,110,-20,90,6,0xe8d2ac,.06,1.4);const n={nav:true},nc={col:false},LEAVE=150;
 box(-50,6,132.5,90,12,35,0xb99468,n);spur(-50,93.4,0,1,12,6);addNode(-50,118,12);
 box(0,.03,-40,170,.06,12,0x5c5a55,{solid:false,t:'road'});for(let x=-80;x<=80;x+=16)box(x,.07,-40,5,.03,.35,0xd8d2c0,{solid:false,col:false});
 building(-40,-62,20,7,14,0x8f8a7c,1);building(10,-60,8,3.6,6,0xb8a684,0);box(10,3.3,-55.6,8.6,.2,3,0x6b5136,nc);for(const sx of[-1,1])box(10+sx*4,1.6,-54.3,.14,3.2,.14,0x4a4030,nc);
 tower(-12,-66);for(const[x,z,c]of[[22,-58,0x7a2f24],[23.2,-58.6,0x35402e],[-27,-52,0x35402e],[24,-56.8,0x4a4a44]])barrel(x,z,c);mkVehicle('truck',-22,0x55604a,-52,true);mkVehicle('jeep',26,0x5a5f3c,-50,true);
 [[-52,-50],[30,-62],[52,-30],[-8,-30]].forEach(([x,z],i)=>crateStack(x,z,i));box(62,5,-52,.14,10,.14,0x3a3a36,nc);flag(62,8,-52,0xd8641e);flag(-74,0,-33,0xd8641e);
 for(let x=-70;x<=70;x+=20){box(x,.2,-33.4,.2,.4,.2,0x2a2a2a,nc);box(x,.2,-46.6,.2,.4,.2,0x2a2a2a,nc);}
 const PL=[],pb=(w,h,d,c,x,y,z)=>{const m=box(40+x,y,-40+z,w,h,d,c,{col:false});m.userData.o=[x,y,z];PL.push(m);};pb(9,1.3,1.4,0xd9d4c6,0,1.7,0);pb(2.2,.22,11,0xc9c3b2,.6,2.3,0);pb(1.2,.18,4,0xc9c3b2,-4,2,0);pb(.2,1.4,1.2,0xb3402e,-4.2,2.8,0);pb(1.2,1,.9,0x2a3038,3.2,2.2,0);pb(.3,1.2,.3,0x33332f,2,.6,-1.2);pb(.3,1.2,.3,0x33332f,2,.6,1.2);pb(.2,2.6,.2,0x222222,4.7,1.7,0);
 for(const[x,z,w,ax]of[[-30,30,14,'x'],[26,22,12,'x'],[-70,10,10,'z'],[64,50,12,'x'],[0,62,10,'x']])ruin(x,z,w,2.6,ax);
 const PPT=[[-20,-4],[32,-4],[-20,2],[-7,2],[6,2],[19,2],[32,2],[-72,22],[-53,28],[-34,34],[-43,43],[-52,52],[-62,37],[8,50],[28,45],[48,40],[39,55],[30,70],[19,60],[60,-12]];
 for(let i=0;i<46;i++){const x=(rnd()*2-1)*150,z=-20+rnd()*120;if(Math.abs(x+50)<10&&z>60)continue;if(z<-10||blocked(x,z,0,3.5)||PPT.some(p=>Math.hypot(p[0]-x,p[1]-z)<6.5))continue;rock(x,z,1.3+rnd()*2.6,rnd()<.5?0x9a7d62:0x86694f);}
 for(const[x,z]of[[-92,-70],[84,-74],[-100,20],[104,34],[-20,96],[40,100]])deadTree(x,z);grass(-34,46,5,0xa39a56);grass(30,58,5,0xa39a56);grass(-8,18,4.5,0xa39a56);grass(58,14,4.5,0xa39a56);grass(-66,62,4,0xa39a56);scrub(0x8d8050,70);birds(4);tumble(6);
 const S={t:0,st:0,p:0,pz:0,w:0,off:0,told:0},A=[14,-55],B=[38,-42.2],T=()=>enemies.find(e=>e.target);
 return{start:{x:-50,y:12,z:134},ex:{x:-50,y:12,z:138},alarm:{x:2,z:-56.2},kill:'Kill the Broker before he boards the plane',win:'The Broker never reached his plane.',st:S,safeT:40,seeMax:165,
  star3:['Dropped him with the first shot fired',()=>stats.shots===1||S.first===true],
  warn(){return S.st===0&&S.rush!==undefined?'They are rushing him out. Watch the hut door':S.st===0?`He walks out in ${Math.floor(Math.max(0,LEAVE-S.t)/60)}:${String(Math.floor(Math.max(0,LEAVE-S.t)%60)).padStart(2,'0')}`:S.st<3&&T()&&T().alive?(S.bd!==undefined&&S.st===1?'He is climbing aboard':S.run?'He is running for the plane':'He is walking to the plane'):'';},
  ctx(){return S.st===0&&S.t<LEAVE-12?['Skip wait','KeyN']:null;},
  onKey(c){if(c==='KeyN'&&S.st===0&&S.t<LEAVE-12){S.t=LEAVE-10;say('Skipped ahead. He walks out in ten seconds',3);tone(520,.06,.12);}},
  tick(dt){S.t+=dt;const e=T();if(!e)return;if(!e.alive){if(S.first===undefined)S.first=stats.shots===1;return;}
   if(S.st===0){e.y=-30;e.g.position.y=-30;e.hidden=true;
    if(S.rush===undefined&&S.t<LEAVE-1&&(enemies.some(o=>o.alive&&o.state==='combat')&&S.t>20||alarm.on)){S.rush=[9,7,5][diff]||7;say('They know you are here. He will be rushed to the plane in a few seconds. Watch the hut door',5);tone(900,.06,.1);tone(900,.06,.1,'sine',0,.16);}
    if(S.rush!==undefined)S.rush-=dt;
    if(S.t>=LEAVE||S.rush<=0){S.st=1;S.run=S.rush!==undefined;e.hidden=false;e.x=A[0];e.z=A[1];e.y=0;e.spotted=true;say(S.run?'He is out and running for the plane':'He is out. Forty metres to the plane',4);tone(700,.06,.1);}}
   else if(S.st===1){if(!S.run&&enemies.some(o=>o.alive&&o.state==='combat'))S.run=true;const dx=B[0]-e.x,dz=B[1]-e.z,d=Math.hypot(dx,dz),sp=S.run?2.9:1.25;S.w+=dt;
    if(!S.run&&S.p===0&&d<24){S.p=1;S.pz=4.5;}if(S.pz>0&&!S.run){S.pz-=dt;pose(e.h,0,0,0);}else if(d>.6){e.x+=dx/d*sp*dt;e.z+=dz/d*sp*dt;e.yaw=Math.atan2(-dx,-dz);pose(e.h,S.w*(S.run?9:5.5),S.run?1:.6,0);}else if(S.bd===undefined){S.bd=S.run?2.4:3.2;e.yaw=Math.atan2(-(40-e.x),-(-40-e.z));pose(e.h,0,0,0);say('He is at the door, climbing aboard',3);}else if((S.bd-=dt)>0)pose(e.h,0,0,0);else{S.st=2;S.off=0;e.hidden=true;e.spotted=false;e.y=-30;e.g.position.y=-30;say('He is aboard. The engine is turning over',4);}
    if(S.st===1)place(e);}
   else if(S.st===2){S.off+=dt;const k=Math.max(0,S.off-3),dxp=k*k*2.2,up=Math.max(0,k-5);PL.forEach(m=>{const o=m.userData.o;m.position.set(40+o[0]+dxp,o[1]+up*up*.9,-40+o[2]);});if(S.rs===undefined||(S.rs-=dt)<=0){S.rs=.5;at(40+dxp,-40,()=>nzs(.14*att(Math.hypot(40+dxp-P.x,-40-P.z),160),180,1.2,'lowpass'));}if(S.off>10)finish(false,'The plane took off with the Broker aboard.');}},
  spawns:[{x:14,z:-55,yaw:Math.PI,script:true,target:true},{x:8,z:-53.2,yaw:Math.PI,type:'heavy'},{x:17,z:-52.6,yaw:Math.PI-.3,type:'heavy'},{x:-12,z:-66,y:8.2,yaw:Math.PI,type:'mark'},{x:-40,z:-56.4,y:7,yaw:Math.PI,type:'spot'},
   {path:[[-60,-33],[60,-33]]},{path:[[-20,-22],[32,-22],[32,2],[-20,2]]},{path:[[-72,22],[-34,34],[-52,52]]},{x:40,z:-36,yaw:Math.PI,range:70},{x:60,z:-12,yaw:Math.PI,range:70},{path:[[8,50],[48,40],[30,70]]},{x:-58,z:-46,yaw:Math.PI,range:60}],
  host:[],crates:[[-46,128,12],[-62,-57,0]],reinf:[130,-40]};}
function buildDust(){KEYP=[];terrain(0xc79a66,0xb5824e);mist(-80,80,-70,70,8,0xe0b98a,.09,1.5);const n={nav:true},WL=0xbf9a6a,H=[0xc4a172,0xbd9a6c,0xb8946a,0xc7a678,0xc09d70];
 for(const[x,z,w,d,h,ax,k]of[[-34,-30,9,7,3.4,'x',0],[-16,-44,8,8,3.2,'z',1],[10,-46,10,7,3.6,'x',2],[32,-38,8,9,3.4,'z',3],[-40,-4,8,8,3.2,'z',4],[-6,-14,11,8,4,'x',0],[24,-10,9,7,3.2,'x',1],[-26,22,9,8,3.4,'z',2],[6,26,8,7,3.2,'x',3],[36,18,9,9,3.6,'z',4]])house(x,z,w,d,h,H[k],ax);
 for(const[x,z,w,d]of[[-34,-21.5,14,.6],[-42.5,-30,.6,10],[32,-27,13,.6],[41,-38,.6,12],[6,35.5,13,.6],[-1.5,30,.6,8],[-8,-58,60,.6],[-58,-20,.6,50],[58,-14,.6,60],[-36,40,30,.6],[34,40,34,.6]])box(x,.9,z,w,1.8,d,WL,{nav:true,t:'plaster'});
 tower(-52,10);for(const[x,z]of[[-4,4],[12,2],[-14,8]])tent(x,z,3.6,4.5,2.2,[0x8a4a3a,0x5a6a7a,0x8a8460][(x+20)%3|0],'x');box(2,.5,-28,2.2,1,2.2,0x8a8478,{t:'conc'});box(2,1.6,-28,.14,2.4,.14,0x4a4030,{col:false});
 [[-17,-8],[18,-27],[-30,8],[22,6],[-4,43],[44,-4]].forEach(([x,z],i)=>crateStack(x,z,i));wreck(-22,58,.5,true);wreck(50,56,2.1,false);windpump(66,-50);powerline([[-70,-66],[-30,-64],[10,-64],[50,-62],[90,-60]]);
 for(const[x,z]of[[-53,-46],[54,-24],[-54,30],[24,57],[-12,-62],[62,30],[-66,2]])palm(x,z,5+rnd()*2.5);for(const[x,z,c]of[[-28,-24,0x7a2f24],[28,-30,0x35402e],[8,31,0x4a4a44],[-2,-22,0x35402e]])barrel(x,z,c);
 for(let i=0;i<40;i++){const x=(rnd()*2-1)*150,z=(rnd()*2-1)*150;if(Math.abs(x)<62&&Math.abs(z+8)<56)continue;if(blocked(x,z,0,3.5))continue;rock(x,z,1.2+rnd()*2.4,rnd()<.5?0x9a7450:0x86603f);}
 grass(-10,70,5,0xa9954f);grass(30,84,5,0xa9954f);grass(64,60,4.5,0xa9954f);grass(-50,64,4.5,0xa9954f);grass(70,-30,4,0xa9954f);scrub(0x8a7440,60);tumble(9);
 return{start:{x:40,y:0,z:128},ex:{x:44,y:0,z:134},alarm:{x:-1.8,z:-9.6},win:'All three villagers are out of the dust.',
  star3:['No hostage guard left standing',()=>enemies.filter(e=>e.hg&&e.alive).length===0],
  spawns:[{x:-52,z:10,y:8.2,yaw:Math.PI,range:95,gun:0},{x:-33,z:-24,yaw:Math.PI,range:45,hg:1},{x:30,z:-30,yaw:Math.PI,range:45,hg:1},{x:8,z:33,yaw:0,range:45,hg:1},{x:0,z:-6,yaw:Math.PI,type:'heavy'},
   {path:[[-22,-20],[16,-20],[16,12],[-22,12]]},{path:[[-48,34],[-48,-52]]},{path:[[-24,-53],[22,-53]]},{path:[[49,34],[50,-48]]},{path:[[-10,48],[40,47]]},{path:[[-28,-36],[22,-34.5]],range:50},{x:14,z:40,yaw:0,range:60}],
  host:[{x:-38,z:-24.5},{x:34,z:-31},{x:4,z:32}],crates:[[-12,2,0],[36,124,0]],reinf:[0,-130]};}
function mkHeli(){const g=VIS.tag(new THREE.Group());g.userData.dyn=1;const c=0x444c36,add=(w,h,d,col,x,y,z,par)=>{const m=new THREE.Mesh(BX(w,h,d),M(col));m.position.set(x,y,z);m.castShadow=true;(par||g).add(m);return m;};g.rotation.order='YXZ';
  add(2,1.9,4.6,c,0,1.6,0);add(1.7,1.3,1.5,0x1f2a30,0,1.55,-2.7);add(.5,.5,5,c,0,2,4.6);add(.12,1.6,.9,c,0,2.8,6.8);add(1.6,.3,1.6,c,0,2.7,0);add(.1,.9,1.5,0x14181a,1.01,1.7,-.3);add(.1,.9,1.5,0x14181a,-1.01,1.7,-.3);
  for(const s of[-1,1]){add(.12,.12,4.2,0x2a2a28,s,.1,-.2);add(.08,.7,.08,0x2a2a28,s,.45,-1.4);add(.08,.7,.08,0x2a2a28,s,.45,1);}
  const rot=new THREE.Group();rot.position.set(0,3,0);g.add(rot);add(11,.06,.5,0x1d1d1b,0,0,0,rot);add(.5,.06,11,0x1d1d1b,0,0,0,rot);
  const tr=new THREE.Group();tr.position.set(.2,2.9,6.8);g.add(tr);add(.05,1.8,.22,0x1d1d1b,0,0,0,tr);add(.05,.22,1.8,0x1d1d1b,0,0,0,tr);
  {const T=vmt(),P2=Math.PI/2,K=0x2a2a28,dk=0x373e2c,L=[[BV(1.35,.85,.8,.22),c,0,1.2,-3.55],[BV(.9,.5,.5,.16),c,0,1,-4.05],[new THREE.SphereGeometry(.22,8,6),0x14181a,0,.72,-3.5],[BV(1.74,.08,1.56,.02),c,0,2.24,-2.7],
    [BV(1.5,.55,2.6,.16),dk,0,2.82,.5],[CYL(.14,.34,8),K,0,3,0],[CYL(.3,.1,10),K,0,3.02,0],[BV(.44,.44,2.6,.1),c,0,2.02,2.5],[BX(2.3,.08,.5),c,0,2.12,6.1],[BX(.08,.5,.36),c,-1.15,2.3,6.1],[BX(.08,.5,.36),c,1.15,2.3,6.1],[BV(.14,.9,.7,.04),c,0,1.55,6.7,.5],
    [CYL(.1,.16,8),K,.12,2.9,6.8,0,0,P2],[BX(.05,.05,4.4),0xd8c23a,0,2.26,4.6]];
   for(const s of[-1,1])L.push([BX(.06,1.3,.06),0x5d6650,s*.84,1.55,-3.42],[CYL(.17,.7,8,.13),K,s*.5,2.9,2,P2],[CYL(.1,.05,8),0x0c0c0c,s*.5,2.9,2.36,P2],[BV(1,.12,.8,.04),c,s*1.45,1.25,1.7],[CYL(.2,1.5,10),dk,s*1.75,1.02,1.7,P2],[CYL(.14,.06,8),0x0c0c0c,s*1.75,1.02,.94,P2],
    [BX(.1,.1,.5),K,s,.1,-2.4,.5],[BX(.06,.06,1.02),K,s*.5,.48,-1.4,0,0,0],[BX(.05,.9,.05),0x5d6650,s*1.01,1.7,.5],[BX(.05,.9,.05),0x5d6650,s*1.01,1.7,-1.1],[BX(.06,.06,.06),s>0?T.tl:new THREE.MeshBasicMaterial({color:0x2ec45a}),s*1.02,2.2,-1.6]);
   vBuild(g,L);}
  g.position.set(0,-200,0);world.add(g);return{g,rot,tr};}
// Gauntlet: a running fight up a market street with a mortar barrage walking up behind.
function buildRun(){KEYP=[];terrain(0xb9a688,0xa58e6c);mist(-36,36,-150,165,12,0xd8c8a8,.07,1.6);
 const dc={solid:false},PL=[0xc9b28c,0xa9b3ac,0xd2bd98,0xc48f72,0xc4ab86,0xa8a08e],CC=[0x8a3b2e,0x2f5f7e,0x5a7a4a,0xb9912e],AW=[0x8a3b2e,0x3f5a6a,0xb9912e,0x5a6a4a],SB=0x8a7d5e,WL=0xb8a888,JB=0x9a968c,Z0=k=>148-56*k;
 box(0,.025,8,22,.05,326,0x5f5a52,{solid:false,t:'road'});box(0,.035,-114,79,.05,74,0x8a8174,{solid:false,t:'conc'});
 for(const s of[-1,1]){box(s*40,2.2,38,.8,4.4,268,WL,{nav:true,t:'plaster'});box(s*40,2.2,-128,.8,4.4,48,WL,{nav:true,t:'plaster'});addNode(s*46,-100);addNode(s*35,-100);}
 box(0,2.2,172,80.8,4.4,.8,WL,{t:'plaster'});box(0,2.2,-152,80.8,4.4,.8,WL,{t:'plaster'});
 for(let k=0;k<4;k++){const z0=Z0(k),m=k%2?-1:1;
  for(const s of[-1,1]){const j=k*2+(s>0?1:0),h1=4.2+(j*7%5)*.7,h2=4.6+((j*5+2)%5)*.6;
   building(s*19,z0-11,16,h1,22,PL[j%6]);building(s*19,z0-37,16,h2,22,PL[(j+3)%6]);
   box(s*9.5,1.3,z0-12,3,2.6,7,PL[(j+1)%6],{nav:true,t:'plaster'});box(s*9.5,2.66,z0-12,3.3,.12,7.3,0x6a5a4c,dc);box(s*7.96,1.05,z0-12,.08,2.1,1.2,0x3b2e22,dc);
   [z0-4,z0-19,z0-31,z0-43].forEach((zz,q)=>{box(s*10.96,1.1,zz,.08,2.2,1.3,0x3b2e22,dc);box(s*9.9,2.55,zz,2.3,.07,3.2,AW[(j+q)%4],dc).rotation.z=s*.22;for(const o of[2.6,-2.6]){box(s*10.96,q<2?h1*.7:h2*.7,zz+o,.08,.95,1.1,0x2c241c,dc);box(s*10.93,q<2?h1*.7:h2*.7,zz+o+.75,.1,.95,.4,AW[(j+q+1)%4],dc);}});
   box(s*10.2,.045,z0-24,1.6,.05,48,0xa89c88,{solid:false,t:'conc'});}
  if(k>0){box(m*-5,.5,z0-6,3.2,1,.6,JB,{nav:true,t:'conc'});box(m*6,.5,z0-9,3.2,1,.6,JB,{t:'conc'});}
  wreck(m*3,z0-17,.4+k*1.3,k%2===1);box(m*-6,.65,z0-22,8,1.3,.8,SB,{nav:true,t:'bag'});container(m*5,z0-29,[CC[k]],1,'x');
  box(m*-7,.45,z0-34,2.6,.9,1.2,0x7b5a36,{t:'wood'});box(m*-7,2.3,z0-34,3.2,.06,2,AW[k],dc);for(const a of[-1.4,1.4])for(const b of[-.8,.8])box(m*-7+a,1.15,z0-34+b,.07,2.3,.07,0x4a4030,dc);
  if(k<3)box(m*-3,1,z0-41,16,2,.6,WL,{nav:true,t:'plaster'});
  crateStack(m*-6,z0-46,k);box(m*7,.5,z0-45,.6,1,3.2,JB,{nav:true,t:'conc'});barrel(m*9.6,z0-47,CC[(k+1)%4]);
  laundry(-11,z0-14.5,11,z0-14.5,3.9);laundry(-11,z0-38,11,z0-38,4.1);
  box(m*7.2,.45,z0-36.5,1.2,.9,2.4,0x7b5a36,{t:'wood'});box(m*7.2,2.2,z0-36.5,2,.06,3,AW[(k+2)%4],dc);for(const a of[-.9,.9])for(const b of[-1.3,1.3])box(m*7.2+a,1.1,z0-36.5+b,.07,2.2,.07,0x4a4030,dc);
  for(let i=0;i<5;i++){box(m*7.2+(i%2-.5)*.5,1,z0-37.3+i*.4,.34,.2,.34,[0xc9622a,0x8aa03a,0xb3302a,0xd8b040,0x6a4a8a][i],dc);box(m*-7+(i-2)*.45,1,z0-34+(i%2-.5)*.5,.34,.2,.34,[0xd8b040,0xb3302a,0x8aa03a,0xc9622a,0xd8d0c0][i],dc);}
  for(let i=0;i<3;i++){const x=(rnd()*2-1)*8,z=z0-4-rnd()*46,sc=new THREE.Mesh(new THREE.CircleGeometry(1.6+rnd()*1.4,16),new THREE.MeshBasicMaterial({map:softTex,color:0x0a0806,transparent:true,opacity:.55,depthWrite:false}));sc.rotation.x=-Math.PI/2;sc.position.set(x,.06,z);world.add(sc);
   for(let q=0;q<4;q++){const d=box(x+(rnd()*2-1)*1.6,.09,z+(rnd()*2-1)*1.6,.3+rnd()*.4,.14,.25+rnd()*.3,0x8a8174,dc);d.rotation.y=rnd()*3;}}}
 box(0,11,-166,6.5,22,6.5,PL[2],{solid:false,t:'plaster'});{const dm=new THREE.Mesh(new THREE.SphereGeometry(3.4,12,8,0,Math.PI*2,0,Math.PI/2),M(0x7a9a9a));dm.position.set(0,22,-166);world.add(dm);box(0,26.2,-166,.2,2.4,.2,0x3a3a36,dc);}
 for(const s of[-1,1]){tent(s*30,-96,4,5,2.6,AW[s>0?0:1],'z');tent(s*31,-110,4,5,2.6,AW[s>0?2:3],'z');laundry(s*18,-134.5,s*38,-134.5,3.6);}
 box(0,.65,-59.4,5.4,1.3,.8,SB,{nav:true,t:'bag'});for(const s of[-1,1])box(s*2.7,.65,-61.2,.8,1.3,3,SB,{t:'bag'});
 box(0,.65,160,5,1.3,.8,SB,{t:'bag'});wreck(-6,157,2.2,false);
 {const f=new THREE.Mesh(new THREE.CylinderGeometry(3,3.2,.8,16),M(0x9a968c,'conc'));f.position.set(0,.4,-92);f.castShadow=f.receiveShadow=true;world.add(f);solids.push(f);boxes.push({x0:-3,x1:3,z0:-95,z1:-89,top:.8,bot:0,nav:true});
  const w=new THREE.Mesh(new THREE.CircleGeometry(2.7,16),new THREE.MeshStandardMaterial({color:0x4a6a72,roughness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,.82,-92);world.add(w);box(0,1.2,-92,.5,1.6,.5,0x9a968c,{col:false,t:'conc'});}
 box(0,.07,-124,11,.04,11,0x4a4a44,dc);for(const s of[-1,1])box(s*1.4,.1,-124,.5,.02,3.6,0xd8d4c8,dc);box(0,.1,-124,3,.02,.5,0xd8d4c8,dc);
 for(const s of[-1,1]){box(s*9,.5,-112,6,1,.6,WL,{nav:true,t:'plaster'});box(s*14,.65,-126,.8,1.3,6,SB,{nav:true,t:'bag'});box(s*22,.5,-100,.6,1,7,JB,{nav:true,t:'conc'});palm(s*20,-84,5.5+rnd()*2);palm(s*33,-118,5+rnd()*2);}
 building(-28,-142,20,5.2,13,PL[2]);building(28,-142,20,4.6,13,PL[4]);crateStack(-12,-135,0);crateStack(13,-104,1);
 for(let i=0;i<30;i++){const sx=i%2?1:-1,x=sx*(50+rnd()*46),z=(rnd()*2-1)*165,h=6+rnd()*10;if(z>-120&&z<-80)continue;box(x,h/2,z,9+rnd()*9,h,9+rnd()*9,PL[i%6],{solid:false,t:'plaster'});}
 for(const[x,z]of[[-64,60],[72,-10],[-70,-150],[58,150]]){let em=Math.random();anims.push(dt=>{em-=dt;if(em<=0){em=.3;puff(new V3(x+(Math.random()-.5)*3,14+Math.random()*3,z),0x1c1a18,2.4,6,new V3(1.6,3.2,.6),.5);}});}
 scrub(0x8a7a52,30);birds(3);
 const H=mkHeli(),F0=new V3(-150,60,-30),HV=new V3(0,17,-124),ring=new THREE.Mesh(new THREE.RingGeometry(5.7,6.5,30),new THREE.MeshBasicMaterial({color:0xff3b2b,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;world.add(ring);
 const S={t:0,st:0,bz:178,act:[0,0,0,0],sp:[1,0,0,0],bs:1,pf:0,tm:.8,shell:null,caught:false,gt:0,ht:0,wv:0,hold:{done:false},hp:0,hu:0,rt:0,dg:0,told:0},VB=[1,1.2,1.45][diff]||1.2,LIM=-66;
 const blockSpawns=k=>{const z0=Z0(k),m=k%2?-1:1,L=[{x:m*-6,z:z0-23.2,yaw:Math.PI,st:1},{x:m*9.6,z:z0-30.6,yaw:Math.PI,st:1},{x:m*9.5,z:z0-12,y:2.6,yaw:Math.PI,st:1,gun:0},{x:-14,z:z0-24},{x:14,z:z0-24},{x:m*8,z:z0-43.5},{x:m*-16,z:z0-52}];
  if(k>0)L.push({x:m*-5,z:z0-7.2,yaw:Math.PI,st:1});if(k===2)L.push({x:m*2,z:z0-45,type:'heavy'});if(k===3)L.push({x:0,z:-61.2,yaw:Math.PI,type:'heavy',st:1,mg:1});
  for(let i=0;i<diff;i++)L.push({x:(i%2?-1:1)*15,z:z0-51});return L;};
 const tune=(e,s,k)=>{e.blk=k;e.acc=s.mg?.5:.52;if(s.mg){e.rof=.3;e.range=85;}if(!s.st){e.static=false;e.aggr=.6;e.close=14+Math.random()*10;}};
 const wake=k=>{S.act[k]=1;enemies.forEach(e=>{if(e.alive&&e.blk===k)combat(e);});if(k<3&&!S.sp[k+1]){S.sp[k+1]=1;blockSpawns(k+1).forEach((q,i)=>tune(spawn(q,i,!q.st),q,k+1));}
  say(['Contact front','More of them ahead. Keep moving','They are in the alleys','Machine gun ahead. Go round it or use a grenade'][k],3.5);tone(520,.06,.12);tone(520,.06,.12,'square',0,.2);};
 const shell=(x,z,pk)=>{const k0=stats.kills;explode(new V3(x,floorAt(x,z,9)+.3,z),pk);stats.kills=k0;hsT=0;};
 return{start:{x:0,y:0,z:165},ex:{x:0,y:0,z:-124},noFlare:true,hold:S.hold,exLabel:'Board the helicopter',w:1,carb:160,med:2,heal:8,safeT:2,st:S,win:'You are aboard with the ledger.',
  star2:['Never caught by the barrage',()=>!S.caught],
  warn(){if(S.st===0)return S.t<16?'':P.z>S.bz-3?'You are in the barrage. Run':S.bz-P.z<25?`Barrage ${Math.round(S.bz-P.z)} m behind you. Move`:'';return S.hp===3?'The helicopter is down. Get aboard':`Helicopter in 0:${String(Math.max(0,Math.ceil(30-S.ht))).padStart(2,'0')}`;},
  slab(){return S.st===0?`Barrage ${Math.max(0,Math.round(S.bz-P.z))} m behind · square ${Math.max(0,Math.round(P.z+80))} m ahead`:`${enemies.filter(e=>e.alive).length} attacking the square`;},
  objs(){return[[S.st>0,'Fight up the street to the square'],[S.hold.done,'Hold the square until the helicopter lands']];},
  marks(){const m=[[0,-124,'#ffffff','x','PAD']];if(S.st===0&&S.t>9)m.push([Math.max(-36,Math.min(36,P.x)),S.bz,'#e8452c','x','FIRE']);return m;},
  tick(dt){S.t+=dt;if(!S.init){S.init=1;CFG.spawns.forEach((q,i)=>{if(enemies[i])tune(enemies[i],q,0);});}
   if(!S.act[0]&&S.t>2.5)wake(0);for(let k=1;k<4;k++)if(!S.act[k]&&P.z<Z0(k)+24)wake(k);
   if(!S.told&&S.t>8){S.told=1;say('Mortars are walking up the street behind you. Do not stop',4);nz(.2,150,.5);}
   S.gt-=dt;if(S.gt<=0){S.gt=.5;for(const e of enemies){
     if(e.alive&&!e.wave&&e.z>S.bz+5){const k0=stats.kills;kill(e,false,{blast:{x:e.x,y:0,z:e.z+2}});stats.kills=k0;hsT=0;}
     else if(!e.alive&&!e.gone&&e.dT>=1&&e.z>S.bz+28){e.gone=true;e.g.visible=false;}
     else if(e.alive&&(e.wave||S.act[e.blk])){if(e.state!=='combat'){e.state='combat';e.sus=1;e.last=Ppos();e.lostT=3;e.mode='push';e.route=null;}else if(e.lostT>6){e.last=Ppos();e.lostT=3;}if(!e.spotted&&dist(e,P)<60)e.spotted=true;}}}
   if(S.t>16&&S.bz>LIM)S.bz=Math.max(LIM,S.bz-VB*dt);
   S.bs-=dt;if(S.bs<=0&&S.t>9){S.bs=S.bz>LIM?.5+Math.random()*.4:1.8+Math.random();const x=(Math.random()*2-1)*36,z=S.bz+2+Math.random()*10;if(z<169&&Math.hypot(x-P.x,z-P.z)>9)shell(x,z,.5);}
   S.pf-=dt;if(S.pf<=0&&S.t>9){S.pf=.14;puff(new V3((Math.random()*2-1)*38,1+Math.random()*3,Math.min(168,S.bz+Math.random()*6)),0x5a5046,1.6,2.2,new V3(0,1.2,0),.45);}
   if(S.shell){S.shell.t-=dt;ring.material.opacity=.5+Math.sin(tNow*14)*.3;if(S.shell.t<=0){const p=S.shell;S.shell=null;ring.visible=false;shell(p.x,p.z,.9);}}
   else if(S.st===0&&S.t>16&&P.z>S.bz-3){S.tm-=dt;if(S.tm<=0){S.tm=1.5;S.caught=true;const x=P.x+P.vx*.5,z=P.z+P.vz*.5,y=floorAt(x,z,P.y+.5);S.shell={x,y,z,t:1.25};ring.position.set(x,y+.1,z);ring.visible=true;nz(.2,150,.5);tone(1500,.05,1.2,'sine',380);}}
   else S.tm=.8;
   if(S.st===0&&P.z<-80){S.st=1;S.ht=0;say('Hold the square. The helicopter is thirty seconds out',4);tone(660,.07,.2,'sine');}
   if(S.st<1)return;S.ht+=dt;
   if(S.wv<3&&S.ht>=[1,10,19][S.wv]){const w=S.wv++,room=Math.max(0,10-enemies.filter(e=>e.alive).length);
    for(let i=0;i<Math.min(3+diff,room);i++){const g=(i+w)%3,[x,z]=freeSpot(g===0?50:g===1?-50:(i%2?33:-33),g===2?-66:-100+(i%3-1)*2),e=spawn({x,z,gun:i%3===2?0:1},i,true);e.wave=true;e.acc=.55;e.state='combat';e.sus=1;e.last=Ppos();e.lostT=3;e.mode='push';e.fireT=1.5+Math.random()*2;e.aggr=.8;e.close=14+Math.random()*8;}
    say(['They are coming through the east gate','More from the west gate','Last push. Hold on'][w],3);tone(520,.06,.12);}
   if(S.ht<12&&!S.hp)return;const g=H.g;if(!S.hp){S.hp=1;S.hu=0;say('Helicopter inbound',3);tone(660,.07,.2,'sine');}
   H.rot.rotation.y+=dt*26;H.tr.rotation.x+=dt*40;
   if(S.hp===1){S.hu=Math.min(1,S.hu+dt/12);const k=1-(1-S.hu)*(1-S.hu);g.position.lerpVectors(F0,HV,k);g.rotation.set(-.2*(1-k),Math.atan2(-(HV.x-F0.x),-(HV.z-F0.z)),0);if(S.hu>=1){S.hp=2;S.hu=0;}}
   else if(S.hp===2){S.hu=Math.min(1,S.hu+dt/6);g.rotation.x=0;g.position.y=HV.y+(.02-HV.y)*S.hu*(2-S.hu);if(S.hu>=1){S.hp=3;S.hold.done=true;say('The helicopter is down. Get aboard',4);}}
   const hd=Math.hypot(g.position.x-P.x,g.position.z-P.z,g.position.y-P.y);S.rt-=dt;if(S.rt<=0){S.rt=.11;nz(.2*att(hd,70)+.012,120,.09);}
   if(g.position.y<9&&Math.random()<dt*14)puff(new V3((Math.random()-.5)*9,.3,-124+(Math.random()-.5)*9),MS.env.dust,.5,1,new V3((Math.random()-.5)*5,.6,(Math.random()-.5)*5),.3);
   S.dg-=dt;if(S.dg<=0&&S.hp<3&&hd<170){S.dg=.5;const from=g.position.clone().add(new V3(0,1.5,0)),c=enemies.filter(e=>e.alive&&Math.hypot(e.x-g.position.x,e.z-g.position.z)<110);
    if(c.length){const e=c[Math.random()*c.length|0],to=new V3(e.x,e.y+1.1,e.z);if(los(from,to)){if(!smp('carb',.5*att(hd,90)+.03,{lp:5000,rate:.85}))nz(.22*att(hd,90)+.02,1500,.1);tracer(from,to.clone().add(new V3((Math.random()-.5)*2,Math.random(),(Math.random()-.5)*2)),0xfff0b0);if(Math.random()<.25){const k0=stats.kills;kill(e,false,{dir:to.clone().sub(from).normalize(),part:'body'});stats.kills=k0;hsT=0;}}}}},
  spawns:blockSpawns(0),host:[],crates:[[4,96,0],[-4,40,0],[4,-16,0],[-4,-72,0],[10,-110,0]],reinf:[0,-150]};}
// Roofline: a night raid across the roofs of the old quarter. Three relay masts to cut, then out by helicopter from the north roof.
function buildRoofs(){KEYP=[];terrain(0x4a4640);mist(-50,50,-90,110,8,0x8a8fa0,.05,1.4);
 const dc={solid:false},PL=[0x8f8676,0x7f7a6e,0x9a8f7c,0x86806f,0x93897a],DK=0x2c2a26,CX=[-25.2,0,25.2],RZ=r=>88-21.2*r,HUT=[],MAST=[],
  HT=[[3.8,3.6,4.2],[5.6,4.6,3.8],[7.6,6.2,5.4],[5.8,8.4,6.6],[4.2,6.4,8.6],[6.2,5,6.8],[8,6.8,5.2],[6.4,9,4.6]],H=(c,r)=>HT[r][c];
 box(0,.02,10,96,.04,236,0x3a3833,{solid:false,t:'road'});
 for(let r=0;r<8;r++)for(let c=0;c<3;c++){const x=CX[c],z=RZ(r),h=H(c,r),j=r*3+c,sg=j%2?1:-1;box(x,h/2,z,22,h,18,PL[j%5],{nav:true,t:'plaster'});box(x,h+.05,z,22.3,.1,18.3,0x5a554c,dc);
  for(let q=0;q<4;q++){const wx=x-8+q*5.3,lt=(j*7+q*3)%5<2;for(const sd of[-1,1]){const m=new THREE.Mesh(BX(1.1,1,.08),lt?new THREE.MeshBasicMaterial({color:0xffc36a}):M(DK));m.position.set(wx,h-1.5,z+sd*9.03);world.add(m);}}
  const hx=x+sg*6,hz=z+(j%3-1)*4;box(hx,h+1.15,hz,2.4,2.3,2.4,PL[(j+2)%5],{t:'plaster'});box(hx,h+1.05,hz+1.23,.9,2,.06,DK,dc);HUT.push([hx,h,hz+2.2]);
  box(x-sg*5,h+.5,z-5,1.6,1,1,0x6f747a,{t:'ribs'});if(j%3===1)box(x-sg*7,h+.45,z+6,3,.9,.4,PL[j%5],{t:'plaster'});}
 // ways up from the street: bins under the low south roofs and in the alleys, outside stairs on the west and east sides
 for(const c of[0,1,2])box(CX[c]+3,.65,RZ(0)+9.75,2,1.3,1.4,0x3f4a44,{t:'ribs'});
 for(const r of[1,3,5,6])for(const s of[-1,1])box(s*13.5,.65,RZ(r)+2,1.4,1.3,1.8,0x3f4a44,{nav:true,t:'ribs'});
 stairs(-37,RZ(3)+6,0,-1,5.8,1.4,0x6a655c);stairs(37,RZ(5)+7,0,-1,6.8,1.4,0x6a655c);stairs(-37,RZ(0)+5,0,-1,3.8,1.4,0x6a655c);
 for(const[x,z]of[[-12.6,RZ(0)+2],[12.6,RZ(2)],[-12.6,RZ(4)-4],[12.6,RZ(6)+3],[0,RZ(1)-10.6],[25,RZ(4)-10.6]])lamp(x,z);
 // the three relay masts, each with a cabinet for the charge
 for(const[c,r,dx,dz]of[[0,2,-2,-3],[2,4,2,2],[0,6,1,-2]]){const x=CX[c]+dx,z=RZ(r)+dz,h=H(c,r),g=new THREE.Group();world.add(g);
  const pole=new THREE.Mesh(BX(.3,7,.3),M(0x55585c));pole.position.set(x,h+3.5,z);g.add(pole);for(const y of[3.4,5,6.4]){const a=new THREE.Mesh(BX(2.2,.08,.08),M(0x55585c));a.position.set(x,h+y,z);a.rotation.y=y;g.add(a);}
  box(x+.9,h+.65,z,.8,1.3,.7,0x4a5258,{t:'ribs'});blink(x,h+7.2,z);MAST.push({x,z,h,g});}
 for(let i=0;i<34;i++){const sx=i%2?1:-1,x=sx*(56+rnd()*50),z=(rnd()*2-1)*150,h=4+rnd()*8,w=9+rnd()*8,d=9+rnd()*8;box(x,h/2,z,w,h,d,PL[i%5],{solid:false,t:'plaster'});if(i%3)box(x-sx*(w/2+.03),h*.6,z+(rnd()-.5)*d*.6,.08,1,1.1,0xffc36a,dc).material=new THREE.MeshBasicMaterial({color:0xffc36a});}
 const Hc=mkHeli(),F0=new V3(150,70,-160),HV=new V3(0,23,RZ(7)),S={t:0,loud:0,wt:0,wv:0,hp:0,hu:0,rt:0,bl:0,hold:{done:false}};
 const R1=(c,r,dx,dz,yaw,o)=>Object.assign({x:CX[c]+dx,z:RZ(r)+dz,y:H(c,r),yaw,st:1},o||{});
 return{start:{x:0,y:0,z:112},ex:{x:0,y:9,z:RZ(7)},noFlare:true,hold:S.hold,exLabel:'Board the helicopter on the north roof',chargeLabel:'Set charges on the relay masts',chargeHint:'Press F to set the charge',chargeSay:'Charge set',st:S,win:'The masts are down and you are away.',
  warn(){return S.hp===3?'The helicopter is on the north roof. Get aboard':S.hp?`Helicopter in 0:${String(Math.max(0,Math.ceil(26-S.ht))).padStart(2,'0')}`:'';},
  objs(){return[[S.hold.done,'Reach the north roof for the helicopter']];},
  marks(){return planted===3?[[0,RZ(7),'#ffffff','x','PAD']]:[];},
  tick(dt){S.t+=dt;if(!S.loud&&(planted>0||enemies.some(e=>e.alive&&e.state==='combat'))){S.loud=1;S.wt=9;say('They know you are here. More are on the way',3.5);tone(520,.06,.12);}
   if(S.loud&&S.hp<3){S.wt-=dt;if(S.wt<=0&&S.wv<9){S.wt=21-diff*2;S.wv++;const room=Math.max(0,17-enemies.filter(e=>e.alive).length);
     for(let i=0;i<Math.min(2+diff,room);i++){const s=(i+S.wv)%2?1:-1,[x,z]=freeSpot(s*42,clampB(P.z+(i%2?34:-34))),e=spawn({x,z,gun:1},i,true);e.wave=true;e.acc=.6;e.state='combat';e.sus=1;e.last=Ppos();e.lostT=3;e.mode='push';e.fireT=1.5+Math.random()*2;e.aggr=.7;e.close=12+Math.random()*8;}
     const hs=HUT.map(q=>[q,Math.hypot(q[0]-P.x,q[2]-P.z)]).filter(q=>q[1]>13&&q[1]<42&&Math.abs(q[0][1]-P.y)<4.5&&!blocked(q[0][0],q[0][2],q[0][1],.4)).sort((a,b)=>b[1]-a[1])[0];
     if(hs&&room>2){const q=hs[0],e=spawn({x:q[0],z:q[2],y:q[1],yaw:Math.atan2(-(P.x-q[0]),-(P.z-q[2])),gun:1},0);e.wave=true;e.acc=.6;combat(e);say('They are coming up onto the roofs',3);}else if(room>0)say('More of them in the street',2.5);}}
   if(planted<3&&!S.hp)return;const g=Hc.g;if(!S.hp){S.hp=1;S.hu=0;S.ht=0;say('All three set. The helicopter is coming in to the north roof',4);tone(660,.07,.2,'sine');}
   S.ht+=dt;Hc.rot.rotation.y+=dt*26;Hc.tr.rotation.x+=dt*40;
   if(S.hp===1){S.hu=Math.min(1,S.hu+dt/20);const k=1-(1-S.hu)*(1-S.hu);g.position.lerpVectors(F0,HV,k);g.rotation.set(-.2*(1-k),Math.atan2(-(HV.x-F0.x),-(HV.z-F0.z)),0);if(S.hu>=1){S.hp=2;S.hu=0;}}
   else if(S.hp===2){S.hu=Math.min(1,S.hu+dt/6);g.rotation.x=0;g.position.y=HV.y+(9.02-HV.y)*S.hu*(2-S.hu);if(S.hu>=1){S.hp=3;S.hold.done=true;say('The helicopter is down. Get aboard',4);}}
   if(S.hp>=2&&S.bl<3){S.bt=(S.bt||0)-dt;if(S.bt<=0){S.bt=1.1;const m=MAST[S.bl++],k0=stats.kills;explode(new V3(m.x,m.h+1,m.z),.2);stats.kills=k0;hsT=0;m.g.visible=false;}}
   const hd=Math.hypot(g.position.x-P.x,g.position.z-P.z,g.position.y-P.y);S.rt-=dt;if(S.rt<=0){S.rt=.11;nz(.2*att(hd,70)+.012,120,.09);}},
  spawns:[R1(1,1,2,5,Math.PI),R1(0,2,4,3,Math.PI),R1(0,2,-8,3,-1.57),R1(2,2,-3,6,Math.PI),R1(1,3,1,6,Math.PI,{type:'mark'}),R1(0,4,5,1,1.57),R1(2,4,-4,5,Math.PI),R1(2,4,6,-6,1.57),R1(1,5,-3,5,Math.PI),R1(0,6,4,5,Math.PI),R1(0,6,-8,3,0),R1(2,6,1,5,Math.PI),R1(1,7,4,5,Math.PI,{type:'heavy'}),
   {path:[[-12.6,RZ(0)],[-12.6,RZ(3)]]},{path:[[12.6,RZ(2)],[12.6,RZ(5)]]},{path:[[-12.6,RZ(4)],[-12.6,RZ(7)]]},{path:[[-42,RZ(1)],[-42,RZ(5)]]},{path:[[42,RZ(3)],[42,RZ(7)]]},{path:[[-30,RZ(2)-10.6],[30,RZ(2)-10.6]]},{path:[[30,RZ(5)-10.6],[-30,RZ(5)-10.6]]}],
  host:[],charges:MAST.map(m=>[m.x+.9,m.z,m.h+1.5,.55,m.h]),crates:[[-12.6,RZ(1)-10.6,0],[12.6,RZ(4)-10.6,0],[-12.6,RZ(6)-10.6,0]],reinf:[0,-150]};}
// Shared pieces for vehicles that carry guards: which meshes stop bullets, the crew, and the two models.
const vehSolid=(g,c)=>g.traverse(o=>{if(o.isMesh&&!o.userData.ns){o.userData.veh=c;solids.push(o);}}),vehUnsolid=g=>g.traverse(o=>{const i=solids.indexOf(o);if(i>=0)solids.splice(i,1);});
// A vehicle is described as a list of parts, [shape, colour or material, x, y, z, and a turn about each axis], and the parts
// are merged into one mesh per colour, so a detailed model still costs only a few draws. ns marks parts bullets pass through.
let VMT=null;const vmt=()=>VMT||(VMT={gl:new THREE.MeshStandardMaterial({color:0x9fc0cf,transparent:true,opacity:.3,roughness:.08,metalness:.4,depthWrite:false}),hl:new THREE.MeshBasicMaterial({color:0xfff0c2}),tl:new THREE.MeshBasicMaterial({color:0xd8251c}),bk:new THREE.MeshStandardMaterial({color:0x141210,roughness:1})},Object.values(VMT).forEach(m=>m.userData.pbr=1),VMT),
 CYL=(r,h,n=10,r2=r)=>new THREE.CylinderGeometry(r2,r,h,n);
function vBuild(g,L,ns){const by=new Map(),q=new THREE.Quaternion(),e=new THREE.Euler(),o=new V3(1,1,1),out=[];
 for(const[geo,col,x,y,z,rx=0,ry=0,rz=0]of L){if(!by.has(col))by.set(col,[]);by.get(col).push([geo,new THREE.Matrix4().compose(new V3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),o)]);}
 for(const[col,l]of by){const m=new THREE.Mesh(mergeGeo(l),typeof col==='number'?M(col):col);m.castShadow=true;if(ns)m.userData.ns=1;if(col===0x1d1d1b||col===0x2b2620)m.userData.rub=1;g.add(m);out.push(m);}return out;}
function vWheels(g,list,r,xs,zs,th=.3){const P2=Math.PI/2;for(const a of xs)for(const z of zs){const w=new THREE.Group();w.position.set(a,r,z);
  vBuild(w,[[CYL(r,th,16),0x1d1d1b,0,0,0,0,0,P2],[CYL(r*.82,th+.01,16,r*.8),0x1d1d1b,0,0,0,0,0,P2],[CYL(r*.58,th+.03,12),0x77756d,0,0,0,0,0,P2],[CYL(r*.2,th+.09,8),0x1d1d1b,0,0,0,0,0,P2],[BX(th+.05,r*1.08,.07),0x1d1d1b,0,0,0],[BX(th+.05,.07,r*1.08),0x1d1d1b,0,0,0]],1);g.add(w);list.push(w);}}
// the pursuit car: a pickup with a gunner in the bed. The solid outline stays low in front so the driver can still be hit through the glass.
function carMesh(g,c,col){VIS.tag(g);const D=0x2a2a26,K=0x1a1a18,T=vmt(),P2=Math.PI/2,dk=new THREE.Color(col).multiplyScalar(.74).getHex(),L=[[BV(1.7,.2,4.2,.03),0x222220,0,.48,0],[BV(2,.5,4.4,.07),col,0,.8,0],[BV(1.86,.3,1.3,.08),col,0,1.18,-1.5],[BV(.7,.05,.6,.02),K,0,1.345,-1.5],
  [BX(1.1,.34,.06),K,0,.93,-2.2],[BX(1.1,.03,.09),0x5d5d56,0,.86,-2.2],[BX(1.1,.03,.09),0x5d5d56,0,.95,-2.2],[BX(1.1,.03,.09),0x5d5d56,0,1.04,-2.2],
  [BV(2.1,.18,.24,.04),D,0,.58,-2.28],[BX(.07,.62,.07),D,-.5,.92,-2.42],[BX(.07,.62,.07),D,.5,.92,-2.42],[BX(1.1,.07,.07),D,0,1.2,-2.42],[BX(1.1,.07,.07),D,0,.9,-2.42],
  [BX(1.8,.14,.3),K,0,1.12,-.85],[BV(1.6,.5,.12,.04),0x2b2620,0,1.28,.12],[BV(1.9,.42,.08,.02),col,0,1.26,.5],[BV(2,.32,.1,.03),col,0,1.2,2.16],
  [BV(2.06,.16,.2,.04),D,0,.6,2.27],[CYL(.36,.2,14),0x1d1d1b,0,1.02,2.33,P2],[CYL(.18,.22,10),0x77756d,0,1.02,2.33,P2],[BV(.2,.36,.3,.03),0x55663a,-.72,1.24,.78],[BV(.2,.36,.3,.03),0x55663a,-.72,1.24,1.12],[CYL(.04,.5,8),0x77756d,.7,.5,2.1,P2]],
  N=[[BX(1.9,.06,.06),D,0,1.98,-.65],[BX(1.78,.62,.02),T.gl,0,1.65,-.74,.26],[BX(1.92,.08,.08),D,0,1.98,.5],[CYL(.012,1.5,5),K,.9,2.1,.55,-.15],[new THREE.TorusGeometry(.17,.022,6,12),K,-.45,1.34,-.66,.5]];
 for(const s of[-1,1]){L.push([BV(.3,.18,.05,.02),T.hl,s*.74,1,-2.215],[BV(.14,.14,1.15,.04),dk,s*1.03,1,-1.4],[BV(.14,.14,1.15,.04),dk,s*1.03,1,1.4],[BX(.02,.44,.03),K,s*1.005,.82,-.82],[BX(.02,.44,.03),K,s*1.005,.82,.42],[BX(.03,.04,.14),K,s*1.01,.95,.2],
   [BX(.14,.05,1.2),D,s*1.05,.56,-.2],[BV(.1,.32,1.75,.03),col,s*.95,1.2,1.33],[BX(.05,.05,1.75),D,s*.95,1.39,1.33],[BX(.22,.14,.05),T.tl,s*.82,.9,2.205]);
  N.push([BX(.07,.72,.07),D,s*.92,1.64,-.74,.26],[BX(.08,.98,.08),D,s*.92,1.5,.5],[BX(.06,.86,.06),D,s*.92,1.665,.825,-.85],[BX(.16,.11,.04),D,s*1.1,1.42,-.72]);
  for(const x of[.28,.72]){N.push([CYL(.12,.1,10),K,s*x,2.12,.5,P2],[CYL(.1,.03,10),T.hl,s*x,2.12,.44,P2]);}}
 vBuild(g,L);vBuild(g,N,1);vWheels(g,c.wh,.42,[-1,1],[-1.4,1.4]);}
function bikeMesh(g,c,tank=0x7a2a22){VIS.tag(g);const D=0x2a2a26,K=0x161614,R=tank,S=0x8a8880,T=vmt(),P2=Math.PI/2;
 vBuild(g,[[BV(.12,.1,1.15,.03),D,0,.68,.05,.1],[BV(.3,.3,.4,.05),0x55554f,0,.5,.02],[BX(.34,.03,.3),S,0,.62,-.02],[BX(.34,.03,.3),S,0,.68,-.02],[BX(.34,.03,.3),S,0,.74,-.02],
  [BV(.34,.24,.55,.09),R,0,.98,-.2],[BV(.28,.1,.6,.04),K,0,.96,.4],[BV(.2,.05,.5,.02),R,0,.9,.82,-.2],[BV(.18,.05,.46,.02),R,0,.84,-.74,.12],
  [CYL(.03,.82,6),S,-.1,.765,-.61,.28],[CYL(.03,.82,6),S,.1,.765,-.61,.28],[BV(.22,.2,.1,.03),D,0,1.12,-.66],[CYL(.08,.03,10),T.hl,0,1.12,-.72,P2],[BX(.24,.18,.02),0xd8d2b8,0,.98,-.74,.2],
  [BX(.72,.05,.05),D,0,1.22,-.52],[BX(.1,.07,.07),K,-.36,1.22,-.52],[BX(.1,.07,.07),K,.36,1.22,-.52],[BX(.05,.06,.78),D,-.1,.42,.42],[BX(.05,.06,.78),D,.1,.42,.42],[CYL(.025,.5,6),S,0,.68,.55,-.5],
  [CYL(.05,.85,8),S,.17,.6,.42,P2-.12],[BX(.04,.1,.5),K,-.13,.44,.35],[BX(.3,.04,.1),D,0,.34,.05]]);
 vWheels(g,c.wh,.38,[0],[-.72,.72],.14);}
function vehCrew(c,lo,o,shoots,i){const e=spawn(Object.assign({x:c.x+lo[0],z:c.z+lo[2],y:c.ry+lo[1]},o),i);e.ride=c;e.lo=lo;e.off={x:lo[0],y:lo[1],z:lo[2]};e.rideYaw=0;e.spotted=true;e.wave=true;e.static=true;e.acc=o.acc||.4;e.sh=shoots;e.ft=2.5+Math.random()*2;c.crew.push(e);return e;}
// Border Run: the player rides in the back of a truck a partner is driving. The truck stays at the origin and the road,
// the ground and the roadside move past it, so everything that chases it works in the truck's own frame.
function buildChase(){KEYP=[];terrain(0xc2a274,0xa9814f);world.children.filter(o=>o.isInstancedMesh).forEach(o=>world.remove(o));
 const PR=Math.random,gt=tex('sand').clone();gt.needsUpdate=true;TER.m.material.map=gt;TER.m.material.bumpMap=gt;
 const cv_=document.createElement('canvas');cv_.width=128;cv_.height=256;{const x=cv_.getContext('2d');x.fillStyle='#4a4743';x.fillRect(0,0,128,256);for(let i=0;i<1400;i++){x.fillStyle=PR()<.5?'rgba(0,0,0,.09)':'rgba(255,255,255,.05)';x.fillRect(PR()*128,PR()*256,2,2);}x.fillStyle='#d9c9a0';x.fillRect(61,20,6,112);x.fillStyle='#b5ad9c';x.fillRect(5,0,3,256);x.fillRect(120,0,3,256);}
 const rt=new THREE.CanvasTexture(cv_);rt.wrapS=rt.wrapT=THREE.RepeatWrapping;rt.repeat.set(1,44);const road=new THREE.Mesh(new THREE.PlaneGeometry(11,616),new THREE.MeshStandardMaterial({map:rt,roughness:.95}));road.rotation.x=-Math.PI/2;road.position.y=.04;road.receiveShadow=true;world.add(road);
 // roadside: rocks, cactus, scrub and the odd shack, recycled as they pass; poles at a steady spacing give the speed
 const props=[],mkProp=k=>{let m;if(k===0){m=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),M(0x8a765a,'rock'));const s=.8+PR()*3;m.scale.set(s*(1+PR()*.5),s*(.5+PR()*.5),s);m.userData.y=s*.25;}
   else if(k===1){m=new THREE.Group();const c=M(0x5f7a45),t=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,3,7),c);t.position.y=1.5;m.add(t);for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,1.1,6),c);a.position.set(s*.55,1.7+PR()*.4,0);m.add(a);const b=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.5,6),c);b.rotation.z=Math.PI/2;b.position.set(s*.3,1.25,0);m.add(b);}m.userData.y=0;}
   else if(k===2){m=new THREE.Mesh(new THREE.SphereGeometry(.7,6,5),M(0x7b7a45));m.scale.set(1+PR(),.6,1+PR());m.userData.y=.3;}
   else{m=new THREE.Group();const b=new THREE.Mesh(BX(5+PR()*3,2.6+PR(),4+PR()*3),M(0xb9a27e,'plaster'));b.position.y=1.4;m.add(b);const r=new THREE.Mesh(BX(6.5,.2,5.5),M(0x7a5a3e));r.position.y=2.9;m.add(r);m.userData.y=0;m.userData.far=1;}
   m.traverse(o=>{if(o.isMesh)o.castShadow=true;});world.add(m);return m;},setP=(m,z)=>{const s=PR()<.5?-1:1;m.position.set(s*((m.userData.far?20:10.5)+PR()*PR()*72),m.userData.y,z);m.rotation.y=PR()*6;};
 for(let i=0;i<96;i++){const m=mkProp(i<44?0:i<68?1:i<88?2:3);props.push(m);setP(m,(PR()*2-1)*235);}
 const poles=[];for(let i=0;i<14;i++){const g=new THREE.Group(),p=new THREE.Mesh(new THREE.CylinderGeometry(.1,.13,7,6),M(0x4a3a2a));p.position.y=3.5;g.add(p);const a=new THREE.Mesh(BX(1.8,.1,.1),M(0x4a3a2a));a.position.y=6.4;g.add(a);g.position.set(7.6,0,-238+i*34);world.add(g);poles.push(g);}
 const gate=new THREE.Group();{const b=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(BX(w,h,d),M(c,'plaster'));m.position.set(x,y,z);gate.add(m);};for(const s of[-1,1]){b(4,5,5,0xb9ad98,s*9,2.5,0);b(1,6,1,0x9a8f7c,s*6.2,3,0);}b(14,.9,1.2,0x9a8f7c,0,6,0);for(const s of[-1,1])b(.3,1.1,.3,0xb3302a,s*5.6,.6,7);gate.position.set(0,0,-400);gate.visible=false;world.add(gate);}
 // our truck: drawn but not solid, so the player's own shots are never stopped by it
 const TK=new THREE.Group();world.add(TK);const tb=(w,h,d,c,x,y,z,t)=>{const m=new THREE.Mesh(BX(w,h,d),M(c,t));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;TK.add(m);return m;},TC=0x6a6f58,wh=[];
 tb(2.1,.5,5.6,0x3a3a36,0,.6,-.4);tb(2.1,.12,3.1,0x4a4638,0,.9,1.6,'wood');for(const s of[-1,1])tb(.1,.5,3.1,TC,s*1.05,1.2,1.6);tb(2.1,.5,.1,TC,0,1.2,3.15);tb(2.1,1.35,1.9,TC,0,1.55,-1.05);tb(2.1,.6,1.4,TC,0,1.15,-2.7);tb(1.9,.6,.06,0x1c2226,0,1.9,-.08);tb(.7,.45,.5,0x5a4a32,-.55,1.2,.6,'wood');
 vWheels(TK,wh,.5,[-1.05,1.05],[-2.3,1.9]);
 {const D=0x2a2a26,K=0x1a1a18,T=vmt(),P2=Math.PI/2,L=[[BV(2.2,.18,.22,.04),D,0,.55,3.26],[BX(.5,.26,.03),0xd8d2b8,0,.6,3.38],[CYL(.44,.24,16),0x1d1d1b,.1,1.78,.06,P2],[CYL(.24,.26,12),0x77756d,.1,1.78,.06,P2],
   [BV(.2,.38,.32,.03),0x55663a,.82,1.16,.42],[BV(.2,.38,.32,.03),0x55663a,.58,1.16,.42],[new THREE.TorusGeometry(.2,.05,6,14),0xb9a27c,.72,1.02,2.7,P2],[BV(2.16,.1,2,.04),0x5d624c,0,2.28,-1.05],[BX(1.7,.05,.05),D,0,2.4,-1.8],[BX(1.7,.05,.05),D,0,2.4,-.4],
   [BV(2.14,.18,.26,.04),D,0,.62,-3.42],[BX(1.3,.3,.05),K,0,1.12,-3.41],[CYL(.05,1.5,8),0x4a4a44,-1.12,1.9,-.02],[CYL(.012,2,5),K,1,2.9,-.2,.12]];
  for(const x of[-.7,-.35,0,.35,.7])L.push([BX(.025,.012,3.05),0x2c2a22,x,.966,1.6]);for(const x of[-.62,0,.62])L.push([BX(.07,.42,.03),0x555a46,x,1.2,3.09]);
  for(const s of[-1,1]){L.push([BX(.06,.06,3.1),D,s*1.05,1.62,1.6],[BV(.36,.18,1.3,.06),0x555a46,s*1.1,1.02,1.9],[BV(.36,.18,1.2,.06),0x555a46,s*1.1,1.02,-2.3],[BX(.22,.16,.05),T.tl,s*.85,1.0,3.21],[BX(.12,.1,.05),0xe0a030,s*.85,1.17,3.21],
    [BX(.3,.2,.05),T.hl,s*.72,1.2,-3.415],[BX(.16,.12,.04),D,s*1.18,1.95,-1.9],[BX(.5,.42,.03),K,s*1.05,.46,2.55],[BX(.03,.5,1.1),0x1c2226,s*1.056,1.85,-1.05]);for(const z of[.15,1.6,3.05])L.push([BX(.07,.4,.07),D,s*1.05,1.44,z]);}
  vBuild(TK,L).forEach(m=>m.receiveShadow=true);}
 boxes.push({x0:-1,x1:1,z0:.1,z1:3.1,top:.96,bot:0});
 const S={t:0,v:24,hp:100,rt:0,et:0,next:0,told:0,fin:0,down:0,hold:{done:false}},CH=[],END=205,cl=(a,lo,hi)=>Math.max(lo,Math.min(hi,a)),
  TL=[[5,'bike',1],[6,'bike',-1],[15,'car',1],[21,'bike',-1],[23,'car',-1],[31,'bike',1],[33,'bike',-1],[40,'heli',1],[43,'car',1],[51,'bike',-1],[53,'car',-1],[61,'bike',1],[63,'bike',-1],[70,'car',1],[74,'heli',-1],[80,'bike',1],[82,'car',-1],[90,'bike',-1],[92,'car',1],[100,'bike',1],[102,'bike',-1],[108,'heli',1],[111,'car',-1],[119,'bike',1],[121,'car',1],[129,'bike',-1],[131,'bike',1],[138,'car',-1],[142,'heli',-1],[148,'bike',1],[150,'car',1],[158,'bike',-1],[160,'car',-1],[168,'bike',1],[170,'bike',-1],[176,'heli',1],[179,'car',1],[186,'bike',-1]].filter((q,i)=>diff>0||i%4!==3).concat(diff>1?[[27,'car',1],[66,'car',-1],[96,'bike',-1],[135,'car',1],[164,'bike',1]]:[]).sort((a,b)=>a[0]-b[0]);
 const addSolid=vehSolid,rmSolid=vehUnsolid;
 const crew=(c,off,o,shoots)=>vehCrew(c,off,o,shoots,CH.length);
 const base=(k,g,o)=>{const c=Object.assign({k,g,ry:0,z:125,crew:[],t:0,dead:0,ph:PR()*6,wh:[],rm:0,rc:0},o);if(c.slot){let bs=c.slot,bd=-1;for(let i=0;i<8;i++){const q=o.lo+PR()*o.sp,dm=Math.min(99,...CH.filter(h=>!h.dead&&h.slot).map(h=>Math.abs(h.slot-q)));if(dm>bd){bd=dm;bs=q;}}c.slot=bs;}c.onHit=d=>{c.hp-=d;};return c;};
 const mk={car(side){const g=new THREE.Group(),c=base('car',g,{x:side*5,hp:300,side,slot:1,lo:11,sp:13,ram:15+PR()*9}),col=[0x6a5a48,0x4f5a50,0x7a6a58][S.next%3];
    carMesh(g,c,col);
    world.add(g);addSolid(g,c);crew(c,[-.45,.5,-.4],{gun:2},false);crew(c,[.25,.95,1.2],{gun:1,acc:.42},true);return c;},
   bike(side){const g=new THREE.Group(),c=base('bike',g,{x:side*9,z:118,hp:60,side,slot:1,lo:6,sp:13,ram:1e9});
    bikeMesh(g,c);
    world.add(g);addSolid(g,c);crew(c,[0,.4,.15],{gun:1,acc:.34},true);return c;},
   heli(side){const Hh=mkHeli(),c=base('heli',Hh.g,{Hh,x:side*70,ry:30,z:-50,hp:300,side,slot:0,ram:1e9});Hh.rot.traverse(o=>o.userData.ns=1);Hh.tr.traverse(o=>o.userData.ns=1);addSolid(Hh.g,c);crew(c,[-side*1.25,.55,-.3],{gun:0,acc:.34},true);return c;}};
 const wreck_=c=>{if(c.dead)return;c.dead=1;c.dt=0;S.down++;rmSolid(c.g);c.crew.forEach(e=>{if(e.alive)kill(e,false,{blast:{x:c.x,y:0,z:c.z+2}});});hsT=0;say(c.k==='heli'?'The helicopter is going down':c.k==='car'?'That car is finished':'Bike down',2);};
 const gone=c=>{world.remove(c.g);c.crew.forEach(e=>{e.gone=true;e.g.visible=false;});const i=CH.indexOf(c);if(i>=0)CH.splice(i,1);},boom_=(x,y,z,sz=1.8)=>{const k0=stats.kills;explode(new V3(x,y,z),.3,sz);stats.kills=k0;},burnt=c=>c.g.traverse(o=>{if(o.isMesh&&o.material!==vmt().gl)o.material=vmt().bk;}),flame=(x,y,z,k)=>{puff(new V3(x+(PR()-.5)*k,y+PR()*.6,z+(PR()-.5)*k),PR()<.5?0xffb347:0xff7a1f,.5*k,.35,new V3(0,3,S.v*.6),.85,1).gd=0;puff(new V3(x,y+.8,z),0x1c1a18,.8*k,1.1,new V3(0,2.5,S.v*.5),.6);};
 return{start:{x:0,y:.96,z:1.9},yaw:Math.PI,ex:{x:0,y:0,z:0},noExfil:true,noFlare:true,lockMove:true,hold:S.hold,w:1,carb:240,med:3,heal:6,safeT:1,st:S,ch:CH,win:'You are across the border.',
  star2:['The truck kept more than half its strength',()=>S.hp>50],star3:['Took fewer than six hits yourself',()=>stats.hurt<6],
  warn(){return S.hp<35?'The truck cannot take much more':'';},slab(){return`Border ${Math.max(0,(END-S.t)*S.v/1000).toFixed(1)} km, truck ${Math.max(0,Math.round(S.hp))}%`;},objs(){return[[false,'Keep them off the truck until the border']];},
  tick(dt){S.t+=dt;const v=S.v;rt.offset.y+=v*dt/14;gt.offset.y+=v*dt/7.143;props.forEach(m=>{m.position.z+=v*dt;if(m.position.z>235)setP(m,m.position.z-470);});poles.forEach(g=>{g.position.z+=v*dt;if(g.position.z>238)g.position.z-=476;});
   wh.forEach(w=>w.rotation.x-=v*dt/.5);TK.position.y=Math.abs(Math.sin(S.t*7))*.015+Math.sin(S.t*2.3)*.01;TK.rotation.z=Math.sin(S.t*1.7)*.006;P.shk=Math.max(P.shk,.03);
   if(PR()<dt*7)puff(new V3((PR()<.5?-1:1)*1.15,.25,3.6),MS.env.dust,.28,.7,new V3((PR()-.5)*2,.6,v*.7),.16);
   S.et-=dt;if(S.et<=0){S.et=.14;nz(.03,90,.16);nz(.012,900,.1,'bandpass',0,.7);}
   for(let i=0;i<3;i++)if(P.rs[i]<W[i].mag*2)P.rs[i]=W[i].mag*4;
   if(!S.told&&S.t>3){S.told=1;say('They are behind us. Keep them off the truck',4);}
   while(S.next<TL.length&&S.t>=TL[S.next][0]){const q=TL[S.next++],c=mk[q[1]](q[2]);CH.push(c);say(q[1]==='heli'?`Helicopter coming in on the ${q[2]>0?'left':'right'}`:q[1]==='car'?'Car coming up behind. Get the driver':'Bikes behind us',2.2);tone(520,.05,.1);}
   for(const c of[...CH]){c.t+=dt;const g=c.g;
    if(c.dead){c.dt+=dt;if(c.k==='heli'){c.ry-=(5+c.dt*9)*dt;c.z+=12*dt;g.rotation.y+=dt*5;g.rotation.z=.4;if(PR()<dt*26)flame(c.x,c.ry+1,c.z,1.6);if(!c.boom&&c.dt>.25){c.boom=1;boom_(c.x,c.ry+1,c.z,1.3);burnt(c);}if(c.ry<1.2){boom_(c.x,1,c.z,2.6);gone(c);continue;}}
     else{c.z+=(9+c.dt*20)*dt;c.x+=c.side*c.dt*4*dt;g.rotation.y+=dt*2.4*c.side;g.rotation.z+=dt*(c.k==='bike'?5:1.3)*c.side;if(PR()<dt*(c.boom?22:12))flame(c.x,1,c.z,c.k==='car'?1.3:.7);if(c.dt>(c.k==='car'?.45:.9)&&!c.boom){c.boom=1;boom_(c.x,.9,c.z,c.k==='car'?2.3:1.3);burnt(c);}if(c.k==='car'&&c.boom===1&&c.dt>1.05){c.boom=2;boom_(c.x+c.side,1.2,c.z+1.5,1.7);}if(c.z>190||(c.boom&&c.dt>2.6)){gone(c);continue;}}
     g.position.set(c.x,c.ry,c.z);continue;}
    if(c.hp<=0){wreck_(c);continue;}
    const live=c.crew.filter(e=>e.alive);
    if(c.k==='heli'){const away=!live.length,tx=away?c.side*130:c.side*(25+Math.sin(c.t*.5+c.ph)*5),ty=away?45:9.5+Math.sin(c.t*.7)*2,tz=7+Math.sin(c.t*.33+c.ph)*12,k=Math.min(1,dt*.7);c.x+=cl((tx-c.x)*.7,-16,16)*dt;c.ry+=(ty-c.ry)*k;c.z+=cl((tz-c.z)*.7,-16,16)*dt;
     if(away&&!c.left){c.left=1;S.down++;rmSolid(g);say('The helicopter is breaking off',2.5);}
     c.Hh.rot.rotation.y+=dt*26;c.Hh.tr.rotation.x+=dt*40;g.rotation.set(-.12,0,-c.side*.1);const hd=Math.hypot(c.x-P.x,c.ry-P.y,c.z-P.z);S.rt-=dt;if(S.rt<=0){S.rt=.11;nz(.2*att(hd,70)+.012,120,.09);}if(c.hp<150&&PR()<dt*8)puff(new V3(c.x,c.ry+1.5,c.z),0x2a2826,1.2,1,new V3(0,1,8),.5);if(away&&Math.abs(c.x)>110){gone(c);continue;}}
    else{if(!c.crew[0].alive){wreck_(c);continue;}c.rm=c.t>c.ram&&!CH.some(o=>o!==c&&o.rm&&!o.dead&&o.side===c.side)?1:0;const tz=c.rm?2.6:c.slot,tx=c.rm?c.side*3.1:c.side*((c.k==='bike'?5.5:4.4)+Math.sin(c.t*.6+c.ph)*(c.k==='bike'?3.2:1.5));c.z+=cl((tz-c.z)*.9,-14,14)*dt;c.x+=(tx-c.x)*Math.min(1,dt*1.3);
     if(c.rm&&Math.abs(c.z-2.6)<1.6&&Math.abs(Math.abs(c.x)-3.1)<.5){c.rc-=dt;if(c.rc<=0){c.rc=1.5;S.hp-=7;P.shk=Math.max(P.shk,.9);nz(.4,300,.2);tone(90,.3,.2,'sawtooth',50);say('They are ramming us. Shoot the driver',1.6);c.x=c.side*2.2;}}
     c.wh.forEach(w=>w.rotation.x-=v*dt/.42);g.rotation.y=cl((tx-c.x)*-.05,-.14,.14);c.ry=Math.abs(Math.sin(c.t*8+c.ph))*.03;if(c.k==='car'&&c.hp<110&&PR()<dt*8)puff(new V3(c.x,1.2,c.z-1.5),0x2a2826,.8,.8,new V3(0,1,8),.5);}
    g.position.set(c.x,c.ry,c.z);
    for(const e of live){if(!e.sh)continue;e.rideYaw=Math.atan2(-(P.x-e.x),-(P.z-e.z));e.ft-=dt;const d=Math.hypot(e.x-P.x,e.z-P.z);if(e.ft<=0&&d<60&&c.t>3){e.ft=(c.k==='heli'?.7:1)+PR()*1.2;enemyFire(e);if(PR()<.3){S.hp-=.55;tone(1700+PR()*600,.03,.05,'triangle',900);}}}}
   for(const f of fx)if(f.gd){f.m.position.z+=v*dt;if(f.k==='hole'&&f.m.position.z>160)f.t=f.life;}
   if(S.hp<=0){boom_(0,1,-1,2.2);finish(false,'The truck was wrecked.');return;}
   if(S.t>END-8){gate.visible=true;if(gate.position.z<-390)gate.position.z=-190;gate.position.z+=v*dt;if(!S.fin){S.fin=1;say('Border post ahead. Hold on',4);}if(gate.position.z>-4){S.hold.done=true;finish(true,CFG.win);}}},
  spawns:[],host:[],crates:[],reinf:[0,-150]};}
// Cut Off: a courier is driving a case across open desert to a waiting helicopter, with two outriders. The player starts
// with a jeep and a motorbike and has to stop the car, by ramming it, shooting it out or shooting the driver, then take the case.
function buildPursuit(){KEYP=[];terrain(0xbfa480,0xa88a62);const RT=[[-150,120],[-150,-60],[-90,-60],[-90,60],[-20,60],[-20,-110],[60,-110],[60,30],[130,30],[130,-150]],SPD=[9,10.5,12][diff];
 for(let i=0;i<RT.length-1;i++){const a=RT[i],b=RT[i+1];box((a[0]+b[0])/2,.03+i*.003,(a[1]+b[1])/2,Math.abs(b[0]-a[0])+7,.06,Math.abs(b[1]-a[1])+7,0xa88e68,{solid:false});}
 const nearRt=(x,z,r)=>RT.some((a,i)=>{const b=RT[i+1];return b&&x>Math.min(a[0],b[0])-r&&x<Math.max(a[0],b[0])+r&&z>Math.min(a[1],b[1])-r&&z<Math.max(a[1],b[1])+r;}),clear=(x,z)=>Math.hypot(x-150,z-150)<24||Math.hypot(x-130,z+150)<18;
 for(let i=0,n=0;i<500&&n<44;i++){const x=(rnd()*2-1)*165,z=(rnd()*2-1)*165,s=1+rnd()*2.6;if(nearRt(x,z,8+s)||clear(x,z))continue;rock(x,z,s,0x9a8466);n++;}
 for(let i=0,n=0;i<300&&n<34;i++){const x=(rnd()*2-1)*168,z=(rnd()*2-1)*168;if(nearRt(x,z,7)||clear(x,z)||blocked(x,z,0,1))continue;cactus(x,z,2+rnd()*2);n++;}
 scrub(0x8a8a52,40);tumble(5);birds(3);
 // the helicopter he is driving for, and the two pickets on the way
 box(130,.05,-158,12,.1,12,0x8a8478,{solid:false});const HL=mkHeli();HL.g.position.set(130,0,-158);HL.g.rotation.y=.5;
 for(const[x,z]of[[-98,-68],[-12,-118],[68,38]]){box(x,.5,z,2.4,1,.6,0x8a7a5a,{t:'sand'});box(x+1.6,.5,z+1.4,.6,1,2.2,0x8a7a5a,{t:'sand'});}
 mkRide('jeep',146,146,.75);mkRide('bike',153,143,.75);campfire(156,152);tent(160,146,4,3,2.2,0x6a6a4a,'x');
 const S={t:0,stop:0,got:0,seg:0,half:0,warn:0,rt:0,hold:{done:false}},rot=(c,lo)=>{const cs=Math.cos(c.yaw),sn=Math.sin(c.yaw);return{x:lo[0]*cs+lo[2]*sn,y:lo[1],z:-lo[0]*sn+lo[2]*cs};},
  mover=(k,x,z,hp)=>{const g=new THREE.Group(),c={k,g,x,z,ry:0,yaw:0,v:0,hp,crew:[],wh:[],dead:0,ft:0};c.onHit=d=>{c.hp-=d;};world.add(g);return c;},
  sync=c=>{c.g.position.set(c.x,c.ry,c.z);c.g.rotation.y=c.yaw;c.crew.forEach(e=>{e.off=rot(c,e.lo);});},
  drive=(c,tx,tz,sp,dt)=>{let da=Math.atan2(-(tx-c.x),-(tz-c.z))-c.yaw;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;c.yaw+=Math.max(-2.4*dt,Math.min(2.4*dt,da));c.v+=(sp*(Math.abs(da)>.6?.55:1)-c.v)*Math.min(1,dt*1.6);c.x-=Math.sin(c.yaw)*c.v*dt;c.z-=Math.cos(c.yaw)*c.v*dt;c.wh.forEach(w=>w.rotation.x-=c.v*dt/.42);};
 const C=mover('car',RT[0][0],RT[0][1],420);carMesh(C.g,C,0x3d4046);vehSolid(C.g,C);vehCrew(C,[-.45,.5,-.4],{gun:2,look:{cloth:0x2f3a4a,gear:0x24303e,beret:true,helmet:false,gun:2}},false,0);vehCrew(C,[.25,.95,1.2],{gun:1,acc:.45},true,1);
 const cs_=new THREE.Mesh(BX(.5,.34,.16),M(0x1c1a18));cs_.position.set(.5,1.22,-.2);C.g.add(cs_);sync(C);
 const ES=[-1,1].map((s,i)=>{const b=mover('bike',RT[0][0]+s*3,RT[0][1]+8,60);b.lo=[s*3,0,8];bikeMesh(b.g,b);vehSolid(b.g,b);vehCrew(b,[0,.4,.15],{gun:1,acc:.4},true,2+i);sync(b);return b;});
 const dismount=c=>c.crew.forEach(e=>{if(!e.alive||!e.ride)return;const o=rot(c,[c.k==='bike'?1.2:e.lo[0]<0?-1.8:1.8,0,e.lo[2]]);e.ride=null;e.static=false;e.x=c.x+o.x;e.z=c.z+o.z;e.y=0;e.px=e.x;e.pz=e.z;e.yaw=e.rideYaw||0;e.sh=false;combat(e);}),
  shootAt=(c,dt)=>{for(const e of c.crew){if(!e.alive||!e.ride)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(!e.sh||d>75){e.rideYaw=c.yaw;continue;}e.rideYaw=Math.atan2(-(P.x-e.x),-(P.z-e.z));e.ft-=dt;if(e.ft<=0&&los(new V3(e.x,e.y+1.5,e.z),chest())){e.ft=1+Math.random()*1.3;enemyFire(e);}}};
 return{start:{x:150,y:0,z:152},yaw:.75,ex:{x:158,y:0,z:160},hold:S.hold,st:S,car:C,esc:ES,chargeLabel:'Take the case from the car',job:'case',chargeHint:'Press F to open the case',chargeSay:'You have the case',win:'The case is yours and the courier never made his flight.',safeT:4,carb:60,
  star2:['Stopped him in the first half of the route',()=>S.half===1],star3:['Took fewer than six hits',()=>stats.hurt<6],
  marks(){const m=[];if(!S.got)m.push([C.x,C.z,'#f2d04a','t','CAR']);return m;},
  warn(){return !S.stop&&S.seg>=7?'He is nearly at the helicopter':'';},slab(){const left=RT.slice(S.seg+1).reduce((a,p,i,ar)=>a+(i?Math.hypot(p[0]-ar[i-1][0],p[1]-ar[i-1][1]):Math.hypot(p[0]-C.x,p[1]-C.z)),0);return S.stop?(S.got?'Get back to the flare':'The car is stopped'):`Courier ${Math.round(left)} m from the helicopter`;},
  objs(){return[[!!S.stop,'Stop the courier before he reaches the helicopter']];},
  tick(dt){S.t+=dt;HL.rot.rotation.y+=dt*(S.stop?2:14);HL.tr.rotation.x+=dt*(S.stop?3:22);const hd=Math.hypot(130-P.x,-158-P.z);S.rt-=dt;if(S.rt<=0&&!S.stop){S.rt=.11;nz(.16*att(hd,60),120,.09);}
   if(!S.warn&&S.t>1.5){S.warn=1;say('The courier is rolling. Take a vehicle and cut him off',4.5);}
   if(!S.stop){const w=RT[S.seg+1];if(S.t>5)drive(C,w[0],w[1],SPD,dt);if(Math.hypot(w[0]-C.x,w[1]-C.z)<4){S.seg++;if(S.seg>=RT.length-1){finish(false,'The courier reached the helicopter with the case.');return;}}
    // ramming: the player's vehicle against the car
    const r=P.car;if(r&&Math.hypot(r.x-C.x,r.z-C.z)<(r.k==='bike'?2.2:3)&&Math.abs(r.v)>4){C.hp-=r.k==='bike'?20:70;C.v*=.45;P.shk=Math.max(P.shk,.9);nz(.4,300,.2);tone(90,.3,.2,'sawtooth',50);if(r.k==='bike')hurt(12);const a=Math.atan2(r.x-C.x,r.z-C.z);r.x+=Math.sin(a)*1.2;r.z+=Math.cos(a)*1.2;r.v*=-.3;say('You hit him',1.2);}
    if(!C.crew[0].alive||C.hp<=0){S.stop=1;S.half=S.seg<5?1:0;if(C.hp<=0){const k0=stats.kills;explode(new V3(C.x,.8,C.z),.3);stats.kills=k0;}say('The car is stopped. Take the case',4);tone(660,.06,.2);}}
   else{C.v=Math.max(0,C.v-9*dt);C.x-=Math.sin(C.yaw)*C.v*dt;C.z-=Math.cos(C.yaw)*C.v*dt;if(C.v<.3&&!S.box){S.box=1;C.v=0;sync(C);dismount(C);ES.forEach(b=>{if(!b.dead)dismount(b);});boxes.push({x0:C.x-1.6,x1:C.x+1.6,z0:C.z-1.6,z1:C.z+1.6,top:1.3,bot:0,nav:true});
      const o=rot(C,[2.2,0,0]);charges.push({x:C.x+o.x,y:0,z:C.z+o.z,done:false,prog:0,m:{visible:false}});}
    if(C.hp<=0&&Math.random()<dt*8)puff(new V3(C.x,1.4,C.z),0x2a2826,1,1.2,new V3(0,1.5,0),.5);
    if(!S.got&&charges[0]&&charges[0].done){S.got=1;S.hold.done=true;cs_.visible=false;}}
   sync(C);shootAt(C,dt);
   for(const b of ES){if(b.dead){if(b.g.rotation.z<1.35){b.g.rotation.z+=dt*4;b.v=Math.max(0,b.v-12*dt);b.x-=Math.sin(b.yaw)*b.v*dt;b.z-=Math.cos(b.yaw)*b.v*dt;b.g.position.set(b.x,0,b.z);}continue;}
    if(!b.crew[0].alive||b.hp<=0){b.dead=1;vehUnsolid(b.g);b.crew.forEach(e=>{if(e.alive)kill(e,false,{blast:{x:b.x,y:0,z:b.z+1}});});continue;}
    if(!b.crew[0].ride)continue;const o=rot(C,b.lo),tx=C.x+o.x,tz=C.z+o.z,d=Math.hypot(tx-b.x,tz-b.z);if(d>1.2)drive(b,tx,tz,S.stop?Math.min(8,d*2):C.v+Math.min(7,d*1.2),dt);else{b.v=C.v;b.yaw=C.yaw;}sync(b);shootAt(b,dt);}},
  spawns:[{x:-97,z:-66,gun:1,yaw:.4},{x:-99,z:-70,gun:1,yaw:2},{x:-11,z:-116,gun:1,yaw:1},{x:-13,z:-120,gun:0,yaw:3},{x:69,z:40,gun:1,yaw:2.4},{x:67,z:36,gun:1,yaw:4}],host:[],crates:[[152,156]],reinf:[130,-140]};}
// ---------- second campaign: Cold Front ----------
// Five contracts in the mountains. Each leans on one of the newer systems: cameras, night vision, destruction, driving,
// and long shots at marked charges.
const SNOWP=(n,ok)=>{for(let i=0,c=0;i<n*5&&c<n;i++){const x=(rnd()*2-1)*168,z=(rnd()*2-1)*168;if(!ok(x,z)||blocked(x,z,0,1.4))continue;if(rnd()<.72)pine(x,z,5+rnd()*4);else rock(x,z,1+rnd()*1.8,rnd()<.6?0xcfd6dc:0x9aa2a8);c++;}},camPole=(x,z,yaw,sw,h=3.5)=>{box(x,h/2,z,.16,h,.16,0x33332f,{col:false});return mkCam(x,h,z,yaw,sw);};
function buildStation(){KEYP=[];terrain(0xd9e0e7,0xc3ccd4);mist(-70,70,-60,70,10,0xffffff,.12,1.2);const n={nav:true},WL=0x7a7068,SN=0xe8eef2;
 box(-19,1.2,30,22,2.4,.6,WL,n);box(19,1.2,30,22,2.4,.6,WL,n);box(-30,1.2,0,.6,2.4,60,WL,n);box(0,1.2,-30,60,2.4,.6,WL,n);box(30,1.2,-17,.6,2.4,26,WL,n);box(30,1.2,19,.6,2.4,22,WL,n);
 building(-12,-12,16,5,10,0x6a5a48,0);box(-12,5.2,-12,16.8,.4,10.8,SN,{solid:false});building(14,-18,8,3.5,6,0x5f6a70,0);box(14,3.7,-18,8.8,.4,6.8,SN,{solid:false});stack(16,3.5,-19);
 const cs=[[-22,10],[20,6],[14,-13.6]];for(const[x,z]of cs.slice(0,2)){box(x,3,z,.5,6,.5,0x44484c,n);const d=new THREE.Mesh(new THREE.SphereGeometry(1.7,12,8,0,6.2832,0,.95),M(0xcfd6dc));d.position.set(x,6.3,z+.5);d.rotation.x=-1.2;d.castShadow=true;world.add(d);blink(x,6.4,z);}
 crateStack(4,14,0);crateStack(-6,2,1);crateStack(22,20,2);barrel(22,-10,0x7a2f24);barrel(23.1,-9.4,0x35402e);barrel(22.6,-11.3,0x7a2f24);tower(25,-25);
 [[0,24],[-20,-2],[24,-4],[6,-8]].forEach(([x,z])=>lamp(x,z));
 camPole(-8.6,29,Math.PI,.7);camPole(29,9.4,-Math.PI/2,.7);camPole(-3.6,-6.4,Math.PI-.5,.8,4);
 SNOWP(70,(x,z)=>(Math.abs(x)>37||Math.abs(z)>37)&&!(Math.abs(x)<10&&z>36)&&Math.hypot(x,z-96)>9);
 return{start:{x:0,y:0,z:94},ex:{x:0,y:0,z:102},alarm:{x:-3.2,z:-12},charges:cs,chargeLabel:'Set charges on the two dishes and the generator',chargeHint:'Press F to set a charge',win:'The station is wired and nobody is listening any more.',
  star2:['No camera caught you',()=>!stats.cam],
  spawns:[{x:-3,z:33,yaw:Math.PI},{x:3.5,z:33.5,yaw:Math.PI},{x:33,z:2,yaw:-Math.PI/2},{x:25,z:-25,y:8.2,yaw:Math.PI,range:95,gun:0},{x:-12,z:-4.5,yaw:Math.PI},{x:21,z:-13,yaw:2},
   {path:[[-20,20],[20,20],[20,-2],[-2,-2]]},{path:[[-26,-24],[4,-24],[4,-4],[-26,-4]]},{path:[[10,8],[10,24],[-16,24],[-16,8]]}],host:[],crates:[[-24,24]],reinf:[60,-60]};}
function buildIce(){KEYP=[];terrain(0x7d8792,0x5f6872);mist(-80,80,-70,60,12,0x9fb0c8,.08,1);const n={nav:true};box(0,.03,-8,150,.06,120,0x9fb6c4,{solid:false});
 const huts=[[-30,-20],[35,-35],[0,-5],[-52,14],[48,8],[-8,-48]];huts.forEach(([x,z],i)=>{building(x,z,5,2.8,4,i%2?0x5a4a3a:0x4a5560,0);box(x,3,z,5.6,.3,4.6,0xd8e0e6,{solid:false});});
 mkVehicle('truck',-22,0x3d4630,-27,true);mkVehicle('jeep',40,0x4a5238,-28,true);campfire(-27,-14);campfire(31,-29);lamp(2,-10);
 for(const[x,z]of[[-12,20],[14,26],[-40,-40],[22,-52],[60,-18],[-64,-8]]){box(x,.5,z,2.2,1,.5,0x8a8f92,n);box(x+1.5,.5,z+1.2,.5,1,2,0x8a8f92,n);}
 barrel(-24,-24,0x7a2f24);barrel(-23,-23.2,0x35402e);barrel(37,-31,0x7a2f24);
 SNOWP(80,(x,z)=>(Math.abs(x)>80||z>56||z<-72)&&Math.hypot(x,z-96)>9);rock(-5,88,1.7,0x9aa2a8);rock(6,86,1.4,0x9aa2a8);
 return{start:{x:0,y:0,z:94},ex:{x:0,y:0,z:102},alarm:{x:3.2,z:-5},kill:'Eliminate both lieutenants (red berets)',win:'Both lieutenants are on the ice and the meeting is over.',
  spawns:[{x:-27,z:-17,target:true,yaw:2.2},{x:32,z:-32,target:true,yaw:4},{x:-33,z:-15,yaw:1},{x:-25,z:-11,yaw:3.4},{x:36,z:-27,yaw:5},{x:29,z:-26,yaw:3},{x:0,z:-1.5,yaw:Math.PI},
   {path:[[-52,18],[-12,24],[20,30],[48,12]]},{path:[[-44,-36],[-8,-44],[30,-50]]},{path:[[-10,8],[12,6],[14,-18],[-12,-16]]},{x:48,z:11.5,yaw:Math.PI},{x:-52,z:17.5,yaw:Math.PI}],host:[],crates:[[-58,60]],reinf:[0,-120]};}
function buildDepot(){KEYP=[];terrain(0xd9e0e7,0xc3ccd4);mist(-80,80,-70,40,10,0xffffff,.1,1.2);const n={nav:true},DP=[[-40,-18],[0,-44],[42,-14]],dumps=[],S={n:0,hold:{done:false}};
 DP.forEach(([x,z],k)=>{const d0=drums.length;for(let i=0;i<6;i++)barrel(x-1.2+(i%3)*1.2,z+3.3+(i/3|0)*1.15,i%2?0x7a2f24:0x35402e);const D=drums.slice(d0);D.p=[x,z];dumps.push(D);
  const t=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,3.6,14),M(0x8a8f92));t.position.set(x,1.8,z);t.castShadow=true;world.add(t);solids.push(t);boxes.push({x0:x-2.2,x1:x+2.2,z0:z-2.2,z1:z+2.2,top:3.6,bot:0,nav:true});D.tank=t;
  crateStack(x+4.6,z+1,k);box(x-5,.6,z,.4,1.2,7,0x7a7068,n);lamp(x+6,z-4);});
 building(-8,-14,9,3.4,6,0x6a5a48,0);box(-8,3.6,-14,9.8,.4,6.8,0xe8eef2,{solid:false});building(22,-40,7,3.2,5,0x5f6a70,0);box(22,3.4,-40,7.8,.4,5.8,0xe8eef2,{solid:false});tower(-58,-34);tower(58,-36);mkVehicle('truck',14,0x3d4630,-4,true);
 for(const[x,z]of[[-20,6],[18,10],[-50,4],[52,8],[0,-20]])box(x,.6,z,5,1.2,.5,0x8a7d5e,n);
 SNOWP(80,(x,z)=>(Math.abs(x)>70||z>24||z<-66)&&Math.hypot(x,z-110)>9&&!(Math.abs(x)<26&&z>24&&z<104&&rnd()<.75));rock(-4,104,1.7,0x9aa2a8);rock(5,105,1.5,0x9aa2a8);box(0,.6,100,5,1.2,.6,0x8a7d5e,n);
 return{start:{x:0,y:0,z:108},ex:{x:0,y:0,z:116},alarm:{x:-2.8,z:-14},hold:S.hold,st:S,win:'Three fuel dumps are burning and their trucks are going nowhere.',
  star2:['Fired five rounds or fewer',()=>stats.shots<=5],objs(){return[[S.n>=3,`Destroy the fuel dumps ${S.n}/3`]];},marks(){return dumps.filter(D=>!D.done).map(D=>[D.p[0],D.p[1],'#f2d04a','t','FUEL']);},
  tick(){for(const D of dumps)if(!D.done&&D.every(d=>d.dead)){D.done=1;S.n++;D.tank.material=M(0x1c1a18);explode(new V3(D.p[0],2,D.p[1]));say(S.n>=3?'All three dumps are burning. Get back to the flare':`Fuel dump destroyed (${S.n}/3)`,3.5);if(S.n>=3)S.hold.done=true;}},
  spawns:[{x:-58,z:-34,y:8.2,yaw:Math.PI,range:95,gun:0},{x:58,z:-36,y:8.2,yaw:Math.PI,range:95,gun:0},{x:-34,z:-10,yaw:Math.PI},{x:-46,z:-22,yaw:1.6},{x:6,z:-36,yaw:Math.PI},{x:-6,z:-50,yaw:3.6},{x:48,z:-6,yaw:Math.PI},{x:36,z:-20,yaw:4.4},{x:-8,z:-9,yaw:Math.PI},
   {path:[[-52,2],[-20,12],[18,14],[52,12]]},{path:[[-24,-30],[-14,-56],[20,-56],[30,-28]]}],host:[],crates:[[8,112]],reinf:[0,-130]};}
function buildSnowline(){KEYP=[];terrain(0xd9e0e7,0xc3ccd4);mist(-40,40,-150,150,14,0xffffff,.1,1.2);const n={nav:true},WD=0x7b5a36;box(0,.03,4,7,.06,300,0xaab6c2,{solid:false});
 mkRide('jeep',-5,144,0);mkRide('bike',6,145,0);tent(12,152,4,3,2.2,0x626b4a,'x');campfire(8,154);
 for(const x of[-2.8,-1.4,1.6])box(x,.6,70,1.4,1.2,1.4,WD,n);for(const x of[-1.2,2,3.4])box(x,.6,64,1.4,1.2,1.4,WD,n);box(-7,.5,67,3,1,.6,0x8a7d5e,n);box(7.5,.5,66,3,1,.6,0x8a7d5e,n);lamp(-6,72);
 for(const x of[-3.2,-1.8,-.4,2.6])box(x,.6,-20,1.4,1.2,1.4,WD,n);for(const x of[-2.6,1,2.4,3.6])box(x,.6,-27,1.4,1.2,1.4,WD,n);box(-8,.5,-23,3,1,.6,0x8a7d5e,n);box(8,.5,-24,3,1,.6,0x8a7d5e,n);tower(-12,-30);camPole(6.4,-17,Math.PI,.55);barrel(9,-21,0x7a2f24);barrel(10,-20.2,0x35402e);
 [[-10,-118],[10,-122],[-14,-134],[14,-136]].forEach(([x,z])=>tent(x,z,4.5,6,2.6,0x626b4a,'x'));campfire(0,-126);lamp(-4,-112);lamp(6,-140);crateStack(18,-128,0);box(0,.6,-146,30,1.2,.6,0x7a7068,n);
 SNOWP(110,(x,z)=>Math.abs(x)>9&&!(z<-106&&Math.abs(x)<24)&&Math.hypot(x-4,z-150)>14);
 return{start:{x:1,y:0,z:150},ex:{x:1,y:0,z:158},alarm:{x:3.4,z:-118},win:'Both of them are in the jeep and the camp is behind you.',
  star2:['Back inside four minutes',()=>stats.t<=240],star3:['Took fewer than six hits',()=>stats.hurt<6],
  spawns:[{x:-6.5,z:65.5,yaw:Math.PI},{x:7,z:64.5,yaw:Math.PI},{x:0,z:61,yaw:Math.PI,gun:1},{x:-8,z:-24.5,yaw:Math.PI},{x:8,z:-25.5,yaw:Math.PI},{x:-12,z:-30,y:8.2,yaw:Math.PI,range:95,gun:0},{x:0,z:-31,yaw:Math.PI,type:'heavy'},
   {x:-3,z:-120,yaw:Math.PI},{x:4,z:-131,yaw:Math.PI},{path:[[-18,-112],[18,-114],[20,-140],[-18,-142]]},{x:-8,z:-128,yaw:1.5},{x:9,z:-126,yaw:4.6}],host:[{x:-2.5,z:-128},{x:2.5,z:-124}],crates:[[14,148],[20,-134]],reinf:[0,-160]};}
function buildAvalanche(){KEYP=[];terrain(0xd9e0e7,0xc3ccd4);mist(-120,120,-60,60,14,0xffffff,.14,1.2);const n={nav:true};
 box(0,2.5,95,50,5,24,0xaab2b9,n);spur(0,73.4,0,1,5,5);addNode(0,86,5);box(0,5.04,95,50,.08,24,0xe8eef2,{solid:false});for(const x of[-10,10])box(x,5.55,84.2,6,1.1,.8,0x8a7d5e);
 box(0,22,-92,270,44,40,0x9c9484,n);box(0,44.2,-92,270,.4,40,0xe8eef2,{solid:false});for(const[x,w,h,d]of[[-112,24,34,8],[-80,18,27,6],[-22,16,31,7],[24,16,25,5],[80,18,36,8],[114,22,29,6]]){box(x,h/2,-72-(-d/2),w,h,d,0x8a8274,n);box(x,h+.2,-72+d/2,w,.4,d,0xe8eef2,{solid:false});}for(let i=0;i<14;i++)rock(-120+i*18+rnd()*8,-62-rnd()*5,2+rnd()*2.5,rnd()<.5?0x9c9484:0xcfd6dc);
 const CH=[[-46,17],[2,24],[50,19]].map(([x,y])=>{const m=new THREE.Mesh(BX(1.5,1.2,.5),new THREE.MeshBasicMaterial({color:0x5a1a14}));m.position.set(x,y,-71.7);world.add(m);solids.push(m);m.userData.gen=true;return{x,y,m,hit:0};});
 for(const[x,z,w]of[[-40,30,7],[36,26,7],[-14,52,6],[18,56,6],[0,10,8]])box(x,.6,z,w,1.2,.5,0x8a7d5e,n);
 SNOWP(90,(x,z)=>z>-64&&z<70&&!(Math.abs(x)<7&&z>52)&&!(Math.abs(x)<28&&z>80));
 const wall=new THREE.Mesh(BX(300,9,26),new THREE.MeshBasicMaterial({color:0xf4f8fb,transparent:true,opacity:.96}));wall.position.set(0,-20,-70);world.add(wall);
 const S={t:0,armed:0,hit:0,av:0,nx:8,w:0,g:0,hold:{done:false}},ARM=75,SP=[[-60,-30],[60,-30],[0,-40],[-95,0],[95,0],[-30,-50],[30,-50]];
 const wave=()=>{const room=13-enemies.filter(e=>e.alive).length;for(let i=0;i<Math.min(3+diff,room);i++){const q=SP[(i+S.w*2)%SP.length],[x,z]=freeSpot(q[0]+(i%2?3:-3),q[1]),e=spawn({x,z,gun:i%3===2?0:1},i,true);e.wave=true;e.acc=.6;e.state='combat';e.sus=1;e.last=Ppos();e.lostT=3;e.mode='push';e.fireT=2+Math.random()*2;}S.w++;S.nx=S.t+(S.armed?20:26);if(room>0)say(S.w===1?'They are coming up the valley':'More of them below',2.5);};
 return{start:{x:0,y:5,z:92},ex:{x:0,y:5,z:100},noExfil:true,noFlare:true,hold:S.hold,st:S,carb:60,safeT:3,win:'The pass is under ten metres of snow and the column is under the pass.',
  star2:['Took fewer than eight hits',()=>stats.hurt<8],star3:['Brought it down inside 2:15',()=>stats.t<=135],
  objs(){return[[!!S.armed,'Hold the hill until the column is in the pass'],[S.hit>=3,`Shoot the three charges on the cliff ${S.hit}/3`]];},marks(){return S.armed?CH.filter(c=>!c.hit).map(c=>[c.x,-71,'#f2d04a','t','CHARGE']):[];},
  slab(){return S.av?'Avalanche':S.armed?'Charges armed. Shoot them':`Column in the pass in ${Math.max(0,Math.ceil(ARM-S.t))} s`;},warn(){return S.armed&&!S.av?'Shoot the red charges on the cliff face':'';},
  genDown(pt){const c=CH.filter(q=>!q.hit).sort((a,b)=>Math.hypot(a.x-pt.x,a.y-pt.y)-Math.hypot(b.x-pt.x,b.y-pt.y))[0];if(!c||Math.hypot(c.x-pt.x,c.y-pt.y)>2.5||S.av)return;if(!S.armed){say('Not armed yet. Hold until the column is in the pass',3);return;}
   c.hit=1;c.m.visible=false;const i=solids.indexOf(c.m);if(i>=0)solids.splice(i,1);S.hit++;const p=new V3(c.x,c.y,-71);puff(p,0xffffff,3,1.6);boom(.5,400,.6);for(let k=0;k<8;k++)puff(p.clone().add(new V3((Math.random()-.5)*8,(Math.random()-.5)*6,2)),0xf4f8fb,2,2,new V3(0,-3,4),.7);say(S.hit>=3?'The whole face is going':`Charge ${S.hit} of 3`,3);if(S.hit>=3)S.av=.01;},
  tick(dt){S.t+=dt;if(!S.g){S.g=1;P.trip+=2;say('Two extra tripwires for the path. Hold the hill',4);}
   if(!S.av&&S.t>=S.nx)wave();S.gt=(S.gt||0)-dt;if(S.gt<=0){S.gt=.5;for(const e of enemies)if(e.alive&&e.wave){if(e.state!=='combat'){e.state='combat';e.sus=1;e.last=Ppos();e.lostT=3;e.mode='push';e.route=null;}else if(e.lostT>7){e.last=Ppos();e.lostT=3;}if(!e.spotted&&dist(e,P)<70)e.spotted=true;}}
   if(!S.armed&&S.t>=ARM){S.armed=1;CH.forEach(c=>c.m.material.color.set(0xff3020));tone(880,.07,.3,'square');say('The whole column is in the pass. Shoot the three red charges on the cliff',5.5);}
   if(S.armed&&!S.av)CH.forEach(c=>{if(!c.hit)c.m.material.color.set(Math.sin(tNow*8)>0?0xff3020:0x8a1a12);});
   if(S.av){S.av+=dt;const z=-70+Math.min(1,S.av/4.5)*124;wall.position.set(0,3.5,z);P.shk=Math.max(P.shk,.5);if(Math.random()<dt*30)puff(new V3((Math.random()-.5)*220,2+Math.random()*8,z+14),0xffffff,4,1.4,new V3(0,2,10),.8);if(Math.random()<dt*9)nz(.3,90+Math.random()*60,.5);
    const k0=stats.kills;enemies.forEach(e=>{if(e.alive&&e.z<z+22&&e.y<4.5)kill(e,false,{blast:{x:e.x,y:0,z:e.z-3}});});stats.kills=k0;hsT=0;if(S.av>6){S.hold.done=true;finish(true,CFG.win);}}},
  spawns:[],host:[],crates:[[14,96]],reinf:[0,-60]};}
function buildOutpost(){terrain(0xb08f62,0x9a744e);mist(-100,100,-100,100,10,0xf0b080,.08,1.2);const TOP=2.2,HS=23,SKW=2,SN=Math.ceil(TOP/.44)*.8,dc={solid:false},SB=0x8a7d5e;
 {const g=new THREE.CylinderGeometry(HS*1.4142,(HS+SKW)*1.4142,TOP,4,1);g.rotateY(Math.PI/4);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*9,u.getY(i)*9);
  const m=new THREE.Mesh(g,M(0x9a8462,'rock'));m.position.y=TOP/2;m.castShadow=m.receiveShadow=true;world.add(m);solids.push(m);
  boxes.push({x0:-HS-.02,x1:HS+.02,z0:-HS-.02,z1:HS+.02,top:TOP,bot:0,nav:true});const o=HS+SKW;
  for(const[x0,x1,z0,z1]of[[-o,o,-o,-HS],[-o,o,HS,o],[-o,-HS,-HS,HS],[HS,o,-HS,HS]])boxes.push({x0,x1,z0,z1,top:TOP/2,bot:0,nav:false});}
 const SC=0x8a7858;stairs(0,-HS-SN,0,1,TOP,6,SC);stairs(0,HS+SN,0,-1,TOP,6,SC);stairs(-HS-SN,0,1,0,TOP,6,SC);stairs(HS+SN,0,-1,0,TOP,6,SC);
 const bag=(x,z,w,d)=>{box(x,TOP+.5,z,w,1,d,SB);box(x,TOP+1.06,z,Math.max(.4,w-.3),.12,Math.max(.4,d-.3),0x7d7154,dc);};
 for(const s of[-1,1])for(const t of[-1,1]){bag(t*12,s*21.5,13,.7);bag(s*21.5,t*12,.7,13);}
 bag(-6,-14,4,.7);bag(-14,4,.7,4);bag(6,18,4,.7);bag(18,-3,.7,4);
 for(const s of[-1,1])for(const t of[-1,1]){const NH=1.3;box(s*20.5,TOP+NH/2,t*22.1,4,NH,.8,SB);box(s*22.1,TOP+NH/2,t*19.7,.8,NH,4,SB);}
 box(-10,TOP+1.3,-9,7,2.6,5,0x6b6650,{t:'plaster'});box(-10,TOP+2.7,-9,7.4,.2,5.4,0x55513f,dc);box(-10,TOP+1,-6.47,1.2,2,.08,0x2a261e,dc);box(-7.9,TOP+1.7,-6.47,1.4,.35,.08,0x16140f,dc);
 for(const[a,b]of[[-12.4,-10.6],[-7.8,-7.6],[-10,-11]])box(a,TOP+2.95,b,1.6,.3,.7,SB,dc);
 box(-12.8,TOP+5.6,-10.8,.1,6,.1,0x33332f,dc);blink(-12.8,TOP+8.7,-10.8);flag(-7,TOP+2.8,-10.6,0x3f5a3a);
 {const cx=10,cz=-11;for(const a of[-3.2,3.2])for(const b of[-2.6,2.6])box(cx+a,TOP+1.25,cz+b,.1,2.5,.1,0x4a4030,dc);
  const g=new THREE.PlaneGeometry(6.8,5.6,8,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/3.4,y=p.getY(i)/2.8;p.setZ(i,-(1-x*x)*(1-y*y)*.4);}g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x4a5634,roughness:1,side:THREE.DoubleSide,transparent:true,opacity:.92}));m.rotation.x=-Math.PI/2;m.position.set(cx,TOP+2.5,cz);m.castShadow=true;world.add(m);
  box(cx-1.4,TOP+.45,cz,1.6,.9,1,0x5a4630,{t:'wood'});box(cx+.6,TOP+.45,cz+.6,1.2,.9,1.2,0x6a5438,{t:'wood'});box(cx+.5,TOP+1.2,cz+.5,.9,.6,.9,0x5a4630,{t:'wood'});box(cx+2,TOP+.3,cz-1.2,1.4,.6,.7,0x4d5a35);}
 const drum=(x,z,c)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.1,10),M(c));b.position.set(x,TOP+.55,z);b.castShadow=true;world.add(b);solids.push(b);boxes.push({x0:x-.42,x1:x+.42,z0:z-.42,z1:z+.42,top:TOP+1.1,bot:TOP});};
 drum(-15,13,0x7a2f24);drum(-14,13.8,0x35402e);drum(-15.7,14.2,0x35402e);drum(15,-17,0x4a4a44);
 const PD={x:12,z:10};box(PD.x,TOP+.02,PD.z,10,.04,10,0x4a4a44,dc);for(const s of[-1,1])box(PD.x+s*1.3,TOP+.05,PD.z,.5,.02,3.4,0xd8d4c8,dc);box(PD.x,TOP+.05,PD.z,2.6,.02,.5,0xd8d4c8,dc);
 [[0,-20],[0,20],[-20,0],[20,0],[-20,-20],[20,-20],[-20,20],[20,20],[0,0],[-16,-2],[3,-16],[-5,9],[15,1]].forEach(([x,z])=>addNode(x,z,TOP));
 for(const a of[-1,1])for(const b of[-1,1])addNode(a*28.5,b*28.5,0);
 for(let i=0;i<34;i++){const a=rnd()*6.283,r=36+rnd()*88,x=Math.cos(a)*r,z=Math.sin(a)*r;if((Math.abs(x)<8||Math.abs(z)<8)&&r<48)continue;if(blocked(x,z,0,3))continue;rock(x,z,1.1+rnd()*1.7,rnd()<.5?0x8f7a5a:0xa08a66);}
 ruin(42,-34,9,2.6,'x');ruin(-48,-22,8,2.4,'z');ruin(34,50,9,2.6,'z');ruin(-40,46,8,2.2,'x');
 for(let i=0;i<9;i++){const a=rnd()*6.283,r=40+rnd()*90,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!blocked(x,z,0,2))deadTree(x,z);}
 for(let i=0;i<7;i++){const a=rnd()*6.283,r=44+rnd()*90,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!blocked(x,z,0,2))cactus(x,z,1.8+rnd()*1.4);}
 for(const[x,z,r]of[[52,8,4.5],[-30,-52,5],[-66,-4,4.5],[8,64,5],[70,-50,4],[-58,62,4.5]])grass(x,z,r,0x8a7a4a);scrub(0x8a7a52,50);tumble(4);birds(4);
 const H=mkHeli();
 const ring=new THREE.Mesh(new THREE.RingGeometry(5.7,6.5,30),new THREE.MeshBasicMaterial({color:0xff3b2b,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;world.add(ring);
 const END=!!MS.endless,S={t:0,w:0,ld:-1,nx:6,hold:{done:false},mt:END?50:72,mp:null,mT:0,rs:60,hp:0,hu:0,gt:0,rt:0,dg:0},N=END?1e9:8,LEN=240,AT=[6,36,66,96,126,156,186,214],SZ=[2,3,3,4,4,5,5,6],DN=['north','north-east','east','south-east','south','south-west','west','north-west'],F0=new V3(-160,55,-120),HV=new V3(PD.x,TOP+16,PD.z);
 const wave=()=>{const k=S.w++,n=Math.max(2,(END?2+Math.floor(k*.6):SZ[k])+diff-1);S.nx=S.t+Math.max(11,22-k);let d1;do d1=Math.random()*8|0;while(d1===S.ld);S.ld=d1;const d2=k>=3?(d1+3+(Math.random()*3|0))%8:d1,room=Math.max(0,7+diff+(END?Math.min(7,k>>1):0)-enemies.filter(e=>e.alive).length);
  for(let i=0;i<Math.min(n,room);i++){const d=i%2&&d2!==d1?d2:d1,a=d*Math.PI/4+(Math.random()-.5)*.5,r=88+Math.random()*12,[x,z]=freeSpot(Math.sin(a)*r,-Math.cos(a)*r),hv=i===0&&(END?k>=3&&k%2===1:k===4||k===6),e=spawn(hv?{x,z,type:'heavy'}:{x,z,gun:i%3===2?0:1},i,true);
   e.wave=true;e.acc=END?Math.min(1.15,.7+k*.03):.7;e.state='combat';e.sus=1;e.last=Ppos();e.lostT=3;e.mode='push';e.fireT=2+Math.random()*2;if(i%2===0){e.aggr=.9;e.close=16+Math.random()*10;}}
  say(`Wave ${k+1}${END?'':' of '+N}. Contact ${DN[d1]}${d2!==d1?' and '+DN[d2]:''}`,4);tone(520,.06,.12);tone(520,.06,.12,'square',0,.2);};
 return{start:{x:0,y:TOP,z:1},ex:{x:PD.x,y:TOP,z:PD.z},noFlare:true,noExfil:END,hold:S.hold,exLabel:'Board the helicopter',ammo:15,safeT:3,win:'The outpost held and you are aboard.',st:S,
  star2:['Took fewer than 8 hits',()=>stats.hurt<8],star3:['Accuracy of 50% or better',()=>stats.shots>0&&stats.hits/stats.shots>=.5],
  warn(){const T=LEN-S.t;return S.mp?'Mortar incoming. Move':END?(S.w?`Next wave in ${Math.max(0,Math.ceil(S.nx-S.t))} s`:'First wave incoming'):T>0?`Helicopter in ${Math.floor(T/60)}:${String(Math.floor(T%60)).padStart(2,'0')}`:S.hold.done?'The helicopter is down. Get aboard':'Helicopter inbound';},
  slab(){return`Wave ${Math.max(1,S.w)}${END?'':' of '+N} · ${enemies.filter(e=>e.alive).length} attacking`;},
  objs(){return END?[[false,'Hold out as long as you can'],[false,`Waves survived ${Math.max(0,S.w-1)}`]]:[[S.hold.done,'Hold the outpost until the helicopter lands']];},
  tick(dt){S.t+=dt;const T=END?1e9:LEN-S.t;if(END){if(S.w&&S.nx-S.t>2.5&&!enemies.some(e=>e.alive&&e.wave))S.nx=S.t+2.5;if(S.t>=S.nx)wave();}else if(S.w<N&&S.t>=AT[S.w])wave();
   S.gt-=dt;if(S.gt<=0){S.gt=.5;for(const e of enemies)if(e.alive&&e.wave){if(e.state!=='combat'){e.state='combat';e.sus=1;e.last=Ppos();e.lostT=3;e.mode='push';e.route=null;}else if(e.lostT>7){e.last=Ppos();e.lostT=3;}if(!e.spotted&&dist(e,P)<60)e.spotted=true;}}
   S.rs-=dt;if(S.rs<=0){S.rs=60;if(crates.some(c=>c.used)){crates.forEach(c=>{c.used=false;c.lid.visible=true;});say('Supply crates restocked',2.5);}}
   if(S.mp){S.mT-=dt;ring.material.opacity=.5+Math.sin(tNow*14)*.3;if(S.mT<=0){const p=S.mp;S.mp=null;ring.visible=false;explode(new V3(p.x,p.y+.3,p.z),.55);}}
   else if(T>4){S.mt-=dt;if(S.mt<=0){S.mt=18-diff*3+Math.random()*8;const x=P.x+(Math.random()-.5)*5,z=P.z+(Math.random()-.5)*5,y=floorAt(x,z,P.y+.5);S.mp={x,y,z};S.mT=2.7;ring.position.set(x,y+.1,z);ring.visible=true;nz(.2,150,.5);tone(1500,.05,2.6,'sine',380);}}
   if(T<=0){const g=H.g;if(!S.hp){S.hp=1;S.hu=0;smoke.visible=true;say('Helicopter inbound. Hold on',4);tone(660,.07,.2,'sine');}
    H.rot.rotation.y+=dt*26;H.tr.rotation.x+=dt*40;
    if(S.hp===1){S.hu=Math.min(1,S.hu+dt/14);const k=1-(1-S.hu)*(1-S.hu);g.position.lerpVectors(F0,HV,k);g.rotation.set(-.2*(1-k),Math.atan2(-(HV.x-F0.x),-(HV.z-F0.z)),0);if(S.hu>=1){S.hp=2;S.hu=0;}}
    else if(S.hp===2){S.hu=Math.min(1,S.hu+dt/7);g.rotation.x=0;g.position.y=HV.y+(TOP+.02-HV.y)*S.hu*(2-S.hu);if(S.hu>=1){S.hp=3;S.hold.done=true;say('The helicopter is down. Get aboard',4);}}
    const hd=Math.hypot(g.position.x-P.x,g.position.z-P.z,g.position.y-P.y);S.rt-=dt;if(S.rt<=0){S.rt=.11;nz(.2*att(hd,70)+.012,120,.09);}
    if(g.position.y<TOP+9&&Math.random()<dt*14)puff(new V3(PD.x+(Math.random()-.5)*9,TOP+.3,PD.z+(Math.random()-.5)*9),MS.env.dust,.5,1,new V3((Math.random()-.5)*5,.6,(Math.random()-.5)*5),.3);
    S.dg-=dt;if(S.dg<=0&&hd<170){S.dg=.45;const from=g.position.clone().add(new V3(0,1.5,0)),c=enemies.filter(e=>e.alive&&e.wave&&Math.hypot(e.x-g.position.x,e.z-g.position.z)<120);
     if(c.length){const e=c[Math.random()*c.length|0],to=new V3(e.x,e.y+1.1,e.z);if(los(from,to)){if(!smp('carb',.5*att(hd,90)+.03,{lp:5000,rate:.85}))nz(.22*att(hd,90)+.02,1500,.1);tracer(from,to.clone().add(new V3((Math.random()-.5)*2,Math.random(),(Math.random()-.5)*2)),0xfff0b0);if(Math.random()<.3){kill(e,false,{dir:to.clone().sub(from).normalize(),part:'body'});stats.kills--;hsT=0;}}}}}},
  spawns:[],host:[],crates:[[-3,-4,TOP],[4,15,TOP]],reinf:[0,-120]};}
function buildBridge(){terrain(0x3d4434);const n={nav:true},dc={solid:false},nc={col:false},CO=0x77756c,ST=0x34373a,DH=5,RL=30,A0=17,HW=5,DZ=15.2,SBG=0x6f6a50;
 box(0,.01,0,700,.02,18,0x141a1a,dc);for(const s of[-1,1])box(0,.015,s*10.6,700,.03,3.2,0x4a4636,dc);
 water(0,.38,0,700,18.4,0x2b4a60,.78);mist(-110,110,-8,8,14,0x9fb4d0,.11,.9);
 const BR={m:[],b:[]},bx=(...a)=>{const k=boxes.length,m=box(...a);BR.m.push(m);if(boxes.length>k)BR.b.push(boxes[boxes.length-1]);return m;};
 bx(0,DH-.25,0,8,.5,DZ*2,0x46484a,n);
 for(const s of[-1,1]){bx(s*3.9,DH+.9,0,.12,.1,DZ*2,ST,dc);bx(s*3.9,DH+3.4,0,.24,.24,24.4,ST,dc);for(let z=-15;z<=15;z+=3)bx(s*3.9,DH+.45,z,.1,.9,.1,ST,dc);
  for(let z=-12;z<=12;z+=6)bx(s*3.9,DH+1.7,z,.2,3.4,.2,ST,dc);for(let k=0;k<4;k++)bx(s*3.9,DH+1.7,-9+k*6,.14,6.9,.14,ST,dc).rotation.x=(k%2?1:-1)*1.055;}
 for(let z=-12;z<=12;z+=6)bx(0,DH+3.4,z,7.9,.16,.16,ST,dc);
 const PZ=[6.5,0,-6.5];PZ.forEach(z=>{bx(0,(DH-.5)/2,z,6,DH-.5,1.6,CO,n);box(0,.45,z,6.8,.9,2.4,0x5f5d55,dc);});
 const RM=new THREE.MeshStandardMaterial({color:0x4b4d45,roughness:.95,side:THREE.DoubleSide,flatShading:true});
 for(const s of[-1,1]){box(0,DH/2,s*(DZ+.9),HW*2,DH,1.9,CO,n);
  const z0=s*A0,z1=s*(A0+RL),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-HW,DH,z0,HW,DH,z0,-HW,0,z1, HW,DH,z0,HW,0,z1,-HW,0,z1, -HW,DH,z0,-HW,0,z1,-HW,0,z0, HW,DH,z0,HW,0,z0,HW,0,z1],3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,RM);m.castShadow=m.receiveShadow=true;world.add(m);solids.push(m);
  for(let i=0;i<25;i++){const a=z1-s*i*1.2,b=z1-s*(i+1)*1.2;boxes.push({x0:-HW,x1:HW,z0:Math.min(a,b)-.01,z1:Math.max(a,b)+.01,top:(i+1)*DH/25,bot:0,nav:true,nn:true});}
  addNode(0,s*(A0+RL+2.5),0);addNode(0,s*(A0+RL/2+.3),floorAt(0,s*(A0+RL/2+.3),9));addNode(0,s*(A0-.9),DH);addNode(-2,s*13,DH);addNode(2,s*13,DH);
  for(const a of[-1,1]){addNode(a*7.5,s*(A0+RL+2.5),0);addNode(a*7.5,s*12.2,0);addNode(a*7.5,s*30,0);}
  box(0,.02,s*(A0+RL+62),8,.04,124,0x33322e,{solid:false,t:'road'});
  const cz=s*(A0+RL+6);for(const a of[-1,1])box(a*6.6,.55,cz,3,1.1,.8,SBG,n);box(5.2,.6,cz+s*2,.2,1.2,.2,0x3a3a36,nc);{const arm=box(4.1,2.6,cz+s*2,.12,4.6,.12,0xc9c1ad,dc);arm.rotation.z=.5;}
  box(9.5,1.3,cz+s*4,2.6,2.6,2.6,0x565b48,n);box(9.5,2.7,cz+s*4,3,.2,3,0x3f4336,dc);lamp(-6.6,cz+s*3);
  for(const a of[-1,1]){const q=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffd9a0,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));q.position.set(a*3.9,DH+3.2,s*12);q.scale.setScalar(1.6);world.add(q);BR.m.push(q);}}
 addNode(0,0,DH);lamp(5.8,13.4);lamp(-5.8,-13.4);
 const TW={x:27,z:31};tower(TW.x,TW.z);box(TW.x,11.3,TW.z,.14,.7,.14,ST,dc);
 const LP=new V3(TW.x,11.9,TW.z),sl=new THREE.SpotLight(0xdfe8ff,2.4,95,.2,.5,1);sl.position.copy(LP);world.add(sl,sl.target);
 const SLo=lampAt(LP.x,LP.y,LP.z,0xdfe8ff,.5,8,.01,true);{const hs=box(LP.x,LP.y,LP.z,.8,.7,.8,0x2a2c2e,nc);hs.userData.lamp=SLo;}
 const cg=new THREE.ConeGeometry(1,1,20,1,true);cg.translate(0,-.5,0);cg.rotateX(-Math.PI/2);const cone=new THREE.Mesh(cg,new THREE.MeshBasicMaterial({color:0xcfe0ff,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));cone.position.copy(LP);world.add(cone);
 const BP=[[-2,12],[22,2],[55,6],[52,44]],BL=[];let BT=0;for(let i=0;i<3;i++){const l=Math.hypot(BP[i+1][0]-BP[i][0],BP[i+1][1]-BP[i][1]);BL.push(l);BT+=l;}
 const beamAt=u=>{let d=u*BT,i=0;while(i<2&&d>BL[i]){d-=BL[i];i++;}const k=Math.min(1,d/BL[i]);return{x:BP[i][0]+(BP[i+1][0]-BP[i][0])*k,z:BP[i][1]+(BP[i+1][1]-BP[i][1])*k};};
 const beam={x:BP[0][0],z:BP[0][1],hit:false,on:true,u:0,dir:1,ck:0};
 tent(-46,36,4,6,2.4,0x55583f,'x');tent(-40,46,4,6,2.4,0x4d5236);campfire(-38,37);crateStack(-48,45,0);barrel(-36.5,43.4,0x35402e);barrel(-35.7,44.1,0x7a2f24);
 building(-30,-40,7,3.2,5,0x5f6258,0);lamp(-24.5,-36.6);box(-30,.3,-23.6,.4,.4,28,ST,nc);
 box(30,.55,-24,3,1.1,.8,SBG,n);box(32,.55,-22.4,.8,1.1,3,SBG,n);
 const PATHS=[[[-34,12.4],[34,12.4]],[[32,-12.4],[-32,-12.4]],[[-9,60],[-16,50],[-9,44]],[[12,-62],[18,-50],[12,-42]],[[-50,31],[-33,31],[-33,50],[-50,50]],[[46,62],[72,46],[74,74]],[[-37,-34],[-22,-33],[-22,-47],[-37,-47]],[[-72,78],[-44,96],[-22,74]]];
 const nearPath=(x,z)=>PATHS.some(p=>p.some((a,i)=>{const b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z)<3.5;}));
 const tree=(x,z)=>{const h=5+rnd()*3,tr=new THREE.Mesh(new THREE.CylinderGeometry(.16,.26,h*.5,6),M(0x3a2e22));tr.position.set(x,h*.25,z);tr.castShadow=true;world.add(tr);solids.push(tr);
  for(let i=0;i<2;i++){const c=new THREE.Mesh(new THREE.DodecahedronGeometry(h*(.3-.07*i),0),M(i?0x243a22:0x1f3320));c.position.set(x+(rnd()-.5)*.8,h*(.58+.24*i),z+(rnd()-.5)*.8);c.scale.y=.8;c.rotation.y=rnd()*6;c.castShadow=true;world.add(c);solids.push(c);}
  boxes.push({x0:x-.3,x1:x+.3,z0:z-.3,z1:z+.3,top:h,bot:0});};
 for(let i=0;i<64;i++){const x=(rnd()*2-1)*160,z=(rnd()*2-1)*160;if(Math.abs(x)<11||Math.abs(z)<13.5||Math.hypot(x-62,z-122)<9||Math.hypot(x-TW.x,z-TW.z)<9||nearPath(x,z)||blocked(x,z,0,2.5))continue;tree(x,z);}
 [[-60,14.5,1.6],[64,-14,1.8],[-18,25,1.3],[45,27,1.5],[16,-29,1.4],[-52,-19,1.7],[30,90,1.6],[48,102,1.4],[82,80,1.8],[-20,104,1.5],[66,58,1.5],[-70,-40,1.7],[40,-60,1.5]].forEach(([x,z,s])=>{if(!nearPath(x,z)&&!blocked(x,z,0,2))rock(x,z,s,0x55584e);});
 [[-44,11,4.5],[-24,10.5,4],[16,10.5,3.5],[38,11.5,4],[62,10,4.5],[-38,-11,4.5],[-14,-10.5,3.5],[22,-11,4],[46,-10.5,4.5],[40,72,4.5],[58,94,4],[22,96,4.5],[-30,70,4.5],[72,30,4],[-62,22,4.5],[84,12,4],[-6,74,3.5]].forEach(([x,z,r])=>grass(x,z,r,0x46553a));scrub(0x2f3a2c,46);
 const mkAPC=k=>{const g=new THREE.Group(),c=0x3c4432,add=(geo,col,x,y,z)=>{const m=new THREE.Mesh(geo,M(col));m.position.set(x,y,z);m.castShadow=true;g.add(m);return m;};
  solids.push(add(BX(2.4,1.1,5.6),c,0,1.3,0));add(BX(2.2,.7,1.4),c,0,1.55,2.9).rotation.x=.75;add(BX(1.3,.5,1.6),0x333a2a,0,2.1,-.4);add(new THREE.CylinderGeometry(.07,.07,2,6),0x222420,0,2.1,1.2).rotation.x=Math.PI/2;
  for(const a of[-1,1])for(const b of[-1.9,0,1.9])add(new THREE.CylinderGeometry(.52,.52,.36,10),0x18181a,a*1.22,.52,b).rotation.z=Math.PI/2;
  for(const a of[-1,1]){const q=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xfff2c8,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));q.position.set(a*.8,1.45,3.1);q.scale.setScalar(1.5);g.add(q);}
  if(!k){const l=new THREE.SpotLight(0xfff0c8,1.6,46,.5,.6,1);l.position.set(0,1.5,3);l.target.position.set(0,0,22);g.add(l,l.target);}
  g.position.set(0,0,-900);world.add(g);return{g,z:-900,sp:7,fall:false,stop:false,vy:0,sm:0};};
 const S={T:300,blown:false,hold:{done:false},col:[0,1,2].map(mkAPC),sp:0,et:0,end:0,why:'',caught:0},LEAD=21.8,SK=15,rampY=z=>{const a=Math.abs(z);return a<=A0?DH:a>=A0+RL?0:DH*(A0+RL-a)/RL;};
 const blow=()=>{S.blown=true;const on=S.col.filter(v=>Math.abs(v.z)<DZ);S.caught=on.length;
  BR.m.forEach(m=>world.remove(m));charges.forEach(c=>c.m.visible=false);solids=solids.filter(m=>!BR.m.includes(m));boxes=boxes.filter(b=>!BR.b.includes(b));
  enemies.forEach(e=>{if(e.alive&&e.y>2&&Math.abs(e.z)<DZ+.3&&Math.abs(e.x)<5){kill(e,false,{blast:{x:e.x*.5,z:e.z+(Math.random()-.5)}});hsT=0;}});
  PZ.forEach(z=>explode(new V3(0,2,z)));boom(1,90,1.6);flash.intensity=14;
  for(let i=0;i<9;i++){const m=new THREE.Mesh(BX(2+Math.random()*3,.4,2+Math.random()*2.5),M(0x46484a));m.position.set((Math.random()-.5)*6,DH,-13+i*3.2);m.castShadow=true;world.add(m);let vy=2+Math.random()*4;const rx=(Math.random()-.5)*3,rz=(Math.random()-.5)*3,rest=.25+Math.random()*.5;
   anims.push(dt=>{if(m.position.y<=rest)return;vy-=14*dt;m.position.y=Math.max(rest,m.position.y+vy*dt);m.rotation.x+=rx*dt;m.rotation.z+=rz*dt;if(m.position.y<=rest)puff(m.position.clone(),0xcfe0ea,.8,.9,new V3(0,2,0),.5);});}
  const d=Math.hypot(Math.max(0,Math.abs(P.x)-4),Math.max(0,Math.abs(P.z)-DZ));if(d<26&&state==='play')hurt((1-d/26)*110,{x:0,z:0});
  S.col.forEach(v=>{if(on.includes(v))v.fall=true;else v.stop=true;});buildNav();if(state!=='play')return;
  if(!on.length){S.end=1.8;S.why='The bridge went up with nothing on it. The column turned back and the job is lost.';return;}
  S.hold.done=true;say(`Bridge down with ${on.length} ${on.length>1?'vehicles':'vehicle'} on it. Get back to the flare`,5);
  enemies.forEach(e=>hear(e,{x:e.x<0?-9:9,y:0,z:e.z<0?-11.5:11.5},.9));
  let k=0;S.col.forEach(v=>{if(v.stop)for(const a of[-1,1]){const[x,z]=freeSpot(a*7.5,v.z),e=spawn({x,z},k++,true);e.state='search';e.sp=Ppos();e.spT=14;e.spW=0;e.sus=.8;}});};
 return{start:{x:62,y:0,z:122},ex:{x:64,y:0,z:130},alarm:{x:11.7,z:57,dz:1.4},hold:S.hold,beam,wade:9,st:S,win:'The bridge is in the river and the column with it.',
  charges:[[-3.65,6.5,1.6,0],[2.45,0,1.6,0],[-3.65,-6.5,1.6,0]],chargeLabel:'Set charges on the bridge piers',chargeHint:'Press F to set a charge on the pier',
  star3:['Caught two or more vehicles on the span',()=>S.caught>=2],
  objs(){return[[S.hold.done,'Blow the bridge with a vehicle on it (B)']];},
  ctx(){return S.blown||planted<charges.length?null:S.T>SK+1?['Skip wait','KeyN']:['Detonate','KeyB'];},
  marks(){return S.T<=LEAD&&!S.blown?[[0,S.col[0].z,'#f2d04a','t','COLUMN']]:[];},
  onKey(c){if(c==='KeyN'&&!S.blown&&planted===charges.length&&S.T>SK+1){S.T=SK;say(`Skipped ahead. The column is ${SK} seconds from the bridge`,4);tone(520,.06,.12);tone(520,.06,.12,'square',0,.2);return;}
   if(c!=='KeyB'||S.blown)return;if(planted<charges.length)return say('Set all three charges first',2.5);if(S.T>LEAD)return say('Hold the detonator until the column is on the bridge',3);blow();},
  warn(){if(S.blown||(alarm.runner&&alarm.runner.alive)||(alarm.on&&reinfT>0))return'';return S.T>LEAD?`Column reaches the bridge in ${Math.floor(S.T/60)}:${String(Math.floor(S.T%60)).padStart(2,'0')}`+(planted===charges.length?'. Press N to skip the wait':''):planted<charges.length?'Column on the road. Charges are not all set':S.col.some(v=>Math.abs(v.z)<DZ)?'Vehicle on the span. Press B':'Column approaching. Press B when a vehicle is on the span';},
  tick(dt){if(S.end>0){S.end-=dt;if(S.end<=0)return finish(false,S.why);}
   if(!S.rdy&&planted===charges.length){S.rdy=true;if(S.T>SK+1)say('All charges set. Get clear of the bridge, then press N to skip the wait',5);}
   if(Math.abs(P.z)<9&&P.y<.5&&P.moving){S.sp-=dt;if(S.sp<=0){S.sp=P.crouch?.9:.42;puff(new V3(P.x,.45,P.z),0xcfe0ea,.16,.5,null,.3);nz(P.crouch?.025:.07,900,.12,'bandpass');if(!P.crouch)enemies.forEach(e=>hear(e,Ppos(),.3,13));}}
   const tg=enemies[0];
   if(beam.on){if(!SLo.on){beam.on=false;beam.hit=false;sl.intensity=0;cone.visible=false;say('Searchlight out',2.5);}
    else{const trk=tg.alive&&(tg.state==='combat'||tg.sus>.6);let wx,wz;
     if(trk){wx=P.x;wz=P.z;}else{if(tg.alive&&!beam.hit){beam.u+=beam.dir*dt*6/BT;if(beam.u>=1){beam.u=1;beam.dir=-1;}else if(beam.u<=0){beam.u=0;beam.dir=1;}}const q=beamAt(beam.u);wx=q.x;wz=q.z;}
     const dx=wx-beam.x,dz=wz-beam.z,l=Math.hypot(dx,dz),st=Math.min(l,(trk?8:11)*dt);if(l>1e-3&&!(beam.hit&&!trk)){beam.x+=dx/l*st;beam.z+=dz/l*st;}
     const tp=new V3(beam.x,0,beam.z);sl.target.position.copy(tp);cone.lookAt(tp);const L=LP.distanceTo(tp);cone.scale.set(L*.2,L*.2,L);
     beam.ck-=dt;if(beam.ck<=0){beam.ck=.12;beam.hit=Math.hypot(P.x-beam.x,P.z-beam.z)<7&&los(LP,chest());}
     if(tg.alive&&tg.state==='patrol')tg.home=Math.atan2(-(beam.x-tg.x),-(beam.z-tg.z));}}
   if(!S.blown){const o=S.T;S.T-=dt;if(o>120&&S.T<=120)say('Two minutes until the column reaches the bridge',3.5);if(o>60&&S.T<=60)say('One minute. Finish up and get clear',3.5);
    if(o>LEAD&&S.T<=LEAD){say('Headlights on the north road. Press B when a vehicle is on the span',5);tone(520,.06,.12);tone(520,.06,.12,'square',0,.2);}}
   let near=1e9;S.col.forEach((v,k)=>{const g=v.g;
    if(v.fall){if(g.position.y>.75){v.vy-=14*dt;g.position.y=Math.max(.75,g.position.y+v.vy*dt);g.rotation.x+=dt*.5;g.rotation.z+=dt*.35*(k%2?1:-1);if(g.position.y<=.75){for(let i=0;i<5;i++)puff(new V3((Math.random()-.5)*3,.6,v.z+(Math.random()-.5)*4),0xcfe0ea,1,1.1,new V3(0,3,0),.6);nz(.3,400,.6);}}
     else{v.sm-=dt;if(v.sm<=0){v.sm=.4;puff(new V3(g.position.x,1.6,v.z),0x2a2a2a,.6,1.6);}}return;}
    if(!S.blown)v.z=-DZ-7*S.T-k*11;else{v.sp=Math.max(0,v.sp-40*dt);v.z+=v.sp*dt;}
    const a=Math.abs(v.z),sl_=a>A0&&a<A0+RL?(v.z<0?-1:1)*Math.atan(DH/RL):0;g.rotation.x+=(sl_-g.rotation.x)*Math.min(1,dt*4);g.position.set(0,rampY(v.z),v.z);if(v.sp>0)near=Math.min(near,Math.hypot(P.x,P.z-v.z));});
   S.et-=dt;if(S.et<=0&&near<260){S.et=.22;nz(.16*att(near,70)+.008,75,.3);}
   if(!S.blown&&S.col.every(v=>v.z>DZ+1))return finish(false,planted<charges.length?'The column crossed before the charges were set.':'The column crossed the bridge while you held the detonator.');},
  spawns:[{x:TW.x,z:TW.z,y:8.2,yaw:Math.PI/2,range:90,gun:0},{path:[[-2,-13,DH],[-2,13,DH]],speed:1.3},{path:[[2,13,DH],[2,-13,DH]],speed:1.3},
   {path:PATHS[0]},{path:PATHS[1]},{x:6.6,z:54.4,yaw:Math.PI},{path:PATHS[2]},{x:-6.6,z:-54.4,yaw:0},{path:PATHS[3]},{x:-36.4,z:38.6,yaw:Math.PI/2},{path:PATHS[4]},{path:PATHS[5]},{path:PATHS[6]},{x:31,z:-22.4,yaw:Math.PI},{path:PATHS[7]}],
  host:[],crates:[[57.5,119,0],[72,26,0]],reinf:[0,-150]};}
const MISSIONS=[
 {name:'Quiet Harvest',wet:0,tag:'Walled compound, midday',par:360,amb:[350,.05],build:buildCompound,grade:'saturate(1.2) contrast(1.06) brightness(1.02)',brief:'A militia cell holds three aid workers in a compound below the ridge. Kill the commander in the red beret, free the hostages, and return to the flare.',env:{top:0x3f93e0,cloud:0xffffff,dust:0xe9d3a6,sky:0xf0d9b0,fog:[140,460],hemi:[0xe6eeff,0x8a6a44,.66],sun:[0xffdfa6,1.02,-90,110,70]}},
 {name:'Lamplight',wet:.1,tag:'Supply camp, night',par:420,amb:[250,.03],night:true,build:buildCamp,grade:'saturate(1.16) contrast(1.08)',cloth:0x4a4a40,brief:'A supply camp at night. Guards see poorly in the dark, but stand under a lamp and you are as visible as by day. Lamps can be shot out. Plant charges on three caches and leave.',env:{top:0x03061a,cloud:0,dust:0x8f9bb0,sky:0x0d1730,fog:[70,300],hemi:[0x7594d6,0x1a1c26,.5],sun:[0xb4c8ff,.46,-60,120,40]}},
 {name:'Narrow Road',wet:0,tag:'Canyon convoy, dusk',par:330,amb:[600,.07],build:buildCanyon,war:true,grade:'saturate(1.22) contrast(1.06)',brief:'Three vehicles will come through the canyon heading east. Stop them by killing a driver or putting two rifle rounds into a vehicle. The officer in the rear jeep will run for it. Two prisoners ride in the truck.',env:{top:0x473d7c,cloud:0xffb48c,dust:0xf0b890,sky:0xf0a070,fog:[130,440],hemi:[0xffd0b4,0x4c3644,.62],sun:[0xffa25c,.95,-120,60,30]}},
 {name:'High Ground',wet:.05,tag:'Old town, morning',par:480,amb:[300,.035],build:buildTown,grade:'saturate(1.18) contrast(1.05) brightness(1.02)',cloth:0x35383d,brief:'Two lieutenants are in the old town, one on a rooftop and one in the market. Watch for marksmen on the roofs. Outside stairs lead up most buildings. Kill both, free two captives, return to your roof.',env:{top:0x3f86d6,cloud:0xffffff,dust:0xe6dcc4,sky:0xd4e6f0,fog:[160,500],hemi:[0xe2edff,0x8a7458,.66],sun:[0xffeabc,1,80,120,60]}},
 {name:'Counter-Sniper',tag:'Ruined village, overcast',par:180,amb:[420,.05],build:buildVillage,grade:'saturate(.96) contrast(1.1)',brief:'One marksman is hunting you through the ruins, and he is the only objective. He rises from a rooftop to aim, and his scope glints when he does. Stay behind walls, keep moving when he has you sighted, and shoot him while he is up. After each shot he changes position.',env:{top:0x6f7f8c,cloud:0xc9cccf,dust:0xbdb8ac,sky:0xb0b8b8,fog:[110,400],hemi:[0xdde6ee,0x646058,.86],sun:[0xf2ecd8,.5,-60,120,80]}},
 {name:'Dead Calm',tag:'Harbour, dawn',par:330,amb:[300,.045],build:buildHarbour,grade:'saturate(1.2) contrast(1.05)',cloth:0x3f4a55,brief:'A smuggler is aboard the cargo boat, which sails in five minutes. A wall of containers hides the deck from your start, and he spends part of the time inside the wheelhouse. Work forward to the tall stack in the yard or to the quay, then shoot him or sink the boat with two charges. Free the two captives held among the containers and leave by the west gate. Once he is down, every guard on the quay comes looking for you.',env:{top:0x3c5c9c,cloud:0xffc4a8,dust:0xd8c8b8,sky:0xf6c098,fog:[130,440],hemi:[0xffe2cc,0x465868,.6],sun:[0xffb878,.92,150,42,-60]}},
 {name:'Blackout',wet:.45,tag:'Refinery, night',par:540,amb:[220,.035],night:true,build:buildRefinery,grade:'saturate(1.1) contrast(1.1)',cloth:0x3f4448,brief:'Photograph three sets of documents left on desks inside the refinery, and leave nobody dead. Any guard killed fails the mission. Knock guards out from close up with E, or use the pistol, which fires sleep darts here: one dart drops a man. You start by the rocks outside the south-west corner. Broken walls and long grass lead up the west side to a cut in the fence, in the dark between two floodlights. Shoot the green generator by the south fence and the floodlights go out until backup power starts. Sleeping guards can still be found. If the alarm sounds before you have all three, the papers are burned and the job is lost, so stop the runner with a dart or shoot the alarm box.',env:{top:0x020410,cloud:0,dust:0x8f9bb0,sky:0x0b1220,fog:[70,300],hemi:[0x7594d6,0x1c1e26,.46],sun:[0xb4c8ff,.42,60,120,60]}},
 {name:'Overwatch',tag:'Mountain pass, snow',par:400,amb:[500,.07],snow:true,build:buildPass,grade:'saturate(1.08) contrast(1.08) brightness(1.03)',cloth:0x3a3d42,brief:'Four of your people are crossing the valley on foot and you cover them from the ridge. Attackers come at them in five waves from the trees and rocks. The team slows to a crawl while anyone is shooting at them, so every man you drop gets them moving again. From the second wave an enemy marksman hunts you as well: watch for the glint, and crouch behind the sandbags when he has you sighted. Lose three of the team and it is over. Do not hit your own.',env:{top:0x7b9cc0,cloud:0xf2f5f8,dust:0xffffff,sky:0xdde7f0,fog:[90,380],hemi:[0xeef4ff,0x8fa2bc,.9],sun:[0xfff0d8,.62,-80,90,90]}},
 {name:'Last Stand',wet:0,tag:'Hilltop outpost, sunset',par:300,amb:[520,.06],build:buildOutpost,war:true,grade:'saturate(1.22) contrast(1.07)',cloth:0x37343b,brief:'You hold a hilltop outpost alone for four minutes. Eight waves come at it from every side: some hang back and shoot, others rush the four ramps. Sandbags line the rim, so crouch behind them and stand to fire. The taller sack nests at the four corners cover you even while you stand and aim. From the second minute a mortar ranges in on you, and a red ring shows where the round will land. The two supply crates refill every minute. When the helicopter lands on the pad, get aboard.',env:{top:0x3b3a6a,cloud:0xff9a6a,dust:0xf0b080,sky:0xe8905a,fog:[120,420],hemi:[0xffc9a0,0x5a3a30,.64],sun:[0xff9a50,.85,-140,38,-40]}},
 {name:'The Bridge',wet:.6,tag:'River crossing, night',par:420,amb:[240,.035],night:true,build:buildBridge,grade:'saturate(1.16) contrast(1.08)',cloth:0x3c4238,brief:'An armoured column will reach the river bridge in five minutes. Wade under the bridge and set a charge on each of the three piers, then get clear and wait. When a vehicle is on the span, press B. Blow it with nothing on it, or let the column cross, and the job is lost. A searchlight on the tower by the south bank sweeps the river, and it can be shot out. Wading upright makes noise; crouch to wade quietly. Once all three charges are set, N skips the wait to the last fifteen seconds. After the blast, get back to the flare.',env:{top:0x02040a,cloud:0,dust:0x8f9bb0,sky:0x0b1420,fog:[70,300],hemi:[0x7f96c8,0x1c2420,.5],sun:[0xa9c0ff,.42,80,110,-50]}}];
const TRAIN=MISSIONS.length,HOLDI=TRAIN+1;
MISSIONS.push({name:'The Range',wet:0,tag:'Training course',par:300,amb:[350,.04],build:buildRange,train:true,grade:'saturate(1.18) contrast(1.05) brightness(1.02)',brief:'A short course on the firing range. It walks you through moving, sliding, climbing, the scope, bullet drop, steadying your aim, marking guards, stones, takedowns, the alarm box, supplies and medkits. Nothing here shoots back.',env:MISSIONS[0].env},
 {name:'Holdout',wet:0,tag:'Endless survival',par:600,amb:[520,.06],build:buildOutpost,endless:true,war:true,grade:MISSIONS[8].grade,cloth:MISSIONS[8].cloth,brief:'The outpost again, but no helicopter is coming. Waves keep arriving, larger and better shots each time, until you fall. The crates refill every minute and the mortar keeps ranging in. Your score is the waves you outlast and the men you drop.',env:MISSIONS[8].env});
[[1,{gap:1,heavy:1}],[2,{heavy:1}],[3,{mark:1,spot:1}],[5,{heavy:1,gap:1,spot:1}],[6,{spot:1}],[9,{heavy:1,gap:1}]].forEach(([i,t])=>MISSIONS[i].ty=t);MISSIONS[2].wx=MISSIONS[HOLDI].wx='storm';MISSIONS[6].wx=MISSIONS[9].wx='rain';MISSIONS[7].wnd=2.4;MISSIONS[3].wnd=-1.5;
MISSIONS.push({name:'Crosswind',wet:.04,tag:'Mountain airstrip, late afternoon',par:300,amb:[430,.06],build:buildStrip,wnd:4.5,grade:MISSIONS[3].grade,brief:'The Broker walks from the hut to his plane in two and a half minutes, and it is over two hundred metres from the ridge with a hard crosswind. Use the wind marks in the scope, or work closer through the rocks. A marksman watches from the tower and a spotter from the hangar roof. They cannot see you on the ridge, but they see a long way once you come down. You may kill guards. If one spots you, or a body is found and a runner reaches the alarm box, the Broker is rushed out: you get a warning, a few seconds to find the hut door, his run, and a pause while he climbs aboard. Shoot the runner or the alarm box to keep it quiet. Press N to skip the wait.',env:MISSIONS[3].env},
 {name:'Brownout',wet:0,tag:'Village in a dust storm, dusk',par:420,amb:[520,.07],build:buildDust,wx:'storm',grade:MISSIONS[2].grade,brief:'Three villagers are held in walled yards around a settlement, each with a guard, and an armoured man holds the square. Dust fronts roll through every minute or so: nobody sees far in them, so move while they last and hold still when they clear.',env:MISSIONS[2].env});
MISSIONS.push({name:'Gauntlet',wet:.05,tag:'Market street, afternoon',par:310,amb:[480,.07],build:buildRun,war:true,grade:'saturate(1.2) contrast(1.1)',cloth:0x3a3d42,brief:'No stealth on this one. You start at the south end of a market street with your close gun in your hands, and the square where the helicopter lands is three hundred metres north. Gunmen hold every block and more come out of the alleys. A mortar barrage walks up the street behind you, so stay ahead of it. If it catches you, a red ring shows where the next round will land: keep moving. Barricades and low roofs can be climbed with two presses of jump. Every man you drop gives a little health back, and there is a supply crate at each crossroads. At the square, hold until the helicopter is down, then get aboard.',env:{top:0x5f7c9c,cloud:0xf0d8b8,dust:0xd8c8a8,sky:0xdcc29a,fog:[70,290],hemi:[0xffe2bc,0x5a4a3c,.72],sun:[0xffc888,.98,-95,52,40]}});
MISSIONS.push({name:'Roofline',wet:.1,tag:'Old quarter, night',par:420,amb:[260,.03],night:true,build:buildRoofs,grade:'saturate(1.16) contrast(1.1)',cloth:0x3c3e44,brief:'A raid across the roofs. Three relay masts stand on rooftops in the old quarter, each marked on your screen. Get up off the street by a bin, a low roof or an outside stair, then cross from roof to roof: jump the alley and press jump again to catch the far edge. Guards hold the roofs and patrol the alleys, and they see badly in the dark unless you stand under a lamp. Once the first charge is set, or the first shot is heard, more come in from the street and up the roof stairs. When all three charges are set the helicopter comes to the north roof.',env:{top:0x03061a,cloud:0,dust:0x8f9bb0,sky:0x0d1730,fog:[70,300],hemi:[0x7594d6,0x1a1c26,.52],sun:[0xb4c8ff,.48,-60,120,40]}});
MISSIONS.push({name:'Border Run',wet:0,tag:'Desert highway, dusk',par:215,amb:[420,.08],build:buildChase,moving:true,grade:'saturate(1.25) contrast(1.1)',cloth:0x3a3d42,brief:'You are in the back of the truck and your partner is driving for the border, five kilometres out. They are coming after you on bikes, in cars and by helicopter. You cannot leave the truck bed: turn, aim and shoot. A car stops when its driver is hit or its engine is shot out, a bike when the rider goes down, a helicopter when it has taken enough fire or lost its door gunner. Cars that draw level will ram, and the truck can only take so much. Crouch behind the tailgate to make yourself a smaller target. There is an ammunition crate in the bed, so you will not run dry.',env:{top:0x5a5f8a,cloud:0xffc9a0,dust:0xd9b58a,sky:0xf0b888,fog:[80,300],hemi:[0xffd6b0,0x5a4a3c,.7],sun:[0xff9a5a,.95,-110,34,-40]}});
MISSIONS.push({name:'Cut Off',wet:0,tag:'Open desert, afternoon',par:200,amb:[380,.07],build:buildPursuit,cloth:0x4a4438,brief:'A courier is driving the network ledger to a helicopter at the far end of the desert track, with two outriders on bikes. You have a jeep and a motorbike by the camp: walk up to one and press F. Drive with the movement keys and keep aiming with the mouse. Stop the car any way you like: ram it, shoot it until it quits, or put a round through the driver. You can also get ahead of him, get out and use the rifle. When the car stops, take the case and bring it back to the flare. The bike is faster and turns tighter; the jeep hits harder and shrugs off a crash. There are pickets along the track.',env:{top:0x5f8fc4,cloud:0xfff4e4,dust:0xd8c09a,sky:0xe9d6b4,fog:[110,340],hemi:[0xfff0d8,0x6a5a44,.66],sun:[0xfff0d0,.82,70,90,50]}});
MISSIONS.push({name:'Cable Station',tag:'Listening post, snow',par:420,amb:[480,.06],snow:true,build:buildStation,ty:{spot:1},grade:'saturate(1.08) contrast(1.08) brightness(1.03)',cloth:0xcfd5da,brief:'The ledger names a listening post in an old cable-car station above the snowline. Set charges on its two dishes and on the generator. Three cameras watch the gates and the yard: each sweeps slowly, shows a faint red cone, and raises the alarm if it holds you for more than a second. Stay out of the cones or shoot the cameras out. The drone (4) will show you where everything is before you go in.',env:{top:0x7b9cc0,cloud:0xf2f5f8,dust:0xffffff,sky:0xdde7f0,fog:[90,380],hemi:[0xeef4ff,0x8fa2bc,.9],sun:[0xfff0d8,.62,-80,90,90]}},
 {name:'Black Ice',tag:'Frozen lake, night',par:420,amb:[260,.03],night:true,snow:true,build:buildIce,grade:'saturate(1.1) contrast(1.1)',cloth:0x9aa4ae,brief:'Two lieutenants are meeting on a frozen lake at night, each by a fire at his own hut, with patrols walking the ice between them. There is almost no light. Night vision (X) shows you the lake, and the thermal scope (Z) makes every guard glow through the rifle sight. Guards see poorly in the dark unless you stand near a fire or a lamp.',env:{top:0x03061a,cloud:0,dust:0x9fb0c8,sky:0x0d1730,fog:[70,300],hemi:[0x7594d6,0x1a1c26,.42],sun:[0xb4c8ff,.4,-60,120,40]}},
 {name:'Powder Keg',tag:'Fuel depot, snow',par:300,amb:[480,.06],snow:true,build:buildDepot,ty:{heavy:2},grade:'saturate(1.08) contrast(1.08) brightness(1.03)',cloth:0xcfd5da,brief:'Their trucks run on three fuel dumps in the valley below you. Each dump is a tank with a row of drums beside it. A rifle round sets a drum off at once and the drums next to it follow; a lighter round only starts it burning. When every drum at a dump has gone, the tank goes too. Destroy all three and get back to the flare. It can be done with three rounds.',env:{top:0x7b9cc0,cloud:0xf2f5f8,dust:0xffffff,sky:0xdde7f0,fog:[90,380],hemi:[0xeef4ff,0x8fa2bc,.9],sun:[0xfff0d8,.62,-80,90,90]}},
 {name:'Snowline',tag:'Mountain road, snow',par:300,amb:[480,.06],snow:true,build:buildSnowline,grade:'saturate(1.08) contrast(1.08) brightness(1.03)',cloth:0xcfd5da,brief:'Two of your people are held in a camp at the top of the mountain road, three hundred metres up from where you stand. There is a jeep and a motorbike here (F to get in). Two roadblocks of crates close the road: break the crates with rifle fire or a grenade, thread the gaps on the bike, or leave the road and go round through the trees. A camera watches the second block. Free both captives and bring them back down to the flare.',env:{top:0x7b9cc0,cloud:0xf2f5f8,dust:0xffffff,sky:0xdde7f0,fog:[90,380],hemi:[0xeef4ff,0x8fa2bc,.9],sun:[0xfff0d8,.62,-80,90,90]}},
 {name:'Avalanche',tag:'High pass, dusk',par:150,amb:[520,.08],snow:true,build:buildAvalanche,grade:'saturate(1.12) contrast(1.1)',cloth:0xcfd5da,brief:'Everything they have left is climbing the pass toward you. Three charges are already set in the cliff across the valley, but they only arm once the whole column is inside the pass. Hold the hill until then: the worn path is their only way up, so put tripwires (5) on it. When the charges turn red, shoot all three with the rifle. They are about a hundred and sixty metres out, so range the scope and watch the wind.',env:{top:0x4a5a8a,cloud:0xffd9c0,dust:0xffffff,sky:0xe8c8b8,fog:[90,380],hemi:[0xffe6d8,0x7a8aa8,.8],sun:[0xffb07a,.7,-110,40,60]}});
// ---------- Glint: a duel across a ruined mill town ----------
// One marksman works the row of houses on the far side. He walks from window to window on both floors, so he can be caught
// crossing a gap. He stands dummies with a steady glint in windows he is not using. And he finds the player by scope flash,
// by muzzle flash, or by movement in the open. Shooting a dummy tells him where the shot came from.
function mkDecoy(){const g=new THREE.Group();g.userData.dyn=1;const L=[[BV(.05,1.5,.05,.01),at4(0,.75,0)],[BV(.5,.07,.08,.01),at4(0,1.36,0)]];deco(L,M(0x5a4630,'wood'),0,0,0,0,g);
 const j=new THREE.Mesh(BV(.46,.5,.2,.04),M(0x4a463c));j.position.y=1.12;g.add(j);const hd=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),M(0xb9a27c));hd.position.y=1.62;g.add(hd);
 const hm=new THREE.Mesh(new THREE.SphereGeometry(.2,10,6,0,Math.PI*2,0,Math.PI/2),M(0x2a2a24));hm.position.y=1.66;g.add(hm);
 const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));g.add(gl);
 const hit=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),hitMat),o={g,gl,hit,down:false};hit.userData.decoy=o;hit.position.y=1.55;g.add(hit);solids.push(hit);g.visible=false;world.add(g);return o;}
function decoyHit(o,pt){if(o.down)return;o.down=true;o.g.rotation.z=.7;o.gl.visible=false;puff(pt,0xb9a27c,.3);hitSnd(4,att(Math.hypot(pt.x-P.x,pt.z-P.z),70),pt);say('A dummy. He marked the shot',3);
 const e=enemies.find(q=>q.stalk&&q.alive);if(e){e.conf=1;e.fast=1;}}
function stalkDecoys(e){const N=CFG.nests,free=N.map((n,i)=>i).filter(i=>i!==e.nest&&Math.hypot(N[i].x-N[e.nest].x,N[i].z-N[e.nest].z)>8);
 CFG.decoys.forEach(o=>{const k=free.splice(Math.random()*free.length|0,1)[0],n=N[k];o.down=false;o.g.rotation.z=0;o.g.position.set(n.x,n.y,n.z+.25);o.g.visible=true;o.gl.visible=true;o.gl.position.set(0,1.5,.5);});}
function stalkMove(e){const N=CFG.nests,c=N.map((n,i)=>i).filter(i=>i!==e.nest&&!CFG.decoys.some(o=>!o.down&&Math.abs(o.g.position.x-N[i].x)<.1&&Math.abs(o.g.position.y-N[i].y)<.1)),far=c.filter(i=>Math.abs(N[i].x-e.x)>10),pool=far.length&&Math.random()<.7?far:c;
 e.nest=pool[Math.random()*pool.length|0];e.dm='move';e.mv=0;e.mck=0;e.mx=e.x;e.mz=e.z;e.route=null;e.hidden=false;e.g.visible=true;e.conf*=.5;}
function updStalk(e,dt){const N=CFG.nests,pc=chest(),eye=new V3(e.x,e.y+1.55,e.z),d=dist(e,P),A=CFG.aim/DF.fire;if(e.ping>0)e.ping-=dt;e.inSight=false;
 if(e.dm===undefined){e.nest=N.findIndex(n=>n.x===e.x&&n.z===e.z&&n.y===e.y);e.dm='watch';e.t2=8;e.gl=0;e.conf=0;e.mv=0;stalkDecoys(e);}
 const see=!P.safe&&!inBush()&&los(eye,pc);
 // what gives the player away: a scope held on him, a muzzle flash, or moving upright in the open
 {const tx=e.x-P.x,ty=e.y-P.y,tz=e.z-P.z,tl=Math.hypot(tx,ty,tz)||1,cp=Math.cos(P.pitch),fc=(tx*-Math.sin(P.yaw)*cp+ty*Math.sin(P.pitch)+tz*-Math.cos(P.yaw)*cp)/tl;
  if(see&&P.scoped&&fc>.9)e.gl+=dt;else e.gl=Math.max(0,e.gl-dt*2);
  if(e.gl>1.2&&e.conf<1){e.conf=1;e.fast=1;if(tNow-(e.told||-99)>14){e.told=tNow;say('He caught your scope flash',2.5);}}
  if(see&&tNow-(P.shotAt||-9)<.5&&!(P.w===0&&KIT.sup)){e.conf=1;e.fast=1;}
  if(see&&P.moving>1.5&&!P.crouch)e.conf=Math.min(1,e.conf+dt*(P.moving>6?.9:.45));else if(!see)e.conf=Math.max(0,e.conf-dt*.25);}
 if(d<12&&Math.abs(e.y-P.y)<4&&!P.safe){e.hidden=false;e.g.visible=true;e.crT=0;e.dm='close';turnTo(e,P.x,P.z,dt*6);e.fireT-=dt;if(e.fireT<=0&&los(eye,pc)){e.fireT=1.1/DF.fire;enemyFire(e);}}
 else if(e.dm==='close'){e.dm='watch';e.t2=3;}
 else if(e.dm==='move'){e.crT=0;e.mv+=dt;e.mck+=dt;const n=N[e.nest];let done=navTo(e,n,4.3,dt)&&Math.abs(e.y-n.y)<.5;
  // if the way is shut he is given the place anyway, as the old marksman was
  if(e.mck>4){if(Math.hypot(e.x-e.mx,e.z-e.mz)<1.2)done=true;e.mck=0;e.mx=e.x;e.mz=e.z;}
  if(done||e.mv>40){e.x=n.x;e.y=n.y;e.z=n.z;e.px=e.x;e.pz=e.z;e.route=null;e.yaw=Math.PI;e.dm='settle';e.t2=.7+Math.random();e.hidden=true;e.g.visible=false;stalkDecoys(e);}}
 else if(e.dm==='settle'){e.crT=1;e.t2-=dt;if(e.t2<=0){e.dm='watch';e.t2=7+Math.random()*6;e.hidden=false;e.g.visible=true;}}
 else if(e.dm==='watch'){e.crT=0;e.yaw+=wrap(Math.PI+Math.sin(tNow*.5+e.ph)*.5-e.yaw)*Math.min(1,dt*3);e.t2-=dt;
  if(see&&e.conf>=1){e.dm='aim';e.t2=A*(e.fast?.6:1);e.fast=0;e.ax=P.x;e.az=P.z;}else if(e.t2<=0)stalkMove(e);}
 else if(e.dm==='aim'){e.crT=0;turnTo(e,P.x,P.z,dt*6);e.t2-=dt;e.inSight=see&&e.t2<A*.5;
  if(e.t2<=0){if(see){duelShot(e);e.dm='duck';e.t2=.5;e.hidden=true;e.g.visible=false;}else if(e.t2<-1.5){e.dm='watch';e.t2=2+Math.random()*2;e.conf=.5;}}}
 else if(e.dm==='duck'){e.crT=1;e.t2-=dt;if(e.t2<=0)stalkMove(e);}
 // a round that comes close sends him down and on to another window
 if(e.duck>0){e.duck=0;if(e.dm==='watch'||e.dm==='aim'){e.dm='duck';e.t2=.4;e.hidden=true;e.g.visible=false;}}
 e.cr+=(e.crT-e.cr)*Math.min(1,dt*9);{const d2=Math.hypot(e.x-e.px,e.z-e.pz),sp=dt>0?d2/dt:0;e.px=e.x;e.pz=e.z;e.wp+=d2*4.2/(1+sp*.12);e.amp+=((d2>1e-4?Math.min(.85,.3+sp*.09):0)-e.amp)*Math.min(1,dt*10);}
 pose(e.h,e.wp,e.amp,e.cr);e.h.gun.rotation.x=e.dm==='aim'?Math.atan2(pc.y-eye.y,d)*.9:e.dm==='move'?-.4:-.2;e.h.gun.rotation.y=e.dm==='move'?.4:0;place(e);
 // his own scope: a steady flash while he aims, a passing one now and then while he searches
 const g=e.glint,on=!e.hidden&&(e.dm==='aim'||(e.dm==='watch'&&Math.sin(tNow*1.3+e.ph)>.45));g.visible=on;if(on){g.position.copy(eye).addScaledVector(pc.clone().sub(eye).normalize(),.6);g.scale.setScalar(Math.max(.35,camera.position.distanceTo(g.position)*.011*camera.fov/70)*(e.dm==='aim'?.8+Math.sin(tNow*17)*.2:.55));}
 for(const o of CFG.decoys)if(o.gl.visible)o.gl.scale.setScalar(Math.max(.3,camera.position.distanceTo(o.g.position)*.009*camera.fov/70));}
function buildMill(){terrain(0x8f8672);mist(-80,80,-40,40,10,0xd8b89a,.08,1);const PL=[0xa89f8c,0x9c9382,0xb0a692,0x958c7c],posts=[];
 for(const[bx,bz,c]of[[-48,-52,0],[-16,-57,1],[16,-52,2],[48,-57,3]]){building(bx,bz,12,6,11,PL[c],0);for(const s of[-1,1])for(const y of[0,3.1])posts.push({x:bx+s*3,y,z:bz+4.45});}
 for(const[bx,bz,c]of[[-34,58,1],[0,62,0],[34,58,2]])building(bx,bz,12,6,11,PL[c],0);
 ruin(-22,44,9,2.4);ruin(18,46,8,2.2);ruin(-54,40,8,1.3,'z');ruin(54,42,9,2.5);ruin(0,30,10,1.25);ruin(-30,18,8,2.4);ruin(30,14,8,1.3);ruin(-8,2,7,2.4,'z');ruin(12,-8,8,1.25);ruin(-40,-14,9,2.3);ruin(40,-18,8,2.4,'z');ruin(-4,-30,10,1.3);ruin(-64,-30,8,2.4);ruin(64,-34,8,1.3);
 box(0,1.1,76,16,2.2,.5,PL[2],{nav:true,t:'plaster'});box(-17,.6,50,5,1.2,.6,0x8a7d5e,{nav:true});box(17,.6,50,5,1.2,.6,0x8a7d5e,{nav:true});
 // the mill: a brick stack and a shed behind his row, and what is left of the yard
 box(0,9,-86,3,18,3,0x7a5a4a,{t:'brick'});box(0,18.4,-86,3.6,.8,3.6,0x5a4438,{solid:false,t:'brick'});box(-30,3,-84,22,6,10,0x6a6458,{nav:true,t:'ribs'});box(34,2.5,-86,16,5,9,0x6f6a5c,{nav:true,t:'brick'});
 for(const[x,z]of[[-12,22],[24,30],[-44,26],[46,6],[6,-18],[-26,-4],[58,-6],[-60,4],[-12,38],[36,-36],[-34,-36]])deadTree(x,z);
 for(let i=0;i<22;i++){const x=(rnd()*2-1)*72,z=-40+rnd()*86;if(!blocked(x,z,0,2))rock(x,z,.6+rnd()*1.1,rnd()<.5?0x8a857a:0x7a756c);}
 mkVehicle('truck',-10,0x4a463c,12,true);mkVehicle('jeep',26,0x44403a,-22,true);crateStack(-36,34,0);crateStack(40,30,3);crateStack(8,-34,2);barrel(-20,43,0x4a4a44);barrel(19.5,45,0x5a3a30);barrel(-3,29,0x4a4a44);
 grass(-48,10,4.5,0x8a8a62);grass(22,2,4.5,0x8a8a62);grass(-10,-14,4,0x8a8a62);grass(52,24,4,0x8a8a62);grass(-28,32,4,0x8a8a62);birds(5);scrub(0x6f6f55,36);
 const decoys=[mkDecoy(),mkDecoy(),mkDecoy()];
 return{start:{x:0,y:0,z:79},ex:{x:0,y:0,z:79},noExfil:true,nests:posts,decoys,aim:2.6,safeT:6,kill:'Kill the marksman',win:'The marksman is down.',star2:['Never hit',()=>!stats.hurt],
  spawns:[{x:posts[5].x,y:posts[5].y,z:posts[5].z,yaw:Math.PI,target:true,duel:true,stalk:true,gun:0}],host:[],crates:[[5,80,0]],reinf:[0,-100]};}
MISSIONS.push({name:'Glint',tag:'Mill town, dusk',par:240,amb:[420,.05],build:buildMill,grade:'saturate(1.14) contrast(1.08)',cloth:0x4a463c,brief:'One marksman holds the row of houses across the yard, and he is the only objective. He works from the windows on both floors and walks between them, so watch the gaps. A steady glint in a window is a dummy: shoot one and he knows where you are. His own scope flashes as he searches and holds bright when he aims. Yours gives you away too. Keep the scope on him for more than a second and he sees it. Go into the houses on your side, use the windows upstairs, look in short glances, and move after every shot.',env:{top:0x3d4a78,cloud:0xf0b090,dust:0xd8b08a,sky:0xe8a878,fog:[150,520],hemi:[0xf2d6c0,0x4a4048,.7],sun:[0xffb070,.95,-110,60,60]}});
MISSIONS[23].story='A second rifle has been hired, and this one does not sit still. He is waiting in a mill town, in houses much like the ones you will be using.';MISSIONS[23].after='His rifle had a mirror taped under the barrel, and a notebook of every window you used.';
// The two one-against-one duels (4 and 23) are retired: they are in no list, but they keep their numbers so saved results
// still line up, and any stars earned on them still count.
const ORDER=[0,1,2,3,5,6,7,8,9,12,13,14,15,17,16,18,19,20,21,22],RETIRED=[4,23];
const MODS=[['Light pack','less ammunition and no medkits',d=>{d.ammo*=.6;d.med=0;}],['Sharp eyes','guards see further and notice you faster',d=>{d.see*=1.2;d.rate*=1.35;}],['Marksmen','guards shoot straighter',d=>{d.acc*=1.35;}],['Glass jaw','you have 60 health',d=>{d.hp=60;}],['Quick triggers','guards fire faster',d=>{d.fire*=1.4;}],['Heavy rounds','every hit hurts more',d=>{d.dmg*=1.4;}],['Full alert','six reinforcements answer the alarm',d=>{d.reinf=6;}],['Dust front','a sandstorm rolls through in waves',d=>{d.wx='storm';}],['Downpour','rain shortens sight and covers your footsteps',d=>{d.wx='rain';}]];
const DAILY=(()=>{const t=new Date(),key=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;let h=2166136261;for(const c of key){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}
 const a=(h>>>8)%MODS.length;let b=(h>>>16)%(MODS.length-1);if(b>=a)b++;let label=key;try{label=t.toLocaleDateString(undefined,{day:'numeric',month:'short'});}catch(e){}return{key,mi:[0,1,2,3,5,6,7,8,9][h%9],mods:[MODS[a],MODS[b]],label};})();
let dailyOn=false,scores={};try{scores=JSON.parse(localStorage.getItem('dustline-score1')||'{}')||{};}catch(e){scores={};}

const RANKS=[['Private',0],['Lance Corporal',2500],['Corporal',6000],['Sergeant',11000],['Staff Sergeant',17000],['Lieutenant',25000],['Captain',35000]],
 GEAR=[{k:'pack',n:'Field pack',d:'One more medkit, one more grenade and a spare magazine for each weapon',r:1},{k:'sup',n:'Suppressor',d:'The long rifle is far quieter and shows no flash, but the round flies a little slower',r:2},{k:'scope',n:'Match scope',d:'16x zoom on the long rifle and a steadier hold',r:3},{k:'vest',n:'Plate vest',d:'A quarter more health',r:4},{k:'comp',n:'Ballistic computer',d:'A ring in the rifle scope shows where the round will land at the ranged distance',r:5}];
const career=()=>{let t=0;for(let i=0;i<MISSIONS.length;i++){let b=0;for(let d=0;d<3;d++)b=Math.max(b,scores[i+'-'+d]||0);if(i===HOLDI)b=Math.min(b,6000);t+=Math.max(b,(best[i]||0)*500);}return t;},
 rankOf=c=>{let r=0;RANKS.forEach((q,i)=>{if(c>=q[1])r=i;});return r;},kitOn=k=>(SET.gearAll||rankOf(career())>=GEAR.find(q=>q.k===k).r)&&(SET.kit||{})[k]!==0,
 isOpen=i=>{if(!SET.lock||i===TRAIN)return true;if(i===HOLDI)return(best[8]||0)>0;const p=ORDER.indexOf(i);return p<=0||(best[ORDER[p-1]]||0)>0||ORDER.slice(p).some(q=>(best[q]||0)>0);};
let KIT={},STOK=false;try{localStorage.setItem('dustline-t','1');STOK=localStorage.getItem('dustline-t')==='1';}catch(e){STOK=false;}
[['Three aid workers went into a grain compound to ask why the grain had stopped moving. A militia commander took them, and his radio logs name a buyer nobody has seen: the Broker.','The hostages are out. The commander kept a ledger, and it lists a night camp that feeds every cell along the Dustline.'],
 ['The ledger points to a supply camp that only works after dark. Burn its three caches and the cells along the Dustline go hungry.','The caches are gone. A manifest in the ashes shows what was meant to replace them: a convoy, due through the canyon at dusk.'],
 ['The replacement convoy runs the canyon at dusk, with two prisoners in the truck and the paymaster of the Broker in the rear jeep. Dust fronts are forecast, and they will hide you as well as them.','The paymaster carried a list of names. Two of them are lieutenants living openly in the old town.'],
 ['Two lieutenants run the business of the Broker from the old town, with a marksman and a spotter on the roofs. Take both men and bring out the captives they hold.','With his lieutenants gone, the Broker has hired someone to deal with you. You will not have to look for him.'],
 ['The hired marksman has followed you into a ruined village. Only one of you walks out.','His rifle case held a harbour pass for a cargo boat, stamped for dawn. That is how the goods reach the coast.'],
 ['The smuggler sails at dawn with the cargo of the whole season. Stop the man or the boat, and get the two captives out from among the containers.','The papers on the boat name a refinery as the bank of the Broker. The proof sits in three files on three desks.'],
 ['The people working the refinery are not his men, so nobody dies tonight. Photograph the three files in the rain and leave no trace.','The files show his last move: an armoured column to retake the valley. Your own people are already walking out through the pass with the proof.'],
 ['Your team is crossing the mountain pass with the files, and his men are waiting in the trees. Cover them across.','The team is through. The Broker now knows where your outpost is, and he is sending everyone he has left.'],
 ['They are coming for the outpost from every side, and the helicopter is four minutes out. Hold the hill.','The hill held. One thing remains: the armoured column, and the only bridge it can use.'],
 ['The Broker rides with the column tonight. Drop the bridge under it and the Dustline is finished.','The bridge is in the river and the column with it. But his car was empty: the Broker was never on the road.']].forEach(([a,b],i)=>{MISSIONS[i].story=a;MISSIONS[i].after=b;});
MISSIONS[12].story='The Broker is flying out from a mountain airstrip before the weather closes it. You have one ridge, a hard crosswind and the time it takes him to walk to the plane.';MISSIONS[12].after='The Broker is down. What is left of his militia has scattered into the dust, and it has taken three villagers with it.';
MISSIONS[13].story='The last of his men are holding three villagers in a settlement swallowed by a dust storm. Bring them out, and the Dustline is closed for good.';MISSIONS[13].after='The villagers are home. The Dustline is closed.';MISSIONS[14].story='One loose end. The ledger from the plane names everyone who paid the Broker, and they have sealed the market quarter to get it back. The helicopter can only land in the square at the far end of the street.';MISSIONS[14].after='The ledger is in the air with you. By morning everyone named in it will know.';MISSIONS[15].story='The names in the ledger still talk to each other, through three relay masts on the roofs of the old quarter. Cut the masts and the whole network goes deaf.';MISSIONS[15].after='The masts are down. Nobody on that network is hearing anything tonight.';MISSIONS[18].story='Across the border the ledger turns out to be a map. The network is run from the mountains, and its ears are a station above the snowline.';MISSIONS[18].after='The station is dark. Its last message named a meeting on the lake below.';MISSIONS[19].story='Two of the men who give the orders are meeting tonight on the ice, where they think nobody can get close.';MISSIONS[19].after='Neither of them will give another order. What is left of the network needs fuel to move.';MISSIONS[20].story='Without its lieutenants the column is pulling back up the valley, and it cannot go anywhere without the depot.';MISSIONS[20].after='The depot is burning. On the radio they are talking about the two prisoners at the top camp.';MISSIONS[21].story='They took two of your people when the border run went wrong. They are still alive, at the top of the mountain road.';MISSIONS[21].after='Both of them are out. The column has one road left, and it goes through the pass.';MISSIONS[22].story='One pass, one column, and three charges somebody set in the cliff a long time ago. This is where the Dustline ends.';MISSIONS[22].after='The snow has settled. There is nobody left to follow you home.';MISSIONS[17].story='With the masts down the network is blind, so its ledger is leaving by road: one car, two outriders, and a helicopter waiting at the end of the track.';MISSIONS[17].after='The ledger is in your pack. Every name in it now has a reason to find you.';MISSIONS[16].story='They know who has the ledger. Every gun they have left is on the highway behind you, and the border is the only place they cannot follow.';MISSIONS[16].after='They stopped at the line. For the first time in weeks nobody is behind you.';
MISSIONS[TRAIN].story='Before the first contract, a morning on the range.';MISSIONS[HOLDI].story='No story here. Only the hill, and how long you can keep it.';
function kitUI(){const c=career(),r=rankOf(c),nx=RANKS[r+1],lo=RANKS[r][1],pc=nx?Math.round((c-lo)/(nx[1]-lo)*100):100,rk=`<b>${RANKS[r][0]}</b><span>${fmN(c)} career points${nx?', '+fmN(nx[1]-c)+' to '+nx[0]:''}</span>`,bar=`<div class="kbar"><i style="width:${pc}%"></i></div>`;
 $('mrank').innerHTML=rk+bar+(STOK?'':'<em>Progress cannot be saved in this view. Open the game from its own page to keep it.</em>');
 // weapons: one column for each slot
 const wc=(q,k)=>{const fix=q<0,on=fix||((SET.arm||{})[q]||ARMSEL[q][0])===k;return`<${fix?'div':'button'} class="ka wc ${on?'on':''}${fix?' fix':''}"${fix?'':` data-q="${q}" data-a="${k}"`}><s class="pv pv-wp-${k}"></s><div><u>${fix?'Sidearm':q?'Close gun':'Long gun'}</u><b>${ARMS[k].n}</b><span>${ARMS[k].d}</span><em>${fix?'Always carried':on?'Carried':'Choose'}</em></div></${fix?'div':'button'}>`;};
 $('p-wp').innerHTML=ARMSEL[0].map(k=>wc(0,k)).join('')+wc(-1,'pistol')+ARMSEL[1].map(k=>wc(1,k)).join('');
 $('p-md').innerHTML=attUI();gunPics();
 $('p-gr').innerHTML=`<div class="kh">${rk}${SET.gearAll||r<5?`<button class="kq" id="kgall">${SET.gearAll?'All gear unlocked. Switch to earning by rank':'Unlock all gear'}</button>`:''}</div>${bar}<div class="kl">`+GEAR.map(g=>{const un=!!SET.gearAll||r>=g.r,on=un&&(SET.kit||{})[g.k]!==0;return`<button class="kg ${un?on?'on':'off':'lk'}" data-k="${g.k}"${un?'':' disabled'}><s class="pv pv-gr-${g.k}"></s><b>${g.n}</b><span>${g.d}</span><em>${un?on?'Equipped':'Left behind':'Unlocks at '+RANKS[g.r][0]}</em></button>`;}).join('')+'</div>';}
function drawSketch(){const c=$('msk');if(!c||!CFG||!KEYP)return;const x=c.getContext('2d'),Wd=c.width,Hd=c.height;x.fillStyle='#d8c9a4';x.fillRect(0,0,Wd,Hd);let q=5+MI*13;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<220;i++){x.fillStyle=`rgba(90,70,40,${r()*.07})`;x.fillRect(r()*Wd,r()*Hd,2+r()*3,2);}
 const PT=[[CFG.start.x,CFG.start.z],[EX.x,EX.z],...CFG.spawns.flatMap(q=>q.path?q.path.map(w=>[w[0],w[1]]):q.x===undefined?[]:[[q.x,q.z]]),...CFG.crates.map(c=>[c[0],c[1]]),...(CFG.host||[]).map(h=>[h.x===undefined?h[0]:h.x,h.z===undefined?h[1]:h.z]),...(CFG.charges||[]).map(c=>[c[0],c[1]])];if(CFG.alarm)PT.push([CFG.alarm.x,CFG.alarm.z]);
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[px,pz]of PT){if(Math.abs(px)>BOUND||Math.abs(pz)>BOUND)continue;x0=Math.min(x0,px);x1=Math.max(x1,px);z0=Math.min(z0,pz);z1=Math.max(z1,pz);}if(x0>x1)return;
 const m=16;x0-=m;x1+=m;z0-=m;z1+=m;const sc=Math.min((Wd-30)/(x1-x0),(Hd-64)/(z1-z0)),ox=Wd/2-(x0+x1)/2*sc,oz=(Hd+26)/2-(z0+z1)/2*sc,X=v=>ox+v*sc,Z=v=>oz+v*sc;x.lineJoin='round';
 if(CFG.wade){x.fillStyle='rgba(70,105,125,.3)';x.fillRect(0,Z(-CFG.wade),Wd,2*CFG.wade*sc);}
 x.strokeStyle='rgba(58,44,28,.8)';x.lineWidth=1.5;for(const b of boxes){if(!b.nav||b.top<1.1)continue;const w=b.x1-b.x0,d=b.z1-b.z0;if(w*d<3||w>220||d>220)continue;x.fillStyle=b.top>3?'rgba(58,44,28,.36)':'rgba(58,44,28,.17)';x.fillRect(X(b.x0),Z(b.z0),w*sc,d*sc);x.strokeRect(X(b.x0),Z(b.z0),w*sc,d*sc);}
 const dot=(px,pz,col,k,lab)=>{const a=X(px),b=Z(pz);x.fillStyle=col;x.strokeStyle='#2a2014';x.lineWidth=1.5;x.beginPath();if(k==='t'){x.moveTo(a,b-9);x.lineTo(a+8,b);x.lineTo(a,b+9);x.lineTo(a-8,b);}else if(k==='h')x.rect(a-6,b-6,12,12);else if(k==='s'){x.moveTo(a,b-10);x.lineTo(a+8,b+8);x.lineTo(a-8,b+8);}else x.arc(a,b,k==='x'?8:5,0,7);x.closePath();x.fill();x.stroke();if(lab){x.fillStyle='#2a2014';x.font='600 17px "Barlow Condensed",sans-serif';x.fillText(lab,a+11,b+6);}};
 CFG.crates.forEach(q=>dot(q[0],q[1],'#6f8f4e','c'));if(CFG.alarm)dot(CFG.alarm.x,CFG.alarm.z,'#b9b19c','c');(CFG.charges||[]).forEach(q=>dot(q[0],q[1],'#c8442c','c'));
 (CFG.host||[]).forEach(h=>dot(h.x===undefined?h[0]:h.x,h.z===undefined?h[1]:h.z,'#e08a3c','h'));CFG.spawns.forEach(s=>{if(s.target&&(s.x!==undefined||s.path))dot(s.x!==undefined?s.x:s.path[0][0],s.z!==undefined?s.z:s.path[0][1],'#d8301e','t');});
 {const nr=Math.hypot(EX.x-CFG.start.x,EX.z-CFG.start.z)*sc<46;if(!CFG.noExfil)dot(EX.x,EX.z,'#d8301e','x',nr?'':'out');dot(CFG.start.x,CFG.start.z,'#2f3d20','s',nr&&!CFG.noExfil?'you, out':'you');}
 x.fillStyle=x.strokeStyle='#2a2014';x.font="400 23px 'Saira Stencil One',serif";x.textAlign='left';x.fillText(MS.name,14,30);x.font='600 16px "Barlow Condensed",sans-serif';x.lineWidth=2;const bl=50*sc;x.beginPath();x.moveTo(14,Hd-14);x.lineTo(14+bl,Hd-14);x.moveTo(14,Hd-19);x.lineTo(14,Hd-9);x.moveTo(14+bl,Hd-19);x.lineTo(14+bl,Hd-9);x.stroke();x.fillText('50 m',20+bl,Hd-9);
 x.beginPath();x.moveTo(Wd-24,46);x.lineTo(Wd-24,18);x.stroke();x.beginPath();x.moveTo(Wd-24,10);x.lineTo(Wd-31,24);x.lineTo(Wd-17,24);x.fill();x.fillText('N',Wd-29,62);}


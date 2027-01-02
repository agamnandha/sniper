// ---------- vehicles ----------
function mkVehicle(kind,x,col,z=0,stat=false){const g=VIS.tag(new THREE.Group());if(!stat)g.userData.dyn=1;const truck=kind==='truck',len=truck?6.4:4.2,v={g,x,z,hp:100,len,h:truck?2.3:1.2,dead:false,kind,sm:0};
 const add=(w,h,d,c,px,py,pz,solid)=>{const m=new THREE.Mesh(BV(w,h,d,Math.min(.06,Math.min(w,h,d)*.3)),M(c));m.position.set(px,py,pz);m.castShadow=true;g.add(m);if(solid){if(!stat)m.userData.veh=v;solids.push(m);}};
 add(len,.6,2,col,0,.7,0,true);add(1.3,.35,1.8,col,len/2-.65,1.17,0,true);
 if(truck){add(1.5,1.3,2,col,len/2-2,1.65,0,true);for(const s of[-1,1])add(len-2.8,.5,.1,col,-1.4,1.25,s*.95,true);add(.1,.5,2,col,-len/2+.05,1.25,0,true);}
 else add(.1,.5,1.8,col,-len/2+.05,1.25,0,true);
 for(const a of[-1,1])for(const b of[-1,1]){const w=mkWheel(.42,.3);w.rotation.x=Math.PI/2;w.position.set(a*(len/2-.9),.42,b*1);g.add(w);}
 {const k=truck?carKit(col,len,.7,len/2-.9,{cab:-(len/2-2),seams:[-(len/2-1.3),-(len/2-2.7)],my:1.1,mz:-(len/2-1.3)}):carKit(col,len,.7,len/2-.9,{open:true,mz:-.72});k.rotation.y=-Math.PI/2;g.add(k);const x=vehExtras(truck?'truck':'jeep',len,col);x.rotation.y=-Math.PI/2;g.add(x);}
 world.add(g);g.position.set(x,0,z);if(stat)boxes.push({x0:x-len/2,x1:x+len/2,z0:z-1.1,z1:z+1.1,top:v.h,bot:0,nav:true});else vehicles.push(v);return v;}
// A second layer of detail for a truck or a jeep whose nose points down -z: bull bar, steps, roll bar or bed frame, glass,
// lamps and flaps. 'ride' is the jeep the player drives, which has no glass so the view ahead stays clear.
function vehExtras(kind,len,col){const g=new THREE.Group(),hz=len/2,D=0x2a2a26,K=0x1a1a18,T=vmt(),P2=Math.PI/2,dk=new THREE.Color(col).multiplyScalar(.74).getHex(),AM=0xe0a030,
  L=[[BX(1.2,.07,.07),D,0,1.26,-hz-.24],[BX(1.2,.07,.07),D,0,.94,-hz-.24],[CYL(.09,.5,8),K,0,.6,-hz-.16,0,0,P2],[BV(.8,.04,.5,.01),K,0,1.365,-hz+.65],[BX(.5,.22,.02),0xd8d2b8,0,.62,hz+.16]];
 for(const s of[-1,1])L.push([BX(.07,.7,.07),D,s*.55,.95,-hz-.24],[BX(.06,.03,.1),K,s*.8,1.36,-hz+.2]);
 if(kind==='truck'){const cz=-(hz-2),b0=cz+.8,b1=hz;L.push([BV(2.02,.05,.3,.02),dk,0,2.33,cz-.86],[BX(1.8,.04,.04),D,0,2.45,cz-.5],[BX(1.8,.04,.04),D,0,2.45,cz+.5],[CYL(.4,.24,14),0x1d1d1b,0,.48,1],[CYL(.2,.26,10),0x77756d,0,.48,1]);
  for(const x of[-.6,0,.6])L.push([BX(.1,.06,.06),T.hl,x,2.39,cz-.72]);
  for(const s of[-1,1]){L.push([BV(.18,.05,1,.02),D,s*1.08,.5,cz],[BX(.04,.1,1.1),D,s*.9,2.4,cz],[BX(.05,.05,b1-b0),D,s*.99,2.02,(b0+b1)/2],[BX(.012,.02,b1-b0-.1),K,s*1.006,1.25,(b0+b1)/2],[BX(.5,.42,.03),K,s*.98,.42,hz-.9+.64],[BX(.5,.42,.03),K,s*.98,.42,-hz+.9+.64]);
   for(let i=0;i<4;i++)L.push([BX(.07,.98,.07),D,s*.99,1.53,b0+.1+i*(b1-b0-.2)/3]);}
  for(let i=0;i<4;i+=1)L.push([BX(1.98,.05,.05),D,0,2.02,b0+.1+i*(b1-b0-.2)/3]);}
 else{L.push([BX(1.92,.08,.08),D,0,2,.55],[BX(1.86,.06,.06),D,0,1.13,-.75]);for(const s of[-1,1]){L.push([BX(.08,1,.08),D,s*.92,1.5,.55],[BX(.06,.86,.06),D,s*.92,1.665,.875,-.85],[BV(.16,.05,1.1,.02),D,s*1.07,.5,-.1],[CYL(.12,.1,10),K,s*.5,2.14,.55,P2],[CYL(.1,.03,10),T.hl,s*.5,2.14,.49,P2]);}
  if(kind==='jeep'){L.push([BX(1.86,.06,.06),D,0,1.72,-.75],[BX(1.74,.54,.02),T.gl,0,1.42,-.75]);for(const s of[-1,1])L.push([BX(.07,.62,.07),D,s*.9,1.42,-.75]);}}
 vBuild(g,L);return g;}
function hitVeh(v,d){if(v.onHit)return v.onHit(d);v.hp-=d;if(v.hp<=0)v.dead=true;if(v.hp<=-60&&!v.boom&&!v.fuse)v.fuse=tNow+.3;if(v.dead&&convoy&&!convoy.halted)halt();}
function halt(){if(!convoy||convoy.halted)return;convoy.halted=true;
 for(const v of vehicles)boxes.push({x0:v.x-v.len/2,x1:v.x+v.len/2,z0:-1.1,z1:1.1,top:v.h,bot:0,nav:true});
 let k=0;for(const e of enemies)if(e.ride&&e.alive){const v=e.ride;e.ride=null;e.x=v.x+e.off.x+(k++%2?.9:-.9);e.z=-2.2-Math.random();e.y=0;e.px=e.x;e.pz=e.z;e.yaw=Math.PI;
  if(e.target){e.state='flee';e.route=null;}else{e.state='search';e.sp={x:e.x,y:0,z:e.z};e.spT=12;e.spW=0;e.sus=.6;}}
 enemies.forEach(e=>hear(e,{x:vehicles[0].x,y:0,z:-3},.6,90));
 buildNav();say('Convoy halted. The officer is running east.',4);}

// ---------- vehicles the player drives ----------
// A jeep and a motorbike. The front is local -z. Parked, a ride is an obstacle; driven, the player sits at its centre and
// steers with the movement keys while the mouse still looks and aims.
let rides=[];
function mkRide(kind,x,z,yaw=0){const g=VIS.tag(new THREE.Group());g.userData.dyn=1;const bike=kind==='bike',r={k:kind,g,x,z,yaw,v:0,wh:[],st:0,len:bike?2:4.2,wid:bike?.7:2,max:bike?25:18,acc:bike?13:9,grip:bike?2.5:1.9,box:null,et:0,name:bike?'motorbike':'jeep'};
 const add=(w,h,d,c,px,py,pz)=>{const m=new THREE.Mesh(BV(w,h,d,Math.min(.06,Math.min(w,h,d)*.3)),M(c));m.position.set(px,py,pz);m.castShadow=true;g.add(m);return m;},wheel=(rad,th,px,pz)=>{const w=mkWheel(rad,th);w.rotation.z=Math.PI/2;w.position.set(px,rad,pz);w.castShadow=true;g.add(w);r.wh.push(w);};
 if(bike)bikeMesh(g,r,0x4a5a3a);
 else{const c=0x5d6448;add(2,.6,4.2,c,0,.75,0);add(2,.35,1.3,c,0,1.17,-1.45);add(.08,.5,.08,0x2a2a26,-.92,1.55,-.8);add(.08,.5,.08,0x2a2a26,.92,1.55,-.8);add(1.9,.06,.08,0x2a2a26,0,1.8,-.8);add(.1,.5,2,c,-.95,1.25,1.05);add(.1,.5,2,c,.95,1.25,1.05);add(2,.5,.1,c,0,1.25,2.05);add(.6,.5,.6,0x3a3a36,0,1.2,1.5);for(const a of[-1,1])for(const b of[-1.4,1.4])wheel(.42,.3,a,b);g.add(carKit(c,4.2,.75,1.4,{open:true}));g.add(vehExtras('ride',4.2,c));}
 world.add(g);rides.push(r);rideBox(r,true);rideSync(r);return r;}
function rideBox(r,on){const i=boxes.indexOf(r.box);if(i>=0)boxes.splice(i,1);r.box=null;if(on){const c=Math.abs(Math.cos(r.yaw)),s=Math.abs(Math.sin(r.yaw)),hx=(r.wid*c+r.len*s)/2,hz=(r.wid*s+r.len*c)/2;r.box={x0:r.x-hx,x1:r.x+hx,z0:r.z-hz,z1:r.z+hz,top:r.k==='bike'?1:1.3,bot:0,nav:true};boxes.push(r.box);}}
function rideSync(r,dt=0){r.g.position.set(r.x,0,r.z);r.g.rotation.y=r.yaw;r.g.rotation.z=r.k==='bike'?-r.st*Math.min(1,Math.abs(r.v)/12)*.35:0;r.wh.forEach(w=>w.rotation.x-=r.v*dt/.42);}
function rideIn(r){if(P.car||P.drag||P.mt)return;rideBox(r,false);P.car=r;P.crouch=false;P.slide=0;P.scoped=false;P.x=r.x;P.z=r.z;P.y=0;P.vx=P.vz=P.vy=0;tick(300,.05,.08);nz(.2,120,.5);say(MOB?'Stick to drive. USE to get out':'W and S to drive, A and D to steer, F to get out',3.5);}
function rideOut(){const r=P.car;if(!r)return;r.v=0;rideBox(r,true);const b=r.box,hx=(b.x1-b.x0)/2+.6,hz=(b.z1-b.z0)/2+.6,c=Math.cos(r.yaw),s=Math.sin(r.yaw);
 for(const[a,f]of[[-1,0],[1,0],[0,1],[-1,1],[1,1],[0,-1],[-1,-1],[1,-1]]){const dx=c*a+s*f,dz=-s*a+c*f,t=Math.min(Math.abs(dx)>1e-3?hx/Math.abs(dx):1e9,Math.abs(dz)>1e-3?hz/Math.abs(dz):1e9),x=r.x+dx*t,z=r.z+dz*t;if(!blocked(x,z,0,.4)&&floorAt(x,z,.2)===0){P.car=null;P.x=x;P.z=z;P.y=0;P.vx=P.vz=0;tick(240,.05,.08);return;}}
 rideBox(r,false);say('No room to get out here',2);}
function driveStep(dt,mx,mz){const r=P.car,bike=r.k==='bike',th=-Math.max(-1,Math.min(1,mz)),sx=Math.max(-1,Math.min(1,mx));
 if(th)r.v+=th*(th*r.v<0?r.acc*2.4:r.acc)*dt;else r.v-=Math.sign(r.v)*Math.min(Math.abs(r.v),3.5*dt);r.v=Math.max(-6,Math.min(r.max,r.v));
 const sp=Math.abs(r.v),dy=-sx*r.grip*dt*Math.min(1,sp/4)*(r.v<0?-1:1)*(1-.5*sp/r.max);r.yaw+=dy;P.yaw+=dy;r.st+=(sx-r.st)*Math.min(1,dt*8);
 const fx=-Math.sin(r.yaw),fz=-Math.cos(r.yaw),nx=r.x+fx*r.v*dt,nzz=r.z+fz*r.v*dt,hl=(r.len/2-.3)*(r.v<0?-1:1),rad=bike?.45:.95,hit=(x,z)=>blocked(x,z,0,rad)||floorAt(x,z,.2)>0;
 if(hit(nx+fx*hl,nzz+fz*hl)||hit(nx,nzz)){if(sp>5){P.shk=Math.max(P.shk,Math.min(1.2,sp*.07));nz(.3,260,.2);tone(80,.2,.15,'sawtooth',50);if(sp>12)hurt(Math.round((sp-8)*(bike?1.6:.8)));}r.v*=-.25;}else{r.x=nx;r.z=nzz;}
 if(sp>6)for(const e of enemies)if(e.alive&&!e.ride&&!e.civ&&Math.abs(e.y)<1&&Math.hypot(e.x-(r.x+fx*hl),e.z-(r.z+fz*hl))<(bike?1:1.5)){kill(e,false,{blast:{x:r.x-fx,y:0,z:r.z-fz}});r.v*=bike?.6:.85;P.shk=Math.max(P.shk,.6);nz(.3,200,.15);}
 P.x=r.x;P.z=r.z;P.y=0;P.vy=0;
 r.et-=dt;if(r.et<=0){r.et=.1;nz(.03+.04*sp/r.max,70+sp*(bike?9:5),.13);if(bike)tone(60+sp*5,.015,.1,'sawtooth');if(sp>3)enemies.forEach(e=>{if(!e.ride)hear(e,Ppos(),.5,34);});}
 if(sp>5&&Math.random()<dt*14)puff(new V3(r.x-fx*hl,.2,r.z-fz*hl),MS.env.dust,.4,.8,new V3(0,.6,0),.3);rideSync(r,dt);}

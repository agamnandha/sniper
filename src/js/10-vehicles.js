// ---------- vehicles ----------
function mkVehicle(kind,x,col,z=0,stat=false){const g=new THREE.Group(),truck=kind==='truck',len=truck?6.4:4.2,v={g,x,z,hp:100,len,h:truck?2.3:1.2,dead:false,kind,sm:0};
 const add=(w,h,d,c,px,py,pz,solid)=>{const m=new THREE.Mesh(BX(w,h,d),M(c));m.position.set(px,py,pz);m.castShadow=true;g.add(m);if(solid){if(!stat)m.userData.veh=v;solids.push(m);}};
 add(len,.6,2,col,0,.7,0,true);add(1.3,.35,1.8,col,len/2-.65,1.17,0,true);
 if(truck){add(1.5,1.3,2,col,len/2-2,1.65,0,true);for(const s of[-1,1])add(len-2.8,.5,.1,col,-1.4,1.25,s*.95,true);add(.1,.5,2,col,-len/2+.05,1.25,0,true);}
 else{add(.08,.55,1.8,0x2a2a26,len/2-1.35,1.4,0,false);add(.1,.5,1.8,col,-len/2+.05,1.25,0,true);}
 for(const a of[-1,1])for(const b of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,10),M(0x1d1d1b));w.rotation.x=Math.PI/2;w.position.set(a*(len/2-.9),.42,b*1);g.add(w);}
 world.add(g);g.position.set(x,0,z);if(stat)boxes.push({x0:x-len/2,x1:x+len/2,z0:z-1.1,z1:z+1.1,top:v.h,bot:0,nav:true});else vehicles.push(v);return v;}
function hitVeh(v,d){v.hp-=d;if(v.hp<=0)v.dead=true;if(v.dead&&convoy&&!convoy.halted)halt();}
function halt(){if(!convoy||convoy.halted)return;convoy.halted=true;
 for(const v of vehicles)boxes.push({x0:v.x-v.len/2,x1:v.x+v.len/2,z0:-1.1,z1:1.1,top:v.h,bot:0,nav:true});
 let k=0;for(const e of enemies)if(e.ride&&e.alive){const v=e.ride;e.ride=null;e.x=v.x+e.off.x+(k++%2?.9:-.9);e.z=-2.2-Math.random();e.y=0;e.px=e.x;e.pz=e.z;e.yaw=Math.PI;
  if(e.target){e.state='flee';e.route=null;}else{e.state='search';e.sp={x:e.x,y:0,z:e.z};e.spT=12;e.spW=0;e.sus=.6;}}
 enemies.forEach(e=>hear(e,{x:vehicles[0].x,y:0,z:-3},.6,90));
 buildNav();say('Convoy halted. The officer is running east.',4);}


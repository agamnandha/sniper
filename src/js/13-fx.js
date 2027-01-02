// ---------- fx ----------
function tracer(a,b,c){const m=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.8}));scene.add(m);fx.push({m,t:0,life:.09,k:'line'});}
function puff(p,c,s,life=.6,v,op=.7,ad){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:c,transparent:true,opacity:op,depthWrite:false,blending:ad?THREE.AdditiveBlending:THREE.NormalBlending}));m.position.copy(p);m.scale.setScalar(s*2.4);scene.add(m);const f={m,t:0,life,k:'puff',s:s*2.4,v,op};fx.push(f);return f;}
function muzzle(p,dir,big,quiet){if(!quiet){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffd9a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.copy(p);m.scale.setScalar(big?1:.65);scene.add(m);fx.push({m,t:0,life:.06,k:'flash'});flash.position.copy(p);flash.distance=18;flash.intensity=big?3:1.6;}
 for(let i=0;i<(quiet?1:3);i++)puff(p.clone().addScaledVector(dir,.15+.2*i),MS.night?0x6c7078:0xb9b4a8,.14+.07*i,1.1+Math.random()*.6,dir.clone().multiplyScalar(1.6-.45*i).add(new V3((Math.random()-.5)*.5,.5+Math.random()*.4,(Math.random()-.5)*.5)),.45);}
function drop(o){if(o.parent)o.parent.remove(o);if(o.geometry&&!o.isSprite)o.geometry.dispose();if(o.material&&o.material.dispose)o.material.dispose();}


// ---------- exit flare ----------
// A burning hand flare lying on the ground: a white-hot tip, a red glow on the dirt, sparks,
// and red smoke that climbs and leans with the wind so the exit can still be found from across the map.
function mkFlare(x,y,z){const g=new THREE.Group();g.userData.dyn=1;g.position.set(x,y,z);const n=!!MS.night,sp=(c,ad,op)=>new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:c,transparent:true,opacity:op,depthWrite:false,blending:ad?THREE.AdditiveBlending:THREE.NormalBlending}));
 const st=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,.34,8),M(0xa8281c));st.rotation.set(0,.6,1.3);st.position.set(0,.07,0);g.add(st);const d=new V3(0,1,0).applyEuler(st.rotation),tip=st.position.clone().addScaledVector(d,.18);
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(.028,.028,.06,8),M(0x2a2a28));cap.rotation.copy(st.rotation);cap.position.copy(st.position).addScaledVector(d,-.17);g.add(cap);
 const pool=new THREE.Mesh(new THREE.CircleGeometry(1,28),new THREE.MeshBasicMaterial({map:softTex,color:0xff3616,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2}));pool.rotation.x=-Math.PI/2;pool.position.set(tip.x,.05,tip.z);g.add(pool);
 const halo=sp(0xff3a1c,1,.8),core=sp(0xfff0e0,1,1);halo.position.copy(tip);core.position.copy(tip);g.add(halo,core);
 const sm=[],sk=[];for(let i=0;i<28;i++){const s=sp(0xffffff,0,0);s.userData={a:i/28,w:Math.random()*6.28};g.add(s);sm.push(s);}
 for(let i=0;i<9;i++){const s=sp(0xffd9a8,1,0);s.userData={t:Math.random()*.5,l:1,v:new V3()};g.add(s);sk.push(s);}
 world.add(g);return{g,tip,pool,halo,core,sm,sk,n,t:0,hs:0};}
function updFlare(F,dt){F.t+=dt;const t=F.t,fl=.8+.2*Math.sin(t*31)+.12*Math.sin(t*73+1)+(Math.random()-.5)*.16,gp=F.g.position,cd=Math.hypot(camera.position.x-gp.x,camera.position.z-gp.z);
 F.core.scale.setScalar(.3*fl+(F.n?.12:.06));F.halo.scale.setScalar((F.n?2.6:1.5)*(.85+.15*fl));F.halo.material.opacity=.75*fl;F.pool.scale.setScalar((F.n?5.5:3.4)*(.9+.1*fl));F.pool.material.opacity=(F.n?.42:.24)*fl;
 const near=Math.max(.4,Math.min(1,(cd-2.5)/6)),H=20,wx=WIND*.45;
 for(const s of F.sm){const u=s.userData;u.a+=dt/7.5;if(u.a>=1){u.a-=1;u.w=Math.random()*6.28;}const a=u.a,k=Math.min(1,a*3.2);s.position.set(F.tip.x+wx*a*a*9+Math.sin(u.w+a*5)*a*1.1,F.tip.y+.1+a*H,F.tip.z+Math.cos(u.w*1.3+a*4)*a*1.1+a*a*1.5);s.scale.setScalar(.5+a*7.5);
  s.material.opacity=Math.min(1,a*12)*Math.pow(1-a,1.3)*.95*near*(F.n?.75:1);s.material.color.setRGB(.93,.2+.2*k,.12+.2*k);}
 for(const s of F.sk){const u=s.userData;u.t-=dt;if(u.t<=0){u.t=u.l=.35+Math.random()*.5;s.position.copy(F.tip);u.v.set((Math.random()-.5)*1.6,1.2+Math.random()*1.8,(Math.random()-.5)*1.6);}u.v.y-=6*dt;s.position.addScaledVector(u.v,dt);if(s.position.y<.02){s.position.y=.02;u.v.set(0,0,0);}s.scale.setScalar(.05+.04*u.t/u.l);s.material.opacity=Math.min(1,u.t/u.l*1.6);}
 F.hs-=dt;if(F.hs<=0){F.hs=.16;if(state==='play'){const dd=Math.hypot(cd,camera.position.y-gp.y);if(dd<16)nz(.02*att(dd,5),5200,.2,'highpass');}}}

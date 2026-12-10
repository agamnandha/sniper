// ---------- natural setting ----------
// Everything here is scenery: it uses its own random numbers and runs after the contract is built, so it changes nothing the contract placed.
const terH=(x,z)=>{const r=Math.hypot(x,z);return r>200?(r-200)*.09*(1.2+Math.sin(x*.03)*Math.cos(z*.035)):0;},mixC=(a,b,k)=>new THREE.Color(a).lerp(new THREE.Color(b),k);
// The raised start is a plain block for collision. This covers it with a hill: flat on top, rocky slopes, grass and a hide. The block stays as the collider.
function hillOver(b,col,R){const h=b.top,Mg=Math.min(9,h*.55+1.2),x0=b.x0-Mg-2,x1=b.x1+Mg+2,z0=b.z0-Mg-2,z1=b.z1+Mg+2,Wd=x1-x0,Dp=z1-z0,nx=Math.max(8,Math.min(200,Math.round(Wd/1.3))),nz=Math.max(8,Math.min(120,Math.round(Dp/1.3)));
 const g=new THREE.PlaneGeometry(Wd,Dp,nx,nz),p=g.attributes.position,uv=g.attributes.uv,ca=new Float32Array(p.count*3),rk=mixC(col,0x3a3026,.3),cx=(x0+x1)/2,cz=(z0+z1)/2;
 for(let i=0;i<p.count;i++){const wx=cx+p.getX(i),wz=cz-p.getY(i),dx=Math.max(b.x0-wx,0,wx-b.x1),dz=Math.max(b.z0-wz,0,wz-b.z1),d=Math.hypot(dx,dz),n=Math.sin(wx*.31+wz*.17)*.5+Math.sin(wx*.11-wz*.23+2)*.5,m=Mg*(.78+.22*n),t=Math.min(1,d/m),f=1-t*t*(3-2*t),sl=Math.sin(t*Math.PI);
  p.setZ(i,d<=0?h+.03+Math.sin(wx*1.7)*Math.cos(wz*1.3)*.025:t>=1?-.35:h*f+sl*(n*.8+Math.sin(wx*1.9+wz*2.3)*.35));uv.setXY(i,(wx+500)/1000,(wz+500)/1000);
  const k=d<=0?0:Math.min(1,sl*1.25),v=1+Math.sin(wx*.9)*Math.cos(wz*.7)*.05;ca[i*3]=(1+(rk.r-1)*k*.8)*v;ca[i*3+1]=(1+(rk.g-1)*k*.8)*v;ca[i*3+2]=(1+(rk.b-1)*k*.8)*v;}
 g.computeVertexNormals();g.setAttribute('color',new THREE.BufferAttribute(ca,3));
 const mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:col,map:tex('sand'),bumpMap:tex('sand'),bumpScale:.03,roughness:.96,metalness:0,vertexColors:true}));mesh.rotation.x=-Math.PI/2;mesh.position.set(cx,0,cz);mesh.castShadow=mesh.receiveShadow=true;world.add(mesh);if(b.m)b.m.visible=false;
 const rc_=mixC(col,0x4a4034,.5).getHex(),stone=(x,y,z,sz)=>{const q=new THREE.Mesh(new THREE.DodecahedronGeometry(sz,0),M(rc_,'rock'));q.position.set(x,y,z);q.scale.set(1+R()*.5,.55+R()*.4,1+R()*.5);q.rotation.set(R()*3,R()*6,R()*3);q.castShadow=q.receiveShadow=true;world.add(q);};
 const per=2*(b.x1-b.x0+b.z1-b.z0);for(let i=0;i<per/5;i++){const u=R()*per,w=b.x1-b.x0,dd=b.z1-b.z0,e=u<w?[b.x0+u,b.z0,0,-1]:u<w+dd?[b.x1,b.z0+u-w,1,0]:u<2*w+dd?[b.x0+u-w-dd,b.z1,0,1]:[b.x0,b.z0+u-2*w-dd,-1,0],t=R();
  if(blocked(e[0]+e[2]*(Mg*t+1.2),e[1]+e[3]*(Mg*t+1.2),0,1.2)&&t>.25)continue;stone(e[0]+e[2]*Mg*t*.85,h*(1-t*t*(3-2*t))-.2,e[1]+e[3]*Mg*t*.85,t<.2?.35+R()*.4:.7+R()*1.5);}
 const gc=mixC(0x857f48,col,.5).getHex(),tuft=new THREE.InstancedMesh(new THREE.ConeGeometry(.2,.3,5),M(gc),Math.round((b.x1-b.x0)*(b.z1-b.z0)/22)),o=new THREE.Object3D();
 for(let i=0;i<tuft.count;i++){o.position.set(b.x0+R()*(b.x1-b.x0),h+.1,b.z0+R()*(b.z1-b.z0));o.rotation.set((R()-.5)*.4,R()*6,(R()-.5)*.4);o.scale.set(.5+R()*.9,.35+R()*.6,.5+R()*.9);o.updateMatrix();tuft.setMatrixAt(i,o.matrix);}world.add(tuft);
 // a hide behind the start: net on poles, pack and ammunition box
 const S=CFG.start,hx=S.x+5.5,hz=S.z+(S.z>=0?1:-1)*1.2,ok=hx>b.x0+2&&hx<b.x1-2&&hz>b.z0+2&&hz<b.z1-2&&!blocked(hx,hz,h,1.6);
 if(ok){for(const a of[-1.5,1.5])for(const c of[-1.3,1.3])box(hx+a,h+.85,hz+c,.07,1.7,.07,0x4a4030,{solid:false});const net=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3),new THREE.MeshStandardMaterial({color:mixC(0x5a6238,col,.35).getHex(),roughness:1,side:THREE.DoubleSide,transparent:true,opacity:.9}));net.rotation.x=-Math.PI/2+.12;net.position.set(hx,h+1.72,hz);net.castShadow=true;world.add(net);
  box(hx-.6,h+.22,hz+.3,.5,.44,.34,0x4f5a3a,{solid:false});box(hx+.5,h+.16,hz-.2,.6,.3,.34,0x5a4a32,{solid:false,t:'wood'});}}
function backdrop(){if(!TER)return;const col=TER.col,env=MS.env,sky=env.sky,snow=!!MS.snow;let q=977+MI*131;const R=()=>(q=q*16807%2147483647)/2147483647,S=CFG.start;
 const sb=boxes.find(b=>S.x>b.x0&&S.x<b.x1&&S.z>b.z0&&S.z<b.z1&&Math.abs(b.top-S.y)<.2&&b.bot===0&&b.top>=2&&b.x1-b.x0>=16&&b.z1-b.z0>=16);if(sb)hillOver(sb,col,R);
 // far side of the map from where the player starts: that is the view
 const fs=S.z>=0?-1:1,rock=mixC(col,0x4a4238,.36),far=mixC(col,sky,.5),low=GF<1;
 {const NA=168,NR=9,r0=285,r1=600,pos=new Float32Array((NA+1)*(NR+1)*3),ca=new Float32Array((NA+1)*(NR+1)*3),idx=[],ph=[R()*6,R()*6,R()*6,R()*6];
  for(let j=0;j<=NR;j++)for(let i=0;i<=NA;i++){const a=i/NA*6.2832,t=j/NR,r=r0+(r1-r0)*t,x=Math.cos(a)*r,z=Math.sin(a)*r,rg=(1-Math.abs(Math.sin(a*2.5+ph[0])))*.5+(1-Math.abs(Math.sin(a*5.5+ph[1]+t*2)))*.3+(1-Math.abs(Math.sin(a*12+ph[2]-t*3)))*.2,dirk=.5+.5*Math.sin(a+ph[3]),e=Math.pow(Math.sin(Math.PI*Math.min(1,t*1.12)),.8),
    y=j===0?terH(x,z)-1:terH(x,z)*(1-e)+(40+(snow?200:165)*Math.pow(rg,1.5)*(.45+.55*dirk))*e+Math.sin(a*41+t*9)*5*e,k=(j*(NA+1)+i)*3,hk=Math.min(1,y/190),c=mixC(col,0x6a5a4a,.3).lerp(far,.3+.4*t).multiplyScalar(.82+.3*hk);if(snow||hk>.7)c.lerp(new THREE.Color(0xf2f4f6),snow?.55+.4*hk:(hk-.7)*2.4);
   pos[k]=x;pos[k+1]=y;pos[k+2]=z;ca[k]=c.r;ca[k+1]=c.g;ca[k+2]=c.b;if(i<NA&&j<NR){const A=j*(NA+1)+i,B=A+1,C=A+NA+1,D=C+1;idx.push(A,C,B,B,C,D);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(ca,3));g.setIndex(idx);g.computeVertexNormals();
  world.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1,metalness:0,fog:false,emissive:new THREE.Color(sky).multiplyScalar(.3)})));}
 if(MS.moving)return;
 // boulders and trees in the belt just outside the playable square
 const out=(x,z)=>Math.abs(x)>BOUND+6||Math.abs(z)>BOUND+6,ring=(n,f)=>{let c=0;for(let i=0;i<n*4&&c<n;i++){const a=R()*6.2832,r=186+R()*88,x=Math.cos(a)*r,z=Math.sin(a)*r;if(out(x,z)){f(x,z,c);c++;}}return c;},o=new THREE.Object3D();
 {const n=low?40:90,im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),M(rock.getHex(),'rock'),n);const c=ring(n,(x,z,i)=>{const sz=1.5+R()*R()*8;o.position.set(x,terH(x,z)+sz*.3,z);o.rotation.set(R()*3,R()*6,R()*3);o.scale.set(sz*(1+R()*.6),sz*(.5+R()*.5),sz*(1+R()*.6));o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.count=c;world.add(im);}
 {const n=low?70:170,gr=mixC(snow?0x2f4a3a:MS.night?0x3f5a34:0x5f7a3a,col,.22).getHex(),tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.28,1,5),M(0x5a4632),n),cr=new THREE.InstancedMesh(snow?new THREE.ConeGeometry(1,2.6,6):new THREE.DodecahedronGeometry(1,0),M(gr),n);
  const c=ring(n,(x,z,i)=>{const cl=R()<.6,bx=cl?x+(R()-.5)*14:x,bz=cl?z+(R()-.5)*14:z,hh=3+R()*4,y=terH(bx,bz)-.2;o.position.set(bx,y+hh/2,bz);o.rotation.set(0,R()*6,(R()-.5)*.12);o.scale.set(1,hh,1);o.updateMatrix();tr.setMatrixAt(i,o.matrix);
   const cw=1.6+R()*1.6;o.position.set(bx,y+hh+(snow?.6:.2),bz);o.scale.set(cw,snow?1.2+R()*.6:cw*(.45+R()*.25),cw);o.updateMatrix();cr.setMatrixAt(i,o.matrix);});tr.count=cr.count=c;world.add(tr);world.add(cr);}
 // a village on the far side
 const vs=R()<.5?-1:1;
 {const vx=vs*(198+R()*8),vz=fs*(30+R()*40),wallc=mixC(col,0xfff4e0,snow?.1:.3).getHex(),roofc=snow?0xe8ecf0:mixC(col,0x5a3a2a,.6).getHex(),dc={solid:false};
  for(let i=0;i<(low?7:13);i++){const x=vx+vs*R()*34,z=vz+(R()-.5)*90,w=5+R()*4,d=5+R()*4,hh=3+R()*2.2,y=terH(x,z)-.3;box(x,y+hh/2,z,w,hh,d,wallc,{solid:false,t:'plaster'});
   if(snow||R()<.45){const rf=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.78,1.9,4),M(roofc));rf.position.set(x,y+hh+.95,z);rf.rotation.y=Math.PI/4;world.add(rf);}else box(x,y+hh+.12,z,w+.5,.24,d+.5,roofc,dc);
   box(x-vs*(w/2+.03),y+1.05,z,.08,2.1,1.1,0x2c241c,dc);const lit=MS.night&&R()<.6;const wm=new THREE.Mesh(BX(.08,.8,.9),lit?new THREE.MeshBasicMaterial({color:0xffc36a,fog:false}):M(0x2c241c));wm.position.set(x-vs*(w/2+.04),y+hh*.62,z+d*.28);world.add(wm);}
  const tx=vx+vs*12,tz=vz+6,ty=terH(tx,tz);box(tx,ty+6.5,tz,2.8,13,2.8,wallc,{solid:false,t:'plaster'});const dm=new THREE.Mesh(snow?new THREE.ConeGeometry(2.2,3.4,4):new THREE.SphereGeometry(1.7,10,6,0,6.2832,0,1.5708),M(snow?roofc:mixC(0x6f9a9a,col,.3).getHex()));dm.position.set(tx,ty+13+(snow?1.7:0),tz);dm.rotation.y=Math.PI/4;world.add(dm);
  if(!snow)for(let i=0;i<8;i++){const x=vx+vs*R()*36-vs*6,z=vz+(R()-.5)*96;if(out(x,z))palm(x,z,5+R()*3);}}
 // a lake, where the map has no water of its own
 if(!HASW){const LX=-vs*(222+R()*8),LZ=fs*(10+R()*50),lr=24+R()*8,g=TER.g,gp=g.attributes.position;
  for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=-gp.getY(i),d=Math.hypot((x-LX)/.8,(z-LZ)/1.5);if(d<lr+3&&Math.abs(x)>BOUND+8)gp.setZ(i,-2.2);}gp.needsUpdate=true;g.computeVertexNormals();
  const wc=snow?0xd4e2ea:mixC(0x2f6078,sky,.35).getHex(),wm=new THREE.Mesh(new THREE.CircleGeometry(lr+13,28),new THREE.MeshStandardMaterial({color:wc,roughness:snow?.5:.18,metalness:snow?.05:.35,fog:true}));wm.rotation.x=-Math.PI/2;wm.position.set(LX,-.45,LZ);wm.scale.set(.8,1.5,1);world.add(wm);
  for(let i=0;i<(low?10:22);i++){const a=R()*6.2832,r=lr+6+R()*8,x=LX+Math.cos(a)*r*.8,z=LZ+Math.sin(a)*r*1.5;if(!out(x,z))continue;if(snow)pine(x,z,5+R()*3);else if(R()<.6)palm(x,z,4.5+R()*3);else{const rd=new THREE.Mesh(new THREE.ConeGeometry(.5,1.6,5),M(0x7f8f4a));rd.position.set(x,.5,z);world.add(rd);}}}
 // dry grass and stones across the open ground, kept off roads, pads and anything built
 if(!low){const n=800,gc=mixC(snow?0xc9d2d8:0x857f48,col,.5).getHex(),im=new THREE.InstancedMesh(new THREE.ConeGeometry(.2,.3,5),M(gc),n);let c=0;
  for(let i=0;i<n*2&&c<n;i++){const x=(R()*2-1)*172,z=(R()*2-1)*172;if(SLABS.some(s=>x>s[0]-.6&&x<s[1]+.6&&z>s[2]-.6&&z<s[3]+.6)||floorAt(x,z,0)!==0||blocked(x,z,0,.3)||(WZ!==null&&z<WZ+2))continue;
   const k=.4+R()*.8;o.position.set(x,.1*k,z);o.rotation.set((R()-.5)*.4,R()*6,(R()-.5)*.4);o.scale.set(k*(1+R()),k,k*(1+R()));o.updateMatrix();im.setMatrixAt(c++,o.matrix);}im.count=c;im.receiveShadow=true;world.add(im);}}

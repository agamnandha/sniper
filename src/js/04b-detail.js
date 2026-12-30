// ---------- detail ----------
// Bevelled world boxes, and the dressing that makes a box read as a crate, a shipping container or a wall of sandbags, a
// cylinder as a drum or a wheel, and a pair of boxes as a jeep. All of it is dressing: collision, hit shapes and layout are
// the plain boxes they always were.

// several shapes joined into one mesh, so a prop built from forty parts still draws in one step
const at4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new V3(sx,sy,sz));
function mergeGeo(list){let n=0;const gs=list.map(([geo,mt])=>{const q=geo.index?geo.toNonIndexed():geo.clone();if(mt)q.applyMatrix4(mt);n+=q.attributes.position.count;return q;}),pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),fe=new Float32Array(n*4);let o=0;
 for(const q of gs){const c=q.attributes.position.count;pos.set(q.attributes.position.array,o*3);nor.set(q.attributes.normal.array,o*3);if(q.attributes.uv)uv.set(q.attributes.uv.array,o*2);
  if(q.attributes.fe)fe.set(q.attributes.fe.array,o*4);else for(let i=o;i<o+c;i++){fe[i*4]=fe[i*4+1]=.5;fe[i*4+2]=fe[i*4+3]=1e3;}o+=c;q.dispose();}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('fe',new THREE.BufferAttribute(fe,4));return g;}
function deco(L,mat,x=0,y=0,z=0,ry=0,par){const m=new THREE.Mesh(mergeGeo(L),mat);m.position.set(x,y,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;(par||world).add(m);return m;}
const shade=(c,k)=>(Math.min(255,(c>>16)*k)|0)<<16|(Math.min(255,(c>>8&255)*k)|0)<<8|Math.min(255,(c&255)*k)|0;
const cylG=(r1,r2,h,n=10)=>new THREE.CylinderGeometry(r1,r2,h,n);

// a bevelled box whose texture repeats at the same scale as a plain one
function BVT(w,h,d,r,T){const g=BV(w,h,d,r).clone(),u=g.attributes.uv,nr=g.attributes.normal,ou=Math.random(),ov=Math.random();
 for(let i=0;i<u.count;i++){const ax=Math.abs(nr.getX(i)),ay=Math.abs(nr.getY(i)),az=Math.abs(nr.getZ(i)),xd=ax>=ay&&ax>=az,yd=!xd&&ay>=az;u.setXY(i,u.getX(i)*(xd?d:w)/T+ou,u.getY(i)*(yd?d:h)/T+ov);}
 g.parameters={width:w,height:h,depth:d};return g;}
function boxGeo(w,h,d,t){const mn=Math.min(w,h,d);if(mn<.22){const g=BX(w,h,d);if(t)uvBox(g,w,h,d,TILE[t]);return g;}const r=Math.min(.07,Math.max(.02,mn*.05));if(t)return BVT(w,h,d,r,TILE[t]);const g=BV(w,h,d,r);g.parameters={width:w,height:h,depth:d};return g;}

// what a box is dressed with, by what it is made of and its size
const TRC={};
function trim(m,t,x,y,z,w,h,d,c){
 if(t==='wood'&&w>=.5&&h>=.5&&d>=.5&&w<=1.6&&h<=1.6&&d<=1.6){
  // a crate: a board along each of the twelve edges, proud of the faces, and a brace across each side
  const key='c'+[w,h,d].join();let g=TRC[key];if(!g){const L=[],b=.09,e=.014,B=(a,b2,c2)=>BV(a,b2,c2,.012);
   for(const sy of[-1,1])for(const sz of[-1,1])L.push([B(w+2*e,b,b),at4(0,sy*(h/2-b/2+e),sz*(d/2-b/2+e))]);
   for(const sy of[-1,1])for(const sx of[-1,1])L.push([B(b,b,d+2*e),at4(sx*(w/2-b/2+e),sy*(h/2-b/2+e),0)]);
   for(const sx of[-1,1])for(const sz of[-1,1])L.push([B(b,h+2*e,b),at4(sx*(w/2-b/2+e),0,sz*(d/2-b/2+e))]);
   for(const sz of[-1,1])L.push([B(Math.hypot(w-2*b,h-2*b),b*.8,.03),at4(0,0,sz*(d/2+e),0,0,sz*Math.atan2(h-2*b,w-2*b))]);
   for(const sx of[-1,1])L.push([B(.03,b*.8,Math.hypot(d-2*b,h-2*b)),at4(sx*(w/2+e),0,0,sx*Math.atan2(h-2*b,d-2*b),0,0)]);g=TRC[key]=mergeGeo(L);}
  const q=new THREE.Mesh(g,M(shade(c,.74),'wood'));q.castShadow=true;m.add(q);}
 else if(t==='ribs'&&h>=2.2&&h<=3&&Math.min(w,d)>=2&&Math.min(w,d)<=3&&Math.max(w,d)>=4.5){
  // a shipping container: corner posts and castings, rails top and bottom, and doors with lock rods on one end
  const lx=w>=d,Ln=lx?w:d,S=lx?d:w,key='k'+[Ln,h,S].join();let g=TRC[key];if(!g){const L=[],B=(a,b,c2)=>BV(a,b,c2,.015),hx=Ln/2,hy=h/2,hz=S/2;
   for(const sx of[-1,1])for(const sz of[-1,1]){L.push([B(.16,h+.03,.16),at4(sx*(hx-.06),0,sz*(hz-.06))]);for(const sy of[-1,1])L.push([B(.22,.16,.22),at4(sx*(hx-.08),sy*(hy-.07),sz*(hz-.08))]);}
   for(const sy of[-1,1]){for(const sz of[-1,1])L.push([B(Ln,.13,.1),at4(0,sy*(hy-.05),sz*(hz-.03))]);for(const sx of[-1,1])L.push([B(.1,.13,S),at4(sx*(hx-.03),sy*(hy-.05),0)]);}
   L.push([B(.04,h-.3,.05),at4(hx+.02,0,0)]);for(const zz of[-.86,-.3,.3,.86]){L.push([cylG(.024,.024,h-.26,6),at4(hx+.045,0,zz*S/2.5)]);L.push([B(.05,.06,.2),at4(hx+.07,-.15,zz*S/2.5+.06)]);for(const yy of[-.8,.8])L.push([B(.06,.08,.09),at4(hx+.04,yy*hy*.8,zz*S/2.5)]);}
   g=TRC[key]=mergeGeo(L);}
  const q=VIS.tag(new THREE.Mesh(g,M(shade(c,.8))));q.position.set(x,y,z);if(!lx)q.rotation.y=Math.PI/2;q.castShadow=true;world.add(q);}
 else if(t==='bag'&&h>=.45&&h<=2.2&&Math.max(w,d)>=1.2){
  // a wall of sandbags: courses of slumped bags, each course laid half a bag along from the one below
  const lx=w>=d,Ln=lx?w:d,D=lx?d:w,rows=Math.max(1,Math.round(h/.26)),rh=h/rows,nb=Math.max(1,Math.round(Ln/.64)),bl=Ln/nb,nd=D>=.95?2:1,bd=D/nd,L=[];let sd=x*7.3+z*3.1;const rn=()=>{sd=Math.sin(sd*12.9898+4.1)*43758.5453;return sd-Math.floor(sd)-.5;};
  for(let r=0;r<rows;r++){const odd=r%2===1,n=odd?nb+1:nb;for(let k=0;k<nd;k++)for(let i=0;i<n;i++){let len=bl,cx=-Ln/2+bl*(i+.5);if(odd){if(i===0){len=bl/2;cx=-Ln/2+bl/4;}else if(i===n-1){len=bl/2;cx=Ln/2-bl/4;}else cx=-Ln/2+bl*i;}
    L.push([BV(len*.98,rh*1.07,bd*.98,Math.min(.1,rh*.42,len*.3)),at4(cx,-h/2+rh*(r+.5),-D/2+bd*(k+.5)+rn()*.03,rn()*.05,rn()*.07,rn()*.05)]);}}
  m.visible=false;const q=new THREE.Mesh(mergeGeo(L),M(c,'bag'));q.position.set(x,y,z);if(!lx)q.rotation.y=Math.PI/2;q.castShadow=q.receiveShadow=true;q.userData.mt='bag';world.add(q);}}

// a wheel: a tyre with rounded shoulders, and a steel hub with a cap and five nuts that is a separate part so it can be painted
const WHC={};
function mkWheel(rad,th){const key=rad+','+th;let W=WHC[key];if(!W){const p=[[rad*.6,-th/2],[rad*.92,-th/2],[rad,-th*.28],[rad,th*.28],[rad*.92,th/2],[rad*.6,th/2]].map(q=>new THREE.Vector2(q[0],q[1])),hub=[[cylG(rad*.6,rad*.6,th*.9,12)],[cylG(rad*.22,rad*.22,th*1.12,8)],[cylG(rad*.5,rad*.56,th*1.02,12)]];
  for(let i=0;i<5;i++){const a=i*1.2566;for(const s of[-1,1])hub.push([cylG(rad*.055,rad*.055,.03,5),at4(Math.cos(a)*rad*.38,s*th*.52,Math.sin(a)*rad*.38)]);}W=WHC[key]={t:new THREE.LatheGeometry(p,14),h:mergeGeo(hub)};}
 const w=new THREE.Mesh(W.t,M(0x161615));w.userData.rub=1;w.castShadow=true;w.add(new THREE.Mesh(W.h,M(0x45474a)));return w;}
const LAMPM=new THREE.MeshStandardMaterial({color:0xe9e4c6,emissive:0x5a5330,roughness:.3}),TAILM=new THREE.MeshStandardMaterial({color:0xa31a12,emissive:0x3a0806,roughness:.4}),GLASSM=new THREE.MeshStandardMaterial({color:0x1a2226,roughness:.12,metalness:.5,transparent:true,opacity:.78});
// Dressing for a four-wheeled body two metres wide whose nose points down -z: bumpers, grille and lamps, wings over the wheels,
// door seams and handles, mirrors, and for an open car seats, a wheel to steer with, a spare and a fuel can.
function carKit(col,len,y0,wz,o={}){const g=new THREE.Group(),hz=len/2,B=(a,b,c,r=.015)=>BV(a,b,c,r),dk=[],bd=[],sf=[],lt=[],tl=[];
 for(const s of[-1,1]){dk.push([B(2.16,.14,.14,.03),at4(0,y0-.24,s*(hz+.09))]);for(const x of[-.7,.7])dk.push([B(.1,.1,.16),at4(x,y0-.24,s*(hz+.02))]);}
 dk.push([B(1.14,.36,.05),at4(0,y0+.04,-hz-.02)]);for(let i=0;i<7;i++)bd.push([B(.05,.3,.04,.008),at4(-.45+i*.15,y0+.04,-hz-.045)]);
 for(const s of[-1,1]){lt.push([cylG(.135,.135,.07,12),at4(s*.76,y0+.05,-hz-.03,Math.PI/2)]);dk.push([cylG(.16,.16,.05,12),at4(s*.76,y0+.05,-hz-.012,Math.PI/2)]);tl.push([B(.16,.11,.04,.01),at4(s*.8,y0+.04,hz+.025)]);
  for(const z of[-wz,wz]){bd.push([B(.34,.06,1.08,.02),at4(s*1.1,.93,z)]);for(const e of[-1,1])bd.push([B(.34,.06,.3,.02),at4(s*1.1,.84,z+e*.62,e*.75)]);}
  for(const z of(o.seams||[-.62,.5]))dk.push([B(.014,.5,.025,.004),at4(s*1.006,y0,z)]);dk.push([B(.03,.04,.15,.008),at4(s*1.02,y0+.14,.1)]);
  if(o.mir!==false){dk.push([B(.16,.03,.03,.008),at4(s*1.08,y0+(o.my||.72),(o.mz||-.78))]);bd.push([B(.05,.15,.2),at4(s*1.17,y0+(o.my||.72)+.04,(o.mz||-.78))]);}}
 dk.push([cylG(.04,.04,.5,7),at4(.6,y0-.27,hz-.1,Math.PI/2)]);
 if(o.open){for(const s of[-1,1]){sf.push([B(.62,.14,.6,.04),at4(s*.47,y0+.37,-.18)]);sf.push([B(.62,.62,.13,.04),at4(s*.47,y0+.72,.14,-.12)]);}
  sf.push([new THREE.TorusGeometry(.17,.022,6,14),at4(-.47,y0+.74,-.52,-.5)]);dk.push([cylG(.02,.02,.34,6),at4(-.47,y0+.64,-.63,1.05)]);dk.push([B(1.76,.2,.14),at4(0,y0+.5,-.74)]);
  bd.push([B(.2,.46,.34,.03),at4(-.72,y0+.5,hz+.2)]);dk.push([B(.08,.05,.1),at4(-.72,y0+.76,hz+.2)]);dk.push([cylG(.009,.004,1.5,4),at4(.92,y0+1.3,hz-.2)]);
  const sp=mkWheel(.4,.26);sp.position.set(.35,y0+.5,hz+.2);sp.rotation.x=Math.PI/2;g.add(sp);}
 const gl=[];if(o.cab!==undefined){const cz=o.cab;for(const s of[-1,1])gl.push([B(.03,.5,.9,.008),at4(s*1.012,1.88,cz)]);gl.push([B(1.7,.5,.03,.008),at4(0,1.88,cz-.762)]);dk.push([cylG(.05,.05,1.3,7),at4(.88,2.3,cz+.82)]);dk.push([cylG(.3,.3,.9,10),at4(-1.02,.62,cz+1.5,0,0,Math.PI/2)]);}
 const mesh=(L,mat,rub)=>{if(!L.length)return;const m=new THREE.Mesh(mergeGeo(L),mat);m.castShadow=true;if(rub)m.userData.rub=1;g.add(m);};
 mesh(dk,M(0x2a2a26));mesh(bd,M(col));mesh(sf,M(0x1c1a17),1);mesh(lt,LAMPM,1);mesh(tl,TAILM,1);mesh(gl,GLASSM,1);return g;}
// the same for a motorbike: forks, lamp, mudguards, engine, exhaust, grips and pegs
function bikeKit(){const g=new THREE.Group(),B=(a,b,c,r=.012)=>BV(a,b,c,r),dk=[],ch=[],sf=[];
 for(const s of[-1,1]){ch.push([cylG(.026,.026,.78,6),at4(s*.1,.74,-.66,.17)]);sf.push([B(.11,.09,.09,.03),at4(s*.34,1.12,-.62)]);ch.push([cylG(.012,.012,.2,5),at4(s*.3,1.26,-.6)]);dk.push([B(.05,.07,.1),at4(s*.3,1.38,-.6)]);}
 for(const z of[-.72,.72]){dk.push([B(.17,.035,.5,.012),at4(0,.8,z)]);for(const e of[-1,1])dk.push([B(.17,.035,.22,.012),at4(0,.73,z+e*.32,e*.7)]);}
 dk.push([B(.34,.3,.42,.04),at4(0,.5,-.02)]);for(let i=0;i<4;i++)ch.push([B(.38,.02,.3,.004),at4(0,.42+i*.06,-.02)]);ch.push([cylG(.05,.06,.95,8),at4(.17,.42,.42,Math.PI/2-.06)]);
 dk.push([cylG(.11,.11,.1,10),at4(0,1.0,-.8,Math.PI/2)]);dk.push([B(.5,.03,.06),at4(0,.4,.12)]);dk.push([B(.03,.3,.03),at4(-.14,.24,.2,0,0,.5)]);
 const mesh=(L,mat,rub)=>{const m=new THREE.Mesh(mergeGeo(L),mat);m.castShadow=true;if(rub)m.userData.rub=1;g.add(m);};mesh(dk,M(0x2a2a26));mesh(ch,M(0x8a8c86));mesh(sf,M(0x161512),1);
 const hl=new THREE.Mesh(cylG(.09,.09,.02,10),LAMPM);hl.rotation.x=Math.PI/2;hl.position.set(0,1.0,-.86);hl.userData.rub=1;g.add(hl);const tl=new THREE.Mesh(BV(.1,.06,.03,.008),TAILM);tl.position.set(0,.84,1.02);tl.userData.rub=1;g.add(tl);return g;}
// hoops, a rolled rim and a bung on a drum
let DRUMG=null;
function drumKit(b){if(!DRUMG){const L=[];for(const y of[-.19,.19])L.push([new THREE.TorusGeometry(.425,.022,5,14),at4(0,y,0,Math.PI/2)]);for(const y of[-.54,.54])L.push([new THREE.TorusGeometry(.415,.02,5,14),at4(0,y,0,Math.PI/2)]);L.push([cylG(.05,.05,.03,7),at4(.22,.56,.1)]);L.push([cylG(.03,.03,.03,6),at4(-.2,.56,-.14)]);DRUMG=mergeGeo(L);}
 const q=new THREE.Mesh(DRUMG,b.material);q.castShadow=true;b.add(q);}
// a foot, a collar and a hood for a lamp post; cross-bracing and a ladder for a watchtower
function lampKit(x,z){deco([[BV(.36,.34,.36,.04),at4(0,.17,0)],[BV(.22,.08,.22,.02),at4(0,.38,0)],[BV(.2,.06,.2,.02),at4(0,4.32,0)],[new THREE.ConeGeometry(.42,.24,8,1,true),at4(0,4.86,0)],[cylG(.05,.05,.1,6),at4(0,5.0,0)]],M(0x2c2c28),x,0,z);}
function towerKit(x,z){const L=[],B=(a,b,c)=>BV(a,b,c,.015),dg=Math.hypot(3.4,3.7),an=Math.atan2(3.4,3.7);
 for(const lv of[0,1])for(const s of[-1,1]){const y=2.05+lv*3.9,f=(lv?-1:1)*s;L.push([B(.1,dg,.1),at4(0,y,s*1.7,0,0,f*an)]);L.push([B(.1,dg,.1),at4(s*1.7,y,0,f*an,0,0)]);L.push([B(3.5,.12,.1),at4(0,y+1.9,s*1.7)]);L.push([B(.1,.12,3.5),at4(s*1.7,y+1.9,0)]);}
 for(const s of[-1,1])L.push([B(.08,8.2,.08),at4(-2.02,4.1,s*.28)]);for(let y=.4;y<8.2;y+=.42)L.push([B(.05,.05,.56),at4(-2.02,y,0)]);deco(L,M(0x6b5136,'wood'),x,0,z);}

// ---------- buildings you can go into ----------
// A building is four walls, a floor and a roof instead of a solid block: a doorway in the front, window openings to shoot
// from, and in a tall one an upper floor reached by stairs inside. The footprint, the height, the flat roof with its parapet
// and the outside stairs up to it are what they were. Guards path round it as before, and can come in through the door.
function plainGeo(w,h,d,t){const g=BX(w,h,d);if(t)uvBox(g,w,h,d,TILE[t]);g.deleteAttribute('fe');return g;}
const WO={t:'plaster',plain:true};
// a wall along x (at z=fix) or along z (at x=fix) from a0 to a1, with columns of openings: [centre, width, [[y0,y1],...]]
function wallRun(ax,fix,a0,a1,H,T,c,cols){cols=cols.filter(q=>q[0]-q[1]/2>a0+.3&&q[0]+q[1]/2<a1-.3).sort((p,q)=>p[0]-q[0]);let at=a0;
 const seg=(u0,u1,y0,y1)=>{if(u1-u0<.02||y1-y0<.02)return;const L=u1-u0,m=(u0+u1)/2;if(ax==='x')box(m,(y0+y1)/2,fix,L,y1-y0,T,c,WO);else box(fix,(y0+y1)/2,m,T,y1-y0,L,c,WO);};
 for(const[cc,ow,gaps]of cols){if(cc-ow/2<at+.3)continue;seg(at,cc-ow/2,0,H);let y=0;for(const[g0,g1]of gaps){seg(cc-ow/2,cc+ow/2,y,g0);y=g1;}seg(cc-ow/2,cc+ow/2,y,H);at=cc+ow/2;}seg(at,a1,0,H);return cols;}
// stairs inside: each step laps the next and the floor at the top laps the last, so a walker never finds a seam between them
function stairsIn(x,z,dx,dz,h,w,c){const n=Math.ceil(h/.44),r=h/n;for(let i=0;i<n;i++){const t=(i+1)*r;box(x+dx*(i+.5)*.8,t/2,z+dz*(i+.5)*.8,dx?.84:w,t,dx?w:.84,c);}
 addNode(x-dx*1.07,z-dz*1.07,0);addNode(x+dx*(n*.8-.37),z+dz*(n*.8-.37),h);addNode(x+dx*(n*.8+.57),z+dz*(n*.8+.57),h);}
function building(x,z,w,h,d,c,st){if(h<2.75||w<4.4||d<3.4)return blockBuilding(x,z,w,h,d,c,st);
 const p=0x8f7252,dc={solid:false},T=.3,H=h-.25,x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,WD=0x5a4630,L=[],B=(a,b,c2,r=.012)=>BV(a,b,c2,r);
 // an upper floor if there is height for two rooms and length for the stairs between them
 let F=0,sa=null,n=0,run=0;if(h>=5){F=Math.round((h/2+.1)*10)/10;n=Math.ceil(F/.44);run=n*.8;sa=d>=run+3.7?'z':w>=run+3.7?'x':null;if(!sa)F=0;}
 const gW=F?[[1,1.9],[F+1,F+1.9]]:[[1,1.9]],gD=F?[[0,2.2],[F+1,F+1.9]]:[[0,2.2]],sx0=x0+T+1.8,sz0=z0+T+1.8,wins=[];
 // roof, floor, and the walls with their openings
 box(x,h-.125,z,w,.25,d,c,{nav:true,t:'plaster',plain:true});box(x,.02,z,w-2*T,.04,d-2*T,0x5f5d55,dc);boxes.push({x0,x1,z0,z1,top:-1,bot:-2,nav:true});
 const fr=[[x,1.4,gD]];if(w>=6.6)for(const s of[-1,1])fr.push([x+s*w/4,1.1,gW]);
 const bk=w>=6?[[x-w/4,1.1,gW],[x+w/4,1.1,gW]]:[[x,1.1,gW]],sd=d-2*T>=2.4?[[z,1.1,gW]]:[];
 wallRun('x',z0+T/2,x0,x1,H,T,c,fr).forEach(q=>q[1]<1.3&&wins.push(['x',q[0],z0+T/2,-1]));
 wallRun('x',z1-T/2,x0,x1,H,T,c,sa==='x'?bk.filter(q=>q[0]<sx0-1||q[0]>sx0+run+1):bk).forEach(q=>wins.push(['x',q[0],z1-T/2,1]));
 wallRun('z',x0+T/2,z0+T,z1-T,H,T,c,sd).forEach(q=>wins.push(['z',q[0],x0+T/2,-1]));
 wallRun('z',x1-T/2,z0+T,z1-T,H,T,c,sa==='z'?[]:sd).forEach(q=>wins.push(['z',q[0],x1-T/2,1]));
 // the upper floor, with a well for the stairs that climb along a wall to it
 if(F){const fl=(a0,a1,b0,b1)=>{if(a1-a0>.05&&b1-b0>.05)box((a0+a1)/2,F-.125,(b0+b1)/2,a1-a0,.25,b1-b0,c,{t:'plaster',plain:true});},ix0=x0+T,ix1=x1-T,iz0=z0+T,iz1=z1-T;
  if(sa==='z'){fl(ix0,ix1-1.17,iz0,iz1);fl(ix1-1.2,ix1,iz0,sz0);fl(ix1-1.2,ix1,sz0+run-.05,iz1);stairsIn(ix1-.6,sz0,0,1,F,1.2,p);addNode(ix1-2,sz0+run+.4,F);addNode(x,z,F);
   for(let i=0;i<=n;i+=2)L.push([B(.06,.95,.06),at4(ix1-1.24,F+.47,sz0+Math.min(run-.1,i*.8))]);L.push([B(.06,.06,run),at4(ix1-1.24,F+.95,sz0+run/2)]);L.push([B(1.2,.06,.06),at4(ix1-.6,F+.95,sz0)]);for(const xx of[ix1-.04])L.push([B(.06,.95,.06),at4(xx,F+.47,sz0)]);}
  else{fl(ix0,ix1,iz0,iz1-1.17);fl(ix0,sx0,iz1-1.2,iz1);fl(sx0+run-.05,ix1,iz1-1.2,iz1);stairsIn(sx0,iz1-.6,1,0,F,1.2,p);addNode(sx0+run+.4,iz1-2,F);addNode(x,z,F);
   for(let i=0;i<=n;i+=2)L.push([B(.06,.95,.06),at4(sx0+Math.min(run-.1,i*.8),F+.47,iz1-1.24)]);L.push([B(run,.06,.06),at4(sx0+run/2,F+.95,iz1-1.24)]);L.push([B(.06,.06,1.2),at4(sx0,F+.95,iz1-.6)]);L.push([B(.06,.95,.06),at4(sx0,F+.47,iz1-.04)]);}}
 // parapet round the roof, as before
 box(x,h+.25,z0+.15,w,.5,.3,p,dc);box(x,h+.25,z1-.15,w,.5,.3,p,dc);box(x0+.15,h+.25,z,.3,.5,d,p,dc);box(x1-.15,h+.25,z,.3,.5,d,p,dc);
 // dressing: door frame, a door standing open and a step; a frame, a sill and open shutters at each window
 const zf=z0+T/2;for(const s of[-1,1])L.push([B(.1,2.25,T+.1),at4(x+s*.75,1.12,zf)]);L.push([B(1.62,.1,T+.1),at4(x,2.25,zf)]);L.push([B(1.6,.07,.55,.02),at4(x,.035,z0-.28)]);
 L.push([B(.06,2.1,1.32,.015),at4(x-.74,1.06,z0-.68,0,.12)]);L.push([B(.03,.1,.03),at4(x-.69,1.05,z0-1.2)]);
 for(const[ax,cc,fx_,sg]of wins)for(const y0 of F?[1,F+1]:[1]){const m=(u,v,ww,hh,dd,ou=0)=>L.push(ax==='x'?[B(ww,hh,dd),at4(cc+u,y0+v,fx_+ou)]:[B(dd,hh,ww),at4(fx_+ou,y0+v,cc+u)]);
  m(0,-.035,1.24,.07,T+.08);m(0,.935,1.24,.07,T+.08);m(-.585,.45,.07,.9,T+.08);m(.585,.45,.07,.9,T+.08);m(0,-.07,1.4,.05,.2,sg*(T/2+.06));for(const s of[-1,1])m(s*.86,.45,.52,.92,.04,sg*(T/2+.03));
  if(MS.night&&Math.random()<.45){const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffb860,transparent:true,opacity:.34,depthWrite:false,blending:THREE.AdditiveBlending}));ax==='x'?gl.position.set(cc,y0+.45,fx_):gl.position.set(fx_,y0+.45,cc);gl.scale.setScalar(2.6);world.add(gl);}}
 // a cupboard in a back corner, and the way in for anyone on foot
 if(d>=5)box(x0+T+.4,.45,z0+T+(d-2*T)*.25,.7,.9,1.2,0x6a5a3a,{trim:false});addNode(x,z0-1.5,0);addNode(x,z0+T+1.1,0);addNode(x-Math.min(1.5,w/4),z,0);
 if(st){const t=stairs(x0+.4,z1+.75,1,0,h,1.6,p);addNode(t.x,z1-1.5,h);const m=Math.ceil(h/.44),rn=m*.8,sl=Math.atan2(h,rn);
  for(let i=0;i<=m;i+=2)L.push([B(.07,.95,.07),at4(x0+.4+Math.min(rn-.1,i*.8),Math.min(h,(i+.5)*h/m)+.47,z1+1.5)]);L.push([B(Math.hypot(rn,h),.07,.07),at4(x0+.4+rn/2,h/2+1,z1+1.5,0,0,sl)]);}
 deco(L,M(WD,'wood'));}

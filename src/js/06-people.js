// ---------- people ----------
// A guard's weapon is one mesh, and each of his joints carries one mesh, with the colours written into the vertices: a
// guard is about a dozen draws instead of forty-five.
const HUM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,flatShading:true}),GUNG=[];
function gunMesh(par,k){const r=new THREE.Group();r.position.set(.16,-.18,-.62);par.add(r);
 if(!GUNG[k]){const L=[],m=(w,h,d,c,x,y,z)=>L.push([BV(w,h,d,.01),new THREE.Matrix4().makeTranslation(x,y,z),c]);
  if(k===0){m(.07,.11,.7,0x2b2b26,0,0,0);m(.035,.035,.5,0x1c1c1a,0,.02,-.58);m(.06,.15,.3,0x4a3524,0,-.03,.48);m(.05,.06,.24,0x1c1c1a,0,.1,-.05);m(.05,.14,.08,0x1c1c1a,0,-.11,-.1);}
  else if(k===1){m(.07,.12,.55,0x30302c,0,0,.05);m(.04,.04,.32,0x1c1c1a,0,.02,-.38);m(.06,.13,.22,0x30302c,0,-.02,.42);m(.05,.24,.09,0x1c1c1a,0,-.17,-.02);m(.04,.05,.12,0x1c1c1a,0,.09,.05);}
  else{m(.05,.1,.22,0x1c1c1a,0,.03,-.05);m(.045,.14,.06,0x1c1c1a,0,-.06,.03);m(.045,.045,.18,0x3a3a36,0,.04,-.25);}GUNG[k]=joinGeo(L);}
 const q=new THREE.Mesh(GUNG[k],HUM);q.castShadow=true;r.add(q);return r;}
const blobGeo=new THREE.PlaneGeometry(1.6,1.6),blobMat=new THREE.MeshBasicMaterial({map:softTex,color:0,transparent:true,opacity:.4,depthWrite:false}),tint=c=>{const k=.82+Math.random()*.34,f=v=>Math.min(255,v*k)|0;return f(c>>16)<<16|f(c>>8&255)<<8|f(c&255);};
// The shapes that hang off one joint are joined into one mesh. Built once for each look and shared; cleared when a map loads.
const HGC={};
function joinGeo(list){let n=0;const gs=list.map(([geo,mt])=>{const q=geo.index?geo.toNonIndexed():geo.clone();q.applyMatrix4(mt);n+=q.attributes.position.count;return q;}),pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=new Float32Array(n*3);let o=0;
 gs.forEach((q,k)=>{const c=q.attributes.position.count,h=list[k][2]||0xffffff,r=(h>>16)/255,g=(h>>8&255)/255,b=(h&255)/255;pos.set(q.attributes.position.array,o*3);nor.set(q.attributes.normal.array,o*3);if(q.attributes.uv)uv.set(q.attributes.uv.array,o*2);for(let i=o;i<o+c;i++){col[i*3]=r;col[i*3+1]=g;col[i*3+2]=b;}o+=c;q.dispose();});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('color',new THREE.BufferAttribute(col,3));return g;}
// A person: hips, a jointed leg and arm each side, torso and head. Soldiers carry a plate carrier, pouches, pads, a radio
// and a helmet with a rim and chin strap. Forward is -z. The hit shapes at the end are separate and unchanged.
function makeHuman(o){const g=new THREE.Group();g.rotation.order='YXZ';g.userData.dyn=1;const hits=[],skin=o.skin||0xa8754f,armed=o.gun!==undefined,mil=armed&&!o.plain,dk=(c,k)=>((c>>16)*k|0)<<16|((c>>8&255)*k|0)<<8|((c&255)*k|0),mx=(a,b,k)=>((a>>16)+((b>>16)-(a>>16))*k|0)<<16|((a>>8&255)+((b>>8&255)-(a>>8&255))*k|0)<<8|((a&255)+((b&255)-(a&255))*k|0);
 const COL={c:o.cloth,j:dk(o.cloth,.74),g:o.gear,h:mx(o.gear,0x8a7f66,.38),s:skin,d:0x2a221a,k:0x14110e,m:0x8a8a84,r:0xc0281e,x:o.sash||0,y:o.scarf||0,z:o.hat||0},pv=[],B=[],eu=new THREE.Euler();
 const piv=(p,x,y,z)=>{const n=new THREE.Group();n.position.set(x,y,z);p.add(n);n.userData.pi=pv.length;pv.push(n);return n;};
 const put=(p,geo,c,x,y,z,rx,ry,rz,sx,sy,sz)=>B.push([p.userData.pi,c,geo,new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(eu.set(rx||0,ry||0,rz||0)),new V3(sx||1,sy||1,sz||1))]),
  bx=(p,w,h,d,c,x,y,z,r,rx,ry,rz)=>put(p,BV(w,h,d,r===undefined?.02:r),c,x,y,z,rx,ry,rz),cyl=(p,r1,r2,h,n,c,x,y,z,rx,ry,rz)=>put(p,new THREE.CylinderGeometry(r1,r2,h,n),c,x,y,z,rx,ry,rz);
 const hip=piv(g,0,.9,0),up=piv(hip,0,0,0);
 const leg=s=>{const h=piv(hip,s*.13,0,0),k=piv(h,0,-.46,0);bx(h,.22,.46,.25,'c',0,-.23,0,.04);if(mil&&s>0){bx(h,.07,.2,.13,'g',.125,-.2,-.01,.015);bx(h,.23,.035,.27,'d',0,-.13,0,.01);bx(h,.225,.035,.265,'d',0,-.29,0,.01);}
  bx(k,.18,.13,.225,'j',0,.01,0,.035);if(mil)bx(k,.17,.16,.07,'g',0,0,-.135,.022);bx(k,.17,.34,.2,'c',0,-.2,0,.03);bx(k,.185,.05,.215,'j',0,-.3,0,.012);
  bx(k,.19,.13,.25,'d',0,-.36,0,.03);bx(k,.19,.09,.15,'d',0,-.385,-.17,.03);bx(k,.2,.03,.4,'k',0,-.428,-.06,.008);return{h,k};};
 const L=leg(-1),R=leg(1);
 bx(up,.5,.2,.3,'c',0,.1,0,.035);bx(up,.48,.24,.29,'c',0,.3,0,.03);bx(up,.58,.3,.34,'c',0,.53,0,.045);bx(up,.54,.07,.33,'d',0,.03,0,.012);bx(up,.08,.06,.02,'m',0,.03,-.172,.006);
 bx(up,.26,.07,.26,'j',0,.69,0,.02);bx(up,.15,.1,.15,'s',0,.72,0,.03);put(up,new THREE.SphereGeometry(.19,12,9),'s',0,.88,0);bx(up,.2,.1,.2,'s',0,.785,-.03,.04);bx(up,.04,.06,.05,'s',0,.865,-.19,.012);for(const sd of[-1,1]){put(up,BX(.045,.035,.03),'k',sd*.07,.9,-.178);bx(up,.03,.07,.05,'s',sd*.19,.88,.01,.01);}
 if(mil){bx(up,.56,.16,.36,'g',0,.28,0,.02);bx(up,.42,.34,.07,'g',0,.5,-.185,.025);bx(up,.42,.36,.07,'g',0,.49,.185,.025);for(const sd of[-1,1])bx(up,.09,.045,.4,'h',sd*.17,.695,0,.012);
  for(const x of[-.135,0,.135]){bx(up,.11,.16,.06,'h',x,.31,-.235,.012);bx(up,.115,.04,.066,'g',x,.375,-.237,.008);}
  bx(up,.07,.13,.05,'k',-.2,.6,-.215,.01);cyl(up,.006,.006,.26,5,'k',-.225,.79,-.2);bx(up,.12,.09,.035,'h',.13,.6,-.228,.008);bx(up,.12,.03,.03,'h',0,.69,.205,.008);bx(up,.13,.13,.09,'g',-.2,.1,-.19,.015);bx(up,.13,.13,.09,'g',.06,.1,-.2,.015);}
 else for(const sd of[-1,1])bx(up,.12,.1,.02,'j',sd*.14,.55,-.172,.006);
 if(o.pack){bx(up,.4,.44,.18,'g',0,.4,.3,.03);bx(up,.42,.08,.2,'h',0,.62,.3,.02);cyl(up,.075,.075,.42,8,'j',0,.71,.3,0,0,Math.PI/2);for(const sd of[-1,1])bx(up,.08,.2,.12,'h',sd*.24,.34,.3,.02);}
 if(o.beret){cyl(up,.22,.2,.1,10,'r',.04,1.05,0);cyl(up,.2,.2,.035,10,'k',0,.995,0);}
 else if(o.head==='wrap'){put(up,new THREE.SphereGeometry(.22,10,8),'y',0,.94,.03,0,0,0,1,.82,1.05);bx(up,.3,.1,.3,'y',0,.7,0,.03);bx(up,.1,.26,.04,'y',.12,.6,.17,.012);}
 if(o.hat){cyl(up,.34,.34,.03,12,'z',0,1.04,0);cyl(up,.19,.2,.16,12,'z',0,1.12,0);}
 if(o.sash){bx(up,.64,.12,.42,'x',0,.14,0,.02);bx(up,.16,.5,.03,'x',.14,.42,-.21,.008);}
 let hat=null;if(!o.beret&&o.head!=='wrap'){if(o.head==='cap'){hat=piv(up,0,1.02,0);bx(hat,.36,.11,.36,'g',0,0,0,.035);bx(hat,.3,.03,.18,'g',0,-.04,-.25,.01);bx(hat,.05,.02,.05,'h',0,.06,0,.006);}
  else if(o.helmet!==false){hat=piv(up,0,.92,0);put(hat,new THREE.SphereGeometry(.225,12,6,0,Math.PI*2,0,Math.PI/2),'g',0,0,0);cyl(hat,.236,.24,.035,12,'h',0,.004,0);for(const sd of[-1,1]){bx(hat,.03,.1,.17,'g',sd*.218,-.045,.03,.01);bx(hat,.014,.19,.03,'k',sd*.15,-.135,-.06,.004,0,0,-sd*.42);}bx(hat,.07,.05,.03,'k',0,.11,-.212,.008);bx(hat,.1,.03,.05,'k',0,-.238,-.13,.01);}}
 const blind=o.blind?(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.08,10),M(0x222222));m.position.set(0,.9,0);m.castShadow=true;up.add(m);return m;})():null;
 const gun=piv(up,0,.58,0),hand=mil?'d':'s';
 const arm=s=>{const sh=piv(gun,s*.37,.02,0),el=piv(sh,0,-.34,0);bx(sh,.17,.13,.2,mil?'g':'j',0,-.02,0,.04);bx(sh,.14,.28,.16,'c',0,-.2,0,.03);if(mil)bx(sh,.02,.08,.09,'h',s*.072,-.15,0,.004);
  bx(el,.135,.1,.155,'j',0,0,0,.03);if(mil)bx(el,.12,.13,.05,'g',0,-.02,.085,.015);bx(el,.12,.27,.14,'c',0,-.17,0,.03);bx(el,.125,.04,.145,'j',0,-.29,0,.01);bx(el,.115,.09,.13,hand,0,-.345,0,.03);bx(el,.1,.05,.11,hand,0,-.405,-.01,.02);bx(el,.04,.06,.05,hand,-s*.065,-.35,-.04,.012);return{sh,el};};
 const aL=arm(-1),aR=arm(1),guns=[];
 // join what was listed, or reuse the joined shapes if a guard of this kind has been built before
 const sig=[armed,mil,!!o.pack,!!o.beret,o.head||'',o.helmet!==false,!!o.hat,!!o.sash,o.cloth,o.gear,skin,o.sash||0,o.scarf||0,o.hat||0].join();let J=HGC[sig];
 if(!J){const by=new Map();for(const[pi,c,geo,mt]of B){if(!by.has(pi))by.set(pi,[]);by.get(pi).push([geo,mt,COL[c]]);}J=HGC[sig]=[...by].map(([pi,l])=>({pi,geo:joinGeo(l)}));}
 for(const q of J){const m=new THREE.Mesh(q.geo,HUM);m.castShadow=true;pv[q.pi].add(m);}
 if(armed){if(o.gun==='all')for(let k=0;k<3;k++)guns.push(gunMesh(gun,k));else guns.push(gunMesh(gun,o.gun));
  aR.sh.rotation.set(.5,0,-.3);aR.el.rotation.x=1.2;aL.sh.rotation.set(1.2,0,.7);aL.el.rotation.x=.2;}
 const hb=(geo,y,part)=>{const m=new THREE.Mesh(geo,hitMat);m.position.y=y;m.userData.part=part;hip.add(m);hits.push(m);};
 hb(BX(.8,1.5,.65),-.12,'body');hb(new THREE.SphereGeometry(.29,8,6),.9,'head');
 const blob=new THREE.Mesh(blobGeo,blobMat);blob.rotation.x=-Math.PI/2;blob.position.y=.04;g.add(blob);
 return{blob,g,hits,hip,up,gun,guns,L,R,aL,aR,armed,blind,hat,bound:!!o.bound};}
// a seated body: on a seat with the feet on the floor, or astride a motorbike and leaning to the bars
function sit(h,bike){h.hip.position.y=bike?.62:.5;for(const[q,s]of[[h.L,1],[h.R,-1]]){q.h.rotation.x=bike?1.2:1.45;q.h.rotation.z=s*(bike?.32:.08);q.k.rotation.x=bike?-1.5:-1.45;}h.up.rotation.x=bike?-.32:-.04;h.up.rotation.y=0;if(h.armed){h.gun.position.y=.58;h.gun.rotation.z=0;}}
function pose(h,ph,amp,cr){const s=Math.sin(ph),c=Math.cos(ph);
 h.hip.position.y=.9-.38*cr+Math.cos(ph*2)*.035*amp;
 h.L.h.rotation.x=s*amp+cr;h.L.k.rotation.x=-1.5*amp*Math.max(0,c)-cr*1.9;
 h.R.h.rotation.x=-s*amp+cr;h.R.k.rotation.x=-1.5*amp*Math.max(0,-c)-cr*1.9;
 h.up.rotation.x=-.14*amp-.2*cr;h.up.rotation.y=s*amp*.14;
 if(h.armed){h.gun.position.y=.58+Math.cos(ph*2+.6)*.02*amp;h.gun.rotation.z=s*amp*.06;}
 else if(h.bound){for(const a of[h.aL,h.aR]){a.sh.rotation.x=-.55;a.el.rotation.x=0;}}
 else{h.aL.sh.rotation.x=-s*amp*.9;h.aR.sh.rotation.x=s*amp*.9;h.aL.el.rotation.x=h.aR.el.rotation.x=.25+amp*.5;}}
const runMark=new THREE.Mesh(new THREE.OctahedronGeometry(.35),new THREE.MeshBasicMaterial({color:0xff5ad1,fog:false}));runMark.visible=false;scene.add(runMark);
const pm=makeHuman({cloth:0x56603c,gear:0x3a4027,skin:0x9b6a46,gun:'all'});scene.add(pm.g);pm.guns.forEach(g=>{g.position.x=.3;g.position.y=-.1;g.position.z=-.5;});pm.aR.sh.rotation.set(.75,0,-.05);pm.aR.el.rotation.x=1.25;pm.aL.sh.rotation.set(1.25,0,.95);pm.aL.el.rotation.x=.25;pm.sup=new THREE.Mesh(BX(.055,.055,.2),M(0x0e0e0e));pm.sup.position.set(0,.02,-.92);pm.guns[0].add(pm.sup);

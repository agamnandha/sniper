// ---------- people ----------
function gunMesh(par,k){const r=new THREE.Group();r.position.set(.16,-.18,-.62);par.add(r);
 const m=(w,h,d,c,x,y,z)=>{const q=new THREE.Mesh(BX(w,h,d),M(c));q.position.set(x,y,z);q.castShadow=true;r.add(q);};
 if(k===0){m(.07,.11,.7,0x2b2b26,0,0,0);m(.035,.035,.5,0x1c1c1a,0,.02,-.58);m(.06,.15,.3,0x4a3524,0,-.03,.48);m(.05,.06,.24,0x1c1c1a,0,.1,-.05);m(.05,.14,.08,0x1c1c1a,0,-.11,-.1);}
 else if(k===1){m(.07,.12,.55,0x30302c,0,0,.05);m(.04,.04,.32,0x1c1c1a,0,.02,-.38);m(.06,.13,.22,0x30302c,0,-.02,.42);m(.05,.24,.09,0x1c1c1a,0,-.17,-.02);m(.04,.05,.12,0x1c1c1a,0,.09,.05);}
 else{m(.05,.1,.22,0x1c1c1a,0,.03,-.05);m(.045,.14,.06,0x1c1c1a,0,-.06,.03);m(.045,.045,.18,0x3a3a36,0,.04,-.25);}
 return r;}
const blobGeo=new THREE.PlaneGeometry(1.6,1.6),blobMat=new THREE.MeshBasicMaterial({map:softTex,color:0,transparent:true,opacity:.4,depthWrite:false}),tint=c=>{const k=.82+Math.random()*.34,f=v=>Math.min(255,v*k)|0;return f(c>>16)<<16|f(c>>8&255)<<8|f(c&255);};
function makeHuman(o){const g=new THREE.Group();g.rotation.order='YXZ';const hits=[],skin=o.skin||0xa8754f;
 const mesh=(p,geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m;};
 const piv=(p,x,y,z)=>{const n=new THREE.Group();n.position.set(x,y,z);p.add(n);return n;};
 const hip=piv(g,0,.9,0),up=piv(hip,0,0,0);
 const leg=s=>{const h=piv(hip,s*.13,0,0);mesh(h,BX(.21,.5,.25),o.cloth,0,-.23,0);const k=piv(h,0,-.46,0);mesh(k,BX(.19,.4,.22),o.cloth,0,-.2,0);mesh(k,BX(.2,.1,.32),0x2a221a,0,-.39,-.04);return{h,k};};
 const L=leg(-1),R=leg(1);
 mesh(up,BX(.58,.68,.34),o.cloth,0,.34,0);mesh(up,BX(.62,.42,.4),o.gear,0,.4,0);mesh(up,new THREE.SphereGeometry(.19,10,8),skin,0,.88,0);mesh(up,BX(.16,.1,.16),skin,0,.71,0);mesh(up,BX(.6,.08,.36),0x2a241c,0,.04,0);for(const sd of[-1,1])mesh(up,BX(.045,.035,.03),0x1a1410,sd*.07,.9,-.178).castShadow=false;
 if(o.pack)mesh(up,BX(.4,.44,.18),o.gear,0,.4,.27);if(o.gun!==undefined)for(const px of[-.19,.03])mesh(up,BX(.14,.14,.1),o.gear,px,.2,-.22);
 let hat=null;if(o.beret)mesh(up,new THREE.CylinderGeometry(.22,.2,.1,10),0xc0281e,.04,1.05,0);
 else if(o.head==='wrap'){mesh(up,new THREE.SphereGeometry(.22,10,8),o.scarf,0,.94,.03).scale.set(1,.82,1.05);mesh(up,BX(.3,.1,.3),o.scarf,0,.7,0);}
 else if(o.head==='cap'){hat=mesh(up,BX(.36,.11,.36),o.gear,0,1.02,0);mesh(up,BX(.3,.03,.16),o.gear,0,.98,-.24);}
 else if(o.helmet!==false)hat=mesh(up,new THREE.SphereGeometry(.225,10,6,0,Math.PI*2,0,Math.PI/2),o.gear,0,.92,0);
 if(o.hat){mesh(up,new THREE.CylinderGeometry(.34,.34,.03,12),o.hat,0,1.04,0);mesh(up,new THREE.CylinderGeometry(.19,.2,.16,12),o.hat,0,1.12,0);}
 if(o.sash){mesh(up,BX(.64,.12,.42),o.sash,0,.14,0);mesh(up,BX(.16,.5,.03),o.sash,.14,.42,-.21);}
 const blind=o.blind?mesh(up,new THREE.CylinderGeometry(.2,.2,.08,10),0x222222,0,.9,0):null;
 const gun=piv(up,0,.58,0),armed=o.gun!==undefined;
 const arm=s=>{const sh=piv(gun,s*.37,.02,0);mesh(sh,BX(.15,.36,.17),o.cloth,0,-.17,0);const el=piv(sh,0,-.34,0);mesh(el,BX(.13,.32,.15),o.cloth,0,-.15,0);mesh(el,BX(.12,.1,.13),skin,0,-.33,0);return{sh,el};};
 const aL=arm(-1),aR=arm(1),guns=[];
 if(armed){if(o.gun==='all')for(let k=0;k<3;k++)guns.push(gunMesh(gun,k));else guns.push(gunMesh(gun,o.gun));
  aR.sh.rotation.set(.5,0,-.3);aR.el.rotation.x=1.2;aL.sh.rotation.set(1.2,0,.7);aL.el.rotation.x=.2;}
 const hb=(geo,y,part)=>{const m=new THREE.Mesh(geo,hitMat);m.position.y=y;m.userData.part=part;hip.add(m);hits.push(m);};
 hb(BX(.8,1.5,.65),-.12,'body');hb(new THREE.SphereGeometry(.29,8,6),.9,'head');
 const blob=new THREE.Mesh(blobGeo,blobMat);blob.rotation.x=-Math.PI/2;blob.position.y=.04;g.add(blob);
 return{blob,g,hits,hip,up,gun,guns,L,R,aL,aR,armed,blind,hat,bound:!!o.bound};}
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

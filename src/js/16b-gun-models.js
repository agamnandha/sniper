// ---------- weapon models for the menu ----------
// Detailed models of the six guns, used for the Workshop page's live picture, which shows the parts that are fitted, and by
// tools/make_previews.py for the still pictures. Everything here is built the first time it is asked for. Bevelled boxes,
// turned parts and screws, in metres, muzzle towards -z. Names in here (P, W, S and so on) are local to this block.
let GLAB=null;
function gunLab(){if(GLAB)return GLAB;const T=THREE,R=renderer,G={VM};
 // a small studio to reflect: a dark room with soft boxes above, to one side and behind
 const env=(()=>{const s=new T.Scene();s.background=new T.Color(0x07080a);const box=(w,h,c,k,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);};
  box(7,3,0xfff4e0,7,2,6,1);box(3,5,0xdfe8ff,3,7,1,-3);box(5,2,0xffffff,4,-5,2.5,-4);box(8,8,0x6b5a40,.5,0,-6,0);box(2,6,0xffffff,2.2,-1,1,7);const p=new T.PMREMGenerator(R),t=p.fromScene(s,.04).texture;p.dispose();return t;})();
 const mk=(c,m,r,o)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r,envMap:env,envMapIntensity:1},o||{})),cache={};
 const S=(c,r=.4)=>cache['s'+c+r]||(cache['s'+c+r]=mk(c,1,r)),            // steel
  P=(c,r=.62)=>cache['p'+c+r]||(cache['p'+c+r]=mk(c,0,r,{envMapIntensity:.55})), // polymer, paint, rubber
  F=(c)=>cache['f'+c]||(cache['f'+c]=mk(c,0,.93,{envMapIntensity:.25})),      // cloth
  W=(c)=>cache['w'+c]||(cache['w'+c]=mk(c,0,.48,{envMapIntensity:.45,map:grain(),bumpMap:grain(),bumpScale:.0012})), // oiled wood
  GUN=0x4a4d54,DARK=0x2e3035,BLK=0x1b1c1f,BRT=0xa6a8a6,OLV=0x3e4630,OLD=0x2e3424,TAN=0x8a7954,WOOD=0x7a4f2c;
 let gt=null;function grain(){if(gt)return gt;const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#c9c9c9';x.fillRect(0,0,256,64);for(let i=0;i<70;i++){x.strokeStyle=`rgba(${60+Math.random()*60|0},${50+Math.random()*40|0},${40+Math.random()*30|0},${.12+Math.random()*.25})`;x.lineWidth=.6+Math.random()*1.6;const y=Math.random()*64;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+Math.random()*6-3,170,y+Math.random()*6-3,256,y+Math.random()*4-2);x.stroke();}gt=new T.CanvasTexture(c);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(1,1);return gt;}
 const LENS=mk(0x10263e,.9,.05,{envMapIntensity:2.2});
 const add=(p,g,m,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q;},
  bx=(p,w,h,d,m,x,y,z,r)=>add(p,BV(w,h,d,r===undefined?Math.min(w,h,d)*.16:r),m,x,y,z),
  cz=(p,r,l,m,x,y,z,n=20,r2)=>{const q=add(p,new T.CylinderGeometry(r2===undefined?r:r2,r,l,n),m,x,y,z);q.rotation.x=Math.PI/2;return q;},   // along the barrel; r is the muzzle end
  cx=(p,r,l,m,x,y,z,n=14)=>{const q=add(p,new T.CylinderGeometry(r,r,l,n),m,x,y,z);q.rotation.z=Math.PI/2;return q;},
  cy=(p,r,l,m,x,y,z,n=14,r2)=>add(p,new T.CylinderGeometry(r2===undefined?r:r2,r,l,n),m,x,y,z),
  lat=(p,pts,m,x,y,z,n=24)=>{if(pts[0][1]>pts[pts.length-1][1])pts=pts.slice().reverse();const q=add(p,new T.LatheGeometry(pts.map(a=>new T.Vector2(a[0],a[1])),n),m,x,y,z);q.rotation.x=Math.PI/2;return q;},
  scr=(p,x,y,z,ax=0,r=.0052)=>{const q=add(p,new T.CylinderGeometry(r,r,.004,8),S(BRT,.3),x,y,z);if(ax===0)q.rotation.z=Math.PI/2;else if(ax===2)q.rotation.x=Math.PI/2;return q;},
  rail=(p,z0,z1,y,m,w=.022)=>{bx(p,w*.8,.005,Math.abs(z1-z0),m,0,y,(z0+z1)/2,.001);const n=Math.round(Math.abs(z1-z0)/.0105);for(let i=0;i<n;i++)bx(p,w,.006,.0056,m,0,y+.0052,Math.min(z0,z1)+.005+i*.0105,.0012);},
  prof=(p,pts,w,m,bev=.006)=>{const sh=new T.Shape();pts.forEach((q,i)=>i?sh.lineTo(q[0],q[1]):sh.moveTo(q[0],q[1]));const ge=new T.ExtrudeGeometry(sh,{depth:w-bev*2,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:2,curveSegments:4});ge.translate(0,0,-(w-bev*2)/2);ge.rotateY(-Math.PI/2);return add(p,ge,m,0,0,0);},
  grp=(p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.set(rx,ry,rz);p.add(g);return g;};
 const MODELS={
  // the game's own long rifle, with its hands taken away and its parts given steel and oiled wood
  rifle:(dmr)=>{G.VM.arm(dmr?'dmr':'rifle','carb',true);const src=G.VM.guns[0],hid=[];G.VM.arms.forEach(a=>{if(a.parent&&a.parent.parent===src){hid.push([a.parent,a.parent.visible]);a.parent.visible=false;}});if(G.VM.sup){hid.push([G.VM.sup,G.VM.sup.visible]);G.VM.sup.visible=false;}
   src.updateMatrixWorld(true);const g=src.clone(true);hid.forEach(([o,v])=>o.visible=v);g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(1);
   g.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;const m=o.material,c=m.color?m.color.getHex():0;if(m.roughness<.2){o.material=LENS;return;}
    o.material=c===0x5a3d26?W(0x5e3c22):c===0x4a3220?W(0x46301c):c===0x8a8a84||c===0x6a6a64?S(BRT,.28):c===0x161616?P(0x151515,.8):c===0x2b2b26?S(0x40434a,.36):S(0x2b2d32,.4);});return g;},
  dmr:()=>MODELS.rifle(true),

  carb:()=>{const g=new T.Group(),A=S(GUN,.42),D=S(DARK,.46),K=P(0x1a1b1d,.58);
   // upper and lower receivers, with the pins and controls of the left side
   bx(g,.048,.05,.2,A,0,.03,-.03,.006);bx(g,.044,.046,.17,A,0,-.016,.005,.006);bx(g,.046,.03,.06,A,0,-.03,-.095,.006).rotation.x=.3;
   bx(g,.003,.02,.07,P(0x0a0a0a,.4),-.0245,.03,-.03,.001);bx(g,.004,.022,.074,D,-.0258,.012,-.03,.001);cx(g,.009,.012,D,-.026,.034,.03,10);cz(g,.006,.02,D,-.03,.03,.045,8);
   scr(g,-.023,-.012,-.085);scr(g,-.023,-.008,.075);scr(g,-.0235,-.022,.02,0,.007);bx(g,.004,.006,.026,D,-.024,-.018,.036,.001).rotation.x=.5;bx(g,.004,.016,.012,D,-.024,-.004,-.05,.001);
   // flat top rail, a small reflex sight on it, and a folded rear sight
   rail(g,-.125,.065,.057,D);bx(g,.034,.012,.06,K,0,.072,-.005,.003);bx(g,.004,.034,.05,K,-.016,.092,-.005,.0015);bx(g,.004,.034,.05,K,.016,.092,-.005,.0015);bx(g,.036,.005,.052,K,0,.111,-.005,.0015);
   add(g,new T.PlaneGeometry(.027,.03),mk(0x30100c,.2,.05,{envMapIntensity:1.6,transparent:true,opacity:.55,side:T.DoubleSide}),0,.093,-.026);add(g,new T.SphereGeometry(.0022,8,6),new T.MeshBasicMaterial({color:0xff3a22}),0,.093,-.0255);
   cx(g,.005,.008,D,.02,.078,.012,8);bx(g,.03,.008,.04,D,0,.066,.05,.002);
   // hand guard: an eight-sided tube with two rows of slots and a rail on top
   {const h=cz(g,.027,.3,A,0,.028,-.28,8);h.rotation.y=Math.PI/8;rail(g,-.43,-.13,.0535,D);
    for(const s of[-1,1])for(let i=0;i<6;i++){bx(g,.003,.009,.03,P(0x08080a,.5),s*.0252,.036,-.165-i*.045,.001);bx(g,.003,.009,.03,P(0x08080a,.5),s*.0252,.016,-.1875-i*.045,.001);}
    cz(g,.029,.012,D,0,.028,-.132,8).rotation.y=Math.PI/8;cz(g,.0285,.008,D,0,.028,-.43,8).rotation.y=Math.PI/8;}
   // barrel, gas block, a folding front sight and a slotted flash hider
   cz(g,.0085,.24,D,0,.028,-.53,16);bx(g,.024,.028,.03,D,0,.03,-.47,.004);
   lat(g,[[.0085,.03],[.0115,.026],[.0115,-.03],[.01,-.034],[.006,-.034]],S(BLK,.38),0,.028,-.67,16);for(let i=0;i<6;i++){const q=bx(g,.0025,.006,.034,P(0x050505,.5),0,.028,-.672,.0008);q.position.x=Math.cos(i*1.047)*.0112;q.position.y=.028+Math.sin(i*1.047)*.0112;q.rotation.z=i*1.047+Math.PI/2;}
   bx(g,.02,.008,.03,D,0,.064,-.41,.002);bx(g,.004,.03,.006,D,0,.082,-.41,.001);for(const s of[-1,1])bx(g,.003,.024,.014,D,s*.009,.078,-.41,.001);
   // magazine with its ribs, grip, trigger and guard
   {const m=grp(g,0,-.04,-.085,.14);bx(m,.024,.085,.062,K,0,-.04,0,.004);const m2=grp(m,0,-.082,0,.12);g.userData.mag=m2;bx(m2,.024,.09,.062,K,0,-.04,0,.004);bx(m2,.027,.008,.066,P(0x0d0d0e,.5),0,-.087,0,.003);for(const s of[-1,1]){bx(m,.002,.07,.01,P(0x0d0d0e,.5),s*.0125,-.04,.012,.0006);bx(m2,.002,.07,.01,P(0x0d0d0e,.5),s*.0125,-.04,.012,.0006);}}
   {const h=grp(g,0,-.04,.075,-.3);bx(h,.034,.1,.046,K,0,-.05,0,.009);for(let i=0;i<5;i++)bx(h,.036,.004,.03,P(0x0c0c0d,.6),0,-.03-i*.014,0,.001);bx(h,.036,.008,.05,P(0x0c0c0d,.6),0,-.101,0,.003);}
   bx(g,.012,.005,.075,D,0,-.068,.0,.002);bx(g,.012,.03,.005,D,0,-.054,-.036,.002);bx(g,.006,.026,.008,S(BRT,.3),0,-.05,.012,.002).rotation.x=-.35;
   // buffer tube and a sliding stock with its latch and butt pad
   cz(g,.0165,.2,D,0,.022,.2,16);cz(g,.02,.012,D,0,.022,.098,16);
   prof(g,[[.15,.046],[.335,.046],[.335,-.085],[.3,-.085],[.235,-.012],[.15,-.004]],.036,K,.007);bx(g,.038,.135,.016,P(0x0e0e0f,.85),0,-.02,.342,.005);bx(g,.02,.008,.04,D,0,-.012,.2,.002);
   for(const s of[-1,1])bx(g,.003,.03,.05,P(0x0a0a0b,.5),s*.0182,-.045,.3,.001);return g;},

  shot:()=>{const g=new T.Group(),A=S(0x30333a,.38),D=S(DARK,.44),WD=W(0x64402a),WD2=W(0x46301c);
   // receiver with its loading and ejection ports, bolt, safety and trigger group
   bx(g,.046,.074,.24,A,0,0,0,.008);bx(g,.003,.024,.085,P(0x070707,.4),.0236,.012,-.03,.001);bx(g,.004,.02,.05,S(BRT,.25),.0238,.012,-.012,.001);cx(g,.0045,.016,S(BRT,.3),.03,.012,-.03,8);
   bx(g,.03,.004,.09,P(0x070707,.4),0,-.0375,-.04,.001);cx(g,.006,.05,D,0,.012,.085,10);scr(g,-.0235,-.018,.07);scr(g,-.0235,-.018,-.07);scr(g,.0235,-.02,.08);
   bx(g,.012,.005,.085,D,0,-.068,.05,.002);bx(g,.012,.03,.005,D,0,-.054,.01,.002);bx(g,.012,.03,.005,D,0,-.054,.092,.002);bx(g,.006,.026,.008,S(BRT,.3),0,-.05,.058,.002).rotation.x=-.35;
   // barrel over the magazine tube, joined by a clamp, with a bead at the muzzle
   cz(g,.0128,.62,A,0,.018,-.43,20);lat(g,[[.0128,.02],[.0145,.016],[.0145,-.02],[.011,-.02]],A,0,.018,-.74,20);cz(g,.0105,.005,P(0x050505,.5),0,.018,-.7605,16);
   cz(g,.0118,.47,A,0,-.014,-.355,20);lat(g,[[.0118,.016],[.014,.012],[.014,-.012],[.011,-.018],[0,-.018]],D,0,-.014,-.6,16);
   bx(g,.036,.05,.02,D,0,.002,-.56,.004);scr(g,-.0185,.002,-.56);add(g,new T.SphereGeometry(.0036,10,8),S(0xd8b45a,.3),0,.035,-.735);
   bx(g,.01,.004,.2,D,0,.039,0,.001);
   // the wooden pump, cut with finger grooves, on its two action bars
   bx(g,.054,.052,.22,WD,0,-.016,-.3,.016);for(let i=0;i<10;i++)bx(g,.056,.038,.006,WD2,0,-.016,-.21-i*.02,.002);for(const s of[-1,1])bx(g,.003,.008,.12,D,s*.016,-.02,-.15,.001);
   // wrist and butt of the stock, with a chequered grip and a rubber pad
   prof(g,[[.11,.03],[.21,.022],[.47,.004],[.47,-.122],[.32,-.086],[.225,-.05],[.185,-.078],[.14,-.066],[.11,-.036]],.042,WD,.009);
   bx(g,.044,.13,.02,P(0x141414,.88),0,-.059,.482,.007);bx(g,.045,.132,.004,P(0x5a1a14,.7),0,-.059,.4705,.001);
   return g;},

  lmg:()=>{const g=new T.Group(),A=S(0x34373c,.44),D=S(DARK,.48),K=P(0x18191b,.6),GR=P(OLV,.7);
   // long receiver with a hinged top cover, feed tray and rail
   bx(g,.058,.08,.4,A,0,0,-.02,.008);bx(g,.06,.03,.22,A,0,.052,-.06,.008);bx(g,.05,.012,.03,D,0,.064,.06,.003);rail(g,-.15,.03,.07,D);cx(g,.006,.07,D,0,.05,.055,8);
   bx(g,.004,.022,.07,P(0x070707,.4),.03,.016,.06,.001);cx(g,.006,.03,S(BRT,.3),.042,-.004,.12,8);bx(g,.01,.012,.024,D,.05,-.004,.12,.003);
   for(const z of[-.19,-.06,.08,.16])scr(g,-.0295,-.02,z);scr(g,.0295,-.02,.16);scr(g,.0295,-.02,-.19);
   // the belt: brass rounds in steel links running from the box up into the tray
   for(let i=0;i<7;i++){const a=i/6,X=.036+a*.04,Y=.042-a*a*.1;cz(g,.0048,.06,S(0xc79a3e,.3),X,Y,-.075,10);cz(g,.0035,.016,S(0xb87333,.35),X,Y,-.113,8,.0012);bx(g,.012,.004,.02,D,X,Y+.006,-.07,.001);}
   // ammunition box of painted steel, hung under the left side
   bx(g,.105,.115,.125,GR,.05,-.105,-.07,.008);bx(g,.11,.014,.13,P(OLD,.7),.05,-.044,-.07,.004);bx(g,.004,.03,.02,D,.1035,-.06,-.07,.001);bx(g,.004,.06,.09,P(OLD,.7),.1035,-.112,-.07,.001);for(const z of[-.12,-.02])bx(g,.006,.1,.012,D,.104,-.1,z,.001);
   // heavy barrel in a slotted heat shield, with carry handle, gas tube, front sight and flash hider
   cz(g,.013,.5,D,0,.02,-.47,20);{const h=cz(g,.022,.22,A,0,.02,-.34,12);for(let i=0;i<5;i++)for(const a of[.5,1.57,2.6]){const q=bx(g,.004,.01,.028,P(0x060606,.5),Math.cos(a)*.0218,.02+Math.sin(a)*.0218,-.255-i*.042,.001);q.rotation.z=a-Math.PI/2;}}
   cz(g,.008,.3,D,0,-.012,-.37,12);bx(g,.026,.05,.03,D,0,.006,-.53,.004);bx(g,.004,.034,.008,D,0,.05,-.53,.001);for(const s of[-1,1])bx(g,.003,.03,.016,D,s*.012,.048,-.53,.001);
   lat(g,[[.013,.03],[.017,.024],[.019,-.03],[.016,-.036],[.009,-.036]],S(BLK,.4),0,.02,-.75,16);
   bx(g,.01,.03,.008,D,.012,.078,-.24,.002).rotation.x=.5;bx(g,.01,.03,.008,D,.012,.078,-.33,.002).rotation.x=-.5;bx(g,.012,.01,.1,K,.012,.092,-.285,.004);
   // grip, trigger and guard
   {const h=grp(g,0,-.04,.1,-.28);bx(h,.036,.105,.048,K,0,-.052,0,.01);for(let i=0;i<5;i++)bx(h,.038,.004,.03,P(0x0c0c0d,.6),0,-.03-i*.015,0,.001);}
   bx(g,.012,.005,.08,D,0,-.068,.03,.002);bx(g,.012,.03,.005,D,0,-.054,-.008,.002);bx(g,.006,.026,.008,S(BRT,.3),0,-.05,.04,.002).rotation.x=-.35;
   // skeleton stock: two bars to a butt plate with a shoulder rest
   bx(g,.02,.02,.22,D,0,.022,.29,.005);bx(g,.02,.02,.24,D,0,-.03,.28,.005).rotation.x=-.16;bx(g,.036,.13,.02,A,0,-.012,.4,.006);bx(g,.038,.132,.012,P(0x121212,.85),0,-.012,.414,.005);bx(g,.03,.01,.06,A,0,.058,.385,.003);bx(g,.05,.05,.03,A,0,.0,.185,.006);return g;},

  // the silenced pistol
  pistol:()=>{const g=new T.Group(),A=S(0x3a3d43,.34),D=S(DARK,.44),K=P(0x1b1c1e,.58);
   // slide with its serrations, ejection port, sights and the barrel showing at the muzzle
   bx(g,.029,.032,.19,A,0,.03,-.03,.005);for(let i=0;i<7;i++)bx(g,.0305,.022,.003,S(0x202226,.5),0,.03,.022+i*.0065,.0006);bx(g,.004,.014,.036,P(0x060606,.4),.0135,.036,-.045,.001);bx(g,.02,.003,.034,S(BRT,.25),0,.0452,-.045,.001);
   bx(g,.005,.007,.008,D,0,.05,-.115,.001);bx(g,.016,.007,.008,D,0,.05,.052,.001);add(g,new T.SphereGeometry(.0016,8,6),new T.MeshBasicMaterial({color:0xf2f2f2}),0,.051,-.1108);
   cz(g,.0075,.016,S(0x5a5d62,.3),0,.031,-.13,16);cz(g,.004,.01,D,0,.019,-.127,10);
   // the suppressor it is always fitted with
   lat(g,[[.0075,.062],[.0142,.058],[.0142,.02],[.013,.017],[.013,.012],[.0142,.009],[.0142,-.058],[.012,-.062],[.0045,-.062],[.0045,-.056]],S(BLK,.42),0,.031,-.2,24);
   // frame with an accessory rail under the dust cover, slide stop and take-down catch
   prof(g,[[-.105,.016],[.062,.016],[.074,.008],[.068,-.018],[.086,-.1],[.046,-.108],[.03,-.03],[.024,-.016],[-.105,-.002]],.028,K,.004);for(let i=0;i<4;i++)bx(g,.03,.006,.006,K,0,-.006,-.095+i*.012,.0012);bx(g,.003,.006,.03,D,-.0148,.012,-.012,.001);bx(g,.003,.008,.012,D,-.0148,.01,-.05,.001);scr(g,-.0145,.008,.035,0,.004);
   // stippled grip panels, magazine base, trigger and guard
   for(const s of[-1,1])bx(g,.002,.062,.03,P(0x0e0e0f,.78),s*.0146,-.058,.058,.0006).rotation.x=.21;bx(g,.03,.008,.056,P(0x0d0d0e,.55),0,-.108,.066,.003).rotation.x=.16;
   bx(g,.01,.004,.05,K,0,-.04,-.015,.0015);bx(g,.01,.032,.004,K,0,-.024,-.04,.0015);bx(g,.005,.022,.006,S(0x25272a,.4),0,-.016,-.012,.0015).rotation.x=-.3;return g;},
 };
 // ---- fitted parts. A part hides what it replaces and adds its own pieces; SPEC says where things are on each gun:
 // by, br the barrel's height and radius, zd where the muzzle fitting starts, bip where a bipod hangs, top where an optic sits
 // (height, place along the gun, and the span of any sight it replaces), st where the stock begins.
 const SPEC={rifle:{by:.012,br:.0105,zd:-.955,bip:[-.052,-.47]},dmr:{by:.012,br:.0105,zd:-.955,bip:[-.052,-.47]},carb:{by:.028,br:.0085,zd:-.635,top:[.0655,-.03,-.045,.03],st:.091},
   shot:{by:.018,br:.0128,zd:-.715,st:.1},lmg:{by:.02,br:.013,zd:-.715,bip:[-.004,-.6],top:[.0725,-.06,0,0],st:.155},pistol:{}},
  seen=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true;},
  bbOf=o=>{const b=new T.Box3();o.updateMatrixWorld(true);o.traverse(q=>{if(q.isMesh&&seen(q)){if(!q.geometry.boundingBox)q.geometry.computeBoundingBox();b.union(q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld));}});return b;},
  each=(g,f)=>{g.updateMatrixWorld(true);for(const c of g.children.slice()){if(!c.visible)continue;const b=bbOf(c);if(!b.isEmpty())f(c,b);}},
  BLK2=()=>S(0x1b1c1f,.38),TUBE=()=>cache.tube||(cache.tube=mk(0x1d1e21,1,.42,{side:T.DoubleSide})),
  bipodAt=(g,y,z)=>{const A=S(GUN,.42),D=S(DARK,.46),b=grp(g);bx(b,.03,.03,.03,D,0,y,z,.004);for(const s of[-1,1]){const l=grp(b,s*.012,y-.008,z,.8,0,s*.42);bx(l,.011,.26,.011,A,0,-.13,0,.003);bx(l,.014,.07,.014,D,0,-.2,0,.003);bx(l,.03,.008,.03,D,0,-.262,0,.003);}},
  brakeAt=(g,y,z,r)=>{const R2=Math.max(.0175,r*1.8),B=BLK2(),H=P(0x050505,.5);lat(g,[[r*1.02,.012],[R2*.78,.008],[R2*.78,-.006],[R2,-.01],[R2,-.078],[R2*.8,-.084],[r*.85,-.084]],B,0,y,z,20);
   for(let i=0;i<3;i++){for(const s of[-1,1])bx(g,.004,R2*.95,.011,H,s*R2*.985,y,z-.024-i*.019,.001);bx(g,R2*.8,.004,.011,H,0,y+R2*.985,z-.024-i*.019,.001);}},
  scopeAt=(g,y,z)=>{const B=S(0x1d1e21,.4),K=P(0x111214,.6),q=grp(g,0,y,z),h=.045;lat(q,[[.0215,.155],[.0215,.11],[.0155,.094],[.0155,-.062],[.0265,-.098],[.0265,-.175],[.0248,-.175]],B,0,h,0,24);
   {const f=add(q,new T.CircleGeometry(.0248,22),LENS,0,h,-.172);f.rotation.y=Math.PI;add(q,new T.CircleGeometry(.0195,20),LENS,0,h,.1535);}
   for(const dz of[-.04,.05]){bx(q,.03,.014,.02,B,0,.007,dz,.002);bx(q,.012,.02,.018,B,0,.02,dz,.002);cz(q,.0185,.016,K,0,h,dz,18);}
   cy(q,.0115,.022,B,0,h+.026,.006,14);cy(q,.0125,.006,K,0,h+.039,.006,14);cx(q,.0115,.02,B,.025,h,.006,14);cx(q,.0125,.006,K,.037,h,.006,14);cz(q,.0225,.012,K,0,h,.12,20);},
  PARTS={
   long(g,s,o){const e=s.by===.012?.13:.09;each(g,(c,b)=>{if(b.max.z<s.zd)c.position.z-=e;});cz(g,s.br,e+.012,S(DARK,.46),0,s.by,s.zd-e/2,16);o.dz=e;},
   brake(g,s,o,k){const z=s.zd-(o.dz||0);each(g,(c,b)=>{if(b.max.z<z+.002)c.visible=false;});brakeAt(g,s.by,z+.004,s.br);},
   optic(g,s,o,k){if(k==='dmr'){const B=S(0x1d1e21,.4),K=P(0x111214,.6);add(g,new T.CylinderGeometry(.0425,.0425,.1,26,1,true),TUBE(),0,.088,-.365).rotation.x=Math.PI/2;cz(g,.0445,.012,K,0,.088,-.318,26);cz(g,.0445,.006,K,0,.088,-.413,26);
      cx(g,.015,.03,B,.052,.088,-.1,16);cx(g,.0165,.008,K,.069,.088,-.1,16);cy(g,.015,.03,B,0,.14,-.1,16);cy(g,.0165,.008,K,0,.157,-.1,16);return;}
    const t=s.top;if(t[3]>t[2])each(g,(c,b)=>{const z=(b.min.z+b.max.z)/2;if(b.min.y>=t[0]&&z>t[2]&&z<t[3])c.visible=false;});scopeAt(g,t[0],t[1]);},
   bipod(g,s){bipodAt(g,s.bip[0],s.bip[1]);},
   ext(g,s,o,k){const K=P(0x1a1b1d,.58),B=P(0x0d0d0e,.5),A=S(0x2b2d32,.4),D=S(DARK,.46);
    if(k==='dmr'&&o.mag){bx(o.mag,.043,.075,.074,A,0,-.166,.012,.004);bx(o.mag,.047,.01,.08,A,0,-.208,.012,.003);}   // in the hands: on the magazine itself, so it drops with it
    else if(k==='dmr'){bx(g,.043,.078,.08,A,0,-.2,-.122,.004).rotation.x=.05;bx(g,.047,.01,.085,A,0,-.243,-.124,.003).rotation.x=.05;}
    else if(k==='carb'){const m=g.userData.mag;bx(m,.024,.062,.062,K,0,-.116,0,.004);bx(m,.027,.008,.066,B,0,-.149,0,.003);for(const q of[-1,1])bx(m,.002,.05,.01,B,q*.0125,-.116,.012,.0006);}
    else if(k==='shot'){each(g,(c,b)=>{if(b.max.z<-.58&&b.min.z>-.63&&b.max.y<.002)c.visible=false;});cz(g,.0118,.135,S(0x30333a,.38),0,-.014,-.655,20);lat(g,[[.0118,.016],[.014,.012],[.014,-.012],[.011,-.018],[0,-.018]],D,0,-.014,-.735,16);bx(g,.036,.05,.02,D,0,.002,-.69,.004);}
    else{bx(g,.026,.04,.046,K,0,-.128,.071,.004).rotation.x=.16;bx(g,.031,.008,.058,B,0,-.152,.075,.003).rotation.x=.16;}},
   light(g,s,o,k){const D=S(DARK,.46),A=S(GUN,.42),K=P(0x1a1b1d,.58),PAD=P(0x101011,.86);each(g,(c,b)=>{if(b.min.z>=s.st)c.visible=false;});
    if(k==='carb'){cz(g,.011,.215,D,0,.022,.2,14);cz(g,.02,.012,D,0,.022,.098,16);bx(g,.014,.014,.205,K,0,-.03,.2,.004).rotation.x=-.27;bx(g,.03,.118,.014,PAD,0,-.02,.313,.005);bx(g,.022,.01,.09,K,0,.037,.22,.003);}
    else if(k==='shot'){const h=grp(g,0,-.03,.112,-.3);bx(h,.034,.1,.044,K,0,-.05,0,.009);for(let i=0;i<5;i++)bx(h,.036,.004,.028,P(0x0c0c0d,.6),0,-.03-i*.014,0,.001);bx(g,.046,.074,.03,S(0x30333a,.38),0,0,.128,.006);
     bx(g,.016,.016,.3,K,0,.014,.29,.004);bx(g,.016,.016,.3,K,0,-.052,.295,.004).rotation.x=-.17;bx(g,.04,.12,.016,PAD,0,-.036,.448,.006);}
    else{bx(g,.042,.042,.026,A,0,.008,.186,.005);cz(g,.012,.2,D,0,.02,.29,14);bx(g,.013,.013,.2,K,0,-.043,.29,.004).rotation.x=-.3;bx(g,.013,.09,.013,K,0,-.03,.385,.004);bx(g,.03,.112,.012,PAD,0,-.02,.396,.004);}}},
  // fit puts parts onto a gun that already exists; model builds a gun and fits it
  fit=(g,k,parts,o={})=>{const s=SPEC[k];for(const p of['long','brake','optic','bipod','ext','light'])if(parts&&parts.includes(p)&&PARTS[p])PARTS[p](g,s,o,k);return o;},
  model=(k,parts)=>{const g=MODELS[k]();g.userData.dz=fit(g,k,parts).dz||0;return g;};
 // ---- the picture: the model in a small studio, fitted to the frame and drawn once into a canvas. box keeps the framing of a
 // gun steady while its parts change, by fitting the frame to the gun with every part it can take.
 const FIT={},VIEW={rifle:-.42,dmr:-.42,carb:-.42,shot:-.42,lmg:-.5,pistol:-.5};
 const picture=(cv,k,parts,all)=>{const Wd=cv.width,Hd=cv.height,sc=new T.Scene(),g=model(k,parts);sc.add(g);const az=VIEW[k],el=.2,dir=new T.Vector3(Math.cos(el)*Math.cos(az),Math.sin(el),Math.cos(el)*Math.sin(az)),cam=new T.PerspectiveCamera(16,Wd/Hd,.05,60);
  let f=FIT[k+Wd+'x'+Hd];if(!f){const bb=bbOf(model(k,all||parts)),c=bb.getCenter(new T.Vector3()),rad=bb.getSize(new T.Vector3()).length()/2,pts=[];let d=rad*8;for(let i=0;i<8;i++)pts.push(new T.Vector3(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z));
   for(let n=0;n<3;n++){cam.position.copy(c).addScaledVector(dir,d);cam.lookAt(c);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();let m=0;for(const p of pts){const q=p.clone().project(cam);m=Math.max(m,Math.abs(q.x),Math.abs(q.y));}d*=m/.96;}f=FIT[k+Wd+'x'+Hd]={c,rad,d};}
  const{c,rad,d}=f,right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),dir).normalize(),key=new T.DirectionalLight(0xfff1dc,1.25),rim=new T.DirectionalLight(0xcfe0ff,.9),fl=new T.DirectionalLight(0xffffff,.35);sc.add(new T.HemisphereLight(0xdfe6f2,0x3a3226,.55));
  key.position.copy(c).addScaledVector(dir,rad*2).addScaledVector(right,-rad*1.6).add(new T.Vector3(0,rad*3,0));rim.position.copy(c).addScaledVector(dir,-rad*3).add(new T.Vector3(0,rad*2,0)).addScaledVector(right,rad*1.5);fl.position.copy(c).addScaledVector(dir,rad*3).addScaledVector(right,rad*2);
  for(const l of[key,rim,fl]){l.target.position.copy(c);sc.add(l,l.target);}key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-rad,right:rad,top:rad,bottom:-rad,near:.01,far:rad*8});key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.0006;key.shadow.normalBias=.0012;key.shadow.radius=2.5;
  cam.position.copy(c).addScaledVector(dir,d);cam.lookAt(c);
  const rt=new T.WebGLRenderTarget(Wd,Hd,{format:T.RGBAFormat});rt.texture.encoding=R.outputEncoding;const oc=R.getClearColor(new T.Color()).getHex(),oa=R.getClearAlpha(),sh=R.shadowMap.enabled,au=R.shadowMap.autoUpdate;R.shadowMap.enabled=true;R.shadowMap.autoUpdate=true;R.shadowMap.needsUpdate=true;R.setRenderTarget(rt);R.setClearColor(0x000000,0);R.clear();R.render(sc,cam);
  const px=new Uint8Array(Wd*Hd*4);R.readRenderTargetPixels(rt,0,0,Wd,Hd,px);R.setRenderTarget(null);R.setClearColor(oc,oa);R.shadowMap.enabled=sh;R.shadowMap.autoUpdate=au;R.shadowMap.needsUpdate=true;rt.dispose();
  const x=cv.getContext('2d'),im=x.createImageData(Wd,Hd);for(let y=0;y<Hd;y++)im.data.set(px.subarray((Hd-1-y)*Wd*4,(Hd-y)*Wd*4),y*Wd*4);x.putImageData(im,0,0);
  sc.traverse(q=>{if(q.isMesh)q.geometry.dispose();});if(key.shadow.map)key.shadow.map.dispose();};
 return GLAB={MODELS,model,fit,picture};}
// A gun with the given parts fitted. The two rifles are copied from the first-person model, which is put back afterwards.
function gunModel(k,parts){const g=gunLab().model(k,parts||[]);if(k==='rifle'||k==='dmr')VM.arm(W[0].k,W[1].k);return g;}
// The Workshop's live picture: draw the gun on show with the parts now fitted. Each look is drawn once and kept.
const GPIC={};
function gunPics(){const pg=$('p-md');if(!pg||pg.offsetParent===null)return;for(const cv of pg.querySelectorAll('.kw:not([hidden]) canvas.gl')){const k=cv.dataset.g,on=attFor(k).map(a=>a.k).sort(),key0=k+'|'+on.join();
  const bw=cv.parentNode.clientWidth*.88,bh=cv.parentNode.clientHeight*.92,sc=Math.min(3,1500/Math.max(1,bw)),cw=Math.max(64,Math.round(bw*sc)),ch=Math.max(32,Math.round(bh*sc)),key=key0+'|'+cw+'x'+ch;
  try{if(!GPIC[key]){const c=document.createElement('canvas');c.width=cw;c.height=ch;gunLab().picture(c,k,on,ATT.filter(a=>a.g.includes(k)).map(a=>a.k));if(k==='rifle'||k==='dmr')VM.arm(W[0].k,W[1].k);GPIC[key]=c;}
   cv.width=cw;cv.height=ch;cv.getContext('2d').drawImage(GPIC[key],0,0);cv.parentNode.classList.add('live');}catch(er){cv.parentNode.classList.remove('live');}}}

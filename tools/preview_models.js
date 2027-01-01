// Models for the menu's weapon and gear pictures. This file is not part of the game: tools/make_previews.py loads it into a
// headless copy of the game and photographs each model. The six guns are the game's own menu models, from
// src/js/16b-gun-models.js; the gear is built here in the same way (bevelled boxes, turned parts, screws), in metres.
(()=>{const T=THREE,G=window.__p,R=window.__d.renderer,BV=G.BV;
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
  // the six guns are the game's own menu models (src/js/16b-gun-models.js), here with no parts fitted
  rifle:()=>G.gunModel('rifle'),dmr:()=>G.gunModel('dmr'),carb:()=>G.gunModel('carb'),shot:()=>G.gunModel('shot'),lmg:()=>G.gunModel('lmg'),pistol:()=>G.gunModel('pistol'),

  // field pack: a canvas rucksack with a strapped lid, a bedroll, pockets and webbing
  pack:()=>{const g=new T.Group(),C=F(0x454c31),C2=F(0x383e28),ST=F(0x2a2e1f),BK=S(0x34363a,.5);
   bx(g,.34,.42,.2,C,0,0,0,.05);bx(g,.36,.11,.23,C2,0,.2,.006,.04);bx(g,.25,.19,.07,C2,0,-.07,-.125,.028);bx(g,.26,.05,.08,C,0,.03,-.125,.02);
   for(const s of[-1,1]){bx(g,.07,.2,.13,C2,s*.2,-.08,.0,.03);bx(g,.075,.04,.135,C,s*.2,.025,.0,.014);bx(g,.03,.5,.008,ST,s*.085,.02,-.118,.003).rotation.x=.0;bx(g,.036,.026,.012,BK,s*.085,.1,-.13,.003);bx(g,.036,.026,.012,BK,s*.085,-.005,-.166,.003);}
   bx(g,.3,.022,.006,ST,0,.115,-.104,.002);bx(g,.21,.02,.006,ST,0,-.03,-.162,.002);bx(g,.21,.02,.006,ST,0,-.11,-.162,.002);
   {const r=cx(g,.065,.4,F(TAN),0,.305,.0,18);cx(g,.066,.03,ST,-.12,.305,0,18);cx(g,.066,.03,ST,.12,.305,0,18);cx(g,.02,.404,F(0x7b6b4a),0,.305,0,12);}
   for(const s of[-1,1]){const t=grp(g,s*.1,.02,.108,.0,0,s*.06);bx(t,.06,.4,.018,ST,0,0,0,.008);}bx(g,.1,.03,.02,ST,0,.262,-.0,.008);return g;},

  // suppressor: a ribbed steel can with a knurled collar and the thread it screws on by
  sup:()=>{const g=new T.Group(),A=S(0x26282c,.42),B=S(0x17181a,.5);
   lat(g,[[.009,.13],[.02,.13],[.03,.118],[.03,.07],[.0275,.066],[.0275,.056],[.03,.052],[.03,.004],[.0275,0],[.0275,-.01],[.03,-.014],[.03,-.062],[.0275,-.066],[.0275,-.076],[.03,-.08],[.03,-.118],[.022,-.13],[.0095,-.13],[.0095,-.118]],A,0,0,0,32);
   lat(g,[[.031,.12],[.0325,.116],[.0325,.084],[.031,.08]],B,0,0,0,32);for(let i=0;i<22;i++){const a=i/22*6.283,q=bx(g,.003,.0025,.034,S(0x0e0f10,.5),Math.cos(a)*.0328,Math.sin(a)*.0328,.1,.0006);q.rotation.z=a+Math.PI/2;}
   lat(g,[[.012,.03],[.012,-.03],[.008,-.03]],S(0x4a4d52,.3),0,0,.158,20);for(let i=0;i<9;i++)lat(g,[[.0128,.0018],[.0128,-.0018]],S(0x2c2e31,.35),0,0,.136+i*.0058,20);return g;},

  // match scope: main tube, bells, three turrets, two rings on a base and coated lenses
  scope:()=>{const g=new T.Group(),A=S(0x202226,.4),B=S(0x131416,.48),L=LENS;
   lat(g,[[.024,.17],[.031,.164],[.032,.1],[.026,.08],[.017,.07],[.017,-.09],[.026,-.12],[.036,-.14],[.037,-.2],[.034,-.206],[.031,-.206]],A,0,0,0,32);
   lat(g,[[.033,.14],[.0345,.136],[.0345,.112],[.033,.108]],B,0,0,0,32);for(let i=0;i<26;i++){const a=i/26*6.283,q=bx(g,.003,.002,.026,S(0x0c0d0e,.5),Math.cos(a)*.0348,Math.sin(a)*.0348,.124,.0005);q.rotation.z=a+Math.PI/2;}
   {const l=add(g,new T.CircleGeometry(.0335,28),L,0,0,-.2);l.rotation.y=Math.PI;add(g,new T.CircleGeometry(.0235,24),L,0,0,.166);}
   bx(g,.046,.04,.044,A,0,0,-.01,.008);cy(g,.015,.03,B,0,.034,-.01,18,.014);cy(g,.012,.006,S(BRT,.3),0,.052,-.01,18);for(let i=0;i<18;i++){const a=i/18*6.283;bx(g,.002,.018,.002,S(0x0c0d0e,.5),Math.cos(a)*.0152,.036,-.01+Math.sin(a)*.0152,.0004);}
   {const t=cx(g,.015,.03,B,.034,0,-.01,18);cx(g,.012,.006,S(BRT,.3),.052,0,-.01,18);cx(g,.016,.024,B,-.034,0,-.01,18);}
   for(const z of[-.06,.045]){bx(g,.05,.05,.02,B,0,0,z,.012);bx(g,.03,.022,.022,B,0,-.034,z,.004);scr(g,-.017,.0255,z,1);scr(g,.017,.0255,z,1);scr(g,-.0255,-.03,z);}
   bx(g,.026,.008,.16,B,0,-.048,-.008,.002);for(let i=0;i<13;i++)bx(g,.03,.006,.0056,B,0,-.054,-.075+i*.0112,.0012);return g;},

  // plate vest: a carrier with its plate, shoulder straps, side band, three magazine pouches and webbing
  vest:()=>{const g=new T.Group(),C=F(0x4e5238),C2=F(0x3e422c),ST=F(0x2e3225),BK=P(0x1c1d1f,.6);
   bx(g,.31,.36,.06,C,0,0,0,.03);bx(g,.26,.3,.02,C2,0,.006,-.034,.012);bx(g,.2,.06,.05,C,0,.2,.006,.02);
   for(const s of[-1,1]){const t=grp(g,s*.105,.25,.03,-.5,0,s*-.1);bx(t,.062,.16,.022,C2,0,0,0,.01);bx(t,.07,.03,.03,ST,0,-.05,0,.006);bx(g,.09,.15,.03,C2,s*.19,-.09,.02,.012);bx(g,.04,.03,.036,BK,s*.158,-.09,.0,.004);}
   for(let i=0;i<4;i++)bx(g,.25,.02,.006,ST,0,.115-i*.036,-.046,.002);
   for(let i=-1;i<=1;i++){bx(g,.076,.13,.04,C,i*.088,-.105,-.062,.012);bx(g,.078,.05,.046,C2,i*.088,-.046,-.064,.012);bx(g,.02,.02,.008,BK,i*.088,-.072,-.088,.002);bx(g,.05,.03,.02,S(0x2a2c2f,.5),i*.088,-.03,-.05,.004);}
   bx(g,.12,.07,.022,C2,0,.11,-.05,.008);bx(g,.09,.05,.004,F(0x8a8660),0,.11,-.062,.001);bx(g,.1,.022,.014,ST,0,.238,-.0,.006);return g;},

  // ballistic computer: a rubber-armoured handset with a lit screen, a keypad, a wind wheel and a lanyard ring
  comp:()=>{const g=new T.Group(),K=P(0x202224,.55),RB=P(0x3f4630,.85),KEY=P(0x2c2e31,.6);
   bx(g,.074,.15,.024,K,0,0,0,.008);for(const sx of[-1,1])for(const sy of[-1,1])bx(g,.02,.03,.03,RB,sx*.031,sy*.064,0,.008);
   // screen: range, hold and wind, with the aiming ring
   {const c=document.createElement('canvas');c.width=256;c.height=200;const x=c.getContext('2d');x.fillStyle='#0c1a10';x.fillRect(0,0,256,200);x.strokeStyle='#8dff9a';x.fillStyle='#8dff9a';x.lineWidth=3;x.beginPath();x.arc(186,104,44,0,6.3);x.stroke();x.beginPath();x.moveTo(186,48);x.lineTo(186,160);x.moveTo(130,104);x.lineTo(242,104);x.lineWidth=1.5;x.stroke();x.beginPath();x.arc(198,122,6,0,6.3);x.fill();
    x.font='bold 30px monospace';x.fillText('640m',12,44);x.font='bold 22px monospace';x.fillText('UP 3.4',12,92);x.fillText('L  0.8',12,124);x.font='16px monospace';x.fillText('WIND 4',12,168);const t=new T.CanvasTexture(c);
    bx(g,.062,.052,.004,P(0x0a0a0b,.3),0,.034,-.0125,.001);const s=add(g,new T.PlaneGeometry(.056,.044),new T.MeshBasicMaterial({map:t}),0,.034,-.0149);s.rotation.y=Math.PI;
    const gl=add(g,new T.PlaneGeometry(.056,.044),mk(0x000000,0,.05,{transparent:true,opacity:.22,envMapIntensity:2}),0,.034,-.0152);gl.rotation.y=Math.PI;}
   for(let r=0;r<3;r++)for(let c=0;c<3;c++)bx(g,.015,.011,.005,KEY,(c-1)*.02,-.012-r*.017,-.0135,.002);bx(g,.03,.012,.005,P(0x7a2a1e,.6),-.012,-.064,-.0135,.002);bx(g,.02,.012,.005,P(0x8a8a84,.6),.02,-.064,-.0135,.002);
   // wind wheel in a guarded opening at the top
   {const w=grp(g,0,.098,0);lat(w,[[.026,.008],[.03,.004],[.03,-.004],[.026,-.008],[.022,-.008],[.022,.008]],RB,0,0,0,24);for(let i=0;i<8;i++){const b=bx(w,.003,.02,.008,S(BRT,.35),0,0,0,.0008);b.rotation.z=i*.785;b.rotation.y=.5;b.position.set(Math.sin(-i*.785)*.011,Math.cos(i*.785)*.011,0);}cz(w,.004,.012,S(0x2a2c2f,.4),0,0,0,10);bx(g,.03,.02,.02,K,0,.072,0,.005);}
   {const l=add(g,new T.TorusGeometry(.008,.002,8,16),S(BRT,.3),0,-.082,0);l.rotation.y=Math.PI/2;}cy(g,.004,.05,P(0x111111,.6),.03,.1,0,10);return g;}
 };

 // photograph one model: it is framed to fill the picture, lit from above and behind, and returned with a clear background
 window.__shot=(name,W,H,az,el,fill=.9)=>{const sc=new T.Scene(),g=MODELS[name]();sc.add(g);g.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3()),rad=sz.length()/2;
  sc.add(new T.HemisphereLight(0xdfe6f2,0x3a3226,.55));const key=new T.DirectionalLight(0xfff1dc,1.25),rim=new T.DirectionalLight(0xcfe0ff,.9),fl=new T.DirectionalLight(0xffffff,.35);
  const dir=new T.Vector3(Math.cos(el)*Math.cos(az),Math.sin(el),Math.cos(el)*Math.sin(az)),cam=new T.PerspectiveCamera(16,W/H,.05,60);
  const right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),dir).normalize();
  key.position.copy(c).addScaledVector(dir,rad*2).addScaledVector(right,-rad*1.6).add(new T.Vector3(0,rad*3,0));rim.position.copy(c).addScaledVector(dir,-rad*3).add(new T.Vector3(0,rad*2,0)).addScaledVector(right,rad*1.5);fl.position.copy(c).addScaledVector(dir,rad*3).addScaledVector(right,rad*2);
  for(const l of[key,rim,fl]){l.target.position.copy(c);sc.add(l,l.target);}key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-rad,right:rad,top:rad,bottom:-rad,near:.01,far:rad*8});key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.0006;key.shadow.normalBias=.0012;key.shadow.radius=2.5;
  // back the camera off until every corner of the model's box is inside the frame
  let d=rad*8;const pts=[];for(let i=0;i<8;i++)pts.push(new T.Vector3(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z));
  for(let k=0;k<3;k++){cam.position.copy(c).addScaledVector(dir,d);cam.lookAt(c);cam.updateMatrixWorld(true);cam.updateProjectionMatrix();let mx=0,my=0;for(const p of pts){const q=p.clone().project(cam);mx=Math.max(mx,Math.abs(q.x));my=Math.max(my,Math.abs(q.y));}d*=Math.max(mx,my)/fill;}
  cam.position.copy(c).addScaledVector(dir,d);cam.lookAt(c);
  const rt=new T.WebGLRenderTarget(W,H,{format:T.RGBAFormat});rt.texture.encoding=R.outputEncoding;const oc=R.getClearColor(new T.Color()).getHex(),oa=R.getClearAlpha(),sh=R.shadowMap.enabled;R.shadowMap.enabled=true;R.setRenderTarget(rt);R.setClearColor(0x000000,0);R.clear();R.render(sc,cam);
  const px=new Uint8Array(W*H*4);R.readRenderTargetPixels(rt,0,0,W,H,px);R.setRenderTarget(null);R.setClearColor(oc,oa);R.shadowMap.enabled=sh;rt.dispose();
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),im=x.createImageData(W,H);for(let y=0;y<H;y++)im.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);x.putImageData(im,0,0);return cv.toDataURL('image/png');};
 window.__models=Object.keys(MODELS);
})();

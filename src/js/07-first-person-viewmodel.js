// ---------- first-person viewmodel ----------
const vmS=new THREE.Scene(),vmC=new THREE.PerspectiveCamera(52,innerWidth/innerHeight,.02,10),vmH=new THREE.HemisphereLight(0xffffff,0x555555,.8),vmD=new THREE.DirectionalLight(0xffffff,.8);vmS.add(vmH,vmD);
const VM=(()=>{const root=new THREE.Group(),guns=[],arms=[],mags=[],la=[],ra=[],MZ=[-1.02,-.68,-.4];let bolt=null,sup=null;vmS.add(root);
 const bx=(p,w,h,d,c,x,y,z,r)=>{const m=new THREE.Mesh(BV(w,h,d,r),M(c));m.position.set(x,y,z);p.add(m);return m;},
  cy=(p,r,l,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,10),M(c));m.rotation.x=Math.PI/2;m.position.set(x,y,z);p.add(m);return m;},
  // lathe: a turned part from a profile of [radius, distance along the barrel]
  lat=(p,pts,c,x,y,z,seg=16)=>{if(pts[0][1]>pts[pts.length-1][1])pts=pts.slice().reverse();const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(q[0],q[1])),seg),M(c));m.rotation.x=Math.PI/2;m.position.set(x,y,z);p.add(m);return m;},
  // a screw head: ax 0 faces sideways, 1 faces up
  scr=(p,x,y,z,ax,c=0x8a8a84)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.0052,.0052,.004,6),M(c));if(ax===0)m.rotation.z=Math.PI/2;m.position.set(x,y,z);p.add(m);const s=new THREE.Mesh(BX(ax===0?.0045:.0078,ax===0?.0078:.0045,.0014),M(0x111111));s.position.set(x,y,z);p.add(s);return m;},
  // a gloved hand: palm, four fingers of three joints each and a thumb. side -1 is the left hand; roll turns the palm; curl is the bend at each finger joint
  hand=(a,side,roll,curl,spread)=>{const h=new THREE.Group(),GL=0x2a221a,KN=0x3a3026;h.rotation.z=roll;a.add(h);bx(h,.07,.032,.074,GL,0,-.003,-.008,.008);bx(h,.058,.036,.03,GL,0,-.002,.038,.008);bx(h,.066,.012,.03,KN,0,.014,-.03,.004);
   for(let i=0;i<4;i++){const w=i===3?.0135:.0155,L=[[.032,.024,.019],[.034,.026,.02],[.032,.024,.019],[.026,.019,.016]][i];let par=h,z=-.045,y=0;
    for(let j=0;j<3;j++){const q=new THREE.Group();q.position.set(j?0:(-.0265+.0177*i)*side,y,z);q.rotation.x=curl[j]+(j===0?(i-1.5)*.05:0);if(j===0)q.rotation.y=(i-1.5)*(spread||0)*-side;par.add(q);
     bx(q,w,w*.95-j*.001,L[j],GL,0,0,-L[j]/2,.0045);bx(q,w+.002,w*.6,.011,KN,0,w*.22,-.004,.003);par=q;z=-L[j];y=0;}}
   const t=new THREE.Group();t.position.set(side*.036,-.004,.012);t.rotation.set(side>0?.5:.95,side*-.4,side*-.3);h.add(t);bx(t,.019,.018,.036,GL,0,0,-.018,.005);const t2=new THREE.Group();t2.position.set(0,0,-.036);t2.rotation.x=.45;t.add(t2);bx(t2,.017,.016,.028,GL,0,0,-.014,.005);bx(t2,.019,.01,.01,KN,0,.004,-.002,.003);return h;},
  arm=(p,x,y,z,ry,rx,len,side=1)=>{const a=new THREE.Group();a.position.set(x,y,z);a.rotation.set(rx,ry,0);p.add(a);arms.push(bx(a,.07,.072,len,0x4f5a38,0,0,len/2+.05,.012));bx(a,.078,.08,.05,0x3c4529,0,0,.075,.008);bx(a,.082,.02,.016,0x2a2f1c,0,.034,.075,.004);
   if(side>0)hand(a,1,1.5,[1.5,.25,1.3],.02);else hand(a,-1,-.25,[1.15,.75,.55],.04);return a;};

 for(let k=0;k<3;k++){const g=new THREE.Group();root.add(g);guns.push(g);
  if(k===0){const WD=0x5a3d26,WD2=0x4a3220,ST=0x2b2b26,DK=0x1c1c1a,BL=0x1a1a18;
   // stock: butt, wrist, cheek rest, rubber pad and grip
   bx(g,.054,.105,.2,WD,0,-.045,.29,.012);bx(g,.05,.072,.15,WD,0,-.028,.125,.012);bx(g,.04,.024,.15,WD2,0,.014,.27,.008);bx(g,.056,.11,.016,0x161616,0,-.045,.398,.006);bx(g,.044,.1,.05,WD,0,-.1,.105,.012).rotation.x=-.3;bx(g,.046,.012,.054,WD2,0,-.146,.119,.004).rotation.x=-.3;
   scr(g,-.0275,-.02,.33,0);scr(g,-.0275,-.07,.33,0);scr(g,.0275,-.045,.2,0);
   // receiver, ejection port, bolt shroud and screws
   bx(g,.058,.07,.33,ST,0,.002,-.08,.008);bx(g,.003,.022,.075,0x0c0c0c,.0296,.014,-.06,.001);lat(g,[[0,-.03],[.014,-.03],[.017,-.024],[.017,.02],[.013,.028],[0,.028]],DK,0,.014,.1,12);
   for(const z of[-.21,-.09,.04])scr(g,-.0297,-.012,z,0);scr(g,.0297,-.014,-.2,0);scr(g,.0297,-.014,.04,0);
   // rail along the top, cut into teeth
   bx(g,.026,.006,.31,DK,0,.04,-.085,.002);for(let i=0;i<13;i++)bx(g,.031,.007,.012,DK,0,.0465,-.228+i*.0235,.0025);
   // fore-end with a grip panel each side and a steel cap
   bx(g,.056,.055,.3,WD,0,-.022,-.37,.012);for(const s of[-1,1])bx(g,.003,.028,.14,WD2,s*.0285,-.024,-.37,.001);bx(g,.058,.057,.018,DK,0,-.022,-.526,.006);scr(g,-.0293,-.022,-.526,0);
   // barrel, the vented shield over it, front sight and brake
   lat(g,[[.018,.38],[.018,.12],[.0155,.06],[.0135,-.36],[.0105,-.365],[0,-.365]],BL,0,.012,-.62,14);
   for(const s of[-1,1])bx(g,.004,.022,.31,DK,s*.02,.022,-.705,.0015);bx(g,.007,.004,.31,DK,0,.0345,-.705,.0015);for(let i=0;i<9;i++)bx(g,.044,.004,.013,DK,0,.0345,-.558+i*-.0365,.0015);
   bx(g,.034,.014,.022,DK,0,.016,-.93,.004);bx(g,.007,.024,.014,DK,0,.036,-.93,.002);
   for(const z of[-.972,-1,-1.028])bx(g,.042,.042,.013,0x111111,0,.012,z,.005);lat(g,[[.012,.04],[.012,-.04]],0x111111,0,.012,-1,10);
   sup=new THREE.Group();g.add(sup);lat(sup,[[0,.11],[.022,.11],[.03,.1],[.03,.06],[.0275,.056],[.0275,.048],[.03,.044],[.03,0],[.0275,-.004],[.0275,-.012],[.03,-.016],[.03,-.1],[.022,-.11],[.009,-.11],[.009,-.1]],0x0e0e0e,0,.012,-1.13,16);
   // scope on two rings: tube, bells, turrets, lenses
   lat(g,[[.026,.1],[.033,.094],[.034,.05],[.027,.034],[.027,-.215],[.036,-.25],[.039,-.262],[.039,-.31],[.036,-.316]],DK,0,.088,0,18);
   for(const z of[-.19,-.01]){bx(g,.03,.02,.024,DK,0,.058,z,.004);bx(g,.063,.064,.022,DK,0,.088,z,.012);scr(g,-.019,.1215,z,1);scr(g,.019,.1215,z,1);scr(g,-.0325,.07,z,0);}
   {const t=new THREE.Mesh(new THREE.CylinderGeometry(.013,.014,.022,12),M(DK));t.position.set(0,.126,-.1);g.add(t);const c=new THREE.Mesh(new THREE.CylinderGeometry(.0105,.013,.006,12),M(0x8a8a84));c.position.set(0,.14,-.1);g.add(c);const s=new THREE.Mesh(new THREE.CylinderGeometry(.012,.013,.02,12),M(DK));s.rotation.z=Math.PI/2;s.position.set(.038,.088,-.1);g.add(s);
    const gm=new THREE.MeshStandardMaterial({color:0x0b1622,roughness:.12,metalness:.55,envMapIntensity:.45}),l1=new THREE.Mesh(new THREE.CircleGeometry(.0345,18),gm);l1.rotation.y=Math.PI;l1.position.set(0,.088,-.312);g.add(l1);const l2=new THREE.Mesh(new THREE.CircleGeometry(.0255,16),gm);l2.position.set(0,.088,.097);g.add(l2);}
   // bolt handle with its knob
   bolt=new THREE.Group();bolt.position.set(.05,.02,.03);g.add(bolt);{const s=new THREE.Mesh(new THREE.CylinderGeometry(.0058,.0058,.044,8),M(0x8a8a84));s.rotation.z=Math.PI/2;s.position.x=-.01;bolt.add(s);const kn=new THREE.Mesh(new THREE.SphereGeometry(.0115,10,8),M(0x8a8a84));kn.position.set(.018,-.004,0);bolt.add(kn);}
   // magazine, trigger guard and trigger
   mags[0]=new THREE.Group();mags[0].position.set(0,-.03,-.125);mags[0].rotation.x=.08;g.add(mags[0]);bx(mags[0],.042,.07,.078,BL,0,-.03,0,.006);bx(mags[0],.046,.01,.084,0x111111,0,-.068,0,.004);for(const s of[-1,1])bx(mags[0],.002,.04,.012,0x111111,s*.0215,-.03,.012,.0008);
   bx(g,.014,.006,.09,BL,0,-.084,.002,.0025);bx(g,.014,.05,.006,BL,0,-.06,-.042,.0025);bx(g,.014,.03,.006,BL,0,-.07,.046,.0025);bx(g,.007,.034,.01,0x8a8a84,0,-.05,.012,.003).rotation.x=-.35;
   scr(g,0,-.03,.2,1,0x6a6a64);
   arm(g,.04,-.095,.14,.12,.45,.42);la[0]=arm(g,-.012,-.068,-.36,-.62,.8,.42,-1);}

  else if(k===1){ra[1]=arm(g,.04,-.125,.165,.12,.45,.42);la[1]=arm(g,-.012,-.055,-.32,-.62,.8,.42,-1);}
  else{ra[2]=arm(g,.034,-.08,.085,.1,.4,.42);la[2]=arm(g,-.02,-.085,.03,-.55,.5,.42,-1);}}
 const ex={dmr:[bx(mags[0],.044,.12,.074,0x1a1a18,0,-.065,.012),bx(mags[0],.048,.012,.08,0x111111,0,-.128,.012)]};ex.dmr.forEach(m=>m.visible=false);
 // The carbine, shotgun, machine gun and pistol are the detailed menu models (16b-gun-models). Each is built the first time
 // it is carried, with the parts fitted to it, merged down to one mesh per material, and kept. HOLD says how each sits in the
 // hands: o is [down, back, scale], mz the muzzle, r and l where the right and left hands go (rl: right hand on a light stock).
 const HOLD={carb:{o:[-.012,.02,1],mz:-.684,r:[.04,-.125,.165],l:[-.012,-.055,-.32]},shot:{o:[-.006,0,1],mz:-.76,r:[.04,-.092,.2],l:[-.012,-.075,-.3],rl:[.04,-.125,.16]},
   lmg:{o:[-.008,0,1],mz:-.79,r:[.04,-.13,.17],l:[-.012,-.055,-.32]},pistol:{o:[-.006,-.053,1.12],mz:-.345,r:[.034,-.08,.085],l:[-.02,-.085,.03]}},BODY={},cur=[null,null,null],vmat=new Map();let undo=null;
 // menu materials carry a studio reflection; in the hands they take the level's light instead
 const toVM=m=>{let q=vmat.get(m);if(!q){q=m.clone();q.envMap=null;q.userData={};if(q.envMapIntensity>1.5){q.envMapIntensity=.45;q.metalness=.55;q.color.set(0x0b1622);}vmat.set(m,q);}return q;},   // the last is lens glass, kept dark
  shown=(o,top)=>{for(let q=o;q&&q!==top;q=q.parent)if(!q.visible)return false;return true;},
  // every visible mesh under top, except those under skip, becomes one mesh per material
  fuse=(top,skip)=>{top.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(top.matrixWorld).invert(),by=new Map(),old=[];
   top.traverse(o=>{if(!o.isMesh)return;for(let q=o;q&&q!==top;q=q.parent)if(q===skip)return;old.push(o);if(!shown(o,top))return;if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push([o.geometry,new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)]);});
   old.forEach(o=>o.parent.remove(o));top.children.slice().forEach(c=>{if(c!==skip&&c.isGroup&&!c.children.length)top.remove(c);});for(const[m,l]of by)top.add(new THREE.Mesh(mergeGeo(l),m));};
 function body(k,parts){const key=k+'|'+parts.join();if(BODY[key])return BODY[key];const src=gunLab().model(k,parts),h=HOLD[k],wrap=new THREE.Group(),mg=new THREE.Group(),bb=o=>new THREE.Box3().setFromObject(o);
  // what drops out on a reload: the carbine's magazine, the machine gun's belt box, the pistol's floor plate with a magazine body above it
  src.updateMatrixWorld(true);
  if(k==='carb')mg.add(src.userData.mag.parent);
  else if(k==='lmg')src.children.slice().forEach(c=>{if(!c.visible)return;const b=bb(c);if(!b.isEmpty()&&b.max.y<=-.02&&b.min.z>=-.14&&b.max.z<=0)mg.add(c);});
  else if(k==='pistol'){src.children.slice().forEach(c=>{if(!c.visible)return;const b=bb(c);if(!b.isEmpty()&&b.max.y<=-.095)mg.add(c);});if(mg.children.length){const m=new THREE.Mesh(BV(.02,.1,.032,.004),mg.children[0].material);m.position.set(0,-.055,.058);m.rotation.x=.16;mg.add(m);}}
  src.add(mg);src.position.set(0,h.o[0],h.o[1]);src.scale.setScalar(h.o[2]);wrap.add(src);src.traverse(o=>{if(o.isMesh){o.material=toVM(o.material);o.castShadow=o.receiveShadow=false;}});
  vmS.add(wrap);if(typeof VIS!=='undefined'&&VIS&&VIS.guns)VIS.guns();vmS.remove(wrap);fuse(mg);fuse(src,mg);mg.userData.y=0;
  return BODY[key]={wrap,mg:mg.children.length?mg:null,dz:(src.userData.dz||0)*h.o[2],light:parts.includes('light')};}
 // the two rifles are this file's own model: parts are fitted onto it, and taken off again before the next set goes on
 function fitLong(k,parts){const g=guns[0],kids=new Set(g.children),mk=new Set(mags[0].children),st=g.children.map(c=>[c,c.position.z,c.visible]),pv=g.visible,sv=sup.visible;root.remove(g);g.visible=sup.visible=true;
  const o=gunLab().fit(g,k,parts,{mag:mags[0]});g.visible=pv;root.add(g);const fresh=[...g.children.filter(c=>!kids.has(c)),...mags[0].children.filter(c=>!mk.has(c))];
  fresh.forEach(c=>c.traverse(q=>{if(q.isMesh){q.material=toVM(q.material);q.castShadow=q.receiveShadow=false;}}));if(typeof VIS!=='undefined'&&VIS&&VIS.guns)VIS.guns();
  undo=()=>{fresh.forEach(c=>c.parent.remove(c));st.forEach(([c,z,v])=>{c.position.z=z;c.visible=v;});};sup.visible=sv;return o.dz||0;}
 // a and b are the long gun and the close gun carried; bare leaves every part off (the menu copies the rifle that way)
 const arm_=(a,b,bare)=>{ex.dmr.forEach(m=>m.visible=a==='dmr');if(bolt)bolt.visible=a!=='dmr';MZ[0]=a==='dmr'?-.96:-1.02;if(undo){undo();undo=null;}if(bare)return;
  const fits=k=>attFor(k).map(q=>q.k).sort(),quiet=typeof KIT!=='undefined'&&KIT&&KIT.sup,pa=fits(a).filter(q=>!(q==='brake'&&quiet));if(pa.length)MZ[0]-=fitLong(a,pa);
  [[1,b],[2,'pistol']].forEach(([s,k])=>{const B=body(k,fits(k)),h=HOLD[k],g=guns[s],r=B.light&&h.rl?h.rl:h.r;if(cur[s]!==B){if(cur[s])g.remove(cur[s].wrap);g.add(B.wrap);cur[s]=B;}
   mags[s]=B.mg;MZ[s]=h.mz-B.dz;ra[s].position.set(r[0],r[1],r[2]);la[s].position.set(h.l[0],h.l[1],h.l[2]);la[s].userData.y=h.l[1];});};
 [...mags,...la].forEach(m=>{if(m)m.userData.y=m.position.y;});
 const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffd9a0,transparent:true,opacity:0,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));flash.scale.setScalar(.34);root.add(flash);
 root.scale.setScalar(.74);// two gloved hands on a rope, for the helicopter insertion and extraction; drawn in the world rather than with the gun
 const ropeRig=()=>{const R=new THREE.Group(),q=new THREE.Group();R.add(q);for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*.012,s<0?-.1:-.3,-.36);a.rotation.set(s<0?.9:.6,s*.42,0);q.add(a);bx(a,.07,.072,.4,0x4f5a38,0,0,.25,.012);bx(a,.078,.08,.05,0x3c4529,0,0,.075,.008);hand(a,s,s*1.5,[1.5,.25,1.3],.02);}return R;};
return{root,guns,arms,flash,MZ,mags,la,bolt,sup,ropeRig,arm:arm_,ly:0,lp:0,sx:0,sy:0,fl:0};})();
const FP=()=>state!=='title'&&state!=='menu'&&!kc&&!DR.on&&!BENCH;
function vmMuzzle(){VM.root.updateMatrixWorld(true);return camera.localToWorld(VM.root.localToWorld(new V3(0,.012,VM.MZ[P.w])));}
function updVM(dt){const g=VM.root,sl=P.slK,air=P.vy!==0,w=W[P.w];
 let dy=P.yaw-VM.ly,dp=P.pitch-VM.lp;VM.ly=P.yaw;VM.lp=P.pitch;dy=Math.max(-.1,Math.min(.1,dy));dp=Math.max(-.1,Math.min(.1,dp));
 VM.sx+=(dy*2.4-VM.sx)*Math.min(1,dt*9);VM.sy+=(dp*2.4-VM.sy)*Math.min(1,dt*9);
 const bob=P.amp*(air?0:1),bx=Math.cos(P.ph)*.012*bob,by=Math.abs(Math.sin(P.ph))*.015*bob,run=Math.max(0,Math.min(1,(P.moving-5.5)/3))*(1-sl),rl=P.reload>0?Math.sin(Math.PI*Math.min(1,1-P.reload/w.rel)):0,sw=Math.min(1,P.swT/.3),bt=W[P.w].bolt&&P.bolt>0&&!rl?Math.sin(Math.PI*Math.min(1,P.bolt/w.rof)):0;
 g.position.set(.215+bx-sl*.1+VM.sx*.25,-.2-by+sl*.03-run*.035-rl*.06-sw*.3+Math.max(-.05,Math.min(.05,-P.vy*.006))-P.land*.05,-.58+P.rec*.06+sl*.02+bt*.03);
 g.rotation.set(P.rec*.14+VM.sy*.9+rl*.2-sw*.9+run*.04+sl*.22,VM.sx*1.1+run*.24+sl*.2+rl*.22,sl*.7+bx*2+rl*.5+bt*.28-P.roll*1.4);
 {const rp=P.reload>0?Math.min(1,1-P.reload/w.rel):-1,mg=VM.mags[P.w],lh=VM.la[P.w];if(mg){const out=rp<0?0:rp<.2?rp/.2:rp<.55?1:rp<.8?1-(rp-.55)/.25:0;mg.position.y=mg.userData.y-out*.24;mg.visible=!(rp>.22&&rp<.52);}
  if(lh)lh.position.y=lh.userData.y-(rp<0?0:Math.sin(Math.PI*Math.min(1,rp/.85)))*(P.w===0?.06:.17);VM.sup.visible=!!KIT.sup;VM.bolt.position.z=.03+bt*.075;VM.bolt.position.y=.02+bt*.02;}
 VM.guns.forEach((q,i)=>q.visible=i===P.w);VM.fl=Math.max(0,VM.fl-dt*13);VM.flash.material.opacity=VM.fl;VM.flash.position.set(0,.012,VM.MZ[P.w]-.05);
 vmD.position.copy(sunOff).normalize().applyQuaternion(camera.quaternion.clone().invert());}
const emkC=$('emk'),emkX=emkC.getContext('2d'),emkV=new V3();
const EC=()=>SET.cb?{en:'#ffd21e',en2:'#cdb24e',ho:'#4aa3ff',sup:'#ffffff'}:{en:'#ff3b2b',en2:'#e07a6c',ho:'#f08a3c',sup:'#8fb36a'},applyCB=()=>{document.documentElement.style.setProperty('--en',SET.cb?'#ffd21e':'#ff4a30d9');if(typeof mapLabel==='function'&&P)mapLabel();};
function emk(){const dpr=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight,cw=Math.round(w*dpr),chh=Math.round(h*dpr);if(emkC.width!==cw||emkC.height!==chh){emkC.width=cw;emkC.height=chh;}
 const x=emkX;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);if(state!=='play'||kc||!P)return;
 const u=Math.min(w,h),s=Math.max(6,Math.min(10,u*.013))*(MOB?1.3:1),scR=u*.38,rx=Math.min(w*.34,u*.5),ry=h*.34,edge=[];x.lineJoin='round';
 for(const e of enemies){if(!e.alive||e.hidden||!e.g.visible||e.civ||e.dum)continue;const cmb=e.state==='combat'&&!e.duel;if(!(cmb||(e.spotted&&!e.duel)||e.ping>0))continue;
  emkV.set(e.x,e.y+(e.heavy?2.55:2.25)-.6*e.cr,e.z).applyMatrix4(camera.matrixWorldInverse);const cx=emkV.x,cz=emkV.z,d=Math.hypot(e.x-P.x,e.z-P.z);emkV.applyMatrix4(camera.projectionMatrix);
  const px=(emkV.x*.5+.5)*w,py=(-emkV.y*.5+.5)*h,on=cz<0&&px>12&&px<w-12&&py>12&&py<h-12&&(!P.scoped||Math.hypot(px-w/2,py-h/2)<scR);
  if(on){x.globalAlpha=cmb&&e.see?1:.62;x.fillStyle=EC().en;x.strokeStyle=e.target?'#ffe08a':'rgba(0,0,0,.75)';x.lineWidth=e.target?2:1.5;x.beginPath();
   if(e.target){const q=s*1.15;x.moveTo(px,py);x.lineTo(px+q,py-q*1.3);x.lineTo(px,py-q*2.6);x.lineTo(px-q,py-q*1.3);}else{x.moveTo(px,py);x.lineTo(px+s,py-s*1.5);x.lineTo(px-s,py-s*1.5);}
   x.closePath();x.fill();x.stroke();}
  else if(cmb&&!P.scoped&&d<150)edge.push([Math.atan2(cx,-cz),d,e.see]);}
 edge.sort((a,b)=>a[1]-b[1]);x.font=`600 ${Math.round(s*1.5)}px "Barlow Condensed",system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';
 for(const[a,d,see]of edge.slice(0,6)){const ex=w/2+Math.sin(a)*rx,ey=h/2-Math.cos(a)*ry;x.globalAlpha=see?1:.6;x.save();x.translate(ex,ey);x.rotate(a);x.fillStyle=EC().en;x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=1.5;
  x.beginPath();x.moveTo(0,-s*1.6);x.lineTo(s*1.1,s*.7);x.lineTo(0,s*.15);x.lineTo(-s*1.1,s*.7);x.closePath();x.fill();x.stroke();x.restore();
  x.fillStyle='#fff';x.shadowColor='#000';x.shadowBlur=4;x.fillText(Math.round(d)+' m',ex-Math.sin(a)*s*2.6,ey+Math.cos(a)*s*2.6);x.shadowBlur=0;}
 // objectives: a yellow marker over every place the player still has to go, and an arrow at the screen edge when it is out of view
 // They hold back at first so the player finds the way in: shown once no guard is left standing, or ninety seconds in. Settings can show them from the start or hide them.
 // The alarm box is marked in orange from the start, until it is shot out or has gone off.
 const G=[],gm=SET.mk||0,gOn=gm===1||MS.train||(gm===0&&(stats.t>=90||!enemies.some(e=>e.alive&&!e.civ&&!e.dum&&!e.script)));
 if(gOn){for(const o of hostages)if(!o.freed)G.push([o.x,o.y+1.85,o.z,'FREE']);
 for(const c of charges)if(!c.done)G.push([c.m.position.x,c.m.position.y+.55,c.m.position.z,CFG.docs?'TAKE':'PLANT']);
 if(convoy&&!convoy.halted&&convoy.t<=0&&vehicles[0])G.push([vehicles[0].x,3.3,vehicles[0].z,'STOP']);
 if(CFG.marks)for(const m of CFG.marks())if(m[2]!=='#e8452c')G.push([m[0],floorAt(m[0],m[1],P.y+1)+2.3,m[1],m[4]||'GO']);
 if(allDone()&&!CFG.noExfil)G.push([EX.x,EX.y+2.4,EX.z,/oard/.test(CFG.exLabel||'')?'BOARD':'EXIT']);}
 if(gm!==2&&CFG.alarm&&alarm.pos&&!alarm.on)G.push([alarm.pos.x,(CFG.alarm.y||0)+3.35,alarm.pos.z,'ALARM',0,'#ff8a2a']);
 for(const q of grenades)if(q.en)G.push([q.p.x,q.p.y+.6,q.p.z,'GRENADE',0,'#ff3b2b']);
 const gs=s*1.45,bob=Math.sin(performance.now()/240)*gs*.22,GY='#f2d04a';x.font=`700 ${Math.round(s*1.6)}px "Barlow Condensed",system-ui,sans-serif`;x.lineWidth=2;x.strokeStyle='rgba(0,0,0,.85)';
 G.forEach(g=>{g[4]=Math.hypot(g[0]-P.x,g[2]-P.z);});G.sort((a,b)=>a[4]-b[4]);
 for(const[gx,gy,gz,lab,d,gc]of G.slice(0,8)){emkV.set(gx,gy,gz).applyMatrix4(camera.matrixWorldInverse);const cx=emkV.x,cz=emkV.z;emkV.applyMatrix4(camera.projectionMatrix);
  const px=(emkV.x*.5+.5)*w,py=(-emkV.y*.5+.5)*h,on=cz<0&&px>20&&px<w-20&&py>34&&py<h-20&&(!P.scoped||Math.hypot(px-w/2,py-h/2)<scR),txt=lab+' '+Math.round(d)+' m';
  x.globalAlpha=d<3&&!gc?.45:1;x.fillStyle=gc||GY;
  if(on){const ty=py-gs*.3+bob;x.beginPath();x.moveTo(px,ty);x.lineTo(px+gs,ty-gs*1.6);x.lineTo(px-gs,ty-gs*1.6);x.closePath();x.fill();x.stroke();x.lineWidth=3;x.strokeText(txt,px,ty-gs*2.5);x.lineWidth=2;x.fillText(txt,px,ty-gs*2.5);}
  else if(!P.scoped){const a=Math.atan2(cx,-cz),ex=w/2+Math.sin(a)*rx*1.16,ey=h/2-Math.cos(a)*ry*1.16;x.save();x.translate(ex,ey);x.rotate(a);x.beginPath();x.moveTo(0,-gs*1.7);x.lineTo(gs*1.15,gs*.6);x.lineTo(-gs*1.15,gs*.6);x.closePath();x.fill();x.stroke();x.restore();
   const tx=ex-Math.sin(a)*gs*3,ty=ey+Math.cos(a)*gs*2.4;x.lineWidth=3;x.strokeText(txt,tx,ty);x.lineWidth=2;x.fillText(txt,tx,ty);}}
 x.globalAlpha=1;}
// Mantling. A second press of jump near a ledge too high to step onto pulls the player up and over it.
// Player only: it reads the collision boxes and changes nothing the guards use.
function ledge(){if(!P||P.mt||P.drag)return null;const fx_=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),base=Math.min(P.gy===undefined?P.y:P.gy,P.y);
 for(const r of[.55,.8,1.05,1.3]){const x=P.x+fx_*r,z=P.z+fz*r;let top=-1;
  for(const b of boxes)if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&b.bot<P.y+1.7&&b.top>top)top=b.top;
  if(top<0)continue;
  if(top-P.y<.35)continue;if(top-base>2.7)return null;
  let lx=x+fx_*.2,lz=z+fz*.2;if(floorAt(lx,lz,top)!==top){lx=x;lz=z;}
  if(Math.abs(lx)>BOUND||Math.abs(lz)>BOUND||(WZ!==null&&lz<WZ&&top<.6))return null;
  if(blocked(lx,lz,top,.3)||blocked(P.x,P.z,top,.3)||blocked((P.x+lx)/2,(P.z+lz)/2,top,.2))return null;
  return{x:lx,y:top,z:lz,fx:fx_,fz};}
 return null;}
function mantle(){const l=ledge();if(!l)return false;const h=l.y-P.y;P.mt={t:0,d:.26+.13*h,x0:P.x,y0:P.y,z0:P.z,x1:l.x,y1:l.y,z1:l.z,fx:l.fx,fz:l.fz};P.vx=P.vz=P.vy=0;P.slide=0;P.crouch=false;P.scoped=false;P.swT=Math.max(P.swT,P.mt.d+.1);P.shk=Math.max(P.shk,.2);
 stats.mantle=(stats.mantle||0)+1;nz(.11,320,.07);nz(.09,600,.26,'bandpass',.03,.8);nz(.05,1800,.12,'bandpass',.12,1.5);enemies.forEach(e=>hear(e,Ppos(),.3,8));return true;}
function mantleStep(dt){const m=P.mt;m.t+=dt;const k=Math.min(1,m.t/m.d),e=q=>q*q*(3-2*q),u=e(Math.min(1,k/.64)),v=e(Math.max(0,(k-.36)/.64));
 P.y=m.y0+(m.y1+.02-m.y0)*u;P.x=m.x0+(m.x1-m.x0)*v;P.z=m.z0+(m.z1-m.z0)*v;P.vx=P.vz=P.vy=0;
 if(k>=1){P.mt=null;P.y=P.gy=m.y1;P.vx=m.fx*3.4;P.vz=m.fz*3.4;P.land=.3;foot(.07,surfAt(P));}}
function jump(){if(P.mt||CFG.lockMove||P.car||DR.on)return;const g=P.y<=floorAt(P.x,P.z,P.y)+.01;if((!g||tNow-(P.jT||-9)<.5)&&mantle())return;if(!g)P.mq=tNow+.55;
 if(g){P.jT=tNow;P.vy=6.5;P.crouch=false;if(P.slide>0){P.slide=0;P.slcd=.12;}nz(.05,400,.08);}}


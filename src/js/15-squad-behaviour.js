// ---------- squad behaviour ----------
// Guards in a fight work together: some go round the side, one throws a grenade when the player sits tight behind cover,
// and a man hit in the leg is pulled back into cover by the nearest free comrade.
const SQ={t:0,gcd:0,side:1};
function throwAt(e,x,y,z){const p=new V3(e.x,e.y+1.6,e.z),T=1.55,m=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),M(0x3a2f22));m.position.copy(p);scene.add(m);
 grenades.push({p,v:new V3((x-p.x)/T,(y+.2-p.y)/T+7*T,(z-p.z)/T),t:2.9,m,en:true});turnTo(e,x,z,1);e.fl=.4;e.fireT=Math.max(e.fireT,1.2);
 say('Grenade',1.8);tone(1100,.07,.08,'square');tone(1100,.07,.08,'square',0,.22);tone(1100,.07,.08,'square',0,.44);}
function squad(dt){SQ.gcd=Math.max(0,SQ.gcd-dt);SQ.t-=dt;if(SQ.t>0||!P||state!=='play')return;SQ.t=1.2;
 for(const w of enemies)if(w.carried&&!enemies.some(a=>a.alive&&a.help&&a.help.w===w))w.carried=false;
 const C=enemies.filter(e=>e.alive&&e.state==='combat'&&!e.static&&!e.dog&&!e.ride&&!e.script&&!e.civ&&!e.duel&&!e.hunt&&!e.carried&&!e.help);if(!C.length)return;
 const want=Math.min(3,Math.floor(C.length/3)),fl=C.filter(e=>e.mode==='flank').length;
 if(fl<want){const c=C.filter(e=>e.mode==='peek'||e.mode==='hide'||e.mode==='back'||(e.mode==='push'&&e.lostT>2)).sort((a,b)=>dist(b,P)-dist(a,P))[0];if(c&&dist(c,P)>18){SQ.side=-SQ.side;c.side=SQ.side;c.mode='flank';c.fw=null;c.route=null;}}
 if(SQ.gcd<=0&&!CFG.noKill&&C.every(e=>!e.see)&&Math.min(...C.map(e=>e.lostT))>2.2){
  const th=C.filter(e=>!e.heavy&&!e.mark&&!(e.gn>0)&&e.last&&Math.hypot(e.last.x-P.x,e.last.z-P.z)<7).map(e=>[e,dist(e,P)]).filter(q=>q[1]>11&&q[1]<34).sort((a,b)=>a[1]-b[1])[0];
  if(th){th[0].gn=1;SQ.gcd=[26,17,11][diff]||17;const q=th[1]||1;throwAt(th[0],P.x+(P.x-th[0].x)/q*1.2+(Math.random()-.5)*1.6,P.y,P.z+(P.z-th[0].z)/q*1.2+(Math.random()-.5)*1.6);}}
 for(const w of enemies)if(w.alive&&w.limp&&!w.helped&&w.state==='combat'&&!w.static&&!w.heavy&&!w.dog&&!w.ride){const a=C.filter(e=>e!==w&&!e.limp&&!e.heavy&&!e.mark&&dist(e,w)<24&&dist(e,P)>9).sort((x,y)=>dist(x,w)-dist(y,w))[0];if(a){w.helped=true;a.help={w,s:0,t:0};a.route=null;}}}
function helpStep(e,dt){const h=e.help,w=h.w;h.t+=dt;if(!w.alive||h.t>16){w.carried=false;e.help=null;e.mode='peek';e.modeT=2;return;}
 if(h.s===0){if(navTo(e,w,5,dt)||dist(e,w)<1.7){h.s=1;h.t=0;const d=dist(e,P)||1,aw={x:clampB(e.x+(e.x-P.x)/d*9),y:e.y,z:clampB(e.z+(e.z-P.z)/d*9)};h.c=findCover(e)||(canWalk(e,aw)?aw:null);w.carried=true;e.route=null;}return;}
 const done=!h.c||navTo(e,h.c,2.3,dt),bx_=Math.sin(e.yaw),bz=Math.cos(e.yaw),nx=e.x+bx_,nz=e.z+bz;e.crT=.6;if(!blocked(nx,nz,e.y,.3)){w.x=nx;w.z=nz;}else{w.x=e.x;w.z=e.z;}w.y=e.y;w.yaw=e.yaw;
 if(done||h.t>9){w.carried=false;w.static=true;w.home=w.yaw;w.duck=2;w.route=null;e.help=null;e.mode='peek';e.modeT=1.5;}}


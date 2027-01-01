// ---------- HUD ----------
const mapC=$('map'),cmpC=$('cmp');let objKey='',markKey='',rngT=0,spotT=0;
function markers(){const m=[];hostages.forEach(h=>{if(!h.freed)m.push([h.x,h.z,EC().ho,'h','H']);});charges.forEach(c=>{if(!c.done)m.push([c.x,c.z,'#f2d04a','h','C']);});
 enemies.forEach(e=>{if(e.target&&e.alive&&(e.spotted||e.state==='flee'))m.push([e.x,e.z,EC().en,'t','T']);});
 if(alarm.runner&&alarm.runner.alive)m.push([alarm.runner.x,alarm.runner.z,'#ff5ad1','r','R']);
 if(convoy&&!convoy.halted&&convoy.t<=0)m.push([vehicles[0].x,0,'#f2d04a','t','V']);
 friends.forEach(f=>{if(f.alive)m.push([f.x,f.z,'#6fb7ff','h','TEAM']);});
 enemies.forEach(e=>{if(e.ping>0&&e.alive&&!e.spotted)m.push([e.x,e.z,EC().en,'t','SHOT']);});
 rides.forEach(r=>{if(P.car!==r)m.push([r.x,r.z,'#e8d9a8','t','RIDE']);});if(CFG.marks)m.push(...CFG.marks());
 if(allDone()&&!CFG.noExfil)m.push([EX.x,EX.z,'#ffffff','x','EXIT']);return m;}
function mapLabel(){const E=EC();$('mapl').innerHTML=tk(`Range ${mapR} m · M to change`)+`<br><b style="color:${E.ho}">■ hostage</b> &nbsp;<b style="color:${E.en}">◆ target</b> &nbsp;<b style="color:${E.en2}">● guard</b><br><b style="color:#c9c1ad">● alarm</b> &nbsp;<b style="color:${E.sup}">● supplies</b> &nbsp;<b style="color:#fff">▲ exit</b>`;}
function mark(x,px,py,col,k,r){x.fillStyle=col;x.strokeStyle='rgba(0,0,0,.8)';x.lineWidth=2;x.beginPath();
 if(k==='h')x.rect(px-r,py-r,r*2,r*2);else if(k==='t'){x.moveTo(px,py-r*1.4);x.lineTo(px+r*1.2,py);x.lineTo(px,py+r*1.4);x.lineTo(px-r*1.2,py);x.closePath();}
 else if(k==='x'){x.moveTo(px,py-r*1.4);x.lineTo(px+r*1.3,py+r);x.lineTo(px-r*1.3,py+r);x.closePath();}else x.arc(px,py,r,0,7);
 x.fill();x.stroke();}
function drawCompass(mk){const x=cmpC.getContext('2d'),Wd=cmpC.width,H=cmpC.height;x.clearRect(0,0,Wd,H);const hd=((-P.yaw*180/Math.PI)%360+360)%360,k=Wd/140;
 x.textAlign='center';x.font='600 24px "Barlow Condensed",sans-serif';x.shadowColor='#000';x.shadowBlur=4;
 for(let b=0;b<360;b+=15){const o=((b-hd+540)%360)-180;if(Math.abs(o)>68)continue;const px=Wd/2+o*k;x.fillStyle=b%45?'rgba(230,211,173,.4)':'#e6d3ad';
  if(b%45===0)x.fillText(['N','NE','E','SE','S','SW','W','NW'][b/45],px,24);else x.fillRect(px-1,10,2,12);}
 x.font='600 20px "Barlow Condensed",sans-serif';const used=[];
 for(const[wx,wz,col,kd,lb]of mk.slice().sort((a,b)=>Math.hypot(a[0]-P.x,a[1]-P.z)-Math.hypot(b[0]-P.x,b[1]-P.z))){const d=Math.hypot(wx-P.x,wz-P.z),b=Math.atan2(wx-P.x,-(wz-P.z))*180/Math.PI,o=((b-hd+540)%360)-180,px=Wd/2+Math.max(-68,Math.min(68,o))*k;
  x.fillStyle=col;x.beginPath();x.moveTo(px,30);x.lineTo(px-8,44);x.lineTo(px+8,44);x.fill();if(used.every(u=>Math.abs(u-px)>70)){used.push(px);x.fillText(lb+' '+Math.round(d)+'m',px,66);}}
 x.fillStyle='#fff';x.fillRect(Wd/2-1,0,2,8);}
function drawMap(mk){const x=mapC.getContext('2d'),S=mapC.width,R=S/2,sc=R/mapR,c=Math.cos(P.yaw),s=Math.sin(P.yaw);x.clearRect(0,0,S,S);x.save();x.beginPath();x.arc(R,R,R-2,0,7);x.clip();
 x.fillStyle='rgba(14,17,11,.86)';x.fillRect(0,0,S,S);
 x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.moveTo(R,R);x.arc(R,R,R,-Math.PI/2-.6,-Math.PI/2+.6);x.fill();
 x.strokeStyle='rgba(230,211,173,.2)';x.lineWidth=2;x.beginPath();x.arc(R,R,R/2,0,7);x.stroke();
 x.save();x.translate(R,R);x.rotate(P.yaw);x.scale(sc,sc);x.translate(-P.x,-P.z);
 for(const b of boxes)if(b.nav){x.fillStyle=b.top>2?'rgba(230,211,173,.66)':'rgba(230,211,173,.32)';x.fillRect(b.x0,b.z0,b.x1-b.x0,b.z1-b.z0);}
 x.fillStyle='#b9a36a';for(const v of vehicles)x.fillRect(v.x-v.len/2,-1.1,v.len,2.2);
 x.restore();x.font='600 20px "Barlow Condensed",sans-serif';x.textAlign='center';
 const dot=(wx,wz,col,k,r,cl)=>{let dx=(wx-P.x)*sc,dz=(wz-P.z)*sc,px=dx*c-dz*s,py=dx*s+dz*c;const l=Math.hypot(px,py);let far=false;if(l>R-22){if(!cl)return;px*=(R-22)/l;py*=(R-22)/l;far=true;}
  mark(x,R+px,R+py,col,k,r);if(far){x.fillStyle='#fff';x.fillText(Math.round(l/sc)+'m',R+px*.8,R+py*.8+7);}};
 if(alarm.pos)dot(alarm.pos.x,alarm.pos.z,alarm.on?'#ff3020':'#c9c1ad','v',7,true);
 crates.forEach(q=>{if(!q.used)dot(q.x,q.z,EC().sup,'v',6);});
 enemies.forEach(e=>{if(e.alive&&e.spotted&&!e.target&&!e.dum)dot(e.x,e.z,e.state==='combat'?EC().en:EC().en2,'v',7);});
 for(const[wx,wz,col,kd]of mk)dot(wx,wz,col,kd,9,true);
 x.fillStyle='rgba(230,211,173,.7)';x.fillText(Math.round(mapR/2)+' m',R,R/2-6);
 x.restore();x.strokeStyle='rgba(230,211,173,.7)';x.lineWidth=3;x.beginPath();x.arc(R,R,R-2,0,7);x.stroke();
 x.font='700 24px "Barlow Condensed",sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText('N',R+s*(R-18),R-c*(R-18)+8);
 x.beginPath();x.moveTo(R,R-13);x.lineTo(R-9,R+9);x.lineTo(R+9,R+9);x.fill();
 if(WON){const sg=WIND>0?1:-1,a=Math.atan2(sg*c,-sg*s);x.save();x.translate(38,40);x.rotate(a);x.strokeStyle=x.fillStyle='rgba(230,211,173,.95)';x.lineWidth=4;x.beginPath();x.moveTo(0,17);x.lineTo(0,-9);x.stroke();x.beginPath();x.moveTo(0,-22);x.lineTo(-9,-7);x.lineTo(9,-7);x.fill();x.restore();x.font='600 21px "Barlow Condensed",sans-serif';x.fillStyle='rgba(230,211,173,.95)';x.fillText('wind '+Math.abs(WIND).toFixed(1),50,88);}}
function drawBig(mk){const cvs=$('big');if(!cvs)return;const x=cvs.getContext('2d'),S=cvs.width;let x0=P.x,x1=P.x,z0=P.z,z1=P.z;
 for(const b of boxes)if(b.nav){x0=Math.min(x0,b.x0);x1=Math.max(x1,b.x1);z0=Math.min(z0,b.z0);z1=Math.max(z1,b.z1);}
 const sc=(S-60)/Math.max(x1-x0,z1-z0),ox=(S-(x1-x0)*sc)/2,oz=(S-(z1-z0)*sc)/2,T=(wx,wz)=>[ox+(wx-x0)*sc,oz+(wz-z0)*sc];
 x.clearRect(0,0,S,S);x.fillStyle='rgba(14,17,11,.9)';x.fillRect(0,0,S,S);
 for(const b of boxes)if(b.nav){const[a,c]=T(b.x0,b.z0);x.fillStyle=b.top>2?'rgba(230,211,173,.66)':'rgba(230,211,173,.32)';x.fillRect(a,c,(b.x1-b.x0)*sc,(b.z1-b.z0)*sc);}
 x.fillStyle='#b9a36a';for(const v of vehicles){const[a,c]=T(v.x-v.len/2,-1.1);x.fillRect(a,c,v.len*sc,2.2*sc);}
 x.font='600 20px "Barlow Condensed",sans-serif';x.textAlign='center';
 if(alarm.pos){const[a,c]=T(alarm.pos.x,alarm.pos.z);mark(x,a,c,alarm.on?'#ff3020':'#c9c1ad','v',7);}
 crates.forEach(q=>{if(!q.used){const[a,c]=T(q.x,q.z);mark(x,a,c,EC().sup,'v',6);}});
 enemies.forEach(e=>{if(e.alive&&e.spotted&&!e.target){const[a,c]=T(e.x,e.z);mark(x,a,c,e.state==='combat'?EC().en:EC().en2,'v',7);}});
 for(const[wx,wz,col,kd]of mk){const[a,c]=T(wx,wz);mark(x,a,c,col,kd,9);}
 const[px,py]=T(P.x,P.z);x.save();x.translate(px,py);x.rotate(-P.yaw);x.fillStyle='#fff';x.beginPath();x.moveTo(0,-15);x.lineTo(-10,10);x.lineTo(10,10);x.fill();x.restore();
 x.fillStyle='#e6d3ad';x.fillText('N',S/2,24);}
function hud(dt){
 const o=[];if(convoy)o.push([convoy.halted,'Stop the convoy']);
 if(CFG.targets){const l=tgtLeft();o.push([l===0,CFG.targets>1?`${CFG.kill} ${CFG.targets-l}/${CFG.targets}`:CFG.kill]);}
 if(charges.length)o.push([CFG.optCharges?tgtLeft()===0||!!(sail&&sail.sunk):planted===charges.length,`${CFG.chargeLabel||'Plant charges on the caches'} ${planted}/${charges.length}`]);
 if(hostages.length)o.push([freed===hostages.length,`Free the hostages ${freed}/${hostages.length}`]);
 if(CFG.clues)CFG.clues.forEach(c=>o.push([false,c]));
 if(CFG.noKill)o.push([false,'No kills. Knock guards out (E) or dart them (pistol)']);
 if(CFG.team){const a=friends.filter(f=>f.alive).length;o.push([false,`Keep the team alive ${a}/${friends.length}`]);o.push([false,`Crossing ${Math.max(0,Math.min(100,Math.round(CFG.team.s/CFG.team.len*100)))}%`]);}
 if(CFG.objs)CFG.objs().forEach(q=>o.push(q));
 if(!CFG.noExfil)o.push([false,CFG.exLabel||'Return to the red flare',!allDone()]);
 const html='<b>'+MS.name+'</b>'+o.map(([d,t,off])=>`<div class="${d?'done':off?'off':''}">${tk(t)}</div>`).join('');if(html!==objKey){objKey=html;$('obj').innerHTML=html;}
 const live=enemies.filter(e=>e.alive&&!e.ride),cmb=live.filter(e=>e.state==='combat');let warn='';
 if(CFG.warn&&CFG.warn())warn=CFG.warn();
 else if(CFG.gen&&CFG.gen.down)warn=`Lights out. Backup power in ${Math.ceil(CFG.gen.t)} s`;
 else if(sail&&!sail.go&&!sail.sunk&&tgtLeft()>0)warn=planted===charges.length?'Charges set. Get clear of the boat':`Boat sails in ${Math.floor(sail.t/60)}:${String(Math.floor(sail.t%60)).padStart(2,'0')}`;
 else if(enemies.some(e=>e.inSight&&e.alive))warn='He has you in his sights. Move.';
 else if(alarm.on&&reinfT>0)warn=`Alarm raised. Reinforcements in ${Math.ceil(reinfT)} s`;
 else if(alarm.runner&&alarm.runner.alive)warn=alarm.runner.hes>0?'A guard is about to run for the alarm':dist(alarm.runner,alarm.pos)<2.5?'A guard is at the alarm box':`Guard running for the alarm, ${Math.round(dist(alarm.runner,alarm.pos))} m to go`;
 else if(convoy&&!convoy.halted)warn=convoy.t>0?`Convoy arrives in ${Math.ceil(convoy.t)} s`:'Convoy in the canyon';
 $('slab').textContent=CFG.slab?CFG.slab():CFG.team?(enemies.some(e=>e.alive&&e.hunt)?'Team under fire':'Team advancing'):CFG.nests?(enemies.some(e=>e.inSight)?'In his sights':'He is hunting you'):cmb.length?'Compromised':live.some(e=>e.state==='search')?'Guards searching':inBush()?'Hidden in the grass':'Undetected';
 const sus=Math.max(0,...live.filter(e=>e.state!=='combat').map(e=>e.sus)),di=$('det').firstElementChild;di.style.width=(cmb.length?100:sus*100)+'%';
 di.style.background=cmb.length?'#e8452c':sus>.5?'#f0a35a':'#e6d3ad';$('warn').textContent=tk(warn);if(MOB)tcUpd();$('spd').style.opacity=(P.slK*.6).toFixed(2);
 $('hp').querySelector('.bar i').style.width=P.hp/P.max*100+'%';$('items').textContent=tk(`Grenades ${P.gren} (G)  ·  Medkits ${P.med} (H)  ·  Tripwires ${P.trip||0} (5)  ·  Drone ${Math.ceil(DR.bat)}s (4)  ·  Stone (T)  ·  Knife (E)`);
 const w=W[P.w];$('wname').textContent=w.n;$('ammo').querySelector('.n').textContent=P.am[P.w];$('ammo').querySelector('.r').textContent=' / '+P.rs[P.w];
 $('ast').textContent=P.reload>0?'Reloading':P.bolt>0&&!w.auto?(W[P.w].bolt?'Cycling bolt':'Ready'):P.am[P.w]?'Ready':'Empty, press R';
 $('slots').innerHTML=W.map((q,i)=>CFG.only!==undefined&&i!==CFG.only?'':i===P.w?`<b>${i+1} ${q.n}</b>`:`${i+1} ${q.n}`).filter(q=>q).join(' &nbsp; ');
 const sc_=P.scoped&&!kc;$('scope').style.display=sc_?'block':'none';const cr=$('cross');cr.style.display=sc_||kc?'none':'block';hmT-=dt;$('hm').style.opacity=hmT>0?1:0;cr.style.left=locked||MOB?'50%':curX+'px';cr.style.top=locked||MOB?'50%':curY+'px';
 if(P.scoped){const z=zoomOf(),key=P.w+'|'+z+'|'+innerHeight;$('zl').textContent=z+'x';$('breath').firstElementChild.style.width=P.breath*100+'%';
  if(key!==markKey){markKey=key;const half=Math.tan(70/z*Math.PI/360),wp=Math.tan(.5/300)/half*innerHeight/2;$('marks').innerHTML=(WON?[-3,-2,-1,1,2,3].map(k=>`<i style="left:${wp*k-1}px;top:-5px;width:2px;height:10px;margin:0"></i>`).join('')+`<span style="left:${-wp*3-80}px;top:12px;white-space:nowrap">0.5 m at 300</span>`:'')+(P.w===0?(WON?[100,200,250,300]:[100,150,200]):[50,100,150]).map(d=>{const y=Math.tan(9.8*d/(2*w.v*w.v))/half*innerHeight/2;return`<i style="top:${y}px"></i><span style="top:${y}px">${d}</span>`;}).join('');}
  rngT-=dt;if(rngT<=0){rngT=.2;const dir=new V3();camera.getWorldDirection(dir);const list=solids.slice();enemies.forEach(e=>{if(e.alive&&!e.hidden)list.push(...e.hits);});rc.set(camera.position,dir);rc.near=.5;rc.far=600;const h=rc.intersectObjects(list,false)[0];$('rng').textContent=(h?Math.round(h.distance)+' m':'')+(WON?(cw=>`   wind ${Math.abs(cw).toFixed(1)} m/s ${Math.abs(cw)<.15?'':cw>0?'→':'←'}`)(WIND*Math.cos(P.yaw)):'');const bc=$('bc');if(KIT.comp&&P.w===0&&h){const d=h.distance,v=W[0].v,kk=innerHeight/2/Math.tan(70/zoomOf()*Math.PI/360);bc.style.display='block';bc.style.left=`calc(50% + ${(.25*WIND*Math.cos(P.yaw)*d/(v*v)*kk).toFixed(1)}px)`;bc.style.top=`calc(50% + ${(Math.tan(9.8*d/(2*v*v))*kk).toFixed(1)}px)`;}else bc.style.display='none';}}
 spotT-=dt;if(spotT<=0){spotT=.3;const dir=new V3();camera.getWorldDirection(dir);const lim=P.scoped?Math.cos(camera.fov*Math.PI/360*.8):Math.cos(.45),far=P.scoped?400:90;
  for(const e of enemies)if(e.alive&&!e.spotted&&!e.hidden){const t=new V3(e.x,e.y+1.2,e.z),v=t.clone().sub(camera.position),d=v.length();if(d<far&&v.divideScalar(d).dot(dir)>lim&&los(camera.position,t))e.spotted=true;}}
 for(const q of hides)q.m.visible=!(P.scoped&&Math.abs(P.y-(q.y||0))<1.5&&Math.hypot(q.x-P.x,q.z-P.z)<q.r+2.5);
 $('low').style.opacity=P.hp<P.max*.35?.22+.13*Math.sin(tNow*5):0;
 const mk=markers();drawCompass(mk);drawMap(mk);if(invOn)drawBig(mk);
 if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').textContent='';}hsT-=dt;$('hs').style.opacity=hsT>0?1:0;}
let invOn=false;
function showInv(on){const el=$('inv');invOn=!!(on&&P);el.style.display=invOn?'block':'none';if(!invOn)return;
 el.innerHTML='<h3>Inventory and map</h3><div class="invw"><div><table>'+W.map((w,i)=>`<tr><td>${i+1}. ${w.n}${i===P.w?' (in hand)':''}<em>${w.d}</em></td><td>${P.am[i]} / ${P.rs[i]}</td></tr>`).join('')+
  `<tr><td>Grenades<em>G to throw, 2.6 second fuse</em></td><td>${P.gren}</td></tr><tr><td>Medkits<em>H to restore 50 health</em></td><td>${P.med}</td></tr><tr><td>Tripwire charges<em>5 to set one at your feet. It goes off when a guard walks into it</em></td><td>${P.trip||0}</td></tr><tr><td>Recon drone<em>4 to fly it. Guards you look at are tagged</em></td><td>${Math.ceil(DR.bat)} s</td></tr></table><div class="gad"><button data-g="nv">Night vision (X)</button><button data-g="th">Thermal scope (Z)</button><button data-g="dr">Drone (4)</button><button data-g="tr">Tripwire (5)</button></div></div><canvas id="big" width="560" height="560"></canvas></div>`;el.querySelectorAll('.gad button').forEach(b=>b.onclick=()=>{const g=b.dataset.g;showInv(false);if(g==='nv')toggleNV();else if(g==='th')toggleTH();else if(g==='dr')droneToggle();else placeTrip();});}


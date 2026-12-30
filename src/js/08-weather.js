// ---------- weather ----------
const WX={kind:null,k:0,t:0,see:1,hear:1,base:0,lt:20,fl:0,rs:0,said:0},RN=420,rainG=new THREE.BufferGeometry(),rainA=new Float32Array(RN*6);rainG.setAttribute('position',new THREE.BufferAttribute(rainA,3));
const rain=new THREE.LineSegments(rainG,new THREE.LineBasicMaterial({color:0xb7c8d8,transparent:true,opacity:.34,fog:false,depthWrite:false}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
for(let i=0;i<RN;i++){rainA[i*6]=(Math.random()-.5)*44;rainA[i*6+1]=Math.random()*16;rainA[i*6+2]=(Math.random()-.5)*44;}
function wxInit(){const k=DF.wx||MS.wx||null;if(MS.wnd&&!WIND)WIND=MS.wnd;WX.kind=k;WX.k=0;WX.t=0;WX.see=1;WX.hear=1;WX.lt=14+Math.random()*20;WX.fl=0;WX.rs=0;WX.said=0;rain.visible=k==='rain';if(k==='storm'&&!WIND)WIND=3.2*(MI%2?-1:1);if(k==='rain'&&!WIND)WIND=1.6*(MI%2?1:-1);WX.base=WIND;WON=Math.abs(WIND)>.2;if(k==='rain'){WX.k=1;WX.see=.8;WX.hear=.6;}}
// rain falls in a box that follows the camera; the menu calls this too, so its circling camera is in the rain and not looking at it
function rainFall(dt){const c=camera.position,w=(v,o,h)=>o+((v-o+h)%(2*h)+2*h)%(2*h)-h,sx=WIND*.5,f=dt*17;for(let i=0;i<RN;i++){const j=i*6;let x=w(rainA[j]+sx*dt,c.x,22),y=rainA[j+1]-f,z=w(rainA[j+2],c.z,22);if(y<c.y-6)y+=18;if(y>c.y+12)y-=18;rainA[j]=x;rainA[j+1]=y;rainA[j+2]=z;rainA[j+3]=x+sx*.045;rainA[j+4]=y+.75;rainA[j+5]=z;}rainG.attributes.position.needsUpdate=true;}
function wxTick(dt){const e=MS.env;if(!WX.kind){return;}WX.t+=dt;
 if(WX.kind==='storm'){const ph=(WX.t+55)%80,tg=ph<10?ph/10:ph<32?1:ph<42?1-(ph-32)/10:0;if(tg>0&&WX.k===0&&WX.said!==1){WX.said=1;say('A dust front is rolling in. Nobody sees far in it',4);}if(tg===0&&WX.k>0&&WX.said===1){WX.said=2;say('The dust is clearing',3);}
  WX.k=tg;WX.see=1-.55*tg;WX.hear=1-.4*tg;WIND=WX.base*(1+1.6*tg);scene.fog.near=e.fog[0]*(1-tg)+3*tg;scene.fog.far=e.fog[1]*(1-tg)+70*tg;dustOp=(MS.night?.16:.32)+tg*.55;dust.material.size=.16+tg*.2;
  WX.rs-=dt;if(tg>.3&&WX.rs<=0){WX.rs=1.6;nzs(.09*tg,420,3.2,'bandpass',.6);}}
 else if(WX.kind==='rain'){const c=camera.position;rainFall(dt);rain.material.opacity=P&&P.scoped?.14:.34;rain.visible=!boxes.some(b=>b.bot>c.y&&b.bot<c.y+8&&c.x>b.x0&&c.x<b.x1&&c.z>b.z0&&c.z<b.z1);
  WX.rs-=dt;if(WX.rs<=0){WX.rs=1.1;nzs(.05,5200,2.4,'highpass',.5);nzs(.03,900,2.4,'lowpass',.5);}
  // rain on standing water: a drip wherever a drop lands in a puddle near the player
  WX.dr=(WX.dr||0)-dt;if(WX.dr<=0&&P&&state==='play'){WX.dr=.04+Math.random()*.06;const a=Math.random()*6.283,r=Math.sqrt(Math.random())*7,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(P.y<1&&(pudAt(x,z)||(CFG.wade&&Math.abs(z)<CFG.wade)))at(x,z,()=>{const v=.05*(1-r/9);nz(v,3400+Math.random()*3600,.02,'bandpass',0,7);tone(800+Math.random()*700,v*.4,.05,'sine',380);});}
  WX.lt-=dt;if(WX.lt<=0){WX.lt=18+Math.random()*30;WX.fl=.5;const dl=.6+Math.random()*2.2;nz(.5,160,2.6,'lowpass',dl);nzs(.12,300,2.8,'lowpass',.5);}
  if(WX.fl>0){WX.fl-=dt;const on=WX.fl>.38||(WX.fl<.24&&WX.fl>.14);hemi.intensity=e.hemi[2]*(on?3.2:1);}}}

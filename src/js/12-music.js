// ---------- music ----------
const MUS={g:null,f:null,osc:[],t:0,beat:0,bar:0,tense:0,r:0},MROOT=[73.42,61.74,82.41,65.41,69.3,77.78,58.27,87.31,73.42,55,65.41,73.42];
function musInit(){if(!ac||MUS.g)return;const g=ac.createGain();g.gain.value=0;g.connect(master);MUS.g=g;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=300;f.Q.value=.5;f.connect(g);MUS.f=f;
 for(const[r,ty,v]of[[1,'sawtooth',.045],[1.498,'triangle',.05],[.5,'sine',.11],[2.006,'sawtooth',.016]]){const o=ac.createOscillator(),og=ac.createGain();o.type=ty;o.frequency.value=73.42*r;og.gain.value=v;o.connect(og);og.connect(f);o.start();MUS.osc.push([o,r]);}
 const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.07;lg.gain.value=90;l.connect(lg);lg.connect(f.frequency);l.start();}
function mnote(fr,v,len,type,when,cut){const t=ac.currentTime+(when||0),o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain();o.type=type||'triangle';o.frequency.value=fr;fl.type='lowpass';fl.frequency.setValueAtTime(cut||1800,t);fl.frequency.exponentialRampToValueAtTime(300,t+len);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(fl);fl.connect(g);g.connect(MUS.g);o.start(t);o.stop(t+len+.03);}
function mkick(v){const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(38,t+.16);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+.22);o.connect(g);g.connect(MUS.g);o.start(t);o.stop(t+.25);}
function musTick(dt){if(!ac)return;const on=!!SET.mus&&state==='play'&&!!MS;if(!MUS.g){if(on)musInit();if(!MUS.g)return;}
 MUS.g.gain.setTargetAtTime(on?.6:0,ac.currentTime,.5);if(!on)return;const root=MROOT[MI%MROOT.length]*(MS.night?.891:1);
 if(MUS.r!==root){MUS.r=root;MUS.osc.forEach(([o,r])=>o.frequency.setTargetAtTime(root*r,ac.currentTime,.3));}
 const hot=alarm.on||enemies.some(e=>e.alive&&!e.script&&(e.state==='combat'||e.hunt&&e.seeF));MUS.tense+=((hot?1:0)-MUS.tense)*Math.min(1,dt*(hot?.9:.35));
 MUS.f.frequency.setTargetAtTime(270+MUS.tense*430,ac.currentTime,.5);const spb=60/(72+MUS.tense*40)/2,fq=n=>root*2*Math.pow(2,n/12);
 MUS.t-=dt;if(MUS.t>0)return;MUS.t+=spb;if(MUS.t<-.5)MUS.t=0;const b=MUS.beat++,sc=[0,3,5,7,10,12,15];
 if(MUS.tense>.2){if(b%4===0)mkick(.2*MUS.tense);else if(b%8===6)mkick(.12*MUS.tense);mnote(fq([0,0,3,0,5,0,3,7][b%8]),.05*MUS.tense,.17,'sawtooth',0,800+MUS.tense*1100);}
 if(b%4===0&&Math.random()<.5-MUS.tense*.25){const n=sc[Math.random()*sc.length|0];mnote(fq(n)*2,.034,1.7,'triangle',0,2200);if(Math.random()<.4)mnote(fq(n+7)*2,.018,1.9,'sine',spb*2,2000);}
 if(b%32===0)MUS.osc[1][0].frequency.setTargetAtTime(root*[1.498,1.335,1.587,1.498][(MUS.bar++)%4],ac.currentTime,1.2);}
function nz(v,f,len,type='lowpass',when=0,q=.7){if(!ac||v<=.002)return;const t=ac.currentTime+when,s=ac.createBufferSource();s.buffer=nbuf;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;
 const g=ac.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(fl);fl.connect(g);g.connect(OUT||master);send(g);s.start(t,Math.random()*1.5);s.stop(t+len+.02);}
function tone(f,v,len,type='square',f2=0,when=0){if(!ac||v<=.002)return;const t=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+len);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g);g.connect(OUT||master);o.start(t);o.stop(t+len+.02);}
// An explosion heard from xd metres away. The sound arrives late over distance: a crack and a thump up close, a long low body,
// an echo that rolls back after it, and bits coming down nearby. From far off only the dull part is left. sz is the weight.
function blastSnd(p,xd,sz=1){const w=Math.min(1.1,xd/343),k=.75+.25*sz;at(p.x,p.z,()=>{nz(.3*att(xd,22)*k,5200,.07,'highpass',w,.7);
  rv(.75,()=>{nz((.95*att(xd,70)+.12)*k,460,1+.3*sz,'lowpass',w);nz(.55*att(xd,110)*k,150,1.5+.5*sz,'lowpass',w+.03);nz(.45*att(xd,40),2400,.32,'lowpass',w);tone(72,.55*att(xd,55)*k,.6+.25*sz,'sine',26,w);if(sz>1.3)tone(44,.5*att(xd,90),1.3,'sine',20,w);});
  rv(1,()=>nz(.28*att(xd,140)*k,240,2.2,'lowpass',w+.38+Math.min(.5,xd/400)));
  for(let i=0;i<7;i++)nz(.055*att(xd,24),700+Math.random()*2600,.04+Math.random()*.06,'bandpass',w+.35+Math.random()*1.2,.4+Math.random()*1.2);});}
const boom=(v,f,len)=>nz(v,f,len),tick=(fr,v=.08,len=.05)=>tone(fr,v,len),att=(d,k=30)=>1/(1+(d/k)*(d/k)),click=(when=0,f=2800,v=.09)=>nz(v,f,.035,'bandpass',when,4);
function voice(d,seq){if(!ac)return;const v=.17*att(d,45);if(v<.004)return;let w=0;for(const[f1,f2,len]of seq){const t=ac.currentTime+w,o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+len);
  fl.type='bandpass';fl.frequency.setValueAtTime(700+Math.random()*500,t);fl.frequency.linearRampToValueAtTime(1100+Math.random()*500,t+len);fl.Q.value=3;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+len);
  o.connect(fl);fl.connect(g);g.connect(OUT||master);o.start(t);o.stop(t+len+.02);w+=len+.04;}}
const BARK={alert:[[150,210,.13],[220,170,.2]],search:[[130,190,.22]],down:[[230,120,.35]],pain:[[280,200,.14]],run:[[170,230,.1],[230,230,.1],[230,160,.18]]};
function bark(e,k){if(barkT>0&&k!=='pain')return;barkT=.5;at(e.x,e.z,()=>voice(Math.hypot(e.x-P.x,e.z-P.z),BARK[k]));}
function casing(w,v=1){const k=P&&surfAt(P)===3?.3:1;for(let i=0;i<3;i++)tone(4300+Math.random()*2600,.028*v*k/(i+1),.04,'sine',0,w+[0,.1,.16][i]+Math.random()*.02);nz(.02*v*k,6500,.03,'bandpass',w,5);}
function boltSnd(){const c=(w,r,v)=>{if(!smp('click',v,{when:w,rate:r}))click(w,2800*r,.1);};c(.3,1.3,.3);nz(.045,1900,.09,'bandpass',.36,1.2);c(.44,.78,.5);nz(.045,2500,.08,'bandpass',.62,1.2);c(.72,1.02,.5);c(.8,1.4,.22);casing(.62);}
function shotSnd(i){const kd=W[i].k;
 if(kd==='shot'){rv(.5,()=>{if(!smp('rifle',.9,{rate:.74,lp:5200})){nz(.6,900,.3);nz(.5,260,.3);}});nz(.3,420,.16);tone(58,.24,.2,'sine',34);const c=(w,r,v)=>{if(!smp('click',v,{when:w,rate:r}))click(w,2600*r,.1);};c(.34,.7,.5);nz(.06,1500,.1,'bandpass',.36,1);c(.52,.95,.55);casing(.6,1.1);return;}
 if(kd==='lmg'){rv(.4,()=>{if(!smp('carb',.8,{rate:.84})){nz(.42,2000,.16);nz(.34,360,.14);}});tone(66,.1,.09,'sine',40);casing(.3+Math.random()*.1,.7);return;}
 if(kd==='dmr'){rv(KIT.sup?.12:.5,()=>{if(!smp(KIT.sup?'pistol':'rifle',KIT.sup?.55:.85,KIT.sup?{lp:2400,rate:.8}:{rate:1.14})){nz(.5,1900,.26);nz(.4,320,.2);}});if(!KIT.sup)tone(64,.16,.13,'sine',38);click(.05,3000,.06);casing(.42,.9);return;}
 if(i===0&&KIT.sup){rv(.12,()=>{if(!smp('pistol',.55,{lp:2400,rate:.78})){nz(.14,900,.1);tone(120,.08,.08,'sine');}});boltSnd();return;}
 if(i===0){rv(.55,()=>{if(!smp('rifle',.95)){nz(.55,1700,.3);nz(.5,300,.25);nz(.13,500,.9,'lowpass',.22);}});tone(62,.2,.16,'sine',38);boltSnd();}
 else if(i===1){rv(.36,()=>{if(!smp('carb',.72)){nz(.38,2400,.14);nz(.3,400,.12);nz(.06,600,.5,'lowpass',.15);}});casing(.36+Math.random()*.08,.8);}else{if(!smp('pistol',.3,{lp:1500,rate:1.12})){nz(.07,900,.07);tone(140,.05,.05,'sine');}click(.02,3400,.05);casing(.4,.6);}}
function siren(){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sawtooth';for(let i=0;i<6;i++){o.frequency.setValueAtTime(520,t+i);o.frequency.linearRampToValueAtTime(860,t+i+.5);o.frequency.linearRampToValueAtTime(520,t+i+1);}
 g.gain.setValueAtTime(.05,t);g.gain.linearRampToValueAtTime(0,t+6);o.connect(g);g.connect(master);o.start();o.stop(t+6);}
function stopAmb(){if(amb){try{amb.s.stop();amb.l.stop();}catch(e){}amb=null;}if(eng){try{eng.o.stop();}catch(e){}eng=null;}}
function startAmb(){stopAmb();if(!ac)return;if(RVG)RVG.gain.value=RVW[MS.build.name]||(MS.night?.42:.5);const k=MS.amb,s=ac.createBufferSource();s.buffer=nbuf;s.loop=true;const fl=ac.createBiquadFilter();fl.type='bandpass';fl.frequency.value=k[0];fl.Q.value=.6;const g=ac.createGain();g.gain.value=k[1];
 const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.13;lg.gain.value=k[1]*.6;l.connect(lg);lg.connect(g.gain);l.start();s.connect(fl);fl.connect(g);g.connect(master);s.start();amb={s,l,g};}
function ambTick(dt){barkT-=dt;if(!ac)return;
 if(MS.night){crk-=dt;if(crk<=0){crk=.5+Math.random()*2;const f=4200+Math.random()*500;for(let i=0;i<3;i++)tone(f,.012,.04,'sine',0,i*.07);}}
 gst-=dt;if(gst<=0){gst=7+Math.random()*12;at(P.x+(Math.random()-.5)*30,P.z+(Math.random()-.5)*30,()=>nzs(MS.amb[1]*(MS.snow?2.4:1.5),MS.snow?900:480,3+Math.random()*3));}
 if(!MS.night&&!MS.snow){brd-=dt;if(brd<=0){brd=5+Math.random()*11;at(P.x+(Math.random()-.5)*30,P.z+(Math.random()-.5)*30,()=>{if(WZ!==null){tone(1500,.016,.28,'triangle',980);tone(1450,.013,.3,'triangle',900,.34);}else{const f=2600+Math.random()*1500,n=2+(Math.random()*3|0);for(let i=0;i<n;i++)tone(f,.013,.07,'sine',f*1.25,i*.11);}});}}
 if(MS.night){owl-=dt;if(owl<=0){owl=18+Math.random()*25;at(P.x+(Math.random()-.5)*30,P.z+(Math.random()-.5)*30,()=>{tone(390,.028,.35,'sine',360);tone(350,.032,.5,'sine',322,.5);});}}
 if(WZ!==null||CFG.wade){wtr-=dt;if(wtr<=0){wtr=1.5+Math.random()*1.6;const d=CFG.wade?Math.max(0,Math.abs(P.z)-CFG.wade):Math.max(0,P.z-WZ);nzs(.06*att(d,28),520,1.5,'lowpass');}}
 fck-=dt;if(fck<=0){fck=.05+Math.random()*.2;let bd=1e9,bf=null;for(const f of fires){const d=Math.hypot(f.x-P.x,f.z-P.z);if(d<bd){bd=d;bf=f;}}if(bf&&bd<24)at(bf.x,bf.z,()=>click(0,1400+Math.random()*2600,.07*att(bd,8)));}
 mur-=dt;if(mur<=0){mur=7+Math.random()*9;const c=enemies.filter(e=>e.alive&&!e.script&&!e.civ&&!e.duel&&!e.hidden&&e.state==='patrol'&&dist(e,P)<40);if(c.length){const e=c[Math.random()*c.length|0],sq=[];for(let i=0,n=2+(Math.random()*3|0);i<n;i++){const f=120+Math.random()*80;sq.push([f,f*(.8+Math.random()*.4),.1+Math.random()*.12]);}at(e.x,e.z,()=>voice(dist(e,P)*1.5,sq));}}
 if(P.hp<P.max*.35){hbT-=dt;if(hbT<=0){hbT=.85;tone(60,.2,.12,'sine',40);tone(55,.14,.12,'sine',38,.18);}}
 const mv=convoy&&!convoy.halted&&convoy.t<=0;
 if(mv&&!eng){const o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=47;fl.type='lowpass';fl.frequency.value=220;g.gain.value=0;o.connect(fl);fl.connect(g);g.connect(master);o.start();eng={o,g};}
 if(eng){if(mv)eng.g.gain.value=.16*att(Math.hypot(vehicles[1].x-P.x,P.z),70);else{try{eng.o.stop();}catch(e){}eng=null;}}}


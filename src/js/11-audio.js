// ---------- audio ----------
let ac,master,nbuf,amb=null,eng=null,sndOn=true,kcOn=true,barkT=0,crk=1,hbT=0,kc=null;
// Recordings (base64 mp3) can go here: {rifle:[...],carb:[...],pistol:[...],click:[...],head:[...]}. Left empty, the game uses the sounds generated below.
const SMP_SRC={};
// Generated gun sounds from seeded noise: crack, body, thump and tail. Used until the recordings decode, or alone if there are none.
const SHOT={rifle:[.8,.0048,.482,2113,610,.0451,.635,.388,.756,220,.0453,.359,1226,.206,.755,1.172,7],carb:[.4,.0045,.27,2548,382,.0628,1.124,.0582,2.869,102,.1435,.239,346,.383,.498,1.028,11],pistol:[.31,.0045,.482,2101,489,.0386,.846,.0796,2.072,63,.0926,.193,369,.176,.365,1.048,13]},SMP={};
function synthShot(k,sr){const[len,ck,cg,fa,fb,md,mg,wd,wg,tf,td,tg,lf,ld,lg,dr,sd]=SHOT[k],n=Math.floor(sr*len),d=new Float32Array(n),c=f=>1-Math.exp(-6.2832*f/sr),ka=c(fa),kb=c(fb),kl=c(lf);let q=sd*7919+1,hp=0,A=0,B=0,l2=0,l3=0,ph=0;
 for(let i=0;i<n;i++){const t=i/sr,w=(q=q*16807%2147483647)/1073741823.5-1;hp+=(w-hp)*.45;A+=(w-A)*ka;B+=(w-B)*kb;l2+=(w-l2)*kl;l3+=(l2-l3)*kl;ph+=6.2832*(tf*Math.exp(-t/.045)+48)/sr;
  d[i]=Math.tanh(((w-hp)*Math.exp(-t/ck)*cg+(A-B)*Math.exp(-t/md)*mg+B*Math.exp(-t/wd)*wg+Math.sin(ph)*Math.exp(-t/td)*tg+l3*3*Math.exp(-t/ld)*lg*Math.min(1,t/.015))*dr)*Math.min(1,(n-i)/(sr*.02));}
 return d;}
function synthClick(sr){const n=Math.floor(sr*.085),d=new Float32Array(n);let q=4242,hp=0;
 for(let i=0;i<n;i++){const t=i/sr,u=t-.032,w=(q=q*16807%2147483647)/1073741823.5-1;hp+=(w-hp)*.3;const x=w-hp;d[i]=(x*Math.exp(-t/.0035)*.75+Math.sin(6.2832*3100*t)*Math.exp(-t/.009)*.3+(u>0?x*Math.exp(-u/.004)*.4+Math.sin(6.2832*4300*u)*Math.exp(-u/.007)*.2:0))*Math.min(1,(n-i)/(sr*.005));}
 return d;}
function loadSmp(){const sr=ac.sampleRate,mk=d=>{const b=ac.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);return{b,o:0};};try{for(const k in SHOT)SMP[k]=[mk(synthShot(k,sr))];SMP.click=[mk(synthClick(sr))];}catch(e){}
 for(const k in SMP_SRC){const got=[];SMP_SRC[k].forEach(src=>{try{const q=atob(src),u=new Uint8Array(q.length);for(let i=0;i<q.length;i++)u[i]=q.charCodeAt(i);const p=ac.decodeAudioData(u.buffer,b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.02)i++;got.push({b,o:Math.max(0,i/b.sampleRate-.002)});SMP[k]=got;},()=>{});if(p&&p.catch)p.catch(()=>{});}catch(e){}});}}
// outdoor echo: a generated impulse (a decaying wash plus a few slaps off distant ground) that loud sounds are sent through
let RVB=null,RVG=null,SEND=0;const rv=(k,f)=>{SEND=k;try{f();}finally{SEND=0;}},RVW={buildCanyon:.95,buildPass:.9,buildStrip:.85,buildRoofs:.6,buildHarbour:.65,buildTown:.6,buildVillage:.6,buildRefinery:.55,buildRun:.6};
function mkEcho(){try{const sr=ac.sampleRate,n=Math.floor(sr*2.4),b=ac.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let lp=0;for(let i=0;i<n;i++){const t=i/sr,k=1-Math.exp(-6.2832*(5200*Math.exp(-t/.55)+500)/sr);lp+=(Math.random()*2-1-lp)*k;d[i]=lp*Math.exp(-t/.5)*Math.min(1,t/.03)*.9;}
   for(const[t0,a]of[[.19+c*.013,.5],[.33-c*.017,.36],[.52+c*.02,.24],[.83,.12]]){let q=0;const i0=Math.floor(t0*sr);for(let j=0;j<sr*.06;j++){q+=(Math.random()*2-1-q)*.25;d[i0+j]+=q*Math.exp(-j/(sr*.014))*a*2;}}}
  RVB=ac.createConvolver();RVB.buffer=b;RVG=ac.createGain();RVG.gain.value=.5;RVB.connect(RVG);RVG.connect(master);}catch(e){RVB=null;}}
const send=g=>{if(SEND&&RVB){const q=ac.createGain();q.gain.value=SEND;g.connect(q);q.connect(RVB);}};
function smp(k,v,o){const L=SMP[k];if(!ac||!L||!L.length)return false;if(v<=.003)return true;o=o||{};let li=L.length>1?Math.random()*L.length|0:0;if(L.length>1&&li===L.li)li=(li+1)%L.length;L.li=li;const s=L[li],t=ac.currentTime+(o.when||0),src=ac.createBufferSource(),g=ac.createGain();src.buffer=s.b;src.playbackRate.value=(o.rate||1)*(1+(Math.random()-.5)*.05);g.gain.value=v;let n=src;if(o.lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;n.connect(f);n=f;}n.connect(g);g.connect(OUT||master);send(g);src.start(t,s.o);return true;}
function audio(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=sndOn?1:0;master.connect(ac.destination);
  const n=ac.sampleRate*2;nbuf=ac.createBuffer(1,n,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;loadSmp();mkEcho();}
 if(ac.state==='suspended')ac.resume();}catch(e){}}
let OUT=null,gst=4,brd=3,owl=12,wtr=1,fck=0,mur=6;
const pn=(x,z)=>{if(!ac||!ac.createStereoPanner||!P)return null;const p=ac.createStereoPanner(),dx=x-P.x,dz=z-P.z,l=Math.hypot(dx,dz)||1;p.pan.value=Math.max(-1,Math.min(1,(dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/l))*.85;p.connect(master);return p;},
 at=(x,z,f)=>{OUT=pn(x,z);try{f();}finally{OUT=null;}};
function nzs(v,f,len,type='bandpass',q=.8){if(!ac||v<=.002)return;const t=ac.currentTime,s=ac.createBufferSource();s.buffer=nbuf;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);fl.frequency.linearRampToValueAtTime(f*1.5,t+len*.5);fl.frequency.linearRampToValueAtTime(f*.8,t+len);fl.Q.value=q;
 const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+len*.45);g.gain.linearRampToValueAtTime(.0001,t+len);s.connect(fl);fl.connect(g);g.connect(OUT||master);s.start(t,Math.random()*1.5);s.stop(t+len+.05);}
function foot(v,k){if(k===2){nz(v*1.6,1400,.16,'bandpass',0,.7);nz(v,500,.2);}else if(k===3){nz(v*1.3,2600,.07,'bandpass',0,1.2);nz(v*.6,300,.07);}else if(k===1){nz(v*.9,700,.05);tone(150+Math.random()*30,v*.5,.04,'sine',90);}else{nz(v,300+Math.random()*120,.08);nz(v*.4,1800,.03,'bandpass');}}
const surfAt=o=>CFG.wade&&o.y<.5&&Math.abs(o.z)<CFG.wade?2:MS.snow?3:o.y>.3?1:0;

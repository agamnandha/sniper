// ---------- collision + nav ----------
function blocked(x,z,y,r){if(Math.abs(x)>BOUND||Math.abs(z)>BOUND)return true;if(WZ!==null&&z<WZ&&y<.6)return true;
 for(const b of boxes)if(b.top>y+.5&&b.bot<y+1.7&&x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)return true;return false;}
function floorAt(x,z,y){let h=0;for(const b of boxes)if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&b.top<=y+.6&&b.top>h)h=b.top;return h;}
function pen(x,z,y,r){let p=0;for(const b of boxes)if(b.top>y+.5&&b.bot<y+1.7&&x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)p=Math.max(p,Math.min(x-b.x0+r,b.x1+r-x,z-b.z0+r,b.z1+r-z));return p;}
function moveEnt(o,dx,dz,r){const ok=(x,z)=>{if(!blocked(x,z,o.y,r))return true;const p=pen(o.x,o.z,o.y,r);return p>0&&Math.abs(x)<=BOUND&&Math.abs(z)<=BOUND&&!(WZ!==null&&z<WZ&&o.y<.6)&&pen(x,z,o.y,r)<=p;};
 if(ok(o.x+dx,o.z))o.x+=dx;if(ok(o.x,o.z+dz))o.z+=dz;}
function canWalk(a,b){const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz),n=Math.max(1,Math.ceil(d/.4));let y=a.y;
 for(let i=1;i<=n;i++){const x=a.x+dx*i/n,z=a.z+dz*i/n,f=floorAt(x,z,y);if(y-f>1.6)return false;y=f;if(blocked(x,z,y,.4))return false;}
 return Math.abs(y-b.y)<.9;}
function buildNav(){nodes=manual.map(n=>({x:n.x,y:n.y,z:n.z,adj:[]}));
 for(const b of boxes)if(b.nav&&b.bot<.2&&!b.nn)for(const sx of[-1,1])for(const sz of[-1,1]){const x=(sx<0?b.x0:b.x1)+sx*1.2,z=(sz<0?b.z0:b.z1)+sz*1.2;
  if(Math.abs(x)<BOUND-2&&Math.abs(z)<BOUND-2&&!blocked(x,z,0,.45)&&floorAt(x,z,0)===0)nodes.push({x,y:0,z,adj:[]});}
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j],d=Math.hypot(a.x-b.x,a.z-b.z);if(d<60&&canWalk(a,b)){a.adj.push([j,d]);b.adj.push([i,d]);}}}
function findPath(a,b){if(Math.hypot(a.x-b.x,a.z-b.z)<60&&canWalk(a,b))return[b];
 const near=(p,fw)=>nodes.map((n,i)=>[i,Math.hypot(n.x-p.x,n.z-p.z)+Math.abs(n.y-p.y)*3]).sort((u,v)=>u[1]-v[1]).slice(0,8).filter(([i,d])=>d<70&&(fw?canWalk(p,nodes[i]):canWalk(nodes[i],p)));
 const S=near(a,true),G=near(b,false);if(!S.length||!G.length)return null;
 const N=nodes.length,dist=new Array(N).fill(1e9),prev=new Array(N).fill(-1),done=new Array(N).fill(false);S.forEach(([i,d])=>dist[i]=d);
 for(;;){let u=-1,bd=1e9;for(let i=0;i<N;i++)if(!done[i]&&dist[i]<bd){bd=dist[i];u=i;}if(u<0)break;done[u]=true;for(const[v,w]of nodes[u].adj)if(dist[u]+w<dist[v]){dist[v]=dist[u]+w;prev[v]=u;}}
 let bi=-1,bc=1e9;for(const[i,d]of G)if(dist[i]+d<bc){bc=dist[i]+d;bi=i;}if(bi<0)return null;
 const out=[b];for(let u=bi;u>=0;u=prev[u])out.unshift(nodes[u]);return out;}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function turnTo(e,tx,tz,k){const t=Math.atan2(-(tx-e.x),-(tz-e.z));e.yaw+=wrap(t-e.yaw)*Math.min(1,k);}
function walk(e,tx,tz,sp,dt){if(e.limp)sp*=.5;const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);if(d<.5)return true;turnTo(e,tx,tz,dt*6);
 const ox=e.x,oz=e.z;moveEnt(e,dx/d*sp*dt,dz/d*sp*dt,.35);const f=floorAt(e.x,e.z,e.y);if(e.y-f>1.6){e.x=ox;e.z=oz;}else e.y=f;return false;}
function unstick(e){let b=null,bd=1e9;for(const q of nodes){const dd=Math.hypot(q.x-e.x,q.z-e.z)+Math.abs(q.y-e.y)*2;if(dd<bd&&!blocked(q.x,q.z,q.y,.3)){bd=dd;b=q;}}if(b){e.x=b.x;e.y=b.y;e.z=b.z;e.px=e.x;e.pz=e.z;e.route=null;e.stk=0;}}
function navTo(e,t,sp,dt){e.rp-=dt;const gd=Math.hypot(t.x-e.rg.x,t.z-e.rg.z);
 if(!e.route||(gd>2.5&&(e.rp<=0||!e.route.length))){e.route=findPath(e,t)||[t];e.rg={x:t.x,z:t.z};e.rp=1+Math.random();e.stk=0;}
 const w=e.route[0];if(!w)return true;const ox=e.x,oz=e.z;
 if(walk(e,w.x,w.z,sp,dt)){e.route.shift();return!e.route.length;}
 if(Math.hypot(e.x-ox,e.z-oz)<sp*dt*.25){e.stk+=dt;if(e.stk>.8){e.route=null;e.stk=0;moveEnt(e,(Math.random()-.5)*1.5,(Math.random()-.5)*1.5,.35);}}else e.stk=0;
 return false;}
const rc=new THREE.Raycaster();
function los(a,b){const d=b.clone().sub(a),L=d.length();d.divideScalar(L);rc.set(a,d);rc.near=.1;rc.far=L-.4;return rc.intersectObjects(solids,false).length===0;}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const chest=()=>new V3(P.x,P.y+(P.crouch?.8:1.25),P.z),Ppos=()=>({x:P.x,y:P.y,z:P.z});
const clampB=v=>Math.max(-BOUND+6,Math.min(BOUND-6,v));
function say(t,s=2.8){$('msg').textContent=tk(t);msgT=s;}


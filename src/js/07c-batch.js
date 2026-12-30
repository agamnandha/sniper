// ---------- static batching ----------
// A map is well over a thousand separate boxes, rocks and trims, and each one is its own draw, twice over with shadows. Most
// never move. A few frames after a map loads, everything that has stayed still and shares a material is copied into one
// mesh for that material, and the originals are moved to a layer the cameras do not draw. They stay where they are, with
// their own materials, for bullets, sight lines and the game's own logic. Each frame every original is checked: if one has
// moved, gone, been hidden or been given another material, it is drawn on its own again and its part of the batch is
// emptied. The picture is the same; only the number of draws falls.
const BAT=(()=>{
 const LB=1;let list=[],t=0,W=null;const v=new V3(),nm=new THREE.Matrix3();
 rc.layers.enable(LB);
 // paint that follows the object's own shape (not the world) would shift if the shape were moved into a batch, so it stays out
 const local=m=>{const sd=m.userData.sd;return!!(sd&&sd.SURF_PAINT&&!sd.SURF_WORLD);};
 const ok=q=>q.isMesh&&!q.isInstancedMesh&&!q.isSkinnedMesh&&q.material&&!Array.isArray(q.material)&&q.material.visible!==false&&!q.material.transparent&&q.material.depthWrite!==false&&q.renderOrder===0&&q.frustumCulled&&q.layers.mask===1&&!q.userData.nob
  &&q.geometry&&q.geometry.attributes.position&&q.geometry.attributes.normal&&!q.geometry.attributes.color&&!q.geometry.morphAttributes.position&&!local(q.material)&&q.matrixWorld.determinant()>0;
 // every still candidate under the world, skipping whatever is marked as moving or is hidden
 function each(fn){const walk=q=>{if(!q.visible||q.userData.dyn||q.userData.bat||q.isSprite||q.isLight||q.isLine||q.isPoints)return;if(ok(q))fn(q);for(const c of q.children)walk(c);};for(const c of W.children)walk(c);}
 const same=(a,b)=>{for(let i=0;i<16;i++)if(a[i]!==b[i])return false;return true;};
 function build(b){const src=b.src,fe=b.fe;let n=0;for(const s of src){const g=s.q.geometry;s.c=g.index?g.index.count:g.attributes.position.count;n+=s.c;}
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),fa=fe?new Float32Array(n*4):null;let o=0;
  for(const s of src){const g=s.q.geometry,ix=g.index,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,F=g.attributes.fe,mw=s.q.matrixWorld,c=s.c;s.o=o;nm.getNormalMatrix(mw);
   for(let k=0;k<c;k++,o++){const i=ix?ix.getX(k):k;v.fromBufferAttribute(P,i).applyMatrix4(mw);pos[o*3]=v.x;pos[o*3+1]=v.y;pos[o*3+2]=v.z;v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor[o*3]=v.x;nor[o*3+1]=v.y;nor[o*3+2]=v.z;
    if(U){uv[o*2]=U.getX(i);uv[o*2+1]=U.getY(i);}if(fa){fa[o*4]=F.getX(i);fa[o*4+1]=F.getY(i);fa[o*4+2]=F.getZ(i);fa[o*4+3]=F.getW(i);}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(fa)g.setAttribute('fe',new THREE.BufferAttribute(fa,4));g.computeBoundingSphere();
  b.m=new THREE.Mesh(g,b.mat);b.m.castShadow=b.cs;b.m.receiveShadow=b.rs;b.m.userData.bat=1;b.m.userData.vd=1;b.m.matrixAutoUpdate=false;b.m.raycast=()=>{};W.add(b.m);}
 const show=s=>{s.q.layers.mask=1;s.q.userData.bm=0;};
 function make(){const by=new Map();each(q=>{if(!q.userData.b0||!same(q.userData.b0,q.matrixWorld.elements))return;const k=q.material.uuid+(q.castShadow?1:0)+(q.receiveShadow?1:0);let a=by.get(k);if(!a)by.set(k,a=[]);a.push(q);});
  for(const all of by.values()){
   // a big group is split into the four quarters of the map, so what is behind the camera can still be skipped
   const parts=all.length<32?[all]:[[],[],[],[]];if(parts.length>1)for(const q of all){const e=q.matrixWorld.elements;parts[(e[12]>0?1:0)+(e[14]>0?2:0)].push(q);}
   for(const st of parts){if(st.length<2)continue;const mat=st[0].material,need=!!(mat.userData.sd&&mat.userData.sd.FE);if(need&&st.some(q=>!q.geometry.attributes.fe))continue;
    const b={mat,cs:st[0].castShadow,rs:st[0].receiveShadow,fe:need,m:null,live:st.length,src:st.map(q=>({q,par:q.parent,e:q.matrixWorld.elements.slice(),o:0,c:0}))};
    build(b);for(const s of b.src){s.q.layers.set(LB);s.q.userData.bm=1;}list.push(b);}}
  W.traverse(q=>{if(q.userData.b0)q.userData.b0=null;});}
 function check(){for(const b of list){if(!b.m)continue;let ch=false;for(const s of b.src){if(!s.q)continue;const q=s.q;let gone=q.material!==b.mat||q.parent!==s.par||q.layers.mask!==1<<LB||!same(s.e,q.matrixWorld.elements);
    if(!gone)for(let p=q;p!==W;p=p.parent)if(!p||!p.visible){gone=true;break;}
    if(gone){if(q.layers.mask===1<<LB)show(s);q.userData.nob=1;b.m.geometry.attributes.position.array.fill(0,s.o*3,(s.o+s.c)*3);s.q=null;b.live--;ch=true;}}
   if(ch){if(b.live<1){W.remove(b.m);b.m.geometry.dispose();b.m=null;}else b.m.geometry.attributes.position.needsUpdate=true;}}}
 return{
  // called when a map has been built: look once, look again a few frames later, and batch what did not move in between
  reset(w){for(const b of list){for(const s of b.src)if(s.q)show(s);if(b.m)b.m.geometry.dispose();}list=[];W=w;t=9;},
  hold:false,
  frame(){if(!W||W!==world||this.hold)return;if(t>0){t--;if(t===6)each(q=>{q.userData.b0=q.matrixWorld.elements.slice();});else if(t===0)make();return;}check();},
  get n(){return list.filter(b=>b.m).length;},get meshes(){return list.reduce((a,b)=>a+(b.m?b.live:0),0);},list:()=>list};})();

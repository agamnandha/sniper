// ---------- fx ----------
function tracer(a,b,c){const m=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.8}));scene.add(m);fx.push({m,t:0,life:.09,k:'line'});}
function puff(p,c,s,life=.6,v,op=.7,ad){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:c,transparent:true,opacity:op,depthWrite:false,blending:ad?THREE.AdditiveBlending:THREE.NormalBlending}));m.position.copy(p);m.scale.setScalar(s*2.4);scene.add(m);const f={m,t:0,life,k:'puff',s:s*2.4,v,op};fx.push(f);return f;}
function muzzle(p,dir,big,quiet){if(!quiet){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,color:0xffd9a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.copy(p);m.scale.setScalar(big?1:.65);scene.add(m);fx.push({m,t:0,life:.06,k:'flash'});flash.position.copy(p);flash.distance=18;flash.intensity=big?3:1.6;}
 for(let i=0;i<(quiet?1:3);i++)puff(p.clone().addScaledVector(dir,.15+.2*i),MS.night?0x6c7078:0xb9b4a8,.14+.07*i,1.1+Math.random()*.6,dir.clone().multiplyScalar(1.6-.45*i).add(new V3((Math.random()-.5)*.5,.5+Math.random()*.4,(Math.random()-.5)*.5)),.45);}
function drop(o){if(o.parent)o.parent.remove(o);if(o.geometry&&!o.isSprite)o.geometry.dispose();if(o.material&&o.material.dispose)o.material.dispose();}


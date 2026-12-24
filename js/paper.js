/* Ask Well: coloured card under the objects. Letters are cut from the same card, 4 mm thick, so the sun gives them real shadows. By Serikov Meiirzhan */
import*as T from '../vendor/three.js';
export const SPACE=11.6;
const D2=Math.PI/180;
/* a flat frame on the desk, turned by a degrees; x goes right and y goes up on the screen */
export const frame=(x,y,a)=>{const c=Math.cos(a*D2),s=Math.sin(a*D2);return{x,y,a,at:(u,v,z=0)=>[x+u*c-v*s,y+u*s+v*c,z]}};
export const view=(f,u,v,w,pitch,fov=30,o={})=>{const d=w/2/Math.tan(fov*D2/2),c=Math.cos(pitch*D2)*d,s=Math.sin(pitch*D2)*d;return{p:f.at(u,v-c,s),t:f.at(u,v,0),fov,...o}};
export function table(S,G,X,an){
 const n=X.grain_n.clone();n.repeat.set(2.6,2.6);n.needsUpdate=true;
 const mats={},mat=(c,ao)=>mats[c+(ao||'')]||(mats[c+(ao||'')]=(()=>{const m=new T.MeshStandardMaterial({roughness:.86,metalness:0,normalMap:n,envMapIntensity:.62});m.normalScale.set(.13,-.13);m.color.set(c);m.envMap=X.env;if(ao){X.desk_ao.channel=1;m.aoMap=X.desk_ao}return m})());
 const shape=cmd=>{const p=new T.ShapePath;for(const[k,...a]of cmd)k=='M'?p.moveTo(...a):k=='L'?p.lineTo(...a):k=='Q'?p.quadraticCurveTo(...a):p.bezierCurveTo(...a);return p.toShapes(false)};
 const cache={},glyph=ch=>cache[ch]||(cache[ch]=new T.ExtrudeGeometry(shape(G[ch].p),{depth:1,bevelEnabled:false,curveSegments:9}));
 const width=(t,tr)=>[...t].reduce((a,c)=>a+G[c].w+tr,-tr);
 const root=(f)=>{const g=new T.Group,i=new T.Group;g.position.set(f.x,0,-f.y);g.rotation.y=f.a*D2;i.rotation.x=-Math.PI/2;g.add(i);S.add(g);return i};
 const shadow=m=>{m.castShadow=m.receiveShadow=true;return m};
 /* sky occlusion of the recorder, baked once and shared by everything that lies under it */
 const bakeUV=m=>{m.updateWorldMatrix(true,false);const p=m.geometry.attributes.position,v=new T.Vector3,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);u[i*2]=(v.x+3)/6;u[i*2+1]=1-(-v.z+3)/6}m.geometry=m.geometry.clone();m.geometry.setAttribute('uv1',new T.Float32BufferAttribute(u,2));return m};
 const rr=(w,h,r)=>{const s=new T.Shape,x=-w/2,y=-h/2;r=Math.min(r,w/2,h/2);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
 return{root,G,width,
  /* one card: w,h,r; r half of the side gives a circle or a pill */
  card(g,{x=0,y=0,w,h,r=0,z=0,t=.03,c,a=0,ao}){const m=shadow(new T.Mesh(new T.ExtrudeGeometry(rr(w,h,r),{depth:t,bevelEnabled:false,curveSegments:48}),mat(c,ao)));m.position.set(x,y,z);m.rotation.z=a*D2;g.add(m);if(ao)bakeUV(m);return m},
  base(x,c,c2){const m=new T.Mesh(new T.PlaneGeometry(SPACE,18),mat(c,c2));m.rotation.x=-Math.PI/2;m.position.set(x,0,0);m.receiveShadow=true;S.add(m);if(c2)bakeUV(m);return m},
  /* a line of letters; w fits it to a width, s sets the size */
  word(g,{t,x=0,y=0,w,s,sy=1,z=0,h=.032,c,tr=-.012,al=0,ao,max}){const o=new T.Group;let k=s||w/width(t,tr);if(max)k=Math.min(k,max);const W=width(t,tr)*k;let u=x-W*al;o.position.z=z;for(const ch of t){if(ch!=' '){const m=shadow(new T.Mesh(glyph(ch),mat(c,ao)));m.position.set(u,y,0);m.scale.set(k,k*sy,h);{const e=Math.sin((u*37+y*91+ch.charCodeAt(0))*12.9898)*43758.5453,f=e-Math.floor(e)-.5;m.rotation.z=f*.022;m.position.y+=f*.012*k}o.add(m);m.userData={z:0,h}}u+=(G[ch].w+tr)*k}g.add(o);o.userData={k,W};if(ao)o.children.forEach(bakeUV);return o}}}

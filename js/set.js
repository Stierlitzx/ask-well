/* Ask Well: the desk scene. Units are 100 mm, coordinates as in Blender (z up). By Serikov Meiirzhan */
import*as T from '../vendor/three.js';
import{table,SPACE}from'./paper.js';
const B=(x,y,z)=>new T.Vector3(x,z,-y),A=16/9;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>x*x*(3-2*x),lerp=(a,b,k)=>a+(b-a)*k;
/* window: the sun comes through panes, their edges are soft because the window is far */
const PU=[[-6.5,-1.75],[-1.15,9]],PV=[[-12,.8],[1.45,6]];
const box=(a,n)=>a.map(p=>`(smoothstep(${(p[0]-.36).toFixed(3)},${(p[0]+.36).toFixed(3)},${n})-smoothstep(${(p[1]-.36).toFixed(3)},${(p[1]+.36).toFixed(3)},${n}))`).join('+');
function sunChunk(L){const v=(a)=>`vec3(${a[0].toFixed(5)},${a[2].toFixed(5)},${(-a[1]).toFixed(5)})`,k='getDirectionalLightInfo( directionalLight, directLight );';
 const s=T.ShaderChunk.lights_fragment_begin;if(!s.includes('gU'))T.ShaderChunk.lights_fragment_begin=s.replace(k,k+`{vec3 gW=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;gW.x-=${SPACE.toFixed(1)}*floor(gW.x/${SPACE.toFixed(1)}+.5);float gU=dot(gW,${v(L.ax)}),gV=dot(gW,${v(L.ay)});directLight.color*=(${box(PU,'gU')})*(${box(PV,'gV')});}`)}
export async function createSet(canvas,base,onp=()=>{}){
 const R=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});R.toneMapping=T.NoToneMapping;R.outputColorSpace=T.LinearSRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
 const S=new T.Scene,C=new T.PerspectiveCamera(22,A,.2,60),an=Math.min(8,R.capabilities.getMaxAnisotropy());
 /* loading */
 const names={oak_d:1,grain_n:0,grain_r:0,scuff_r:0,sheet:1,screen:1,desk_ao:0,body_d:1,body_n:0,body_arm:0,tape_d:1,tape_n:0,tape_arm:0};let got=0;const all=Object.keys(names).length+6,tick=x=>(onp(++got/all),x);
 const tl=new T.TextureLoader,tex=n=>tl.loadAsync(base+n+'.webp').then(t=>{t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=an;t.colorSpace=names[n]?T.SRGBColorSpace:T.NoColorSpace;return tick([n,t])});
 const hl=new T.HDRLoader,hdr=n=>hl.loadAsync(base+n+'.hdr').then(t=>{t.mapping=T.EquirectangularReflectionMapping;return tick(t)});
 const[X,env,room,glb,lut,L,G]=await Promise.all([Promise.all(Object.keys(names).map(tex)).then(Object.fromEntries),hdr('env'),hdr('room'),new T.GLTFLoader().loadAsync(base+'set.glb').then(tick),tl.loadAsync(base+(window.__lut||'lut')+'.png').then(tick),fetch(base+'light.json').then(r=>r.json()).then(tick),fetch(base+'glyphs.json').then(r=>r.json()).then(tick)]);
 sunChunk(L);for(const n of['desk_ao'])X[n].wrapS=X[n].wrapT=T.ClampToEdgeWrapping;
 const pm=new T.PMREMGenerator(R),E=pm.fromEquirectangular(env).texture,E0=pm.fromEquirectangular(room).texture;env.dispose();room.dispose();pm.dispose();
 /* materials: the scanned map drives roughness between two values */
 const col=(r,g,b)=>({r,g,b}),M={};
 function mat(n,{c=[.5,.5,.5],m=0,r=1,rough,normal,k=1,map,e=E,ei=1,...o}={}){
  const x=new T.MeshStandardMaterial({metalness:m,roughness:r,envMap:e,envMapIntensity:ei,...o});x.color.setRGB(...c,T.LinearSRGBColorSpace);x.name=n;
  if(map){x.map=X[map]||map;if(!o.tint)x.color.setRGB(1,1,1);else x.color.setRGB(...o.tint,T.LinearSRGBColorSpace)}
  if(normal){x.normalMap=X[normal];x.normalScale.set(k,-k)}
  if(rough){x.roughnessMap=X[rough[0]];const[,lo,hi,a,b]=rough;x.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(${lo.toFixed(3)},${hi.toFixed(3)},clamp((texture2D(roughnessMap,vRoughnessMapUv).g-${a.toFixed(3)})/${(b-a).toFixed(3)},0.,1.));`)};x.customProgramCacheKey=()=>'r'+rough.join()}
  return M[n]=x}
 const sc=(a,b)=>['scuff_r',a,b,.18,.36];
 mat('Satin',{c:[.016,.016,.017],rough:sc(.16,.40)});
 /* photoreal shell and tape: Poly Haven "Cassette Player", CC0, with our own print */
 const scan=(n,k,o={})=>{const x=new T.MeshStandardMaterial({map:X[k+'_d'],normalMap:X[k+'_n'],roughnessMap:X[k+'_arm'],metalnessMap:X[k+'_arm'],aoMap:X[k+'_arm'],roughness:1,metalness:1,envMap:E,...o});x.normalScale.set(1.15,-1.15);x.name=n;return M[n]=x};
 scan('Body','body');scan('TapeB','tape');
 mat('Paper',{map:'sheet',rough:['grain_r',.8,.95,.4,.8],normal:'grain_n',k:.35});
 mat('Lacquer',{c:[.45,.010,.075],rough:sc(.12,.26)});mat('RawWood',{map:'oak_d',r:.7});M.RawWood.color.setRGB(1.7,1.45,1.15,T.LinearSRGBColorSpace);mat('Lead',{c:[.03,.03,.033],m:.3,r:.38});mat('Frame',{c:[.10,.10,.105],m:1,rough:sc(.22,.4)});
 mat('Screen',{c:[.004,.004,.004],rough:sc(.03,.34)});M.Screen.emissive.setRGB(1,1,1);M.Screen.emissiveMap=X.screen;M.Screen.emissiveIntensity=1.0;
 /* lid: smoky plastic that only adds its reflections, and the white print on it */
 {const x=scan('Flap','body',{map:null,transparent:true,depthWrite:false,aoMap:null,metalness:0,metalnessMap:null,roughness:.55});x.color.setRGB(0,0,0);x.opacity=.2;x.blending=T.CustomBlending;x.blendSrc=T.OneFactor;x.blendDst=T.OneMinusSrcAlphaFactor;
  const im=X.body_d.image,c=document.createElement('canvas');c.width=c.height=1024;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,1024,1024);const d=q.getImageData(0,0,1024,1024);for(let i=0;i<d.data.length;i+=4){const v=Math.max(0,Math.min(255,(d.data[i]-70)*2.2));d.data[i]=d.data[i+1]=d.data[i+2]=v}q.putImageData(d,0,0);const a=new T.CanvasTexture(c);a.flipY=false;a.anisotropy=an;const y=new T.MeshStandardMaterial({color:0xd8d4cc,alphaMap:a,transparent:true,depthWrite:false,roughness:.5,envMap:E,polygonOffset:true,polygonOffsetFactor:-1});M.FlapPrint=y}
 /* model */
 const N={},no=['Flap'];S.add(glb.scene);
 const dress=(root,reg)=>[...(a=>{root.traverse(o=>a.push(o));return a})([])].forEach(o=>{if(reg)N[o.name]=o;if(!o.isMesh)return;const n=o.material.name;let m=M[n];
  o.material=m;o.castShadow=o.receiveShadow=!no.includes(n);if(n=='Flap'){o.renderOrder=2;const p=new T.Mesh(o.geometry,M.FlapPrint);p.renderOrder=3;p.name='FlapPrint';p.receiveShadow=true;o.parent.add(p);p.position.copy(o.position);p.quaternion.copy(o.quaternion);p.scale.copy(o.scale)}});
 dress(glb.scene,true);
 X.env=E0;const P=table(S,G,X,an);
 /* sun */
 const sun=new T.DirectionalLight(0xffffff,7.5);sun.color.setRGB(1,.92,.82,T.LinearSRGBColorSpace);sun.castShadow=true;const sd=B(...L.sun),sc2=sun.shadow.camera;sun.shadow.mapSize.set(4096,4096);sc2.near=1;sc2.far=20;sun.shadow.bias=-.00012;sun.shadow.normalBias=.0022;sun.shadow.radius=2.2;S.add(sun,sun.target);
 let fx=1e9,fy=0,fr=0;function focus(x,y,r){if(Math.abs(x-fx)<.02&&Math.abs(y-fy)<.02&&Math.abs(r-fr)<.05)return false;fx=x;fy=y;fr=r;sun.target.position.copy(B(x,y,0));sun.position.copy(sun.target.position).addScaledVector(sd,10);sc2.left=sc2.bottom=-r;sc2.right=sc2.top=r;sc2.updateProjectionMatrix();sun.target.updateMatrixWorld();return true}
 /* six more cassettes; each label is its own drawing */
 const lt=c=>{const t=new T.CanvasTexture(c);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=an;return t},tapes=L.six.map(([x,y,r],i)=>{const g=N.Cassette.clone(true);g.position.copy(B(x,y,.045));g.rotation.set(0,r,0);g.name='Tape'+(i+1);S.add(g);return g});
 const paint=(g,canvas)=>{let m=null;g.traverse(o=>{if(!o.isMesh)return;if(o.material.map?.image===canvas){o.material.map.needsUpdate=true;return}if(!m){m=M.TapeB.clone();m.map=lt(canvas)}o.material=m})};
 /* contact shade for the cassette that leaves the machine */
 const bc=document.createElement('canvas');bc.width=256;bc.height=192;{const x=bc.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,192);x.filter='blur(9px)';x.fillStyle='#000';x.fillRect(38,34,180,124)}
 const blob=new T.Mesh(new T.PlaneGeometry(1.36,.95),new T.MeshBasicMaterial({map:new T.CanvasTexture(bc),blending:T.MultiplyBlending,premultipliedAlpha:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));blob.rotation.order='YXZ';S.add(blob);
 /* output: the same film curve as in the Cycles stills */
 const li=lut.image,lc=document.createElement('canvas');lc.width=li.width;lc.height=li.height;const lx=lc.getContext('2d',{willReadFrequently:true});lx.drawImage(li,0,0);const ld=lx.getImageData(0,0,1089,33).data,l3=new Uint8Array(33**3*4);
 for(let b=0;b<33;b++)for(let g=0;g<33;g++)for(let r=0;r<33;r++){const s=((32-g)*1089+b*33+r)*4,d=(b*1089+g*33+r)*4;for(let k=0;k<3;k++)l3[d+k]=ld[s+k];l3[d+3]=255}
 const L3=new T.Data3DTexture(l3,33,33,33);L3.format=T.RGBAFormat;L3.minFilter=L3.magFilter=T.LinearFilter;L3.needsUpdate=true;
 const rt=(s)=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:s,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:!!s}),live=rt(4),first=rt(0);let ac=[rt(0),rt(0)];
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene,qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad.frustumCulled=false;qs.add(quad);
 const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const add=new T.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){vec4 p=texture2D(a,v),q=min(texture2D(b,v),vec4(40.));gl_FragColor=k>=1.?q:mix(p,q,k);}',uniforms:{a:{value:null},b:{value:null},k:{value:1}},depthTest:false,depthWrite:false});
 const out=new T.ShaderMaterial({vertexShader:vs,fragmentShader:`precision highp sampler3D;varying vec2 v;uniform sampler2D a,b;uniform float k,t;uniform vec2 px;uniform sampler3D l;
 float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void main(){vec3 c=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,k);vec2 d=v-.5;c*=1.-.28*dot(d,d);c=clamp((log2(max(c,1e-6))+10.)/16.5,0.,1.);c=texture(l,c*(32./33.)+.5/33.).rgb;
 float g=h(gl_FragCoord.xy+t)+h(gl_FragCoord.yx*1.37+t+7.)-1.;c+=g*.014;gl_FragColor=vec4(c,1.);}`,uniforms:{a:{value:null},b:{value:null},k:{value:0},t:{value:0},px:{value:new T.Vector2},l:{value:L3}},depthTest:false,depthWrite:false});
 const pass=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.render(qs,qc)};
 /* state */
 let self;const deck=[.016,-.2088,.4353],q={cam:null,n:0,age:0,soft:false,moved:true},rc=new T.Raycaster,keys=[1,2,3,4,5].map(i=>N['Key'+i]);let W=4,H=4;
 function size(w,h,d){W=w;H=h;R.setPixelRatio(d);R.setSize(w,h,false);const a=Math.round(w*d),b=Math.round(h*d);live.setSize(a,b);first.setSize(a,b);ac.forEach(t=>t.setSize(a,b));q.n=0;q.moved=true}
 const last={};const chg=(k,v,e=1e-4)=>{if(last[k]!==undefined&&Math.abs(last[k]-v)<e)return false;last[k]=v;return true};
 function pose(s){let g=false;q.soft=false;const up=(k,v,f,e)=>{if(chg(k,v,e)){f(v);g=true}},in_=(k,v,f,e)=>{if(chg(k,v,e)){f(v);q.soft=true}};
  s.keys.forEach((v,i)=>up('k'+i,v,x=>keys[i].rotation.x=x*.10));up('door',s.door,v=>N.Door.rotation.x=-v*1.30);
  up('cass',s.cass,k=>{const c=N.Cassette,desk=self.dock||[-2.2,-1.92,.061,.1],da=desk[3],a=ease(clamp((k-.2)/.34)),b=ease(clamp((k-.38)/.46)),d=ease(clamp((k-.74)/.26)),z=lerp(lerp(deck[2],1.55,a),desk[2],d);c.position.copy(B(lerp(deck[0],desk[0],b),lerp(deck[1],desk[1],b)-.12*Math.sin(Math.PI*b),z));c.rotation.set(.5*Math.sin(Math.PI*clamp((k-.25)/.7)),b*da,0);const f=clamp(1-(z-desk[2])/.5)*(k>.5?1:0);blob.visible=f>.01;blob.position.set(c.position.x,.0215,c.position.z);blob.rotation.set(-Math.PI/2,b*da,0);blob.material.color.setScalar(1);blob.material.opacity=f});
  in_('reel',s.reel,v=>{N.CassetteReel1.rotation.y=v;N.CassetteReel2.rotation.y=v*1.35+.4;N.Spindle1.rotation.y=v;N.Spindle2.rotation.y=v*1.35+.4},.0005);
  return g}
 function aim(c){const v=['p','t'].flatMap(k=>c[k]).concat(c.fov);if(q.cam&&v.every((x,i)=>Math.abs(x-q.cam[i])<4e-4))return false;q.cam=v;q.ap=c.ap??.016;C.position.copy(B(...c.p));C.lookAt(B(...c.t));const a=W/H,th=Math.tan(c.fov*Math.PI/360)/A;C.fov=2*Math.atan(a>A?th:th*A/a)*180/Math.PI*1;C.aspect=a;q.fd=c.fd?B(...c.fd).sub(C.position).dot(C.getWorldDirection(new T.Vector3)):C.position.distanceTo(B(...c.t));return true}
 const halton=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r},P0=new T.Vector3;
 const MAX=48;
 function render(s,t=0){const g=pose(s),c=aim(s.cam),dist=Math.hypot(s.cam.p[0]-s.cam.t[0],s.cam.p[1]-s.cam.t[1],s.cam.p[2]-s.cam.t[2]),f=focus(...(s.sun||[s.cam.t[0],s.cam.t[1]+.3,Math.max(2.7,dist*.34)]));
  if(g||f||q.moved)R.shadowMap.needsUpdate=true;if(g||c||f||q.moved){q.n=q.age=0;q.moved=false}else if(q.soft)q.n=Math.min(q.n,10);else if(q.n>=MAX&&q.age>=MAX)return false;
  C.clearViewOffset();C.updateProjectionMatrix();P0.copy(C.position);const n=q.n,h=q.hi=(q.hi||0)+1&1023;
  if(n>0){const jx=(halton(h,2)-.5)*2/live.width,jy=(halton(h,3)-.5)*2/live.height,a=halton(h,5)*6.2832,r=Math.sqrt(halton(h,7))*q.ap,dx=Math.cos(a)*r,dy=Math.sin(a)*r,e=C.projectionMatrix.elements;e[8]+=-e[0]*dx/q.fd+jx;e[9]+=-e[5]*dy/q.fd+jy;C.projectionMatrixInverse.copy(C.projectionMatrix).invert();C.updateMatrixWorld();const m=C.matrixWorld.elements;C.position.x+=m[0]*dx+m[4]*dy;C.position.y+=m[1]*dx+m[5]*dy;C.position.z+=m[2]*dx+m[6]*dy}
  R.setRenderTarget(live);R.render(S,C);C.position.copy(P0);C.updateMatrixWorld();
  if(n==0){add.uniforms.a.value=add.uniforms.b.value=live.texture;add.uniforms.k.value=1;pass(add,first);out.uniforms.a.value=out.uniforms.b.value=live.texture;out.uniforms.k.value=0}
  else{add.uniforms.a.value=ac[0].texture;add.uniforms.b.value=live.texture;add.uniforms.k.value=1/n;pass(add,ac[1]);ac.reverse();out.uniforms.a.value=first.texture;out.uniforms.b.value=ac[0].texture;out.uniforms.k.value=ease(clamp((q.age-4)/24))}
  out.uniforms.t.value=0;pass(out,null);q.n++;q.age++;return true}
 const pick=(x,y)=>{rc.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),C);const h=rc.intersectObjects(S.children,true).find(h=>!no.includes(h.object.material.name));let o=h?.object;while(o&&!/^Key\d$/.test(o.name))o=o.parent;return o?+o.name[3]:0};
 return self={P,tapes,tape:X.tape_d.image,dock:null,size,render,pick,paint:(i,c)=>paint(i?tapes[i-1]:N.Cassette,c),dirty(){q.moved=true;last.cass=undefined},stir(){q.moved=true},R,S,C,N,M,q,project(p){const v=B(...p).project(C);return[(v.x+1)*W/2,(1-v.y)*H/2]}}}

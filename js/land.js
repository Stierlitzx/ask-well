import{drawTape}from'./tape.js';
/* Ask Well: scroll moves the camera over the desk. By Serikov Meiirzhan */
const q1=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const EX=['How is speaking after a video different for you?','Do you watch English videos and use new words?','Why don’t you speak in class?'],EN=['A good one','A double one','A rude one'];
const lab=Object.assign(document.createElement('canvas'),{width:2048,height:2048});let base=null;
/* question checker */
const F=q1('#q');let scene=null,P=null;/* a fault in one word, big enough to read across the room */
const FAULT={'Another language':'Language','Sounds like blame':'Blame','Too long':'Too long',Unstructured:'Loose'};
function show(){const t=F.value.trim(),r=check(F.value),u=q1('#res'),good=r&&!r.length;u.className='say'+(good?' ok':'');
 u.innerHTML=!r?'<b>Type a question</b><p>At least a few words</p>':good?'<b>No faults found</b><p>Now ask it to a person. A trial interview finds what rules cannot</p>':`<b>${r.map(x=>x.n).join(', ')}</b><p>${esc(r[0].w)}</p>${r[0].f?`<p>${esc(r[0].f)}</p>`:''}`;
 const w=!r?'Type':good?'Good':FAULT[r[0].n]||r[0].n,o={text:t||' ',stamp:r?w:'',ok:good};if(base){if(scene){drawTape(lab,base,o);scene.paint(0,lab);scene.dirty()}else drawTape(q1('#flab'),base,{...o,view:[0,430,1262,632]})}P?.W.fault.set(w);q1('#fw').textContent=w;
 qa('#ex button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==F.value))}
q1('#ex').innerHTML=EX.map((e,i)=>`<button type="button" data-t="${esc(e)}">${EN[i]}</button>`).join('');q1('#ex').onclick=e=>{const b=e.target.closest('button');if(b){F.value=b.dataset.t;show()}};
F.oninput=show;q1('#mk').onclick=()=>{const t=F.value.trim();location.href='app.html'+(t?'#/new/q/'+encodeURIComponent(t):'')};
const fonts=Promise.all(['92px Mark','700 60px Flex','100px Pen'].map(f=>document.fonts.load(f,'Ask 12'))).catch(()=>{});fonts.then(show);show();
/* seven steps */
const ST=JSON.parse(q1('#stj').textContent);let step=-1;function setStep(i){if(i==step)return;step=i;const s=ST[i];q1('#sn').textContent=`${i+1} of 7`;q1('#sp').textContent=s[1];q1('#sa').href='steps.html#s'+(i+1)}setStep(0);
const lerp=(a,b,k)=>a+(b-a)*k,ez=x=>x*x*(3-2*x),cl=x=>Math.min(1,Math.max(0,x));
/* chapters: what is pressed, where the cassette is */
const SC={hero:q=>({cass:0,rec:0,step:-1}),check:q=>({cass:1,rec:0,step:-1}),steps:q=>({cass:0,rec:0,step:Math.min(6,Math.floor(q*7))}),talk:q=>({cass:0,rec:0,step:-1}),study:q=>({cass:0,rec:0,step:-1})},at=(id,q)=>{const s=SC[id](q);s.cam=P.cams[id](q);return s};
const mixC=(a,b,k)=>{const m=(x,y)=>x.map((v,i)=>lerp(v,y[i],k)),d=Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1]),p=m(a.p,b.p);const w=Math.sin(Math.PI*k)*Math.min(3.4,Math.max(0,d-1)*.3);p[2]+=w;return{p,t:m(a.t,b.t),fov:lerp(a.fov,b.fov,k),fd:m(a.fd||a.t,b.fd||b.t),ap:Math.min(a.ap,b.ap)}};
let S=[],vw=0,vh=0;
function measure(){vw=innerWidth;const d=document.createElement('div');d.style.cssText='position:fixed;height:100svh';document.body.append(d);vh=d.offsetHeight;d.remove();S=qa('.ch').map(e=>({id:e.id.slice(2),top:e.offsetTop,h:e.offsetHeight,c:e.querySelector('.c')}))}
function state(y){let i=0;while(i<S.length-1&&y>=S[i+1].top)i++;const s=S[i],n=S[i+1],q=cl((y-s.top)/Math.max(1,s.h-vh)),k=n?cl((y-(n.top-vh))/vh):0,A=at(s.id,q);if(!k)return{...A,id:s.id};const B=at(n.id,0),e=ez(k);return{cam:mixC(A.cam,B.cam,e),cass:lerp(A.cass,B.cass,k),rec:k>.6?B.rec:A.rec,step:k>.7?B.step:k<.3?A.step:-1,id:k>.5?n.id:s.id}}
/* letters fall on the paper one after another */
function letters(dt,snap){for(const w of Object.values(P.W)){if(!w.g||w.at>9)continue;w.at=snap?99:w.at+dt;let busy=false;w.g.children.forEach((m,i)=>{const t=cl((w.at-i*.03)/.36),e=1-(1-t)**3;if(t<1)busy=true;m.position.z=(1-e)*.55;m.visible=t>0});if(!busy)w.at=99;scene.stir()}}
/* text leaves before the next object comes under it */
function veil(y){S.forEach((s,i)=>{const a=i?cl((y-(s.top-vh*.24))/(vh*.2)):1,b=i<S.length-1?1-cl((y-(s.top+s.h-vh)-vh*.02)/(vh*.16)):1,o=Math.round(Math.min(a,b)*100)/100;if(s.o!==o){s.o=o;s.c.style.opacity=o;s.c.style.visibility=o<.02?'hidden':''}})}
const go=i=>{const s=S.find(s=>s.id=='steps');scrollTo({top:s.top+(s.h-vh)*(i+.45)/7,behavior:calm?'auto':'smooth'})};
/* phones get photographs of the same set, computers get the live scene */
const flat=()=>{document.documentElement.classList.add('flat');const im=new Image;im.src='3d/tape_d.webp';im.decode().then(()=>{scene=null;base=im;fonts.then(show)});qa('.still img[data-src]').forEach(i=>{i.srcset=i.dataset.src;i.removeAttribute('data-src')})};
const small=matchMedia('(max-width:860px)').matches||navigator.connection?.saveData;
if(small)flat();else(async()=>{
 const stage=q1('#stage'),cv=q1('#c'),hand=q1('#hand');let cur=null,keys=Array(5).fill(0),tap=0,tk=2,was=-1,t0=0,reel=0,count=0,needle=.06,lamp=0,run=true;measure();
 try{const m=await import('./set.js');const s=await m.createSet(cv,'3d/',p=>q1('#load').textContent=`${Math.round(p*100)}%`);const pl=await import('./plan.js');P=pl.plan(s);scene=s;base=s.tape}catch(e){console.warn(e);flat();return}
 await fonts;show();
 [0,0,0,1,0,0].forEach((v,i)=>{const c=Object.assign(document.createElement('canvas'),{width:1024,height:1024});drawTape(c,base,{text:v?'Trial: reported':'Trial: not reported',gray:!v,size:120});scene.paint(i+1,c)});
 let scale=Math.min(devicePixelRatio,1.75),slow=0,fast=0;const size=()=>{measure();scene.size(cv.clientWidth,cv.clientHeight,scale)};size();addEventListener('resize',size);document.fonts.ready.then(measure);addEventListener('load',measure);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();run=false;S.forEach(s=>s.c.style.cssText='');flat()});
 let px=0,py=0,mx=0,my=0;if(!calm)addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});
 const make=(ts,dt,snap)=>{const s=state(scrollY),K=(r)=>snap||calm?1:1-Math.exp(-dt*r);if(!cur)cur=structuredClone({cam:{...s.cam,fd:s.cam.fd||s.cam.t},cass:s.cass});const c=cur.cam,d=s.cam,k=K(7),ap=(a,b)=>a.map((v,i)=>v+(b[i]-v)*k);
  c.p=ap(c.p,d.p);c.t=ap(c.t,d.t);c.fd=ap(c.fd,d.fd||d.t);c.fov+=(d.fov-c.fov)*k;c.ap=d.ap;cur.cass+=(s.cass-cur.cass)*k;if(Math.abs(s.cass-cur.cass)<.002)cur.cass=s.cass;
  if(s.step!=was){if(was>=0&&s.step>=0){tk=s.step>was?2:1;tap=.3}was=s.step}tap=Math.max(0,tap-dt);keys=keys.map((v,i)=>{const g=(tap>0&&i==tk)||(s.step>=5&&(i==0||i==3))?1:0,n=v+(g-v)*K(16);return Math.abs(g-n)<.004?g:n});if(s.step>=0){setStep(s.step);P.W.step.set(ST[s.step][2])}const ck=S[1];P.show(scrollY<ck.top+(ck.h-vh)/2?'hero':'steps');letters(dt,snap||calm);
  if(s.rec&&!calm){reel+=dt*1.6;count+=dt*1.1}lamp=s.rec?1:0;
  const level=.04;
  needle+=(level-needle)*K(level>needle?14:6);if(!s.rec&&Math.abs(needle-.04)<.003)needle=.04;
  mx+=(px-mx)*K(4);my+=(py-my)*K(4);if(Math.abs(px-mx)<.002)mx=px;if(Math.abs(py-my)<.002)my=py;
  const L=Math.hypot(...c.p.map((v,i)=>v-c.t[i]));return{id:s.id,cam:{...c,p:[c.p[0]+mx*L*.035,c.p[1],c.p[2]-my*L*.02]},door:ez(cl(cur.cass/.24)),cass:cur.cass,keys,needle,count,reel,lamp}};
 const over=()=>S.length&&scrollY>S.at(-1).top+S.at(-1).h;
 window.desk={scene,make,state,measure,step(n=1,snap=true){veil(scrollY);const s=make(3,1/60,snap);for(let i=0;i<n;i++)scene.render(s,i);return s},stop(){run=false}};
 const loop=ts=>{if(!run)return;requestAnimationFrame(loop);ts/=1000;const dt=Math.min(.05,ts-t0||.016);t0=ts;if(document.hidden)return;veil(scrollY);if(over())return;const s=make(ts,dt),busy=scene.render(s,ts*60|0);if(busy&&dt>.024)slow++;else if(busy&&slow)slow-=.5;if(slow>24&&scale>.8){scale=Math.max(.8,scale*.8);slow=0;size()}if(!stage.classList.contains('on')){stage.classList.add('on');q1('#load').style.opacity=0}};if(!window.__hold)requestAnimationFrame(loop);
 /* keys can be pressed */
 let at=0;addEventListener('pointermove',e=>{const n=performance.now();if(n-at<60)return;at=n;const f=e.target===hand||e.target.closest?.('.pin')&&!e.target.closest('.c');document.body.style.cursor=f&&!over()&&scene.pick(e.clientX,e.clientY)?'pointer':''},{passive:true});
 addEventListener('click',e=>{if(e.target.closest('a,button,textarea,.c,.rest,footer')||over())return;const k=scene.pick(e.clientX,e.clientY);if(!k)return;const c=Math.max(0,step),to=id=>scrollTo({top:S.find(s=>s.id==id).top+vh*.3,behavior:calm?'auto':'smooth'});k==2?go(Math.max(0,c-1)):k==3?go(state(scrollY).step<0?0:Math.min(6,c+1)):k==5?to('check'):to('talk')});
})();
qa('#stpl a').forEach((a,i)=>a.addEventListener('focus',()=>{if(scene)go(i)}));

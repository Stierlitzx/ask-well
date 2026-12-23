/* Ask Well: shared rules, samples, storage and export. By Serikov Meiirzhan */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const rid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3);
const cp=o=>JSON.parse(JSON.stringify(o));
const plural=(n,w)=>`${n} ${w}${n==1?'':'s'}`;

/* question checker: simple English word rules */
const ACAD=/\b(competenc\w*|methodolog\w*|pedagog\w*|cognitive|metacognitive|affective|linguistic\w*|proficiency|implementation|effectiveness|acquisition|receptive|discourse|authentic|didactic|paradigm|perception\w*|intrinsic|extrinsic|communicative|influence[sd]?|impact\w*|correlat\w*)\b/i;
const EVAL=/\b(better|best|worse|worst|boring|useful|useless|effective|terrible|great|excellent|important|interesting|difficult|bad|good|helpful)\b/i;
function check(t){
  t=(t||'').trim();const o=[],l=t.toLowerCase().replace(/’/g,"'"),open=/(tell me|describe|give an example|what made|what happened|explain)/.test(l);
  if(!t)return null;
  if(/[\u0400-\u04FF]/.test(t))return[{n:'Another language',w:'The rules know only English words. Translate the question to check it, but ask it in the language of the participant.',f:'',soft:1}];
  if(/\b(do you agree|don't you think|isn't it|wouldn't you|aren't you|of course|obviously|surely|as we know|everybody knows)\b/.test(l)||(/^(do|does|did|is|are|was|were) /.test(l)&&EVAL.test(l)))o.push({n:'Leading',w:'The question already contains an opinion, so the person only has to agree.',f:'Take out the opinion and ask for a comparison or a story: “How is … different for you from …?”'});
  if(/^why (don't|didn't|do you not|did you not|can't)\b/.test(l))o.push({n:'Sounds like blame',w:'“Why don’t you…” makes people defend themselves.',f:'Ask for a moment: “Tell me about a time when you wanted to … but did not.”'});
  if(/\bhow much (do|did) you (like|enjoy|love|hate)\b|^what do you (like|enjoy|love|hate) about\b/.test(l))o.push({n:'Assumption',w:'It takes for granted that the feeling exists.',f:'“How was … for you?”'});
  if((t.match(/\?/g)||[]).length>2||(!/^(tell|describe)/.test(l)&&/\b\w+\b (and|or) (do|does|did|is|are|how|why|what|when|use|speak|write|read|learn|like|think|feel|help|watch)\b/.test(l)))o.push({n:'Double',w:'There seem to be two questions in one. People answer the easier one.',f:'Ask the first part now and keep the second as a probe.'});
  if(/^(do|does|did|is|are|was|were|have|has|can|could|will|would|should) /.test(l)&&!open)o.push({n:'Closed',w:'It can be finished with “yes” or “no”.',f:'Begin with “Tell me about…”, “Describe…” or “How…”, or add “Tell me about it.”'});
  const a=t.match(ACAD);if(a)o.push({n:'Academic',w:`“${a[0]}” is a researcher’s word. The participant has to guess what you mean.`,f:'Ask about a lesson, a day or a feeling, and leave the term for the analysis.'});
  if(t.split(/\s+/).length>32)o.push({n:'Too long',w:'It is hard to keep in mind while listening.',f:'Cut it to one or two short sentences.'});
  return o}

/* format finder */
const FORMATS={semi:'Semi-structured',str:'Structured',un:'Unstructured',group:'Group'};
const FQ=[['know','What do you already know about the topic?',['Little, it is new','The main themes','All possible answers']],['cmp','Do you have to compare answers point by point?',['No','Partly','Yes']],['ppl','Would people speak more freely alone or together?',['Alone','No difference','In a group']],['many','How many people will you interview?',['1 to 5','6 to 17','More than 17']]];
function findFormat(v){const{know:k,cmp:c,ppl:p,many:m}=v;let f,t;
  if(p==2&&c<2){f='group';t='People feel safer together and react to each other. Invite 6 to 8 people and take a second person for notes.'}
  else if(c==2||(k==2&&m==2)){f='str';t='The same words in the same order, so that answers can be compared. If you know all possible answers, think about a questionnaire too.'}
  else if(k==0&&m==0){f='un';t='One broad topic and a long talk. It suits a new topic, few people and enough time.'}
  else{f='semi';t='Four to six main questions for everybody, with free probes. The topics stay equal and there is room for surprises.'}
  return{f,t,n:m==2?'More than 17 interviews is a lot of transcription. Similar groups often need 9 to 17.':m==1?'With similar people and a narrow topic, new ideas usually stop after 9 to 17 interviews (Hennink and Kaiser, 2022).':'With few people, say openly that you describe cases and do not generalize.'}}

/* guides */
const PARTS=[['Opening','Who you are, recording, the right to stop, consent'],['Warm-up','Easy questions about facts'],['Main part','Four to six main questions with probes'],['Cool-down','Back to light topics'],['Closing','Thanks and what happens next']];
const SAMPLES=[
{key:'student',title:'Talk with a 9th-grade student',format:'semi',about:'One person, 30 minutes. How students learn to speak English with videos from social media.',rq:'What helps or prevents 9th-grade students from speaking English after a video?',who:'9th-grade students',lang:'Kazakh or Russian, as the student prefers',p:[
 [['Hello, my name is ____ and I am a master student. I want to understand how students use videos in English and how they feel about speaking. This is not a test. Your teacher will not see your answers. With your permission I will record our talk; I will write a code and not your name. You may skip any question or stop at any moment. Do you agree to take part?','',3]],
 [['Tell me about the last video in English you watched on your phone.','How did you find it?',2],['What do you do when English appears in your feed?','',2]],
 [['What do you do when you do not understand something in a video?','Can you give an example?',3],['Have you ever used a phrase from a video when you were speaking? Tell me about it.','',3],['Describe a speaking task at an English lesson that went well for you. What made it go well?','',3],['Tell me about a moment when you wanted to say something in English but did not.','What happened then?',3],['(Show a 40-second clip.) What would help you to talk about this video in English? What would make it difficult?','The speed, the topic, the people listening?',3],['How is speaking after a video different for you from speaking after a text in the textbook?','',3]],
 [['If you could change one thing about speaking in your lessons, what would it be?','',2],['What have I not asked that is important for you?','',1]],
 [['Thank you. I will use our talk only in my research. If you want, I will show you a short summary of your answers and you can correct it.','',2]]]},
{key:'teacher',title:'Structured interview with a teacher',format:'str',about:'10 to 12 minutes. The same words and the same order for every teacher.',rq:'How do teachers use social media videos for speaking?',who:'English teachers',lang:'',p:[
 [['Hello, my name is ____. I will ask every teacher the same six questions. It takes about ten minutes. May I write down your answers?','',1]],
 [['How many years have you taught English?','',1]],
 [['In the last month, in how many lessons did you use a video from social media: 0, 1–2, 3–5, more than 5?','',1],['What type of task did students do after the last video?','',2],['How much time did speaking take in that task: less than 5 minutes, 5–10, more than 10?','',1],['What is the main difficulty in using such videos? Name one.','',2]],
 [['What would make it easier for you? Name one.','',2]],
 [['Thank you for your time. I can send you the results.','',1]]]},
{key:'group',title:'Group interview with students',format:'group',about:'6 to 8 students, 45 minutes, a moderator and a person who takes notes.',rq:'When do students feel comfortable speaking English in front of others?',who:'6 to 8 students',lang:'',p:[
 [['One person speaks at a time. Different opinions are welcome. What is said here stays here. Does everybody agree to take part?','',4]],
 [['Name one type of video you like, in any language.','',5]],
 [['We watch one short clip. What would you say about it to a friend?','',8],['When is it easy to speak English in front of others? When is it hard?','Who sees it differently?',10],['Put these five speaking tasks in order from the most to the least comfortable. Explain your order.','',12]],
 [['What is the most important thing we have said today?','',4]],
 [['Thank you. Come to me later if you want to add something alone.','',2]]]},
{key:'empty',title:'New guide',format:'semi',about:'Five parts with one line in each',rq:'',who:'',lang:'',p:[[['Hello, my name is ____. I study ____. This is not a test. You may skip any question or stop at any moment. Do you agree to take part?','',3]],[['','',4]],[['','',6],['','',6],['','',6]],[['What have I not asked that is important for you?','',3]],[['Thank you.','',2]]]}];
const line=(t='',p='',m=3)=>({id:rid(),t,p,m});
const fromSample=k=>{const s=SAMPLES.find(x=>x.key==k)||SAMPLES[3];return{id:rid(),title:s.title,format:s.format,rq:s.rq,who:s.who,lang:s.lang,created:Date.now(),updated:Date.now(),meth:{},parts:s.p.map(a=>a.map(x=>line(...x)))}};
const mins=a=>a.reduce((s,x)=>s+(+x.m||0),0),total=g=>g.parts.reduce((s,a)=>s+mins(a),0);
const mainQ=g=>g.parts[2].filter(x=>x.t.trim());
const flags=(i,t)=>i>0&&i<4?(check(t)||[]):[];
const okGuide=g=>g&&Array.isArray(g.parts)&&g.parts.length==5&&g.parts.every(Array.isArray);
const cleanGuide=g=>({id:rid(),title:String(g.title||'Shared guide').slice(0,120),format:FORMATS[g.format]?g.format:'semi',rq:String(g.rq||''),who:String(g.who||''),lang:String(g.lang||''),created:Date.now(),updated:Date.now(),meth:{},parts:g.parts.map(a=>a.slice(0,60).map(x=>line(String(x.t||''),String(x.p||''),Math.max(0,Math.min(120,+x.m||0)))))});

/* storage: this browser only */
const DB={g:[],s:[],
  load(){try{this.g=(JSON.parse(localStorage.getItem('aw.guides'))||[]).filter(okGuide);this.s=JSON.parse(localStorage.getItem('aw.sessions'))||[];
    const old=JSON.parse(localStorage.getItem('askwell-guide-1'));if(old&&old.p&&old.p.length==5&&!localStorage.getItem('aw.moved')){const g=fromSample('empty');Object.assign(g,{title:'My earlier guide',rq:old.rq||'',who:old.who||'',parts:old.p.map(a=>a.map(x=>line(x[0],'',+x[1]||0)))});this.g.push(g);localStorage.setItem('aw.moved','1');this.save()}}catch(e){}return this},
  save(){try{localStorage.setItem('aw.guides',JSON.stringify(this.g));localStorage.setItem('aw.sessions',JSON.stringify(this.s));return true}catch(e){return false}},
  guide(id){return this.g.find(x=>x.id==id)},session(id){return this.s.find(x=>x.id==id)},of(id){return this.s.filter(x=>x.gid==id&&x.state=='done').sort((a,b)=>a.start-b.start)}};

/* sound is kept in IndexedDB in small pieces, so a closed tab does not lose the talk */
const Sound={db:null,open(){return this.db||(this.db=new Promise((y,n)=>{const r=indexedDB.open('askwell',1);r.onupgradeneeded=()=>r.result.createObjectStore('sound');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)}))},
  async run(mode,f){const d=await this.open();return new Promise((y,n)=>{const t=d.transaction('sound',mode),q=f(t.objectStore('sound'));t.oncomplete=()=>y(q&&q.result);t.onerror=()=>n(t.error)})},
  range:id=>IDBKeyRange.bound(id+'/',id+'/~'),
  put(id,n,b){return this.run('readwrite',s=>s.put(b,id+'/'+String(n).padStart(6,'0')))},
  async get(id){const a=await this.run('readonly',s=>s.getAll(this.range(id)));return a&&a.length?new Blob(a,{type:a[0].type||'audio/webm'}):null},
  del(id){return this.run('readwrite',s=>s.delete(IDBKeyRange.bound(id,id+'~'))).catch(()=>{})}};

/* share by link: the guide travels inside the address, nothing is uploaded */
const b64=b=>btoa(Array.from(b,c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt());
const pipe=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
async function pack(g){const o={title:g.title,format:g.format,rq:g.rq,who:g.who,lang:g.lang,parts:g.parts.map(a=>a.map(({t,p,m})=>({t,p,m})))},b=new TextEncoder().encode(JSON.stringify(o));
  return window.CompressionStream?'z'+b64(await pipe(b,new CompressionStream('deflate-raw'))):'j'+b64(b)}
async function unpack(s){let b=un64(s.slice(1));if(s[0]=='z')b=await pipe(b,new DecompressionStream('deflate-raw'));const g=JSON.parse(new TextDecoder().decode(b));if(!okGuide(g))throw 0;return cleanGuide(g)}

/* export */
const clock=s=>{s=Math.max(0,Math.round(s));return`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
const day=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const sheet=(title,body)=>`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:12pt/1.5 "Times New Roman",serif;color:#000;max-width:17cm;margin:2cm auto;padding:0 16px}h1{font-size:18pt;margin:0 0 6pt}h2{font-size:13pt;margin:18pt 0 4pt}p{margin:0 0 6pt}.n{color:#777}.pr{margin-left:18pt;font-size:11pt}@media print{body{margin:0 auto}h2{break-after:avoid}}</style></head><body>${body}<p style="font-size:9pt;margin-top:20pt">Made with Ask Well by Serikov Meiirzhan</p></body></html>`;
function guideHTML(g){let n=0;return`<h1>${esc(g.title)}</h1><p><b>Research question:</b> ${esc(g.rq)}<br><b>Participants:</b> ${esc(g.who)}<br><b>Format:</b> ${FORMATS[g.format]} interview${g.lang?`<br><b>Language:</b> ${esc(g.lang)}`:''}</p><p>Code: ________ &nbsp; Date: ________ &nbsp; Place: ________ &nbsp; Start / end: ________</p>`+g.parts.map((a,i)=>`<h2>${PARTS[i][0]} (${mins(a)} min)</h2>`+a.filter(x=>x.t.trim()).map(x=>`<p>${i>0&&i<4?`<b>${++n}.</b> `:''}${esc(x.t)}</p>${x.p?`<p class="pr">Probe: ${esc(x.p)}</p>`:''}${i==2?'<p class="n">Notes: ______________________________________________</p>':''}`).join('')).join('')}
function sessionHTML(s){return`<h1>Interview ${esc(s.code)}</h1><p><b>Guide:</b> ${esc(s.title)}<br><b>Date:</b> ${day(s.start)}<br><b>Length:</b> ${clock(s.elapsed)}${s.trial?'<br><b>Trial interview</b>':''}</p>`+s.parts.map((a,i)=>{const q=a.filter(x=>x.t.trim());return q.length?`<h2>${PARTS[i][0]}</h2>`+q.map(x=>`<p><b>${esc(x.t)}</b></p><p>${esc(s.notes[x.id]||'No note').replace(/\n/g,'<br>')}</p>`).join(''):''}).join('')+(s.after?`<h2>Same-day note</h2><p>${esc(s.after).replace(/\n/g,'<br>')}</p>`:'')}
const plain=h=>{const d=document.createElement('div');d.innerHTML=h.replace(/<br>|<\/p>|<\/h\d>/g,'\n');return d.textContent.replace(/\u00a0/g,' ').trim()};
function saveFile(name,data,type){const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));a.download=name.replace(/[\\/:*?"<>|]+/g,' ').trim();a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
function printSheet(t,b){const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';f.srcdoc=sheet(t,b);f.onload=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),60000)};document.body.append(f)}
const saveWord=(t,b)=>saveFile(t+'.doc','\ufeff'+sheet(t,b),'application/msword');
async function copyRich(h){try{await navigator.clipboard.write([new ClipboardItem({'text/plain':new Blob([plain(h)],{type:'text/plain'}),'text/html':new Blob([h],{type:'text/html'})})]);return true}catch(e){try{await navigator.clipboard.writeText(plain(h));return true}catch(f){return false}}}
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

/* Ask Well: what lies on the desk in each chapter, and where the camera stands. By Serikov Meiirzhan */
import{frame,view,SPACE}from'./paper.js';
export const C={rasp:'#a8003a',hot:'#ff4a1c',blush:'#ff9db5',cream:'#fff0dc',plum:'#22040f'};
const X={check:-SPACE,study:2*SPACE,talk:SPACE};
export function plan(s){
 const{P,N}=s,F={hero:frame(0,0,13),check:frame(X.check,0,-7),steps:frame(0,0,-12),talk:frame(X.talk,0,8),study:frame(X.study,0,-5)},g=Object.fromEntries(Object.entries(F).map(([k,f])=>[k,P.root(f)]));
 const place=(o,f,u,v,z,a)=>{const[x,y]=f.at(u,v);o.position.set(x,z,-y);o.rotation.set(0,(f.a+a)*Math.PI/180,0)};
 const b0=P.base(0,C.rasp,'ao'),bs=P.base(0,C.blush,'ao');P.base(X.check,C.hot);P.base(X.talk,C.plum);P.base(X.study,C.rasp);P.base(X.check-SPACE,C.hot);P.base(X.study+SPACE,C.rasp);
 /* hero */
 P.card(g.hero,{x:-.05,y:0,w:2.7,h:2.7,r:9,c:C.hot,ao:'ao'});
 [['Ask',.54,1.86],['better',-.08,2.44],['questions',-.5,2.5]].forEach(([t,y,w])=>P.word(g.hero,{t,x:-3.3,y,w,sy:1.12,c:C.cream,ao:'ao',z:.03}));
 /* check: the fault is the headline, the cassette lies on it */
 P.card(g.check,{x:.6,y:-.12,w:1.42,h:1.42,r:9,c:C.blush,t:.02});
 /* steps */
 P.card(g.steps,{x:.05,y:0,w:2.15,h:3.1,r:.55,c:C.cream,ao:'ao'});
 /* talk */
 P.card(g.talk,{x:.98,y:-.12,w:2.35,h:2.35,r:9,c:C.rasp});
 P.word(g.talk,{t:'One question',x:-1.92,y:.7,w:3.84,sy:1.12,c:C.cream,z:.03});
 P.word(g.talk,{t:'at a time',x:-1.86,y:-1.0,w:2.5,sy:1.12,c:C.cream,z:.03});
 place(N.Phone,F.talk,.98,-.12,.075,-12);N.Sheet.visible=false;place(N.Pencil,F.talk,-.2,.2,.03,60);N.Pencil.visible=false;
 /* study */
 P.word(g.study,{t:'1 of 6',x:-2.9,y:.3,w:2.5,sy:1.2,c:C.cream});
 s.tapes.forEach((t,i)=>place(t,F.study,.28+i%3*1.09,.5-(i/3|0)*.95,.045,[4,-3,2,-4,5,-3][i]));
 s.dock=[...F.check.at(.6,-.12,.045+.035),(F.check.a+6)*Math.PI/180];
 const W={},word=(k,f,o)=>{W[k]={t:'',g:null,set(t){if(t==this.t)return false;this.t=t;if(this.g){this.g.removeFromParent()}this.g=t?P.word(g[f],{...o,t}):null;this.at=0;s.dirty();return true}}};
 word('fault','check',{x:-1.45,y:.38,w:2.9,sy:1.12,max:.56,c:C.plum});
 word('step','steps',{x:-3.3,y:.5,w:2.5,sy:1.15,max:.66,c:C.rasp,ao:'ao',z:.03});
 const show=id=>{const st=id=='steps';if(show.v===st)return;show.v=st;g.hero.visible=!st;g.steps.visible=st;b0.visible=!st;bs.visible=st;s.dirty()};show('hero');
 return{W,show,F,cams:{hero:q=>view(F.hero,-1.16,.06+.04*q,4.72,62,30,{ap:.009}),check:q=>view(F.check,0,-.04,3.24,62,30,{ap:.006}),steps:q=>view(F.steps,-1.16,0,4.72,61,30,{ap:.009}),talk:q=>view(F.talk,0,0,4.4,62,30,{ap:.008}),study:q=>view(F.study,0,.06,6.4,64,30,{ap:.01})}}}

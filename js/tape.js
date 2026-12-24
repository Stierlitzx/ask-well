/* Ask Well: the cassette label. The question is written in pen on the scanned paper, the fault is stamped over it. By Serikov Meiirzhan */
const wrap=(x,t,w)=>{const o=[];let l='';for(const p of t.split(/\s+/)){const n=l?l+' '+p:p;if(x.measureText(n).width>w&&l){o.push(l);l=p}else l=n}return l?[...o,l]:o};
/* c: canvas; base: 2048 px scan of the tape; view: part of the scan to draw */
export function drawTape(c,base,{text='',stamp='',ok=false,view=[0,0,2048,2048],size=0,gray=false,ink='#1b2350'}){
 const x=c.getContext('2d',{willReadFrequently:false}),[a,b,w,h]=view;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.filter=gray?'saturate(0) brightness(.82)':'none';x.drawImage(base,a*base.width/2048,b*base.height/2048,w*base.width/2048,h*base.height/2048,0,0,c.width,c.height);x.filter='none';
 x.setTransform(c.width/w,0,0,c.height/h,-a*c.width/w,-b*c.height/h);
 const pen=()=>{const L0=150,R=stamp?830:1110;let s=size||104,L;for(;;){x.font=`${s}px Pen,Golos,cursive`;L=wrap(x,text,R-L0);if(L.length*s*.8<=150||s<40)break;s-=4}
 const st=s*.8,y0=601-(L.length-1)*st/2;x.globalCompositeOperation='multiply';x.fillStyle=ink;x.textBaseline='middle';x.textAlign='left';x.globalAlpha=.92;L.forEach((l,i)=>{x.save();x.translate(L0+(i%2)*5,y0+i*st);x.rotate(-.006);x.fillText(l,0,0);x.restore()});
 if(stamp){x.save();x.translate(985,602);x.rotate(-.09);x.globalAlpha=.88;const k=ok?'#14543a':'#a8002c';let f=74;do{f-=3;x.font=`700 ${f}px Flex,Golos,sans-serif`}while(x.measureText(stamp).width>226);const W=x.measureText(stamp).width+34,H=f*1.1+26;x.strokeStyle=x.fillStyle=k;x.lineWidth=7;x.beginPath();x.roundRect(-W/2,-H/2,W,H,12);x.stroke();x.textAlign='center';x.fillText(stamp,0,f*.05);
  x.globalCompositeOperation='source-over';let r=7;for(let i=0;i<120;i++){r=(r*16807)%2147483647;const u=(r%1000)/1000-.5;r=(r*16807)%2147483647;const v=(r%1000)/1000-.5,z=1+(r%5)*.8;x.globalAlpha=.7;x.fillStyle='#c9c4a8';x.fillRect(u*W,v*H,z,z)}x.restore()}};
 /* both sides of the tape carry the label; the second one is upside down in the scan */
 x.save();pen();x.restore();x.save();x.translate(629.5,1868);x.rotate(Math.PI);x.translate(-629.5,-601);pen();x.restore();
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}

/* ---------- ANIMATED PROJECT VISUALS ---------- */
const ANIM=new Set();
function cssv(n){return getComputedStyle(document.body).getPropertyValue(n).trim()}
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return seed/2147483647}}
const DRAW={
 graph(c,w,h,t,C,s){const r=rng(7);if(!s.n){s.n=[...Array(26)].map(()=>[r()*w,r()*h]);s.e=[];s.n.forEach((a,i)=>s.n.forEach((b,j)=>{if(i<j&&Math.hypot(a[0]-b[0],a[1]-b[1])<w*.22)s.e.push([i,j])}))}
  c.strokeStyle=C.line;c.lineWidth=1;s.e.forEach(([i,j])=>{c.beginPath();c.moveTo(...s.n[i]);c.lineTo(...s.n[j]);c.stroke()});
  s.e.forEach(([i,j],k)=>{const p=((t/1600)+k*.37)%1;if(k%3)return;const a=s.n[i],b=s.n[j];c.fillStyle=C.a2;c.beginPath();c.arc(a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p,2.6,0,7);c.fill()});
  s.n.forEach((p,i)=>{c.fillStyle=i%5?C.a1:C.a2;c.beginPath();c.arc(p[0],p[1],i%5?3.2:5.5,0,7);c.fill()})},
 dag(c,w,h,t,C){const N=[[.12,.5,"T"],[.38,.2,"X"],[.38,.8,"U"],[.66,.5,"τᵢ"],[.9,.5,"Y"]].map(([x,y,l])=>[x*w,y*h,l]);
  const E=[[0,3],[1,0],[1,3],[2,3],[3,4],[2,4]];c.lineWidth=1.6;
  E.forEach(([a,b],k)=>{const A=N[a],B=N[b];c.strokeStyle=k===4?C.a2:C.a1;c.globalAlpha=k===3?.35:.8;c.setLineDash(k===3?[4,4]:[]);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.setLineDash([]);
   const p=(t/1400+k*.2)%1;c.globalAlpha=1;c.fillStyle=C.a2;c.beginPath();c.arc(A[0]+(B[0]-A[0])*p,A[1]+(B[1]-A[1])*p,2.4,0,7);c.fill()});
  N.forEach(([x,y,l],i)=>{c.fillStyle=C.bg;c.strokeStyle=i===3?C.a2:C.a1;c.lineWidth=2;c.beginPath();c.arc(x,y,15,0,7);c.fill();c.stroke();c.fillStyle=C.ink;c.font='600 12px IBM Plex Mono';c.textAlign='center';c.textBaseline='middle';c.fillText(l,x,y)})},
 neurons(c,w,h,t,C){const cols=14,rows=6,gx=w/(cols+1),gy=h/(rows+1),abl=Math.floor(t/1800)%2;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const mem=(i>=5&&i<=7);const v=.5+.5*Math.sin(t/400+i*1.3+j*2.1);const x=(i+1)*gx,y=(j+1)*gy;
   c.globalAlpha=mem&&abl?.15:.25+.75*v;c.fillStyle=mem?C.a2:C.a1;c.beginPath();c.arc(x,y,Math.min(gx,gy)*.28,0,7);c.fill()}
  c.globalAlpha=1;c.font='600 10px IBM Plex Mono';c.fillStyle=C.ink;c.textAlign='left';c.fillText(abl?'MEMORISING NEURONS: ABLATED · attack ≈ chance':'MEMORISING NEURONS: ACTIVE',8,h-6)},
 flow(c,w,h,t,C,s){const r=rng(3);if(!s.p)s.p=[...Array(140)].map(()=>[r(),r(),r()<.5?.3:.7,r()]);const ph=(Math.sin(t/1500)+1)/2;
  s.p.forEach(([nx,ny,cyy,o])=>{const x=w*(.08+.84*ph*(.7+.3*o)+(1-ph)*nx*.0);const tx=w*(.1+.8*o),ty=h*(cyy+(o-.5)*.18);const sx=w*nx,sy=h*ny;
   const px=sx+(tx-sx)*ph,py=sy+(ty-sy)*ph;c.fillStyle=cyy<.5?C.a1:C.a2;c.globalAlpha=.7;c.beginPath();c.arc(px,py,2.2,0,7);c.fill()});c.globalAlpha=1;
  c.font='600 10px IBM Plex Mono';c.fillStyle=C.ink;c.fillText(ph<.5?'noise →':'→ data (with ε-DP)',8,h-6)},
 fan(c,w,h,t,C){const x0=w*.42,y0=h*.6;c.strokeStyle=C.a1;c.lineWidth=2.4;c.beginPath();
  for(let i=0;i<=40;i++){const x=i/40*x0,y=h*.8-(i/40)*h*.2+Math.sin(i*.9)*6;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  const sp=.18+.06*Math.sin(t/900);[[.45,.25],[.25,.45]].forEach(([k,a])=>{c.fillStyle=C.a2;c.globalAlpha=a;c.beginPath();c.moveTo(x0,y0);c.lineTo(w,y0-h*.12-h*sp*k*2.2);c.lineTo(w,y0-h*.12+h*sp*k*2.2);c.closePath();c.fill()});
  c.globalAlpha=1;for(let k=0;k<7;k++){c.strokeStyle=C.a1;c.globalAlpha=.25;c.beginPath();c.moveTo(x0,y0);c.lineTo(w,y0-h*.12+(k-3)*h*sp*.5+Math.sin(t/700+k)*4);c.stroke()}c.globalAlpha=1},
 tokens(c,w,h,t,C){const words=[["tokenization",["token","ization"]],["சென்னை",["ச","ெ","ன்","னை"]],["ଭୁବନେଶ୍ୱର",["ଭ","ୁ","ବ","ନେ","ଶ","୍ୱ","ର"]]];
  const k=Math.floor(t/2000)%words.length,[wd,parts]=words[k],ph=Math.min(1,(t%2000)/700);c.font='500 22px IBM Plex Mono, sans-serif';c.textBaseline='middle';
  let x=w*.1;const y=h*.48;parts.forEach((p,i)=>{const pw=Math.max(c.measureText(p).width+16,28),gap=ph*10;c.fillStyle=i%2?C.a2:C.a1;c.globalAlpha=.22;c.fillRect(x,y-20,pw,40);c.globalAlpha=1;c.strokeStyle=i%2?C.a2:C.a1;c.strokeRect(x,y-20,pw,40);c.fillStyle=C.ink;c.fillText(p,x+8,y);x+=pw+gap});
  c.font='600 10px IBM Plex Mono';c.fillStyle=C.ink;c.fillText(`${wd} → ${parts.length} token${parts.length>1?'s':''}`,8,h-8)},
 wave(c,w,h,t,C){const n=110,bw=w/n;for(let i=0;i<n;i++){const s=(i+t/40)/9;const env=Math.max(0,Math.sin(s*.7)+Math.sin(s*.23+1))/2;const a=env*(.5+.5*Math.abs(Math.sin(i*1.7+t/90)));const on=env>.35;
  c.fillStyle=on?C.a2:C.line;c.fillRect(i*bw,h/2-a*h*.42,bw*.6,a*h*.84+1)}c.font='600 10px IBM Plex Mono';c.fillStyle=C.ink;c.fillText('■ speech detected',8,h-6)},
 fractal(c,w,h,t,C){const N=260,sh=t/3000;c.strokeStyle=C.line;c.lineWidth=1.4;c.beginPath();for(let i=0;i<=N;i++){const x=i/N;const y=.5+.25*Math.sin(x*6+sh);i?c.lineTo(x*w,h*y):c.moveTo(0,h*y)}c.stroke();
  c.strokeStyle=C.a2;c.lineWidth=1.6;c.beginPath();for(let i=0;i<=N;i++){const x=i/N;let y=0;for(let k=0;k<7;k++)y+=Math.pow(.6,k)*Math.cos(Math.pow(2.4,k)*Math.PI*(x+sh*.05));i?c.lineTo(x*w,h*(.5+y*.14)):c.moveTo(0,h*(.5+y*.14))}c.stroke();
  c.font='600 10px IBM Plex Mono';c.fillStyle=C.ink;c.fillText('— smooth RBF   — fractal kernel',8,h-6)},
 chain(c,w,h,t,C){const n=5,bw=w/(n+1.6),ph=(t%2400)/2400;for(let i=0;i<n;i++){const x=w*.06+i*(bw*1.12)-ph*bw*1.12+bw*.3,y=h*.28;
  c.strokeStyle=C.a1;c.lineWidth=2;c.fillStyle=C.bg;c.fillRect(x,y,bw*.82,h*.44);c.strokeRect(x,y,bw*.82,h*.44);
  c.fillStyle=C.a2;c.fillRect(x+6,y+8,bw*.82-12,6);c.fillStyle=C.a1;c.font='500 10px IBM Plex Mono';c.fillText('#'+(Math.floor(t/2400)+i).toString(16).padStart(4,'0'),x+6,y+30);c.fillText('patch ✓',x+6,y+46);
  if(i)c.beginPath(),c.moveTo(x-bw*.3,y+h*.22),c.lineTo(x,y+h*.22),c.stroke()}}
};
function mountAnim(el,kind){const cv=document.createElement('canvas');el.appendChild(cv);ANIM.add({cv,kind,s:{}})}
(function loop(t){requestAnimationFrame(loop);if(!ANIM.size)return;const C={a1:cssv('--a1'),a2:cssv('--a2'),ink:cssv('--ink'),bg:cssv('--bg'),line:cssv('--line')};
 ANIM.forEach(a=>{if(!a.cv.isConnected){ANIM.delete(a);return}const r=a.cv.getBoundingClientRect();if(!r.width)return;const d=devicePixelRatio||1;
  if(a.cv.width!==Math.round(r.width*d)){a.cv.width=r.width*d;a.cv.height=r.height*d;a.s={}}const c=a.cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,r.width,r.height);
  try{DRAW[a.kind](c,r.width,r.height,t,C,a.s)}catch(e){}})})();
function visual(el,p){if(p.visual){const v=/\.(mp4|webm)$/i.test(p.visual)?`<video src="${p.visual}" autoplay muted loop playsinline></video>`:`<img src="${p.visual}" alt="">`;el.innerHTML=v}else mountAnim(el,p.anim)}

/* ---- extra visuals ---- */
Object.assign(DRAW,{
 candles(c,w,h,t,C){const n=26,bw=w/n,sh=Math.floor(t/350);let p=.5;const r=rng(11);for(let i=0;i<sh%60;i++)r();
  for(let i=0;i<n;i++){const o=p,cl=Math.min(.85,Math.max(.15,p+(r()-.48)*.12));const hi=Math.min(o,cl)-r()*.05,lo=Math.max(o,cl)+r()*.05;p=cl;const up=cl<o;
   c.strokeStyle=up?C.a1:C.a2;c.fillStyle=up?C.a1:C.a2;const x=i*bw+bw/2;c.beginPath();c.moveTo(x,h*hi);c.lineTo(x,h*lo);c.stroke();c.fillRect(i*bw+bw*.2,h*Math.min(o,cl),bw*.6,Math.max(2,h*Math.abs(o-cl)))}
  c.font='600 10px IBM Plex Mono';c.fillStyle=C.ink;c.fillText('BTC/USDT · combiner ON',8,h-6)},
 india(c,w,h,t,C){const S=[["Odisha",.84],["Chhattisgarh",.94],["Rajasthan",.92],["Bihar",.8],["Kerala",.35],["Tamil Nadu",.3]];const bh=(h-24)/S.length,ph=Math.min(1,(t%5000)/1600);
  S.forEach(([n,v],i)=>{const y=8+i*bh;c.fillStyle=C.line;c.fillRect(w*.32,y+3,w*.62,bh-7);c.fillStyle=v>.6?C.a2:C.a1;c.fillRect(w*.32,y+3,w*.62*v*ph,bh-7);c.fillStyle=C.ink;c.font='500 10px IBM Plex Mono';c.textAlign='right';c.fillText(n,w*.3,y+bh/2+3);c.textAlign='left'});
  c.font='600 10px IBM Plex Mono';c.fillText('rural households cooking with biomass',8,h-4)},
 antenna(c,w,h,t,C){const x=w*.2,y=h*.7;c.strokeStyle=C.a1;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h*.4);c.stroke();c.beginPath();c.arc(x,y,6,0,7);c.fillStyle=C.a1;c.fill();
  for(let k=0;k<5;k++){const r=((t/12+k*40)%200);c.strokeStyle=C.a2;c.globalAlpha=1-r/200;c.beginPath();c.arc(x,y-h*.4,r,-.6,.6);c.stroke()}c.globalAlpha=1;
  const sx=w*.8,sy=h*.3+Math.sin(t/700)*5;c.fillStyle=C.a1;c.fillRect(sx-8,sy-8,16,16);c.fillStyle=C.a2;c.fillRect(sx-30,sy-4,18,8);c.fillRect(sx+12,sy-4,18,8);
  c.font='600 10px IBM Plex Mono';c.fillStyle=C.ink;c.fillText('433–450 MHz · SWR 1.2',8,h-6)},
 braille(c,w,h,t,C){const L=[[1,0,0,0,0,0],[1,1,0,0,0,0],[1,0,0,1,0,0],[1,0,0,1,1,0],[1,0,0,0,1,0]];const word="ABCDE",k=Math.floor(t/900)%L.length;
  const cw=w/(L.length+1);L.forEach((d,i)=>{for(let j=0;j<6;j++){const x=cw*(i+.7)+(j>2?16:0),y=h*.25+(j%3)*18;const on=d[j]&&i<=k;c.fillStyle=on?C.a2:C.line;c.beginPath();c.arc(x,y,on?6:4,0,7);c.fill();if(on&&i===k){c.strokeStyle=C.a2;c.globalAlpha=.4;c.beginPath();c.arc(x,y,10+(t%900)/90,0,7);c.stroke();c.globalAlpha=1}}
   c.fillStyle=C.ink;c.font='600 13px IBM Plex Mono';c.fillText(word[i],cw*(i+.7)+3,h*.25+70)});c.font='600 10px IBM Plex Mono';c.fillText('electrotactile cell · no moving parts',8,h-6)},
 flag(c,w,h,t,C){const x0=w*.18,y0=h*.18,fw=w*.6,fh=h*.5;c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.moveTo(x0,y0-6);c.lineTo(x0,h-8);c.stroke();
  for(let i=0;i<30;i++){const x=x0+fw*i/30,o=Math.sin(i/4-t/250)*8*(i/30);c.fillStyle=i%2?C.a1:C.a2;c.fillRect(x,y0+o,fw/30+1,fh)}}
});

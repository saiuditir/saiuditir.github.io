const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const SECTIONS=[["about","About","Abu Dhabi","who I am"],["research","Research","Abu Dhabi","projects"],["papers","Papers","Milan","publications"],["awards","Honours","Chennai","trophy shelf"],["life","Beyond","Chennai","sketchbook"],["studio","Studio","Kyoto","guitar"],["photos","Photos","Cork","postcards"],["contact","Contact","Abu Dhabi","say hi"]];
const CITY=Object.fromEntries(PLACES.map(p=>[p.n,p.c]));CITY.Kyoto=CITY.Japan;CITY.Cork=CITY.Ireland;

/* ---------- style + mode ---------- */
const q=new URLSearchParams(location.search);
function setStyle(s){document.body.classList.remove('v-atlas','v-sketch','v-zine');document.body.classList.add('v-'+s);$$('#styles button').forEach(b=>b.classList.toggle('on',b.dataset.s===s));try{localStorage.setItem('sr-style',s)}catch(e){}}
function setDark(d){document.body.classList.toggle('dark',d);$('#dm').textContent=d?'☀':'☾'}
let st=q.get('style');try{st=st||localStorage.getItem('sr-style')}catch(e){}setStyle(st||'atlas');
setDark(q.get('mode')?q.get('mode')==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
$('#styles').onclick=e=>{const b=e.target.closest('[data-s]');if(b)setStyle(b.dataset.s)};
$('#dm').onclick=()=>setDark(!document.body.classList.contains('dark'));

/* ---------- header nav ---------- */
$('#menu').innerHTML=SECTIONS.map((s,i)=>`<a href="#${s[0]}" data-n="${s[0]}"><b>${String(i+1).padStart(2,'0')}</b>${s[1]}</a>`).join('');
let lastSec='';
function onScroll(){let cur='';SECTIONS.forEach(s=>{const el=document.getElementById(s[0]);if(el&&el.getBoundingClientRect().top<innerHeight*.45)cur=s[0]});
 $$('#menu a').forEach(a=>a.classList.toggle('on',a.dataset.n===cur));
 if(cur!==lastSec){lastSec=cur;const s=SECTIONS.find(x=>x[0]===cur);$('#panel').dataset.path='saiuditi ~ / '+(s?s[1].toLowerCase():'');if(s&&window.turnTo)turnTo(CITY[s[2]],s[2])}}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- hero text ---------- */
$('#links').innerHTML=`<a class="chip fill" href="mailto:${PROFILE.email}">email</a>`+Object.entries(PROFILE.links).map(([k,v])=>`<a class="chip" href="${v}" target="_blank">${k}</a>`).join('');
let hi=0;setInterval(()=>{hi=(hi+1)%PLACES.length;$('#hello').textContent=PLACES[hi].hi},1800);
let rk=0;setInterval(()=>{const r=$('#rot');rk=(rk+1)%PROFILE.rotating.length;r.style.opacity=0;setTimeout(()=>{r.textContent=PROFILE.rotating[rk];r.style.opacity=1},250)},2600);
setInterval(()=>$('#clock').textContent='ABU DHABI '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Dubai'})+' GST',1000);

/* ---------- doodles ---------- */
(function(){const D=[['guitar',3,16,64,'pk'],['torii',34,14,58],['notes',44,12,46,'pk'],['shamrock',26,90,50],['wheel',44,86,58],['spark',38,30,28,'pk'],['dag',3,82,52],['coffee',36,62,50],['plane',30,40,58,'pk'],['spire',22,78,60],['dhow',6,62,64],['moon',20,58,44,'pk'],['frisbee',34,92,54],['spark',12,50,24,'pk'],['net',28,68,48,'pk']];
 const W=[['旅',29,20,'pk'],['ଓଡ଼ିଆ',37,47],['مرحبا',22,88],['வணக்கம்',8,70,'pk'],['Ciao!',30,77]];
 $('#doodles').innerHTML=D.map(([k,x,y,s,c],i)=>`<svg class="sk ${c||''}" viewBox="0 0 100 100" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;transform:translate(-50%,-50%) rotate(${(i*37%24)-12}deg)">${SK[k]}</svg>`).join('')+W.map(([t,x,y,c],i)=>`<span class="w ${c||''}" style="left:${x}%;top:${y}%;transform:rotate(${i%2?6:-7}deg)">${t}</span>`).join('')})();

/* ---------- globe ---------- */
let proj,target=PLACES[7].c,autospin=true;
fetch('lib/countries-110m.json').then(r=>r.json()).then(t=>{
 const world=topojson.feature(t,t.objects.countries),LIVED=new Set(["276","392","372","356","380","784"]);
 const S=1000,svg=d3.select('#globe').append('svg').attr('viewBox',`0 0 ${S} ${S}`);
 svg.append('defs').html('<marker id="arr" viewBox="0 0 10 10" refX="14" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0,1 L9,5 L0,9 z" class="arrhead"/></marker>');
 const hud=svg.append('g');hud.append('circle').attr('class','scan').attr('cx',500).attr('cy',500).attr('r',478);hud.append('circle').attr('class','scan2').attr('cx',500).attr('cy',500).attr('r',490);
 const tk=hud.append('g').attr('class','ticks');for(let a=0;a<360;a+=5){const r1=496,r2=a%30?503:512,ra=a*Math.PI/180;tk.append('line').attr('x1',500+r1*Math.cos(ra)).attr('y1',500+r1*Math.sin(ra)).attr('x2',500+r2*Math.cos(ra)).attr('y2',500+r2*Math.sin(ra))}
 proj=d3.geoOrthographic().scale(450).translate([500,500]).rotate([-54,-24]).clipAngle(90);
 const path=d3.geoPath(proj),g=svg.append('g');
 g.append('path').datum({type:'Sphere'}).attr('class','sphere');g.append('path').datum(d3.geoGraticule10()).attr('class','grat');
 const ctry=g.selectAll('.country').data(world.features).join('path').attr('class',d=>'country'+(LIVED.has(d.id)?' lived':''));
 const legs=PLACES.slice(1).map((p,i)=>({type:'LineString',coordinates:[PLACES[i].c,p.c]}));
 const arcs=g.selectAll('.arc').data(legs).join('path').attr('class','arc').attr('marker-end','url(#arr)');
 const movers=g.selectAll('.mover').data(legs).join('circle').attr('class','mover').attr('r',4.5);
 const dots=g.selectAll('.dot').data(PLACES).join('circle').attr('class','dot').attr('r',6).on('click',(e,d)=>turnTo(d.c,d.n));
 const lbls=g.selectAll('.lbl').data(PLACES).join('text').attr('class','lbl').text(d=>d.n);
 const pin=g.append('circle').attr('class','pin').attr('r',10);
 const vis=c=>{const r=proj.rotate();return d3.geoDistance(c,[-r[0],-r[1]])<Math.PI/2};
 const draw=()=>{g.selectAll('.sphere,.grat').attr('d',path);ctry.attr('d',path);arcs.attr('d',path);
  dots.each(function(d){const[x,y]=proj(d.c);d3.select(this).attr('cx',x).attr('cy',y).style('display',vis(d.c)?null:'none')});
  lbls.each(function(d){const[x,y]=proj(d.c),l=d.n==='Chennai';d3.select(this).attr('x',l?x-11:x+11).attr('y',d.n==='Bangalore'?y+16:y+4).attr('text-anchor',l?'end':'start').style('display',vis(d.c)?null:'none')});
  const[px,py]=proj(target);pin.attr('cx',px).attr('cy',py).style('display',vis(target)?null:'none');
  const r=proj.rotate(),lat=-r[1],lon=((-r[0]+540)%360)-180;$('#coords').textContent=`${Math.abs(lat).toFixed(2)}°${lat>=0?'N':'S'} ${Math.abs(lon).toFixed(2)}°${lon>=0?'E':'W'}`};
 draw();
 d3.timer(()=>{if(autospin&&!document.body.classList.contains('docked')){const r=proj.rotate();proj.rotate([r[0]+.06,r[1]]);draw()}
  const T=Date.now()/3200;arcs.each(function(d,i){const m=movers.nodes()[i];if(!this.getAttribute('d')){m.style.display='none';return}const L=this.getTotalLength();const p=this.getPointAtLength(((T+i*.23)%1)*L);m.setAttribute('cx',p.x);m.setAttribute('cy',p.y);m.style.display=null})});
 svg.call(d3.drag().on('start',()=>autospin=false).on('drag',e=>{const r=proj.rotate(),k=150/proj.scale();proj.rotate([r[0]+e.dx*k,Math.max(-80,Math.min(80,r[1]-e.dy*k))]);draw()}));
 window.turnTo=(c,label)=>{if(!c)return;autospin=false;target=c;if(label)$('#wherec').textContent=label;const ip=d3.interpolate(proj.rotate(),[-c[0],-c[1]*.85]);d3.transition().duration(1300).ease(d3.easeCubicInOut).tween('r',()=>t=>{proj.rotate(ip(t));draw()})};
});

/* ---------- about ---------- */
$('#aboutText').innerHTML=PROFILE.about;
let ni=0;$('#nowtxt').textContent=PROFILE.now[0];setInterval(()=>{ni=(ni+1)%PROFILE.now.length;$('#nowtxt').textContent=PROFILE.now[ni]},2600);
$('#icons').innerHTML=[['dag','causality','who does a treatment help?','cc'],['neurons','interpretability','what is a model thinking?','ip'],['flow','privacy','what should it forget?','dp'],['graph','AI for good','support for neurodivergent people','nd'],['tokens','languages','hello in 8 scripts','tok'],['fan','uncertainty','still updating my posterior','fc'],['candles','markets','alphas & Sharpe ratios','btc'],['wave','sound','voices, and guitar','vad']]
 .map(x=>`<div class="icon" data-p="${x[3]}"><div class="c" data-a="${x[0]}"></div><b>${x[1]}</b><span>${x[2]}</span></div>`).join('');
$$('#icons .c').forEach(e=>mountAnim(e,e.dataset.a));$('#icons').onclick=e=>{const c=e.target.closest('[data-p]');if(c)openCase(c.dataset.p,c)};
$('#path').innerHTML=EXPERIENCE.map(c=>`<div class="it"><div class="yr">${c[0]}</div><div class="ti">${c[1]}</div><div class="pl">${c[2]}</div></div>`).join('');

/* ---------- research ---------- */
function visual(el,p){if(p.visual){el.innerHTML=/\.(mp4|webm)$/i.test(p.visual)?`<video src="${p.visual}" autoplay muted loop playsinline></video>`:`<img src="${p.visual}" alt="">`}else mountAnim(el,p.anim)}
const GROUPS={all:'all',research:'research',quant:'quant & econ',build:'built things'};
$('#rf').innerHTML=Object.entries(GROUPS).map(([k,n],i)=>`<button class="chip${i?'':' fill'}" data-g="${k}">${n}</button>`).join('');
function drawGrid(g){$('#pg').innerHTML=PROJECTS.filter(p=>g==='all'||p.group===g||false).map(p=>`<div class="pcard" data-p="${p.id}"><div class="grp">${p.group}</div><div class="vis" data-v="${p.id}"></div><div class="body"><h3>${p.title}</h3><div class="w">${p.where} · ${p.when}</div><div class="hook">${p.hook}</div>${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>`).join('');
 $$('#pg .vis').forEach(el=>visual(el,PROJECTS.find(p=>p.id===el.dataset.v)))}
drawGrid('all');
$('#rf').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;$$('#rf .chip').forEach(x=>x.classList.toggle('fill',x===b));drawGrid(b.dataset.g)};
$('#pg').onclick=e=>{const c=e.target.closest('[data-p]');if(c)openCase(c.dataset.p,c)};

/* ---------- case file: zoom in ---------- */
function openCase(id,fromEl){const p=PROJECTS.find(x=>x.id===id);if(!p)return;const i=PROJECTS.indexOf(p),prev=PROJECTS[(i+PROJECTS.length-1)%PROJECTS.length],next=PROJECTS[(i+1)%PROJECTS.length];
 const fill=()=>{$('#caseIn').innerHTML=`<div class="zin"><div class="case-top"><button class="chip" id="cx">← back to all files</button><span class="mono">${p.group==="build"?"built thing":p.group}</span></div>
  <div class="mono">${p.where} · ${p.when}</div><h2>${p.title}</h2><div class="oneliner" data-l="${p.id}"></div><div class="big-vis vis" id="bv"></div><div class="hookbig">“${p.hook}”</div>
  <div class="case-grid"><div><div class="k">the question</div><p>${p.question}</p></div><div><div class="k">what I did</div><ul>${p.did.map(d=>`<li>${d}</li>`).join('')}</ul></div></div>
  <div class="why">${p.why}</div><div style="margin-top:1rem">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
  <div class="case-nav"><button class="chip" data-go="${prev.id}">← ${prev.title}</button><button class="chip" data-go="${next.id}">${next.title} →</button></div></div>`;
  visual($('#bv'),p);startLines();$('#cx').onclick=closeCase;$$('#caseIn [data-go]').forEach(b=>b.onclick=()=>{$('#case').scrollTop=0;openCase(b.dataset.go)});$('#case').setAttribute('aria-hidden','false')};
 if(fromEl&&!$('#case').classList.contains('on')){const r=fromEl.getBoundingClientRect(),z=$('#zoombox');
  Object.assign(z.style,{transition:'none',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',opacity:1});z.offsetWidth;
  z.style.transition='';const L=0;Object.assign(z.style,{left:L+'px',top:'0px',width:(innerWidth-L)+'px',height:innerHeight+'px'});
  setTimeout(()=>{fill();$('#case').classList.add('on');document.body.style.overflow='hidden';setTimeout(()=>z.style.opacity=0,200)},480)}
 else{fill();$('#case').classList.add('on');document.body.style.overflow='hidden'}
 if(window.turnTo){const c=CITY[p.city];if(c)turnTo(c,p.city)}history.replaceState(null,'','#case-'+id)}
function closeCase(){$('#case').classList.remove('on');$('#case').setAttribute('aria-hidden','true');document.body.style.overflow='';onScroll();history.replaceState(null,'','#research')}
addEventListener('keydown',e=>{if(e.key==='Escape'){closeCase();$('#lb').classList.remove('on')}});
if(location.hash.startsWith('#case-'))setTimeout(()=>openCase(location.hash.slice(6)),300);

/* ---------- papers ---------- */
$('#publist').innerHTML=PAPERS.map((p,i)=>`<div class="paper"><div class="th" data-i="${i}"></div><div><div class="t">${p.t}${p.badge?`<span class="badge">${p.badge}</span>`:''}</div><div class="a">${p.a}</div><div class="v">${p.v} · ${p.y}</div><div style="margin-top:.55rem">${p.proj?`<button class="chip" data-case="${p.proj}">see the project →</button>`:''}</div></div></div>`).join('');
$$('.paper .th').forEach(el=>{const p=PAPERS[el.dataset.i],pr=PROJECTS.find(x=>x.id===p.proj);mountAnim(el,pr?pr.anim:(i=>['india','graph'][i%2])(+el.dataset.i))});
$('#publist').onclick=e=>{const b=e.target.closest('[data-case]');if(b)openCase(b.dataset.case,b.closest('.paper'))};

/* ---------- awards ---------- */
$('#shelf').innerHTML=AWARDS.map(a=>`<div class="aw">${sk(a.icon,'',46)}<div class="y">${a.y}</div><div class="big">${a.big}</div><div class="t">${a.t}</div></div>`).join('');

/* ---------- sketchbook ---------- */
$('#tidbits').innerHTML=EXTRAS.map(x=>`<div class="lc"><div class="lc-ic">${sk(x.icon,'',54)}</div><h4>${x.title}</h4><ul>${x.lines.map(l=>`<li>${l}</li>`).join('')}</ul></div>`).join('');

/* ---------- studio: turntable ---------- */
const aud=$('#aud');let cur=-1,ac,an,fd;
$('#tl').innerHTML=TRACKS.map((t,i)=>`<div class="trk" data-t="${i}"><span class="n">A${i+1}</span><span>${t.title}</span></div>`).join('');
$('#tl').onclick=e=>{const r=e.target.closest('[data-t]');if(!r)return;const i=+r.dataset.t;if(i===cur&&!aud.paused){aud.pause();return}
 if(i!==cur){cur=i;aud.src=TRACKS[i].file;$('#np').textContent=TRACKS[i].title;$$('.trk').forEach((x,j)=>x.classList.toggle('on',j===i))}
 try{if(!ac){ac=new AudioContext();const s=ac.createMediaElementSource(aud);an=ac.createAnalyser();an.fftSize=128;s.connect(an);an.connect(ac.destination);fd=new Uint8Array(an.frequencyBinCount)}ac.resume()}catch(_){}
 aud.play().catch(()=>$('#np').textContent=TRACKS[i].title+' (add the mp3!)')};
aud.onplay=()=>{$('#vinyl').classList.add('spin');$('#arm').classList.add('on')};aud.onpause=()=>{$('#vinyl').classList.remove('spin');$('#arm').classList.remove('on')};
aud.onended=()=>{const n=(cur+1)%TRACKS.length;$$('.trk')[n].click()};
(function viz(){requestAnimationFrame(viz);const cv=$('#viz'),r=cv.getBoundingClientRect();if(!r.width||r.top>innerHeight||r.bottom<0)return;cv.width=r.width;cv.height=60;const c=cv.getContext('2d'),n=56,bw=r.width/n;
 const a1=getComputedStyle(document.body).getPropertyValue('--a1'),a2=getComputedStyle(document.body).getPropertyValue('--a2');
 for(let i=0;i<n;i++){let v;if(an&&!aud.paused){an.getByteFrequencyData(fd);v=fd[i%fd.length]/255}else v=.08+.06*Math.sin(Date.now()/500+i/3);c.fillStyle=i%3?a1:a2;c.fillRect(i*bw+1,60-v*58,bw-3,v*58)}})();
$('#film').innerHTML=VIDEOS.map((v,i)=>`<div class="frame"><div class="scr" data-v="${i}" style="background-image:url('${v.poster||''}')"><div class="play"><span>▶</span></div></div><div class="cap"><small>${String(i+1).padStart(2,'0')}A ▸</small>${v.title}</div></div>`).join('');
$$('.frame .scr').forEach(s=>s.onclick=()=>{const v=VIDEOS[s.dataset.v];if(v.youtube)s.innerHTML=`<iframe src="https://www.youtube.com/embed/${v.youtube}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;else if(v.file)s.innerHTML=`<video src="${v.file}" controls autoplay></video>`});

/* ---------- photos ---------- */
const cities=['all',...new Set(PHOTOS.map(p=>p.city))];
$('#stamps').innerHTML=cities.map((c,i)=>`<button class="cty${i?'':' on'}" data-c="${c}">${c==='all'?'Everywhere':c}<small>${PHOTOS.filter(p=>c==='all'||p.city===c).length}</small></button>`).join('');
function drawPolas(c){$('#polas').innerHTML=PHOTOS.filter(p=>c==='all'||p.city===c).map((p,i)=>`<figure class="ph${i%5===0?' wide':''}" data-src="${p.src}"><img src="${p.src}" alt="${p.cap}" loading="lazy"><figcaption><b>${p.cap}</b><span>${p.city}</span></figcaption></figure>`).join('')}
drawPolas('all');
$('#stamps').onclick=e=>{const s=e.target.closest('[data-c]');if(!s)return;$$('.cty').forEach(x=>x.classList.toggle('on',x===s));drawPolas(s.dataset.c)};
$('#polas').onclick=e=>{const f=e.target.closest('.ph');if(f){$('#lb img').src=f.dataset.src;($('#lb .lbcap')||$('#lb').appendChild(Object.assign(document.createElement('div'),{className:'lbcap'}))).textContent=f.querySelector('b').textContent+' · '+f.querySelector('span').textContent;($('#lb .lbcap')||$('#lb').appendChild(Object.assign(document.createElement('div'),{className:'lbcap'}))).textContent=f.querySelector('b').textContent+' · '+f.querySelector('span').textContent;$('#lb').classList.add('on')}};
$('#lb').onclick=()=>$('#lb').classList.remove('on');

/* ---------- contact ---------- */
$('#bigmail').href='mailto:'+PROFILE.email;$('#bigmail').innerHTML=`${PROFILE.email}<span>→</span>`;
$('#topics').innerHTML='<div class="mono">happy to talk about</div>'+['causal ML','interpretability','privacy','AI for neurodiversity','Bayesian models','LLMs & tokenization','research collaborations'].map(t=>`<span>${t}</span>`).join('');
$('#clinks').innerHTML=Object.entries(PROFILE.links).map(([k,v])=>`<a href="${v}" target="_blank">${k} ↗</a>`).join('');
setInterval(()=>{const t=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Dubai',hour:'2-digit',minute:'2-digit'});const hr=+t.slice(0,2);$('#localtime').textContent=`it's ${t} in Abu Dhabi · ${hr>=6&&hr<12?'probably on my third coffee ☕':hr<19&&hr>=12?'probably reading a paper 📄':hr<24&&hr>=19?'probably waiting on a training run ⏳':'still at it, yes, really ☾'}`},1000);

/* ---------- reveal on scroll ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');}}),{threshold:.12});
$$('.sec').forEach(s=>{s.classList.add('reveal');io.observe(s)});

/* ---------- orbiting satellites ---------- */
(function(){const W=1400,H=1000,cx=700,cy=500;const svg=d3.select('#orbits').append('svg').attr('viewBox',`0 0 ${W} ${H}`);
 const rings=[{rx:560,ry:180,rot:-10,speed:.000045},{rx:500,ry:300,rot:16,speed:-.00003}];
 rings.forEach(r=>svg.append('ellipse').attr('class','orbit').attr('cx',cx).attr('cy',cy).attr('rx',r.rx).attr('ry',r.ry).attr('transform',`rotate(${r.rot} ${cx} ${cy})`));
 const sats=SECTIONS.map((s,i)=>({id:s[0],n:s[1],ring:rings[i%2],ph:Math.floor(i/2)*(Math.PI*2/4)+(i%2?.8:0)}));
 const sg=svg.selectAll('.sat').data(sats).join('g').attr('class','sat');
 sg.append('circle').attr('class','halo').attr('r',22);sg.append('circle').attr('class','core').attr('r',9);
 sg.append('text').attr('class','n').attr('y',-14).text((d,i)=>String(i+1).padStart(2,'0'));sg.append('text').attr('y',5).text(d=>d.n.toUpperCase());
 let hover=null,off=0,last=0;sg.on('mouseenter',(e,d)=>hover=d.id).on('mouseleave',()=>hover=null).on('click',(e,d)=>document.getElementById(d.id).scrollIntoView({behavior:'smooth'}));
 d3.timer(t=>{const dt=t-last;last=t;if(!hover)off+=dt;sg.each(function(d){const ang=d.ph+off*d.ring.speed;const x0=d.ring.rx*Math.cos(ang),y0=d.ring.ry*Math.sin(ang),ro=d.ring.rot*Math.PI/180;
  const x=cx+x0*Math.cos(ro)-y0*Math.sin(ro),y=cy+x0*Math.sin(ro)+y0*Math.cos(ro);const behind=Math.sin(ang)<0&&Math.abs(x-cx)<330;
  this.setAttribute('transform',`translate(${x},${y})`);this.style.opacity=behind?.25:1;const right=x>cx+120;d3.select(this).selectAll('text').attr('text-anchor',right?'end':'start').attr('x',right?-18:18)})});
})();
/* jump palette = quick scroll via prompt-free keyboard */
addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement.tagName!=='INPUT'){e.preventDefault();$('#jump').click()}});
$('#jump').onclick=()=>{const all=[...SECTIONS.map(s=>[s[1],()=>document.getElementById(s[0]).scrollIntoView({behavior:'smooth'})]),...PROJECTS.map(p=>[p.title,()=>openCase(p.id)])];
 let box=$('#jbox');if(!box){document.body.insertAdjacentHTML('beforeend','<div id="jbox"><div class="jb"><input id="jin" placeholder="jump to a section or project…"><div id="jres"></div></div></div>');box=$('#jbox');box.onclick=e=>{if(e.target.id==='jbox')box.remove()}}
 const r=()=>{const v=$('#jin').value.toLowerCase();const L=all.filter(x=>x[0].toLowerCase().includes(v)).slice(0,9);$('#jres').innerHTML=L.map((x,i)=>`<div data-i="${i}">${x[0]}</div>`).join('');$('#jres').onclick=e=>{const d=e.target.closest('[data-i]');if(d){box.remove();L[d.dataset.i][1]()}};$('#jin').onkeydown=e=>{if(e.key==='Enter'&&L[0]){box.remove();L[0][1]()}if(e.key==='Escape')box.remove()}};
 $('#jin').oninput=r;r();$('#jin').focus()};

/* rotating one-liners */
function startLines(){$$('.oneliner').forEach(el=>{if(el._on)return;el._on=1;const L=LINES[el.dataset.l]||[];if(!L.length)return;let k=0;el.innerHTML=`<span>${L[0]}</span>`;
 setInterval(()=>{if(!el.isConnected)return;k=(k+1)%L.length;const s=el.firstChild;s.style.opacity=0;setTimeout(()=>{s.innerHTML=L[k];s.style.opacity=1},300)},3200)})}
startLines();
/* sticky mini nav */
document.body.insertAdjacentHTML('beforeend','<nav id="mini">'+SECTIONS.map(s=>`<a href="#${s[0]}" data-n="${s[0]}">${s[1]}</a>`).join('')+'</nav>');
addEventListener('scroll',()=>{$('#mini').classList.toggle('on',scrollY>innerHeight*.8);document.body.classList.toggle('scrolled',scrollY>innerHeight*.8);$$('#mini a').forEach(a=>{const el=document.getElementById(a.dataset.n);const r=el.getBoundingClientRect();a.classList.toggle('on',r.top<innerHeight*.45&&r.bottom>innerHeight*.45)})},{passive:true});

/* workaholic status ticker on home */
const ST=[["now","AI for autism"],["also","causal decisions, one person at a time"],["also","neurons that memorise users"],["also","Bayesian models of uncertain experts"]];
let sti=0;const drawSt=()=>{$('#status').innerHTML=`<span>${ST[sti][0]}</span> ${ST[sti][1]}<i class="cursor">▌</i>`;sti=(sti+1)%ST.length};drawSt();setInterval(drawSt,2400);

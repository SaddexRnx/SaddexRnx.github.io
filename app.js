{
const $=s=>document.querySelector(s),root=document.documentElement,esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TAGS=[['ai','AI'],['web','Browser'],['video','Video'],['data','Data']];
const COL=['#e0a22c','#b93222','#23807a','#e9dcc0','#4f7fa0','#7a9440'];
let saved={};try{saved=JSON.parse(localStorage.getItem('sdxrnx')||'{}')}catch(_){}
const found=new Set(Array.isArray(saved.found)?saved.found:[]);
const keep=()=>{try{localStorage.setItem('sdxrnx',JSON.stringify({found:[...found],room,hints}))}catch(_){}};
let hints=saved.hints||{},room=found.has('night')&&saved.room==='night'?'night':'day';

/* ---------- modules ---------- */
const screws=()=>['left:6px;top:6px','right:6px;top:6px','left:6px;bottom:6px','right:6px;bottom:6px'].map((p,i)=>`<i class="scr ${i>1?'b':''}" style="${p};--r:${(i*67+Math.random()*90)|0}deg"></i>`).join('');
const jack=(n,j,l)=>`<button class="jack" data-n="${esc(n)}" data-j="${j}" aria-label="${esc(l)}"></button>`;
const modHTML=p=>`<article class="mod ${p.color} ${p.span>3?'w4':''}" style="--s:${p.span}" data-mod="${esc(p.repo)}"><i class="glow"></i><i class="shade"></i>${screws()}<i class="lamp"><b></b></i>
<h2><button data-open="${esc(p.repo)}">${esc(p.name)}</button></h2><p>${esc(p.line)}</p><div class="screen"><canvas data-scr="${esc(p.repo)}"></canvas></div>
<div class="row">${p.span>2?`<div class="knob" role="slider" tabindex="0" data-knob="${esc(p.repo)}" aria-label="${esc(p.name)} volume" aria-valuemin="0" aria-valuemax="100"></div>`:''}<button class="push" data-open="${esc(p.repo)}" aria-label="Open ${esc(p.name)}">Open</button><div class="jacks">${jack(p.repo,0,p.name+' socket 1')}${jack(p.repo,1,p.name+' socket 2')}</div></div></article>`;
const scaleVU=()=>{let s='';for(let i=0;i<=10;i++){const a=(-46+i*9.2)*Math.PI/180,x=100+Math.sin(a)*84,y=112-Math.cos(a)*84,l=i%2?6:11;s+=`<path d="M${x} ${y}L${x+Math.sin(a)*l} ${y-Math.cos(a)*l}" stroke="${i>7?'#b3261a':'#2a1608'}" stroke-width="${i%2?1.3:2}"/>`}return`<svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice">${s}<path d="M${100+Math.sin(.47)*80} ${112-Math.cos(.47)*80}A80 80 0 0 1 ${100+Math.sin(.8)*80} ${112-Math.cos(.8)*80}" fill="none" stroke="#b3261a" stroke-width="5"/></svg>`};
const dial=()=>{let s='';for(let v=100;v<=300;v+=5){const x=12+(v-100)*1.88;s+=`<path d="M${x} 62V${v%50?v%10?54:49:42}" stroke="#2a1608" stroke-width="1.4"/>`;if(v%50===0)s+=`<text x="${x}" y="32" text-anchor="middle" font-family="BarlowSC,sans-serif" font-weight="600" font-size="19" fill="#2a1608">${v}</text>`}return`<svg viewBox="0 0 400 64" preserveAspectRatio="none">${s}</svg>`};
$('#bay').innerHTML=`<article class="mod walnut amp" data-mod="amp"><i class="glow"></i><i class="shade"></i>${screws()}<i class="lamp"><b></b></i><div class="word">sdxrnx</div>
<div class="ampmid"><div class="vu" aria-hidden="true">${scaleVU()}<i id="needle"></i></div><div class="tubes" aria-hidden="true"><i class="tube"><b></b></i><i class="tube"><b></b></i><i class="tube"><b></b></i></div></div>
<div class="row"><button class="sw" id="snd" aria-pressed="false"><i></i><span>Sound</span></button><div class="knob" role="slider" tabindex="0" data-knob="amp" aria-label="Main volume" aria-valuemin="0" aria-valuemax="100"></div><div class="jacks">${[0,1,2].map(i=>jack('amp',i,'Amplifier output '+(i+1))).join('')}</div><span class="cap" id="count">Nothing plugged in</span></div></article>
<article class="mod bone topics" data-mod="topics"><i class="glow"></i><i class="shade"></i>${screws()}<i class="lamp"><b></b></i><h2>Topics</h2><p>One cable wakes a whole group</p><div class="tj">${TAGS.map(([k,l])=>`<div>${jack('t:'+k,0,l+' topic socket')}<span>${l}</span></div>`).join('')}</div></article>
<article class="mod ink tuner" data-mod="tuner"><i class="glow"></i><i class="shade"></i>${screws()}<i class="lamp"><b></b></i><h2>Radio</h2><p>Someone is out there</p><div class="dial" aria-hidden="true">${dial()}<i id="hand"></i></div><div id="msg" aria-live="polite">No power. Plug in a cable.</div><div class="row"><div class="knob" role="slider" tabindex="0" data-knob="tuner" aria-label="Radio station" aria-valuemin="100" aria-valuemax="300"></div><div class="jacks">${jack('tuner',0,'Radio socket 1')}${jack('tuner',1,'Radio socket 2')}</div></div></article>
${PROJECTS.map(modHTML).join('')}
<article class="mod walnut contact" data-mod="contact"><i class="glow"></i><i class="shade"></i>${screws()}<i class="lamp"><b></b></i><h2>Contact</h2><p>Got an idea or a question?</p><div class="big"><a class="push" href="https://t.me/${TELEGRAM}"><span>Telegram<small>@${TELEGRAM}</small></span></a><a class="push" href="https://github.com/${OWNER}"><span>GitHub<small>${OWNER}</small></span></a></div></article>
<article class="mod steel vault" data-mod="vault"><i class="glow"></i><i class="shade"></i>${screws()}<i class="lamp morse"><b></b></i><h2>Locked module</h2><p>The other four secrets hold the code. Is that lamp trying to say something?</p><div class="drums">${[0,1,2,3].map(i=>`<button class="drum" data-d="${i}" aria-label="Code digit ${i+1}, now 0">0</button>`).join('')}<button class="push" id="unlock">Unlock</button></div></article>`;

/* ---------- graph: what is connected to the amp ---------- */
const bay=$('#bay'),stage=$('#stage'),P=Object.fromEntries(PROJECTS.map(p=>[p.repo,p]));
const mods={};document.querySelectorAll('.mod').forEach(e=>mods[e.dataset.mod]={el:e,glow:e.querySelector('.glow'),shade:e.querySelector('.shade'),lamp:e.querySelector('.lamp'),bulb:e.querySelector('.lamp b'),temp:0,last:-1,seed:Math.random()*99});
let ropes=[],jacks=[],live=new Map(),held=null,loose=null;
const level={amp:.85};PROJECTS.forEach(p=>level[p.repo]=.75);
const key=j=>j.n+'|'+j.j,used=j=>ropes.some(r=>(r.A===j||r.B===j)&&!r.dying);
const jackOf=(n,i)=>jacks.find(j=>j.n===n&&j.j===i);
const edges=()=>ropes.filter(r=>r.B&&!r.dying&&r!==held);
const joined=(a,b)=>edges().some(r=>(r.A.n===a&&r.B.n===b)||(r.A.n===b&&r.B.n===a));
function solve(){
  const L=new Map([['amp',0]]),q=['amp'],E=edges();
  while(q.length){const n=q.shift(),d=L.get(n),go=m=>{if(!L.has(m)){L.set(m,d+1);q.push(m)}};
    for(const r of E){if(r.A.n===n)go(r.B.n);if(r.B.n===n)go(r.A.n)}
    if(n.startsWith('t:'))for(const p of PROJECTS)if(p.tags.includes(n.slice(2)))go(p.repo)}
  if(!E.some(r=>r.A.n==='amp'||r.B.n==='amp')){L.clear()}
  const before=live;live=L;
  for(const p of PROJECTS)if(L.has(p.repo)&&!before.has(p.repo))Sound.hum();
  const c=PROJECTS.filter(p=>L.has(p.repo)).length;
  $('#count').textContent=c?c===PROJECTS.length?`All ${c} playing`:`${c} of ${PROJECTS.length} playing`:'Nothing plugged in';
  mix();radio();dirty=true;
  if(!boot){secretsCheck();if(location.hash.startsWith('#k-'))history.replaceState(null,'',location.pathname+location.search)}
}
const BASE=PROJECTS.length,stems=p=>[p.audio,...(p.layers||[])];
function mix(){const v={};for(const p of PROJECTS)for(const s of stems(p))v[s]=Math.max(v[s]||0,live.has(p.repo)?level[p.repo]*.85:0);for(const s in v)Sound.setStem(s,v[s])}
Sound.sync=()=>{mix();Sound.setRoom(room);radio()};

/* ---------- layout ---------- */
const cv=$('#cv'),g=cv.getContext('2d');let W=0,H=0,CH=0,top0=0,dpr=1,quality=1,stageTop=0,dirty=true,bulbs=null,vis=new Set();
const PAD=170;
function layout(){
  const s=stage.getBoundingClientRect();stageTop=s.top+scrollY;W=Math.round(s.width);H=Math.round(s.height);
  CH=Math.min(H,innerHeight+PAD*2);dpr=Math.min(devicePixelRatio||1,2)*quality;
  cv.width=Math.round(W*dpr);cv.height=Math.round(CH*dpr);cv.style.width=W+'px';cv.style.height=CH+'px';
  const old=Object.fromEntries(jacks.map(j=>[key(j),j]));
  jacks=[...document.querySelectorAll('.jack')].map(el=>{const r=el.getBoundingClientRect(),j=old[el.dataset.n+'|'+el.dataset.j]||{n:el.dataset.n,j:+el.dataset.j};j.el=el;j.x=r.left-s.left+r.width/2;j.y=r.top-s.top+r.height/2;return j});
  for(const r of ropes){r.a=r.A;if(r.B)r.b=r.B;r.wake()}
  if(!bulbs||Math.abs(bulbs.w-W)>2){bulbs=new Bulbs(W,12,W<620?5:W<1000?7:11);for(let i=0;i<900;i++)bulbs.step();bulbs.sleep=0}
  for(const c of document.querySelectorAll('[data-scr]')){const r=c.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);c.width=r.width*k;c.height=r.height*k;c._w=r.width;c._h=r.height;c._k=k;c._drawn=0}
  place(true);dirty=true;
}
function place(force){const want=Math.max(0,Math.min(H-CH,scrollY-stageTop-PAD));if(force||Math.abs(want-top0)>PAD*.75||(want!==top0&&(want===0||want===H-CH))){top0=Math.round(want);cv.style.transform=`translateY(${top0}px)`;dirty=true}}
let ls=scrollY;addEventListener('scroll',()=>{place();const d=Math.max(-40,Math.min(40,scrollY-ls));ls=scrollY;if(!calm&&Math.abs(d)>1){for(const r of ropes)r.nudge(0,d*.02);bulbs&&bulbs.nudge(0,d*.012)}},{passive:true});
new ResizeObserver(()=>layout()).observe(stage);addEventListener('resize',layout);

/* ---------- patching ---------- */
let colI=0;const nextCol=()=>COL[colI++%COL.length];
function makeRope(A,bx,by,col){const r=new Rope(A,{x:bx,y:by},col||nextCol());r.A=A;r.B=null;ropes.push(r);return r}
function reject(r,x,y,why){sparks(x,y);Sound.spark();if(why)toast(why);drop(r)}
function connect(r,j,quiet){
  const bad=j===r.A||j.n===r.A.n?'A module can’t feed itself. Try another one.':used(j)&&r.B!==j?'That socket is taken.':ropes.some(q=>q!==r&&!q.dying&&q.B&&((q.A.n===r.A.n&&q.B.n===j.n)||(q.B.n===r.A.n&&q.A.n===j.n)))?'Those two are already connected.':'';
  if(bad){reject(r,r.hx,r.hy,bad);return false}
  if(loose===r)setLoose(null);r.B=j;r.b=j;r.mode='jack';r.fresh=0;r.wake();
  if(!quiet){Sound.plug();r.nudge((Math.random()-.5)*1.4,-1.5);ring(j);navigator.vibrate&&navigator.vibrate(12)}
  solve();return true;
}
function drop(r){
  const e=r.n-1;r.B=null;r.x[e]=r.hx;r.y[e]=r.hy;r.px[e]=r.hx-r.vx*DT*.7;r.py[e]=r.hy-r.vy*DT*.7;r.mode='free';r.wake();
  const others=ropes.filter(q=>q!==r&&!q.dying).length;
  if(others===0&&r.A.n==='amp'){setLoose(r);r.len=looseLen(r)}else{if(loose===r)setLoose(null);r.dying=performance.now()+650}
  solve();
}
const looseLen=r=>{const t=jackOf('toolt',0);return Math.max(96,Math.min(300,t?t.y-r.A.y-64:170))};
function setLoose(r){loose=r;$('#loose').hidden=!r}
function detach(r,j){ // take the plug at socket j into the hand
  if(r.A===j){r.A=r.B;r.a=r.B;for(const k of['x','y','px','py'])r[k].reverse()}
  r.B=null;r.mode='held';r.hx=j.x;r.hy=j.y;r.b={x:j.x,y:j.y};r.vx=r.vy=0;r.wake();Sound.pull();
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function auto(j,r){ // tap: fly a cable to the best socket
  const isLive=n=>live.has(n)||n==='amp',on=isLive(j.n),c=jacks.filter(k=>k.n!==j.n&&!used(k)&&!joined(k.n,j.n)&&(on?!isLive(k.n)&&!k.n.startsWith('t:'):isLive(k.n)));
  const to=c.sort((a,b)=>dist(a,j)-dist(b,j))[0];
  if(!to){toast(on?'Everything is already playing. Unplug something first.':'No free socket nearby. Tap a plug to free one.');return}
  if(!r){r=makeRope(on?j:to,on?j.x:to.x+1,on?j.y:to.y+20);r.hx=on?j.x:to.x;r.hy=on?j.y:to.y}
  fly(r,on?to:j);
}
function fly(r,to){if(loose===r)setLoose(null);r.mode='fly';r.target=to;r.f0={x:r.hx,y:r.hy,t:performance.now()};r.b={x:r.hx,y:r.hy};r.vx=r.vy=0;to.res=r;r.wake()}
const pos=e=>({x:e.clientX-stage.getBoundingClientRect().left,y:e.clientY-stage.getBoundingClientRect().top});
let press=null;
stage.addEventListener('pointerdown',e=>{
  const el=e.target.closest('.jack,#loose');if(!el||e.button>0||press)return;const p=pos(e);
  press={id:e.pointerId,p,x0:e.clientX,y0:e.clientY,el,j:el.id==='loose'?null:jacks.find(q=>q.el===el),r:null};
  if(el.id==='loose'&&loose)press.r=loose;else press.r=ropes.find(r=>!r.dying&&r.mode==='jack'&&(r.B===press.j||r.A===press.j))||null;
  try{el.setPointerCapture(e.pointerId)}catch(_){}
});
// the plug follows the hand and leans toward the closest free socket
function aim(){const q=stage.getBoundingClientRect(),p={x:last.x-q.left,y:last.y-q.top};let b=null,bd=52,any=1e9;for(const j of jacks){if(used(j)||j===held.A)continue;const d=Math.hypot(j.x-p.x,j.y-p.y);if(d<any)any=d;if(d<bd){bd=d;b=j}}
  setNear(b);const m=b?Math.pow(1-bd/52,.7)*.85:0;held.b={x:b?p.x+(b.x-p.x)*m:p.x,y:b?p.y+(b.y-p.y)*m:p.y};held.wake();
  // near the edge of the screen the page scrolls along, unless a socket is close by
  const z=64,k=last.y<z?(last.y-z)/z:last.y>innerHeight-z?(last.y-innerHeight+z)/z:0;edge=any<95?0:k}
let near=null;const setNear=j=>{if(near===j)return;near&&near.el.classList.remove('near');near=j;if(j){j.el.classList.add('near');Sound.tick()}};
stage.addEventListener('pointermove',e=>{
  const p=pos(e);
  if(press&&press.id===e.pointerId){
    if(!held&&Math.hypot(e.clientX-press.x0,e.clientY-press.y0)>7){
      if(press.j&&!press.r){const r=makeRope(press.j,p.x,p.y);r.mode='held';held=r}
      else if(press.r){const r=press.r;held=r;if(press.j)detach(r,press.j);else{r.hx=r.x[r.n-1];r.hy=r.y[r.n-1];r.vx=r.vy=0;r.mode='held'}}
      if(held)solve();
    }
    if(held){last={x:e.clientX,y:e.clientY};aim()}
  }else if(e.pointerType==='mouse'&&!calm&&bulbs){const vx=e.movementX,vy=e.movementY;for(const r of ropes)r.brush(p.x,p.y,vx,vy);bulbs.brush(p.x,p.y,vx,vy)}
});
let edge=0,last=null;
function release(e){
  if(!press||press.id!==e.pointerId)return;const{j,r}=press,h=held;press=null;held=null;edge=0;
  if(e.type!=='pointercancel')wakeSound();
  if(h){const n=near;setNear(null);if(n)connect(h,n);else drop(h);return}
  if(e.type==='pointercancel')return;
  if(!j&&r){fly(r,jackOf('toolt',0)&&!used(jackOf('toolt',0))?jackOf('toolt',0):freeNear(r));return}
  if(r){detach(r,j);r.vy=60;drop(r)}else if(loose&&j.n!=='amp'&&!used(j))fly(loose,j);else auto(j);
}
const freeNear=r=>jacks.filter(j=>!used(j)&&P[j.n]).sort((a,b)=>dist(a,r.A)-dist(b,r.A))[0];
addEventListener('pointerup',release);addEventListener('pointercancel',release);
stage.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const el=e.target.closest('.jack,#loose');if(!el)return;e.preventDefault();wakeSound();
  if(el.id==='loose'){if(loose)fly(loose,jackOf('toolt',0));return}const j=jacks.find(q=>q.el===el),r=ropes.find(r=>!r.dying&&(r.A===j||r.B===j)&&r.B);if(r){detach(r,j);drop(r)}else if(loose&&j.n!=='amp')fly(loose,j);else auto(j)});
let muted=false;function wakeSound(){if(muted)return;Sound.setOn(true);$('#snd').setAttribute('aria-pressed','true')}
$('#snd').onclick=()=>{const v=!Sound.on;muted=!v;if(v)Sound.setOn(true);Sound.click();if(!v)Sound.setOn(false);$('#snd').setAttribute('aria-pressed',v)};

/* ---------- knobs ---------- */
let station=124,tuneT=0,msgLast='';
const knobVal=k=>k==='tuner'?(station-100)/200:level[k];
function setKnob(k,v,el){v=Math.max(0,Math.min(1,v));const o=Math.round(knobVal(k)*40);if(k==='tuner')station=100+v*200;else level[k]=v;if(Math.round(v*40)!==o)Sound.tick();
  el.style.setProperty('--a',(-135+v*270)+'deg');el.setAttribute('aria-valuenow',Math.round(k==='tuner'?station:v*100));if(k==='amp')Sound.setVol(v);else if(k==='tuner')radio();else mix()}
document.querySelectorAll('.knob').forEach(el=>{const k=el.dataset.knob;setKnob(k,knobVal(k),el);let s=null;
  el.addEventListener('pointerdown',e=>{s={x:e.clientX,y:e.clientY,v:knobVal(k)};el.setPointerCapture(e.pointerId);e.preventDefault();el.focus({preventScroll:true})});
  el.addEventListener('pointermove',e=>{if(s)setKnob(k,s.v+((s.y-e.clientY)+(e.clientX-s.x))/(k==='tuner'?420:190),el)});
  for(const t of['pointerup','pointercancel'])el.addEventListener(t,()=>{s=null});
  el.addEventListener('keydown',e=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();setKnob(k,knobVal(k)+d*(k==='tuner'?.005:.05),el)}})});
/* the radio: static clears as you get close to 213, Algeria's calling code */
function radio(){
  $('#hand').style.left=(12+(station-100)*1.88)/4+'%';
  const on=live.has('tuner'),c=Math.max(0,1-Math.abs(station-213)/16),clear=c>.9?1:c*c*.8,S='HELLO FROM ALGERIA. KEEP THIS DIGIT: 1',N='#/%=+*:~';Sound.radio(on?1:0,clear);
  let m;if(!on)m='No power. Plug in a cable.';else if(clear===1)m=S.charAt(0)+S.slice(1).toLowerCase().replace('algeria. keep','Algeria. Keep');else if(clear>.04)m=[...S].map((ch,i)=>ch===' '?' ':((Math.sin(i*91.7+Math.round(station))*9999)%1+1)%1<clear?ch:N[(i*7+Math.round(station))%N.length]).join('');else m='Only static here';
  if(m!==msgLast)$('#msg').textContent=msgLast=m;
  clearTimeout(tuneT);if(on&&clear===1&&!found.has('tune'))tuneT=setTimeout(()=>win('tune'),700);
}

/* ---------- secrets ---------- */
const kin=['tabbankruptcy','redditpt'];
const SEC=[
 {id:'night',name:'Warm up',digit:1,win:'The night lights are yours. Digit 1 is a 1.',done:'Unlocked the night room. First digit: 1',hint:['One project is a solo. What about a trio?','Give three projects their own cables at the same time.']},
 {id:'tape',name:'Family',digit:5,win:'Tape mode unlocked. Digit 2 is a 5.',done:'Unlocked tape mode. Second digit: 5',hint:['Two of these projects are the same kind of thing. Open a few and read the small print.','Run a cable straight between TabBankruptcy and Reddit Power Toolkit. Both are browser extensions.']},
 {id:'morse',name:'Morse',digit:4,win:'You read the lamp. Digit 3 is a 4.',done:'Unlocked a small game. Third digit: 4',hint:['The lamp on the locked module blinks two names. K is long, short, long.','It says KC, then TIK. Run one cable straight from KC to ToolTik while they have power.']},
 {id:'tune',name:'Tune',digit:1,win:'Signal found. Digit 4 is a 1.',done:'Heard the message. Fourth digit: 1',hint:['Power the radio, then turn its knob slowly until the words make sense.','What number do you dial to call Algeria? Try 213.']},
 {id:'vault',name:'Final',win:'',done:'Opened the locked module',hint:['Each of the other secrets gives you one digit, in order.','Set the four drums to the digits from the secrets above, then press Unlock.']}];
function secretsCheck(){
  const own=new Set();for(const r of edges())for(const j of[r.A,r.B])if(P[j.n]&&live.has(j.n))own.add(j.n);
  if(own.size>=3)win('night');
  if(kin.length>1&&kin.some((a,i)=>kin.slice(i+1).some(b=>joined(a,b)))&&kin.some(a=>live.has(a)))win('tape');
  if(joined('kchoupe','tooltik')&&live.has('tooltik'))win('morse');
}
function win(id){if(found.has(id))return;found.add(id);const s=SEC.find(x=>x.id===id);keep();ui();setTimeout(()=>{Sound.chime();party=performance.now()+(id==='vault'?6000:1500);if(s.win)toast(s.win,5200);if(id==='night')setRoom('night')},id==='vault'?0:500)}
let party=0;
function ui(){$('#secBtn').textContent=`Secrets ${found.size} of 5`;$('#roomBtn').hidden=!found.has('night');$('#roomBtn').textContent=room==='night'?'Back to afternoon':'Night lights'}
function setRoom(r){room=r;root.dataset.room=r;Sound.setRoom(r);ui();keep();dirty=true;if(bulbs)bulbs.sleep=0}
$('#roomBtn').onclick=()=>{Sound.click();setRoom(room==='night'?'day':'night')};
document.querySelectorAll('.drum').forEach(d=>d.onclick=()=>{const v=(+d.textContent+1)%10;d.textContent=v;d.setAttribute('aria-label',`Code digit ${+d.dataset.d+1}, now ${v}`);wakeSound();Sound.click()});
$('#unlock').onclick=()=>{wakeSound();const c=[...document.querySelectorAll('.drum')].map(d=>d.textContent).join('');if(c==='1541'){win('vault');vaultOpen()}else{Sound.spark();const m=mods.vault.el;if(!calm)m.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:180});toast(found.size<4?'Still locked. Find the other secrets first.':'Not that one. Check the order of the digits.')}};
function vaultOpen(){const n=vaultNew[0];show('You opened it',`1541: one for every commune in Algeria`,n?`<p>You're early. This one isn't on the rack yet.</p><h3>${esc(n.name)}</h3><p>${esc(n.text)}</p><div class="go"><a class="push" href="https://github.com/${OWNER}/${encodeURIComponent(n.repo)}">View the code</a></div>`:`<p>This slot is reserved for my next project. You'll be one of the first to see it, so come back and turn the drums again.</p><p>Found all five? Tell me on Telegram, I'd like to know who made it this far.</p><div class="go"><a class="push" href="https://t.me/${TELEGRAM}">Message @${TELEGRAM}</a></div>`)}
/* morse: KC, then TIK */
const MORSE=(()=>{const M={K:'-.-',C:'-.-.',T:'-',I:'..'},o=[];let t=0;for(const w of['KC','TIK']){for(const c of w){for(const s of M[c]){const d=s==='-'?3:1;o.push([t,t+d]);t+=d+1}t+=2}t+=5}return{o,len:t+6}})();
const morseOn=t=>{const p=(t/.21)%MORSE.len;return MORSE.o.some(([a,b])=>p>=a&&p<b)};

/* ---------- dialogs ---------- */
const dlg=$('#dlg');let stopGame=null;
function show(t,m,html){$('#dt').textContent=t;$('#dm').textContent=m;$('#dbody').innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
$('#dx').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>{stopGame&&stopGame();stopGame=null});
const when=d=>{const[y,m,k]=String(d).slice(0,10).split('-');return`${+k} ${['January','February','March','April','May','June','July','August','September','October','November','December'][m-1]} ${y}`};
const web=u=>/^https?:\/\//.test(u||'')?u:'';
function open(id){const p=P[id];if(!p)return;Sound.click();show(p.name,`${p.lang||'Code'}, updated ${when(p.pushed)}`,`${p.shot?`<img src="shots/${p.shot}" alt="Screenshot of ${esc(p.name)}" width="960" height="600">`:''}<p>${esc(p.text)}</p><ul>${(p.facts||[]).map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p>On the rack it plays the ${esc((p.part||'').toLowerCase())}.</p><div class="go">${web(p.live)?`<a class="push" href="${esc(p.live)}">Open it live</a>`:''}<a class="push" href="https://github.com/${OWNER}/${encodeURIComponent(p.repo)}">View the code</a></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)open(b.dataset.open)});
function secrets(){show('Five secrets',found.size===5?'You found them all':'Hidden in the cables, the lamps and the radio',SEC.map((s,i)=>{const ok=found.has(s.id),h=hints[s.id]||0;return`<div class="sec ${ok?'ok':''}"><span class="num">${s.digit&&ok?s.digit:ok?'✓':'?'}</span><div><b>${s.name}</b><p>${ok?s.done:h?s.hint.slice(0,h).join(' '):'Not found yet'}</p></div>${ok?s.id==='tape'?`<button class="push" data-act="tape">${Sound.tape?'Normal speed':'Play as tape'}</button>`:s.id==='morse'?'<button class="push" data-act="game">Play</button>':s.id==='vault'?'<button class="push" data-act="vault">Look again</button>':s.id==='night'?`<button class="push" data-act="room">${room==='night'?'Afternoon':'Night'}</button>`:'':h<2?`<button class="push" data-hint="${s.id}">${h?'Tell me':'Hint'}</button>`:''}</div>`}).join(''))}
$('#secBtn').onclick=secrets;
$('#dbody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.hint){hints[b.dataset.hint]=(hints[b.dataset.hint]||0)+1;keep();secrets()}
  const a=b.dataset.act;if(a==='tape'){wakeSound();Sound.setTape(!Sound.tape);secrets()}if(a==='room'){setRoom(room==='night'?'day':'night');secrets()}if(a==='vault')vaultOpen();if(a==='game')game()});
/* a one-button runner starring a small walking character */
function game(){stopGame&&stopGame();show('Keep walking','Tap, click or press space to jump the loading circles','<canvas id="game" width="1280" height="560" tabindex="0" aria-label="Jumping game"></canvas><p class="meta" id="gs">Score 0</p>');
  const c=$('#game'),q=c.getContext('2d');let y=0,v=0,ob=[],sc=0,best=0,sp=430,dead=false,run=true,lt=performance.now(),nx=900,acc=0,raf;const G0=440;
  const jump=e=>{if(e.type==='keydown'&&e.code!=='Space')return;e.preventDefault();if(dead){ob=[];sc=0;sp=430;dead=false;nx=700;return}if(y===0){v=1060;Sound.click()}};c.addEventListener('pointerdown',jump);addEventListener('keydown',jump);c.focus({preventScroll:true});
  const f=t=>{if(!run)return;raf=requestAnimationFrame(f);acc+=Math.min(.05,(t-lt)/1000);lt=t;while(acc>=1/120){acc-=1/120;if(dead)continue;const d=1/120;v-=3100*d;y=Math.max(0,y+v*d);if(y===0&&v<0)v=0;sp+=9*d;sc+=sp*d/60;nx-=sp*d;if(nx<0){ob.push(1340);nx=430+Math.random()*520+sp*.35}ob=ob.map(x=>x-sp*d).filter(x=>x>-60);if(ob.some(x=>Math.abs(x-220)<46&&y<54)){dead=true;Sound.spark();best=Math.max(best,sc|0)}}
    q.fillStyle='#160c06';q.fillRect(0,0,1280,560);q.fillStyle='#51331a';q.fillRect(0,G0,1280,14);q.fillStyle='#ffb84d';q.fillRect(0,G0,220,14);const u=9,s=y?1:[0,1,0,-1][(t/90|0)%4],R=(a,b,w,h,k)=>{q.fillStyle=k;q.fillRect(220+a*u,G0-y+b*u,w*u,h*u)};R(-2,-13,5,2,'#ff6a3d');R(-2,-11,5,4,'#f1c08a');R(1.6,-10,.9,1,'#1c0d04');R(-2,-7,5,4,'#ffe8bd');R(-1.6+s*1.5,-3,1.6,3,'#b9763a');R(1-s*1.5,-3,1.6,3,'#b9763a');
    q.lineWidth=11;for(const x of ob){q.strokeStyle='#51331a';q.beginPath();q.arc(x,G0-34,27,0,7);q.stroke();q.strokeStyle='#ff6a3d';q.beginPath();q.arc(x,G0-34,27,t/170,t/170+2);q.stroke()}
    if(dead){q.fillStyle='#ffe8bd';q.font='600 66px BarlowSC,sans-serif';q.textAlign='center';q.fillText('Still loading. Tap to walk again.',640,210)}$('#gs')&&($('#gs').textContent=`Score ${sc|0}, best ${Math.max(best,sc|0)}`)};raf=requestAnimationFrame(f);
  stopGame=()=>{run=false;cancelAnimationFrame(raf);removeEventListener('keydown',jump)}}
let tq=[],tb=false;function toast(m,ms=3000){if(tq.length&&tq[tq.length-1][0]===m)return;tq.push([m,ms]);if(!tb)nextToast()}
function nextToast(){const n=tq[0],e=$('#toast');if(!n){tb=false;return}tb=true;e.textContent=n[0];e.classList.add('on');setTimeout(()=>{e.classList.remove('on');tq.shift();setTimeout(nextToast,380)},n[1])}

/* ---------- share a patch ---------- */
const nodes=()=>['amp',...TAGS.map(t=>'t:'+t[0]),'tuner',...PROJECTS.map(p=>p.repo)];
$('#shareBtn').onclick=async()=>{const N=nodes(),c=edges().map(r=>[r.A,r.B].map(j=>N.indexOf(j.n).toString(36)+j.j).join('')).join('');if(!c){toast('Plug something in first, then share it.');return}
  const u=location.href.split('#')[0]+'#k-'+c;history.replaceState(null,'','#k-'+c);try{await navigator.clipboard.writeText(u);toast('Link copied. It opens with your cables in place.')}catch(_){show('Share this patch','Copy this link',`<p style="overflow-wrap:anywhere;user-select:all">${esc(u)}</p>`)}};
function restore(){const h=location.hash;if(!/^#k-([0-9a-z]{4})+$/.test(h))return false;const N=nodes();for(const c of h.slice(3).match(/.{4}/g)){const A=jackOf(N[parseInt(c[0],36)],+c[1]),B=jackOf(N[parseInt(c[2],36)],+c[3]);if(!A||!B||used(A)||used(B)||A.n===B.n||joined(A.n,B.n))continue;const r=makeRope(A,B.x,B.y);r.B=B;r.b=B}solve();return ropes.length>0}

/* ---------- drawing ---------- */
const spr=(s,st)=>{const c=document.createElement('canvas');c.width=c.height=s;const q=c.getContext('2d'),r=q.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);st.forEach(([a,b])=>r.addColorStop(a,b));q.fillStyle=r;q.fillRect(0,0,s,s);return c};
const GLOW=spr(256,[[0,'rgba(255,214,140,.85)'],[.12,'rgba(255,184,92,.5)'],[.38,'rgba(255,140,50,.17)'],[.7,'rgba(255,120,30,.04)'],[1,'rgba(255,120,30,0)']]),DOT=spr(64,[[0,'#fffbe6'],[.25,'rgba(255,214,130,.95)'],[.55,'rgba(255,160,60,.35)'],[1,'rgba(255,140,40,0)']]);
const shade=(c,k)=>{const n=parseInt(c.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.round(k<0?v*(1+k):v+(255-v)*k)).join()})`};
const TONE={};for(const c of COL)TONE[c]=[shade(c,-.62),c,shade(c,.5),shade(c,-.3)];
let sp=[],rings=[];
function sparks(x,y){for(let i=0;i<26;i++){const a=Math.random()*6.28,v=90+Math.random()*330;sp.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-130,l:.35+Math.random()*.4,t:0})}}
function ring(j){rings.push({x:j.x,y:j.y,t:0})}
function trace(r,al,ox,oy){let[a,b]=r.at(0,al);g.beginPath();g.moveTo(a+ox,b+oy);for(let i=1;i<r.n-1;i++){const p=r.at(i,al),q=r.at(i+1,al);g.quadraticCurveTo(p[0]+ox,p[1]+oy,i===r.n-2?q[0]+ox:(p[0]+q[0])/2+ox,i===r.n-2?q[1]+oy:(p[1]+q[1])/2+oy)}}
function plugTop(x,y,c,dx,dy){const T=TONE[c];g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(x+3,y+5,16,0,7);g.fill();
  const d=Math.hypot(dx,dy)||1;g.lineCap='round';g.strokeStyle='#17100b';g.lineWidth=13;g.beginPath();g.moveTo(x,y);g.lineTo(x+dx/d*21,y+dy/d*21);g.stroke();g.strokeStyle=T[3];g.lineWidth=9;g.stroke();
  let q=g.createLinearGradient(x-14,y-14,x+14,y+14);q.addColorStop(0,'#fff8e6');q.addColorStop(.5,'#9c9282');q.addColorStop(1,'#4c443a');g.fillStyle=q;g.beginPath();g.arc(x,y,15,0,7);g.fill();
  q=g.createRadialGradient(x-4,y-5,1,x,y,12);q.addColorStop(0,T[2]);q.addColorStop(.55,T[1]);q.addColorStop(1,T[0]);g.fillStyle=q;g.beginPath();g.arc(x,y,11.5,0,7);g.fill()}
function plugSide(x,y,c,a){const T=TONE[c];g.save();g.translate(x,y);g.rotate(a);
  const bar=(x0,w,h,k)=>{const q=g.createLinearGradient(0,-h,0,h);q.addColorStop(0,k[0]);q.addColorStop(.3,k[1]);q.addColorStop(1,k[2]);g.fillStyle=q;g.beginPath();g.roundRect(x0,-h,w,h*2,2.5);g.fill()};
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.roundRect(-22,3,64,14,6);g.fill();
  const M=['#8d8577','#fffaf0','#5a5246'];bar(14,19,3.6,M);bar(33,3,2.4,['#222','#555','#111']);bar(36,7,3.4,M);bar(10,5,8.5,M);bar(-18,29,8,[T[2],T[1],T[0]]);bar(-25,8,5.4,[T[1],T[3],T[0]]);g.restore()}
function draw(al,now,dt){
  g.setTransform(dpr,0,0,dpr,0,-top0*dpr);g.clearRect(0,top0,W,CH);
  const night=room==='night',lo=top0-40,hi=top0+CH+40;
  // string lights
  if(bulbs&&top0<260){const at=p=>[p.px+(p.x-p.px)*al,p.py+(p.y-p.py)*al];
    g.lineCap='round';for(const[ox,oy,c,w]of[[5,9,'rgba(40,15,0,.22)',4],[0,0,night?'#7a4a26':'#1c0f08',3.4]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();bulbs.cord.forEach((p,i)=>{const q=at(p);i?g.lineTo(q[0]+ox,q[1]+oy):g.moveTo(q[0]+ox,q[1]+oy)});g.stroke()}
    for(const b of bulbs.b){const[cx,cy]=at(b.c),[x,y]=at(b),o=b.t;const a=Math.atan2(y-cy,x-cx)-Math.PI/2;
      if(o>.02){const s=night?330:170;g.globalAlpha=Math.min(1,o*(night?1:.6));g.drawImage(GLOW,x-s/2,y+6-s/2,s,s);g.globalAlpha=1}
      g.save();g.translate(cx,cy);g.rotate(a);const L=Math.hypot(x-cx,y-cy);g.fillStyle='#1c0f08';g.fillRect(-1.5,0,3,L-15);let q=g.createLinearGradient(-6,0,6,0);q.addColorStop(0,'#5c4525');q.addColorStop(.4,'#e3c07c');q.addColorStop(1,'#4a3519');g.fillStyle=q;g.beginPath();g.roundRect(-6,L-17,12,13,2);g.fill();
      g.beginPath();g.moveTo(-5,L-5);g.bezierCurveTo(-7,L+3,-13,L+5,-12,L+15);g.bezierCurveTo(-11,L+27,11,L+27,12,L+15);g.bezierCurveTo(13,L+5,7,L+3,5,L-5);g.closePath();q=g.createRadialGradient(-3,L+9,1,0,L+12,15);q.addColorStop(0,`rgba(255,236,190,${.35+o*.6})`);q.addColorStop(1,`rgba(${200+o*55|0},${130+o*30|0},${70-o*20|0},${.42+o*.4})`);g.fillStyle=q;g.fill();g.strokeStyle='rgba(255,240,210,.5)';g.lineWidth=1;g.stroke();
      g.strokeStyle=o>.1?'#fffbe8':'#6b3d1c';g.lineWidth=1.6;g.beginPath();g.moveTo(-4,L);for(let i=0;i<5;i++)g.lineTo(-4+i*2,L+(i%2?16:7));g.stroke();g.restore()}}
  // dust in the window light
  if(!night&&!calm&&top0<620){g.fillStyle='#fff3cf';for(const d of dust){const x=(d.x*W+Math.sin(now*d.s+d.p)*26+now*d.v)%(W+20),y=(d.y*760+Math.cos(now*d.s*.7+d.p)*20);g.globalAlpha=.16+.3*Math.abs(Math.sin(now*.6+d.p));g.fillRect(x,y,d.r,d.r)}g.globalAlpha=1}
  const beat=Sound.now();
  for(const r of ropes){
    let y0=1e9,y1=-1e9;for(let i=0;i<r.n;i+=2){if(r.y[i]<y0)y0=r.y[i];if(r.y[i]>y1)y1=r.y[i]}if(y1<lo||y0>hi+60)continue;
    const T=TONE[r.color];g.globalAlpha=r.fade;g.lineJoin='round';g.lineCap='round';
    g.strokeStyle='rgba(0,0,0,.13)';g.lineWidth=15;trace(r,al,6,12);g.stroke();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=8;trace(r,al,5,9);g.stroke();
    trace(r,al,0,0);g.strokeStyle=T[0];g.lineWidth=9.5;g.stroke();g.strokeStyle=T[1];g.lineWidth=7;g.stroke();
    trace(r,al,1,1.6);g.strokeStyle=T[3];g.lineWidth=2.6;g.globalAlpha=r.fade*.6;g.stroke();trace(r,al,-.9,-1.9);g.strokeStyle=T[2];g.lineWidth=1.7;g.globalAlpha=r.fade*.85;g.stroke();g.globalAlpha=r.fade;
    // the signal travelling down the cable, in time with the beat
    const da=live.get(r.A.n),db=r.B?live.get(r.B.n):undefined;
    if(r.B&&r.mode==='jack'&&da!==undefined&&db!==undefined){const rev=db<da,ph=beat/2-Math.min(da,db)*.5;for(let k=0;k<2;k++){const f=((ph+k*.5)%1+1)%1,s=rev?1-f:f,e=Math.min(1,Math.min(f,1-f)*7);for(let m=0;m<4;m++){const q=s-(rev?-1:1)*m*.022;if(q<0||q>1)continue;const[x,y]=r.point(q,al),z=(m?20-m*4:30);g.globalAlpha=e*(1-m*.24);g.drawImage(DOT,x-z/2,y-z/2,z,z)}}g.globalAlpha=r.fade}
    const a0=r.at(0,al),a1=r.at(2,al),e=r.n-1,z0=r.at(e,al),z1=r.at(e-2,al);plugTop(a0[0],a0[1],r.color,a1[0]-a0[0],a1[1]-a0[1]);
    if(r.mode==='jack')plugTop(z0[0],z0[1],r.color,z1[0]-z0[0],z1[1]-z0[1]);else{const a=Math.atan2(z0[1]-z1[1],z0[0]-z1[0]);if(r===loose){const b=.5+.5*Math.sin(now*3.2),s=96+b*26;g.globalAlpha=.4+b*.4;g.drawImage(GLOW,z0[0]-s/2,z0[1]-s/2,s,s);g.globalAlpha=1}plugSide(z0[0],z0[1],r.color,a)}
    g.globalAlpha=1}
  for(const k of rings){const q=k.t/.35;g.globalAlpha=1-q;g.strokeStyle='#ffd27a';g.lineWidth=3*(1-q)+.5;g.beginPath();g.arc(k.x,k.y,17+q*30,0,7);g.stroke()}g.globalAlpha=1;
  for(const s of sp){g.globalAlpha=1-s.t/s.l;g.strokeStyle=s.t<.12?'#fffbe0':'#ffae3d';g.lineWidth=2;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x-s.vx*.018,s.y-s.vy*.018);g.stroke()}g.globalAlpha=1;
}
const dust=Array.from({length:26},()=>({x:Math.random()*.6+.4,y:Math.random(),s:.2+Math.random()*.4,p:Math.random()*9,v:3+Math.random()*7,r:1.2+Math.random()*1.8}));

/* ---------- lamps, needle, tubes, screens ---------- */
const tubes=[...document.querySelectorAll('.tube b')],needle=$('#needle');let nv=0,na=0,lastNeedle=99,scrI=0,scrT=0;
const scr=[...document.querySelectorAll('[data-scr]')].map(c=>({c,id:c.dataset.scr,q:c.getContext('2d')}));
const io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?vis.add(e.target):vis.delete(e.target)},{rootMargin:'60px'});document.querySelectorAll('.mod').forEach(m=>io.observe(m));
function lamps(dt,now){
  const night=room==='night',pt=performance.now()<party,flick=calm?0:1;
  for(const id in mods){const m=mods[id];let want=0;
    if(id==='amp')want=live.size?.8:night?.35:0;else if(id==='topics')want=TAGS.some(t=>live.has('t:'+t[0]))?.85:0;else if(id==='vault')want=found.has('vault')?.9:morseOn(now)?1:0;else if(id==='contact')want=live.size?.75:night?.4:0;else if(id==='tuner')want=live.has('tuner')?.85:0;
    else if(live.has(id))want=.62+.42*Sound.envAt(P[id].audio)*flick;
    if(pt)want=Math.max(want,.6+.4*Math.sin(now*14+m.seed));
    // an old filament: slow to warm, slower to cool
    const k=id==='vault'?22:want>m.temp?6:2.6;m.temp+=(want-m.temp)*(1-Math.exp(-dt*k));let o=m.temp;if(night&&flick&&o>.1)o*=1-.035*Math.max(0,Math.sin(now*7.3+m.seed)*Math.sin(now*2.9+m.seed*2));
    if(Math.abs(o-m.last)>.012||(o<.012&&m.last>.012)){m.last=o;const v=o<.012?0:o;m.bulb.style.opacity=Math.min(1,v*1.15);m.glow.style.opacity=v*v*(night?.95:.6);m.lamp.style.setProperty('--o',v);if(night)m.shade.style.opacity=(.62-.42*Math.min(1,v)).toFixed(3)}
    const dim=night&&m.temp<.3;if(dim!==m.dim){m.dim=dim;m.el.classList.toggle('dim',dim)}
    if(!night&&m.n){m.shade.style.opacity=0}if(night&&!m.n)m.shade.style.opacity=(.62-.42*Math.min(1,m.temp)).toFixed(3);m.n=night}
  for(const b of bulbs.b){const want=pt?.6+.4*Math.sin(now*12+b.ph):night?.92:live.size?.5:.14;b.t+=(want-b.t)*(1-Math.exp(-dt*(1.4+(b.ph%1)*2)))}
  // the needle has weight too
  const lv=Sound.on?Math.min(1,Math.sqrt(Sound.meter())*1.75):live.size?.34+.22*Sound.envAt('x'):0,t=-46+lv*92;nv+=((t-na)*190-nv*17)*dt;na+=nv*dt;na=Math.max(-50,Math.min(50,na));if(Math.abs(na-lastNeedle)>.15){lastNeedle=na;needle.style.transform=`rotate(${na.toFixed(2)}deg)`;tubes.forEach((b,i)=>b.style.opacity=(live.size?.5+lv*.5:night?.3:.1).toFixed(2))}
}
function paint(s,now){const{c,id,q}=s;if(!c._w)return;const on=live.has(id),k=on?1:.5;if(!on&&c._drawn===1)return;q.setTransform(c._k,0,0,c._k,0,0);q.globalAlpha=1;q.fillStyle='#160c06';q.fillRect(0,0,c._w,c._h);(Screens[id]||Screens.other)(q,c._w,c._h,on?now:3.4,k);q.globalAlpha=1;if(!on){q.fillStyle='rgba(22,12,6,.5)';q.fillRect(0,0,c._w,c._h)}c._drawn=on?2:1}

/* ---------- the loop ---------- */
let prev=0,acc=0,fr=0,slow=0,work=0,boot=true;const stats=window.rackStats={frames:0,work:0,max:0,sim:0};
function frame(ts){
  requestAnimationFrame(frame);const w0=performance.now(),raw=prev?(ts-prev)/1000:.016,dt=Math.min(.05,raw);prev=ts;const now=ts/1000;acc+=dt;
  if(held&&edge&&last){scrollBy(0,edge*dt*900);aim()}
  if(loose&&!held&&!calm&&Math.floor(now/3.4)!==Math.floor((now-dt)/3.4))loose.nudge(1.5,0);
  let moved=false;for(const r of ropes)if(r.mode==='fly'){const t=Math.min(1,(w0-r.f0.t)/400),e=t*t*(3-2*t),b=r.target;r.b={x:r.f0.x+(b.x-r.f0.x)*e,y:r.f0.y+(b.y-r.f0.y)*e-Math.sin(Math.PI*t)*52};r.wake();if(t===1&&Math.hypot(r.hx-b.x,r.hy-b.y)<9){b.res=null;r.hx=b.x;r.hy=b.y;connect(r,b)}}
  while(acc>=DT){acc-=DT;for(const r of ropes)if(r.step())moved=true;if(bulbs.step())moved=true}
  for(const r of ropes)if(r.dying){const q=(w0-r.dying)/420;if(q>0){r.len=Math.max(8,r.len*Math.exp(-dt*9));r.fade=Math.max(0,1-q);r.wake()}}
  if(ropes.some(r=>r.dying&&r.fade<=0)){ropes=ropes.filter(r=>!(r.dying&&r.fade<=0));moved=true}
  for(const s of sp){s.t+=dt;s.vy+=900*dt;s.x+=s.vx*dt;s.y+=s.vy*dt}if(sp.length){sp=sp.filter(s=>s.t<s.l);moved=true}for(const k of rings)k.t+=dt;if(rings.length){rings=rings.filter(k=>k.t<.35);moved=true}
  const w1=performance.now();stats.sim+=w1-w0;
  if(loose){const e=loose.n-1;$('#loose').style.transform=`translate(${loose.x[e]|0}px,${loose.y[e]|0}px)`}
  const alpha=acc/DT,seen=scrollY<stageTop+H;
  if(seen){lamps(dt,now);if(moved||dirty||live.size||loose||top0<620){draw(alpha,now,dt);dirty=false}
    // one small screen per frame keeps every frame light
    const vs=scr.filter(s=>vis.has(s.c.closest('.mod')));if(vs.length){const n=Math.max(1,Math.ceil(vs.length*dt*(calm?2:26)));for(let i=0;i<Math.min(n,3);i++)paint(vs[scrI++%vs.length],now)}}
  const w=performance.now()-w0;stats.frames++;stats.work+=w;if(w>stats.max)stats.max=w;
  // if a device can't keep up, draw the cables a little less finely instead of stuttering
  if(stats.frames>90){if(raw>.0215&&raw<.2)slow++;else slow=Math.max(0,slow-.5);if(slow>70&&quality>.55){quality*=.78;slow=0;layout()}}
}

/* ---------- list, GitHub, start ---------- */
function list(){$('#list').innerHTML=PROJECTS.map(p=>`<div class="li"><div><b>${esc(p.name)}</b><span>${esc(p.lang||'Code')}, updated ${when(p.pushed)}</span></div><p>${esc(p.line)}</p><nav aria-label="${esc(p.name)} links"><button class="push" data-open="${esc(p.repo)}">About</button>${web(p.live)?`<a class="push" href="${esc(p.live)}">Live</a>`:''}<a class="push" href="https://github.com/${OWNER}/${encodeURIComponent(p.repo)}">Code</a></nav></div>`).join('')}
$('#foot').innerHTML=`<li><a href="https://t.me/${TELEGRAM}">Telegram: @${TELEGRAM}</a></li><li><a href="https://github.com/${OWNER}">GitHub: ${OWNER}</a></li>`;
async function github(){ // live data from our own Worker, or straight from GitHub on GitHub Pages; without it the page keeps the built-in copy
  try{const r=await fetch(location.hostname.endsWith('.github.io')?`https://api.github.com/users/${OWNER}/repos?per_page=100&sort=pushed`:'api/projects');if(!r.ok||!/json/.test(r.headers.get('content-type')||''))return;const d=await r.json();if(!Array.isArray(d))return;const add=[];
    for(const x of d){if(x.fork||x.name===OWNER||x.name.endsWith('.github.io'))continue;const p=P[x.name];if(p){p.pushed=x.pushed_at||p.pushed;p.topics=x.topics;p.live=x.homepage||p.live}
      else if(x.topics?.includes('portfolio')||x.topics?.includes('vault')){const k=PROJECTS.length+add.length,v=x.topics.includes('vault'),stem=PROJECTS[k%BASE];const n={repo:x.name,name:x.name.replace(/[-_]+/g,' '),line:(x.description||'A new project').slice(0,60),lang:x.language,tags:TAGS.map(t=>t[0]).filter(t=>x.topics.includes(t)),live:x.homepage,part:stem.part,color:['green','bone','red','steel','mustard','ink'][k%6],span:3,text:x.description||'Read more on GitHub.',facts:[],pushed:x.pushed_at,audio:stem.audio,topics:x.topics};v?vaultNew.push(n):add.push(n)}}
    if(add.length){const before=mods.contact.el;for(const p of add){PROJECTS.push(p);P[p.repo]=p;level[p.repo]=.75;before.insertAdjacentHTML('beforebegin',modHTML(p));const e=before.previousElementSibling;mods[p.repo]={el:e,glow:e.querySelector('.glow'),shade:e.querySelector('.shade'),lamp:e.querySelector('.lamp'),bulb:e.querySelector('.lamp b'),temp:0,last:-1,seed:Math.random()*99};io.observe(e);const c=e.querySelector('canvas');scr.push({c,id:p.repo,q:c.getContext('2d')})}layout();solve()}list()}catch(_){}}
const vaultNew=[];
root.dataset.room=room;list();ui();layout();
if(!restore()){const A=jackOf('amp',matchMedia('(max-width:1020px)').matches?1:0),r=makeRope(A,A.x+40,A.y+120,COL[0]);r.mode='free';r.len=looseLen(r);setLoose(r)}
boot=false;solve();for(const s of scr)paint(s,0);requestAnimationFrame(frame);github();
document.fonts&&document.fonts.ready.then(()=>{layout();if(loose){loose.len=looseLen(loose);loose.wake()}});
const go=()=>Sound.load([...new Set(PROJECTS.flatMap(stems)),'day','night']);document.readyState==='complete'?setTimeout(go,300):addEventListener('load',()=>setTimeout(go,300));
window.rack={jackOf,get ropes(){return ropes},get live(){return[...live.keys()]},found,Sound};
}

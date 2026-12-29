{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d',{alpha:false}),N=P.length+2,SP=10/(N-1),still=matchMedia('(prefers-reduced-motion:reduce)');
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sm=v=>(v=cl(v),v*v*(3-2*v)),rnd=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)},TAU=Math.PI*2;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
// Words
let lang='en';try{lang=localStorage.getItem('sdx-lang')||(navigator.language||'en').slice(0,2)}catch(e){}if(!W[lang])lang='en';
let goal=0,t=0,vel=0,shown=-1,show;const D=$('d'),MAIL='renanesaddek@gmail.com';
document.querySelector('.me').innerHTML=mark(ME,'currentColor','#e8962a')+'<span>sdxrnx</span>';
function words(){const w=W[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 const to=(u,n,c='go')=>`<a class="${c}" href="${u}" target="_blank" rel="noopener">${n}</a>`,say=p=>w.p?w.p[p.id]:[p.line,p.text],name=p=>`<h2 class="n"><i style="background:${p.bg}">${mark(p)}</i><bdi>${p.name}</bdi></h2>`,open_=p=>to(p.live,`<span>${w.open}</span><bdi>${p.name}</bdi>`),pic=(f,n)=>`<img src="shots/${f}.webp" width="1120" height="700" alt="${w.pic} ${n}" loading="lazy" decoding="async">`;
 $('m').innerHTML=`<section class="stop"><h1>Saddek Renane</h1><p class="lead">${w.hi}</p><div class="a"><button class="go" type="button" data-all>${w.all}</button><button type="button" data-go="${N-1}">${w.work}</button></div></section>`+P.map((p,i)=>`<section class="stop">${name(p)}<h3>${say(p)[0]}</h3><p>${say(p)[1]}</p><div class="a">${open_(p)}${w.s[p.id]?`<button type="button" data-story="${i}">${w.story}</button>`:''}${p.repo?to('https://github.com/SaddexRnx/'+p.repo,w.code,''):''}</div><button class="shot" type="button" data-story="${i}">${pic(p.id,p.name)}</button></section>`).join('')+`<section class="stop"><h2>${w.end}</h2><p class="lead">${w.ask}</p><div class="a">${to('https://t.me/Saddex_x','<span>Telegram</span><bdi>@Saddex_x</bdi>')}<a href="mailto:${MAIL}?subject=${encodeURIComponent(w.subject)}"><bdi>${MAIL}</bdi></a>${to('https://github.com/SaddexRnx',w.me,'')}</div></section>`;
 const close=`<button class="x" type="button" data-close aria-label="${w.close}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
 show=i=>{const p=P[i];D.className=p?'one':'';D.setAttribute('aria-label',p?p.name:w.all);D.innerHTML=p?`<div class="top">${name(p)}${close}</div><p class="lead">${say(p)[0]}</p>${pic(p.id,p.name)}${w.s[p.id]?`<div class="story">${w.s[p.id].map((q,j)=>`<div><h3>${w.h[j]}</h3><p>${q}</p></div>`).join('')}</div>`:`<p>${say(p)[1]}</p>`}${(p.more||[]).map(m=>pic(m,p.name)).join('')}<div class="a">${open_(p)}</div>`:`<div class="top"><h2>${w.all}</h2>${close}</div><div class="grid">${P.map((p,i)=>`<button type="button" data-go="${i+1}">${pic(p.id,p.name)}<span class="n"><i style="background:${p.bg}">${mark(p)}</i><bdi>${p.name}</bdi></span><span>${say(p)[0]}</span></button>`).join('')}</div>`;if(!D.open)D.showModal();D.scrollTop=0};
 if(D.open)D.close();$('al').lastChild.textContent=w.all;$('al').ariaLabel=w.all;
 document.querySelectorAll('.city').forEach((e,i)=>e.textContent=w.city[i]);$('nx').children[0].ariaLabel=w.back;
 document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));shown=-1;btn();fit()}
// On a very short phone the picture has no room: it stays in the panel.
const fit=()=>document.querySelectorAll('.shot').forEach(e=>{e.classList.remove('no');e.classList.toggle('no',innerWidth<=700&&e.clientHeight<70)});
const btn=()=>{const w=W[lang],b=$('nx').children;b[0].disabled=goal<=0;b[2].firstChild.textContent=goal<=0?w.first:goal>=N-1?w.again:w.next};
$('lang').onclick=e=>{const l=e.target.dataset.l;if(l){lang=l;try{localStorage.setItem('sdx-lang',l)}catch(e){}words();dirty=1}};
// Light through the day: sky top, middle, horizon, lit sand, shaded sand, ground
const K=[[0,'#9fd0df','#d3e7e1','#ffe2bd','#f5cd9b','#c88f6c','#eebf8a'],[2.5,'#79c0dc','#b8dfe2','#fbeac8','#f6ca88','#cc8a55','#efbb78'],[4.2,'#94c4cd','#efd9b0','#ffc583','#f3ad66','#b56547','#e59d59'],[5.1,'#f3c795','#fab06d','#ff8d4d','#ee8d4b','#93433f','#d47a45'],[6,'#33295f','#8a3f70','#ff8a5e','#c05f5c','#5a2c56','#9c4c58'],[7,'#121641','#27306b','#6a5593','#585290','#2a2a60','#474580'],[8.5,'#0a1032','#152150','#33457f','#414c86','#1c2450','#323c72'],[10,'#0b1236','#1b2759','#54508e','#474c88','#20264f','#373e74']].map(k=>[k[0],...k.slice(1).map(hx)]);
const light=x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const a=K[i],b=K[i+1],f=cl((x-a[0])/(b[0]-a[0]));return a.slice(1).map((c,j)=>mx(c,b[j+1],f))};
// Size
let w,h,dp,ph,U,ST,cx,gT,gy,dpMax=1.75,wT,wB;
function size(){w=innerWidth;h=innerHeight;ph=w<=700;dp=Math.min(devicePixelRatio||1,dpMax);cv.width=w*dp;cv.height=h*dp;U=ph?cl(h/800,.7,1.1)*.62:cl(h/800,.62,1.5);ST=ph?290:470*U;cx=w*(ph?.6:.7);gT=h*(ph?.645:.655);wT=gT+h*.018;wB=h*(ph?.765:.8);gy=h*(ph?.805:.86);
 for(const b of water)b.fit();dirty=1}
// Water: a height field per lake, moved by the wave equation, drawn by a small shader that bends the reflection.
const gc=document.createElement('canvas'),gl=gc.getContext('webgl2',{premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true}),rc=document.createElement('canvas'),rg=rc.getContext('2d');rc.width=768;rc.height=192;
class Water{constructor(a,b){this.a=a;this.b=b}
 fit(){this.w=(this.b-this.a)*ST;this.nx=Math.min(220,Math.round(this.w/6));this.ny=44;const n=this.nx*this.ny;this.h=new Float32Array(n);this.v=new Float32Array(n);if(gl)this.tex=0}
 x0(){return this.a*ST-t*ST+cx}
 seen(){const x=this.x0();return x<w&&x+this.w>0}
 drop(sx,sy,p=1,r=2.2){const X=(sx-this.x0())/this.w*this.nx,Y=(sy-wT)/(wB-wT)*this.ny;if(X<2||Y<1||X>this.nx-2||Y>this.ny-1)return 0;const R=Math.ceil(r*2);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const x=Math.round(X)+i,y=Math.round(Y)+j;if(x>0&&y>0&&x<this.nx-1&&y<this.ny-1)this.h[y*this.nx+x]-=p*Math.exp(-(i*i+j*j)/(r*r))}return 1}
 step(){const{h,v,nx,ny}=this;for(let y=1;y<ny-1;y++)for(let x=1,i=y*nx+1;x<nx-1;x++,i++)v[i]=(v[i]+((h[i-1]+h[i+1]+h[i-nx]+h[i+nx])*.25-h[i])*.42)*.988;for(let i=0;i<h.length;i++)h[i]=(h[i]+v[i])*.9992}}
const sea=new Water(-4.6,-.12),oasis=new Water(2.1,4.05),pool=new Water(6.95,8.42),bay=new Water(9.3,13.6),water=[sea,oasis,pool,bay];
let pr,ul={},rt;
if(gl){const S=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 pr=gl.createProgram();gl.attachShader(pr,S(gl.VERTEX_SHADER,`#version 300 es
 out vec2 u;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);u=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`));
 gl.attachShader(pr,S(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec2 u;out vec4 o;uniform sampler2D R,D;uniform vec2 res,cell;uniform float x0,lw,T,lx,la,night,un;uniform vec3 deep,sky,lc,sand;
 void main(){vec2 px=u*res;vec2 p=vec2((px.x-x0)/lw,u.y);vec2 q=p*2.-1.;float wx=(px.x-x0)/un;
 float e=.10*sin(wx*.013+.7)+.05*sin(wx*.037)+.02*sin(wx*.09+2.);
 float ex=lw/res.y;float qx=max(0.,abs(q.x)-(1.-2.6/ex))*ex/2.6;
 float d=pow(qx,2.2)+pow(abs(q.y*(1.03+e)),2.6)-1.;d+=.012*sin(T*.9+wx*.05);
 float z=5.5/(p.y+.2);float near=.35+p.y*1.1;
 float hL=texture(D,p-vec2(cell.x,0)).r,hR=texture(D,p+vec2(cell.x,0)).r,hU=texture(D,p-vec2(0,cell.y)).r,hD=texture(D,p+vec2(0,cell.y)).r;
 vec2 rip=vec2(hR-hL,hD-hU);
 float a1=wx*.021+z*2.3-T*1.05,a2=-wx*.034+z*3.9-T*1.5,a3=wx*.061+z*6.1-T*2.1,a4=-wx*.013+z*1.4-T*.6;
 vec2 amb=vec2(.5*cos(a1)-.4*cos(a2)+.3*cos(a3),.55*sin(a1)+.4*sin(a2)+.3*sin(a3)+.5*sin(a4))*near;
 vec2 n=amb*.16+rip*1.5;
 vec2 r=vec2(u.x+n.x*7.*un/res.x,1.-clamp(u.y*.62+n.y*.055,0.,.995));
 vec3 ref=texture(R,r).rgb;
 float f=mix(.94,.5,smoothstep(0.,1.,p.y));
 vec3 c=mix(deep,ref,f);
 c+=sky*clamp(rip.y*1.1,-.35,.6)*.6;
 float w=(18.+px.y*.55)*un;float g=exp(-pow((px.x-lx)/w,2.));
 float sp=smoothstep(.45,1.,amb.y/near*.75+rip.y*2.+.12*sin(wx*.2+T));
 c+=lc*sp*(g*la+.05*la);
 float edge=smoothstep(-.17,-.02,d);c=mix(c,mix(sand,sky,.35),edge*.38);
 float foam=smoothstep(.03,.0,abs(d+.045+.02*sin(T*.8+wx*.03)));c=mix(c,sky,foam*mix(.55,.22,night));
 float m=smoothstep(.02,-.02,d);float wet=smoothstep(.42,.0,d)*.3*(1.-m);
 float al=m+wet;o=vec4(c*m+sand*.45*wet,al);}`));
 gl.linkProgram(pr);gl.useProgram(pr);for(const k of['R','D','res','cell','x0','lw','T','lx','la','night','un','deep','sky','lc','sand'])ul[k]=gl.getUniformLocation(pr,k);
 const mk=()=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return x};rt=mk();Water.mk=mk;
 gl.uniform1i(ul.R,0);gl.uniform1i(ul.D,1);gl.bindVertexArray(gl.createVertexArray())}
const v3=(l,c)=>gl.uniform3f(l,c[0]/255,c[1]/255,c[2]/255);
function drawWater(T,L,lx,la,lc,nt){const on=water.filter(b=>b.seen());if(!on.length)return;const H=wB-wT;
 if(!gl){for(const b of on){g.fillStyle=rgb(mx(L[0],L[2],.5));g.beginPath();g.ellipse(b.x0()+b.w/2,wT+H/2,b.w/2,H/2,0,0,TAU);g.fill()}return}
 // take the picture above the shore, for the reflection
 rg.drawImage(cv,0,(wT-H*1.6)*dp,w*dp,H*1.6*dp,0,0,768,192);
 const W2=Math.round(w*dp),H2=Math.round(H*dp);if(gc.width!==W2||gc.height!==H2){gc.width=W2;gc.height=H2}gl.viewport(0,0,W2,H2);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,rt);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,rc);
 gl.uniform2f(ul.res,w,H);gl.uniform1f(ul.T,T);gl.uniform1f(ul.lx,lx);gl.uniform1f(ul.la,la);gl.uniform1f(ul.night,nt);gl.uniform1f(ul.un,Math.max(.75,U));v3(ul.deep,mx(mx(hx('#0f6d78'),L[0],.25),hx('#0a1438'),nt*.8));v3(ul.sky,mx(L[2],[255,255,255],.45));v3(ul.lc,lc);v3(ul.sand,L[5]);
 gl.clearColor(0,0,0,0);
 for(const b of on){if(!b.tex)b.tex=Water.mk();gl.clear(gl.COLOR_BUFFER_BIT);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,b.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,b.nx,b.ny,0,gl.RED,gl.FLOAT,b.h);gl.uniform1f(ul.x0,b.x0());gl.uniform1f(ul.lw,b.w);gl.uniform2f(ul.cell,1/b.nx,1/b.ny);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);g.drawImage(gc,0,wT,w,H)}}
// Land
const mk=(n,s,a,b,x0,gap)=>Array.from({length:n},(_,i)=>({x:x0+i*gap+rnd(i+s)*gap*.5,w:gap*(1.7+rnd(i+s+9)*.9),h:lerp(a,b,rnd(i*3+s))}));
const D1=mk(14,1,70,150,-300,250),D2=mk(18,5,50,120,-1700,270),D3=mk(32,8,22,54,-1500,250);
const peaks=Array.from({length:13},(_,i)=>({x:-1100+i*135+rnd(i)*50,h:90+rnd(i+4)*120,w:170+rnd(i+7)*90}));
function dune(x,y,W,H,a,b){const p=x+W*.56;g.fillStyle=b;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+W*.24,y-H*.08,p-W*.2,y-H*.9,p,y-H);g.bezierCurveTo(p+W*.1,y-H*.62,x+W*.84,y-H*.12,x+W,y);g.fill();
 g.fillStyle=a;g.beginPath();g.moveTo(p,y-H);g.bezierCurveTo(p+W*.1,y-H*.62,x+W*.84,y-H*.12,x+W,y);g.lineTo(p-W*.2,y);g.bezierCurveTo(p+W*.05,y-H*.22,p-W*.11,y-H*.6,p,y-H);g.fill()}
function layer(D,k,y,hz,L){const o=cx-t*ST*k,s=U/(ph?.72:1),A=g.createLinearGradient(0,y-130*s,0,y),B=g.createLinearGradient(0,y-130*s,0,y);A.addColorStop(0,rgb(mx(L[3],L[2],hz)));A.addColorStop(1,rgb(mx(L[3],L[2],cl(hz+.25))));B.addColorStop(0,rgb(mx(L[4],L[2],hz)));B.addColorStop(1,rgb(mx(L[4],L[2],cl(hz+.35))));for(const d of D){const x=o+d.x*s,W=d.w*s;if(x<w&&x+W>0)dune(x,y,W,d.h*s,A,B)}}
function palm(x,y,s,T,L,nt,seed){if(x<-160*s||x>w+160*s)return;const H=(150+rnd(seed)*60)*s,le=(rnd(seed+2)-.5)*70*s,wi=Math.sin(T*.7+seed)*5*s+Math.sin(T*1.9+seed*2)*1.6*s,tx=x+le+wi,ty=y-H;
 const tr=mx(hx('#7a5038'),L[4],.25+nt*.5),gr=mx(hx('#3f7a4c'),L[4],.12+nt*.6),gl2=mx(hx('#7fae58'),L[3],.18+nt*.6);
 g.fillStyle=rgb(tr);g.beginPath();g.moveTo(x-7*s,y);g.quadraticCurveTo(x-2*s,y-H*.55,tx-3.6*s,ty);g.lineTo(tx+3.6*s,ty);g.quadraticCurveTo(x+9*s,y-H*.55,x+8*s,y);g.fill();
 g.strokeStyle=rgb(mx(tr,[0,0,0],.25),.7);g.lineWidth=1.1*s;g.beginPath();for(let i=1;i<12;i++){const f=i/12,b=(1-f)*(1-f),m=2*f*(1-f),q=f*f,px=b*x+m*(x+3*s)+q*tx,py=b*y+m*(y-H*.55)+q*ty,r=lerp(7.5,3.6,f)*s;g.moveTo(px-r,py);g.quadraticCurveTo(px,py+3*s,px+r,py-1*s)}g.stroke();
 for(let i=0;i<12;i++){const a=-Math.PI/2+(i-5.5)*.44+(rnd(seed+i)-.5)*.2,ln=(62+rnd(seed*2+i)*22)*s,sw=Math.sin(T*1.1+i*.8+seed)*.05,ex=tx+Math.cos(a+sw)*ln,ey=ty+Math.sin(a+sw)*ln*.62+ln*.42,mxx=tx+Math.cos(a+sw)*ln*.55,my=ty+Math.sin(a+sw)*ln*.8-ln*.12;
  g.fillStyle=rgb(i%3?gr:gl2);g.beginPath();g.moveTo(tx,ty);const n=9,P1=[],P2=[];for(let j=1;j<=n;j++){const f=j/n,b=(1-f)**2,m=2*f*(1-f),q=f*f,X=b*tx+m*mxx+q*ex,Y=b*ty+m*my+q*ey,dx=2*(1-f)*(mxx-tx)+2*f*(ex-mxx),dy=2*(1-f)*(my-ty)+2*f*(ey-my),l=Math.hypot(dx,dy)||1,r=Math.sin(Math.PI*Math.min(1,f*.86+.1))*11*s;P1.push([X-dy/l*r*.45,Y+dx/l*r*.45-r*.1,X,Y]);P2.push([X+dy/l*r,Y-dx/l*r+r*1.1,X,Y])}
  for(const[a1,b1,c1,d1]of P1){g.lineTo(a1,b1);g.lineTo(lerp(a1,c1,.65),lerp(b1,d1,.65))}g.lineTo(ex,ey);for(const[a1,b1,c1,d1]of P2.reverse()){g.lineTo(lerp(a1,c1,.65),lerp(b1,d1,.65));g.lineTo(a1,b1)}g.fill()}
 g.fillStyle=rgb(mx(hx('#c5702a'),L[4],.2+nt*.55));for(let i=0;i<7;i++){g.beginPath();g.arc(tx+(i-3)*3.2*s,ty+(9+rnd(i+seed)*8)*s,2.9*s,0,TAU);g.fill()}}
function tuft(x,y,s,T,c,sd){if(x<-30||x>w+30)return;g.strokeStyle=c;g.lineWidth=1.7*s;g.lineCap='round';g.beginPath();for(let i=0;i<9;i++){const a=(i-4)*.17,l=(13+rnd(sd+i)*16)*s,q=Math.sin(T*1.5+sd+i*.4)*2.4*s;g.moveTo(x+(i-4)*1.6*s,y);g.quadraticCurveTo(x+(i-4)*2*s+Math.sin(a)*l*.4,y-l*.7,x+Math.sin(a)*l*1.4+q,y-l)}g.stroke()}
// Algiers
const houses=[];for(let r=0;r<5;r++)for(let i=0;i<9-r;i++)houses.push({x:(i-(9-r)/2)*48+rnd(r*9+i)*16+r*8,y:-r*34,w:42+rnd(i+r*7)*20,h:44+rnd(i*2+r*5)*26,k:(i+r)%3,d:rnd(i*5+r)>.82});houses.reverse();
function algiers(L,nt){const s=U*.98,x=.4*ST-t*ST+cx+(ph?20:30*U),y=wT+8;if(x+280*s<0||x-280*s>w)return;const A=mx(hx('#fffdf6'),L[2],.12),B=mx(hx('#c9d6e2'),L[4],.18),C=hx('#2f74b5'),l=mx(L[5],hx('#6f8f5a'),.35);
 g.fillStyle=rgb(l);g.beginPath();g.moveTo(x-330*s,y+6);g.bezierCurveTo(x-200*s,y-20*s,x-150*s,y-150*s,x+10*s,y-168*s);g.bezierCurveTo(x+150*s,y-160*s,x+200*s,y-30*s,x+350*s,y+6);g.fill();
 const mn=x+34*s,my=y-150*s;g.fillStyle=rgb(A);g.fillRect(mn,my-128*s,24*s,150*s);g.fillStyle=rgb(B);g.fillRect(mn+16*s,my-128*s,8*s,150*s);g.fillStyle=rgb(A);g.fillRect(mn-4*s,my-132*s,32*s,7*s);g.fillRect(mn+6*s,my-152*s,12*s,22*s);g.fillStyle=rgb(hx('#3c8a63'));g.beginPath();g.moveTo(mn+4*s,my-152*s);g.lineTo(mn+12*s,my-172*s);g.lineTo(mn+20*s,my-152*s);g.fill();g.fillStyle=rgb(C);for(const q of[-108,-78,-48]){g.beginPath();g.roundRect(mn+5*s,my+q*s,7*s,15*s,[4*s,4*s,0,0]);g.fill()}
 for(const o of houses){const X=x+o.x*s,Y=y+o.y*s-2,W=o.w*s,H=o.h*s;g.fillStyle=rgb(o.k===1?mx(A,hx('#f3d9b1'),.5):A);g.fillRect(X,Y-H,W,H+(o.y?18*s:0));g.fillStyle=rgb(B);g.fillRect(X,Y-H,W*.24,H+(o.y?18*s:0));if(o.d){g.fillStyle=rgb(A);g.beginPath();g.arc(X+W*.55,Y-H,W*.3,Math.PI,0);g.fill()}
  g.fillStyle=rgb(o.k?C:mx(C,hx('#0e2f55'),.5));for(let i=0;i<2;i++){g.beginPath();g.roundRect(X+W*(.36+i*.3),Y-H+13*s,7*s,12*s,[3.5*s,3.5*s,0,0]);g.fill()}if(!o.y){g.beginPath();g.roundRect(X+W*.5,Y-19*s,10*s,19*s,[5*s,5*s,0,0]);g.fill()}}}
function boat(x,y,s,T,lamp,hull){const r=Math.sin(T*.9)*.035;g.save();g.translate(x,y+Math.sin(T*1.2)*1.6*s);g.rotate(r);g.scale(s,s);g.fillStyle=hull;g.beginPath();g.moveTo(-46,-10);g.quadraticCurveTo(-30,8,0,8);g.quadraticCurveTo(34,8,50,-16);g.quadraticCurveTo(20,-6,-46,-10);g.fill();g.fillRect(-3,-82,3,76);g.fillStyle=lamp?'#cfd3ef':'#fffaf0';g.beginPath();g.moveTo(3,-84);g.quadraticCurveTo(44,-52,42,-16);g.quadraticCurveTo(20,-10,3,-13);g.fill();g.beginPath();g.moveTo(-7,-76);g.quadraticCurveTo(-26,-40,-34,-14);g.lineTo(-7,-14);g.fill();if(lamp){g.fillStyle='#ffd27a';g.beginPath();g.arc(44,-20,3.4,0,TAU);g.fill()}g.restore()}
// Doha
const tow=[[-560,48,150,0],[-500,42,220,1],[-446,56,120,2],[-380,50,280,3],[-318,44,190,0],[-262,58,330,4],[-190,46,230,2],[-136,60,170,1],[-64,54,372,5],[4,46,250,3],[60,62,196,0],[134,48,300,4],[196,56,216,2],[262,46,270,1],[318,64,150,0],[394,52,240,3],[458,60,176,2],[530,50,120,0]];
function doha(T,L){const s=U*.94,x=10.3*ST-t*ST+cx-(ph?50:120*U),y=wT+5;if(x-620*s>w)return;const G=g.createRadialGradient(x,y,10,x,y,560*s);G.addColorStop(0,'rgba(255,190,120,.34)');G.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=G;g.fillRect(x-560*s,y-560*s,1120*s,560*s);
 tow.forEach(([a,W,H,k],i)=>{const X=x+a*s,w1=W*s,h1=H*s,Y=y-h1;if(X>w||X+w1<0)return;g.fillStyle=rgb(mx([[38,42,100],[52,54,122],[29,33,82]][i%3],L[2],.1));g.beginPath();
  if(k===1){g.moveTo(X,y);g.lineTo(X,Y+20*s);g.quadraticCurveTo(X+w1/2,Y-26*s,X+w1,Y+20*s);g.lineTo(X+w1,y)}else if(k===2){g.moveTo(X,y);g.lineTo(X,Y+34*s);g.lineTo(X+w1,Y);g.lineTo(X+w1,y)}else if(k===3){g.moveTo(X,y);g.bezierCurveTo(X+w1*.28,y-h1*.4,X-w1*.1,Y+h1*.2,X+w1*.2,Y);g.lineTo(X+w1*.8,Y);g.bezierCurveTo(X+w1*1.1,Y+h1*.2,X+w1*.72,y-h1*.4,X+w1,y)}else if(k===4){g.moveTo(X,y);g.lineTo(X+w1*.08,Y+h1*.2);g.lineTo(X+w1*.5,Y);g.lineTo(X+w1*.92,Y+h1*.2);g.lineTo(X+w1,y)}else if(k===5){g.moveTo(X,y);g.lineTo(X,Y+44*s);g.bezierCurveTo(X,Y+4*s,X+w1*.4,Y-6*s,X+w1*.5,Y-52*s);g.bezierCurveTo(X+w1*.6,Y-6*s,X+w1,Y+4*s,X+w1,Y+44*s);g.lineTo(X+w1,y)}else g.rect(X,Y,w1,h1);g.fill();
  const c=Math.floor((W-14)/9),r=Math.floor((H-58)/12);for(let j=0;j<r;j++)for(let q=0;q<c;q++){const n=rnd(i*97+j*13+q*7);if(n<.46)continue;const tw=n>.965?.5+.5*Math.sin(T*1.6+n*900):1;g.fillStyle=n>.9?`rgba(160,214,255,${.9*tw})`:`rgba(255,${206+n*30|0},138,${(.45+n*.5)*tw})`;g.fillRect(X+(9+q*9)*s,Y+(52+j*12)*s,4.6*s,6*s)}
  if(k===5||k===4){g.fillStyle=`rgba(255,96,80,${.4+.6*Math.max(0,Math.sin(T*2+i))})`;g.beginPath();g.arc(X+w1/2,Y-(k===5?53:1)*s,2.6*s,0,TAU);g.fill()}});
 g.fillStyle='#1b2050';g.fillRect(x-640*s,y-9*s,1500*s,9*s);for(let i=0;i<40;i++){g.fillStyle='rgba(255,214,150,.95)';g.beginPath();g.arc(x+(i*36-630)*s,y-12*s,1.8*s,0,TAU);g.fill()}}
// Camels
const taper=(x1,y1,r1,x2,y2,r2)=>{const d=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/d,ny=(x2-x1)/d,a=Math.atan2(ny,nx);g.beginPath();g.arc(x1,y1,r1,a,a+Math.PI);g.arc(x2,y2,r2,a+Math.PI,a+TAU);g.closePath();g.fill()};
const SG=56.5,HT=114,HD=36,ro=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
function leg(hx_,hy,fx,fy,bend,c,c2,hind){let dx=fx-hx_,dy=fy-hy,d=Math.hypot(dx,dy);const mxl=SG*2-.6;if(d>mxl){fx=hx_+dx/d*mxl;fy=hy+dy/d*mxl;dx=fx-hx_;dy=fy-hy;d=mxl}const m=Math.sqrt(Math.max(0,SG*SG-d*d/4)),kx=(hx_+fx)/2+dy/d*m*bend,ky=Math.min((hy+fy)/2-dx/d*m*bend,-7);
 g.fillStyle=c;taper(hx_,hy,hind?19:15,kx,ky,7.6);taper(kx,ky,7.4,fx,fy-6,5.2);g.fillStyle=c2;g.beginPath();g.ellipse(fx+3,fy-3.6,10.5,4.6,0,0,TAU);g.fill()}
function camel(c,T,L,nt,fire){const k=c.k,kF=sm(k/.62),kB=sm((k-.34)/.66),bob=Math.sin(c.ph*TAU*2)*2.6*c.wk,br=Math.sin(T*(k>.9?1.15:1.7)+c.i)*(k>.9?1.5:.7),hF=lerp(HT,HD,kF)+bob,hB=lerp(HT,HD,kB)+bob*.6+br*.4,an=Math.atan2(hB-hF,94),my=-(hF+hB)/2;
 const base=mx(hx(['#d49a5c','#b97c48','#e0b27a'][c.i]),L[5],.12),amb=mx(L[4],hx('#26295c'),.5*nt),col=mx(mx(base,amb,nt*.52+(1-nt)*.04),[255,150,80],fire*[.2,.09,.05][c.i]),dk=mx(col,mx(L[4],[40,22,40],.5),.42),li=mx(col,mx(L[2],[255,240,214],.4),.42*(1-nt*.55));
 g.save();g.translate(c.x,c.y);
 g.fillStyle=rgb(mx(L[4],[20,10,40],.4),.34-.1*nt);g.beginPath();g.ellipse(-20*c.s*c.dr,1,lerp(98,122,k)*c.s,lerp(8,11,k)*c.s,0,0,TAU);g.fill();
 g.scale(c.s*c.fl,c.s);
 const foot=(p,side)=>{const D=132,st=.62;p=((p%1)+1)%1;let X,Y=0;if(p<st)X=lerp(D*st/2,-D*st/2,p/st);else{const u=(p-st)/(1-st);X=lerp(-D*st/2,D*st/2,sm(u));Y=-20*Math.sin(Math.PI*u)}return[X*c.wk,Y*c.wk]};
 const F=ro(47,0,an),B=ro(-47,0,an),dL=(far)=>{const o=far?.5:0,a=foot(c.ph+o),b=foot(c.ph+o+.12),cc=rgb(far?dk:col),c2=rgb(mx(far?dk:col,[30,16,30],.35));
  leg(B[0]-2+(far?7:0),my+B[1]+4,lerp(-54+(far?22:0)+a[0],B[0]+15,kB),lerp(a[1],-4,kB),-1,cc,c2,1);leg(F[0]+(far?6:0),my+F[1]+4,lerp(45+(far?17:0)+b[0],F[0]-13,kF),lerp(b[1],-4,kF),1,cc,c2,0)};
 dL(1);
 g.save();g.translate(0,my);g.rotate(an);
 // tail
 const tq=Math.sin(T*1.6+c.i*2)*7+Math.sin(T*4.1+c.i)*2*c.wk;g.strokeStyle=rgb(dk);g.lineCap='round';g.lineWidth=5;g.beginPath();g.moveTo(-76,-32);g.quadraticCurveTo(-93,-18,-88+tq*.6,lerp(20,14,k));g.stroke();g.fillStyle=rgb(mx(dk,[40,20,30],.4));g.beginPath();g.ellipse(-88+tq*.6,lerp(26,19,k),4.4,9,.1,0,TAU);g.fill();
 const G=g.createLinearGradient(20,-104,-14,16);G.addColorStop(0,rgb(li));G.addColorStop(.45,rgb(col));G.addColorStop(1,rgb(dk));
 // neck
 const lo=c.lo,sl=c.sl,wv=Math.sin(c.ph*TAU*2+.6)*4*c.wk+Math.sin(T*.6+c.i)*2,pp=(a,b,d)=>[lerp(lerp(a[0],b[0],lo),d[0],sl),lerp(lerp(a[1],b[1],lo),d[1],sl)];
 const p0=[56,-34],p1=pp([98,-2],[96,4],[88,6]),p2=pp([104+wv*.4,-68],[118,38],[112,26]),p3=pp([112+wv,-122+wv*.3],[128,80+wv*.2],[146,17+br*.4]);
 const Lf=[],Rt=[];for(let i=0;i<=16;i++){const f=i/16,e=1-f,X=e*e*e*p0[0]+3*e*e*f*p1[0]+3*e*f*f*p2[0]+f*f*f*p3[0],Y=e*e*e*p0[1]+3*e*e*f*p1[1]+3*e*f*f*p2[1]+f*f*f*p3[1],dx=3*e*e*(p1[0]-p0[0])+6*e*f*(p2[0]-p1[0])+3*f*f*(p3[0]-p2[0]),dy=3*e*e*(p1[1]-p0[1])+6*e*f*(p2[1]-p1[1])+3*f*f*(p3[1]-p2[1]),l=Math.hypot(dx,dy)||1,r=lerp(25,10,Math.pow(f,.7));Lf.push([X-dy/l*r,Y+dx/l*r]);Rt.push([X+dy/l*r,Y-dx/l*r])}
 g.fillStyle=G;g.beginPath();g.moveTo(...Lf[0]);for(const q of Lf)g.lineTo(...q);for(const q of Rt.reverse())g.lineTo(...q);g.fill();
 // head
 const ha=lerp(lerp(.12+Math.sin(T*.5+c.i*2)*.07+wv*.01,1.0,lo),.1,sl);g.save();g.translate(p3[0],p3[1]);g.rotate(ha);g.scale(1.06,1.06);
 g.fillStyle=rgb(dk);g.beginPath();g.ellipse(-7,-13,3.6,8,-.5+Math.max(0,Math.sin(T*.9+c.i*3)-.94)*6,0,TAU);g.fill();
 g.fillStyle=rgb(col);g.beginPath();g.moveTo(-11,2);g.bezierCurveTo(-13,-13,2,-17,13,-13);g.bezierCurveTo(24,-11,36,-8,42,-3);g.bezierCurveTo(47,1,46,8,41,9);g.bezierCurveTo(34,13,26,9,20,11);g.bezierCurveTo(8,16,-8,14,-11,2);g.fill();
 g.fillStyle=rgb(li,.65);g.beginPath();g.moveTo(-6,-9);g.bezierCurveTo(2,-16,12,-13,20,-10);g.bezierCurveTo(12,-10,2,-9,-6,-9);g.fill();
 g.strokeStyle=rgb(mx(dk,[30,12,24],.5));g.lineWidth=1.6;g.beginPath();g.moveTo(43,5);g.quadraticCurveTo(34,6.5+Math.sin(T*3.3+c.i)*.7*(1-c.wk)*(1-sl),26,5);g.stroke();g.beginPath();g.moveTo(39,-1.5);g.lineTo(42,-.4);g.stroke();
 const cz=sl>.75||Math.sin(T*.8+c.i*4)>.985;g.beginPath();if(cz){g.lineWidth=1.8;g.arc(13,-5.5,3.6,.15,Math.PI-.15);g.stroke()}else{g.fillStyle='#22101c';g.ellipse(13,-5,3,3.4,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(14,-6.1,.95,0,TAU);g.fill();g.beginPath();g.moveTo(9,-8);g.quadraticCurveTo(13,-10.6,17.4,-7.6);g.stroke()}
 g.strokeStyle=c.b[0];g.lineWidth=2.4;g.beginPath();g.moveTo(24,-10);g.lineTo(24,9.5);g.moveTo(24,-1);g.lineTo(-10,-1);g.stroke();g.restore();
 // body
 g.fillStyle=G;g.beginPath();g.moveTo(-77,-6);g.bezierCurveTo(-90,-28,-78,-56,-52,-60);g.bezierCurveTo(-36,-63,-30,-98,-4,-101-br*.6);g.bezierCurveTo(20,-101,24,-68,42,-61);g.bezierCurveTo(62,-56,80,-40,76,-16);g.bezierCurveTo(72,8,48,17,26,13+br);g.bezierCurveTo(4,10+br,-18,2,-38,0);g.bezierCurveTo(-54,8,-70,6,-77,-6);g.fill();
 g.restore();dL(0);
 g.save();g.translate(0,my);g.rotate(an);
 // blanket
 if(c.i<2){const n=nt*.55,q=z=>rgb(mx(hx(z),amb,n));g.save();g.beginPath();g.moveTo(-40,-64);g.bezierCurveTo(-30,-74,-26,-103,-4,-104-br*.6);g.bezierCurveTo(22,-104,24,-72,38,-64);g.lineTo(36,-20);g.quadraticCurveTo(-2,-12,-38,-20);g.closePath();g.fillStyle=q(c.b[0]);g.fill();g.clip();g.fillStyle=q(c.b[1]);g.fillRect(-50,-34,100,4);g.fillRect(-50,-62,100,3);g.beginPath();for(let i=-6;i<6;i++){g.moveTo(i*9,-38);g.lineTo(i*9+4.5,-55);g.lineTo(i*9+9,-38)}g.fill();g.fillStyle=q(c.b[2]);g.beginPath();for(let i=-6;i<6;i++){g.moveTo(i*9+2,-38);g.lineTo(i*9+4.5,-47);g.lineTo(i*9+7,-38)}g.fill();g.fillRect(-50,-28,100,3);g.restore();
  g.strokeStyle=q(c.b[1]);g.lineWidth=2.2;g.beginPath();for(let i=0;i<9;i++){const X=-36+i*9,sw=Math.sin(T*2.2+i*.5+c.ph*12)*(1+c.wk*3);g.moveTo(X,-18+Math.sin(i/8*Math.PI)*3);g.lineTo(X+sw,-6+Math.sin(i/8*Math.PI)*3)}g.stroke();
  g.fillStyle=q('#6b3d26');g.beginPath();g.roundRect(-26,-111-br*.6,42,12,6);g.fill();g.fillStyle=q(c.b[2]);g.beginPath();g.roundRect(-20,-118-br*.6,30,9,4.5);g.fill()}
 const ln=nt>.5?`rgba(190,205,255,${.32*nt})`:`rgba(255,240,205,.4)`;g.strokeStyle=ln;g.lineWidth=2;g.beginPath();g.moveTo(42,-60);g.bezierCurveTo(56,-57,70,-50,75,-34);g.stroke();
 g.restore();
 // where the rope ties
 const hd=ro(p3[0]+22,p3[1]+8,an+0);c.hd=[c.x+hd[0]*c.s*c.fl,c.y+(my+hd[1])*c.s];const sd=ro(-34,-60,an);c.sd=[c.x+sd[0]*c.s*c.fl,c.y+(my+sd[1])*c.s];
 g.restore()}
const herd=[0,1,2].map(i=>({i,k:0,ph:i*.31,wk:0,lo:0,sl:0,fl:1,dr:1,b:[['#b5322b','#fff1d2','#e9a72f'],['#24528f','#fff1d2','#d9542f'],['#c4452e','#fff1d2','#e9a72f']][i]}));
// Small life
const birds=Array.from({length:15},(_,i)=>{const f=i<9?0:1,q=f?i-9:i,sd=q%2?1:-1,r=Math.ceil(q/2);return{f,ox:-r*(26+f*4),oy:sd*r*9+rnd(i)*5,p:rnd(i)*6,s:(f?.62:.85)+rnd(i+3)*.2}}),flock=[{x:.52,y:.2,v:16},{x:.95,y:.31,v:11}];
function drawBirds(T,dt,L,day){for(let f=0;f<2;f++){const F=flock[f];F.x+=(F.v+rush*150)*dt/w;if(F.x>1.35){F.x=-.3;F.y=.14+rnd(T)*.24}}if(day<.03)return;g.strokeStyle=rgb(mx(hx('#3a2430'),L[0],.18),day);g.lineCap='round';g.lineJoin='round';for(const b of birds){const F=flock[b.f],x=F.x*w+b.ox*U+Math.sin(T*.7+b.p)*4,y=(ph?.36+F.y*.42:F.y)*h+b.oy*U+Math.sin(T*.9+b.p)*5-Math.abs(rush)*8,gd=Math.sin(T*.55+b.p+b.f)>.35-rush?1:.18,fl=Math.sin(T*(7.5+rush*5)+b.p*2)*gd,s=b.s*(ph?8:11)*Math.max(.8,U);g.lineWidth=s*.19;g.beginPath();g.moveTo(x-s,y-fl*s*.62-s*.05);g.quadraticCurveTo(x-s*.5,y-fl*s*.5-s*.32,x,y);g.quadraticCurveTo(x+s*.5,y-fl*s*.5-s*.32,x+s,y-fl*s*.62-s*.05);g.stroke()}}
const flam=[[2.5,.42,1],[2.63,.6,-1],[2.76,.36,1],[3.46,.5,-1],[3.6,.66,1]].map(([x,y,d],i)=>({x,y,d,i,n:0}));
function flamingo(f,T,L){const x=f.x*ST-t*ST+cx,y=lerp(wT,wB,f.y);if(x<-60||x>w+60)return;const s=U*(.62+f.y*.4)*(ph?1.25:1),cy=(T*.16+f.i*.37)%1,dip=sm((cy-.55)/.1)*(1-sm((cy-.85)/.1));if(dip>.96&&T>f.n){f.n=T+.8+rnd(T)*.7;oasis.drop(x+26*s*f.d,y,.55,1.7)}
 const one=(al,fy)=>{g.save();g.translate(x,y);g.scale(s*f.d,s*fy);g.globalAlpha=al;g.strokeStyle='#e8788b';g.lineWidth=1.9;g.lineCap='round';g.beginPath();g.moveTo(-2,-34);g.lineTo(-3,0);g.moveTo(3,-34);g.lineTo(5,-17);g.lineTo(3,0);g.stroke();const bx=lerp(20,26,dip),by=lerp(-84,-3,dip);g.lineWidth=4.6;g.strokeStyle='#ff9aa8';g.beginPath();g.moveTo(11,-45);g.bezierCurveTo(lerp(32,30,dip),lerp(-46,-58,dip),lerp(2,34,dip),lerp(-74,-40,dip),bx-4,by);g.stroke();g.fillStyle='#ff9aa8';g.beginPath();g.ellipse(-1,-43,16,9.5,-.18,0,TAU);g.fill();g.fillStyle='#f0687f';g.beginPath();g.moveTo(-18,-38);g.quadraticCurveTo(-6,-54,9,-45);g.quadraticCurveTo(-3,-36,-18,-38);g.fill();g.fillStyle='#ffb0ba';g.beginPath();g.arc(bx,by,4.4,0,TAU);g.fill();g.strokeStyle='#33202a';g.lineWidth=3;g.beginPath();g.moveTo(bx+4,by+1);g.quadraticCurveTo(bx+9,by+2,bx+8,by+7);g.stroke();g.restore()};one(.26,-.8);one(1,1)}
const stars=Array.from({length:190},(_,i)=>[rnd(i),Math.pow(rnd(i+200),1.3),.5+rnd(i+400)*1.25,rnd(i+600)*9]);let shoot=0,sx0=.3,sy0=.1,nxS=4,fish=null,nxF=2,rush=0;
const sand=[],prints=[],sparks=[];let logo;
function tent(T,L){const x=8.56*ST-t*ST+cx,y=wT+30*U,s=U*1.02;if(x<-220*s||x>w+220*s)return;g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#1c1838';g.beginPath();g.moveTo(-128,2);g.quadraticCurveTo(-84,-44,-46,-78);g.quadraticCurveTo(0,-60,42,-82);g.quadraticCurveTo(84,-46,130,2);g.fill();const G=g.createLinearGradient(0,-60,0,0);G.addColorStop(0,'#ffb45e');G.addColorStop(1,'#e8702f');g.globalAlpha=.88+Math.sin(T*5)*.04;g.fillStyle=G;g.beginPath();g.moveTo(-34,2);g.quadraticCurveTo(-24,-36,0,-58);g.quadraticCurveTo(24,-36,34,2);g.fill();g.globalAlpha=1;g.strokeStyle='#8f3440';g.lineWidth=4;g.beginPath();g.moveTo(-88,-34);g.quadraticCurveTo(-60,-32,-41,-10);g.moveTo(88,-36);g.quadraticCurveTo(60,-32,41,-10);g.stroke();g.strokeStyle='#d9b27c';g.lineWidth=1.4;g.beginPath();g.moveTo(-46,-78);g.lineTo(-160,4);g.moveTo(42,-82);g.lineTo(164,4);g.stroke();g.restore()}
function fire(x,y,s,T,a){if(a<.02)return;const f=1+Math.sin(T*9)*.05+Math.sin(T*15.3)*.04,G=g.createRadialGradient(x,y-18*s,2,x,y-18*s,250*s*f);G.addColorStop(0,`rgba(255,160,70,${.5*a})`);G.addColorStop(.35,`rgba(255,120,50,${.17*a})`);G.addColorStop(1,'rgba(255,110,50,0)');g.globalCompositeOperation='lighter';g.save();g.translate(0,(y-18*s)*.42);g.scale(1,.58);g.fillStyle=G;g.fillRect(x-250*s*f,y-270*s*f,500*s*f,510*s*f);g.restore();g.globalCompositeOperation='source-over';
 g.strokeStyle='#2a1826';g.lineWidth=7*s;g.lineCap='round';g.beginPath();g.moveTo(x-19*s,y);g.lineTo(x+16*s,y-8*s);g.moveTo(x+19*s,y);g.lineTo(x-15*s,y-8*s);g.stroke();
 [[1,'#ff6a2b',15],[.7,'#ffa336',11],[.42,'#ffe9a8',7]].forEach(([q,c,r],i)=>{const H=54*s*q*a*(1+Math.sin(T*(8+i*2)+i)*.12),b=Math.sin(T*(5+i)+i*2)*6*s*q;r*=s*Math.sqrt(a);g.fillStyle=c;g.beginPath();g.moveTo(x-r,y-6*s);g.bezierCurveTo(x-r*1.3,y-H*.5,x-r*.1+b*.3,y-H*.55,x+b,y-6*s-H);g.bezierCurveTo(x+r*.3+b*.5,y-H*.62,x+r*1.35,y-H*.42,x+r,y-6*s);g.quadraticCurveTo(x,y,x-r,y-6*s);g.fill()});
 if(Math.random()<.22*a)sparks.push({x:x+(Math.random()-.5)*14*s,y:y-34*s,vx:(Math.random()-.4)*18,vy:-40-Math.random()*46,l:1})}
let stay=0,last=0,acc=0,T=0,dirty=1,slow=0,lit=0,drag=null;
function frame(now){requestAnimationFrame(frame);let dt=Math.min(.05,(now-last)/1000||.016);last=now;const RM=still.matches;if(document.hidden||RM&&!dirty)return;dirty=0;draw(dt,RM)}
function draw(dt,RM){
 if(!RM)T+=dt;
 // travel: the caravan has to stand up before it walks
 const up=1-Math.max(...herd.map(c=>c.k)),pT=t;if(RM){t=goal*SP;vel=0}else if(drag){t+=(cl(drag.t,-.15,10.15)-t)*Math.min(1,dt*14);vel=0}else{const d=goal*SP-t,far=Math.max(1,Math.abs(d)*.95),mxv=.62*far*sm(up*1.5),wa=cl(d*2.3,-mxv,mxv);vel+=cl(wa-vel,-1.5*far*dt,1.5*far*dt);if(Math.abs(d)<.0008&&Math.abs(vel)<.004){t=goal*SP;vel=0}else t+=vel*dt}
 const dx=(t-pT)*ST,sp=Math.abs(dx)/Math.max(dt,.001),mv=!RM&&(sp>6||Math.abs(goal*SP-t)>.03);rush+=((Math.abs(goal*SP-t)>.3&&!drag?1:0)-rush)*Math.min(1,dt*2);
 const vis=Math.abs(goal*SP-t)<.42*SP?goal:-1;if(vis!==shown){shown=vis;[...$('m').children].forEach((s,i)=>{s.classList.toggle('on',i===vis);s.classList.toggle('past',i<goal);s.inert=i!==vis})}
 const nt=sm((t-5.9)/1.1),day=1-sm((t-5.4)/.9),dark=t>5.55;document.body.style.setProperty('--t',dark?'#fff8ec':'#240e1a');document.body.style.setProperty('--b',dark?'#2a2458':'#fff6e6');document.body.classList.toggle('night',t>6.3);$('orb').style.insetInlineStart=cl(t/10)*100+'%';
 const L=light(t);g.setTransform(dp,0,0,dp,0,0);
 // sky
 let G=g.createLinearGradient(0,0,0,gT+20);G.addColorStop(0,rgb(L[0]));G.addColorStop(.58,rgb(L[1]));G.addColorStop(1,rgb(L[2]));g.fillStyle=G;g.fillRect(0,0,w,gT+24);
 if(nt>.01){g.fillStyle='#fff';for(const[a,b,r,p]of stars){const y=b*gT*.96;g.globalAlpha=nt*(.4+.6*Math.abs(Math.sin(T*.6+p)))*(1-b*.55);g.beginPath();g.arc((a*w*1.1-t*9+w)%w,y,r*(ph?.8:1),0,TAU);g.fill()}g.globalAlpha=1;
  if(T>nxS){shoot=1;sx0=.35+Math.random()*.5;sy0=.06+Math.random()*.2;nxS=T+6+Math.random()*7}if(shoot>0){const q=1-shoot,x=sx0*w+q*230,y=sy0*h+q*88;G=g.createLinearGradient(x-120,y-46,x,y);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(1,`rgba(255,255,255,${nt*Math.sin(Math.PI*q)})`);g.strokeStyle=G;g.lineWidth=2;g.beginPath();g.moveTo(x-120,y-46);g.lineTo(x,y);g.stroke();shoot-=dt*1.25}}
 // sun, then moon
 const sx=w*(ph?.76:lerp(.72,.8,t/6)),sy=lerp(h*(ph?.42:.2),gT+60*U,Math.pow(cl(t/6.35),ph?2.6:1.7)),sr=(ph?31:50*U)*(1+.4*sm(t/6));
 if(t<6.6){const sc=mx(hx('#fff6d8'),hx('#ffd08a'),cl(t/5.5)),q=g.createRadialGradient(sx,sy,sr*.6,sx,sy,sr*6.5);q.addColorStop(0,rgb(mx(sc,[255,170,90],.2),.62));q.addColorStop(.3,rgb(sc,.2));q.addColorStop(1,rgb(sc,0));g.fillStyle=q;g.fillRect(0,0,w,gT+24);g.fillStyle=rgb(sc);g.beginPath();g.arc(sx,sy,sr,0,TAU);g.fill()}
 const mr=(ph?25:38*U),mx_=w*(ph?.78:.83)-t*4,my_=lerp(gT+60,h*(ph?(h<740?.5:.43):.2),sm((t-6.1)/1.3));
 if(t>6.1){const q=g.createRadialGradient(mx_,my_,mr*.5,mx_,my_,mr*6);q.addColorStop(0,'rgba(220,226,255,.36)');q.addColorStop(1,'rgba(200,210,255,0)');g.fillStyle=q;g.fillRect(0,0,w,gT+24);g.fillStyle='#fff6dc';g.beginPath();g.save();g.rect(0,0,w,h);g.arc(mx_-mr*.46,my_-mr*.2,mr*.88,0,TAU);g.clip('evenodd');g.beginPath();g.arc(mx_,my_,mr,0,TAU);g.fill();g.restore()}
 // thin clouds
 for(let i=0;i<5;i++){const x=((rnd(i+31)*1.4*w-t*26*U+T*(3+i)+w*3)%(w*1.5))-w*.25,y=h*(.07+rnd(i+37)*.3)+(ph?h*.22:0),W=(130+rnd(i)*170)*U;g.fillStyle=rgb(mx(L[2],[255,255,255],.5*day),(.38*day+.1));g.beginPath();g.ellipse(x,y,W,6*U,0,0,TAU);g.ellipse(x+W*.25,y-6*U,W*.52,6.5*U,0,0,TAU);g.fill()}
 drawBirds(T,RM?0:dt,L,day);
 // Atlas, then dunes
 const a0=1-sm((t-3)/3);if(a0>0){const o=cx-t*ST*.17,s=U/(ph?.72:1),c1=rgb(mx(hx('#8d7fa0'),L[2],.44)),c2=rgb(mx(hx('#6f6489'),L[2],.36));for(const p of peaks){const x=o+p.x*s,y=gT+8;g.fillStyle=c2;g.beginPath();g.moveTo(x-p.w*s,y);g.lineTo(x-p.w*.35*s,y-p.h*.62*s);g.lineTo(x,y-p.h*s);g.lineTo(x+p.w*.4*s,y-p.h*.5*s);g.lineTo(x+p.w*s,y);g.fill();g.fillStyle=c1;g.beginPath();g.moveTo(x,y-p.h*s);g.lineTo(x+p.w*.4*s,y-p.h*.5*s);g.lineTo(x+p.w*s,y);g.lineTo(x+p.w*.1*s,y);g.lineTo(x+p.w*.14*s,y-p.h*.45*s);g.fill()}}
 layer(D1,.17,gT+8,.56,L);layer(D2,.34,gT+10,.34,L);layer(D3,.62,gT+13,.12,L);
 // ground
 G=g.createLinearGradient(0,gT,0,h);G.addColorStop(0,rgb(mx(L[5],L[2],.3)));G.addColorStop(.35,rgb(L[5]));G.addColorStop(1,rgb(mx(L[5],L[4],.5)));g.fillStyle=G;g.beginPath();g.moveTo(0,h);const o=t*ST-cx;for(let x=0;x<=w+20;x+=20)g.lineTo(x,gT+8+Math.sin((x+o)*.006)*3.4+Math.sin((x+o)*.017)*1.6);g.lineTo(w,h);g.fill();
 g.strokeStyle=rgb(L[4],.16);g.lineWidth=1.3;for(let r=0;r<7;r++){const y=lerp(wB+4,h,r/7+.02);g.beginPath();for(let x=-20;x<=w+20;x+=16){const y1=y+Math.sin((x+o)*.011+r*1.7)*5+Math.sin((x+o)*.029+r)*2;x<0?g.moveTo(x,y1):g.lineTo(x,y1)}g.stroke()}
 // behind the water
 algiers(L,nt);doha(T,L);
 const bk=[[2.12,.52],[2.27,.68],[2.42,.5],[3.02,.8],[3.2,.98],[3.31,.72],[3.88,.62],[4.04,.76],[4.17,.55],[7.0,.55],[7.14,.72],[7.7,.8],[7.84,1],[8.3,.84],[8.42,.7]];
 bk.forEach(([x,s],i)=>palm(x*ST-t*ST+cx,wT+5*U+(i%3)*2,s*U*(ph?1.12:1),T,L,nt,i+1));
 const gc_=rgb(mx(hx('#5f8a4b'),L[4],.2+nt*.55));for(let i=0;i<34;i++){const a=i<20;const x=(a?2.12+i*.1:6.98+(i-20)*.105)*ST-t*ST+cx+rnd(i)*14;tuft(x,wT+(6+rnd(i+2)*4)*U,U*(.6+rnd(i+5)*.5),T,gc_,i)}
 // water
 if(!RM){acc=Math.min(acc+dt,.05);while(acc>1/90){for(const b of water)if(b.seen())b.step();acc-=1/90}
  if(T>nxF&&(oasis.seen()||pool.seen()||bay.seen()||sea.seen())){nxF=T+2.4+Math.random()*4;const b=water.find(b=>b.seen()),x=lerp(Math.max(b.x0()+40,w*.1),Math.min(b.x0()+b.w-40,w*.96),Math.random()),y=lerp(wT,wB,.42+Math.random()*.32);if(x>b.x0()){fish={x:x+t*ST,y,q:0,b,d:Math.random()<.5?-1:1};b.drop(x,y,.9)}}}
 const sunUp=t<6.2;drawWater(T,L,sunUp?sx:mx_,sunUp?.95:.75*nt+.1,sunUp?mx([255,248,220],[255,190,110],cl(t/5.5)):[214,222,255],nt);
 // on the water
 boat(-.72*ST-t*ST*1+cx-(ph?40:180*U),lerp(wT,wB,.42),U*(ph?.95:1.05),T,0,'#a8432e');boat(9.95*ST-t*ST+cx-(ph?50:80*U),lerp(wT,wB,.5),U*(ph?.95:1.1),T+2,1,'#12163c');
 for(const f of flam)flamingo(f,T,L);
 if(fish){fish.q+=dt*1.5;const q=fish.q,x=fish.x-t*ST+fish.d*(q-.5)*46*U,y=fish.y-Math.sin(Math.PI*Math.min(1,q))*34*U,a=Math.atan2(-Math.cos(Math.PI*q)*2.2,fish.d);if(q<1){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=rgb(mx(hx('#e8eef0'),L[0],.3+.3*nt));g.beginPath();g.ellipse(0,0,8.5*U,3.2*U,0,0,TAU);g.moveTo(-7*U,0);g.lineTo(-13*U,-4*U);g.lineTo(-13*U,4*U);g.fill();g.restore()}else{fish.b.drop(x,fish.y,1.25);fish=null}}
 for(let i=0;i<16;i++){const a=i<9,x=(a?2.2+i*.22:7.05+(i-9)*.21)*ST-t*ST+cx+rnd(i+50)*20;tuft(x,wB+(2+rnd(i+8)*9)*U,U*(.9+rnd(i+15)*.5),T,gc_,i+40)}
 tent(T,L);
 // footprints and caravan
 while(prints.length>150)prints.shift();for(const p of prints){const x=p.x-t*ST;if(x>-20&&x<w+20){g.fillStyle=rgb(L[4],.32*p.a);g.beginPath();g.ellipse(x,p.y,6.5*U,2.2*U,0,0,TAU);g.fill()}}
 const cs=ph?U*.78:U*.86,sleep=nt>.75&&!mv&&!drag,dir=Math.abs(goal*SP-t)>.12?Math.sign(goal-t):0;stay=dir||drag?0:stay+dt;
 herd.forEach((c,i)=>{const sc=cs*[1,.95,.6][i];c.s=sc;c.x=cx+[ph?28:104*U,ph?-104:-154*U,ph?-193:-352*U][i];c.y=gy+[0,7*U,1*U][i];if(dir&&!drag)c.dr=dir;else if(stay>.7+i*.25)c.dr=1;const fd=c.dr;c.fl+=(fd-c.fl)*Math.min(1,dt*(9-i*1.5));if(Math.abs(c.fl)<.06)c.fl=.06*fd;
  const f0=Math.floor(c.ph);c.ph+=Math.abs(dx)/(132*sc)*c.fl*Math.sign(c.fl);c.wk+=((mv&&sp>3?1:0)-c.wk)*Math.min(1,dt*(mv?7:4.5));if(Math.floor(c.ph)>f0&&c.wk>.4)prints.push({x:c.x+t*ST+30*sc,y:c.y+2,a:1},{x:c.x+t*ST-50*sc,y:c.y+1,a:1});
  c.w8=sleep?(c.w8||0)+dt:0;const kt=sleep&&c.w8>.25+i*.55?1:0;c.k=RM?+(nt>.75):cl(c.k+(kt?dt/1.9:-dt/.75));const slT=c.k>.98&&c.w8>3.2+i*.8?1:0;c.sl+=((RM?+(nt>.75):slT)-c.sl)*Math.min(1,dt*(slT?1.5:6));
  const gz=!mv&&day>.5&&Math.sin(T*.33+i*2.3)>.45?1:0;c.lo+=(gz-c.lo)*Math.min(1,dt*(mv?5:1.7));
  if(c.wk>.5&&Math.random()<.3)sand.push({x:c.x+t*ST+(Math.random()-.5)*110*sc,y:c.y,vx:-dir*14,vy:-8-Math.random()*16,l:1,r:3+Math.random()*7})});
 const fx=cx+(ph?126:318*U),fy=gy+9*U;lit+=((sleep?1:0)-lit)*Math.min(1,dt*(sleep?1.1:4));if(RM)lit=+sleep;
 for(const i of[2,1,0])camel(herd[i],T,L,nt,lit);
 g.lineCap='round';g.strokeStyle=rgb(mx(hx('#5d3322'),L[4],.3+nt*.4));g.lineWidth=1.8*U;for(const[a,b]of herd[1].fl<0?[[0,1],[1,2]]:[[1,0],[2,1]]){const p=herd[a].hd,q=herd[b].sd,m=(p[0]+q[0])/2,s=Math.max(p[1],q[1])+18*U;g.beginPath();g.moveTo(...p);g.quadraticCurveTo(m,Math.min(s,gy-2),...q);g.stroke()}
 fire(fx,fy,U*(ph?1.05:1),T,lit);
 for(let i=sparks.length;i--;){const p=sparks[i];p.l-=dt*.7;p.x+=(p.vx+Math.sin(T*4+i)*14)*dt-dx;p.y+=p.vy*dt;if(p.l<=0){sparks.splice(i,1);continue}g.fillStyle=`rgba(255,${150+p.l*90|0},90,${p.l})`;g.beginPath();g.arc(p.x,p.y,1.7*U,0,TAU);g.fill()}
 for(let i=sand.length;i--;){const p=sand[i];p.l-=dt*1.3;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l<=0){sand.splice(i,1);continue}g.fillStyle=rgb(mx(L[3],[255,255,255],.2),p.l*.3);g.beginPath();g.arc(p.x-t*ST,p.y,p.r*U*(1.7-p.l),0,TAU);g.fill()}
 // front dune
 const fo=t*ST*1.35;G=g.createLinearGradient(0,h*.88,0,h);G.addColorStop(0,rgb(mx(L[5],L[4],.42)));G.addColorStop(1,rgb(mx(L[4],[24,12,36],.22)));g.fillStyle=G;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+24;x+=24)g.lineTo(x,h*(ph?.875:.925)+Math.sin((x+fo)*.0042)*13*U+Math.sin((x+fo)*.0097+1)*6*U);g.lineTo(w,h);g.fill();
 const tc=rgb(mx(hx('#7c7a3e'),L[4],.45+nt*.3));for(let i=0;i<26;i++){const x=i*250*U-fo+rnd(i)*150;if(x>-40&&x<w+40)tuft(x,h*(ph?.875:.925)+Math.sin((x+fo)*.0042)*13*U+Math.sin((x+fo)*.0097+1)*6*U+3,U*(1.1+rnd(i+3)*.7),T,tc,i+90)}
 for(const c of herd){c.w8=c.w8||0}
 // keep it smooth on slow phones
 if(!RM&&dt>.026){if(++slow>70&&dpMax>1){dpMax=dpMax>1.3?1.25:1;slow=0;size()}}else if(slow>0)slow-=.5}
// Panels
document.addEventListener('click',e=>{const q=e.target.closest('[data-go],[data-story],[data-all],[data-close]'),o=q&&q.dataset;if(e.target===D||o&&'close' in o)D.close();else if(!o)return;else if(o.go){if(D.open)D.close();go(+o.go)}else show(o.story)});
// Travel
const go=i=>{goal=cl(Math.round(i),0,N-1);btn();dirty=1};window.go=go;window.sc={at:v=>{goal=v;t=v*SP;btn()},step:n=>{for(let i=0;i<n;i++)draw(1/60,false)},herd,water,get t(){return t}};
const[b1,,b2]=$('nx').children;b1.onclick=()=>go(goal-1);b2.onclick=()=>go(goal>=N-1?0:goal+1);document.querySelector('.me').onclick=()=>go(0);
const rtl=()=>document.documentElement.dir==='rtl',line=$('line'),pick=e=>{const r=line.getBoundingClientRect();let f=(e.clientX-r.left)/r.width;if(rtl())f=1-f;go(f*(N-1))};line.onpointerdown=e=>{line.setPointerCapture(e.pointerId);pick(e)};line.onpointermove=e=>{if(e.buttons)pick(e)};
addEventListener('keydown',e=>{if(D.open)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(goal+(rtl()?-d:d))}});
let lk=0;addEventListener('wheel',e=>{if(D.open)return;const v=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX*(rtl()?-1:1),n=performance.now();if(Math.abs(v)<8||n<lk)return;lk=n+900;go(goal+Math.sign(v))},{passive:true});
// Swipe to walk, touch the water to make ripples
let pd=null;const wet=(x,y,p,r)=>{if(rtl())x=w-x;for(const b of water)if(b.seen())b.drop(x,y,p,r)};
addEventListener('pointerdown',e=>{if(e.target.closest('a,button,#line,dialog'))return;pd={x:e.clientX,y:e.clientY,t,lx:e.clientX};wet(e.clientX,e.clientY,2.2,2.8)});
addEventListener('pointermove',e=>{if(e.clientY>wT&&e.clientY<wB&&!(e.pointerType==='touch'&&!pd))wet(e.clientX,e.clientY,.32,2);if(!pd)return;const d=(pd.x-e.clientX)*(rtl()?-1:1);if(pd.y>wT&&pd.y<wB&&e.pointerType!=='touch')return;if(!drag&&Math.abs(d)>12)drag={t};if(drag)drag.t=pd.t+cl(d/(w*(ph?.9:.5)),-1.1,1.1)});
const end=e=>{if(drag){const d=drag.t-pd.t;drag=null;go(Math.abs(d)>.12?Math.round(pd.t/SP)+Math.sign(d):goal)}pd=null};addEventListener('pointerup',end);addEventListener('pointercancel',end);
addEventListener('resize',()=>{size();fit()});still.addEventListener('change',()=>dirty=1);words();size();document.fonts&&document.fonts.ready.then(()=>{dirty=1;fit()});requestAnimationFrame(frame);
}

// Cable physics: position-based rope, 240 small steps a second, drawn between steps so it stays smooth on any screen.
const DT=1/240,N=18,G=2300;
class Rope{
  constructor(a,b,color,len){
    this.a=a;this.b={...b};this.color=color;this.n=N;this.mode='jack';this.len=len||Rope.rest(a,b);
    this.x=new Float32Array(N);this.y=new Float32Array(N);this.px=new Float32Array(N);this.py=new Float32Array(N);
    this.hx=b.x;this.hy=b.y;this.vx=this.vy=0;this.sleep=0;this.fade=1;
    for(let i=0;i<N;i++){const t=i/(N-1);this.x[i]=this.px[i]=a.x+(b.x-a.x)*t;this.y[i]=this.py[i]=a.y+(b.y-a.y)*t+Math.sin(Math.PI*t)*20}
  }
  static rest(a,b){const d=Math.hypot(a.x-b.x,a.y-b.y);return d*1.1+Math.min(95,44+d*.09)}
  wake(){this.sleep=0}
  step(){
    if(this.sleep>240)return false;
    const{x,y,px,py}=this,e=N-1,seg=this.len/e,damp=Math.exp(-1.5*DT),g=G*DT*DT;let move=0;
    // the plug: pulled by a hand, a socket, or only gravity
    if(this.mode==='held'||this.mode==='jack'||this.mode==='fly'){
      const k=this.mode==='held'?2600:this.mode==='fly'?5200:7200,c=this.mode==='held'?84:118;
      this.vx+=((this.b.x-this.hx)*k-this.vx*c)*DT;this.vy+=((this.b.y-this.hy)*k-this.vy*c)*DT;
      this.hx+=this.vx*DT;this.hy+=this.vy*DT;
      const w=Rope.rest(this.a,{x:this.hx,y:this.hy});this.len+=(w-this.len)*(this.mode==='jack'?.03:.06);
    }
    const free=this.mode==='free',last=free?e:e-1;
    for(let i=1;i<=last;i++){
      const vx=(x[i]-px[i])*damp,vy=(y[i]-py[i])*damp;px[i]=x[i];py[i]=y[i];x[i]+=vx;y[i]+=vy+g;move+=vx*vx+vy*vy;
    }
    px[0]=x[0];py[0]=y[0];x[0]=this.a.x;y[0]=this.a.y;
    if(!free){px[e]=x[e];py[e]=y[e];x[e]=this.hx;y[e]=this.hy}
    for(let k=0;k<9;k++){
      for(let i=0;i<e;i++){
        const dx=x[i+1]-x[i],dy=y[i+1]-y[i],d=Math.hypot(dx,dy)||1e-4;
        // the free plug is heavy, fixed ends do not move
        let wa=i===0?0:1,wb=i+1===e?(free?.22:0):1;const s=wa+wb;if(!s)continue;
        const f=(d-seg)/d/s;x[i]+=dx*f*wa;y[i]+=dy*f*wa;x[i+1]-=dx*f*wb;y[i+1]-=dy*f*wb;
      }
    }
    // rubber does not fold sharply
    const m=seg*1.82;
    for(let i=0;i<e-1;i++){
      const dx=x[i+2]-x[i],dy=y[i+2]-y[i],d=Math.hypot(dx,dy)||1e-4;
      if(d<m){const f=(m-d)/d*.11;if(i>0){x[i]-=dx*f;y[i]-=dy*f}if(i+2<e||free){x[i+2]+=dx*f;y[i+2]+=dy*f}}
    }
    this.sleep=move<.0009&&this.mode!=='held'&&this.mode!=='fly'&&Math.abs(this.vx)+Math.abs(this.vy)<2?this.sleep+1:0;
    return true;
  }
  nudge(dx,dy){for(let i=1;i<N-1;i++){const k=Math.sin(Math.PI*i/(N-1));this.px[i]-=dx*k;this.py[i]-=dy*k}if(this.mode==='free'){this.px[N-1]-=dx;this.py[N-1]-=dy}this.wake()}
  // a moving pointer brushes the cable like a finger
  brush(mx,my,vx,vy,r=26){
    let hit=false;for(let i=1;i<N-1;i++){const d=Math.hypot(this.x[i]-mx,this.y[i]-my);if(d<r){const k=(1-d/r)*.22;this.px[i]-=Math.max(-5,Math.min(5,vx*k));this.py[i]-=Math.max(-5,Math.min(5,vy*k));hit=true}}
    if(hit)this.wake();return hit;
  }
  // positions between two steps
  at(i,al){return[this.px[i]+(this.x[i]-this.px[i])*al,this.py[i]+(this.y[i]-this.py[i])*al]}
  point(s,al){const f=s*(N-1),i=Math.min(N-2,f|0),t=f-i,a=this.at(i,al),b=this.at(i+1,al);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
}
// The string of old bulbs on the wall: a cord pinned at several hooks, each bulb a small pendulum.
class Bulbs{
  constructor(w,y,count){
    this.w=w;this.n=count;this.cord=[];const per=6;this.hooks=count>6?3:2;const tot=count*per;
    for(let i=0;i<=tot;i++){const t=i/tot,h=t*(this.hooks-1),f=h%1;this.cord.push({x:t*(w+40)-20,y:y+Math.sin(Math.PI*f)*20,fix:i%(tot/(this.hooks-1))===0})}
    for(const p of this.cord){p.px=p.x;p.py=p.y}
    this.seg=(w+40)/tot*1.012;this.b=[];
    for(let i=0;i<count;i++){const c=this.cord[Math.round((i+.5)*per)];this.b.push({c,x:c.x,y:c.y+30,px:c.x,py:c.y+30,t:0,ph:Math.random()*9})}
    this.sleep=0;
  }
  step(){
    if(this.sleep>300)return false;let mv=0;const d1=Math.exp(-.75*DT),g=G*.6*DT*DT;
    for(const p of[...this.cord,...this.b]){if(p.fix)continue;const vx=(p.x-p.px)*d1,vy=(p.y-p.py)*d1;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+g;mv+=vx*vx+vy*vy}
    for(let k=0;k<7;k++){
      for(let i=0;i<this.cord.length-1;i++)link(this.cord[i],this.cord[i+1],this.seg,1,1);
      for(const b of this.b)link(b.c,b,27,.5,1);
    }
    this.sleep=mv<.0006?this.sleep+1:0;return true;
  }
  brush(mx,my,vx,vy){for(const b of this.b){const d=Math.hypot(b.x-mx,b.y-my);if(d<34){b.px-=Math.max(-3,Math.min(3,vx*.12));b.py-=Math.max(-2,Math.min(2,vy*.08));this.sleep=0}}}
  nudge(dx,dy){for(const b of this.b){b.px-=dx;b.py-=dy}this.sleep=0}
}
function link(a,b,len,wa,wb){if(a.fix)wa=0;if(b.fix)wb=0;const s=wa+wb;if(!s)return;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1e-4,f=(d-len)/d/s;a.x+=dx*f*wa;a.y+=dy*f*wa;b.x-=dx*f*wb;b.y-=dy*f*wb}

// Music: one seamless loop per project, all started together so every combination stays in time.
const BPM=78,PRE=.15;
const Sound={
  ctx:null,on:false,ready:false,loading:null,buf:{},env:{},stem:{},vol:.85,rate:1,level:0,beat0:0,t0:0,tape:false,room:'day',
  async load(list,progress){
    if(this.loading)return this.loading;
    const dec=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100);let done=0;
    const one=async k=>{try{const r=await fetch('audio/'+k+'.mp3');if(!r.ok)throw 0;const a=await r.arrayBuffer();const b=await new Promise((ok,no)=>{const p=dec.decodeAudioData(a,ok,no);p&&p.catch&&p.catch(no)});this.buf[k]=b;
      const d=b.getChannelData(0),st=b.sampleRate/50|0,e=new Float32Array(d.length/st|0);let m=1e-6;for(let i=0;i<e.length;i++){let s=0;for(let j=0;j<st;j+=4)s+=d[i*st+j]**2;e[i]=Math.sqrt(s*4/st);if(e[i]>m)m=e[i]}for(let i=0;i<e.length;i++)e[i]/=m;this.env[k]=e}catch(_){}
      progress&&progress(++done/list.length)};
    return this.loading=Promise.all(list.map(one)).then(()=>{this.ready=true;if(this.ctx)this.begin()});
  },
  unlock(){
    if(!this.ctx){
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.ctx=new C({latencyHint:'interactive'});
      this.out=c.createGain();this.out.gain.value=0;this.an=c.createAnalyser();this.an.fftSize=512;this.td=new Float32Array(512);
      const lim=c.createDynamicsCompressor();lim.threshold.value=-13;lim.ratio.value=5;lim.attack.value=.006;lim.release.value=.22;
      this.bus=c.createGain();this.bus.gain.value=1.1;this.tone=c.createBiquadFilter();this.tone.type='lowpass';this.tone.frequency.value=16000;
      this.bus.connect(this.tone);this.tone.connect(lim);lim.connect(this.out);this.fx=c.createGain();this.fx.gain.value=.8;this.fx.connect(lim);this.out.connect(this.an);this.an.connect(c.destination);
      // a small wooden room
      const L=c.sampleRate*1.5|0,ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let lp=0;for(let i=0;i<L;i++){lp+=((Math.random()*2-1)-lp)*(.5-.35*i/L);d[i]=lp*Math.exp(-4.6*i/L)}}
      const rv=c.createConvolver();rv.buffer=ir;this.send=c.createGain();this.send.gain.value=.5;this.send.connect(rv);rv.connect(this.tone);
      this.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=this.noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      // record crackle and tube hum, only heard while the amp is on
      const L2=c.sampleRate*5,cr=c.createBuffer(1,L2,c.sampleRate),q=cr.getChannelData(0);for(let i=0;i<46;i++){const p=Math.random()*(L2-300)|0,a=Math.random()**3*.5;for(let j=0;j<120;j++)q[p+j]+=(Math.random()*2-1)*a*Math.exp(-j/14)}for(let i=0;i<L2;i++)q[i]+=(Math.random()*2-1)*.003+.004*Math.sin(2*Math.PI*50*i/c.sampleRate);
      this.crackle=this.loop(cr,this.bus,.35);
      // radio static for the tuner
      const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1700;bp.Q.value=.6;bp.connect(this.bus);this.static=this.loop(this.noise,bp,0);
      this.carrier=c.createOscillator();this.carrier.type='triangle';this.cg=c.createGain();this.cg.gain.value=0;this.carrier.connect(this.cg);this.cg.connect(this.bus);this.carrier.start();
      this.t0=c.currentTime;this.beat0=0;if(this.ready)this.begin();
    }
    if(this.ctx.state!=='running')this.ctx.resume();
  },
  loop(b,to,g){const s=this.ctx.createBufferSource(),v=this.ctx.createGain();s.buffer=b;s.loop=true;v.gain.value=g;s.connect(v);v.connect(to);s.start();return v},
  begin(){
    if(this.started||!this.ctx)return;this.started=true;const c=this.ctx,t=c.currentTime+.06,bar=240/BPM;this.t0=t;this.beat0=0;this.src=[];
    const pan={toolt:.12,sift:.35,kchoupe:-.22,pad:0,plyrxio:.1,ney:.28,marimba:-.4,'sdxrnx-AI-Tools-Directory':.42,riq:-.35,redditpt:.22},wet={toolt:.25,kchoupe:.5,plyrxio:.35,ney:1,'sdxrnx-AI-Tools-Directory':.6,pad:.5,marimba:.35,redditpt:.4,riq:.25};
    for(const k in this.buf){
      const s=c.createBufferSource(),g=c.createGain();s.buffer=this.buf[k];s.loop=true;g.gain.value=0;const amb=k==='day'||k==='night';
      if(amb){s.loopStart=PRE;s.loopEnd=PRE+18;g.connect(this.out)}
      else{const L=s.buffer.duration>16?8*bar:4*bar;s.loopStart=PRE;s.loopEnd=PRE+L;this.src.push(s);
        let o=g;if(c.createStereoPanner){o=c.createStereoPanner();o.pan.value=pan[k]||0;g.connect(o)}o.connect(this.bus);const w=c.createGain();w.gain.value=wet[k]||0;o.connect(w);w.connect(this.send)}
      s.connect(g);s.start(t,PRE+(amb?0:.15));this.stem[k]={g,want:0,bars:s.buffer.duration>16?8:4};
    }
    // the loops begin .15s after PRE, which is beat one
    this.sync&&this.sync();
  },
  now(){if(!this.ctx||!this.started)return performance.now()/1000*BPM/60;return this.beat0+(this.ctx.currentTime-this.t0)*this.rate*BPM/60},
  setStem(k,v){const s=this.stem[k];if(!s)return;if(Math.abs(s.want-v)<.005)return;s.want=v;s.g.gain.setTargetAtTime(v,this.ctx.currentTime,v?.09:.16)},
  envAt(k){const e=this.env[k],s=this.stem[k];if(!e||!this.on)return.45+.3*Math.max(0,1-(this.now()%1)*2);const bars=s?s.bars:4,sec=(this.now()%(bars*4))*60/BPM+PRE+.15;return e[Math.min(e.length-1,Math.max(0,sec*50|0))]},
  setOn(v){this.on=v;if(v)this.unlock();if(this.ctx)this.out.gain.setTargetAtTime(v?this.vol:0,this.ctx.currentTime,v?.12:.05)},
  setVol(v){this.vol=v;if(this.ctx&&this.on)this.out.gain.setTargetAtTime(v,this.ctx.currentTime,.03)},
  setRoom(r){this.room=r;if(!this.started)return;this.setStem('day',r==='day'?.5:0);this.setStem('night',r==='night'?.6:0)},
  // the tape sound: the whole band slows down like an old cassette
  setTape(v){this.tape=v;const r=v?.86:1;if(this.started){this.beat0=this.now();this.t0=this.ctx.currentTime;for(const s of this.src)s.playbackRate.setValueAtTime(r,this.ctx.currentTime)}this.rate=r;if(this.ctx)this.tone.frequency.setTargetAtTime(v?3000:16000,this.ctx.currentTime,.2)},
  radio(power,clear){if(!this.ctx)return;const t=this.ctx.currentTime;this.static.gain.setTargetAtTime(power*(1-clear)*.10,t,.06);this.cg.gain.setTargetAtTime(power*(clear>.05&&clear<.97?.035:0),t,.06);this.carrier.frequency.setTargetAtTime(294+(1-clear)*900,t,.05)},
  meter(){if(!this.ctx||!this.on)return 0;this.an.getFloatTimeDomainData(this.td);let s=0;for(let i=0;i<512;i+=2)s+=this.td[i]**2;return Math.sqrt(s/256)},
  burst(f,q,g,d,delay=0,type='bandpass'){const c=this.ctx;if(!c||!this.on)return;const t=c.currentTime+delay,s=c.createBufferSource(),b=c.createBiquadFilter(),v=c.createGain();s.buffer=this.noise;b.type=type;b.frequency.value=f;b.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(v);v.connect(this.fx);s.start(t,Math.random()*1.5,d+.02)},
  tone1(f,g,d,delay=0,type='sine',to){const c=this.ctx;if(!c||!this.on)return;const t=c.currentTime+delay,o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.004);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(this.fx);v.connect(this.send);o.start(t);o.stop(t+d+.02)},
  plug(){this.burst(2600,1.2,.5,.018);this.burst(900,1,.5,.05,.022);this.tone1(150,.45,.11,.02,'sine',82)},
  pull(){this.burst(1800,1.5,.35,.03);this.tone1(120,.2,.07,0,'sine',190)},
  spark(){for(let i=0;i<7;i++)this.burst(3200+Math.random()*4500,.8,.3*Math.random()+.1,.02,i*.028*Math.random()*2);this.tone1(90,.16,.16,0,'sawtooth',60)},
  tick(){this.burst(3800,2.5,.12,.009)},
  hum(){this.tone1(2150,.018,.5,.05)},
  click(){this.burst(1500,1.4,.3,.02);this.tone1(210,.12,.04,.004)},
  chime(){[62,66,69,74,78,81].forEach((m,i)=>this.tone1(440*2**((m-69)/12),.12,1.5,i*.085,'triangle'))}
};
document.addEventListener('visibilitychange',()=>{const c=Sound.ctx;if(c)document.hidden?c.suspend():Sound.on&&c.resume()});

// The small animated screens. Each draws with the 2D context g, size w by h, time t in seconds, k = how switched-on it is.
const AMB='#ffb84d',IVO='#ffe8bd',REDC='#ff6a3d',GRN='#b9d977';
const F=(g,s,wt=600,f='BarlowSC')=>g.font=`${wt} ${s}px ${f},sans-serif`;
const wrapT=(t,d)=>((t%d)+d)%d, ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const Screens={
 toolt(g,w,h,t){ // split-flap sign of file types
  const T=['PDF','JPG','MP4','CSV','SVG','MP3','ZIP','PNG','DOC'],p=wrapT(t,2.2),i=Math.floor(t/2.2),A=T[i%9],B=T[(i*2+3)%9===i%9?(i+4)%9:(i*2+3)%9],cw=Math.min(w*.098,h*.5),y=h*.5;
  F(g,cw*1.25);g.textAlign='center';g.textBaseline='middle';
  const word=(s,x0,d)=>{for(let c=0;c<3;c++){const x=x0+c*(cw+3),q=ease((p-d-c*.09)/.22),ch=q<1&&q>0?'ABCDEFGHKMNPRSTXZ'[(t*38+c*7|0)%17]:s[c];g.fillStyle='#3a2413';g.fillRect(x,y-cw*.8,cw,cw*1.6);g.fillStyle=IVO;g.fillText(ch,x+cw/2,y+2);g.fillStyle='#160c06';g.fillRect(x,y-1,cw,2)}};
  const tot=cw*3+6;word(A,w*.5-tot-w*.085,0);word(B,w*.5+w*.085,.3);
  g.strokeStyle=AMB;g.lineWidth=3;g.beginPath();const a=w*.5-w*.04,b=w*.5+w*.04;g.moveTo(a,y);g.lineTo(b,y);g.moveTo(b-7,y-7);g.lineTo(b,y);g.lineTo(b-7,y+7);g.stroke()},
 sift(g,w,h,t){ // many copies fold into one posting
  const p=wrapT(t,4.5),q=ease((p-1)/1.2)*(1-ease((p-4)/.5)),n=6,bh=h*.11;
  for(let i=n-1;i>=0;i--){const y0=h*.1+i*h*.145,y=y0+(h*.42-y0)*q,s=i===0?1:1-q*.65;g.globalAlpha=s;g.fillStyle=i===0?AMB:'#8a6234';g.fillRect(w*.1,y,w*(.5+.28*Math.sin(i*2.1)**2)*(1-q)+w*.55*q,bh);g.fillStyle=i===0?IVO:'#6b4a27';g.fillRect(w*.78,y,w*.12,bh)}
  g.globalAlpha=q;F(g,h*.15);g.fillStyle=IVO;g.textAlign='left';g.textBaseline='middle';g.fillText('6 copies, 1 job',w*.1,h*.74);g.globalAlpha=1},
 kchoupe(g,w,h,t){ // the same shop, three languages
  const M=[['شحال هاد؟',0],['2500 DA, livré demain',1],['Can I pay cash?',0],['Yes, on delivery',1]],p=wrapT(t,8),fs=Math.min(h*.155,w*.085);F(g,fs);g.textBaseline='middle';
  const sc=ease((p-4.2)/.5);M.forEach((m,i)=>{const a=ease((p-i*1.5)/.25)*(1-ease((p-7.6)/.4));if(a<=0)return;const tw=g.measureText(m[0]).width+fs*1.1,y=h*(.19+i*.27)-(i>2?1:1)*sc*h*.27*(1),x=m[1]?w*.94-tw:w*.06;g.globalAlpha=a;g.fillStyle=m[1]?AMB:'#51331a';g.beginPath();g.roundRect(x,y-fs*.82+(1-a)*8,tw,fs*1.64,fs*.6);g.fill();g.fillStyle=m[1]?'#1c0d04':IVO;g.textAlign='center';g.fillText(m[0],x+tw/2,y+1+(1-a)*8)});g.globalAlpha=1},
 tabbankruptcy(g,w,h,t){ // tabs pile up, then zero
  const p=wrapT(t,5),n=Math.min(47,p<3?p*17|0:47),c=ease((p-3.1)/.35),v=c<1?n:0;F(g,h*.5);g.textAlign='center';g.textBaseline='middle';g.fillStyle=v?IVO:AMB;g.fillText(v,w/2,h*.62);
  for(let i=0;i<Math.min(n,9);i++){const x=w*.07+i*w*.097,y=h*.1+c*c*h*1.1;g.fillStyle=i%3?'#8a6234':AMB;g.beginPath();g.roundRect(x,y,w*.08,h*.15,[4,4,0,0]);g.fill()}},
 Plyrxio(g,w,h,t){ // player with live captions
  const C=['Bienvenue à Alger','أهلا بكم في الجزائر','Welcome to Algiers'],p=wrapT(t,9),i=p/3|0,q=p%3;F(g,Math.min(h*.2,w*.075));g.textAlign='center';g.textBaseline='middle';g.globalAlpha=ease(q/.25)*(1-ease((q-2.75)/.25));g.fillStyle=IVO;g.fillText(C[i],w/2,h*.58);g.globalAlpha=1;
  for(let j=0;j<40;j++){const x=w*(.07+j*.0217),a=h*(.04+.11*Math.abs(Math.sin(j*1.3+t*2.2)*Math.sin(j*.37+t)));g.fillStyle='#8a6234';g.fillRect(x,h*.25-a,w*.011,a*2)}
  g.fillStyle='#51331a';g.fillRect(w*.07,h*.83,w*.86,5);g.fillStyle=AMB;g.fillRect(w*.07,h*.83,w*.86*p/9,5);g.beginPath();g.arc(w*(.07+.86*p/9),h*.83+2.5,6,0,7);g.fill()},
 'sdxrnx-AI-Tools-Directory'(g,w,h,t){ // card index
  const p=wrapT(t,.9)/.9,i=Math.floor(t/.9),N=['Writing','Images','Code','Voice','Video','Research','Music'];for(let k=5;k>=0;k--){const q=k-ease(p*1.6),y=h*(.46-q*.07),s=1-q*.045;if(q<-.01){g.globalAlpha=Math.max(0,1+q)}const cw=w*.74*s;g.fillStyle=['#f2d9a5','#e0bd7d','#c79d5b','#a87d42','#86612f','#664821'][k];g.beginPath();g.roundRect(w/2-cw/2,y+(q<0?-q*h*.6:0),cw,h*.5,4);g.fill();if(k<2){F(g,Math.min(h*.2,w*.1));g.fillStyle='#2a1608';g.textAlign='left';g.textBaseline='middle';g.fillText(N[(i+k)%7],w/2-cw/2+12,y+h*.24+(q<0?-q*h*.6:0))}g.globalAlpha=1}},
 tooltik(g,w,h,t){ // blurry half, sharp half
  const c=w*(.5+.34*Math.sin(t*.8)),cy=h*.52,R=h*.3,draw=s=>{for(let y=-R;y<R;y+=s)for(let x=-R*2;x<R*2;x+=s){const d=Math.hypot(x+s/2,y+s/2)/R,v=d<1?.95-.55*d+(x<0?.05:0):.2+.14*Math.sin(x*.05+y*.11+t);g.fillStyle=`rgba(255,${170+v*60|0},${60+v*110|0},${v})`;g.fillRect(w/2+x,cy+y,s-.4,s-.4)}};
  g.save();g.beginPath();g.rect(0,0,c,h);g.clip();draw(h*.15);g.restore();g.save();g.beginPath();g.rect(c,0,w-c,h);g.clip();draw(Math.max(4,h*.045));g.restore();g.fillStyle=IVO;g.fillRect(c-1.5,h*.08,3,h*.84)},
 redditpt(g,w,h,t){ // thread minimap
  const D=[0,1,2,2,1,2,3,1,0,1,2,1],v=wrapT(t*1.1,12),rh=h*.072;D.forEach((d,i)=>{const on=Math.abs(v-i-.5)<1.6,x=w*(.06+d*.07);g.fillStyle=on?AMB:'#7a5429';g.fillRect(x,h*.06+i*rh,w*(.34+.14*Math.sin(i*3.3)),rh*.5);g.fillStyle='#51331a';if(d)g.fillRect(x-w*.04,h*.06+i*rh,2,rh*.5)});g.strokeStyle=IVO;g.lineWidth=2;g.strokeRect(w*.03,h*.04+(v-1.4)*rh,w*.66,rh*2.9);F(g,h*.24);g.fillStyle=IVO;g.textAlign='right';g.textBaseline='middle';g.fillText(`${(v|0)+1}/12`,w*.95,h*.5)},
 other(g,w,h,t){for(let i=0;i<24;i++){const a=h*(.1+.3*Math.abs(Math.sin(i*.5+t*2)));g.fillStyle=i%4?AMB:IVO;g.fillRect(w*(.08+i*.035),h*.5-a,w*.02,a*2)}}
};

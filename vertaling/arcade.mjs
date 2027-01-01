/* ================= ARCADE ================= */
/* Twee behendigheidsspellen op een canvas. Alles getekend in code: geen filmpjes, geen trackers. Logische hoogte is altijd 600. */
const ARC=(()=>{
const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),klem=(x,a,b)=>Math.max(a,Math.min(b,x));
/* ---- geluid: korte tonen ---- */
let ac=null,stil=false;try{stil=localStorage.getItem('schaakspel-stil')==='1'}catch{}
const toon=(f,d=.12,type='triangle',v=.12,naar=f)=>{if(stil)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,naar),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch{}};
const geluid={flap:()=>toon(300,.11,'triangle',.07,520),punt:()=>toon(760,.1,'sine',.09,1020),pion:()=>{toon(620,.08,'square',.04);setTimeout(()=>toon(930,.1,'square',.04),70)},bots:()=>toon(170,.35,'sawtooth',.13,45),schot:()=>toon(880,.07,'square',.025,320),raak:()=>toon(260,.13,'square',.05,90),promo:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>toon(f,.16,'triangle',.1),i*85))};
/* ---- stukken als plaatjes ---- */
const plaat={};const laadStuk=(c,kind)=>{const id=c+(kind?'k':''),wit=c<'a';if(plaat[id])return plaat[id];const s=document.querySelector('#pz-'+c.toUpperCase()).innerHTML,k=wit?['#4a3726','#b98a4a','#fffaf0']:kind?['#ffe9b8','#e7a7ff','#5b3a8c']:['#ffe2a6','#ffcf6b','#241a16'],rand=wit?'#4a3726':kind?'#24123f':'#e8bd6c';
 const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 64 64" fill="'+k[2]+'" stroke="'+rand+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+s.replace(/var\(--oog\)/g,k[0]).replace(/var\(--rand\)/g,rand).replace(/var\(--fijn\)/g,k[1])+'</svg>');return plaat[id]=i};
const foto={};const laadFoto=u=>foto[u]??=Object.assign(new Image(),{src:u});
/* ---- doek ---- */
function maakDoek(houder,o){
 const cv=document.createElement('canvas');cv.className='arc-doek';cv.tabIndex=0;houder.append(cv);const c=cv.getContext('2d');let W=800,schaal=1;
 const pas=()=>{const b=houder.clientWidth,inrijk=document.documentElement.classList.contains('inrijk'),onder=houder.nextElementSibling,h=inrijk?klem(innerHeight-houder.getBoundingClientRect().top-scrollY-(onder?.offsetHeight||0)-16,220,760):klem(innerHeight-(b<600?210:220),300,620),b2=Math.min(b,h*1.75);W=Math.max(330,Math.round(b2/h*600));const d=Math.min(2,devicePixelRatio||1);cv.style.width=b2+'px';cv.style.height=h+'px';cv.width=Math.round(b2*d);cv.height=Math.round(h*d);schaal=cv.height/600;o.maat?.(W)};
 const ro=new ResizeObserver(pas);ro.observe(houder);addEventListener('resize',pas);pas();
 return {cv,c,get W(){return W},wis:()=>c.setTransform(schaal,0,0,schaal,0,0),x:e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)/r.width*W},weg:()=>{ro.disconnect();removeEventListener('resize',pas)}};
}
/* ---- decor: lucht, bergen, kasteel en schaakvloer, met diepte ---- */
const KLEUR={kind:[['#6fc7ff','#c9f0ff','#7cc48a','#4d9d6b'],['#ffb36b','#ffe3b0','#c98aa0','#8a5a86'],['#3b3f8f','#8d7bd1','#4a4d92','#2f3270']],hof:[['#101d33','#2c4468','#1b2e49','#132238'],['#2a1a3c','#7a4560','#3a2444','#251831'],['#0b1220','#1d3550','#14263b','#0d1a2a']]};
function decor(c,W,x,t,kind,fase){
 const K=KLEUR[kind?'kind':'hof'],a=K[fase%3],nacht=!kind||fase%3===2,g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,a[0]);g.addColorStop(1,a[1]);c.fillStyle=g;c.fillRect(0,0,W,600);
 if(nacht){c.fillStyle='#fff';for(let i=0;i<46;i++){const sx=((i*173.3-x*.03)%W+W)%W,sy=(i*97.7)%330;c.globalAlpha=.35+.35*Math.sin(t*1.5+i);c.fillRect(sx,sy,i%7?1.6:2.6,i%7?1.6:2.6)}c.globalAlpha=1}
 const zx=W*.78;c.fillStyle=nacht?'#f6ecc9':'#fff3b0';c.globalAlpha=.18;c.beginPath();c.arc(zx,105,62,0,TAU);c.fill();c.globalAlpha=1;c.beginPath();c.arc(zx,105,38,0,TAU);c.fill();if(nacht){c.fillStyle='#0001';c.beginPath();c.arc(zx-9,97,8,0,TAU);c.arc(zx+13,115,5,0,TAU);c.fill()}
 c.fillStyle=nacht?'#ffffff14':'#ffffffb0';for(let i=0;i<5;i++){const w=W+260,wx=((i*w/5-x*.12-t*5)%w+w)%w-130,wy=70+(i*83)%190;c.beginPath();for(const [dx,dy,r] of [[0,4,22],[27,-9,30],[60,2,24],[30,9,20]]){c.moveTo(wx+dx+r,wy+dy);c.arc(wx+dx,wy+dy,r,0,TAU)}c.fill()}
 const berg=(sn,h,kl,per)=>{c.fillStyle=kl;c.beginPath();c.moveTo(0,545);for(let i=0;i<=W+20;i+=20){const u=(i+x*sn)/per;c.lineTo(i,h-38*Math.sin(u*2.1)-24*Math.sin(u*4.7+1)-12*Math.sin(u*9.3+2))}c.lineTo(W,545);c.fill()};
 berg(.18,400,a[2],190);
 /* kasteel in de verte */
 c.fillStyle=a[3];for(let k=0;k<3;k++){const w=W+700,kx=((k*w/3-x*.3)%w+w)%w-350;for(const [dx,b,h] of [[0,46,130],[52,70,92],[128,38,168],[170,60,105]]){c.fillRect(kx+dx,500-h,b,h+45);for(let z=0;z<b-6;z+=14)c.fillRect(kx+dx+z,490-h,8,12)}c.beginPath();c.moveTo(kx+124,490-168);c.lineTo(kx+147,490-218);c.lineTo(kx+170,490-168);c.fill()}
 berg(.45,505,a[3],150);
 const vak=44,o=-(x%(vak*2));for(let r=0;r<2;r++)for(let i=0;i<W/vak+4;i++){c.fillStyle=(i+r)%2?(kind?'#8a5a3a':'#3b2a1e'):(kind?'#f3dcae':'#b99a6b');c.fillRect(o+i*vak,540+r*30,vak+1,31)}c.fillStyle='#00000030';c.fillRect(0,540,W,5);
}
/* ---- stukjes, rook en tekst die omhoog zweeft ---- */
const deeltjes=()=>{let l=[];return {knal(x,y,n,kl,v=190){for(let i=0;i<n;i++){const h=rnd(0,TAU),s=rnd(.25,1)*v;l.push({x,y,vx:Math.cos(h)*s,vy:Math.sin(h)*s,t:rnd(.35,.8),m:.8,r:rnd(2,5.5),k:kl[i%kl.length]})}},spoor(x,y,k){l.push({x,y,vx:rnd(-60,-20),vy:rnd(-18,18),t:.5,m:.5,r:rnd(2,4),k})},tekst(x,y,s,k='#fff'){l.push({x,y,vx:0,vy:-55,t:1,m:1,s,k})},
 stap(d){l=l.filter(p=>(p.t-=d)>0);for(const p of l){p.x+=p.vx*d;p.y+=p.vy*d;if(!p.s)p.vy+=340*d}},teken(c){for(const p of l){c.globalAlpha=klem(p.t/p.m,0,1);c.fillStyle=p.k;if(p.s){c.font='800 24px system-ui,sans-serif';c.textAlign='center';c.lineWidth=5;c.strokeStyle='#0008';c.strokeText(p.s,p.x,p.y);c.fillText(p.s,p.x,p.y)}else{c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}}c.globalAlpha=1}}};
const beeld=(c,i,x,y,s,h=0,sx=1)=>{if(!i.complete||!i.naturalWidth)return;c.save();c.translate(x,y);c.rotate(h);c.scale(sx,1);c.drawImage(i,-s/2,-s/2,s,s);c.restore()};
const ogen=(c,x,y,s,t,kwaad)=>{for(const k of [-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(x+k*s*.13,y,s*.105,0,TAU);c.fill();c.fillStyle='#1b1030';c.beginPath();c.arc(x+k*s*.13+Math.sin(t*2)*s*.03,y+s*.025,s*.05,0,TAU);c.fill();if(kwaad){c.strokeStyle='#1b1030';c.lineWidth=s*.045;c.beginPath();c.moveTo(x+k*s*.24,y-s*.15);c.lineTo(x+k*s*.05,y-s*.075);c.stroke()}}};
const rond=(c,i,x,y,r,rand)=>{if(!i.complete||!i.naturalWidth)return;c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.closePath();c.fillStyle='#fff';c.fill();c.save();c.clip();c.drawImage(i,x-r,y-r,r*2,r*2);c.restore();c.lineWidth=2.5;c.strokeStyle=rand;c.stroke();c.restore()};
const woord=(c,s,x,y,p,k='#fff')=>{c.font='800 '+p+'px system-ui,sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=p/5;c.strokeStyle='#0009';c.strokeText(s,x,y);c.fillStyle=k;c.fillText(s,x,y)};
/* Tekst binnen de breedte houden, ook in lange talen. */
const regels_=(c,s,b,p)=>{c.font='800 '+p+'px system-ui,sans-serif';const u=[];let r='';const d=/[\u3000-\u9fff]/.test(s)?[...s]:s.split(/(?<= )/);for(const w of d){if(r&&c.measureText(r+w).width>b){u.push(r);r=w}else r+=w}u.push(r);return u};
const tekstvak=(c,s,x,y,b,p,k)=>regels_(c,s,b,p).forEach((r,i)=>woord(c,r.trim(),x,y+i*p*1.3,p,k));
/* ---- kasteeltoren als hindernis ---- */
function toren(c,x,y,b,h,boven,kind){
 const g=c.createLinearGradient(x,0,x+b,0);(kind?['#b9c4e6','#e8edfb','#94a0cc']:['#4b5a74','#7d8ca8','#37445b']).forEach((k,i)=>g.addColorStop(i/2,k));c.fillStyle=g;c.fillRect(x,y,b,h);c.strokeStyle=kind?'#5a6494':'#1a2435';c.lineWidth=2;
 c.beginPath();for(let r=0,yy=boven?y+h-24:y+24;boven?yy>y:yy<y+h;yy+=boven?-24:24,r++){c.moveTo(x,yy);c.lineTo(x+b,yy);const v=r%2?b/2:b/4;c.moveTo(x+v,yy);c.lineTo(x+v,yy+(boven?24:-24));if(!(r%2)){c.moveTo(x+b*.75,yy);c.lineTo(x+b*.75,yy+(boven?24:-24))}}c.globalAlpha=.28;c.stroke();c.globalAlpha=1;
 const kap=boven?y+h-26:y,uit=9;c.fillStyle=g;c.fillRect(x-uit,kap,b+uit*2,26);c.strokeRect(x-uit,kap,b+uit*2,26);const n=4,tw=(b+uit*2)/(n*2-1);for(let i=0;i<n;i++){c.fillRect(x-uit+i*tw*2,boven?kap+26:kap-15,tw,15);c.strokeRect(x-uit+i*tw*2,boven?kap+26:kap-15,tw,15)}
 const rx=x+b/2,ry=boven?y+h-78:y+78;if(h>120){c.fillStyle=kind?'#ffd76a':'#e8b45a';c.beginPath();c.arc(rx,ry-8,8,Math.PI,0);c.lineTo(rx+8,ry+12);c.lineTo(rx-8,ry+12);c.fill();c.stroke()}
}
/* ---- gemeenschappelijke lus ---- */
function lus(stap,teken){let vorig=0,id=0,aan=true;const f=n=>{if(!aan)return;const d=Math.min(.033,(n-vorig)/1000||0);vorig=n;if(!document.hidden)stap(d);teken();id=requestAnimationFrame(f)};id=requestAnimationFrame(f);return ()=>{aan=false;cancelAnimationFrame(id)}}
/* ================= HET VLIEGENDE PAARD ================= */
function vlieg({houder,kind,mild=kind,T,ruiter,score,klaar}){
 const G=1500,FL=-445,dk=maakDoek(houder,{}),{cv,c}=dk,dl=deeltjes(),paard=laadStuk('N',0),dame=laadStuk('Q',0),pion=laadStuk('P',0),gz=laadFoto(ruiter);
 let st='wacht',y=270,vy=0,x=0,t=0,p=0,pionnen=0,super_=0,levens=mild?3:1,knip=0,vl=0,schok=0,T_=[],P_=[],volg=0,dood=0;
 const gat=()=>mild?klem(265-p*1.4,190,265):klem(222-p*1.5,152,222),snel=()=>(mild?klem(150+p*1.6,150,225):klem(185+p*2,185,290))*(super_>0?1.55:1),px=()=>Math.min(dk.W*.28,210);
 const fladder=()=>{if(st==='wacht')st='speel';if(st!=='speel')return;vy=FL;vl=1;geluid.flap()};
 const af=e=>{e.preventDefault();cv.focus({preventScroll:true});fladder()},toets=e=>{if(['Space','ArrowUp','KeyW'].includes(e.code)&&!e.repeat&&!(e.target.closest?.('button,a'))){e.preventDefault();fladder()}};
 cv.addEventListener('pointerdown',af);addEventListener('keydown',toets);
 const raak=(waar)=>{if(super_>0||knip>0)return;levens--;geluid.bots();schok=.35;dl.knal(px(),y,22,['#fff','#efbd59','#d8d8e8']);if(levens<=0){st='dood';dood=0;vy=-330}else{knip=1.8;vy=FL*.7;y=klem(y,60,470)}};
 const stap=d=>{t+=d;dl.stap(d);schok=Math.max(0,schok-d);vl=Math.max(0,vl-d*4);
  if(st==='wacht'){y=270+Math.sin(t*3)*12;x+=60*d;return}
  if(st==='dood'){dood+=d;vy+=G*d;y=Math.min(515,y+vy*d);if(dood>1.1){st='uit';klaar(p)}return}if(st==='uit')return;
  const s=snel();x+=s*d;vy=Math.min(620,vy+G*d);y+=vy*d;knip=Math.max(0,knip-d);if(super_>0){super_-=d;dl.spoor(px()-24,y+rnd(-16,16),['#ffd76a','#fff','#ff9de0'][Math.floor(rnd(0,3))])}
  volg-=s*d;if(volg<=0){const g=gat(),m=rnd(70+g/2,500-g/2),b=74;T_.push({x:dk.W+20,m,g,b});volg=mild?330:rnd(262,300);
   const n=Math.random()<.75?1:0;if(n)P_.push({x:dk.W+20+b/2,y:m+rnd(-g*.22,g*.22)});if(Math.random()<.6)P_.push({x:dk.W+20+b/2+volg/2,y:rnd(130,440)})}
  for(const o of T_){o.x-=s*d;if(!o.af&&o.x+o.b<px()){o.af=1;p++;score(p);geluid.punt()}
   if(!o.kapot&&px()+21>o.x-6&&px()-21<o.x+o.b+6&&(y-19<o.m-o.g/2||y+19>o.m+o.g/2)){if(super_>0){o.kapot=1;schok=.2;dl.knal(o.x+o.b/2,y,30,kind?['#b9c4e6','#e8edfb','#ffd76a']:['#7d8ca8','#4b5a74','#e8b45a'],260);geluid.raak();dl.tekst(px(),y-46,'+1');p++;score(p)}else raak()}}
  T_=T_.filter(o=>o.x>-130);
  for(const q of P_){q.x-=s*d;if(!q.weg&&Math.hypot(q.x-px(),q.y-y)<38){q.weg=1;pionnen++;geluid.pion();dl.knal(q.x,q.y,9,['#fff','#ffd76a'],120);if(pionnen>=8){pionnen=0;super_=6;geluid.promo();dl.tekst(dk.W/2,220,T.promo,'#ffd76a');dl.knal(px(),y,36,['#ffd76a','#ff9de0','#fff'],280)}}}
  P_=P_.filter(q=>!q.weg&&q.x>-40);
  if(y>518){if(super_>0||knip>0||levens>1){if(knip<=0&&super_<=0)raak();y=516;vy=FL*.8}else{y=516;raak()}}if(y<18){y=18;vy=0}};
 const ruiterTeken=(X,Y,h)=>{c.save();c.translate(X,Y);c.rotate(h);const v=Math.sin(t*(st==='speel'?16:9))*.55-vl*.6;
  if(super_>0){c.globalAlpha=.35+.15*Math.sin(t*20);c.fillStyle='#ffd76a';c.beginPath();c.arc(0,0,48,0,TAU);c.fill();c.globalAlpha=1}
  const vleugel=(k,al)=>{c.save();c.translate(-8,2);c.rotate(v*k-.25);c.globalAlpha=al;c.fillStyle='#fffaf0';c.strokeStyle='#4a3726';c.lineWidth=2;c.beginPath();c.moveTo(4,4);c.bezierCurveTo(-8,-26,-34,-34,-50,-28);c.quadraticCurveTo(-42,-18,-46,-12);c.quadraticCurveTo(-34,-10,-36,-2);c.quadraticCurveTo(-24,0,-24,8);c.quadraticCurveTo(-10,10,4,4);c.closePath();c.fill();c.stroke();c.restore()};
  vleugel(-.7,.75);beeld(c,super_>0?dame:paard,0,0,66,0,super_>0?1:-1);if(kind||super_<=0)rond(c,gz,-9,-27,17,'#efbd59');vleugel(1,1);c.restore()};
 const teken=()=>{const W=dk.W;dk.wis();c.save();if(schok>0)c.translate(rnd(-7,7)*schok*2.5,rnd(-7,7)*schok*2.5);decor(c,W,x,t,kind,Math.floor(p/12));
  for(const o of T_){if(o.kapot)continue;toren(c,o.x,-20,o.b,o.m-o.g/2+20,true,kind);toren(c,o.x,o.m+o.g/2,o.b,540-o.m-o.g/2,false,kind)}
  for(const q of P_){const f=Math.sin(t*4+q.x*.02)*5;c.fillStyle='#ffd76a55';c.beginPath();c.arc(q.x,q.y+f,22,0,TAU);c.fill();beeld(c,pion,q.x,q.y+f,40)}
  if(!(knip>0&&Math.floor(t*14)%2))ruiterTeken(px(),y,st==='dood'||st==='uit'?t*3%TAU*(st==='dood'?1:0)+.9*(st==='uit'):klem(vy/900,-.45,.7));
  dl.teken(c);c.restore();
  const sy=W<560?98:72;woord(c,String(p),W/2,sy,W<560?48:58);for(let i=0;i<8;i++){c.globalAlpha=i<pionnen?1:.25;beeld(c,pion,22+i*21,30,26)}c.globalAlpha=1;if(mild)for(let i=0;i<levens;i++)woord(c,'♥',W-24-i*28,38,25,'#ff6b81');
  if(super_>0){c.fillStyle='#0006';c.fillRect(W/2-80,sy+16,160,9);c.fillStyle='#ffd76a';c.fillRect(W/2-80,sy+16,160*super_/6,9)}
  if(st==='wacht'){tekstvak(c,T.tik,W/2,390,W-50,Math.min(27,W/15))}};
 const weg=lus(stap,teken);score(0);cv.focus({preventScroll:true});return {stop(){weg();dk.weg();removeEventListener('keydown',toets)},_:()=>({y,vy,p,st,pionnen,super_,px:px(),T_,W:dk.W,flap:fladder})};
}
/* ================= PIONNENINVASIE ================= */
function invasie({houder,kind,mild=kind,T,ruiter,score,klaar}){
 const dk=maakDoek(houder,{}),{cv,c}=dk,dl=deeltjes(),W0={p:10,n:30,b:30,r:50,q:200},HP={p:1,n:2,b:2,r:3,q:26},im=k=>laadStuk(k,kind),kast=laadStuk('R',0),schild=laadStuk('P',0),gz=laadFoto(ruiter);
 let st='wacht',t=0,mx=dk.W/2,doel=mx,s=0,golf=0,levens=mild?5:3,knip=0,V=[],K=[],B=[],M=[],G=[],richting=1,schiet=0,dubbel=0,schok=0,pauze=0,kop=0,toetsen=new Set(),dood=0,volgende=0,eind=1;const DOEL=4,golfTekst=()=>T.golf.replace(/(?<![A-Za-z])N(?![A-Za-z])/,eind?golf+'/'+DOEL:golf);
 const zetSchilden=()=>{const n=dk.W<520?4:6;M=[...Array(n)].map((_,i)=>({x:dk.W*(i+.5)/n,y:430,h:4}))};
 const nieuweGolf=()=>{golf++;K=[];B=[];richting=1;kop=2;const W=dk.W,kol=klem(Math.floor((W-60)/62),5,10),baas=golf%4===0,rijen=baas?['p']:[...(golf>2?['r']:[]),golf>1?'nb':'n','p',...(golf>1?['p']:[]),...(golf>5?['p']:[])];V=[];
  rijen.forEach((r,y)=>{for(let i=0;i<kol;i++){const k=r==='nb'?(i%2?'b':'n'):r;if(r==='r'&&i%3)continue;V.push({k,x:W/2+(i-(kol-1)/2)*58,y:(baas?215:78)+y*50,h:HP[k],f:rnd(0,6),duik:0,a:0})}});
  if(baas)V.push({k:'q',x:W/2,y:110,h:HP.q+golf*3,m:HP.q+golf*3,f:0,duik:0,a:0,baas:1});if(golf===1||baas)zetSchilden();dl.tekst(W/2,300,golfTekst(),'#ffd76a');if(golf>1)geluid.promo()};
 const vuur=()=>{for(const dx of dubbel>0?[-13,13]:[0])K.push({x:mx+dx,y:478});geluid.schot()};
 const begin=()=>{if(st==='wacht'){st='speel';nieuweGolf()}};
 let sleep=false;const neer=e=>{e.preventDefault();cv.setPointerCapture?.(e.pointerId);cv.focus({preventScroll:true});sleep=true;doel=dk.x(e);begin()},beweeg=e=>{if(sleep||e.pointerType==='mouse')doel=dk.x(e)},op=()=>{sleep=false},ta=e=>{const k={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[e.code];if(k){e.preventDefault();toetsen.add(k);begin()}else if(e.code==='Space'&&!e.target.closest?.('button,a')){e.preventDefault();begin()}},to=e=>{const k={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[e.code];if(k)toetsen.delete(k)};
 cv.addEventListener('pointerdown',neer);cv.addEventListener('pointermove',beweeg);cv.addEventListener('pointerup',op);cv.addEventListener('pointercancel',op);addEventListener('keydown',ta);addEventListener('keyup',to);
 const geraakt=()=>{if(knip>0||st!=='speel')return;levens--;knip=2;schok=.4;dubbel=0;geluid.bots();dl.knal(mx,500,28,['#fff','#ff6b81','#efbd59'],240);if(levens<=0){st='dood';dood=0}};
 const plof=v=>{const w=W0[v.k];s+=w;score(s);geluid.raak();dl.knal(v.x,v.y,v.baas?70:14,kind?['#b58cff','#ffe9b8','#fff']:['#5a4636','#e3a94a','#fff'],v.baas?380:190);dl.tekst(v.x,v.y-10,'+'+w,'#ffd76a');if(v.baas){schok=.6;levens=Math.min(mild?5:4,levens+1)}if(Math.random()<(v.baas?1:.07))G.push({x:v.x,y:v.y,k:Math.random()<.35?'♥':'♛'})};
 const stap=d=>{t+=d;dl.stap(d);schok=Math.max(0,schok-d);if(st==='wacht'||st==='uit')return;if(st==='dood'){if((dood+=d)>1.2){st='uit';klaar(s,golf>4)}return}if(st==='win'){if((volgende-=d)<=0){volgende=.28;dl.knal(rnd(60,dk.W-60),rnd(90,330),26,['#ffd76a','#ff6b81','#8be0ab','#7fb7ff'],260)}if((dood+=d)>3){st='uit';volgende=0;klaar(s,true,()=>{eind=0;st='speel';dood=0;nieuweGolf();cv.focus({preventScroll:true})})}return}
  const W=dk.W;kop=Math.max(0,kop-d);knip=Math.max(0,knip-d);dubbel=Math.max(0,dubbel-d);const tk=[...toetsen].reduce((a,b)=>a+b,0);if(tk)doel=klem(mx+tk*46,26,W-26);mx+=klem(klem(doel,26,W-26)-mx,-620*d,620*d);
  schiet-=d;if(schiet<=0&&kop<1.2){vuur();schiet=mild?.3:.36}
  for(const k of K)k.y-=640*d;const lang=V.filter(v=>!v.duik),snel=(mild?20:30)+golf*(mild?3:6)+(1-V.length/40)*24;let rand=false;
  for(const v of lang){if(v.baas){v.x=W/2+Math.sin(t*.8)*(W/2-70);v.y=110+Math.sin(t*1.7)*24;continue}v.x+=richting*snel*d;if(v.x<28&&richting<0||v.x>W-28&&richting>0)rand=true}
  if(rand){richting*=-1;for(const v of lang)if(!v.baas)v.y+=mild?12:17}
  /* Elk stuk valt aan zoals het in schaken beweegt. */
  if(kop<=0&&Math.random()<d*(mild?.35:.6+golf*.07)){const kan=lang.filter(v=>v.k!=='p'&&!v.baas||v.k==='p'&&Math.random()<.12);if(kan.length&&V.filter(v=>v.duik).length<(mild?1:2+golf/4)){const v=kan[Math.floor(rnd(0,kan.length))];v.duik=1;v.tx=v.x;v.ty=v.y;v.s=mx>v.x?1:-1;v.kl=0}}
  for(const v of V){if(!v.duik)continue;const g=(mild?125:190)+golf*7;
   if(v.k==='b'){v.x+=v.s*g*d;v.y+=g*d;if(v.x<26||v.x>W-26)v.s*=-1}
   else if(v.k==='n'){v.kl-=d;if(v.kl<=0){v.kl=.5;v.van=[v.x,v.y];const l=Math.random()<.5;v.naar=[klem(v.x+(mx>v.x?1:-1)*(l?84:42),30,W-30),v.y+(l?42:84)]}const u=1-klem(v.kl-.14,0,.36)/.36;v.x=v.van[0]+(v.naar[0]-v.van[0])*u;v.y=v.van[1]+(v.naar[1]-v.van[1])*u-Math.sin(u*Math.PI)*34}
   else if(v.k==='r'){v.kl+=d;if(v.kl<.55)v.x=v.tx+Math.sin(v.kl*60)*3;else v.y+=g*2.1*d}
   else v.y+=g*.75*d;
   if(Math.hypot(v.x-mx,v.y-500)<38){geraakt();v.h=0;v.stil=1}if(v.y>560){v.duik=0;v.y=60;v.x=klem(v.x,40,W-40)}}
  if(lang.some(v=>!v.baas&&v.y>455)){levens=1;knip=0;geraakt()}
  const boos=V.filter(v=>v.k!=='n');if(kop<=0&&boos.length&&Math.random()<d*((mild?.45:.95)+golf*(mild?.05:.13))){const v=boos[Math.floor(rnd(0,boos.length))];if(v.baas)for(const a of [-1,0,1])B.push({x:v.x,y:v.y+34,vx:a*85});else B.push({x:v.x,y:v.y+20,vx:0})}
  for(const b of B){b.y+=(mild?170:245+golf*6)*d;b.x+=b.vx*d;if(Math.abs(b.x-mx)<23&&b.y>480&&b.y<524){b.weg=1;geraakt()}}
  for(const m of M)if(m.h>0){for(const q of [...K,...B])if(!q.weg&&Math.abs(q.x-m.x)<19&&Math.abs(q.y-m.y)<20){q.weg=1;if(B.includes(q)){m.h--;dl.knal(m.x,m.y,6,['#fffaf0','#b98a4a'],110)}}}
  for(const k of K){if(k.weg)continue;const v=V.find(v=>v.h>0&&Math.abs(v.x-k.x)<(v.baas?46:23)&&Math.abs(v.y-k.y)<(v.baas?46:24));if(v){k.weg=1;v.h--;v.a=.12;if(v.h<=0)plof(v);else dl.knal(k.x,k.y,4,['#fff'],90)}}
  for(const g of G){g.y+=120*d;if(Math.hypot(g.x-mx,g.y-500)<38){g.weg=1;geluid.promo();if(g.k==='♥')levens=Math.min(mild?5:4,levens+1);else{dubbel=9;dl.tekst(mx,450,T.promo,'#ffd76a')}}}
  for(const v of V)v.a=Math.max(0,v.a-d);V=V.filter(v=>v.h>0);K=K.filter(k=>!k.weg&&k.y>-20);B=B.filter(b=>!b.weg&&b.y<560);G=G.filter(g=>!g.weg&&g.y<560);
  if(!V.length&&eind&&golf>=DOEL){/* Vier golven gehaald: het kasteel is gered. */st='win';dood=0;volgende=0;K=[];B=[];s+=levens*100;score(s);geluid.promo();dl.tekst(W/2,250,T.gered,'#ffd76a');return}
  if(!V.length){volgende+=d;if(volgende>1.1){volgende=0;nieuweGolf()}}};
 const teken=()=>{const W=dk.W;dk.wis();c.save();if(schok>0)c.translate(rnd(-8,8)*schok*2,rnd(-8,8)*schok*2);decor(c,W,t*14,t,kind,Math.floor(Math.max(0,golf-1)/2)+(kind?2:0));
  for(const m of M)if(m.h>0){c.globalAlpha=.4+m.h*.15;beeld(c,schild,m.x,m.y,46);c.globalAlpha=1}
  for(const v of V){const z=v.baas?104:v.k==='p'?46:52,h=v.duik&&v.k==='b'?v.s*-.35:Math.sin(t*3+v.f)*.06;if(v.duik&&v.k==='r'&&v.kl<.55){c.fillStyle='#ff4d4d33';c.fillRect(v.x-22,v.y,44,540-v.y)}if(v.a>0)c.filter='brightness(2.2)';beeld(c,im(v.k),v.x,v.y+Math.sin(t*3+v.f)*3,z,h);c.filter='none';if(kind)ogen(c,v.x,v.y+z*(v.k==='n'?-.02:.02)+Math.sin(t*3+v.f)*3,z,t+v.f,v.duik||v.baas);if(v.baas){c.fillStyle='#0007';c.fillRect(v.x-50,v.y-70,100,8);c.fillStyle='#ff6b81';c.fillRect(v.x-50,v.y-70,100*v.h/v.m,8)}}
  for(const k of K){c.fillStyle='#ffd76a';c.beginPath();c.roundRect(k.x-3,k.y-11,6,20,3);c.fill();c.fillStyle='#fff';c.fillRect(k.x-1,k.y-8,2,12)}
  for(const b of B){c.fillStyle=kind?'#ff7bd0':'#ff5b45';c.globalAlpha=.3;c.beginPath();c.arc(b.x,b.y,12,0,TAU);c.fill();c.globalAlpha=1;c.beginPath();c.arc(b.x,b.y,6.5,0,TAU);c.fill();c.fillStyle='#fff8';c.beginPath();c.arc(b.x-2,b.y-2,2,0,TAU);c.fill()}
  for(const g of G){c.fillStyle='#ffd76a44';c.beginPath();c.arc(g.x,g.y,24,0,TAU);c.fill();woord(c,g.k,g.x,g.y+10,28,g.k==='♥'?'#ff6b81':'#ffd76a')}
  if(st!=='dood'&&st!=='uit'&&!(knip>0&&Math.floor(t*14)%2)){if(dubbel>0){c.globalAlpha=.3;c.fillStyle='#ffd76a';c.beginPath();c.arc(mx,502,44,0,TAU);c.fill();c.globalAlpha=1}beeld(c,kast,mx,504,72,klem((doel-mx)/500,-.12,.12));rond(c,gz,mx,500,16,'#efbd59')}
  dl.teken(c);c.restore();woord(c,String(s),W/2,42,34);for(let i=0;i<levens;i++)woord(c,'♥',24+i*27,38,24,'#ff6b81');if(golf)woord(c,golfTekst(),W-66,36,17,'#ffd76a');
  if(st==='wacht')tekstvak(c,T.sleep,W/2,280,W-50,Math.min(26,W/15))};
 zetSchilden();const weg=lus(stap,teken);score(0);cv.focus({preventScroll:true});return {stop(){weg();dk.weg();removeEventListener('keydown',ta);removeEventListener('keyup',to)},_:()=>({V,B,s,levens,golf,st,mx,W:dk.W,G,ga:x=>{doel=x},begin})};
}
return {vlieg,invasie,geluidAan:()=>!stil,zetGeluid:a=>{stil=!a;try{localStorage.setItem('schaakspel-stil',a?'0':'1')}catch{}}};
})();

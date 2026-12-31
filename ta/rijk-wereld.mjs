/* De loopwereld van het rijk, getekend met Phaser (MIT, vendor/phaser). Deze module weet niets van schaken of voortgang:
   ze toont een gebied, laat je rondlopen en meldt via 'op' met wie je praat. Al het andere staat in rijk.mjs. */
const TB=128,TH=64,iso=(x,y)=>[(x-y)*TB/2,(x+y)*TH/2],DIAG=[[1,0],[0,1],[-1,0],[0,-1],[1,-1],[-1,1],[-1,-1],[1,1]];
let laden=null;const haalPhaser=app=>laden??=new Promise((ja,nee)=>{if(window.Phaser)return ja();const s=document.createElement('script');s.src=app+'vendor/phaser/phaser.min.js';s.onload=()=>window.Phaser?ja():nee(Error('phaser'));s.onerror=()=>{laden=null;nee(Error('phaser'))};document.head.append(s)});
/* Kortste weg over vrije tegels. Schuin mag alleen als je niet door een hoek snijdt. */
export function zoekPad(vrij,van,naar,dichtbij=false){
 const k=(x,y)=>x+','+y,af=new Map([[k(...van),0]]),uit=new Map(),rij=[[0,van]];const raak=(x,y)=>dichtbij?Math.max(Math.abs(x-naar[0]),Math.abs(y-naar[1]))<=1:x===naar[0]&&y===naar[1];
 while(rij.length){rij.sort((a,b)=>a[0]-b[0]);const [d,[x,y]]=rij.shift();if(raak(x,y)){const p=[];let n=k(x,y);while(uit.has(n)){p.unshift(n.split(',').map(Number));n=uit.get(n)}return p}if(d>af.get(k(x,y)))continue;
  for(const [dx,dy] of DIAG){const a=x+dx,b=y+dy;if(!vrij(a,b)||dx&&dy&&!(vrij(x+dx,y)&&vrij(x,y+dy)))continue;const n=d+(dx&&dy?1.45:1);if(n<(af.get(k(a,b))??1e9)){af.set(k(a,b),n);uit.set(k(a,b),k(x,y));rij.push([n,[a,b]])}}}
 return null;
}
/* Vloer en hindernissen uit de gegevens: ook gebruikt door de test. */
export function rooster(L){
 const v=Array.from({length:L.h},()=>Array(L.b).fill(L.vloer));for(const [c,x,y,b,h] of L.v)for(let j=y;j<y+h;j++)for(let i=x;i<x+b;i++)if(v[j]?.[i]!==undefined)v[j][i]=c;
 const dicht=new Set();for(let y=0;y<L.h;y++)for(let x=0;x<L.b;x++)if(/[~= ]/.test(v[y][x]))dicht.add(x+','+y);
 if(L.muur){for(let x=0;x<L.b;x++)dicht.add(x+',0');for(let y=0;y<L.h;y++)dicht.add('0,'+y)}
 for(const [b,x,y,s] of L.o){if(s===0)continue;dicht.add(x+','+y);if(b==='prop-fountain')for(const [i,j] of [[1,0],[0,1],[1,1]])dicht.add((x+i)+','+(y+j))}
 for(const w of L.w)dicht.add(w.x+','+w.y);dicht.add(L.kist.join());return {v,dicht};
}
const basis=h=>h.replace(/-\d+$/,''),blad=h=>/-\d+$/.test(h)?h:'w';
export async function maakWereld({houder,app,map=app+'assets/rijk/',coach='',level,vloer,stil,op}){
 await haalPhaser(app);const P=window.Phaser;let scene=null,doel=null,nu=null,wacht=null,klaarF;const klaar=new Promise(f=>klaarF=f);
 const dpr=()=>Math.min(2,window.devicePixelRatio||1),maat=()=>[houder.clientWidth||innerWidth,houder.clientHeight||innerHeight];
 class Rijk extends P.Scene{
  constructor(){super('rijk')}
  preload(){if(coach)this.load.spritesheet('coach',coach,{frameWidth:360,frameHeight:360});this.load.image('ridderfiguur',app+'assets/rijk/ridder-figuur.webp');this.load.atlas('w',map+'wereld.webp',map+'wereld.json')}
  create(){
   const F=this.textures.get('w');this.meta={};for(const [n,f] of Object.entries(F.frames))this.meta[n]=f.customData||{};
   for(const p of ['player','player-alt','ridder'])for(const r of ['SE','SW','NW','NE'])this.anims.create({key:p+r,frames:[1,2,3,4].map(i=>({key:'w',frame:p+'-'+r+'-'+i})).filter(f=>F.has(f.frame)),frameRate:8,repeat:-1});
   for(const [k,r] of [['fire',8],['portal',5],['unlock',7],['spark',9]])this.anims.create({key:k,frames:[1,2,3,4].map(i=>({key:'w',frame:'effect-'+k+'-'+i})),frameRate:r,repeat:k==='unlock'||k==='spark'?0:-1});
   this.toets=this.input.keyboard?.addKeys({l:'LEFT',r:'RIGHT',o:'UP',n:'DOWN'},false)||{};this.code=new Set();
   const af=e=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||!this.actief)return;const k={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'o',ArrowDown:'n',KeyA:'l',KeyD:'r',KeyW:'o',KeyS:'n'}[e.code];if(k){this.code.add(k);this.pad=[];this.straks=null;e.preventDefault()}else if((e.code==='Space'||e.code==='KeyE'||e.code==='Enter')&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A'){e.preventDefault();op.doe()}};
   const los=e=>{const k={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'o',ArrowDown:'n',KeyA:'l',KeyD:'r',KeyW:'o',KeyS:'n'}[e.code];if(k)this.code.delete(k)};addEventListener('keydown',af);addEventListener('keyup',los);addEventListener('blur',()=>this.code.clear());
   this.input.on('pointerdown',p=>this.tik(p));this.input.on('pointermove',p=>{if(p.isDown&&this.tegelVan(p).join()!==this.laatsteTik)this.tik(p,true)});
   scene=this;klaarF();if(wacht){const w=wacht;wacht=null;w()}
  }
  beeld(n,x,y,o={}){const [a,b]=iso(x,y),m=pivot[n]||{p:[.5,1],q:1},s=this.add.image(a+(o.dx||0),b+(o.dy??16),'w',n).setOrigin(m.p[0],m.p[1]).setScale((o.s||1)/m.q);s.setDepth(b+(o.d||0));this.groep.push(s);return s}
  /* Alles van het scherm: wereld en bord delen één podium. */
  leeg(){this.tweens.killAll();this.time.removeAllEvents();for(const x of [...this.children.list])x.destroy();this.groep=[];this.gast=[];this.lagen=[];this.gloed=this.pijl=null}
  bouw(id,plek,speler){
   this.beurt=(this.beurt||0)+1;this.leeg();this.id=id;const L=level[id];this.L=L;const {v,dicht}=rooster(L);this.dicht=dicht;this.wie=speler;
   this.omgeving(id,L,v);
   for(let y=0;y<L.h;y++)for(let x=0;x<L.b;x++){const t=this.beeld(vloer[v[y][x]],x,y,{dy:0});t.setDepth(-8000+x+y);if(/[~=]/.test(v[y][x])&&!stil())this.tweens.add({targets:t,alpha:.82,duration:1500+(x*7+y*13)%9*120,yoyo:true,repeat:-1})}
   if(L.muur){for(let x=1;x<L.b;x+=2)this.muur('structure-wall-nw-se',x,0,1,0);for(let y=1;y<L.h;y+=2)this.muur('structure-wall-ne-sw',0,y,0,1);this.beeld('structure-pillar',0,0,{dy:26,s:1.1}).setDepth(-20)}
   for(const [b,x,y,s] of L.o){if(b==='vuur'){const f=this.beeld('effect-fire-2',x,y,{dy:14});f.destroy();this.vuur(x,y,14);continue}
    const groot=b==='prop-fountain',i=this.beeld(b,x+(groot?.5:0),y+(groot?.5:0),{dy:groot?52:/^structure/.test(b)?26:/oak|pine|willow/.test(b)?18:/flowers|bush|reeds|boulder|rock|crate|barrels|chest|bench|bed|desk|fence|log/.test(b)?24:18,d:s===0?-30:groot?20:0});
    if(b==='prop-torch')this.vuur(x,y,-62,.55);if(/oak|willow|pine/.test(b)&&!stil())this.tweens.add({targets:i,angle:{from:-.7,to:.7},duration:2600+(x*31+y*17)%7*230,yoyo:true,repeat:-1,ease:'Sine.inOut'})}
   this.zetUitdager(plek);this.zetSpoor();this.bew={};L.w.forEach((w,i)=>this.bewoner(w,i));
   this.kist=this.beeld('prop-chest-'+(op.kistOpen(id)?'open':'closed'),...L.kist,{dy:26});
   /* speler */
   const p=plek&&this.vrij(...plek)?plek:L.start;this.x=p[0];this.y=p[1];this.pad=[];this.bezig=false;this.kant='SE';this.sch=this.schaduw(...p,50);const [a,b]=iso(...p);this.ik=this.add.sprite(a,b+14,blad(speler),basis(speler)+'-SE-2').setOrigin(.5,1).setScale(1/1.35);this.groep.push(this.ik);this.ik.setDepth(b+1);
   this.gast=[];const c=this.cameras.main;c.setBounds(...this.grens());this.zoom();c.startFollow(this.ik,true,.12,.12,0,40);if(!this.wiel){this.wiel=1;const dichter=f=>{if(this.id==='bord')return;this.loep=Math.max(.8,Math.min(1.7,(this.loep||1)*f));this.zoom()};this.input.on('wheel',(p,o,x,y)=>dichter(y>0?.92:1.087));let af=0;this.input.addPointer(1);this.input.on('pointermove',()=>{const [p,q]=[this.input.pointer1,this.input.pointer2];if(!p?.isDown||!q?.isDown){af=0;return}const d=Math.hypot(p.x-q.x,p.y-q.y);if(af)dichter(d/af);af=d})}c.centerOn(a,b);if(!stil())c.fadeIn(450,8,14,28);this.sfeer(id);this.metgezel();
  }
  /* Een bewoner is één geschilderd beeld dat pas geladen wordt als je zijn gebied binnenkomt. */
  async plaatje(f){const k='bew'+f;if(!this.textures.exists(k)){const i=new Image();i.src=app+'assets/rijk/bew/'+f+'.webp';await i.decode();if(!this.textures.exists(k))this.textures.addImage(k,i)}return k}
  async bewoner(w,n){if(w.f===this.mee)return;const beurt=this.beurt;try{const k=await this.plaatje(w.f);if(beurt!==this.beurt||w.f===this.mee)return;const [a,b]=iso(w.x,w.y),s=this.schaduw(w.x,w.y,44),i=this.add.image(a,b+13,k).setOrigin(.5,1).setScale(1/1.35).setDepth(b);this.groep.push(i);this.bew[n]=[i,s];if(!stil())this.tweens.add({targets:i,scaleY:i.scaleY*1.018,duration:1300+w.x*40,yoyo:true,repeat:-1,ease:'Sine.inOut'})}catch(e){console.warn('bewoner',w.f)}}
  /* Een aanwijzing: een blaadje perkament op een stille plek, met af en toe een gouden glinstering. */
  zetSpoor(){this.sp=null;this.spd=[];if(!this.spoor)return;const L=this.L,vol=new Set([...L.o.map(o=>o[1]+','+o[2]),...L.w.map(w=>w.x+','+w.y)]),V=(i,j)=>i>=0&&j>=0&&i<L.b&&j<L.h&&!this.dicht.has(i+','+j),druk=[L.start,...L.post,L.poort,L.kist,...L.w.map(w=>[w.x,w.y]),...(this.ud?[this.ud]:[])],k=[];
   for(let y=0;y<L.h;y++)for(let x=0;x<L.b;x++)if(V(x,y)&&![[1,0],[0,1],[1,1],[2,1],[1,2],[2,2]].some(([i,j])=>vol.has((x+i)+','+(y+j)))){const d=Math.min(...druk.map(([a,b])=>Math.hypot(a-x,b-y)));if(d>=1)k.push([Math.min(d,2.9)+Math.hypot(x-L.start[0],y-L.start[1])*.12,x,y])}k.sort((a,b)=>b[0]-a[0]);
   for(const [,x,y] of k){this.dicht.add(x+','+y);if([...L.post,L.poort].every(p=>zoekPad(V,L.start,p))&&zoekPad(V,L.start,L.kist,true)&&zoekPad(V,L.start,[x,y],true)){this.sp=[x,y];break}this.dicht.delete(x+','+y)}if(!this.sp)return;
   const [a,b]=iso(...this.sp),gl=this.add.ellipse(a,b+4,84,42,0xffd25a,.3).setDepth(-60).setBlendMode('ADD'),g=this.add.graphics({x:a,y:b}).setDepth(b);g.fillStyle(0x000000,.3).fillEllipse(3,9,46,20);g.fillStyle(0xf4e3b8).lineStyle(2,0x8a6a35).fillPoints([{x:-24,y:2},{x:0,y:-12},{x:25,y:0},{x:2,y:15}],true).strokePoints([{x:-24,y:2},{x:0,y:-12},{x:25,y:0},{x:2,y:15}],true,true);g.lineStyle(1.6,0x8a6a35,.8).lineBetween(-12,2,4,-6).lineBetween(-7,5,11,-4).lineBetween(-2,8,10,2);g.fillStyle(0xb0281e).fillCircle(14,3,4);
   const st=this.add.star(a,b-26,4,3,15,0xfff3c0).setDepth(6000).setBlendMode('ADD');this.groep.push(gl,g,st);this.spd=[gl,g,st];if(stil())return;this.tweens.add({targets:gl,alpha:.75,scale:1.18,duration:950,yoyo:true,repeat:-1});st.setScale(0);this.tweens.add({targets:st,scale:{from:0,to:1.25},angle:120,duration:520,yoyo:true,repeat:-1,repeatDelay:1300,ease:'Sine.inOut'})}
  raap(){if(!this.sp)return;this.dicht.delete(this.sp.join());this.sp=null;this.spoor=0;this.dichtbij='';for(const o of this.spd)this.tweens.add({targets:o,y:'-=60',alpha:0,duration:500,onComplete:()=>o.destroy()})}
  /* Een reizende uitdager wacht dicht bij het begin, met een bliksem boven het hoofd. */
  async zetUitdager(plek){this.ud=null;if(!this.uitd)return;const L=this.L,van=plek&&!this.dicht.has(plek.join())?plek:L.start,V=(i,j)=>i>=0&&j>=0&&i<L.b&&j<L.h&&!this.dicht.has(i+','+j),bezet=new Set([L.start,...L.post,L.poort,L.kist,van].map(p=>p.join())),k=[];
   for(let y=0;y<L.h;y++)for(let x=0;x<L.b;x++){const d=Math.max(Math.abs(x-van[0]),Math.abs(y-van[1]));if(d>2&&d<7&&V(x,y)&&!bezet.has(x+','+y))k.push([d,x,y])}k.sort((a,b)=>a[0]-b[0]);
   for(const [,x,y] of k){this.dicht.add(x+','+y);if([...L.post,L.poort].every(p=>zoekPad(V,van,p))&&zoekPad(V,van,L.kist,true)){this.ud=[x,y];break}this.dicht.delete(x+','+y)}if(!this.ud)return;
   const beurt=this.beurt;try{const t=await this.plaatje((coach.includes('mahal')||this.textures.get('w').has('prop-cart')?'23-':'22-')+this.uitd);if(beurt!==this.beurt||!this.ud)return;const [a,b]=iso(...this.ud);this.schaduw(...this.ud,48);const i=this.add.image(a,b+13,t).setOrigin(.5,1).setScale(1.05/1.35).setDepth(b),c=this.add.container(a,b-i.displayHeight-6).setDepth(6000),g=this.add.graphics();g.fillStyle(0xe0463a).fillCircle(0,0,17).fillTriangle(-8,13,8,13,0,27).fillStyle(0xffffff).fillPoints([{x:3,y:-11},{x:-7,y:2},{x:-1,y:2},{x:-3,y:11},{x:7,y:-3},{x:1,y:-3}],true);c.add(g);this.groep.push(i,c);if(!stil())this.tweens.add({targets:c,y:c.y-9,duration:560,yoyo:true,repeat:-1,ease:'Sine.inOut'})}catch{}}
  /* Van één tekening maken we een galop: poten zwaaien, rug veert, staart zwiept. Beeld 0-7 is lopen, 8-11 is stilstaan. */
  async loopblad(f){const k='gang'+f;if(this.textures.exists(k))return k;const b=await this.plaatje(f),o=this.textures.get(b).getSourceImage(),q=Math.min(1,150/o.height),H=Math.round(o.height*q),B=Math.round(o.width*q),M=Math.round(B*.16),W=B+2*M,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},a=mk(W,H),ca=a.getContext('2d',{willReadFrequently:true});ca.drawImage(o,M,0,B,H);const van=ca.getImageData(0,0,W,H).data,uit=mk(W*12,H),cu=uit.getContext('2d'),heup=H*.6;
   for(let n=0;n<12;n++){const na=ca.createImageData(W,H),d=na.data,loop=n<8,h=loop?n/8*6.2832:(n-8)/4*6.2832,S=Math.sin(h);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=(x-M)/B;let dx=0,dy=0;
     if(loop){const v=Math.cos(Math.PI*Math.min(1,Math.max(0,u)));if(y>heup){const t=(y-heup)/(H-heup);dx=-S*v*t*B*.15;dy=Math.max(0,Math.cos(h)*v)*t*H*.05}else dy=Math.sin(h+1)*v*H*.012;if(u<.3&&y<heup)dx+=Math.cos(h)*(.3-u)*B*.1}
     else if(u<.34&&y<heup*1.05)dx=S*(.34-u)*(1-y/heup*.6)*B*.2;
     const fx=x-dx,fy=y+dy,x0=Math.floor(fx),y0=Math.floor(fy);if(x0<0||y0<0||x0>=W-1||y0>=H-1)continue;const p=fx-x0,r=fy-y0,g=(y0*W+x0)*4,m=(y*W+x)*4,A=(1-p)*(1-r),C=p*(1-r),D=(1-p)*r,E=p*r,a0=van[g+3]*A,a1=van[g+7]*C,a2=van[g+W*4+3]*D,a3=van[g+W*4+7]*E,som=a0+a1+a2+a3;if(som<1)continue;
     for(let c=0;c<3;c++)d[m+c]=(van[g+c]*a0+van[g+4+c]*a1+van[g+W*4+c]*a2+van[g+W*4+4+c]*a3)/som;d[m+3]=som}
    const t=mk(W,H);t.getContext('2d').putImageData(na,0,0);cu.drawImage(t,n*W,0)}
   if(this.textures.exists(k))return k;const x=this.textures.addCanvas(k,uit);for(let n=0;n<12;n++)x.add(n,0,n*W,0,W,H);x.customData={q};return k}
  /* De dierenvriend loopt soepel achter je aan, houdt afstand, versnelt als je wegloopt en verveelt zich als je blijft staan. */
  async metgezel(){const f=this.mee;this.dier=null;if(!f)return;const beurt=this.beurt,benen=/^05-[1356]$|^08-5$/.test(f),uil=f==='05-4';try{const k=benen?await this.loopblad(f):await this.plaatje(uil?'05-4v':f);if(beurt!==this.beurt)return;const p=DIAG.map(([i,j])=>[this.x+i,this.y+j]).find(([i,j])=>this.vrij(i,j))||[this.x,this.y],[a,b]=iso(...p),s=this.schaduw(...p,34),q=benen?this.textures.get(k).customData.q:1,i=this.add.image(a,b+13,k,benen?8:undefined).setOrigin(.5,1).setScale(.86/1.35/q).setDepth(b);this.groep.push(i);
   this.dier={i,s,a,b,p,ta:a,tb:b,v:0,fase:0,rust:0,kijk:3,sch:i.scaleX,benen,uil,hoog:uil?26:0};if(!this.gangklok){this.gangklok=1;this.events.on('update',(t,dt)=>this.gang(Math.min(60,dt)/1000))}}catch{}}
  volg(x,y){const d=this.dier;if(!d||d.p[0]===x&&d.p[1]===y)return;[d.ta,d.tb]=iso(x,y);d.p=[x,y]}
  gang(dt){const d=this.dier;if(!d?.i.scene)return;const dx=d.ta-d.a,dy=d.tb-d.b,l=Math.hypot(dx,dy);const doel=l<1.5?0:Math.min(420,Math.max(70,l*3.6));d.v+=(doel-d.v)*Math.min(1,dt*9);
   const st=Math.min(l,d.v*dt);if(l>1.5){d.a+=dx/l*st;d.b+=dy/l*st;if(Math.abs(dx)>5)d.i.setFlipX(dx<0)}d.fase+=st/(d.benen?58:46);d.rust=l<1.5?d.rust+dt:0;const loopt=d.rust<.09&&d.v>25;let hoog=d.hoog,rek=1,hel=0;
   if(d.benen){d.i.setFrame(loopt?Math.floor(d.fase*8)%8:8+Math.floor(d.rust*(d.rust%7<2.4?7:2.2))%4);if(loopt)hoog+=Math.max(0,Math.sin(d.fase*6.2832))*5}
   else if(d.uil){hoog+=Math.sin(performance.now()/300)*4+(loopt?8:0);hel=loopt?.16:0;rek=1+Math.sin(performance.now()/(loopt?55:150))*.03}
   else if(loopt){const v=d.fase%1,o=Math.sin(v*Math.PI);hoog+=o*13;rek=.92+o*.14;hel=(v-.5)*-.22}
   if(!loopt){rek*=1+Math.sin(performance.now()/620)*.013;if(d.rust>d.kijk){d.kijk=d.rust+2.5+Math.random()*5;if(Math.random()<.5)d.i.setFlipX(!d.i.flipX)}}else d.kijk=3;
   if(stil()){hoog=d.hoog;rek=1;hel=0}d.hel=(d.hel||0)+(hel*(d.i.flipX?-1:1)-(d.hel||0))*Math.min(1,dt*12);
   d.i.setPosition(d.a,d.b+13-hoog).setDepth(d.b).setRotation(d.hel).setScale(d.sch/Math.sqrt(rek),d.sch*rek);d.s.setPosition(d.a,d.b+12).setScale(1-hoog/90).setDepth(d.s.depth)}
  /* Buiten het speelveld loopt het landschap door: water en paden lopen verder, achteraan staan bomen, vooraan enkel laag groen, en alles verdwijnt in de nevel. */
  omgeving(id,L,v){
   const [thema,hoog,laag,dicht]={marsh:['q',['nature-willow','nature-willow','nature-reeds'],['nature-reeds','nature-fallen-log'],.2],'dragon-mountain':['D',['nature-boulder','nature-rock-cluster'],['nature-rock-cluster','nature-boulder'],.17],'black-tower':['D',['nature-boulder','nature-rock-cluster','nature-fallen-log'],['nature-rock-cluster'],.13],knightwood:['f',['nature-oak','nature-pine','nature-oak'],['nature-bush','nature-flowers'],.27],'kings-valley':['M',['nature-pine','nature-pine','nature-boulder'],['nature-flowers','nature-bush'],.15],pawnlands:['g',['nature-oak','nature-oak','nature-bush'],['nature-flowers','nature-bush'],.12]}[id]||['g',['nature-oak','nature-pine','nature-bush'],['nature-flowers','nature-bush'],.18];
   const M=13,[gx,gy,gb,gh]=this.grens(),toeval=(x,y)=>{const n=Math.sin(x*127.1+y*311.7+id.length*17)*43758.5453;return n-Math.floor(n)};
   for(let y=-M;y<L.h+M;y++)for(let x=-M;x<L.b+M;x++){if(x>=0&&y>=0&&x<L.b&&y<L.h)continue;const [a,b]=iso(x,y);if(a<gx-130||a>gx+gb+130||b<gy-60||b>gy+gh+260)continue;
    const ver=Math.max(-x,-y,x-L.b+1,y-L.h+1),rand=v[Math.max(0,Math.min(L.h-1,y))][Math.max(0,Math.min(L.b-1,x))],buiten=/[a-zA-Z~=]/.test(rand)&&!/[iClhtq]/.test(rand)&&!(L.muur&&(x<0||y<0)),k=buiten?rand:thema,licht=Math.max(.3,1-ver*.07),kleur=(Math.round(255*licht*.94)<<16)|(Math.round(255*licht*.97)<<8)|Math.min(255,Math.round(255*(licht*.9+.1))),mist=Math.max(0,Math.min(1,(M-ver)/4));
    this.beeld(vloer[k],x,y,{dy:0}).setDepth(-8600+(x+y)*.5).setTint(kleur).setAlpha(mist);
    const voor=x>=L.b||y>=L.h,r=toeval(x,y);if(/[~=pdcs]/.test(k)||r>dicht)continue;const l=voor&&ver<6?laag:ver>1?hoog:laag,n=l[Math.floor(toeval(y,x)*l.length)];
    this.beeld(n,x,y,{dy:/oak|pine|willow/.test(n)?18:24}).setDepth(voor?b+1:-900+(x+y)*.5).setTint(kleur).setAlpha(mist)}
  }
  grens(){const L=this.L,m=260;return [-(L.h)*64-m,-220-m*.4,(L.b+L.h)*64+m*2,(L.b+L.h)*32+300+m*.9]}
  muur(n,x,y,dx,dy){const [a,b]=iso(x+dx*.5,y+dy*.5),m=pivot[n],s=this.add.image(a,b+44,'w',n).setOrigin(.5,1).setScale(1.06/m.q);s.setDepth(-40+(x+y)*.1);this.groep.push(s)}
  schaduw(x,y,b){const [a,c]=iso(x,y),s=this.add.ellipse(a,c+12,b,b*.42,0,.32).setDepth(-50);this.groep.push(s);return s}
  vuur(x,y,dy,s=.9){const [a,b]=iso(x,y),f=this.add.sprite(a,b+dy,'w','effect-fire-2').setOrigin(.5,1).setScale(s/1.35).setDepth(b+2);if(!stil())f.play({key:'fire',startFrame:(x+y)%4});const l=this.add.ellipse(a,b+14,190,90,0xffa640,.13).setDepth(-60).setBlendMode('ADD');this.groep.push(f,l)}
  sfeer(id){if(stil())return;const soort={knightwood:[0xd8ff9a,26,1],marsh:[0x9affd0,30,1],'dragon-mountain':[0xff8a3a,30,1],'black-tower':[0xb58cff,18,1],pawnlands:[0xfff3b0,14,0],'kings-valley':[0xcfe4ff,20,1]}[id];if(!soort)return;const [x,y,b,h]=this.grens();
   for(let i=0;i<soort[1];i++){const c=this.add.circle(x+Math.random()*b,y+Math.random()*h,1.5+Math.random()*2.4,soort[0],.85).setDepth(5000).setBlendMode('ADD');this.groep.push(c);this.tweens.add({targets:c,x:'+='+(Math.random()*160-80),y:'-='+(40+Math.random()*120),alpha:{from:.9,to:0},duration:2600+Math.random()*3600,delay:Math.random()*3000,repeat:-1})}}
  zoom(){const [w,h]=maat();if(this.id==='bord'){const smal=w<821,vw=smal?w:w-330,vh=smal?h-215:h,dk=!!this.B?.vuur?.length,H=dk?(smal?880:985):720,z=Math.min(vw/1070,vh/H)*dpr(),c=this.cameras.main,F=this.F=smal?Math.max(1,Math.min(1.6,vh*dpr()/z/(dk?860:700))):1;c.setZoom(z,z*F);const [,m]=iso(3.5,3.5);c.centerOn(smal?0:-165*dpr()/z,m-20-(dk?(smal?95:122):0)-(smal?95*dpr()/z/F:0));this.recht?.forEach(o=>o.scene&&(o.scaleY=o.scaleX/F));return}const z=Math.max(.5,Math.min(.9,Math.min(w/980,h/640)*.8));this.cameras.main.setZoom((w<600?.6:z)*(this.loep||1)*dpr())}
  vrij(x,y){return x>=0&&y>=0&&x<this.L.b&&y<this.L.h&&!this.dicht.has(x+','+y)&&!this.gast.some(g=>g.x===x&&g.y===y)}
  tegelVan(p){const w=this.cameras.main.getWorldPoint(p.x,p.y),a=w.x/64,b=w.y/32;return [Math.round((a+b)/2),Math.round((b-a)/2)]}
  /* Tik op iemand (ook op het hoofd) of op een tegel. */
  tik(p,sleep=false){if(this.id==='bord'){if(sleep||!this.kan?.length)return;const w=this.cameras.main.getWorldPoint(p.x,p.y),l=this.kan.map(i=>{const [a,b]=iso(i%8,i>>3);return [i,Math.hypot((w.x-a)/2,w.y-b+6)]}).sort((a,b)=>a[1]-b[1])[0];if(l[1]<46)this.bordTik(l[0]);return}
   if(!this.actief)return;const w=this.cameras.main.getWorldPoint(p.x,p.y),d=this.plekken().map(q=>{const [a,b]=iso(q.x,q.y);return [q,Math.abs(w.x-a)<46&&w.y>b-120&&w.y<b+30?Math.abs(w.x-a)+Math.abs(w.y-b+45)*.4:1e9]}).sort((a,b)=>a[1]-b[1])[0];
   const t=this.tegelVan(p);this.laatsteTik=t.join();if(!sleep&&d&&d[1]<1e9)return this.naarPlek(d[0]);this.straks=null;const L=this.L,x=Math.max(0,Math.min(L.b-1,t[0])),y=Math.max(0,Math.min(L.h-1,t[1])),weg=zoekPad((a,b)=>this.vrij(a,b),this.van(),[x,y],!this.vrij(x,y));if(weg){this.pad=weg;if(!sleep)this.merk(x,y)}}
  van(){return this.bezig?this.naar:[this.x,this.y]}
  merk(x,y){const [a,b]=iso(x,y),e=this.add.ellipse(a,b,54,26).setStrokeStyle(3,0xffd98d).setDepth(-70);this.tweens.add({targets:e,scale:1.5,alpha:0,duration:420,onComplete:()=>e.destroy()})}
  naarPlek(q){if(this.bij(q)&&!this.bezig){this.kijk(q);return op.doe(q)}const w=zoekPad((a,b)=>this.vrij(a,b),this.van(),[q.x,q.y],true);if(!w)return;this.pad=w;this.straks=q;if(!w.length&&!this.bezig){this.straks=null;op.doe(q)}}
  bij(q){return Math.max(Math.abs(q.x-this.x),Math.abs(q.y-this.y))<=1}
  plekken(){return [...this.gast.map(g=>({...g.q,x:g.x,y:g.y})),...this.L.w.map((w,i)=>({soort:'w',i,x:w.x,y:w.y,naam:w.n,f:w.f})).filter(w=>w.f!==this.mee),...(this.sp?[{soort:'spoor',x:this.sp[0],y:this.sp[1]}]:[]),...(this.ud?[{soort:'uitdager',n:this.uitd,x:this.ud[0],y:this.ud[1]}]:[]),{soort:'kist',x:this.L.kist[0],y:this.L.kist[1]},...(this.poort?[{soort:'poort',x:this.L.poort[0],y:this.L.poort[1]}]:[])]}
  kijk(q){const s=(q.x-q.y)-(this.x-this.y),h=(q.x+q.y)-(this.x+this.y);this.kant=h<0&&Math.abs(h)>=Math.abs(s)?(s<0?'NW':'NE'):s<0?'SW':'SE';this.stilstaan()}
  stilstaan(){this.ik.stop();this.ik.setFrame(basis(this.wie)+'-'+this.kant+'-2')}
  stap(dx,dy){const nx=this.x+dx,ny=this.y+dy;if(!this.vrij(nx,ny)||dx&&dy&&!(this.vrij(nx,this.y)&&this.vrij(this.x,ny)))return false;const [a,b]=iso(nx,ny),sx=dx-dy,sy=dx+dy;this.kant=sy<0?(sx<0?'NW':sx>0?'NE':this.kant[1]==='W'?'NW':'NE'):sx<0?'SW':sx>0?'SE':this.kant[1]==='W'?'SW':'SE';
   this.bezig=true;this.volg(this.x,this.y);this.naar=[nx,ny];const an=this.wie+this.kant;if(this.ik.anims.getName()!==an||!this.ik.anims.isPlaying)this.ik.play(an);const l=Math.hypot(sx*64,sy*42);
   this.tweens.add({targets:this.ik,x:a,y:b+14,duration:l*3.1,onUpdate:()=>{this.ik.setDepth(this.ik.y-13);this.sch.setPosition(this.ik.x,this.ik.y-2)},onComplete:()=>{this.x=nx;this.y=ny;this.bezig=false;op.plek(nx,ny);this.verder()}});return true}
  verder(){if(this.bezig||!this.actief)return;if(this.pad.length){const [x,y]=this.pad.shift();if(this.stap(x-this.x,y-this.y))return;this.pad=[]}
   if(this.straks){const q=this.plekken().find(p=>p.soort===this.straks.soort&&p.i===this.straks.i);this.straks=null;if(q&&this.bij(q)){this.kijk(q);return op.doe(q)}}
   const c=this.code,h=(c.has('r')?1:0)-(c.has('l')?1:0),v=(c.has('n')?1:0)-(c.has('o')?1:0);if(h||v){const w=h&&v?[[h>0?(v>0?1:0):(v>0?0:-1),h>0?(v>0?0:-1):(v>0?1:0)]]:h?[[h,-h],[h,0],[0,-h]]:[[v,v],[v,0],[0,v]];for(const [a,b] of w)if((a||b)&&this.stap(a,b))return}
   if(this.ik.anims.isPlaying)this.stilstaan()}
  update(){if(!this.L||this.id==='bord')return;if(!this.bezig&&this.actief)this.verder();const b=this.actief&&!this.bezig?this.plekken().filter(q=>this.bij(q)).sort((a,b)=>(b.soort==='doel')-(a.soort==='doel')||(a.soort==='kist')-(b.soort==='kist'))[0]:null,k=b?b.soort+(b.i??''):'';if(k!==this.dichtbij&&(!this.bezig||!this.actief)){this.dichtbij=k;op.dichtbij(b||null)}
   if(this.pijl){const g=this.gast[0];if(g){const c=this.cameras.main,v=c.worldView,[a,y]=iso(g.x,g.y),uit=!v.contains(a,y-50);this.pijl.setVisible(uit);if(uit){const h=Math.atan2(y-50-v.centerY,a-v.centerX),m=58;this.pijl.setPosition(v.centerX+Math.cos(h)*(v.width/2-m),v.centerY+Math.sin(h)*(v.height/2-m)).setRotation(h)}}}}
  /* Wie er wacht met de volgende opdracht. g = figuur, x,y = plek. */
  /* ---- Het Levende Schaakbord ---- */
  async stukBeeld(c,wit){const k='stuk-'+(wit?'w':'b')+c.toLowerCase();if(this.textures.exists(k))return k;const F=this.textures.get('w'),sn='steen-'+c.toLowerCase();
   if(F.has(sn)){const f=F.get(sn),C=document.createElement('canvas');C.width=192;C.height=214;const x=C.getContext('2d'),X=(192-f.cutWidth)/2,Y=212-f.cutHeight;x.drawImage(f.source.image,f.cutX,f.cutY,f.cutWidth,f.cutHeight,X,Y,f.cutWidth,f.cutHeight);if(!wit){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(38,18,74,.3)';x.fillRect(0,0,192,214);x.globalCompositeOperation='source-over'}
    /* Een klein schaakstuk op de sokkel: zo is voor iedereen meteen duidelijk welk stuk dit is. */
    const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="96" height="96" fill="'+(wit?'#fff8e6':'#2a1d42')+'" stroke="'+(wit?'#6b4a1c':'#150e22')+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="--oog:#6b4a1c;--rand:#6b4a1c;--fijn:#d9a441">'+(document.getElementById('pz-'+c.toUpperCase())?.innerHTML||'')+'</svg>');await i.decode();x.fillStyle=wit?'#14223c':'#f3e3bd';x.strokeStyle='#d9a441';x.lineWidth=4;x.beginPath();x.arc(150,172,36,0,7);x.fill();x.stroke();x.drawImage(i,122,143,56,56);if(!this.textures.exists(k))this.textures.addCanvas(k,C);return k}
   const v=document.getElementById('pz-'+c.toUpperCase())?.innerHTML||'',kl=wit?'fill="#fff8e6" stroke="#6b4a1c"':'fill="#54467a" stroke="#150e22"',st=wit?'--oog:#6b4a1c;--rand:#6b4a1c;--fijn:#d9a441':'--oog:#ff6a4a;--rand:#0d0914;--fijn:#a77bff',
    i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="192" height="192" '+kl+' stroke-width="2" stroke-linejoin="round" stroke-linecap="round" style="'+st+'">'+v+'</svg>');await i.decode();
    /* dikte: dezelfde vorm een paar keer lager en donkerder, zodat het een stenen beeld wordt */
    const C=document.createElement('canvas');C.width=192;C.height=214;const x=C.getContext('2d'),d=document.createElement('canvas');d.width=d.height=192;const y=d.getContext('2d');y.drawImage(i,0,0,192,192);y.globalCompositeOperation='source-atop';y.fillStyle=wit?'#9a7434':'#120d1c';y.fillRect(0,0,192,192);for(let n=20;n>0;n-=2)x.drawImage(d,0,n);x.drawImage(i,0,0,192,192);if(!this.textures.exists(k))this.textures.addCanvas(k,C);return k}
  async beeldje(c,i,wit){const [a,b]=iso(i%8,i>>3),k=await this.stukBeeld(c,wit),o=this.add.container(a,b).setDepth(b+3),e=this.add.ellipse(0,4,74,36,wit?0xffd25a:0x7a4bd6,wit?.55:.35),s=this.add.image(0,16,k).setOrigin(.5,1).setScale(.68);o.add([e,s]);o.beeld=s;this.groep.push(o);if(!stil())this.tweens.add({targets:e,alpha:.35,scale:1.16,duration:1300+i*17%400,yoyo:true,repeat:-1,ease:'Sine.inOut'});return o}
  async bouwBord(B,s,o){
   const beurt=this.beurt=(this.beurt||0)+1;this.leeg();this.id='bord';this.L=null;this.B=B;this.ik=null;this.sch=null;this.pad=[];
   for(const c of new Set([...B.wacht.map(w=>w.t),...Object.values(B.zuil),s.t]))await Promise.all([this.stukBeeld(c,false),this.stukBeeld(c,true)]);if(beurt!==this.beurt)return;
   const rechtop=[],g=this.add.graphics().setDepth(-9000);this.groep.push(g);const h=B.h;for(let k=0;k<8;k++){let [a,b]=iso(k,h-1);g.fillStyle(0x2c2038).fillPoints([{x:a-64,y:b},{x:a,y:b+32},{x:a,y:b+72},{x:a-64,y:b+40}],true)}for(let k=0;k<h;k++){let [a,b]=iso(7,k);g.fillStyle(0x46335a).fillPoints([{x:a,y:b+32},{x:a+64,y:b},{x:a+64,y:b+40},{x:a,y:b+72}],true)}
   for(let i=0;i<8*h;i++){const x=i%8,y=i>>3;this.beeld((x+y)%2?'floor-marble-black':'floor-marble-ivory',x,y,{dy:0}).setDepth(-8000+x+y);if(B.muur.has(i)){const n=['nature-bush','nature-boulder','nature-bush','prop-flower-pedestal','nature-rock-cluster'][(i*7+y)%5];rechtop.push(this.beeld(n,x,y,{dy:24,s:n==='prop-flower-pedestal'?1.2:1.12}))}}
   {const [a,b]=iso(B.uit%8,B.uit>>3);this.uit=this.add.sprite(a,b,'w','effect-portal-2').setScale(.62/1.35).setDepth(-80);if(!stil())this.uit.play('portal');this.groep.push(this.uit)}
   this.juw=B.juweel.map((i,k)=>{const [a,b]=iso(i%8,i>>3),o=this.add.container(a,b-30).setDepth(b+2),q=this.add.graphics();q.fillStyle(0x1b5fd0).fillPoints([{x:-20,y:-8},{x:0,y:26},{x:20,y:-8}],true).fillStyle(0x63a8ff).fillPoints([{x:-20,y:-8},{x:-10,y:-22},{x:10,y:-22},{x:20,y:-8}],true).fillStyle(0xbfe0ff).fillPoints([{x:-8,y:-8},{x:0,y:-22},{x:8,y:-8},{x:0,y:20}],true).lineStyle(2,0xffd98d).strokePoints([{x:-20,y:-8},{x:-10,y:-22},{x:10,y:-22},{x:20,y:-8},{x:0,y:26}],true,true);o.add([this.add.ellipse(0,34,46,20,0x3a8dff,.35),q]);this.groep.push(o);if(!stil())this.tweens.add({targets:q,y:-8,duration:800+k*130,yoyo:true,repeat:-1,ease:'Sine.inOut'});return o});
   for(const [i,c] of Object.entries(B.zuil)){const [a,b]=iso(i%8,i>>3);this.groep.push(this.add.ellipse(a,b,104,50,0xffd25a,.32).setDepth(-65));const z=this.add.image(a,b-14,'stuk-w'+c.toLowerCase()).setOrigin(.5,1).setScale(.34).setAlpha(.82).setDepth(b-2);this.groep.push(z);rechtop.push(z);if(!stil())this.tweens.add({targets:z,y:b-26,alpha:.5,duration:900,yoyo:true,repeat:-1})}
   this.recht=[...this.juw,...rechtop];this.w={};for(const x of o.wachters){const p=await this.beeldje(x.t,x.i,false);if(beurt!==this.beurt){p.destroy();return}this.w[x.k]=p;this.recht.push(p)}
   this.held_=o.held;await haalHeld(o.held).catch(()=>{this.held_=basis(o.held)});if(beurt!==this.beurt)return;await this.zetHeld(s);if(beurt!==this.beurt)return;this.bordStand(B,s,o);const c=this.cameras.main;c.stopFollow();c.removeBounds();if(B.vuur.length&&!this.dk?.scene)await this.bouwDraak();if(beurt!==this.beurt)return;this.vlammen(o.vuur);this.zoom();if(o.vers===1&&!stil()&&!this.eerste){this.eerste=1;c.fadeIn(400,8,14,28)}
  }
  /* Op het bord blijf je altijd jezelf. Beweeg je als een ander stuk, dan zweeft dat stuk boven je hoofd. */
  async plaatje2(t){const k='plat-'+t;if(this.textures.exists(k))return k;const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="96" height="96" fill="#fff8e6" stroke="#6b4a1c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" style="--oog:#6b4a1c;--rand:#6b4a1c;--fijn:#d9a441">'+(document.getElementById('pz-'+t)?.innerHTML||'')+'</svg>');await i.decode();if(!this.textures.exists(k))this.textures.addImage(k,i);return k}
  async zetHeld(s){this.mij?.destroy();const [a,b]=iso(s.i%8,s.i>>3),pl0=await this.plaatje2(s.t),o=this.mij=this.add.container(a,b).setDepth(b+3);this.mijS=this.add.sprite(0,14,blad(this.held_),basis(this.held_)+'-NE-2').setOrigin(.5,1).setScale(1/1.35);o.add([this.add.ellipse(0,6,70,34,0xffd25a,.6),this.mijS]);
   /* Pijltjes rond je voeten tonen hoe je beweegt; een klein plaatje aan je voet zegt welk stuk je bent. */
   const g=this.add.graphics(),R=[[1,0],[0,1],[-1,0],[0,-1]],D=[[1,1],[1,-1],[-1,1],[-1,-1]];g.fillStyle(0xffe08a,1).lineStyle(1.5,0x5a3a08,.8);
   for(const [x,y] of s.t==='N'?[]:s.t==='R'?R:s.t==='B'?D:[...R,...D]){let [p,q]=iso(x,y);const l=Math.hypot(p,q),u=p/l,v=q/l,r=.5/Math.max(Math.abs(x),Math.abs(y)),a=p*r*1.06,b=q*r*1.06+4;{const P=[{x:a+u*9,y:b+v*9},{x:a-u*4-v*7,y:b-v*4+u*7},{x:a-u*4+v*7,y:b-v*4-u*7}];g.fillPoints(P,true).strokePoints(P,true,true)}}
   o.addAt(g,1);if(!stil())this.tweens.add({targets:g,alpha:.45,duration:850,yoyo:true,repeat:-1});
   const pl=await this.plaatje2(s.t),m=this.add.container(42,-18),c=this.add.graphics();c.fillStyle(0x14223c,1).fillCircle(0,0,27).lineStyle(4,0xffd25a).strokeCircle(0,0,27);m.add([c,this.add.image(0,0,pl).setDisplaySize(42,42)]);if(!o.scene)return;o.add(m);
   o.scaleY=1/(this.F||1);this.recht?.push(o);this.groep.push(o)}
  /* Goud = daar mag je heen, rood = bewaakt. */
  bordStand(B,s,o){this.lagen?.forEach(x=>x.destroy());this.lagen=[];this.bordTik=o.tik;this.kan=o.doelen;const v=(i,kl,al,d)=>{const [a,b]=iso(i%8,i>>3),p=this.add.polygon(a,b,[0,32,64,0,128,32,64,64],kl,al).setDepth(d);this.lagen.push(p);return p};for(const i of o.gevaar)v(i,0xe0261c,.42,-75);
   for(const i of o.doelen){const [a,b]=iso(i%8,i>>3),mis=o.gevaar.includes(i),r=this.add.ellipse(a,b,mis?30:62,mis?14:30,mis?0x8a1410:0xffd25a,mis?.5:.38).setStrokeStyle(mis?3:5,mis?0xff6a55:0xffd25a).setDepth(-70);this.lagen.push(r);if(i===o.tip&&!stil())this.tweens.add({targets:r,scale:1.5,duration:420,yoyo:true,repeat:-1})}
   if(o.waak){const [a,b]=iso(o.waak.i%8,o.waak.i>>3),[c,d]=iso(o.waak.uit%8,o.waak.uit>>3),l=this.add.graphics().setDepth(4000);l.lineStyle(9,0xff4a30,.95).lineBetween(a,b,c,d).lineStyle(6,0xff4a30,1).strokeEllipse(a,b,104,52).strokeEllipse(c,d,104,52);this.lagen.push(l);if(!stil())this.tweens.add({targets:l,alpha:.35,duration:520,yoyo:true,repeat:-1})}
   if(o.fout){v(o.fout.i,0xff2a1a,.7,-72);v(o.fout.jij,0xff2a1a,.7,-72);const [a,b]=iso(o.fout.i%8,o.fout.i>>3),[c,d]=iso(o.fout.jij%8,o.fout.jij>>3),l=this.add.graphics().setDepth(-71);l.lineStyle(8,0xff5a3c,.95).lineBetween(a,b,c,d);this.lagen.push(l)}
   this.uit.setAlpha(s.j===(1<<B.juweel.length)-1?1:.6);this.juw.forEach((j,k)=>j.setVisible(!(s.j>>k&1)))}
  ga(o,i,t,spring){return new Promise(f=>{const [a,b]=iso(i%8,i>>3);if(stil()||!o?.scene){o?.setPosition(a,b).setDepth(b+3);return f()}const y0=o.y;if(spring)this.tweens.addCounter({from:0,to:1,duration:t,onUpdate:q=>{const v=q.getValue();o.y=y0+(b-y0)*v-Math.sin(v*Math.PI)*110;o.setDepth(5000)}});this.tweens.add({targets:o,x:a,...(spring?{}:{y:b}),duration:t,ease:'Sine.inOut',onUpdate:()=>{if(!spring)o.setDepth(o.y+3)},onComplete:()=>{o.setPosition(a,b).setDepth(b+3);f()}})})}
  /* Steen verzet zich met een sprong, een bons en wat stof. */
  bons(o,i,t=360){return new Promise(f=>{const [a,b]=iso(i%8,i>>3);if(stil()||!o?.scene){o?.setPosition(a,b).setDepth(b+3);return f()}const x0=o.x,y0=o.y,k=a<x0?-1:1;this.tweens.addCounter({from:0,to:1,duration:t,ease:'Sine.inOut',onUpdate:q=>{if(!o.scene)return;const v=q.getValue(),h=Math.sin(v*Math.PI);o.x=x0+(a-x0)*v;o.y=y0+(b-y0)*v-h*30;o.angle=k*h*4;o.setDepth(b+3)},onComplete:()=>{if(o.scene){o.setPosition(a,b).setDepth(b+3).setAngle(0);if(o.beeld)this.tweens.add({targets:o.beeld,scaleY:o.beeld.scaleY*.93,duration:70,yoyo:true})}this.cameras.main.shake(90,.0025);op.klank?.('bons');for(let n=0;n<7;n++){const p=this.add.ellipse(a+(n-3)*13,b+10,13,7,0xd8c9a8,.55).setDepth(b+2);this.tweens.add({targets:p,x:p.x+(n-3)*9,y:p.y-8-Math.random()*8,alpha:0,scale:1.7,duration:380,onComplete:()=>p.destroy()})}f()}})})}
  /* De draak torent achter het bord uit. Vier geschilderde houdingen: kijkt, ademt in, spuwt, buigt. */
  async bouwDraak(){const beurt=this.beurt,nieuw=[1,2,3,4].filter(n=>!this.textures.exists('draak'+n));if(nieuw.length||!this.textures.exists('vuur'))await new Promise((f,x)=>{nieuw.forEach(n=>this.load.image('draak'+n,app+'assets/rijk/draak-'+n+'.webp'));if(!this.textures.exists('vuur'))this.load.image('vuur',app+'assets/rijk/vuur.webp');this.load.once('complete',f);this.load.start()});if(beurt!==this.beurt)return;
   const d=this.dk=this.add.container(0,212).setDepth(-9500);d.p=[1,2,3,4].map(n=>this.add.image(0,0,'draak'+n).setOrigin(.5,1).setScale(.88).setAlpha(n===2?1:0));d.add(d.p);this.groep.push(d);this.recht?.push(d);if(!stil())this.tweens.add({targets:d.p,scaleX:.89,scaleY:.895,duration:1900,yoyo:true,repeat:-1,ease:'Sine.inOut'})}
  houding(n){const d=this.dk;if(!d?.scene)return;d.p.forEach((p,k)=>{const a=k===n-1?1:0;if(stil())p.setAlpha(a);else this.tweens.add({targets:p,alpha:a,duration:a?140:320})})}
  vlam(x,y,s,al=1){const [a,b]=iso(x,y),v=this.add.image(a,b,'vuur').setOrigin(.51,.8125).setScale(.43*(x%2?1:.94),.43*s).setAlpha(al).setDepth(b+6);if(!stil())this.tweens.add({targets:v,scaleY:v.scaleY*1.22,alpha:al*.82,duration:170+x*23,yoyo:true,repeat:-1});return v}
  /* Kleine vlammen: deze rij brandt zodra jij gezet hebt. */
  vlammen(rijen=[]){this.vl?.forEach(v=>v.destroy());this.vl=[];if(!this.dk?.scene)return;this.houding(this.af?4:2);for(const y of rijen)for(let x=0;x<8;x++){const [a,b]=iso(x,y);this.vl.push(this.add.polygon(a,b,[0,32,64,0,128,32,64,64],0xff7a1a,.5).setDepth(-74),this.vlam(x,y,.3,.9))}this.groep.push(...this.vl)}
  async vuurzee(rijen){this.houding(3);if(!stil())this.cameras.main.shake(420,.005);const l=[];this.vl?.forEach(v=>v.destroy());this.vl=[];for(let x=0;x<8;x++){for(const y of rijen)l.push(this.vlam(x,y,.95));if(!stil())await new Promise(f=>setTimeout(f,38))}this.groep.push(...l);await new Promise(f=>setTimeout(f,380));if(stil()||!this.sys.isActive())l.forEach(v=>v.destroy());else this.tweens.add({targets:l,alpha:0,duration:260,onComplete:()=>l.forEach(v=>v.destroy())})}
  async bordZet(B,s,q,i){
   this.lagen?.forEach(x=>x.destroy());this.lagen=[];const o=this.mij,x=i%8-s.i%8,y=(i>>3)-(s.i>>3);if(this.mijS){const k=(x+y<0?'N':'S')+(x-y<0?'W':'E');this.mijS.play(this.held_+k)}
   const w=q.sla&&this.w[q.sla.k];await this.ga(o,i,s.t==='K'?300:s.t==='N'?430:Math.min(520,190+90*Math.max(Math.abs(x),Math.abs(y))),s.t==='N');this.mijS?.stop();
   if(w){this.cameras.main.shake(140,.006);const [a,b]=iso(i%8,i>>3);for(let n=0;n<14;n++){const p=this.add.rectangle(a,b-30,6+n%4*2,6,0x4b3f63).setDepth(6000);this.tweens.add({targets:p,x:a+Math.cos(n)*90*Math.random(),y:b+Math.sin(n)*50,alpha:0,angle:260,duration:520,onComplete:()=>p.destroy()})}w.destroy()}
   if(B.vuur.length){if(q.klaar){this.vlammen([]);this.houding(4)}else if(!q.gezien||q.gezien.vuur)await this.vuurzee(B.vuur[s.n%B.vuur.length])}
   if(q.gezien?.vuur){this.cameras.main.flash(260,255,120,20);if(o.scene)this.tweens.add({targets:o,alpha:0,scale:.4,duration:240});await new Promise(f=>setTimeout(f,800));return}
   if(q.gezien){const g=this.w[q.gezien.k];await new Promise(f=>setTimeout(f,120));this.cameras.main.flash(260,190,20,10);if(g){await this.bons(g,i,330);this.cameras.main.shake(260,.012);if(o.scene)this.tweens.add({targets:o,alpha:0,scale:.4,duration:240})}await new Promise(f=>setTimeout(f,900));return}
   const j=B.juweel.indexOf(i);if(j>=0&&!(s.j>>j&1)){this.juw[j].setVisible(false);const [a,b]=iso(i%8,i>>3),e=this.add.sprite(a,b,'w','effect-spark-1').setDepth(6000);e.play('spark').once('animationcomplete',()=>e.destroy())}
   if(q.s.t!==s.t){const [a,b]=iso(i%8,i>>3),e=this.add.sprite(a,b+16,'w','effect-unlock-1').setOrigin(.5,1).setScale(1.1).setDepth(6000);e.play('unlock').once('animationcomplete',()=>e.destroy());await this.zetHeld(q.s)}
   if(q.klaar){if(o.scene)await new Promise(f=>this.tweens.add({targets:this.mij,y:'-=46',duration:stil()?1:240,yoyo:true,repeat:1,ease:'Quad.out',onComplete:f}));return}
   const lp=[];for(const [k,g] of Object.entries(this.w)){if(!g.scene)continue;const p=op.waar(B,q.s,+k),[a,b]=iso(p%8,p>>3);if(Math.abs(g.x-a)>1||Math.abs(g.y-b)>1)lp.push(this.bons(g,p,340))}await Promise.all(lp);
  }
  zetDoel(d,oud){
   const vorige=this.gast[0];this.gast.forEach(g=>g.alles.forEach(o=>o.destroy()));this.gast=[];this.pijl?.destroy();this.pijl=null;this.poort=false;this.gloed?.forEach(o=>o.destroy());this.gloed=null;
   if(!d){const [a,b]=iso(...this.L.poort);this.poort=true;const s=this.add.sprite(a,b,'w','effect-portal-2').setScale(.85/1.35).setDepth(-55);if(!stil())s.play('portal');this.gloed=[s];return}
   let [x,y]=d.plek;if(x===this.x&&y===this.y||!this.vrij(x,y)){const r=DIAG.map(([i,j])=>[x+i,y+j]).find(([i,j])=>this.vrij(i,j)&&(i!==this.x||j!==this.y));if(r)[x,y]=r}
   /* Niemand staat achter een kist, struik of bordje te wachten. */
   {const L=this.L,voor=(p,q)=>[...L.o.map(o=>[o[1],o[2]]),L.kist,...L.w.map(w=>[w.x,w.y])].some(([i,j])=>i-p>=0&&j-q>=0&&i-p<=1&&j-q<=1&&i-p+j-q>0);if(voor(x,y)){const k=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if((i||j)&&this.vrij(x+i,y+j)&&!voor(x+i,y+j)&&(x+i!==this.x||y+j!==this.y))k.push([Math.abs(i)+Math.abs(j),x+i,y+j]);k.sort((a,b)=>a[0]-b[0]);if(k[0]&&zoekPad((i,j)=>this.vrij(i,j),[this.x,this.y],[k[0][1],k[0][2]],true))[x,y]=k[0].slice(1)}}
   const [a,b]=iso(x,y),alles=[],r=d.g==='ridder';let f;
   const ring=this.add.ellipse(a,b+6,96,46).setStrokeStyle(4,0xffd25a).setDepth(-65);alles.push(ring,this.add.ellipse(a,b+12,52,22,0,.35).setDepth(-50));if(!stil())this.tweens.add({targets:ring,scale:1.22,alpha:.25,duration:1000,yoyo:true,repeat:-1});
   /* De Ridder heeft wandelbeelden, het hof staat er als figuur uit de atlas. */
   if(r&&coach){/* Elke taal heeft een eigen coach: diens portret in een gouden medaillon, als een baken in het landschap. */
    const q=this.add.graphics();q.fillStyle(0xd9a441).fillTriangle(-20,-44,20,-44,0,2).fillCircle(0,-82,56).fillStyle(0x14223c).fillCircle(0,-82,50);const i=this.add.image(0,-80,'coach',5).setScale(.262),m=this.make.graphics({add:false});f=this.add.container(a,b+10,[q,i])}
   else if(r)f=this.add.image(a,b+14,'ridderfiguur').setOrigin(.5,1).setScale(1.07/1.35);else{const m=pivot[d.f];f=this.add.image(a,b+14,'w',d.f).setOrigin(m.p[0],1).setScale(1.06/m.q)}
   f.setDepth(b+1);alles.push(f);if(!stil()&&!r)this.tweens.add({targets:f,scaleY:f.scaleY*1.018,duration:1300,yoyo:true,repeat:-1,ease:'Sine.inOut'});
   const u=this.add.container(a,Math.min(b-(r&&coach?186:164),b+14-(f.displayHeight||0)-46)),ug=this.add.graphics();ug.fillStyle(0xffd25a).fillCircle(0,0,17).fillTriangle(-8,13,8,13,0,27).fillStyle(0x231606);d.duel?ug.fillRect(-2.5,-10,5,20).fillRect(-8,3,16,4):ug.fillRect(-2.5,-10,5,12).fillCircle(0,7,3.2);u.add(ug).setDepth(6000);alles.push(u);if(!stil())this.tweens.add({targets:u,y:u.y-9,duration:620,yoyo:true,repeat:-1,ease:'Sine.inOut'});
   this.gast=[{x,y,q:{soort:'doel',g:d.g},alles}];
   this.pijl=this.add.container(0,0,[this.add.triangle(0,0,-14,-15,-14,15,16,0,0xffd25a).setStrokeStyle(3,0x231606)]).setDepth(7000).setVisible(false);alles.push(this.pijl);
   /* De Ridder loopt zelf naar de volgende plek als hij hier al stond. */
   if(r&&!coach&&f.play&&vorige?.q.g==='ridder'&&!stil()&&(vorige.x!==x||vorige.y!==y)){const w=zoekPad((i,j)=>this.vrij(i,j)||i===x&&j===y,[vorige.x,vorige.y],[x,y]);if(w?.length){const [va,vb]=iso(vorige.x,vorige.y);f.setPosition(va,vb+14);const punten=w.map(([i,j])=>iso(i,j));let px=vorige.x,py=vorige.y;const kl=this.tweens.chain({targets:f,tweens:punten.map(([i,j],n)=>{const s=(w[n][0]-w[n][1])-(px-py),h=(w[n][0]+w[n][1])-(px+py);[px,py]=w[n];const kant=h<0?(s<0?'NW':'NE'):s<0?'SW':'SE';return {x:i,y:j+14,duration:Math.hypot(s*64,h*42)*2.7,onStart:()=>f.scene&&f.play('ridder'+kant,true),onUpdate:()=>f.setDepth(f.y-13)}}),onComplete:()=>{if(f.scene){f.stop();f.setFrame('ridder-SW-2')}}})}}
  }
 }
 const pivot={};const j=await fetch(map+'wereld.json').then(r=>r.json());for(const [n,f] of Object.entries(j.frames))pivot[n]={p:f.p,q:f.q};
 const [w,h]=maat(),spel=new P.Game({type:P.AUTO,parent:houder,width:w*dpr(),height:h*dpr(),transparent:true,banner:false,scale:{mode:P.Scale.NONE,zoom:1/dpr()},audio:{noAudio:true},render:{antialias:true},input:{keyboard:true},scene:Rijk});
 const pas=()=>{const [w,h]=maat();if(!w||!h||!scene)return;spel.scale.setZoom(1/dpr());spel.scale.resize(w*dpr(),h*dpr());scene.zoom()};new ResizeObserver(()=>{if(!houder.hidden)pas()}).observe(houder);
 await Promise.race([klaar,new Promise((_,n)=>setTimeout(()=>n(Error('traag')),20000))]);
 if(location.hostname==='localhost')window.rkScene=()=>scene;if(location.hostname==='localhost')window.rkXY=i=>{const [a,b]=iso(i%8,i>>3),c=scene.cameras.main,r=spel.canvas.getBoundingClientRect(),v=c.worldView,q=r.width/v.width,z=r.height/v.height;return [r.left+(a-v.x)*q,r.top+(b-v.y)*z]};
 /* Extra speelfiguren: elk een eigen blad met dezelfde zestien looptekeningen, pas opgehaald als je het figuur kiest. */
 let vraag=0,plekjes=null;
 async function haalHeld(h){if(blad(h)==='w'||scene.textures.exists(h))return;plekjes??=await fetch(app+'assets/rijk/helden.json').then(r=>r.json());const i=new Image();i.src=app+'assets/rijk/loop-'+h+'.webp';await i.decode();if(scene.textures.exists(h))return;const t=scene.textures.addImage(h,i);for(const [n,[x,y,w,q]] of Object.entries(plekjes))if(n.startsWith(basis(h)+'-')&&!(basis(h)==='player'&&n.startsWith('player-alt')))t.add(n,0,x,y,w,q);for(const r of ['SE','SW','NW','NE'])scene.anims.create({key:h+r,frames:[1,2,3,4].map(i=>({key:h,frame:basis(h)+'-'+r+'-'+i})),frameRate:8,repeat:-1})}
 return {
  async bord(B,s,o){vraag++;houder.hidden=false;spel.loop.wake();pas();scene.actief=false;if(o.vers||scene.id!=='bord'||scene.B!==B)await scene.bouwBord(B,s,o);else{scene.bordStand(B,s,o);scene.vlammen(o.vuur)}},
  bordZet:(B,s,q,i)=>scene.bordZet(B,s,q,i),
  toon(id,q){const {plek,speler,doel,vers,mee='',uitd=0,spoor=0}=q,n=++vraag;if(blad(speler)!=='w'&&!scene.textures.exists(speler)){haalHeld(speler).catch(()=>{q={...q,speler:basis(speler)}}).then(()=>{if(n===vraag)this.toon(id,q)});return}houder.hidden=false;spel.loop.wake();pas();const nieuw=scene.id!==id||scene.wie!==speler||scene.mee!==mee||scene.uitd!==uitd||vers;scene.mee=mee;scene.uitd=uitd;scene.spoor=spoor;if(nieuw)scene.bouw(id,plek,speler);scene.actief=true;scene.dichtbij='?';scene.code.clear();scene.zetDoel(doel)},
  slaap(){vraag++;if(!scene)return;scene.actief=false;scene.pad=[];scene.straks=null;scene.code.clear();houder.hidden=true;setTimeout(()=>{if(houder.hidden)spel.loop.sleep()},60)},
  pauze(p){if(scene){scene.actief=!p;scene.pad=[];scene.straks=null;scene.code.clear();scene.stilstaan?.()}},
  raap(){scene.raap()},
  naar(){const q=scene.plekken().find(p=>p.soort==='doel'||p.soort==='poort');if(q)scene.naarPlek(q)},
  kistOpen(){const [x,y]=scene.L.kist;scene.kist.setFrame('prop-chest-open');const [a,b]=iso(x,y),s=scene.add.sprite(a,b+20,'w','effect-unlock-1').setOrigin(.5,1).setScale(1.2).setDepth(b+5);s.play('unlock').once('animationcomplete',()=>s.destroy())},
  waar:()=>[scene.x,scene.y],scene:()=>scene
 };
}

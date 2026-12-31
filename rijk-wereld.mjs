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
export async function maakWereld({houder,app,level,vloer,stil,op}){
 await haalPhaser(app);const P=window.Phaser;let scene=null,doel=null,nu=null,wacht=null,klaarF;const klaar=new Promise(f=>klaarF=f);
 const dpr=()=>Math.min(2,window.devicePixelRatio||1),maat=()=>[houder.clientWidth||innerWidth,houder.clientHeight||innerHeight];
 class Rijk extends P.Scene{
  constructor(){super('rijk')}
  preload(){this.load.atlas('w',app+'assets/rijk/wereld.webp',app+'assets/rijk/wereld.json')}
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
  bouw(id,plek,speler){
   this.groep?.forEach(x=>x.destroy());this.groep=[];this.tweens.killAll();this.time.removeAllEvents();this.id=id;const L=level[id];this.L=L;const {v,dicht}=rooster(L);this.dicht=dicht;this.wie=speler;
   /* rand van het eiland, dan de vloer */
   const g=this.add.graphics().setDepth(-9000);this.groep.push(g);for(let y=0;y<L.h;y++)for(let x=0;x<L.b;x++){const [a,b]=iso(x,y);if(y===L.h-1)g.fillStyle(0x3a2c20).fillPoints([{x:a-64,y:b},{x:a,y:b+32},{x:a,y:b+62},{x:a-64,y:b+30}],true);if(x===L.b-1)g.fillStyle(0x54402d).fillPoints([{x:a,y:b+32},{x:a+64,y:b},{x:a+64,y:b+30},{x:a,y:b+62}],true)}
   for(let y=0;y<L.h;y++)for(let x=0;x<L.b;x++){const t=this.beeld(vloer[v[y][x]],x,y,{dy:0});t.setDepth(-8000+x+y);if(/[~=]/.test(v[y][x])&&!stil())this.tweens.add({targets:t,alpha:.82,duration:1500+(x*7+y*13)%9*120,yoyo:true,repeat:-1})}
   if(L.muur){for(let x=1;x<L.b;x+=2)this.muur('structure-wall-nw-se',x,0,1,0);for(let y=1;y<L.h;y+=2)this.muur('structure-wall-ne-sw',0,y,0,1);this.beeld('structure-pillar',0,0,{dy:26,s:1.1}).setDepth(-20)}
   for(const [b,x,y,s] of L.o){if(b==='vuur'){const f=this.beeld('effect-fire-2',x,y,{dy:14});f.destroy();this.vuur(x,y,14);continue}
    const groot=b==='prop-fountain',i=this.beeld(b,x+(groot?.5:0),y+(groot?.5:0),{dy:groot?52:/^structure/.test(b)?26:/oak|pine|willow/.test(b)?18:/flowers|bush|reeds|boulder|rock|crate|barrels|chest|bench|bed|desk|fence|log/.test(b)?24:18,d:s===0?-30:groot?20:0});
    if(b==='prop-torch')this.vuur(x,y,-62,.55);if(/oak|willow|pine/.test(b)&&!stil())this.tweens.add({targets:i,angle:{from:-.7,to:.7},duration:2600+(x*31+y*17)%7*230,yoyo:true,repeat:-1,ease:'Sine.inOut'})}
   for(const w of L.w){this.schaduw(w.x,w.y,44);const i=this.beeld(w.f,w.x,w.y,{dy:12});if(!stil())this.tweens.add({targets:i,scaleY:i.scaleY*1.018,duration:1300+w.x*40,yoyo:true,repeat:-1,ease:'Sine.inOut'})}
   this.kist=this.beeld('prop-chest-'+(op.kistOpen(id)?'open':'closed'),...L.kist,{dy:26});
   /* speler */
   const p=plek&&this.vrij(...plek)?plek:L.start;this.x=p[0];this.y=p[1];this.pad=[];this.bezig=false;this.kant='SE';this.sch=this.schaduw(...p,50);const [a,b]=iso(...p);this.ik=this.add.sprite(a,b+14,'w',speler+'-SE-2').setOrigin(.5,1).setScale(1/1.35);this.groep.push(this.ik);this.ik.setDepth(b+1);
   this.gast=[];const c=this.cameras.main;c.setBounds(...this.grens());this.zoom();c.startFollow(this.ik,true,.12,.12,0,40);c.centerOn(a,b);if(!stil())c.fadeIn(450,8,14,28);this.sfeer(id);
  }
  grens(){const L=this.L,m=260;return [-(L.h)*64-m,-220-m*.4,(L.b+L.h)*64+m*2,(L.b+L.h)*32+300+m*.9]}
  muur(n,x,y,dx,dy){const [a,b]=iso(x+dx*.5,y+dy*.5),m=pivot[n],s=this.add.image(a,b+44,'w',n).setOrigin(.5,1).setScale(1.06/m.q);s.setDepth(-40+(x+y)*.1);this.groep.push(s)}
  schaduw(x,y,b){const [a,c]=iso(x,y),s=this.add.ellipse(a,c+12,b,b*.42,0,.32).setDepth(-50);this.groep.push(s);return s}
  vuur(x,y,dy,s=.9){const [a,b]=iso(x,y),f=this.add.sprite(a,b+dy,'w','effect-fire-2').setOrigin(.5,1).setScale(s/1.35).setDepth(b+2);if(!stil())f.play({key:'fire',startFrame:(x+y)%4});const l=this.add.ellipse(a,b+14,190,90,0xffa640,.13).setDepth(-60).setBlendMode('ADD');this.groep.push(f,l)}
  sfeer(id){if(stil())return;const soort={knightwood:[0xd8ff9a,26,1],marsh:[0x9affd0,30,1],'dragon-mountain':[0xff8a3a,30,1],'black-tower':[0xb58cff,18,1],pawnlands:[0xfff3b0,14,0],'kings-valley':[0xcfe4ff,20,1]}[id];if(!soort)return;const [x,y,b,h]=this.grens();
   for(let i=0;i<soort[1];i++){const c=this.add.circle(x+Math.random()*b,y+Math.random()*h,1.5+Math.random()*2.4,soort[0],.85).setDepth(5000).setBlendMode('ADD');this.groep.push(c);this.tweens.add({targets:c,x:'+='+(Math.random()*160-80),y:'-='+(40+Math.random()*120),alpha:{from:.9,to:0},duration:2600+Math.random()*3600,delay:Math.random()*3000,repeat:-1})}}
  zoom(){const [w,h]=maat(),z=Math.max(.62,Math.min(1.2,Math.min(w/980,h/640)*1.05));this.cameras.main.setZoom((w<600?.72:z)*dpr())}
  vrij(x,y){return x>=0&&y>=0&&x<this.L.b&&y<this.L.h&&!this.dicht.has(x+','+y)&&!this.gast.some(g=>g.x===x&&g.y===y)}
  tegelVan(p){const w=this.cameras.main.getWorldPoint(p.x,p.y),a=w.x/64,b=w.y/32;return [Math.round((a+b)/2),Math.round((b-a)/2)]}
  /* Tik op iemand (ook op het hoofd) of op een tegel. */
  tik(p,sleep=false){if(!this.actief)return;const w=this.cameras.main.getWorldPoint(p.x,p.y),d=this.plekken().map(q=>{const [a,b]=iso(q.x,q.y);return [q,Math.abs(w.x-a)<46&&w.y>b-120&&w.y<b+30?Math.abs(w.x-a)+Math.abs(w.y-b+45)*.4:1e9]}).sort((a,b)=>a[1]-b[1])[0];
   const t=this.tegelVan(p);this.laatsteTik=t.join();if(!sleep&&d&&d[1]<1e9)return this.naarPlek(d[0]);this.straks=null;const L=this.L,x=Math.max(0,Math.min(L.b-1,t[0])),y=Math.max(0,Math.min(L.h-1,t[1])),weg=zoekPad((a,b)=>this.vrij(a,b),this.van(),[x,y],!this.vrij(x,y));if(weg){this.pad=weg;if(!sleep)this.merk(x,y)}}
  van(){return this.bezig?this.naar:[this.x,this.y]}
  merk(x,y){const [a,b]=iso(x,y),e=this.add.ellipse(a,b,54,26).setStrokeStyle(3,0xffd98d).setDepth(-70);this.tweens.add({targets:e,scale:1.5,alpha:0,duration:420,onComplete:()=>e.destroy()})}
  naarPlek(q){if(this.bij(q)&&!this.bezig){this.kijk(q);return op.doe(q)}const w=zoekPad((a,b)=>this.vrij(a,b),this.van(),[q.x,q.y],true);if(!w)return;this.pad=w;this.straks=q;if(!w.length&&!this.bezig){this.straks=null;op.doe(q)}}
  bij(q){return Math.max(Math.abs(q.x-this.x),Math.abs(q.y-this.y))<=1}
  plekken(){return [...this.gast.map(g=>({...g.q,x:g.x,y:g.y})),...this.L.w.map((w,i)=>({soort:'w',i,x:w.x,y:w.y,naam:w.n})),{soort:'kist',x:this.L.kist[0],y:this.L.kist[1]},...(this.poort?[{soort:'poort',x:this.L.poort[0],y:this.L.poort[1]}]:[])]}
  kijk(q){const s=(q.x-q.y)-(this.x-this.y),h=(q.x+q.y)-(this.x+this.y);this.kant=h<0&&Math.abs(h)>=Math.abs(s)?(s<0?'NW':'NE'):s<0?'SW':'SE';this.stilstaan()}
  stilstaan(){this.ik.stop();this.ik.setFrame(this.wie+'-'+this.kant+'-2')}
  stap(dx,dy){const nx=this.x+dx,ny=this.y+dy;if(!this.vrij(nx,ny)||dx&&dy&&!(this.vrij(nx,this.y)&&this.vrij(this.x,ny)))return false;const [a,b]=iso(nx,ny),sx=dx-dy,sy=dx+dy;this.kant=sy<0?(sx<0?'NW':sx>0?'NE':this.kant[1]==='W'?'NW':'NE'):sx<0?'SW':sx>0?'SE':this.kant[1]==='W'?'SW':'SE';
   this.bezig=true;this.naar=[nx,ny];const an=this.wie+this.kant;if(this.ik.anims.getName()!==an||!this.ik.anims.isPlaying)this.ik.play(an);const l=Math.hypot(sx*64,sy*42);
   this.tweens.add({targets:this.ik,x:a,y:b+14,duration:l*3.1,onUpdate:()=>{this.ik.setDepth(this.ik.y-13);this.sch.setPosition(this.ik.x,this.ik.y-2)},onComplete:()=>{this.x=nx;this.y=ny;this.bezig=false;op.plek(nx,ny);this.verder()}});return true}
  verder(){if(this.bezig||!this.actief)return;if(this.pad.length){const [x,y]=this.pad.shift();if(this.stap(x-this.x,y-this.y))return;this.pad=[]}
   if(this.straks){const q=this.plekken().find(p=>p.soort===this.straks.soort&&p.i===this.straks.i);this.straks=null;if(q&&this.bij(q)){this.kijk(q);return op.doe(q)}}
   const c=this.code,h=(c.has('r')?1:0)-(c.has('l')?1:0),v=(c.has('n')?1:0)-(c.has('o')?1:0);if(h||v){const w=h&&v?[[h>0?(v>0?1:0):(v>0?0:-1),h>0?(v>0?0:-1):(v>0?1:0)]]:h?[[h,-h],[h,0],[0,-h]]:[[v,v],[v,0],[0,v]];for(const [a,b] of w)if((a||b)&&this.stap(a,b))return}
   if(this.ik.anims.isPlaying)this.stilstaan()}
  update(){if(!this.L)return;if(!this.bezig&&this.actief)this.verder();const b=this.actief&&!this.bezig?this.plekken().filter(q=>this.bij(q)).sort((a,b)=>(b.soort==='doel')-(a.soort==='doel')||(a.soort==='kist')-(b.soort==='kist'))[0]:null,k=b?b.soort+(b.i??''):'';if(k!==this.dichtbij&&(!this.bezig||!this.actief)){this.dichtbij=k;op.dichtbij(b||null)}
   if(this.pijl){const g=this.gast[0];if(g){const c=this.cameras.main,v=c.worldView,[a,y]=iso(g.x,g.y),uit=!v.contains(a,y-50);this.pijl.setVisible(uit);if(uit){const h=Math.atan2(y-50-v.centerY,a-v.centerX),m=58;this.pijl.setPosition(v.centerX+Math.cos(h)*(v.width/2-m),v.centerY+Math.sin(h)*(v.height/2-m)).setRotation(h)}}}}
  /* Wie er wacht met de volgende opdracht. g = figuur, x,y = plek. */
  zetDoel(d,oud){
   const vorige=this.gast[0];this.gast.forEach(g=>g.alles.forEach(o=>o.destroy()));this.gast=[];this.pijl?.destroy();this.pijl=null;this.poort=false;this.gloed?.forEach(o=>o.destroy());this.gloed=null;
   if(!d){const [a,b]=iso(...this.L.poort);this.poort=true;const s=this.add.sprite(a,b,'w','effect-portal-2').setScale(.85/1.35).setDepth(-55);if(!stil())s.play('portal');this.gloed=[s];return}
   let [x,y]=d.plek;if(x===this.x&&y===this.y||!this.vrij(x,y)){const r=DIAG.map(([i,j])=>[x+i,y+j]).find(([i,j])=>this.vrij(i,j)&&(i!==this.x||j!==this.y));if(r)[x,y]=r}
   const [a,b]=iso(x,y),alles=[],r=d.g==='ridder';let f;
   const ring=this.add.ellipse(a,b+6,96,46).setStrokeStyle(4,0xffd25a).setDepth(-65);alles.push(ring,this.add.ellipse(a,b+12,52,22,0,.35).setDepth(-50));if(!stil())this.tweens.add({targets:ring,scale:1.22,alpha:.25,duration:1000,yoyo:true,repeat:-1});
   /* De Ridder heeft wandelbeelden, het hof staat er als figuur uit de atlas. */
   if(r)f=this.add.sprite(a,b+14,'w','ridder-SW-2').setOrigin(.5,1).setScale(1/1.35);else{const m=pivot[d.f];f=this.add.image(a,b+14,'w',d.f).setOrigin(m.p[0],1).setScale(1.06/m.q)}
   f.setDepth(b+1);alles.push(f);if(!stil()&&!r)this.tweens.add({targets:f,scaleY:f.scaleY*1.018,duration:1300,yoyo:true,repeat:-1,ease:'Sine.inOut'});
   const u=this.add.container(a,b-150),ug=this.add.graphics();ug.fillStyle(0xffd25a).fillCircle(0,0,17).fillTriangle(-8,13,8,13,0,27).fillStyle(0x231606);d.duel?ug.fillRect(-2.5,-10,5,20).fillRect(-8,3,16,4):ug.fillRect(-2.5,-10,5,12).fillCircle(0,7,3.2);u.add(ug).setDepth(6000);alles.push(u);if(!stil())this.tweens.add({targets:u,y:u.y-9,duration:620,yoyo:true,repeat:-1,ease:'Sine.inOut'});
   this.gast=[{x,y,q:{soort:'doel',g:d.g},alles}];
   this.pijl=this.add.container(0,0,[this.add.triangle(0,0,-14,-15,-14,15,16,0,0xffd25a).setStrokeStyle(3,0x231606)]).setDepth(7000).setVisible(false);alles.push(this.pijl);
   /* De Ridder loopt zelf naar de volgende plek als hij hier al stond. */
   if(r&&vorige?.q.g==='ridder'&&!stil()&&(vorige.x!==x||vorige.y!==y)){const w=zoekPad((i,j)=>this.vrij(i,j)||i===x&&j===y,[vorige.x,vorige.y],[x,y]);if(w?.length){const [va,vb]=iso(vorige.x,vorige.y);f.setPosition(va,vb+14);const punten=w.map(([i,j])=>iso(i,j));let px=vorige.x,py=vorige.y;const kl=this.tweens.chain({targets:f,tweens:punten.map(([i,j],n)=>{const s=(w[n][0]-w[n][1])-(px-py),h=(w[n][0]+w[n][1])-(px+py);[px,py]=w[n];const kant=h<0?(s<0?'NW':'NE'):s<0?'SW':'SE';return {x:i,y:j+14,duration:Math.hypot(s*64,h*42)*2.7,onStart:()=>f.scene&&f.play('ridder'+kant,true),onUpdate:()=>f.setDepth(f.y-13)}}),onComplete:()=>{if(f.scene){f.stop();f.setFrame('ridder-SW-2')}}})}}
  }
 }
 const pivot={};const j=await fetch(app+'assets/rijk/wereld.json').then(r=>r.json());for(const [n,f] of Object.entries(j.frames))pivot[n]={p:f.p,q:f.q};
 const [w,h]=maat(),spel=new P.Game({type:P.AUTO,parent:houder,width:w*dpr(),height:h*dpr(),transparent:true,banner:false,scale:{mode:P.Scale.NONE,zoom:1/dpr()},audio:{noAudio:true},render:{antialias:true},input:{keyboard:true},scene:Rijk});
 const pas=()=>{const [w,h]=maat();if(!w||!h||!scene)return;spel.scale.setZoom(1/dpr());spel.scale.resize(w*dpr(),h*dpr());scene.zoom()};new ResizeObserver(()=>{if(!houder.hidden)pas()}).observe(houder);
 await Promise.race([klaar,new Promise((_,n)=>setTimeout(()=>n(Error('traag')),20000))]);
 return {
  toon(id,{plek,speler,doel,vers}){houder.hidden=false;spel.loop.wake();pas();const nieuw=scene.id!==id||scene.wie!==speler||vers;if(nieuw)scene.bouw(id,plek,speler);scene.actief=true;scene.dichtbij='?';scene.code.clear();scene.zetDoel(doel)},
  slaap(){if(!scene)return;scene.actief=false;scene.pad=[];scene.straks=null;scene.code.clear();houder.hidden=true;setTimeout(()=>{if(houder.hidden)spel.loop.sleep()},60)},
  pauze(p){if(scene){scene.actief=!p;scene.pad=[];scene.straks=null;scene.code.clear();scene.stilstaan?.()}},
  naar(){const q=scene.plekken().find(p=>p.soort==='doel'||p.soort==='poort');if(q)scene.naarPlek(q)},
  kistOpen(){const [x,y]=scene.L.kist;scene.kist.setFrame('prop-chest-open');const [a,b]=iso(x,y),s=scene.add.sprite(a,b+20,'w','effect-unlock-1').setOrigin(.5,1).setScale(1.2).setDepth(b+5);s.play('unlock').once('animationcomplete',()=>s.destroy())},
  waar:()=>[scene.x,scene.y],scene:()=>scene
 };
}

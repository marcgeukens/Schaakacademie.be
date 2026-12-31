/* De intro van het rijk: een geschilderde film van een minuut, volledig in de browser. Altijd over te slaan. */
const w=ms=>new Promise(f=>setTimeout(f,ms));
/* Beelden vooraf ophalen én uitpakken: dan hapert de film niet als een scène begint. De verwijzingen blijven bewaard zolang de film loopt. */
const bewaard=new Set(),laad=l=>Promise.race([w(3500),Promise.all(l.map(s=>{const i=new Image();i.src=s;bewaard.add(i);return i.decode().catch(()=>{})}))]);
export function film({D,T,titel,geluid,zeg,direct=false,verder='',bij,vol}){
 return new Promise(klaar=>{
  const F=D.map+'film/',DF=D.deel+'assets/rijk/film/',mahal=!!D.thema,o=document.createElement('div');o.className='rf';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',titel);
  o.innerHTML='<div class="rf-doek"></div><canvas class="rf-vonk" aria-hidden="true"></canvas><div class="rf-rand" aria-hidden="true"></div><p class="rf-tekst" role="status" aria-live="polite"></p><button type="button" class="rf-over">'+T.i_over+' ›</button>';document.body.append(o);
  const doek=o.querySelector('.rf-doek'),tekst=o.querySelector('.rf-tekst'),over=o.querySelector('.rf-over');let af=false,muziek=null,kleur=[255,205,120],lus=0;
  const img=(s,k='',st='')=>'<img class="'+k+'" src="'+s+'" alt="" style="'+st+'">',stuk=(n,k='')=>'<svg class="'+k+'" viewBox="0 0 64 64" fill="#f6e7c3" stroke="#6b4a1c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" style="--oog:#6b4a1c;--rand:#6b4a1c;--fijn:#d9a441"><use href="#pz-'+n+'"/></svg>';
  /* camera op de kaart: x,y in procenten, van schaal a naar b */
  const kaart=(x,y,a,b,ms,k='')=>'<div class="rf-cam '+k+'" style="transform-origin:'+x+'% '+y+'%;--a:'+a+';--b:'+b+';animation:rfcam '+ms+'ms cubic-bezier(.3,.1,.3,1) both"><img src="'+D.map+'kaart.webp" alt="" style="object-position:'+x+'% '+y+'%"></div>';
  const decor=(s,a,b,ms,k='')=>'<div class="rf-cam '+k+'" style="--a:'+a+';--b:'+b+';animation:rfcam '+ms+'ms linear both"><img src="'+s+'" alt=""></div>';
  const scene=(html,k='')=>{const s=document.createElement('div');s.className='rf-scene '+k;s.innerHTML=html;doek.append(s);const oud=[...doek.children].slice(0,-1);s.animate([{opacity:0},{opacity:1}],{duration:1300,fill:'both'});setTimeout(()=>oud.forEach(x=>x.remove()),1400);return s};
  const spreek=async(t,ms)=>{tekst.textContent=t;tekst.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:1100,fill:'both'});await w(ms);if(!af)tekst.animate([{opacity:1},{opacity:0}],{duration:600,fill:'both'});await w(500)};
  const einde=()=>{if(af)return;af=true;cancelAnimationFrame(lus);removeEventListener('keydown',toets);removeEventListener('hashchange',einde);if(muziek){const m=muziek,v=m.volume;let i=0;const t=setInterval(()=>{m.volume=Math.max(0,v*(1-++i/20));if(i>=20){clearInterval(t);m.pause()}},70)}o.animate([{opacity:1},{opacity:0}],{duration:600,fill:'both'}).onfinish=()=>o.remove();klaar()};
  const toets=e=>{if(e.key==='Escape')einde()};addEventListener('keydown',toets);addEventListener('hashchange',einde);over.onclick=einde;
  const vonken=()=>{const c=o.querySelector('canvas'),x=c.getContext('2d'),P=Array.from({length:innerWidth<700?34:70},()=>({x:Math.random(),y:Math.random(),v:.0006+Math.random()*.0016,r:.7+Math.random()*2.1,f:Math.random()*6}));const maat=()=>{c.width=innerWidth;c.height=innerHeight};maat();let om=0;const t=()=>{if(af)return;lus=requestAnimationFrame(t);if(om^=1)return;if(c.width!==innerWidth||c.height!==innerHeight)maat();x.clearRect(0,0,c.width,c.height);for(const p of P){p.y-=p.v*2;p.x+=Math.sin(p.f+=.024)*.001;if(p.y<-.02){p.y=1.02;p.x=Math.random()}x.globalAlpha=.25+.55*Math.abs(Math.sin(p.f*2));x.fillStyle='rgb('+kleur+')';x.beginPath();x.arc(p.x*c.width,p.y*c.height,p.r,0,7);x.fill()}};t()};
  /* De wereld ís het bord: 64 stukken landschap. Eerst piepklein en ver weg, dan duikt de camera erin en klapt veld na veld open. Later breekt precies ditzelfde bord. */
  const wereld=(k,breek=0)=>'<div class="rf-zee"></div><div class="rf-wereld '+k+'"><u></u>'+Array.from({length:64},(_,i)=>{const x=i%8,y=i>>3,d=Math.hypot(x-3.5,y-3.5);return '<b class="'+((x+y)%2?'d':'l')+'" style="left:'+x*12.5+'%;top:'+y*12.5+'%;background-image:url('+D.map+'kaart.webp);background-position:'+x/7*100+'% '+y/7*100+'%;--w:'+(breek?(Math.random()*1.3).toFixed(2):(1.1+d*.34+Math.random()*.25).toFixed(2))+'s;--dx:'+((x-3.5)*(70+Math.random()*120)|0)+'px;--dy:'+((y-3.5)*(70+Math.random()*120)|0)+'px;--dz:'+(160+Math.random()*560|0)+'px;--r:'+(Math.random()*540-270|0)+'deg"></b>'}).join('')+(breek?'':[['K',18.5,19],['P',37,22],['R',24,54],['N',35,76],['B',57,78],['Q',80,38],['K',74,18],['R',87,82]].map(([p,x,y],i)=>'<i style="left:'+x+'%;top:'+y+'%;--w:'+(3.1+i*.28).toFixed(2)+'s">'+stuk(p)+'</i>').join(''))+'</div><span class="rf-nevel a"></span><span class="rf-nevel b"></span>';
  const slot=()=>{kleur=[255,220,140];over.hidden=true;tekst.textContent='';const s=scene(kaart(50,45,1.06,1,16000)+'<div class="rf-titel"><h1>'+titel+'</h1><span class="rf-lijn"></span><button type="button" class="rk-knop hoofd rf-start">'+T.i_start+' ›</button><small>'+T.i_muziek+': '+(mahal?'“Karmic Confluence”, Wildfire Games (Omri Lahav, 0 A.D.), <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>':'“Return to Wesnoth”, Mattias Westlund, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>')+'</small></div>','goud');const b=s.querySelector('.rf-start');b.onclick=einde;b.focus({preventScroll:true})};
  const speel=async()=>{
   await klaarzetten;if(af)return;
   if(geluid()){muziek=new Audio(DF+(mahal?'intro-mahal.mp3':'intro.mp3'));muziek.volume=.75;muziek.play().catch(()=>{})}vonken();
   const S=[
    async()=>{const s=scene(wereld('open'),'nacht');const k=setInterval(()=>af||!s.isConnected?clearInterval(k):zeg('zet'),420);setTimeout(()=>clearInterval(k),5200);await w(2900);await spreek(T.i1,4700)},
    async()=>{scene(kaart(40,40,1.12,1,8200));await w(2600);await spreek(T.i2,4000)},
    async()=>{scene(decor(F+'burcht.webp',1,1.06,7000)+'<div class="rf-volk">'+['joris','isabeau','fabiaan','machteld'].map((k,i)=>img(F+k+'.webp','','--n:'+i)).join('')+'</div>');await w(5600)},
    async()=>{kleur=[255,120,40];scene((mahal?kaart(76,53,1,1.12,8000):decor(D.deel+'assets/rijk/verhaal-dragon-mountain.webp',1,1.06,8000))+'<div class="rf-gloed rood"></div>');await w(900);const p=spreek(T.i3,4300);await w(2300);zeg('gezien');await p;await w(500)},
    async()=>{kleur=[175,120,255];const s=scene(kaart(70,60,1,1.12,8600)+'<div class="rf-gloed paars"></div><div class="rf-flits"></div>'+img(F+'zwart.webp','rf-zwart')+img(F+'zwart.webp','rf-zwart schim'));await w(700);const p=spreek(T.i4,4600);await w(1500);zeg('bons');await p;await w(900)},
    async()=>{scene(wereld('breek',1),'nacht');setTimeout(()=>zeg('bons'),1700);await w(700);await spreek(T.i5,5600)},
    async()=>{kleur=[150,170,210];scene(decor(D.map+'troon.webp',1.06,1,6500,'grijs')+'<div class="rf-volk grijs">'+['anselmus','isabeau','roderik','liam'].map((k,i)=>img(F+k+'.webp','','--n:'+i)).join('')+'</div>');await w(700);await spreek(T.i6,3700)},
    async()=>{kleur=[255,215,130];scene(decor(D.map+'uitkijk.webp',1.07,1,7000)+'<div class="rf-zon"></div><div class="rf-held">'+img(DF+'held1.webp')+img(DF+'held2.webp')+'</div>');await w(900);await spreek(T.i7,3900)}];
   for(const s of S){if(af)return;await s()}if(!af)slot()};
  /* Beelden vooraf ophalen; het begint pas na een tik, zodat ook de muziek mag spelen. */
  const klaarzetten=laad([D.map+'kaart.webp',F+'burcht.webp',F+'zwart.webp',D.map+'troon.webp',D.map+'uitkijk.webp',DF+'held1.webp',DF+'held2.webp',...['joris','isabeau','fabiaan','machteld','anselmus','roderik','liam'].map(k=>F+k+'.webp'),...(mahal?[]:[D.deel+'assets/rijk/verhaal-dragon-mountain.webp'])]);
  if(direct){speel();return}
  const s=scene(kaart(50,40,1.08,1,26000,'donker')+'<div class="rf-titel"><h1>'+titel+'</h1><span class="rf-lijn"></span><button type="button" class="rk-knop hoofd rf-start">▶ '+(verder||T.i_start)+'</button>'+(verder?'<button type="button" class="rf-weer">🎬 '+T.i_weer+'</button>':'')+'</div>');const b=s.querySelector('.rf-start');if(verder){over.hidden=true;vonken();b.onclick=()=>{vol?.();einde()};s.querySelector('.rf-weer').onclick=()=>{vol?.();bij?.();over.hidden=false;cancelAnimationFrame(lus);s.querySelectorAll('button').forEach(x=>x.disabled=true);speel()}}else b.onclick=()=>{vol?.();b.disabled=true;speel()};b.focus({preventScroll:true});
 });
}

/* Elk gebied heeft een eigen filmpje: de camera vliegt over de kaart, dan de geschilderde scène, dan wie er woont. Altijd over te slaan. */
const TINT={castle:[255,215,130],pawnlands:[255,232,150],rookfort:[170,190,230],knightwood:[190,255,170],'bishop-temple':[255,240,200],'queens-court':[255,190,215],'dragon-mountain':[255,120,40],marsh:[150,255,205],'kings-valley':[205,225,255],'black-tower':[180,130,255]};
export function gebiedfilm({D,T,g,i,zeg}){
 return new Promise(klaar=>{
  const o=document.createElement('div'),E=(s,c)=>{const x=document.createElement('div');x.className=c;x.innerHTML=s;return x},img=(s,k='')=>'<img class="'+k+'" src="'+s+'" alt="">';
  o.className='rf rf-klein g-'+g.id;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',g.n);
  o.innerHTML='<div class="rf-doek"></div><canvas class="rf-vonk" aria-hidden="true"></canvas><div class="rf-rand" aria-hidden="true"></div><p class="rf-tekst" role="status" aria-live="polite"></p><button type="button" class="rf-over">'+T.i_over+' ›</button>';document.body.append(o);
  const doek=o.firstChild,tekst=o.querySelector('.rf-tekst'),over=o.querySelector('.rf-over'),kleur=TINT[g.id]||TINT.castle,schild=D.thema?D.map+g.bg+'.webp':D.deel+'assets/rijk/verhaal-'+g.id+'.webp';let af=false,lus=0;
  const einde=()=>{if(af)return;af=true;cancelAnimationFrame(lus);removeEventListener('keydown',toets);removeEventListener('hashchange',einde);o.animate([{opacity:1},{opacity:0}],{duration:500,fill:'both'}).onfinish=()=>o.remove();klaar()},toets=e=>{if(e.key==='Escape')einde()};
  addEventListener('keydown',toets);addEventListener('hashchange',einde);over.onclick=einde;over.focus({preventScroll:true});
  const scene=(h,k='')=>{const s=E(h,'rf-scene '+k),oud=[...doek.children];doek.append(s);s.animate([{opacity:0},{opacity:1}],{duration:oud.length?1100:500,fill:'both'});setTimeout(()=>oud.forEach(x=>x.remove()),1200);return s};
  const spreek=async(t,ms)=>{tekst.textContent=t;tekst.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:900,fill:'both'});await w(ms);if(!af){tekst.animate([{opacity:1},{opacity:0}],{duration:450,fill:'both'});await w(450)}};
  {const c=o.querySelector('canvas'),x=c.getContext('2d'),P=Array.from({length:innerWidth<700?30:64},()=>({x:Math.random(),y:Math.random(),v:.0006+Math.random()*.0016,r:.7+Math.random()*2.2,f:Math.random()*6}));let om=0;const t=()=>{if(af)return;lus=requestAnimationFrame(t);if(om^=1)return;if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}x.clearRect(0,0,c.width,c.height);x.fillStyle='rgb('+kleur+')';for(const p of P){p.y-=p.v*2;p.x+=Math.sin(p.f+=.024)*.001;if(p.y<-.02){p.y=1.02;p.x=Math.random()}x.globalAlpha=.25+.55*Math.abs(Math.sin(p.f*2));x.beginPath();x.arc(p.x*c.width,p.y*c.height,p.r,0,7);x.fill()}};t()}
  const cam=(s,x,y,a,b,ms,k='')=>'<div class="rf-cam '+k+'" style="transform-origin:'+x+'% '+y+'%;--a:'+a+';--b:'+b+';animation:rfcam '+ms+'ms cubic-bezier(.35,.05,.3,1) both">'+'<img src="'+s+'" alt="" style="object-position:'+x+'% '+y+'%"></div>';
  const kl=laad([D.map+'kaart.webp',schild,D.map+g.bg+'.webp',D.map+'film/'+g.gast+'.webp']);
  (async()=>{
   await kl;if(af)return;
   /* Nooit inzoomen op de kaart: dat wordt wazig. De schildering staat er op ware grootte, met een heel trage beweging. */
   zeg(g.id==='dragon-mountain'?'brul':'gong');const s=scene(cam(schild,i%2?60:40,45,1.05,1,13500)+(/rookfort|black-tower/.test(g.id)?'<div class="rf-flits"></div>':'')+'<div class="rf-naam"><small>'+(i+1)+' / 10</small><h2>'+g.n+'</h2><span class="rf-lijn"></span></div>');await w(3900);if(af)return;
   s.querySelector('.rf-naam').animate([{opacity:1},{opacity:0}],{duration:500,fill:'both'});await w(500);await spreek(T['vs_'+i],5800);if(af)return;
   scene(cam(D.map+g.bg+'.webp',50,40,1.05,1,8000,'donker')+'<div class="rf-gast">'+img(D.map+'film/'+g.gast+'.webp')+'</div>');await w(700);zeg('praat');await spreek('“'+g.duel.i+'”',5200);einde()})();
 });
}

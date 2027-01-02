/* De schat van de draak. Eerst sluipen: raap goud met de zetten van één stuk en eindig nooit waar de draak straks kijkt.
   Dan een leger kopen tegen de echte stukwaarden. Dan de draak mat zetten. Wat je overhoudt, is je buit. Eerst de regels, dan het scherm. */
const RECHT=[[1,0],[-1,0],[0,1],[0,-1]],SCHUIN=[[1,1],[1,-1],[-1,1],[-1,-1]],SPRONG=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
export const PRIJS={P:1,N:3,B:3,R:5,Q:9};
/* s = {n, i, t, goud:Map(veld->waarde), rots:Set, oog:Set van velden waar ze straks kijkt} */
export function zetten(s){const {n}=s,x=s.i%n,y=Math.floor(s.i/n),l=[];const ga=(r,ver)=>{for(const [dx,dy] of r)for(let k=1;k<=ver;k++){const a=x+dx*k,b=y+dy*k,i=b*n+a;if(a<0||b<0||a>=n||b>=n||s.rots.has(i))break;l.push(i);if(s.goud.has(i))break}};
 if(s.t==='N')ga(SPRONG,1);else{if(/[RQ]/.test(s.t))ga(RECHT,9);if(/[BQ]/.test(s.t))ga(SCHUIN,9)}return l}
/* Haar blik valt op een hele rij of lijn. Er blijft altijd minstens één veilige zet over. */
export function blik(g,s,twee=false){const {n}=s,z=zetten(s);for(let p=0;p<60;p++){const v=new Set();for(let k=0;k<(twee&&p<40?2:1);k++){const q=Math.floor(g()*n),rij=g()<.5;for(let j=0;j<n;j++)v.add(rij?q*n+j:j*n+q)}const veilig=z.filter(i=>!v.has(i));if(veilig.length>=(p<30?2:1)&&(p>20||z.some(i=>v.has(i))))return v}return new Set()}
export function maakKamer(g,niveau){const n=niveau?6:5,stukken=[['R'],['R','B'],['B','N'],['N','B']][niveau]||['R'];
 for(;;){const vrij=[...Array(n*n).keys()],pak=()=>vrij.splice(Math.floor(g()*vrij.length),1)[0],s={n,i:pak(),t:stukken[Math.floor(g()*stukken.length)],goud:new Map(),rots:new Set(),oog:new Set()};
  for(let k=0;k<(n>5?4:3);k++)s.rots.add(pak());const kleur=i=>(i%n+Math.floor(i/n))%2;
  for(const w of n>5?[5,4,3,3,2,2,2,1,1,1]:[4,3,3,2,2,1,1,1]){let i;do i=pak();while(s.t==='B'&&i!==undefined&&kleur(i)!==kleur(s.i));if(i===undefined)break;s.goud.set(i,w)}
  if(zetten(s).length>=3&&[...s.goud.values()].reduce((a,b)=>a+b,0)>=12)return s}}
/* Kan dit leger nog mat geven? Een pion telt mee, want die kan dame worden. */
export const genoeg=l=>l.some(t=>/[QRP]/.test(t))||l.filter(t=>t==='B').length>1||l.includes('B')&&l.includes('N');
/* Het leger op het bord: witte koning op e1, de draak als zwarte koning in het midden. velden: [aangevallen door wit?] komt van de echte schaakregels. */
export function opstelling(g,leger,parse,inCheck){const plek={Q:['d1','d2','c2'],R:['a1','h1','a2','h2'],B:['c1','f1','c2','f2'],N:['b1','g1','c3','f3'],P:['e2','d2','f2','c2','g2','b2','h2','a2']},b={};b.e1='K';
 for(const t of [...leger].sort((a,b)=>PRIJS[b]-PRIJS[a])){const v=[...plek[t],'a3','b3','d3','e3','g3','h3'].find(v=>!b[v]);if(v)b[v]=t}
 const draak=['d5','e5','d6','e6','c6','f6','c5','f5','e7','d7'].sort(()=>g()-.5);
 for(const d of [...draak,'g8','b8','h8','a8']){if(b[d])continue;const c={...b,[d]:'k'};const fen=[8,7,6,5,4,3,2,1].map(r=>{let u='',n=0;for(const f of 'abcdefgh'){const p=c[f+r];if(p){u+=(n||'')+p;n=0}else n++}return u+(n||'')}).join('/')+' w - -';if(!inCheck({...parse(fen),c:'b'}))return fen}}
/* ================= HET SCHERM ================= */
const STEEN='<svg viewBox="0 0 40 40" class="ke-kist" aria-hidden="true"><path d="M4 35 9 18 15 24 20 5 26 20 31 13 37 35Z" fill="#57493f" stroke="#1d1511" stroke-width="2" stroke-linejoin="round"/><path d="M20 5 22 22 18 35M31 13 31 35M9 18 11 35" stroke="#8d7866" stroke-width="2" fill="none"/></svg>';
const munt=w=>'<span class="sc-munt w'+w+'">'+w+'</span>';
export function schat({el,T,K,esc,KN,stuk,man,niveau,wie,naam,klaar,terug,meter,sterren,stil,leeft,draak,R,vecht}){
 const $=s=>el.querySelector(s),g=Math.random,wacht=ms=>new Promise(f=>setTimeout(f,stil()?Math.min(ms,150):ms)),op=(i,f)=>{const b=$('#'+i);if(b)b.onclick=f};
 let s,goud,hart,kaars,tel,uit,bezig,wakker,leger;const MAX=8;
 const begin=()=>{s=maakKamer(g,niveau);goud=0;hart=3;kaars=MAX;tel=0;uit='';bezig=false;wakker=0;leger=[];s.oog=blik(g,s);teken()};
 const praat=t=>'<div class="rk-praat"><div class="rk-kop"><img src="'+wie+'" alt=""></div><div class="rk-woord" role="status"><strong>'+esc(naam)+'</strong><p>'+t+'</p></div></div>',
  draakBeeld=p=>'<div class="sc-draak p'+p+'" aria-hidden="true"><img src="'+draak+p+'.webp" alt="">'+(p===4?'<i>z</i><i>z</i><i>z</i>':'')+'</div>',
  kop=(n,x)=>'<a class="rk-terug" href="#'+terug+'"><i aria-hidden="true">‹</i> '+T.terug+'</a>'+meter('🐉 '+T.pn_schat+' · '+n+'/3',x);
 function teken(){const {n}=s,kan=bezig||wakker?[]:zetten(s);
  const vak=i=>{const x=i%n,y=Math.floor(i/n),w=s.goud.get(i),o=s.oog.has(i),r=s.rots.has(i);return '<button type="button" data-i="'+i+'" class="'+((x+y)%2?'d':'l')+(r?' sc-rots':'')+(o&&!r?' sc-oog':'')+(kan.includes(i)?' ke-kan':'')+(i===s.i?' ik':'')+'" aria-label="'+'abcdefgh'[x]+(n-y)+(w?' '+w+' 🪙':'')+(o?' 👁':'')+'">'+(r?STEEN:'')+(w?munt(w):'')+(i===s.i?stuk(s.t):'')+(x?'':'<i class="r">'+(n-y)+'</i>')+(y===n-1?'<i class="f">'+'abcdefgh'[x]+'</i>':'')+'</button>'};
  el.innerHTML='<div class="rk-spel sp-keuken sp-schat"><div class="rk-bord">'+draakBeeld(wakker?3:hart<3&&uit?1:4)+'<div class="pz-bord ke-bord sc-bord" role="group" style="--n:'+n+'">'+[...Array(n*n).keys()].map(vak).join('')+'</div></div><div class="rk-zij">'+kop(1,0)+praat(uit||T.pd_schat)
   +'<div class="rk-kader"><p class="sc-stand"><b class="sc-goud">'+munt('')+' '+goud+'</b><span class="sc-hart" aria-label="❤ '+hart+'/3">'+'❤'.repeat(hart)+'<u>'+'❤'.repeat(3-hart)+'</u></span><span>🕯️ '+kaars+'</span></p><p class="ke-als"><span>'+T.tr_als+'</span>'+stuk(s.t)+'</p><div class="rk-rij">'+(wakker||!kaars?KN('sV',T.sc_koop+' ›','hoofd'):KN('sV',T.sc_weg+' ›','',tel<1?' disabled':''))+'</div></div></div></div>';
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>stap(+b.dataset.i));op('sV',winkel);if(wakker||!kaars)$('#sV').focus({preventScroll:true});man(s.i)}
 async function stap(i){if(bezig||wakker||!kaars||!zetten(s).includes(i))return;const van=s.i,n=s.n,paard=s.t==='N';bezig=true;uit='';tel++;kaars--;s.i=i;const w=s.goud.get(i);s.goud.delete(i);teken();const ms=paard?440:Math.min(600,260+Math.hypot(van%n-i%n,Math.floor(van/n)-Math.floor(i/n))*75);man(i,van,ms,paard?26:0);K.speel('zet');await wacht(ms);if(!leeft())return;
  if(w){goud+=w;K.speel('juweel');const b=$('[data-i="'+i+'"]');if(b&&!stil()){const x=document.createElement('span');x.className='ke-vlieg sc-plus';x.textContent='+'+w;b.append(x);x.animate([{transform:'none',opacity:1},{transform:'translateY(-120%) scale(1.5)',opacity:0}],{duration:650,easing:'ease-out',fill:'both'});await wacht(300);if(!leeft())return}}
  if(s.oog.has(i)){hart--;uit=hart?T.sc_zien:T.sc_wakker;if(!hart)wakker=1;K.speel(hart?'fout':'brul')}
  if(!wakker&&!kaars)uit=T.sc_op;s.oog=wakker||!kaars?new Set():blik(g,s,niveau>1&&tel>3);bezig=false;teken()}
 /* ---- de wapensmid ---- */
 function winkel(){if(!leeft())return;const leen=goud<5;if(leen)goud=5;leger=[];uit='';K.speel('poort');const over=()=>goud-leger.reduce((a,t)=>a+PRIJS[t],0);
  const toon=()=>{el.innerHTML='<div class="rk-spel sp-schat sc-koop"><div class="rk-bord">'+draakBeeld(1)+'<div class="sc-rek">'+['Q','R','B','N','P'].map(t=>'<button type="button" data-t="'+t+'"'+(PRIJS[t]>over()||leger.length>8?' disabled':'')+' aria-label="'+esc(T.stuk[t])+' '+PRIJS[t]+'">'+stuk(t)+'<b>'+esc(T.stuk[t])+'</b>'+munt(PRIJS[t])+'</button>').join('')+'</div></div><div class="rk-zij">'+kop(2,1/3)+praat(uit||(leen?T.sc_leen+' ':'')+T.sc_winkel)
   +'<div class="rk-kader"><p class="sc-stand"><b class="sc-goud">'+munt('')+' '+over()+'</b></p><div class="sc-leger" role="group">'+(leger.length?leger.map((t,i)=>'<button type="button" data-l="'+i+'" aria-label="✕ '+esc(T.stuk[t])+'">'+stuk(t)+'</button>').join(''):'<span>⚔ …</span>')+'</div><div class="rk-rij">'+KN('sS',T.sc_start+' ›','hoofd',leger.length?'':' disabled')+'</div></div></div></div>';
   el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{leger.push(b.dataset.t);uit='';K.speel('slag');toon()});el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{leger.splice(+b.dataset.l,1);uit='';K.speel('zet');toon()});op('sS',()=>{if(!genoeg(leger)){uit=T.sc_arm;K.speel('fout');return toon()}strijd(over())})};toon()}
 function strijd(buit){K.speel('brul');vecht(opstelling(g,leger,R.parse,R.inCheck),T.sc_vecht,win=>win?einde(buit):leeft()&&(location.hash=terug))}
 function einde(buit){const st=buit>=8?3:buit>=3?2:1;let rec=0;try{rec=+localStorage.getItem('rijk-schat')||0;if(buit>rec)localStorage.setItem('rijk-schat',buit)}catch{}
  el.innerHTML='<div class="rk-toneel breed"><div class="rk-kader sp-einde sc-einde">'+draakBeeld(4).replace(/<i>z<\/i>/g,'')+'<h1>'+T.pn_schat+'</h1>'+sterren(st)+'<p class="sc-buit">'+T.sc_buit+': '+munt('')+' <b>'+buit+'</b>'+(rec&&rec>=buit?' <small>★ '+rec+'</small>':'')+'</p><p class="rk-lood">'+T.sc_eind+'</p><div class="rk-rij">'+KN('sW','‹ '+T.terug,'hoofd')+KN('sO','↻ '+T.tr_weer)+'</div></div></div>';klaar();$('#sW').onclick=()=>location.hash=terug;$('#sO').onclick=begin}
 begin();
}

/* Schaakspelletjes voor jeugd en volwassenen: het hof is gastheer. Alles draait in de browser, records blijven op het toestel. */
const FILES='abcdefgh', W='w', B='b';
const opp=c=>c==='w'?'b':'w', color=p=>p&&(/[A-Z]/.test(p)?'w':'b'), type=p=>p?.toUpperCase(), xy=i=>[i%8,Math.floor(i/8)], at=(x,y)=>x>=0&&x<8&&y>=0&&y<8?y*8+x:-1, sq=i=>FILES[i%8]+(8-Math.floor(i/8)), idx=s=>at(FILES.indexOf(s[0]),8-Number(s[1]));
const knight=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],diag=[[1,1],[1,-1],[-1,1],[-1,-1]],orth=[[1,0],[-1,0],[0,1],[0,-1]],king=[...orth,...diag];
function parse(f){let [s,c='w',rights='-',ep='-']=f.split(' ');let b=[];for(let ch of s){if(ch==='/')continue;if(/[1-8]/.test(ch))b.push(...Array(+ch).fill(null));else b.push(ch)}return {b,c,rights,ep:ep==='-'?-1:idx(ep)}}
function fen(s){let rows=[];for(let y=0;y<8;y++){let out='',n=0;for(let x=0;x<8;x++){let p=s.b[8*y+x];if(!p)n++;else{if(n)out+=n;n=0;out+=p}}if(n)out+=n;rows.push(out)}return rows.join('/')+' '+s.c+' '+(s.rights||'-')+' '+(s.ep<0?'-':sq(s.ep))+' 0 1'}
function attacks(b,i){let p=b[i];if(!p)return [];let [x,y]=xy(i),t=type(p),d=color(p)==='w'?-1:1,arr=[];if(t==='P')return [[x-1,y+d],[x+1,y+d]].map(([a,z])=>at(a,z)).filter(a=>a>=0);if(t==='N'||t==='K')return (t==='N'?knight:king).map(([a,z])=>at(x+a,y+z)).filter(a=>a>=0);for(let [a,z] of t==='B'?diag:t==='R'?orth:king){for(let j=1;j<8;j++){let v=at(x+a*j,y+z*j);if(v<0)break;arr.push(v);if(b[v])break}}return arr}
function attacked(b,i,c){return b.some((p,j)=>color(p)===c&&attacks(b,j).includes(i))}
function inCheck(s,c=s.c){let i=s.b.indexOf(c==='w'?'K':'k');return i<0||attacked(s.b,i,opp(c))}
function pseudo(s){let {b,c}=s,m=[];let add=(f,t,extra={})=>{if(t<0||color(b[t])===c||type(b[t])==='K')return;let promo=type(b[f])==='P'&&(t<8||t>=56);for(let p of promo?['Q','R','B','N']:[null])m.push({f,t,p,...extra})};for(let i=0;i<64;i++){if(color(b[i])!==c)continue;let p=b[i],t=type(p),[x,y]=xy(i);if(t==='P'){let d=c==='w'?-1:1,v=at(x,y+d);if(v>=0&&!b[v]){add(i,v);let v2=at(x,y+2*d);if(y===(c==='w'?6:1)&&!b[v2])add(i,v2)}for(let v of attacks(b,i))if(b[v]&&color(b[v])!==c)add(i,v);else if(v===s.ep&&b[v+(c==='w'?8:-8)]===(c==='w'?'p':'P'))add(i,v,{ep:true})}else{for(let v of attacks(b,i))add(i,v);if(t==='K'&&i===(c==='w'?60:4)&&!inCheck(s)){let e=opp(c),r=c==='w'?'R':'r',right=c==='w'?'K':'k',left=c==='w'?'Q':'q';if(s.rights.includes(right)&&b[i+3]===r&&!b[i+1]&&!b[i+2]&&!attacked(b,i+1,e)&&!attacked(b,i+2,e))add(i,i+2,{castle:1});if(s.rights.includes(left)&&b[i-4]===r&&!b[i-1]&&!b[i-2]&&!b[i-3]&&!attacked(b,i-1,e)&&!attacked(b,i-2,e))add(i,i-2,{castle:-1})}}}return m}
function play(s,m){let b=s.b.slice(),p=b[m.f],capt=b[m.t],rights=s.rights; b[m.f]=null;b[m.t]=m.p?(s.c==='w'?m.p:m.p.toLowerCase()):p;if(m.ep)b[m.t+(s.c==='w'?8:-8)]=null;if(m.castle){let r=m.castle>0?m.f+3:m.f-4;b[m.f+m.castle]=b[r];b[r]=null}if(type(p)==='K')rights=rights.replace(s.c==='w'?/[KQ]/g:/[kq]/g,'');for(let [i,r] of [[0,'q'],[7,'k'],[56,'Q'],[63,'K']])if(m.f===i||m.t===i)rights=rights.replace(r,'');return {b,c:opp(s.c),rights: rights||'-',ep:type(p)==='P'&&Math.abs(m.t-m.f)===16?(m.f+m.t)/2:-1}}
function legal(s){return pseudo(s).filter(m=>!inCheck(play(s,m),s.c))}
const code=m=>sq(m.f)+sq(m.t)+(m.p?m.p.toLowerCase():'');
function move(s,str){return legal(s).find(m=>code(m)===str)}
function duelDead(s){
 const pieces=s.b.map((p,i)=>({p,i})).filter(x=>x.p&&type(x.p)!=='K');
 if(!pieces.length)return true;
 if(pieces.length===1)return ['B','N'].includes(type(pieces[0].p));
 return pieces.every(x=>type(x.p)==='B')&&new Set(pieces.map(x=>(x.i%8+Math.floor(x.i/8))%2)).size===1;
}

const $=s=>document.querySelector(s),D=JSON.parse($('#sp-data').textContent),T=D.t,el=$('#sp');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const RK='schaakspel-records';let rec={};try{rec=JSON.parse(localStorage.getItem(RK))||{}}catch{}
const LAAG=new Set(['kluis','memo']),WIE={kluis:'zwart',fabel:'fabiaan',weeg:'machteld',memo:D.hof.some(x=>x.i==='liam')?'liam':'joris',storm:'roderik',tocht:'joris',dames:'isabeau',geheugen:'anselmus',vlieg:'roderik',invasie:'zwart'},VOLG=['vlieg','invasie',...Object.keys(WIE).slice(0,8)];
/* Kinderen komen binnen op #kind, #vlieg-k of #invasie-k en krijgen de vrolijke bende. */
const INRIJK=window.parent!==window&&new URLSearchParams(location.search).has('rijk');if(INRIJK)document.documentElement.classList.add('inrijk');const meld=goed=>{if(INRIJK)window.parent.postMessage({rijkspel:1,goed:!!goed},location.origin)};
let kind=false,mild=false,spel_=null;const gast=()=>kind?D.bende:D.hof,kop=(x,m='')=>kind?D.app+'assets/bots/'+x.i+(m?'-'+m:'')+'.svg':prent(x.i,m);
const naam=i=>D.hof.find(x=>x.i===i)?.n||'',prent=(i,m='')=>D.app+'assets/bots/hof/'+i+(m?'-'+m:'')+'.webp';
const stuk=c=>'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>';
const BEGIN_='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR',FEITBORD={0:{b:'8/8/8/8/3Q4/8/8/8',m:['c5','e5','c3','e3']},1:{b:'6k1/5ppp/8/8/8/8/5PPP/3R2K1',z:['d1d8'],r:['g8']},3:{b:'8/4P3/8/8/8/8/8/8',z:['e7e8Q'],m:['e8']},4:{b:BEGIN_,z:['f2f3','e7e5','g2g4','d8h4'],r:['e1']},7:{b:'4r1k1/8/8/8/8/8/5PPP/4K2R',r:['e1','e8']},8:{b:'8/8/8/8/8/8/8/N7',t:1},12:{b:'4k3/8/8/1QQQ4/2Q1Q3/1QQQ4/3Q4/4K3',m:['b5','c5','d5','c4','e4','b3','c3','d3','d2']},13:{b:BEGIN_,m:['h1']}};
const veldnr=v=>v.charCodeAt(0)-97+(8-v[1])*8;
function miniBord(k,f){
 let klok=0;const teken=(b,m=[],r=[],s=[])=>{k.innerHTML=b.map((p,i)=>'<i class="'+((i%8+(i>>3))%2?'d':'l')+(m.includes(i)?' m':r.includes(i)?' r':s.includes(i)?' s':'')+'">'+(p?stuk(p):'')+'</i>').join('')},
 zetten=f.t?(()=>{const sp=i=>[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].map(([x,y])=>[i%8+x,(i>>3)+y]).filter(([x,y])=>x>=0&&y>=0&&x<8&&y<8).map(([x,y])=>x+y*8);for(;;){const w=[56],z=new Set(w);for(;;){const o=sp(w.at(-1)).filter(i=>!z.has(i)).map(i=>[sp(i).filter(j=>!z.has(j)).length+Math.random()*.5,i]).sort((a,b)=>a[0]-b[0])[0];if(!o)break;w.push(o[1]);z.add(o[1])}if(w.length===64)return w.slice(1).map((t,i)=>[w[i],t])}})():(f.z||[]).map(z=>[veldnr(z),veldnr(z.slice(2)),z[4]]),
 speel=()=>{clearTimeout(klok);let b=f.b.split('/').flatMap(x=>[...x].flatMap(c=>/\d/.test(c)?Array(+c).fill(null):[c])),n=0;const m=(f.m||[]).map(veldnr),r=(f.r||[]).map(veldnr),was=[];teken(b,zetten.length?[]:m,zetten.length?[]:r);
  const stap=()=>{if(!k.isConnected)return;const [v,t,p]=zetten[n++];b=b.slice();b[t]=p||b[v];b[v]=null;was.push(v);const af=n===zetten.length;teken(b,af?m:[],af?r:[],f.t?was:af?[]:[v,t]);if(!af)klok=setTimeout(stap,f.t?170:1000)};if(zetten.length)klok=setTimeout(stap,f.t?500:900)};
 k.onclick=speel;speel()}
const schud=l=>{const k=[...l];for(let i=k.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[k[i],k[j]]=[k[j],k[i]]}return k},een=l=>l[Math.floor(Math.random()*l.length)];
const KN=(id,t,k='')=>'<button type="button" id="'+id+'" class="sp-knop '+k+'">'+t+'</button>';
const nog=n=>T.nog.replace(/(?<![A-Za-z])N(?![A-Za-z])/,n);
let nu='',klokken=[],ronde=0;const na=(f,ms)=>{const r=ronde,t=setTimeout(()=>{if(r===ronde)f()},ms);klokken.push(t);return t},stop=()=>{spel_?.stop();spel_=null;ronde++;klokken.forEach(clearTimeout);klokken=[]};
const toonRec=k=>rec[k]===undefined?'':T.record+': '+rec[k];
function overzicht(){
 stop();nu='';document.title=D.titel;if(kind){el.innerHTML='<h1>'+T.n+'</h1><div class="sp-kaarten sp-groot2">'+['vlieg','invasie'].map((k,i)=>'<a href="#'+k+'-k"><img src="'+kop(D.bende[i?4:2],'blij')+'" alt="" width="200" height="200"><span><strong>'+T[k]+'</strong><small>'+T[k+'_d']+'</small>'+(rec[k+'-k']!==undefined?'<em>'+toonRec(k+'-k')+'</em>':'')+'</span></a>').join('')+'</div>';return}
 el.innerHTML='<h1>'+D.kop+'</h1><p class="sp-lood">'+T.d+'</p><div class="sp-kaarten">'+VOLG.map(k=>'<a href="#'+k+'"><img src="'+prent(WIE[k])+'" alt="" width="200" height="200" loading="lazy"><span><strong>'+T[k]+'</strong><small>'+T[k+'_d']+'</small><em>'+esc(naam(WIE[k]))+(rec[k]!==undefined?' · '+toonRec(k):'')+'</em></span></a>').join('')+'</div>';
}
/* Het podium van een spel: gastheer, titel, teller en speelveld. */
function doek(k,h,teller=''){
 el.innerHTML='<div class="sp-spel spel-'+k+'"><header class="sp-top"><img id="spHost" src="'+prent(WIE[k])+'" alt="" width="84" height="84"><div><h1>'+T[k]+'</h1><p id="spZeg" role="status">'+T[k+'_d']+'</p></div><div class="sp-tel"><b id="spTel">'+teller+'</b><small id="spRec">'+toonRec(k)+'</small></div></header><div id="spVeld">'+h+'</div><p class="sp-voet"><a href="#">‹ '+T.alle+'</a></p></div>';
}
const zeg=(t,m='')=>{const z=$('#spZeg');if(z)z.textContent=t;const h=$('#spHost');if(h)h.src=prent(WIE[nu],m)},tel=t=>{const x=$('#spTel');if(x)x.textContent=t};
function einde(goed,score,extra=''){
 stop();const beter=score!==null&&(rec[nu]===undefined?LAAG.has(nu)||score>0:LAAG.has(nu)?score<rec[nu]:score>rec[nu]);if(beter&&(goed||!LAAG.has(nu))){rec[nu]=score;try{localStorage.setItem(RK,JSON.stringify(rec))}catch{}}
 meld(goed);const r=beter&&(goed||!LAAG.has(nu));zeg(r?T.nieuwrecord:goed?T.win:T.verlies,r||goed?'blij':'sip');$('#spRec').textContent=toonRec(nu);
 const d=document.createElement('div');d.className='sp-eind';d.innerHTML=extra+'<div class="sp-rij">'+KN('spWeer',T.opnieuw,'hoofd')+'</div>';$('#spVeld').append(d);$('#spWeer').onclick=()=>SPELEN[nu]();$('#spWeer').focus({preventScroll:true});d.scrollIntoView({block:'nearest',behavior:'smooth'});
}
const veld=(n,inh,kl=()=>'',f=null)=>'<div class="pz-bord sp-bord" style="--n:'+n+'">'+[...Array(n*n).keys()].map(i=>'<button type="button" data-i="'+i+'" class="'+((i%n+Math.floor(i/n))%2?'d':'l')+' '+kl(i)+'" aria-label="'+'abcdefgh'[i%n]+(n-Math.floor(i/n))+(f?.(i)||'')+'">'+inh(i)+(i%n?'':'<em class="sp-r">'+(n-Math.floor(i/n))+'</em>')+(i<n*n-n?'':'<em class="sp-f">'+'abcdefgh'[i%n]+'</em>')+'</button>').join('')+'</div>';
/* Behendigheidsspel: eerst je ruiter kiezen, dan spelen op een groot doek. */
function arcade(k){
 stop();const rk=k+(kind?'-k':mild?'-m':''),l=gast();let wie=0;try{wie=Math.max(0,l.findIndex(x=>x.i===localStorage.getItem('schaakspel-ruiter'+(kind?'-k':''))))}catch{}
 el.innerHTML='<div class="sp-spel sp-arc"><header class="sp-top"><img id="spHost" src="'+kop(l[wie])+'" alt="" width="84" height="84"><div><h1>'+T[k]+'</h1><p id="spZeg" role="status">'+T[k+'_d']+'</p></div><div class="sp-tel"><b id="spTel">0</b><small id="spRec">'+toonRec(rk)+'</small></div></header><div id="spDoek"></div><div class="sp-onder"><div class="sp-ruiters" role="group" aria-label="'+T.ruiter+'">'+l.map((x,i)=>'<button type="button" data-r="'+i+'" aria-pressed="'+(i===wie)+'" aria-label="'+esc(x.n)+'"><img src="'+kop(x)+'" alt="" width="48" height="48"></button>').join('')+'</div>'+KN('spGeluid','')+'</div><p class="sp-voet"><a href="'+(kind?D.app+'#mela':'#')+'">‹ '+T.alle+'</a></p></div>';
 const g=$('#spGeluid'),gt=()=>{g.innerHTML=(ARC.geluidAan()?'🔊':'🔇');g.setAttribute('aria-label',T.geluid);g.setAttribute('aria-pressed',String(ARC.geluidAan()))};gt();g.onclick=()=>{ARC.zetGeluid(!ARC.geluidAan());gt();$('.arc-doek')?.focus({preventScroll:true})};
 const begin=()=>{spel_?.stop();const h=$('#spDoek');h.innerHTML='';zeg_(T[k+'_d'],'');spel_=ARC[k]({houder:h,kind,mild:kind||mild,T,ruiter:kop(l[wie]),score:n=>tel(n),klaar:(n,gewonnen=false,verder=null)=>{meld(k==='invasie'?gewonnen:n>9);const af=!!verder;const oud=rec[rk]??0,nieuw=n>oud;if(nieuw){rec[rk]=n;try{localStorage.setItem(RK,JSON.stringify(rec))}catch{}}zeg_(af?T.gered:nieuw?T.nieuwrecord:n>=oud*.7&&n>4?T.win:T.verlies,nieuw||af?'blij':'sip');$('#spRec').textContent=toonRec(rk);const d=document.createElement('div');d.className='arc-eind';d.innerHTML='<p>'+(af?T.gered:nieuw?T.nieuwrecord:T.verlies)+'</p><b>'+n+'</b>'+(af?KN('spVerder',T.verder):'')+KN('spWeer',T.opnieuw,'hoofd');h.append(d);const r=ronde;setTimeout(()=>{if(r!==ronde||!d.isConnected)return;$('#spWeer').onclick=begin;if(af)$('#spVerder').onclick=()=>{d.remove();zeg_(T[k+'_d'],'');verder()};$('#spWeer').focus({preventScroll:true})},450)}});el.dataset.t='1';el.arcTest=spel_._};
 const zeg_=(t,m)=>{$('#spZeg').textContent=t;$('#spHost').src=kop(l[wie],m)};
 el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{wie=+b.dataset.r;try{localStorage.setItem('schaakspel-ruiter'+(kind?'-k':''),l[wie].i)}catch{}el.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));begin()});begin();
}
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

const SPELEN={
 vlieg:()=>arcade('vlieg'),invasie:()=>arcade('invasie'),
 /* De kluis: vier stukken, acht beurten. */
 /* Makkelijke kluis: drie stukken, vier soorten. */
 kluis(){
  stop();const S=mild?'QRBN':'KQRBNP',A=mild?3:4,leeg=()=>Array(A).fill(''),geheim=[...Array(A)].map(()=>een([...S])),rijen=[];let nuR=leeg();
  /* Elk vakje krijgt zelf zijn antwoord: r = juist, b = juist stuk op de verkeerde plaats, x = zit er niet in. */
  const merk=r=>{const k=Array(A).fill('x'),over=[...geheim];r.forEach((c,i)=>{if(c===geheim[i]){k[i]='r';over[i]=''}});r.forEach((c,i)=>{if(k[i]==='r')return;const j=over.indexOf(c);if(j>=0){k[i]='b';over[j]=''}});return {k,goed:k.filter(x=>x==='r').length}};
  const vakje=c=>'<span class="sp-vak">'+(c?stuk(c):'')+'</span>';
  const teken=()=>{const klaar=rijen.length&&rijen.at(-1).goed===A||rijen.length===8;tel(rijen.length+' / 8');
   $('#spVeld').innerHTML='<div class="sp-kluis"><ol>'+rijen.map(r=>'<li><div>'+r.r.map((c,i)=>'<span class="sp-kl '+r.k[i]+'" role="img" aria-label="'+D.stuk[c]+': '+(r.k[i]==='r'?T.raak:r.k[i]==='b'?T.bijna:'✕')+'">'+vakje(c)+(r.k[i]==='r'?'<b>✓</b>':r.k[i]==='b'?'<b>↔</b>':'')+'</span>').join('')+'</div></li>').join('')+(klaar?'':'<li class="nu"><div>'+nuR.map((c,i)=>'<button type="button" class="sp-vak" data-v="'+i+'" aria-label="'+(i+1)+(c?' '+D.stuk[c]:'')+'">'+(c?stuk(c):'')+'</button>').join('')+'</div>'+KN('kOk',T.controleer,nuR.every(Boolean)?'hoofd':'')+'</li>')+'</ol>'
    +(klaar?'':'<div class="sp-bank">'+[...S].map(c=>'<button type="button" data-c="'+c+'" aria-label="'+D.stuk[c]+'">'+stuk(c)+'</button>').join('')+'</div>')+'<p class="sp-uitleg"><span class="sp-kl r"><b>✓</b></span> '+T.raak+' <span class="sp-kl b"><b>↔</b></span> '+T.bijna+'</p></div>';
   if(klaar)return;$('#kOk').disabled=!nuR.every(Boolean);
   el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const i=nuR.indexOf('');if(i>=0){nuR[i]=b.dataset.c;teken()}});el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{nuR[+b.dataset.v]='';teken()});
   $('#kOk').onclick=()=>{const m=merk(nuR);rijen.push({r:nuR,...m});nuR=m.goed===A?leeg():nuR.map((c,i)=>m.k[i]==='r'?c:'');teken();if(m.goed===A)einde(true,rijen.length);else if(rijen.length===8)einde(false,null,'<p>'+T.code+'</p><div class="sp-code">'+geheim.map(vakje).join('')+'</div>');else zeg(nog(8-rijen.length),m.goed>A-2?'schrik':'denk')}};
  doek('kluis','');if(mild)zeg([['vier stukken','drie stukken'],['vier Figuren','drei Figuren'],['four','three'],['cuatro','tres'],['quatre','trois'],['quatro','três'],['Dört','Üç'],['kete nne','kete tatu'],['أربع','ثلاث'],['四','三'],['चार','तीन'],['நான்கு','மூன்று'],['నాలుగు','మూడు'],['চারটে','তিনটে']].reduce((t,[a,b])=>t.replace(a,b),T.kluis_d.normalize('NFC')));teken();
 },
 /* Feit of fabel: tien stellingen. Wat je op een bord kunt laten zien, toont een klein bord na je antwoord: b = stelling, z = zetten, m = goud, r = rood, t = paardentocht. */
 fabel(){
  stop();const l=schud(T.feiten).slice(0,10);let i=0,s=0;doek('fabel','');
  const toon=()=>{const [q]=l[i];tel((i+1)+' / 10');$('#spVeld').innerHTML='<div class="sp-blad"><p class="sp-stelling">'+esc(q)+'</p><div class="sp-rij">'+KN('fJa',T.waar,'hoofd')+KN('fNee',T.nietwaar,'hoofd')+'</div></div>';$('#fJa').onclick=()=>kies(1);$('#fNee').onclick=()=>kies(0)};
  const kies=a=>{const [q,w,u]=l[i],ok=a===w;s+=ok;zeg((ok?'✓ ':'✗ ')+(w?T.waar:T.nietwaar),ok?'blij':'schrik');$('#spVeld').innerHTML='<div class="sp-blad '+(ok?'goed':'fout')+'"><p class="sp-stelling">'+esc(q)+'</p><p class="sp-antw">'+esc(u)+'</p>'+(FEITBORD[T.feiten.indexOf(l[i])]?'<button type="button" class="sp-mini" id="fBord" aria-label="↻"></button>':'')+'<div class="sp-rij">'+KN('fVer','›','hoofd')+'</div></div>';$('#fVer').setAttribute('aria-label',i<9?String(i+2):T.juist);$('#fVer').onclick=()=>{if(++i<10){zeg(T.fabel_d);toon()}else{$('#spVeld').innerHTML='<p class="sp-groot">'+s+' / 10</p>';einde(s>=7,s)}};$('#fVer').focus({preventScroll:true});const f=FEITBORD[T.feiten.indexOf(l[i])];if(f)miniBord($('#fBord'),f)};
  toon();
 },
 /* De weegschaal: tel sneller dan de tijd. */
 weeg(){
  stop();const W={P:1,N:3,B:3,R:5,Q:9};let s=0;doek('weeg','','0');
  const kant=n=>[...Array(n)].map(()=>een('PPPNNBBRRQ'.split(''))),som=l=>l.reduce((a,c)=>a+W[c],0);
  const toon=()=>{const n=Math.min(6,2+Math.floor(s/4));let a,b,x=0;do{a=kant(1+Math.floor(Math.random()*n));b=kant(1+Math.floor(Math.random()*n))}while(++x<200&&(Math.abs(som(a)-som(b))>(s<4?9:4)||a.join()===b.join()||Math.random()<.25&&som(a)===som(b)));
   const tijd=Math.max(3200,9000-s*280),r=ronde;$('#spVeld').innerHTML='<div class="sp-balans"><div class="sp-arm" id="wArm"></div>'+[a,b].map((l,i)=>'<button type="button" class="sp-schaal" data-w="'+i+'" aria-label="'+l.map(c=>D.stuk[c]).join(', ')+'">'+l.map(c=>stuk(i?c.toLowerCase():c)).join('')+'</button>').join('')+'</div><div class="sp-rij">'+KN('wGelijk','= '+T.evenzwaar)+'</div><div class="sp-tijd"><i style="animation-duration:'+tijd+'ms"></i></div>';
   let vast=false;const kies=k=>{if(vast||r!==ronde)return;vast=true;klokken.forEach(clearTimeout);klokken=[];const d=som(a)-som(b),goed=k===(d>0?0:d<0?1:2);$('#wArm').style.transform='rotate('+(d>0?-7:d<0?7:0)+'deg)';el.querySelectorAll('.sp-schaal').forEach((e,i)=>{e.classList.add(d===0||(d>0)===(i===0)?'zwaar':'licht');e.insertAdjacentHTML('beforeend','<b>'+som(i?b:a)+'</b>')});$('.sp-tijd i').style.animationPlayState='paused';
    if(goed){s++;tel(s);zeg('✓ '+som(a)+' – '+som(b),'blij');na(toon,900)}else na(()=>einde(s>=10,s),900)};
   el.querySelectorAll('[data-w]').forEach(e=>e.onclick=()=>kies(+e.dataset.w));$('#wGelijk').onclick=()=>kies(2);na(()=>kies(-1),tijd)};
  toon();
 },
 /* Hofmemory: paren van dezelfde persoon. */
 memo(){
  stop();/* Vier van het hof en vier van de bende: gezichten die je echt uit elkaar kunt houden. */const er=(l,v)=>[...v.filter(i=>l.some(x=>x.i===i)),...l.map(x=>x.i).filter(i=>!v.includes(i))].slice(0,4),wie=[...er(D.hof,['zwart','isabeau','roderik','joris']),...er(D.bende,['blub','oehoe','vonk','kwak'])];while(wie.length<8)wie.push('Q');const tint=Object.fromEntries(wie.map((w,i)=>[w,i*45+20]));const k=schud([...wie,...wie]);let open=[],weg=new Set(),n=0,vast=false;doek('memo','','0');
  const maat=w=>D.hof.some(x=>x.i===w)?null:D.bende.find(x=>x.i===w),noem=w=>maat(w)?.n||naam(w),beeld=w=>w==='Q'?stuk('Q'):'<img'+(maat(w)?' class="maat"':'')+' src="'+(maat(w)?D.app+'assets/bots/'+w+'.svg':prent(w))+'" alt="" width="200" height="200"><small style="background:hsl('+tint[w]+' 62% 30%)">'+esc(noem(w))+'</small>';
  $('#spVeld').innerHTML='<div class="sp-memo">'+k.map((w,i)=>'<button type="button" data-k="'+i+'" aria-label="'+(i+1)+'"><span class="rug">♛</span><span class="voor" style="background:hsl('+(tint[w]??35)+' 45% 62%);border-color:hsl('+(tint[w]??35)+' 70% 60%)">'+beeld(w)+'</span></button>').join('')+'</div>';const kn=[...el.querySelectorAll('[data-k]')];
  const draai=(i,aan)=>{kn[i].classList.toggle('open',aan);kn[i].setAttribute('aria-label',aan?noem(k[i])||'♛':String(i+1))};
  kn.forEach((b,i)=>b.onclick=()=>{if(vast||weg.has(i)||open.includes(i))return;draai(i,true);open.push(i);if(open.length<2)return;tel(++n);const [a,c]=open;open=[];if(k[a]===k[c]){weg.add(a).add(c);kn[a].classList.add('paar');kn[c].classList.add('paar');zeg('✓ '+noem(k[a]),'blij');if(weg.size===16)na(()=>einde(true,n),600)}else{vast=true;zeg(T.memo_d,'denk');na(()=>{draai(a,false);draai(c,false);vast=false},950)}});
 },
 /* Puzzelstorm: drie minuten, drie fouten. */
 async storm(){
  stop();const r=ronde;doek('storm','<p>…</p>','0');BOEK??=await fetch(D.app+'klas.json').then(x=>x.json());if(r!==ronde||nu!=='storm')return;
  const reeks=[0,1,2,3].flatMap(g=>schud(['mate','vision','fork','defense','pin','tactic'].flatMap(m=>{const l=BOEK.thema[m].l,q=Math.floor(l.length/4);return schud(l.slice(g*q,(g+1)*q)).slice(0,g?4:3)})));
  let i=0,s=0,fout=0,p,kies=null,vast=false;const eind=Date.now()+180000;
  const klok=()=>{const t=Math.max(0,Math.ceil((eind-Date.now())/1000)),x=$('#stKlok');if(x)x.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');if(!t)return einde(s>=12,s);na(klok,250)};
  const teken=(laatst=[],kl='')=>{const o=reeks[i],zw=p.c==='b',doel=kies===null?[]:legal(p).filter(m=>m.f===kies).map(m=>m.t);$('#stBord').innerHTML='<div class="pz-bord sp-bord '+kl+'" style="--n:8">'+[...Array(64).keys()].map(k=>{const j=zw?63-k:k,c=p.b[j];return '<button type="button" data-i="'+j+'" class="'+((j%8+(j>>3))%2?'d':'l')+(kies===j?' k':'')+(laatst.includes(j)?' z':'')+(doel.includes(j)?(c?' v':' p'):'')+'" aria-label="'+sq(j)+(c?' '+D.stuk[c.toUpperCase()]:'')+'">'+(c?stuk(c):'')+'</button>'}).join('')+'</div>';$('#stVraag').innerHTML='<strong>'+(zw?D.zwart:D.wit)+'</strong> '+esc(o.p);$('#stLeven').textContent='♥'.repeat(3-fout)+'♡'.repeat(fout);
   el.querySelectorAll('#stBord [data-i]').forEach(b=>b.onclick=()=>klik(+b.dataset.i))};
  const volgende=()=>{if(++i>=reeks.length)return einde(true,s);p=parse(reeks[i].f);kies=null;vast=false;teken()};
  const klik=j=>{if(vast)return;const m=kies===null?[]:legal(p).filter(m=>m.f===kies&&m.t===j);if(m.length){const z=m.find(x=>reeks[i].a.includes(code(x)))||m[0],ok=reeks[i].a.includes(code(z));vast=true;kies=null;p=play(p,z);if(ok){s++;tel(s);zeg('✓ '+s,'blij')}else{fout++;zeg('✗ '+nog(3-fout),'schrik')}teken([z.f,z.t],ok?'ok':'mis');return na(()=>fout>=3?einde(s>=12,s):volgende(),ok?350:900)}
   kies=p.b[j]&&color(p.b[j])===p.c&&kies!==j?j:null;teken()};
  $('#spVeld').innerHTML='<div class="sp-storm"><div id="stBord"></div><div><p class="sp-klok"><b id="stKlok">3:00</b> <span id="stLeven"></span></p><p id="stVraag"></p></div></div>';p=parse(reeks[0].f);teken();klok();
 },
 /* Paardentocht op 5×5, 6×6 en 8×8. */
 tocht(n=5){/* op 4 × 4 bestaat geen volledige tocht */
  stop();const pad=[];let klaar=false;const buur=i=>[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].map(([a,b])=>[i%n+a,Math.floor(i/n)+b]).filter(([x,y])=>x>=0&&y>=0&&x<n&&y<n).map(([x,y])=>y*n+x);
  doek('tocht','');const teken=()=>{const hier=pad.at(-1),kan=hier===undefined?[]:buur(hier).filter(i=>!pad.includes(i));tel(pad.length+' / '+n*n);
   $('#spVeld').innerHTML='<div class="sp-rij sp-maten">'+[5,6,8].map(m=>'<button type="button" data-m="'+m+'" class="sp-knop'+(m===n?' aan':'')+'">'+m+' × '+m+'</button>').join('')+KN('tTerug','↶')+'</div>'+veld(n,i=>i===hier?stuk('N'):pad.includes(i)?'<b>'+(pad.indexOf(i)+1)+'</b>':'',i=>i===hier?'k':pad.includes(i)?'weg':kan.includes(i)?'p':'');$('#tTerug').setAttribute('aria-label','↶ '+(pad.length));$('#tTerug').disabled=klaar||pad.length<2;
   el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>SPELEN.tocht(+b.dataset.m));$('#tTerug').onclick=()=>{pad.pop();teken()};
   el.querySelectorAll('.sp-bord [data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(klaar||pad.length&&!kan.includes(i))return;pad.push(i);const rest=n*n-pad.length;if(!rest){klaar=true;teken();return einde(true,n*n)}const vast=!buur(i).some(j=>!pad.includes(j));zeg(vast?T.verlies+' ↶':nog(rest),vast?'sip':rest<6?'schrik':'');teken()})};
  pad.push(0);teken();
 },
 /* Dames die elkaar met rust laten. */
 dames(n=mild?4:5){
  stop();const q=new Set();let klaar=false;const ziet=(a,b)=>a!==b&&(a%n===b%n||Math.floor(a/n)===Math.floor(b/n)||Math.abs(a%n-b%n)===Math.abs(Math.floor(a/n)-Math.floor(b/n)));
  doek('dames','');const teken=()=>{const l=[...q],ruzie=l.filter(a=>l.some(b=>ziet(a,b)));tel(l.length+' / '+n);
   $('#spVeld').innerHTML='<div class="sp-rij sp-maten">'+[4,5,6,8].map(m=>'<button type="button" data-m="'+m+'" class="sp-knop'+(m===n?' aan':'')+'">'+m+' × '+m+'</button>').join('')+'</div>'+veld(n,i=>q.has(i)?stuk('Q'):'',i=>ruzie.includes(i)?'v':q.has(i)?'g':'');
   el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>SPELEN.dames(+b.dataset.m));
   el.querySelectorAll('.sp-bord [data-i]').forEach(b=>b.onclick=()=>{if(klaar)return;const i=+b.dataset.i;q.has(i)?q.delete(i):q.size<n&&q.add(i);const l2=[...q],r=l2.some(a=>l2.some(b=>ziet(a,b)));if(q.size===n&&!r){klaar=true;teken();return einde(true,n)}const kan=(rij,l)=>rij===n||(l.some(a=>Math.floor(a/n)===rij)?kan(rij+1,l):[...Array(n).keys()].some(k=>{const v=rij*n+k;return !l.some(a=>ziet(a,v))&&kan(rij+1,[...l,v])})),dood=!r&&!kan(0,l2);zeg(r?'✗':dood?T.vast:nog(n-q.size),r||dood?'schrik':'');teken()})};teken();
 },
 /* Scherp geheugen: elke ronde een stuk meer. */
 geheugen(){
  stop();let lv=1;doek('geheugen','','1');
  let N=4;const start=()=>{N=lv<3?4:lv<5?5:lv<8?6:8;const n=Math.min(16,2+lv),pl=schud([...Array(N*N).keys()]),st={};st[pl[0]]='K';st[pl[1]]='k';for(let i=2;i<n;i++){let p=een([...'QRBNPqrbnp']),v=pl[i];if('Pp'.includes(p)&&(v<N||v>=N*N-N))p=p==='P'?'N':'n';st[v]=p}
   tel(lv);zeg(T.kijk,'denk');$('#spVeld').innerHTML=veld(N,i=>st[i]?stuk(st[i]):'')+'<div class="sp-tijd"><i style="animation-duration:'+(5000+lv*250)+'ms"></i></div>';na(()=>bouw(st),5000+lv*250)};
  const bouw=st=>{const mijn={},over=Object.values(st).sort();let kies=over[0];zeg(T.plaatsen);const rest=()=>{const o=[...over];for(const c of Object.values(mijn))o.splice(o.indexOf(c),1);return o};
   const teken=()=>{const o=rest();if(!o.includes(kies))kies=o[0]||null;$('#spVeld').innerHTML=veld(N,i=>mijn[i]?stuk(mijn[i]):'')+'<div class="sp-bank">'+[...new Set(over)].map(c=>{const n=o.filter(x=>x===c).length;return '<button type="button" data-c="'+c+'" class="'+(c===kies?'aan':'')+'"'+(n?'':' disabled')+' aria-label="'+D.stuk[c.toUpperCase()]+' '+n+'">'+stuk(c)+(n>1?'<b>'+n+'</b>':'')+'</button>'}).join('')+KN('gOk',T.controleer,o.length?'':'hoofd')+'</div>';$('#gOk').disabled=!!o.length;
    el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{kies=b.dataset.c;teken()});el.querySelectorAll('.sp-bord [data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(mijn[i])delete mijn[i];else if(kies)mijn[i]=kies;teken()});
    $('#gOk').onclick=()=>{const goed=Object.keys(st).every(i=>st[i]===mijn[i]);$('#spVeld').innerHTML=veld(N,i=>st[i]?stuk(st[i]):'',i=>st[i]?(mijn[i]===st[i]?'g':'v'):mijn[i]?'z':'');if(goed){lv++;zeg(T.win,'blij');na(start,1300)}else einde(lv>5,lv-1)}};teken()};
  start();
 }
};
let BOEK=null;
function route(){const [k,kk]=location.hash.slice(1).split('-');kind=k==='kind'||kk==='k'&&/^(vlieg|invasie)$/.test(k);mild=kk==='m';document.body.classList.toggle('kind',kind);if(SPELEN[k]){nu=k;document.title=T[k]+' | '+D.site;SPELEN[k]();scrollTo(0,0)}else overzicht()}
addEventListener('hashchange',route);route();

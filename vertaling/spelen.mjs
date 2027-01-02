/* Schaakspelletjes voor jeugd en volwassenen: het hof is gastheer. Alles draait in de browser, records blijven op het toestel. */
/*REGELS*/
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
 el.innerHTML='<div class="sp-spel sp-arc"><header class="sp-top"><img id="spHost" src="'+kop(l[wie])+'" alt="" width="84" height="84"><div><h1>'+T[k]+'</h1><p id="spZeg" role="status">'+T[k+'_d']+'</p></div><div class="sp-tel"><b id="spTel">0</b><small id="spRec">'+toonRec(rk)+'</small></div></header><div id="spDoek"></div><div class="sp-onder"><div class="sp-ruiters"'+(k==='vlieg'?' hidden':'')+' role="group" aria-label="'+T.ruiter+'">'+l.map((x,i)=>'<button type="button" data-r="'+i+'" aria-pressed="'+(i===wie)+'" aria-label="'+esc(x.n)+'"><img src="'+kop(x)+'" alt="" width="48" height="48"></button>').join('')+'</div>'+KN('spGeluid','')+'</div><p class="sp-voet"><a href="'+(kind?D.app+'#mela':'#')+'">‹ '+T.alle+'</a></p></div>';
 const g=$('#spGeluid'),gt=()=>{g.innerHTML=(ARC.geluidAan()?'🔊':'🔇');g.setAttribute('aria-label',T.geluid);g.setAttribute('aria-pressed',String(ARC.geluidAan()))};gt();g.onclick=()=>{ARC.zetGeluid(!ARC.geluidAan());gt();$('.arc-doek')?.focus({preventScroll:true})};
 const begin=()=>{spel_?.stop();const h=$('#spDoek');h.innerHTML='';zeg_(T[k+'_d'],'');spel_=ARC[k]({houder:h,kind,mild:kind||mild,T,ruiter:kop(l[wie]),score:n=>tel(n),klaar:(n,gewonnen=false,verder=null)=>{meld(k==='invasie'?gewonnen:n>9);const af=!!verder;const oud=rec[rk]??0,nieuw=n>oud;if(nieuw){rec[rk]=n;try{localStorage.setItem(RK,JSON.stringify(rec))}catch{}}zeg_(af?T.gered:nieuw?T.nieuwrecord:n>=oud*.7&&n>4?T.win:T.verlies,nieuw||af?'blij':'sip');$('#spRec').textContent=toonRec(rk);const d=document.createElement('div');d.className='arc-eind';d.innerHTML='<p>'+(af?T.gered:nieuw?T.nieuwrecord:T.verlies)+'</p><b>'+n+'</b>'+(af?KN('spVerder',T.verder):'')+KN('spWeer',T.opnieuw,'hoofd');h.append(d);const r=ronde;setTimeout(()=>{if(r!==ronde||!d.isConnected)return;$('#spWeer').onclick=begin;if(af)$('#spVerder').onclick=()=>{d.remove();zeg_(T[k+'_d'],'');verder()};$('#spWeer').focus({preventScroll:true})},450)}});el.dataset.t='1';el.arcTest=spel_._};
 const zeg_=(t,m)=>{$('#spZeg').textContent=t;$('#spHost').src=kop(l[wie],m)};
 el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{wie=+b.dataset.r;try{localStorage.setItem('schaakspel-ruiter'+(kind?'-k':''),l[wie].i)}catch{}el.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));begin()});begin();
}
/*ARCADE*/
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

/* Schaken met een vriend. De link bevat de hele partij, dus spelen kan altijd: samen online of zet per zet via een bericht.
   Geen account, geen namen en geen chat. Op de server blijft niets staan. */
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

import {maakSleep} from './sleep.mjs';
/* In een schaakklas staat deze pagina in een kader: zonder kop, deelknoppen en lijst. */
const inKlas=self!==top&&new URLSearchParams(location.search).get('klas')==='1';if(inKlas)document.documentElement.classList.add('in-klas');let gemeld='';
const klasSter=(k,n)=>{if(inKlas&&gemeld!==k){gemeld=k;parent.postMessage({klasSter:n},location.origin)}};
const $=s=>document.querySelector(s),D=JSON.parse($('#pz-data').textContent),T=D.t,A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
/* Spelvorm staat vooraan in het kameradres van 13 tekens: p = pionnenoorlog, r = puzzelrace, c d e = samen tegen de computer. */
const soort=k=>{const b=String(k).split('!')[0];return b==='hierp'?'p':b.length===13&&/^[prcde]/.test(b)?b[0]:''},SP=D.spel,PION='4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - -',COMP={c:['vonk',0,1,.35],d:['kosma',1,4,.1],e:['zwart',8,8,0]};
const BEGIN='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',KEY='schaakvriend-v1',ik=Math.random().toString(36).slice(2,10);
let boek={};try{boek=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const bewaar=()=>{if(!P)return;boek[P.kamer]={c:P.c,z:P.z,o:P.o,v:P.v,...(P.telt?{telt:1}:{}),t:Date.now()};const oud=Object.keys(boek).sort((a,b)=>boek[b].t-boek[a].t);for(const k of oud.slice(12))delete boek[k];try{localStorage.setItem(KEY,JSON.stringify(boek))}catch{}};
/* Eén zet is twee tekens; een promotie krijgt er ~ en het stuk bij. */
const pak=m=>A64[m.f]+A64[m.t]+(m.p?'~'+m.p.toLowerCase():'');
function speelNa(z,m=P?.m||''){
 if(typeof z!=='string'||z.length>2400)return null;
 let s=parse(m==='p'?PION:BEGIN),klaar=null,half=0,laatst=[],tel=new Map([[sleutel(s),1]]),codes=[];
 for(const x of z.match(/[\w-]{2}(?:~[qrbn])?/g)||[]){
  if(klaar||einde(s,half,tel))return null;
  const q=legal(s).find(m=>pak(m)===x);if(!q)return null;
  if(m==='p'&&q.p)klaar={w:s.c,r:6};
  half=type(s.b[q.f])==='P'||s.b[q.t]||q.ep?0:half+1;codes.push(code(q));s=play(s,q);laatst=[q.f,q.t];tel.set(sleutel(s),(tel.get(sleutel(s))||0)+1);
 }
 if(codes.map(c=>A64[idx(c)]+A64[idx(c.slice(2))]+(c[4]?'~'+c[4]:'')).join('')!==z)return null;
 return {s,half,laatst,tel,codes,over:klaar||einde(s,half,tel)};
}
const duo=()=>!!COMP[P?.m],mijnPly=n=>(n>>1)%2===(P.c==='w'?0:1),aanZet=()=>P.hier||(duo()?S.s.c==='w'&&mijnPly(S.codes.length):S.s.c===P.c),reden=e=>e.r===6?SP.r6:T.reden[e.r],compNaam=()=>figuur(COMP[P.m][0])?.n||'';
const sleutel=s=>s.b.map(p=>p||'.').join('')+s.c+s.rights+(s.ep>=0&&legal(s).some(m=>m.ep)?s.ep:'');
function einde(s,half,tel){
 if(!legal(s).length)return inCheck(s)?{w:opp(s.c),r:0}:{w:null,r:1};
 if(duelDead(s))return {w:null,r:2};
 if((tel.get(sleutel(s))||0)>=3)return {w:null,r:3};
 return half>=100?{w:null,r:4}:null;
}
let P=null,S=null,kies=null,promo=null,gezien=0,ws=null,ref=0,hart=0,klok=0,vraag=false,verstuurd='',getoond='',feest='',wachtTot=1000;
/* Wie ben jij? Een figuurtje en een korte schuilnaam, alleen op dit toestel bewaard en enkel naar de andere speler gestuurd. */
const DD=D.deel,IKKEY='schaakvriend-ik',figuur=f=>D.figuren.find(x=>x.i===f);
const naam=a=>String(a??'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu,'').replace(/\d{3,}/g,'').trim().slice(0,12);
let mij={};try{mij=JSON.parse(localStorage.getItem(IKKEY))||{}}catch{}
const look=(()=>{try{return localStorage.getItem('schaak-look')}catch{}})();if(look==='hof')document.documentElement.classList.add('hof');
const eerste=!figuur(mij.f);if(eerste){const l=D.figuren.filter(x=>!x.w&&!!x.h===(look==='hof'));mij={f:l[Math.floor(Math.random()*l.length)].i,a:''}}mij.a=naam(mij.a);
const prent=(f,m='')=>{const x=figuur(f);return x.w?(w=>{const l=w.split('/')[0];return (/^(hi|ta|bn|mr|te|in)$/.test(l)?'https://chessmahal.com/':l==='assets'?'https://chesselot.com/nl/':'https://chesselot.com/')+w.replace(/^(en|in)\//,'')})(x.w)+(m?'-'+m:'')+(x.h?'.webp':'.svg'):D.app+'assets/bots/'+(x.h?'hof/':'')+f+(m?'-'+m:'')+(x.h?'.webp':'.svg')};
/* Speelsterkte: uit de app gelezen; na een partij via een link gaat de uitslag terug naar de app. */
const sterk=()=>{try{return Math.round(Number(localStorage.getItem('schaak-sterkte')))||0}catch{return 0}};
function telMee(e){
 /* Partij uit een klastoernooi? De klaspagina op hetzelfde toestel leest hier de uitslag. */
 if(P&&!P.hier&&!P.m&&e)try{localStorage.setItem('schaakvriend-klaar',JSON.stringify({k:P.kamer,u:e.w?(e.w===P.c?'w':'v'):'g',t:Date.now()}))}catch{}
 if(!P||P.hier||P.m||!e||!P.v?.r||P.telt||S.codes.length<4)return;P.telt=1;bewaar();
 try{const l=JSON.parse(localStorage.getItem('schaak-vriend-uitslag')||'[]');l.push({t:Date.now(),u:e.w?(e.w===P.c?1:0):.5,o:P.v.r});localStorage.setItem('schaak-vriend-uitslag',JSON.stringify(l.slice(-50)))}catch{}
}
const heet=v=>v?.a||figuur(v?.f)?.n||'';
function ikBewaar(){try{localStorage.setItem(IKKEY,JSON.stringify(mij))}catch{}teken();roep()}
$('#vr-figuren').innerHTML=D.figuren.filter(x=>!x.d).map(x=>'<button type="button" data-f="'+x.i+'" aria-label="'+x.n.replace(/"/g,'')+'"><img src="'+prent(x.i)+'" alt="" width="56" height="56" loading="lazy"></button>').join('');
$('#vr-figuren').onclick=e=>{const f=e.target.closest('button')?.dataset.f;if(f){mij.f=f;ikBewaar()}};
$('#vr-alias').value=mij.a;$('#vr-alias').oninput=e=>{mij.a=naam(e.target.value)};$('#vr-alias').onchange=e=>{e.target.value=mij.a=naam(e.target.value);ikBewaar()};
$('#vr-mij').onclick=()=>{$('#vr-ik').open=!$('#vr-ik').open;$('#vr-ik').scrollIntoView({block:'nearest',behavior:'smooth'})};
/* Gezichten reageren mee: winnaar blij, verliezer sip, schrikken bij schaak, nadenken bij je beurt. */
/* Geslagen stukken en punten voorsprong, net als in een gewone partij. */
const WAARDE={P:1,N:3,B:3,R:5,Q:9},BEGINTAL={P:8,N:2,B:2,R:2,Q:1};
function buit(s,c){
 const tel=(k,t)=>s.b.filter(p=>p&&color(p)===k&&type(p)===t).length,punten=k=>Object.keys(WAARDE).reduce((n,t)=>n+WAARDE[t]*tel(k,t),0),v=punten(c)-punten(opp(c)),kl=opp(c);
 return Object.keys(WAARDE).map(t=>('<svg viewBox="0 0 64 64" class="'+kl+'" aria-hidden="true"><use href="#pz-'+t+'"/></svg>').repeat(Math.max(0,(P?.m==='p'&&t!=='P'?0:BEGINTAL[t])-tel(kl,t)))).join('')+(v>0?'<b>+'+v+'</b>':'');
}
let prentjes='';
function spelers(e,schaak){
 const s=S?S.s:parse(BEGIN),m=c=>e?(e.w?(e.w===c?'blij':'sip'):''):schaak===c?'schrik':P&&s.c===c?'denk':'',ik=P&&!duo()?P.c:'w',v=duo()?{f:COMP[P.m][0]}:P?.v,samen=!!P&&!P.hier&&erbij();
 const h=JSON.stringify([mij,v,P?.v,P?.R?.p,P?.R?.q,m(ik),m(opp(ik)),samen,!!P?.hier,P?.z]);if(h===prentjes)return;prentjes=h;
 $('#vr-mijbuit').innerHTML=P?buit(s,ik):'';$('#vr-hijbuit').innerHTML=P?buit(s,opp(ik)):'';
 if(P?.m==='r'){$('#vr-mijbuit').innerHTML='<b>🐎 '+P.R.p+'</b>';$('#vr-hijbuit').innerHTML=P.v?'<b>🐎 '+P.R.q+'</b>':''}
 $('#vr-mij img').src=prent(mij.f,m(ik));$('#vr-mij strong').textContent=heet(mij)+(duo()&&P.v?' + '+heet(P.v):'')+(sterk()&&!P?.hier&&!P?.m?' · '+sterk():'');$('#vr-alias').placeholder=figuur(mij.f).n;
 $('#vr-hij').classList.toggle('aan',samen&&!duo());$('#vr-hij').classList.toggle('hier',!!P?.hier);$('#vr-hij strong').textContent=(heet(v)||'?')+(v?.r&&!P?.m?' · '+v.r:'');const i=$('#vr-hij img');if(v){i.src=prent(v.f,m(opp(ik)));i.hidden=false}else i.hidden=true;
 document.querySelectorAll('#vr-figuren button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===mij.f)));
}
const over=()=>P?.o?{w:duo()?'b':opp(P.o),r:5}:S?.over||null,erbij=()=>Date.now()-gezien<36000;
const zeg=t=>{$('#pz-zeg').textContent=t||''};
const link=()=>location.origin+location.pathname+(inKlas?'?klas=1':'')+'#'+[P.kamer,P.z,opp(P.c),P.o].filter(Boolean).join('.');
const tab=document.title;
function opent(kamer,c,z='',o='',zelf=false){
 const oud=boek[kamer];P={kamer,m:soort(kamer),c:oud?.c||c,z:'',o:'',v:oud?.v||null,telt:oud?.telt||0,R:{p:0,q:0,i:0,eind:0,fout:0}};clearInterval(raceKlok);
 if(oud)neem(oud.z,oud.o,true);neem(z,o);
 S=speelNa(P.z);gezien=0;kies=promo=null;vraag=false;verstuurd='';$('#vr-ik').open=eerste&&!oud&&!zelf;bewaar();adres();teken();verbind();if(P.m==='r')laadRace();comp();
}
const adres=()=>history.replaceState(null,'',P.hier?'#'+P.kamer:link());
/* Een nieuwere stand telt enkel als ze verdergaat op wat hier al gespeeld is. */
function neem(z,o,eigen){
 if(typeof z!=='string'||!z.startsWith(P.z)||!speelNa(z))return false;
 const op=!P.o&&o&&(o===opp(P.c)||eigen&&o===P.c),nieuw=z!==P.z||op;P.z=z;if(op)P.o=o;return nieuw;
}
function teken(){
 if(P?.m==='r')return tekenRace();$('#vr-race').hidden=true;
 const s=S?S.s:parse(BEGIN),hier=!!P?.hier,kant=hier?(draai==='bord'&&s.c==='b'?'b':'w'):P&&!duo()?P.c:'w',e=over(),beurt=P&&!e&&aanZet(),wij=c=>c===(duo()?'w':P.c),doel=kies===null?[]:legal(s).filter(m=>m.f===kies).map(m=>m.t),schaak=S&&inCheck(s)?s.b.indexOf(s.c==='w'?'K':'k'):-1;
 const bord=[...Array(64).keys()].map(k=>{const i=kant==='w'?k:63-k,c=s.b[i];return '<button type="button" data-i="'+i+'" class="'+((i%8+(i>>3))%2?'d':'l')+(kies===i?' k':'')+(S?.laatst.includes(i)?' z':'')+(i===schaak?' s':'')+(doel.includes(i)?(c?' v':' p'):'')+'" aria-label="'+sq(i)+(c?' '+D.stuk[c.toUpperCase()]:'')+'"'+(beurt?'':' tabindex="-1"')+'>'+(c?'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>':'')+'</button>'}).join('');
 /* Enkel hertekenen als er iets veranderd is, anders gaat een klik soms verloren. */
 if(bord!==getoond){getoond=bord;$('#pz-bord').innerHTML=bord}
 $('#vr-start').hidden=!!P;spelers(e,schaak>=0?s.c:'');$('#vr-spel').hidden=!P;$('#vr-promo').hidden=promo===null;
 if(!P)return;telMee(e);if(e&&S.codes.length>5)klasSter(P.kamer,duo()&&wij(e.w)?5:3);
 const samen=!hier&&erbij(),begonnen=!!P.z||samen;
 $('#pz-bord').classList.toggle('tegenover',hier&&draai==='stukken');$('#vr-draai').hidden=!hier;document.querySelectorAll('[data-draai]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.draai===draai)));
 $('#pz-opdracht').textContent=hier?(e?(e.w?(e.w==='w'?DD.ww:DD.zw):T.remise)+' '+reden(e):(schaak>=0?T.schaak+' ':'')+(s.c==='w'?D.wit:D.zwart)):e?(e.w?(duo()?(wij(e.w)?SP.swin:SP.sverlies.replace('N',compNaam())):e.w===P.c?T.win:T.verlies):T.remise)+' '+reden(e):duo()&&s.c==='b'?SP.denkt.replace('N',compNaam()):(schaak>=0&&beurt?T.schaak+' ':'')+(beurt?T.jij:T.zij);
 $('#vr-coach').dataset.m=e?(e.w&&(hier||wij(e.w))?'win':'leg'):beurt?'leg':'rust';if(e?.w&&(hier||wij(e.w))&&feest!==P.kamer+P.z){feest=P.kamer+P.z;confetti()}
 $('#vr-status').className=samen?'aan':'';$('#vr-status').textContent=e||hier?'':DRUK?DD[DRUK===1?'druk':'geenlijn']:samen?T.online:begonnen?T.weg:T.wacht;
 const moet=!e&&!samen&&(!begonnen||(!beurt&&P.z!==verstuurd));
 $('#vr-deel').hidden=!!e||samen||hier;$('#vr-deel').classList.toggle('stil',!moet);$('#vr-deelkop').textContent=P.z?DD.stuurzet:DD.stuur;if(e||samen)$('#vr-qr').hidden=true;
 $('#vr-emo').hidden=!samen;$('#vr-op').hidden=!!e||!P.z;$('#vr-na').hidden=!e;
 $('#vr-opnieuw').textContent=vraag?T.vraag:T.opnieuw;
 $('#vr-kijk').hidden=!P.z||P.m==='p';$('#vr-kijk').href=D.app+'#partij='+[duo()?'w':P.c,e?.w||'d',e?.r??0,S.codes.join('.')].join('-');
 document.title=(beurt&&document.hidden?'● ':'')+tab;
}
function zet(m){kies=promo=null;$('#vr-ik').open=false;neem(P.z+pak(m),'');S=speelNa(P.z);zeg('');bewaar();adres();teken();roep();navigator.vibrate?.(10);comp()}
$('#pz-bord').onclick=ev=>{
 const q=ev.target.closest('button');if(q&&P?.m==='r')return raceKlik(+q.dataset.i);if(!q||!P||over()||!aanZet()||promo!==null)return;const i=+q.dataset.i,m=kies===null?[]:legal(S.s).filter(m=>m.f===kies&&m.t===i);
 if(m.length>1&&P.m==='p')return zet(m.find(x=>x.p==='Q')||m[0]);if(m.length>1){promo=m;return teken()}if(m.length)return zet(m[0]);
 kies=color(S.s.b[i])===S.s.c&&kies!==i?i:null;teken();if(kies!==null)$('#pz-bord [data-i="'+i+'"]').focus({preventScroll:true});
};
$('#vr-promo').onclick=e=>{const p=e.target.closest('button')?.dataset.p,m=promo?.find(m=>m.p===p);if(m)zet(m)};
document.querySelectorAll('[data-kleur]').forEach(b=>b.onclick=()=>{
 const c=b.dataset.kleur==='?'?(Math.random()<.5?'w':'b'):b.dataset.kleur,r=crypto.getRandomValues(new Uint8Array(12));
 opent([...r].map(x=>A64[x%62]).join(''),c,'','',true);
});
/* Samen-spelletjes: zelfde link, andere spelvorm. */
document.querySelectorAll('[data-spel]').forEach(b=>b.onclick=()=>{const m=b.dataset.spel;if(m==='hierp')return samenHier(!!(boek.hierp&&(boek.hierp.o||speelNa(boek.hierp.z||'','p')?.over)),'hierp');opent(m+[...crypto.getRandomValues(new Uint8Array(12))].map(x=>A64[x%62]).join(''),'w','','',true);scrollTo(0,0)});
/* De speler die net zette, laat zijn toestel ook het antwoord van de computer berekenen: zo is er altijd maar één antwoord. */
let motor=null,denkt=false;
async function comp(){
 if(!duo()||denkt||over()||S.s.c!=='b'||!mijnPly(S.codes.length-1))return;denkt=true;const z=P.z,k=P.kamer,[,skill,depth,mis]=COMP[P.m],l=legal(S.s);let m=null;await new Promise(r=>setTimeout(r,550));
 try{if(Math.random()>=mis){motor=motor||new (await import(D.app+'stockfish-client.mjs')).StockfishClient();const u=await motor.search(fen(S.s).split(' ').slice(0,4).join(' ')+' 0 1',{skill,depth,movetime:300,recover:true});m=l.find(x=>code(x)===u.move)}}catch{}
 if(!m){const w={P:1,N:3,B:3,R:5,Q:9};m=[...l].sort((a,b)=>(w[type(S.s.b[b.t]||'x')]||0)+Math.random()-(w[type(S.s.b[a.t]||'x')]||0)-Math.random())[0]}
 denkt=false;if(!P||P.kamer!==k||P.z!==z||over())return P&&P.kamer!==k?comp():undefined;neem(P.z+pak(m),'');S=speelNa(P.z);bewaar();adres();teken();roep();
}
/* Puzzelrace: beide spelers krijgen dezelfde puzzels, geloot met het kameradres. */
let raceData=null,raceKlok=0;const DUUR=120000;
async function laadRace(){const k=P.kamer;raceData=raceData||await fetch(D.app+'klas.json').then(r=>r.json()).catch(()=>null);if(!raceData||P?.kamer!==k)return;
 let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;const lot=()=>{h=(h+0x6D2B79F5)>>>0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},pot=['vision','mate','fork'].map(t=>raceData.thema[t].l.slice(0,60)),l=[];
 for(let i=0;i<60;i++){const p=pot[i%3];l.push(p.splice(Math.floor(lot()*p.length),1)[0])}P.R.l=l;teken()}
const raceVoorbij=()=>P.R.eind&&Date.now()>=P.R.eind;
function raceStart(){const R=P.R;if(R.eind||!R.l)return;R.eind=Date.now()+DUUR;clearInterval(raceKlok);raceKlok=setInterval(()=>{if(P?.m!=='r')return clearInterval(raceKlok);if(raceVoorbij()){clearInterval(raceKlok);kies=null;roep();teken();klasSter(P.kamer,R.p>5?5:R.p>1?3:R.p);if(R.p>=R.q)confetti();return}raceTijd()},500);teken()}
const raceTijd=()=>{const s=Math.max(0,Math.ceil(((P.R.eind||Date.now()+DUUR)-Date.now())/1000));$('#vr-klok').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function raceKlik(i){const R=P.R;if(!R.eind||raceVoorbij())return;const o=R.l[R.i%R.l.length],s=parse(o.f),m=kies===null?[]:legal(s).filter(m=>m.f===kies&&m.t===i);
 if(m.length){kies=null;if(m.some(x=>o.a.includes(code(x)))){R.i++;R.p++;R.fout=0;roep();navigator.vibrate?.(10)}else{$('#pz-bord').animate?.([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:260});if(++R.fout>2){R.i++;R.fout=0}}return teken()}
 kies=s.b[i]&&color(s.b[i])===s.c&&kies!==i?i:null;teken()}
function tekenRace(){
 const R=P.R,bezig=R.eind&&!raceVoorbij(),klaar=raceVoorbij(),o=bezig?R.l[R.i%R.l.length]:null,s=parse(o?o.f:BEGIN),kant=s.c,samen=erbij(),doel=kies===null?[]:legal(s).filter(m=>m.f===kies).map(m=>m.t);
 const bord=[...Array(64).keys()].map(k=>{const i=kant==='w'?k:63-k,c=s.b[i];return '<button type="button" data-i="'+i+'" class="'+((i%8+(i>>3))%2?'d':'l')+(kies===i?' k':'')+(o&&R.fout>1&&idx(o.a[0])===i?' z':'')+(doel.includes(i)?(c?' v':' p'):'')+'" aria-label="'+sq(i)+(c?' '+D.stuk[c.toUpperCase()]:'')+'">'+(c?'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>':'')+'</button>'}).join('');if(bord!==getoond){getoond=bord;$('#pz-bord').innerHTML=bord}
 $('#vr-start').hidden=true;$('#vr-spel').hidden=false;$('#vr-promo').hidden=true;$('#vr-draai').hidden=true;$('#pz-bord').classList.remove('tegenover');spelers(null,'');
 $('#pz-opdracht').textContent=klaar?(R.p>R.q?SP.rwin:R.p<R.q?SP.rverlies:SP.gelijk)+' '+R.p+' – '+R.q:bezig?(s.c==='w'?D.wit:D.zwart)+' '+o.p:samen?SP.klaar:SP.race_d;
 $('#vr-coach').dataset.m=klaar&&R.p>=R.q?'win':bezig?'rust':'leg';$('#vr-status').textContent=bezig||klaar?'':DRUK?DD[DRUK===1?'druk':'geenlijn']:samen?T.online:T.wacht;$('#vr-status').className=samen?'aan':'';
 $('#vr-deel').hidden=samen||bezig||klaar;$('#vr-deel').classList.remove('stil');$('#vr-deelkop').textContent=DD.stuur;if(samen)$('#vr-qr').hidden=true;
 $('#vr-race').hidden=klaar;$('#vr-los').hidden=!samen||bezig;raceTijd();$('#vr-emo').hidden=!samen||bezig;$('#vr-op').hidden=true;$('#vr-na').hidden=!klaar;$('#vr-kijk').hidden=true;$('#vr-opnieuw').textContent=vraag?T.vraag:T.opnieuw;
}
$('#vr-los').onclick=()=>{raceStart();roep({go:1})};
/* Delen: elke app heeft een eigen adres; "Andere apps" opent het deelmenu van het toestel zelf. */
const gsm=matchMedia('(pointer:coarse)').matches,E=encodeURIComponent;
const APPS={whatsapp:['WhatsApp',(t,u)=>'https://wa.me/?text='+E(t+'\n'+u)],telegram:['Telegram',(t,u)=>'https://t.me/share/url?url='+E(u)+'&text='+E(t)],messenger:['Messenger',(t,u)=>'fb-messenger://share/?link='+E(u),1],sms:['SMS',(t,u)=>'sms:?&body='+E(t+'\n'+u),1],mail:['E-mail',(t,u)=>'mailto:?subject='+E(tab.split(' | ')[0])+'&body='+E(t+'\n'+u)]};
const knoppen=[...DD.lijst,...(DD.lijst.includes('mail')||gsm?[]:['mail'])].filter(k=>gsm||!APPS[k][2]).map(k=>'<button type="button" class="app '+k+'" data-app="'+k+'">'+APPS[k][0]+'</button>');
if(gsm&&navigator.share)knoppen.push('<button type="button" class="app andere" data-app="meer"><span>'+DD.meer+'<small>'+DD.apps+'</small></span></button>');
knoppen.push('<button type="button" class="app" data-app="kopie">'+DD.kopieer+'</button>','<button type="button" class="app" data-app="qr">'+DD.qr+'</button>');
$('#vr-apps').innerHTML=knoppen.join('');
$('#vr-apps').onclick=async ev=>{
 const k=ev.target.closest('button')?.dataset.app;if(!k||!P)return;const t=P.z?T.zetbericht:T.bericht,u=link();
 if(k==='qr'){const q=$('#vr-qr');if(!q.hidden){q.hidden=true;return}const {default:qr}=await import(D.app+'vendor/qrcode/qrcode.mjs'),c=qr(0,'M');c.addData(u);c.make();q.innerHTML=c.createSvgTag({cellSize:4,margin:4,scalable:true})+'<p>'+DD.qrt+'</p>';q.hidden=false;return}
 verstuurd=P.z;
 try{
  if(k==='meer')await navigator.share({text:t+'\n'+u});
  else if(k==='kopie'){await navigator.clipboard.writeText(t+'\n'+u);zeg(D.gekopieerd)}
  else{const a=document.createElement('a');a.href=APPS[k][1](t,u);if(a.protocol==='https:'){a.target='_blank';a.rel='noopener noreferrer'}a.click()}
 }catch(e){if(e?.name!=='AbortError')prompt(DD.stuur,t+'\n'+u)}teken();
};
$('#vr-op').onclick=()=>{if(P&&!over()&&confirm(T.zeker)){P.o=P.hier?S.s.c:P.c;bewaar();adres();teken();roep()}};
/* Een revanche heeft een vast volgend adres, dus beide spelers komen vanzelf in dezelfde partij uit. */
$('#vr-opnieuw').onclick=()=>{if(P.hier)return samenHier(true,P.kamer);const [k,n]=P.kamer.split('!');roep({n:1});const c=opp(P.c);setTimeout(()=>opent(k+'!'+((+n||1)+1),c),150)};
$('#vr-emo').onclick=e=>{const x=e.target.closest('button')?.textContent;if(x){roep({e:x});toon(x)}};
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const d=document.createElement('div');d.className='vr-feest';d.setAttribute('aria-hidden','true');document.body.append(d);for(let i=0;i<60;i++){const c=document.createElement('i');c.style.cssText='left:'+Math.random()*100+'%;background:'+['#f0bd5a','#ff7d8f','#7fd846','#6ff2ff','#8b6bf0'][i%5];d.append(c);c.animate([{transform:'translateY(-10vh)'},{transform:'translate('+(Math.random()*140-70)+'px,105vh) rotate('+Math.random()*800+'deg)'}],{duration:1700+Math.random()*1500,delay:Math.random()*300,fill:'both'})}setTimeout(()=>d.remove(),3800)}
const EMO=['👏','😄','😮','🤔'];
function toon(x){const b=$('#vr-toon');b.textContent=x;b.animate?.([{opacity:0,transform:'translate(-50%,-30%) scale(.4)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.25},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.7},{opacity:0,transform:'translate(-50%,-90%) scale(1)'}],{duration:1700})}
/* Doorgeefluik: berichten gaan rechtstreeks naar de andere speler en worden nergens bewaard. */
const stuur=(topic,event,payload)=>{if(ws?.readyState===1)ws.send(JSON.stringify({topic,event,payload,ref:String(++ref)}))};
const roep=(extra={})=>P&&!P.hier&&stuur('realtime:schaak-'+P.kamer,'broadcast',{type:'broadcast',event:'stand',payload:{ik,z:P.z,o:P.o,f:mij.f,a:mij.a,...(sterk()?{r:sterk()}:{}),...(P.m==='r'?{rp:P.R.p}:{}),...extra}});
let DRUK=0,mis=0;const TEVEEL=/too_many|RateLimit/i;
function verbind(){
 if(ws){ws.onclose=null;ws.close();ws=null}clearInterval(hart);clearTimeout(klok);if(!P||P.hier)return;
 let w,was=false;try{w=ws=new WebSocket(D.ws)}catch{return}
 const kanaal='realtime:schaak-'+P.kamer;
 w.onopen=()=>{was=true;mis=0;wachtTot=1000;stuur(kanaal,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}});hart=setInterval(()=>{stuur('phoenix','heartbeat',{});roep();teken()},14000)};
 w.onmessage=ev=>{let b;try{b=JSON.parse(ev.data)}catch{return}if(b.event!=='broadcast'&&b.payload?.status==='error'&&TEVEEL.test(ev.data)){DRUK=1;wachtTot=10000;teken();return w.close()}if(b.topic!==kanaal)return;
  if(b.event==='phx_reply'&&b.payload?.status==='ok'&&b.ref==='1'){if(DRUK){DRUK=0;teken()}roep({h:1});return}
  if(b.event!=='broadcast'||b.payload?.event!=='stand')return;const x=b.payload.payload;if(!x||x.ik===ik)return;
  const nieuwkomer=!erbij();gezien=Date.now();
  if(figuur(x.f)){const v={f:x.f,a:naam(x.a),r:over()?P.v?.r||0:Math.max(0,Math.min(3000,Math.round(Number(x.r))||0))};if(v.f!==P.v?.f||v.a!==P.v?.a||v.r!==(P.v?.r||0)){P.v=v;bewaar()}}
  if(x.z!==P.z||(x.o||'')!==P.o){if(neem(x.z,x.o)){S=speelNa(P.z);kies=promo=null;zeg('');bewaar();adres();navigator.vibrate?.(30)}}
  if(P.m==='r'){if(x.go)raceStart();P.R.q=Math.max(P.R.q,Math.min(99,Math.floor(Number(x.rp))||0))}
  if(x.h||nieuwkomer||(typeof x.z==='string'&&x.z.length<P.z.length))roep();
  if(x.n)vraag=true;if(EMO.includes(x.e))toon(x.e);teken()};
 w.onclose=()=>{clearInterval(hart);if(!was&&++mis>1&&!DRUK&&navigator.onLine)fetch(D.app+'klas.json',{method:'HEAD',cache:'no-store'}).then(r=>{if(r.ok&&mis>1&&!DRUK&&P&&!P.hier){DRUK=2;teken()}}).catch(()=>{});klok=setTimeout(verbind,wachtTot);wachtTot=Math.min(wachtTot*2,30000)};ref=0;
}
addEventListener('visibilitychange',()=>{if(!document.hidden&&P&&!P.hier){if(ws?.readyState>1||!ws)verbind();else roep({h:1})}if(P)teken()});
/* Samen op één toestel: bord vast, bord dat meedraait, of zwarte stukken omgekeerd voor wie tegenover elkaar zit. */
let draai='vast';try{draai=localStorage.getItem('schaakvriend-draai')||'vast'}catch{}
function samenHier(nieuw,k='hier'){
 const oud=boek[k],l=D.figuren.filter(x=>!x.d&&x.i!==mij.f&&!!x.h===!!figuur(mij.f).h);
 P={kamer:k,m:soort(k),hier:true,c:'w',z:'',o:'',v:oud?.v&&oud.v.f!==mij.f?oud.v:{f:l[Math.floor(Math.random()*l.length)].i,a:''}};
 if(!nieuw&&oud){neem(oud.z,'');if(/^[wb]$/.test(oud.o||''))P.o=oud.o}
 S=speelNa(P.z);kies=promo=null;vraag=false;$('#vr-ik').open=false;zeg('');bewaar();adres();teken();verbind();
}
$('#vr-hier').onclick=()=>samenHier(!!(boek.hier&&(boek.hier.o||speelNa(boek.hier.z||'','')?.over)));
$('#vr-draai').onclick=e=>{const d=e.target.closest('button')?.dataset.draai;if(d){draai=d;try{localStorage.setItem('schaakvriend-draai',d)}catch{}teken()}};
$('#vr-hij').onclick=()=>{if(!P?.hier)return;const l=D.figuren.filter(x=>!x.d&&x.i!==mij.f),i=l.findIndex(x=>x.i===P.v.f);P.v={f:l[(i+1)%l.length].i,a:''};bewaar();teken()};
function lees(){
 if(/^#hierp?$/.test(location.hash))return P?.hier||samenHier(false,location.hash.slice(1));
 const h=/^#([A-Za-z0-9]{8,20}(?:!\d{1,3})?)(?:\.([\w~-]{2,}))?\.([wb])(?:\.([wb]))?$/.exec(decodeURIComponent(location.hash).replace(/%7E/gi,'~'));
 if(h&&speelNa(h[2]||'',soort(h[1])))return opent(h[1],h[3],h[2],h[4]);
 P=S=null;teken();if(location.hash.length>1)zeg(T.fout);
}
maakSleep($('.vr-bord'));
addEventListener('hashchange',()=>{if(!P||location.href!==link())lees()});
lees();

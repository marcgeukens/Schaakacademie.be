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

const $=s=>document.querySelector(s),D=JSON.parse($('#pz-data').textContent),T=D.t,A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const BEGIN='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',KEY='schaakvriend-v1',ik=Math.random().toString(36).slice(2,10);
let boek={};try{boek=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const bewaar=()=>{if(!P)return;boek[P.kamer]={c:P.c,z:P.z,o:P.o,t:Date.now()};const oud=Object.keys(boek).sort((a,b)=>boek[b].t-boek[a].t);for(const k of oud.slice(12))delete boek[k];try{localStorage.setItem(KEY,JSON.stringify(boek))}catch{}};
/* Eén zet is twee tekens; een promotie krijgt er ~ en het stuk bij. */
const pak=m=>A64[m.f]+A64[m.t]+(m.p?'~'+m.p.toLowerCase():'');
function speelNa(z){
 if(typeof z!=='string'||z.length>2400)return null;
 let s=parse(BEGIN),half=0,laatst=[],tel=new Map([[sleutel(s),1]]),codes=[];
 for(const x of z.match(/[\w-]{2}(?:~[qrbn])?/g)||[]){
  if(einde(s,half,tel))return null;
  const m=legal(s).find(m=>pak(m)===x);if(!m)return null;
  half=type(s.b[m.f])==='P'||s.b[m.t]||m.ep?0:half+1;codes.push(code(m));s=play(s,m);laatst=[m.f,m.t];tel.set(sleutel(s),(tel.get(sleutel(s))||0)+1);
 }
 if(codes.map(c=>A64[idx(c)]+A64[idx(c.slice(2))]+(c[4]?'~'+c[4]:'')).join('')!==z)return null;
 return {s,half,laatst,tel,codes,over:einde(s,half,tel)};
}
const sleutel=s=>s.b.map(p=>p||'.').join('')+s.c+s.rights+(s.ep>=0&&legal(s).some(m=>m.ep)?s.ep:'');
function einde(s,half,tel){
 if(!legal(s).length)return inCheck(s)?{w:opp(s.c),r:0}:{w:null,r:1};
 if(duelDead(s))return {w:null,r:2};
 if((tel.get(sleutel(s))||0)>=3)return {w:null,r:3};
 return half>=100?{w:null,r:4}:null;
}
let P=null,S=null,kies=null,promo=null,gezien=0,ws=null,ref=0,hart=0,klok=0,vraag=false,verstuurd='',getoond='',wachtTot=1000;
const over=()=>P?.o?{w:opp(P.o),r:5}:S?.over||null,erbij=()=>Date.now()-gezien<36000;
const zeg=t=>{$('#pz-zeg').textContent=t||''};
const link=()=>location.origin+location.pathname+'#'+[P.kamer,P.z,opp(P.c),P.o].filter(Boolean).join('.');
const tab=document.title;
function opent(kamer,c,z='',o=''){
 const oud=boek[kamer];P={kamer,c:oud?.c||c,z:'',o:''};
 if(oud)neem(oud.z,oud.o,true);neem(z,o);
 S=speelNa(P.z);gezien=0;kies=promo=null;vraag=false;verstuurd='';bewaar();adres();teken();verbind();
}
const adres=()=>history.replaceState(null,'',link());
/* Een nieuwere stand telt enkel als ze verdergaat op wat hier al gespeeld is. */
function neem(z,o,eigen){
 if(typeof z!=='string'||!z.startsWith(P.z)||!speelNa(z))return false;
 const op=!P.o&&o&&(o===opp(P.c)||eigen&&o===P.c),nieuw=z!==P.z||op;P.z=z;if(op)P.o=o;return nieuw;
}
function teken(){
 const s=S?S.s:parse(BEGIN),kant=P?P.c:'w',e=over(),beurt=P&&!e&&s.c===P.c,doel=kies===null?[]:legal(s).filter(m=>m.f===kies).map(m=>m.t),schaak=S&&inCheck(s)?s.b.indexOf(s.c==='w'?'K':'k'):-1;
 const bord=[...Array(64).keys()].map(k=>{const i=kant==='w'?k:63-k,c=s.b[i];return '<button type="button" data-i="'+i+'" class="'+((i%8+(i>>3))%2?'d':'l')+(kies===i?' k':'')+(S?.laatst.includes(i)?' z':'')+(i===schaak?' s':'')+(doel.includes(i)?(c?' v':' p'):'')+'" aria-label="'+sq(i)+(c?' '+D.stuk[c.toUpperCase()]:'')+'"'+(beurt?'':' tabindex="-1"')+'>'+(c?'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>':'')+'</button>'}).join('');
 /* Enkel hertekenen als er iets veranderd is, anders gaat een klik soms verloren. */
 if(bord!==getoond){getoond=bord;$('#pz-bord').innerHTML=bord}
 $('#vr-start').hidden=!!P;$('#vr-spel').hidden=!P;$('#vr-promo').hidden=promo===null;
 if(!P)return;
 const samen=erbij(),begonnen=!!P.z||samen;
 $('#pz-opdracht').textContent=e?(e.w?(e.w===P.c?T.win:T.verlies):T.remise)+' '+T.reden[e.r]:(schaak>=0&&beurt?T.schaak+' ':'')+(beurt?T.jij:T.zij);
 $('#vr-status').className=samen?'aan':'';$('#vr-status').textContent=e?'':samen?T.online:begonnen?T.weg:T.wacht;
 const moet=!e&&!samen&&(!begonnen||(!beurt&&P.z!==verstuurd));
 $('#vr-stuur').hidden=!!e||samen;$('#vr-stuur').textContent=P.z?T.stuurzet:T.stuur;$('#vr-stuur').classList.toggle('stil',!moet);
 $('#vr-emo').hidden=!samen;$('#vr-op').hidden=!!e||!P.z;$('#vr-na').hidden=!e;
 $('#vr-opnieuw').textContent=vraag?T.vraag:T.opnieuw;
 $('#vr-kijk').hidden=!P.z;$('#vr-kijk').href=D.app+'#partij='+[P.c,e?.w||'d',e?.r??0,S.codes.join('.')].join('-');
 document.title=(beurt&&document.hidden?'● ':'')+tab;
}
function zet(m){kies=promo=null;neem(P.z+pak(m),'');S=speelNa(P.z);zeg('');bewaar();adres();teken();roep();navigator.vibrate?.(10)}
$('#pz-bord').onclick=ev=>{
 const q=ev.target.closest('button');if(!q||!P||over()||S.s.c!==P.c||promo!==null)return;const i=+q.dataset.i,m=kies===null?[]:legal(S.s).filter(m=>m.f===kies&&m.t===i);
 if(m.length>1){promo=m;return teken()}if(m.length)return zet(m[0]);
 kies=color(S.s.b[i])===P.c&&kies!==i?i:null;teken();if(kies!==null)$('#pz-bord [data-i="'+i+'"]').focus({preventScroll:true});
};
$('#vr-promo').onclick=e=>{const p=e.target.closest('button')?.dataset.p,m=promo?.find(m=>m.p===p);if(m)zet(m)};
document.querySelectorAll('[data-kleur]').forEach(b=>b.onclick=()=>{
 const c=b.dataset.kleur==='?'?(Math.random()<.5?'w':'b'):b.dataset.kleur,r=crypto.getRandomValues(new Uint8Array(12));
 opent([...r].map(x=>A64[x%62]).join(''),c);
});
$('#vr-stuur').onclick=async()=>{
 const t=(P.z?T.zetbericht:T.bericht)+'\n'+link();verstuurd=P.z;
 try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);zeg(D.gekopieerd)}}catch(e){if(e?.name!=='AbortError')prompt(T.stuur,t)}teken();
};
$('#vr-op').onclick=()=>{if(P&&!over()&&confirm(T.zeker)){P.o=P.c;bewaar();adres();teken();roep()}};
/* Een revanche heeft een vast volgend adres, dus beide spelers komen vanzelf in dezelfde partij uit. */
$('#vr-opnieuw').onclick=()=>{const [k,n]=P.kamer.split('!');roep({n:1});const c=opp(P.c);setTimeout(()=>opent(k+'!'+((+n||1)+1),c),150)};
$('#vr-emo').onclick=e=>{const x=e.target.closest('button')?.textContent;if(x){roep({e:x});toon(x)}};
const EMO=['👏','😄','😮','🤔'];
function toon(x){const b=$('#vr-toon');b.textContent=x;b.animate?.([{opacity:0,transform:'translate(-50%,-30%) scale(.4)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.25},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.7},{opacity:0,transform:'translate(-50%,-90%) scale(1)'}],{duration:1700})}
/* Doorgeefluik: berichten gaan rechtstreeks naar de andere speler en worden nergens bewaard. */
const stuur=(topic,event,payload)=>{if(ws?.readyState===1)ws.send(JSON.stringify({topic,event,payload,ref:String(++ref)}))};
const roep=(extra={})=>P&&stuur('realtime:schaak-'+P.kamer,'broadcast',{type:'broadcast',event:'stand',payload:{ik,z:P.z,o:P.o,...extra}});
function verbind(){
 if(ws){ws.onclose=null;ws.close();ws=null}clearInterval(hart);clearTimeout(klok);if(!P)return;
 let w;try{w=ws=new WebSocket(D.ws)}catch{return}
 const kanaal='realtime:schaak-'+P.kamer;
 w.onopen=()=>{wachtTot=1000;stuur(kanaal,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}});hart=setInterval(()=>{stuur('phoenix','heartbeat',{});roep();teken()},14000)};
 w.onmessage=ev=>{let b;try{b=JSON.parse(ev.data)}catch{return}if(b.topic!==kanaal)return;
  if(b.event==='phx_reply'&&b.payload?.status==='ok'&&b.ref==='1'){roep({h:1});return}
  if(b.event!=='broadcast'||b.payload?.event!=='stand')return;const x=b.payload.payload;if(!x||x.ik===ik)return;
  const nieuwkomer=!erbij();gezien=Date.now();
  if(x.z!==P.z||(x.o||'')!==P.o){if(neem(x.z,x.o)){S=speelNa(P.z);kies=promo=null;zeg('');bewaar();adres();navigator.vibrate?.(30)}}
  if(x.h||nieuwkomer||(typeof x.z==='string'&&x.z.length<P.z.length))roep();
  if(x.n)vraag=true;if(EMO.includes(x.e))toon(x.e);teken()};
 w.onclose=()=>{clearInterval(hart);klok=setTimeout(verbind,wachtTot);wachtTot=Math.min(wachtTot*2,30000)};ref=0;
}
addEventListener('visibilitychange',()=>{if(!document.hidden&&P){if(ws?.readyState>1||!ws)verbind();else roep({h:1})}if(P)teken()});
function lees(){
 const h=/^#([A-Za-z0-9]{8,20}(?:!\d{1,3})?)(?:\.([\w~-]{2,}))?\.([wb])(?:\.([wb]))?$/.exec(decodeURIComponent(location.hash).replace(/%7E/gi,'~'));
 if(h&&speelNa(h[2]||''))return opent(h[1],h[3],h[2],h[4]);
 P=S=null;teken();if(location.hash.length>1)zeg(T.fout);
}
addEventListener('hashchange',()=>{if(!P||location.href!==link())lees()});
lees();

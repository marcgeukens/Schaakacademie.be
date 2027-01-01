/* Schaakklas: de leraar opent een klas met een code, leerlingen doen mee op hun eigen toestel. Geen accounts, geen chat, niets bewaard op een server.
   Leraar → klas: ondertekende berichten op kanaal klas-CODE. Leerling → leraar: losse berichten op klas-CODE-in, die enkel de leraar ontvangt. */
import {maakSleep} from './sleep.mjs';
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

const $=s=>document.querySelector(s),D=JSON.parse($('#pz-data').textContent),T=D.t,DD=D.deel,el=$('#kl');
const BEGIN='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',LEEG='8/8/8/8/8/8/8/8 w - -';
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const slaOp=(k,v,s=sessionStorage)=>{try{v===null?s.removeItem(k):s.setItem(k,JSON.stringify(v))}catch{}},haal=(k,s=sessionStorage)=>{try{return JSON.parse(s.getItem(k)||'null')}catch{return null}};
const veilig=f=>{try{const s=parse(f);return s.b.length===64?s:parse(LEEG)}catch{return parse(LEEG)}},feest=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const d=document.createElement('div');d.className='vr-feest';document.body.append(d);for(let i=0;i<50;i++){const c=document.createElement('i');c.style.cssText='left:'+Math.random()*100+'%;background:'+['#f0bd5a','#ff7d8f','#7fd846','#6ff2ff','#8b6bf0'][i%5];d.append(c);c.animate([{transform:'translateY(-20px)'},{transform:'translateY(105vh) rotate('+(Math.random()*900-450)+'deg)'}],{duration:1700+Math.random()*1500,easing:'ease-in',fill:'forwards'})}setTimeout(()=>d.remove(),3400)};
/* ---- wie ben ik ---- */
const figuur=f=>D.figuren.find(x=>x.i===f),prent=(f,m='')=>{const x=figuur(f)||D.figuren[0];return x.w?(w=>{const l=w.split('/')[0];return (/^(hi|ta|bn|mr|te|in)$/.test(l)?'https://chessmahal.com/':l==='assets'?'https://chesselot.com/nl/':'https://chesselot.com/')+w.replace(/^(en|in)\//,'')})(x.w)+(m?'-'+m:'')+(x.h?'.webp':'.svg'):D.app+'assets/bots/'+(x.h?'hof/':'')+x.i+(m?'-'+m:'')+(x.h?'.webp':'.svg')};
const naam=a=>String(a??'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu,'').replace(/\d{3,}/g,'').trim().slice(0,12);
const IK='schaakvriend-ik';let mij=haal(IK,localStorage)||{};if(!figuur(mij.f)){const l=D.figuren.filter(x=>!x.d);mij={f:l[Math.floor(Math.random()*l.length)].i,a:''}};mij.a=naam(mij.a);
const heet=v=>v.a||figuur(v.f)?.n||'?';
/* ---- bord ---- */
const stuk=c=>'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>';
function bordHTML(s,{kant='w',kies=null,doel=[],laatst=[],kleur=[],pijl=[],goed=[]}={}){
 const p=i=>{const k=kant==='w'?i:63-i;return [k%8+.5,(k>>3)+.5]};
 return '<div class="pz-bord'+(goed.length?' antwoord':'')+'">'+[...Array(64).keys()].map(k=>{const i=kant==='w'?k:63-k,c=s.b[i];return '<button type="button" data-i="'+i+'" class="'+((i%8+(i>>3))%2?'d':'l')+(kies===i?' k':'')+(laatst.includes(i)?' z':'')+(kleur.includes(i)?' m':'')+(goed.includes(i)?' g':'')+(doel.includes(i)?(c?' v':' p'):'')+'" aria-label="'+sq(i)+(c?' '+D.stuk[c.toUpperCase()]:'')+'">'+(c?stuk(c):'')+(k%8===0?'<i class="r">'+sq(i)[1]+'</i>':'')+(k>55?'<i class="f">'+sq(i)[0]+'</i>':'')+'</button>'}).join('')
  +(pijl.length?'<svg class="kl-pijl" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="kp" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>'+pijl.map(([a,b])=>{const [x,y]=p(a),[u,v]=p(b);return '<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" marker-end="url(#kp)"/>'}).join('')+'</svg>':'')+'</div>';
}
const nr=i=>typeof i==='number'&&i>=0&&i<64;
/* ---- lessen ---- */
let BOEK=null;const data=async()=>BOEK??=await fetch(D.app+'klas.json').then(r=>r.json());
/* Vijf niveaus van twaalf lessen. Schaak en mat komen vóór de eerste hele partij; na de pion volgt al een spelletje: pionnenoorlog. les:n = beginnersles, th:thema:deel = oefenthema (deel 0 tot 3, van makkelijk naar moeilijk), op:id = opening. */
const PLAN=['les:0 les:1 les:2 les:3 les:4 les:5 les:6 les:7 les:8 les:9 les:11 les:12','les:13 th:vision:0 les:10 th:mate:0 les:14 th:defense:0 op:italian-1 th:vision:1 th:mate:1 les:15 th:endgame:0 th:defense:1','th:fork:0 th:pin:0 op:italian-2 th:mate:2 les:16 th:fork:1 op:london-1 les:17 th:pin:1 th:endgame:1 op:london-2 th:vision:2','les:18 th:mate2:0 les:19 op:sicilian-1 th:fork:2 les:20 th:mate2:1 les:21 op:caro-1 th:tactic:0 les:23 op:ruy-1','les:22 th:tactic:1 op:sicilian-2 th:mate2:2 th:pin:2 op:ruy-2 th:tactic:2 th:endgame:2 op:qg-1 th:mate2:3 th:tactic:3 op:french-1'].map(x=>x.split(' '));
/* Lessen voor gevorderden: ms:n = meesterles (vertaling/meester.json), daarna de verdieping, de moeilijkste oefeningen en de tweede en derde les van elke opening. */
const GEV=()=>[[T.niveaus[4],BOEK.ms.map((_,i)=>'ms:'+i)],[T.niveaus[3],[...[16,17,18,19,20,21,22,23].map(i=>'les:'+i),...'fork:3 pin:3 defense:3 endgame:2 endgame:3 mate2:1 mate2:2 mate2:3 tactic:0 tactic:1 tactic:2 tactic:3'.split(' ').map(x=>'th:'+x)]],[D.openingen,Object.keys(BOEK.opening).filter(k=>!/-1$/.test(k)).map(k=>'op:'+k)]];
const THEMA=['materiaal','dreiging','veilig'].reduce((o,x)=>(o[x]='vision',o),{verdedigen:'defense',mat:'mate',vork:'fork',aftrek:'fork',spies:'pin',lokken:'mate2',bewaker:'mate2',tussen:'mate2',rij:'mate2',aanval:'mate2',eind:'endgame'});
const deel=(m,n)=>{const l=BOEK.thema[m].l,g=Math.floor(l.length/4);return l.slice(n*g,n===3?l.length:(n+1)*g)};
const kiesUit=(l,n)=>{const k=[...l];for(let i=k.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[k[i],k[j]]=[k[j],k[i]]}return k.slice(0,n)};
const oefVraag=o=>({k:'vraag',fen:o.f,prompt:o.p,goed:o.a,why:o.e,reeks:{f:o.f,z:o.r||[o.a[0]],n:0}});
function lesTitel(code){const [s,a,b]=code.split(':');return s==='eigen'?eigenLes(a)?.t||'':s==='les'?BOEK.les[a].t:s==='ms'?BOEK.ms[a].t:s==='th'?BOEK.thema[a].t+' '+['I','II','III','IV'][b]:(BOEK.opening[a].g?BOEK.opening[a].g+': ':'')+BOEK.opening[a].t}
function lesStappen(code,vorige){
 const [s,a,b]=code.split(':'),st=[];if(s==='eigen')return (eigenLes(a)?.s||[]).map(eigenStap);
 if(vorige){const [vs,va,vb]=vorige.split(':');const v=vs==='les'?kiesUit(BOEK.les[va].v.filter(x=>x.a||x.c),2).map(itemVraag):vs==='th'?kiesUit(deel(va,+vb),2).map(oefVraag):kiesUit(deel('vision',1),2).map(oefVraag);st.push(...v.map(x=>({...x,op:1})))}
 if(s==='les'){const L=BOEK.les[a];st.push({k:'uitleg',titel:L.t,tekst:L.i,fen:L.v.find(x=>x.f)?.f||BEGIN});st.push(...L.v.map(itemVraag));const th=THEMA[L.id];if(th)st.push({k:'race',th,deel:0});else st.push({k:'zelf',les:a});if(L.id==='pion')st.push({k:'duo',pion:1});st.push({k:'slot',tekst:L.r,fen:L.v.find(x=>x.f)?.f||BEGIN})}
 if(s==='ms'){const M=BOEK.ms[a];st.push({k:'uitleg',titel:M.t,tekst:M.i,fen:M.v[0].f},...M.v.map(x=>({k:'vraag',fen:x.f,prompt:T.welke,goed:x.a,why:x.e,reeks:{f:x.f,z:x.r,n:0}})),{k:'duo'},{k:'slot',tekst:M.r,fen:M.v[0].f})}
 if(s==='th'){const M=BOEK.thema[a],l=deel(a,+b),v=kiesUit(l,5);st.push({k:'uitleg',titel:M.t,tekst:M.h.join(' ')||M.s,fen:v[0].f});st.push(...v.map(oefVraag),{k:'race',th:a,deel:+b},{k:'slot',tekst:M.tip,fen:v[4].f})}
 if(s==='op'){const O=BOEK.opening[a];st.push({k:'uitleg',titel:O.t,tekst:O.d+' '+O.p,fen:BEGIN});let p=parse(BEGIN);const heel=O.l.map(x=>x[0]);O.l.forEach(([z,why,ook],i)=>{const m=legal(p).find(m=>code_(m)===z),f=fen4(p),n=play(p,m);if(p.c===O.w&&i>1&&i%2===(O.w==='w'?0:1))st.push({k:'vraag',fen:f,prompt:T.welke,goed:[z,...ook||[]],why,reeks:{f:BEGIN,z:heel.slice(0,i+1),n:i}});else st.push({k:'uitleg',titel:O.t,tekst:why,fen:fen4(n),laatst:[m.f,m.t],reeks:{f:BEGIN,z:heel.slice(0,i+1),n:i+1}});p=n});st.push({k:'duo'},{k:'slot',tekst:O.p,fen:fen4(p),reeks:{f:BEGIN,z:heel,n:heel.length}})}
 return st;
}
const code_=m=>code(m),fen4=s=>fen(s).split(' ').slice(0,4).join(' ');
const itemVraag=x=>({k:'vraag',fen:x.f||BEGIN,prompt:x.p,goed:x.a||null,keuze:x.c||null,juist:x.j,why:x.w,...(x.a?.[0]?.length>2?{reeks:{f:x.f||BEGIN,z:[x.a[0]],n:0}}:{})});
/* Een reeks zetten naspelen: f = begin, z = zetten, n = hoeveel er al gespeeld zijn, b = waar de vraag begon. */
const reeksStand=r=>{let q=veilig(r.f),l=[];for(const z of (Array.isArray(r.z)?r.z:[]).slice(0,Math.max(0,r.n|0))){const m=legal(q).find(m=>code(m)===z);if(!m)break;q=play(q,m);l=[m.f,m.t]}return {q,l}};
/* Onder elk bord: wie is er aan zet? */
const beurt=q=>'<p class="kl-beurt '+q.c+'"><i aria-hidden="true"></i>'+esc(q.c==='w'?D.wit:D.zwart)+'</p>';
/* ---- eigen lessen: enkel op dit toestel, per klas, zonder account en zonder namen van leerlingen ---- */
const MK='schaakklas-mijn',mijn=()=>{const m=haal(MK,localStorage)||{};return {klassen:[],nu:'',lessen:[],log:{},...m}},mijnOp=f=>{const m=mijn();f(m);slaOp(MK,m,localStorage);return m},eigenLes=id=>mijn().lessen.find(x=>x.id===id);
const mijnLessen=()=>{const m=mijn();return m.lessen.filter(x=>!x.k||!m.nu||x.k===m.nu)};
function eigenStap(x){
 const p=veilig(x.f),zet=(x.p||[]).flatMap(([a,b])=>legal(p).filter(m=>m.f===a&&m.t===b).map(code_));
 return zet.length?{k:'vraag',fen:x.f,prompt:x.w||T.welke,goed:zet,why:''}:{k:'uitleg',fen:x.f,titel:'',tekst:x.w,pijl:x.p||[],kleur:x.m||[]};
}
const noteer=c=>mijnOp(m=>{(m.log[m.nu||'-']??={})[c]=new Date().toISOString().slice(0,10)}),gegeven=c=>{const m=mijn();return m.log[m.nu||'-']?.[c]||''},dag=d=>new Date(d).toLocaleDateString(document.documentElement.lang,{day:'numeric',month:'short'});
/* Een bestand van een ander toestel: alles nakijken voor het erin mag. */
function leesMijn(j){
 const x=JSON.parse(j),t=(v,n)=>String(v??'').slice(0,n),vak=v=>Number.isInteger(v)&&v>=0&&v<64;if(x?.soort!=='schaakklas'||!Array.isArray(x.lessen))throw 0;
 const nieuw=x.lessen.slice(0,200).map(l=>({id:/^[a-z0-9]{4,12}$/.test(l.id)?l.id:nieuwNr(),t:t(l.t,60)||'?',k:t(l.k,20),s:(Array.isArray(l.s)?l.s:[]).slice(0,60).map(s=>({f:fen4(veilig(t(s.f,90))),w:t(s.w,300),p:(Array.isArray(s.p)?s.p:[]).filter(q=>Array.isArray(q)&&vak(q[0])&&vak(q[1])).slice(0,12).map(q=>[q[0],q[1]]),m:(Array.isArray(s.m)?s.m:[]).filter(vak)}))}));
 mijnOp(m=>{m.lessen=[...m.lessen.filter(l=>!nieuw.some(n=>n.id===l.id)),...nieuw];m.klassen=[...new Set([...m.klassen,...(Array.isArray(x.klassen)?x.klassen:[]).slice(0,30).map(k=>t(k,20)),...nieuw.map(l=>l.k)])].filter(Boolean)});
}
/* ---- vensters ---- */
function venster(h,klas=''){document.querySelector('.kl-venster')?.remove();const d=document.createElement('div');d.className='kl-venster '+klas;d.innerHTML='<div class="kl-blad" role="dialog" aria-modal="true"><button type="button" class="kl-dicht" aria-label="'+T.annuleer+'">✕</button>'+h+'</div>';const weg=()=>{d.remove();document.body.classList.remove('kl-druk');removeEventListener('keydown',esc_)},esc_=e=>{if(e.key==='Escape')weg()};addEventListener('keydown',esc_);d.onclick=e=>{if(e.target===d||e.target.closest('.kl-dicht'))weg()};document.body.append(d);d.querySelector('input,textarea,select,.kl-dicht')?.focus({preventScroll:true});return {d,weg}}
/* Lesfiche: doel, duur en opbouw komen uit de les zelf. */
function fiche(c){
 const [s,a]=c.split(':'),st=lesStappen(c,''),wat={uitleg:T.uitleg,vraag:T.vraag,race:T.race,zelf:T.zelf,duo:T.duo,slot:T.slot},min=5+st.reduce((n,x)=>n+({vraag:2.5,race:4,duo:12,zelf:6,slot:3}[x.k]||1),0),rij=[];for(const x of st){const l=rij.at(-1);l&&l[0]===x.k?l[1]++:rij.push([x.k,1])}
 const doel=s==='les'?BOEK.les[a].r:s==='ms'?BOEK.ms[a].r:s==='th'?BOEK.thema[a].s:s==='op'?BOEK.opening[a].p:'',let_=s==='th'?BOEK.thema[a].tip:'';
 venster('<h2>'+esc(lesTitel(c))+'</h2><dl class="kl-fiche">'+(doel?'<dt>'+T.doel+'</dt><dd>'+esc(doel)+'</dd>':'')+'<dt>'+T.duur+'</dt><dd>± '+Math.round(min/5)*5+' '+T.minuten+'</dd><dt>'+T.opbouw+'</dt><dd><ol>'+rij.map(([k,n])=>'<li>'+wat[k]+(n>1?' × '+n:'')+'</li>').join('')+'</ol></dd>'+(let_?'<dt>'+T.letop+'</dt><dd>'+esc(let_)+'</dd>':'')+'<dt>'+T.snel+'</dt><dd>'+T.snel_d+' <a href="'+D.werk[1]+'" target="_blank" rel="noopener">'+esc(D.werk[0])+'</a></dd><dt>'+T.traag+'</dt><dd>'+T.traag_d+'</dd></dl><h2 class="kl-notakop">📝 '+N.t[0]+'</h2>'+notaLes(c)+'<p><a class="kl-knop" href="#nota.'+c.replace(/:/g,'-')+'" target="_blank" rel="noopener">↗ '+N.t[1]+'</a></p>');
}
/* ---- nota's voor de leraar (ingevoegd in klas.mjs) ----
   Op het grote scherm staat niets: de nota's staan in een eigen venster dat de les volgt (BroadcastChannel, enkel in deze browser),
   of als vast blad per les op de telefoon van de leraar (#nota.<les>). */
const N=D.nota,draad=typeof BroadcastChannel==='function'?new BroadcastChannel('schaakklas-nota'):null,NW=()=>({uitleg:T.uitleg,vraag:T.vraag,race:T.race,zelf:T.zelf,duo:T.duo,slot:T.slot}),NTIP={uitleg:12,vraag:13,race:14,zelf:15,duo:16,slot:17};
const nZet=z=>z.length<3?z:z.slice(0,2)+' → '+z.slice(2,4)+(z[4]?' = '+D.stuk[z[4].toUpperCase()]:''),nAntw=s=>s.keuze?s.keuze[s.juist]:(s.goed||[]).slice(0,4).map(nZet).join(' / ');
function notaStuur(){if(!draad||!K)return;const s=K.stappen[K.i];draad.postMessage({les:K.les,i:K.i,n:K.stappen.length,stap:s?{k:s.k,op:s.op,tekst:s.tekst,goed:s.goed,keuze:s.keuze,juist:s.juist,why:s.why}:null,volg:K.stappen[K.i+1]?.k||''})}
if(draad)draad.onmessage=e=>{if(e.data==='vraag')notaStuur()};
const nBlok=(k,t,c='')=>{const l=[].concat(t||[]).filter(Boolean);return l.length?'<section class="kl-vak '+c+'"><h2>'+N.t[k]+'</h2>'+l.map(x=>'<p>'+esc(x)+'</p>').join('')+'</section>':''};
/* Algemene uitleg bij een les: wat is het, wat vraag je, waar gaat het mis. */
function notaLes(c){const [s,a]=c.split(':'),[wat,mis,vraag]=s==='ms'?N.m[a]:s==='les'?[[BOEK.les[a].i,BOEK.les[a].r]]:s==='th'?[[BOEK.thema[a].s,...BOEK.thema[a].h],BOEK.thema[a].tip]:s==='op'?[[BOEK.opening[a].d,BOEK.opening[a].p]]:[];return nBlok(5,wat)+nBlok(8,vraag,'vraag')+nBlok(7,mis,'mis')}
function notaToon(m){
 const s=m?.stap,wat=NW();document.title=N.t[0];
 el.innerHTML='<div class="kl-nota"><h1>📝 '+(m?.les?esc(lesTitel(m.les)):N.t[0])+'</h1>'+(m?.les?(s?'<p class="kl-nstap"><b>'+(m.i+1)+' / '+m.n+'</b> '+(s.op?T.opfris:wat[s.k])+(m.volg?'<small>'+N.t[10]+': '+wat[m.volg]+'</small>':'')+'</p>'+(nAntw(s)?'<section class="kl-vak antw"><h2>'+N.t[9]+'</h2><p class="kl-groot">'+esc(nAntw(s))+'</p>'+(s.why?'<p>'+esc(s.why)+'</p>':'')+'</section>':'')+nBlok(6,[s.k==='uitleg'?s.tekst:'',N.t[NTIP[s.k]]]):'')+notaLes(m.les):'<p class="kl-groot">'+N.t[11]+'</p>')
  +(m?.vast||'<p class="kl-klein">'+N.t[3]+'</p>')+(m?.les&&!m.vast?'<details class="kl-vak" id="nTel"><summary>📱 '+N.t[2]+'</summary><p>'+N.t[4]+'</p><div id="kQr"></div></details>':'')+'</div>';
 const d=$('#nTel');if(d)d.ontoggle=()=>{if(d.open)qr(location.origin+location.pathname+'#nota.'+m.les.replace(/:/g,'-'))};
}
/* Op de telefoon: de hele les op één blad, met alle vragen en antwoorden die vastliggen. */
async function nota(){
 document.body.classList.add('nota');await data();const c=(/^#nota\.([\w-]+)$/.exec(location.hash)?.[1]||'').split('-'),les=c.length>1?(c[0]==='op'?'op:'+c.slice(1).join('-'):c.join(':')):'';
 let goed=false;try{goed=/^(les|ms|th|op):/.test(les)&&!/undefined/.test(lesTitel(les))}catch{}
 if(goed){const st=/^th/.test(les)?[]:lesStappen(les,'').filter(s=>s.k==='vraag'),w=NW();return notaToon({les,vast:'<ol class="kl-nlijst">'+st.map(s=>'<li>'+esc(s.prompt)+'<br><b>'+esc(nAntw(s))+'</b>'+(s.why?'<br><small>'+esc(s.why)+'</small>':'')+'</li>').join('')+'</ol>'+Object.entries(NTIP).map(([k,i])=>'<p><b>'+w[k]+':</b> '+N.t[i]+'</p>').join('')})}
 notaToon(null);if(draad){draad.onmessage=e=>{if(e.data?.n===undefined)return;const o=$('#nTel')?.open;notaToon(e.data);if(o)$('#nTel').open=true};draad.postMessage('vraag')}
}
const notaOpen=()=>{const w=open(location.pathname+location.search+'#nota','schaakklas-nota','popup,width=470,height=860');w?.focus();setTimeout(notaStuur,900)};

/* Klasrapport: enkel aantallen, geen namen. */
function rapport(){const l=(K?.rap||[]);venster('<h2>'+T.rapport+'</h2><p>'+T.rapport_d+'</p>'+(l.length?'<ul class="kl-rapport">'+[...l].sort((a,b)=>a.j/a.n-b.j/b.n).map(x=>{const p=Math.round(x.j/x.n*100);return '<li><span>'+esc(x.p)+'<small>'+esc(x.l)+'</small></span><b class="'+(p<50?'laag':p<80?'mid':'hoog')+'">'+p+'%<small>'+x.j+' / '+x.n+'</small></b></li>'}).join('')+'</ul>':'<p>'+T.leegrapport+'</p>'))}
/* Diploma's: één blad per naam. De namen gaan nergens naartoe. */
function diplomas(){
 const namen=K?[...K.leden.values()].map(x=>x.a).filter(Boolean):[],m=mijn(),{d}=venster('<h2>'+T.diplomas+'</h2><label>'+T.namen+'<textarea id="dNamen" rows="8" spellcheck="false">'+esc(namen.join('\n'))+'</textarea></label><div class="kl-niveaus" role="group">'+T.niveaus.map((n,i)=>'<button type="button" data-dn="'+i+'" class="'+(i===(K?.niveau||0)?'aan':'')+'">'+n+'</button>').join('')+'</div><div class="kl-rij">'+knop('dDruk',T.print,'hoofd')+'</div><div class="kl-diplomas"></div>','breed');let n=K?.niveau||0;
 const maak=()=>{d.querySelector('.kl-diplomas').innerHTML=(d.querySelector('#dNamen').value.split('\n').map(x=>x.trim().slice(0,40)).filter(Boolean).slice(0,60)).map(x=>'<section class="kl-diploma"><p class="wie">'+esc(D.site)+'</p><h3>'+T.oorkonde+'</h3><p class="naam">'+esc(x)+'</p><p>'+T.behaald+'</p><p class="niv"><i>'+'♛'.repeat(n+1)+'</i>'+T.niveaus[n]+'</p><footer><span>'+T.datum+'<b>'+new Date().toLocaleDateString(document.documentElement.lang,{day:'numeric',month:'long',year:'numeric'})+'</b></span>'+(m.nu?'<span>&nbsp;<b>'+esc(m.nu)+'</b></span>':'')+'<span>'+T.hand+'<b></b></span></footer></section>').join('')};
 d.querySelector('#dNamen').oninput=maak;d.querySelectorAll('[data-dn]').forEach(b=>b.onclick=()=>{n=+b.dataset.dn;d.querySelectorAll('[data-dn]').forEach(x=>x.classList.toggle('aan',x===b));maak()});d.querySelector('#dDruk').onclick=()=>{maak();document.body.classList.add('kl-druk');print()};maak();
}
/* Een bord bewaren in een eigen les. Pijlen zijn de juiste zetten. */
function bewaarBord(s){
 const l=mijnLessen(),{d,weg}=venster('<h2>'+T.bewaar+'</h2><label>'+T.inles+'<select id="bLes">'+l.map(x=>'<option value="'+x.id+'">'+esc(x.t)+'</option>').join('')+'<option value="">+ '+T.nieuweles+'</option></select></label><label id="bNieuw"'+(l.length?' hidden':'')+'>'+T.nieuweles+'<input id="bNaam" maxlength="60"></label><label>'+T.tekst+'<textarea id="bTekst" rows="3" maxlength="300"></textarea></label><p>'+T.pijltip+'</p><div class="kl-rij">'+knop('bOk',T.ok,'hoofd')+knop('bNee',T.annuleer)+'</div>');
 const kies=d.querySelector('#bLes');if(l.length)kies.value=l.at(-1).id;kies.onchange=()=>{d.querySelector('#bNieuw').hidden=!!kies.value};d.querySelector('#bNee').onclick=weg;
 d.querySelector('#bOk').onclick=()=>{const bord={f:s.fen,w:d.querySelector('#bTekst').value.trim(),p:s.pijl||[],m:s.kleur||[]};mijnOp(m=>{let x=m.lessen.find(y=>y.id===kies.value);if(!x){x={id:nieuwNr(),t:d.querySelector('#bNaam').value.trim()||T.nieuweles+' '+(m.lessen.length+1),k:m.nu,s:[]};m.lessen.push(x)}x.s.push(bord)});weg();leraar()};
}
/* Lijst met eigen lessen, op de startpagina en tijdens de les. */
const mijnHTML=()=>{const m=mijn(),l=mijnLessen();return '<p>'+T.mijn_d+'</p>'+(l.length?'<ol class="kl-eigen">'+l.map(x=>'<li><button type="button" data-eigen="'+x.id+'"'+(x.s.length?'':' disabled')+'>'+esc(x.t)+' <small>'+x.s.length+' ♟'+(x.k?' · '+esc(x.k):'')+'</small></button><button type="button" class="kl-wis" data-wis="'+x.id+'" aria-label="'+T.wis+': '+esc(x.t)+'">✕</button></li>').join('')+'</ol>':'')+'<div class="kl-rij">'+(m.lessen.length?knop('mUit',T.uitvoer):'')+knop('mIn',T.invoer)+'</div>'};
function bindMijn(w,start_,terug){
 w.querySelectorAll('[data-eigen]').forEach(b=>b.onclick=()=>start_('eigen:'+b.dataset.eigen));w.querySelectorAll('[data-wis]').forEach(b=>b.onclick=()=>{const x=eigenLes(b.dataset.wis);if(x&&confirm(T.wis+': '+x.t+'?')){mijnOp(m=>{m.lessen=m.lessen.filter(y=>y.id!==x.id)});terug()}});
 const u=w.querySelector('#mUit');if(u)u.onclick=()=>{const m=mijn(),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({soort:'schaakklas',v:1,klassen:m.klassen,lessen:m.lessen})],{type:'application/json'}));a.download='schaakklas.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 const i=w.querySelector('#mIn');if(i)i.onclick=()=>{const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=()=>f.files[0]?.text().then(t=>{leesMijn(t);terug()}).catch(()=>alert(T.fout_bestand));f.click()};
}
/* Klas kiezen: enkel een naam zoals 3B, om bij te houden wat je al gaf. */
const klasKeuze=()=>{const m=mijn();return '<label class="kl-mijnklas">'+T.klas+' <select id="mKlas"><option value="">–</option>'+m.klassen.map(k=>'<option'+(k===m.nu?' selected':'')+'>'+esc(k)+'</option>').join('')+'<option value="+">+ '+T.nieuweklas+'</option></select></label>'};
function bindKlas(w,terug){const s=w.querySelector('#mKlas');if(s)s.onchange=()=>{let k=s.value;if(k==='+')k=(prompt(T.nieuweklas)||'').trim().slice(0,20);mijnOp(m=>{if(k&&!m.klassen.includes(k))m.klassen.push(k);m.nu=k});terug()}}
/* ---- netwerk ---- */
const kanaal=c=>'klas-'+c,b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),ub64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),ALG={name:'ECDSA',namedCurve:'P-256'},HA={name:'ECDSA',hash:'SHA-256'};
const vinger=async pub=>b64(await crypto.subtle.digest('SHA-256',ub64(pub))).replace(/[^A-Za-z0-9]/g,'').slice(0,8);
/* Alle verbindingen van het platform bezet? Dan zeggen we dat ook zo, en proberen we het rustig opnieuw. */
/* DRUK 1 = de server zegt zelf dat het vol is. 2 = de verbinding wordt twee keer na elkaar al aan de deur geweigerd (zo gaat het meestal als alles bezet is, de browser krijgt dan geen reden te zien) terwijl internet wel werkt. */
let DRUK=0;const TEVEEL=/too_many|RateLimit/i,drukTekst=()=>DRUK===1?T.druk:T.geenlijn,druk=a=>{if(DRUK!==a){DRUK=a;K?leraar():leerling()}};
/* Eén levende verbinding die luistert op één kanaal. */
function luister(topic,krijg,klaar){
 let w=null,hart=0,klok=0,ref=0,wacht=1000,mis=0,dicht=false;const R='realtime:'+topic,stuur=(t,event,payload)=>{if(w?.readyState===1)w.send(JSON.stringify({topic:t,event,payload,ref:String(++ref)}))};
 const open=()=>{ref=0;let was=false;try{w=new WebSocket(D.ws)}catch{return}const ik=w;
  w.onopen=()=>{was=true;mis=0;wacht=1000;stuur(R,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}});hart=setInterval(()=>stuur('phoenix','heartbeat',{}),25000)};
  w.onmessage=e=>{let b;try{b=JSON.parse(e.data)}catch{return}if(b.event!=='broadcast'&&b.payload?.status==='error'&&TEVEEL.test(e.data)){druk(1);wacht=10000;return ik.close()}if(b.topic!==R)return;if(b.event==='phx_reply'&&b.ref==='1'&&b.payload?.status==='ok'){druk(0);return klaar?.()}if(b.event==='broadcast'&&b.payload?.payload)krijg(b.payload.payload)};
  w.onclose=()=>{clearInterval(hart);if(!dicht&&ik===w){if(!was&&++mis>1&&!DRUK&&navigator.onLine)fetch(D.app+'klas.json',{method:'HEAD',cache:'no-store'}).then(r=>{if(r.ok&&mis>1&&!dicht&&!DRUK)druk(2)}).catch(()=>{});klok=setTimeout(open,wacht+Math.random()*600);wacht=Math.min(wacht*2,20000)}}};open();
 return {stuur:p=>stuur(R,'broadcast',{type:'broadcast',event:'k',payload:p}),aan:()=>w?.readyState===1,sluit(){dicht=true;clearTimeout(klok);clearInterval(hart);w?.close()},wek(){if(w?.readyState>1){clearTimeout(klok);open()}}};
}
const naarLeraar=(c,p,keepalive=false)=>fetch(D.post,{method:'POST',keepalive,headers:{apikey:D.sleutel,Authorization:'Bearer '+D.sleutel,'Content-Type':'application/json'},body:JSON.stringify({messages:[{topic:kanaal(c)+'-in',event:'k',payload:p,private:false}]})}).then(r=>r.ok).catch(()=>false);
/* Een antwoord mag niet verloren gaan als het netwerk even hapert: tot drie keer opnieuw, zolang de vraag dezelfde is. */
const stuurZeker=async(x,geldig)=>{for(let i=0;i<4&&L&&geldig();i++){if(await meld(x))return true;await new Promise(r=>setTimeout(r,1200*(i+1)+Math.random()*500))}return false};
/* ================= LERAAR ================= */
let K=null;
async function opentKlas(oud,kies){
 await data();const sleutel=oud?.jwk?[await crypto.subtle.importKey('jwk',oud.jwk,ALG,true,['sign']),oud.pub]:await crypto.subtle.generateKey(ALG,true,['sign','verify']).then(async p=>[p.privateKey,b64(await crypto.subtle.exportKey('raw',p.publicKey))]);
 K={code:oud?.code||String(1e6+crypto.getRandomValues(new Uint32Array(1))[0]%9e6),priv:sleutel[0],pub:sleutel[1],leden:new Map(oud?.leden||[]),weg:new Set(oud?.weg||[]),vol:new Set(),n:oud?.n||0,les:oud?.les||null,stappen:oud?.stappen||[],i:oud?.i||0,scherm:oud?.scherm||{k:'wacht'},ant:new Map(oud?.ant||[]),niveau:oud?.niveau||0,teken:'zet',bank:null,undo:[],apart:oud?.apart||null,rap:oud?.rap||[],toer:oud?.toer||null};
 K.jwk=await crypto.subtle.exportKey('jwk',K.priv);K.vinger=await vinger(K.pub);
 K.lijn=luister(kanaal(K.code)+'-in',vanLeerling,()=>{K.uit=K.uit||luister(kanaal(K.code),()=>{},()=>zend())});
 K.puls=setInterval(()=>{zend();leraar()},20000);history.replaceState(null,'','#leraar');
 /* Les vooraf gekozen: eerst de code tonen, met Volgende begint de les. */
 if(kies){noteer(kies[0]);K.les=kies[0];K.stappen=lesStappen(kies[0],kies[1]);K.i=-1}leraar();scrollTo(0,0);if(K.scherm.k==='pauze'&&K.scherm.eind)K.pt=setTimeout(eindePauze,Math.max(500,K.scherm.eind-Date.now()));
}
const bewaarKlas=()=>K&&(notaStuur(),slaOp)('schaakklas',{code:K.code,jwk:K.jwk,pub:K.pub,leden:[...K.leden],weg:[...K.weg],n:K.n,les:K.les,stappen:K.stappen,i:K.i,scherm:K.scherm,ant:[...K.ant],niveau:K.niveau,apart:K.apart,rap:K.rap,toer:K.toer});
/* De hele toestand gaat telkens mee, zodat wie later binnenkomt meteen bij is. */
async function zend(){
 if(!K)return;if(K.scherm.k==='pauze')K.scherm.som=potTotaal();const j=JSON.stringify({n:++K.n,s:K.scherm,w:[...K.weg],...(K.vol.size?{v:[...K.vol]}:{}),l:actief().length}),h=b64(await crypto.subtle.sign(HA,K.priv,new TextEncoder().encode(K.code+j)));K.uit?.stuur({j,h,p:K.pub});bewaarKlas();
}
const actief=()=>[...K.leden.values()].filter(x=>Date.now()-x.t<110000);
function vanLeerling(m){
 if(!K||typeof m?.id!=='string'||!/^[a-z0-9]{8,20}$/.test(m.id)||K.weg.has(m.id))return;
 if(m.uit){const x=K.leden.get(m.id);if(x){x.t=Math.min(x.t,Date.now()-98000);setTimeout(leraarStraks,12500)}K.vol.delete(m.id);return}
 const oud=K.leden.get(m.id),nieuw=!oud||Date.now()-oud.t>110000;
 /* Vol: enkel wie er nu echt is, telt mee. Wie wacht, probeert vanzelf opnieuw. */
 if(nieuw&&actief().length>=MAX){if(!K.vol.has(m.id)&&K.vol.size<100)K.vol.add(m.id);if(m.h)zendStraks();return}K.vol.delete(m.id);
 if(K.leden.size>150)for(const [id,y] of K.leden)if(Date.now()-y.t>110000&&id!==m.id)K.leden.delete(id);
 const x={st:oud?.st||0,sx:oud?.sx||'',sp:oud?.sp||'',id:m.id,f:figuur(m.f)?m.f:'blub',a:naam(m.a),t:Date.now(),p:oud?.p||0};K.leden.set(m.id,x);
 if(m.r&&K.scherm.k==='race'&&m.r.x===K.scherm.x){x.p=Math.max(0,Math.min(99,Math.floor(Number(m.r.p))||0));x.px=m.r.x}
 if(m.z&&K.scherm.k==='vraag'&&m.z.x===K.scherm.x&&!K.scherm.toon&&/^([a-h][1-8]([a-h][1-8][qrbn]?)?|\d)$/.test(m.z.a))K.ant.set(m.id,m.z.a);
 if(m.u)toerUitslag(m.id,m.u.x,m.u.u);
 if(m.pz&&K.scherm.k==='pauze'&&m.pz.x===K.scherm.x)pauzeBericht(m.id,x,m.pz);
 if(nieuw||m.h)zendStraks();leraarStraks();
}
const MAX=35;let zt=0,lt=0;const zendStraks=()=>{if(!zt)zt=setTimeout(()=>{zt=0;zend()},400)},leraarStraks=()=>{if(!lt)lt=setTimeout(()=>{lt=0;leraar()},180)};
const nieuwNr=()=>Math.random().toString(36).slice(2,8);
function toonStap(i){
 K.apart=null;K.i=i;const s=K.stappen[i];K.ant.clear();K.undo=[];K.teken='zet';kiesT=null;
 K.scherm=!s?{k:'wacht'}:s.k==='uitleg'?{k:'bord',fen:s.fen,laatst:s.laatst||[],titel:s.titel,tekst:s.tekst,pijl:s.pijl||[],kleur:s.kleur||[],...(s.reeks?{reeks:s.reeks}:{})}:s.k==='vraag'?{k:'vraag',x:nieuwNr(),fen:s.fen,prompt:s.prompt,keuze:s.keuze,tik:!!s.goed&&s.goed[0].length===2,op:s.op}
  :s.k==='race'?{k:'klaar',th:s.th,deel:s.deel}:s.k==='zelf'?{k:'zelf',les:s.les}:s.k==='duo'?{k:'duoklaar',...(s.pion?{pion:1}:{})}:{k:'bord',fen:s.fen,titel:T.slot,tekst:s.tekst+' '+T.buur,slot:1,...(s.reeks?{reeks:s.reeks}:{})};
 zend();leraar();
}
/* Zijbord: midden in een les iets tonen op dit bord of op een leeg bord. De stap en de antwoorden blijven bewaard. */
function zijbord(f,opzet){K.apart=K.apart||{scherm:K.scherm,undo:K.undo};K.undo=[];kiesT=null;K.teken=opzet?'zetop':'zet';if(opzet)K.bank=K.bank||'P';K.scherm={k:'bord',fen:f,vrij:1};zend();leraar()}
function naarLes(){const a=K.apart;if(!a)return;K.apart=null;K.scherm=a.scherm;K.undo=a.undo;K.teken='zet';kiesT=null;zend();leraar()}
function vrij(f=BEGIN,meer={}){if(K.les&&!meer.k)return zijbord(f);K.les=null;K.stappen=[];K.i=0;K.ant.clear();K.undo=[];kiesT=null;K.scherm={k:'bord',fen:f,vrij:1,...meer};zend();leraar()}
function startRace(th,d,min){const l=kiesUit(deel(th,d).map(o=>BOEK.thema[th].l.indexOf(o)),40);for(const x of K.leden.values())x.p=0;K.race={th,deel:d};K.scherm={k:'race',x:nieuwNr(),th,l,eind:Date.now()+min*60000,duur:min*60000};zend();leraar();clearTimeout(K.rt);K.rt=setTimeout(stopRace,min*60000+1200)}
function stopRace(){if(K?.scherm.k!=='race')return;clearTimeout(K.rt);const l=actief().filter(x=>x.px===K.scherm.x).sort((a,b)=>b.p-a.p);K.scherm={k:'podium',l:l.slice(0,3).map(x=>({f:x.f,a:heet(x),p:x.p})),som:l.reduce((n,x)=>n+x.p,0),alle:Object.fromEntries(l.map(x=>[x.id,x.p]))};zend();leraar();feest()}
const kamer=v=>(v===1?'p':v||'')+[...crypto.getRandomValues(new Uint8Array(12))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'[x%56]).join('');
/* ---- Klastoernooi (Zwitsers): wie evenveel punten heeft, speelt tegen elkaar, en liefst nooit twee keer. ---- */
const half=n=>(n>=1||!n?String(Math.floor(n)):'')+(n%1?'½':'');
function stand(){
 const Z=K.toer,x={};for(const [id,l] of Object.entries(Z.leden))x[id]={id,...l,p:0,tegen:[],w:0,b:0,vrij:0,gelijkw:0};
 for(const r of Z.rondes){if(r.vrij&&x[r.vrij]){x[r.vrij].p++;x[r.vrij].vrij=1}for(const g of r.paren){const a=x[g.w],b=x[g.b];if(!a||!b)continue;a.tegen.push(g.b);b.tegen.push(g.w);a.w++;b.b++;if(g.u!=null){a.p+=g.u;b.p+=1-g.u}}}
 for(const y of Object.values(x))y.gelijkw=y.tegen.reduce((n,t)=>n+x[t].p,0);
 return Object.values(x).sort((a,b)=>b.p-a.p||b.gelijkw-a.gelijkw||a.a.localeCompare(b.a));
}
function paar(l,klaar){let n=0;const zoek=r=>{if(!r.length)return [];const [a,...o]=r;for(let i=0;i<o.length;i++){if(a.tegen.includes(o[i].id)||++n>4000)continue;const v=zoek(o.filter((_,j)=>j!==i));if(v)return [[a,o[i]],...v]}return null};const v=zoek(l);if(v)return v;const u=[];for(let i=0;i+1<l.length;i+=2)u.push([l[i],l[i+1]]);return u}
function toerRonde(){
 K.toer??={leden:{},rondes:[]};const Z=K.toer,nu=new Set(actief().map(x=>x.id));for(const x of actief())Z.leden[x.id]={a:heet(x),f:x.f};
 const l=kiesUit(stand().filter(x=>nu.has(x.id)),99).sort((a,b)=>b.p-a.p);if(l.length<2)return;let vrij='';if(l.length%2){const i=l.findLastIndex(x=>!x.vrij),v=l.splice(i<0?l.length-1:i,1)[0];vrij=v.id}
 const p={},paren=paar(l).map(([a,b])=>{const wit=a.w-a.b<b.w-b.b||a.w-a.b===b.w-b.b&&Math.random()<.5,[w,z]=wit?[a,b]:[b,a],r=kamer();p[w.id]=[r,'w',z.a];p[z.id]=[r,'b',w.a];return {w:w.id,b:z.id,u:null}});
 Z.rondes.push({x:nieuwNr(),paren,vrij});K.les=null;K.stappen=[];K.apart=null;K.scherm={k:'duo',t:Z.rondes.length,x:Z.rondes.at(-1).x,p,rest:vrij};zend();leraar();scrollTo(0,0);
}
function toerUitslag(id,x,u){const r=K.toer?.rondes.at(-1);if(!r||r.x!==x||!['w','g','v'].includes(u))return;const g=r.paren.find(g=>g.w===id||g.b===id);if(!g||g.vast)return;const wit=g.w===id,s=u==='g'?.5:(u==='w')===wit?1:0;g[wit?'mw':'mb']=s;g.ruzie=g.mw!==undefined&&g.mb!==undefined&&g.mw!==g.mb;g.u=g.ruzie?null:s}
function toerEinde(){const l=stand();K.scherm={k:'podium',toer:1,l:l.slice(0,3).map(x=>({f:x.f,a:x.a,p:half(x.p)})),som:0,alle:Object.fromEntries(l.map(x=>[x.id,half(x.p)]))};zend();leraar();feest()}
function toerBord(){const Z=K.toer,r=Z.rondes.at(-1);return '<div class="kl-vak kl-toer"><h2>'+T.ronde.replace('N',Z.rondes.length)+'</h2><ul>'+r.paren.map((g,i)=>'<li class="'+(g.u!=null?'klaar':g.ruzie?'ruzie':'')+'"><span>♔ '+esc(Z.leden[g.w].a)+'</span><div role="group">'+[[1,'1–0'],[.5,'½'],[0,'0–1']].map(([u,t])=>'<button type="button" data-pt="'+i+'" data-u="'+u+'" aria-pressed="'+(g.u===u)+'">'+t+'</button>').join('')+'</div><span>♚ '+esc(Z.leden[g.b].a)+'</span></li>').join('')+(r.vrij?'<li class="klaar"><span>'+esc(Z.leden[r.vrij].a)+'</span><div>+1</div><span></span></li>':'')+'</ul></div>'}
const toerStand=()=>'<h3>'+T.stand+'</h3><ol class="kl-stand">'+stand().map(x=>'<li><img src="'+prent(x.f)+'" alt=""><span>'+esc(x.a)+'</span><b>'+half(x.p)+'</b></li>').join('')+'</ol>';
function maakDuos(pion){const l=kiesUit(actief(),99),p={};for(let i=0;i+1<l.length;i+=2){const r=kamer(pion);p[l[i].id]=[r,'w',heet(l[i+1])];p[l[i+1].id]=[r,'b',heet(l[i])]}K.scherm={k:'duo',...(pion?{pion:1}:{}),p,rest:l.length%2?l.at(-1).id:''};zend();leraar()}
const duoKnoppen=()=>[['r','🐎',D.spel.race],['c','🤝',D.spel.coop]].map(([m,e,n])=>'<button type="button" class="kl-knop" data-duo="'+m+'">'+e+' '+n+'</button>').join('');
/* Pauze: leerlingen kiezen zelf; wie met een klasgenoot wil spelen, wordt hier aan iemand gekoppeld. */
const potTotaal=()=>[...K.leden.values()].reduce((n,x)=>n+(x.sx===K.scherm.x?x.st||0:0),0);
function startPauze(min){K.ant.clear();K.wil=new Map();K.scherm={k:'pauze',x:nieuwNr(),p:{},som:0,niv:K.niveau,eind:min?Date.now()+min*60000:0,duur:min*60000};zend();leraar();clearTimeout(K.pt);if(min)K.pt=setTimeout(eindePauze,min*60000)}
function eindePauze(){if(K?.scherm.k!=='pauze')return;clearTimeout(K.pt);K.scherm={k:'pauzeklaar',som:potTotaal()};zend();leraar();if(K.scherm.som)feest()}
function naPauze(){if(K.les&&K.stappen[K.i])return toonStap(K.i);K.scherm={k:'wacht'};zend();leraar()}
function pauzeBericht(id,x,z){
 x.sx=K.scherm.x;x.st=Math.max(0,Math.min(999,Math.floor(Number(z.n))||0));x.sp=/^(memory|weeg|doena|pad|vreemd|puzzels|[srcp])$/.test(z.s)?z.s:'';K.wil=K.wil||new Map();const p=K.scherm.p,w=/^[srcp]$/.test(z.w)?z.w:'';
 if(!w){K.wil.delete(id);if(p[id]){delete p[id];zendStraks()}return}if(p[id])return;
 const maat=[...K.wil].find(([i,m])=>i!==id&&m===w&&actief().some(q=>q.id===i))?.[0];if(!maat){K.wil.set(id,w);return}
 K.wil.delete(maat);K.wil.delete(id);const r=kamer(w==='s'?'':w);p[maat]=[r,'w',heet(x)];p[id]=[r,'b',heet(K.leden.get(maat))];zend();
}
const SPELICOON={memory:'🃏',weeg:'⚖️',doena:'🎵',pad:'⭐',vreemd:'🔍',puzzels:'🧩',s:'♞',r:'🐎',c:'🤝',p:'♟'};
let kiesT=null;
const knop=(id,t,c='')=>'<button type="button" id="'+id+'" class="kl-knop '+c+'">'+t+'</button>';
const bezig=a=>{document.body.classList.toggle('bezig',a);if(a)document.body.classList.remove('scan')};
function leraar(){
 if(!K)return;bezig(true);const s=K.scherm,st=K.stappen[K.i];let pos=veilig(s.fen||BEGIN),l=actief(),link=location.origin+location.pathname+'#k'+K.code+'.'+K.vinger,open=el.querySelector('details[open]')?.id,antw=[...K.ant].filter(([id])=>K.leden.has(id));
 let bord='',paneel='';
 if(['bord','vraag'].includes(s.k)){
  const legaal=s.k==='bord'&&K.teken==='zet'&&kiesT!==null?legal(pos).filter(m=>m.f===kiesT).map(m=>m.t):[],goed=s.toon?(s.goed||[]).flatMap(g=>[idx(g),...(g.length>2?[idx(g.slice(2))]:[])]):[];
  const na_=s.k==='vraag'&&s.toon&&s.reeks?reeksStand(s.reeks):null,ver=na_&&s.reeks.n!==s.reeks.b;if(na_)pos=na_.q;
  bord=bordHTML(pos,{kies:kiesT,doel:legaal,laatst:ver?na_.l:s.laatst||[],kleur:s.kleur||[],pijl:[...(s.pijl||[]),...(!ver&&s.toon&&s.goed?.[0]?.length>2?[[idx(s.goed[0]),idx(s.goed[0].slice(2))]]:[])],goed:ver?[]:goed,kant:s.k==='vraag'&&veilig(s.fen).c==='b'&&!s.tik&&!s.keuze?'b':'w'});
  bord+='<div class="kl-onder">'+(s.tik?'':beurt(pos))+(s.reeks&&(s.toon||s.k==='bord')?'<div class="kl-reeks" role="group">'+[['0','⏮',T.begin],['-','◀',T.vorige],['+','▶',T.volgende],['9','⏭',T.klaar]].map(([d,i,t])=>'<button type="button" data-reeks="'+d+'" aria-label="'+esc(t)+'"'+((/[0-]/.test(d)?s.reeks.n<1:s.reeks.n>=s.reeks.z.length)?' disabled':'')+'>'+i+'</button>').join('')+'<span>'+s.reeks.n+' / '+s.reeks.z.length+'</span></div>':'')+'</div>';
  if(s.k==='bord')bord+='<div class="kl-werk">'+knop('kZet','♞ '+T.zet,K.teken==='zet'?'aan':'')+knop('kPijl','➜ '+T.pijl,K.teken==='pijl'?'aan':'')+knop('kZetop','♙ '+T.stelop,K.teken==='zetop'?'aan':'')+knop('kTerug','↶ '+T.terug)+knop('kBegin',T.begin)+knop('kLeeg',T.leeg)+'</div>'
   +(K.teken==='zetop'?'<div class="kl-bank">'+['K','Q','R','B','N','P','k','q','r','b','n','p'].map(c=>'<button type="button" data-bank="'+c+'" class="'+(K.bank===c?'aan':'')+'">'+stuk(c)+'</button>').join('')+'<button type="button" data-bank="x" class="'+(K.bank==='x'?'aan':'')+'">✕</button><button type="button" id="kBeurt">'+(pos.c==='w'?D.wit:D.zwart)+'</button></div>':'');
 }else if(s.k==='race'){
  const m=Math.max(10,...l.map(x=>x.px===s.x?x.p:0));bord='<div class="kl-race"><p class="kl-klok" data-eind="'+s.eind+'"></p>'+[...l].sort((a,b)=>(b.px===s.x?b.p:0)-(a.px===s.x?a.p:0)).map(x=>{const p=x.px===s.x?x.p:0;return '<div class="kl-baan"><span>'+esc(heet(x))+'</span><div><img src="'+prent(x.f)+'" alt="" style="inset-inline-start:calc('+Math.min(100,p/m*100)+'% - '+(p/m*44).toFixed(0)+'px)"></div><b>'+p+'</b></div>'}).join('')+'</div>';
 }else if(s.k==='podium')bord=podium(s);
 else if(s.k==='pauze')bord='<div class="kl-pot"><h2>☕ '+T.pauze+'</h2>'+(s.eind?'<p class="kl-klok" data-eind="'+s.eind+'"></p>':'')+'<p class="kl-reuze">⭐ '+potTotaal()+'</p><div class="kl-meter"><i style="width:'+(potTotaal()%25*4)+'%"></i><span>'+(Math.floor(potTotaal()/25)+1)*25+' ⭐</span></div><div class="kl-bezig">'+l.map(x=>'<span><img src="'+prent(x.f)+'" alt="">'+esc(heet(x))+' <b>'+(x.sx===s.x&&SPELICOON[x.sp]||'')+'</b></span>').join('')+'</div></div>';
 else if(s.k==='pauzeklaar')bord=potKlaar(s);
 else if(s.k==='duo'&&s.t&&K.toer)bord=toerBord();
 else if(s.k==='duo')bord='<div class="kl-vak"><h2>'+(s.pion?'♟ '+esc(D.pion.t):T.duo)+'</h2>'+(s.pion?'<p>'+esc(D.pion.d)+'</p>':'')+'<ul class="kl-duos">'+Object.entries(s.p).filter(([,v])=>v[1]==='w').map(([id,v])=>'<li>♔ '+esc(heet(K.leden.get(id)||{}))+' <b>–</b> ♚ '+esc(v[2])+'</li>').join('')+'</ul></div>';
 else bord=wachtHTML(link);
 const qrKlein=['wacht','klaar','duoklaar','zelf'].includes(s.k)?'':'<button type="button" id="kToon" class="kl-code"><small>'+T.code+'</small><strong>'+toonCode(K.code)+'</strong></button>';
 if(s.k==='vraag'){
  const telt=new Map();for(const [,a] of antw)telt.set(a,(telt.get(a)||0)+1);const juist=a=>s.keuze?+a===s.juist:(s.goed||[]).includes(a);
  paneel='<h2>'+(s.op?T.opfris:T.vraag)+'</h2><p class="kl-groot">'+esc(s.prompt)+'</p>'+(s.keuze?'<ol class="kl-keuze">'+s.keuze.map((c,i)=>'<li class="'+(s.toon&&i===s.juist?'goed':'')+'">'+esc(c)+(s.toon?'<b>'+(telt.get(String(i))||0)+'</b>':'')+'</li>').join('')+'</ol>':'')
   +'<div class="kl-meter"><i style="width:'+(l.length?antw.length/l.length*100:0)+'%"></i><span>'+antw.length+' / '+l.length+' '+T.antwoorden+'</span></div>'
   +(s.toon?(s.keuze?'':'<ul class="kl-uitslag">'+[...telt].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([a,n])=>'<li class="'+(juist(a)?'goed':'')+'"><span>'+(a.length>2?a.slice(0,2)+' → '+a.slice(2,4):a)+(juist(a)?' ✓':'')+'</span><b>'+n+'</b></li>').join('')+'</ul>')+(s.why?'<p>'+esc(s.why)+'</p>':''):knop('kAntw',T.toon,'hoofd'));
 }else if(s.k==='bord')paneel=(s.titel?'<h2>'+esc(s.titel)+'</h2>':'')+(s.tekst?'<p class="kl-groot">'+esc(s.tekst)+'</p>':'')+'<div class="kl-rij">'+(s.vrij?knop('kVraag',T.vraagdit,'hoofd'):'')+knop('kBewaar','★ '+T.bewaar)+'</div>';
 else if(s.k==='klaar')paneel='<h2>🐎 '+T.race+'</h2><p>'+T.race2+'</p><div class="kl-rij">'+[2,3,5].map(m=>'<button type="button" class="kl-knop hoofd" data-race="'+m+'">'+m+' '+T.minuten+'</button>').join('')+'</div>';
 else if(s.k==='race')paneel='<h2>🐎 '+T.race+'</h2>'+knop('kStop',T.stoprace);
 else if(s.k==='duo'&&s.t&&K.toer){const r=K.toer.rondes.at(-1),ok=r.paren.every(g=>g.u!=null);paneel='<h2>♛ '+T.toernooi+'</h2><p>'+T.toernooi_d+'</p><div class="kl-rij">'+knop('kRonde',T.volgronde,ok?'hoofd':'')+knop('kWin',T.einde)+'</div>'+toerStand()}
 else if(s.k==='podium')paneel=s.toer?toerStand()+'<div class="kl-rij">'+knop('kDip2',T.diplomas,'hoofd')+'</div>':(K.race?knop('kNog',T.nog,'hoofd'):'');
 else if(s.k==='duoklaar')paneel='<h2>'+(s.pion?'♟ '+esc(D.pion.t):T.duo)+'</h2><p>'+(s.pion?esc(D.pion.d):T.duo2)+'</p>'+knop('kDuo',T.duo,'hoofd');
 else if(s.k==='pauze'||s.k==='pauzeklaar')paneel=knop('kNaPauze',T.terugles,'hoofd');
 else if(s.k==='zelf')paneel='<h2>'+T.zelf+'</h2><p>'+T.zelf2+'</p>';
 const les=K.les?'<nav class="kl-stappen"><strong>'+esc(lesTitel(K.les))+'</strong><div>'+K.stappen.map((x,i)=>'<button type="button" data-stap="'+i+'" class="'+(i===K.i?'aan':i<K.i?'af':'')+'" title="'+esc(x.op?T.opfris:{uitleg:T.uitleg,vraag:T.vraag,race:T.race,zelf:T.zelf,duo:T.duo,slot:T.slot}[x.k])+'">'+(x.op?'↺':{uitleg:'i',vraag:'?',race:'🐎',zelf:'✎',duo:'⚔',slot:'★'}[x.k])+'</button>').join('')+'</div><div class="kl-rij">'+knop('kVorige','‹ '+T.vorige)+(K.i<K.stappen.length-1?knop('kVolgende',T.volgende+' ›',K.apart||s.k==='vraag'&&!s.toon?'':'hoofd'):knop('kKlaar',T.klaar,'hoofd'))+'</div>'+'<button type="button" id="kNota" class="kl-notaknop"><i aria-hidden="true">📝</i><span><b>'+N.t[0]+'</b><small>'+N.t[1]+'</small></span><i aria-hidden="true">↗</i></button>'+(K.apart?'<div class="kl-rij">'+knop('kNaarLes','↩ '+T.naarles,'hoofd')+'</div>':s.k==='bord'?'':'<div class="kl-rij kl-zij">'+(s.k==='vraag'?knop('kDit','✋ '+T.dit):'')+knop('kZijLeeg','▦ '+T.leeg)+'</div>')+'</nav>':'';
 el.innerHTML='<div class="kl-leraar'+(K.teken==='zetop'&&s.k==='bord'?' opzet':'')+'"><div class="kl-links">'+bord+'</div><div class="kl-rechts">'+(DRUK?'<p class="kl-vak kl-staat fout">'+drukTekst()+'</p>':'')+qrKlein+les+(paneel?'<section class="kl-vak">'+paneel+'</section>':'')
  +'<details id="kdLes" class="kl-vak"'+(open==='kdLes'||!K.les&&!s.vrij&&!open&&s.k==='wacht'?' open':'')+'><summary>'+T.kies+'</summary><div class="kl-niveaus">'+T.niveaus.map((n,i)=>'<button type="button" data-niv="'+i+'" class="'+(i===K.niveau?'aan':'')+'" title="'+n+'" aria-label="'+(i+1)+'. '+n+'">'+(i+1)+'</button>').join('')+'</div><p class="kl-niv">'+(K.niveau+1)+' · '+T.niveaus[K.niveau]+'</p><ol class="kl-lessen">'+PLAN[K.niveau].map((c,i)=>'<li><button type="button" data-les="'+c+'" data-vorige="'+(PLAN[K.niveau][i-1]||(K.niveau?PLAN[K.niveau-1].at(-1):''))+'" class="'+(K.les===c?'aan':'')+'">'+esc(lesTitel(c))+'</button></li>').join('')+'</ol></details>'
  +'<details id="kdGev" class="kl-vak"'+(open==='kdGev'?' open':'')+'><summary>♛ '+esc(BOEK.gev)+'</summary>'+GEV().map(([t,l])=>'<p class="kl-opening">'+esc(t)+'</p><ol class="kl-lessen">'+l.map(c=>'<li><button type="button" data-les="'+c+'" data-vorige="" class="'+(K.les===c?'aan':'')+'">'+esc(lesTitel(c))+'</button></li>').join('')+'</ol>').join('')+'</details>'
  +(D.openingen?'<details id="kdOp" class="kl-vak"'+(open==='kdOp'?' open':'')+'><summary>'+D.openingen+'</summary>'+[...new Set(Object.keys(BOEK.opening).map(k=>k.split('-')[0]))].map(f=>{const l=Object.keys(BOEK.opening).filter(k=>k.split('-')[0]===f);return '<p class="kl-opening">'+(BOEK.opening[l[0]].w==='w'?'♙':'♟')+' '+esc(BOEK.opening[l[0]].g||'')+'</p><ol class="kl-lessen">'+l.map(k=>'<li><button type="button" data-les="op:'+k+'" data-vorige="" class="'+(K.les==='op:'+k?'aan':'')+'">'+esc(BOEK.opening[k].t)+'</button></li>').join('')+'</ol>'}).join('')+'</details>':'')
  +'<details id="kdMijn" class="kl-vak"'+(open==='kdMijn'?' open':'')+'><summary>★ '+T.mijn+'</summary>'+klasKeuze()+mijnHTML()+'</details>'
  +(s.k==='pauze'?'':'<details id="kdPauze" class="kl-vak"'+(open==='kdPauze'?' open':'')+'><summary>☕ '+T.pauze+'</summary><p>'+T.pauze2+'</p><div class="kl-rij">'+[5,10,15].map(m=>'<button type="button" class="kl-knop" data-pauze="'+m+'">'+m+' '+T.minuten+'</button>').join('')+'<button type="button" class="kl-knop" data-pauze="0">'+T.geentijd+'</button></div></details>')
  +'<details id="kdMeer" class="kl-vak"'+(open==='kdMeer'?' open':'')+'><summary>'+T.samen+'</summary><div class="kl-rij">'+knop('kVrij','♟ '+T.vrij)+knop('kToer','♛ '+T.toernooi)+knop('kDuo2','⚔ '+T.duo)+knop('kPion','♟ '+esc(D.pion.t))+duoKnoppen()+'</div><p>🐎 '+T.race+'</p><div class="kl-rij">'+Object.keys(BOEK.thema).map(k=>'<button type="button" class="kl-knop" data-racethema="'+k+'">'+esc(BOEK.thema[k].t)+'</button>').join('')+'</div></details>'
  +'<details id="kdLeden" class="kl-vak"'+(open==='kdLeden'||s.k==='wacht'&&!open&&l.length?' open':'')+'><summary>'+T.leerlingen+' · '+l.length+'</summary>'+(l.length?'<div class="kl-leden">'+l.map(x=>'<button type="button" data-lid="'+x.id+'" class="'+(K.ant.has(x.id)&&s.k==='vraag'?'klaar':'')+'"><img src="'+prent(x.f)+'" alt="">'+esc(heet(x))+'</button>').join('')+'</div>':'<p>'+T.niemand+'</p>')+'</details>'
  +'<div class="kl-rij">'+knop('kRapport','▤ '+T.rapport)+knop('kDip','♕ '+T.diplomas)+knop('kSluit',T.sluit,'stil')+'</div></div></div>';
 bindLeraar(pos);klokje();qr(link);
}
const toonCode=c=>c.slice(0,3)+' '+c.slice(3);
const wachtHTML=link=>'<div class="kl-wacht"><p>'+T.scan+'</p><p class="kl-adres">'+esc((location.host+location.pathname).replace(/\.html$/,'.html'))+'</p><p class="kl-reuzecode">'+toonCode(K.code)+'</p><div id="kQr"></div></div>';
let qrLink='',qrSvg='';async function qr(link){const q=$('#kQr');if(!q)return;if(qrLink!==link){const {default:m}=await import(D.app+'vendor/qrcode/qrcode.mjs'),c=m(0,'M');c.addData(link);c.make();qrLink=link;qrSvg=c.createSvgTag({cellSize:4,margin:3,scalable:true})}const nu=$('#kQr');if(nu)nu.innerHTML=qrSvg}
const podium=s=>'<div class="kl-podium"><h2>'+T.podium+'</h2><div>'+[1,0,2].filter(i=>s.l[i]).map(i=>'<figure class="p'+(i+1)+'"><img src="'+prent(s.l[i].f,'blij')+'" alt=""><figcaption>'+esc(s.l[i].a)+'<b>'+s.l[i].p+'</b></figcaption><span>'+(i+1)+'</span></figure>').join('')+'</div>'+(s.toer?'':'<p>'+T.samengoed.replace('N',s.som)+'</p>')+'</div>';
const potKlaar=s=>'<div class="kl-pot"><h2>☕ '+T.pauze+'</h2><p class="kl-reuze">⭐ '+s.som+'</p><p class="kl-groot">'+T.sterren.replace('N',s.som)+'</p></div>';
let kt=0;function klokje(){clearInterval(kt);const f=()=>{const k=el.querySelector('.kl-klok');if(!k)return clearInterval(kt);const s=Math.max(0,Math.ceil((+k.dataset.eind-Date.now())/1000));k.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};f();kt=setInterval(f,500)}
function bindLeraar(pos){
 const s=K.scherm,op=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f},tk=t=>()=>{K.teken=t;kiesT=null;leraar()},wijzig=x=>{K.undo.push({fen:s.fen,laatst:s.laatst,pijl:s.pijl,kleur:s.kleur});Object.assign(s,x);kiesT=null;zend();leraar()};
 op('kZet',tk('zet'));op('kPijl',tk('pijl'));op('kZetop',()=>{K.teken='zetop';K.bank=K.bank||'Q';leraar()});op('kTerug',()=>{const u=K.undo.pop();if(u){Object.assign(s,u);zend();leraar()}});op('kBegin',()=>wijzig({fen:BEGIN,laatst:[],pijl:[],kleur:[]}));op('kNaarLes',naarLes);op('kDit',()=>zijbord(s.fen));op('kZijLeeg',()=>zijbord(LEEG,1));op('kLeeg',()=>{if(K.les&&!K.apart)return zijbord(LEEG,1);K.teken='zetop';K.bank=K.bank||'K';wijzig({fen:LEEG,laatst:[],pijl:[],kleur:[]})});
 op('kBeurt',()=>{const f=s.fen.split(' ');f[1]=f[1]==='w'?'b':'w';wijzig({fen:f.join(' ')})});el.querySelectorAll('[data-bank]').forEach(b=>b.onclick=()=>{K.bank=b.dataset.bank;leraar()});
 if(s.k==='bord')el.querySelectorAll('.kl-links [data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
  if(K.teken==='zetop'){const n=pos.b.slice();n[i]=K.bank==='x'||n[i]===K.bank?null:K.bank;return wijzig({fen:naarFen(n,pos.c),laatst:[]})}
  if(K.teken==='pijl'){if(kiesT===null){kiesT=i;return leraar()}const a=kiesT;if(a===i){const k=s.kleur||[];return wijzig({kleur:k.includes(i)?k.filter(x=>x!==i):[...k,i]})}const p=s.pijl||[],zelfde=p.findIndex(x=>x[0]===a&&x[1]===i);return wijzig({pijl:zelfde>=0?p.filter((_,j)=>j!==zelfde):[...p,[a,i]].slice(-12)})}
  const m=kiesT===null?[]:legal(pos).filter(m=>m.f===kiesT&&m.t===i);if(m.length){const z=m.find(x=>x.p==='Q')||m[0],n=play(pos,z);return wijzig({fen:fen4(n),laatst:[z.f,z.t],pijl:[],kleur:[]})}
  if(!pos.b[i])kiesT=null;else if(color(pos.b[i])!==pos.c){/* de leraar mag ook met de andere kleur laten zien */const f=s.fen.split(' ');f[1]=color(pos.b[i]);f[3]='-';s.fen=f.join(' ');kiesT=i}else kiesT=kiesT===i?null:i;leraar()});
 op('kAntw',()=>{const st=K.stappen[K.i]||{};if(!s.eigen&&(st.goed||st.keuze)){const a=[...K.ant].filter(([id])=>K.leden.has(id));if(a.length)K.rap=[...K.rap,{l:lesTitel(K.les),p:st.prompt,n:a.length,j:a.filter(([,z])=>st.keuze?+z===st.juist:st.goed.includes(z)).length}].slice(-200)}Object.assign(s,{toon:1,goed:s.eigen?null:st.goed||null,juist:st.juist,why:s.eigen?'':st.why||'',...(!s.eigen&&st.reeks?{reeks:{...st.reeks,b:st.reeks.n}}:{})});zend();leraar()});
 el.querySelectorAll('[data-reeks]').forEach(b=>b.onclick=()=>{const r=s.reeks,d=b.dataset.reeks,n=d==='0'?0:d==='9'?r.z.length:Math.max(0,Math.min(r.z.length,r.n+(d==='+'?1:-1)));s.reeks={...r,n};if(s.k==='bord'){const x=reeksStand(s.reeks);s.fen=fen4(x.q);s.laatst=x.l;s.pijl=[];s.kleur=[]}zend();leraar();el.querySelector('[data-reeks="'+d+'"]')?.focus({preventScroll:true})});
 op('kNota',notaOpen);
 op('kVraag',()=>{K.ant.clear();K.scherm={k:'vraag',x:nieuwNr(),fen:s.fen,prompt:T.welke,eigen:1};zend();leraar()});
 op('kVorige',()=>K.i>0?toonStap(K.i-1):null);op('kVolgende',()=>toonStap(K.i+1));op('kKlaar',()=>{K.apart=null;K.les=null;K.stappen=[];K.scherm={k:'wacht'};zend();leraar()});
 el.querySelectorAll('[data-stap]').forEach(b=>b.onclick=()=>toonStap(+b.dataset.stap));el.querySelectorAll('[data-niv]').forEach(b=>b.onclick=()=>{K.niveau=+b.dataset.niv;leraar();const d=$('#kdLes');if(d)d.open=true});
 el.querySelectorAll('[data-les]').forEach(b=>b.onclick=()=>{noteer(b.dataset.les);K.les=b.dataset.les;K.stappen=lesStappen(K.les,b.dataset.vorige);for(const d of el.querySelectorAll('#kdLes,#kdOp,#kdGev'))d.open=false;toonStap(0);scrollTo(0,0)});
 el.querySelectorAll('[data-race]').forEach(b=>b.onclick=()=>startRace(s.th,s.deel,+b.dataset.race));el.querySelectorAll('[data-racethema]').forEach(b=>b.onclick=()=>{K.scherm={k:'klaar',th:b.dataset.racethema,deel:Math.min(3,K.niveau)};$('#kdMeer').open=false;zend();leraar()});
 op('kToer',()=>{$('#kdMeer').open=false;if(K.toer?.rondes.length&&!confirm(T.toernooi+': '+T.ronde.replace('N',1)+'?'))return;K.toer=null;toerRonde()});op('kRonde',()=>{const r=K.toer.rondes.at(-1);if(r.paren.every(g=>g.u!=null)||confirm(T.volgronde+'?')){for(const g of r.paren)if(g.u==null)g.u=.5;toerRonde()}});op('kWin',toerEinde);op('kRapport',rapport);op('kDip',diplomas);op('kDip2',diplomas);op('kBewaar',()=>bewaarBord(s));
 el.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{const g=K.toer.rondes.at(-1).paren[+b.dataset.pt],u=+b.dataset.u;g.vast=g.u!==u||!g.vast;g.u=g.vast?u:null;g.ruzie=false;bewaarKlas();leraar()});
 const wm=$('#kdMijn');if(wm){bindKlas(wm,leraar);bindMijn(wm,c=>{noteer(c);K.les=c;K.stappen=lesStappen(c,'');wm.open=false;toonStap(0);scrollTo(0,0)},leraar)}
 op('kStop',stopRace);op('kNog',()=>{K.scherm={k:'klaar',...K.race};zend();leraar()});op('kDuo',()=>maakDuos(s.pion));op('kDuo2',()=>maakDuos());op('kPion',()=>maakDuos(1));el.querySelectorAll('[data-duo]').forEach(b=>b.onclick=()=>{const d=$('#kdMeer');if(d)d.open=false;maakDuos(b.dataset.duo)});el.querySelectorAll('[data-pauze]').forEach(b=>b.onclick=()=>{$('#kdPauze').open=false;startPauze(+b.dataset.pauze);scrollTo(0,0)});op('kNaPauze',()=>K.scherm.k==='pauze'&&potTotaal()?eindePauze():naPauze());op('kVrij',()=>{$('#kdMeer').open=false;vrij()});
 op('kToon',()=>{const d=document.createElement('div');d.className='kl-groteqr';d.innerHTML=wachtHTML();d.onclick=()=>d.remove();document.body.append(d);qr(location.origin+location.pathname+'#k'+K.code+'.'+K.vinger)});
 el.querySelectorAll('[data-lid]').forEach(b=>b.onclick=()=>{const x=K.leden.get(b.dataset.lid);if(x&&confirm(heet(x)+': '+T.verwijder)){K.leden.delete(x.id);K.ant.delete(x.id);K.weg.add(x.id);zend();leraar()}});
 op('kSluit',async()=>{if(!confirm(T.zekersluit))return;K.scherm={k:'dicht'};await zend();setTimeout(()=>{K.lijn.sluit();K.uit?.sluit();clearInterval(K.puls);K=null;slaOp('schaakklas',null);history.replaceState(null,'',location.pathname);start()},400)});
}
function naarFen(b,c){let o='';for(let y=0;y<8;y++){let n=0;for(let x=0;x<8;x++){const p=b[y*8+x];if(p){o+=(n||'')+p;n=0}else n++}o+=(n||'')+(y<7?'/':'')}return o+' '+c+' - -'}
/* ================= LEERLING ================= */
let L=null;
/* Eén leerling, één plaats: wie herlaadt of de code opnieuw scant, krijgt zijn eigen plaats terug. Is die plaats nog open in een ander tabblad, dan komt er een nieuwe bij. */
let vrijgeven=null;
const onthoud=()=>{const x={id:L.id,code:L.code,pub:L.pub,f:mij.f,a:mij.a,t:Date.now()};slaOp('schaakklas-ik',x);slaOp('schaakklas-ik',x,localStorage)};
const pakPlaats=async id=>{if(!navigator.locks)return true;for(let i=0;i<4;i++){const ok=await new Promise(k=>navigator.locks.request('schaakklas-'+id,{ifAvailable:true},s=>{k(!!s);return s?new Promise(v=>{vrijgeven=v}):undefined}).catch(()=>k(true)));if(ok)return true;await new Promise(k=>setTimeout(k,150))}return false};
let bezigMee=false;
async function doeMee(c,vingerafdruk=''){
 if(bezigMee)return;bezigMee=true;const hier=haal('schaakklas-ik'),elders=haal('schaakklas-ik',localStorage);
 let oud=hier?.code===c?hier:elders?.code===c&&Date.now()-elders.t<108e5&&navigator.locks?elders:null;if(oud&&!await pakPlaats(oud.id))oud=null;
 L={code:c,v:vingerafdruk,id:oud?.id||[...crypto.getRandomValues(new Uint8Array(10))].map(x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join(''),pub:oud?.code===c?oud.pub:'',n:0,s:null,ant:'',kies:null,race:null,sinds:Date.now()};
 if(!oud)await pakPlaats(L.id);bezigMee=false;onthoud();history.replaceState(null,'','#k'+c+(vingerafdruk?'.'+vingerafdruk:''));
 L.lijn=luister(kanaal(c),vanLeraar,()=>meld({h:1}));L.puls=setInterval(()=>{meld();if(L.t&&Date.now()-L.t>70000)leerling()},45000);setTimeout(()=>{if(L&&!L.s)leerling()},7000);leerling();data();
}
/* Uitslag van een toernooipartij: vanzelf, als de partij op dit toestel gespeeld werd, of met de knoppen. */
function stuurUit(u){const s=L?.s;if(s?.k!=='duo'||!s.t||!s.p[L.id])return;const w=L.uit={x:s.x,u};slaOp('schaakklas-uit',w);stuurZeker({u:w},()=>L.s?.x===s.x&&L.uit===w);leerling()}
addEventListener('storage',e=>{if(e.key!=='schaakvriend-klaar'||!L?.s?.t)return;try{const r=JSON.parse(e.newValue);if(r.k===L.s.p[L.id]?.[0])stuurUit(r.u)}catch{}});
/* Wie het tabblad sluit, verdwijnt na enkele seconden uit de lijst. Wie enkel herlaadt, is dan al terug. */
const weggaan=()=>{if(L?.lijn&&L.s?.k!=='dicht')naarLeraar(L.code,{id:L.id,f:mij.f,a:mij.a,uit:1},true)};
const meld=(x={})=>L&&naarLeraar(L.code,{id:L.id,f:mij.f,a:mij.a,...(L.s?.k==='pauze'&&L.p?{pz:{x:L.p.x,n:L.p.n,s:L.p.wil||L.p.spel,w:L.p.wil}}:{}),...x});
/* Alleen berichten met de handtekening van deze leraar tellen. */
async function vanLeraar(m){
 if(!L||typeof m?.j!=='string'||typeof m.h!=='string'||typeof m.p!=='string')return;
 try{
  if(L.pub&&m.p!==L.pub)return;if(!L.pub&&L.v&&await vinger(m.p)!==L.v)return;
  const k=await crypto.subtle.importKey('raw',ub64(m.p),ALG,false,['verify']);if(!await crypto.subtle.verify(HA,k,ub64(m.h),new TextEncoder().encode(L.code+m.j)))return;
  const x=JSON.parse(m.j);if(!L)return;if(!L.pub){L.pub=m.p;onthoud()}L.t=Date.now();
  if(x.w?.includes(L.id)){slaOp('schaakklas-ik',null,localStorage);L.lijn.sluit();clearInterval(L.puls);L.s={k:'dicht'};return leerling()}
  if(x.v?.includes(L.id)){if(L.s?.k!=='vol'){L.s={k:'vol'};leerling()}return}
  if(x.n<=L.n&&L.n-x.n<50)return;L.n=x.n;await data();const s=x.s,zelfde=L.s&&JSON.stringify(L.s)===JSON.stringify(s),vorig=L.s;L.s=s;if(zelfde)return;
  if(s.k==='vraag'&&vorig?.x!==s.x){const a=haal('schaakklas-ant');L.ant=a?.x===s.x?a.a:'';L.kies=null}if(s.k==='vraag'&&s.toon&&!(vorig?.x===s.x&&vorig.toon)&&goedOp(s))feest();
  if(s.k==='race'&&L.race?.x!==s.x){const oud=haal('schaakklas-race');L.race=oud?.x===s.x?oud:{x:s.x,i:0,p:0,eind:Date.now()+Math.min(s.duur,Math.max(5000,s.eind-Date.now()))};L.kies=null;nieuweRace()}
  if(s.k==='duo'&&s.t&&vorig?.x!==s.x){const u=haal('schaakklas-uit');L.uit=u?.x===s.x?u:null}
  if(s.k==='pauze'&&L.p?.x!==s.x)L.p={x:s.x,spel:'',wil:'',n:0,eind:s.eind?Date.now()+Math.min(s.duur,Math.max(3000,s.eind-Date.now())):0};if(s.k==='pauzeklaar'&&s.som)feest();
  if(s.k==='podium'&&s.l.length&&s.alle[L.id]===s.l[0].p)feest();
  if(s.k==='dicht'){slaOp('schaakklas-ik',null);slaOp('schaakklas-ik',null,localStorage);L.lijn.sluit();clearInterval(L.puls)}leerling();
 }catch{}
}
const goedOp=s=>s.keuze?L.ant!==''&&+L.ant===s.juist:(s.goed||[]).includes(L.ant);
function nieuweRace(){const R=L.race,o=BOEK.thema[L.s.th].l[L.s.l[R.i%L.s.l.length]];R.o=o;R.pos=parse(o.f);L.kies=null;R.fout=0;slaOp('schaakklas-race',{x:R.x,i:R.i,p:R.p,eind:R.eind})}
/* Partij met een klasgenoot in het scherm van de klas zelf; het kader wordt nooit hertekend zolang de partij dezelfde is. */
const kader=p=>'<iframe class="kl-kader" title="'+esc(T.partij)+'" src="'+D.vriend+'?klas=1#'+p[0]+'.'+p[1]+'"></iframe>';
const pBalk=()=>'<div class="kl-pbalk">'+(L.p.spel||L.p.wil?knop('pTerug','‹ '+T.anders):'<strong>☕ '+T.pauze+'</strong>')+(L.p.eind?'<span class="kl-klok" data-eind="'+L.p.eind+'"></span>':'')+'<b id="pSter">⭐ '+L.p.n+'</b></div>';
let stopSpel=null,meldT=0;
function sterErbij(n){if(!L?.p)return;L.p.n+=n;const e=$('#pSter');if(e){e.textContent='⭐ '+L.p.n;e.animate?.([{transform:'scale(1)'},{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:450})}if(!meldT)meldT=setTimeout(()=>{meldT=0;meld()},7000)}
const keuzeP=(spel,wil)=>{L.p.spel=spel;L.p.wil=wil;meld();leerling()};
async function pauzeScherm(){
 const P=L.p,duo=P.wil?L.s.p[L.id]:null,sleutel=duo?duo[0]:P.wil?'zoek':P.spel||'menu';if(el.querySelector('[data-pz]')?.dataset.pz===P.x+sleutel)return;stopSpel?.();stopSpel=null;
 const kaart=(d,e,n,u)=>'<button type="button" class="kl-kaart" '+d+'><span aria-hidden="true">'+e+'</span><strong>'+n+'</strong>'+(u?'<small>'+u+'</small>':'')+'</button>';
 el.innerHTML='<div class="kl-pauze" data-pz="'+P.x+sleutel+'">'+pBalk()+(duo?kader(duo):P.wil?'<div class="kl-vak midden"><img class="kl-groteprent" src="'+prent(mij.f,'denk')+'" alt=""><p class="kl-groot">'+T.zoekp+'</p></div>':P.spel?'<h2>'+esc(T[P.spel])+'</h2>'+(T[P.spel+'2']?'<p>'+T[P.spel+'2']+'</p>':'')+'<div id="pVak"></div>'
  :'<h2>'+T.pkies+'</h2><div class="kl-kaarten">'+['memory','weeg','doena','pad','vreemd','puzzels'].map(k=>kaart('data-solo="'+k+'"',SPELICOON[k],T[k],T[k+'2'])).join('')+'</div><h2>'+T.samenp+'</h2><div class="kl-kaarten">'+[['s',T.partij,''],['r',D.spel.race,D.spel.race_d],['c',D.spel.coop,''],['p',D.spel.pion,D.spel.pion_d]].map(([k,n,u])=>kaart('data-samen="'+k+'"',SPELICOON[k],n,u)).join('')+'</div>')+'</div>';klokje();
 const t=$('#pTerug');if(t)t.onclick=()=>keuzeP('','');el.querySelectorAll('[data-solo]').forEach(b=>b.onclick=()=>keuzeP(b.dataset.solo,''));el.querySelectorAll('[data-samen]').forEach(b=>b.onclick=()=>keuzeP('',b.dataset.samen));
 if(P.spel){await data();const m=await import(D.app+'klasspel.mjs'),v=$('#pVak');if(!v)return;const N=[[['vision',0],['mate',0]],[['mate',0],['vision',1],['defense',0]],[['fork',0],['pin',0],['mate',1]],[['mate2',0],['fork',1]],[['tactic',0],['mate2',1]]][L.s.niv]||[['mate',0]];
  stopSpel=m.speel(v,P.spel,{stuk,prent,figuren:D.figuren,esc,ster:sterErbij,bord:bordHTML,wit:D.wit,zwart:D.zwart,puzzels:N.flatMap(([a,b])=>deel(a,b)),regels:{parse,legal,code,color,idx}});scrollTo(0,0)}
}
addEventListener('message',e=>{if(e.origin===location.origin&&L?.s?.k==='pauze'&&L.p?.wil&&e.data?.klasSter)sterErbij(Math.min(5,Math.max(0,Number(e.data.klasSter)||0)))});
function leerling(){
 if(!L)return;if(L.s?.k==='pauze'&&L.p){bezig(true);return pauzeScherm()}stopSpel?.();stopSpel=null;if(L.s?.k==='duo'&&!L.s.t&&L.s.p[L.id]&&el.querySelector('[data-duokamer]')?.dataset.duokamer===L.s.p[L.id][0])return;bezig(true);const s=L.s,ik='<div class="kl-ik"><img src="'+prent(mij.f)+'" alt=""><strong>'+esc(heet(mij))+'</strong></div>';let h='';
 if(!s)h='<div class="kl-vak midden"><p class="kl-groot">'+(DRUK?drukTekst():Date.now()-L.sinds>6500?T.nietgevonden:T.zoek)+'</p>'+(Date.now()-L.sinds>6500?knop('lOpnieuw',T.andere,'hoofd'):'')+'</div>';
 else if(s.k==='bord'){h='<div class="kl-links">'+bordHTML(veilig(s.fen),{laatst:(s.laatst||[]).filter(nr),kleur:(s.kleur||[]).filter(nr),pijl:(s.pijl||[]).filter(p=>nr(p[0])&&nr(p[1]))})+'<div class="kl-onder">'+beurt(veilig(s.fen))+'</div></div><div class="kl-rechts"><section class="kl-vak">'+(s.titel?'<h2>'+esc(s.titel)+'</h2>':'')+'<p class="kl-groot">'+esc(s.tekst||T.kijk)+'</p></section>'+ik+'</div>'}
 else if(s.k==='vraag'){
  const p0=veilig(s.fen),nw=s.toon&&s.reeks?reeksStand(s.reeks):null,ver=nw&&s.reeks.n!==s.reeks.b,z=L.ant,af=s.toon,mz=!af&&z.length>2?legal(p0).find(m=>code(m)===z):null,p=ver?nw.q:mz?{...play(p0,mz),c:p0.c}:p0,doel=!af&&!mz&&L.kies!==null&&!s.tik?legal(p).filter(m=>m.f===L.kies).map(m=>m.t):[],goed=af?(s.goed||[]).flatMap(g=>[idx(g),...(g.length>2?[idx(g.slice(2))]:[])]):[];
  h='<div class="kl-links">'+bordHTML(p,{laatst:ver?nw.l:[],kies:L.kies,doel,kleur:!ver&&z&&!s.keuze?[idx(z),...(z.length>2?[idx(z.slice(2))]:[])]:[],pijl:!ver&&z.length>2?[[idx(z),idx(z.slice(2))]]:[],goed:ver?[]:goed,kant:p0.c==='b'&&!s.tik&&!s.keuze?'b':'w'})+(s.tik?'':'<div class="kl-onder">'+beurt(p)+'</div>')+'</div><div class="kl-rechts"><section class="kl-vak"><h2>'+(s.op?T.opfris:T.vraag)+'</h2><p class="kl-groot">'+esc(s.prompt)+'</p>'
   +(s.keuze?'<div class="kl-kiezen">'+s.keuze.map((c,i)=>'<button type="button" data-keuze="'+i+'" class="'+(z===String(i)?'aan':'')+(af&&i===s.juist?' goed':'')+'"'+(af?' disabled':'')+'>'+esc(c)+'</button>').join('')+'</div>':'')
   +'<p class="kl-staat '+(af?(s.goed||s.keuze?goedOp(s)?'goed':'fout':''):z?'weg':'')+'">'+(af?(s.goed||s.keuze?(goedOp(s)?T.juist:T.fout):T.kijk):z?T.verstuurd:T.denk)+'</p>'+(!af&&z&&!s.keuze?knop('lTerug','↶ '+T.terug):'')+(af&&s.why?'<p>'+esc(s.why)+'</p>':'')+'</section>'+ik+'</div>';
 }else if(s.k==='race'&&L.race){
  const R=L.race,af=Date.now()>R.eind;h='<div class="kl-links">'+(af?'<div class="kl-vak midden"><p class="kl-reuze">'+R.p+'</p><p class="kl-groot">'+T.tijd+'</p></div>':bordHTML(R.pos,{kies:L.kies,doel:L.kies===null?[]:legal(R.pos).filter(m=>m.f===L.kies).map(m=>m.t),kant:R.pos.c==='b'?'b':'w',goed:R.fout>1?[idx(R.o.a[0])]:[]}))+'</div><div class="kl-rechts"><section class="kl-vak"><p class="kl-klok" data-eind="'+R.eind+'"></p><p class="kl-punten">🐎 '+R.p+'</p>'+(af?'':'<p class="kl-groot">'+(R.pos.c==='w'?D.wit:D.zwart)+'</p><p>'+esc(R.o.p)+'</p>')+'</section>'+ik+'</div>';
 }else if(s.k==='podium')h=podium(s)+(s.alle[L.id]!==undefined?'<p class="kl-punten midden">'+(s.toer?'♛':'🐎')+' '+s.alle[L.id]+'</p>':'');
 else if(s.k==='duo'&&!s.t&&s.p[L.id])h='<div class="kl-pauze" data-duokamer="'+s.p[L.id][0]+'">'+kader(s.p[L.id])+'</div>';
 else if(s.k==='duo'){const p=s.p[L.id];h='<div class="kl-vak midden">'+(s.t?'<h2>♛ '+T.ronde.replace('N',s.t)+'</h2>':'')+(s.t&&s.rest===L.id?'<p class="kl-groot">'+T.vrijaf+'</p><a class="kl-knop hoofd" target="_blank" rel="noopener" href="'+D.app+'#play">'+D.speel+'</a>':p?'<p class="kl-groot">'+T.tegen+' <strong>'+esc(p[2])+'</strong></p>'+(s.pion?'<p>♟ '+esc(D.pion.d)+'</p>':'')+'<a class="kl-knop hoofd" target="_blank" rel="noopener" href="'+D.vriend+'#'+p[0]+'.'+p[1]+'">'+T.naar+'</a>'+(s.t?'<p>'+T.uitslag+'</p><div class="kl-rij midden">'+[['w',T.won],['g',T.gelijk],['v',T.verloor]].map(([u,t])=>'<button type="button" class="kl-knop'+(L.uit?.x===s.x&&L.uit.u===u?' aan':'')+'" data-uit="'+u+'">'+t+'</button>').join('')+'</div>':''):'<p class="kl-groot">'+T.kijkmee+'</p><a class="kl-knop hoofd" target="_blank" rel="noopener" href="'+D.app+'#play">'+D.speel+'</a>')+'</div>'}
 else if(s.k==='pauzeklaar')h=potKlaar(s);
 else if(s.k==='zelf')h='<div class="kl-vak midden"><p class="kl-groot">'+T.zelf2+'</p><a class="kl-knop hoofd" target="_blank" rel="noopener" href="'+D.app+'#les-'+Number(s.les)+'">'+T.zelf+'</a></div>';
 else if(s.k==='vol')h='<div class="kl-vak midden"><p class="kl-groot">'+T.vol+'</p>'+knop('lOpnieuw',T.andere)+'</div>';
 else if(s.k==='dicht')h='<div class="kl-vak midden"><p class="kl-groot">'+T.gesloten+'</p><a class="kl-knop hoofd" href="'+D.app+'">'+D.speel+'</a></div>';
 else h='<div class="kl-vak midden"><img class="kl-groteprent" src="'+prent(mij.f,'blij')+'" alt=""><p class="kl-groot">'+(s.k==='klaar'?'🐎 '+T.race+'!':T.wacht)+'</p></div>';
 el.innerHTML='<div class="kl-leerling'+(/kl-links/.test(h)?' twee':'')+'">'+h+'</div>'+(s&&s.k!=='dicht'&&(DRUK||L.t&&Date.now()-L.t>70000)?'<p class="kl-stil">'+(DRUK?drukTekst():T.weg)+'</p>':'');klokje();
 const o=$('#lOpnieuw');if(o)o.onclick=()=>{weggaan();vrijgeven?.();vrijgeven=null;slaOp('schaakklas-ik',null);L.lijn.sluit();clearInterval(L.puls);L=null;history.replaceState(null,'',location.pathname);start()};
 el.querySelectorAll('[data-uit]').forEach(b=>b.onclick=()=>stuurUit(b.dataset.uit));
 const lt=$('#lTerug');if(lt)lt.onclick=()=>{L.ant='';L.kies=null;leerling()};
 if(s?.k==='vraag'&&!s.toon){
  const stuurA=a=>{L.ant=a;L.kies=null;slaOp('schaakklas-ant',{x:s.x,a});stuurZeker({z:{x:s.x,a}},()=>L.s?.x===s.x&&!L.s.toon&&L.ant===a);leerling()};el.querySelectorAll('[data-keuze]').forEach(b=>b.onclick=()=>stuurA(b.dataset.keuze));
  if(!s.keuze)el.querySelectorAll('.pz-bord [data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,p=veilig(s.fen);if(L.ant.length>2){L.ant='';L.kies=null;return leerling()}if(s.tik)return stuurA(sq(i));const m=L.kies===null?[]:legal(p).filter(m=>m.f===L.kies&&m.t===i);if(m.length>1){const w=venster('<h2>'+esc(D.promo||'')+'</h2><div class="kl-promo">'+m.map((x,j)=>'<button type="button" data-pr="'+j+'">'+stuk(p.c==='w'?x.p.toUpperCase():x.p.toLowerCase())+'</button>').join('')+'</div>');w.d.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{w.weg();stuurA(code(m[+b.dataset.pr]))});return}if(m.length)return stuurA(code(m[0]));L.kies=p.b[i]&&color(p.b[i])===p.c&&L.kies!==i?i:null;leerling()});
 }
 if(s?.k==='race'&&L.race&&Date.now()<L.race.eind)el.querySelectorAll('.pz-bord [data-i]').forEach(b=>b.onclick=()=>{const R=L.race,i=+b.dataset.i,p=R.pos;if(Date.now()>R.eind)return leerling();const m=L.kies===null?[]:legal(p).filter(m=>m.f===L.kies&&m.t===i);
  if(m.length){const g=m.find(x=>R.o.a.includes(code(x)));if(g){R.i++;R.p++;{const p=R.p;stuurZeker({r:{x:R.x,p}},()=>L.race===R&&R.p===p)}nieuweRace()}else{R.fout++;L.kies=null;el.querySelector('.pz-bord').animate?.([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:260});if(R.fout>3){R.i++;nieuweRace()}}setTimeout(leerling,g?0:270);return}
  L.kies=p.b[i]&&color(p.b[i])===p.c&&L.kies!==i?i:null;leerling()});
}
/* ================= BEGIN ================= */
/* Lesplan op de startpagina: een leraar ziet alle lessen zonder eerst een klas te openen; een klik opent de klas met die les klaar. */
async function toonPlan(n){
 await data();const p=$('#kl-plan');if(!p)return;const les=(c,v,t)=>{const g=gegeven(c);return '<li><button type="button" data-plan="'+c+'" data-vorige="'+v+'"'+(g?' class="af" title="'+T.gegeven+'"':'')+'>'+esc(t)+(g?' <small>✓ '+dag(g)+'</small>':'')+'</button><button type="button" class="kl-i" data-fiche="'+c+'" title="'+N.t[0]+'" aria-label="'+N.t[0]+': '+esc(t)+'">📝</button></li>'},op=n===5;
 p.innerHTML='<div class="kl-plankop"><h2>'+T.punten[0]+'</h2>'+klasKeuze()+'</div><div class="kl-tabs">'+[...T.niveaus.map((x,i)=>'<button type="button" data-tab="'+i+'" aria-pressed="'+(i===n)+'"><b>'+(i+1)+'</b> '+x+'</button>'),'<button type="button" data-tab="5" aria-pressed="'+op+'">♞ '+D.openingen+'</button>','<button type="button" data-tab="7" aria-pressed="'+(n===7)+'">♛ '+esc(BOEK.gev)+'</button>','<button type="button" data-tab="6" aria-pressed="'+(n===6)+'">★ '+T.mijn+'</button>'].join('')+'</div>'
  +(n===6?mijnHTML():n===7?'<div class="kl-ops">'+GEV().map(([t,l])=>'<div><h3>'+esc(t)+'</h3><ol>'+l.map(c=>les(c,'',lesTitel(c))).join('')+'</ol></div>').join('')+'</div>':op?'<div class="kl-ops">'+[...new Set(Object.keys(BOEK.opening).map(k=>k.split('-')[0]))].map(f=>{const l=Object.keys(BOEK.opening).filter(k=>k.split('-')[0]===f);return '<div><h3>'+esc(BOEK.opening[l[0]].g)+'</h3><ol>'+l.map(k=>les('op:'+k,'',BOEK.opening[k].t)).join('')+'</ol></div>'}).join('')+'</div>'
   :'<ol class="kl-les12">'+PLAN[n].map((c,i)=>les(c,PLAN[n][i-1]||(n?PLAN[n-1].at(-1):''),lesTitel(c))).join('')+'</ol>')+'<p><a href="'+D.werk[1]+'">'+esc(D.werk[0])+' ›</a> &nbsp; <a href="#" id="pDip">'+T.diplomas+' ›</a></p>';bindKlas(p,()=>toonPlan(n));bindMijn(p,c=>opentKlas(null,[c,'']),()=>toonPlan(n));$('#pDip').onclick=e=>{e.preventDefault();diplomas()};p.querySelectorAll('[data-fiche]').forEach(b=>b.onclick=()=>fiche(b.dataset.fiche));
 p.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>toonPlan(+b.dataset.tab).then(()=>$('#kl-plan [data-tab="'+b.dataset.tab+'"]')?.focus({preventScroll:true})));p.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>opentKlas(null,[b.dataset.plan,b.dataset.vorige]));
}
function start(fout=''){
 /* Wie de code scant, is een leerling: enkel figuurtje, schuilnaam en Doe mee. De lerarenuitleg blijft weg. */
 const scan=/^#k\d{7}(\.|$)/.test(location.hash);document.body.classList.toggle('scan',scan);bezig(false);const oud=haal('schaakklas');
 el.innerHTML='<div class="kl-start"><section class="kl-vak"><h2>'+T.leerling+'</h2><p>'+T.leerling2+'</p><label>'+T.code+'<input id="sCode" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="123 4567"></label><p class="kl-staat fout">'+fout+'</p><details open><summary>'+DD.kies+'</summary><div class="kl-figuren">'+D.figuren.filter(x=>!x.d).map(x=>'<button type="button" data-f="'+x.i+'" aria-label="'+esc(x.n)+'" aria-pressed="'+(x.i===mij.f)+'"><img src="'+prent(x.i)+'" alt="" width="52" height="52" loading="lazy"></button>').join('')+'</div></details><label>'+DD.alias+'<input id="sNaam" maxlength="12" autocomplete="off" spellcheck="false" value="'+esc(mij.a)+'" placeholder="'+esc(figuur(mij.f).n)+'"></label>'+knop('sMee',T.mee,'hoofd')+'</section>'
  +'<section class="kl-vak"><h2>'+T.leraar+'</h2><p>'+T.leraar2+'</p>'+knop('sOpen',T.open,'hoofd')+(oud?knop('sVerder',T.verder+' '+toonCode(oud.code)):'')+'<ul class="kl-lijst">'+T.punten.map(x=>'<li>'+x+'</li>').join('')+'</ul></section></div><section class="kl-notavak"><span aria-hidden="true">📝</span><div><h2>'+N.t[0]+'</h2><p>'+N.t[3]+'</p></div></section><section id="kl-plan" class="kl-plan"></section>';if(!scan)toonPlan(0);
 const m=/^#k(\d{7})(?:\.([A-Za-z0-9]{8}))?$/.exec(location.hash);if(m)$('#sCode').value=toonCode(m[1]);
 const bewaarIk=()=>{mij.a=naam($('#sNaam').value);slaOp(IK,mij,localStorage)};el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{mij.f=b.dataset.f;el.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#sNaam').placeholder=figuur(mij.f).n;bewaarIk()});
 const mee=()=>{bewaarIk();const c=$('#sCode').value.replace(/\p{Nd}/gu,d=>{const n=d.codePointAt(0);let z=n;while(/\p{Nd}/u.test(String.fromCodePoint(z-1))&&n-z<9)z--;return String(n-z)}).replace(/\D/g,'');if(c.length!==7){el.querySelector('.kl-staat').textContent=T.codefout;return}doeMee(c,m&&m[1]===c?m[2]||'':'')};
 $('#sMee').onclick=mee;$('#sCode').onkeydown=$('#sNaam').onkeydown=e=>{if(e.key==='Enter')mee()};
 $('#sOpen').onclick=()=>opentKlas();const fk=el.querySelector('.kl-figuren'),gk=fk.querySelector('[aria-pressed=true]');if(gk)fk.scrollTop=gk.offsetTop-fk.clientHeight/2+gk.offsetHeight/2;const v=$('#sVerder');if(v)v.onclick=()=>opentKlas(oud);
}
/* Slepen: op het lerarenbord zet je zo stukken, pijlen en een eigen stelling; van het bord af is weg. Leerlingen slepen hun antwoord. */
maakSleep(el,{mag:b=>!L||!['bord','podium'].includes(L.s?.k),eigen:({van,naar,bank})=>{
 if(K){const s=K.scherm;if(s.k!=='bord')return true;if(K.teken!=='zetop'){if(K.teken==='pijl'&&kiesT!==null){kiesT=null;leraar()}return false}
  const p=veilig(s.fen),n=p.b.slice();if(naar===null&&van===null)return true;if(van!==null){if(naar!==null)n[naar]=n[van];n[van]=null}else n[naar]=bank;
  K.undo.push({fen:s.fen,laatst:s.laatst,pijl:s.pijl,kleur:s.kleur});Object.assign(s,{fen:naarFen(n,p.c),laatst:[]});kiesT=null;zend();leraar();return true}
 if(L?.s?.k==='vraag'&&L.ant.length>2)$('#lTerug')?.click();return false}});
addEventListener('visibilitychange',()=>{if(document.hidden)return;if(L?.lijn&&L.s?.k!=='dicht'){L.lijn.wek();meld({h:1})}if(K){K.lijn.wek();K.uit?.wek();zend()}});
if(location.hash.startsWith('#nota'))nota();else if(location.hash==='#leraar'&&haal('schaakklas'))opentKlas(haal('schaakklas'));else{const h=/^#k(\d{7})(?:\.([A-Za-z0-9]{8}))?$/.exec(location.hash);start();const ik=haal('schaakklas-ik');if(h&&ik?.code===h[1]&&figuur(ik.f)){mij={f:ik.f,a:naam(ik.a)};doeMee(h[1],h[2]||'')}}
addEventListener('pagehide',weggaan);addEventListener('pageshow',e=>{if(e.persisted&&L?.lijn&&L.s?.k!=='dicht'){L.lijn.wek();meld({h:1})}});

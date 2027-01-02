/* Het rijk van Chesselot: een schaakavontuur zonder account. Verhaal en opdrachten staan in rijk-inhoud.mjs; hier staat enkel hoe ze gespeeld worden.
   Alles blijft op het toestel (localStorage 'realm-progress-v1'). Onderdelen: voortgang, bord, verhaal, opdrachten, duel, kaart, kasteel, kroniek, relikwieën, dossier. */
import {maakSleep} from './sleep.mjs?v=4e34cacb';import * as LB from './rijk-bord.mjs?v=2bffa4fb';import {maakKlank} from './rijk-klank.mjs';import {film,gebiedfilm} from './rijk-film.mjs';import {gevecht,vooraf,toont,wisselToont,opnieuw as nieuweGevechten,bezig as gevechtKlaar} from './rijk-gevecht.mjs';import {maakZaak} from './rijk-zaak.mjs';import {trapspel} from './rijk-trapspel.mjs';import {keuken} from './rijk-keuken.mjs';import {schat} from './rijk-schat.mjs';import {land} from './rijk-land.mjs';import {spelletje,SOORTEN} from './rijk-spelletjes.mjs';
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

const $=s=>document.querySelector(s),D=JSON.parse($('#rk-data').textContent),T=D.t,G=D.gebied,el=$('#rk');D.map=D.deel+'assets/rijk/'+(D.thema||'');const K=maakKlank({indisch:!!D.thema});let slag=0;
const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),n_=(s,...a)=>s.replace(/\b[NMH]\b/g,m=>m==='N'?a[0]:a[1]),een=l=>l[Math.floor(Math.random()*l.length)],stil=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Een kamer hoort bij een gebied en erft daar alles van, behalve haar naam en verhaal. */
const KAMERS=Object.keys(D.level).filter(k=>D.level[k].kamer),kamerVan=id=>{if(!KAMERS.includes(id))return undefined;const k=D.level[id].kamer;return {...G.find(g=>g.id===k.van),id,n:k.n,kamer:k.van}},volkVan=id=>[...D.level[id].w,...KAMERS.filter(k=>D.level[k].kamer.van===id).flatMap(k=>D.level[k].w)];
const fen4=s=>fen(s).split(' ').slice(0,4).join(' '),geb=id=>G.find(g=>g.id===id)||kamerVan(id),KN=(id,t,k='',x='')=>'<button type="button" id="'+id+'" class="rk-knop '+k+'"'+x+'>'+t+'</button>';
/* ================= VOORTGANG ================= */
const BANK=['vision','defense','mate','fork','pin','endgame','mate2','tactic'];const SLEUTEL='realm-progress-v1';let kanBewaren=true;
/* De speelfiguren: achttien geschilderde helden en de twee eerste schildknapen. Chess Mahal toont eerst de Indiase helden. Oudere kleurvarianten blijven geldig voor wie er al een koos. */
const HELDEN=['','-2','-3','-4','-5','-6'].flatMap(k=>['player'+k,'player-alt'+k]).concat([...Array(18).keys()].map(i=>'h-'+(i+1))),TOONHELD=D.thema?[13,14,15,16,17,18,4,1,3,5,2,6,7,8,9,10,11,12].map(i=>'h-'+i):['player','player-alt',...[1,2,3,4,5,6,7,8,9,10,11,12].map(i=>'h-'+i)];
/* In Chess Mahal hebben de bewoners een Indiase gedaante: zelfde bewoner, ander beeld. */
const fb=f=>D.beeld?.[f]||f;
const heldBeeld=k=>D.deel+'assets/rijk/held-'+(/\d$/.test(k)?k:k+'-1')+'.webp';
function helden(kies=0){const l=kies&&!TOONHELD.includes(S.held)?[S.held,...TOONHELD]:TOONHELD;return l.map((k,i)=>'<button type="button" class="rk-held" data-held="'+k+'"'+(kies?' aria-pressed="'+(S.held===k)+'"':'')+' aria-label="'+T.wie+' '+(i+1)+'"><img src="'+D.deel+'assets/rijk/held-'+(/\d$/.test(k)?k:k+'-1')+'.webp" alt=""></button>').join('')}
const leeg=()=>({v:1,niveau:null,geb:{},nu:null,relik:{},kunde:{},log:[],mist:[],schat:[],ster:{},spoor:[],streep:[],opgelost:0,nee:{},held:D.thema?'h-14':'player',loop:1,plek:null,wacht:{},maat:{},ken:[],dier:[],spel:[],mee:'',draak:0,klacht:0,rust:9,gift:[],uitd:[],vondst:[],zin:0,hier:'',brief:0,zak:{g:1,s:1,z:1},trap:0,zaak:null,zaken:0,sinds:Date.now()});
/* Alles nakijken wat van buiten komt: een oud, kapot of vreemd bestand mag het spel nooit breken. */
const leesNu=n=>!!n&&geb(n.r)&&Number.isInteger(n.i)&&n.i>=0?{r:n.r,i:n.i,f:FASEN.includes(n.f)?n.f:'stap',...(Array.isArray(n.k)&&n.k.every(x=>x&&typeof x.th==='string'&&Number.isInteger(x.i))?{k:n.k.slice(0,8),b:n.b|0}:{}),...(n.pot&&Array.isArray(n.pot.fens)&&n.pot.fens.length&&n.pot.fens.every(geldig)?{pot:{fens:n.pot.fens.slice(-400),h:n.pot.h|0}}:{}),...(n.hulp?{hulp:1}:{}),...(n.weer?{weer:1}:{}),...(n.g?{g:1}:{})}:null;
function lees(o){
 const s=leeg();if(!o||typeof o!=='object'||o.v!==1)return null;const g=x=>Number.isFinite(x)&&x>0&&x<1e14?x:0;
 if([0,1,2,3].includes(o.niveau))s.niveau=o.niveau;s.sinds=g(o.sinds)||s.sinds;
 for(const r of G){const x=o.geb?.[r.id];if(x&&/^(bezig|klaar)$/.test(x.st))s.geb[r.id]={st:x.st,w:x.w?1:0,v:x.v?1:0,t:g(x.t)}}
 for(let i=1;i<=64;i++)if(g(o.relik?.[i]))s.relik[i]=g(o.relik[i]);
 for(const k of Object.keys(D.kunde)){const x=o.kunde?.[k];if(x)s.kunde[k]={z:lijst(x.z),a:lijst(x.a),t:g(x.t)}}
 for(const l of (Array.isArray(o.log)?o.log:[]).slice(-120))if(l&&T.log[l.k]&&g(l.t))s.log.push({k:l.k,t:g(l.t),...(geb(l.r)?{r:l.r}:{}),...(D.kunde[l.s]?{s:l.s}:{}),...(l.i>=1&&l.i<=64?{i:l.i|0}:{}),...(geldig(l.f)?{f:l.f}:{}),...(l.z>0?{z:l.z|0}:{})});
 for(const m of (Array.isArray(o.mist)?o.mist:[]).slice(-40))if(m&&D.kunde[m.th]&&Number.isInteger(m.i)&&m.i>=0)s.mist.push({th:m.th,i:m.i});
 for(const g of G)for(let i=0;i<3;i++){const k=g.id+i,n=o.ster?.[k];if([1,2,3].includes(n))s.ster[k]=n}s.schat=G.map(g=>g.id).filter(i=>Array.isArray(o.schat)&&o.schat.includes(i));for(const [k,l] of [['spoor',D.mys.spoor.map(x=>x.r)],['streep',Object.keys(D.mys.wie)]])s[k]=l.filter(i=>Array.isArray(o[k])&&o[k].includes(i));s.opgelost=o.opgelost?1:0;if(Number.isInteger(o.klacht)&&o.klacht>0&&o.klacht<10)s.klacht=o.klacht;if([1,2,3].includes(o.draak))s.draak=o.draak;for(const k of BANK){const n=o.nee?.[k];if(Number.isInteger(n)&&n>0&&n<1e4)s.nee[k]=n}/* Chess Mahal heeft eigen helden; wie nog de oude jongen of het oude meisje had, krijgt er een. */if(HELDEN.includes(o.held)&&!(D.thema&&/^player/.test(o.held)))s.held=o.held;if(o.loop===0)s.loop=0;if(o.plek&&geb(o.plek.r)&&[o.plek.x,o.plek.y].every(x=>Number.isInteger(x)&&x>=0&&x<40))s.plek={r:o.plek.r,x:o.plek.x,y:o.plek.y};
 s.vondst=[...new Set((Array.isArray(o.vondst)?o.vondst:[]).filter(x=>typeof x==='string'&&/^[a-z-]+:\d$/.test(x)))];
 for(const [k,m] of [['gift',12],['uitd',6]])s[k]=[...new Set((Array.isArray(o[k])?o[k]:[]).filter(x=>Number.isInteger(x)&&x>0&&x<=m))];if(geb(o.hier))s.hier=geb(o.hier).kamer||o.hier;if([3,6,9,10].includes(o.brief))s.brief=o.brief;if(o.plat===0||o.plat===1)s.plat=o.plat;for(const k of ['g','s','z']){const n=o.zak?.[k];if(Number.isInteger(n)&&n>=0)s.zak[k]=Math.min(9,n)}if(Number.isInteger(o.trap)&&o.trap>0)s.trap=Math.min(999,o.trap);if(Number.isInteger(o.zaken)&&o.zaken>0)s.zaken=Math.min(9999,o.zaken);{const z=o.zaak;if(z&&Number.isInteger(z.s)&&z.s>0&&[0,1,2,3].includes(z.n)&&Number.isInteger(z.k)&&z.k>=0&&z.k<20&&/^[012]{32}$/.test(z.m))s.zaak={s:z.s,n:z.n,k:z.k,m:z.m,af:[1,2].includes(z.af)?z.af:0}}if(Number.isInteger(o.zin)&&o.zin>=0)s.zin=Math.min(9,o.zin);const fig=x=>typeof x==='string'&&/^\d\d-\d$/.test(x);for(const k of ['ken','dier','spel'])s[k]=[...new Set((Array.isArray(o[k])?o[k]:[]).filter(fig))].slice(0,150);if(s.dier.includes(o.mee))s.mee=o.mee;if(Number.isInteger(o.rust)&&o.rust>=0)s.rust=Math.min(9,o.rust);
 for(const k of [...BANK,'alg','duel'])if(Number.isFinite(o.maat?.[k]))s.maat[k]=Math.max(-4,Math.min(4,o.maat[k]));s.nu=leesNu(o.nu);/* wie in een gebied bezig is, heeft er altijd een stand: anders blijft het duel na winst hangen */if(s.nu)s.geb[s.nu.r]??={st:'bezig',w:0,v:0,t:0};for(const g of G){const n=leesNu(o.wacht?.[g.id]);if(n?.r===g.id&&s.nu?.r!==g.id)s.wacht[g.id]=n}
 return s;
}
const lijst=x=>(Array.isArray(x)?x:[]).filter(q=>typeof q==='string'&&q.length<30).slice(-400),geldig=f=>{try{return typeof f==='string'&&f.length<100&&parse(f).b.length===64&&/K/.test(f)&&/k/.test(f)}catch{return false}};
const FASEN=['stap','ontmoeting','tip','duel','win','remise','verlies','herstel','opnieuw','draak','loon'];
let S=null;try{S=lees(JSON.parse(localStorage.getItem(SLEUTEL)))}catch{}S??=leeg();
function bewaar(){try{localStorage.setItem(SLEUTEL,JSON.stringify(S))}catch{if(kanBewaren){kanBewaren=false;melding(T.nietbewaard)}}}
/* Twee avonturen samenvoegen: wat je ooit haalde, blijft gehaald. */
function voegSamen(a,b){
 for(const [k,x] of Object.entries(b.geb))if(!a.geb[k]||x.st==='klaar')a.geb[k]={...x,w:x.w||a.geb[k]?.w||0,v:x.v||a.geb[k]?.v||0};
 for(const [i,t] of Object.entries(b.relik))a.relik[i]=Math.min(a.relik[i]||t,t);
 for(const [k,x] of Object.entries(b.kunde)){const y=a.kunde[k]||{z:[],a:[],t:0};a.kunde[k]={z:[...new Set([...y.z,...x.z])],a:[...new Set([...y.a,...x.a])],t:Math.max(x.t,y.t)}}
 const id=l=>l.k+l.t+(l.r||l.s||l.i||''),ken=new Set(a.log.map(id));a.log=[...a.log,...b.log.filter(l=>!ken.has(id(l)))].sort((x,y)=>x.t-y.t).slice(-120);
 for(const [k,n] of Object.entries(b.ster))a.ster[k]=Math.max(n,a.ster[k]||0);for(const k of ['schat','spoor','streep','ken','dier','spel','vondst','gift','uitd'])a[k]=[...new Set([...(a[k]||[]),...(b[k]||[])])];for(const k of [])a[k]=[...new Set([...a[k],...b[k]])];a.opgelost||=b.opgelost;a.hier||=b.hier;a.zaken=Math.max(a.zaken||0,b.zaken||0);a.trap=Math.max(a.trap||0,b.trap||0);a.zaak||=b.zaak;a.brief=Math.max(a.brief||0,b.brief||0);for(const k of ['g','s','z'])a.zak[k]=Math.max(a.zak[k]||0,b.zak?.[k]||0);a.klacht=Math.max(a.klacht||0,b.klacht||0);if(!a.nu)a.nu=b.nu;a.niveau??=b.niveau;a.maat={...b.maat,...a.maat};a.wacht={...b.wacht,...a.wacht};if(a.nu)delete a.wacht[a.nu.r];a.sinds=Math.min(a.sinds,b.sinds);return a;
}
const klaar=id=>S.geb[id]?.st==='klaar',/* De hele wereld is meteen open: je kiest zelf waar je heen gaat. */open=id=>!!geb(id);
const melding=t=>{document.querySelector('.rk-meld')?.remove();const d=document.createElement('p');d.className='rk-meld';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),5200)};
/* De knapzak: loep, schild en zandloper. Je krijgt ze door kisten te openen, bewoners te verslaan, races te winnen, aanwijzingen te vinden en gebieden te herstellen. */
const ZAK={g:['🔍','zk_g'],s:['🛡','zk_s'],z:['⏳','zk_z']},zakPlus=k=>{k||='gsz'[(S.zak.g+S.zak.s+S.zak.z+S.log.length)%3];S.zak[k]=Math.min(9,S.zak[k]+1);bewaar();setTimeout(()=>melding(T.zk_plus+' '+ZAK[k][0]+' '+T[ZAK[k][1]]),900)},zakWeg=k=>{if(!S.zak[k])return false;S.zak[k]--;bewaar();K.speel('juweel');return true},zakKnop=(id,k)=>S.zak[k]?'<button type="button" class="rk-knop rk-item" id="'+id+'" title="'+esc(T['zk_'+k+'d'])+'" aria-label="'+esc(T['zk_'+k])+' ('+S.zak[k]+')">'+ZAK[k][0]+'<b>'+S.zak[k]+'</b></button>':'';
function zakVenster(){const d=document.createElement('div');d.className='rk-venster';d.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+T.zk_t+'"><button type="button" class="rk-dicht-knop" aria-label="✕">✕</button><h2>🎒 '+T.zk_t+'</h2><ul class="rk-zak">'+['g','s','z'].map(k=>'<li class="'+(S.zak[k]?'':'op')+'"><span aria-hidden="true">'+ZAK[k][0]+'<b>'+S.zak[k]+'</b></span><div><strong>'+T['zk_'+k]+'</strong><small>'+T['zk_'+k+'d']+'</small></div></li>').join('')+'</ul></div>';document.body.append(d);d.onclick=e=>{if(e.target===d||e.target.closest('.rk-dicht-knop'))d.remove()};d.querySelector('button').focus()}
const schrijf=(k,x={})=>{S.log.push({k,t:Date.now(),...x});S.log=S.log.slice(-120)};
/* Eén opdracht afgerond. id = vaste naam van de stelling, dus twee keer dezelfde telt nooit dubbel. */
/* Op maat: wat je vlot zelf oplost, maakt het volgende iets moeilijker; hulp of fouten maken het iets lichter. Per soort puzzel, en een beetje over alles heen. Blijft op dit toestel. */
const stelBij=(k,d,min,max)=>{S.maat[k]=Math.round(Math.max(min,Math.min(max,(S.maat[k]||0)+d))*100)/100},sterkte=th=>Math.max(0,Math.min(3,(S.niveau??0)+(S.maat[th]||0)+(S.maat.alg||0)));
const turf=s=>dispatchEvent(new CustomEvent('schaak-tel',{detail:s}));
function opgelost(s,id,zelf){
 if(!Object.keys(S.kunde).length)turf('rijk_nieuw');turf('rijk_speel');
 S.rust=Math.min(9,S.rust+1);if(!RACE)S.zin=Math.min(9,S.zin+1);
 if(BANK.includes(s)){stelBij(s,zelf?.14:-.24,-1,1.4);stelBij('alg',zelf?.04:-.07,-.5,.6)}
 const k=S.kunde[s]??={z:[],a:[],t:0};k.t=Date.now();if(!k.a.includes(id))k.a.push(id);if(zelf&&!k.z.includes(id)){k.z.push(id);if(k.z.length===1)schrijf('eerst',{s})}k.z=k.z.slice(-400);k.a=k.a.slice(-400);
 bewaar();reliken();
}
let vers=[];
/* Relikwieën volgen uit de voortgang en worden maar één keer uitgereikt. */
function reliken(x=''){
 /* Uitleg die je niveau overslaat, telt mee zodra je dat gebied hebt afgerond: zo blijft elke relikwie haalbaar. */
 const over=k=>G.filter(g=>klaar(g.id)).flatMap(g=>g.st.filter(s=>s.s===k&&s.v&&!s.v.includes(S.niveau)).map(s=>taakId(g,s))).filter(i=>!S.kunde[k]?.z.includes(i)).length,haal=v=>v.s?(S.kunde[v.s]?.z.length||0)+over(v.s)>=v.n:v.g?klaar(v.g):v.d?!!S.geb[v.d]?.w:v.x===x&&!!x||v.x==='vijf'&&G.filter(g=>klaar(g.id)).length>=5||v.x==='alles'&&G.every(g=>klaar(g.id))||v.x==='rest'&&Object.keys(S.relik).length>=63&&!S.relik[64];
 D.relik.forEach(([,v],i)=>{if(!S.relik[i+1]&&haal(v)){S.relik[i+1]=Date.now();vers.push(i+1);schrijf('relik',{i:i+1})}});bewaar();
 if(vers.length&&!/loon/.test(S.nu?.f||''))relikToast();
}
const relikBeeld=(i,k='')=>'<span class="rk-relik '+k+'" style="background-image:url('+D.deel+'assets/rijk/relikwie'+(Math.floor((i-1)/16)+1)+'.webp);background-position:'+(i-1)%4*100/3+'% '+Math.floor((i-1)%16/4)*100/3+'%" aria-hidden="true"></span>';
let getoondeRelik=0;
function relikToast(){const i=vers.at(-1);if(getoondeRelik===i)return;getoondeRelik=i;setTimeout(()=>K.speel('relik'),700);const d=document.createElement('div');d.className='rk-toast';d.setAttribute('role','status');d.innerHTML=relikBeeld(i)+'<p><small>'+T.verdiend1+'</small><strong>'+esc(D.relik[i-1][0])+'</strong></p>';document.body.append(d);setTimeout(()=>d.remove(),4200)}
/* ================= BEELD ================= */
/* Wie praat, staat er ook zelf. '#05-3' is een bewoner of dier uit de wereld, '!kist' en '!spoor' zijn dingen. De Ridder praat enkel als coach en verteller. */
const bewoner=f=>{for(const k in D.level){const w=D.level[k].w.find(w=>w.f===f);if(w)return w}return null},DING={kist:['🗝️',()=>T.kist],blad:['📖',()=>T.bladen],spoor:['🔍',()=>T.mys],bord:['♟️',()=>T.vn_n]};
const naam=g=>g[0]==='#'?bewoner(g.slice(1))?.n||'':g[0]==='!'?DING[g.slice(1)][1]():g==='steen'?T.mys_steen[0].toUpperCase()+T.mys_steen.slice(1):g[0]==='@'?T['u'+g.at(-1)]:g==='ridder'?D.ridder:D.wie[g]?.n||'',mimiek={rust:0,trots:1,blij:2,denk:3,troost:4,luister:5};
/* De Ridder heeft 27 geschilderde uitdrukkingen; per stemming wisselt hij af, en bij dezelfde zin blijft hij hetzelfde kijken. */
const STEMMING={rust:[0,1,26],trots:[5,24,13],blij:[4,13,6,24],denk:[3,21,10,22],troost:[15,17,9],luister:[20,9,14],onderdeindruk:[16,6],schrik:[7,23],streng:[12,2,10],win:[18,6,4],hoffelijk:[19,1],opgelucht:[25,17],zorg:[11,8,23],gelijk:[17,13,3],uitleg:[1,2,9,26,21,20,13,22],goed:[18,24,6,16,5,4,19],hulp:[25,24,15,17,13],fout:[3,8,11,10,7,15,14,17]};
const zaai=t=>Math.abs([...String(t)].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)),ridder27=(m,t)=>{const l=STEMMING[m]||STEMMING.rust,n=l[zaai(t)%l.length];return '<span class="rk-ridder r27" style="background-image:url('+D.deel+'assets/rijk/ridder-27.webp);background-position:'+n%9*12.5+'% '+Math.floor(n/9)*50+'%"></span>'};
/* Het hof: per persoon negen gezichten. 0 rustig 1 lacht 2 schrikt 3 denkt 4 geërgerd 5 trots 6 sip 7 smeedt plannen 8 klapt. */
const HOF=['fabiaan','joris','machteld','roderik','anselmus','isabeau','liam','zwart'],HOFSTEM={'':[0],rust:[0],luister:[0,3],stoer:[5,7],trots:[5],blij:[1,8,5],goed:[1,8,5],hulp:[0,8],schrik:[2],denk:[3],streng:[4],fout:[3,6,4,2],uitleg:[0,5,3,1],troost:[6,0]},hof9=(g,m,t)=>{const l=HOFSTEM[m]||HOFSTEM[''],n=l[zaai(t)%l.length];return '<span class="rk-ridder hof9" style="background-image:url('+D.map+'hof-'+g+'.webp);background-position:'+n%3*50+'% '+Math.floor(n/3)*50+'%"></span>'};
const kop=(g,m='',t='')=>g[0]==='#'?'<span class="rk-persoon"><img src="'+D.deel+'assets/rijk/fig/'+fb(g.slice(1))+'.webp" alt=""></span>':g[0]==='!'?'<span class="rk-persoon ding" aria-hidden="true">'+DING[g.slice(1)][0]+'</span>':g==='steen'?'<img src="'+D.map+'gezicht-steen.webp" alt="">':g==='ridder'&&!D.coach?ridder27(m,t):HOF.includes(g)?hof9(g,m,t):g[0]==='@'?'<img src="'+D.deel+'assets/rijk/fig/g'+g.slice(1)+'.webp" alt="">':g==='ridder'?(m in mimiek||!m?'<span class="rk-ridder" style="background-position:'+(mimiek[m]||0)%3*50+'% '+(mimiek[m]>2?100:0)+'%"></span>':(p=>'<span class="rk-ridder hoek" style="background-position:'+p[0]*50+'% '+p[1]*50+'%"></span>')({onderdeindruk:[0,0],schrik:[2,0],streng:[0,1],win:[1,1],hoffelijk:[2,1],opgelucht:[0,2],zorg:[1,2],gelijk:[2,2]}[m]||[1,0])):'<img src="'+D.map+'gezicht-'+g+'.webp" alt="">';
/* De coach kijkt niet altijd hetzelfde: per opdracht en per poging een passend gezicht. */
const GEZICHT={uitleg:['rust','luister','trots','hoffelijk','gelijk','streng','blij'],goed:['win','blij','trots','onderdeindruk','hoffelijk'],hulp:['opgelucht','troost','gelijk','blij'],fout:['denk','zorg','streng','luister','schrik','troost']},gezicht=(soort,id,n=0)=>{if(!D.coach)return soort;const l=GEZICHT[soort];return l[(Math.abs([...id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7))+n)%l.length]};
/* Wie op de startpagina voor de kindversie koos, krijgt overal één korte zin in plaats van een hele uitleg. */
const KIND=(()=>{try{return localStorage.getItem('schaak-kind')==='1'}catch{return false}})(),kort=t=>{if(!KIND||!t)return t;const z=String(t).match(/[^.!?。！？।]+[.!?。！？।…”’»]*\s*/g)||[t];let u=z[0];if(u.trim().length<14&&z[1])u+=z[1];return u.trim()};if(KIND)document.documentElement.classList.add('kindrijk');
const praat=(g,m,t0,k='')=>{const t=kort(t0);return praat_(g,m,t,k)},praat_=(g,m,t,k='')=>'<div class="rk-praat '+k+'"><div class="rk-kop">'+kop(g,m,t)+'</div><div class="rk-woord"><strong>'+esc(naam(g))+'</strong><p id="rkZeg">'+esc(t)+'</p></div></div>';
let achter='';
/* De oude decors van de gebieden waren te klein om scherp te zijn: daar staat nu het geschilderde landschap van het gebied. */
const RUIM={hof:'castle',dorp:'pawnlands',poort:'rookfort',woud:'knightwood',tempel:'bishop-temple',paleis:'queens-court',berg:'dragon-mountain',moeras:'marsh',uitkijk:'kings-valley',zwart:'black-tower'};
function decor(b){if(b===achter)return;achter=b;document.body.dataset.decor=b;const d=$('#rkDecor'),i=document.createElement('i');i.style.backgroundImage='url('+(b==='intro'&&D.coach?'./assets/rijk-intro':D.map+(RUIM[b]?'film/wijd-'+RUIM[b]:b))+'.webp)';d.append(i);while(d.children.length>2)d.firstChild.remove();if(!stil())i.animate([{opacity:0},{opacity:1}],{duration:500})}
const feest=()=>{K.speel('win');if(stil())return;const d=document.createElement('div');d.className='rk-feest';d.setAttribute('aria-hidden','true');for(let i=0;i<60;i++){const c=document.createElement('i');c.style.cssText='left:'+Math.random()*100+'%;background:'+een(['#efbd59','#fff3d0','#7fb2ff','#c8332e','#8be0ab'])+';animation-delay:'+Math.random()*.7+'s;animation-duration:'+(1.8+Math.random()*1.4)+'s';d.append(c)}document.body.append(d);setTimeout(()=>d.remove(),4200)};
/* Op een telefoon past elke opdracht zonder scrollen: wat te hoog is, gaat van het bord af (nooit kleiner dan 230 px). */
/* Binnen één spel staat het bord vast: zelfde plaats, zelfde maat. Komt er tekst bij, dan maakt de tekst zich kleiner, niet het bord. */
let vast={};const passen=()=>{const q=el.querySelector('.rk-spel');if(!q||q.classList.contains('sp-land'))return;const w=q.querySelector('.rk-praat .rk-woord'),kd=q.querySelector('.rk-kader');
 q.classList.remove('pk1','pk2','pk3','kk1','kk2','kk3');if(w)w.style.minHeight='';if(kd)kd.style.maxHeight='';const bk=q.querySelector('.rk-bord');if(bk)bk.style.marginTop='';
 const b=q.querySelector('.rk-bord .pz-bord');if(!b||innerWidth>820||innerWidth>innerHeight)return pasMaat(q);
 const maat=()=>b.getBoundingClientRect(),hoog=()=>maat().top+scrollY,over=()=>document.documentElement.scrollHeight-document.documentElement.clientHeight;
 const k=[location.hash,innerWidth,innerHeight,q.className.replace(/ ?krap/,''),b.className,q.querySelector('.rk-meter,.rk-spelnaam')?.textContent.replace(/[\d/]+/g,'')].join('|');
 if(vast.k!==k){pasMaat(q);vast={k,t:hoog(),n:maat().width,krap:q.classList.contains('krap')};return}
 q.classList.toggle('krap',vast.krap);q.style.setProperty('--b',vast.n+'px');const d=vast.n-maat().width;if(Math.abs(d)>.5)q.style.setProperty('--b',vast.n+d+'px');
 for(const c of ['pk1','pk2','pk3'])if(hoog()>vast.t+1){q.classList.remove('pk1','pk2');q.classList.add(c)}
 const lucht=vast.t-hoog();if(lucht>.5){if(w)w.style.minHeight=w.getBoundingClientRect().height+lucht+'px';const r=vast.t-hoog();if(r>.5&&bk)bk.style.marginTop=r+'px'}
 for(const c of ['kk1','kk2','kk3'])if(over()>0)q.classList.add(c);
 const te=over();if(te>0&&kd){const h=kd.getBoundingClientRect().height-te;if(h>72)kd.style.maxHeight=h+'px'}};
const pasMaat=q=>{q.style.removeProperty('--b');q.classList.remove('krap');if(innerWidth>820||innerWidth>innerHeight)return;const b=q.querySelector('.rk-bord .pz-bord,.rk-bord');if(!b)return;const te=document.documentElement.scrollHeight-document.documentElement.clientHeight;if(te<=0)return;const zet=(t,m)=>q.style.setProperty('--b',Math.max(m,Math.floor(b.getBoundingClientRect().width-t-1))+'px'),over=()=>document.documentElement.scrollHeight-document.documentElement.clientHeight;zet(te,230);if(over()>0){q.classList.add('krap');const k=[...q.querySelectorAll('.kolom .rk-knop')];if(k.length>2&&k.every(x=>x.textContent.length<9))k[0].parentNode.classList.add('naast');q.style.removeProperty('--b');const n=over();if(n>0)zet(n,205)}};
new MutationObserver(passen).observe(el,{childList:true,subtree:true});addEventListener('resize',passen);/* volledig scherm aan of uit: de knop bij het bordje verhuist mee */let infoWeer=null,infoK;addEventListener('resize',()=>{clearTimeout(infoK);infoK=setTimeout(()=>infoWeer?.(),180)});document.fonts?.ready.then(passen);
/* ================= BORD ================= */
const stuk=c=>'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>';
function bord(s,{kant='w',kies=null,doel=[],laatst=[],goed=[],tip=[],merk=[],gedaan=[]}={}){
 const sch=inCheck(s)?s.b.indexOf(s.c==='w'?'K':'k'):-1;
 return '<div class="pz-bord" role="group">'+[...Array(64).keys()].map(k=>{const i=kant==='w'?k:63-k,c=s.b[i];return '<button type="button" data-i="'+i+'" class="'+((i%8+(i>>3))%2?'d':'l')+(kies===i?' k':'')+(doel.includes(i)?' p'+(c?' slag':''):'')+(laatst.includes(i)?' z':'')+(goed.includes(i)?' g':'')+(tip.includes(i)?' t':'')+(merk.includes(i)?' lamp':'')+(gedaan.includes(i)?' lamp aan':'')+(sch===i?' s':'')+'" aria-label="'+sq(i)+(c?' '+D.stuk[c.toUpperCase()]+' '+(c<'a'?D.wit:D.zwart):'')+'">'+(c?stuk(c):'')+(k%8===0?'<i class="r">'+(8-(i>>3))+'</i>':'')+(k>55?'<i class="f">'+'abcdefgh'[i%8]+'</i>':'')+'</button>'}).join('')+'</div>';
}
/* Jouw stuk op het bord ben jij zelf: je held staat op het veld, met het schaakstuk als duidelijk schild ernaast. Bij een zet loopt hij er echt heen. */
function mannetje(naar,van=null,ms=0,boog=0){
 const vak=i=>el.querySelector('.pz-bord [data-i="'+i+'"]'),b=vak(naar),g=b?.querySelector('svg.w,svg.b');if(!g)return;const a=van===null||van===naar?null:vak(van),h=document.createElement('span'),loopt=/^h-/.test(S.held);
 h.className='pb-held'+(loopt?'':' stil');h.setAttribute('aria-hidden','true');h.style.backgroundImage='url('+(loopt?D.deel+'assets/rijk/loop-'+S.held+'.webp':heldBeeld(S.held))+')';b.classList.add('metheld');g.before(h);
 let dx=0,dy=0;if(a){const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();dx=x.left-y.left;dy=x.top-y.top}
 const rij=(dy>1?8:0)+(dx>1?4:0),pos=n=>(rij+n)%8/7*100+'% '+(rij+n>7?100:0)+'%';if(loopt)h.style.backgroundPosition=pos(1);if(!a||stil())return;
 const stap=boog?[{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate('+dx/2+'px,'+(dy/2-boog)+'px) scale(1.12)',offset:.5},{transform:'none'}]:[{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],o={duration:ms,easing:'ease-in-out'};
 b.style.zIndex=6;h.animate(stap,o).onfinish=()=>b.style.zIndex='';g.animate(stap,o);
 if(loopt){const t=setInterval(()=>{if(!h.isConnected)clearInterval(t);else h.style.backgroundPosition=pos(k++%4)},85);let k=0;setTimeout(()=>{clearInterval(t);h.style.backgroundPosition=pos(1)},ms)}else h.animate([{marginTop:0},{marginTop:'-5%'},{marginTop:0}],{duration:170,iterations:Math.ceil(ms/170)});
}
/* Het stuk loopt van het oude naar het nieuwe veld. */
function glij(van,naar){K.speel(slag===2?'schaak':slag?'slag':'zet');slag=0;if(ikzet){ikzet=0;return mannetje(naar,van,Math.min(620,300+Math.hypot(van%8-naar%8,(van>>3)-(naar>>3))*70))}if(stil())return;const a=el.querySelector('.pz-bord [data-i="'+van+'"]'),b=el.querySelector('.pz-bord [data-i="'+naar+'"]'),s=b?.querySelector('svg');if(!a||!s)return;const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();b.style.zIndex=3;s.animate([{transform:'translate('+(x.left-y.left)+'px,'+(x.top-y.top)+'px)'},{transform:'none'}],{duration:210,easing:'ease-out'}).onfinish=()=>b.style.zIndex=''}
let ikzet=0;
/* Slaat een zet iets, dan komen de stukken even tot leven. */
const vecht=(s,m)=>{const wat=s.b[m.t]||(m.ep?s.c==='w'?'p':'P':'');if(wat)gevecht({pad:D.map+'duel/',wie:s.b[m.f],wat,bord:el.querySelector('.rk-bord .pz-bord'),zeg:()=>K.speel('bons')})};
/* Schaakmagie: toont na een goede zet wat die zet eigenlijk doet. Geen tekst, enkel licht: vork, penning, spies of mat. */
const RICHTING={N:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],B:[[1,1],[1,-1],[-1,1],[-1,-1]],R:[[1,0],[-1,0],[0,1],[0,-1]]};
export function patroon(s,t){
 const p=s.b[t];if(!p)return null;const w=type(p),ik=color(p),vijand=i=>s.b[i]&&color(s.b[i])!==ik,K=s.b.indexOf(ik==='w'?'k':'K'),in_=(x,y)=>x>=0&&y>=0&&x<8&&y<8;
 if(!legal(s).length&&inCheck(s))return {soort:'mat',van:t,naar:[K]};
 const raakt=[],lijn=[],r=w==='P'?[[1,ik==='w'?-1:1],[-1,ik==='w'?-1:1]]:w==='N'?RICHTING.N:w==='B'?RICHTING.B:w==='R'?RICHTING.R:[...RICHTING.B,...RICHTING.R];
 for(const [dx,dy] of r){let x=t%8+dx,y=(t>>3)+dy,eerste=-1;while(in_(x,y)){const i=y*8+x;if(s.b[i]){if(eerste<0){if(!vijand(i))break;raakt.push(i);eerste=i;if(/[PNK]/.test(w))break}else{if(vijand(i)&&/[KQ]/.test(type(s.b[i]))||vijand(i)&&type(s.b[eerste])==='K')lijn.push([eerste,i]);break}}if(/[PNK]/.test(w))break;x+=dx;y+=dy}}
 const zwaar=raakt.filter(i=>/[KQRBN]/.test(type(s.b[i])));if(lijn.length)return {soort:'lijn',van:t,naar:lijn[0]};if(zwaar.length>1)return {soort:'vork',van:t,naar:zwaar.sort((a,b)=>(type(s.b[b])==='K')-(type(s.b[a])==='K')||WAARDE[type(s.b[b])]-WAARDE[type(s.b[a])]).slice(0,3)};return null;
}
function magie(s,t,kant){
 const m=patroon(s,t),b=el.querySelector('.pz-bord');if(!m||!b)return;const pt=i=>{const k=kant==='w'?i:63-i;return [k%8*100+50,(k>>3)*100+50]},[x,y]=pt(m.van);let o='';
 if(m.soort==='mat'){const [a,c]=pt(m.naar[0]);o='<circle class="ring" cx="'+a+'" cy="'+c+'" r="58"/><circle class="ring b" cx="'+a+'" cy="'+c+'" r="58"/><path class="straal" d="M'+x+' '+y+'L'+a+' '+c+'"/>'}
 else if(m.soort==='lijn'){const [a,c]=pt(m.naar[1]);o='<path class="straal goud" d="M'+x+' '+y+'L'+a+' '+c+'"/>'+m.naar.map(i=>{const [a,c]=pt(i);return '<circle class="stip" cx="'+a+'" cy="'+c+'" r="44"/>'}).join('')}
 else o=m.naar.map(i=>{const [a,c]=pt(i);return '<path class="straal" d="M'+x+' '+y+'L'+a+' '+c+'"/><circle class="stip" cx="'+a+'" cy="'+c+'" r="44"/>'}).join('');
 b.insertAdjacentHTML('beforeend','<svg class="rk-magie" data-soort="'+m.soort+'" viewBox="0 0 800 800" aria-hidden="true">'+o+'</svg>');
}
const promoKeuze=(p,ms,f)=>{const d=document.createElement('div');d.className='rk-venster';d.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+T.promo+'"><h2>'+T.promo+'</h2><div class="rk-promo">'+ms.map((m,i)=>'<button type="button" data-p="'+i+'" aria-label="'+D.stuk[m.p]+'">'+stuk(p.c==='w'?m.p:m.p.toLowerCase())+'</button>').join('')+'</div></div>';document.body.append(d);const weg=()=>d.remove();d.onclick=e=>{const b=e.target.closest('[data-p]');if(b){weg();f(ms[+b.dataset.p])}else if(e.target===d)weg()};d.querySelector('button').focus()};
/* ================= SCHERMEN ================= */
let ronde=0,motor=null,sleepAan=false;const na=(f,ms)=>{const r=ronde;setTimeout(()=>{if(r===ronde)f()},ms)};
const wis=()=>{ronde++;document.querySelectorAll('.rk-venster').forEach(x=>x.remove())};
function balk(nu){if(/^(kroniek|relikwieen|vrienden|bord)$/.test(nu))nu='kasteel';$('#rkMenu').innerHTML=[['kaart','🗺',T.kaart],['mysterie','🔍',T.mys],['kasteel',D.thema?'👑':'🏰',T.kasteel],['dossier',D.thema?'📖':'🛡',T.dossier]].map(([h,i,t])=>'<a href="#'+h+'"'+(nu===h?' aria-current="page"':'')+'><span aria-hidden="true">'+i+'</span><b>'+t+'</b></a>').join('')}
/* Altijd één stap terug: van een opgave naar het gebied, van het gebied naar de kaart. Je vordering blijft staan. */
const terugNaar=h=>({verhaal:()=>S.loop&&S.nu?'wereld/'+S.nu.r:'kaart',kist:()=>S.loop?'wereld/'+h[1]:'kaart',dier:()=>'wereld/'+h[1],hulp:()=>'wereld/'+h[1],race:()=>'wereld/'+h[1],uitdaging:()=>'wereld/'+h[1],proef:()=>'wereld/'+h[1],vondst:()=>'wereld/'+h[1],vrienden:()=>'kasteel',trap:()=>S.plek?.r==='castle-tower'&&open(S.plek.r)?'wereld/'+S.plek.r:'kasteel',wereld:()=>geb(h[1])?.kamer?'wereld/'+geb(h[1]).kamer:'kaart',opdrachten:()=>'kaart',bord:()=>h[1]?'bord':'kasteel',kroniek:()=>'kasteel',relikwieen:()=>'kasteel',zaakpuzzel:()=>'mysterie',mysterie:()=>h[1]?'mysterie':'kaart',oefen:()=>'dossier'}[h[0]]||(()=>h[0]&&h[0]!=='kaart'?'kaart':''))();
let terugDoel='kaart';
/* Elk onderdeel klinkt anders: reismuziek op de kaart, trommels bij de race, sluipen op het levende bord, stille natuur bij een opdracht. */
/* Eén knop voor muziek en geluid samen, in de films. */
const klankKnop=()=>{const uit=K.muziekAan();for(const [w,a] of [['muziek',K.muziekAan()],['geluid',K.aan()]])if(a===uit)K.wissel(w)};
const LIED=n=>D.deel+'assets/rijk/film/'+n+'.mp3';
function klankbeeld(h){const s=h[0]||'kaart',r=geb(h[1])?.id||S.nu?.r||'castle';
 if(S.niveau===null)return K.muziek('');if(s==='kaart'||s==='wereld'){if(s==='kaart')K.sfeer('');return K.muziek(LIED('kaart'+(D.thema?'-mahal':'')),s==='kaart'?.3:.16)}
 if(s==='race'){K.sfeer('');return K.muziek(LIED('race'),.3)}if(s==='verhaal'&&/^(duel|tip|ontmoeting|draak)$/.test(S.nu?.f||'')||s==='bord'&&h[1]==='draak'){K.sfeer('');return K.muziek(LIED('duel'),.3)}
 K.muziek('');K.sfeer(s==='bord'?h[1]?'sluip':'zaal':s==='mysterie'?'geheim':/^(verhaal|hulp|dier|kist|uitdaging|proef)$/.test(s)?r+'~':'zaal')}
function toon(){
 stopRace();
 wis();const h=location.hash.slice(1).split('/');document.body.dataset.scherm=h[0]||'kaart';
 if(S.niveau===null&&h[0]!=='dossier'){WERELD?.slaap();$('#rkHud').hidden=true;return aankomst()}
 const w=terugDoel=terugNaar(h),q=$('#rkTerug');q.hidden=!w;q.href='#'+(w||'kaart');document.body.classList.toggle('terug',!!w);klankbeeld(h);
 WERELD?.slaap();$('#rkHud').hidden=h[0]!=='wereld';
 ({verhaal,wereld,kist,dier:dierRaadsel,hulp,race,uitdaging,vrienden,mysterie,bord:bordKeuze,kasteel,kroniek,relikwieen,dossier,oefen,opdrachten,zaakpuzzel,trap,proef,vondst}[h[0]]||kaart)(h[1],h[2]);balk(/^(verhaal|oefen|wereld|kist|dier|hulp|race|uitdaging|vrienden|bord|trap|proef|vondst)$/.test(h[0])?'':h[0]||'kaart');
}
const ga=h=>{if(location.hash==='#'+h)toon();else location.hash=h};
/* ---- aankomst ---- */
let filmGezien=0;
function aankomst(){K.muziek('');
 if(!filmGezien&&!stil()&&!S.log.length){filmGezien=1;setTimeout(()=>import('./rijk-wereld.mjs?v=d73b6df0').then(m=>m.alvast(D.map,D.deel,'castle')).catch(()=>{}),5000);document.body.dataset.scherm='aankomst';decor('intro');$('#rkMenu').innerHTML='';el.innerHTML='';film({D,T,groot:volKan?()=>volledig():null,titel:D.titel,geluid:K.muziekAan,klank:klankKnop,zeg:K.speel,vol:()=>volledig(1)}).then(()=>{if(S.niveau===null)aankomst()});return}
 document.body.dataset.scherm='aankomst';decor('intro');$('#rkMenu').innerHTML='';
 el.innerHTML='<div class="rk-aankomst"><h1>'+D.titel+'</h1><p class="rk-lood">'+T.lood+'</p><div class="rk-kader"><strong>'+esc(D.ridder)+'</strong><p>'+esc(D.vraag)+'</p><div class="rk-rij kolom">'+D.antw.map((x,i)=>KN('n'+i,x,'')).join('')+'</div><p id="rkAntw" role="status"></p></div></div>';
 D.antw.forEach((_,i)=>$('#n'+i).onclick=()=>{S.niveau=i;schrijf('begin');bewaar();el.querySelector('.rk-rij').innerHTML='';$('#rkAntw').textContent=D.reactie[i];const b=document.createElement('div');b.className='rk-rij';b.innerHTML='<strong class="rk-wie">'+T.wie+'</strong>'+'<div class="rk-helden">'+helden()+'</div>';el.querySelector('.rk-kader').append(b);b.querySelectorAll('[data-held]').forEach(x=>x.onclick=()=>{S.held=x.dataset.held;vertrek('castle')});b.querySelector('.rk-held').focus()});
}
/* ---- de spiegel ---- Kijkt enkel naar wat echt gebeurde: minstens drie verschillende opgaven van één soort. Hoogstens één voorstel, met de reden erbij.
   Weigeren mag altijd; hetzelfde voorstel komt pas terug na drie nieuwe opgaven van die soort. Zakken of opschuiven gebeurt nooit vanzelf. */
const ZWAARDER={vision:'defense',defense:'fork',fork:'tactic',pin:'tactic',mate:'mate2',endgame:'mate2'};
export function voorstel(kunde,nee={}){
 const l=Object.entries(kunde).filter(([k,x])=>k in ZWAARDER&&x.a.length>=3&&x.a.length>=(nee[k]||0)).map(([k,x])=>({k,a:x.a.length,z:x.z.length,t:x.t,q:x.z.length/x.a.length}));
 const zwak=l.filter(x=>x.q<.8).sort((a,b)=>a.q-b.q||b.t-a.t)[0];if(zwak)return {soort:'oef',k:zwak.k,naar:zwak.k,z:zwak.z,h:zwak.a-zwak.z};
 const sterk=l.filter(x=>(kunde[ZWAARDER[x.k]]?.a.length||0)<3).sort((a,b)=>b.t-a.t)[0];return sterk?{soort:'uit',k:sterk.k,naar:ZWAARDER[sterk.k],z:sterk.z,h:sterk.a-sterk.z}:null;
}
function spiegel(){
 const v=klaar('castle')?voorstel(S.kunde,S.nee):null,d=$('#rkSpiegel');if(!d)return;if(!v){d.remove();return}const groot=k=>esc(D.kunde[k][0].toUpperCase()+D.kunde[k].slice(1));
 d.innerHTML='<div class="rk-infokop">'+kop('ridder',v.soort==='uit'?'trots':'denk')+'<div><small>'+T.sp_t+'</small><h2>'+groot(v.k)+(v.naar!==v.k?' → '+groot(v.naar):'')+'</h2><p>'+T['sp_'+v.soort]+'</p><p class="rk-klein">'+groot(v.k)+': '+T.zelfst.replace(/\bN\b/,v.z).replace(/\bH\b/,v.h)+'</p></div></div><div class="rk-rij">'+KN('spN',T.sp_nee,'stil')+KN('spJ',T.oefen,'hoofd')+'</div>';
 $('#spJ').onclick=()=>ga('oefen/'+v.naar);$('#spN').onclick=()=>{S.nee[v.k]=S.kunde[v.k].a.length+3;bewaar();d.remove()};
}
/* ---- kaart ---- */

/* Moeilijkheid van 1 tot 5: vijf stipjes in het naamplaatje. */
const pips=g=>{const n=[1,1,2,2,3,3,4,3,4,5][G.indexOf(g)];return '<span class="rk-pips" role="img" aria-label="'+n+'/5">'+[1,2,3,4,5].map(i=>'<i'+(i<=n?' class="a"':'')+'></i>').join('')+'</span>'};
/* Volledig scherm mag enkel na een klik. De startknop zet het aan; wie het zelf verlaat, wordt er niet meer mee lastiggevallen. */
const VS=document.documentElement,volKan=!!(VS.requestFullscreen||VS.webkitRequestFullscreen),isVol=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function volledig(auto=0){
 try{if(!volKan||auto&&(isVol()||localStorage.getItem('schaak-vol')==='off'))return;if(isVol())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{if(!auto)localStorage.setItem('schaak-vol','on');(VS.requestFullscreen||VS.webkitRequestFullscreen).call(VS)?.catch?.(()=>{})}}catch{}
}
for(const e of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{const v=isVol(),b=$('#rkVol');if(b)b.setAttribute('aria-pressed',String(v));if(v)$('#rkVolvraag')?.remove();else setTimeout(()=>{/* wie naar een andere pagina gaat, verlaat het grote scherm niet zelf */if(!isVol()&&!document.hidden)try{localStorage.setItem('schaak-vol','off')}catch{}},400)});
/* Op de kaart stellen we het grote scherm voor: één keer per bezoek, en na twee keer 'nu niet' nooit meer. */
function volVoorstel(){
 let nee=0;try{nee=+localStorage.getItem('rijk-vol-nee')||0;if(sessionStorage.getItem('rijk-vol'))return}catch{}
 if(!volKan||innerWidth<821||isVol()||nee>1||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches)return;
 const r=ronde;setTimeout(()=>{if(r!==ronde||isVol()||reist||$('#rkVolvraag')||document.body.dataset.scherm!=='kaart')return;try{sessionStorage.setItem('rijk-vol','1')}catch{}
  const o=document.createElement('div');o.id='rkVolvraag';o.innerHTML=KN('vvJa','⛶ '+T.vol,'hoofd')+KN('vvNee',T.rc_nee);document.body.append(o);
  $('#vvJa').onclick=()=>{o.remove();volledig()};$('#vvNee').onclick=()=>{o.remove();try{localStorage.setItem('rijk-vol-nee',nee+1)}catch{}}},1500)}
addEventListener('hashchange',()=>$('#rkVolvraag')?.remove());
/* Wie terugkomt, krijgt eerst het titelscherm: één keer per bezoek. */
/* Twee uitgaven van hetzelfde spel: je kiest zelf in welke wereld je speelt. */
const wereldkeuze=()=>{const m=!!D.thema,k=(n,b,nu,u)=>{const i='<img src="'+D.deel+'assets/rijk/wereld-'+b+'.webp" width="52" height="52" alt=""><b>'+n+'</b>';return nu?'<span class="nu" aria-current="true">'+i+'</span>':'<a href="'+u+'" title="'+T.kies_wereld+'">'+i+'</a>'},a=k('Chesselot','chesselot',!m,'https://chesselot.com/realm.html#kaart'),z=k('Chess Mahal','mahal',m,'https://chessmahal.com/realm.html#kaart');return '<nav class="rk-werelden" aria-label="'+T.kies_wereld+'"><small>'+T.kies_wereld+'</small><div>'+a+z+'</div></nav>'};
function titelscherm(){
 try{if(stil()||!S.log.length||sessionStorage.getItem('rijk-titel'))return Promise.resolve();sessionStorage.setItem('rijk-titel','1')}catch{return Promise.resolve()}
 return film({D,T,groot:volKan?()=>volledig():null,titel:D.titel,geluid:K.muziekAan,klank:klankKnop,zeg:K.speel,verder:T.balk3,vol:()=>volledig(1),bij:()=>K.muziek('')}).then(()=>klankbeeld(location.hash.slice(1).split('/')));
}
/* De geschilderde wegen op de kaart, bocht per bocht nagetekend (in procenten van de kaart). Waar twee lijnen hetzelfde punt delen, is er een kruispunt. */
const WEGEN='25.6,28.6 28,28.9 31,28.1 34,27.7 37,28|37,28 39.3,27.3 40.3,25.5 41.3,23.8 43.6,21.8 46,20.5 48.5,20.5 51.5,21.3 55,21 57.5,21.8 60,23.3 63,24.3 66.6,23.2 68.5,21.6 70,20.6 71.6,20.1|37,28 38.8,29.5 38.7,32 39.5,34 41.2,36 41.8,38 42.3,40 43.6,41.4 43.8,43.2|43.8,43.2 41.5,44.2 38.5,44.9 36,46 34.6,48.5 33.6,51.5 30.4,54|43.8,43.2 45.4,45 47.3,46 48.8,48 50.5,49.5 51.3,51.2|51.3,51.2 53.3,52.3 55.5,53.7 58.5,54.7 60.8,55.8 62.3,57.8 62.6,60 61.6,62.3 62.2,64.5 64,66.3 65.9,67.9 67.3,69.6 70,71 73,72.2 74.8,74.2 75,76|51.3,51.2 53.2,49.9 55.5,48.2 58.2,47 60.8,47 63.5,47.8 66,47.2 68,45.6 70,43.9 72.6,44.6|75,76 73.5,77.8 70.5,78.4 67.5,79.1 64,79.8 60,79.7 56,80.5 52,81.4 49,81.4 47,80.3 45,78.6 43.3,77.9 41.6,77.8 39.5,76.5|75,76 77,76.3 78.6,77.6 79.4,79.4'.split('|').flatMap(l=>{const p=l.split(' ');return p.slice(1).map((b,i)=>[p[i],b])});
/* De naam staat onder het gebouw, niet erop: eerst de wereld, dan pas het bordje. */
const BORD={castle:[17,26.6],pawnlands:[35.5,25.6],rookfort:[22.6,55.4],knightwood:[34.6,77],'bishop-temple':[56,82.6],'queens-court':[81,47.6],'dragon-mountain':[76.5,67],marsh:[54.5,45.6],'kings-valley':[78,12.6],'black-tower':[87.6,84]},bordje=g=>BORD[g.id]||[g.x,g.y];
/* Waar je reiziger staat: op de weg, vlak bij de ingang van het gebied. */
const STAAT={castle:[25.6,28.6],pawnlands:[43.6,21.8],rookfort:[30.4,54],knightwood:[41.6,77.8],'bishop-temple':[64,79.8],'queens-court':[72.6,44.6],'dragon-mountain':[67.3,69.6],marsh:[45.4,45],'kings-valley':[71.6,20.1],'black-tower':[79.4,79.4]},staat=id=>STAAT[id]||[geb(id).x,geb(id).y];
const wegpunt=k=>STAAT[k]||k.split(',').map(Number),afst=(a,b)=>{const p=wegpunt(a),q=wegpunt(b);return Math.hypot((p[0]-q[0])*1.78,p[1]-q[1])};
export function reisweg(van,naar){van=staat(van).join();naar=staat(naar).join();const d={[van]:0},uit={},klaar=new Set();for(;;){const n=Object.keys(d).filter(k=>!klaar.has(k)).sort((a,b)=>d[a]-d[b])[0];if(!n||n===naar)break;klaar.add(n);for(const [a,b] of WEGEN){const z=a===n?b:b===n?a:null;if(!z)continue;const l=d[n]+afst(n,z);if(!(d[z]<=l)){d[z]=l;uit[z]=n}}}const l=[naar];while(l[0]!==van&&uit[l[0]])l.unshift(uit[l[0]]);return l[0]===van?l:[van,naar]}
let reist=0;
function reis(naar,dan){
 const p=$('#rkPion'),w=$('.rk-wereld'),l=reisweg(S.hier,naar),P=l.map(wegpunt),len=l.slice(1).map((k,i)=>afst(l[i],k)),som=len.reduce((a,b)=>a+b,0)||1,duur=Math.max(900,Math.min(4200,som*44)),r=ronde;reist=1;{const k=$('.rk-kijk');if(k&&k.scrollWidth>k.clientWidth+4&&!stil()){const volg=()=>{if(!reist||!k.isConnected)return;const q=p.getBoundingClientRect(),z=k.getBoundingClientRect();k.scrollLeft+=(q.left+q.width/2-z.left-z.width/2)*.12;requestAnimationFrame(volg)};requestAnimationFrame(volg)}}S.hier=naar;S.plek=null;bewaar();
 const af=()=>{reist=0;p.classList.remove('reist');if(r===ronde)dan()},eind=P.at(-1);p.style.left=eind[0]+'%';p.style.top=eind[1]+'%';if(stil())return af();
 p.classList.add('reist');w.querySelector('.rk-spoorlijn')?.remove();w.insertAdjacentHTML('beforeend','<svg class="rk-spoorlijn" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+P.map(x=>x.join()).join(' ')+'"/></svg>');
 let o=0;p.animate(P.map((x,i)=>{const k={left:x[0]+'%',top:x[1]+'%',offset:Math.min(1,o/som)};o+=len[i]||0;return k}),{duration:duur,easing:'linear'}).onfinish=()=>{w.querySelector('.rk-spoorlijn')?.remove();K.speel('poort');af()};
 const kar=p.querySelector('.rk-kar'),rijder=kar.querySelector('.rk-span');let n=0;const t=setInterval(()=>{if(!reist||!p.isConnected){clearInterval(t);rijder.style.backgroundPosition='0 0';return}n=(n+1)%8;rijder.style.backgroundPosition=n%4/3*100+'% '+(n>3?100:0)+'%';if(n%4===0)K.speel('stap');const q=plek();ver=kant>0?Math.max(ver,q):Math.min(ver,q);if((ver-q)*kant>4)draai(-kant,q)},85);
 /* De plek op de kaart telt, niet die op het scherm: de kaart schuift zelf mee. Omdraaien gebeurt pas na een echt stuk de andere kant op. */
 const plek=()=>{const a=p.getBoundingClientRect(),b=w.getBoundingClientRect();return (a.left-b.left)/b.width*100},draai=(k,q)=>{kant=k;ver=q;kar.style.transform=k<0?'scaleX(-1)':'none'};let kant=1,ver=0;draai(((P.find(x=>Math.abs(x[0]-P[0][0])>4)||eind)[0]-P[0][0])<0?-1:1,0);ver=plek();
}
function kaart(wil){
 titelscherm().then(volVoorstel);S.hier||=S.nu?.r||S.plek?.r||G.filter(g=>klaar(g.id)).at(-1)?.id||'castle';reist=0;
 decor('kaart');const nu=S.nu?.r||G.find(g=>!klaar(g.id))?.id||G.at(-1).id,g=geb(nu),ik=geb(S.hier),st=x=>klaar(x.id)?'klaar':S.nu?.r===x.id||S.geb[x.id]?'bezig':open(x.id)?'open':'dicht',alles=G.every(x=>klaar(x.id)),raad=G.find(g=>!klaar(g.id))?.id;
 el.innerHTML='<div class="rk-kaart"><h1 class="rk-weg">'+T.kaart+'</h1><div class="rk-kijk"><i class="rk-zee" aria-hidden="true" style="background-image:url('+D.map+'kaart-breed.webp)"></i><div class="rk-wereld"><img src="'+D.map+'kaart.webp" width="1672" height="941" alt="'+T.kaartalt+'"><button type="button" class="rk-introknop" id="mIntro" title="'+T.i_weer+'" aria-label="'+T.i_weer+'">🎬</button><span class="rk-wolk a" aria-hidden="true"></span><span class="rk-wolk b" aria-hidden="true"></span>'
  +G.filter(x=>!klaar(x.id)).map(x=>'<span class="rk-steenvlek" aria-hidden="true" style="left:'+x.x+'%;top:'+x.y+'%"></span>').join('')
  +G.map(x=>'<button type="button" class="rk-plek '+st(x)+(x.id===nu?' nu':'')+(x.id===raad&&S.nu?.r!==x.id?' raad':'')+'" data-g="'+x.id+'" style="left:'+bordje(x)[0]+'%;top:'+bordje(x)[1]+'%"><span class="rk-punt" aria-hidden="true">'+(st(x)==='open'?G.indexOf(x)+1:{klaar:'✓',bezig:'⚔'}[st(x)])+'</span><b>'+esc(x.n)+pips(x)+'</b><small class="rk-weg">'+T[st(x)]+'</small></button>').join('')+'<span class="rk-pion" id="rkPion" aria-hidden="true" style="left:'+staat(ik.id)[0]+'%;top:'+staat(ik.id)[1]+'%"><i class="rk-staat'+(/^h-/.test(S.held)?'" style="background-image:url('+D.deel+'assets/rijk/loop-'+S.held+'.webp)':' kop" style="background-image:url('+heldBeeld(S.held)+')')+'"></i><span class="rk-kar"><i class="rk-voerman'+(/^h-/.test(S.held)?'" style="background-image:url('+D.deel+'assets/rijk/loop-'+S.held+'.webp)':' kop" style="background-image:url('+heldBeeld(S.held)+')')+'"></i><i class="rk-span" style="background-image:url('+D.deel+'assets/rijk/paardkar.webp?2)"></i></span></span><div id="rkInfo"></div></div></div><div><a class="rk-doel" href="#opdrachten">'+schervenbord()+'<span><b>'+T.sch_n.replace(/\bN\b/,heel())+'</b><small>'+T.sch_doel+'</small><em>📜 '+T.q_t+' ›</em></span></a>'+wereldkeuze()+'<section class="rk-kader" id="rkSpiegel"></section></div></div>';{const n=$('.rk-kaart .rk-werelden');$('.rk-top .rk-werelden')?.remove();if(matchMedia('(min-width:1000px) and (min-aspect-ratio:13/10)').matches)$('.rk-huis').after(n)}$('#mIntro').onclick=toonIntro;spiegel();
 const kijk=(x,zacht=1)=>{const k=$('.rk-kijk');if(k&&k.scrollWidth>k.clientWidth+4)k.scrollTo({left:x.x/100*k.scrollWidth-k.clientWidth/2,behavior:zacht&&!stil()?'smooth':'instant'})};kijk(ik,0);
 const info=id=>{infoWeer=()=>{const k=$('.rk-kaart');if(k&&$('#rkInfo')&&!reist&&getComputedStyle(k).position==='fixed')info(id)};const x=geb(id),s=st(x),i=G.indexOf(x);el.querySelectorAll('.rk-plek').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.g===id)));kijk(x);
  const w=$('#rkInfo'),film_='<button type="button" class="rk-mini-k" id="kF" aria-label="'+T.i_weer+'" title="'+T.i_weer+'">🎬</button>';w.style.left=Math.max(12,Math.min(88,bordje(x)[0]))+'%';w.style.top=bordje(x)[1]+'%';
  w.innerHTML=(id!==S.hier?KN('kR','👣 '+T.rs_ga,'hoofd'):/* Loopt hier een verhaal, dan één knop. Is het gebied af, dan ga je gewoon binnen; opnieuw spelen kan ernaast. */(loopt=>loopt||s!=='klaar'||!S.loop?KN('kGa',(loopt?T.voort:s==='klaar'?T.opnieuwspelen:T.rs_in)+' ›','hoofd'):KN('kV',T.rs_in+' ›','hoofd')+KN('kGa',T.opnieuwspelen))(S.nu?.r===id||S.wacht[id])+(s==='open'?'':film_))+(alles&&id===G.at(-1).id?'<p><strong>♛ '+T.einde+'</strong></p>':'');{const k=$('.rk-kijk');if(k&&k.scrollWidth>k.clientWidth+4){const sw=k.scrollWidth,cw=k.clientWidth,l=Math.max(0,Math.min(sw-cw,bordje(x)[0]/100*sw-cw/2)),h=w.offsetWidth/2+10;w.style.left=(2*h>cw?l+cw/2:Math.max(l+h,Math.min(l+cw-h,bordje(x)[0]/100*sw)))+'px'}}{const r=w.getBoundingClientRect(),x_=Math.min(0,innerWidth-14-r.right)||Math.max(0,14-r.left);if(x_&&!($('.rk-kijk')?.scrollWidth>$('.rk-kijk')?.clientWidth+4))w.style.left=w.offsetLeft+x_+'px';const q=w.getBoundingClientRect(),d=$('.rk-doel')?.getBoundingClientRect();if(d&&getComputedStyle($('.rk-doel')).position==='fixed'&&q.bottom>d.top-4&&q.right>d.left-8&&q.left<d.right)w.style.left=w.offsetLeft-(q.right-d.left+8)+'px';/* onderaan het scherm: naast het bordje in plaats van eronder */const e=w.getBoundingClientRect(),n=el.querySelector('.rk-plek[data-g="'+id+'"]')?.getBoundingClientRect();if(n&&getComputedStyle($('.rk-kaart')).position==='fixed'&&e.bottom>innerHeight-34){const l=n.left>innerWidth/2?n.left-e.right-10:n.right-e.left+10;w.style.left=w.offsetLeft+l+'px';w.style.top=w.offsetTop-parseFloat(getComputedStyle(w).marginTop)+(n.top+n.height/2-e.top-e.height/2)+'px'}}if(!stil())w.animate([{opacity:0,transform:'translate(-50%,6px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:220});
  const kr=$('#kR');if(kr)kr.onclick=()=>{if(reist)return;kr.disabled=true;reis(id,()=>{info(id);($('#kV')||$('#kGa')||kr).focus({preventScroll:true})})};const k=$('#kGa');if(k)k.onclick=()=>S.nu?.r===id?ga(S.loop?'wereld':'verhaal'):vertrek(id);const v=$('#kV');if(v)v.onclick=()=>ga('wereld/'+id);const f=$('#kF');if(f)f.onclick=()=>schilderij(id)};
 el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(!reist)info(b.dataset.g)});info(geb(wil)?wil:nu);if(geb(wil)&&wil!==S.hier)na(()=>$('#kR')?.click(),700);
}
function vertrek(id){
 if(!open(id))return;const weer=klaar(id);S.geb[id]??={st:'bezig',w:0,v:0,t:0};if(S.nu&&S.nu.r!==id)S.wacht[S.nu.r]=S.nu;const oud=S.wacht[id];delete S.wacht[id];S.nu=oud||{r:id,i:0,f:'stap',...(weer?{weer:1}:{})};S.plek=null;S.hier=id;bewaar();const door=()=>ga(S.loop?'wereld':'verhaal');weer||oud?door():schilderij(id,door);
}
/* Bij je eerste bezoek opent elk gebied met een geschilderde scène. Chess Mahal toont zijn eigen landschap. */
function schilderij(id,dan){
 if(!stil())return gebiedfilm({D,T,g:geb(id),i:G.findIndex(g=>g.id===id),zeg:K.speel}).then(()=>{if(dan)dan()});
 const o=document.createElement('div'),i=G.findIndex(g=>g.id===id);o.className='rk-doek';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',geb(id).n);
 o.innerHTML='<img src="'+D.map+'verhaal-'+id+'.webp" alt=""><div><small>'+(i+1)+' / 10</small><h2>'+esc(geb(id).n)+'</h2><p>'+esc(T['vs_'+i])+'</p><button type="button" class="rk-knop hoofd">'+T.volgende+' ›</button></div>';
 const weg=()=>{removeEventListener('hashchange',weg);o.animate([{opacity:1},{opacity:0}],{duration:stil()?1:420,fill:'both'}).onfinish=()=>o.remove()};
 o.querySelector('button').onclick=()=>{weg();dan?.()};document.body.append(o);addEventListener('hashchange',weg);if(!stil())o.animate([{opacity:0},{opacity:1}],{duration:700});K.speel('gong');o.querySelector('button').focus({preventScroll:true});
}
/* ---- verhaal ---- */
/* Buiten het kasteel geeft wie je bezoekt ook zelf de opdrachten; de ridder spreekt daar enkel nog mee in de gesprekken. */
const stappen=g=>g.st.filter(s=>!s.v||s.v.includes(S.niveau)).map(s=>s.k!=='zeg'&&s.g==='ridder'&&g.id!=='castle'&&g.gast?{...s,g:g.gast}:s),taakId=(g,s)=>g.id+':'+s.s+(s.id||'');
/* Hoofdstukken: wie je aanspreekt, geeft je zijn opdrachten na elkaar. Pas bij een nieuw hoofdstuk wandel je verder. */
function hoofdstuk(l){const s=[0];let n=0;l.forEach((x,i)=>{if(i&&l.length-i>1&&(n>=4||n>=2&&x.k==='zeg')&&l[i-1].k!=='zeg'){s.push(i);n=0}if(x.k!=='zeg')n++});return s}
function verder(){const n=S.nu,g=geb(n.r),lopen=n.f==='stap'&&S.loop&&(n.i+1>=stappen(g).length||hoofdstuk(stappen(g)).includes(n.i+1));delete n.k;delete n.b;if(n.f==='stap'){n.i++;if(n.i>=stappen(g).length)n.f='ontmoeting'}else if(n.f==='herstel')n.f='opnieuw';bewaar();if(lopen)ga('wereld');else toon();scrollTo(0,0)}
const fase=f=>{S.nu.f=f;if(f!=='duel')delete S.nu.pot;delete S.nu.k;delete S.nu.b;bewaar();toon();scrollTo(0,0)};
function verhaal(){
 const n=S.nu;if(!n)return ga('kaart');const g=geb(n.r),l=stappen(g);if(n.f==='stap'&&n.i>=l.length)n.f='ontmoeting';
 if(n.f==='stap')return stap(l[n.i],T.opdracht.replace(/\bN\b/,n.i+1).replace(/\bM\b/,l.length+1),(n.i+.5)/(l.length+1));
 const d=g.duel,einde=(x,m,t,k)=>gesprek(d.b,[[g.gast,m,t]],k);
 if(n.f==='ontmoeting')return gesprek(d.b,[['ridder','uitleg',T.sch_vrij],[g.gast,'stoer',d.i]],[['dTip',T.tip,'',()=>fase('tip')],['dGa',T.duel,'hoofd',()=>fase('duel')]],T.doel[d.doel]);
 if(n.f==='tip')return gesprek(d.b,[['ridder','troost',d.tip]],[['dGa',T.duel,'hoofd',()=>fase('duel')]]);
 if(n.f==='duel')return duel(g);
 if(n.f==='win')return einde(g,'blij',g.win,[['dV',T.volgende,'hoofd',()=>loon(1)]]);
 if(n.f==='remise')return gesprek(d.b,[['ridder','gelijk',D.remise]],[['dV',T.volgende,'hoofd',()=>fase('herstel')]]);
 if(n.f==='verlies')return gesprek('kerker',[['ridder','troost',D.verlies]],[['dV',T.volgende,'hoofd',()=>fase('herstel')]]);
 if(n.f==='herstel'){const h=g.her,v=h.length>1&&n.keer%2?h[1]:h[0];return stap(typeof v==='string'?{k:'bank',th:v,n:2,b:'kerker',g:'ridder',i:D.kerker}:v,'',.95)}
 if(n.f==='opnieuw')return gesprek(d.b,[['ridder','trots',D.opnieuw]],[['dS',T.samen,'',()=>loon(0)],['dR',T.revanche,'hoofd',()=>fase('duel')]]);
 if(n.f==='draak')return draakPoort(()=>loon(n.g,1));
 if(n.f==='loon')return beloning(g);
}
/* Een gesprek: grote tekening, één spreker tegelijk. */
function gesprek(b,regels,knoppen,extra='',voor=0,beeld=''){
 if(KIND&&regels.length>2)regels=[regels[0],regels.at(-1)];decor(b);let i=0;const r=()=>{const laatste=i>=regels.length-1,k=laatste?knoppen||[['gV',T.volgende,'hoofd',verder]]:[['gV',T.volgende,'hoofd',()=>{i++;r()}]];
  el.innerHTML='<div class="rk-toneel">'+(voor?meter('',voor):'')+praat(...regels[i],'groot')+beeld+(extra&&laatste?'<p class="rk-extra">'+esc(extra)+'</p>':'')+'<div class="rk-rij">'+(!laatste&&regels.length>2?KN('gSla',T.sla,'stil'):'')+k.map(([id,t,c])=>KN(id,t,c)).join('')+'</div></div>';
  for(const [id,,,f] of k)$('#'+id).onclick=f;const s=$('#gSla');if(s)s.onclick=()=>{i=regels.length-1;r()};
  const p=el.querySelector('.rk-praat');if(!stil())p.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260});el.querySelector('.rk-knop.hoofd')?.focus({preventScroll:true})};r();
}
const meter=(t,v)=>'<div class="rk-meter"><span>'+esc(t)+'</span><i><u style="width:'+Math.round(v*100)+'%"></u></i></div>';
/* ================= OPDRACHTEN ================= */
let BOEK=null;const laad=async()=>BOEK??=await fetch(D.app+'klas.json').then(r=>{if(!r.ok)throw Error('klas');return r.json()});
/* Puzzels passend bij het niveau, eerst wat je nog niet probeerde. */
/* Het puzzelboek staat niet op moeilijkheid. Hier meten we die: veel stukken, veel zetten, veel afleidende schaaks en een verre of stille zet maken een puzzel zwaarder; meer goede antwoorden maken hem lichter. */
const RANG={};
function rang(th){return RANG[th]??=BOEK.thema[th].l.map((o,i)=>{const s=parse(o.f),l=legal(s),z=[].concat(o.a)[0],n=x=>x.charCodeAt(0)-97+(8-x[1])*8,f=n(z.slice(0,2)),t=n(z.slice(2,4)),m=l.find(m=>m.f===f&&m.t===t),stil=m&&!s.b[t]&&!inCheck(play(s,m));
 return [i,s.b.filter(Boolean).length*.5+l.length*.18+l.filter(m=>inCheck(play(s,m))).length*.7+Math.max(Math.abs(f%8-t%8),Math.abs((f>>3)-(t>>3)))*.4+(stil?4:0)-(s.b[t]?1.5:0)-1.5*([].concat(o.a).length-1)+(o.r?.length||0)*.5]}).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
/* deel = hoe ver in het verhaal (0-1). Kiest rond het niveau van de speler en zet makkelijk voor moeilijk. In het kasteel leer je de toren: daar zet je ook mat met de toren. */
function kiesBank(th,n,deel=.5,kasteel=0){const toren=i=>{const o=BOEK.thema[th].l[i],z=[].concat(o.a)[0];return /r/i.test(parse(o.f).b[z.charCodeAt(0)-97+(8-z[1])*8]||'')},l=rang(th).filter(i=>!kasteel||toren(i)),v=sterkte(th),i0=Math.min(2,Math.floor(v)),trap=[0,.16,.4,.68],a=Math.floor(l.length*(trap[i0]+(trap[i0+1]-trap[i0])*(v-i0))*(.45+.55*deel)),plek=new Map(l.map((i,k)=>[i,k])),ken=new Set(Object.values(S.kunde).flatMap(k=>k.a)),p=l.slice(a,a+Math.max(n*4,Math.floor(l.length*.2))).sort(()=>Math.random()-.5),nieuw=i=>!ken.has(th+i),/* niets komt terug zolang er nog nieuwe zijn: eerst op jouw niveau, dan zo dicht mogelijk ernaast */naast=l.filter(i=>nieuw(i)&&!p.includes(i)).sort((x,y)=>Math.abs(plek.get(x)-a)-Math.abs(plek.get(y)-a));return [...p.filter(nieuw),...naast,...p.filter(i=>!nieuw(i))].slice(0,n).sort((x,y)=>plek.get(x)-plek.get(y)).map(i=>({th,i}))}
/* Wie nog leert, krijgt geen mat in twee of lange combinaties. */
const LICHTER=[{mate2:'mate',tactic:'fork'},{tactic:'fork'}];
function kiesVerhaal(th,n){const gi=G.findIndex(g=>g.id===S.nu.r);return kiesBank(LICHTER[Math.floor(sterkte(th)+.3)]?.[th]||th,n,gi/9,th==='mate'&&(gi===0||gi===2&&S.niveau<2))}
function kiesHerhaal(n){const m=[...S.mist].reverse().slice(0,n),zwak=['mate','defense','fork','pin','vision','endgame'].sort((a,b)=>(S.kunde[a]?.z.length||0)-(S.kunde[b]?.z.length||0));let i=0;while(m.length<n){const x=kiesBank(zwak[i%zwak.length],1)[0];i++;if(!m.some(y=>y.th===x.th&&y.i===x.i))m.push(x)}return m}
async function stap(s,kopje,v){
 decor(s.b||achter||'hof');if(s.k==='bord'){const r=geb(S.nu.r).id;return bordspel(r,s.n||+(S.niveau===3||r==='bishop-temple'),{intro:s,meter:[kopje,v],klaar:()=>verder()})}if(s.k==='zeg')return gesprek(s.b,s.r,null,'',v);
 if(s.k==='bank'||s.k==='herhaal'){
  el.innerHTML='<p class="rk-laden">…</p>';const r=ronde;try{await laad()}catch{if(r!==ronde)return;el.innerHTML='<div class="rk-toneel"><div class="rk-rij">'+KN('bWeer',T.probeer,'hoofd')+'</div></div>';$('#bWeer').onclick=toon;return}if(r!==ronde)return;
  const n=S.nu;if(!n.k||n.k.some(x=>!BOEK.thema[x.th]?.l[x.i])){n.k=s.k==='herhaal'?kiesHerhaal(s.n):kiesVerhaal(s.th,s.n);n.b=0;bewaar()}
  if(n.b>=n.k.length)return verder();const x=n.k[n.b],o=BOEK.thema[x.th].l[x.i],herkans=S.mist.some(y=>y.th===x.th&&y.i===x.i);
  return opdracht({k:'zet',s:x.th,f:o.f,a:o.a,p:s.nt&&x.th!=='mate2'?T.neutraal:o.p,w:o.e,x:o.x,g:s.g,i:n.b?'':s.i+(s.k==='herhaal'&&!S.mist.length?' '+T.herhaal_leeg:''),puzzel:x,r:o.r},x.th+x.i,kopje+(n.k.length>1?' · '+T.puzzel.replace(/\bN\b/,n.b+1).replace(/\bM\b/,n.k.length):''),v,zelf=>{if(zelf&&herkans){S.mist=S.mist.filter(y=>y.th!==x.th||y.i!==x.i);reliken('herkans')}n.b++;bewaar();if(n.b>=n.k.length)verder();else{toon();scrollTo(0,0)}});
 }
 return opdracht(s,taakId(geb(S.nu.r),s),kopje,v,()=>verder());
}
/* Eén opdracht op het scherm: velden tikken, kiezen, een zet of een route. */
/* De dierenvriend geeft zelf antwoord: hij rent over het bord, gaat bij het goede veld zitten en tikt het aan. */
const dierVan=f=>{for(const g of G)for(const w of D.level[g.id].w)if(w.f===f)return w;return {n:'',t:['']}},dierPraat=()=>{const w=dierVan(S.mee),k=/^[^.!?。！？।(（]+[.!?。！？।]*/.exec(w.t[0]||'')?.[0]||'';return '<div class="rk-praat rk-dierpraat"><img class="rk-dierkop" src="'+D.deel+'assets/rijk/fig/'+fb(S.mee)+'.webp" alt=""><div class="rk-woord"><strong>'+esc(w.n)+'</strong><p>'+esc(k)+' 🐾 '+esc(D.tipvast)+'</p></div></div>'};
function dierWijst(i,loopt){
 const b=el.querySelector('.pz-bord'),v=b?.querySelector('[data-i="'+i+'"]');if(!v)return;const blad=D.blad[S.mee],x=document.createElement(blad?'i':'img'),R=b.getBoundingClientRect(),q=v.getBoundingClientRect(),h=q.width*1.15,m=blad?h*1.5:h,rechts=q.left-R.left<R.width*.8,X=q.left-R.left+(rechts?q.width*(blad?.62:.72):-m*(blad?.8:.86)),Y=q.bottom-R.top-h*.98;
 x.className='rk-dierloopt';const zet=n=>{if(blad)x.style.backgroundPosition=n%4/3*100+'% '+(n>3?100:0)+'%'};
 if(blad){x.style.backgroundImage='url('+D.deel+'assets/rijk/dier/'+S.mee+'.webp)';x.style.backgroundSize='400% 200%';zet(6)}else{x.alt='';x.src=D.deel+'assets/rijk/fig/'+(S.mee==='05-4'?'05-4v':S.mee)+'.webp'}
 x.style.left=X+'px';x.style.top=Y+'px';x.style.width=m+'px';x.style.height=h+'px';b.append(x);const kijk=rechts?'scaleX(-1)':'scaleX(1)',tik=()=>{if(!x.isConnected)return;v.classList.add('rk-aangetikt');if(blad){[6,1,6,1,6].forEach((n,k)=>setTimeout(()=>zet(n),k*190));return}x.animate([{transform:kijk},{transform:kijk+' translate(9%,3%) rotate(9deg)',offset:.25},{transform:kijk,offset:.5},{transform:kijk+' translate(9%,3%) rotate(9deg)',offset:.75},{transform:kijk}],{duration:620})};
 x.style.transform=kijk;if(!loopt||stil())return v.classList.add('rk-aangetikt');
 const van=rechts?R.width-X+20:-X-m-20;K.speel('dier');
 if(blad){let n=0;zet(0);const t=setInterval(()=>{if(!x.isConnected)return clearInterval(t);zet(++n%4)},S.mee==='05-4'?75:115);x.animate([{transform:'translateX('+van+'px) '+kijk},{transform:kijk}],{duration:Math.max(900,Math.abs(van)*3.4),easing:'cubic-bezier(.3,.2,.6,1)'}).onfinish=()=>{clearInterval(t);zet(6);tik();setTimeout(tik,2600)};return}
 const n=Math.max(4,Math.min(9,Math.round(Math.abs(van)/(q.width*.8)))),F=[];for(let k=0;k<=n*2;k++){const p=k/(n*2);F.push({transform:'translate('+van*(1-p)+'px,'+(k%2?-m*.2:0)+'px) '+kijk+' rotate('+(k%2?-5:6)+'deg) scaleY('+(k%2?1.05:.94)+')',easing:k%2?'ease-in':'ease-out'})}F.at(-1).transform=kijk;
 x.animate(F,{duration:n*190}).onfinish=()=>{tik();setTimeout(tik,2600)};
}
function opdracht(s,id,kopje,v,klaarF){
 let p=s.f?parse(s.f):parse('8/8/8/8/8/8/8/8 w - -'),kies=null,fout=0,hulp=0,af=false,tip=[],goed=[],laatst=[],gedaan=[],zetten=0,uit='',goedeKeuze=-1,wijs=1,wijst=0,loep=0;const kant=p.c==='b'&&s.k==='zet'?'b':'w',begin=p,doelen=(s.d||[]).map(idx),r=ronde;
 /* Een puzzel is pas af als je hem echt afmaakt: na je eerste zet antwoordt de tegenstander, en dan zet je mat of pak je het stuk. */
 let deel2=null,wacht=false,eind=null,gespeeld='';const uitleg=()=>s.puzzel&&gespeeld&&gespeeld!==s.a[0]?s.x?.[gespeeld]||'':s.w||'';const uitspeelbaar=()=>!RACE&&s.k==='zet'&&!!eind&&eind.b.includes('K')&&eind.b.includes('k')&&!uitslag([fen4(eind)],'mat');
 const vervolg=q=>{if(RACE||!s.puzzel)return null;const l=legal(q);if(!l.length)return null;
  if(s.s==='mate2'){const a=l.find(m=>code(m)===s.r?.[1])||l[0],n=play(q,a),mat=legal(n).filter(m=>{const e=play(n,m);return inCheck(e)&&!legal(e).length});return mat.length?{a,goed:mat,p:BOEK.thema.mate?.l[0].p}:null}
  if(s.s==='fork'){const t=laatst[1],k=l.filter(m=>type(q.b[m.f])==='K'),keus=k.map(a=>{const n=play(q,a);return {a,goed:legal(n).filter(m=>m.f===t&&n.b[m.t]&&/[QR]/.test(type(n.b[m.t])))}}).filter(x=>x.goed.length);if(!keus.length||k.length<l.length)return null;return {...keus[0],p:BOEK.thema.vision?.l[0].p}}
  return null};
 const magZien=()=>deel2?[deel2.goed[0].f]:s.k==='veld'?doelen.slice(gedaan.length,gedaan.length+1):s.k==='pad'?doelen.filter(d=>!gedaan.includes(d)).slice(0,1):s.k==='zet'?[idx(s.a[0])]:[];
 const teken=(m=null)=>{
  if(r!==ronde)return;const doel=kies===null||af?[]:mogelijk().filter(m=>m.f===kies).map(m=>m.t),g=s.g||'ridder';
  el.innerHTML='<div class="rk-spel'+(s.k==='kies'&&!s.f?' zonder':'')+'">'+(s.k==='kies'&&!s.f?'':'<div class="rk-bord">'+bord(p,{kant,kies,doel,tip,goed,laatst,merk:s.k==='pad'?doelen.filter(d=>!gedaan.includes(d)):[],gedaan:s.k==='pad'||s.k==='veld'?gedaan:[]})+(af&&s.r?'<div class="rk-reeks" role="group">'+[['0','⏮',T.leeg],['-','◀',T.vorigezet],['+','▶',T.volgendezet],['9','⏭',T.laatste]].map(([d,i,t])=>'<button type="button" data-w="'+d+'" aria-label="'+t+'"'+((/[0-]/.test(d)?wijs<1:wijs>=s.r.length)?' disabled':'')+'>'+i+'</button>').join('')+'<span>'+wijs+' / '+s.r.length+'</span></div>':'')+'</div>')
   +'<div class="rk-zij">'+'<a class="rk-terug" href="#'+terugDoel+'"><i aria-hidden="true">‹</i> '+T.terug+'</a>'+''+(RACE?raceBalk():meter(kopje,v))+(s.sp?'<h2 class="rk-spelnaam">'+esc(s.sp)+'</h2>':'')+(wijst&&!af?dierPraat():praat(g,g==='ridder'?gezicht(af?(fout||hulp?'hulp':'goed'):fout||uit&&!loep&&!wacht?'fout':'uitleg',id,fout):af?(fout||hulp?'hulp':'goed'):fout?'fout':'uitleg',af?een_():uit||s.i||een2()))+'<div class="rk-kader"><p class="rk-vraag">'+/* mat in twee: zeg het, en toon bij de tweede zet dat je er nog één moet doen */esc(deel2?T.lb_zetten+' 2 / 2. '+(deel2.p||(s.s==='mate2'?T.doel.mat:T.jij)):KIND&&s.puzzel&&!/^mate/.test(s.s)?T.neutraal:s.p)+'</p>'+(s.k==='zet'&&!af?'<p class="rk-beurt">'+stuk(p.c==='w'?'K':'k')+(p.c==='w'?T.wit:T.zwart)+'</p>':'')+(s.k==='pad'?'<p class="rk-klein">'+T.oefenvariant+'</p>':'')
   +(s.k==='kies'?'<div class="rk-rij kolom">'+volg.map(i=>'<button type="button" class="rk-knop'+(af&&i===s.j?' juist':'')+(goedeKeuze===i&&i!==s.j?' mis':'')+'" data-c="'+i+'"'+(af?' disabled':'')+'>'+esc(s.c[i])+'</button>').join('')+'</div>':'')
   +'<p class="rk-uit" role="status" aria-live="polite">'+(af?'<strong>'+(hulp?T.hulp:fout?T.poging:T.zelf)+'.</strong> '+esc(kort(uitleg())):'')+'</p><div class="rk-rij">'+(af?KN('oV',T.volgende+' ›','hoofd')+(uitspeelbaar()?KN('oU','▶ '+T.uit_kn):''):(s.k==='pad'&&zetten?KN('oL',T.leeg):'')+KN('oT','💡 '+T.tip)+(S.mee&&S.rust>4&&!hulp&&!tip.length&&magZien().length?'<button type="button" class="rk-knop rk-dierhulp" id="oD"><img src="'+D.deel+'assets/rijk/fig/'+fb(S.mee)+'.webp" alt="">'+T.vb_vraag+'</button>':'')+(hulp||fout>1?KN('oO',T.oplossing):'')+(s.k!=='kies'&&!loep&&!hulp&&magZien().length?zakKnop('oG','g'):'')+(fout===1&&!RACE?zakKnop('oS','s'):'')+(RACE?zakKnop('oR','z'):''))+'</div></div></div></div>';
  if(m){ikzet=color(p.b[m.t]||'')===kant?1:0;glij(m.f,m.t)}else if(s.k==='pad'){const e=p.b.map((c,i)=>c&&color(c)==='w'&&type(c)!=='K'?i:-1).filter(i=>i>=0);if(e.length===1)mannetje(e[0])}bind();
 };
 let woordGoed='',schuld=null;const een_=()=>woordGoed||=een(T.goed),een2=()=>D.moed[Math.abs([...id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7))%D.moed.length],volg=s.k==='kies'?[...s.c.keys()].sort(()=>Math.random()-.5):[];
 const mogelijk=()=>{const l=legal(p);if(s.k!=='pad')return l;return l.filter(m=>type(p.b[m.f])!=='K')};
 const mis=()=>{K.speel('fout');if(RACE)RACE.extra+=7;fout++;kies=null;uit=een(T.fout);if(fout===1&&s.puzzel&&!hulp&&!S.mist.some(y=>y.th===s.puzzel.th&&y.i===s.puzzel.i)){schuld=s.puzzel;S.mist.push(schuld);S.mist=S.mist.slice(-40);bewaar()}teken();if(!stil())el.querySelector('.pz-bord')?.animate([{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'none'}],{duration:240})};
 /* Schaak, maar geen mat: de zet wordt even getoond, met de velden waarlangs de ander ontsnapt. Enkel als het echte antwoord wel mat geeft. */
 const bijna=m=>{if(RACE||s.k!=='zet'||deel2)return false;const q=play(p,m),l=inCheck(q)?legal(q):[],mat=legal(p).some(x=>{if(!s.a.includes(code(x)))return false;const y=play(p,x);return inCheck(y)&&!legal(y).length});if(!l.length||!mat)return false;const oud=p,ol=laatst;mis();wacht=true;p=q;laatst=[m.f,m.t];tip=[...new Set(l.map(x=>x.t))];uit=T.sk_weg;teken(m);na(()=>{p=oud;laatst=ol;tip=[];wacht=false;teken()},stil()?2600:2300);return true};
 const raak=m=>{if(af)return;eind=p;setTimeout(()=>K.speel('goed'),m?170:0);af=true;kies=null;tip=[];opgelost(s.s,id,!fout&&!hulp);teken(m);if(s.k==='zet'&&laatst.length)magie(p,laatst[1],kant);el.querySelector('#oV')?.focus({preventScroll:true})};
 const zet=m=>{
  if(s.k==='zet'){if(wacht)return;if(!(deel2?deel2.goed.some(g=>code(g)===code(m)):s.a.includes(code(m))))return bijna(m)||mis();if(!deel2)gespeeld=code(m);slag=p.b[m.t]||m.ep?1:0;p=play(p,m);if(inCheck(p))slag=2;laatst=[m.f,m.t];
   const v=deel2?null:vervolg(p);if(deel2){deel2=null;if(s.r)wijs=s.r.length;return raak(m)}if(!v)return raak(m);
   wacht=true;kies=null;tip=[];uit=woordGoed||een(T.goed);teken(m);if(inCheck(p))magie(p,m.t,kant);return na(()=>{slag=p.b[v.a.t]?1:0;p=play(p,v.a);laatst=[v.a.f,v.a.t];deel2=v;wacht=false;teken(v.a)},950)}
  slag=p.b[m.t]?1:0;p={...play(p,m),c:'w',ep:-1};zetten++;laatst=[m.f,m.t];kies=m.t;tip=[];if(doelen.includes(m.t)&&!gedaan.includes(m.t))gedaan.push(m.t);if(gedaan.length===doelen.length)return raak(m);
  if(s.m&&zetten>=s.m||!legal(p).some(m=>type(p.b[m.f])!=='K')){fout++;teken(m);uit=een(T.fout);return na(()=>{p=begin;gedaan=[];zetten=0;laatst=[];kies=null;teken()},700)}teken(m);
 };
 const bind=()=>{
  el.querySelectorAll('.pz-bord [data-i]').forEach(b=>b.onclick=()=>{if(af||wacht||s.k==='kies')return;const i=+b.dataset.i;
   if(s.k==='veld'){if(i!==doelen[gedaan.length])return mis();gedaan.push(i);goed=[...gedaan];tip=[];uit='';if(gedaan.length===doelen.length)raak();else teken();return}
   const m=kies===null?[]:mogelijk().filter(m=>m.f===kies&&m.t===i);if(m.length>1)return promoKeuze(p,m,zet);if(m.length)return zet(m[0]);
   kies=p.b[i]&&color(p.b[i])===p.c?i:null;teken()});
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=+b.dataset.c;goedeKeuze=c;if(c===s.j)raak();else mis()});
  /* Na de oplossing: met pijltjes de hele reeks naspelen. */
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const d=b.dataset.w;wijs=d==='0'?0:d==='9'?s.r.length:Math.max(0,Math.min(s.r.length,wijs+(d==='+'?1:-1)));p=begin;laatst=[];let m=null;for(const z of s.r.slice(0,wijs)){m=legal(p).find(m=>code(m)===z);if(!m)break;p=play(p,m);laatst=[m.f,m.t]}goed=[];teken(d==='+'?m:null);el.querySelector('[data-w="'+d+'"]')?.focus({preventScroll:true})});
  const o=(i,f)=>{const b=$('#'+i);if(b)b.onclick=f};
  o('oV',()=>klaarF(!fout&&!hulp));o('oU',()=>speelUit(eind,kant,s.g||"ridder",()=>klaarF(!fout&&!hulp)));o('oG',()=>{if(!zakWeg('g'))return;loep=1;tip=magZien();uit='🔍 '+(s.h||D.tipvast);teken()});o('oS',()=>{if(!zakWeg('s'))return;fout=0;if(schuld){S.mist=S.mist.filter(y=>y!==schuld);schuld=null;bewaar()}goedeKeuze=-1;uit='🛡 '+T.zk_su;teken()});o('oR',()=>{if(!RACE||!zakWeg('z'))return;RACE.extra-=15;teken()});o('oT',()=>{const m=hulp&&tip.length&&s.k==='zet'&&!wacht?deel2?deel2.goed[0]:legal(p).find(m=>code(m)===s.a[0]):null;hulp=1;if(m){kies=m.f;tip=[m.f,m.t];uit=T.tip2}else{uit=s.h||D.tipvast;tip=magZien()}teken()});o('oD',()=>{S.rust=0;bewaar();tip=magZien();wijst=1;teken()});if(wijst&&!af&&tip.length){dierWijst(tip[0],wijst===1);wijst=2}else wijst=0;o('oL',()=>{p=begin;gedaan=[];zetten=0;laatst=[];kies=null;teken()});
  o('oO',()=>{hulp=1;fout=Math.max(1,fout);if(s.k==='zet'){if(wacht)return;const m=deel2?deel2.goed[0]:legal(p).find(m=>code(m)===(s.r?.[0]||s.a[0]));kies=null;return zet(m)}if(s.k==='kies'||s.k==='veld'){goed=doelen;return raak()}
   p=begin;gedaan=[];zetten=0;const weg=route(begin,doelen,s.m);const doe=()=>{const m=weg.shift();if(!m||af)return;zet(m);if(!af)na(doe,520)};teken();na(doe,350)});
 };teken();
}
/* Na een puzzel zelf verder spelen tegen een sterke verdediger, om te voelen waarom die zet won. Kost niets en telt niet mee. */
function speelUit(begin,kant,g,verder,opt=null){
 const fens=[fen4(begin)],r=ronde,ander=kant==='w'?'b':'w';let kies=null,laatst=[],tip=[],bezig=false,zeg=opt?.zin||T.uit_d,gids=0;
 const einde=()=>{const e=uitslag(fens,'mat');return e&&kant==='b'&&e.u!=='r'?{...e,u:e.u==='w'?'v':'w'}:e};
 const teken=m=>{if(r!==ronde)return;const s=parse(fens.at(-1)),e=einde(),mijn=s.c===kant&&!e&&!bezig,doel=kies===null?[]:legal(s).filter(m=>m.f===kies).map(m=>m.t);
  el.innerHTML='<div class="rk-spel"><div class="rk-bord">'+bord(s,{kant,kies,doel,laatst,tip})+'</div><div class="rk-zij"><a class="rk-terug" href="#'+terugDoel+'"><i aria-hidden="true">‹</i> '+T.terug+'</a><h2 class="rk-spelnaam">'+(opt?.kop||'▶ '+T.uit_kn)+'</h2>'+praat(g,g==='ridder'?e?e.u==='w'?'win':'opgelucht':'denk':e?'goed':'uitleg',e?e.u==='w'?een(T.goed):T[e.r]:zeg)+'<div class="rk-kader"><p class="rk-vraag">'+T.doel.mat+'</p><p class="rk-uit" role="status" aria-live="polite">'+(e?'<strong>'+T[e.r]+'</strong>':bezig?'…':(inCheck(s)?'<strong>'+T.schaak+'</strong> ':'')+(kant==='w'?T.wit:T.zwart))+'</p><div class="rk-rij">'+(e?(opt&&e.u!=='w'?'':KN('vV',T.volgende+' ›','hoofd'))+KN('vO','↻ '+T.tr_weer,opt&&e.u!=='w'?'hoofd':''):KN('vT','💡 '+T.tip,'',mijn?'':' disabled')+(gids?'':KN('vZ','↶ '+T.terugzet,'',mijn&&fens.length>2?'':' disabled')+(fens.length>16?KN('vG',T.stop,'',mijn?'':' disabled'):''))+(opt?'':KN('vV',T.volgende+' ›','stil')))+'</div></div>'+(opt?.onder?.(s,e)||'')+'</div></div>';
  if(m)glij(m.f,m.t);el.querySelectorAll('.pz-bord [data-i]').forEach(b=>b.onclick=()=>{if(!mijn)return;const i=+b.dataset.i,ms=kies===null?[]:legal(s).filter(m=>m.f===kies&&m.t===i);if(ms.length>1)return promoKeuze(s,ms,zet);if(ms.length)return zet(ms[0]);kies=s.b[i]&&color(s.b[i])===kant?i:null;teken()});
  const o=(i,f)=>{const b=$('#'+i);if(b)b.onclick=f};o('vV',()=>{const e=einde();opt&&e?.u==='w'?opt.af(true):verder()});o('vG',async()=>{gids=1;zeg=T.meekijk;bezig=true;kies=null;tip=[];teken();for(let k=0;k<80&&!einde();k++){const v=parse(fens.at(-1)),m=await denk(v,v.c===kant?[20,18,0]:[20,7,0],v.c===kant?fens:null);if(r!==ronde||!m)return;await new Promise(f=>setTimeout(f,stil()?700:450));if(r!==ronde)return;doe(m);teken(m)}bezig=false;gids=0;teken()});o('vO',()=>speelUit(begin,kant,g,verder,opt));o('vZ',()=>{fens.splice(-2);laatst=[];tip=[];kies=null;teken()});o('vT',async()=>{bezig=true;teken();const m=await denk(s,[20,18,0],fens);if(r!==ronde)return;bezig=false;tip=[m.f,m.t];kies=m.f;teken()})};
 const doe=m=>{const v=parse(fens.at(-1)),q=play(v,m);slag=inCheck(q)?2:v.b[m.t]||m.ep?1:0;fens.push(fen4(q));laatst=[m.f,m.t];kies=null;tip=[];const e=einde();if(e)setTimeout(()=>K.speel(e.u==='w'?'win':'goed'),420)};
 const zet=m=>{doe(m);bezig=!einde();teken(m);if(bezig)antwoord()};
 const antwoord=async()=>{bezig=true;const t0=Date.now(),m=await denk(parse(fens.at(-1)),[[0,2,.3],[3,5,.1],[8,8,0],[12,10,0]][S.niveau??0]);await new Promise(f=>setTimeout(f,Math.max(0,550-(Date.now()-t0))));if(r!==ronde||!m)return;doe(m);bezig=false;teken(m)};
 if(begin.c===ander){bezig=true;teken();antwoord()}else teken();
}
/* Kortste route langs alle doelen, voor "toon de oplossing". Ook gebruikt door de test. */
export function route(s,doelen,max=9){
 let laag=[[s,[],doelen.filter(()=>true)]];const gezien=new Set();for(let d=0;d<(max||9);d++){const nieuw=[];for(const [p,w,rest] of laag)for(const m of legal(p)){if(type(p.b[m.f])==='K')continue;const q={...play(p,m),c:'w',ep:-1},r=rest.filter(x=>x!==m.t),k=fen4(q)+r;if(gezien.has(k))continue;gezien.add(k);const z=[...w,m];if(!r.length)return z;nieuw.push([q,z,r])}laag=nieuw;if(laag.length>4000)break}return [];
}
/* ================= DUEL ================= */
/* [vaardigheid, diepte, kans op een misser]; de tegenstanders worden sterker naarmate het gebied verder in het verhaal ligt. */
const KRACHT=[[0,1,.65],[0,1,.6],[0,1,.55],[0,1,.5],[0,1,.42],[0,1,.35],[0,1,.28],[0,2,.22],[1,2,.15],[1,3,.1],[2,4,.1],[3,5,.05],[5,7,.02],[9,10,0]],
 /* Wie vlot wint, krijgt een sterkere tegenstander; wie verliest, een mildere. */
 kracht=g=>{const n=S.niveau??0,t=g.id==='black-tower'?[4,7,11,13][n]:1+n*3+Math.min(2,Math.floor(G.indexOf(g)/3));return KRACHT[Math.max(0,Math.min(13,t+Math.round(S.maat.duel||0)))]};
const WAARDE={P:1,N:3,B:3,R:5,Q:9,K:0},balans=s=>s.b.reduce((n,p)=>n+(p?WAARDE[type(p)]*(p<'a'?1:-1):0),0);
const plaats=s=>s.b.map(p=>p||'.').join('')+s.c+s.rights+(s.ep>=0&&legal(s).some(m=>m.ep)?s.ep:'');
/* Uitslag uit de echte stellingen: w, r of v, met de reden. */
export function uitslag(fens,doel){
 const s=parse(fens.at(-1)),l=legal(s),v=fens.length>1?parse(fens.at(-2)):null;
 if(!l.length)return inCheck(s)?{u:s.c==='b'?'w':'v',r:'r_mat'}:{u:'r',r:'r_pat'};
 if(v&&(doel==='promo'||doel==='dame')){const wie=v.c,tel=(x,k)=>x.b.filter(p=>p===(k==='w'?'P':'p')).length,rij=wie==='w'?[0,8]:[56,64],nieuw=s.b.findIndex((p,i)=>i>=rij[0]&&i<rij[1]&&p&&color(p)===wie&&/[QRBN]/.test(type(p))&&!(v.b[i]&&color(v.b[i])===wie));
  if(tel(s,wie)<tel(v,wie)&&nieuw>=0&&(doel==='promo'||!l.some(m=>m.t===nieuw)))return {u:wie==='w'?'w':'v',r:'r_promo'};
  if(!s.b.some(p=>p&&type(p)!=='K'))return {u:'r',r:'r_dood'}}
 if(duelDead(s))return {u:'r',r:'r_dood'};
 const nu=plaats(s);if(fens.filter(f=>plaats(parse(f))===nu).length>=3)return {u:'r',r:'r_drie'};
 let half=0;for(let i=fens.length-1;i>0;i--){const a=parse(fens[i-1]),b=parse(fens[i]),t=x=>x.b.filter(Boolean).length,pn=x=>x.b.map((p,i)=>p&&type(p)==='P'?i:'').join();if(t(a)!==t(b)||pn(a)!==pn(b))break;half++}if(half>=100)return {u:'r',r:'r_50'};
 if(doel==='opening'&&fens.length>=21){const thuis=[[57,'N'],[62,'N'],[58,'B'],[61,'B']],weg=s.b.filter(p=>p==='N'||p==='B').length-thuis.filter(([i,p])=>s.b[i]===p).length,m=balans(s);return m<-1?{u:'v',r:'o_verlies'}:weg>=3?{u:'w',r:'o_win'}:{u:'r',r:'o_gelijk'}}
 return null;
}
/* Eigen kleine rekenaar, voor als de schaakmotor niet wil starten: geen willekeurige zetten, maar stap voor stap naar mat. */
function reken(s,gezien=[],ms=450){
 const W={P:1,N:3,B:3,R:5,Q:9,K:0},wie=s.c,eind=performance.now()+ms,oud=new Set(gezien.map(f=>f.split(' ').slice(0,2).join(' ')));
 const waarde=q=>{let v=0,wk=0,zk=0,mijn=0,hun=0;q.b.forEach((p,i)=>{if(!p)return;const u=color(p)===wie,t=type(p);if(t==='K'){if(u)wk=i;else zk=i}else if(u){v+=W[t];mijn+=W[t];if(t==='P')v+=(color(p)==='w'?7-(i>>3):i>>3)*.12}else{v-=W[t];hun+=W[t]}});
  v*=100;if(mijn-hun>=4&&hun<4){const x=zk%8,y=zk>>3,rand=Math.max(Math.abs(x-3.5),Math.abs(y-3.5))+Math.min(Math.abs(x-3.5),Math.abs(y-3.5))*.5,af=Math.max(Math.abs(x-wk%8),Math.abs(y-(wk>>3)));v+=rand*14-af*9;let vrij=0;const z={...q,c:wie==='w'?'b':'w'};for(const m of legal(z))if(m.f===zk)vrij++;v-=vrij*7}return v};
 const zoek=(q,d,a,b,n)=>{const l=legal(q);if(!l.length)return inCheck(q)?-1e6+n:0;if(d<=0)return q.c===wie?waarde(q):-waarde(q);if(performance.now()>eind)throw 0;
  l.sort((x,y)=>(q.b[y.t]?1:0)-(q.b[x.t]?1:0));for(const m of l){const v=-zoek(play(q,m),d-1,-b,-a,n+1);if(v>a)a=v;if(a>=b)break}return a};
 let l=legal(s).map(m=>({m,v:0}));let best=l[0]?.m;
 try{for(const d of [1,3,5]){let a=-1e9;for(const o of l){const q=play(s,o.m);let v=-zoek(q,d,-1e9,-a,1);if(oud.has(fen4(q).split(' ').slice(0,2).join(' ')))v-=v<9e5?60:0;o.v=v;if(v>a)a=v}l.sort((x,y)=>y.v-x.v);best=l[0].m;if(l[0].v>9e5)break}}catch(e){if(e!==0)throw e}
 return best;
}
/* De partij als begin + zetten, uit de bewaarde stellingen. */
const lijnVan=f=>{const u=[];for(let i=1;i<f.length;i++){const s=parse(f[i-1]),m=legal(s).find(m=>fen4(play(s,m))===f[i]);if(!m)return {};u.push(code(m))}return u.length?{van:f[0]+' 0 1',moves:u}:{}};
let stuk_=0;/* na vier mislukte pogingen op rij wachten we niet meer op de motor */
async function denk(s,k,fens=null){const l=legal(s),sterk=k[0]>=8;if(!l.length)return null;if(Math.random()>=k[2])for(let keer=0;keer<(sterk?2:1)&&stuk_<4;keer++)try{motor??=new (await import(D.app+'stockfish-client.mjs')).StockfishClient();const u=await motor.search(fen4(s)+' 0 1',{skill:k[0],depth:k[1],movetime:fens?700:350,recover:true,...(fens?lijnVan(fens):{})}),m=l.find(m=>code(m)===u.move);if(m){stuk_=0;return m}stuk_++}catch{stuk_++}
 if(sterk)return reken(s,fens||[]);
 const slag=l.filter(m=>s.b[m.t]);return slag.length&&Math.random()<.5?een(slag):een(l)}
function duel(g){
 const n=S.nu,d=g.duel,k=kracht(g);decor(d.b);n.pot??={fens:[d.f[S.niveau??0]],h:0};const P=n.pot;let kies=null,laatst=[],tip=[],bezig=false,zeg=d.i,mood='stoer',gids=0;const r=ronde;bewaar();if(P.fens.length<2)nieuweGevechten();
 const teken=m=>{
  if(r!==ronde)return;const s=parse(P.fens.at(-1)),e=uitslag(P.fens,d.doel),mijn=s.c==='w'&&!e,doel=kies===null?[]:legal(s).filter(m=>m.f===kies).map(m=>m.t);
  el.innerHTML='<div class="rk-spel"><div class="rk-bord">'+bord(s,{kies,doel,laatst,tip})+'</div><div class="rk-zij">'+'<a class="rk-terug" href="#'+terugDoel+'"><i aria-hidden="true">‹</i> '+T.terug+'</a>'+'<h2 class="rk-spelnaam">⚔ '+esc(g.n)+'</h2>'+(gids?praat('ridder',e?'win':'denk',T.meekijk):praat(g.gast,e?e.u==='w'?'sip':e.u==='v'?'blij':'denk':bezig?'denk':mood,zeg))+'<div class="rk-kader"><p class="rk-vraag">'+T.doel[d.doel]+'</p><p class="rk-uit" role="status" aria-live="polite">'+(e?'<strong>'+T[e.r]+'</strong>':bezig?esc(naam(g.gast))+' '+T.denkt:(inCheck(s)?'<strong>'+T.schaak+'</strong> ':'')+T.jij+(d.doel==='opening'?' · '+Math.min(10,(P.fens.length+1)/2|0)+'/10':''))+'</p><div class="rk-rij">'
   +(gids?KN('uS',T.volgende+' ›','hoofd'):e?KN('uV',T.volgende+' ›','hoofd'):KN('uT','💡 '+T.tip,'',mijn?'':' disabled')+KN('uZ','↶ '+T.terugzet,'',mijn&&P.fens.length>2?'':' disabled')+(mijn&&P.fens.length>2?zakKnop('uR','z'):'')+KN('uS',T.stop,'stil'))+'</div>'+(e?'':'<button type="button" class="rk-schakel" id="uG" role="switch" aria-checked="'+toont()+'"><i></i>⚔ '+T.gv+'</button>')+'</div></div></div>';
  if(m)glij(m.f,m.t);
  el.querySelectorAll('.pz-bord [data-i]').forEach(b=>b.onclick=()=>{if(!mijn||bezig)return;const i=+b.dataset.i,ms=kies===null?[]:legal(s).filter(m=>m.f===kies&&m.t===i);if(ms.length>1)return promoKeuze(s,ms,speel);if(ms.length)return speel(ms[0]);kies=s.b[i]&&color(s.b[i])==='w'?i:null;teken()});
  const o=(i,f)=>{const b=$('#'+i);if(b)b.onclick=f};
  o('uG',e=>e.currentTarget.setAttribute('aria-checked',wisselToont()));o('uV',()=>af(e));o('uR',()=>{if(!zakWeg('z'))return;P.fens.splice(-2);laatst=[];tip=[];kies=null;bewaar();teken()});o('uS',()=>gids?loon(0):begeleid());o('uZ',()=>{P.fens.splice(-2);P.h++;laatst=[];tip=[];kies=null;bewaar();teken()});
  o('uT',async()=>{P.h++;bewaar();bezig=true;teken();const m=await denk(s,[20,18,0],P.fens);if(r!==ronde)return;bezig=false;tip=[m.f,m.t];kies=m.f;teken()});
  if(e&&!gids)el.querySelector('#uV').focus({preventScroll:true});
 };
 /* Je gids speelt de partij voor je uit, zet voor zet, zodat je ziet hoe het moet. Hoogstens twintig zetten; doorklikken mag altijd. */
 const begeleid=async()=>{if(bezig)return;gids=1;P.h++;bezig=true;kies=null;tip=[];laatst=[];teken();for(let k=0;k<40;k++){await new Promise(f=>setTimeout(f,stil()?900:650));if(r!==ronde||S.nu?.pot!==P)return;if(uitslag(P.fens,d.doel))break;const s=parse(P.fens.at(-1)),m=s.c==='w'?await denk(s,[20,18,0],P.fens):await denk(s,k_gids);if(!m||r!==ronde||S.nu?.pot!==P)return;const q=play(s,m);klink(s,m,q);P.fens.push(fen4(q));laatst=[m.f,m.t];teken(m)}};
 const k_gids=[0,1,.5];
 const klink=(v,m,q)=>{slag=inCheck(q)?2:v.b[m.t]||m.ep?1:0;const e=uitslag([...P.fens,fen4(q)],d.doel);if(e)setTimeout(()=>K.speel(e.u==='w'?'win':e.u==='v'?'verlies':'goed'),420)};
 const speel=m=>{const v=parse(P.fens.at(-1)),s=play(v,m);klink(v,m,s);P.fens.push(fen4(s));laatst=[m.f,m.t];kies=null;tip=[];bewaar();if(!uitslag(P.fens,d.doel))bezig=true;teken(m);vecht(v,m);if(bezig)antwoord()};
 const antwoord=async()=>{bezig=true;const s=parse(P.fens.at(-1)),t0=Date.now(),m=await denk(s,k);await new Promise(f=>setTimeout(f,Math.max(0,550-(Date.now()-t0))));await gevechtKlaar();if(r!==ronde||S.nu?.pot!==P)return;const pak=s.b[m.t],q=play(s,m);klink(s,m,q);P.fens.push(fen4(q));laatst=[m.f,m.t];bezig=false;bewaar();const b=balans(q);if(pak||inCheck(q)||P.fens.length%8===1){zeg=een(D.roep[b>=3?'sip':b<=-3?'blij':'gelijk']);mood=b>=3?'schrik':b<=-3?'blij':'stoer'}teken(m);vecht(s,m)};
 const af=e=>{const x=S.geb[g.id],f=P.fens.at(-1),z=P.fens.length>>1;schrijf(e.u==='w'?'win':e.u==='r'?'remise':'verlies',{r:g.id,f,z});n.keer=(n.keer||0)+1;
  stelBij('duel',e.u==='w'?P.h?0:.7:e.u==='r'?-.4:-1.2,-4,3);if(e.u==='w'){x.w=1;n.hulp=P.h?1:0;if(!P.h)reliken('zonderhulp');if(x.v)reliken('revanche');if(g.id==='black-tower')schrijf('einde')}else{x.v=1;if(e.u==='r')reliken('remise')}reliken();fase(e.u==='w'?'win':e.u==='r'?'remise':'verlies')};
 vooraf(D.map+'duel/');teken();if(parse(P.fens.at(-1)).c==='b'&&!uitslag(P.fens,d.doel)){bezig=true;teken();antwoord()}
}
/* ---- beloning ---- */
function loon(gewonnen,na=0){const n=S.nu,g=geb(n.r),x=S.geb[g.id];if(!na&&g.id==='dragon-mountain'&&S.draak<3){n.g=gewonnen;n.f='draak';delete n.pot;bewaar();toon();return scrollTo(0,0)}if(x.st==='klaar'){n.f='loon';reliken('terug')}else{x.st='klaar';x.t=Date.now();turf(G.every(g=>klaar(g.id))?'rijk_uit':'rijk_kap');n.f='loon';schrijf(gewonnen?'gebied':'gebied2',{r:g.id});reliken();zakPlus('s')}n.g=gewonnen;delete n.pot;bewaar();feestje=true;toon();scrollTo(0,0)}
let feestje=false;
/* Het grote doel: het Koninklijke Schaakbord, in tien scherven. Elk hersteld gebied legt zijn scherf terug. */
const SCHERF='0001112200331122033314425536644255566477586699778889997788899997',heel=()=>G.filter(g=>klaar(g.id)).length;
function schervenbord(nieuw=-1,k=''){
 return '<svg class="rk-scherven '+k+'" viewBox="-3 -3 86 86" role="img" aria-label="'+T.sch_n.replace(/\bN\b/,heel())+'"><rect x="-2" y="-2" width="84" height="84" rx="4" class="rand"/>'+[...SCHERF].map((c,i)=>{const x=i%8,y=i>>3,af=klaar(G[c].id),b=(a,z)=>a<0||a>7||z<0||z>7||SCHERF[z*8+a]!==c;let r='';if(b(x-1,y))r+='M'+x*10+' '+y*10+'v10';if(b(x+1,y))r+='M'+(x*10+10)+' '+y*10+'v10';if(b(x,y-1))r+='M'+x*10+' '+y*10+'h10';if(b(x,y+1))r+='M'+x*10+' '+(y*10+10)+'h10';return '<g class="'+(af?'af':'weg')+(+c===nieuw?' nieuw':'')+'"><rect x="'+x*10+'" y="'+y*10+'" width="10.2" height="10.2" class="'+((x+y)%2?'d':'l')+'"/>'+(r?'<path d="'+r+'"/>':'')+'</g>'}).join('')+'</svg>'}
function beloning(g){
 const nh=heel();if(!S.nu.weer&&nh===10&&S.brief<10&&!stil()){S.brief=10;bewaar();K.sfeer('');K.muziek('');return film({D,T,groot:volKan?()=>volledig():null,titel:D.titel,geluid:K.muziekAan,klank:klankKnop,zeg:K.speel,direct:true,slotfilm:1}).then(()=>{klankbeeld(['verhaal']);toon()})}const br=!S.nu.weer&&/^[369]$/.test(nh)&&S.brief<=nh?nh:0;if(br){S.brief=br;bewaar()}
 decor(g.id==='black-tower'?'troon':g.bg);const i=G.indexOf(g),nieuw=vers.length?vers:S.log.filter(l=>l.k==='relik'&&l.t>=(S.geb[g.id].t||0)-3000&&!S.nu.weer).map(l=>l.i).slice(-6);
 el.innerHTML='<div class="rk-toneel breed"><h1>'+esc(g.id==='black-tower'?T.einde:g.n)+' <span class="rk-vink">✓</span></h1><div class="rk-oogst">'+schervenbord(i,'groot')+'<div>'+praat('ridder',S.nu.g?'win':'opgelucht',g.loon)+'<p class="rk-haak"><b>'+T.sch_n.replace(/\bN\b/,heel())+'</b>'+(i===9||!klaar(G[i+1].id)?' '+esc(T['sh_'+i]):'')+'</p></div></div>'+(br?'<div class="rk-brief"><h2>✉ '+T.br_t+'</h2>'+praat('zwart',['','stoer','denk','luister'][br/3],T['br_'+br])+'</div>':'')+(S.nu.hulp?'<p class="rk-klein">'+T.hulpduel+'</p>':'')+(nieuw.length?'<h2>'+(new Set(nieuw).size>1?T.verdiend:T.verdiend1)+'</h2><ul class="rk-buit">'+[...new Set(nieuw)].map(i=>'<li>'+relikBeeld(i)+'<b>'+esc(D.relik[i-1][0])+'<small>'+esc(D.relik[i-1][2]||'')+'</small></b></li>').join('')+'</ul>':'')+'<div class="rk-rij">'+(D.mys.spoor.some(x=>x.r===g.id)&&!S.spoor.includes(g.id)?KN('lM','🔍 '+T.mys_nieuw):'')+KN('lK',T.naarkaart,i<9&&!klaar(G[i+1].id)?'':'hoofd')+(i<9&&!klaar(G[i+1].id)?KN('lV',esc(G[i+1].n)+' ›','hoofd'):'')+'</div></div>';const lv=$('#lV');if(lv)lv.onclick=()=>{vers=[];S.nu=null;bewaar();vertrek(G[i+1].id)};
 const lm=$('#lM');if(lm)lm.onclick=()=>{vers=[];S.nu=null;bewaar();ga('mysterie/'+g.id)};
 $('#lK').onclick=()=>{vers=[];S.nu=null;bewaar();ga('kaart')};if(feestje){feestje=false;feest()}
}
/* ================= HET LEVENDE SCHAAKBORD ================= */
/* Regels in rijk-bord.mjs. Hier: het scherm, de sterren en de uitleg als je gezien wordt. Op een breed scherm in de loopwereld, anders plat. */
const sterren=n=>'<span class="rk-ster" aria-label="'+n+' / 3">'+[1,2,3].map(i=>'<i class="'+(i<=n?'aan':'')+'">★</i>').join('')+'</span>',bordOpen=(id,n)=>open(id);
/* ---- De draak: drie rondes op het levende bord, terwijl zij rij na rij in vuur zet. ---- */
const draakBeeld=(n,k='')=>'<img class="rk-dk '+k+'" src="'+D.deel+'assets/rijk/draak-'+n+'.webp" width="1000" height="667" alt="">';
function draakPoort(dan){
 decor('berg');el.innerHTML='<div class="rk-toneel rk-draak">'+draakBeeld(1)+'<h1>'+T.dk_t+'</h1><p>'+esc(T.dk_d)+'</p><div class="rk-rij">'+KN('dkL',T.dk_later,'stil')+KN('dkG','🔥 '+T.dk_ga,'hoofd')+'</div></div>';K.speel('brul');
 $('#dkL').onclick=dan;$('#dkG').onclick=()=>draakRonde(S.draak%3,dan);$('#dkG').focus({preventScroll:true});
}
function draakRonde(n,dan){bordspel('draak',n,{klaar:()=>{S.draak=Math.max(S.draak,n+1);bewaar();scrollTo(0,0);n<2?draakRonde(n+1,dan):draakWint(dan)}})}
function draakWint(dan){
 WERELD?.slaap();$('#rkHud').hidden=true;document.body.dataset.scherm='verhaal';decor('berg');el.innerHTML='<div class="rk-toneel rk-draak">'+draakBeeld(4)+'<h1>'+T.dk_t+' <span class="rk-vink">✓</span></h1><p>'+esc(T.dk_win)+'</p><div class="rk-rij">'+KN('dkV',T.volgende,'hoofd')+'</div></div>';feest();$('#dkV').onclick=dan;$('#dkV').focus({preventScroll:true});
}
function bordKeuze(id,n){
 n=Number(n);if(id==='draak'){if(!open('dragon-mountain'))return ga('bord');return D.borden.draak[n]?draakRonde(n,()=>ga('bord')):draakPoort(()=>ga('bord'))}
 if(geb(id)&&D.borden[id][n]&&bordOpen(id,n))return bordspel(id,n,{klaar:()=>{const g=G.findIndex(g=>g.id===id),v=n<2?[id,n+1]:G[g+1]&&open(G[g+1].id)?[G[g+1].id,0]:null;ga(v?'bord/'+v.join('/'):'bord')}});
 decor('zwart');const som=Object.values(S.ster).reduce((a,b)=>a+b,0);
 el.innerHTML='<div class="rk-blad"><h1>'+T.lb+'</h1><p class="rk-lood">'+T.lb_d+'</p><p class="rk-klein">★ '+som+' / 90</p><div class="rk-borden">'+G.map(g=>'<section class="'+(open(g.id)?'':'dicht')+'"><h2>'+esc(g.n)+'</h2><div>'+[0,1,2].map(i=>bordOpen(g.id,i)?'<a class="rk-knop" href="#bord/'+g.id+'/'+i+'">'+(i+1)+sterren(S.ster[g.id+i]||0)+'</a>':'<span class="rk-knop op-slot">🔒</span>').join('')+'</div></section>').join('')+'<section class="draak'+(open('dragon-mountain')?'':' dicht')+'"><h2>'+T.dk_t+'</h2><div>'+(open('dragon-mountain')?'<a class="rk-knop" href="#bord/draak">🐉 '+(S.draak?S.draak+'/3 ':'')+T.dk_ga+'</a>':'<span class="rk-knop op-slot">🔒</span>')+'</div></section></div></div>';
}
/* ---- Het bord van bovenaf: een gewoon schaakbord, maar levend. Alles is lichte SVG, de stukken blijven de gewone schaakstukken. ---- */
const PB={
 struik:i=>{const b=D.thema?['#d6409a','#f07cc0']:['#fff','#ffe9a8'],h=n=>((i*37+n*53)%11)-5;return '<svg class="dk" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="35" cy="37" rx="27" ry="25" fill="#0004"/><g stroke="#1f4319" stroke-width="1.6"><g fill="#2f6b2a"><circle cx="20" cy="22" r="13"/><circle cx="43" cy="20" r="13"/><circle cx="47" cy="41" r="13"/><circle cx="22" cy="44" r="14"/></g><g fill="#458a37"><circle cx="'+(32+h(1)/2)+'" cy="'+(31+h(2)/2)+'" r="16"/></g></g><g fill="#74b552"><circle cx="'+(26+h(3)/2)+'" cy="25" r="6"/><circle cx="17" cy="19" r="4"/><circle cx="41" cy="17" r="4"/><circle cx="19" cy="41" r="4"/></g>'+[1,2,3,4].map(n=>'<circle cx="'+(32+Math.cos(n*1.7+i)*18)+'" cy="'+(32+Math.sin(n*1.7+i)*17)+'" r="3.4" fill="'+b[n%2]+'" stroke="#0003"/>').join('')+'</svg>'},
 rots:i=>'<svg class="dk" viewBox="0 0 64 64" aria-hidden="true" style="transform:rotate('+i%4*90+'deg)"><ellipse cx="35" cy="38" rx="27" ry="23" fill="#0005"/><path d="M8 33C6 20 17 9 30 8c14-1 25 8 26 21 1 14-9 25-24 26C18 56 9 47 8 33z" fill="#6f6a66" stroke="#34302e" stroke-width="2"/><path d="M13 31c-1-11 8-18 18-18 9 0 16 5 17 12-7-4-13-3-18 1-6 5-10 9-17 5z" fill="#a09a93"/><path d="M19 23c3-5 9-7 14-6" stroke="#cfc9c0" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M30 26c4 6 3 12 9 18M39 44l-6 7M39 44l9-1" stroke="#45403d" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M45 47c-8 6-18 7-26 2 3-5 8-3 12-1 5 2 9 1 14-1z" fill="#5f8f3c"/><circle cx="55" cy="48" r="5" fill="#8a847e" stroke="#34302e" stroke-width="1.5"/></svg>',
 juweel:k=>'<svg class="dk pb-juweel" viewBox="0 0 64 64" aria-hidden="true" style="--n:'+k+'"><ellipse cx="32" cy="55" rx="14" ry="4" fill="#0005"/><g stroke="#ffe08a" stroke-width="2" stroke-linejoin="round"><path d="M14 24 23 12h18l9 12-18 27z" fill="#1c63d6"/><path d="M14 24h36L41 12H23z" fill="#69adff"/><path d="m24 24 8-12 8 12-8 27z" fill="#a9d4ff"/></g><path class="gl" d="M46 8v10M41 13h10" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
 pad:(B,k)=>{const p=B.wacht[k].pad;return p.length<2?'':'<polyline points="'+p.map(i=>(i%8*100+50)+','+((i>>3)*100+50)).join(' ')+'"/>'+[p[0],p.at(-1)].map(i=>'<circle cx="'+(i%8*100+50)+'" cy="'+((i>>3)*100+50)+'" r="13"/>').join('')}};
const pbVeld=i=>el.querySelector('.pz-bord [data-i="'+i+'"]');
function pbSchuif(van,naar,ms=300,boog=0){const a=pbVeld(van),b=pbVeld(naar),g=b?.querySelector('svg.w,svg.b');if(!a||!g||van===naar||stil())return;const x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),dx=x.left-y.left,dy=x.top-y.top;b.style.zIndex=5;g.animate([{transform:'translate('+dx+'px,'+dy+'px)'},...(boog?[{transform:'translate('+dx/2+'px,'+(dy/2-boog)+'px) scale(1.16)',offset:.5}]:[]),{transform:'none'}],{duration:ms,easing:'cubic-bezier(.3,.1,.3,1)'}).onfinish=()=>b.style.zIndex=''}
function pbVonk(i,kl,n=12){const b=pbVeld(i);if(!b||stil())return;b.style.zIndex=6;for(let k=0;k<n;k++){const s=document.createElement('span');s.className='pb-vonk';s.style.background=kl;b.append(s);const h=k/n*6.28,w=b.clientWidth*(.5+Math.random()*.6);s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(h)*w+'px),calc(-50% + '+Math.sin(h)*w+'px)) scale(.2)',opacity:0}],{duration:560+Math.random()*250,easing:'ease-out',fill:'both'}).onfinish=()=>s.remove()}}
function bordspel(id,n,{intro=null,meter:mt=null,klaar}){
 const L=D.borden[id][n],B=LB.lees(L),sl=id+n,r=ronde;let s=LB.begin(B),oud=[],gez=0,tips=0,oog=true,dk=id==='draak',bericht=intro?.i||(dk&&!n?T.dk_i:''),bezig=false,einde=0,tip=null,fout=null,plat=!S.loop||S.plat!==0,stand=null;if(!dk)K.sfeer('sluip');decor(dk?'berg':'wolken');
 const naamV=i=>'abcdefgh'[i%8]+(B.h-(i>>3)),doelen=()=>bezig||einde?[]:LB.zetten(B,s);
 /* Poort open, maar nog bewaakt: dat moet je zien en lezen. */
 const alles=(1<<B.juweel.length)-1,waak=(q=s)=>{if(einde||q.j!==alles)return null;const w=LB.bewaakt(B,q).get(B.uit);return w?{k:w.k,t:w.t,i:LB.waar(B,q,w.k),uit:B.uit}:null},waakTekst=w=>{let q=s,sla=false;for(const i of LB.losOp(B,s)||[]){const z=LB.zet(B,q,i);if(z.sla?.k===w.k)sla=true;q=z.s}return T.lb_waakt.replace(/\bN\b/,D.stuk[w.t.toUpperCase()]).replace(/\bM\b/,naamV(w.i))+' '+(sla?T.lb_waakt_s:B.wacht[w.k].pad.length>1?T.lb_waakt_w:'')};
 const zuilOver=()=>{const l=Object.entries(B.zuil||{}).filter(([i,z])=>z&&z.toUpperCase()!==s.t);return !einde&&l.length?l[0][1]:''};
 const chips=()=>'<p class="rk-chips"><span title="'+T.lb_juweel+'">💎 '+B.juweel.filter((_,k)=>s.j>>k&1).length+'/'+B.juweel.length+'</span><span>'+T.lb_zetten+' '+oud.length+' <small>('+T.lb_par+' '+L.par+')</small></span><span>'+{K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'}[s.t]+' '+D.stuk[s.t]+' <small>· '+T['bw_'+s.t]+'</small></span></p>';
 const paneel=()=>(mt?meter(...mt):'')+(dk&&plat?draakBeeld(einde?4:fout?.vuur?3:2,'klein'):'')+'<h2 class="rk-spelnaam">'+(dk?'🐉 '+T.dk_t+' · '+(n+1)+'/3':'♟ '+T.lb+' · '+(n+1))+'</h2>'+(einde?'<div class="rk-kader">'+sterren(einde)+'<p class="rk-vraag">'+T['lb_ster'+einde]+'</p><div class="rk-rij">'+KN('bO','↻ '+T.probeer)+KN('bV',T.volgende+' ›','hoofd')+'</div></div>':'<div class="rk-kader">'+chips()+'<p class="rk-uit'+(fout?' mis':'')+'" role="status" aria-live="polite">'+esc(bericht||(dk?T.dk_i:T.lb_doel))+'</p>'+(zuilOver()?'<p class="rk-zuiluitleg"><i aria-hidden="true">'+stuk(zuilOver())+'</i>'+T.lb_zuil+'</p>':'')+'<div class="rk-rij">'+KN('bG','👁 '+T.lb_oog,oog?'aan':'',' aria-pressed="'+oog+'"')+KN('bT','💡 '+T.tip)+KN('bZ','↶ '+T.terugzet,'',oud.length?'':' disabled')+(plat?'':KN('bP','▦ 2D','stil'))+'</div></div>')+(plat&&!einde?'<button type="button" id="bP" class="rk-driedee"><img src="'+D.map+'wolken.webp" alt=""><span>🏰 '+T.lb_3d+'</span></button>':'');
 const bind=w=>{const o=(i,f)=>{const b=w.querySelector('#'+i);if(b)b.onclick=f};o('bO',()=>{s=LB.begin(B);oud=[];gez=tips=einde=0;fout=tip=null;bericht='';teken(1)});o('bV',klaar);o('bG',()=>{oog=!oog;teken()});o('bZ',()=>{if(bezig||!oud.length)return;s=oud.pop();fout=tip=null;bericht='';teken(1)});
  o('bT',()=>{if(bezig)return;const w=LB.losOp(B,s);tips++;if(!w){bericht=T.lb_vast;tip=null}else{tip=w[0];bericht=T.lb_tip.replace('N',naamV(w[0]))}fout=null;teken()});o('bP',()=>{S.plat=plat?0:1;if(plat)S.loop=1;plat=!plat;bewaar();teken(1)})};
 const bijwerk=()=>{const vuur=einde?[]:LB.brandt(B,s),g=oog&&!einde?[...LB.bewaakt(B,s).keys()].filter(i=>!B.muur.has(i)):[];for(let i=0;i<64;i++)if(vuur.includes(i>>3)&&!g.includes(i))g.push(i);return {vuur,doelen:doelen(),gevaar:g,lijnen:oog&&!einde?[...LB.bewaakt(B,s)].filter(([i])=>!B.muur.has(i)).map(([i,w])=>[w.i,i,w.t]):[],tip,fout,waak:waak()}};
 const teken=(vers=0)=>{
  if(r!==ronde)return;const x=bijwerk();
  if(plat){WERELD?.slaap();$('#rkHud').hidden=true;document.body.dataset.scherm='verhaal';const b=Array(64).fill(null);for(const w of LB.wachters(B,s))b[w.i]=w.t;b[s.i]=s.t;
   el.innerHTML='<div class="rk-spel"><div class="rk-bord">'+bord({b,c:'w',rights:'-',ep:-1},{doel:x.doelen,tip:tip===null?[]:[tip],merk:[],goed:[]})+'</div><div class="rk-zij">'+'<a class="rk-terug" href="#'+terugDoel+'"><i aria-hidden="true">‹</i> '+T.terug+'</a>'+''+paneel()+'</div></div>';
   el.querySelectorAll('.pz-bord [data-i]').forEach(b=>{const i=+b.dataset.i;b.classList.remove('s');if(B.muur.has(i)){b.classList.add('muur');b.insertAdjacentHTML('beforeend',(i*7+(i>>3))%3?PB.struik(i):PB.rots(i))}const jw=B.juweel.indexOf(i);if(jw>=0&&!(s.j>>jw&1))b.insertAdjacentHTML('beforeend',PB.juweel(jw));if(x.vuur.includes(i>>3)){b.classList.add('gloed');b.insertAdjacentHTML('beforeend','<span class="pb-vuur" style="--n:'+i%8+';background-image:url('+D.deel+'assets/rijk/vuur.webp)"></span>')}else if(x.gevaar.includes(i))b.classList.add('gevaar');if(i===B.uit){b.classList.add('poort');b.insertAdjacentHTML('afterbegin','<span class="pb-poort'+(s.j===alles?' open':'')+'"></span>')}if(i===s.i)b.classList.add('ik');if(B.zuil[i]&&i!==s.i)b.insertAdjacentHTML('beforeend','<em>'+stuk(B.zuil[i])+'</em>');if(fout&&(i===fout.i||i===fout.jij)||x.waak&&i===x.waak.i)b.classList.add('v');b.onclick=()=>doe(i)});const pb=el.querySelector('.pz-bord');pb.classList.add('levend');const lp=LB.wachters(B,s).map(w=>PB.pad(B,w.k)).join('');if(lp)pb.insertAdjacentHTML('beforeend','<svg class="pb-rondes" viewBox="0 0 800 800" aria-hidden="true">'+lp+'</svg>');
   /* wat verschoof sinds de vorige tekening, glijdt naar zijn nieuwe veld */
   const nu={i:s.i,w:Object.fromEntries(LB.wachters(B,s).map(w=>[w.k,w.i]))};if(!stand||vers)mannetje(nu.i);else{mannetje(nu.i,stand.i,stand.i===nu.i?0:s.t==='N'?460:Math.min(620,300+Math.hypot(stand.i%8-nu.i%8,(stand.i>>3)-(nu.i>>3))*70),s.t==='N'?26:0);for(const k in nu.w)if(k in stand.w)pbSchuif(stand.w[k],nu.w[k],460,12)}stand=nu;bind(el);return}
  document.body.dataset.scherm='wereld';el.innerHTML='';const h=$('#rkHud');h.hidden=false;h.innerHTML='<div class="rk-gids bordgids">'+paneel()+'</div>';bind(h);toonW(vers,x);
 };
 const toonW=async(vers,x)=>{try{await laadWereld();if(r!==ronde)return;if(location.hostname==='localhost')window.rkTik=doe;WERELD.bord(B,s,{...x,vers,held:S.held,wachters:LB.wachters(B,s),tik:doe})}catch(e){console.warn(e);plat=true;S.plat=1;teken()}};
 const doe=async i=>{
  if(bezig||einde||!doelen().includes(i))return;bezig=true;tip=fout=null;bericht='';const voor=s,q=LB.zet(B,s,i);oud.push(voor);s=q.s;
  if(!plat){try{await WERELD.bordZet(B,voor,q,i)}catch{}}if(r!==ronde)return;
  if(dk&&!q.klaar){setTimeout(()=>K.speel('brul'),plat?0:120);if(plat)for(const y of LB.brandt(B,voor))for(let x=0;x<8;x++)setTimeout(()=>pbVonk(y*8+x,x%2?'#ff8a2a':'#ffd25a',7),60+x*22)}
  setTimeout(()=>K.speel(q.gezien?'gezien':q.sla?'slag':q.s.t!==voor.t?'poort':q.s.j!==voor.j?'juweel':plat?'zet':'sluip'),plat?0:280);
  if(q.gezien){gez++;fout={...q.gezien,jij:i};bericht=q.gezien.vuur?T.dk_v:T.lb_gezien.replace('N',D.stuk[q.gezien.t.toUpperCase()]).replace('M',naamV(q.gezien.i))+' '+T['lb_'+q.gezien.t];if(plat){teken();await new Promise(f=>setTimeout(f,360));if(r!==ronde)return;const g=!q.gezien.vuur&&pbVeld(q.gezien.i)?.querySelector('svg.b'),a=pbVeld(q.gezien.i),b=pbVeld(i),bord=el.querySelector('.pz-bord');if(g&&b&&!stil()){const x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),v='translate('+(y.left-x.left)+'px,'+(y.top-x.top)+'px)';a.style.zIndex=7;g.animate([{transform:'none'},{transform:'scale(1.18)',offset:.25},{transform:v+' scale(1.1)',offset:.55},{transform:v,offset:.8},{transform:'none'}],{duration:1350,easing:'ease-in-out'});setTimeout(()=>{b.querySelectorAll('svg.w,.pb-held').forEach(x=>x.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.3) rotate(40deg)'}],{duration:260,fill:'both'}));pbVonk(i,'#ff5a40',14);bord.animate([{transform:'none'},{transform:'translate(5px,-4px)'},{transform:'translate(-5px,3px)'},{transform:'none'}],{duration:240})},700)}await new Promise(f=>setTimeout(f,1500));if(r!==ronde)return}s=oud.pop();bezig=false;teken(1);return}
  bezig=false;if(q.klaar){einde=oud.length<=L.par+2&&!gez&&!tips?3:oud.length<=L.par+8&&gez<3&&tips<4?2:1;if(!dk)S.ster[sl]=Math.max(S.ster[sl]||0,einde);opgelost('levend',sl,einde===3);feest()}
  else if(q.s.t!==voor.t)bericht=T.lb_wordt.replace('N',D.stuk[q.s.t]);else if(q.sla)bericht=T.lb_sla;else if(q.s.j!==voor.j)bericht=q.s.j===(1<<B.juweel.length)-1?T.lb_open:T.lb_pak;if(!einde){const w=waak();if(w)bericht=waakTekst(w);else if(q.sla&&waak(voor))bericht=T.lb_vrij}teken(0);if(plat){if(q.s.j!==voor.j)setTimeout(()=>pbVonk(i,'#7db8ff'),230);if(q.sla)setTimeout(()=>pbVonk(i,'#5b4a70',14),230);if(q.s.t!==voor.t||q.klaar)setTimeout(()=>pbVonk(i,'#ffd25a',18),230)}
 };
 teken(1);
}
/* ================= HET MYSTERIE ================= */
/* Negen sporen, acht verdachten. De speler streept zelf weg; het spel verraadt nooit wie er nog over is. */
const naamM=k=>k===D.mys.dader?T.mys_steen:naam(k),kopM=k=>k===D.mys.dader?'<span class="rk-steen"><img src="'+D.map+'gezicht-steen.webp" alt=""></span>':kop(k);
const vindSpoor=r=>{if(!D.mys.spoor.some(x=>x.r===r)||S.spoor.includes(r))return;S.spoor.push(r);zakPlus('g');opgelost('detect','spoor:'+r,true)};
/* Het onderzoeksbord: bovenaan acht even grote portretten, eronder negen briefjes. Elke gevonden aanwijzing geeft één kans om iemand te beschuldigen; je hoeft dus niet alles uit te spelen. */
let verdacht='';
function mysterie(id){
 if(S.opgelost&&!id)return zaak();const M=D.mys;if(id&&!S.loop&&open(id)){vindSpoor(id);return ga('mysterie')}
 decor('kaartkamer');const n=S.spoor.length,kans=n>=M.spoor.length?1:Math.max(0,Math.floor(n/3)-(S.klacht||0)),groot=k=>{const x=naamM(k);return esc(x[0].toUpperCase()+x.slice(1))},v=verdacht,vweg=S.streep.includes(v);
 el.innerHTML='<div class="rk-blad rk-onderzoek"><h1>'+T.mys_t+'</h1><p class="rk-lood">'+(S.opgelost?T.mys_op:esc(KIND?kort(T.mys_i):(T.mys_i.match(/[^.!?。！？।]+[.!?。！？।]\s*/g)||[T.mys_i]).slice(0,2).join('')))+'</p>'
  +'<div class="rk-lijst">'+Object.keys(M.wie).map(k=>'<button type="button" data-v="'+k+'" aria-pressed="'+(v===k)+'" class="'+(S.opgelost?k===M.dader?'dader':'weg':S.streep.includes(k)?'weg':'')+'">'+kopM(k)+'<b>'+groot(k)+'</b></button>').join('')+'</div>'
  +'<div class="rk-vonnis">'+(S.opgelost?'':v?'<p><b>'+groot(v)+'</b> '+esc(M.wie[v])+'</p><div class="rk-rij">'+KN('mW',vweg?'↶ '+T.mys_terug:'✕ '+T.mys_weg)+(vweg?'':KN('mK','⚖ '+T.mys_klaag.replace(/\bN\b/,esc(naamM(v))),'hoofd'+(kans?'':' uit')))+'</div>':'<p>'+T.mys_tik+'</p>')+(S.opgelost?'':'<p class="rk-kans">'+(kans?T.mys_kans.replace(/\bN\b/,'<b>'+kans+'</b>'):T.mys_eerst)+'</p>')+'</div>'
  +'<h2>'+T.mys_sporen+' '+n+'/'+M.spoor.length+'</h2><ol class="rk-briefjes">'+[...M.spoor].sort((a,b)=>S.spoor.includes(b.r)-S.spoor.includes(a.r)).map(x=>{const g=geb(x.r);return S.spoor.includes(x.r)?'<li class="af"><p>'+esc(x.z)+'</p></li>':'<li><a href="#'+(S.loop?'wereld/':'mysterie/')+x.r+'"><i aria-hidden="true">?</i><span>'+esc(g.n)+'</span></a></li>'}).join('')+'</ol></div>';
 const weer=()=>{const y=scrollY;mysterie();scrollTo(0,y)};
 el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{if(S.opgelost)return;const k=b.dataset.v;verdacht=verdacht===k?'':k;K.speel('zet');weer();el.querySelector('[data-v="'+k+'"]').focus({preventScroll:true})});
 const wg=$('#mW');if(wg)wg.onclick=()=>{S.streep=vweg?S.streep.filter(x=>x!==v):[...S.streep,v];bewaar();verdacht='';weer()};
 const kn=$('#mK');if(kn)kn.onclick=()=>{if(!kans){K.speel('fout');const p=$('.rk-kans');if(p&&!stil())p.animate([{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'none'}],{duration:260});return}
  const k=v;verdacht='';scrollTo(0,0);if(k===M.dader){S.opgelost=1;schrijf('mysterie');bewaar();feest();return gesprek('paleis',M.einde,[['mV',T.naarkaart,'',()=>ga('kaart')],['mN','🔍 '+T.z_t,'hoofd',()=>ga('mysterie')]])}
  S.klacht=(S.klacht||0)+1;if(!S.streep.includes(k))S.streep.push(k);bewaar();const x=M.spoor.find(x=>x.uit===k);gesprek(geb(x.r).bg,[[k,'streng',T.mys_nee+(S.spoor.includes(x.r)?' '+x.z:'')]],[['mV',T.volgende,'hoofd',mysterie]])};
}
/* Na de Fluisteraar komt er telkens een nieuwe zaak: een logisch raadsel uit rijk-zaak.mjs. Elke opgeloste schaakpuzzel geeft een aanwijzing. */
const VERD=['fabiaan','joris','machteld','roderik','anselmus','isabeau','liam'],KLOK=['🕗','🕘','🕙','🕚'];let zaakV='',zaakNu=null;
const zaakData=()=>{const z=S.zaak??={s:1+Math.floor(Math.random()*2e9),n:S.niveau??0,k:0,m:'0'.repeat(32),af:0};if(zaakNu?.s!==z.s)zaakNu={s:z.s,...maakZaak(z.s,z.n)};return zaakNu};
function zaak(){
 const Z=zaakData(),z=S.zaak;bewaar();decor('kaartkamer');const n=Math.min(Z.l.length,2+z.k),wie=v=>VERD[Z.wie[v]],nm=v=>esc(naam(wie(v))),
  gz=v=>'<span class="zk-kop">'+kop(wie(v))+'<small>'+nm(v)+'</small></span>',pl=(i,k='')=>{const g=G[Z.plek[i]];return '<span class="zk-plek '+k+'"><i style="background-image:url('+D.map+'kaart.webp);background-position:'+g.x+'% '+Math.max(0,g.y-4)+'%"></i><small>'+esc(g.n)+'</small></span>'},uu=i=>'<span class="zk-uur"><i>'+KLOK[i]+'</i><small>'+Z.uur[i]+':00</small></span>',
  is='<b class="zk-is">✓</b>',niet='<b class="zk-niet">✕</b>',kaartje=c=>({wp:()=>gz(c[1])+is+pl(c[2]),np:()=>gz(c[1])+niet+pl(c[2]),wu:()=>gz(c[1])+is+uu(c[2]),nu:()=>gz(c[1])+niet+uu(c[2]),up:()=>uu(c[1])+is+pl(c[2]),nup:()=>uu(c[1])+niet+pl(c[2]),l:()=>gz(c[1])+'<em>'+T.z_later+'</em>'+gz(c[2])})[c[0]](),
  opl=i=>{const v=i>>3,k=i&7;return k<4?Z.p[v]===k:Z.u[v]===k-4},vak=i=>{const w=z.af?(opl(i)?'2':'1'):z.m[i],v=i>>3,k=i&7;return '<td class="'+(k===4?'grens':'')+'"><button type="button" data-z="'+i+'" class="w'+w+'"'+(z.af?' disabled':'')+' aria-label="'+nm(v)+', '+(k<4?esc(G[Z.plek[k]].n):Z.uur[k-4]+':00')+': '+['–','✕','✓'][w]+'">'+['','✕','✓'][w]+'</button></td>'};
 el.innerHTML='<div class="rk-blad rk-zaak"><header><img src="'+D.deel+'assets/rijk/zaal2/'+Z.buit+'.webp" alt="'+esc(T['g'+Z.buit])+'"><div><h1>'+T.z_t+' '+(S.zaken+(z.af===1?0:1))+'</h1><p>'+T.z_i+'</p></div><div class="zk-waar"><small>'+T.z_plek+'</small>'+pl(Z.pd,'groot')+'</div></header>'
  +(z.af?'<div class="zk-einde '+(z.af===1?'goed':'fout')+'">'+kop(wie(Z.dader),'schrik')+'<p>'+(z.af===1?'⭐ '+T.z_goed+' <b>'+nm(Z.dader)+'</b>':T.z_fout.replace(/\bN\b/,'<b>'+nm(Z.dader)+'</b>'))+'<small>'+T.z_n.replace(/\bN\b/,S.zaken)+'</small></p>'+KN('zV',T.z_volg+' ›','hoofd')+'</div>':'')
  +'<div class="zk-twee"><section><h2>'+T.mys_sporen+' '+n+'/'+Z.l.length+'</h2><ol class="zk-sporen">'+Z.l.slice(0,z.af?99:n).map((c,i)=>'<li'+(i===n-1&&z.k?' class="nieuw"':'')+'>'+kaartje(c)+'</li>').join('')+'</ol>'+(z.af||n>=Z.l.length?'':'<a class="rk-knop hoofd" href="#zaakpuzzel">🧩 '+T.z_meer+'</a>')+'</section>'
  +'<section><table class="zk-raster"><thead><tr><td></td>'+[0,1,2,3].map(i=>'<th>'+pl(i,i===Z.pd?'dief':'')+'</th>').join('')+[0,1,2,3].map(i=>'<th class="'+(i?'':'grens')+'">'+uu(i)+'</th>').join('')+'</tr></thead><tbody>'+[0,1,2,3].map(v=>'<tr><th><button type="button" class="zk-wie" data-w="'+v+'" aria-pressed="'+(zaakV===v)+'"'+(z.af?' disabled':'')+'>'+gz(v)+'</button></th>'+[0,1,2,3,4,5,6,7].map(k=>vak(v*8+k)).join('')+'</tr>').join('')+'</tbody></table>'
  +(z.af?'':'<div class="zk-klaag">'+(zaakV===''?'<p>'+T.z_hoe+'</p>':KN('zK','⚖ '+T.mys_klaag.replace(/\bN\b/,nm(zaakV)),'hoofd'))+'</div>')+'</section></div></div>';
 const weer=()=>{const y=scrollY;zaak();scrollTo(0,y)};
 el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const i=+b.dataset.z,a=[...z.m],v=i>>3,k=i&7,g=k<4?0:4;a[i]=String((+a[i]+1)%3);if(a[i]==='2'){for(let q=0;q<4;q++){const x=v*8+g+q,y=q*8+k;if(x!==i&&a[x]!=='2')a[x]='1';if(y!==i&&a[y]!=='2')a[y]='1'}}z.m=a.join('');K.speel('zet');bewaar();weer();el.querySelector('[data-z="'+i+'"]')?.focus({preventScroll:true})});
 el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const v=+b.dataset.w;zaakV=zaakV===v?'':v;K.speel('zet');weer()});
 const kn=$('#zK');if(kn)kn.onclick=()=>{const goed=zaakV===Z.dader;zaakV='';z.af=goed?1:2;if(goed){S.zaken++;zakPlus();feest()}else K.speel('verlies');bewaar();scrollTo(0,0);zaak()};
 const zv=$('#zV');if(zv)zv.onclick=()=>{S.zaak=null;zaakV='';bewaar();scrollTo(0,0);zaak()};
}
async function zaakpuzzel(){
 if(!S.opgelost)return ga('mysterie');const Z=zaakData();if(S.zaak.af||2+S.zaak.k>=Z.l.length)return ga('mysterie');decor('kaartkamer');const r=ronde;try{await laad()}catch{return ga('mysterie')}if(r!==ronde)return;const th=[['mate','fork','vision'],['mate','fork','mate2'],['mate2','fork','pin'],['mate2','tactic','mate2']][S.niveau??0][S.zaak.k%3],x=kiesBank(th,1)[0],o=BOEK.thema[th].l[x.i];
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:o.p,w:o.e,x:o.x,g:'!spoor',i:T.z_meer+'.',puzzel:x,r:o.r},th+x.i,'🔍 '+T.z_meer,(2+S.zaak.k)/Z.l.length,()=>{S.zaak.k++;bewaar();K.speel('kist');ga('mysterie')});
}
/* ================= RONDLOPEN ================= */
/* De wereld toont enkel wie de volgende opdracht heeft; het verhaal hierboven beslist wat er gebeurt. */
let WERELD=null,Wbezig=null,hier='';
const spreker=s=>s.k==='zeg'?s.r[0][0]:s.g||'ridder';
function doelVan(id){const n=S.nu,L=D.level[id],g=geb(id);if(n?.r!==id||n.f==='loon')return null;const l=stappen(g);if(n.f==='stap'&&n.i<l.length){const w=spreker(l[n.i]),h=hoofdstuk(l).filter(i=>i<=n.i).length-1;return {g:w,f:D.figuur[w],plek:L.post[h%L.post.length]}}return {g:g.gast,f:D.figuur[g.gast],plek:L.poort,duel:1}}
const laadWereld=async()=>{WERELD??=await (Wbezig??=import('./rijk-wereld.mjs?v=d73b6df0').then(m=>m.maakWereld({houder:$('#rkWereld'),app:D.deel,map:D.map,coach:D.coach,beeld:D.beeld,level:D.level,vloer:D.vloer,stil,op:{
  kistOpen:i=>S.schat.includes(i),klank:(n,x)=>K.speel(n,x),spel:i=>ga('proef/'+hier+'/'+i),plek:(x,y)=>{K.speel('stap');$('.rk-welkom')?.click();{const o=$('#hudOnder');if(o?.querySelector('.rk-praat')){o.innerHTML='';knopHUD(nabij)}}S.plek={r:hier,x,y};if(!wereld.t)wereld.t=setTimeout(()=>{wereld.t=0;bewaar()},900)},dichtbij:q=>knopHUD(q),doe:q=>doe(q),waar:LB.waar,deurNaam}})))};
async function wereld(id){
 id=geb(id)?.id||S.nu?.r||S.plek?.r;if(!id||!open(id))return ga('kaart');if(!S.loop&&(S.nu?.r===id||geb(id).kamer))return ga(S.nu?'verhaal':'kaart');
 deuren(id);if(id==='castle-clouds'&&!deuren('castle-vaults').some(d=>d.naar===id))return ga('wereld/castle-vaults');const g=geb(id);decor('veld/'+id);K.sfeer(g.kamer||g.id);el.innerHTML='';const r=ronde,hud=$('#rkHud');$('#rkWereld').dataset.laadt=T.laadt;hud.innerHTML='<p class="rk-laden">'+T.laadt+'</p>';
 try{await laadWereld()}
 catch(e){Wbezig=null;console.warn('wereld',e);if(r!==ronde)return;S.loop=0;bewaar();melding(T.nietgelukt);$('#rkHud').hidden=true;return S.nu?ga('verhaal'):ga('kaart')}
 if(r!==ronde||!location.hash.startsWith('#wereld'))return;const d=doelVan(id);hier=id;nabij=null;
 const n=S.nu?.r===id?S.nu:null,l=stappen(g),v=n?(n.f==='stap'?n.i:l.length)/(l.length+1):1;
 hud.innerHTML='<div class="rk-gids"><strong>'+esc(g.n)+'</strong>'+stappenrij(id)+'<p id="hudDoel" role="status"></p><div class="rk-wijzer"><button type="button" class="rk-knop" id="hudVorig" aria-label="'+T.vorigezet+'">‹</button><button type="button" class="rk-knop" id="hudLoop"></button><button type="button" class="rk-knop" id="hudVolg" aria-label="'+T.volgende+'">›</button></div><span class="rk-boeken">'+(D.mys.spoor.some(x=>x.r===id)?'<a href="#mysterie" aria-label="'+T.mys_sporen+'">🔍 <b id="hudSpoor">'+(S.spoor.includes(id)?'✓':'0/1')+'</b></a>':'')+'<a class="rk-boek" href="#vrienden" aria-label="'+T.vb+'">📗 <b>'+S.ken.filter(f=>D.level[id].w.some(w=>w.f===f)).length+'/'+D.level[id].w.length+'</b></a>'+vondstTel(id)+merkKnop(id)+'<button type="button" class="rk-boek" id="hudZak" aria-label="'+T.zk_t+'">🎒 <b>'+(S.zak.g+S.zak.s+S.zak.z)+'</b></button></span></div>'+(uitlegNodig()?'<p class="rk-uitleg" id="hudUitleg">'+T.bediening+'</p>':'')+'<div id="hudOnder"></div>';
 $('#hudZak').onclick=zakVenster;if($('#hudSpeel'))$('#hudSpeel').onclick=()=>{/* elke tik brengt je naar de volgende met een spel; wat je nog niet won eerst */const m=merkLijst(id),l=m.flatMap((x,n)=>x?[n]:[]).sort((a,b)=>m[a]-m[b]||(SPELWIE[D.level[id].w[b].f]==='land')-(SPELWIE[D.level[id].w[a].f]==='land')),k=speelBeurt[id]||0;speelBeurt[id]=k+1;WERELD.naar(l[k%l.length])};S.hier=g.kamer||id;wijzers(id,d);WERELD.toon(id,{vers:versDeur,plek:S.plek?.r===id?[S.plek.x,S.plek.y]:null,speler:S.held,doel:d,mee:S.mee,blad:D.blad[S.mee]||0,uitd:g.kamer?0:uitdager(id),merk:merkLijst(id),vondst:vondstAf(id),spoor:D.mys.spoor.some(x=>x.r===id)&&!S.spoor.includes(id)?1:0});setTimeout(()=>$('#hudUitleg')?.remove(),9000);if(versDeur)versDeur=0;else welkom(id,g,d);
 if(net){net=false;WERELD.kistOpen();K.speel('kist')}
}
/* Een deur met een slot verschijnt pas als je die bewoner verslagen hebt. */
/* De veerman roeit je door de mist naar de hut. Tikken slaat de overtocht over. */
function roei(dan,terug=false){if($('.rk-vaart:not(.weg)'))return;if(stil())return dan();const o=document.createElement('button');o.type='button';o.className='rk-vaart'+(terug?' terug':'');o.setAttribute('aria-label',T.verder||'›');o.innerHTML='<span class="va-beeld" style="background-image:url('+D.map+'veld/marsh.webp)"></span><i class="va-mist a"></i><span class="va-boot"><span class="va-dein"><img src="'+D.deel+'assets/rijk/boot.webp" alt=""><img class="va-held" src="'+heldBeeld(S.held)+'" alt=""><img class="va-man" src="'+D.deel+'assets/rijk/fig/27-6.webp" alt=""><img src="'+D.deel+'assets/rijk/boot-voor.webp" alt=""></span></span><i class="va-mist b"></i>';document.body.append(o);K.speel('zet');let klaar_=0;const weg=()=>{if(klaar_)return;klaar_=1;dan();o.classList.add('weg');setTimeout(()=>o.remove(),900)};const t0=Date.now();o.onclick=()=>{if(Date.now()-t0>700)weg()};setTimeout(weg,4200)}
let versDeur=0;const deuren=id=>{const L=D.level[id];if(!L.deur)return [];L.alle??=L.deur;return L.deur=L.alle.filter(d=>d.slot===undefined||S.spel.includes(L.w[d.slot].f))};
/* Bij elk binnenkomen: in één zin wat hier te doen is. Tikken of wandelen haalt het weg. */
const watNu=(id,g,d)=>g.kamer?T[id==='castle-tower'?'wm_boek':'wm_kamer']:!d?T.wm_klaar:n_(T[d.duel?'wm_duel':'wm_stap'],naam(d.g),naam(g.gast));
function welkom(id,g,d){const o=document.createElement('button');o.type='button';o.className='rk-welkom';o.innerHTML='<strong>'+esc(g.n)+'</strong><span>'+esc(watNu(id,g,d))+'</span>';const weg=()=>{if(!o.isConnected||o.weg)return;o.weg=1;if(stil())return o.remove();o.animate([{opacity:1},{opacity:0}],{duration:350,fill:'both'}).onfinish=()=>o.remove()};o.onclick=weg;const h=$('#rkHud .rk-gids');if(innerWidth<1240&&h)o.style.top=h.offsetTop+h.offsetHeight+10+'px';$('#rkHud').append(o);setTimeout(weg,6500)}
/* Hoe je loopt, hoef je maar één keer te lezen. */
const uitlegNodig=()=>{try{if(localStorage.getItem('rijk-loopuitleg'))return false;localStorage.setItem('rijk-loopuitleg','1');return true}catch{return false}};
let nabij=null,net=false,beurtW={},volgHUD=null;
/* Een vinger die tijdens het tikken wat verschuift, telt ook als tik: de browser stuurt dan soms geen klik. */
{let knop=null,geklikt=0;const van=e=>e.target.closest?.('#rkHud button');addEventListener('click',()=>{geklikt=performance.now()},true);
addEventListener('pointerdown',e=>{knop=e.pointerType==='touch'?van(e):null},true);
const los_=e=>{const b=knop;knop=null;if(!b||e.pointerType!=='touch')return;const r=b.getBoundingClientRect(),t=performance.now();if(e.clientX<r.left-14||e.clientX>r.right+14||e.clientY<r.top-14||e.clientY>r.bottom+14)return;setTimeout(()=>{if(geklikt<t&&b.isConnected&&!b.disabled&&!b.hidden)b.click()},90)};
addEventListener('pointerup',los_,true)}
/* Met de pijltjes blader je door iedereen in dit gebied: eerst wie op je wacht, dan wie je nog niet sprak, dan de rest. */
/* Waar sta je in dit gebied? Een rij stappen, dan het duel, dan de scherf. */
const stand=id=>{const n=S.nu?.r===id?S.nu:null,m=stappen(geb(id)).length+1;return n?[n.f==='stap'?Math.min(n.i,m-1):m-1,m]:null},hoofdLabel=id=>{const x=stand(id);return '<em class="rk-hoofdlabel">★ <span>'+T.q_h+'</span>'+(x?' '+(x[0]+1)+'/'+x[1]:'')+'</em>'},
 stappenrij=id=>{const x=stand(id),i=G.findIndex(g=>g.id===id),af=klaar(id);if(!x&&!af)return '';const [k,m]=x||[99,stappen(geb(id)).length+1];return '<div class="rk-stappen" role="img" aria-label="'+T.opdracht.replace(/\bN\b/,Math.min(k+1,m)).replace(/\bM\b/,m)+'">'+Array.from({length:m-1},(_,q)=>'<i class="'+(q<k?'af':q===k?'nu':'')+'"></i>').join('')+'<b class="'+(k>=m-1&&!af||k>99?'nu':k>m-1?'af':'')+'">⚔</b><span>'+schervenbord(i,af?'':'nog')+'</span></div>'};
/* Enkel de echte spelletjes (geen schaakopgaven) krijgen een dobbelsteen: 1 = nog te winnen, 2 = gewonnen. */
/* Deze spelletjes draaien in het avontuur zelf; de andere openen in een venster. */const BINNEN=k=>/^(keuken|wortel|schat|land)$/.test(k)||SOORTEN.includes(k);let speelBeurt={};
const merkVan=w=>{const k=SPELWIE[w.f];return w.d||!k||k==='puzzel'||GIFT.includes(w.f)&&!S.gift.includes(GIFT.indexOf(w.f)+1)?0:S.spel.includes(w.f)?2:1},merkLijst=id=>D.level[id].w.map(merkVan),merkTel=id=>{const m=merkLijst(id).filter(Boolean);return m.filter(x=>x>1).length+'/'+m.length},
 vondstAf=id=>(D.level[id].vondst||[]).map((_,i)=>S.vondst.includes(id+':'+i)?1:0),vondstTel=id=>{const l=vondstAf(id);return l.length?'<span class="rk-boek rk-vondst" role="img" aria-label="'+T.vn_t+' '+l.filter(Boolean).length+'/'+l.length+'" title="'+T.vn_t+'">🧩 <b>'+l.filter(Boolean).length+'/'+l.length+'</b></span>':''},
 merkKnop=id=>merkLijst(id).some(Boolean)?'<button type="button" class="rk-boek" id="hudSpeel" aria-label="'+T.sp_zin+'">🎲 <b>'+merkTel(id)+'</b></button>':'';
const biedt=w=>{const k=GIFT.includes(w.f)&&!S.gift.includes(GIFT.indexOf(w.f)+1)?'🧩 '+T.gz_doe:w.d?'🐾 '+(S.dier.includes(w.f)?T.vb_mee:T.vb_doe):SPELWIE[w.f]==='puzzel'?'🧩 '+T.sp_los:SPELWIE[w.f]?'🎲 '+D.spel.n[SPELWIE[w.f]]:'';return '<small class="rk-biedt">'+k+(S.spel.includes(w.f)?' ⭐':'')+'</small>'};
function wijzers(id,d){
 const l=D.level[id].w.map((w,i)=>({w,i})).filter(x=>x.w.f!==S.mee),nieuw=l.filter(x=>!S.ken.includes(x.w.f)),rij=[...(geb(id).kamer?[]:[{doel:1}]),...(D.level[id].deur||[]).map((q,i)=>({deur:deurNaam(q.naar),i})),...nieuw,...l.filter(x=>!nieuw.includes(x))];let k=0,los=null,weer=null;
 /* Het bord bovenaan en de knop onderaan gaan altijd over hetzelfde: sta je bij iemand, dan toont het bord die; blader je verder, dan verdwijnt de knop. */
 const plaats=q=>rij.findIndex(x=>q.soort==='doel'?x.doel:q.soort==='deur'?x.deur&&x.i===q.i:q.soort==='w'&&!x.doel&&!x.deur&&x.i===q.i),
  sluit=()=>{const er=nabij&&(los===nabij||!los&&plaats(nabij)===k),a=$('#hudLoop'),c=$('#hudDoe');if(a)a.classList.toggle('er',!!er);if(c)c.hidden=!er};
 volgHUD=q=>{const n=q?plaats(q):-1;if(q){if(weer===null)weer=k;los=n<0?q:null;if(n>=0)k=n}else{if(weer!==null)k=weer;weer=los=null}toon()};
 const toon=()=>{teken_();sluit()},teken_=()=>{if(los){const [i,t]=LOS(los),p=$('#hudDoel');if(p)p.innerHTML='<span class="rk-hudkop deur" aria-hidden="true">'+i+'</span><span><b>'+t+'</b></span>';return}const x=rij[k],p=$('#hudDoel'),b=$('#hudLoop');if(!p)return;if(x.doel){p.innerHTML=d?'<span class="rk-hudkop">'+kop(d.g)+'</span>'+'<span>'+hoofdLabel(id)+(d.duel?T.duel:T.praat)+'<b>'+esc(naam(d.g))+'</b></span>':T.klaargebied;b.innerHTML=d?'👣 <span>'+T.loop+'</span>':'🗺 <span>'+T.uit+'</span>'}else if(x.deur){p.innerHTML='<span class="rk-hudkop deur" aria-hidden="true">🚪</span><span><small class="rk-biedt">'+(geb(id).kamer&&x.deur===deurNaam(geb(id).kamer)?T.terug:T.rs_in)+'</small><b>'+esc(x.deur)+'</b></span>';b.innerHTML='👣 <span>'+T.loop+'</span>'}else{p.innerHTML='<span class="rk-hudkop bew"><img src="'+D.deel+'assets/rijk/fig/'+fb(x.w.f)+'.webp" alt=""></span><span><em class="rk-hoofdlabel zij">'+T.q_z1+'</em><b>'+esc(x.w.n)+'</b>'+biedt(x.w)+(S.ken.includes(x.w.f)?' <i class="rk-gesproken" aria-hidden="true">✓</i>':'')+'</span>';b.innerHTML='👣 <span>'+T.loop+'</span>'}};
 toon();const kies=n=>{los=null;weer=null;k=(k+n+rij.length)%rij.length;toon();WERELD.wijs(rij[k].doel||rij[k].deur?undefined:rij[k].i,rij[k].deur?rij[k].i:undefined)};$('#hudVorig').onclick=()=>kies(-1);$('#hudVolg').onclick=()=>kies(1);$('#hudLoop').onclick=()=>{const x=rij[k];if(x.doel)return d?WERELD.naar():ga('kaart');if(x.deur)return WERELD.naarDeur(x.i);WERELD.naar(x.i)};
}
const LOS=q=>({uitdager:()=>['⚔',T['u'+q.n]],spoor:()=>['🔍',T.mys_raap],vondst:()=>['🧩',T.vn_n],kist:()=>['🧰',S.schat.includes(hier)?T.kistaf:T.kist],poort:()=>['🗺',T.uit]}[q.soort]||(()=>['♟','']))();
function knopHUD(q){nabij=q;const o=$('#hudOnder');if(!o||o.querySelector('.rk-praat')&&q)return;o.innerHTML=q?KN('hudDoe',{doel:()=>(doelVan(hier)?.duel?'⚔ '+T.duel:'💬 '+T.praat)+naam(q.g),w:()=>'💬 '+T.praat+q.naam,uitdager:()=>'💬 '+T.praat+T['u'+q.n],deur:()=>'🚪 '+(geb(hier)?.kamer===q.naar?T.terug:T.rs_in)+': '+esc(deurNaam(q.naar))}[q.soort]?.()||LOS(q).join(' '),'hoofd'):'';const k=$('#hudDoe');if(k)k.onclick=()=>doe(q);volgHUD?.(q)}
function doe(q=nabij){
 if(!q||$('#rkHud').hidden)return;const o=$('#hudOnder');if(o.querySelector('.rk-praat')){o.innerHTML='';knopHUD(nabij);return}
 if(q.soort==='doel'){/* Ook wie bij het verhaal hoort, spreekt je eerst aan; jij kiest zelf wanneer het begint. */
  const d=doelVan(hier),G_=geb(hier),st=stappen(G_)[S.nu?.i],eerste=t=>String(t||'').match(/[^.!?。！？।]+[.!?。！？।…”’»]*/)?.[0]?.trim()||'';if(!d)return ga('verhaal');
  zegHUD(d.g,d.duel?T.doel[G_.duel.doel]:eerste(st?.k==='zeg'?st.r[0][2]:st?.i)||T.sch_doel,naam(d.g));o.querySelector('.rk-woord').insertAdjacentHTML('afterbegin',hoofdLabel(hier));o.querySelector('.rk-rij').innerHTML=KN('hudGa',(d.duel?'⚔ '+T.rc_ja:T.voort)+' ›','hoofd')+KN('hudOk',T.rc_nee);$('#hudGa').onclick=()=>ga('verhaal');$('#hudOk').onclick=()=>{o.innerHTML='';knopHUD(nabij)};return}
 if(q.soort==='deur'){K.speel('poort');if(q.naar==='trap')return ga('trap');S.plek={r:q.naar,x:q.op[0],y:q.op[1]};bewaar();if(q.naar==='marsh-hut'||hier==='marsh-hut')return roei(()=>ga('wereld/'+q.naar),q.naar==='marsh');return ga('wereld/'+q.naar)}if(q.soort==='poort')return ga('kaart');if(q.soort==='kist')return S.schat.includes(hier)?zegHUD('!blad',D.level[hier].blad,T.bladen):ga('kist/'+hier);
 if(q.soort==='vondst')return ga('vondst/'+hier+'/'+q.i);
 if(q.soort==='spoor'){vindSpoor(hier);nabij=null;WERELD.raap();zegHUD('!spoor',D.mys.spoor.find(x=>x.r===hier).z,T.mys_gev);K.speel('kist');o.querySelector('.rk-rij').insertAdjacentHTML('afterbegin',KN('hudMys','📓 '+T.mys));$('#hudMys').onclick=()=>ga('mysterie');const b=$('#hudSpoor');if(b)b.textContent='✓';return}
 if(q.soort==='uitdager'){const g='@'+(D.thema?23:22)+'-'+q.n;zegHUD(g,T['p'+q.n],T['u'+q.n]);const rij=o.querySelector('.rk-rij');o.querySelector('.rk-woord').insertAdjacentHTML('beforeend','<p class="rk-klein">'+T.rc_d+'</p>');rij.innerHTML=KN('hudJa','⚡ '+T.rc_ja,'hoofd')+KN('hudOk',T.rc_nee);$('#hudJa').onclick=()=>ga('race/'+hier+'/'+q.n);$('#hudOk').onclick=()=>{S.zin=0;bewaar();o.innerHTML='';wereld(hier)};return}
 const w=D.level[hier].w[q.i],k=hier+q.i,b=beurtW[k]=((beurtW[k]??-1)+1)%w.t.length;zegHUD(null,w.t[b],w.n,w.d);if(w.d||SPELWIE[w.f]||GIFT.includes(w.f))o.querySelector('.rk-woord').insertAdjacentHTML('afterbegin','<em class="rk-hoofdlabel zij">'+T.q_z1+'</em>');
 if(!S.ken.includes(w.f)){S.ken.push(w.f);bewaar();const b=$('.rk-boek');if(b){b.querySelector('b').textContent=D.level[hier].w.filter(x=>S.ken.includes(x.f)).length+'/'+D.level[hier].w.length;if(!stil())b.animate([{transform:'none'},{transform:'scale(1.5)'},{transform:'none'}],{duration:600})}}
 const gf=GIFT.indexOf(w.f)+1;if(gf&&!S.gift.includes(gf)){o.querySelector('.rk-woord').insertAdjacentHTML('beforeend','<p>'+T.gz_vraag+'</p>');o.querySelector('.rk-rij').insertAdjacentHTML('afterbegin',KN('hudHelp','🧩 '+T.gz_doe,'hoofd'));$('#hudOk').classList.remove('hoofd');$('#hudHelp').onclick=()=>ga('hulp/'+hier+'/'+q.i)}
 const kan=gf&&!S.gift.includes(gf)||w.d?null:SPELWIE[w.f];if(kan){const rij=o.querySelector('.rk-rij'),won=S.spel.includes(w.f);o.querySelector('.rk-woord').insertAdjacentHTML('beforeend','<p class="rk-zin">'+esc(kan==='puzzel'?T.sp_puz:T.sp_zin)+(won?' ⭐':'')+'</p>');rij.insertAdjacentHTML('afterbegin',KN('hudSpel',kan==='puzzel'?'🧩 '+T.sp_los:'🎲 '+D.spel.n[kan],'hoofd'));$('#hudOk').classList.remove('hoofd');$('#hudSpel').onclick=()=>kan==='puzzel'?ga('uitdaging/'+hier+'/'+q.i):BINNEN(kan)?ga('proef/'+hier+'/'+q.i):spelVenster(kan,w)}
 if(w.d){const rij=o.querySelector('.rk-rij'),vast=S.dier.includes(w.f);if(!vast)o.querySelector('.rk-woord').insertAdjacentHTML('beforeend','<p class="rk-klein">'+T.vb_raad+'</p>');rij.insertAdjacentHTML('afterbegin',KN('hudDier','🐾 '+(vast?T.vb_mee:T.vb_doe),'hoofd'));$('#hudOk').classList.remove('hoofd');$('#hudDier').onclick=()=>{if(!vast)return ga('dier/'+hier+'/'+q.i);S.mee=w.f;bewaar();o.innerHTML='';wereld(hier)}}
}
function zegHUD(g,t,n,dier=0){K.speel(dier?'dier':'praat');$('#hudUitleg')?.remove();const o=$('#hudOnder');o.innerHTML='<div class="rk-praat">'+(g?'<div class="rk-kop">'+kop(g,'luister',t)+'</div>':'')+'<div class="rk-woord" role="status"><strong>'+esc(n)+'</strong><p>'+esc(t)+'</p></div></div><div class="rk-rij">'+KN('hudOk',T.volgende,'hoofd')+'</div>';$('#hudOk').onclick=()=>{o.innerHTML='';knopHUD(nabij)}}
/* Een schatkist gaat pas open als je haar schaakraadsel oplost. */
async function kist(id){
 if(!geb(id)||!open(id))return ga('kaart');decor('trofeeen');const r=ronde;try{await laad()}catch{return ga('wereld/'+id)}if(r!==ronde)return;const th=S.niveau?'mate2':'mate',x=kiesBank(th,1)[0],o=BOEK.thema[th].l[x.i];
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:o.p,w:o.e,x:o.x,g:'!kist',i:T.kist_i,puzzel:x,r:o.r},th+x.i,T.kist,.5,()=>{if(!S.schat.includes(id)){S.schat.push(id);net=true;zakPlus();schrijf('blad',{r:id})}bewaar();feest();gesprek('bibliotheek',[['!kist','blij',T.kist_g],['!blad','luister',D.level[id].blad]],[['kT',T.wereld,'hoofd',()=>ga('wereld/'+id)]])});
}
/* ---- Bewoners met een probleem: twee raadsels, en je krijgt iets voor je grote zaal ---- */
const GIFT=['01-1','07-3','01-3','01-5','02-5','07-6','02-2','03-4','01-6','07-2','03-1','03-5'],ZAAL=[[35,61,7],[52,93,30],[60.5,61.5,7.5],[68.5,62.5,8],[10,84,10],[21,74,9.5],[30,72,8],[45.5,60,15],[5,99,10],[55.5,60,5],[87,86,8],[52,88,20]];
let helpt=null;
async function hulp(id,i){
 const w=D.level[id]?.w[+i],n=GIFT.indexOf(w?.f)+1;if(!n||S.gift.includes(n))return ga(geb(id)?'wereld/'+id:'kaart');decor(geb(id).bg);const r=ronde;try{await laad()}catch{return ga('wereld/'+id)}if(r!==ronde)return;
 const th=['mate','fork','fork','mate2'][S.niveau??0];if(helpt?.n!==n)helpt={n,k:0,l:kiesBank(th,2,.5)};const x=helpt.l[helpt.k],o=BOEK.thema[th].l[x.i];
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:S.niveau>1&&th!=='mate2'?T.neutraal:o.p,w:o.e,x:o.x,g:'#'+w.f,i:helpt.k?'':T.gz_vraag,puzzel:x,r:o.r},th+x.i,w.n+' · '+(helpt.k+1)+'/2',(helpt.k+.5)/2,()=>{if(++helpt.k<2)return toon();helpt=null;S.gift.push(n);bewaar();feest();gesprek(geb(id).bg,[['#'+w.f,'blij',T.gz_dank+' '+T['g'+n]]],[['kZ','🏰 '+T.gz,'hoofd',()=>ga('kasteel')],['kT',T.wereld,'',()=>ga('wereld/'+id)]],'',0,'<img class="rk-gift" src="'+D.deel+'assets/rijk/zaal2/'+n+'.webp" alt="'+esc(T['g'+n])+'">')});
}
const grotezaal=()=>'<figure class="rk-zaal"><div><img src="'+D.deel+'assets/rijk/zaal2/zaal'+(D.thema?'-mahal':'')+'.webp" width="1500" height="750" alt="'+T.gz+'">'+[2,...ZAAL.keys()].filter((n,i,l)=>n&&l.indexOf(n)===i).concat(12).sort((a,b)=>(a===2?-1:0)-(b===2?-1:0)||ZAAL[a-1][1]-ZAAL[b-1][1]).filter(n=>S.gift.includes(n)).map(n=>{const [x,y,b]=ZAAL[n-1];return '<img class="g" src="'+D.deel+'assets/rijk/zaal2/'+n+'.webp" alt="'+esc(T['g'+n])+'" title="'+esc(T['g'+n])+'" style="left:'+x+'%;bottom:'+(100-y)+'%;width:'+b+'%">'}).join('')+'</div><figcaption><b>'+T.gz+'</b> <span>'+T.gz_n.replace(/\bN\b/,S.gift.length).replace(/\bM\b/,12)+'</span>'+(S.gift.length<12?'<small>'+T.gz_d+'</small>':'')+'</figcaption></figure>';
/* ---- Schaakrace: een uitdager lost dezelfde soort raadsels op, wie er eerst drie heeft wint ---- */
let RACE=null;
const uitdager=id=>{if(S.zin<6||S.niveau===null)return 0;const l=[1,2,3,4,5,6].filter(n=>!S.uitd.includes(n)),k=l.length?l:[1,2,3,4,5,6];return k[(S.log.length+G.findIndex(g=>g.id===id))%k.length]};
const stopRace=()=>{if(RACE&&!RACE.houd){clearInterval(RACE.klok);RACE=null}else if(RACE)RACE.houd=0};
const raceStand=()=>{const t=(performance.now()-RACE.t0)/1000+RACE.extra;return Math.min(3,t/RACE.tempo)};
const raceBalk=()=>'<div class="rk-race" role="group" aria-label="'+T.rc+'"><img src="'+D.deel+'assets/rijk/held-'+(/\d$/.test(S.held)?S.held:S.held+'-1')+'.webp" alt=""><i><u style="width:'+RACE.goed/3*100+'%"></u></i><b>⚡</b><i class="t"><u id="rcT" style="width:'+raceStand()/3*100+'%"></u></i><img src="'+D.deel+'assets/rijk/fig/g'+RACE.f+'.webp" alt=""></div>';
async function race(id,n){
 n=+n;if(!geb(id)||!(n>=1&&n<=6))return ga('kaart');decor(geb(id).bg);const r=ronde;try{await laad()}catch{return ga('wereld/'+id)}if(r!==ronde)return;const th=['mate','mate','fork','pin'][S.niveau??0];
 if(!RACE)RACE={n,id,f:(D.thema?23:22)+'-'+n,th,l:kiesBank(th,8,.35),k:0,goed:0,tik:0,extra:0,t0:performance.now(),tempo:[62,52,44,42][S.niveau??0]*(S.uitd.includes(n)?.85:1),klok:setInterval(()=>{const s=raceStand(),e=$('#rcT');if(e)e.style.width=s/3*100+'%';if(Math.floor(s)>RACE.tik){RACE.tik=Math.floor(s);if(s<3)K.speel('tik')}if(s>=3)raceEinde(false)},500)};
 const x=RACE.l[RACE.k%RACE.l.length],o=BOEK.thema[th].l[x.i];
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:S.niveau>1&&th!=='mate2'?T.neutraal:o.p,w:o.e,x:o.x,g:'@'+RACE.f,i:RACE.k?'':T.rc_d,puzzel:x,r:o.r},'race'+RACE.k+x.i,T.rc,0,()=>{if(!RACE)return;RACE.goed++;RACE.k++;K.speel('gong');if(RACE.goed>=3)return raceEinde(true);RACE.houd=1;toon()});
}
function raceEinde(w){const {n,id,f,klok}=RACE;clearInterval(klok);RACE=null;wis();S.zin=0;if(w){if(!S.uitd.includes(n))S.uitd.push(n);zakPlus('z');feest()}else K.speel('verlies');bewaar();gesprek(geb(id).bg,[['@'+f,w?'sip':'blij',w?T.rc_win:T.rc_verlies]],[['kT',T.wereld,'hoofd',()=>ga('wereld/'+id)]])}
/* ---- Vriendenboek en dierenvrienden ---- */
/* Elke bewoner heeft een eigen uitdaging: een puzzel op jouw niveau, of een van de schaakspelletjes van de site. Wie je verslaat, krijgt een ster in het vriendenboek. */
/* Elk spel komt precies één keer voor, met hoogstens één arcadespel per plek; de anderen hebben een puzzel, een klus of gewoon een praatje. Zie spel in rijk-levels.mjs. */
T.stuk=D.stuk;T.india=!!D.coach?.includes?.('mahal');const SPELWIE={};for(const k of [...SOORTEN,'keuken','wortel','schat','land'])D.spel.n[k]=T['pn_'+k];for(const k of Object.values(D.level))for(const w of k.w)if(w.spel)SPELWIE[w.f]=w.spel;
const spelWin=f=>{const nieuw=!S.spel.includes(f);if(nieuw){S.spel.push(f);zakPlus();if(!S.ken.includes(f))S.ken.push(f);bewaar()}return nieuw};
function spelVenster(k,w){
 const o=document.createElement('div'),vorig=document.activeElement;let gewonnen=0;o.className='rk-spelvenster';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',D.spel.n[k]);
 o.innerHTML='<div class="rk-svtop"><button type="button" class="rk-terug"><i aria-hidden="true">‹</i> '+T.terug+'</button><img src="'+D.deel+'assets/rijk/fig/'+fb(w.f)+'.webp" alt=""><strong>'+esc(w.n)+'</strong></div><iframe title="'+esc(D.spel.n[k])+'" src="'+D.spel.url+'?rijk=1#'+k+((KIND||S.niveau===0?/^(vlieg|invasie|kluis|tocht|dames)$/:/^kluis$/).test(k)?'-m':'')+'"></iframe>';
 const hoor=e=>{if(e.origin!==location.origin||e.source!==o.querySelector('iframe').contentWindow||!e.data?.rijkspel)return;if(e.data.goed&&!gewonnen){gewonnen=1;K.speel('win');const n=spelWin(w.f);if(n){feest();WERELD?.merken(merkLijst(hier));const b=$('#hudSpeel b');if(b)b.textContent=merkTel(hier)}o.querySelector('strong').textContent=w.n+' ⭐ '+T.sp_ster}},weg=()=>{removeEventListener('message',hoor);removeEventListener('hashchange',weg);removeEventListener('keydown',toets);o.remove();K.sfeer(hier);const h=$('#hudOnder');if(h){h.innerHTML='';knopHUD(nabij)}vorig?.isConnected&&vorig.focus({preventScroll:true});const aantal=D.level[hier].deur?.length;if(gewonnen&&aantal<deuren(hier).length&&location.hash.startsWith('#wereld')){versDeur=1;K.speel('poort');wereld(hier).then(()=>zegHUD('#'+w.f,T.gw_open,w.n))}},toets=e=>{if(e.key==='Escape')weg()};
 addEventListener('message',hoor);addEventListener('hashchange',weg);addEventListener('keydown',toets);o.querySelector('.rk-terug').onclick=weg;K.sfeer('');document.body.append(o);o.querySelector('iframe').onload=e=>e.target.contentWindow.focus();
}
function proef(id,i){
 const w=D.level[id]?.w[+i],k=w&&SPELWIE[w.f],kk=/^(keuken|wortel)$/.test(k);if(!k||!BINNEN(k))return ga(geb(id)?'wereld/'+id:'kaart');decor(k==='keuken'||geb(id).kamer?'veld/'+id:geb(id).bg);const r=ronde;
 (k==='schat'?schat:k==='land'?land:kk?keuken:spelletje)({soort:k,draak:D.deel+'assets/rijk/draak-',vecht:(fen,zin,af)=>speelUit(parse(fen),'w','#'+w.f,()=>af(false),{kop:'🐉 '+T.pn_schat+' · 3/3',zin,af,onder:(s,e)=>'<div class="sc-draak sc-onder p'+(e?.u==='w'?4:inCheck(s)?3:1)+'" aria-hidden="true"><img src="'+D.deel+'assets/rijk/draak-'+(e?.u==='w'?4:inCheck(s)&&s.c==='b'?3:1)+'.webp" alt=""></div>'}),man:mannetje,R:{parse,play,legal,inCheck,attacks,attacked,color,type,sq},el,T,K,esc,bord,KN,stuk,glij,niveau:S.niveau??1,ver:Math.max(0,G.findIndex(g=>g.id===(geb(id).kamer||id))),wie:D.deel+'assets/rijk/fig/'+fb(w.f)+'.webp',naam:w.n,klaar:()=>{if(spelWin(w.f))feest();else K.speel('win')},terug:'wereld/'+id,meter,sterren,stil,leeft:()=>r===ronde});
}
/* Een vergeten schaakbord: een stelling op maat van het gebied. De eerste keer zit er iets in het laatje. */
async function vondst(id,i){
 const L=D.level[id];if(!L?.vondst?.[+i])return ga(geb(id)?'wereld/'+id:'kaart');decor(geb(id).bg);const r=ronde,sl=id+':'+(+i);try{await laad()}catch{return ga('wereld/'+id)}if(r!==ronde)return;
 const t=['mate','fork','pin','mate2','tactic'].filter(t=>BOEK.thema[t]),zw=[1,1,2,2,3,3,4,3,4,5][G.findIndex(g=>g.id===(geb(id).kamer||id))]||1,th=t[zaai(sl)%Math.max(1,Math.min(t.length,zw+(S.niveau??0)-1))],x=kiesBank(th,1)[0],o=BOEK.thema[th].l[x.i];
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:S.niveau>1&&th!=='mate2'?T.neutraal:o.p,w:o.e,x:o.x,g:'!bord',i:T.vn_z,puzzel:x,r:o.r},th+x.i,T.vn_n,.5,()=>{const eerst=!S.vondst.includes(sl);if(eerst){S.vondst.push(sl);zakPlus();feest()}gesprek(geb(id).bg,[['!bord','blij',eerst?T.vn_g:'✓']],[['kN',T.wereld,'hoofd',()=>ga('wereld/'+id)]])});
}
async function uitdaging(id,i){
 const w=D.level[id]?.w[+i];if(!w)return ga('kaart');decor(geb(id).bg);const r=ronde;try{await laad()}catch{return ga('wereld/'+id)}if(r!==ronde)return;const L=['mate','fork','pin','mate2','tactic'].filter(t=>BOEK.thema[t]),th=L[zaai(w.f)%Math.min(L.length,[2,3,4,5][S.niveau??0])],x=kiesBank(th,1)[0],o=BOEK.thema[th].l[x.i];
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:S.niveau>1&&th!=='mate2'?T.neutraal:o.p,w:o.e,x:o.x,g:'#'+w.f,i:T.sp_puz,puzzel:x,r:o.r},th+x.i,w.n,.5,()=>{if(spelWin(w.f))feest();gesprek(geb(id).bg,[['#'+w.f,'blij','⭐ '+T.sp_ster]],[['kN',T.wereld,'',()=>ga('wereld/'+id)],['kT','🧩 '+T.sp_los,'hoofd',()=>toon()]])});
}
const iedereen=()=>G.flatMap(g=>volkVan(g.id).map(w=>({...w,g}))),tel=t=>{const l=iedereen();return t.replace(/\b[NM]\b/g,x=>x==='N'?l.filter(w=>S.ken.includes(w.f)).length:l.length)};
async function dierRaadsel(id,i){
 const w=D.level[id]?.w[+i];if(!w?.d||S.dier.includes(w.f))return ga(geb(id)?'wereld/'+id:'kaart');decor(geb(id).bg);const r=ronde;try{await laad()}catch{return ga('wereld/'+id)}if(r!==ronde)return;const th=['mate','fork','fork','mate2'][S.niveau??0],x=kiesBank(th,1)[0],o=BOEK.thema[th].l[x.i];
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:o.p,w:o.e,x:o.x,g:'#'+w.f,i:T.vb_raad,puzzel:x,r:o.r},th+x.i,w.n,.5,()=>{S.dier.push(w.f);if(!S.ken.includes(w.f))S.ken.push(w.f);S.mee=w.f;S.rust=9;bewaar();feest();setTimeout(()=>K.speel('dier'),1700);gesprek(geb(id).bg,[['#'+w.f,'blij',T.vb_win]],[['kT',T.wereld,'hoofd',()=>ga('wereld/'+id)]])});
}
function vrienden(){
 decor('zaal');const l=iedereen();el.innerHTML='<div class="rk-blad"><h1>'+T.vb+'</h1><p class="rk-lood">'+T.vb_d+'</p>'+meter(tel(T.vb_n),l.filter(w=>S.ken.includes(w.f)).length/l.length)+G.map(g=>'<h2>'+esc(g.n)+'</h2><div class="rk-vrienden">'+volkVan(g.id).map(w=>{const k=S.ken.includes(w.f),d=S.dier.includes(w.f),b='<img src="'+D.deel+'assets/rijk/fig/'+fb(w.f)+'.webp" alt="" loading="lazy"><b>'+(k?esc(w.n):'?')+'</b>';return d?'<button type="button" data-d="'+w.f+'" aria-pressed="'+(S.mee===w.f)+'">'+b+'<small>🐾 '+(S.mee===w.f?T.vb_blijf:T.vb_mee)+'</small></button>':'<div class="'+(k?'':'dicht')+'">'+b+(w.d?'<small>🐾</small>':S.spel.includes(w.f)?'<small>⭐</small>':'')+'</div>'}).join('')+'</div>').join('')+'<h2>⚡ '+T.rc_t+'</h2><div class="rk-vrienden">'+[1,2,3,4,5,6].map(n=>{const k=S.uitd.includes(n);return '<div class="'+(k?'':'dicht')+'"><img src="'+D.deel+'assets/rijk/fig/'+(D.thema?23:22)+'-'+n+'.webp" alt="" loading="lazy"><b>'+(k?esc(T['u'+n]):'?')+'</b></div>'}).join('')+'</div></div>';
 el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const y=scrollY;S.mee=S.mee===b.dataset.d?'':b.dataset.d;bewaar();vrienden();scrollTo(0,y)});
}
/* ================= KASTEEL, KRONIEK, RELIKWIEËN, DOSSIER ================= */
const datum=t=>new Date(t).toLocaleDateString(document.documentElement.lang,{day:'numeric',month:'long'}),som=l=>l.reduce((n,k)=>n+(S.kunde[k]?.z.length||0),0);
const toonIntro=()=>{K.sfeer('');K.muziek('');film({D,T,groot:volKan?()=>volledig():null,titel:D.titel,geluid:K.muziekAan,klank:klankKnop,zeg:K.speel,direct:true}).then(()=>klankbeeld(location.hash.slice(1).split('/')))};
function trap(){const r=ronde;trapspel({el,D,T,K,esc,stuk,KN,decor,stil,feest,niveau:S.niveau??1,klom:n=>{if(n>S.trap){S.trap=n;bewaar()}},leeft:()=>r===ronde})}
const deurNaam=id=>id==='trap'?T.tr_t:geb(id).n;
function kasteel(){
 decor('hof');const ontmoet=new Set(G.filter(g=>S.geb[g.id]).map(g=>g.gast)),n={bibliotheek:G.filter(g=>klaar(g.id)).length,trofeeen:S.log.filter(l=>l.k==='win').length,stal:som(['fork','paard','paardroute','voorpost']),tuin:som(BANK),uitkijk:Object.keys(S.relik).length,zaal:ontmoet.size},naar={bibliotheek:'kroniek',uitkijk:'relikwieen',tuin:'oefen',stal:'oefen/fork',trofeeen:'relikwieen',zaal:'vrienden'};
 el.innerHTML='<div class="rk-blad rk-burcht"><header><div><h1>'+T.kasteel+'</h1><p class="rk-lood">'+esc(kort(T.kasteel_d))+'</p></div><div class="rk-doel vast">'+schervenbord()+'<span><b>'+T.sch_n.replace(/\bN\b/,heel())+'</b><small>'+T.sch_doel+'</small></span></div></header><div class="rk-burchtlinks">'+grotezaal()+'<div class="rk-rij"><a class="rk-knop" href="#vrienden">📗 '+T.vb+' · '+tel(T.vb_n)+'</a>'+'<a class="rk-knop" href="#trap">📖 '+T.tr_t+(S.trap?' · '+S.trap:'')+'</a><a class="rk-knop" href="#bord">♟ '+T.sch_borden+'</a></div></div><div class="rk-kamers">'+Object.entries(T.kamers).map(([k,[t,d]])=>'<a href="#'+naar[k]+'" class="'+(n[k]?'':'leeg')+'"><img src="'+D.map+k+'.webp" alt="" width="506" height="506" loading="lazy">'+(k==='zaal'?'<span class="rk-gasten" aria-hidden="true">'+[...ontmoet].slice(0,6).map(g=>kop(g,'blij')).join('')+'</span>':'')+'<span><strong>'+t+'</strong><small>'+(n[k]?d.replace(/\bN\b/,n[k]):T.nogleeg)+'</small></span></a>').join('')+'</div></div>';
}
/* Het opdrachtenboek: één groot doel, en daarnaast alles wat je onderweg kunt doen. */
function opdrachten(){
 decor('kaartkamer');const l=iedereen(),spelers=l.filter(w=>SPELWIE[w.f]),dieren=l.filter(w=>w.d),eerst=f=>G.find(g=>f(g.id))?.id,doel=S.nu?.r||eerst(i=>!klaar(i)),
  Z=[['🔍',T.mys_t,T.q1d,S.opgelost?9:Math.min(8,S.spoor.length),9,S.opgelost?'':D.mys.spoor.find(x=>!S.spoor.includes(x.r))?.r||'!mysterie'],['🐾',T.q2,T.q2d,S.dier.length,dieren.length,eerst(i=>D.level[i].w.some(w=>w.d&&!S.dier.includes(w.f)))],['🏰',T.q3,T.q3d,S.gift.length,12,eerst(i=>D.level[i].w.some(w=>GIFT.includes(w.f)&&!S.gift.includes(GIFT.indexOf(w.f)+1)))],['🧩',T.vn_t,T.vn_d,S.vondst.length,Object.values(D.level).reduce((n,l)=>n+(l.vondst?.length||0),0),eerst(i=>vondstAf(i).includes(0))],['⚡',T.q4,T.q4d,S.uitd.length,6,''],['📖',T.q5,T.q5d,S.schat.length,10,eerst(i=>!S.schat.includes(i))],['📖',T.tr_t,T.tr_d,Math.min(10,S.trap),10,'!trap'],['🎲',T.q6,T.q6d,spelers.filter(w=>S.spel.includes(w.f)).length,spelers.length,eerst(i=>volkVan(i).some(w=>SPELWIE[w.f]&&!S.spel.includes(w.f)))]],
  kaartje=(i,t,d,n,m,naar,k='')=>'<li class="'+k+(n>=m?' af':'')+'"><span class="rk-qi" aria-hidden="true">'+i+'</span><div><h3>'+esc(t)+(n>=m?' ✓':'')+'</h3><p>'+esc(d)+'</p><div class="rk-qbalk" role="img" aria-label="'+n+' / '+m+'"><i style="width:'+Math.round(n/m*100)+'%"></i><b>'+n+' / '+m+'</b></div></div>'+(naar&&n<m?'<a class="rk-knop'+(k?' hoofd':'')+'" href="#'+(naar[0]==='!'?naar.slice(1):'kaart/'+naar)+'">'+T.q_nu+' ›</a>':'')+'</li>';
 el.innerHTML='<div class="rk-blad rk-quests"><header><h1>📜 '+T.q_t+'</h1><button type="button" class="rk-knop" id="qZak">🎒 '+T.zk_t+' <b>'+(S.zak.g+S.zak.s+S.zak.z)+'</b></button></header><h2>'+T.q_h+'</h2><ul>'+kaartje(schervenbord(),T.sch_n.replace(/\bN\b/,heel()),T.sch_doel,heel(),10,doel,'groot')+'</ul><h2>'+T.q_z+'</h2><ul class="twee">'+Z.map(x=>kaartje(...x)).join('')+'</ul></div>';$('#qZak').onclick=zakVenster;
}
function kroniek(){
 decor('bibliotheek');const l=[...S.log].reverse();el.innerHTML='<div class="rk-blad perkament"><h1>'+T.kroniek+'</h1><p class="rk-lood">'+(l.length?T.kroniek_d:T.kroniek_leeg)+'</p><ol class="rk-kroniek">'+l.map(x=>{const t=T.log[x.k].replace(/\bN\b/,esc(x.r?geb(x.r).n:x.s?D.kunde[x.s]:x.i?D.relik[x.i-1][0]:''));return '<li>'+(x.i?relikBeeld(x.i):x.f?'<span class="rk-mini">'+bord(parse(x.f)).replace(/<button type="button" data-i="\d+"/g,'<span').replace(/<\/button>/g,'</span>').replace(/ aria-label="[^"]*"/g,'').replace(/<i class="[rf]">.<\/i>/g,'').replace(' role="group"',' aria-hidden="true"')+'</span>':x.r?'<span class="rk-gezicht">'+kop(geb(x.r).gast,'blij')+'</span>':'<span class="rk-gezicht">'+kop('ridder','blij')+'</span>')+'<div><time>'+datum(x.t)+'</time><p>'+t+(x.z?' <small>'+T.zetten.replace(/\bN\b/,x.z)+'.</small>':'')+'</p></div></li>'}).join('')+'</ol></div>';
}
function relikwieen(){
 decor('trofeeen');const n=Object.keys(S.relik).length;el.innerHTML='<div class="rk-blad"><h1>'+T.relikwieen+'</h1><p class="rk-lood">'+T.van.replace(/\bN\b/,n)+'</p><div class="rk-kast">'+D.relik.map(([t],i)=>'<button type="button" data-r="'+(i+1)+'" class="'+(S.relik[i+1]?'':'dicht')+'">'+relikBeeld(i+1)+'<b>'+esc(t)+'</b></button>').join('')+'</div></div>';
 el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const i=+b.dataset.r,[t,v,u]=D.relik[i-1],d=document.createElement('div');d.className='rk-venster';const oef=v.s&&BANK.includes(v.s)&&klaar('castle');
  d.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+esc(t)+'"><button type="button" class="rk-dicht-knop" aria-label="✕">✕</button>'+relikBeeld(i,'groot'+(S.relik[i]?'':' dicht'))+'<h2>'+esc(t)+'</h2><p><small>'+(S.relik[i]?T.verdiendop+datum(S.relik[i]):T.nogniet)+'</small></p><p>'+esc(u)+(v.n>1&&!S.relik[i]?' <b>('+Math.min(v.n,S.kunde[v.s]?.z.length||0)+'/'+v.n+')</b>':'')+'</p>'+(oef?'<div class="rk-rij">'+KN('rO',T.oefen,'hoofd')+'</div>':'')+'</div>';document.body.append(d);d.onclick=e=>{if(e.target===d||e.target.closest('.rk-dicht-knop')){d.remove();b.focus()}};d.querySelector('button').focus();const o=d.querySelector('#rO');if(o)o.onclick=()=>{d.remove();ga('oefen/'+v.s)}});
}
/* Vrij oefenen vanuit de puzzeltuin. */
let reeks=null;
async function oefen(th){
 decor(th==='fork'?'stal':'tuin');if(!BANK.includes(th)){reeks=null;el.innerHTML='<div class="rk-blad smal"><h1>'+T.kamers.tuin[0]+'</h1><p class="rk-lood">'+T.kies_oefening+'</p><div class="rk-rij kolom">'+BANK.map(k=>'<a class="rk-knop" href="#oefen/'+k+'">'+esc(D.kunde[k][0].toUpperCase()+D.kunde[k].slice(1))+' <small>'+(S.kunde[k]?.z.length||0)+' ✓</small></a>').join('')+'</div></div>';return}
 const r=ronde;try{await laad()}catch{return ga('kasteel')}if(r!==ronde)return;if(reeks?.th!==th)reeks={th,l:kiesBank(th,5),i:0,z:0};
 if(reeks.i>=reeks.l.length){const {z,l}=reeks;reeks=null;return gesprek('tuin',[['ridder',z>3?'win':'trots',T.oefenklaar.replace(/\bN\b/,z).replace(/\bM\b/,l.length)]],[['oK',T.kasteel,'',()=>ga('kasteel')],['oW',T.oefen,'hoofd',toon]])}
 const x=reeks.l[reeks.i],o=BOEK.thema[th].l[x.i],herkans=S.mist.some(y=>y.th===x.th&&y.i===x.i);
 opdracht({k:'zet',s:th,f:o.f,a:o.a,p:o.p,w:o.e,x:o.x,g:'ridder',i:reeks.i?'':BOEK.thema[th].tip,puzzel:x,r:o.r},th+x.i,T.puzzel.replace(/\bN\b/,reeks.i+1).replace(/\bM\b/,reeks.l.length),(reeks.i+.5)/5,zelf=>{if(zelf){reeks.z++;if(herkans){S.mist=S.mist.filter(y=>y.th!==x.th||y.i!==x.i);reliken('herkans')}}reeks.i++;toon();scrollTo(0,0)});
}
/* Minder dan drie kansen zegt niets; vanaf drie telt hoe vaak het zonder hulp lukte. */
const oordeel=k=>{const x=S.kunde[k],a=x?.a.length||0,z=x?.z.length||0;return a<3?0:a>=6&&z/a>=5/6?4:z/a>=2/3?3:a>=4&&z/a<.5?1:2};
function dossier(){
 decor('kaartkamer');const l=Object.keys(D.kunde).filter(k=>S.kunde[k]);
 el.innerHTML='<div class="rk-blad"><h1>'+T.dossier+'</h1><p class="rk-lood">'+T.dossier_d+'</p><p class="rk-niveau"><label for="dN">'+T.niveau+'</label> <select id="dN">'+T.niveaus.map((x,i)=>'<option value="'+i+'"'+(i===(S.niveau??0)?' selected':'')+'>'+x+'</option>').join('')+'</select></p>'+(l.length?'<ul class="rk-dossier">'+l.map(k=>{const o=oordeel(k),x=S.kunde[k];return '<li><strong>'+esc(D.kunde[k][0].toUpperCase()+D.kunde[k].slice(1))+'</strong><span class="s'+o+'">'+T.staat[o]+'</span><small>'+T.zelfst.replace(/\bN\b/,x.z.length).replace(/\bH\b/,x.a.length-x.z.length)+'</small></li>'}).join('')+'</ul>':'')
  +'<p><label class="rk-vink-rij"><input type="checkbox" id="dLoop"'+(S.loop?' checked':'')+'> '+T.met+'</label></p><div class="rk-rij">'+'<div class="rk-helden">'+helden(1)+'</div></div>'+(S.schat.length?'<h2>'+T.bladen+' '+S.schat.length+'/10</h2>'+G.filter(g=>S.schat.includes(g.id)).map(g=>'<blockquote class="rk-dagboek">'+esc(D.level[g.id].blad)+'</blockquote>').join(''):'')+'<p class="rk-klein">'+(kanBewaren?T.bewaard:T.nietbewaard)+'</p><div class="rk-rij">'+KN('dB',T.bestand)+KN('dL',T.laden)+KN('dW',T.wis,'stil')+'</div><input type="file" id="dF" accept="application/json,.json" hidden><div id="dZ"></div></div>';
 $('#dLoop').onchange=e=>{S.loop=e.target.checked?1:0;bewaar()};el.querySelectorAll('[data-held]').forEach(b=>b.onclick=()=>{S.held=b.dataset.held;bewaar();el.querySelectorAll('[data-held]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 $('#dN').onchange=e=>{S.niveau=+e.target.value;if(S.nu){delete S.nu.k;delete S.nu.pot;if(S.nu.f==='stap')S.nu.i=Math.min(S.nu.i,stappen(geb(S.nu.r)).length)}bewaar()};
 $('#dB').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='chesselot.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
 $('#dL').onclick=()=>$('#dF').click();$('#dF').onchange=async e=>{try{const x=lees(JSON.parse(await e.target.files[0].text()));if(!x)throw 0;S=voegSamen(S,x);bewaar();toon();melding(T.geladen)}catch{melding(T.foutbestand)}};
 $('#dW').onclick=()=>{$('#dZ').innerHTML='<div class="rk-kader"><p>'+T.wiszeker+'</p><div class="rk-rij">'+KN('dN2',T.nee,'hoofd')+KN('dJ',T.ja)+'</div></div>';$('#dN2').onclick=()=>$('#dZ').innerHTML='';$('#dN2').focus();$('#dJ').onclick=()=>{S=leeg();vers=[];bewaar();ga('kaart')}};
}
/* ================= BEGIN ================= */
/* De andere taal staat op een andere site: het avontuur reist mee in de link (achter #, dus het gaat naar geen enkele server). */
const pak=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),uitpak=t=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
/* Een andere taal of een andere wereld: je voortgang én de plaats waar je was reizen mee. */
const reisAdres=u=>{u=u.split('#')[0];const waar=location.hash.slice(1);if(S.niveau===null)return u;const x={...S,log:S.log.slice(-40)};if(x.nu?.pot)x.nu={...x.nu,pot:{...x.nu.pot,fens:x.nu.pot.fens.slice(-30)}};return u+'#reis='+pak(x)+'&'+(/^[a-z0-9/-]*$/i.test(waar)?waar:'')};
const tl=$('#rkTaal');if(tl)tl.onchange=()=>{location.href=reisAdres(tl.value)};
document.addEventListener('click',e=>{const a=e.target.closest?.('.rk-werelden a');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();location.href=reisAdres(a.href)}});
if(location.hash.startsWith('#reis=')){const [reis_,waar='']=location.hash.slice(6).split('&');try{const x=lees(uitpak(reis_));if(x){const vers=S.niveau===null,nu=S.nu;S=voegSamen(S,x);/* wat je net deed, telt: plaats, gebied en lopende taak */if(x.nu&&nu&&nu.r!==x.nu.r){S.wacht[nu.r]=nu;S.nu=x.nu;delete S.wacht[x.nu.r]}S.plek=x.plek;if(x.hier)S.hier=x.hier;if(x.mee)S.mee=x.mee;if(vers&&(!D.thema||/^h-1[3-8]$/.test(x.held)))S.held=x.held;bewaar()}}catch{}history.replaceState(null,'',location.pathname+(/^[a-z0-9/-]+$/i.test(waar)?'#'+waar:''))}
/* Stukken slepen werkt ook, behalve bij tikken en kiezen. */
maakSleep(el);{const b=$('#rkVol');b.hidden=!volKan;b.onclick=()=>volledig()}{const b=$('#rkGeluid'),p=document.createElement('div');p.id='rkKlank';p.hidden=true;p.setAttribute('role','group');p.setAttribute('aria-label',T.geluid);b.after(p);b.setAttribute('aria-expanded','false');
 const z=()=>{const m=K.muziekAan(),g=K.aan();b.firstElementChild.textContent=m||g?'🔊':'🔇';p.innerHTML=[['muziek','🎵',T.i_muziek,m],['geluid','🔔',T.geluid,g]].map(([k,i,t,a])=>'<button type="button" role="switch" data-kl="'+k+'" aria-checked="'+a+'"><span>'+i+' '+t+'</span><i></i></button>').join('')+'<p class="rk-lied">♪ '+(D.thema?'“Land between the two Seas”':'“The Road Ahead”')+', “Calm Before the Storm”, “Taiko 1”: Wildfire Games (Omri Lahav, 0 A.D.), <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a></p>';p.querySelectorAll('button').forEach(x=>x.onclick=e=>{e.stopPropagation();K.wissel(x.dataset.kl);z();p.querySelector('[data-kl='+x.dataset.kl+']').focus()})};
 const dicht=()=>{p.hidden=true;b.setAttribute('aria-expanded','false')};b.onclick=e=>{e.stopPropagation();p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden))};document.addEventListener('click',e=>{if(!p.contains(e.target))dicht()});document.addEventListener('keydown',e=>{if(e.key==='Escape')dicht()});z()}addEventListener('hashchange',toon);addEventListener('pagehide',()=>bewaar());
/* Staat er een nieuwere versie online? Dan laadt de kaart die vanzelf. Je voortgang staat al bewaard. */
let versieT=Date.now();const versieVan=h=>(/rijk\.mjs\?v=([\w-]+)/.exec(h)||[])[1]||'';
async function nieuweVersie(){
 const h=location.hash.slice(1).split('/')[0];if(h&&h!=='kaart'||S.niveau===null||reist||document.hidden||Date.now()-versieT<9e4||document.querySelector('.rf'))return;versieT=Date.now();
 try{const nu=versieVan(document.documentElement.outerHTML),t=await fetch(location.pathname,{cache:'reload'}).then(r=>r.ok?r.text():''),v=versieVan(t);if(nu&&v&&v!==nu&&sessionStorage.getItem('rijk-versie')!==v&&!reist&&/^(#kaart.*)?$/.test(location.hash)){sessionStorage.setItem('rijk-versie',v);bewaar();location.reload()}}catch{}
}
addEventListener('hashchange',nieuweVersie);document.addEventListener('visibilitychange',nieuweVersie);
/* Laatste stand uit een ander tabblad overnemen zodra je hier terugkomt. */
addEventListener('storage',e=>{if(e.key===SLEUTEL&&e.newValue){try{const x=lees(JSON.parse(e.newValue));if(x){S=x;toon()}}catch{}}});
toon();

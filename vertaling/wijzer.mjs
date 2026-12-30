/* Openingenwijzer: speel zetten en zie welke opening het is, wat het idee is en wat nu goed is. Het boek zit in de pagina, alles gebeurt in de browser. */
import {maakSleep} from './sleep.mjs';
/*REGELS*/
const $=s=>document.querySelector(s),D=JSON.parse($('#ow-data').textContent),T=D.t,el=$('#ow');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',sl=s=>s.b.map(x=>x||'.').join('')+s.c+s.rights;
/* Boek: lijnen van zetten met de naam op de plaats waar de opening haar naam krijgt. */
const boek={},naamVan={},weg={};for(const l of D.boek){let s=parse(START);const p=[];for(const w of l){const [z,n]=w.split('*'),m=legal(s).find(m=>code(m)===z);(boek[sl(s)]??=new Set()).add(z);p.push(z);s=play(s,m);if(n){naamVan[sl(s)]=n;weg[n]??=[...p]}}}
let S=[{s:parse(START),m:null}],kies=null,kant='w';
const nu=()=>S.at(-1).s,stuk=c=>'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>';
const naam=()=>{for(let i=S.length-1;i>0;i--){const n=naamVan[sl(S[i].s)];if(n)return n}return ''};
const VAL={P:1,N:3,B:3,R:5,Q:9,K:0},MID=['d4','e4','d5','e5'].map(q=>idx(q));
/* Waarom is dit een goede zet? Afgeleid van wat er op het bord verandert. */
function waarom(s,m,vorig){
 const t=type(s.b[m.f]),n=play(s,m),thuis=Math.floor(m.f/8)===(s.c==='w'?7:0),q=sq(m.t),uit=[];if(m.castle)return T.m_rok;
 if(s.b[m.t]||m.ep)uit.push(vorig&&vorig.t===m.t&&vorig.sloeg?T.m_terug:T.m_slaat);
 else if(t==='N'&&thuis)uit.push(T.m_paard);else if(t==='B'&&thuis)uit.push(T.m_loper);
 else if(t==='P')uit.push(MID.includes(m.t)?T.m_mid:/^[bg][36]$/.test(q)?T.m_flank:/^e[36]$/.test(q)?T.m_open:attacks(n.b,m.t).some(i=>MID.includes(i))?T.m_steun:'');
 const raakt=attacks(n.b,m.t).some(i=>{const c=n.b[i];if(!c||color(c)===s.c||type(c)==='K')return false;const gedekt=n.b.some((x,j)=>x&&color(x)===color(c)&&j!==i&&attacks(n.b,j).includes(i));return VAL[type(c)]>VAL[t]||!gedekt&&attacks(s.b,m.f).indexOf(i)<0});
 if(raakt&&uit.length<2)uit.push(T.m_valt);return uit.filter(Boolean).join(' ')||T.m_plan;
}
const stukNaam=(s,m)=>m.castle?(m.t>m.f?'O-O':'O-O-O'):sq(m.f)+(s.b[m.t]||m.ep?' × ':' → ')+sq(m.t);
function tips(){const s=nu(),v=S.at(-1).m;return [...boek[sl(s)]||[]].map(z=>legal(s).find(m=>code(m)===z)).filter(m=>m&&naamVan[sl(play(s,m))]!=='herder').slice(0,5).map(m=>({m,w:waarom(s,m,v),n:naamVan[sl(play(s,m))]}))}
function doe(m){const s=nu();S.push({s:play(s,m),m:{f:m.f,t:m.t,sloeg:!!s.b[m.t]||m.ep},w:stukNaam(s,m),c:s.b[m.f]});kies=null;teken()}
function teken(){
 const s=nu(),L=tips(),n=naam(),inBoek=L.length>0,v=S.at(-1).m,doel=kies===null?[]:legal(s).filter(m=>m.f===kies).map(m=>m.t),pt=i=>{const k=kant==='w'?i:63-i;return [k%8+.5,(k>>3)+.5]};
 const bord='<div class="pz-bord">'+[...Array(64).keys()].map(k=>{const i=kant==='w'?k:63-k,c=s.b[i];return '<button type="button" data-i="'+i+'" class="'+((i%8+(i>>3))%2?'d':'l')+(kies===i?' k':'')+(v&&(v.f===i||v.t===i)?' z':'')+(doel.includes(i)?(c?' v':' p'):'')+'" aria-label="'+sq(i)+(c?' '+D.stuk[c.toUpperCase()]:'')+'">'+(c?stuk(c):'')+(k%8===0?'<i class="r">'+sq(i)[1]+'</i>':'')+(k>55?'<i class="f">'+sq(i)[0]+'</i>':'')+'</button>'}).join('')+'<svg class="ow-pijl" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="op" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>'+(kies===null?L.map(({m},i)=>{const [x,y]=pt(m.f),[a,b]=pt(m.t);return '<line data-p="'+i+'" x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" marker-end="url(#op)"/>'}).join(''):'')+'</svg></div>';
 const ik=S.length%2?'w':'b',mijn=S.filter((x,i)=>i&&(i%2?'w':'b')===ik),mid=s.b.some((c,i)=>c&&type(c)==='P'&&color(c)===s.c&&MID.includes(i)),lichte=s.b.filter((c,i)=>c&&color(c)===s.c&&'NB'.includes(type(c))&&Math.floor(i/8)===(s.c==='w'?7:0)).length<=1,rok=mijn.some(x=>/^O-O/.test(x.w));
 const check=(ok,t)=>'<li class="'+(ok?'ok':'')+'">'+(ok?'✓':'○')+' '+t+'</li>';
 el.innerHTML='<div class="ow-links">'+bord+'<div class="ow-rij"><button type="button" id="oT"'+(S.length<2?' disabled':'')+'>↶ '+T.terug+'</button><button type="button" id="oO"'+(S.length<2?' disabled':'')+'>'+T.opnieuw+'</button><button type="button" id="oD">⇅ '+T.draai+'</button></div></div>'
  +'<div class="ow-rechts"><section class="ow-vak ow-naam" aria-live="polite">'+(n?'<h2>'+esc(T.o[n][0])+'</h2><p><b>'+T.idee+':</b> '+esc(T.o[n][1])+'</p>':'<h2>'+T.n+'</h2>'+(S.length<2?'<p>'+T.begin+'</p>':''))+'</section>'
  +(inBoek?'<section class="ow-vak"><h3>'+(s.c==='w'?D.wit:D.zwart)+' '+T.volgende+'</h3><ul class="ow-tips">'+L.map(({m,w,n:k},i)=>'<li><button type="button" data-z="'+i+'"><span>'+stuk(s.b[m.f])+'</span><span><strong>'+stukNaam(s,m)+(k&&k!==n?' <em>'+esc(T.o[k][0])+'</em>':'')+'</strong><small>'+esc(w)+'</small></span></button></li>').join('')+'</ul></section>'
   :'<section class="ow-vak"><p>'+(S.length>8&&S.slice(0,-1).every(x=>boek[sl(x.s)]?.size)?T.einde:T.buiten)+'</p><ul class="ow-check">'+check(mid,T.tip1)+check(lichte,T.tip2)+check(rok,T.tip3)+'</ul></section>')
  +(S.length>1?'<section class="ow-vak"><h3>'+T.gespeeld+'</h3><p class="ow-zetten">'+S.slice(1).map((x,i)=>(i%2?'':'<b>'+(i/2+1)+'.</b> ')+'<button type="button" data-n="'+(i+1)+'">'+x.w+'</button>').join(' ')+'</p></section>':'')
  +'<details class="ow-vak"'+(S.length<2?' open':'')+'><summary>'+T.kies+'</summary><div class="ow-kies">'+Object.keys(T.o).map(k=>'<button type="button" data-o="'+k+'"'+(k===n?' class="aan"':'')+'>'+esc(T.o[k][0])+'</button>').join('')+'</div></details></div>';
 el.querySelectorAll('.pz-bord [data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,m=kies===null?[]:legal(s).filter(m=>m.f===kies&&m.t===i);if(m.length)return doe(m.find(x=>x.p==='Q')||m[0]);kies=s.b[i]&&color(s.b[i])===s.c&&kies!==i?i:null;teken();if(kies!==null)el.querySelector('[data-i="'+i+'"]').focus({preventScroll:true})});
 el.querySelectorAll('[data-z]').forEach(b=>{const p=el.querySelector('[data-p="'+b.dataset.z+'"]'),a=x=>()=>p?.classList.toggle('aan',x);b.onclick=()=>doe(L[+b.dataset.z].m);b.onpointerenter=b.onfocus=a(true);b.onpointerleave=b.onblur=a(false)});
 $('#oT').onclick=()=>{S.pop();kies=null;teken()};$('#oO').onclick=()=>{S=S.slice(0,1);kies=null;teken()};$('#oD').onclick=()=>{kant=kant==='w'?'b':'w';teken()};
 el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{S=S.slice(0,+b.dataset.n+1);kies=null;teken()});
 el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{open_(b.dataset.o)});
}
function open_(k){S=S.slice(0,1);for(const z of weg[k]||[]){const s=nu(),m=legal(s).find(m=>code(m)===z);S.push({s:play(s,m),m:{f:m.f,t:m.t,sloeg:!!s.b[m.t]},w:stukNaam(s,m),c:s.b[m.f]})}kies=null;teken();if(innerWidth<800)scrollTo({top:0,behavior:'smooth'})}
if(T.o[location.hash.slice(1)])open_(location.hash.slice(1));else teken();
maakSleep(el);

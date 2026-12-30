/* Openingenwijzer: speel zetten en zie welke opening het is, wat het idee is en wat nu goed is. Het boek zit in de pagina, alles gebeurt in de browser. */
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

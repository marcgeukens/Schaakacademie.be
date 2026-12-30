/* Puzzel van de dag: elke dag dezelfde stelling voor iedereen, drie pogingen, en een uitslag om te delen. Alles blijft in de browser. */
import {maakSleep} from './sleep.mjs';
const $=s=>document.querySelector(s),D=JSON.parse($('#pz-data').textContent),T=D.t,FILES='abcdefgh';
const START=Date.UTC(2026,11,30),now=new Date(),dag=Math.max(0,Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-START)/864e5)),OEF=D.oefen,KEY=OEF?'schaakoefen-'+OEF:'schaakpuzzel-v1';
let st={};try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const bewaar=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
/* Oefenreeks (mat in 1, mat in 2): zoveel pogingen als je wilt, na twee missers een hulpje. */
if(OEF)st={n:Number.isInteger(st.n)?st.n:0,levens:99,stap:0,klaar:0,mis:0};else if(st.dag!==dag)st={...st,dag,levens:3,stap:0,klaar:0};
let P,wit,nr,b,kies=null,bezig=false;const kiesPuzzel=()=>{const i=OEF?st.n:dag;P=D.p[i%D.p.length];nr=OEF?i%D.p.length+1:i+1;wit=P.f.split(' ')[1]==='w'};kiesPuzzel();
const lees=()=>{b=[];for(const r of P.f.split(' ')[0].split('/'))for(const c of r)if(+c)for(let i=0;i<+c;i++)b.push('');else b.push(c)};
const ix=s=>FILES.indexOf(s[0])+(8-s[1])*8,nm=i=>FILES[i%8]+(8-(i>>3));
function zet(m){const f=ix(m),t=ix(m.slice(2)),p=b[f];if(p.toUpperCase()==='P'&&f%8!==t%8&&!b[t])b[t+(p==='P'?8:-8)]='';if(p.toUpperCase()==='K'&&Math.abs(f-t)===2){const r=t>f;b[(f+t)/2]=b[r?t+1:t-2];b[r?t+1:t-2]=''}b[t]=m[4]?(p==='P'?m[4].toUpperCase():m[4]):p;b[f]='';laatst=[f,t]}
let laatst=[];lees();for(let i=0;i<st.stap;i++){zet(P.s[i].a[0]);if(P.s[i].r)zet(P.s[i].r)}if(st.klaar===1)zet(P.s[st.stap]?.a[0]||P.s.at(-1).a[0]);
const L=()=>P.s[Math.min(st.stap,P.s.length-1)],mijn=c=>c&&(c<'a')===wit;
function teken(){const bord=$('#pz-bord'),doel=kies===null?[]:L().l.filter(m=>ix(m)===kies).map(m=>ix(m.slice(2)));
 bord.innerHTML=[...Array(64).keys()].map(k=>{const i=wit?k:63-k,c=b[i],d=(i%8+(i>>3))%2;return '<button type="button" data-i="'+i+'" class="'+(d?'d':'l')+(kies===i?' k':'')+(laatst.includes(i)?' z':'')+(doel.includes(i)?(c?' v':' p'):'')+'" aria-label="'+nm(i)+(c?' '+T.stuk[c.toUpperCase()]:'')+'"'+(st.klaar||bezig?' tabindex="-1"':'')+'>'+(c?'<svg viewBox="0 0 64 64" class="'+(c<'a'?'w':'b')+'" aria-hidden="true"><use href="#pz-'+c.toUpperCase()+'"/></svg>':'')+'</button>'}).join('');
 if(!OEF)$('#pz-levens').textContent='♥'.repeat(st.levens)+'♡'.repeat(3-st.levens);
 if(!OEF)$('#pz-reeks').textContent=st.reeks>1||st.klaar===1&&st.reeks?'🔥 '+st.reeks:'';
 if(!st.klaar)$('#pz-opdracht').textContent=(wit?T.wit:T.zwart)+' '+(P.s.length-st.stap>1?T.mat2:T.mat1);
 $('#pz-na').hidden=!st.klaar;if(st.klaar){$('#pz-opdracht').textContent=st.klaar===1?T.goed[OEF?Math.min(st.mis,2):3-st.levens]:T.mis;$('#pz-zet').textContent=T.oplossing+' '+P.s.map(x=>x.a[0].slice(0,2)+'→'+x.a[0].slice(2,4)).join(', ')}}
const zeg=t=>{$('#pz-zeg').textContent=t};
function einde(goed){if(OEF){st.klaar=1;st.n++;bewaar();st.klaar=1;teken();zeg('');return}st.klaar=goed?1:2;if(goed){st.reeks=st.laatste===dag-1?(st.reeks||0)+1:1;st.laatste=dag}else st.reeks=0;bewaar();teken();zeg('')}
function speel(m){kies=null;const S=L();
 if(!S.a.some(a=>a===m)){st.levens--;st.mis=(st.mis||0)+1;bewaar();if(!st.levens)return einde(false);teken();zeg(T.fout);if(OEF&&st.mis>1)$('#pz-bord [data-i="'+ix(S.a[0])+'"]').classList.add('k');$('#pz-bord').animate?.([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(0)'}],{duration:260});return}
 zet(m);if(!S.r)return einde(true);zeg(T.nog);bezig=true;teken();setTimeout(()=>{zet(S.r);st.stap++;bezig=false;bewaar();teken()},700)}
$('#pz-bord').onclick=e=>{const q=e.target.closest('button');if(!q||st.klaar||bezig)return;const i=+q.dataset.i;
 if(kies!==null){const m=L().l.filter(m=>ix(m)===kies&&ix(m.slice(2))===i);if(m.length)return speel(m.find(x=>L().a.includes(x))||m.find(x=>x[4]==='q')||m[0])}
 kies=mijn(b[i])&&kies!==i?i:null;teken();if(kies!==null)$('#pz-bord [data-i="'+i+'"]').focus({preventScroll:true})};
if(OEF)$('#pz-verder').onclick=()=>{Object.assign(st,{stap:0,klaar:0,mis:0});laatst=[];kies=null;kiesPuzzel();lees();zeg('');toonNr();teken()};else $('#pz-deel').onclick=async()=>{const t=T.naam+' #'+nr+'  '+(st.klaar===1?'♥'.repeat(st.levens)+'🤍'.repeat(3-st.levens)+' ♟→♛':'🤍🤍🤍 🙈')+(st.reeks>1?'  🔥'+st.reeks:'')+'\n'+location.origin+location.pathname;
 try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);zeg(T.gekopieerd)}}catch(e){if(e?.name!=='AbortError')prompt(T.deel,t)}};
const toonNr=()=>{$('#pz-nr').textContent=OEF?nr+'/'+D.p.length:'#'+nr};toonNr();teken();
maakSleep(document.querySelector('.pz-spel')||document.body);

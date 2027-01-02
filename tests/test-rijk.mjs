/* Het rijk van Chesselot: elke stelling, elk antwoord, elke route, elke relikwie en alle teksten in beide talen. */
import fs from 'node:fs';import assert from 'node:assert';import {GEBIED,RELIK,KUNDE,TEKST,kiesTaal} from '../vertaling/rijk-inhoud.mjs';
const R=new URL('../',import.meta.url).pathname,js=fs.readFileSync(R+'rijk.mjs','utf8'),a=js.slice(js.indexOf("const FILES='abcdefgh'"),js.indexOf('const $=s=>')),stuk=(n,e)=>{const i=js.indexOf(n);return js.slice(i,js.indexOf(e,i)).replace(/^export /,'')};
const K=new Function(a+"const fen4=s=>fen(s).split(' ').slice(0,4).join(' ');"+stuk('const WAARDE=','/* Uitslag')+stuk('export function uitslag','async function denk')+stuk('export function route','/* =====')+';return {parse,legal,code,play,idx,inCheck,route,uitslag,fen4,type}')();
const plat=(o,p='')=>o&&typeof o==='object'?Object.entries(o).flatMap(([k,v])=>plat(v,p+'.'+k)):[[p,o]];
for(const o of [GEBIED,RELIK,KUNDE,TEKST]){const nl=plat(kiesTaal(o,'nl')),en=plat(kiesTaal(o,'en'));assert.deepEqual(nl.map(x=>x[0]),en.map(x=>x[0]));for(const [p,v] of [...nl,...en])assert(v!==undefined&&(v!==''||/\.r\.\d+\.1$/.test(p)),p)}
/* Enkel het geschilderde hof, nooit de vrolijke bende. */
assert(!/blub|piep|kwak|bliep|vonk|oehoe|kosma|dino|saurus/i.test(JSON.stringify([GEBIED,RELIK,TEKST])));assert.equal(GEBIED.length,10);assert.equal(RELIK.length,64);const soorten=new Set(),ids=new Set(),telbaar={},B=JSON.parse(fs.readFileSync(R+'klas.json','utf8')).thema;let n=0;
const BANK=['vision','defense','mate','fork','pin','endgame','mate2','tactic'];
const vraag=(g,s)=>{assert(TEKST&&s.b,g.id);if(s.k==='zeg'){assert(s.r.length);return}if(s.k==='bank'){assert(B[s.th].l.length>=s.n*3);soorten.add(s.th);return}if(s.k==='herhaal'||s.k==='bord')return;
 n++;assert(KUNDE[s.s],s.s);const id=g.id+':'+s.s+(s.id||'');assert(!ids.has(id),'dubbel '+id);ids.add(id);(telbaar[s.s]??=new Set()).add(id);soorten.add(s.s);
 const p=s.f&&K.parse(s.f);if(s.f){assert.equal(p.b.length,64,s.f)}
 if(s.k==='zet'){const l=K.legal(p),c=l.map(K.code);assert(s.a.length&&s.a.every(x=>c.includes(x)),id+s.a);assert(!K.inCheck({...p,c:p.c==='w'?'b':'w'}),id);if(/ladder|achterlijn/.test(s.s)||id==='marsh:patc'){const q=K.play(p,l.find(m=>K.code(m)===s.a[0]));assert(K.inCheck(q)&&!K.legal(q).length,id+' geen mat');assert.equal(l.filter(m=>{const q=K.play(p,m);return K.inCheck(q)&&!K.legal(q).length}).length,1,id+' meer dan één mat')}}
 if(s.k==='pad'){const w=K.route(p,s.d.map(K.idx),s.m||9);assert(w.length,id+' geen route');if(s.m)assert(w.length<=s.m,id)}
 if(s.k==='kies'){assert(s.c[s.j],id);if(s.s==='pat')assert.equal(K.legal(p).length,0,id)}
 if(s.k==='veld')assert(s.d.every(x=>/^[a-h][1-8]$/.test(x)))};
for(const g of GEBIED){for(const s of g.st)vraag(g,s);for(const h of g.her)typeof h==='string'?assert(B[h]):vraag(g,h);assert.equal(g.duel.f.length,4);for(const f of g.duel.f){const p=K.parse(f);assert.equal(p.c,'w',g.id);assert(K.legal(p).length>0&&!K.inCheck({...p,c:'b'}),g.id+f);assert.equal(K.uitslag([f],g.duel.doel),null,g.id)}
 for(let l=0;l<4;l++)assert(g.st.filter(s=>!s.v||s.v.includes(l)).length>=4,g.id+l)}
/* Geen enkele relikwie is onbereikbaar. */
for(const [t,v] of RELIK){if(v.s)assert(BANK.includes(v.s)?v.n<=B[v.s].l.length*.4:(telbaar[v.s]?.size||0)>=v.n,t.nl);else assert(v.g||v.d?GEBIED.some(g=>g.id===(v.g||v.d)):v.x,t.nl)}
/* Uitslagen: mat, pat, remise, promotie en opening. */
const speel=(f,...z)=>{const l=[f];for(const x of z){const p=K.parse(l.at(-1)),m=K.legal(p).find(m=>K.code(m)===x);assert(m,x);l.push(K.fen4(K.play(p,m)))}return l};
assert.equal(K.uitslag(speel('7k/8/5K2/6Q1/8/8/8/8 w - -','g5g7'),'mat').u,'w');assert.equal(K.uitslag(speel('7k/5K2/8/8/8/6Q1/8/8 w - -','g3g6'),'mat').r,'r_pat');assert.equal(K.uitslag(speel('8/P6k/8/8/8/8/8/K7 w - -','a7a8q'),'promo').u,'w');assert.equal(K.uitslag(speel('7k/P7/8/8/8/8/8/K7 w - -','a7a8r'),'dame').u,'w');assert.equal(K.uitslag(speel('8/P1k5/8/8/8/8/8/K7 w - -','a7a8q'),'dame').u,'w');assert.equal(K.uitslag(speel('8/Pk6/8/8/8/8/8/K7 w - -','a7a8q'),'dame'),null);
assert.equal(K.uitslag(speel('7k/8/8/8/8/8/7p/K7 b - -','h2h1q'),'promo').u,'v');const heen=['g1f3','g8f6','f3g1','f6g8'];assert.equal(K.uitslag(speel('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',...heen,...heen),'mat').r,'r_drie');
console.log('rijk ok',n,'opdrachten');
/* Loopwereld: elke opdracht, wandelaar, kist en poort is te bereiken, in elk gebied; beelden bestaan. */
{const {LEVEL,VLOER,WT,FIGUUR}=await import('../vertaling/rijk-levels.mjs'),{zoekPad,rooster}=await import('../vertaling/rijk-wereld.mjs'),A=JSON.parse(fs.readFileSync(R+'assets/rijk/wereld.json','utf8')).frames;
 for(const f of Object.values(VLOER))assert(A[f],f);const a=plat(kiesTaal({LEVEL,WT},'nl')),b=plat(kiesTaal({LEVEL,WT},'en'));assert.deepEqual(a.map(x=>x[0]),b.map(x=>x[0]));
 for(const g of GEBIED){const L=LEVEL[g.id];assert(L,g.id);const {v,dicht}=rooster(L),vrij=(x,y)=>x>=0&&y>=0&&x<L.b&&y<L.h&&!dicht.has(x+','+y);assert(vrij(...L.start),g.id+' start');for(const r of v)for(const c of r)assert(VLOER[c],g.id+c);
  for(const p of [...L.post,L.poort]){assert(vrij(...p),g.id+' post '+p);assert(zoekPad(vrij,L.start,p),g.id+' onbereikbaar '+p)}
  for(const q of [L.kist,...L.w.map(w=>[w.x,w.y])])assert(zoekPad(vrij,L.start,q,true),g.id+' onbereikbaar '+q);
  for(const [f,x,y] of L.o)assert((A[f]||f==='vuur')&&x<L.b&&y<L.h,g.id+f+x+','+y);for(const w of L.w)assert(fs.existsSync(R+'assets/rijk/fig/'+w.f+'.webp'),w.f);const f=[...new Set([g.gast,...g.st.map(s=>s.r?s.r[0][0]:s.g)])].filter(x=>x&&x!=='ridder').map(x=>FIGUUR[x]);assert(f.every(x=>A[x]))}
 const alle=GEBIED.flatMap(g=>LEVEL[g.id].w.map(w=>w.f));assert.equal(new Set(alle).size,alle.length,'bewoner komt twee keer voor');
 /* Ook met de gast uit elke taal erbij blijft alles bereikbaar. */
 {const {EIGEN,EIGENPLEK}=await import('../vertaling/rijk-bewoners.mjs');for(const [id,p] of Object.entries(EIGENPLEK)){const L=LEVEL[id],{dicht}=rooster(L);assert(!dicht.has(p.join())&&![...L.post,L.poort].some(q=>q?.join()===p.join()),id);dicht.add(p.join());const vrij=(x,y)=>x>=0&&y>=0&&x<L.b&&y<L.h&&!dicht.has(x+','+y);for(const q of [...L.post,L.poort].filter(Boolean))assert(zoekPad(vrij,L.start,q),id+q);for(const q of [L.kist,p,...L.w.map(w=>[w.x,w.y])].filter(Boolean))assert(zoekPad(vrij,L.start,q,true),id+q)}for(const [l,x] of Object.entries(EIGEN))for(const w of x)assert(fs.existsSync(R+'assets/rijk/fig/'+w[0]+'.webp')&&w[1]&&w[2],l+w[0])}
 console.log('loopwereld ok')}
/* Nooit samenvoegtekens online zetten. */
for(const f of ['vertaling/bron.html','index.html','en/index.html','ar/index.html','vertaling/klas.mjs','vertaling/build-uitleg.mjs'])assert(!/^(<{7} |>{7} )/m.test(fs.readFileSync(R+f,'utf8')),f);

/* Het Levende Schaakbord: elk van de dertig borden is op te lossen in precies het opgegeven aantal zetten, en langs die weg word je nooit gezien. */
{const LB=await import('../vertaling/rijk-bord.mjs'),X=JSON.parse(fs.readFileSync(R+'vertaling/rijk-borden.json','utf8'));let n=0;for(const g of GEBIED){assert.equal(X[g.id].length,3);for(const L of X[g.id]){const B=LB.lees(L),o=LB.losOp(B);assert(o&&o.length===L.par,g.id);let s=LB.begin(B),r;assert(!LB.bewaakt(B,s).has(s.i));for(const i of o){assert(LB.zetten(B,s).includes(i));r=LB.zet(B,s,i);assert(!r.gezien);s=r.s}assert(r.klaar&&s.j===(1<<B.juweel.length)-1);n++}}console.log('levende borden ok',n)}

/* Het mysterie: precies één verdachte blijft over, elk ander wordt door één spoor vrijgepleit; antwoorden bestaan op het bord. */
{const {SPOOR,VERDACHT,DADER}=await import('../vertaling/rijk-mysterie.mjs'),u=SPOOR.map(x=>x.uit).filter(Boolean);assert.equal(new Set(u).size,u.length);assert.deepEqual([...Object.keys(VERDACHT)].filter(k=>!u.includes(k)),[DADER]);for(const x of SPOOR){assert(GEBIED.some(g=>g.id===x.r));assert(x.o.k==='kies'?x.o.c[x.o.j]:x.o.d.length===1);assert(x.o.p&&x.o.h&&x.o.w&&x.z&&x.v)}console.log('mysterie ok',SPOOR.length)}

/* Vertalingen: zelfde nummers, dezelfde velden, dezelfde plaatshouders (N, M, H) en dezelfde spatie op het einde als in het Engels. */
{const T=new URL('../vertaling/rijk-talen/',import.meta.url),lees=f=>new Map(fs.readFileSync(new URL(f,T),'utf8').split('\n').filter(x=>/^\d+\|/.test(x)).map(x=>[+x.slice(0,x.indexOf('|')),x.slice(x.indexOf('|')+1)])),EN=lees('en.txt'),fout=[];
 const velden=t=>[...new Set(t.match(/[a-h][1-8]/g)||[])].sort().join(),ph=t=>/^(A knight|A pawn)/.test(t)?'':(t.match(/(?<![\w-])[NMH](?![\w-])/g)||[]).sort().join('');
 for(const f of fs.readdirSync(T).filter(f=>f!=='en.txt')){const v=lees(f);assert(v.get(9999),f);for(const [i,t] of v){if(i===9999)continue;const e=EN.get(i);if(!e){fout.push(f+' '+i+' onbekend');continue}if(velden(t)!==velden(e))fout.push(f+' '+i+' velden: '+t);if(ph(e)&&![192].includes(i)&&ph(t)!==ph(e))fout.push(f+' '+i+' plaatshouder: '+t);if(/ $/.test(e)!==/ $/.test(t)&&!/^(zh|yue)/.test(f))fout.push(f+' '+i+' spatie');if(!t.trim())fout.push(f+' '+i+' leeg')}}
 assert.deepEqual(fout,[]);console.log('talen van het rijk ok',fs.readdirSync(T).length)}

/* De spiegel: pas na drie opgaven, zwak gaat voor sterk, weigeren werkt tot er drie nieuwe opgaven zijn. */
{const b=fs.readFileSync(R+'rijk.mjs','utf8'),i=b.indexOf('const ZWAARDER='),V=new Function(b.slice(i,b.indexOf('function spiegel(')).replace('export ','')+';return voorstel')(),k=(a,z)=>({a:Array(a).fill('x'),z:Array(z).fill('x'),t:1});
 assert.equal(V({fork:k(2,0)}),null);assert.deepEqual(V({fork:k(4,1),mate:k(9,9)}),{soort:'oef',k:'fork',naar:'fork',z:1,h:3});assert.equal(V({mate:k(5,4)}).naar,'mate2');assert.equal(V({fork:k(4,1)},{fork:7}),null);assert.equal(V({fork:k(7,1)},{fork:7}).k,'fork');assert.equal(V({levend:k(9,0)}),null);console.log('spiegel ok')}
/* Elk spelletje bij een bewoner moet ook echt te openen zijn: in het avontuur zelf of in het venster. */
{const r=fs.readFileSync(new URL('../vertaling/rijk.mjs',import.meta.url),'utf8'),bin=new Set(r.match(/BINNEN=k=>\/\^\(([a-z|]+)\)/)[1].split('|'));const {SOORTEN}=await import('../vertaling/rijk-spelletjes.mjs');for(const p of ['rijk.html','in/realm.html','ta/realm.html']){const D=JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8').match(/id="rk-data">(.*?)<\/script>/s)[1]);for(const k in D.level)for(const w of D.level[k].w)if(w.spel&&w.spel!=='puzzel')assert(bin.has(w.spel)||SOORTEN.includes(w.spel)||D.spel.n[w.spel],k+' '+w.n+': '+w.spel+' kan niet openen')}}

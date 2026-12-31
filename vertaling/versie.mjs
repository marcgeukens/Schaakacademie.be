/* Geeft elk script en stijlblad een versienummer op basis van de inhoud (…?v=1a2b3c4d). Zo gebruikt een browser na een update
   nooit een oud bestand bij een nieuwe pagina. Draait als laatste stap, na alle bouwscripts, en past ook de CSP-code aan. */
import fs from 'node:fs';import {createHash} from 'node:crypto';import {TALEN} from './talen.mjs';
import {werkSeoBij} from './seo.mjs';import {ingang,ingangStijl,PAGINA} from './build-rijk.mjs';
const R=new URL('../',import.meta.url).pathname,rd=f=>fs.readFileSync(f,'utf8'),h=t=>createHash('sha256').update(t).digest('hex').slice(0,8),sha=t=>'sha256-'+createHash('sha256').update(t).digest('base64');
/* Balk naar de schaakklas op de startpagina, onder de puzzel van de dag. */
const X=JSON.parse(rd(R+'vertaling/uitleg.json')),balk=(s,taal)=>{const L=X[taal],MATCH={en:'Match',in:'Match',bn:'ম্যাচ',sw:'Mechi',tr:'Maç',te:'మ్యాచ్'}[taal];if(MATCH)s=s.replace(/(\['duel',')[^']+(','[♚♞]'\])/,(m,a,b)=>a+MATCH+b);const pad='./'+(taal==='nl'?L.dir:L.dir.split('/').slice(1).join('/'))+L.klas.s+'.html',[a,b]=L.klas.balk,ontdek=/\['news','([^']+)'/.exec(s)[1];
 s=s.replace(/<a class="klas-strip(?: ontdek-strip)?"[\s\S]*?<\/a>/g,'');let n=0;s=s.replace(/<a class="day-strip"[\s\S]*?<\/a>/g,m=>{n++;return m+'<a class="klas-strip" href="'+pad+'"><b aria-hidden="true">✎</b><span><strong>'+a+'</strong><small>'+b+'</small></span><i aria-hidden="true">›</i></a><a class="klas-strip ontdek-strip" href="#discover"><b aria-hidden="true">✦</b><span><strong>'+ontdek+'</strong></span><i aria-hidden="true">›</i></a>'});{const M=/\['duel','([^']+)'/.exec(s)[1];s=s.replace(/(p\('mPlay',(?:b\('\w+'\)|'N'),')[^']+'/g,(m,a)=>a+M+"'")}if(n!==2)throw Error('balk '+taal+' '+n);
 s=s.replace(/(dataset\.nav==='rijk'\)location\.href='\.\/)[\w-]+\.html/,(m,a)=>a+PAGINA[taal].bestand);
 /* Bovenaan de startpagina: de poort naar het rijk, waar die taal bestaat. */
 const poort=ingang(taal),plek='<div class="club-home">';if(poort){s=s.replace(/<a class="rijk-poort"[\s\S]*?<\/a>/g,'');if(!s.includes("innerHTML='"+plek))throw Error('poort '+taal);s=s.replaceAll("innerHTML='"+plek,()=>"innerHTML='"+plek+poort)}
 return s};
/* Kleurenschema: de donkerblauwe tinten worden woudgroen (schaakacademie.be, Chesselot en het rijk) of pruim (het rijk van Chess Mahal). Felle accenten en tekeningen blijven zoals ze zijn. */
const INDIA=['in','hi','ta','bn','mr','te'],verf=(css,pruim=false)=>css.replace(/#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/gi,(m,x)=>{const d=x.length<5?[...x].map(c=>c+c).join(''):x,[r,g,b]=[0,2,4].map(i=>parseInt(d.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,D=mx-mn;if(!D)return m;const s=D/(l>.5?2-mx-mn:mx+mn),h=60*(mx===r?((g-b)/D+6)%6:mx===g?(b-r)/D+2:(r-g)/D+4);if(h<195||h>262||s<=.12||l>=.62||l>.4&&s>.35)return m;
 const H=pruim?322:158,S=s*(pruim?.6:.62)*(l>.42?.8:1),L=l*.92,c=(1-Math.abs(2*L-1))*S,k=n=>{const q=(n+H/30)%12;return Math.round(255*(L-c/2*Math.max(-1,Math.min(q-3,9-q,1)))).toString(16).padStart(2,'0')};return '#'+k(0)+k(8)+k(4)+d.slice(6)}),
 verfBlad=(f,p)=>{if(!fs.existsSync(f))return;const a=rd(f),b=f.endsWith('.css')?verf(a,p):a.replace(/<style[^>]*>[\s\S]*?<\/style>|<meta name="theme-color"[^>]*>/g,m=>verf(m,p));if(a!==b)fs.writeFileSync(f,b)},
 bladen=d=>fs.existsSync(d)?fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(/^(assets|vendor)$/.test(e.name)?[]:bladen(d+e.name+'/')):/\.(html|css)$/.test(e.name)?[d+e.name]:[]):[];
for(const f of [...fs.readdirSync(R).filter(f=>/\.(html|css)$/.test(f)).map(f=>R+f),...bladen(R+'uitleg/'),...bladen(R+'en/')])verfBlad(f);
for(const [l,P] of Object.entries(PAGINA)){verfBlad(R+P.map+'rijk.css',INDIA.includes(l));verfBlad(R+P.map+P.bestand,INDIA.includes(l))}
const BALKSTIJL=l=>'<style id="klas-balk">'+ingangStijl(l)+'@media(min-width:721px){.ontdek-strip{display:none!important}}.klas-strip{display:flex;align-items:center;gap:14px;margin:10px 0 0;padding:9px 18px;border:1px solid #c8973f88;border-radius:14px;background:#0b152499;color:#fff!important;text-decoration:none!important}.klas-strip:hover{border-color:#efbd59}.klas-strip b{width:30px;text-align:center;font-size:22px;line-height:1;color:#efbd59}.klas-strip strong{display:block;font-size:16px;color:#ffd98d}.klas-strip small{font-size:14px;color:#e8e4da}.klas-strip i{margin-inline-start:auto;font-size:24px;font-style:normal;color:#efbd59}[dir=rtl] .klas-strip i{transform:scaleX(-1)}</style>';
for(const [taal,,,map] of TALEN){const D=R+map;if(!fs.existsSync(D+'index.html'))continue;
 const v=(m,q,n)=>fs.existsSync(D+n)?q+'./'+n+'?v='+h(rd(D+n))+q:m,imp=t=>t.replace(/(from\s*)(['"])\.\/([\w-]+\.mjs)(?:\?v=[^'"]*)?['"]/g,(m,f,q,n)=>f+v(q+'./'+n+q,q,n));
 for(let i=0;i<3;i++)for(const f of fs.readdirSync(D).filter(f=>/^(beginners|cloud|openings|ridders|stockfish-client|lesspellen|config|engine)\.mjs$/.test(f))){const a=rd(D+f),b=imp(a);if(a!==b)fs.writeFileSync(D+f,b)}
 let p=rd(D+'index.html');const oud=/<script type="module">([\s\S]*?)<\/script>/.exec(p)[1],nieuw=balk(imp(oud),taal).replace(/wachtwoord\.html(\?taal=\w+)?/g,m=>taal==='nl'?m:'wachtwoord.html?taal='+taal);
 if(!p.includes(sha(oud)))throw Error(map+'index.html: CSP klopt niet vóór versie');
 p=p.split(sha(oud)).join(sha(nieuw)).replace('<script type="module">'+oud,()=>'<script type="module">'+nieuw).replace(/href="(\.\/)?([\w-]+\.css)(\?v=[^"]*)?"/g,(m,d='',n)=>fs.existsSync(D+n)?'href="'+d+n+'?v='+h(rd(D+n))+'"':m);
 p=p.replace(/<style id="klas-balk">[\s\S]*?<\/style>/,'').replace('</head>',()=>(/^(nl|en)$/.test(taal)?verf(BALKSTIJL(taal)):BALKSTIJL(taal))+'</head>');
 fs.writeFileSync(D+'index.html',p)}
for(const p of Object.values(PAGINA)){const f=p.map+p.bestand,D=R+p.map;if(!fs.existsSync(R+f))continue;for(const n of ['rijk.mjs'])fs.writeFileSync(D+n,rd(D+n).replace(/((?:from|import\()\s*')\.\/(sleep\.mjs|rijk-bord\.mjs|rijk-wereld\.mjs)(?:\?v=\w+)?'/g,(m,a,x)=>a+'./'+x+'?v='+h(rd(D+x))+"'"));fs.writeFileSync(R+f,rd(R+f).replace(/(src|href)="(rijk\.(?:mjs|css))(?:\?v=\w+)?"/g,(m,a,n)=>a+'="'+n+'?v='+h(rd(D+n))+'"'))}
/* Elke site heeft haar eigen contactadres; de Nederlandse site houdt info@schaakacademie.be. Alle drie komen bij Marc aan. */
const CHESSELOT_MAIL='info@chesselot.com',ADRES=/info@(?:schaakacademie\.be|chesselot\.com|chessmahal\.com)/g;
const MAHAL=['in','hi','ta','bn','mr','te'],paginas=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(/^(assets|vendor)$/.test(e.name)?[]:paginas(d+e.name+'/')):e.name.endsWith('.html')?[d+e.name]:[]);
for(const [taal,,,map] of TALEN){if(!map||!fs.existsSync(R+map))continue;const adres=MAHAL.includes(taal)?'info@chessmahal.com':CHESSELOT_MAIL;
 for(const f of paginas(R+map)){const a=rd(f);
  let b=a.replace(ADRES,adres);if(a===b)continue;const s=t=>/<script type="module">([\s\S]+?)<\/script>/.exec(t)?.[1];if(s(a))b=b.split(sha(s(a))).join(sha(s(b)));fs.writeFileSync(f,b)}}
werkSeoBij();
console.log('versies en voorkeursadressen bijgewerkt');

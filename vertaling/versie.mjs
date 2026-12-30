/* Geeft elk script en stijlblad een versienummer op basis van de inhoud (…?v=1a2b3c4d). Zo gebruikt een browser na een update
   nooit een oud bestand bij een nieuwe pagina. Draait als laatste stap, na alle bouwscripts, en past ook de CSP-code aan. */
import fs from 'node:fs';import {createHash} from 'node:crypto';import {TALEN} from './talen.mjs';
import {werkSeoBij} from './seo.mjs';
const R=new URL('../',import.meta.url).pathname,rd=f=>fs.readFileSync(f,'utf8'),h=t=>createHash('sha256').update(t).digest('hex').slice(0,8),sha=t=>'sha256-'+createHash('sha256').update(t).digest('base64');
for(const [,,,map] of TALEN){const D=R+map;if(!fs.existsSync(D+'index.html'))continue;
 const v=(m,q,n)=>fs.existsSync(D+n)?q+'./'+n+'?v='+h(rd(D+n))+q:m,imp=t=>t.replace(/(from\s*)(['"])\.\/([\w-]+\.mjs)(?:\?v=[^'"]*)?['"]/g,(m,f,q,n)=>f+v(q+'./'+n+q,q,n));
 for(let i=0;i<3;i++)for(const f of fs.readdirSync(D).filter(f=>/^(beginners|cloud|openings|ridders|stockfish-client|lesspellen|config|engine)\.mjs$/.test(f))){const a=rd(D+f),b=imp(a);if(a!==b)fs.writeFileSync(D+f,b)}
 let p=rd(D+'index.html');const oud=/<script type="module">([\s\S]*?)<\/script>/.exec(p)[1],nieuw=imp(oud);
 if(!p.includes(sha(oud)))throw Error(map+'index.html: CSP klopt niet vóór versie');
 p=p.split(sha(oud)).join(sha(nieuw)).replace('<script type="module">'+oud,()=>'<script type="module">'+nieuw).replace(/href="(\.\/)?([\w-]+\.css)(\?v=[^"]*)?"/g,(m,d='',n)=>fs.existsSync(D+n)?'href="'+d+n+'?v='+h(rd(D+n))+'"':m);
 fs.writeFileSync(D+'index.html',p)}
/* Elke site heeft haar eigen contactadres; de Nederlandse site houdt info@schaakacademie.be.
   info@chesselot.com werkt nog niet (30 december 2026): zet CHESSELOT_MAIL pas daarna op 'info@chesselot.com' en draai dit script. */
const CHESSELOT_MAIL='info@schaakacademie.be',ADRES=/info@(?:schaakacademie\.be|chesselot\.com|chessmahal\.com)/g;
const MAHAL=['in','hi','ta','bn','mr','te'],paginas=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(/^(assets|vendor)$/.test(e.name)?[]:paginas(d+e.name+'/')):e.name.endsWith('.html')?[d+e.name]:[]);
for(const [taal,,,map] of TALEN){if(!map||!fs.existsSync(R+map))continue;const adres=MAHAL.includes(taal)?'info@chessmahal.com':CHESSELOT_MAIL;
 for(const f of paginas(R+map)){const a=rd(f);
  let b=a.replace(ADRES,adres);if(a===b)continue;const s=t=>/<script type="module">([\s\S]+?)<\/script>/.exec(t)?.[1];if(s(a))b=b.split(sha(s(a))).join(sha(s(b)));fs.writeFileSync(f,b)}}
werkSeoBij();
console.log('versies en voorkeursadressen bijgewerkt');

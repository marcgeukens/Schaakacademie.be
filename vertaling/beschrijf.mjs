/* Zet het taalmenu op de Nederlandse pagina goed en geeft elke "over"-pagina een beschrijving voor zoekmachines. */
import fs from 'node:fs';import {TALEN} from './talen.mjs';
const R=new URL('../',import.meta.url).pathname;
for(const p of ['over.html','privacy.html',...TALEN.filter(t=>t[3]).flatMap(t=>[t[3]+'about.html',t[3]+'privacy.html'])]){const f=R+p;if(!fs.existsSync(f))continue;let h=fs.readFileSync(f,'utf8');
 h=h.replace(/<meta name="description"[^>]*>/,'');const x=[...h.slice(h.indexOf('<main')).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m=>m[1].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()).find(t=>t.length>40)||'';
 let d=x;if(d.length>158){const c=d.slice(0,158),i=Math.max(...['. ','? ','! ','。','！','। '].map(s=>c.lastIndexOf(s)));d=i>50?c.slice(0,i+1):c.replace(/\s+\S*$/,'')+'…'}
 if(d)h=h.replace('</title>','</title><meta name="description" content="'+d.replace(/"/g,'&quot;')+'">');fs.writeFileSync(f,h)}

// Controleert de Spaanse site: zelfde oefeningen als het Nederlands, geldige CSP, geen verwijzing buiten de eigen map en geen achtergebleven Nederlands.
import {readFileSync,existsSync,readdirSync} from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const R=new URL('../',import.meta.url),rd=f=>readFileSync(new URL(f,R),'utf8'),scr=h=>/<script type="module">([\s\S]*?)<\/script>/.exec(h)[1],nl=rd('index.html'),hi=rd('es/index.html'),data=h=>JSON.parse(/const DATA=(.*?);?\n/.exec(scr(h))[1]);
assert(hi.includes("'sha256-"+createHash('sha256').update(scr(hi)).digest('base64')+"'"),'CSP klopt niet: bouw opnieuw');
const a=data(nl).all,b=data(hi).all;assert.equal(a.length,b.length);a.forEach((q,i)=>{for(const k of ['id','fen','mod'])assert.equal(q[k],b[i][k]);assert.deepEqual(q.answers,b[i].answers);for(const k of ['prompt','explain'])if(b[i][k]){const w=b[i][k].match(/\b(het|een|met|naar|zet|op|wit|zwart)\b/i);assert(!w,q.id+': '+b[i][k])}});
const codes=s=>[...s.matchAll(/(?:\bid:|lesson\(|game\(|puzzles\(|recap\(|foe:|bot:|theme:|variant:|icon:|als:)'([^']*)'/g)].map(m=>m[1]);for(const f of ['beginners.mjs','ridders.mjs'])assert.deepEqual(codes(rd('es/'+f)),codes(rd(f)),f);
const {ridders:x}=await import('../ridders.mjs'),{ridders:y}=await import('../es/ridders.mjs');for(const id in x)for(const k in x[id])if(Array.isArray(x[id][k])){assert.equal(x[id][k].length,y[id][k].length);x[id][k].forEach((t,i)=>assert.equal(/{stuk}/i.test(t),/{stuk}/i.test(y[id][k][i]),id+' '+k+i))}
for(const f of readdirSync(new URL('es/',R)))if(/\.(html|mjs|css)$/.test(f)){const t=rd('es/'+f).replace('"deel":"../"','');assert(!/["'(]\.\.\//.test(t),f+' verwijst buiten de map');}
for(const m of hi.matchAll(/(?:src|href)="(\.\/[^"?#]*)/g))if(!/statistieken|wachtwoord|'\+/.test(m[1]))assert(existsSync(new URL('es/'+m[1],R)),m[1]);
console.log('PASS Spaans: '+b.length+' oefeningen gelijk aan het Nederlands, map staat los');

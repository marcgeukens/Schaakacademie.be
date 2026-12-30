// Controleert dat de Engelse site bij de Nederlandse past: zelfde oefeningen, geldige CSP en geen ontbrekende bestanden.
import {readFileSync,existsSync} from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const R=new URL('../',import.meta.url),rd=f=>readFileSync(new URL(f,R),'utf8'),scr=h=>/<script type="module">([\s\S]*?)<\/script>/.exec(h)[1];
const nl=rd('index.html'),en=rd('en/index.html'),data=h=>JSON.parse(/const DATA=(.*?);?\n/.exec(scr(h))[1]);
assert(en.includes("'sha256-"+createHash('sha256').update(scr(en)).digest('base64')+"'"),'CSP klopt niet: bouw opnieuw');
const a=data(nl).all,b=data(en).all;assert.equal(a.length,b.length);a.forEach((q,i)=>{for(const k of ['id','fen','mod'])assert.equal(q[k],b[i][k]);assert.deepEqual(q.answers,b[i].answers)});
for(const m of en.matchAll(/(?:src|href)="(\.\.?\/[^"?#]*)/g))assert(m[1].includes("'+")||existsSync(new URL('en/'+m[1],R)),m[1]);
const {ridders:x}=await import('../ridders.mjs'),{ridders:y}=await import('../en/ridders.mjs');
for(const id in x)for(const k in x[id])if(Array.isArray(x[id][k])){assert.equal(x[id][k].length,y[id][k].length);x[id][k].forEach((t,i)=>assert.equal(t.includes('{stuk}'),y[id][k][i].includes('{stuk}'),id+' '+k))}
console.log('PASS Engelse site: '+b.length+' oefeningen gelijk aan het Nederlands');
// Vaste codes (geen leestekst) moeten in beide talen gelijk zijn, anders werken lessen of partijen niet.
{const codes=s=>[...s.matchAll(/(?:\bid:|lesson\(|game\(|puzzles\(|recap\(|foe:|bot:|theme:|variant:|icon:|als:)'([^']*)'/g)].map(m=>m[1]);
 for(const f of ['beginners.mjs','ridders.mjs'])assert.deepEqual(codes(rd('en/'+f)),codes(rd(f)),f);assert.deepEqual(codes(scr(en)),codes(scr(nl)),'index');
 const L=await import('../beginners.mjs'),M=await import('../en/beginners.mjs');assert.deepEqual(M.lessons.map(x=>x.id),L.lessons.map(x=>x.id));for(const x of M.lessons)assert(M.guests[x.id],x.id);
 console.log('PASS lessen en codes gelijk in beide talen')}

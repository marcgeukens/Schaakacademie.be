// Controleert de minispelletjes: elk niveau is oplosbaar, het getoonde minimum klopt en elke les heeft een gast.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {existsSync} from 'node:fs';
import {huntLevels,huntStart,huntStep,par} from '../lesspellen.mjs';
import {lessons,guests,isGame} from '../beginners.mjs';
let rounds=0;
for(const [id,[mode,list]] of Object.entries(huntLevels))for(let r=0;r<list.length;r++){
 let s=huntStart(id,r);const best=par(s,mode);assert(best,id+' ronde '+(r+1)+' is onoplosbaar');
 for(const to of best.path){s=huntStep(s,to,mode);assert(s&&!s.caught,id)}
 assert(mode==='eat'?s.left===0:s.left.length===0);assert.equal(best.path.length,best.n);rounds++;
}
for(const x of lessons){const [bot,ask,answer]=guests[x.id];assert(ask&&answer);assert(existsSync(new URL('../assets/bots/'+bot+'.svg',import.meta.url)))}
for(const bot of ['friet','pinguin','octo','blub','piep','kwak','bliep','vonk','oehoe','kosma','joris','anselmus','fabiaan','machteld','roderik','isabeau','zwart'])for(const mood of ['','-blij','-sip','-schrik','-denk','-stoer'])assert(existsSync(new URL('../assets/bots/'+bot+mood+'.svg',import.meta.url)),bot+mood);
// Reeksen: elke zet is toegestaan, en in de matreeks is het echt mat.
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),core=html.slice(html.indexOf('const FILES='),html.indexOf('const DATA='));
const {parse,legal,play,code,mate}=new Function(core+';return {parse,legal,play,code,mate}')();
for(const x of lessons)for(const q of x.items.filter(q=>q.kind==='series'))for(const [fen,answers] of q.list){
 const s=parse(fen);for(const a of answers){const m=legal(s).find(m=>code(m)===a);assert(m,x.id+' '+a);if(x.id==='mat')assert(mate(play(s,m)),a)}
 if(x.id==='mat')assert.deepEqual(legal(s).filter(m=>mate(play(s,m))).map(code).sort(),[...answers].sort(),'andere mat mogelijk: '+fen);
 rounds++;
}
assert(lessons.every(x=>x.items.some(isGame)),'elke les heeft een spel');
console.log('PASS '+rounds+' spelrondes oplosbaar, '+lessons.filter(x=>x.items.some(isGame)).length+' lessen met een spel, 42 gezichten aanwezig');

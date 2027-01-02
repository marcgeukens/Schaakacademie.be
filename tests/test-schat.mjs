/* De schat van de draak: elke kamer is speelbaar, er is altijd een veilige zet, en elk leger staat geldig opgesteld. */
import fs from 'node:fs';import assert from 'node:assert/strict';import {maakKamer,blik,zetten,opstelling,genoeg,PRIJS} from '../vertaling/rijk-schat.mjs';
const js=fs.readFileSync(new URL('../rijk.mjs',import.meta.url),'utf8'),a=js.slice(js.indexOf("const FILES='abcdefgh'"),js.indexOf('const $=s=>')),R=new Function(a+';return {parse,play,legal,inCheck}')();
let z=7;const g=()=>(z=(z*16807)%2147483647)/2147483647;let veilig=0,tot=0,som=[];
for(let n=0;n<4;n++)for(let k=0;k<400;k++){const s=maakKamer(g,n);let goud=0;s.oog=blik(g,s);for(let b=0;b<8;b++){const l=zetten(s);assert(l.length,'vast');const v=l.filter(i=>!s.oog.has(i));tot++;assert(v.length,'geen veilige zet');veilig++;const i=v.sort((x,y)=>(s.goud.get(y)||0)-(s.goud.get(x)||0))[0];goud+=s.goud.get(i)||0;s.goud.delete(i);s.i=i;s.oog=blik(g,s,n>1&&b>2)}som.push(goud)}
assert(som.reduce((x,y)=>x+y,0)/som.length>6);
for(let k=0;k<1500;k++){const l=[];let geld=5+Math.floor(g()*18);while(l.length<9){const t='QRBNP'[Math.floor(g()*5)];if(PRIJS[t]>geld)break;geld-=PRIJS[t];l.push(t)}if(!l.length)l.push('R');const f=opstelling(g,l,R.parse,R.inCheck);assert(f,l.join());const s=R.parse(f);assert(!R.inCheck({...s,c:'b'})&&!R.inCheck(s)&&R.legal(s).length);assert.equal(s.b.filter(Boolean).length,l.length+2,l.join())}
assert(!genoeg(['N','N'])&&!genoeg(['B'])&&genoeg(['B','N'])&&genoeg(['P']));
console.log('schat klopt, gemiddeld goud',(som.reduce((x,y)=>x+y,0)/som.length).toFixed(1),'min',Math.min(...som),'max',Math.max(...som));

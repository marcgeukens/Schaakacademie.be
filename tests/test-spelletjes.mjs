/* De schaakspelletjes: elke opgave is oplosbaar en het antwoord klopt. De oude partijen worden zet voor zet nagespeeld. */
import fs from 'node:fs';import assert from 'node:assert/strict';import {MAAK,PARTIJ,MODERN,spreuken,SOORTEN,speelPartij,weg,matvelden,vorkpad,los_,ruilwaarde,vlucht,JACHT} from '../vertaling/rijk-spelletjes.mjs';
const js=fs.readFileSync(new URL('../rijk.mjs',import.meta.url),'utf8'),a=js.slice(js.indexOf("const FILES='abcdefgh'"),js.indexOf('const $=s=>')),R=new Function(a+';return {parse,play,legal,inCheck,attacks,attacked,color,type,sq}')();
let z=12345;const g=()=>(z=(z*16807)%2147483647)/2147483647,N=+(process.env.N||25);
for(const [k,f] of Object.entries(MAAK)){let traag=0;for(let zw=0;zw<7;zw++)for(let q=0;q<N;q++){const t=performance.now(),o=f(R,g,zw);traag=Math.max(traag,performance.now()-t);const b=o.s.b;
  if(k==='blijft'){assert(weg(R,b));assert(b.every(p=>!p||p<'a'))}if(k==='bouw'){assert.deepEqual(matvelden(R,b,o.p),o.m);assert(o.m.length)}if(k==='spreuk'){assert.deepEqual(spreuken(R,b),o.l);assert(o.l.length);assert(!R.inCheck(o.s)&&!R.inCheck({...o.s,c:'b'}))}if(k==='vork')assert(vorkpad(R,b).length>0);if(k==='los')assert.deepEqual(los_(R,b),[o.i]);if(k==='ruil')assert.equal(ruilwaarde(R,b,o.d)>0,o.ja);if(k==='red'){assert(R.inCheck(o.s));assert(R.legal(o.s).length)}if(k==='jacht'){assert(!R.inCheck(o.s));assert(vlucht(R,{...R.play(o.s,R.legal(o.s)[0]),c:'b'},g)!==null)}}
 if(process.env.TOON)console.log(k,'traagste',traag.toFixed(0)+'ms');assert(traag<2500,k+' te traag')}
for(const p of PARTIJ){const {st,zt}=speelPartij(R,p),e=st.at(-1);assert(R.inCheck(e)&&!R.legal(e).length,p.n);assert(zt.length%2===1&&zt.length>2*p.t+4,p.n)}
for(const p of MODERN){const {st,zt}=speelPartij(R,p);assert(st.at(-1).c===(p.zw?'w':'b')&&zt.length>2*p.t+6,p.n)}
console.log('schaakspelletjes ok',SOORTEN.length);

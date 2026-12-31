import assert from 'node:assert';import {maakZaak,oplossingen,klopt} from '../vertaling/rijk-zaak.mjs';
let som=0;for(let n=0;n<4;n++)for(let s=1;s<=60;s++){const z=maakZaak(s*7919+n,n),o=oplossingen(z.l);assert(o.length===1);assert.deepEqual(o[0],[z.p,z.u]);assert(z.p.indexOf(z.pd)===z.dader);assert(z.l.every(c=>klopt(c,z.p,z.u)));assert(!z.l.some(c=>c[0]==='wp'&&c[1]===z.dader));assert(new Set(oplossingen(z.l.slice(0,-2)).map(([p])=>p.indexOf(z.pd))).size>1);assert.deepEqual(maakZaak(s*7919+n,n),z);som+=z.l.length}
console.log('zaken ok',240,'gemiddeld',(som/240).toFixed(1),'aanwijzingen');

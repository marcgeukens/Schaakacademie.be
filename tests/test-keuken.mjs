/* Keukenroof: elke ronde is haalbaar zonder dat de muis iets steelt, en het maken gaat vlot. */
import assert from 'node:assert/strict';import {maak,weg,zet,zetten} from '../vertaling/rijk-keuken.mjs';
let z=777;const g=()=>(z=(z*16807)%2147483647)/2147483647;let traag=0;
for(const so of ['keuken','wortel'])for(let nv=0;nv<4;nv++)for(let r=0;r<(so==='wortel'?5:6);r++)for(let q=0;q<12;q++){const t=performance.now(),o=maak(g,r,nv,so);traag=Math.max(traag,performance.now()-t);let s=o.s;const w=weg(o.B,s);assert.equal(w.length,o.par);for(const i of w){assert(zetten(o.B,s).includes(i));const x=zet(o.B,s,i);assert(!(x.gestolen>=0));s=x.s}assert.equal(s.f,0);if(r>3&&(so==='keuken'||r===4))assert(o.s.m>=0)}
assert(traag<2500,'keuken te traag '+traag);console.log('keuken ok, traagste '+traag.toFixed(0)+' ms');

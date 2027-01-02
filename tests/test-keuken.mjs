/* Keukenroof: elke ronde is haalbaar zonder dat de muis iets steelt, en het maken gaat vlot. */
import assert from 'node:assert/strict';import {maak,weg,zet,zetten,vast} from '../vertaling/rijk-keuken.mjs';
let z=777;const g=()=>(z=(z*16807)%2147483647)/2147483647;let traag=0;
for(const so of ['keuken','wortel'])for(let nv=0;nv<4;nv++)for(let r=0;r<(so==='wortel'?5:6);r++)for(let q=0;q<12;q++){const t=performance.now(),o=maak(g,r,nv,so);traag=Math.max(traag,performance.now()-t);let s=o.s;const w=weg(o.B,s);assert.equal(w.length,o.par);for(const i of w){assert(zetten(o.B,s).includes(i));const x=zet(o.B,s,i);assert(!(x.gestolen>=0));s=x.s}assert.equal(s.f,0);if(r>3&&(so==='keuken'||r===4))assert(o.s.m>=0)}
assert(traag<2500,'keuken te traag '+traag);console.log('keuken ok, traagste '+traag.toFixed(0)+' ms');

/* Muurvast zitten wordt herkend: loper op licht, koekje op donker (melding van een speler). En een haalbaar begin is nooit 'vast'. */
{const B={n:6,kist:new Set([7,14,17]),eten:[{i:10,e:'x',t:'B'}]};assert(vast(B,{i:26,t:'B',f:1,m:-1}));assert(!vast(B,{i:27,t:'B',f:1,m:-1}));assert(!vast(B,{i:26,t:'R',f:1,m:-1}))}
{let duur=0,dood=0,n=0;for(let q=0;q<150;q++){const o=maak(g,q%2?5:3,q%4,'keuken');assert(!vast(o.B,o.s));let s=o.s;for(let k=0;k<25&&s.f;k++){const l=zetten(o.B,s);if(!l.length)break;s=zet(o.B,s,l[Math.floor(g()*l.length)]).s;const t=performance.now(),v=vast(o.B,s);duur=Math.max(duur,performance.now()-t);n++;if(v){dood++;assert.equal(weg(o.B,s,20,true),null);break}}}assert(duur<400,'vast te traag '+duur);console.log('vast: '+dood+' van 150 willekeurige spellen, traagste '+duur.toFixed(0)+' ms')}

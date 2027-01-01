/* Elke puzzel in alle talen: de antwoorden kloppen, en wat de uitleg beweert (mat, penning, veilig) is op het bord ook echt zo. */
import fs from 'node:fs';import assert from 'node:assert/strict';
const js=fs.readFileSync(new URL('../rijk.mjs',import.meta.url),'utf8'),a=js.slice(js.indexOf("const FILES='abcdefgh'"),js.indexOf('const $=s=>')),R=new Function(a+';return {parse,play,legal,inCheck,sq,attacks,color,type}')();
const code=m=>R.sq(m.f)+R.sq(m.t)+(m.p?m.p.toLowerCase():''),vind=(s,c)=>R.legal(s).find(m=>code(m)===c),mat=s=>R.inCheck(s)&&!R.legal(s).length,veilig=(z,v)=>!R.legal(z).some(m=>m.t===v);
export const pent=(z,van)=>{const x=van%8,y=van>>3,P=R.type(z.b[van]),me=R.color(z.b[van]);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){if(P==='R'&&dx&&dy||P==='B'&&!(dx&&dy))continue;const l=[];for(let u=x+dx,v=y+dy;u>=0&&v>=0&&u<8&&v<8;u+=dx,v+=dy)if(z.b[v*8+u])l.push(v*8+u);if(l.length>1&&R.color(z.b[l[0]])!==me&&R.color(z.b[l[1]])!==me&&R.type(z.b[l[1]])==='K'&&/[NBRQ]/.test(R.type(z.b[l[0]])))return [l[0],l[1]]}return null};
const B=JSON.parse(fs.readFileSync(new URL('../klas.json',import.meta.url),'utf8')).thema;let n=0;
for(const [k,t] of Object.entries(B))t.l.forEach((o,i)=>{n++;const s=R.parse(o.f);for(const c of o.a){const m=vind(s,c);assert(m,k+i+' '+c);const z=R.play(s,m);if(k==='mate')assert(mat(z),k+i);if(k==='pin'){const p=pent(z,m.t);assert(p&&veilig(z,m.t)&&!s.b[m.t],'penning '+i+' '+c);const e=c===o.a[0]?o.e:o.x[c];for(const v of [m.f,m.t,...p])assert(e.includes(R.sq(v)),'uitleg '+i)}if(k==='fork')assert(R.inCheck(z)&&veilig(z,m.t));if(k==='endgame')assert(R.legal(z).length||R.inCheck(z))}
 if(k==='mate')for(const m of R.legal(s))if(mat(R.play(s,m)))assert(o.a.includes(code(m)),'gemiste matzet '+i);
 if(o.r){let z=s;for(const c of o.r){const m=vind(z,c);assert(m,k+i+' reeks');z=R.play(z,m)}if(k==='mate2')assert(mat(z),k+i)}});
/* de andere talen hebben dezelfde stellingen en antwoorden */
for(const l of ['en','in','es','latam','fr','zh','yue','hi','ta','bn','mr','te','de','pt','tr','sw','ar']){const C=JSON.parse(fs.readFileSync(new URL('../'+l+'/klas.json',import.meta.url),'utf8')).thema;for(const k in B)C[k].l.forEach((o,i)=>{assert.equal(o.f,B[k].l[i].f);assert.deepEqual(o.a,B[k].l[i].a);if(k==='pin')assert(!/[a-z]{2} op [a-h]\d/.test(o.e)||l==='nl',l+' onvertaald '+i)})}
console.log('uitleg klopt',n);

/* Alle 60 klaslessen in elke taal: elke stelling is geldig en elk goed antwoord is een legale zet. */
import fs from 'node:fs';import assert from 'node:assert';
const R=new URL('../',import.meta.url).pathname,js=fs.readFileSync(R+'klas.mjs','utf8'),a=js.slice(js.indexOf("const FILES='abcdefgh'"),js.indexOf('const $=s=>')),b=js.slice(js.indexOf('/* ---- lessen ---- */'),js.indexOf('/* ---- netwerk ---- */')).replace('let BOEK=null;','');
const maak=new Function('BOEK','T','BEGIN',a+b+';return {PLAN,lesStappen,lesTitel,legal,parse,code,idx}'),X=JSON.parse(fs.readFileSync(R+'vertaling/uitleg.json','utf8'));let n=0;
for(const [l,L] of Object.entries(X)){const map=R+(L.dir==='uitleg/'?'':L.dir.split('/')[0]+'/'),K=maak(JSON.parse(fs.readFileSync(map+'klas.json','utf8')),L.klas.T,'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -');
 let vorige='';assert.equal(K.PLAN.length,5);for(const P of K.PLAN){assert.equal(P.length,12);for(const c of P){assert(K.lesTitel(c)&&!/undefined/.test(K.lesTitel(c)),l+c);const S=K.lesStappen(c,vorige);vorige=c;assert(S.length>=5,l+c);
  for(const s of S){if(s.k==='uitleg'||s.k==='slot')assert(s.tekst&&!/undefined/.test(s.tekst),l+' '+c+' '+s.k);if(s.k!=='vraag')continue;n++;assert(s.prompt,l+c);if(s.keuze)assert(s.keuze[s.juist],l+c);else if(s.goed[0].length>2){const z=K.legal(K.parse(s.fen)).map(K.code);assert(s.goed.some(g=>z.includes(g)),l+' '+c+' '+s.fen+s.goed)}}}}}
console.log('klaslessen ok',n);

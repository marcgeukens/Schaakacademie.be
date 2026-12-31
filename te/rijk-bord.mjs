/* Het Levende Schaakbord: jij bent een wit stuk, de zwarte stenen stukken bewaken hun velden.
   Zuivere spelregels zonder scherm, dus ook te testen. Een bord is 8 × 8: rij 0 is de verste rij.
   . vloer   # muur   S start   E uitgang   * juweel   K Q R B N = zuil die jou in dat stuk verandert   k q r b n p = wachter
   p: rondes, bv. ['r',[[2,3],[2,6]]] = een toren die heen en weer loopt tussen die velden (x,y). */
const RECHT=[[1,0],[-1,0],[0,1],[0,-1]],SCHUIN=[[1,1],[1,-1],[-1,1],[-1,-1]],SPRONG=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
export function lees(L){
 const s={muur:new Set(),juweel:[],zuil:{},wacht:[],start:null,uit:null,als:L.als||'K',b:8,h:L.v.length};
 L.v.forEach((r,y)=>[...r].forEach((c,x)=>{const i=y*8+x;if(c==='#')s.muur.add(i);else if(c==='S')s.start=i;else if(c==='E')s.uit=i;else if(c==='*')s.juweel.push(i);else if(/[KQRBN]/.test(c))s.zuil[i]=c;else if(/[kqrbnp]/.test(c))s.wacht.push({t:c,pad:[i]})}));
 for(const [t,pad] of L.p||[])s.wacht.push({t,pad:pad.map(([x,y])=>y*8+x)});s.vuur=(L.vuur||[]).map(x=>[].concat(x));s.ronde=[...s.wacht.map(w=>w.pad.length<2?1:2*w.pad.length-2),s.vuur.length||1].reduce((m,p)=>{let k=m;while(k%p)k+=m;return k},1);return s;
}
/* Toestand: plek, soort stuk, bits van gepakte juwelen, bits van geslagen wachters, beurt. */
export const begin=B=>({i:B.start,t:B.als,j:0,d:0,n:0});
export const waar=(B,s,k)=>{const p=B.wacht[k].pad,m=p.length<2?1:2*p.length-2,q=s.n%m;return p[q<p.length?q:m-q]};
export const wachters=(B,s)=>B.wacht.map((w,k)=>({k,t:w.t,i:waar(B,s,k)})).filter(w=>!(s.d>>w.k&1));
const loop=(B,van,t,bezet,f,wit)=>{const x=van%8,y=van>>3,ga=(dx,dy,ver)=>{for(let n=1;n<=ver;n++){const a=x+dx*n,b=y+dy*n;if(a<0||b<0||a>7||b>=B.h)return;const i=b*8+a;if(B.muur.has(i))return;f(i);if(bezet.has(i))return}};
 if(t==='n')for(const [a,b] of SPRONG)ga(a,b,1);else if(t==='p')for(const a of [-1,1])ga(a,wit?-1:1,1);else{if(/[rqk]/.test(t))for(const [a,b] of RECHT)ga(a,b,t==='k'?1:8);if(/[bqk]/.test(t))for(const [a,b] of SCHUIN)ga(a,b,t==='k'?1:8)}};
/* Alle velden die de wachters nu bewaken. jij = jouw plek telt mee als hindernis. */
export function bewaakt(B,s,jij=s.i){const w=wachters(B,s),bezet=new Set([...w.map(x=>x.i),jij]),r=new Map();for(const x of w)loop(B,x.i,x.t,bezet,i=>{if(!r.has(i))r.set(i,x)});return r}
export function zetten(B,s){const w=new Set(wachters(B,s).map(x=>x.i)),l=[];loop(B,s.i,s.t.toLowerCase(),w,i=>{if(i===B.uit&&s.j!==(1<<B.juweel.length)-1)return;l.push(i)},true);return l}
/* De draak: welke rijen vatten vlam zodra je deze beurt gezet hebt? Vooraf te zien, dus altijd te ontwijken. */
export const brandt=(B,s)=>B.vuur.length?B.vuur[s.n%B.vuur.length]:[];
/* Eén beurt: jij zet, zij kijken (kan iemand je slaan?), en daarna lopen de rondes verder. */
export function zet(B,s,naar){
 const q={...s,i:naar},sl=wachters(B,s).find(w=>w.i===naar);if(sl)q.d|=1<<sl.k;const d=bewaakt(B,q,naar).get(naar);if(d)return {s:q,gezien:d,sla:sl};if(brandt(B,s).includes(naar>>3))return {s:q,gezien:{vuur:true,i:naar},sla:sl};
 const j=B.juweel.indexOf(naar);if(j>=0)q.j|=1<<j;if(B.zuil[naar])q.t=B.zuil[naar];if(naar===B.uit)return {s:q,klaar:true,sla:sl};
 /* rondes: een wachter blijft staan als zijn volgende veld bezet is */
 const nu=q.n;q.n=nu+1;const na=wachters(B,q);if(na.some(w=>w.i===naar))return {s:q,gezien:na.find(w=>w.i===naar),sla:sl};return {s:q,sla:sl};
}
/* Kortste oplossing (breedte eerst): voor de sterren, de hint en de test. */
export function losOp(B,s0=begin(B),max=60){const sl=s=>s.i+s.t+','+s.j+','+s.d+','+s.n%B.ronde,gezien=new Set([sl(s0)]);let laag=[[s0,[]]];for(let d=0;d<max&&laag.length;d++){const nieuw=[];for(const [s,w] of laag)for(const i of zetten(B,s)){const r=zet(B,s,i);if(r.gezien)continue;if(r.klaar)return [...w,i];const k=sl(r.s);if(gezien.has(k))continue;gezien.add(k);nieuw.push([r.s,[...w,i]])}laag=nieuw;if(gezien.size>(B.max||120000))return null}return null}

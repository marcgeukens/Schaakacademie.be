/* De Eindeloze Trap: de spelregels, zonder scherm. Bord van 6 op 6, rij 5 is onderaan. Alles volgt uit één zaad, zodat de trap van vandaag voor iedereen dezelfde is.
   Jij doet één stap naar eender welk buurveld, of een zet van het stuk dat je het laatst sloeg. Sta je daarna op een veld dat een steen bestrijkt, dan kost dat een hart en valt die steen in stukken.
   Daarna zijn de stenen aan zet. Tot verdieping 6 zetten de stenen je nooit klem; daarna kan je schaakmat staan. Wie treuzelt, krijgt er stenen bij. Nagerekend in tests/test-trap.mjs. */
export const B=6,WAARDE={P:1,N:3,B:3,R:5,Q:9,K:4};
export const GAVEN=['hart','adem','schild','haast','sprong','paard','loper','toren','knal','terug','reeks'];const EENMALIG=['sprong','paard','loper','toren','knal','reeks'];
const RECHT=[[1,0],[-1,0],[0,1],[0,-1]],SCHUIN=[[1,1],[1,-1],[-1,1],[-1,-1]],PAARD=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],LIJN={B:SCHUIN,R:RECHT,Q:[...RECHT,...SCHUIN]};
const op=(x,y)=>x>=0&&y>=0&&x<B&&y<B,ix=(x,y)=>y*B+x;
export const hash=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
const kans=s=>{s.z=(s.z+0x6D2B79F5)>>>0;let t=Math.imul(s.z^s.z>>>15,1|s.z);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296},kies=(s,l)=>l[Math.floor(kans(s)*l.length)];
export const heeft=(s,g)=>s.g.includes(g);
/* Velden die een stuk t vanaf i bestrijkt; bezet(j) zegt of er iets staat, over = mag over stukken heen. */
function straal(t,i,bezet,over=false){const x=i%B,y=i/B|0,r=[];
 if(t==='P'){for(const d of [-1,1])if(op(x+d,y+1))r.push(ix(x+d,y+1));return r}
 if(t==='N'||t==='K'){for(const [a,b] of t==='N'?PAARD:LIJN.Q)if(op(x+a,y+b))r.push(ix(x+a,y+b));return r}
 for(const [a,b] of LIJN[t])for(let n=1;op(x+a*n,y+b*n);n++){const j=ix(x+a*n,y+b*n);r.push(j);if(bezet(j)&&!over)break}return r}
const steenOp=(s,i)=>s.v.find(e=>e.i===i),muur=(s,i)=>s.m.includes(i);
/* Alles wat steen e nu bestrijkt. */
export const bereik=(s,e)=>straal(e.t,e.i,j=>muur(s,j)||!!steenOp(s,j)||j===s.i).filter(j=>!muur(s,j));
/* Wie bestrijkt veld i als jij daar staat? weg = de steen die je net slaat. */
export function gevaar(s,i,weg=null){return s.v.filter(e=>e!==weg&&straal(e.t,e.i,j=>j===i||muur(s,j)||s.v.some(q=>q!==weg&&q.i===j)).includes(i))}
export function zetten(s){
 const t=new Set(['K',s.t]);if(heeft(s,'paard'))t.add('N');if(heeft(s,'loper'))t.add('B');if(heeft(s,'toren'))t.add('R');const r=new Set();
 for(const k of t)for(const j of straal(k,s.i,j=>muur(s,j)||!!steenOp(s,j),heeft(s,'sprong')))if(!muur(s,j))r.add(j);
 return [...r].map(i=>{const e=steenOp(s,i);return {i,slag:!!e,rood:gevaar(s,i,e&&e.h<=1?e:null).filter(q=>q!==e).length>0}});
}
export function begin(zaad,niveau=1){const s={z:hash(zaad),n:0,i:0,t:'R',v:[],m:[],g:[],p:0,k:0,geslagen:0,max:[5,4,3,3][niveau]??4,niv:niveau,af:0};s.h=s.max;verdieping(s);return s}
export const baas=n=>n%5===0;
function verdieping(s){
 s.n++;const n=s.n;s.k=0;s.stil=0;s.schild=s.g.filter(g=>g==='schild').length;s.haast=s.g.filter(g=>g==='haast').length*2;s.terug=s.g.filter(g=>g==='terug').length;s.oud=null;
 for(let poging=0;;poging++){
  s.v=[];s.m=[];const vrij=[...Array(B*4).keys()].filter(i=>i<B*3||n>8),pak=()=>vrij.splice(Math.floor(kans(s)*vrij.length),1)[0];s.i=ix(1+Math.floor(kans(s)*4),5);
  const muren=n<3?0:Math.min(4,1+Math.floor(kans(s)*(1+n/5)));for(let k=0;k<muren;k++){const i=ix(Math.floor(kans(s)*B),1+Math.floor(kans(s)*3));if(!s.m.includes(i)){s.m.push(i);const j=vrij.indexOf(i);if(j>=0)vrij.splice(j,1)}}
  let geld=n===1?2:n===2?4:3+n*1.5+Math.max(0,n-6)*1.3+(s.niv>2?2:0)-(s.niv<1?1:0);const ruimte=Math.min(12,2+Math.floor(n/1.8));
  if(baas(n)){const t=n%10===5?'R':'Q';s.v.push({t,i:pak(),h:n>=20?3:2,b:1,id:0});geld=Math.max(2,geld*.55)}
  const mag=['P',...(n>1?['N']:[]),...(n>2?['B']:[]),...(n>3?['R']:[]),...(n>6?['Q']:[])];
  while(s.v.length<ruimte&&vrij.length){const l=mag.filter(t=>WAARDE[t]<=geld+.5);if(!l.length)break;const t=n===1?'P':kans(s)<.5?l.at(-1-Math.floor(kans(s)*Math.min(2,l.length))):kies(s,l);const i=pak();if(t==='P'&&i<0)break;s.v.push({t,i,h:1,id:s.v.length});geld-=WAARDE[t]}
  if(n===2&&!s.v.some(e=>e.t==='N'))continue;
  if(!s.v.length||gevaar(s,s.i).length||!bereikbaar(s)||!zetten(s).some(z=>!z.rood))if(poging<200)continue;break;
 }
}
function bereikbaar(s){const zien=new Set([s.i]),rij=[s.i];while(rij.length)for(const j of straal('K',rij.pop(),()=>false))if(!muur(s,j)&&!zien.has(j)){zien.add(j);rij.push(j)}return s.v.every(e=>zien.has(e.i))}
const kopie=s=>JSON.parse(JSON.stringify({...s,oud:null}));
/* Eén beurt. Geeft terug wat er gebeurde, in volgorde, zodat het scherm het kan laten zien. */
export function beurt(s,naar){
 const wacht=naar===s.i;if(s.af||s.kies||!wacht&&!zetten(s).some(z=>z.i===naar))return null;
 const vorig=s.terug>0?kopie(s):null,r=[],e=wacht?null:steenOp(s,naar),van=s.i;s.i=naar;if(!wacht)r.push({w:'ik',van,naar});
 if(e){e.h--;s.k++;const was=e.t;let punt=WAARDE[e.t]*(e.b?3:1)*s.k;s.p+=punt;if(was!=='P')s.t=was;
  if(e.h>0){const ver=[...Array(B*B).keys()].filter(i=>!muur(s,i)&&!steenOp(s,i)&&i!==s.i&&Math.max(Math.abs(i%B-s.i%B),Math.abs((i/B|0)-(s.i/B|0)))>=2),stil_=ver.filter(i=>!straal(e.t,i,j=>muur(s,j)||s.v.some(q=>q!==e&&q.i===j)).includes(s.i));e.i=kies(s,stil_.length?stil_:ver);r.push({w:'baas',id:e.id,naar:e.i,punt,k:s.k})}
  else{s.v=s.v.filter(q=>q!==e);s.geslagen++;r.push({w:'slag',id:e.id,t:was,punt,k:s.k});
   if(heeft(s,'knal'))for(const q of s.v.filter(q=>q.t==='P'&&Math.max(Math.abs(q.i%B-s.i%B),Math.abs((q.i/B|0)-(s.i/B|0)))<=1)){s.v=s.v.filter(x=>x!==q);s.p+=1;s.geslagen++;r.push({w:'knal',id:q.id,t:'P',punt:1,k:s.k})}}
  if(heeft(s,'reeks')&&s.k===3&&s.h<s.max){s.h++;r.push({w:'heel'})}}
 else s.k=0;
 const raak=gevaar(s,s.i);
 if(raak.length){const q=raak.sort((a,b)=>(a.b||0)-(b.b||0)||WAARDE[a.t]-WAARDE[b.t])[0];if(s.schild>0){s.schild--;r.push({w:'schild',id:q.id})}else{s.h--;s.k=0;r.push({w:'au',id:q.id})}
  if(q.b){const ver=[...Array(B*B).keys()].filter(i=>!muur(s,i)&&!steenOp(s,i)&&i!==s.i&&!straal(q.t,i,j=>muur(s,j)||s.v.some(x=>x!==q&&x.i===j)).includes(s.i));if(ver.length)q.i=kies(s,ver);r.push({w:'wijk',id:q.id,naar:q.i})}else{s.v=s.v.filter(x=>x!==q);r.push({w:'breek',id:q.id})}
  if(s.h<=0){s.af=1;r.push({w:'einde'});return r}}
 else if(s.v.length){if(s.haast>0){s.haast--;r.push({w:'traag'})}else{stenen(s,r);if(!(++s.stil%Math.max(4,9-Math.floor(s.n/4))))versterking(s,r)}}
 if(!s.v.length){s.p+=s.n;s.kies=aanbod(s);r.push({w:'klaar'})}
 if(vorig){vorig.oud=null;s.oud=vorig}
 return r;
}
export function terug(s){if(!s.oud||s.terug<1||s.kies||s.af)return null;const o=s.oud;o.terug--;o.oud=null;return o}
function stenen(s,r){
 const slim=[.25,.6,.85,1][s.niv]??.6,aantal=s.n<4?1:s.n<7?2:s.n<10?3:Math.min(12,2+Math.floor(s.n/3)),open=s.n>6,gedaan=new Set();
 for(let k=0;k<aantal;k++){
  const l=[];for(const e of s.v){if(gedaan.has(e.id))continue;const x=e.i%B,y=e.i/B|0,vrij=j=>j!==s.i&&!muur(s,j)&&!steenOp(s,j),naar=e.t==='P'?(op(x,y+1)?[ix(x,y+1)]:[]):straal(e.t,e.i,j=>j===s.i||muur(s,j)||!!steenOp(s,j));
   for(const j of naar)if(vrij(j)){const van=e.i,nt=e.t==='P'&&j>=B*5?'Q':e.t;e.i=j;const ot=e.t;e.t=nt;const schaak=gevaar(s,s.i).length>0,mag=zetten(s),slaan=mag.find(z=>z.i===j),uit=mag.some(z=>!z.rood);
     if(uit||open){const d=Math.max(Math.abs(j%B-s.i%B),Math.abs((j/B|0)-(s.i/B|0)));l.push({e,j,nt,w:(schaak?3*slim:0)+(schaak&&!uit?6*slim:0)-(open?mag.filter(z=>!z.rood).length*.3*slim:0)-(slaan&&!slaan.rood?(e.b?5:3.5)*slim:0)-d*.35+(ot==='P'?.8:0)+kans(s)*(2.2-slim*1.4)})}
     e.i=van;e.t=ot}}
  if(!l.length)break;l.sort((a,b)=>b.w-a.w);const {e,j,nt}=l[0];r.push({w:'steen',id:e.id,naar:j,...(nt!==e.t?{wordt:nt}:{})});e.i=j;e.t=nt;gedaan.add(e.id);
 }
}
function versterking(s,r){const l=[...Array(B).keys()].filter(i=>i!==s.i&&!steenOp(s,i)&&!muur(s,i)&&!straal('P',i,()=>false).includes(s.i));if(!l.length||s.v.length>12)return;const t=s.n<6?'P':s.n<10?'N':s.n<15?'B':s.n<20?'R':'Q',plek=t==='P'?l:l.filter(i=>!straal(t,i,j=>muur(s,j)||!!steenOp(s,j)).includes(s.i));if(!plek.length)return;const e={t,i:kies(s,plek),h:1,id:Math.max(-1,...s.v.map(e=>e.id))+1+s.stil};s.v.push(e);if(s.n<7&&!zetten(s).some(z=>!z.rood)){s.v.pop();return}r.push({w:'nieuw',id:e.id,t,i:e.i})}
function aanbod(s){const l=GAVEN.filter(g=>!(EENMALIG.includes(g)&&heeft(s,g))&&!(g==='adem'&&s.h>=s.max)&&!(g==='hart'&&s.max>=6)&&!(g==='terug'&&s.g.filter(x=>x===g).length>1)&&!(g==='schild'&&s.g.filter(x=>x===g).length>1)&&!(g==='haast'&&s.g.filter(x=>x===g).length>1)&&!(/paard|loper|toren/.test(g)&&s.n<4)),r=[];while(r.length<3&&l.length)r.push(l.splice(Math.floor(kans(s)*l.length),1)[0]);if(r.length<2&&!r.includes('adem'))r.push('adem');return r}
export function kiesGave(s,g){if(!s.kies?.includes(g))return false;delete s.kies;if(g==='adem')s.h=Math.min(s.max,s.h+2);else{s.g.push(g);if(g==='hart'){s.max++;s.h++}}verdieping(s);return true}
export const geldig=s=>!!s&&Number.isInteger(s.z)&&Number.isInteger(s.n)&&s.n>0&&s.n<9999&&Number.isInteger(s.i)&&s.i>=0&&s.i<B*B&&/^[NBRQK]$/.test(s.t)&&Array.isArray(s.v)&&s.v.every(e=>/^[PNBRQ]$/.test(e.t)&&e.i>=0&&e.i<B*B&&Number.isInteger(e.id))&&Array.isArray(s.m)&&Array.isArray(s.g)&&s.g.every(g=>GAVEN.includes(g))&&(!s.kies||Array.isArray(s.kies)&&s.kies.every(g=>GAVEN.includes(g)))&&s.h>0&&s.h<=s.max&&s.max<9&&Number.isInteger(s.p);

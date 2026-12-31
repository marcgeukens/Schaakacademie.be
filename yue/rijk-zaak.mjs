/* Detectivezaken: een logisch raadsel dat elke keer anders is. Vier verdachten waren elk op een andere plek en op een ander uur.
   Alles volgt uit één getal, zodat een zaak na het sluiten van de browser precies dezelfde blijft. Nagerekend in tests/test-zaak.mjs. */
const PERM=(()=>{const u=[];const r=(a,l)=>{if(!l.length)u.push(a);l.forEach((x,i)=>r([...a,x],[...l.slice(0,i),...l.slice(i+1)]))};r([],[0,1,2,3]);return u})();
/* p[v] = plek van verdachte v, u[v] = uur van verdachte v */
export const klopt=(c,p,u)=>({wp:()=>p[c[1]]===c[2],wu:()=>u[c[1]]===c[2],np:()=>p[c[1]]!==c[2],nu:()=>u[c[1]]!==c[2],up:()=>u[p.indexOf(c[2])]===c[1],nup:()=>u[p.indexOf(c[2])]!==c[1],l:()=>u[c[1]]>u[c[2]]})[c[0]]();
export const oplossingen=l=>{const r=[];for(const p of PERM)for(const u of PERM)if(l.every(c=>klopt(c,p,u)))r.push([p,u]);return r};
export function maakZaak(zaad,niveau=1){
 let z=zaad>>>0||1;const w=()=>{z=(z+0x6D2B79F5)>>>0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296},kies=n=>Math.floor(w()*n),hussel=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=kies(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
 for(;;){
  const wie=hussel([0,1,2,3,4,5,6]).slice(0,4),plek=hussel([0,1,2,3,4,5,6,7,8,9]).slice(0,4),p=PERM[kies(24)],u=PERM[kies(24)],dader=kies(4),pd=p[dader],alles=[];
  for(let a=0;a<4;a++){if(a!==dader)alles.push(['wp',a,p[a]]);alles.push(['wu',a,u[a]],['up',u[a],p[a]]);for(let b=0;b<4;b++){if(b!==p[a])alles.push(['np',a,b]);if(b!==u[a]){alles.push(['nu',a,b]);alles.push(['nup',b,p[a]])}if(u[a]>u[b])alles.push(['l',a,b])}}
  /* Zeker weten mag nooit te vroeg: sterke aanwijzingen zijn schaars, en schaarser op een hoger niveau. */
  const sterk={wp:[2,1,1,0][niveau]??1,wu:1,up:[2,2,1,1][niveau]??1},teld={},l=[];
  for(const c of hussel(alles)){if(c[0] in sterk&&(teld[c[0]]||0)>=sterk[c[0]])continue;if(c[0]==='np'&&c[1]!==dader&&c[2]===pd&&(teld.weg||0)>=1)continue;const voor=oplossingen(l).length;if(voor===1)break;if(oplossingen([...l,c]).length===voor)continue;l.push(c);teld[c[0]]=(teld[c[0]]||0)+1;if(c[0]==='np'&&c[2]===pd)teld.weg=(teld.weg||0)+1}
  if(oplossingen(l).length!==1)continue;for(let i=l.length-1;i>=0;i--){const k=l.filter((_,j)=>j!==i);if(oplossingen(k).length===1)l.splice(i,1)}
  if(l.length<5||l.length>8)continue;
  /* Pas met de laatste aanwijzingen erbij mag de dader vaststaan. */
  const daders=k=>new Set(oplossingen(l.slice(0,k)).map(([p])=>p.indexOf(pd))).size;let ok=0;for(let t=0;t<30&&!ok;t++){const h=hussel(l);l.splice(0,l.length,...h);ok=daders(l.length-2)>1}if(!ok)continue;
  return {wie,plek,uur:[8,9,10,11],p,u,dader,pd,buit:1+kies(12),l};
 }
}

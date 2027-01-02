/* Landjepik: de stukken lopen zoals in het schaken, sluiten werkt ook met schuine sporen, en elke ronde is te winnen. */
import assert from 'node:assert/strict';import {begin,tik,deel,sluit,LOOP,RONDE} from '../vertaling/rijk-land.mjs';
let z=5;const g=()=>(z=(z*16807)%2147483647)/2147483647;
/* een ruit van schuine stappen sluit ook */
{const W=begin(g,0,1);W.land.fill(0);const p=W.P[0],n=W.n,l=[[9,5],[10,6],[11,7],[10,8],[9,9],[8,8],[7,7],[8,6]].map(([x,y])=>y*n+x);p.spoor=l;l.forEach(c=>W.spoor[c]=1);W.P[1].uit=99;sluit(W,p);assert.equal(W.land[7*n+9],1);assert.equal(W.land.filter(x=>x===1).length,13)}
const uitslag=[];
for(let nv=0;nv<4;nv++)for(let r=0;r<RONDE.length;r++){let win=0,tijd=0,hart=0,vang=0;const N=30;for(let q=0;q<N;q++){const W=begin(g,r,nv),ik=W.P[0];let plan=[],laatst=-1;let t=0;
  for(;t<240&&W.hart>0&&deel(W,1)<W.doel;t+=.05){
   /* een eenvoudige speler: kleine lussen van 4 bij 4 */
   if(laatst!==ik.x+ik.y*99||!W.wil){laatst=ik.x+ik.y*99;if(!plan.length){if(W.land[ik.y*W.n+ik.x]===1){let beste=null;for(let pog=0;pog<20&&!beste;pog++){const d=LOOP.R[g()*4|0],e=d[0]?[0,g()<.5?1:-1]:[g()<.5?1:-1,0];let u=0,x=ik.x,y=ik.y;while(x>=0&&y>=0&&x<W.n&&y<W.n&&W.land[y*W.n+x]===1){x+=d[0];y+=d[1];u++}if(x<2||y<2||x>W.n-3||y>W.n-3)continue;beste=[...Array(u+2).fill(d),...Array(4).fill(e),...Array(u+3).fill([-d[0],-d[1]])]}plan=beste||[LOOP.R[g()*4|0]]}else{/* naar het dichtste eigen veld */let b=[0,1],v=1e9;W.land.forEach((l,c)=>{if(l===1){const dx=c%W.n-ik.x,dy=(c/W.n|0)-ik.y,q=Math.abs(dx)+Math.abs(dy);if(q<v){v=q;b=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]}}});plan=[b]}}W.wil=plan.shift()}
   const voor=W.P.map(p=>[p.x,p.y,p.uit]);tik(W,.05);W.nieuws.forEach(n=>{if(n.soort==='au')plan=[]});W.nieuws=[];
   W.P.forEach((p,i)=>{if(!i||p.uit||voor[i][2])return;const a=p.x-voor[i][0],b=p.y-voor[i][1];if(a||b)assert(LOOP[p.t].some(d=>d[0]===a&&d[1]===b),p.t+' loopt fout '+a+','+b+' van '+voor[i]+' naar '+[p.x,p.y,p.uit,p.k,W.t,p.wacht])})}
  if(deel(W,1)>=W.doel){win++;tijd+=t}hart+=(nv?3:5)-W.hart;vang+=W.vangst}
 uitslag.push('niveau '+nv+' ronde '+(r+1)+': '+win+'/'+N+' gewonnen, '+(tijd/Math.max(1,win)).toFixed(0)+' s, harten kwijt '+(hart/N).toFixed(1)+', vangst '+(vang/N).toFixed(1))}
assert(!uitslag.some(x=>x.includes(": 0/")));console.log(uitslag.join("\n"));

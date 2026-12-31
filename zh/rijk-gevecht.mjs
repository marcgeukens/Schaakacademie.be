/* Levende schaakduels: wie een stuk slaat, ziet de twee figuren het even uitvechten. Eén tik slaat het over. */
const w=ms=>new Promise(f=>setTimeout(f,ms)),stil=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const beelden=new Map(),laad=u=>{if(!beelden.has(u)){const i=new Image();i.src=u;beelden.set(u,i.decode().then(()=>1,()=>{beelden.delete(u);return 0}))}return beelden.get(u)};
let rij=Promise.resolve();
/* Wie de gevechten niet wil zien, zet ze uit. En hetzelfde gevecht komt maar één keer per partij. */
let gehad=new Set();export const toont=()=>{try{return localStorage.getItem('schaak-gevecht')!=='off'}catch{return true}},wisselToont=()=>{const v=!toont();try{localStorage.setItem('schaak-gevecht',v?'on':'off')}catch{}return v},opnieuw=()=>{gehad=new Set()};
/* pad = map met de zes bladen; wie/wat = stukletters zoals op het bord (hoofdletter is wit); bord = het element waarover het gevecht speelt */
export const vooraf=pad=>{if(!stil())for(const s of 'PNBRQK')laad(pad+s+'.webp')};
export const bezig=()=>rij;
export const gevecht=o=>rij=rij.then(()=>speel(o)).catch(()=>{});
async function speel({pad,wie,wat,bord,zeg=()=>{},snel=1}){
 if(stil()||!toont()||document.hidden||!bord?.isConnected)return;const paar=(wie+wat).toUpperCase();if(gehad.has(paar))return;gehad.add(paar);
 const A=pad+wie.toUpperCase()+'.webp',B=pad+wat.toUpperCase()+'.webp';if((await Promise.race([Promise.all([laad(A),laad(B)]),w(900)]))?.every?.(Boolean)!==true)return;
 const r=bord.getBoundingClientRect();if(r.width<120||r.bottom<60||r.top>innerHeight-60)return;
 const wit=s=>s===s.toUpperCase(),o=document.createElement('div');o.className='gv';o.setAttribute('aria-hidden','true');o.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';
 const fig=(u,s,k)=>'<div class="gv-f '+k+'"><i style="background-image:url('+u+');background-position:0% '+(wit(s)?0:100)+'%"></i></div>';
 o.innerHTML='<div class="gv-veld">'+fig(B,wat,'b')+fig(A,wie,'a')+'<b class="gv-klap"></b></div>';document.body.append(o);
 const [b,a]=o.querySelectorAll('.gv-f'),pose=(f,n)=>{f.firstChild.style.backgroundPositionX=n/3*100+'%'},veld=o.firstChild;let weg=false,los;const tik=new Promise(f=>los=f);o.onclick=()=>{weg=true;los()};
 const wacht=ms=>weg?0:Promise.race([w(ms*snel),tik]),an=(e,k,ms,x={})=>e.animate(k,{duration:ms*snel,fill:'both',easing:'ease-out',...x});
 an(o,[{opacity:0},{opacity:1}],160);
 const zwaar=/r|k/i.test(wie),ren=zwaar?640:480;pose(a,1);an(a,[{transform:'translateX(-95%)'},{transform:'translateX(0)'}],ren,{easing:'cubic-bezier(.3,.1,.5,1)'});
 an(a.firstChild,[{translate:'0 0'},{translate:'0 -4%'},{translate:'0 0'}],160,{iterations:Math.round(ren/160)});await wacht(ren);
 pose(a,2);an(a,[{transform:'translateX(0)'},{transform:'translateX(9%)'}],130);await wacht(120);
 if(!weg){zeg('klap');an(o.querySelector('.gv-klap'),[{opacity:0,transform:'translate(-50%,-50%) scale(.2) rotate(0)'},{opacity:1,transform:'translate(-50%,-50%) scale(1) rotate(20deg)',offset:.3},{opacity:0,transform:'translate(-50%,-50%) scale(1.45) rotate(34deg)'}],420);
  an(veld,[{translate:'0 0'},{translate:(zwaar?-9:-6)+'px 3px'},{translate:(zwaar?8:5)+'px -2px'},{translate:'0 0'}],230);pose(b,3);an(b,[{transform:'translateX(0)'},{transform:'translateX(7%)'}],260);}
 await wacht(620);if(!weg)pose(a,0);await wacht(260);
 const e=o.animate([{opacity:1},{opacity:0}],{duration:weg?90:200,fill:'both'});await e.finished.catch(()=>{});o.remove();
}

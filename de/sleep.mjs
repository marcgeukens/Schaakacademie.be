/* Stukken slepen met muis, pen of vinger. Tikken blijft gewoon werken: een sleep wordt aan het eind omgezet in twee tikken, of in een eigen actie. */
export function maakSleep(root,{eigen=null,mag=()=>true}={}){
 let s=null;const vak=(x,y)=>document.elementFromPoint(x,y)?.closest('.pz-bord [data-i]'),klik=i=>root.querySelector('.pz-bord [data-i="'+i+'"]')?.click();
 const stop=()=>{s?.beeld?.remove();s?.el.classList.remove('sleept');document.querySelectorAll('.sleep-doel').forEach(e=>e.classList.remove('sleep-doel'));s=null};
 root.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary)return;const b=e.target.closest('.pz-bord [data-i],[data-bank]');if(!b||b.disabled||!b.querySelector('svg')||!mag(b))return;s={el:b,x:e.clientX,y:e.clientY,id:e.pointerId,van:b.dataset.i===undefined?null:+b.dataset.i,bank:b.dataset.bank||''}});
 addEventListener('pointermove',e=>{if(!s||e.pointerId!==s.id)return;
  if(!s.beeld){if(Math.hypot(e.clientX-s.x,e.clientY-s.y)<7)return;const r=(root.querySelector('.pz-bord [data-i]')||s.el).getBoundingClientRect(),d=s.beeld=document.createElement('div');d.className='sleep-beeld pz-bord';d.style.cssText='width:'+r.width+'px;height:'+r.height+'px';d.append(s.el.querySelector('svg').cloneNode(true));document.body.append(d);s.el.classList.add('sleept')}
  e.preventDefault();s.beeld.style.transform='translate('+e.clientX+'px,'+e.clientY+'px) translate(-50%,-60%)';const v=vak(e.clientX,e.clientY);if(v!==s.doel){s.doel?.classList.remove('sleep-doel');v?.classList.add('sleep-doel');s.doel=v}},{passive:false});
 addEventListener('pointerup',e=>{if(!s||e.pointerId!==s.id)return;const {beeld,van,bank,el}=s,v=beeld&&vak(e.clientX,e.clientY),naar=v?+v.dataset.i:null;stop();if(!beeld||naar!==null&&naar===van)return;
  if(eigen?.({van,naar,bank}))return;if(van===null||naar===null)return;if(!root.querySelector('.pz-bord [data-i="'+van+'"]')?.classList.contains('k'))klik(van);klik(naar)});
 addEventListener('pointercancel',e=>{if(s&&e.pointerId===s.id)stop()});root.addEventListener('dragstart',e=>e.preventDefault());
}

import {Cloud} from './cloud.mjs';
const cloud=new Cloud('schaak-login-v1');
const $=id=>document.getElementById(id);
const fmt=n=>Number(n).toLocaleString('nl-BE');
const localDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function shift(day,num){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+num);return d.toISOString().slice(0,10)}
function access(title,body,link=false){$('access').hidden=false;$('dashboard').hidden=true;$('refresh').hidden=true;$('access').replaceChildren();const h=document.createElement('h2');h.textContent=title;const p=document.createElement('p');p.textContent=body;$('access').append(h,p);if(link){const a=document.createElement('a');a.className='linkbtn';a.href='./?account=1';a.textContent='Naar Mijn account';$('access').append(a)}}
const labels={home:'Mijn Ridder',training:'Trainingen',beginner:'Leren schaken',duel:'Speel & leer met je coach',openings:'Openingen',news:'Schaaknieuws',progress:'Voortgang'};
function draw(rows){
 const day=localDay(),month=day.slice(0,7)+'-01',days=Array.from({length:14},(_,i)=>shift(day,i-13)),sum=(event,start,end=day)=>rows.filter(r=>r.event===event&&r.day>=start&&r.day<=end).reduce((a,r)=>a+Number(r.total),0);
 $('today').textContent=fmt(sum('visit',day));$('month').textContent=fmt(sum('visit',month));$('fortnight').textContent=fmt(sum('visit',days[0]));$('completed').textContent=fmt(sum('training_complete',month));
 const counts=days.map(d=>sum('visit',d,d)),max=Math.max(1,...counts);$('chart').replaceChildren();$('chart').setAttribute('aria-label',days.map((d,i)=>d+': '+counts[i]+' bezoeken').join('; '));
 for(let i=0;i<days.length;i++){const col=document.createElement('div');col.className='col';const n=document.createElement('span');n.className='num';n.textContent=fmt(counts[i]);const t=document.createElement('div');t.className='track';const b=document.createElement('i');b.className='bar';b.style.height=(100*counts[i]/max)+'%';b.title=days[i]+': '+counts[i];t.append(b);const l=document.createElement('span');l.className='day';l.textContent=days[i].slice(-2);col.append(n,t,l);$('chart').append(col)}
 const totals=Object.entries(labels).map(([k,label])=>({label,total:sum(k,month)})).sort((a,b)=>b.total-a.total),hi=Math.max(1,...totals.map(x=>x.total));$('sections').replaceChildren();
 for(const x of totals){const row=document.createElement('div');row.className='row';const l=document.createElement('span');l.textContent=x.label;const v=document.createElement('strong');v.textContent=fmt(x.total);const m=document.createElement('div');m.className='meter';const i=document.createElement('i');i.style.width=(100*x.total/hi)+'%';m.append(i);row.append(l,v,m);$('sections').append(row)}
}
async function load(){
 if(!cloud.session){access('Meld je aan','Gebruik je bestaande beheerdersaccount op de Schaakacademie. Open daarna deze statistiekenpagina opnieuw.',true);return}
 $('refresh').disabled=true;$('status').textContent='Statistieken ophalen…';
 try{
  const permission=await cloud.request('/rest/v1/chess_analytics_admin_v1?select=owner_id&limit=1',{auth:true});
  if(!Array.isArray(permission)||permission.length!==1){access('Geen toegang','Dit overzicht is alleen beschikbaar voor de beheerder.',true);return}
  const day=localDay(),month=day.slice(0,7)+'-01',period=shift(day,-13),start=month<period?month:period;
  const rows=await cloud.request('/rest/v1/chess_analytics_daily_v1?select=day,event,total&day=gte.'+start+'&day=lte.'+day+'&order=day.asc,event.asc&limit=1000',{auth:true});
  if(!Array.isArray(rows))throw Error('Ongeldige statistieken');
  draw(rows);$('access').hidden=true;$('dashboard').hidden=false;$('refresh').hidden=false;$('status').textContent='Bijgewerkt: '+new Intl.DateTimeFormat('nl-BE',{timeZone:'Europe/Brussels',dateStyle:'short',timeStyle:'short'}).format(new Date());
 }catch(e){if(e.status===401||!cloud.session)access('Opnieuw aanmelden','Je sessie is verlopen.',true);else access('Statistieken niet beschikbaar','Probeer het later opnieuw. Je trainingsgegevens blijven ongewijzigd.');}
 finally{$('refresh').disabled=false}
}
$('refresh').onclick=load;load();

import {Cloud} from './cloud.mjs';
const cloud=new Cloud('schaak-login-v1');
const $=id=>document.getElementById(id);
const fmt=n=>Number(n).toLocaleString('nl-BE');
const localDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function shift(day,num){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+num);return d.toISOString().slice(0,10)}
function access(title,body,link=false){$('access').hidden=false;$('dashboard').hidden=true;$('refresh').hidden=true;$('access').replaceChildren();const h=document.createElement('h2');h.textContent=title;const p=document.createElement('p');p.textContent=body;$('access').append(h,p);if(link){const a=document.createElement('a');a.className='linkbtn';a.href='./?account=1';a.textContent='Naar Mijn account';$('access').append(a)}}
const labels={home:'Mijn Ridder',training:'Trainingen',beginner:'Leren schaken',duel:'Speel & leer met je coach',openings:'Openingen',news:'Schaaknieuws',progress:'Voortgang',rijk:'Het avontuur'};
function draw(rows){
 const day=localDay(),month=day.slice(0,7)+'-01',days=Array.from({length:14},(_,i)=>shift(day,i-13)),sum=(event,start,end=day)=>rows.filter(r=>r.event===event&&r.day>=start&&r.day<=end).reduce((a,r)=>a+Number(r.total),0);
 $('today').textContent=fmt(sum('visit',day));$('month').textContent=fmt(sum('visit',month));$('fortnight').textContent=fmt(sum('visit',days[0]));$('completed').textContent=fmt(sum('training_complete',month));
 const counts=days.map(d=>sum('visit',d,d)),max=Math.max(1,...counts);$('chart').replaceChildren();$('chart').setAttribute('aria-label',days.map((d,i)=>d+': '+counts[i]+' bezoeken').join('; '));
 for(let i=0;i<days.length;i++){const col=document.createElement('div');col.className='col';const n=document.createElement('span');n.className='num';n.textContent=fmt(counts[i]);const t=document.createElement('div');t.className='track';const b=document.createElement('i');b.className='bar';b.style.height=(100*counts[i]/max)+'%';b.title=days[i]+': '+counts[i];t.append(b);const l=document.createElement('span');l.className='day';l.textContent=days[i].slice(-2);col.append(n,t,l);$('chart').append(col)}
 const totals=Object.entries(labels).map(([k,label])=>({label,total:sum(k,month)})).sort((a,b)=>b.total-a.total),hi=Math.max(1,...totals.map(x=>x.total));$('sections').replaceChildren();
 for(const x of totals){const row=document.createElement('div');row.className='row';const l=document.createElement('span');l.textContent=x.label;const v=document.createElement('strong');v.textContent=fmt(x.total);const m=document.createElement('div');m.className='meter';const i=document.createElement('i');i.style.width=(100*x.total/hi)+'%';m.append(i);row.append(l,v,m);$('sections').append(row)}
}
/* Opsplitsing per site en taal, geteld vanaf 31 december 2026. */
const SITES={schaakacademie:'Schaakacademie.be',chesselot:'Chesselot.com',chessmahal:'Chessmahal.com'},TALEN={nl:'Nederlands',en:'Engels',es:'Spaans',latam:'Spaans (Latijns-Amerika)',fr:'Frans',de:'Duits',pt:'Portugees',tr:'Turks',sw:'Swahili',ar:'Arabisch',zh:'Chinees',yue:'Kantonees',in:'Engels (India)',hi:'Hindi',ta:'Tamil',bn:'Bengaals',mr:'Marathi',te:'Telugu'},PAGINAS={uitleg:'Uitlegpagina’s',dagpuzzel:'Puzzel van de dag',vriend:'Speel met een vriend',klas:'Schaakklas',spelen:'Schaakspelletjes'};
function balken(id,lijst){const l=lijst.filter(x=>x.total>0).sort((a,b)=>b.total-a.total),hi=Math.max(1,...l.map(x=>x.total));$(id).replaceChildren();if(!l.length){const p=document.createElement('p');p.textContent='Nog geen bezoeken geteld.';$(id).append(p)}
 for(const x of l){const row=document.createElement('div');row.className='row';const a=document.createElement('span');a.textContent=x.label;const v=document.createElement('strong');v.textContent=fmt(x.total);const m=document.createElement('div');m.className='meter';const i=document.createElement('i');i.style.width=(100*x.total/hi)+'%';m.append(i);row.append(a,v,m);$(id).append(row)}}
function drawSplit(rows){const bezoek=rows.filter(r=>r.event==='visit'||r.event==='rijk'||PAGINAS[r.event]),som=(l,f)=>l.filter(f).reduce((n,r)=>n+Number(r.total),0);
 balken('sites',[...Object.entries(SITES).map(([k,label])=>({label,total:som(bezoek,r=>r.site===k)})),{label:'Van vóór de opsplitsing',total:som(bezoek,r=>!r.site)}]);
 balken('talen',Object.entries(TALEN).map(([k,label])=>({label,total:som(bezoek,r=>r.taal===k)})));
 balken('paginas',Object.entries(PAGINAS).map(([k,label])=>({label,total:som(rows,r=>r.event===k)})))}
const AVONTUUR={rijk:'Avontuur geopend',rijk_nieuw:'Nieuwe spelers (eerste opdracht opgelost)',rijk_speel:'Speelbeurten (minstens één opdracht opgelost)',rijk_kap:'Hoofdstuk uitgespeeld',rijk_uit:'Hele avontuur uitgespeeld'};
function drawAvontuur(rows,alles,day,month){const som=(l,f)=>l.filter(f).reduce((n,r)=>n+Number(r.total),0),b=$('avontuur');b.replaceChildren();
 const rij=(c,tag)=>{const r=document.createElement('tr');for(const x of c){const e=document.createElement(tag);e.textContent=x;r.append(e)}b.append(r)};
 rij(['','Vandaag','Deze maand','Sinds de start'],'th');
 for(const [k,l] of Object.entries(AVONTUUR))rij([l,fmt(som(rows,r=>r.event===k&&r.day===day)),fmt(som(rows,r=>r.event===k&&r.day>=month)),fmt(som(alles,r=>r.event===k))],'td');
 balken('avontuurtaal',Object.entries(TALEN).map(([k,label])=>({label,total:som(alles,r=>r.event==='rijk'&&r.taal===k)})))}
async function load(){
 if(!cloud.session){access('Meld je aan','Gebruik je bestaande beheerdersaccount op de Schaakacademie. Open daarna deze statistiekenpagina opnieuw.',true);return}
 $('refresh').disabled=true;$('status').textContent='Statistieken ophalen…';
 try{
  const permission=await cloud.request('/rest/v1/chess_analytics_admin_v1?select=owner_id&limit=1',{auth:true});
  if(!Array.isArray(permission)||permission.length!==1){access('Geen toegang','Dit overzicht is alleen beschikbaar voor de beheerder.',true);return}
  const day=localDay(),month=day.slice(0,7)+'-01',period=shift(day,-13),start=month<period?month:period;
  const rows=await cloud.request('/rest/v1/chess_analytics_daily_v1?select=day,event,total&day=gte.'+start+'&day=lte.'+day+'&order=day.asc,event.asc&limit=1000',{auth:true});
  if(!Array.isArray(rows))throw Error('Ongeldige statistieken');
  const avontuur=await cloud.request('/rest/v1/chess_analytics_month_v1?select=event,site,taal,total&event=like.rijk*&limit=5000',{auth:true}).catch(()=>[]);
  const maand=await cloud.request('/rest/v1/chess_analytics_month_v1?select=event,site,taal,total&maand=eq.'+month+'&limit=1000',{auth:true}).catch(()=>[]);
  draw(rows);drawAvontuur(rows,Array.isArray(avontuur)?avontuur:[],day,month);drawSplit(Array.isArray(maand)?maand:[]);$('access').hidden=true;$('dashboard').hidden=false;$('refresh').hidden=false;$('status').textContent='Bijgewerkt: '+new Intl.DateTimeFormat('nl-BE',{timeZone:'Europe/Brussels',dateStyle:'short',timeStyle:'short'}).format(new Date());
 }catch(e){if(e.status===401||!cloud.session)access('Opnieuw aanmelden','Je sessie is verlopen.',true);else access('Statistieken niet beschikbaar','Probeer het later opnieuw. Je trainingsgegevens blijven ongewijzigd.');}
 finally{$('refresh').disabled=false}
}
$('refresh').onclick=load;load();

/* Telt één bezoek aan deze pagina: enkel dag, site, taal en soort pagina. Geen IP-adres, cookie of gebruiker. */
const SUPABASE_URL='https://rrsoralrmfvqnvxsoxie.supabase.co',SUPABASE_KEY='sb_publishable_D34zxr4DscsKHhAmtBcxZw_5FW5YpHS';
const h=location.hostname.replace(/^www\./,''),site={'schaakacademie.be':'schaakacademie','chesselot.com':'chesselot','chessmahal.com':'chessmahal'}[h],l=document.documentElement.lang,taal={'es-419':'latam','en-IN':'in','zh-Hans':'zh','zh-HK':'yue'}[l]||l,event=new URL(import.meta.url).searchParams.get('s');
let baas=false;try{baas=localStorage.getItem('schaak-beheer')==='1'}catch{}
const tel=event=>{if(site&&event&&self===top&&!baas&&navigator.globalPrivacyControl!==true&&navigator.doNotTrack!=='1')fetch(SUPABASE_URL+'/rest/v1/chess_analytics_events_v1',{method:'POST',keepalive:true,headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({event,site,taal})}).catch(()=>{})};
tel(event);
/* Het avontuur meldt zelf wanneer er echt gespeeld wordt; elk soort melding telt hoogstens één keer per paginalading. */
const al=new Set();addEventListener('schaak-tel',e=>{const s=e.detail;if(!/^rijk_(nieuw|speel|kap|uit)$/.test(s)||al.has(s))return;al.add(s);tel(s)});

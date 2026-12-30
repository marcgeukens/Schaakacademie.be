import {SUPABASE_URL, SUPABASE_KEY} from './config.mjs';
import {kiesTaal, vertaler} from './wachtwoord-taal.mjs';

const $=id=>document.getElementById(id);
const request=$('request'), reset=$('reset'), status=$('status'), restart=$('restart');
const redirectTo='https://schaakacademie.be/wachtwoord.html';
const loginKey='schaak-login-v1';
const taal=kiesTaal(new URLSearchParams(location.search),globalThis.navigator?.languages||[]),t=vertaler(taal);
const generic=t('Als er een account met dit adres bestaat en e-mailbezorging beschikbaar is, ontvang je een herstellink. Kijk ook in je spammap.');
const expired=t('Deze herstellink is ongeldig, verlopen of al gebruikt. Vraag een nieuwe link aan.');

// Keep recovery credentials out of history and storage. Never use an existing login session to reset a password.
const params=new URLSearchParams(location.hash.slice(1));
const query=new URLSearchParams(location.search);
const hasCallback=Boolean(location.hash||query.has('error')||query.has('code')||query.has('token_hash'));
history.replaceState(null,'',location.pathname);
let client, recoveryUser=null, busy=false;
function message(text,kind=''){status.textContent=text;status.dataset.kind=kind}
function setMode(mode){
 request.hidden=mode!=='request';reset.hidden=mode!=='reset';restart.hidden=mode!=='invalid';
 $('heading').textContent=mode==='reset'?t('Kies een nieuw wachtwoord'):t('Wachtwoord herstellen');
 $('intro').textContent=mode==='reset'?t('Je account en schaakvoortgang blijven behouden.'):t('Geen zorgen. Je hoeft niet opnieuw te beginnen met je schaaktraining.');
}
function setBusy(form,on){busy=on;form.querySelectorAll('button,input').forEach(el=>el.disabled=on)}
function invalidate(){recoveryUser=null;reset.reset();setMode('invalid');message(expired,'error')}
function clearSameLogin(uid){
 try{
  const existing=JSON.parse(localStorage.getItem(loginKey)||'null');
  if(existing?.user?.id===uid)localStorage.removeItem(loginKey);
 }catch{}
}
async function initialize(){
 try{
  client=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,flowType:'implicit',storageKey:'schaak-recovery-memory'}});
  if(!hasCallback){setMode('request');message('');return}
  if(params.get('type')!=='recovery'||params.has('error')||!params.get('access_token')||!params.get('refresh_token')){invalidate();return}
  const {data,error}=await client.auth.setSession({access_token:params.get('access_token'),refresh_token:params.get('refresh_token')});
  if(error||!data?.session||!data.user?.id){invalidate();return}
  const verified=await client.auth.getUser();
  if(verified.error||verified.data?.user?.id!==data.user.id){invalidate();return}
  recoveryUser=verified.data.user;
  $('account').textContent='Account: '+(recoveryUser.email||'bevestigd account');
  setMode('reset');message('');$('password').focus();
 }catch{if(hasCallback)invalidate();else {setMode('invalid');message(t('Wachtwoordherstel is tijdelijk niet beschikbaar. Probeer het later opnieuw.'),'error')}}
 finally{for(const key of [...params.keys()])params.delete(key)}
}
request.addEventListener('submit',async e=>{
 e.preventDefault();if(busy||!client)return;
 const email=$('email').value.trim();setBusy(request,true);message(t('Herstellink aanvragen…'));
 try{
  const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo});
  if(error&&(error.status>=500||!error.status)){message(t('De maildienst is tijdelijk niet bereikbaar. Probeer het later opnieuw.'),'error');return}
  // Do not distinguish unknown, existing, or restricted email addresses.
  message(generic,'success');
 }catch{message(t('De maildienst is tijdelijk niet bereikbaar. Probeer het later opnieuw.'),'error')}
 finally{setBusy(request,false)}
});
reset.addEventListener('submit',async e=>{
 e.preventDefault();if(busy||!recoveryUser)return;
 const password=$('password').value;
 if(password.length<12){message(t('Kies minstens 12 tekens.'),'error');return}
 if(password!==$('confirm').value){message(t('De wachtwoorden komen niet overeen.'),'error');$('confirm').focus();return}
 const uid=recoveryUser.id;setBusy(reset,true);message(t('Wachtwoord veilig opslaan…'));
 try{
  const {data,error}=await client.auth.updateUser({password});
  if(error){
   if(error.name==='AuthSessionMissingError'||error.status===401||error.status===403||['session_not_found','session_expired','bad_jwt'].includes(error.code)){invalidate();return}
   message(error.code==='weak_password'?t('Kies een sterker, uniek wachtwoord.'):error.code==='same_password'?t('Kies een ander wachtwoord dan je vorige.'):t('Opslaan mislukt. Probeer opnieuw of vraag een nieuwe herstellink aan.'),'error');return
  }
  if(data?.user?.id!==uid){invalidate();return}
  recoveryUser=null;reset.reset();setMode('done');$('heading').textContent=t('Wachtwoord gewijzigd');
  clearSameLogin(uid);
  let signedOut=false;
  try{const result=await client.auth.signOut({scope:'global'});signedOut=!result.error}catch{}
  message(t('Je wachtwoord is gewijzigd. Je schaakvoortgang is behouden. Meld je opnieuw aan met je nieuwe wachtwoord.')+(signedOut?'':' '+t('Het automatisch afmelden van andere sessies kon niet worden bevestigd.')),'success');
 }catch{message(t('Opslaan mislukt. Probeer opnieuw of vraag een nieuwe herstellink aan.'),'error')}
 finally{setBusy(reset,false)}
});
$('show').addEventListener('change',()=>{const soort=$('show').checked?'text':'password';$('password').type=soort;$('confirm').type=soort});
restart.addEventListener('click',()=>location.replace(location.pathname));
/* De vaste teksten van de pagina in de taal van de bezoeker. */
if(taal!=='nl'){
 document.documentElement.lang=({yue:'zh-HK',in:'en-IN',latam:'es-419'})[taal]||taal;if(taal==='ar')document.documentElement.dir='rtl';document.title=t('Wachtwoord herstellen');
 const loop=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
 for(let n;n=loop.nextNode();){const s=n.nodeValue.trim(),v=t(s);if(v!==s)n.nodeValue=n.nodeValue.replace(s,()=>v)}
 document.querySelectorAll('a[href^="./"]').forEach(a=>{const h=a.getAttribute('href');if(h==='./')a.href='./'+taal+'/';else if(h.startsWith('./?'))a.href='./'+taal+'/'+h.slice(2)});
 document.querySelector('.site-footer').hidden=true;
}
initialize();

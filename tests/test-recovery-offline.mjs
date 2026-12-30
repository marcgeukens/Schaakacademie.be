import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const require=createRequire(import.meta.url);
const uid='11111111-2222-4333-8444-555555555555';
const user={id:uid,email:'test@example.invalid',aud:'authenticated',role:'authenticated',created_at:'2026-01-01T00:00:00Z',app_metadata:{},user_metadata:{}};
const enc=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
const token=enc({alg:'HS256',typ:'JWT'})+'.'+enc({sub:uid,aud:'authenticated',exp:Math.floor(Date.now()/1000)+3600})+'.mock-signature';
let calls=[], mode='ok', sequence=0;
globalThis.fetch=async (url, opts={})=>{
 const u=new URL(url);assert.equal(u.hostname,'rrsoralrmfvqnvxsoxie.supabase.co');
 const method=opts.method||'GET',body=opts.body?JSON.parse(opts.body):null;
 calls.push({path:u.pathname,method,query:u.searchParams,body});
 let status=200,data={};
 if(u.pathname.endsWith('/recover')){
  if(mode==='notfound'){status=400;data={code:'user_not_found',msg:'not found'}}
  if(mode==='unavailable'){status=503;data={msg:'down'}}
 }else if(u.pathname.endsWith('/user')){
  if(mode==='expired'||(mode==='update_expired'&&method==='PUT')){status=401;data={code:'session_not_found',msg:'expired'}}
  else if(mode==='weak'&&method==='PUT'){status=422;data={code:'weak_password',msg:'weak',weak_password:{reasons:['length']}}}
  else data=user;
 }else if(u.pathname.endsWith('/logout'))status=204;
 else throw Error('Unexpected request '+u.pathname);
 return new Response(status===204?null:JSON.stringify(data),{status,headers:{'Content-Type':'application/json','x-supabase-api-version':'2024-01-01'}});
};
globalThis.self=globalThis;Object.defineProperty(globalThis,'navigator',{value:{languages:['nl-BE']},configurable:true});
const SDK=require("../supabase-2.57.4.js");
const store=new Map();
Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},configurable:true});
class El{
 constructor(id){this.id=id;this.hidden=true;this.value='';this.dataset={};this.handlers={};this.checked=false}
 addEventListener(event,fn){this.handlers[event]=fn}
 fire(event){return this.handlers[event]?.({preventDefault(){}})}
 focus(){}
 querySelectorAll(){return []}
 reset(){for(const id of ['password','confirm','show']){els[id].value='';els[id].checked=false}}
}
let els;
const tick=()=>new Promise(r=>setTimeout(r,20));
async function start(hash='',search=''){
 els=Object.fromEntries(['request','reset','status','restart','heading','intro','email','account','password','confirm','show'].map(id=>[id,new El(id)]));
 globalThis.document={getElementById:id=>els[id]};
 globalThis.location={hash,search,pathname:'/wachtwoord.html',href:'https://schaakacademie.be/wachtwoord.html'+search+hash,replace:()=>{}};
 globalThis.history={replaceState(_a,_b,path){assert.equal(path,'/wachtwoord.html');location.hash='';location.search=''}};
 globalThis.window={supabase:SDK,location};
 await import('../wachtwoord.mjs?case='+ ++sequence);
 await tick();
}
const link='#type=recovery&access_token='+token+'&refresh_token=mock-refresh';
let source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
let script=source.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
assert(source.includes('sha256-'+createHash('sha256').update(script).digest('base64')));
assert(source.includes('href="./wachtwoord.html"'));assert(source.includes("view='account';window.history.replaceState"));
await start();assert.equal(els.request.hidden,false);
els.email.value='test@example.invalid';await els.request.fire('submit');
assert.equal(calls.at(-1).query.get('redirect_to'),'https://schaakacademie.be/wachtwoord.html');
assert.equal(calls.at(-1).body.email,'test@example.invalid');const generic=els.status.textContent;
assert(generic.includes('Als er een account'));mode='notfound';await els.request.fire('submit');assert.equal(els.status.textContent,generic);
mode='unavailable';await els.request.fire('submit');assert(els.status.textContent.includes('tijdelijk niet bereikbaar'));
await start('#type=recovery&error=access_denied');assert(els.status.textContent.includes('ongeldig'));assert(!location.hash);assert(els.reset.hidden);
mode='expired';await start(link);assert(els.status.textContent.includes('ongeldig'));assert(els.reset.hidden);
mode='ok';store.set('schaak-account-'+uid,'test-progress');store.set('schaak-login-v1',JSON.stringify({user:{id:uid}}));
await start(link);assert.equal(els.reset.hidden,false);assert.equal(els.account.textContent,'Account: test@example.invalid');assert(!location.hash);
els.password.value='test-password-123';els.confirm.value='wrong-password-999';let before=calls.length;await els.reset.fire('submit');assert(els.status.textContent.includes('komen niet overeen'));assert.equal(calls.length,before);
els.confirm.value='test-password-123';els.show.checked=true;els.show.fire('change');assert.equal(els.password.type,'text');
mode='weak';await els.reset.fire('submit');assert(els.status.textContent.includes('sterker'));
mode='ok';await els.reset.fire('submit');assert.equal(els.heading.textContent,'Wachtwoord gewijzigd');assert(els.status.textContent.includes('schaakvoortgang is behouden'));
assert(calls.some(c=>c.method==='PUT'&&c.path==='/auth/v1/user'&&c.body.password==='test-password-123'));
assert(calls.some(c=>c.path.endsWith('/logout')&&c.query.get('scope')==='global'));
assert.equal(store.get('schaak-account-'+uid),'test-progress');assert(!store.has('schaak-login-v1'));
assert(![...store.keys()].some(k=>k.includes('recovery')));
mode='ok';await start(link);assert(!els.reset.hidden);mode='update_expired';els.password.value=els.confirm.value='test-password-123';await els.reset.fire('submit');assert(els.status.textContent.includes('ongeldig'));assert(els.reset.hidden);
console.log('PASS: existing HTML CSP and login link; official SDK with mocked HTTP; generic request, mail outage, bad and expired links, wrong confirmation, weak password, successful password change, logout, progress preserved, token not stored, expired during submit.');

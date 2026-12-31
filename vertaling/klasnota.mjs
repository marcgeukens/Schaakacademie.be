/* ---- nota's voor de leraar (ingevoegd in klas.mjs) ----
   Op het grote scherm staat niets: de nota's staan in een eigen venster dat de les volgt (BroadcastChannel, enkel in deze browser),
   of als vast blad per les op de telefoon van de leraar (#nota.<les>). */
const N=D.nota,draad=typeof BroadcastChannel==='function'?new BroadcastChannel('schaakklas-nota'):null,NW=()=>({uitleg:T.uitleg,vraag:T.vraag,race:T.race,zelf:T.zelf,duo:T.duo,slot:T.slot}),NTIP={uitleg:12,vraag:13,race:14,zelf:15,duo:16,slot:17};
const nZet=z=>z.length<3?z:z.slice(0,2)+' → '+z.slice(2,4)+(z[4]?' = '+D.stuk[z[4].toUpperCase()]:''),nAntw=s=>s.keuze?s.keuze[s.juist]:(s.goed||[]).slice(0,4).map(nZet).join(' / ');
function notaStuur(){if(!draad||!K)return;const s=K.stappen[K.i];draad.postMessage({les:K.les,i:K.i,n:K.stappen.length,stap:s?{k:s.k,op:s.op,tekst:s.tekst,goed:s.goed,keuze:s.keuze,juist:s.juist,why:s.why}:null,volg:K.stappen[K.i+1]?.k||''})}
if(draad)draad.onmessage=e=>{if(e.data==='vraag')notaStuur()};
const nBlok=(k,t,c='')=>{const l=[].concat(t||[]).filter(Boolean);return l.length?'<section class="kl-vak '+c+'"><h2>'+N.t[k]+'</h2>'+l.map(x=>'<p>'+esc(x)+'</p>').join('')+'</section>':''};
/* Algemene uitleg bij een les: wat is het, wat vraag je, waar gaat het mis. */
function notaLes(c){const [s,a]=c.split(':'),[wat,mis,vraag]=s==='ms'?N.m[a]:s==='les'?[[BOEK.les[a].i,BOEK.les[a].r]]:s==='th'?[[BOEK.thema[a].s,...BOEK.thema[a].h],BOEK.thema[a].tip]:s==='op'?[[BOEK.opening[a].d,BOEK.opening[a].p]]:[];return nBlok(5,wat)+nBlok(8,vraag,'vraag')+nBlok(7,mis,'mis')}
function notaToon(m){
 const s=m?.stap,wat=NW();document.title=N.t[0];
 el.innerHTML='<div class="kl-nota"><h1>📝 '+(m?.les?esc(lesTitel(m.les)):N.t[0])+'</h1>'+(m?.les?(s?'<p class="kl-nstap"><b>'+(m.i+1)+' / '+m.n+'</b> '+(s.op?T.opfris:wat[s.k])+(m.volg?'<small>'+N.t[10]+': '+wat[m.volg]+'</small>':'')+'</p>'+(nAntw(s)?'<section class="kl-vak antw"><h2>'+N.t[9]+'</h2><p class="kl-groot">'+esc(nAntw(s))+'</p>'+(s.why?'<p>'+esc(s.why)+'</p>':'')+'</section>':'')+nBlok(6,[s.k==='uitleg'?s.tekst:'',N.t[NTIP[s.k]]]):'')+notaLes(m.les):'<p class="kl-groot">'+N.t[11]+'</p>')
  +(m?.vast||'<p class="kl-klein">'+N.t[3]+'</p>')+(m?.les&&!m.vast?'<details class="kl-vak" id="nTel"><summary>📱 '+N.t[2]+'</summary><p>'+N.t[4]+'</p><div id="kQr"></div></details>':'')+'</div>';
 const d=$('#nTel');if(d)d.ontoggle=()=>{if(d.open)qr(location.origin+location.pathname+'#nota.'+m.les.replace(/:/g,'-'))};
}
/* Op de telefoon: de hele les op één blad, met alle vragen en antwoorden die vastliggen. */
async function nota(){
 document.body.classList.add('nota');await data();const c=(/^#nota\.([\w-]+)$/.exec(location.hash)?.[1]||'').split('-'),les=c.length>1?(c[0]==='op'?'op:'+c.slice(1).join('-'):c.join(':')):'';
 let goed=false;try{goed=/^(les|ms|th|op):/.test(les)&&!/undefined/.test(lesTitel(les))}catch{}
 if(goed){const st=/^th/.test(les)?[]:lesStappen(les,'').filter(s=>s.k==='vraag'),w=NW();return notaToon({les,vast:'<ol class="kl-nlijst">'+st.map(s=>'<li>'+esc(s.prompt)+'<br><b>'+esc(nAntw(s))+'</b>'+(s.why?'<br><small>'+esc(s.why)+'</small>':'')+'</li>').join('')+'</ol>'+Object.entries(NTIP).map(([k,i])=>'<p><b>'+w[k]+':</b> '+N.t[i]+'</p>').join('')})}
 notaToon(null);if(draad){draad.onmessage=e=>{if(e.data?.n===undefined)return;const o=$('#nTel')?.open;notaToon(e.data);if(o)$('#nTel').open=true};draad.postMessage('vraag')}
}
const notaOpen=()=>{const w=open(location.pathname+location.search+'#nota','schaakklas-nota','popup,width=470,height=860');w?.focus();setTimeout(notaStuur,900)};

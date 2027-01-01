/* Geluid van het rijk. Alles wordt in de browser zelf gemaakt; enkel de houten schaakklanken komen uit de rest van de site.
   De keuze aan of uit is dezelfde als op de startpagina (schaakacademie-geluid). */
const HOUT=/*SFX*/{};
export function maakKlank({indisch=false}={}){
 const SL='schaakacademie-geluid';let C=null,uit=null,ruis=null,bed=null,klok=[],plaats='',laatst=0;const B={},P={};
 const MU='schaak-muziek',lees=k=>{try{return localStorage.getItem(k)!=='off'}catch{return true}},aan=()=>lees(SL),muziekAan=()=>lees(MU);
 const open=()=>{
  if(!aan()&&!muziekAan())return null;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
  try{if(!C){C=new A();const k=C.createDynamicsCompressor();uit=C.createGain();uit.gain.value=.85;uit.connect(k);k.connect(C.destination);
    ruis=C.createBuffer(1,C.sampleRate*3,C.sampleRate);const d=ruis.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.97*b+.03*(Math.random()*2-1);d[i]=b*5+(Math.random()*2-1)*.12}
    for(const [n,t] of Object.entries(HOUT)){const y=Uint8Array.from(atob(t),c=>c.charCodeAt(0));C.decodeAudioData(y.buffer).then(x=>B[n]=x).catch(()=>{})}}
   if(C.state==='suspended'&&!document.hidden)C.resume().catch(()=>{});return C}catch{return null}};
 const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
 /* Getokkelde snaar (Karplus-Strong): luit, of een langer zingende snaar in Chess Mahal. */
 const snaar=(f,w=0,v=.3,doel=uit)=>{const k=Math.round(f*10);if(!P[k]){const r=C.sampleRate,n=Math.round(r/f),len=Math.round(r*(indisch?2.6:1.7)),b=C.createBuffer(1,len,r),d=b.getChannelData(0);let q=0;for(let i=0;i<n;i++){q=.5*q+.5*(Math.random()*2-1);d[i]=q}const dem=indisch?.4985:.496;for(let i=n+1;i<len;i++)d[i]=dem*(d[i-n]+d[i-n-1]);for(let i=0;i<2000;i++)d[len-1-i]*=i/2000;P[k]=b}
  const s=C.createBufferSource(),g=C.createGain();s.buffer=P[k];g.gain.value=v;s.connect(g);g.connect(doel);s.start(C.currentTime+w)};
 const toon=(f,w,d,v,soort='sine',doel=uit,naar=0)=>{const t=C.currentTime+w,o=C.createOscillator(),g=C.createGain();o.type=soort;o.frequency.setValueAtTime(f,t);if(naar)o.frequency.exponentialRampToValueAtTime(naar,t+d);env(g,t,v,.012,d);o.connect(g);g.connect(doel);o.start(t);o.stop(t+d+.1)};
 const hoorn=(f,w,d,v)=>{const t=C.currentTime+w,l=C.createBiquadFilter(),g=C.createGain();l.type='lowpass';l.frequency.setValueAtTime(500,t);l.frequency.linearRampToValueAtTime(1700,t+.09);env(g,t,v,.05,d);l.connect(g);g.connect(uit);for(const x of [.997,1.003]){const o=C.createOscillator();o.type='sawtooth';o.frequency.value=f*x;o.connect(l);o.start(t);o.stop(t+d+.2)}};
 const plof=(w,v,hoog,d,doel=uit)=>{const t=C.currentTime+w,s=C.createBufferSource(),l=C.createBiquadFilter(),g=C.createGain();s.buffer=ruis;l.type='bandpass';l.frequency.value=hoog;l.Q.value=.9;env(g,t,v,.006,d);s.connect(l);l.connect(g);g.connect(doel);s.start(t,Math.random()*2);s.stop(t+d+.1)};
 const bel=(f,w,v)=>{toon(f,w,1.1,v);toon(f*2.76,w,.6,v*.35);toon(f*5.4,w,.25,v*.15)};
 const hout=(n,v=.75)=>{const b=B[n]||B.move;if(!b)return plof(0,.5,900,.07);const s=C.createBufferSource(),g=C.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(uit);s.start()};
 const R=indisch?[1,9/8,5/4,3/2,5/3,2]:[1,9/8,6/5,3/2,5/3,2],D=146.83;
 /* Nooit twee keer na elkaar hetzelfde. */
 const vorig_={},wissel_=(n,l)=>{let i;do i=Math.floor(Math.random()*l.length);while(l.length>1&&i===vorig_[n]);vorig_[n]=i;return l[i]};
 const KLANK={zet:()=>hout('move'),slag:()=>hout('capture'),schaak:()=>hout('check'),
  /* korte, zachte tekens: je hoort ze honderd keer */goed:()=>{const [a,b]=wissel_('goed',[[4,6],[5,7.5],[4.5,6],[4,5],[6,8]]),z=wissel_('klank',['triangle','sine','triangle']);toon(D*a,.05,.12,.045,z);toon(D*b,.14,.2,.04,z)},fout:()=>{toon(D*1.5,0,.12,.07,'triangle');plof(0,.08,300,.06)},
  win:()=>{if(indisch){[0,1,2,3,4,5].forEach((n,i)=>snaar(D*2*R[n],i*.1,.15));[0,.2,.4,.6,.7,.8].forEach((w,i)=>{toon(i%2?170:105,w,.22,.16,'sine',uit,i%2?120:62);plof(w,.07,i%2?1500:500,.05)});bel(D*8,.62,.04)}else{[[293.7,0,.2],[293.7,.2,.1],[440,.31,.26],[392,.58,.12],[440,.71,.12],[587.3,.84,.8]].forEach(([f,w,d])=>{hoorn(f,w,d,.05);hoorn(f*.5,w,d,.04)});toon(73,.84,.7,.15,'sine',uit,48)}},
  juweel:()=>[1318,1760].forEach((f,i)=>bel(f,i*.07,.045)),relik:()=>[880,1108,1318].forEach((f,i)=>bel(f,i*.1,.045)),
  poort:()=>{/* elke plek haar eigen deur */const g=plaats.replace('~','');if(g==='marsh'){for(let i=0;i<3;i++)plof(i*.08,.06,700+i*160,.09)}else if(g==='knightwood'||g==='pawnlands'){plof(0,.06,1700,.12);plof(.1,.05,2300,.14)}else if(g==='dragon-mountain'||g==='black-tower'||g==='rookfort'){plof(0,.12,190,.4);plof(.16,.05,420,.1)}else if(g==='bishop-temple'||g==='kings-valley')toon(D*6,0,.7,.022);else{plof(0,.1,360,.22);plof(.13,.05,900,.04)}},gezien:()=>{toon(92,0,.7,.7,'sine',uit,38);plof(0,.6,240,.3);toon(233,.05,.5,.1,'sawtooth',uit,150)},
  klok:(f=392)=>{toon(f,0,2.2,.3);toon(f*2.01,0,1.4,.11);toon(f*2.76,0,.8,.09);toon(f*5.4,0,.3,.05);toon(f*.5,0,2.4,.12)},glas:()=>{plof(0,.5,3400,.12);for(let i=0;i<11;i++)bel(1900+Math.random()*2600,.04+i*.055+Math.random()*.04,.07)},plons:()=>{for(let i=0;i<5;i++)plof(i*.07,.16,700+Math.random()*900,.09);toon(620,.03,.14,.08,'sine',uit,1100)},vlam:()=>{plof(0,.35,420,.5);for(let i=0;i<6;i++)plof(.08+i*.07,.1,1700+Math.random()*1500,.03)},staal:()=>[1046,1567,2489].forEach((f,i)=>toon(f,i*.012,.5,.07,'triangle')),
  kist:()=>{for(let i=0;i<7;i++)plof(i*.045,.09,420+i*60,.04);[1318,1760].forEach((f,i)=>bel(f,.42+i*.1,.045))},verlies:()=>[5,3,2,0].forEach((n,i)=>snaar(D*R[n],i*.24,.13)),
  bons:()=>{toon(105,0,.2,.5,'sine',uit,44);plof(0,.4,300,.13)},
  sluip:()=>{plof(0,.13,520,.05);plof(.15,.11,470,.05)},brul:()=>{toon(70,0,1.1,.3,'sawtooth',uit,42);plof(.05,.4,260,.5);plof(.25,.45,420,.7);plof(.5,.3,900,.6)},gong:()=>{toon(98,0,1.6,.2,'sine',uit,92);toon(233,0,1.1,.05);plof(0,.2,900,.05)},tik:()=>{plof(0,.35,1500,.03);plof(.12,.3,1100,.03)},
  /* altijd twee korte, stijgende tonen: nooit te verwarren met 'fout' (twee dalende snaren) */praat:()=>toon(D*wissel_('praat',[4,5,3.5,4.5,3,6]),0,.12,.03,wissel_('stem',['triangle','sine'])),stap:()=>{const g=plaats.replace('~',''),[h,d]={marsh:[300,.07],knightwood:[1300,.05],pawnlands:[1000,.045],'dragon-mountain':[430,.05],rookfort:[760,.035],'black-tower':[560,.045]}[g]||[640,.04];plof(0,.05,h*(.85+Math.random()*.3),d)},dier:()=>{toon(880,0,.07,.04,'triangle');toon(1175,.08,.1,.04,'triangle')}};
 const speel=(n,x)=>{const nu=performance.now();if(!aan()||!open()||C.state!=='running'||n==='stap'&&nu-laatst<150)return;if(n==='stap')laatst=nu;try{KLANK[n]?.(x)}catch{}};
 /* Sfeer: een zacht ruisbed, natuurgeluiden en nu en dan enkele snaren. Tijdens het schaken is het stil. */
 const SFEER={castle:{r:[2100,.045],m:1},pawnlands:{r:[700,.03],v:1,m:1},rookfort:{r:[380,.07],m:1},knightwood:{r:[900,.03],v:1.5,m:1},'bishop-temple':{r:[260,.04],b:1,m:1},'queens-court':{r:[2100,.045],v:.4,m:1},'dragon-mountain':{r:[120,.24],k:1,m:.5},marsh:{r:[520,.035]},'kings-valley':{r:[1500,.04],v:1,m:1},'black-tower':{r:[310,.11],m:.5,d:1},sluip:{r:[190,.09],h:1,m:.55,d:1},geheim:{r:[260,.05],b:1,m:.6,d:1},zaal:{r:[900,.012],k:.35,m:1.1}};
 const later=(f,ms)=>{const i=setTimeout(()=>{klok=klok.filter(x=>x!==i);if(bed){try{f()}catch{}}},ms);klok.push(i)};
 const stop=()=>{klok.forEach(clearTimeout);klok=[];if(bed&&C){const g=bed,t=C.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.25);setTimeout(()=>{g.bron?.stop();g.lfo?.stop();g.disconnect()},1400)}bed=null};
 function sfeer(id){
  if(id===plaats&&(bed||!id))return;stop();plaats=id;const zacht=/~$/.test(id),F=SFEER[id.replace('~','')];if(!F||!open())return;const nat=aan();if(!nat)return;const t=C.currentTime,g=bed=C.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(zacht?.6:1,t+2.5);g.connect(uit);
  const s=g.bron=C.createBufferSource(),l=C.createBiquadFilter(),v=C.createGain(),o=g.lfo=C.createOscillator(),og=C.createGain();s.buffer=ruis;s.loop=true;l.type=F.r[0]<200?'lowpass':'bandpass';l.frequency.value=F.r[0];l.Q.value=.6;v.gain.value=F.r[1];o.frequency.value=.09;og.gain.value=F.r[1]*.45;o.connect(og);og.connect(v.gain);s.connect(l);l.connect(v);v.connect(g);s.start();o.start();if(!nat)v.disconnect();
  if(nat&&F.v){const fluit=()=>{const f=2300+Math.random()*1900,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++)toon(f*(1+Math.random()*.12),i*.13,.08,.028,'sine',g,f*(.82+Math.random()*.45));later(fluit,(1800+Math.random()*5200)/F.v)};later(fluit,1200)}
  if(nat&&F.h){const klop=()=>{toon(54,0,.16,.2,'sine',g,40);toon(50,.24,.15,.13,'sine',g,38);later(klop,1500)};later(klop,900)}
  if(nat&&F.k){const knap=()=>{plof(0,(.05+Math.random()*.09)*F.k,1700+Math.random()*1700,.03,g);later(knap,120+Math.random()*620)};later(knap,500)}
  if(nat&&F.b){const klep=()=>{toon(196,0,3.2,.05,'sine',g);toon(541,0,1.6,.016,'sine',g);later(klep,11000+Math.random()*9000)};later(klep,2500)}
  /* Geen losse snaren meer als achtergrond: die klonken als een foutmelding. */
 }
 /* Achtergrondmuziek: zacht, in een lus, met een vloeiende overgang. */
 let lied=null,bron='';const muziek=src=>{if(src===bron&&(lied||!src))return;bron=src;const oud=lied;lied=null;if(oud){const v=oud.volume;let i=0;const t=setInterval(()=>{oud.volume=Math.max(0,v*(1-++i/12));if(i>=12){clearInterval(t);oud.pause()}},60)}if(!src||!muziekAan())return;const m=lied=new Audio(src);m.loop=true;m.volume=0;const op=()=>{let i=0;const t=setInterval(()=>{if(lied!==m)return clearInterval(t);m.volume=Math.min(.32,.32*++i/25);if(i>=25)clearInterval(t)},80)};m.play().then(op).catch(()=>{const f=()=>{if(lied===m)m.play().then(op).catch(()=>{})};addEventListener('pointerdown',f,{once:true})})};
 const eerste=()=>{if(open()&&plaats&&!bed){const p=plaats;plaats='';C.resume().then(()=>sfeer(p)).catch(()=>{})}};
 addEventListener('pointerdown',eerste,{passive:true});addEventListener('keydown',eerste,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(lied)document.hidden?lied.pause():muziekAan()&&lied.play().catch(()=>{});if(C)document.hidden?C.suspend().catch(()=>{}):C.resume().catch(()=>{})});
 return {aan,muziekAan,speel,sfeer,muziek,wissel(w){const k=w==='muziek'?MU:SL,v=!lees(k);try{localStorage.setItem(k,v?'on':'off')}catch{}open();C?.resume().catch(()=>{});const p=plaats,b=bron;stop();plaats='';if(p)sfeer(p);if(w==='muziek'){bron='';if(lied){lied.pause();lied=null}if(b)v?muziek(b):bron=b}else if(v)setTimeout(()=>speel('praat'),120);return v}};
}

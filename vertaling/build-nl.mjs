/* Maakt de Nederlandse index.html uit vertaling/bron.html: de eenvoudige indeling voor kinderen en de strakke versie voor volwassenen.
   Pas dus altijd vertaling/bron.html aan, nooit index.html zelf. */
import fs from 'node:fs';import crypto from 'node:crypto';import {startLijst,startWoorden,startStijl} from './start.mjs';import {hofLijst,hofStijl} from './hof.mjs';import {reactieWoorden} from './reactie.mjs';
const R=new URL('../',import.meta.url).pathname,V=R+'vertaling/';
let h=fs.readFileSync(V+'bron.html','utf8');const m=/<script type="module">([\s\S]*?)<\/script>/.exec(h);let s=m[1];
for(const [a,b] of [...startLijst('nl'),...hofLijst('nl','./uitleg/puzzel-van-de-dag.html')]){
 if(typeof a==='string'?!s.includes(a):!a.test(s))throw Error('Niet gevonden in bron.html: '+String(a).slice(0,90));
 s=typeof a==='string'?s.split(a).join(b):s.replace(a,()=>b);
}
s=reactieWoorden(s,'nl');
/* Vlottere zinnen, enkel in het Nederlands: de bronzinnen blijven staan omdat de vertalingen eraan vasthangen. */
for(const [a,b] of [
 ["Wat verandert er?","Een stille zet"],
 ["Een concrete aanval","Aanval!"],
 ["Let op: materiaalrisico","Let op: hier dreigt iets"],
 ["'Slagzet'","'Geslagen!'"],
 ["Stukactiviteit","Een stuk verplaatst"],
 ["Stuk uit de aanval","In veiligheid"],
 ["Centrumcontrole","Pion in het midden"],
 ["Je keuze is verdedigbaar. Blijf wel aandachtig voor de dreigingen op het bord.","Daar valt iets voor te zeggen. Hou wel de dreigingen op het bord in de gaten."],
 ["Hou bij een ruil ook rekening met wat je zelf opgeeft.","Kijk bij een ruil ook wat je zelf kwijtraakt."],
 [" zonder die winst meteen weer uit handen te geven."," zonder er meteen iets voor terug te geven."],
 ["Had je voldoende rekening gehouden met de hele ruil?","Had je de hele ruil uitgerekend?"],
 [" van daaruit voldoende invloed heeft."," daar genoeg te doen heeft."],
 ["Was er een stuk dat die beurt beter kon gebruiken?","Had een ander stuk die beurt niet harder nodig?"],
 ["Welk stuk heeft het meest nood aan een betere plaats?","Welk stuk kan het best naar een betere plek?"],
 ["'Er staan nog '+minor+' paarden en lopers op hun beginveld.","'Je hebt nog '+minor+' paarden en lopers op hun beginveld staan."],
 ["Controleer bij je volgende zet eerst de veiligheid van je stukken en mogelijke dreigingen.","Kijk bij je volgende zet eerst of je stukken veilig staan en of er iets dreigt."]
]){if(!s.includes(a))throw Error('Vlottere zin niet gevonden: '+a);s=s.split(a).join(b)}
s=s.split('Vraag het De Ridder').join('Vraag het aan de Ridder');s=startWoorden(s,'nl',new Proxy({},{get:(_,k)=>k}));
h=h.slice(0,m.index)+'<script type="module">'+s+'</script>'+h.slice(m.index+m[0].length);
const breed=fs.readFileSync(V+'en-start.css','utf8').split('/* ENGELS */')[1],stijl=startStijl('nl',222,"h1,h2{font-family:'Almendra',Georgia,serif}").replace(/760\/180/g,'1000/131').replace(/assets\/ridder-strijd/g,'assets/cartoon/ridder-strijd');
const NL=JSON.parse(fs.readFileSync(V+'uitleg.json','utf8')).nl,land=[...Object.values(NL.land),NL.klas];h=h.replace('<!--LAND-->',()=>land.map(p=>'<a href="./uitleg/'+p.s+'.html">'+p.n+'</a>').join('\n  '));
h=h.replace(/'sha256-[^']+'/,()=>"'sha256-"+crypto.createHash('sha256').update(s).digest('base64')+"'").replace('</head>',()=>'<style id="indeling">'+stijl+breed+hofStijl({kasteel:'chesselot-kasteel',kinder:'assets/cartoon/',hof:'assets/'})+'</style></head>')
 .replace(/<body>/,()=>'<body><!-- Gemaakt door vertaling/build-nl.mjs: pas vertaling/bron.html aan, niet dit bestand. -->');
fs.writeFileSync(R+'index.html',h);console.log('Nederlands klaar');

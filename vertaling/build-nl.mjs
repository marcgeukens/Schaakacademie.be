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
 ["'is één legaal antwoord: '","'is maar één zet mogelijk: '"],["' legale antwoorden'","' mogelijke zetten'"],
 ["'Na elk legaal antwoord kan '","'Wat de ander ook doet, daarna kan '"],[" slaan, ongeacht het legale antwoord.'"," slaan, wat je ook doet.'"],
 ["'Het geslagen stuk kan niet onmiddellijk worden teruggewonnen met een slag op dat veld.'","'Terugslaan kan daar niet.'"],
 ["'In die directe ruil verliest '","'In die ruil verliest '"],
 ["'De koning staat schaak en heeft geen enkele legale uitweg.'","'De koning staat schaak en kan nergens meer heen.'"],
 ["'De koning is verplaatst en de toren is tegelijk geactiveerd.'","'De koning staat veiliger en de toren doet meteen mee.'"],
 ["' brengt de koning naar '+to+' en activeert tegelijk de toren.'","' zet de koning veilig op '+to+' en brengt de toren in het spel.'"],
 ["'De pion schuift op en verandert de controle over de diagonalen.'","'De pion schuift op en bewaakt nu andere velden.'"]
]){if(!s.includes(a))throw Error('Vlottere zin niet gevonden: '+a);s=s.split(a).join(b)}
s=s.split('Vraag het De Ridder').join('Vraag het aan de Ridder');s=startWoorden(s,'nl',new Proxy({},{get:(_,k)=>k}));
h=h.slice(0,m.index)+'<script type="module">'+s+'</script>'+h.slice(m.index+m[0].length);
const breed=fs.readFileSync(V+'en-start.css','utf8').split('/* ENGELS */')[1],stijl=startStijl('nl',222,"h1,h2{font-family:'Almendra',Georgia,serif}").replace(/760\/180/g,'1000/131').replace(/assets\/ridder-strijd/g,'assets/cartoon/ridder-strijd');
const NL=JSON.parse(fs.readFileSync(V+'uitleg.json','utf8')).nl,land=[...Object.values(NL.land),NL.klas];h=h.replace('<!--LAND-->',()=>land.map(p=>'<a href="./uitleg/'+p.s+'.html">'+p.n+'</a>').join('\n  '));
h=h.replace(/'sha256-[^']+'/,()=>"'sha256-"+crypto.createHash('sha256').update(s).digest('base64')+"'").replace('</head>',()=>'<style id="indeling">'+stijl+breed+hofStijl({kasteel:'chesselot-kasteel',kinder:'assets/cartoon/',hof:'assets/'})+'</style></head>')
 .replace(/<body>/,()=>'<body><!-- Gemaakt door vertaling/build-nl.mjs: pas vertaling/bron.html aan, niet dit bestand. -->');
fs.writeFileSync(R+'index.html',h);console.log('Nederlands klaar');

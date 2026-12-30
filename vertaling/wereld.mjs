/* De figuurtjes in de schaakklas en bij spelen met een vriend: overal precies 40 om uit te kiezen.
   Eerst de vrolijke bende van de editie, dan de grappige extra's (figuurtjes.mjs), dan de ridders van de editie, dan de mooiste uit de andere talen (TOP, in volgorde).
   De andere geschilderde figuren blijven gekend (d) maar worden niet getoond, zodat wie er al een koos het mag houden.
   De prenten blijven staan waar ze staan: elke site haalt ze op bij schaakacademie.be. Code = map-figuur, dus es-joris is Sancho uit /es.
   Namen in Latijns schrift, zodat elk kind ze kan lezen; de eigen figuren van een editie houden daar hun eigen naam. */
import fs from 'node:fs';import crypto from 'node:crypto';import {GRAP} from './figuurtjes.mjs';
const AANTAL=40,TOP=['zh-fabiaan','sw-roderik','latam-anselmus','yue-zwart','zh-isabeau','pt-roderik','yue-fabiaan','ar-isabeau','bn-fabiaan','fr-roderik','es-joris','tr-joris','in-isabeau','zh-joris','de-fabiaan','fr-fabiaan'];
const R=new URL('../',import.meta.url).pathname,ROL=['joris','anselmus','fabiaan','machteld','roderik','isabeau','zwart'];
const NAMEN={
 nl:['Joris','Anselmus','Fabiaan','Machteld','Roderik','Prinses Eva','De Zwarte Ridder'],
 es:['Sancho','Fray Ruy','Lazarillo','Dulcinea','El Cid','Urraca','El Caballero de la Luna'],
 latam:['Juan Bobo','Tío Conejo','Candela','Adelita','Fierro','La Reina','El Jinete de la Luna'],
 sw:['Juma','Sungura','Bi Shangwe','Zuri','Simba','Mama Chai','Kivuli'],
 zh:['Zhu Bajie','Tang Seng','Sun Wukong','Xifeng','Zhang Fei','Mulan','Bao Daren'],
 yue:['Ah Ho','Uncle Chan','Lion Boy','Auntie Jan','Taxi Fai','Miss Lee','Ah Mak'],
 in:['Chhotu','Mithailal','Chatpat','Gulabo','Toofan','Tara','The Black Rider'],
 fr:['Planchet','Camembert','Scapin','La Potin','Porthos','Roxane','Le Masque de fer'],
 ar:['Hamdan','Amm Kaaka','Juha','Umm al-Akhbar','Abu Shanab','Shahrazad','Al-Faris'],
 ta:['Muthu','Pulavar','Chinna','Valli','Marudhu','Mathi','Karuppu'],
 de:['Jockel','Anselm','Till','Kunigunde','Rüdiger','Adelheid','Der Schwarze Ritter'],
 tr:['Keloğlan','Lokum Dede','Karagöz','Fiskos Hala','Palabıyık','Nilüfer','Kara Şövalye'],
 te:['Gopi','Vinay','Bujji','Padmakka','Mallanna','Vennela','Nalla Musugu'],
 pt:['Zé do Curral','Goiabada','Pirulito','Candinha','Barba Ruiva','Jurema','O Cavaleiro das Sombras'],
 bn:['Bishu','Nidranath','Bhombol','Pishi','Gonfeshwar','Chandra','Kalo Mukhosh'],
 mr:['Pandu','Shantaram','Gampu','Kaku','Pailwan','Tara','Kala Mukhavata']};
const som=f=>crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex'),map=l=>l==='nl'?'':l+'/',ALLES=[],gezien=new Set();
const erbij=(l,i,n,h)=>{const w=map(l)+'assets/bots/'+(h?'hof/':'')+i,e=h?'.webp':'.svg';for(const m of ['','-blij','-sip','-schrik','-denk'])if(!fs.existsSync(R+w+m+e))throw Error('prent '+w+m);const s=som(R+w+e);if(!gezien.has(s)){gezien.add(s);ALLES.push({i:l+'-'+i,n,...(h?{h:1}:{}),w,s})}};
erbij('nl','liam-dino','Liamosaurus');erbij('nl','liam','Liam',1);
for(const [l,n] of Object.entries(NAMEN))ROL.forEach((i,k)=>erbij(l,i,n[k],1));
const GRAPPIG=GRAP.map(({i,n})=>{const w='assets/bots/grap/'+i;for(const m of ['','-blij','-sip','-schrik','-denk'])if(!fs.existsSync(R+w+m+'.svg'))throw Error('teken eerst: node vertaling/figuurtjes.mjs');return {i:'g-'+i,n,w}});
/* d: gekend maar niet getoond (dezelfde prent staat al bij de eigen figuren, of ze zit niet in de selectie). */
export const metWereld=(eigen,A)=>{
 const heb=new Set(eigen.map(x=>som(A+'assets/bots/'+(x.h?'hof/'+x.i+'.webp':x.i+'.svg')))),nog=AANTAL-eigen.length-GRAPPIG.length,top=TOP.map(i=>{const x=ALLES.find(a=>a.i===i);if(!x)throw Error('figuur '+i);return x}).filter(x=>!heb.has(x.s)).slice(0,nog);
 if(top.length<nog)throw Error('te weinig figuren');const kaal=({s,...x})=>x;
 return [...eigen.filter(x=>!x.h),...GRAPPIG,...eigen.filter(x=>x.h),...top.map(kaal),...ALLES.filter(x=>!top.includes(x)).map(x=>({...kaal(x),d:1}))]};

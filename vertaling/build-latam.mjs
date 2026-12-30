/* Maakt /latam (chesselot.com/latam/) uit de kant-en-klare Spaanse editie: eigen coach, tegenstanders, decor en Latijns-Amerikaans Spaans.
   Draait na build-es.mjs. Teksten aanpassen: hieronder of in latam-ridders.mjs. */
import fs from 'node:fs';import crypto from 'node:crypto';import {zetTaal} from './talen.mjs';
const R=new URL('../',import.meta.url).pathname,E=R+'es/',O=R+'latam/',rd=f=>fs.readFileSync(f,'utf8'),sha=t=>'sha256-'+crypto.createHash('sha256').update(t).digest('base64');
const N='Pedro Urdemales';
/* Eerst hele zinnen, dan namen, dan losse woorden. */
const P=[
 ['Don Quijote de la Mancha declara que',N+' declara que'],
 ['Don Quijote y Sancho son de Miguel de Cervantes. El Cid, doña Urraca y Ruy López existieron de verdad, pero aquí sus frases son una broma.','Pedro Urdemales, Juan Bobo y Tío Conejo vienen de cuentos populares de América Latina. Martín Fierro es de José Hernández y Adelita, de un corrido mexicano. Aquí sus frases son una broma.'],
 ['contra Sancho Panza, Dulcinea, el Cid y compañía. Es la edición española de','contra Juan Bobo, Adelita, Martín Fierro y compañía. Es la edición latinoamericana de'],
 ['Chesselot en español | Aprende ajedrez gratis con Don Quijote','Chesselot Latinoamérica | Aprende ajedrez gratis con '+N],
 ['Chesselot en español','Chesselot Latinoamérica'],
 ['un maestro único: Don Quijote','un maestro muy vivo: '+N],
 ['De Sancho Panza al Caballero de la Luna','De Juan Bobo al Jinete de la Luna'],
 ['Contra Don Quijote o su corte','Contra Pedro o su gente'],['Don Quijote y toda la corte',N+' y todo el fogón'],['Don Quijote y la alegre pandilla',N+' y la alegre pandilla'],
 ['Te damos la bienvenida a la corte. Todos quieren retarte, y en la justa te espera un récord. ¿No sabes tu nivel? Haz primero la prueba de los gigantes.','Te damos la bienvenida al fogón. Todos quieren retarte, y en la justa te espera un récord. ¿No sabes tu nivel? Haz primero la prueba de los vivos.'],
 ['¡Has vencido a toda la corte!','¡Le ganaste a todo el fogón!'],['Toda la corte te desafía','Todo el fogón te desafía'],['A la corte','Al fogón'],['a la corte','al fogón'],['La corte','El fogón'],['la corte','el fogón'],
 ['¿Molino o gigante? Descubre tu nivel','¿Qué tan vivo eres? Descubre tu nivel'],['La prueba de los gigantes','La prueba de los vivos'],['la prueba de los gigantes','la prueba de los vivos'],['¡Eran gigantes!','¡Qué viveza!'],
 ['No te rindes, y eso es justo lo que hace un caballero andante.','No te rindes, y eso es justo lo que hace un trotamundos.'],['Tu camino de caballero andante','Tu camino de trotamundos'],['noble andante','trotamundos'],['Caballero andante','Gran trotamundos'],['caballero andante','trotamundos'],
 ['con honores de caballería','con todos los honores'],['aprendiz de caballero','aprendiz'],['Trucos de caballería','Trucos de viajero'],
 ['Totalmente cierto, Dulcinea','Totalmente cierto, Adelita'],['La puerta de atrás, Cid','La puerta de atrás, Fierro'],['Ataque a la descubierta, Lazarillo','Ataque a la descubierta, Candela'],
 ['Las jugadas llegan al otro jugador a través de nuestro proveedor Supabase. No se guardan allí y no pedimos ningún nombre. La partida solo queda en vuestros dispositivos y en el enlace.','Las jugadas llegan al otro jugador a través de nuestro proveedor Supabase. No se guardan allí y no pedimos ningún nombre. La partida solo queda en los dispositivos de ustedes y en el enlace.'],
 ['jugad juntos al ajedrez','jueguen ajedrez juntos'],['paramos, ¿vale?','paramos, ¿sí?'],['recomendada en el móvil','recomendada en el celular'],['¡Bajad el puente!','¡Bajen el puente!'],
 ["Don Quijote y sus amigos","Pedro y sus amigos"],['Don Quijote · tu maestro de ajedrez',N+' · tu maestro de ajedrez'],['Don Quijote',N],['Sancho Panza','Juan Bobo'],['Dulcinea','Adelita'],['Lazarillo','Candela'],['doña Urraca','la Reina'],['Fray Ruy','Tío Conejo'],
 ['Tu amigo no está ahora','Tu amigo no está en este momento'],
];
/* Eenvoudige verleden tijd, zoals in Amerika gebruikelijk: "has ganado" wordt "ganaste". */
const ONREG=/^(hecho|visto|puesto|dicho|escrito|abierto|roto|vuelto|sido|ido|tenido|venido|podido|querido|sabido|traído|estado|dado|andado|puest.*|caído|leído|oído|creído|conducido|producido|elegido|seguido|conseguido|pedido|servido|sentido|dormido|preferido|repetido|llegado a)$/;
const verleden=t=>t.replace(/(aún no |todavía no |ya |nunca |Aún no |Todavía no |Ya |Nunca )?\b(has|Has|he|He) ([a-záéíóúñ]+?)(ado|ido)\b(?! sido)/g,(m,voor,h,st,e)=>{if(voor||ONREG.test(st+e)||st.length<2)return m;const ik=h.toLowerCase()==='he';let s=st;if(ik&&e==='ado')s=s.replace(/g$/,'gu').replace(/c$/,'qu').replace(/z$/,'c');const w=s+(ik?(e==='ado'?'é':'í'):(e==='ado'?'aste':'iste'));return /^H/.test(h)?w[0].toUpperCase()+w.slice(1):w});
const W=[['Modales, silencio y a dormir temprano','Cuentos, mate y buenas jugadas'],['Aparqué','Estacioné'],['enfadadas','enojadas'],['enfades','enojes'],['enfadas','enojas'],['¡Venga, otra oportunidad!','¡Vamos, otra oportunidad!'],['mis gafas','mis lentes'],['con gafas','con lentes'],['una tarta','un pastel'],['la tarta','el pastel'],[', infanta.',', Reina.'],['Aúpa','Upa']];
const lat=t=>{for(const [a,b] of P)t=t.split(a).join(b);t=verleden(t);for(const [a,b] of W)t=t.split(a).join(b);return t};
/* 1. map klaarzetten */
fs.rmSync(O,{recursive:true,force:true});fs.cpSync(E,O,{recursive:true,filter:f=>!/es\/(aprende|assets\/bots\/hof|news\.json|sitemap\.xml|puzzel\.mjs|vriend\.mjs)/.test(f)});
fs.cpSync(R+'vertaling/latam-assets',O+'assets',{recursive:true});
for(const f of fs.readdirSync(O))if(/\.(mjs|html)$/.test(f)&&f!=='index.html')fs.writeFileSync(O+f,lat(rd(O+f)).replace(/<html lang="es">/,'<html lang="es-419">').replace(/schaakacademie\.be\/es\//g,'schaakacademie.be/latam/').replace(/chesselot\.com\/es\//g,'chesselot.com/latam/'));
for(const f of fs.readdirSync(O+'assets/bots'))if(/^(joris|anselmus|fabiaan|machteld|roderik|isabeau|zwart|liam)/.test(f))fs.rmSync(O+'assets/bots/'+f);
fs.copyFileSync(R+'vertaling/latam-ridders.mjs',O+'ridders.mjs');
/* 2. startpagina */
let h=rd(O+'index.html');const m=/<script type="module">([\s\S]*?)<\/script>/.exec(h);let s=lat(m[1]);
const ruil=(a,b)=>{if(!s.includes(a))throw Error('latam: niet gevonden: '+a);s=s.split(a).join(b)};
/* Bij de teksten met een los plaatje van een stuk staat {stuk}; het nieuws komt uit de Spaanse editie, op hetzelfde domein. */
ruil("if(isKnight()&&(id==='liam'||knightIds.includes(id)))",'if(knightIds.includes(id))');ruil('(?=Cid|Caballero)','(?=Jinete)');ruil("fetch('./news.json'","fetch('../es/news.json'");ruil("newsLink('https://feda.org/','Federación Española de Ajedrez')\n  +",'');
s=s.replace('/^es/i','/^es[-_](?!ES)/i').replace(/\|\|'es'/g,"||'es-MX'");
let top=lat(h.slice(0,m.index)),end=lat(h.slice(m.index+m[0].length));
top=top.replace(m[1],'').replace(sha(m[1]),sha(s)).replace('<html lang="es">','<html lang="es-419">').replace('content="es_ES"','content="es_LA"').replace('"inLanguage":"es"','"inLanguage":"es-419"')
 .replace(/html\[lang=es\]/g,'html[lang=es-419]').replace(/schaakacademie\.be\/es\//g,'schaakacademie.be/latam/').replace(/chesselot\.com\/es\//g,'chesselot.com/latam/');
if(!top.includes(sha(s)))throw Error('latam: CSP');
fs.writeFileSync(O+'index.html',zetTaal(top+'<script type="module">'+s+'</script>'+end,'latam'));
/* 3. uitlegpagina's: zelfde onderwerpen, eigen coach */
const F=R+'vertaling/uitleg.json',raw=rd(F),X=JSON.parse(raw);delete X.latam;const L=JSON.parse(lat(JSON.stringify(X.es)));
Object.assign(L,{dir:'latam/aprende/',base:'https://schaakacademie.be/latam/aprende/'});X.latam=L;const uit=JSON.stringify(X,null,raw.startsWith('{\n')?1:0);if(uit!==raw)fs.writeFileSync(F,uit);
const rest=[...(s.replace(/const DATA=.*/,'')+end).matchAll(/.{0,40}(Quijote|Sancho|Dulcinea|vosotros|vuestr|\bCid\b|molino de|La Mancha).{0,30}/g)].map(x=>x[0]);
console.log('Latijns-Amerika klaar');for(const r of rest)console.log('  nog Spanje:',r);

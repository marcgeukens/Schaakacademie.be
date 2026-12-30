/* Bouwt de Spaanse site in /es (straks chesselot.com/es/) uit de Nederlandse bronbestanden.
   Gebruik: npm i --no-save acorn acorn-walk && node vertaling/build-es.mjs
   Nieuwe Nederlandse zinnen zonder vertaling worden op het einde gemeld: zet ze in nl-es.json en bouw opnieuw. */
import {VERVALLEN} from './vervallen.mjs';import fs from 'node:fs';import {hofLijst,hofStijl,hofWoorden} from './hof.mjs';import {startLijst,startWoorden,startStijl,SPELLETJES} from './start.mjs';import crypto from 'node:crypto';import {segs,literals,tplP,sent} from './seg.mjs';import {zetTaal,dagLinks} from './talen.mjs';
const R=new URL('../',import.meta.url).pathname,D=JSON.parse(fs.readFileSync(R+'vertaling/nl-es.json','utf8')),missing=new Map();
const EN={pion:'peón',paard:'caballo',loper:'alfil',toren:'torre',dame:'dama',koning:'rey'};
/* el torre -> la torre, dama negro -> dama negra. Zelfde regel tijdens het bouwen en op de pagina zelf. */
const FIX="const esFix=t=>String(t).replace(/(^|[^\\wáéíóúñ])(el|un|del|al|ese|este|otro|nuestro|ningún|segundo|nuevo|pequeño|querido) (?=(?:(?:nuevo|pequeño|otro|segundo|querido|fiel) )?(?:torre|dama)(?![\\wáéíóúñ]))/gi,(m,p,w)=>{const F={el:'la',un:'una',del:'de la',al:'a la',ese:'esa',este:'esta',otro:'otra',nuestro:'nuestra','ningún':'ninguna',segundo:'segunda',nuevo:'nueva','pequeño':'pequeña',querido:'querida'},x=F[w.toLowerCase()];return p+(w[0]===w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x)+' '}).replace(/(la|una|otra) (nuevo|pequeño|otro|segundo|querido) (?=torre|dama)/gi,(m,a,b)=>a+' '+b.slice(0,-1)+'a ').replace(/(^|[^\\wáéíóúñ])(blanco|negro) (peón|caballo|alfil|torre|dama|rey)(?![\\wáéíóúñ])/gi,(m,p,k,s)=>p+s+' '+k.toLowerCase()).replace(/(torre|dama) (blanco|negro|clavado|expuesto|encontrado|terrestre)(?![\\wáéíóúñ])/gi,(m,a,b)=>a+' '+(b.endsWith('o')?b.slice(0,-1)+'a':b)).replace(/(^|[^\\wáéíóúñ])([aAdD]e?) El (?=Cid|Caballero)/g,(m,p,w)=>p+w[0]+'el ').replace(/ a el /g,' al ').replace(/ de el /g,' del ');",esFix=new Function(FIX+'return esFix')();
const cap=t=>t[0].toUpperCase()+t.slice(1),piece=p=>p[0]<'a'?cap(EN[p.toLowerCase()]):EN[p];
const sentence=u=>{ // één zin of tekstdeel zonder spaties rond
 let m;
 if(m=/^Een mogelijk vervolg: (.*)$/.exec(u))return 'Una continuación posible: '+m[1].replace(/\b(pion|paard|loper|toren|dame|koning)\b/g,x=>EN[x]);
 if(m=/^Zo win je (\d+) punten aan materiaal\.$/.exec(u))return 'Así ganas '+m[1]+' puntos de material.';
 const [k,q,p]=tplP(u);if(D[k]===undefined&&q.length&&p.length&&!/[a-zà-ÿ]{2,}/i.test(k))D[k]=k;if(D[k]===undefined)return null;
 let qi=0,pi=0;return D[k]==='∅'?'':esFix(D[k].replace(/§/g,()=>q[qi++]).replace(/([ωΩ])(\d?)/g,(_,c,n)=>{const x=p[n?n-1:pi++];return c==='Ω'?cap(EN[x.toLowerCase()]):EN[x.toLowerCase()]}));
};
const around=(t,f)=>{const a=/^\s*/.exec(t)[0],b=/\s*$/.exec(t.slice(a.length))[0],u=t.slice(a.length,t.length-b.length);if(!u)return t;const r=f(u);if(r===null)return null;return (r===''||/^[.,;:!?]/.test(r)?'':a)+r+(r===''?'':b)};
/* Losse woorden: enkel op plaatsen waar het echt om tekst gaat. */
const WORD={"pion": "peón", "paard": "caballo", "loper": "alfil", "toren": "torre", "dame": "dama", "koning": "rey", "pogingen": "intentos", "van": "de", "opgelost": "resueltas", "voortgang": "progreso", "ontwikkelt": "desarrollan", "slaat": "capturan", "valt": "atacan", "kan": "pueden", "op": "en", "een": "un", "legale": "legales", "zet": "jugada", "zetten": "jugadas", "de": "el", "het": "el", "punt": "punto", "punten": "puntos", "naar": "a", "en": "y", "mogelijk": "quizá", "hij": "esa pieza", "ze": "esa pieza", "mijn": "mi", "wit": "blancas", "zwart": "negras", "wint": "gana", "schaakmat": "jaque mate", "aan": "", "uit": "", "was": "fue", "waren": "fueron", "stelling": "posición", "stellingen": "posiciones", "stappen": "etapas", "juist": "correctas", "lessen": "lecciones", "behaald": "completadas", "verslagen": "vencidos", "bij": "en", "vergissingen": "fallos", "witte": "blanco", "zwarte": "negro", "ster": "estrella", "leeg": "vacía", "kroontjes": "coronas", "levens": "vidas", "zijn": "su", "haar": "su", "zelfstandig": "sin ayuda", "paardvork": "horquilla de caballo", "bekeken": "vistas", "diepte": "profundidad", "E-mailadres": "Correo electrónico"};
const KEY=/(\bid:|lesson\(|game\(|puzzles\(|recap\(|\[true,|\[false,|opening:|bot:|:\[|img|"kind":|"mod":)\s*$/;
function tr(l,s,data){
 const parts=segs(l.v);let out='',i=0,ch=false;
 for(const [a,b] of parts){const t=l.v.slice(a,b),u=t.trim();let r=null;out+=l.v.slice(i,a);i=b;
  if(u&&!/\s/.test(u)&&u in WORD&&!data){
   const before=s.slice(Math.max(0,l.a-46),l.a),after=s.slice(l.b,l.b+30);
   if(!(KEY.test(before)&&l.v===u)){
    let w=WORD[u];
    if(u==='van'&&/article\(piece\)\+$/.test(before))w='de';
    if(u==='zijn'&&/\]\):$/.test(before))w='son';
    
    r=around(t,()=>w);
   }
  }
  if(r===null&&u){r=data?sent(t).map(x=>around(x,sentence)??x).join(''):around(t,sentence);
   if(r===null){if(/\{[Ss]tuk\}/.test(u)&&u.length>6||/[a-zà-ÿ]{2,} [a-zà-ÿ]+/i.test(u)&&!/[{}=;]|^\W|px|^(setoption|position|go) |^M |^\w+-/.test(u)||/^[A-Z][a-zà-ÿ]{3,}[.!?]?$/.test(u))missing.set(u,l.a)}}
  if(r!==null&&r!==t){ch=true;out+=r}else out+=t}
 out+=l.v.slice(i);return ch?out:null;
}
const q=v=>"'"+v.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,'\\n')+"'";
function code(s){
 const D0=s.indexOf('const DATA='),D1=D0<0?-1:s.indexOf('\n',D0);let o='',i=0;
 for(const l of literals(s)){const pt=l.p?.type;if(pt==='MemberExpression'||pt==='ImportDeclaration'||pt==='ExportNamedDeclaration'||(pt==='Property'&&l.p.key.start===l.a))continue;
  const data=l.a>D0&&l.a<D1,r=tr(l,s,data);if(r===null)continue;
  o+=s.slice(i,l.a)+(l.t?r.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${'):data?JSON.stringify(r):q(r));i=l.b}
 return o+s.slice(i);
}
/* Plaatsen waar het Engels een andere zinsbouw of taalinstelling nodig heeft. */
function patch(s,list,f){for(const [a,b] of list){const n=typeof a==='string'?s.split(a).length-1:(s.match(a)||[]).length;if(!n){if(VERVALLEN.has(String(a)))continue;throw Error(f+': niet gevonden: '+a)};s=typeof a==='string'?s.split(a).join(b):s.replace(a,b)}return s}
const coachEN=`function coachTalk(d,text){
 const bot=botOf(d);if(!bot||!text)return text;
 const n=foeShort(d),de='de '+n,V={Enroco:'enroca',Capturo:'captura',Saco:'saca',Gano:'gana',Avanzo:'avanza',Muevo:'mueve',Ataco:'ataca','Jugué':'jugó'};
 return esFix(text
  .replace('Hago el enroque',n+' hace el enroque')
  .replace(/(^|[^a-záéíóúñ])(Capturo|Saco|Gano|Avanzo|Muevo|Ataco|Jugué)(?![a-záéíóúñ])/g,(_,p,v)=>p+n+' '+V[v])
  .replace(/Mi (peón|caballo|alfil|torre|dama|rey) (en|ha)/g,(_,p,x)=>'El '+p+' '+de+' '+x)
  .replace(/mi (última jugada|respuesta)/g,(_,x)=>'la '+x+' '+de).replace('una de mis piezas','una de las piezas '+de).replace('Ninguno de mis peones','Ningún peón '+de)
  .replace('limitas mis respuestas','limitas las respuestas '+de).replace('Primero tengo que poner a salvo mi rey','Primero '+n+' tiene que poner a salvo a su rey')
  .replace('Quizá yo pueda ganar','Quizá '+n+' pueda ganar').replace('Tengo algo más de material',n+' tiene algo más de material').replace('¡Tengo que hacer algo!','¡'+n+' tiene que hacer algo!').replace('Ahora tengo que reaccionar yo','Ahora tiene que reaccionar '+n)
  .replace('Esto me da una gran oportunidad','Esto da una gran oportunidad a '+n).replace('Ahora puedo llegar al jaque mate','Ahora '+n+' puede llegar al jaque mate').replace('¿he dejado algo sin defender?','¿ha dejado '+n+' algo sin defender?')
  .replace('Ay, he capturado una pieza','Ay, '+n+' ha capturado una pieza').replace(/(^|[^a-záéíóúñ])mi (?=peón|caballo|alfil|torre|dama|rey)/g,(_,p)=>p+'su '));
}
`;
const head=(t,d,url,nl)=>({t,d,url,nl});
function build(){
 fs.mkdirSync(R+'es',{recursive:true});
 for(const f of ['beginners.mjs','openings.mjs','ridders.mjs','cloud.mjs','stockfish-client.mjs']){
  let s=fs.readFileSync(R+f,'utf8');s=s.replace(/\/\*LIAM\*\/[\s\S]*?\/\*LIAM-EINDE\*\/\n?/g,'');
  if(f==='beginners.mjs')s=patch(s,SPELLETJES,f);
  if(f==='beginners.mjs')s=patch(s,[["const esc=s=>String(s??'')",FIX+"\nconst esc=s=>esFix(s??'')"],["'assets/bots/","'../assets/bots/"],['"assets/bots/','"../assets/bots/']].filter(([a])=>s.includes(a)),f);
  s=code(s).replace(/(from\s*')\.\/((?:config|engine|lesspellen)\.mjs)/g,'$1../$2').replace("new URL('./vendor/","new URL('../vendor/");
  fs.writeFileSync(R+'es/'+f,'// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-es.json aan.\n'+s);
 }
 let h=fs.readFileSync(R+'vertaling/bron.html','utf8');h=h.replace(/\/\*LIAM\*\/[\s\S]*?\/\*LIAM-EINDE\*\/\n?/g,'');const m=/<script type="module">([\s\S]*?)<\/script>/.exec(h);let s=m[1];
 const a=s.indexOf('function coachTalk(d,text){'),b=s.indexOf('function coachTalkAll(',a);
 s=patch(s,[
  ...startLijst('es'),...hofLijst('es',undefined,true),
  ["'Je '+name+' staat actiever: '+(piece==='N'?'het':piece==='Q'?'ze':'hij')+' bestrijkt nu meer velden.'","'Tu '+name+' es ahora más útil y controla más casillas.'"],
  ["' in het spel. Kijk ook of '+(piece==='N'?'het':'hij')+' van daaruit voldoende invloed heeft.'","' al juego. Mira también si desde ahí tiene bastante que hacer.'"],
  ["je pakte ze: '+(names[captured]==='paard'?'het':'de')+' '+names[captured]+' is voor jou.'","je pakte ze: '+'te quedas con un '+names[captured]+'.'"],
  ["'. Staat '+pronoun(loose.piece)+' daar veilig?'","'. ¿Está a salvo ahí?'"],["'. Staat '+pronoun(type(hit))+' daar veilig?'","'. ¿Está a salvo ahí?'"],
  ["' kan straks in de problemen komen. Heeft '+pronoun(hurt[0].piece)+' nog een goed veld?'","' puede tener problemas pronto. ¿Le queda todavía una buena casilla?'"],
  ["'Op de '+FILES[openFile]+'-lijn staat geen enkele pion meer. Daar voelt een toren zich thuis.'","'En la columna '+FILES[openFile]+' ya no queda ningún peón. Ahí una torre se siente como en casa.'"],
  ["'Let op je '+names[threat.piece]+'!'","'¡Cuidado con tu '+names[threat.piece]+'!'"],
  ["(names[captured]==='paard'?'Dat ':'Die ')","'That '"],
  ["(good.text[2]?'is '+good.text[2]","(good.text[2]?good.text[2]"],
  [".toFixed(1).replace('.',',')",".toFixed(1).replace('.',',')"],
  [/\/\^nl\[-_\]BE\/i/g,'/^es/i'],[/\/\^nl\/i/g,'/^es/i'],["esc=s=>String(s).replace(","esc=s=>esFix(s).replace("],[/^/,FIX+'\n'],["cap(withArticle(piece))","cap(esFix(withArticle(piece)))"],["'nl-BE'","'es'"],
  ["if(piece==='N')text=text.replace(/\\b([Dd])e paard/g,(_,c)=>c==='D'?'Het paard':'het paard').replace(/\\b([Dd])ie paard/g,'$1at paard').replace(/\\b(trouw|klein|onbewaakt|echt)e paard/g,'$1 paard');",""],
  ["'assets/bots/'","'../assets/bots/'"]
 ].filter(([x])=>x!=="'nl-BE'"||s.includes(x)),'index.html');
 const a2=s.indexOf('function coachTalk(d,text){'),b2=s.indexOf('function coachTalkAll(',a2);s=s.slice(0,a2)+'/*COACH*/'+s.slice(b2);
 s=code(s).replace('/*COACH*/',()=>coachEN);
 s=hofWoorden(startWoorden(s,'es',D),'es');
 s=s.replace(/(src=\\?"|src="|url\()assets\//g,'$1../assets/').replace(/\.\/vendor\/stockfish\/NOTICE/g,'../vendor/stockfish/NOTICE').replace(/\.\/leren-schaken\.html/g,'./aprende/').replace(/\.\/statistieken\.html/g,'../statistieken.html').replace(/\.\/wachtwoord\.html/g,'../wachtwoord.html');
 /* Knipoog voor bezoekers uit India: het paleis van Chess Mahal. */
 {const w="+(isKnight()?homeKnightHTML():homeBotsHTML())+'</div>'";if(!s.includes(w))throw Error('startpagina');s=s.replace(w,()=>w.slice(0,-7)+`<a class="mahal-link" href="https://chessmahal.com/hi/" hreflang="hi"><span lang="hi"><strong>भारत से हो?</strong><span>शतरंज महल में तुम्हारा स्वागत है!</span></span><small>Chess Mahal · Ajedrez en hindi</small></a></div>'`)}
 s=dagLinks(s,'es');
 const hash='sha256-'+crypto.createHash('sha256').update(s).digest('base64');
 h=zetTaal(h,'es');{const m2=/<script type="module">([\s\S]*?)<\/script>/.exec(h);m.index=m2.index}
 let top=h.slice(0,m.index),end=h.slice(m.index+m[0].length);top=dagLinks(top,'es');end=dagLinks(end,'es');
 top=top.replace(/'sha256-[^']+'/,"'"+hash+"'").replace('<html lang="nl">','<html lang="es">')
  .replace(/Gratis leren schaken in het Nederlands \| Schaakacademie\.be/g,'Chesselot en español | Aprende ajedrez gratis con Don Quijote')
  .replace(/Leer gratis schaken in het Nederlands\. Ontdek interactieve lessen voor beginners en kinderen, oefen schaaktactiek en speel tegen je schaakcoach De Ridder\./g,'Aprende a jugar al ajedrez gratis y sin cuenta. Lecciones para niños y principiantes, juegos, problemas y un maestro único: Don Quijote.')
  .replace('<link rel="canonical" href="https://schaakacademie.be/">','<link rel="canonical" href="https://schaakacademie.be/es/">')
  .replace('content="https://schaakacademie.be/"','content="https://schaakacademie.be/es/"').replace('content="nl_BE"','content="es_ES"').replace('"inLanguage":"nl"','"inLanguage":"es"').replace('"url":"https://schaakacademie.be/"','"url":"https://schaakacademie.be/es/"')
  .replace(/<link rel="manifest"[^>]*>/,'').replace(/url\((['"]?)assets\//g,'url($1../assets/').replace(/(href|src)="assets\//g,'$1="../assets/').replace(/href="beginner\.css"/,'href="../beginner.css"').replace(/href="\.\/site-info\.css"/g,'href="../site-info.css"')
  .replace('aria-label="Hoofdnavigatie"','aria-label="Navegación principal"').replace('data-nav="account">Aanmelden<','data-nav="account">Entrar<')
  .replace('Leer gratis schaken met De Ridder</h1>','Aprende ajedrez gratis con Don Quijote</h1>').replace('Leer schaken in het Nederlands. Speel op je eigen niveau, oefen tactiek en ontdek stap voor stap hoe je beter wordt.','Juega a tu nivel, practica y descubre paso a paso cómo mejorar.')
  .replace('./leren-schaken.html','./aprende/').replace('Lees de schaakregels voor beginners','Lee las reglas del ajedrez para principiantes')
  .replace('./over.html','./about.html').replace('Over deze site','Sobre esta página')
  .replace('<a href="./uitleg/">Schaakregels</a>','<a href="./aprende/">Reglas del ajedrez</a>').replace('./privacy.html">Privacy<','./privacy.html">Privacidad<').replace('info@schaakacademie.be">Contact<','info@schaakacademie.be">Contacto<');
 top=top.replace('content="Schaakacademie.be"','content="Chesselot"').replace('"name":"Schaakacademie.be"','"name":"Chesselot"').replace('content="Schaakacademie"','content="Chesselot"')
  .replace('src="../assets/schaakacademie-wapen.webp" width="1000" height="131" alt="schaakacademie.be"','src="../assets/chesselot-logo.webp" width="760" height="180" alt="Chesselot"')
  .replace('</head>','<style id="chesselot-es">'+fs.readFileSync(R+'vertaling/chesselot-es.css','utf8')+startStijl('es',9,fs.readFileSync(R+'vertaling/chesselot-es.css','utf8'))+hofStijl({kasteel:'molinos',H:9})+'</style>\n</head>');
 s=s.replace('<p class="diploma-small">schaakacademie.be</p>','<p class="diploma-small">Chesselot</p>');
 const h2='sha256-'+crypto.createHash('sha256').update(s).digest('base64');top=top.replace(hash,h2);
 fs.writeFileSync(R+'es/index.html',top+'<script type="module">'+s+'</script>'+end);
}
/* Nachtblauw wordt Spaans wijnrood; goud, bord en stukken blijven. */
function recolor(css){return css.replace(/#([0-9a-f]{6}|[0-9a-f]{3})([0-9a-f]{2})?\b/gi,(all,h,al='')=>{
 if(h.length===3)h=[...h].map(x=>x+x).join('');const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(d<.02)return all;
 const sat=d/(1-Math.abs(2*l-1)),hue=60*(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4);if(hue<150||hue>260||(l>.45&&l<.68&&sat>.45))return all;
 const H=l<.5?9:14,S=Math.min(1,l<.5?sat*1.05:sat*.7),L=l<.5?l*1.02:l,c=(1-Math.abs(2*L-1))*S,x=c*(1-Math.abs(H/60%2-1)),m=L-c/2,v=[c,0,x].map(z=>Math.round((z+m)*255).toString(16).padStart(2,'0')).join('');return '#'+v+al})}
build();
/* ZELFSTANDIG: /en gebruikt niets buiten zijn eigen map, zodat ze zo in een eigen repository (chesselot.com) past. */
{const E=R+'es/',NLS='https://schaakacademie.be/';fs.rmSync(E+'assets',{recursive:true,force:true});fs.rmSync(E+'vendor',{recursive:true,force:true});
 fs.cpSync(R+'assets',E+'assets',{recursive:true,filter:f=>!/schaakacademie-(?!schild)|pion\.webp|ridder-logo|ridder-icon\.png/.test(f)});fs.cpSync(R+'vendor',E+'vendor',{recursive:true});fs.copyFileSync(R+'vertaling/hi-assets/paleis.svg',E+'assets/mahal.svg');
 fs.rmSync(E+'assets/chesselot-kasteel.svg',{force:true});fs.cpSync(R+'vertaling/es-assets',E+'assets',{recursive:true});
 for(const f of ['about.html','privacy.html'])fs.copyFileSync(R+'vertaling/es-paginas/'+f,E+f);
 /* Het nieuws wordt elke dag buiten deze bouw bijgewerkt: een bestaand bestand blijft staan. */
 if(!fs.existsSync(E+'news.json'))fs.copyFileSync(R+'vertaling/es-paginas/news.json',E+'news.json');
 for(const f of ['config.mjs','lesspellen.mjs','beginner.css','site-info.css'])fs.copyFileSync(R+f,E+f);
 const own=t=>t.replace(/\.\.\/(assets|vendor)\//g,'./$1/').replace(/\.\.\/(config\.mjs|engine\.mjs|lesspellen\.mjs|beginner\.css|site-info\.css)/g,'./$1').replace(/\.\.\/(statistieken|wachtwoord)\.html/g,NLS+'$1.html').replace(/href="\.\.\/"/g,'href="'+NLS+'"');
 for(const f of fs.readdirSync(E))if(/\.(html|mjs)$/.test(f)&&f!=='index.html')fs.writeFileSync(E+f,own(fs.readFileSync(E+f,'utf8')));
 fs.writeFileSync(E+'cloud.mjs',fs.readFileSync(E+'cloud.mjs','utf8').replace(/import \{mergeRun\} from '[^']*';/,'const mergeRun=a=>a;'));
 let h=own(fs.readFileSync(E+'index.html','utf8'));const js=/<script type="module">([\s\S]*?)<\/script>/.exec(h)[1];h=h.replace(/'sha256-[^']+'/,"'sha256-"+crypto.createHash('sha256').update(js).digest('base64')+"'");
 h=h.replace(/https:\/\/schaakacademie\.be\/assets\/schaakacademie-domain-logo\.webp/g,NLS+'es/assets/chesselot-logo.webp').replace(/<link rel="apple-touch-icon"[^>]*>/,'<link rel="apple-touch-icon" sizes="180x180" href="./assets/pwa-icon-180.png">').replace('content="Schaakacademie"','content="Chesselot"').replace(/<script defer src="\/pwa-install\.js"><\/script>/,'');
 h=h.replace(/<style(?![^>]*chesselot)[^>]*>[\s\S]*?<\/style>/g,recolor).replace(/theme-color" content="[^"]*"/,'theme-color" content="#3a1512"');for(const f of ['beginner.css','site-info.css'])fs.writeFileSync(E+f,recolor(fs.readFileSync(E+f,'utf8')));
 fs.writeFileSync(E+'index.html',h)}
console.log('Klaar.',missing.size,'teksten zonder vertaling');for(const [k,a] of missing)console.log('  -',a,JSON.stringify(k));

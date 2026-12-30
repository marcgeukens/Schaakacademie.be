/* Bouwt een taaleditie van Chesselot uit de Nederlandse bronbestanden: /fr, /de, /pt, /tr, /ar, …
   Gebruik: npm i --no-save acorn acorn-walk && node vertaling/build-taal.mjs fr
   Per taal: nl-XX.json (teksten), taal-XX.json (site, losse woorden, taalregels en samengestelde zinnen; nummers = plaats in hi-zinnen.mjs), chesselot-XX.css, XX-assets en XX-paginas. ω² of §² = tweede stuk of veld. */
import {VERVALLEN} from './vervallen.mjs';import fs from 'node:fs';import {eigenLetter} from './start.mjs';import {hofLijst,hofStijl,hofWoorden} from './hof.mjs';import {startLijst,startWoorden,startStijl,SPELLETJES} from './start.mjs';import crypto from 'node:crypto';import {segs,literals,tplP,sent} from './seg.mjs';import {zetTaal,dagLinks,mahalTalen} from './talen.mjs';import {P1,P2} from './hi-zinnen.mjs';
const L=process.argv[2],conf=new URL('taal-'+L+'.json',import.meta.url);if(!L||!fs.existsSync(conf))throw Error('onbekende taal');const T=JSON.parse(fs.readFileSync(conf,'utf8')),Z=T.zinnen;
/* Een los woord in een vertaalde zin mag niet nog eens als Nederlands woord vertaald worden (Frans 'en' is geen Nederlands 'en'): U+E000 houdt het vast. */
const vast=t=>t.replace(new RegExp("(['`}]\\s?)("+['van','en','de','op','een','was','bij','kan','ze','mijn','zet','zijn','aan','het','hij','uit','wit'].join('|')+")(?=\\s?['`$])",'g'),'$1\uE000$2');
const rij=(P,n)=>P.map((x,i)=>Z[n+i]===undefined?null:[x[0],vast(Z[n+i])]).filter(Boolean);
const R=new URL('../',import.meta.url).pathname,D=JSON.parse(fs.readFileSync(R+'vertaling/nl-'+L+'.json','utf8')),missing=new Map();
const EN=T.stukken,FIX=T.fix,esFix=new Function(FIX+'return esFix')();
const cap=t=>t[0].toUpperCase()+t.slice(1),piece=p=>p[0]<'a'?cap(EN[p.toLowerCase()]):EN[p];
const sentence=u=>{ // één zin of tekstdeel zonder spaties rond
 let m;
 if(m=/^Een mogelijk vervolg: (.*)$/.exec(u))return T.vervolg+m[1].replace(/\b(pion|paard|loper|toren|dame|koning)\b/g,x=>EN[x]);
 if(m=/^Zo win je (\d+) punten aan materiaal\.$/.exec(u))return T.winst.replace('N',m[1]);
 const [k,q,p]=tplP(u);if(D[k]===undefined&&q.length&&p.length&&!/[a-zà-ÿ]{2,}/i.test(k))D[k]=k;if(D[k]===undefined)return null;
 let qi=0,pi=0;return D[k]==='∅'?'':esFix(D[k].replace(/§([¹²³⁴⁵⁶]?)/g,(_,n)=>q[n?'¹²³⁴⁵⁶'.indexOf(n):qi++]).replace(/([ωΩ])([1-9]?)(?!\d)/g,(_,c,n)=>{const x=p[n?n-1:pi++];return c==='Ω'?cap(EN[x.toLowerCase()]):EN[x.toLowerCase()]}));
};
const around=(t,f)=>{const a=/^\s*/.exec(t)[0],b=/\s*$/.exec(t.slice(a.length))[0],u=t.slice(a.length,t.length-b.length);if(!u)return t;const r=f(u);if(r===null)return null;return (r===''||/^[.,;:!?؛،؟»\u3000-\u9fff\uff00-\uffef“（]/.test(r)?'':a)+r+(r===''||/[\u3000-\u9fff\uff00-\uffef”）]$/.test(r)?'':b)};
/* Losse woorden: enkel op plaatsen waar het echt om tekst gaat. */
const WORD={...EN,...T.woorden};
const KEY=/(\bid:|lesson\(|game\(|puzzles\(|recap\(|\[true,|\[false,|opening:|bot:|:\[|img|"kind":|"mod":)\s*$/;
function tr(l,s,data){
 const parts=segs(l.v);let out='',i=0,ch=false;
 for(const [a,b] of parts){const t=l.v.slice(a,b),u=t.trim();let r=null;out+=l.v.slice(i,a);i=b;
  if(u&&!/\s/.test(u)&&u in WORD&&!data){
   const before=s.slice(Math.max(0,l.a-46),l.a),after=s.slice(l.b,l.b+30);
   if(!(KEY.test(before)&&l.v===u)){
    let w=WORD[u];
    if(u==='zijn'&&/\]\):$/.test(before)&&T.zijnMeervoud)w=T.zijnMeervoud;
    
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
const coachEN='function coachTalk(d,text){return esFix(text)}\n';
const head=(t,d,url,nl)=>({t,d,url,nl});
function build(){
 fs.mkdirSync(R+L,{recursive:true});
 for(const f of ['beginners.mjs','openings.mjs','ridders.mjs','cloud.mjs','stockfish-client.mjs']){
  let s=fs.readFileSync(R+f,'utf8');s=s.replace(/\/\*LIAM\*\/[\s\S]*?\/\*LIAM-EINDE\*\/\n?/g,'');
  if(f==='beginners.mjs')s=patch(s,SPELLETJES,f);
  if(f==='beginners.mjs')s=patch(s,[["const esc=s=>String(s??'')",FIX+"\nconst esc=s=>esFix(s??'')"],["'assets/bots/","'../assets/bots/"],['"assets/bots/','"../assets/bots/']].filter(([a])=>s.includes(a)),f);
  s=code(s).replace(/(from\s*')\.\/((?:config|engine|lesspellen)\.mjs)/g,'$1../$2').replace("new URL('./vendor/","new URL('../vendor/");
  fs.writeFileSync(R+L+'/'+f,'// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-'+L+'.json aan.\n'+s);
 }
 let h=fs.readFileSync(R+'vertaling/bron.html','utf8');h=h.replace(/\/\*LIAM\*\/[\s\S]*?\/\*LIAM-EINDE\*\/\n?/g,'');const m=/<script type="module">([\s\S]*?)<\/script>/.exec(h);let s=m[1];
 const a=s.indexOf('function coachTalk(d,text){'),b=s.indexOf('function coachTalkAll(',a);
 s=patch(s,[
  ...startLijst(L),...hofLijst(L,undefined,true),
  ...rij(P1,'A'),...rij(P2,'B'),...(T.kleur?[["side=c=>c==='w'?'Wit':'Zwart'","side=c=>c==='w'?'"+T.kleur[0]+"':'"+T.kleur[1]+"'"],["colorName=c=>c==='w'?'Wit':'Zwart'","colorName=c=>c==='w'?'"+T.kleur[0]+"':'"+T.kleur[1]+"'"],["side=d.human==='w'?'Zwart':'Wit'","side=d.human==='w'?'"+T.kleur[1]+"':'"+T.kleur[0]+"'"]]:[]),
  [/\/\^nl\[-_\]BE\/i/g,T.stem],[/\/\^nl\/i/g,T.stem],["esc=s=>String(s).replace(","esc=s=>esFix(s).replace("],[/^/,FIX+'\n'],  //["if(piece==='N')text=text.replace(/\\b([Dd])e paard/g,(_,c)=>c==='D'?'Het paard':'het paard').replace(/\\b([Dd])ie paard/g,'$1at paard').replace(/\\b(trouw|klein|onbewaakt|echt)e paard/g,'$1 paard');",""],
  ["'assets/bots/'","'../assets/bots/'"]
 ].filter(([x])=>true),'index.html');
 const a2=s.indexOf('function coachTalk(d,text){'),b2=s.indexOf('function coachTalkAll(',a2);s=s.slice(0,a2)+'/*COACH*/'+s.slice(b2);
 s=code(s).replace(/\uE000/g,'').replace('/*COACH*/',()=>coachEN);
 s=hofWoorden(startWoorden(s,L,D),L);
 if(T.punt)s=s.replace("esc(bot.title)+'.</strong>","esc(bot.title)+'"+T.punt+"</strong>").replace("turn+'. '+","turn+'"+T.punt+" '+").replace("esc(progress)+'.</p>","esc(progress)+'"+T.punt+"</p>").replace("d.hintMove)+'. '","d.hintMove)+'"+T.punt+" '");
 s=s.replace(/(src=\\?"|src="|url\()assets\//g,'$1../assets/').replace(/\.\/vendor\/stockfish\/NOTICE/g,'../vendor/stockfish/NOTICE').replace(/\.\/leren-schaken\.html/g,'./'+T.map+'/').replace(/\.\/statistieken\.html/g,'../statistieken.html').replace(/\.\/wachtwoord\.html/g,'../wachtwoord.html');
 /* Knipoog voor bezoekers uit India: het paleis van Chess Mahal. */
 if(T.hindi){const w="+(isKnight()?homeKnightHTML():homeBotsHTML())+'</div>'";if(!s.includes(w))throw Error('startpagina');s=s.replace(w,()=>w.slice(0,-7)+`<a class="mahal-link" href="https://chessmahal.com/hi/" hreflang="hi"><span lang="hi"><strong>भारत से हो?</strong><span>शतरंज महल में तुम्हारा स्वागत है!</span></span><small>Chess Mahal · ${T.hindi}</small></a></div>'`)}
 s=dagLinks(s,L);
 const hash='sha256-'+crypto.createHash('sha256').update(s).digest('base64');
 h=zetTaal(h,L);{const m2=/<script type="module">([\s\S]*?)<\/script>/.exec(h);m.index=m2.index}
 let top=h.slice(0,m.index),end=h.slice(m.index+m[0].length);top=dagLinks(top,L);end=dagLinks(end,L);
 top=top.replace(/'sha256-[^']+'/,"'"+hash+"'").replace('<html lang="nl">','<html lang="'+T.lang+'"'+(T.dir?' dir="'+T.dir+'"':'')+'>')
  .replace(/Gratis leren schaken in het Nederlands \| Schaakacademie\.be/g,T.titel)
  .replace(/Leer gratis schaken in het Nederlands\. Ontdek interactieve lessen voor beginners en kinderen, oefen schaaktactiek en speel tegen je schaakcoach De Ridder\./g,T.desc)
  .replace('<link rel="canonical" href="https://schaakacademie.be/">','<link rel="canonical" href="https://schaakacademie.be/'+L+'/">')
  .replace('content="https://schaakacademie.be/"','content="https://schaakacademie.be/'+L+'/"').replace('content="nl_BE"','content="'+T.locale+'"').replace('"inLanguage":"nl"','"inLanguage":"'+T.lang+'"').replace('"url":"https://schaakacademie.be/"','"url":"https://schaakacademie.be/'+L+'/"')
  .replace(/<link rel="manifest"[^>]*>/,'').replace(/url\((['"]?)assets\//g,'url($1../assets/').replace(/(href|src)="assets\//g,'$1="../assets/').replace(/href="beginner\.css"/,'href="../beginner.css"').replace(/href="\.\/site-info\.css"/g,'href="../site-info.css"')
  .replace('aria-label="Hoofdnavigatie"','aria-label="'+T.nav+'"').replace('data-nav="account">Aanmelden<','data-nav="account">'+T.login+'<')
  .replace('Leer gratis schaken met De Ridder</h1>',T.h1+'</h1>').replace('Leer schaken in het Nederlands. Speel op je eigen niveau, oefen tactiek en ontdek stap voor stap hoe je beter wordt.',T.sub)
  .replace('./leren-schaken.html','./'+T.map+'/').replace('Lees de schaakregels voor beginners',T.regelslink)
  .replace('./over.html','./about.html').replace('Over deze site',T.over)
  .replace('<a href="./uitleg/">Schaakregels</a>','<a href="./'+T.map+'/">'+T.regels+'</a>').replace('./privacy.html">Privacy<','./privacy.html">'+T.privacy+'<').replace('info@schaakacademie.be">Contact<','info@schaakacademie.be">'+T.contact+'<');
 top=top.replace('content="Schaakacademie.be"','content="Chesselot"').replace('"name":"Schaakacademie.be"','"name":"Chesselot"').replace('content="Schaakacademie"','content="Chesselot"')
  .replace('src="../assets/schaakacademie-wapen.webp" width="1000" height="131" alt="schaakacademie.be"','src="../assets/chesselot-logo.webp" width="760" height="180" alt="Chesselot"')
  .replace('</head>','<style id="chesselot-taal">'+fs.readFileSync(R+'vertaling/chesselot-'+L+'.css','utf8')+startStijl(L,T.H[0],fs.readFileSync(R+'vertaling/chesselot-'+L+'.css','utf8'))+hofStijl({kasteel:L==='fr'?'loire':'kust',H:T.H[0],letter:eigenLetter(L,fs.readFileSync(R+'vertaling/chesselot-'+L+'.css','utf8'))})+'</style>\n</head>');
 s=s.replace('<p class="diploma-small">schaakacademie.be</p>','<p class="diploma-small">Chesselot</p>');
 const h2='sha256-'+crypto.createHash('sha256').update(s).digest('base64');top=top.replace(hash,h2);
 fs.writeFileSync(R+L+'/index.html',top+'<script type="module">'+s+'</script>'+end);
}
/* Nachtblauw krijgt de kleur van de taal; goud, bord en stukken blijven. */
function recolor(css){return css.replace(/#([0-9a-f]{6}|[0-9a-f]{3})([0-9a-f]{2})?\b/gi,(all,h,al='')=>{
 if(h.length===3)h=[...h].map(x=>x+x).join('');const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(d<.02)return all;
 const sat=d/(1-Math.abs(2*l-1)),hue=60*(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4);if(hue<150||hue>260||(l>.45&&l<.68&&sat>.45))return all;
 const H=l<.5?T.H[0]:T.H[1],S=Math.min(1,l<.5?sat*1.05:sat*.7),Li=l<.5?l*1.02:l,k=n=>{const q=(n+H/30)%12;return Math.round((Li-S*Math.min(Li,1-Li)*Math.max(-1,Math.min(q-3,9-q,1)))*255).toString(16).padStart(2,'0')},v=k(0)+k(8)+k(4);return '#'+v+al})}
build();
/* ZELFSTANDIG: /en gebruikt niets buiten zijn eigen map, zodat ze zo in een eigen repository (chesselot.com) past. */
{const E=R+L+'/',NLS='https://schaakacademie.be/';fs.rmSync(E+'assets',{recursive:true,force:true});fs.rmSync(E+'vendor',{recursive:true,force:true});
 fs.cpSync(R+'assets',E+'assets',{recursive:true,filter:f=>!/schaakacademie-(?!schild)|pion\.webp|ridder-logo|ridder-icon\.png/.test(f)});fs.cpSync(R+'vendor',E+'vendor',{recursive:true});fs.copyFileSync(R+'vertaling/hi-assets/paleis.svg',E+'assets/mahal.svg');
 fs.rmSync(E+'assets/chesselot-kasteel.svg',{force:true});fs.cpSync(R+'vertaling/'+L+'-assets',E+'assets',{recursive:true});
 for(const f of ['about.html','privacy.html'])fs.copyFileSync(R+'vertaling/'+L+'-paginas/'+f,E+f);
 /* Het nieuws wordt elke dag buiten deze bouw bijgewerkt: een bestaand bestand blijft staan. */
 if(!fs.existsSync(E+'news.json'))fs.copyFileSync(R+'vertaling/'+L+'-paginas/news.json',E+'news.json');
 for(const f of ['config.mjs','lesspellen.mjs','beginner.css','site-info.css'])fs.copyFileSync(R+f,E+f);
 const own=t=>t.replace(/\.\.\/(assets|vendor)\//g,'./$1/').replace(/\.\.\/(config\.mjs|engine\.mjs|lesspellen\.mjs|beginner\.css|site-info\.css)/g,'./$1').replace(/\.\.\/(statistieken|wachtwoord)\.html/g,NLS+'$1.html').replace(/href="\.\.\/"/g,'href="'+NLS+'"');
 for(const f of fs.readdirSync(E))if(/\.(html|mjs)$/.test(f)&&f!=='index.html')fs.writeFileSync(E+f,own(fs.readFileSync(E+f,'utf8')));
 fs.writeFileSync(E+'cloud.mjs',fs.readFileSync(E+'cloud.mjs','utf8').replace(/import \{mergeRun\} from '[^']*';/,'const mergeRun=a=>a;'));
 let h=own(fs.readFileSync(E+'index.html','utf8'));const js=/<script type="module">([\s\S]*?)<\/script>/.exec(h)[1];h=h.replace(/'sha256-[^']+'/,"'sha256-"+crypto.createHash('sha256').update(js).digest('base64')+"'");
 h=h.replace(/https:\/\/schaakacademie\.be\/assets\/schaakacademie-domain-logo\.webp/g,NLS+L+'/assets/chesselot-logo.webp').replace(/<link rel="apple-touch-icon"[^>]*>/,'<link rel="apple-touch-icon" sizes="180x180" href="./assets/pwa-icon-180.png">').replace('content="Schaakacademie"','content="Chesselot"').replace(/<script defer src="\/pwa-install\.js"><\/script>/,'');
 h=h.replace(/<style(?![^>]*chesselot)[^>]*>[\s\S]*?<\/style>/g,recolor).replace(/theme-color" content="[^"]*"/,'theme-color" content="'+T.theme+'"');for(const f of ['beginner.css','site-info.css'])fs.writeFileSync(E+f,recolor(fs.readFileSync(E+f,'utf8')));
 /* Van rechts naar links (Arabisch): stijlen spiegelen, het bord zelf blijft gewoon. */
 if(T.dir==='rtl'){const spiegel=(await import('rtlcss')).default,om=c=>spiegel.process(c.replace(/(^|[{}])(\s*)([^{}@]*\.(?:coord|square|piece|board-arrows|preview|rank|file)(?![\w-])[^{}]*)(?=\{)/g,(_,a,b,sel)=>a+b+'/*rtl:ignore*/'+sel));
  h=h.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g,(_,a,b,c)=>a+om(b)+c).replace(/px;padding-left:'\+x\(k\)/g,"px;padding-right:'+x(k)");for(const f of ['beginner.css','site-info.css'])fs.writeFileSync(E+f,om(fs.readFileSync(E+f,'utf8')));
  {const oud="(color(p)==='w'?'الأبيض ':'الأسود ')+names[type(p)]";if(T.lang==='ar'){if(!h.includes(oud))throw Error('stuktitel');h=h.replace(oud,()=>"names[type(p)]+' '+(color(p)==='w'?(type(p)==='R'?'بيضاء':'أبيض'):(type(p)==='R'?'سوداء':'أسود'))")}}
  const j3=/<script type="module">([\s\S]*?)<\/script>/.exec(h)[1];h=h.replace(/'sha256-[^']+'/,"'sha256-"+crypto.createHash('sha256').update(j3).digest('base64')+"'")}
 /* Editie onder een ander merk, bijvoorbeeld Chess Mahal voor de Indiase talen. */
 if(T.merk){const M=T.merk;h=h.replace(/<body[^>]*>/,x=>x+mahalTalen(L)).replace('<style id="chesselot-taal">',()=>'<style id="chesselot-taal">'+fs.readFileSync(R+'vertaling/mahal-talen.css','utf8'));h=h.replace(/chesselot-logo\.webp" width="760" height="180"/g,M.logo+'" width="'+M.w+'" height="'+M.h+'"').replace(/chesselot-logo\.webp/g,M.logo).replace(/\bChesselot\b/g,M.naam);const j2=/<script type="module">([\s\S]*?)<\/script>/.exec(h)[1];h=h.replace(/'sha256-[^']+'/,"'sha256-"+crypto.createHash('sha256').update(j2).digest('base64')+"'")}
 fs.writeFileSync(E+'index.html',h)}
console.log('Klaar.',missing.size,'teksten zonder vertaling');const nlBron=['vertaling/bron.html','beginners.mjs','openings.mjs','ridders.mjs','cloud.mjs','stockfish-client.mjs'].map(f=>fs.readFileSync(R+f,'utf8').replace(/\\'/g,"'")).join('');for(const k of [...missing.keys()])if(!nlBron.includes(k))missing.delete(k);console.log('waarvan Nederlands:',missing.size);for(const [k,a] of missing)console.log('  -',a,JSON.stringify(k));

/* Bouwt Chess Mahal (Hindi) in /hi. De map is volledig zelfstandig: kopieer ze naar een eigen repository om ze op chessmahal.com te zetten.
   Gebruik: npm i --no-save acorn acorn-walk && node vertaling/build-hi.mjs   (teksten: nl-hi.json, regels: hi-zinnen.mjs, stijl: chessmahal.css, tekeningen: hi-assets/) */
import {VERVALLEN} from './vervallen.mjs';import fs from 'node:fs';import {hofLijst,hofStijl,hofWoorden} from './hof.mjs';import crypto from 'node:crypto';import {segs,literals,tplP,sent} from './seg.mjs';import {koppen,dagLinks,menu,mahalTalen} from './talen.mjs';import {P1,P2,HOME,KERMIS} from './hi-zinnen.mjs';
/* Zet dit op https://chessmahal.com/ zodra het domein naar de site wijst. */
const BASE='https://schaakacademie.be/hi/';
const R=new URL('../',import.meta.url).pathname,O=R+'hi/',N=t=>t.normalize('NFC'),missing=new Map(),glue=new Map();
const D=Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(R+'vertaling/nl-hi.json','utf8'))).map(([k,v])=>[k,N(v)]));
const PC={pion:'प्यादा',paard:'घोड़ा',loper:'ऊँट',toren:'हाथी',dame:'वज़ीर',koning:'राजा'};for(const k in PC)PC[k]=N(PC[k]);
const FIX="const hiFix=t=>String(t).replace(/"+N('(प्याद|घोड़|काल)ा(?= (?:ने|को|से|का|के|की|पर|में|तक|वाले)(?:[ ,।?!]|$))')+"/g,'$1"+'े'+"').replace(/([a-h][1-8])\\.(?=\\s|$)/g,'$1।');",hiFix=new Function(FIX+'return hiFix')();
const sentence=u=>{let m;
 if(m=/^Een mogelijk vervolg: (.*)$/.exec(u))return N('आगे की चालें: ')+m[1].replace(/\b(pion|paard|loper|toren|dame|koning)\b/g,x=>PC[x]);
 if(m=/^Zo win je (\d+) punten aan materiaal\.$/.exec(u))return N('इससे '+m[1]+' अंक मिलते हैं।');
 const [k,q,p]=tplP(u);if(D[k]===undefined&&q.length&&p.length&&!/[a-zà-ÿ]{2,}/i.test(k))D[k]=k;if(D[k]===undefined)return null;
 let qi=0,pi=0;return D[k]==='∅'?'':hiFix(D[k].replace(/§/g,()=>q[qi++]).replace(/([ωΩ])(\d?)/g,(_,c,n)=>PC[(p[n?n-1:pi++]||p[0]).toLowerCase()]));
};
const around=(t,f)=>{const a=/^\s*/.exec(t)[0],b=/\s*$/.exec(t.slice(a.length))[0],u=t.slice(a.length,t.length-b.length);if(!u)return t;const r=f(u);if(r===null)return null;return (r===''||/^[।.,;:!?]/.test(r)?'':a)+r+(r===''?'':b)};
const WORD={...PC,'E-mailadres':'ईमेल पता',pogingen:'कोशिशें',van:'/',opgelost:'हल',voortgang:'प्रगति',zet:'चाल',zetten:'चालें',punt:'अंक',punten:'अंक',en:'और',mijn:'मेरा',wit:'सफ़ेद',zwart:'काला',schaakmat:'शह और मात',stelling:'स्थिति',stellingen:'स्थितियाँ',stappen:'क़दम',juist:'सही',lessen:'पाठ',behaald:'पूरे',verslagen:'को हराया',vergissingen:'चूक',witte:'सफ़ेद',zwarte:'काला',ster:'तारा',leeg:'ख़ाली',kroontjes:'ताज',levens:'पतंगें',zelfstandig:'अपने दम पर',paardvork:'घोड़े का फोर्क',bekeken:'देखे',diepte:'गहराई',zijn:'का',haar:'का'};
const KEY=/(\bid:|lesson\(|game\(|puzzles\(|recap\(|\[true,|\[false,|opening:|bot:|:\[|img|"kind":|"mod":)\s*$/;
const GL=new Set(['de','het','een','op','aan','uit','kan','valt','slaat','naar','hij','ze','was','waren','wint','mogelijk','bij','ontwikkelt','legale','of','om','is','met']);
function tr(l,s,data){
 const parts=segs(l.v);let out='',i=0,ch=false;
 for(const [a,b] of parts){const t=l.v.slice(a,b),u=t.trim();let r=null;out+=l.v.slice(i,a);i=b;
  if(/[\u0900-\u097f]/.test(t)){out+=t;continue}
  if(u&&!/\s/.test(u)&&!data){const before=s.slice(Math.max(0,l.a-46),l.a);
   if(u in WORD&&!(KEY.test(before)&&l.v===u))r=around(t,()=>N(WORD[u]));
   else if(GL.has(u)&&!KEY.test(before))glue.set(u+' @ '+s.slice(Math.max(0,l.a-60),l.b+40).replace(/\n/g,' '),1)}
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
function patch(s,list,f){const bad=[];for(const [a,b] of list){const n=typeof a==='string'?s.split(a).length-1:(s.match(a)||[]).length;if(!n){if(VERVALLEN.has(String(a)))continue;bad.push(String(a));continue}s=typeof a==='string'?s.split(a).join(N(b)):s.replace(a,N(b))}if(bad.length)throw Error(f+' niet gevonden:\n'+bad.join('\n;;\n'));return s}
/* Nachtblauw wordt aubergine en paars; goud, bord en stukken blijven. */
function recolor(css){return css.replace(/#([0-9a-f]{6}|[0-9a-f]{3})([0-9a-f]{2})?\b/gi,(all,h,al='')=>{
 if(h.length===3)h=[...h].map(x=>x+x).join('');const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(d<.02)return all;
 const sat=d/(1-Math.abs(2*l-1)),hue=60*(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4);if(hue<150||hue>260||(l>.45&&l<.68&&sat>.45))return all;
 const H=l<.5?318:330,S=Math.min(1,l<.5?sat*1.12:sat*.7),L=l<.5?l*1.02:l,c=(1-Math.abs(2*L-1))*S,x=c*(1-Math.abs(H/60%2-1)),m=L-c/2,v=[c,0,x].map(z=>Math.round((z+m)*255).toString(16).padStart(2,'0')).join('');return '#'+v+al})}
/* Het nieuws wordt elke dag buiten deze bouw bijgewerkt: een bestaand bestand blijft staan. */
const nieuws=fs.existsSync(O+'news.json')?fs.readFileSync(O+'news.json','utf8'):null;
fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'assets/fonts',{recursive:true});
const css=s=>recolor(s).replace(/Almendra/g,'Yatra One').replace(/almendra-700\.woff2/g,'yatra-one-latin.woff2');
for(const f of ['pwa-icon-180.png','pwa-icon-192.png','pwa-icon-512.png','pwa-icon-maskable-512.png','schaakkentekens.webp'])fs.copyFileSync(R+'assets/'+f,O+'assets/'+f);
fs.cpSync(R+'assets/bots',O+'assets/bots',{recursive:true});fs.cpSync(R+'vertaling/hi-assets',O+'assets',{recursive:true});fs.cpSync(R+'vendor',O+'vendor',{recursive:true});
fs.copyFileSync(R+'lesspellen.mjs',O+'lesspellen.mjs');fs.writeFileSync(O+'beginner.css',css(fs.readFileSync(R+'beginner.css','utf8')));fs.writeFileSync(O+'site-info.css',css(fs.readFileSync(R+'site-info.css','utf8')));
for(const f of ['manifest.webmanifest','news.json','about.html','privacy.html'])fs.writeFileSync(O+f,N(fs.readFileSync(R+'vertaling/hi-paginas/'+f,'utf8')));
if(nieuws)fs.writeFileSync(O+'news.json',nieuws);
/* Zelfde account als op de andere sites: de aanmeldcode komt uit de Engelse editie (bouw die dus eerst). */
for(const f of ['cloud.mjs','config.mjs'])fs.copyFileSync(R+'en/'+f,O+f);
const KEYS=[[/marc-schaakacademie-v1/g,'chessmahal-v1']];
for(const f of ['beginners.mjs','openings.mjs','ridders.mjs','stockfish-client.mjs']){let s=fs.readFileSync(R+f,'utf8');s=s.replace(/\/\*LIAM\*\/[\s\S]*?\/\*LIAM-EINDE\*\/\n?/g,'');for(const [a,b] of KEYS)s=s.replace(a,b);
 if(f==='beginners.mjs')s=patch(s,[["const esc=s=>String(s??'')",FIX+"\nconst esc=s=>hiFix(s??'')"],...KERMIS],f);
 fs.writeFileSync(O+f,code(s))}
let h=fs.readFileSync(R+'vertaling/bron.html','utf8');h=h.replace(/\/\*LIAM\*\/[\s\S]*?\/\*LIAM-EINDE\*\/\n?/g,'');const m=/<script type="module">([\s\S]*?)<\/script>/.exec(h);let s=m[1];for(const [a,b] of KEYS)s=s.replace(a,b);
const a=s.indexOf('function coachTalk(d,text){'),b=s.indexOf('function coachTalkAll(',a);s=s.slice(0,a)+'function coachTalk(d,text){return text}\n'+s.slice(b);
s=patch(s,[["esc=s=>String(s).replace(",'esc=s=>hiFix(s).replace('],[/^/,FIX+'\n'],...P1,...P2,...HOME,...hofLijst('hi',undefined,true),[/(const pieceShapes=\{[\s\S]*?\n\};)/,'$1\n/* Indische stukken: de toren heet er olifant en de loper kameel. */\nconst classicShapes={...pieceShapes},indianShapes='+fs.readFileSync(R+'vertaling/hi-stukken.json','utf8').replace(/\$/g,'$$$$')+';let indianSet=false;try{indianSet=localStorage.getItem("chessmahal-mohre")==="1"}catch{}\nfunction setPieces(on){indianSet=on;Object.assign(pieceShapes,on?indianShapes:classicShapes);try{localStorage.setItem("chessmahal-mohre",on?"1":"0")}catch{}}\nObject.assign(pieceShapes,indianSet?indianShapes:classicShapes);']],'index.html');
s=hofWoorden(code(s),'hi').replace(/\.\/leren-schaken\.html/g,'./seekho/');
s=s.replace('<p class="diploma-small">schaakacademie.be</p>','<p class="diploma-small">Chess Mahal</p>');
/* Wachtwoord en statistieken staan alleen op de bronsite; het schildje op de oorkonde is dat van Chess Mahal. */
s=s.replace(/\.\/(statistieken|wachtwoord)\.html/g,'https://schaakacademie.be/$1.html').replace(/assets\/schaakacademie-schild\.svg/g,'assets/icoon-mahal.png');
s=s.replace("esc(bot.title)+'.</strong> ","esc(bot.title)+'।</strong> ").replace("turn+'. '+","turn+'। '+").replace("esc(progress)+'.</p>","esc(progress)+'।</p>");s=dagLinks(s,'hi');const hash='sha256-'+crypto.createHash('sha256').update(s).digest('base64'),T=N('Chess Mahal · शतरंज महल | बच्चों के लिए मुफ़्त शतरंज'),DS=N('विक्रम उस्ताद के साथ मुफ़्त में शतरंज सीखो और खेलो। बच्चों के लिए, हिंदी में, बिना खाते के।'),U=BASE;
let top=h.slice(0,m.index);const st=top.indexOf('<style>'),en=top.lastIndexOf('</style>');
const head='<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#3a1230"><meta name="referrer" content="no-referrer">'
 +'<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; connect-src \'self\' https://rrsoralrmfvqnvxsoxie.supabase.co; worker-src \'self\'; script-src \'self\' \'wasm-unsafe-eval\' \''+hash+'\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; object-src \'none\'; base-uri \'none\'; form-action \'none\'">'
 +'<title>'+T+'</title><meta name="description" content="'+DS+'"><link rel="canonical" href="'+U+'">'+koppen()+'<meta property="og:type" content="website"><meta property="og:site_name" content="Chess Mahal"><meta property="og:locale" content="hi_IN"><meta property="og:title" content="'+T+'"><meta property="og:description" content="'+DS+'"><meta property="og:image" content="'+U+'assets/pwa-icon-512.png">'
 +'<link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" sizes="180x180" href="./assets/pwa-icon-180.png"><meta name="apple-mobile-web-app-title" content="Chess Mahal"><link rel="preload" as="font" type="font/woff2" crossorigin href="./assets/fonts/yatra-one-devanagari.woff2"><link rel="icon" type="image/png" sizes="96x96" href="./assets/ridder-icon-blue.png">';
const style=css(top.slice(st+7,en).replace(/<\/style>[\s\S]*?<style[^>]*>/g,'\n'));
top=head+'<style>'+style+'</style><link rel="stylesheet" href="./beginner.css"><link rel="stylesheet" href="./site-info.css"><style id="chessmahal">'+N(fs.readFileSync(R+'vertaling/chessmahal.css','utf8')+hofStijl({kasteel:'paleis',H:316,letter:`'Yatra One',"Noto Sans Devanagari",sans-serif`})+fs.readFileSync(R+'vertaling/mahal-talen.css','utf8'))+'</style></head>'
 +'<body>'+mahalTalen('hi')+N('<div class="layout"><aside class="sidebar"><div class="brand brand-logo"><img src="./assets/chessmahal-logo.webp" width="760" height="162" alt="Chess Mahal" fetchpriority="high"></div>'+menu('hi')+'<nav class="navlinks" id="nav" aria-label="मेन्यू"></nav><div class="sidefoot"><span id="profile-state"></span><button class="ghost" id="identity" data-nav="account">खाता</button></div></aside><main id="main"><section class="club-home"><h1>शतरंज महल: मुफ़्त में शतरंज सीखो</h1><p>'+DS+'</p><p><a href="./seekho/">शतरंज के नियम पढ़ो</a></p></section></main></div>\n<footer class="site-footer"><a href="./seekho/">शतरंज के नियम</a><a href="./seekho/worksheets.html">वर्कशीट</a><a href="./about.html">हमारे बारे में</a><a href="./privacy.html">गोपनीयता</a><a href="mailto:info@schaakacademie.be">संपर्क</a><a id="meld" data-vraag="क्या गड़बड़ हुई?" href="mailto:info@schaakacademie.be">कुछ गड़बड़ है?</a></footer>\n');
fs.writeFileSync(O+'index.html',top+'<script type="module">'+s+'</script></body></html>');
console.log('Klaar.',missing.size,'teksten zonder vertaling');for(const [k,a] of missing)console.log('  -',a,JSON.stringify(k));if(glue.size)console.log('LOSSE WOORDEN',glue.size,'\n'+[...glue.keys()].join('\n'));

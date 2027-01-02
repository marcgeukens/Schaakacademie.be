/* Bouwt de Engelse Chess Mahal voor India in /in (startpagina van chessmahal.com).
   Teksten: nl-en.json met Indiase versies uit en-in.json, figuren uit in-ridders.mjs, schermen uit hi-zinnen.mjs + in-zinnen.mjs, stijl chessmahal.css. */
import fs from 'node:fs';import {hofLijst,hofStijl,hofWoorden} from './hof.mjs';import crypto from 'node:crypto';import {segs,literals,tplP,sent} from './seg.mjs';import {koppen,dagLinks,menu,mahalTalen} from './talen.mjs';import {HOME,KERMIS} from './hi-zinnen.mjs';import {vertaal} from './in-zinnen.mjs';
const BASE='https://schaakacademie.be/in/',R=new URL('../',import.meta.url).pathname,O=R+'in/',missing=new Map();
const D=JSON.parse(fs.readFileSync(R+'vertaling/nl-en.json','utf8')),OVER=JSON.parse(fs.readFileSync(R+'vertaling/en-in.json','utf8')),gebruikt=new Set();
/* Namen van het hof en de bende; daarna de zinnen met een eigen Indiase versie. */
for(const k in D){let v=D[k];if(v in OVER){gebruikt.add(v);v=OVER[v]}
 D[k]=v.replace(/Sir Chesselot/g,'Vikram Ustad').replace(/Chesselot/g,'Chess Mahal').replace(/, Squeak(?=[.:?])/g,', Chunchun').replace(/, Spark(?=[.:?])/g,', Shola').replace(/, Bleep(?=[.:?])/g,', Beep').replace(/\bBleep\b/g,'Beep')}
for(const k in OVER)if(!gebruikt.has(k))console.log('en-in.json past nergens:',k.slice(0,90));
const EN={pion:'pawn',paard:'knight',loper:'bishop',toren:'rook',dame:'queen',koning:'king'};
const cap=t=>t[0].toUpperCase()+t.slice(1),piece=p=>p[0]<'a'?cap(EN[p.toLowerCase()]):EN[p];
const sentence=u=>{ // één zin of tekstdeel zonder spaties rond
 let m;
 if(m=/^Een mogelijk vervolg: (.*)$/.exec(u))return 'One possible line: '+m[1].replace(/\b(pion|paard|loper|toren|dame|koning)\b/g,x=>EN[x]);
 if(m=/^Zo win je (\d+) punten aan materiaal\.$/.exec(u))return 'That wins '+m[1]+' points of material.';
 const [k,q,p]=tplP(u);if(D[k]===undefined&&q.length&&p.length&&!/[a-zà-ÿ]{2,}/i.test(k))D[k]=k;if(D[k]===undefined)return null;
 let qi=0,pi=0;return D[k]==='∅'?'':D[k].replace(/§/g,()=>q[qi++]).replace(/([ωΩ])(\d?)/g,(_,c,n)=>{const x=p[n?n-1:pi++];return c==='Ω'?cap(EN[x.toLowerCase()]):EN[x.toLowerCase()]});
};
const around=(t,f)=>{const a=/^\s*/.exec(t)[0],b=/\s*$/.exec(t.slice(a.length))[0],u=t.slice(a.length,t.length-b.length);if(!u)return t;const r=f(u);if(r===null)return null;return (r===''||/^[.,;:!?]/.test(r)?'':a)+r+(r===''?'':b)};
/* Losse woorden: enkel op plaatsen waar het echt om tekst gaat. */
const WORD={pion:'pawn',paard:'knight',loper:'bishop',toren:'rook',dame:'queen',koning:'king','E-mailadres':'Email address',pogingen:'attempts',van:'of',opgelost:'solved',voortgang:'progress',ontwikkelt:'develops',slaat:'captures',valt:'attacks',kan:'can play',op:'on',een:'a',legale:'legal',zet:'move',zetten:'moves',de:'the',het:'the',punt:'point',punten:'points',naar:'to',en:'and',mogelijk:':',hij:'he',ze:'she',mijn:'my',wit:'White',zwart:'Black',wint:'wins',schaakmat:'checkmate',aan:'',uit:'',was:'was',waren:'were',stelling:'position',stellingen:'positions',stappen:'steps',juist:'correct',lessen:'lessons',behaald:'earned',verslagen:'beaten',bij:'at',vergissingen:'mistakes',witte:'white',zwarte:'black',ster:'star',leeg:'empty',kroontjes:'crowns',levens:'lives',zijn:'his',haar:'her',zelfstandig:'on your own',paardvork:'knight fork',bekeken:'viewed',diepte:'depth'};
const KEY=/(\bid:|lesson\(|game\(|puzzles\(|recap\(|\[true,|\[false,|opening:|bot:|:\[|img|"kind":|"mod":)\s*$/;
function tr(l,s,data){
 const parts=segs(l.v);let out='',i=0,ch=false;
 for(const [a,b] of parts){const t=l.v.slice(a,b),u=t.trim();let r=null;out+=l.v.slice(i,a);i=b;
  if(u&&!/\s/.test(u)&&u in WORD&&!data){
   const before=s.slice(Math.max(0,l.a-46),l.a),after=s.slice(l.b,l.b+30);
   if(!(KEY.test(before)&&l.v===u)){
    let w=WORD[u];
    if(u==='van'&&/article\(piece\)\+$/.test(before))w='from';
    if(u==='zijn'&&/\]\):$/.test(before))w='are';
    if(u==='het'&&l.v==='het')w='it';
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
function patch(s,list,f){for(const [a,b] of list){const n=typeof a==='string'?s.split(a).length-1:(s.match(a)||[]).length;if(!n)throw Error(f+': niet gevonden: '+a);s=typeof a==='string'?s.split(a).join(b):s.replace(a,b)}return s}
const coachEN=`function coachTalk(d,text){
 const bot=botOf(d);if(!bot||!text)return text;
 const n=foeShort(d),verbs={castle:'castles',take:'takes',bring:'brings',push:'pushes',move:'moves',played:'played',must:'must',can:'can',might:'might',have:'has',am:'is'};
 return text
  .replace('My pawn has made it across',n+"'s pawn has made it across")
  .replace(/\\bMy (pawn|knight|bishop|rook|queen|king) on/g,(_,p)=>n+"'s "+p+' on')
  .replace(/\\bmy (last move|reply)\\b/g,(_,x)=>n+"'s "+x)
  .replace(/\\bone of my pieces\\b/g,'one of '+n+"'s pieces").replace('None of my pawns','None of '+n+"'s pawns")
  .replace('gives me','gives '+n).replace('have I ','has '+n+' ')
  .replace(/\\bI (castle|take|bring|push|move|played|must|can now|might|have a bit|have to|am attacking)\\b/g,(_,v)=>{const [a,...r]=v.split(' ');return [n,verbs[a],...r].join(' ')})
  .replace(/\\bmy\\b/g,bot.his);
}
`;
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
fs.cpSync(R+'assets/bots',O+'assets/bots',{recursive:true,filter:f=>!/liam/.test(f)});fs.cpSync(R+'vertaling/hi-assets',O+'assets',{recursive:true});fs.cpSync(R+'vendor',O+'vendor',{recursive:true});
fs.copyFileSync(R+'lesspellen.mjs',O+'lesspellen.mjs');fs.writeFileSync(O+'beginner.css',css(fs.readFileSync(R+'beginner.css','utf8')));fs.writeFileSync(O+'site-info.css',css(fs.readFileSync(R+'site-info.css','utf8')));
for(const f of ['manifest.webmanifest','news.json','about.html','privacy.html'])fs.copyFileSync(R+'vertaling/in-paginas/'+f,O+f);
if(nieuws)fs.writeFileSync(O+'news.json',nieuws);
/* Zelfde account als op de andere sites: de aanmeldcode komt uit de Engelse editie (bouw die dus eerst). */
for(const f of ['cloud.mjs','config.mjs'])fs.copyFileSync(R+'en/'+f,O+f);
fs.copyFileSync(R+'vertaling/in-ridders.mjs',O+'ridders.mjs');
const zonder=s=>s.replace(/\/\*LIAM\*\/[\s\S]*?\/\*LIAM-EINDE\*\/\n?/g,'').replace(/marc-schaakacademie-v1/g,'chessmahal-v1');
for(const f of ['beginners.mjs','openings.mjs','stockfish-client.mjs']){let s=zonder(fs.readFileSync(R+f,'utf8'));if(f==='beginners.mjs')s=patch(s,KERMIS,f);fs.writeFileSync(O+f,code(s))}
const h=zonder(fs.readFileSync(R+'vertaling/bron.html','utf8')),m=/<script type="module">([\s\S]*?)<\/script>/.exec(h);let s=m[1];
const stukken=[/(const pieceShapes=\{[\s\S]*?\n\};)/,'$1\n/* Indische stukken: de toren is een olifant en de loper een kameel. */\nconst classicShapes={...pieceShapes},indianShapes='+fs.readFileSync(R+'vertaling/hi-stukken.json','utf8').replace(/\$/g,'$$$$')+';let indianSet=false;try{indianSet=localStorage.getItem("chessmahal-mohre")==="1"}catch{}\nfunction setPieces(on){indianSet=on;Object.assign(pieceShapes,on?indianShapes:classicShapes);try{localStorage.setItem("chessmahal-mohre",on?"1":"0")}catch{}}\nObject.assign(pieceShapes,indianSet?indianShapes:classicShapes);'];
s=patch(s,[
  ["(names[captured]==='paard'?'het':'de')+' '+names[captured]","names[captured]"],
  ["(names[captured]==='paard'?'Dat ':'Die ')","'That '"],
  ["(good.text[2]?'is '+good.text[2]","(good.text[2]?good.text[2]"],
  [".toFixed(1).replace('.',',')",".toFixed(1)"],["points==='1,0'","points==='1.0'"],
  [/\/\^nl\[-_\]BE\/i/g,'/^en[-_]IN/i'],[/\/\^nl\/i/g,'/^en/i'],["'nl-BE'","'en-IN'"],
  ["if(piece==='N')text=text.replace(/\\b([Dd])e paard/g,(_,c)=>c==='D'?'Het paard':'het paard').replace(/\\b([Dd])ie paard/g,'$1at paard').replace(/\\b(trouw|klein|onbewaakt|echt)e paard/g,'$1 paard');",""],
 ...HOME.filter(([a])=>!/nl\[-_\]BE|\^nl/.test(String(a))),...hofLijst('in',undefined,true),stukken],'index.html');
{const a=s.indexOf('function coachTalk(d,text){'),b=s.indexOf('function coachTalkAll(',a);s=s.slice(0,a)+'/*COACH*/'+s.slice(b)}
s=vertaal(s);s=patch(s,[['<h1>Chess Mahal</h1>','<h1>A free chess adventure. <em>Your move!</em></h1>']],'start');s=hofWoorden(vertaal(code(s)),'in').replace('/*COACH*/',()=>coachEN).replace(/\.\/leren-schaken\.html/g,'./learn/').replace('<p class="diploma-small">schaakacademie.be</p>','<p class="diploma-small">Chess Mahal</p>');
if(/[\u0900-\u097f]/.test(s))throw Error('nog Hindi in de code: '+s.match(/.{0,40}[\u0900-\u097f]+.{0,40}/)[0]);
s=dagLinks(s,'in');
/* Wachtwoord en statistieken staan alleen op de bronsite; het schildje op de oorkonde is dat van Chess Mahal. */
s=s.replace(/\.\/(statistieken|wachtwoord)\.html/g,'https://schaakacademie.be/$1.html').replace(/assets\/schaakacademie-schild\.svg/g,'assets/icoon-mahal.png');
const hash='sha256-'+crypto.createHash('sha256').update(s).digest('base64'),T='Chess Mahal | A free chess adventure',DS='Learn and play chess for free with Vikram Ustad. An adventure, lessons, puzzles and mini-games for beginners, in English, Hindi, Tamil, Bengali, Marathi and Telugu.',U=BASE;
let top=h.slice(0,m.index);const st=top.indexOf('<style>'),en=top.lastIndexOf('</style>');
const kop='<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#3a1230"><meta name="referrer" content="no-referrer">'
 +'<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; connect-src \'self\' https://rrsoralrmfvqnvxsoxie.supabase.co; worker-src \'self\'; script-src \'self\' \'wasm-unsafe-eval\' \''+hash+'\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; object-src \'none\'; base-uri \'none\'; form-action \'none\'">'
 +'<title>'+T+'</title><meta name="description" content="'+DS+'"><link rel="canonical" href="'+U+'">'+koppen()+'<meta property="og:type" content="website"><meta property="og:site_name" content="Chess Mahal"><meta property="og:locale" content="en_IN"><meta property="og:title" content="'+T+'"><meta property="og:description" content="'+DS+'"><meta property="og:image" content="'+U+'assets/pwa-icon-512.png">'
 +'<link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" sizes="180x180" href="./assets/pwa-icon-180.png"><meta name="apple-mobile-web-app-title" content="Chess Mahal"><link rel="icon" type="image/png" sizes="96x96" href="./assets/ridder-icon-blue.png">';
const style=css(top.slice(st+7,en).replace(/<\/style>[\s\S]*?<style[^>]*>/g,'\n'));
top=kop+'<style>'+style+'</style><link rel="stylesheet" href="./beginner.css"><link rel="stylesheet" href="./site-info.css"><style id="chessmahal">'+fs.readFileSync(R+'vertaling/chessmahal.css','utf8')+hofStijl({kasteel:'paleis',H:316})+fs.readFileSync(R+'vertaling/mahal-talen.css','utf8')+"@font-face{font-family:'Yatra One';font-weight:400 700;font-display:swap;src:url(assets/fonts/yatra-one-latin.woff2) format('woff2')}"+'</style></head>'
 +'<body>'+mahalTalen('in')+'<div class="layout"><aside class="sidebar"><div class="brand brand-logo"><img src="./assets/chessmahal-logo.webp" width="760" height="162" alt="Chess Mahal" fetchpriority="high"></div>'+menu('in')+'<nav class="navlinks" id="nav" aria-label="Menu"></nav><div class="sidefoot"><span id="profile-state"></span><button class="ghost" id="identity" data-nav="account">Account</button></div></aside><main id="main"><section class="club-home"><h1>Chess Mahal: learn chess for free</h1><p>'+DS+'</p><p><a href="./learn/">Read the rules of chess</a></p></section></main></div>\n<footer class="site-footer"><a href="./learn/">Chess rules</a><a href="./learn/worksheets.html">Worksheets</a><a href="./about.html">About us</a><a href="./privacy.html">Privacy</a><a href="mailto:info@schaakacademie.be">Contact</a><a id="meld" data-vraag="What went wrong?" href="mailto:info@schaakacademie.be">Something wrong?</a></footer>\n';
fs.writeFileSync(O+'index.html',top+'<script type="module">'+s+'</script></body></html>');
console.log('Klaar.',missing.size,'teksten zonder vertaling');{const nl=['vertaling/bron.html','beginners.mjs','openings.mjs'].map(f=>fs.readFileSync(R+f,'utf8').replace(/\\'/g,"'")).join('');for(const k of [...missing.keys()])if(nl.includes(k)&&!/^[rnbqkp1-8/]+ [wb] /i.test(k))console.log('  -',JSON.stringify(k))}

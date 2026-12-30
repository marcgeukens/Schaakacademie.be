/* Bouwt de Engelse site in /en uit de Nederlandse bronbestanden.
   Gebruik: npm i --no-save acorn acorn-walk && node vertaling/build.mjs
   Nieuwe Nederlandse zinnen zonder vertaling worden op het einde gemeld: zet ze in nl-en.json en bouw opnieuw. */
import {reactieWoorden} from './reactie.mjs';import fs from 'node:fs';import crypto from 'node:crypto';import {segs,literals,tplP,sent} from './seg.mjs';import {zetTaal,dagLinks} from './talen.mjs';import {hofLijst,hofStijl,clubs} from './hof.mjs';import {START,SPELLETJES,stijl} from './en-start.mjs';
const R=new URL('../',import.meta.url).pathname,D=JSON.parse(fs.readFileSync(R+'vertaling/nl-en.json','utf8')),missing=new Map();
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
const head=(t,d,url,nl)=>({t,d,url,nl});
/* Nachtblauw krijgt de kleur van de taal; goud, bord en stukken blijven. */
const KLEUR=[222,224];
function recolor(css){return css.replace(/#([0-9a-f]{6}|[0-9a-f]{3})([0-9a-f]{2})?\b/gi,(all,h,al='')=>{
 if(h.length===3)h=[...h].map(x=>x+x).join('');const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(d<.02)return all;
 const sat=d/(1-Math.abs(2*l-1)),hue=60*(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4);if(hue<150||hue>260||(l>.45&&l<.68&&sat>.45))return all;
 const H=l<.5?KLEUR[0]:KLEUR[1],S=Math.min(1,l<.5?sat*.82:sat*.6),Li=l<.5?l*.98:l,k=n=>{const q=(n+H/30)%12;return Math.round((Li-S*Math.min(Li,1-Li)*Math.max(-1,Math.min(q-3,9-q,1)))*255).toString(16).padStart(2,'0')},v=k(0)+k(8)+k(4);return '#'+v+al})}
function build(){
 fs.mkdirSync(R+'en',{recursive:true});
 for(const f of ['beginners.mjs','openings.mjs','ridders.mjs','cloud.mjs','stockfish-client.mjs']){
  let s=fs.readFileSync(R+f,'utf8');
  if(f==='beginners.mjs')s=patch(s,SPELLETJES,f);
  if(f==='beginners.mjs')s=patch(s,[["'assets/bots/","'../assets/bots/"],['"assets/bots/','"../assets/bots/']].filter(([a])=>s.includes(a)),f);
  if(f==='ridders.mjs')s=patch(s,[['Eva is de naam. Blijf van mijn appel, en zeker van mijn dame.','Eva is the name. Hands off my apple, and definitely off my queen.']],f);
  s=code(s).replace(/(from\s*')\.\/((?:config|engine|lesspellen)\.mjs)/g,'$1../$2').replace("new URL('./vendor/","new URL('../vendor/");
  fs.writeFileSync(R+'en/'+f,'// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-en.json aan.\n'+s);
 }
 let h=fs.readFileSync(R+'vertaling/bron.html','utf8');const m=/<script type="module">([\s\S]*?)<\/script>/.exec(h);let s=m[1];
 const a=s.indexOf('function coachTalk(d,text){'),b=s.indexOf('function coachTalkAll(',a);
 s=patch(s,[
  ["(names[captured]==='paard'?'het':'de')+' '+names[captured]","names[captured]"],
  ["(names[captured]==='paard'?'Dat ':'Die ')","'That '"],
  ["(good.text[2]?'is '+good.text[2]","(good.text[2]?good.text[2]"],
  [".toFixed(1).replace('.',',')",".toFixed(1)"],["points==='1,0'","points==='1.0'"],
  [/\/\^nl\[-_\]BE\/i/g,'/^en[-_]GB/i'],[/\/\^nl\/i/g,'/^en/i'],["'nl-BE'","'en-GB'"],
  ["if(piece==='N')text=text.replace(/\\b([Dd])e paard/g,(_,c)=>c==='D'?'Het paard':'het paard').replace(/\\b([Dd])ie paard/g,'$1at paard').replace(/\\b(trouw|klein|onbewaakt|echt)e paard/g,'$1 paard');",""],
  ...START,
  ...hofLijst('en','./uitleg/puzzel-van-de-dag.html'),
  ["'assets/bots/'","'../assets/bots/'"]
 ].filter(([x])=>x!=="'nl-BE'"||s.includes(x)),'index.html');
 const a2=s.indexOf('function coachTalk(d,text){'),b2=s.indexOf('function coachTalkAll(',a2);s=s.slice(0,a2)+'/*COACH*/'+s.slice(b2);
 s=reactieWoorden(code(s).replace('/*COACH*/',()=>coachEN),'en');
 s=s.replace(/(src=\\?"|src="|url\()assets\//g,'$1../assets/').replace(/\.\/vendor\/stockfish\/NOTICE/g,'../vendor/stockfish/NOTICE').replace(/\.\/leren-schaken\.html/g,'./learn-chess.html').replace(/\.\/statistieken\.html/g,'../statistieken.html').replace(/\.\/wachtwoord\.html/g,'../wachtwoord.html');
 /* Knipoog voor bezoekers uit India: het paleis van Chess Mahal. */
 {const w="+(isKnight()?homeKnightHTML():homeBotsHTML())+'</div>'";if(!s.includes(w))throw Error('startpagina');s=s.replace(w,()=>w.slice(0,-7)+`<a class="mahal-link" href="https://chessmahal.com/hi/" hreflang="hi"><span lang="hi"><strong>भारत से हो?</strong><span>शतरंज महल में तुम्हारा स्वागत है!</span></span><small>Chess Mahal · Chess in Hindi</small></a></div>'`)}
 s=dagLinks(s,'en');
 s=clubs(s,'en');const hash='sha256-'+crypto.createHash('sha256').update(s).digest('base64');
 h=zetTaal(h,'en');{const m2=/<script type="module">([\s\S]*?)<\/script>/.exec(h);m.index=m2.index}
 let top=h.slice(0,m.index),end=h.slice(m.index+m[0].length);top=dagLinks(top,'en');end=dagLinks(end,'en');
 top=top.replace(/'sha256-[^']+'/,"'"+hash+"'").replace('<html lang="nl">','<html lang="en">')
  .replace(/Gratis leren schaken in het Nederlands \| Schaakacademie\.be/g,'Chesselot | Learn chess for free with Sir Chesselot')
  .replace(/Leer gratis schaken in het Nederlands\. Ontdek interactieve lessen voor beginners en kinderen, oefen schaaktactiek en speel tegen je schaakcoach De Ridder\./g,'Enter Chesselot, the castle where you learn chess for free. Lessons for beginners and kids, tactics training, a grand tournament and your own coach: Sir Chesselot.')
  .replace('<link rel="canonical" href="https://schaakacademie.be/">','<link rel="canonical" href="https://schaakacademie.be/en/">')
  .replace('content="https://schaakacademie.be/"','content="https://schaakacademie.be/en/"').replace('content="nl_BE"','content="en_GB"').replace('"inLanguage":"nl"','"inLanguage":"en"').replace('"url":"https://schaakacademie.be/"','"url":"https://schaakacademie.be/en/"')
  .replace(/<link rel="manifest"[^>]*>/,'').replace(/url\((['"]?)assets\//g,'url($1../assets/').replace(/(href|src)="assets\//g,'$1="../assets/').replace(/href="beginner\.css"/,'href="../beginner.css"').replace(/href="\.\/site-info\.css"/g,'href="../site-info.css"')
  .replace('aria-label="Hoofdnavigatie"','aria-label="Main navigation"').replace('data-nav="account">Aanmelden<','data-nav="account">Sign in<')
  .replace('Leer gratis schaken met De Ridder</h1>','Learn chess for free with Sir Chesselot</h1>').replace('Leer schaken in het Nederlands. Speel op je eigen niveau, oefen tactiek en ontdek stap voor stap hoe je beter wordt.','Play at your own level, practise tactics and discover step by step how to get better.')
  .replace('./leren-schaken.html','./learn-chess.html').replace('Lees de schaakregels voor beginners','Read the rules of chess for beginners')
  .replace('./over.html','./about.html').replace('Over deze site','About this site')
  .replace('<a href="./uitleg/">Schaakregels</a>','<a href="./learn/">Chess rules</a>');
 top=top.replace('content="Schaakacademie.be"','content="Chesselot"').replace('"name":"Schaakacademie.be"','"name":"Chesselot"').replace('content="Schaakacademie"','content="Chesselot"')
  .replace('src="../assets/schaakacademie-wapen.webp" width="1000" height="131" alt="schaakacademie.be"','src="../assets/chesselot-logo.webp" width="760" height="180" alt="Chesselot"')
  .replace('</head>','<style id="chesselot">'+fs.readFileSync(R+'vertaling/chesselot.css','utf8')+stijl(fs.readFileSync(R+'vertaling/chessmahal.css','utf8'))+fs.readFileSync(R+'vertaling/en-start.css','utf8')+hofStijl({kasteel:'chesselot-kasteel',hof:'assets/hof/'})+'</style>\n</head>');
 s=s.replace('<p class="diploma-small">schaakacademie.be</p>','<p class="diploma-small">Chesselot</p>');
 const h2='sha256-'+crypto.createHash('sha256').update(s).digest('base64');top=top.replace(hash,h2);
 fs.writeFileSync(R+'en/index.html',top+'<script type="module">'+s+'</script>'+end);
}
build();
/* ZELFSTANDIG: /en gebruikt niets buiten zijn eigen map, zodat ze zo in een eigen repository (chesselot.com) past. */
{const E=R+'en/',NLS='https://schaakacademie.be/';fs.rmSync(E+'assets',{recursive:true,force:true});fs.rmSync(E+'vendor',{recursive:true,force:true});
 fs.cpSync(R+'assets',E+'assets',{recursive:true,filter:f=>!/schaakacademie-(?!schild)|pion\.webp|ridder-logo|ridder-icon\.png/.test(f)});/* De Engelse coach is een getekende versie van De Ridder. */fs.cpSync(R+'vertaling/en-assets',E+'assets',{recursive:true});fs.cpSync(R+'vendor',E+'vendor',{recursive:true});fs.copyFileSync(R+'vertaling/hi-assets/paleis.svg',E+'assets/mahal.svg');
 for(const f of ['config.mjs','lesspellen.mjs','beginner.css','site-info.css'])fs.copyFileSync(R+f,E+f);
 const own=t=>t.replace(/\.\.\/(assets|vendor)\//g,'./$1/').replace(/\.\.\/(config\.mjs|engine\.mjs|lesspellen\.mjs|beginner\.css|site-info\.css)/g,'./$1').replace(/\.\.\/(statistieken|wachtwoord)\.html/g,NLS+'$1.html').replace(/href="\.\.\/"/g,'href="'+NLS+'"');
 for(const f of fs.readdirSync(E))if(/\.(html|mjs)$/.test(f)&&f!=='index.html')fs.writeFileSync(E+f,own(fs.readFileSync(E+f,'utf8')));
 fs.writeFileSync(E+'cloud.mjs',fs.readFileSync(E+'cloud.mjs','utf8').replace(/import \{mergeRun\} from '[^']*';/,'const mergeRun=a=>a;'));
 let h=own(fs.readFileSync(E+'index.html','utf8'));const js=/<script type="module">([\s\S]*?)<\/script>/.exec(h)[1];h=h.replace(/'sha256-[^']+'/,"'sha256-"+crypto.createHash('sha256').update(js).digest('base64')+"'");
 h=h.replace(/https:\/\/schaakacademie\.be\/assets\/schaakacademie-domain-logo\.webp/g,NLS+'en/assets/chesselot-logo.webp').replace(/<link rel="apple-touch-icon"[^>]*>/,'<link rel="apple-touch-icon" sizes="180x180" href="./assets/pwa-icon-180.png">').replace('content="Schaakacademie"','content="Chesselot"').replace(/<script defer src="\/pwa-install\.js"><\/script>/,'');
 h=h.replace(/<style(?![^>]*chesselot)[^>]*>[\s\S]*?<\/style>/g,recolor).replace(/theme-color" content="[^"]*"/,'theme-color" content="#142040"');for(const f of ['beginner.css','site-info.css'])fs.writeFileSync(E+f,recolor(fs.readFileSync(E+f,'utf8')));
 fs.writeFileSync(E+'index.html',h)}
console.log('Klaar.',missing.size,'teksten zonder vertaling');for(const [k,a] of missing)console.log('  -',a,JSON.stringify(k));

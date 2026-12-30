/* Alle talen op één plaats: code, naam, korte knop, map, hreflang voor Google. */
export const TALEN=[['nl','Nederlands','NL','','nl'],['en','English','EN','en/','en'],['in','English (India)','IN','in/','en-IN'],['es','Español','ES','es/','es'],['fr','Français','FR','fr/','fr'],['zh','简体中文','简','zh/','zh-Hans'],['yue','廣東話（香港）','粵','yue/','zh-HK'],['hi','हिन्दी','हि','hi/','hi'],['ta','தமிழ்','த','ta/','ta'],['bn','বাংলা','বাং','bn/','bn'],['mr','मराठी','म','mr/','mr'],['te','తెలుగు','తె','te/','te'],['de','Deutsch','D','de/','de'],['pt','Português','PT','pt/','pt'],['tr','Türkçe','TR','tr/','tr'],['ar','العربية','ع','ar/','ar']];
const B='https://schaakacademie.be/';
export const hrefl=l=>TALEN.find(t=>t[0]===l)[4];
export const koppen=()=>TALEN.map(t=>'<link rel="alternate" hreflang="'+t[4]+'" href="'+B+t[3]+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+B+'en/">';
/* Grote taalknoppen bovenaan elke editie van Chess Mahal. */
export const mahalTalen=nu=>'<nav class="mahal-talen" aria-label="Choose your language"><span aria-hidden="true">🌐</span>'+['in','hi','ta','bn','mr','te'].map(l=>{const t=TALEN.find(x=>x[0]===l),n=l==='in'?'English':t[1];return l===nu?'<b aria-current="true" lang="'+t[4]+'">'+n+'</b>':'<a href="'+B+t[3]+'" hreflang="'+t[4]+'" lang="'+t[4]+'">'+n+'</a>'}).join('')+'</nav>';
/* rel: relatieve links (hoofdsite) of volledige links (losse sites) */
export const menu=(nu,rel=false)=>{const c=TALEN.find(t=>t[0]===nu);return '<details class="lang-pick"><summary aria-label="Taal / Language: '+c[1]+'"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></svg><span lang="'+c[4]+'">'+c[1]+'</span><b>'+c[2]+'</b></summary><div class="lang-list">'+TALEN.map(t=>t===c?'<span class="lang-now" aria-current="true">'+t[1]+'</span>':'<a class="lang-switch" href="'+(rel?'./':B)+t[3]+'" hreflang="'+t[4]+'" lang="'+t[4]+'">'+t[1]+'</a>').join('')+'</div></details>'};
export const zetTaal=(h,nu,rel)=>{const a=/<(div|details) class="lang-pick"[\s\S]*?<\/\1>(?=\s*<nav)/;if(!a.test(h))throw Error('taalmenu');h=h.replace(a,()=>menu(nu,rel));const k=/(<link rel="alternate" hreflang="[^>]*>\s*)+/;if(!k.test(h))throw Error('hreflang');return h.replace(k,()=>koppen())};
/* Links naar de puzzel van de dag en de werkbladen in de juiste taal. */
import {readFileSync} from 'node:fs';const X=JSON.parse(readFileSync(new URL('uitleg.json',import.meta.url),'utf8'));
export const dagLinks=(t,l)=>{const L=X[l],d='./'+L.dir.split('/').slice(1).join('/');return t.replace(/\.\/uitleg\/puzzel-van-de-dag\.html/g,d+L.puzzel.s+'.html').replace(/<a href="\.\/uitleg\/werkbladen\.html">Werkbladen<\/a>/,'<a href="'+d+L.werkblad.s+'.html">'+L.werkblad.n+'</a>').replace(/data-vraag="[^"]*"( href="[^"]*">)[^<]*/,(_,a)=>'data-vraag="'+L.meld[1]+'"'+a+L.meld[0])};
/* Het geschilderde portret vervangt de sprite in de lokale edities. */
export function lokaalCoachportret(head){
 const preload=/<link rel="preload" as="image" href="(?:\.\/)?assets\/ridder-armour\.webp"[^>]*>/;
 if(!head.includes('</head>'))throw Error('Hoofd van de pagina ontbreekt');
 return head.replace(preload,'').replace('</head>',`<link rel="preload" as="image" href="./assets/coach-portret.webp" type="image/webp">
<style id="lokaal-coachportret">
@layer lokaal-coachportret {
 #main :is(.ridder-sprite, .role-face) {
  background-image:url('./assets/coach-portret.webp') !important;
  background-size:cover !important;
  background-position:center !important;
  background-repeat:no-repeat !important;
  animation:none !important;
 }
 #main .mahal-coach .ridder-sprite {
  border-radius:20px !important;
 }
 @media (min-width:721px) {
  #main .welcome .welcome-art {
   width:clamp(125px,38%,175px) !important;
  }
 }
}
</style>
</head>`);
}
if(process.argv[1]?.endsWith('talen.mjs')){const fs=await import('node:fs'),f=new URL('../index.html',import.meta.url);fs.writeFileSync(f,zetTaal(fs.readFileSync(f,'utf8'),'nl',true))}

/* Chesselot in het Engels: dezelfde duidelijke indeling als Chess Mahal (grote coach, vier grote knoppen, weinig tekst), met eigen kasteel, kleuren en teksten. */
import {HOME,KERMIS} from './hi-zinnen.mjs';import {vertaal} from './in-zinnen.mjs';
const W=[['Vikram, full power','Sir Chesselot, full power'],['Vikram and friends','Sir Chesselot and friends'],['Vikram Ustad','Sir Chesselot'],['Shabash, you’re here!','Ah, there you are!'],['Come, let’s play!','Shall we play?'],['Okay-okay','Medium'],['The Kite Fight','The Joust'],['Three kites','Three lives'],['The Big Final','The Final Battle'],['🪁','🐎'],["['mela','Games','🎡']","['mela','Games','🎡']"],["'Mela','Mini-games'","'Games','Quick and fun'"],['<h1>Chess Mahal</h1>','<h1>Welcome to <em>Chesselot</em></h1>'],
 [/<button id="setPick"[\s\S]*?<\/button>/,''],["bind('setPick',()=>{setPieces(!indianSet);duelPage()});",'']];
export const DISCOVER=`const facts=['The knight is the only piece that can jump.','A chessboard has 64 squares.','The fastest checkmate takes only two moves.','A little pawn can become a queen.','After just 4 moves each, billions of different games are possible.','The king is never captured. Checkmate, and the game is over.','Chess was born in India, about 1500 years ago.'];let factAt=0;
function newsPage(){
 const stars=[['👑','Magnus Carlsen','World Champion 5 times'],['⚡','Judit Polgár','The strongest woman player ever'],['🏆','Garry Kasparov','World Champion at 22, in 1985'],['🌟','Bobby Fischer','US Champion at 14']];
 $('#main').innerHTML='<h1 class="play-title">Discover</h1><button id="factGo" class="find-card find-fact"><span aria-hidden="true">💡</span><span><strong>Did you know?</strong><span id="factText" aria-live="polite">'+facts[factAt]+'</span></span><b aria-hidden="true">↻</b></button>'
  +'<h2 class="find-title">Fresh news</h2><div class="find-news">'+freshNews(newsData.articles).map(a=>'<article class="find-card"><strong>'+esc(a.title)+'</strong><p>'+esc(a.summary)+'</p>'+newsLink(a.url,a.source)+'</article>').join('')+'</div>'
  +'<h2 class="find-title">Chess legends</h2><div class="find-stars">'+stars.map(([e,n,t])=>'<div class="find-card"><span aria-hidden="true">'+e+'</span><strong>'+n+'</strong><small>'+t+'</small></div>').join('')+'</div><div class="find-two"><section class="find-card find-week">'+weeklyGame()+'</section><section class="find-card find-club">'+clubFinder()+'</section></div>';
 bind('factGo',()=>{factAt=(factAt+1)%facts.length;$('#factText').textContent=facts[factAt]});
 if(!newsLoaded&&!newsLoading){newsLoading=true;fetch('./news.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject()).then(d=>{const v=cleanNews(d);if(v.articles.length)newsData=v}).catch(()=>{}).finally(()=>{newsLoaded=true;newsLoading=false;if(view==='news')newsPage()})}
}
function newsPageOld(){`;
const eng=t=>{t=vertaal(t).replace(/Come, let’s play!/g,'Come, let’s play!');for(const [a,b] of W)t=typeof a==='string'?t.split(a).join(b):t.replace(a,b);return t};
/* Bezoekerstelling en clubzoeker blijven op deze site gewoon bestaan. */
export const START=HOME.filter(([a])=>!/trackEvent|clubFinder|nl\[-_\]BE|\^nl|^const links|nav-long/.test(String(a))).map(([a,b])=>[a,String(a).startsWith('function newsPage()')?DISCOVER:eng(b)]);
export const SPELLETJES=KERMIS;
/* Stijl van Chess Mahal in koningsblauw en paars, met het lettertype en het kasteel van Chesselot. */
export const stijl=css=>css.replace(/@font-face\{[^}]*\}\n?/,'').replace(/'Yatra One',"Noto Sans Devanagari"/g,'Almendra').replace(/"Mukta","Noto Sans Devanagari","Nirmala UI","Kohinoor Devanagari",/g,'Inter,').replace(/paleis-breed\.svg/g,'chesselot-kasteel-breed.svg').replace(/760\/162/g,'760/180')
 .replace(/^\.sidefoot\{[^\n]*\n/m,'').replace('.sidebar{justify-content:center!important;border-bottom','.sidebar{border-bottom').replace('.brand.brand-logo{flex:0 1 190px!important}','').replace(/font-weight:400!important/g,'font-weight:700!important')
 .replace(/#([0-9a-f]{6})\b/gi,(all,h)=>{const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(d<.05)return all;const hue=(60*(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4)+360)%360;if(hue<285||hue>345||/^(f0558a|b3225c)$/i.test(h))return all;
  const s=d/(1-Math.abs(2*l-1)),k=n=>{const q=(n+222/30)%12,a=s*.68*Math.min(l,1-l);return Math.round((l-a*Math.max(-1,Math.min(q-3,9-q,1)))*255).toString(16).padStart(2,'0')};return '#'+k(0)+k(8)+k(4)});

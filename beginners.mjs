/* Schaakacademie.be — rustige, originele basislessen. Geen effecten op XP of toetsen. */
const P=(pieces,turn='w',rights='-')=>{
  const b=Array(64).fill(''); for(const [a,p] of Object.entries(pieces)) b[(8-Number(a[1]))*8+'abcdefgh'.indexOf(a[0])]=p;
  return Array.from({length:8},(_,r)=>b.slice(r*8,r*8+8).map(x=>x||'1').join('').replace(/1+/g,x=>x.length)).join('/')+' '+turn+' '+rights+' - 0 1';
};
const mini=(pieces,turn='w',rights='-')=>P({a1:'K',h8:'k',...pieces},turn,rights);
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const tap=(fen,prompt,answer,hint,why)=>({kind:'tap',fen,prompt,answer:[answer],hint,why});
const move=(fen,prompt,answer,hint,why)=>({kind:'move',fen,prompt,answer:Array.isArray(answer)?answer:[answer],hint,why});
const quiz=(prompt,choices,correct,hint,why,fen=null)=>({kind:'quiz',fen,prompt,choices,correct,hint,why});
export const lessons=[
 {id:'bord',title:'Het bord en de stukken',icon:'♟',intro:'Het bord heeft 64 velden. Wit zit onderaan; het veld rechtsonder is licht. Letters lopen van a tot h, cijfers van 1 tot 8. Wit begint altijd.',rule:'Lees eerst de letter, daarna het cijfer. De dame begint op haar eigen kleur.',items:[
 tap(START,'Tik op de witte koning op e1.','e1','De witte koning staat op de onderste rij, naast de dame.','Juist: e1 is de startplaats van de witte koning.'),
 tap(START,'Waar staat de witte dame?','d1','Zoek de dame naast de koning, op een licht veld.','De witte dame begint op d1, een licht veld. De zwarte dame begint op d8, een donker veld.'),
 quiz('Wie doet de eerste zet in een schaakpartij?',['Wit','Zwart','De jongste speler'],0,'De kleur, niet de persoon, beslist.','Wit begint altijd; daarna wisselen de spelers telkens van beurt.') ]},
 {id:'toren',title:'De toren',icon:'♜',intro:'De toren beweegt recht vooruit, achteruit of opzij, zo ver als de weg vrij is. Hij kan niet springen.',rule:'Rechte lijnen, geen sprongen.',items:[
 move(mini({d4:'R'}),'Breng de witte toren van d4 naar d7.','d4d7','Blijf op dezelfde letter d.','De toren gaat drie velden recht naar boven.'),
 move(mini({b3:'R'}),'Breng de toren naar g3.','b3g3','Volg dezelfde horizontale rij.','De toren kan ook opzij, zolang er niets in de weg staat.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Sla de zwarte pion met je toren.','d4g4','De witte pion blokkeert de lijn omhoog. Kijk opzij.','De toren neemt de zwarte pion op g4. Hij kan niet over de witte pion springen.') ]},
 {id:'loper',title:'De loper',icon:'♝',intro:'De loper loopt schuin, zo ver als de diagonaal vrij is. Hij blijft zijn hele leven op dezelfde veldkleur.',rule:'Schuin bewegen; nooit over stukken springen.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Breng de loper naar f6.','d4f6','Ga twee velden schuin naar rechtsboven.','Van d4 naar f6 is één rechte diagonaal.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Breng de loper naar e5.','b2e5','Volg de lijn c3, d4 en e5.','De loper blijft op dezelfde kleur.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Sla de zwarte pion met de loper.','c3e5','Volg een vrije diagonaal.','De loper slaat op e5; zijn eigen pion op b4 blokkeert de andere diagonaal.') ]},
 {id:'dame',title:'De dame',icon:'♛',intro:'De dame combineert de toren en de loper: recht én schuin, zo ver als de lijn vrij blijft. Ze is het sterkste stuk, maar mag niet springen.',rule:'Recht of schuin; de weg moet vrij zijn.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Verplaats de dame naar f6.','c3f6','De dame mag schuin zoals de loper.','De dame beweegt drie velden schuin.'),
 move(mini({d3:'Q'}),'Verplaats de dame naar d7.','d3d7','De dame mag recht zoals de toren.','De dame kan ook verticaal bewegen.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Sla het zwarte paard.','c4f4','Kijk naar de horizontale rij.','De dame slaat het paard op f4 zonder over een stuk te springen.') ]},
 {id:'paard',title:'Het paard',icon:'♞',intro:'Het paard springt in een L: twee velden recht in één richting en dan één veld opzij. Alleen het paard mag over andere stukken springen.',rule:'Twee plus één. Het paard eindigt altijd op de andere veldkleur.',items:[
 move(mini({d4:'N'}),'Spring van d4 naar f5.','d4f5','Twee naar rechts en één omhoog.','Dat is een L-sprong: twee velden plus één.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Ontwikkel het paard naar f3.','g1f3','Twee omhoog en één naar links.','Het paard kan over de pionnen springen.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Sla de zwarte toren met je paard.','d4f5','De toren staat op een L-sprong afstand.','Het paard slaat f5; de stukken ertussen kunnen het niet blokkeren.') ]},
 {id:'koning',title:'De koning',icon:'♚',intro:'De koning beweegt één veld in elke richting. Hij mag nooit naar een veld dat de tegenstander aanvalt. De twee koningen mogen dus ook nooit naast elkaar staan.',rule:'Eén stap, en alleen naar een veilig veld.',items:[
 move(P({e3:'K',h8:'k'}),'Stap met de koning naar e4.','e3e4','Eén veld recht omhoog.','e4 is vrij en niet aangevallen.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Stap met de koning naar d4.','e3d4','De zwarte toren controleert de f-lijn; d4 is veilig.','d4 is veilig. f3 en f4 worden aangevallen door de toren.'),
 quiz('Mag je koning naast de vijandelijke koning gaan staan?',['Ja','Nee'],1,'Een koning valt alle acht velden rondom hem aan.','Nee: elke koning zou dan de andere koning aanvallen.') ]},
 {id:'pion',title:'De pion',icon:'♟',intro:'Een witte pion gaat naar hogere cijfers, een zwarte naar lagere. Een pion gaat één leeg veld recht vooruit; vanaf zijn startveld mag hij ook twee velden als beide vrij zijn. Slaan doet hij één veld schuin vooruit.',rule:'Recht gaan, schuin slaan. Pionnen gaan nooit achteruit.',items:[
 move(mini({e2:'P'}),'Zet de witte pion twee velden vooruit.','e2e4','Vanaf de tweede rij mag wit twee velden als de weg vrij is.','e2-e4 mag omdat e3 en e4 leeg zijn.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Sla het zwarte paard met de pion.','d4e5','Een pion slaat schuin, niet recht vooruit.','De pion slaat op e5. De zwarte pion op d5 blokkeert de weg rechtdoor.'),
 move(mini({d7:'p'},'b'),'Zet de zwarte pion twee velden vooruit.','d7d5','Zwart beweegt richting de eerste rij.','Zwarte pionnen gaan naar lagere cijfers.') ]},
 {id:'materiaal',title:'Slaan en materiaal',icon:'♜',intro:'Je slaat een stuk van je tegenstander door jouw stuk op dat veld te zetten. Om stukken te vergelijken, gebruiken we punten: een pion is 1 punt waard, een paard en een loper elk 3, een toren 5 en een dame 9. De koning mag je nooit slaan.',rule:'Kijk eerst of je stuk veilig staat nadat je hebt geslagen.',items:[
 move(mini({b3:'R',b6:'n'}),'Sla het zwarte paard met je toren.','b3b6','De toren gaat recht omhoog.','Je neemt een paard (ongeveer 3 punten) en de zwarte koning kan niet terugnemen.'),
 quiz('Welk stuk is het meest waard?',['Een paard','Een toren','Een pion'],1,'Denk aan de punten die elk stuk waard is.','Een toren is 5 punten waard, een paard 3 en een pion 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Sla het waardevolste stuk dat je veilig kunt nemen.',['d4g4'],'De toren is 5 waard, de pion 1.','De dame neemt de ongedekte toren op g4: vijf punten gewonnen zonder directe terugslag.') ]},
 {id:'dreiging',title:'Aangevallen en gedekt',icon:'♝',intro:'Een stuk is aangevallen wanneer een vijandelijk stuk het volgens zijn bewegingsregels kan nemen. Het is gedekt als een eigen stuk na een slag kan terugslaan. Kijk vóór elke zet welke stukken in gevaar zijn.',rule:'Vraag: wat kan mijn tegenstander nu slaan?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Welk zwart stuk wordt door de witte toren aangevallen?','d7','De toren kijkt langs de d-lijn.','Het paard op d7 staat in de lijn van de toren.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Welk wit stuk kan de zwarte toren slaan?','d2','Kijk vanaf de zwarte toren recht naar beneden.','Het paard op d2 is aangevallen.'),
 quiz('Als wit de zwarte pion op e5 slaat, welk zwart stuk kan dan terugslaan?',['De zwarte loper','Geen enkel stuk','De zwarte koning'],0,'Kijk naar de diagonaal f6-e5.','De loper op f6 dekt e5 en kan de witte toren terugnemen.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Gratis materiaal winnen',icon:'♜',intro:'Niet elke slag is slim. Kijk eerst of het stuk dat slaat daarna zelf geslagen kan worden. In deze eenvoudige stellingen zoeken we een winst zonder directe terugslag.',rule:'Slaan? Stop even en kijk of je stuk veilig eindigt.',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Sla het ongedekte paard.','d4d6','Het paard op d6 wordt niet gedekt. De pion op g4 wordt wel gedekt door h5.','De toren neemt het paard veilig; op g4 zou de zwarte pion h5 kunnen terugslaan.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Win de ongedekte zwarte toren.','c3f6','Volg de diagonaal richting f6.','De loper wint vijf punten zonder directe terugslag.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Win het waardevolste ongedekte stuk.','c4e5','Het paard kan de dame met een L-sprong bereiken.','De dame is ongedekt en het paard kan haar veilig nemen.') ]},
 {id:'verdedigen',title:'Red je bedreigde stuk',icon:'♞',intro:'Als een eigen stuk wordt aangevallen, kun je het vaak naar een veilig veld verplaatsen, de aanvaller slaan of de aanval blokkeren. We beginnen met veilig wegzetten.',rule:'Zoek de dreiging eerst. Controleer daarna het nieuwe veld.',items:[
 move(mini({d4:'N',d7:'r'}),'Red je paard. Kies een veilig veld.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Het paard is aangevallen door de toren op d7. Een L-sprong brengt het van de d-lijn.','Je paard staat niet meer op de d-lijn en wordt niet onmiddellijk geslagen.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'Verplaats je bedreigde loper naar een veilig veld.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'De toren valt b2 aan. Kies een vrije diagonaal, buiten de b-lijn en weg van de zwarte koning.','Je loper verlaat de bedreigde lijn en eindigt veilig.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'De zwarte pion f5 valt je toren aan. Red je toren door een zwart stuk veilig te slaan.','e4e7','De toren kan omhoog naar het paard.','De toren wint het paard op e7 en ontsnapt aan de pionaanval.') ]},
 {id:'schaak',title:'Schaak herkennen en oplossen',icon:'♚',intro:'Schaak betekent dat je koning wordt aangevallen. Je móét die dreiging meteen wegnemen: koning veilig verplaatsen, aanvaller slaan of een lijn blokkeren. Je mag nooit in schaak blijven.',rule:'Staat mijn koning schaak? Los dat eerst op.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Welk zwart stuk geeft schaak?','e7','Volg de rechte lijn vanaf je koning.','De toren op e7 valt de koning op e1 aan.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Breng je koning naar een veilig veld.',['e1d1','e1d2','e1f1','e1f2'],'Verlaat de e-lijn.','Op de d- of f-lijn staat de koning niet meer schaak.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Hef het schaak op door de loper op e5 te plaatsen.','c3e5','De loper kan de e-lijn tussen de toren en de koning blokkeren.','De loper staat tussen de zwarte toren en de witte koning. De koning staat niet meer schaak.') ]},
 {id:'mat',title:'Je eerste schaakmat',icon:'♛',intro:'Schaakmat betekent: de koning staat schaak en er is geen enkele legale manier om te ontsnappen. Niemand slaat de koning. Bij pat staat de koning niet schaak, maar kan de speler geen legale zet doen: remise.',rule:'Controleer: schaak, geen vluchtveld, niet slaan en niet blokkeren.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Zet mat met de dame op g7.','g6g7','De witte koning beschermt g7. Kijk naar h7 en g8.','Schaakmat: h8 staat schaak, g8 en h7 worden aangevallen, en de dame wordt beschermd door de koning.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Geef mat met de toren op a8.','a1a8','De koning zit achter zijn eigen pionnen. Zet de toren op de bovenste rij.','De toren geeft schaak langs de achtste rij. De koning kan niet naar g8, g7 of h7. Dit heet achterste-rijmat.'), 
 quiz('Wanneer is het schaakmat?',['De koning staat schaak en kan niets legaals doen','De koning kan niet zetten maar staat niet schaak','De dame is geslagen'],0,'Bij mat staat de koning echt schaak.','Schaak én geen legale verdediging: mat. Zonder schaak is het pat.') ]},
 {id:'beginstelling',title:'Je eerste partij',icon:'♞',intro:'In een partij probeer je het centrum te controleren, paarden en lopers te ontwikkelen en je koning te beveiligen. Je hoeft geen openingszetten uit het hoofd te kennen. Rokade is een speciale zet; promotie en en passant leer je hieronder.',rule:'Kijk eerst naar schaak, slagen en dreigingen. Ontwikkel dan rustig je stukken.',items:[
 move(START,'Speel de witte centrumpion twee velden vooruit.',['e2e4','d2d4'],'De e- en d-pionnen kunnen het centrum helpen beheersen.','Een centrumpion opent ruimte voor je stukken en beïnvloedt het centrum.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Ontwikkel het witte koningspaard naar f3.','g1f3','Het paard springt over de eigen pionnen.','Paard f3 ontwikkelt een stuk en valt de zwarte pion op e5 aan.'),
 quiz('Wat is een goede gewoonte vóór iedere zet?',['De dame zo snel mogelijk naar buiten brengen','Kijken of mijn koning of stukken bedreigd staan','Zonder kijken meteen zetten'],1,'Veiligheid gaat vóór jouw eigen plan.','Eerst bedreigingen bekijken voorkomt veel beginnersfouten.') ]},
 {id:'bijzonder',title:'Speciale regels',icon:'♔',intro:'Rokeren: de koning gaat twee velden naar een toren, die aan de andere kant van de koning komt. Beide mogen nog niet bewogen hebben, de weg moet vrij zijn en de koning mag niet in, door of naar schaak. Promotie: een pion op de laatste rij wordt dame, toren, loper of paard. En passant is een speciale pionnenslag die alleen meteen na de dubbele pionzet kan.',rule:'Speciale zetten hebben bijzondere voorwaarden.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Rokeer kort: zet de koning twee velden naar rechts.','e1g1','Klik op e1, daarna op g1. De toren gaat vanzelf naar f1.','De koning eindigt op g1 en de toren op f1. Er staat niets in de weg en de koning passeert geen aangevallen veld.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Promoveer de witte pion tot dame.','e7e8q','Breng de pion naar e8. In deze oefening kiezen we automatisch een dame.','De pion bereikt de laatste rij en wordt een dame. In een echte partij mag je ook een toren, loper of paard kiezen.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Zwart speelde net d7-d5. Sla die pion en passant met de witte pion.','e5d6','Wit gaat schuin naar het lege veld d6, alsof zwart slechts één veld ging.','De pion op d5 verdwijnt. En passant mag uitsluitend onmiddellijk na de dubbele pionzet.') ]},
 {id:'vork',title:'Een eerste dubbele aanval',icon:'♞',intro:'Een dubbele aanval bedreigt twee doelen met één zet. Het paard is hiervoor uitstekend geschikt. Bij schaak moet zwart eerst de koning redden. Dit is de laatste opstap naar de gewone academie.',rule:'Zoek een veilige zet die twee stukken tegelijk aanvalt.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Speel het paard naar d6 om koning en toren aan te vallen.','e4d6','Kijk naar de L-sprongen vanaf d6.','Paard d6 valt zowel de koning op f7 als de toren op e8 aan. Zwart moet eerst het schaak oplossen.'), 
 quiz('Waarom is een dubbele aanval handig?',['De tegenstander kan vaak maar één doel redden','Het paard mag dan tweemaal zetten','Je mag de koning slaan'],0,'Elke speler mag maar één zet doen.','Je dreigt op twee plaatsen tegelijk, waardoor ten minste één doel soms verloren gaat.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Maak met het paard een vork op koning en toren.','b5c7','Vanaf c7 kan het paard zowel a8 als e8 bereiken.','Paard c7 geeft schaak aan e8 en valt a8 aan. Zwart moet eerst reageren op schaak.') ]}
];
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Ik ben een echte beginner',desc:'Ik leer het bord, alle stukken en de regels vanaf nul.',start:0,tag:'Begin vanaf nul',icon:'♟'},
 {title:'Ik weet hoe de stukken bewegen',desc:'Ik oefen slaan, dreigingen zien en mijn stukken beschermen.',start:7,tag:'Leer veilig spelen',icon:'♜'},
 {title:'Ik wil al iets meer doen',desc:'Ik oefen schaak, mat, openingsprincipes en mijn eerste dubbele aanval.',start:11,tag:'Eenvoudige tactiek',icon:'♞'}
];
export const beginnerPaths=paths;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'koning',Q:'dame',R:'toren',B:'loper',N:'paard',P:'pion'};
export function createBeginnerCourse({parse,legal,play,code,sq,idx,pieceMarkup,go,showTop,mate}){
 let progress={done:{},last:null},l=null,j=0,selected=-1,hint=0,solved=false,assisted=false,feedback=null,position=null,lastMove=null,chosen=null,storage=true;
 try{const p=JSON.parse(localStorage.getItem(key)||'null');if(p&&typeof p.done==='object'&&p.done)progress=p;}catch{storage=false;}
 function save(){try{localStorage.setItem(key,JSON.stringify(progress));storage=true}catch{storage=false}}
 const total=lessons.reduce((a,x)=>a+x.items.length,0);
 const count=()=>lessons.reduce((a,x)=>a+x.items.filter((q,i)=>progress.done[x.id+'-'+i]).length,0);
 const lessonCount=x=>x.items.filter((_,i)=>progress.done[x.id+'-'+i]).length;
 const independent=()=>lessons.reduce((a,x)=>a+x.items.filter((_,i)=>progress.done[x.id+'-'+i]==='self').length,0);
 const pathButtons=(home=false)=>'<div class="begin-paths">'+paths.map((p,i)=>'<button class="begin-path" data-bpath="'+i+'"><span class="begin-icon" aria-hidden="true">'+p.icon+'</span><span><strong>'+esc(p.title)+'</strong><small>'+esc(p.desc)+'</small></span><span aria-hidden="true">›</span></button>').join('')+'</div>';
 function homeHTML(){return '<section class="begin-entry"><div class="begin-intro"><div><h2>Nieuw met schaken?</h2><p>Leer rustig spelen, stap voor stap. Kies waar jij wilt beginnen.</p></div><button id="beginOverview" class="secondary">Beginnersschool ›</button></div>'+pathButtons(true)+'</section>'}
 function bindHome(){document.querySelectorAll('[data-bpath]').forEach(x=>x.onclick=()=>openPath(+x.dataset.bpath));document.getElementById('beginOverview')?.addEventListener('click',()=>{l=null;go('beginner')})}
 function openPath(i){const p=paths[i];if(!p)return; l=p.start;j=0;load();go('beginner')}
 function overview(){l=null;render();showTop()}
 function openLesson(i,n=0){l=i;j=n;load();render();showTop()}
 function load(){position=null;selected=-1;hint=0;solved=false;assisted=j===0;feedback=null;lastMove=null;chosen=null;const q=lessons[l].items[j];if(q.fen)position=parse(q.fen);progress.last={l,j};save()}
 function mark(help){const id=lessons[l].id+'-'+j;if(progress.done[id]!=='self')progress.done[id]=help?'help':'self';progress.last=j+1<lessons[l].items.length?{l,j:j+1}:l+1<lessons.length?{l:l+1,j:0}:{l,j};save()}
 function solvedNow(q,help=false){solved=true;assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'Zo werkt het':j===0?'Mooi, dat is het!':'Goed gedaan!',body:q.why};}
 function focusSquare(i){document.querySelector('[data-bs="'+i+'"]')?.focus({preventScroll:true})}
 function board(q){
  if(!position)return '';
  const isExample=j===0,show=hint>0||isExample;
  const ans=q.answer?.[0]||'',origin=q.kind==='move'?idx(ans.slice(0,2)):-1,dest=q.kind==='move'?idx(ans.slice(2,4)):q.kind==='tap'?idx(ans):-1;
  const showDest=(isExample||hint>1)&&!solved;
  let candidates=selected<0||(!show&&l>=7)?[]:legal(position).filter(m=>m.f===selected).map(m=>m.t);
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Opgelost':q.kind==='move'?(position.c==='w'?'Wit aan zet':'Zwart aan zet'):'Kijk naar het bord')+'</strong><span>Wit onderaan</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'witte ':'zwarte ')+pieceNames[p.toUpperCase()]:' leeg');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Tik eerst op je stuk en daarna op het doelveld.':q.kind==='tap'?'Tik op het gevraagde veld.':'Lees de stelling en kies een antwoord.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{showFeedback('warning','Bijna!','Kijk nog eens naar het bord. '+q.hint);assisted=true}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Kies eerst je eigen stuk','Tik op het stuk dat je wilt verplaatsen.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Dat kan nog niet','Deze zet is niet toegestaan. '+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Dat is een legale zet, maar nog niet het doel',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Probeer het nog eens',q.hint)}}
 function help(){if(solved)return;assisted=true;hint=Math.min(2,hint+1);const q=lessons[l].items[j];showFeedback('','Een kleine tip',q.hint+(q.kind==='move'&&hint===2?' Het doelveld is nu gemarkeerd.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false)}
 function next(){if(!solved)return;if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length){l++;j=0;load();render();showTop()}else{overview()}}
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  const valid=progress.last&&lessons[progress.last.l]?.items[progress.last.j];
  const pct=Math.round(count()/total*100);
  el.innerHTML='<div class="begin-course"><div class="hero"><div><div class="eyebrow">Beginnersschool</div><h1>Schaken vanaf het begin</h1></div></div><section class="panel begin-summary"><div><strong>Jouw basiskennis</strong><p>'+count()+' van '+total+' opdrachten afgerond · '+independent()+' zelfstandig</p><div class="progressbar"><i style="width:'+pct+'%"></i></div></div>'+(valid?'<button id="bresume" class="primary">Verder oefenen ›</button>':'')+'</section><h2 class="begin-h2">Waar wil je beginnen?</h2>'+pathButtons()+'<h2 class="begin-h2">Alle lessen</h2><div class="begin-lessons">'+lessons.map((x,i)=>'<button class="begin-lesson" data-blesson="'+i+'"><span class="begin-icon" aria-hidden="true">'+x.icon+'</span><span><strong>'+esc(x.title)+'</strong><small>'+lessonCount(x)+' / '+x.items.length+' afgerond</small></span><span class="begin-check">'+(lessonCount(x)===x.items.length?'✓':'›')+'</span></button>').join('')+'</div><p class="begin-note">Je mag elke les opnieuw doen of overslaan. Je beginnersvoortgang blijft op dit toestel, apart van je gewone academievoortgang.'+(storage?'':' Browseropslag is niet beschikbaar.')+'</p><button id="bhome" class="secondary">Naar gewone training</button></div>';
  bindHome();el.querySelectorAll('[data-blesson]').forEach(x=>x.onclick=()=>openLesson(+x.dataset.blesson));el.querySelector('#bresume')?.addEventListener('click',()=>openLesson(progress.last.l,progress.last.j));el.querySelector('#bhome').onclick=()=>go('home');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Samen oefenen':'Jij bent aan de beurt',body:j===0?'Lees de uitleg en volg de gemarkeerde velden of kies het antwoord.':'Neem rustig de tijd. Een fout is een kans om te leren.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">‹ Alle beginnerslessen</button><span>Les '+(l+1)+' van '+lessons.length+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Voorbeeld':'Oefening '+i)+'</span>').join('')+'</div></div><section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="De Ridder in harnas"></span><div class="begin-theory-copy"><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Onthoud:</strong> '+esc(lesson.rule)+'</div></div></section><div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+esc(q.prompt)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Begeleid voorbeeld':'Oefening '+j+' van '+(lesson.items.length-1))+'</div><h2>'+esc(q.prompt)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(j+1===lesson.items.length?(l+1===lessons.length?'Naar het overzicht':'Volgende les ›'):'Volgende oefening ›')+'</button><button id="bretry" class="secondary">Nog eens doen</button>':'<button id="bhint" class="secondary">Geef me een tip</button><button id="bsolution" class="ghost">Toon oplossing</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Afgerond met hulp. Probeer gerust opnieuw zonder hulp.':'Zelfstandig opgelost.')+'</p>':'')+'</section></div></div>';
 el.querySelector('#boverview').onclick=overview;el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();
 }
 return {render,homeHTML,bindHome,reset:()=>{l=null},pathButtons,openPath};
}

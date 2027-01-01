/* Schaakacademie.be — rustige, originele basislessen. Geen effecten op XP of toetsen. */
import {huntLevels,huntMoves,huntStart,huntStep,danger,par} from './lesspellen.mjs?v=a8862d92';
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
 {id:'bord',title:'Het bord en de stukken',icon:'♟',intro:'Een schaakbord heeft 64 vakjes, die we velden noemen. Wit begint altijd. De letters a tot h en de cijfers 1 tot 8 vertellen je waar elk stuk staat. Rechtsonder is het veld licht van kleur.',rule:'Een veld heeft een letter en een cijfer. De witte dame begint op een licht veld, de zwarte dame op een donker veld.',items:[
 tap(START,'Klik of tik op de witte koning op e1.','e1','De witte koning staat op de onderste rij, naast de dame.','De witte koning begint op e1.'),
 tap(START,'Klik of tik op de witte dame.','d1','Zoek de dame naast de koning, op een licht veld.','De witte dame begint op d1, een licht veld. De zwarte dame begint op d8, een donker veld.'),
 quiz('Welke kleur mag als eerste zetten?',['Wit','Zwart','De jongste speler'],0,'Denk aan de regel over wie begint.','Wit begint altijd. Daarna zetten wit en zwart om de beurt.') ]},
 {id:'toren',title:'De toren',icon:'♜',intro:'De toren beweegt recht vooruit, achteruit, naar links of naar rechts. Hij mag zo ver gaan als hij wil, zolang er geen stuk in de weg staat.',rule:'De toren gaat recht, nooit schuin.',items:[
 move(mini({d4:'R'}),'Breng de witte toren van d4 naar d7.','d4d7','Blijf op de velden met de letter d.','De toren gaat drie velden recht naar boven.'),
 move(mini({b3:'R'}),'Breng de toren naar g3.','b3g3','Ga naar rechts op dezelfde rij.','De toren mag opzij bewegen zolang de weg vrij is.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Sla de zwarte pion met je toren.','d4g4','Boven de toren staat een witte pion in de weg. Kijk naar rechts.','De toren neemt de zwarte pion op g4. Hij kan niet over de witte pion springen.') ]},
 {id:'loper',title:'De loper',icon:'♝',intro:'De loper beweegt schuin. Zo’n schuine lijn over het bord heet een diagonaal. Een loper mag zo ver gaan als hij wil, zolang de weg vrij is.',rule:'Een loper blijft altijd op velden van dezelfde kleur.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Breng de loper naar f6.','d4f6','Ga twee velden schuin naar rechtsboven.','De loper gaat in een rechte schuine lijn van d4 naar f6.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Breng de loper naar e5.','b2e5','Volg de lijn c3, d4 en e5.','De loper blijft op dezelfde kleur.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Sla de zwarte pion met de loper.','c3e5','Kijk schuin vanaf je loper. Is de weg naar de zwarte pion vrij?','De loper slaat de pion op e5. Hij kan niet over de witte pion op b4 springen.') ]},
 {id:'dame',title:'De dame',icon:'♛',intro:'De dame kan bewegen zoals een toren én zoals een loper: recht of schuin. Ze mag zo ver gaan als ze wil, maar kan niet over andere stukken springen.',rule:'Recht of schuin; de weg moet vrij zijn.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Verplaats de dame naar f6.','c3f6','De dame mag schuin zoals de loper.','De dame beweegt drie velden schuin.'),
 move(mini({d3:'Q'}),'Verplaats de dame naar d7.','d3d7','De dame mag recht zoals de toren.','De dame kan ook recht omhoog bewegen.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Sla het zwarte paard.','c4f4','Kijk naar rechts op dezelfde rij.','De dame slaat het paard op f4 zonder over een stuk te springen.') ]},
 {id:'paard',title:'Het paard',icon:'♞',intro:'Het paard maakt een L-sprong: twee velden recht en dan één veld opzij. Het is het enige stuk dat over andere stukken mag springen.',rule:'Twee velden recht, één opzij. Het paard eindigt altijd op een veld van de andere kleur.',items:[
 move(mini({d4:'N'}),'Spring van d4 naar f5.','d4f5','Twee naar rechts en één omhoog.','Dat is een L-sprong: twee velden plus één.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Spring met het witte paard naar f3.','g1f3','Twee omhoog en één naar links.','Het paard kan over de pionnen springen.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Sla de zwarte toren met je paard.','d4f5','Tel twee velden naar rechts en één omhoog.','Het paard slaat de zwarte toren op f5. Het mag over andere stukken springen.') ]},
 {id:'koning',title:'De koning',icon:'♚',intro:'De koning mag één veld recht of schuin bewegen. Hij mag nooit naar een veld waarop hij aangevallen wordt. Daarom mogen twee koningen nooit naast elkaar staan.',rule:'Eén veld per zet, alleen naar een veilig veld.',items:[
 move(P({e3:'K',h8:'k'}),'Stap met de koning naar e4.','e3e4','Eén veld recht omhoog.','e4 is vrij en niet aangevallen.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Stap met de koning naar d4.','e3d4','De zwarte toren valt de velden op de f-lijn aan. Kijk naar een ander veld.','Op d4 staat de koning veilig. De zwarte toren valt f3 en f4 aan.'),
 quiz('Mogen de twee koningen naast elkaar staan?',['Ja','Nee'],1,'Een koning valt de velden direct rondom hem aan.','Nee: elke koning zou dan de andere koning aanvallen.') ]},
 {id:'pion',title:'De pion',icon:'♟',intro:'Een witte pion beweegt richting rij 8, een zwarte richting rij 1. Een pion gaat één leeg veld vooruit. Bij zijn eerste zet mag hij ook twee velden vooruit, als beide leeg zijn. Een pion slaat één veld schuin vooruit.',rule:'Recht vooruit bewegen, schuin vooruit slaan. Nooit achteruit.',items:[
 move(mini({e2:'P'}),'Zet de witte pion twee velden vooruit.','e2e4','De witte pion staat nog op zijn startveld. Zijn eerste zet mag twee velden zijn.','e2-e4 mag omdat e3 en e4 leeg zijn.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Sla het zwarte paard met de pion.','d4e5','Een pion slaat schuin, niet recht vooruit.','De pion slaat op e5. De zwarte pion op d5 blokkeert de weg rechtdoor.'),
 move(mini({d7:'p'},'b'),'Zet de zwarte pion twee velden vooruit.','d7d5','Een zwarte pion beweegt naar rij 1.','De zwarte pion mag bij zijn eerste zet van d7 naar d5 gaan, omdat d6 en d5 leeg zijn.') ]},
 {id:'materiaal',title:'Slaan en materiaal',icon:'♜',intro:'Een stuk slaan betekent dat je jouw stuk op het veld van een stuk van je tegenstander zet en dat stuk wegneemt. Om stukken te vergelijken, gebruiken we punten: pion 1, paard 3, loper 3, toren 5 en dame 9. Je mag de koning van je tegenstander nooit slaan.',rule:'Kijk eerst of je stuk veilig staat nadat je hebt geslagen.',items:[
 move(mini({b3:'R',b6:'n'}),'Sla het zwarte paard met je toren.','b3b6','De toren gaat recht omhoog.','Je wint een paard van 3 punten. Zwart kan je toren niet meteen terugslaan.'),
 quiz('Welk stuk is het meest waard?',['Een paard','Een toren','Een pion'],1,'Denk aan de punten die elk stuk waard is.','Een toren is 5 punten waard, een paard 3 en een pion 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Sla het stuk dat de meeste punten waard is, zonder dat je dame meteen geslagen kan worden.',['d4g4'],'Vergelijk hoeveel punten de zwarte toren en de zwarte pion waard zijn.','Je dame slaat de toren op g4 en kan niet meteen worden geslagen. Je wint 5 punten.') ]},
 {id:'dreiging',title:'Aangevallen en gedekt',icon:'♝',intro:'Een stuk is aangevallen als een stuk van je tegenstander het kan slaan. Een stuk is gedekt als een van je eigen stukken het beschermt en kan terugslaan. Kijk vóór elke zet welke stukken gevaar lopen.',rule:'Welke van mijn stukken kan mijn tegenstander slaan?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Welk zwart stuk wordt aangevallen door de witte toren?','d7','Kijk recht omhoog vanaf de witte toren.','De witte toren valt het zwarte paard op d7 aan.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Welk wit stuk wordt aangevallen door de zwarte toren?','d2','Kijk vanaf de zwarte toren recht naar beneden.','Het paard op d2 is aangevallen.'),
 quiz('Wit wil met de toren de zwarte pion op e5 slaan. Welk zwart stuk kan dan terugslaan?',['De zwarte loper','Geen enkel stuk','De zwarte koning'],0,'Kijk welk zwart stuk schuin naar e5 kan bewegen.','De zwarte loper beschermt de pion op e5. Als wit die pion slaat, kan de loper de toren slaan.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Veilig stukken winnen',icon:'♜',intro:'Je kunt soms een stuk van je tegenstander slaan zonder zelf een stuk te verliezen. Kijk altijd of jouw stuk na het slaan veilig staat.',rule:'Kun je het stuk slaan zonder dat de tegenstander meteen terugslaat?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Sla het zwarte paard zonder je toren te verliezen.','d4d6','Het paard op d6 wordt niet beschermd. De pion op g4 wel: de pion op h5 kan daar terugslaan.','Je toren slaat het paard veilig op d6. Als je in plaats daarvan g4 slaat, kan de pion op h5 terugnemen.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Sla de zwarte toren zonder je loper te verliezen.','c3f6','Kijk schuin omhoog vanaf je loper.','Je wint een toren van 5 punten en je loper blijft veilig.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Sla met je paard het stuk dat de meeste punten waard is. Zorg dat je paard veilig blijft.','c4e5','Vergelijk de punten van de zwarte stukken die je paard kan slaan.','Je wint de zwarte dame van 9 punten zonder je paard te verliezen.') ]},
 {id:'verdedigen',title:'Red je bedreigde stuk',icon:'♞',intro:'Als je tegenstander een van je stukken kan slaan, kun je het vaak redden. Verplaats je stuk naar een veilig veld, sla het aanvallende stuk of zet iets tussen de twee stukken.',rule:'Kijk welk stuk gevaar loopt en of het na je zet veilig staat.',items:[
 move(mini({d4:'N',d7:'r'}),'De zwarte toren valt je paard aan. Zet je paard op een veilig veld.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Je paard kan van de d-lijn wegspringen.','Je paard staat niet meer op de d-lijn. De zwarte toren kan het niet meer slaan.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'De zwarte toren valt je loper aan. Zet je loper op een veilig veld.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'Ga schuin weg van de b-lijn en kijk of je loper niet op een nieuw aangevallen veld komt.','Je loper staat veilig. Geen zwart stuk kan hem meteen slaan.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'De zwarte pion op f5 valt je toren aan. Sla met je toren een zwart stuk zodat je toren veilig staat.','e4e7','De toren kan omhoog naar het paard.','Je toren slaat het paard op e7. De zwarte pion kan je toren daar niet slaan.') ]},
 {id:'schaak',title:'Schaak herkennen en opheffen',icon:'♚',intro:'Je staat schaak als je koning wordt aangevallen. Je moet het schaak meteen opheffen. Dat kan door je koning weg te zetten, het aanvallende stuk te slaan of een stuk tussen de aanvaller en je koning te plaatsen.',rule:'Sta je schaak? Zorg dat je koning na je zet veilig staat.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Welk zwart stuk geeft schaak?','e7','Volg de rechte lijn vanaf je koning.','De toren op e7 valt de koning op e1 aan.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Breng je koning naar een veilig veld.',['e1d1','e1d2','e1f1','e1f2'],'Zet de koning naar links of naar rechts.','Je koning staat niet meer op de lijn van de zwarte toren en is veilig.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Gebruik je loper om het schaak op te heffen. Zet hem op e5.','c3e5','De loper kan tussen de zwarte toren en jouw koning gaan staan.','De loper staat tussen de zwarte toren en de witte koning. De koning staat niet meer schaak.') ]},
 {id:'mat',title:'Je eerste schaakmat',icon:'♛',intro:'Schaakmat betekent dat de koning schaak staat en dat geen enkele toegestane zet het schaak kan opheffen. De partij is dan afgelopen. Bij pat staat de koning niet schaak, maar kan de speler geen enkele toegestane zet doen. Dat is gelijkspel, ook remise genoemd.',rule:'Schaakmat: de koning kan niet weg, het aanvallende stuk kan niet worden geslagen en de aanval kan niet worden geblokkeerd.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Zet mat met de dame op g7.','g6g7','De witte koning beschermt de dame op g7. Kan de zwarte koning dan nog ergens heen?','Schaakmat! De zwarte koning kan niet naar h7 of g8 en kan de dame niet slaan, omdat de witte koning haar beschermt.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Geef mat met de toren op a8.','a1a8','De zwarte koning zit vast achter zijn eigen pionnen. Zet je toren op de bovenste rij.','Je toren geeft schaak langs rij 8. De koning kan niet ontsnappen: g8 is aangevallen en op g7 en h7 staan zijn eigen pionnen. Dit heet achterste-rijmat.'), 
 quiz('Wanneer is het schaakmat?',['De koning staat schaak en geen enkele zet kan dat opheffen','De speler kan geen zet doen maar staat niet schaak','De koning staat schaak maar kan nog ontsnappen'],0,'Bij mat staat de koning echt schaak.','Bij schaakmat staat de koning schaak en kun je dat niet meer oplossen. Als je geen zet kunt doen maar niet schaak staat, is het pat.') ]},
 {id:'beginstelling',title:'Je eerste partij',icon:'♞',intro:'Begin je partij door met een pion naar het midden van het bord te spelen. Breng je paarden en lopers in het spel en zorg dat je koning veilig staat. Je hoeft nog geen openingszetten uit je hoofd te leren.',rule:'Kijk vóór elke zet of je koning of een van je stukken gevaar loopt.',items:[
 move(START,'Zet een van de twee witte middelste pionnen twee velden vooruit.',['e2e4','d2d4'],'Kijk naar de witte pionnen op d2 en e2.','Je pion helpt het midden van het bord onder controle te houden en maakt ruimte voor je andere stukken.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Zet het witte paard naast je koning op f3.','g1f3','Het paard springt over de eigen pionnen.','Je paard staat in het spel en valt de zwarte pion op e5 aan.'),
 quiz('Wat is een goede gewoonte vóór iedere zet?',['De dame zo snel mogelijk naar buiten brengen','Kijken of mijn koning of andere stukken aangevallen worden','Alleen kijken naar je eigen volgende zet'],1,'Wat kan je tegenstander na jouw zet doen?','Door te kijken wat je tegenstander kan slaan, voorkom je veel fouten.') ]},
 {id:'bijzonder',title:'Speciale regels',icon:'♔',intro:'Er zijn drie bijzondere zetten. Rokade: je koning gaat twee velden naar zijn toren en die toren komt naast hem aan de andere kant. Ze mogen nog niet verplaatst zijn en er mag niets tussen staan. Je koning mag daarbij niet schaak staan, over een aangevallen veld gaan of op een aangevallen veld eindigen. Promotie: een pion op de laatste rij verandert in een dame, toren, loper of paard. En passant: als een pion van je tegenstander bij zijn eerste zet twee velden vooruitgaat en naast jouw pion eindigt, mag je die pion meteen schuin slaan alsof hij maar één veld vooruitging.',rule:'Rokeren, promotie en en passant hebben eigen regels.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Doe de korte rokade: zet de witte koning twee velden naar rechts.','e1g1','Klik op e1, daarna op g1. De toren gaat vanzelf naar f1.','De koning eindigt veilig op g1 en de toren komt op f1. De weg was vrij en de koning ging niet over een aangevallen veld.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Zet de witte pion op de laatste rij en maak er een dame van.','e7e8q','Zet de pion op e8. In deze oefening verandert hij automatisch in een dame.','De pion bereikt de laatste rij en wordt een dame. In een echte partij mag je ook een toren, loper of paard kiezen.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Zwart heeft zijn pion net twee velden verplaatst, van d7 naar d5. Sla die pion en passant met je witte pion.','e5d6','Verplaats je witte pion schuin naar het lege veld d6, alsof de zwarte pion maar één veld vooruit was gegaan.','De zwarte pion op d5 wordt geslagen. En passant mag alleen bij je eerstvolgende zet na de pionzet van twee velden.') ]},
 {id:'vork',title:'Een eerste dubbele aanval',icon:'♞',intro:'Met een dubbele aanval val je met één zet twee stukken aan. Een paard kan dat heel goed. Als een van de stukken de koning is, moet de tegenstander eerst het schaak opheffen.',rule:'Val twee stukken tegelijk aan met één veilige zet.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Zet het paard op d6 en val zo de zwarte koning en toren aan.','e4d6','Kijk welke twee zwarte stukken je paard vanaf d6 aanvalt.','Je paard valt de koning op f7 en de toren op e8 aan. Zwart moet eerst het schaak opheffen.'), 
 quiz('Waarom is een dubbele aanval handig?',['De tegenstander kan vaak maar één doel redden','Je mag twee stukken tegelijk slaan','Je mag de koning slaan'],0,'Elke speler mag maar één zet doen.','De tegenstander kan vaak maar één stuk redden. Daardoor kun jij soms het andere stuk slaan.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Zet je paard zo dat het tegelijk de zwarte koning en toren aanvalt.','b5c7','Vanaf c7 kan het paard zowel a8 als e8 bereiken.','Je paard op c7 geeft schaak aan de zwarte koning en valt ook de toren aan. Zo’n dubbele aanval met een paard noemen we een paardenvork.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'De aftrekaanval',icon:'♝',intro:'Soms doet het stuk dat je verzet niet het echte werk, maar het stuk erachter. Je opent een lijn en valt zo twee dingen tegelijk aan. Geeft het voorste stuk ook nog schaak, dan heeft je tegenstander geen tijd om zijn dame te redden.',rule:'Zoek een stuk dat voor je eigen toren, loper of dame staat. Kan het met schaak weg?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Win de dame met een aftrekaanval.',['d3h7'],'Je loper staat voor je toren. Welke zet met de loper geeft schaak?','De loper offert zich met schaak op h7. De koning moet iets doen, en intussen slaat je toren de dame op d6.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Offer je dame! Deze stelling is echt gespeeld: Réti tegen Tartakower, Wenen 1910.',['d3d8'],'Lok de koning naar d8. Kijk dan wat je loper en je toren samen kunnen.','De koning moet slaan. Daarna gaat de loper met dubbelschaak weg, en volgt schaakmat in twee zetten.'),
 quiz('Waarom is dubbelschaak zo sterk?',['Je mag twee zetten doen','Alleen een koningszet helpt nog','Je wint altijd de dame'],1,'Kun je twee aanvallers tegelijk slaan of tegenhouden?','Slaan of ertussen zetten werkt maar tegen één aanvaller. Bij twee tegelijk moet de koning zelf weg.')]},
 {id:'spies',pro:true,title:'De spies',icon:'♜',intro:'Bij een spies val je een belangrijk stuk aan, en staat er een ander stuk achter op dezelfde lijn. Het voorste stuk moet weg, en dan sla je het achterste. Het is dus een omgekeerde penning.',rule:'Staat de koning op één lijn met een ander stuk? Geef dan schaak langs die lijn.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Geef schaak en win zo de dame.',['a1e1'],'De koning en de dame staan allebei op de e-lijn.','De koning moet van de lijn weg, en je toren slaat de dame op e8.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Win de toren met je loper.',['b1a2'],'Trek een schuine lijn door de koning naar de toren. Waar begint ze?','Vanaf a2 geeft je loper schaak. Gaat de koning weg, dan is de toren op g8 van jou.'),
 quiz('Wat is het verschil tussen een penning en een spies?',['Bij een spies staat het belangrijkste stuk vooraan','Een spies kan alleen met een paard','Er is geen verschil'],0,'Kijk wie er vooraan staat.','Bij een penning staat het minst belangrijke stuk vooraan en mag het niet weg. Bij een spies staat het belangrijkste vooraan en moet het weg.')]},
 {id:'lokken',pro:true,title:'Lokken en weglokken',icon:'♛',intro:'Soms offer je een stuk om een vijandelijk stuk naar een slecht veld te lokken, of juist weg van een belangrijke taak. Het offer kost punten, maar wat daarna komt is veel meer waard.',rule:'Vraag je af: op welk veld wil ik zijn koning of dame hebben?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Zet mat in twee. Durf je?',['c4g8'],'De koning zit in de hoek. Alleen g8 is nog vrij. Maak dat veld dicht!','De toren moet de dame op g8 slaan. Dan zit de koning klem en geeft je paard mat op f7. Dit heet stikmat.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Win de dame met een torenoffer.',['h1h8'],'De koning beschermt zijn dame. Lok hem weg.','De koning moet slaan op h8 en laat zijn dame alleen. Je slaat ze op f8, met schaak.'),
 quiz('Je biedt een stuk aan. Wanneer is dat een goed offer?',['Als het er mooi uitziet','Als je tegenstander niet oplet','Als je al hebt gezien wat er daarna komt'],2,'Een offer is geen gok.','Reken eerst uit wat er gebeurt als het offer wordt aangenomen, en ook als het wordt geweigerd.')]},
 {id:'bewaker',pro:true,title:'De bewaker weghalen',icon:'♞',intro:'Een stuk dat goed beschermd staat, lijkt veilig. Maar wie beschermt het? Sla die bewaker of jaag hem weg, en het stuk erachter staat er opeens alleen voor.',rule:'Vraag bij elk beschermd stuk: wie is de bewaker, en kan ik hem slaan?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Win een stuk door eerst de bewaker te slaan.',['b5c6'],'Je paard wil slaan op d4. Wie beschermt dat veld?','Het paard op c6 was de enige bewaker. Zwart kan niet én terugslaan én zijn loper redden.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','Zet mat in twee: wie bewaakt h7?',['d5f6'],'Je dame en je loper kijken allebei naar h7. Eén paard houdt ze tegen.','Je slaat de bewaker op f6. Wat zwart ook terugslaat, je dame geeft mat op h7.'),
 quiz('Een stuk wordt één keer aangevallen en één keer beschermd. Hoe win je het?',['Meteen slaan','Nog een aanvaller erbij, of de bewaker weg','Wachten tot het weggaat'],1,'Tel de aanvallers en de bewakers.','Je wint het stuk pas als er meer aanvallers zijn dan bewakers.')]},
 {id:'tussen',pro:true,title:'De tussenzet',icon:'♞',intro:'Je tegenstander slaat iets en verwacht dat je meteen terugslaat. Maar moet dat wel? Soms heb je eerst een sterkere zet: schaak, mat of een nog grotere dreiging. Daarna sla je alsnog terug.',rule:'Vóór je terugslaat: is er eerst een schaakzet?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','Zwart sloeg net je dame. Sla niet terug, maar zet mat in twee!',['c4f7'],'Drie lichte stukken staan klaar rond de koning. Begin met een schaak op f7.','De koning kan alleen naar e7, en dan geeft het paard mat op d5. Dit is het beroemde mat van Légal.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','De dames zijn net geruild en jij mag terugslaan. Maar er kan eerst iets beters.',['d5e7'],'Welk stuk kan slaan én schaak geven?','Je paard slaat eerst de loper op e7 met schaak. Daarna sla je rustig de dame op d1. Eén stuk winst!'),
 quiz('Waarom werkt een tussenzet meestal met schaak?',['Op schaak moet je tegenstander reageren','Schaak is extra punten waard','Anders is de zet verboden'],0,'Wat moet je tegenstander doen als hij schaak staat?','Bij schaak heeft je tegenstander geen tijd om zijn eigen dreiging uit te voeren. Zo verlies jij niets.')]},
 {id:'rij',pro:true,title:'De zwakke achterste rij',icon:'♜',intro:'Na de rokade staat de koning vaak achter drie pionnen. Veilig, maar ook opgesloten! Komt er een toren of dame op de achterste rij, dan is het mat. Alles draait dus om de vraag: wie bewaakt die rij?',rule:'Maak op tijd een luchtgaatje voor je koning, bijvoorbeeld met de h-pion.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Zet mat in twee, met een dame-offer.',['b2b8'],'Wie bewaakt b8? En wie kijkt er mee vanaf b1?','De toren moet slaan op b8, en jouw toren slaat terug met mat.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','Opnieuw mat in twee. Durf je het weer?',['e2e8'],'De zwarte dame moet in haar eentje de achterste rij bewaken.','Je dame offert zich op e8. Na het slaan komt je toren, en de koning heeft geen luchtgaatje.'),
 quiz('Hoe voorkom je mat op de achterste rij?',['Je koning naar het midden brengen','Alle torens ruilen, wat het ook kost','Een pion voor de koning één veld vooruit'],2,'De koning heeft een uitweg nodig.','Zo’n luchtgaatje kost één zet en redt later de hele partij. Doe het als je even niets dringends hebt.')]},
 {id:'aanval',pro:true,title:'De koningsaanval',icon:'♝',intro:'De beste aanval gebeurt niet met één stuk, maar met drie of vier. Breng ze eerst in de buurt van de koning. Pas dan sla je de muur van pionnen kapot, soms met een offer.',rule:'Tel de aanvallers en de verdedigers rond de koning. Heb jij er meer? Dan mag je durven.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','Het Griekse geschenk: offer je loper.',['d3h7'],'Je paard kan straks naar g5 en je dame naar h5. Hoe lok je de koning naar buiten?','Na het slaan op h7 volgt een paardschaak op g5. Daarna komt je dame erbij en heeft de koning geen muur meer.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','De koning ging terug naar g8. Breng je dame erbij!',['d1h5','d1d3'],'Vanaf welk veld dreigt je dame mat op h7?','Nu dreigt mat op h7, en zwart moet veel materiaal geven om dat tegen te houden.'),
 quiz('Wanneer is het Griekse geschenk meestal sterk?',['Altijd als de koning gerokeerd heeft','Als mijn paard én mijn dame snel mee kunnen doen','Als ik achtersta'],1,'Een loper alleen geeft geen mat.','Zonder hulp heb je gewoon een loper weggegeven. Reken dus eerst: paard naar g5, dame naar h5, en wat dan?')]},
 {id:'eind',pro:true,title:'Eindspel: koning en pion',icon:'♚',intro:'Als bijna alles van het bord is, wordt de koning een vechter. Zet hem vóór je pion en zorg dat hij recht tegenover de andere koning staat, met één veld ertussen. Is je tegenstander dan aan zet, dan moet hij wijken. Dat heet oppositie.',rule:'Koning eerst, pion erachteraan.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Slechts één zet wint. Welke?',['d2e3'],'Ga met je koning recht tegenover de zwarte koning staan.','Op e3 heb je de oppositie. Zwart moet opzij, en jouw koning wandelt vooruit.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Drie tegen drie, en geen koning kan nog helpen. Breek door!',['b5b6'],'Offer eerst de middelste pion.','Welke pion zwart ook gebruikt om te slaan, er komt een weg vrij. Eén van jouw pionnen wordt dame.'),
 quiz('Waar hoort je toren in een eindspel met een vrijpion?',['Achter de vrijpion','Vóór de vrijpion','Naast de koning'],0,'Hoe verder de pion loopt, hoe meer ruimte de toren krijgt. Van welke kant?','Achter de pion duwt je toren hem vooruit en krijgt hij steeds meer ruimte. Ervoor staat hij in de weg.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','Blub! Wat een mooi tegelvloertje. Waar mag mijn ufo landen?','Elk vakje heeft een naam, Blub: een letter en een cijfer. Wie die kent, vindt altijd zijn landingsplaats.'],
 toren:['bliep','Bliep. Vraag: kan de toren een hoekje afsnijden?','Nee, Bliep. Een toren rijdt als een trein: rechtdoor of opzij. Een bocht nemen kost een nieuwe zet.'],
 loper:['vonk','GRRR! Waarom mag die loper niet gewoon RECHTDOOR?','Omdat schuin zijn kracht is, Vonk. En weet je wat grappig is? Hij komt zijn hele leven nooit op de andere kleur.'],
 dame:['kosma','Wij vermoeden dat de dame alles mag. Zij is tenslotte bijna een koningin.','Bijna alles, Majesteit. Recht én schuin, zo ver ze wil. Maar springen kan ze niet.'],
 paard:['kwak','Kwaaak! Eindelijk een stuk dat kan springen! Hoe ver springt het?','Altijd even ver, Kwak: twee velden recht en één opzij. Zie je de letter L?'],
 koning:['piep','Waarom doet de koning maar één stapje? Is hij ook een beetje bang?','Hij is vooral voorzichtig, Piep. Raakt hij gevangen, dan is het spel voorbij. Daarom kijkt hij goed waar hij loopt.'],
 pion:['blub','Zo klein! Doet een pion eigenlijk wel iets, blub?','Kleine pion, grote dromen, Blub. Haalt hij de overkant, dan mag hij een dame worden.'],
 materiaal:['bliep','Berekening: drie pionnen zijn mooier dan één toren. Klopt dat?','Tel de punten, Bliep: drie pionnen zijn 3 punten, een toren is er 5. Jij kunt toch zo goed rekenen?'],
 dreiging:['piep','Hoe weet ik of er iets engs aankomt?','Goede vraag, Piep. Kijk na elke zet van de ander: welk stuk van mij kan hij nu slaan?'],
 veilig:['vonk','Ik sla ALTIJD! ALLES! Dat is toch slim?','Alleen als niemand terugslaat, Vonk. Eerst kijken, dan happen.'],
 verdedigen:['piep','Als ze mijn paard aanvallen, loop ik het liefst hard weg. Mag dat?','Zeker, Piep. Weglopen mag. Maar je kunt ook terugslaan, of er iets tussen zetten.'],
 schaak:['oehoe','Een klassieke vraag, collega: op hoeveel manieren ontsnapt men aan schaak?','Drie, professor: weglopen, slaan of ertussen zetten. Meer zijn er niet.'],
 mat:['kosma','Wij willen de koning van de ander. Mogen wij hem slaan?','Dat hoeft niet, Majesteit. Kan hij nergens meer heen, dan heeft u al gewonnen. Dat heet schaakmat.'],
 beginstelling:['oehoe','Mijn leerlingen beginnen graag met de randpion. Wat raadt u aan?','Het midden, professor. En dan de paarden en lopers erbij. Een leger dat slaapt, wint niet.'],
 bijzonder:['blub','Blub?! De koning en de toren zetten tegelijk? Is dat geen valsspelen?','Het mag echt, Blub. Eén keer per partij, en alleen als de weg vrij en veilig is. Dat is de rokade.'],
 vork:['kwak','Kwak! Kan mijn paard twee hapjes tegelijk aanvallen?','Dat kan, Kwak. En de ander mag er maar één redden. Daarom noemen we het een vork!'],
 aftrek:['fabiaan','Eerst kijkt u naar mijn linkerhand… en dan mist u uw dame! Hoe heet die truc in het schaken?','Een aftrekaanval, Fabiaan. Iedereen kijkt naar het stuk dat beweegt, en het stuk erachter slaat toe.'],
 spies:['joris','Bij ons in de keuken rijgen ze alles aan een spit. Kan dat met schaakstukken ook?','Jazeker. Twee stukken op één lijn, en jouw toren is het spit. Het voorste loopt weg, het achterste is voor jou.'],
 lokken:['isabeau','Drie prinsen kwamen naar mijn toren. Ik zette een taart op de trap. Raad eens waar ze stonden?','Precies waar u ze wilde hebben. Dat is lokken, prinses. Op het bord heet de taart een offer.'],
 bewaker:['machteld','Men fluistert dat die loper alleen veilig is omdat het paard op hem let. Is dat waar?','Helemaal waar, Machteld. Stuur dat paard dus weg, en de loper heeft niemand meer.'],
 tussen:['zwart','Men slaat mij. Ik sla niet terug. Nog niet.','Heel wijs, zwarte collega. Eerst de zet waar niemand op rekent, dan pas de rekening.'],
 rij:['roderik','Mijn poort heeft drie mannen aan de voorkant! Wat kan er nu misgaan?','De achterdeur, Roderik. Als niemand daar staat, loopt de vijand zo naar binnen.'],
 aanval:['kosma','Wij wensen een paleis te bestormen. Hoeveel sterrenschepen sturen wij?','Eén is te weinig, Majesteit. Drie is een aanval. Eerst verzamelen, dan pas door de muur.'],
 eind:['anselmus','Er staat bijna niets meer op het bord. Zullen we bidden, of een stukje kaas eten?','Nu begint het pas, broeder. De koning trekt zijn laarzen aan en loopt zelf naar voren.']
};
const huntTexts={
 toren:['Sterrenjacht met de toren','Pak alle sterren. Lukt het in zo weinig mogelijk zetten?'],loper:['Schuine sterrenjacht','Pak alle sterren met je loper. Soms is een omweg de kortste weg.'],
 dame:['Koninklijke sterrenjacht','Pak alle sterren met je dame. Welke pak je eerst?'],paard:['Springen naar de sterren','Pak alle sterren met je paard. Tel telkens je L-sprong.'],
 koning:['Langs de wachters','Loop met je koning naar de ster. Blijf weg van velden die aangevallen worden!'],pion:['Naar de overkant','Eet alle zwarte stukken op met je pion. Hij slaat alleen schuin vooruit.'],
 materiaal:['Alles opeten','Sla alle zwarte stukken in zo weinig mogelijk zetten.'],dreiging:['Sluip langs de wachters','Pak de sterren, maar land nooit op een aangevallen veld.'],
 veilig:['Eerst kijken, dan happen','Sla alles op. Let op: sommige stukken worden bewaakt. Wie sla je eerst?'],verdedigen:['Het paard ontsnapt','Breng je paard langs de wachters naar de sterren.'],
 schaak:['De koning op de vlucht','Loop met je koning naar de ster zonder ooit schaak te staan.'],vork:['Hongerig paard','Sla alle zwarte stukken met je paard. Kies je sprongen goed.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Laat Blub landen',prompt:'Tik het veld aan waar de ufo van Blub moet landen.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Matmeester','Zet vier keer schaakmat in één zet.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'De pion op h3 beschermt een veld vlak naast de koning.','De dame geeft mat, beschermd door de pion op h3.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'De dame bewaakt de b-lijn. Welk stuk kan er schaak geven op de a-lijn?','De toren geeft schaak en de dame neemt alle vluchtvelden af.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Zoek een schaakzet met je loper.','De loper geeft schaak en de koning kan nergens meer heen.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'Je paard springt over alles heen. Vanwaar valt het de koning aan?','Het paard geeft mat: alle vluchtvelden zijn bezet of bewaakt.']]],
 beginstelling:['Bouw je leger op','Speel de eerste vier zetten van een goede partij. Zwart antwoordt telkens.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Zet de pion voor je koning twee velden vooruit.','Je neemt het midden en geeft je loper en dame ruimte.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'Welk paard kan de pion op e5 aanvallen?','Je paard doet mee en valt meteen iets aan.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Nu je loper. Breng hem naar een actief veld, op rij 4 of 5.','Je loper staat actief en je koning kan straks rokeren.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Breng je koning in veiligheid: twee velden naar rechts.','Je koning staat veilig en je toren doet mee. Zo begint een sterke partij!']]],
 bijzonder:['Trucjes van de ridders','Doe vier bijzondere zetten.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Rokeer naar de andere kant: de koning gaat twee velden naar links.','Dit is de lange rokade: de toren komt op d1, naast de koning.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'Een pion mag ook al slaand de overkant bereiken.','Je slaat het paard én krijgt een nieuwe dame.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'Zwart speelde net h7 naar h5. Sla die pion alsof hij op h6 staat.','En passant: dat mag alleen meteen na de sprong van twee velden.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Nu ben jij zwart. Ook de zwarte koning mag rokeren.','Korte rokade voor zwart: de koning naar g8, de toren naar f8.']]],
 aftrek:['Trek het gordijn open','Win drie keer met een aftrekaanval.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'Welke paardzet geeft schaak en opent de lijn van je toren?','Het paard geeft schaak op g6. Slaat zwart het, dan slaat je toren de dame op e7.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Zoek het veld waar je paard de koning op h7 aanvalt.','Schaak op f6, en je toren kijkt recht naar de dame op d7.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'Dit is de partij van Réti, één zet later. Welke loperzet geeft dubbelschaak én laat geen uitweg?','Dubbelschaak! Gaat de koning naar c7, dan geeft je loper mat op d8. Gaat hij naar e8, dan doet je toren het.']]],
 spies:['Aan het spit','Drie stellingen, drie keer rechtdoor kijken.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Je pion staat klaar om dame te worden, maar je toren staat in de weg. Laat zwart je pion maar slaan!','Slaat zwart de pion op a7, dan geef je schaak op h7 en win je de toren. Slaat hij niet, dan haal je een dame.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'De koning en de toren staan naast elkaar op de bovenste rij.','Schaak op b8. De koning stapt opzij en je slaat de toren op h8.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Je loper zoekt de lange schuine lijn.','Schaak op b2. Achter de koning staat de dame op g7, en die ben je haar zo de baas.']]],
 lokken:['Kom maar hierheen','Twee keer lokken. Eén keer speel jij met zwart.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Biedt je toren aan op de bovenste rij. Waar moet de dame dan heen, en wat kan je paard daarna?','De dame slaat op c8, en je paard geeft op e7 schaak aan koning én dame.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'Ken je de stikmat nog? Nu met zwart.','De toren moet slaan op g1, en je paard geeft mat op f2.']]],
 bewaker:['Zonder lijfwacht','Haal twee keer de bewaker weg. Jij speelt met zwart.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'De loper op d5 wordt maar door één stuk beschermd.','Zonder het paard op c3 is de loper op d5 onbeschermd. Wit kan maar één ding tegelijk.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'Je dame op h5 en je loper op d6 willen naar h2.','De bewaker op f3 is weg. Je dame geeft mat op h2.']]],
 tussen:['Eerst nog even dit','Twee tussenzetten. Eén keer speel jij met zwart.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'Het mat van Légal, laatste zet. Je paard op c3 mag het afmaken.','Mat op d5, terwijl de zwarte loper nog trots op d1 staat, op het veld van je dame.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'Wit sloeg net je dame op d8. Kan je paard eerst iets anders?','Je paard slaat de loper op e2 met schaak. De dame op d8 loopt niet weg.']]],
 rij:['Klop, klop!','Twee keer winnen dankzij de achterste rij.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'Zijn dame op c4 lijkt beschermd door de toren op c8. Maar kan die toren wel weg?','Slaat de toren terug op c4, dan geeft je dame mat op b8.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'Je dame wordt aangevallen op de c-lijn. Reken de hele ruil uit!','Je geeft je dame voor twee torens, en daarna dreigt ook nog mat op c8. Zwart komt te kort.']]],
 aanval:['De genadeslag','Drie beroemde matten. Offer gerust.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Je paard sluit g8 en g6 af. Hoe open je de h-lijn voor je toren?','De koning slaat op h7, je toren komt naar h4: mat. Dit heet het mat van Anastasia.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, Parijs 1858, gespeeld in een loge van de opera. Offer je dame!','Het paard moet slaan op b8, en je toren geeft mat op d8. Misschien wel de bekendste partij ooit.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Je dame en je paard mikken op hetzelfde veld.','Mat op h7. Het paard beschermt je dame, dus de koning kan niets doen.']]],
 eind:['Elke stap telt','Vier eindspelen met telkens maar één goede zet.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Zoek de oppositie.','Op e4 sta je recht tegenover de zwarte koning op e6. Hij moet wijken.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Vergeet je pion even. Welke koningszet houdt de zwarte koning tegen?','Je koning staat voor de pion en de zwarte koning komt er niet door.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'Weer één goede zet. De pion mag nog niet lopen.','Op d3 neem je de oppositie tegenover de koning op d5.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'Een wonder van Réti uit 1921. Je pion lijkt verloren en hun pion onhoudbaar. Toch is het remise!','Je koning loopt schuin en nadert zo beide pionnen tegelijk. Eén van de twee doelen haalt hij altijd.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Ik ben een echte beginner',desc:'Ik leer het bord, de stukken en de spelregels.',start:0,tag:'Begin vanaf nul',icon:'♟'},
 {title:'Ik weet hoe de stukken bewegen',desc:'Ik oefen stukken slaan en beschermen.',start:7,tag:'Leer veilig spelen',icon:'♜'},
 {title:'Ik wil al iets meer doen',desc:'Ik oefen schaak, schaakmat, de eerste zetten en dubbele aanvallen.',start:11,tag:'Eenvoudige tactiek',icon:'♞'}
];
export const beginnerPaths=paths;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'koning',Q:'dame',R:'toren',B:'loper',N:'paard',P:'pion'};
export function createBeginnerCourse({parse,legal,play,code,sq,idx,pieceMarkup,go,showTop,mate,mentorStrip,sfx=()=>{},party=()=>{},gedaan=()=>{}}){
 let game=null;
 let progress={done:{},last:null},l=null,j=0,selected=-1,hint=0,solved=false,assisted=false,feedback=null,position=null,lastMove=null,chosen=null,theoryOpen=true,storage=true;
 try{const p=JSON.parse(localStorage.getItem(key)||'null');if(p&&typeof p.done==='object'&&p.done)progress=p;}catch{storage=false;}
 function save(){try{localStorage.setItem(key,JSON.stringify(progress));storage=true}catch{storage=false}}
 const total=lessons.reduce((a,x)=>a+x.items.length,0);
 const count=()=>lessons.reduce((a,x)=>a+x.items.filter((q,i)=>progress.done[x.id+'-'+i]).length,0);
 const lessonCount=x=>x.items.filter((_,i)=>progress.done[x.id+'-'+i]).length;
 const independent=()=>lessons.reduce((a,x)=>a+x.items.filter((_,i)=>progress.done[x.id+'-'+i]==='self').length,0);
 const pathButtons=()=>'<div class="begin-paths">'+paths.map((p,i)=>'<button class="begin-path" data-bpath="'+i+'"><span class="begin-icon" aria-hidden="true">'+p.icon+'</span><span><strong>'+esc(p.title)+'</strong><small>'+esc(p.desc)+'</small></span><span aria-hidden="true">›</span></button>').join('')+'</div>';
 function resumePoint(){
  const last=progress.last;
  if(Number.isInteger(last?.l)&&Number.isInteger(last.j)&&lessons[last.l]?.items[last.j])return last;
  const lessonIndex=lessons.findIndex(x=>lessonCount(x)<x.items.length);
  if(lessonIndex<0)return null;
  const lesson=lessons[lessonIndex];
  return {l:lessonIndex,j:lesson.items.findIndex((_,i)=>!progress.done[lesson.id+'-'+i])};
 }
 function startOrResume(){
  const point=resumePoint();
  if(count()===total||!point){l=null;go('beginner');return}
  enterLesson(point.l,point.j);
 }
 function openPath(i){const p=paths[i];if(p)enterLesson(p.start)}
 function enterLesson(lessonIndex,itemIndex=0){range=null;l=lessonIndex;j=itemIndex;load();go('beginner')}
 /* Een reeks lessen volgen vanuit een traject. Een les telt pas als je minstens één oefening zelf oploste. */
 let range=null;
 const solo=x=>x.items.some((_,i)=>progress.done[x.id+'-'+i]==='self');
 function rangeProgress(list){
  const xs=list.map(i=>lessons[i]),n=xs.reduce((a,x)=>a+lessonCount(x),0),total=xs.reduce((a,x)=>a+x.items.length,0);
  return {n,total,done:n===total&&xs.every(solo)};
 }
 function openRange(list,finish){
  let at=list.findIndex(i=>lessonCount(lessons[i])<lessons[i].items.length),item=0;
  if(at>=0)item=lessons[list[at]].items.findIndex((_,i)=>!progress.done[lessons[list[at]].id+'-'+i]);
  else{at=list.findIndex(i=>!solo(lessons[i]));if(at>=0)item=1;else at=0}
  l=list[at];j=item;range={list,at,finish};load();go('beginner');
 }
 const rangeEnd=()=>!!range&&range.at===range.list.length-1&&j+1===lessons[l].items.length;
 function overview(){const finish=range?.finish;range=null;if(finish){l=null;finish();return}l=null;render();showTop()}
 function openLesson(i,n=0){l=i;j=n;load();render();showTop()}
 function load(){position=null;selected=-1;hint=0;solved=false;assisted=j===0;theoryOpen=j===0;feedback=null;lastMove=null;chosen=null;game=null;const q=lessons[l].items[j];if(isGame(q)){theoryOpen=false;newGame(q)}if(q.fen)position=parse(q.fen);progress.last={l,j};save()}
 function mark(help){const id=lessons[l].id+'-'+j;if(progress.done[id]!=='self')progress.done[id]=help?'help':'self';progress.last=j+1<lessons[l].items.length?{l,j:j+1}:l+1<lessons.length?{l:l+1,j:0}:{l,j};save()}
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'Zo werkt het':j===0?'Mooi, dat is het!':['Goed gedaan!','Knap gevonden!','Precies!','Helemaal juist!'][(l+j)%4],body:q.why||''};}
 function focusSquare(i){document.querySelector('[data-bs="'+i+'"]')?.focus({preventScroll:true})}
 /* Laat een stuk zichtbaar naar zijn nieuwe veld glijden. */
 function slide(from,to){
  const a=document.querySelector('[data-bs="'+from+'"]'),z=document.querySelector('[data-bs="'+to+'"]'),piece=z?.querySelector?.('.piece,svg');
  if(!a||!piece?.animate||window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const x=a.getBoundingClientRect(),y=z.getBoundingClientRect();
  piece.animate([{transform:'translate('+(x.left-y.left)+'px,'+(x.top-y.top)+'px)',zIndex:5},{transform:'none',zIndex:5}],{duration:260,easing:'cubic-bezier(.3,.7,.3,1)'});
 }
 /* ---- minispellen ---- */
 function newGame(q){
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'Blub! Ik zoek veld '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='Dat stuk kan daar niet heen.';game.mood='denk';render(false);return}
  if(!answers.includes(code(m))){game.wrong++;game.mood='schrik';game.say=guestLine('oops');game.note=tip;selected=-1;render(false);return}
  seriesDone(m,why);
 }
 function seriesDone(m,why,shown=false){
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;game.done=true;game.mood='blij';game.say=guestLine('good');game.note='';game.why=why;sfx('move');
  game.crowns[game.round]=shown?0:Math.max(1,3-game.wrong-game.tip);
  if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;game.say=guestLine('win');solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  render(false);slide(m.f,m.t);
 }
 function seriesShow(){const [,answers,,why]=lessons[l].items[j].list[game.round],m=legal(position).find(m=>answers.includes(code(m)));if(m){game.helped=true;seriesDone(m,why,true)}}
 const cheers={
  oops:{joris:'Oei. Dat ruikt niet goed.',anselmus:'Het is je vergeven.',fabiaan:'Mis! Maar wel grappig.',machteld:'Ik heb niets gezien.',roderik:'Bah! Nog eens!',isabeau:'Bijna. Prins nummer twee deed dat ook.',zwart:'Nee.',blub:'Blub? Net niet.',piep:'Oei… bijna.',kwak:'Kwek, misgesprongen!',bliep:'Bliep. Andere zet nodig.',vonk:'Grr! Nog eens!',oehoe:'Bijna, waarde leerling.',kosma:'Nee. Probeer het koninklijker.'},
  start:{joris:'Vooruit, met de geit!',anselmus:'Rustig aan, mijn kind.',fabiaan:'Dames en heren, let op!',machteld:'Ik kijk mee. Iedereen kijkt mee.',roderik:'TEN AANVAL!',isabeau:'Denk eerst. Dat scheelt.',zwart:'Begin. De raven kijken.',blub:'Blub, zoef er maar op los!',piep:'Zachtjes doen, hè?',kwak:'Hop hop, klaar voor de start!',bliep:'Bliep. Spel geladen.',vonk:'AANVALLEN!',oehoe:'Eerst kijken, waarde leerling.',kosma:'Verras ons, aardling.'},
  good:{joris:'Raak! Daar hoort een appel bij.',anselmus:'Halleluja. Zachtjes.',fabiaan:'Tadaa!',machteld:'Dat vertel ik door.',roderik:'ZO DOE JE DAT!',isabeau:'Verstandig.',zwart:'Goed.',blub:'Blub, hebbes!',piep:'Piep, knap!',kwak:'Kwaak! Lekker!',bliep:'Bliep. Doel bereikt.',vonk:'HA! Nog een!',oehoe:'Zeer goed.',kosma:'Niet onaardig.'},
  caught:{blub:'Oei blub, betrapt!',piep:'Iiiep! Hij zag je!',kwak:'Kwek! Snel terug!',bliep:'Alarm. Veld bewaakt.',vonk:'AU! Dat brandt!',oehoe:'Ach, een wachter.',kosma:'Tut tut. Bewaakt gebied.'},
  win:{joris:'Ik ren naar de stal om het te vertellen!',anselmus:'Een klein wonder. En jij deed het.',fabiaan:'Staande ovatie!',machteld:'Tegen het avondmaal weet iedereen het.',roderik:'OVERWINNING!',isabeau:'Eindelijk iemand die nadenkt.',zwart:'Je hebt mijn respect. En een roos.',blub:'Blub blub hoera!',piep:'Piep piep, joepie!',kwak:'Kwaaak! Salto!',bliep:'Bliep! Confetti!',vonk:'ROAAAR! JAAA!',oehoe:'Uitstekend werk!',kosma:'Wij applaudisseren. Zachtjes.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Oeps, dit is '+sq(i)+'. Ik zoek '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'Blub is geland. Alle vijf de velden gevonden!':'Vijf keer raak zonder één fout. Je bent een echte luchtverkeersleider!';render(false);party();return}
  game.say='Geland! Nu naar '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Daar kan je '+pieceNames[game.s.b[from]]+' niet heen. De stipjes tonen waar je wel mag.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+' kun je geslagen worden. Welk zwart stuk bewaakt dat veld?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='Van hieruit lukt het niet meer. Begin deze ronde gerust opnieuw.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='Kijk eens naar het gemarkeerde veld.'}else game.note='Begin deze ronde opnieuw, dan lukt het wel.';render(false)}
 function huntShow(){
  const id=lessons[l].id,g=game;game.helped=true;const s=huntStart(id,game.round);Object.assign(game,{s,moves:0,hint:-1,caught:-1,note:'',busy:true});render(false);
  const path=par(s,huntLevels[id][0]).path;let k=0;
  const step=()=>{if(game!==g||!g.busy||!document.querySelector('.hunt-board'))return;huntTap(path[k++],true);if(k<path.length)setTimeout(step,750)};setTimeout(step,500);
 }
 function gameBoard(q){
  if(q.kind==='series')return seriesBoard(q);
  const hunt=q.kind==='hunt',s=game.s,dots=hunt&&!game.done&&!game.busy?huntMoves(s.b,s.at).filter(i=>!(q.mode==='sneak'&&s.b[i])):[];
  return '<div class="begin-boardarea"><div class="board begin-board'+(hunt?' hunt-board':'')+'">'+Array.from({length:64},(_,i)=>{
   const p=hunt?s.b[i]:'',star=hunt&&Array.isArray(s.left)&&s.left.includes(i);
   const cls=[(i%8+Math.floor(i/8))%2?'dark':'light',dots.includes(i)?'legal':'',p||star?'occupied':'',hunt&&i===s.at?'selected':'',hunt&&game.hint===i?'begin-target':'',hunt&&game.caught===i?'hunt-caught':'',!hunt&&game.ufo===i?(game.mood==='blij'?'begin-success':'hunt-caught'):''].filter(Boolean).join(' ');
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'witte ':'zwarte ')+pieceNames[p.toUpperCase()]:star?' ster':'');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(hunt?label:sq(i))+'"'+(solved||game.done?' disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):star?'<span class="hunt-star" aria-hidden="true">★</span>':!hunt&&game.ufo===i?'<span class="hunt-ufo" aria-hidden="true">🛸</span>':'')+'</button>';
  }).join('')+'</div></div>';
 }
 function guestHTML(){
  if(j!==0)return '';
  const [bot,ask,answer]=guests[lessons[l].id];
  return '<section class="panel lesson-talk"><div class="lesson-guest"><img src="assets/bots/'+bot+(solved?'-blij':'-denk')+'.svg" alt="" width="200" height="200"><q class="bot-say">'+esc(ask)+'</q></div><div class="lesson-guest answer"><q class="bot-say">'+esc(answer)+'</q><span class="begin-ridder ridder-sprite" data-mood="approve" aria-hidden="true"></span></div></section>';
 }
 function seriesBoard(){
  const flip=position.c==='b'&&!game.done||game.done&&position.c==='w',to=selected<0?[]:legal(position).filter(m=>m.f===selected).map(m=>m.t);
  return '<div class="begin-boardarea"><div class="board begin-board">'+Array.from({length:64},(_,k)=>{
   const i=flip?63-k:k,p=position.b[i],cls=[(i%8+Math.floor(i/8))%2?'dark':'light',i===selected?'selected':'',to.includes(i)?'legal':'',p?'occupied':'',game.done&&lastMove?.includes(i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'witte ':'zwarte ')+pieceNames[p.toUpperCase()]:' leeg'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'Jij speelt met wit.':'Jij speelt met zwart.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' van 3 kroontjes">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Spel'+(hunt?' · ronde '+(game.round+1)+' van '+q.rounds:' · '+game.at+' van '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'zet':'zetten')+' · het kan in <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'Spel uitgespeeld!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Je kroontjes per ronde:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>Ronde gewonnen!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'Korter kan niet!':game.crowns[game.round]?'Kan het ook in '+game.par+' zetten?':'Probeer het nu eens zelf.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Klaar ›':'Volgende les ›')+'</button><button id="bretry" class="secondary">Nog eens spelen</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Volgende ronde ›</button>'+(ser?'':'<button id="hagain" class="secondary">Opnieuw</button>')
     :hunt?'<button id="hhint" class="secondary">Geef me een tip</button>'+(ser?'':'<button id="hagain" class="secondary">Opnieuw</button>')+'<button id="hshow" class="ghost">Doe het eens voor</button>':'')+'</div></section></div>';
 }
 function bindGame(el,q){
  el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>q.kind==='hunt'?huntTap(+x.dataset.bs):q.kind==='series'?seriesTap(+x.dataset.bs):coordsTap(+x.dataset.bs));
  const on=(id,fn)=>el.querySelector('#'+id)?.addEventListener('click',fn);
  on('hnext',()=>{game.round++;q.kind==='series'?newSeries():newRound();render(false)});on('hagain',()=>{newRound();render(false)});if(q.kind==='series'){on('hhint',()=>{game.tip=1;game.helped=game.helped||false;game.note=q.list[game.round][2];game.mood='denk';render(false)});on('hshow',seriesShow)}else{on('hhint',huntHint);on('hshow',huntShow)}
 }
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
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','Bijna!','Kijk nog eens naar het bord. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Kies eerst je eigen stuk','Tik op het stuk dat je wilt verplaatsen.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Die zet mag niet.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Die zet mag, maar is niet de oplossing.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Probeer het nog eens',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','Tip',q.hint+(q.kind==='move'&&hint===2?' Het doelveld is nu gemarkeerd.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Samen oefenen':'Jij bent aan de beurt',body:j===0?'Bekijk de uitleg en volg de gemarkeerde velden.':'Kies je antwoord of speel een zet.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ Mijn weg':'‹ Alle beginnerslessen')+'</button><span>'+(range?range.list.length>1?'Deel '+(range.at+1)+' van '+range.list.length:'Les':'Les '+(l+1)+' van '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Voorbeeld':isGame(lesson.items[i])?'♛ Spel':'Oefening '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="De Ridder in harnas"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Verberg uitleg':'Bekijk uitleg')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Onthoud:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Lees voor</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Begeleid voorbeeld':'Oefening '+j+' van '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Verder op mijn weg ›':j+1===lesson.items.length?(l+1===lessons.length?'Naar het overzicht':'Volgende les ›'):'Volgende oefening ›')+'</button><button id="bretry" class="secondary">Nog eens doen</button>':'<button id="bhint" class="secondary">Geef me een tip</button><button id="bsolution" class="ghost">Toon oplossing</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Opgelost met hulp.':'Zelfstandig opgelost.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Verberg uitleg':'Bekijk uitleg';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
 }
 /* Op een klein scherm schuift de reactie met de knop erbij in beeld, vrij van de balk onderaan. */
 function toonKnop(el){requestAnimationFrame(()=>{const k=el.querySelector('#bnext,#hnext')||el.querySelector('.begin-feedback');if(!k||innerWidth>980)return;const b=document.querySelector('#nav')?.getBoundingClientRect(),n=b&&b.top>innerHeight/2?b.top:innerHeight,d=k.getBoundingClientRect().bottom+12-n;if(d>0)window.scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
 /* De speelhoek onder de weg: elk spelletje met zijn gastheer en je beste kroontjes. */
 function gamesHTML(){
  const games=lessons.map((x,i)=>({x,i,q:x.items.at(-1)})).filter(g=>!g.x.pro),max=games.reduce((n,g)=>n+(g.q.rounds||0)*3,0),won=games.reduce((n,g)=>n+(progress.crowns?.[g.x.id]||0),0);
  return '<div class="games-head"><h2 id="gamesTitle">Speelhoek</h2><span>♛ '+won+' van '+max+' kroontjes</span></div><p class="games-intro">Hoe minder zetten of fouten, hoe meer kroontjes.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'"><img src="assets/bots/'+guests[x.id][0]+(full?'-blij':'')+'.svg" alt="" width="200" height="200" loading="lazy"><span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ gespeeld':'nog niet gespeeld')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

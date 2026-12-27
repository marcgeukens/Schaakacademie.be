// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Italiaanse opening','w','Wit brengt snel zijn paarden en lopers in het spel en kan daarna rokeren.',true,[
lesson('De eerste zetten','Begin met e4 en zet je paard en loper in het spel.','Neem ruimte in het midden. Breng je stukken in het spel voordat je aanvalt.',[
['e2e4','Wit zet een pion in het midden en maakt ruimte voor de loper.'],['e7e5','Zwart neemt ook ruimte in het centrum.'],['g1f3','Het paard valt e5 aan.'],['b8c6','Zwart verdedigt e5 en ontwikkelt.'],['f1c4','De loper valt de pion op f7 aan, die alleen door de zwarte koning wordt beschermd.']]),
lesson('Rustige Italiaan','Breng eerst je stukken veilig in het spel.','Versterk e4 met d3; rokeer en ontwikkel verder.',[
['e2e4','Neem ruimte.'],['e7e5','Zwart antwoordt in het centrum.'],['g1f3','Breng je paard in het spel en val de pion op e5 aan.'],['b8c6','Zwart verdedigt.'],['f1c4','Ontwikkel de loper.'],['f8c5','Zwart kiest de Giuoco Piano.'],['d2d3','Ondersteun e4 en open de c1-loper.'],['g8f6','Zwart brengt zijn paard in het spel.'],['e1g1','Rokeer.'],['d7d6','Zwart ondersteunt e5.'],['c2c3','Bereid de pionzet naar d4 voor.'],['e8g8','Zwart rokeert ook.'],['f1e1','De toren ondersteunt e4.']]),
lesson('Tweepaardenspel: rustig reageren','Zwart ontwikkelt het paard eerder.','Het zwarte paard op f6 valt je pion op e4 aan. Bescherm die pion met d3.',[
['e2e4','Wit zet een pion in het midden.'],['e7e5','Zwart zet ook een pion in het midden.'],['g1f3','Druk op e5.'],['b8c6','Verdedig e5.'],['f1c4','De loper valt de pion op f7 aan.'],['g8f6','Het tweede zwarte paard valt e4 aan.'],['d2d3','Verdedig e4.'],['f8c5','Zwart ontwikkelt de loper.'],['e1g1','Breng je koning in veiligheid.'],['d7d6','Zwart verstevigt e5.'],['c2c3','Met c3 bereid je d4 voor en komt c2 vrij voor de loper.']])
]),
family('london','Londonsysteem','w','Een vaste opstelling voor wit waarin je de loper vroeg naar f4 brengt.',true,[
lesson('Leer de opstelling','Begin met de pion naar d4, het paard naar f3 en de loper naar f4.','Zet eerst de loper op f4 en speel pas daarna e3. Blijf kijken naar de zetten van zwart.',[
['d2d4','Bezet het centrum.'],['d7d5','Zwart doet hetzelfde.'],['g1f3','Ontwikkel het paard.'],['g8f6','Zwart brengt zijn paard in het spel.'],['c1f4','De loper staat op f4, buiten de rij van je eigen pionnen, en heeft ruimte om te bewegen.']]),
lesson('De vaste opstelling','Zet je pionnen op d4, e3 en c3.','Ondersteun je pion op d4 met e3 en c3. Breng je loper in het spel en rokeer zodra dat kan.',[
['d2d4','Wit zet een pion in het midden.'],['d7d5','Zwart antwoordt.'],['g1f3','Paard naar een actief veld.'],['g8f6','Zwart brengt zijn paard in het spel.'],['c1f4','Wit zet de loper op f4 voordat e3 zijn weg blokkeert.'],['e7e6','Zwart opent de f8-loper.'],['e2e3','Ondersteun d4.'],['f8d6','Zwart valt de loper aan.'],['f4g3','Je houdt je loper. Als zwart hem op g3 slaat, kan je pion op h2 terugslaan.'],['e8g8','Zwart rokeert.'],['f1d3','Zet de loper op d3, waar hij richting h7 kijkt.'],['c7c5','Zwart valt de pion op d4 aan.'],['c2c3','Versterk d4.'],['b8c6','Zwart brengt zijn andere paard in het spel.'],['e1g1','Wit rokeert.']]),
lesson('Als zwart meteen ...c5 speelt','Let op welke zetten zwart speelt en pas je plan aan.','Let op de aanval op d4. Als de zwarte dame naar b6 gaat, kan ze ook je pion op b2 aanvallen.',[
['d2d4','Wit zet een pion in het midden.'],['d7d5','Zwart neemt ruimte.'],['g1f3','Breng het witte paard in het spel.'],['g8f6','Zwart brengt zijn paard in het spel.'],['c1f4','Wit brengt zijn loper naar f4.'],['c7c5','Zwart valt d4 aan.'],['e2e3','Ondersteun d4.'],['b8c6','Het zwarte paard valt de pion op d4 aan.'],['c2c3','Verstevig je centrum.'],['d8b6','De dame valt b2 aan.'],['d1b3','De witte dame beschermt b2 en biedt aan om de dames te ruilen.']])
]),
family('caro','Caro-Kann','b','Zwart bereidt met c6 de pionzet naar d5 voor.',true,[
lesson('Het basisidee','Beantwoord e4 met c6 en d5.','Val de witte pion op e4 aan met d5, beschermd door de pion op c6.',[
['e2e4','Wit bezet het centrum.'],['c7c6','Bereid ...d5 voor.'],['d2d4','Wit bouwt een sterk centrum.'],['d7d5','Val e4 aan.']]),
lesson('Doorschuifvariant','Leer de opstelling na 3.e5.','Breng je loper van c8 naar f5 voordat je e6 speelt. Val later d4 aan met c5.',[
['e2e4','Wit zet een pion in het midden.'],['c7c6','Bereid ...d5 voor.'],['d2d4','Wit bouwt centrumruimte.'],['d7d5','De zwarte pion op d5 valt de witte pion op e4 aan.'],['e4e5','Wit schuift zijn pion vooruit en neemt meer ruimte in het midden.'],['c8f5','Ontwikkel de loper vóór ...e6.'],['g1f3','Wit ontwikkelt.'],['e7e6','Versterk d5.'],['f1e2','Wit ontwikkelt rustig.'],['c6c5','De zwarte pion op c5 valt de witte pion op d4 aan.'],['e1g1','Wit rokeert.'],['b8c6','Ontwikkel het paard en verhoog de druk.']]),
lesson('Klassieke variant','Wit verdedigt e4 met het paard op c3 en slaat later terug op e4.','Zet je loper op f5, val het witte paard aan en maak je stukken klaar voor de rokade.',[
['e2e4','Wit zet een pion in het midden.'],['c7c6','Voorbereiding.'],['d2d4','Wit bezet het centrum.'],['d7d5','Val e4 aan.'],['b1c3','Wit verdedigt e4.'],['d5e4','Zwart ruilt in het centrum.'],['c3e4','Wit herneemt.'],['c8f5','Ontwikkel en val het paard aan.'],['e4g3','Het paard wijkt.'],['f5g6','Behoud de loper.'],['h2h4','Wit probeert ruimte te winnen.'],['h7h6','Maak h7 vrij zodat je loper daarheen kan als dat nodig is.']])
]),
family('sicilian','Siciliaanse verdediging','b','Zwart antwoordt op e4 met c5 in plaats van e5. Zo ontstaat een andere opstelling dan die van wit.',true,[
lesson('Waarom ...c5?','Bekijk waarom zwart c5 speelt in plaats van e5.','Val het veld d4 aan met de pion op c5 en houd je e-pion voorlopig op zijn plaats.',[
['e2e4','Wit bezet het centrum.'],['c7c5','Zwart valt het veld d4 aan met de pion op c5.'],['g1f3','Wit bereidt d4 voor.'],['d7d6','Zwart controleert e5 en maakt de c8-loper vrij.']]),
lesson('Open Siciliaans','Bekijk hoe zwart zijn pion op c5 ruilt tegen de witte pion op d4.','Ruil je c-pion tegen de witte d-pion. Breng je paarden en lopers in het spel.',[
['e2e4','Wit zet een pion in het midden.'],['c7c5','Daag d4 uit.'],['g1f3','Wit ontwikkelt.'],['d7d6','Bereid ontwikkeling voor.'],['d2d4','Wit opent het centrum.'],['c5d4','Zwart ruilt zijn c-pion voor de witte d-pion.'],['f3d4','Wit herneemt.'],['g8f6','Val e4 aan.'],['b1c3','Wit verdedigt.'],['b8c6','Ontwikkel het andere paard.'],['f1e2','Wit brengt zijn loper in het spel.'],['e7e6','Zwart versterkt het centrum.']]),
lesson('Najdorf: een eerste plan','Leer waarom zwart in de Najdorf a6 speelt.','Val met a6 het veld b5 aan. Speel later e5 of e6, afhankelijk van hoe wit verder speelt.',[
['e2e4','Wit zet een pion in het midden.'],['c7c5','Zwart controleert d4.'],['g1f3','Breng het witte paard in het spel.'],['d7d6','De pion op d6 controleert het veld e5.'],['d2d4','Wit opent het centrum.'],['c5d4','Zwart ruilt.'],['f3d4','Wit herneemt.'],['g8f6','Ontwikkel en val e4 aan.'],['b1c3','Wit verdedigt.'],['a7a6','De pion op a6 valt b5 aan. Zwart kan daarna nog kiezen tussen e5 en e6.'],['f1e2','Wit kiest een klassieke ontwikkeling.'],['e7e5','Zwart daagt het paard op d4 uit.'],['d4b3','Wit trekt het paard terug.'],['f8e7','Ontwikkel voordat je rokeert.']])
]),
family('ruy','Spaans (Ruy Lopez)','w','Wit speelt na e4 en Pf3 de loper naar b5 in plaats van c4.',false,[
lesson('Ontdek Lb5','Ontwikkel de loper naar b5 in plaats van c4.','Wit valt met de loper op b5 het paard aan dat de pion op e5 beschermt.',[
['e2e4','Wit zet een pion in het midden.'],['e7e5','Zwart zet ook een pion in het midden.'],['g1f3','Val e5 aan.'],['b8c6','Zwart verdedigt.'],['f1b5','Val de verdediger van e5 aan.'],['a7a6','Zwart valt de loper op b5 aan.'],['b5a4','Behoud de druk.']]),
lesson('Gesloten Spaans','Rokeer en bereid het centrum voor.','Bescherm e4 met je toren op e1. Bereid daarna de pionzet naar d4 voor met c3.',[
['e2e4','Wit zet een pion in het midden.'],['e7e5','Zwart zet ook een pion in het midden.'],['g1f3','Breng het witte paard in het spel.'],['b8c6','Zwart verdedigt.'],['f1b5','De loper valt het zwarte paard op c6 aan.'],['a7a6','Zwart valt de witte loper op b5 aan.'],['b5a4','Wit houdt de druk.'],['g8f6','Zwart valt e4 aan.'],['e1g1','Rokade.'],['f8e7','Zwart brengt zijn loper in het spel.'],['f1e1','Verdedig e4.'],['b7b5','Zwart wint ruimte.'],['a4b3','Behoud de loper.'],['d7d6','Zwart ondersteunt e5.'],['c2c3','Bereid d4 voor.']])
]),
family('qg','Damegambiet','w','Leer hoe wit met c4 de zwarte pion op d5 aanvalt.',false,[
lesson('De eerste uitdaging','Speel c4 om de zwarte pion op d5 aan te vallen.','Wit wil de zwarte pion uit het midden weglokken.',[
['d2d4','Wit zet een pion in het midden.'],['d7d5','Zwart bezet het centrum.'],['c2c4','Daag d5 uit.'],['e7e6','Zwart verdedigt d5.']]),
lesson('Geweigerd damegambiet','Breng je stukken in het spel en val de zwarte pion op d5 aan.','Zet je paard op c3 en je loper op g5. Speel e3 en let op wat zwart kan aanvallen.',[
['d2d4','Wit zet een pion in het midden.'],['d7d5','Zwart antwoordt.'],['c2c4','Daag d5 uit.'],['e7e6','Zwart ondersteunt d5.'],['b1c3','Wit verhoogt druk op d5.'],['g8f6','Zwart brengt zijn paard in het spel.'],['c1g5','De loper op g5 pent het paard op f6 tegen de zwarte dame.'],['f8e7','De loper op e7 komt tussen het paard en de dame. Het paard kan daardoor weer bewegen zonder zijn dame bloot te stellen.'],['e2e3','Ondersteun d4 en open de f1-loper.'],['e8g8','Zwart rokeert.'],['g1f3','Breng het witte paard in het spel.']])
]),
family('french','Franse verdediging','b','Zwart bereidt met e6 de pionzet naar d5 voor.',false,[
lesson('Het centrumplan','Bereid d5 voor met e6.','Val de witte pion op e4 aan. Zoek later een goed veld voor de loper op c8.',[
['e2e4','Wit zet een pion in het midden.'],['e7e6','Bereid ...d5 voor.'],['d2d4','Wit neemt ruimte.'],['d7d5','Zwart valt e4 aan.']]),
lesson('Doorschuifvariant','Leer de typische tegendruk met ...c5.','Val de witte pion op d4 aan met c5 voordat je een aanval op de koning begint.',[
['e2e4','Wit zet een pion in het midden.'],['e7e6','Bereid ...d5 voor.'],['d2d4','Wit bouwt centrum.'],['d7d5','Zwart valt e4 aan.'],['e4e5','Wit schuift zijn pion vooruit en neemt meer ruimte in het midden.'],['c7c5','Zwart valt de witte pion op d4 aan.'],['c2c3','Wit ondersteunt d4.'],['b8c6','Het zwarte paard valt d4 aan.'],['g1f3','Wit ontwikkelt.'],['d8b6','De zwarte dame valt de witte pionnen op b2 en d4 aan.']])
])
];
export const openingLessons=families.flatMap(f=>f.lessons);
export const openingById=id=>openingLessons.find(l=>l.id===id);
export function mergeOpeningProgress(...sources){
 const out={};
 for(const src of sources){
  if(!src||typeof src!=='object')continue;
  for(const l of openingLessons){const p=src[l.id];if(!p||typeof p!=='object')continue;
   if(p.seen===true||p.mastered===true)out[l.id]={seen:true,mastered:out[l.id]?.mastered===true||p.mastered===true};
  }
 }
 return Object.fromEntries(Object.entries(out).sort(([a],[b])=>a.localeCompare(b)));
}
export function nextOpening(progress){return families.filter(f=>f.core).map(f=>f.lessons.find(l=>!progress[l.id]?.seen)||f.lessons.find(l=>!progress[l.id]?.mastered)).filter(Boolean).sort((a,b)=>a.tier-b.tier)[0]||null;}

// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Italiaanse opening','w','Een actieve eerste opening voor wit: centrum, stukken en rokade.',true,[
lesson('De eerste vijf zetten','Begin met 1.e4, ontwikkel en richt de loper op f7.','Controleer het centrum en ontwikkel zonder overhaast aan te vallen.',[
['e2e4','Wit neemt centrumruimte en maakt de loper vrij.'],['e7e5','Zwart neemt ook ruimte in het centrum.'],['g1f3','Het paard valt e5 aan.'],['b8c6','Zwart verdedigt e5 en ontwikkelt.'],['f1c4','De loper kijkt naar het kwetsbare f7.']]),
lesson('Rustige Italiaan','Bouw eerst een gezonde stelling.','Versterk e4 met d3; rokeer en ontwikkel verder.',[
['e2e4','Neem ruimte.'],['e7e5','Zwart antwoordt in het centrum.'],['g1f3','Ontwikkel met tempo tegen e5.'],['b8c6','Zwart verdedigt.'],['f1c4','Ontwikkel de loper.'],['f8c5','Zwart kiest de Giuoco Piano.'],['d2d3','Ondersteun e4 en open de c1-loper.'],['g8f6','Zwart ontwikkelt.'],['e1g1','Rokeer.'],['d7d6','Zwart ondersteunt e5.'],['c2c3','Bereid d4 voor wanneer de timing goed is.'],['e8g8','Zwart rokeert ook.'],['f1e1','De toren ondersteunt e4.']]),
lesson('Tweepaardenspel: rustig reageren','Zwart ontwikkelt het paard eerder.','Begrijp het verschil: ...Pf6 valt e4 direct aan; kies d3 als veilige reactie.',[
['e2e4','Centrum.'],['e7e5','Centrum.'],['g1f3','Druk op e5.'],['b8c6','Verdedig e5.'],['f1c4','Actieve loper.'],['g8f6','Het tweede zwarte paard valt e4 aan.'],['d2d3','Verdedig e4.'],['f8c5','Zwart ontwikkelt de loper.'],['e1g1','Breng je koning in veiligheid.'],['d7d6','Zwart verstevigt e5.'],['c2c3','Bereid d4 of een terugtocht van de loper voor.']])
]),
family('london','Londonsysteem','w','Een herkenbare structuur voor wit met de loper buiten de pionnenketen.',true,[
lesson('Leer de opstelling','Een eenvoudig begin met d4, Pf3 en Lf4.','Ontwikkel de loper vóór e3; reageer wel op dreigingen.',[
['d2d4','Bezet het centrum.'],['d7d5','Zwart doet hetzelfde.'],['g1f3','Ontwikkel het paard.'],['g8f6','Zwart ontwikkelt.'],['c1f4','De loper staat actief buiten de pionnenketen.']]),
lesson('Bouw je huis','Maak de bekende driehoek van pionnen.','Gebruik e3 en c3, ontwikkel Pd2 en Ld3; rokeer zodra het veilig is.',[
['d2d4','Centrum.'],['d7d5','Zwart antwoordt.'],['g1f3','Paard naar een actief veld.'],['g8f6','Zwart ontwikkelt.'],['c1f4','Loper buiten de keten.'],['e7e6','Zwart opent de f8-loper.'],['e2e3','Ondersteun d4.'],['f8d6','Zwart valt de loper aan.'],['f4g3','Behoud je loper; na ...Lxg3 kan h2 terugslaan.'],['e8g8','Zwart rokeert.'],['f1d3','Ontwikkel met druk richting h7.'],['c7c5','Zwart vecht om d4.'],['c2c3','Versterk d4.'],['b8c6','Zwart ontwikkelt.'],['e1g1','Wit rokeert.']]),
lesson('Als zwart meteen ...c5 speelt','Vermijd automatisch dezelfde zetten spelen.','Let op de spanning op d4 en op ...Db6 tegen b2.',[
['d2d4','Centrum.'],['d7d5','Zwart neemt ruimte.'],['g1f3','Ontwikkel.'],['g8f6','Zwart ontwikkelt.'],['c1f4','Actieve loper.'],['c7c5','Zwart valt d4 aan.'],['e2e3','Ondersteun d4.'],['b8c6','Zwart bouwt druk op.'],['c2c3','Verstevig je centrum.'],['d8b6','De dame valt b2 aan.'],['d1b3','Wit biedt dameruil aan en verdedigt b2.']])
]),
family('caro','Caro-Kann','b','Een solide antwoord op 1.e4 voor zwart, met een helder centrumplan.',true,[
lesson('Het basisidee','Beantwoord e4 met c6 en d5.','Val het centrum aan met een ondersteunde d-pion.',[
['e2e4','Wit bezet het centrum.'],['c7c6','Bereid ...d5 voor.'],['d2d4','Wit bouwt een sterk centrum.'],['d7d5','Val e4 aan.']]),
lesson('Doorschuifvariant','Leer de opstelling na 3.e5.','Breng de c8-loper buiten de keten en speel later ...c5.',[
['e2e4','Centrum.'],['c7c6','Bereid ...d5 voor.'],['d2d4','Wit bouwt centrumruimte.'],['d7d5','Daag e4 uit.'],['e4e5','Wit wint ruimte.'],['c8f5','Ontwikkel de loper vóór ...e6.'],['g1f3','Wit ontwikkelt.'],['e7e6','Versterk d5.'],['f1e2','Wit ontwikkelt rustig.'],['c6c5','Ondergraven van de witte pion op d4.'],['e1g1','Wit rokeert.'],['b8c6','Ontwikkel het paard en verhoog de druk.']]),
lesson('Klassieke variant','Een ander wit antwoord: Pc3 en Pxe4.','Ontwikkel actief met ...Lf5; let op het loperpaar en de rokade.',[
['e2e4','Centrum.'],['c7c6','Voorbereiding.'],['d2d4','Wit bezet het centrum.'],['d7d5','Val e4 aan.'],['b1c3','Wit verdedigt e4.'],['d5e4','Zwart ruilt in het centrum.'],['c3e4','Wit herneemt.'],['c8f5','Ontwikkel en val het paard aan.'],['e4g3','Het paard wijkt.'],['f5g6','Behoud de loper.'],['h2h4','Wit probeert ruimte te winnen.'],['h7h6','Maak h7 vrij als terugtochtveld voor de loper.']])
]),
family('sicilian','Siciliaanse verdediging','b','Asymmetrisch spel voor zwart; pas verdiepen wanneer je er zin in hebt.',true,[
lesson('Waarom ...c5?','Ontdek het onderscheid met ...e5.','Gebruik de c-pion om d4 te controleren, zonder je e-pion vast te leggen.',[
['e2e4','Wit bezet het centrum.'],['c7c5','Zwart bestrijdt d4 vanaf de flank.'],['g1f3','Wit bereidt d4 voor.'],['d7d6','Zwart controleert e5 en maakt de c8-loper vrij.']]),
lesson('Open Siciliaans','Leer het typische ruilmoment in het centrum.','Ruil de c-pion tegen de d-pion; ontwikkel en bestrijd het witte centrum.',[
['e2e4','Centrum.'],['c7c5','Daag d4 uit.'],['g1f3','Wit ontwikkelt.'],['d7d6','Bereid ontwikkeling voor.'],['d2d4','Wit opent het centrum.'],['c5d4','Zwart ruilt flankpion tegen centrumpion.'],['f3d4','Wit herneemt.'],['g8f6','Val e4 aan.'],['b1c3','Wit verdedigt.'],['b8c6','Ontwikkel het andere paard.'],['f1e2','Wit ontwikkelt.'],['e7e6','Zwart versterkt het centrum.']]),
lesson('Najdorf: een eerste plan','De karakteristieke zet ...a6, zonder theorieberg.','Controleer b5; kies ...e5 of ...e6 naargelang de witte opstelling.',[
['e2e4','Centrum.'],['c7c5','Zwart controleert d4.'],['g1f3','Ontwikkel.'],['d7d6','Ondersteun e5.'],['d2d4','Wit opent het centrum.'],['c5d4','Zwart ruilt.'],['f3d4','Wit herneemt.'],['g8f6','Ontwikkel en val e4 aan.'],['b1c3','Wit verdedigt.'],['a7a6','Najdorf: controleer b5 en behoud flexibiliteit.'],['f1e2','Wit kiest een klassieke ontwikkeling.'],['e7e5','Zwart daagt het paard op d4 uit.'],['d4b3','Wit trekt het paard terug.'],['f8e7','Ontwikkel voordat je rokeert.']])
]),
family('ruy','Spaans (Ruy Lopez)','w','Een klassieker die voortbouwt op de Italiaanse opening.',false,[
lesson('Ontdek Lb5','Ontwikkel de loper naar b5 in plaats van c4.','Zet indirect druk op e5 door het verdedigende paard aan te vallen.',[
['e2e4','Centrum.'],['e7e5','Centrum.'],['g1f3','Val e5 aan.'],['b8c6','Zwart verdedigt.'],['f1b5','Val de verdediger van e5 aan.'],['a7a6','Zwart vraagt de loper te kiezen.'],['b5a4','Behoud de druk.']]),
lesson('Gesloten Spaans','Rokeer en bereid het centrum voor.','Bouw rustig met Te1 en c3; het centrum kan later open gaan.',[
['e2e4','Centrum.'],['e7e5','Centrum.'],['g1f3','Ontwikkel.'],['b8c6','Zwart verdedigt.'],['f1b5','Actieve loper.'],['a7a6','Zwart vraagt de loper.'],['b5a4','Wit houdt de druk.'],['g8f6','Zwart valt e4 aan.'],['e1g1','Rokade.'],['f8e7','Zwart ontwikkelt.'],['f1e1','Verdedig e4.'],['b7b5','Zwart wint ruimte.'],['a4b3','Behoud de loper.'],['d7d6','Zwart ondersteunt e5.'],['c2c3','Bereid d4 voor.']])
]),
family('qg','Damegambiet','w','Leer centrumspanning en pionruil na d4.',false,[
lesson('De eerste uitdaging','Bied met c4 een centrumpion-uitwisseling aan.','Wit wil de zwarte d5-pion van het centrum afleiden.',[
['d2d4','Centrum.'],['d7d5','Zwart bezet het centrum.'],['c2c4','Daag d5 uit.'],['e7e6','Zwart verdedigt d5.']]),
lesson('Geweigerd damegambiet','Ontwikkel en druk op het centrum.','Kies Pc3, Lg5 en e3; ontwikkel zonder tactische dreigingen te missen.',[
['d2d4','Centrum.'],['d7d5','Zwart antwoordt.'],['c2c4','Daag d5 uit.'],['e7e6','Zwart ondersteunt d5.'],['b1c3','Wit verhoogt druk op d5.'],['g8f6','Zwart ontwikkelt.'],['c1g5','Loper zet het paard vast tegen de dame.'],['f8e7','Zwart heft de penning op.'],['e2e3','Ondersteun d4 en open de f1-loper.'],['e8g8','Zwart rokeert.'],['g1f3','Ontwikkel.']])
]),
family('french','Franse verdediging','b','Een strategische structuur voor zwart met de typische aanval op d4.',false,[
lesson('Het centrumplan','Bereid d5 voor met e6.','Daag het centrum uit; de c8-loper vraagt aandacht.',[
['e2e4','Centrum.'],['e7e6','Bereid ...d5 voor.'],['d2d4','Wit neemt ruimte.'],['d7d5','Zwart valt e4 aan.']]),
lesson('Doorschuifvariant','Leer de typische tegendruk met ...c5.','Ondergraven van d4 is belangrijker dan blind aanvallen op de koning.',[
['e2e4','Centrum.'],['e7e6','Bereid ...d5 voor.'],['d2d4','Wit bouwt centrum.'],['d7d5','Zwart valt e4 aan.'],['e4e5','Wit wint ruimte.'],['c7c5','Zwart valt de basis d4 aan.'],['c2c3','Wit ondersteunt d4.'],['b8c6','Zwart verhoogt druk op d4.'],['g1f3','Wit ontwikkelt.'],['d8b6','Zwart zet b2 en d4 onder druk.']])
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

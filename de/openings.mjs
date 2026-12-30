// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-de.json aan.
// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Italienische Partie','w','Weiß bringt Springer und Läufer schnell ins Spiel und kann danach rochieren.',true,[
lesson('Die ersten Züge','Beginn mit e4 und bring deinen Springer und deinen Läufer ins Spiel.','Nimm dir Raum in der Mitte. Bring deine Figuren ins Spiel, bevor du angreifst.',[
['e2e4','Weiß stellt einen Bauern in die Mitte und macht Platz für den Läufer.'],['e7e5','Auch Schwarz nimmt sich Raum im Zentrum.'],['g1f3','Der Springer greift e5 an.'],['b8c6','Schwarz deckt e5 und entwickelt sich.'],['f1c4','Der Läufer greift den Bauern auf f7 an, den nur der schwarze König deckt.']]),
lesson('Ruhiges Italienisch','Bring zuerst deine Figuren sicher ins Spiel.','Stütze e4 mit d3; rochiere und entwickle dich weiter.',[
['e2e4','Nimm dir Raum.'],['e7e5','Schwarz antwortet im Zentrum.'],['g1f3','Bring deinen Springer ins Spiel und greif den Bauern auf e5 an.'],['b8c6','Schwarz verteidigt.'],['f1c4','Entwickle den Läufer.'],['f8c5','Schwarz wählt das Giuoco Piano.'],['d2d3','Stütze e4 und öffne den Weg für den Läufer von c1.'],['g8f6','Schwarz bringt den Springer ins Spiel.'],['e1g1','Rochiere.'],['d7d6','Schwarz stützt e5.'],['c2c3','Bereite den Bauernzug nach d4 vor.'],['e8g8','Auch Schwarz rochiert.'],['f1e1','Der Turm stützt e4.']]),
lesson('Zweispringerspiel: ruhig reagieren','Schwarz entwickelt den Springer früher.','Der schwarze Springer auf f6 greift deinen Bauern auf e4 an. Deck diesen Bauern mit d3.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['e7e5','Auch Schwarz stellt einen Bauern in die Mitte.'],['g1f3','Druck auf e5.'],['b8c6','Deck e5.'],['f1c4','Der Läufer greift den Bauern auf f7 an.'],['g8f6','Der zweite schwarze Springer greift e4 an.'],['d2d3','Deck e4.'],['f8c5','Schwarz entwickelt den Läufer.'],['e1g1','Bring deinen König in Sicherheit.'],['d7d6','Schwarz festigt e5.'],['c2c3','Mit c3 bereitest du d4 vor, und c2 wird frei für den Läufer.']])
]),
family('london','Londoner System','w','Ein fester Aufbau für Weiß, bei dem du den Läufer früh nach f4 bringst.',true,[
lesson('Lerne den Aufbau','Beginn mit dem Bauern nach d4, dem Springer nach f3 und dem Läufer nach f4.','Zieh zuerst den Läufer nach f4 und spiel erst danach e3. Achte immer auf die Züge von Schwarz.',[
['d2d4','Besetz das Zentrum.'],['d7d5','Schwarz macht dasselbe.'],['g1f3','Entwickle den Springer.'],['g8f6','Schwarz bringt den Springer ins Spiel.'],['c1f4','Der Läufer steht auf f4, außerhalb der eigenen Bauernkette, und hat Platz zum Ziehen.']]),
lesson('Der feste Aufbau','Stell deine Bauern auf d4, e3 und c3.','Stütze deinen Bauern auf d4 mit e3 und c3. Bring deinen Läufer ins Spiel und rochiere, sobald es geht.',[
['d2d4','Weiß stellt einen Bauern in die Mitte.'],['d7d5','Schwarz antwortet.'],['g1f3','Springer auf ein aktives Feld.'],['g8f6','Schwarz bringt den Springer ins Spiel.'],['c1f4','Weiß stellt den Läufer nach f4, bevor e3 den Weg versperrt.'],['e7e6','Schwarz öffnet den Weg für den Läufer von f8.'],['e2e3','Stütze d4.'],['f8d6','Schwarz greift den Läufer an.'],['f4g3','Du behältst deinen Läufer. Schlägt Schwarz ihn auf g3, dann kann dein Bauer auf h2 zurückschlagen.'],['e8g8','Schwarz rochiert.'],['f1d3','Stell den Läufer nach d3, mit Blick auf h7.'],['c7c5','Schwarz greift den Bauern auf d4 an.'],['c2c3','Stärke d4.'],['b8c6','Schwarz bringt den anderen Springer ins Spiel.'],['e1g1','Weiß rochiert.']]),
lesson('Wenn Schwarz sofort ...c5 spielt','Achte auf die Züge von Schwarz und passe deinen Plan an.','Achte auf den Angriff auf d4. Geht die schwarze Dame nach b6, dann ist auch dein Bauer auf b2 angegriffen.',[
['d2d4','Weiß stellt einen Bauern in die Mitte.'],['d7d5','Schwarz nimmt sich Raum.'],['g1f3','Bring den weißen Springer ins Spiel.'],['g8f6','Schwarz bringt den Springer ins Spiel.'],['c1f4','Weiß zieht den Läufer nach f4.'],['c7c5','Schwarz greift d4 an.'],['e2e3','Stütze d4.'],['b8c6','Der schwarze Springer greift den Bauern auf d4 an.'],['c2c3','Festige dein Zentrum.'],['d8b6','Die Dame greift b2 an.'],['d1b3','Die weiße Dame deckt b2 und bietet den Damentausch an.']])
]),
family('caro','Caro-Kann','b','Schwarz bereitet mit c6 den Bauernzug nach d5 vor.',true,[
lesson('Die Grundidee','Beantworte e4 mit c6 und d5.','Greif den weißen Bauern auf e4 mit d5 an, gedeckt durch den Bauern auf c6.',[
['e2e4','Weiß besetzt das Zentrum.'],['c7c6','Bereite ...d5 vor.'],['d2d4','Weiß baut ein starkes Zentrum auf.'],['d7d5','Greif e4 an.']]),
lesson('Vorstoßvariante','Lerne den Aufbau nach 3.e5.','Bring deinen Läufer von c8 nach f5, bevor du e6 spielst. Greif später d4 mit c5 an.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['c7c6','Bereite ...d5 vor.'],['d2d4','Weiß baut sich Raum im Zentrum auf.'],['d7d5','Der schwarze Bauer auf d5 greift den weißen Bauern auf e4 an.'],['e4e5','Weiß schiebt den Bauern vor und nimmt mehr Raum in der Mitte.'],['c8f5','Entwickle den Läufer vor ...e6.'],['g1f3','Weiß entwickelt sich.'],['e7e6','Stärke d5.'],['f1e2','Weiß entwickelt sich ruhig.'],['c6c5','Der schwarze Bauer auf c5 greift den weißen Bauern auf d4 an.'],['e1g1','Weiß rochiert.'],['b8c6','Entwickle den Springer und erhöh den Druck.']]),
lesson('Klassische Variante','Weiß deckt e4 mit dem Springer auf c3 und schlägt später auf e4 zurück.','Stell deinen Läufer nach f5, greif den weißen Springer an und mach dich bereit für die Rochade.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['c7c6','Vorbereitung.'],['d2d4','Weiß besetzt das Zentrum.'],['d7d5','Greif e4 an.'],['b1c3','Weiß deckt e4.'],['d5e4','Schwarz tauscht im Zentrum.'],['c3e4','Weiß schlägt zurück.'],['c8f5','Entwickle dich und greif den Springer an.'],['e4g3','Der Springer weicht aus.'],['f5g6','Behalte den Läufer.'],['h2h4','Weiß versucht, Raum zu gewinnen.'],['h7h6','Mach h7 frei, damit dein Läufer bei Bedarf dorthin kann.']])
]),
family('sicilian','Sizilianische Verteidigung','b','Schwarz antwortet auf e4 mit c5 statt mit e5. So entsteht ein anderer Aufbau als bei Weiß.',true,[
lesson('Warum ...c5?','Schau, warum Schwarz c5 spielt statt e5.','Greif das Feld d4 mit dem Bauern auf c5 an und lass deinen e-Bauern vorerst stehen.',[
['e2e4','Weiß besetzt das Zentrum.'],['c7c5','Schwarz greift das Feld d4 mit dem Bauern auf c5 an.'],['g1f3','Weiß bereitet d4 vor.'],['d7d6','Schwarz kontrolliert e5 und öffnet den Weg für den Läufer von c8.']]),
lesson('Offenes Sizilianisch','Schau, wie Schwarz den Bauern auf c5 gegen den weißen Bauern auf d4 tauscht.','Tausch deinen c-Bauern gegen den weißen d-Bauern. Bring deine Springer und Läufer ins Spiel.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['c7c5','Fordere d4 heraus.'],['g1f3','Weiß entwickelt sich.'],['d7d6','Bereite die Entwicklung vor.'],['d2d4','Weiß öffnet das Zentrum.'],['c5d4','Schwarz tauscht den c-Bauern gegen den weißen d-Bauern.'],['f3d4','Weiß schlägt zurück.'],['g8f6','Greif e4 an.'],['b1c3','Weiß verteidigt.'],['b8c6','Entwickle den anderen Springer.'],['f1e2','Weiß bringt den Läufer ins Spiel.'],['e7e6','Schwarz stärkt das Zentrum.']]),
lesson('Najdorf: ein erster Plan','Lerne, warum Schwarz im Najdorf a6 spielt.','Greif mit a6 das Feld b5 an. Spiel später e5 oder e6, je nachdem, wie Weiß weiterspielt.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['c7c5','Schwarz kontrolliert d4.'],['g1f3','Bring den weißen Springer ins Spiel.'],['d7d6','Der Bauer auf d6 kontrolliert das Feld e5.'],['d2d4','Weiß öffnet das Zentrum.'],['c5d4','Schwarz tauscht.'],['f3d4','Weiß schlägt zurück.'],['g8f6','Entwickle dich und greif e4 an.'],['b1c3','Weiß verteidigt.'],['a7a6','Der Bauer auf a6 greift b5 an. Schwarz kann danach noch zwischen e5 und e6 wählen.'],['f1e2','Weiß wählt eine klassische Entwicklung.'],['e7e5','Schwarz fordert den Springer auf d4 heraus.'],['d4b3','Weiß zieht den Springer zurück.'],['f8e7','Entwickle dich, bevor du rochierst.']])
]),
family('ruy','Spanische Partie (Ruy Lopez)','w','Weiß zieht nach e4 und Sf3 den Läufer nach b5 statt nach c4.',false,[
lesson('Entdecke Lb5','Entwickle den Läufer nach b5 statt nach c4.','Weiß greift mit dem Läufer auf b5 den Springer an, der den Bauern auf e5 deckt.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['e7e5','Auch Schwarz stellt einen Bauern in die Mitte.'],['g1f3','Greif e5 an.'],['b8c6','Schwarz verteidigt.'],['f1b5','Greif den Verteidiger von e5 an.'],['a7a6','Schwarz greift den Läufer auf b5 an.'],['b5a4','Halt den Druck aufrecht.']]),
lesson('Geschlossenes Spanisch','Rochiere und bereite das Zentrum vor.','Deck e4 mit deinem Turm auf e1. Bereite danach mit d4 den Bauernzug nach c3 vor.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['e7e5','Auch Schwarz stellt einen Bauern in die Mitte.'],['g1f3','Bring den weißen Springer ins Spiel.'],['b8c6','Schwarz verteidigt.'],['f1b5','Der Läufer greift den schwarzen Springer auf c6 an.'],['a7a6','Schwarz greift den weißen Läufer auf b5 an.'],['b5a4','Weiß hält den Druck.'],['g8f6','Schwarz greift e4 an.'],['e1g1','Rochade.'],['f8e7','Schwarz bringt den Läufer ins Spiel.'],['f1e1','Deck e4.'],['b7b5','Schwarz gewinnt Raum.'],['a4b3','Behalte den Läufer.'],['d7d6','Schwarz stützt e5.'],['c2c3','Bereite d4 vor.']])
]),
family('qg','Damengambit','w','Lerne, wie Weiß mit c4 den schwarzen Bauern auf d5 angreift.',false,[
lesson('Die erste Herausforderung','Spiel c4, um den schwarzen Bauern auf d5 anzugreifen.','Weiß will den schwarzen Bauern aus der Mitte weglocken.',[
['d2d4','Weiß stellt einen Bauern in die Mitte.'],['d7d5','Schwarz besetzt das Zentrum.'],['c2c4','Fordere d5 heraus.'],['e7e6','Schwarz deckt d5.']]),
lesson('Abgelehntes Damengambit','Bring deine Figuren ins Spiel und greif den schwarzen Bauern auf d5 an.','Stell deinen Springer nach c3 und deinen Läufer nach g5. Spiel e3 und achte darauf, was Schwarz angreifen kann.',[
['d2d4','Weiß stellt einen Bauern in die Mitte.'],['d7d5','Schwarz antwortet.'],['c2c4','Fordere d5 heraus.'],['e7e6','Schwarz stützt d5.'],['b1c3','Weiß erhöht den Druck auf d5.'],['g8f6','Schwarz bringt den Springer ins Spiel.'],['c1g5','Der Läufer auf g5 fesselt den Springer auf f6 an die schwarze Dame.'],['f8e7','Der Läufer auf e7 stellt sich zwischen den Springer und die Dame. So kann der Springer wieder ziehen, ohne die eigene Dame bloßzustellen.'],['e2e3','Stütze d4 und öffne den Weg für den Läufer von f1.'],['e8g8','Schwarz rochiert.'],['g1f3','Bring den weißen Springer ins Spiel.']])
]),
family('french','Französische Verteidigung','b','Schwarz bereitet mit e6 den Bauernzug nach d5 vor.',false,[
lesson('Der Zentrumsplan','Bereite d5 mit e6 vor.','Greif den weißen Bauern auf e4 an. Such später ein gutes Feld für den Läufer auf c8.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['e7e6','Bereite ...d5 vor.'],['d2d4','Weiß nimmt sich Raum.'],['d7d5','Schwarz greift e4 an.']]),
lesson('Vorstoßvariante','Lerne den typischen Gegendruck mit ...c5.','Greif den weißen Bauern auf d4 mit c5 an, bevor du einen Angriff auf den König beginnst.',[
['e2e4','Weiß stellt einen Bauern in die Mitte.'],['e7e6','Bereite ...d5 vor.'],['d2d4','Weiß baut das Zentrum auf.'],['d7d5','Schwarz greift e4 an.'],['e4e5','Weiß schiebt den Bauern vor und nimmt mehr Raum in der Mitte.'],['c7c5','Schwarz greift den weißen Bauern auf d4 an.'],['c2c3','Weiß stützt d4.'],['b8c6','Der schwarze Springer greift d4 an.'],['g1f3','Weiß entwickelt sich.'],['d8b6','Die schwarze Dame greift die weißen Bauern auf b2 und d4 an.']])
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

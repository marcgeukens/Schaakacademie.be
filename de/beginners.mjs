// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-de.json aan.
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
 {id:'bord',title:'Das Brett und die Figuren',icon:'♟',intro:'Ein Schachbrett hat 64 Kästchen, die wir Felder nennen. Weiß fängt immer an. Die Buchstaben a bis h und die Zahlen 1 bis 8 sagen dir, wo jede Figur steht. Unten rechts ist das Feld hell.',rule:'Ein Feld hat einen Buchstaben und eine Zahl. Die weiße Dame beginnt auf einem hellen Feld, die schwarze Dame auf einem dunklen.',items:[
 tap(START,'Klick oder tipp auf den weißen König auf e1.','e1','Der weiße König steht auf der untersten Reihe, neben der Dame.','Der weiße König beginnt auf e1.'),
 tap(START,'Klick oder tipp auf die weiße Dame.','d1','Such die Dame neben dem König, auf einem hellen Feld.','Die weiße Dame beginnt auf d1, einem hellen Feld. Die schwarze Dame beginnt auf d8, einem dunklen Feld.'),
 quiz('Welche Farbe darf zuerst ziehen?',['Weiß','Schwarz','Der jüngste Spieler'],0,'Denk an die Regel, wer anfängt.','Weiß fängt immer an. Danach ziehen Weiß und Schwarz abwechselnd.') ]},
 {id:'toren',title:'Der Turm',icon:'♜',intro:'Der Turm zieht gerade: nach vorn, nach hinten, nach links oder nach rechts. So weit wie gewünscht, solange keine Figur im Weg steht.',rule:'Der Turm zieht gerade, nie schräg.',items:[
 move(mini({d4:'R'}),'Zieh den weißen Turm von d4 nach d7.','d4d7','Bleib auf den Feldern mit dem Buchstaben d.','Der Turm zieht drei Felder gerade nach oben.'),
 move(mini({b3:'R'}),'Zieh den Turm nach g3.','b3g3','Geh auf derselben Reihe nach rechts.','Der Turm darf zur Seite ziehen, solange der Weg frei ist.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Schlag den schwarzen Bauern mit deinem Turm.','d4g4','Über dem Turm steht ein weißer Bauer im Weg. Schau nach rechts.','Der Turm schlägt den schwarzen Bauern auf g4. Über den weißen Bauern springen geht nicht.') ]},
 {id:'loper',title:'Der Läufer',icon:'♝',intro:'Der Läufer zieht schräg. So eine schräge Linie über das Brett heißt Diagonale. Ein Läufer darf so weit ziehen wie gewünscht, solange der Weg frei ist.',rule:'Ein Läufer bleibt immer auf Feldern derselben Farbe.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Zieh den Läufer nach f6.','d4f6','Geh zwei Felder schräg nach rechts oben.','Der Läufer zieht in einer schrägen Linie von d4 nach f6.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Zieh den Läufer nach e5.','b2e5','Folge der Linie c3, d4 und e5.','Der Läufer bleibt auf derselben Farbe.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Schlag den schwarzen Bauern mit dem Läufer.','c3e5','Schau schräg von deinem Läufer aus. Ist der Weg zum schwarzen Bauern frei?','Der Läufer schlägt den Bauern auf e5. Über den weißen Bauern auf b4 springen geht nicht.') ]},
 {id:'dame',title:'Die Dame',icon:'♛',intro:'Die Dame kann ziehen wie ein Turm und wie ein Läufer: gerade oder schräg, und das beliebig weit. Nur über andere Figuren springen geht nicht.',rule:'Gerade oder schräg; der Weg muss frei sein.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Zieh die Dame nach f6.','c3f6','Die Dame darf schräg ziehen wie der Läufer.','Die Dame zieht drei Felder schräg.'),
 move(mini({d3:'Q'}),'Zieh die Dame nach d7.','d3d7','Die Dame darf gerade ziehen wie der Turm.','Die Dame kann auch gerade nach oben ziehen.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Schlag den schwarzen Springer.','c4f4','Schau auf derselben Reihe nach rechts.','Die Dame schlägt den Springer auf f4, ohne über eine Figur zu springen.') ]},
 {id:'paard',title:'Der Springer',icon:'♞',intro:'Der Springer macht einen L-Sprung: zwei Felder gerade und dann ein Feld zur Seite. Das ist die einzige Figur, die über andere springen darf.',rule:'Zwei Felder gerade, eins zur Seite. Der Springer landet immer auf einem Feld der anderen Farbe.',items:[
 move(mini({d4:'N'}),'Spring von d4 nach f5.','d4f5','Zwei nach rechts und eins nach oben.','Das ist ein L-Sprung: zwei Felder plus eins.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Spring mit dem weißen Springer nach f3.','g1f3','Zwei nach oben und eins nach links.','Der Springer kann über die Bauern springen.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Schlag den schwarzen Turm mit deinem Springer.','d4f5','Zähl zwei Felder nach rechts und eins nach oben.','Der Springer schlägt den schwarzen Turm auf f5. Über andere Figuren zu springen ist hier erlaubt.') ]},
 {id:'koning',title:'Der König',icon:'♚',intro:'Der König darf ein Feld gerade oder schräg ziehen, aber nie auf ein angegriffenes Feld. Darum dürfen zwei Könige nie nebeneinander stehen.',rule:'Ein Feld pro Zug, und nur auf ein sicheres Feld.',items:[
 move(P({e3:'K',h8:'k'}),'Geh mit dem König nach e4.','e3e4','Ein Feld gerade nach oben.','e4 ist frei und nicht angegriffen.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Geh mit dem König nach d4.','e3d4','Der schwarze Turm greift die Felder auf der f-Linie an. Schau nach einem anderen Feld.','Auf d4 steht der König sicher. Der schwarze Turm greift f3 und f4 an.'),
 quiz('Dürfen die zwei Könige nebeneinander stehen?',['Ja','Nein'],1,'Ein König greift alle Felder direkt um sich herum an.','Nein: Dann würde jeder König den anderen König angreifen.') ]},
 {id:'pion',title:'Der Bauer',icon:'♟',intro:'Ein weißer Bauer zieht Richtung Reihe 8, ein schwarzer Richtung Reihe 1. Ein Bauer geht ein leeres Feld nach vorn. Beim ersten Zug dürfen es auch zwei sein, wenn beide leer sind. Ein Bauer schlägt ein Feld schräg nach vorn.',rule:'Gerade nach vorn ziehen, schräg nach vorn schlagen. Nie zurück.',items:[
 move(mini({e2:'P'}),'Zieh den weißen Bauern zwei Felder nach vorn.','e2e4','Der weiße Bauer steht noch auf dem Startfeld. Der erste Zug darf zwei Felder weit sein.','e2-e4 ist erlaubt, weil e3 und e4 leer sind.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Schlag den schwarzen Springer mit dem Bauern.','d4e5','Ein Bauer schlägt schräg, nicht geradeaus.','Der Bauer schlägt auf e5. Der schwarze Bauer auf d5 versperrt den Weg geradeaus.'),
 move(mini({d7:'p'},'b'),'Zieh den schwarzen Bauern zwei Felder nach vorn.','d7d5','Ein schwarzer Bauer zieht Richtung Reihe 1.','Der schwarze Bauer darf beim ersten Zug von d7 nach d5 gehen, weil d6 und d5 leer sind.') ]},
 {id:'materiaal',title:'Schlagen und Material',icon:'♜',intro:'Schlagen heißt: Du stellst deine Figur auf das Feld einer gegnerischen Figur und nimmst diese vom Brett. Zum Vergleichen gibt es Punkte: Bauer 1, Springer 3, Läufer 3, Turm 5 und Dame 9. Den gegnerischen König darfst du nie schlagen.',rule:'Schau zuerst, ob deine Figur nach dem Schlagen sicher steht.',items:[
 move(mini({b3:'R',b6:'n'}),'Schlag den schwarzen Springer mit deinem Turm.','b3b6','Der Turm zieht gerade nach oben.','Du gewinnst einen Springer im Wert von 3 Punkten. Schwarz kann deinen Turm nicht sofort zurückschlagen.'),
 quiz('Welche Figur ist am meisten wert?',['Ein Springer','Ein Turm','Ein Bauer'],1,'Denk an die Punkte, die jede Figur wert ist.','Ein Turm ist 5 Punkte wert, ein Springer 3 und ein Bauer 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Schlag die Figur mit den meisten Punkten, ohne dass deine Dame sofort geschlagen werden kann.',['d4g4'],'Vergleich, wie viele Punkte der schwarze Turm und der schwarze Bauer wert sind.','Deine Dame schlägt den Turm auf g4 und kann nicht sofort geschlagen werden. Du gewinnst 5 Punkte.') ]},
 {id:'dreiging',title:'Angegriffen und gedeckt',icon:'♝',intro:'Eine Figur ist angegriffen, wenn eine gegnerische Figur sie schlagen kann. Eine Figur ist gedeckt, wenn eine deiner eigenen Figuren sie beschützt und zurückschlagen kann. Schau vor jedem Zug, welche Figuren in Gefahr sind.',rule:'Welche meiner Figuren kann mein Gegner schlagen?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Welche schwarze Figur wird vom weißen Turm angegriffen?','d7','Schau vom weißen Turm aus gerade nach oben.','Der weiße Turm greift den schwarzen Springer auf d7 an.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Welche weiße Figur wird vom schwarzen Turm angegriffen?','d2','Schau vom schwarzen Turm aus gerade nach unten.','Der Springer auf d2 ist angegriffen.'),
 quiz('Weiß will mit dem Turm den schwarzen Bauern auf e5 schlagen. Welche schwarze Figur kann dann zurückschlagen?',['Der schwarze Läufer','Keine einzige Figur','Der schwarze König'],0,'Schau, welche schwarze Figur schräg nach e5 ziehen kann.','Der schwarze Läufer deckt den Bauern auf e5. Schlägt Weiß diesen Bauern, dann kann der Läufer den Turm schlagen.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Sicher Figuren gewinnen',icon:'♜',intro:'Manchmal kannst du eine gegnerische Figur schlagen, ohne selbst eine zu verlieren. Schau immer, ob deine Figur nach dem Schlagen sicher steht.',rule:'Kannst du die Figur schlagen, ohne dass dein Gegner sofort zurückschlägt?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Schlag den schwarzen Springer, ohne deinen Turm zu verlieren.','d4d6','Der Springer auf d6 ist nicht gedeckt. Der Bauer auf g4 schon: Der Bauer auf h5 kann dort zurückschlagen.','Dein Turm schlägt den Springer auf d6 ganz sicher. Schlägst du stattdessen auf g4, dann kann der Bauer auf h5 zurückschlagen.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Schlag den schwarzen Turm, ohne deinen Läufer zu verlieren.','c3f6','Schau von deinem Läufer aus schräg nach oben.','Du gewinnst einen Turm im Wert von 5 Punkten, und dein Läufer bleibt sicher.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Schlag mit deinem Springer die Figur mit den meisten Punkten. Sorg dafür, dass dein Springer sicher bleibt.','c4e5','Vergleich die Punkte der schwarzen Figuren, die dein Springer schlagen kann.','Du gewinnst die schwarze Dame im Wert von 9 Punkten, ohne deinen Springer zu verlieren.') ]},
 {id:'verdedigen',title:'Rette deine bedrohte Figur',icon:'♞',intro:'Wenn dein Gegner eine deiner Figuren schlagen kann, lässt sie sich oft retten. Zieh sie auf ein sicheres Feld, schlag den Angreifer oder stell etwas zwischen die beiden.',rule:'Schau, welche Figur in Gefahr ist und ob sie nach deinem Zug sicher steht.',items:[
 move(mini({d4:'N',d7:'r'}),'Der schwarze Turm greift deinen Springer an. Zieh deinen Springer auf ein sicheres Feld.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Dein Springer kann von der d-Linie wegspringen.','Dein Springer steht nicht mehr auf der d-Linie. Der schwarze Turm kann hier nichts mehr schlagen.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'Der schwarze Turm greift deinen Läufer an. Zieh deinen Läufer auf ein sicheres Feld.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'Geh schräg von der b-Linie weg und schau, ob dein Läufer nicht auf ein neues angegriffenes Feld kommt.','Dein Läufer steht sicher. Keine schwarze Figur kann hier sofort schlagen.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'Der schwarze Bauer auf f5 greift deinen Turm an. Schlag mit deinem Turm eine schwarze Figur, sodass dein Turm sicher steht.','e4e7','Der Turm kann nach oben zum Springer.','Dein Turm schlägt den Springer auf e7. Der schwarze Bauer kann deinen Turm dort nicht schlagen.') ]},
 {id:'schaak',title:'Schach erkennen und aufheben',icon:'♚',intro:'Du stehst im Schach, wenn dein König angegriffen wird. Das Schach musst du sofort aufheben. Das geht so: mit dem König wegziehen, den Angreifer schlagen oder eine Figur zwischen den Angreifer und deinen König stellen.',rule:'Stehst du im Schach? Sorg dafür, dass dein König nach deinem Zug sicher steht.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Welche schwarze Figur gibt Schach?','e7','Folge der geraden Linie von deinem König aus.','Der Turm auf e7 greift den König auf e1 an.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Bring deinen König auf ein sicheres Feld.',['e1d1','e1d2','e1f1','e1f2'],'Zieh den König nach links oder nach rechts.','Dein König steht nicht mehr auf der Linie des schwarzen Turms und ist sicher.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Heb mit deinem Läufer das Schach auf. Das richtige Feld ist e5.','c3e5','Der Läufer kann sich zwischen den schwarzen Turm und deinen König stellen.','Der Läufer steht zwischen dem schwarzen Turm und dem weißen König. Der König steht nicht mehr im Schach.') ]},
 {id:'mat',title:'Dein erstes Schachmatt',icon:'♛',intro:'Schachmatt heißt: Der König steht im Schach, und kein erlaubter Zug kann das Schach aufheben. Dann ist die Partie vorbei. Beim Patt steht der König nicht im Schach, aber der Spieler hat keinen erlaubten Zug mehr. Das ist unentschieden, auch Remis genannt.',rule:'Schachmatt: Der König kann nicht weg, der Angreifer kann nicht geschlagen und der Angriff nicht versperrt werden.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Setz mit der Dame auf g7 matt.','g6g7','Der weiße König deckt die Dame auf g7. Kann der schwarze König dann noch irgendwohin?','Schachmatt! Der schwarze König kann nicht nach h7 oder g8 und kann die Dame nicht schlagen, weil der weiße König alles deckt.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Setz mit dem Turm auf a8 matt.','a1a8','Der schwarze König sitzt hinter den eigenen Bauern fest. Stell deinen Turm auf die oberste Reihe.','Dein Turm gibt auf Reihe 8 Schach. Der König kann nicht entkommen: g8 ist angegriffen, und auf g7 und h7 stehen die eigenen Bauern. Das nennt man Grundreihenmatt.'), 
 quiz('Wann ist es Schachmatt?',['Der König steht im Schach, und kein Zug kann es aufheben','Der Spieler kann nicht ziehen, steht aber nicht im Schach','Der König steht im Schach, kann aber noch entkommen'],0,'Beim Matt steht der König wirklich im Schach.','Beim Schachmatt steht der König im Schach, und das lässt sich nicht mehr lösen. Kannst du nicht ziehen, stehst aber nicht im Schach, dann ist es Patt.') ]},
 {id:'beginstelling',title:'Deine erste Partie',icon:'♞',intro:'Beginn deine Partie mit einem Bauern in die Mitte des Bretts. Bring deine Springer und Läufer ins Spiel und sorg dafür, dass dein König sicher steht. Eröffnungen auswendig lernen musst du noch nicht.',rule:'Schau vor jedem Zug, ob dein König oder eine deiner Figuren in Gefahr ist.',items:[
 move(START,'Zieh einen der zwei weißen Mittelbauern zwei Felder nach vorn.',['e2e4','d2d4'],'Schau auf die weißen Bauern auf d2 und e2.','Dein Bauer hilft, die Mitte des Bretts zu kontrollieren, und macht Platz für deine anderen Figuren.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Stell den weißen Springer neben deinem König auf f3.','g1f3','Der Springer springt über die eigenen Bauern.','Dein Springer ist im Spiel und greift den schwarzen Bauern auf e5 an.'),
 quiz('Was ist eine gute Gewohnheit vor jedem Zug?',['Die Dame so schnell wie möglich herausbringen','Schauen, ob mein König oder andere Figuren angegriffen werden','Nur auf den eigenen nächsten Zug schauen'],1,'Was kann dein Gegner nach deinem Zug tun?','Wenn du schaust, was dein Gegner schlagen kann, vermeidest du viele Fehler.') ]},
 {id:'bijzonder',title:'Sonderregeln',icon:'♔',intro:'Es gibt drei besondere Züge. Rochade: Dein König geht zwei Felder auf den Turm zu, und dieser Turm springt auf die andere Seite daneben. Beide dürfen noch nicht gezogen haben, und dazwischen darf nichts stehen. Dein König darf dabei nicht im Schach stehen, nicht über ein angegriffenes Feld gehen und nicht auf einem landen. Umwandlung: Ein Bauer auf der letzten Reihe wird zu einer Dame, Turm, Läufer oder Springer. En passant: Geht ein gegnerischer Bauer beim ersten Zug zwei Felder vor und landet neben deinem Bauern, dann darfst du diesen Bauern sofort schräg schlagen, als wäre es nur ein Feld gewesen.',rule:'Rochade, Umwandlung und en passant haben eigene Regeln.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Mach die kurze Rochade: Zieh den weißen König zwei Felder nach rechts.','e1g1','Klick auf e1, danach auf g1. Der Turm geht von selbst nach f1.','Der König steht sicher auf g1, und der Turm kommt nach f1. Der Weg war frei, und kein Feld auf dem Weg war angegriffen.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Zieh den weißen Bauern auf die letzte Reihe und mach daraus eine Dame.','e7e8q','Zieh den Bauern nach e8. In dieser Übung wird daraus automatisch eine Dame.','Der Bauer erreicht die letzte Reihe und wird zu einer Dame. In einer echten Partie darfst du auch einen Turm, Läufer oder Springer wählen.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Schwarz hat den Bauern gerade zwei Felder vorgezogen, von d7 nach d5. Schlag diesen Bauern en passant mit deinem weißen Bauern.','e5d6','Zieh deinen weißen Bauern schräg auf das leere Feld d6, als wäre der schwarze Bauer nur ein Feld vorgegangen.','Der schwarze Bauer auf d5 wird geschlagen. En passant geht nur im allerersten Zug direkt nach dem Doppelschritt.') ]},
 {id:'vork',title:'Ein erster Doppelangriff',icon:'♞',intro:'Beim Doppelangriff greifst du mit einem Zug zwei Figuren an. Ein Springer kann das besonders gut. Ist eine der Figuren der König, muss der Gegner zuerst das Schach aufheben.',rule:'Greif mit einem sicheren Zug zwei Figuren gleichzeitig an.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Stell den Springer auf d6 und greif so den schwarzen König und den Turm an.','e4d6','Schau, welche zwei schwarzen Figuren dein Springer von d6 aus angreift.','Dein Springer greift den König auf f7 und den Turm auf e8 an. Schwarz muss zuerst das Schach aufheben.'), 
 quiz('Warum ist ein Doppelangriff so praktisch?',['Der Gegner kann oft nur ein Ziel retten','Du darfst zwei Figuren gleichzeitig schlagen','Du darfst den König schlagen'],0,'Jeder Spieler darf nur einen Zug machen.','Der Gegner kann oft nur eine Figur retten. Dann kannst du manchmal die andere schlagen.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Stell deinen Springer so, dass der schwarze König und der Turm gleichzeitig angegriffen sind.','b5c7','Von c7 aus kann der Springer sowohl a8 als auch e8 erreichen.','Dein Springer auf c7 gibt dem schwarzen König Schach und greift auch den Turm an. So einen Doppelangriff mit einem Springer nennt man Springergabel.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'Der Abzugsangriff',icon:'♝',intro:'Manchmal macht nicht die Figur, die du ziehst, die eigentliche Arbeit, sondern die Figur dahinter. Du öffnest eine Linie und greifst so zwei Dinge gleichzeitig an. Gibt die vordere Figur auch noch Schach, hat dein Gegner keine Zeit, die Dame zu retten.',rule:'Such eine Figur, die vor deinem eigenen Turm, Läufer oder deiner Dame steht. Kann sie mit Schach wegziehen?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Gewinne die Dame mit einem Abzugsangriff.',['d3h7'],'Dein Läufer steht vor deinem Turm. Welcher Läuferzug gibt Schach?','Der Läufer opfert sich mit Schach auf h7. Der König muss reagieren, und inzwischen schlägt dein Turm die Dame auf d6.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Opfere deine Dame! Diese Stellung wurde wirklich gespielt: Réti gegen Tartakower, Wien 1910.',['d3d8'],'Lock den König nach d8. Schau dann, was dein Läufer und dein Turm zusammen können.','Der König muss schlagen. Danach zieht der Läufer mit Doppelschach ab, und in zwei Zügen ist es Schachmatt.'),
 quiz('Warum ist ein Doppelschach so stark?',['Du darfst zwei Züge machen','Nur ein Königszug hilft noch','Du gewinnst immer die Dame'],1,'Kannst du zwei Angreifer gleichzeitig schlagen oder aufhalten?','Schlagen oder Dazwischenstellen hilft nur gegen einen Angreifer. Bei zweien muss der König selbst weg.')]},
 {id:'spies',pro:true,title:'Der Spieß',icon:'♜',intro:'Beim Spieß greifst du eine wichtige Figur an, und auf derselben Linie steht dahinter eine andere. Die vordere muss weg, dann schlägst du die hintere. Es ist also eine umgekehrte Fesselung.',rule:'Steht der König auf einer Linie mit einer anderen Figur? Dann gib auf dieser Linie Schach.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Gib Schach und gewinne so die Dame.',['a1e1'],'König und Dame stehen beide auf der e-Linie.','Der König muss von der Linie weg, und dein Turm schlägt die Dame auf e8.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Gewinne den Turm mit deinem Läufer.',['b1a2'],'Zieh eine schräge Linie durch den König zum Turm. Wo fängt sie an?','Von a2 aus gibt dein Läufer Schach. Geht der König weg, gehört der Turm auf g8 dir.'),
 quiz('Was ist der Unterschied zwischen einer Fesselung und einem Spieß?',['Beim Spieß steht die wichtigste Figur vorn','Einen Spieß kann nur ein Springer','Es gibt keinen Unterschied'],0,'Schau, wer vorn steht.','Bei einer Fesselung steht die weniger wichtige Figur vorn und darf nicht weg. Beim Spieß steht die wichtigste vorn und muss weg.')]},
 {id:'lokken',pro:true,title:'Hinlenken und Ablenken',icon:'♛',intro:'Manchmal opferst du eine Figur, um eine gegnerische auf ein schlechtes Feld zu locken oder von einer wichtigen Aufgabe wegzulocken. Das Opfer kostet Punkte, aber was danach kommt, ist viel mehr wert.',rule:'Frag dich: Auf welchem Feld hätte ich den König oder die Dame gern?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Setz in zwei Zügen matt. Traust du dich?',['c4g8'],'Der König sitzt in der Ecke. Nur g8 ist noch frei. Mach dieses Feld zu!','Der Turm muss die Dame auf g8 schlagen. Dann sitzt der König fest, und dein Springer setzt auf f7 matt. Das nennt man ersticktes Matt.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Gewinne die Dame mit einem Turmopfer.',['h1h8'],'Der König deckt seine Dame. Lock ihn weg.','Der König muss auf h8 schlagen und lässt seine Dame allein. Du schlägst sie auf f8, mit Schach.'),
 quiz('Du bietest eine Figur an. Wann ist das ein gutes Opfer?',['Wenn es schön aussieht','Wenn dein Gegner nicht aufpasst','Wenn du schon gesehen hast, was danach kommt'],2,'Ein Opfer ist kein Glücksspiel.','Rechne zuerst aus, was passiert, wenn das Opfer angenommen wird, und auch, wenn es abgelehnt wird.')]},
 {id:'bewaker',pro:true,title:'Den Verteidiger beseitigen',icon:'♞',intro:'Eine gut gedeckte Figur wirkt sicher. Aber wer deckt sie? Schlag diesen Verteidiger oder jag ihn weg, und die Figur dahinter steht plötzlich allein da.',rule:'Frag bei jeder gedeckten Figur: Wer deckt sie, und kann ich den schlagen?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Gewinne eine Figur, indem du zuerst den Verteidiger schlägst.',['b5c6'],'Dein Springer will auf d4 schlagen. Wer deckt dieses Feld?','Der Springer auf c6 war der einzige Verteidiger. Schwarz kann nicht zurückschlagen und gleichzeitig den Läufer retten.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','Setz in zwei Zügen matt: Wer bewacht h7?',['d5f6'],'Deine Dame und dein Läufer schauen beide auf h7. Ein einziger Springer hält sie auf.','Du schlägst den Verteidiger auf f6. Womit Schwarz auch zurückschlägt, deine Dame setzt auf h7 matt.'),
 quiz('Eine Figur ist einmal angegriffen und einmal gedeckt. Wie gewinnst du sie?',['Sofort schlagen','Noch ein Angreifer dazu, oder der Verteidiger weg','Warten, bis sie wegzieht'],1,'Zähl die Angreifer und die Verteidiger.','Du gewinnst die Figur erst, wenn es mehr Angreifer als Verteidiger gibt.')]},
 {id:'tussen',pro:true,title:'Der Zwischenzug',icon:'♞',intro:'Dein Gegner schlägt etwas und erwartet, dass du sofort zurückschlägst. Aber musst du das? Manchmal hast du vorher einen stärkeren Zug: Schach, Matt oder eine noch größere Drohung. Danach schlägst du immer noch zurück.',rule:'Bevor du zurückschlägst: Gibt es vorher ein Schachgebot?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','Schwarz hat gerade deine Dame geschlagen. Schlag nicht zurück, sondern setz in zwei Zügen matt!',['c4f7'],'Drei Leichtfiguren stehen rund um den König bereit. Fang mit einem Schach auf f7 an.','Der König kann nur nach e7, und dann setzt der Springer auf d5 matt. Das ist das berühmte Seekadettenmatt.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','Die Damen wurden gerade getauscht, und du darfst zurückschlagen. Aber es geht zuerst etwas Besseres.',['d5e7'],'Welche Figur kann schlagen und dabei Schach geben?','Dein Springer schlägt zuerst den Läufer auf e7 mit Schach. Danach schlägst du in Ruhe die Dame auf d1. Eine ganze Figur gewonnen!'),
 quiz('Warum klappt ein Zwischenzug meistens mit Schach?',['Auf Schach muss dein Gegner reagieren','Schach bringt Extrapunkte','Sonst ist der Zug verboten'],0,'Was muss dein Gegner tun, wenn er im Schach steht?','Bei Schach hat dein Gegner keine Zeit für die eigene Drohung. So verlierst du nichts.')]},
 {id:'rij',pro:true,title:'Die schwache Grundreihe',icon:'♜',intro:'Nach der Rochade steht der König oft hinter drei Bauern. Sicher, aber auch eingesperrt! Kommt ein Turm oder eine Dame auf die Grundreihe, ist es matt. Alles dreht sich also um die Frage: Wer bewacht diese Reihe?',rule:'Mach rechtzeitig ein Luftloch für deinen König, zum Beispiel mit dem h-Bauern.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Setz in zwei Zügen matt, mit einem Damenopfer.',['b2b8'],'Wer bewacht b8? Und wer schaut von b1 aus mit?','Der Turm muss auf b8 schlagen, und dein Turm schlägt mit Matt zurück.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','Wieder Matt in zwei. Traust du dich nochmal?',['e2e8'],'Die schwarze Dame muss die Grundreihe ganz allein bewachen.','Deine Dame opfert sich auf e8. Nach dem Schlagen kommt dein Turm, und der König hat kein Luftloch.'),
 quiz('Wie verhinderst du ein Matt auf der Grundreihe?',['Den König in die Mitte bringen','Alle Türme tauschen, koste es, was es wolle','Einen Bauern vor dem König ein Feld vorziehen'],2,'Der König braucht einen Ausweg.','So ein Luftloch kostet einen Zug und rettet später die ganze Partie. Mach es, wenn gerade nichts Dringendes ansteht.')]},
 {id:'aanval',pro:true,title:'Der Königsangriff',icon:'♝',intro:'Der beste Angriff kommt nicht mit einer Figur, sondern mit drei oder vier. Bring sie zuerst in die Nähe des Königs. Erst dann reißt du die Bauernmauer ein, manchmal mit einem Opfer.',rule:'Zähl die Angreifer und die Verteidiger rund um den König. Hast du mehr? Dann darfst du mutig sein.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','Das klassische Läuferopfer: Gib deinen Läufer her.',['d3h7'],'Dein Springer kann gleich nach g5 und deine Dame nach h5. Wie lockst du den König heraus?','Nach dem Schlagen auf h7 folgt ein Springerschach auf g5. Dann kommt deine Dame dazu, und der König hat keine Mauer mehr.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','Der König ging zurück nach g8. Hol deine Dame dazu!',['d1h5','d1d3'],'Von welchem Feld aus droht deine Dame Matt auf h7?','Jetzt droht Matt auf h7, und Schwarz muss viel Material geben, um das aufzuhalten.'),
 quiz('Wann ist das klassische Läuferopfer meistens stark?',['Immer, wenn der König rochiert hat','Wenn mein Springer und meine Dame schnell mitmachen können','Wenn ich hinten liege'],1,'Ein Läufer allein setzt nicht matt.','Ohne Hilfe hast du einfach einen Läufer verschenkt. Rechne also zuerst: Springer nach g5, Dame nach h5, und dann?')]},
 {id:'eind',pro:true,title:'Endspiel: König und Bauer',icon:'♚',intro:'Ist fast alles vom Brett, wird der König zum Kämpfer. Stell ihn vor deinen Bauern und sorg dafür, dass er dem anderen König genau gegenübersteht, mit einem Feld dazwischen. Ist dein Gegner dann am Zug, muss er weichen. Das nennt man Opposition.',rule:'Erst der König, dann der Bauer.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Nur ein einziger Zug gewinnt. Welcher?',['d2e3'],'Stell deinen König genau gegenüber dem schwarzen König auf.','Auf e3 hast du die Opposition. Schwarz muss zur Seite, und dein König spaziert vor.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Drei gegen drei, und kein König kann mehr helfen. Brich durch!',['b5b6'],'Opfere zuerst den mittleren Bauern.','Egal mit welchem Bauern Schwarz schlägt, ein Weg wird frei. Einer deiner Bauern wird zur Dame.'),
 quiz('Wohin gehört dein Turm in einem Endspiel mit Freibauer?',['Hinter den Freibauern','Vor den Freibauern','Neben den König'],0,'Je weiter der Bauer läuft, desto mehr Platz bekommt der Turm. Von welcher Seite?','Von hinten schiebt dein Turm den Bauern an und bekommt immer mehr Platz. Davor steht er nur im Weg.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','Blubb! Was für ein hübscher Fliesenboden. Wo darf mein Ufo landen?','Jedes Kästchen hat einen Namen, Blubb: ein Buchstabe und eine Zahl. Wer den kennt, findet immer seinen Landeplatz.'],
 toren:['bliep','Biep. Frage: Kann der Turm eine Ecke abkürzen?','Nein, Bitti. Ein Turm fährt wie ein Zug: geradeaus oder zur Seite, und hier sogar pünktlich. Abbiegen kostet einen neuen Zug.'],
 loper:['vonk','GRRR! Warum darf dieser Läufer nicht einfach GERADEAUS?','Weil schräg die große Stärke ist, Funki. Und weißt du, was lustig ist? Ein Läufer betritt sein Leben lang nie die andere Farbe.'],
 dame:['kosma','Wir vermuten, dass die Dame alles darf. Beinahe schon eine Königin.','Fast alles, Majestät. Gerade und schräg, so weit wie gewünscht. Nur springen geht nicht.'],
 paard:['kwak','Quaaak! Endlich eine Figur, die springen kann! Wie weit springt sie?','Immer gleich weit, Quak: zwei Felder gerade und eins zur Seite. Siehst du den Buchstaben L?'],
 koning:['piep','Warum macht der König nur ein Schrittchen? Hat er auch ein bisschen Angst?','Nur vorsichtig, Pieps. Wird er gefangen, ist das Spiel vorbei. Darum schaut ein König genau, wohin die Reise geht.'],
 pion:['blub','So klein! Kann ein Bauer überhaupt was, blubb?','Kleiner Bauer, große Träume, Blubb. Wer es bis ganz nach drüben schafft, darf eine Dame werden.'],
 materiaal:['bliep','Berechnung: Drei Bauern sind schöner als ein Turm. Richtig?','Zähl die Punkte, Bitti: Drei Bauern sind 3 Punkte, ein Turm ist 5. Du kannst doch so gut rechnen?'],
 dreiging:['piep','Woher weiß ich, ob was Gruseliges kommt?','Gute Frage, Pieps. Schau nach jedem gegnerischen Zug: Welche meiner Figuren kann jetzt geschlagen werden?'],
 veilig:['vonk','Ich schlage IMMER! ALLES! Das ist doch schlau?','Nur wenn niemand zurückschlägt, Funki. Erst gucken, dann happs.'],
 verdedigen:['piep','Wenn sie meinen Springer angreifen, renn ich am liebsten weg. Darf ich das?','Klar, Pieps. Weglaufen ist erlaubt. Du kannst aber auch zurückschlagen oder etwas dazwischenstellen.'],
 schaak:['oehoe','Eine klassische Frage, Kollege: Auf wie viele Arten entkommt man einem Schach?','Auf drei, Professor: weglaufen, schlagen oder dazwischenstellen. Mehr gibt es nicht, und da lüge ich ausnahmsweise nicht.'],
 mat:['kosma','Wir wünschen den gegnerischen König. Dürfen wir ihn schlagen?','Nicht nötig, Majestät. Kann er nirgends mehr hin, haben Sie schon gewonnen. Das nennt man Schachmatt.'],
 beginstelling:['oehoe','Meine Schüler beginnen gern mit dem Randbauern. Was raten Sie?','Die Mitte, Professor. Und dann Springer und Läufer dazu. Eine schlafende Armee gewinnt nicht.'],
 bijzonder:['blub','Blubb?! Der König und der Turm ziehen gleichzeitig? Ist das nicht geschummelt?','Das ist wirklich erlaubt, Blubb. Einmal pro Partie, und nur wenn der Weg frei und sicher ist. Das ist die Rochade.'],
 vork:['kwak','Quak! Kann mein Springer zwei Häppchen gleichzeitig angreifen?','Kann er, Quak. Und nur eins davon ist zu retten. Darum heißt das Gabel!'],
 aftrek:['fabiaan','Erst schauen Sie auf meine linke Hand… und dann ist Ihre Dame weg! Wie heißt dieser Trick beim Schach?','Abzugsangriff, Till. Alle schauen auf die Figur, die zieht, und die Figur dahinter schlägt zu.'],
 spies:['joris','Bei uns in der Küche kommt alles auf den Spieß. Geht das mit Schachfiguren auch?','Aber ja. Zwei Figuren auf einer Linie, und dein Turm ist der Spieß. Die vordere läuft weg, die hintere gehört dir.'],
 lokken:['isabeau','Drei Prinzen kamen zu meinem Turm. Ich stellte einen Kuchen auf die Treppe. Raten Sie mal, wo sie standen?','Genau da, wo Sie sie haben wollten. Das ist Hinlenken, Prinzessin. Auf dem Brett heißt der Kuchen Opfer.'],
 bewaker:['machteld','Man munkelt, dieser Läufer sei nur sicher, weil der Springer auf ihn aufpasst. Stimmt das?','Stimmt genau, Kunigunde. Schick also den Springer weg, und der Läufer hat niemanden mehr.'],
 tussen:['zwart','Man schlägt mich. Ich schlage nicht zurück. Noch nicht.','Sehr weise, schwarzer Kollege. Erst der Zug, mit dem niemand rechnet, dann die Rechnung.'],
 rij:['roderik','Mein Tor hat vorn drei Wachen! Was kann da noch schiefgehen?','Die Hintertür, Rüdiger. Wenn da niemand steht, spaziert der Feind einfach herein.'],
 aanval:['kosma','Wir wünschen einen Palast zu stürmen. Wie viele Sternenschiffe schicken wir?','Eins ist zu wenig, Majestät. Drei sind ein Angriff. Erst sammeln, dann durch die Mauer.'],
 eind:['anselmus','Es steht ja fast nichts mehr auf dem Brett. Sollen wir eine Käsepause machen?','Jetzt geht es erst los, Bruder. Der König zieht die Stiefel an und marschiert selbst nach vorn.']
};
const huntTexts={
 toren:['Sternenjagd mit dem Turm','Sammle alle Sterne. Schaffst du es in möglichst wenigen Zügen?'],loper:['Schräge Sternenjagd','Sammle alle Sterne mit deinem Läufer. Manchmal ist ein Umweg der kürzeste Weg.'],
 dame:['Königliche Sternenjagd','Sammle alle Sterne mit deiner Dame. Welchen holst du zuerst?'],paard:['Sprung zu den Sternen','Sammle alle Sterne mit deinem Springer. Zähl jedes Mal deinen L-Sprung.'],
 koning:['An den Wächtern vorbei','Geh mit deinem König zum Stern. Bleib weg von angegriffenen Feldern!'],pion:['Auf die andere Seite','Futtere alle schwarzen Figuren mit deinem Bauern auf. Geschlagen wird nur schräg nach vorn.'],
 materiaal:['Alles auffuttern','Schlag alle schwarzen Figuren in möglichst wenigen Zügen.'],dreiging:['Schleich an den Wächtern vorbei','Hol die Sterne, aber lande nie auf einem angegriffenen Feld.'],
 veilig:['Erst gucken, dann happs','Schlag alles. Achtung: Manche Figuren werden bewacht. Welche schlägst du zuerst?'],verdedigen:['Der Springer entwischt','Bring deinen Springer an den Wächtern vorbei zu den Sternen.'],
 schaak:['Der König auf der Flucht','Geh mit deinem König zum Stern, ohne je im Schach zu stehen.'],vork:['Hungriger Springer','Schlag alle schwarzen Figuren mit deinem Springer. Wähl deine Sprünge gut.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Lass Blubb landen',prompt:'Tipp auf das Feld, auf dem Blubbs Ufo landen soll.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Mattmeister','Setz viermal in einem Zug schachmatt.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'Der Bauer auf h3 deckt ein Feld direkt neben dem König.','Die Dame setzt matt, gedeckt durch den Bauern auf h3.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'Die Dame bewacht die b-Linie. Welche Figur kann auf der a-Linie Schach geben?','Der Turm gibt Schach, und die Dame nimmt alle Fluchtfelder weg.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Such ein Schachgebot mit deinem Läufer.','Der Läufer gibt Schach, und der König kann nirgends mehr hin.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'Dein Springer springt über alles hinweg. Von wo aus wird der König angegriffen?','Der Springer setzt matt: Alle Fluchtfelder sind besetzt oder bewacht.']]],
 beginstelling:['Bau deine Armee auf','Spiel die ersten vier Züge einer guten Partie. Schwarz antwortet jedes Mal.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Zieh den Bauern vor deinem König zwei Felder nach vorn.','Du nimmst die Mitte und machst Platz für deinen Läufer und deine Dame.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'Welcher Springer kann den Bauern auf e5 angreifen?','Dein Springer macht mit und greift gleich etwas an.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Jetzt dein Läufer. Zieh auf ein aktives Feld, auf Reihe 4 oder 5.','Dein Läufer steht aktiv, und dein König kann gleich rochieren.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Bring deinen König in Sicherheit: zwei Felder nach rechts.','Dein König steht sicher, und dein Turm macht mit. So beginnt eine starke Partie!']]],
 bijzonder:['Rittertricks','Mach vier besondere Züge.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Rochiere auf die andere Seite: Der König geht zwei Felder nach links.','Das ist die lange Rochade: Der Turm kommt nach d1, neben den König.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'Ein Bauer darf auch schlagend auf die letzte Reihe kommen.','Du schlägst den Springer und bekommst eine neue Dame.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'Schwarz hat gerade h7 nach h5 gespielt. Schlag diesen Bauern, als stünde er auf h6.','En passant: Das geht nur sofort nach dem Doppelschritt.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Jetzt spielst du Schwarz. Auch der schwarze König darf rochieren.','Kurze Rochade für Schwarz: der König nach g8, der Turm nach f8.']]],
 aftrek:['Vorhang auf','Gewinne dreimal mit einem Abzugsangriff.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'Welcher Springerzug gibt Schach und öffnet die Linie deines Turms?','Der Springer gibt Schach auf g6. Schlägt Schwarz ihn, dann schlägt dein Turm die Dame auf e7.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Such das Feld, von dem aus dein Springer den König auf h7 angreift.','Schach auf f6, und dein Turm schaut genau auf die Dame auf d7.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'Das ist Rétis Partie, einen Zug später. Welcher Läuferzug gibt Doppelschach und lässt keinen Ausweg?','Doppelschach! Geht der König nach c7, setzt dein Läufer auf d8 matt. Geht er nach e8, erledigt es dein Turm.']]],
 spies:['Am Grillspieß','Drei Stellungen, dreimal geradeaus schauen.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Dein Bauer will zur Dame werden, aber dein Turm steht im Weg. Lass Schwarz deinen Bauern ruhig schlagen!','Schlägt Schwarz den Bauern auf a7, gibst du auf h7 Schach und gewinnst den Turm. Schlägt Schwarz nicht, holst du dir eine Dame.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'König und Turm stehen nebeneinander auf der obersten Reihe.','Schach auf b8. Der König geht zur Seite, und du schlägst den Turm auf h8.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Dein Läufer sucht die lange Diagonale.','Schach auf b2. Hinter dem König steht die Dame auf g7, und die holst du dir gleich.']]],
 lokken:['Komm ruhig her','Zweimal locken. Einmal spielst du Schwarz.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Biete deinen Turm auf der obersten Reihe an. Wohin muss die Dame dann, und was kann dein Springer danach?','Die Dame schlägt auf c8, und dein Springer greift von e7 aus König und Dame an.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'Kennst du das erstickte Matt noch? Diesmal mit Schwarz.','Der Turm muss auf g1 schlagen, und dein Springer setzt auf f2 matt.']]],
 bewaker:['Ohne Leibwache','Beseitige zweimal den Verteidiger. Du spielst Schwarz.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'Der Läufer auf d5 ist nur durch eine einzige Figur gedeckt.','Ohne den Springer auf c3 ist der Läufer auf d5 ungedeckt. Weiß kann immer nur eine Sache gleichzeitig.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'Deine Dame auf h5 und dein Läufer auf d6 wollen nach h2.','Der Verteidiger auf f3 ist weg. Deine Dame setzt auf h2 matt.']]],
 tussen:['Moment, erst noch das hier','Zwei Zwischenzüge. Einmal spielst du Schwarz.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'Das Seekadettenmatt, letzter Zug. Dein Springer auf c3 darf es vollenden.','Matt auf d5, während der schwarze Läufer noch stolz auf d1 steht, auf dem Feld deiner Dame.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'Weiß hat gerade deine Dame auf d8 geschlagen. Kann dein Springer zuerst etwas anderes?','Dein Springer schlägt den Läufer auf e2 mit Schach. Die Dame auf d8 läuft nicht weg.']]],
 rij:['Klopf, klopf!','Gewinne zweimal dank der Grundreihe.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'Die gegnerische Dame auf c4 wirkt durch den Turm auf c8 gedeckt. Aber kann dieser Turm überhaupt weg?','Schlägt der Turm auf c4 zurück, setzt deine Dame auf b8 matt.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'Deine Dame wird auf der c-Linie angegriffen. Rechne den ganzen Abtausch durch!','Du gibst deine Dame für zwei Türme, und danach droht auch noch Matt auf c8. Schwarz kommt zu kurz.']]],
 aanval:['Der Gnadenstoß','Drei berühmte Mattbilder. Opfern erlaubt.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Dein Springer versperrt g8 und g6. Wie öffnest du die h-Linie für deinen Turm?','Der König schlägt auf h7, dein Turm kommt nach h4: matt. Das nennt man Anastasia-Matt.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, Paris 1858, gespielt in einer Loge der Oper. Opfere deine Dame!','Der Springer muss auf b8 schlagen, und dein Turm setzt auf d8 matt. Vielleicht die bekannteste Partie aller Zeiten.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Deine Dame und dein Springer zielen auf dasselbe Feld.','Matt auf h7. Der Springer deckt deine Dame, also kann der König nichts tun.']]],
 eind:['Jeder Schritt zählt','Vier Endspiele mit jeweils nur einem guten Zug.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Such die Opposition.','Auf e4 stehst du dem schwarzen König auf e6 genau gegenüber. Er muss weichen.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Vergiss deinen Bauern mal kurz. Welcher Königszug hält den schwarzen König auf?','Dein König steht vor dem Bauern, und der schwarze König kommt nicht durch.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'Wieder ein einziger guter Zug. Der Bauer darf noch nicht laufen.','Auf d3 nimmst du die Opposition gegenüber dem König auf d5.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'Ein Wunder von Réti aus dem Jahr 1921. Dein Bauer scheint verloren und der gegnerische nicht aufzuhalten. Trotzdem ist es Remis!','Dein König läuft schräg und nähert sich so beiden Bauern gleichzeitig. Eins der beiden Ziele erreicht er immer.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Ich bin blutiger Anfänger',desc:'Ich lerne das Brett, die Figuren und die Spielregeln.',start:0,tag:'Bei null anfangen',icon:'♟'},
 {title:'Ich weiß, wie die Figuren ziehen',desc:'Ich übe Figuren schlagen und decken.',start:7,tag:'Lerne sicher spielen',icon:'♜'},
 {title:'Ich will schon etwas mehr',desc:'Ich übe Schach, Schachmatt, die ersten Züge und Doppelangriffe.',start:11,tag:'Einfache Taktik',icon:'♞'}
];
export const beginnerPaths=paths;
const GD={der:'die',ein:'eine',dein:'deine',mein:'meine',sein:'seine',ihr:'ihre',unser:'unsere',kein:'keine',den:'die',einen:'eine',deinen:'deine',meinen:'meine',seinen:'seine',ihren:'ihre',unseren:'unsere',keinen:'keine',diesen:'diese',dieser:'diese',jeden:'jede',jeder:'jede',welcher:'welche',welchen:'welche',dem:'der',einem:'einer',deinem:'deiner',meinem:'meiner',seinem:'seiner',ihrem:'ihrer',unserem:'unserer',diesem:'dieser',jedem:'jeder',welchem:'welcher',des:'der',zum:'zur',beim:'bei der',vom:'von der',im:'in der'},hoofd=(w,x)=>w===w.toUpperCase()&&w.length>1?x.toUpperCase():w[0]===w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x,esFix=t=>String(t)
.replace(/(^|[^\wÀ-ÿ])(den|dem|des|(?:ein|dein|mein|sein|ihr|unser|kein|dies|jed|welch)(?:en|em|es)|zum|beim|vom) ((?:[a-zäöüß]+ )?(?:[a-h]-)?)Bauer(?![\wÀ-ÿ])/gi,'$1$2 $3Bauern')
.replace(/(^|[^\wÀ-ÿ])(des|eines|deines|meines|ihres) ((?:[a-zäöüß]+ )?)(Turm|König|Läufer|Springer)(?![\wÀ-ÿ])/gi,'$1$2 $3$4s')
.replace(/(greift |Greif |schlagen und )((?:[^.!?;:](?!greift))*?) (an|schlagen)(?![\wÀ-ÿ])/g,(m,a,b,c)=>a+b.replace(/(^| und |gleichzeitig )der (?=(?:[a-zäöüß]+er? )?(?:König|Turm|Läufer|Springer|Bauer|Dame))/g,'$1den ')+' '+c)
.replace(/(^|[^\wÀ-ÿ])((?:ein|dein|mein|sein|ihr|unser|kein|dies|jed|welch)(?:em|en|er)?|der|den|dem|des|zum|beim|vom|im) ((?:[a-zäöüß]+(?:e|er|en) ){0,2})(?=(?:[a-h]-)?Dame(?!n|[a-zß]))/gi,(m,p,w,adj)=>{const k=w.toLowerCase(),x=GD[k];if(!x)return m;const dat=/(em|des|zum|beim|vom|im)$/.test(k)&&k!=='dieser';return p+hoofd(w,x)+(dat?'\u00a0'+adj:' '+adj.replace(/e[rn] /g,'e '))})
.replace(/(^|[^\wÀ-ÿ])(treuer|kleiner|lieber|liebster|neuer|weißer|schwarzer|gegnerischer) (?=Dame(?![a-zß]))/gi,(m,p,w)=>p+w.slice(0,-1)+' ')
.replace(/(^|[^\wÀ-ÿ])(ihn|den|er)((?: [^.!?,;:]*)?, (?:deine|meine|unsere|ihre) Dame)/gi,(m,p,w,r)=>p+hoofd(w,{ihn:'sie',den:'die',er:'sie'}[w.toLowerCase()])+r)
.replace(/(^|[^\wÀ-ÿ])(in|nach|mit|von|aus|bei|seit) (\d+(?:,\d)?|zwei|drei) (?:(erlaubte|verschiedene) )?(Züge|Punkte)(?![a-z])/g,(m,p,a,n,j,z)=>p+a+' '+n+' '+(j?j+'n ':'')+z+'n')
.replace(/(kann (?:Weiß|Schwarz)|danach|schlägt) der (?=(?:[a-zäöüß]+ )?(?:König|Turm|Läufer|Springer|Bauer)(?![a-z]))/g,'$1 den ');
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'König',Q:'Dame',R:'Turm',B:'Läufer',N:'Springer',P:'Bauer'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'So funktioniert es':j===0?'Schön, das ist es!':['Gut gemacht!','Stark gefunden!','Genau!','Völlig richtig!'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'Blubb! Ich suche Feld '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='Diese Figur kann da nicht hin.';game.mood='denk';render(false);return}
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
  oops:{joris:'Oje. Das riecht nicht gut.',anselmus:'Es sei dir verziehen.',fabiaan:'Daneben! Aber lustig.',machteld:'Ich hab nichts gesehen.',roderik:'Pah! Nochmal!',isabeau:'Fast. Prinz Nummer zwei hat das auch gemacht.',zwart:'Nein.',blub:'Blubb? Knapp daneben.',piep:'Oje… fast.',kwak:'Quak, danebengesprungen!',bliep:'Biep. Anderer Zug nötig.',vonk:'Grr! Nochmal!',oehoe:'Beinahe, werter Schüler.',kosma:'Nein. Versuch es königlicher.'},
  start:{joris:'Hü hott, los geht\'s!',anselmus:'Nur die Ruhe.',fabiaan:'Meine Damen und Herren, aufgepasst!',machteld:'Ich schau zu. Alle schauen zu.',roderik:'ZUM ANGRIFF!',isabeau:'Erst denken. Das hilft.',zwart:'Fang an. Die Raben schauen zu.',blub:'Blubb, zisch einfach los!',piep:'Schön sachte, ja?',kwak:'Hopp hopp, auf die Plätze!',bliep:'Biep. Spiel geladen.',vonk:'ANGRIFF!',oehoe:'Erst schauen, werter Schüler.',kosma:'Überrasche uns, Erdling.'},
  good:{joris:'Treffer! Dafür gibt\'s einen Apfel.',anselmus:'Halleluja. Leise.',fabiaan:'Tadaa!',machteld:'Das erzähl ich weiter.',roderik:'SO MACHT MAN DAS!',isabeau:'Vernünftig.',zwart:'Gut.',blub:'Blubb, hab ihn!',piep:'Pieps, toll!',kwak:'Quaak! Lecker!',bliep:'Biep. Ziel erreicht.',vonk:'HA! Noch einer!',oehoe:'Sehr gut.',kosma:'Nicht übel.'},
  caught:{blub:'Oje blubb, erwischt!',piep:'Iiieps! Er hat dich gesehen!',kwak:'Quak! Schnell zurück!',bliep:'Alarm. Feld bewacht.',vonk:'AUA! Das brennt!',oehoe:'Ach, ein Wächter.',kosma:'Na na. Bewachtes Gebiet.'},
  win:{joris:'Ich renn in den Stall und erzähl es allen!',anselmus:'Ein kleines Wunder. Und du hast es vollbracht.',fabiaan:'Stehende Ovationen!',machteld:'Bis zum Abendbrot wissen es alle.',roderik:'SIEG!',isabeau:'Endlich jemand, der nachdenkt.',zwart:'Du hast meinen Respekt. Und eine Rose.',blub:'Blubb blubb hurra!',piep:'Pieps pieps, juhu!',kwak:'Quaaak! Salto!',bliep:'Biep! Konfetti!',vonk:'ROAAAR! JAAA!',oehoe:'Ausgezeichnete Arbeit!',kosma:'Wir applaudieren. Leise.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Ups, das ist '+sq(i)+'. Ich suche '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'Blubb ist gelandet. Alle fünf Felder gefunden!':'Fünf Treffer ohne einen Fehler. Du bist ein echter Fluglotse!';render(false);party();return}
  game.say='Gelandet! Jetzt nach '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Dorthin kann dein '+pieceNames[game.s.b[from]]+' nicht ziehen. Die Punkte zeigen, wohin es geht.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+' kannst du geschlagen werden. Welche schwarze Figur bewacht dieses Feld?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='Von hier aus klappt es nicht mehr. Fang diese Runde ruhig neu an.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='Schau mal auf das markierte Feld.'}else game.note='Fang diese Runde neu an, dann klappt es bestimmt.';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'weißer ':'schwarzer ')+pieceNames[p.toUpperCase()]:star?' Stern':'');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(hunt?label:sq(i))+'"'+(solved||game.done?' disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):star?'<span class="hunt-star" aria-hidden="true">★</span>':!hunt&&game.ufo===i?'<span class="hunt-ufo" aria-hidden="true">🛸</span>':'')+'</button>';
  }).join('')+'</div></div>';
 }
 function guestHTML(){
  if(j!==0)return '';
  const [bot,ask,answer]=guests[lessons[l].id];
  return '<section class="panel lesson-talk"><div class="lesson-guest"><img src="./assets/bots/'+bot+(solved?'-blij':'-denk')+'.svg" alt="" width="200" height="200"><q class="bot-say">'+esc(ask)+'</q></div><div class="lesson-guest answer"><q class="bot-say">'+esc(answer)+'</q><span class="begin-ridder ridder-sprite" data-mood="approve" aria-hidden="true"></span></div></section>';
 }
 function seriesBoard(){
  const flip=position.c==='b'&&!game.done||game.done&&position.c==='w',to=selected<0?[]:legal(position).filter(m=>m.f===selected).map(m=>m.t);
  return '<div class="begin-boardarea"><div class="board begin-board">'+Array.from({length:64},(_,k)=>{
   const i=flip?63-k:k,p=position.b[i],cls=[(i%8+Math.floor(i/8))%2?'dark':'light',i===selected?'selected':'',to.includes(i)?'legal':'',p?'occupied':'',game.done&&lastMove?.includes(i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'weißer ':'schwarzer ')+pieceNames[p.toUpperCase()]:' leer'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'Du spielst mit Weiß.':'Du spielst mit Schwarz.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' von 3 Kronen">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Spiel'+(hunt?' · Runde '+(game.round+1)+' von '+q.rounds:' · '+game.at+' von '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'Zug':'Züge')+' · möglich in <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'Spiel geschafft!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Deine Kronen pro Runde:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>Runde gewonnen!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'Kürzer geht es nicht!':game.crowns[game.round]?'Geht es auch in '+game.par+' Zügen?':'Jetzt versuch es mal selbst.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Fertig ›':'Nächste Lektion ›')+'</button><button id="bretry" class="secondary">Nochmal spielen</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Nächste Runde ›</button>'+(ser?'':'<button id="hagain" class="secondary">Nochmal</button>')
     :hunt?'<button id="hhint" class="secondary">Gib mir einen Tipp</button>'+(ser?'':'<button id="hagain" class="secondary">Nochmal</button>')+'<button id="hshow" class="ghost">Mach es mal vor</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Gelöst':q.kind==='move'?(position.c==='w'?'Weiß am Zug':'Schwarz am Zug'):'Schau auf das Brett')+'</strong><span>Weiß unten</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'weißer ':'schwarzer ')+pieceNames[p.toUpperCase()]:' leer');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Tipp zuerst auf deine Figur und dann auf das Zielfeld.':q.kind==='tap'?'Tipp auf das gesuchte Feld.':'Lies die Stellung und wähl eine Antwort.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','Fast!','Schau nochmal auf das Brett. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Wähl zuerst deine eigene Figur','Tipp auf die Figur, die du ziehen willst.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Dieser Zug ist nicht erlaubt.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Der Zug ist erlaubt, aber nicht die Lösung.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Versuch es nochmal',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','Tipp',q.hint+(q.kind==='move'&&hint===2?' Das Zielfeld ist jetzt markiert.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Gemeinsam üben':'Du bist an der Reihe',body:j===0?'Lies die Erklärung und folge den markierten Feldern.':'Wähl deine Antwort oder mach einen Zug.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ Mein Weg':'‹ Alle Anfängerlektionen')+'</button><span>'+(range?range.list.length>1?'Teil '+(range.at+1)+' von '+range.list.length:'Lektion':'Lektion '+(l+1)+' von '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Beispiel':isGame(lesson.items[i])?'♛ Spiel':'Übung '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="Der Baron in Rüstung"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Erklärung ausblenden':'Erklärung ansehen')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Merk dir:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Vorlesen</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Beispiel mit Hilfe':'Übung '+j+' von '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Weiter auf meinem Weg ›':j+1===lesson.items.length?(l+1===lessons.length?'Zur Übersicht':'Nächste Lektion ›'):'Nächste Übung ›')+'</button><button id="bretry" class="secondary">Nochmal machen</button>':'<button id="bhint" class="secondary">Gib mir einen Tipp</button><button id="bsolution" class="ghost">Lösung zeigen</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Mit Hilfe gelöst.':'Allein gelöst.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Erklärung ausblenden':'Erklärung ansehen';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
 }
 /* Op een klein scherm schuift de reactie met de knop erbij in beeld, vrij van de balk onderaan. */
 function toonKnop(el){requestAnimationFrame(()=>{const k=el.querySelector('#bnext,#hnext')||el.querySelector('.begin-feedback');if(!k||innerWidth>980)return;const b=document.querySelector('#nav')?.getBoundingClientRect(),n=b&&b.top>innerHeight/2?b.top:innerHeight,d=k.getBoundingClientRect().bottom+12-n;if(d>0)window.scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
 /* De speelhoek onder de weg: elk spelletje met zijn gastheer en je beste kroontjes. */
 function gamePic(id,q){
 const P=p=>pieceMarkup(p),cells=Array(9).fill(''),E=e=>'<b class="mini-emoji">'+e+'</b>';
 if(q.kind==='coords'){cells[4]=E('🛸')}
 else if(q.kind==='hunt'){const [mode,r]=huntLevels[id],list=r[0].split('|')[0].split(' ').map(x=>x[2]),hero=list.find(x=>x===x.toUpperCase()&&x!=='P')||'P';cells[6]=P(hero);
  if(mode==='eat'){cells[2]=P('p');cells[4]=P('n');cells[0]=E('😋')}else if(mode==='sneak'){cells[2]=E('⭐');cells[1]=P('r')}else{cells[2]=E('⭐');cells[0]=E('⭐')}}
 else if(id==='mat'){cells[1]=P('k');cells[4]=P('Q');cells[2]=E('💥')}
 else if(id==='beginstelling'){cells[4]=P('P');cells[6]=P('N');cells[8]=P('B')}
 else{cells[6]=P('K');cells[8]=P('R');cells[7]=E('↔️')}
 return '<span class="mini-board" aria-hidden="true">'+cells.map((c,i)=>'<span class="'+(i%2?'d':'l')+'">'+c+'</span>').join('')+'</span>';
}
function gamesHTML(){
  const games=lessons.map((x,i)=>({x,i,q:x.items.at(-1)})).filter(g=>!g.x.pro),max=games.reduce((n,g)=>n+(g.q.rounds||0)*3,0),won=games.reduce((n,g)=>n+(progress.crowns?.[g.x.id]||0),0);
  return '<div class="games-head"><h2 id="gamesTitle">Spielecke</h2><span>♛ '+won+' von '+max+' Kronen</span></div><p class="games-intro">Je weniger Züge oder Fehler, desto mehr Kronen.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ gespielt':'noch nicht gespielt')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

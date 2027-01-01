// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-es.json aan.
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
 {id:'bord',title:'El tablero y las piezas',icon:'♟',intro:'Un tablero de ajedrez tiene 64 cuadros, que llamamos casillas. Siempre empiezan las blancas. Las letras de la a a la h y los números del 1 al 8 dicen dónde está cada pieza. La casilla de abajo a la derecha es clara.',rule:'Una casilla tiene una letra y un número. La dama blanca empieza en una casilla clara, la dama negra en una oscura.',items:[
 tap(START,'Toca el rey blanco en e1.','e1','El rey blanco está en la fila de abajo, al lado de la dama.','El rey blanco empieza en e1.'),
 tap(START,'Toca la dama blanca.','d1','Busca la dama al lado del rey, en una casilla clara.','La dama blanca empieza en d1, una casilla clara. La dama negra empieza en d8, una casilla oscura.'),
 quiz('¿Qué color mueve primero?',['Blancas','Negras','La persona más joven'],0,'Piensa en la regla sobre quién empieza.','Siempre empiezan las blancas. Después, blancas y negras mueven por turnos.') ]},
 {id:'toren',title:'La torre',icon:'♜',intro:'La torre se mueve en línea recta: adelante, atrás, a la izquierda o a la derecha. Puede ir tan lejos como quiera, si no hay ninguna pieza en medio.',rule:'La torre va recto, nunca en diagonal.',items:[
 move(mini({d4:'R'}),'Lleva la torre blanca de d4 a d7.','d4d7','Quédate en las casillas con la letra d.','La torre sube tres casillas en línea recta.'),
 move(mini({b3:'R'}),'Lleva la torre a g3.','b3g3','Ve a la derecha por la misma fila.','La torre puede moverse de lado si el camino está libre.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Captura el peón negro con tu torre.','d4g4','Encima de la torre hay un peón blanco que estorba. Mira a la derecha.','La torre captura el peón negro en g4. No puede saltar por encima del peón blanco.') ]},
 {id:'loper',title:'El alfil',icon:'♝',intro:'El alfil se mueve en diagonal, es decir, en línea inclinada. Puede ir tan lejos como quiera, si el camino está libre.',rule:'Un alfil siempre se queda en casillas del mismo color.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Lleva el alfil a f6.','d4f6','Avanza dos casillas en diagonal, arriba a la derecha.','El alfil va en línea diagonal de d4 a f6.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Lleva el alfil a e5.','b2e5','Sigue la línea c3, d4 y e5.','El alfil se queda en el mismo color.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Captura el peón negro con el alfil.','c3e5','Mira en diagonal desde tu alfil. ¿Está libre el camino hasta el peón negro?','El alfil captura el peón en e5. No puede saltar por encima del peón blanco en b4.') ]},
 {id:'dame',title:'La dama',icon:'♛',intro:'La dama se mueve como una torre y también como un alfil: recto o en diagonal. Puede ir tan lejos como quiera, pero no puede saltar por encima de otras piezas.',rule:'Recto o en diagonal; el camino debe estar libre.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Mueve la dama a f6.','c3f6','La dama puede ir en diagonal, como el alfil.','La dama se mueve tres casillas en diagonal.'),
 move(mini({d3:'Q'}),'Mueve la dama a d7.','d3d7','La dama puede ir recto, como la torre.','La dama también puede subir en línea recta.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Captura el caballo negro.','c4f4','Mira a la derecha por la misma fila.','La dama captura el caballo en f4 sin saltar por encima de ninguna pieza.') ]},
 {id:'paard',title:'El caballo',icon:'♞',intro:'El caballo salta en forma de L: dos casillas rectas y una de lado. Es la única pieza que puede saltar por encima de otras.',rule:'Dos casillas rectas y una de lado. El caballo siempre cae en una casilla del otro color.',items:[
 move(mini({d4:'N'}),'Salta de d4 a f5.','d4f5','Dos a la derecha y una hacia arriba.','Eso es un salto en L: dos casillas más una.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Salta a f3 con el caballo blanco.','g1f3','Dos hacia arriba y una a la izquierda.','El caballo puede saltar por encima de los peones.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Captura la torre negra con tu caballo.','d4f5','Cuenta dos casillas a la derecha y una hacia arriba.','El caballo captura la torre negra en f5. Puede saltar por encima de otras piezas.') ]},
 {id:'koning',title:'El rey',icon:'♚',intro:'El rey se mueve una casilla, recta o en diagonal. Nunca puede ir a una casilla atacada. Por eso dos reyes nunca pueden estar uno al lado del otro.',rule:'Una casilla por jugada, y solo a una casilla segura.',items:[
 move(P({e3:'K',h8:'k'}),'Lleva el rey a e4.','e3e4','Una casilla recta hacia arriba.','e4 está libre y nadie la ataca.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Lleva el rey a d4.','e3d4','La torre negra ataca las casillas de la columna f. Mira otra casilla.','En d4 el rey está a salvo. La torre negra ataca f3 y f4.'),
 quiz('¿Pueden estar los dos reyes uno al lado del otro?',['Sí','No'],1,'Un rey ataca todas las casillas que lo rodean.','No: cada rey atacaría entonces al otro rey.') ]},
 {id:'pion',title:'El peón',icon:'♟',intro:'Un peón blanco avanza hacia la fila 8 y uno negro hacia la fila 1. Un peón avanza una casilla vacía. En su primera jugada también puede avanzar dos, si las dos están vacías. Un peón captura una casilla en diagonal hacia delante.',rule:'Avanza recto, captura en diagonal. Nunca hacia atrás.',items:[
 move(mini({e2:'P'}),'Avanza el peón blanco dos casillas.','e2e4','El peón blanco sigue en su casilla inicial. En su primera jugada puede avanzar dos.','e2-e4 se puede porque e3 y e4 están vacías.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Captura el caballo negro con el peón.','d4e5','Un peón captura en diagonal, no de frente.','El peón captura en e5. El peón negro en d5 bloquea el camino de frente.'),
 move(mini({d7:'p'},'b'),'Avanza el peón negro dos casillas.','d7d5','Un peón negro avanza hacia la fila 1.','En su primera jugada, el peón negro puede ir de d7 a d5, porque d6 y d5 están vacías.') ]},
 {id:'materiaal',title:'Capturar y material',icon:'♜',intro:'Capturar es llevar tu pieza a la casilla de una pieza rival y quitar esa pieza del tablero. Para comparar piezas usamos puntos: peón 1, caballo 3, alfil 3, torre 5 y dama 9. Nunca se puede capturar al rey rival.',rule:'Mira primero si tu pieza estará a salvo después de capturar.',items:[
 move(mini({b3:'R',b6:'n'}),'Captura el caballo negro con tu torre.','b3b6','La torre sube en línea recta.','Ganas un caballo de 3 puntos. Las negras no pueden recapturar tu torre enseguida.'),
 quiz('¿Qué pieza vale más?',['Un caballo','Una torre','Un peón'],1,'Piensa en los puntos que vale cada pieza.','Una torre vale 5 puntos, un caballo 3 y un peón 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Captura la pieza que más puntos vale, sin que puedan capturar tu dama enseguida.',['d4g4'],'Compara cuántos puntos valen la torre negra y el peón negro.','Tu dama captura la torre en g4 y no la pueden capturar enseguida. Ganas 5 puntos.') ]},
 {id:'dreiging',title:'Atacada y protegida',icon:'♝',intro:'Una pieza está atacada si una pieza rival puede capturarla. Está protegida si una de tus piezas la defiende y puede recapturar. Antes de cada jugada, mira qué piezas están en peligro.',rule:'¿Cuál de mis piezas puede capturar mi rival?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'¿Qué pieza negra ataca la torre blanca?','d7','Mira en línea recta hacia arriba desde la torre blanca.','La torre blanca ataca el caballo negro en d7.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'¿Qué pieza blanca ataca la torre negra?','d2','Mira en línea recta hacia abajo desde la torre negra.','El caballo en d2 está en peligro.'),
 quiz('Las blancas quieren capturar la torre negra en e5 con el peón. ¿Qué pieza negra puede recapturar?',['El alfil negro','Ninguna pieza','El rey negro'],0,'Mira qué pieza negra puede ir en diagonal a e5.','El alfil negro protege el peón en e5. Si las blancas capturan ese peón, el alfil puede capturar la torre.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Ganar piezas sin riesgo',icon:'♜',intro:'A veces puedes capturar una pieza rival sin perder ninguna tuya. Mira siempre si tu pieza está a salvo después de capturar.',rule:'¿Puedes capturar la pieza sin que tu rival recapture enseguida?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Captura el caballo negro sin perder tu torre.','d4d6','El caballo en d6 no tiene protección. El peón en g4 sí: el peón en h5 puede recapturar ahí.','Tu torre captura el caballo en d6 sin riesgo. Si en cambio capturas en g4, el peón en h5 puede recapturar.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Captura la torre negra sin perder tu alfil.','c3f6','Mira en diagonal hacia arriba desde tu alfil.','Ganas una torre de 5 puntos y tu alfil sigue a salvo.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Captura con tu caballo la pieza que más puntos vale. Que tu caballo quede a salvo.','c4e5','Compara los puntos de las piezas negras que tu caballo puede capturar.','Ganas la dama negra, de 9 puntos, sin perder tu caballo.') ]},
 {id:'verdedigen',title:'Salva tu pieza amenazada',icon:'♞',intro:'Si tu rival puede capturar una de tus piezas, muchas veces puedes salvarla. Llévala a una casilla segura, captura a la pieza que ataca o pon algo entre las dos.',rule:'Mira qué pieza está en peligro y si quedará a salvo después de tu jugada.',items:[
 move(mini({d4:'N',d7:'r'}),'La torre negra ataca tu caballo. Lleva tu caballo a una casilla segura.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Tu caballo puede saltar fuera de la columna d.','Tu caballo ya no está en la columna d. La torre negra ya no lo puede capturar.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'La torre negra ataca tu alfil. Lleva tu alfil a una casilla segura.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'Sal en diagonal de la columna b y mira que tu alfil no caiga en otra casilla atacada.','Tu alfil está a salvo. Ninguna pieza negra lo puede capturar enseguida.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'El peón negro en f5 ataca tu torre. Captura con tu torre una pieza negra para que quede a salvo.','e4e7','La torre puede subir hasta el caballo.','Tu torre captura el caballo en e7. El peón negro no puede capturar tu torre ahí.') ]},
 {id:'schaak',title:'Reconocer el jaque y salir de él',icon:'♚',intro:'Estás en jaque cuando atacan a tu rey. Tienes que salir del jaque enseguida: mueve tu rey, captura la pieza que ataca o pon una pieza entre el atacante y tu rey.',rule:'¿Estás en jaque? Asegúrate de que tu rey quede a salvo tras tu jugada.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'¿Qué pieza negra da jaque?','e7','Sigue la línea recta desde tu rey.','La torre en e7 ataca al rey en e1.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Lleva a tu rey a una casilla segura.',['e1d1','e1d2','e1f1','e1f2'],'Mueve el rey a la izquierda o a la derecha.','Tu rey ya no está en la línea de la torre negra y está a salvo.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Usa tu alfil para parar el jaque. Ponlo en e5.','c3e5','El alfil puede ponerse entre la torre negra y tu rey.','El alfil está entre la torre negra y el rey blanco. El rey ya no está en jaque.') ]},
 {id:'mat',title:'Tu primer jaque mate',icon:'♛',intro:'Jaque mate significa que el rey está en jaque y ninguna jugada legal puede evitarlo. La partida termina. En el ahogado, el rey no está en jaque, pero el jugador no tiene ninguna jugada legal. Eso es empate, también llamado tablas.',rule:'Jaque mate: el rey no puede escapar, no se puede capturar la pieza que ataca y no se puede bloquear el ataque.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Da mate con la dama en g7.','g6g7','El rey blanco protege la dama en g7. ¿Le queda algún sitio al rey negro?','¡Jaque mate! El rey negro no puede ir a h7 ni a g8, ni capturar la dama, porque el rey blanco la protege.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Da mate con la torre en a8.','a1a8','El rey negro está encerrado detrás de sus propios peones. Lleva tu torre a la fila de arriba.','Tu torre da jaque por la fila 8. El rey no puede escapar: g8 está atacada y en g7 y h7 están sus propios peones. Se llama mate del pasillo.'), 
 quiz('¿Cuándo es jaque mate?',['El rey está en jaque y ninguna jugada puede evitarlo','El jugador no puede mover, pero no está en jaque','El rey está en jaque, pero todavía puede escapar'],0,'En el mate, el rey está en jaque de verdad.','En el jaque mate, el rey está en jaque y ya no tiene arreglo. Si no puedes mover pero no estás en jaque, es ahogado.') ]},
 {id:'beginstelling',title:'Tu primera partida',icon:'♞',intro:'Empieza tu partida llevando un peón al centro del tablero. Saca tus caballos y alfiles y pon a salvo a tu rey. Todavía no hace falta memorizar aperturas.',rule:'Antes de cada jugada, mira si tu rey o alguna de tus piezas está en peligro.',items:[
 move(START,'Avanza dos casillas uno de los dos peones blancos del centro.',['e2e4','d2d4'],'Mira los peones blancos en d2 y e2.','Tu peón ayuda a controlar el centro del tablero y deja sitio a tus otras piezas.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Pon el caballo blanco al lado de tu rey, en f3.','g1f3','El caballo salta por encima de sus propios peones.','Tu caballo ya está en juego y ataca el peón negro en e5.'),
 quiz('¿Qué buena costumbre conviene tener antes de cada jugada?',['Sacar la dama lo antes posible','Mirar si atacan a mi rey u otras piezas','Mirar solo tu próxima jugada'],1,'¿Qué puede hacer tu rival después de tu jugada?','Si miras qué puede capturar tu rival, evitas muchos errores.') ]},
 {id:'bijzonder',title:'Reglas especiales',icon:'♔',intro:'Hay tres jugadas especiales. Enroque: tu rey se mueve dos casillas hacia su torre y esa torre pasa al otro lado, junto a él. Ninguno puede haberse movido antes y no puede haber nada en medio. Tu rey no puede estar en jaque, ni pasar por una casilla atacada, ni terminar en ella. Coronación: un peón en la última fila se convierte en dama, torre, alfil o caballo. Al paso: si un peón rival avanza dos casillas en su primera jugada y termina junto a tu peón, puedes capturar ese peón enseguida en diagonal, como si solo hubiera avanzado una.',rule:'El enroque, la coronación y la captura al paso tienen sus propias reglas.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Haz el enroque corto: mueve el rey blanco dos casillas a la derecha.','e1g1','Toca e1 y después g1. La torre va solo a f1.','El rey termina a salvo en g1 y la torre llega a f1. El camino estaba libre y el rey no pasó por ninguna casilla atacada.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Lleva el peón blanco a la última fila y conviértelo en dama.','e7e8q','Lleva el peón a e8. En este ejercicio se convierte automáticamente en dama.','El peón llega a la última fila y se convierte en dama. En una partida de verdad también puedes elegir torre, alfil o caballo.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Las negras acaban de avanzar su peón dos casillas, de d7 a d5. Captura ese peón al paso con tu peón blanco.','e5d6','Mueve tu peón blanco en diagonal a la casilla vacía d6, como si el peón negro solo hubiera avanzado una.','El peón negro en d5 queda capturado. Solo se puede capturar al paso justo después del avance de dos casillas.') ]},
 {id:'vork',title:'Un primer ataque doble',icon:'♞',intro:'Con un ataque doble atacas dos piezas con una sola jugada. Un caballo lo hace muy bien. Si una de las piezas es el rey, tu rival tiene que resolver primero el jaque.',rule:'Ataca dos piezas a la vez con una jugada segura.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Pon el caballo en d6 y ataca así el rey y la torre de las negras.','e4d6','Mira qué dos piezas negras ataca tu caballo desde d6.','Tu caballo ataca al rey en f7 y a la torre en e8. Las negras tienen que resolver primero el jaque.'), 
 quiz('¿Por qué es útil un ataque doble?',['Tu rival muchas veces solo puede salvar una pieza','Puedes capturar dos piezas a la vez','Puedes capturar al rey'],0,'Cada jugador solo puede hacer una jugada.','Tu rival muchas veces solo puede salvar una pieza. Así a veces tú puedes capturar la otra.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Coloca tu caballo para atacar a la vez al rey y a la torre de las negras.','b5c7','Desde c7, el caballo puede llegar tanto a a8 como a e8.','Tu caballo en c7 da jaque al rey negro y ataca también la torre. Ese ataque doble con un caballo se llama horquilla de caballo.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'Ataque a la descubierta',icon:'♝',intro:'A veces la amenaza de verdad viene de la pieza que está detrás de la que mueves. Abres una línea y atacas dos cosas a la vez. Si además la pieza de delante da jaque, tu rival no tiene tiempo de salvar la dama.',rule:'Busca una pieza que esté delante de tu propia torre, alfil o dama. ¿Puede irse dando jaque?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Gana la dama con un ataque a la descubierta.',['d3h7'],'Tu alfil está delante de tu torre. ¿Qué jugada del alfil da jaque?','El alfil se sacrifica con jaque en h7. El rey tiene que reaccionar y, mientras, tu torre captura la dama en d6.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','¡Sacrifica tu dama! Esta posición se jugó de verdad: Réti contra Tartakower, Viena 1910.',['d3d8'],'Atrae al rey a d8. Después mira qué pueden hacer juntos tu alfil y tu torre.','El rey tiene que capturar. Después el alfil se va con jaque doble, y es mate en dos jugadas más.'),
 quiz('¿Por qué es tan fuerte el jaque doble?',['Puedes hacer dos jugadas','Solo sirve mover el rey','Siempre ganas la dama'],1,'¿Se puede capturar o bloquear a dos atacantes a la vez?','Capturar o ponerse en medio solo sirve contra un atacante. Con dos a la vez, el rey tiene que moverse.')]},
 {id:'spies',pro:true,title:'El pincho',icon:'♜',intro:'En un pincho atacas una pieza importante que tiene otra detrás en la misma línea. La de delante tiene que irse, y entonces capturas la de detrás. Es una clavada al revés.',rule:'¿Está el rey en línea con otra pieza? Da jaque por esa línea.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Da jaque y gana la dama.',['a1e1'],'El rey y la dama están los dos en la columna e.','El rey tiene que salir de la columna, y tu torre captura la dama en e8.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Gana la torre con tu alfil.',['b1a2'],'Traza una diagonal que pase por el rey hasta la torre. ¿Dónde empieza?','Desde a2 tu alfil da jaque. Cuando el rey se vaya, la torre de g8 es tuya.'),
 quiz('¿Qué diferencia hay entre una clavada y un pincho?',['En el pincho la pieza más importante está delante','El pincho solo lo hace un caballo','No hay diferencia'],0,'Mira qué pieza está delante.','En la clavada, la pieza menor está delante y no puede irse. En el pincho, la mayor está delante y tiene que irse.')]},
 {id:'lokken',pro:true,title:'Atraer y desviar',icon:'♛',intro:'A veces sacrificas una pieza para atraer a otra rival a una mala casilla, o para alejarla de una tarea importante. Cuesta puntos, pero lo que viene después vale mucho más.',rule:'Pregúntate: ¿en qué casilla quiero tener a su rey o a su dama?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Mate en dos. ¿Te atreves?',['c4g8'],'El rey está en la esquina. Solo le queda g8. ¡Tápale esa casilla!','La torre tiene que capturar la dama en g8. El rey queda encerrado y tu caballo da mate en f7. Se llama mate de la coz.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Gana la dama sacrificando una torre.',['h1h8'],'El rey protege a su dama. Aléjalo.','El rey tiene que capturar en h8 y deja sola a su dama. La capturas en f8, con jaque.'),
 quiz('Ofreces una pieza. ¿Cuándo es un buen sacrificio?',['Cuando queda bonito','Cuando tu rival no presta atención','Cuando ya has visto lo que viene después'],2,'Un sacrificio no es una apuesta.','Calcula primero qué pasa si aceptan el sacrificio, y también si lo rechazan.')]},
 {id:'bewaker',pro:true,title:'Eliminar al defensor',icon:'♞',intro:'Una pieza bien protegida parece segura. Pero ¿quién la protege? Captura a ese defensor o échalo, y de repente la pieza se queda sola.',rule:'Ante cada pieza protegida, pregunta: ¿quién la vigila, y puedo capturarlo?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Gana una pieza capturando primero al defensor.',['b5c6'],'Tu caballo quiere capturar en d4. ¿Quién protege esa casilla?','El caballo de c6 era el único defensor. Las negras no pueden recapturar y salvar el alfil a la vez.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','Mate en dos: ¿quién vigila h7?',['d5f6'],'Tu dama y tu alfil miran los dos a h7. Un caballo los frena.','Capturas al defensor en f6. Recapturen con lo que recapturen, tu dama da mate en h7.'),
 quiz('Una pieza está atacada una vez y protegida una vez. ¿Cómo la ganas?',['Capturando enseguida','Con otro atacante, o quitando al defensor','Esperando a que se vaya'],1,'Cuenta los atacantes y los defensores.','Solo ganas la pieza si hay más atacantes que defensores.')]},
 {id:'tussen',pro:true,title:'La jugada intermedia',icon:'♞',intro:'Tu rival captura algo y espera que recaptures enseguida. Pero ¿es obligatorio? A veces hay antes una jugada más fuerte: un jaque, un mate o una amenaza mayor. Después recapturas igual.',rule:'Antes de recapturar: ¿hay primero un jaque?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','Las negras acaban de capturar tu dama. No recaptures: ¡mate en dos!',['c4f7'],'Tres piezas menores están listas alrededor del rey. Empieza con un jaque en f7.','El rey solo puede ir a e7, y entonces el caballo da mate en d5. Es el famoso mate de Légal.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','Se acaban de cambiar las damas y puedes recapturar. Pero antes hay algo mejor.',['d5e7'],'¿Qué pieza puede capturar y dar jaque?','Tu caballo captura primero el alfil de e7 con jaque. Después capturas tranquilamente la dama en d1. ¡Una pieza de más!'),
 quiz('¿Por qué la jugada intermedia suele ser un jaque?',['Tu rival está obligado a responder al jaque','El jaque da puntos extra','Si no, la jugada es ilegal'],0,'¿Qué tiene que hacer tu rival si está en jaque?','En jaque, tu rival no tiene tiempo para su propia amenaza. Así tú no pierdes nada.')]},
 {id:'rij',pro:true,title:'El pasillo débil',icon:'♜',intro:'Tras el enroque, el rey suele quedar detrás de tres peones. A salvo, ¡pero también encerrado! Si una torre o una dama llega a la última fila, es mate. Todo depende de quién vigila esa fila.',rule:'Abre a tiempo una ventanita para tu rey, por ejemplo con el peón de h.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Mate en dos, sacrificando la dama.',['b2b8'],'¿Quién vigila b8? ¿Y quién te apoya desde b1?','La torre tiene que capturar en b8, y la tuya recaptura dando mate.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','Otra vez mate en dos. ¿Te atreves de nuevo?',['e2e8'],'La dama negra tiene que vigilar sola la última fila.','Tu dama se sacrifica en e8. Tras la captura llega tu torre, y el rey no tiene ventana.'),
 quiz('¿Cómo se evita el mate del pasillo?',['Llevando el rey al centro','Cambiando todas las torres, cueste lo que cueste','Avanzando una casilla un peón delante del rey'],2,'El rey necesita una salida.','Esa ventanita cuesta una jugada y puede salvar la partida. Hazlo cuando no haya nada urgente.')]},
 {id:'aanval',pro:true,title:'El ataque al rey',icon:'♝',intro:'El mejor ataque no se hace con una pieza, sino con tres o cuatro. Primero acércalas al rey. Solo entonces rompe el muro de peones, a veces con un sacrificio.',rule:'Cuenta los atacantes y los defensores alrededor del rey. ¿Tienes más? Entonces atrévete.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','El regalo griego: sacrifica tu alfil.',['d3h7'],'Tu caballo puede ir luego a g5 y tu dama a h5. ¿Cómo haces salir al rey?','Tras la captura en h7 viene un jaque de caballo en g5. Después se une tu dama, y el rey ya no tiene muro.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','El rey ha vuelto a g8. ¡Trae tu dama!',['d1h5','d1d3'],'¿Desde qué casilla amenaza tu dama mate en h7?','Ahora hay amenaza de mate en h7, y las negras tienen que dar mucho material para evitarlo.'),
 quiz('¿Cuándo suele ser fuerte el regalo griego?',['Siempre que el rey haya enrocado','Cuando mi caballo y mi dama pueden sumarse rápido','Cuando voy perdiendo'],1,'Un alfil solo no da mate.','Sin ayuda solo has regalado un alfil. Calcula primero: caballo a g5, dama a h5, ¿y después?')]},
 {id:'eind',pro:true,title:'Final de rey y peón',icon:'♚',intro:'Cuando casi todo ha salido del tablero, el rey se vuelve un luchador. Ponlo delante de tu peón, frente al otro rey y con una casilla en medio. Si le toca a tu rival, tiene que ceder. Eso se llama oposición.',rule:'Primero el rey, detrás el peón.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Solo una jugada gana. ¿Cuál?',['d2e3'],'Pon tu rey justo enfrente del rey negro.','En e3 tienes la oposición. Las negras se apartan, y tu rey avanza.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Tres contra tres, y ningún rey llega a ayudar. ¡Rompe!',['b5b6'],'Sacrifica primero el peón del centro.','Capturen con el peón que capturen, se abre un camino. Uno de tus peones coronará.'),
 quiz('¿Dónde va la torre en un final con un peón pasado?',['Detrás del peón pasado','Delante del peón pasado','Al lado del rey'],0,'Cuanto más avanza el peón, más espacio gana la torre. ¿Desde qué lado?','Desde atrás, la torre empuja al peón y gana espacio a cada paso. Delante, solo estorba.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','¡Blub! ¡Qué suelo de baldosas tan bonito! ¿Dónde puede aterrizar mi ovni?','Cada casilla tiene un nombre, Blub: una letra y un número. Quien los conoce, siempre sabe dónde aterrizar.'],
 toren:['bliep','Bip. Pregunta: ¿la torre puede tomar un atajo por la esquina?','No, Bip. Una torre va como un tren: de frente o de lado. Doblar la esquina cuesta otra jugada.'],
 loper:['vonk','¡GRRR! ¿Por qué ese alfil no puede ir RECTO?','Porque la diagonal es su fuerza, Chispa. ¿Y sabes qué es lo gracioso? En toda su vida no pisa el otro color.'],
 dame:['kosma','Suponemos que la dama puede hacerlo todo. Al fin y al cabo, es casi una reina.','Casi todo, Majestad. Recto y en diagonal, tan lejos como quiera. Pero saltar, no.'],
 paard:['kwak','¡Croaaac! ¡Por fin una pieza que salta! ¿Hasta dónde salta?','Siempre igual, Croac: dos casillas rectas y una de lado. ¿Ves la letra L?'],
 koning:['piep','¿Por qué el rey solo da un pasito? ¿También tiene un poco de miedo?','Más bien es prudente, Miguitas. Si lo atrapan, se acaba la partida. Por eso mira bien dónde pisa.'],
 pion:['blub','¡Qué pequeño! ¿Un peón sirve para algo, blub?','Pequeño peón, grandes sueños, Blub. Si llega al otro lado, puede convertirse en dama.'],
 materiaal:['bliep','Cálculo: tres peones son más bonitos que una torre. ¿Correcto?','Cuenta los puntos, Bip: tres peones son 3 puntos, una torre son 5. ¿No eras tan bueno en cálculo?'],
 dreiging:['piep','¿Cómo sé si viene algo que da miedo?','Buena pregunta, Miguitas. Después de cada jugada del otro, mira: ¿qué pieza mía puede capturar ahora?'],
 veilig:['vonk','¡Yo capturo SIEMPRE! ¡TODO! Es listo, ¿no?','Solo si nadie recaptura, Chispa. Primero mirar, después morder.'],
 verdedigen:['piep','Si atacan a mi caballo, prefiero salir corriendo. ¿Se puede?','Claro, Miguitas. Se puede huir. Pero también capturar, o poner algo en medio.'],
 schaak:['oehoe','Una pregunta clásica, colega: ¿de cuántas maneras se escapa uno del jaque?','De tres, profesor: huir, capturar o ponerse en medio. No hay más.'],
 mat:['kosma','Queremos el rey del otro. ¿Podemos capturarlo?','No hace falta, Majestad. Si no tiene adonde ir, ya ha ganado usted. Eso es jaque mate.'],
 beginstelling:['oehoe','Mis alumnos suelen empezar con el peón del borde. ¿Qué les recomienda?','El centro, profesor. Y después, caballos y alfiles. Un ejército dormido no gana.'],
 bijzonder:['blub','¡¿Blub?! ¿El rey y la torre mueven a la vez? ¿Eso no es trampa?','Se puede, Blub. Una vez por partida, y solo si el camino está libre y es seguro. Es el enroque.'],
 vork:['kwak','¡Croac! ¿Mi caballo puede atacar dos bocados a la vez?','Puede, Croac. Y el otro solo puede salvar uno. ¡Por eso lo llamamos horquilla!'],
 aftrek:['fabiaan','Primero mira mi mano izquierda… ¡y se queda sin dama! ¿Cómo se llama ese truco en ajedrez?','Ataque a la descubierta, Lazarillo. Todos miran la pieza que se mueve, y la de detrás golpea.'],
 spies:['joris','En la venta lo ponen todo en pinchos. ¿Se puede hacer con las piezas de ajedrez?','Claro que sí. Dos piezas en una línea, y tu torre es el pincho. La de delante huye y la de detrás es tuya.'],
 lokken:['isabeau','Tres príncipes vinieron a mi castillo. Dejé una tarta en la escalera. ¿Adivina dónde acabaron?','Justo donde usted quería. Eso es atraer, infanta. En el tablero, la tarta se llama sacrificio.'],
 bewaker:['machteld','Se rumorea que ese alfil solo está a salvo porque lo vigila el caballo. ¿Es verdad?','Totalmente cierto, Dulcinea. Así que echa al caballo, y el alfil se queda sin nadie.'],
 tussen:['zwart','Me golpean. No devuelvo el golpe. Todavía no.','Muy sabio, colega. Primero la jugada que nadie espera, después la cuenta.'],
 rij:['roderik','¡Mi puerta tiene tres hombres delante! ¿Qué puede salir mal?','La puerta de atrás, Cid. Si no hay nadie, el enemigo entra andando.'],
 aanval:['kosma','Deseamos asaltar un palacio. ¿Cuántas naves enviamos?','Una es poco, Majestad. Con tres ya es un ataque. Primero reunir, después romper el muro.'],
 eind:['anselmus','Ya casi no queda nada en el tablero. ¿Rezamos, o tomamos un poco de queso?','Ahora es cuando empieza, fraile. El rey se pone las botas y avanza él mismo.']
};
const huntTexts={
 toren:['Caza de estrellas con la torre','Atrapa todas las estrellas. ¿Lo consigues en las menos jugadas posibles?'],loper:['Caza en diagonal','Atrapa todas las estrellas con tu alfil. A veces un rodeo es el camino más corto.'],
 dame:['Caza real de estrellas','Atrapa todas las estrellas con tu dama. ¿Cuál primero?'],paard:['Saltos a las estrellas','Atrapa todas las estrellas con tu caballo. Cuenta cada salto en L.'],
 koning:['Entre los guardias','Lleva tu rey a la estrella. ¡No pises las casillas atacadas!'],pion:['Al otro lado','Cómete todas las piezas negras con tu peón. Solo captura en diagonal hacia delante.'],
 materiaal:['Cómetelo todo','Captura todas las piezas negras en las menos jugadas posibles.'],dreiging:['De puntillas','Atrapa las estrellas, pero nunca caigas en una casilla atacada.'],
 veilig:['Primero mira, después muerde','Cómetelo todo. Atención: algunas piezas están vigiladas. ¿Cuál capturas primero?'],verdedigen:['El caballo se escapa','Lleva tu caballo entre los guardias hasta las estrellas.'],
 schaak:['El rey a la fuga','Lleva tu rey a la estrella sin estar nunca en jaque.'],vork:['Caballo con hambre','Captura todas las piezas negras con tu caballo. Elige bien tus saltos.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Que aterrice Blub',prompt:'Toca la casilla donde tiene que aterrizar el ovni de Blub.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Rey del mate','Da jaque mate en una jugada, cuatro veces.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'El peón en h3 protege una casilla justo al lado del rey.','La dama da mate, con la protección del peón en h3.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'La dama vigila la columna b. ¿Qué pieza puede dar jaque en la columna a?','La torre da jaque y la dama quita todas las casillas de escape.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Busca un jaque con tu alfil.','El alfil da jaque y el rey no tiene adonde ir.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'Tu caballo salta por encima de todo. ¿Desde dónde ataca al rey?','El caballo da mate: todas las casillas de escape están ocupadas o vigiladas.']]],
 beginstelling:['Prepara tu ejército','Haz las cuatro primeras jugadas de una buena partida. Las negras responden cada vez.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Avanza dos casillas el peón que está delante de tu rey.','Ocupas el centro y das espacio a tu alfil y a tu dama.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'¿Qué caballo puede atacar el peón en e5?','Tu caballo entra en juego y ya ataca algo.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Ahora tu alfil. Llévalo a una casilla activa, en la fila 4 o 5.','Tu alfil está en buen sitio y tu rey pronto podrá enrocar.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Pon a salvo a tu rey: dos casillas a la derecha.','Tu rey está a salvo y tu torre participa. ¡Así empieza una partida fuerte!']]],
 bijzonder:['Trucos de caballería','Haz cuatro jugadas especiales.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Enroca hacia el otro lado: el rey se mueve dos casillas a la izquierda.','Este es el enroque largo: la torre llega a d1, junto al rey.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'Un peón también puede llegar al otro lado capturando.','Capturas el caballo y además consigues una nueva dama.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'Las negras acaban de jugar de h7 a h5. Captura ese peón como si estuviera en h6.','Al paso: solo se puede justo después del salto de dos casillas.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Ahora llevas las negras. El rey negro también puede enrocar.','Enroque corto de las negras: el rey a g8, la torre a f8.']]],
 aftrek:['Abre el telón','Gana tres veces con un ataque a la descubierta.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'¿Qué jugada de caballo da jaque y abre la línea de tu torre?','El caballo da jaque en g6. Si las negras lo capturan, tu torre captura la dama en e7.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Busca la casilla desde la que tu caballo ataca al rey de h7.','Jaque en f6, y tu torre mira directamente a la dama de d7.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'Es la partida de Réti, una jugada después. ¿Qué jugada de alfil da jaque doble y no deja salida?','¡Jaque doble! Si el rey va a c7, tu alfil da mate en d8. Si va a e8, lo da tu torre.']]],
 spies:['Todo al pincho','Tres posiciones. Mira a lo largo de la línea.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Tu peón está listo para coronar, pero tu torre estorba. ¡Deja que las negras capturen el peón!','Si las negras capturan el peón de a7, das jaque en h7 y ganas la torre. Si no, coronas una dama.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'El rey y la torre comparten la fila de arriba.','Jaque en b8. El rey se aparta y capturas la torre de h8.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Tu alfil busca la gran diagonal.','Jaque en b2. Detrás del rey está la dama de g7, y ya es tuya.']]],
 lokken:['Ven para acá','Dos trampas. En una juegas con negras.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Ofrece tu torre en la última fila. ¿Adónde va la dama, y qué puede hacer después tu caballo?','La dama captura en c8, y tu caballo en e7 da jaque y ataca también la dama.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'¿Recuerdas el mate de la coz? Ahora con negras.','La torre tiene que capturar en g1, y tu caballo da mate en f2.']]],
 bewaker:['Sin guardaespaldas','Elimina al defensor dos veces. Juegas con negras.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'Al alfil de d5 solo lo protege una pieza.','Sin el caballo de c3, el alfil de d5 queda sin protección. Las blancas solo pueden hacer una cosa.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'Tu dama de h5 y tu alfil de d6 quieren llegar a h2.','El defensor de f3 ya no está. Tu dama da mate en h2.']]],
 tussen:['Un momentito','Dos jugadas intermedias. En una juegas con negras.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'El mate de Légal, última jugada. Le toca rematar a tu caballo de c3.','Mate en d5, mientras el alfil negro sigue tan orgulloso en d1, la casilla de tu dama.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'Las blancas acaban de capturar tu dama en d8. ¿Puede tu caballo hacer antes otra cosa?','Tu caballo captura el alfil de e2 con jaque. La dama de d8 no se va a escapar.']]],
 rij:['¡Toc, toc!','Gana dos veces gracias a la última fila.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'La dama de c4 parece protegida por la torre de c8. Pero ¿puede irse esa torre?','Si la torre recaptura en c4, tu dama da mate en b8.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'Damas y torres se enfrentan en la columna c. ¡Calcula todo el cambio!','Das tu dama por dos torres, y además amenazas mate en c8. A las negras les falta una defensa.']]],
 aanval:['El golpe de gracia','Tres mates famosos. Sacrifica sin miedo.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Tu caballo controla g8 y g6. ¿Cómo abres la columna h para tu torre?','El rey captura en h7, tu torre va a h4: mate. Se llama mate de Anastasia.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, París 1858, jugada en un palco de la ópera. ¡Sacrifica tu dama!','El caballo tiene que capturar en b8, y tu torre da mate en d8. Quizá la partida más famosa de la historia.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Tu dama y tu caballo apuntan a la misma casilla.','Mate en h7. El caballo protege a tu dama, así que el rey no puede hacer nada.']]],
 eind:['Cada paso cuenta','Cuatro finales, cada uno con una sola jugada buena.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Busca la oposición.','En e4 estás justo enfrente del rey negro de e6. Tiene que ceder.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Olvida un momento tu peón. ¿Qué jugada de rey frena al rey negro?','Tu rey está delante del peón, y el rey negro no pasa.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'Otra vez una sola jugada buena. El peón todavía no debe avanzar.','En d3 tomas la oposición frente al rey de d5.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'Un milagro de Réti de 1921. Tu peón parece perdido y el suyo, imparable. ¡Y aun así son tablas!','Tu rey avanza en diagonal y se acerca a los dos peones a la vez. Siempre llega a uno de los dos objetivos.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Empiezo desde cero',desc:'Aprendo el tablero, las piezas y las reglas.',start:0,tag:'Empezar desde cero',icon:'♟'},
 {title:'Sé cómo se mueven las piezas',desc:'Practico capturar y proteger piezas.',start:7,tag:'Aprender a jugar seguro',icon:'♜'},
 {title:'Quiero un poco más',desc:'Practico jaque, jaque mate, las primeras jugadas y ataques dobles.',start:11,tag:'Táctica sencilla',icon:'♞'}
];
export const beginnerPaths=paths;
const esFix=t=>String(t).replace(/(^|[^\wáéíóúñ])(el|un|del|al|ese|este|otro|nuestro|ningún|segundo|nuevo|pequeño|querido) (?=(?:(?:nuevo|pequeño|otro|segundo|querido|fiel) )?(?:torre|dama)(?![\wáéíóúñ]))/gi,(m,p,w)=>{const F={el:'la',un:'una',del:'de la',al:'a la',ese:'esa',este:'esta',otro:'otra',nuestro:'nuestra','ningún':'ninguna',segundo:'segunda',nuevo:'nueva','pequeño':'pequeña',querido:'querida'},x=F[w.toLowerCase()];return p+(w[0]===w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x)+' '}).replace(/(la|una|otra) (nuevo|pequeño|otro|segundo|querido) (?=torre|dama)/gi,(m,a,b)=>a+' '+b.slice(0,-1)+'a ').replace(/(^|[^\wáéíóúñ])(blanco|negro) (peón|caballo|alfil|torre|dama|rey)(?![\wáéíóúñ])/gi,(m,p,k,s)=>p+s+' '+k.toLowerCase()).replace(/(torre|dama) (blanco|negro|clavado|expuesto|encontrado|terrestre)(?![\wáéíóúñ])/gi,(m,a,b)=>a+' '+(b.endsWith('o')?b.slice(0,-1)+'a':b)).replace(/(^|[^\wáéíóúñ])([aAdD]e?) El (?=Cid|Caballero)/g,(m,p,w)=>p+w[0]+'el ').replace(/ a el /g,' al ').replace(/ de el /g,' del ');
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'rey',Q:'dama',R:'torre',B:'alfil',N:'caballo',P:'peón'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'Así funciona':j===0?'¡Muy bien, eso es!':['¡Bien hecho!','¡Qué bien encontrado!','¡Exacto!','¡Perfecto!'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'¡Blub! Busco la casilla '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='Esa pieza no puede ir ahí.';game.mood='denk';render(false);return}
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
  oops:{joris:'Uy. Eso no huele bien.',anselmus:'Queda perdonado.',fabiaan:'¡Falló! Pero ha tenido gracia.',machteld:'Yo no he visto nada.',roderik:'¡Bah! ¡Otra vez!',isabeau:'Casi. El segundo príncipe hizo lo mismo.',zwart:'No.',blub:'¿Blub? Casi.',piep:'Uy… por poco.',kwak:'¡Cuac, salto fallido!',bliep:'Bip. Se necesita otra jugada.',vonk:'¡Grr! ¡Otra vez!',oehoe:'Casi, casi.',kosma:'No. Inténtelo con más realeza.'},
  start:{joris:'¡Arre, burro!',anselmus:'Con calma, sin prisas.',fabiaan:'¡Damas y caballeros, atención!',machteld:'Yo miro. Todo el mundo mira.',roderik:'¡A LA CARGA!',isabeau:'Piense primero. Ayuda.',zwart:'Empiece. Los cuervos miran.',blub:'¡Blub, a volar!',piep:'Con cuidadito, ¿eh?',kwak:'¡Hop, hop, preparados, listos!',bliep:'Bip. Juego cargado.',vonk:'¡AL ATAQUE!',oehoe:'Primero mire, por favor.',kosma:'Sorpréndanos, terrícola.'},
  good:{joris:'¡Bien! Eso merece un trozo de queso.',anselmus:'Aleluya. Bajito.',fabiaan:'¡Tachán!',machteld:'Esto lo cuento yo.',roderik:'¡ASÍ SE HACE!',isabeau:'Muy sensato.',zwart:'Bien.',blub:'¡Blub, la tengo!',piep:'¡Iiic, genial!',kwak:'¡Croaac! ¡Qué rico!',bliep:'Bip. Objetivo alcanzado.',vonk:'¡JA! ¡Otra!',oehoe:'Muy bien.',kosma:'No está nada mal.'},
  caught:{blub:'¡Uy, blub, te han pillado!',piep:'¡Iiic! ¡Te ha visto!',kwak:'¡Cuac! ¡Vuelve, rápido!',bliep:'Alarma. Casilla vigilada.',vonk:'¡AY! ¡Eso quema!',oehoe:'Ah, un guardia.',kosma:'Ejem. Zona vigilada.'},
  win:{joris:'¡Voy corriendo a contárselo a Teresa!',anselmus:'Un pequeño milagro. Y es suyo.',fabiaan:'¡Ovación en pie!',machteld:'A la hora de cenar lo sabrá todo el mundo.',roderik:'¡VICTORIA!',isabeau:'Por fin alguien que piensa.',zwart:'Tiene mi respeto. Y una rosa.',blub:'¡Blub blub, hurra!',piep:'¡Iiic iiic, yupi!',kwak:'¡Croaaac! ¡Voltereta!',bliep:'¡Bip! ¡Confeti!',vonk:'¡ROAAAR! ¡SÍÍÍ!',oehoe:'¡Excelente trabajo!',kosma:'Aplaudimos. Bajito.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Ups, esta es '+sq(i)+'. Busco '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'Blub ha aterrizado. ¡Las cinco casillas encontradas!':'Cinco aciertos sin un solo error. ¡Puedes trabajar en una torre de control!';render(false);party();return}
  game.say='¡Aterrizado! Ahora a '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Ahí no puede ir tu '+pieceNames[game.s.b[from]]+'. Los puntitos muestran adónde sí.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Contra '+sq(i)+' te pueden capturar. ¿Qué pieza negra vigila esa casilla?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='Desde aquí ya no se puede. Empieza la ronda otra vez.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='Mira la casilla marcada.'}else game.note='Empieza la ronda otra vez y lo conseguirás.';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'blanco ':'negro ')+pieceNames[p.toUpperCase()]:star?' estrella':'');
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
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'blanco ':'negro ')+pieceNames[p.toUpperCase()]:' vacía'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'Juegas con blancas.':'Juegas con negras.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' de 3 coronas">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Juego'+(hunt?' · ronda '+(game.round+1)+' de '+q.rounds:' · '+game.at+' de '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'jugada':'jugadas')+' · se puede en <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'¡Juego completado!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Tus coronas por ronda:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>¡Ronda ganada!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'¡Más corto, imposible!':game.crowns[game.round]?'¿Puedes hacerlo también en '+game.par+' jugadas?':'Ahora prueba tú.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Listo ›':'Lección siguiente ›')+'</button><button id="bretry" class="secondary">Jugar otra vez</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Ronda siguiente ›</button>'+(ser?'':'<button id="hagain" class="secondary">Otra vez</button>')
     :hunt?'<button id="hhint" class="secondary">Dame una pista</button>'+(ser?'':'<button id="hagain" class="secondary">Otra vez</button>')+'<button id="hshow" class="ghost">Enséñame cómo</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Resuelto':q.kind==='move'?(position.c==='w'?'Juegan blancas':'Juegan negras'):'Mira el tablero')+'</strong><span>Blancas abajo</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'blanco ':'negro ')+pieceNames[p.toUpperCase()]:' vacía');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Toca primero tu pieza y después la casilla de destino.':q.kind==='tap'?'Toca la casilla pedida.':'Mira la posición y elige una respuesta.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','¡Casi!','Mira otra vez el tablero. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Elige primero una pieza tuya','Toca la pieza que quieres mover.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Esa jugada no se puede.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Esa jugada se puede, pero no es la solución.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Prueba otra vez',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','Pista',q.hint+(q.kind==='move'&&hint===2?' La casilla de destino ya está marcada.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Practicar juntos':'Te toca a ti',body:j===0?'Lee la explicación y sigue las casillas marcadas.':'Elige tu respuesta o haz una jugada.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ Mi camino':'‹ Todas las lecciones')+'</button><span>'+(range?range.list.length>1?'Parte '+(range.at+1)+' de '+range.list.length:'Lección':'Lección '+(l+1)+' de '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Ejemplo':isGame(lesson.items[i])?'♛ Juego':'Ejercicio '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="Don Quijote con armadura"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Ocultar explicación':'Ver explicación')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Recuerda:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Leer en voz alta</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Ejemplo guiado':'Ejercicio '+j+' de '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Seguir mi camino ›':j+1===lesson.items.length?(l+1===lessons.length?'Al resumen':'Lección siguiente ›'):'Ejercicio siguiente ›')+'</button><button id="bretry" class="secondary">Repetir</button>':'<button id="bhint" class="secondary">Dame una pista</button><button id="bsolution" class="ghost">Mostrar solución</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Resuelto con ayuda.':'Resuelto sin ayuda.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Ocultar explicación':'Ver explicación';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">La feria</h2><span>♛ '+won+' de '+max+' coronas</span></div><p class="games-intro">Cuantas menos jugadas o errores, más coronas.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ jugado':'sin jugar')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

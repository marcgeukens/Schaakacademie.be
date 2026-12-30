// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-es.json aan.
// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Apertura italiana','w','Las blancas sacan rápido caballos y alfiles y después pueden enrocar.',true,[
lesson('Las primeras jugadas','Empieza con e4 y saca tu caballo y tu alfil.','Gana espacio en el centro. Saca tus piezas antes de atacar.',[
['e2e4','Las blancas ponen un peón en el centro y dejan sitio al alfil.'],['e7e5','Las negras también ganan espacio en el centro.'],['g1f3','El caballo ataca e5.'],['b8c6','Las negras defienden e5 y desarrollan.'],['f1c4','El alfil ataca el peón en f7, que solo protege el rey negro.']]),
lesson('Italiana tranquila','Primero saca tus piezas con seguridad.','Refuerza e4 con d3; enroca y sigue desarrollando.',[
['e2e4','Gana espacio.'],['e7e5','Las negras responden en el centro.'],['g1f3','Saca tu caballo y ataca el peón en e5.'],['b8c6','Las negras defienden.'],['f1c4','Desarrolla el alfil.'],['f8c5','Las negras eligen el Giuoco Piano.'],['d2d3','Apoya e4 y abre paso al alfil de c1.'],['g8f6','Las negras sacan su caballo.'],['e1g1','Enroca.'],['d7d6','Las negras apoyan e5.'],['c2c3','Prepara el avance a d4.'],['e8g8','Las negras también enrocan.'],['f1e1','La torre apoya e4.']]),
lesson('Defensa de los dos caballos: respuesta tranquila','Las negras desarrollan antes el caballo.','El caballo negro en f6 ataca tu peón en e4. Protege ese peón con d3.',[
['e2e4','Las blancas ponen un peón en el centro.'],['e7e5','Las negras también ponen un peón en el centro.'],['g1f3','Presión sobre e5.'],['b8c6','Defiende e5.'],['f1c4','El alfil ataca el peón en f7.'],['g8f6','El segundo caballo negro ataca e4.'],['d2d3','Defiende e4.'],['f8c5','Las negras desarrollan el alfil.'],['e1g1','Pon a salvo a tu rey.'],['d7d6','Las negras refuerzan e5.'],['c2c3','Con c3 preparas d4 y dejas c2 libre para el alfil.']])
]),
family('london','Sistema Londres','w','Un esquema fijo para las blancas con el alfil pronto en f4.',true,[
lesson('Aprende el esquema','Empieza con el peón a d4, el caballo a f3 y el alfil a f4.','Pon primero el alfil en f4 y solo después juega e3. Mira siempre lo que hacen las negras.',[
['d2d4','Ocupa el centro.'],['d7d5','Las negras hacen lo mismo.'],['g1f3','Desarrolla el caballo.'],['g8f6','Las negras sacan su caballo.'],['c1f4','El alfil está en f4, fuera de la cadena de tus peones, y tiene espacio para moverse.']]),
lesson('El esquema fijo','Pon tus peones en d4, e3 y c3.','Apoya tu peón en d4 con e3 y c3. Saca tu alfil y enroca en cuanto puedas.',[
['d2d4','Las blancas ponen un peón en el centro.'],['d7d5','Las negras responden.'],['g1f3','Caballo a una casilla activa.'],['g8f6','Las negras sacan su caballo.'],['c1f4','Las blancas ponen el alfil en f4 antes de que e3 le cierre el camino.'],['e7e6','Las negras abren paso al alfil de f8.'],['e2e3','Apoya d4.'],['f8d6','Las negras atacan el alfil.'],['f4g3','Conservas tu alfil. Si las negras lo capturan en g3, tu peón puede recapturar en h2.'],['e8g8','Las negras enrocan.'],['f1d3','Pon el alfil en d3, desde donde mira hacia h7.'],['c7c5','Las negras atacan el peón en d4.'],['c2c3','Refuerza d4.'],['b8c6','Las negras sacan su otro caballo.'],['e1g1','Las blancas enrocan.']]),
lesson('Si las negras juegan ...c5 enseguida','Fíjate en las jugadas de las negras y adapta tu plan.','Vigila el ataque a d4. Si la dama negra va a b6, también puede atacar tu peón en b2.',[
['d2d4','Las blancas ponen un peón en el centro.'],['d7d5','Las negras ganan espacio.'],['g1f3','Saca el caballo blanco.'],['g8f6','Las negras sacan su caballo.'],['c1f4','Las blancas llevan su alfil a f4.'],['c7c5','Las negras atacan d4.'],['e2e3','Apoya d4.'],['b8c6','El caballo negro ataca el peón en d4.'],['c2c3','Refuerza tu centro.'],['d8b6','La dama ataca b2.'],['d1b3','La dama blanca protege b2 y ofrece cambiar las damas.']])
]),
family('caro','Caro-Kann','b','Con c6, las negras preparan el avance a d5.',true,[
lesson('La idea básica','Responde a e4 con c6 y d5.','Ataca el peón blanco en e4 con d5, con la protección del peón en c6.',[
['e2e4','Las blancas ocupan el centro.'],['c7c6','Prepara ...d5.'],['d2d4','Las blancas construyen un centro fuerte.'],['d7d5','Ataca e4.']]),
lesson('Variante del avance','Aprende el esquema tras 3.e5.','Lleva tu alfil de c8 a f5 antes de jugar e6. Más tarde ataca d4 con c5.',[
['e2e4','Las blancas ponen un peón en el centro.'],['c7c6','Prepara ...d5.'],['d2d4','Las blancas ganan espacio en el centro.'],['d7d5','El peón negro en d5 ataca el peón blanco en e4.'],['e4e5','Las blancas avanzan su peón y ganan más espacio en el centro.'],['c8f5','Desarrolla el alfil antes de ...e6.'],['g1f3','Las blancas desarrollan.'],['e7e6','Refuerza d5.'],['f1e2','Las blancas desarrollan con calma.'],['c6c5','El peón negro en c5 ataca el peón blanco en d4.'],['e1g1','Las blancas enrocan.'],['b8c6','Desarrolla el caballo y aumenta la presión.']]),
lesson('Variante clásica','Las blancas defienden e4 con el caballo en c3 y después recapturan en e4.','Pon tu alfil en f5, ataca el caballo blanco y prepara tus piezas para el enroque.',[
['e2e4','Las blancas ponen un peón en el centro.'],['c7c6','Preparación.'],['d2d4','Las blancas ocupan el centro.'],['d7d5','Ataca e4.'],['b1c3','Las blancas defienden e4.'],['d5e4','Las negras cambian en el centro.'],['c3e4','Las blancas recapturan.'],['c8f5','Desarrolla y ataca el caballo.'],['e4g3','El caballo se aparta.'],['f5g6','Conserva el alfil.'],['h2h4','Las blancas intentan ganar espacio.'],['h7h6','Deja h7 libre para que tu alfil pueda ir allí si hace falta.']])
]),
family('sicilian','Defensa siciliana','b','Las negras responden a e4 con c5 en lugar de e5. Así surge un esquema distinto al de las blancas.',true,[
lesson('¿Por qué ...c5?','Mira por qué las negras juegan c5 en lugar de e5.','Ataca la casilla d4 con el peón en c5 y deja de momento tu peón de e en su sitio.',[
['e2e4','Las blancas ocupan el centro.'],['c7c5','Las negras atacan la casilla d4 con el peón en c5.'],['g1f3','Las blancas preparan d4.'],['d7d6','Las negras controlan e5 y abren paso al alfil de c8.']]),
lesson('Siciliana abierta','Mira cómo las negras cambian su peón en c5 por el peón blanco en d4.','Cambia tu peón de c por el peón blanco de d. Saca tus caballos y alfiles.',[
['e2e4','Las blancas ponen un peón en el centro.'],['c7c5','Desafía d4.'],['g1f3','Las blancas desarrollan.'],['d7d6','Prepara el desarrollo.'],['d2d4','Las blancas abren el centro.'],['c5d4','Las negras cambian su peón de c por el peón blanco de d.'],['f3d4','Las blancas recapturan.'],['g8f6','Ataca e4.'],['b1c3','Las blancas defienden.'],['b8c6','Desarrolla el otro caballo.'],['f1e2','Las blancas sacan su alfil.'],['e7e6','Las negras refuerzan el centro.']]),
lesson('Najdorf: un primer plan','Aprende por qué las negras juegan a6 en la Najdorf.','Con a6, ataca la casilla b5. Después juega e5 o e6, según lo que hagan las blancas.',[
['e2e4','Las blancas ponen un peón en el centro.'],['c7c5','Las negras controlan d4.'],['g1f3','Saca el caballo blanco.'],['d7d6','El peón en d6 controla la casilla e5.'],['d2d4','Las blancas abren el centro.'],['c5d4','Las negras cambian.'],['f3d4','Las blancas recapturan.'],['g8f6','Desarrolla y ataca e4.'],['b1c3','Las blancas defienden.'],['a7a6','El peón en a6 controla b5. Después las negras todavía pueden elegir entre e5 y e6.'],['f1e2','Las blancas eligen un desarrollo clásico.'],['e7e5','Las negras desafían el caballo en d4.'],['d4b3','Las blancas retiran el caballo.'],['f8e7','Desarrolla antes de enrocar.']])
]),
family('ruy','Española (Ruy López)','w','Tras e4 y Cf3, las blancas juegan el alfil a b5 en lugar de c4.',false,[
lesson('Descubre Ab5','Desarrolla el alfil a b5 en lugar de c4.','Con el alfil en b5, las blancas atacan el caballo que protege el peón en e5.',[
['e2e4','Las blancas ponen un peón en el centro.'],['e7e5','Las negras también ponen un peón en el centro.'],['g1f3','Ataca e5.'],['b8c6','Las negras defienden.'],['f1b5','Ataca al defensor de e5.'],['a7a6','Las negras atacan el alfil en b5.'],['b5a4','Mantén la presión.']]),
lesson('Española cerrada','Enroca y prepara el centro.','Protege e4 con tu torre en e1. Después prepara el avance a d4 con c3.',[
['e2e4','Las blancas ponen un peón en el centro.'],['e7e5','Las negras también ponen un peón en el centro.'],['g1f3','Saca el caballo blanco.'],['b8c6','Las negras defienden.'],['f1b5','El alfil ataca el caballo negro en c6.'],['a7a6','Las negras atacan el alfil blanco en b5.'],['b5a4','Las blancas mantienen la presión.'],['g8f6','Las negras atacan e4.'],['e1g1','Enroque.'],['f8e7','Las negras sacan su alfil.'],['f1e1','Defiende e4.'],['b7b5','Las negras ganan espacio.'],['a4b3','Conserva el alfil.'],['d7d6','Las negras apoyan e5.'],['c2c3','Prepara d4.']])
]),
family('qg','Gambito de dama','w','Aprende cómo las blancas atacan el peón negro en c4 con d5.',false,[
lesson('El primer desafío','Juega c4 para atacar el peón negro en d5.','Las blancas quieren alejar el peón negro del centro.',[
['d2d4','Las blancas ponen un peón en el centro.'],['d7d5','Las negras ocupan el centro.'],['c2c4','Desafía d5.'],['e7e6','Las negras defienden d5.']]),
lesson('Gambito de dama rehusado','Saca tus piezas y ataca el peón negro en d5.','Pon tu caballo en c3 y tu alfil en g5. Juega e3 y mira qué pueden atacar las negras.',[
['d2d4','Las blancas ponen un peón en el centro.'],['d7d5','Las negras responden.'],['c2c4','Desafía d5.'],['e7e6','Las negras apoyan d5.'],['b1c3','Las blancas aumentan la presión sobre d5.'],['g8f6','Las negras sacan su caballo.'],['c1g5','El alfil en g5 clava el caballo en f6 contra la dama negra.'],['f8e7','El alfil en e7 se pone entre el caballo y la dama. Así el caballo puede moverse de nuevo sin exponer a su dama.'],['e2e3','Apoya d4 y abre paso al alfil de f1.'],['e8g8','Las negras enrocan.'],['g1f3','Saca el caballo blanco.']])
]),
family('french','Defensa francesa','b','Con e6, las negras preparan el avance a d5.',false,[
lesson('El plan en el centro','Prepara d5 con e6.','Ataca el peón blanco en e4. Más tarde, busca una buena casilla para el alfil de c8.',[
['e2e4','Las blancas ponen un peón en el centro.'],['e7e6','Prepara ...d5.'],['d2d4','Las blancas ganan espacio.'],['d7d5','Las negras atacan e4.']]),
lesson('Variante del avance','Aprende el contraataque típico con ...c5.','Ataca el peón blanco en d4 con c5 antes de empezar un ataque contra el rey.',[
['e2e4','Las blancas ponen un peón en el centro.'],['e7e6','Prepara ...d5.'],['d2d4','Las blancas construyen su centro.'],['d7d5','Las negras atacan e4.'],['e4e5','Las blancas avanzan su peón y ganan más espacio en el centro.'],['c7c5','Las negras atacan el peón blanco en d4.'],['c2c3','Las blancas apoyan d4.'],['b8c6','El caballo negro ataca d4.'],['g1f3','Las blancas desarrollan.'],['d8b6','La dama negra ataca los peones blancos en b2 y d4.']])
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

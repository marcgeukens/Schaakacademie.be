// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-pt.json aan.
// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Abertura Italiana','w','As brancas colocam logo cavalos e bispos em jogo e depois podem fazer o roque.',true,[
lesson('Os primeiros lances','Comece com e4 e coloque o seu cavalo e o seu bispo em jogo.','Ocupe espaço no centro. Coloque as peças em jogo antes de atacar.',[
['e2e4','As brancas colocam um peão no centro e abrem espaço para o bispo.'],['e7e5','As pretas também ocupam espaço no centro.'],['g1f3','O cavalo ataca e5.'],['b8c6','As pretas protegem e5 e se desenvolvem.'],['f1c4','O bispo ataca o peão em f7, protegido só pelo rei preto.']]),
lesson('Italiana tranquila','Primeiro coloque as peças em jogo com segurança.','Reforce e4 com d3; faça o roque e continue o desenvolvimento.',[
['e2e4','Ocupe espaço.'],['e7e5','As pretas respondem no centro.'],['g1f3','Coloque o seu cavalo em jogo e ataque o peão em e5.'],['b8c6','As pretas defendem.'],['f1c4','Desenvolva o bispo.'],['f8c5','As pretas escolhem o Giuoco Piano.'],['d2d3','Apoie e4 e abra caminho para o bispo de c1.'],['g8f6','As pretas colocam o cavalo em jogo.'],['e1g1','Faça o roque.'],['d7d6','As pretas apoiam e5.'],['c2c3','Prepare o avanço do peão para d4.'],['e8g8','As pretas também fazem o roque.'],['f1e1','A torre apoia e4.']]),
lesson('Defesa dos Dois Cavalos: responder com calma','As pretas desenvolvem o cavalo mais cedo.','O cavalo preto em f6 ataca o seu peão em e4. Proteja esse peão com d3.',[
['e2e4','As brancas colocam um peão no centro.'],['e7e5','As pretas também colocam um peão no centro.'],['g1f3','Pressione e5.'],['b8c6','Defenda e5.'],['f1c4','O bispo ataca o peão em f7.'],['g8f6','O segundo cavalo preto ataca e4.'],['d2d3','Defenda e4.'],['f8c5','As pretas desenvolvem o bispo.'],['e1g1','Leve o seu rei para a segurança.'],['d7d6','As pretas reforçam e5.'],['c2c3','Com c3 você prepara d4, e c2 fica livre para o bispo.']])
]),
family('london','Sistema Londres','w','Uma montagem fixa para as brancas em que você leva o bispo cedo para f4.',true,[
lesson('Aprenda a montagem','Comece com o peão para d4, o cavalo para f3 e o bispo para f4.','Primeiro leve o bispo para f4 e só depois jogue e3. Continue olhando os lances das pretas.',[
['d2d4','Ocupe o centro.'],['d7d5','As pretas fazem o mesmo.'],['g1f3','Desenvolva o cavalo.'],['g8f6','As pretas colocam o cavalo em jogo.'],['c1f4','O bispo está em f4, fora da corrente dos próprios peões, e tem espaço para andar.']]),
lesson('A montagem fixa','Coloque os seus peões em d4, e3 e c3.','Apoie o seu peão em d4 com e3 e c3. Coloque o seu bispo em jogo e faça o roque assim que puder.',[
['d2d4','As brancas colocam um peão no centro.'],['d7d5','As pretas respondem.'],['g1f3','Cavalo para uma casa ativa.'],['g8f6','As pretas colocam o cavalo em jogo.'],['c1f4','As brancas levam o bispo para f4 antes que e3 feche o caminho.'],['e7e6','As pretas abrem caminho para o bispo de f8.'],['e2e3','Apoie d4.'],['f8d6','As pretas atacam o bispo.'],['f4g3','Você mantém o seu bispo. Se as pretas capturarem em g3, o seu peão pode recapturar em h2.'],['e8g8','As pretas fazem o roque.'],['f1d3','Leve o bispo para d3, de olho em h7.'],['c7c5','As pretas atacam o peão em d4.'],['c2c3','Reforce d4.'],['b8c6','As pretas colocam o outro cavalo em jogo.'],['e1g1','As brancas fazem o roque.']]),
lesson('Se as pretas jogarem logo ...c5','Preste atenção nos lances das pretas e adapte o seu plano.','Cuidado com o ataque a d4. Se a dama preta for para b6, o seu peão em b2 também fica atacado.',[
['d2d4','As brancas colocam um peão no centro.'],['d7d5','As pretas ocupam espaço.'],['g1f3','Coloque o cavalo branco em jogo.'],['g8f6','As pretas colocam o cavalo em jogo.'],['c1f4','As brancas levam o bispo para f4.'],['c7c5','As pretas atacam d4.'],['e2e3','Apoie d4.'],['b8c6','O cavalo preto ataca o peão em d4.'],['c2c3','Reforce o seu centro.'],['d8b6','A dama ataca b2.'],['d1b3','A dama branca protege b2 e oferece a troca de damas.']])
]),
family('caro','Caro-Kann','b','Com c6, as pretas preparam o avanço do peão para d5.',true,[
lesson('A ideia básica','Responda a e4 com c6 e d5.','Ataque o peão branco em e4 com d5, protegido pelo peão em c6.',[
['e2e4','As brancas ocupam o centro.'],['c7c6','Prepare ...d5.'],['d2d4','As brancas constroem um centro forte.'],['d7d5','Ataque e4.']]),
lesson('Variante do Avanço','Aprenda a montagem depois de 3.e5.','Leve o seu bispo de c8 para f5 antes de jogar e6. Depois ataque d4 com c5.',[
['e2e4','As brancas colocam um peão no centro.'],['c7c6','Prepare ...d5.'],['d2d4','As brancas ganham espaço no centro.'],['d7d5','O peão preto em d5 ataca o peão branco em e4.'],['e4e5','As brancas avançam o peão e ocupam mais espaço no centro.'],['c8f5','Desenvolva o bispo antes de ...e6.'],['g1f3','As brancas se desenvolvem.'],['e7e6','Reforce d5.'],['f1e2','As brancas se desenvolvem com calma.'],['c6c5','O peão preto em c5 ataca o peão branco em d4.'],['e1g1','As brancas fazem o roque.'],['b8c6','Desenvolva o cavalo e aumente a pressão.']]),
lesson('Variante Clássica','As brancas protegem e4 com o cavalo em c3 e depois recapturam em e4.','Leve o seu bispo para f5, ataque o cavalo branco e prepare o roque.',[
['e2e4','As brancas colocam um peão no centro.'],['c7c6','Preparação.'],['d2d4','As brancas ocupam o centro.'],['d7d5','Ataque e4.'],['b1c3','As brancas protegem e4.'],['d5e4','As pretas trocam no centro.'],['c3e4','As brancas recapturam.'],['c8f5','Desenvolva-se e ataque o cavalo.'],['e4g3','O cavalo se afasta.'],['f5g6','Mantenha o bispo.'],['h2h4','As brancas tentam ganhar espaço.'],['h7h6','Libere h7 para que o seu bispo possa ir para lá, se precisar.']])
]),
family('sicilian','Defesa Siciliana','b','As pretas respondem a e4 com c5 em vez de e5. Assim surge uma montagem diferente da das brancas.',true,[
lesson('Por que ...c5?','Veja por que as pretas jogam c5 em vez de e5.','Ataque a casa d4 com o peão em c5 e deixe por enquanto o seu peão da coluna e no lugar.',[
['e2e4','As brancas ocupam o centro.'],['c7c5','As pretas atacam a casa d4 com o peão em c5.'],['g1f3','As brancas preparam d4.'],['d7d6','As pretas controlam e5 e abrem caminho para o bispo de c8.']]),
lesson('Siciliana Aberta','Veja como as pretas trocam o peão em c5 pelo peão branco em d4.','Troque o seu peão da coluna c pelo peão branco da coluna d. Coloque cavalos e bispos em jogo.',[
['e2e4','As brancas colocam um peão no centro.'],['c7c5','Desafie d4.'],['g1f3','As brancas se desenvolvem.'],['d7d6','Prepare o desenvolvimento.'],['d2d4','As brancas abrem o centro.'],['c5d4','As pretas trocam o peão da coluna c pelo peão branco da coluna d.'],['f3d4','As brancas recapturam.'],['g8f6','Ataque e4.'],['b1c3','As brancas defendem.'],['b8c6','Desenvolva o outro cavalo.'],['f1e2','As brancas colocam o bispo em jogo.'],['e7e6','As pretas reforçam o centro.']]),
lesson('Najdorf: um primeiro plano','Aprenda por que as pretas jogam a6 na Najdorf.','Com a6, ataque a casa b5. Depois jogue e5 ou e6, conforme a continuação das brancas.',[
['e2e4','As brancas colocam um peão no centro.'],['c7c5','As pretas controlam d4.'],['g1f3','Coloque o cavalo branco em jogo.'],['d7d6','O peão em d6 controla a casa e5.'],['d2d4','As brancas abrem o centro.'],['c5d4','As pretas trocam.'],['f3d4','As brancas recapturam.'],['g8f6','Desenvolva-se e ataque e4.'],['b1c3','As brancas defendem.'],['a7a6','O peão em a6 ataca b5. Depois as pretas ainda podem escolher entre e5 e e6.'],['f1e2','As brancas escolhem um desenvolvimento clássico.'],['e7e5','As pretas desafiam o cavalo em d4.'],['d4b3','As brancas recuam o cavalo.'],['f8e7','Desenvolva-se antes do roque.']])
]),
family('ruy','Espanhola (Ruy Lopez)','w','Depois de e4 e Cf3, as brancas levam o bispo para b5 em vez de c4.',false,[
lesson('Descubra Bb5','Desenvolva o bispo para b5 em vez de c4.','Com o bispo em b5, as brancas atacam o cavalo que protege o peão em e5.',[
['e2e4','As brancas colocam um peão no centro.'],['e7e5','As pretas também colocam um peão no centro.'],['g1f3','Ataque e5.'],['b8c6','As pretas defendem.'],['f1b5','Ataque o defensor de e5.'],['a7a6','As pretas atacam o bispo em b5.'],['b5a4','Mantenha a pressão.']]),
lesson('Espanhola Fechada','Faça o roque e prepare o centro.','Proteja e4 com a sua torre em e1. Depois prepare, com d4, o avanço do peão para c3.',[
['e2e4','As brancas colocam um peão no centro.'],['e7e5','As pretas também colocam um peão no centro.'],['g1f3','Coloque o cavalo branco em jogo.'],['b8c6','As pretas defendem.'],['f1b5','O bispo ataca o cavalo preto em c6.'],['a7a6','As pretas atacam o bispo branco em b5.'],['b5a4','As brancas mantêm a pressão.'],['g8f6','As pretas atacam e4.'],['e1g1','Roque.'],['f8e7','As pretas colocam o bispo em jogo.'],['f1e1','Defenda e4.'],['b7b5','As pretas ganham espaço.'],['a4b3','Mantenha o bispo.'],['d7d6','As pretas apoiam e5.'],['c2c3','Prepare d4.']])
]),
family('qg','Gambito da Dama','w','Aprenda como as brancas atacam com c4 o peão preto em d5.',false,[
lesson('O primeiro desafio','Jogue c4 para atacar o peão preto em d5.','As brancas querem tirar o peão preto do centro.',[
['d2d4','As brancas colocam um peão no centro.'],['d7d5','As pretas ocupam o centro.'],['c2c4','Desafie d5.'],['e7e6','As pretas protegem d5.']]),
lesson('Gambito da Dama Recusado','Coloque as peças em jogo e ataque o peão preto em d5.','Leve o seu cavalo para c3 e o seu bispo para g5. Jogue e3 e veja o que as pretas podem atacar.',[
['d2d4','As brancas colocam um peão no centro.'],['d7d5','As pretas respondem.'],['c2c4','Desafie d5.'],['e7e6','As pretas apoiam d5.'],['b1c3','As brancas aumentam a pressão em d5.'],['g8f6','As pretas colocam o cavalo em jogo.'],['c1g5','O bispo em g5 crava o cavalo em f6 contra a dama preta.'],['f8e7','O bispo em e7 entra no meio do cavalo e da dama. Assim o cavalo pode andar de novo sem expor a própria dama.'],['e2e3','Apoie d4 e abra caminho para o bispo de f1.'],['e8g8','As pretas fazem o roque.'],['g1f3','Coloque o cavalo branco em jogo.']])
]),
family('french','Defesa Francesa','b','Com e6, as pretas preparam o avanço do peão para d5.',false,[
lesson('O plano do centro','Prepare d5 com e6.','Ataque o peão branco em e4. Depois procure uma boa casa para o bispo em c8.',[
['e2e4','As brancas colocam um peão no centro.'],['e7e6','Prepare ...d5.'],['d2d4','As brancas ocupam espaço.'],['d7d5','As pretas atacam e4.']]),
lesson('Variante do Avanço','Aprenda o contra-ataque típico com ...c5.','Ataque o peão branco em d4 com c5 antes de começar um ataque ao rei.',[
['e2e4','As brancas colocam um peão no centro.'],['e7e6','Prepare ...d5.'],['d2d4','As brancas constroem o centro.'],['d7d5','As pretas atacam e4.'],['e4e5','As brancas avançam o peão e ocupam mais espaço no centro.'],['c7c5','As pretas atacam o peão branco em d4.'],['c2c3','As brancas apoiam d4.'],['b8c6','O cavalo preto ataca d4.'],['g1f3','As brancas se desenvolvem.'],['d8b6','A dama preta ataca os peões brancos em b2 e d4.']])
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

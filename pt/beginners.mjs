// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-pt.json aan.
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
 {id:'bord',title:'O tabuleiro e as peças',icon:'♟',intro:'O tabuleiro tem 64 quadradinhos, que chamamos de casas. As brancas sempre começam. As letras de a até h e os números de 1 a 8 dizem onde está cada peça. A casa de baixo, à direita, é clara.',rule:'Cada casa tem uma letra e um número. A dama branca começa em uma casa clara, a dama preta em uma casa escura.',items:[
 tap(START,'Clique ou toque no rei branco em e1.','e1','O rei branco está na fileira de baixo, ao lado da dama.','O rei branco começa em e1.'),
 tap(START,'Clique ou toque na dama branca.','d1','Procure a dama ao lado do rei, em uma casa clara.','A dama branca começa em d1, uma casa clara. A dama preta começa em d8, uma casa escura.'),
 quiz('Que cor joga primeiro?',['Brancas','Pretas','O jogador mais novo'],0,'Pense na regra sobre quem começa.','As brancas sempre começam. Depois brancas e pretas jogam uma de cada vez.') ]},
 {id:'toren',title:'A torre',icon:'♜',intro:'A torre anda reto: para a frente, para trás, para a esquerda ou para a direita. Vai até onde quiser, desde que não haja peça no caminho.',rule:'A torre anda reto, nunca na diagonal.',items:[
 move(mini({d4:'R'}),'Leve a torre branca de d4 para d7.','d4d7','Fique nas casas com a letra d.','A torre anda três casas reto para cima.'),
 move(mini({b3:'R'}),'Leve a torre para g3.','b3g3','Vá para a direita na mesma fileira.','A torre pode andar para o lado, desde que o caminho esteja livre.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Capture o peão preto com a sua torre.','d4g4','Acima da torre há um peão branco no caminho. Olhe para a direita.','A torre captura o peão preto em g4. Não dá para pular o peão branco.') ]},
 {id:'loper',title:'O bispo',icon:'♝',intro:'O bispo anda na diagonal, a linha inclinada do tabuleiro. Um bispo vai até onde quiser, desde que o caminho esteja livre.',rule:'Um bispo fica sempre em casas da mesma cor.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Leve o bispo para f6.','d4f6','Ande duas casas na diagonal, para cima e para a direita.','O bispo anda em uma diagonal reta de d4 até f6.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Leve o bispo para e5.','b2e5','Siga a linha c3, d4 e e5.','O bispo continua na mesma cor.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Capture o peão preto com o bispo.','c3e5','Olhe na diagonal a partir do seu bispo. O caminho até o peão preto está livre?','O bispo captura o peão em e5. Não dá para pular o peão branco em b4.') ]},
 {id:'dame',title:'A dama',icon:'♛',intro:'A dama anda como uma torre e também como um bispo: reto ou na diagonal, até onde quiser. Só não pode pular outras peças.',rule:'Reto ou na diagonal; o caminho precisa estar livre.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Leve a dama para f6.','c3f6','A dama pode andar na diagonal, como o bispo.','A dama anda três casas na diagonal.'),
 move(mini({d3:'Q'}),'Leve a dama para d7.','d3d7','A dama pode andar reto, como a torre.','A dama também pode andar reto para cima.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Capture o cavalo preto.','c4f4','Olhe para a direita na mesma fileira.','A dama captura o cavalo em f4 sem pular nenhuma peça.') ]},
 {id:'paard',title:'O cavalo',icon:'♞',intro:'O cavalo pula em L: duas casas reto e depois uma para o lado. É a única peça que pode pular as outras.',rule:'Duas casas reto, uma para o lado. O cavalo sempre termina em uma casa da outra cor.',items:[
 move(mini({d4:'N'}),'Pule de d4 para f5.','d4f5','Duas para a direita e uma para cima.','Isso é um pulo em L: duas casas mais uma.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Pule com o cavalo branco para f3.','g1f3','Duas para cima e uma para a esquerda.','O cavalo pode pular os peões.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Capture a torre preta com o seu cavalo.','d4f5','Conte duas casas para a direita e uma para cima.','O cavalo captura a torre preta em f5. Aqui pode pular as outras peças.') ]},
 {id:'koning',title:'O rei',icon:'♚',intro:'O rei anda uma casa, reto ou na diagonal, mas nunca para uma casa atacada. Por isso dois reis nunca podem ficar lado a lado.',rule:'Uma casa por lance, e só para uma casa segura.',items:[
 move(P({e3:'K',h8:'k'}),'Ande com o rei para e4.','e3e4','Uma casa reto para cima.','e4 está livre e não está atacada.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Ande com o rei para d4.','e3d4','A torre preta ataca as casas da coluna f. Procure outra casa.','Em d4 o rei está seguro. A torre preta ataca f3 e f4.'),
 quiz('Os dois reis podem ficar lado a lado?',['Sim','Não'],1,'Um rei ataca todas as casas em volta dele.','Não: assim cada rei estaria atacando o outro rei.') ]},
 {id:'pion',title:'O peão',icon:'♟',intro:'Um peão branco anda em direção à fileira 8, um preto em direção à fileira 1. O peão anda uma casa vazia para a frente. No primeiro lance pode andar duas, se as duas estiverem vazias. O peão captura uma casa na diagonal, para a frente.',rule:'Anda reto para a frente, captura na diagonal para a frente. Nunca volta.',items:[
 move(mini({e2:'P'}),'Avance o peão branco duas casas.','e2e4','O peão branco ainda está na casa inicial. O primeiro lance pode ser de duas casas.','e2-e4 vale porque e3 e e4 estão vazias.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Capture o cavalo preto com o peão.','d4e5','Um peão captura na diagonal, não reto.','O peão captura em e5. O peão preto em d5 bloqueia o caminho em frente.'),
 move(mini({d7:'p'},'b'),'Avance o peão preto duas casas.','d7d5','Um peão preto anda em direção à fileira 1.','No primeiro lance, o peão preto pode ir de d7 para d5, porque d6 e d5 estão vazias.') ]},
 {id:'materiaal',title:'Capturas e material',icon:'♜',intro:'Capturar é colocar a sua peça na casa de uma peça adversária e tirar essa peça do tabuleiro. Para comparar as peças usamos pontos: peão 1, cavalo 3, bispo 3, torre 5 e dama 9. O rei adversário nunca pode ser capturado.',rule:'Veja primeiro se a sua peça fica segura depois da captura.',items:[
 move(mini({b3:'R',b6:'n'}),'Capture o cavalo preto com a sua torre.','b3b6','A torre anda reto para cima.','Você ganha um cavalo de 3 pontos. As pretas não podem capturar a sua torre logo em seguida.'),
 quiz('Qual peça vale mais?',['Um cavalo','Uma torre','Um peão'],1,'Pense nos pontos de cada peça.','Uma torre vale 5 pontos, um cavalo 3 e um peão 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Capture a peça que vale mais pontos, sem que a sua dama possa ser capturada logo depois.',['d4g4'],'Compare quantos pontos valem a torre preta e o peão preto.','A sua dama captura a torre em g4 e não pode ser capturado logo depois. Você ganha 5 pontos.') ]},
 {id:'dreiging',title:'Atacada e protegida',icon:'♝',intro:'Uma peça está atacada quando uma peça adversária pode capturá-la. Está protegida quando outra peça sua pode recapturar. Antes de cada lance, veja quais peças correm perigo.',rule:'Quais das minhas peças o adversário pode capturar?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Qual peça preta a torre branca está atacando?','d7','Olhe reto para cima a partir da torre branca.','A torre branca ataca o cavalo preto em d7.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Qual peça branca a torre preta está atacando?','d2','Olhe reto para baixo a partir da torre preta.','O cavalo em d2 está atacado.'),
 quiz('As brancas querem capturar com a torre o peão preto em e5. Qual peça preta pode recapturar?',['O bispo preto','Nenhuma peça','O rei preto'],0,'Veja qual peça preta pode ir na diagonal até e5.','O bispo preto protege o peão em e5. Se as brancas capturarem esse peão, o bispo pode capturar a torre.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Ganhar peças com segurança',icon:'♜',intro:'Às vezes dá para capturar uma peça adversária sem perder nenhuma sua. Veja sempre se a sua peça fica segura depois da captura.',rule:'Dá para capturar a peça sem que o adversário recapture logo?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Capture o cavalo preto sem perder a sua torre.','d4d6','O cavalo em d6 não está protegido. Já o peão em g4 está: o peão em h5 pode recapturar ali.','A sua torre captura o cavalo em d6 com segurança. Se você capturar em g4, o peão em h5 pode recapturar.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Capture a torre preta sem perder o seu bispo.','c3f6','Olhe na diagonal para cima a partir do seu bispo.','Você ganha uma torre de 5 pontos e o seu bispo continua seguro.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Com o seu cavalo, capture a peça que vale mais pontos. Cuide para que o seu cavalo continue seguro.','c4e5','Compare os pontos das peças pretas que o seu cavalo pode capturar.','Você ganha a dama preta, de 9 pontos, sem perder o seu cavalo.') ]},
 {id:'verdedigen',title:'Salve a sua peça ameaçada',icon:'♞',intro:'Quando o adversário pode capturar uma peça sua, muitas vezes dá para salvá-la. Leve a peça para uma casa segura, capture o atacante ou coloque algo entre os dois.',rule:'Veja qual peça corre perigo e se ela fica segura depois do seu lance.',items:[
 move(mini({d4:'N',d7:'r'}),'A torre preta ataca o seu cavalo. Leve o seu cavalo para uma casa segura.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'O seu cavalo pode pular para fora da coluna d.','O seu cavalo não está mais na coluna d. A torre preta não pode mais fazer nada.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'A torre preta ataca o seu bispo. Leve o seu bispo para uma casa segura.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'Saia da coluna b na diagonal e veja se o seu bispo não cai em outra casa atacada.','O seu bispo está seguro. Nenhuma peça preta pode capturar ali.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'O peão preto em f5 ataca a sua torre. Com a sua torre, capture uma peça preta de modo que a sua torre fique segura.','e4e7','A torre pode subir até o cavalo.','A sua torre captura o cavalo em e7. Ali o peão preto não pode capturar a sua torre.') ]},
 {id:'schaak',title:'Reconhecer o xeque e sair dele',icon:'♚',intro:'Você está em xeque quando o seu rei é atacado. É preciso sair do xeque na hora. Dá para fugir com o rei, capturar o atacante ou colocar uma peça entre o atacante e o seu rei.',rule:'Está em xeque? Cuide para que o seu rei fique seguro depois do seu lance.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Qual peça preta dá xeque?','e7','Siga a linha reta a partir do seu rei.','A torre em e7 ataca o rei em e1.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Leve o seu rei para uma casa segura.',['e1d1','e1d2','e1f1','e1f2'],'Leve o rei para a esquerda ou para a direita.','O seu rei não está mais na linha da torre preta e está seguro.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Use o seu bispo para sair do xeque. A casa certa é e5.','c3e5','O bispo pode ficar entre a torre preta e o seu rei.','O bispo está entre a torre preta e o rei branco. O rei não está mais em xeque.') ]},
 {id:'mat',title:'Seu primeiro xeque-mate',icon:'♛',intro:'Xeque-mate quer dizer: o rei está em xeque e nenhum lance permitido tira o xeque. A partida acaba. No afogamento, o rei não está em xeque, mas o jogador não tem nenhum lance permitido. Aí é empate.',rule:'Xeque-mate: o rei não pode fugir, o atacante não pode ser capturado e o ataque não pode ser bloqueado.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Dê mate com a dama em g7.','g6g7','O rei branco protege a dama em g7. O rei preto ainda tem para onde ir?','Xeque-mate! O rei preto não pode ir para h7 nem g8 e não pode capturar a dama, porque o rei branco protege.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Dê mate com a torre em a8.','a1a8','O rei preto está preso atrás dos próprios peões. Leve a sua torre para a fileira de cima.','A sua torre dá xeque na fileira 8. O rei não pode escapar: g8 está atacada, e em g7 e h7 estão os próprios peões. Isso se chama mate do corredor.'), 
 quiz('Quando é xeque-mate?',['O rei está em xeque e nenhum lance resolve','O jogador não tem lance, mas não está em xeque','O rei está em xeque, mas ainda pode escapar'],0,'No mate, o rei está mesmo em xeque.','No xeque-mate, o rei está em xeque e não há mais solução. Se você não tem lance, mas não está em xeque, é afogamento.') ]},
 {id:'beginstelling',title:'Sua primeira partida',icon:'♞',intro:'Comece a partida jogando um peão para o meio do tabuleiro. Coloque cavalos e bispos em jogo e deixe o seu rei em segurança. Ainda não precisa decorar aberturas.',rule:'Antes de cada lance, veja se o seu rei ou alguma das suas peças corre perigo.',items:[
 move(START,'Avance duas casas um dos dois peões brancos do meio.',['e2e4','d2d4'],'Olhe os peões brancos em d2 e e2.','O seu peão ajuda a controlar o meio do tabuleiro e abre espaço para as outras peças.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Coloque o cavalo branco ao lado do seu rei, em f3.','g1f3','O cavalo pula os próprios peões.','O seu cavalo está em jogo e ataca o peão preto em e5.'),
 quiz('Qual é um bom hábito antes de cada lance?',['Tirar a dama o mais rápido possível','Ver se o meu rei ou outras peças estão atacados','Olhar só o próprio lance'],1,'O que o adversário pode fazer depois do seu lance?','Vendo o que o adversário pode capturar, você evita muitos erros.') ]},
 {id:'bijzonder',title:'Regras especiais',icon:'♔',intro:'Existem três lances especiais. Roque: o seu rei anda duas casas em direção à torre, e essa torre pula para o outro lado. Nenhum dos dois pode ter se mexido antes e não pode haver nada no meio. O seu rei não pode estar em xeque, passar por uma casa atacada nem parar em uma. Promoção: um peão na última fileira vira dama, torre, bispo ou cavalo. En passant: se um peão adversário avança duas casas no primeiro lance e para ao lado do seu peão, você pode capturar esse peão na diagonal, logo em seguida, como se fosse só uma casa.',rule:'Roque, promoção e en passant têm regras próprias.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Faça o roque pequeno: leve o rei branco duas casas para a direita.','e1g1','Clique em e1 e depois em g1. A torre vai sozinho para f1.','O rei termina seguro em g1 e a torre vai para f1. O caminho estava livre e nenhuma casa do caminho estava atacada.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Leve o peão branco até a última fileira e faça dele uma dama.','e7e8q','Leve o peão para e8. Neste exercício, ele vira dama sozinho.','O peão chega à última fileira e vira dama. Em uma partida de verdade você também pode escolher torre, bispo ou cavalo.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','As pretas acabaram de avançar o peão duas casas, de d7 para d5. Capture esse peão en passant com o seu peão branco.','e5d6','Leve o seu peão branco na diagonal para a casa vazia d6, como se o peão preto tivesse andado só uma casa.','O peão preto em d5 é capturado. En passant só vale no lance logo depois do avanço de duas casas.') ]},
 {id:'vork',title:'Um primeiro ataque duplo',icon:'♞',intro:'No ataque duplo, você ataca duas peças com um lance só. O cavalo é ótimo nisso. Se uma das peças for o rei, o adversário precisa sair do xeque primeiro.',rule:'Ataque duas peças ao mesmo tempo com um lance seguro.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Coloque o cavalo em d6 e ataque assim o rei preto e a torre.','e4d6','Veja quais duas peças pretas o seu cavalo ataca a partir de d6.','O seu cavalo ataca o rei em f7 e a torre em e8. As pretas precisam sair do xeque primeiro.'), 
 quiz('Por que o ataque duplo é tão bom?',['O adversário muitas vezes só consegue salvar um alvo','Você pode capturar duas peças de uma vez','Você pode capturar o rei'],0,'Cada jogador só pode fazer um lance.','O adversário muitas vezes só consegue salvar uma peça. Aí você pode capturar a outra.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Coloque o seu cavalo de modo que ataque ao mesmo tempo o rei preto e a torre.','b5c7','De c7, o cavalo alcança tanto a8 quanto e8.','O seu cavalo em c7 dá xeque no rei preto e também ataca a torre. Esse ataque duplo com um cavalo se chama garfo de cavalo.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'O ataque a descoberto',icon:'♝',intro:'Às vezes quem faz o trabalho de verdade não é a peça que você move, e sim a peça atrás dela. Você abre uma linha e ataca duas coisas de uma vez. Se a peça da frente ainda der xeque, o adversário não tem tempo de salvar a dama.',rule:'Procure uma peça que esteja na frente da sua torre, do seu bispo ou da sua dama. Ela pode sair dando xeque?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Ganhe a dama com um ataque a descoberto.',['d3h7'],'Seu bispo está na frente da sua torre. Qual lance de bispo dá xeque?','O bispo se sacrifica com xeque em h7. O rei precisa reagir, e enquanto isso a sua torre captura a dama em d6.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Sacrifique a dama! Esta posição aconteceu de verdade: Réti contra Tartakower, Viena 1910.',['d3d8'],'Atraia o rei para d8. Depois veja o que o seu bispo e a sua torre fazem juntos.','O rei precisa capturar. Depois o bispo sai com xeque duplo, e em dois lances é xeque-mate.'),
 quiz('Por que o xeque duplo é tão forte?',['Você pode fazer dois lances','Só um lance de rei ainda ajuda','Você sempre ganha a dama'],1,'Dá para capturar ou bloquear dois atacantes ao mesmo tempo?','Capturar ou bloquear só funciona contra um atacante. Contra dois ao mesmo tempo, é o rei que tem que sair.')]},
 {id:'spies',pro:true,title:'O espeto',icon:'♜',intro:'No espeto, você ataca uma peça importante e na mesma linha há outra peça atrás dela. A da frente precisa sair, e você captura a de trás. É uma cravada ao contrário.',rule:'O rei está na mesma linha que outra peça? Então dê xeque nessa linha.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Dê xeque e ganhe a dama.',['a1e1'],'O rei e a dama estão os dois na coluna e.','O rei precisa sair da linha, e a sua torre captura a dama em e8.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Ganhe a torre com o seu bispo.',['b1a2'],'Trace uma diagonal que passe pelo rei e chegue à torre. Onde ela começa?','De a2, o seu bispo dá xeque. Se o rei sair, a torre em g8 é sua.'),
 quiz('Qual é a diferença entre uma cravada e um espeto?',['No espeto, a peça mais importante está na frente','Só o cavalo faz espeto','Não há diferença'],0,'Veja quem está na frente.','Na cravada, a peça menos importante está na frente e não pode sair. No espeto, a mais importante está na frente e precisa sair.')]},
 {id:'lokken',pro:true,title:'Atração e desvio',icon:'♛',intro:'Às vezes você sacrifica uma peça para atrair uma peça adversária para uma casa ruim, ou para tirá-la de uma tarefa importante. O sacrifício custa pontos, mas o que vem depois vale muito mais.',rule:'Pergunte: em que casa eu queria que o rei ou a dama adversária estivesse?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Dê mate em dois. Você encara?',['c4g8'],'O rei está no canto. Só g8 ainda está livre. Feche essa casa!','A torre precisa capturar a dama em g8. Aí o rei fica preso, e o seu cavalo dá mate em f7. Isso se chama mate sufocado.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Ganhe a dama com um sacrifício de torre.',['h1h8'],'O rei protege a dama. Atraia-o para longe.','O rei precisa capturar em h8 e deixa a dama sozinha. Você a captura em f8, com xeque.'),
 quiz('Você oferece uma peça. Quando isso é um bom sacrifício?',['Quando fica bonito','Quando o adversário está distraído','Quando você já viu o que vem depois'],2,'Sacrifício não é aposta.','Calcule primeiro o que acontece se o sacrifício for aceito, e também se for recusado.')]},
 {id:'bewaker',pro:true,title:'Eliminar o defensor',icon:'♞',intro:'Uma peça bem protegida parece segura. Mas quem a protege? Capture esse defensor ou espante-o, e a peça de trás fica sozinha de repente.',rule:'Diante de cada peça protegida, pergunte: quem é o defensor, e dá para capturá-lo?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Ganhe uma peça capturando primeiro o defensor.',['b5c6'],'Seu cavalo quer capturar em d4. Quem protege essa casa?','O cavalo em c6 era o único defensor. As pretas não conseguem recapturar e salvar o bispo ao mesmo tempo.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','Dê mate em dois: quem vigia h7?',['d5f6'],'Sua dama e seu bispo olham os dois para h7. Um único cavalo segura tudo.','Você captura o defensor em f6. Seja como for a recaptura, a sua dama dá mate em h7.'),
 quiz('Uma peça está atacada uma vez e protegida uma vez. Como você a ganha?',['Capturando logo','Com mais um atacante, ou tirando o defensor','Esperando ela sair'],1,'Conte os atacantes e os defensores.','Você só ganha a peça quando há mais atacantes que defensores.')]},
 {id:'tussen',pro:true,title:'O lance intermediário',icon:'♞',intro:'O adversário captura algo e espera que você recapture logo. Mas precisa mesmo? Às vezes existe antes um lance mais forte: xeque, mate ou uma ameaça ainda maior. Depois você recaptura do mesmo jeito.',rule:'Antes de recapturar: existe algum xeque para dar primeiro?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','As pretas acabaram de capturar a sua dama. Não recapture, dê mate em dois!',['c4f7'],'Três peças leves estão prontas em volta do rei. Comece com um xeque em f7.','O rei só pode ir para e7, e aí o cavalo dá mate em d5. É o famoso mate de Légal.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','As damas acabaram de ser trocadas e você pode recapturar. Mas há algo melhor antes.',['d5e7'],'Qual peça pode capturar dando xeque?','Seu cavalo captura primeiro o bispo em e7 com xeque. Depois você captura com calma a dama em d1. Uma peça inteira de lucro!'),
 quiz('Por que o lance intermediário costuma funcionar com xeque?',['Porque ao xeque o adversário precisa responder','Porque o xeque vale pontos extras','Porque senão o lance é proibido'],0,'O que o adversário precisa fazer quando está em xeque?','Em xeque, o adversário não tem tempo para a própria ameaça. Assim você não perde nada.')]},
 {id:'rij',pro:true,title:'A última fileira fraca',icon:'♜',intro:'Depois do roque, o rei costuma ficar atrás de três peões. Seguro, mas também trancado! Se uma torre ou dama chega à última fileira, é mate. Tudo depende da pergunta: quem vigia essa fileira?',rule:'Abra a tempo uma janelinha para o seu rei, por exemplo com o peão da coluna h.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Dê mate em dois, com um sacrifício de dama.',['b2b8'],'Quem vigia b8? E quem olha para lá a partir de b1?','A torre precisa capturar em b8, e a sua torre recaptura com mate.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','De novo mate em dois. Encara mais uma?',['e2e8'],'A dama preta precisa vigiar a última fileira sozinha.','Sua dama se sacrifica em e8. Depois da captura chega a sua torre, e o rei não tem janelinha.'),
 quiz('Como evitar o mate na última fileira?',['Levando o rei para o centro','Trocando todas as torres, custe o que custar','Avançando uma casa um peão na frente do rei'],2,'O rei precisa de uma saída.','Essa janelinha custa um lance e depois salva a partida inteira. Faça quando não houver nada urgente.')]},
 {id:'aanval',pro:true,title:'O ataque ao rei',icon:'♝',intro:'O melhor ataque não vem com uma peça, e sim com três ou quatro. Primeiro leve as peças para perto do rei. Só depois derrube o muro de peões, às vezes com um sacrifício.',rule:'Conte os atacantes e os defensores em volta do rei. Você tem mais? Então pode ousar.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','O presente de grego: sacrifique o bispo.',['d3h7'],'Seu cavalo já pode ir para g5 e a sua dama para h5. Como atrair o rei para fora?','Depois da captura em h7 vem um xeque de cavalo em g5. Aí a sua dama chega, e o rei não tem mais muro.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','O rei voltou para g8. Chame a dama!',['d1h5','d1d3'],'De qual casa a sua dama ameaça mate em h7?','Agora a ameaça é mate em h7, e as pretas precisam entregar muito material para segurar.'),
 quiz('Quando o presente de grego costuma ser forte?',['Sempre que o rei fez o roque','Quando meu cavalo e minha dama podem chegar rápido','Quando estou perdendo'],1,'Um bispo sozinho não dá mate.','Sem ajuda, você só deu um bispo de presente. Calcule antes: cavalo para g5, dama para h5, e depois?')]},
 {id:'eind',pro:true,title:'Final: rei e peão',icon:'♚',intro:'Quando quase tudo saiu do tabuleiro, o rei vira lutador. Coloque-o na frente do peão, bem de frente para o outro rei, com uma casa no meio. Se for a vez do adversário, ele precisa ceder. Isso se chama oposição.',rule:'Primeiro o rei, depois o peão.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Só um lance ganha. Qual?',['d2e3'],'Coloque o seu rei bem de frente para o rei preto.','Em e3 você tem a oposição. As pretas precisam ceder, e o seu rei avança.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Três contra três, e nenhum rei chega a tempo. Abra caminho!',['b5b6'],'Sacrifique primeiro o peão do meio.','Não importa com qual peão as pretas capturem, um caminho se abre. Um dos seus peões vira dama.'),
 quiz('Onde fica a torre em um final com peão passado?',['Atrás do peão passado','Na frente do peão passado','Ao lado do rei'],0,'Quanto mais o peão avança, mais espaço a torre ganha. De que lado?','Atrás do peão, a torre o empurra e ganha cada vez mais espaço. Na frente, só atrapalha.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','Blub! Que piso bonito. Onde posso pousar meu disco voador?','Cada quadradinho tem nome, Blub: uma letra e um número. Quem sabe o nome sempre acha onde pousar.'],
 toren:['bliep','Bipe. Pergunta: a torre pode cortar caminho na esquina?','Não, Bipe. A torre anda como um trem: reto ou para o lado. Fazer a curva custa outro lance.'],
 loper:['vonk','GRRR! Por que esse bispo não pode ir RETO e pronto?','Porque a força dele é a diagonal, Faísca. E sabe o que é engraçado? Ele passa a vida inteira sem pisar na outra cor.'],
 dame:['kosma','Suspeitamos que a dama pode tudo. É quase rainha, afinal.','Quase tudo, Majestade. Reto e na diagonal, até onde quiser. Só pular é que não dá.'],
 paard:['kwak','Croooac! Até que enfim uma peça que pula! Ela pula longe?','Sempre a mesma distância, Coaxo: duas casas reto e uma para o lado. Está vendo a letra L?'],
 koning:['piep','Por que o rei só dá um passinho? Ele também tem um pouco de medo?','É só cuidado, Fiapo. Se ele for pego, o jogo acaba. Por isso ele olha bem onde pisa.'],
 pion:['blub','Tão pequeno! Um peão serve para alguma coisa, blub?','peão pequeno, sonho grande, Blub. Se chegar do outro lado, pode virar dama.'],
 materiaal:['bliep','Cálculo: três peões são mais bonitos que uma torre. Correto?','Conte os pontos, Bipe: três peões são 3 pontos, uma torre são 5. Você não era bom de conta?'],
 dreiging:['piep','Como eu sei se vem alguma coisa assustadora?','Boa pergunta, Fiapo. Depois de cada lance do outro, olhe: qual peça minha ele pode capturar agora?'],
 veilig:['vonk','Eu capturo SEMPRE! TUDO! Isso é esperto, né?','Só se ninguém recapturar, Faísca. Primeiro olha, depois morde.'],
 verdedigen:['piep','Quando atacam o meu cavalo, eu quero é sair correndo. Pode?','Claro, Fiapo. Fugir pode. Mas dá também para capturar o atacante ou colocar algo no meio.'],
 schaak:['oehoe','Uma pergunta clássica, colega: de quantas formas se escapa de um xeque?','Três, professor: fugir, capturar ou bloquear. Quarta não tem, e olha que eu já procurei.'],
 mat:['kosma','Queremos o rei do outro. Podemos capturá-lo?','Não precisa, Majestade. Se ele não tem mais para onde ir, a partida já é sua. Isso é o xeque-mate.'],
 beginstelling:['oehoe','Meus alunos gostam de começar pelo peão da beirada. O que o colega recomenda?','O centro, professor. E depois cavalos e bispos. Exército que dorme não ganha partida.'],
 bijzonder:['blub','Blub?! O rei e a torre jogam ao mesmo tempo? Isso não é roubar?','Pode, sim, Blub. Uma vez por partida, e só com o caminho livre e seguro. É o roque.'],
 vork:['kwak','Croac! O meu cavalo pode atacar dois petiscos de uma vez?','Pode, Coaxo. E o outro só consegue salvar um. Por isso se chama garfo!'],
 aftrek:['fabiaan','Primeiro você olha a minha mão esquerda… e aí some a sua dama! Como se chama esse truque no xadrez?','Ataque a descoberto, Pirulito. Todo mundo olha a peça que se mexe, e a de trás dá o bote.'],
 spies:['joris','Lá em casa, no domingo, tudo vai para o espeto. Dá para fazer isso com peça de xadrez também?','Dá, sim. Duas peças na mesma linha, e a sua torre é o espeto. A da frente corre, a de trás é sua.'],
 lokken:['isabeau','Três príncipes vieram até a minha torre. Deixei um bolo na escada. Adivinhe onde eles pararam?','Bem onde a princesa queria. Isso é atração. No tabuleiro, o bolo se chama sacrifício.'],
 bewaker:['machteld','Andam dizendo que aquele bispo só está seguro porque o cavalo toma conta dele. É verdade?','Verdade pura, Dona Candinha. Mande o cavalo embora, e o bispo fica sem ninguém.'],
 tussen:['zwart','Alguém me captura. Eu não recapturo. Ainda não.','Muito sábio, colega das sombras. Primeiro o lance que ninguém espera, depois a conta.'],
 rij:['roderik','Meu portão tem três homens na frente! O que pode dar errado?','A porta dos fundos, Capitão. Se não tem ninguém lá, o inimigo entra sem bater.'],
 aanval:['kosma','Desejamos invadir um palácio. Quantas naves mandamos?','Uma é pouco, Majestade. Três é um ataque. Primeiro reunir, depois derrubar o muro.'],
 eind:['anselmus','Quase não sobrou nada no tabuleiro. Vamos comer um queijinho?','É agora que começa, Frei. O rei calça as botas e vai ele mesmo para a frente.']
};
const huntTexts={
 toren:['Caça às estrelas com a torre','Pegue todas as estrelas. Dá para fazer em poucos lances?'],loper:['Caça às estrelas na diagonal','Pegue todas as estrelas com o seu bispo. Às vezes o desvio é o caminho mais curto.'],
 dame:['Caça às estrelas real','Pegue todas as estrelas com a sua dama. Qual você pega primeiro?'],paard:['Pulando até as estrelas','Pegue todas as estrelas com o seu cavalo. Conte o pulo em L toda vez.'],
 koning:['Passando pelos guardas','Ande com o seu rei até a estrela. Fique longe das casas atacadas!'],pion:['Até o outro lado','Coma todas as peças pretas com o seu peão. Só vale capturar na diagonal, para a frente.'],
 materiaal:['Comer tudo','Capture todas as peças pretas com o menor número de lances.'],dreiging:['Passe escondido pelos guardas','Pegue as estrelas, mas nunca pare em uma casa atacada.'],
 veilig:['Primeiro olha, depois morde','Capture tudo. Atenção: algumas peças estão protegidas. Qual você captura primeiro?'],verdedigen:['O cavalo escapa','Leve o seu cavalo até as estrelas, passando pelos guardas.'],
 schaak:['O rei em fuga','Ande com o seu rei até a estrela sem nunca ficar em xeque.'],vork:['cavalo faminto','Capture todas as peças pretas com o seu cavalo. Escolha bem os seus pulos.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Ajude o Blub a pousar',prompt:'Toque na casa onde o disco voador do Blub deve pousar.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Mestre do mate','Dê xeque-mate em um lance, quatro vezes.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'O peão em h3 protege uma casa bem ao lado do rei.','A dama dá mate, protegido pelo peão em h3.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'A dama vigia a coluna b. Qual peça pode dar xeque na coluna a?','A torre dá xeque e a dama tira todas as casas de fuga.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Procure um xeque com o seu bispo.','O bispo dá xeque e o rei não tem mais para onde ir.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'O seu cavalo pula por cima de tudo. De onde ele ataca o rei?','O cavalo dá mate: todas as casas de fuga estão ocupadas ou vigiadas.']]],
 beginstelling:['Monte o seu exército','Jogue os quatro primeiros lances de uma boa partida. As pretas respondem toda vez.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Avance duas casas o peão que está na frente do seu rei.','Você ocupa o centro e abre espaço para o seu bispo e a sua dama.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'Qual cavalo pode atacar o peão em e5?','O seu cavalo entra em jogo e já ataca alguma coisa.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Agora o seu bispo. Escolha uma casa ativa, na fileira 4 ou 5.','O seu bispo está ativo, e o seu rei já pode fazer o roque.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Leve o seu rei para a segurança: duas casas para a direita.','O seu rei está seguro e a sua torre entrou em jogo. Assim começa uma partida forte!']]],
 bijzonder:['Truques de cavaleiro','Faça quatro lances especiais.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Faça o roque para o outro lado: o rei anda duas casas para a esquerda.','Este é o roque grande: a torre vai para d1, ao lado do rei.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'Um peão também pode chegar ao outro lado capturando.','Você captura o cavalo e ainda ganha uma nova dama.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'As pretas acabaram de jogar de h7 para h5. Capture esse peão como se estivesse em h6.','En passant: só vale logo depois do avanço de duas casas.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Agora você joga de pretas. O rei preto também pode fazer o roque.','Roque pequeno das pretas: o rei para g8, a torre para f8.']]],
 aftrek:['Abra a cortina','Ganhe três vezes com um ataque a descoberto.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'Qual lance de cavalo dá xeque e abre a linha da sua torre?','O cavalo dá xeque em g6. Se as pretas o capturarem, a sua torre captura a dama em e7.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Procure a casa de onde o seu cavalo ataca o rei em h7.','Xeque em f6, e a sua torre olha direto para a dama em d7.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'Esta é a partida de Réti, um lance depois. Qual lance de bispo dá xeque duplo e não deixa saída?','Xeque duplo! Se o rei for para c7, o seu bispo dá mate em d8. Se for para e8, quem resolve é a torre.']]],
 spies:['Na churrasqueira','Três posições, três vezes olhar em linha reta.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Seu peão está pronto para virar dama, mas a sua torre está no caminho. Deixe as pretas capturarem o peão!','Se as pretas capturarem o peão em a7, você dá xeque em h7 e ganha a torre. Se não capturarem, você faz uma dama.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'O rei e a torre estão lado a lado na fileira de cima.','Xeque em b8. O rei sai para o lado e você captura a torre em h8.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Seu bispo procura a diagonal longa.','Xeque em b2. Atrás do rei está a dama em g7, e ela já vai ser sua.']]],
 lokken:['Vem cá, vem','Atraia duas vezes. Em uma delas você joga de pretas.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Ofereça a sua torre na fileira de cima. Para onde a dama terá que ir, e o que o seu cavalo faz depois?','A dama captura em c8, e o seu cavalo em e7 dá xeque no rei e ataca a dama.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'Lembra do mate sufocado? Agora de pretas.','A torre precisa capturar em g1, e o seu cavalo dá mate em f2.']]],
 bewaker:['Sem guarda-costas','Elimine o defensor duas vezes. Você joga de pretas.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'O bispo em d5 está protegido por uma peça só.','Sem o cavalo em c3, o bispo em d5 fica sem proteção. As brancas só conseguem fazer uma coisa por vez.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'Sua dama em h5 e seu bispo em d6 querem chegar a h2.','O defensor em f3 se foi. Sua dama dá mate em h2.']]],
 tussen:['Peraí, antes isto aqui','Dois lances intermediários. Em um deles você joga de pretas.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'O mate de Légal, último lance. O cavalo em c3 termina o serviço.','Mate em d5, enquanto o bispo preto ainda está todo orgulhoso em d1, na casa da sua dama.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'As brancas acabaram de capturar a sua dama em d8. Seu cavalo pode fazer outra coisa antes?','Seu cavalo captura o bispo em e2 com xeque. A dama em d8 não vai fugir.']]],
 rij:['Toc, toc!','Ganhe duas vezes graças à última fileira.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'A dama adversária em c4 parece protegida pela torre em c8. Mas essa torre pode mesmo sair dali?','Se a torre recapturar em c4, a sua dama dá mate em b8.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'Sua dama está atacada na coluna c. Calcule a troca inteira!','Você dá a dama por duas torres, e depois ainda ameaça mate em c8. As pretas ficam devendo.']]],
 aanval:['O golpe final','Três mates famosos. Pode sacrificar.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Seu cavalo fecha g8 e g6. Como abrir a coluna h para a sua torre?','O rei captura em h7, a sua torre vai para h4: mate. É o mate de Anastácia.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, Paris 1858, jogada em um camarote da ópera. Sacrifique a dama!','O cavalo precisa capturar em b8, e a sua torre dá mate em d8. Talvez a partida mais famosa de todas.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Sua dama e seu cavalo miram a mesma casa.','Mate em h7. O cavalo protege a dama, então o rei não pode fazer nada.']]],
 eind:['Cada passo conta','Quatro finais, cada um com um único lance bom.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Procure a oposição.','Em e4 você fica bem de frente para o rei preto em e6. Ele precisa ceder.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Esqueça o peão um instante. Qual lance de rei segura o rei preto?','Seu rei está na frente do peão, e o rei preto não consegue passar.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'De novo um único lance bom. O peão ainda não pode correr.','Em d3 você toma a oposição diante do rei em d5.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'Uma maravilha de Réti, de 1921. Seu peão parece perdido e o adversário, impossível de alcançar. Mesmo assim é empate!','Seu rei anda na diagonal e se aproxima dos dois peões ao mesmo tempo. Um dos dois objetivos ele sempre alcança.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Estou começando do zero',desc:'Vou aprender o tabuleiro, as peças e as regras.',start:0,tag:'Começar do zero',icon:'♟'},
 {title:'Sei como as peças andam',desc:'Vou treinar capturar e proteger peças.',start:7,tag:'Aprenda a jogar com segurança',icon:'♜'},
 {title:'Já quero um pouco mais',desc:'Vou treinar xeque, xeque-mate, primeiros lances e ataques duplos.',start:11,tag:'Tática simples',icon:'♞'}
];
export const beginnerPaths=paths;
const DT={o:'a',um:'uma',do:'da',no:'na',ao:'à',pelo:'pela',seu:'sua',meu:'minha',nosso:'nossa',este:'esta',esse:'essa',aquele:'aquela',nenhum:'nenhuma',num:'numa',outro:'outra',novo:'nova','próprio':'própria',segundo:'segunda',pequeno:'pequena',humilde:'humilde',fiel:'fiel',querido:'querida',melhor:'melhor'},DA={branco:'branca',preto:'preta','adversário':'adversária',atacado:'atacada',protegido:'protegida',cravado:'cravada',seguro:'segura',exposto:'exposta',capturado:'capturada',perdido:'perdida',ativo:'ativa',quietinho:'quietinha',encontrado:'encontrada',inteiro:'inteira',parado:'parada'},hf=(w,x)=>w===w.toUpperCase()&&w.length>1?x.toUpperCase():w[0]===w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x,esFix=t=>String(t)
.replace(/(^|[^\wÀ-ÿ])((?:(?:o|um|do|no|ao|pelo|seu|meu|nosso|este|esse|aquele|nenhum|num|outro|(?<!de )novo|próprio|segundo|pequeno|humilde|fiel|querido|melhor) ){1,3})(?=(?:torre|dama)(?![\wÀ-ÿ]))/gi,(m,p,d)=>p+d.trim().split(' ').map(w=>hf(w,DT[w.toLowerCase()])).join(' ')+' ')
.replace(/((?:torre|dama)) (branco|preto|adversário|atacado|protegido|cravado|seguro|capturado|perdido|encontrado)(?![\wÀ-ÿ])/gi,(m,a,b)=>a+' '+DA[b.toLowerCase()])
.replace(/((?:torre|dama)(?: branca| preta| adversária)?(?: em [a-h][1-8])? (?:não )?(?:está|estava|fica|fique|ficou|foi|continua|continue|é|ser|pode ser|possa ser|termina)(?: mais| bem| muito| meio)? )(atacado|protegido|seguro|exposto|capturado|perdido|ativo|cravado|parado)(?![\wÀ-ÿ])/gi,(m,a,b)=>a+DA[b.toLowerCase()])
.replace(/((?:torre|dama) não encontrad)o/gi,'$1a')
.replace(/([a-zà-ÿ,;:] )(As) (?=brancas|pretas)/g,'$1as ').replace(/ de as /g,' das ').replace(/ de o /g,' do ').replace(/ em o /g,' no ');
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'rei',Q:'dama',R:'torre',B:'bispo',N:'cavalo',P:'peão'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'Funciona assim':j===0?'Isso aí!':['Muito bem!','Que achado!','Exatamente!','Certinho!'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'Blub! Procuro a casa '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='Essa peça não pode ir para lá.';game.mood='denk';render(false);return}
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
  oops:{joris:'Vixe. Isso não cheira bem.',anselmus:'Está perdoado.',fabiaan:'Errou! Mas foi engraçado.',machteld:'Eu não vi nada.',roderik:'Bah! De novo!',isabeau:'Quase. O príncipe número dois também fez isso.',zwart:'Não.',blub:'Blub? Quase.',piep:'Ai… foi por pouco.',kwak:'Quá, pulei errado!',bliep:'Bipe. Outro lance necessário.',vonk:'Grr! De novo!',oehoe:'Quase, prezado aluno.',kosma:'Não. Tente com mais realeza.'},
  start:{joris:'Simbora, uai!',anselmus:'Com calma, com calma.',fabiaan:'Senhoras e senhores, atenção!',machteld:'Estou olhando. Todo mundo está olhando.',roderik:'AO ATAQUE!',isabeau:'Pense primeiro. Ajuda.',zwart:'Comece. Os urubus observam.',blub:'Blub, pode acelerar!',piep:'Com carinho, tá?',kwak:'Pula pula, preparar, já!',bliep:'Bipe. Jogo carregado.',vonk:'ATACAR!',oehoe:'Primeiro olhar, prezado aluno.',kosma:'Surpreenda-nos, terráqueo.'},
  good:{joris:'Acertou! Isso vale uma maçã.',anselmus:'Aleluia. Baixinho.',fabiaan:'Tcharã!',machteld:'Vou espalhar isso.',roderik:'É ASSIM QUE SE FAZ!',isabeau:'Sensato.',zwart:'Bom.',blub:'Blub, peguei!',piep:'Iiip, que legal!',kwak:'Croac! Delícia!',bliep:'Bipe. Alvo atingido.',vonk:'HA! Mais uma!',oehoe:'Muito bom.',kosma:'Nada mau.'},
  caught:{blub:'Ai blub, me viram!',piep:'Iiiip! Ele viu você!',kwak:'Quá! Volta, volta!',bliep:'Alarme. Casa vigiada.',vonk:'AI! Isso queima!',oehoe:'Ora, um guarda.',kosma:'Nã-nã. Área vigiada.'},
  win:{joris:'Vou correndo contar lá no curral!',anselmus:'Um pequeno milagre. E foi você quem fez.',fabiaan:'Aplausos de pé!',machteld:'Até a hora do jantar todo mundo já sabe.',roderik:'VITÓRIA!',isabeau:'Finalmente alguém que pensa.',zwart:'Você tem o meu respeito. E uma rosa.',blub:'Blub blub, oba!',piep:'Iiip, eba!',kwak:'Croooac! Cambalhota!',bliep:'Bipe! Confete!',vonk:'ROAAAR! É ISSO!',oehoe:'Excelente trabalho!',kosma:'Nós aplaudimos. Baixinho.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Ops, essa é '+sq(i)+'. Eu procuro '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'O Blub pousou. As cinco casas encontradas!':'Cinco acertos sem nenhum erro. Você daria um ótimo controlador de voo!';render(false);party();return}
  game.say='Pousou! Agora para '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Para lá não dá: o seu '+pieceNames[game.s.b[from]]+' não anda assim. As bolinhas mostram aonde você pode ir.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+' você pode ser capturado. Qual peça preta vigia essa casa?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='Daqui não dá mais. Pode recomeçar esta rodada sem problema.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='Olhe a casa marcada.'}else game.note='Recomece esta rodada e vai dar certo.';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'branco ':'preto ')+pieceNames[p.toUpperCase()]:star?' estrela':'');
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
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'branco ':'preto ')+pieceNames[p.toUpperCase()]:' vazia'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'Você joga de brancas.':'Você joga de pretas.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' de 3 coroas">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Jogo'+(hunt?' · rodada '+(game.round+1)+' de '+q.rounds:' · '+game.at+' de '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'lance':'lances')+' · dá para fazer em <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'Jogo completo!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Suas coroas por rodada:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>Rodada vencida!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'Mais curto não dá!':game.crowns[game.round]?'Será que dá também em '+game.par+' lances?':'Agora tente você.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Pronto ›':'Próxima lição ›')+'</button><button id="bretry" class="secondary">Jogar de novo</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Próxima rodada ›</button>'+(ser?'':'<button id="hagain" class="secondary">De novo</button>')
     :hunt?'<button id="hhint" class="secondary">Me dê uma dica</button>'+(ser?'':'<button id="hagain" class="secondary">De novo</button>')+'<button id="hshow" class="ghost">Me mostre como</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Resolvido':q.kind==='move'?(position.c==='w'?'As brancas jogam':'As pretas jogam'):'Olhe o tabuleiro')+'</strong><span>Brancas embaixo</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'branco ':'preto ')+pieceNames[p.toUpperCase()]:' vazia');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Toque primeiro na sua peça e depois na casa de destino.':q.kind==='tap'?'Toque na casa pedida.':'Leia a posição e escolha uma resposta.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','Quase!','Olhe o tabuleiro de novo. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Escolha primeiro uma peça sua','Toque na peça que você quer mover.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Esse lance não é permitido.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Esse lance é permitido, mas não é a solução.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Tente mais uma vez',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','Dica',q.hint+(q.kind==='move'&&hint===2?' A casa de destino está marcada.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Treinar juntos':'É a sua vez',body:j===0?'Leia a explicação e siga as casas marcadas.':'Escolha a sua resposta ou jogue um lance.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ Meu caminho':'‹ Todas as lições para iniciantes')+'</button><span>'+(range?range.list.length>1?'Parte '+(range.at+1)+' de '+range.list.length:'Lição':'Lição '+(l+1)+' de '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Exemplo':isGame(lesson.items[i])?'♛ Jogo':'Exercício '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="O Pedro de armadura"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Esconder a explicação':'Ver a explicação')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Lembre-se:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Ler em voz alta</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Exemplo guiado':'Exercício '+j+' de '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Seguir no meu caminho ›':j+1===lesson.items.length?(l+1===lessons.length?'Para a visão geral':'Próxima lição ›'):'Próximo exercício ›')+'</button><button id="bretry" class="secondary">Fazer de novo</button>':'<button id="bhint" class="secondary">Me dê uma dica</button><button id="bsolution" class="ghost">Mostrar a solução</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Resolvido com ajuda.':'Resolvido sem ajuda.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Esconder a explicação':'Ver a explicação';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">Cantinho dos jogos</h2><span>♛ '+won+' de '+max+' coroas</span></div><p class="games-intro">Quanto menos lances ou erros, mais coroas.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ jogado':'ainda não jogado')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

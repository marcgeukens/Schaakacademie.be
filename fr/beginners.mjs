// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-fr.json aan.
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
 {id:'bord',title:'L’échiquier et les pièces',icon:'♟',intro:'Un échiquier compte 64 cases. Les Blancs commencent toujours. Les lettres de a à h et les chiffres de 1 à 8 indiquent où se trouve chaque pièce. La case en bas à droite est claire.',rule:'Une case a une lettre et un chiffre. La dame blanche commence sur une case claire, la dame noire sur une case foncée.',items:[
 tap(START,'Clique ou appuie sur le roi blanc en e1.','e1','Le roi blanc est sur la rangée du bas, à côté de la dame.','Le roi blanc commence en e1.'),
 tap(START,'Clique ou appuie sur la dame blanche.','d1','Cherche la dame à côté du roi, sur une case claire.','La dame blanche commence en d1, une case claire. La dame noire commence en d8, une case foncée.'),
 quiz('Qui joue le premier coup ?',['Blancs','Noirs','Le plus jeune joueur'],0,'Pense à la règle : qui commence ?','Les Blancs commencent toujours. Ensuite, chacun joue à son tour.') ]},
 {id:'toren',title:'La tour',icon:'♜',intro:'La tour se déplace tout droit : en avant, en arrière, à gauche ou à droite. Elle va aussi loin qu’elle veut, tant qu’aucune pièce ne lui barre la route.',rule:'La tour va tout droit, jamais en diagonale.',items:[
 move(mini({d4:'R'}),'Amène la tour blanche de d4 à d7.','d4d7','Reste sur les cases de la lettre d.','La tour avance de trois cases tout droit.'),
 move(mini({b3:'R'}),'Amène la tour en g3.','b3g3','Va vers la droite sur la même rangée.','La tour peut aller sur le côté tant que la voie est libre.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Prends le pion noir avec ta tour.','d4g4','Au-dessus de la tour, un pion blanc bloque le passage. Regarde à droite.','La tour prend le pion noir en g4. Elle ne peut pas sauter par-dessus le pion blanc.') ]},
 {id:'loper',title:'Le fou',icon:'♝',intro:'Le fou se déplace en biais. Une telle ligne sur l’échiquier s’appelle une diagonale. Un fou va aussi loin qu’il veut, tant que la voie est libre.',rule:'Un fou reste toujours sur des cases de la même couleur.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Amène le fou en f6.','d4f6','Avance de deux cases en diagonale, vers le haut à droite.','Le fou suit une diagonale bien droite de d4 à f6.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Amène le fou en e5.','b2e5','Suis la ligne c3, d4 et e5.','Le fou reste sur la même couleur.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Prends le pion noir avec le fou.','c3e5','Regarde en diagonale depuis ton fou. La voie vers le pion noir est-elle libre ?','Le fou prend le pion en e5. Il ne peut pas sauter par-dessus le pion blanc en b4.') ]},
 {id:'dame',title:'La dame',icon:'♛',intro:'La dame se déplace comme une tour et comme un fou : tout droit ou en diagonale. Elle va aussi loin qu’elle veut, mais ne saute par-dessus personne.',rule:'Tout droit ou en diagonale ; la voie doit être libre.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Déplace la dame en f6.','c3f6','La dame peut aller en diagonale, comme le fou.','La dame avance de trois cases en diagonale.'),
 move(mini({d3:'Q'}),'Déplace la dame en d7.','d3d7','La dame peut aller tout droit, comme la tour.','La dame peut aussi monter tout droit.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Prends le cavalier noir.','c4f4','Regarde à droite sur la même rangée.','La dame prend le cavalier en f4 sans sauter par-dessus une pièce.') ]},
 {id:'paard',title:'Le cavalier',icon:'♞',intro:'Le cavalier saute en L : deux cases tout droit, puis une sur le côté. C’est la seule pièce qui peut sauter par-dessus les autres.',rule:'Deux cases tout droit, une sur le côté. Le cavalier arrive toujours sur une case de l’autre couleur.',items:[
 move(mini({d4:'N'}),'Saute de d4 à f5.','d4f5','Deux vers la droite et une vers le haut.','Voilà un saut en L : deux cases plus une.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Saute avec le cavalier blanc en f3.','g1f3','Deux vers le haut et une vers la gauche.','Le cavalier peut sauter par-dessus les pions.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Prends la tour noire avec ton cavalier.','d4f5','Compte deux cases vers la droite et une vers le haut.','Le cavalier prend la tour noire en f5. Il peut sauter par-dessus les autres pièces.') ]},
 {id:'koning',title:'Le roi',icon:'♚',intro:'Le roi avance d’une seule case, tout droit ou en diagonale. Il ne va jamais sur une case attaquée. C’est pour cela que deux rois ne peuvent jamais se toucher.',rule:'Une case par coup, et seulement vers une case sûre.',items:[
 move(P({e3:'K',h8:'k'}),'Va en e4 avec le roi.','e3e4','Une case tout droit vers le haut.','e4 est libre et n’est pas attaquée.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Va en d4 avec le roi.','e3d4','La tour noire attaque les cases de la colonne f. Cherche une autre case.','En d4, le roi est en sécurité. La tour noire attaque f3 et f4.'),
 quiz('Les deux rois peuvent-ils être côte à côte ?',['Oui','Non'],1,'Un roi attaque toutes les cases qui l’entourent.','Non : chaque roi attaquerait l’autre roi.') ]},
 {id:'pion',title:'Le pion',icon:'♟',intro:'Un pion blanc avance vers la rangée 8, un noir vers la rangée 1. Un pion avance d’une case libre. À son premier coup, il peut aussi avancer de deux cases, si les deux sont libres. Un pion prend en avançant d’une case en diagonale.',rule:'Il avance tout droit, il prend en diagonale. Il ne recule jamais.',items:[
 move(mini({e2:'P'}),'Avance le pion blanc de deux cases.','e2e4','Le pion blanc est encore sur sa case de départ. Son premier coup peut être de deux cases.','e2-e4 est permis, car e3 et e4 sont libres.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Prends le cavalier noir avec le pion.','d4e5','Un pion prend en diagonale, pas tout droit.','Le pion prend en e5. Le pion noir en d5 bloque la route tout droit.'),
 move(mini({d7:'p'},'b'),'Avance le pion noir de deux cases.','d7d5','Un pion noir avance vers la rangée 1.','À son premier coup, le pion noir peut aller de d7 à d5, car d6 et d5 sont libres.') ]},
 {id:'materiaal',title:'Prendre et compter',icon:'♜',intro:'Prendre une pièce, c’est mettre la tienne sur sa case et la retirer de l’échiquier. Pour comparer les pièces, on compte en points : pion 1, cavalier 3, fou 3, tour 5 et dame 9. Le roi adverse, lui, ne se prend jamais.',rule:'Avant de prendre, vérifie que ta pièce sera en sécurité.',items:[
 move(mini({b3:'R',b6:'n'}),'Prends le cavalier noir avec ta tour.','b3b6','La tour monte tout droit.','Tu gagnes un cavalier de 3 points. Les Noirs ne peuvent pas reprendre ta tour tout de suite.'),
 quiz('Quelle pièce vaut le plus ?',['Un cavalier','Une tour','Un pion'],1,'Pense aux points de chaque pièce.','Une tour vaut 5 points, un cavalier 3 et un pion 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Prends la pièce qui vaut le plus de points, sans que ta dame puisse être reprise tout de suite.',['d4g4'],'Compare les points de la tour noire et du pion noir.','Ta dame prend la tour en g4 et ne peut pas être reprise tout de suite. Tu gagnes 5 points.') ]},
 {id:'dreiging',title:'Attaquée et protégée',icon:'♝',intro:'Une pièce est attaquée quand une pièce adverse peut la prendre. Une pièce est protégée quand une des tiennes peut reprendre. Avant chaque coup, regarde quelles pièces sont en danger.',rule:'Laquelle de mes pièces mon adversaire peut-il prendre ?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Quelle pièce noire est attaquée par la tour blanche ?','d7','Regarde tout droit vers le haut depuis la tour blanche.','La tour blanche attaque le cavalier noir en d7.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Quelle pièce blanche est attaquée par la tour noire ?','d2','Depuis la tour noire, regarde tout droit vers le bas.','Le cavalier en d2 est attaqué.'),
 quiz('Les Blancs veulent prendre le pion noir en e5 avec la tour. Quelle pièce noire peut alors reprendre ?',['Le fou noir','Aucune pièce','Le roi noir'],0,'Regarde quelle pièce noire peut aller en e5 en diagonale.','Le fou noir protège le pion en e5. Si les Blancs prennent ce pion, le fou peut reprendre la tour.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Gagner des pièces sans risque',icon:'♜',intro:'Parfois, tu peux prendre une pièce adverse sans rien perdre. Vérifie toujours que ta pièce est en sécurité après la prise.',rule:'Peux-tu prendre sans que ton adversaire reprenne tout de suite ?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Prends le cavalier noir sans perdre ta tour.','d4d6','Le cavalier en d6 n’est pas protégé. La pièce en g4, si : le pion en h5 peut y reprendre.','Ta tour prend le cavalier en d6 sans danger. Si tu prends en g4 à la place, le pion en h5 peut reprendre.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Prends la tour noire sans perdre ton fou.','c3f6','Regarde en diagonale vers le haut depuis ton fou.','Tu gagnes une tour de 5 points et ton fou reste en sécurité.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Avec ton cavalier, prends la pièce qui vaut le plus. Ton cavalier doit rester en sécurité.','c4e5','Compare les points des pièces noires que ton cavalier peut prendre.','Tu gagnes la dame noire, 9 points, sans perdre ton cavalier.') ]},
 {id:'verdedigen',title:'Sauver une pièce en danger',icon:'♞',intro:'Quand ton adversaire peut prendre une de tes pièces, tu peux souvent la sauver. Va sur une case sûre, prends l’attaquant ou mets une pièce entre les deux.',rule:'Regarde quelle pièce est en danger et si elle est en sécurité après ton coup.',items:[
 move(mini({d4:'N',d7:'r'}),'La tour noire attaque ton cavalier. Mets ton cavalier sur une case sûre.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Ton cavalier peut quitter la colonne d d’un saut.','Ton cavalier n’est plus sur la colonne d. La tour noire ne peut plus le prendre.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'La tour noire attaque ton fou. Mets ton fou sur une case sûre.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'Quitte la colonne b en diagonale et vérifie que ton fou n’arrive pas sur une autre case attaquée.','Ton fou est en sécurité. Aucune pièce noire ne peut le prendre tout de suite.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'Le pion noir en f5 attaque ta tour. Prends une pièce noire avec ta tour pour la mettre en sécurité.','e4e7','La tour peut monter vers le cavalier.','Ta tour prend le cavalier en e7. Le pion noir ne peut pas y prendre ta tour.') ]},
 {id:'schaak',title:'Voir l’échec et y répondre',icon:'♚',intro:'Tu es en échec quand ton roi est attaqué. Il faut y répondre tout de suite : déplacer le roi, prendre l’attaquant ou placer une pièce entre l’attaquant et ton roi.',rule:'En échec ? Après ton coup, ton roi doit être en sécurité.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Quelle pièce noire donne échec ?','e7','Suis la ligne droite depuis ton roi.','La tour en e7 attaque le roi en e1.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Amène ton roi sur une case sûre.',['e1d1','e1d2','e1f1','e1f2'],'Va à gauche ou à droite avec le roi.','Ton roi n’est plus sur la ligne de la tour noire : il est en sécurité.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Utilise ton fou pour parer l’échec. Mets-la en e5.','c3e5','Le fou peut se placer entre la tour noire et ton roi.','Le fou est entre la tour noire et le roi blanc. Le roi n’est plus en échec.') ]},
 {id:'mat',title:'Ton premier échec et mat',icon:'♛',intro:'Échec et mat : le roi est en échec et aucun coup permis ne peut le sauver. La partie est finie. Pat : le roi n’est pas en échec, mais le joueur n’a aucun coup permis. La partie est alors nulle.',rule:'Échec et mat : le roi ne peut pas fuir, l’attaquant ne peut pas être pris et l’attaque ne peut pas être bloquée.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Fais mat avec la dame en g7.','g6g7','Le roi blanc protège la dame en g7. Le roi noir a-t-il encore une case où aller ?','Échec et mat ! Le roi noir ne peut aller ni en h7 ni en g8, et il ne peut pas prendre la dame, protégée par le roi blanc.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Fais mat avec la tour en a8.','a1a8','Le roi noir est enfermé derrière ses propres pions. Mets ta tour sur la dernière rangée.','Ta tour donne échec le long de la rangée 8. Le roi ne peut pas fuir : g8 est attaquée et ses propres pions occupent g7 et h7. C’est le mat du couloir.'), 
 quiz('Quand y a-t-il échec et mat ?',['Le roi est en échec et aucun coup ne peut le sauver','Le joueur n’a aucun coup mais n’est pas en échec','Le roi est en échec mais peut encore s’échapper'],0,'En cas de mat, le roi est vraiment en échec.','En cas d’échec et mat, le roi est en échec et on n’y peut plus rien. Si tu n’as aucun coup sans être en échec, c’est pat.') ]},
 {id:'beginstelling',title:'Ta première partie',icon:'♞',intro:'Commence par avancer un pion au centre. Sors tes cavaliers et tes fous et mets ton roi à l’abri. Pas besoin d’apprendre des ouvertures par cœur.',rule:'Avant chaque coup, regarde si ton roi ou une de tes pièces est en danger.',items:[
 move(START,'Avance de deux cases un des deux pions blancs du centre.',['e2e4','d2d4'],'Regarde les pions blancs en d2 et e2.','Ton pion aide à contrôler le centre et libère la place pour tes autres pièces.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Mets en f3 le cavalier blanc qui est à côté de ton roi.','g1f3','Le cavalier saute par-dessus ses propres pions.','Ton cavalier est en jeu et attaque le pion noir en e5.'),
 quiz('Quelle est la bonne habitude avant chaque coup ?',['Sortir la dame le plus vite possible','Regarder si mon roi ou mes autres pièces sont attaqués','Penser seulement à mon prochain coup'],1,'Que peut faire ton adversaire après ton coup ?','En regardant ce que ton adversaire peut prendre, tu évites beaucoup d’erreurs.') ]},
 {id:'bijzonder',title:'Les règles spéciales',icon:'♔',intro:'Il y a trois coups particuliers. Le roque : ton roi avance de deux cases vers sa tour, et cette tour vient se placer de l’autre côté. Aucun des deux ne doit avoir bougé et rien ne doit se trouver entre eux. Ton roi ne peut pas être en échec, ni passer ou arriver sur une case attaquée. La promotion : un pion qui atteint la dernière rangée devient une dame, une tour, un fou ou un cavalier. La prise en passant : si un pion adverse avance de deux cases à son premier coup et arrive à côté de ton pion, tu peux le prendre tout de suite en diagonale, comme s’il n’avait avancé que d’une case.',rule:'Le roque, la promotion et la prise en passant ont leurs propres règles.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Fais le petit roque : avance le roi blanc de deux cases vers la droite.','e1g1','Clique sur e1, puis sur g1. La tour va toute seule en f1.','Le roi arrive en sécurité en g1 et la tour en f1. La voie était libre et le roi n’est pas passé par une case attaquée.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Mets le pion blanc sur la dernière rangée et fais-en une dame.','e7e8q','Mets le pion en e8. Dans cet exercice, il devient automatiquement une dame.','Le pion atteint la dernière rangée et devient une dame. Dans une vraie partie, tu peux aussi choisir une tour, un fou ou un cavalier.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Les Noirs viennent d’avancer leur pion de deux cases, de d7 à d5. Prends-le en passant avec ton pion blanc.','e5d6','Déplace ton pion blanc en diagonale vers la case libre d6, comme si le pion noir n’avait avancé que d’une case.','Le pion noir en d5 est pris. La prise en passant n’est permise que juste après l’avance de deux cases.') ]},
 {id:'vork',title:'Une première attaque double',icon:'♞',intro:'Avec une attaque double, un seul coup attaque deux pièces. Le cavalier est très doué pour ça. Si l’une des deux est le roi, l’adversaire doit d’abord parer l’échec.',rule:'Attaque deux pièces à la fois avec un seul coup sûr.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Mets le cavalier en d6 pour attaquer à la fois le roi noir et la tour noire.','e4d6','Depuis d6, quelles pièces noires ton cavalier attaque-t-il ?','Ton cavalier attaque le roi en f7 et la tour en e8. Les Noirs doivent d’abord parer l’échec.'), 
 quiz('Pourquoi une attaque double est-elle si utile ?',['L’adversaire ne peut souvent sauver qu’une seule pièce','Tu peux prendre deux pièces à la fois','Tu peux prendre le roi'],0,'Chaque joueur ne joue qu’un coup à la fois.','L’adversaire ne peut souvent sauver qu’une pièce. Tu peux alors parfois prendre l’autre.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Place ton cavalier pour attaquer à la fois le roi noir et la tour noire.','b5c7','Depuis c7, le cavalier peut atteindre a8 et e8.','Ton cavalier en c7 donne échec au roi noir et attaque aussi la tour. Quand c’est un cavalier qui attaque ainsi deux pièces, on parle de fourchette.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'L’attaque à la découverte',icon:'♝',intro:'Parfois, la vraie menace ne vient pas de la pièce que tu bouges, mais de celle qui est derrière. Tu ouvres une ligne et tu attaques deux choses à la fois. Si la pièce de devant donne échec en plus, ton adversaire n’a pas le temps de sauver sa dame.',rule:'Cherche une pièce placée devant ta propre tour, ton fou ou ta dame. Peut-elle partir en donnant échec ?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Gagne la dame avec une attaque à la découverte.',['d3h7'],'Ton fou est devant ta tour. Quel coup de fou donne échec ?','Le fou se sacrifie en h7 avec échec. Le roi doit réagir, et pendant ce temps, ta tour prend la dame en d6.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Sacrifie ta dame ! Cette position a vraiment été jouée : Réti contre Tartakover, Vienne 1910.',['d3d8'],'Attire le roi en d8. Regarde ensuite ce que ton fou et ta tour peuvent faire ensemble.','Le roi doit prendre. Puis le fou s’écarte avec un double échec, et c’est mat en deux coups.'),
 quiz('Pourquoi le double échec est-il si fort ?',['Tu peux jouer deux coups','Seul un coup de roi peut encore aider','Tu gagnes toujours la dame'],1,'Peut-on prendre ou bloquer deux attaquants à la fois ?','Prendre ou s’interposer ne marche que contre un seul attaquant. Contre deux à la fois, le roi doit bouger lui-même.')]},
 {id:'spies',pro:true,title:'L’enfilade',icon:'♜',intro:'Dans une enfilade, tu attaques une pièce importante, et une autre se trouve derrière elle sur la même ligne. Celle de devant doit partir, et tu prends celle de derrière. C’est donc un clouage à l’envers.',rule:'Le roi est-il sur la même ligne qu’une autre pièce ? Alors donne échec le long de cette ligne.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Donne échec et gagne la dame.',['a1e1'],'Le roi et la dame sont tous les deux sur la colonne e.','Le roi doit quitter la colonne, et ta tour prend la dame en e8.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Gagne la tour avec ton fou.',['b1a2'],'Trace une diagonale qui passe par le roi et va jusqu’à la tour. Où commence-t-elle ?','Depuis a2, ton fou donne échec. Si le roi s’en va, la tour en g8 est à toi.'),
 quiz('Quelle est la différence entre un clouage et une enfilade ?',['Dans une enfilade, la pièce la plus importante est devant','Seul un cavalier peut faire une enfilade','Il n’y a aucune différence'],0,'Regarde qui est devant.','Dans un clouage, la pièce la moins importante est devant et ne peut pas partir. Dans une enfilade, la plus importante est devant et doit partir.')]},
 {id:'lokken',pro:true,title:'L’attraction et la déviation',icon:'♛',intro:'Parfois, tu sacrifies une pièce pour attirer une pièce adverse sur une mauvaise case, ou pour l’éloigner d’une tâche importante. Le sacrifice coûte des points, mais la suite en vaut bien plus.',rule:'Demande-toi : sur quelle case est-ce que je veux voir son roi ou sa dame ?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Mat en deux. Tu oses ?',['c4g8'],'Le roi est dans le coin. Il ne lui reste que g8. Ferme cette case !','La tour doit prendre la dame en g8. Le roi est coincé et ton cavalier fait mat en f7. C’est le mat à l’étouffée.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Gagne la dame grâce à un sacrifice de tour.',['h1h8'],'Le roi protège sa dame. Attire-le ailleurs.','Le roi doit prendre en h8 et abandonne sa dame. Tu la prends en f8, avec échec.'),
 quiz('Tu offres une pièce. Quand est-ce un bon sacrifice ?',['Quand c’est joli à voir','Quand ton adversaire est distrait','Quand tu as déjà vu ce qui vient après'],2,'Un sacrifice n’est pas un pari.','Calcule d’abord ce qui se passe si le sacrifice est accepté, et aussi s’il est refusé.')]},
 {id:'bewaker',pro:true,title:'Éliminer le défenseur',icon:'♞',intro:'Une pièce bien protégée a l’air en sécurité. Mais qui la protège ? Prends ce garde ou chasse-le, et la pièce derrière lui se retrouve toute seule.',rule:'Devant chaque pièce protégée, demande-toi : qui la garde, et puis-je prendre ce garde ?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Gagne une pièce en prenant d’abord son défenseur.',['b5c6'],'Ton cavalier veut prendre en d4. Qui protège cette case ?','Le cavalier en c6 était le seul défenseur. Les Noirs ne peuvent pas à la fois reprendre et sauver leur fou.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','Mat en deux : qui garde h7 ?',['d5f6'],'Ta dame et ton fou visent tous les deux h7. Un seul cavalier les arrête.','Tu prends le défenseur en f6. Quelle que soit la façon de reprendre, ta dame fait mat en h7.'),
 quiz('Une pièce est attaquée une fois et protégée une fois. Comment la gagner ?',['Prendre tout de suite','Ajouter un attaquant, ou éliminer le défenseur','Attendre qu’elle s’en aille'],1,'Compte les attaquants et les défenseurs.','Tu ne gagnes la pièce que s’il y a plus d’attaquants que de défenseurs.')]},
 {id:'tussen',pro:true,title:'Le coup intermédiaire',icon:'♞',intro:'Ton adversaire prend quelque chose et s’attend à ce que tu reprennes aussitôt. Mais est-ce obligatoire ? Parfois, tu as d’abord un coup plus fort : un échec, un mat ou une menace encore plus grande. Tu reprends ensuite.',rule:'Avant de reprendre : y a-t-il d’abord un échec ?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','Les Noirs viennent de prendre ta dame. Ne reprends pas : fais mat en deux !',['c4f7'],'Trois pièces légères attendent autour du roi. Commence par un échec en f7.','Le roi ne peut aller qu’en e7, et le cavalier fait mat en d5. C’est le célèbre mat de Légal, un Breton qui jouait au Café de la Régence.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','Les dames viennent d’être échangées et tu peux reprendre. Mais il y a d’abord mieux.',['d5e7'],'Quelle pièce peut prendre ET donner échec ?','Ton cavalier prend d’abord le fou en e7 avec échec. Ensuite, tu reprends tranquillement la dame en d1. Une pièce de gagnée !'),
 quiz('Pourquoi un coup intermédiaire marche-t-il surtout avec échec ?',['Ton adversaire est obligé de répondre à un échec','Un échec rapporte des points en plus','Sinon, le coup est interdit'],0,'Que doit faire ton adversaire quand il est en échec ?','En échec, ton adversaire n’a pas le temps de réaliser sa propre menace. Tu ne perds donc rien.')]},
 {id:'rij',pro:true,title:'La dernière rangée est faible',icon:'♜',intro:'Après le roque, le roi se trouve souvent derrière trois pions. À l’abri, mais aussi enfermé ! Si une tour ou une dame arrive sur la dernière rangée, c’est mat. Tout dépend donc d’une question : qui garde cette rangée ?',rule:'Ouvre à temps une petite lucarne pour ton roi, par exemple avec le pion h.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Mat en deux, avec un sacrifice de dame.',['b2b8'],'Qui garde b8 ? Et qui regarde aussi depuis b1 ?','La tour doit prendre en b8, et ta tour reprend avec mat.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','Encore un mat en deux. Tu oses de nouveau ?',['e2e8'],'La dame noire doit garder la dernière rangée toute seule.','Ta dame se sacrifie en e8. Après la prise, ta tour arrive, et le roi n’a pas de lucarne.'),
 quiz('Comment éviter le mat du couloir ?',['Amener ton roi au centre','Échanger toutes les tours, à n’importe quel prix','Avancer d’une case un pion devant le roi'],2,'Le roi a besoin d’une issue.','Cette petite lucarne coûte un coup et sauve plus tard toute la partie. Ouvre-la quand rien ne presse.')]},
 {id:'aanval',pro:true,title:'L’attaque contre le roi',icon:'♝',intro:'La meilleure attaque ne se fait pas avec une seule pièce, mais avec trois ou quatre. Amène-les d’abord près du roi. Ensuite seulement, tu perces le mur de pions, parfois avec un sacrifice.',rule:'Compte les attaquants et les défenseurs autour du roi. Tu en as plus ? Alors tu peux oser.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','Le cadeau grec : sacrifie ton fou.',['d3h7'],'Ton cavalier pourra aller en g5 et ta dame en h5. Comment attirer le roi dehors ?','Après la prise en h7, le cavalier donne échec en g5. Puis ta dame arrive, et le roi n’a plus de mur.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','Le roi est revenu en g8. Appelle ta dame en renfort !',['d1h5','d1d3'],'Depuis quelle case ta dame menace-t-elle mat en h7 ?','Tu menaces mat en h7, et les Noirs doivent donner beaucoup de matériel pour l’empêcher.'),
 quiz('Quand le cadeau grec est-il en général fort ?',['Toujours, quand le roi a roqué','Quand mon cavalier et ma dame peuvent vite aider','Quand je suis en retard'],1,'Un fou tout seul ne fait pas mat.','Sans aide, tu as simplement donné un fou. Calcule donc d’abord : cavalier en g5, dame en h5, et ensuite ?')]},
 {id:'eind',pro:true,title:'Finale : roi et pion',icon:'♚',intro:'Quand l’échiquier est presque vide, le roi devient un combattant. Mets-le devant ton pion, bien en face de l’autre roi, avec une case entre les deux. Si c’est alors à ton adversaire de jouer, il doit céder le passage. C’est l’opposition.',rule:'Le roi d’abord, le pion derrière.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Un seul coup gagne. Lequel ?',['d2e3'],'Mets ton roi juste en face du roi noir.','En e3, tu as l’opposition. Les Noirs doivent s’écarter, et ton roi avance.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Trois contre trois, et aucun roi ne peut encore aider. Perce !',['b5b6'],'Sacrifie d’abord le pion du milieu.','Quel que soit le pion qui prend, une voie s’ouvre. L’un de tes pions deviendra dame.'),
 quiz('Où placer ta tour dans une finale avec un pion passé ?',['Derrière le pion passé','Devant le pion passé','À côté du roi'],0,'Plus le pion avance, plus la tour a de place. De quel côté ?','Derrière le pion, ta tour le pousse et gagne toujours plus d’espace. Devant, elle gêne.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','Blub ! Quel joli carrelage. Où est-ce que je pose ma soucoupe ?','Chaque case a un nom, Blub : une lettre et un chiffre. Qui les connaît trouve toujours où se garer.'],
 toren:['bliep','Bip. Question : la tour peut-elle couper le virage ?','Non, Bip. Une tour roule comme un train : tout droit ou sur le côté. Pour tourner, il faut un nouveau coup.'],
 loper:['vonk','GRRR ! Pourquoi ce fou ne peut pas aller TOUT DROIT ?','Parce que la diagonale, c’est sa force, Flamèche. Et tu sais quoi ? De toute sa vie, il ne touche jamais l’autre couleur.'],
 dame:['kosma','Nous supposons que la dame a tous les droits. Elle est presque reine, après tout.','Presque tous, Majesté. Tout droit et en diagonale, aussi loin qu’elle veut. Mais sauter, jamais.'],
 paard:['kwak','Coâââ ! Enfin une pièce qui saute ! Jusqu’où ?','Toujours pareil, Coâssou : deux cases tout droit et une sur le côté. Tu vois le L ?'],
 koning:['piep','Pourquoi le roi ne fait qu’un petit pas ? Il a un peu peur, lui aussi ?','Il est surtout prudent, Pipou. S’il est capturé, la partie est finie. Alors il regarde où il met les pieds.'],
 pion:['blub','Si petit ! Ça sert à quoi, un pion, blub ?','Petit pion, grands rêves, Blub. S’il arrive de l’autre côté, il peut devenir une dame.'],
 materiaal:['bliep','Calcul : trois pions valent mieux qu’une tour. Exact ?','Compte, Bip : trois pions font 3 points, une tour en vaut 5. Toi qui calcules si bien !'],
 dreiging:['piep','Comment savoir si quelque chose d’effrayant arrive ?','Bonne question, Pipou. Après chaque coup de l’autre, demande-toi : quelle pièce peut-il me prendre ?'],
 veilig:['vonk','Moi, je prends TOUJOURS ! TOUT ! C’est malin, non ?','Seulement si personne ne reprend, Flamèche. On regarde d’abord, on croque ensuite.'],
 verdedigen:['piep','Quand on attaque mon cavalier, j’ai envie de filer. J’ai le droit ?','Bien sûr, Pipou. Tu peux filer. Mais tu peux aussi prendre l’attaquant, ou mettre une pièce devant.'],
 schaak:['oehoe','Une question classique, cher collègue : de combien de façons échappe-t-on à un échec ?','Trois, professeur : fuir, prendre ou s’interposer. Pas une de plus.'],
 mat:['kosma','Nous voulons le roi de l’autre. Pouvons-nous le prendre ?','Inutile, Majesté. S’il ne peut plus fuir, vous avez déjà gagné. Cela s’appelle échec et mat.'],
 beginstelling:['oehoe','Mes élèves aiment commencer par le pion du bord. Que conseillez-vous ?','Le centre, professeur. Puis les cavaliers et les fous. Une armée qui fait la sieste ne gagne pas.'],
 bijzonder:['blub','Blub ?! Le roi et la tour bougent en même temps ? C’est pas de la triche ?','C’est permis, Blub. Une fois par partie, et seulement si la voie est libre et sûre. C’est le roque.'],
 vork:['kwak','Coâ ! Mon cavalier peut viser deux casse-croûte à la fois ?','Oui, Coâssou. Et l’autre ne peut en sauver qu’un. Voilà pourquoi on dit une fourchette !'],
 aftrek:['fabiaan','D’abord, vous regardez ma main gauche… et hop, plus de dame ! Comment s’appelle cette astuce, aux échecs ?','Une attaque à la découverte, Scapin. Tout le monde regarde la pièce qui bouge, et celle de derrière frappe.'],
 spies:['joris','Chez nous, en cuisine, on met tout en brochette. Ça marche aussi avec des pièces d’échecs ?','Mais oui. Deux pièces sur une ligne, et ta tour fait la broche. Celle de devant se sauve, celle de derrière est pour toi.'],
 lokken:['isabeau','Trois princes sont venus à ma tour. J’ai posé une tarte dans l’escalier. Devinez où ils se trouvaient ?','Exactement là où vous le vouliez. C’est l’attraction, princesse. Sur l’échiquier, la tarte s’appelle un sacrifice.'],
 bewaker:['machteld','On murmure que ce fou n’est en sécurité que parce que le cavalier veille sur lui. Est-ce vrai ?','Tout à fait vrai, Madame. Renvoyez donc ce cavalier, et le fou n’a plus personne.'],
 tussen:['zwart','On me prend. Je ne reprends pas. Pas encore.','Très sage, cher Masque. D’abord le coup que personne n’attend, ensuite l’addition.'],
 rij:['roderik','Trois gardes devant ma porte ! Que peut-il m’arriver ?','La porte de derrière, Porthos. Si personne ne la garde, l’ennemi entre comme chez lui.'],
 aanval:['kosma','Nous désirons prendre un palais d’assaut. Combien de vaisseaux envoyons-nous ?','Un seul, c’est trop peu, Majesté. Trois, c’est une attaque. On se rassemble d’abord, on perce le mur ensuite.'],
 eind:['anselmus','Il ne reste presque plus rien sur l’échiquier. On prie, ou on mange un morceau de fromage ?','C’est maintenant que ça commence, mon frère. Le roi chausse ses bottes et part lui-même au front.']
};
const huntTexts={
 toren:['La chasse aux étoiles de la tour','Attrape toutes les étoiles. En combien peu de coups y arrives-tu ?'],loper:['La chasse en diagonale','Attrape toutes les étoiles avec ton fou. Parfois, le détour est le plus court chemin.'],
 dame:['La chasse royale','Attrape toutes les étoiles avec ta dame. Par laquelle commences-tu ?'],paard:['À saute-étoiles','Attrape toutes les étoiles avec ton cavalier. Compte bien ton saut en L à chaque fois.'],
 koning:['Au nez des gardes','Amène ton roi jusqu’à l’étoile. Évite les cases attaquées !'],pion:['De l’autre côté','Mange toutes les pièces noires avec ton pion. Il ne prend qu’en avançant en diagonale.'],
 materiaal:['Le grand festin','Prends toutes les pièces noires en aussi peu de coups que possible.'],dreiging:['À pas de loup','Attrape les étoiles, mais ne te pose jamais sur une case attaquée.'],
 veilig:['Regarder d’abord, croquer ensuite','Prends tout. Attention : certaines pièces sont gardées. Par laquelle commences-tu ?'],verdedigen:['Le cavalier s’évade','Amène ton cavalier jusqu’aux étoiles sans te faire voir des gardes.'],
 schaak:['Le roi en fuite','Amène ton roi jusqu’à l’étoile sans jamais être en échec.'],vork:['Le cavalier affamé','Prends toutes les pièces noires avec ton cavalier. Choisis bien tes sauts.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Fais atterrir Blub',prompt:'Touche la case où la soucoupe de Blub doit se poser.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Le maître du mat','Fais mat en un coup, quatre fois.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'Le pion en h3 protège une case tout près du roi.','La dame fait mat, protégée par le pion en h3.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'La dame garde la colonne b. Quelle pièce peut donner échec sur la colonne a ?','La tour donne échec et la dame contrôle toutes les cases de fuite.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Cherche un échec avec ton fou.','Le fou donne échec et le roi n’a plus nulle part où aller.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'Ton cavalier saute par-dessus tout. D’où peut-il attaquer le roi ?','Le cavalier fait mat : toutes les cases de fuite sont occupées ou gardées.']]],
 beginstelling:['Rassemble ton armée','Joue les quatre premiers coups d’une bonne partie. Les Noirs répondent à chaque fois.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Avance de deux cases le pion devant ton roi.','Tu prends le centre et tu ouvres la voie à ton fou et à ta dame.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'Quel cavalier peut attaquer le pion en e5 ?','Ton cavalier entre en jeu et attaque déjà quelque chose.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Au tour de ton fou. Amène-le sur une case active, sur la rangée 4 ou 5.','Ton fou est actif et ton roi pourra bientôt roquer.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Mets ton roi à l’abri : deux cases vers la droite.','Ton roi est à l’abri et ta tour entre en jeu. Voilà un beau début de partie !']]],
 bijzonder:['Les bottes secrètes','Joue quatre coups spéciaux.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Roque de l’autre côté : le roi avance de deux cases vers la gauche.','C’est le grand roque : la tour arrive en d1, à côté du roi.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'Un pion peut aussi atteindre la dernière rangée en prenant.','Tu prends le cavalier et tu gagnes une nouvelle dame.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'Les Noirs viennent de jouer h7 à h5. Prends ce pion comme s’il était en h6.','En passant : c’est permis seulement juste après l’avance de deux cases.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Maintenant, tu as les Noirs. Le roi noir aussi peut roquer.','Petit roque pour les Noirs : le roi en g8, la tour en f8.']]],
 aftrek:['Lever de rideau','Gagne trois fois avec une attaque à la découverte.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'Quel coup de cavalier donne échec et ouvre la ligne de ta tour ?','Le cavalier donne échec en g6. Si les Noirs le prennent, ta tour prend la dame en e7.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Cherche la case d’où ton cavalier attaque le roi en h7.','Échec en f6, et ta tour regarde droit vers la dame en d7.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'C’est la partie de Réti, un coup plus tard. Quel coup de fou donne double échec sans laisser d’issue ?','Double échec ! Si le roi va en c7, ton fou fait mat en d8. S’il va en e8, c’est ta tour qui le fait.']]],
 spies:['En brochette','Trois positions, trois fois regarder bien droit.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Ton pion est prêt à devenir dame, mais ta tour gêne. Laisse donc les Noirs prendre ton pion !','Si les Noirs prennent le pion en a7, tu donnes échec en h7 et tu gagnes la tour. S’ils ne le prennent pas, tu fais une dame.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'Le roi et la tour sont côte à côte sur la dernière rangée.','Échec en b8. Le roi s’écarte et tu prends la tour en h8.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Ton fou cherche la grande diagonale.','Échec en b2. Derrière le roi, il y a la dame en g7 : elle est à toi.']]],
 lokken:['Venez donc par ici','Attirer, deux fois. Une fois, tu joues les Noirs.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Offre ta tour sur la dernière rangée. Où la dame doit-elle aller, et que peut faire ton cavalier ensuite ?','La dame prend en c8, et ton cavalier donne échec en e7 au roi et à la dame.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'Tu te souviens du mat à l’étouffée ? Cette fois avec les Noirs.','La tour doit prendre en g1, et ton cavalier fait mat en f2.']]],
 bewaker:['Sans garde du corps','Élimine deux fois le défenseur. Tu joues les Noirs.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'Le fou en d5 n’est protégé que par une seule pièce.','Sans le cavalier en c3, le fou en d5 n’est plus protégé. Les Blancs ne peuvent faire qu’une chose à la fois.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'Ta dame en h5 et ton fou en d6 rêvent de h2.','Le défenseur en f3 a disparu. Ta dame fait mat en h2.']]],
 tussen:['Un instant, je vous prie','Deux coups intermédiaires. Une fois, tu joues les Noirs.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'Le mat de Légal, dernier coup. À ton cavalier en c3 de conclure.','Mat en d5, pendant que le fou noir trône encore fièrement en d1, sur la case de ta dame.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'Les Blancs viennent de prendre ta dame en d8. Ton cavalier peut-il d’abord faire autre chose ?','Ton cavalier prend le fou en e2 avec échec. La dame en d8 ne va pas se sauver.']]],
 rij:['Toc, toc !','Gagne deux fois grâce à la dernière rangée.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'Sa dame en c4 semble protégée par la tour en c8. Mais cette tour peut-elle vraiment partir ?','Si la tour reprend en c4, ta dame fait mat en b8.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'Ta dame est attaquée sur la colonne c. Calcule l’échange jusqu’au bout !','Tu donnes ta dame contre deux tours, et en plus tu menaces mat en c8. Les Noirs n’y arrivent plus.']]],
 aanval:['À la fin de l’envoi, je touche','Trois mats célèbres. Sacrifie sans hésiter.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Ton cavalier ferme g8 et g6. Comment ouvrir la colonne h pour ta tour ?','Le roi prend en h7, ta tour arrive en h4 : mat. C’est le mat d’Anastasie.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, Paris 1858, joué dans une loge de l’Opéra. Sacrifie ta dame !','Le cavalier doit prendre en b8, et ta tour fait mat en d8. Peut-être la partie la plus célèbre de tous les temps.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Ta dame et ton cavalier visent la même case.','Mat en h7. Le cavalier protège ta dame, le roi ne peut donc rien faire.']]],
 eind:['Chaque pas compte','Quatre finales avec, chaque fois, un seul bon coup.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Cherche l’opposition.','En e4, tu es juste en face du roi noir en e6. Il doit céder.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Oublie un instant ton pion. Quel coup de roi arrête le roi noir ?','Ton roi est devant le pion et le roi noir ne passe pas.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'Encore un seul bon coup. Le pion doit attendre.','En d3, tu prends l’opposition face au roi en d5.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'Une merveille de Réti, 1921. Ton pion semble perdu et le leur impossible à arrêter. Pourtant, c’est nulle !','Ton roi avance en diagonale et s’approche ainsi des deux pions à la fois. Il atteint toujours l’un des deux buts.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Je débute vraiment',desc:'J’apprends l’échiquier, les pièces et les règles.',start:0,tag:'Commencer à zéro',icon:'♟'},
 {title:'Je sais comment bougent les pièces',desc:'Je m’entraîne à prendre et à protéger.',start:7,tag:'Apprendre à jouer sans danger',icon:'♜'},
 {title:'Je veux aller un peu plus loin',desc:'Je travaille l’échec, le mat, les premiers coups et les attaques doubles.',start:11,tag:'Tactique simple',icon:'♞'}
];
export const beginnerPaths=paths;
const esFix=t=>String(t).replace(/(^|[^\wÀ-ÿ])(le|un|ton|mon|son|du|au|ce|cet|quel|aucun) (?=(?:(?:nouveau|petit|gentil|autre|propre|simple|fidèle|dernier) )?(?:tour|dame)(?![\wÀ-ÿ]))/gi,(m,p,w)=>{if(/^(son|au|ce)$/i.test(w)&&/à $/i.test(p))return m;const F={le:'la',un:'une',ton:'ta',mon:'ma',son:'sa',du:'de la',au:'à la',ce:'cette',cet:'cette',quel:'quelle',aucun:'aucune'},x=F[w.toLowerCase()];return p+(w[0]===w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x)+' '}).replace(/(la|une|ta|ma|sa|cette) (nouveau|petit|gentil|dernier) (?=tour|dame)/gi,(m,a,b)=>a+' '+({nouveau:'nouvelle',petit:'petite',gentil:'gentille',dernier:'dernière'})[b.toLowerCase()]+' ').replace(/(^|[^\wÀ-ÿ])(gentil|petit) (?=dame|tour)/g,(m,p,b)=>p+(b==='petit'?'petite':'gentille')+' ').replace(/à la tour de(?= )/g,'au tour de').replace(/À la tour de(?= )/g,'Au tour de').replace(/à sa tour(?![\wÀ-ÿ])/g,'à son tour').replace(/(^|[^\wÀ-ÿ])(la|une|ta|ma|sa|cette|quelle|aucune) (?=(?:nouveau |petit |autre |propre )?(?:pion|cavalier|fou|roi)(?![\wÀ-ÿ]))/gi,(m,p,w)=>{const F={la:'le',une:'un',ta:'ton',ma:'mon',sa:'son',cette:'ce',quelle:'quel',aucune:'aucun'},x=F[w.toLowerCase()];return p+(w[0]===w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x)+' '}).replace(/(^|[^\wÀ-ÿ])(blanc|noir) (pion|cavalier|fou|tour|dame|roi)(?![\wÀ-ÿ])/gi,(m,p,k,s)=>p+s+' '+k.toLowerCase()).replace(/(tour|dame) (blanc|noir|cloué|protégé|menacé|pris|perdu)(?![\wÀ-ÿ])/gi,(m,a,b)=>a+' '+(b==='blanc'?'blanche':b+'e')).replace(/(pion|cavalier|fou|roi) (blanche|noire|clouée|protégée|menacée|prise|perdue)(?![\wÀ-ÿ])/gi,(m,a,b)=>a+' '+(b==='blanche'?'blanc':b.slice(0,-1))).replace(/((?:tour|dame)(?: blanche| noire)?(?: en [a-h][1-8])? (?:est|était|a été) )(attaqué|tombé|grillé|protégé|cloué|pris|menacé|passé|perdu|placé|parfait)(?![\wÀ-ÿ])/gi,'$1$2e').replace(/([a-zà-ÿ,;:] )Le (?=Masque)/g,'$1le ').replace(/([a-zà-ÿ,;:][ \u00a0])Les (?=Blancs|Noirs)/g,'$1les ').replace(/([a-zà-ÿ]):(?=\s)/g,'$1\u00a0:').replace(/ de les /g,' des ').replace(/ à les /g,' aux ').replace(/ de le /g,' du ').replace(/ à le /g,' au ');
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'roi',Q:'dame',R:'tour',B:'fou',N:'cavalier',P:'pion'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'Voici comment ça marche':j===0?'Bien joué, c’est ça !':['Bravo !','Bien vu !','Exactement !','Parfait !'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'Blub ! Je cherche la case '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='Cette pièce ne peut pas aller là.';game.mood='denk';render(false);return}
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
  oops:{joris:'Aïe. Ça ne sent pas bon.',anselmus:'Tout est pardonné.',fabiaan:'Raté ! Mais c’était drôle.',machteld:'Je n’ai rien vu.',roderik:'Bah ! Encore une fois !',isabeau:'Presque. Le prince numéro deux a fait pareil.',zwart:'Non.',blub:'Blub ? Raté de peu.',piep:'Oh… presque.',kwak:'Coâ, saut raté !',bliep:'Bip. Autre coup requis.',vonk:'Grr ! Encore une fois !',oehoe:'Presque, cher élève.',kosma:'Non. Essayez plus royalement.'},
  start:{joris:'Hue, cocotte !',anselmus:'Doucement, mon enfant.',fabiaan:'Mesdames et messieurs, approchez !',machteld:'Je regarde. Tout le monde regarde.',roderik:'EN GARDE !',isabeau:'Réfléchissez d’abord. Ça aide.',zwart:'Commencez. Les corbeaux regardent.',blub:'Blub, c’est parti !',piep:'Tout doucement, hein ?',kwak:'Hop hop, à vos marques !',bliep:'Bip. Jeu chargé.',vonk:'À L’ATTAQUE !',oehoe:'Regarder d’abord, cher élève.',kosma:'Étonnez-nous, Terrien.'},
  good:{joris:'Touché ! Ça mérite une pomme.',anselmus:'Alléluia. Tout bas.',fabiaan:'Tadaaa !',machteld:'Ça, je vais le raconter.',roderik:'VOILÀ COMMENT ON FAIT !',isabeau:'Très sage.',zwart:'Bien.',blub:'Blub, attrapée !',piep:'Pip, bravo !',kwak:'Coâââ ! Miam !',bliep:'Bip. Cible atteinte.',vonk:'HA ! Encore une !',oehoe:'Très bien.',kosma:'Pas mal du tout.'},
  caught:{blub:'Oups blub, repéré !',piep:'Iiiip ! Il t’a vu !',kwak:'Coâ ! Vite, demi-tour !',bliep:'Alerte. Case gardée.',vonk:'AÏE ! Ça brûle !',oehoe:'Ah, un garde.',kosma:'Tss tss. Zone gardée.'},
  win:{joris:'Je cours le raconter à l’écurie !',anselmus:'Un petit miracle. Et c’est le vôtre.',fabiaan:'Le public s’est levé !',machteld:'Ce soir, tout le monde le saura.',roderik:'VICTOIRE !',isabeau:'Enfin quelqu’un qui réfléchit.',zwart:'Vous avez mon respect. Et une rose.',blub:'Blub blub hourra !',piep:'Pip pip, youpi !',kwak:'Coâââ ! Salto !',bliep:'Bip ! Confettis !',vonk:'ROAAAR ! OUIII !',oehoe:'Excellent travail !',kosma:'Nous applaudissons. Du bout des doigts.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Oups, ici c’est '+sq(i)+'. Je cherche '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'Blub a atterri. Les cinq cases sont trouvées !':'Cinq sur cinq, sans une erreur. Tu es un vrai aiguilleur du ciel !';render(false);party();return}
  game.say='Atterri ! Maintenant, cap sur '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Impossible d’aller en '+pieceNames[game.s.b[from]]+'. Les points montrent où tu peux aller.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+', tu te ferais prendre. Quelle pièce noire garde cette case ?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='D’ici, ce n’est plus possible. Recommence cette manche, tout simplement.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='Regarde la case marquée.'}else game.note='Recommence cette manche, ça va marcher.';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'blanc ':'noir ')+pieceNames[p.toUpperCase()]:star?' étoile':'');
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
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'blanc ':'noir ')+pieceNames[p.toUpperCase()]:' vide'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'Tu joues les Blancs.':'Tu joues les Noirs.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' couronnes sur 3">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Jeu'+(hunt?' · manche '+(game.round+1)+' sur '+q.rounds:' · '+game.at+' sur '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'coup':'coups')+' · possible en <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'Jeu terminé !':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Tes couronnes par manche :':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>Manche gagnée !</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'On ne peut pas faire plus court !':game.crowns[game.round]?'Et si tu essayais en '+game.par+' coups ?':'À toi d’essayer maintenant.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Terminé ›':'Leçon suivante ›')+'</button><button id="bretry" class="secondary">Rejouer</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Manche suivante ›</button>'+(ser?'':'<button id="hagain" class="secondary">Recommencer</button>')
     :hunt?'<button id="hhint" class="secondary">Donne-moi un indice</button>'+(ser?'':'<button id="hagain" class="secondary">Recommencer</button>')+'<button id="hshow" class="ghost">Montre-moi</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Résolu':q.kind==='move'?(position.c==='w'?'Les Blancs jouent':'Les Noirs jouent'):'Regarde l’échiquier')+'</strong><span>Blancs en bas</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'blanc ':'noir ')+pieceNames[p.toUpperCase()]:' vide');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Touche d’abord ta pièce, puis la case d’arrivée.':q.kind==='tap'?'Touche la case demandée.':'Lis la position et choisis une réponse.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','Presque !','Regarde encore une fois l’échiquier. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Choisis d’abord une de tes pièces','Touche la pièce que tu veux déplacer.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Ce coup n’est pas permis.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Ce coup est permis, mais ce n’est pas la solution.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Essaie encore',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','Indice',q.hint+(q.kind==='move'&&hint===2?' La case d’arrivée est maintenant marquée.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'On s’entraîne ensemble':'À toi de jouer',body:j===0?'Lis l’explication et suis les cases marquées.':'Choisis ta réponse ou joue un coup.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ Mon chemin':'‹ Toutes les leçons pour débutants')+'</button><span>'+(range?range.list.length>1?'Partie '+(range.at+1)+' sur '+range.list.length:'Leçon':'Leçon '+(l+1)+' sur '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Exemple':isGame(lesson.items[i])?'♛ Jeu':'Exercice '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="Cyrano en costume de mousquetaire"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Masquer l’explication':'Voir l’explication')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>À retenir :</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Lire à voix haute</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Exemple guidé':'Exercice '+j+' sur '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Continuer mon chemin ›':j+1===lesson.items.length?(l+1===lessons.length?'Vers la vue d’ensemble':'Leçon suivante ›'):'Exercice suivant ›')+'</button><button id="bretry" class="secondary">Recommencer</button>':'<button id="bhint" class="secondary">Donne-moi un indice</button><button id="bsolution" class="ghost">Montrer la solution</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Résolu avec de l’aide.':'Résolu sans aide.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Masquer l’explication':'Voir l’explication';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">Le coin des jeux</h2><span>♛ '+won+' sur '+max+' couronnes</span></div><p class="games-intro">Moins de coups ou d’erreurs, plus de couronnes.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ joué':'pas encore joué')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-en.json aan.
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
 {id:'bord',title:'The board and the pieces',icon:'♟',intro:'A chessboard has 64 little boxes, which we call squares. White always starts. The letters a to h and the numbers 1 to 8 tell you where each piece stands. The bottom right square is a light one.',rule:'A square has a letter and a number. The white queen starts on a light square, the black queen on a dark square.',items:[
 tap(START,'Click or tap the white king on e1.','e1','The white king stands on the bottom row, next to the queen.','The white king starts on e1.'),
 tap(START,'Click or tap the white queen.','d1','Look for the queen next to the king, on a light square.','The white queen starts on d1, a light square. The black queen starts on d8, a dark square.'),
 quiz('Which colour gets to move first?',['White','Black','The youngest player'],0,'Think of the rule about who starts.','White always starts. After that White and Black take turns.') ]},
 {id:'toren',title:'The rook',icon:'♜',intro:'The rook moves straight ahead, backwards, left or right. He can go as far as he likes, as long as there\'s no piece in the way.',rule:'The rook moves in straight lines, never diagonally.',items:[
 move(mini({d4:'R'}),'Move the white rook from d4 to d7.','d4d7','Stay on the squares with the letter d.','The rook goes three squares straight up.'),
 move(mini({b3:'R'}),'Move the rook to g3.','b3g3','Go right along the same row.','The rook can move sideways as long as the way is clear.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Capture the black pawn with your rook.','d4g4','A white rook is in the way above the pawn. Look to the right.','The rook takes the black pawn on g4. He can\'t jump over the white pawn.') ]},
 {id:'loper',title:'The bishop',icon:'♝',intro:'The bishop moves slantwise. A slanted line across the board is called a diagonal. A bishop can go as far as he likes, as long as the way is clear.',rule:'A bishop always stays on squares of the same colour.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Move the bishop to f6.','d4f6','Go two squares diagonally up to the right.','The bishop goes in a straight diagonal line from d4 to f6.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Move the bishop to e5.','b2e5','Follow the line c3, d4 and e5.','The bishop stays on the same colour.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Capture the black pawn with the bishop.','c3e5','Look diagonally from your bishop. Is the way to the black pawn clear?','The bishop captures the pawn on e5. He can\'t jump over the white pawn on b4.') ]},
 {id:'dame',title:'The queen',icon:'♛',intro:'The queen can move like a rook and like a bishop: straight or diagonally. She can go as far as she likes, but can\'t jump over other pieces.',rule:'Straight or diagonally; the way must be clear.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Move the queen to f6.','c3f6','The queen can move diagonally like the bishop.','The queen moves three squares diagonally.'),
 move(mini({d3:'Q'}),'Move the queen to d7.','d3d7','The queen can move straight like the rook.','The queen can also move straight up.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Capture the black knight.','c4f4','Look to the right along the same row.','The queen captures the knight on f4 without jumping over a piece.') ]},
 {id:'paard',title:'The knight',icon:'♞',intro:'The knight makes an L-shaped jump: two squares straight and then one square to the side. It\'s the only piece that can jump over other pieces.',rule:'Two squares straight, one to the side. The knight always lands on a square of the other colour.',items:[
 move(mini({d4:'N'}),'Jump from d4 to f5.','d4f5','Two to the right and one up.','That\'s an L-shaped jump: two squares plus one.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Jump to f3 with the white knight.','g1f3','Two up and one to the left.','The knight can jump over the pawns.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Capture the black rook with your knight.','d4f5','Count two squares to the right and one up.','The knight captures the black rook on f5. It can jump over other pieces.') ]},
 {id:'koning',title:'The king',icon:'♚',intro:'The king can move one square, straight or diagonally. He may never go to a square where he\'s under attack. That\'s why two kings can never stand next to each other.',rule:'One square per move, and only to a safe square.',items:[
 move(P({e3:'K',h8:'k'}),'Step to e4 with the king.','e3e4','One square straight up.','e4 is empty and not under attack.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Step to d4 with the king.','e3d4','The black rook attacks the squares on the f-file. Look at another square.','The king is safe on d4. The black rook attacks f3 and f4.'),
 quiz('Can the two kings stand next to each other?',['Yes','No'],1,'A king attacks the squares right around him.','No: each king would then be attacking the other king.') ]},
 {id:'pion',title:'The pawn',icon:'♟',intro:'A white pawn moves towards row 8, a black one towards row 1. A pawn moves one empty square forward. On its first move it can also go two squares forward, if both are empty. A pawn captures one square diagonally forward.',rule:'Move straight ahead, capture diagonally ahead. Never backwards.',items:[
 move(mini({e2:'P'}),'Move the white pawn two squares forward.','e2e4','The white pawn is still on its starting square. Its first move can be two squares.','e2-e4 is allowed because e3 and e4 are empty.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Capture the black knight with the pawn.','d4e5','A pawn captures diagonally, not straight ahead.','The pawn captures on e5. The black pawn on d5 blocks the way straight ahead.'),
 move(mini({d7:'p'},'b'),'Move the black pawn two squares forward.','d7d5','A black pawn moves towards row 1.','On its first move the black pawn can go from d7 to d5, because d6 and d5 are empty.') ]},
 {id:'materiaal',title:'Capturing and material',icon:'♜',intro:'Capturing means moving your piece onto the square of an enemy piece and taking that piece off the board. To compare pieces we use points: pawn 1, knight 3, bishop 3, rook 5 and queen 9. You can never capture your opponent\'s king.',rule:'First check that your piece will be safe after capturing.',items:[
 move(mini({b3:'R',b6:'n'}),'Capture the black knight with your rook.','b3b6','The rook goes straight up.','You win a knight worth 3 points. Black can\'t recapture your rook straight away.'),
 quiz('Which piece is worth the most?',['A knight','A rook','A pawn'],1,'Think of the points each piece is worth.','A rook is worth 5 points, a knight 3 and a pawn 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Capture the piece worth the most points, without letting your queen be captured straight away.',['d4g4'],'Compare how many points the black rook and the black pawn are worth.','Your queen captures the rook on g4 and can\'t be captured straight away. You win 5 points.') ]},
 {id:'dreiging',title:'Attacked and protected',icon:'♝',intro:'A piece is attacked if an enemy piece can capture it. A piece is protected if one of your own pieces guards it and can recapture. Before every move, look which pieces are in danger.',rule:'Which of my pieces can my opponent capture?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Which black piece is attacked by the white rook?','d7','Look straight up from the white rook.','The white rook attacks the black knight on d7.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Which white piece is attacked by the black rook?','d2','Look straight down from the black rook.','The knight on d2 is under attack.'),
 quiz('White wants to capture the black rook on e5 with the pawn. Which black piece can then recapture?',['The black bishop','None at all','The black king'],0,'See which black piece can move diagonally to e5.','The black bishop protects the pawn on e5. If White captures that pawn, the bishop can capture the rook.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Winning pieces safely',icon:'♜',intro:'Sometimes you can capture an enemy piece without losing one yourself. Always check that your piece is safe after capturing.',rule:'Can you capture the piece without your opponent recapturing straight away?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Capture the black knight without losing your rook.','d4d6','The knight on d6 isn\'t protected. The pawn on g4 is: the pawn on h5 can recapture there.','Your rook safely captures the knight on d6. If you capture on g4 instead, the pawn on h5 can take back.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Capture the black rook without losing your bishop.','c3f6','Look diagonally up from your bishop.','You win a rook worth 5 points and your bishop stays safe.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'With your knight, capture the piece worth the most points. Make sure your knight stays safe.','c4e5','Compare the points of the black pieces your knight can capture.','You win the black queen worth 9 points without losing your knight.') ]},
 {id:'verdedigen',title:'Save your threatened piece',icon:'♞',intro:'If your opponent can capture one of your pieces, you can often save it. Move your piece to a safe square, capture the attacker or put something between the two pieces.',rule:'See which piece is in danger and whether it\'s safe after your move.',items:[
 move(mini({d4:'N',d7:'r'}),'The black rook attacks your knight. Move your knight to a safe square.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Your knight can jump away from the d-file.','Your knight is no longer on the d-file. The black rook can\'t capture it any more.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'The black rook attacks your bishop. Move your bishop to a safe square.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'Move diagonally away from the b-file and make sure your bishop doesn\'t land on another attacked square.','Your bishop is safe. No black piece can capture him straight away.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'The black pawn on f5 attacks your rook. With your rook, capture a black piece so that your rook is safe.','e4e7','The rook can go up to the knight.','Your rook captures the knight on e7. The black pawn can\'t capture your rook there.') ]},
 {id:'schaak',title:'Spotting check and getting out of it',icon:'♚',intro:'You\'re in check when your king is under attack. You must get out of check straight away. You can do that by moving your king, capturing the attacker or putting a piece between the attacker and your king.',rule:'Are you in check? Make sure your king is safe after your move.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Which black piece is giving check?','e7','Follow the straight line from your king.','The rook on e7 attacks the king on e1.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Bring your king to a safe square.',['e1d1','e1d2','e1f1','e1f2'],'Move the king to the left or to the right.','Your king is no longer on the black rook\'s line and is safe.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Use your bishop to stop the check. Move him to e5.','c3e5','The bishop can step in between the black rook and your king.','The bishop stands between the black rook and the white king. The king is no longer in check.') ]},
 {id:'mat',title:'Your first checkmate',icon:'♛',intro:'Checkmate means that the king is in check and that no legal move can stop it. The game is then over. In stalemate the king isn\'t in check, but the player has no legal move at all. That\'s a tie, also called a draw.',rule:'Checkmate: the king can\'t get away, the attacker can\'t be captured and the attack can\'t be blocked.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Give mate with the queen on g7.','g6g7','The white king protects the queen on g7. Does the black king have anywhere left to go?','Checkmate! The black king can\'t go to h7 or g8 and can\'t capture the queen, because the white king protects her.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Give mate with the rook on a8.','a1a8','The black king is stuck behind his own pawns. Move your rook to the top row.','Your rook gives check along row 8. The king can\'t escape: g8 is under attack and his own pawns are on g7 and h7. This is called back-rank mate.'), 
 quiz('When is it checkmate?',['The king is in check and no move can stop it','The player has no moves but isn\'t in check','The king is in check but can still escape'],0,'In mate the king really is in check.','In checkmate the king is in check and you can\'t fix it any more. If you have no moves but aren\'t in check, it\'s stalemate.') ]},
 {id:'beginstelling',title:'Your first game',icon:'♞',intro:'Start your game by moving a pawn to the middle of the board. Bring out your knights and bishops and make sure your king is safe. You don\'t have to memorise any opening moves yet.',rule:'Before every move, check whether your king or one of your pieces is in danger.',items:[
 move(START,'Move one of White\'s two middle pawns two squares forward.',['e2e4','d2d4'],'Look at the white pawns on d2 and e2.','Your pawn helps to control the middle of the board and makes room for your other pieces.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Put the white knight next to your king, on f3.','g1f3','The knight jumps over its own pawns.','Your knight is in the game and attacks the black pawn on e5.'),
 quiz('What\'s a good habit before every move?',['Bringing the queen out as fast as possible','Checking whether my king or other pieces are under attack','Only looking at your own next move'],1,'What can your opponent do after your move?','By checking what your opponent can capture, you avoid lots of mistakes.') ]},
 {id:'bijzonder',title:'Special rules',icon:'♔',intro:'There are three special moves. Castling: your king moves two squares towards his rook and that rook lands next to him on the other side. Neither may have moved yet and nothing may stand in between. Your king may not be in check, pass over an attacked square or end up on one. Promotion: a pawn on the last row turns into a queen, rook, bishop or knight. En passant: if an enemy pawn moves two squares forward on its first move and lands next to your pawn, you may immediately capture that pawn diagonally, as if it had moved only one square.',rule:'Castling, promotion and en passant have their own rules.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Castle short: move the white king two squares to the right.','e1g1','Click e1, then g1. The rook moves to f1 by itself.','The king ends up safely on g1 and the rook lands on f1. The way was clear and the king didn\'t pass over an attacked square.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Move the white pawn to the last row and turn it into a queen.','e7e8q','Move the pawn to e8. In this exercise it automatically turns into a queen.','The pawn reaches the last row and becomes a queen. In a real game you can also choose a rook, bishop or knight.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Black has just moved its pawn two squares, from d7 to d5. Capture that pawn en passant with your white pawn.','e5d6','Move your white pawn diagonally to the empty square d6, as if the black pawn had moved only one square forward.','The black pawn on d5 is captured. En passant is only allowed on your very next move after the two-square pawn move.') ]},
 {id:'vork',title:'A first double attack',icon:'♞',intro:'With a double attack you attack two pieces with a single move. A knight is great at that. If one of the pieces is the king, your opponent has to deal with the check first.',rule:'Attack two pieces at once with one safe move.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Put the knight on d6 and attack the black king and rook.','e4d6','See which two black pieces your knight attacks from d6.','Your knight attacks the king on f7 and the rook on e8. Black has to deal with the check first.'), 
 quiz('Why is a double attack so useful?',['Your opponent can often save only one target','You may capture two pieces at once','You may capture the king'],0,'Each player may make only one move.','Your opponent can often save only one piece. So you can sometimes capture the other one.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Place your knight so that it attacks the black king and rook at the same time.','b5c7','From c7 the knight can reach both a8 and e8.','Your knight on c7 gives check to the black king and attacks the rook as well. A double attack like that is called a knight fork.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'Discovered attack',icon:'♝',intro:'Sometimes the real threat comes from the piece behind the one you move. You open a line and attack two things at once. If the front piece also gives check, your opponent has no time to save the queen.',rule:'Look for a piece standing in front of your own rook, bishop or queen. Can it leave with check?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Win the queen with a discovered attack.',['d3h7'],'Your bishop stands in front of your rook. Which bishop move gives check?','The bishop sacrifices itself with check on h7. The king has to react, and meanwhile your rook takes the queen on d6.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Sacrifice your queen! This position was really played: Réti against Tartakower, Vienna 1910.',['d3d8'],'Lure the king to d8. Then see what your bishop and rook can do together.','The king has to capture. Then the bishop leaves with double check, and it\'s mate in two more moves.'),
 quiz('Why is double check so strong?',['You get to make two moves','Only a king move can help','You always win the queen'],1,'Can you capture or block two attackers at once?','Capturing or blocking works against only one attacker. With two at once, the king himself has to move.')]},
 {id:'spies',pro:true,title:'The skewer',icon:'♜',intro:'In a skewer you attack an important piece with another one behind it on the same line. The front piece has to move, and then you take the one behind. It\'s a pin the other way round.',rule:'Is the king lined up with another piece? Then give check along that line.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Give check and win the queen.',['a1e1'],'The king and the queen are both on the e-file.','The king has to leave the file, and your rook takes the queen on e8.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Win the rook with your bishop.',['b1a2'],'Draw a diagonal through the king to the rook. Where does it start?','From a2 your bishop gives check. When the king moves, the rook on g8 is yours.'),
 quiz('What\'s the difference between a pin and a skewer?',['In a skewer the more important piece is in front','Only a knight can skewer','There is no difference'],0,'See which piece is in front.','In a pin the lesser piece is in front and can\'t leave. In a skewer the bigger piece is in front and has to leave.')]},
 {id:'lokken',pro:true,title:'Decoy and deflection',icon:'♛',intro:'Sometimes you sacrifice a piece to lure an enemy piece to a bad square, or away from an important job. The sacrifice costs points, but what follows is worth far more.',rule:'Ask yourself: on which square do I want the king or queen?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Mate in two. Do you dare?',['c4g8'],'The king is stuck in the corner. Only g8 is free. Fill that square!','The rook has to take the queen on g8. Now the king is boxed in and your knight mates on f7. This is called smothered mate.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Win the queen with a rook sacrifice.',['h1h8'],'The king is protecting his queen. Lure him away.','The king has to capture on h8 and leaves his queen alone. You take her on f8, with check.'),
 quiz('You offer a piece. When is it a good sacrifice?',['When it looks pretty','When your opponent isn\'t paying attention','When you\'ve already seen what comes next'],2,'A sacrifice isn\'t a gamble.','First work out what happens if the sacrifice is accepted, and also if it\'s refused.')]},
 {id:'bewaker',pro:true,title:'Removing the defender',icon:'♞',intro:'A well-protected piece looks safe. But who is protecting it? Capture that defender or chase it away, and suddenly the piece is on its own.',rule:'For every protected piece, ask: who is the guard, and can I capture it?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Win a piece by capturing the guard first.',['b5c6'],'Your knight wants to capture on d4. Who protects that square?','The knight on c6 was the only guard. Black can\'t both recapture and save the bishop.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','Mate in two: who guards h7?',['d5f6'],'Your queen and bishop both look at h7. One knight is holding them off.','You capture the guard on f6. Whatever Black recaptures with, your queen mates on h7.'),
 quiz('A piece is attacked once and protected once. How do you win it?',['Capture right away','Add an attacker, or remove the guard','Wait until it leaves'],1,'Count the attackers and the guards.','You only win the piece when there are more attackers than guards.')]},
 {id:'tussen',pro:true,title:'The in-between move',icon:'♞',intro:'Your opponent captures something and expects you to recapture at once. But do you have to? Sometimes there\'s a stronger move first: check, mate or an even bigger threat. Then you still recapture.',rule:'Before you recapture: is there a check first?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','Black has just taken your queen. Don\'t recapture: mate in two!',['c4f7'],'Three minor pieces are ready around the king. Start with a check on f7.','The king can only go to e7, and then the knight mates on d5. This is the famous Légal\'s mate.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','The queens have just been traded and you may recapture. But there\'s something better first.',['d5e7'],'Which piece can capture and give check?','Your knight first takes the bishop on e7 with check. Then you calmly take the queen on d1. A whole piece up!'),
 quiz('Why does an in-between move usually come with check?',['Your opponent has to answer a check','A check is worth extra points','Otherwise the move is illegal'],0,'What must your opponent do when in check?','In check, your opponent has no time to carry out a threat of their own. So you lose nothing.')]},
 {id:'rij',pro:true,title:'The weak back rank',icon:'♜',intro:'After castling the king often sits behind three pawns. Safe, but also locked in! If a rook or queen lands on the back rank, it\'s mate. So everything depends on who guards that rank.',rule:'Make a little escape hole for your king in time, for example with the h-pawn.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Mate in two, with a queen sacrifice.',['b2b8'],'Who guards b8? And who is backing you up from b1?','The rook has to take on b8, and your rook recaptures with mate.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','Mate in two again. Dare to do it once more?',['e2e8'],'The black queen has to guard the back rank all by herself.','Your queen sacrifices herself on e8. After the capture comes your rook, and the king has no escape hole.'),
 quiz('How do you prevent back-rank mate?',['Bring your king to the centre','Trade all rooks, whatever the cost','Move a pawn in front of the king one square'],2,'The king needs a way out.','Such an escape hole costs one move and can save the whole game later. Do it when nothing is urgent.')]},
 {id:'aanval',pro:true,title:'Attacking the king',icon:'♝',intro:'The best attack isn\'t made with one piece but with three or four. First bring them close to the king. Only then smash the wall of pawns, sometimes with a sacrifice.',rule:'Count the attackers and defenders around the king. Do you have more? Then be bold.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','The Greek gift: sacrifice your bishop.',['d3h7'],'Your knight can go to g5 next and your queen to h5. How do you lure the king out?','After the capture on h7 comes a knight check on g5. Then your queen joins in and the king has no wall left.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','The king went back to g8. Bring in your queen!',['d1h5','d1d3'],'From which square does your queen threaten mate on h7?','Now mate on h7 is threatened, and Black has to give up a lot of material to stop it.'),
 quiz('When is the Greek gift usually strong?',['Always, once the king has castled','When my knight and queen can both join in fast','When I\'m behind'],1,'A bishop alone won\'t give mate.','Without help you\'ve simply given away a bishop. So calculate first: knight to g5, queen to h5, and then what?')]},
 {id:'eind',pro:true,title:'Endgame: king and pawn',icon:'♚',intro:'When almost everything is off the board, the king becomes a fighter. Put him in front of your pawn, directly facing the other king with one square in between. If it\'s your opponent\'s move, he has to give way. That\'s called the opposition.',rule:'King first, pawn behind.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Only one move wins. Which one?',['d2e3'],'Put your king directly opposite the black king.','On e3 you have the opposition. Black has to step aside, and your king walks forward.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Three against three, and no king can help any more. Break through!',['b5b6'],'Sacrifice the middle pawn first.','Whichever pawn Black captures with, a road opens up. One of your pawns will queen.'),
 quiz('Where does your rook belong in an endgame with a passed pawn?',['Behind the passed pawn','In front of the passed pawn','Next to the king'],0,'The further the pawn runs, the more room the rook gets. From which side?','From behind, your rook pushes the pawn and gains room with every step. In front, it\'s just in the way.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','Blub! What a lovely tiled floor. Where can my UFO land?','Every little box has a name, Blub: a letter and a number. If you know it, you always find your landing spot.'],
 toren:['bliep','Bleep. Question: can the rook cut corners?','No, Bleep. A rook runs like a train: straight ahead or sideways. Turning a corner costs another move.'],
 loper:['vonk','GRRR! Why can\'t that bishop just go STRAIGHT?','Because diagonals are his superpower, Spark. And do you know what\'s funny? His whole life long, he never sets foot on the other colour.'],
 dame:['kosma','We suspect the queen can do anything. She is royalty, after all.','Almost anything, Your Majesty. Straight and diagonally, as far as she likes. But she can\'t jump.'],
 paard:['kwak','Crooaak! Finally a piece that can jump! How far does it jump?','Always the same distance, Croak: two squares straight and one to the side. Can you see the letter L?'],
 koning:['piep','Why does the king only take one step? Is he a little scared too?','Mostly he\'s careful, Squeak. If he gets caught, the game is over. So he watches where he walks.'],
 pion:['blub','So tiny! Does a pawn actually do anything, blub?','Small pawn, big dreams, Blub. If it makes it across, it can become a queen.'],
 materiaal:['bliep','Calculation: three pawns are prettier than one rook. Is that correct?','Count the points, Bleep: three pawns are 3 points, a rook is 5. I thought you were good at sums?'],
 dreiging:['piep','How do I know if something scary is coming?','Good question, Squeak. After every move by the other side, ask: which of my pieces can they capture now?'],
 veilig:['vonk','I ALWAYS capture! EVERYTHING! That\'s clever, right?','Only if nobody captures back, Spark. Look first, then bite.'],
 verdedigen:['piep','When they attack my knight, I\'d rather run away very fast. Is that allowed?','Of course, Squeak. Running is allowed. But you can also hit back, or put something in between.'],
 schaak:['oehoe','A classic question, colleague: in how many ways can one escape from check?','Three, professor: run, capture or block. There are no others.'],
 mat:['kosma','We want the other king. May we capture him?','No need, Your Majesty. If he has nowhere left to go, you\'ve already won. That\'s called checkmate.'],
 beginstelling:['oehoe','My pupils like to start with the edge pawn. What do you advise?','The middle, professor. And then the knights and bishops. A sleeping army doesn\'t win.'],
 bijzonder:['blub','Blub?! The king and the rook moving at the same time? Isn\'t that cheating?','It really is allowed, Blub. Once per game, and only if the way is clear and safe. That\'s castling.'],
 vork:['kwak','Croak! Can my knight go after two snacks at once?','It can, Croak. And the other side can only save one. That\'s why we call it a fork!'],
 aftrek:['fabiaan','First you watch my left hand… and then your queen is gone! What\'s that trick called in chess?','A discovered attack, Fabian. Everyone watches the piece that moves, and the one behind it strikes.'],
 spies:['joris','In our kitchen they put everything on a skewer. Can you do that with chess pieces too?','Certainly. Two pieces on one line, and your rook is the skewer. The front one runs, the back one is yours.'],
 lokken:['isabeau','Three princes came to my tower. I left a cake on the stairs. Guess where they ended up?','Exactly where you wanted them. That\'s a decoy, Princess. On the board, the cake is called a sacrifice.'],
 bewaker:['machteld','They whisper that the bishop is only safe because the knight watches over him. Is that true?','Quite true, Mathilda. So send the knight away, and the bishop has nobody left.'],
 tussen:['zwart','I am struck. I do not strike back. Not yet.','Very wise, dark colleague. First the move nobody expects, then the bill.'],
 rij:['roderik','My gate has three men at the front! What could possibly go wrong?','The back door, Roderick. If nobody stands there, the enemy walks right in.'],
 aanval:['kosma','We wish to storm a palace. How many starships shall we send?','One is too few, Majesty. Three makes an attack. Gather first, then go through the wall.'],
 eind:['anselmus','There\'s hardly anything left on the board. Shall we pray, or have some cheese?','It\'s only just beginning, Brother. The king pulls on his boots and marches forward himself.']
};
const huntTexts={
 toren:['Star hunt with the rook','Grab all the stars. Can you do it in as few moves as possible?'],loper:['Diagonal star hunt','Grab all the stars with your bishop. Sometimes a detour is the shortest way.'],
 dame:['Royal star hunt','Grab all the stars with your queen. Which one first?'],paard:['Jumping to the stars','Grab all the stars with your knight. Count your L-shaped jump every time.'],
 koning:['Past the guards','Walk your king to the star. Stay away from squares that are under attack!'],pion:['All the way across','Eat all the black pieces with your pawn. It only captures diagonally forward.'],
 materiaal:['Eat everything','Capture all the black pieces in as few moves as possible.'],dreiging:['Sneak past the guards','Grab the stars, but never land on a square that\'s under attack.'],
 veilig:['Look first, then bite','Capture everything. Careful: some pieces are guarded. Which one goes first?'],verdedigen:['The knight escapes','Take your knight past the guards to the stars.'],
 schaak:['The king on the run','Walk your king to the star without ever being in check.'],vork:['Hungry knight','Capture all the black pieces with your knight. Choose your jumps well.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Help Blub land',prompt:'Tap the square where Blub\'s UFO has to land.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Mate master','Give checkmate in one move, four times.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'The pawn on h3 protects a square right next to the king.','The queen gives mate, protected by the pawn on h3.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'The queen guards the b-file. Which piece can give check on the a-file?','The rook gives check and the queen takes away all the escape squares.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Look for a check with your bishop.','The bishop gives check and the king has nowhere left to go.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'Your knight jumps over everything. From where does it attack the king?','The knight gives mate: every escape square is occupied or guarded.']]],
 beginstelling:['Build your army','Play the first four moves of a good game. Black replies each time.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Move the pawn in front of your king two squares forward.','You take the middle and give your bishop and queen some room.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'Which knight can attack the pawn on e5?','Your knight joins in and attacks something right away.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Now your bishop. Bring him to an active square, on row 4 or 5.','Your bishop is active and your king can castle soon.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Bring your king to safety: two squares to the right.','Your king is safe and your rook has joined in. That\'s how a strong game begins!']]],
 bijzonder:['Tricks of the knights','Make four special moves.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Castle the other way: the king moves two squares to the left.','This is castling long: the rook lands on d1, next to the king.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'A pawn may also reach the other side by capturing.','You capture the knight and get a new queen.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'Black just played h7 to h5. Capture that pawn as if it were on h6.','En passant: only allowed right after the two-square jump.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Now you are Black. The black king can castle too.','Castling short for Black: king to g8, rook to f8.']]],
 aftrek:['Open the curtain','Win three times with a discovered attack.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'Which knight move gives check and opens your rook\'s line?','The knight gives check on g6. If Black takes it, your rook takes the queen on e7.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Find the square from which your knight attacks the king on h7.','Check on f6, and your rook looks straight at the queen on d7.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'This is Réti\'s game, one move later. Which bishop move gives double check and leaves no way out?','Double check! If the king goes to c7, your bishop mates on d8. If he goes to e8, your rook does it.']]],
 spies:['On the skewer','Three positions. Look straight along the line.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Your pawn is ready to queen, but your rook is in the way. Let Black take the pawn!','If Black takes the pawn on a7, you check on h7 and win the rook. If not, you get a queen.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'The king and the rook share the top rank.','Check on b8. The king steps aside and you take the rook on h8.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Your bishop is looking for the long diagonal.','Check on b2. The queen on g7 is right behind the king, and she\'s yours.']]],
 lokken:['Come over here','Two lures. Once you play Black.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Offer your rook on the top rank. Where does the queen end up, and what can your knight do then?','The queen captures on c8, and your knight on e7 forks king and queen.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'Remember the smothered mate? Now with Black.','The rook has to capture on g1, and your knight mates on f2.']]],
 bewaker:['No bodyguard','Remove the guard twice. You play Black.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'The bishop on d5 is protected by only one piece.','Without the knight on c3 the bishop on d5 is unprotected. White can do only one thing at a time.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'Your queen on h5 and your bishop on d6 want to get to h2.','The guard on f3 is gone. Your queen mates on h2.']]],
 tussen:['Just one thing first','Two in-between moves. Once you play Black.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'Légal\'s mate, the last move. Your knight on c3 gets to finish it.','Mate on d5, while the black bishop still stands proudly on d1, on your queen\'s square.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'White has just taken your queen on d8. Can your knight do something else first?','Your knight takes the bishop on e2 with check. The queen on d8 isn\'t going anywhere.']]],
 rij:['Knock, knock!','Win twice thanks to the back rank.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'The queen on c4 seems protected by the rook on c8. But can that rook really leave?','If the rook recaptures on c4, your queen mates on b8.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'The queens and rooks face each other on the c-file. Work out the whole exchange!','You give your queen for two rooks, and then you threaten mate on c8 as well. Black falls short.']]],
 aanval:['The finishing blow','Three famous mates. Sacrifice away.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Your knight covers g8 and g6. How do you open the h-file for your rook?','The king takes on h7, your rook swings to h4: mate. This is called Anastasia\'s mate.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, Paris 1858, played in a box at the opera. Sacrifice your queen!','The knight has to take on b8, and your rook mates on d8. Perhaps the most famous game ever.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Your queen and knight aim at the same square.','Mate on h7. The knight protects your queen, so the king can do nothing.']]],
 eind:['Every step counts','Four endgames, each with only one good move.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Look for the opposition.','On e4 you directly face the black king on e6. He has to give way.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Forget your pawn for a moment. Which king move holds back the black king?','Your king is in front of the pawn and the black king can\'t get through.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'Again only one good move. The pawn mustn’t run yet.','On d3 you take the opposition against the king on d5.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'A miracle by Réti from 1921. Your pawn seems lost and theirs unstoppable. Yet it\'s a draw!','Your king walks diagonally and approaches both pawns at once. He always reaches one of the two goals.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'I\'m a complete beginner',desc:'I\'m learning the board, the pieces and the rules.',start:0,tag:'Start from scratch',icon:'♟'},
 {title:'I know how the pieces move',desc:'I\'m practising capturing and protecting pieces.',start:7,tag:'Learn to play safely',icon:'♜'},
 {title:'I want to do a bit more',desc:'I\'m practising check, checkmate, first moves and double attacks.',start:11,tag:'Simple tactics',icon:'♞'}
];
export const beginnerPaths=paths;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'king',Q:'queen',R:'rook',B:'bishop',N:'knight',P:'pawn'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'This is how it works':j===0?'Lovely, that\'s it!':['Well done!','Nicely found!','Exactly!','Absolutely right!'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'Blub! I\'m looking for square '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='That piece can\'t go there.';game.mood='denk';render(false);return}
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
  oops:{joris:'Uh-oh. That doesn\'t smell right.',anselmus:'You are forgiven.',fabiaan:'Missed! Funny, though.',machteld:'I saw nothing.',roderik:'Bah! Again!',isabeau:'Close. Prince number two did that as well.',zwart:'No.',blub:'Blub? Not quite.',piep:'Ooh… almost.',kwak:'Quack, missed the jump!',bliep:'Bleep. Different move required.',vonk:'Grr! Again!',oehoe:'Almost, dear pupil.',kosma:'No. Try it more royally.'},
  start:{joris:'Off we trot!',anselmus:'Gently now, my child.',fabiaan:'Ladies and gentlemen, watch closely!',machteld:'I\'m watching. Everyone is watching.',roderik:'CHARGE!',isabeau:'Think first. It helps.',zwart:'Begin. The ravens are watching.',blub:'Blub, zoom away!',piep:'Gently now, all right?',kwak:'Hop hop, ready to go!',bliep:'Bleep. Game loaded.',vonk:'ATTACK!',oehoe:'Look first, dear pupil.',kosma:'Surprise us, earthling.'},
  good:{joris:'Got it! That earns an apple.',anselmus:'Hallelujah. Softly.',fabiaan:'Ta-da!',machteld:'I\'ll be telling people.',roderik:'THAT\'S HOW IT\'S DONE!',isabeau:'Sensible.',zwart:'Good.',blub:'Blub, gotcha!',piep:'Squeak, clever!',kwak:'Croaak! Yummy!',bliep:'Bleep. Target reached.',vonk:'HA! Another one!',oehoe:'Very good.',kosma:'Not bad at all.'},
  caught:{blub:'Oops blub, caught!',piep:'Eeek! He saw you!',kwak:'Quack! Quick, go back!',bliep:'Alarm. Square guarded.',vonk:'OW! That burns!',oehoe:'Ah, a guard.',kosma:'Tut tut. Guarded territory.'},
  win:{joris:'I\'m off to the stable to tell everyone!',anselmus:'A small miracle. And you did it.',fabiaan:'Standing ovation!',machteld:'By supper everyone will know.',roderik:'VICTORY!',isabeau:'Finally, someone who thinks.',zwart:'You have my respect. And a rose.',blub:'Blub blub hooray!',piep:'Squeak squeak, yippee!',kwak:'Crooaak! Somersault!',bliep:'Bleep! Confetti!',vonk:'ROAAAR! YEEES!',oehoe:'Excellent work!',kosma:'We applaud. Softly.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Oops, this is '+sq(i)+'. I\'m looking for '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'Blub has landed. All five squares found!':'Five out of five without a single mistake. You\'re a real air traffic controller!';render(false);party();return}
  game.say='Landed! Now on to '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Your '+pieceNames[game.s.b[from]]+' can\'t go there. The dots show where it can.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Against '+sq(i)+' you could be captured. Which black piece is guarding that square?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='You can\'t make it from here any more. Feel free to restart this round.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='Take a look at the marked square.'}else game.note='Restart this round, then you\'ll make it.';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'white ':'black ')+pieceNames[p.toUpperCase()]:star?' star':'');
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
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'white ':'black ')+pieceNames[p.toUpperCase()]:' empty'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'You\'re playing White.':'You\'re playing Black.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' of 3 crowns">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Game'+(hunt?' · round '+(game.round+1)+' of '+q.rounds:' · '+game.at+' of '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'move':'moves')+' · possible in <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'Game complete!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Your crowns per round:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>Round won!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'It can\'t be done faster!':game.crowns[game.round]?'Can you also do it in '+game.par+' moves?':'Now try it yourself.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Done ›':'Next lesson ›')+'</button><button id="bretry" class="secondary">Play again</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Next round ›</button>'+(ser?'':'<button id="hagain" class="secondary">Again</button>')
     :hunt?'<button id="hhint" class="secondary">Give me a tip</button>'+(ser?'':'<button id="hagain" class="secondary">Again</button>')+'<button id="hshow" class="ghost">Show me how</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Solved':q.kind==='move'?(position.c==='w'?'White to move':'Black to move'):'Look at the board')+'</strong><span>White at the bottom</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'white ':'black ')+pieceNames[p.toUpperCase()]:' empty');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Tap your piece first, then the target square.':q.kind==='tap'?'Tap the square we\'re asking for.':'Read the position and choose an answer.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','Almost!','Take another look at the board. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Choose your own piece first','Tap the piece you want to move.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','That move isn\'t allowed.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','That move is allowed, but it isn\'t the solution.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Try once more',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','Tip',q.hint+(q.kind==='move'&&hint===2?' The target square is now marked.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Practise together':'It\'s your turn',body:j===0?'Read the explanation and follow the marked squares.':'Choose your answer or play a move.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ My quest':'‹ All beginner lessons')+'</button><span>'+(range?range.list.length>1?'Part '+(range.at+1)+' of '+range.list.length:'Lesson':'Lesson '+(l+1)+' of '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Example':isGame(lesson.items[i])?'♛ Game':'Exercise '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="Sir Chesselot in armour"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Hide explanation':'Show explanation')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Remember:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Read aloud</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Guided example':'Exercise '+j+' of '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Continue my quest ›':j+1===lesson.items.length?(l+1===lessons.length?'To the overview':'Next lesson ›'):'Next exercise ›')+'</button><button id="bretry" class="secondary">Do it again</button>':'<button id="bhint" class="secondary">Give me a tip</button><button id="bsolution" class="ghost">Show solution</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Solved with help.':'Solved on your own.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Hide explanation':'Show explanation';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">The Village Fair</h2><span>♛ '+won+' of '+max+' crowns</span></div><p class="games-intro">The fewer moves or mistakes, the more crowns.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ played':'not played yet')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

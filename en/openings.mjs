// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-en.json aan.
// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Italian Game','w','White quickly brings out the knights and bishops and can then castle.',true,[
lesson('The first moves','Start with e4 and bring your knight and bishop into the game.','Take space in the middle. Bring out your pieces before you attack.',[
['e2e4','White puts a pawn in the middle and makes room for the bishop.'],['e7e5','Black takes space in the centre too.'],['g1f3','The knight attacks e5.'],['b8c6','Black defends e5 and develops.'],['f1c4','The bishop attacks the pawn on f7, which is only protected by the black king.']]),
lesson('Quiet Italian','First bring your pieces out safely.','Strengthen e4 with d3; castle and keep developing.',[
['e2e4','Take space.'],['e7e5','Black replies in the centre.'],['g1f3','Bring out your knight and attack the pawn on e5.'],['b8c6','Black defends.'],['f1c4','Develop the bishop.'],['f8c5','Black chooses the Giuoco Piano.'],['d2d3','Support e4 and open the c1-bishop.'],['g8f6','Black brings out the knight.'],['e1g1','Castle.'],['d7d6','Black supports e5.'],['c2c3','Prepare the pawn move to d4.'],['e8g8','Black castles too.'],['f1e1','The rook supports e4.']]),
lesson('Two Knights: a calm answer','Black develops this knight earlier.','The black knight on f6 attacks your pawn on e4. Protect that pawn with d3.',[
['e2e4','White puts a pawn in the middle.'],['e7e5','Black also puts a pawn in the middle.'],['g1f3','Pressure on e5.'],['b8c6','Defend e5.'],['f1c4','The bishop attacks the pawn on f7.'],['g8f6','The second black knight attacks e4.'],['d2d3','Defend e4.'],['f8c5','Black develops the bishop.'],['e1g1','Bring your king to safety.'],['d7d6','Black reinforces e5.'],['c2c3','With c3 you prepare d4 and free c2 for the bishop.']])
]),
family('london','London System','w','A fixed set-up for White in which you bring the bishop to f4 early.',true,[
lesson('Learn the set-up','Start with the pawn to d4, the knight to f3 and the bishop to f4.','Put the bishop on f4 first and only then play e3. Keep watching Black\'s moves.',[
['d2d4','Occupy the centre.'],['d7d5','Black does the same.'],['g1f3','Develop the knight.'],['g8f6','Black brings out the knight.'],['c1f4','The bishop stands on f4, outside your own pawn chain, and has room to move.']]),
lesson('The fixed set-up','Put your pawns on d4, e3 and c3.','Support your pawn on d4 with e3 and c3. Bring out your bishop and castle as soon as you can.',[
['d2d4','White puts a pawn in the middle.'],['d7d5','Black replies.'],['g1f3','Knight to an active square.'],['g8f6','Black brings out the knight.'],['c1f4','White puts the bishop on f4 before e3 blocks its way.'],['e7e6','Black opens the f8-bishop.'],['e2e3','Support d4.'],['f8d6','Black attacks the bishop.'],['f4g3','You keep your bishop. If Black captures it on g3, your pawn can recapture on h2.'],['e8g8','Black castles.'],['f1d3','Put the bishop on d3, where it looks towards h7.'],['c7c5','Black attacks the pawn on d4.'],['c2c3','Strengthen d4.'],['b8c6','Black brings out the other knight.'],['e1g1','White castles.']]),
lesson('When Black plays ...c5 right away','Pay attention to Black\'s moves and adjust your plan.','Watch the attack on d4. If the black queen goes to b6, she can also attack your pawn on b2.',[
['d2d4','White puts a pawn in the middle.'],['d7d5','Black takes space.'],['g1f3','Bring out the white knight.'],['g8f6','Black brings out the knight.'],['c1f4','White brings the bishop to f4.'],['c7c5','Black attacks d4.'],['e2e3','Support d4.'],['b8c6','The black knight attacks the pawn on d4.'],['c2c3','Reinforce your centre.'],['d8b6','The queen attacks b2.'],['d1b3','The white queen protects b2 and offers to trade queens.']])
]),
family('caro','Caro-Kann','b','With c6, Black prepares the pawn move to d5.',true,[
lesson('The basic idea','Answer e4 with c6 and d5.','Attack the white pawn on e4 with d5, protected by the pawn on c6.',[
['e2e4','White occupies the centre.'],['c7c6','Prepare ...d5.'],['d2d4','White builds a strong centre.'],['d7d5','Attack e4.']]),
lesson('Advance Variation','Learn the set-up after 3.e5.','Bring your bishop from c8 to f5 before you play e6. Later, attack d4 with c5.',[
['e2e4','White puts a pawn in the middle.'],['c7c6','Prepare ...d5.'],['d2d4','White gains space in the centre.'],['d7d5','The black pawn on d5 attacks the white pawn on e4.'],['e4e5','White advances the pawn and takes more space in the middle.'],['c8f5','Develop the bishop before ...e6.'],['g1f3','White develops.'],['e7e6','Strengthen d5.'],['f1e2','White develops calmly.'],['c6c5','The black pawn on c5 attacks the white pawn on d4.'],['e1g1','White castles.'],['b8c6','Develop the knight and increase the pressure.']]),
lesson('Classical Variation','White defends e4 with the knight on c3 and later recaptures on e4.','Put your bishop on f5, attack the white knight and get your pieces ready to castle.',[
['e2e4','White puts a pawn in the middle.'],['c7c6','Preparation.'],['d2d4','White occupies the centre.'],['d7d5','Attack e4.'],['b1c3','White defends e4.'],['d5e4','Black trades in the centre.'],['c3e4','White recaptures.'],['c8f5','Develop and attack the knight.'],['e4g3','The knight steps aside.'],['f5g6','Keep the bishop.'],['h2h4','White tries to gain space.'],['h7h6','Free h7 so your bishop can go there if needed.']])
]),
family('sicilian','Sicilian Defence','b','Black answers e4 with c5 instead of e5. That gives a different set-up from White\'s.',true,[
lesson('Why ...c5?','See why Black plays c5 instead of e5.','Attack the square d4 with the pawn on c5 and keep your e-pawn at home for now.',[
['e2e4','White occupies the centre.'],['c7c5','Black attacks the square d4 with the pawn on c5.'],['g1f3','White prepares d4.'],['d7d6','Black controls e5 and frees the c8-bishop.']]),
lesson('Open Sicilian','See how Black trades the pawn on c5 for the white pawn on d4.','Trade your c-pawn for the white d-pawn. Bring out your knights and bishops.',[
['e2e4','White puts a pawn in the middle.'],['c7c5','Challenge d4.'],['g1f3','White develops.'],['d7d6','Prepare to develop.'],['d2d4','White opens the centre.'],['c5d4','Black trades the c-pawn for the white d-pawn.'],['f3d4','White recaptures.'],['g8f6','Attack e4.'],['b1c3','White defends.'],['b8c6','Develop the other knight.'],['f1e2','White brings out the bishop.'],['e7e6','Black strengthens the centre.']]),
lesson('Najdorf: a first plan','Learn why Black plays a6 in the Najdorf.','Use a6 to control the square b5. Later play e5 or e6, depending on how White continues.',[
['e2e4','White puts a pawn in the middle.'],['c7c5','Black controls d4.'],['g1f3','Bring out the white knight.'],['d7d6','The pawn on d6 controls the square e5.'],['d2d4','White opens the centre.'],['c5d4','Black trades.'],['f3d4','White recaptures.'],['g8f6','Develop and attack e4.'],['b1c3','White defends.'],['a7a6','The pawn on a6 controls b5. After this Black can still choose between e5 and e6.'],['f1e2','White chooses a classical development.'],['e7e5','Black challenges the knight on d4.'],['d4b3','White retreats the knight.'],['f8e7','Develop before you castle.']])
]),
family('ruy','Ruy Lopez (Spanish)','w','After e4 and Nf3, White plays the bishop to b5 instead of c4.',false,[
lesson('Discover Bb5','Develop the bishop to b5 instead of c4.','With the bishop on b5, White attacks the knight that protects the pawn on e5.',[
['e2e4','White puts a pawn in the middle.'],['e7e5','Black also puts a pawn in the middle.'],['g1f3','Attack e5.'],['b8c6','Black defends.'],['f1b5','Attack the defender of e5.'],['a7a6','Black attacks the bishop on b5.'],['b5a4','Keep up the pressure.']]),
lesson('Closed Ruy Lopez','Castle and prepare the centre.','Protect e4 with your rook on e1. Then prepare the pawn move to d4 with c3.',[
['e2e4','White puts a pawn in the middle.'],['e7e5','Black also puts a pawn in the middle.'],['g1f3','Bring out the white knight.'],['b8c6','Black defends.'],['f1b5','The bishop attacks the black knight on c6.'],['a7a6','Black attacks the white bishop on b5.'],['b5a4','White keeps up the pressure.'],['g8f6','Black attacks e4.'],['e1g1','Castling.'],['f8e7','Black brings out the bishop.'],['f1e1','Defend e4.'],['b7b5','Black gains space.'],['a4b3','Keep the bishop.'],['d7d6','Black supports e5.'],['c2c3','Prepare d4.']])
]),
family('qg','Queen\'s Gambit','w','Learn how White attacks the black pawn on c4 with d5.',false,[
lesson('The first challenge','Play c4 to attack the black pawn on d5.','White wants to lure the black pawn away from the middle.',[
['d2d4','White puts a pawn in the middle.'],['d7d5','Black occupies the centre.'],['c2c4','Challenge d5.'],['e7e6','Black defends d5.']]),
lesson('Queen\'s Gambit Declined','Bring out your pieces and attack the black pawn on d5.','Put your knight on c3 and your bishop on g5. Play e3 and watch what Black can attack.',[
['d2d4','White puts a pawn in the middle.'],['d7d5','Black replies.'],['c2c4','Challenge d5.'],['e7e6','Black supports d5.'],['b1c3','White increases the pressure on d5.'],['g8f6','Black brings out the knight.'],['c1g5','The bishop on g5 pins the knight on f6 to the black queen.'],['f8e7','The bishop on e7 steps between the knight and the queen. That lets the knight move again without exposing the queen.'],['e2e3','Support d4 and open the f1-bishop.'],['e8g8','Black castles.'],['g1f3','Bring out the white knight.']])
]),
family('french','French Defence','b','With e6, Black prepares the pawn move to d5.',false,[
lesson('The plan in the centre','Prepare d5 with e6.','Attack the white pawn on e4. Later, find a good square for the bishop on c8.',[
['e2e4','White puts a pawn in the middle.'],['e7e6','Prepare ...d5.'],['d2d4','White takes space.'],['d7d5','Black attacks e4.']]),
lesson('Advance Variation','Learn the typical counterattack with ...c5.','Attack the white pawn on d4 with c5 before you start an attack on the king.',[
['e2e4','White puts a pawn in the middle.'],['e7e6','Prepare ...d5.'],['d2d4','White builds a centre.'],['d7d5','Black attacks e4.'],['e4e5','White advances the pawn and takes more space in the middle.'],['c7c5','Black attacks the white pawn on d4.'],['c2c3','White supports d4.'],['b8c6','The black knight attacks d4.'],['g1f3','White develops.'],['d8b6','The black queen attacks the white pawns on b2 and d4.']])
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

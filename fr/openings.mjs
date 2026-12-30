// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-fr.json aan.
// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Partie italienne','w','Les Blancs sortent vite leurs cavaliers et leurs fous, puis peuvent roquer.',true,[
lesson('Les premiers coups','Commence par e4 et mets en jeu ton cavalier et ton fou.','Occupe le centre. Sors tes pièces avant d’attaquer.',[
['e2e4','Les Blancs mettent un pion au centre et libèrent la voie du fou.'],['e7e5','Les Noirs aussi prennent de la place au centre.'],['g1f3','Le cavalier attaque e5.'],['b8c6','Les Noirs défendent e5 et se développent.'],['f1c4','Le fou attaque le pion en f7, protégé seulement par le roi noir.']]),
lesson('L’Italienne tranquille','Mets d’abord tes pièces en jeu, sans danger.','Renforce e4 avec d3 ; roque et continue ton développement.',[
['e2e4','Prends de la place.'],['e7e5','Les Noirs répondent au centre.'],['g1f3','Mets ton cavalier en jeu et attaque le pion en e5.'],['b8c6','Les Noirs défendent.'],['f1c4','Développe le fou.'],['f8c5','Les Noirs choisissent le Giuoco Piano.'],['d2d3','Soutiens e4 et ouvre la voie du fou de c1.'],['g8f6','Les Noirs mettent leur cavalier en jeu.'],['e1g1','Roque.'],['d7d6','Les Noirs soutiennent e5.'],['c2c3','Prépare la poussée en d4.'],['e8g8','Les Noirs roquent aussi.'],['f1e1','La tour soutient e4.']]),
lesson('Défense des deux cavaliers : répondre calmement','Les Noirs sortent plus tôt leur cavalier.','Le cavalier noir en f6 attaque ton pion en e4. Protège ce pion avec d3.',[
['e2e4','Les Blancs mettent un pion au centre.'],['e7e5','Les Noirs mettent aussi un pion au centre.'],['g1f3','Fais pression sur e5.'],['b8c6','Défends e5.'],['f1c4','Le fou attaque le pion en f7.'],['g8f6','Le deuxième cavalier noir attaque e4.'],['d2d3','Défends e4.'],['f8c5','Les Noirs développent le fou.'],['e1g1','Mets ton roi en sécurité.'],['d7d6','Les Noirs consolident e5.'],['c2c3','Avec c3, tu prépares d4 et tu libères c2 pour le fou.']])
]),
family('london','Système de Londres','w','Une mise en place solide pour les Blancs, où ton fou sort tôt en f4.',true,[
lesson('Apprendre la mise en place','Commence par le pion en d4, le cavalier en f3 et le fou en f4.','Mets d’abord le fou en f4 et joue e3 seulement après. Garde un œil sur les coups des Noirs.',[
['d2d4','Occupe le centre.'],['d7d5','Les Noirs font de même.'],['g1f3','Développe le cavalier.'],['g8f6','Les Noirs mettent leur cavalier en jeu.'],['c1f4','Le fou est en f4, devant la chaîne de tes propres pions, et il a de l’espace.']]),
lesson('La mise en place complète','Mets tes pions en d4, e3 et c3.','Soutiens ton pion en d4 avec e3 et c3. Mets ton fou en jeu et roque dès que possible.',[
['d2d4','Les Blancs mettent un pion au centre.'],['d7d5','Les Noirs répondent.'],['g1f3','Cavalier sur une case active.'],['g8f6','Les Noirs mettent leur cavalier en jeu.'],['c1f4','Les Blancs mettent le fou en f4 avant que e3 ne lui barre la route.'],['e7e6','Les Noirs ouvrent la voie du fou de f8.'],['e2e3','Soutiens d4.'],['f8d6','Les Noirs attaquent le fou.'],['f4g3','Tu gardes ton fou. Si les Noirs le prennent en g3, ton pion en h2 peut reprendre.'],['e8g8','Les Noirs roquent.'],['f1d3','Mets le fou en d3, d’où il vise h7.'],['c7c5','Les Noirs attaquent le pion en d4.'],['c2c3','Renforce d4.'],['b8c6','Les Noirs mettent leur autre cavalier en jeu.'],['e1g1','Les Blancs roquent.']]),
lesson('Si les Noirs jouent tout de suite ...c5','Observe les coups des Noirs et adapte ton plan.','Attention à l’attaque sur d4. Si la dame noire va en b6, elle peut aussi attaquer ton pion en b2.',[
['d2d4','Les Blancs mettent un pion au centre.'],['d7d5','Les Noirs prennent de l’espace.'],['g1f3','Mets le cavalier blanc en jeu.'],['g8f6','Les Noirs mettent leur cavalier en jeu.'],['c1f4','Les Blancs mettent leur fou en f4.'],['c7c5','Les Noirs attaquent d4.'],['e2e3','Soutiens d4.'],['b8c6','Le cavalier noir attaque le pion en d4.'],['c2c3','Renforce ton centre.'],['d8b6','La dame attaque b2.'],['d1b3','La dame blanche protège b2 et propose l’échange des dames.']])
]),
family('caro','Caro-Kann','b','Avec c6, les Noirs préparent la poussée en d5.',true,[
lesson('L’idée de base','Réponds à e4 par c6 et d5.','Attaque le pion blanc en e4 avec d5, protégé par le pion en c6.',[
['e2e4','Les Blancs occupent le centre.'],['c7c6','Prépare ...d5.'],['d2d4','Les Blancs bâtissent un centre solide.'],['d7d5','Attaque e4.']]),
lesson('Variante d’avance','Apprends la mise en place après 3.e5.','Amène ton fou de c8 à f5 avant de jouer e6. Plus tard, attaque d4 avec c5.',[
['e2e4','Les Blancs mettent un pion au centre.'],['c7c6','Prépare ...d5.'],['d2d4','Les Blancs prennent de l’espace au centre.'],['d7d5','Le pion noir en d5 attaque le pion blanc en e4.'],['e4e5','Les Blancs avancent leur pion et prennent plus de place au centre.'],['c8f5','Développe le fou avant ...e6.'],['g1f3','Les Blancs se développent.'],['e7e6','Renforce d5.'],['f1e2','Les Blancs se développent tranquillement.'],['c6c5','Le pion noir en c5 attaque le pion blanc en d4.'],['e1g1','Les Blancs roquent.'],['b8c6','Développe le cavalier et augmente la pression.']]),
lesson('Variante classique','Les Blancs défendent e4 avec le cavalier en c3 et reprennent ensuite en e4.','Mets ton fou en f5, attaque le cavalier blanc et prépare tes pièces pour le roque.',[
['e2e4','Les Blancs mettent un pion au centre.'],['c7c6','Préparation.'],['d2d4','Les Blancs occupent le centre.'],['d7d5','Attaque e4.'],['b1c3','Les Blancs défendent e4.'],['d5e4','Les Noirs échangent au centre.'],['c3e4','Les Blancs reprennent.'],['c8f5','Développe-toi et attaque le cavalier.'],['e4g3','Le cavalier se retire.'],['f5g6','Garde le fou.'],['h2h4','Les Blancs cherchent à gagner de l’espace.'],['h7h6','Libère h7 pour que ton fou puisse y aller si besoin.']])
]),
family('sicilian','Défense sicilienne','b','Les Noirs répondent à e4 par c5 au lieu de e5. Leur mise en place devient différente de celle des Blancs.',true,[
lesson('Pourquoi ...c5 ?','Regarde pourquoi les Noirs jouent c5 plutôt que e5.','Attaque la case d4 avec le pion en c5 et laisse pour l’instant ton pion e à sa place.',[
['e2e4','Les Blancs occupent le centre.'],['c7c5','Les Noirs attaquent la case d4 avec le pion en c5.'],['g1f3','Les Blancs préparent d4.'],['d7d6','Les Noirs contrôlent e5 et libèrent le fou de c8.']]),
lesson('Sicilienne ouverte','Regarde comment les Noirs échangent leur pion en c5 contre le pion blanc en d4.','Échange ton pion c contre le pion d des Blancs. Sors tes cavaliers et tes fous.',[
['e2e4','Les Blancs mettent un pion au centre.'],['c7c5','Conteste d4.'],['g1f3','Les Blancs se développent.'],['d7d6','Prépare le développement.'],['d2d4','Les Blancs ouvrent le centre.'],['c5d4','Les Noirs échangent leur pion c contre le pion d des Blancs.'],['f3d4','Les Blancs reprennent.'],['g8f6','Attaque e4.'],['b1c3','Les Blancs défendent.'],['b8c6','Développe l’autre cavalier.'],['f1e2','Les Blancs mettent leur fou en jeu.'],['e7e6','Les Noirs renforcent le centre.']]),
lesson('Najdorf : un premier plan','Apprends pourquoi les Noirs jouent a6 dans la Najdorf.','Avec a6, attaque la case b5. Joue plus tard e5 ou e6, selon la suite des Blancs.',[
['e2e4','Les Blancs mettent un pion au centre.'],['c7c5','Les Noirs contrôlent d4.'],['g1f3','Mets le cavalier blanc en jeu.'],['d7d6','Le pion en d6 contrôle la case e5.'],['d2d4','Les Blancs ouvrent le centre.'],['c5d4','Les Noirs échangent.'],['f3d4','Les Blancs reprennent.'],['g8f6','Développe-toi et attaque e4.'],['b1c3','Les Blancs défendent.'],['a7a6','Le pion en a6 attaque b5. Les Noirs peuvent encore choisir entre e5 et e6.'],['f1e2','Les Blancs choisissent un développement classique.'],['e7e5','Les Noirs attaquent le cavalier en d4.'],['d4b3','Les Blancs retirent le cavalier.'],['f8e7','Développe-toi avant de roquer.']])
]),
family('ruy','Partie espagnole (Ruy Lopez)','w','Après e4 et Cf3, les Blancs jouent le fou en b5 au lieu de c4.',false,[
lesson('Découvrir Fb5','Développe le fou en b5 au lieu de c4.','Avec le fou en b5, les Blancs attaquent le cavalier qui protège le pion en e5.',[
['e2e4','Les Blancs mettent un pion au centre.'],['e7e5','Les Noirs mettent aussi un pion au centre.'],['g1f3','Attaque e5.'],['b8c6','Les Noirs défendent.'],['f1b5','Attaque le défenseur de e5.'],['a7a6','Les Noirs attaquent le fou en b5.'],['b5a4','Garde la pression.']]),
lesson('Espagnole fermée','Roque et prépare le centre.','Protège e4 avec ta tour en e1. Prépare ensuite la poussée en d4 avec c3.',[
['e2e4','Les Blancs mettent un pion au centre.'],['e7e5','Les Noirs mettent aussi un pion au centre.'],['g1f3','Mets le cavalier blanc en jeu.'],['b8c6','Les Noirs défendent.'],['f1b5','Le fou attaque le cavalier noir en c6.'],['a7a6','Les Noirs attaquent le fou blanc en b5.'],['b5a4','Les Blancs gardent la pression.'],['g8f6','Les Noirs attaquent e4.'],['e1g1','Le roque.'],['f8e7','Les Noirs mettent leur fou en jeu.'],['f1e1','Défends e4.'],['b7b5','Les Noirs gagnent de l’espace.'],['a4b3','Garde le fou.'],['d7d6','Les Noirs soutiennent e5.'],['c2c3','Prépare d4.']])
]),
family('qg','Gambit dame','w','Apprends comment les Blancs attaquent le pion noir en c4 avec d5.',false,[
lesson('Le premier défi','Joue c4 pour attaquer le pion noir en d5.','Les Blancs veulent attirer le pion noir loin du centre.',[
['d2d4','Les Blancs mettent un pion au centre.'],['d7d5','Les Noirs occupent le centre.'],['c2c4','Conteste d5.'],['e7e6','Les Noirs défendent d5.']]),
lesson('Gambit dame refusé','Mets tes pièces en jeu et attaque le pion noir en d5.','Mets ton cavalier en c3 et ton fou en g5. Joue e3 et regarde ce que les Noirs peuvent attaquer.',[
['d2d4','Les Blancs mettent un pion au centre.'],['d7d5','Les Noirs répondent.'],['c2c4','Conteste d5.'],['e7e6','Les Noirs soutiennent d5.'],['b1c3','Les Blancs augmentent la pression sur d5.'],['g8f6','Les Noirs mettent leur cavalier en jeu.'],['c1g5','Le fou en g5 cloue le cavalier en f6 contre la dame noire.'],['f8e7','Le fou en e7 se place entre le cavalier et la dame. Le cavalier peut alors bouger de nouveau sans exposer sa dame.'],['e2e3','Soutiens d4 et ouvre la voie du fou de f1.'],['e8g8','Les Noirs roquent.'],['g1f3','Mets le cavalier blanc en jeu.']])
]),
family('french','Défense française','b','Avec e6, les Noirs préparent la poussée en d5.',false,[
lesson('Le plan au centre','Prépare d5 avec e6.','Attaque le pion blanc en e4. Cherche plus tard une bonne case pour le fou de c8.',[
['e2e4','Les Blancs mettent un pion au centre.'],['e7e6','Prépare ...d5.'],['d2d4','Les Blancs prennent de l’espace.'],['d7d5','Les Noirs attaquent e4.']]),
lesson('Variante d’avance','Apprends la contre-attaque typique avec ...c5.','Attaque le pion blanc en d4 avec c5 avant de lancer une attaque contre le roi.',[
['e2e4','Les Blancs mettent un pion au centre.'],['e7e6','Prépare ...d5.'],['d2d4','Les Blancs bâtissent le centre.'],['d7d5','Les Noirs attaquent e4.'],['e4e5','Les Blancs avancent leur pion et prennent plus de place au centre.'],['c7c5','Les Noirs attaquent le pion blanc en d4.'],['c2c3','Les Blancs soutiennent d4.'],['b8c6','Le cavalier noir attaque d4.'],['g1f3','Les Blancs se développent.'],['d8b6','La dame noire attaque les pions blancs en b2 et d4.']])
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

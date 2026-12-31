import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import readline from 'node:readline';
import {fileURLToPath} from 'node:url';
const workers=new Set();
globalThis.Worker=class{
 constructor(url){this.proc=spawn(process.execPath,[fileURLToPath(url)],{stdio:['pipe','pipe','pipe']});workers.add(this);readline.createInterface({input:this.proc.stdout}).on('line',data=>this.onmessage?.({data}));this.proc.stderr.on('data',d=>process.stderr.write(d));this.proc.on('error',()=>this.onerror?.())}
 postMessage(m){this.proc.stdin.write(m+'\n')}
 terminate(){workers.delete(this);this.proc.kill()}
};
import {families,openingLessons,mergeOpeningProgress,nextOpening} from '../openings.mjs';
let html=readFileSync(new URL('../vertaling/bron.html',import.meta.url),'utf8');
let source=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
assert(html.includes('sha256-'+createHash('sha256').update(source).digest('base64')));
const nodes=new Map();
class Elem {
 constructor(){this.innerHTML='';this.textContent='';this.hidden=true;this.dataset={};this.style={};this.classList={toggle(){},add(){},remove(){}};}
 focus(){} setAttribute(k,v){this[k]=v} addEventListener(){} querySelector(){return null} querySelectorAll(){return []}
}
function node(k){if(!nodes.has(k))nodes.set(k,new Elem());return nodes.get(k)}
globalThis.document={querySelector:k=>node(k),getElementById:k=>node('#'+k),querySelectorAll:k=>k==='input[name="duelPace"]'?[node("#duelPace")]:[],addEventListener(){}};
globalThis.window={addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false}),history:{replaceState(){}}};
globalThis.location={search:'',pathname:'/',protocol:'file:'};
const store=new Map();Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},configurable:true});
globalThis.confirm=()=>true;
globalThis.fetch=async()=>{throw Error('Network disabled for tests')};
source=(await import('../vertaling/reactie.mjs')).reactieWoorden(source,'nl');source+='\nexport {weekStand,dagBot,themeSkill,adaptPick,puzzleRank,levelApply,personalSet,knightMode,startJoust,record,joustRecord,startLevelTest,toetsSchat,toetsVraag,toetsMaat,sterkteReken,sterkteSamen,sterkteBij,sterkteKaart,sterkteVolgende,levelResult,tierOf,bots,coachTalk,duelOpponentPick,duelHumanMove,duelUndo,journeyOpen,journeyState,journeyChoose,journeyPage,journeyBook,duelEnd,duelPlanTip,duelReport,duelBigMistake,continueAfterMateWarning,startDaily,getMod,duelStart,duelApply,duelPage,assessmentPool,assessmentCategory,assessmentPage,openAssessment,assessmentEvaluate,assessmentMove,assessmentReveal,nextAssessment,gameArchive,restoreArchivedGame,saveCompletedGame,openReplay,duelReplayPick,duelReplayOpen,duelReplayDetailHTML,analyzeReplayMove,partyScoreText,partyImprovementText,startPartyReview,collectLessons,lessonBook,weeklyGame,duelJudgment,lessonMove,beginLessons,verifyPartyLesson,partyLessonSignificant,stockfish,parse,legal,move,play,fen,code,mate,inCheck,START,guideSubmit,startGuide,go,openingProgress,merge,duelChoose,duelEval,picture,openingById,openingLessonCard,skillGoal,earnedBadgeCount,sessionAchievements,DATA};\nexport const state=()=>({guide,guideIndex,guideMode,guideHelp,guideMisses,guideReveal,session,position,history,view,assessment,reviewGame,roundLesson,duel});';
writeFileSync(new URL('../index-test-runtime.mjs',import.meta.url),source);
try{
 const app=await import('../index-test-runtime.mjs?test=1');
 assert(node('#main').innerHTML.includes('Jouw schaakcoach'));
 assert(node('#main').innerHTML.includes('Vraag het De Ridder'));
 const home=node('#main').innerHTML;
 assert(home.includes('Ik wil leren schaken')&&home.includes('Ik ben al tot ridder geslagen')&&home.includes('Training van vandaag'));
 for(const label of ['Mijn gespeelde partijen','Stellingen beoordelen','Naar thematraining','Openingen leren'])assert(!home.includes(label));
 assert.deepEqual([...node('#nav').innerHTML.matchAll(/data-nav="([^"]+)"/g)].map(match=>match[1]),['home','rijk','duel','beginner','training','news','progress']);
 // De weg naar ridder vertrekt van de bestaande voortgang en verandert die niet.
 app.go('journey');
 assert.equal((node('#main').innerHTML.match(/data-journey=/g)||[]).length,45);
 assert(node('#main').innerHTML.includes('0 van 45 stappen gezet'));
 assert(node('#main').innerHTML.includes('ook zonder account'));
 app.journeyChoose('beter');assert.equal((node('#main').innerHTML.match(/data-journey=/g)||[]).length,52);app.journeyChoose('basis');
 app.go('news');
 assert(node('#main').innerHTML.includes('Partij van de week'));
 assert(node('#main').innerHTML.includes('Clubs in België'));
 // The explanation setting updates the coach's own words without starting a game.
 // De kindversie toont alleen figuren om aan te tikken; de volledige keuzes horen bij jeugd en volwassenen.
 app.go('duel');assert(node('#main').innerHTML.includes('data-kind="blub"')&&!node('#main').innerHTML.includes('Hoeveel uitleg wil je?'));app.knightMode(true);
 app.go('duel');
 assert(node('#main').innerHTML.includes('Hoeveel uitleg wil je?'));
 assert(node('#main').innerHTML.includes('Oefen je eigen verbeterpunten'));
 assert(node('#main').innerHTML.includes('Mijn gespeelde partijen'));
 assert(node('#main').innerHTML.includes('game-archive'));
 assert(node('#main').innerHTML.indexOf('Start de partij')<node('#main').innerHTML.indexOf('Mijn gespeelde partijen'));
 assert(!node('#nav').innerHTML.includes('Stellingen beoordelen'));
 assert(node('#main').innerHTML.includes('Bij mijn zetten hou ik het kort'));
 node('#duelPace').value='auto';node('#duelPace').onchange();
 assert(node('#duelSetupExplanation').textContent.includes('Bij mijn zetten hou ik het kort'));
 node('#duelPace').value='manual';node('#duelPace').onchange();
 assert(node('#duelSetupExplanation').textContent.includes('leg mijn eigen zetten uit'));
 node('#duelLevel').onchange({target:{value:'2'}});
 assert(node('#duelLevelNote').textContent.includes('hoger niveau'));
 assert.equal(nextOpening({}).id,'italian-1');
 app.go('training');
 assert(node('#main').innerHTML.includes('Oefen per thema'));
 assert(node('#main').innerHTML.includes('Openingen leren'));
 assert(node('#main').innerHTML.includes('Stellingen beoordelen'));
 node('#homeOpenings').onclick();
 assert.equal((node('#main').innerHTML.match(/class="panel opening-family"/g)||[]).length,4);
 assert.equal((node('#main').innerHTML.match(/class="opening-lesson"/g)||[]).length,4);
 node('#openingMore').onclick();assert.equal((node('#main').innerHTML.match(/class="panel opening-family"/g)||[]).length,7);
 // Wrong legal move must not advance, hint must reveal only after explicit request.
 app.startGuide('italian-1','practice');let start=app.state();app.guideSubmit(app.move(start.position,'d2d4'));
 // d4 is ook een goede eerste zet: niet verder in de les, maar ook geen misser.
 assert.equal(app.state().guideIndex,0);assert.equal(app.state().guideMisses,0);
 app.guideSubmit(app.move(start.position,'a2a4'));assert.equal(app.state().guideIndex,0);assert.equal(app.state().guideMisses,1);
 node('#guideHint').onclick();assert.equal(app.state().guideHelp,true);assert(app.picture().arrows.some(a=>a.k==='next'));
 while(app.state().guideIndex<start.guide.line.length){const st=app.state();app.guideSubmit(app.move(st.position,st.guide.line[st.guideIndex][0]),true)}
 assert(app.openingProgress()['italian-1'].seen&&!app.openingProgress()['italian-1'].mastered);
 // Verify existing tactical exercise answer moves remain legal.
 let puzzleAnswers=0;for(const q of app.DATA.all){let p=app.parse(q.fen);for(const a of q.answers){assert(app.move(p,a),q.id+' '+a);puzzleAnswers++}}
 let moves=0;for(const lesson of openingLessons){
  let pos=app.parse(app.START);for(const [uci,explain] of lesson.line){
   const m=app.move(pos,uci);assert(m,lesson.id+' '+uci+' from '+app.fen(pos));assert(explain.length>5);pos=app.play(pos,m);moves++;
  }
  app.startGuide(lesson.id);assert.equal(app.state().guide.id,lesson.id);
  for(const [uci] of lesson.line)app.guideSubmit(app.move(app.state().position,uci),true);
  assert.equal(app.state().guideIndex,lesson.line.length);assert.equal(app.openingProgress()[lesson.id].seen,true);
  assert(!app.openingProgress()[lesson.id].mastered);
  app.startGuide(lesson.id,'practice');
  assert.equal(app.state().position.c,lesson.side);
  assert(!app.picture().arrows.some(a=>a.k==='next'));
  let attempts=0;
  while(app.state().guideIndex<lesson.line.length){
   const st=app.state();assert.equal(st.position.c,lesson.side);
   app.guideSubmit(app.move(st.position,lesson.line[st.guideIndex][0]));assert(++attempts<30);
  }
  assert(app.openingProgress()[lesson.id].mastered);
 }
 // Verify fresh attempts without hints are distinguished from assisted and incorrect attempts.
 let fresh=app.merge({openingLessons:{'italian-1':{seen:true,mastered:false},foo:{seen:true,mastered:true}}},{openingLessons:{'italian-1':{seen:true,mastered:true},'caro-1':{seen:true}}});
 assert.deepEqual(fresh.openingLessons,{'caro-1':{seen:true,mastered:false},'italian-1':{seen:true,mastered:true}});
 assert.equal(Object.keys(app.openingProgress()).length,openingLessons.length);
 assert.equal(JSON.parse(store.get('marc-schaakacademie-v1')).openingLessons['italian-1'].mastered,true);
 assert.equal(app.merge({log:[],sessions:[],runs:{}}).log.length,0);
 // Engine checks: every chosen move legal; checkmate, stalemate, promotion, castle and en passant.
 let pos=app.parse(app.START);
 for(let i=0;i<20;i++){const m=app.duelChoose(pos,1);assert(m&&app.legal(pos).some(x=>app.code(x)===app.code(m)));pos=app.play(pos,m)}
 let mate=app.parse('7k/6Q1/6K1/8/8/8/8/8 b - - 0 1');assert(app.mate(mate));
 let stalemate=app.parse('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');assert(!app.inCheck(stalemate)&&app.legal(stalemate).length===0);
 let castle=app.parse('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');assert(app.move(castle,'e1g1')&&app.move(castle,'e1c1'));
 let ep=app.parse('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1');assert(app.move(ep,'e5d6')?.ep);
 let promotion=app.parse('4k3/P7/8/8/8/8/8/4K3 w - - 0 1');assert(app.move(promotion,'a7a8q')?.p==='Q');
 // Two plies before fool's mate. Only a finished game with a reliable review qualifies.
 const s0=app.parse(app.START),s1=app.play(s0,app.move(s0,'f2f3')),s2=app.play(s1,app.move(s1,'e7e5'));
 const best={move:'e2e4',pv:['e2e4'],score:{kind:'cp',value:-50},depth:12};
 const actual={move:'g2g4',pv:['g2g4','d8h4'],score:{kind:'mate',value:-1},depth:12};
 const entry={code:'g2g4',color:'w',review:{state:'ready',...app.duelJudgment(s2,'g2g4',best,actual)}};
 const game={lessonOwner:'',human:'w',moves:[{color:'w'},{color:'b'},entry],snapshots:[{},{},{pos:s2,halfmoves:0}]};
 assert.equal(app.collectLessons(game).length,0);
 game.over={reason:'Schaakmat'};
 assert.equal(app.collectLessons({...game,lessonOwner:'account'}).length,0);
 const cards=app.collectLessons(game);
 assert.equal(cards[0].theme,'defense');
 assert.equal(cards[0].ply,3);
 app.collectLessons(game);
 assert.equal(app.lessonBook().cards.length,1);
 await app.beginLessons(cards,false);
 const verified=app.lessonBook().cards[0];assert.equal(verified.quality,'party4-ready');assert(verified.depth>=11);assert(verified.playedLine.includes('h4'));
 await app.lessonMove(app.move(s2,'g2g4'));
 assert.equal(cards[0].seen,0);
 await app.lessonMove(app.move(s2,verified.best));
 const firstReview=app.lessonBook().cards[0];
 assert.equal(firstReview.streak,0);
 assert.equal(firstReview.seen,1);
 assert.equal(JSON.parse(store.get('marc-schaakacademie-v1')).partyLessons[0].due,firstReview.due);
 assert.equal(app.fen(s2),app.fen(app.parse(firstReview.fen)));
 firstReview.due=0;
 await app.beginLessons([firstReview],false);
 await app.lessonMove(app.move(s2,verified.best));
 const secondReview=app.lessonBook().cards[0];
 assert.equal(secondReview.streak,1);
 assert(secondReview.due>Date.now()+2*86400000);
 assert(node('#main').innerHTML.includes('kan volgens Stockfish mat geven'));
 assert(node('#main').innerHTML.includes('Berekend vervolg:'));
 // The user's actual screenshot: both moves are winning, so don't drill the original as an error.
 const screenshotFen='4k3/3nn1Q1/3r4/r3pp1p/p2P3N/P7/P1R4P/3KR3 w - - 0 33';
 const screenshot={fen:screenshotFen,ply:65,played:'g7h8',best:'h4f5',theme:'vision',due:0,seen:2,streak:1,createdAt:Date.now(),updatedAt:0,quality:'party3-skip'};
 const pair=await app.stockfish.compareMoves(screenshotFen,screenshot.best,screenshot.played,{deep:true});
 assert(pair.reference.depth>=11);assert.equal(pair.reference.depth,pair.played.depth);
 assert(pair.reference.score.value>=400&&pair.played.score.value>=400);
 assert.equal(app.partyLessonSignificant(pair.reference.score,pair.played.score),false);
 assert.equal(app.duelJudgment(app.parse(screenshotFen),screenshot.played,pair.reference,pair.played).kind,'good');
 app.state().history.partyLessons.push(screenshot);
 await app.beginLessons([screenshot],false);
 const filtered=app.lessonBook().cards.find(c=>c.fen===screenshotFen);
 assert.equal(filtered.quality,'party4-skip');assert.equal(filtered.seen,2);assert.equal(filtered.streak,1);
 assert.equal(app.state().view,'duel');
 assert(node('#main').innerHTML.includes('Mijn gespeelde partijen'));
 assert(node('#main').innerHTML.includes('Oefen je eigen verbeterpunten'));
 assert(node('#main').innerHTML.includes('duelHistoryNotice'));
 assert(!node('#main').innerHTML.includes('Geen zinvolle oefening gevonden'));
 assert(!node('#main').innerHTML.includes('Goed gevonden!'));
 console.log('PASS real Stockfish regression: Dh8+ stays winning; legacy card retired without losing review history; clear mating error still trainable');
 // Explicit evaluation wording, covering both sides and a defensive improvement.
 assert.equal(app.partyScoreText({kind:'cp',value:-700},'w'),'Zwart heeft een voordeel van 7,0 punten.');
 assert.equal(app.partyScoreText({kind:'cp',value:-300},'b'),'Wit heeft een voordeel van 3,0 punten.');
 assert(app.partyImprovementText({kind:'cp',value:-300},{kind:'cp',value:-700},'w').includes('Verbetering: 4,0 punten'));
 assert(app.partyImprovementText({kind:'cp',value:-300},{kind:'cp',value:-700},'w').includes('beperkt de schade'));
 assert.equal(app.partyLessonSignificant({kind:'cp',value:-300},{kind:'cp',value:-700}),true);
 // Four rejected legacy positions must not block a fifth worthwhile candidate.
 const originalCards=app.state().history.partyLessons.slice(),rejects=[];
 for(const [i,uci] of ['a2a3','b2b3','c2c3','d2d3'].entries()){
  const pos=app.play(s0,app.move(s0,uci)),fen=app.fen(pos),legal=app.legal(pos);
  rejects.push({fen,ply:2,played:app.code(legal[0]),best:app.code(legal[1]),theme:'vision',due:0,seen:0,streak:0,createdAt:Date.now()+i,updatedAt:0,weight:10000-i,quality:'party3-skip'});
 }
 const candidate={...verified,quality:'',due:0,seen:0,streak:0,updatedAt:0,weight:1};
 app.state().history.partyLessons=[...rejects,candidate];
 const engineSearch=app.stockfish.search.bind(app.stockfish);
 app.stockfish.search=async(fen,opts)=>{const c=rejects.find(x=>x.fen===fen);return c?{move:c.played,depth:16,pv:[c.played],score:{kind:'cp',value:0}}:engineSearch(fen,opts)};
 try{await app.startPartyReview()}finally{app.stockfish.search=engineSearch}
 assert.equal(app.state().view,'lesson');assert.equal(app.state().roundLesson.cards[0].quality,'party4-ready');
 assert(rejects.every(c=>app.lessonBook().cards.find(x=>x.fen===c.fen)?.quality==='party4-skip'));
 app.state().history.partyLessons=originalCards;
 console.log('PASS automatic filtering beyond three positions; human-readable evaluation and improvement');
 // Archive a whole game and browse it without changing its final position.
 const record={id:'test-game-1',human:'w',level:0,at:Date.now(),moves:['f2f3','e7e5','g2g4','d8h4'],over:{winner:'b',reason:'Schaakmat.'}};
 const restored=app.restoreArchivedGame(record);assert(restored);assert(app.mate(restored.pos));
 assert.equal(app.restoreArchivedGame({...record,moves:['a1a8']}),null);
 app.saveCompletedGame(restored);assert(app.gameArchive().some(g=>g.id===record.id));
 assert(JSON.parse(store.get('marc-schaakacademie-v1-partijen-v1')).some(g=>g.id===record.id));
 app.go('analysis');assert.equal(app.state().view,'duel');assert(node('#main').innerHTML.includes('Verloren'));
 app.openReplay(record.id);assert.equal(app.state().view,'replay');
 assert(node('#main').innerHTML.includes('Gespeelde zetten'));assert(node('#main').innerHTML.includes('Naar mijn partijen'));assert.match(node('#nav').innerHTML,/class="active" aria-current="page" data-nav="duel"/);
 const review=app.state().reviewGame;const originalFen=app.fen(review.pos);
 app.duelReplayPick(review,3);await app.analyzeReplayMove(review);
 assert(review.moves[2].review.exactComparison);assert(node('#main').innerHTML.includes('gelijke zoekdiepte'));
 assert(app.duelReplayOpen(review,'best'));assert.equal(app.fen(review.pos),originalFen);
 // A matching engine choice shows only one verdict, explanation and continuation.
 app.duelReplayPick(review,1);
 const firstMove=review.moves[0];
 const matchingResult={move:firstMove.code,pv:[firstMove.code],depth:16,score:{kind:'cp',value:20}};
 firstMove.review={state:'ready',...app.duelJudgment(review.snapshots[0].pos,firstMove.code,matchingResult,matchingResult),exactComparison:true};
 firstMove.explanation={body:'Tweede uitleg over dezelfde zet.'};
 const replaySummary=app.duelReplayDetailHTML(review);
 assert(replaySummary.includes('Bekijk vervolg op bord'));
 assert(!replaySummary.includes('replayPlayed'));
 assert(!replaySummary.includes('Tweede uitleg over dezelfde zet.'));

 app.go('duel');assert(node('#main').innerHTML.includes('Hoeveel uitleg wil je?'));
 console.log('PASS archived game restoration, read-only replay and exact engine comparison');
 // Finish a real legal sequence on the play page, then explicitly switch into replay.
 app.duelStart(0,'w','auto');
 const live=app.state().duel;app.go('analysis');assert.equal(app.state().duel,live);assert.equal(app.state().view,'analysis');assert(node('#main').innerHTML.includes('Verder spelen'));node('#resumeDuel').onclick();assert.equal(app.state().duel,live);assert.equal(app.state().view,'duel');
 for(const uci of record.moves){const d=app.state().duel;assert(app.duelApply(d,app.move(d.pos,uci)))}
 app.duelPage();assert.equal(app.state().view,'duel');assert(node('#main').innerHTML.includes('Analyseer deze partij'));assert(node('#main').innerHTML.includes('Mijn gespeelde partijen'));
 const playedGame=app.state().duel;assert(app.gameArchive().some(g=>g.id===playedGame.id));
 node('#finishAnalyze').onclick();assert.equal(app.state().view,'replay');assert.equal(app.state().reviewGame,playedGame);
 app.go('duel');assert(node('#main').innerHTML.includes('Nieuwe partij'));node('#finishNew').onclick();assert.equal(app.state().duel,null);
 console.log('PASS play completion stays on play screen; replay remains within the De Ridder navigation section and records persist');

 // Assessment uses a separate pool, real engine and board workflow, without changing training progress.
 const pool=app.assessmentPool();
 const kinds=Object.fromEntries(['training','opening'].map(k=>[k,pool.filter(x=>x.kind===k).length]));
 assert.equal(kinds.opening,24);assert(kinds.training>=130);
 assert.equal(new Set(pool.map(q=>q.fen.split(' ')[0])).size,pool.length);
 assert(pool.every(q=>app.legal(app.parse(q.fen)).length>0));
 assert.equal(app.assessmentCategory({kind:'cp',value:-300},'w'),'b');assert.equal(app.assessmentCategory({kind:'cp',value:-300},'b'),'w');assert.equal(app.assessmentCategory({kind:'cp',value:40},'w'),'equal');
 const oldLog=app.state().history.log.length;
 app.openAssessment();assert.equal(app.state().view,'assess');assert(node('#main').innerHTML.includes('Wie staat beter?'));
 const firstFen=app.state().assessment.fen;
 await app.assessmentEvaluate('equal');assert.equal(app.state().assessment.phase,'move');
 const result=app.state().assessment.result;assert(result.depth>=11);
 await app.assessmentMove(app.move(app.parse(firstFen),result.move));assert.equal(app.state().assessment.phase,'result');assert(app.state().assessment.good);
 assert(node('#main').innerHTML.includes('Je vond een sterke zet'));
 let assessmentHTML=node('#main').innerHTML;
 assert.equal((assessmentHTML.match(/class="lesson-comparison-row"/g)||[]).length,1);
 assert.equal(assessmentHTML.split(app.partyScoreText(result.score,app.parse(firstFen).c)).length,2);
 assert(assessmentHTML.includes('id="assessLineReference"'));
 assert(!assessmentHTML.includes('id="assessLineActual"'));
 node('#assessLineReference').onclick();
 assert(node('#main').innerHTML.includes('Vervolg na jouw zet'));
 node('#assessLineClose').onclick();
 const differentMove=app.legal(app.parse(firstFen)).map(app.code).find(uci=>uci!==result.move);
 assert(differentMove);
 app.state().assessment.actual={...result,move:differentMove,pv:[differentMove]};
 app.assessmentPage();
 assessmentHTML=node('#main').innerHTML;
 assert.equal((assessmentHTML.match(/class="lesson-comparison-row"/g)||[]).length,2);
 assert(assessmentHTML.includes('id="assessLineActual"'));
 assert(assessmentHTML.includes('id="assessLineReference"'));

 assert.equal(app.state().history.log.length,oldLog);
 app.nextAssessment();assert.notEqual(app.state().assessment.fen,firstFen);
 // Leaving during an engine request must not lock or later overwrite the assessment screen.
 let resolveSearch;app.stockfish.search=()=>new Promise(resolve=>{resolveSearch=resolve});
 try{
  const checking=app.assessmentEvaluate('w');
  app.go('analysis');app.go('assess');assert.equal(app.state().assessment.phase,'judge');
  resolveSearch(result);await checking;assert.equal(app.state().assessment.phase,'judge');
 }finally{app.stockfish.search=engineSearch}
 // Saved draws are respected when opening the activity again, including after a full pass.
 const positionHistoryKey='marc-schaakacademie-v1-stellingen-v1';
 const positionKeys=pool.map(entry=>entry.key);
 store.set(positionHistoryKey,JSON.stringify(positionKeys.slice(0,-1)));
 app.openAssessment();
 assert.equal(app.state().assessment.fen,pool.at(-1).fen);
 assert.deepEqual(JSON.parse(store.get(positionHistoryKey)),positionKeys);
 app.nextAssessment();
 assert(positionKeys.slice(0,12).includes(app.state().assessment.fen.split(' ')[0]));

 // Among unseen positions, prefer a clearly different board if possible.
 const first=pool[0];
 store.set(positionHistoryKey,JSON.stringify([first.key]));
 app.openAssessment();
 const different=app.parse(app.state().assessment.fen).b;
 assert(different.filter((piece,square)=>piece!==first.board[square]).length>6);
 console.log('PASS separate random assessment: '+pool.length+' positions ('+kinds.training+' training, '+kinds.opening+' opening), engine evaluation, move comparison and navigation cancellation');


 // Trajecten: pionnenspel, blijvende stappen en de ridderproef.
 const step=id=>[...app.journeyState('basis').steps,...app.journeyState('beter').steps].find(s=>s.id===id);
 assert.equal(step('pions').done,false);
 app.duelStart(0,'w','off','pions');let pawns=app.state().duel;
 assert.equal(app.fen(pawns.pos).split(' ')[0],'4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3');
 assert.deepEqual(app.duelEnd(pawns,app.parse('4k2Q/8/8/8/8/8/8/4K3 b - - 0 1')).winner,'w');
 const archived=app.gameArchive().length;pawns.token++;pawns.over={winner:'b',reason:'Een pion heeft de overkant bereikt!'};pawns.moves=[{code:'e2e4',color:'w'}];app.saveCompletedGame(pawns);
 assert.equal(app.gameArchive().length,archived);assert.equal(step('pions').done,true);
 const wins=()=>step('proof')||step('proef');
 assert.equal(wins().done,false);
 for(const [id,level] of [['w1',0],['w2',4]]){app.saveCompletedGame({id,human:'w',level,lessonOwner:'',finishedAt:Date.now(),moves:[{code:'e2e4'}],over:{winner:'w',reason:'Schaakmat.'},pace:'auto'})}
 assert.equal(wins().done,true);assert.equal(step('win3').done,true);
 delete app.journeyBook().games.w1;delete app.journeyBook().games.w2;assert.equal(wins().done,true,'behaald blijft behaald');
 assert(JSON.parse(store.get('marc-schaakacademie-v1')).journey.proef>0);
 assert.deepEqual(app.merge({journey:{proef:5}},{journey:{proef:3,mat:9}}).journey,{proef:3,mat:9});
 app.duelStart(0,'b','off','queenless');assert.equal(app.fen(app.state().duel.pos).split(' ')[0],'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR');app.state().duel.token++;
 app.duelStart(0,'w','off','queenless');assert.equal(app.fen(app.state().duel.pos).split(' ')[0],'rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR');app.state().duel.token++;
 // Live coach: pauzeert vóór hij een grote fout afstraft en verklapt zijn antwoord niet.
 app.duelStart(1,'w','manual');let coach=app.state().duel;
 const until=async f=>{for(let i=0;i<400&&!f();i++)await new Promise(r=>setTimeout(r,50));assert(f())};
 const human=uci=>{const d=app.state().duel;assert(app.duelApply(d,app.move(d.pos,uci)))};
 for(const [w,b] of [['e2e4','e7e5'],['d1h5','b8c6']]){human(w);coach.token++;coach.thinking=false;human(b);coach.token++;coach.thinking=false}
 app.duelHumanMove(app.move(coach.pos,'h5f7'));assert.equal(coach.thinking!==undefined,true);
 await until(()=>coach.matePause);
 assert(coach.pauseEntry);assert.equal(coach.moves.length,5);assert(node('#main').innerHTML.includes('Wacht even…'));assert(node('#main').innerHTML.includes('Zet terugnemen'));
 const pause=node('#main').innerHTML.match(/duel-mate-warning[\s\S]*?<\/aside>/)[0];assert(!/e8|×/.test(pause.replace(/<strong>[^<]*<\/strong>/,'')),pause);
 app.duelUndo(coach);coach=app.state().duel;assert(!coach.matePause&&!coach.pauseEntry);coach.token++;

 // Niveautoets: groeit mee en eindigt op een passend niveau.
 app.journeyChoose('beter');app.startLevelTest();assert.equal(app.state().session.qs.length,12);assert.equal(new Set(app.state().session.qs.map(q=>q.id)).size,12);
 // Nagespeelde spelers van bekende sterkte: de toets moet ze gemiddeld goed schatten en juist rangschikken.
 {const h=app.state().history,oud=h.sterkte;h.sterkte=[];const gem=sterk=>{let som=0,fout=0;for(let k=0;k<40;k++){const rows=[],used=[];for(let i=0;i<12;i++){const q=app.toetsVraag(rows,used);used.push(q.id);const p=.06+.9/(1+10**((app.toetsMaat(q)-sterk)/300));rows.push({id:q.id,mod:q.mod,correct:Math.random()<p})}assert.equal(new Set(used).size,12);const x=app.toetsSchat(rows);som+=x;fout+=Math.abs(x-sterk)}return [som/40,fout/40]};
  const u=[600,1000,1400,1800].map(gem);if(process.env.TOON)console.log(u);assert(u.every((x,i)=>!i||x[0]>u[i-1][0]+150),JSON.stringify(u));assert(Math.abs(u[1][0]-1000)<170&&Math.abs(u[2][0]-1400)<200,JSON.stringify(u));
  const alles=c=>{const rows=[],used=[];for(let i=0;i<12;i++){const q=app.toetsVraag(rows,used);used.push(q.id);rows.push({id:q.id,mod:q.mod,correct:c})}return app.levelResult(rows)};assert.equal(alles(false),0);assert.equal(alles(true),3);
  // Cijfer: winst omhoog, verlies omlaag, sterker klopt meer, hulp telt half, samenvoegen zonder dubbels.
  const R=l=>app.sterkteReken(l).r,basis=[{t:1,s:1000}];assert.equal(R(basis),1000);const win=R([...basis,{t:2,f:'vonk',u:1}]),winZwak=R([...basis,{t:2,f:'blub',u:1}]),hulp=R([...basis,{t:2,f:'vonk',u:1,h:1}]);
  assert(win>winZwak&&winZwak>=1000&&hulp>1000&&hulp<win);assert(R([...basis,{t:2,f:'blub',u:0}])<R([...basis,{t:2,f:'zwart',u:0}]));assert.equal(app.sterkteReken([]).r,null);
  assert.equal(app.sterkteSamen(basis,basis,[{t:2,f:'vonk',u:1},{t:3,f:'<b>',u:1},{t:-1,s:5},{t:4,f:'v',u:.5,o:99999}]).length,3);assert(R([...basis,{t:2,f:'v',u:1,o:1400}])>1000);
  h.sterkte=oud}
 // Jouw week: vier dagen met vijf oefeningen of een partij geven een schild, ook over de jaarwisseling.
 {const h=app.state().history,oud=h.log,ma=new Date(2025,11,29,12).getTime(),rij=[];for(const d of [0,1,3,5])for(let i=0;i<5;i++)rij.push({uid:'w'+d+i,id:'mate-1',mod:'mate',correct:true,ts:ma+d*864e5});
  h.log=rij.slice(0,15);const voor=app.weekStand(ma+3*864e5);assert.equal(voor.rij.filter(x=>x.klaar).length,3);assert.equal(voor.vandaag,true);
  h.log=rij;const na=app.weekStand(ma+5*864e5);assert.equal(na.rij.filter(x=>x.klaar).length,4);assert.equal(na.schilden,voor.schilden+1);assert.equal(app.weekStand(ma+5*864e5).schilden,na.schilden);
  assert.equal(new Set([0,1,2,3,4,5,6].map(d=>app.dagBot(ma+d*864e5))).size,7);h.log=oud}
 // Na de toets vallen makkelijke stappen weg, en oefeningen groeien mee met wat je kunt.
 const dicht=()=>app.journeyState('beter').steps.filter(x=>x.tot&&!x.done).length;
 app.levelApply(0);const open0=dicht();app.levelApply(2);assert(dicht()<open0);assert.equal(app.journeyState('beter').steps.find(x=>x.id==='vpenning').done,true);
 const plaats=q=>app.puzzleRank('pin').indexOf(q),gemiddeld=()=>{let n=0;for(let i=0;i<30;i++)n+=plaats(app.adaptPick('pin',[]));return n/30};
 app.levelApply(0);const laag=gemiddeld();app.levelApply(3);const hoog=gemiddeld();assert(hoog>laag+15,laag+' '+hoog);
 {const set=app.personalSet('pin',10);assert.equal(set.length,10);assert.equal(new Set(set.map(q=>q.id)).size,10);assert.equal(app.personalSet('endgame',99).length,app.puzzleRank('endgame').length)}
 delete app.journeyBook().niveau;for(const x of app.journeyState('beter').steps)if(x.tot)delete app.journeyBook().steps[x.id];
 app.journeyChoose('basis');

 const GAST=['friet','pinguin','octo'],ids=Object.keys(app.bots).filter(id=>!GAST.includes(id));assert.equal(ids.length,15);for(const id of GAST)for(const k of ['hello','take','lost','check','checked','idle','win','lose','poke'])assert(app.bots[id][k].length,id+' '+k);assert.deepEqual(ids.filter(id=>id!=='liam').map(id=>app.bots[id].stars),[1,2,3,4,5,6,7,1,2,3,4,5,6,7]);
 for(let i=0;i<7;i++)for(const k of ['level','wild','miss','slip','missMate','sfSkill','style'])assert.equal(app.bots[ids[i]][k],app.bots[ids[i+7]][k],ids[i+7]+' '+k);
 for(const id of ids){
  assert(readFileSync(new URL('../assets/bots/'+id+'.svg',import.meta.url),'utf8').includes('<svg'));
  for(const kind of ['hello','take','lost','check','checked','idle','win','lose','draw','big','ouch','castle','crown','youcrown','undo','ahead','behind','poke'])assert(app.bots[id][kind].length,id+' '+kind);
  app.duelStart(3,'w','auto','',id);const d=app.state().duel;assert.equal(d.level,app.bots[id].level);
  assert(node('#main').innerHTML.includes(app.bots[id].name)&&node('#main').innerHTML.includes('Jouw coach'));d.token++;d.thinking=false;
  if(app.bots[id].sfSkill===undefined)for(let i=0;i<6;i++){const m=app.duelChoose(d.pos,d.level,new Map(),{bot:app.bots[id]});assert(m&&app.legal(d.pos).some(x=>app.code(x)===app.code(m)));app.duelApply(d,m)}
 }
 assert.equal(app.coachTalk({bot:'vonk'},'Je geeft schaak. Ik moet eerst mijn koning in veiligheid brengen.'),'Je geeft schaak. Vonk moet eerst zijn koning in veiligheid brengen.');
 assert.equal(app.coachTalk({},'Ik schuif een pion op'),'Ik schuif een pion op');
 delete app.journeyBook().steps.win3;
 app.saveCompletedGame({id:'botwin',bot:'kosma',human:'w',level:4,lessonOwner:'',finishedAt:Date.now(),moves:[{code:'e2e4'}],over:{winner:'w',reason:'Schaakmat.'},pace:'auto'});
 assert(app.journeyBook().steps.botkosma>0);assert.equal(app.gameArchive()[0].bot,'kosma');assert.equal(app.restoreArchivedGame(app.gameArchive()[0]).bot,'kosma');
 app.startDaily();assert.equal(app.state().session.qs.length,5);assert.equal(new Set(app.state().session.qs.map(q=>q.id)).size,5);
 assert.equal(app.getMod('mate2').length>=160,true);assert.equal(app.getMod('tactic').length,180);
 console.log('PASS trajecten, blijvende stappen, varianten, live coach en training van vandaag');

 assert(app.weeklyGame(new Date('2026-12-28T01:00Z')).includes('Kasparov'));
 assert(app.weeklyGame(new Date('2027-01-03T23:00Z')).includes('Carlsen'));
 // Each badge is independent and counts distinct first-move solutions.
 const defense=app.DATA.all.filter(q=>q.mod==='defense').slice(0,10);
 const attack=app.DATA.all.filter(q=>q.mod==='fork').slice(0,10);
 const row=(q,i,correct=true)=>({uid:'badge-test-'+i,id:q.id,mod:q.mod,ts:1700000000000+i,correct,mode:'practice'});
 const log=app.state().history.log;
 log.push(...defense.slice(0,9).map((q,i)=>row(q,i)));
 log.push(row(defense[0],10),row(defense[9],11,false));
 assert.equal(app.skillGoal('defense').step,9);
 assert.equal(app.earnedBadgeCount(),0);
 const shield=row(defense[9],12);
 const sword=attack.map((q,i)=>row(q,i+20));
 log.push(shield,...sword,row(defense[9],40));
 assert.deepEqual(app.sessionAchievements([shield,...sword]),{first:11,recovered:1,badgesWon:['defense','fork']});
 assert.deepEqual(app.sessionAchievements([log.at(-1)]),{first:0,recovered:0,badgesWon:[]});
 assert.equal(app.earnedBadgeCount(),2);
 assert.equal(app.skillGoal('vision').step,0);
 assert.equal(app.skillGoal('mate').step,0);
 app.go('progress');
 const progress=node('#main').innerHTML;
 assert.equal((progress.match(/data-goal-theme=/g)||[]).length,6);
 assert.match(progress,/<strong>2 van 6<\/strong>kentekens behaald/);
 assert.match(progress,/Schild/);
 assert.match(progress,/Zwaard/);
 assert.doesNotMatch(progress,/Ervaringspunten|Bordlezer/);
 console.log('PASS guest lessons, replay, review scheduling and weekly games');
 console.log('PASS '+families.length+' opening families, '+openingLessons.length+' lessons, '+moves+' legal half-moves; '+puzzleAnswers+' existing tactical answer moves legal; both guided and self-practice workflows; progress merge, local persistence, engine legality and special moves; home rendering and progressive reveal.');
 // Ridderzaal: eigen startscherm, en het steekspel stopt na drie missers.
 app.knightMode(true);assert(node('#main').innerHTML.includes('Het riddertoernooi')&&!node('#main').innerHTML.includes('Speel een spelletje'));
 app.startJoust();for(let i=0;i<5;i++){app.record(i<2,false);if(i<4)app.state().session.i++}
 assert.equal(app.state().session.qs.length,5);assert.equal(app.joustRecord(),2);
 app.knightMode(false);assert(node('#main').innerHTML.includes('Wie durf jij aan?'));
}finally{for(const w of workers)w.terminate();unlinkSync(new URL('../index-test-runtime.mjs',import.meta.url))}


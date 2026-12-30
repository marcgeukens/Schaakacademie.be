import {ridders,ridderMoods,liam,prinses} from '../ridders.mjs';
import fs from 'node:fs';import {spawn} from 'node:child_process';import readline from 'node:readline';import {StockfishClient} from '../stockfish-client.mjs';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));const html=fs.readFileSync(root+'/index.html','utf8');const core=html.slice(html.indexOf('const FILES='),html.indexOf('const DATA='));const duel=html.slice(html.indexOf('function materialFor('),html.indexOf('function duelPage(){'));
class NodeWorker{constructor(){this.proc=spawn(process.execPath,[root+'/vendor/stockfish/stockfish-19-lite-single.js'],{stdio:['pipe','pipe','pipe']});readline.createInterface({input:this.proc.stdout}).on('line',line=>this.onmessage?.({data:line}));this.proc.stderr.on('data',d=>process.stderr.write(d));this.proc.on('error',()=>this.onerror?.())}postMessage(m){this.proc.stdin.write(m+'\n')}terminate(){this.proc.kill()}}
class TestStockfish extends StockfishClient{constructor(){super({workerFactory:()=>new NodeWorker()})}}
const run=new Function('ridders','ridderMoods','liam','prinses','StockfishClient','assert','realSleep',core+duel+`
let owner='',view='duel',session=null,active=null,guide=null,queue=[],position=null,last=[],flipped=false,selected=-1,pending=null;
const soundUnlock=()=>{},playSfx=()=>{},moveSfx=()=>'move',showTop=()=>{},earnedBadgeCount=()=>0,esc=x=>x,btn=(id,label)=>'<button>'+label+'</button>',$=()=>null,document={querySelector:()=>null};
const setTimeout=(fn,ms)=>{queue.push({fn,ms})};
function duelPage(){duelSchedule(duel)}
async function flush(){const x=queue.shift();if(x)await x.fn();return x?.ms}
async function waitReview(d){for(let i=0;i<80;i++){if(latestHumanEntry(d)?.review?.state!=='pending')return latestHumanEntry(d)?.review;await realSleep(40)}throw Error('review timeout')}
return (async()=>{try{
 duelStart(0,'w','manual');duelHumanMove(move(duel.pos,'e2e4'));assert(duel.thinking);assert.equal(await flush(),1200);assert.equal(duel.moves.length,2);const r=await waitReview(duel);assert.equal(r.state,'ready');assert.equal(duel.pos.c,'w');assert(duelEngineReviewHTML(duel).includes('Jouw zet'));assert(!duelEngineReviewHTML(duel).includes('Stockfish'));assert(duelEngineReviewHTML(duel).includes('duel-coach-move'));assert(duelEngineReviewHTML(duel).includes('duel-coach-primary'));assert(!duelEngineReviewHTML(duel).includes('<ol>'));assert(!duelEngineReviewHTML(duel).includes('Probeer:'));assert(!duelFeedbackInline(duel).includes(' kan '));console.log('manual auto response + spoiler-free review',r.head);
 await duelHintIdea(duel);assert(duel.hintSource!==null);assert(duel.hintFeedback.body.includes('waarom'));assert(!duel.hintFeedback.body.includes('Mogelijk vervolg'));assert(!duel.hintFeedback.body.includes('→')&&!duel.hintFeedback.body.includes('×'));await duelHintIdea(duel);assert.equal(duel.hintStep,2);assert(/[→×]/.test(duel.hintFeedback.body));duelUndo(duel);assert.equal(duel.moves.length,0);assert.equal(duel.pos.c,'w');console.log('hint and undo ok');
 duelStart(0,'w','auto');duelHumanMove(move(duel.pos,'d2d4'));assert.equal(await flush(),1200);assert.equal(duel.moves.length,2);assert.equal((await waitReview(duel)).state,'ready');assert(!duelEngineReviewHTML(duel).includes('<ol>'));assert(!duelFeedbackInline(duel).includes('Uitleg bij jouw vorige zet'));console.log('compact auto response ok');
 // Hold the opponent at the known e5 reply so both choices are reproducible.
 function prepareFoolsMate(pace){
  duelStart(0,'w',pace);
  duelHumanMove(move(duel.pos,'f2f3'));
  if(pace!=='off')assert.equal(duel.lastMoveFeedback.head,'Let op je koning');
  duel.token++;
  duel.thinking=false;
  queue=[];
  duelApply(duel,move(duel.pos,'e7e5'));
  return fen(duel.pos);
 }
 const beforeBlunder=prepareFoolsMate('auto');
 duelHumanMove(move(duel.pos,'g2g4'));
 assert(duel.matePause);
 assert(!duel.over&&!duel.thinking);
 assert.equal(duel.moves.length,3);
 duelSchedule(duel);
 assert.equal(queue.length,0);
 duelUndo(duel);
 assert(!duel.matePause);
 assert.equal(fen(duel.pos),beforeBlunder);
 duelHumanMove(move(duel.pos,'g2g4'));
 assert(duel.matePause);
 continueAfterMateWarning(duel);
 assert.equal(await flush(),1200);
 assert(mate(duel.pos));
 assert.equal(duel.over.winner,'b');
 prepareFoolsMate('off');
 duelHumanMove(move(duel.pos,'g2g4'));
 assert(!duel.matePause);
 assert.equal(await flush(),1200);
 assert(mate(duel.pos));
 // De tip over de koning blijft staan nadat De Ridder gezet heeft.
 prepareFoolsMate('auto');
 assert(duelEngineReviewHTML(duel).includes('Let op je koning'));
 console.log('PASS beginner coaching warns, waits, undoes and continues; free play runs automatically');
 duelStart(2,'b','manual');assert.equal(await flush(),500);assert.equal(duel.moves.length,1);assert.equal(duel.pos.c,'b');assert.equal(duel.lastEngine,'Stockfish');console.log('Stockfish opposing move',duel.moves[0].text);queue=[];
 const start=parse('r3k1nr/p1p2ppp/2N2q2/2bN4/8/5PP1/PPP1b2P/R1B1K2R b KQkq - 0 13');const fenText=duelFullFen(start,0,25);const best=await stockfish.search(fenText,{depth:12,movetime:300}),actual=await stockfish.search(fenText,{depth:12,movetime:300,searchmove:'f6e6'});const review=duelJudgment(start,'f6e6',best,actual);console.log('missed fork analysis',review);assert(best.move&&best.move!=='f6e6');assert(actual.pv.includes('d5c7'));assert(review.playedPV.some(x=>x.text.includes('c7')));assert(review.consequence.includes('c7'));const played=move(start,'f6e6'),next=play(start,played),full=duelMoveAnalysis(start,played,next),human=duelLiveMoveAnalysis(start,played,next,full,true),opponent=duelLiveMoveAnalysis(start,played,next,full,false);assert(full.body.includes('c7'));assert(!human.body.includes('c7'));assert(!opponent.body.includes('c7'));assert(!opponent.body.includes(' kan '));const entry={color:'b',code:'f6e6',text:'dame f6 → e6',review:{state:'ready',...review},explanation:full};const testGame={human:'b',moves:[entry],snapshots:[{pos:start}],pos:next,pace:'manual',over:null};const live=duelEngineReviewHTML(testGame);assert(!live.includes('c7'));assert(!live.includes('c6'));assert(!live.includes('<ol>'));testGame.pace='auto';assert(!duelEngineReviewHTML(testGame).includes('c7'));testGame.over={winner:'w'};const postgame=duelEngineReviewHTML(testGame);assert(postgame.includes('c7')&&postgame.includes('c6')&&postgame.includes('Bekijk alternatief op bord'));const original=fen(testGame.pos);assert.equal(fen(duelReplayPick(testGame,0).pos),fen(start));assert.equal(fen(duelReplayStep(testGame,1).pos),original);assert(duelReplayOpen(testGame,'best'));const alt=duelReplayFrame(testGame);assert.equal(fen(alt.pos),fen(play(start,move(start,best.move))));assert.notEqual(fen(alt.pos),original);assert(duelReplayOpen(testGame,'played'));assert.equal(fen(duelReplayFrame(testGame).pos),original);assert(duelReplayStep(testGame,1).text.includes('c7'));assert.equal(fen(testGame.pos),original);assert.equal(fen(duelReplayPick(testGame,1).pos),original);assert.equal(testGame.moves.length,1);const good=duelJudgment(start,best.move,best,best);assert.equal(good.kind,'good');assert.notEqual(good.head,review.head);const opening=parse(START),fakeBest={move:'d2d4',score:{kind:'cp',value:32},depth:12,pv:['d2d4']},fakeActual={move:'e2e4',score:{kind:'cp',value:15},depth:12,pv:['e2e4']};const positive=duelJudgment(opening,'e2e4',fakeBest,fakeActual);assert(positive.body.includes('e4')&&positive.body.includes('centrum'));assert(!positive.liveBody.includes('andere zet'));const mild=duelJudgment(opening,'e2e4',{...fakeBest,score:{kind:'cp',value:125}},fakeActual);assert(mild.body.includes('nooit meer terug'));assert(!mild.body.includes('iets minder sterk'));assert.equal(duelEngineReviewHTML({...testGame,over:null,takeback:true}),'');const game={human:'w',moves:[],snapshots:[],pos:parse(START),over:{winner:'b',reason:'Schaakmat.'}};for(const [i,c] of ['f2f3','e7e5','g2g4','d8h4'].entries()){const m=move(game.pos,c);assert(m);game.snapshots.push({pos:game.pos});game.moves.push({color:game.pos.c,code:c,text:describem(game.pos,m),review:i===0||i===2?{kind:'warning'}:null});game.pos=play(game.pos,m);}assert(mate(game.pos));assert.equal(duelReplayInit(game).ply,4);assert.equal(fen(duelReplayFrame(game).pos),fen(game.pos));assert(duelReplayControls(game).includes('Eindstelling'));assert.equal(duelReplayResultTitle(game),'De Ridder wint');assert.deepEqual(duelReplayImprovements(game),[1,3]);assert.equal(duelReplayNextImprovement(game).ply,1);assert.equal(duelReplayNextImprovement(game).ply,3);assert.equal(duelReplayPick(game,0).ply,0);assert.equal(duelReplayInit(game).ply,0);assert.equal(duelReplayPick(game,4).ply,4);assert.equal(duelReplayInit({...game,replay:null,human:'b'}).ply,4);assert.equal(duelReplayInit({moves:[],pos:parse(START)}).ply,0);console.log('PASS real engine integration; no future move leakage in either mode, complete variants after game, legal hint and undo');
 }finally{stockfish.dispose()}})();`);
await run(ridders,ridderMoods,liam,prinses,TestStockfish,assert,ms=>new Promise(r=>setTimeout(r,ms)));

// A comparison uses both complete scores from the same depth.
const screenshotFen='rn2kb1r/pp5p/2pp4/1B3Pp1/8/4P3/PPP2P1P/RNBQK2R w KQkq - 0 10';
const comparisonClient=new TestStockfish();
try{
 const comparison=await comparisonClient.compareMoves(screenshotFen,'d1h5','b5c6');
 assert.equal(comparison.reference.move,'d1h5');
 assert.equal(comparison.played.move,'b5c6');
 assert.equal(comparison.reference.depth,comparison.played.depth);
 assert(comparison.reference.depth>=7);
}finally{comparisonClient.dispose()}

// A failed start can be retried. A lone score at a deeper depth cannot replace the pair.
let starts=0;
const recoveringClient=new StockfishClient({workerFactory:()=>{
 if(++starts===1)throw Error('Worker kon niet starten.');
 return {
  postMessage(command){
   let lines=[];
   if(command==='uci')lines=['uciok'];
   else if(command==='isready')lines=['readyok'];
   else if(command.startsWith('go '))lines=[
    'info depth 8 multipv 1 score cp 110 pv d1h5 e8d7',
    'info depth 8 multipv 2 score cp 20 pv b5c6 b7c6',
    'info depth 9 multipv 1 score cp 125 pv d1h5 e8d7',
    'bestmove d1h5'
   ];
   for(const data of lines)queueMicrotask(()=>this.onmessage?.({data}));
  },
  terminate(){}
 };
}});
try{
 const comparison=await recoveringClient.compareMoves(screenshotFen,'d1h5','b5c6');
 assert.equal(starts,2);
 assert.equal(comparison.reference.depth,8);
 assert.equal(comparison.played.depth,8);
 assert.equal(comparison.reference.score.value,110);
}finally{recoveringClient.dispose()}

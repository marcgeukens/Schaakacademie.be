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
let html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
let source=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
assert(html.includes('sha256-'+createHash('sha256').update(source).digest('base64')));
const nodes=new Map();
class Elem {
 constructor(){this.innerHTML='';this.textContent='';this.hidden=true;this.dataset={};this.style={};this.classList={toggle(){},add(){},remove(){}};}
 setAttribute(k,v){this[k]=v} addEventListener(){} querySelector(){return null} querySelectorAll(){return []}
}
function node(k){if(!nodes.has(k))nodes.set(k,new Elem());return nodes.get(k)}
globalThis.document={querySelector:k=>node(k),getElementById:k=>node('#'+k),querySelectorAll:k=>k==='input[name="duelPace"]'?[node("#duelPace")]:[],addEventListener(){}};
globalThis.window={addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false}),history:{replaceState(){}}};
globalThis.location={search:'',pathname:'/',protocol:'file:'};
const store=new Map();Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},configurable:true});
globalThis.confirm=()=>true;
globalThis.fetch=async()=>{throw Error('Network disabled for tests')};
source+='\nexport {collectLessons,lessonBook,weeklyGame,duelJudgment,lessonMove,beginLessons,verifyPartyLesson,partyLessonSignificant,stockfish,parse,legal,move,play,fen,code,mate,inCheck,START,guideSubmit,startGuide,go,openingProgress,merge,duelChoose,duelEval,picture,openingById,openingLessonCard,mentorRecommendation,skillGoal,earnedBadgeCount,sessionAchievements,DATA};\nexport const state=()=>({guide,guideIndex,guideMode,guideHelp,guideMisses,guideReveal,position,history,view});';
writeFileSync(new URL('../index-test-runtime.mjs',import.meta.url),source);
try{
 const app=await import('../index-test-runtime.mjs?test=1');
 assert(node('#main').innerHTML.includes('Jouw schaakcoach'));
 assert(node('#main').innerHTML.includes('Vraag het De Ridder'));
 assert(node('#main').innerHTML.indexOf('Speel met De Ridder')>=0);
 assert(node('#main').innerHTML.indexOf('Speel met De Ridder')<node('#main').innerHTML.indexOf('Naar trainingen'));
 assert(node('#nav').innerHTML.indexOf('Speel &amp; leer met je coach')<node('#nav').innerHTML.indexOf('Trainingen'));
 // The explanation setting updates the coach's own words without starting a game.
 app.go('duel');
 assert(node('#main').innerHTML.includes('Hoeveel uitleg wil je?'));
 assert(node('#main').innerHTML.includes('Bij mijn zetten hou ik het kort'));
 node('#duelPace').value='auto';node('#duelPace').onchange();
 assert(node('#duelSetupExplanation').textContent.includes('Bij mijn zetten hou ik het kort'));
 node('#duelPace').value='manual';node('#duelPace').onchange();
 assert(node('#duelSetupExplanation').textContent.includes('leg mijn eigen zetten uit'));
 node('#duelLevel').onchange({target:{value:'2'}});
 assert(node('#duelLevelNote').textContent.includes('hoger niveau'));
 assert.equal(nextOpening({}).id,'italian-1');
 app.go('openings');
 assert.equal((node('#main').innerHTML.match(/class="panel opening-family"/g)||[]).length,4);
 assert.equal((node('#main').innerHTML.match(/class="opening-lesson"/g)||[]).length,4);
 node('#openingMore').onclick();assert.equal((node('#main').innerHTML.match(/class="panel opening-family"/g)||[]).length,7);
 // Wrong legal move must not advance, hint must reveal only after explicit request.
 app.startGuide('italian-1','practice');let start=app.state();app.guideSubmit(app.move(start.position,'d2d4'));
 assert.equal(app.state().guideIndex,0);assert.equal(app.state().guideMisses,1);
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
 const verified=app.lessonBook().cards[0];assert.equal(verified.quality,'party3-ready');assert(verified.depth>=11);assert(verified.playedLine.includes('h4'));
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
 assert(node('#main').innerHTML.includes('Evaluatie:'));
 assert(node('#main').innerHTML.includes('Berekend vervolg:'));
 // The user's actual screenshot: both moves are winning, so don't drill the original as an error.
 const screenshotFen='4k3/3nn1Q1/3r4/r3pp1p/p2P3N/P7/P1R4P/3KR3 w - - 0 33';
 const screenshot={fen:screenshotFen,ply:65,played:'g7h8',best:'h4f5',theme:'vision',due:0,seen:2,streak:1,createdAt:Date.now(),updatedAt:0};
 const pair=await app.stockfish.compareMoves(screenshotFen,screenshot.best,screenshot.played,{deep:true});
 assert(pair.reference.depth>=11);assert.equal(pair.reference.depth,pair.played.depth);
 assert(pair.reference.score.value>=400&&pair.played.score.value>=400);
 assert.equal(app.partyLessonSignificant(pair.reference.score,pair.played.score),false);
 assert.equal(app.duelJudgment(app.parse(screenshotFen),screenshot.played,pair.reference,pair.played).kind,'good');
 app.state().history.partyLessons.push(screenshot);
 await app.beginLessons([screenshot],false);
 const filtered=app.lessonBook().cards.find(c=>c.fen===screenshotFen);
 assert.equal(filtered.quality,'party3-skip');assert.equal(filtered.seen,2);assert.equal(filtered.streak,1);
 assert(node('#main').innerHTML.includes('Geen zinvolle oefening gevonden'));
 assert(node('#main').innerHTML.includes('duidelijk verbeterpunt'));
 assert(!node('#main').innerHTML.includes('Goed gevonden!'));
 console.log('PASS real Stockfish regression: Dh8+ stays winning; legacy card retired without losing review history; clear mating error still trainable');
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
}finally{for(const w of workers)w.terminate();unlinkSync(new URL('../index-test-runtime.mjs',import.meta.url))}


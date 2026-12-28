import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {createHash} from 'node:crypto';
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
globalThis.document={querySelector:k=>node(k),getElementById:k=>node('#'+k),querySelectorAll:()=>[],addEventListener(){}};
globalThis.window={addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false}),history:{replaceState(){}}};
globalThis.location={search:'',pathname:'/',protocol:'file:'};
const store=new Map();Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},configurable:true});
globalThis.confirm=()=>true;
globalThis.fetch=async()=>{throw Error('Network disabled for tests')};
source+='\nexport {parse,legal,move,play,fen,code,mate,inCheck,START,guideSubmit,startGuide,go,openingProgress,merge,duelChoose,duelEval,picture,openingById,openingLessonCard,mentorRecommendation,levelProfile,DATA};\nexport const state=()=>({guide,guideIndex,guideMode,guideHelp,guideMisses,guideReveal,position,history,view});';
writeFileSync(new URL('../index-test-runtime.mjs',import.meta.url),source);
try{
 const app=await import('../index-test-runtime.mjs?test=1');
 assert(node('#main').innerHTML.includes('Jouw schaakcoach'));
 assert(node('#main').innerHTML.includes('Vraag het De Ridder'));
 assert(node('#main').innerHTML.indexOf('Start een coachpartij')<node('#main').innerHTML.indexOf('Naar trainingen'));
 assert(node('#nav').innerHTML.indexOf('Speel &amp; leer met je coach')<node('#nav').innerHTML.indexOf('Trainingen'));
 // The explanation setting updates the coach's own words without starting a game.
 app.go('duel');
 assert(node('#main').innerHTML.includes('Hoe wil je oefenen?'));
 assert(node('#main').innerHTML.includes('Ik geef feedback op jouw zetten én leg mijn eigen zetten uit.'));
 node('#duelPace').onchange({target:{value:'auto'}});
 assert(node('#duelSetupExplanation').textContent.includes('Bij mijn zetten hou ik het kort'));
 node('#duelPace').onchange({target:{value:'manual'}});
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
 console.log('PASS '+families.length+' opening families, '+openingLessons.length+' lessons, '+moves+' legal half-moves; '+puzzleAnswers+' existing tactical answer moves legal; both guided and self-practice workflows; progress merge, local persistence, engine legality and special moves; home rendering and progressive reveal.');
}finally{unlinkSync(new URL('../index-test-runtime.mjs',import.meta.url))}

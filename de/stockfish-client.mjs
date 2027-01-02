// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-de.json aan.
/* The GPL engine runs as a separate same-origin Worker using UCI. */
export const STOCKFISH_VERSION='Stockfish 19 lite';
const uciMove=/^[a-h][1-8][a-h][1-8][qrbn]?$/;
function readSearchInfo(line){
  if(!line.startsWith('info ')||/\b(?:lowerbound|upperbound)\b/.test(line))return null;
  const depth=line.match(/\bdepth (\d+)/),score=line.match(/\bscore (cp|mate) (-?\d+)/),pv=line.match(/\bpv ((?:[a-h][1-8][a-h][1-8][qrbn]? ?)+)/);
  if(!depth||!score||!pv)return null;
  return {depth:+depth[1],score:{kind:score[1],value:+score[2]},pv:pv[1].trim().split(/\s+/)};
}

export class StockfishClient {
  constructor({workerFactory=()=>new Worker(new URL('./vendor/stockfish/stockfish-19-lite-single.js',import.meta.url)),initTimeout=12000,searchTimeout=3500}={}){
    this.workerFactory=workerFactory;this.initTimeout=initTimeout;this.searchTimeout=searchTimeout;this.worker=null;this.ready=null;this.waiter=null;this.tail=Promise.resolve();this.failed=false;this.disposed=false;
  }
  _fail(err){
    const w=this.waiter;this.waiter=null;if(w){clearTimeout(w.timer);w.reject(err)}
    if(this.worker)this.worker.terminate();this.worker=null;this.failed=true;this.ready=null;
  }
  _send(command){if(!this.worker)throw Error('Stockfish ist nicht verfügbar.');this.worker.postMessage(command)}
  _wait(command,handler,timeout){
    if(this.waiter)return Promise.reject(Error('Stockfish hat schon einen Auftrag.'));
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>this._fail(Error('Stockfish hat nicht rechtzeitig geantwortet.')),timeout);
      this.waiter={handler,resolve,reject,timer};
      try{this._send(command)}catch(e){this._fail(e)}
    })
  }
  _line(data){if(typeof data!=='string')return;for(const line of data.split(/\r?\n/)){const q=this.waiter;if(!q)continue;try{const result=q.handler(line.trim());if(result!==undefined){clearTimeout(q.timer);this.waiter=null;q.resolve(result)}}catch(e){this._fail(e)}}}
  warmup(){
    if(this.failed)return Promise.reject(Error('Stockfish ist nicht verfügbar.'));
    if(this.ready)return this.ready;
    this.ready=(async()=>{
      try{
        const worker=this.worker=this.workerFactory();
        worker.onmessage=e=>{if(this.worker===worker)this._line(e.data)};
        worker.onerror=()=>{if(this.worker===worker)this._fail(Error('Stockfish konnte nicht starten.'))};
        await this._wait('uci',l=>l==='uciok'?true:undefined,this.initTimeout);
        this._send('setoption name Hash value 16');this._send('setoption name MultiPV value 1');this._send('setoption name Skill Level value 20');
        await this._wait('isready',l=>l==='readyok'?true:undefined,this.initTimeout);return true;
      }catch(e){if(!this.failed)this._fail(e);throw e}
    })();return this.ready;
  }
  search(fen,{depth=11,movetime=350,skill=20,searchmove=null,recover=false,van=null,moves=[]}={}){
    /* van + moves: de partij tot hier, zodat de motor herhalingen ziet. */
    const lijn=van&&!/[\r\n]/.test(van)&&moves.length&&moves.every(m=>uciMove.test(m))?van+' moves '+moves.join(' '):fen;
    if(typeof fen!=='string'||/[\r\n]/.test(fen)||searchmove!==null&&!uciMove.test(searchmove))return Promise.reject(Error('Ungültige Stellung.'));
    const task=this.tail.catch(()=>{}).then(async()=>{
      if(recover&&this.failed&&!this.disposed){this.failed=false;this.ready=null}
      await this.warmup();depth=Math.max(1,Math.min(18,Math.round(Number(depth)||11)));movetime=Math.max(100,Math.min(2000,Math.round(Number(movetime)||350)));skill=Math.max(0,Math.min(20,Math.round(Number(skill)||0)));
      this._send('setoption name Skill Level value '+skill);this._send('setoption name MultiPV value 1');this._send('position fen '+lijn);
      let bestInfo=null;
      return this._wait('go depth '+depth+' movetime '+movetime+(searchmove?' searchmoves '+searchmove:''),line=>{
        bestInfo=readSearchInfo(line)||bestInfo;
        if(line.startsWith('bestmove ')){const move=line.split(/\s+/)[1];return {move:uciMove.test(move)?move:null,...bestInfo}}
      },this.searchTimeout);
    });this.tail=task.catch(()=>{});return task;
  }
  compareMoves(fen,referenceMove,playedMove,{deep=false}={}){
    if(typeof fen!=='string'||/[\r\n]/.test(fen)||![referenceMove,playedMove].every(move=>uciMove.test(move))||referenceMove===playedMove)
      return Promise.reject(Error('Ungültige Züge zum Vergleichen.'));
    const task=this.tail.catch(()=>{}).then(async()=>{
      const times=deep?[1200,2000]:[650,1000];
      for(const movetime of times){
        if(this.disposed)return null;
        if(this.failed){this.failed=false;this.ready=null}
        try{
          const comparison=await this._compareAtSameDepth(fen,referenceMove,playedMove,movetime,deep);
          if(comparison)return comparison;
        }catch(e){
          if(movetime===times.at(-1))throw e;
        }
      }
      return null;
    });
    this.tail=task.catch(()=>{});
    return task;
  }
  async _compareAtSameDepth(fen,referenceMove,playedMove,movetime,deep=false){
    await this.warmup();
    this._send('setoption name Skill Level value 20');
    this._send('setoption name MultiPV value 2');
    this._send('position fen '+fen);
    const byDepth=new Map();
    let complete=null;
    return this._wait('go depth '+(deep?16:11)+' movetime '+movetime+' searchmoves '+referenceMove+' '+playedMove,line=>{
      if(line.startsWith('bestmove '))return complete;
      const info=readSearchInfo(line),move=info?.pv[0];
      if(!info||info.depth<(deep?11:7)||(move!==referenceMove&&move!==playedMove))return;
      if(!byDepth.has(info.depth))byDepth.set(info.depth,new Map());
      const scores=byDepth.get(info.depth);
      scores.set(move,{move,...info});
      if(scores.size===2&&(!complete||info.depth>=complete.reference.depth))
        complete={reference:scores.get(referenceMove),played:scores.get(playedMove)};
    },this.searchTimeout);
  }
  dispose(){this.disposed=true;this._fail(Error('Stockfish angehalten.'))}
}


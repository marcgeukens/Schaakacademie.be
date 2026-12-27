/* The GPL engine runs as a separate same-origin Worker using UCI. */
export const STOCKFISH_VERSION='Stockfish 19 lite';
export class StockfishClient {
  constructor({workerFactory=()=>new Worker(new URL('./vendor/stockfish/stockfish-19-lite-single.js',import.meta.url)),initTimeout=12000,searchTimeout=3500}={}){
    this.workerFactory=workerFactory;this.initTimeout=initTimeout;this.searchTimeout=searchTimeout;this.worker=null;this.ready=null;this.waiter=null;this.tail=Promise.resolve();this.failed=false;
  }
  _fail(err){
    const w=this.waiter;this.waiter=null;if(w){clearTimeout(w.timer);w.reject(err)}
    if(this.worker)this.worker.terminate();this.worker=null;this.failed=true;this.ready=null;
  }
  _send(command){if(!this.worker)throw Error('Stockfish is niet beschikbaar.');this.worker.postMessage(command)}
  _wait(command,handler,timeout){
    if(this.waiter)return Promise.reject(Error('Stockfish heeft al een opdracht.'));
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>this._fail(Error('Stockfish antwoordde niet op tijd.')),timeout);
      this.waiter={handler,resolve,reject,timer};
      try{this._send(command)}catch(e){this._fail(e)}
    })
  }
  _line(data){if(typeof data!=='string')return;for(const line of data.split(/\r?\n/)){const q=this.waiter;if(!q)continue;try{const result=q.handler(line.trim());if(result!==undefined){clearTimeout(q.timer);this.waiter=null;q.resolve(result)}}catch(e){this._fail(e)}}}
  warmup(){
    if(this.failed)return Promise.reject(Error('Stockfish is niet beschikbaar.'));
    if(this.ready)return this.ready;
    this.ready=(async()=>{
      try{
        this.worker=this.workerFactory();this.worker.onmessage=e=>this._line(e.data);this.worker.onerror=()=>this._fail(Error('Stockfish kon niet starten.'));
        await this._wait('uci',l=>l==='uciok'?true:undefined,this.initTimeout);
        this._send('setoption name Hash value 16');this._send('setoption name MultiPV value 1');this._send('setoption name Skill Level value 20');
        await this._wait('isready',l=>l==='readyok'?true:undefined,this.initTimeout);return true;
      }catch(e){if(!this.failed)this._fail(e);throw e}
    })();return this.ready;
  }
  search(fen,{depth=11,movetime=350,skill=20,searchmove=null}={}){
    if(typeof fen!=='string'||/[\r\n]/.test(fen)||searchmove!==null&&!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(searchmove))return Promise.reject(Error('Ongeldige stelling.'));
    const task=this.tail.catch(()=>{}).then(async()=>{
      await this.warmup();depth=Math.max(1,Math.min(18,Math.round(Number(depth)||11)));movetime=Math.max(100,Math.min(1000,Math.round(Number(movetime)||350)));skill=Math.max(0,Math.min(20,Math.round(Number(skill)||0)));
      this._send('setoption name Skill Level value '+skill);this._send('setoption name MultiPV value 1');this._send('position fen '+fen);
      let bestInfo=null;
      return this._wait('go depth '+depth+' movetime '+movetime+(searchmove?' searchmoves '+searchmove:''),line=>{
        if(line.startsWith('info ')&&!/\b(?:lowerbound|upperbound)\b/.test(line)){
          const d=line.match(/\bdepth (\d+)/),score=line.match(/\bscore (cp|mate) (-?\d+)/),pv=line.match(/\bpv ((?:[a-h][1-8][a-h][1-8][qrbn]? ?)+)/);
          if(d&&score&&pv)bestInfo={depth:+d[1],score:{kind:score[1],value:+score[2]},pv:pv[1].trim().split(/\s+/)};
        }
        if(line.startsWith('bestmove ')){const move=line.split(/\s+/)[1];return {move:/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(move)?move:null,...bestInfo}}
      },this.searchTimeout);
    });this.tail=task.catch(()=>{});return task;
  }
  dispose(){this._fail(Error('Stockfish gestopt.'))}
}

/* Minispelletjes in de lessen. b = 64 velden met één witte held; zwarte stukken zijn wachters (sneak) of hapjes (eat).
   par() rekent het kleinste aantal zetten uit, zodat de kroontjes altijd eerlijk zijn. */
const on=(r,c)=>r>=0&&r<8&&c>=0&&c<8,D={R:[[1,0],[-1,0],[0,1],[0,-1]],B:[[1,1],[1,-1],[-1,1],[-1,-1]]};D.Q=[...D.R,...D.B];const J=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const reach=(b,i,p,t=p.toUpperCase())=>{const r=i>>3,c=i&7,o=[];if(t==='N'||t==='K'){for(const [x,y] of t==='N'?J:D.Q)if(on(r+x,c+y))o.push((r+x)*8+c+y);return o}if(t==='P'){const d=p==='P'?-1:1;for(const y of [-1,1])if(on(r+d,c+y))o.push((r+d)*8+c+y);return o}for(const [x,y] of D[t]){let a=r+x,z=c+y;while(on(a,z)){o.push(a*8+z);if(b[a*8+z])break;a+=x;z+=y}}return o};
export const danger=b=>{const s=new Set();b.forEach((p,i)=>{if(p&&p===p.toLowerCase())for(const x of reach(b,i,p))s.add(x)});return s};
export const huntMoves=(b,i)=>{const p=b[i];let o=reach(b,i,p);const black=x=>b[x]&&b[x]===b[x].toLowerCase();if(p==='P'){o=o.filter(black);const f=i-8;if(f>=0&&!b[f]){o.push(f);if(i>=48&&!b[f-8])o.push(f-8)}return o}return o.filter(x=>!b[x]||black(x))};
export function huntStep(s,to,mode){ // geeft nieuwe toestand of {caught}
 const b=s.b.slice(),ate=b[to];if(mode==='sneak'&&ate)return null;b[to]=b[s.at];b[s.at]='';
 const by=danger(b);if(mode!=='stars'&&by.has(to))return {caught:true,to};
 return {b,at:to,left:mode==='eat'?s.left-(ate?1:0):s.left.filter(x=>x!==to)}}
export function par(s0,mode){const key=s=>s.at+'|'+(mode==='eat'?s.b.join(','):s.left.join(',')),fin=s=>mode==='eat'?s.left===0:!s.left.length;let q=[[s0,[]]],seen=new Set([key(s0)]);for(let g=0;q.length&&g<16;g++){const n=[];for(const [s,path] of q)for(const t of huntMoves(s.b,s.at)){const x=huntStep(s,t,mode);if(!x||x.caught)continue;if(fin(x))return {n:g+1,path:[...path,t]};const k=key(x);if(seen.has(k))continue;seen.add(k);n.push([x,[...path,t]])}q=n;if(seen.size>60000)return null}return null}

const at64=s=>(8-Number(s[1]))*8+'abcdefgh'.indexOf(s[0]);
/* Notatie: stukken | sterren. Bij 'eat' moeten alle zwarte stukken weg. */
export const huntLevels={"toren":["stars",["a7R|a6 h8","b8R d6P b5P d5P h5P|e5 h8 h2","a6P f5R f4P b3P c3P d3P e3P f2P g2P|c5 c1 h2 g4"]],"loper":["stars",["f4B|e3 c7","e6B b5P a4P h4P|a2 g6 e8","c7P f6P b5B h4P d3P d2P|d1 e8 c8 a8"]],"dame":["stars",["e2Q|h5 e6 c4","a8Q c7P c5P g5P b2P|a3 c8 c2 a6","h7P a6P b6P h6P a5Q c5P h3P a2P g2P|d3 e1 e7 a1 e3"]],"paard":["stars",["g5N|c3 d5","b5N c4P d3P b2P|e6 a5 c5","e7N g7P g6P d4P h4P h2P|h5 g8 d2 c3"]],"koning":["sneak",["a8r h2K|d6","a7b d2K g1r|a8","c7r f7n a3b h1K|g8"]],"pion":["eat",["a2P b3b a4n","b2P c3n d5r e6r","a2P b3n c4n d5r e6r f7r"]],"materiaal":["eat",["a5p b5p e4n a3R","f8n b6p h6p e5B d4p","a7b f7p f6p c4Q h4p f1n"]],"dreiging":["sneak",["d3n g3b d2R|g4","c5n g5r a2B|h1 b1","b6r d4n b2b f1Q|g7 d8 d3"]],"veilig":["eat",["a4p b4b a3p h2R","a6p a5Q b5n b4p g1b","d6n a5p a4p f4p c2b c1R"]],"verdedigen":["sneak",["a7r b1N|c6","f4r a2b c2N|c3 b7","d5p b3q e1N|g5 d4"]],"schaak":["sneak",["c8r d2K a1r|f7","g7n e5b c2K d2b|g6","h8q b1K|a7"]],"vork":["eat",["h8b c5N f4r","b7N f4b d3p e1r"]]};
export function huntStart(id,round){
 const [mode,rounds]=huntLevels[id],[pieces,stars='']=rounds[round].split('|'),list=pieces.split(' '),b=Array(64).fill('');
 for(const x of list)b[at64(x)]=x[2];
 const white=list.filter(x=>x[2]===x[2].toUpperCase()),hero=white.length===1?white[0]:white.find(x=>x[2]!=='P');
 return {b,at:at64(hero),left:mode==='eat'?list.length-white.length:stars.split(' ').map(at64)};
}

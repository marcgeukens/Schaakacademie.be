// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-yue.json aan.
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
 {id:'bord',title:'棋盤同棋子',icon:'♟',intro:'國際象棋嘅棋盤有64個小方格。棋子企喺格仔入面，唔似中國象棋咁企喺交叉點。白方永遠行先。字母a到h同數字1到8話你知每隻子喺邊。右下角嗰格係淺色。',rule:'每一格有個字母同數字。白后由淺色格出發，黑后由深色格出發。',items:[
 tap(START,'撳一下e1隻白王。','e1','白王喺最下面嗰行，喺后隔籬。','白王由e1出發。'),
 tap(START,'撳一下白后。','d1','搵下王隔籬、企喺淺色格嗰隻后。','白后由淺色格d1出發，黑后由深色格d8出發。'),
 quiz('邊隻色行先？',['白方','黑方','年紀最細嗰個'],0,'諗下邊個行先嘅規則。','白方永遠行先，之後白黑輪流行。') ]},
 {id:'toren',title:'車',icon:'♜',intro:'車行直線：向前、向後、向左、向右。只要條路冇子擋住，想行幾遠都得。',rule:'車行直線，永遠唔行斜。',items:[
 move(mini({d4:'R'}),'將白車由d4行去d7。','d4d7','留喺字母d嘅格。','車直上三格。'),
 move(mini({b3:'R'}),'將車行去g3。','b3g3','喺同一行向右行。','只要條路冇嘢擋，車都可以打橫行。'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'用你隻車食咗隻黑兵。','d4g4','車上面有隻白兵擋住。睇下右邊。','車食咗g4隻黑兵。佢唔可以跳過白兵。') ]},
 {id:'loper',title:'象',icon:'♝',intro:'象打斜行，呢啲斜線叫對角線。只要冇嘢擋，想行幾遠都得。佢可以「過河」，唔似中國象棋啲象淨係守屋企。',rule:'象永遠留喺同一隻色嘅格。',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'將象行去f6。','d4f6','向右上角打斜行兩格。','象沿住條斜線由d4行去f6。'),
 move(mini({b2:'B',h8:'',g8:'k'}),'將象行去e5。','b2e5','沿住c3、d4同e5行。','象留喺同一隻色。'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'用象食咗隻黑兵。','c3e5','由你隻象打斜望。去黑兵條路係咪通㗎？','象食咗e5隻兵。佢唔可以跳過b4隻白兵。') ]},
 {id:'dame',title:'后',icon:'♛',intro:'后又識得好似車咁行，又識得好似象咁行：直線斜線都得。想行幾遠都得，但唔可以跳過其他子。佢勁過中國象棋隻士好多！',rule:'直線斜線都得，但條路要通。',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'將后行去f6。','c3f6','后可以好似象咁打斜行。','后打斜行三格。'),
 move(mini({d3:'Q'}),'將后行去d7。','d3d7','后可以好似車咁行直線。','后都可以直上。'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'食咗隻黑馬。','c4f4','睇下同一行嘅右邊。','后食咗f4隻馬，冇跳過任何子。') ]},
 {id:'paard',title:'馬',icon:'♞',intro:'馬行L形：直行兩格，再打橫一格，即係「馬行日」。佢係唯一可以跳過其他子嘅棋子。呢度冇「屈馬腳」㗎！',rule:'直兩格，橫一格。馬每次都落喺另一隻色嘅格。',items:[
 move(mini({d4:'N'}),'由d4跳去f5。','d4f5','向右兩格，向上一格。','呢個就係L形：兩格加一格。'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'將白馬跳去f3。','g1f3','向上兩格，向左一格。','馬可以跳過啲兵。'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'用你隻馬食咗隻黑車。','d4f5','向右數兩格，再向上一格。','馬食咗f5隻黑車。佢可以跳過其他子。') ]},
 {id:'koning',title:'王',icon:'♚',intro:'王每次行一格，直斜都得。佢絕對唔可以行去會畀人攻擊嘅格，所以兩個王永遠唔可以貼住企。呢度冇九宮，個王可以行勻成個棋盤。',rule:'每次一格，淨係去安全嘅格。',items:[
 move(P({e3:'K',h8:'k'}),'將王行去e4。','e3e4','直上一格。','e4係空嘅，亦冇畀人攻擊。'),
 move(P({e3:'K',h8:'k',f5:'r'}),'將王行去d4。','e3d4','黑車攻擊緊f線啲格。睇下其他格。','王喺d4好安全。黑車攻擊緊f3同f4。'),
 quiz('兩個王可唔可以貼住企？',['可以','唔可以'],1,'王攻擊佢周圍每一格。','唔可以：咁每個王都會攻擊緊另一個王。王不見王，呢度都係！') ]},
 {id:'pion',title:'兵',icon:'♟',intro:'白兵向第8行行，黑兵向第1行行。兵每次向前行一個空格。第一次行嗰陣，如果前面兩格都係空，可以行兩格。兵食子就要打斜向前一格。',rule:'直行斜食。有去冇返。',items:[
 move(mini({e2:'P'}),'將白兵行前兩格。','e2e4','白兵仲喺出發格。第一步可以行兩格。','e2-e4行得，因為e3同e4都係空。'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'用兵食咗隻黑馬。','d4e5','兵打斜食，唔可以直食。','兵喺e5食子。d5隻黑兵擋住咗直路。'),
 move(mini({d7:'p'},'b'),'將黑兵行前兩格。','d7d5','黑兵向第1行行。','黑兵第一步可以由d7行去d5，因為d6同d5都係空。') ]},
 {id:'materiaal',title:'食子同子力',icon:'♜',intro:'食子，即係將你隻子行去對方隻子嗰格，再攞走佢。我哋用分數比較棋子：兵 1分，馬 3分，象 3分，車 5分，后 9分。對方個王永遠唔可以食走。',rule:'睇清楚先，食完之後你隻子安唔安全。',items:[
 move(mini({b3:'R',b6:'n'}),'用你隻車食咗隻黑馬。','b3b6','車直上。','你贏咗隻3分嘅馬。黑方冇辦法即刻食返你隻車。'),
 quiz('邊隻子最值錢？',['馬','車','兵'],1,'諗下每隻子值幾多分。','車值5分，馬值3分，兵值1分。'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'食分數最高嗰隻子，但唔好畀人即刻食返你隻后。',['d4g4'],'比較下黑車同黑兵各值幾多分。','你隻后食咗g4隻車，而且唔會即刻畀人食。贏到5分。') ]},
 {id:'dreiging',title:'畀人攻擊同有保護',icon:'♝',intro:'對方食得到嘅子，叫「畀人攻擊」。你自己啲子可以幫佢食返，叫「有保護」，象棋叫「有根」。每步之前，睇下邊啲子有危險。',rule:'對手可以食到我邊啲子？',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'白車攻擊緊邊隻黑子？','d7','由白車直望上去。','白車攻擊緊d7隻黑馬。'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'黑車攻擊緊邊隻白子？','d2','由黑車直望落去。','d2隻馬畀人攻擊。'),
 quiz('白方想用車食咗e5隻黑兵。邊隻黑子可以食返？',['黑象','冇子食到','黑王'],0,'睇下邊隻黑子可以打斜行去e5。','黑象保護住e5隻兵。如果白方食咗隻兵，隻象就可以食返隻車。',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'安全咁贏子',icon:'♜',intro:'有時你可以食到對方嘅子，自己一隻都唔蝕。記得睇下食完之後隻子安唔安全。',rule:'你可唔可以食咗佢，又唔畀人即刻食返？',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'食咗隻黑馬，但唔好蝕咗你隻車。','d4d6','d6隻馬冇人保護。g4隻兵就有：h5隻兵可以食返。','你隻車安全咁食咗d6隻馬。如果去食g4，h5隻兵就可以食返。'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'食咗隻黑車，但唔好蝕咗你隻象。','c3f6','由你隻象打斜望上去。','你贏咗隻5分嘅車，你隻象都好安全。'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'用你隻馬食分數最高嗰隻子，同時要保證隻馬安全。','c4e5','比較下你隻馬食得到嘅黑子各值幾多分。','你贏咗隻9分嘅黑后，自己隻馬都冇蝕。') ]},
 {id:'verdedigen',title:'救返受威脅嘅子',icon:'♞',intro:'對方想食你隻子，好多時仲有得救。行去安全嘅格，食咗攻擊嗰隻，或者喺中間墊隻子。',rule:'睇下邊隻子有危險，行完之後佢安唔安全。',items:[
 move(mini({d4:'N',d7:'r'}),'黑車攻擊緊你隻馬。將隻馬行去安全嘅格。',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'你隻馬可以由d線跳走。','你隻馬唔喺d線喇。黑車食唔到佢。'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'黑車攻擊緊你隻象。將隻象行去安全嘅格。',['b2a3','b2c1','b2c3','b2d4','b2e5'],'打斜離開b線，睇下隻象會唔會行入新嘅攻擊。','你隻象好安全。冇黑子可以即刻食佢。'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'f5隻黑兵攻擊緊你隻車。用隻車食一隻黑子，令佢安全。','e4e7','車可以向上行到馬嗰度。','你隻車食咗e7隻馬。黑兵喺嗰度食唔到你隻車。') ]},
 {id:'schaak',title:'認出將軍，學識解將',icon:'♚',intro:'你個王畀人攻擊，就叫畀人將軍。你一定要即刻解將：行開個王，食咗攻擊嗰隻，或者喺中間墊隻子。',rule:'畀人將軍？行完呢步，你個王一定要安全。',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'邊隻黑子將緊軍？','e7','由你個王沿直線望。','e7隻車攻擊緊e1個王。'),
 move(P({e1:'K',e7:'r',h8:'k'}),'將你個王行去安全嘅格。',['e1d1','e1d2','e1f1','e1f2'],'將個王行左或者行右。','你個王離開咗黑車條線，安全喇。'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'用你隻象解將。將佢行去e5。','c3e5','象可以擋喺黑車同你個王中間。','象擋喺黑車同白王中間。個王唔再畀人將軍。') ]},
 {id:'mat',title:'你第一次將死',icon:'♛',intro:'將死，即係個王畀人將軍，而且冇任何合法嘅棋可以解將。盤棋就完咗。逼和，係個王冇畀人將軍，但一步合法嘅棋都冇。咁算和棋。留意：中國象棋困斃係輸，呢度係和㗎！',rule:'將死：個王走唔甩，攻擊嘅子食唔到，亦擋唔到。',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'用后喺g7將死。','g6g7','白王保護住g7隻后。黑王仲有冇地方去？','將死！黑王去唔到h7同g8，亦食唔到隻后，因為白王保護住佢。'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'用車喺a8將死。','a1a8','黑王畀自己啲兵困住。將你隻車行去最上面嗰行。','你隻車沿第8行將軍。個王走唔甩：g8畀人攻擊，g7同h7企住自己啲兵。呢招叫底線殺，有啲似「悶宮」。'), 
 quiz('幾時先係將死？',['個王畀人將軍，而且冇一步解到將','冇棋可以行，但冇畀人將軍','個王畀人將軍，但仲走得甩'],0,'將死嘅時候，個王一定係畀人將緊軍。','將死，即係個王畀人將軍，而且解唔到。冇棋可以行但冇畀人將軍，就係逼和。') ]},
 {id:'beginstelling',title:'你第一盤棋',icon:'♞',intro:'開局先將一隻兵行去棋盤中間。出動啲馬同象，再令個王安全。而家仲未使背開局。',rule:'每步之前，睇下你個王或者其他子有冇危險。',items:[
 move(START,'將白方中間兩隻兵其中一隻行前兩格。',['e2e4','d2d4'],'睇下d2同e2嘅白兵。','你隻兵幫手控制中心，亦讓咗路畀其他子。'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','將白馬跳出嚟，擺喺f3個王隔籬。','g1f3','馬會跳過自己啲兵。','你隻馬出動咗，仲攻擊緊e5隻黑兵。'),
 quiz('每步之前，咩係好習慣？',['盡快派隻后出去','睇下我個王或者其他子有冇畀人攻擊','淨係諗自己下一步'],1,'行完之後，對手可以做咩？','睇下對手可以食咩先，就可以少犯好多錯。') ]},
 {id:'bijzonder',title:'特別規則',icon:'♔',intro:'有三種特別行法。王車易位：你個王向車行兩格，嗰隻車就跳去佢另一邊。兩隻子都未郁過，中間亦唔可以有子。個王唔可以畀人將緊軍，唔可以經過畀人攻擊嘅格，亦唔可以停喺畀人攻擊嘅格。升變：兵行到最後一行，變成后、車、象或者馬。食過路兵：對方隻兵第一步行兩格，停喺你隻兵隔籬，你可以即刻打斜食咗佢，當佢只係行咗一格。',rule:'王車易位、升變同食過路兵都有自己嘅規則。',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'做次短易位：將白王向右行兩格。','e1g1','先撳e1，再撳g1。隻車會自動去f1。','王安全去到g1，隻車去到f1。條路係空，個王亦冇經過畀人攻擊嘅格。'),
 move(P({a1:'K',e7:'P',h8:'k'}),'將白兵行到最後一行，變做后。','e7e8q','將兵行去e8。呢題佢會自動變做后。','兵行到最後一行，變做后。真正對局入面，你都可以揀車、象或者馬。'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','黑方隻兵啱啱行咗兩格，由d7到d5。用你隻白兵食過路兵。','e5d6','將白兵打斜行去空格d6，當黑兵只係行咗一格。','d5隻黑兵畀人食咗。食過路兵一定要喺對方隻兵行兩格之後即刻做。') ]},
 {id:'vork',title:'第一次雙重攻擊',icon:'♞',intro:'雙重攻擊，即係一步棋同時攻擊兩隻子。馬特別叻。如果其中一隻係王，對手就要先解將。',rule:'用一步安全嘅棋同時攻擊兩隻子。',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'將馬行去d6，同時攻擊黑王同車。','e4d6','睇下你隻馬喺d6攻擊邊兩隻黑子。','你隻馬攻擊f7個王同e8隻車。黑方要先解將。'), 
 quiz('點解雙重攻擊咁好用？',['對手通常只可以救一隻','你可以同時食兩隻子','你可以食咗個王'],0,'每人每次只可以行一步。','對手通常只可以救一隻子，另一隻好多時就歸你。'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'將你隻馬行去可以同時攻擊黑王同車嘅位。','b5c7','馬由c7去得到a8，亦去得到e8。','你隻馬喺c7將軍，同時攻擊隻車。用馬做嘅雙重攻擊叫「馬嘅捉雙」。') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'閃擊',icon:'♝',intro:'有時真正出手嘅唔係你行嗰隻棋，而係佢後面嗰隻。讓開條線，就可以同時攻擊兩樣嘢。如果前面嗰隻仲順便將軍，對手就嚟唔切救后。',rule:'搵下擋喺自己車、象、后前面嘅棋：佢可唔可以將住軍走開？',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','用閃擊贏咗隻后。',['d3h7'],'你隻象擋住隻車。象行去邊度可以將軍？','隻象喺h7棄子將軍，個王一定要應，你隻車就趁機喺d6食咗隻后。'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','棄后！呢個係真實對局：列蒂對塔塔高華，維也納1910年。',['d3d8'],'引個王去d8，再睇下象同車可以點樣夾擊。','個王一定要食。跟住象走開變成雙將，再行兩步就將死。'),
 quiz('點解雙將咁勁？',['你可以連行兩步','淨係行王先救到','一定贏到隻后'],1,'可唔可以同時食晒或者擋晒兩隻攻你嘅棋？','食子或者墊子淨係對付到一隻。兩隻一齊將，個王唯有自己走。')]},
 {id:'spies',pro:true,title:'串擊',icon:'♜',intro:'串擊即係攻擊一隻重要嘅棋，而同一條線後面仲有另一隻。前面嗰隻一定要走，後面嗰隻就係你嘅。啱啱同牽制相反。',rule:'個王同另一隻棋喺同一條線？就沿住條線將軍。',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','將軍，贏后。',['a1e1'],'個王同隻后都喺e線。','個王一定要離開條線，隻車就喺e8食后。'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','用隻象贏隻車。',['b1a2'],'畫一條穿過個王到隻車嘅斜線，由邊度開始？','隻象喺a2將軍，個王一走，g8隻車就係你嘅。'),
 quiz('牽制同串擊有咩分別？',['串擊嘅時候，重要啲嗰隻喺前面','串擊淨係馬先做到','冇分別'],0,'睇下邊隻喺前面。','牽制係細嗰隻喺前面，走唔得；串擊係大嗰隻喺前面，唔走唔得。')]},
 {id:'lokken',pro:true,title:'引入同引離',icon:'♛',intro:'有時棄一隻棋，係為咗引對方隻棋去衰位，或者引開佢重要嘅任務。棄子要蝕分，但之後賺番嘅多好多。',rule:'問下自己：我想佢個王或者隻后去邊格？',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','兩步殺。夠唔夠膽？',['c4g8'],'個王匿喺角落，淨返g8一個空位。塞咗佢！','隻車一定要喺g8食后，個王畀自己人塞死，隻馬喺f7將死。呢招叫悶殺。'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','棄車贏后。',['h1h8'],'個王保護緊隻后。引佢走。','個王一定要喺h8食車，隻后就冇人睇。你喺f8食后，仲順便將軍。'),
 quiz('你送隻棋出去。幾時先係好嘅棄子？',['睇落好型','對手冇留意嗰陣','已經睇通之後點行'],2,'棄子唔係賭錢。','計清楚先：對方食咗會點，唔食又會點。')]},
 {id:'bewaker',pro:true,title:'消除保護',icon:'♞',intro:'有人保護嘅棋睇落好安全。但係邊個保護緊佢？食咗或者趕走嗰個保鑣，佢即刻得返自己一個。',rule:'見到有保護嘅棋，問先：邊個係保鑣？食唔食到佢？',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','食咗個保鑣先，再贏多隻棋。',['b5c6'],'你隻馬想喺d4食子。邊個保護緊嗰格？','c6隻馬係唯一嘅保鑣。黑方冇可能又食返又救隻象。'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','兩步殺：邊個守住h7？',['d5f6'],'你隻后同隻象都望住h7，得一隻馬頂住。','你喺f6食咗個守衛。黑方用乜食返都好，隻后喺h7將死。'),
 quiz('一隻棋畀人攻一次，又有一次保護。點先贏到佢？',['即刻食','加多隻棋去攻，或者搞走個保鑣','等佢自己走'],1,'數下有幾多隻攻，幾多隻守。','攻嘅多過守嘅，先贏到隻棋。')]},
 {id:'tussen',pro:true,title:'過門',icon:'♞',intro:'對手食咗你隻棋，以為你實會即刻食返。但係使唔使咁急呢？有時先行一步更勁嘅：將軍、將死，或者更大嘅威脅。之後再食返都未遲。',rule:'食返之前睇下先：有冇得將軍先？',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','黑方啱啱食咗你隻后。唔好急住食返，兩步就將得死！',['c4f7'],'三隻輕子已經圍住個王。喺f7將軍先。','個王淨係可以去e7，跟住隻馬喺d5將死。呢個就係出名嘅列加殺法。'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','啱啱換后，輪到你食返。不過有步更好嘅行先。',['d5e7'],'邊隻棋可以食子又將軍？','隻馬喺e7食象兼將軍先，再慢慢喺d1食后，賺多一隻棋！'),
 quiz('點解過門通常都係將軍？',['將軍一定要應','將軍有分加','唔係就犯規'],0,'畀人將軍，對手一定要做咩？','畀人將軍嗰陣，對手冇時間搞自己嘅嘢，所以你乜都唔會蝕。')]},
 {id:'rij',pro:true,title:'底線弱點',icon:'♜',intro:'易位之後，個王通常匿喺三隻兵後面。安全就安全，但係都畀人困住咗！有車或者后落到底線就將死。所以關鍵係：邊個守住條底線？',rule:'及早幫個王開個窗透吓氣，例如郁一郁h兵。',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','棄后，兩步殺。',['b2b8'],'邊個守住b8？又係邊個喺b1撐你？','隻車一定要喺b8食，你隻車食返就將死。'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','又係兩步殺。仲夠唔夠膽？',['e2e8'],'隻黑后自己一個守住成條底線。','隻后喺e8棄子，畀人食咗之後你隻車跟上，個王連個窗都冇。'),
 quiz('點樣防止底線殺？',['行個王去中間','乜都唔理，換晒啲車','將個王前面隻兵推一格'],2,'個王要有條路走。','開個窗淨係使一步，遲啲可能救返成盤棋。得閒嗰陣就行啦。')]},
 {id:'aanval',pro:true,title:'攻王',icon:'♝',intro:'好嘅攻勢唔係靠一隻棋，而係靠三四隻。調晒佢哋去個王附近先，然後先打爛幅兵牆，有時仲要棄子。',rule:'數下個王周圍攻同守嘅棋。你多過佢？咁就大膽去馬。',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','希臘禮物：棄象。',['d3h7'],'跟住隻馬可以去g5，隻后可以去h5。點引個王出嚟？','喺h7食咗隻象之後，隻馬喺g5將軍，隻后跟住殺到，個王就冇牆擋喇。'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','個王退返去g8。叫隻后出場！',['d1h5','d1d3'],'隻后去邊格可以威脅喺h7將死？','而家威脅喺h7將死，黑方要賠好多棋先擋得住。'),
 quiz('幾時棄象攻王通常最勁？',['個王一易位就得','我隻馬同隻后都即刻跟得上嘅時候','我落後嘅時候'],1,'得隻象係將唔死㗎。','冇後援嘅話，咁就係白送隻象。所以計咗先：隻馬去g5，隻后去h5，跟住呢？')]},
 {id:'eind',pro:true,title:'殘局：王同兵',icon:'♚',intro:'棋盤就快冇晒棋嗰陣，個王就變咗戰士。叫佢行喺隻兵前面，同對方個王面對面，中間隔一格。輪到對手行嘅話，佢就要讓路。呢個叫對王。',rule:'個王行先，隻兵跟尾。',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','得一步贏到，係邊步？',['d2e3'],'叫你個王正正對住個黑王。','喺e3形成對王。黑王唯有讓開，你個王就向前行。'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','三兵對三兵，兩邊個王都嚟唔切幫手。突破！',['b5b6'],'棄咗中間隻兵先。','黑方用邊隻兵食都好，都會開咗條路。你總有一隻兵升到后。'),
 quiz('有通路兵嘅殘局，隻車應該擺喺邊？',['喺通路兵後面','喺通路兵前面','喺個王隔籬'],0,'隻兵行得越遠，隻車就越闊落。係邊一邊？','喺後面，隻車推住隻兵行，越嚟越闊落；喺前面就淨係阻住晒。')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','噗噗！啲階磚好靚呀。我隻飛碟泊邊？','每格都有個名㗎，噗噗：一個字母加一個數字。記住佢，就搵到你個停機坪。'],
 toren:['bliep','嘟。提問：車可唔可以抄捷徑轉彎？','唔得，嘟嘟。車好似港鐵咁：直路行。要轉線，就要行多一步。'],
 loper:['vonk','吼！點解隻象唔可以直衝？','因為打斜行先係佢嘅本領，火火。仲好笑嘅係：佢一世都唔會踩到另一隻色。'],
 dame:['kosma','本王認為，后乜都做得。始終係一宮之主。','差唔多，陛下。直又得斜又得，想行幾遠都得。不過佢唔識跳。'],
 paard:['kwak','呱——！終於有隻識跳嘅子喇！佢跳得幾遠？','永遠一樣遠，呱呱：直兩格，橫一格。馬行日，睇唔睇到？'],
 koning:['piep','點解個王淨係行一小步？佢都有啲驚呀？','佢係小心啫，米米。佢畀人捉到，盤棋就輸。所以每步都要睇清楚。'],
 pion:['blub','咁細隻！兵有咩用㗎，噗？','兵細志氣大，噗噗。行到對岸，就可以變做后。邊個話兵仔冇將來？'],
 materiaal:['bliep','計算：三隻兵靚過一隻車。啱唔啱？','計下分，嘟嘟：三隻兵係3分，一隻車係5分。你唔係好識計數㗎咩？'],
 dreiging:['piep','我點知有冇得人驚嘅嘢嚟緊？','問得好，米米。對方每行一步，你就睇下：佢而家可以食我邊隻子？'],
 veilig:['vonk','我見子就食！食晒佢！係咪好醒？','冇人食返先得，火火。睇咗先，再擘大口。'],
 verdedigen:['piep','佢哋攻擊我隻馬，我就想即刻走人。得唔得？','梗係得，米米。三十六計，走為上計。不過都可以食返佢，或者喺中間墊隻子。'],
 schaak:['oehoe','經典問題，同行：畀人將軍，有幾多種解法？','三種，教授：走開、食咗、墊子。冇第四種。'],
 mat:['kosma','本王想要對方個王。可唔可以食咗佢？','唔使，陛下。佢冇路走，你就贏咗。呢樣叫將死。'],
 beginstelling:['oehoe','我啲學生鍾意先行邊兵。你點睇？','行中間，教授。再帶啲馬同象出嚟。啲兵仲瞓緊覺，點打仗？'],
 bijzonder:['blub','噗？！王同車一齊郁？咁唔係出貓咩？','真係得㗎，噗噗。每盤一次，而且條路要通、要安全。呢樣叫王車易位。'],
 vork:['kwak','呱！我隻馬可唔可以同時睇中兩籠點心？','得，呱呱。對方只可以救一隻。所以叫「捉雙」！'],
 aftrek:['fabiaan','你睇住我隻左手先……咦，隻后唔見咗！呢招喺棋度叫咩名？','呢招叫閃擊。個個望住郁嗰隻，出手嘅係後面嗰隻。'],
 spies:['joris','我哋廚房乜都可以串起嚟燒。棋子都可以串㗎？','梗係得啦。一條線兩隻棋，你隻車就係支竹籤。前面嗰隻走咗，後面嗰隻歸你。'],
 lokken:['isabeau','有三個王子嚟搵我。我喺樓梯放咗件點心。你估佢哋企咗去邊？','啱啱好企咗喺你想要嘅位。呢招就係引入。喺棋盤度，嗰件點心叫棄子。'],
 bewaker:['machteld','聽講嗰隻象咁安全，全靠隻馬睇住。真㗎？','千真萬確。所以請走隻馬，隻象就冇人理喇。'],
 tussen:['zwart','有人打我。我唔還手。未係時候。','高招。行咗步冇人估到嘅先，再同佢計數。'],
 rij:['roderik','我大門口企住三個人！仲有乜嘢可以出事？','後門囉。後門冇人睇，敵人大搖大擺就行入嚟。'],
 aanval:['kosma','本王要攻打一座宮殿。派幾多艘星艦好？','一艘太少，陛下。三艘先叫進攻。集合咗先，再拆牆。'],
 eind:['anselmus','棋盤就快冇晒棋。不如抖陣，飲啖茶先？','好戲先啱啱開始。個王着返對靴，親自上陣。']
};
const huntTexts={
 toren:['車摘星星','摘晒啲星星。用最少步數得唔得？'],loper:['打斜摘星星','用你隻象摘晒啲星星。有時兜路仲快。'],
 dame:['皇后摘星星','用你隻后摘晒啲星星。先摘邊粒？'],paard:['跳住摘星星','用你隻馬摘晒啲星星。每次都數下個「日」字。'],
 koning:['避開看更','帶你個王行去粒星度。唔好踩畀人攻擊嘅格！'],pion:['過對岸','用你隻兵食晒啲黑子。佢淨係可以打斜向前食。'],
 materiaal:['食晒佢','用最少步數食晒啲黑子。'],dreiging:['靜靜雞避開看更','摘啲星星，但千祈唔好落喺畀人攻擊嘅格。'],
 veilig:['睇咗先，再擘大口','食晒佢。小心：有啲子有人睇住。先食邊隻？'],verdedigen:['馬大逃亡','帶你隻馬避開看更，去摘星星。'],
 schaak:['王走佬','帶你個王行去粒星度，一次都唔可以畀人將軍。'],vork:['為食馬','用你隻馬食晒啲黑子。每一跳都要諗清楚。']
};
lessons[0].items.push({kind:'coords',n:5,title:'幫噗噗降落',prompt:'撳一下噗噗隻飛碟應該降落嘅格。'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['將死大師','四次一步將死。',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'h3隻兵保護住王隔籬嗰格。','后將死，由h3隻兵保護。'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'后守住b線。邊隻子可以喺a線將軍？','車將軍，后封晒所有逃生格。'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'用你隻象搵步將軍。','象將軍，個王冇路走。'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'你隻馬跳得過所有嘢。由邊度可以攻擊個王？','馬將死：所有逃生格都畀人佔住或者守住。']]],
 beginstelling:['排兵布陣','行一盤好棋嘅頭四步。黑方每次都會回應。',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'將王前面隻兵行前兩格。','你佔咗中心，亦讓咗路畀象同后。'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'邊隻馬可以攻擊e5隻兵？','你隻馬出動咗，一嚟就攻擊。'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'而家到隻象。帶佢去第4或者第5行嘅活躍格。','你隻象好活躍，個王好快就可以易位。'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'令你個王安全：向右兩格。','你個王安全喇，隻車亦出動咗。好棋就係咁開始！']]],
 bijzonder:['大俠嘅絕招','行四步特別嘅棋。',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'去另一邊易位：個王向左兩格。','呢個係長易位：隻車去d1，貼住個王。'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'兵都可以食住子去到對岸。','你食咗隻馬，仲攞到一隻新后。'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'黑方啱啱行咗h7去h5。食咗嗰隻兵，當佢喺h6。','食過路兵：一定要喺對方行兩格之後即刻食。'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'而家你係黑方。黑王都可以易位。','黑方短易位：個王去g8，隻車去f8。']]],
 aftrek:['拉開幕布','用閃擊贏三次。',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'邊步馬又將軍又打開條車線？','隻馬喺g6將軍。黑方食馬，你隻車就喺e7食后。'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'搵下隻馬喺邊格可以攻擊h7個王。','f6將軍，隻車直指d7隻后。'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'呢個係列蒂嗰盤棋嘅下一步。邊步象係雙將，仲要個王無路可走？','雙將！王行c7，象喺d8將死；王行e8，就等隻車嚟將死。']]],
 spies:['串燒時間','三個局面，順住條線望過去。',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'你隻兵就快升變，但係隻車擋住。由得黑方食咗佢啦！','黑方喺a7食兵，你就喺h7將軍贏車；唔食，你就升后。'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'個王同隻車都喺最上面嗰行。','b8將軍，個王行開，你喺h8食車。'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'你隻象喺度搵長斜線。','b2將軍。個王後面就係g7隻后，係你嘅喇。']]],
 lokken:['請君入甕','引兩次，其中一次你揸黑方。',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'送隻車去最上面嗰行。隻后會去咗邊？隻馬跟住可以做咩？','隻后喺c8食車，你隻馬喺e7一齊捉王同后。'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'仲記唔記得悶殺？今次揸黑方。','隻車一定要喺g1食，隻馬喺f2將死。']]],
 bewaker:['保鑣收咗工','搞走保鑣兩次，你揸黑方。',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'d5隻象得一隻棋保護。','c3隻馬冇咗，d5隻象就冇人睇。白方顧得頭嚟顧唔到尾。'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'h5隻后同d6隻象都想去h2。','f3個守衛冇咗，隻后喺h2將死。']]],
 tussen:['等陣先','兩次過門，其中一次你揸黑方。',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'列加殺法最後一步，由c3隻馬嚟收工。','隻馬喺d5將死，黑象仲沾沾自喜企喺d1，你隻后個位。'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'白方啱啱喺d8食咗你隻后。你隻馬可唔可以做啲嘢先？','隻馬喺e2食象兼將軍。d8隻后走唔甩。']]],
 rij:['叩門喇！','兩次靠底線贏。',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'c4隻后睇落有c8隻車保護。但係嗰隻車走唔走得開？','隻車喺c4食返嘅話，你隻后就喺b8將死。'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'c線上面對面。計清楚成個交換！','你用隻后換兩隻車，跟住仲威脅喺c8將死，黑方頂唔順。']]],
 aanval:['致命一擊','三個出名殺法，即管棄。',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'隻馬封咗g8同g6。點樣幫隻車開條h線？','個王喺h7食后，隻車去h4，將死。呢個叫安娜斯塔西亞殺法。'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'保羅·摩菲，巴黎1858年，喺歌劇院包廂度捉嘅棋。棄后！','隻馬一定要喺b8食后，你隻車喺d8將死。呢盤可能係史上最出名嘅棋。'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'隻后同隻馬瞄準同一格。','h7將死。隻馬保護住隻后，個王冇佢符。']]],
 eind:['步步為營','四個殘局，每個都得一步好棋。',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'搵返對王嘅位。','喺e4，你正正對住e6個黑王，佢一定要讓路。'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'唔好理隻兵住。個王行邊步可以擋住黑王？','你個王企喺隻兵前面，黑王過唔到嚟。'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'又係得一步好棋。隻兵未郁得住。','喺d3，你同d5個王形成對王。'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'列蒂1921年嘅奇蹟。你隻兵好似保唔住，對方隻兵好似追唔到，但係竟然係和棋！','個王行斜線，同時行近兩隻兵，兩個目標總會達到一個。']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'我完全唔識',desc:'我要學棋盤、棋子同規則。',start:0,tag:'由零開始',icon:'♟'},
 {title:'我識啲子點行',desc:'我要練食子同保護。',start:7,tag:'學識安全咁捉',icon:'♜'},
 {title:'我想學多啲',desc:'我要練將軍、將死、頭幾步同雙重攻擊。',start:11,tag:'簡單戰術',icon:'♞'}
];
export const beginnerPaths=paths;
const esFix=t=>String(t).replace(/([\u3000-\u9fff\uff00-\uffef“”]) +(?=[\u3000-\u9fff\uff00-\uffef“”])/g,'$1').replace(/([\u4e00-\u9fff])\.(?=\s|$|<)/g,'$1。').replace(/([\u4e00-\u9fff]),(?=[\s\u4e00-\u9fff])/g,'$1，').replace(/。+/g,'。').replace(/隻王/g,'個王');
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'王',Q:'后',R:'車',B:'象',N:'馬',P:'兵'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'原理係咁':j===0?'靚，就係佢！':['做得好！','搵得妙！','冇錯！','完全正確！'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'噗！我搵緊呢格：'+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='呢隻子去唔到嗰度。';game.mood='denk';render(false);return}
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
  oops:{joris:'哎吔，陣味唔對路。',anselmus:'唔緊要，再嚟過。',fabiaan:'射失！不過幾好笑。',machteld:'我咩都睇唔到。',roderik:'唓！再嚟！',isabeau:'爭少少。上次嗰位王子都係咁行。',zwart:'唔係。',blub:'噗？差少少。',piep:'哎……差少少。',kwak:'嘎，跳歪咗！',bliep:'嘟。需要另一步。',vonk:'吼！再嚟！',oehoe:'差少少，同學。',kosma:'唔啱。高貴啲。'},
  start:{joris:'行得喇！',anselmus:'慢慢嚟，唔使急。',fabiaan:'各位觀眾，睇住喇！',machteld:'我睇住㗎。個個都睇住㗎。',roderik:'衝呀！',isabeau:'諗清楚先，好有用㗎。',zwart:'開始啦。啲烏鴉睇緊。',blub:'噗，嗖一聲出發啦！',piep:'輕手啲呀？',kwak:'跳跳，預備——！',bliep:'嘟。遊戲已載入。',vonk:'衝呀！',oehoe:'睇清楚先，同學。',kosma:'畀本王開下眼界啦，地球人。'},
  good:{joris:'正！獎個菠蘿包你。',anselmus:'善哉善哉。',fabiaan:'登登登登！',machteld:'呢單嘢我要講畀人聽。',roderik:'係咁先啱！',isabeau:'醒目。',zwart:'好。',blub:'噗，捉到喇！',piep:'吱，好叻！',kwak:'呱——！好味！',bliep:'嘟。到達目標。',vonk:'哈！再嚟一隻！',oehoe:'非常好。',kosma:'唔錯吖。'},
  caught:{blub:'哎吔噗，畀人發現咗！',piep:'吱——！佢見到你呀！',kwak:'嘎！快啲返去！',bliep:'警報。呢格有看更。',vonk:'嗷！好燙！',oehoe:'呀，有看更。',kosma:'嘖嘖。呢度有人睇住。'},
  win:{joris:'我即刻跑去話畀人知！',anselmus:'小小奇蹟，係你創造嘅。',fabiaan:'全場起立拍掌！',machteld:'食晚飯之前，成條街都會知。',roderik:'大獲全勝！',isabeau:'終於有個識用腦嘅。',zwart:'你贏得我嘅敬意，仲有朵花。',blub:'噗噗，好嘢！',piep:'吱吱，正呀！',kwak:'呱——！後空翻！',bliep:'嘟！撒彩紙！',vonk:'嗷吼——！好嘢！',oehoe:'優秀！',kosma:'本王拍手。輕輕咁。'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='哎吔，呢格係'+sq(i)+'。我搵緊'+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'噗噗降落成功。五格都搵到晒！':'五次全中，一個都冇錯。你可以去赤鱲角做塔台指揮！';render(false);party();return}
  game.say='降落成功！下一格：'+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='你隻子去唔到'+pieceNames[game.s.b[from]]+'。細圓點標出可以去嘅地方。';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+'會畀人食。邊隻黑子睇住呢格？';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='由呢度行唔通喇。呢轉重新開始啦。'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='睇下標示嗰格。'}else game.note='呢轉重新開始，一定得。';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'白':'黑')+pieceNames[p.toUpperCase()]:star?'星星':'');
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
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'白':'黑')+pieceNames[p.toUpperCase()]:'空'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'你揸白。':'你揸黑。')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' / 3 個皇冠">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">遊戲'+(hunt?' · 第'+(game.round+1)+' / '+q.rounds:' · '+game.at+' / '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'嗯……')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'步':'步')+' · 最少步數：<strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'遊戲爆機！':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'每轉嘅皇冠：':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>呢轉贏咗！</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'冇得再短！':game.crowns[game.round]?'可唔可以少到'+game.par+'步？':'而家自己試下。')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'完成 ›':'下一課 ›')+'</button><button id="bretry" class="secondary">再玩一次</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">下一轉 ›</button>'+(ser?'':'<button id="hagain" class="secondary">重新開始</button>')
     :hunt?'<button id="hhint" class="secondary">畀個提示我</button>'+(ser?'':'<button id="hagain" class="secondary">重新開始</button>')+'<button id="hshow" class="ghost">示範一次</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'已解到':q.kind==='move'?(position.c==='w'?'輪到白方':'輪到黑方'):'睇棋盤')+'</strong><span>白方喺下面</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'白':'黑')+pieceNames[p.toUpperCase()]:'空');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'先撳你隻子，再撳目標格。':q.kind==='tap'?'撳一下要搵嘅格。':'睇下局面，揀個答案。')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','差少少！','再睇下棋盤。'+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','先揀你自己隻子','撳一下你想行嘅子。');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','咁行唔得。',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','咁行得，但唔係答案。',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','再試過',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','提示',q.hint+(q.kind==='move'&&hint===2?'目標格標咗出嚟。':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'一齊練':'到你喇',body:j===0?'睇講解，跟住標示嘅格行。':'揀答案，或者行一步。'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ 我條路':'‹ 所有入門課')+'</button><span>'+(range?range.list.length>1?'部分：'+(range.at+1)+' / '+range.list.length:'課堂':'課堂'+(l+1)+' / '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'示範':isGame(lesson.items[i])?'♛ 遊戲':'練習'+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="龍師傅"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'收埋講解':'睇講解')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>記住：</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">讀畀我聽</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'帶你行嘅示範':'練習'+j+' / '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'繼續我條路 ›':j+1===lesson.items.length?(l+1===lessons.length?'去總覽':'下一課 ›'):'下一題 ›')+'</button><button id="bretry" class="secondary">再做一次</button>':'<button id="bhint" class="secondary">畀個提示我</button><button id="bsolution" class="ghost">顯示答案</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'有提示之下解到。':'自己解到。')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'收埋講解':'睇講解';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">遊戲角</h2><span>♛ '+won+' / '+max+'皇冠</span></div><p class="games-intro">步數或者錯誤越少，皇冠越多。</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ 玩過':'未玩過')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

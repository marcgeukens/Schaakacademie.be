// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-zh.json aan.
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
 {id:'bord',title:'棋盘和棋子',icon:'♟',intro:'国际象棋的棋盘有64个小方块，叫做格子。棋子站在格子里，不像中国象棋站在交叉点上。白方总是先走。字母a到h和数字1到8告诉你每个子在哪里。右下角的格子是浅色的。',rule:'每个格子有一个字母和一个数字。白后从浅色格出发，黑后从深色格出发。',items:[
 tap(START,'点一下e1的白王。','e1','白王在最下面一排，挨着后。','白王从e1出发。'),
 tap(START,'点一下白后。','d1','找找挨着王、站在浅色格上的后。','白后从浅色格d1出发，黑后从深色格d8出发。'),
 quiz('哪种颜色先走？',['白方','黑方','年纪最小的人'],0,'想想谁先走的规则。','白方总是先走，然后白黑轮流走。') ]},
 {id:'toren',title:'车',icon:'♜',intro:'车直着走：向前、向后、向左、向右。只要路上没有子，想走多远就走多远。',rule:'车走直线，从不走斜线。',items:[
 move(mini({d4:'R'}),'把白车从d4走到d7。','d4d7','留在字母d的格子上。','车笔直向上走三格。'),
 move(mini({b3:'R'}),'把车走到g3。','b3g3','在同一排往右走。','只要路是空的，车也能横着走。'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'用你的车吃掉黑兵。','d4g4','车的上面有一个白兵挡着。看看右边。','车吃掉g4的黑兵。它不能跳过白兵。') ]},
 {id:'loper',title:'象',icon:'♝',intro:'象斜着走，这样的斜线叫对角线。只要路是空的，想走多远就走多远。它可以“过河”，不像中国象棋的象只能守家。',rule:'象永远留在同一种颜色的格子上。',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'把象走到f6。','d4f6','往右上方斜走两格。','象沿着一条斜线从d4走到f6。'),
 move(mini({b2:'B',h8:'',g8:'k'}),'把象走到e5。','b2e5','沿着c3、d4和e5走。','象留在同一种颜色上。'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'用象吃掉黑兵。','c3e5','从你的象往斜线看。到黑兵的路是空的吗？','象吃掉e5的兵。它不能跳过b4的白兵。') ]},
 {id:'dame',title:'后',icon:'♛',intro:'后既能像车那样走，也能像象那样走：直线斜线都行。想走多远就走多远，但不能跳过别的子。她比中国象棋的士厉害多了！',rule:'直线或斜线都行，但路要是空的。',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'把后走到f6。','c3f6','后可以像象那样斜着走。','后斜走三格。'),
 move(mini({d3:'Q'}),'把后走到d7。','d3d7','后可以像车那样直着走。','后也能笔直往上走。'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'吃掉黑马。','c4f4','看同一排的右边。','后吃掉f4的马，没有跳过任何子。') ]},
 {id:'paard',title:'马',icon:'♞',intro:'马走L形：直走两格，再横走一格，就是“马走日”。它是唯一能跳过别的子的棋子。这里没有“蹩马腿”！',rule:'直两格，横一格。马每次都落在另一种颜色的格子上。',items:[
 move(mini({d4:'N'}),'从d4跳到f5。','d4f5','向右两格，向上一格。','这就是L形：两格加一格。'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'把白马跳到f3。','g1f3','向上两格，向左一格。','马能跳过兵。'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'用你的马吃掉黑车。','d4f5','向右数两格，再向上一格。','马吃掉f5的黑车。它可以跳过别的子。') ]},
 {id:'koning',title:'王',icon:'♚',intro:'王每次走一格，直的斜的都行。它绝不能走到会被攻击的格子，所以两个王永远不能挨在一起。这里没有九宫，王可以走遍全盘。',rule:'每次一格，只去安全的格子。',items:[
 move(P({e3:'K',h8:'k'}),'把王走到e4。','e3e4','笔直向上一格。','e4是空的，也没被攻击。'),
 move(P({e3:'K',h8:'k',f5:'r'}),'把王走到d4。','e3d4','黑车攻击着f线的格子。看看别的格子。','王在d4很安全。黑车攻击着f3和f4。'),
 quiz('两个王可以挨在一起吗？',['可以','不可以'],1,'王攻击它周围的每一格。','不可以：那样每个王都在攻击另一个王。王不见王，这里也一样！') ]},
 {id:'pion',title:'兵',icon:'♟',intro:'白兵往第8排走，黑兵往第1排走。兵每次向前走一个空格。第一次走时，如果前面两格都空着，也可以走两格。兵吃子时斜着向前一格。',rule:'直着走，斜着吃。只进不退。',items:[
 move(mini({e2:'P'}),'把白兵往前走两格。','e2e4','白兵还在出发格。第一步可以走两格。','e2-e4可以走，因为e3和e4都空着。'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'用兵吃掉黑马。','d4e5','兵斜着吃，不能直着吃。','兵在e5吃子。d5的黑兵挡住了直走的路。'),
 move(mini({d7:'p'},'b'),'把黑兵往前走两格。','d7d5','黑兵朝第1排走。','黑兵第一步可以从d7走到d5，因为d6和d5都空着。') ]},
 {id:'materiaal',title:'吃子和子力',icon:'♜',intro:'吃子，就是把你的子走到对方子所在的格子，再把那个子拿走。我们用分数比较棋子：兵 1分，马 3分，象 3分，车 5分，后 9分。对方的王永远不能吃掉。',rule:'先看清楚，吃完之后你的子安不安全。',items:[
 move(mini({b3:'R',b6:'n'}),'用你的车吃掉黑马。','b3b6','车笔直往上走。','你赢了一个3分的马。黑方没法马上吃回你的车。'),
 quiz('哪个子最值钱？',['马','车','兵'],1,'想想每个子值多少分。','车值5分，马值3分，兵值1分。'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'吃掉分值最高的子，同时别让你的后马上被吃。',['d4g4'],'比一比黑车和黑兵各值多少分。','你的后吃掉g4的车，而且不会马上被吃。赢得5分。') ]},
 {id:'dreiging',title:'被攻击和有保护',icon:'♝',intro:'对方能吃掉的子，叫“被攻击”。你自己的子能帮它吃回来，叫“有保护”。象棋里叫“有根”。每一步之前，看看哪些子有危险。',rule:'对手能吃掉我的哪些子？',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'白车正在攻击哪个黑子？','d7','从白车笔直往上看。','白车攻击着d7的黑马。'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'黑车正在攻击哪个白子？','d2','从黑车笔直往下看。','d2的马被攻击。'),
 quiz('白方想用车吃掉e5的黑兵。哪个黑子能吃回来？',['黑象','没有子能吃','黑王'],0,'看看哪个黑子能斜着走到e5。','黑象保护着e5的兵。如果白方吃掉兵，象就能吃掉车。',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'安全地赢子',icon:'♜',intro:'有时你能吃掉对方的子，自己却一个不丢。记得看看吃完之后你的子安不安全。',rule:'你能吃掉它，又不被马上吃回来吗？',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'吃掉黑马，但别丢掉你的车。','d4d6','d6的马没人保护。g4的兵有保护：h5的兵能吃回来。','你的车安全地吃掉了d6的马。要是去吃g4，h5的兵就能吃回来。'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'吃掉黑车，但别丢掉你的象。','c3f6','从你的象往斜上方看。','你赢了一个5分的车，你的象也很安全。'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'用你的马吃掉分值最高的子，同时保证马安全。','c4e5','比较你的马能吃的黑子各值多少分。','你赢得了9分的黑后，自己的马也没丢。') ]},
 {id:'verdedigen',title:'救出受威胁的子',icon:'♞',intro:'对方要吃你的子时，常常还有救。把子走到安全格，吃掉攻击的子，或者在中间垫一个子。',rule:'看看哪个子有危险，走完之后它安不安全。',items:[
 move(mini({d4:'N',d7:'r'}),'黑车攻击着你的马。把马走到安全的格子。',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'你的马能从d线跳开。','你的马不在d线上了。黑车吃不到它了。'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'黑车攻击着你的象。把象走到安全的格子。',['b2a3','b2c1','b2c3','b2d4','b2e5'],'斜着离开b线，看看象会不会走进新的攻击。','你的象很安全。没有黑子能马上吃它。'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'f5的黑兵攻击着你的车。用车吃掉一个黑子，让车安全。','e4e7','车可以往上走到马那里。','你的车吃掉e7的马。黑兵在那里吃不到你的车。') ]},
 {id:'schaak',title:'认出将军，学会解将',icon:'♚',intro:'你的王被攻击，就叫被将军。你必须马上解将：把王走开，吃掉攻击的子，或者在中间垫一个子。',rule:'被将军了？走完这一步，你的王一定要安全。',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'哪个黑子在将军？','e7','从你的王沿直线看。','e7的车攻击着e1的王。'),
 move(P({e1:'K',e7:'r',h8:'k'}),'把你的王走到安全的格子。',['e1d1','e1d2','e1f1','e1f2'],'把王往左或往右走。','你的王离开了黑车的直线，安全了。'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'用你的象解将。把它走到e5。','c3e5','象可以挡在黑车和你的王中间。','象挡在黑车和白王中间。王不再被将军了。') ]},
 {id:'mat',title:'你的第一次将死',icon:'♛',intro:'将死，就是王被将军，而且没有任何合法的棋能解将。这盘棋就结束了。逼和，是王没被将军，但一步合法的棋也没有。这算和棋。注意：在中国象棋里，困毙是输；在这里是和！',rule:'将死：王跑不掉，攻击的子吃不到，攻击也挡不住。',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'用后在g7将死。','g6g7','白王保护着g7的后。黑王还有地方去吗？','将死！黑王去不了h7和g8，也吃不了后，因为白王保护着她。'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'用车在a8将死。','a1a8','黑王困在自己的兵后面。把你的车走到最上面一排。','你的车沿第8排将军。王逃不掉：g8被攻击，g7和h7站着自己的兵。这叫底线杀，有点像“闷宫”。'), 
 quiz('什么时候是将死？',['王被将军，而且没有一步能解将','没有棋可走，但没被将军','王被将军，但还能逃'],0,'将死的时候，王一定正被将军。','将死，就是王被将军，而且没法解。没有棋可走但没被将军，那是逼和。') ]},
 {id:'beginstelling',title:'你的第一盘棋',icon:'♞',intro:'开局先把一个兵走到棋盘中间。把马和象调动出来，再让王安全。现在还不用背开局。',rule:'每一步之前，看看你的王或别的子有没有危险。',items:[
 move(START,'把白方中间两个兵中的一个往前走两格。',['e2e4','d2d4'],'看看d2和e2的白兵。','你的兵帮忙控制中心，也给别的子让出了路。'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','把白马跳出来，放到f3的王旁边。','g1f3','马会跳过自己的兵。','你的马出动了，并攻击e5的黑兵。'),
 quiz('每一步之前，什么是好习惯？',['尽快把后派出去','看看我的王或别的子有没有被攻击','只想自己的下一步'],1,'走完之后，对手能做什么？','先看看对手能吃什么，就能少犯很多错。') ]},
 {id:'bijzonder',title:'特别规则',icon:'♔',intro:'有三种特别的走法。王车易位：你的王向车走两格，那个车跳到它的另一边。两个子都不能动过，中间也不能有子。王不能正被将军，不能经过被攻击的格子，也不能停在被攻击的格子。升变：兵走到最后一排，变成后、车、象或马。吃过路兵：对方的兵第一步走两格，停在你的兵旁边，你可以马上斜着吃掉它，就像它只走了一格。',rule:'王车易位、升变和吃过路兵都有自己的规则。',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'做一次短易位：把白王往右走两格。','e1g1','先点e1，再点g1。车会自动到f1。','王安全地到了g1，车到了f1。路是空的，王也没有经过被攻击的格子。'),
 move(P({a1:'K',e7:'P',h8:'k'}),'把白兵走到最后一排，变成后。','e7e8q','把兵走到e8。这道练习里它会自动变成后。','兵到达最后一排，变成后。真正的对局里，你也可以选车、象或马。'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','黑方的兵刚走了两格，从d7到d5。用你的白兵吃过路兵。','e5d6','把白兵斜着走到空格d6，就当黑兵只走了一格。','d5的黑兵被吃掉了。吃过路兵只能在对方兵走两格之后马上走。') ]},
 {id:'vork',title:'第一次双重攻击',icon:'♞',intro:'双重攻击，就是一步棋同时攻击两个子。马特别擅长。要是其中一个是王，对手就得先解将。',rule:'用一步安全的棋同时攻击两个子。',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'把马走到d6，同时攻击黑王和车。','e4d6','看看你的马在d6攻击哪两个黑子。','你的马攻击f7的王和e8的车。黑方得先解将。'), 
 quiz('为什么双重攻击好用？',['对手往往只能救一个','你可以同时吃两个子','你可以吃掉王'],0,'每个人一次只能走一步。','对手往往只能救一个子，另一个常常就归你了。'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'把你的马走到能同时攻击黑王和车的地方。','b5c7','马从c7能到a8，也能到e8。','你的马在c7将军，同时攻击车。这种用马做的双重攻击叫“马的捉双”。') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'闪击',icon:'♝',intro:'有时真正出手的不是你走的那个子，而是它身后的子。让开一条线，就能同时攻击两处。如果前面的子还顺便将军，对手就来不及救后了。',rule:'找一找挡在自己车、象、后前面的子：它能不能带着将军走开？',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','用闪击赢后。',['d3h7'],'你的象挡在车前面。象走哪里能将军？','象在h7弃子将军，王必须应付，你的车就趁机在d6吃掉后。'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','弃后！这是真实对局：雷蒂对塔塔科维尔，维也纳1910年。',['d3d8'],'把王引到d8，再看看象和车能怎样配合。','王只能吃。接着象走开形成双将，再走两步就将死。'),
 quiz('为什么双将这么厉害？',['你可以连走两步','只有走王才能应将','一定能赢到后'],1,'能同时吃掉或挡住两个进攻的子吗？','吃子或垫子只能对付一个。两个同时将军，王只能自己走。')]},
 {id:'spies',pro:true,title:'串击',icon:'♜',intro:'串击就是攻击一个重要的子，而同一条线上它的后面还有另一个子。前面的必须走开，后面的就归你。它正好是牵制的反面。',rule:'王和别的子在同一条线上？就沿着这条线将军。',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','将军，赢后。',['a1e1'],'王和后都在e线上。','王必须离开这条线，车就在e8吃后。'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','用象赢车。',['b1a2'],'画一条穿过王到车的斜线，它从哪里开始？','象在a2将军，王一走，g8的车就是你的了。'),
 quiz('牵制和串击有什么区别？',['串击时更重要的子在前面','串击只能用马','没有区别'],0,'看看谁在前面。','牵制时，次要的子在前，走不得；串击时，重要的子在前，不走不行。')]},
 {id:'lokken',pro:true,title:'引入与引离',icon:'♛',intro:'有时弃掉一个子，是为了把对方的子引到坏位置，或者引开它的重要任务。弃子要付出分数，但后面的收获大得多。',rule:'问问自己：我想让他的王或后待在哪一格？',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','两步杀。敢不敢？',['c4g8'],'王缩在角落，只剩g8一个空格。把它堵上！','车只能在g8吃后，王被自己人堵死，马在f7将死。这叫闷杀。'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','弃车赢后。',['h1h8'],'王在保护后。把他引开。','王只能在h8吃车，后就没人保护了。你在f8吃后，还带将军。'),
 quiz('你送出一个子。什么时候才是好的弃子？',['看起来很帅','对手没注意的时候','已经看清后面怎么走'],2,'弃子不是赌博。','先算清楚：对方接受会怎样，不接受又会怎样。')]},
 {id:'bewaker',pro:true,title:'消除保护',icon:'♞',intro:'有保护的子看起来很安全。可是谁在保护它？把保护它的子吃掉或赶走，它马上就孤立无援了。',rule:'看到受保护的子，先问：保镖是谁？能不能吃掉它？',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','先吃掉保护者，再得一子。',['b5c6'],'你的马想在d4吃子。谁在保护那一格？','c6的马是唯一的保护者。黑方不能又吃回来又救象。'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','两步杀：谁在守h7？',['d5f6'],'你的后和象都盯着h7，只有一匹马挡着。','你在f6吃掉守卫。不管黑方用什么吃回，后都在h7将死。'),
 quiz('一个子受到一次攻击，也有一次保护。怎样才能赢它？',['马上吃','再加一个攻击者，或者除掉保护者','等它自己走开'],1,'数一数攻击者和保护者。','攻击者比保护者多，才能赢到这个子。')]},
 {id:'tussen',pro:true,title:'中间着',icon:'♞',intro:'对手吃了你的子，以为你会马上吃回来。可是非得这样吗？有时先有更狠的一步：将军、将死，或更大的威胁。之后再吃回来也不迟。',rule:'吃回来之前先看：有没有先将军的机会？',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','黑方刚吃了你的后。别急着吃回来，两步就能将死！',['c4f7'],'三个轻子已经围住王。先在f7将军。','王只能去e7，接着马在d5将死。这就是著名的莱加尔杀法。'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','刚刚兑后，轮到你吃回来。不过先有更好的一步。',['d5e7'],'哪个子能吃子又将军？','马先在e7吃象并将军，再从容地在d1吃后，白赚一子！'),
 quiz('为什么中间着往往是将军？',['将军必须应','将军能加分','否则就是违规'],0,'被将军时，对手必须做什么？','被将军时，对手没时间执行自己的威胁，所以你什么都不会丢。')]},
 {id:'rij',pro:true,title:'底线弱点',icon:'♜',intro:'易位之后，王常常躲在三个兵后面。安全是安全，可也被关住了！车或后一到底线就将死。关键就是：谁在守底线？',rule:'及时给王开个透气口，比如动一动h兵。',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','弃后，两步杀。',['b2b8'],'谁在守b8？谁又在b1支援你？','车只能在b8吃，你的车吃回来，将死。'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','又是两步杀。还敢吗？',['e2e8'],'黑后一个人守着整条底线。','后在e8弃子，被吃后你的车跟上，王连个透气口都没有。'),
 quiz('怎样防止底线杀？',['把王走到中间','不惜代价把车全部兑掉','把王前的一个兵挺一格'],2,'王需要一条出路。','开个透气口只花一步，以后可能救你一盘棋。不忙的时候就走。')]},
 {id:'aanval',pro:true,title:'攻王',icon:'♝',intro:'好的进攻不是靠一个子，而是靠三四个。先把它们调到王的附近，再打破兵墙，有时还要弃子。',rule:'数一数王周围的攻守子力。你更多？那就大胆上。',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','希腊礼物：弃象。',['d3h7'],'接下来马能去g5，后能去h5。怎样把王引出来？','在h7吃象后，马在g5将军，后再赶到，王就没有墙可躲了。'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','王退回g8了。让后上场！',['d1h5','d1d3'],'后在哪一格能威胁h7将死？','现在威胁在h7将死，黑方要付出很多子力才能挡住。'),
 quiz('什么时候弃象攻王通常很强？',['只要王易位了就行','我的马和后都能马上跟上时','我落后的时候'],1,'单靠一个象将不死。','没有后援，就只是白送一个象。所以先算好：马到g5，后到h5，然后呢？')]},
 {id:'eind',pro:true,title:'残局：王与兵',icon:'♚',intro:'棋盘上快空的时候，王就成了战士。让它走在兵前面，和对方的王正面相对，中间隔一格。这时如果轮到对手走，他就得让路。这叫对王。',rule:'王先走，兵在后。',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','只有一步能赢，是哪一步？',['d2e3'],'让你的王正对着黑王。','在e3形成对王。黑王只能让开，你的王就往前走。'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','三兵对三兵，两边的王都来不及帮忙。突破！',['b5b6'],'先弃中间的兵。','黑方不管用哪个兵吃，都会让出一条路。你总有一个兵能升后。'),
 quiz('有通路兵的残局里，车应该放在哪里？',['在通路兵后面','在通路兵前面','在王旁边'],0,'兵走得越远，车的空间越大。是哪一边？','在后面，车推着兵走，空间越来越大；在前面就只会挡路。')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','噗噗！好漂亮的地砖。我的飞碟停哪儿？','每个格子都有名字，噗噗：一个字母加一个数字。记住了，就能找到你的停机坪。'],
 toren:['bliep','嘟。提问：车可以抄近路拐弯吗？','不行，嘟嘟。车像高铁：直着开。要拐弯，得再走一步。'],
 loper:['vonk','吼！为什么这个象不能直着冲？','因为斜着走才是他的本事，火火。更好玩的是：他一辈子都不会踩到另一种颜色。'],
 dame:['kosma','本王以为，后什么都可以做。毕竟是一宫之主。','差不多，陛下。直的斜的，想走多远都行。不过她不会跳。'],
 paard:['kwak','呱——！终于有个会跳的子了！它能跳多远？','永远一样远，呱呱：直两格，横一格。马走日，看出来了吗？'],
 koning:['piep','为什么王只走一小步？他也有点害怕吗？','他是小心，米米。他被抓住，棋就输了。所以每一步都看清楚。'],
 pion:['blub','这么小！兵到底有什么用呀，噗？','兵小志气大，噗噗。走到对岸，就能变成后。小兵也能当将军！'],
 materiaal:['bliep','计算：三个兵比一个车更漂亮。对吗？','算算分，嘟嘟：三个兵是3分，一个车是5分。你不是很会算吗？'],
 dreiging:['piep','我怎么知道有没有可怕的事要发生？','问得好，米米。对方每走一步，你就看看：他现在能吃我的哪个子？'],
 veilig:['vonk','我见子就吃！通通吃！很聪明吧？','没人吃回来才行，火火。先看，再下嘴。'],
 verdedigen:['piep','他们攻击我的马，我就想赶紧跑。可以吗？','当然，米米。三十六计，走为上计。不过也可以吃回去，或者在中间垫一个子。'],
 schaak:['oehoe','经典问题，同行：被将军，有几种解法？','三种，教授：走开、吃掉、垫子。没有第四种。'],
 mat:['kosma','本王想要对方的王。可以吃掉他吗？','不必，陛下。他无路可走，您就赢了。这叫将死。'],
 beginstelling:['oehoe','我的学生喜欢先走边兵。您怎么看？','走中间，教授。再把马和象带出来。士兵都在睡觉，仗怎么打？'],
 bijzonder:['blub','噗？！王和车一起走？这不是作弊吗？','真的可以，噗噗。每盘一次，而且路要空、要安全。这叫王车易位。'],
 vork:['kwak','呱！我的马能同时盯上两份点心吗？','能，呱呱。对方只能救一个。所以叫“捉双”！'],
 aftrek:['fabiaan','您先看我的左手……咦，后不见了！这招在棋里叫什么？','这叫闪击。大家都盯着动的子，出手的却是后面那个。'],
 spies:['joris','我们厨房里什么都能串起来烤。棋子也能串吗？','当然能。一条线上两个子，你的车就是签子。前面的跑了，后面的归你。'],
 lokken:['isabeau','有三位王子来找我。我在楼梯上放了一块点心。您猜他们都站到哪儿去了？','正好站在您想要的地方。这就是引入。在棋盘上，那块点心叫弃子。'],
 bewaker:['machteld','听说那个象之所以安全，全靠旁边的马看着。真的吗？','千真万确。所以把马请走，象就没人管了。'],
 tussen:['zwart','有人打我。我不还手。还不是时候。','高明。先走谁也没料到的一步，再跟他算账。'],
 rij:['roderik','我大门口站着三个人！还能出什么事？','后门啊。后门没人，敌人大摇大摆就进来了。'],
 aanval:['kosma','本王要攻打一座宫殿。该派几艘星舰？','一艘太少，陛下。三艘才叫进攻。先集合，再破墙。'],
 eind:['anselmus','棋盘上都快没子了。要不先歇会儿，喝口茶？','好戏才刚开始呢。王要穿上靴子，亲自上阵。']
};
const huntTexts={
 toren:['车摘星星','摘下所有星星。能用最少的步数吗？'],loper:['斜线摘星星','用你的象摘下所有星星。有时绕路反而最近。'],
 dame:['女王摘星星','用你的后摘下所有星星。先摘哪一颗？'],paard:['跳着摘星星','用你的马摘下所有星星。每次都数一数“日”字。'],
 koning:['溜过守卫','带你的王走到星星那里。别踩被攻击的格子！'],pion:['走到对岸','用你的兵吃掉所有黑子。它只能斜着向前吃。'],
 materiaal:['通通吃光','用最少的步数吃掉所有黑子。'],dreiging:['悄悄溜过守卫','摘下星星，但绝不能落在被攻击的格子。'],
 veilig:['先看，再下嘴','全部吃掉。小心：有些子有人看守。先吃谁？'],verdedigen:['马大逃亡','带你的马绕过守卫，去摘星星。'],
 schaak:['王的逃亡','带你的王走到星星那里，一次也不能被将军。'],vork:['贪吃的马','用你的马吃掉所有黑子。想好每一跳。']
};
lessons[0].items.push({kind:'coords',n:5,title:'帮噗噗降落',prompt:'点一下噗噗的飞碟该降落的格子。'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['将死大师','四次一步将死。',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'h3的兵保护着紧挨王的一格。','后将死，由h3的兵保护。'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'后守住b线。哪个子能在a线将军？','车将军，后封住所有逃跑格。'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'用你的象找一步将军。','象将军，王无路可走。'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'你的马能跳过一切。从哪里能攻击王？','马将死：所有逃跑格都被占住或守住了。']]],
 beginstelling:['排兵布阵','走出一盘好棋的前四步。黑方每次都会回应。',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'把王前面的兵往前走两格。','你占住了中心，也给象和后让出了路。'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'哪个马能攻击e5的兵？','你的马出动了，马上就攻击。'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'现在轮到象。把它带到第4或第5排的活跃格。','你的象很活跃，王很快就能易位。'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'让你的王安全：向右两格。','你的王安全了，车也出动了。好棋就是这样开始的！']]],
 bijzonder:['大侠的绝招','走出四步特别的棋。',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'往另一边易位：王向左两格。','这是长易位：车到d1，挨着王。'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'兵也能吃着子到达对岸。','你吃掉了马，还得到一个新的后。'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'黑方刚走了h7到h5。吃掉那个兵，就当它在h6。','吃过路兵：只能在对方走两格之后马上吃。'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'现在你是黑方。黑王也能易位。','黑方短易位：王到g8，车到f8。']]],
 aftrek:['拉开帷幕','用闪击赢三次。',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'哪步马既将军又打开车的线？','马在g6将军。黑方吃马，你的车就在e7吃后。'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'找到马能攻击h7王的格子。','f6将军，车直指d7的后。'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'这是雷蒂那盘棋的下一步。哪步象是双将，而且让王无路可逃？','双将！王走c7，象在d8将死；王走e8，就由车来将死。']]],
 spies:['撸串时间','三个局面，顺着线看过去。',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'你的兵就要升变了，可是车挡着路。就让黑方吃掉它吧！','黑方在a7吃兵，你就在h7将军赢车；不吃，你就升后。'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'王和车都在最上面一行。','b8将军，王让开，你在h8吃车。'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'你的象在找大斜线。','b2将军。王身后就是g7的后，归你了。']]],
 lokken:['请君入瓮','引两次，其中一次你执黑。',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'把车送到最上面一行。后会被引到哪里？马又能做什么？','后在c8吃车，你的马在e7同时捉王和后。'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'还记得闷杀吗？这次执黑。','车只能在g1吃，马在f2将死。']]],
 bewaker:['保镖下班了','两次消除保护，你执黑。',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'d5的象只有一个子保护。','c3的马一没，d5的象就没人保护了。白方只能顾一头。'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'h5的后和d6的象都想去h2。','f3的守卫没了，后在h2将死。']]],
 tussen:['先等一下','两个中间着，其中一次你执黑。',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'莱加尔杀法的最后一步，由c3的马来完成。','马在d5将死，而黑象还得意地站在d1，你后的位置上。'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'白方刚在d8吃了你的后。你的马能先做点别的吗？','马在e2吃象并将军。d8的后跑不掉。']]],
 rij:['敲门了！','两次利用底线取胜。',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'c4的后看似有c8的车保护。可那个车走得开吗？','车要是在c4吃回来，你的后就在b8将死。'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'c线上短兵相接。把整个交换算清楚！','你用后换两个车，接着还威胁在c8将死，黑方顾不过来。']]],
 aanval:['致命一击','三个著名杀法，尽管弃子。',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'马已经封住g8和g6。怎样为车打开h线？','王在h7吃后，车到h4，将死。这叫安娜斯塔西娅杀法。'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'保罗·莫菲，巴黎1858年，在歌剧院包厢里下的棋。弃后！','马只能在b8吃后，你的车在d8将死。这也许是史上最有名的一盘棋。'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'后和马瞄准同一格。','h7将死。马保护着后，王毫无办法。']]],
 eind:['步步为营','四个残局，每个都只有一步好棋。',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'找到对王的位置。','在e4，你正对着e6的黑王，它必须让路。'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'先别管兵。王走哪一步能挡住黑王？','你的王站在兵前面，黑王过不来。'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'又是只有一步好棋。兵还不能动。','在d3，你与d5的王形成对王。'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'雷蒂1921年的奇迹。你的兵好像保不住，对方的兵好像追不上，结果却是和棋！','王走斜线，同时靠近两个兵，两个目标总能达到一个。']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'我完全不会',desc:'我要学棋盘、棋子和规则。',start:0,tag:'从零开始',icon:'♟'},
 {title:'我知道棋子怎么走',desc:'我要练吃子和保护。',start:7,tag:'学会安全地下',icon:'♜'},
 {title:'我想多学一点',desc:'我要练将军、将死、开头几步和双重攻击。',start:11,tag:'简单战术',icon:'♞'}
];
export const beginnerPaths=paths;
const esFix=t=>String(t).replace(/([\u3000-\u9fff\uff00-\uffef“”]) +(?=[\u3000-\u9fff\uff00-\uffef“”])/g,'$1').replace(/([\u4e00-\u9fff])\.(?=\s|$|<)/g,'$1。').replace(/([\u4e00-\u9fff]),(?=[\s\u4e00-\u9fff])/g,'$1，').replace(/。+/g,'。');
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'王',Q:'后',R:'车',B:'象',N:'马',P:'兵'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'原理是这样':j===0?'漂亮，就是它！':['做得好！','找得妙！','没错！','完全正确！'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'噗！我在找这一格：'+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='这个子去不了那里。';game.mood='denk';render(false);return}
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
  oops:{joris:'哎呀，味道不对。',anselmus:'没关系，再来。',fabiaan:'没中！不过挺好笑。',machteld:'我什么都没看见。',roderik:'呸！再来！',isabeau:'差一点。上次那位王子也这么走。',zwart:'不。',blub:'噗？差一点点。',piep:'哎……差一点。',kwak:'嘎，跳歪了！',bliep:'嘟。需要另一步。',vonk:'吼！再来！',oehoe:'就差一点，同学。',kosma:'不对。再高贵一点。'},
  start:{joris:'走起！',anselmus:'慢慢来，不着急。',fabiaan:'各位看官，瞧好了！',machteld:'我看着呢。大家都看着呢。',roderik:'冲啊！',isabeau:'先想清楚，很有用的。',zwart:'开始吧。乌鸦在看。',blub:'噗，嗖地出发吧！',piep:'轻一点哦？',kwak:'跳跳，预备——！',bliep:'嘟。游戏已加载。',vonk:'冲啊！',oehoe:'先看清楚，同学。',kosma:'让本王开开眼吧，地球人。'},
  good:{joris:'好！奖励一个肉包子。',anselmus:'善哉善哉。',fabiaan:'当当当当！',machteld:'这事我得说出去。',roderik:'就该这样！',isabeau:'聪明。',zwart:'好。',blub:'噗，抓到啦！',piep:'吱，真棒！',kwak:'呱——！好吃！',bliep:'嘟。到达目标。',vonk:'哈！再来一个！',oehoe:'非常好。',kosma:'还不赖。'},
  caught:{blub:'哎呀噗，被发现了！',piep:'吱——！他看见你了！',kwak:'嘎！快回去！',bliep:'警报。此格有守卫。',vonk:'嗷！好烫！',oehoe:'啊，有守卫。',kosma:'啧啧。此处有人看守。'},
  win:{joris:'我这就跑去告诉大家！',anselmus:'小小奇迹，是你创造的。',fabiaan:'全场起立鼓掌！',machteld:'晚饭前，全城都会知道。',roderik:'大获全胜！',isabeau:'终于有人动脑子了。',zwart:'你赢得了我的敬意，还有一朵花。',blub:'噗噗，万岁！',piep:'吱吱，好耶！',kwak:'呱——！后空翻！',bliep:'嘟！撒彩纸！',vonk:'嗷吼——！太棒了！',oehoe:'优秀！',kosma:'本王鼓掌了。轻轻地。'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='哎呀，这是'+sq(i)+'。我在找'+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'噗噗降落成功。五个格子全找到了！':'五次全中，一个不错。你可以去当塔台指挥了！';render(false);party();return}
  game.say='降落成功！下一格：'+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='你的子去不了'+pieceNames[game.s.b[from]]+'。小圆点标出了能去的地方。';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+'会被吃掉。哪个黑子守着这一格？';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='从这里已经走不通了。这一轮重新开始吧。'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='看看标出的格子。'}else game.note='这一轮重新开始，一定行。';render(false)}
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
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'你执白。':'你执黑。')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' / 3 个王冠">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">游戏'+(hunt?' · 第'+(game.round+1)+' / '+q.rounds:' · '+game.at+' / '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'嗯……')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'步':'步')+' · 最少步数：<strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'游戏通关！':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'每一轮的王冠：':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>这一轮赢了！</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'不能再短了！':game.crowns[game.round]?'能不能少到'+game.par+'步？':'现在自己试试。')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'完成 ›':'下一课 ›')+'</button><button id="bretry" class="secondary">再玩一次</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">下一轮 ›</button>'+(ser?'':'<button id="hagain" class="secondary">重新开始</button>')
     :hunt?'<button id="hhint" class="secondary">给我一个提示</button>'+(ser?'':'<button id="hagain" class="secondary">重新开始</button>')+'<button id="hshow" class="ghost">示范一下</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'已解出':q.kind==='move'?(position.c==='w'?'轮到白方':'轮到黑方'):'看棋盘')+'</strong><span>白方在下面</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'白':'黑')+pieceNames[p.toUpperCase()]:'空');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'先点你的子，再点目标格。':q.kind==='tap'?'点一下要找的格子。':'看看局面，选一个答案。')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','差一点！','再看看棋盘。'+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','先选你自己的子','点一下你想走的子。');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','这样走不行。',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','这样可以走，但不是答案。',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','再试一次',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','提示',q.hint+(q.kind==='move'&&hint===2?'目标格已经标出来了。':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'一起练':'轮到你了',body:j===0?'看讲解，跟着标出的格子走。':'选答案，或者走一步。'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ 我的路':'‹ 所有入门课')+'</button><span>'+(range?range.list.length>1?'部分：'+(range.at+1)+' / '+range.list.length:'课程':'课程'+(l+1)+' / '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'示例':isGame(lesson.items[i])?'♛ 游戏':'练习'+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="诸葛骑士"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'隐藏讲解':'看讲解')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>记住：</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">读给我听</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'带你走的示例':'练习'+j+' / '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'继续我的路 ›':j+1===lesson.items.length?(l+1===lessons.length?'去总览':'下一课 ›'):'下一道练习 ›')+'</button><button id="bretry" class="secondary">再做一次</button>':'<button id="bhint" class="secondary">给我一个提示</button><button id="bsolution" class="ghost">显示答案</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'有提示的情况下解出。':'独立解出。')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'隐藏讲解':'看讲解';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">游戏角</h2><span>♛ '+won+' / '+max+'王冠</span></div><p class="games-intro">步数或错误越少，王冠越多。</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ 玩过':'还没玩过')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

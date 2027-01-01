// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-tr.json aan.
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
 {id:'bord',title:'Tahta ve taşlar',icon:'♟',intro:'Satranç tahtasında kare dediğimiz 64 kutucuk vardır. Hep Beyaz başlar. a’dan h’ye harfler ve 1’den 8’e sayılar, her taşın nerede durduğunu söyler. Sağ alttaki kare açık renklidir.',rule:'Her karenin bir harfi ve bir sayısı vardır. Beyaz vezir açık renkli bir karede, siyah vezir koyu bir karede başlar.',items:[
 tap(START,'e1’deki beyaz şaha tıkla ya da dokun.','e1','Beyaz şah en alt sırada, vezirin yanında duruyor.','Beyaz şahın başlangıç karesi e1.'),
 tap(START,'Beyaz vezire tıkla ya da dokun.','d1','Şahın yanındaki veziri ara; açık renkli bir karede.','Beyaz vezir açık renkli bir karede, d1’de başlar. Siyah vezir koyu bir karede, d8’de başlar.'),
 quiz('İlk hamleyi hangi renk yapar?',['Beyaz','Siyah','En küçük oyuncu'],0,'Kimin başladığını söyleyen kuralı düşün.','Hep Beyaz başlar. Sonra Beyaz ve Siyah sırayla oynar.') ]},
 {id:'toren',title:'Kale',icon:'♜',intro:'Kale düz gider: ileri, geri, sola ya da sağa. Yolunda taş olmadıkça istediği kadar gidebilir.',rule:'Kale düz gider, asla çapraz gitmez.',items:[
 move(mini({d4:'R'}),'Beyaz kaleyi d4’ten d7’ye götür.','d4d7','d harfli karelerde kal.','Kale üç kare dosdoğru yukarı gidiyor.'),
 move(mini({b3:'R'}),'Kaleyi g3’e götür.','b3g3','Aynı sırada sağa git.','Yol boşsa kale yana da gidebilir.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Siyah piyonu kalenle al.','d4g4','Kalenin üstünde yolu kapatan beyaz bir piyon var. Sağa bak.','Kale g4’teki siyah piyonu alıyor. Beyaz piyonun üzerinden atlayamaz.') ]},
 {id:'loper',title:'Fil',icon:'♝',intro:'Fil çapraz gider. Yolu boş olduğu sürece bir fil istediği kadar gidebilir.',rule:'Bir fil hep aynı renkteki karelerde kalır.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Fili f6’ya götür.','d4f6','Sağ yukarıya çapraz iki kare git.','Fil d4’ten f6’ya düz bir çapraz hatta gidiyor.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Fili e5’e götür.','b2e5','c3, d4 ve e5 hattını izle.','Fil aynı renkte kalıyor.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Siyah piyonu fille al.','c3e5','Filinden çapraz bak. Siyah piyona giden yol boş mu?','Fil e5’teki piyonu alıyor. b4’teki beyaz piyonun üzerinden atlayamaz.') ]},
 {id:'dame',title:'Vezir',icon:'♛',intro:'Vezir hem kale hem de fil gibi gider: düz ya da çapraz, istediği kadar. Yalnızca taşların üzerinden atlayamaz.',rule:'Düz ya da çapraz; yol boş olmalı.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Veziri f6’ya götür.','c3f6','Vezir, fil gibi çapraz gidebilir.','Vezir üç kare çapraz gidiyor.'),
 move(mini({d3:'Q'}),'Veziri d7’ye götür.','d3d7','Vezir, kale gibi düz gidebilir.','Vezir dosdoğru yukarı da gidebilir.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Siyah atı al.','c4f4','Aynı sırada sağa bak.','Vezir, hiçbir taşın üzerinden atlamadan f4’teki atı alıyor.') ]},
 {id:'paard',title:'At',icon:'♞',intro:'At L biçiminde atlar: iki kare düz, sonra bir kare yana. Başka taşların üzerinden atlayabilen tek taştır.',rule:'İki kare düz, bir kare yana. At hep öteki renkte bir kareye iner.',items:[
 move(mini({d4:'N'}),'d4’ten f5’e atla.','d4f5','İki sağa, bir yukarı.','Bu bir L atlayışı: iki kare artı bir.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Beyaz atla f3’e atla.','g1f3','İki yukarı, bir sola.','At piyonların üzerinden atlayabilir.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Siyah kaleyi atınla al.','d4f5','İki kare sağa, bir kare yukarı say.','At f5’teki siyah kaleyi alıyor. Başka taşların üzerinden atlayabilir.') ]},
 {id:'koning',title:'Şah',icon:'♚',intro:'Şah düz ya da çapraz bir kare gider. Saldırı altındaki bir kareye asla gidemez. Bu yüzden iki şah asla yan yana duramaz.',rule:'Her hamlede bir kare, yalnızca güvenli kareye.',items:[
 move(P({e3:'K',h8:'k'}),'Şahla e4’e git.','e3e4','Dosdoğru yukarı bir kare.','e4 boş ve saldırı altında değil.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Şahla d4’e git.','e3d4','Siyah kale f dikeyindeki karelere saldırıyor. Başka bir kareye bak.','d4’te şah güvende. Siyah kalenin saldırdığı kareler f3 ve f4.'),
 quiz('İki şah yan yana durabilir mi?',['Evet','Hayır'],1,'Bir şah çevresindeki bütün karelere saldırır.','Hayır: O zaman her şah öteki şaha saldırmış olurdu.') ]},
 {id:'pion',title:'Piyon',icon:'♟',intro:'Beyaz piyon 8. sıraya, siyah olan 1. sıraya doğru gider. Bir piyon boş bir kare ilerler. İlk hamlesinde, ikisi de boşsa iki kare ilerleyebilir. Bir piyon ileriye doğru çapraz bir kare alır.',rule:'Dosdoğru ilerler, çapraz alır. Asla geri gitmez.',items:[
 move(mini({e2:'P'}),'Beyaz piyonu iki kare ileri sür.','e2e4','Beyaz piyon hâlâ başlangıç karesinde. İlk hamlesi iki kare olabilir.','e2-e4 oynanır, çünkü e3 ve e4 boş.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Siyah atı piyonla al.','d4e5','Bir piyon düz değil, çapraz alır.','Piyon e5’te alıyor. d5’teki siyah piyon dosdoğru yolu kapatıyor.'),
 move(mini({d7:'p'},'b'),'Siyah piyonu iki kare ileri sür.','d7d5','Siyah bir piyon 1. sıraya doğru gider.','Siyah piyon ilk hamlesinde d7’den d5’e gidebilir, çünkü d6 ve d5 boş.') ]},
 {id:'materiaal',title:'Taş alma ve taş değeri',icon:'♜',intro:'Taş almak, kendi taşını rakibinin taşının karesine koyup o taşı tahtadan kaldırmaktır. Taşları karşılaştırmak için puan kullanırız: piyon 1, at 3, fil 3, kale 5 ve vezir 9. Rakibinin şahını asla alınamaz.',rule:'Önce bak: Aldıktan sonra taşın güvende mi?',items:[
 move(mini({b3:'R',b6:'n'}),'Siyah atı kalenle al.','b3b6','Kale dosdoğru yukarı gidiyor.','3 puanlık bir at kazanıyorsun. Siyah kaleni hemen geri alamaz.'),
 quiz('En değerli taş hangisi?',['Bir at','Bir kale','Bir piyon'],1,'Her taşın kaç puan ettiğini düşün.','Bir kale 5, bir at 3, bir piyon 1 puan eder.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'En çok puan eden taşı al, ama vezirin hemen alınamasın.',['d4g4'],'Siyah kale ile siyah piyon kaç puan eder, karşılaştır.','Vezirin g4’teki kaleyi alıyor ve hemen alınamıyor. 5 puan kazanıyorsun.') ]},
 {id:'dreiging',title:'Saldırı altında ve korunan',icon:'♝',intro:'Rakibinin bir taşı onu alabiliyorsa, taş saldırı altındadır. Kendi taşlarından biri onu koruyor ve geri alabiliyorsa, taş korunuyordur. Her hamleden önce hangi taşların tehlikede olduğuna bak.',rule:'Rakibim hangi taşlarımı alabilir?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Beyaz kale hangi siyah taşa saldırıyor?','d7','Beyaz kaleden dosdoğru yukarı bak.','Beyaz kale d7’deki siyah ata saldırıyor.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Siyah kale hangi beyaz taşa saldırıyor?','d2','Siyah kaleden dosdoğru aşağı bak.','d2’deki at saldırı altında.'),
 quiz('Beyaz, kaleyle e5’teki siyah piyonu almak istiyor. Hangi siyah taş geri alabilir?',['Siyah fil','Hiçbir taş','Siyah şah'],0,'Hangi siyah taş çapraz gidip e5’e ulaşabilir, bak.','Siyah fil e5’teki piyonu koruyor. Beyaz o piyonu alırsa, fil kaleyi alabilir.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Güvenle taş kazanmak',icon:'♜',intro:'Bazen kendin taş kaybetmeden rakibinin bir taşını alabilirsin. Aldıktan sonra taşının güvende olup olmadığına hep bak.',rule:'Rakibin hemen geri alamadan o taşı alabilir misin?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Atını kaybetmeden siyah kaleyi al.','d4d6','d6’daki at korunmuyor. g4’teki piyon ise korunuyor: h5’teki piyon orada geri alabilir.','Kalen d6’daki atı güvenle alıyor. Onun yerine g4’te alırsan, h5’teki piyon geri alabilir.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Kaleni kaybetmeden siyah fili al.','c3f6','Filinden çapraz yukarı bak.','5 puanlık bir kale kazanıyorsun ve filin güvende kalıyor.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Atınla en çok puan eden taşı al. Atının güvende kalmasına dikkat et.','c4e5','Atının alabileceği siyah taşların puanlarını karşılaştır.','Vezirini kaybetmeden 9 puanlık siyah atı kazanıyorsun.') ]},
 {id:'verdedigen',title:'Tehdit edilen taşını kurtar',icon:'♞',intro:'Rakibin bir taşını alabiliyorsa, onu çoğu zaman kurtarabilirsin. Taşını güvenli bir kareye götür, saldıran taşı al ya da iki taşın arasına bir şey koy.',rule:'Hangi taşın tehlikede olduğuna ve hamlenden sonra güvende olup olmadığına bak.',items:[
 move(mini({d4:'N',d7:'r'}),'Siyah kale atına saldırıyor. Atını güvenli bir kareye götür.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Atın d dikeyinden atlayıp kaçabilir.','Atın artık d dikeyinde değil. Siyah kale artık onu alamaz.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'Siyah kale filine saldırıyor. Filini güvenli bir kareye götür.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'b dikeyinden çapraz uzaklaş ve filinin yeni bir saldırı karesine düşmediğine bak.','Filin güvende. Hiçbir siyah taş onu hemen alamaz.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'f5’teki siyah piyon kalene saldırıyor. Kalenle bir siyah taş al, öyle ki kalen güvende olsun.','e4e7','Kale yukarıdaki ata gidebilir.','Kalen e7’deki atı alıyor. Siyah piyon orada kaleni alamaz.') ]},
 {id:'schaak',title:'Şahı tanımak ve savuşturmak',icon:'♚',intro:'Şahına saldırılırsa şah altındasın. Şahı hemen savuşturmalısın. Şahınla kaçabilir, saldıran taşı alabilir ya da saldıranla şahının arasına bir taş koyabilirsin.',rule:'Şah altında mısın? Hamlenden sonra şahının güvende olmasına dikkat et.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Hangi siyah taş şah çekiyor?','e7','Şahından çıkan düz hattı izle.','e7’deki kale e1’deki şaha saldırıyor.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Şahını güvenli bir kareye götür.',['e1d1','e1d2','e1f1','e1f2'],'Şahı sola ya da sağa oyna.','Şahın artık siyah kalenin hattında değil ve güvende.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Şahı savuşturmak için filini kullan. Doğru kare: e5.','c3e5','Fil, siyah kale ile şahının arasına girebilir.','Fil, siyah kale ile beyaz şahın arasında. Şah artık şah altında değil.') ]},
 {id:'mat',title:'İlk şah matın',icon:'♛',intro:'Şah mat şu demektir: şah şah altındadır ve hiçbir geçerli hamle şahı savuşturamaz. Oyun o anda biter. Patta şah şah altında değildir ama oyuncunun geçerli hamlesi yoktur. Bu beraberliktir.',rule:'Şah mat: şah kaçamaz, saldıran taş alınamaz ve saldırının önü kapatılamaz.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Veziri g7’ye oynayıp mat et.','g6g7','Beyaz şah g7’deki veziri koruyor. Siyah şah bir yere gidebilir mi?','Şah mat! Siyah şah h7’ye ya da g8’e gidemez, veziri de alamaz, çünkü beyaz şah onu koruyor.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Kaleyi a8’e oynayıp mat et.','a1a8','Siyah şah kendi piyonlarının arkasında sıkıştı. Kaleni en üst sıraya oyna.','Kalen 8. sırada şah çekiyor. Şah kaçamaz: g8 saldırı altında, g7 ve h7 karelerinde ise kendi piyonları var. Buna arka sıra matı denir.'), 
 quiz('Ne zaman şah mat olur?',['Şah şah altındadır ve hiçbir hamle bunu savuşturamaz','Oyuncunun hamlesi yoktur ama şah altında değildir','Şah şah altındadır ama hâlâ kaçabilir'],0,'Matta şah gerçekten şah altındadır.','Şah matta şah şah altındadır ve artık çözüm yoktur. Hamlen yoksa ama şah altında değilsen, bu pattır.') ]},
 {id:'beginstelling',title:'İlk oyunun',icon:'♞',intro:'Oyuna bir piyonu tahtanın ortasına sürerek başla. Atlarını ve fillerini oyuna sok, şahını güvene al. Açılış ezberlemene henüz gerek yok.',rule:'Her hamleden önce şahın ya da başka bir taşın tehlikede mi, bak.',items:[
 move(START,'Ortadaki iki beyaz piyondan birini iki kare ileri sür.',['e2e4','d2d4'],'d2 ve e2 karelerindeki beyaz piyonlara bak.','Piyonun tahtanın ortasını kontrol etmeye yardım ediyor ve öbür taşlarına yer açıyor.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Beyaz atı şahının yanına, f3’e koy.','g1f3','At kendi piyonlarının üzerinden atlıyor.','Atın oyunda ve e5’teki siyah piyona saldırıyor.'),
 quiz('Her hamleden önce iyi bir alışkanlık nedir?',['Veziri bir an önce dışarı çıkarmak','Şahıma ya da öbür taşlarıma saldırılıyor mu, bakmak','Yalnızca kendi sıradaki hamlene bakmak'],1,'Rakibin senin hamlenden sonra ne yapabilir?','Rakibinin neyi alabileceğine bakarsan pek çok hatayı önlersin.') ]},
 {id:'bijzonder',title:'Özel kurallar',icon:'♔',intro:'Üç özel hamle vardır. Rok: şahın bir kaleye doğru iki kare gider ve o kale öbür yanına atlar. İkisi de daha önce oynamamış olmalı ve aralarında taş bulunmamalı. Şahın bu sırada şah altında olamaz, saldırı altındaki bir kareden geçemez ve öyle bir karede duramaz. Terfi: son sıradaki bir piyon; vezir, kale, fil ya da at olur. Geçerken alma: rakibinin bir piyonu ilk hamlesinde iki kare ilerleyip piyonunun yanına gelirse, o piyonu yalnızca bir kare ilerlemiş gibi hemen çapraz alabilirsin.',rule:'Rok, terfi ve geçerken almanın kendi kuralları vardır.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Kısa rok yap: Beyaz şahı iki kare sağa oyna.','e1g1','Önce e1, sonra g1 karesine tıkla. Kale kendiliğinden f1’e gider.','Şah güvenle g1’e, kale da f1’e geliyor. Yol boştu ve yoldaki hiçbir kare saldırı altında değildi.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Beyaz piyonu son sıraya sür ve onu vezir yap.','e7e8q','Piyonu e8’e sür. Bu alıştırmada kendiliğinden vezir olur.','Piyon son sıraya ulaşıyor ve vezir oluyor. Gerçek bir oyunda kale, fil ya da at da seçebilirsin.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Siyah piyonunu az önce iki kare sürdü: d7’den d5’e. O piyonu beyaz piyonunla geçerken al.','e5d6','Beyaz piyonunu çapraz olarak boş d6 karesine oyna, sanki siyah piyon yalnızca bir kare ilerlemiş gibi.','d5’teki siyah piyon alınıyor. Geçerken alma yalnızca iki karelik ilerleyişten hemen sonraki hamlede olur.') ]},
 {id:'vork',title:'İlk çifte saldırı',icon:'♞',intro:'Çifte saldırıda tek hamleyle iki taşa saldırırsın. Bir at bunda çok iyidir. Taşlardan biri şah ise, rakibin önce şahı savuşturmalı.',rule:'Tek güvenli hamleyle aynı anda iki taşa saldır.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Atı d6’ya koy ve böylece siyah şaha ve kaleye saldır.','e4d6','Atının d6’dan hangi iki siyah taşa saldırdığına bak.','Atın f7’deki şaha ve e8’deki kaleye saldırıyor. Siyah önce şahı savuşturmalı.'), 
 quiz('Çifte saldırı neden bu kadar işe yarar?',['Rakip çoğu zaman yalnızca bir hedefi kurtarabilir','Aynı anda iki taş alabilirsin','Şahı alabilirsin'],0,'Her oyuncu yalnızca bir hamle yapabilir.','Rakip çoğu zaman yalnızca bir taşı kurtarabilir. O zaman öbürünü alabilirsin.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Atını öyle bir yere koy ki aynı anda siyah şaha ve kaleye saldırsın.','b5c7','At, c7’den hem a8’e hem e8’e ulaşabilir.','c7’deki atın siyah şaha şah çekiyor ve kaleye de saldırıyor. Atla yapılan böyle bir çifte saldırıya at çatalı denir.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'Açarak saldırı',icon:'♝',intro:'Bazen asıl işi oynadığın taş değil, arkasındaki taş yapar. Bir hattı açar ve böylece aynı anda iki şeye saldırırsın. Öndeki taş bir de şah çekerse, rakibinin vezirini kurtaracak zamanı kalmaz.',rule:'Kendi kalenin, filinin ya da vezirinin önünde duran bir taş ara. Şah çekerek çekilebiliyor mu?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Açarak saldırıyla veziri kazan.',['d3h7'],'Filin kalenin önünde duruyor. Hangi fil hamlesi şah çeker?','Fil kendini h7’de şah çekerek feda ediyor. Şah bir şey yapmak zorunda, bu arada kalen d6’daki veziri alıyor.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Vezirini feda et! Bu konum gerçekten oynandı: Réti – Tartakower, Viyana 1910.',['d3d8'],'Şahı d8’e çek. Sonra filinle kalenin birlikte ne yapabildiğine bak.','Şah almak zorunda. Ardından fil çifte şahla açılır ve iki hamlede şah mat gelir.'),
 quiz('Çifte şah neden bu kadar güçlü?',['İki hamle yapabilirsin','Yalnızca bir şah hamlesi işe yarar','Her zaman veziri kazanırsın'],1,'Aynı anda iki saldıranı alabilir ya da durdurabilir misin?','Almak ya da araya girmek yalnızca tek saldırana karşı işe yarar. İki saldıran varsa şahın kendisi kaçmalı.')]},
 {id:'spies',pro:true,title:'Şiş',icon:'♜',intro:'Şişte önemli bir taşa saldırırsın ve aynı hatta arkasında başka bir taş durur. Öndeki kaçmak zorundadır, sonra arkadakini alırsın. Yani tersine çevrilmiş bir açmazdır.',rule:'Şah başka bir taşla aynı hatta mı? O zaman o hat boyunca şah çek.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Şah çek ve veziri kazan.',['a1e1'],'Şah da vezir de e dikeyinde.','Şah hattan çekilmek zorunda, kalen de e8’deki veziri alıyor.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Filinle kaleyi kazan.',['b1a2'],'Şahtan kaleye çapraz bir çizgi çek. Nerede başlıyor?','Filin a2’den şah çekiyor. Şah çekilirse g8’deki kale senin.'),
 quiz('Açmazla şiş arasındaki fark nedir?',['Şişte daha önemli olan taş öndedir','Şiş yalnızca atla yapılır','Hiç fark yok'],0,'Önde kimin durduğuna bak.','Açmazda daha az önemli olan taş öndedir ve kıpırdayamaz. Şişte daha önemli olan öndedir ve kaçmak zorundadır.')]},
 {id:'lokken',pro:true,title:'Çekme ve saptırma',icon:'♛',intro:'Bazen rakibinin bir taşını kötü bir kareye çekmek ya da önemli bir görevden uzaklaştırmak için taş feda edersin. Feda puana mal olur ama sonrası çok daha değerlidir.',rule:'Kendine sor: Rakip şahı ya da veziri hangi karede görmek isterdim?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','İki hamlede mat et. Cesaretin var mı?',['c4g8'],'Şah köşede. Yalnızca g8 boş. O kareyi kapat!','Kale g8’deki veziri almak zorunda. O zaman şah sıkışır ve atın f7’de mat eder. Buna boğma mat denir.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Kale fedasıyla veziri kazan.',['h1h8'],'Şah vezirini koruyor. Onu uzağa çek.','Şah h8’de almak zorunda ve vezirini yalnız bırakıyor. Onu f8’de şah çekerek alırsın.'),
 quiz('Bir taş sunuyorsun. Ne zaman iyi bir fedadır?',['Güzel görünüyorsa','Rakibin dikkat etmiyorsa','Sonrasını önceden gördüysen'],2,'Feda kumar değildir.','Önce feda kabul edilirse ne olacağını hesapla, reddedilirse ne olacağını da.')]},
 {id:'bewaker',pro:true,title:'Koruyucuyu kaldırmak',icon:'♞',intro:'İyi korunan bir taş güvende görünür. Peki onu kim koruyor? O koruyucuyu al ya da kovala, arkasındaki taş birden yalnız kalır.',rule:'Korunan her taşta sor: Koruyucu kim ve onu alabilir miyim?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Önce koruyucuyu alarak bir taş kazan.',['b5c6'],'Atın d4’te almak istiyor. O kareyi kim koruyor?','c6’daki at tek koruyucuydu. Siyah hem geri alıp hem filini kurtaramaz.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','İki hamlede mat et: h7’yi kim tutuyor?',['d5f6'],'Vezirin de filin de h7’ye bakıyor. Tek bir at onları durduruyor.','f6’daki koruyucuyu alıyorsun. Siyah neyle geri alırsa alsın, vezirin h7’de mat ediyor.'),
 quiz('Bir taşa bir kez saldırılıyor, bir kez de korunuyor. Onu nasıl kazanırsın?',['Hemen alarak','Bir saldıran daha getirerek ya da koruyucuyu kaldırarak','Gitmesini bekleyerek'],1,'Saldıranları ve koruyanları say.','Taşı ancak saldıranlar koruyanlardan çoksa kazanırsın.')]},
 {id:'tussen',pro:true,title:'Ara hamle',icon:'♞',intro:'Rakibin bir şey alır ve hemen geri almanı bekler. Peki şart mı? Bazen önce daha güçlü bir hamlen vardır: şah, mat ya da daha büyük bir tehdit. Sonra yine geri alırsın.',rule:'Geri almadan önce: İlkin çekilecek bir şah var mı?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','Siyah az önce vezirini aldı. Geri alma, iki hamlede mat et!',['c4f7'],'Üç hafif taş şahın çevresinde hazır bekliyor. f7’de bir şahla başla.','Şah yalnızca e7’ye gidebilir, at da d5’te mat eder. Bu, ünlü Légal matıdır.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','Vezirler az önce değişti, geri alma sırası sende. Ama önce daha iyisi var.',['d5e7'],'Hangi taş alırken şah da çekebilir?','Atın önce e7’deki fili şah çekerek alıyor. Sonra d1’deki veziri sakin sakin alırsın. Bir taş kâr!'),
 quiz('Ara hamle neden çoğunlukla şahla işe yarar?',['Rakibin şaha cevap vermek zorundadır','Şah fazladan puan getirir','Yoksa hamle yasaktır'],0,'Rakibin şah altındaysa ne yapmak zorundadır?','Şah varken rakibinin kendi tehdidini yerine getirecek zamanı yoktur. Böylece hiçbir şey kaybetmezsin.')]},
 {id:'rij',pro:true,title:'Zayıf arka sıra',icon:'♜',intro:'Roktan sonra şah çoğu zaman üç piyonun arkasında durur. Güvende ama kilitli de! Arka sıraya bir kale ya da vezir gelirse mat olur. Yani her şey şu soruya bağlı: O sırayı kim tutuyor?',rule:'Şahına zamanında bir pencere aç, örneğin h piyonuyla.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Vezir fedasıyla iki hamlede mat et.',['b2b8'],'b8’i kim tutuyor? b1’den oraya kim bakıyor?','Kale b8’de almak zorunda, senin kalen de mat ederek geri alıyor.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','Yine iki hamlede mat. Bir daha cesaret eder misin?',['e2e8'],'Siyah vezir arka sırayı tek başına tutmak zorunda.','Vezirin e8’de kendini feda ediyor. Alındıktan sonra kalen geliyor ve şahın penceresi yok.'),
 quiz('Arka sırada mat nasıl önlenir?',['Şahı ortaya getirerek','Ne pahasına olursa olsun bütün kaleleri değiştirerek','Şahın önündeki bir piyonu bir kare sürerek'],2,'Şahın bir çıkışa ihtiyacı var.','Böyle bir pencere bir hamleye mal olur ama sonra bütün oyunu kurtarır. Acil bir şey yokken yap.')]},
 {id:'aanval',pro:true,title:'Şaha saldırı',icon:'♝',intro:'En iyi saldırı tek taşla değil, üç dört taşla olur. Önce onları şahın yakınına getir. Ancak ondan sonra piyon duvarını yık, bazen bir fedayla.',rule:'Şahın çevresindeki saldıranları ve savunanları say. Seninkiler daha mı çok? O zaman cesur olabilirsin.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','Yunan hediyesi: Filini feda et.',['d3h7'],'Atın birazdan g5’e, vezirin h5’e gidebilir. Şahı dışarı nasıl çekersin?','h7’de alındıktan sonra g5’te bir at şahı gelir. Sonra vezirin katılır ve şahın duvarı kalmaz.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','Şah g8’e geri döndü. Vezirini de çağır!',['d1h5','d1d3'],'Vezirin hangi kareden h7’de matla tehdit eder?','Artık h7’de mat tehdidi var ve Siyah onu durdurmak için çok taş vermek zorunda.'),
 quiz('Yunan hediyesi ne zaman genellikle güçlüdür?',['Şah rok yaptıysa her zaman','Atım ve vezirim çabuk katılabiliyorsa','Gerideysem'],1,'Tek başına bir fil mat edemez.','Yardım yoksa bir fili boşuna vermiş olursun. Önce hesapla: at g5’e, vezir h5’e, peki sonra?')]},
 {id:'eind',pro:true,title:'Oyun sonu: şah ve piyon',icon:'♚',intro:'Tahtada neredeyse bir şey kalmayınca şah savaşçı olur. Onu piyonunun önüne koy ve arada bir kareyle öteki şahın tam karşısına getir. Sıra rakibindeyse çekilmek zorunda kalır. Buna karşı durma denir.',rule:'Önce şah, arkasından piyon.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Yalnızca tek bir hamle kazandırır. Hangisi?',['d2e3'],'Şahını siyah şahın tam karşısına koy.','e3’te karşı durma sende. Siyah yana çekilmek zorunda, senin şahın da ilerliyor.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Üçe karşı üç, hiçbir şah da yetişemez. Yarıp geç!',['b5b6'],'Önce ortadaki piyonu feda et.','Siyah hangi piyonla alırsa alsın, bir yol açılır. Piyonlarından biri vezir olur.'),
 quiz('Geçer piyonlu bir oyun sonunda kalenin yeri neresidir?',['Geçer piyonun arkası','Geçer piyonun önü','Şahın yanı'],0,'Piyon ilerledikçe kaleye daha çok yer açılır. Hangi taraftan?','Kalen piyonun arkasındaysa onu iter ve gittikçe daha çok yer kazanır. Önünde durursa yolu kapatır.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','Blub! Ne güzel karo döşeme. Uçan dairem nereye inebilir?','Her karenin bir adı var Blub: bir harf, bir sayı. Adını bilen, ineceği yeri hep bulur.'],
 toren:['bliep','Bip. Soru: Kale köşeyi kestirmeden dönebilir mi?','Hayır Bip. Kale tren gibi gider: dosdoğru ya da yana. Köşeyi dönmek yeni bir hamle ister.'],
 loper:['vonk','GRRR! Bu fil neden dümdüz GİDEMİYOR?','Çünkü onun gücü çaprazda, Kıvılcım. Bir de ne komik biliyor musun? Ömrü boyunca öteki renge hiç basmaz.'],
 dame:['kosma','Tahminimizce vezir her şeyi yapabilir. Ne de olsa neredeyse bir kraliçe.','Neredeyse her şeyi, Majeste. Düz de gider çapraz da, istediği kadar. Bir tek atlayamaz.'],
 paard:['kwak','Vraaak! Sonunda zıplayabilen bir taş! Ne kadar uzağa zıplar?','Hep aynı uzaklığa, Vrak: iki kare düz, bir kare yana. L harfini görüyor musun?'],
 koning:['piep','Şah neden bir adımcık atıyor? O da mı biraz korkuyor?','Korkmaz, dikkat eder Fıstık. O yakalanırsa oyun biter. O yüzden bastığı yere iyi bakar.'],
 pion:['blub','Küçücük! Bir piyon bir işe yarar mı ki, blub?','Piyon küçük, hayali büyük, Blub. Karşıya varırsa vezir bile olur.'],
 materiaal:['bliep','Hesap: Üç piyon bir kaleden güzeldir. Doğru mu?','Puanları say Bip: üç piyon 3 puan, bir kale 5 puan. Hani hesabın iyiydi?'],
 dreiging:['piep','Korkunç bir şey geliyor mu, nasıl anlarım?','Güzel soru Fıstık. Karşıdakinin her hamlesinden sonra bak: Şimdi hangi taşımı alabilir?'],
 veilig:['vonk','Ben HEP alırım! HER ŞEYİ! Akıllıca, değil mi?','Kimse geri almıyorsa öyle, Kıvılcım. Önce bak, sonra ısır.'],
 verdedigen:['piep','Atıma saldırınca ben en çok koşarak kaçmak istiyorum. Olur mu?','Olur Fıstık. Kaçmak serbest. Ama saldıranı da alabilirsin, araya bir şey de koyabilirsin.'],
 schaak:['oehoe','Klasik bir soru, meslektaşım: Şahtan kaç yolla kurtulunur?','Üç, profesör: kaçmak, almak, araya girmek. Dördüncüsünü ben de çok aradım, bulamadım.'],
 mat:['kosma','Karşıdakinin şahını istiyoruz. Onu alabilir miyiz?','Gerek yok, Majeste. Gidecek yeri kalmadıysa zaten siz kazandınız. Buna şah mat denir.'],
 beginstelling:['oehoe','Öğrencilerim oyuna kenar piyonuyla başlamayı sever. Siz ne önerirsiniz?','Merkezi, profesör. Sonra atlarla filleri. Uyuyan ordu oyun kazanmaz.'],
 bijzonder:['blub','Blub?! Şah ile kale aynı anda mı oynuyor? Bu hile değil mi?','Gerçekten olur, Blub. Oyunda bir kez, o da yol boş ve güvenliyse. Buna rok denir.'],
 vork:['kwak','Vrak! Atım aynı anda iki lokmaya saldırabilir mi?','Saldırır, Vrak. Karşıdaki de yalnızca birini kurtarır. Bu yüzden adına çatal deriz!'],
 aftrek:['fabiaan','Önce sol elime bakarsınız… sonra bir de bakarsınız, veziriniz yok! Satrançta bu numaranın adı ne?','Açarak saldırı, Karagöz. Herkes oynayan taşa bakar, arkasındaki de vurur.'],
 spies:['joris','Bizim köyde her şey şişe dizilir. Satranç taşları da dizilir mi?','Dizilir tabii. Aynı hatta iki taş, senin kalen de şiş. Öndeki kaçar, arkadaki sana kalır.'],
 lokken:['isabeau','Üç prens kuleme geldi. Merdivene bir tepsi baklava koydum. Tahmin edin nerede durdular?','Tam istediğiniz yerde. Çekme budur, Prenses. Tahtada baklavanın adı fedadır.'],
 bewaker:['machteld','Diyorlar ki o fil yalnızca at ona göz kulak olduğu için güvendeymiş. Doğru mu?','Doğrunun ta kendisi, Hala. Atı uzaklaştır, filin kimsesi kalmaz.'],
 tussen:['zwart','Taşım alındı. Geri almıyorum. Henüz değil.','Çok bilgece, kara meslektaşım. Önce kimsenin beklemediği hamle, sonra hesap.'],
 rij:['roderik','Kapımın önünde üç adam var! Artık ne ters gidebilir ki?','Arka kapı, Palabıyık. Orada kimse yoksa düşman elini kolunu sallayarak girer.'],
 aanval:['kosma','Bir saraya hücum etmek istiyoruz. Kaç yıldız gemisi gönderelim?','Bir tane az, Majeste. Üç tanesi saldırıdır. Önce toplanın, sonra duvardan geçin.'],
 eind:['anselmus','Tahtada neredeyse bir şey kalmadı. Bir lokum yiyelim mi?','Asıl şimdi başlıyor, Dede. Şah çizmelerini giyer ve kendisi öne yürür.']
};
const huntTexts={
 toren:['Kaleyle yıldız avı','Bütün yıldızları topla. Olabildiğince az hamlede yapabilir misin?'],loper:['Çapraz yıldız avı','Filinle bütün yıldızları topla. Bazen en kısa yol dolambaçlı yoldur.'],
 dame:['Kraliyet yıldız avı','Vezirinle bütün yıldızları topla. Önce hangisini alırsın?'],paard:['Yıldızlara zıpla','Atınla bütün yıldızları topla. Her seferinde L atlayışını say.'],
 koning:['Nöbetçilerin yanından','Şahınla yıldıza yürü. Saldırı altındaki karelerden uzak dur!'],pion:['Karşıya','Piyonunla bütün siyah taşları ye. Yalnızca ileriye doğru çapraz alır.'],
 materiaal:['Hepsini ye','Bütün siyah taşları olabildiğince az hamlede al.'],dreiging:['Nöbetçilere görünmeden geç','Yıldızları topla ama saldırı altındaki bir kareye asla inme.'],
 veilig:['Önce bak, sonra ısır','Hepsini al. Dikkat: Bazı taşlar korunuyor. Önce hangisini alırsın?'],verdedigen:['At kaçıyor','Atını nöbetçilerin yanından yıldızlara ulaştır.'],
 schaak:['Şah kaçışta','Hiç şah altında kalmadan şahınla yıldıza yürü.'],vork:['Aç at','Atınla bütün siyah taşları al. Atlayışlarını iyi seç.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Blub’u indir',prompt:'Blub’un uçan dairesinin ineceği kareye dokun.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Mat ustası','Dört kez tek hamlede mat et.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'h3’teki piyon, şahın hemen yanındaki bir kareyi koruyor.','Vezir mat ediyor; onu h3’teki piyon koruyor.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'Vezir b dikeyini tutuyor. Hangi taş a dikeyinde şah çekebilir?','Kale şah çekiyor, vezir da bütün kaçış karelerini alıyor.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Filinle bir şah hamlesi ara.','Fil şah çekiyor ve şah artık hiçbir yere gidemiyor.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'Atın her şeyin üzerinden atlar. Şaha nereden saldırır?','At mat ediyor: Bütün kaçış kareleri dolu ya da tutulmuş.']]],
 beginstelling:['Ordunu kur','İyi bir oyunun ilk dört hamlesini oyna. Siyah her seferinde cevap verir.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Şahının önündeki piyonu iki kare ileri sür.','Merkezi tutuyor, filine ve vezirine yer açıyorsun.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'Hangi at e5’teki piyona saldırabilir?','Atın oyuna giriyor ve hemen bir şeye saldırıyor.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Şimdi filin. Onu 4. ya da 5. sırada etkin bir kareye çıkar.','Filin etkin, şahın de birazdan rok yapabilir.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Şahını güvene al: iki kare sağa.','Şahın güvende, kalen de oyunda. Güçlü bir oyun böyle başlar!']]],
 bijzonder:['Şövalye numaraları','Dört özel hamle yap.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Öbür yana rok yap: Şah iki kare sola gider.','Bu uzun rok: Kale d1’e, şahın yanına gelir.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'Bir piyon taş alarak da karşıya ulaşabilir.','Atı alıyor, üstüne bir de yeni vezir kazanıyorsun.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'Siyah az önce h7’den h5’e oynadı. O piyonu sanki h6’da duruyormuş gibi al.','Geçerken alma: Yalnızca iki karelik ilerleyişten hemen sonra olur.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Şimdi Siyah sensin. Siyah şah da rok yapabilir.','Siyah için kısa rok: Şah g8’e, kale f8’e.']]],
 aftrek:['Perdeyi aç','Açarak saldırıyla üç kez kazan.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'Hangi at hamlesi şah çeker ve kalenin hattını açar?','At g6’da şah çekiyor. Siyah onu alırsa, kalen e7’deki veziri alır.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Atının h7’deki şaha saldırdığı kareyi ara.','f6’da şah, kalen de dosdoğru d7’deki vezire bakıyor.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'Bu, Réti’nin oyunu, bir hamle sonrası. Hangi fil hamlesi çifte şah çeker ve hiç çıkış bırakmaz?','Çifte şah! Şah c7’ye giderse filin d8’de mat eder. e8’e giderse işi kalen bitirir.']]],
 spies:['Şiş kebap','Üç konum, üç kez dümdüz bak.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Piyonun vezir olmaya hazır ama kalen yolda duruyor. Bırak Siyah piyonunu alsın!','Siyah a7’deki piyonu alırsa h7’de şah çeker, kaleyi kazanırsın. Almazsa bir vezir çıkarırsın.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'Şahla kale en üst sırada yan yana.','b8’de şah. Şah yana çekilir ve h8’deki kaleyi alırsın.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Filin uzun çaprazı arıyor.','b2’de şah. Şahın arkasında g7’de vezir var, o da birazdan senin.']]],
 lokken:['Gel gel, buraya gel','İki kez çek. Birinde Siyah’la oynuyorsun.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Kaleni en üst sırada sun. Vezir nereye gitmek zorunda, atın sonra ne yapabilir?','Vezir c8’de alıyor, atın da e7’de hem şaha hem vezire saldırıyor.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'Boğma matı hatırlıyor musun? Şimdi Siyah’la.','Kale g1’de almak zorunda, atın da f2’de mat ediyor.']]],
 bewaker:['Korumasız kalınca','Koruyucuyu iki kez kaldır. Siyah’la oynuyorsun.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'d5’teki fili yalnızca tek bir taş koruyor.','c3’teki at olmayınca d5’teki fil korumasız. Beyaz aynı anda tek bir şey yapabilir.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'h5’teki vezirin ve d6’daki filin h2’ye gitmek istiyor.','f3’teki koruyucu gitti. Vezirin h2’de mat ediyor.']]],
 tussen:['Dur, önce şu','İki ara hamle. Birinde Siyah’la oynuyorsun.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'Légal matı, son hamle. c3’teki atın işi bitirebilir.','d5’te mat, üstelik siyah fil hâlâ gururla d1’de, senin vezirinin karesinde dururken.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'Beyaz az önce d8’deki vezirini aldı. Atın önce başka bir şey yapabilir mi?','Atın e2’deki fili şah çekerek alıyor. d8’deki vezir bir yere kaçmaz.']]],
 rij:['Tık tık!','Arka sıra sayesinde iki kez kazan.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'c4’teki rakip veziri c8’deki kale koruyor gibi görünüyor. Peki o kale yerinden ayrılabilir mi?','Kale c4’te geri alırsa vezirin b8’de mat eder.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'Vezirine c dikeyinde saldırılıyor. Bütün değişimi hesapla!','İki kale karşılığında vezirini veriyorsun, sonra bir de c8’de mat tehdidi var. Siyah’ın gücü yetmiyor.']]],
 aanval:['Son vuruş','Üç ünlü mat. Rahatça feda et.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Atın g8 ve g6 karelerini kapatıyor. h dikeyini kalen için nasıl açarsın?','Şah h7’de alır, kalen h4’e gelir: mat. Buna Anastasia matı denir.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, Paris 1858, operada bir locada oynandı. Vezirini feda et!','At b8’de almak zorunda, kalen de d8’de mat ediyor. Belki de gelmiş geçmiş en ünlü oyun.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Vezirin ve atın aynı kareyi hedef alıyor.','h7’de mat. At vezirini koruyor, yani şah bir şey yapamaz.']]],
 eind:['Her adım önemli','Her birinde tek iyi hamle olan dört oyun sonu.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Karşı durmayı ara.','e4’te, e6’daki siyah şahın tam karşısındasın. O çekilmek zorunda.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Piyonunu bir an unut. Hangi şah hamlesi siyah şahı durdurur?','Şahın piyonun önünde ve siyah şah geçemiyor.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'Yine tek iyi hamle. Piyon henüz yürüyemez.','d3’te, d5’teki şaha karşı durmayı alıyorsun.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'Réti’den bir mucize, yıl 1921. Senin piyonun gitmiş, onlarınki de durdurulamaz gibi. Yine de berabere!','Şahın çapraz yürür ve böylece iki piyona aynı anda yaklaşır. İki hedeften birine mutlaka yetişir.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Yeni başlıyorum',desc:'Tahtayı, taşları ve kuralları öğreniyorum.',start:0,tag:'Sıfırdan başla',icon:'♟'},
 {title:'Taşların nasıl gittiğini biliyorum',desc:'Taş almayı ve korumayı çalışıyorum.',start:7,tag:'Güvenli oynamayı öğren',icon:'♜'},
 {title:'Biraz daha fazlasını istiyorum',desc:'Şahı, şah matı, ilk hamleleri ve çifte saldırıları çalışıyorum.',start:11,tag:'Basit taktik',icon:'♞'}
];
export const beginnerPaths=paths;
const UK={piyon:['u','a','d',''],at:['ı','a','t',''],fil:['i','e','d',''],kale:['i','e','d','y'],vezir:['i','e','d',''],'şah':['ı','a','t','']},UV={1:'i e de den in',2:'yi ye de den nin',3:'ü e te ten ün',4:'ü e te ten ün',5:'i e te ten in',6:'yı ya da dan nın',7:'yi ye de den nin',8:'i e de den in'},uit=(w,p,z,c)=>{const [I,A,D,v]=UK[w.toLowerCase()],V=!!v;let b=w,n='',d=D,l=V?'yl':'l',y=v;if(p)l='l';if(p==='1'){b+=(V?'':I)+'m'}else if(p==='2'){b+=(V?'':I)+'n'+(z?I+'z':'')}else if(p==='3'){b+=(V?'s':'')+I;n='n';l='yl'}if(p){y=n;d='d'}const g=p?(p==='3'?'n':''):(V?'n':'');return b+({'':'',i:y+I,e:y+A,de:n+d+A,den:n+d+A+'n',deki:n+d+A+'ki',in:g+I+'n',le:l+A,siz:'s'+I+'z',mi:' m'+I}[c])},esFix=t=>String(t)
.replace(/(^|[.!?…] |> ?)(piyon|at|fil|kale|vezir|şah)(?=~)/g,(m,a,w)=>a+w[0].toUpperCase()+w.slice(1))
.replace(/(piyon|kale|vezir|fil|şah|at)~([123]?)(iz)?(deki|den|de|le|siz|mi|in|i|e|)(?![a-zçğıöşü])/gi,(m,w,p,z,c)=>uit(w,p,z,c))
.replace(/([a-h])([1-8])~(deki|den|de|in|i|e)(?![a-zçğıöşü])/g,(m,a,n,c)=>{const u=UV[n].split(' ');return a+n+'’'+(c==='deki'?u[2]+'ki':u[{i:0,e:1,de:2,den:3,in:4}[c]])});
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'şah',Q:'vezir',R:'kale',B:'fil',N:'at',P:'piyon'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'Şöyle işliyor':j===0?'İşte bu!':['Aferin!','Ne güzel buldun!','Aynen öyle!','Tamamen doğru!'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'Blub! Aradığım kare: '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='Bu taş oraya gidemez.';game.mood='denk';render(false);return}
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
  oops:{joris:'Ay. Bu pek iyi kokmuyor.',anselmus:'Affedildin.',fabiaan:'Olmadı! Ama komikti.',machteld:'Ben bir şey görmedim.',roderik:'Pöh! Bir daha!',isabeau:'Az kaldı. İki numaralı prens de bunu yapmıştı.',zwart:'Hayır.',blub:'Blub? Kıl payı.',piep:'Ay… az kaldı.',kwak:'Gak, yanlış zıpladım!',bliep:'Bip. Başka hamle gerekli.',vonk:'Grr! Bir daha!',oehoe:'Az kaldı, değerli öğrencim.',kosma:'Hayır. Biraz daha asil dene.'},
  start:{joris:'Haydi bakalım, deh!',anselmus:'Yavaş yavaş, acele yok.',fabiaan:'Hanımlar, beyler, dikkat!',machteld:'Ben de bakıyorum. Herkes bakıyor.',roderik:'HÜCUM!',isabeau:'Önce düşün. İşe yarar.',zwart:'Başla. Kargalar izliyor.',blub:'Blub, vınla gitsin!',piep:'Usul usul, olur mu?',kwak:'Hop hop, hazır ol!',bliep:'Bip. Oyun yüklendi.',vonk:'SALDIR!',oehoe:'Önce bakın, değerli öğrencim.',kosma:'Bizi şaşırt, dünyalı.'},
  good:{joris:'Tam isabet! Buna bir elma gider.',anselmus:'Yaşasın. Usulca.',fabiaan:'Çat diye!',machteld:'Bunu herkese anlatırım.',roderik:'İŞTE BÖYLE!',isabeau:'Akıllıca.',zwart:'İyi.',blub:'Blub, yakaladım!',piep:'Cik, harika!',kwak:'Vraak! Nefis!',bliep:'Bip. Hedefe ulaşıldı.',vonk:'HA! Bir tane daha!',oehoe:'Çok iyi.',kosma:'Fena değil.'},
  caught:{blub:'Ay blub, yakalandım!',piep:'Ciiik! Seni gördü!',kwak:'Vrak! Çabuk geri!',bliep:'Alarm. Kare tutulmuş.',vonk:'AY! Yakıyor!',oehoe:'Ah, bir nöbetçi.',kosma:'Cık cık. Yasak bölge.'},
  win:{joris:'Koşup ahırda anlatacağım!',anselmus:'Küçük bir mucize. Sen yaptın.',fabiaan:'Ayakta alkış!',machteld:'Akşam yemeğine kalmaz, herkes duyar.',roderik:'ZAFER!',isabeau:'Sonunda düşünen biri.',zwart:'Saygımı kazandın. Bir de gül.',blub:'Blub blub yaşasın!',piep:'Cik cik, yaşasın!',kwak:'Vraaak! Takla!',bliep:'Bip! Konfeti!',vonk:'ROAAAR! EVET!',oehoe:'Olağanüstü iş!',kosma:'Alkışlıyoruz. Usulca.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Hop, burası '+sq(i)+'. Aradığım kare: '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'Blub indi. Beş karenin beşi de bulundu!':'Beşte beş, hem de hatasız. Tam bir hava trafik kontrolörüsün!';render(false);party();return}
  game.say='İndi! Şimdi sıradaki kare: '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Oraya gidemez: '+pieceNames[game.s.b[from]]+'. Noktalar nereye gidebileceğini gösteriyor.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+' karesinde alınabilirsin. O kareyi hangi siyah taş tutuyor?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='Buradan artık olmaz. Bu turu gönül rahatlığıyla yeniden başlat.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='İşaretli kareye bir bak.'}else game.note='Bu turu yeniden başlat, bu sefer olacak.';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'beyaz ':'siyah ')+pieceNames[p.toUpperCase()]:star?' yıldız':'');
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
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'beyaz ':'siyah ')+pieceNames[p.toUpperCase()]:' boş'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'Beyaz’la oynuyorsun.':'Siyah’la oynuyorsun.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' / 3 taç">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Oyun'+(hunt?' · tur '+(game.round+1)+' / '+q.rounds:' · '+game.at+' / '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'hamle':'hamle')+' · en azı: <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'Oyun tamamlandı!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Tur başına taçların:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>Tur kazanıldı!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'Daha kısası olmaz!':game.crowns[game.round]?'Şu kadar hamlede de olur mu: '+game.par+'?':'Şimdi bir de sen dene.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Tamam ›':'Sonraki ders ›')+'</button><button id="bretry" class="secondary">Bir daha oyna</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Sonraki tur ›</button>'+(ser?'':'<button id="hagain" class="secondary">Yeniden</button>')
     :hunt?'<button id="hhint" class="secondary">İpucu ver</button>'+(ser?'':'<button id="hagain" class="secondary">Yeniden</button>')+'<button id="hshow" class="ghost">Sen bir göster</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Çözüldü':q.kind==='move'?(position.c==='w'?'Sıra Beyaz’da':'Sıra Siyah’ta'):'Tahtaya bak')+'</strong><span>Beyaz altta</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'beyaz ':'siyah ')+pieceNames[p.toUpperCase()]:' boş');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Önce taşına, sonra hedef kareye dokun.':q.kind==='tap'?'İstenen kareye dokun.':'Konumu oku ve bir cevap seç.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','Az kaldı!','Tahtaya bir daha bak. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Önce kendi taşını seç','Oynamak istediğin taşa dokun.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Bu hamle olmaz.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Bu hamle olur ama çözüm değil.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Bir daha dene',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','İpucu',q.hint+(q.kind==='move'&&hint===2?' Hedef kare artık işaretli.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Birlikte çalış':'Şimdi sıra sende',body:j===0?'Açıklamayı oku ve işaretli kareleri izle.':'Cevabını seç ya da bir hamle oyna.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ Yolum':'‹ Bütün başlangıç dersleri')+'</button><span>'+(range?range.list.length>1?'Bölüm '+(range.at+1)+' / '+range.list.length:'Ders':'Ders '+(l+1)+' / '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Örnek':isGame(lesson.items[i])?'♛ Oyun':'Alıştırma '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="Zırhlı Hoca"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Açıklamayı gizle':'Açıklamayı göster')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Unutma:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Sesli oku</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Yardımlı örnek':'Alıştırma '+j+' / '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Yoluma devam ›':j+1===lesson.items.length?(l+1===lessons.length?'Genel bakışa':'Sonraki ders ›'):'Sonraki alıştırma ›')+'</button><button id="bretry" class="secondary">Bir daha yap</button>':'<button id="bhint" class="secondary">İpucu ver</button><button id="bsolution" class="ghost">Çözümü göster</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Yardımla çözüldü.':'Yardımsız çözüldü.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Açıklamayı gizle':'Açıklamayı göster';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">Oyun köşesi</h2><span>♛ '+won+' / '+max+' taç</span></div><p class="games-intro">Ne kadar az hamle ya da hata, o kadar çok taç.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ oynandı':'henüz oynanmadı')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

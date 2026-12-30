// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-tr.json aan.
// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','İtalyan Açılışı','w','Beyaz atlarını ve fillerini çabucak oyuna sokar, sonra rok yapabilir.',true,[
lesson('İlk hamleler','e4 ile başla, atını ve filini oyuna sok.','Merkezde alan kazan. Saldırmadan önce taşlarını oyuna sok.',[
['e2e4','Beyaz merkeze bir piyon koyuyor ve file yer açıyor.'],['e7e5','Siyah da merkezde alan kazanıyor.'],['g1f3','At saldırıyor: e5.'],['b8c6','Siyah e5’i koruyor ve gelişiyor.'],['f1c4','Fil f7’deki piyona saldırıyor; onu yalnızca siyah şah koruyor.']]),
lesson('Sakin İtalyan','Önce taşlarını güvenle oyuna sok.','e4’ü d3 ile destekle; rok yap ve gelişmeye devam et.',[
['e2e4','Alan kazan.'],['e7e5','Siyah merkezde cevap veriyor.'],['g1f3','Atını oyuna sok ve e5’teki piyona saldır.'],['b8c6','Siyah savunuyor.'],['f1c4','Fili geliştir.'],['f8c5','Siyah Giuoco Piano’yu seçiyor.'],['d2d3','e4’ü destekle ve c1’deki filin yolunu aç.'],['g8f6','Siyah atını oyuna sokuyor.'],['e1g1','Rok yap.'],['d7d6','Siyah e5’i destekliyor.'],['c2c3','d4’e piyon sürüşünü hazırla.'],['e8g8','Siyah da rok yapıyor.'],['f1e1','Kale e4’ü destekliyor.']]),
lesson('İki At Savunması: sakin cevap','Siyah atı daha erken geliştiriyor.','f6’daki siyah at e4’teki piyonuna saldırıyor. O piyonu d3 ile koru.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['e7e5','Siyah da merkeze bir piyon koyuyor.'],['g1f3','e5 üzerine baskı kur.'],['b8c6','e5’i koru.'],['f1c4','Fil f7’deki piyona saldırıyor.'],['g8f6','İkinci siyah at saldırıyor: e4.'],['d2d3','e4’ü koru.'],['f8c5','Siyah fili geliştiriyor.'],['e1g1','Şahını güvene al.'],['d7d6','Siyah e5’i sağlamlaştırıyor.'],['c2c3','c3 hamlesiyle d4’ü hazırlıyorsun, c2 de fil için boşalıyor.']])
]),
family('london','Londra Sistemi','w','Beyaz için sabit bir düzen: Fil erkenden f4’e çıkar.',true,[
lesson('Düzeni öğren','Piyon d4’e, at f3’e ve fil f4’e hamleleriyle başla.','Önce fili f4’e çıkar, e3’ü ancak sonra oyna. Siyah’ın hamlelerine bakmaya devam et.',[
['d2d4','Merkezi tut.'],['d7d5','Siyah da aynısını yapıyor.'],['g1f3','Atı geliştir.'],['g8f6','Siyah atını oyuna sokuyor.'],['c1f4','Fil f4’te, kendi piyon zincirinin dışında ve hareket edecek yeri var.']]),
lesson('Sabit düzen','Piyonlarını d4, e3 ve c3 karelerine koy.','d4’teki piyonunu e3 ve c3 ile destekle. Filini oyuna sok ve fırsat bulunca rok yap.',[
['d2d4','Beyaz merkeze bir piyon koyuyor.'],['d7d5','Siyah cevap veriyor.'],['g1f3','At etkin bir kareye.'],['g8f6','Siyah atını oyuna sokuyor.'],['c1f4','Beyaz fili f4’e çıkarıyor, e3 onun yolunu kapatmadan önce.'],['e7e6','Siyah f8’deki filin yolunu açıyor.'],['e2e3','d4’ü destekle.'],['f8d6','Siyah file saldırıyor.'],['f4g3','Filin sende kalıyor. Siyah onu g3’te alırsa, piyonun h2’de geri alabilir.'],['e8g8','Siyah rok yapıyor.'],['f1d3','Fili d3’e koy, oradan h7’ye bakar.'],['c7c5','Siyah d4’teki piyona saldırıyor.'],['c2c3','d4’ü güçlendir.'],['b8c6','Siyah öbür atını oyuna sokuyor.'],['e1g1','Beyaz rok yapıyor.']]),
lesson('Siyah hemen ...c5 oynarsa','Siyah’ın hamlelerine dikkat et ve planını ona göre değiştir.','d4 üzerindeki saldırıya dikkat. Siyah vezir b6’ya giderse, b2’deki piyonuna de saldırabilir.',[
['d2d4','Beyaz merkeze bir piyon koyuyor.'],['d7d5','Siyah alan kazanıyor.'],['g1f3','Beyaz atı oyuna sok.'],['g8f6','Siyah atını oyuna sokuyor.'],['c1f4','Beyaz filini f4’e çıkarıyor.'],['c7c5','Siyah saldırıyor: d4.'],['e2e3','d4’ü destekle.'],['b8c6','Siyah at d4’teki piyona saldırıyor.'],['c2c3','Merkezini sağlamlaştır.'],['d8b6','Vezir saldırıyor: b2.'],['d1b3','Beyaz vezir b2’yi koruyor ve vezir değişimi öneriyor.']])
]),
family('caro','Caro-Kann','b','Siyah c6 ile d5’e piyon sürüşünü hazırlıyor.',true,[
lesson('Temel fikir','e4 hamlesine c6 ve d5 ile cevap ver.','e4’teki beyaz piyona d5 ile saldır; onu c6’daki piyon koruyor.',[
['e2e4','Beyaz merkezi tutuyor.'],['c7c6','...d5 hamlesini hazırla.'],['d2d4','Beyaz güçlü bir merkez kuruyor.'],['d7d5','Saldır: e4.']]),
lesson('İlerleme Varyantı','3.e5 hamlesinden sonraki düzeni öğren.','e6 oynamadan önce c8 karesindeki filini f5 karesine çıkar. Sonra d4 üzerine c5 ile saldır.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['c7c6','...d5 hamlesini hazırla.'],['d2d4','Beyaz merkezde alan kazanıyor.'],['d7d5','d5’teki siyah piyon e4’teki beyaz piyona saldırıyor.'],['e4e5','Beyaz piyonunu ilerletiyor ve merkezde daha çok alan kazanıyor.'],['c8f5','Fili ...e6 hamlesinden önce geliştir.'],['g1f3','Beyaz gelişiyor.'],['e7e6','d5’i güçlendir.'],['f1e2','Beyaz sakin sakin gelişiyor.'],['c6c5','c5’teki siyah piyon d4’teki beyaz piyona saldırıyor.'],['e1g1','Beyaz rok yapıyor.'],['b8c6','Atı geliştir ve baskıyı artır.']]),
lesson('Klasik Varyant','Beyaz e4’ü c3’teki atla koruyor ve sonra e4’te geri alıyor.','Filini f5’e çıkar, beyaz ata saldır ve taşlarını roka hazırla.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['c7c6','Hazırlık.'],['d2d4','Beyaz merkezi tutuyor.'],['d7d5','Saldır: e4.'],['b1c3','Beyaz e4’ü koruyor.'],['d5e4','Siyah merkezde değiş tokuş yapıyor.'],['c3e4','Beyaz geri alıyor.'],['c8f5','Geliş ve ata saldır.'],['e4g3','At çekiliyor.'],['f5g6','Fili elinde tut.'],['h2h4','Beyaz alan kazanmaya çalışıyor.'],['h7h6','h7’yi boşalt ki filin gerekirse oraya gidebilsin.']])
]),
family('sicilian','Sicilya Savunması','b','Siyah e4 hamlesine c5 yerine e5 ile cevap verir. Böylece Beyaz’ınkinden farklı bir düzen doğar.',true,[
lesson('Neden ...c5?','Siyah’ın neden c5 yerine e5 oynadığına bak.','d4 karesine c5’teki piyonla saldır ve e dikeyindeki piyonunu şimdilik yerinde bırak.',[
['e2e4','Beyaz merkezi tutuyor.'],['c7c5','Siyah d4 karesine c5’teki piyonla saldırıyor.'],['g1f3','Beyaz d4’ü hazırlıyor.'],['d7d6','Siyah e5’i kontrol ediyor ve c8’deki filin yolunu açıyor.']]),
lesson('Açık Sicilya','Siyah’ın c5’teki piyonunu d4’teki beyaz piyonla nasıl değiştirdiğine bak.','c dikeyindeki piyonunu d dikeyindeki beyaz piyonla değiştir. Atlarını ve fillerini oyuna sok.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['c7c5','d4’e meydan oku.'],['g1f3','Beyaz gelişiyor.'],['d7d6','Gelişmeyi hazırla.'],['d2d4','Beyaz merkezi açıyor.'],['c5d4','Siyah c dikeyindeki piyonunu d dikeyindeki beyaz piyonla değiştiriyor.'],['f3d4','Beyaz geri alıyor.'],['g8f6','Saldır: e4.'],['b1c3','Beyaz savunuyor.'],['b8c6','Öbür atı geliştir.'],['f1e2','Beyaz filini oyuna sokuyor.'],['e7e6','Siyah merkezi güçlendiriyor.']]),
lesson('Najdorf: ilk plan','Siyah’ın Najdorf’ta neden a6 oynadığını öğren.','a6 ile b5 karesine saldır. Sonra Beyaz’ın devamına göre e5 ya da e6 oyna.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['c7c5','Siyah d4’ü kontrol ediyor.'],['g1f3','Beyaz atı oyuna sok.'],['d7d6','d6’daki piyon e5 karesini kontrol ediyor.'],['d2d4','Beyaz merkezi açıyor.'],['c5d4','Siyah değiştiriyor.'],['f3d4','Beyaz geri alıyor.'],['g8f6','Geliş ve saldır: e4.'],['b1c3','Beyaz savunuyor.'],['a7a6','a6’daki piyon b5’e saldırıyor. Siyah sonra hâlâ e5 ile e6 arasında seçim yapabilir.'],['f1e2','Beyaz klasik bir gelişim seçiyor.'],['e7e5','Siyah d4’teki ata meydan okuyor.'],['d4b3','Beyaz atı geri çekiyor.'],['f8e7','Rok yapmadan önce geliş.']])
]),
family('ruy','İspanyol (Ruy Lopez)','w','Beyaz e4 ve Af3 hamlelerinden sonra fili c4 yerine b5 karesine çıkarır.',false,[
lesson('Fb5’i keşfet','Fili c4 yerine b5 karesine geliştir.','Beyaz b5’teki fille, e5’teki piyonu koruyan ata saldırıyor.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['e7e5','Siyah da merkeze bir piyon koyuyor.'],['g1f3','Saldır: e5.'],['b8c6','Siyah savunuyor.'],['f1b5','e5’i koruyan taşa saldır.'],['a7a6','Siyah b5’teki file saldırıyor.'],['b5a4','Baskıyı sürdür.']]),
lesson('Kapalı İspanyol','Rok yap ve merkezi hazırla.','e4’ü e1’deki kalenle koru. Sonra c3 ile d4 sürüşünü hazırla.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['e7e5','Siyah da merkeze bir piyon koyuyor.'],['g1f3','Beyaz atı oyuna sok.'],['b8c6','Siyah savunuyor.'],['f1b5','Fil c6’daki siyah ata saldırıyor.'],['a7a6','Siyah b5’teki beyaz file saldırıyor.'],['b5a4','Beyaz baskıyı sürdürüyor.'],['g8f6','Siyah saldırıyor: e4.'],['e1g1','Rok.'],['f8e7','Siyah filini oyuna sokuyor.'],['f1e1','e4’ü koru.'],['b7b5','Siyah alan kazanıyor.'],['a4b3','Fili elinde tut.'],['d7d6','Siyah e5’i destekliyor.'],['c2c3','d4’ü hazırla.']])
]),
family('qg','Vezir Gambiti','w','Beyaz’ın c4 ile d5’teki siyah piyona nasıl saldırdığını öğren.',false,[
lesson('İlk meydan okuma','d5’teki siyah piyona saldırmak için c4 oyna.','Beyaz siyah piyonu merkezden uzaklaştırmak istiyor.',[
['d2d4','Beyaz merkeze bir piyon koyuyor.'],['d7d5','Siyah merkezi tutuyor.'],['c2c4','d5’e meydan oku.'],['e7e6','Siyah d5’i koruyor.']]),
lesson('Reddedilen Vezir Gambiti','Taşlarını oyuna sok ve d5’teki siyah piyona saldır.','Atını c3’e, filini g5’e çıkar. e3 oyna ve Siyah’ın neye saldırabileceğine dikkat et.',[
['d2d4','Beyaz merkeze bir piyon koyuyor.'],['d7d5','Siyah cevap veriyor.'],['c2c4','d5’e meydan oku.'],['e7e6','Siyah d5’i destekliyor.'],['b1c3','Beyaz d5 üzerindeki baskıyı artırıyor.'],['g8f6','Siyah atını oyuna sokuyor.'],['c1g5','g5’teki fil f6’daki atı siyah vezire karşı açmaza alıyor.'],['f8e7','e7’deki fil, at ile vezirin arasına giriyor. Böylece at, vezirini açıkta bırakmadan yeniden oynayabilir.'],['e2e3','d4’ü destekle ve f1’deki filin yolunu aç.'],['e8g8','Siyah rok yapıyor.'],['g1f3','Beyaz atı oyuna sok.']])
]),
family('french','Fransız Savunması','b','Siyah e6 ile d5’e piyon sürüşünü hazırlıyor.',false,[
lesson('Merkez planı','d5’i e6 ile hazırla.','e4’teki beyaz piyona saldır. Sonra c8’deki fil için iyi bir kare ara.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['e7e6','...d5 hamlesini hazırla.'],['d2d4','Beyaz alan kazanıyor.'],['d7d5','Siyah saldırıyor: e4.']]),
lesson('İlerleme Varyantı','...c5 ile gelen tipik karşı baskıyı öğren.','Şaha saldırmaya başlamadan önce d4’teki beyaz piyona c5 ile saldır.',[
['e2e4','Beyaz merkeze bir piyon koyuyor.'],['e7e6','...d5 hamlesini hazırla.'],['d2d4','Beyaz merkez kuruyor.'],['d7d5','Siyah saldırıyor: e4.'],['e4e5','Beyaz piyonunu ilerletiyor ve merkezde daha çok alan kazanıyor.'],['c7c5','Siyah d4’teki beyaz piyona saldırıyor.'],['c2c3','Beyaz d4’ü destekliyor.'],['b8c6','Siyah at saldırıyor: d4.'],['g1f3','Beyaz gelişiyor.'],['d8b6','Siyah vezir b2 ve d4 karelerindeki beyaz piyonlara saldırıyor.']])
])
];
export const openingLessons=families.flatMap(f=>f.lessons);
export const openingById=id=>openingLessons.find(l=>l.id===id);
export function mergeOpeningProgress(...sources){
 const out={};
 for(const src of sources){
  if(!src||typeof src!=='object')continue;
  for(const l of openingLessons){const p=src[l.id];if(!p||typeof p!=='object')continue;
   if(p.seen===true||p.mastered===true)out[l.id]={seen:true,mastered:out[l.id]?.mastered===true||p.mastered===true};
  }
 }
 return Object.fromEntries(Object.entries(out).sort(([a],[b])=>a.localeCompare(b)));
}
export function nextOpening(progress){return families.filter(f=>f.core).map(f=>f.lessons.find(l=>!progress[l.id]?.seen)||f.lessons.find(l=>!progress[l.id]?.mastered)).filter(Boolean).sort((a,b)=>a.tier-b.tier)[0]||null;}

// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-sw.json aan.
// Original repertoire lessons. All moves are UCI and are independently verified against the site's legal move generator.
const family=(id,title,side,summary,core,lessons)=>({id,title,side,summary,core,lessons:lessons.map((l,i)=>({...l,id:id+'-'+(i+1),tier:i+1,family:id,side}))});
const lesson=(title,desc,plan,line)=>({title,desc,plan,line});
export const families=[
family('italian','Ufunguzi wa Kiitaliano','w','Nyeupe analeta haraka farasi na maaskofu wake mchezoni na baadaye anaweza kufanya rokadi.',true,[
lesson('Hatua za kwanza','Anza na e4 na ulete farasi wako na askofu wako mchezoni.','Chukua nafasi katikati. Leta kete zako mchezoni kabla ya kushambulia.',[
['e2e4','Nyeupe anaweka kitunda katikati na kutoa nafasi kwa askofu.'],['e7e5','Nyeusi pia anachukua nafasi katikati.'],['g1f3','Farasi anashambulia e5.'],['b8c6','Nyeusi analinda e5 na kuendeleza.'],['f1c4','Askofu anashambulia kitunda kwenye f7, anayelindwa na mfalme mweusi pekee.']]),
lesson('Kiitaliano cha utulivu','Kwanza leta kete zako mchezoni kwa usalama.','Imarisha e4 kwa d3; fanya rokadi na uendelee kuendeleza.',[
['e2e4','Chukua nafasi.'],['e7e5','Nyeusi anajibu katikati.'],['g1f3','Leta farasi wako mchezoni na umshambulie kitunda kwenye e5.'],['b8c6','Nyeusi analinda.'],['f1c4','Endeleza askofu.'],['f8c5','Nyeusi anachagua Giuoco Piano.'],['d2d3','Saidia e4 na ufungue njia ya askofu wa c1.'],['g8f6','Nyeusi analeta farasi wake mchezoni.'],['e1g1','Fanya rokadi.'],['d7d6','Nyeusi anasaidia e5.'],['c2c3','Andaa hatua ya kitunda hadi d4.'],['e8g8','Nyeusi pia anafanya rokadi.'],['f1e1','Ngome inasaidia e4.']]),
lesson('Mchezo wa farasi wawili: jibu kwa utulivu','Nyeusi anaendeleza farasi mapema zaidi.','Farasi mweusi kwenye f6 anashambulia kitunda chako kwenye e4. Mlinde kitunda hicho kwa d3.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['e7e5','Nyeusi pia anaweka kitunda katikati.'],['g1f3','Bonyeza e5.'],['b8c6','Linda e5.'],['f1c4','Askofu anashambulia kitunda kwenye f7.'],['g8f6','Farasi wa pili mweusi anashambulia e4.'],['d2d3','Linda e4.'],['f8c5','Nyeusi anaendeleza askofu.'],['e1g1','Weka mfalme wako mahali salama.'],['d7d6','Nyeusi anaimarisha e5.'],['c2c3','Kwa c3 unaandaa d4 na c2 unafunguka kwa askofu.']])
]),
family('london','Mfumo wa London','w','Mpangilio thabiti wa nyeupe ambapo unaleta askofu mapema hadi f4.',true,[
lesson('Jifunze mpangilio','Anza na kitunda hadi d4, farasi hadi f3 na askofu hadi f4.','Weka kwanza askofu kwenye f4, kisha ndipo ucheze e3. Endelea kutazama hatua za nyeusi.',[
['d2d4','Chukua katikati.'],['d7d5','Nyeusi anafanya vivyo hivyo.'],['g1f3','Endeleza farasi.'],['g8f6','Nyeusi analeta farasi wake mchezoni.'],['c1f4','Askofu yuko f4, nje ya mstari wa vitunda vyako, na ana nafasi ya kusogea.']]),
lesson('Mpangilio thabiti','Weka vitunda vyako kwenye d4, e3 na c3.','Msaidie kitunda chako kwenye d4 kwa e3 na c3. Leta askofu wako mchezoni na ufanye rokadi mara tu iwezekanapo.',[
['d2d4','Nyeupe anaweka kitunda katikati.'],['d7d5','Nyeusi anajibu.'],['g1f3','Farasi kwenye mraba wenye nafasi.'],['g8f6','Nyeusi analeta farasi wake mchezoni.'],['c1f4','Nyeupe anaweka askofu kwenye f4 kabla e3 haijamzibia njia.'],['e7e6','Nyeusi anafungua njia ya askofu wa f8.'],['e2e3','Saidia d4.'],['f8d6','Nyeusi anashambulia askofu.'],['f4g3','Unabaki na askofu wako. Nyeusi akimla kwenye g3, kitunda chako kinaweza kula tena kwenye h2.'],['e8g8','Nyeusi anafanya rokadi.'],['f1d3','Weka askofu kwenye d3, anapotazama h7.'],['c7c5','Nyeusi anashambulia kitunda kwenye d4.'],['c2c3','Imarisha d4.'],['b8c6','Nyeusi analeta farasi wake mwingine mchezoni.'],['e1g1','Nyeupe anafanya rokadi.']]),
lesson('Nyeusi akicheza ...c5 mara moja','Angalia hatua za nyeusi na ubadilishe mpango wako.','Angalia shambulio kwenye d4. Malkia mweusi akienda b6, anaweza pia kushambulia kitunda chako kwenye b2.',[
['d2d4','Nyeupe anaweka kitunda katikati.'],['d7d5','Nyeusi anachukua nafasi.'],['g1f3','Leta farasi mweupe mchezoni.'],['g8f6','Nyeusi analeta farasi wake mchezoni.'],['c1f4','Nyeupe analeta askofu wake hadi f4.'],['c7c5','Nyeusi anashambulia d4.'],['e2e3','Saidia d4.'],['b8c6','Farasi mweusi anashambulia kitunda kwenye d4.'],['c2c3','Imarisha katikati yako.'],['d8b6','Malkia anashambulia b2.'],['d1b3','Malkia mweupe analinda b2 na anapendekeza kubadilishana malkia.']])
]),
family('caro','Caro-Kann','b','Kwa c6 nyeusi anaandaa hatua ya kitunda hadi d5.',true,[
lesson('Wazo la msingi','Jibu e4 kwa c6 na d5.','Mshambulie kitunda cheupe kwenye e4 kwa d5, inayolindwa na kitunda kwenye c6.',[
['e2e4','Nyeupe anachukua katikati.'],['c7c6','Andaa ...d5.'],['d2d4','Nyeupe anajenga katikati imara.'],['d7d5','Shambulia e4.']]),
lesson('Lahaja ya kusonga mbele','Jifunze mpangilio baada ya 3.e5.','Leta askofu wako kutoka c8 hadi f5 kabla ya kucheza e6. Baadaye shambulia d4 kwa c5.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['c7c6','Andaa ...d5.'],['d2d4','Nyeupe anajenga nafasi katikati.'],['d7d5','Kitunda cheusi kwenye d5 kinashambulia kitunda cheupe kwenye e4.'],['e4e5','Nyeupe anasukuma kitunda chake mbele na kuchukua nafasi zaidi katikati.'],['c8f5','Endeleza askofu kabla ya ...e6.'],['g1f3','Nyeupe anaendeleza.'],['e7e6','Imarisha d5.'],['f1e2','Nyeupe anaendeleza kwa utulivu.'],['c6c5','Kitunda cheusi kwenye c5 kinashambulia kitunda cheupe kwenye d4.'],['e1g1','Nyeupe anafanya rokadi.'],['b8c6','Endeleza farasi na uongeze shinikizo.']]),
lesson('Lahaja ya kale','Nyeupe analinda e4 kwa farasi kwenye c3 na baadaye anakula tena kwenye e4.','Weka askofu wako kwenye f5, mshambulie farasi mweupe na uandae kete zako kwa rokadi.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['c7c6','Maandalizi.'],['d2d4','Nyeupe anachukua katikati.'],['d7d5','Shambulia e4.'],['b1c3','Nyeupe analinda e4.'],['d5e4','Nyeusi anabadilishana katikati.'],['c3e4','Nyeupe anakula tena.'],['c8f5','Endeleza na umshambulie farasi.'],['e4g3','Farasi anaondoka.'],['f5g6','Mhifadhi askofu.'],['h2h4','Nyeupe anajaribu kupata nafasi.'],['h7h6','Acha h7 wazi ili askofu wako aweze kwenda huko ikihitajika.']])
]),
family('sicilian','Ulinzi wa Sisilia','b','Nyeusi anajibu e4 kwa c5 badala ya e5. Hivyo mpangilio unakuwa tofauti na wa nyeupe.',true,[
lesson('Kwa nini ...c5?','Tazama kwa nini nyeusi anacheza c5 badala ya e5.','Shambulia mraba d4 kwa kitunda kwenye c5 na umwache kitunda chako cha e mahali pake kwa sasa.',[
['e2e4','Nyeupe anachukua katikati.'],['c7c5','Nyeusi anashambulia mraba d4 kwa kitunda kwenye c5.'],['g1f3','Nyeupe anaandaa d4.'],['d7d6','Nyeusi anadhibiti e5 na kufungua njia ya askofu wa c8.']]),
lesson('Sisilia wazi','Tazama jinsi nyeusi anavyobadilisha kitunda chake kwenye c5 kwa kitunda cheupe kwenye d4.','Badilisha kitunda chako cha c kwa kitunda cheupe cha d. Leta farasi na maaskofu wako mchezoni.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['c7c5','Pinga d4.'],['g1f3','Nyeupe anaendeleza.'],['d7d6','Andaa maendeleo.'],['d2d4','Nyeupe anafungua katikati.'],['c5d4','Nyeusi anabadilisha kitunda chake cha c kwa kitunda cheupe cha d.'],['f3d4','Nyeupe anakula tena.'],['g8f6','Shambulia e4.'],['b1c3','Nyeupe analinda.'],['b8c6','Endeleza farasi mwingine.'],['f1e2','Nyeupe analeta askofu wake mchezoni.'],['e7e6','Nyeusi anaimarisha katikati.']]),
lesson('Najdorf: mpango wa kwanza','Jifunze kwa nini nyeusi anacheza a6 kwenye Najdorf.','Kwa a6 shambulia mraba b5. Baadaye cheza e5 au e6, kulingana na nyeupe anavyoendelea.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['c7c5','Nyeusi anadhibiti d4.'],['g1f3','Leta farasi mweupe mchezoni.'],['d7d6','Kitunda kwenye d6 kinadhibiti mraba e5.'],['d2d4','Nyeupe anafungua katikati.'],['c5d4','Nyeusi anabadilishana.'],['f3d4','Nyeupe anakula tena.'],['g8f6','Endeleza na ushambulie e4.'],['b1c3','Nyeupe analinda.'],['a7a6','Kitunda kwenye a6 kinashambulia b5. Baadaye nyeusi bado anaweza kuchagua kati ya e5 na e6.'],['f1e2','Nyeupe anachagua maendeleo ya kale.'],['e7e5','Nyeusi anampinga farasi kwenye d4.'],['d4b3','Nyeupe anamrudisha farasi.'],['f8e7','Endeleza kabla ya rokadi.']])
]),
family('ruy','Kihispania (Ruy Lopez)','w','Baada ya e4 na Nf3 nyeupe anacheza askofu hadi b5 badala ya c4.',false,[
lesson('Gundua Bb5','Endeleza askofu hadi b5 badala ya c4.','Kwa askofu kwenye b5 nyeupe anashambulia farasi anayelinda kitunda kwenye e5.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['e7e5','Nyeusi pia anaweka kitunda katikati.'],['g1f3','Shambulia e5.'],['b8c6','Nyeusi analinda.'],['f1b5','Shambulia mlinzi wa e5.'],['a7a6','Nyeusi anashambulia askofu kwenye b5.'],['b5a4','Dumisha shinikizo.']]),
lesson('Kihispania kilichofungwa','Fanya rokadi na uandae katikati.','Linda e4 kwa ngome yako kwenye e1. Kisha andaa hatua ya kitunda hadi d4 kwa c3.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['e7e5','Nyeusi pia anaweka kitunda katikati.'],['g1f3','Leta farasi mweupe mchezoni.'],['b8c6','Nyeusi analinda.'],['f1b5','Askofu anashambulia farasi mweusi kwenye c6.'],['a7a6','Nyeusi anashambulia askofu mweupe kwenye b5.'],['b5a4','Nyeupe anadumisha shinikizo.'],['g8f6','Nyeusi anashambulia e4.'],['e1g1','Rokadi.'],['f8e7','Nyeusi analeta askofu wake mchezoni.'],['f1e1','Linda e4.'],['b7b5','Nyeusi anapata nafasi.'],['a4b3','Mhifadhi askofu.'],['d7d6','Nyeusi anasaidia e5.'],['c2c3','Andaa d4.']])
]),
family('qg','Gambiti ya malkia','w','Jifunze jinsi nyeupe anavyoshambulia kitunda cheusi kwenye c4 kwa d5.',false,[
lesson('Changamoto ya kwanza','Cheza c4 kushambulia kitunda cheusi kwenye d5.','Nyeupe anataka kumvuta kitunda cheusi kutoka katikati.',[
['d2d4','Nyeupe anaweka kitunda katikati.'],['d7d5','Nyeusi anachukua katikati.'],['c2c4','Pinga d5.'],['e7e6','Nyeusi analinda d5.']]),
lesson('Gambiti ya malkia iliyokataliwa','Leta kete zako mchezoni na umshambulie kitunda cheusi kwenye d5.','Weka farasi wako kwenye c3 na askofu wako kwenye g5. Cheza e3 na uangalie nyeusi anaweza kushambulia nini.',[
['d2d4','Nyeupe anaweka kitunda katikati.'],['d7d5','Nyeusi anajibu.'],['c2c4','Pinga d5.'],['e7e6','Nyeusi anasaidia d5.'],['b1c3','Nyeupe anaongeza shinikizo kwenye d5.'],['g8f6','Nyeusi analeta farasi wake mchezoni.'],['c1g5','Askofu kwenye g5 anafunga farasi kwenye f6 mbele ya malkia mweusi.'],['f8e7','Askofu kwenye e7 anaingia kati ya farasi na malkia. Hivyo farasi anaweza kusogea tena bila kumwacha malkia wake wazi.'],['e2e3','Saidia d4 na ufungue njia ya askofu wa f1.'],['e8g8','Nyeusi anafanya rokadi.'],['g1f3','Leta farasi mweupe mchezoni.']])
]),
family('french','Ulinzi wa Kifaransa','b','Kwa e6 nyeusi anaandaa hatua ya kitunda hadi d5.',false,[
lesson('Mpango wa katikati','Andaa d5 kwa e6.','Mshambulie kitunda cheupe kwenye e4. Baadaye tafuta mraba mzuri kwa askofu kwenye c8.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['e7e6','Andaa ...d5.'],['d2d4','Nyeupe anachukua nafasi.'],['d7d5','Nyeusi anashambulia e4.']]),
lesson('Lahaja ya kusonga mbele','Jifunze shinikizo la kawaida la kujibu kwa ...c5.','Mshambulie kitunda cheupe kwenye d4 kwa c5 kabla ya kuanza kumshambulia mfalme.',[
['e2e4','Nyeupe anaweka kitunda katikati.'],['e7e6','Andaa ...d5.'],['d2d4','Nyeupe anajenga katikati.'],['d7d5','Nyeusi anashambulia e4.'],['e4e5','Nyeupe anasukuma kitunda chake mbele na kuchukua nafasi zaidi katikati.'],['c7c5','Nyeusi anashambulia kitunda cheupe kwenye d4.'],['c2c3','Nyeupe anasaidia d4.'],['b8c6','Farasi mweusi anashambulia d4.'],['g1f3','Nyeupe anaendeleza.'],['d8b6','Malkia mweusi anashambulia vitunda vyeupe kwenye b2 na d4.']])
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

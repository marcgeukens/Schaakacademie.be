// Automatisch gebouwd met vertaling/build.mjs. Pas het Nederlandse bestand of nl-sw.json aan.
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
 {id:'bord',title:'Ubao na kete',icon:'♟',intro:'Ubao wa sataranji una miraba 64. Nyeupe huanza kila mara. Herufi a hadi h na namba 1 hadi 8 zinakuonyesha kila kete iko wapi. Mraba wa chini kulia ni wa rangi nyepesi.',rule:'Mraba una herufi na namba. Malkia mweupe huanza kwenye mraba mweupe, malkia mweusi kwenye mraba mweusi.',items:[
 tap(START,'Bofya au gusa mfalme mweupe kwenye e1.','e1','Mfalme mweupe yuko mstari wa chini, kando ya malkia.','Mfalme mweupe huanza kwenye e1.'),
 tap(START,'Bofya au gusa malkia mweupe.','d1','Tafuta malkia kando ya mfalme, kwenye mraba mweupe.','Malkia mweupe huanza kwenye d1, mraba mweupe. Malkia mweusi huanza kwenye d8, mraba mweusi.'),
 quiz('Rangi gani huanza kucheza?',['Nyeupe','Nyeusi','Mchezaji mdogo zaidi'],0,'Kumbuka kanuni kuhusu nani anaanza.','Nyeupe huanza kila mara. Kisha nyeupe na nyeusi hucheza kwa zamu.') ]},
 {id:'toren',title:'Ngome',icon:'♜',intro:'Ngome husogea moja kwa moja mbele, nyuma, kushoto au kulia. Anaweza kwenda mbali atakavyo, mradi hakuna kete njiani.',rule:'Ngome huenda moja kwa moja, kamwe si kwa mshazari.',items:[
 move(mini({d4:'R'}),'Peleka ngome nyeupe kutoka d4 hadi d7.','d4d7','Baki kwenye miraba yenye herufi d.','Ngome inasogea miraba mitatu moja kwa moja juu.'),
 move(mini({b3:'R'}),'Peleka ngome hadi g3.','b3g3','Nenda kulia kwenye mstari huohuo.','Ngome inaweza kusogea pembeni mradi njia iko wazi.'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'Kula kitunda cheusi kwa ngome yako.','d4g4','Juu ya ngome kuna kitunda cheupe kiliyeziba njia. Tazama kulia.','Ngome inakula kitunda cheusi kwenye g4. Hawezi kuruka juu ya kitunda cheupe.') ]},
 {id:'loper',title:'Askofu',icon:'♝',intro:'Askofu husogea kwa mshazari. Mstari huo wa pembeni kwa pembeni unaitwa mshazari. Askofu anaweza kwenda mbali atakavyo, mradi njia iko wazi.',rule:'Askofu hubaki kila mara kwenye miraba ya rangi ileile.',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'Peleka askofu hadi f6.','d4f6','Nenda miraba miwili kwa mshazari juu kulia.','Askofu anasogea kwenye mshazari ulionyooka kutoka d4 hadi f6.'),
 move(mini({b2:'B',h8:'',g8:'k'}),'Peleka askofu hadi e5.','b2e5','Fuata mstari c3, d4 na e5.','Askofu anabaki kwenye rangi ileile.'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'Kula kitunda cheusi kwa askofu.','c3e5','Tazama kwa mshazari kutoka kwa askofu wako. Njia hadi kwa kitunda cheusi iko wazi?','Askofu anakula kitunda kwenye e5. Hawezi kuruka juu ya kitunda cheupe kwenye b4.') ]},
 {id:'dame',title:'Malkia',icon:'♛',intro:'Malkia anaweza kusogea kama ngome na pia kama askofu: moja kwa moja au kwa mshazari. Anaweza kwenda mbali atakavyo, lakini hawezi kuruka juu ya kete nyingine.',rule:'Moja kwa moja au kwa mshazari; njia lazima iwe wazi.',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'Hamisha malkia hadi f6.','c3f6','Malkia anaweza kwenda kwa mshazari kama askofu.','Malkia anasogea miraba mitatu kwa mshazari.'),
 move(mini({d3:'Q'}),'Hamisha malkia hadi d7.','d3d7','Malkia anaweza kwenda moja kwa moja kama ngome.','Malkia anaweza pia kusogea moja kwa moja juu.'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'Kula farasi mweusi.','c4f4','Tazama kulia kwenye mstari huohuo.','Malkia anakula farasi kwenye f4 bila kuruka juu ya kete.') ]},
 {id:'paard',title:'Farasi',icon:'♞',intro:'Farasi huruka kwa umbo la L: miraba miwili moja kwa moja kisha mmoja pembeni. Ni kete pekee inayoweza kuruka juu ya kete nyingine.',rule:'Miraba miwili moja kwa moja, mmoja pembeni. Farasi huishia kila mara kwenye mraba wa rangi nyingine.',items:[
 move(mini({d4:'N'}),'Ruka kutoka d4 hadi f5.','d4f5','Miwili kulia na mmoja juu.','Huo ni mruko wa L: miraba miwili kuongeza mmoja.'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'Ruka na farasi mweupe hadi f3.','g1f3','Miwili juu na mmoja kushoto.','Farasi anaweza kuruka juu ya vitunda.'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'Kula ngome nyeusi kwa farasi wako.','d4f5','Hesabu miraba miwili kulia na mmoja juu.','Farasi anakula ngome nyeusi kwenye f5. Anaweza kuruka juu ya kete nyingine.') ]},
 {id:'koning',title:'Mfalme',icon:'♚',intro:'Mfalme husogea mraba mmoja, moja kwa moja au kwa mshazari. Hawezi kamwe kwenda kwenye mraba anaposhambuliwa. Ndiyo maana wafalme wawili hawawezi kusimama kando kwa kando.',rule:'Mraba mmoja kwa hatua, kwenye mraba salama tu.',items:[
 move(P({e3:'K',h8:'k'}),'Sogeza mfalme hadi e4.','e3e4','Mraba mmoja moja kwa moja juu.','e4 uko wazi na haushambuliwi.'),
 move(P({e3:'K',h8:'k',f5:'r'}),'Sogeza mfalme hadi d4.','e3d4','Ngome nyeusi inashambulia miraba ya safu ya f. Tazama mraba mwingine.','Kwenye d4 mfalme yuko salama. Ngome nyeusi inashambulia f3 na f4.'),
 quiz('Je, wafalme wawili wanaweza kusimama kando kwa kando?',['Ndiyo','Hapana'],1,'Mfalme hushambulia miraba yote inayomzunguka.','Hapana: kila mfalme angekuwa anashambulia mfalme mwingine.') ]},
 {id:'pion',title:'Kitunda',icon:'♟',intro:'Kitunda cheupe husogea kuelekea mstari wa 8, mweusi kuelekea mstari wa 1. Kitunda husogea mraba mmoja mtupu mbele. Kwenye hatua yake ya kwanza anaweza kwenda miraba miwili, ikiwa yote ni mitupu. Kitunda hula mraba mmoja mbele kwa mshazari.',rule:'Kusogea moja kwa moja mbele, kula mbele kwa mshazari. Kamwe si nyuma.',items:[
 move(mini({e2:'P'}),'Sogeza kitunda cheupe miraba miwili mbele.','e2e4','Kitunda cheupe bado yuko kwenye mraba wake wa kwanza. Hatua yake ya kwanza inaweza kuwa ya miraba miwili.','e2-e4 inaruhusiwa kwa sababu e3 na e4 ni mitupu.'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'Kula farasi mweusi kwa kitunda.','d4e5','Kitunda hula kwa mshazari, si moja kwa moja mbele.','Kitunda kinakula kwenye e5. Kitunda cheusi kwenye d5 kinaziba njia ya mbele.'),
 move(mini({d7:'p'},'b'),'Sogeza kitunda cheusi miraba miwili mbele.','d7d5','Kitunda cheusi husogea kuelekea mstari wa 1.','Kitunda cheusi kinaweza kwenda kutoka d7 hadi d5 kwenye hatua yake ya kwanza, kwa sababu d6 na d5 ni mitupu.') ]},
 {id:'materiaal',title:'Kula na thamani ya kete',icon:'♜',intro:'Kula kete maana yake unaweka kete yako kwenye mraba wa kete ya mpinzani na kuiondoa kete hiyo. Ili kulinganisha kete tunatumia pointi: kitunda 1, farasi 3, askofu 3, ngome 5 na malkia 9. Huruhusiwi kamwe kula mfalme wa mpinzani wako.',rule:'Angalia kwanza kama kete yako itakuwa salama baada ya kula.',items:[
 move(mini({b3:'R',b6:'n'}),'Kula farasi mweusi kwa ngome yako.','b3b6','Ngome inasogea moja kwa moja juu.','Unashinda farasi wa pointi 3. Nyeusi hawezi kula ngome yako mara moja.'),
 quiz('Kete ipi ina thamani kubwa zaidi?',['Farasi','Ngome','Kitunda'],1,'Kumbuka pointi za kila kete.','Ngome ina pointi 5, farasi 3 na kitunda 1.'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'Kula kete yenye pointi nyingi zaidi, bila malkia wako kuliwa mara moja.',['d4g4'],'Linganisha pointi za ngome nyeusi na kitunda cheusi.','Malkia wako anakula ngome kwenye g4 na hawezi kuliwa mara moja. Unashinda pointi 5.') ]},
 {id:'dreiging',title:'Kushambuliwa na kulindwa',icon:'♝',intro:'Kete inashambuliwa ikiwa kete ya mpinzani wako inaweza kuila. Kete inalindwa ikiwa kete yako nyingine inaweza kula tena pale. Kabla ya kila hatua, tazama kete zipi ziko hatarini.',rule:'Mpinzani wangu anaweza kula kete yangu ipi?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'Ni kete nyeusi ipi inashambuliwa na ngome nyeupe?','d7','Tazama moja kwa moja juu kutoka kwa ngome nyeupe.','Ngome nyeupe inashambulia farasi mweusi kwenye d7.'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'Ni kete nyeupe ipi inashambuliwa na ngome nyeusi?','d2','Tazama moja kwa moja chini kutoka kwa ngome nyeusi.','Farasi kwenye d2 anashambuliwa.'),
 quiz('Nyeupe anataka kula ngome nyeusi kwenye e5 kwa kitunda. Ni kete nyeusi ipi inaweza kula tena?',['Askofu mweusi','Hakuna kete','Mfalme mweusi'],0,'Tazama ni kete nyeusi ipi inaweza kwenda e5 kwa mshazari.','Askofu mweusi anamlinda kitunda kwenye e5. Nyeupe akila kitunda hicho, askofu anaweza kula ngome.',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'Kushinda kete kwa usalama',icon:'♜',intro:'Wakati mwingine unaweza kula kete ya mpinzani bila kupoteza yako. Angalia kila mara kama kete yako iko salama baada ya kula.',rule:'Unaweza kula kete bila mpinzani kula tena mara moja?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'Kula farasi mweusi bila kupoteza ngome yako.','d4d6','Farasi kwenye d6 halindwi. Kitunda kwenye g4 kinalindwa: kitunda kwenye h5 kinaweza kula tena pale.','Ngome yako inakula farasi kwa usalama kwenye d6. Ukila g4 badala yake, kitunda kwenye h5 kinaweza kula tena.'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'Kula ngome nyeusi bila kupoteza askofu wako.','c3f6','Tazama kwa mshazari juu kutoka kwa askofu wako.','Unashinda ngome wa pointi 5 na askofu wako anabaki salama.'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'Kwa farasi wako, kula kete yenye pointi nyingi zaidi. Hakikisha farasi wako anabaki salama.','c4e5','Linganisha pointi za kete nyeusi ambazo farasi wako anaweza kula.','Unashinda malkia mweusi wa pointi 9 bila kupoteza farasi wako.') ]},
 {id:'verdedigen',title:'Okoa kete yako iliyo hatarini',icon:'♞',intro:'Ikiwa mpinzani anaweza kula kete yako, mara nyingi unaweza kuiokoa. Hamisha kete hadi mraba salama, kula mshambuliaji au weka kitu kati ya kete hizo mbili.',rule:'Tazama kete ipi iko hatarini na kama itakuwa salama baada ya hatua yako.',items:[
 move(mini({d4:'N',d7:'r'}),'Ngome nyeusi inashambulia farasi wako. Weka farasi wako kwenye mraba salama.',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'Farasi wako anaweza kuruka kutoka safu ya d.','Farasi wako hayuko tena kwenye safu ya d. Ngome nyeusi haiwezi kumla tena.'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'Ngome nyeusi inashambulia askofu wako. Weka askofu wako kwenye mraba salama.',['b2a3','b2c1','b2c3','b2d4','b2e5'],'Ondoka safu ya b kwa mshazari na uangalie kama askofu wako haingii kwenye mraba mwingine unaoshambuliwa.','Askofu wako yuko salama. Hakuna kete nyeusi inayoweza kumla mara moja.'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'Kitunda cheusi kwenye f5 kinashambulia ngome yako. Kula kete nyeusi kwa ngome yako ili ngome yako iwe salama.','e4e7','Ngome inaweza kwenda juu hadi kwa farasi.','Ngome yako inakula farasi kwenye e7. Kitunda cheusi hakiwezi kula ngome yako pale.') ]},
 {id:'schaak',title:'Kutambua na kuondoa shaha',icon:'♚',intro:'Uko kwenye shaha ikiwa mfalme wako anashambuliwa. Lazima uondoe shaha mara moja. Unaweza kuhamisha mfalme wako, kula mshambuliaji au kuweka kete kati ya mshambuliaji na mfalme wako.',rule:'Uko kwenye shaha? Hakikisha mfalme wako yuko salama baada ya hatua yako.',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'Ni kete nyeusi ipi inayotoa shaha?','e7','Fuata mstari ulionyooka kutoka kwa mfalme wako.','Ngome kwenye e7 inashambulia mfalme kwenye e1.'),
 move(P({e1:'K',e7:'r',h8:'k'}),'Peleka mfalme wako kwenye mraba salama.',['e1d1','e1d2','e1f1','e1f2'],'Sogeza mfalme kushoto au kulia.','Mfalme wako hayuko tena kwenye mstari wa ngome nyeusi na yuko salama.'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'Tumia askofu wako kuondoa shaha. Mweke kwenye e5.','c3e5','Askofu anaweza kusimama kati ya ngome nyeusi na mfalme wako.','Askofu yuko kati ya ngome nyeusi na mfalme mweupe. Mfalme hayuko tena kwenye shaha.') ]},
 {id:'mat',title:'Shahamati yako ya kwanza',icon:'♛',intro:'Shahamati maana yake mfalme yuko kwenye shaha na hakuna hatua halali inayoweza kuiondoa. Mchezo umeisha. Kwenye pati mfalme hayuko kwenye shaha, lakini mchezaji hana hatua yoyote halali. Hiyo ni sare.',rule:'Shahamati: mfalme hawezi kukimbia, mshambuliaji hawezi kuliwa na shambulio haliwezi kuzuiwa.',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'Toa mati kwa malkia kwenye g7.','g6g7','Mfalme mweupe anamlinda malkia kwenye g7. Je, mfalme mweusi bado ana pa kwenda?','Shahamati! Mfalme mweusi hawezi kwenda h7 wala g8 na hawezi kula malkia, kwa sababu mfalme mweupe anamlinda.'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'Toa mati kwa ngome kwenye a8.','a1a8','Mfalme mweusi amekwama nyuma ya vitunda vyake. Weka ngome yako kwenye mstari wa juu kabisa.','Ngome yako inatoa shaha kwenye mstari wa 8. Mfalme hawezi kukimbia: g8 unashambuliwa na kwenye g7 na h7 kuna vitunda vyake. Hii inaitwa mati ya mstari wa nyuma.'), 
 quiz('Ni shahamati lini?',['Mfalme yuko kwenye shaha na hakuna hatua inayoweza kuiondoa','Mchezaji hana hatua lakini hayuko kwenye shaha','Mfalme yuko kwenye shaha lakini bado anaweza kukimbia'],0,'Kwenye mati mfalme yuko kwenye shaha kweli.','Kwenye shahamati mfalme yuko kwenye shaha na huwezi kuitatua. Kama huna hatua lakini hauko kwenye shaha, ni pati.') ]},
 {id:'beginstelling',title:'Mchezo wako wa kwanza',icon:'♞',intro:'Anza mchezo wako kwa kusogeza kitunda kuelekea katikati ya ubao. Leta farasi na maaskofu wako mchezoni na uhakikishe mfalme wako yuko salama. Bado huhitaji kukariri hatua za ufunguzi.',rule:'Kabla ya kila hatua, angalia kama mfalme wako au kete yako yoyote iko hatarini.',items:[
 move(START,'Sogeza kimoja cha vitunda viwili vyeupe vya katikati miraba miwili mbele.',['e2e4','d2d4'],'Tazama vitunda vyeupe kwenye d2 na e2.','Kitunda chako kinasaidia kudhibiti katikati ya ubao na kutoa nafasi kwa kete zako nyingine.'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Weka farasi mweupe aliye kando ya mfalme wako kwenye f3.','g1f3','Farasi anaruka juu ya vitunda vyake.','Farasi wako yuko mchezoni na anashambulia kitunda cheusi kwenye e5.'),
 quiz('Tabia nzuri kabla ya kila hatua ni ipi?',['Kumtoa malkia nje haraka iwezekanavyo','Kuangalia kama mfalme wangu au kete zangu nyingine zinashambuliwa','Kuangalia hatua yako inayofuata tu'],1,'Mpinzani wako anaweza kufanya nini baada ya hatua yako?','Ukiangalia mpinzani wako anaweza kula nini, unaepuka makosa mengi.') ]},
 {id:'bijzonder',title:'Sheria maalumu',icon:'♔',intro:'Kuna hatua tatu za pekee. Rokadi: mfalme wako anasogea miraba miwili kuelekea ngome yake na ngome hiyo inakuja upande wake wa pili. Wasiwe wamewahi kusogezwa na kusiwe na kitu kati yao. Mfalme wako asiwe kwenye shaha, asipite mraba unaoshambuliwa wala asiishie kwenye mraba unaoshambuliwa. Kupandishwa cheo: kitunda akifika mstari wa mwisho anageuka malkia, ngome, askofu au farasi. En passant: ikiwa kitunda wa mpinzani anasogea miraba miwili kwenye hatua yake ya kwanza na kuishia kando ya kitunda chako, unaweza kumla mara moja kwa mshazari kana kwamba alisogea mraba mmoja tu.',rule:'Rokadi, kupandishwa cheo na en passant zina sheria zake.',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'Fanya rokadi fupi: sogeza mfalme mweupe miraba miwili kulia.','e1g1','Bofya e1, kisha g1. Ngome inaenda f1 mwenyewe.','Mfalme anaishia salama kwenye g1 na ngome inafika f1. Njia ilikuwa wazi na mfalme hakupita mraba unaoshambuliwa.'),
 move(P({a1:'K',e7:'P',h8:'k'}),'Weka kitunda cheupe kwenye mstari wa mwisho na umgeuze kuwa malkia.','e7e8q','Weka kitunda kwenye e8. Katika zoezi hili anageuka malkia mwenyewe.','Kitunda kinafika mstari wa mwisho na kuwa malkia. Katika mchezo wa kweli unaweza pia kuchagua ngome, askofu au farasi.'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','Nyeusi amesogeza kitunda chake miraba miwili sasa hivi, kutoka d7 hadi d5. Mle kitunda hicho en passant kwa kitunda chako cheupe.','e5d6','Hamisha kitunda chako cheupe kwa mshazari hadi mraba mtupu d6, kana kwamba kitunda cheusi kilisogea mraba mmoja tu.','Kitunda cheusi kwenye d5 kinaliwa. En passant inaruhusiwa tu kwenye hatua yako inayofuata mara baada ya mruko wa miraba miwili.') ]},
 {id:'vork',title:'Shambulio la kwanza la mara mbili',icon:'♞',intro:'Kwa shambulio la mara mbili unashambulia kete mbili kwa hatua moja. Farasi ni hodari sana kwa hilo. Ikiwa kete moja ni mfalme, mpinzani lazima aondoe shaha kwanza.',rule:'Shambulia kete mbili kwa hatua moja salama.',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'Weka farasi kwenye d6 na umshambulie mfalme mweusi na ngome.','e4d6','Tazama ni kete gani mbili nyeusi farasi wako anashambulia kutoka d6.','Farasi wako anashambulia mfalme kwenye f7 na ngome kwenye e8. Nyeusi lazima aondoe shaha kwanza.'), 
 quiz('Kwa nini shambulio la mara mbili ni zuri?',['Mara nyingi mpinzani anaweza kuokoa kimoja tu','Unaweza kula kete mbili kwa pamoja','Unaweza kula mfalme'],0,'Kila mchezaji ana hatua moja tu.','Mara nyingi mpinzani anaweza kuokoa kete moja tu. Hivyo wakati mwingine unaweza kula nyingine.'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'Weka farasi wako ili ashambulie mfalme mweusi na ngome kwa pamoja.','b5c7','Kutoka c7 farasi anaweza kufika a8 na pia e8.','Farasi wako kwenye c7 anatoa shaha kwa mfalme mweusi na pia anashambulia ngome. Shambulio kama hili la farasi linaitwa uma wa farasi.') ]}
];
/* Lessen voor het hof: echte wapens voor wie al kan schaken. Alle stellingen zijn met Stockfish nagekeken. */
export const proLessons=[
 {id:'aftrek',pro:true,title:'Shambulio la kufunua',icon:'♝',intro:'Wakati mwingine si kete unayosogeza inayofanya kazi kubwa, bali kete iliyo nyuma yake. Unafungua mstari na hivyo unashambulia vitu viwili kwa pamoja. Kete ya mbele ikitoa pia shaha, mpinzani hana muda wa kumwokoa malkia wake.',rule:'Tafuta kete iliyo mbele ya ngome, askofu au malkia wako. Inaweza kuondoka kwa shaha?',items:[
 move('6k1/5ppp/3q4/8/8/3B4/5PPP/3R2K1 w - - 0 1','Shinda malkia kwa shambulio la kufunua.',['d3h7'],'Askofu wako yuko mbele ya ngome yako. Ni hatua ipi ya askofu inayotoa shaha?','Askofu anajitoa kwa shaha kwenye h7. Mfalme lazima afanye kitu, na wakati huo ngome yako inakula malkia kwenye d6.'),
 move('rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Mtoe malkia wako! Mpangilio huu ulichezwa kweli: Réti dhidi ya Tartakower, Vienna 1910.',['d3d8'],'Mvute mfalme hadi d8. Kisha tazama askofu wako na ngome yako wanaweza kufanya nini pamoja.','Mfalme lazima ale. Kisha askofu anaondoka kwa shaha mbili, na shahamati inafuata kwa hatua mbili.'),
 quiz('Kwa nini shaha mbili ina nguvu sana?',['Unaruhusiwa kucheza hatua mbili','Ni hatua ya mfalme tu inayosaidia','Kila mara unashinda malkia'],1,'Je, unaweza kula au kuzuia washambuliaji wawili kwa pamoja?','Kula au kuweka kitu katikati hufaa dhidi ya mshambuliaji mmoja tu. Wakiwa wawili kwa pamoja, mfalme mwenyewe lazima aondoke.')]},
 {id:'spies',pro:true,title:'Mshikaki',icon:'♜',intro:'Kwenye mshikaki unashambulia kete muhimu, na kete nyingine iko nyuma yake kwenye mstari huohuo. Kete ya mbele lazima iondoke, kisha unakula ya nyuma. Ni kama kifungo kilichogeuzwa.',rule:'Mfalme yuko kwenye mstari mmoja na kete nyingine? Basi toa shaha kwenye mstari huo.',items:[
 move('4q3/8/8/4k3/8/8/6K1/R7 w - - 0 1','Toa shaha na hivyo ushinde malkia.',['a1e1'],'Mfalme na malkia wote wako kwenye safu ya e.','Mfalme lazima aondoke kwenye mstari, na ngome yako inakula malkia kwenye e8.'),
 move('6r1/8/8/3k4/8/8/5PPK/1B6 w - - 0 1','Shinda ngome kwa askofu wako.',['b1a2'],'Chora mshazari kupitia mfalme hadi ngome. Unaanzia wapi?','Kutoka a2 askofu wako anatoa shaha. Mfalme akiondoka, ngome kwenye g8 ni wako.'),
 quiz('Tofauti kati ya kifungo na mshikaki ni ipi?',['Kwenye mshikaki kete muhimu zaidi iko mbele','Mshikaki unawezekana kwa farasi tu','Hakuna tofauti'],0,'Tazama nani yuko mbele.','Kwenye kifungo kete isiyo muhimu iko mbele na haiwezi kuondoka. Kwenye mshikaki kete muhimu zaidi iko mbele na lazima iondoke.')]},
 {id:'lokken',pro:true,title:'Kuvuta na kuondoa',icon:'♛',intro:'Wakati mwingine unatoa kete ili kuvuta kete ya adui hadi mraba mbaya, au kuiondoa kwenye kazi muhimu. Kuitoa kunagharimu pointi, lakini kinachofuata kina thamani kubwa zaidi.',rule:'Jiulize: nataka mfalme au malkia wake awe kwenye mraba upi?',items:[
 move('5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Toa mati kwa hatua mbili. Unathubutu?',['c4g8'],'Mfalme yuko kwenye kona. Ni g8 tu iliyo wazi. Ziba mraba huo!','Ngome lazima ale malkia kwenye g8. Kisha mfalme amebanwa na farasi wako anatoa mati kwenye f7. Hii inaitwa mati ya kubanwa.'),
 move('5qk1/5pp1/8/8/8/Q7/5PP1/6KR w - - 0 1','Shinda malkia kwa kutoa ngome.',['h1h8'],'Mfalme anamlinda malkia wake. Mvute aondoke.','Mfalme lazima ale kwenye h8 na kumwacha malkia wake peke yake. Unamla kwenye f8, pamoja na shaha.'),
 quiz('Unatoa kete. Ni lini hiyo ni sadaka nzuri?',['Ikionekana nzuri','Mpinzani wako asipokuwa makini','Ukiwa umeshaona kinachofuata'],2,'Kutoa kete si kamari.','Hesabu kwanza nini kitatokea sadaka ikikubaliwa, na pia ikikataliwa.')]},
 {id:'bewaker',pro:true,title:'Kumwondoa mlinzi',icon:'♞',intro:'Kete iliyolindwa vizuri inaonekana salama. Lakini nani anailinda? Mle mlinzi huyo au mfukuze, na kete iliyo nyuma inabaki peke yake ghafla.',rule:'Kwa kila kete iliyolindwa jiulize: mlinzi ni nani, na naweza kumla?',items:[
 move('r4rk1/ppp2ppp/2n5/1B6/3b4/5N2/PP3PPP/1R3RK1 w - - 0 1','Shinda kete kwa kumla mlinzi kwanza.',['b5c6'],'Farasi wako anataka kula kwenye d4. Nani analinda mraba huo?','Farasi kwenye c6 alikuwa mlinzi pekee. Nyeusi hawezi kula tena na pia kumwokoa askofu wake.'),
 move('r2q1rk1/ppp2ppp/5n2/3N4/7Q/3B4/PPP2PPP/6K1 w - - 0 1','Toa mati kwa hatua mbili: nani analinda h7?',['d5f6'],'Malkia wako na askofu wako wote wanatazama h7. Farasi mmoja anawazuia.','Unamla mlinzi kwenye f6. Nyeusi akila tena kwa chochote, malkia wako anatoa mati kwenye h7.'),
 quiz('Kete inashambuliwa mara moja na inalindwa mara moja. Utaishindaje?',['Kula mara moja','Ongeza mshambuliaji, au ondoa mlinzi','Subiri iondoke'],1,'Hesabu washambuliaji na walinzi.','Unashinda kete tu ikiwa washambuliaji ni wengi kuliko walinzi.')]},
 {id:'tussen',pro:true,title:'Hatua ya katikati',icon:'♞',intro:'Mpinzani wako anakula kitu na anatarajia ule tena mara moja. Lakini ni lazima? Wakati mwingine una hatua yenye nguvu zaidi kwanza: shaha, mati au kitisho kikubwa zaidi. Baadaye ndipo unakula.',rule:'Kabla ya kula tena: je, kuna shaha kwanza?',items:[
 move('rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1','Nyeusi amekula malkia wako sasa hivi. Usile tena, toa mati kwa hatua mbili!',['c4f7'],'Kete tatu ndogo ziko tayari kumzunguka mfalme. Anza na shaha kwenye f7.','Mfalme anaweza kwenda e7 tu, kisha farasi anatoa mati kwenye d5. Hii ni mati maarufu ya Légal.'),
 move('r4rk1/pp2bppp/8/3N4/8/8/PPP2PPP/R2qR1K1 w - - 0 1','Malkia wamebadilishwa sasa hivi na unaweza kula tena. Lakini kuna jambo bora kwanza.',['d5e7'],'Ni kete ipi inaweza kula na pia kutoa shaha?','Kwanza farasi wako anakula askofu kwenye e7 pamoja na shaha. Kisha kwa utulivu unakula malkia kwenye d1. Umeshinda kete moja!'),
 quiz('Kwa nini hatua ya katikati kawaida hufaa kwa shaha?',['Mpinzani wako lazima ajibu shaha','Shaha ina pointi za ziada','Vinginevyo hatua hairuhusiwi'],0,'Mpinzani wako lazima afanye nini akiwa kwenye shaha?','Kwenye shaha mpinzani hana muda wa kutimiza kitisho chake. Hivyo hupotezi kitu.')]},
 {id:'rij',pro:true,title:'Mstari dhaifu wa nyuma',icon:'♜',intro:'Baada ya rokadi mfalme mara nyingi yuko nyuma ya vitunda vitatu. Salama, lakini pia amefungiwa! Ngome au malkia akifika mstari wa nyuma, ni mati. Kwa hiyo swali ni: nani analinda mstari huo?',rule:'Tengeneza kwa wakati dirisha dogo kwa mfalme wako, kwa mfano kwa kitunda cha h.',items:[
 move('r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1 w - - 0 1','Toa mati kwa hatua mbili, kwa kumtoa malkia.',['b2b8'],'Nani analinda b8? Na nani pia anatazama kutoka b1?','Ngome lazima ale kwenye b8, na ngome yako inakula tena kwa mati.'),
 move('3q2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1','Mati kwa hatua mbili tena. Unathubutu tena?',['e2e8'],'Malkia mweusi lazima alinde mstari wa nyuma peke yake.','Malkia wako anajitoa kwenye e8. Baada ya kula anakuja ngome yako, na mfalme hana dirisha.'),
 quiz('Unazuiaje mati kwenye mstari wa nyuma?',['Kwa kumpeleka mfalme wako katikati','Kwa kubadilishana ngome zote, kwa gharama yoyote','Kwa kusogeza kitunda kiliye mbele ya mfalme mraba mmoja'],2,'Mfalme anahitaji njia ya kutoka.','Dirisha kama hilo linagharimu hatua moja na baadaye huokoa mchezo mzima. Lifanye usipokuwa na jambo la haraka.')]},
 {id:'aanval',pro:true,title:'Kumshambulia mfalme',icon:'♝',intro:'Shambulio bora halifanywi kwa kete moja, bali kwa tatu au nne. Kwanza zilete karibu na mfalme. Kisha ndipo uvunje ukuta wa vitunda, wakati mwingine kwa kutoa kete.',rule:'Hesabu washambuliaji na walinzi karibu na mfalme. Una wengi zaidi? Basi thubutu.',items:[
 move('rnbq1rk1/pp1n1ppp/4p3/2ppP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1','Zawadi ya Kigiriki: mtoe askofu wako.',['d3h7'],'Farasi wako baadaye anaweza kwenda g5 na malkia wako hadi h5. Utamvutaje mfalme nje?','Baada ya kula kwenye h7 inafuata shaha ya farasi kwenye g5. Kisha malkia wako anajiunga na mfalme hana ukuta tena.'),
 move('rnbq1rk1/pp1n1pp1/4p3/2ppP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 0 1','Mfalme alirudi g8. Mlete malkia wako!',['d1h5','d1d3'],'Kutoka mraba upi malkia wako anatishia mati kwenye h7?','Sasa kuna kitisho cha mati kwenye h7, na nyeusi lazima atoe kete nyingi kukizuia.'),
 quiz('Zawadi ya Kigiriki ina nguvu lini kwa kawaida?',['Kila mara mfalme akishafanya rokadi','Ikiwa farasi wangu na malkia wangu wanaweza kujiunga haraka','Nikiwa nyuma'],1,'Askofu peke yake hatoi mati.','Bila msaada umetoa tu askofu bure. Kwa hiyo hesabu kwanza: farasi hadi g5, malkia hadi h5, kisha nini?')]},
 {id:'eind',pro:true,title:'Mwisho wa mchezo: mfalme na kitunda',icon:'♚',intro:'Kete zikiwa zimekwisha karibu zote, mfalme anakuwa mpiganaji. Mweke mbele ya kitunda chako na uhakikishe amesimama moja kwa moja mbele ya mfalme mwingine, kukiwa na mraba mmoja kati yao. Ikiwa ni zamu ya mpinzani, lazima apishe. Hiyo inaitwa mkabala.',rule:'Mfalme kwanza, kitunda nyuma yake.',items:[
 move('8/8/8/4k3/8/8/3KP3/8 w - - 0 1','Ni hatua moja tu inayoshinda. Ipi?',['d2e3'],'Msimamishe mfalme wako moja kwa moja mbele ya mfalme mweusi.','Kwenye e3 una mkabala. Nyeusi lazima apishe, na mfalme wako anasonga mbele.'),
 move('6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1','Watatu dhidi ya watatu, na hakuna mfalme anayeweza kusaidia tena. Penya!',['b5b6'],'Kwanza mtoe kitunda wa katikati.','Nyeusi akila kwa kitunda yeyote, njia moja inafunguka. Kitunda chako kimoja kinakuwa malkia.'),
 quiz('Ngome yako inapaswa kuwa wapi mwisho wa mchezo ukiwa na kitunda huru?',['Nyuma ya kitunda huru','Mbele ya kitunda huru','Kando ya mfalme'],0,'Kitunda akisonga mbele, ngome inapata nafasi zaidi. Kutoka upande gani?','Akiwa nyuma ya kitunda, ngome yako inamsukuma mbele na anapata nafasi zaidi kila mara. Akiwa mbele, anamziba.')]}
];
lessons.push(...proLessons);
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','Blub! Sakafu nzuri ya vigae. Chombo changu kitatua wapi?','Kila mraba una jina, Blub: herufi na namba. Anayezijua hupata kila mara mahali pa kutua.'],
 toren:['bliep','Bip. Swali: je, ngome inaweza kukata kona?','Hapana, Bipu. Ngome huenda kama treni: moja kwa moja au pembeni. Kupinda kona kunahitaji hatua mpya.'],
 loper:['vonk','GRRR! Kwa nini askofu haruhusiwi kwenda MOJA KWA MOJA?','Kwa sababu mshazari ndiyo nguvu yake, Cheche. Na unajua kinachochekesha? Maisha yake yote hafiki kamwe kwenye rangi nyingine.'],
 dame:['kosma','Tunadhani malkia anaruhusiwa kila kitu. Yeye ni wa kifalme.','Karibu kila kitu, Mtukufu. Moja kwa moja na kwa mshazari, mbali atakavyo. Lakini hawezi kuruka.'],
 paard:['kwak','Kwaaak! Hatimaye kete inayoweza kuruka! Inaruka mbali kiasi gani?','Kila mara umbali uleule, Kwaku: miraba miwili moja kwa moja na mmoja pembeni. Unaiona herufi L?'],
 koning:['piep','Kwa nini mfalme husogea hatua moja tu? Naye anaogopa kidogo?','Ni mwangalifu tu, Chichi. Akinaswa, mchezo umeisha. Ndiyo maana anaangalia anapokanyaga.'],
 pion:['blub','Mdogo hivyo! Je, kitunda kinafanya chochote, blub?','Kitunda mdogo, ndoto kubwa, Blub. Akifika ng’ambo, anaweza kuwa malkia.'],
 materiaal:['bliep','Hesabu: vitunda vitatu ni vizuri kuliko ngome moja. Sahihi?','Hesabu pointi, Bipu: vitunda vitatu ni pointi 3, ngome ni 5. Si wewe ni hodari wa hesabu?'],
 dreiging:['piep','Nitajuaje kama kuna kitu cha kutisha kinakuja?','Swali zuri, Chichi. Baada ya kila hatua ya mwingine, tazama: anaweza kula kete yangu ipi sasa?'],
 veilig:['vonk','Mimi nakula KILA MARA! KILA KITU! Si ni akili?','Kama tu hakuna atakayekula tena, Cheche. Tazama kwanza, kisha uume.'],
 verdedigen:['piep','Wakimshambulia farasi wangu, napenda kukimbia. Inaruhusiwa?','Bila shaka, Chichi. Kukimbia ni sawa. Lakini unaweza pia kula mshambuliaji, au kuweka kitu katikati.'],
 schaak:['oehoe','Swali la kale, mwenzangu: mtu anaweza kuepuka shaha kwa njia ngapi?','Tatu, profesa: kukimbia, kula au kuweka kitu katikati. Hakuna nyingine.'],
 mat:['kosma','Tunamtaka mfalme wa mwenzetu. Tunaweza kumla?','Hakuna haja, Mtukufu. Akikosa pa kwenda, tayari umeshinda. Hiyo inaitwa shahamati.'],
 beginstelling:['oehoe','Wanafunzi wangu hupenda kuanza na kitunda cha ukingoni. Unashauri nini?','Katikati, profesa. Kisha farasi na maaskofu. Jeshi linalolala halishindi.'],
 bijzonder:['blub','Blub?! Mfalme na ngome wanasogea kwa pamoja? Huo si udanganyifu?','Inaruhusiwa kweli, Blub. Mara moja kwa mchezo, na tu ikiwa njia iko wazi na salama. Hiyo ni rokadi.'],
 vork:['kwak','Kwak! Je, farasi wangu anaweza kushambulia vitafunwa viwili kwa pamoja?','Anaweza, Kwaku. Na mwingine anaweza kuokoa kimoja tu. Ndiyo maana tunaiita uma!'],
 aftrek:['fabiaan','Kwanza unatazama mkono wangu wa kushoto… kisha unampoteza malkia wako! Mbinu hiyo inaitwaje kwenye sataranji?','Shambulio la kufunua, Bi Shangwe. Kila mtu anatazama kete inayosogea, na kete ya nyuma inapiga.'],
 spies:['joris','Jikoni kwetu nyama yote hutungwa kwenye mshikaki. Inawezekana kwa kete za sataranji pia?','Bila shaka. Kete mbili kwenye mstari mmoja, na ngome yako ndiye kijiti. Ya mbele inakimbia, ya nyuma ni yako.'],
 lokken:['isabeau','Wapishi watatu walikuja mlangoni kwangu. Niliweka mandazi kwenye ngazi. Unadhani walisimama wapi?','Hasa pale ulipotaka. Huko ni kuvuta, Mama Chai. Ubaoni mandazi huitwa sadaka.'],
 bewaker:['machteld','Wananong’ona kwamba askofu huyo yuko salama kwa sababu tu farasi anamlinda. Ni kweli?','Kweli kabisa, Malkia Zuri. Mwondoe farasi huyo, na askofu hana mtu tena.'],
 tussen:['zwart','Wamenila. Sili tena. Bado.','Busara kubwa, Kivuli. Kwanza hatua ambayo hakuna anayeitarajia, kisha hesabu.'],
 rij:['roderik','Lango langu lina watu watatu mbele! Nini kinaweza kuharibika sasa?','Mlango wa nyuma, Simba. Kama hakuna mtu pale, adui anaingia tu.'],
 aanval:['kosma','Tunataka kuvamia jumba la kifalme. Tupeleke vyombo vingapi vya nyota?','Kimoja hakitoshi, Mtukufu. Vitatu ni shambulio. Kwanza kusanya, kisha ndipo upite ukutani.'],
 eind:['anselmus','Karibu hakuna kitu ubaoni. Tupumzike, au tule karoti?','Sasa ndiyo inaanza, Sungura. Mfalme anavaa buti zake na kutembea mbele mwenyewe.']
};
const huntTexts={
 toren:['Kuwinda nyota kwa ngome','Chukua nyota zote. Unaweza kwa hatua chache iwezekanavyo?'],loper:['Kuwinda nyota kwa mshazari','Chukua nyota zote kwa askofu wako. Wakati mwingine njia ya mzunguko ndiyo fupi.'],
 dame:['Kuwinda nyota kifalme','Chukua nyota zote kwa malkia wako. Utachukua ipi kwanza?'],paard:['Kuruka hadi kwenye nyota','Chukua nyota zote kwa farasi wako. Kila mara hesabu mruko wako wa L.'],
 koning:['Kupita walinzi','Tembea na mfalme wako hadi kwenye nyota. Epuka miraba inayoshambuliwa!'],pion:['Hadi ng’ambo','Kula kete zote nyeusi kwa kitunda chako. Anakula mbele kwa mshazari tu.'],
 materiaal:['Kula kila kitu','Kula kete zote nyeusi kwa hatua chache iwezekanavyo.'],dreiging:['Nyemelea walinzi','Chukua nyota, lakini usitue kamwe kwenye mraba unaoshambuliwa.'],
 veilig:['Tazama kwanza, kisha uume','Kula zote. Jihadhari: kete nyingine zinalindwa. Utakula ipi kwanza?'],verdedigen:['Farasi anatoroka','Mpitishe farasi wako kando ya walinzi hadi kwenye nyota.'],
 schaak:['Mfalme mkimbizi','Tembea na mfalme wako hadi kwenye nyota bila kuwa kwenye shaha kamwe.'],vork:['Farasi mwenye njaa','Kula kete zote nyeusi kwa farasi wako. Chagua miruko yako vizuri.']
};
lessons[0].items.push({kind:'coords',n:5,title:'Msaidie Blub kutua',prompt:'Gusa mraba ambapo chombo cha Blub kinapaswa kutua.'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['Bwana wa mati','Toa shahamati kwa hatua moja mara nne.',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'Kitunda kwenye h3 kinalinda mraba ulio karibu kabisa na mfalme.','Malkia anatoa mati, akilindwa na kitunda kwenye h3.'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'Malkia analinda safu ya b. Ni kete ipi inaweza kutoa shaha kwenye safu ya a?','Ngome inatoa shaha na malkia anafunga miraba yote ya kukimbilia.'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'Tafuta shaha kwa askofu wako.','Askofu anatoa shaha na mfalme hana pa kwenda tena.'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'Farasi wako anaruka juu ya kila kitu. Kutoka wapi anamshambulia mfalme?','Farasi anatoa mati: miraba yote ya kukimbilia imejaa au inalindwa.']]],
 beginstelling:['Jenga jeshi lako','Cheza hatua nne za kwanza za mchezo mzuri. Nyeusi anajibu kila mara.',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'Sogeza kitunda kiliye mbele ya mfalme wako miraba miwili mbele.','Unachukua katikati na kutoa nafasi kwa askofu wako na malkia wako.'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'Ni farasi gani anaweza kushambulia kitunda kwenye e5?','Farasi wako anajiunga na kushambulia kitu mara moja.'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'Sasa askofu wako. Mlete kwenye mraba wenye nafasi, mstari wa 4 au 5.','Askofu wako ana nafasi nzuri na mfalme wako anaweza kufanya rokadi hivi karibuni.'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'Weka mfalme wako mahali salama: miraba miwili kulia.','Mfalme wako yuko salama na ngome yako inajiunga. Hivi ndivyo mchezo mzuri unavyoanza!']]],
 bijzonder:['Mbinu za mashujaa','Fanya hatua nne za pekee.',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'Fanya rokadi upande wa pili: mfalme anasogea miraba miwili kushoto.','Hii ni rokadi ndefu: ngome inafika d1, kando ya mfalme.'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'Kitunda kinaweza pia kufika ng’ambo kwa kula.','Unakula farasi na pia unapata malkia mpya.'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'Nyeusi amecheza h7 hadi h5 sasa hivi. Mle kitunda hicho kana kwamba yuko h6.','En passant: inaruhusiwa tu mara baada ya mruko wa miraba miwili.'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'Sasa wewe ni nyeusi. Mfalme mweusi pia anaweza kufanya rokadi.','Rokadi fupi ya nyeusi: mfalme hadi g8, ngome hadi f8.']]],
 aftrek:['Fungua pazia','Shinda mara tatu kwa shambulio la kufunua.',[
  ['7k/4q1pp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1',['e5g6'],'Ni hatua ipi ya farasi inayotoa shaha na kufungua mstari wa ngome yako?','Farasi anatoa shaha kwenye g6. Nyeusi akimla, ngome yako inakula malkia kwenye e7.'],
  ['8/3q1ppk/7p/3N4/8/8/5PPP/3R2K1 w - - 0 1',['d5f6'],'Tafuta mraba ambapo farasi wako anashambulia mfalme kwenye h7.','Shaha kwenye f6, na ngome yako inamtazama moja kwa moja malkia kwenye d7.'],
  ['rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',['d2g5'],'Huu ni mchezo wa Réti, hatua moja baadaye. Ni hatua ipi ya askofu inayotoa shaha mbili na kuziba njia zote?','Shaha mbili! Mfalme akienda c7, askofu wako anatoa mati kwenye d8. Akienda e8, ngome yako inafanya hivyo.']]],
 spies:['Kwenye mshikaki','Mipangilio mitatu, tazama moja kwa moja mara tatu.',[
  ['R7/P4k2/8/8/8/6K1/r7/8 w - - 0 1',['a8h8'],'Kitunda chako kiko tayari kuwa malkia, lakini ngome yako imemziba. Mwache nyeusi amle kitunda chako!','Nyeusi akila kitunda kwenye a7, unatoa shaha kwenye h7 na kushinda ngome. Asipokula, unapata malkia.'],
  ['3k3r/8/8/8/8/8/5K2/1R6 w - - 0 1',['b1b8'],'Mfalme na ngome wako kando kwa kando kwenye mstari wa juu.','Shaha kwenye b8. Mfalme anasogea pembeni na unakula ngome kwenye h8.'],
  ['8/6q1/8/8/3k4/8/5PPK/2B5 w - - 0 1',['c1b2'],'Askofu wako anatafuta mshazari mrefu.','Shaha kwenye b2. Nyuma ya mfalme yuko malkia kwenye g7, na utamshinda mara moja.']]],
 lokken:['Njoo hapa','Vuta mara mbili. Mara moja unacheza na nyeusi.',[
  ['3q2k1/p4ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',['c1c8'],'Mtoe ngome yako kwenye mstari wa juu. Malkia lazima aende wapi, na farasi wako anaweza kufanya nini kisha?','Malkia anakula kwenye c8, na farasi wako anatoa shaha kwa mfalme kwenye e7 na kushambulia malkia.'],
  ['6k1/5ppp/8/2q5/8/7n/6PP/5R1K b - - 0 1',['c5g1'],'Unaikumbuka mati ya kubanwa? Sasa na nyeusi.','Ngome lazima ale kwenye g1, na farasi wako anatoa mati kwenye f2.']]],
 bewaker:['Bila mlinzi','Ondoa mlinzi mara mbili. Unacheza na nyeusi.',[
  ['1r3rk1/pp3ppp/5n2/3B4/1b6/2N5/PPP2PPP/R4RK1 b - - 0 1',['b4c3'],'Askofu kwenye d5 analindwa na kete moja tu.','Bila farasi kwenye c3, askofu kwenye d5 hana ulinzi. Nyeupe anaweza kufanya jambo moja tu kwa wakati.'],
  ['6k1/ppp2ppp/3b4/7q/3n4/5N2/PPP2PPP/R2Q1RK1 b - - 0 1',['d4f3'],'Malkia wako kwenye h5 na askofu wako kwenye d6 wanataka kwenda h2.','Mlinzi kwenye f3 ameondoka. Malkia wako anatoa mati kwenye h2.']]],
 tussen:['Kwanza hili kidogo','Hatua mbili za katikati. Mara moja unacheza na nyeusi.',[
  ['rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 1',['c3d5'],'Mati ya Légal, hatua ya mwisho. Farasi wako kwenye c3 anamaliza.','Mati kwenye d5, huku askofu mweusi bado amesimama kwa kiburi kwenye d1, mraba wa malkia wako.'],
  ['r2Qr1k1/ppp2ppp/8/8/3n4/8/PP2BPPP/R4RK1 b - - 0 1',['d4e2'],'Nyeupe amekula malkia wako kwenye d8 sasa hivi. Je, farasi wako anaweza kufanya jambo jingine kwanza?','Farasi wako anakula askofu kwenye e2 pamoja na shaha. Malkia kwenye d8 hakimbii.']]],
 rij:['Hodi, hodi!','Shinda mara mbili kwa sababu ya mstari wa nyuma.',[
  ['2r3k1/p4ppp/8/8/2q5/8/1Q3PPP/2R3K1 w - - 0 1',['c1c4'],'Malkia wake kwenye c4 anaonekana analindwa na ngome kwenye c8. Lakini je, ngome hiyo inaweza kuondoka?','Ngome akila tena kwenye c4, malkia wako anatoa mati kwenye b8.'],
  ['2r3k1/2r2ppp/8/8/8/8/2Q2PPP/2R3K1 w - - 0 1',['c2c7'],'Malkia wako anashambuliwa kwenye safu ya c. Hesabu mabadilishano yote!','Unamtoa malkia wako kwa ngome mbili, na kisha kuna pia kitisho cha mati kwenye c8. Nyeusi anazidiwa.']]],
 aanval:['Pigo la mwisho','Mati tatu maarufu. Toa kete bila hofu.',[
  ['5r1k/4Nppp/8/7Q/4R3/8/5PPP/6K1 w - - 0 1',['h5h7'],'Farasi wako anafunga g8 na g6. Utafunguaje safu ya h kwa ngome yako?','Mfalme anakula kwenye h7, ngome yako inakuja h4: mati. Hii inaitwa mati ya Anastasia.'],
  ['4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',['b3b8'],'Paul Morphy, Paris 1858, mchezo uliochezwa kwenye jumba la opera. Mtoe malkia wako!','Farasi lazima ale kwenye b8, na ngome yako inatoa mati kwenye d8. Labda ndio mchezo maarufu zaidi kuwahi kuchezwa.'],
  ['5rk1/5ppp/8/6NQ/8/8/5PPP/6K1 w - - 0 1',['h5h7'],'Malkia wako na farasi wako wanalenga mraba uleule.','Mati kwenye h7. Farasi anamlinda malkia wako, kwa hiyo mfalme hawezi kufanya lolote.']]],
 eind:['Kila hatua ni muhimu','Mwisho wa mchezo minne, kila mmoja una hatua moja tu nzuri.',[
  ['8/8/4k3/8/3K4/8/4P3/8 w - - 0 1',['d4e4'],'Tafuta mkabala.','Kwenye e4 uko moja kwa moja mbele ya mfalme mweusi kwenye e6. Lazima apishe.'],
  ['8/8/8/8/5k2/8/3KP3/8 w - - 0 1',['d2d3'],'Msahau kitunda chako kidogo. Ni hatua ipi ya mfalme inayomzuia mfalme mweusi?','Mfalme wako yuko mbele ya kitunda na mfalme mweusi hawezi kupita.'],
  ['8/8/8/3k4/8/2K5/3P4/8 w - - 0 1',['c3d3'],'Tena hatua moja nzuri. Kitunda bado asisogee.','Kwenye d3 unachukua mkabala mbele ya mfalme kwenye d5.'],
  ['7K/8/k1P5/7p/8/8/8/8 w - - 0 1',['h8g7'],'Ajabu ya Réti ya mwaka 1921. Kitunda chako kinaonekana amepotea na kitunda chao hazuiliki. Hata hivyo ni sare!','Mfalme wako anatembea kwa mshazari na hivyo anakaribia vitunda vyote viwili kwa pamoja. Lengo moja kati ya mawili hulifikia kila mara.']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'Naanza kabisa',desc:'Ninajifunza ubao, kete na sheria.',start:0,tag:'Anza kutoka sifuri',icon:'♟'},
 {title:'Najua jinsi kete zinavyosogea',desc:'Ninafanya mazoezi ya kula na kulinda kete.',start:7,tag:'Jifunze kucheza kwa usalama',icon:'♜'},
 {title:'Nataka zaidi kidogo',desc:'Ninafanya mazoezi ya shaha, shahamati, hatua za kwanza na mashambulio ya mara mbili.',start:11,tag:'Mbinu rahisi',icon:'♞'}
];
export const beginnerPaths=paths;
const KL={ngome:['y','i','ambayo','hii','nyeupe','nyeusi','ya','hiyo','mpya','nyingine','moja','ha'],kete:['y','i','ambayo','hii','nyeupe','nyeusi','ya','hiyo','mpya','nyingine','moja','ha'],kitunda:['ch','ki','ambacho','hiki','cheupe','cheusi','cha','hicho','kipya','kingine','kimoja','ha']},KM=['w','a','ambaye','huyu'],esFix=t=>{t=String(t);if(!/\^|ngome|kitunda/i.test(t))return t;let c=null;
return t.replace(/\{stuk\}|\b(?:ngome|kete|kitunda|mfalme|malkia|askofu|farasi)\b|\^([a-z]+)/gi,(m,s)=>{if(m[0]==='{'){c=null;return m}if(!s){c=KL[m.toLowerCase()]||KM;return m}if(!c)return m;const l=s.toLowerCase(),H=s===s.toUpperCase();let r=s;if(/^(ake|ako|angu|etu|ao)$/.test(l))r=c[0]+l;else if(l==='amba')r=c[2];else if(l==='huyu')r=c[3];else if(/^s(na|me|li)/.test(l))r=c[1]+l.slice(1);return H?r.toUpperCase():s[0]<'a'?r[0].toUpperCase()+r.slice(1):r})
.replace(/\b(ngome|kitunda)((?: (?:yangu|yako|yake|yetu|changu|chako|chake|chetu|mweupe|mweusi|mpya|huyo|huyu|mwingine|mmoja|kwenye [a-h][1-8]|wa [a-h](?![a-z])))*)(?: (ha|a|y)(?=(?:uko|na|me|li|ta|we|si|ko|ju|ta|endi|pit)[a-z]*))?/gi,(m,w,b,v)=>{const k=KL[w.toLowerCase()];return w+b.replace(/mweupe/g,k[4]).replace(/mweusi/g,k[5]).replace(/ wa (?=[a-h])/g,' '+k[6]+' ').replace(/huyo/g,k[7]).replace(/huyu/g,k[3]).replace(/mpya/g,k[8]).replace(/mwingine/g,k[9]).replace(/mmoja/g,k[10])+(v?' '+(v==='y'?k[1]==='i'?'i':'ki':v==='ha'?'ha'+k[1]:k[1]):'')}).replace(/\b(i|ki)uko\b/g,'$1ko')};
const esc=s=>esFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'mfalme',Q:'malkia',R:'ngome',B:'askofu',N:'farasi',P:'kitunda'};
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
 function solvedNow(q,help=false){gedaan();solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'Hivi ndivyo inavyofanya kazi':j===0?'Safi, ndiyo hiyo!':['Umefanya vizuri!','Umepata vizuri!','Kabisa!','Sahihi kabisa!'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'Blub! Natafuta mraba '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='Kete hiyo haiwezi kwenda huko.';game.mood='denk';render(false);return}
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
  oops:{joris:'Lo. Hiyo inanuka samaki.',anselmus:'Umesamehewa.',fabiaan:'Umekosa! Lakini inachekesha.',machteld:'Sikuona kitu.',roderik:'Bah! Tena!',isabeau:'Karibu. Mpishi wa pili alifanya hivyo pia.',zwart:'Hapana.',blub:'Blub? Karibu.',piep:'Lo… karibu sana.',kwak:'Kwek, umeruka vibaya!',bliep:'Bip. Hatua nyingine inahitajika.',vonk:'Grr! Tena!',oehoe:'Karibu, mwanafunzi mpendwa.',kosma:'Hapana. Jaribu kifalme zaidi.'},
  start:{joris:'Haya, tuondoe mashua!',anselmus:'Pole pole, rafiki yangu.',fabiaan:'Mabibi na mabwana, tazameni!',machteld:'Natazama. Kila mtu anatazama.',roderik:'SHAMBULIA!',isabeau:'Fikiri kwanza. Inasaidia.',zwart:'Anza. Popo wanatazama.',blub:'Blub, ruka angani!',piep:'Taratibu, sawa?',kwak:'Hop hop, tayari kuanza!',bliep:'Bip. Mchezo umepakiwa.',vonk:'SHAMBULIA!',oehoe:'Tazama kwanza, mwanafunzi mpendwa.',kosma:'Tushangaze, mkazi wa dunia.'},
  good:{joris:'Umepata! Hiyo inastahili samaki.',anselmus:'Vizuri. Taratibu.',fabiaan:'Tadaa!',machteld:'Nitaisimulia hiyo.',roderik:'HIVYO NDIVYO INAVYOFANYWA!',isabeau:'Busara.',zwart:'Vizuri.',blub:'Blub, nimekipata!',piep:'Chii, vizuri!',kwak:'Kwaak! Tamu!',bliep:'Bip. Lengo limefikiwa.',vonk:'HA! Kingine!',oehoe:'Vizuri sana.',kosma:'Si vibaya.'},
  caught:{blub:'Lo blub, umeonekana!',piep:'Chiii! Amekuona!',kwak:'Kwek! Rudi haraka!',bliep:'Hatari. Mraba unalindwa.',vonk:'AA! Inaunguza!',oehoe:'Ah, mlinzi.',kosma:'Aa aa. Eneo linalindwa.'},
  win:{joris:'Nakimbia bandarini kuwaambia!',anselmus:'Muujiza mdogo. Na wewe umeufanya.',fabiaan:'Makofi ya kusimama!',machteld:'Kabla ya chakula cha jioni kila mtu atajua.',roderik:'USHINDI!',isabeau:'Hatimaye mtu anayefikiri.',zwart:'Una heshima yangu. Na waridi.',blub:'Blub blub, haya!',piep:'Chii chii, haya!',kwak:'Kwaaak! Pindua!',bliep:'Bip! Vigelegele!',vonk:'ROAAAR! NDIYO!',oehoe:'Kazi bora kabisa!',kosma:'Tunapiga makofi. Taratibu.'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='Lo, hii ni '+sq(i)+'. Natafuta '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'Blub ametua. Umepata miraba yote mitano!':'Mara tano bila kosa hata moja. Wewe ni mwongoza ndege wa kweli!';render(false);party();return}
  game.say='Ametua! Sasa hadi '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='Kwenye '+pieceNames[game.s.b[from]]+' huwezi kwenda. Vitone vinaonyesha unapoweza kwenda.';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='Op '+sq(i)+' unaweza kuliwa. Ni kete nyeusi ipi inalinda mraba huo?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='Kutoka hapa haiwezekani tena. Anza raundi hii upya bila wasiwasi.'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='Tazama mraba uliowekewa alama.'}else game.note='Anza raundi hii upya, utafanikiwa.';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'nyeupe ':'nyeusi ')+pieceNames[p.toUpperCase()]:star?' nyota':'');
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
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'nyeupe ':'nyeusi ')+pieceNames[p.toUpperCase()]:' tupu'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'Unacheza na nyeupe.':'Unacheza na nyeusi.')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' / 3 taji">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">Mchezo'+(hunt?' · raundi '+(game.round+1)+' / '+q.rounds:' · '+game.at+' / '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="./assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'Hmm…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'hatua':'hatua')+' · inawezekana kwa <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'Mchezo umemalizika!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'Mataji yako kwa kila raundi:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>Umeshinda raundi!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'Haiwezekani kwa ufupi zaidi!':game.crowns[game.round]?'Unaweza pia kwa hatua '+game.par+'?':'Sasa jaribu mwenyewe.')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Tayari ›':'Somo linalofuata ›')+'</button><button id="bretry" class="secondary">Cheza tena</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">Raundi inayofuata ›</button>'+(ser?'':'<button id="hagain" class="secondary">Tena</button>')
     :hunt?'<button id="hhint" class="secondary">Nipe dokezo</button>'+(ser?'':'<button id="hagain" class="secondary">Tena</button>')+'<button id="hshow" class="ghost">Nionyeshe</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'Imetatuliwa':q.kind==='move'?(position.c==='w'?'Zamu ya nyeupe':'Zamu ya nyeusi'):'Tazama ubao')+'</strong><span>Nyeupe chini</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'nyeupe ':'nyeusi ')+pieceNames[p.toUpperCase()]:' tupu');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'Gusa kete yako kwanza, kisha mraba unaotaka.':q.kind==='tap'?'Gusa mraba ulioombwa.':'Soma mpangilio na uchague jibu.')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{/* eerst een hint in woorden, pas bij de tweede fout het vakje */hint=Math.min(2,hint+1);assisted=true;showFeedback('warning','Karibu!','Tazama ubao tena. '+q.hint)}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','Chagua kwanza kete yako','Gusa kete unayotaka kuhamisha.');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','Hatua hiyo hairuhusiwi.',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','Hatua hiyo inaruhusiwa, lakini si jibu.',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','Jaribu tena',q.hint)}}
 function help(){if(solved)return;assisted=true;const q=lessons[l].items[j];hint=Math.min(2,hint+1);showFeedback('','Dokezo',q.hint+(q.kind==='move'&&hint===2?' Mraba unaotakiwa sasa umewekewa alama.':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length&&!lessons[l+1].pro===!lessons[l].pro){l++;j=0;load();render();showTop()}else{overview()}}
 /* In de allereerste les kent niemand de namen al: toon het gevraagde stuk bij de vraag. */
 const vraagHTML=q=>{const p=l===0&&q.kind==='tap'&&position?.b[idx(q.answer[0])];return (p?'<span class="vraag-stuk" aria-hidden="true">'+pieceMarkup(p)+'</span>':'')+esc(q.prompt)};
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'Mazoezi pamoja':'Ni zamu yako',body:j===0?'Tazama maelezo na ufuate miraba iliyowekewa alama.':'Chagua jibu lako au cheza hatua.'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ Safari yangu':'‹ Masomo yote ya wanaoanza')+'</button><span>'+(range?range.list.length>1?'Sehemu ya '+(range.at+1)+' / '+range.list.length:'Somo':'Somo '+(l+1)+' / '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'Mfano':isGame(lesson.items[i])?'♛ Mchezo':'Zoezi '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="Abunuwasi akiwa na siraha"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'Ficha maelezo':'Tazama maelezo')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>Kumbuka:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">Soma kwa sauti</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+vraagHTML(q)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'Mfano wa kuongozwa':'Zoezi '+j+' / '+(lesson.items.length-1))+'</div><h2>'+vraagHTML(q)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'Endelea na safari yangu ›':j+1===lesson.items.length?(l+1===lessons.length?'Kwenye muhtasari':'Somo linalofuata ›'):'Zoezi linalofuata ›')+'</button><button id="bretry" class="secondary">Fanya tena</button>':'<button id="bhint" class="secondary">Nipe dokezo</button><button id="bsolution" class="ghost">Onyesha jibu</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'Umetatua kwa msaada.':'Umetatua mwenyewe.')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'Ficha maelezo':'Tazama maelezo';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();else if(solved||feedback||game?.done)toonKnop(el);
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
  return '<div class="games-head"><h2 id="gamesTitle">Kona ya michezo</h2><span>♛ '+won+' / '+max+' mataji</span></div><p class="games-intro">Hatua au makosa machache, mataji mengi zaidi.</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ umecheza':'bado hujacheza')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>!lessons[i].pro&&['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 const crownTotal=()=>Object.values(progress.crowns||{}).reduce((a,b)=>a+b,0);
 return {crownTotal,openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

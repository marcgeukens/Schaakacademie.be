/* Hindi heeft een andere zinsbouw: hier staan de zinnen die in de code uit stukjes worden samengesteld, en de eenvoudige kinderschermen. */
// [Nederlandse code, Hindi code] – samengestelde zinnen van de coach. Geen ik-vorm, zodat ze ook kloppen in partijen tegen een ander figuur.
export const P1=[
["'Je wint '+(m.ep?'een pion':'een '+names[type(start.b[m.t])])+' zonder dat een onmiddellijke tegenzet de winst tenietdoet.'","'तुमने '+(m.ep?names.P:names[type(start.b[m.t])])+' जीत लिया, और सामने वाला उसका बदला तुरंत नहीं ले सकता।'"],
["body:'Je brengt je '+names[type(start.b[m.f])]+' in het spel.'","body:'तुम्हारा '+names[type(start.b[m.f])]+' खेल में आ गया।'"],
["'Met schaak beperk je mijn antwoord tot '+replies.length+' legale '+(replies.length===1?'zet':'zetten')+'.'","(replies.length===1?'इस शह के बाद सामने वाले के पास बस 1 चाल बची है।':'इस शह के बाद सामने वाले के पास बस '+replies.length+' चालें बची हैं।')"],
["article=t=>(t==='N'?'het ':'de ')+names[t],capArticle=t=>article(t)[0].toUpperCase()+article(t).slice(1)","article=t=>names[t],capArticle=article"],
["side(own)+' brengt de koning naar '+to+' en activeert tegelijk de toren.'","side(own)+' ने राजा को '+to+' पर रखा और साथ में हाथी भी खेल में आ गया।'"],
["'De pion bereikt '+to+' en wordt '+(type(m.p)==='Q'?'een dame':'een '+names[type(m.p)])+'.'","'प्यादा '+to+' पर पहुँचकर '+names[type(m.p)]+' बन गया।'"],
["side(own)+' slaat '+article(captured)+' op '+(m.ep?sq(m.t+(own==='w'?8:-8)):to)+' ('+val[captured]+' '+(val[captured]===1?'punt':'punten')+').'","side(own)+' ने '+(m.ep?sq(m.t+(own==='w'?8:-8)):to)+' पर '+article(captured)+' मारा ('+val[captured]+' अंक)।'"],
["side(own)+' ontwikkelt '+article(piece)+' van '+from+' naar '+to+'. Het stuk komt actief in het spel.'","side(own)+' ने '+article(piece)+' को '+from+' से '+to+' पर रखा। अब यह मोहरा खेल में है।'"],
["'De pion op '+to+' neemt een centraal veld in en beheerst '+attacks(next.b,m.t).map(sq).join(' en ')+'.'","to+' पर खड़ा प्यादा बीच का खाना घेरता है और '+attacks(next.b,m.t).map(sq).join(' और ')+' पर नज़र रखता है।'"],
["capArticle(piece)+' stond op '+from+' aangevallen en kan nu op '+to+' niet direct worden geslagen.'","from+' पर '+article(piece)+' ख़तरे में था। अब '+to+' पर उसे तुरंत नहीं मारा जा सकता।'"],
["capArticle(piece)+' gaat naar '+to+'; '+(after>before","article(piece)+' '+to+' पर गया; '+(after>before"],
["targetName=i=>article(type(next.b[i]))+' op '+sq(i)","targetName=i=>sq(i)+' पर खड़े '+article(type(next.b[i]))"],
["'Het paard valt tegelijk de koning en '+targetName(targets[0])+' aan. '+side(op)+' moet eerst het schaak opheffen.'","'घोड़ा एक साथ राजा और '+targetName(targets[0])+' पर हमला कर रहा है। '+side(op)+' को पहले शह से बचना होगा।'"],
["'Na elk legaal antwoord kan '+side(own).toLowerCase()+' '+article(type(fork.piece))+' op '+sq(fork.t)+' slaan.'","'जवाब कोई भी हो, उसके बाद '+side(own)+' '+sq(fork.t)+' पर खड़े '+article(type(fork.piece))+' को मार सकता है।'"],
["side(op)+' moet eerst het schaak opheffen. Er '+(replies.length===1?'is één legaal antwoord: '+describem(next,replies[0]):'zijn '+replies.length+' legale antwoorden')+'.'","side(op)+' को पहले शह से बचना होगा। '+(replies.length===1?'बस एक ही जवाब है: '+describem(next,replies[0]):replies.length+' जवाब हो सकते हैं')+'।'"],
["'Vanaf '+to+' valt het stuk '+targets.slice(0,2).map(targetName).join(' en ')+' aan.'","to+' से यह मोहरा '+targets.slice(0,2).map(targetName).join(' और ')+' पर हमला कर रहा है।'"],
["'Let op: '+side(op)+' kan '+describem(next,forced.m)+' met schaak spelen en vervolgens '+article(type(forced.piece))+' op '+sq(forced.t)+' slaan, ongeacht het legale antwoord.'","'सावधान: '+side(op)+' '+describem(next,forced.m)+' चलकर शह दे सकता है और फिर '+sq(forced.t)+' पर खड़े '+article(type(forced.piece))+' को मार सकता है, जवाब चाहे कुछ भी हो।'"],
["'Let op: '+side(op)+' kan '+describem(next,danger.r)+'. '+(danger.recaptures.length?'In die directe ruil verliest '+side(own).toLowerCase()+' mogelijk '+danger.loss+' '+(danger.loss===1?'punt':'punten')+'.'","'सावधान: '+side(op)+' यह चल सकता है: '+describem(next,danger.r)+'। '+(danger.recaptures.length?'इस अदला-बदली में '+side(own)+' के '+danger.loss+' अंक जा सकते हैं।'"],
["reactieZin(9,op,{v:to})","reactieZin(9,op,{v:to})"],
["reactieZin(10,op,{v:to})","reactieZin(10,op,{v:to})"],
["'Het stuk controleert '+center.map(sq).join(' en ')+' in het centrum.'","'यह मोहरा बीच में '+center.map(sq).join(' और ')+' पर नज़र रखता है।'"],
["cap=t=>t[0].toUpperCase()+t.slice(1);\n let head='Zet gespeeld'","cap=t=>t;\n let head='Zet gespeeld'"],
["'De pion is gepromoveerd tot '+names[type(m.p)]+'.'","'प्यादा अब '+names[type(m.p)]+' बन गया है।'"],
["'Ik sla je '+names[captured]","'तुम्हारा '+names[captured]+' मारा गया'"],
["'Er is een '+names[captured]+' geslagen ('+val[captured]+' '+(val[captured]===1?'punt':'punten')+').'","names[captured]+' मारा गया ('+val[captured]+' अंक)।'"],
["'Ik breng mijn '+names[piece]+' in het spel'","'सामने वाले का '+names[piece]+' खेल में आया'"],
["cap(withArticle(piece))+' komt van de achterste rij in het spel.'","names[piece]+' पिछली पंक्ति से निकलकर खेल में आया।'"],
["'Ik verplaats mijn '+names[piece]","'सामने वाले ने '+names[piece]+' चलाया'"],
["cap(withArticle(piece))+(now>old","names[piece]+(now>old"],
["'Let op je '+names[threat.piece]+'!'","'अपने '+names[threat.piece]+' को बचाओ!'"],
["'Mijn '+names[type(next.b[threat.by])]+' op '+sq(threat.by)+' valt je '+names[threat.piece]+' op '+sq(threat.i)+' aan.'","sq(threat.by)+' पर खड़ा '+names[type(next.b[threat.by])]+' '+sq(threat.i)+' पर खड़े तुम्हारे '+names[threat.piece]+' पर हमला कर रहा है।'"],
["'Er staan nog '+minor+' paarden en lopers op hun beginveld. Welk stuk kan mee gaan doen?'","'तुम्हारे '+minor+' घोड़े और ऊँट अब भी अपने शुरुआती खानों पर हैं। अब किसे खेल में लाओगे?'"],
["'Geen enkele pion van mij kan je pion op '+sq(passed)+' nog tegenhouden. Zo’n vrijpion is goud waard: hoe help je hem vooruit?'","sq(passed)+' पर खड़े तुम्हारे प्यादे को अब कोई प्यादा नहीं रोक सकता। ऐसा आज़ाद प्यादा सोने जैसा है: उसे आगे कैसे बढ़ाओगे?'"],
["'Je staat '+lead+' punten voor. Stukken ruilen werkt nu meestal in jouw voordeel.'","'तुम '+lead+' अंक आगे हो। अब मोहरे बदलना अक्सर तुम्हारे फ़ायदे में है।'"],
["'Op de '+FILES[openFile]+'-lijn staat geen enkele pion meer. Daar voelt een toren zich thuis.'","FILES[openFile]+'-लाइन पर अब कोई प्यादा नहीं है। हाथी के लिए यह बढ़िया सड़क है।'"],
["'Knap! Je hebt '+n+' verslagen.'","'कमाल! तुमने '+n+' को हरा दिया।'"],
["'Je speelt tegen '+n+'. Ik coach je.'","'मुक़ाबला '+n+' से है। मैं तुम्हारा कोच हूँ।'"],
["'Ik speelde '+previous.text+'.'","'पिछली चाल: '+previous.text+'।'"],
["duelThreatText(threats,whose='mijn'){\n return threats.slice(0,2).map(x=>whose+' '+names[x.piece]+' op '+sq(x.i)).join(' en ');","duelThreatText(threats){\n return threats.slice(0,2).map(x=>sq(x.i)+' पर खड़े '+names[x.piece]).join(' और ');"],
["'Je pion heeft de overkant bereikt en wordt een '+names[type(m.p)]+'.'","'तुम्हारा प्यादा उस पार पहुँचकर '+names[type(m.p)]+' बन गया।'"],
["'Mooi gezien. Je wint een '+names[captured]+' zonder die winst meteen weer uit handen te geven.'","'ख़ूब देखा। तुमने '+names[captured]+' जीता और बदले में कुछ नहीं खोया।'"],
["'Dat was een kans, en je pakte ze: '+(names[captured]==='paard'?'het':'de')+' '+names[captured]+' is voor jou.'","'मौक़ा था, और तुमने लपक लिया: '+names[captured]+' तुम्हारा हुआ।'"],
["'Sterk, je wint een '+names[captured]+'. Blijf elke zet zoeken naar stukken die niet goed beschermd staan.'","'दमदार, तुमने '+names[captured]+' जीत लिया। हर चाल पर ऐसे मोहरे ढूँढते रहो जिनका बचाव कमज़ोर है।'"],
["coachVary('Je slaat een '+names[captured]+'. Hou bij een ruil ook rekening met wat je zelf opgeeft.'","coachVary('तुमने '+names[captured]+' मारा। अदला-बदली में यह भी गिनो कि तुम ख़ुद क्या दे रहे हो।'"],
["(names[captured]==='paard'?'Dat ':'Die ')+names[captured]+' is weg. Kijk nu meteen wie er kan terugslaan.'","names[captured]+' गया। अब तुरंत देखो कि वापस कौन मार सकता है।'"],
["(escaped?'Je haalt je '+name+' uit de aanval én je valt ':'Je valt ')+duelThreatText(threats)+coachVary(' aan. Daar moet ik iets aan doen!',' aan. Goed, zo bepaal jij het tempo.',' aan. Nu moet ik eerst reageren.')","(escaped?'तुमने अपने '+name+' को बचाया और साथ ही ':'तुमने ')+duelThreatText(threats)+coachVary(' पर हमला किया। सामने वाले को अब कुछ करना ही होगा!',' पर हमला किया। बढ़िया, अब खेल की रफ़्तार तुम्हारे हाथ में है।',' पर हमला किया। अब सामने वाले को पहले जवाब देना होगा।')"],
["'Je haalt je '+name+' uit de aanval.'","'तुमने अपने '+name+' को हमले से बचा लिया।'"],
["'Goed opgemerkt: je '+name+' werd aangevallen en staat nu weer veilig.'","'अच्छा ध्यान दिया: तुम्हारे '+name+' पर हमला था, अब वह फिर सुरक्षित है।'"],
["'Je brengt je '+name+' in veiligheid. Eerst kijken wat er bedreigd wordt, dat is precies goed.'","'तुमने अपने '+name+' को सुरक्षित कर लिया। पहले ख़तरा देखना, बिल्कुल सही तरीका है।'"],
["'Met je pion op '+sq(m.t)+' neem je ruimte in het centrum.'","sq(m.t)+' पर खड़े प्यादे से तुमने बीच में जगह बना ली।'"],
["'Je pion op '+sq(m.t)+' staat in het centrum en maakt plaats voor je andere stukken.'","sq(m.t)+' पर तुम्हारा प्यादा बीच में खड़ा है और बाक़ी मोहरों के लिए रास्ता खोलता है।'"],
["'Je brengt je '+name+' in het spel. Zo kunnen je stukken beter samenwerken.'","'तुम्हारा '+name+' खेल में आ गया। अब तुम्हारे मोहरे मिलकर बेहतर काम करेंगे।'"],
["'Weer een stuk erbij: je '+name+' doet nu mee. Welk stuk staat er nog te slapen?'","'एक और मोहरा साथ आया: '+name+'। अभी कौन-सा मोहरा सो रहा है?'"],
["'Je '+name+' komt van zijn beginveld. Hoe meer stukken meedoen, hoe sterker je aanval.'","'तुम्हारा '+name+' अपने शुरुआती खाने से निकला। जितने ज़्यादा मोहरे साथ, उतना दमदार हमला।'"],
["'Je '+name+' krijgt meer invloed op het centrum.'","'तुम्हारा '+name+' अब बीच पर ज़्यादा असर डालता है।'"],
["'Je '+name+' helpt nu mee om de middelste velden te bewaken.'","'तुम्हारा '+name+' अब बीच के खानों की पहरेदारी में मदद कर रहा है।'"],
["'Je '+name+' helpt nu meer van je eigen stukken te beschermen.'","'तुम्हारा '+name+' अब तुम्हारे ज़्यादा मोहरों का बचाव कर रहा है।'"],
["'Teamwerk: je '+name+' dekt nu meer van je eigen stukken dan daarnet.'","'मिल-जुलकर काम: तुम्हारा '+name+' पहले से ज़्यादा मोहरों की पहरेदारी कर रहा है।'"],
["'Je '+name+' staat actiever: '+(piece==='N'?'het':piece==='Q'?'ze':'hij')+' bestrijkt nu meer velden.'","'तुम्हारा '+name+' ज़्यादा काम का हो गया: अब वह ज़्यादा खानों पर नज़र रखता है।'"],
["'Je '+name+' heeft nu meer velden om naartoe te gaan. Zo blijft een stuk gevaarlijk.'","'तुम्हारे '+name+' के पास अब जाने को ज़्यादा खाने हैं। ऐसे ही मोहरा ख़तरनाक बना रहता है।'"],
["'Kijk nog eens naar je '+names[loose.piece]+' op '+sq(loose.i)+'. Staat '+pronoun(loose.piece)+' daar veilig?'","sq(loose.i)+' पर खड़े अपने '+names[loose.piece]+' को फिर देखो। क्या वह वहाँ सुरक्षित है?'"],
["'Je slaat een '+names[captured]+'. Had je voldoende rekening gehouden met de hele ruil?'","'तुमने '+names[captured]+' मारा। क्या तुमने पूरी अदला-बदली का हिसाब लगाया था?'"],
["'Je brengt je '+name+' in het spel. Kijk ook of '+(piece==='N'?'het':'hij')+' van daaruit voldoende invloed heeft.'","'तुम्हारा '+name+' खेल में आया। यह भी देखो कि वहाँ से उसका असर काफ़ी है या नहीं।'"],
["'Je '+name+' heeft nu minder invloed op het centrum. Was dat de bedoeling?'","'तुम्हारे '+name+' का बीच पर असर अब कम हो गया। क्या यही सोचा था?'"],
["'Je '+name+' heeft nu minder bewegingsruimte. Was dat nodig?'","'तुम्हारे '+name+' के पास अब चलने की जगह कम है। क्या यह ज़रूरी था?'"],
["'Kijk nog eens naar je '+names[type(hit)]+' op '+sq(reply.t)+'. Staat '+pronoun(type(hit))+' daar veilig?'","sq(reply.t)+' पर खड़े अपने '+names[type(hit)]+' को फिर देखो। क्या वह वहाँ सुरक्षित है?'"],
["'Pas op voor een dubbele aanval: je '+names[hurt[0].piece]+' en je '+names[hurt[1].piece]+' kunnen tegelijk in gevaar komen.'","'दोहरे हमले से बचो: तुम्हारा '+names[hurt[0].piece]+' और तुम्हारा '+names[hurt[1].piece]+' एक साथ ख़तरे में आ सकते हैं।'"],
["'Je '+names[hurt[0].piece]+' op '+sq(hurt[0].i)+' kan straks in de problemen komen. Heeft '+pronoun(hurt[0].piece)+' nog een goed veld?'","sq(hurt[0].i)+' पर तुम्हारा '+names[hurt[0].piece]+' जल्द ही मुश्किल में आ सकता है। क्या उसके पास कोई अच्छा खाना बचा है?'"],
["consequence=duelReactie(after,reply)","consequence=duelReactie(after,reply)"],
["duelFoe(d)+' wint'","duelFoe(d)+' की जीत'"],
["(score.value>0?own:lo)+' kan volgens Stockfish mat geven in '+n+' '+(n===1?'zet':'zetten')+'.'","'Stockfish के हिसाब से '+(score.value>0?own:lo)+' '+n+' चाल में मात दे सकता है।'"],
["(score.value>0?own:lo)+' heeft een voordeel van '+points+' '+(points==='1,0'?'punt':'punten')+'.'","(score.value>0?own:lo)+' '+points+' अंक आगे है।'"],
["'De nieuwe berekening beoordeelt deze oefenzet '+points+' '+(points==='1,0'?'punt':'punten')+' lager.'","'नए हिसाब में यह चाल '+points+' अंक कम आँकी गई है।'"],
["'Verbetering: '+points+' '+(points==='1,0'?'punt':'punten')+' ten opzichte van je partijzet.'","'सुधार: बाज़ी वाली चाल से '+points+' अंक बेहतर।'"],
["score.value>0?'mat in '+score.value:score.value<0?'mat tegen in '+Math.abs(score.value):'schaakmat'","score.value>0?score.value+' चाल में मात':score.value<0?Math.abs(score.value)+' चाल में मात का ख़तरा':'शह और मात'"],
["'Zet van '+foeShort(reviewGame)","foeShort(reviewGame)+' की चाल'"],
["'De zet van '+foeShort(d)","foeShort(d)+' की चाल'"],
["'Zet '+Math.ceil(n/2)+' · '","'चाल '+Math.ceil(n/2)+' · '"],
["where='Je '+names[type(start.b[m.f])]+' op '+sq(m.f)+' '","where=sq(m.f)+' पर तुम्हारा '+names[type(start.b[m.f])]+' '"],
["where+'kan de partij beslissen!'","where+'बाज़ी का फ़ैसला कर सकता है!'"],
["'Je staat schaak. '+where+'kan helpen.'","'तुम्हें शह है। '+where+'मदद कर सकता है।'"],
["where+'kan iets slaan.'","where+'कुछ मार सकता है।'"],
["where+'wordt aangevallen.'","where+'ख़तरे में है।'"],
["where+'kan een van mijn stukken aanvallen.'","where+'सामने वाले के किसी मोहरे पर हमला कर सकता है।'"],
["where+'kan beter staan.'","where+'इससे अच्छी जगह जा सकता है।'"],
["'Kijk eens naar je '+name","'अपने '+name+' को देखो'"],
];
export const P2=[
["hour:'2-digit',minute","hourCycle:'h23',hour:'2-digit',minute"],
["names[type(b[t])]+' '+sq(t)+' valt '+names[type(b[i])]+' '+sq(i)+' aan.'","sq(t)+' वाला '+names[type(b[t])]+' '+sq(i)+' वाले '+names[type(b[i])]+' पर हमला कर रहा है।'"],
["sq(f)+' naar '+sq(t)","sq(f)+' → '+sq(t)"],
["'Schaakmat: geen legale verdediging.'","'शह और मात: बचने का कोई रास्ता नहीं।'"],
["'Probeer '+families.find(f=>f.id===opening.family).title+': '+opening.plan","families.find(f=>f.id===opening.family).title+' आज़माओ: '+opening.plan"],
["withArticle=t=>(t==='N'?'het ':'de ')+names[t]","withArticle=t=>names[t]"],["pronoun=t=>t==='N'?'het':t==='Q'?'ze':'hij'","pronoun=t=>'वह'"],
["'+good+' van je '+ready.length+' zetten</strong> '+(good===1?'was':'waren')+' goed tot sterk'+(bad.length?', bij '+bad.length+(bad.length===1?' zet':' zetten')+' was er een duidelijk betere keuze.':'. Een grote fout zag ik niet. Knap!')+'","तुम्हारी '+ready.length+' में से '+good+' चालें</strong> अच्छी या दमदार थीं'+(bad.length?'; '+bad.length+' बार इससे साफ़ बेहतर चाल थी।':'। कोई बड़ी ग़लती नहीं दिखी। कमाल!')+'"],
["In je partijen zag ik al '+pattern.n+' momenten rond <strong>'+esc(moduleFor(pattern.id).short.toLowerCase())+'</strong>. Daar valt voor jou het meest te winnen.","तुम्हारी बाज़ियों में यह विषय '+pattern.n+' बार आया: <strong>'+esc(moduleFor(pattern.id).short)+'</strong>। सबसे ज़्यादा फ़ायदा तुम्हें यहीं मिलेगा।"],
["aria-label=\"Tik '+esc(foeShort(d))+' aan\"","aria-label=\"'+esc(foeShort(d))+' को छुओ\""],
["'Daag '+foeShort({bot:nextBot})+' uit'","foeShort({bot:nextBot})+' को ललकारो'"],
["'<p>'+side+' kan je meteen schaakmat zetten. Wil je je zet terugnemen?</p>'","'<p>'+side+' तुम्हें तुरंत मात दे सकता है। अपनी चाल वापस लेनी है?</p>'"],
["foeShort(d)+' is aan zet'","foeShort(d)+' की बारी'"],
["foeShort(d)+' denkt na…'","foeShort(d)+' सोच में…'"],
["'In de berekende varianten heb je na '+(n/2)+' '+(n===2?'zet':'zetten')+' van elke kant met de betere zet '+difference+' materiaalpunten meer dan met je partijzet.'","'हिसाब के मुताबिक़, दोनों ओर से '+(n/2)+' चाल के बाद बेहतर चाल से तुम्हारे पास '+difference+' अंक ज़्यादा होते।'"],
["'Stockfish verwacht als sterkste antwoord: '+bad.text[1]+'.'","'Stockfish के हिसाब से सबसे दमदार जवाब: '+bad.text[1]+'।'"],
["'Deze zet leidt volgens Stockfish tot '+partyEvaluation(reference.score)+'.'","'Stockfish के हिसाब से इस चाल का नतीजा: '+partyEvaluation(reference.score)+'।'"],
["'Op '+good.text[1]+' '+(good.text[2]?'is '+good.text[2]+' een sterk vervolg.':'behoud je een betere evaluatie.')+' '","good.text[1]+' के बाद '+(good.text[2]?good.text[2]+' दमदार जवाब है।':'भी तुम्हारी स्थिति बेहतर रहती है।')+' '"],
["l.first+' van '+l.cards.length+' meteen gevonden'","l.cards.length+' में से '+l.first+' पहली बार में मिल गए'"],
["'Probeer het stuk op '+sq(best.f)+'.'","sq(best.f)+' वाला मोहरा आज़माओ।'"],
["'Stockfish verwacht '+describem(next,reply)+'.'","'Stockfish को यह जवाब लगता है: '+describem(next,reply)+'।'"],

["'Je hebt '+n+' stellingen om opnieuw te proberen. Kijk eerst naar dreigingen en ongedekte stukken.'","'तुम्हारे पास फिर से आज़माने को '+n+' स्थितियाँ हैं। पहले धमकियाँ और बिना बचाव वाले मोहरे देखो।'"],
["' Nu ben je op weg naar de rang van '+st.T.ranks[st.next.rank].name.toLowerCase()+'! '","' अब तुम्हारा अगला पद: '+st.T.ranks[st.next.rank].name+'! '"],
["'Vanaf vandaag ben je '+rank.name+'!'","'आज से तुम '+rank.name+' हो!'"],
["'‘'+s.title+'’ zit in je rugzak.'","'‘'+s.title+'’ पूरा हुआ।'"],
["<p>heeft behaald. '+esc(rank.done)","<p>'+esc(rank.done)"],
["n+(n===1?' stelling':' stellingen')+' juist'","n+' स्थितियाँ सही'"],
["'Een nieuw record! Je vorige was '+before+'.'","'नया रिकॉर्ड! पिछला था '+before+'।'"],
["'Je record blijft '+before+'. '","'तुम्हारा रिकॉर्ड अब भी '+before+' है। '"],
["'<strong>'+best+'</strong> is jouw record'","'तुम्हारा रिकॉर्ड: <strong>'+best+'</strong>'"],
["words=(paused?'Voor je volgende ronde stel ik ':'Ik stel ')+recommended.short+' voor. Wil je liever iets anders? Kies dan hieronder.'","words=(paused?'अगले दौर के लिए मेरा सुझाव: ':'मेरा सुझाव: ')+recommended.short+'। कुछ और करना है? तो नीचे चुनो।'"],
["'Los '+TARGET+' verschillende stellingen op met je eerste zet, zonder hint.'","TARGET+' अलग-अलग स्थितियाँ पहली ही चाल में, बिना इशारे के हल करो।'"],
["<p>Los per thema '+TARGET+' verschillende stellingen op met je eerste zet, zonder hint.</p>","<p>हर विषय की '+TARGET+' अलग-अलग स्थितियाँ पहली ही चाल में, बिना इशारे के हल करो।</p>"],
["'Penning: '+names[type(b[middle[0]])]+' '+sq(middle[0])+' staat op de lijn naar de koning '+sq(kingIndex)+'.'","'पिन: '+sq(middle[0])+' वाला '+names[type(b[middle[0]])]+' '+sq(kingIndex)+' वाले राजा की लाइन में है।'"],
["'Het gepende stuk op '+sq(middle[0])+'.'","sq(middle[0])+' पर पिन हुआ मोहरा।'"],
["'Het bedreigde stuk staat veilig op '+sq(safe)+': het wordt niet meer aangevallen.'","'मोहरा '+sq(safe)+' पर सुरक्षित है: उस पर अब हमला नहीं है।'"],
["sq(t)+' is veilig voor een onmiddellijke legale terugslag.'","sq(t)+' पर तुरंत वापस नहीं मारा जा सकता।'"],
["names[type(b[i])][0].toUpperCase()+names[type(b[i])].slice(1)+' '+sq(i)+' geeft schaak op '+sq(kingIndex)+'.'","sq(i)+' वाला '+names[type(b[i])]+' '+sq(kingIndex)+' पर शह दे रहा है।'"],
["'Pas op: '+describem(n,mateReply)+' is onmiddellijk schaakmat.'","'सावधान: '+describem(n,mateReply)+' से तुरंत मात हो जाती है।'"],
["'Je geeft schaak, maar het is geen mat. De tegenstander kan bijvoorbeeld '+describem(n,replies[0])+' spelen.'","'शह तो है, पर मात नहीं। सामने वाला यह चल सकता है: '+describem(n,replies[0])+'।'"],
["'Na deze zet ontsnapt je tegenstander met '+describem(n,escape)+'. Zoek een zet die ook dat onmogelijk maakt.'","'इस चाल के बाद सामने वाला ऐसे बच निकलता है: '+describem(n,escape)+'। ऐसी चाल ढूँढो जो यह रास्ता भी बंद कर दे।'"],
["'Je stuk kan op '+sq(target)+' geslagen worden met '+describem(n,recapture)+'. Win je dat verlies terug? Reken verder.'","'तुम्हारा मोहरा '+sq(target)+' पर मारा जा सकता है: '+describem(n,recapture)+'। क्या बदले में कुछ मिलेगा? आगे हिसाब लगाओ।'"],
["'Na deze slag kan de tegenstander direct terugslaan met '+describem(n,recapture)+'.'","'इसके बाद सामने वाला तुरंत वापस मार सकता है: '+describem(n,recapture)+'।'"],
["'Het bedreigde stuk op '+sq(at)+' wordt nog aangevallen door '+names[type(n.b[attacker])]+' op '+sq(attacker)+'.'","sq(at)+' वाले मोहरे पर अब भी हमला है: '+sq(attacker)+' वाला '+names[type(n.b[attacker])]+' उसे मार सकता है।'"],
["'De tegenstander kan jouw stuk meteen slaan met '+describem(n,recapture)+'.'","'सामने वाला तुम्हारा मोहरा तुरंत मार सकता है: '+describem(n,recapture)+'।'"],
["'De tegenstander kan je paard meteen slaan met '+describem(n,recapture)+'.'","'सामने वाला तुम्हारा घोड़ा तुरंत मार सकता है: '+describem(n,recapture)+'।'"],
["'De nieuwe dame kan onmiddellijk worden geslagen met '+describem(n,recapture)+'.'","'नया वज़ीर तुरंत मारा जा सकता है: '+describem(n,recapture)+'।'"],
["'Kijk eens naar je '+piece+' op '+sq(from)+'. Wat kan '+pronoun(t)+' doen?'","sq(from)+' वाले अपने '+piece+' को देखो। वह क्या कर सकता है?'"],
["'Zet je '+piece+' op het gemarkeerde veld en kijk wat er dan verandert.'","'अपने '+piece+' को निशान वाले खाने पर रखो और देखो कि क्या बदलता है।'"],
["if(piece==='N')text=text.replace(/\\b([Dd])e paard/g,(_,c)=>c==='D'?'Het paard':'het paard').replace(/\\b([Dd])ie paard/g,'$1at paard').replace(/\\b(trouw|klein|onbewaakt|echt)e paard/g,'$1 paard');","text=hiFix(text);"],
[".toFixed(1).replace('.',',')",".toFixed(1)"],["points==='0,0'","points==='0.0'"],
["'nl-BE'","'hi-IN-u-nu-latn'"],
];

/* Kinderversie: grote plaatjes, weinig tekst, menu met vijf knoppen. */
/* Ontdek: weinig tekst, veel prent. Alleen vaststaande feiten over spelers; nieuws komt uit news.json. */
const DISCOVER=`const facts=['घोड़ा अकेला मोहरा है जो कूद सकता है।','बिसात पर 64 खाने होते हैं।','सबसे छोटी मात सिर्फ़ दो चालों में हो जाती है।','छोटा-सा प्यादा वज़ीर बन सकता है।','पहले 4 चालों के बाद ही अरबों अलग बाज़ियाँ हो सकती हैं।','राजा कभी मारा नहीं जाता। मात होते ही खेल ख़त्म।'];let factAt=0;
function newsPage(){
 const army=[['P','पैदल'],['N','घुड़सवार'],['R','हाथी'],['Q','मंत्री']],stars=[['🏆','विश्वनाथन आनंद','5 बार विश्व चैंपियन'],['👑','डी. गुकेश','18 साल में विश्व चैंपियन, 2024'],['🌟','दिव्या देशमुख','महिला विश्व कप, 2025'],['⚡','प्रणव वेंकटेश','रैपिड विश्व चैंपियन, 2026']];
 $('#main').innerHTML='<h1 class="play-title">खोजो</h1><section class="find-card find-old"><h2>शतरंज भारत से आया!</h2><p>क़रीब 1500 साल पहले इसका नाम था <strong>चतुरंग</strong>।</p><div class="find-army">'+(()=>{const o={...pieceShapes};if(typeof indianShapes!=='undefined')Object.assign(pieceShapes,indianShapes);try{return army.map(([k,t])=>'<span>'+pieceMarkup(k)+'<b>'+t+'</b></span>').join('')}finally{Object.assign(pieceShapes,o)}})()+'</div></section>'
  +'<button id="factGo" class="find-card find-fact"><span aria-hidden="true">💡</span><span><strong>क्या तुम जानते हो?</strong><span id="factText" aria-live="polite">'+facts[factAt]+'</span></span><b aria-hidden="true">↻</b></button>'
  +'<h2 class="find-title">भारत के सितारे</h2><div class="find-stars">'+stars.map(([e,n,t])=>'<div class="find-card"><span aria-hidden="true">'+e+'</span><strong>'+n+'</strong><small>'+t+'</small></div>').join('')+'</div>'
  +'<h2 class="find-title">ताज़ा ख़बरें</h2><div class="find-news">'+freshNews(newsData.articles).map(a=>'<article class="find-card"><strong>'+esc(a.title)+'</strong><p>'+esc(a.summary)+'</p>'+newsLink(a.url,a.source)+'</article>').join('')+'</div><section class="find-card find-week">'+weeklyGame()+'</section>';
 bind('factGo',()=>{factAt=(factAt+1)%facts.length;$('#factText').textContent=facts[factAt]});
 if(!newsLoaded&&!newsLoading){newsLoading=true;fetch('./news.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject()).then(d=>{const v=cleanNews(d);if(v.articles.length)newsData=v}).catch(()=>{}).finally(()=>{newsLoaded=true;newsLoading=false;if(view==='news')newsPage()})}
}
function newsPageOld(){`;
export const HOME=[
["const links=[['home','Start','♞'],['rijk','Avontuur','⚔'],['duel','Partij','♚'],['beginner','Leren','♟'],['training','Trainen','◎'],['news','Ontdek','✦'],['progress','Mijn voortgang','★']];","const links=[['home','होम','🏠'],['rijk','रोमांच','🗺️'],['beginner','सीखो','📖'],['duel','बाज़ी','♞'],['training','अभ्यास','🎯'],['news','खोजो','🔎'],['progress','इनाम','🏆']];"],
["(v==='progress'?'<span class=\"nav-long\">Mijn </span>voortgang':t)","t"],
["else if(view==='news')newsPage()","else if(view==='mela')melaPage();else if(view==='news')newsPage()"],
["function trackEvent(event,once=true){","function trackEvent(){}\nfunction trackEventOff(event,once=true){"],
["function home(){\n knightLook();","COACHHOME"],
["$('#main').innerHTML='<div class=\"club-home\">'+foeTabsHTML(true)+coachHTML()+","$('#main').innerHTML='<div class=\"club-home\">'+foeTabsHTML(true)+mahalHTML()+'<a class=\"day-strip\" href=\"./uitleg/puzzel-van-de-dag.html\"><b aria-hidden=\"true\">♟</b><span><strong>आज की पहेली</strong><small>तीन कोशिशें। कर पाओगे?</small></span><i aria-hidden=\"true\">›</i></a>'+weekHTML()+helpHTML()+"],
["bindCoach();bind('ridderPlay',()=>go('duel'));bind('gameGo',()=>beginner.openGame(()=>go('home')));","bindMahal();"],
["duel=null;duelOpponent=x.dataset.homeBot;go('duel');","duel=null;duelOpponent=x.dataset.homeBot;duelStart(0,'w',playPace,'',duelOpponent);nav();"],
["$('#main').innerHTML='<h1 class=\"duel-a11y-title\">Speel en leer met je coach</h1><div class=\"gamegrid duel-setup-grid\">'+opponentPickerHTML()+","if(playPage())return;$('#main').innerHTML='<h1 class=\"duel-a11y-title\">Speel en leer met je coach</h1><div class=\"gamegrid duel-setup-grid\">'+opponentPickerHTML()+"],
["()=>beginner.playGame(+x.dataset.game,()=>go('journey'))","()=>beginner.playGame(+x.dataset.game,()=>go('mela'))"],
["(book.knight&&st.track==='beter'?'':'<section class=\"panel games-corner\"","(true?'':'<section class=\"panel games-corner\""],
["/^nl[-_]BE/i","/^hi[-_]IN/i"],["/^nl/i","/^hi/i"],
["+clubFinder()",""],
["function newsPage(){",DISCOVER],
];
const own=`
/* ---- Chess Mahal ---- */
let playColor='w',playPace='manual',keuze=null;try{const v=localStorage.getItem('schaak-uitleg');if(['auto','off'].includes(v))playPace=v}catch{}
/* Hoeveel uitleg: dezelfde drie keuzes als elders, kort opgeschreven en onthouden. */
function paceHTML(){
 const h=duelSetupChoices(),t=/aria-label="([^"]*)"/.exec(h)[1];
 const naam=Object.fromEntries([...h.matchAll(/value="(\\w+)"[^>]*>([^<(（]+)/g)].map(m=>[m[1],m[2].trim()]));
 const knop=(v,inhoud,k)=>'<button class="'+k+'" data-pace="'+v+'" aria-pressed="'+(playPace===v)+'">'+inhoud+'</button>',klein=v=>knop(v,'<strong>'+naam[v]+'</strong>','coach-klein');
 return '<section class="coach-kies" role="group" aria-label="'+t+'">'+knop('manual',ridderPortrait('listen','coach-beeld')+'<span><strong>'+naam.manual+'</strong><small>'+'Ik onderbreek je bij een grote fout, vóór ik ze afstraf. Zo leer je op het moment zelf.'+'</small></span>','coach-groot')+'<div>'+klein('auto')+klein('off')+'</div></section>';
}
/* Rij onder de grote knoppen: eigen partijen en een vraag aan de coach. */
function helpHTML(){
 const cards=readyPartyReviewCards().length;
 return '<div class="mentor-dock home-extra"><button id="ownGo" class="mentor-tile"'+(cards||gameArchive().length?'':' hidden')+'><span class="mentor-icon" aria-hidden="true">♟</span><span><strong>'+(cards?'Leer uit je eigen partijen':'Mijn partijen')+'</strong>'+(cards?'<small>'+(cards===1?'1 stelling staat klaar':cards+' stellingen staan klaar')+'</small>':'')+'</span><span aria-hidden="true">›</span></button>'+'<button id="mentorAsk" class="mentor-tile" aria-expanded="false" aria-controls="mentorTalk"><span class="mentor-icon" aria-hidden="true">?</span><span><strong>Vraag het De Ridder</strong></span><span aria-hidden="true">›</span></button></div><div id="mentorTalk" hidden class="mentor-talk"><div id="mentorAnswer" aria-live="polite"></div><div class="mentor-questions">'+btn('askPlan','Wat oefen ik best?','secondary')+btn('askMistakes','Hoe leer ik uit fouten?','secondary')+btn('askOpening','Welke opening kies ik?','secondary')+btn('askPlay','Hoe speel ik rustiger?','secondary')+'</div><p class="mentor-note">Mijn tips gebruiken je oefenresultaten en lokale schaaklogica. Geen externe chatdienst.</p>'+soundButton('soundHome')+'</div>';
}
function mahalHTML(){
 const st=journeyState(),dubbed=!!journeyBook().knight&&justDubbed,hello=dubbed?'Het hele hof daagt je uit. Wie neem jij eerst?':['आओ, खेलते हैं!','आज क्या सीखें?','तैयार हो?','शाबाश, तुम आ गए!'][Math.floor(Math.random()*4)];justDubbed=false;
 const p=(id,img,t,s,k)=>'<button id="'+id+'" class="pic-tile '+k+'"><span class="pic-art">'+img+'</span><strong>'+t+'</strong><small>'+s+'</small></button>',b=x=>'<img src="assets/bots/'+x+'-blij.svg" alt="" width="200" height="200">';
 return '<section class="mahal-hero"><h1>शतरंज महल</h1><div class="mahal-coach">'+ridderPortrait('pleased','mentor-portrait')+'<p class="mahal-say">'+hello+'</p></div></section>'
  +'<div class="pic-grid">'+p('mLearn',b('oehoe'),'सीखो',st.started?'आगे बढ़ो':'पहली चाल से','k1')+p('mPlay',b('vonk'),'खेलो',duel&&!duel.over?'बाज़ी जारी है':'विक्रम और दोस्त','k2')+p('mPuzzle',b('bliep'),'पहेली','रोज़ की पाँच','k3')+p('mMela',b('kwak'),'मेला','छोटे खेल','k4')+'</div>';
}
function bindMahal(){bindCoach();bind('mLearn',()=>{beginner.reset();go('journey')});bind('mPlay',()=>go('duel'));bind('mPuzzle',()=>continuation()?resume():startDaily());bind('mMela',()=>go('mela'))}
function melaPage(){
 $('#main').innerHTML='<section class="panel games-corner mela">'+beginner.gamesHTML()+'</section>';
 document.querySelectorAll('[data-game]').forEach(x=>x.onclick=()=>beginner.playGame(+x.dataset.game,()=>go('mela')));
}
function playPage(){
 const stars=['आसान','ठीक-ठाक','कठिन','बहुत कठिन'],lv=duelOrder,rec=recommendedDuelLevel();
 $('#main').innerHTML='<h1 class="play-title">किससे खेलोगे?</h1>'
  +'<div class="color-pick" role="group" aria-label="मेरा रंग"><span>मेरा रंग</span>'+[['w','सफ़ेद','K'],['b','काला','k']].map(([c,t,k])=>'<button data-color="'+c+'" aria-pressed="'+(playColor===c)+'" aria-label="'+t+'">'+pieceMarkup(k)+'<b>'+t+'</b></button>').join('')+'<button id="setPick" class="set-pick" aria-label="मोहरे बदलो">'+pieceMarkup('R')+pieceMarkup('B')+'<b>↻</b></button></div>'+paceHTML()
  +'<section class="sheru-card zelf"><div><h2>विक्रम उस्ताद</h2><div class="level-pick">'+lv.map((i,n)=>'<button data-level="'+i+'" aria-pressed="false" title="'+esc(duelLevels[i].desc)+'"><span aria-hidden="true">'+'⭐'.repeat(n+1)+'</span>'+(stars[n]||esc(duelLevels[i].name))+'</button>').join('')+'</div></div></section>'
  +foeTabsHTML()+'<div class="opponent-grid big">'+foes().map(id=>'<button data-opponent="'+id+'" title="'+esc(bots[id].about)+'">'+botFace(id)+(botBeaten(id)?'<span class="bot-won" role="img" aria-label="हरा दिया">♛</span>':'')+'<strong>'+esc(bots[id].short||bots[id].name)+'</strong>'+botStars(bots[id].stars)+'</button>').join('')+'</div>'
  +'<a class="vriend-kaart" href="./uitleg/schaken-met-een-vriend.html"><span aria-hidden="true">'+pieceMarkup('N')+pieceMarkup('n')+'</span><span><strong>'+'Speel met een vriend'+'</strong><small>'+'Stuur een link en speel samen schaak. Gratis, zonder account en zonder chat.'+'</small></span><b aria-hidden="true">›</b></a>'
  +(isKnight()?'<div class="pic-grid two"><button id="joustStart" class="pic-tile k3"><span class="pic-emoji">🪁</span><strong>पतंग का पेंच</strong><small>तीन पतंगें</small></button><button id="finalStart" class="pic-tile k2"><span class="pic-emoji strijd"></span><strong>महामुक़ाबला</strong><small>विक्रम, पूरी ताक़त</small></button></div>':'')
  +(gameArchive().length?'<details class="my-games"><summary>मेरी बाज़ियाँ</summary>'+duelHistoryHTML()+'</details>':'')+'<p class="play-foot">'+soundButton('soundSetup')+'<span>Je tegenstander speelt automatisch. De analyse volgt na de partij. De schaakengine is gebaseerd op Stockfish. <a href="./vendor/stockfish/NOTICE.txt" target="_blank" rel="noopener noreferrer">Technische credits en licentie</a>. Speelsterktes zijn indicatief.</span></p>'
  +'<div class="start-balk"><span id="keuzeBeeld"></span><span class="start-wie"><strong id="keuzeNaam"></strong><small id="keuzeUitleg"></small></span><button id="startPartij">'+'Start de partij'+'</button></div>';
 document.querySelectorAll('[data-color]').forEach(x=>x.onclick=()=>{playColor=x.dataset.color;document.querySelectorAll('[data-color]').forEach(y=>y.setAttribute('aria-pressed',String(y===x)))});
 document.querySelectorAll('[data-pace]').forEach(x=>x.onclick=()=>{playPace=x.dataset.pace;try{localStorage.setItem('schaak-uitleg',playPace)}catch{}document.querySelectorAll('[data-pace]').forEach(y=>y.setAttribute('aria-pressed',String(y===x)))});
 /* Eerst kiezen, dan starten. */
 if(!keuze||keuze.id!=='ridder'&&!foes().includes(keuze.id))keuze={id:'ridder',level:rec};
 const toonKeuze=()=>{
  document.querySelectorAll('[data-level]').forEach(x=>x.setAttribute('aria-pressed',String(keuze.id==='ridder'&&+x.dataset.level===keuze.level)));
  document.querySelectorAll('[data-opponent]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.opponent===keuze.id)));gezichten(saidBy);
  const bot=keuze.id!=='ridder',niveau=document.querySelector('[data-level][aria-pressed=true]'),kleur=document.querySelector('[data-color][aria-pressed=true]').textContent.trim();
  $('#keuzeBeeld').innerHTML=bot?botFace(keuze.id):'';$('#keuzeNaam').textContent=bot?(bots[keuze.id].short||bots[keuze.id].name):document.querySelector('.sheru-card h2').textContent;
  $('#keuzeUitleg').textContent=(niveau?niveau.lastChild.textContent+' · ':'')+(sterkteVan(bot?keuze.id:'r'+keuze.level)||'')+' · '+kleur+' · '+document.querySelector('[data-pace][aria-pressed=true] strong').textContent;
 };
 document.querySelectorAll('[data-level]').forEach(x=>x.onclick=()=>{keuze={id:'ridder',level:+x.dataset.level};toonKeuze()});
 document.querySelectorAll('[data-opponent]').forEach(x=>x.onclick=()=>{keuze={id:x.dataset.opponent,level:0};toonKeuze()});
 document.querySelectorAll('[data-color],[data-pace]').forEach(x=>x.addEventListener('click',toonKeuze));
 bind('startPartij',()=>{duelOpponent=keuze.id;if(keuze.id==='ridder')duelStart(keuze.level,playColor,playPace);else duelStart(0,playColor,playPace,'',keuze.id);nav()});toonKeuze();
 bind('setPick',()=>{setPieces(!indianSet);duelPage()});bind('joustStart',startJoust);bind('finalStart',startFinal);bindFoeTabs(duelPage);bindSoundToggles();bindDuelHistory();stockfish.warmup().catch(()=>{});return true;
}
function home(){
 knightLook();`;
HOME.find(x=>x[1]==='COACHHOME')[1]=own;
/* De weg: elk soort stap krijgt een echt plaatje. */
HOME.push(["if(modules.some(m=>m.id===s.theme))return roleFace('adventure '+s.theme);","if(s.theme)return pathPic(s,'♟');"],[/return '<span class="path-glyph" aria-hidden="true">'\+glyph\+'<\/span>';/,"return pathPic(s,glyph);"],["function journeyPathHTML(own,next){",`
function pathPic(s,glyph){
 const P=p=>'<span class="path-piece">'+pieceMarkup(p)+'</span>',sid=!/^[kv]/.test(s.id)||s.id==='vork'||s.id==='verborgen'?s.id:s.opening?(isKnight()?'repertoire':'opening'):s.own?'eigen':{vision:'speuren',defense:'redden',fork:'vork',pin:'penning',mate:'matin1',endgame:'eindspel',mate2:'mat2a',tactic:'combia'}[s.theme]||s.id,
  stuk={schaak:'K',speuren:'Q',redden:'R',penning:'B',toets:'Q',eigen:'P',combia:'N',combib:'n',koningsaanval:'Q',opening:'P',repertoire:'p',kentekens:'K'}[sid]||(s.steek?'N':'K'),E=e=>isKnight()?P(stuk):'<span class="path-emoji" aria-hidden="true">'+e+'</span>';
 const by={bord:P('K'),stukken:P('R'),slaan:P('B'),schaak:E('🛡️'),mat:P('k'),start:P('N'),speuren:E('🔍'),redden:E('🛟'),matin1:P('q'),vork:P('n'),penning:E('📌'),eindspel:P('P'),toets:E('🏛️'),eigen:E('🩹'),mat2a:P('k'),combia:E('🧠'),mat2b:P('K'),combib:E('🚀'),verborgen:P("b"),lokwegneem:P("q"),tussenrij:P("r"),koningsaanval:E("🔥"),koningpion:P("K"),opening:E('🚪'),repertoire:E('🗝️'),kentekens:E('🏅')};
 return s.steek?E('🐎'):s.kroon?E('👑'):by[sid]||(s.review?E('🔁'):'<span class="path-glyph" aria-hidden="true">'+glyph+'</span>');
}
function journeyPathHTML(own,next){`]);
/* Kermis: een klein bordje toont meteen wat je moet doen. */
export const KERMIS=[["function gamesHTML(){",`function gamePic(id,q){
 const P=p=>pieceMarkup(p),cells=Array(9).fill(''),E=e=>'<b class="mini-emoji">'+e+'</b>';
 if(q.kind==='coords'){cells[4]=E('🛸')}
 else if(q.kind==='hunt'){const [mode,r]=huntLevels[id],list=r[0].split('|')[0].split(' ').map(x=>x[2]),hero=list.find(x=>x===x.toUpperCase()&&x!=='P')||'P';cells[6]=P(hero);
  if(mode==='eat'){cells[2]=P('p');cells[4]=P('n');cells[0]=E('😋')}else if(mode==='sneak'){cells[2]=E('⭐');cells[1]=P('r')}else{cells[2]=E('⭐');cells[0]=E('⭐')}}
 else if(id==='mat'){cells[1]=P('k');cells[4]=P('Q');cells[2]=E('💥')}
 else if(id==='beginstelling'){cells[4]=P('P');cells[6]=P('N');cells[8]=P('B')}
 else{cells[6]=P('K');cells[8]=P('R');cells[7]=E('↔️')}
 return '<span class="mini-board" aria-hidden="true">'+cells.map((c,i)=>'<span class="'+(i%2?'d':'l')+'">'+c+'</span>').join('')+'</span>';
}
function gamesHTML(){`],["<img src=\"assets/bots/'+guests[x.id][0]+(full?'-blij':'')+'.svg\" alt=\"\" width=\"200\" height=\"200\" loading=\"lazy\">","'+gamePic(x.id,q)+'"]];

/* Uitdaging van de dag en partijen op de weg beginnen meteen, met de juiste tegenstander en sterkte. */
HOME.push(["duel=null;go('duel');duelOpponent=id;duelOpponentPick(id);","duel=null;duelOpponent=id;duelStart(0,playColor,playPace,'',id);nav();showTop();"],
 ["  duel=null;go('duel');\n  duelOpponent=s.foe?","  if(s){const foe=s.foe?foeLike(s.foe):'',want=s.win||s.min||0;duel=null;duelOpponent=foe||'ridder';duelStart(foe?0:s.proof?recommendedDuelLevel():duelOrder[want],playColor,s.coach?'manual':playPace,'',foe);nav();showTop();return}\n  duel=null;go('duel');\n  duelOpponent=s.foe?"]);

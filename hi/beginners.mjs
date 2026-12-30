/* Schaakacademie.be — rustige, originele basislessen. Geen effecten op XP of toetsen. */
import {huntLevels,huntMoves,huntStart,huntStep,danger,par} from './lesspellen.mjs?v=1';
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
 {id:'bord',title:'बिसात और मोहरे',icon:'♟',intro:'शतरंज की बिसात पर 64 छोटे-छोटे खाने होते हैं। पहली चाल हमेशा सफ़ेद चलता है। a से h तक के अक्षर और 1 से 8 तक के अंक बताते हैं कि कौन-सा मोहरा कहाँ है। दाईं ओर सबसे नीचे का खाना हल्के रंग का होता है।',rule:'हर खाने का एक अक्षर और एक अंक होता है। सफ़ेद वज़ीर हल्के खाने से शुरू करता है और काला वज़ीर गहरे खाने से।',items:[
 tap(START,'e1 पर खड़े सफ़ेद राजा को छुओ या उस पर क्लिक करो।','e1','सफ़ेद राजा सबसे नीचे वाली पंक्ति में, वज़ीर के बगल में खड़ा है।','सफ़ेद राजा e1 से शुरू करता है।'),
 tap(START,'सफ़ेद वज़ीर को छुओ या उस पर क्लिक करो।','d1','वज़ीर को राजा के बगल में, हल्के खाने पर ढूँढो।','सफ़ेद वज़ीर हल्के खाने d1 से शुरू करता है। काला वज़ीर गहरे खाने d8 से शुरू करता है।'),
 quiz('पहली चाल कौन-सा रंग चलता है?',['सफ़ेद','काला','सबसे छोटा खिलाड़ी'],0,'याद करो: शुरुआत कौन करता है?','पहली चाल हमेशा सफ़ेद की होती है। उसके बाद सफ़ेद और काला बारी-बारी से चलते हैं।') ]},
 {id:'toren',title:'हाथी',icon:'♜',intro:'हाथी सीधा चलता है: आगे, पीछे, बाएँ या दाएँ। रास्ते में कोई मोहरा न हो तो वह जितना चाहे उतना दूर जा सकता है।',rule:'हाथी सीधी लाइन में चलता है, तिरछा कभी नहीं।',items:[
 move(mini({d4:'R'}),'सफ़ेद हाथी को d4 से d7 पर ले जाओ।','d4d7','d अक्षर वाले खानों पर ही रहो।','हाथी सीधे ऊपर तीन खाने चलता है।'),
 move(mini({b3:'R'}),'हाथी को g3 पर ले जाओ।','b3g3','उसी पंक्ति में दाईं ओर जाओ।','रास्ता ख़ाली हो तो हाथी बाएँ-दाएँ भी जा सकता है।'),
 move(mini({d4:'R',d6:'P',g4:'p'}),'अपने हाथी से काले प्यादे को मारो।','d4g4','हाथी के ऊपर एक सफ़ेद प्यादा रास्ता रोके खड़ा है। दाईं ओर देखो।','हाथी g4 पर खड़े काले प्यादे को मार लेता है। वह सफ़ेद प्यादे के ऊपर से कूद नहीं सकता।') ]},
 {id:'loper',title:'ऊँट',icon:'♝',intro:'ऊँट तिरछा चलता है। बिसात की ऐसी तिरछी लाइन को विकर्ण कहते हैं। रास्ता ख़ाली हो तो ऊँट जितना चाहे उतना दूर जा सकता है।',rule:'ऊँट हमेशा एक ही रंग के खानों पर रहता है।',items:[
 move(mini({h8:'',h7:'k',d4:'B'}),'ऊँट को f6 पर ले जाओ।','d4f6','ऊपर दाईं ओर दो खाने तिरछे जाओ।','ऊँट d4 से f6 तक एक सीधी तिरछी लाइन में जाता है।'),
 move(mini({b2:'B',h8:'',g8:'k'}),'ऊँट को e5 पर ले जाओ।','b2e5','c3, d4 और e5 वाली लाइन पर चलो।','ऊँट उसी रंग पर रहता है।'),
 move(mini({c3:'B',e5:'p',b4:'P',h8:'',g8:'k'}),'ऊँट से काले प्यादे को मारो।','c3e5','अपने ऊँट से तिरछा देखो। क्या काले प्यादे तक रास्ता ख़ाली है?','ऊँट e5 पर खड़े प्यादे को मारता है। वह b4 पर खड़े सफ़ेद प्यादे के ऊपर से कूद नहीं सकता।') ]},
 {id:'dame',title:'वज़ीर',icon:'♛',intro:'वज़ीर, हाथी की तरह भी चल सकता है और ऊँट की तरह भी: सीधा या तिरछा। वह जितना चाहे उतना दूर जा सकता है, पर दूसरे मोहरों के ऊपर से कूद नहीं सकता।',rule:'सीधा या तिरछा, पर रास्ता ख़ाली होना चाहिए।',items:[
 move(mini({c3:'Q',h8:'',h7:'k'}),'वज़ीर को f6 पर ले जाओ।','c3f6','वज़ीर, ऊँट की तरह तिरछा चल सकता है।','वज़ीर तीन खाने तिरछा चलता है।'),
 move(mini({d3:'Q'}),'वज़ीर को d7 पर ले जाओ।','d3d7','वज़ीर, हाथी की तरह सीधा चल सकता है।','वज़ीर सीधे ऊपर भी जा सकता है।'),
 move(mini({c4:'Q',f4:'n',c5:'P'}),'काले घोड़े को मारो।','c4f4','उसी पंक्ति में दाईं ओर देखो।','वज़ीर किसी के ऊपर से कूदे बिना f4 पर खड़े घोड़े को मारता है।') ]},
 {id:'paard',title:'घोड़ा',icon:'♞',intro:'घोड़ा ढाई घर चलता है: दो खाने सीधे और फिर एक खाना बगल में, अंग्रेज़ी के L की तरह। दूसरे मोहरों के ऊपर से सिर्फ़ यही कूद सकता है।',rule:'दो खाने सीधे, एक बगल में। घोड़ा हमेशा दूसरे रंग के खाने पर पहुँचता है।',items:[
 move(mini({d4:'N'}),'d4 से f5 पर कूदो।','d4f5','दो दाईं ओर और एक ऊपर।','यह रही ढाई घर की छलाँग: दो खाने और फिर एक।'),
 move(mini({g1:'N',g2:'P',f2:'P',h2:'P'}),'सफ़ेद घोड़े से f3 पर कूदो।','g1f3','दो ऊपर और एक बाईं ओर।','घोड़ा प्यादों के ऊपर से कूद सकता है।'),
 move(mini({d4:'N',f5:'r',d6:'p',e5:'p'}),'अपने घोड़े से काले हाथी को मारो।','d4f5','दो खाने दाईं ओर और एक ऊपर गिनो।','घोड़ा f5 पर खड़े काले हाथी को मारता है। वह दूसरे मोहरों के ऊपर से कूद सकता है।') ]},
 {id:'koning',title:'राजा',icon:'♚',intro:'राजा एक खाना चलता है, सीधा या तिरछा। वह ऐसे खाने पर कभी नहीं जा सकता जहाँ उस पर हमला हो। इसीलिए दो राजा कभी अगल-बगल खड़े नहीं हो सकते।',rule:'हर चाल में एक खाना, और वह भी सुरक्षित।',items:[
 move(P({e3:'K',h8:'k'}),'राजा को e4 पर ले जाओ।','e3e4','सीधे ऊपर एक खाना।','e4 ख़ाली है और उस पर कोई हमला नहीं है।'),
 move(P({e3:'K',h8:'k',f5:'r'}),'राजा को d4 पर ले जाओ।','e3d4','काला हाथी f-लाइन के खानों पर हमला कर रहा है। कोई दूसरा खाना देखो।','d4 पर राजा सुरक्षित है। काला हाथी f3 और f4 पर हमला कर रहा है।'),
 quiz('क्या दोनों राजा अगल-बगल खड़े हो सकते हैं?',['हाँ','नहीं'],1,'राजा अपने चारों ओर के खानों पर हमला करता है।','नहीं: तब हर राजा दूसरे राजा पर हमला कर रहा होता।') ]},
 {id:'pion',title:'प्यादा',icon:'♟',intro:'सफ़ेद प्यादा पंक्ति 8 की ओर बढ़ता है और काला पंक्ति 1 की ओर। प्यादा एक ख़ाली खाना आगे जाता है। अपनी पहली चाल में वह दो खाने भी जा सकता है, अगर दोनों ख़ाली हों। प्यादा एक खाना तिरछा आगे मारता है।',rule:'सीधा आगे चलो, तिरछा आगे मारो। पीछे कभी नहीं।',items:[
 move(mini({e2:'P'}),'सफ़ेद प्यादे को दो खाने आगे बढ़ाओ।','e2e4','सफ़ेद प्यादा अभी अपने शुरुआती खाने पर है। पहली चाल दो खानों की हो सकती है।','e2-e4 चल सकते हैं, क्योंकि e3 और e4 ख़ाली हैं।'),
 move(mini({d4:'P',e5:'n',d5:'p'}),'प्यादे से काले घोड़े को मारो।','d4e5','प्यादा तिरछा मारता है, सीधा नहीं।','प्यादा e5 पर मारता है। d5 पर खड़ा काला प्यादा सीधा रास्ता रोक रहा है।'),
 move(mini({d7:'p'},'b'),'काले प्यादे को दो खाने आगे बढ़ाओ।','d7d5','काला प्यादा पंक्ति 1 की ओर बढ़ता है।','काला प्यादा अपनी पहली चाल में d7 से d5 जा सकता है, क्योंकि d6 और d5 ख़ाली हैं।') ]},
 {id:'materiaal',title:'मारना और मोहरों का मोल',icon:'♜',intro:'मारने का मतलब है अपने मोहरे को सामने वाले के मोहरे के खाने पर रखना और उसका मोहरा हटा देना। मोहरों की तुलना के लिए हम अंक गिनते हैं: प्यादा 1, घोड़ा 3, ऊँट 3, हाथी 5 और वज़ीर 9। सामने वाले के राजा को कभी नहीं मारा जा सकता।',rule:'पहले देख लो कि मारने के बाद तुम्हारा मोहरा सुरक्षित रहेगा या नहीं।',items:[
 move(mini({b3:'R',b6:'n'}),'अपने हाथी से काले घोड़े को मारो।','b3b6','हाथी सीधे ऊपर जाता है।','तुमने 3 अंक का घोड़ा जीत लिया। काला तुम्हारे हाथी को तुरंत वापस नहीं मार सकता।'),
 quiz('सबसे ज़्यादा मोल किस मोहरे का है?',['घोड़ा','हाथी','प्यादा'],1,'सोचो कि हर मोहरा कितने अंक का है।','हाथी 5 अंक का है, घोड़ा 3 का और प्यादा 1 का।'),
 move(mini({d4:'Q',g4:'r',d2:'p',h8:'',h7:'k'}),'सबसे ज़्यादा अंकों वाला मोहरा मारो, पर तुम्हारा वज़ीर तुरंत नहीं मरना चाहिए।',['d4g4'],'काले हाथी और काले प्यादे के अंकों की तुलना करो।','तुम्हारा वज़ीर g4 पर खड़े हाथी को मारता है और तुरंत मारा नहीं जा सकता। तुम्हें 5 अंक मिले।') ]},
 {id:'dreiging',title:'हमला और बचाव',icon:'♝',intro:'जिस मोहरे को सामने वाला मार सकता है, उस पर हमला है। जिस मोहरे की पहरेदारी तुम्हारा कोई दूसरा मोहरा करता है और बदले में मार सकता है, उसका बचाव है। हर चाल से पहले देखो कि कौन-से मोहरे ख़तरे में हैं।',rule:'सामने वाला मेरा कौन-सा मोहरा मार सकता है?',items:[
 tap(mini({d4:'R',d7:'n',f6:'p'}),'सफ़ेद हाथी किस काले मोहरे पर हमला कर रहा है?','d7','सफ़ेद हाथी से सीधे ऊपर देखो।','सफ़ेद हाथी d7 पर खड़े काले घोड़े पर हमला कर रहा है।'),
 tap(mini({d5:'r',d2:'N',f3:'B'}),'काला हाथी किस सफ़ेद मोहरे पर हमला कर रहा है?','d2','काले हाथी से सीधे नीचे देखो।','d2 पर खड़े घोड़े पर हमला है।'),
 quiz('सफ़ेद अपने हाथी से e5 पर खड़े काले प्यादे को मारना चाहता है। तब कौन-सा काला मोहरा वापस मार सकता है?',['काला ऊँट','कोई भी नहीं','काला राजा'],0,'देखो, कौन-सा काला मोहरा तिरछा चलकर e5 पर पहुँच सकता है।','काला ऊँट e5 पर खड़े प्यादे का बचाव कर रहा है। अगर सफ़ेद ने उस प्यादे को मारा, तो ऊँट उस हाथी को मार सकता है।',mini({e2:'R',e5:'p',f6:'b'})) ]},
 {id:'veilig',title:'सुरक्षित तरीके से मोहरे जीतना',icon:'♜',intro:'कभी-कभी तुम अपना कुछ खोए बिना सामने वाले का मोहरा मार सकते हो। हमेशा देखो कि मारने के बाद तुम्हारा मोहरा सुरक्षित है।',rule:'क्या तुम यह मोहरा ऐसे मार सकते हो कि सामने वाला तुरंत वापस न मारे?',items:[
 move(mini({d4:'R',d6:'n',g4:'p',h5:'p'}),'अपना हाथी खोए बिना काले घोड़े को मारो।','d4d6','d6 पर खड़े घोड़े का बचाव नहीं है। g4 पर खड़े प्यादे का है: h5 वाला प्यादा वहाँ वापस मार सकता है।','तुम्हारा हाथी d6 पर खड़े घोड़े को सुरक्षित मार लेता है। अगर तुम इसके बदले g4 पर मारते, तो h5 वाला प्यादा वापस मार सकता था।'),
 move(mini({c3:'B',f6:'r',a5:'p',b6:'p',h8:'',h7:'k'}),'अपना ऊँट खोए बिना काले हाथी को मारो।','c3f6','अपने ऊँट से तिरछा ऊपर देखो।','तुमने 5 अंक का हाथी जीता और तुम्हारा ऊँट सुरक्षित रहा।'),
 move(mini({a1:'',b1:'K',c4:'N',e5:'q',a5:'p',b6:'p'}),'अपने घोड़े से सबसे ज़्यादा अंकों वाला मोहरा मारो। ध्यान रहे, तुम्हारा घोड़ा सुरक्षित रहे।','c4e5','जिन काले मोहरों को तुम्हारा घोड़ा मार सकता है, उनके अंकों की तुलना करो।','तुमने अपना घोड़ा खोए बिना 9 अंक का काला वज़ीर जीत लिया।') ]},
 {id:'verdedigen',title:'ख़तरे में पड़े मोहरे को बचाओ',icon:'♞',intro:'अगर सामने वाला तुम्हारा कोई मोहरा मार सकता है, तो अक्सर उसे बचाया जा सकता है। उसे सुरक्षित खाने पर ले जाओ, हमला करने वाले को मार दो या दोनों के बीच कोई मोहरा रख दो।',rule:'देखो कि कौन-सा मोहरा ख़तरे में है और क्या वह तुम्हारी चाल के बाद सुरक्षित है।',items:[
 move(mini({d4:'N',d7:'r'}),'काला हाथी तुम्हारे घोड़े पर हमला कर रहा है। अपने घोड़े को सुरक्षित खाने पर ले जाओ।',['d4b3','d4b5','d4c2','d4c6','d4e2','d4e6','d4f3','d4f5'],'तुम्हारा घोड़ा d-लाइन से कूदकर हट सकता है।','तुम्हारा घोड़ा अब d-लाइन पर नहीं है। काला हाथी उसे अब नहीं मार सकता।'),
 move(mini({b2:'B',b6:'r',h8:'',h7:'k'}),'काला हाथी तुम्हारे ऊँट पर हमला कर रहा है। अपने ऊँट को सुरक्षित खाने पर ले जाओ।',['b2a3','b2c1','b2c3','b2d4','b2e5'],'b-लाइन से तिरछा हटो और ध्यान रखो कि तुम्हारा ऊँट किसी दूसरे हमले वाले खाने पर न पहुँचे।','तुम्हारा ऊँट सुरक्षित है। कोई काला मोहरा उसे तुरंत नहीं मार सकता।'),
 move(mini({e4:'R',e7:'n',f5:'p'}),'f5 पर खड़ा काला प्यादा तुम्हारे हाथी पर हमला कर रहा है। अपने हाथी से कोई ऐसा काला मोहरा मारो कि तुम्हारा हाथी सुरक्षित हो जाए।','e4e7','हाथी ऊपर घोड़े तक जा सकता है।','तुम्हारा हाथी e7 पर खड़े घोड़े को मारता है। काला प्यादा वहाँ तुम्हारे हाथी को नहीं मार सकता।') ]},
 {id:'schaak',title:'शह पहचानना और उससे बचना',icon:'♚',intro:'जब तुम्हारे राजा पर हमला हो, तो उसे शह कहते हैं। शह से तुरंत निकलना ज़रूरी है: अपने राजा को हटाओ, हमला करने वाले को मारो, या उसके और अपने राजा के बीच कोई मोहरा रख दो।',rule:'क्या तुम्हें शह मिली है? चाल के बाद तुम्हारा राजा सुरक्षित होना चाहिए।',items:[
 tap(P({e1:'K',e7:'r',h8:'k'}),'कौन-सा काला मोहरा शह दे रहा है?','e7','अपने राजा से सीधी लाइन में देखो।','e7 पर खड़ा हाथी e1 पर खड़े राजा पर हमला कर रहा है।'),
 move(P({e1:'K',e7:'r',h8:'k'}),'अपने राजा को सुरक्षित खाने पर ले जाओ।',['e1d1','e1d2','e1f1','e1f2'],'राजा को बाईं या दाईं ओर ले जाओ।','तुम्हारा राजा अब काले हाथी की लाइन में नहीं है और सुरक्षित है।'),
 move(P({e1:'K',e7:'r',h7:'k',c3:'B'}),'अपने ऊँट से शह रोको। उसे e5 पर रखो।','c3e5','ऊँट, काले हाथी और तुम्हारे राजा के बीच में खड़ा हो सकता है।','ऊँट, काले हाथी और सफ़ेद राजा के बीच खड़ा है। राजा को अब शह नहीं है।') ]},
 {id:'mat',title:'तुम्हारी पहली मात',icon:'♛',intro:'शह और मात का मतलब है कि राजा को शह है और कोई भी सही चाल उसे बचा नहीं सकती। तब बाज़ी ख़त्म। स्टेलमेट में राजा को शह नहीं होती, पर खिलाड़ी के पास कोई सही चाल नहीं बचती। तब बाज़ी बराबर रहती है, जिसे ड्रॉ भी कहते हैं।',rule:'मात: राजा भाग नहीं सकता, हमला करने वाला मारा नहीं जा सकता और हमला रोका नहीं जा सकता।',items:[
 move(P({f6:'K',g6:'Q',h8:'k'}),'वज़ीर को g7 पर रखकर मात दो।','g6g7','सफ़ेद राजा g7 पर खड़े वज़ीर का बचाव कर रहा है। क्या काले राजा के पास जाने की कोई जगह बची है?','शह और मात! काला राजा h7 या g8 पर नहीं जा सकता और वज़ीर को मार भी नहीं सकता, क्योंकि सफ़ेद राजा उसका बचाव कर रहा है।'),
 move(P({b1:'K',a1:'R',h8:'k',g7:'p',h7:'p'}),'हाथी को a8 पर रखकर मात दो।','a1a8','काला राजा अपने ही प्यादों के पीछे फँसा है। अपने हाथी को सबसे ऊपर वाली पंक्ति में ले जाओ।','तुम्हारा हाथी पंक्ति 8 पर शह दे रहा है। राजा भाग नहीं सकता: g8 पर हमला है और g7 तथा h7 पर उसके अपने प्यादे हैं। इसे आख़िरी पंक्ति की मात कहते हैं।'), 
 quiz('शह और मात कब होती है?',['राजा को शह है और कोई चाल उसे बचा नहीं सकती','खिलाड़ी के पास चाल नहीं है, पर शह भी नहीं है','राजा को शह है, पर वह अब भी बच सकता है'],0,'मात में राजा को सचमुच शह होती है।','मात में राजा को शह होती है और बचने का कोई रास्ता नहीं होता। चाल न बची हो पर शह भी न हो, तो वह स्टेलमेट है।') ]},
 {id:'beginstelling',title:'तुम्हारी पहली बाज़ी',icon:'♞',intro:'बाज़ी की शुरुआत में एक प्यादे को बिसात के बीच की ओर बढ़ाओ। अपने घोड़े और ऊँट बाहर निकालो और अपने राजा को सुरक्षित रखो। शुरुआती चालें अभी रटने की ज़रूरत नहीं है।',rule:'हर चाल से पहले देखो कि तुम्हारा राजा या कोई मोहरा ख़तरे में तो नहीं है।',items:[
 move(START,'सफ़ेद के बीच वाले दो प्यादों में से एक को दो खाने आगे बढ़ाओ।',['e2e4','d2d4'],'d2 और e2 पर खड़े सफ़ेद प्यादों को देखो।','तुम्हारा प्यादा बिसात के बीच पर क़ब्ज़ा करने में मदद करता है और बाक़ी मोहरों के लिए जगह बनाता है।'),
 move('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','सफ़ेद घोड़े को अपने राजा के बगल में, f3 पर रखो।','g1f3','घोड़ा अपने ही प्यादों के ऊपर से कूदता है।','तुम्हारा घोड़ा खेल में आ गया है और e5 पर खड़े काले प्यादे पर हमला कर रहा है।'),
 quiz('हर चाल से पहले कौन-सी आदत अच्छी है?',['वज़ीर को जल्दी से जल्दी बाहर निकालना','देखना कि मेरे राजा या दूसरे मोहरों पर हमला तो नहीं है','सिर्फ़ अपनी अगली चाल देखना'],1,'तुम्हारी चाल के बाद सामने वाला क्या कर सकता है?','सामने वाला क्या मार सकता है, यह देख लेने से बहुत-सी ग़लतियाँ बच जाती हैं।') ]},
 {id:'bijzonder',title:'ख़ास नियम',icon:'♔',intro:'तीन ख़ास चालें हैं। कैसलिंग: तुम्हारा राजा अपने हाथी की ओर दो खाने चलता है और वह हाथी उसके दूसरी ओर बगल में आ जाता है। दोनों पहले चले हुए नहीं होने चाहिए और बीच में कुछ नहीं होना चाहिए। तुम्हारे राजा को शह नहीं होनी चाहिए, और वह हमले वाले खाने से न गुज़र सकता है, न वहाँ रुक सकता है। तरक़्क़ी: आख़िरी पंक्ति पर पहुँचा प्यादा, वज़ीर, हाथी, ऊँट या घोड़ा बन जाता है। आँ पासाँ: अगर सामने वाले का प्यादा अपनी पहली चाल में दो खाने चलकर तुम्हारे प्यादे के बगल में रुके, तो तुम उस प्यादे को तुरंत तिरछा मार सकते हो, मानो वह एक ही खाना चला हो।',rule:'कैसलिंग, तरक़्क़ी और आँ पासाँ के अपने नियम हैं।',items:[
 move(P({e1:'K',h1:'R',a8:'k'},'w','K'),'छोटी कैसलिंग करो: सफ़ेद राजा को दो खाने दाईं ओर ले जाओ।','e1g1','पहले e1 पर, फिर g1 पर क्लिक करो। हाथी अपने आप f1 पर पहुँच जाता है।','राजा सुरक्षित g1 पर पहुँचता है और हाथी f1 पर आता है। रास्ता ख़ाली था और राजा किसी हमले वाले खाने से नहीं गुज़रा।'),
 move(P({a1:'K',e7:'P',h8:'k'}),'सफ़ेद प्यादे को आख़िरी पंक्ति पर ले जाओ और उसे वज़ीर बनाओ।','e7e8q','प्यादे को e8 पर ले जाओ। इस अभ्यास में वह अपने आप वज़ीर बन जाता है।','प्यादा आख़िरी पंक्ति पर पहुँचकर वज़ीर बन जाता है। असली बाज़ी में तुम हाथी, ऊँट या घोड़ा भी चुन सकते हो।'),
 move('7k/8/8/3pP3/8/8/8/K7 w - d6 0 1','काले ने अभी-अभी अपना प्यादा दो खाने चलाया है, d7 से d5। अपने सफ़ेद प्यादे से उस प्यादे को आँ पासाँ मारो।','e5d6','अपने सफ़ेद प्यादे को तिरछा ख़ाली खाने d6 पर ले जाओ, मानो काला प्यादा सिर्फ़ एक खाना आगे गया हो।','d5 पर खड़ा काला प्यादा मारा गया। आँ पासाँ सिर्फ़ उसी वक़्त हो सकता है, जब प्यादा अभी-अभी दो खाने चला हो।') ]},
 {id:'vork',title:'पहला दोहरा हमला',icon:'♞',intro:'दोहरे हमले में तुम एक ही चाल से दो मोहरों पर हमला करते हो। घोड़ा इसमें माहिर है। अगर उनमें से एक राजा है, तो सामने वाले को पहले शह से बचना पड़ता है।',rule:'एक सुरक्षित चाल से एक साथ दो मोहरों पर हमला करो।',items:[
 move(P({a1:'K',e4:'N',f7:'k',e8:'r'}),'घोड़े को d6 पर रखो और काले राजा तथा हाथी पर हमला करो।','e4d6','देखो कि d6 से तुम्हारा घोड़ा किन दो काले मोहरों पर हमला करता है।','तुम्हारा घोड़ा f7 पर खड़े राजा और e8 पर खड़े हाथी पर हमला कर रहा है। काले को पहले शह से बचना होगा।'), 
 quiz('दोहरा हमला इतने काम का क्यों है?',['सामने वाला अक्सर एक ही मोहरा बचा पाता है','तुम एक साथ दो मोहरे मार सकते हो','तुम राजा को मार सकते हो'],0,'हर खिलाड़ी एक बार में एक ही चाल चल सकता है।','सामने वाला अक्सर एक ही मोहरा बचा पाता है। तब तुम कई बार दूसरा मार सकते हो।'),
 move(P({b1:'K',b5:'N',e8:'k',a8:'r'}),'अपने घोड़े को ऐसी जगह रखो कि वह एक साथ काले राजा और हाथी पर हमला करे।','b5c7','c7 से घोड़ा, a8 और e8 दोनों तक पहुँच सकता है।','c7 पर तुम्हारा घोड़ा काले राजा को शह देता है और हाथी पर भी हमला करता है। घोड़े के ऐसे दोहरे हमले को फोर्क कहते हैं।') ]}
];
/* Elke les heeft een gast die de vraag stelt die veel beginners hebben. */
export const guests={
 bord:['blub','ब्लब! क्या सुंदर टाइलों वाला फ़र्श है! मेरा यूएफ़ओ कहाँ उतरे?','हर खाने का एक नाम है, ब्लब: एक अक्षर और एक अंक। वह याद रहे तो उतरने की जगह हमेशा मिल जाएगी।'],
 toren:['bliep','बीप। सवाल: क्या हाथी मोड़ काट सकता है?','नहीं, बीप। हाथी रेलगाड़ी की तरह चलता है: सीधा या बगल में। मुड़ने के लिए एक और चाल लगती है।'],
 loper:['vonk','गुर्रर! यह ऊँट सीधा क्यों नहीं चल सकता?','क्योंकि तिरछा चलना ही उसकी ताक़त है, शोला। और मज़े की बात जानते हो? वह ज़िंदगी भर दूसरे रंग पर पैर नहीं रखता।'],
 dame:['kosma','हमें लगता है वज़ीर सब कुछ कर सकता है। आख़िर वह राजघराने से है।','लगभग सब कुछ, महारानी जी। सीधा और तिरछा, जितनी दूर चाहे। पर वह कूद नहीं सकता।'],
 paard:['kwak','टर्रर! आख़िर एक मोहरा जो कूद सकता है! कितनी दूर कूदता है?','हमेशा उतना ही, टर्रू: ढाई घर। दो खाने सीधे और एक बगल में। अंग्रेज़ी का L दिख रहा है?'],
 koning:['piep','राजा सिर्फ़ एक क़दम क्यों चलता है? क्या वह भी थोड़ा डरता है?','ज़्यादातर वह सँभलकर चलता है, चूँचूँ। वह पकड़ा गया तो बाज़ी ख़त्म। इसलिए वह देख-देखकर क़दम रखता है।'],
 pion:['blub','इतना नन्हा! प्यादा कुछ कर भी सकता है क्या, ब्लब?','प्यादा छोटा, सपने बड़े, ब्लब। उस पार पहुँच गया तो वह वज़ीर बन सकता है।'],
 materiaal:['bliep','हिसाब: तीन प्यादे एक हाथी से ज़्यादा सुंदर हैं। सही है?','अंक गिनो, बीप: तीन प्यादे 3 अंक, हाथी 5 अंक। तुम तो हिसाब में पक्के थे न?'],
 dreiging:['piep','मुझे कैसे पता चलेगा कि कोई डरावनी चीज़ आ रही है?','बढ़िया सवाल, चूँचूँ। सामने वाले की हर चाल के बाद पूछो: अब वह मेरा कौन-सा मोहरा मार सकता है?'],
 veilig:['vonk','मैं तो हमेशा मारता हूँ! सब कुछ! समझदारी है न?','तभी, जब कोई वापस न मारे, शोला। पहले देखो, फिर काटो।'],
 verdedigen:['piep','जब मेरे घोड़े पर हमला होता है, तो मेरा मन करता है कि झट से भाग जाऊँ। क्या यह चलेगा?','बिल्कुल, चूँचूँ। भागना मना नहीं है। पर तुम वापस मार भी सकते हो, या बीच में कुछ रख सकते हो।'],
 schaak:['oehoe','एक पुराना सवाल, मित्र: शह से बचने के कितने तरीके हैं?','तीन, प्रोफ़ेसर साहब: भागो, मारो या बीच में आओ। चौथा कोई नहीं।'],
 mat:['kosma','हमें सामने वाला राजा चाहिए। क्या हम उसे मार सकते हैं?','ज़रूरत ही नहीं, महारानी जी। अगर उसके पास जाने की जगह न बचे, तो आप जीत चुकी हैं। इसे शह और मात कहते हैं।'],
 beginstelling:['oehoe','मेरे छात्र किनारे वाले प्यादे से शुरू करना पसंद करते हैं। आपकी क्या सलाह है?','बीच से, प्रोफ़ेसर साहब। फिर घोड़े और ऊँट। सोती हुई फ़ौज जीतती नहीं।'],
 bijzonder:['blub','ब्लब?! राजा और हाथी एक साथ चलते हैं? यह बेईमानी नहीं है?','बिल्कुल सही चाल है, ब्लब। हर बाज़ी में एक बार, और तभी जब रास्ता ख़ाली और सुरक्षित हो। इसे कैसलिंग कहते हैं।'],
 vork:['kwak','टर्रर! क्या मेरा घोड़ा एक साथ दो पकवानों पर झपट सकता है?','हाँ, टर्रू। और सामने वाला एक ही बचा सकता है। इसीलिए इसे फोर्क, यानी काँटा कहते हैं!']
};
const huntTexts={
 toren:['हाथी और तारों की खोज','सारे तारे बटोरो। सबसे कम चालों में कर पाओगे?'],loper:['तारों की तिरछी खोज','अपने ऊँट से सारे तारे बटोरो। कभी-कभी घूमकर जाना ही सबसे छोटा रास्ता होता है।'],
 dame:['तारों की शाही खोज','अपने वज़ीर से सारे तारे बटोरो। पहले कौन-सा?'],paard:['कूद-कूदकर तारों तक','अपने घोड़े से सारे तारे बटोरो। हर बार ढाई घर गिनो।'],
 koning:['पहरेदारों से बचकर','अपने राजा को तारे तक ले जाओ। जिन खानों पर हमला है, उनसे दूर रहो!'],pion:['इस पार से उस पार','अपने प्यादे से सारे काले मोहरे खा जाओ। वह सिर्फ़ तिरछा आगे मारता है।'],
 materiaal:['सब चट कर जाओ','सबसे कम चालों में सारे काले मोहरे मारो।'],dreiging:['पहरेदारों से छिपकर','तारे बटोरो, पर हमले वाले खाने पर कभी मत रुको।'],
 veilig:['पहले देखो, फिर काटो','सब कुछ मारो। सावधान: कुछ मोहरों पर पहरा है। पहले किसकी बारी?'],verdedigen:['घोड़ा निकल भागा','अपने घोड़े को पहरेदारों से बचाकर तारों तक ले जाओ।'],
 schaak:['भागता हुआ राजा','अपने राजा को तारे तक ले जाओ, और रास्ते में एक बार भी शह न लगे।'],vork:['भूखा घोड़ा','अपने घोड़े से सारे काले मोहरे मारो। छलाँगें सोचकर लगाना।']
};
lessons[0].items.push({kind:'coords',n:5,title:'ब्लब को उतारो',prompt:'जिस खाने पर ब्लब का यूएफ़ओ उतरना है, उसे छुओ।'});
for(const x of lessons)if(huntLevels[x.id])x.items.push({kind:'hunt',mode:huntLevels[x.id][0],rounds:huntLevels[x.id][1].length,title:huntTexts[x.id][0],prompt:huntTexts[x.id][1]});
/* Een reeks stellingen na elkaar: [fen, goede zetten, tip, waarom]. */
const series={
 mat:['मात के उस्ताद','एक चाल में मात दो, चार बार।',[
  ['5k2/8/r5p1/6P1/P5q1/7p/7K/8 b - - 0 1',['g4g2'],'h3 पर खड़ा प्यादा, राजा के ठीक बगल वाले खाने पर पहरा दे रहा है।','वज़ीर मात देता है, और h3 पर खड़ा प्यादा उसका बचाव करता है।'],
  ['8/2r2kp1/1q1P4/8/3p4/8/K6P/8 b - - 0 1',['c7a7'],'वज़ीर b-लाइन पर पहरा दे रहा है। a-लाइन पर कौन शह दे सकता है?','हाथी शह देता है और वज़ीर भागने के सारे खाने छीन लेता है।'],
  ['8/3B4/k7/1p2P1p1/1P6/P1N1B1P1/2PR1P2/2K5 w - - 0 1',['d7c8'],'अपने ऊँट से शह ढूँढो।','ऊँट शह देता है और राजा के पास जाने की कोई जगह नहीं बची।'],
  ['r1b1k1nr/1p3p1p/4pb2/pN6/5p2/BP3NP1/P7/2KR3R w - - 0 1',['b5c7'],'तुम्हारा घोड़ा सबके ऊपर से कूद जाता है। वह कहाँ से राजा पर हमला करेगा?','घोड़ा मात देता है: भागने का हर खाना भरा है या उस पर पहरा है।']]],
 beginstelling:['अपनी फ़ौज सजाओ','एक अच्छी बाज़ी की पहली चार चालें चलो। काला हर बार जवाब देता है।',[
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',['e2e4'],'अपने राजा के आगे वाले प्यादे को दो खाने आगे बढ़ाओ।','तुमने बीच पर क़ब्ज़ा किया और अपने ऊँट और वज़ीर को जगह दी।'],
  ['rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',['g1f3'],'कौन-सा घोड़ा e5 पर खड़े प्यादे पर हमला कर सकता है?','तुम्हारा घोड़ा खेल में आया और आते ही हमला बोल दिया।'],
  ['r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1c4','f1b5'],'अब तुम्हारा ऊँट। उसे पंक्ति 4 या 5 पर किसी अच्छी जगह रखो।','तुम्हारा ऊँट तैयार है और तुम्हारा राजा जल्द ही कैसलिंग कर सकता है।'],
  ['r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',['e1g1'],'अपने राजा को सुरक्षित करो: दो खाने दाईं ओर।','तुम्हारा राजा सुरक्षित है और तुम्हारा हाथी भी खेल में आ गया। दमदार बाज़ी ऐसे ही शुरू होती है!']]],
 bijzonder:['घोड़ों के करतब','चार ख़ास चालें चलो।',[
  ['4k3/8/8/8/8/8/8/R3K3 w Q - 0 1',['e1c1'],'दूसरी ओर कैसलिंग करो: राजा दो खाने बाईं ओर जाता है।','यह लंबी कैसलिंग है: हाथी d1 पर आता है, राजा के बगल में।'],
  ['1n5k/P7/8/8/8/8/8/K7 w - - 0 1',['a7b8q'],'प्यादा मारते हुए भी उस पार पहुँच सकता है।','तुमने घोड़े को मारा और नया वज़ीर भी पा लिया।'],
  ['7k/8/8/6Pp/8/8/8/K7 w - h6 0 1',['g5h6'],'काले ने अभी-अभी h7 से h5 चला है। उस प्यादे को ऐसे मारो मानो वह h6 पर हो।','आँ पासाँ: सिर्फ़ दो खानों की छलाँग के ठीक बाद।'],
  ['4k2r/8/8/8/8/8/8/4K3 b k - 0 1',['e8g8'],'अब तुम काले हो। काला राजा भी कैसलिंग कर सकता है।','काले की छोटी कैसलिंग: राजा g8 पर, हाथी f8 पर।']]]
};
for(const x of lessons)if(series[x.id])x.items.push({kind:'series',rounds:series[x.id][2].length,title:series[x.id][0],prompt:series[x.id][1],list:series[x.id][2]});
export const isGame=q=>['hunt','coords','series'].includes(q.kind);
// Use the actual chess rules in the main academy. All move examples are verified in tests.
const paths=[
 {title:'मैं बिल्कुल नौसिखिया हूँ',desc:'बिसात, मोहरे और नियम सीखना है।',start:0,tag:'शुरू से सीखो',icon:'♟'},
 {title:'मुझे मोहरों की चालें आती हैं',desc:'मारने और बचाने का अभ्यास करना है।',start:7,tag:'सुरक्षित खेलना सीखो',icon:'♜'},
 {title:'मुझे थोड़ा और आगे बढ़ना है',desc:'शह, मात, पहली चालों और दोहरे हमलों का अभ्यास करना है।',start:11,tag:'आसान दाँव-पेच',icon:'♞'}
];
export const beginnerPaths=paths;
const hiFix=t=>String(t).replace(/(प्याद|घोड़|काल)ा(?= (?:ने|को|से|का|के|की|पर|में|तक|वाले)(?:[ ,।?!]|$))/g,'$1े').replace(/([a-h][1-8])\.(?=\s|$)/g,'$1।');
const esc=s=>hiFix(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='schaakacademie-beginners-v1';
const pieceNames={K:'राजा',Q:'वज़ीर',R:'हाथी',B:'ऊँट',N:'घोड़ा',P:'प्यादा'};
export function createBeginnerCourse({parse,legal,play,code,sq,idx,pieceMarkup,go,showTop,mate,mentorStrip,sfx=()=>{},party=()=>{}}){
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
 function solvedNow(q,help=false){solved=true;sfx('good');assisted=assisted||help;mark(assisted);feedback={kind:'good',heading:help?'ऐसे होता है':j===0?'वाह, यही है!':['शाबाश!','बहुत ख़ूब ढूँढा!','बिल्कुल!','एकदम सही!'][(l+j)%4],body:q.why||''};}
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
  if(q.kind==='coords'){const t=[];while(t.length<q.n){const i=Math.floor(Math.random()*64);if(!t.includes(i))t.push(i)}game={targets:t,at:0,wrong:0,ufo:-1,mood:'rest',say:'ब्लब! मुझे यह खाना चाहिए: '+sq(t[0])+'.'};return}
  game={round:0,crowns:[],helped:false};if(q.kind==='series')newSeries();else newRound();
 }
 function newRound(){const id=lessons[l].id,s=huntStart(id,game.round);Object.assign(game,{s,moves:0,done:false,busy:false,hint:-1,caught:-1,mood:'rest',par:par(s,huntLevels[id][0]).n,say:guestLine('start')})}
 function newSeries(){const r=lessons[l].items[j].list[game.round];position=parse(r[0]);selected=-1;lastMove=null;Object.assign(game,{done:false,wrong:0,tip:0,note:'',mood:'rest',say:guestLine('start')})}
 function seriesTap(i){
  if(solved||game.done)return;const [,answers,tip,why]=lessons[l].items[j].list[game.round],p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own&&!legal(position).some(m=>m.f===selected&&m.t===i)){selected=selected===i?-1:i;render(false);return}
  if(selected<0)return;
  const options=legal(position).filter(m=>m.f===selected&&m.t===i),m=options.find(m=>answers.includes(code(m)))||options[0];
  if(!m){game.note='यह मोहरा वहाँ नहीं जा सकता।';game.mood='denk';render(false);return}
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
  oops:{blub:'ब्लब? ऐसे नहीं।',piep:'ओह… बस ज़रा-सा रह गया।',kwak:'टर्र, छलाँग चूक गई!',bliep:'बीप। दूसरी चाल चाहिए।',vonk:'गुर्र! फिर से!',oehoe:'लगभग सही, मेरे प्यारे छात्र।',kosma:'नहीं। ज़रा और शाही अंदाज़ में।'},
  start:{blub:'ब्लब, उड़ चलो!',piep:'ज़रा धीरे-धीरे, ठीक है?',kwak:'कूद-फाँद को तैयार!',bliep:'बीप। खेल चालू।',vonk:'हमला!',oehoe:'पहले देखो, मेरे प्यारे छात्र।',kosma:'हमें चौंकाओ, धरतीवासी।'},
  good:{blub:'ब्लब, पकड़ लिया!',piep:'चूँ, क्या बात है!',kwak:'टर्रर! मज़ा आ गया!',bliep:'बीप। निशाना लग गया।',vonk:'हा! एक और!',oehoe:'बहुत अच्छे।',kosma:'बुरा नहीं है।'},
  caught:{blub:'अरे ब्लब, पकड़े गए!',piep:'चींईं! उसने तुम्हें देख लिया!',kwak:'टर्र! जल्दी, वापस!',bliep:'ख़तरा। खाने पर पहरा है।',vonk:'आह! यह तो जलता है!',oehoe:'अरे, एक पहरेदार।',kosma:'ना-ना। यहाँ पहरा है।'},
  win:{blub:'ब्लब ब्लब हुर्रे!',piep:'चूँ-चूँ, याहू!',kwak:'टर्रर! कलाबाज़ी!',bliep:'बीप! फूलों की बारिश!',vonk:'दहाड़! हाँआँ!',oehoe:'शानदार काम!',kosma:'हम ताली बजाते हैं। धीरे से।'}};
 function guestLine(k){return cheers[k][guests[lessons[l].id][0]]}
 function coordsTap(i){
  if(solved)return;const q=lessons[l].items[j];game.ufo=i;
  if(i!==game.targets[game.at]){game.wrong++;game.mood='schrik';game.say='अरे, यह तो है '+sq(i)+'। मुझे चाहिए '+sq(game.targets[game.at])+'!';render(false);return}
  game.at++;game.mood='blij';sfx('move');
  if(game.at===q.n){assisted=game.wrong>2;solvedNow(q);game.say=cheers.win.blub;feedback.body=game.wrong?'ब्लब उतर गया। पाँचों खाने मिल गए!':'पाँच में से पाँच, एक भी ग़लती नहीं। तुम तो पक्के हवाई नियंत्रक हो!';render(false);party();return}
  game.say='उतर गए! अब चलो '+sq(game.targets[game.at])+'.';render(false);
 }
 function huntTap(i,auto=false){
  if(solved||game.done||game.busy&&!auto)return;
  const mode=lessons[l].items[j].mode,from=game.s.at;if(i===from)return;
  if(!huntMoves(game.s.b,from).includes(i)||mode==='sneak'&&game.s.b[i]){game.mood='denk';game.say='';game.note='तुम्हारा '+pieceNames[game.s.b[from]]+' वहाँ नहीं जा सकता। बिंदु बताते हैं कि कहाँ जा सकता है।';render(false);return}
  const x=huntStep(game.s,i,mode);game.moves++;game.hint=-1;game.note='';
  if(x.caught){game.caught=i;game.mood='schrik';game.say=guestLine('caught');game.note='यहाँ ख़तरा है: '+sq(i)+' पर तुम मारे जा सकते हो। उस खाने पर कौन-सा काला मोहरा पहरा दे रहा है?';sfx('check');render(false);return}
  const gained=mode==='eat'?x.left<game.s.left:x.left.length<game.s.left.length;game.s=x;game.caught=-1;sfx(gained?'capture':'move');
  if(gained){game.mood='blij';game.say=guestLine('good')}else game.mood='rest';
  if(mode==='eat'?x.left===0:!x.left.length){
   game.done=true;game.busy=false;game.mood='blij';game.say=guestLine('win');game.crowns[game.round]=auto?0:game.moves<=game.par?3:game.moves<=game.par+2?2:1;
   if(game.round+1===lessons[l].items[j].rounds){assisted=game.helped;solvedNow(lessons[l].items[j]);const sum=game.crowns.reduce((a,b)=>a+b,0);progress.crowns??={};progress.crowns[lessons[l].id]=Math.max(sum,progress.crowns[lessons[l].id]||0);save();if(!assisted)party()}
  }else if(!par(x,mode)){game.note='यहाँ से अब पूरा नहीं होगा। यह दौर आराम से फिर शुरू करो।'}
  render(false);slide(from,i);
 }
 function huntHint(){const r=par(game.s,lessons[l].items[j].mode);game.helped=true;if(r){game.hint=r.path[0];game.note='निशान वाले खाने को देखो।'}else game.note='यह दौर फिर शुरू करो, इस बार हो जाएगा।';render(false)}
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
   const label=sq(i)+(p?' '+(p===p.toUpperCase()?'सफ़ेद ':'काला ')+pieceNames[p.toUpperCase()]:star?' तारा':'');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(hunt?label:sq(i))+'"'+(solved||game.done?' disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):star?'<span class="hunt-star" aria-hidden="true">★</span>':!hunt&&game.ufo===i?'<span class="hunt-ufo" aria-hidden="true">🛸</span>':'')+'</button>';
  }).join('')+'</div></div>';
 }
 function guestHTML(){
  if(j!==0)return '';
  const [bot,ask,answer]=guests[lessons[l].id];
  return '<section class="panel lesson-talk"><div class="lesson-guest"><img src="assets/bots/'+bot+(solved?'-blij':'-denk')+'.svg" alt="" width="200" height="200"><q class="bot-say">'+esc(ask)+'</q></div><div class="lesson-guest answer"><q class="bot-say">'+esc(answer)+'</q><span class="begin-ridder ridder-sprite" data-mood="approve" aria-hidden="true"></span></div></section>';
 }
 function seriesBoard(){
  const flip=position.c==='b'&&!game.done||game.done&&position.c==='w',to=selected<0?[]:legal(position).filter(m=>m.f===selected).map(m=>m.t);
  return '<div class="begin-boardarea"><div class="board begin-board">'+Array.from({length:64},(_,k)=>{
   const i=flip?63-k:k,p=position.b[i],cls=[(i%8+Math.floor(i/8))%2?'dark':'light',i===selected?'selected':'',to.includes(i)?'legal':'',p?'occupied':'',game.done&&lastMove?.includes(i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(sq(i)+(p?' '+(p===p.toUpperCase()?'सफ़ेद ':'काला ')+pieceNames[p.toUpperCase()]:' ख़ाली'))+'"'+(solved||game.done?' disabled':'')+'>'+(k%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(k>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(game.done?'':position.c==='w'?'तुम सफ़ेद से खेल रहे हो।':'तुम काले से खेल रहे हो।')+'</p></div>';
 }
 const crownRow=n=>'<span class="crowns" role="img" aria-label="'+n+' / 3 ताज">'+[1,2,3].map(k=>'<i class="'+(k<=n?'on':'')+'">♛</i>').join('')+'</span>';
 function gameHTML(q){
  const ser=q.kind==='series',hunt=q.kind==='hunt'||ser,bot=guests[lessons[l].id][0],f=feedback;
  return '<div class="begin-exercise"><section class="panel begin-boardpanel">'+gameBoard(q)+'</section><section class="panel begin-task"><div class="eyebrow">खेल'+(hunt?' · दौर '+(game.round+1)+' / '+q.rounds:' · '+game.at+' / '+q.n)+'</div><h2>'+esc(q.title)+'</h2><p class="begin-goal">'+esc(q.prompt)+'</p>'+(q.kind==='coords'&&game.at<q.n?'<div class="coord-ask">'+sq(game.targets[game.at])+'</div>':'')
   +'<div class="lesson-guest"><img src="assets/bots/'+bot+(game.mood==='rest'?'':'-'+game.mood)+'.svg" alt="" width="200" height="200"><q class="bot-say" aria-live="polite">'+esc(game.say||'हम्म…')+'</q></div>'
   +(hunt&&!ser?'<p class="hunt-count"><strong>'+game.moves+'</strong> '+(game.moves===1?'चाल':'चालें')+' · सबसे कम: <strong>'+game.par+'</strong></p>':'')
   +(solved?'<div class="feedback good begin-feedback" role="status"><strong>'+(hunt&&!assisted?'खेल पूरा!':esc(f.heading))+'</strong>'+esc(hunt?(ser?game.why+' ':'')+'हर दौर के ताज:':f.body)+(hunt?'<div class="hunt-crowns">'+game.crowns.map(crownRow).join('')+'</div>':'')+'</div>'
     :hunt&&game.done?'<div class="feedback good begin-feedback" role="status"><strong>दौर जीत लिया!</strong><div class="hunt-crowns">'+crownRow(game.crowns[game.round])+'</div>'+(ser?esc(game.why):game.crowns[game.round]===3?'इससे कम में हो ही नहीं सकता!':game.crowns[game.round]?'क्या यह इतने में भी होगा: '+game.par+' चालें?':'अब तुम्हारी बारी।')+'</div>'
     :game.note?'<div class="feedback begin-feedback '+(game.caught>=0?'warning':'')+'" role="status">'+esc(game.note)+'</div>':'')
   +'<div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'हो गया ›':'अगला पाठ ›')+'</button><button id="bretry" class="secondary">फिर से खेलो</button>'
     :hunt&&game.done?'<button id="hnext" class="primary">अगला दौर ›</button>'+(ser?'':'<button id="hagain" class="secondary">फिर से</button>')
     :hunt?'<button id="hhint" class="secondary">कोई इशारा दो</button>'+(ser?'':'<button id="hagain" class="secondary">फिर से</button>')+'<button id="hshow" class="ghost">करके दिखाओ</button>':'')+'</div></section></div>';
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
  return '<div class="begin-boardarea"><div class="board-top"><strong>'+(solved?'हल हो गया':q.kind==='move'?(position.c==='w'?'सफ़ेद की चाल':'काले की चाल'):'बिसात देखो')+'</strong><span>सफ़ेद नीचे है</span></div><div class="board begin-board">'+Array.from({length:64},(_,i)=>{
   const p=position.b[i],c=(i%8+Math.floor(i/8))%2?'dark':'light',label=sq(i)+(p?' '+(p===p.toUpperCase()?'सफ़ेद ':'काला ')+pieceNames[p.toUpperCase()]:' ख़ाली');
   const cls=[c,selected===i?'selected':'',candidates.includes(i)?'legal':'',p?'occupied':'',!solved&&show&&origin===i?'begin-source':'',showDest&&dest===i?'begin-target':'',solved&&(lastMove?.includes(i)||q.kind==='tap'&&dest===i)?'begin-success':''].filter(Boolean).join(' ');
   return '<button type="button" class="square '+cls+'" data-bs="'+i+'" aria-label="'+esc(label)+'" '+(q.kind==='quiz'||solved?'disabled':'')+'>'+(i%8===0?'<span class="coord rank">'+sq(i)[1]+'</span>':'')+(i>=56?'<span class="coord file">'+sq(i)[0]+'</span>':'')+(p?pieceMarkup(p):'')+'</button>';
  }).join('')+'</div><p class="begin-boardtip">'+(q.kind==='move'?'पहले अपना मोहरा छुओ, फिर वह खाना जहाँ जाना है।':q.kind==='tap'?'जो खाना पूछा गया है, उसे छुओ।':'स्थिति देखो और एक जवाब चुनो।')+'</p></div>';
 }
 function showFeedback(kind,heading,body){feedback={kind,heading,body};render(false)}
 function squareClick(i){if(solved)return;const q=lessons[l].items[j];if(q.kind==='tap'){if(q.answer.includes(sq(i))){solvedNow(q);render(false)}else{showFeedback('warning','लगभग सही!','बिसात को एक बार फिर देखो। '+q.hint);assisted=true}focusSquare(i);return}
  if(q.kind!=='move')return;
  const p=position.b[i],own=p&&(p===p.toUpperCase()?'w':'b')===position.c;
  if(own){selected=selected===i?-1:i;render(false);focusSquare(i);return}
  if(selected<0){showFeedback('warning','पहले अपना मोहरा चुनो','जिस मोहरे को चलाना है, उसे छुओ।');focusSquare(i);return}
  const possible=legal(position).filter(m=>m.f===selected&&m.t===i);
  if(!possible.length){assisted=true;showFeedback('warning','यह चाल नहीं चल सकते।',''+q.hint);focusSquare(i);return}
  const m=possible.find(m=>q.answer.includes(code(m)))||possible.find(m=>!m.p||m.p==='Q')||possible[0];
  if(!q.answer.includes(code(m))){assisted=true;showFeedback('warning','यह चाल चल सकते हैं, पर यह हल नहीं है।',q.hint);focusSquare(i);return}
  lastMove=[m.f,m.t];position=play(position,m);selected=-1;solvedNow(q);render(false);slide(m.f,m.t);
 }
 function choose(i){if(solved)return;const q=lessons[l].items[j];chosen=i;if(i===q.correct){solvedNow(q);render(false)}else{assisted=true;showFeedback('warning','एक बार और कोशिश करो',q.hint)}}
 function help(){if(solved)return;assisted=true;hint=Math.min(2,hint+1);const q=lessons[l].items[j];showFeedback('','इशारा',q.hint+(q.kind==='move'&&hint===2?' सही खाने पर अब निशान लगा है।':''))}
 function solution(){if(solved)return;const q=lessons[l].items[j];if(q.kind==='move'){const m=legal(position).find(m=>q.answer.includes(code(m)));if(m){lastMove=[m.f,m.t];position=play(position,m)}}else if(q.kind==='quiz')chosen=q.correct;selected=-1;solvedNow(q,true);render(false);if(lastMove)slide(...lastMove)}
 function next(){if(!solved)return;if(rangeEnd()){overview();return}if(range&&j+1===lessons[l].items.length){range.at++;l=range.list[range.at];j=0;load();render();showTop();return}if(j+1<lessons[l].items.length){j++;load();render();showTop()}else if(l+1<lessons.length){l++;j=0;load();render();showTop()}else{overview()}}
 function render(top=false){
 const el=document.getElementById('main');if(!el)return;
 if(l===null){
  go('journey');return;
 }
 const lesson=lessons[l],q=lesson.items[j],f=feedback||{kind:'',heading:j===0?'साथ में अभ्यास':'तुम्हारी बारी',body:j===0?'जानकारी पढ़ो और निशान वाले खानों पर चलो।':'अपना जवाब चुनो या चाल चलो।'}; 
 el.innerHTML='<div class="begin-course"><div class="begin-topline"><button id="boverview" class="ghost">'+(range?'‹ मेरा सफ़र':'‹ शुरुआती पाठों की सूची')+'</button><span>'+(range?range.list.length>1?'भाग '+(range.at+1)+' / '+range.list.length:'पाठ':'पाठ '+(l+1)+' / '+lessons.length)+'</span></div><div class="begin-lessonhead"><h1>'+esc(lesson.title)+'</h1><div class="begin-lessonsteps">'+lesson.items.map((_,i)=>'<span class="'+(i===j?'current':progress.done[lesson.id+'-'+i]?'complete':'')+'">'+(i===0?'उदाहरण':isGame(lesson.items[i])?'♛ खेल':'अभ्यास '+i)+'</span>').join('')+'</div></div>'+(!isGame(q)?guestHTML()+'<section class="panel begin-theory"><span class="begin-ridder ridder-sprite" data-mood="'+(f.kind==='good'?'approve':f.kind==='warning'?'reassure':'listen')+'" role="img" aria-label="विक्रम उस्ताद"></span><div class="begin-theory-copy">'+(j>0?'<button id="btheoryToggle" type="button" class="secondary" aria-expanded="'+String(theoryOpen)+'" aria-controls="btheoryText">'+(theoryOpen?'जानकारी छिपाओ':'जानकारी दिखाओ')+'</button>':'')+'<div id="btheoryText" '+(theoryOpen?'':'hidden')+'><p>'+esc(lesson.intro)+'</p><div class="begin-rule"><strong>याद रखो:</strong> '+esc(lesson.rule)+'</div></div><button type="button" class="speak-btn ghost" data-speak="'+esc(lesson.intro+' '+lesson.rule+' '+q.prompt)+'">पढ़कर सुनाओ</button></div></section>':'')+(isGame(q)?gameHTML(q):'<div class="begin-exercise '+(!position?'no-board':'')+'">'+(position?'<section class="panel begin-boardpanel"><h2 class="begin-mobileprompt">'+esc(q.prompt)+'</h2>'+board(q)+'</section>':'')+'<section class="panel begin-task"><div class="eyebrow">'+(j===0?'साथ में उदाहरण':'अभ्यास '+j+' / '+(lesson.items.length-1))+'</div><h2>'+esc(q.prompt)+'</h2>'+(q.kind==='quiz'?'<div class="begin-quiz">'+q.choices.map((v,i)=>'<button class="secondary '+(solved&&i===q.correct?'correct':chosen===i?'incorrect':'')+'" data-bchoice="'+i+'" '+(solved?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+f.kind+' begin-feedback" role="status" aria-live="polite"><strong>'+esc(f.heading)+'</strong>'+esc(f.body)+'</div><div class="begin-actions">'+(solved?'<button id="bnext" class="primary">'+(rangeEnd()?'सफ़र जारी रखो ›':j+1===lesson.items.length?(l+1===lessons.length?'सूची पर जाओ':'अगला पाठ ›'):'अगला अभ्यास ›')+'</button><button id="bretry" class="secondary">फिर से करो</button>':'<button id="bhint" class="secondary">कोई इशारा दो</button><button id="bsolution" class="ghost">हल दिखाओ</button>')+'</div>'+(solved&&j>0?'<p class="begin-note">'+(assisted?'मदद से हल किया।':'अपने दम पर हल किया।')+'</p>':'')+'</section></div>')+'</div>';
 if(isGame(q))bindGame(el,q);
 el.querySelector('#boverview').onclick=overview;el.querySelector('#btheoryToggle')?.addEventListener('click',()=>{theoryOpen=!theoryOpen;if(theoryOpen&&!solved)assisted=true;const toggle=el.querySelector('#btheoryToggle');toggle.setAttribute('aria-expanded',String(theoryOpen));toggle.textContent=theoryOpen?'जानकारी छिपाओ':'जानकारी दिखाओ';el.querySelector('#btheoryText').hidden=!theoryOpen;});if(!isGame(q))el.querySelectorAll('[data-bs]').forEach(x=>x.onclick=()=>squareClick(+x.dataset.bs));el.querySelectorAll('[data-bchoice]').forEach(x=>x.onclick=()=>choose(+x.dataset.bchoice));el.querySelector('#bhint')?.addEventListener('click',help);el.querySelector('#bsolution')?.addEventListener('click',solution);el.querySelector('#bnext')?.addEventListener('click',next);el.querySelector('#bretry')?.addEventListener('click',()=>{load();render(false)});if(top)showTop();
 }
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
  const games=lessons.map((x,i)=>({x,i,q:x.items.at(-1)})),max=games.reduce((n,g)=>n+(g.q.rounds||0)*3,0),won=games.reduce((n,g)=>n+(progress.crowns?.[g.x.id]||0),0);
  return '<div class="games-head"><h2 id="gamesTitle">मेला</h2><span>♛ '+won+' / '+max+' ताज</span></div><p class="games-intro">जितनी कम चालें या ग़लतियाँ, उतने ज़्यादा ताज।</p><div class="games-grid">'
   +games.map(({x,i,q})=>{const n=progress.crowns?.[x.id]||0,top=(q.rounds||0)*3,done=!!progress.done[x.id+'-'+(x.items.length-1)],full=top?n===top:done;
    return '<button type="button" class="game-card'+(full?' full':'')+'" data-game="'+i+'">'+gamePic(x.id,q)+'<span><strong>'+esc(q.title)+'</strong><small>'+(top?'♛ '+n+' / '+top:done?'✓ खेल लिया':'अभी नहीं खेला')+'</small></span></button>'}).join('')+'</div>';
 }
 function playGame(i,finish){l=i;j=lessons[l].items.length-1;range={list:[l],at:0,finish};load();go('beginner')}
 /* Een willekeurig spelletje, liefst een dat nog geen kroontjes heeft. */
 function openGame(finish){const list=lessons.map((x,i)=>i).filter(i=>['hunt','series'].includes(lessons[i].items.at(-1).kind)),fresh=list.filter(i=>!progress.crowns?.[lessons[i].id]),pool=fresh.length?fresh.slice(0,4):list;playGame(pool[Math.floor(Math.random()*pool.length)],finish)}
 return {openGame,playGame,gamesHTML,render,startOrResume,reset:()=>{l=null;range=null},erase(){progress={done:{},last:null};l=null;range=null;save()},rangeProgress,openRange,pathButtons,openPath};
}

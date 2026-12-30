/* De volwassen versie: dezelfde site en knoppen, maar strak vormgegeven en met de geschilderde Ridder.
   De Ridder draagt een harnas aan het bord en een middeleeuwse tuniek bij de oefeningen. Actief als <html> de klasse "hof" heeft. */
import {TERUG,terugLijst} from './terugkeer.mjs';
import {reactieWoorden} from './reactie.mjs';
import {KORT} from './start.mjs';
import fs from 'node:fs';
const V=new URL('./',import.meta.url).pathname;
export const HOFTEKST={
 nl:{kop:'De Ridder · jouw schaakcoach',titel:['Klaar voor je volgende zet?','Eén goede zet per dag is genoeg.','Eerst kijken, dan zetten.','Rustig nadenken mag hier.'],speel:'Speel een partij',verder:'Speel verder',puzzel:'Puzzel van de dag',tegels:[['Leren','Van opening tot eindspel'],['Spelen','Tegen de Ridder of zijn hof'],['Puzzels','Vijf per dag, op jouw niveau'],['Spelletjes','Voor tussendoor']],kracht:['Rustig','Gemiddeld','Sterk','Zeer sterk','Expert']},
 en:{kop:'Sir Chesselot · your chess coach',titel:['Ready for your next move?','One good move a day will do.','Look first, then move.','Take your time. We insist.'],speel:'Play a game',verder:'Continue your game',puzzel:'Puzzle of the day',tegels:[['Learn','From opening to endgame'],['Play','Sir Chesselot or his court'],['Puzzles','Five a day, at your level'],['Games','For a short break']]},
 ...Object.fromEntries(Object.entries({
/* kop | 4 begroetingen | speel | verder | puzzel van de dag | Leren, uitleg | Spelen, uitleg | Puzzels, uitleg | Spelletjes, uitleg */
es:`Don Quijote · tu maestro de ajedrez|¿Preparas tu próxima jugada?|Una buena jugada al día basta.|Primero mirar, luego mover.|Aquí se puede pensar con calma.|Jugar una partida|Seguir la partida|Problema del día|Aprender|De la apertura al final|Jugar|Contra Don Quijote o su corte|Problemas|Cinco al día, a tu nivel|Juegos|Para una pausa`,
fr:`Cyrano · ton coach d’échecs|Prêt pour ton prochain coup ?|Un bon coup par jour suffit.|D’abord regarder, ensuite jouer.|Ici, on prend le temps de réfléchir.|Jouer une partie|Reprendre la partie|Problème du jour|Apprendre|De l’ouverture à la finale|Jouer|Contre Cyrano ou sa cour|Problèmes|Cinq par jour, à ton niveau|Jeux|Pour une petite pause`,
de:`Baron Münchhausen · dein Schachcoach|Bereit für deinen nächsten Zug?|Ein guter Zug am Tag genügt.|Erst schauen, dann ziehen.|Hier darf man in Ruhe nachdenken.|Partie spielen|Weiterspielen|Rätsel des Tages|Lernen|Von der Eröffnung bis zum Endspiel|Spielen|Gegen den Baron oder seinen Hof|Aufgaben|Fünf am Tag, auf deinem Niveau|Spielchen|Für zwischendurch`,
pt:`Pedro Malasartes · seu coach de xadrez|Pronto para o próximo lance?|Um bom lance por dia já basta.|Primeiro olhe, depois jogue.|Aqui dá para pensar com calma.|Jogar uma partida|Continuar a partida|Desafio do dia|Aprender|Da abertura ao final|Jogar|Contra Pedro ou sua corte|Desafios|Cinco por dia, no seu nível|Joguinhos|Para uma pausa`,
sw:`Abunuwasi · kocha wako wa sataranji|Uko tayari kwa hatua yako ijayo?|Hatua moja nzuri kwa siku inatosha.|Tazama kwanza, kisha cheza.|Hapa tunafikiri kwa utulivu.|Cheza mchezo|Endelea na mchezo|Fumbo la siku|Jifunze|Kutoka ufunguzi hadi mwisho|Cheza|Dhidi ya Abunuwasi au baraza lake|Mafumbo|Matano kwa siku, kwa kiwango chako|Michezo|Kwa mapumziko mafupi`,
tr:`Nasreddin Hoca · satranç koçun|Bir sonraki hamlene hazır mısın?|Günde bir iyi hamle yeter.|Önce bak, sonra oyna.|Burada sakin sakin düşünülür.|Bir oyun oyna|Oyuna devam et|Günün bulmacası|Öğren|Açılıştan oyunsonuna|Oyna|Hoca’ya ya da sarayına karşı|Bulmacalar|Günde beş tane, senin seviyende|Oyunlar|Kısa bir mola için`,
ar:`السندباد · مدربك في الشطرنج|مستعد لنقلتك القادمة؟|نقلة جيدة كل يوم تكفي.|انظر أولًا، ثم انقل.|هنا نفكّر على مهل.|العب مباراة|أكمل المباراة|لغز اليوم|تعلّم|من الافتتاح إلى النهاية|العب|ضد السندباد أو بلاطه|ألغاز|خمسة كل يوم بمستواك|ألعاب|لاستراحة قصيرة`,
zh:`诸葛骑士 · 你的国际象棋军师|准备好走下一步了吗？|每天一步好棋，就够了。|先看，再走。|在这里，可以慢慢想。|下一盘棋|继续对局|每日一题|学棋|从开局到残局|下棋|挑战诸葛骑士或他的朝臣|谜题|每天五题，适合你的水平|小游戏|休息一下`,
yue:`龍師傅 · 你嘅國際象棋師傅|準備好行下一步未？|每日一步好棋就夠。|睇清楚先，跟住先行。|喺呢度，可以慢慢諗。|捉一盤棋|繼續盤棋|每日一題|學棋|由開局到殘局|捉棋|對龍師傅或者佢班高手|謎題|每日五題，啱你程度|小遊戲|抖一抖`,
in:`Vikram Ustad · your chess coach|Ready for your next move?|One good move a day is enough.|Look first, then move.|Take your time here.|Play a game|Continue your game|Puzzle of the day|Learn|From opening to endgame|Play|Vikram Ustad or his court|Puzzles|Five a day, at your level|Games|For a short break`,
hi:`विक्रम उस्ताद · तुम्हारा शतरंज कोच|अगली चाल के लिए तैयार?|रोज़ एक अच्छी चाल काफ़ी है।|पहले देखो, फिर चलो।|यहाँ आराम से सोच सकते हो।|एक बाज़ी खेलो|बाज़ी जारी रखो|आज की पहेली|सीखो|शुरुआत से आख़िरी दौर तक|खेलो|विक्रम उस्ताद या उनके दरबार से|पहेली|रोज़ पाँच, तुम्हारे स्तर की|छोटे खेल|थोड़े आराम के लिए`,
ta:`தெனாலிராமன் · உன் சதுரங்க ஆசான்|அடுத்த நகர்வுக்குத் தயாரா?|தினமும் ஒரு நல்ல நகர்வு போதும்.|முதலில் பார், பிறகு நகர்த்து.|இங்கே நிதானமாக யோசிக்கலாம்.|ஒரு ஆட்டம் ஆடு|ஆட்டத்தைத் தொடர்|இன்றைய புதிர்|கற்றுக்கொள்|தொடக்கம் முதல் இறுதி வரை|விளையாடு|தெனாலி அல்லது அரசவையுடன்|புதிர்கள்|தினமும் ஐந்து, உன் நிலைக்கேற்ப|குட்டி ஆட்டங்கள்|சின்ன இடைவேளைக்கு`,
bn:`গোপাল ভাঁড় · তোমার দাবার গুরু|পরের চালের জন্য তৈরি?|দিনে একটা ভালো চালই যথেষ্ট।|আগে দেখো, তারপর চালো।|এখানে ধীরেসুস্থে ভাবা যায়।|একটা খেলা খেলো|খেলা চালিয়ে যাও|আজকের ধাঁধা|শেখো|শুরু থেকে শেষ পর্যন্ত|খেলো|গোপাল বা তার সভার সঙ্গে|ধাঁধা|দিনে পাঁচটা, তোমার মতো করে|ছোট খেলা|একটু বিরতির জন্য`,
mr:`चतुर आजी · तुझी बुद्धिबळाची गुरू|पुढच्या चालीसाठी तयार?|रोज एक चांगली चाल पुरेशी आहे.|आधी बघ, मग चाल.|इथे शांतपणे विचार करता येतो.|एक डाव खेळ|डाव पुढे खेळ|आजचं कोडं|शिक|सुरुवातीपासून शेवटापर्यंत|खेळ|आजी किंवा तिच्या दरबाराशी|कोडी|रोज पाच, तुझ्या पातळीची|छोटे खेळ|थोड्या विश्रांतीसाठी`,
te:`పరమానందయ్య · నీ చదరంగం గురువు|తర్వాతి ఎత్తుకు సిద్ధమా?|రోజుకు ఒక మంచి ఎత్తు చాలు.|ముందు చూడు, తర్వాత కదుపు.|ఇక్కడ నిదానంగా ఆలోచించవచ్చు.|ఒక ఆట ఆడు|ఆట కొనసాగించు|నేటి పజిల్|నేర్చుకో|మొదటి ఎత్తు నుంచి చివరి ఎత్తు వరకు|ఆడు|గురువుగారితో లేదా ఆయన సభతో|పజిళ్లు|రోజుకు ఐదు, నీ స్థాయికి తగ్గట్టు|చిన్న ఆటలు|చిన్న విరామానికి`
 }).map(([l,x])=>{const a=x.split('|');if(a.length!==16)throw Error('hof.mjs '+l+': '+a.length);return [l,{kop:a[0],titel:a.slice(1,5),speel:a[5],verder:a[6],puzzel:a[7],tegels:[8,10,12,14].map(i=>[a[i],a[i+1]])}]}))
};
/* Wat de coach doet: onder de titel (volwassenen) en in zijn tekstballon (kinderen). */
const COACH=Object.fromEntries(`nl|Je speelt nooit alleen. Ik kijk mee en leg uit waarom een zet goed of fout is.|Speel maar! Ik leg uit wat beter kan.
en|You never play alone. I look over your shoulder and explain why a move works, or why it doesn’t.|Just play! I’ll show you what to improve.
es|Nunca juegas solo. Miro contigo y te explico por qué una jugada es buena o mala.|¡Tú juega! Yo te explico cómo mejorar.
fr|Tu ne joues jamais seul. Je regarde avec toi et j’explique pourquoi un coup est bon ou mauvais.|Joue ! Je t’explique comment faire mieux.
de|Du spielst nie allein. Ich schaue mit und erkläre, warum ein Zug gut oder schlecht ist.|Spiel los! Ich erkläre dir, was besser geht.
pt|Você nunca joga sozinho. Eu acompanho e explico por que um lance é bom ou ruim.|Pode jogar! Eu explico como melhorar.
sw|Huchezi peke yako kamwe. Niko kando yako na ninaeleza kwa nini hatua ni nzuri, au si nzuri.|Wewe cheza tu! Nitakuonyesha cha kuboresha.
tr|Asla yalnız oynamazsın. Yanında olur, bir hamlenin neden iyi ya da kötü olduğunu anlatırım.|Sen oyna! Neyi daha iyi yapacağını ben anlatırım.
ar|لن تلعب وحدك أبدًا. أتابع معك وأشرح لماذا كانت النقلة جيدة أو سيئة.|هيا العب! وأنا أشرح لك كيف تتحسّن.
zh|你不是一个人在下棋。我会陪你看棋，告诉你这步为什么好，为什么不好。|放心下！我来教你怎么下得更好。
yue|你唔係一個人捉棋。我會陪住你睇，講你知呢步點解好、點解唔好。|放心捉啦！我教你點樣捉得更好。
in|You never play alone. I watch every game with you and explain why a move is good or bad.|Just play! I’ll show you how to do better.
hi|तुम कभी अकेले नहीं खेलते। मैं साथ देखता हूँ और समझाता हूँ कि चाल अच्छी या ग़लत क्यों है।|बस खेलो! बेहतर कैसे खेलें, मैं बताऊँगा।
ta|நீ தனியாக ஆடுவதில்லை. நானும் கூடவே பார்த்து, ஒரு நகர்வு ஏன் நல்லது, ஏன் தவறு என்று விளக்குவேன்.|நீ ஆடு! எப்படி இன்னும் நன்றாக ஆடலாம் என்று நான் சொல்கிறேன்.
bn|তুমি কখনও একা খেলো না। আমি সঙ্গে দেখি আর বুঝিয়ে দিই, একটা চাল কেন ভালো বা ভুল।|তুমি খেলো! কীভাবে আরও ভালো হবে, আমি বলে দেব।
mr|तू कधीच एकटा खेळत नाहीस. मी सोबत बघते आणि चाल चांगली की चुकीची, ते समजावते.|तू खेळ! अजून चांगलं कसं खेळायचं ते मी सांगते.
te|నువ్వు ఎప్పుడూ ఒంటరిగా ఆడవు. నేనూ చూస్తూ, ఒక ఎత్తు ఎందుకు మంచిదో, ఎందుకు తప్పో వివరిస్తాను.|నువ్వు ఆడు! ఇంకా బాగా ఎలా ఆడాలో నేను చెబుతాను.`.split('\n').map(r=>{const [l,...t]=r.split('|');return [l,t]}));
const OVERAL=Object.fromEntries(`nl|Met dezelfde account kun je aanmelden op schaakacademie.be, chesselot.com en chessmahal.com.
en|The same account works on schaakacademie.be, chesselot.com and chessmahal.com.
es|La misma cuenta sirve en schaakacademie.be, chesselot.com y chessmahal.com.
fr|Le même compte fonctionne sur schaakacademie.be, chesselot.com et chessmahal.com.
de|Dasselbe Konto gilt auf schaakacademie.be, chesselot.com und chessmahal.com.
pt|A mesma conta funciona em schaakacademie.be, chesselot.com e chessmahal.com.
sw|Akaunti ileile inafanya kazi kwenye schaakacademie.be, chesselot.com na chessmahal.com.
tr|Aynı hesap schaakacademie.be, chesselot.com ve chessmahal.com sitelerinde geçerlidir.
ar|الحساب نفسه يعمل على schaakacademie.be وchesselot.com وchessmahal.com.
zh|同一个账号可以在 schaakacademie.be、chesselot.com 和 chessmahal.com 登录。
yue|同一個帳戶可以喺 schaakacademie.be、chesselot.com 同 chessmahal.com 登入。
in|The same account works on schaakacademie.be, chesselot.com and chessmahal.com.
hi|यही खाता schaakacademie.be, chesselot.com और chessmahal.com पर भी चलता है।
ta|இதே கணக்கு schaakacademie.be, chesselot.com, chessmahal.com ஆகிய தளங்களிலும் வேலை செய்யும்.
bn|এই একই অ্যাকাউন্ট schaakacademie.be, chesselot.com আর chessmahal.com-এও চলে।
mr|हेच खाते schaakacademie.be, chesselot.com आणि chessmahal.com वरही चालते.
te|ఇదే ఖాతా schaakacademie.be, chesselot.com, chessmahal.com లలో కూడా పనిచేస్తుంది.`.split('\n').map(r=>r.split('|')));
for(const l in HOFTEKST)[HOFTEKST[l].coach,HOFTEKST[l].kind]=COACH[l];
const EERSTE=Object.fromEntries(`nl|Speel een rustige partij. Winnen hoeft niet, ik help je onderweg.
en|Play a calm game. You don’t have to win, and I’ll help along the way.
es|Juega una partida tranquila. No hace falta ganar, yo te ayudo.
fr|Joue une partie tranquille. Pas besoin de gagner, je t’aide en chemin.
de|Spiel eine ruhige Partie. Du musst nicht gewinnen, ich helfe dir unterwegs.
pt|Jogue uma partida tranquila. Não precisa ganhar, eu ajudo no caminho.
sw|Cheza mchezo tulivu. Si lazima ushinde, nitakusaidia njiani.
tr|Sakin bir oyun oyna. Kazanman gerekmiyor, yol boyunca yardım ederim.
ar|العب مباراة هادئة. ليس عليك أن تفوز، وسأساعدك في الطريق.
zh|安心下一盘。不一定要赢，我会一路帮你。
yue|慢慢捉一盤。唔使一定要贏，我會一路幫你。
in|Play a calm game. You don’t have to win, and I’ll help along the way.
hi|आराम से एक बाज़ी खेलो। जीतना ज़रूरी नहीं, मैं साथ में मदद करूँगा।
ta|நிதானமாக ஒரு ஆட்டம் ஆடு. வெல்ல வேண்டும் என்று இல்லை, நான் கூடவே உதவுவேன்.
bn|ধীরেসুস্থে একটা খেলা খেলো। জিততেই হবে এমন নয়, আমি সঙ্গে সাহায্য করব।
mr|शांतपणे एक डाव खेळ. जिंकायलाच हवं असं नाही, मी सोबत मदत करते.
te|నిదానంగా ఒక ఆట ఆడు. గెలవాల్సిన అవసరం లేదు, నేను తోడుగా సాయం చేస్తాను.`.split('\n').map(r=>r.split('|')));
for(const l in HOFTEKST){HOFTEKST[l].overal=OVERAL[l];HOFTEKST[l].eerste=EERSTE[l];HOFTEKST[l].terug=TERUG[l]}
/* Wijzigingen in de code, na die van de eenvoudige indeling. */
const plat=t=>[t.kop,...t.titel,t.speel,t.verder,t.puzzel,...t.tegels.flat(),t.coach,t.kind,t.overal,t.eerste,...t.terug];
const genummerd=()=>{let n=0;const w=()=>'\uE102'+n+++'\uE103';return {kop:w(),titel:[w(),w(),w(),w()],speel:w(),verder:w(),puzzel:w(),tegels:[0,1,2,3].map(()=>[w(),w()]),coach:w(),kind:w(),overal:w(),eerste:w(),terug:TERUG.nl.map(()=>w())}};
/* Zet na het vertalen van de rest de echte woorden op hun plaats. */
/* Clubs: buiten het Nederlands geen Belgische en Nederlandse clubs, wel de eigen bond en de wereldlijst van FIDE. */
const AICF=['https://aicf.in/','All India Chess Federation'],BOND={en:[['https://new.uschess.org/club-search-and-affiliate-directory','Clubs in the USA'],['https://www.englishchess.org.uk/','English Chess Federation']],es:[['https://feda.org/','Federación Española de Ajedrez']],fr:[['http://www.echecs.asso.fr/','Fédération Française des Échecs']],de:[['https://www.schachbund.de/','Deutscher Schachbund']],in:[AICF],hi:[AICF],ta:[AICF],bn:[AICF],mr:[AICF],te:[AICF]};
export function clubs(s,L){const v=/\+newsLink\('https:\/\/blog\.frbe[^\n]*\n\s*\+newsLink\('https:\/\/schaakbond\.nl[^\n]*?'\)\+/;if(!v.test(s))throw Error('clubs '+L);
 return s.replace(v,()=>[...(BOND[L]||[]),['https://directory.fide.com/list/member_federations/main',L==='en'||L==='in'?'Every country (FIDE)':'FIDE']].map(([u,t])=>"+newsLink('"+u+"','"+t+"')").join('\n  ')+'+')}
export function hofWoorden(s,L){const p=plat(HOFTEKST[L]);return reactieWoorden(clubs(s,L),L).replace(/\uE102(\d+)\uE103/g,(_,i)=>p[i].replace(/'/g,'’'))}
export function hofLijst(L,puzzelpad='./uitleg/puzzel-van-de-dag.html',nummers=false){const t=nummers?genummerd():HOFTEKST[L],q=x=>"'"+x.replace(/'/g,'’')+"'";
 const kort=nl=>{const i=KORT.nl.indexOf(nl);if(i<0)throw Error('hof.mjs: '+nl);return L==='en'?{'Drie levens':'Three lives','De Ridder op volle kracht':'Sir Chesselot, full power'}[nl]:L==='hi'||L==='in'?KORT.bron[i]:'\uE100'+i+'\uE101'};
 return [
 ["function knightLook(){","function knightLook(){document.documentElement?.classList?.toggle('hof',isKnight());try{localStorage.setItem('schaak-look',isKnight()?'hof':'bende')}catch{}"],
 [/^function nav\(\)\{/m,"function nav(){knightLook();"],
 ["function mahalHTML(){",`/* Startscherm voor jeugd en volwassenen. */
function hofHTML(st){
 const dag=Math.floor(Date.now()/864e5),titel=dubbedNow()?'Het hele hof daagt je uit. Wie neem jij eerst?':[${t.titel.map(q)}][dag%4],bezig=duel&&!duel.over;
 const p=(id,k,t,s)=>'<button id="'+id+'" class="hof-tegel">'+pieceMarkup(k)+'<span><strong>'+t+'</strong><small>'+s+'</small></span></button>';
 return '<section class="hof-hero" data-pak="'+dag%3+'"><div class="hof-woord"><p class="hof-kop">${t.kop}</p><h1>'+titel+'</h1><p class="hof-coach">${q(t.coach).slice(1,-1)}</p><div class="hof-acties"><button id="hofGo">'+(bezig?${q(t.verder)}:${q(t.speel)})+'</button><a href="${puzzelpad}">${t.puzzel}</a></div></div><div class="hof-portret" aria-hidden="true"></div></section>'
  +'<div class="hof-tegels">'+${t.tegels.map(([a,b],i)=>`p('${['mLearn','mPlay','mPuzzle','mMela'][i]}','${'PNQR'[i]}',${q(a)},${q(b)})`).join('+')}+'</div>';
}
function dubbedNow(){const d=justDubbed;justDubbed=false;return d}
function mahalHTML(){
 if(isKnight())return hofHTML();`],
 ["<p class=\"mahal-say\">'+hello+'</p>",`<p class="mahal-say"><b>'+hello+'</b><small>${q(t.kind).slice(1,-1)}</small></p>`],
 ["Je oefeningen en partijlessen worden gesynchroniseerd met je account.'","Je oefeningen en partijlessen worden gesynchroniseerd met je account.'+' '+${q(t.overal)}"].map(x=>x.replace('${q(t.overal)}',q(t.overal))),
 /* Spelletjes voor volwassenen: geen kinderfiguurtjes en sterrenjachten, wel de uitdagingen van het hof. */
 ["function melaPage(){",`function hofSpelen(){
 $('#main').innerHTML=header(${q(t.tegels[3][0])},${q(t.tegels[3][1])})
  +'<div class="pic-grid two"><button id="joustStart" class="pic-tile k3"><span class="pic-emoji">🐎</span><strong>Het steekspel</strong><small>${kort('Drie levens')}</small></button><button id="finalStart" class="pic-tile k2"><span class="pic-emoji strijd"></span><strong>De eindstrijd</strong><small>${kort('De Ridder op volle kracht')}</small></button></div>'
  +'<div class="training-tools hof-spelen">'
  +trainingTool('mate2','Mat in twee',getMod('mate2').length+' stellingen','Voor wie mat in één al vlot ziet.')
  +trainingTool('tactic','Winnende combinaties',getMod('tactic').length+' stellingen','Eén zet wint. Reken een paar zetten vooruit.')
  +'</div><a class="vriend-kaart" href="${puzzelpad}"><span aria-hidden="true">'+pieceMarkup('Q')+pieceMarkup('k')+'</span><span><strong>${t.puzzel}</strong></span><b aria-hidden="true">›</b></a>'
  +'<a class="vriend-kaart" href="./uitleg/schaken-met-een-vriend.html"><span aria-hidden="true">'+pieceMarkup('N')+pieceMarkup('n')+'</span><span><strong>'+'Speel met een vriend'+'</strong><small>'+'Stuur een link en speel samen schaak. Gratis, zonder account en zonder chat.'+'</small></span><b aria-hidden="true">›</b></a>';
 bind('joustStart',startJoust);bind('finalStart',startFinal);bind('mate2',()=>startExtra('mate2'));bind('tactic',()=>startExtra('tactic'));
}
function melaPage(){
 if(isKnight())return hofSpelen();`],
 ...terugLijst(t.terug,q),
 ["'Speel een rustige partij. Winnen hoeft niet, ik help je onderweg.'",q(t.eerste)],
 ["Dan kun je je hier aanmelden.'","Dan kun je je hier aanmelden.'+' '+"+q(t.overal)],
 ["(theme?roleFace('adventure '+theme)","(theme&&!isKnight()?roleFace('adventure '+theme)"],
 [":roleFace(view==='progress'?'sports':view==='module'?",":roleFace(isKnight()?(view==='progress'?'sports':'teacher'):view==='progress'?'sports':view==='module'?"],
 ["data-open=\"'+m.id+'\">'+roleFace('adventure '+m.id)","data-open=\"'+m.id+'\">'+(isKnight()?'<span class=\"hof-stuk\" aria-hidden=\"true\">'+pieceMarkup({mate:'Q',mate2:'Q',fork:'N',tactic:'N',pin:'B',defense:'R',vision:'K'}[m.id]||'P')+'</span>':roleFace('adventure '+m.id))"],
 ["function bindMahal(){bindCoach();","function bindMahal(){bindCoach();bind('hofGo',()=>go('duel'));"]
 ];}
const GEZ=['impressed','approve','alert','skeptic','win','gracious','relief','concern','draw'].map(m=>'[data-mood='+m+']');
/* Welke Ridder waar: basis is de map met de tekeningen, sel de voorwaarde. */
const beeld=(sel,map)=>`${sel} body .ridder-sprite.ridder-sprite.ridder-sprite:not(${GEZ.join(',')}){background-image:url(${map}ridder-armour.webp)!important}
${sel} body .ridder-sprite.ridder-sprite.ridder-sprite:is(${GEZ.join(',')}){background-image:url(${map}ridder-harnas-gezichten.webp)!important}
`;
/* kinder: map met de cartoonridder als die niet de gewone tekening is (Nederlands); hof: map met de geschilderde. */
export function hofStijl({kinder,hof='assets/hof/',H,letter,kasteel}){
 if(!kasteel)throw Error('hof.mjs: kasteel ontbreekt');
 return kleurHof(H,letter,(kinder?beeld('html:not(.hof)',kinder)+`html:not(.hof) body .role-face:not(.adventure,.newsreader){background-image:url(${kinder}ridder-armour.webp)!important}\n`:'')+(hof!=='assets/'?beeld('html.hof',hof):'')+fs.readFileSync(V+'hof.css','utf8').replace(/HOFMAP\//g,hof).replace(/KASTEELBREED/g,'assets/'+kasteel+'-breed.svg').replace(/KASTEELSMAL/g,'assets/'+kasteel+'-smal.svg'));
}
/* Zelfde strakke stijl, in de kleur en het lettertype van de taal. De coaches hebben geen aparte strenge blik in blad 2, dus de eindstrijd gebruikt daar blad 1. */
function kleurHof(H,letter,css){
 if(H==null)return css;
 css=css.replace(/#0e1826|#111f31|#121f31|#0b1420|#15243a|#2b3e5a/g,x=>'hsl('+H+' '+({'#0e1826':'42% 9%','#0b1420':'44% 7%','#15243a':'38% 16%','#2b3e5a':'30% 28%'}[x]||'40% 12.5%')+')')
  .replace(/url\((\S+?)ridder-harnas-gezichten\.webp\) 100% 0\/300% 300%/g,'url($1ridder-armour.webp) 100% 100%/300% 200%');
 return letter?css.replace(/Georgia,"Times New Roman",serif/g,letter).replace(/font-weight:400!important/g,'font-weight:700!important').replace(/font:400 21px/g,'font:700 20px'):css;
}

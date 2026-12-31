/* Zet de Hindi schermen uit hi-zinnen.mjs om naar Engels voor India. Langste teksten eerst. */
const P=`होम|Home
सीखो|Learn
बाज़ी|Match
खेलो|Play
मेला|Mela
अभ्यास|Train
खोजो|Discover
रोमांच|Adventure
इनाम|Prizes
आज की पहेली|Puzzle of the day
तीन कोशिशें। कर पाओगे?|Three tries. Can you crack it?
आओ, खेलते हैं!|Come, let's play!
आज क्या सीखें?|What shall we learn today?
तैयार हो?|Ready?
शाबाश, तुम आ गए!|Shabash, you're here!
शतरंज महल|Chess Mahal
आगे बढ़ो|Keep going
पहली चाल से|From move one
बाज़ी जारी है|Your game is waiting
विक्रम और दोस्त|Vikram and friends
पहेली|Puzzles
रोज़ की पाँच|Five a day
छोटे खेल|Mini-games
आसान|Easy
ठीक-ठाक|Okay-okay
कठिन|Hard
बहुत कठिन|Very hard
किससे खेलोगे?|Who will you play?
मेरा रंग|My colour
सफ़ेद|White
काला|Black
मोहरे बदलो|Change the pieces
विक्रम उस्ताद|Vikram Ustad
हरा दिया|Beaten
पतंग का पेंच|The Kite Fight
तीन पतंगें|Three kites
महामुक़ाबला|The Big Final
विक्रम, पूरी ताक़त|Vikram, full power
मेरी बाज़ियाँ|My games
घोड़ा अकेला मोहरा है जो कूद सकता है।|The knight is the only piece that can jump.
बिसात पर 64 खाने होते हैं।|A chessboard has 64 squares.
सबसे छोटी मात सिर्फ़ दो चालों में हो जाती है।|The fastest checkmate takes only two moves.
छोटा-सा प्यादा वज़ीर बन सकता है।|A little pawn can become a queen.
पहले 4 चालों के बाद ही अरबों अलग बाज़ियाँ हो सकती हैं।|After just 4 moves each, billions of different games are possible.
राजा कभी मारा नहीं जाता। मात होते ही खेल ख़त्म।|The king is never captured. Checkmate, and the game is over.
पैदल|Foot soldiers
घुड़सवार|Horses
हाथी|Elephants
मंत्री|Minister
विश्वनाथन आनंद|Viswanathan Anand
5 बार विश्व चैंपियन|World Champion 5 times
डी. गुकेश|D. Gukesh
18 साल में विश्व चैंपियन, 2024|World Champion at 18, in 2024
दिव्या देशमुख|Divya Deshmukh
महिला विश्व कप, 2025|Women's World Cup, 2025
प्रणव वेंकटेश|Pranav Venkatesh
रैपिड विश्व चैंपियन, 2026|World Rapid Champion, 2026
शतरंज भारत से आया!|Chess comes from India!
क़रीब 1500 साल पहले इसका नाम था|About 1500 years ago it was called
चतुरंग|Chaturanga
क्या तुम जानते हो?|Did you know?
भारत के सितारे|India's stars
ताज़ा ख़बरें|Fresh news`.split('\n').map(l=>l.split('|')).sort((a,b)=>b[0].length-a[0].length);
/* Een apostrof moet ontsnapt worden, want de teksten staan in de code tussen enkele aanhalingstekens. */
const N=t=>t.normalize('NFC');
export const vertaal=s=>{s=N(s);for(const [a,b] of P)s=s.split(N(a)).join(b.replace(/'/g,'’'));return s.replace(/<\/strong>।/g,'</strong>.')};

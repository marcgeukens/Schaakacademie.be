/* Acht schaakspelletjes die telkens iets oefenen wat je in een echte partij nodig hebt. Eerst de makers (nagerekend in tests/test-spelletjes.mjs), dan het scherm.
   R = de spelregels uit het rijk: {parse,play,legal,inCheck,attacks,attacked,color,type,sq}. g = een functie die toeval geeft tussen 0 en 1. z = zwaarte 0 tot 6. */
export const SOORTEN=['blijft','bouw','jacht','vork','los','ruil','red','meester','spreuk'];
const W={P:1,N:3,B:3,R:5,Q:9,K:99},leeg=()=>Array(64).fill(null),kies=(g,l)=>l[Math.floor(g()*l.length)],stand=(b,c='w')=>({b,c,rights:'-',ep:'-'}),afst=(a,b)=>Math.max(Math.abs(a%8-b%8),Math.abs((a>>3)-(b>>3)));
const plaats=(g,b,p,ok=()=>true)=>{for(let k=0;k<60;k++){const i=Math.floor(g()*64);if(b[i]||/p/i.test(p)&&(i<8||i>55)||!ok(i))continue;b[i]=p;return i}return -1};
/* ---- De laatste blijft: elke zet slaat een eigen stuk, tot er één overblijft. ---- */
export const slagen=(R,b)=>b.flatMap((p,i)=>p?R.attacks(b,i).filter(j=>b[j]&&b[j]!=='K').map(j=>[i,j]):[]);
const slaan=(b,[i,j])=>{const c=b.slice();c[j]=c[i];c[i]=null;return c};
export function weg(R,b,tel={n:0},max=9){if(b.filter(Boolean).length===1){tel.n++;return []}let uit=null;for(const m of slagen(R,b)){if(tel.n>=max)break;const w=weg(R,slaan(b,m),tel,max);if(w)uit??=[m,...w]}return uit}
function blijft(R,g,z){const n=[3,4,4,5,5,6,7][z],soort=z<2?['R','B','Q','N','R']:['R','B','N','P','N','R','B','P','K','Q'];let best=null;
 for(let t=0;t<14||!best;t++){let b=leeg(),mis=0;plaats(g,b,kies(g,soort));while(b.filter(Boolean).length<n&&mis<40){const a=kies(g,b.map((p,i)=>p?i:-1).filter(i=>i>=0)),p=b[a],q=kies(g,soort);if(q==='K'||q==='P'&&(a<8||a>55)){mis++;continue}const l=[];for(let i=0;i<64;i++)if(!b[i]&&!(p==='P'&&(i<8||i>55))){const c=b.slice();c[a]=q;c[i]=p;if(R.attacks(c,i).includes(a))l.push(c)}if(l.length)b=kies(g,l);else mis++}
  if(b.filter(Boolean).length<n||b.filter(p=>p==='K').length>1)continue;const tel={n:0};if(!weg(R,b,tel,30))continue;const eerste=slagen(R,b).length,w=tel.n*2-eerste;if(!best||w<best.w)best={b,w};if(t>300)break}
 return {s:stand(best.b)}}
/* ---- Zet het mat neer: plaats één stuk zodat het schaakmat is. ---- */
export function matvelden(R,b,p){const k=b.indexOf('k'),l=[];for(let i=0;i<64;i++){if(b[i]||p==='P'&&(i<8||i>55))continue;const c=b.slice();c[i]=p;if(!R.attacks(c,i).includes(k))continue;if(!R.legal(stand(c,'b')).length)l.push(i)}return l}
/* Echte matbeelden, van makkelijk naar moeilijk: achter de paaltjes, ladder, herdersmat, steun van pion, paard, loper of koning, epaulet, Damiano, stikmat, Arabisch, Anastasia, hoek, Morphy, Greco, opera, Boden, Légal… */
export const MATBEELD=`R 6k1/5ppp/8/8/8/8/5PPP/6K1
R 4k3/R7/8/8/8/8/5PPP/6K1
Q r1bqkbnr/pppp2pp/2n5/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR
Q 5rk1/5pp1/8/8/8/3B4/5PPP/6K1
Q 5rk1/5pp1/8/6N1/8/8/5PPP/6K1
Q 5rk1/5p1p/5Pp1/8/8/8/5PPP/6K1
Q 5rk1/5p1p/6p1/8/8/2B5/5PPP/6K1
Q 5rk1/6p1/6P1/8/8/8/5PPP/6K1
Q 3rkr2/8/8/8/8/8/5PPP/6K1
N 6rk/6pp/8/8/8/8/5PPP/6K1
R 7k/8/5N2/8/8/8/5PPP/6K1
Q 3r1r2/4k3/8/5P2/8/8/5PPP/6K1
N 7k/7p/8/8/8/8/5P1P/5KR1
R 5r2/4Nppk/8/8/8/8/5PPP/6K1
P 6bk/7p/5P2/8/8/8/5PPP/6K1
Q 5r2/6pk/8/8/2B5/8/5PP1/5K2
B 5r1k/5p1p/8/8/3P4/8/5P1P/5KR1
R 4kb1r/p2n1ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5
N 5rk1/5p1p/8/8/8/8/1B3PPP/6K1
B 2kr4/3p4/2p5/8/5B2/8/5PPP/6K1
N r2q1bnr/ppp1kBpp/2np4/4N3/4P3/8/PPPP1PPP/R1BbK2R`.split('\n').map(x=>x.split(' '));
const pas=[];
function bouw(R,g,z){const n=MATBEELD.length,a=Math.min(n-9,Math.round(z*2.2)),b_=Math.min(n,a+9+z),l=[];for(let i=a;i<b_;i++)if(!pas.includes(i))l.push(i);const i=kies(g,l);pas.push(i);if(pas.length>6)pas.shift();
 const [p,f]=MATBEELD[i],r=g()<.5;let b=f.split('/').flatMap(x=>{const q=[...x].flatMap(c=>/\d/.test(c)?Array(+c).fill(null):[c]);return r?q.reverse():q});return {s:stand(b,'b'),p,m:matvelden(R,b,p)}}
/* ---- Koningsjacht: zet een kale koning mat. ---- */
export const JACHT={RR:9,Q:14,R:22};
function jacht(R,g,z){const wat=['RR','RR','Q','Q','R','R','R'][z];for(;;){const b=leeg();plaats(g,b,'k',i=>i%8>1&&i%8<6&&i>15&&i<48);plaats(g,b,'K',i=>i>47);for(const p of wat)plaats(g,b,p);const s=stand(b);if(R.inCheck({...s,c:'b'})||R.inCheck(s)||afst(b.indexOf('k'),b.indexOf('K'))<2)continue;if([...b.keys()].some(i=>/[RQ]/.test(b[i]||'')&&afst(i,b.indexOf('k'))<2))continue;return {s,par:JACHT[wat],wat}}}
export function vlucht(R,s,g){const l=R.legal(s);return l.map(m=>{const q=R.play(s,m),k=q.b.indexOf('k'),x=k%8-3.5,y=(k>>3)-3.5;return {m,w:(s.b[m.t]?50:0)+R.legal({...q,c:'b'}).length*.6-Math.max(Math.abs(x),Math.abs(y))*2-(Math.abs(x)+Math.abs(y))*.3+g()*.2}}).sort((a,b)=>b.w-a.w)[0]?.m}
/* ---- Vorkenjacht: spring naar een veld waar je twee grote stukken tegelijk aanvalt. ---- */
export function vorkpad(R,b){const start=b.indexOf('N'),groot=i=>/[kqr]/.test(b[i]||''),op=i=>{const c=b.slice();c[start]=null;c[i]='N';return c},veilig=i=>!R.attacked(op(i),i,'b'),raak=i=>R.attacks(op(i),i).filter(groot).length>1,van=new Map([[start,-1]]),rij=[start];
 while(rij.length){const i=rij.shift();if(i!==start&&raak(i)){const p=[];for(let k=i;k!==start;k=van.get(k))p.unshift(k);return p}for(const j of R.attacks(op(i),i))if(!b[j]&&!van.has(j)&&veilig(j)){van.set(j,i);rij.push(j)}}return null}
function vork(R,g,z){const ver=[1,1,2,2,3,3,4][z];for(let t=0;;t++){const b=leeg();for(const p of ['k',...(z>2?['q','r','r']:['q','r']).slice(0,z<1?2:4)])plaats(g,b,p,i=>i<48);for(let n=2+Math.min(3,z)+(t>400);n--;)plaats(g,b,g()<.75?'p':kies(g,['b','n']),i=>i<40);if(plaats(g,b,'N',i=>i>23)<0||R.attacked(b,b.indexOf('N'),'b'))continue;const p=vorkpad(R,b);if(!p||p.length!==ver&&!(t>1500&&p.length>=ver-1))continue;return {s:stand(b),pad:p}}}
/* ---- De stille dief: welk stuk is niet gedekt? ---- */
export const los_=(R,b)=>b.map((p,i)=>p&&p!=='k'&&R.color(p)==='b'&&!R.attacked(b,i,'b')?i:-1).filter(i=>i>=0);
function los(R,g,z){for(;;){const b=leeg();plaats(g,b,'k',i=>i<16);for(const p of ['q','r','b','n','p','p','p','n','r'].slice(0,3+z))plaats(g,b,p,i=>i<44);const l=los_(R,b);if(l.length===1&&(z<2||b[l[0]]!=='p'||g()<.3))return {s:stand(b),i:l[0]}}}
/* ---- De ruilmarkt: win je materiaal als je hier begint te slaan? ---- */
export function ruilwaarde(R,b,d,c='w',rij=[]){const l=b.map((p,i)=>p&&R.color(p)===c&&R.attacks(b,i).includes(d)?i:-1).filter(i=>i>=0).sort((x,y)=>W[R.type(b[x])]-W[R.type(b[y])]);if(!l.length)return 0;const n=b.slice(),win=W[R.type(b[d])];n[d]=n[l[0]];n[l[0]]=null;return Math.max(rij.length?0:-99,win-ruilwaarde(R,n,d,c==='w'?'b':'w',[...rij,1]))}
export const rond=(R,b,d)=>[R.color(b[d])==='b'?'w':'b',R.color(b[d])].map(c=>b.map((p,i)=>p&&i!==d&&R.color(p)===c&&R.attacks(b,i).includes(d)?i:-1).filter(i=>i>=0));
function ruil(R,g,z){const wil=g()<.5;for(;;){const b=leeg(),d=8*(2+Math.floor(g()*4))+1+Math.floor(g()*6);b[d]=kies(g,z<2?['n','b','p','r']:['p','p','n','b','r']);for(let n=2+Math.ceil(z/2);n--;){plaats(g,b,kies(g,['P','N','B','R','Q']),i=>i>15);plaats(g,b,kies(g,['p','n','b','r','q']),i=>i<48)}if(b.filter(p=>p==='q').length>1||b.filter(p=>p==='Q').length>1)continue;const [a,v]=rond(R,b,d);if(!a.length||z>0&&!v.length||a.length+v.length<Math.min(4,1+z/2))continue;const w=ruilwaarde(R,b,d);if(w===0||w>0!==wil)continue;return {s:stand(b),d,ja:w>0,w}}}
/* ---- Red de koning: je staat schaak. ---- */
function red(R,g,z){for(;;){const b=leeg(),k=z<3?48+Math.floor(g()*16):Math.floor(g()*64);b[k]='K';plaats(g,b,'k',i=>afst(i,k)>2);for(const p of [kies(g,['q','r','b','n']),...(z>1?[kies(g,['q','r','b'])]:[]),...(z>3?[kies(g,['r','n'])]:[]),'p'])plaats(g,b,p);for(let n=2+Math.ceil(z/2);n--;)plaats(g,b,kies(g,['R','B','N','P','P','Q']));const s=stand(b);if(!R.inCheck(s)||R.inCheck({...s,c:'b'}))continue;const l=R.legal(s);if(!l.length||l.length>(z<2?3:z<4?2:1))continue;return {s}}}
/* ---- Speel als de meester: oude, vrije partijen. t = vanaf welke zet jij kiest (alleen wit). ---- */
export const PARTIJ=[
 {n:'Légal – Saint-Brie, Paris 1750',t:4,z:'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#'},
 {n:'Paul Morphy – Karl & Isouard, Paris 1858',t:11,z:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#'},
 {n:'Richard Réti – Savielly Tartakower, Wien 1910',t:8,z:'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4 Qd8+ Kxd8 Bg5+ Kc7 Bd8#'},
 {n:'Adolf Anderssen – Lionel Kieseritzky, London 1851',t:18,z:'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#'},
 {n:'Adolf Anderssen – Jean Dufresne, Berlin 1852',t:19,z:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#'}];
/* Moderne partijen, van spelers die kinderen kennen. z(wart):1 = je speelt met zwart. Ze eindigen met opgave, niet altijd met mat. */
export const MODERN=[
 {n:'Magnus Carlsen – Hikaru Nakamura, Moscow 2019',t:23,z:'d4 Nf6 Nf3 d5 Bf4 c5 e3 e6 Nbd2 Bd6 Bxd6 Qxd6 dxc5 Qxc5 c4 dxc4 Bxc4 O-O Rc1 Qe7 O-O b6 Qe2 Bb7 Rfd1 Nbd7 Ba6 Nc5 Bxb7 Qxb7 Ne5 Ncd7 Qf3 Qa6 Nc6 Kh8 Nc4 Qxa2 g4 Nc5 Nd6 Nb3 Rc2 Qa4 Rc4 Qa6 g5 Nd7 Rh4 Nbc5 Nxf7+ Rxf7 Qxf7 Qe2 Rxd7 Nxd7 Qxd7 Rf8 Rf4'},
 {n:'Michał Krasenkow – Hikaru Nakamura, Barcelona 2007',t:20,zw:1,z:'Nf3 Nf6 c4 e6 g3 d5 Bg2 Be7 O-O O-O b3 a5 Nc3 c6 d4 Nbd7 Qc2 b6 e4 Ba6 Nd2 c5 exd5 cxd4 Nb5 exd5 Nxd4 Rc8 Re1 b5 Bb2 Re8 Qd1 bxc4 bxc4 Qb6 Rb1 dxc4 Nc6 Rxc6 Bxf6 Qxf2+ Kxf2 Bc5+ Kf3 Rxf6+ Kg4 Ne5+ Kg5 Rg6+ Kh5 f6 Rxe5 Rxe5+ Kh4 Bc8'},
 {n:'Magnus Carlsen – Sergey Karjakin, New York 2016',t:44,z:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Nb3 Be7 c4 a5 Be3 a4 Nc1 O-O Nc3 Qa5 Qd2 Na6 Be2 Nc5 O-O Bd7 Rb1 Rfc8 b4 axb3 axb3 Qd8 Nd3 Ne6 Nb4 Bc6 Rfd1 h5 Bf1 h4 Qf2 Nd7 g3 Ra3 Bh3 Rca8 Nc2 R3a6 Nb4 Ra5 Nc2 b6 Rd2 Qc7 Rbd1 Bf8 gxh4 Nf4 Bxf4 exf4 Bxd7 Qxd7 Nb4 Ra3 Nxc6 Qxc6 Nb5 Rxb3 Nd4 Qxc4 Nxb3 Qxb3 Qe2 Be7 Kg2 Qe6 h5 Ra3 Rd3 Ra2 R3d2 Ra3 Rd3 Ra7 Rd5 Rc7 Qd2 Qf6 Rf5 Qh4 Rc1 Ra7 Qxf4 Ra2+ Kh1 Qf2 Rc8+ Kh7 Qh6+'},
 {n:'Judit Polgár – Shakhriyar Mamedyarov, Bled 2002',t:15,z:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3 d4 Ng5 Bd5 Nxf7 Kxf7 Qf3+ Ke6 Qg4+ Kf7 Qf5+ Ke7 e6 Bxe6 Re1 Qd6 Bxe6 Nxe6 Ne4 Qe5 Bg5+ Kd7 Nc5+ Bxc5 Qf7+ Kd6 Be7+'},
 {n:'Levon Aronian – Viswanathan Anand, Wijk aan Zee 2013',t:14,zw:1,z:'d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bd6 O-O O-O Qc2 Bb7 a3 Rc8 Ng5 c5 Nxh7 Ng4 f4 cxd4 exd4 Bc5 Be2 Nde5 Bxg4 Bxd4+ Kh1 Nxg4 Nxf8 f5 Ng6 Qf6 h3 Qxg6 Qe2 Qh5 Qd3 Be3'},
 {n:'Magnus Carlsen – Wesley So, 2021',t:13,z:'e4 e5 Nf3 Nf6 Nc3 Nc6 a4 Bb4 Bd3 d6 O-O O-O Nd5 Bc5 c3 a5 Bc2 Nxd5 exd5 Ne7 Ng5 h6 d4 Bb6 Nh7 Re8 Nf6+ gxf6 Qh5 e4 Re1 f5 Bxh6 Nxd5 Bg5 f6 Bb3 c6 Re3 Kf8 Qg6 f4 Bh6+ Ke7 Qh7+'}];
/* Om de beurt: twee moderne partijen, dan een oude. In de Indiase uitgave begint het met Anand. */
function partijKeuze(niveau,india){let n=0;try{n=+localStorage.getItem('realm-partij')||0;localStorage.setItem('realm-partij',n+1)}catch{}if(n%3===2){const o=(n-2)/3;return PARTIJ[niveau<2?o%3:o%5]}const k=n-Math.floor(n/3);return MODERN[(india?[4,0,1,3,2,5]:[0,1,2,3,4,5])[k%6]]}
/* ---- De toverspreuk: verander één eigen stuk in een ander stuk, zodat het schaakmat is. Ontstaat uit een matbeeld waarin het matstuk betoverd werd. ---- */
export function spreuken(R,b){const k=b.indexOf('k'),l=[];for(let i=0;i<64;i++)if(/[QRBNP]/.test(b[i]||''))for(const p of 'QRBN')if(p!==b[i]){const c=b.slice();c[i]=p;if(R.attacks(c,i).includes(k)&&!R.legal(stand(c,'b')).length)l.push([i,p])}return l}
function spreuk(R,g,z){for(let n=0;;n++){const o=bouw(R,g,z);if(o.p==='P')continue;const b=o.s.b.slice(),i=kies(g,o.m);b[i]=kies(g,[...(i>7&&i<56&&z<5?['P']:[]),'N','B','R'].filter(p=>p!==o.p));for(let k=z>3?2:z>0?1:0;k--;)plaats(g,b,kies(g,['N','B','R']));if(R.inCheck(stand(b,'b'))||!R.legal(stand(b,'b')).length)continue;const l=spreuken(R,b);if(l.length&&l.length<(n>40?9:4))return {s:stand(b),l}}}
export function vanSan(R,s,t){t=t.replace(/[+#]/g,'');const l=R.legal(s);if(t[0]==='O')return l.find(m=>R.type(s.b[m.f])==='K'&&m.t-m.f===(t==='O-O'?2:-2));const [,p='P',vf,vr,doel]=/^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])$/.exec(t);const r=l.filter(m=>R.type(s.b[m.f])===p&&R.sq(m.t)===doel&&(!vf||R.sq(m.f)[0]===vf)&&(!vr||R.sq(m.f)[1]===vr));return r.length===1?r[0]:null}
export function speelPartij(R,p){let s=R.parse('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -');const st=[s],zt=[];for(const t of p.z.split(' ')){const m=vanSan(R,s,t);if(!m)throw Error(p.n+' '+t);zt.push(m);s=R.play(s,m);st.push(s)}return {st,zt}}
function keuzes(R,g,s,m){const l=R.legal(s).filter(q=>!(q.f===m.f&&q.t===m.t)),lekker=l.filter(q=>s.b[q.t]||R.inCheck(R.play(s,q))),u=[m];while(u.length<3&&l.length){const q=kies(g,lekker.length&&g()<.75?lekker:l);if(!u.some(x=>x.f===q.f&&x.t===q.t))u.push(q);else if(g()<.1)lekker.length=0}return u.map(x=>[g(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
export const MAAK={blijft,bouw,jacht,vork,los,ruil,red,spreuk};
const RONDES={blijft:5,bouw:6,jacht:3,vork:6,los:8,ruil:8,red:6,spreuk:6};
/* ================= HET SCHERM ================= */
export function spelletje({soort,R,el,T,K,esc,bord,KN,stuk,glij,niveau,wie,naam,klaar,terug,meter,sterren,stil,leeft}){
 const $=s=>el.querySelector(s),g=Math.random,partij=soort==='meester'?partijKeuze(niveau,T.india):null,zw=partij?.zw||0,film=partij&&speelPartij(R,partij),tot=partij?film.zt.length+1-zw-2*partij.t>>1:RONDES[soort];
 let n=0,mis=0,o=null,s=null,opt={},uit='',af=false,kiest=null,pad=[],zet=0,bezig=false,keus=null;const wacht=ms=>new Promise(f=>setTimeout(f,stil()?Math.min(ms,250):ms));
 const zwaar=()=>Math.max(0,Math.min(6,niveau+Math.floor(n/(tot-1||1)*3.4)));
 function nieuw(){af=false;uit='';kiest=null;pad=[];zet=0;opt={};if(partij){const i=2*(partij.t+n)+zw;s=film.st[i];o={m:film.zt[i],l:keuzes(R,g,s,film.zt[i])};if(i)opt={laatst:[film.zt[i-1].f,film.zt[i-1].t]}}else{o=MAAK[soort](R,g,soort==='jacht'?Math.min(6,niveau+n*2):zwaar());s=o.s;if(soort==='ruil')opt={kies:o.d}}teken()}
 const chips=()=>({jacht:()=>T.lb_zetten+' '+zet+' / '+o.par,blijft:()=>s.b.filter(Boolean).length+' → 1',vork:()=>T.lb_zetten+' '+zet+' · '+T.lb_par+' '+o.pad.length}[soort]?.()||'');
 function teken(m=null){
  const c=chips(),fig=x=>stuk(s.b[x.f])+' <b dir="ltr">'+R.sq(x.f)+' → '+R.sq(x.t)+'</b>';
  el.innerHTML='<div class="rk-spel sp-'+soort+'"><div class="rk-bord">'+bord(s,zw?{...opt,kant:'b'}:opt)+'</div><div class="rk-zij"><a class="rk-terug" href="#'+terug+'"><i aria-hidden="true">‹</i> '+T.terug+'</a>'+meter('🎲 '+T['pn_'+soort]+' · '+Math.min(n+1,tot)+'/'+tot,n/tot)+'<div class="rk-praat"><div class="rk-kop"><img src="'+wie+'" alt=""></div><div class="rk-woord"><strong>'+esc(naam)+'</strong><p>'+T['pd_'+soort]+'</p></div></div><div class="rk-kader">'
   +(soort==='bouw'?'<p class="sp-stuk">'+stuk(o.p)+'</p>':'')+(partij?'<p class="rk-klein">📖 '+esc(partij.n)+'</p>':'')+(c?'<p class="rk-chips"><span>'+c+'</span></p>':'')
   +(partij&&!af?'<div class="rk-rij kolom">'+o.l.map((x,i)=>'<button type="button" class="rk-knop sp-zet'+(keus===i?' mis':'')+'" data-k="'+i+'">'+fig(x)+'</button>').join('')+'</div>':'')
   +(soort==='ruil'&&!af?'<div class="rk-rij">'+KN('sJ','⚔ '+T.pf_ja,'')+KN('sN','✋ '+T.pf_nee,'')+'</div>':'')
   +(soort==='spreuk'&&!af?'<div class="rk-rij kolom sp-toverstaf">'+[...'QRBN'].map(p=>'<button type="button" class="rk-knop sp-zet" data-p="'+p+'" aria-label="'+T.stuk[p]+'"'+(kiest===null||s.b[kiest]===p?' disabled':'')+'>'+stuk(p)+'</button>').join('')+'</div>':'')
   +'<p class="rk-uit" role="status" aria-live="polite">'+uit+'</p><div class="rk-rij">'+(af?KN('sV',T.volgende+' ›','hoofd'):(soort==='blijft'&&pad.length?KN('sT','↶ '+T.terugzet)+KN('sL',T.leeg):'')+(/blijft|vork|bouw|los|red|spreuk/.test(soort)?KN('sH','💡 '+T.tip):''))+'</div></div></div></div>';
  el.querySelectorAll('.pz-bord [data-i]').forEach(b=>b.onclick=()=>{if(!af&&!bezig)tik(+b.dataset.i)});if(m)glij(m[0],m[1]);
  const op=(i,f)=>{const b=$('#'+i);if(b)b.onclick=f};op('sV',door);op('sT',()=>{s=pad.pop();opt={};uit='';teken()});op('sL',()=>{s=pad[0];pad=[];opt={};uit='';teken()});op('sH',tip);op('sJ',()=>antwoord(true));op('sN',()=>antwoord(false));
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>meester(+b.dataset.k));el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>tover(b.dataset.p));if(af)$('#sV').focus({preventScroll:true})}
 function door(){n++;if(n>=tot)return einde();nieuw()}
 const goed=(t='')=>{af=true;K.speel('goed');uit='<strong>✓</strong> '+t;teken()},fout=t=>{mis++;K.speel('fout');uit=t;teken();if(!stil())$('.pz-bord').animate([{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'none'}],{duration:240})};
 function tip(){mis+=.5;if(soort==='blijft'){const w=weg(R,s.b);if(w)opt={tip:w[0]};else uit=T.lb_vast}else if(soort==='vork'){const w=vorkpad(R,s.b);if(w)opt={tip:[w[0]]}}else if(soort==='bouw'){const k=s.b.indexOf('k'),l=[];for(let i=0;i<64;i++)if(!s.b[i]&&!(o.p==='P'&&(i<8||i>55))){const c=s.b.slice();c[i]=o.p;if(R.attacks(c,i).includes(k))l.push(i)}opt={doel:l}}else if(soort==='spreuk'){kiest=o.l[0][0];opt={tip:[kiest],kies:kiest}}else if(soort==='red'){opt={tip:[R.legal(s)[0].f]};kiest=null}else if(soort==='los'){const l=s.b.map((p,i)=>p&&p!=='k'&&i!==o.i?i:-1).filter(i=>i>=0);opt={tip:[o.i,...l.sort(()=>g()-.5).slice(0,1)]}}teken()}
 const eigen=(i)=>s.b[i]&&R.color(s.b[i])==='w';
 async function tik(i){
  if(soort==='blijft'){const l=slagen(R,s.b);if(kiest!==null&&l.some(([a,b])=>a===kiest&&b===i)){pad.push(s);const m=[kiest,i];s={...s,b:slaan(s.b,m)};kiest=null;opt={laatst:m};uit='';K.speel('slag');if(s.b.filter(Boolean).length===1){af=true;teken(m);await wacht(320);if(!leeft())return;return goed()}if(!slagen(R,s.b).length){mis+=.5;uit=T.pf_vast;K.speel('fout')}return teken(m)}
   if(!s.b[i])return;kiest=kiest===i?null:i;opt={kies:kiest,doel:kiest===null?[]:l.filter(x=>x[0]===i).map(x=>x[1])};return teken()}
  if(soort==='bouw'){if(s.b[i]||o.p==='P'&&(i<8||i>55))return;if(o.m.includes(i)){s={...s,b:s.b.with?.(i,o.p)||Object.assign(s.b.slice(),{[i]:o.p})};opt={goed:[i]};return goed()}const c=s.b.slice();c[i]=o.p;const raak=R.attacks(c,i).includes(c.indexOf('k')),vrij=raak?R.legal(stand(c,'b')):[];opt={tip:[...new Set(vrij.map(m=>m.t))],kies:i};return fout(raak?T.pf_ontsnapt:T.pf_geenschaak)}
  if(soort==='spreuk'){if(!/[QRBNP]/.test(s.b[i]||''))return;kiest=kiest===i?null:i;opt=kiest===null?{}:{kies:i};uit='';return teken()}
  if(soort==='los'){if(!s.b[i]||s.b[i]==='k')return;if(i===o.i){opt={goed:[i]};return goed()}const wie_=s.b.map((p,j)=>p&&j!==i&&R.color(p)==='b'&&R.attacks(s.b,j).includes(i)?j:-1).filter(j=>j>=0);opt={kies:i,tip:wie_};return fout(T.pf_gedekt)}
  if(soort==='vork'){const van=s.b.indexOf('N');if(!R.attacks(s.b,van).includes(i)||s.b[i])return;const b=s.b.slice();b[van]=null;b[i]='N';zet++;const gevaar=R.attacked(b,i,'b');if(gevaar){const door_=b.map((p,j)=>p&&R.color(p)==='b'&&R.attacks(b,j).includes(i)?j:-1).filter(j=>j>=0);opt={tip:door_,kies:i};return fout(T.pf_gepakt)}s={...s,b};const raak=R.attacks(b,i).filter(j=>/[kqr]/.test(b[j]||''));opt={laatst:[van,i],...(raak.length>1?{goed:raak}:{})};K.speel('zet');if(raak.length>1){af=true;teken([van,i]);await wacht(300);if(!leeft())return;return goed()}return teken([van,i])}
  if(soort==='red'||soort==='jacht'){
   const mag=(soort==='red'?ruw(kiest):R.legal(s)).filter(m=>m.f===kiest),m=mag.find(m=>m.t===i);
   if(kiest!==null&&m){const q=R.play(s,m);if(soort==='red'){if(R.inCheck(q,'w')){const van=kiest;kiest=null;opt={kies:i,laatst:[van,i]};return fout(T.pf_schaak)}const v=[m.f,m.t];s=q;kiest=null;opt={laatst:v,goed:[i]};af=true;teken(v);await wacht(260);if(!leeft())return;return goed()}
    s=q;zet++;kiest=null;opt={laatst:[m.f,m.t]};K.speel(R.inCheck(s)?'schaak':'zet');const l=R.legal(s);if(!l.length){if(R.inCheck(s)){af=true;teken([m.f,m.t]);await wacht(350);if(!leeft())return;if(zet>o.par)mis++;return goed(T.lb_zetten+' '+zet)}s=o.s;zet=0;opt={};return fout(T.pf_pat)}
    bezig=true;teken([m.f,m.t]);await wacht(420);if(!leeft())return;const a=vlucht(R,s,g);s=R.play(s,a);bezig=false;opt={laatst:[a.f,a.t]};K.speel('zet');if(!s.b.some(p=>/[QR]/.test(p||''))){s=o.s;zet=0;opt={};return fout(T.pf_gepakt)}uit='';return teken([a.f,a.t])}
   if(!eigen(i))return;kiest=kiest===i?null:i;opt={kies:kiest,doel:kiest===null?[]:(soort==='red'?ruw(i):R.legal(s).filter(m=>m.f===i)).map(m=>m.t)};return teken()}}
 /* Bij Red de koning toont het bord alle gewone zetten, ook die waarna je nog altijd schaak staat: dat moet jij zien. */
 function ruw(f){if(f===null)return [];const zonder={...s,b:s.b.map((p,i)=>p==='k'?'k':p)};return pseudo(zonder,f)}
 function pseudo(q,f){const p=R.type(q.b[f]),uit_=[];if(p==='P'){if(!q.b[f-8]){uit_.push(f-8);if(f>47&&!q.b[f-16])uit_.push(f-16)}for(const t of R.attacks(q.b,f))if(q.b[t]&&R.color(q.b[t])==='b')uit_.push(t)}else for(const t of R.attacks(q.b,f))if(!q.b[t]||R.color(q.b[t])==='b')uit_.push(t);return uit_.filter(t=>q.b[t]!=='k').map(t=>({f,t,...(p==='P'&&t<8?{p:'Q'}:{})}))}
 function antwoord(ja){const [a,v]=rond(R,s.b,o.d);opt={kies:o.d,goed:a,tip:v};const t=T.pf_tel.replace(/\bN\b/,a.length).replace(/\bM\b/,v.length);if(ja===o.ja)return goed(t);mis++;af=true;K.speel('fout');uit='<strong class="mis">✗</strong> '+t;teken()}
 /* Het stuk tolt rond en is een ander stuk. Geen mat? Dan zie je waar de koning heen kan, en springt het terug. */
 async function tover(p){if(kiest===null||bezig||af)return;const i=kiest,oud=s,b=s.b.slice();b[i]=p;s={...s,b};opt={goed:[i]};uit='';kiest=null;bezig=true;K.speel('slag');teken();const v=$('.pz-bord [data-i="'+i+'"] svg');if(v&&!stil())v.animate([{transform:'scale(.2) rotate(-300deg)',filter:'brightness(3)'},{transform:'scale(1.35) rotate(20deg)',filter:'brightness(1.8)',offset:.7},{transform:'none',filter:'none'}],{duration:560,easing:'ease-out'});await wacht(620);if(!leeft())return;bezig=false;if(o.l.some(([a,q])=>a===i&&q===p)){opt={goed:[i]};return goed()}const k=b.indexOf('k'),raak=R.attacks(b,i).includes(k)||R.inCheck(stand(b,'b'));opt={kies:i,tip:raak?[...new Set(R.legal(stand(b,'b')).map(m=>m.t))]:[]};bezig=true;fout(raak?T.pf_ontsnapt:T.pf_geenschaak);await wacht(1500);if(!leeft())return;bezig=false;s=oud;kiest=i;opt={kies:i};teken()}
 async function meester(i){const x=o.l[i];if(x.f===o.m.f&&x.t===o.m.t){keus=null;const v=[x.f,x.t],k=2*(partij.t+n)+zw;s=film.st[k+1];opt={laatst:v};uit='';af=true;K.speel(R.inCheck(s)?'schaak':'zet');teken(v);bezig=true;await wacht(520);if(!leeft())return;const a=film.zt[k+1];if(a){s=film.st[k+2];opt={laatst:[a.f,a.t]};K.speel('zet');teken([a.f,a.t]);await wacht(300);if(!leeft())return}bezig=false;return goed()}keus=i;fout(T.pf_meester);keus=null}
 function einde(){/* Bij ja of nee is de helft al geluk, dus daar ligt de lat hoger. */const q=soort==='ruil'?.45:1,st=mis<=tot*.15?3:mis<=tot*.4*q+.01?2:mis<=tot*.8*q+.01?1:0;el.innerHTML='<div class="rk-toneel breed"><div class="rk-kader sp-einde"><h1>'+T['pn_'+soort]+'</h1>'+sterren(st)+(st?'<p class="rk-lood">'+T.sp_ster+'</p>':'')+(partij?'<p>📖 '+esc(partij.n)+'</p>':'')+'<div class="rk-rij">'+KN('sW','‹ '+T.terug,st?'hoofd':'')+KN('sO','↻ '+T.tr_weer,st?'':'hoofd')+'</div></div></div>';if(st)klaar();else K.speel('verlies');$('#sW').onclick=()=>location.hash=terug;$('#sO').onclick=()=>spelletje(arguments_)}
 const arguments_={soort,R,el,T,K,esc,bord,KN,stuk,glij,niveau,wie,naam,klaar,terug,meter,sterren,stil,leeft};
 nieuw();
}

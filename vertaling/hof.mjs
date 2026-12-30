/* De volwassen versie: dezelfde site en knoppen, maar strak vormgegeven en met de geschilderde Ridder.
   In harnas als hij speelt, in vest, pak of tweed op de startpagina en bij de uitleg. Actief als <html> de klasse "hof" heeft. */
import fs from 'node:fs';
const V=new URL('./',import.meta.url).pathname;
export const HOFTEKST={
 nl:{kop:'De Ridder · jouw schaakcoach',titel:['Klaar voor je volgende zet?','Eén goede zet per dag is genoeg.','Eerst kijken, dan zetten.','Rustig nadenken mag hier.'],speel:'Speel een partij',verder:'Speel verder',puzzel:'Puzzel van de dag',tegels:[['Leren','Van opening tot eindspel'],['Spelen','Tegen de Ridder of zijn hof'],['Puzzels','Vijf per dag, op jouw niveau'],['Spelletjes','Voor tussendoor']],kracht:['Rustig','Gemiddeld','Sterk','Zeer sterk','Expert']},
 en:{kop:'Sir Chesselot · your chess coach',titel:['Ready for your next move?','One good move a day will do.','Look first, then move.','Take your time. We insist.'],speel:'Play a game',verder:'Continue your game',puzzel:'Puzzle of the day',tegels:[['Learn','From opening to endgame'],['Play','Sir Chesselot or his court'],['Puzzles','Five a day, at your level'],['Games','For a short break']]}
};
/* Wijzigingen in de code, na die van de eenvoudige indeling. */
export function hofLijst(L,puzzelpad){const t=HOFTEKST[L],q=x=>"'"+x.replace(/'/g,'’')+"'";
 return [
 ["function knightLook(){","function knightLook(){document.documentElement?.classList?.toggle('hof',isKnight());"],
 [/^function nav\(\)\{/m,"function nav(){knightLook();"],
 ["function mahalHTML(){",`/* Startscherm voor jeugd en volwassenen. */
function hofHTML(st){
 const dag=Math.floor(Date.now()/864e5),titel=dubbedNow()?'Het hele hof daagt je uit. Wie neem jij eerst?':[${t.titel.map(q)}][dag%4],bezig=duel&&!duel.over;
 const p=(id,k,t,s)=>'<button id="'+id+'" class="hof-tegel">'+pieceMarkup(k)+'<span><strong>'+t+'</strong><small>'+s+'</small></span></button>';
 return '<section class="hof-hero" data-pak="'+dag%3+'"><div class="hof-woord"><p class="hof-kop">${t.kop}</p><h1>'+titel+'</h1><div class="hof-acties"><button id="hofGo">'+(bezig?${q(t.verder)}:${q(t.speel)})+'</button><a href="${puzzelpad}">${t.puzzel}</a></div></div><div class="hof-portret" aria-hidden="true"></div></section>'
  +'<div class="hof-tegels">'+${t.tegels.map(([a,b],i)=>`p('${['mLearn','mPlay','mPuzzle','mMela'][i]}','${'PNQR'[i]}',${q(a)},${q(b)})`).join('+')}+'</div>';
}
function dubbedNow(){const d=justDubbed;justDubbed=false;return d}
function mahalHTML(){
 if(isKnight())return hofHTML();`],
 ["function bindMahal(){bindCoach();","function bindMahal(){bindCoach();bind('hofGo',()=>go('duel'));"]
 ];}
const GEZ=['impressed','approve','alert','skeptic','win','gracious','relief','concern','draw'].map(m=>'[data-mood='+m+']');
/* Welke Ridder waar: basis is de map met de tekeningen, sel de voorwaarde. */
const beeld=(sel,map)=>`${sel} body .ridder-sprite.ridder-sprite.ridder-sprite:not(${GEZ.join(',')}){background-image:url(${map}ridder-armour.webp)!important}
${sel} body .ridder-sprite.ridder-sprite.ridder-sprite:is(${GEZ.join(',')}){background-image:url(${map}ridder-harnas-gezichten.webp)!important}
`;
/* kinder: map met de cartoonridder als die niet de gewone tekening is (Nederlands); hof: map met de geschilderde. */
export function hofStijl({kinder,hof}){
 return (kinder?beeld('html:not(.hof)',kinder)+`html:not(.hof) body .role-face:not(.adventure,.newsreader){background-image:url(${kinder}ridder-armour.webp)!important}\n`:'')+(hof!=='assets/'?beeld('html.hof',hof):'')+fs.readFileSync(V+'hof.css','utf8').replace(/HOFMAP\//g,hof);
}

/* Schaakacademie.be is verhuisd naar chesselot.com/nl/. Deze pagina stuurt meteen door naar dezelfde pagina daar.
   Wat in deze browser bewaard was (voortgang, geen aanmelding), reist één keer mee achter het #-teken: dat deel gaat nooit naar een server. */
(function(){
 var S=/^(realm-|rijk-|schaak-(?!login|beheer|herstel)|schaakvriend|schaakspel|schaakacademie-|marc-schaakacademie)/,K='#verhuis=',h=location.hostname.replace(/^www\./,''),i,k;
 var AAN=1;
 if(AAN&&h==='schaakacademie.be'){
  var d={},n=0,uit='';
  try{for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(S.test(k)){d[k]=localStorage.getItem(k);n++}}if(n){uit=K+encodeURIComponent(JSON.stringify(d))+'&'+location.hash.slice(1);if(uit.length>1e6)uit=''}}catch(e){uit=''}
  location.replace('https://chesselot.com/nl'+location.pathname.replace(/\/index\.html$/,'/')+location.search+(uit||location.hash));
  return;
 }
 if(location.hash.indexOf(K)===0){
  var r=location.hash.slice(K.length),j=r.indexOf('&'),rest=j<0?'':r.slice(j+1);
  try{d=JSON.parse(decodeURIComponent(j<0?r:r.slice(0,j)));for(k in d)if(S.test(k)&&typeof d[k]==='string'&&localStorage.getItem(k)===null)localStorage.setItem(k,d[k])}catch(e){}
  history.replaceState(null,'',location.pathname+location.search+(rest?'#'+rest:''));
 }
})();

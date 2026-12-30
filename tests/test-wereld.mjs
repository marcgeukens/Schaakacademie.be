/* Elk figuur is in elke taal gekend, wordt nergens dubbel getoond en heeft al zijn gezichten. */
import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
const R=new URL('../',import.meta.url).pathname,X=JSON.parse(fs.readFileSync(R+'vertaling/uitleg.json','utf8')),som=f=>crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');let codes='',n=0;
for(const [l,L] of Object.entries(X))for(const s of [L.klas.s,L.vriend.s]){
 const map=R+(L.dir==='uitleg/'?'':L.dir.split('/')[0]+'/'),F=JSON.parse(/id="pz-data">([\s\S]*?)<\/script>/.exec(fs.readFileSync(R+L.dir+s+'.html','utf8'))[1]).figuren,W=F.filter(x=>x.w),zien=F.filter(x=>!x.d);
 const c=W.map(x=>x.i).sort().join();codes=codes||c;assert.equal(c,codes,l);assert.equal(new Set(F.map(x=>x.i)).size,F.length,l);
 const s2=zien.map(x=>som(x.w?R+x.w+(x.h?'.webp':'.svg'):map+'assets/bots/'+(x.h?'hof/'+x.i+'.webp':x.i+'.svg')));assert.equal(new Set(s2).size,s2.length,l+' dubbel');assert.equal(zien.length,40,l);
 for(const x of W){assert(x.n);for(const m of ['','-blij','-sip','-schrik','-denk'])assert(fs.existsSync(R+x.w+m+(x.h?'.webp':'.svg')),x.i+m)}n=zien.length}
console.log('wereld ok',codes.split(',').length,'gedeeld,',n,'te kiezen');

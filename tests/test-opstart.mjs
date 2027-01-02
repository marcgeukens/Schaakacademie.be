/* Elk script dat we publiceren moet kunnen starten: één dubbele naam en het hele avontuur blijft leeg. */
import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const R=new URL('../',import.meta.url).pathname;let n=0;
for(const d of ['','en/','in/','nl/','es/','hi/'])if(fs.existsSync(R+d))for(const f of fs.readdirSync(R+d))if(f.endsWith('.mjs')){execFileSync(process.execPath,['--check',R+d+f],{stdio:'pipe'});n++}
console.log('opstart klopt',n);

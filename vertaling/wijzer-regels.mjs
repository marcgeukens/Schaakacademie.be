/* Leest de spelregels uit bron.html en leidt er het boek en de andere goede zetten per openingsles van af. */
import fs from 'node:fs';import {maakBoek,LIJNEN} from './wijzer-boek.mjs';import {openingLessons} from '../openings.mjs';
const src=fs.readFileSync(new URL('bron.html',import.meta.url),'utf8'),a=src.indexOf("const FILES='abcdefgh'"),b=src.indexOf('function mate(s)',a);
export const sp=new Function(src.slice(a,b)+';return {parse,legal,play,code,sq}')();
const {nodes}=maakBoek(sp),START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',sl=s=>s.b.map(x=>x||'.').join('')+s.c+s.rights;
/* De lijnen in veldnotatie, met de naam na een sterretje. */
export const veldlijnen=()=>LIJNEN.map(l=>{let s=sp.parse(START),i=0;return l.map(w=>{const [san,n]=w.split('*'),k=san.replace(/[+#]/g,'');const m=sp.legal(s).find(m=>{if(k==='O-O')return m.castle&&m.t>m.f;if(k==='O-O-O')return m.castle&&m.t<m.f;const r=/^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])$/.exec(k),f=sp.sq(m.f);return !m.castle&&s.b[m.f].toUpperCase()===(r[1]||'P')&&sp.sq(m.t)===r[4]&&(!r[2]||f[0]===r[2])&&(!r[3]||f[1]===r[3])});s=sp.play(s,m);return sp.code(m)+(n?'*'+n:'')})});
let g=null;export const ookGoed=()=>g??=Object.fromEntries(openingLessons.map(l=>{let s=sp.parse(START);const o={};l.line.forEach(([z],i)=>{const x=[...nodes[sl(s)]||[]].filter(y=>y!==z&&y!=='d1h5');if(x.length&&s.c===l.side)o[i]=x;s=sp.play(s,sp.legal(s).find(m=>sp.code(m)===z))});return [l.id,o]}).filter(([,o])=>Object.keys(o).length));

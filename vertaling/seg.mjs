// Hulpfuncties: zoekt de leesbare tekst in JavaScript-code en in stukjes HTML.
import * as acorn from 'acorn';import * as walk from 'acorn-walk';
export const ATTR=/(aria-label|alt|title|placeholder|data-speak|aria-valuetext)="([^"]*)/g;
export function segs(v){
 if(!/[<>]/.test(v))return [[0,v.length]];
 const o=[];let i=0;const push=(a,b)=>{if(b>a)o.push([a,b])},first=v.indexOf('>'),lt=v.indexOf('<');
 if(first>=0&&(lt<0||first<lt)&&/"/.test(v.slice(0,first+1))){const q=v.indexOf('"');push(0,q);for(const m of v.slice(q,first).matchAll(ATTR))push(q+m.index+m[1].length+2,q+m.index+m[0].length);i=first+1}
 while(i<v.length){const a=v.indexOf('<',i);if(a<0||!/[a-z\/!]/i.test(v[a+1]||'a')){push(i,v.length);break}push(i,a);const b=v.indexOf('>',a),tag=v.slice(a,b<0?v.length:b);for(const m of tag.matchAll(ATTR))push(a+m.index+m[1].length+2,a+m.index+m[0].length);if(b<0)break;i=b+1}
 return o;
}
export function literals(s){const L=[];walk.fullAncestor(acorn.parse(s,{ecmaVersion:'latest',sourceType:'module'}),(n,_,anc)=>{const p=anc.at(-2);if(n.type==='Literal'&&typeof n.value==='string')L.push({a:n.start,b:n.end,v:n.value,p});if(n.type==='TemplateElement')L.push({a:n.start,b:n.end,v:n.value.cooked,raw:n.value.raw,t:1})});return L.sort((x,y)=>x.a-y.a)}
const P=/\b(pion|paard|loper|toren|dame|koning|Pion|Paard|Loper|Toren|Dame|Koning)\b/g;
export function tplP(t){const q=[],p=[];const k=t.replace(/\b[a-h][1-8]\b/g,m=>{q.push(m);return '§'}).replace(P,m=>{p.push(m);return m[0]<'a'?'Ω':'ω'});return [k,q,p]}
export const sent=t=>t.match(/[^.!?]*[.!?]+['")\]’”]*\s*|[^.!?]+$/g)||[t];

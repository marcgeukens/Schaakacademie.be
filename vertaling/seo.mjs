/* Schrijf voorkeursadressen in live taaledities en hun kopieën op de bronwebsite. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {TALEN} from './talen.mjs';

const BRON = 'https://schaakacademie.be/';
const CHESSELOT = 'https://chesselot.com/';
// Pas op true zetten als https://chesselot.com echt opent; anders botst het taalmenu op een foutpagina.
const MENU_NAAR_CHESSELOT = false;
const chesselotTalen = new Set(['en', 'es', 'fr', 'de', 'pt', 'tr', 'ar', 'zh', 'yue']);
const chesselotPaden = [...chesselotTalen].join('|');

function voorkeursadres(url) {
 const match = /^(?:https:\/\/schaakacademie\.be\/|\.\/)([^/]+)\/(.*)$/.exec(url);
 if (!match || !chesselotTalen.has(match[1])) return url;
 return CHESSELOT + (match[1] === 'en' ? '' : match[1] + '/') + match[2];
}

const loc = /<loc>([^<]+)<\/loc>/g;
const sitemapUrl = url => `  <url><loc>${url}</loc></url>`;
const sitemap = urls => '<?xml version="1.0" encoding="UTF-8"?>\n'
 + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
 + urls.map(sitemapUrl).join('\n') + '\n</urlset>\n';

function schrijf(bestand, bewerk) {
 if (!fs.existsSync(bestand)) return;
 const oud = fs.readFileSync(bestand, 'utf8');
 const nieuw = bewerk(oud);
 if (oud !== nieuw) fs.writeFileSync(bestand, nieuw);
}

function herschrijfKop(kop, canonical) {
 const heeftCanonical = /<link\b[^>]*\brel="canonical"/.test(kop);
 kop = kop.replace(/<(?:link|meta)\b[^>]*>/g, tag => {
  if (!/\b(?:rel="canonical"|hreflang="[^"]+"|property="og:url")/.test(tag)) return tag;
  return tag.replace(/\b(href|content)="([^"]+)"/g, (_, attr, url) => `${attr}="${voorkeursadres(url)}"`);
 });
 // JSON-LD URLs follow the same destination as the canonical tag.
 const bronUrl = new RegExp(`"${BRON.replaceAll('.', '\\.')}(${chesselotPaden})/[^"]*"`, 'g');
 kop = kop.replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
  schema => schema.replace(bronUrl, jsonUrl => JSON.stringify(voorkeursadres(JSON.parse(jsonUrl)))));
 if (canonical && !heeftCanonical) kop += `\n<link rel="canonical" href="${canonical}">\n`;
 return kop;
}

export function werkSeoBij(root = fileURLToPath(new URL('../', import.meta.url))) {
 for (const [taal, , , map] of TALEN) {
  const basis = path.join(root, map);
  if (!fs.existsSync(basis)) continue;
  const bestanden = fs.readdirSync(basis, {recursive: Boolean(map)});
  const uitleg = path.join(basis, 'uitleg');
  if (!map && fs.existsSync(uitleg)) {
   bestanden.push(...fs.readdirSync(uitleg, {recursive: true}).map(rel => path.join('uitleg', rel)));
  }
  for (const rel of bestanden) {
   if (!rel.endsWith('.html')) continue;
   const canonical = chesselotTalen.has(taal)
    ? voorkeursadres(BRON + map + rel.split(path.sep).join('/').replace(/(^|\/)index\.html$/, '$1'))
    : null;
   schrijf(path.join(basis, rel), html => {
    const einde = html.indexOf('</head>');
    if (einde < 0) return html;
    const kop = herschrijfKop(html.slice(0, einde), canonical);
    const rest = html.slice(einde);
    const module = rest.indexOf('<script type="module">');
    const voorSpel = (module < 0 ? rest : rest.slice(0, module)).replace(
     /<a\b[^>]*\bhreflang="[^"]+"[^>]*>/g,
     tag => tag.replace(/\bhref="([^"]+)"/, (_, url) => `href="${MENU_NAAR_CHESSELOT ? voorkeursadres(url) : url}"`));
    return kop + voorSpel + (module < 0 ? '' : rest.slice(module));
   });
  }
  schrijf(path.join(basis, 'sitemap.xml'), xml => {
   const urls = [...xml.matchAll(loc)].map(([, url]) => voorkeursadres(url));
   return sitemap(map ? urls : urls.filter(url => url.startsWith(BRON)));
  });
 }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) werkSeoBij();

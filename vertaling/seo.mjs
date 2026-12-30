/* Schrijf voorkeursadressen in live taaledities en hun kopieën op de bronwebsite. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {TALEN} from './talen.mjs';

const BRON = 'https://schaakacademie.be/';
// Pas op true zetten als chesselot.com en chessmahal.com echt openen met https (nagekeken op een gewone gsm); anders botst het taalmenu op een foutpagina.
const MENU_NAAR_EIGEN_DOMEIN = true;
const UITGAVEN = new Map([
 ['en', 'https://chesselot.com/'],
 ...['es', 'latam', 'fr', 'de', 'pt', 'tr', 'sw', 'ar', 'zh', 'yue'].map(taal => [taal, `https://chesselot.com/${taal}/`]),
 ['in', 'https://chessmahal.com/'],
 ...['hi', 'ta', 'bn', 'mr', 'te'].map(taal => [taal, `https://chessmahal.com/${taal}/`]),
]);
const uitgavePaden = [...UITGAVEN.keys()].join('|');

function voorkeursadres(url) {
 const match = /^(?:https:\/\/schaakacademie\.be\/|\.\/)([^/]+)\/(.*)$/.exec(url);
 const basis = match && UITGAVEN.get(match[1]);
 return basis ? basis + match[2] : url;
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
 const bronUrl = new RegExp(`"${BRON.replaceAll('.', '\\.')}(${uitgavePaden})/[^"]*"`, 'g');
 kop = kop.replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
  schema => schema.replace(bronUrl, jsonUrl => JSON.stringify(voorkeursadres(JSON.parse(jsonUrl)))));
 if (canonical && !heeftCanonical) kop += `\n<link rel="canonical" href="${canonical}">\n`;
 return kop;
}

export function werkSeoBij(root = fileURLToPath(new URL('../', import.meta.url))) {
 const hoofdsitemap = path.join(root, 'sitemap.xml');
 const opgenomen = new Set(fs.existsSync(hoofdsitemap)
  ? [...fs.readFileSync(hoofdsitemap, 'utf8').matchAll(loc)].map(([, url]) => url)
  : []);
 for (const [taal, , , map] of TALEN) {
  const basis = path.join(root, map);
  if (!fs.existsSync(basis)) continue;
  const icoon = UITGAVEN.get(taal)?.includes('chessmahal') ? 'icoon-mahal.png' : 'icoon-schild.png';
  if (map && fs.existsSync(path.join(root, 'assets', icoon))) {
   fs.mkdirSync(path.join(basis, 'assets'), {recursive: true});
   fs.copyFileSync(path.join(root, 'assets', icoon), path.join(basis, 'assets', icoon));
  }
  const bestanden = fs.readdirSync(basis, {recursive: Boolean(map)});
  const uitleg = path.join(basis, 'uitleg');
  if (!map && fs.existsSync(uitleg)) {
   bestanden.push(...fs.readdirSync(uitleg, {recursive: true}).map(rel => path.join('uitleg', rel)));
  }
  for (const rel of bestanden) {
   if (!rel.endsWith('.html')) continue;
   const bronAdres = BRON + map + rel.split(path.sep).join('/').replace(/(^|\/)index\.html$/, '$1');
   const canonical = UITGAVEN.has(taal) || opgenomen.has(bronAdres)
    ? voorkeursadres(bronAdres)
    : null;
   schrijf(path.join(basis, rel), html => {
    const einde = html.indexOf('</head>');
    if (einde < 0) return html;
    let kop = herschrijfKop(html.slice(0, einde), canonical);
    // Icoon in het tabblad: het schildje, en voor Chess Mahal het poortje.
    kop = kop.replace(/<link rel="icon"[^>]*href="([^"]*)assets\/[^"]*"[^>]*>/, (_, pad) =>
     `<link rel="icon" type="image/png" sizes="192x192" href="${pad === '/' ? './' : pad}assets/${icoon}">`);
    const rest = html.slice(einde);
    const module = rest.indexOf('<script type="module">');
    const voorSpel = (module < 0 ? rest : rest.slice(0, module)).replace(
     /<a\b[^>]*\bhreflang="[^"]+"[^>]*>/g,
     tag => tag.replace(/\bhref="([^"]+)"/, (_, url) => `href="${MENU_NAAR_EIGEN_DOMEIN ? voorkeursadres(url) : url}"`));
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

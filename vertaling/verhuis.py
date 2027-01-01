#!/usr/bin/env python3
"""De Nederlandse site hoort bij Chesselot: chesselot.com/nl/. De bron blijft de hoofdmap van deze repository.
maak(bron, doel): zet een kopie klaar onder de naam Chesselot (gebeurt elk uur in .github/sync.py van Chesselot.com, dus ook met het nieuws van vandaag).
wortel(bron):     zorgt dat elke pagina op schaakacademie.be rechtstreeks doorstuurt (verhuis.js) en naar het nieuwe adres wijst.
Gebruik: python3 vertaling/verhuis.py wortel   |   python3 vertaling/verhuis.py maak <doelmap>"""
import re,sys,shutil,hashlib,base64,pathlib
OUD='https://schaakacademie.be/';NL='https://chesselot.com/nl/'
TALEN={'en':'https://chesselot.com/',**{l:f'https://chesselot.com/{l}/' for l in 'es latam fr de pt tr sw ar zh yue'.split()},'in':'https://chessmahal.com/',**{l:f'https://chessmahal.com/{l}/' for l in 'hi ta bn mr te'.split()}}
BLIJFT=('wachtwoord.html','statistieken.html')  # blijven op schaakacademie.be: de mails en het dashboard wijzen daarheen
PAGINAS=['index.html','rijk.html','leren-schaken.html','over.html','privacy.html']
def adressen(t):
    """Volledige adressen van de oude naar de nieuwe plaats."""
    for l,a in TALEN.items():t=t.replace(OUD+l+'/',a)
    return re.sub(re.escape(OUD)+r'(?=["\'<?#\s]|rijk\.html|leren-schaken\.html|over\.html|privacy\.html|uitleg/|sitemap)',NL,t)
def codes(oud,nieuw):
    """De beveiligingscode (CSP) van elk script opnieuw berekenen."""
    S=re.compile(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',re.S);c=lambda x:'sha256-'+base64.b64encode(hashlib.sha256(x.encode()).digest()).decode()
    for a,b in zip(S.findall(oud),S.findall(nieuw)):nieuw=nieuw.replace(c(a),c(b))
    return nieuw
def pagina(t,diep):
    o=t;op='../'*diep or './';t=adressen(t)
    for l,a in TALEN.items():t=re.sub(r'(href|value)="(?:\./|\.\./)'+l+r'/',lambda m:m[1]+'="'+a,t)
    for f in BLIJFT:t=re.sub(r'(?<![\w/.])(?:\.\./|\./)+'+re.escape(f),OUD+f,t)
    t=re.sub(r'(href|src)="/(?!/)',lambda m:m[1]+'="'+op,t).replace('<script defer src="'+op+'pwa-install.js"></script>','')
    t=t.replace('schaakacademie-wapen.webp','chesselot-logo.webp').replace(OUD+'assets/schaakacademie-domain-logo.webp',NL+'assets/chesselot-logo.webp').replace('schaakacademie-schild.svg','icoon-schild.png').replace('width="1000" height="131"','width="760" height="180"').replace('1000/131','760/180')
    t=t.replace(OUD+'assets/rijk/','https://chesselot.com/assets/rijk/').replace(OUD+'assets/',NL+'assets/')
    t=t.replace('schaakacademie.be/uitleg','chesselot.com/nl/uitleg').replace('Schaakacademie.be','Chesselot')
    t=re.sub(r'(?<![@/\w.])schaakacademie\.be(?=[<"]|\s)','Chesselot',t)
    t=re.sub(r'\b[dD]e [sS]chaakacademie\b','Chesselot',t);t=re.sub(r'(?<![-\w])Schaakacademie\b','Chesselot',t)
    t=t.replace('<a href="mailto:info@schaakacademie.be">info@schaakacademie.be</a>','<a href="mailto:info@schaakacademie.be">info@schaakacademie.be</a> of <a href="mailto:info@chesselot.com">info@chesselot.com</a>').replace('Contact: info@schaakacademie.be.','Contact: info@schaakacademie.be of info@chesselot.com.')
    t=t.replace('"deel":"./"','"deel":"../"') if '"deel":"./"' in t and 'id="rk-data"' in t else t
    return codes(o,t.replace('rijk van Chesselot | Chesselot','rijk van Chesselot'))
def maak(src,doel):
    src,doel=pathlib.Path(src),pathlib.Path(doel);shutil.rmtree(doel,ignore_errors=True);doel.mkdir(parents=True)
    for p in src.iterdir():
        if p.is_file() and (p.name in PAGINAS or p.name=='verhuis.js' or p.suffix in('.mjs','.css') or p.name in('news.json','klas.json','questions.js')) and not p.name.startswith(('wachtwoord','statistieken','app.')):shutil.copyfile(p,doel/p.name)
    shutil.copytree(src/'uitleg',doel/'uitleg')
    shutil.copytree(src/'vendor',doel/'vendor',ignore=shutil.ignore_patterns('phaser'))
    shutil.copytree(src/'assets',doel/'assets',ignore=lambda d,n:['rijk'] if pathlib.Path(d)==src/'assets' else [x for x in n if x.startswith('schaakacademie-')])
    for p in doel.rglob('*.html'):p.write_text(pagina(p.read_text(encoding='utf8'),len(p.relative_to(doel).parts)-1),encoding='utf8')
    s=(src/'sitemap.xml').read_text(encoding='utf8');(doel/'sitemap.xml').write_text(adressen(s),encoding='utf8')
    m=(src/'manifest.webmanifest').read_text(encoding='utf8');m=m.replace('"/"','"/nl/"').replace('"/assets/','"/nl/assets/').replace('Schaakacademie','Chesselot');(doel/'manifest.webmanifest').write_text(m,encoding='utf8')
def wortel(src):
    src=pathlib.Path(src);n=0
    for p in [src/f for f in PAGINAS]+sorted((src/'uitleg').glob('*.html')):
        t=o=p.read_text(encoding='utf8');op='../' if p.parent.name=='uitleg' else './'
        if 'verhuis.js' not in t:t=re.sub(r'<meta charset="utf-8">',lambda m:m[0]+'<script src="'+op+'verhuis.js"></script>',t,count=1)
        t=re.sub(r'(<link rel="(?:canonical|alternate)"[^>]*href=")'+re.escape(OUD)+r'([^"]*")',lambda m:m[0] if m[2].split('/')[0] in TALEN else m[1]+NL+m[2],t)
        assert 'verhuis.js' in t,p
        if t!=o:p.write_text(t,encoding='utf8');n+=1
    print('verhuis:',n,'pagina’s')
if __name__=='__main__':
    R=pathlib.Path(__file__).resolve().parent.parent
    wortel(R) if sys.argv[1]=='wortel' else maak(R,sys.argv[2])

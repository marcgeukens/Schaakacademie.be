# Maakt van elk breed kasteel (1) een versie zonder tweede kasteel links en (2) een versie voor de telefoon (-smal.svg): kasteel klein in de hoek, naast de titel.
import re,glob,os,asyncio,io
from PIL import Image
from playwright.async_api import async_playwright
V=os.path.dirname(os.path.abspath(__file__))+'/'
# spiegelstuk (alles links van het kasteel), en het kasteel zelf: links, rechts, top, voet
T={'sw':(940,990,1450,90,712),'latam':(0,915,1445,190,700),'nl':(740,795,1355,90,650),'de':(1000,1050,1420,140,520),'fr':(660,880,1400,100,660),'hi':(700,770,1390,50,640),'es':(480,940,1400,180,700),'mr':(740,970,1270,170,620),'pt':(950,970,1330,290,700),'ta':(420,955,1285,250,690),'te':(880,920,1310,240,690),'tr':(650,880,1500,200,750),'yue':(0,975,1300,70,560),'zh':(980,1030,1340,220,690),'ar':(0,360,720,230,740),'bn':(0,800,1420,90,600)}
def pad(L):return V+'../assets/chesselot-kasteel-breed.svg' if L=='nl' else glob.glob(V+L+'-assets/*-breed.svg')[0]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        import sys
        for L,(S,l,r,top,voet) in T.items():
            if len(sys.argv)>1 and L not in sys.argv[1:]:continue
            f=pad(L);s=open(f,encoding='utf8').read();H=int(re.search(r'viewBox="-?\d+ 0 \d+ (\d+)"',s).group(1))
            if '<clipPath id="stuk"' in s:s=s[:s.index('<clipPath id="stuk"')]+'<use href="#toneel"/></svg>'
            i=s.index('<use href="#toneel"') if '<use href="#toneel"' in s else s.rindex('</g>')+4
            kern=s[:i]
            if S:
                u=f'<clipPath id="stuk"><path d="M-1 0h{S+2}v{H}H0z"/></clipPath>'
                n=1
                while (n-1)*S<1500:
                    t=f'translate({-(n-1)*S},0) scale(-1,1)' if n%2 else f'translate({-n*S},0)'
                    u+=f'<g transform="{t}"><use href="#toneel" clip-path="url(#stuk)"/></g>';n+=1
                s=kern+u+'</svg>';open(f,'w',encoding='utf8').write(s)
            g=await b.new_page(viewport={'width':1600,'height':H});await g.set_content('<style>body{margin:0}svg{display:block}</style>'+re.sub(r'viewBox="[^"]*"',f'viewBox="0 0 1600 {H}" width="1600" height="{H}"',s,count=1))
            im=Image.open(io.BytesIO(await g.screenshot())).convert('RGB');await g.close()
            kl=lambda y:'#%02x%02x%02x'%tuple(sorted(im.getpixel((x,y))[k] for x in range(20,1600,20))[39] for k in range(3))
            k=min(106/(voet-top),122/(r-l));W=340/k;h=226/k;y0=top-12/k
            x0=(l-10/k) if L=='ar' else (r+10/k-W)
            hoofd=re.sub(r'viewBox="[^"]*" preserveAspectRatio="[^"]*"',f'viewBox="{x0:.0f} {y0:.0f} {W:.0f} {h:.0f}" preserveAspectRatio="xMidYMin slice"',s,count=1);assert 'YMin' in hoofd,L
            a=kl(2);o=kl(H-6)
            if L=='ar':hoofd=hoofd.replace('</svg>','<use href="#toneel" transform="translate(3200 0) scale(-1 1)"/></svg>')
            open(f.replace('-breed','-smal'),'w',encoding='utf8').write(hoofd.replace('<g id="toneel">',f'<path d="M-3000-2000h7000v{2000+H//2}H-3000z" fill="{a}"/><path d="M-3000 {H//2}h7000v3000H-3000z" fill="{o}"/><g id="toneel">',1).replace('</svg>',f'<linearGradient id="grond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{o}" stop-opacity="0"/><stop offset="1" stop-color="{o}"/></linearGradient><path d="M-3000 {H-110}h7000v112H-3000z" fill="url(#grond)"/></svg>'))
            print(L,round(k,3),a,o)
        await b.close()
asyncio.run(main())

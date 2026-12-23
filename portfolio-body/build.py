# Joins the locked header (header/index.html) with the bodies and footers in src/.
#   python3 build.py   ->  site/index.html (header + bodies + footers)  and  site/dev.html (bodies and footers only, fast to work on)
import os,re,json,warnings; warnings.simplefilter('ignore'); S=os.path.dirname(os.path.abspath(__file__))+'/'; W=S+'src/'; O=S+'site/'
def strong(c):                                # the monitors' own styles win over whatever page they sit in
    out=[]; i=0
    for m in re.finditer(r'([^{}]+)\{',c):
        sel=m.group(1); out.append(c[i:m.start()]); i=m.end(); lead=sel[:len(sel)-len(sel.lstrip())]; t=re.sub(r'/\*.*?\*/','',sel,flags=re.S).strip()
        if t.startswith('@') or re.match(r'^(from|to|[\d.]+%)',t): out.append(sel+'{'); continue
        out.append(lead+','.join(p.strip() if p.strip().startswith('.win') else '.win '+p.strip() for p in t.split(','))+'{')
    return ''.join(out)+c[i:]
rd=lambda f: strong(open(W+f).read()) if f=='covers.css' else open(W+f).read(); bodies=[b for b in 'abcdefg' if os.path.exists(W+b+'.js')]
css='\n'.join(rd(f) for f in ['base.css','covers.css','main.css','story.css' if os.path.exists(W+'story.css') else 'main.css']+[b+'.css' for b in bodies]+['foot.css']) if os.path.exists(W+'story.css') else '\n'.join(rd(f) for f in ['base.css','covers.css','main.css']+[b+'.css' for b in bodies]+['foot.css'])
js='window.BODIES={};\n'+'\n'.join(rd(f) for f in ['data.js','covers.js','foot.js','main.js','story.js']+[b+'.js' for b in bodies])+'\nSite.start();'
new='<style>\n'+css+'\n</style>\n<section class="rest" id="rest"><div id="bd"></div><div id="ft"></div></section>'
h=open(S+'header/index.html').read()
a=h.index('<section class="rest" id="rest">'); b=h.index('</section>',a)+len('</section>'); assert h.count('<section class="rest" id="rest">')==1
h=h[:a]+new+'<button id="oth" hidden></button>'+h[b:]
# the old body's styles go
i=h.index(".rest{position:relative;color:#0B2E63;background:#EAF1F8"); j=h.index('/* the five from the concept sheets */'); old=h[i:j]; h=h[:i]+h[j:]
h=re.sub(r'<title>.*?</title>','<title>Portfolio: bodies and footers</title>',h,1)
k=h.rindex('</body>') if '</body>' in h else len(h); h=h[:k]+'<script>\n'+js+'\n</script>\n'+h[k:]
open(O+'index.html','w').write(h)
F="@font-face{font-family:'Instrument Serif';src:url(fonts/instrument-serif-latin-400-normal.woff2)}@font-face{font-family:'Hurricane';src:url(fonts/hurricane-latin-400-normal.woff2)}"+''.join("@font-face{font-family:'Inter Tight';font-weight:%d;src:url(fonts/inter-tight-latin-%d-normal.woff2)}"%(w,w) for w in (400,500,600))
nav='<div id="top" class="on bar" style="position:fixed;left:0;right:0;top:0;z-index:41;visibility:visible"><div style="position:absolute;left:36px;right:36px;top:9px;height:58px;border-radius:99px;background:rgba(251,253,255,.86);box-shadow:0 10px 30px rgba(11,46,99,.15)"></div></div>'
open(O+'dev.html','w').write('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>dev</title><style>'+F+'*{box-sizing:border-box}html{scrollbar-width:none}html::-webkit-scrollbar{display:none}body{margin:0;background:#EAF1F8;color:#0B2E63}@media (max-aspect-ratio:9/10){#top>div{left:9px!important;right:9px!important;top:5px!important;height:50px!important}}</style></head><body>'+new+nav+'<script>\n'+js+'\n</script></body></html>')
print('bodies',bodies,'index',len(h)//1024,'KB, css',len(css)//1024,'js',len(js)//1024)

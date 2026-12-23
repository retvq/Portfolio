# one body from top to bottom as contact sheets: python3 tour.py page#hash W H dpr outprefix [step in screens, .85] [wait ms, 900]
import sys,io
from shot import *; from PIL import Image,ImageDraw
pg_,W,H,d,out=sys.argv[1:6]; W=int(W);H=int(H);d=float(d); st=float(sys.argv[6]) if len(sys.argv)>6 else .85; wt=int(sys.argv[7]) if len(sys.argv)>7 else 900; srv,port=serve(); im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=ARGS); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=d,is_mobile=W<700,has_touch=W<700); pg=c.new_page(); L=[]; pg.on('pageerror',lambda e: L.append('ERR '+str(e)[:400])); pg.on('console',lambda m: L.append(m.text[:300]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{port}/site/{pg_}'); pg.wait_for_function("()=>!window.Curtain||Curtain.done",timeout=150000); pg.wait_for_timeout(900)
    y=pg.evaluate("()=>document.getElementById('rest').getBoundingClientRect().top+scrollY"); end=pg.evaluate("()=>document.documentElement.scrollHeight-innerHeight")
    print('body',pg.evaluate("()=>document.getElementById('bd').offsetHeight/innerHeight"),'screens, foot',pg.evaluate("()=>document.getElementById('ft').offsetHeight/innerHeight"))
    while True:
        y0=pg.evaluate('()=>scrollY')
        for k in range(1,5): pg.evaluate(f'()=>window.scrollTo(0,{y0+(y-y0)*k/4})'); pg.wait_for_timeout(50)
        pg.wait_for_timeout(wt); x=Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=88))).convert('RGB'); im.append((round(y),x))
        end=pg.evaluate("()=>document.documentElement.scrollHeight-innerHeight")
        if y>=end-2: break
        y=min(end,y+H*st)
    print(len(im),'frames',pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,window.__glerr||0]"),set(L)); b.close()
srv.shutdown(); per,cols,cw=(9,3,620) if W>700 else (12,6,300)
for n in range(0,len(im),per):
    g=im[n:n+per]; h=round(g[0][1].height*cw/g[0][1].width); o=Image.new('RGB',(cols*(cw+6),-(-len(g)//cols)*(h+6)),(40,40,40))
    for i,(yy,x) in enumerate(g): t=x.resize((cw,h),Image.LANCZOS); ImageDraw.Draw(t).text((6,h-14),f'{n+i}: {yy}',fill=(255,0,90)); o.paste(t,((i%cols)*(cw+6),(i//cols)*(h+6)))
    o.save(f'{out}-{n//per}.jpg',quality=86)

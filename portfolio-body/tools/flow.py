# the locked header running into each body: python3 flow.py W H dpr out bodies offsets(vh after the header's end)
import sys,io; from shot import *; from PIL import Image
W,H,d,out,bods,offs=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4],sys.argv[5],[float(x) for x in sys.argv[6].split(',')]; ph=W<700; srv,port=serve(); rows=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=ARGS); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=d,is_mobile=ph,has_touch=ph); pg=c.new_page(); L=[]; pg.on('pageerror',lambda e: L.append('ERR '+str(e)[:400])); pg.on('console',lambda m: L.append(m.text[:300]) if m.type=='error' and '404' not in m.text else None); pg.on('response',lambda r: L.append('404 '+r.url[-60:]) if r.status==404 and 'favicon' not in r.url else None)
    pg.goto(f'http://127.0.0.1:{port}/site/index.html#{bods[0]}1'); pg.wait_for_function("()=>window.Curtain&&Curtain.done",timeout=170000); pg.wait_for_timeout(5200)
    for x in bods:
        pg.evaluate("(x)=>{ if(Site.state.b!==x) Site.body(x); }",x); pg.wait_for_timeout(500); im=[]; end=pg.evaluate("()=>document.getElementById('rest').getBoundingClientRect().top+scrollY")
        for o in offs: pg.evaluate(f"()=>window.scrollTo(0,{end+o*H})"); pg.wait_for_timeout(1500); im.append(Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90))).convert('RGB'))
        rows.append(im)
    print(pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,window.__glerr||0]"),set(L)); b.close()
srv.shutdown(); cw=(480 if not ph else 230); s=cw/rows[0][0].width; h=round(rows[0][0].height*s); o=Image.new('RGB',(len(offs)*(cw+6),len(rows)*(h+6)),(40,40,40))
for j,r in enumerate(rows):
    for i,x in enumerate(r): o.paste(x.resize((cw,h),Image.LANCZOS),(i*(cw+6),j*(h+6)))
o.save(out,quality=90); print(o.size)

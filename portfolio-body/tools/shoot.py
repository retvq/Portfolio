# python3 shoot.py page#hash W H dpr out "y or selector+off, ..." [wait ms] [cover seconds]
import sys,io,os; DIR=os.environ.get('DIR','site'); from shot import *; from PIL import Image
pg_,W,H,d,out,what=sys.argv[1:7]; W=int(W);H=int(H);d=float(d); wt=int(sys.argv[7]) if len(sys.argv)>7 else 1300; cs=float(sys.argv[8]) if len(sys.argv)>8 else None; srv,port=serve(); im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=ARGS); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=d,is_mobile=W<700,has_touch=W<700); pg=c.new_page(); L=[]; pg.on('pageerror',lambda e: L.append('ERR '+str(e)[:400])); pg.on('console',lambda m: L.append(m.text[:300]) if m.type=='error' and '404' not in m.text else None); pg.on('requestfailed',lambda r: L.append('FAIL '+r.url[-60:])); pg.on('response',lambda r: L.append('404 '+r.url[-60:]) if r.status==404 and 'favicon' not in r.url else None)
    pg.goto(f'http://127.0.0.1:{port}/{DIR}/{pg_}'); pg.wait_for_function("()=>!window.Curtain||Curtain.done",timeout=150000); pg.wait_for_timeout(700)
    for w in what.split(','):
        w=w.strip(); y=float(w) if w.replace('.','').isdigit() else pg.evaluate("(s)=>{var o=s.split('+'),q=o[0].split('@'),e=document.querySelectorAll(q[0])[+(q[1]||0)];return e.getBoundingClientRect().top+scrollY+(+o[1]||0)*(Math.abs(+o[1])<=9?innerHeight:1)}",w); y0=pg.evaluate("()=>scrollY")
        pg.evaluate(f"()=>window.scrollTo(0,{(y0+y)/2})"); pg.wait_for_timeout(120); pg.evaluate(f"()=>window.scrollTo(0,{y})"); pg.wait_for_timeout(wt)
        if cs is not None: pg.evaluate(f"()=>Covers.seek({cs})"); pg.wait_for_timeout(120)
        im.append(Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90))).convert('RGB'))
    print(pg.evaluate("()=>[document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth,window.__glerr||0]"),set(L)); b.close()
srv.shutdown(); n=len(im); big=W>700; cols=min(n,(2 if n<=4 else 3) if big else 6); cw=(960 if cols==2 else 640) if big else 320; s=cw/im[0].width; w,h=round(im[0].width*s),round(im[0].height*s); o=Image.new('RGB',(cols*(w+6),-(-n//cols)*(h+6)),(40,40,40)); [o.paste(x.resize((w,h),Image.LANCZOS),((i%cols)*(w+6),(i//cols)*(h+6))) for i,x in enumerate(im)]; o.save(out,quality=90); print(o.size)

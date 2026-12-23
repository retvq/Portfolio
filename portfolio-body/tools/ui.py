import sys,io; from shot import *; from PIL import Image
srv,port=serve(); im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=ARGS); L=[]
    for (W,H,d) in ((1440,900,1),(360,682,2)):
        ph=W<700; c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=d,is_mobile=ph,has_touch=ph); pg=c.new_page(); pg.on('pageerror',lambda e: L.append('ERR '+str(e)[:400])); pg.goto(f'http://127.0.0.1:{port}/site/dev.html#b1'); pg.wait_for_timeout(900)
        def snap(): im.append(Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90))).convert('RGB'))
        pg.evaluate("()=>{var r=document.querySelectorAll('.mo-h')[0].getBoundingClientRect();scrollTo(0,r.top+scrollY-10)}"); pg.wait_for_timeout(1200); snap()
        pg.locator('.mo-b').nth(0).click(); pg.wait_for_timeout(1500); snap(); pg.evaluate("()=>document.querySelector('.s-pg').scrollTo(0,620)"); pg.wait_for_timeout(700); snap(); pg.evaluate("()=>document.querySelector('.s-pg').scrollTo(0,5000)"); pg.wait_for_timeout(500); snap(); pg.locator('.s-nx').click(); pg.wait_for_timeout(1200); snap(); pg.locator('.s-x').click(); pg.wait_for_timeout(800); print('closed',pg.evaluate("()=>[!!document.querySelector('.s-pg'),document.documentElement.style.overflow]"))
        pg.locator('#swn').click(); pg.wait_for_timeout(500); snap()
        pg.evaluate("()=>Site.body('d',true)"); pg.wait_for_timeout(600); pg.evaluate("()=>{var r=document.querySelectorAll('.br-s')[0].getBoundingClientRect();scrollTo(0,r.top+scrollY-60)}"); pg.wait_for_timeout(1000); snap()
        print(pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,document.getAnimations().length]"))
    print(set(L)); b.close()
srv.shutdown(); o=Image.new('RGB',(7*386,242+740),(40,40,40))
for i,x in enumerate(im):
    if i<7: o.paste(x.resize((380,238),Image.LANCZOS),(i*386,0))
    else: o.paste(x.resize((380,720),Image.LANCZOS),((i-7)*386,246))
o.save('ui.jpg',quality=90); print(o.size)

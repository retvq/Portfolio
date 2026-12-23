# uses body four like a visitor, on a phone or a laptop
import sys,io; from shot import *; from PIL import Image
ph=sys.argv[1]=='p'; W,H,d=(360,682,2) if ph else (1440,900,1); srv,port=serve(); im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=ARGS); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=d,is_mobile=ph,has_touch=ph); pg=c.new_page(); L=[]; pg.on('pageerror',lambda e: L.append('ERR '+str(e)[:400]))
    pg.goto(f'http://127.0.0.1:{port}/site/dev.html#d1'); pg.wait_for_timeout(900)
    def go(i): pg.evaluate("(i)=>{var r=document.querySelectorAll('.br-s')[i].getBoundingClientRect();scrollTo(0,r.top+scrollY-(innerWidth<700?56:40))}",i); pg.wait_for_timeout(1100)
    def snap(): im.append(Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90))).convert('RGB'))
    def say(i): return pg.evaluate("(i)=>document.querySelectorAll('.br-say span')[i].textContent",i)
    go(0); snap(); B=pg.locator('.w-w button'); 
    for i in range(3): B.nth(i).click(); pg.wait_for_timeout(250); print(say(0))
    pg.wait_for_timeout(2600); snap(); B.nth(3).click(); pg.wait_for_timeout(500); print(say(0)); snap(); B.nth(1).click(); pg.wait_for_timeout(300); print(say(0))
    go(1); pad=pg.locator('.y-p').bounding_box()
    if not ph:
        for i in range(40): pg.mouse.move(pad['x']+60+i*6,pad['y']+120+60*((i%8)/8)); pg.wait_for_timeout(12)
        print(say(1))
    pg.locator('[data-k]').nth(0).click(); pg.locator('[data-k]').nth(2).click(); print(say(1)); pg.locator('.y-f').click(); pg.wait_for_timeout(1500); print(say(1)); snap(); pg.locator('.y-f').click(); print(say(1))
    go(2); pg.locator('.t-f .b-t button').nth(4).click(); print(say(2)); 
    for i in range(4): pg.locator('.t-f .b-u button').nth(i).click(); print(' ',say(2)); pg.wait_for_timeout(80)
    pg.wait_for_timeout(500); snap()
    go(3); pg.locator('.t-sw').click(); pg.wait_for_timeout(300); print(say(3)); pg.locator('.t-q button').nth(2).click(); pg.wait_for_timeout(500); snap()
    go(4); pg.locator('.t-ps button').nth(2).click(); pg.wait_for_timeout(700); snap(); pg.locator('.t-d .d-c button').nth(1).click(); pg.wait_for_timeout(900); print(say(4)); snap()
    pg.evaluate("()=>{var r=document.querySelector('.br-e').getBoundingClientRect();scrollTo(0,r.top+scrollY-60)}"); pg.wait_for_timeout(1300); snap(); print(pg.evaluate("()=>document.querySelector('.br-sum').textContent"))
    print(set(L)); b.close()
srv.shutdown(); n=len(im); cols=3 if not ph else 9; s=(640 if not ph else 300)/im[0].width; w,h=round(im[0].width*s),round(im[0].height*s); o=Image.new('RGB',(cols*(w+6),-(-n//cols)*(h+6)),(40,40,40)); [o.paste(x.resize((w,h),Image.LANCZOS),((i%cols)*(w+6),(i//cols)*(h+6))) for i,x in enumerate(im)]; o.save('play_%s.jpg'%sys.argv[1],quality=90); print(o.size)

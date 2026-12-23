# every body at many sizes: errors, sideways overflow, text cut off inside the monitors, words wider than their box
import sys; from shot import *
Z=[(320,568,2),(360,682,3),(390,844,3),(412,915,2.6),(768,1024,2),(1024,768,1),(1280,720,1),(1366,768,1),(1536,730,1.25),(1920,1000,1),(2560,1300,1)]
if len(sys.argv)>1: Z=[z for z in Z if str(z[0]) in sys.argv[1].split(',')]
B=sys.argv[2] if len(sys.argv)>2 else 'abcde'; srv,port=serve()
JS="""()=>{var o=[],w=innerWidth;[...document.querySelectorAll('#bd h2,#bd h3,#bd h4,#bd p,#bd li,#bd button,#bd td,#ft h2,#ft p,#ft a')].forEach(e=>{if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;var r=e.getBoundingClientRect();if(!r.width)return;var cl=e.closest('.scr');if(cl){var c=cl.getBoundingClientRect();if(r.right>c.right+3||r.left<c.left-3)o.push('IN '+cl.firstElementChild.className.slice(0,18)+': '+e.className.slice(0,14)+' '+e.textContent.slice(0,22)+' +'+Math.round(r.right-c.right));}else if((r.right>w+3||r.left<-3)&&!e.closest('.rv:not(.on)')&&!e.closest('.lk-n,.ix-pk,.s-box'))o.push('OUT '+(e.className||e.tagName)+' '+e.textContent.slice(0,26)+' '+Math.round(r.left)+'..'+Math.round(r.right));if(e.scrollWidth>e.clientWidth+4&&getComputedStyle(e).overflow==='visible'&&getComputedStyle(e).display!=='inline'&&e.clientWidth>0&&!cl&&!e.closest('.lk-n'))o.push('WIDE '+(e.className||e.tagName)+' '+e.textContent.slice(0,24)+' '+e.scrollWidth+'>'+e.clientWidth);});return [document.documentElement.scrollWidth-w,document.documentElement.scrollHeight,[...new Set(o)].slice(0,8)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=ARGS)
    for W,H,d in Z:
        ph=W<900; c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=d,is_mobile=ph,has_touch=ph); pg=c.new_page(); L=[]; pg.on('pageerror',lambda e: L.append('ERR '+str(e)[:200])); pg.goto(f'http://127.0.0.1:{port}/site/dev.html#a1'); pg.wait_for_timeout(700)
        for x in B:
            pg.evaluate("(x)=>Site.body(x)",x); pg.wait_for_timeout(350); pg.evaluate("()=>document.querySelectorAll('.rv,.rvw').forEach(e=>e.classList.add('on'))"); pg.wait_for_timeout(1300); r=pg.evaluate(JS); print(W,x,r[0],r[1],r[2] or 'ok')
        if L: print(W,set(L))
        c.close()
    b.close()
srv.shutdown()

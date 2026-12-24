# Every body at thirteen sizes: sideways overflow, text cut off inside the monitors, words wider than their box.
#   python3 tools/sizes.py [widths, 320,360,...] [bodies, abcde]
import sys
from shot import *

SIZES = [(320, 568, 2), (360, 682, 3), (390, 844, 3), (412, 915, 2.6), (667, 375, 2), (844, 390, 3), (768, 1024, 2), (1024, 768, 1),
         (1280, 720, 1), (1366, 768, 1), (1536, 730, 1.25), (1920, 1000, 1), (2560, 1300, 1)]
if len(sys.argv) > 1:
    SIZES = [z for z in SIZES if str(z[0]) in sys.argv[1].split(',')]
bodies = sys.argv[2] if len(sys.argv) > 2 else 'abcde'

# IN   reaches beyond the edge of its monitor      OUT  beyond the edge of the window      WIDE  wider than its own box
LOOK = """()=>{ var o=[], w=innerWidth;
  document.querySelectorAll('#bd h2,#bd h3,#bd h4,#bd p,#bd li,#bd button,#bd td,#ft h2,#ft p,#ft a').forEach(function(e){
    if(!e.offsetParent&&getComputedStyle(e).position!=='fixed') return;
    var r=e.getBoundingClientRect(), name=(e.className||e.tagName)+' '+e.textContent.slice(0,24), scr=e.closest('.scr'); if(!r.width) return;
    if(scr){
      var c=scr.getBoundingClientRect();
      if(r.right>c.right+3||r.left<c.left-3) o.push('IN '+scr.firstElementChild.className.slice(0,18)+': '+name+' +'+Math.round(r.right-c.right));
    } else if((r.right>w+3||r.left<-3)&&!e.closest('.rv:not(.on)')) o.push('OUT '+name+' '+Math.round(r.left)+'..'+Math.round(r.right));
    var s=getComputedStyle(e);
    if(!scr&&e.clientWidth&&e.scrollWidth>e.clientWidth+4&&s.overflow==='visible'&&s.display!=='inline') o.push('WIDE '+name+' '+e.scrollWidth+'>'+e.clientWidth);
  });
  return [document.documentElement.scrollWidth-w,document.documentElement.scrollHeight,[...new Set(o)].slice(0,8)]; }"""

srv, port = serve()
with sync_playwright() as p:
    b = launch(p)
    print('width body  overflow  height  what')
    for W, H, d in SIZES:
        log = []
        pg = opened(b, W, H, d, log)
        pg.goto(f'http://127.0.0.1:{port}/site/dev.html#{bodies[0]}1')
        pg.wait_for_timeout(700)
        for x in bodies:
            pg.evaluate('(x)=>Site.body(x)', x)
            pg.evaluate("()=>document.querySelectorAll('.rv,.rvw').forEach(e=>e.classList.add('on'))")
            pg.wait_for_timeout(1500)
            over, high, what = pg.evaluate(LOOK)
            print('%5d  %s  %6d  %8d  %s' % (W, x, over, high, what or 'ok'), flush=True)
        if log:
            print(W, sorted(set(log)))
        pg.context.close()
    b.close()
srv.shutdown()

# The locked header running into each body: one row per body.
#   python3 tools/flow.py <W> <H> <dpr> <out.jpg> [bodies, abcde] [places, in screens after the end of the header, -1,-.5,0,.5]
# The header has to play its opening first, so without a graphics card this takes about a minute.
import sys
from shot import *

W, H, d, out = int(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
bodies = sys.argv[5] if len(sys.argv) > 5 else 'abcde'
places = [float(x) for x in (sys.argv[6] if len(sys.argv) > 6 else '-1,-.5,0,.5').split(',')]

srv, port = serve()
images, log = [], []
with sync_playwright() as p:
    b = launch(p)
    pg = opened(b, W, H, d, log)
    pg.goto(f'http://127.0.0.1:{port}/site/index.html#{bodies[0]}1')
    wait_curtain(pg)
    pg.wait_for_timeout(5200)
    for x in bodies:
        pg.evaluate('(x)=>{ if(Site.state.b!==x) Site.body(x); }', x)
        pg.wait_for_timeout(500)
        end = pg.evaluate("()=>document.getElementById('rest').getBoundingClientRect().top+scrollY")
        for o in places:
            pg.evaluate('(y)=>scrollTo(0,y)', end + o * H)
            pg.wait_for_timeout(1500)
            images.append(picture(pg))
    print('overflow, webgl:', pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,window.__glerr||0]"), sorted(set(log)) or 'no errors')
    b.close()
srv.shutdown()
tile(images, len(places), 230 if is_phone(W) else 480, out)

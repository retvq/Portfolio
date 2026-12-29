# Films a body frame by frame with a clock that is moved by hand, so that a movement can be judged picture by picture.
#   python3 tools/film.py aa out.jpg y=900 n=12 every=100            12 pictures, 100 ms apart, after scrolling to 900
#   python3 tools/film.py aa out.jpg y=900 crop=guy h2=300           only the part of the screen around him, large
#   python3 tools/film.py aa out.jpg y=900 tap=".x-b" n=16 every=120 taps first
#   python3 tools/film.py aa out.jpg y=0 scroll=40 n=20 every=80     scrolls 40px between the pictures
#   python3 tools/film.py aa out.jpg tour=600                        the whole body in steps of 600px, each after wait=1800 ms
#   more: w=390 h=844 page=dev.html|index.html foot=2 pre=0 (ms before the first picture) dpr=1 cols=8 width=230 quiet=1 (reduced motion)
import sys
from shot import *
a = dict(x.split('=', 1) for x in sys.argv[3:]); body, out = sys.argv[1], sys.argv[2]
g = lambda k, d: type(d)(a.get(k, d))
srv, port = serve(); log = []
with sync_playwright() as p:
    b = launch(p); W, H = g('w', 390), g('h', 844); pg = opened(b, W, H, g('dpr', 1), log, **({'reduced_motion': 'reduce'} if a.get('quiet') else {}))
    page = g('page', 'dev.html'); pg.clock.install(); pg.goto('http://127.0.0.1:%d/site/%s#%s%d' % (port, page, body, g('foot', 2)))
    pg.add_style_tag(content='.sky u,.win .scr *,.win .scr{animation-play-state:paused!important}')      # clouds and monitors rest while filming: they cost most of the time
    pg.evaluate('()=>{if(window.Guy)Guy.film=1}')      # he is only drawn for the pictures, which makes this quick
    def run(ms):
        while ms > 0: s = min(ms, 400); pg.clock.run_for(s); ms -= s; pg.wait_for_timeout(8)
    run(600)
    if page.startswith('index'):
        for i in range(60):
            if pg.evaluate('()=>!window.Curtain||Curtain.done'): break
            run(500)
    top = 0 if page.startswith('dev') else pg.evaluate("()=>document.getElementById('rest').getBoundingClientRect().top+scrollY-innerHeight*.9")
    if page.startswith('index'): pg.evaluate('y=>scrollTo(0,y)', top); run(300)
    def to(y):
        now = pg.evaluate('()=>scrollY'); d = y - now; k = max(1, int(abs(d) / 140))
        for i in range(k): pg.evaluate('y=>scrollTo(0,y)', now + d * (i + 1) / k); pg.wait_for_timeout(12); run(48)
    ims = []
    def shot():
        pg.evaluate('()=>{if(window.Guy)Guy.all.forEach(function(g){g.draw()})}'); im = picture(pg)
        if a.get('crop') == 'guy':
            r = pg.evaluate('''()=>{var l=(window.Guy?Guy.all:[]).filter(g=>!g.flat).map(g=>{var r=g.host.getBoundingClientRect();return [r.left+g.x,r.top+g.y,g.h]}).filter(q=>q[1]>0&&q[1]<innerHeight+q[2]);return l[0]||null}''')
            if r: s = im.width / W; k = r[2]; im = im.crop((int((r[0] - k * .95) * s), int((r[1] - k * 1.3) * s), int((r[0] + k * .95) * s), int((r[1] + k * .4) * s))); im = im.resize((g('width', 230), int(g('width', 230) * im.height / max(1, im.width))))
        ims.append(im)
    if 'tour' in a:
        full = pg.evaluate("()=>document.getElementById('ft').getBoundingClientRect().top+scrollY"); y = top
        while y < full - H * .15: to(y); run(g('wait', 1800)); shot(); y += g('tour', 600)
        print('screens %.1f' % ((full - (0 if page.startswith('dev') else top + H * .9)) / H), 'wider than the screen by', pg.evaluate('()=>document.documentElement.scrollWidth-innerWidth'))
    else:
        to(top + g('y', 0)); run(g('pre', 0))
        if 'tap' in a: e = pg.locator(a['tap']).first; e.scroll_into_view_if_needed(); e.click(force=True, no_wait_after=True)
        for i in range(g('n', 12)):
            shot(); run(g('every', 100))
            if 'scroll' in a: pg.evaluate('d=>scrollBy(0,d)', float(a['scroll'])); pg.wait_for_timeout(10)
    tile(ims, g('cols', 8), g('width', 230), out); print(out, len(ims), 'pictures | faults', log[:5]); b.close()
srv.shutdown()

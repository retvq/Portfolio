# A whole body from top to bottom, as contact sheets.
#   python3 tools/tour.py <page#hash> <W> <H> <dpr> <out-prefix> [step in screens, .85] [wait ms, 900]
#   python3 tools/tour.py "dev.html#a1" 360 682 2 /tmp/a-phone        python3 tools/tour.py "index.html#b2" 1440 900 1 /tmp/b
import sys
from shot import *
from PIL import ImageDraw

page, W, H, d, out = sys.argv[1:6]
W, H, d = int(W), int(H), float(d)
step = float(sys.argv[6]) if len(sys.argv) > 6 else .85
wait = int(sys.argv[7]) if len(sys.argv) > 7 else 900
END = '()=>document.documentElement.scrollHeight-innerHeight'

srv, port = serve()
images, log = [], []
with sync_playwright() as p:
    b = launch(p)
    pg = opened(b, W, H, d, log)
    pg.goto(f'http://127.0.0.1:{port}/site/{page}')
    wait_curtain(pg)
    pg.wait_for_timeout(900)
    y = pg.evaluate("()=>document.getElementById('rest').getBoundingClientRect().top+scrollY")
    print('body %.1f screens, footer %.1f' % tuple(pg.evaluate("()=>['bd','ft'].map(i=>document.getElementById(i).offsetHeight/innerHeight)")))
    while True:
        y0 = pg.evaluate('()=>scrollY')
        for k in range(1, 5):
            pg.evaluate('(y)=>scrollTo(0,y)', y0 + (y - y0) * k / 4)
            pg.wait_for_timeout(50)
        pg.wait_for_timeout(wait)
        im = picture(pg, 88)
        ImageDraw.Draw(im).text((8, im.height - 26), f'{len(images)}: {round(y)}', fill=(255, 0, 90), font_size=20)
        images.append(im)
        end = pg.evaluate(END)                                       # it can grow on the way
        if y >= end - 2:
            break
        y = min(end, y + H * step)
    print(len(images), 'pictures, overflow and webgl:', pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,window.__glerr||0]"), sorted(set(log)) or 'no errors')
    b.close()
srv.shutdown()
per, cols, width = (12, 6, 300) if is_phone(W) else (9, 3, 620)
for n in range(0, len(images), per):
    tile(images[n:n + per], cols, width, f'{out}-{n // per}.jpg', 86)

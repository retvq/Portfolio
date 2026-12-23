# Single places of a page on one sheet.
#   python3 tools/shoot.py <page#hash> <W> <H> <dpr> <out.jpg> "<place>, <place>, ..." [wait ms, 1300] [second the monitors stand at]
#   a place is a number of pixels or a selector:  .a-p@2  the third .a-p     .a-p@2+90  90px further     .a-p@2+.5  half a screen further
#   python3 tools/shoot.py "dev.html#a1" 1440 900 1 /tmp/a.jpg "0, .a-p@0, .a-p@3+.2, #approach" 1300 9
# One place gives a picture in full size. DIR=<folder> takes the page from another folder than site/.
import sys, os
from shot import *

page, W, H, d, out, places = sys.argv[1:7]
W, H, d = int(W), int(H), float(d)
wait = int(sys.argv[7]) if len(sys.argv) > 7 else 1300
second = float(sys.argv[8]) if len(sys.argv) > 8 else None
FIND = """(s)=>{ var a=s.split('+'), q=a[0].split('@'), e=document.querySelectorAll(q[0])[+(q[1]||0)], more=+a[1]||0;
  if(!e) throw new Error('nothing matches '+s);
  return e.getBoundingClientRect().top+scrollY+more*(Math.abs(more)<=9?innerHeight:1); }"""

srv, port = serve()
images, log = [], []
with sync_playwright() as p:
    b = launch(p)
    pg = opened(b, W, H, d, log)
    pg.goto(f'http://127.0.0.1:{port}/{os.environ.get("DIR", "site")}/{page}')
    wait_curtain(pg)
    pg.wait_for_timeout(700)
    for place in places.split(','):
        place = place.strip()
        y = float(place) if place.replace('.', '', 1).isdigit() else pg.evaluate(FIND, place)
        pg.evaluate('(y)=>scrollTo(0,(scrollY+y)/2)', y)            # on the way, so that things appear as they would
        pg.wait_for_timeout(120)
        pg.evaluate('(y)=>scrollTo(0,y)', y)
        pg.wait_for_timeout(wait)
        if second is not None:
            pg.evaluate('(t)=>Covers.seek(t)', second)
            pg.wait_for_timeout(120)
        images.append(picture(pg))
    print('height, overflow, webgl:', pg.evaluate("()=>[document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth,window.__glerr||0]"), sorted(set(log)) or 'no errors')
    b.close()
srv.shutdown()
n = len(images)
if n == 1:
    images[0].save(out, quality=92)
    print(out, images[0].size)
elif is_phone(W):
    tile(images, min(n, 6), 320, out)
else:
    tile(images, min(n, 2 if n <= 4 else 3), 960 if n <= 4 else 640, out)

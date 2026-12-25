# The pictures in stills/, taken from the page as it is now.
#   python3 tools/stills.py [what, all: "a b c d e ... 1 2"] [laptop|phone|both] [folder, stills/]
#   a letter is a whole body from its first to its last screen, a number is a footer coming in, in eight steps
import sys, os
from shot import *

what = (sys.argv[1].split() if len(sys.argv) > 1 else list(BODIES) + ['1', '2'])
kinds = sys.argv[2] if len(sys.argv) > 2 else 'both'
folder = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'stills')
UNDER = {'1': 'e', '2': 'b'}                              # the body a footer is shown under
SIZES = {'laptop': (1440, 900, 1, 4, 480), 'phone': (360, 682, 2, 7, 270)}


def go(pg, y, wait):
    pg.evaluate('(y)=>scrollTo(0,y)', y)
    pg.wait_for_timeout(wait)
    return picture(pg, 90)


srv, port = serve()
with sync_playwright() as p:
    b = launch(p)
    for kind in ['laptop', 'phone'] if kinds == 'both' else [kinds]:
        W, H, d, cols, width = SIZES[kind]
        for w in what:
            log, images = [], []
            body = w if w.isalpha() else UNDER[w]
            pg = opened(b, W, H, d, log)
            pg.goto(f'http://127.0.0.1:{port}/site/dev.html#{body}{w if w.isdigit() else 1}')
            pg.wait_for_timeout(1500)
            pg.add_style_tag(content='#sw,#sw *{visibility:hidden!important}')         # the preview switcher is not part of the page
            top, foot, end = pg.evaluate("()=>[document.getElementById('bd').getBoundingClientRect().top+scrollY,document.getElementById('ft').getBoundingClientRect().top+scrollY,document.documentElement.scrollHeight-innerHeight]")
            if w.isalpha():
                y, last = max(0, top), foot - H
                while True:
                    images.append(go(pg, y, 1100))
                    if y >= last - 2:
                        break
                    y = min(last, y + H * .92)
            else:
                start = max(0, foot - H)
                for n in range(8):
                    images.append(go(pg, start + (end - start) * n / 7, 260 if n < 7 else 3000))
            name = f'body-{w}-{kind}.jpg' if w.isalpha() else f'footer-{w}-{kind}.jpg'
            tile(images, cols if w.isalpha() else 4 if kind == 'laptop' else 8, width, os.path.join(folder, name), 84)
            if log:
                print('  ', name, sorted(set(log)))
            pg.close()
    b.close()
srv.shutdown()

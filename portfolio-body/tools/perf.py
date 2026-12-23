# How heavy is a body on a weak phone?  python3 tools/perf.py [bodies, abcde] [cpu slow-down, 4] [phone|laptop] [page, dev.html]
# Scrolls each body with real finger swipes (the browser's own gestures, not scrollTo) and reports, per body:
#   jank   share of frames that came later than 50 ms while scrolling, and the longest wait
#   long   long tasks (over 50 ms) while scrolling, and their total
#   main / js / style / layout   work of the main thread per screen scrolled, in ms of processor time (already slowed down)
#   anim   running animations: the most at any stop / the middle stop
#   layers composited layers: the most at any stop, and how many megabytes they would take on the graphics chip
#   pics   pictures loaded by the page below the header, decoded, in MB
import sys, io, json
from shot import *
from PIL import Image

bodies = sys.argv[1] if len(sys.argv) > 1 else 'abcde'
slow = float(sys.argv[2]) if len(sys.argv) > 2 else 4
phone = (sys.argv[3] if len(sys.argv) > 3 else 'phone') == 'phone'
page = sys.argv[4] if len(sys.argv) > 4 else 'dev.html'
W, H, D = (360, 682, 3) if phone else (1440, 900, 1)
WATCH = """()=>{ if(window.__w) return; var w=window.__w={fr:[],long:[],on:false,l:0};
  try{ new PerformanceObserver(function(l){ l.getEntries().forEach(function(e){ if(w.on) w.long.push(Math.round(e.duration)); }); }).observe({type:'longtask'}); }catch(e){}
  (function f(n){ if(w.on&&w.l) w.fr.push(n-w.l); w.l=n; requestAnimationFrame(f); })(performance.now()); }"""


def megabytes(layers):
    # only what is near the screen is kept by the browser, so a layer counts with the part that is within one screen of it
    px = 0
    for l in layers:
        if l.get('drawsContent'):
            px += min(l['width'], W * 3) * min(l['height'], H * 3)
    return px * D * D * 4 / 1e6


def push(s):
    # one flick of the thumb on a phone, eight turns of the wheel on a laptop
    if phone:
        s.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': W // 2, 'y': int(H * .8)}]})
        for i in range(1, 25):
            s.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': W // 2, 'y': int(H * (.8 - .7 * i / 24))}]})
            time.sleep(.012)
        s.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        time.sleep(.45)
    else:
        for i in range(8):
            s.send('Input.dispatchMouseEvent', {'type': 'mouseWheel', 'x': W // 2, 'y': H // 2, 'deltaX': 0, 'deltaY': 100})
            time.sleep(.05)
        time.sleep(.25)


srv, port = serve()
with sync_playwright() as p:
    b = launch(p)
    print('%-5s %6s %12s %12s %7s %7s %7s %7s %8s %12s %7s' % ('body', 'screens', 'jank/worst', 'long/total', 'main', 'js', 'style', 'layout', 'anim', 'layers', 'pics'))
    for x in bodies:
        c = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=D, is_mobile=phone, has_touch=phone)
        pg = c.new_page()
        sizes = {}

        def got(r):
            if any(r.url.split('?')[0].endswith(k) for k in ('.webp', '.jpg', '.png')) and '/l/' not in r.url and '/p/' not in r.url:
                try:
                    sizes[r.url] = Image.open(io.BytesIO(r.body())).size
                except Exception:
                    pass
        pg.on('response', got)
        pg.goto(f'http://127.0.0.1:{port}/site/{page}#{x}1')
        pg.wait_for_function("()=>!window.Curtain||Curtain.done", timeout=150000)
        pg.wait_for_timeout(800)
        s = c.new_cdp_session(pg)
        s.send('Performance.enable', {'timeDomain': 'threadTicks'})        # processor time, so that other work on this machine does not count
        layers = []
        s.on('LayerTree.layerTreeDidChange', lambda e: layers.append(e.get('layers')) if e.get('layers') else None)
        s.send('LayerTree.enable')
        pg.evaluate(WATCH)
        s.send('Emulation.setCPUThrottlingRate', {'rate': slow})
        pg.evaluate("()=>window.scrollTo(0,document.getElementById('rest').offsetTop)")
        pg.wait_for_timeout(500)
        end = pg.evaluate("()=>document.getElementById('ft').getBoundingClientRect().top+scrollY-innerHeight")
        m = lambda: {k['name']: k['value'] for k in s.send('Performance.getMetrics')['metrics']}
        m0, y0 = m(), pg.evaluate('()=>scrollY')
        anim, tree = [], []
        for i in range(60):
            y = pg.evaluate('()=>{ __w.on=true; __w.l=0; return scrollY; }')
            if y >= end - 4:
                break
            push(s)
            pg.evaluate('()=>{ __w.on=false; }')
            anim.append(pg.evaluate("()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.getComputedTiming().duration!==0).length"))
            if layers:
                tree.append(layers[-1])
        m1, y1 = m(), pg.evaluate('()=>scrollY')
        n = max(.5, (y1 - y0) / H)
        r = pg.evaluate('()=>({fr:__w.fr,long:__w.long})')
        fr, lo = r['fr'] or [0], r['long']
        big = max(tree, key=megabytes) if tree else []
        per = lambda k: (m1[k] - m0[k]) * 1000 / n
        print('%-5s %6.1f %6.0f%%/%4.0f %6d/%5d %7.0f %7.0f %7.0f %7.0f %4d/%3d %5d/%4.0fMB %6.1fMB' % (x, n, 100 * sum(f > 50 for f in fr) / len(fr), max(fr), len(lo), sum(lo), per('TaskDuration'), per('ScriptDuration'), per('RecalcStyleDuration'), per('LayoutDuration'), max(anim or [0]), sorted(anim or [0])[len(anim) // 2], len(big), megabytes(big), sum(a * h * 4 for a, h in sizes.values()) / 1e6), flush=True)
        c.close()
    b.close()
srv.shutdown()

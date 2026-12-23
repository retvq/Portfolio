# Films a body from top to bottom at a reader's pace, one frame at a time, so the film is smooth on any machine. Needs ffmpeg.
#   python3 tools/film.py <body and footer, b1> <laptop|phone> <out.mp4> [seconds, 40]
import sys, os, base64, subprocess, time, math, shutil
from shot import *

tag, kind, out = sys.argv[1:4]
SECONDS = float(sys.argv[4]) if len(sys.argv) > 4 else 40
FPS = 30
W, H, d = (1440, 810, 1) if kind == 'laptop' else (360, 682, 2)
if not shutil.which('ffmpeg'):
    sys.exit('film.py needs ffmpeg')
t0, frames, log = time.time(), 0, []
clock = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'clock.js')).read()
srv, port = serve()
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
# the reader stops at the parts of the body, wherever they are
STOPS = """()=>{ var bar=innerWidth<700?64:70, y=[];
  document.querySelectorAll('#bd section,#bd article,#bd [data-cover],#bd h2').forEach(function(e){ if(e.offsetHeight) y.push(Math.max(0,Math.round(e.getBoundingClientRect().top+scrollY-bar))); });
  y.sort(function(a,b){ return a-b; });
  return y.filter(function(v,i){ return !i||v-y[i-1]>1; }).reduce(function(l,v){ if(!l.length||v-l[l.length-1]>innerHeight*.45) l.push(v); return l; },[]); }"""

with sync_playwright() as p:
    b = launch(p)
    pg = opened(b, W, H, d, log)
    pg.add_init_script(clock)
    pg.goto(f'http://127.0.0.1:{port}/site/dev.html#{tag}')
    pg.wait_for_load_state('networkidle')
    pg.add_style_tag(content='#sw{display:none!important}')
    cdp = pg.context.new_cdp_session(pg)

    def tick():
        pg.evaluate('(ms)=>{__tick(ms)}', 1000 / FPS)

    def shoot():
        global frames
        ff.stdin.write(base64.b64decode(cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': 90, 'optimizeForSpeed': True})['data']))
        frames += 1

    def go(y0, y1, seconds):
        steps = max(1, round(seconds * FPS))
        for i in range(1, steps + 1):
            pg.evaluate('(y)=>{scrollTo(0,y)}', y0 + (y1 - y0) * (.5 - .5 * math.cos(math.pi * i / steps)))
            tick()
            shoot()

    end = pg.evaluate('()=>document.documentElement.scrollHeight-innerHeight')
    foot = pg.evaluate("()=>document.getElementById('ft').getBoundingClientRect().top+scrollY")
    stops = [y for y in pg.evaluate(STOPS) if y < foot - H] + [foot - H * .8]
    way = sum(abs(b_ - a_) for a_, b_ in zip(stops, stops[1:])) or 1
    rest, moving = .42 * SECONDS / len(stops), .38 * SECONDS
    y = stops[0]
    pg.evaluate('(y)=>{scrollTo(0,y)}', y)
    for i in range(12):
        tick()
    for s in stops:
        if abs(s - y) > 1:
            go(y, s, moving * abs(s - y) / way)
        go(s, s, rest)
        y = s
    go(y, end, .16 * SECONDS)
    go(end, end, .04 * SECONDS + 1.2)
    b.close()
srv.shutdown()
ff.stdin.close()
ff.wait()
print(tag, kind, frames, 'frames,', round(frames / FPS, 1), 's,', os.path.getsize(out) // 1024, 'KB, made in', round(time.time() - t0), 's', sorted(set(log)) or '')

# Shared by all the tools: finds a browser, rebuilds the page if the sources are newer, and serves this folder.
#
# What a fresh clone needs, once:   pip install playwright pillow
#                                   python3 -m playwright install chromium     (only if no Chrome or Chromium is installed)
# To use a browser in an unusual place:   CHROME=/path/to/chrome python3 tools/check.py
import sys, os, glob, shutil, threading, http.server, socketserver, subprocess, time

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))      # the portfolio-body folder
SITE = os.path.join(HERE, 'site')
BODIES = ''.join(sorted(f[:-3] for f in os.listdir(os.path.join(HERE, 'src')) if len(f) == 4 and f.endswith('.js')))      # every body there is

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit('The tools need Playwright and Pillow:  pip install playwright pillow')


def find_chrome():
    """CHROME, then a Chrome or Chromium on this machine, then None, which means Playwright's own."""
    if os.environ.get('CHROME'):
        return os.environ['CHROME']
    for name in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'):
        if shutil.which(name):
            return shutil.which(name)
    places = ['/opt/pw-browsers/chromium',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
              '/Applications/Chromium.app/Contents/MacOS/Chromium',
              r'C:\Program Files\Google\Chrome\Application\chrome.exe',
              r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe']
    return next((p for p in places if os.path.isfile(p)), None)


CHROME = find_chrome()
# the header is drawn with WebGL, so machines without a graphics card need the software renderer
ARGS = ['--no-sandbox', '--hide-scrollbars', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']


def launch(p, **more):
    """A browser, or one plain sentence about what is missing."""
    try:
        return p.chromium.launch(executable_path=CHROME, args=ARGS, **more)
    except Exception as e:
        if CHROME:
            raise
        sys.exit('No Chrome or Chromium found. Install one, set CHROME=/path/to/chrome, or run:  python3 -m playwright install chromium\n' + str(e).split('\n')[0])


def fresh():
    """Runs build.py when a source file is newer than the built page."""
    out = os.path.join(SITE, 'dev.html')
    src = glob.glob(os.path.join(HERE, 'src', '*')) + [os.path.join(HERE, 'build.py'), os.path.join(HERE, 'header', 'index.html')]
    if not os.path.exists(out) or max(map(os.path.getmtime, src)) > os.path.getmtime(out):
        subprocess.run([sys.executable, os.path.join(HERE, 'build.py')], check=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k):
        super().__init__(*a, directory=os.environ.get('SERVE') or HERE, **k)

    def log_message(s, *a):
        pass

    def handle_one_request(s):
        try:
            super().handle_one_request()
        except (BrokenPipeError, ConnectionResetError):      # the browser closed the page while a picture was on its way
            s.close_connection = True


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True

    def handle_error(s, *a):
        pass


def serve():
    """Serves this folder on a free port. Returns the server and the port; pages are at /site/..."""
    if not os.environ.get('SERVE'):
        fresh()
    srv = Server(('127.0.0.1', 0), Quiet)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, srv.server_address[1]


def is_phone(w, h=1000):
    """Upright or on its side."""
    return w < 700 or h < 500


def opened(b, w, h, dpr, log, **more):
    """A new page of this size. Everything that goes wrong in it is added to the list `log`."""
    c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, is_mobile=is_phone(w, h), has_touch=is_phone(w, h), **more)
    pg = c.new_page()
    here = lambda url: url.split('/', 3)[-1][:90]
    pg.on('pageerror', lambda e: log.append('script error: ' + str(e)[:300]))
    pg.on('console', lambda m: log.append('console: ' + m.text[:300]) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
    pg.on('response', lambda r: log.append('missing (%d): %s' % (r.status, here(r.url))) if r.status >= 400 and 'favicon' not in r.url else None)
    pg.on('requestfailed', lambda r: log.append('failed: ' + here(r.url)) if 'ERR_ABORTED' not in (r.failure or '') else None)
    return pg


def wait_curtain(pg):
    """The whole page opens behind a curtain; the page without the header has none."""
    pg.wait_for_function('()=>!window.Curtain||Curtain.done', timeout=150000)


def tile(images, cols, width, out, quality=90, gap=6):
    """Pictures side by side on one sheet."""
    from PIL import Image
    if not images:
        return
    h = round(images[0].height * width / images[0].width)
    sheet = Image.new('RGB', (cols * (width + gap), -(-len(images) // cols) * (h + gap)), (40, 40, 40))
    for i, im in enumerate(images):
        sheet.paste(im.resize((width, h), Image.LANCZOS), (i % cols * (width + gap), i // cols * (h + gap)))
    sheet.save(out, quality=quality)
    print(out, sheet.size)


def picture(pg, quality=90):
    import io
    from PIL import Image
    return Image.open(io.BytesIO(pg.screenshot(type='jpeg', quality=quality))).convert('RGB')

# Shared by all the tools: finds a browser, rebuilds the page if the sources are newer, and serves this folder.
#
# What a fresh clone needs, once:   pip install playwright pillow
#                                   python3 -m playwright install chromium     (only if no Chrome or Chromium is installed)
# To use a browser in an unusual place:   CHROME=/path/to/chrome python3 tools/check.py
import sys, os, glob, shutil, threading, http.server, socketserver, subprocess, time

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))      # the portfolio-body folder
SITE = os.path.join(HERE, 'site')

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

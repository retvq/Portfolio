# shared by the tools: a small local server for site/ and the browser settings
import sys,os,threading,http.server,socketserver,time
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=os.path.dirname(os.path.dirname(os.path.abspath(__file__))),**k)
    def log_message(s,*a): pass
socketserver.TCPServer.allow_reuse_address=True
def serve():
    srv=socketserver.ThreadingTCPServer(('127.0.0.1',0),Q); srv.daemon_threads=True; threading.Thread(target=srv.serve_forever,daemon=True).start(); return srv,srv.server_address[1]
ARGS=['--no-sandbox','--hide-scrollbars','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
CHROME=os.environ.get('CHROME') or next((c for c in ('/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser') if os.path.exists(c)),None)   # None: Playwright's own browser

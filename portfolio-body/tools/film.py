# films a body from top to bottom, one frame at a time, on a clock of its own.  python3 film.py b1 laptop|phone out.mp4 [seconds] [from-selector] [to]
import sys,base64,subprocess,time,re,os,math; from shot import *
tag,kind,out=sys.argv[1:4]; SEC=float(sys.argv[4]) if len(sys.argv)>4 else 40; FPS=30; srv,port=serve(); W,H,d=(1440,810,1) if kind=='laptop' else (360,682,2); t00=time.time()
CLOCK=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'clock.js')).read()
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE); nf=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CHROME,args=ARGS); c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=d,is_mobile=kind=='phone',has_touch=kind=='phone'); pg=c.new_page(); L=[]; pg.on('pageerror',lambda e: L.append('ERR '+str(e)[:300])); pg.add_init_script(CLOCK); pg.goto(f'http://127.0.0.1:{port}/site/dev.html#{tag}'); pg.wait_for_timeout(1200); pg.add_style_tag(content='#sw{display:none!important}'); s=c.new_cdp_session(pg)
    def shot():
        global nf
        ff.stdin.write(base64.b64decode(s.send('Page.captureScreenshot',{'format':'jpeg','quality':90,'optimizeForSpeed':True})['data'])); nf+=1
    def tick(): pg.evaluate(f'()=>__tick({1000/FPS})')
    end=pg.evaluate("()=>document.documentElement.scrollHeight-innerHeight"); n=round(SEC*FPS)
    # a reader's pace: moves on, rests a little, moves on
    stops=pg.evaluate("""()=>{var q={a:'.a-p,.a-l,.a-a',b:'.mo-i,.mo-h,.mo-z',c:'.pp,.pp-lead .pp-cols,.pp-corr,.pp-two,.pp-sport,.pp-home,.pp-op,.pp-ads',d:'.br-i,.br-s,.br-n,.br-l,.br-e',e:'.ix-i,.ix-w,.ix-l,.ix-a',f:'.lk-i,.lk-s'}[location.hash[1]];var v=innerWidth<700?64:70;return [...document.querySelectorAll(q)].map(e=>Math.max(0,e.getBoundingClientRect().top+scrollY-v))}""")
    f0=pg.evaluate("()=>document.querySelector('.foot').getBoundingClientRect().top+scrollY"); stops=[x for x in stops if x<f0-H]+[f0-H*.8]; tr=sum(abs(stops[i+1]-stops[i]) for i in range(len(stops)-1)) or 1; rest=.42*SEC/len(stops); mv=.38*SEC; foot=SEC-rest*len(stops)-mv
    def go(a,z,sec,ease=True):
        m=max(1,round(sec*FPS))
        for i in range(1,m+1): x=i/m; e=.5-.5*math.cos(math.pi*x) if ease else x; pg.evaluate(f'()=>window.scrollTo(0,{a+(z-a)*e})'); tick(); shot()
    pg.evaluate(f'()=>window.scrollTo(0,{stops[0]})'); [tick() for _ in range(12)]; y=stops[0]
    for x in stops: go(y,x,mv*abs(x-y)/tr) if abs(x-y)>1 else None; go(x,x,rest); y=x
    go(y,end,foot*.8); go(end,end,foot*.2+1.2); b.close()
srv.shutdown(); ff.stdin.close(); ff.wait(); print(tag,kind,nf,'frames',round(nf/FPS,1),'s',os.path.getsize(out)//1024,'KB in',round(time.time()-t00),'s',set(L))

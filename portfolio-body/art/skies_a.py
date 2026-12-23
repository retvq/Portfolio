# Seven skies for body a, each composed for the place its words and its monitor take, plus: one tall sky without a frame, one unfinished
# painting, two strips of sky to fill big letters with, and two loose cloud banks that stand in front of a number.
# Same brushes and the same clouds as skies.py.   python3 skies_a.py [names]   writes ../site/sc/a-*.webp   (needs numpy, opencv-python-headless and pillow)   bodya-venv/bin/python paint.py [names]
import sys; sys.dont_write_bytecode=True
from kit import *
T=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site','sc','')
ss=lambda x:(lambda t:t*t*(3-2*t))(np.clip(x,0,1))
def cut(a,b,l=.0,r=.12,y0=0,y1=1.,low=.5):      # a piece of the big cloud bank. Its haze fades out sideways, more so lower down, so no straight edge is left
    H,W=clouds.shape[:2]; q=clouds[int(y0*H):int(y1*H),int(a*W):int(b*W)].copy(); h,w=q.shape[:2]; X=(np.arange(w)/w)[None,:]; Y=(np.arange(h)/h)[:,None]; g=low*ss((Y-.42)/.3); f=np.ones((h,w))
    if l: f=f*ss(X/(l+g))
    if r: f=f*ss((1-X)/(r+g))
    q[...,3]*=f*ss((1-Y)/.18); return q
BANK={'all':clouds,'left':cut(0,.30,0,.22,0,.62),'mid':cut(.17,.55,.16,.18,.2,.8),'right':cut(.52,1,.14,0,0,.8),'whole':cut(.52,.985,.14,.10,0,.8)}
def C(i): return CLOUD[i] if isinstance(i,int) else BANK[i]
def tint(q,sh,md,hi,mix,g=1.):           # the clouds get their own light, the sky keeps its colour
    c=q[...,:3]; L=(c@np.array([.3,.59,.11],np.float32))[...,None]; a,b,h=hexc(sh),hexc(md),hexc(hi); t=np.where(L<.5,a+(b-a)*(L/.5),b+(h-b)*((L-.5)/.5)); return np.dstack([((c*(1-mix)+t*mix)*g).clip(0,1),q[...,3:]]).astype(np.float32)
def side(p,col,a,x0,x1,y0=0.,y1=1.):      # darker towards one side
    X=np.linspace(0,1,p.W,dtype=np.float32)[None,:]; Y=np.linspace(0,1,p.H,dtype=np.float32)[:,None]; m=ss((X-x1)/(x0-x1)) if x0<x1 else ss((X-x1)/(x0-x1)); p.shade((m*np.ones_like(Y)).astype(np.float32),col,a)
def paint(W,H,sky,cl,tn=None,post=(),pre=(),seed=8,k=.013):
    p=Pad(W,H,seed); p.sky(sky,k=k)
    for g in pre: g(p)
    for i,x,y,w,a,f in cl: q=C(i); p.over(tint(q,*tn) if tn else q,x*W,y*H,w*W,a,f)
    for g in post: g(p)
    return p.im()
W,H=1920,1120; PW,PH=860,1400
SK={
 'utilpulse':dict(sky=[(0,'#0a4f90'),(.35,'#1a68aa'),(.68,'#2777b8'),(.88,'#2f7fc0'),(1,'#5aa0d6')],tn=('#6f8fb8','#c3d3e6','#ffffff',.42,1.03),
    w=[('right',.40,-.13,.68,1,False),(3,.345,.44,.22,.95,True),(5,.62,.78,.30,.8,False)], p=[('right',-.02,.46,1.22,1,False),(3,-.25,.60,.9,.95,True),(5,.3,.88,.9,.8,False)],
    pre=[lambda p: side(p,'#0b4a8a',.45,0,.62) if p.W>1000 else None]),
 'meetingiq':dict(sky=[(0,'#8cc6ef'),(.35,'#b8dbf4'),(.70,'#dcecf9'),(1,'#f3f9fe')],tn=('#8fb1d8','#d3e3f3','#ffffff',.55,1.05),
    w=[('right',-.14,.02,.80,1,True),(2,.62,-.02,.40,.75,False),(0,.10,.60,.46,.8,False),(5,.80,.82,.26,.7,True)], p=[('right',-.45,.02,1.6,1,True),(2,.1,.42,1.1,.6,False),(5,.3,.86,.8,.6,False)]),
 'crm':dict(sky=[(0,'#b7d1e2'),(.20,'#dfe0d2'),(.46,'#fbe9c0'),(.78,'#ffe2a0'),(1,'#ffecc6')],tn=('#c4a78c','#f1dcbd','#fffdf6',.62,1.05),
    w=[('right',.60,.08,.58,1,False),('right',-.20,.14,.56,1,True),(2,.30,.46,.42,.6,False)], p=[('right',.0,.16,1.4,.95,False),(2,-.35,.46,1.0,.8,True),(5,.35,.72,.8,.7,False)],
    post=[lambda p: p.glow(p.W*.5,p.H*.82,p.W*.55,p.H*.2,'#ffb45e',.26)]),
 'utildraw':dict(sky=[(0,'#c4d3f3'),(.30,'#dcdff4'),(.58,'#f9e0dc'),(.8,'#ffecdf'),(1,'#fff5ec')],tn=('#a9b0dc','#e2dcf0','#fffaf6',.60,1.06),
    w=[(3,-.10,.52,.52,.95,True),('right',.46,-.08,.7,.9,False),(5,.10,.90,.3,.7,False)], p=[('right',-.10,.30,1.35,.9,False),(3,-.35,.62,1.1,.8,True)],
    post=[lambda p: p.glow(p.W*.2,p.H*.94,p.W*.5,p.H*.16,'#ffc4a0',.26)]),
 'rag':dict(sky=[(0,'#e2f0fb'),(.32,'#b5d9f4'),(.56,'#5aa7de'),(.76,'#2273b6'),(1,'#0b4c8f')],tn=('#93b4da','#d9e6f4','#ffffff',.55,1.05),
    w=[('right',.50,-.18,.60,1,False),('right',-.14,-.20,.66,1,True),(2,.30,.40,.40,.6,False)], p=[('right',-.12,.56,1.35,1,False),(2,-.2,.86,1.0,.8,False)],psky=[(0,'#0b4c8f'),(.30,'#19639f'),(.56,'#2571b2'),(.80,'#7fb8e4'),(1,'#d8eaf8')]),
 'devhack':dict(sky=[(0,'#2b2f74'),(.26,'#53489a'),(.44,'#9a70b6'),(.58,'#e9a2b0'),(.76,'#fcc9a8'),(1,'#ffe0bf')],tn=('#8a6aa6','#e2b3bd','#fff0e0',.55,1.04),
    w=[('right',.50,.02,.64,1,False),(2,.10,.60,.40,.9,False),(5,-.06,.80,.34,.8,True)], p=[('right',.0,.46,1.3,1,False),(2,-.3,.82,1.0,.85,True)],psky=[(0,'#2b2f74'),(.34,'#4d4596'),(.55,'#8a62b0'),(.70,'#dc95b4'),(.86,'#fcc9a8'),(1,'#ffe0bf')],
    post=[lambda p: p.glow(p.W*.5,p.H*.86,p.W*.7,p.H*.16,'#ff9468',.22)]),
 'sih':dict(sky=[(0,'#070f33'),(.45,'#101f56'),(.78,'#26407f'),(1,'#41599c')],tn=('#0c1a4a','#344a8a','#8ea9e2',.90,.76),
    w=[('right',.46,.40,.70,.95,False),(2,-.08,.74,.5,.9,False),(3,.34,.66,.3,.7,True)], p=[('right',-.15,.48,1.5,.92,False),(2,-.2,.80,1.0,.8,True)],
    post=[lambda p: p.stars(int(620*p.W*p.H/2.1e6),p.H*.62,a=1.),lambda p: p.glow(p.W*.75,p.H*.94,p.W*.45,p.H*.14,'#5c78d0',.35)]),
}
PG='#EAF1F8'
def frameless():      # the last sky has no frame: it grows out of the page and goes back into it
    out={}
    for k,(w,h) in {'w':(1600,2000),'p':(800,1900)}.items():
        p=Pad(w,h,11); p.sky([(0,PG),(.08,'#dcebf8'),(.24,'#aed5f2'),(.44,'#97caef'),(.62,'#b1d6f1'),(.80,'#d8e8f5'),(.92,PG),(1,PG)],k=.011); tn=('#8fb1d8','#d3e3f3','#ffffff',.55,1.05)
        L=[('right',.54,.06,.62,.96,False),(3,-.12,.30,.50,.95,True),('right',.58,.42,.60,.9,False),(2,-.10,.64,.62,.85,False),(0,.52,.76,.52,.55,False)] if k=='w' else [('right',.05,.02,1.15,.8,False),(3,-.30,.30,1.0,.85,True),('right',.05,.46,1.2,.75,False),(2,-.2,.72,1.2,.7,False)]
        for i,x,y,ww,a,f in L: p.over(tint(C(i),*tn),x*w,y*h,ww*w,a,f)
        Y=np.linspace(0,1,h,dtype=np.float32)[:,None,None]; m=ss(Y/.10)*ss((1-Y)/.14); p.I=p.I*m+hexc(PG)*(1-m); out[k]=p.im()
    return out
def easel():          # the one still being painted: a sky laid in with a wide brush, and then bare canvas
    out={}
    for k,(w,h) in {'w':(1800,860),'p':(860,1100)}.items():
        p=Pad(w,h,4); d=SK['utilpulse']; p.sky([(0,'#2f83c4'),(.5,'#6db0e2'),(1,'#bcdcf4')],k=.016); tn=('#8fa9cc','#d3dfec','#ffffff',.45,1.05)
        for i,x,y,ww,a,f in ([('right',-.22,.06,.62,1,True),(3,.16,.56,.30,1,False),(2,-.10,.78,.44,.9,False)] if k=='w' else [('right',-.35,-.04,1.3,1,True),(3,.25,.22,.8,1,False)]): p.over(tint(C(i),*tn),x*w,y*h,ww*w,a,f)
        r=np.random.default_rng(7); cv=np.ones((h,w,3),np.float32)*hexc('#FBF7EC'); yy,xx=np.mgrid[0:h,0:w].astype(np.float32); weave=.5+.25*np.sin(xx*2*np.pi/3.1)+.25*np.sin(yy*2*np.pi/3.1); cv*=(1-.022*weave[...,None]); cv*=1+.004*p.noise(260,200,2)[...,None]
        # strokes: long, flat, laid side by side. Every bristle runs dry at its own place near the end of the stroke
        M=np.zeros((h,w),np.float32); X=np.arange(w,dtype=np.float32); n=11 if k=='w' else 9; band=h*(1.0 if k=='w' else .50)/n
        for s in range(n+1):
            cy=(s+.15)*band+r.normal(0,band*.10); hh=band*.72; dry=(.105 if k=='w' else .20)*w
            x1=w*((.475,.445,.50,.485,.53,.46,.505,.43,.47,.40,.435,.39)[s] if k=='w' else (1.2,1.2,1.2,1.2,1.12,.97,.86,.93,.62,.74)[s]); tilt=r.normal(0,.010)
            for j in range(int(-hh),int(hh)):
                v=j/hh; br=r.random(); end=x1-w*.028*v*v-dry*(br**2.6)-(dry*.5*r.random() if br>.965 else 0); Y=cy+j+tilt*(X-w*.3)
                a=ss((end-X)/(10+16*r.random()))*float(ss((1-abs(v))/.07))
                y0=np.floor(Y).astype(int); f=Y-y0; ok=(y0>=0)&(y0<h-1); xi=np.arange(w)[ok]; M[y0[ok],xi]=np.maximum(M[y0[ok],xi],(a*(1-f*.0))[ok])
        # a hand is never level: the strokes lean and wander a little
        dx=(16*p.noise(420,260,2)).astype(np.float32); dy=(h*.012*p.noise(520,190,2)).astype(np.float32); lean=-.055 if k=='w' else -.07
        M=cv2.remap(cv2.copyMakeBorder(M,200,200,0,0,cv2.BORDER_REPLICATE),xx+dx,yy+200+dy-lean*(xx-w*.35),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); M=cv2.GaussianBlur(M,(0,0),.7)
        p.I=cv*(1-M[...,None])+p.I*(.97+.03*weave[...,None])*M[...,None]; out[k]=p.im()
    return out
def words():          # sky to fill letters with: never so light that a letter gets lost on the page
    A=paint(1400,340,[(0,'#0a4a8c'),(.6,'#1d6db3'),(1,'#2f86ca')],[(0,.30,-.10,.40,.55,False),(2,.0,.50,.4,.55,False),(3,.70,.42,.34,.6,True)],tn=('#1f63a4','#3f8ccb','#8dbfe6',.94,1.))
    B=paint(1400,340,[(0,'#2a2c72'),(.5,'#5b479c'),(1,'#a55f9c')],[(0,.30,-.10,.40,.6,False),(2,-.02,.45,.42,.6,False),(3,.70,.40,.34,.6,True)],tn=('#4a3c92','#8a5aa6','#c987b0',.94,1.))
    return {'1':A,'2':B}
def bank():           # loose clouds with nothing behind them: a bank for a number to stand in, and single ones that sway
    def lay(W0,H0,parts,tn,bot=.35):
        o=np.zeros((H0,W0,4),np.float32)
        for i,x,y,w,a,f in parts:
            q=tint(C(i),*tn); q=q[:,::-1] if f else q; k=w*W0/q.shape[1]; q=np.dstack([q[...,:3]*q[...,3:],q[...,3:]]); q=cv2.resize(q,(int(w*W0),int(q.shape[0]*k)),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC).clip(0,1)*a; x0,y0=int(x*W0),int(y*H0); q=q[:H0-y0,:W0-x0]; h,ww=q.shape[:2]; r=o[y0:y0+h,x0:x0+ww]; o[y0:y0+h,x0:x0+ww]=r*(1-q[...,3:])+q
        Y=np.linspace(0,1,H0,dtype=np.float32)[:,None,None]; X=np.linspace(0,1,W0,dtype=np.float32)[None,:,None]; o*=ss((1-Y)/bot)*ss(X/.05)*ss((1-X)/.05); al=o[...,3:].clip(1e-3,1); return Image.fromarray((np.dstack([(o[...,:3]/al).clip(0,1),o[...,3:]]).clip(0,1)*255).round().astype(np.uint8),'RGBA')
    DU=('#8a6aa6','#e6b9c4','#fff0e2',.62,1.04); WH=('#9dbbe0','#dbe7f4','#ffffff',.70,1.05); GO=('#d0b496','#f3e0c4','#fffdf6',.72,1.05)
    one=[(2,.0,.14,1.,1,False)]
    return {'bank':lay(1000,300,[(2,-.0,.10,.56,1,False),(3,.44,.02,.50,1,True),(2,.52,.30,.46,1,True),(5,.12,.44,.34,.9,True)],DU,.5),'day':lay(560,220,one,WH),'gold':lay(560,220,one,GO),'dusk':lay(560,220,one,DU)}
X={'open':frameless,'easel':easel,'word':words,'cloud':bank}
if __name__=='__main__':
    want=sys.argv[1:] or list(SK)+list(X)
    for n in want:
        if n in X: im=X[n]()
        else: d=dict(SK[n]); a,b=d.pop('w'),d.pop('p'); s=d.pop('sky'); ps=d.pop('psky',s); im={'w':paint(W,H,s,a,**d),'p':paint(PW,PH,ps,b,**d)}
        for k,x in im.items(): f=T+'a-%s-%s.webp'%(n,k); x.save(f,quality=78 if n!='cloud' else 74,method=6); print(n,k,x.size,os.path.getsize(f)//1024,'KB')

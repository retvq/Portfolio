# a painter's canvas and the cloud pieces the skies are made of
import numpy as np, cv2, json
from PIL import Image
import os; S=os.path.dirname(os.path.abspath(__file__))+'/'; P=S+'in/'
def load(f): return np.asarray(Image.open(f).convert('RGBA')).astype(np.float32)/255
hexc=lambda h: np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)/255
class Pad:                                   # a canvas, colour 0..1
    def __init__(s,W,H,seed=5): s.W,s.H=W,H; s.I=np.zeros((H,W,3),np.float32); s.rng=np.random.default_rng(seed)
    def noise(s,sx,sy,o=1):                  # smooth noise with grain sx by sy
        a=np.zeros((s.H,s.W),np.float32); amp=1.
        for k in range(o): a+=amp*cv2.resize(s.rng.normal(0,1,(max(2,int(s.H/sy)+2),max(2,int(s.W/sx)+2))).astype(np.float32),(s.W,s.H),interpolation=cv2.INTER_CUBIC); amp*=.55; sx/=2; sy/=2; sx=max(sx,2); sy=max(sy,2)
        return a
    def sky(s,stops,k=.022):
        ys=[t[0] for t in stops]; cs=np.array([hexc(t[1]) for t in stops]); y=np.linspace(0,1,s.H); g=np.stack([np.interp(y,ys,cs[:,j]) for j in range(3)],-1)[:,None].astype(np.float32)
        s.I=(np.repeat(g,s.W,1)*(1+k*s.noise(26,5)[...,None]+k*.55*s.noise(7,2)[...,None])).clip(0,1)
    def over(s,Q,x,y,w=None,a=1.,flip=False,tint=None,blur=0,mask=None):
        q=np.dstack([Q[...,:3]*Q[...,3:],Q[...,3:]]); q=q[:,::-1] if flip else q
        if w: k=w/q.shape[1]; q=cv2.resize(q,(int(w),max(1,int(round(q.shape[0]*k)))),interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC).clip(0,1)
        if blur: q=cv2.GaussianBlur(cv2.copyMakeBorder(q,30,30,30,30,cv2.BORDER_CONSTANT),(0,0),blur); x-=30; y-=30
        x,y=int(round(x)),int(round(y)); X0,Y0=max(0,x),max(0,y); X1,Y1=min(s.W,x+q.shape[1]),min(s.H,y+q.shape[0])
        if X1<=X0 or Y1<=Y0: return
        c=q[Y0-y:Y1-y,X0-x:X1-x]; al=c[...,3:]*a; col=c[...,:3]*a
        if tint is not None: col=col*np.asarray(tint,np.float32)
        if mask is not None: m=mask[Y0:Y1,X0:X1,None]; al=al*m; col=col*m
        s.I[Y0:Y1,X0:X1]=s.I[Y0:Y1,X0:X1]*(1-al)+col
    def line(s,y,amp,scale,seed,tilt=0.):    # a ridge line
        r=np.random.default_rng(seed); x=np.arange(s.W)/s.W; out=np.zeros(s.W); a=1.; f=scale
        for k in range(5): n=int(f)+4; out+=a*np.interp(x*f,np.arange(n),r.normal(0,1,n)); a*=.42; f*=2.1
        out=cv2.GaussianBlur(out.astype(np.float32)[None],(0,0),s.W/420)[0]; return y+amp*out+tilt*(x-.5)
    def ridge(s,yl,top,bot,depth,edge=1.4,tex=.05,rim=None,sl=0):
        Y=np.arange(s.H,dtype=np.float32)[:,None]; d=(Y-yl[None].astype(np.float32)); al=np.clip(d/edge+.5,0,1); t=np.clip(d/depth,0,1)[...,None]
        c=hexc(top)*(1-t)+hexc(bot)*t; n=s.noise(34,9,3)*.6+s.noise(9,4,2)*.5; c=c*(1+tex*n[...,None])
        if rim is not None: g=np.exp(-np.clip(d,0,1e9)/9.)[...,None]*.55; c=c*(1-g)+hexc(rim)*g
        s.I=s.I*(1-al[...,None])+c.clip(0,1)*al[...,None]
    def field(s,yl,cols,depth,bands=7,seed=1,edge=1.6):          # a slope with the long curved strokes of the painting
        Y=np.arange(s.H,dtype=np.float32)[:,None]; d=(Y-yl[None].astype(np.float32)); al=np.clip(d/edge+.5,0,1); w=s.noise(300,70,2)*.42; u=np.clip(d/depth,0,1.4); b=.5+.5*np.sin((u**.75)*bands*2*np.pi+w*3.2+np.arange(s.W)[None]/s.W*3.0)
        a,bb,c=[hexc(k) for k in cols]; mix=(.58*b+.42*(.5+.32*s.noise(60,8,3))).clip(0,1)[...,None]; q=bb*(1-mix)+a*mix; g=np.clip(u,0,1)[...,None]; q=q*(1-.45*g)+c*.45*g; q=q*(1+.05*s.noise(12,4,2)[...,None])
        s.I=s.I*(1-al[...,None])+q.clip(0,1)*al[...,None]
    def mist(s,y0,y1,col,a,sx=420,sy=70,seed=None):
        Y=np.arange(s.H,dtype=np.float32)[:,None]; m=np.exp(-((Y-(y0+y1)/2)/((y1-y0)/2))**2)*(.62+.38*np.clip(s.noise(sx,sy,3)*.8,-1,1)); m=(np.clip(m,0,1)*a)[...,None]; s.I=s.I*(1-m)+hexc(col)*m
    def shade(s,m,col,a): m=(m*a)[...,None]; s.I=s.I*(1-m)+hexc(col)*m
    def glow(s,cx,cy,rx,ry,col,a,p=2.):
        Y,X=np.mgrid[0:s.H,0:s.W].astype(np.float32); m=np.exp(-(((X-cx)/rx)**2+((Y-cy)/ry)**2)**(p/2)); s.I=1-(1-s.I)*(1-m[...,None]*a*hexc(col))
    def grade(s,sh,md,hi,mix,gain=1.,sat=1.,m=None):
        L=(s.I@np.array([.3,.59,.11],np.float32))[...,None]; I=(L+(s.I-L)*sat).clip(0,1); a,b,h=hexc(sh),hexc(md),hexc(hi); t=np.where(L<.5,a+(b-a)*(L/.5),b+(h-b)*((L-.5)/.5)); o=((I*(1-mix)+t*mix)*gain).clip(0,1); s.I=o if m is None else s.I*(1-m[...,None])+o*m[...,None]
    def dim(s,y0,y1,col,a):                    # an evening sky, darker towards the top
        Y=np.clip((np.arange(s.H,dtype=np.float32)-y0)/(y1-y0),0,1)[:,None,None]; m=(1-Y*Y*(3-2*Y))*a; s.I=s.I*(1-m)+s.I*hexc(col)*m
    def stars(s,n,y1,seed=2,a=.9):
        r=np.random.default_rng(seed); m=np.zeros((s.H,s.W),np.float32); xs=r.integers(0,s.W,n); ys=(r.random(n)**1.6*y1).astype(int); m[ys,xs]=r.random(n)**2*1.5+.3; m=cv2.GaussianBlur(m,(0,0),1.05)*5.5; L=s.I@np.array([.3,.59,.11],np.float32); s.I=(s.I+(m*np.clip((.36-L)/.10,0,1))[...,None]*np.array([1.,.97,.9],np.float32)*a).clip(0,1)
    def im(s): return Image.fromarray((s.I.clip(0,1)*255).round().astype(np.uint8))
# --- cut-outs
def cc(mask,mn): n,lab,st,ce=cv2.connectedComponentsWithStats(mask.astype(np.uint8)); return lab,[(i,)+tuple(st[i]) for i in range(1,n) if st[i][4]>mn]
mid=load(P+'mid.webp'); lab,cs=cc(cv2.GaussianBlur(mid[...,3],(0,0),3)>.10,6000); CLOUD=[mid[y:y+h,x:x+w] for _,x,y,w,h,a in sorted(cs,key=lambda s:-s[5])]
clouds=load(P+'clouds.webp'); _f=np.linspace(0,1,clouds.shape[0])[:,None]; _e=np.nonzero(clouds[...,3].mean(1)>.02)[0].max()/clouds.shape[0]; clouds[...,3]*=(lambda t:t*t*(3-2*t))(np.clip((_e-_f)/.20,0,1))

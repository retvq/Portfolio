# Paints the week for body b: day strips (left to right), phone days (top to bottom), a dawn and two evening skies.
#   python3 skies_b.py   paints full size into out/, then writes ../site/sc/b-*.webp   (needs numpy, opencv-python-headless and pillow)
import sys; sys.dont_write_bytecode=True
from kit import *
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'out',''); T=os.path.join(HERE,'..','site','sc',''); os.makedirs(OUT,exist_ok=True)
LIGHT={
 'dawn':([(0,'#7fa9dc'),(.35,'#b7cdea'),(.62,'#f6d9d2'),(.8,'#fdeadd'),(1,'#fdf1e6')],('#4f6896','#c2cce6','#fff5ec',.46,1.03,1.05)),
 'day': ([(0,'#0a5fa6'),(.45,'#2f86c6'),(.8,'#6fb0dd'),(1,'#a3cfec')],None),
 'white':([(0,'#4a9ad4'),(.5,'#a9d0ec'),(1,'#eef6fd')],('#7d98c2','#c0d6ec','#ffffff',.26,1.03,1.0)),
 'gold':([(0,'#4f8ac2'),(.34,'#93bbdc'),(.60,'#f0dcbb'),(.78,'#ffdf9f'),(1,'#ffe9c0')],('#46507a','#dcb98f','#fff6dd',.40,1.03,1.1)),
 'dusk':([(0,'#2a4389'),(.28,'#6a72b8'),(.5,'#bb8fbd'),(.68,'#f4b1a4'),(.82,'#ffd9ae'),(1,'#ffe2c4')],('#1c2450','#9a7db0','#ffdcc4',.50,1.0,1.12)),
 'night':([(0,'#0a1640'),(.5,'#1c3275'),(.8,'#33488a'),(1,'#4a5f9e')],('#060e2e','#27407c','#a9c1f0',.80,.82,1.0)),
}
def layer(n,W,H,cl,seed):
    p=Pad(W,H,seed); st,gr=LIGHT[n]; p.sky(st)
    for i,x,y,w,a,f in cl: p.over(CLOUD[i] if isinstance(i,int) else clouds,x*W,y*H,w*W,a,f)
    if gr: p.grade(*gr)
    if n=='night': p.stars(int(W*H/3600),H*.92,seed=seed+3,a=1.)
    return p.I
def blend(W,H,cl,hours,axis,seed):
    # hours: [(position 0..1, light)], the light melts from one into the next
    L={n:layer(n,W,H,cl,seed) for n in {h[1] for h in hours}}
    N=W if axis=='x' else H; t=np.linspace(0,1,N); I=np.zeros((H,W,3),np.float32)
    wob=Pad(W,H,seed+9).noise(240,120,2); wob=cv2.GaussianBlur(wob,(0,0),20)*.018
    P=(np.repeat(t[None],H,0) if axis=='x' else np.repeat(t[:,None],W,1)).astype(np.float32)+wob
    ps=[h[0] for h in hours]
    for k,(q,n) in enumerate(hours):
        w=np.ones((H,W),np.float32)
        if k>0: a=np.clip((P-ps[k-1])/(ps[k]-ps[k-1]),0,1); w=np.minimum(w,a*a*(3-2*a))
        if k<len(hours)-1: a=np.clip((ps[k+1]-P)/(ps[k+1]-ps[k]),0,1); w=np.minimum(w,a*a*(3-2*a))
        I+=L[n]*w[...,None]
    return Image.fromarray((I.clip(0,1)*255).round().astype(np.uint8))
W,H=1760,540
def calm(W,H,cx,cy,rx,ry,k=.94):                  # clouds thin out where the words will be
    Y,X=np.mgrid[0:H,0:W].astype(np.float32); m=np.exp(-((np.abs(X-cx*W)/(rx*W))**3+(np.abs(Y-cy*H)/(ry*H))**3)); return (1-k*m).astype(np.float32)
def layer2(n,W,H,cl,seed,mask,st=None):
    p=Pad(W,H,seed); s0,gr=LIGHT[n]; p.sky(st or s0)
    for i,x,y,w,a,f in cl: p.over(CLOUD[i] if isinstance(i,int) else clouds,x*W,y*H,w*W,a,f,mask=mask)
    if gr: p.grade(*gr)
    if n=='night': p.stars(int(W*H/3000),H*.96,seed=seed+3,a=1.)
    return p.I
def mix(W,H,cl,hours,axis,seed,mask,over={}):
    L={n:layer2(n,W,H,cl,seed,mask,over.get(n)) for n in {h[1] for h in hours}}
    N=W if axis=='x' else H; t=np.linspace(0,1,N).astype(np.float32)
    wob=cv2.GaussianBlur(Pad(W,H,seed+9).noise(240,120,2),(0,0),20)*(.018 if axis=='x' else .010)
    P=(np.repeat(t[None],H,0) if axis=='x' else np.repeat(t[:,None],W,1))+wob
    if axis=='y': P=np.where((t[:,None]<.025)|(t[:,None]>.975),t[:,None],P)
    I=np.zeros((H,W,3),np.float32)
    for k,(q,n) in enumerate(hours):
        w=np.ones((H,W),np.float32)
        if k>0: a=np.clip((P-hours[k-1][0])/(q-hours[k-1][0]),0,1); w=np.minimum(w,a*a*(3-2*a))
        if k<len(hours)-1: a=np.clip((hours[k+1][0]-P)/(hours[k+1][0]-q),0,1); w=np.minimum(w,a*a*(3-2*a))
        I+=L[n]*w[...,None]
    return Image.fromarray((I.clip(0,1)*255).round().astype(np.uint8))
LOW={'night':[(0,'#0a1640'),(.5,'#152764'),(1,'#22377c')],'dusk':[(0,'#2a3f86'),(.3,'#5b61ab'),(.62,'#9a78b4'),(1,'#d99aa8')]}
X={
 # Tuesday: the words sit in the morning, on pale light
 'tue':dict(cl=[('all',-.02,-.60,1.04,1,False),(3,.60,.04,.17,.85,False)],h=[(0,'dawn'),(.16,'dawn'),(.34,'white'),(.48,'day'),(.58,'gold'),(.68,'dusk'),(.80,'night'),(1,'night')],m=(.20,.62,.24,.36),s=4),
 # Wednesday: noon, deep blue
 'wed':dict(cl=[('all',-.30,-.34,1.30,1,True),(2,-.02,.50,.24,.9,False),(1,.66,.00,.20,.8,False)],h=[(0,'dawn'),(.18,'day'),(.60,'day'),(.68,'gold'),(.76,'dusk'),(.88,'night'),(1,'night')],m=(.44,.62,.20,.60),s=7),
 # Thursday: a long gold afternoon
 'thu':dict(cl=[('all',-.02,-.42,1.06,1,True),(0,.20,-.04,.24,.9,True)],h=[(0,'dawn'),(.14,'day'),(.30,'day'),(.48,'gold'),(.74,'gold'),(.84,'dusk'),(.95,'night'),(1,'night')],m=(.60,.58,.24,.46),s=11),
 # Friday: the evening comes early
 'fri':dict(cl=[('all',-.10,-.52,1.10,1,False),(2,.30,.40,.24,.8,True)],h=[(0,'dawn'),(.14,'white'),(.28,'day'),(.42,'gold'),(.56,'dusk'),(.72,'night'),(1,'night')],m=(.80,.58,.20,.5),s=15),
}
Y={
 'tue':dict(cl=[('all',-.62,.00,2.2,1,True),(3,.52,.74,.5,.8,False)],h=[(0,'night'),(.02,'night'),(.11,'dawn'),(.24,'white'),(.70,'white'),(.80,'gold'),(.89,'dusk'),(.975,'night'),(1,'night')],m=(.5,.48,.62,.24),s=21),
 'wed':dict(cl=[('all',-.85,-.03,2.3,1,False),(2,.35,.78,.6,.8,False)],h=[(0,'night'),(.02,'night'),(.10,'dawn'),(.19,'day'),(.73,'day'),(.82,'gold'),(.90,'dusk'),(.975,'night'),(1,'night')],m=(.5,.48,.62,.27),s=22),
 'thu':dict(cl=[('all',-.15,-.04,2.2,1,True),(1,-.1,.74,.55,.8,False)],h=[(0,'night'),(.02,'night'),(.10,'dawn'),(.17,'day'),(.29,'gold'),(.76,'gold'),(.88,'dusk'),(.975,'night'),(1,'night')],m=(.5,.50,.62,.25),s=23),
 'fri':dict(cl=[('all',-.75,-.07,2.3,1,False),(0,.30,.74,.6,.7,True)],h=[(0,'night'),(.02,'night'),(.10,'dawn'),(.17,'gold'),(.28,'dusk'),(.70,'dusk'),(.88,'night'),(1,'night')],m=(.5,.50,.62,.28),s=24),
}
FLATN=[(0,'#101d50'),(1,'#101d50')]
VER={'night':FLATN,'day':[(0,'#0a5fa6'),(.3,'#1a6db3'),(.7,'#2577ba'),(1,'#4a9ad0')],'dusk':[(0,'#38458f'),(.4,'#4b4a92'),(.7,'#5f5195'),(1,'#7d5f98')],'white':[(0,'#bcd9f0'),(.5,'#d8e8f6'),(1,'#eef6fd')],'gold':[(0,'#f0dcbb'),(.5,'#ffe7b4'),(1,'#ffe9c0')]}
if __name__=='__main__':
    want=sys.argv[1:] or ['x','y','d','s']; o=Image.new('RGB',(1760,1200),(30,30,30))
    if 'x' in want:
        for i,(n,d) in enumerate(X.items()): im=mix(W,H,d['cl'],d['h'],'x',d['s'],calm(W,H,*d['m']),dict(LOW,**({'day':[(0,'#0a5fa6'),(.45,'#1f77bb'),(1,'#2f82c2')]} if n=='wed' else {}))); im.save(OUT+'week-'+n+'-w.png'); o.paste(im.resize((875,268),Image.LANCZOS),((i%2)*880,(i//2)*274))
    if 'y' in want:
        for i,(n,d) in enumerate(Y.items()): im=mix(900,1100,d['cl'],d['h'],'y',d['s'],calm(900,1100,*d['m']),VER); im.save(OUT+'week-'+n+'-p.png'); o.paste(im.resize((230,281),Image.LANCZOS),(i*0,552+i*0) if 0 else ((i//2)*240+0,552+(i%2)*281))
    if 'd' in want:
        for k,(w,h,cl,gx,gy) in enumerate([(1760,1100,[('all',-.05,-.10,1.1,.95,True),(5,.66,.60,.20,.5,False)],.5,.60),(900,1300,[('all',-.9,-.06,2.3,.95,True)],.5,.56)]):
            p=Pad(w,h,12); p.sky([(0,'#5f97d6'),(.26,'#94bae6'),(.44,'#cbbfe2'),(.56,'#f0bcc6'),(.68,'#fdcfb9'),(.82,'#ffe3bf'),(1,'#fbeee2')]); [p.over(CLOUD[i] if isinstance(i,int) else clouds,x*w,y*h,ww*w,a,f) for i,x,y,ww,a,f in cl]
            p.grade('#5a6ea2','#cfb9d8','#fff0de',.30,1.0,1.15); R=max(w,h)
            Y,XX=np.mgrid[0:h,0:w].astype(np.float32)
            def lay(rx,ry,col,al,pw=2.): m=np.exp(-(((XX-w*gx)/rx)**2+((Y-h*gy)/ry)**2)**(pw/2)); p.shade(m,col,al)
            lay(R*.55,h*.13,'#ffc3a8',.40); lay(R*.26,R*.17,'#ffe0a6',.62); lay(R*.12,R*.10,'#fff3c8',.80); lay(R*.055,R*.052,'#fffdf2',.92)
            im=p.im(); im.save(OUT+'dawn-'+'wp'[k]+'.png'); o.paste(im.resize((640,400) if not k else (277,400),Image.LANCZOS),(1000,552) if not k else (1000+650-0,552) if 0 else ((1000,552) if not k else (720,700)))
    if 's' in want:
        SK={'late':dict(sky=[(0,'#0f1b4d'),(.38,'#2a2f72'),(.62,'#51488a'),(.82,'#7d5f97'),(1,'#96709c')],gr=('#0d1743','#54498c','#d7b4d0',.62,.92,1.05),st=160,gl=('#d08a9a',.30)),
            'deep':dict(sky=[(0,'#050c2a'),(.45,'#0e1c50'),(.8,'#1c2f6e'),(1,'#2b417f')],gr=('#040a24','#1b2e66','#8ea9e0',.84,.72,1.0),st=1500,gl=('#3a54a8',.30))}
        for j,(n,d) in enumerate(SK.items()):
            for k,(w,h,cl) in enumerate([(1760,1100,[('all',-.05,-.04,1.1,.92,True),(1,.38,.20,.26,.7,False)]),(900,1300,[('all',-.85,.06,2.3,.92,True)])]):
                p=Pad(w,h,8); p.sky(d['sky']); [p.over(CLOUD[i] if isinstance(i,int) else clouds,x*w,y*h,ww*w,a,f) for i,x,y,ww,a,f in cl]; p.grade(*d['gr'])
                p.stars(d['st'] if not k else d['st']//2,h*(.8 if n=='deep' else .4),a=1.,seed=5+j); p.glow(w*.5,h*.86,w*.6,h*.13,*d['gl']); im=p.im(); im.save(OUT+n+'-'+'wp'[k]+'.png')
                o.paste(im.resize((480,300) if not k else (208,300),Image.LANCZOS),(500+j*0+(k*486),552+j*306))
    tot=0
    def sv(im,n,q):
        global tot; im.save(T+n+'.webp',quality=q,method=6); k=os.path.getsize(T+n+'.webp')/1024; tot+=k; print(n,im.size,round(k,1),'KB')
    # the first and last phone day fade out, so the painting melts into the night around it
    for d in ['tue','wed','thu','fri']:
        sv(Image.open(OUT+f'week-{d}-w.png').convert('RGB').resize((1600,491),Image.LANCZOS),f'b-{d}-w',62)
        p=Image.open(OUT+f'week-{d}-p.png').convert('RGB').resize((780,953),Image.LANCZOS)
        if d in('tue','fri'):
            a=np.full((953,780),255.); r=np.linspace(0,1,40); r=r*r*(3-2*r)*255
            if d=='tue': a[:40]=r[:,None]
            else: a[-40:]=r[::-1][:,None]
            p=p.convert('RGBA'); p.putalpha(Image.fromarray(a.astype(np.uint8)))
        sv(p,f'b-{d}-p',58)
    for n in ['late','deep','dawn']:
        sv(Image.open(OUT+n+'-w.png').convert('RGB'),f'b-{n}-w',60); sv(Image.open(OUT+n+'-p.png').convert('RGB'),f'b-{n}-p',56)
    print('total',round(tot),'KB')

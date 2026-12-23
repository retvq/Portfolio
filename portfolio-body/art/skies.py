# paints the six skies: python3 art/skies.py  (PNG masters go to art/out/), then python3 art/export.py (WebP into site/sc/)
from kit import *
O=S+'out/'; os.makedirs(O,exist_ok=True)
def mk(n,W,H,sky,cl,grade=None,post=(),seed=8):
    p=Pad(W,H,seed); p.sky(sky); [p.over(CLOUD[i] if isinstance(i,int) else clouds,x*W,y*H,w*W,a,f) for i,x,y,w,a,f in cl]
    if grade: p.grade(*grade)
    for g in post: g(p)
    p.im().save(O+n+'.png')
SK={
 'day':dict(sky=[(0,'#0a5fa6'),(.4,'#3c90cc'),(.75,'#a3cfec'),(1,'#d6e9f8')],cw=[('all',-.05,-.10,1.1,1,False),(3,.42,.16,.20,.8,False),(4,.08,.66,.22,.6,True)],cp=[('all',-.70,-.02,2.3,1,False),(0,.30,.60,.75,.85,True)]),
 'dawn':dict(sky=[(0,'#7fa9dc'),(.35,'#b7cdea'),(.62,'#f6d9d2'),(.8,'#fdeadd'),(1,'#fdf1e6')],cw=[('all',-.05,-.06,1.1,.95,True),(2,.30,.20,.26,.6,False)],cp=[('all',-.9,.0,2.3,.95,True)],grade=('#4f6896','#c2cce6','#fff5ec',.46,1.03,1.05),post=[lambda p: p.glow(p.W*.62,p.H*.78,p.W*.5,p.H*.16,'#ffc4a0',.35)]),
 'gold':dict(sky=[(0,'#4f8ac2'),(.34,'#93bbdc'),(.60,'#f0dcbb'),(.78,'#ffdf9f'),(1,'#ffe9c0')],cw=[('all',-.05,-.12,1.1,1,True),(1,.38,.22,.24,.7,False)],cp=[('all',-.2,.0,2.3,1,True)],grade=('#46507a','#dcb98f','#fff6dd',.40,1.03,1.1),post=[lambda p: p.glow(p.W*.34,p.H*.77,p.W*.5,p.H*.17,'#ffb45e',.42)]),
 'dusk':dict(sky=[(0,'#2a4389'),(.28,'#6a72b8'),(.5,'#bb8fbd'),(.68,'#f4b1a4'),(.82,'#ffd9ae'),(1,'#ffe2c4')],cw=[('all',-.05,-.10,1.1,1,False),(0,.36,.10,.26,.7,True)],cp=[('all',-.75,.02,2.3,1,False)],grade=('#1c2450','#9a7db0','#ffdcc4',.50,1.0,1.12),post=[lambda p: p.glow(p.W*.5,p.H*.78,p.W*.6,p.H*.15,'#ff9468',.40)]),
 'night':dict(sky=[(0,'#0a1640'),(.5,'#1c3275'),(.8,'#4a5f9e'),(1,'#6d7fb5')],cw=[('all',-.05,-.04,1.1,.92,True),(1,.38,.20,.26,.7,False)],cp=[('all',-.85,.06,2.3,.92,True)],grade=('#060e2e','#27407c','#a9c1f0',.80,.82,1.0),post=[lambda p: p.stars(520,p.H*.66,a=1.),lambda p: p.glow(p.W*.72,p.H*.80,p.W*.42,p.H*.12,'#5c78d0',.45)]),
 'white':dict(sky=[(0,'#4a9ad4'),(.5,'#a9d0ec'),(1,'#eef6fd')],cw=[('all',-.14,.02,1.35,1,True),(0,.52,.10,.30,.9,False),(5,.30,.62,.2,.7,True)],cp=[('all',-.45,.06,2.5,1,True),(1,.2,.62,.7,.8,False)],grade=('#7d98c2','#c0d6ec','#ffffff',.26,1.03,1.0)),
}
if __name__=='__main__':
    o=Image.new('RGB',(6*330,200+440),(30,30,30))
    for i,(n,d) in enumerate(SK.items()):
        d=dict(d); cw,cp=d.pop('cw'),d.pop('cp'); mk(n+'-w',1760,1100,d['sky'],cw,**{k:v for k,v in d.items() if k!='sky'}); mk(n+'-p',900,1300,d['sky'],cp,**{k:v for k,v in d.items() if k!='sky'})
        a=Image.open(O+n+'-w.png'); b=Image.open(O+n+'-p.png'); o.paste(a.resize((320,200),Image.LANCZOS),(i*330,0)); o.paste(b.resize((300,433),Image.LANCZOS),(i*330,206))
    o.save(O+'all.jpg',quality=90)

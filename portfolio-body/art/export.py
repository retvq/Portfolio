from kit import *
O=S+'out/'; T=S+'../site/sc/'; tot=0
def sv(im,n,q): global tot; im.save(T+n+'.webp',quality=q,method=6); k=os.path.getsize(T+n+'.webp')//1024; tot+=k; return k
for n in ['day','white','dawn','gold','dusk','night']: print(n,sv(Image.open(O+n+'-w.png'),n+'-w',62),sv(Image.open(O+n+'-p.png'),n+'-p',60))
def tint(q,sh,md,hi,mix,g=1.):
    c=q[...,:3]; L=(c@np.array([.3,.59,.11],np.float32))[...,None]; a,b,h=hexc(sh),hexc(md),hexc(hi); t=np.where(L<.5,a+(b-a)*(L/.5),b+(h-b)*((L-.5)/.5)); return np.dstack([((c*(1-mix)+t*mix)*g).clip(0,1),q[...,3:]])
TT={'day':None,'gold':('#46507a','#dcb98f','#fff6dd',.45,1.02),'dusk':('#1c2450','#9a7db0','#ffdcc4',.62,1.0),'night':('#060e2e','#27407c','#a9c1f0',.85,.8)}
for i,k in enumerate([0,1,3]):
    q=CLOUD[k]; h=int(round(560*q.shape[0]/q.shape[1])); r=cv2.resize(np.dstack([q[...,:3]*q[...,3:],q[...,3:]]),(560,h),interpolation=cv2.INTER_AREA); al=r[...,3:].clip(1e-3,1); r=np.dstack([(r[...,:3]/al).clip(0,1),r[...,3:].clip(0,1)])
    pad=np.zeros((295,560,4),np.float32); y=max(0,(295-h)//2); rr=r[:295]; pad[y:y+rr.shape[0]]=rr
    print('cloud',i+1,[sv(Image.fromarray(((pad if v is None else tint(pad,*v))*255).round().astype(np.uint8),'RGBA'),'cl%d-%s'%(i+1,n),60) for n,v in TT.items()])
print('total KB',tot)

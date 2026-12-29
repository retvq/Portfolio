// The little man: a small drawn Ritvik with joints, for the bodies p to z. How to use him: LITTLE.md.
//   Units: he is 100 high. x goes the way he looks, y goes down. Angles in degrees: 0 hangs down, + goes forward, 180 is up.
//   Every pose becomes one row of numbers (KEYS). Moving means blending rows; a clip is a row that depends on time.
window.Man=(function(){
  var NS='http://www.w3.org/2000/svg', R=Math.PI/180, quiet=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var THIGH=21, SHIN=21, TORSO=28, UP=14, FORE=13, SOLE=2.6;
  var INK='#0B2E63', INK2='#456394', PAPER='#FDFEFF', SKIN='#CE9A70', SUN='#F2E77E', STEEL='#C5D5E8';
  var KEYS=['lean','head','yaw','u','e','u2','e2','t','k','f','t2','k2','f2','feet','seat','hands','free','hx','hy','up','sm'];
  function sin(a){ return Math.sin(a*R); } function cos(a){ return Math.cos(a*R); }
  function mix(a,b,k){ return a+(b-a)*k; }
  function ease(k){ return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; }
  function soft(k){ return k*k*(3-2*k); }

  // ---------- poses
  // on: what is fixed to his point. feet = the lower foot, seat = his seat, hands = the near hand, or hip:[x,y] = his hip, that far from the point
  var POSE={
    stand:{lean:1,arm:[-4,12],arm2:[8,14],leg:[-3,2],leg2:[6,3]},
    sit:{on:'seat',lean:4,arm:[24,10],arm2:[34,12],leg:[80,76],leg2:[72,66]},
    sitback:{on:'seat',lean:-20,head:-6,arm:[-46,-4],arm2:[-38,-4],leg:[82,64],leg2:[74,76]},
    sitfloor:{on:'seat',lean:-8,arm:[38,30],arm2:[44,30],leg:[138,106,0],leg2:[130,88,0]},
    crouch:{lean:34,head:-16,arm:[30,20],arm2:[42,20],leg:[98,122,0],leg2:[84,126,-16]},
    hang:{on:'hands',lean:3,head:-12,arm:[172,5],arm2:[184,-6],leg:[4,12],leg2:[-6,16]},
    hang1:{on:'hands',lean:8,head:-10,arm:[176,2],arm2:[14,30],leg:[10,20],leg2:[-10,28]},
    hold:{lean:0,head:-8,arm:[156,22],arm2:[196,-20],leg:[14,12],leg2:[-14,8]},
    carry:{lean:4,head:2,arm:[150,30],arm2:[176,12],leg:[10,14],leg2:[-8,14]},
    push:{lean:26,head:-14,arm:[74,18],arm2:[84,14],leg:[34,34],leg2:[-30,10,-24]},
    pull:{lean:-24,head:10,arm:[64,22],arm2:[78,14],leg:[34,12,10],leg2:[2,36]},
    point:{lean:2,arm:[86,4],arm2:[-6,16],leg:[-4,2],leg2:[7,4]},
    pointup:{lean:-4,head:-20,arm:[146,6],arm2:[-6,16],leg:[-4,2],leg2:[7,4]},
    pointdown:{lean:10,head:20,arm:[42,4],arm2:[-10,20],leg:[-4,4],leg2:[8,6]},
    wave:{lean:-2,head:-6,arm:[116,44],arm2:[4,12],leg:[-4,2],leg2:[7,4]},
    lean:{lean:-10,arm:[14,70],arm2:[22,76],leg:[14,2],leg2:[24,30,-30]},
    type:{on:'seat',lean:14,head:16,arm:[30,58],arm2:[36,54],leg:[84,80],leg2:[80,74]},
    sip:{lean:0,head:-6,arm:[38,112],arm2:[2,14],leg:[-3,2],leg2:[6,3]},
    sleep:{on:'seat',lean:20,head:44,arm:[24,34],arm2:[32,34],leg:[80,78],leg2:[74,74]},
    lie:{on:'seat',lean:-86,head:62,arm:[-150,-110],arm2:[-140,-110],leg:[138,106,0],leg2:[98,18]},
    read:{lean:2,head:18,arm:[34,72],arm2:[40,66],leg:[-3,2],leg2:[6,3]},
    cheer:{lean:-6,head:-14,arm:[130,10],arm2:[-130,-10],leg:[8,4],leg2:[-10,4],sm:1},
    shrug:{lean:-2,head:8,arm:[26,84],arm2:[-26,-84],leg:[-3,2],leg2:[6,3]},
    think:{lean:2,head:10,arm:[42,126],arm2:[34,66],leg:[-3,2],leg2:[6,3]},
    peek:{on:'hands',lean:6,head:0,arm:[58,112],arm2:[50,120],leg:[12,24],leg2:[-6,20]},
    climb:{hip:[-9,34],lean:4,head:-18,arm:[158,14],arm2:[96,111],leg:[64,96,-10],leg2:[42,66,-10]},
    paint:{lean:-3,head:-14,arm:[122,14],arm2:[2,16],leg:[8,4],leg2:[-10,3]},
    tiptoe:{lean:10,head:4,arm:[44,70],arm2:[52,66],leg:[12,20,-34],leg2:[-12,12,-34]},
    slide:{on:'seat',lean:-26,head:10,arm:[120,12],arm2:[-60,-10],leg:[78,8],leg2:[70,14]},
    balance:{one:1,lean:-3,head:2,arm:[96,8],arm2:[-94,-8],leg:[56,74,-8],leg2:[1,3]},
    bow:{lean:56,head:12,arm:[12,-100],arm2:[-84,-8],leg:[-14,2],leg2:[-7,4]}
  };
  function row(p){
    if(p.length) return p;
    var on=p.on||(p.hip?'free':'feet'), h=p.hip||[0,0], l=p.leg||[0,0], m=p.leg2||[0,0], a=p.arm||[0,10], b=p.arm2||[0,10], dangle=on==='feet'?0:null;
    // a foot that says nothing is flat on the ground, or hangs from its leg
    function foot(q){ return q[2]!=null?q[2]:dangle===0?0:(q[0]-q[1])-22; }
    return [p.lean||0,p.head||0,p.yaw==null?.82:p.yaw,a[0],a[1],b[0],b[1],l[0],l[1],foot(l),m[0],m[1],foot(m),
      on==='feet'?1:0,on==='seat'?1:0,on==='hands'?1:0,on==='free'?1:0,h[0],h[1],p.up||0,p.sm==null?.5:p.sm];
  }
  function blend(a,b,k){ var o=[], i; for(i=0;i<a.length;i++) o.push(a[i]+(b[i]-a[i])*k); return o; }
  function named(p){ return row(typeof p==='string'?POSE[p]||POSE.stand:p); }
  function but(p,o){ var q={}, k; p=POSE[p]; for(k in p) q[k]=p[k]; for(k in o) q[k]=o[k]; return q; }

  // ---------- the walk. p goes from 0 to 1 for two steps; one round takes STEP units of ground.
  // The foot is planned on the ground and the knee follows from it, so it cannot slip: it lands on the heel, lies flat, rolls off over the toes
  // (the pages count on 66 and 118 when they move him themselves)
  var STEP=66, RUN=118;
  // one smooth curve through points [when, value]: it only stops where the values turn or stay
  function curve(l,p){
    var n=l.length, i=1; if(p<=l[0][0]) return l[0][1]; if(p>=l[n-1][0]) return l[n-1][1]; while(p>l[i][0]) i++;
    function s(j){ return (l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]); }
    function m(j){ if(j<1||j>n-2) return 0; var a=s(j), b=s(j+1); return a*b<=0?0:2*a*b/(a+b); }
    var h=l[i][0]-l[i-1][0], k=(p-l[i-1][0])/h; return hermite(l[i-1][1],l[i][1],m(i-1)*h,m(i)*h,k);
  }
  function hermite(a,b,u,v,k){ var q=k*k, c=q*k; return a*(2*c-3*q+1)+u*(c-2*q+k)+b*(3*q-2*c)+v*(c-q); }
  function two(x,y,a,b){                                          // two bones to a point: [angle of the first, bend]
    var d=Math.max(Math.abs(a-b)+2,Math.min(a+b-.02,Math.hypot(x,y))), c=Math.atan2(x,y)/R; if(c<-90) c+=360;
    return [c,Math.acos((a*a+d*d-b*b)/(2*a*d))/R,180-Math.acos(Math.max(-1,(a*a+b*b-d*d)/(2*a*b)))/R];
  }
  function legTo(x,y){ var q=two(x,y,THIGH,SHIN); return [q[0]+q[1],q[2]]; }
  function armTo(x,y){ var q=two(x,y,UP,FORE); return [q[0]-q[1],q[2]]; }
  function sole(f){ return SOLE*cos(f)+Math.max(3*sin(f),-7.6*sin(f)); }                      // how high the ankle is when the shoe, tilted by f, touches the ground
  function roll(f){ return f>0?3*cos(f)-3-SOLE*sin(f):7.6-7.6*cos(f)-SOLE*sin(f); }           // how far it has moved on since the shoe lay flat
  var WALK={len:STEP,at:14.6,on:.6,hip:43.3,bob:.62,low:.02,lift:3,early:.8,foot:[[0,22],[.09,0],[.32,0],[.46,-17],[.6,-56],[.7,-54],[.88,6],[1,22]]};
  var SPRINT={len:RUN,at:12,on:.32,hip:40.8,bob:2.7,low:.15,lift:17,early:.72,foot:[[0,10],[.06,0],[.13,0],[.23,-24],[.32,-54],[.43,-66],[.63,-46],[.88,0],[1,10]]};
  var SHOVE={len:50,at:7,on:.62,hip:41.2,bob:.8,low:.02,lift:2,early:.8,foot:[[0,8],[.08,0],[.24,0],[.4,-18],[.62,-52],[.72,-46],[.9,2],[1,8]]};
  var SNEAK={len:46,at:14,on:.64,hip:40.6,bob:1.3,low:.04,lift:13,early:1,foot:[[0,-30],[.1,-24],[.4,-26],[.64,-44],[.8,-30],[1,-30]]};
  function pace(q,G){                                             // one foot, q counted from its landing: ankle before the hip, clearance, tilt
    q=(q%1+1)%1; var f=curve(G.foot,q), x=G.at-G.len*q+roll(f); if(q<=G.on) return [x,0,f];
    var k=(q-G.on)/(1-G.on), v=-G.len*(1-G.on), a=G.at-G.len*G.on+roll(curve(G.foot,G.on)), b=G.at+roll(G.foot[0][1]);
    return [hermite(a,b,v*.2,v*.7,k),G.lift*Math.sin(Math.PI*Math.pow(k,G.early)),f];
  }
  function gait(p,G,o){                                           // both legs of a gait into the pose o
    var a=pace(p,G), b=pace(p+.5,G), h=G.hip-G.bob*Math.cos((p-G.low)*4*Math.PI);
    o.leg=legTo(a[0],h-sole(a[2])-a[1]).concat(a[2]); o.leg2=legTo(b[0],h-sole(b[2])-b[1]).concat(b[2]); o.up=Math.min(a[1],b[1]); return o;
  }
  // on two feet both of them touch. The higher one comes down to the line where it is, or lifts its heel, or else the other knee gives
  Object.keys(POSE).forEach(function(n){
    var p=POSE[n]; if(p.on||p.hip||p.one) return; var r=row(p), a=foot(7,'leg'), b=foot(10,'leg2'), d, f;
    function foot(i,k){ var x=THIGH*sin(r[i])+SHIN*sin(r[i]-r[i+1]), y=THIGH*cos(r[i])+SHIN*cos(r[i]-r[i+1]); return {k:k,x:x,y:y,f:r[i+2],low:y+sole(r[i+2])}; }
    if(a.low>b.low){ d=a; a=b; b=d; } d=b.low-a.low; if(d<.02) return;                          // a is the higher one
    if(Math.hypot(a.x,a.y+d)<THIGH+SHIN-.02) p[a.k]=legTo(a.x,a.y+d).concat(a.f);
    else if(a.x<0&&a.f<=0&&d<2.4){ for(f=a.f;sole(f)-sole(a.f)<d&&f>-60;) f-=.25; p[a.k]=[p[a.k][0],p[a.k][1],f]; }
    else p[b.k]=legTo(b.x,b.y-d).concat(b.f);
  });
  // a pose with the shoes where they are and the hip moved by x,y
  function moved(n,x,y,o){
    var p=but(n,o||{}), r=row(POSE[n]), h=Math.max(THIGH*cos(r[7])+SHIN*cos(r[7]-r[8])+sole(r[9]),THIGH*cos(r[10])+SHIN*cos(r[10]-r[11])+sole(r[12]));
    function to(i){ return legTo(THIGH*sin(r[i])+SHIN*sin(r[i]-r[i+1])-x,h-y-sole(r[i+2])).concat(r[i+2]); }
    p.on='feet'; p.hip=[x,0]; p.leg=to(7); p.leg2=to(10); p=row(p); p[16]=1; return p;
  }
  function wave1(p,late){ return Math.cos((p-late)*2*Math.PI); }
  function walking(p,o){                                          // the arms go against the legs, a little late, the forearm later still
    var w=o||{}, q=p+.13, c=wave1(q,.05), d=wave1(q,.13), s=Math.cos((q-.1)*4*Math.PI);
    return row(gait(q,w.gait||WALK,{lean:(w.lean==null?4:w.lean)+s*1.1,head:-s*.9,arm:w.arm||[-23*c+2,18-12*d],arm2:w.arm2||[23*c+2,18+12*d]}));
  }
  function running(p){
    var q=p+.03, c=wave1(q,.03), d=wave1(q,.09), s=Math.cos((q-.12)*4*Math.PI);
    return row(gait(q,SPRINT,{lean:16+s*2,head:-8-s*2.4,arm:[-48*c-4,88-18*d],arm2:[48*c-4,88+18*d]}));
  }

  // ---------- clips. Loops: a function of seconds. One-shots: how long, then [when, pose], ending in the pose he keeps
  function wob(t,s,a){ return Math.sin(t*2*Math.PI/s)*a; }
  // sits and swings: a good push, it dies down, a rest, and he starts again. The legs have different clocks and never agree
  function push(t){ var u=t%9.4, d=function(x){ return .16+.84*Math.exp(-x/2.7); }; return u<8.6?d(u):mix(d(8.6),1,soft((u-8.6)/.8)); }
  function swings(t){                                             // the near leg falls back first and the far one comes forward, the way climbon and sitdown leave them
    var a=push(t), b=push(t+.5); function n(o){ return -wob(t+o,1.62,a); } function g(o){ return wob(t+o,1.81,b); }
    var l=80+n(.1)*3, m=73+g(.04)*3, s=n(0)*24, r=g(0)*24;
    return row(but('sit',{lean:3+wob(t+.5,3.6,1.1)-n(.2)*1.6,head:wob(t+.9,3.6,1)+n(0)*1.2,arm:[24-wob(t+.3,3.6,1.4),10+n(0)*2],arm2:[34-wob(t+.3,3.6,1.2),12],
      leg:[l,l-6-s,s-14+n(-.18)*13],leg2:[m,m-5-r,r-15+g(-.18)*13]}));
  }
  // one hand over the other on a rope at his point; q = one round, both hands. He gains ROPE units a round, and the hand that holds does not slip
  var ROPE=50;
  function grips(q){ q=(q%1+1)%1; return q<.56?[0,-19+ROPE*q]:(q=(q-.56)/.44,[7*Math.sin(Math.PI*q),mix(-19+ROPE*.56,-19,soft(q))]); }
  function rope(q){
    var a=grips(q), b=grips(q+.5), s=Math.sin((q-.12)*4*Math.PI), c=Math.sin((q-.05)*2*Math.PI), h=[-9,34], l=3+c*3, S=[h[0]+TORSO*sin(l),h[1]-TORSO*cos(l)];
    var m=(1+s)/2, f=[-1+c,h[1]+24+7*m], g=[1+c,h[1]+27+7*m];
    return row({hip:h,lean:l,head:-17+c*4,arm:armTo(a[0]-S[0],a[1]-S[1]),arm2:armTo(b[0]-S[0],b[1]-S[1]),leg:legTo(f[0]-h[0]+2,f[1]-h[1]).concat(-16),leg2:legTo(g[0]-h[0]-1,g[1]-h[1]).concat(-16)});
  }
  function climbs(a){                                             // the same for a number that goes like a sine: the near hand up at 1, the far one at -1. Even speed, ROPE units a round here too
    var e=Math.asin(Math.max(-1,Math.min(1,a)))/R/90, h=[-9,34-Math.abs(e)*1.4], l=3+a*3, S=[h[0]+TORSO*sin(l),h[1]-TORSO*cos(l)], m=(1+a)/2;
    return row({hip:h,lean:l,head:-17+a*4,arm:armTo(-S[0],ROPE/8-19-e*ROPE/4-S[1]+ROPE/8),arm2:armTo(1-S[0],ROPE/8-19+e*ROPE/4-S[1]+ROPE/8),leg:legTo(10,24+7*m).concat(-14),leg2:legTo(7,27+7*(1-m)).concat(-14)});
  }
  function onfeet(x,y,o){                                         // stands: the shoes stay where they are, the hip goes where it likes
    o.on='feet'; o.hip=[x,0]; o.leg=legTo(-2.9-x,-sole(0)-y).concat(0); o.leg2=legTo(3.3-x,-sole(0)-y).concat(0); o=row(o); o[16]=1; return o;
  }
  var LOOP={
    idle:function(t){                                             // breathes, and now and then the weight goes over to the other leg
      var w=curve([[0,0],[.3,0],[.42,1],[.72,1],[.86,0],[1,0]],(t%11)/11), b=wob(t,3.7,1);
      return onfeet(w*1.9,-44.44+b*.04+w*.34,{lean:1-w*2.4+b*.5,head:w*2-b*.8,arm:[-4+b*1.5+w*3,12+w*2],arm2:[8+wob(t-.3,3.7,1.5)+w*2,14]});
    },
    swing:swings,
    walk:function(t){ return walking(t*62.7/STEP); },
    run:function(t){ return running(t*200/RUN); },
    climbing:function(t){ return rope(t/1.25); },
    painting:function(t){                                         // up quickly, down slowly, with the whole back
      var q=t%1.7/1.7, a=q<.42?mix(-1,1,ease(q/.42)):mix(1,-1,soft((q-.42)/.58)), b=Math.sin((q-.13)*2*Math.PI);
      return moved('paint',-a*.8,.7-a*.5,{lean:-2-a*4,head:-14-a*5,arm:[121+a*24,16-a*10],arm2:[4-a*9,18+a*5]});
    },
    typing:function(t){ var g=Math.sin(t*1.3)>-.55?1:0; return row(but('type',{arm:[30+wob(t,.31,2.4)*g,58],arm2:[36+wob(t+.1,.27,2.4)*g,54],head:16+wob(t,4,2)})); },
    waving:function(t){ return row(but('wave',{lean:-2+wob(t,1.24,1),arm:[116+wob(t,.62,7),44+wob(t-.07,.62,24)]})); },
    snoring:function(t){ var q=t%4.2/4.2, a=q<.4?soft(q/.4):1-soft((q-.4)/.6); return row(but('sleep',{lean:22-a*5,head:46-a*7,arm:[24+a*2,34],arm2:[32+a*2,34]})); },
    pulling:function(t){                                          // a heave, a held breath, and back for the next one
      var q=t%1.7/1.7, a=curve([[0,-.6],[.3,1],[.4,.92],[.56,.98],[.86,-.7],[1,-.6]],q), b=q>.3&&q<.6?wob(t,.12,.6):0;
      return moved('pull',-1-a*3,1.4+a*1.6,{lean:-21-a*9+b,head:10+a*7,arm:[64-a*4,20+a*13],arm2:[78-a*4,14+a*13]});
    },
    pushing:function(t){ var w=walking(t*46.2/50,{lean:27,arm:[74,18],arm2:[84,14],gait:SHOVE}); w[1]=-15; return w; },
    carrying:function(t){ var q=t*44/STEP, s=Math.sin((q+.02)*4*Math.PI); return walking(q,{lean:3,arm:[150-s*1.5,30+s*3],arm2:[176-s*1.5,12+s*3]}); },
    sneaking:function(t){ var q=t*27/46, s=Math.sin(q*4*Math.PI); return walking(q,{lean:15,arm:[50+s*5,78+s*6],arm2:[60-s*5,72-s*6],gait:SNEAK}); },
    balancing:function(t){ var a=wob(t,1.9,1)*.7+wob(t,1.13,.5), b=wob(t-.16,1.9,1)*.7+wob(t-.16,1.13,.5); return moved('stand',-a*1.4,.5+Math.abs(a)*1.2,{lean:a*7,head:-a*9,arm:[92-b*24,8+b*8],arm2:[-92-b*24,-8+b*8]}); },
    dangling:function(t){ return row(but('hang',{lean:3+wob(t,2.3,6),head:-12+wob(t-.2,2.3,4),leg:[4+wob(t-.18,2.3,13),14+wob(t-.4,2.3,9)],leg2:[-6+wob(t-.3,2.3,13),20+wob(t-.52,2.3,9)]})); },
    trembling:function(t){                                        // it gets heavy: the knees give, he gets it up again, and the shaking grows
      var q=t%2.6/2.6, d=curve([[0,0],[.62,1],[.7,1],[.82,-.15],[.92,0],[1,0]],q), a=wob(t,.13,.5+d), b=wob(t+.05,.11,.4+d*.8);
      return moved('hold',b*.25,.5+d*4.6+a*.25,{lean:1+a*.7+d*4,head:4+a*.8+d*9,arm:[156+a*1.4-d*4,22+a+d*10],arm2:[196-b*1.4+d*4,-20-b-d*10]});
    }
  };

  // One-shots flow through their keys without stopping. A key may say more than a pose: hip:[x,y] from his point, foot:[x,lift,tilt] a shoe that stands there
  // (the knee follows), grip:[x,y] a hand that holds on there (the elbow follows). What stands or holds stays put to the pixel. The arms come a little late, the head a little early
  var CH=['hx','hy','lean','head','yaw','sm','u','e','u2','e2','t','k','f','t2','k2','f2','x','l','a','w','x2','l2','a2','w2','gx','gy','g','gx2','gy2','g2','feet','seat','hands'];
  function rig(p){
    if(typeof p==='string') p=POSE[p]; var r=row(p), v={}, c={}, S, A, B, L, M; KEYS.forEach(function(k,i){ v[k]=r[i]; }); CH.forEach(function(k){ c[k]=v[k]==null?null:v[k]; });
    function limb(U,E,a,b){ return [a*sin(U)+b*sin(U+E),a*cos(U)+b*cos(U+E)]; }
    S=[TORSO*sin(v.lean),-TORSO*cos(v.lean)]; A=limb(v.u,v.e,UP,FORE); B=limb(v.u2,v.e2,UP,FORE); L=limb(v.t,-v.k,THIGH,SHIN); M=limb(v.t2,-v.k2,THIGH,SHIN);
    var low=Math.max(L[1]+sole(v.f),M[1]+sole(v.f2)), h=p.hip||[v.hands?-S[0]-A[0]:0,v.hands?-S[1]-A[1]:v.seat?-4.8:-low-v.up], st=v.feet&&!p.hip&&!v.up;
    c.hx=h[0]; c.hy=h[1]; if(p.hip){ c.feet=p.foot||p.foot2?1:0; c.hands=p.grip&&!c.feet?1:0; c.seat=0; } c.w=c.w2=c.g=c.g2=0; c.x=c.l=c.a=c.x2=c.l2=c.a2=c.gx=c.gy=c.gx2=c.gy2=null;
    var F=p.foot||(st?[L[0],-h[1]-L[1]-sole(v.f),v.f]:null), G=p.foot2||(st?[M[0],-h[1]-M[1]-sole(v.f2),v.f2]:null), q;
    if(F){ c.x=F[0]; c.l=F[1]; c.a=c.f=F[2]; c.w=1; q=legTo(F[0]-h[0],-F[1]-sole(F[2])-h[1]); c.t=q[0]; c.k=q[1]; }
    if(G){ c.x2=G[0]; c.l2=G[1]; c.a2=c.f2=G[2]; c.w2=1; q=legTo(G[0]-h[0],-G[1]-sole(G[2])-h[1]); c.t2=q[0]; c.k2=q[1]; }
    F=p.grip||(v.hands?[0,0]:null); G=p.grip2||(v.hands?[h[0]+S[0]+B[0],h[1]+S[1]+B[1]]:null);
    if(F){ c.gx=F[0]; c.gy=F[1]; c.g=1; if(!p.arm){ q=armTo(F[0]-h[0]-S[0],F[1]-h[1]-S[1]); c.u=q[0]; c.e=q[1]; } }
    if(G){ c.gx2=G[0]; c.gy2=G[1]; c.g2=1; if(!p.arm2){ q=armTo(G[0]-h[0]-S[0],G[1]-h[1]-S[1]); c.u2=q[0]; c.e2=q[1]; } }
    return c;
  }
  function flow(ms,keys){
    var K=keys.map(function(k){ return [k[0],rig(k[1])]; }), n=Math.ceil(ms/14), out=[ms], line={}, i;
    CH.forEach(function(c){ var l=[]; K.forEach(function(k){ if(k[1][c]!=null) l.push([k[0],k[1][c]]); }); line[c]=l.length?l:[[0,0],[1,0]]; if(line[c].length<2) line[c]=[line[c][0],[2,line[c][0][1]]]; });
    function frame(t){
      var late=170/ms*t*(1-t), v=function(c,o){ return curve(line[c],Math.max(0,Math.min(1,t+(o||0)*late))); }, p={}, S, q, r;
      function to(a,b,w){ return a+(b-a)*w; }
      p.hip=[v('hx'),v('hy')]; p.lean=v('lean'); p.head=v('head',.8); p.yaw=v('yaw',.8); p.sm=v('sm');
      p.arm=[v('u',-1),v('e',-1.7)]; p.arm2=[v('u2',-1.25),v('e2',-2)]; p.leg=[v('t'),v('k',-.3),v('f',-.6)]; p.leg2=[v('t2'),v('k2',-.3),v('f2',-.6)];
      S=[p.hip[0]+TORSO*sin(p.lean),p.hip[1]-TORSO*cos(p.lean)];
      if(r=v('w')){ q=legTo(v('x')-p.hip[0],-v('l')-sole(v('a'))-p.hip[1]).concat(v('a')); p.leg=p.leg.map(function(a,i){ return to(a,q[i],r); }); }
      if(r=v('w2')){ q=legTo(v('x2')-p.hip[0],-v('l2')-sole(v('a2'))-p.hip[1]).concat(v('a2')); p.leg2=p.leg2.map(function(a,i){ return to(a,q[i],r); }); }
      if(r=v('g')){ q=armTo(v('gx')-S[0],v('gy')-S[1]); p.arm=p.arm.map(function(a,i){ return to(a,q[i],r); }); }
      if(r=v('g2')){ q=armTo(v('gx2')-S[0],v('gy2')-S[1]); p.arm2=p.arm2.map(function(a,i){ return to(a,q[i],r); }); }
      // said the way the poses say it (feet, seat or hands on the point), so that it blends into a pose without a dip
      q=row(p); q[13]=v('feet'); q[14]=v('seat'); q[15]=v('hands');
      var low=Math.max(THIGH*cos(q[7])+SHIN*cos(q[7]-q[8])+sole(q[9]),THIGH*cos(q[10])+SHIN*cos(q[10]-q[11])+sole(q[12]));
      q[17]+=q[15]*(TORSO*sin(q[0])+UP*sin(q[3])+FORE*sin(q[3]+q[4])); q[18]+=q[13]*low+q[14]*4.8+q[15]*(UP*cos(q[3])+FORE*cos(q[3]+q[4])-TORSO*cos(q[0]));
      return q;
    }
    out.push([0,frame(0)]);
    for(i=1;i<n;i++) out.push([i/n,frame(i/n)]);
    out.push([1,keys[keys.length-1][1]]); return out;
  }
  var ONCE={}, A1=-2.9, A2=3.3;                                    // where the near and the far shoe are when he stands
  function clip(name,ms,keys){ var made; Object.defineProperty(ONCE,name,{enumerable:true,get:function(){ return made||(made=flow(ms,keys)); }}); }
  // hangs, swings for momentum, pulls, gets the elbow over, pushes up, a foot on the line, a short balance, sits
  clip('climbon',2400,[[0,'hang'],
    [.07,{hip:[-7,54],lean:8,head:-16,grip:[0,0],grip2:[-3.2,0],leg:[-15,28],leg2:[-24,38]}],
    [.17,{hip:[5,53.2],lean:-9,head:-6,grip:[0,0],grip2:[-3.2,0],leg:[44,24],leg2:[31,34]}],
    [.25,{hip:[-5,50],lean:5,head:-16,grip:[0,0],grip2:[-3.2,0],leg:[8,44],leg2:[-10,54]}],
    [.36,{hip:[-10,35],lean:11,head:-14,grip:[0,0],grip2:[-3.2,0],leg:[50,84],leg2:[32,74]}],
    [.45,{hip:[-14,23],lean:19,head:-10,grip:[0,0],grip2:[-3.2,0],leg:[34,66],leg2:[6,60]}],
    [.53,{hip:[-15,18.5],lean:27,head:-14,grip:[0,0],grip2:[-3.2,0],leg:[10,40],leg2:[-14,52]}],
    [.63,{hip:[-8,0],lean:32,head:-20,grip:[0,0],grip2:[-3.2,0],leg:[2,18],leg2:[-14,30]}],
    [.71,{hip:[-9,-4],lean:39,head:-24,grip:[0,0],grip2:[-3.2,0],leg:[112,132,-12],leg2:[-14,34]}],
    [.79,{hip:[-5,-15],lean:16,head:-4,foot:[8,0,0],arm:[74,22],arm2:[-52,-14],leg2:[-6,18]}],
    [.85,{hip:[-3,-12],lean:-2,head:4,foot:[8,0,0],arm:[104,8],arm2:[-84,-8],leg2:[40,44]}],
    [.92,{hip:[0,-4.8],lean:-13,head:8,arm:[-16,-2],arm2:[-6,6],leg:[98,52],leg2:[68,82]}],
    [1,'sit']]);
  clip('sitdown',900,[[0,'stand'],
    [.12,{hip:[1,-44.3],lean:-3,head:20,foot:[A1,0,0],foot2:[A2,0,0],arm:[4,14],arm2:[14,16]}],
    [.44,{hip:[-9,-22],lean:37,head:-8,foot:[A1,0,0],foot2:[A2,0,0],arm:[-34,14],arm2:[-22,14]}],
    [.62,{hip:[-3,-5.4],lean:20,head:-8,arm:[-34,2],arm2:[-20,4],leg:[112,112,0],leg2:[102,108,0]}],
    [.8,{hip:[0,-4.8],lean:-9,head:6,arm:[2,12],arm2:[12,14],leg:[92,46],leg2:[74,84]}],[1,'sit']]);
  clip('standup',900,[[0,'sit'],
    [.16,{hip:[0,-4.8],lean:-11,head:6,arm:[8,14],arm2:[18,14],leg:[90,48],leg2:[82,52]}],
    [.36,{hip:[-5,-6],lean:26,head:-14,arm:[-34,4],arm2:[-22,6],leg:[124,132,0],leg2:[116,128,0]}],
    [.5,{hip:[-11,-15],lean:44,head:-22,arm:[-26,12],arm2:[-14,12],foot:[A1,0,0],foot2:[A2,0,0]}],
    [.8,{hip:[1,-44.2],lean:-3,head:4,arm:[14,18],arm2:[24,18],foot:[A1,0,0],foot2:[A2,0,0]}],[1,'stand']]);
  clip('jump',860,[[0,'stand'],
    [.26,{hip:[-7,-26],lean:36,head:-14,arm:[-66,8],arm2:[-56,8],foot:[A1,0,0],foot2:[A2,0,0]}],
    [.37,{hip:[1,-47],lean:6,head:-12,arm:[70,20],arm2:[82,20],foot:[A1,0,-38],foot2:[A2,0,-38]}],
    [.53,{hip:[2,-76],lean:3,head:-6,arm:[150,8],arm2:[162,8],leg:[44,72,-24],leg2:[14,58,-34]}],
    [.71,{hip:[0,-46],lean:4,head:10,arm:[112,16],arm2:[122,16],foot:[A1,0,-20],foot2:[A2,0,-20]}],
    [.83,{hip:[-6,-27],lean:32,head:-6,arm:[36,18],arm2:[48,18],foot:[A1,0,0],foot2:[A2,0,0]}],
    [.95,{hip:[.6,-44.3],lean:-1,head:3,arm:[-14,10],arm2:[-4,12],foot:[A1,0,0],foot2:[A2,0,0]}],[1,'stand']]);
  clip('land',700,[[0,{lean:4,head:10,arm:[112,14],arm2:[124,14],foot:[A1,0,-24],foot2:[A2,0,-24],hip:[0,-46]}],
    [.26,{hip:[-8,-20],lean:42,head:-20,arm:[30,16],arm2:[42,16],foot:[A1,0,0],foot2:[A2,0,0]}],
    [.4,{hip:[-8,-21],lean:40,head:-24,arm:[8,20],arm2:[20,20],foot:[A1,0,0],foot2:[A2,0,0]}],
    [.8,{hip:[.8,-44.3],lean:-3,head:4,arm:[-10,10],arm2:[2,12],foot:[A1,0,0],foot2:[A2,0,0]}],[1,'stand']]);
  clip('hop',500,[[0,'stand'],
    [.24,{hip:[-3,-35],lean:15,head:-6,arm:[-26,12],arm2:[-18,12],foot:[A1,0,0],foot2:[A2,0,0]}],
    [.36,{hip:[.5,-46.6],lean:5,head:-6,arm:[14,16],arm2:[24,16],foot:[A1,0,-32],foot2:[A2,0,-32]}],
    [.53,{hip:[0,-58],lean:3,head:-4,arm:[50,20],arm2:[60,20],foot:[A1,12,-34],foot2:[A2,9.5,-30]}],
    [.7,{hip:[0,-43],lean:5,head:4,arm:[26,18],arm2:[36,18],foot:[A1,0,-6],foot2:[A2,0,-6]}],
    [.82,{hip:[-3,-37],lean:13,head:-4,arm:[2,14],arm2:[12,14],foot:[A1,0,0],foot2:[A2,0,0]}],[1,'stand']]);
  clip('nod',700,[[0,'stand'],[.12,but('stand',{head:-5,lean:0})],[.32,but('stand',{head:21,lean:3})],[.5,but('stand',{head:2,lean:1})],[.68,but('stand',{head:15,lean:2})],[1,'stand']]);
  clip('kick',760,[[0,'stand'],
    [.24,{hip:[3,-43],lean:15,head:-4,arm:[44,22],arm2:[-40,12],leg:[-38,74,-34],foot2:[A2,0,0]}],
    [.33,{hip:[3.4,-42.6],lean:16,head:-2,arm:[48,24],arm2:[-44,12],leg:[-42,80,-34],foot2:[A2,0,0]}],
    [.385,{hip:[4,-43.4],lean:0,head:8,arm:[4,20],arm2:[4,16],leg:[14,58,-14],foot2:[A2,0,0]}],
    [.44,{hip:[4,-43.6],lean:-13,head:14,arm:[-40,14],arm2:[52,18],leg:[62,3,16],foot2:[A2,0,0]}],
    [.55,{hip:[3.6,-43.8],lean:-16,head:16,arm:[-44,12],arm2:[58,20],leg:[74,8,20],foot2:[A2,0,0]}],
    [.82,{hip:[1,-44],lean:3,head:4,arm:[2,16],arm2:[4,16],foot:[A1+3,.6,6],foot2:[A2,0,0]}],[1,'stand']]);
  clip('dust',1250,[[0,'read'],[.1,{lean:4,head:17,arm:[42,60],arm2:[34,74]}],
    [.2,{lean:6,head:18,arm:[56,40],arm2:[20,96]}],[.3,{lean:3,head:17,arm:[22,94],arm2:[56,44]}],[.41,{lean:6,head:18,arm:[56,40],arm2:[20,96]}],[.52,{lean:3,head:16,arm:[24,90],arm2:[54,46]}],
    [.62,{lean:4,head:12,arm:[40,66],arm2:[40,66]}],[.72,{lean:-3,head:-6,arm:[34,60],arm2:[-6,34],sm:1}],[1,'stand']]);
  clip('stretch',2000,[[0,'stand'],[.12,{hip:[-1,-42.6],lean:8,head:12,arm:[6,24],arm2:[16,24],foot:[A1,0,0],foot2:[A2,0,0]}],
    [.4,{hip:[1,-47],lean:-9,head:-22,arm:[164,10],arm2:[184,-6],foot:[A1,0,-26],foot2:[A2,0,-26]}],
    [.58,{hip:[1.6,-47.6],lean:-13,head:-27,arm:[172,3],arm2:[192,-4],foot:[A1,0,-31],foot2:[A2,0,-31]}],
    [.7,{hip:[1,-45.4],lean:-6,head:-12,arm:[128,16],arm2:[212,-16],foot:[A1,0,-8],foot2:[A2,0,-8]}],
    [.84,{hip:[-1.4,-42.4],lean:9,head:12,arm:[14,26],arm2:[24,22],foot:[A1,0,0],foot2:[A2,0,0]}],[1,'stand']]);
  // looks back over his shoulder: the eyes go first, the body gives a little
  clip('turnlook',1700,[[0,'stand'],[.14,{hip:[.4,-44.3],lean:0,head:-3,yaw:-.2,foot:[A1,0,0],foot2:[A2,0,0],arm:[-3,12],arm2:[9,14]}],
    [.3,{hip:[-1.6,-43.8],lean:-6,head:-2,yaw:-1,foot:[A1,0,0],foot2:[A2,0,0],arm:[-14,18],arm2:[20,18]}],[.66,{hip:[-1.8,-43.7],lean:-6.5,head:0,yaw:-1,foot:[A1,0,0],foot2:[A2,0,0],arm:[-15,18],arm2:[20,18]}],
    [.86,{hip:[.6,-44.3],lean:2.5,head:3,yaw:.9,foot:[A1,0,0],foot2:[A2,0,0],arm:[2,12],arm2:[6,13]}],[1,'stand']]);
  // the back of his hand over his forehead, and shakes it off
  clip('wipe',1500,[[0,'stand'],[.24,{hip:[-.6,-43.8],lean:-4,head:2,foot:[A1,0,0],foot2:[A2,0,0],arm:[104,92],arm2:[4,14]}],
    [.5,{hip:[-1,-43.6],lean:-6,head:-6,foot:[A1,0,0],foot2:[A2,0,0],arm:[128,100],arm2:[2,14]}],[.64,{hip:[.6,-43.4],lean:6,head:12,foot:[A1,0,0],foot2:[A2,0,0],arm:[44,6],arm2:[10,16]}],
    [.74,{hip:[.4,-43.6],lean:5,head:10,foot:[A1,0,0],foot2:[A2,0,0],arm:[20,30],arm2:[9,14]}],[1,'stand']]);
  // down to a point on the ground in front of him, 17 units from his feet, and up again
  function stoop(name,ms,a,b){ clip(name,ms,[[0,'stand'],[.12,{hip:[.6,-44.2],lean:3,head:18,foot:[A1,0,0],foot2:[A2,0,0],arm:[6,14],arm2:[8,14]}],
    [a,{hip:[-9,-18],lean:62,head:-16,foot:[A1,0,0],foot2:[A2,0,0],grip:[17,-4],arm2:[-18,16]}],[b,{hip:[-9,-17.6],lean:62,head:-12,foot:[A1,0,0],foot2:[A2,0,0],grip:[17,-4],arm2:[-22,16]}],
    [.88,{hip:[.9,-44.3],lean:-3,head:4,foot:[A1,0,0],foot2:[A2,0,0],arm:[8,22],arm2:[2,12]}],[1,'stand']]); }
  stoop('pickup',1300,.4,.5); stoop('putdown',1500,.5,.62);
  clip('bow',1700,[[0,'stand'],[.12,{hip:[.6,-44.3],lean:-4,head:-4,foot:[A1,0,0],foot2:[A2,0,0],arm:[8,-30],arm2:[-6,10]}],[.4,{hip:[-7,-43],lean:58,head:14,foot:[A1,0,0],foot2:[A2,0,0],arm:[12,-100],arm2:[-80,-8]}],
    [.6,{hip:[-7,-43],lean:60,head:16,foot:[A1,0,0],foot2:[A2,0,0],arm:[13,-101],arm2:[-88,-8]}],[.88,{hip:[.6,-44.3],lean:-3,head:-3,foot:[A1,0,0],foot2:[A2,0,0],arm:[4,20],arm2:[4,14]}],[1,'stand']]);
  function at(c,k){
    var l=c.length; k=Math.max(0,Math.min(1,k));
    for(var i=2;i<l;i++) if(k<=c[i][0]) return blend(named(c[i-1][1]),named(c[i][1]),soft((k-c[i-1][0])/(c[i][0]-c[i-1][0])));
    return named(c[l-1][1]);
  }

  // ---------- the drawing: far arm, far leg, near leg, body, card, head, near arm
  function el(n,a,p){ var e=document.createElementNS(NS,n); for(var k in a) e.setAttribute(k,a[k]); if(p) p.appendChild(e); return e; }
  var f1=function(n){ return n.toFixed(1); };
  var W=2.1;                                                     // one line for everything: 1.35px when he is 64 tall
  function ink(p,fill,d,w){ return el('path',{d:d||'M0 0',fill:fill||'none',stroke:INK,'stroke-width':w||W,'stroke-linecap':'round','stroke-linejoin':'round'},p); }
  // a limb: two bones that get thinner, r = half as wide as it is at its three joints, cut straight at the end
  function limb(a,b,c,r){
    function bone(p,q,m,n,cut){
      var x=q[0]-p[0], y=q[1]-p[1], l=Math.hypot(x,y)||1, u=-y/l, v=x/l, e=f1(q[0]-u*n)+' '+f1(q[1]-v*n);
      return 'M'+f1(p[0]+u*m)+' '+f1(p[1]+v*m)+'L'+f1(q[0]+u*n)+' '+f1(q[1]+v*n)+(cut?'L':'A'+n+' '+n+' 0 0 0 ')+e+'L'+f1(p[0]-u*m)+' '+f1(p[1]-v*m)+'A'+m+' '+m+' 0 0 0 '+f1(p[0]+u*m)+' '+f1(p[1]+v*m)+'Z';
    }
    return bone(a,b,r[0],r[1])+bone(b,c,r[1],r[2],1);
  }
  function sleeve(p){ var a=ink(p,INK,'',W*2), b=el('path',{fill:PAPER},p); return function(d){ a.setAttribute('d',d); b.setAttribute('d',d); }; }
  function hand(p){ return ink(p,SKIN,'M-2.4 -2.2C-3.3 .6 -2.4 3.5 .1 3.4C1.7 3.3 2.3 2.3 2.4 1.3C4.1 1.3 4.2 -1 2.5 -2Z'); }
  function shoe(p){ return ink(p,PAPER,'M-3.3 -3.2C-3.9 -1 -3.9 .4 -3.6 1.7H7.4C8.8 1.7 8.7 -.9 7 -1.5C5.2 -2 3.7 -2.6 2.7 -3.9Z'); }

  // the head is drawn from the front and looking right. Turning mixes the two, and left is right in a mirror
  var FACE=[[0,-9.4,5.2,-9.4,8.7,-5.6,8.7,-.6,8.7,5,5.2,9.5,0,9.5,-5.2,9.5,-8.7,5,-8.7,-.6,-8.7,-5.6,-5.2,-9.4,0,-9.4],
            [.6,-9.4,5.6,-9.4,8.3,-5.8,8.3,-1.4,8.4,4.4,7.8,9.5,3,9.5,-2.6,9.5,-8.4,5.8,-8.8,-.6,-8.8,-5.6,-5,-9.4,.6,-9.4]];
  // hair: over the top from left to right, then back along the forehead
  var TOP=[[-8.4,1.8,-9.4,1.8,-10.2,.4,-10.2,-1,-10.4,-2,-12.2,-4,-12,-7.4,-11,-7.4,-10,-8.2,-9.4,-13,-4.6,-15.4,-4,-14.2,-2.6,-13.8,2,-16.4,6.6,-14,6.8,-12.8,7.6,-12,11.6,-10.6,11.6,-5.6,10.6,-4,8.6,1.6],
           [-5.6,5.4,-7.4,7.2,-9.9,6.2,-9.6,4.2,-10.2,2,-12.6,-1.4,-12.4,-5.8,-11.4,-6,-10.4,-7,-10.4,-12.4,-5.4,-15.2,-4.8,-14,-3.4,-13.4,.6,-16.4,5.4,-14.6,5.6,-13.4,6.4,-12.8,10.6,-13,12,-8.6,10.6,-8.6,9.2,-6]];
  var FRINGE=[[8.6,1.6,8,-2,6.4,-4.6,4.4,-6.8,2.4,-7,-1,-2.6,-4.8,-3,-5.6,-5.4,-7.4,-3.6,-8,-1,-8.4,1.8],
              [9.2,-6,7.6,-6.6,6,-3.4,4.8,-6.4,1.6,-6.2,.2,-3.6,-.8,.6,-2.6,-2.6,-5,-2.6,-7,-.6,-5.6,5.4]];
  function turned(s,y){
    var F=s[0], Q=s[1], n=F.length, k=Math.abs(y), o=[], i, j;
    for(i=0;i<n;i+=2){ j=y<0?n-2-i:i; o.push(mix(F[i],y<0?-Q[j]:Q[j],k),mix(F[i+1],Q[j+1],k)); }
    return o;
  }
  function draw(svg){
    var g=el('g',{},svg), D={g:g};
    D.arm2=sleeve(g); D.hand2=hand(g);
    D.leg2=el('path',{fill:INK2},g); D.shoe2=shoe(g);
    D.hips=el('circle',{r:4.9,fill:INK},g);
    D.leg=el('path',{fill:INK},g); D.shoe=shoe(g);
    D.neck=ink(g,SKIN);
    D.body=ink(g,PAPER,'M-3 -27.6C-6.4 -27 -6.8 -23 -6.9 -18C-7 -12 -7.3 -6 -7.1 .8Q-7 2.5 -5.4 2.5H5.2Q6.9 2.5 7 .8C7.4 -6 7.2 -14 6.4 -20C6 -24.4 5.2 -27 2.6 -27.6Z');
    D.band=ink(g);
    D.card=el('g',{},g); ink(D.card,0,'M0 0V5'); el('rect',{x:-3.5,y:4.6,width:7,height:8.6,rx:1.5,fill:SUN,stroke:INK,'stroke-width':W},D.card);
    D.hood=ink(g,PAPER,'M5.6 -2.4C5 -5.4 1 -5.8 -1.6 -7C-5.4 -9.8 -10.4 -8.2 -9.8 -3.8C-9.4 -.8 -5.6 .6 -1.6 .3C2.2 .1 5.8 -.2 5.6 -2.4Z');
    var h=D.head=el('g',{},g);
    D.face=ink(h,SKIN); D.hair=el('path',{fill:INK,stroke:INK,'stroke-width':.9,'stroke-linejoin':'round'},h);
    D.ear=ink(h,SKIN); D.ear2=ink(h,SKIN);
    D.e1=ink(h); D.e2=ink(h);
    D.bridge=el('path',{fill:SKIN},h); D.nose=ink(h); D.mouth=ink(h,INK,'',1.8);
    D.lap=el('g',{style:'display:none'},g); ink(D.lap,STEEL,'M20 .8L25.6 -12.4L29 -11.4L23.6 .8Z'); ink(D.lap,0,'M.6 .8H21',2.7);
    D.prop=el('g',{},g);
    D.near=el('g',{},g); D.arm=sleeve(D.near); D.hand=hand(g); D.raised=D.up2=false;
    return D;
  }
  var L0='stroke="'+INK+'" stroke-width="'+W+'" stroke-linecap="round" stroke-linejoin="round"', HALO='stroke="'+PAPER+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"', FP=' fill="'+PAPER+'" ', F0=' fill="none" ';
  var PROP={
    tea:'<path d="M6.6 -3.2C10.6 -3.6 10.4 1.4 6 1"'+F0+L0+'/><path d="M-1.2 -5H7.4L6.6 2Q6.4 3.8 4.6 3.8H1.6Q-.2 3.8 -.4 2Z"'+FP+L0+'/>',
    roller:'<path d="M0 3V-12.4H4.4V-17"'+F0+HALO+'/><path d="M0 3V-12.4H4.4V-17"'+F0+L0+'/><rect x="-5.8" y="-22.4" width="16.4" height="6.4" rx="2.4" fill="#A9CBEA" '+L0+'/>',
    bag:'<path d="M-1.6 3.4C-1.6 -1.6 6.6 -1.6 6.6 3.4"'+F0+L0+'/><path d="M-5 3H10V12.4Q10 14.4 8 14.4H-3Q-5 14.4 -5 12.4Z" fill="'+STEEL+'" '+L0+'/>',
    paper:'<path d="M-1 -10.4L9.4 -12L11.2 1.6L.8 3.2Z"'+FP+L0+'/><path d="M2.6 -6.4L7.2 -7.1M3.2 -2.6L6.4 -3.1"'+F0+L0.replace(/width="[^"]*"/,'width="1.4"')+'/>',
    pen:'<path d="M-3 4.4L6.4 -6.8"'+F0+HALO+'/><path d="M-3 4.4L6.4 -6.8"'+F0+L0.replace(/width="[^"]*"/,'width="3"')+'/><path d="M6.8 -7.3L8 -8.8" stroke="'+SUN+'" stroke-width="2" stroke-linecap="round"/>',
    phone:'<rect x="-1.8" y="-8.4" width="6" height="10.6" rx="1.6" fill="'+INK+'"/>',
    laptop:'<path d="M-8 -9.6Q-8 -11 -6.6 -11H8Q9.4 -11 9.4 -9.6V-.2Q9.4 1.2 8 1.2H-6.6Q-8 1.2 -8 -.2Z" fill="'+STEEL+'" '+L0+'/>'
  };

  // ---------- the ground under a step. The walk says how the legs swing; here the foot that is down stays on its spot, whatever they say
  function sole(F){ return SOLE*cos(F)+Math.max(3*sin(F),-7.6*sin(F)); }                       // from the ankle down to the ground
  function roll(F){ return SOLE*sin(F)+(F<0?7.6*cos(F)-7.6:3-3*cos(F)); }                      // and how far the ankle is from its flat place, over heel or toe
  function soil(kind){                                         // half: the ground of one step, mid: where the legs pass each other
    var L=kind==='run'?RUN:STEP; return {half:L/2,mid:kind==='run'?0:L/4,p:function(g){ return g/L; }};
  }
  var EDGE={};
  function paced(p,a){                                          // a: how big the steps are, 1 is a full one
    a=a||1; p=(p%1+1)%1;
    function base(p){ return a===1?walking(p):blend(STAND,walking(p),a); }
    function leg(r,i){ var F=r[i+2]; return {i:i,F:F,x:THIGH*sin(r[i])+SHIN*sin(r[i]-r[i+1]),y:THIGH*cos(r[i])+SHIN*cos(r[i]-r[i+1]),s:sole(F),r:roll(F)}; }
    function low(r){ var m=leg(r,7), n=leg(r,10); return Math.max(m.y+m.s,n.y+n.s); }
    var id=a.toFixed(3), E=EDGE[id], r=base(p), H=low(r);
    if(!E){ var b=base(.25), m=leg(b,7), c=m.x+m.r, u=base(0), o=leg(u,7), v=base(.5), q5=leg(v,7); E=EDGE[id]={c:c,x0:c+STEP*a/4-o.r-o.x,y0:low(u)-o.s-o.y,x5:c-STEP*a/4-q5.r-q5.x,y5:low(v)-q5.s-q5.y}; }
    var near=leg(r,7), far=leg(r,10), down=p<.5?near:far, up=p<.5?far:near, q=p%.5, k=soft(q*2);
    down.x=E.c+(.25-q)*STEP*a-down.r; H=Math.min(H,Math.sqrt(Math.max(1,1756-down.x*down.x))+down.s); down.y=H-down.s;
    up.x+=mix(E.x5,E.x0,k); up.y=Math.min(up.y+mix(E.y5,E.y0,k),H-up.s-1.4*Math.sin(q*2*Math.PI));
    [down,up].forEach(function(l){ var d=Math.min(41.92,Math.hypot(l.x,l.y)), K=2*Math.acos(d/42)/R; r[l.i]=Math.atan2(l.x,l.y)/R+K/2; r[l.i+1]=K; });
    return r;
  }
  var STAND=row(but('stand',{leg:[1,3],leg2:[1,3]}));             // both legs under him: what a small step is a small step from
  // how far two rows are apart, at the joint that moves most: the time to get from one to the other
  function bones(r){
    var S=[TORSO*sin(r[0]),-TORSO*cos(r[0])], o=[S], low=-1e9;
    [[r[3],r[4]],[r[5],r[6]]].forEach(function(a){ o.push([S[0]+UP*sin(a[0])+FORE*sin(a[0]+a[1]),S[1]+UP*cos(a[0])+FORE*cos(a[0]+a[1])]); });
    [[r[7],r[8],r[9]],[r[10],r[11],r[12]]].forEach(function(a){ var y=THIGH*cos(a[0])+SHIN*cos(a[0]-a[1])+SOLE*cos(a[2]); low=Math.max(low,y+3*sin(a[2]),y-7.6*sin(a[2])); o.push([THIGH*sin(a[0])+SHIN*sin(a[0]-a[1]),y]); });
    var hx=r[16]*r[17]-r[15]*o[1][0], hy=-r[13]*low-r[14]*4.8-r[15]*o[1][1]+r[16]*r[18]-r[19]; o.push([0,0],[S[0]*1.45,S[1]*1.5]);
    return o.map(function(p){ return [p[0]+hx,p[1]+hy]; });
  }
  function need(a,b){ var p=bones(a), q=bones(b), d=0, i; for(i=0;i<p.length;i++) d=Math.max(d,Math.hypot(p[i][0]-q[i][0],p[i][1]-q[i][1])); return d<2?60:90+d*6; }

  // ---------- one clock for all of them. It sleeps when nobody is in sight or nobody moves
  var men=[], raf=0, odd=0;
  function wake(){ if(!raf) raf=requestAnimationFrame(tick); }
  function tick(n){
    raf=0; odd++; var more=false;
    men.slice().forEach(function(m){ if(m._tick(n,odd)) more=true; });
    if(more) wake();
  }

  function mount(host,o){
    o=o||{};
    var size=o.size||72, svg=el('svg',{viewBox:'-100 -120 200 200',width:size*2,height:size*2,'class':'man','aria-hidden':'true',focusable:'false'},host), D=draw(svg);
    var X=o.x||0, Y=o.y||0, dir=o.dir===-1?-1:1, turn=dir, now, name=o.pose||'stand';
    var from=null, t0=0, T=0, goal=null, done=null, cur=null, move=null, life=o.alive!==false&&!quiet, seen=true, dead=false;
    var gaze=null, prop=null, glide=null, gx=0, gy=0, last=0, blink=1e9, glance=1e9, yawTo=0, joints={}, sw=0, swv=0, hl=0, hlv=0, px=X, py=null, pvx=0, dirty=true, stale=true, settle=false;
    var way=dir, ext=null, gone=0, amp=1, w=0, aim=null, grip={near:{k:0,ox:0,oy:0},far:{k:0,ox:0,oy:0}}, holds=false;
    var io=window.IntersectionObserver?new IntersectionObserver(function(l){ seen=l[l.length-1].isIntersecting; if(seen){ last=0; dirty=true; wake(); } },{rootMargin:'60px'}):null;

    // most of him is the same from one frame to the next: what has not changed is not written again
    [].forEach.call(svg.querySelectorAll('*'),function(e){ var was={}, set=e.setAttribute; e.setAttribute=function(k,b){ b=''+b; if(was[k]!==b){ was[k]=b; set.call(e,k,b); } }; });
    function touched(){ dirty=stale=true; wake(); }
    function answer(b){ if(done){ var d=done; done=null; d(b); } }
    // an order ends the one before it; the promise of that one says false
    function begin(ms){ answer(false); move=null; aim=null; from=now.slice(); t0=0; T=quiet?0:ms; touched(); }
    function promise(){ return cur=new Promise(function(r){ if(dead) r(false); else done=r; }); }
    function finish(){ answer(true); }
    function first(s){ return typeof s!=='string'||POSE[s]?named(s):LOOP[s]?LOOP[s](0):ONCE[s]?at(ONCE[s],1):named(s); }
    function rest(){ return quiet||typeof name!=='string'?null:LOOP[name]?LOOP[name]:!life?null:name==='stand'?LOOP.idle:name==='sit'?LOOP.swing:null; }
    function settleIn(r,ms){ goal=rest()||function(){ return r; }; from=now.slice(); t0=0; T=quiet?0:ms; }

    var M={
      el:svg, get at(){ return {x:X,y:Y,dir:dir,pose:name}; }, get size(){ return size; }, get busy(){ return !!done; },
      place:function(x,y,ms){
        x=x==null?X:+x; y=y==null?Y:+y;
        if(ms&&!quiet) glide={x0:X,y0:Y,x:x,y:y,ms:ms,t:0};
        else { if(Math.hypot(x-X,y-Y)>size){ px=x; py=null; } X=x; Y=y; glide=null; }
        touched(); return M;
      },
      pose:function(p,ms){
        if(typeof p==='string'&&!POSE[p]&&(LOOP[p]||ONCE[p])) return M.play(p,ms==null?{}:{into:ms});
        var r=named(p), s=typeof p==='string'?p:'own';
        if(ms!==0&&!move&&cur&&s===name&&s!=='own') return cur;      // he is there, or on his way
        begin(0); name=s;
        if(ms===0||quiet){ now=r.slice(); settleIn(r,600); promise(); finish(); return cur; }
        settleIn(r,ms==null?Math.max(340,Math.min(620,need(now,r))):ms); return promise();
      },
      play:function(c,q){
        q=q||{};
        if(LOOP[c]){
          if(name===c&&!move&&cur) return cur;
          var l=LOOP[c], f=l(0), ms=q.into==null?q.ms:q.into; begin(0); name=c; if(quiet) now=f; settleIn(f,ms==null?Math.max(300,Math.min(620,need(now,f))):ms); return promise();
        }
        var k=ONCE[c]; if(!k) return M.pose(POSE[c]?c:'stand',q.ms);
        var end=k[k.length-1][1], start=named(k[1][1]);
        if(quiet) return M.pose(end,0);
        var into=q.into==null?Math.max(140,Math.min(420,need(now,start))):q.into, lead=Math.max(0,into-140)/1000, len=(q.ms||k[0])/1000;
        begin(into); name=c;
        goal=function(t){ return at(k,Math.max(0,t-lead)/len); };
        move=function(n,t){
          if(t<len+lead) return;
          if(q.loop){ t0=n; from=now.slice(); T=lead=0; return; }
          move=null; name=typeof end==='string'?end:'own'; settleIn(named(end),rest()?420:0); t0=n; finish();
        };
        return promise();
      },
      walk:function(x,q){ return go(x,(q&&q.speed)||size*1.05,'walk',q); },
      run:function(x,q){ return go(x,(q&&q.speed)||size*3.1,'run',q); },
      stride:function(d){
        var S=soil('walk'), s=size/100, by;
        if(name!=='stride'){ by=move&&(name==='walk'||name==='run'); begin(Math.max(120,Math.min(260,need(now,paced(.25))))); name='stride'; if(!by) gone=S.mid; way=dir; ext=M._d=d; }
        by=d-M._d; M._d=d;
        if((d-ext)*way>0) ext=d; else if((ext-d)*way>size*.09){ way=-way; ext=d; }      // a small step back is only a step back
        if(dir!==way&&ext===d&&by) M.face(way);
        by=by*dir/s; gone+=Math.abs(by)>S.half*.5?S.half*.5*(by>0?1:-1):by;                   // faster than legs can go: they do what they can
        var r=paced(S.p(gone)); goal=function(){ return r; }; if(quiet) now=r; touched(); return M;
      },
      scrub:function(c,k){
        var r=ONCE[c]?at(ONCE[c],k):LOOP[c]?c==='walk'?paced(k):c==='run'?running(k):c==='climbing'?climbs(Math.sin(k*2*Math.PI)):LOOP[c](k):named(c);
        if(name!=='scrub:'+c){ begin(Math.max(120,Math.min(360,need(now,r)))); name='scrub:'+c; }
        goal=function(){ return r; }; if(quiet) now=r; touched(); return M;
      },
      face:function(d){ d=d>0?1:d<0?-1:0; if(d&&d!==dir){ dir=d; if(quiet) turn=dir; touched(); } return M; },
      look:function(x,y){ gaze=x==null?null:[x,y]; dirty=true; wake(); return M; },
      reach:function(r){
        ['near','far'].forEach(function(j){
          var g=grip[j], p=r&&r[j]; g.flip=r&&(j==='near'?r.flip:r.flip2);
          if(p&&g.q&&g.k>0){ var dx=g.q[0]-p[0]+X, dy=g.q[1]-p[1]+Y; if(Math.hypot(dx,dy)>size*.25&&!quiet){ g.ox+=dx; g.oy+=dy; } }      // seen from him: a thing he carries goes with him
          if(p){ g.p=[p[0],p[1]]; g.q=[p[0]-X,p[1]-Y]; } g.on=!!p; if(quiet||!last) g.k=p?1:0;
        });
        touched(); return M;
      },
      prop:function(p){ p=p||null; if(p!==prop){ prop=p; D.prop.innerHTML=prop?PROP[prop]||'':''; touched(); } return M; },
      hand:function(far){ return px2(far?'far':'near'); },
      tip:function(){ return px2('tip'); },                             // the middle of the paint roller, in host
      point:function(j){ return px2(j); },                              // 'head', 'hip', 'shoulder', 'foot', 'foot2'
      alive:function(b){
        b=!!b&&!quiet; if(b===life) return M; life=b; blink=glance=1e9; yawTo=0;
        if((name==='stand'||name==='sit')&&!move) settleIn(first(name),340);
        dirty=true; wake(); return M;
      },
      wait:function(ms){ return new Promise(function(r){ setTimeout(function(){ r(!dead); },quiet?0:ms); }); },
      resize:function(s){ if(s>0&&s!==size){ size=s; svg.setAttribute('width',s*2); svg.setAttribute('height',s*2); px=X; py=null; touched(); } return M; },
      kill:function(){ if(dead) return; dead=true; if(io) io.disconnect(); men.splice(men.indexOf(M),1); move=glide=null; answer(false); svg.remove(); }
    };
    // the drawing is squeezed a little in a turn, his joints all the way: so he turns round like a body and not like a card
    function wide(){ return (turn<0?-1:1)*(.55+.45*Math.abs(turn)); }
    function px2(j){ if(stale&&!dead) paint(last,0); var h=joints[j]||[0,0]; return [X+h[0]*wide()*size/100,Y+h[1]*size/100]; }
    function go(x,v,kind,q){
      var end=q&&q.end||'stand', S=soil(kind), s=size/100, on=move&&(name==='walk'||name==='run');
      if(glide){ if(glide.y===Y) glide=null; else glide.x0=glide.x=null; }
      if(!isFinite(x)) x=X;
      if(quiet||Math.abs(x-X)<1){ X=x; touched(); return M.pose(end,quiet?0:null); }
      if(on&&name===kind&&aim===x) return cur;
      var speed=on&&(x>X)===(dir>0)?w:0;
      begin(on?160:200); name=kind; aim=x; w=speed; if(!on) gone=S.mid; M.face(x>X?1:-1);
      // whole steps, so that he comes to a stop with his legs together
      var D=Math.abs(x-X)/s, r0=kind==='run'?D:((S.mid-gone)%S.half+S.half)%S.half, r=kind==='run'?D:r0+Math.max(0,Math.round((D-r0)/S.half))*S.half;
      if(r<S.half*.5) r+=S.half; if(D/r>1.12) r+=S.half; amp=D/r;
      if(kind==='run') amp=1;
      goal=function(){ return kind==='run'?running(S.p(gone)):paced(S.p(gone),amp); };
      move=function(n,t,dt){                                 // gets going, slows down at the end
        var left=x-X, d; if(left*dir<0){ M.face(-dir); w=0; } left=Math.abs(left);
        if(turn*dir<.2){ w=0; return; }                       // first he turns round
        w=Math.min(v,w+v*dt*5,Math.max(v*.34,left*4.4)); d=Math.min(left,w*dt); X+=d*dir; gone+=d/(size/100)/amp;
        if(left-d<.3){ X=x; move=null; aim=null; name=end; settleIn(first(end),Math.max(260,Math.min(480,need(now,first(end))))); t0=n; finish(); }
      };
      return promise();
    }

    M._tick=function(n,odd){
      if(dead) return false;
      var work=!!move||!!glide||(!!done&&!LOOP[name]);
      if(!seen&&!work){ if(dirty) put0(); return false; }                      // out of sight: only his place is kept
      var dt=last?Math.max(.001,Math.min(.05,(n-last)/1000)):.016;
      if(!work&&!dirty&&turn===dir&&!holds&&T&&t0&&n-t0>T+60&&odd%2) return true; last=n;      // at rest every other frame will do
      if(!t0) t0=n;
      if(glide){ var gl=glide, gk; gl.t=gl.t||n; gk=Math.min(1,(n-gl.t)/gl.ms); if(gl.x!=null) X=mix(gl.x0,gl.x,soft(gk)); Y=mix(gl.y0,gl.y,soft(gk)); if(gk>=1) glide=null; }
      if(move) move(n,(n-t0)/1000,dt);
      var t=(n-t0)/1000, k=T?Math.min(1,(n-t0)/T):1, g=goal(t); now=k<1&&from?blend(from,g,ease(k)):g.slice();
      if(k>=1&&!move&&done&&!LOOP[name]) finish();
      // small life
      if(life){
        if(blink===1e9) blink=n+1200+Math.random()*2600; if(glance===1e9) glance=n+2600+Math.random()*3000;
        if(n>blink+120) blink=n+1700+Math.random()*3600;
        if(n>glance){ yawTo=yawTo?0:-(.5+Math.random()*1.1); glance=n+(yawTo?900:3200)+Math.random()*2200; }
      }
      if(turn!==dir){ var an=Math.acos(turn)+(dir>0?-1:1)*dt*12.5; turn=an<=0?1:an>=Math.PI?-1:Math.cos(an); }
      holds=false; ['near','far'].forEach(function(j){                         // the hands go to what they hold, and back
        var h=grip[j], to=h.on?1:0; if(h.k!==to){ h.k=h.on?Math.min(1,h.k+dt*5):Math.max(0,h.k-dt*5); holds=true; }
        if(h.ox||h.oy){ h.ox*=Math.exp(-dt*16); h.oy*=Math.exp(-dt*16); if(Math.hypot(h.ox,h.oy)<.25) h.ox=h.oy=0; holds=true; }
      });
      paint(n,dt); dirty=false;
      var springs=Math.abs(sw)+Math.abs(swv)*.1+Math.abs(hl)*2+Math.abs(hlv)*.2>.4;
      return !!glide||k<1||!quiet&&(life||!!move||!!LOOP[name]||turn!==dir||springs||settle||holds);
    };
    function put0(){ svg.style.transform='translate3d('+(X-size).toFixed(2)+'px,'+(Y-1.2*size).toFixed(2)+'px,0) scale(1)'; }

    // two bones: from the shoulder to a point, the elbow in front or below. If it is a bit too far the arm gets a bit longer
    function solve(S,P,flip,side){
      var dx=P[0]-S[0], dy=P[1]-S[1], d=Math.max(1.2,Math.hypot(dx,dy)), m=Math.max(1,Math.min(1.2,d/(UP+FORE-.02))), U=UP*m, F=FORE*m, e=Math.min(d,U+F), al=(U*U+e*e-F*F)/(2*e), up=Math.sqrt(Math.max(0,U*U-al*al))*(flip?-1:1)*side;
      dx/=d; dy/=d; return {e:[S[0]+dx*al-dy*up,S[1]+dy*al+dx*up],h:[S[0]+dx*e,S[1]+dy*e]};
    }
    function paint(n,dt){
      var v={}, i; for(i=0;i<KEYS.length;i++) v[KEYS[i]]=now[i];
      var s=size/100, big=Math.abs(wide()), thin=Math.abs(turn)/big;
      // legs and arms, first from the hip at 0,0
      function leg(T,K,F){ var kx=THIGH*sin(T), ky=THIGH*cos(T), a=T-K, ax=kx+SHIN*sin(a), ay=ky+SHIN*cos(a); return {k:[kx,ky],a:[ax,ay],f:F,low:Math.max(ay+SOLE*cos(F)+3*sin(F),ay+SOLE*cos(F)-7.6*sin(F))}; }
      var L=leg(v.t,v.k,v.f), L2=leg(v.t2,v.k2,v.f2), S=[TORSO*sin(v.lean),-TORSO*cos(v.lean)];
      function arm(U,E,off){ var ex=S[0]+off+UP*sin(U), ey=S[1]+UP*cos(U); return {e:[ex,ey],h:[ex+FORE*sin(U+E),ey+FORE*cos(U+E)],a:U+E}; }
      var A=arm(v.u,v.e,0), A2=arm(v.u2,v.e2,0);
      var hx=v.free*v.hx-v.hands*A.h[0], hy=-v.feet*Math.max(L.low,L2.low)-v.seat*4.8-v.hands*A.h[1]+v.free*v.hy-Math.max(0,v.up);
      function P(p){ return [(p[0]+hx)*thin,p[1]+hy]; }
      function hold(A,g){                                    // a hand on a point of the page. Solved as it is seen, so it holds in a turn too
        if(!g.p||g.k<=0) return A;
        var c=soft(g.k), me=Math.abs(turn)<.02?.02:Math.abs(turn), f=turn<0?-1:1, q=[(g.p[0]+g.ox-X)/s*f,(g.p[1]+g.oy-Y)/s], h=[(A.h[0]+hx)*me,A.h[1]+hy];
        if(c<1) q=[mix(h[0],q[0],c),mix(h[1],q[1],c)];
        var a=solve([(S[0]+hx)*me,S[1]+hy],q,g.flip,Math.max(.05,me)), e=[a.e[0]/me-hx,a.e[1]-hy]; h=[a.h[0]/me-hx,a.h[1]-hy];
        if(c<1) e=[mix(A.e[0],e[0],c),mix(A.e[1],e[1],c)];
        return {e:e,h:h,a:Math.atan2((h[0]-e[0])*me,h[1]-e[1])/R};
      }
      A=hold(A,grip.near); A2=hold(A2,grip.far);
      var H=[0,0], sh=P(S), ha=v.lean*.55+v.head, c=[S[0]+4.6*sin(v.lean)+9.6*sin(ha),S[1]-4.6*cos(v.lean)-9.6*cos(ha)], hd=P(c);
      // where he looks
      var yaw=v.yaw, tilt=0;
      if(gaze){ var wx=(gaze[0]-X)/s*(turn<0?-1:1)-hd[0], wy=(gaze[1]-Y)/s-hd[1]; yaw=Math.max(-1,Math.min(1,wx/34)); tilt=Math.max(-1,Math.min(1,wy/90)); }
      else if(life&&(name==='stand'||name==='sit'||name==='swing'||name==='idle'||name==='sitback')) yaw+=yawTo;
      gx+=(yaw-gx)*Math.min(1,dt*9); gy+=(tilt-gy)*Math.min(1,dt*9); if(quiet){ gx=yaw; gy=tilt; } settle=Math.abs(yaw-gx)+Math.abs(tilt-gy)>.02;
      // the card and the hair lag behind
      if(dt>0){
        if(py==null){ px=X; py=Y+hy*s; pvx=0; }
        var vx=(X-px)/dt/s, vy=(Y+hy*s-py)/dt/s, ax=vx-pvx; px=X; py=Y+hy*s; pvx=vx;
        if(!quiet){
          swv-=Math.max(-60,Math.min(60,ax*turn))*.9;
          for(i=dt>.02?3:1, ax=dt/i;i>0;i--){
            swv+=(-sw*70-swv*5.2)*ax; sw+=swv*ax; sw=Math.max(-70,Math.min(70,sw));
            hlv+=((Math.max(-300,Math.min(300,-vy))*.018-hl)*190-hlv*15)*ax; hl+=hlv*ax; hl=Math.max(-6,Math.min(5,hl));
          }
        }
      }
      stale=false;
      // ---- draw
      function put(e,p,a){ e.setAttribute('transform','translate('+f1(p[0])+' '+f1(p[1])+') rotate('+f1(a||0)+')'); }
      function lay(e,l){ for(var i=0;i<l.length;i++) l[i]=f1(l[i]); e.setAttribute('d',l.join(' ').replace(/^(\S+ \S+) /,'M$1'+(e===D.face?'C':'Q'))+'Z'); }
      function off(p,a,b){ return P([p[0]+a*cos(v.lean)-b*sin(v.lean),p[1]+a*sin(v.lean)+b*cos(v.lean)]); }    // a point beside another one, in his own upright
      function wrist(a){ return P([mix(a.e[0],a.h[0],.84),mix(a.e[1],a.h[1],.84)]); }
      D.arm2(limb(off(S,1.2,1.6),P(A2.e),wrist(A2),[2.4,2.2,2])); put(D.hand2,P(A2.h),-A2.a);
      D.leg2.setAttribute('d',limb(P([1,0]),P(L2.k),P(L2.a),[3.8,3.3,2.8])); put(D.shoe2,P(L2.a),-L2.f);
      put(D.hips,P(H)); D.leg.setAttribute('d',limb(P([-.6,0]),P(L.k),P(L.a),[4,3.5,2.9])); put(D.shoe,P(L.a),-L.f);
      put(D.body,off(H,v.lean<0?-2.6*sin(v.lean):0,0),v.lean);
      D.neck.setAttribute('d',limb(sh,P([(S[0]+c[0])/2,(S[1]+c[1])/2]),hd,[2.6,2.6,2.6]));
      put(D.hood,off(S,v.lean<0?-4.8*sin(v.lean):0,0),v.lean);
      var ch=off([S[0]*.62,S[1]*.62],4.8,0), n0=off(S,-2.6,-1); D.band.setAttribute('d','M'+f1(n0[0])+' '+f1(n0[1])+'L'+f1(ch[0])+' '+f1(ch[1])); put(D.card,ch,sw+Math.min(0,v.lean));
      put(D.head,hd,ha*.9+gy*13);
      // three drawings, front, right and left: he stays near one of them and passes quickly between. When he turns round he looks at you on the way
      var fx=gx*Math.min(1,Math.abs(turn)*1.6), sg=fx<0?-1:1, k=soft(Math.max(0,Math.min(1,(Math.abs(fx)-.14)/.5))), y=k*sg, dn=gy*1.6, shut=!quiet&&n>=blink||name==='sleep'||name==='snoring';
      lay(D.face,turned(FACE,y));
      var top=turned(TOP,y), low=turned(FRINGE,y);
      for(i=9;i<top.length-4;i+=8){ var r=Math.hypot(top[i-1],top[i]); if(top[i]<-5&&r<13){ top[i-1]*=13/r; top[i]*=13/r; } }      // half way round it stays as thick as it is
      for(i=3;i<top.length-2;i+=2) top[i]-=hl*(i%8===5?.9:.45); lay(D.hair,top.concat(low.slice(2)));
      // the ear of the side he shows walks in over the cheek, the other one goes behind
      function ear(e,x,m,on){ e.style.display=on?'':'none'; e.setAttribute('transform','translate('+f1(x)+' '+f1(1+dn*.4)+') scale('+m+' 1)'); e.setAttribute('d','M1.2 -2.9C-1 -4.2 -3.5 -3 -3.3 -.1C-3.1 '+f1(mix(2.4,1.4,k))+' '+f1(mix(-2.1,-3,k))+' '+f1(mix(3.8,2.4,k))+' '+f1(mix(-.7,-2.4,k))+' '+f1(mix(3.4,3.1,k))); }
      ear(D.ear,-sg*mix(7.7,2.9,k),sg,1); ear(D.ear2,sg*7.7,-sg,k<.4);
      function eye(e,x,on){ e.style.display=on?'':'none'; e.setAttribute('stroke-width',shut?1.8:2.5); e.setAttribute('d',shut?'M'+f1(x-1.5)+' '+f1(-.5+dn)+'q1.5 1.3 3 0':'M'+f1(x)+' '+f1(-1.2+dn)+'v1'); }
      eye(D.e1,sg*mix(-3.4,4,k),1); eye(D.e2,sg*mix(3.4,7.4,k),k<.56);
      // the nose: a small hook from the front, a real one on the edge of the face from the side
      var n1=y*8.3-(1-k)*.1, n2=mix(2.5,-.3,k*k)+dn, n3=y*11.4+(1-k)*.9, n4=y*8.2-(1-k)*.6, n5=4.4+dn;
      D.bridge.setAttribute('d','M'+f1(n1-y*2)+' '+f1(n2+1)+'L'+f1(n1)+' '+f1(n2)+'L'+f1(n3)+' '+f1(3.3+dn)+'L'+f1(n4)+' '+f1(n5)+'L'+f1(n4-y*2)+' '+f1(n5-1)+'Z');
      D.nose.setAttribute('stroke-width',f1(mix(1.7,W,k))); D.nose.setAttribute('d','M'+f1(n1)+' '+f1(n2)+'L'+f1(n3)+' '+f1(3.1+dn)+'Q'+f1(n3-y*.1)+' '+f1(n5)+' '+f1(n4)+' '+f1(n5));
      var sm=v.sm, mx=y*4.7, mw=mix(2.7,1.9,k), up=.5+sm*1.2, my=6.6+dn;
      D.mouth.setAttribute('d','M'+f1(mx-mw)+' '+f1(my-up*(sg>0?1:.35))+'Q'+f1(mx)+' '+f1(my+.4)+' '+f1(mx+mw)+' '+f1(my-up*(sg>0?.35:1))+'Q'+f1(mx)+' '+f1(my+.4+Math.max(0,sm-.6)*6)+' '+f1(mx-mw)+' '+f1(my-up*(sg>0?1:.35))+'Z');
      // a raised arm: held forward it goes behind the head, so that it never crosses the face. Straight up it passes over the ear. The hands stay in front of the hair
      var hi=soft(Math.max(0,Math.min(1,(S[1]-A.e[1]-5)/7))), fw=(A.e[0]-S[0])*cos(v.lean)+(A.e[1]-S[1])*sin(v.lean), bk=hi*Math.max(0,Math.min(1,(5.2-fw)/2));
      var raised=hi>0&&bk<.5&&A.h[1]<S[1]-13&&A.h[0]-S[0]<14; if(raised!==D.raised){ D.raised=raised; D.g.insertBefore(D.near,raised?D.neck:D.hand); }
      var up2=A2.h[1]<S[1]-19; if(up2!==D.up2){ D.up2=up2; D.g.insertBefore(D.hand2,up2?D.lap:D.leg2); }
      D.arm(limb(off(S,-1.2-2.4*bk,1.6),off([mix(A.e[0],S[0],bk),mix(A.e[1],S[1],bk)],-3.8*bk,-13.6*bk),wrist(A),[2.6,2.3,2.1])); put(D.hand,P(A.h),-A.a);
      var lap=prop==='laptop'&&v.seat>.5&&v.t>40; D.lap.style.display=lap?'':'none'; D.prop.style.display=lap?'none':'';
      if(lap){ put(D.lap,P([L.k[0]*.34,L.k[1]*.34-6.4]),0); }
      var pa=prop==='roller'?180-A.a:prop==='laptop'?-(A.a-20):0; put(D.prop,P(A.h),pa);
      joints={near:P(A.h),far:P(A2.h),head:hd,hip:P(H),shoulder:sh,foot:P(L.a),foot2:P(L2.a),tip:(function(){ var h=P(A.h), b=pa; return [h[0]+2.4*cos(b)+19.2*sin(b),h[1]+2.4*sin(b)-19.2*cos(b)]; })()};
      put0();
      D.g.setAttribute('transform','scale('+wide().toFixed(3)+' 1)');
    }
    men.push(M); if(io) io.observe(svg);
    now=first(name); settleIn(now,0); paint(performance.now(),.016); wake();
    return M;
  }
  return {mount:mount,poses:POSE,loops:LOOP,clips:ONCE,quiet:quiet};
})();

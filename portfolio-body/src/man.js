// The little man: a small drawn Ritvik with joints, for the bodies p to z. How to use him: LITTLE.md.
//   Units: he is 100 high. x goes the way he looks, y goes down. Angles in degrees: 0 hangs down, + goes forward, 180 is up.
//   Every pose becomes one row of numbers (KEYS). Moving means blending rows; a clip is a row that depends on time.
window.Man=(function(){
  var NS='http://www.w3.org/2000/svg', R=Math.PI/180, quiet=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var THIGH=21, SHIN=21, TORSO=28, UP=14, FORE=13, SOLE=2.6;
  var INK='#0B2E63', INK2='#2C4C80', PAPER='#FDFEFF', SKIN='#E9C5A3', SUN='#F2E77E';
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
  function tube(p,w,fill,edge){                                  // a limb: a thick line in ink, and a thinner one in its colour on top
    var a=el('path',{fill:'none',stroke:edge,'stroke-width':w+3.6,'stroke-linecap':'round','stroke-linejoin':'round'},p), b=el('path',{fill:'none',stroke:fill,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},p);
    return function(d){ a.setAttribute('d',d); b.setAttribute('d',d); };
  }
  function shoe(p){ return el('path',{d:'M-3.2 -3.4C-3.6 0 -3.4 2.4 -2.6 2.4H7.4C8.6 2.4 8.6 .6 7.2 -.2C5 -1.4 3.4 -2 2.6 -3.6Z',fill:PAPER,stroke:INK,'stroke-width':1.7,'stroke-linejoin':'round'},p); }
  var CURLS=[[-7.6,-1.6,3.4],[-8.2,-5,3.6],[-5.4,-8.6,4],[-1,-10.2,4.2],[3.6,-9.4,3.9],[7,-6.6,3.2],[0,-6.4,5]];      // hair, in the head's own circle
  function draw(svg){
    var g=el('g',{},svg), D={g:g};
    D.arm2=tube(g,4.6,PAPER,INK); D.hand2=el('circle',{r:2.7,fill:SKIN,stroke:INK,'stroke-width':1.5},g);
    D.leg2=tube(g,5.4,INK2,PAPER); D.shoe2=shoe(g);
    D.leg=tube(g,5.6,INK,PAPER); D.shoe=shoe(g);
    D.neck=el('path',{fill:'none',stroke:SKIN,'stroke-width':5,'stroke-linecap':'round'},g);
    D.body=tube(g,11.6,PAPER,INK);
    D.hood=el('path',{fill:PAPER,stroke:INK,'stroke-width':1.7,'stroke-linejoin':'round'},g);
    D.band=el('path',{fill:'none',stroke:INK,'stroke-width':1.1,'stroke-linecap':'round'},g);
    D.card=el('g',{},g); el('path',{d:'M0 0V6',stroke:INK,'stroke-width':1.1},D.card); el('rect',{x:-3,y:5.6,width:6,height:7.4,rx:1.1,fill:SUN,stroke:INK,'stroke-width':1.4},D.card);
    var h=D.head=el('g',{},g);
    D.back=el('g',{},h);
    el('ellipse',{rx:8.4,ry:9,fill:SKIN,stroke:INK,'stroke-width':1.8},h);
    D.ear=el('ellipse',{rx:1.9,ry:2.4,fill:SKIN,stroke:INK,'stroke-width':1.4},h);
    D.hair=el('g',{fill:INK},h); D.curls=CURLS.map(function(){ return el('circle',{},D.hair); });
    D.eyes=el('g',{fill:INK},h); D.e1=el('ellipse',{rx:1.25,ry:1.5},D.eyes); D.e2=el('ellipse',{rx:1.25,ry:1.5},D.eyes);
    D.nose=el('path',{fill:'none',stroke:INK,'stroke-width':1.3,'stroke-linecap':'round','stroke-linejoin':'round'},h);
    D.mouth=el('path',{fill:'none',stroke:INK,'stroke-width':1.3,'stroke-linecap':'round'},h);
    D.lap=el('g',{style:'display:none'},g); el('path',{d:'M-1 0H15',stroke:INK,'stroke-width':2.4,'stroke-linecap':'round'},D.lap); el('path',{d:'M15 0L20.4 -11.5',stroke:INK,'stroke-width':2.4,'stroke-linecap':'round'},D.lap);
    D.prop=el('g',{},g);
    D.near=el('g',{},g); D.arm=tube(D.near,4.8,PAPER,INK); D.hand=el('circle',{r:2.8,fill:SKIN,stroke:INK,'stroke-width':1.5},D.near); D.raised=false;
    return D;
  }
  var PROP={
    tea:'<path d="M-1 -4.6H7L6 2.2Q5.6 3.4 4.2 3.4H1.8Q.4 3.4 0 2.2Z" fill="#FDFEFF" stroke="#0B2E63" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 -3C10 -3.4 9.8 .8 6.4 .6" fill="none" stroke="#0B2E63" stroke-width="1.4"/>',
    roller:'<path d="M0 3L0 -13M0 -13H4.4V-17" fill="none" stroke="#0B2E63" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><rect x="-5.6" y="-22" width="16" height="5.6" rx="2.2" fill="#FDFEFF" stroke="#0B2E63" stroke-width="1.5"/>',
    bag:'<path d="M-4 1H9V11Q9 12.6 7.4 12.6H-2.4Q-4 12.6 -4 11ZM0 1C0 -3 5 -3 5 1" fill="#FDFEFF" stroke="#0B2E63" stroke-width="1.6" stroke-linejoin="round"/>',
    paper:'<path d="M-1 -10L9 -11.6L10.8 1.4L.8 3Z" fill="#FDFEFF" stroke="#0B2E63" stroke-width="1.5" stroke-linejoin="round"/><path d="M1.8 -6.8L6.8 -7.6M2.3 -3.6L7.3 -4.4" stroke="#0B2E63" stroke-width="1" stroke-linecap="round"/>',
    pen:'<path d="M-3 4.4L6.4 -6.8" stroke="#0B2E63" stroke-width="2.2" stroke-linecap="round"/><path d="M6.4 -6.8L8 -8.8" stroke="#F2E77E" stroke-width="1.8" stroke-linecap="round"/>',
    phone:'<rect x="-1.6" y="-7.6" width="5.4" height="9.4" rx="1.3" fill="#0B2E63"/>',
    laptop:'<path d="M-6 -1.4L9 3.2" stroke="#0B2E63" stroke-width="3.4" stroke-linecap="round"/>'
  };

  // ---------- one clock for all of them. It sleeps when nobody is in sight or nobody moves
  var men=[], raf=0, odd=0;
  function wake(){ if(!raf) raf=requestAnimationFrame(tick); }
  function tick(n){
    raf=0; odd++; var more=false;
    men.slice().forEach(function(m){ if(m._tick(n,odd)) more=true; });
    if(more) raf=requestAnimationFrame(tick);
  }

  function mount(host,o){
    o=o||{};
    var size=o.size||72, svg=el('svg',{viewBox:'-100 -120 200 200',width:size*2,height:size*2,'class':'man','aria-hidden':'true',focusable:'false'},host), D=draw(svg);
    var X=o.x||0, Y=o.y||0, dir=o.dir||1, turn=dir, now=named(o.pose||'stand'), name=o.pose||'stand';
    var from=null, t0=0, T=0, goal=null, order=0, done=null, move=null, life=o.alive!==false&&!quiet, seen=true, dead=false;
    var gaze=null, reach=null, prop=null, gx=0, gy=0, gz=0, still=0, last=0, blink=1e9, glance=1e9, yawTo=0, joints={}, sw=0, swv=0, hl=0, hlv=0, px=X, py=Y, vx=0, vy=0, pvx=0, dirty=true;
    var io=window.IntersectionObserver?new IntersectionObserver(function(l){ seen=l[l.length-1].isIntersecting; if(seen){ last=0; wake(); } },{rootMargin:'60px'}):null;

    // an order ends the one before it; the promise of that one says false
    function begin(ms){ order++; if(done){ var d=done; done=null; d(false); } move=null; from=now.slice(); t0=0; T=quiet?0:ms; dirty=true; wake(); }
    function promise(f){ return new Promise(function(r){ done=r; if(f) f(); }); }
    function finish(){ if(done){ var d=done; done=null; d(true); } }
    function rest(){ var s=name; return LOOP[s]&&!quiet?LOOP[s]:life&&s==='stand'?LOOP.idle:life&&s==='sit'?LOOP.swing:null; }

    var M={
      el:svg, get at(){ return {x:X,y:Y,dir:dir,pose:name}; }, get size(){ return size; }, get busy(){ return !!done; },
      place:function(x,y,ms){
        if(ms&&!quiet){ var x0=X, y0=Y, s=0; gz=function(n){ s=s||n; var k=Math.min(1,(n-s)/ms), e=soft(k); X=mix(x0,x,e); Y=mix(y0,y,e); if(k>=1) gz=0; }; }
        else { X=x; Y=y; gz=0; }
        dirty=true; wake(); return M;
      },
      pose:function(p,ms){ begin(ms==null?340:ms); name=typeof p==='string'?p:'own'; var r=named(p), l=rest(); goal=l&&ms!==0?function(t){ return l(t); }:function(){ return r; }; if(ms===0){ now=r.slice(); T=0; } return promise(); },
      play:function(c,q){
        q=q||{};
        if(LOOP[c]){ begin(q.ms==null?300:q.ms); name=c; var l=LOOP[c], first=l(0); goal=quiet?function(){ return first; }:l; return promise(); }
        var k=ONCE[c]; if(!k) return M.pose('stand');
        var end=k[k.length-1][1];
        if(quiet){ return M.pose(end,0); }
        begin(q.into==null?140:q.into); name=c; var len=(q.ms||k[0])/1000;
        goal=function(t){ return at(k,t/len); };
        move=function(n,t){ if(t>=len){ name=typeof end==='string'?end:'own'; var l=rest(), e=named(end); from=now.slice(); t0=n; T=l?420:0; goal=l||function(){ return e; }; move=null; finish(); } };
        return promise();
      },
      walk:function(x,q){ return go(x,(q&&q.speed)||size*1.05,walking,STEP,q); },
      run:function(x,q){ return go(x,(q&&q.speed)||size*3.1,running,RUN,q); },
      stride:function(d){
        if(M._d!=null&&Math.abs(d-M._d)>.4) M.face(d>M._d?1:-1); M._d=d;
        if(name!=='stride'){ begin(120); name='stride'; }
        var p=d/(STEP*size/100)*dir; goal=function(){ return walking(p); }; dirty=true; wake(); return M;
      },
      scrub:function(c,k){
        if(name!=='scrub:'+c){ begin(120); name='scrub:'+c; }
        var r=ONCE[c]?at(ONCE[c],k):LOOP[c]?c==='walk'?walking(k):c==='run'?running(k):c==='climbing'?climbs(Math.sin(k*2*Math.PI)):LOOP[c](k):named(c);
        goal=function(){ return r; }; dirty=true; wake(); return M;
      },
      face:function(d){ if(d&&d!==dir){ dir=d>0?1:-1; if(quiet) turn=dir; dirty=true; wake(); } return M; },
      look:function(x,y){ gaze=x==null?null:[x,y]; dirty=true; wake(); return M; },
      reach:function(r){ reach=r||null; dirty=true; wake(); return M; },
      prop:function(p){ prop=p||null; D.prop.innerHTML=prop?PROP[prop]||'':''; dirty=true; wake(); return M; },
      hand:function(far){ var h=joints[far?'far':'near']||[0,0]; return px2(h); },
      tip:function(){ return px2(joints.tip||[0,0]); },                 // the middle of the paint roller, in host
      point:function(j){ return px2(joints[j]||[0,0]); },               // 'head', 'hip', 'shoulder', 'foot', 'foot2'
      alive:function(b){ life=b&&!quiet; if(name==='stand'||name==='sit') M.pose(name); return M; },
      wait:function(ms){ return new Promise(function(r){ setTimeout(function(){ r(!dead); },quiet?0:ms); }); },
      resize:function(s){ size=s; svg.setAttribute('width',s*2); svg.setAttribute('height',s*2); dirty=true; wake(); return M; },
      kill:function(){ if(dead) return; dead=true; if(io) io.disconnect(); men.splice(men.indexOf(M),1); if(done){ var d=done; done=null; d(false); } svg.remove(); }
    };
    function px2(h){ return [X+h[0]*turn*size/100,Y+h[1]*size/100]; }
    function go(x,v,cycle,len,q){
      if(quiet){ M.place(x,Y); return M.pose('stand',0); }
      if(Math.abs(x-X)<1) return M.pose('stand');
      M.face(x>X?1:-1); begin(180); name=cycle===running?'run':'walk';
      var u=0, w=0, L=len*size/100, s=x>X?1:-1, lp=0;
      goal=function(){ return cycle(u/L+.12); };
      move=function(n){                                      // gets going, slows down at the end
        var dt=Math.min(.05,lp?(n-lp)/1000:0); lp=n; var left=Math.abs(x-X); w=Math.min(v,w+v*dt*5,Math.max(v*.34,left*4.4));
        var d=Math.min(left,w*dt); X+=d*s; u+=d;
        if(left-d<.3){ X=x; name=q&&q.end||'stand'; from=now.slice(); t0=n; T=260; var l=rest(), r=named(name); goal=l||function(){ return r; }; move=null; finish(); }
      };
      return promise();
    }

    M._tick=function(n,odd){
      if(dead) return false; if(!seen&&!done&&!gz) return false;
      var dt=last?Math.min(.05,(n-last)/1000):.016;
      var calm=!move&&!gz&&!done&&T&&n-t0>T+60&&!dirty; if(calm&&odd%2) return true; last=n;
      if(!t0) t0=n;
      if(gz) gz(n);
      var t=(n-t0)/1000; if(move) move(n,t); t=(n-t0)/1000;
      var k=T?Math.min(1,(n-t0)/T):1, g=goal?goal(t):now; now=k<1&&from?blend(from,g,ease(k)):g.slice?g.slice():g;
      if(k>=1&&!move&&done&&!LOOP[name]) finish();
      // small life
      if(life){
        if(blink===1e9) blink=n+1200+Math.random()*2600; if(glance===1e9) glance=n+2600+Math.random()*3000;
        if(n>blink+120) blink=n+1700+Math.random()*3600;
        if(n>glance){ yawTo=yawTo?0:-(.5+Math.random()*1.1); glance=n+(yawTo?900:3200)+Math.random()*2200; }
      }
      if(turn!==dir){ turn+=(dir>0?1:-1)*dt*9; if((dir>0&&turn>dir)||(dir<0&&turn<dir)) turn=dir; }
      paint(n,dt); dirty=false;
      var springs=Math.abs(sw)+Math.abs(swv)*.1+Math.abs(hl)*2+Math.abs(hlv)*.2>.4;
      return !quiet&&(life||k<1||!!move||!!gz||!!LOOP[name]||turn!==dir||springs)||!!gz||k<1;
    };

    // two bones: from the shoulder to a point, the elbow in front or below
    function solve(S,P,flip){
      var dx=P[0]-S[0], dy=P[1]-S[1], d=Math.max(3,Math.min(UP+FORE-.05,Math.hypot(dx,dy))), b=Math.atan2(dx,dy)/R;
      var a=Math.acos(Math.max(-1,Math.min(1,(UP*UP+d*d-FORE*FORE)/(2*UP*d))))/R, e=180-Math.acos(Math.max(-1,Math.min(1,(UP*UP+FORE*FORE-d*d)/(2*UP*FORE))))/R;
      return flip?[b+a,-e]:[b-a,e];
    }
    function paint(n,dt){
      var v={}, i; for(i=0;i<KEYS.length;i++) v[KEYS[i]]=now[i];
      var s=size/100;
      // legs and arms, first from the hip at 0,0
      function leg(T,K,F){ var kx=THIGH*sin(T), ky=THIGH*cos(T), a=T-K, ax=kx+SHIN*sin(a), ay=ky+SHIN*cos(a); return {k:[kx,ky],a:[ax,ay],f:F,low:Math.max(ay+SOLE*cos(F)+3*sin(F),ay+SOLE*cos(F)-7.6*sin(F))}; }
      var L=leg(v.t,v.k,v.f), L2=leg(v.t2,v.k2,v.f2), S=[TORSO*sin(v.lean),-TORSO*cos(v.lean)];
      function arm(U,E,off){ var ex=S[0]+off+UP*sin(U), ey=S[1]+UP*cos(U); return {e:[ex,ey],h:[ex+FORE*sin(U+E),ey+FORE*cos(U+E)],a:U+E}; }
      var A=arm(v.u,v.e,0), A2=arm(v.u2,v.e2,0);
      var hx=v.free*v.hx-v.hands*A.h[0], hy=-v.feet*Math.max(L.low,L2.low)-v.seat*4.8-v.hands*A.h[1]+v.free*v.hy-v.up;
      function P(p){ return [p[0]+hx,p[1]+hy]; }
      if(reach){                                             // hands on a point of the page
        var toMe=function(p){ return [(p[0]-X)/s/(turn||.01)-hx,(p[1]-Y)/s-hy]; };
        if(reach.near){ i=solve(S,toMe(reach.near),reach.flip); A=arm(i[0],i[1],0); }
        if(reach.far){ i=solve(S,toMe(reach.far),reach.flip2); A2=arm(i[0],i[1],0); }
      }
      var H=[0,0], sh=P(S), ha=v.lean*.55+v.head, c=[S[0]+4.6*sin(v.lean)+9.6*sin(ha),S[1]-4.6*cos(v.lean)-9.6*cos(ha)], hd=P(c);
      // where he looks
      var yaw=v.yaw, tilt=0;
      if(gaze){ var wx=(gaze[0]-X)/s*(turn<0?-1:1)-hd[0], wy=(gaze[1]-Y)/s-hd[1]; yaw=Math.max(-1,Math.min(1,wx/34)); tilt=Math.max(-1,Math.min(1,wy/90)); }
      else if(life&&(name==='stand'||name==='sit'||name==='swing'||name==='idle'||name==='sitback')) yaw+=yawTo;
      gx+=(yaw-gx)*Math.min(1,dt*9); gy+=(tilt-gy)*Math.min(1,dt*9); if(quiet){ gx=yaw; gy=tilt; }
      // the card and the hair lag behind
      vx=(X-px)/dt/s; vy=(Y+hy*s-py)/dt/s; px=X; py=Y+hy*s; var ax=(vx-pvx); pvx=vx;
      if(!quiet&&dt<.05){
        swv+=(-sw*70-swv*5.2)*dt-Math.max(-60,Math.min(60,ax*turn))*.9; sw+=swv*dt; sw=Math.max(-70,Math.min(70,sw));
        hlv+=((Math.max(-300,Math.min(300,-vy))*.018-hl)*190-hlv*15)*dt; hl+=hlv*dt; hl=Math.max(-6,Math.min(5,hl));
      }
      // ---- draw
      function d3(a,b,c2){ a=P(a); b=P(b); c2=P(c2); return 'M'+f1(a[0])+' '+f1(a[1])+'L'+f1(b[0])+' '+f1(b[1])+'L'+f1(c2[0])+' '+f1(c2[1]); }
      function put(e,p,a){ e.setAttribute('transform','translate('+f1(p[0])+' '+f1(p[1])+') rotate('+f1(a||0)+')'); }
      D.arm2(d3(S,A2.e,[mix(A2.e[0],A2.h[0],.86),mix(A2.e[1],A2.h[1],.86)])); put(D.hand2,P(A2.h));
      D.leg2(d3([1,0],L2.k,L2.a)); put(D.shoe2,P(L2.a),-L2.f); D.leg(d3([-.6,0],L.k,L.a)); put(D.shoe,P(L.a),-L.f);
      var h0=P([0,-1.6]), h1=P([S[0]*.94,S[1]*.94]); D.body('M'+f1(h0[0])+' '+f1(h0[1])+'L'+f1(h1[0])+' '+f1(h1[1]));
      var nk=P([S[0],S[1]]); D.neck.setAttribute('d','M'+f1(nk[0])+' '+f1(nk[1])+'L'+f1(hd[0])+' '+f1(hd[1]));
      put(D.hood,sh,v.lean); D.hood.setAttribute('d','M-7.4 -3.4C-9.4 -8 -5 -9 -1.4 -7.6C2 -6.4 5 -6.4 5.2 -3.6C3 -1.4 -4 -1 -7.4 -3.4Z');
      var ch=P([S[0]*.62+2.6,S[1]*.62]); D.band.setAttribute('d','M'+f1(sh[0]-2.6)+' '+f1(sh[1]-2)+'L'+f1(ch[0])+' '+f1(ch[1])+'L'+f1(sh[0]+4.4)+' '+f1(sh[1]-2.4)); put(D.card,ch,sw);
      put(D.head,hd,ha*.9+gy*13);
      var y=gx, a=1-Math.abs(y)*.34, open=quiet||n<blink?1:.12, q=name==='sleep'||name==='snoring'?.12:open, dn=gy*1.6;
      D.e1.setAttribute('cx',f1(y*4.7-2.9*a)); D.e2.setAttribute('cx',f1(y*4.7+2.9*a)); D.eyes.setAttribute('transform','translate(0 '+f1(.4+dn)+') scale(1 '+q+')');
      D.nose.setAttribute('d','M'+f1(y*6.8)+' '+f1(1.2+dn)+'l'+f1(y*1.9)+' 2.1l'+f1(-y*1.5)+' .5');
      var sm=v.sm; D.mouth.setAttribute('d','M'+f1(y*4.4-1.9*a)+' '+f1(5.4+dn-sm*.4)+'q'+f1(1.9*a)+' '+f1(sm*2.6)+' '+f1(3.8*a)+' 0');
      D.ear.setAttribute('cx',f1(-y*5.4)); D.ear.setAttribute('cy',1.4); D.ear.style.opacity=Math.abs(y)>.3?1:0;
      CURLS.forEach(function(q,i){ var e=D.curls[i], bx=q[0]-y*1.3*(q[1]>-6?1:.4), by=q[1]+(y>0?(q[0]<0?1.2:0):(q[0]>0?1.2:0)); e.setAttribute('cx',f1(y<0?-q[0]-y*1.3:bx)); e.setAttribute('cy',f1(by-hl*(.4+i*.12))); e.setAttribute('r',q[2]); });
      // a raised arm goes behind the head, so that it never crosses the face
      var raised=A.h[1]<S[1]-13&&A.h[0]-S[0]<12; if(raised!==D.raised){ D.raised=raised; if(raised) D.g.insertBefore(D.near,D.neck); else D.g.appendChild(D.near); }
      D.arm(d3(S,A.e,[mix(A.e[0],A.h[0],.86),mix(A.e[1],A.h[1],.86)])); put(D.hand,P(A.h));
      var lap=prop==='laptop'&&v.seat>.5&&v.t>40; D.lap.style.display=lap?'':'none'; D.prop.style.display=lap?'none':'';
      if(lap){ put(D.lap,P([L.k[0]*.34,L.k[1]*.34-6.4]),0); }
      var pa=prop==='roller'?180-A.a:prop==='laptop'?-(A.a-20):0; put(D.prop,P(A.h),pa);
      joints={near:P(A.h),far:P(A2.h),head:hd,hip:P(H),shoulder:sh,foot:P(L.a),foot2:P(L2.a),tip:(function(){ var h=P(A.h), b=pa; return [h[0]+2.4*cos(b)+19.2*sin(b),h[1]+2.4*sin(b)-19.2*cos(b)]; })()};
      svg.style.transform='translate3d('+(X-size).toFixed(2)+'px,'+(Y-1.2*size).toFixed(2)+'px,0) scale(1)';
      D.g.setAttribute('transform','scale('+(Math.abs(turn)<.12?.12*(dir):turn).toFixed(3)+' 1)');
    }
    men.push(M); if(io) io.observe(svg);
    if(rest()) M.pose(name,0); goal=rest()||goal||function(){ return now; };
    paint(performance.now(),.016); wake();
    return M;
  }
  return {mount:mount,poses:POSE,loops:LOOP,clips:ONCE,quiet:quiet};
})();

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
    sitfloor:{on:'seat',lean:-8,arm:[38,30],arm2:[44,30],leg:[128,104,0],leg2:[116,96,0]},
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
    wave:{lean:-2,head:-6,arm:[138,34],arm2:[4,12],leg:[-4,2],leg2:[7,4]},
    lean:{lean:-10,arm:[14,70],arm2:[22,76],leg:[14,2],leg2:[24,30,-30]},
    type:{on:'seat',lean:14,head:16,arm:[30,58],arm2:[36,54],leg:[84,80],leg2:[80,74]},
    sip:{lean:0,head:-6,arm:[38,112],arm2:[2,14],leg:[-3,2],leg2:[6,3]},
    sleep:{on:'seat',lean:20,head:44,arm:[24,34],arm2:[32,34],leg:[80,78],leg2:[74,74]},
    lie:{on:'seat',lean:-86,head:62,arm:[-150,-110],arm2:[-140,-110],leg:[128,104,0],leg2:[98,18]},
    read:{lean:2,head:18,arm:[34,72],arm2:[40,66],leg:[-3,2],leg2:[6,3]},
    cheer:{lean:-6,head:-14,arm:[158,10],arm2:[196,-8],leg:[8,4],leg2:[-10,4],sm:1},
    shrug:{lean:-2,head:8,arm:[26,84],arm2:[-26,-84],leg:[-3,2],leg2:[6,3]},
    think:{lean:2,head:10,arm:[42,126],arm2:[34,66],leg:[-3,2],leg2:[6,3]},
    peek:{on:'hands',lean:6,head:0,arm:[58,112],arm2:[50,120],leg:[12,24],leg2:[-6,20]},
    climb:{hip:[-9,34],lean:4,head:-18,arm:[158,14],arm2:[112,56],leg:[64,96,-10],leg2:[42,66,-10]},
    paint:{lean:-3,head:-14,arm:[122,14],arm2:[2,16],leg:[8,4],leg2:[-10,3]},
    tiptoe:{lean:10,head:4,arm:[44,70],arm2:[52,66],leg:[12,20,-34],leg2:[-12,12,-34]},
    slide:{on:'seat',lean:-26,head:10,arm:[120,12],arm2:[-60,-10],leg:[78,8],leg2:[70,14]}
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

  // ---------- the walk. p goes from 0 to 1 for two steps; one round takes STEP units of ground
  var STEP=66, RUN=118;
  function curve(l,p){ p=(p%1+1)%1; for(var i=1;i<l.length;i++) if(p<=l[i][0]) return mix(l[i-1][1],l[i][1],soft((p-l[i-1][0])/(l[i][0]-l[i-1][0]))); return l[l.length-1][1]; }
  var KNEE=[[0,4],[.12,13],[.34,4],[.5,26],[.68,60],[.88,18],[1,4]], TOE=[[0,16],[.08,0],[.36,0],[.52,-34],[.7,-26],[.9,8],[1,16]];
  var KNEER=[[0,18],[.14,34],[.34,20],[.5,58],[.7,112],[.9,46],[1,18]], TOER=[[0,8],[.1,0],[.3,-6],[.5,-46],[.72,-60],[.92,0],[1,8]];
  function walking(p,o){
    var c=Math.cos(p*2*Math.PI), q=p+.5, w=o||{};
    return row({lean:w.lean==null?4:w.lean,head:0,arm:w.arm||[-22*c+3,14-8*c],arm2:w.arm2||[22*c+3,14+8*c],leg:[23*c+1,curve(KNEE,p),curve(TOE,p)],leg2:[-23*c+1,curve(KNEE,q),curve(TOE,q)]});
  }
  function running(p){
    var c=Math.cos(p*2*Math.PI), q=p+.5;
    return row({lean:17,head:-8,arm:[-46*c+2,84-14*c],arm2:[46*c+2,84+14*c],leg:[40*c+8,curve(KNEER,p),curve(TOER,p)],leg2:[-40*c+8,curve(KNEER,q),curve(TOER,q)],up:3+4*Math.cos(p*4*Math.PI+2.4)});
  }

  // ---------- clips. Loops: a function of seconds. One-shots: how long, then [when, pose], ending in the pose he keeps
  function wob(t,s,a){ return Math.sin(t*2*Math.PI/s)*a; }
  var LOOP={
    idle:function(t){ return row(but('stand',{lean:1+wob(t,3.6,.7),arm:[-4+wob(t,3.6,1.6),12],arm2:[8+wob(t,3.6,1.4),14]})); },
    swing:function(t){ return row(but('sit',{lean:4+wob(t,3.4,1.4),leg:[80,74+wob(t,1.9,17)],leg2:[74,70+wob(t+.95,1.9,17)]})); },
    walk:function(t){ return walking(t*.95); },
    run:function(t){ return running(t*1.7); },
    climbing:function(t){ var a=wob(t,1.1,1); return climbs(a); },
    painting:function(t){ var a=wob(t,1.6,1); return row(but('paint',{lean:-3+a*3,arm:[122+a*26,14+a*6]})); },
    typing:function(t){ return row(but('type',{arm:[30+wob(t,.31,2.4),58],arm2:[36+wob(t+.1,.27,2.4),54],head:16+wob(t,4,2)})); },
    waving:function(t){ return row(but('wave',{arm:[140+wob(t,.62,7),34+wob(t,.62,20)]})); },
    snoring:function(t){ return row(but('sleep',{lean:20+wob(t,3.8,2.6),head:44+wob(t,3.8,3)})); },
    pulling:function(t){ var a=wob(t,1.5,1); return row(but('pull',{lean:-20-a*9,arm:[64-a*6,24+a*16],arm2:[78-a*6,16+a*16]})); },
    pushing:function(t){ var w=walking(t*.7,{lean:26,arm:[74,18],arm2:[84,14]}); w[1]=-14; return w; },
    dangling:function(t){ return row(but('hang',{lean:wob(t,2.2,7),leg:[4+wob(t+.2,2.2,12),14],leg2:[-6+wob(t+.35,2.2,12),20]})); },
    trembling:function(t){ var a=wob(t,.13,1), b=wob(t,.9,1); return row(but('hold',{lean:a*.8+b*2,head:4+a,arm:[156+a*1.6,24+a*2],arm2:[196-a*1.6,-22-a*2],leg:[18+a,22+b*4],leg2:[-16-a,16-b*4]})); }
  };
  function climbs(a){ return row(but('climb',{hip:[-9,34-Math.abs(a)*3],lean:4+a*3,arm:[136+a*24,34-a*22],arm2:[136-a*24,34+a*22],leg:[54+a*16,84+a*20,-10],leg2:[54-a*16,84-a*20,-10]})); }
  var ONCE={
    climbon:[2100,[0,'hang'],[.1,but('hang',{leg:[-14,26],leg2:[-20,34],lean:6})],[.24,but('hang',{leg:[34,30],leg2:[24,40],lean:-4})],
      [.46,{on:'hands',lean:8,head:-8,arm:[52,122],arm2:[46,126],leg:[40,60],leg2:[14,50]}],[.66,{on:'hands',lean:22,head:-4,arm:[14,4],arm2:[22,4],leg:[10,26],leg2:[-8,36]}],
      [.84,{on:'seat',lean:-12,head:0,arm:[-22,-4],arm2:[30,14],leg:[112,60],leg2:[60,70]}],[1,'sit']],
    sitdown:[760,[0,'stand'],[.35,{lean:30,head:-8,arm:[-20,10],arm2:[-10,10],leg:[60,88],leg2:[50,84]}],[.8,but('sit',{lean:-8})],[1,'sit']],
    standup:[760,[0,'sit'],[.3,{on:'seat',lean:36,head:-10,arm:[-24,10],arm2:[-16,10],leg:[96,120],leg2:[86,112]}],[.66,{lean:24,arm:[-10,16],arm2:[0,16],leg:[50,76],leg2:[34,66]}],[1,'stand']],
    jump:[820,[0,'stand'],[.24,{lean:28,arm:[-50,10],arm2:[-44,10],leg:[58,90],leg2:[50,88]}],[.5,{lean:4,head:-8,arm:[140,10],arm2:[150,10],leg:[10,16,-40],leg2:[-14,26,-40],up:30}],[.74,{lean:8,arm:[60,20],arm2:[70,20],leg:[24,30],leg2:[8,34],up:4}],[.84,{lean:26,arm:[10,20],arm2:[20,20],leg:[52,82],leg2:[44,78]}],[1,'stand']],
    land:[620,[0,{lean:6,arm:[110,14],arm2:[120,14],leg:[16,20,-20],leg2:[-6,28,-20]}],[.28,{lean:36,head:-10,arm:[24,20],arm2:[34,20],leg:[72,108],leg2:[58,100]}],[.6,{lean:14,arm:[4,16],arm2:[14,16],leg:[24,36],leg2:[16,30]}],[1,'stand']],
    hop:[460,[0,'stand'],[.25,{lean:12,arm:[-20,14],arm2:[-12,14],leg:[34,52],leg2:[28,48]}],[.55,{lean:4,arm:[30,20],arm2:[40,20],leg:[14,20,-26],leg2:[-6,20,-26],up:11}],[.82,{lean:12,arm:[0,14],arm2:[10,14],leg:[30,46],leg2:[24,42]}],[1,'stand']],
    nod:[620,[0,'stand'],[.25,but('stand',{head:18})],[.5,but('stand',{head:-2})],[.75,but('stand',{head:14})],[1,'stand']],
    kick:[640,[0,'stand'],[.34,{lean:10,arm:[30,20],arm2:[-30,16],leg:[-34,58,-30],leg2:[2,8]}],[.52,{lean:-12,arm:[-30,20],arm2:[40,20],leg:[62,4,20],leg2:[-2,6]}],[1,'stand']],
    dust:[1100,[0,'read'],[.16,{lean:4,head:14,arm:[40,64],arm2:[30,80]}],[.32,{lean:4,head:14,arm:[30,80],arm2:[40,64]}],[.48,{lean:4,head:14,arm:[40,64],arm2:[30,80]}],[.64,{lean:4,head:10,arm:[30,80],arm2:[40,64]}],[1,'stand']],
    stretch:[1700,[0,'stand'],[.35,{lean:-10,head:-22,arm:[168,8],arm2:[186,-6],leg:[2,2,-22],leg2:[-3,2,-22]}],[.62,{lean:-12,head:-24,arm:[172,4],arm2:[190,-4],leg:[2,2,-26],leg2:[-3,2,-26]}],[1,'stand']]
  };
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

  // ---------- the ground under a step. The walk says how the legs swing; here the foot that is down stays on its spot, whatever they say
  function sole(F){ return SOLE*cos(F)+Math.max(3*sin(F),-7.6*sin(F)); }                       // from the ankle down to the ground
  function roll(F){ return SOLE*sin(F)+(F<0?7.6*cos(F)-7.6:3-3*cos(F)); }                      // and how far the ankle is from its flat place, over heel or toe
  function soil(kind){                                         // half: the ground of one step, mid: where the legs pass each other
    var L=kind==='run'?RUN:STEP; return {half:L/2,mid:kind==='run'?0:L/4,p:function(g){ return g/L; }};
  }
  var EDGE={};
  function gait(p,a){                                          // a: how big the steps are, 1 is a full one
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
        if(name!=='stride'){ by=move&&(name==='walk'||name==='run'); begin(Math.max(120,Math.min(260,need(now,gait(.25))))); name='stride'; if(!by) gone=S.mid; way=dir; ext=M._d=d; }
        by=d-M._d; M._d=d;
        if((d-ext)*way>0) ext=d; else if((ext-d)*way>size*.09){ way=-way; ext=d; }      // a small step back is only a step back
        if(dir!==way&&ext===d&&by) M.face(way);
        by=by*dir/s; gone+=Math.abs(by)>S.half*.5?S.half*.5*(by>0?1:-1):by;                   // faster than legs can go: they do what they can
        var r=gait(S.p(gone)); goal=function(){ return r; }; if(quiet) now=r; touched(); return M;
      },
      scrub:function(c,k){
        var r=ONCE[c]?at(ONCE[c],k):LOOP[c]?c==='walk'?gait(k):c==='run'?running(k):c==='climbing'?climbs(Math.sin(k*2*Math.PI)):LOOP[c](k):named(c);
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
      goal=function(){ return kind==='run'?running(S.p(gone)):gait(S.p(gone),amp); };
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
      put0();
      D.g.setAttribute('transform','scale('+wide().toFixed(3)+' 1)');
    }
    men.push(M); if(io) io.observe(svg);
    now=first(name); settleIn(now,0); paint(performance.now(),.016); wake();
    return M;
  }
  return {mount:mount,poses:POSE,loops:LOOP,clips:ONCE,quiet:quiet};
})();

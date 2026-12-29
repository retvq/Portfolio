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

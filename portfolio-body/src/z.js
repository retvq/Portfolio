// Body z, "Next, please".
// One thin line is a stage. The little man (man.js) carries the work in, one window at a time, puts it down, wipes his hands
// and waits. "Next, please", a tap on the window, a swipe or an arrow key, and he takes it away to the left and comes back from
// the right with the next one. Every project has its own way of coming in. Below it: the seven names as a plain list (tap one and
// he goes and gets that one), a few plain sentences, and the end of the line, where he sits down.
//
// How he moves: a scene is a generator (come, settle, go) that hands out one movement after the other, each [ms, f]. f gets 0 to 1 and
// writes numbers down: B for his body, V for the window. draw() turns them into a pose and a transform, once per picture. So his hands
// are always exactly on the window, his feet on the line, and a hurry is nothing but a faster clock.
(function(){

  // in the order of their entrance. how: the way he brings it. k: how large it is
  var SHOW=[
    {id:'meetingiq',set:'-calm-b',sky:'white',how:'over',t:'It writes everyone on the call their own minutes. I made it alone.'},
    {id:'utilpulse',set:'-calm-b',sky:'day',how:'push',t:'About 100 people use it every day. You can tell by the weight.'},
    {id:'crm',set:'-calm',sky:'gold',how:'rope',n:'Real estate CRM',t:'A client was on Salesforce. I rebuilt one screen in Frappe, and that settled it.'},
    {id:'utildraw',set:'-calm',sky:'dawn',how:'back',t:'Say what you need drawn. Three flowcharts come back, and you pick one.'},
    {id:'devhack',set:'-calm-b',sky:'night',how:'tip',t:'A 36-hour hackathon. Our college had none, so three of us made it.'},
    {id:'sih',set:'-calm-b',sky:'dusk',how:'late',n:'Smart India',t:'A national hackathon. I came in late, as a substitute, and we won.'},
    {id:'rag',set:'-calm-b',sky:'white',how:'arm',k:.52,t:'Ask a PDF something. It answers, and shows you where it looked.'}
  ];
  function project(p){ return WORK.filter(function(w){ return w.id===p.id; })[0]; }
  function short(p){ return p.n||project(p).n; }

  function piece(p,i){
    return '<div class="z-w" data-i="'+i+'">'+(p.how==='tip'?'<u class="z-glow"></u>':'')+
      '<div class="z-p">'+Site.sky(p.sky,0)+'<div class="z-m" data-cover="'+p.id+p.set+'"></div></div></div>';
  }

  // ---- small sums
  function clamp(x,a,b){ return x<a?a:x>b?b:x; }
  function soft(k){ return k*k*(3-2*k); }
  function into(k){ return k*k; }
  function out(k){ return 1-(1-k)*(1-k); }
  function line(k){ return k; }
  function deg(r){ return r*180/Math.PI; }

  BODIES.z={
    n:'Next, please',
    d:'One line is the stage. He carries the work in.',

    html:function(){
      return '<section class="z-a" id="work" data-off="60">'+
          '<div class="z-st" aria-hidden="true"><div class="z-fl"><i class="z-line"></i>'+SHOW.map(piece).join('')+
            '<svg class="z-rope" style="display:none"><path/></svg></div></div>'+
          '<div class="z-u"><div class="z-tx" aria-live="polite"><h2><button class="z-n" data-story="'+SHOW[0].id+'">'+short(SHOW[0])+'</button></h2><p class="z-s">'+SHOW[0].t+'</p></div>'+
          '<button class="z-next">Next, please'+Site.ico.arr+'</button></div></section>'+
        '<section class="z-b"><p class="z-s">Or ask for one by name.</p><ul class="z-l">'+
          SHOW.map(function(p,i){ return '<li><button data-i="'+i+'"'+(i?'':' aria-current="true"')+'>'+project(p).n+'</button></li>'; }).join('')+'</ul></section>'+
        '<section class="z-c" id="approach" data-off="0"><p class="z-t rv">I ask where it goes before I pick it up.</p>'+
          '<p class="z-s rv">An hour of questions weighs less than a week of the wrong work.</p></section>'+
        '<section class="z-d"><p class="z-s rv">On weekdays I’m at L&amp;T Finance for Utilitarian Labs. Loan papers, mostly.</p>'+
          '<p class="z-s rv">Two national hackathon wins: Smart India in 2024, Smart Agro in 2023.</p>'+
          '<p class="z-s rv">I’ve spoken at Microsoft Season of AI twice, and hosted three international IEEE conferences.</p></section>'+
        '<section class="z-e"><p class="z-t rv">That’s all I can carry.</p><div class="z-st2" aria-hidden="true"><i class="z-line"></i></div></section>';
    },

    init:function(R){
      function q(s){ return R.querySelector(s); }
      function all(s){ return [].slice.call(R.querySelectorAll(s)); }
      var quiet=Covers.quiet, floor=q('.z-fl'), wins=all('.z-w'), tx=q('.z-tx'), name=q('.z-n'), words=q('.z-tx .z-s'), rope=q('.z-rope'), names=all('.z-l button');
      var man=null, timers=[], cur=0, want=0, begun=false, gone=false;
      function later(f,ms){ var t=setTimeout(f,ms); timers.push(t); return t; }

      // ---- the stage: W wide, the line at H, he is S tall, the window w by h and stands at x0
      var W,H,S,w,h,x0;
      function measure(){
        var a=floor.getBoundingClientRect(), b=wins[0];
        W=floor.clientWidth; H=floor.clientHeight; w=b.offsetWidth; h=b.offsetHeight;
        S=parseFloat(getComputedStyle(floor).fontSize); q('.z-a').setAttribute('data-off',innerWidth<761?60:78); x0=Math.round(tx.getBoundingClientRect().left-a.left);
      }

      // ---- his body and the window, as numbers
      var B={x:0,g:0,walk:0,len:.44,lift:.07,hip:.97,sp:.06,lean:0,head:0,a1:4,a2:12,b1:-4,b2:10}, hands=null, free=true;
      var V={x:0,y:0,r:0,k:1,sw:0,vs:0,vx:0,ox:0}, el=null, tow=null;

      // legs: from where the feet are to the angles of thigh and knee. Lengths in parts of his height
      var A=.21, C=.21, ANK=.026, UPPER=.28, ARM=.262;      // thigh, shin, ankle, back, arm: he is 100 tall (man.js)
      function leg(fx,fy,hip){
        var y=hip-fy, d=clamp(Math.sqrt(fx*fx+y*y),.02,A+C-.0015), a=Math.atan2(fx,y);
        var t=a+Math.acos(clamp((A*A+d*d-C*C)/(2*A*d),-1,1)), n=Math.PI-Math.acos(clamp((A*A+C*C-d*d)/(2*A*C),-1,1));
        return [deg(t),deg(n)];
      }
      // one foot of a walk. f 0: the heel comes down in front. .6: the toes leave the ground behind. Gives the ankle, and how the foot is turned
      function foot(f,len,lift){
        var a=len*.6, u, r, x, y=0; f-=Math.floor(f);
        if(f<.6){ u=f/.6; x=a-2*a*u; r=u<.12?14*(1-u/.12):u>.6?-38*soft((u-.6)/.4):0; }
        else { u=(f-.6)/.4; x=-a+2*a*soft(u); y=lift*Math.sin(Math.PI*Math.pow(u,.8)); r=u<.75?-38+44*soft(u/.75):6+8*(u-.75)*4; }
        var s=Math.sin(Math.abs(r)*Math.PI/180), c=Math.cos(r*Math.PI/180);
        return [x+(r<0?.076*(1-c):0),y+ANK*c+(r<0?.076:.03)*s,r];
      }
      function hips(){ return (A+C+ANK)*B.hip+B.walk*.011*Math.cos(2*Math.PI*(B.g-.55)); }
      function top(){ return S*(hips()+UPPER*Math.cos(B.lean*Math.PI/180)+.235); }          // as high as his hands reach, with something in them
      function pose(){
        var hip=hips(), f1=foot(B.g/2,B.len,B.lift), f2=foot(B.g/2+.5,B.len,B.lift), k=B.walk;
        function one(f,sp){ return leg(f[0]*k+sp*(1-k),f[1]*k+ANK*(1-k),hip).concat(f[2]*k); }
        return {on:'feet',lean:B.lean,head:B.head,arm:[B.a1,B.a2],arm2:[B.b1,B.b2],leg:one(f1,B.sp),leg2:one(f2,-B.sp)};
      }

      // the window: V.x is the middle of its lower edge, V.y how high it is, V.r how far it leans
      function edge(x){ return V.y-Math.tan((V.r+V.sw)*Math.PI/180)*(x-V.x); }
      function tilt(xl,yl,xh,yh){                      // left corner here, and under his hands there
        var r=Math.atan2(yh-yl,xh-xl), m=w*V.k/2; V.r=-deg(r); V.x=xl+m*Math.cos(r); V.y=yl+m*Math.sin(r);
      }
      function draw(){
        if(!man||!man._tick) hang();
        if(!man||free) return;
        man.place(B.x,H); man.pose(B.run?Man.loops.run(B.run/1.7):pose(),0);
        var p=hands&&hands(); man.reach(p?{near:p[0],far:p[1]}:null);
        if(tow){ rope.style.display=''; tow(rope.firstChild,p); } else rope.style.display='none';
      }
      function hang(){                                // while it stands and shakes, a corner stays on the line
        var up=V.y<2?Math.abs(Math.sin(V.sw*Math.PI/180))*w*V.k/2:0;
        if(el) el.style.transform='translate3d('+(V.x-w/2).toFixed(2)+'px,'+(-V.y-up).toFixed(2)+'px,0) rotate('+(V.r+V.sw).toFixed(3)+'deg) scale('+V.k+')';
      }
      function under(d){ return function(){ var a=B.x-d-S*.13, b=B.x-d+S*.13, e=V.x+w*V.k/2-4; a=Math.min(a,e-S*.2); b=Math.min(b,e); return [[a,H-edge(a)],[b,H-edge(b)]]; }; }

      // ---- one movement: where the numbers go, and what else happens on the way
      function move(ms,to,f,ease){
        var a=null; ease=ease||soft;
        return [ms,function(k){
          var e=ease(k), i; if(!a){ a={}; for(i in to) a[i]=B[i]; }
          for(i in to) B[i]=a[i]+(to[i]-a[i])*e;
          if(f) f(e,k);
        }];
      }
      // walking: the legs go as far as he goes
      function walk(x,speed,f,ease,to){
        var a=B.x, g=B.g, d=x-a, m=null; ease=ease||line;
        return [Math.abs(d)/(speed*S)*1000,function(k){
          var i; if(!m){ m={}; for(i in to) m[i]=B[i]; }
          for(i in to) B[i]=m[i]+(to[i]-m[i])*soft(Math.min(1,k*3));
          B.x=a+d*ease(k); B.g=g+Math.abs(B.x-a)/(B.len*S); if(f) f(k);
        }];
      }
      // while he stands about he is his own man (the figure's poses and clips)
      function own(ms,f,wait){ var done=false; return [ms,function(){ if(done) return; done=true; free=true; if(man){ man.reach(null); man.alive(true); f(); } },wait]; }
      function mine(ms){ var done=false; return [ms||0,function(k){ if(!done){ done=true; free=true; if(man){ man.alive(false); man.face(-1); man.reach(null); man.place(B.x,H,ms||0); man.pose(pose(),ms||0); } } if(k>=1) free=false; }]; }

      // ---- the ways of coming in
      var HOW={
        over:{v:1.75,hip:.9,lean:5,head:8,len:.34,lift:.05,sway:1.1},
        back:{v:1.35,hip:.84,lean:48,head:-16,len:.3,lift:.045,sway:.9,hold:.655,dx:-.13},
        tip: {v:1.05,hip:.86,lean:2,head:4,len:.27,lift:.13,sway:.3,low:1.6},
        late:{v:3.3,hip:.9,lean:16,head:0,len:.36,lift:.12,sway:1.6,run:1},
        arm: {v:1.5,hip:.97,lean:0,head:0,len:.34,lift:.05,sway:.5,hold:.45,bow:32}
      };
      var REST=.3;                                       // so far from the window he stands when it is down
      function* come(){
        var p=SHOW[cur], o=HOW[p.how]||HOW.over, k=p.k||1, m=w*k, end, X, f;
        el=wins[cur]; V.k=k; V.sw=V.vs=V.vx=0; el.style.transform='translate3d(-200vw,0,0)'; el.classList.add('on'); Covers.hold(el.querySelector('.win'),false); say(want); hurry=false;
        end=x0+m+S*REST; free=false; tow=null; if(man){ man.alive(false); man.face(-1); man.el.style.zIndex=''; }
        B.g=.2; B.sp=.07; B.head=0; B.a1=2; B.a2=14; B.b1=6; B.b2=12; B.walk=1;

        if(p.how==='push'){                              // the heavy one: a shove, a breath, a shove
          B.x=W+m+S*.42; B.hip=.86; B.lean=34; B.head=-20; B.len=.3; B.lift=.04; V.y=0; V.r=0;
          hands=function(){ var x=V.x+m/2, y=H-S*.6; return [[x+1,y],[x+1,y-S*.09]]; };
          X=Math.max(W-S*.15,x0+m+S*.42);
          yield walk(X,6.5,function(){ V.x=B.x-S*.42-m/2; },out);
          yield move(170,{walk:0}); B.walk=1;
          f=X-(x0+m+S*.42);
          yield walk(X-f,Math.max(.3,Math.min(2,f/S/1.15)),function(){ V.x=B.x-S*.42-m/2; },function(t){ var n=Math.max(2,Math.round(f/(S*1.25))); return t-Math.sin(2*Math.PI*n*t)/(2*Math.PI*n)*.9; });
          V.x=x0+m/2;
          if(want!==cur) return;
          yield move(260,{lean:16,head:10,walk:0,hip:.92});
          yield move(480,{lean:22,head:26});             // that was heavy
          hands=null;
          yield move(320,{lean:-2,head:-4,hip:.985});
          return;
        }
        if(p.how==='rope'){                              // he is in front, the window follows
          B.x=W+S*.2; B.hip=.88; B.lean=33; B.head=-14; B.len=.31; B.lift=.045; V.y=0; V.r=0;
          var gap=S*.8, slack=0; hands=function(){ return [[B.x+S*.05,H-S*.47],[B.x+S*.02,H-S*.46]]; };
          tow=function(path,h){ var a=h[1], b=[V.x-m/2+3,H-S*.42], c; b=[b[0]+(a[0]-b[0])*slack,b[1]+(a[1]-b[1])*slack]; c=[(a[0]+b[0])/2,(a[1]+b[1])/2+3+slack*9]; path.setAttribute('d','M'+a+'Q'+c+' '+b); };
          yield walk(Math.max(x0-gap,S*.5),1.7,function(){ V.x=B.x+gap+m/2; });
          f=V.x; if(f-x0-m/2>1) yield move(520,{lean:20},function(e){ V.x=f+(x0+m/2-f)*e; });
          yield move(180,{walk:0,lean:16,head:0});
          yield move(240,{lean:-2,hip:.985},function(e){ slack=e; });
          tow=null; hands=null;
          if(want!==cur) return;
          if(man) man.face(1);                           // back to his side
          yield walk(end,2.5,null,function(k){ return k*.5+soft(k)*.5; },{walk:1,lean:4,hip:.95,len:.38});
          yield move(120,{walk:0});
          if(man){ man.el.style.zIndex=''; man.face(-1); }
          yield move(200,{});
          return;
        }

        // over his head, on his back, on tiptoe, late, or under his arm: he is under it, and it moves with his steps
        B.hip=o.hip; B.lean=o.lean; B.head=o.head; B.len=o.len; B.lift=o.lift; B.x=W+S*.25; hands=under((o.dx||0)*S);
        var xs=B.x, off0=Math.max(0,m/2-S*.42), off=off0;
        var hold=function(){ return o.hold?S*(o.hold+hips()-(A+C+ANK)*o.hip):B.run?H-man.point('shoulder')[1]+S*.235:top(); };
        var bob=function(){ off=off0*(1-soft(clamp((xs-B.x)/(2.2*off0+1),0,1))); V.r=o.sway*Math.sin(Math.PI*B.g-.8)+3*off/(off0+1); V.x=B.x+off; V.y=hold()-Math.tan(V.r*Math.PI/180)*off; if(o.run) B.run=B.x/(-1.18*S); };
        if(o.run){                                       // late: he runs, his heels brake, and it drops behind him
          X=x0+m/2;
          yield walk(X+S*.75,o.v,bob);
          B.run=0; if(want!==cur) return;
          yield walk(X,2.1,function(k){ V.x=B.x+off*(1-k); V.y=hold(); V.r=0; },out,{walk:0,lean:-20,head:12,hip:.8,sp:.15});
          yield move(150,{lean:4,hip:.9,sp:.08},function(){ V.y=hold(); });
          hands=null; f=V.y; B.a1=165; B.a2=6; B.b1=178; B.b2=4;
          yield move(230,{lean:26,hip:.72,head:18,a1:120,a2:100,b1:112,b2:112},function(e,k){ V.y=f*(1-k*k); });
          V.y=0; V.vs=34;
          yield move(420,{});                            // is it still in one piece?
          yield move(240,{lean:2,hip:.985,head:-8,a1:2,a2:14,b1:6,b2:12});
          if(want!==cur) return;
          if(man) man.face(1);
          yield walk(end,1.9,null,soft,{walk:1,lean:4,hip:.96,head:0});
          yield move(110,{walk:0});
          if(man) man.face(-1);
          yield move(180,{});
          return;
        }
        yield walk(end+S*.45,o.v,bob);
        if(want!==cur) return;                           // you are ahead of him: he does not even stop
        yield walk(end+S*.1,o.v*.66,bob,out);
        // forward and down: its front corner first, then he lets the rest after it
        var slow=o.low||1, xl=V.x-m/2, y0=V.y, r0=V.r;
        yield move(130,{walk:0,hip:o.hip-.05},function(e){ V.r=r0*(1-e); V.y=hold()-Math.tan(V.r*Math.PI/180)*off; });
        y0=V.y;
        yield move(clamp(2.3*(xl-x0),430,900)*slow,{x:end,lean:o.lean+(o.bow||6),hip:o.bow?.86:.92,head:0},function(e){ var x=xl+(x0-xl)*e; tilt(x,y0*(1-into(e)),Math.min(B.x-S*.1,x+m-3),hold()); });
        var y1=hold();
        yield move(400*slow,{lean:72,hip:.5,head:-34,sp:.13},function(e){ tilt(x0,0,x0+m-3,y1*(1-e)+1); },o.low?soft:function(k){ return k*k*(1.6-.6*k); });
        V.r=0; V.y=0; V.x=x0+m/2; if(slow===1) V.vs=-14;
        yield move(130,{});
        hands=null;
        yield move(360,{lean:-2,hip:.985,head:0,sp:.05});
      }

      // ---- down it is. He wipes his hands, shows it, leans on it, waits
      function* settle(){
        var right=V.x+w*V.k/2, high=h*V.k, x=right-S*.34, a, b;
        yield own(1150,function(){ man.play('dust'); },'cut'); if(want!==cur) return;
        yield own(1500,function(){ man.pose('point',260); },'cut'); if(want!==cur) return;
        yield own(8500,function(){ man.face(1); man.place(right+S*.125,H,380); man.pose('lean',420); },'cut'); if(want!==cur) return;
        // nobody asks for anything: up he goes, and sits on it
        yield own(420,function(){ man.face(-1); man.place(right+S*.16,H,260); man.pose({lean:-4,head:-24,arm:[150,16],arm2:[120,40],leg:[-3,2],leg2:[6,3]},300); });
        a=H-S*.9; b=H-high+S*.1;
        yield own(230,function(){ man.place(right+S*.02,a,230); man.scrub('climbing',0); });          // his hands have it before his feet leave the line
        yield [Math.max(300,(a-b)/(S*1.25)*1000),function(k){ man.place(right+S*.02,a+(b-a)*k); man.scrub('climbing',(a-b)*k/(S*.62)); }];
        high1=true;
        yield own(2150,function(){ man.place(x,H-high,240); man.play('climbon',{into:200}); });
        yield own(1e9,function(){ },'wait');
      }
      var high1=false;                                    // he is up there
      function* jump(at){
        var x=man?man.at.x:at, y=H-h*V.k; high1=false; done=false;
        var done; yield [300,function(k){ if(!done){ done=true; free=true; if(man){ man.reach(null); man.play('land',{ms:1000,into:80}); } } if(man) man.place(x+(at-x)*k,y+(H-y)*k*k); }];
        yield [330,function(){}];
      }

      // ---- away with it: a sigh, under it, up, and off to the left
      function* go(){
        var m=w*V.k, xl=V.x-m/2, at=xl+m+S*REST, y1;
        tow=null; hands=null; B.run=0; B.x=at; B.walk=0; B.lean=2; B.head=0; B.hip=.985; B.sp=.06; B.a1=2; B.a2=14; B.b1=6; B.b2=12;
        if(high1) yield* jump(at);
        yield mine(190);
        yield move(300,{lean:9,head:24,hip:.95,a1:10,b1:14},null,out);             // well
        yield move(250,{lean:72,head:-34,hip:.5,sp:.13});
        hands=under(S*.1);
        yield move(120,{hip:.46});
        yield move(380,{lean:4,head:0,hip:.92,sp:.08},function(e){ tilt(xl,0,xl+m-3,1+(top()-1)*e); });
        B.len=.34; B.lift=.055; hands=under(0);
        yield walk(xl+m*.64,2,function(t){ y1=top(); tilt(xl,y1*soft(t),Math.min(B.x+S*.02,xl+m-3),y1); },soft,{walk:1,hip:.88,lean:7,head:8});
        var g0=B.g;
        tx.classList.add('z-off');
        var off=V.x-B.x, on=function(){ V.x=B.x+off; V.y=top(); V.r=1.1*Math.sin(Math.PI*(B.g-g0)); };
        yield walk(-S*.4,2.2,on,function(t){ return t*(.7+.3*t); },{len:.39});
        if(m/2+off>S*.4) yield walk(-m/2-off-4,5,on);                                 // he is out of sight: the rest follows quickly
      }

      function* play(){
        for(;;){
          yield* come();
          if(V.y<2||want===cur){ if(want===cur) yield* settle(); yield* go(); }        // it stands. Else he is still under it
          else yield* away();
          put(el); cur=want; yield [140,function(){}];
        }
      }
      // you asked for another one while he was still bringing this one: he just carries on, out on the other side
      function* away(){ var y=V.y, off=V.x-B.x; tx.classList.add('z-off'); if(man) man.face(-1); yield walk(-Math.max(w*V.k/2,S*.4)-4-Math.max(0,off),2.6,function(){ V.x=B.x+off; V.y=y; },line,{walk:1}); }
      function put(e){ if(!e) return; e.classList.remove('on'); Covers.hold(e.querySelector('.win'),true); }

      // ---- the words under the line
      var said=0;
      function mark(i){ names.forEach(function(b,n){ if(n===i) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); }); }
      function say(i){
        mark(i); if(said===i){ tx.classList.remove('z-off'); return; } said=i;
        var p=SHOW[i], set=function(){ if(said!==i) return; name.textContent=short(p); name.setAttribute('data-story',p.id); words.textContent=p.t; tx.classList.remove('z-off'); };
        if(quiet) set(); else { tx.classList.add('z-off'); later(set,230); }
      }

      // ---- the clock
      var scene=null, now=null, t=0, last=0, rush=1, hurry=false;
      function next(){ var n=scene.next(); now=n.done?null:n.value; }
      function frame(n){
        if(gone||quiet) return false;
        if(!ended&&man&&end2.getBoundingClientRect().bottom<innerHeight*.94) finale();
        if(!begun){ var r=floor.getBoundingClientRect(); if(r.bottom>innerHeight||r.bottom<0) return false; begun=true; scene=play(); next(); last=n; }
        var dt=Math.min(48,Math.max(0,n-last)); last=n;
        rush+=((hurry?1.8:1.08)-rush)*Math.min(1,dt/200);
        t+=dt*rush;
        for(var i=0;now&&i<9;i++){
          if(now[2]&&want!==cur){ now[1](1); next(); t=0; continue; }             // he was only waiting
          if(t<now[0]){ now[1](t/now[0]); break; }
          t-=now[0]; now[1](1); next();
        }
        // the window swings a little after him, like anything one carries
        var ax=0, v=dt?(V.x-V.ox)/dt*1000:0; if(dt){ ax=clamp((v-V.vx)/dt*1000,-3000,3000); V.vx=v; V.ox=V.x; }
        var s=dt/1000; V.vs+=(-190*V.sw-11*V.vs+(V.y>2?ax*.010:0))*s; V.sw+=V.vs*s; if(V.y<2) V.sw=V.sw>0?V.sw*.6:V.sw;
        draw();
        return !(now&&now[2]==='wait')||Math.abs(V.vs)>.05||Math.abs(V.sw)>.01;
      }
      function ask(i){
        want=(i+SHOW.length)%SHOW.length;
        if(quiet||!man){ if(want!==cur){ put(wins[cur]); cur=want; still(); } return; }
        if(!begun) cur=want;
        else { mark(want); if(now&&!now[2]) hurry=true; }
        last=performance.now(); Site.kick();
      }
      // without motion, or without him: the window stands there, and so does he
      function still(){
        var p=SHOW[cur]; el=wins[cur]; V.k=p.k||1; V.x=x0+w*V.k/2; V.y=V.r=V.sw=0; free=true; el.classList.add('on'); Covers.hold(el.querySelector('.win'),false); say(cur); draw();
        if(man){ man.face(1); man.place(x0+w*V.k+S*.125,H); man.pose('lean',0); hang(); }
      }

      // ---- the last scene: he walks to the end of the line and sits down on it
      var last2=null, end2=q('.z-st2'), ended=false;
      function finale(){
        var s2=S, y=end2.clientHeight-S*.62, x=end2.clientWidth;
        ended=true; last2=Man.mount(end2,{x:quiet?x:-s2*.4,y:y,size:s2,dir:1,pose:quiet?'sit':'stand'}); if(quiet) return;
        last2.walk(x-S*.02,{speed:S*1.5}).then(function(ok){ return ok&&last2.wait(260); }).then(function(ok){ if(ok) last2.play('sitdown'); });
      }

      // ---- what you can do
      function onClick(e){
        var b=e.target.closest('.z-l button');
        if(b){ ask(+b.dataset.i); Site.go('work'); }
        else if(e.target.closest('.z-next')||e.target.closest('.z-w')) ask(want+1);
      }
      var x1=0,y1=0,down1=false;
      function onStart(e){ var c=e.touches[0]; down1=e.touches.length===1; x1=c.clientX; y1=c.clientY; }
      function onEnd(e){ if(!down1) return; var c=e.changedTouches[0], dx=c.clientX-x1, dy=c.clientY-y1; down1=false; if(Math.abs(dx)>44&&Math.abs(dx)>1.6*Math.abs(dy)) ask(want+(dx<0?1:-1)); }
      function onKey(e){
        if((e.key!=='ArrowRight'&&e.key!=='ArrowLeft')||e.altKey||e.metaKey||e.ctrlKey||Story.isOpen()) return;
        if(e.target.closest&&e.target.closest('input,textarea,#sw')) return;
        var r=q('.z-a').getBoundingClientRect(); if(r.bottom<innerHeight*.35||r.top>innerHeight*.6) return;
        e.preventDefault(); ask(want+(e.key==='ArrowRight'?1:-1));
      }
      R.addEventListener('click',onClick); q('.z-a').addEventListener('touchstart',onStart,{passive:true}); q('.z-a').addEventListener('touchend',onEnd,{passive:true}); document.addEventListener('keydown',onKey);

      // ---- beginnings
      Site.wire(R); measure();
      wins.forEach(function(e){ Covers.hold(e.querySelector('.win'),true); });
      if(window.Man&&Man.mount){
        man=Man.mount(floor,{x:-200,y:H,size:S,dir:-1,pose:'stand'});
        var tick=man._tick; if(tick) man._tick=function(n,odd){ var r=tick.call(man,n,odd); hang(); return r; };      // the window moves in the very moment he does
      }
      if(quiet||!man) still();
      if(quiet&&man) finale();

      return {frame:frame,
        size:function(){
          var old=[W,H,S,w,h,x0].join(); measure(); if(old===[W,H,S,w,h,x0].join()) return;           // a phone's address bar comes and goes: nothing to do
          if(man) man.resize(S);
          if(last2){ last2.resize(S); last2.place(end2.clientWidth,end2.clientHeight-S*.62); }
          if(quiet||!man) return still();
          if(begun&&now&&now[2]){ V.x=x0+w*V.k/2; B.x=x0+w*V.k+S*REST; man.place(high1?B.x-S*(REST+.34):B.x,high1?H-h*V.k:H); if(!high1&&now[0]===8500) man.pose('stand',200); hang(); }
        },
        kill:function(){ gone=true; timers.forEach(clearTimeout); R.removeEventListener('click',onClick); q('.z-a').removeEventListener('touchstart',onStart); q('.z-a').removeEventListener('touchend',onEnd); document.removeEventListener('keydown',onKey); if(man) man.kill(); if(last2) last2.kill(); }};
    }
  };
})();

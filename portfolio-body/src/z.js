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
    {id:'crm',set:'-calm',sky:'gold',how:'rope',n:'Real estate CRM',t:'A client was on Salesforce. I rebuilt one screen in Frappe, and they moved.'},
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
      return '<section class="z-a" id="work" data-off="0">'+
          '<div class="z-st" aria-hidden="true"><div class="z-fl"><i class="z-line"></i>'+SHOW.map(piece).join('')+
            '<svg class="z-rope" hidden><path/></svg></div></div>'+
          '<div class="z-tx" aria-live="polite"><h2><button class="z-n" data-story="'+SHOW[0].id+'">'+short(SHOW[0])+'</button></h2><p class="z-s">'+SHOW[0].t+'</p></div>'+
          '<button class="z-next">Next, please'+Site.ico.arr+'</button></section>'+
        '<section class="z-b"><p class="z-s">Or ask for one by name.</p><ul class="z-l">'+
          SHOW.map(function(p,i){ return '<li><button data-i="'+i+'">'+project(p).n+'</button></li>'; }).join('')+'</ul></section>'+
        '<section class="z-c" id="approach" data-off="0"><p class="z-t rv">I ask where it goes before I pick it up.</p>'+
          '<p class="z-s rv">An hour of questions weighs less than a week of the wrong work.</p></section>'+
        '<section class="z-d"><p class="z-s rv">On weekdays I’m at L&amp;T Finance, for Utilitarian Labs. It’s loan papers, and a program that compares them.</p>'+
          '<p class="z-s rv">Two national hackathon wins: Smart India in 2024, Smart Agro in 2023.</p>'+
          '<p class="z-s rv">I’ve spoken at Microsoft Season of AI twice, and hosted three IEEE conferences for about 900 people.</p></section>'+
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
        S=parseFloat(getComputedStyle(floor).fontSize); x0=Math.round(tx.getBoundingClientRect().left+parseFloat(getComputedStyle(tx).paddingLeft)-a.left);
      }

      // ---- his body and the window, as numbers
      var B={x:0,g:0,walk:0,len:.44,lift:.07,hip:.97,sp:.06,lean:0,head:0,a1:4,a2:12,b1:-4,b2:10}, hands=null, free=true;
      var V={x:0,y:0,r:0,k:1,sw:0,vs:0,vx:0,ox:0}, el=null, tow=null;

      // legs: from where the feet are to the angles of thigh and knee. Lengths in parts of his height
      var A=.245, C=.225, ANK=.045;
      function leg(fx,fy,hip){
        var y=hip-ANK-fy, d=clamp(Math.sqrt(fx*fx+y*y),.02,A+C-.0015), a=Math.atan2(fx,y);
        var t=a+Math.acos(clamp((A*A+d*d-C*C)/(2*A*d),-1,1)), n=Math.PI-Math.acos(clamp((A*A+C*C-d*d)/(2*A*C),-1,1));
        return [deg(t),deg(n),deg(t)-deg(n)];
      }
      function foot(f,len,lift){                       // f 0: the heel comes down in front. .6: it leaves the ground behind
        var a=len*.6, u; f-=Math.floor(f);
        if(f<.6) return [a-2*a*f/.6,0];
        u=(f-.6)/.4; return [-a+2*a*soft(u),lift*Math.sin(Math.PI*u)];
      }
      function pose(){
        var top=A+C+ANK, hip=top*B.hip, f1=foot(B.g/2,B.len,B.lift), f2=foot(B.g/2+.5,B.len,B.lift), k=B.walk;
        hip+=k*.012*Math.cos(2*Math.PI*B.g);
        var l1=leg(f1[0]*k+B.sp*(1-k),f1[1]*k,hip), l2=leg(f2[0]*k-B.sp*(1-k),f2[1]*k,hip);
        return {on:'feet',lean:B.lean,head:B.head,arm:[B.a1,B.a2],arm2:[B.b1,B.b2],leg:l1,leg2:l2};
      }

      // the window: V.x is the middle of its lower edge, V.y how high it is, V.r how far it leans
      function edge(x){ return V.y-Math.tan((V.r+V.sw)*Math.PI/180)*(x-V.x); }
      function tilt(xl,yl,xh,yh){                      // left corner here, and under his hands there
        var r=Math.atan2(yh-yl,xh-xl), m=w*V.k/2; V.r=-deg(r); V.x=xl+m*Math.cos(r); V.y=yl+m*Math.sin(r);
      }
      function draw(){
        if(el) el.style.transform='translate3d('+(V.x-w/2).toFixed(2)+'px,'+(-V.y).toFixed(2)+'px,0) rotate('+(V.r+V.sw).toFixed(3)+'deg) scale('+V.k+')';
        if(!man||free) return;
        man.place(B.x,H); man.pose(pose(),0);
        var p=hands&&hands(); man.reach(p?{near:p[0],far:p[1]}:null);
        if(tow){ rope.removeAttribute('hidden'); tow(rope.firstChild,p); } else rope.setAttribute('hidden','');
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
        over:{v:2.2,hold:1.13,hip:.9,lean:5,len:.42,lift:.07,sway:1.1},
        back:{v:1.6,hold:.74,hip:.84,lean:46,len:.36,lift:.06,sway:.8,dx:-.12},
        tip: {v:1.25,hold:1.1,hip:.86,lean:3,len:.34,lift:.17,sway:.35,low:1.7},
        late:{v:4.3,hold:1.12,hip:.92,lean:17,len:.66,lift:.13,sway:2.2},
        arm: {v:1.9,hold:.34,hip:.985,lean:1,len:.46,lift:.07,sway:.5}
      };
      function* come(){
        var p=SHOW[cur], o=HOW[p.how]||HOW.over, k=p.k||1, m, end, hold, X;
        el=wins[cur]; V.k=k; V.sw=V.vs=0; m=w*k; el.classList.add('on'); Covers.hold(el.querySelector('.win'),false); say(cur);
        end=x0+m+S*.22; free=false; tow=null; if(man){ man.alive(false); man.face(-1); }
        B.g=.2; B.sp=.07; B.head=0; B.a1=4; B.a2=14; B.b1=-4; B.b2=12; B.walk=1;

        if(p.how==='push'){                              // the heavy one: a shove, a breath, a shove
          B.x=W+m+S*.4; B.hip=.84; B.lean=34; B.head=-20; B.len=.34; B.lift=.05; V.y=0; V.r=0;
          hands=function(){ var x=V.x+m/2, y=H-S*.56; return [[x,y],[x,y-S*.1]]; };
          X=B.x; m=B.x-(x0+w*k+S*.4);
          yield walk(X-m,1.25,function(){ V.x=B.x-S*.4-w*k/2; },function(t){ var n=Math.max(2,Math.round(m/(S*.8))); return t-Math.sin(2*Math.PI*n*t)/(2*Math.PI*n)*.92; });
          V.x=x0+w/2;
          if(want!==cur) return;
          yield move(260,{lean:14,head:14,walk:0,hip:.9});                       // that was heavy
          yield move(420,{lean:20,head:26});
          hands=null;
          yield move(300,{lean:-3,head:-4,hip:.98});
          return;
        }
        if(p.how==='rope'){                              // he is in front, the window follows
          B.x=W+S*.2; B.hip=.86; B.lean=33; B.head=-14; B.len=.36; B.lift=.06; V.y=0; V.r=0;
          var gap=S*1.05; hands=function(){ return [[B.x-S*.12,H-S*.66],[B.x-S*.02,H-S*.6]]; };
          tow=function(path,h){ var a=h[1], b=[V.x-w*k/2+3,H-S*.42], c=[(a[0]+b[0])/2,(a[1]+b[1])/2+3]; path.setAttribute('d','M'+a+'Q'+c+' '+b); };
          yield walk(x0-gap,1.75,function(){ V.x=B.x+gap+w*k/2; },function(t){ return t; });
          yield move(200,{walk:0,lean:16,head:0});
          tow=null; hands=null;
          yield move(260,{lean:-2,hip:.98});
          if(want!==cur) return;
          if(man) man.face(1);                           // round behind it, back to his side
          yield walk(x0+m+S*.34,2.1,null,soft,{walk:1,lean:4,hip:.96,len:.46});
          yield move(120,{walk:0});
          if(man) man.face(-1);
          yield move(200,{});
          return;
        }

        // over his head, on his back, on tiptoe, late, or under his arm: he is under it, and it moves with his steps
        hold=S*o.hold; B.hip=o.hip; B.lean=o.lean; B.len=o.len; B.lift=o.lift; B.x=W+m/2+S*.1; hands=under((o.dx||0)*S);
        var bob=function(){ V.x=B.x; V.y=hold+S*.018*Math.cos(2*Math.PI*B.g-.7); V.r=o.sway*Math.sin(Math.PI*B.g-.8); };
        yield walk(end+S*.5,o.v,bob);
        if(want!==cur) return;                           // you are ahead of him: he does not even stop
        yield walk(end,o.v*.62,bob,out);
        yield move(150,{walk:0,hip:o.hip-.05});          // he stops. It does not, quite
        yield* down(o,m,end,hold);
      }
      // forward and down: its front corner first, then he lets the rest after it
      function* down(o,m,end,hold){
        var slow=o.low||1, xl=V.x-m/2, t=k0(o);
        yield move(430*slow,{x:end,lean:o.lean+8,hip:.93},function(e){ var x=xl+(x0-xl)*e; tilt(x,hold*(1-into(e)),Math.min(B.x-S*.1,x+m-3),hold); },soft);
        yield move(360*slow,{lean:44,hip:.6,head:-16,sp:.12},function(e){ tilt(x0,0,x0+m-3,hold*(1-e)+1); },t);
        V.r=0; V.y=0; V.x=x0+m/2; if(slow===1){ V.vs=-15; V.sw=0; }
        yield move(110,{});
        hands=null;
        yield move(330,{lean:-3,hip:.985,head:0,sp:.05,a1:8,a2:20,b1:2,b2:16});
      }
      function k0(o){ return o.low?soft:into; }

      // ---- down it is. He wipes his hands, shows it, leans on it, waits
      function* settle(){
        yield own(900,function(){ man.pose('stand',160); man.play('dust'); },'cut');
        yield own(1500,function(){ man.pose('point',260); },'cut');
        yield own(1e9,function(){ man.pose('lean',420); },'wait');
      }

      // ---- away with it: a sigh, under it, up, and off to the left
      function* go(){
        var k=V.k, m=w*k, hold=S*1.13, xl=V.x-m/2, at=xl+m+S*.22;
        tow=null; B.x=at; B.walk=0; B.lean=2; B.head=0; B.hip=.985; B.sp=.07; B.a1=6; B.a2=16; B.b1=-2; B.b2=12;
        yield mine(180);
        yield move(260,{lean:7,head:20,hip:.95},null,out);                        // well
        tx.classList.add('z-off');
        yield move(240,{lean:46,head:-14,hip:.6,sp:.12});
        hands=under(S*.1);
        yield move(120,{hip:.57});
        yield move(360,{lean:4,head:-6,hip:.92},function(e){ tilt(xl,0,xl+m-3,1+(hold-1)*e); });
        B.len=.36; B.lift=.07; hands=under(0);
        yield walk(xl+m/2,2.1,function(t){ tilt(xl,hold*soft(t),B.x+S*.02,hold); },soft,{walk:1,hip:.89,lean:7});
        var g0=B.g; V.r=0;
        yield walk(-m/2-S*.7,2.5,function(){ V.x=B.x; V.y=hold+S*.018*Math.cos(2*Math.PI*B.g-.7); V.r=1.1*Math.sin(Math.PI*(B.g-g0)); },function(t){ return t*(.55+.45*t); },{len:.44});
      }

      function* play(){
        for(;;){
          yield* come();
          if(want===cur){ yield* settle(); yield* go(); }
          else if(V.x>-w*V.k/2){ var o=HOW[SHOW[cur].how]||HOW.over, y=V.y, off=V.x-B.x; yield walk(-w-S,3.2,function(){ V.x=B.x+off; V.y=y; },line,{walk:1}); }
          put(el); cur=want; yield [140,function(){}];
        }
      }
      function put(e){ if(!e) return; e.classList.remove('on'); Covers.hold(e.querySelector('.win'),true); }

      // ---- the words under the line
      function say(i){
        var p=SHOW[i]; tx.classList.remove('z-off'); name.textContent=short(p); name.setAttribute('data-story',p.id); words.textContent=p.t;
        names.forEach(function(b,n){ if(n===i) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); });
      }

      // ---- the clock
      var scene=null, now=null, t=0, last=0, rush=1, wake=0;
      function next(){ var n=scene.next(); now=n.done?null:n.value; }
      function frame(n){
        if(gone||quiet) return false;
        if(!begun){ var r=floor.getBoundingClientRect(); if(r.bottom>innerHeight*.98||r.bottom<0) return false; begun=true; scene=play(); next(); last=n; }
        var dt=Math.min(48,Math.max(0,n-last)); last=n;
        var hurry=want!==cur; rush+=((hurry&&now&&!now.first?1.9:1)-rush)*Math.min(1,dt/160);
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
      function ask(i,far){
        want=(i+SHOW.length)%SHOW.length;
        if(quiet||!window.Man||!Man.mount){ if(want!==cur){ put(wins[cur]); cur=want; still(); } }
        last=performance.now(); Site.kick();
      }
      // without motion, or without him: the window stands there, and so does he
      function still(){
        var p=SHOW[cur]; el=wins[cur]; V.k=p.k||1; V.x=x0+w*V.k/2; V.y=V.r=V.sw=0; free=true; el.classList.add('on'); Covers.hold(el.querySelector('.win'),false); say(cur); draw();
        if(man){ man.face(-1); man.place(x0+w*V.k+S*.3,H); man.pose('lean',0); }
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
      if(window.Man&&Man.mount) man=Man.mount(floor,{x:-200,y:H,size:S,dir:-1,pose:'stand'});
      if(quiet||!man) still();

      return {frame:frame,
        size:function(){ measure(); if(man&&man.size) man.size(S); if(begun&&now&&now[2]){ V.x=x0+w*V.k/2; B.x=x0+w*V.k+S*.3; if(man) man.place(B.x,H); draw(); } else if(quiet||!man) still(); },
        kill:function(){ gone=true; timers.forEach(clearTimeout); R.removeEventListener('click',onClick); q('.z-a').removeEventListener('touchstart',onStart); q('.z-a').removeEventListener('touchend',onEnd); document.removeEventListener('keydown',onKey); if(man) man.kill(); }};
    }
  };
})();

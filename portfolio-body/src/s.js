// Body s, "Send me".
// Empty paper with eight thin lines, like ledges, and on each the name of one place. Everything is off. Tap a name, or anywhere near
// a line, and the little man goes there on his own feet, plugs it in or gives it a kick, and it runs. It goes on running when he leaves.
// Nobody taps? Then he comes along with whoever scrolls and switches on what is dark, one place after the other.
//
//   PLACES   the ledges from top to bottom. He only ever goes from one to its neighbour, see hop()
//            phone, wide: two letters. The end of the line that is kept free for him, and the end he leaves by on his way down (r or l)
//            win: a window in a sky hangs from the line once it runs           ic: else a small drawing on the line, which he kicks
//   G        the same places as numbers, measured from the page: x0, x1, y of the line and the spot where he stands to switch it on
//   orders   where he has been sent, the nearest is his goal. run() brings him there, one hop after the other, and he switches on what he passes
(function(){

  var PLACES=[
    {id:'utilpulse',win:1,phone:'rr',wide:'rr',t:'Two of us built it. About a hundred people use it every day.'},
    {id:'utildraw',ic:'draw',phone:'rl',wide:'lr',t:'Describe a flowchart, get three, keep one.'},
    {id:'meetingiq',win:1,phone:'ll',wide:'ll',t:'Everyone gets their own minutes. If one way fails, three more are waiting.'},
    {id:'devhack',ic:'flag',phone:'lr',wide:'rl',t:'Our college had no real hackathon, so three of us made one.'},
    {id:'crm',win:1,phone:'rr',wide:'rr',t:'I sat with their team first, then rebuilt the screen they sell with.'},
    {id:'rag',n:'Multi-modal<br>RAG',ic:'page',phone:'rl',wide:'lr',t:'Ask a PDF. It answers and shows you where it read that.'},
    {id:'sih',n:'Smart India<br>Hackathon',win:1,phone:'ll',wide:'ll',t:'I came as a substitute and we won. Smart Agro Hackathon 2023 was my first national win.'},
    {id:'',n:'L&amp;T Finance',ic:'check',phone:'ll',wide:'rr',t:'I’m on-site here now, for Utilitarian Labs. I like to sit next to the problem.'}
  ];
  var ON=['Nothing is on yet.','One is on.','Two are on.','Three are on.','Four are on.','Five are on.','Six are on.','Seven are on.','All eight are on.'];
  var COUNT=['','One place is','Two places are','Three places are','Four places are','Five places are','Six places are','Seven places are','Eight places are'];

  // the small drawings: 36 by 36, they stand on the line. What moves in them has the class ss-go
  var ICON={
    draw:'<rect x="11.500" y="3" width="13" height="8.500" rx="2"/><path d="M18 11.500v6M8.500 24.500v-4a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3v4"/><rect x="2" y="24.500" width="13" height="9.500" rx="2"/><rect x="21" y="24.500" width="13" height="9.500" rx="2"/><circle class="ss-go ss-dot" cx="18" cy="11.500" r="2.800"/>',
    flag:'<path d="M7 35V3"/><path class="ss-go ss-flag" d="M7 4.500h21l-4.500 6.500 4.500 6.500H7z"/>',
    page:'<path d="M7 2h15l7 7v26H7z"/><path d="M12 13h12M12 19h12M12 25h7"/><path class="ss-go ss-scan" d="M4 10h28"/>',
    check:'<path d="M5 2h20v33H5z"/><path d="M15 10h6M15 18.500h6M15 27h6"/><path class="ss-go ss-t1" d="M8.500 10l1.700 1.700 2.800-3.400"/><path class="ss-go ss-t2" d="M8.500 18.500l1.700 1.700 2.800-3.400"/><path class="ss-go ss-t3" d="M8.500 27l1.700 1.700 2.800-3.400"/>'
  };
  // a loose plug on its cable, and the socket it belongs in. Drawn for a line whose left end is free
  var PLUG='<svg class="ss-p" viewBox="0 -24 80 50" width="80" height="50" aria-hidden="true"><path class="ss-so" d="M66 0v-10.500a3 3 0 0 1 3-3h5.500a3 3 0 0 1 3 3V0"/>'+
    '<g class="ss-pg"><path d="M41-5.200c-9 0-9 4-17 4H8c-6 0-7 3-7 9v8c0 4-3 5-1 8"/><path d="M53-7h5.500M53-3.400h5.500"/><rect class="ss-pb" x="41" y="-9.200" width="12" height="8" rx="2.600"/></g></svg>';

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]||{}; }
  function ledge(p,i){
    var w=project(p.id);
    return '<section class="ss-l ss-'+(i+1)+(p.win?' ss-big':' ss-sm')+'"'+(i===PLACES.length-1?' id="approach"':'')+' data-off="150">'+
      '<div class="ss-on"><h3><button class="ss-n" aria-pressed="false">'+(p.n||w.n)+'</button></h3>'+(p.win?PLUG:'<svg class="ss-ic" viewBox="0 0 36 36" aria-hidden="true">'+ICON[p.ic]+'</svg>')+'</div>'+
      '<i class="ss-line"><b></b></i>'+
      (p.win?'<div class="ss-v" data-story="'+p.id+'"><div class="ss-a"><div class="ss-b">'+Site.sky(w.sky,1)+'</div><div class="ss-m"></div></div></div>':'')+
      '<div class="ss-t"><p>'+p.t+'</p>'+(p.id?'<button class="ss-s" data-story="'+p.id+'" aria-label="'+w.n+': what happened there">What happened there'+Site.ico.arr+'</button>':'')+'</div></section>';
  }

  BODIES.s={
    n:'Send me',
    d:'Everything is off. Send him there, and it keeps running after he has left.',

    html:function(){
      return '<div class="ss"><header class="ss-h" id="work" data-off="0"><h2><span class="ss-c">Nothing is on yet.</span> <span>Tap where you want me.</span></h2></header>'+PLACES.map(ledge).join('')+
        '<div class="ss-end"><p class="ss-x">Also seen speaking at Microsoft Season of AI, twice, and hosting three IEEE conferences.</p><p class="ss-e" aria-live="polite"></p></div><i class="ss-rope"></i></div>';
    },

    init:function(R){
      var box=R.querySelector('.ss'), L=[].slice.call(R.querySelectorAll('.ss-l')), rope=R.querySelector('.ss-rope'), quiet=Man.quiet, LAST=PLACES.length-1;
      var G=[], here=0, goal=null, orders=[], fresh=false, busy=false, dead=false, gen=0, sight=[], rested=0, scrolled=0, tapped=-1e9, met=false, hurry=false, alone=false, S=big()?90:66, Z=1, m, clock=0, wide=innerWidth;
      function big(){ return innerWidth>=1000; }
      function s(){ return S/100; }

      // ---------- the page as numbers
      function measure(){
        var b=box.getBoundingClientRect(), way=big()?'wide':'phone';
        Z=big()?1.25:1;
        L.forEach(function(e,i){ var r=PLACES[i][way][0]==='r'; e.classList.toggle('ss-fr',r); e.classList.toggle('ss-fl',!r); });
        G=L.map(function(e,i){
          var r=e.querySelector('.ss-line').getBoundingClientRect(), p=PLACES[i], right=p[way][0]==='r', g={x0:r.left-b.left,x1:r.right-b.left,y:r.top-b.top+.5,in:right?-1:1}, t;
          g.end=right?g.x1:g.x0;
          if(p.win) g.spot=g.end+g.in*(47*Z-28*s());
          else { t=e.querySelector('.ss-ic').getBoundingClientRect(); g.spot=(right?t.right:t.left)-b.left-g.in*40*s(); }
          g.out=p[way][1]==='r'?g.x1-9:g.x0+9; return g;
        });
      }
      function view(){ var t=box.getBoundingClientRect().top; return {t:(big()?78:60)-t,b:innerHeight-t}; }
      function lit(i){ return L[i].classList.contains('on'); }
      function off(){ return L.filter(function(e){ return !e.classList.contains('on'); }).length; }

      // ---------- small tools for moving. After every step: has somebody turned the phone, or taken another body?
      var STOP={};
      async function step(p){ var g=gen, r=await p; if(dead||g!==gen) throw STOP; return r; }
      function wait(ms){ return step(new Promise(function(r){ setTimeout(r,ms); })); }
      function unseen(){ var v=view(), y=m.at.y; return y<v.t+S*.15||y-S>v.b; }      // what nobody can see takes no time
      function look(ms){ return wait(unseen()?0:hurry?ms*.35:ms); }                 // a moment to think, shorter when there is a long way to go
      function tween(ms,f){
        return step(new Promise(function(r){ var t0=0, g=gen; requestAnimationFrame(function go(n){ if(dead||g!==gen) return r(); t0=t0||n; var k=ms>0?Math.min(1,(n-t0)/ms):1; f(k); if(k<1) requestAnimationFrame(go); else r(); }); }));
      }
      function soft(k){ return k*k*(3-2*k); }
      // the same pose, but fixed to another point of the page: nothing is seen of it, and the next pose can start from there
      function pin(name,x,y,feet){
        var q={}, k, p=Man.poses[name], h=m.point('hip'), d=m.at.dir; for(k in p) q[k]=p[k];
        delete q.on; q.hip=[(h[0]-x)/s()*d,(h[1]-y)/s()]; m.pose(q,0); m.place(x,y);
      }
      function walk(x){ if(unseen()){ m.pose('stand',0); m.place(x,m.at.y); return Promise.resolve(); } var d=Math.abs(x-m.at.x); return d<2?Promise.resolve():step(d>120||hurry&&d>50?m.run(x):m.walk(x,{speed:S*(hurry?2:1.25)})); }
      function up(){ return /^(sit|sitdown|swing)$/.test(m.at.pose)?step(m.play('standup',{ms:hurry?340:620})):Promise.resolve(); }
      function q(ms){ return unseen()?0:hurry?ms*.5:ms; }                             // the same for the moves themselves: he has somebody to keep up with

      // the rope is one straight line. It drops or flies up out of his hand, and goes when he has let go
      function throwRope(x,y0,y1,down,ms){
        rope.style.left=x-1+'px'; rope.style.top=y0+'px'; rope.style.height=y1-y0+'px'; rope.style.transformOrigin=down?'50% 0':'50% 100%';
        rope.getAnimations().forEach(function(a){ a.cancel(); });
        rope.animate([{transform:'scaleY(0)',opacity:1},{transform:'scaleY(1)',opacity:1}],{duration:ms||1,easing:down?'cubic-bezier(.5,0,.9,.6)':'cubic-bezier(.1,.6,.4,1)',fill:'forwards'});
      }
      function dropRope(down){
        rope.style.transformOrigin=down?'50% 100%':'50% 0';
        rope.animate([{transform:'scaleY(1)',opacity:1},{transform:'scaleY(0)',opacity:1}],{duration:down?300:420,easing:'cubic-bezier(.6,0,.9,.5)',fill:'forwards'});
      }

      // ---------- from one ledge to its neighbour
      async function hop(a,b){
        var A=G[a], B=G[b], U=G[Math.min(a,b)], D=G[Math.max(a,b)], down=B===D, far=D.y-U.y, v=view(), hidden=fresh||A.y<v.t+6||A.y-S>v.b; fresh=false;      // hidden: what he does before he comes into sight takes no time
        var x=U.out, land=Math.max(D.x0+10,Math.min(D.x1-10,x)), k=s();
        if(!hidden) await up(); else m.pose('stand',0);
        if(Math.abs(x-land)>12) await leap(A,B,down?x:land,down?land:x,hidden);
        else {
          if(hidden) m.place(x,A.y); else await walk(x);
          // he faces the page, so that his back is where there is nothing
          var d=x>(U.x0+U.x1)/2?-1:1;
          if(!down) await climb(A,B,x,d,hidden,v);
          else if(far>S*3.1) await slide(A,B,x,d,hidden,v);
          else await letDown(A,B,x,d,hidden);
        }
        here=b;
      }

      // deep: a rope
      async function slide(A,B,x,d,hidden,v){
        var k=s(), y0=A.y+16*k, y1=B.y-72*k;
        if(hidden){ throwRope(x,A.y,B.y,true); m.face(d); y0=Math.max(y0,v.t-S); m.pose('climb',0); m.place(x,y0); }
        else {
          m.face(-d); m.look(x-d*20,B.y); await look(360);
          m.pose('crouch',q(240)); await wait(q(170));
          throwRope(x,A.y,B.y,true,q(400)); await wait(q(360));
          m.look(null); m.face(d); await wait(q(170));
          m.reach({near:[x,A.y+2],far:[x,A.y+2]}); m.pose('climb',q(430)); m.place(x,y0,q(430)); await wait(q(440));
        }
        if(unseen()) y0=Math.max(y0,view().t-S);
        await tween(Math.max(hurry?320:500,(y1-y0)/S*(hurry?92:235)),function(t){
          var e=t<.2?t*t*2.2:t<.88?.088+(t-.2)*1.18:.8904+(1-Math.pow(1-(t-.88)/.12,2))*.1096, y=y0+(y1-y0)*Math.min(1,e);
          m.place(x,y); m.reach({near:[x,y-15*k],far:[x,y-3*k]});
        });
        m.reach(null); pin('climb',x,B.y); await step(m.play('land',{ms:unseen()?60:hurry?300:560,into:unseen()?0:hurry?90:150}));
        dropRope(true); 
      }

      // not so deep: down on his hands, and let go
      async function letDown(A,B,x,d,hidden){
        var k=s(), P=Man.poses.hang, f, y0;
        if(hidden){ m.face(d); m.pose('hang',0); await wait(q(120)); }
        else {
          m.face(-d); m.look(x-d*16,B.y); await look(420); m.look(null); m.face(d); await wait(q(120));
          await step(m.pose('crouch',q(280)));
          m.reach({near:[x,A.y],far:[x-d*5,A.y]}); await step(m.pose('hang',unseen()?0:hurry?360:560)); m.reach(null); await look(260);
        }
        // from now on he is measured at his feet
        f={}; for(var key in P) f[key]=P[key]; f.on='feet';
        y0=m.point('hip')[1]+low(P)*k; m.pose(f,0); m.place(x,y0);
        await tween(Math.sqrt((B.y-y0)/S)*250,function(t){ m.place(x,y0+(B.y-y0)*t*t); });
        await step(m.play('land',{ms:unseen()?60:hurry?330:640,into:unseen()?0:70}));
      }
      function low(p){ return Math.max.apply(0,[p.leg,p.leg2].map(function(l){ var r=Math.PI/180; return 21*Math.cos(l[0]*r)+21*Math.cos((l[0]-l[1])*r)+2.6; })); }

      // up: a rope, hand over hand, and the last bit is a pull
      async function climb(A,B,x,d,hidden,v){
        var k=s(), y0=A.y-72*k, y1=B.y+24*k, D=13*k;
        m.face(d);
        if(hidden){ y0=Math.max(y1+S*.6,Math.min(y0,v.b+S*.2)); throwRope(x,B.y,A.y,false); m.pose('climb',0); m.place(x,y0); }
        else {
          m.look(x,B.y); await look(260);
          m.pose('pointup',q(260)); await wait(q(200)); throwRope(x,B.y,A.y,false,q(360)); await wait(q(330));
          m.look(null); m.pose('climb',q(300)); m.place(x,y0,q(300)); await wait(q(310));
        }
        m.play('climbing',{ms:200});
        await tween((y0-y1)/S*(hurry?190:430),function(t){
          var y=y0+(y1-y0)*t, u=(y0-y)/(2*D);
          function hand(o){ var c=u+o, n=Math.floor(c), q=c-n; return y0-6*k-2*D*(n-o+(q<.5?0:soft((q-.5)*2))); }
          m.place(x,y); m.reach({near:[x,Math.max(B.y,hand(0)-9*k)],far:[x,Math.max(B.y,hand(.5)-9*k)]});
        });
        m.reach(null); m.pose('hang',260); m.place(x,B.y,260); await wait(270);
        await step(m.play('climbon',{ms:hurry?950:1500,into:80})); dropRope(false);
        await step(m.play('standup',{ms:hurry?340:560}));
      }

      // nearly level: a jump
      async function leap(A,B,x0,x1,hidden){
        if(hidden) m.place(x0,A.y); else await walk(x0);
        m.face(x1>x0?1:-1); m.look(x1,B.y); await look(280); m.look(null);
        var h=Math.max(6,(A.y-B.y)*.5+10), p=m.play('jump',{ms:900,into:90});
        await wait(210);
        await tween(450,function(t){ m.place(x0+(x1-x0)*t,A.y+(B.y-A.y)*t*t-h*4*t*(1-t)); });
        await step(p);
      }

      // ---------- he has arrived
      var BEND={lean:62,head:-34,arm:[20,10],arm2:[52,30],leg:[98,122,0],leg2:[84,126,-16]};
      async function start(i){
        if(unseen()){ light(i); return; }
        var g=G[i], e=L[i], y=g.y-5.2*Z, px=g.end+g.in*47*Z;
        await walk(g.spot); m.face(g.in); await wait(q(140));
        if(PLACES[i].win){
          m.look(px,g.y); m.pose(BEND,q(360)); await wait(q(260)); m.reach({near:[px,y]}); await wait(q(300));
          e.classList.add('in'); await tween(q(260),function(t){ m.reach({near:[px+g.in*8*Z*soft(t),y]}); });
          light(i); await wait(q(260)); m.reach(null); m.look(null); await step(m.pose('stand',q(420)));
          m.look(g.x0+(g.x1-g.x0)*.5,g.y+120); await linger(i,1500); m.look(null);
        } else {
          var p=m.play('kick',{ms:hurry?480:700}); await wait(hurry?220:330); light(i); await step(p);
          m.look(g.spot+g.in*40,g.y-14); await linger(i,900); m.look(null);
        }
      }
      // he looks at it for a while, if anybody else does, and if nobody waits for him elsewhere
      async function linger(i,ms){ for(;ms>0&&goal==null&&!orders.length&&(alone?sight[i]&&!dark():true);ms-=100) await wait(100); }
      function dark(){ return L.some(function(e,j){ return sight[j]&&!lit(j); }); }
      function light(i){
        var e=L[i], v=e.querySelector('.ss-m'); orders=orders.filter(function(o){ return o!==i; }); if(lit(i)) return; e.classList.add('on','in'); e.classList.remove('ask'); e.querySelector('.ss-n').setAttribute('aria-pressed','true');
        if(v){ v.setAttribute('data-cover',PLACES[i].id+'-calm'); Site.wire(e); }
        tell();
      }
      function tell(){ var n=off(), e=box.querySelector('.ss-e'); e.textContent=n?COUNT[n]+' still off.':'All running. Where next?'; box.querySelector('.ss-c').textContent=ON[L.length-n]; box.classList.toggle('ss-all',!n); }

      // ---------- sent somewhere
      // Out of sight he may take a short cut: to the last ledge that nobody can see either. From there he comes in on his own feet.
      // What he passes on that way he switches on, too
      function shortCut(){
        var v=view(), y=m.at.y, k, j; if(y>v.t+6&&y-S<v.b) return false;
        if(goal>here){ for(k=goal-1;k>=here;k--) if(G[k].y<v.t+S*1.1){ for(j=here;j<=k;j++) light(j); here=k; m.pose('stand',0); m.place(G[k].out,G[k].y); return true; } }
        else for(k=goal+1;k<=here;k++) if(G[k].y-S>v.b){ for(j=here;j>=k;j--) light(j); here=k; m.pose('stand',0); m.place(G[k].spot,G[k].y); return true; }
        return false;
      }
      function gone(){ var v=view(); return m.at.y<v.t+S*1.05||m.at.y-S*.4>v.b; }       // not to be seen, or his head is behind the top bar
      function rush(){ return orders.length>1||(goal!=null&&Math.abs(goal-here)>1)||(alone&&performance.now()-scrolled<4000)||gone(); }
      async function run(){
        if(busy||dead) return; busy=true; var g=gen;
        measure(); if(Math.abs(m.at.y-G[here].y)>.4) m.place(m.at.x,G[here].y);      // the letters may have arrived late
        try{
          while(true){
            if(orders.length){ alone=false; goal=orders.reduce(function(a,o){ return Math.abs(o-here)<Math.abs(a-here)?o:a; }); }      // the nearest one first
            if(goal==null){ var own=next(); if(own<0) break; goal=own; }
            if(alone&&!sight[goal]){ goal=null; continue; }                 // nobody sees it any more
            hurry=rush();
            if(goal!==here){
              fresh=shortCut(); await hop(here,here+(goal>here?1:-1));
              if(goal!==here&&!lit(here)){ if(sight[here]){ hurry=true; await start(here); } else light(here); }      // on his way anyway
              continue;
            }
            var i=goal, home=Math.abs(m.at.x-G[i].spot)<2; goal=null; orders=orders.filter(function(o){ return o!==i; }); await up();
            if(!lit(i)) await start(i); else if(home&&!alone) await step(m.play('nod')); else await walk(G[i].spot);      // it runs already, so he only says yes
          }
          hurry=false; m.face(-G[here].in);
        } catch(x){ if(x!==STOP) throw x; }
        finally { busy=false; rested=performance.now(); if(g===gen&&!dead){ if(goal!=null||orders.length) run(); else setTimeout(function(){ if(!busy&&!dead&&g===gen) m.play('sitdown'); },260); } }
      }
      function send(i){
        if(quiet){ light(i); here=i; settle(); return; }
        // near the lower edge: the page moves on a little, so that what opens there is seen, but never so far that he is lost
        var v=view(), d=Math.min(G[i].y+(PLACES[i].win?big()?380:300:130)-v.b,G[i].y-v.t-S-40,Math.max(m.at.y,v.t)-v.t-S-20); if(d>12) Site.glide(scrollY+d,1100);
        met=true; tapped=performance.now(); alone=false; if(orders.indexOf(i)<0) orders.push(i); if(!lit(i)) L[i].classList.add('ask'); if(!busy) m.look((G[i].x0+G[i].x1)/2,G[i].y); setTimeout(function(){ if(!dead) m.look(null); },260); run();
      }

      // ---------- nobody has tapped
      // Which place is his next one? The nearest dark one that has been in sight for two seconds. If he himself is out of sight, he is quicker.
      // Somebody who has just tapped likes to say it himself, so he waits longer then
      function next(){
        var n=performance.now(), away=gone(), all=!off(), best=-1, need=away?0:off()===L.length?1300:450;
        if(!away&&(n-scrolled<150||n-tapped<5000)) return -1;
        G.forEach(function(g,i){
          var want=!lit(i)||away||(all&&i===LAST&&here!==LAST);
          if(sight[i]&&want&&(i!==here||!lit(i))&&n-sight[i]>=need&&(best<0||rank(i)<rank(best))) best=i;
        });
        if(best>=0) alone=true; return best;
      }
      function rank(i){ return Math.abs(i-here)+(lit(i)?20:0); }
      function see(){
        var v=view(), n=performance.now();
        G.forEach(function(g,i){ var w=PLACES[i].win; if(g.y>v.t+S*1.1&&g.y<v.b-(w?90:40)) sight[i]=sight[i]||n; else sight[i]=0; });
      }
      function think(){
        if(dead||document.hidden||document.documentElement.classList.contains('s-open')) return;
        see(); if(!met){ if(sight[0]||sight[1]){ rested=performance.now()+500; m.play('stretch',{ms:1500}); } met=sight.some(Boolean); return; }      // hello
        if(!busy&&performance.now()-rested>(gone()?0:250)&&next()>=0) run();
      }

      function settle(){ m.face(-G[here].in); m.place(G[here].spot,G[here].y); m.pose('sit',0); }

      function tap(e){
        if(e.target.closest('[data-story]')) return;
        var l=e.target.closest('.ss-l'), y=e.clientY-box.getBoundingClientRect().top, i=L.indexOf(l), near=1e9;
        if(i<0) G.forEach(function(g,j){ var d=Math.abs(g.y-20-y); if(d<near&&d<110){ near=d; i=j; } });
        if(i>=0) send(i);
      }
      function moved(){ scrolled=performance.now(); }

      measure(); tell();
      m=Man.mount(box,{x:G[0].spot,y:G[0].y,size:S,dir:-1,pose:'stand'});
      if(quiet){ L.forEach(function(e,i){ light(i); }); settle(); } else clock=setInterval(think,120);
      box.addEventListener('click',tap); window.addEventListener('scroll',moved,{passive:true});
      if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead&&!busy){ measure(); m.place(G[here].spot,G[here].y); } });

      return {
        size:function(){
          if(innerWidth===wide){ if(!busy) measure(); return; }
          wide=innerWidth; gen++; goal=null; orders=[]; S=big()?90:66; measure(); m.resize(S); m.reach(null); m.look(null); rope.getAnimations().forEach(function(a){ a.cancel(); });
          m.pose('stand',0); settle();
        },
        kill:function(){ dead=true; clearInterval(clock); m.kill(); box.removeEventListener('click',tap); window.removeEventListener('scroll',moved); }
      };
    }
  };
})();

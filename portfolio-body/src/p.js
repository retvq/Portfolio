// Body p, "Hold that open".
// A plain list with thin lines, and the little man (man.js) lives on them. Tap a name: he gets there, takes hold of the line
// under it, and lifts it off the next one the way a weightlifter does. He stays under it with his arms up while you look.
// Tap again, or tap another name: he lets go, the gap snaps shut, and he is out just in time.
//
// Underneath it is an ordinary accordion: buttons, aria-expanded, a gap per row. It works without him.
//
// ONE NUMBER, the gap, drives both sides of it (see set and lift): how far his feet are below the line in his hands is also
// how far the two lines are apart. What a project has to show (its window, its link) hangs under his feet: once he is at full
// stretch the rest of the list drops away and uncovers it, and he stands on the edge of the painting.
(function(){

  // [project or '', name, the quiet word, what he uncovers]. _ keeps two words on one line
  var WORKS=[
    ['utilpulse','UtilPulse','in daily use','Shows how the workday goes. Fake clicks don’t_count.'],
    ['meetingiq','MeetingIQ','by myself','An hour-long call. Your own minutes, two minutes later.'],
    ['crm','Real estate CRM','for a client','My version next to Salesforce. The client picked_mine.'],
    ['utildraw','UtilDraw','also by myself','Describe a flowchart and get three. Keep_one.'],
    ['devhack','DevHack','co-founded','We asked over 500_companies. More than 60 said_yes.'],
    ['sih','Smart India Hackathon','won','I was the stand-in. We_won the national final anyway.'],
    ['rag','Multi-modal RAG','open source','Answers from a_PDF, tables too, and shows you_where.']
  ], ALSO=[
    ['','L&amp;T Finance','now','On-site for Utilitarian_Labs. My code compares loan_papers.'],
    ['','How I work','always','I test the part that scares me first. Then I say_yes.','approach'],
    ['','Smart Agro Hackathon','won','My first national win, in_2023. The second one is further_up.'],
    ['','Microsoft Season of AI','twice','I spoke there. Then I spoke there_again.'],
    ['','IEEE conferences','hosted three','About 900 people came, and for once I was the_host.']
  ];

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function nb(t){ return t.replace(/_/g,'&nbsp;'); }
  function row(r,i){
    return '<li class="p-r"'+(r[4]?' id="'+r[4]+'" data-off="230"':'')+'>'+
      '<h3><button class="p-b" id="p-b'+i+'" aria-expanded="false" aria-controls="p-g'+i+'"><span class="p-n">'+r[1]+'</span><span class="p-q">'+r[2]+'</span></button></h3>'+
      '<div class="p-g" id="p-g'+i+'" role="region" aria-labelledby="p-b'+i+'"><p class="p-s"><span>'+nb(r[3])+'</span></p>'+
      (r[0]?'<div class="p-u" data-p="'+r[0]+'"><div class="p-v" tabindex="-1" data-story="'+r[0]+'"></div><button class="p-a" data-story="'+r[0]+'" aria-label="The whole story of '+r[1]+'">The whole story'+Site.ico.arr+'</button></div>':'')+
      '</div></li>';
  }

  BODIES.p={
    n:'Hold that open',
    d:'A plain list. Tap a name and he holds it open.',

    html:function(){
      return '<div class="p-w"><section class="p-one" id="work" data-off="0"><h2 class="p-t">Pick one. I’ll hold it open.</h2><ul class="p-l">'+WORKS.map(row).join('')+'</ul></section>'+
        '<section class="p-two"><h2 class="p-t">These open too.</h2><ul class="p-l">'+ALSO.map(function(r,i){ return row(r,i+WORKS.length); }).join('')+'</ul></section>'+
        '<section class="p-end"><i></i><p class="p-t">Nothing under this one. I checked.</p></section></div>';
    },

    init:function(root){
      var W=root.querySelector('.p-w'), quiet=Covers.quiet, dead=false, job=0, open=-1, m=null, size=84, s=.84, REACH=93, full=78;
      function all(q){ return [].slice.call(W.querySelectorAll(q)); }
      var rows=all('.p-r').map(function(li){ return {li:li,b:li.querySelector('.p-b'),gap:li.querySelector('.p-g'),u:li.querySelector('.p-u'),g:0,w:0,turn:0}; });
      var tops=all('.p-l,.p-end i');                                            // the lines that have no row above them

      // ---------- the lines, in px inside W
      function up(e){ return e.getBoundingClientRect().top-W.getBoundingClientRect().top+.5; }
      function line(i){ return up(rows[i].gap); }                              // the line under a name
      function lane(){ return W.clientWidth-parseFloat(getComputedStyle(W).paddingRight)-size*.44; }      // where he stands when he works: at the right end

      // where he waits: the free middle of a line. His back stays clear of the name and the small word over it, his legs of those under it
      function middle(i,j){
        var b=W.getBoundingClientRect(), lo=0, hi=1e9;
        [[rows[i],.17,.19],[rows[j],.36,.05]].forEach(function(q){
          if(!q[0]) return; var n=q[0].b.querySelector('.p-n').getBoundingClientRect().right-b.left, w=q[0].b.querySelector('.p-q').getBoundingClientRect().left-b.left;
          lo=Math.max(lo,n+q[1]*size); hi=Math.min(hi,w-q[2]*size);
        });
        return lo<hi?(lo+hi)/2:hi;
      }

      // ---------- the gap. g: from the line in his hands to his feet. w: what hangs under his feet
      function set(i,g,w){
        var r=rows[i]; if(Math.abs(r.g-g)+Math.abs(r.w-w)<.02) return; r.g=g; r.w=w; r.gap.style.height=(g+w).toFixed(2)+'px';
        if(r.u) r.u.style.transform='translate3d(0,'+g.toFixed(2)+'px,0)';
      }
      function under(i){ return rows[i].u?rows[i].u.offsetHeight:0; }
      // the window is built when it is first asked for
      function build(i){
        var u=rows[i].u, w; if(!u||u.p_) return; u.p_=1; w=project(u.dataset.p);
        u.querySelector('.p-v').innerHTML=Site.sky(w.sky,1)+'<div class="p-m" data-cover="'+w.id+'-calm"></div>'; Site.wire(u);
        u.querySelector('.sky>i').style.backgroundImage='url('+picture(w)+')';    // at once: in a gap that is still shut nobody asks for it
      }
      function picture(w){ return 'sc/'+w.sky+(matchMedia('(max-aspect-ratio:9/10)').matches?'-p':'-w')+'.webp'; }
      function tell(i,is){ var r=rows[i]; r.b.setAttribute('aria-expanded',is); r.li.classList.toggle('open',is); if(is) r.gap.classList.add('in'); }
      function hush(i){ rows.forEach(function(r,n){ r.li.classList.toggle('hush',n===i); }); }
      function ends(i){ return !rows[i].li.nextElementSibling; }                 // the last one of its list      // a quiet word makes room for him

      // ---------- time. f gets 0 to 1. The promise says false when something newer has begun
      function run(ms,f,still){
        return new Promise(function(done){
          var t0=0; if(quiet||!ms){ f(1); done(true); return; }
          (function step(n){
            if(dead||(still&&!still())) return done(false);
            if(n){ if(!t0) t0=n; var k=Math.min(1,(n-t0)/ms); f(k,n); if(k>=1) return done(true); }
            requestAnimationFrame(step);
          })(0);
        });
      }
      function mix(a,b,k){ return a+(b-a)*k; }
      function soft(k){ k=k<0?0:k>1?1:k; return k*k*(3-2*k); }

      // ---------- his body. P is a whole posture: hip x and y, lean, head, yaw, near leg, far leg, near hand x and y, far hand x and y,
      // and whether the near elbow points back (arms up) or not
      // (positions in px inside W, angles as in man.js). Everything he does here is a way from one P to another
      var P=null, dir=1;
      function show(p){
        P=p; m.place(p[0],p[1]); m.reach({near:[p[11],p[12]],far:[p[13],p[14]],flip:p[15]>.5});
        m.pose({hip:[0,0],lean:p[2],head:p[3],yaw:p[4],leg:[p[5],p[6],p[7]],leg2:[p[8],p[9],p[10]]},0);
        if(m._tick) m._tick(performance.now()+7.77,1);                           // drawn now, so that he and the lines are never a frame apart
      }
      function between(a,b,k){ return a.map(function(v,i){ return mix(v,b[i],k); }); }
      function turnTo(d){ dir=d; m.face(d); }
      // a leg from the hip to a foot that is (x,y) away, the knee in front
      function leg(x,y){ var d=Math.min(41.95,Math.hypot(x,y-2.6)), a=Math.acos(d/42)*57.2958, b=Math.atan2(x,y-2.6)*57.2958; return [b+a,2*a,0]; }

      // The lift: [the gap, hip x, hip above the feet, lean, head, near hand x, far hand x], in hundredths of his height. Down at the
      // line, up to the chest, a dip to get under it, and out. His arms follow by themselves, because his hands are on the line
      var LIFT=[[0,-13,17,74,-46,9,3],[18,-12,26,58,-36,9,3],[38,-7,36,36,-22,8,3],[54,-4,40.5,14,-6,2,8],[64,-3,35,5,-2,-13,14],[78,-1,34,3,0,-17,16],[93,0,43,0,8,-17,17]];
      // the posture for a gap of g px under the line at y, his feet on the lower one. sag: how far his knees give. foot: one foot is off the ground
      function lift(x,y,g,o){
        o=o||{};
        var u=Math.max(0,Math.min(REACH,g/s)), i=1; while(i<LIFT.length-1&&u>LIFT[i][0]) i++;
        var a=LIFT[i-1], b=LIFT[i], k=soft((u-a[0])/(b[0]-a[0])), q=a.map(function(v,n){ return mix(v,b[n],k); });
        var hip=q[2]-(o.sag||0), h=q[1]+(o.sway||0), n=leg(6-h,hip-(o.near||0)), f=leg(-6-h,hip-(o.far||0));
        return [x+dir*h*s,y+g-hip*s,q[3]+(o.lean||0),q[4]+(o.head||0),o.yaw==null?.82:o.yaw].concat(n,f,[x+dir*q[5]*s,y,x+dir*q[6]*s,y,u>58?1:0]);
      }
      // a posture given by his hip and by hands that hang in the air, in his own hundredths
      function loose(x,y,p){ return [x,y,p.lean,p.head||0,p.yaw==null?.82:p.yaw].concat(p.l,p.r,[x+dir*p.n[0]*s,y+p.n[1]*s,x+dir*p.f[0]*s,y+p.f[1]*s,p.flip||0]); }
      var SIT={lean:4,l:[80,76,-18],r:[72,66,-16],n:[13,-6],f:[17,-7]}, FLY={lean:10,head:-12,l:[30,46,-30],r:[-10,40,-40],n:[17,-51],f:[24,-45]}, FALL={lean:4,head:14,l:[12,18,-8],r:[-8,16,-12],n:[23,-43],f:[-20,-42]};
      // from landing to down at the line: his feet stay on it while his knees give
      function land(x,y,k){
        var a=[0,42,4,10,23,-20], b=LIFT[0], h=mix(a[0],b[1],k), hip=mix(a[1],b[2],k), up=(1-k)*85*s, n=leg(6-h,hip), f=leg(-6-h,hip);
        return [x+dir*h*s,y-hip*s,mix(a[2],b[3],k),mix(a[3],b[4],k),.82].concat(n,f,[x+dir*mix(a[4],b[5],k)*s,y-up,x+dir*mix(a[5],b[6],k)*s,y-up,0]);
      }
      function sat(x,y){ return loose(x,y-4.8*s,SIT); }
      // he takes over himself: sits on the line and swings his legs
      function rest(x,y){ m.reach(null); m.place(x,y); m.pose('sit',0); m.play('swing',{ms:500}); P=null; }

      // ---------- getting there. A leap from where he is to a line: up over whatever is in the way, and down onto it, knees bent, hands at the line
      function leap(x1,y1,still,ms){
        var a=P||sat(m.at.x,m.at.y), G=4300, x0=a[0], y0=a[1], y9, peak, t1, t2, T;
        if(Math.abs(x1-x0)>8) turnTo(x1>x0?1:-1); else turnTo(-1);
        y9=y1-43*s;                                                             // his hip when his feet touch
        peak=Math.min(y0-10,y9-12); t1=Math.sqrt(2*(y0-peak)/G); t2=Math.sqrt(2*(y9-peak)/G); T=(t1+t2)*1000; if(ms) T=ms;
        var kick=t1/(t1+t2);
        return run(T,function(k){
          var t=k*(t1+t2)-t1, x=mix(x0,x1,k), y=peak+G*t*t/2;
          if(k>kick*.8&&Math.abs(x1-x0)>8) turnTo(-1);                            // he lands facing the page
          var air=between(loose(x,y,FLY),loose(x,y,FALL),soft((k-kick*.5)/.5));
          var p=k<.2?between(shift(a,x,y),air,soft(k/.2)):air;
          show(p);
        },still).then(function(ok){                                              // lands, and is already down at the line
          if(!ok) return false; turnTo(-1);
          return run(170,function(k){ show(land(x1,y1,1-(1-k)*(1-k))); },still);
        });
      }
      function shift(p,x,y){ var q=p.slice(), dx=x-p[0], dy=y-p[1]; [0,11,13].forEach(function(i){ q[i]+=dx; }); [1,12,14].forEach(function(i){ q[i]+=dy; }); return q; }

      // ---------- the heave. The one number is h, the whole gap: up to his reach it is his arms and legs, after that the list drops away under him
      var PULL=[[0,0],[.12,.02],[.3,.5],[.42,.6],[.5,.63],[.68,1]];               // when he is how far: to the chest, a breath, out
      function pull(k){ for(var i=1;i<PULL.length;i++) if(k<=PULL[i][0]) return mix(PULL[i-1][1],PULL[i][1],soft((k-PULL[i-1][0])/(PULL[i][0]-PULL[i-1][0]))); return 1; }
      function heave(i,still){
        var x=lane(), y=line(i), w=under(i), T=w?1150:900;
        return run(T,function(k){
          var e=w?k:k*.68, g=full*pull(e), d=w?1-Math.pow(1-Math.max(0,(k-.6)/.4),3):0;
          if(g>=full-.01||!w){ set(i,g,w*d); } else { set(i,g,0); }
          show(lift(x,y,g,{sag:d>0&&d<1?2.4*Math.sin(Math.PI*d):0}));
        },still);
      }

      // ---------- holding. He breathes; after some seconds it gets heavy: the gap gives a little, he shifts his feet, he looks at you, he pushes it up again
      function hold(i,still){
        var x=lane(), y=line(i), w=under(i), round=10.5;
        run(1e9,function(k,n){
          if(!hold.t) hold.t=n; var t=(n-hold.t)/1000, r=t%round, heavy=soft((r-5)/2.6)*(1-soft((r-9.3)/.5));
          if(!near(y)) return;                                                   // nobody is looking. He holds on
          var shake=heavy*(.55+.45*Math.sin(t*2.3))*(Math.sin(t*57)*.55+Math.sin(t*83)*.35), g=full-heavy*3.6*s+shake*.7*s;
          var a=soft((r-7)/.22)*(1-soft((r-7.3)/.22)), b=soft((r-7.8)/.22)*(1-soft((r-8.1)/.22)), you=r>1.7&&r<3.4||r>8.2;
          set(i,g,w);
          show(lift(x,y,g,{sag:.5+.5*Math.sin(t*1.9)+heavy*1.2,near:a*5,far:b*5,sway:shake*.5+(b-a)*1.6,lean:shake*1.2,head:shake*1.5+heavy*4,yaw:you?0:.82}));
        },still); hold.t=0;
      }
      function near(y){ var t=W.getBoundingClientRect().top+y; return t>-120&&t<innerHeight+120; }

      // ---------- shutting. The gap goes without him: it falls to, and gives one small jump when it is closed
      function shut(i){
        var r=rows[i], me=++r.turn, h0=r.g+r.w, g0=r.g, box=r.gap.getBoundingClientRect();
        function still(){ return me===r.turn; }
        function gone(){ set(i,0,0); r.gap.classList.remove('in'); r.u&&all('#p-g'+i+' .win').forEach(function(e){ Covers.hold(e,true); }); }
        if(!h0){ gone(); return Promise.resolve(true); }
        if(box.bottom<60){ gone(); if(box.bottom<60) window.scrollBy(0,-h0); return Promise.resolve(true); }      // out of sight above you: the page stays where it is
        return run(200+Math.min(170,h0*.5),function(k){ var h=h0*(1-Math.pow(k,2.1)); set(i,Math.min(g0,h),Math.max(0,h-g0)); },still)
          .then(function(ok){ return ok&&run(190,function(k){ set(i,Math.sin(Math.PI*k)*(1-k)*9,0); },still); })
          .then(function(ok){ if(ok) gone(); return ok; });
      }

      // so much of the page is on the screen that the whole gap can be seen. Your own scrolling always wins
      function fit(i,prev){
        var top=rows[i].b.getBoundingClientRect().top, bar=innerWidth<760?74:96, h=rows[i].b.offsetHeight+full+(rows[i].u?under(i):0);
        if(prev>=0&&prev<i&&rows[prev].gap.getBoundingClientRect().bottom>=60) top-=rows[prev].g+rows[prev].w;
        var d=top<bar?top-bar:Math.max(0,Math.min(top+h+(document.getElementById('sw')?64:20)-innerHeight,top-bar));      // only as far as needed: what fits already stays where it is
        if(Math.abs(d)>8) Site.glide(scrollY+d,1000);
      }

      // ---------- a name was picked
      async function pick(i){
        if(quiet){ var is=!rows[i].g; tell(i,is); set(i,is?full:0,is?under(i):0); if(!is) rows[i].gap.classList.remove('in'); return; }      // no motion: all are open, each one shuts by itself
        var me=++job, prev=open, still=function(){ return me===job&&!dead; };
        rows.forEach(function(r,n){ if(n!==i&&(r.g||r.w||n===prev)){ r.busy=0; tell(n,false); if(m||n===prev||r.g) shut(n); } });
        if(prev===i){                                                            // the same one again: he lets go
          open=-1; tell(i,false); var y=line(i); shut(i);
          if(m){ var x=middle(i,ends(i)?-1:i+1); hush(); if(await leap(x,y,still)) await settle(y,still,x); }
          return;
        }
        if(m) m.look(null);
        rows[i].busy=1; open=i; build(i); rows[i].turn++; tell(i,true); fit(i,prev);
        if(rows[i].u) all('#p-g'+i+' .win').forEach(function(e){ Covers.hold(e,false); });
        if(!m){ await run(420,function(k){ var h=(full+under(i))*soft(k); set(i,Math.min(full,h),Math.max(0,h-full)); },still); return; }
        hush(i);
        var to=line(i); for(var n=0;n<i;n++) to-=rows[n].g+rows[n].w;            // where the line will be once the others are shut
        if(rows[i].g){ set(i,0,0); }
        if(!await leap(lane(),to,still)) return;
        if(!await heave(i,still)) return;
        rows[i].busy=0; hold(i,still); clearTimeout(later); later=setTimeout(follow,900);
      }
      // from down at the line to sitting on it: his hands stay where they are, his legs go over
      async function settle(y,still,x){
        x=x==null?lane():x; var a=P, c=sat(x,y), d=c.slice(); d[11]=a[11]; d[12]=a[12]; d[13]=a[13]; d[14]=a[14]; d[2]=22;
        if(!await run(300,function(k){ show(between(a,d,soft(k))); },still)) return;
        if(!await run(260,function(k){ show(between(d,c,soft(k))); },still)) return;
        rest(x,y);
      }

      // ---------- company. He sits where you can see him: when you have scrolled away and stand still, he comes after you.
      // From above he drops in, from below he climbs up. What he holds open he holds for as long as you can see any of it
      function follow(){
        if(!m||quiet||!here||dead||(open<0&&P)) return;
        var top=W.getBoundingClientRect().top, y=m.at.y+top, bar=innerWidth<760?60:78, l, i=open;
        if(i>=0){
          if(rows[i].busy||rows[i].gap.querySelector(':focus-visible')) return;            // he is still at it, or the keyboard is in there
          var g=rows[i].gap.getBoundingClientRect(); if(g.bottom>bar+40&&g.top<innerHeight-60) return;
          job++; open=-1; tell(i,false); y=g.top; P=null; if(!lines().some(function(e){ var v=e.y+top; return v>150&&v<innerHeight-90&&e.i!==i; })) { open=i; tell(i,true); pickAgain(); return; }
          shut(i); top=W.getBoundingClientRect().top; m.reach(null);
        }
        else if(y>bar+size*.75&&y<innerHeight-30) return;
        l=lines().filter(function(e){ var v=e.y+top; return v>150&&v<innerHeight-90; }); if(!l.length) return;
        l=l.filter(function(e){ return e.top; })[0]||l[0];
        if(y>=innerHeight-40) climb(l); else drop(l,-top);
      }
      function lines(){
        return tops.map(function(e){ return {y:up(e),top:1,e:e}; }).concat(rows.map(function(r,i){ return {y:line(i),i:i}; }));
      }
      async function drop(l,screen){
        var me=++job, still=function(){ return me===job&&!dead; }, x=place(l);
        m.look(null); P=loose(x,screen-60,FALL); hush();
        if(await leap(x,l.y,still)) await settle(l.y,still,x);
      }

      W.addEventListener('click',function(e){ var b=e.target.closest('.p-b'); if(b) asked=true; if(b) pick(rows.findIndex(function(r){ return r.b===b; })); });
      // with a mouse: while he sits there he follows it with his eyes
      W.addEventListener('pointermove',function(e){ if(m&&!P&&here&&e.pointerType==='mouse'){ var b=W.getBoundingClientRect(); m.look(e.clientX-b.left,e.clientY-b.top); } });
      W.addEventListener('pointerleave',function(){ if(m&&!P) m.look(null); });
      // the menu's Approach is a row of the second list: he goes there and opens it
      function menu(e){ var a=e.target.closest&&e.target.closest('.links span,a[href="#approach"]'); if(a&&/^approach$/i.test(a.textContent.trim())){ clearTimeout(menu.t); menu.t=setTimeout(function(){ var i=rows.findIndex(function(r){ return r.li.id==='approach'; }); if(!dead&&open!==i) pick(i); },1350); } }
      window.addEventListener('click',menu,true);

      // ---------- an invitation, once. Nobody has picked anything for a while: he lifts the first line a little, a strip of sky shows, he looks at you, and lets it down
      var asked=false, wait=0;
      function invite(){
        clearTimeout(wait); if(asked||quiet||dead||!m) return;
        wait=setTimeout(function(){
          var y=line(0)+W.getBoundingClientRect().top;
          if(asked||dead||open>=0||P||document.hidden||y<150||y>innerHeight-170||Math.abs(m.at.y-up(tops[0]))>2) return;
          asked=true; peek();
        },4600);
      }
      async function peek(){
        var me=++job, still=function(){ return me===job&&!dead; }, x=lane(), y=line(0), r=rows[0], g=46*s, w=30*s;
        function to(k){ set(0,g*k,w*k); show(lift(x,y,g*k)); }
        build(0); hush(0); m.look(null);
        if(!await leap(x,y,still)) return;
        r.turn++; r.gap.querySelector('.p-s').style.opacity='0'; r.gap.classList.add('in');
        function words(){ r.gap.querySelector('.p-s').style.opacity=''; }
        if(!await run(560,function(k){ to(soft(k)); },still)) return words();
        if(!await run(1250,function(k){ var e=soft(k/.16)*(1-soft((k-.86)/.14)); set(0,g,w); show(lift(x,y,g,{yaw:.82*(1-e),sag:.6*Math.sin(k*7)})); },still)) return words();
        if(!await run(420,function(k){ to(1-soft(k)); },still)) return words();
        set(0,0,0); r.gap.classList.remove('in'); words(); hush();
        await settle(y,still,middle(0,1)); if(still()) follow();
      }

      // ---------- arriving. Two hands on the line, then hair and eyes, a look round, and up. Until his legs come over he is behind the paper
      function seat(e){ return e===tops[0]?W.clientWidth*(innerWidth<760?.555:.6):e===tops[1]?W.clientWidth*.66:W.clientWidth*.5; }
      function place(l){ return l.top?seat(l.e):middle(l.i,ends(l.i)?-1:l.i+1); }
      async function climb(l){
        var me=++job, still=function(){ return me===job&&!dead; }, y=l.y, x=place(l), e=m.el, cut=null;
        function hide(k){ cut=k; e.style.clipPath=k>=1?'':'inset(-50% -50% '+((1-k)*40).toFixed(1)+'% -50%)'; }
        P=null; m.reach(null); m.look(null); turnTo(1); m.place(x,y); m.pose('hang',0); hide(0); e.style.opacity='1';
        hush();
        var W1=[[0,0],[.1,.02],[.3,.46],[.62,.47],[.86,.8],[1,1]];                // when he is how far in the clip
        await run(2500,function(k){
          var i=1; while(k>W1[i][0]) i++; var c=mix(W1[i-1][1],W1[i][1],soft((k-W1[i-1][0])/(W1[i][0]-W1[i-1][0])));
          m.look.apply(m,k>.34&&k<.47?[x-90,y-20]:k<.62&&k>.47?[x+90,y-20]:[null]);
          var h=soft((c-.62)/.22); m.reach(c<.84?{far:[x+mix(-25,10,h)*s,y-11*h*s]}:null);      // one hand on each side of his head
          m.scrub('climbon',c); hide(soft((c-.68)/.16));
        },still);
        hide(1); m.look(null); m.reach(null); if(still()){ m.play('swing',{ms:400}); invite(); }
      }

      var here=false, later=0;
      function arrive(){ if(here||!m||quiet) return; var t=tops[0].getBoundingClientRect().top; if(t<innerHeight*.86&&t>40){ here=true; climb(lines()[0]); setTimeout(function(){ if(!dead) WORK.forEach(function(w){ new Image().src=picture(w); }); },2600); } }

      function frame(){}
      function measure(){
        size=innerWidth<760?84:104; s=size/100; full=Math.round(REACH*s); W.style.setProperty('--r',full+'px');
      }
      measure();
      if(window.Man&&Man.mount){
        m=Man.mount(W,{x:seat(tops[0]),y:up(tops[0]),size:size,dir:1,pose:'sit'});
        if(!quiet) m.el.style.opacity='0';
      }
      if(quiet){ rows.forEach(function(r,i){ build(i); tell(i,true); set(i,full,under(i)); }); if(m) m.pose('sit',0); }

      return {
        frame:function(){ arrive(); if(scrollY!==frame.y){ frame.y=scrollY; clearTimeout(later); later=setTimeout(follow,300); if(here) invite(); } return false; },
        size:function(){ measure(); if(open>=0){ job++; pickAgain(); } },
        kill:function(){ dead=true; job++; clearTimeout(later); clearTimeout(wait); clearTimeout(menu.t); window.removeEventListener('click',menu,true); if(m) m.kill(); }
      };
      function pickAgain(){ var i=open, me=job, still=function(){ return me===job&&!dead; }; if(m) m.resize(size); set(i,full,under(i)); if(m) hold(i,still); }
    }
  };
})();

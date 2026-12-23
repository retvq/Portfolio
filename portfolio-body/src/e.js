// Body e, "The quiet list".
// One plain sentence per project. Under each sentence lies a slit of painted sky: a painting that is closed.
// Without a touch, the painting nearest the middle of the screen stands ajar with its monitor playing, and hands
// that over to the next one as you scroll. Touch the line and the slit opens into the whole painting.
// Everything after the work is the same list going on: how I work, the plain facts, and me.
(function(){

  // The order down the page: the products, the open source one, then the two hackathons as the sky goes dark.
  var ORDER=['utilpulse','meetingiq','crm','utildraw','rag','devhack','sih'];

  // Behind each name, the one thing worth knowing before you open it
  var AFTER={
    utilpulse:'99.95% uptime, in daily use',
    meetingiq:'90+ meetings so far',
    crm:'Client build, name withheld',
    utildraw:'Solo build, my first at work',
    rag:'Open source',
    devhack:'3,500+ registrations in 2025',
    sih:'Grand Finale winner, 2024'
  };

  // Names inside the notes and the facts. Each one leads back up to its own row
  var BACK={'CRM':'crm','UtilPulse':'utilpulse','MeetingIQ':'meetingiq','Smart India Hackathon':'sih','DevHack':'devhack'};
  function link(t){ return t.replace(/CRM|UtilPulse|MeetingIQ|Smart India Hackathon|DevHack/,function(n){ return '<button class="ix-to" data-go="'+BACK[n]+'">'+n+'</button>'; }); }

  // Which part of each painting shows through its slit, as a share of the painting's height
  var BAND={day:.31,white:.18,gold:.3,dawn:.42,dusk:.3,night:.34};

  // The last three lines are about me. What looks out of their slits: a letter and two resumes
  function sheet(role){
    return '<div class="ix-cv"><h4>Ritvik Vasundh</h4><p>'+role+'</p>'+[96,88,92,0,54,97,90,94,71].map(function(n){ return '<i style="width:'+n+'%"></i>'; }).join('')+'</div>';
  }
  var MINE=[
    {sky:'dawn',band:.3,bar:'New message',in:function(){ return '<div class="ix-new"><p><span>To</span>'+ME.mail+'</p><p><span>Subject</span><i></i></p></div>'; }},
    {sky:'day',band:.17,bar:'Ritvik_Vasundh_FDE.pdf',in:function(){ return sheet('AI Engineer, client-facing delivery'); }},
    {sky:'gold',band:.45,bar:'Ritvik_Vasundh_AI_Engineer.pdf',in:function(){ return sheet('AI Production Engineer, LLM applications'); }}
  ];

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function title(h){ return h[0]+' <em class="sc">'+h[1]+'</em>'; }

  // One project: the sentence, the name, the slit, and what comes out of it
  function row(id){
    var w=project(id), c=COPY.e.projects[id];
    return '<li class="ix-r new" data-id="'+id+'" style="--b:calc(var(--H)*'+BAND[w.sky]+')">'+
      '<h3><button class="ix-h" aria-expanded="false" aria-controls="ix-'+id+'">'+
        '<span class="ix-say">'+c.s+'</span>'+
        '<span class="ix-n"><b>'+w.n+'</b><span>'+AFTER[id]+'</span></span>'+
        '<i class="ix-p" aria-hidden="true"></i>'+
      '</button></h3>'+
      '<div class="ix-v" id="ix-'+id+'">'+
        '<div class="ix-c"><div class="ix-f"><div class="ix-d"><div class="ix-e">'+Site.sky(w.sky,2)+'<div class="ix-m"></div></div></div></div></div>'+
        '<div class="ix-cap"><p>'+c.p+'</p><button class="ix-b" data-story="'+id+'"><span>'+COPY.e.more+'</span>'+Site.ico.arr+'</button></div>'+
      '</div></li>';
  }

  // A line about me: the same row, but it leads out of the page
  function mine(say,note,href,i){
    var m=MINE[i];
    return '<li class="ix-r new" data-mine="'+i+'" style="--b:calc(var(--H)*'+m.band+')"><a class="ix-h" href="'+href+'"'+(i?' target="_blank" rel="noopener"':'')+'>'+
      '<span class="ix-say">'+say+'</span><span class="ix-n"><b>'+note+'</b></span><i class="ix-g" aria-hidden="true">'+Site.ico[i?'up':'arr']+'</i></a>'+
      '<div class="ix-v"><div class="ix-c"><div class="ix-e">'+Site.sky(m.sky,1)+'</div></div></div></li>';
  }

  // Every word on its own, so that a line can ink in while it is read
  function words(t){ return t.split(' ').map(function(w){ return '<span>'+w+'</span>'; }).join(' '); }

  function lesson(l,i){
    return '<li><h3 class="ix-ink ix-k'+i+'" aria-label="'+l[0]+'"><span aria-hidden="true">'+words(l[0])+'</span></h3><p class="rv">'+link(l[1])+'</p></li>';
  }

  // The facts from the deck, and one Ritvik confirmed himself after the deck was written.
  // DevHack's registrations are already told in the list, so here only how it began.
  function facts(){
    var f=COPY.e.facts.map(function(x){ return x[0]==='Started'?['Started','DevHack, with two others, in 2024']:x; }), at=f.map(function(x){ return x[0]; }).indexOf('Has spoken at');
    f.splice(at<0?f.length:at,0,['Has hosted','Three international IEEE conferences, about 900 people between them']);
    return f;
  }

  BODIES.e={
    n:'The quiet list',
    d:'One plain line per project. Touch a line and its painting opens.',

    html:function(){
      var C=COPY.e;
      return '<section class="ix-i" id="work"><h2 class="rv"><span>'+C.open.h[0].replace(' in it',' in&nbsp;it')+'</span> <em class="sc">'+C.open.h[1]+'</em></h2><p class="rv" style="--d:.12s">'+C.open.p+'</p></section>'+
        '<section class="ix-w"><ul>'+ORDER.map(row).join('')+'</ul></section>'+
        '<section class="ix-l" id="approach" data-off="96"><h2 class="rv">'+title(C.how.h)+'</h2><ol>'+C.how.items.map(lesson).join('')+'</ol></section>'+
        '<section class="ix-a"><h2 class="rv">'+title(C.who.h)+'</h2><dl>'+facts().map(function(f){ return '<div class="rv"><dt>'+f[0]+'</dt><dd>'+link(f[1])+'</dd></div>'; }).join('')+'</dl></section>'+
        '<section class="ix-z"><h2 class="rv">'+title(C.end.h)+'</h2><ul>'+C.end.rows.map(function(r,i){ return mine(r[0],i?r[1]+', one page':r[1],i?ME.cv[i-1][1]:'mailto:'+ME.mail,i); }).join('')+'</ul></section>';
    },

    init:function(R){
      var quiet=Covers.quiet, fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
      var all=[].slice.call(R.querySelectorAll('.ix-r')), rows=all.filter(function(r){ return r.dataset.id; });
      var EASE='cubic-bezier(.32,.72,.06,1)', MS=640;
      function q(r,s){ return r.querySelector(s); }
      function top(e){ return e.getBoundingClientRect().top; }

      var list=q(R,'.ix-w ul'), last=rows.length-1;
      function phone(){ return innerWidth<861; }
      function bar(){ return phone()?62:88; }                    // what the top bar covers
      // room kept free at the bottom: the preview switcher sits there while the bodies are being compared
      function under(){ return document.getElementById('sw')?64:18; }

      // ---- sizes -----------------------------------------------------------------------------
      // Everything is measured here, once, so that scrolling only has to do sums.
      //   VH     height of the screen. A phone changes it while you scroll, so it is only read when the width changes
      //   P      per row: painting H, sentence head, and where the row starts in the list, y
      //   GAIN   how much taller than a slit a painting stands ajar. 0 on a laptop, where a small preview does this
      var VH=innerHeight, WD=innerWidth, SLIT=48, GAIN=0, P=[], tall=false, live=false;
      function sizes(){
        var w=q(rows[0],'.ix-c').offsetWidth, small=phone(), css=getComputedStyle(R), least=1e4, pitch=1e4;
        SLIT=parseFloat(css.getPropertyValue('--s')); tall=small||quiet; live=tall&&!quiet;
        P=rows.map(function(r,i){
          var h=q(r,'.ix-h'), pad=parseFloat(getComputedStyle(h).paddingTop), head=h.offsetHeight;
          // open, the row, its painting and its caption fill one screen and no more
          var H=VH-bar()-(head-pad)-q(r,'.ix-cap').offsetHeight-under();
          H=Math.round(Math.max(small?Math.min(w*.8,VH-80):300,Math.min(H,w*(small?1:.62))));
          least=Math.min(least,H); pitch=Math.min(pitch,head+SLIT);
          return {r:r,H:H,head:head,pad:pad,band:H*BAND[project(r.dataset.id).sky],d:q(r,'.ix-d'),e:q(r,'.ix-e'),m:q(r,'.ix-m')};
        });
        // ajar, about three quarters of the painting; on a tablet less, or the lines would have too far to travel
        GAIN=!tall?0:Math.round(quiet?least*(small?.76:.6)-SLIT:Math.min(least*.76-SLIT,pitch));
        P.forEach(function(p){ p.r.style.setProperty('--H',p.H+'px'); });
        R.style.setProperty('--gain',GAIN+'px');
        R.classList.toggle('ix-still',quiet); list.classList.toggle('ix-live',live);
        lay();
      }
      function lay(){
        var y=list.offsetTop; open=-1;
        P.forEach(function(p,i){ p.y=p.r.offsetTop-y; p.all=p.r.offsetHeight; if(p.r.classList.contains('open')) open=i; });
        place(true);
      }

      // ---- ajar ------------------------------------------------------------------------------
      // The list always has exactly one GAIN to give away, and the paintings share it: as one closes, the next
      // takes what it lets go. So the list never changes its height and nothing outside it moves. Between two
      // paintings the next sentence slides up like a sash, tied to the scroll: when the finger rests, all rests.
      // An open row stands still. The lines above it and the lines below it then share a GAIN each.
      var open=-1, lead=-2, mid=0, dpr=window.devicePixelRatio||1;
      // the line of the screen where a painting is fully ajar, measured from the top of the list
      function line(){ return (bar()+VH)/2-top(list); }
      function centre(i){ return P[i].y+P[i].head+(SLIT+GAIN)/2; }
      function shares(u){
        var w=P.map(function(){ return quiet?1:0; });
        if(quiet) return w;
        [[0,open<0?last:open-1],[open<0?1e3:open+1,last]].forEach(function(g){
          var i=g[0], f;
          if(i>g[1]) return;
          while(i<g[1]&&u>=centre(i+1)) i++;
          f=i<g[1]?Math.max(0,(u-centre(i))/(centre(i+1)-centre(i))):0;
          f=Math.max(0,Math.min(1,(f-.08)/.84)); f=f*(1+3*f-2*f*f)/2;      // rests a little at both ends, and is never much faster than the finger
          w[i]=1-f; if(i<g[1]) w[i+1]=f;
        });
        return w;
      }
      // how far row i has been pushed down by the paintings above it
      function push(w,i){ for(var k=open>=0&&i>open?open+1:0, o=0;k<i;k++) o+=w[k]; return live&&i!==open?o*GAIN:0; }

      function shift(e,v){ v=v?'0 '+Math.round(v*dpr)/dpr+'px':''; if(e._v!==v){ e._v=v; e.style.translate=v; } }
      function place(force){
        if(!tall){ if(force) P.forEach(function(p){ [p.r,p.d,p.e,p.m].forEach(function(e){ shift(e,0); }); p.r._look=false; p.r.classList.remove('look'); }); play(-1); return; }
        var u=line(), w=shares(u), best=-1;
        if(!force&&Math.abs(u-mid)<.3) return; mid=u;
        P.forEach(function(p,i){
          var k=i===open?0:w[i], g=k*GAIN, b=(Math.min(p.band,p.H-SLIT-GAIN)-p.band)*k, in_=((SLIT+GAIN)*.115-(SLIT-27))*k;
          p.g=g; p.b=-g-b; p.n=k?b+in_:0;
          shift(p.r,push(w,i)); shift(p.d,g); shift(p.e,p.b); shift(p.m,p.n);
          if(!!p.r._look!==k>.02){ p.r._look=k>.02; p.r.classList.toggle('look',p.r._look); }
          if(i!==open&&(best<0||w[i]>w[best])&&(open<0||(i<open)===(u<P[open].y))) best=i;
        });
        if(open>=0&&u>=P[open].y&&(u<=P[open].y+P[open].all||best<0)) best=open;
        // the pictures next in turn are drawn ahead, so that no monitor is empty when its painting opens
        if(live) P.forEach(function(p,i){ var on=Math.abs(i-best)<2; if(!!p.r._warm!==on){ p.r._warm=on; p.r.classList.toggle('warm',on); } });
        play(best);
      }
      // only one cover plays: the one of the painting that is in the lead
      function play(i,force){
        if(quiet||(i===lead&&!force)) return; lead=i;
        P.forEach(function(p,k){ if(p.m.firstChild) Covers.hold(p.m.firstChild,i>=0&&k!==i); });
      }
      // the scroll position at which the top of row i stands at y on the screen
      function seat(i,y0){
        var a=top(list)+scrollY, lo=a+P[i].y-y0, hi=lo+GAIN, S, k;
        if(!live||i===open) return lo;
        for(k=0;k<18;k++){ S=(lo+hi)/2; if(a+P[i].y-S+push(shares((bar()+VH)/2-a+S),i)>y0) lo=S; else hi=S; }
        return S;
      }

      // ---- opening and closing -------------------------------------------------------------
      // The page takes its final shape at once. Everything that moved because of it is put back where
      // it was with a transform and then let go, all on one curve. So the edge of the painting and the
      // rows below it travel as one piece, only transforms are animated, and the touched row never jumps.
      // (Standing ajar uses translate, which adds to a transform, so the two never get in each other's way.)
      var moving=[q(R,'.ix-i')].concat(rows,[].slice.call(R.querySelectorAll('.ix-l,.ix-a,.ix-z')));
      var playing=[], glide=0;

      function run(e,frames,o){
        var a=e.animate(frames,Object.assign({duration:MS,easing:EASE,fill:'backwards'},o||{}));
        playing.push(a); return a;
      }
      function y(v){ return 'translate3d(0,'+v.toFixed(2)+'px,0)'; }

      // what of the painting can be seen right now, also in the middle of a movement
      function seen(p){
        var c=q(p.r,'.ix-c').getBoundingClientRect(), d=p.d.getBoundingClientRect(), e=p.e.getBoundingClientRect();
        return {h:d.bottom-c.top,band:c.top-e.top,mon:top(p.m)-e.top-p.m.offsetTop};
      }

      function toggle(r){
        var me=rows.indexOf(r), will=!r.classList.contains('open'), change=rows.filter(function(x){ return x===r||x.classList.contains('open'); });
        var before=moving.map(top), was=P.map(seen), y0=top(r);
        cancelAnimationFrame(glide); playing.forEach(function(a){ a.cancel(); }); playing=[];
        over=null; peek(null); if(will) fill(r);
        change.forEach(function(x){ var on=x===r&&will; x.classList.toggle('open',on); q(x,'.ix-h').setAttribute('aria-expanded',on); });
        list.classList.toggle('ix-last',will&&me===last);
        lay(); window.scrollTo({top:Math.round(seat(me,y0)),behavior:'instant'}); place(true);
        var after=moving.map(top), at=top(r);
        if(!quiet&&r.animate){
          moving.forEach(function(e,i){
            var now=after[i], d=before[i]-now;
            if(Math.abs(d)<.5||Math.min(now,now+d)>VH*1.4||Math.max(now,now+d)+e.offsetHeight<-VH*.4) return;
            run(e,[{transform:y(d)},{transform:y(0)}]);
          });
          P.forEach(function(p,i){
            var s=was[i], end=seen(p), H=p.H, turned=change.indexOf(p.r)>=0, isOpen=i===open, show={visibility:'visible'}, g=p.g||0, b=p.b||0, n=p.n||0;
            if(!turned&&Math.abs(s.h-end.h)<.5) return;
            run(p.d,[{transform:y(s.h-H-g)},{transform:y(end.h-H-g)}]);
            run(p.e,[{transform:y(H-s.h-s.band-b)},{transform:y(H-end.h-end.band-b)}]);
            run(p.m,[Object.assign({transform:y(s.mon-n)},show),Object.assign({transform:y(end.mon-n)},show)],isOpen?{duration:MS*1.12}:{});
            if(!turned) return;
            run(q(p.r,'.ix-cap'),isOpen?[{opacity:0,transform:y(s.h-H)},{opacity:0,offset:.45},{opacity:1,transform:y(0)}]:[{opacity:1,visibility:'visible'},{opacity:0,visibility:'visible'}],isOpen?{}:{duration:130});
          });
        }
        if(will) settle(r,at);
        Site.kick();
      }

      // if the open row does not fit where it stands, the page moves just far enough
      function settle(r,at){
        var pad=P[rows.indexOf(r)].pad, t=at+pad, h=r.offsetHeight-pad, want=Math.max(bar(),Math.min(t,innerHeight-under()-h)), d=t-want, from=scrollY, t0=0;
        if(Math.abs(d)<1) return;
        if(quiet){ window.scrollTo(0,from+d); return; }
        glide=requestAnimationFrame(function step(n){ if(!t0) t0=n; var k=Math.min(1,(n-t0)/MS); window.scrollTo({top:from+d*(1-Math.pow(1-k,4)),behavior:'instant'}); if(k<1) glide=requestAnimationFrame(step); });
      }
      function stop(){ cancelAnimationFrame(glide); }

      // the monitor is built when it is first needed
      function fill(r){ var m=q(r,'.ix-m'); if(!m.firstChild){ Covers.mount(m,project(r.dataset.id).cover); if(tall) play(lead,true); } }

      rows.forEach(function(r){ q(r,'.ix-h').addEventListener('click',function(){ toggle(r); }); });

      function esc(e){
        var r=q(R,'.ix-r.open'); if(e.key!=='Escape'||!r||document.querySelector('.s-box.in')) return;
        var b=r.getBoundingClientRect(), at=document.activeElement, inside=r.contains(at);
        // out of sight, or the reader has moved on to another line: leave it alone, or that line would jump
        if(b.bottom<0||b.top>innerHeight||(!inside&&at&&at!==document.body)) return;
        toggle(r); if(inside) q(r,'.ix-h').focus({preventScroll:true});
      }

      // ---- the preview on a laptop ----------------------------------------------------------
      // At rest the top of a small monitor looks out of the slit. The slit bulges upwards there and the monitor
      // rises into it: under the pointer, and when the pointer is on no line, for the line nearest the middle of the screen.
      var on=null, next=null, over=null, wait=0, later=0, px=innerWidth/2, cx=0;
      function small(r){
        if(q(r,'.ix-pk')) return;
        var w=project(r.dataset.id), m=MINE[r.dataset.mine], k=document.createElement('div');
        k.className='ix-pk'; k.setAttribute('aria-hidden','true');
        k.innerHTML='<div class="ix-pw"><div class="ix-pc"><div class="ix-pi">'+Site.sky((w||m).sky,1)+'<div class="ix-pm">'+(w?'<div class="ix-ps" data-cover="'+w.cover+'"></div>':
          '<div class="ix-ps"><div class="win"><div class="bar"><s></s><s></s><s></s><b>'+m.bar+'</b></div>'+m.in()+'</div></div>')+'</div></div></div></div>';
        q(r,'.ix-v').appendChild(k); shrink(r); Site.wire(k);
      }
      // a monitor needs about 350 pixels to be drawn well; on a smaller laptop the whole of it is drawn smaller
      function shrink(r){ var m=q(r,'.ix-pm'); if(m) m.style.setProperty('--z',Math.min(1,m.offsetWidth/350).toFixed(3)); }
      function peek(r,ms){
        if(r===next) return;
        next=r; clearTimeout(wait);
        if(on){ on.classList.remove('peek'); on=null; }
        if(r) wait=setTimeout(function(){ on=r; r.classList.add('peek'); Site.kick(); },ms||70);
      }
      function follow(){
        var t=top(list), u=(bar()+VH)/2-t, best=null, near=1e5, up=Math.max(290,Math.min(540,innerWidth*.292))/1.47, b;
        if(over){ b=over.getBoundingClientRect(); if(b.top<innerHeight&&b.bottom>bar()+60){ peek(over.classList.contains('open')||!q(over,'.ix-pk')?null:over); return; } over=null; }
        P.forEach(function(p,i){
          var foot=t+p.y+p.head+SLIT, d=Math.abs(u-(i===open?p.y+p.all/2:p.y+p.head+SLIT-up/2));      // the lower edge of its slit
          if(i===open&&u>p.y&&u<p.y+p.all) d=0;
          if(d>=near) return; near=d;
          best=i!==open&&p.r._ready&&foot<innerHeight-8&&foot>bar()+60?p.r:null;
        });
        peek(best,130);
      }
      function lean(){ return Math.max(-12,Math.min(12,(px/innerWidth-.5)*30)); }
      function move(e){ px=e.clientX; if(on) Site.kick(); }
      if(fine){
        all.forEach(function(r){
          q(r,'.ix-h').addEventListener('pointerenter',function(e){ px=e.clientX; over=r; Site.kick(); });
          q(r,'.ix-h').addEventListener('pointerleave',function(){ over=null; clearTimeout(gone); gone=setTimeout(Site.kick,90); });
        });
        window.addEventListener('pointermove',move,{passive:true});
      }
      var gone=0;

      // ---- each slit is drawn like a line when it is first seen ----------------------------
      // Not on a phone: there a painting may already stand ajar when it comes in, and a hole in its place would be
      // large. Those are made ready well below the screen and are simply there.
      // Lines that were jumped over (the menu, a link) are made ready one by one, the last one first,
      // so that whoever comes back up finds them there.
      sizes();
      function watch(margin,share){ return window.IntersectionObserver&&!quiet?new IntersectionObserver(function(l,io){
        l.filter(function(e){ return e.isIntersecting; }).reverse().reduce(function(ms,e){
          io.unobserve(e.target);
          if(e.boundingClientRect.bottom>0){ first(e.target); return ms; }
          setTimeout(function(){ if(!dead) first(e.target); },ms); return ms+160;
        },60);
      },{rootMargin:'100000px 0px '+margin+' 0px',threshold:share}):null; }
      var inView=watch('-7%',.3), near=watch('70%',0);
      // from then on the top of its monitor looks out of it: the real one on a phone, the small one on a laptop
      function first(r){
        r.classList.remove('new'); dress(r);
        setTimeout(function(){ r._ready=true; Site.kick(); },820);       // drawn: now it may bulge
      }
      function dress(r){ if(r.dataset.id&&tall) fill(r); else small(r); }
      all.forEach(function(r){ var io=live&&r.dataset.id?near:inView; if(io) io.observe(r); else first(r); });

      // ---- on a laptop each of the four lines is as wide as the page ------------------------
      // They get longer, so they get smaller: the voice drops line by line.
      var lines=[].slice.call(R.querySelectorAll('.ix-ink'));
      function measure(){
        lines.forEach(function(h){
          h.style.fontSize=''; if(innerWidth<861) return;
          var t=h.firstChild, f=100; t.style.display='inline-block';
          for(var i=0;i<2;i++){ h.style.fontSize=f+'px'; f=+(h.offsetWidth/t.offsetWidth*f*.996).toFixed(2); }   // twice, letters are not exactly to scale
          h.style.fontSize=f+'px'; t.style.display='';
        });
      }
      measure(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead){ measure(); sizes(); } });

      // ---- the four lines ink in while they are read ---------------------------------------
      var ink=lines.map(function(h){ return {e:h,w:[].slice.call(h.querySelectorAll('span span')),k:-1}; });
      function draw(){
        var vh=innerHeight;
        ink.forEach(function(l){
          if(l.k===1&&!quiet) return;                       // read once, stays read
          var r=l.e.getBoundingClientRect(), k=quiet?1:Math.max(0,Math.min(1,(vh*.9-r.top)/(vh*.4)));
          if(k<=l.k) return; l.k=k;
          l.w.forEach(function(w,i){ var a=Math.max(0,Math.min(1,k*(l.w.length+2)/3-i/3)); w.style.opacity=(.14+.86*a).toFixed(3); });
        });
      }
      // a name in a note leads back to the project the lesson came from
      [].forEach.call(R.querySelectorAll('.ix-to'),function(b){ b.addEventListener('click',function(){
        var r=rows.filter(function(x){ return x.dataset.id===b.dataset.go; })[0], i=rows.indexOf(r);
        Site.glide(function(){ return seat(i,bar()+21-P[i].pad); },900); clearTimeout(later); later=setTimeout(function(){ if(!r.classList.contains('open')) toggle(r); q(r,'.ix-h').focus({preventScroll:true}); },quiet?0:920);
      }); });

      // where the menu stops: Work at the opening sentence, Approach at the four lines, both just under the top bar
      function anchors(){
        [['.ix-i',22,32],['.ix-l',24,16]].forEach(function(a){
          var e=q(R,a[0]); e.setAttribute('data-off',Math.round(bar()+a[phone()?1:2]-parseFloat(getComputedStyle(e).paddingTop)));
        });
      }
      anchors();

      // larger letters or a line that breaks in another place: the list got another height, so measure again
      var dead=false, height=0, ro=window.ResizeObserver?new ResizeObserver(function(){ var h=list.offsetHeight; if(Math.abs(h-height)>1){ height=h; lay(); } }):null;
      if(ro) ro.observe(list);
      window.addEventListener('wheel',stop,{passive:true}); window.addEventListener('touchstart',stop,{passive:true}); document.addEventListener('keydown',esc);
      return {
        frame:function(){
          draw();
          if(tall) place(); else follow();
          if(!on) return false;
          var t=lean(); cx+=(t-cx)*.12; q(on,'.ix-pk').style.setProperty('--x',cx.toFixed(1)+'px');
          return Math.abs(t-cx)>.3;
        },
        size:function(){
          if(innerWidth===WD&&Math.abs(innerHeight-VH)<140) return;       // only the address bar of a phone
          WD=innerWidth; VH=innerHeight; peek(null); measure(); anchors(); sizes();
          all.forEach(function(r){ if(!r.classList.contains('new')) dress(r); shrink(r); });
        },
        kill:function(){
          dead=true; stop(); [wait,later,gone].forEach(clearTimeout); [inView,near].forEach(function(io){ if(io) io.disconnect(); }); if(ro) ro.disconnect();
          R.style.removeProperty('--gain');
          window.removeEventListener('pointermove',move); window.removeEventListener('wheel',stop); window.removeEventListener('touchstart',stop); document.removeEventListener('keydown',esc);
        }
      };
    }
  };
})();

// Body e, "The quiet list".
// One plain sentence per project. Under each sentence lies a slit of painted sky: a painting that is closed.
// Touch the line and the slit opens into the whole painting, with the project's monitor working inside it.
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
        '<div class="ix-c"><div class="ix-d"><div class="ix-e">'+Site.sky(w.sky,2)+'<div class="ix-m"></div></div></div></div>'+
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
      return '<section class="ix-i"><h2 class="rv"><span>'+C.open.h[0].replace(' in it',' in&nbsp;it')+'</span> <em class="sc">'+C.open.h[1]+'</em></h2><p class="rv" style="--d:.12s">'+C.open.p+'</p></section>'+
        '<section class="ix-w" id="work" data-off="70"><ul>'+ORDER.map(row).join('')+'</ul></section>'+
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

      // ---- opening and closing -------------------------------------------------------------
      // The page takes its final shape at once. Everything that moved because of it is put back where
      // it was with a transform and then let go, all on one curve. So the edge of the painting and the
      // rows below it travel as one piece, only transforms are animated, and the touched row never jumps.
      var moving=[q(R,'.ix-i')].concat(rows,[].slice.call(R.querySelectorAll('.ix-l,.ix-a,.ix-z')));
      var playing=[], glide=0;

      function run(e,frames,o){
        var a=e.animate(frames,Object.assign({duration:MS,easing:EASE,fill:'backwards'},o||{}));
        playing.push(a); return a;
      }
      function y(v){ return 'translate3d(0,'+v.toFixed(2)+'px,0)'; }

      // the height at which the row, its painting and its caption fill one screen and no more
      function fit(r){
        var phone=innerWidth<861, w=q(r,'.ix-c').offsetWidth, head=q(r,'.ix-h'), pad=parseFloat(getComputedStyle(head).paddingTop);
        var H=innerHeight-(phone?62:88)-(head.offsetHeight-pad)-q(r,'.ix-cap').offsetHeight-under();
        H=Math.max(phone?w*.8:300,Math.min(H,w*(phone?1:.62)));
        r.style.setProperty('--H',Math.round(H)+'px');
      }
      // room kept free at the bottom: the preview switcher sits there while the bodies are being compared
      function under(){ return document.getElementById('sw')?64:18; }

      // what of the painting can be seen right now, also in the middle of a movement
      function seen(r){
        var m=q(r,'.ix-m'), c=q(r,'.ix-c').getBoundingClientRect(), d=q(r,'.ix-d').getBoundingClientRect(), e=q(r,'.ix-e').getBoundingClientRect();
        return {h:d.bottom-c.top,band:c.top-e.top,mon:top(m)-e.top-m.offsetTop};
      }

      function toggle(r){
        var will=!r.classList.contains('open'), change=rows.filter(function(x){ return x===r||x.classList.contains('open'); });
        var before=moving.map(top), was=change.map(seen), y0=top(r);
        cancelAnimationFrame(glide); playing.forEach(function(a){ a.cancel(); }); playing=[];
        peek(null); if(will){ fill(r); fit(r); }
        change.forEach(function(x){ var on=x===r&&will; x.classList.toggle('open',on); q(x,'.ix-h').setAttribute('aria-expanded',on); });
        var dy=top(r)-y0; if(Math.abs(dy)>.5) window.scrollTo({top:scrollY+dy,behavior:'instant'});
        var after=moving.map(top), at=top(r);
        if(!quiet&&r.animate){
          moving.forEach(function(e,i){ var now=after[i], d=before[i]-now, vh=innerHeight; if(Math.abs(d)<.5||Math.min(now,now+d)>vh*1.4||Math.max(now,now+d)+e.offsetHeight<-vh*.4) return; run(e,[{transform:y(d)},{transform:y(0)}]); });
          change.forEach(function(x,i){
            var H=q(x,'.ix-c').offsetHeight, open=x.classList.contains('open'), end=seen(x), s=was[i], show={visibility:'visible'};
            run(q(x,'.ix-d'),[{transform:y(s.h-H)},{transform:y(end.h-H)}]);
            run(q(x,'.ix-e'),[{transform:y(H-s.h-s.band)},{transform:y(H-end.h-end.band)}]);
            run(q(x,'.ix-m'),[Object.assign({transform:y(s.mon)},show),Object.assign({transform:y(end.mon)},show)],open?{duration:MS*1.12}:{});
            run(q(x,'.ix-cap'),open?[{opacity:0,transform:y(s.h-H)},{opacity:0,offset:.45},{opacity:1,transform:y(0)}]:[{opacity:1,visibility:'visible'},{opacity:0,visibility:'visible'}],open?{}:{duration:130});
          });
        }
        if(will) settle(r,at);
        Site.kick();
      }

      // if the open row does not fit where it stands, the page moves just far enough
      function settle(r,at){
        var head=q(r,'.ix-h'), pad=parseFloat(getComputedStyle(head).paddingTop), bar=innerWidth<861?62:88;
        var t=at+pad, h=r.offsetHeight-pad, want=Math.max(bar,Math.min(t,innerHeight-under()-h)), d=t-want, from=scrollY, t0=0;
        if(Math.abs(d)<1) return;
        if(quiet){ window.scrollTo(0,from+d); return; }
        glide=requestAnimationFrame(function step(n){ if(!t0) t0=n; var k=Math.min(1,(n-t0)/MS); window.scrollTo({top:from+d*(1-Math.pow(1-k,4)),behavior:'instant'}); if(k<1) glide=requestAnimationFrame(step); });
      }
      function stop(){ cancelAnimationFrame(glide); }

      // the monitor is built when it is first needed
      function fill(r){ var m=q(r,'.ix-m'); if(!m.firstChild) Covers.mount(m,project(r.dataset.id).cover); }

      rows.forEach(function(r){ q(r,'.ix-h').addEventListener('click',function(){ toggle(r); }); });

      function esc(e){
        var r=q(R,'.ix-r.open'); if(e.key!=='Escape'||!r||document.querySelector('.s-box.in')) return;
        var b=r.getBoundingClientRect(), at=document.activeElement, inside=r.contains(at);
        // out of sight, or the reader has moved on to another line: leave it alone, or that line would jump
        if(b.bottom<0||b.top>innerHeight||(!inside&&at&&at!==document.body)) return;
        toggle(r); if(inside) q(r,'.ix-h').focus({preventScroll:true});
      }

      // ---- the preview on a laptop ----------------------------------------------------------
      // At rest the top of a small monitor looks out of the slit. Under the pointer the slit bulges
      // upwards there and the monitor rises into it.
      var on=null, wait=0, later=0, px=innerWidth/2, cx=0;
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
      function peek(r){
        clearTimeout(wait);
        if(on&&on!==r){ on.classList.remove('peek'); on=null; }
        if(!r||r===on||r.classList.contains('open')||!q(r,'.ix-pk')) return;
        wait=setTimeout(function(){ on=r; r.classList.add('peek'); Site.kick(); },70);
      }
      function lean(){ return Math.max(-12,Math.min(12,(px/innerWidth-.5)*30)); }
      function move(e){ px=e.clientX; if(on) Site.kick(); }
      if(fine){
        all.forEach(function(r){
          q(r,'.ix-h').addEventListener('pointerenter',function(e){ px=e.clientX; peek(r); });
          q(r,'.ix-h').addEventListener('pointerleave',function(){ peek(null); });
        });
        window.addEventListener('pointermove',move,{passive:true});
      }
      // before anybody has touched the list, the first line shows by itself what the others do
      var hint=window.IntersectionObserver?new IntersectionObserver(function(l){ if(!l[0].isIntersecting) return; hint.disconnect(); later=setTimeout(function(){ if(!on&&!q(R,'.open')) peek(rows[0]); },700); },{threshold:.9}):null;
      if(hint) hint.observe(rows[0]);

      // ---- each slit is drawn like a line when it is first seen ----------------------------
      var io=window.IntersectionObserver&&!quiet?new IntersectionObserver(function(l){ l.forEach(function(e){ if(e.isIntersecting){ first(e.target); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -7% 0px',threshold:.3}):null;
      // from then on the top of its monitor looks out of it: the real one on a phone, the small one on a laptop
      function first(r){
        r.classList.remove('new'); if(r.dataset.id) fit(r);
        if(r.dataset.id&&innerWidth<861) fill(r); else small(r);
      }
      all.forEach(function(r){ if(io) io.observe(r); else first(r); });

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
      measure(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measure);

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
        var r=rows.filter(function(x){ return x.dataset.id===b.dataset.go; })[0], to=top(r)+scrollY-(innerWidth<861?50:64);
        Site.glide(to,900); clearTimeout(later); later=setTimeout(function(){ if(!r.classList.contains('open')) toggle(r); q(r,'.ix-h').focus({preventScroll:true}); },quiet?0:920);
      }); });

      // where the menu stops: the first line with room for its preview, the four lines from the top
      function anchors(){
        var phone=innerWidth<861, l=q(R,'.ix-l');
        q(R,'.ix-w').setAttribute('data-off',phone?58:innerWidth<1000?90:Math.round(innerHeight*.05+130));
        l.setAttribute('data-off',Math.round((phone?86:104)-parseFloat(getComputedStyle(l).paddingTop)));
      }
      anchors();

      var width=innerWidth;
      window.addEventListener('wheel',stop,{passive:true}); window.addEventListener('touchstart',stop,{passive:true}); document.addEventListener('keydown',esc);
      return {
        frame:function(){
          draw();
          if(!on) return false;
          var t=lean(); cx+=(t-cx)*.12; q(on,'.ix-pk').style.setProperty('--x',cx.toFixed(1)+'px');
          return Math.abs(t-cx)>.3;
        },
        size:function(){ if(innerWidth===width) return; width=innerWidth; measure(); anchors(); all.forEach(shrink); rows.forEach(fit); },
        kill:function(){ stop(); clearTimeout(wait); clearTimeout(later); if(io) io.disconnect(); if(hint) hint.disconnect(); window.removeEventListener('pointermove',move); window.removeEventListener('wheel',stop); window.removeEventListener('touchstart',stop); document.removeEventListener('keydown',esc); }
      };
    }
  };
})();

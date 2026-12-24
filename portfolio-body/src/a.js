// Body a, "Painted skies": a walk past seven big paintings.
// Every project is a full painted sky with its monitor working inside it, and the next painting slides over the last.
// The seven are hung seven different ways. The words come from COPY.a, the facts from WORK and ME.
BODIES.a={
  n:'Painted skies',
  d:'Every project is a full sky with a working window. The next slides over the last.',

  html:function(){
    var T=COPY.a, arr=Site.ico.arr, up=Site.ico.up, DARK={utilpulse:1,devhack:1,sih:1}, CLOUD={gold:'a-cloud-gold',dawn:'a-cloud-gold',dusk:'a-cloud-dusk',night:'cl1-night'};

    // "Seven skies, *one window each*": the second half is always the script one
    function head(h){ return h[0]+' <em class="sc">'+h[1]+'</em>'; }

    // a painted sky, in the version made for this place (site/sc/a-<id>-w.webp and -p.webp).
    // Its loose clouds stay on their own side of the picture, so none of them ever passes behind a word
    function sky(id,like,clouds,cls){
      var u=(clouds||[]).map(function(c,i){ return '<u class="a-cl a-cl'+i+'" data-cl="'+c+'"></u>'; }).join('');
      return Site.sky(like,0,cls).replace('data-sky="'+like+'"','data-sky="a-'+id+'"').replace(/<\/div>$/,u+'</div>');
    }

    // on a small phone a few sentences are shorter: everything cut there is said again in the story sheet
    var SHORT={
      meetingiq:'MeetingIQ emails each person their own summary, with their own tasks in it.',
      crm:'A property company wanted to know if they really needed Salesforce. I rebuilt their sales screen in Frappe to compare.',
      utildraw:'Give it a sentence, a picture or a voice note. UtilDraw hands back three flowcharts and says how much it trusts each one.',
      rag:'Most document chat walks straight past tables and figures. This one reads them, and shows the passage behind every answer.',
      devhack:'Our college had never held one that ran for 36 hours. Three of us changed that.',
      sih:'I only joined because a teammate fell ill. Two months later I’d led the AI side and we’d won the Grand Finale.'
    };
    function text(id,p){ return SHORT[id]?'<span class="a-long">'+p+'</span><span class="a-short">'+SHORT[id]+'</span>':p; }

    // one large number and two small ones. The hackathon night leads with the one winner, not with the 500+
    function numbers(id,p){
      var big=p.hero, few=p.small;
      if(id==='sih'){ big=p.small[1]; few=[p.hero,p.small[0]]; }
      return '<p class="a-num"><b>'+big[0]+'</b><span>'+big[1].replace('by me','<span class="a-nb">by me</span>')+'</span></p>'+
        '<ul class="a-few">'+few.map(function(f){ return '<li><b>'+f[0]+'</b> <span>'+f[1].replace('pre-production','<span class="a-nb">pre-production</span>')+'</span></li>'; }).join('')+'</ul>';
    }

    function painting(id){
      var w=WORK.filter(function(x){ return x.id===id; })[0], p=T.projects[id], dusk=id==='devhack';
      var name='<p class="a-k"><b>'+w.n+'</b> <span>'+(id==='sih'?'Winner, 2024':w.k)+'</span></p>';
      var txt='<div class="a-txt">'+(dusk?'':name)+
          '<h3 class="a-t">'+head(p.h)+'</h3>'+
          '<p class="a-o">'+text(id,p.p)+'</p>'+
          '<button class="a-b" data-story="'+id+'" aria-label="'+T.more+', '+w.n+'">'+T.more+arr+'</button>'+
        '</div>';
      // DevHack starts with its number, and a bank of cloud drifts in front of the number's feet
      var nums='<div class="a-nums">'+(dusk?name:'')+numbers(id,p)+'</div>'+
        (dusk?'<img class="a-bank" src="sc/a-cloud-bank.webp" alt="" loading="lazy">':'');
      return '<article class="a-p a-'+id+' '+(DARK[id]?'a-dk':'a-lt')+'" aria-label="'+w.n+'">'+
        '<div class="a-s"><i class="a-rim"></i><div class="a-in">'+sky(id,w.sky,[CLOUD[w.sky]||'a-cloud-day'])+
          '<div class="a-g">'+(dusk?nums+txt:txt+nums)+
            '<div class="a-m" data-cover="'+w.cover+'"></div>'+
          '</div>'+
          '<i class="a-mist"></i>'+
        '</div></div></article>';
    }

    // the wall: every line does what it says
    function line(t){
      if(t==='Listen, then build.') return '<span class="a-hush">Listen,</span> then build.';
      if(t==='Keep a spare.') return '<span class="a-hung">'+t+'</span><span class="a-spare" aria-hidden="true">'+t+'</span>';
      if(t==='Hang the small one first.') return 'Hang the <span class="a-tiny">small one</span> first.';
      return t;
    }

    return ''+
      // the first room: five things people use
      '<section class="a-room" id="work" data-off="1">'+
        '<div class="a-open"><h2><span class="a-sky">'+T.open.h[0]+'</span> <em class="sc">'+T.open.h[1]+'</em></h2><p>'+T.open.p+'</p></div>'+
        ['utilpulse','meetingiq','crm','utildraw','rag'].map(painting).join('')+
      '</section>'+

      // a breath between the rooms: who painted this, and the one that is still wet
      '<section class="a-who">'+
        '<div class="a-me"><h2 class="rv">'+head(T.who.h)+'</h2><p class="a-big rv" style="--d:.08s">'+T.who.p+'</p></div>'+
        '<div class="a-easel rv">'+sky('easel','day')+
          '<div class="a-ez"><h2>'+head(T.now.h)+'</h2><p>'+T.now.p+'</p><ul>'+ME.can.map(function(c){ return '<li>'+c+'</li>'; }).join('')+'</ul></div></div>'+
      '</section>'+

      // the second room: two hackathons, after dark
      '<section class="a-room a-room2">'+
        '<div class="a-open"><h2><span class="a-sky">'+T.hacks.h[0]+'</span> <em class="sc">'+T.hacks.h[1]+'</em></h2><p>'+T.hacks.p+'</p></div>'+
        ['devhack','sih'].map(painting).join('')+
      '</section>'+
      '<ul class="a-also">'+T.hacks.items.map(function(x){ return '<li class="rv"><b>'+x[0]+'</b> '+x[1]+'</li>'; }).join('')+'</ul>'+

      // how I work: the last sky has no frame
      '<section class="a-how" id="approach" data-off="1">'+sky('open','white',['a-cloud-day','a-cloud-day'])+
        '<div class="a-hw"><div class="a-hh"><h2 class="rv">'+head(T.how.h)+'</h2><p class="rv" style="--d:.08s">'+T.how.p+'</p></div>'+
        '<ol>'+T.how.items.map(function(l){ return '<li class="rvw"><h3>'+line(l[0])+'</h3><p>'+l[1]+'</p></li>'; }).join('')+'</ol></div>'+
      '</section>'+

      // the way out: write to me, or take a catalogue home
      '<section class="a-end"><div class="a-bye"><h2 class="rv">'+head(T.end.h)+'</h2><p class="rv" style="--d:.08s">'+T.end.p+'</p>'+
          '<div class="a-links rv" style="--d:.16s"><a class="a-b" href="mailto:'+ME.mail+'">'+T.end.mail+arr+'</a><a class="a-l" href="'+ME.li+'" target="_blank" rel="noopener">LinkedIn</a><a class="a-l" href="'+ME.gh+'" target="_blank" rel="noopener">GitHub</a></div></div>'+
        '<div class="a-cats">'+ME.cv.map(function(c,i){
          return '<a class="a-cat a-cat'+i+' rv" style="--d:'+(.1+i*.1)+'s" href="'+c[1]+'" target="_blank" rel="noopener"><i></i><b>Ritvik Vasundh</b><span>'+T.end.cv[i].replace(/\S+$/,'<span class="a-nb">$&'+up+'</span>')+'</span></a>'; }).join('')+'</div>'+
      '</section>';
  },

  init:function(R){
    var quiet=Covers.quiet, fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!quiet;
    var rooms=[].map.call(R.querySelectorAll('.a-room'),function(el){
      return { el:el, open:el.querySelector('.a-open'), list:[].map.call(el.querySelectorAll('.a-p'),function(p){
        return { el:p, s:p.querySelector('.a-s'), mist:p.querySelector('.a-mist'), m:p.querySelector('.a-m'), y:0, h:0, st:0, t:'', o:'', mt:'', deep:-1, far:0 };
      }) };
    });
    var vh=0, mx=0, my=0, cx=0, cy=0;

    // where every painting lies when nothing is stuck. offsetTop of a stuck element moves, so it is added up from the heights
    function size(){
      vh=innerHeight;
      rooms.forEach(function(r){
        var cs=getComputedStyle(r.el), gap=parseFloat(cs.rowGap)||0, y=parseFloat(cs.paddingTop)+r.open.offsetHeight+parseFloat(getComputedStyle(r.open).marginBottom);
        r.list.forEach(function(p){ p.h=p.el.offsetHeight; p.st=parseFloat(getComputedStyle(p.el).top)||0; p.y=y+gap; y=p.y+p.h; });
      });
    }
    size();
    // the letters of a title may arrive late and change its height: measure again
    var ro=window.ResizeObserver&&new ResizeObserver(function(){ size(); Site.kick(); });
    if(ro) rooms.forEach(function(r){ ro.observe(r.open); });

    function clamp(x){ return x<0?0:x>1?1:x; }
    function move(e){ mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5; Site.kick(); }
    if(fine) window.addEventListener('pointermove',move,{passive:true});

    function frame(){
      if(quiet) return false;
      cx+=(mx-cx)*.08; cy+=(my-cy)*.08;
      rooms.forEach(function(r){
        var top=r.el.getBoundingClientRect().top, L=r.list, i, p, q, depth=0;
        // from the last painting to the first: how far each one is covered, and by how many
        for(i=L.length-1;i>=0;i--){
          p=L[i]; q=L[i+1];
          var y=top+p.y, cover=q?clamp(1-(top+q.y-p.st)/p.h):0;       // 0 free, 1 fully under the next one
          depth=cover*(1+depth);
          var d=Math.min(3,depth), t=d?'translate3d(0,'+(-5*d).toFixed(2)+'px,0) scale('+(1-.03*d).toFixed(4)+')':'';
          if(t!==p.t){ p.t=t; p.s.style.transform=t; }
          var o=cover?(cover*.8).toFixed(3):'0';
          if(o!==p.o){ p.o=o; p.mist.style.opacity=o; }
          var deep=depth>=.995?1:0;
          if(deep!==p.deep){ p.deep=deep; p.el.classList.toggle('a-rest',!!deep); if(p.m.firstChild) Covers.hold(p.m.firstChild,!!deep); }
          // more than a screen away: nothing of it has to be kept ready
          var far=y>vh*2||y+p.h<-vh*.6; if(far!==p.far){ p.far=far; p.el.classList.toggle('a-far',far); }
          // the monitor arrives a little later than its painting, and settles
          if(y<vh&&!deep){
            var a=clamp((y-p.st)/(vh-p.st)), mt='translate3d('+(fine?-cx*14:0).toFixed(1)+'px,'+(a*vh*.09+(fine?-cy*8:0)).toFixed(1)+'px,0)';
            if(mt!==p.mt){ p.mt=mt; p.m.style.transform=mt; }
          }
        }
        // the title of the room lies under the first painting. It is gone before it is covered
        var c=clamp(1-(top+L[0].y-L[0].st)/(r.open.offsetHeight*.7)); if(r.c!==c){ r.c=c; r.open.style.opacity=(1-c).toFixed(3); }
      });
      return Math.abs(mx-cx)>.002||Math.abs(my-cy)>.002;
    }

    // with the keyboard: a browser thinks a stuck painting is in view even when the next one lies on it.
    // So the painting that gets the focus is brought to its resting place
    // (only after the Tab key: a story that closes gives the focus back as well, and then the page has to stay)
    var tabAt=-1e9;
    function key(e){ tabAt=e.key==='Tab'?performance.now():-1e9; }
    document.addEventListener('keydown',key,true);
    function focus(e){
      var el=e.target.closest&&e.target.closest('.a-p');
      if(quiet||!el||performance.now()-tabAt>150||!e.target.matches(':focus-visible')) return;
      rooms.forEach(function(r){ r.list.forEach(function(p){
        if(p.el===el) requestAnimationFrame(function(){ window.scrollTo(0,Math.round(r.el.getBoundingClientRect().top+scrollY+p.y-p.st)); });
      }); });
    }
    R.addEventListener('focusin',focus);
    // where you are, for a phone that is turned: at which painting, and how far on the way to the next one
    function stops(r){ var t=r.el.getBoundingClientRect().top+scrollY; return r.list.map(function(p){ return t+p.y-p.st; }); }
    function mark(){
      for(var i=0;i<rooms.length;i++){ var s=stops(rooms[i]), y=scrollY, n=s.length-1; if(y<s[0]||y>s[n]) continue;
        for(var k=0;k<n-1&&y>=s[k+1];k++); return {i:i,k:k,f:(y-s[k])/(s[k+1]-s[k])}; }
      return null;
    }
    function back(m){ var s=stops(rooms[m.i]); window.scrollTo(0,Math.round(s[m.k]+m.f*(s[m.k+1]-s[m.k]))); }
    return { frame:frame, size:size, mark:quiet?null:mark, back:back, kill:function(){ window.removeEventListener('pointermove',move); document.removeEventListener('keydown',key,true); R.removeEventListener('focusin',focus); if(ro) ro.disconnect(); } };
  }
};

// Body n, "The letter".
// A short letter in one column of large type, with air around every paragraph. A project's name inside a sentence is underlined
// in the colours of its own sky. Touch it and its painting is let down under the paragraph, while the rest of the letter makes room.
// Touch it again and the letter closes up. The painting itself, and the line under it, lead to the whole story.
// Most paintings come by themselves as you reach them, the first one right under the greeting. The air for those is already there,
// so nothing has to move. One paragraph holds two names and waits to be touched.
// The beginning and the end are written by hand, the way people do it with a typed letter.
// The paintings go through one day, from noon to night.
(function(){

  // The letter itself. [project|words] is a name that opens, {a sentence} stays in one piece if it can,
  // _ keeps two words on one line. auto: the one that opens by itself. id: where the menu goes.
  // hand: written by hand, above the words. bye and sign: the end of the letter, also above them.
  var LETTER=[
    {id:'work',hand:'Hello,',t:'Two of us built [utilpulse|UtilPulse]. {It counts the hours} of about_a_hundred people. {Correctly, by_now.}',auto:'utilpulse'},
    {t:'I built [meetingiq|MeetingIQ] by_myself. {It writes the minutes,} so nobody has_to.',auto:'meetingiq'},
    {t:'[utildraw|UtilDraw] draws what you_describe. {[rag|Multi-modal RAG] reads} the PDF you_didn’t. {Please touch.}'},
    {t:'One client sold homes with Salesforce. I rebuilt [crm|their_screen] in_Frappe, and Frappe it_was.',auto:'crm'},
    {id:'approach',t:'I start with the part that worries me most, and promise nothing until it_works.'},
    {t:'I co-founded a_hackathon, [devhack|DevHack]. We asked over 500_companies. {Some said yes.}',auto:'devhack'},
    {t:'I’ve won two national hackathons. [sih|Smart India] was the one with the paperwork.',auto:'sih'},
    {t:'I’m at L&amp;T_Finance now, for Utilitarian_Labs. My code compares loan_papers.'},
    {bye:'See you Monday,',sign:'Ritvik',t:'P.S. I’ve hosted three IEEE conferences and spoken at Microsoft Season of_AI, twice.'}
  ];
  // the second a monitor starts at, where the one in covers-calm.js is not ours: of the five sheets only the last one is left here (n.css)
  var FROM={sih:3.6};

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }

  // a name, and the comma or full stop after it, which must not end up alone on the next line
  function name(m,id,words,after){
    return '<span class="n-nb"><button class="n-w n-'+project(id).sky+'" data-w="'+id+'" aria-expanded="false" aria-controls="n-'+id+'">'+words+'</button>'+after+'</span>';
  }
  // the painting behind a name, closed
  function painting(id){
    var w=project(id);
    return '<div class="n-v" id="n-'+id+'" data-v="'+id+'">'+
      '<div class="n-c"><div class="n-a"><div class="n-b">'+Site.sky(w.sky,0)+'</div><div class="n-m"></div></div></div>'+
      '<button class="n-s" data-story="'+id+'" aria-label="The whole story of '+w.n+'">The whole story'+Site.ico.arr+'</button></div>';
  }
  // written by hand: the frame opens from left to right, the word in it stands still
  function hand(tag,w){ return '<'+tag+' class="n-h rvw"><span><span>'+w+'</span></span></'+tag+'>'; }
  function paragraph(p){
    var ids=[], t=p.t.replace(/_/g,'&nbsp;').replace(/\{/g,'<span class="n-one">').replace(/\}/g,'</span>').replace(/\[(\w+)\|([^\]]+)\]([.,]?)/g,function(m,id,words,after){ ids.push(id); return name(m,id,words,after); });
    return '<section class="n-p'+(p.hand?' n-top':'')+(p.sign?' n-end':'')+(p.auto?' n-room':'')+'"'+(p.id?' id="'+p.id+'" data-off="0"':'')+(p.auto?' data-auto="'+p.auto+'"':'')+'>'+
      (p.hand?hand('h2',p.hand):'')+
      (p.sign?'<p class="n-t n-bye rv">'+p.bye+'</p>'+hand('p',p.sign):'')+
      '<p class="n-t rv">'+t+'</p>'+
      (ids.length?'<div class="n-air">'+ids.map(painting).join('')+'</div>':'')+'</section>';
  }

  BODIES.n={
    n:'The letter',
    d:'A short letter. The underlined words hold pictures.',

    html:function(){ return '<article class="n-l">'+LETTER.map(paragraph).join('')+'</article>'; },

    init:function(R){
      var L=R.querySelector('.n-l'), quiet=Covers.quiet, timers=[], io=null;
      function all(s){ return [].slice.call(L.querySelectorAll(s)); }
      function later(f,ms){ timers.push(setTimeout(f,ms)); }
      function win(v){ return v.querySelector('.win'); }
      function tell(v,on){ L.querySelector('[data-w="'+v.dataset.v+'"]').setAttribute('aria-expanded',on); }

      // Room for a painting, or none. The page takes its final shape at once, and everything below is put back where it was
      // and then moves down with the lower edge of the painting. Closing is the same the other way round.
      function room(v,on){
        var p=v.closest('.n-p'), n=p.nextElementSibling; if(p.classList.contains('n-room')===on) return;
        var y0=n.getBoundingClientRect().top, d;
        p.classList.toggle('n-room',on); d=y0-n.getBoundingClientRect().top;
        if(quiet||!n.animate) return;
        for(;n;n=n.nextElementSibling) n.animate([{transform:'translate3d(0,'+d+'px,0)'},{transform:'none'}],{duration:on?1150:800,easing:'cubic-bezier(.3,0,.12,1)'});
      }

      // One paragraph has room for one painting. A second one is let down over the first, which then goes without a movement.
      function show(v){
        var old=[].filter.call(v.parentNode.children,function(o){ return o!==v&&o.classList.contains('in'); });
        var m=v.querySelector('.n-m');
        if(!win(v)){                                                                        // the monitor is built when it is first asked for
          if(FROM[v.dataset.v]&&!quiet) m.setAttribute('data-at',FROM[v.dataset.v]);
          m.setAttribute('data-cover',v.dataset.v+'-calm'); Site.wire(v);
        }
        else Covers.hold(win(v),false);
        room(v,true); void v.offsetWidth;
        v.classList.remove('cut'); v.classList.add('in'); tell(v,true);
        old.forEach(function(o){
          o.classList.add('under'); tell(o,false); Covers.hold(win(o),true);
          later(function(){ if(!o.classList.contains('under')) return; o.classList.add('cut'); o.classList.remove('in','under'); },quiet?0:1500);
        });
        v.classList.remove('under');
      }
      function hide(v){
        [].forEach.call(v.parentNode.children,function(o){ if(o.classList.contains('under')){ o.classList.add('cut'); o.classList.remove('in','under'); } });
        room(v,false); v.classList.remove('in'); tell(v,false); if(win(v)) Covers.hold(win(v),true);
      }

      // touched near the lower edge of the screen: the page goes on just far enough to see it whole. While the bodies are
      // being compared the tag with their names stands in the corner, so there is a little more room under it
      function fit(v){
        var p=v.closest('.n-p').getBoundingClientRect(), r=v.getBoundingClientRect(), bar=innerWidth<760?74:96, under=document.getElementById('sw')?62:14;
        var d=Math.min(r.bottom+under-innerHeight,p.top-bar);
        if(d>8) Site.glide(scrollY+d,900);
      }

      // by themselves: once the air under the paragraph is well in sight, or was jumped over
      function self(p){ var id=p.getAttribute('data-auto'), v; if(id){ p.removeAttribute('data-auto'); v=L.querySelector('#n-'+id); v.came=performance.now(); show(v); } }

      L.addEventListener('click',function(e){
        var b=e.target.closest('.n-w'), c=e.target.closest('.n-c'), v=b?L.querySelector('#n-'+b.dataset.w):c&&c.parentNode;
        if(!v) return;
        v.closest('.n-p').removeAttribute('data-auto');                                  // from now on it is yours
        if(!b) v.querySelector('.n-s').click();                                          // the painting leads to its story
        else if(!v.classList.contains('in')){ show(v); fit(v); }
        else if(!(performance.now()-v.came<1800)) hide(v);                               // you wanted it open, and it was just coming by itself
      });
      // with the keyboard you are quicker than the page: what the name opens has to be there before the next Tab
      L.addEventListener('focusin',function(e){ var p=e.target.matches('.n-w:focus-visible')&&e.target.closest('[data-auto]'); if(p) self(p); });

      if(quiet||!window.IntersectionObserver) all('[data-auto]').forEach(self);
      else {
        io=new IntersectionObserver(function(l){
          // the first one lets the greeting be written before it comes
          l.forEach(function(e){ if(e.isIntersecting){ io.unobserve(e.target); var p=e.target.parentNode; later(function(){ self(p); },p.classList.contains('n-top')?600:200); } });
        },{rootMargin:'100000px 0px -36% 0px'});
        all('[data-auto]>.n-air').forEach(function(a){ io.observe(a); });
      }

      // the menu's Approach is one sentence: it comes to stand a little above the middle of the screen, where the air over it
      // (--air in n.css) has just pushed the painting before it out of sight
      function middle(){ L.querySelector('#approach').setAttribute('data-off',Math.round(innerHeight*.37)+8); }
      middle();

      return {size:middle,kill:function(){ if(io) io.disconnect(); timers.forEach(clearTimeout); }};
    }
  };
})();

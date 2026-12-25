// Body n, "The letter".
// A short letter in one column of large type, with air under every paragraph. A project's name inside a sentence is underlined
// in the colours of its own sky. The air under that paragraph is exactly as tall as a painting: touch the name and the painting
// is let down into it, its monitor comes up, and nothing else on the page has to move. Four do it by themselves as you reach them.
// One paragraph holds three names and waits to be touched: there the rest of the letter makes room.
// The beginning and the end are written by hand, the way people do it with a typed letter.
(function(){

  // The letter itself. [project|words] is a name that opens, {a sentence} stays in one piece if it can,
  // _ keeps two words on one line. auto: the one that opens by itself. id and off: where the menu goes.
  var LETTER=[
    {id:'work',off:0,hand:'Hello,',t:'This won’t take long. {The underlined words are windows.}'},
    {t:'[utilpulse|UtilPulse] counts the hours of about a hundred people. {At first it got them wrong.} They_told_us.',auto:'utilpulse'},
    {t:'I made [meetingiq|MeetingIQ] so nobody takes minutes, [utildraw|UtilDraw] so nobody draws boxes, and [rag|Multi-modal RAG] so nobody reads the_whole_PDF.'},
    {t:'A property firm asked if it really needed Salesforce. {I built [crm|a CRM] to compare.} It_didn’t.',auto:'crm'},
    {t:'These days I’m at L&amp;T Finance, for Utilitarian_Labs, writing code that compares loan papers and says how sure_it_is.'},
    {t:'I was the substitute at [sih|Smart India Hackathon]. We_won. That makes two national_wins.',auto:'sih'},
    {id:'approach',off:150,t:'I start with the part that worries me most. When that holds, I promise_you the_rest.',bye:'See you Monday,',sign:'Ritvik'},
    {t:'P.S. I also helped start [devhack|DevHack], hosted three international IEEE conferences, and spoke at Microsoft Season of_AI. Twice.',auto:'devhack'}
  ];

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }

  // a name, and the comma or full stop after it, which must not end up alone on the next line
  function name(m,id,words,after){
    return '<span class="n-nb"><button class="n-w n-'+project(id).sky+'" data-w="'+id+'" aria-expanded="false" aria-controls="n-'+id+'">'+words+'</button>'+after+'</span>';
  }
  // the painting behind a name, closed: it waits in the air under the paragraph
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
    return '<section class="n-p'+(p.hand?' n-top':'')+(p.sign?' n-end':'')+(ids.length&&!p.auto?' n-shut':'')+'"'+(p.id?' id="'+p.id+'" data-off="'+p.off+'"':'')+(p.auto?' data-auto="'+p.auto+'"':'')+'>'+
      (p.hand?hand('h2',p.hand):'')+
      '<p class="n-t rv">'+t+'</p>'+
      (p.sign?'<p class="n-t n-bye rv">'+p.bye+'</p>'+hand('p',p.sign):'')+
      (ids.length?'<div class="n-air">'+ids.map(painting).join('')+'</div>':'')+'</section>';
  }

  BODIES.n={
    n:'The letter',
    d:'A short letter. Touch an underlined word and its window opens.',

    html:function(){ return '<article class="n-l">'+LETTER.map(paragraph).join('')+'</article>'; },

    init:function(R){
      var L=R.querySelector('.n-l'), quiet=Covers.quiet, timers=[], io=null;
      function all(s){ return [].slice.call(L.querySelectorAll(s)); }
      function later(f,ms){ timers.push(setTimeout(f,ms)); }
      function word(v){ return L.querySelector('[data-w="'+v.dataset.v+'"]'); }
      function win(v){ return v.querySelector('.win'); }

      // The paragraph that waits keeps no air for its painting. When it opens, the page takes its final shape at once, and everything
      // below is put back where it was and then moves down with the lower edge of the painting. Closing is the same the other way round.
      function room(v,on){
        var p=v.closest('.n-shut'), n=p&&p.nextElementSibling; if(!p||p.classList.contains('n-room')===on) return;
        var y0=n.getBoundingClientRect().top, d;
        p.classList.toggle('n-room',on); d=y0-n.getBoundingClientRect().top;
        if(quiet||!n.animate) return;
        for(;n;n=n.nextElementSibling) n.animate([{transform:'translate3d(0,'+d+'px,0)'},{transform:'none'}],{duration:on?1150:800,easing:'cubic-bezier(.3,0,.12,1)'});
      }

      // One paragraph has room for one painting. A second one is let down over the first, which then goes without a movement.
      function show(v){
        var old=[].filter.call(v.parentNode.children,function(o){ return o!==v&&o.classList.contains('in'); });
        var m=v.querySelector('.n-m');
        if(!win(v)){ m.setAttribute('data-cover',v.dataset.v+'-calm'); Site.wire(v); }      // the monitor is built when it is first asked for
        else Covers.hold(win(v),false);
        room(v,true); void v.offsetWidth;
        v.classList.remove('cut'); v.classList.add('in'); word(v).setAttribute('aria-expanded','true');
        old.forEach(function(o){
          o.classList.add('under'); word(o).setAttribute('aria-expanded','false'); Covers.hold(win(o),true);
          later(function(){ if(!o.classList.contains('under')) return; o.classList.add('cut'); o.classList.remove('in','under'); },quiet?0:1500);
        });
        v.classList.remove('under');
      }
      function hide(v){
        [].forEach.call(v.parentNode.children,function(o){ if(o.classList.contains('under')){ o.classList.add('cut'); o.classList.remove('in','under'); } });
        room(v,false); v.classList.remove('in'); word(v).setAttribute('aria-expanded','false'); if(win(v)) Covers.hold(win(v),true);
      }

      // touched near the lower edge of the screen: the page goes on just far enough to see it whole. While the bodies are
      // being compared the tag with their names stands in the corner, so there is a little more room under it
      function fit(v){
        var p=v.closest('.n-p').getBoundingClientRect(), r=v.getBoundingClientRect(), bar=innerWidth<760?74:96, under=document.getElementById('sw')?62:14, d=Math.min(r.bottom+under-innerHeight,p.top-bar);
        if(d>8) Site.glide(scrollY+d,900);
      }

      L.addEventListener('click',function(e){
        var b=e.target.closest('.n-w'), c=e.target.closest('.n-c'), v;
        if(c){ c.parentNode.querySelector('.n-s').click(); return; }                     // the painting leads to the story too
        if(!b) return;
        v=L.querySelector('#n-'+b.dataset.w); v.closest('.n-p').removeAttribute('data-auto');      // from now on it is yours
        if(b.getAttribute('aria-expanded')==='true') hide(v); else { show(v); fit(v); }
      });

      // by themselves: once the air under the paragraph is well in sight, or was jumped over
      function self(p){ var id=p.getAttribute('data-auto'); if(id){ p.removeAttribute('data-auto'); show(L.querySelector('#n-'+id)); } }
      if(quiet||!window.IntersectionObserver) all('[data-auto]').forEach(self);
      else {
        io=new IntersectionObserver(function(l){
          l.forEach(function(e){ if(e.isIntersecting){ io.unobserve(e.target); later(function(){ self(e.target.parentNode); },200); } });
        },{rootMargin:'100000px 0px -36% 0px'});
        all('[data-auto]>.n-air').forEach(function(a){ io.observe(a); });
      }

      return {kill:function(){ if(io) io.disconnect(); timers.forEach(clearTimeout); }};
    }
  };
})();

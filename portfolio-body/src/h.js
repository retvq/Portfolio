// Body h, "After hours".
// A gallery after closing time: one very long pale wall in the evening, and one lamp. The lamp is always over the thing
// nearest the middle of the screen, so wherever you stop there is one thing in the light and the rest of the wall is dusk.
// Four paintings (a painted sky with its monitor in it), a card where a picture is missing, a few sentences set on the
// wall, and the names of three more that did not fit. The first painting is a house at dusk where one window is still lit.
// A painting or its label opens the story. Whoever touches a painting leaves it hanging a little crooked.
(function(){
  var OPEN={h:'It’s after hours.',s:'Come in.',p:'You may touch the paintings.'};

  // the four on the wall: id of the project, name on the label, its one line, the sky it is painted on
  var HUNG={
    crm:['Real estate CRM','I hung it next to Salesforce. The client kept this one.','dusk'],
    meetingiq:['MeetingIQ','After an hour-long meeting, your own minutes arrive in about two.','white'],
    utilpulse:['UtilPulse','An honest clock for the workday. About 100 people use it every day.','day'],
    sih:['Smart India Hackathon','I was the substitute. It became my second national win, after Smart Agro Hackathon 2023.','night']
  };
  var HOW={h:'I hang it early and watch where people squint.',p:'You get something to use within days. Then I want the complaints.'};
  var LOAN=['On loan','Utilitarian Labs has lent me to L&amp;T Finance, to help build a checker for loan papers.'];
  // the three that did not fit: only their names, the story says the rest
  var STORE={h:'I ran out of wall.',l:[['utildraw','UtilDraw'],['devhack','DevHack'],['rag','Multi-modal RAG']]};
  var END={p:'I’ve hosted about 900 people at three IEEE conferences and spoken twice at Microsoft Season of AI.',h:'Tonight it’s',s:'just you.'};

  function head(o,tag){ return '<'+tag+' class="hh-d">'+o.h+(o.s?' <em class="sc">'+o.s+'</em>':'')+'</'+tag+'>'; }
  function text(t){ return '<p class="hh-t">'+t+'</p>'; }
  function name(id,n){ return '<button class="hh-b" data-story="'+id+'">'+n+Site.ico.arr+'</button>'; }
  function label(title,line){ return '<div class="hh-l"><h3 class="hh-n">'+title+'</h3>'+text(line)+'</div>'; }
  function painting(id,sky){ return '<div class="hh-f"><div class="hh-r"><div class="hh-c">'+Site.sky(sky,0)+'<div class="hh-m" data-cover="'+id+'-calm"></div></div></div></div>'; }
  function stop(cls,inner,more){ return '<section class="hh-s hh-'+cls+'"'+(more||'')+'>'+inner+'</section>'; }
  function hung(id){
    var h=HUNG[id];
    return stop('p hh-'+id,'<div class="hh-w">'+painting(id,h[2])+label(name(id,h[0]),h[1])+'</div>');
  }

  BODIES.h={
    n:'After hours',d:'An empty gallery and one lamp. It follows you.',
    html:function(){
      return '<div class="hh">'+
        stop('o','<div class="hh-w">'+head(OPEN,'h2')+text(OPEN.p)+'</div>',' id="work" data-off="0"')+
        hung('crm')+
        hung('meetingiq')+
        stop('q hh-how','<div class="hh-w">'+head(HOW,'h2')+text(HOW.p)+'</div>',' id="approach"')+
        hung('utilpulse')+
        stop('g','<div class="hh-w"><i></i><i></i>'+label(LOAN[0],LOAN[1])+'</div>')+
        hung('sih')+
        stop('st','<div class="hh-w">'+head(STORE,'h2')+'<ul>'+STORE.l.map(function(p){ return '<li class="hh-n">'+name(p[0],p[1])+'</li>'; }).join('')+'</ul></div>')+
        stop('q hh-end','<div class="hh-w">'+text(END.p)+head(END,'h2')+'</div>')+
      '</div>';
    },

    init:function(root){
      var wall=root.querySelector('.hh'), stops=[].slice.call(root.querySelectorAll('.hh-s')), quiet=Covers.quiet;
      var mid=[], lit=-1, dusk=false, how=root.querySelector('#approach');

      // where the middle of each thing is, counted from the top of the wall
      function measure(){
        var top=wall.getBoundingClientRect().top;
        mid=stops.map(function(s){ var r=s.firstChild.getBoundingClientRect(); return r.top-top+r.height/2; });
        // the menu's "Approach" puts the sentence in the middle of the screen
        how.setAttribute('data-off',Math.round(Math.max(60,(innerHeight-how.offsetHeight)/2)));
      }
      // one lamp: over the thing nearest the middle of the screen. It stays where it is until another one is clearly nearer
      function light(top){
        var y=innerHeight*.52-top, best=lit<0?0:lit;
        mid.forEach(function(m,i){ if(Math.abs(m-y)<Math.abs(mid[best]-y)-(lit<0?0:24)) best=i; });
        if(best===lit) return;
        lit=best;
        stops.forEach(function(s,i){
          s.classList.toggle('on',i===lit);
          [].forEach.call(s.querySelectorAll('.win'),function(w){ Covers.hold(w,i!==lit); });      // in the dark the monitors rest
        });
      }
      // the header's pale mist would hang in this evening like fog, so it goes while the wall is behind the bar
      function mist(r){ var d=r.top<-innerHeight*.3&&r.bottom>innerHeight*.5; if(d!==dusk) Site.clear(dusk=d); }
      // you may touch them: a painting and its label open the story, and the painting hangs a little crooked from then on
      function touched(e){
        var t=e.target.closest('.hh-f,.hh-l'), w=t&&t.closest('.hh-p .hh-w'); if(!w) return;
        w.querySelector('.hh-r').classList.add('hh-x');
        var b=w.querySelector('.hh-b'); if(!b.contains(e.target)) Story.open(b.getAttribute('data-story'),b);      // the name itself is a button and does it alone
      }
      wall.addEventListener('click',touched);

      measure();
      if(quiet) stops.forEach(function(s){ s.classList.add('on'); });
      var ro=window.ResizeObserver?new ResizeObserver(function(){ measure(); Site.kick(); }):null;
      if(ro) ro.observe(wall);
      return {
        frame:function(){ var r=wall.getBoundingClientRect(); mist(r); if(!quiet) light(r.top); return false; },
        size:measure,
        kill:function(){ if(ro) ro.disconnect(); Site.clear(false); wall.removeEventListener('click',touched); }
      };
    }
  };
})();

// Body h, "After hours".
// A gallery after closing time: one very long pale wall in the evening, and one lamp. The lamp is always over the thing
// nearest the middle of the screen, so wherever you stop there is one thing in the light and the rest of the wall is dusk.
// Four paintings (a painted sky with its monitor in it), a card where a picture is missing, three small ones in the
// storeroom, and a few sentences set on the wall. A painting or its label opens the story. Whoever touches a painting
// leaves it hanging a little crooked.
(function(){
  var OPEN={h:'We’re closed.',s:'Come in.',p:'The light follows you. You may touch the paintings.'};

  // the four on the wall: id of the project, name on the label, its one line, how many clouds drift by
  var HUNG={
    utilpulse:['UtilPulse','Tells about 100 people where their workday went.',1],
    meetingiq:['MeetingIQ','Everyone in the meeting gets their own minutes. Takes about two.',0],
    crm:['Real estate CRM','I hung it next to Salesforce. The client kept this one.',0],
    sih:['Smart India Hackathon','I was the substitute. It became my second national win, after Smart Agro Hackathon 2023.',0]
  };
  var HOW={h:'I hang it early and watch where people',s:'squint.',p:'You get something to use within days. Then I want the complaints.'};
  var LOAN=['On loan','Utilitarian Labs has lent me to L&amp;T Finance, to help build a checker for loan papers.'];
  // the three in the storeroom
  var STORE={h:'In the',s:'storeroom',l:[
    ['utildraw','UtilDraw','Ask for one flowchart, get three.'],
    ['devhack','DevHack','The 36-hour hackathon our college was missing.'],
    ['rag','Multi-modal RAG','Answers from a PDF, tables and all.']]};
  var END={p:'I’ve hosted three international IEEE conferences, about 900 people in all, and spoken twice at Microsoft Season of AI.',h:'Tonight it’s',s:'just you.'};

  function sky(id){ return WORK.filter(function(w){ return w.id===id; })[0].sky; }
  function head(o,tag){ return '<'+tag+' class="hh-d">'+o.h+' <em class="sc">'+o.s+'</em></'+tag+'>'; }
  function text(t){ return '<p class="hh-t">'+t+'</p>'; }
  // the name on a label is the button; the whole label and the painting itself answer to a touch as well
  function label(id,name,line){ return '<div class="hh-l"><h3><button class="hh-b hh-n" data-story="'+id+'">'+name+Site.ico.arr+'</button></h3>'+text(line)+'</div>'; }
  function painting(id,clouds,inside){ return '<div class="hh-f"><div class="hh-r"><div class="hh-c">'+Site.sky(sky(id),clouds)+(inside||'')+'</div></div></div>'; }
  function stop(cls,inner,more){ return '<section class="hh-s hh-'+cls+'"'+(more||'')+'>'+inner+'</section>'; }
  function hung(id){
    var h=HUNG[id];
    return stop('p hh-'+id,'<div class="hh-w">'+painting(id,h[2],'<div class="hh-m" data-cover="'+id+'-calm"></div>')+label(id,h[0],h[1])+'</div>');
  }

  BODIES.h={
    n:'After hours',d:'An empty gallery and one lamp. It follows you.',
    html:function(){
      return '<div class="hh">'+
        stop('o','<div class="hh-w">'+head(OPEN,'h2')+text(OPEN.p)+'</div>',' id="work" data-off="0"')+
        hung('utilpulse')+
        hung('meetingiq')+
        stop('q hh-how','<div class="hh-w">'+head(HOW,'h2')+text(HOW.p)+'</div>',' id="approach"')+
        hung('crm')+
        stop('g','<div class="hh-w"><i></i><i></i><div class="hh-l"><h3 class="hh-n">'+LOAN[0]+'</h3>'+text(LOAN[1])+'</div></div>')+
        hung('sih')+
        stop('st','<div class="hh-w">'+head(STORE,'h2')+'<ul>'+STORE.l.map(function(p){ return '<li class="hh-'+p[0]+'">'+painting(p[0],0)+label(p[0],p[1],p[2])+'</li>'; }).join('')+'</ul></div>')+
        stop('q hh-end','<div class="hh-w">'+text(END.p)+head(END,'h2')+'</div>')+
      '</div>';
    },

    init:function(root){
      var wall=root.querySelector('.hh'), stops=[].slice.call(root.querySelectorAll('.hh-s')), quiet=Covers.quiet;
      var mid=[], lit=-1, how=root.querySelector('#approach');

      // where the middle of each thing is, counted from the top of the wall
      function measure(){
        var top=wall.getBoundingClientRect().top;
        mid=stops.map(function(s){ var r=s.firstChild.getBoundingClientRect(); return r.top-top+r.height/2; });
        // the menu's "Approach" puts the sentence in the middle of the screen
        how.setAttribute('data-off',Math.round(Math.max(60,(innerHeight-how.offsetHeight)/2)));
      }
      // one lamp: over the thing nearest the middle of the screen. It stays where it is until another one is clearly nearer
      function light(){
        var y=innerHeight*.52-wall.getBoundingClientRect().top, best=lit<0?0:lit;
        mid.forEach(function(m,i){ if(Math.abs(m-y)<Math.abs(mid[best]-y)-(lit<0?0:24)) best=i; });
        if(best===lit) return;
        lit=best;
        stops.forEach(function(s,i){
          s.classList.toggle('on',i===lit);
          [].forEach.call(s.querySelectorAll('.win'),function(w){ Covers.hold(w,i!==lit); });      // in the dark the monitors rest
        });
      }
      // you may touch them: a painting opens the same story as its label, and hangs a little crooked from then on
      function touched(e){
        var f=e.target.closest('.hh-f'), b=e.target.closest('.hh-b'), all=(f||b)&&(f||b).closest('li,.hh-w'); if(!all) return;
        all.querySelector('.hh-r').classList.add('hh-x');
        if(f){ b=all.querySelector('.hh-b'); Story.open(b.getAttribute('data-story'),b); }
      }
      wall.addEventListener('click',touched);

      measure();
      if(quiet) stops.forEach(function(s){ s.classList.add('on'); });
      var ro=window.ResizeObserver?new ResizeObserver(function(){ measure(); Site.kick(); }):null;
      if(ro) ro.observe(wall);
      return {
        frame:function(){ if(!quiet) light(); return false; },
        size:measure,
        kill:function(){ if(ro) ro.disconnect(); wall.removeEventListener('click',touched); }
      };
    }
  };
})();

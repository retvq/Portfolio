// Body ac, first parts: they come out in step, who he is, the shadow that walks on alone, work.
(function(){
  var FLOOR='<div class="ac-floor"><i class="ac-line"></i></div>';
  // on a wide screen he stops nearer to the edge and comes a little quicker
  function big(k){ return k.W()>=760; }
  function at(k,p){ return k.W()*(big(k)?.21:p); }
  function pace(k){ return {speed:1.5}; }
  // he waits near the left edge while nobody sees his place, so that he always comes from the left
  function start(k){ return big(k)?k.W()*.07:50; }
  function line(k){ return k.box('.ac-line').t; }

  // nothing odd yet: two in perfect step
  AC.part(10,{name:'out',hour:'dawn',from:'left',x:start,dir:'right',floor:line,
    html:function(){ return '<i class="ac-line"></i><div class="ac-low"><p class="ac-p">Morning.</p></div>'; },
    play:async function(g,k){
      if(!await g.walk(at(k,.35),pace(k))) return;
      if(!await g.face(25)) return;
      g.look('you');
    }});

  // the shadow takes one step more than he does
  AC.part(11,{name:'who',hour:'dawn',from:'left',x:start,dir:'right',floor:line,
    html:function(){ return '<h2 class="ac-big">I\'m Ritvik. I build AI tools people use at work.</h2>'+FLOOR+'<div class="ac-low"><p class="ac-p">AI developer in Bengaluru. I work on&#8209;site at L&amp;T Finance for Utilitarian Labs.</p></div>'; },
    play:async function(g,k,s){
      var X=at(k,.3), gone=s.overrun(X-18,X+28);
      if(!await g.walk(X,pace(k))) return;
      if(!await gone) return;
      if(!await g.wait(200)) return;
      g.look(s.x+g.h*.5,g.y-g.h*.2);
      if(!await s.wait(550)) return;
      if(!await s.home()) return;
      if(!await g.wait(200)) return;
      if(!await g.face(25)) return;
      g.look('you');
    }});

  // the surprise: he stops, his shadow does not
  AC.part(12,{name:'alone',hour:[-55,.6],from:'left',x:start,dir:'right',floor:line,
    html:function(){ return '<i class="ac-line"></i>'; },
    play:async function(g,k,s){
      var W=k.W(), X=at(k,.3), to=big(k)?X+W*.3:W-g.h*1.02, gone;
      if(k.told){ if(!await g.walk(X,pace(k))) return; if(await g.face(25)) g.look('you'); return; }
      if(!k.there&&!await g.walk(start(k),pace(k))) return;      // he must not wait outside the page
      while(k.box('.ac-line').t+k.el.getBoundingClientRect().top>innerHeight*.8&&!Guy.quiet) if(!await g.wait(120)) return;      // not before it can be seen
      gone=s.overrun(X-18,to,{speed:big(k)?1.1:.85});
      if(!await g.walk(X,pace(k))) return;
      if(!await g.wait(450)) return;
      g.look(to,g.y-g.h*.78);                        // only his head goes after it
      if(!await gone) return;
      if(!await s.wait(350)) return;
      k.told=true; if(!await s.face(-35)) return;         // it notices that it is alone, and waves
      if(!await s.wave(800)) return;
      if(!await s.home({speed:big(k)?1.5:1.15})) return;
      g.look(g.x+g.h*.5,g.y-g.h*.2);
      if(!await g.wait(800)) return;
      g.look('you');
      if(!await g.wait(700)) return;
      if(await g.face(25)) g.look(null);
    }});

  // the shadow kneels down to work first, then he does
  AC.part(13,{name:'work',id:'work',hour:[-52,.55],from:'there',x:function(k){ return at(k,.3); },dir:25,floor:line,
    html:function(){ return '<h2 class="ac-big">What I\'ve built.</h2>'+FLOOR+'<div class="ac-low"><p class="ac-p">Seven projects. Open one and I\'ll tell you how it went.</p></div>'; },
    play:async function(g,k,s){
      if(!k.there){ if(!await g.walk(k.startX,{speed:1.5})) return; if(!await g.face(25)) return; }
      if(!await g.wait(250)) return;
      s.split(); var first=s.play('fix',{back:true});
      if(!await g.wait(700)) return;
      g.look(s.x+g.h*.5,g.y-g.h*.2);
      if(!await g.wait(350)) return;
      g.look(null);
      var second=g.play('fix',{back:true});
      if(!await first||!await second) return;
      if(!await s.join()) return;
      g.look('you');
    }});
})();

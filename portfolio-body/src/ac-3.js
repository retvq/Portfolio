// Body ac, last third: the wins, how I work, contact and the end of the day
(function(){
  var FLOOR='<div class="ac-floor"><i class="ac-line"></i></div>';
  function line(k){ return k.box('.ac-line').t; }
  function pace(k){ return k.W()<760?1.25:1.5; }

  // his shadow is on a stage already, he still stands there
  AC.part(40,{name:'wins',hour:'night',from:'left',floor:line,x:function(k){ return k.W()*.35; },dir:20,
    html:function(){ return '<h2 class="ac-big">Two national hackathon wins.</h2><p class="ac-p">Smart India Hackathon 2024 and Smart Agro Hackathon 2023.</p>'+FLOOR+
      '<div class="ac-low"><p class="ac-p">I spoke twice at Microsoft Season of AI, and hosted three international IEEE conferences, about 900 people in all.</p></div>'; },
    play:async function(g,k,s){
      if(!await g.walk(k.W()*.35,{speed:pace(k)})) return; if(!await g.face(20)) return; if(!await g.wait(350)) return;
      s.split(); s.play('talk',{fade:350}); if(!await g.wait(900)) return;
      g.look(g.x+g.h*.9,g.y); if(!await g.wait(1700)) return;
      g.play('talk',{fade:350}); if(!await g.wait(1800)) return;
      g.look(null); s.play('idle',{fade:400}); g.play('idle',{fade:400}); if(!await g.wait(500)) return; s.join();
    }});

  // in step through the four lines
  AC.part(42,{name:'how',id:'approach',hour:'dusk',from:'left',floor:line,x:function(k){ return k.W()*.8; },dir:-25,
    html:function(){ return '<h2 class="ac-big">How I work.</h2><div class="ac-steps">'+['I sit with the client first.','I prove the hardest part before I promise.','I show you something small within days.','I add a backup when something breaks.'].map(function(t){ return '<p class="ac-p">'+t+'</p>'; }).join('')+'</div>'+FLOOR; },
    play:async function(g,k){
      var l=k.all('.ac-steps .ac-p'); if(Guy.quiet) l.forEach(function(e){ e.classList.add('on'); });
      for(var i=0;i<4;i++){ if(!await g.walk(k.W()*(.2+.2*i),{speed:pace(k)})) return; l[i].classList.add('on'); if(!await g.wait(700)) return; }
      g.face(-25);
    }});

  // the shadow is at the link before he is
  AC.part(44,{name:'contact',id:'contact',hour:'gold',from:'left',floor:line,x:function(k){ return k.W()*.6; },dir:'you',
    html:function(){ return '<h2 class="ac-big">Write to me.</h2><p class="ac-p">'+ME.open+'.</p><div class="ac-floor"><a class="ac-mail" href="mailto:'+ME.mail+'">'+ME.mail+'</a><i class="ac-line"></i></div>'; },
    play:async function(g,k,s){
      var X=k.W()*.25, go=s.overrun(X-18,k.W()*.6,{speed:pace(k)});
      if(!await g.walk(X,{speed:pace(k)})) return; g.look(k.W()*.6,g.y);
      if(!await go) return; if(!await s.wait(250)) return; s.play('interact',{back:true}); g.look(s.x,g.y); if(!await g.wait(1500)) return;
      if(!await g.walk(s.x,{speed:pace(k)})) return; g.look(null); s.face(g.yaw); await s.join(); if(!await g.face('you')) return; g.wave(1300);
    }});

  // the light sinks, both go down with it
  AC.part(46,{name:'last',hour:'night',from:'there',floor:function(k){ return k.el.clientHeight*.6; },x:function(k){ return k.W()*.35; },dir:25,
    html:function(){ return ''; },
    play:async function(g,k,s){
      if(!k.there&&!await g.walk(k.W()*.35,{speed:pace(k)})) return; if(!await g.face(25)) return; if(!await g.wait(500)) return;
      s.hour('low',2200); g.look(g.x+g.h,g.y); if(!await g.wait(2500)) return;
      g.look(null); g.play('crouch',{fade:600});
    }});
})();

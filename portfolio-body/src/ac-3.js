// Body ac, last third: the wins, how I work, contact and the end of the day
(function(){
  var FLOOR='<div class="ac-floor"><i class="ac-line"></i></div>';
  function line(k){ return k.box('.ac-line').t; }
  function pace(k){ return k.W()<760?1.25:1.5; }

  function up(m){ var h=m.h; m.reach({l:[m.x+h*.34,m.y-h*1.22],r:[m.x-h*.3,m.y-h*1.22]},420); }      // both hands in the air
  // his shadow cheers already, he still stands there
  AC.part(40,{name:'wins',hour:[-45,.66],from:'left',floor:line,x:function(k){ return k.W()*.35; },dir:20,
    html:function(){ return '<h2 class="ac-big">Two national hackathon wins.</h2><p class="ac-p">Smart India Hackathon 2024 and Smart Agro Hackathon 2023.</p>'+FLOOR+
      '<div class="ac-low"><p class="ac-p">I spoke twice at Microsoft Season of AI, and hosted three international IEEE conferences, about 900 people in all.</p></div>'; },
    play:async function(g,k,s){
      if(!await g.walk(k.W()*.35,{speed:pace(k)})) return; if(!await g.face(20)) return; if(!await g.wait(200)) return;
      s.split(); up(s); if(!await g.wait(650)) return;
      g.look(g.x+g.h*.9,g.y); if(!await g.wait(1100)) return;
      g.look('you'); if(!await g.wait(300)) return; up(g); if(!await g.wait(1700)) return;
      s.reach(null); g.reach(null); if(!await g.wait(600)) return; s.join();
    }});

  // the shadow is always one line ahead, he follows
  function stop(k,i){ return k.W()*(.14+.12*i); }
  AC.part(42,{name:'how',id:'approach',hour:'gold',from:'left',floor:line,x:function(k){ return stop(k,3); },dir:25,
    html:function(){ return '<h2 class="ac-big">How I work.</h2><div class="ac-steps">'+['I sit with the client first.','I prove the hardest part before I promise.','I show you something small within days.','I add a backup when something breaks.'].map(function(t){ return '<p class="ac-p">'+t+'</p>'; }).join('')+'</div>'+FLOOR; },
    play:async function(g,k,s){
      var l=k.all('.ac-steps .ac-p'); if(Guy.quiet){ l.forEach(function(e){ e.classList.add('on'); }); g.face(25); return; }
      if(!await g.walk(stop(k,0),{speed:pace(k)})) return; l[0].classList.add('on'); if(!await g.wait(350)) return; s.split();
      for(var i=1;i<4;i++){
        s.walk(stop(k,i),{speed:pace(k)}); g.look(stop(k,i)+40,g.y); if(!await g.wait(650)) return;
        if(!await g.walk(stop(k,i),{speed:pace(k)})) return; l[i].classList.add('on'); if(!await g.wait(350)) return;
      }
      g.look(null); s.join(); g.face(25);
    }});

  // the shadow goes ahead and points up to the link, then he does
  AC.part(44,{name:'contact',id:'contact',hour:'gold',from:'left',floor:line,x:function(k){ return k.W()*.45; },dir:'you',
    html:function(){ return '<h2 class="ac-big">Write to me.</h2><p class="ac-p">'+ME.open+'.</p><a class="ac-mail" href="mailto:'+ME.mail+'">'+ME.mail+'</a>'+FLOOR; },
    play:async function(g,k,s){
      var X=k.W()*.2, go=s.overrun(X-18,k.W()*.45,{speed:pace(k)});
      if(!await g.walk(X,{speed:pace(k)})) return; g.look(k.W()*.45,g.y);
      if(!await go) return; s.play('interact',{back:true}); g.look(s.x,g.y); if(!await g.wait(1100)) return;
      if(!await g.walk(s.x,{speed:pace(k)})) return; g.look(null); await s.join(); if(!await g.face('you')) return; g.wave(1300);
    }});

  // the light sinks, the shadow sits down first
  AC.part(46,{name:'last',hour:'dusk',from:'there',floor:function(k){ return k.el.clientHeight*.7; },x:function(k){ return k.W()*.35; },dir:40,
    html:function(){ return ''; },
    play:async function(g,k,s){
      if(!k.there&&!await g.walk(k.W()*.35,{speed:pace(k)})) return; if(!await g.face(40)) return; if(!await g.wait(250)) return;
      s.hour([-64,.72],1800); s.split(); s.play('slidein',{fade:.3}).then(function(v){ if(v) s.play('slide',{fade:.35}); });
      g.look(g.x+g.h*.8,g.y); if(!await g.wait(1700)) return;
      g.look(null); if(!await g.play('slidein',{fade:.3})) return; g.play('slide',{fade:.35}); s.join();
    }});
})();

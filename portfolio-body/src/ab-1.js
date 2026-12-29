// The modest one, first part of the page: hello, who, work
Hood.part('ab',10,{name:'hello',
  html:function(){ return AB.say('This page is about me. I would have picked someone else.','Ritvik Vasundh, AI developer in Bengaluru.')+AB.room; },
  floor:AB.floor, from:'left', exit:'left',
  play:async function(g,k){
    if(!await g.walk(AB.x(k,AB.wide()?.2:.55),{speed:1.5})) return;
    if(!await AB.seen(g,k)) return;
    if(k.n>0){ if(!await g.face('you',400)) return; g.look('you'); return; }
    var b=k.box('.ab-say'); g.look((b.l+b.r)/2,(b.t+b.b)/2);
    if(!await g.wait(450)) return;
    g.look('you'); if(!await g.face('you',400)) return;
    if(!await g.wave(1200)) return;
    if(!await g.wait(500)) return;
    g.look(null);
  }});
Hood.part('ab',11,{name:'who',
  html:function(){ return AB.say('I like problems that are still messy, and the people who are stuck in them.','First I sit with them. Then I build the thing.')+AB.room; },
  floor:AB.floor, from:'there', x:function(k){ return AB.x(k,AB.wide()?.86:.7); }, dir:'you', exit:'right',
  play:async function(g,k){
    g.look(null);
    if(!await g.walk(AB.x(k,AB.wide()?.86:.7),{speed:1.5})) return;
    if(k.n>0){ await g.face(30,400); return; }
    if(!await AB.seen(g,k)||!await g.wait(250)) return;
    if(!await g.face('back',600)) return;                // praise: he turns his back
    if(!await g.wait(600)) return;
    g.look('you'); if(!await g.face(118,450)) return;     // over his shoulder: are you still there?
    if(!await g.wait(900)) return;
    g.look(null); await g.face(30,600);
  }});
Hood.part('ab',12,{name:'work',id:'work',
  html:function(){ return AB.say('Right now I work <span class="ab-one">on-site</span> at L&amp;T Finance, for Utilitarian Labs.','Seven things I have made come next. Some of them broke first.')+AB.room.replace('></div>','><i class="ab-bench"></i></div>'); },
  floor:AB.floor, from:'there', x:function(k){ var b=k.box('.ab-bench'); return (b.l+b.r)/2; }, dir:20, exit:'right',
  play:async function(g,k){
    var b=k.box('.ab-bench'); g.look(null);
    if(!await g.walk((b.l+b.r)/2,{speed:1.5})) return;
    if(!await g.face(20,300)) return;
    if(k.n>0){ if(!await g.sit({floor:true,dir:20})) return; g.look('you'); return; }
    if(!await g.sit({floor:true,dir:20,talk:true})) return;
    if(!await AB.seen(g,k)||!await g.wait(3000)) return;                      // about the work he talks easily
    g.play('sit',{fade:.5}); g.look('you');
  }});

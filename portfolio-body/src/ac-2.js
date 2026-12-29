// Body ac, the seven projects as one day. In each the shadow moves first, he looks at it, then he does it too.
(function(){
  function proj(n,o){
    AC.part(n,{name:o.id+' ac-proj',hour:o.hour||o.sky,x:o.x,from:'left',
      html:function(){ return AC.win(o.id,o.sky,o.b)+'<div class="ac-floor"><i class="ac-line"></i></div><div class="ac-low"><h3 class="ac-name">'+o.name+'</h3><p class="ac-p">'+o.p+'</p>'+AC.open(o.id,o.go)+'</div>'; },
      floor:function(k){ return k.box('.ac-line').t; }, play:o.play, out:o.out });
  }
  // to his place. On a wide page the place is nearer to the edge and he walks a bit faster, so that nobody waits for him
  function come(g,k,f){ var W=k.W(); return g.walk(W<1000?W*f:W*(f<.3?.2:.24),{speed:1.45}); }
  function down(g,s){ g.look(s.x+g.h*.5,g.y); }      // his eyes go to the floor where the shadow lies

  proj(20,{id:'utildraw',sky:'dawn',hour:[-40,.62],name:'UtilDraw',go:'How three versions came about',p:'Describe a flowchart. Get three versions and pick one.',play:async function(g,k,s){
    // three outlines that differ: his own upright, one crouching, one holding something up. He takes the last
    var W=k.W(), m=W<600, a=AC.extra(k,{h:g.h,x:W*(m?.42:.5),y:g.y,dir:60,pose:'crouch',hour:[-40,.62]}), b=AC.extra(k,{h:g.h,x:W*(m?.62:.7),y:g.y,dir:60,pose:'lantern',hour:[-40,.62]});
    a.show(0,0); b.show(0,0); a.show(1,500); b.show(1,700);
    if(!await come(g,k,m?.2:.25)) return; if(!await g.face(60)) return; if(!await g.wait(200)) return;
    g.look(a.x,g.y); if(!await g.wait(800)) return;
    g.look(b.x,g.y); if(!await g.wait(800)) return;
    g.play('lantern'); if(!await g.wait(900)) return; a.show(0,600); b.show(0,600);
  }});

  proj(22,{id:'utilpulse',sky:'day',hour:[-50,.5],name:'UtilPulse',go:'How we built it',p:'How the workday actually goes, live. Two of us built it from zero.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.wait(250)) return;
    if(Guy.quiet) return;
    var X=g.x; s.split(); s.walk(X+62,{through:1}).then(function(v){ if(v) s.drive(66,{hold:true}); });      // a few steps ahead, then on the spot
    if(!await g.wait(700)) return; g.look(X+110,g.y); if(!await g.wait(2600)) return;
    s.drive(0); if(!await g.wait(800)) return;
    s.undrive(); if(!await s.home()) return; if(!await g.face(30)) return; g.look('you');
  }});

  proj(24,{id:'meetingiq',sky:'white',name:'MeetingIQ',go:'What happens after the call',p:'After a call, everyone gets their own summary and their own tasks.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.face(40)) return; if(!await g.wait(250)) return;
    if(Guy.quiet) return;
    s.split(); s.play('yes',{back:true}); if(!await g.wait(500)) return;      // the shadow agrees first
    down(g,s); if(!await g.wait(2100)) return;
    s.join(300); if(!await g.wait(320)) return; g.look('you'); if(!await g.play('yes',{back:true})) return;
  }});

  proj(26,{id:'rag',sky:'white',b:1,name:'Multi-modal RAG',go:'How it shows its sources',p:'Ask across text, tables and figures. See where the answer came from.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.face(40)) return; if(!await g.wait(250)) return;
    if(Guy.quiet) return;
    s.split(); s.play('interact',{to:1}); if(!await g.wait(550)) return;
    down(g,s); if(!await g.wait(1000)) return;
    s.join(500); if(!await g.play('interact',{back:true})) return; g.look('you');
  }});

  proj(28,{id:'crm',sky:'gold',name:'Real estate CRM',go:'See both compared',p:'Could Frappe replace Salesforce? I built the answer side by side.',play:async function(g,k,s){
    var W=k.W(), X=W*(W<600?.54:.6), a=AC.extra(k,{h:g.h,x:X,y:g.y,dir:30,pose:'idle',hour:'gold'});
    a.show(0,0); a.show(1,600);
    if(!await come(g,k,.25)) return; if(!await g.wait(200)) return;
    g.look(a.x,g.y); if(!await g.wait(700)) return;
    if(!await g.walk(X)) return; if(!await g.face(30)) return; a.show(0,300); g.look('you');
  }});

  proj(30,{id:'devhack',sky:'dusk',hour:[-46,.64],name:'DevHack',go:'How it started',p:'Our college had no real hackathon, so three of us built one.',play:async function(g,k,s){
    var W=k.W(), at=W<600?[.42,.62]:[.5,.62,.74,.86];
    if(!await come(g,k,.25)) return; if(!await g.face(40)) return; if(!await g.wait(250)) return;
    var last=null, L=at.map(function(a,i){ var c=AC.extra(k,{h:g.h,x:W+g.h*(.6+i*.45),y:g.y,dir:'left',hour:[-46,.64]}); last=c.walk(W*a,{speed:1.2+i*.03}).then(function(v){ return v&&c.face([25,-20,35,10][i]); }); return c; });
    if(!await g.wait(500)) return; g.look(W*.8,g.y);
    if(!await last) return; if(!await g.wait(300)) return; g.look('you'); if(!await g.wave(1400)) return; g.look('you');
  }});

  proj(32,{id:'sih',sky:'night',name:'Smart India Hackathon',go:'How we won',p:'I joined as a last-minute substitute. We won the Grand Finale.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.face(25)) return; if(!await g.wait(300)) return;
    if(Guy.quiet) return;
    s.split(); s.hop(g.x,g.y,{high:44}); if(!await g.wait(650)) return;
    down(g,s); if(!await g.wait(1200)) return;
    s.join(400); g.look('you'); if(!await g.wait(450)) return;
    if(!await g.hop(g.x,g.y,{high:40})) return;
  }});
})();

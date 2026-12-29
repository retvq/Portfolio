// Body ac, the seven projects as one day. In each the shadow moves first, he looks at it, then he does it too.
(function(){
  function proj(n,o){
    AC.part(n,{name:o.id+' ac-proj',hour:o.hour||o.sky,x:o.x,from:'left',
      html:function(){ return AC.win(o.id,o.sky,o.b)+'<div class="ac-floor"><i class="ac-line"></i></div><div class="ac-low"><h3 class="ac-name">'+o.name+'</h3><p class="ac-p">'+o.p+'</p>'+AC.open(o.id)+'</div>'; },
      floor:function(k){ return k.box('.ac-line').t; }, play:o.play, out:o.out });
  }
  // to his place. On a wide page the place is nearer to the edge and he walks a bit faster, so that nobody waits for him
  function come(g,k,f){ var W=k.W(); return W<1000?g.walk(W*f):g.walk(W*(f<.3?.2:.24),{speed:1.4}); }
  function down(g,s){ g.look(s.x+g.h*.5,g.y); }      // his eyes go to the floor where the shadow lies

  proj(20,{id:'utildraw',sky:'dawn',name:'UtilDraw',p:'Describe a flowchart. Get three versions and pick one.',play:async function(g,k,s){
    var W=k.W(), a=AC.extra(k,{h:g.h,x:W*(W<600?.44:.5),y:g.y,dir:20,pose:'fold',hour:'dawn'}), b=AC.extra(k,{h:g.h,x:W*(W<600?.62:.72),y:g.y,dir:20,pose:'phone',hour:'dawn'});
    a.show(0,0); b.show(0,0); a.show(1,700); b.show(1,900);
    if(!await come(g,k,.25)) return; if(!await g.face(30)) return; if(!await g.wait(400)) return;
    g.look(b.x,g.y); if(!await g.wait(1100)) return;
    g.look(a.x,g.y); if(!await g.wait(1000)) return;
    g.play('fold'); if(!await g.wait(700)) return; a.show(0,700); b.show(0,700); g.look('you');
  }});

  proj(22,{id:'utilpulse',sky:'day',hour:[-50,.5],name:'UtilPulse',p:'How the workday actually goes, live. Two of us built it from zero.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.wait(400)) return;
    if(Guy.quiet) return;
    var X=g.x; s.split(); s.walk(X+62,{through:1}).then(function(v){ if(v) s.drive(66,{hold:true}); });      // a few steps ahead, then on the spot
    if(!await g.wait(700)) return; g.look(X+110,g.y); if(!await g.wait(2600)) return;
    s.drive(0); if(!await g.wait(800)) return;
    s.undrive(); if(!await s.home()) return; if(!await g.face(30)) return; g.look('you');
  }});

  proj(24,{id:'meetingiq',sky:'white',name:'MeetingIQ',p:'After a call, everyone gets their own summary and their own tasks.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.face(30)) return; if(!await g.wait(400)) return;
    s.show(.1,350); if(!await g.wait(450)) return; down(g,s); if(!await g.wait(250)) return;
    s.show(1,350); if(!await g.wait(800)) return;
    s.show(.1,350); if(!await g.wait(600)) return;
    s.show(1,350); if(!await g.wait(1100)) return;
    g.look('you'); if(!await g.play('yes',{back:true})) return;
  }});

  proj(26,{id:'rag',sky:'white',b:1,name:'Multi-modal RAG',p:'Ask across text, tables and figures. See where the answer came from.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.face(40)) return; if(!await g.wait(400)) return;
    if(Guy.quiet) return;
    s.split(); s.play('interact',{to:1}); if(!await g.wait(550)) return;
    down(g,s); if(!await g.wait(1000)) return;
    s.join(500); if(!await g.play('interact',{back:true})) return; g.look('you');
  }});

  proj(28,{id:'crm',sky:'gold',name:'CRM comparison',p:'Could Frappe replace Salesforce? I built the answer side by side.',play:async function(g,k,s){
    var W=k.W(), a=AC.extra(k,{h:g.h,x:W*.6,y:g.y,dir:30,pose:'idle',hour:'gold'});
    a.show(0,0); a.show(1,600);
    if(!await come(g,k,.25)) return; if(!await g.wait(400)) return;
    g.look(a.x,g.y); if(!await g.wait(900)) return;
    if(!await g.walk(W*.6)) return; if(!await g.face(30)) return; a.show(0,300); g.look('you');
  }});

  proj(30,{id:'devhack',sky:'dusk',name:'DevHack',p:'Our college had no real hackathon, so three of us built one.',play:async function(g,k,s){
    var W=k.W(), at=W<600?[.46,.66]:[.5,.62,.74,.86];
    if(!await come(g,k,.25)) return; if(!await g.face(40)) return; if(!await g.wait(400)) return;
    var last=null, L=at.map(function(a,i){ var c=AC.extra(k,{h:g.h,x:W+g.h*(.6+i*.45),y:g.y,dir:'left',hour:'dusk'}); last=c.walk(W*a,{speed:1.2+i*.03}).then(function(v){ return v&&c.face([25,-20,35,10][i]); }); return c; });
    if(!await g.wait(500)) return; g.look(W*.8,g.y);
    if(!await last) return; if(!await g.wait(300)) return; g.look('you'); if(!await g.wave(1400)) return; g.look('you');
  }});

  proj(32,{id:'sih',sky:'night',name:'Smart India Hackathon',p:'I joined as a last-minute substitute. We won the Grand Finale.',play:async function(g,k,s){
    if(!await come(g,k,.35)) return; if(!await g.face(25)) return; if(!await g.wait(500)) return;
    if(Guy.quiet) return;
    s.split(); s.hop(g.x,g.y,{high:44}); if(!await g.wait(650)) return;
    down(g,s); if(!await g.wait(1500)) return;
    s.join(400); g.look('you'); if(!await g.wait(450)) return;
    if(!await g.hop(g.x,g.y,{high:40})) return;
  }});
})();

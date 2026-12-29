// The seven projects, one question each
(function(){
  var P=AE.part, tap=AE.tap, win=AE.win;
  function at(k){ return k.box('.ae-tap'); }
  // looks to one side at head height, then waits
  function glance(g,s,ms){ g.look(g.x+s*g.h*1.2,g.y-g.h*.72); return g.wait(ms); }

  P(20,{name:'utilpulse',q:'Does UtilPulse ever stop?',a:'Hardly. It has '+tap('99.95% uptime')+' and about 100 people use it every day.',after:win('utilpulse'),say:'That was the other 0.05%.',auto:1,
    act:async function(g,k){
      if(!await g.face('you',200)) return false;
      if(!await g.wait(350)) return false;        // the head has to be at rest before he turns to stone
      if(!await AE.freeze(g,2600)) return false;
      return g.wait(450);
    }});

  P(22,{name:'meetingiq',q:'What if a transcript goes missing?',a:'Then the next one takes over. MeetingIQ has '+tap('four layers')+', because things kept breaking.',after:win('meetingiq'),say:'Still standing.',
    act:async function(g,k){
      if(!await g.play('land',{rate:1.2})) return false;
      if(!await g.wait(200)) return false;
      g.play('fold',{fade:.35}); return g.wait(1300);
    }});

  P(24,{name:'crm',q:'Frappe or Salesforce?',a:'I rebuilt one real estate screen and put them '+tap('side by side')+'. The client chose Frappe.',after:win('crm'),say:'That one.',
    act:async function(g,k){
      if(!await glance(g,-1,600)) return false;
      if(!await glance(g,1,600)) return false;
      g.point(g.x+g.h*.6,g.y-g.h*.7); if(!await g.wait(900)) return false;
      g.reach(null); return g.wait(200);
    }});

  P(26,{name:'utildraw',q:'Why three flowcharts?',a:'Because the first idea is rarely the one. UtilDraw draws '+tap('three versions')+' and you pick.',after:win('utildraw'),say:'Your pick.',
    act:async function(g,k){
      g.play('talk',{fade:.25}); if(!await g.wait(900)) return false;
      g.play('fold',{fade:.3}); if(!await g.wait(900)) return false;
      return g.play('yes',{fade:.3});
    }});

  P(28,{name:'devhack',q:'How do you start a hackathon?',a:'Two friends and I '+tap('asked 500+ companies')+'. More than 60 said yes.',after:win('devhack'),say:'Number 501, please.',
    act:async function(g,k){
      if(!await g.play('interact')) return false;
      g.play('no',{fade:.3}); if(!await g.wait(900)) return false;
      if(!await g.play('interact',{rate:1.2})) return false;
      return g.play('yes');
    }});

  P(30,{name:'sih',q:'Were you meant to be there?',a:'No. I joined Smart India Hackathon as a '+tap('late substitute')+' and we won the finale.',after:win('sih'),say:'Me?',
    act:async function(g,k){
      if(!await glance(g,-1,600)) return false;
      g.look('you'); if(!await g.wait(200)) return false;
      var p=g.at('Head'); g.reach({r:[p[0],p[1]+g.h*.19]},300); if(!await g.wait(900)) return false;
      g.reach(null); return g.wait(200);
    }});

  P(32,{name:'rag',q:'How do I know it is true?',a:'You check. Every answer shows '+tap('where it came from')+', from text, tables and figures.',after:win('rag'),say:'Right there.',
    act:async function(g,k){
      var b=k.one('.ae-tap'), r=at(k); b.classList.add('lit');
      g.look(r.l+r.w/2,r.t+r.h/2); g.point(r.l+r.w/2,r.t+r.h/2);
      var ok=await g.wait(1400); b.classList.remove('lit'); if(!ok) return false;
      g.reach(null); return g.wait(200);
    }});
})();

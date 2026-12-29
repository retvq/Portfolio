// Body ae, the last third: wins, stage, how I work, contact, goodbye. Each act is about three seconds (see AE.part in ae.js)
AE.part(40,{name:'wins',q:'Did you win anything?',
  a:'Two national hackathons: Smart India Hackathon 2024 and '+AE.tap('Smart Agro Hackathon 2023')+'.',say:'That is all the dancing.',
  act:async function(g,k){ g.play('dance'); if(!await g.wait(3200)) return false; return true; }});

AE.part(42,{name:'stage',q:'Do you talk on stage too?',
  a:'Twice at Microsoft Season of AI. I also hosted '+AE.tap('three IEEE conferences')+', about 900 people in all.',say:'Can you hear me at the back?',
  act:async function(g,k){ g.play('talk'); if(!await g.wait(1300)) return false; g.play('idle',{fade:.4}); if(!await g.wave(1700)) return false; return true; }});

AE.part(44,{name:'approach',id:'approach',q:'How do you work?',
  a:'I talk to the people first and '+AE.tap('test the hardest part')+' before I promise anything. You see something working within days.',say:'It holds.',
  act:async function(g,k){ if(!await g.hop(g.x,g.y,{high:22})) return false; if(!await g.wait(300)) return false; k.say('It holds.'); g.play('fold'); if(!await g.wait(1500)) return false; return true; }});

// the address is the phrase here: it opens the mail and he waves
AE.part(46,{name:'contact',id:'contact',q:'How do I reach you?',a:'Write me a line. I answer.',
  after:'<a class="ae-mail ae-tap" href="mailto:'+ME.mail+'">'+ME.mail+'</a>',say:'Talk soon.',auto:1,
  act:async function(g,k){ if(!await g.wave(1700)) return false; return true; }});

// the last picture: he waves, sits down and stays there. Another tap: up, wave, down again
AE.part(48,{name:'bye',from:'left',q:'Anything else?',a:AE.tap('No, that is all')+'.',say:'Then I will sit down.',auto:1,
  act:async function(g,k){
    if(g.sat!=null){ if(!await g.stand()) return false; if(!await g.face('you',250)) return false; }
    if(!await g.wave(1300)) return false; k.say('Then I will sit down.');
    if(!await g.sit({floor:true})) return false; return true; },
  settle:function(g,k){ g.look('you'); }});

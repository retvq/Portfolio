// Wins, people, how I work, contact, goodbye. He is caught leaving, means it once, and says thank you.
// a phone uses the whole width. On a laptop the ground is the right half and he comes from the right, so that no walk is long
Hood.part('ab',40,{name:'wins',from:'right',exit:'right',floor:AB.floor,
  html:function(){ return AB.say('Two national hackathon wins: Smart India in 2024, and Smart Agro the year before.')+AB.room; },
  play:async function(g,k){
    if(k.n>0){ if(!await g.walk(AB.x(k,AB.wide()?.8:.55),{speed:1.5})) return; if(!await g.face(-28,400)) return; g.play('idle'); return; }
    if(!await g.walk(AB.x(k,AB.wide()?.8:.55),{style:'sneak',speed:1.2})) return;
    g.play('idle',{fade:.25}); if(!await g.wait(250)) return;
    g.look('you'); if(!await g.wait(500)) return;
    if(!await g.face('you',500)) return;
    if(!await AB.hide(g,900)) return;
    if(!await g.face(28,450)) return;
    g.play('idle'); }});

Hood.part('ab',41,{name:'people',get from(){ return AB.wide()?'right':'left'; },get exit(){ return AB.wide()?'right':'left'; },floor:AB.floor,
  html:function(){ return AB.say('I have spoken at Microsoft Season of AI twice, and hosted three IEEE conferences.','International ones, as organising host. About 900 people in all.')+AB.room; },
  play:async function(g,k){
    if(!await g.walk(AB.x(k,AB.wide()?.65:.45),{speed:1.5})) return;
    if(!await g.face(15,350)) return;
    if(k.n>0){ g.play('idle'); g.look('you'); return; }
    g.play('talk',{fade:.35}); if(!await g.wait(2500)) return;
    g.play('idle',{fade:.4}); g.look('you'); }});

Hood.part('ab',42,{name:'how',id:'approach',from:'there',dir:20,x:function(k){ return AB.x(k,AB.wide()?.6:.62); },exit:'right',floor:AB.floor,
  html:function(){ return AB.say('An hour of asking first saves a week of building the wrong thing.','Then I show something small that runs. When it breaks, I find the cause and keep a spare.')+AB.room; },
  play:async function(g,k){
    if(!await g.walk(AB.x(k,AB.wide()?.6:.62),{speed:1.5})) return;
    if(!await g.face('you',250)) return;
    g.look('you'); g.play('fold',{fade:.35}); }});

Hood.part('ab',43,{name:'contact',id:'contact',get from(){ return AB.wide()?'right':'left'; },get exit(){ return AB.wide()?'right':'left'; },floor:AB.floor,
  html:function(){ return AB.say('What is slow or broken where you work?','A few lines are enough. I read them myself.','<a class="ab-mail" href="mailto:'+ME.mail+'">'+ME.mail+'</a>')+AB.room; },
  play:async function(g,k){ var b=k.box('.ab-mail'); k.done=false;
    if(k.n===0){ if(!await g.walk(AB.x(k,AB.wide()?.35:.3),{speed:1.5})) return; if(!await g.wait(350)) return; }
    if(!await g.walk(AB.x(k,AB.wide()?.8:.75),{speed:1.5})) return;
    if(!await g.face(-30,400)) return;
    g.play('idle');
    if(k.n===0){ g.look(b.l+b.w/2,b.t+b.h/2); if(!await g.wait(1200)) return; }
    g.look('you'); k.done=true; },
  init:function(el,k){ var a=el.querySelector('.ab-mail');
    function yes(){ if(!k.g||!k.here()||!k.done||Guy.quiet) return; k.done=false; k.g.play('yes',{back:true}).then(function(ok){ if(ok) k.done=true; }); }
    a.addEventListener('pointerenter',yes); a.addEventListener('focus',yes);
    return {kill:function(){ a.removeEventListener('pointerenter',yes); a.removeEventListener('focus',yes); }}; }});

Hood.part('ab',44,{name:'bye',get from(){ return AB.wide()?'right':'left'; },get exit(){ return AB.wide()?'right':'left'; },floor:AB.floor,
  html:function(){ return AB.say('You read all of it. Thank you.')+AB.room; },
  play:async function(g,k){
    if(!await g.walk(AB.x(k,AB.wide()?.6:.35),{speed:1.5})) return;
    if(k.n>0){ if(!await g.face('back',600)) return; g.look('you'); if(!await g.wait(1000)) return; g.look(null); return; }
    if(!await g.face('you',400)) return;
    if(!await g.play('yes',{back:true})) return;
    if(!await g.wait(500)) return;
    if(!await g.face('back',700)) return;
    if(!await g.wait(250)) return;
    if(!await g.wave(1600)) return;
    g.play('idle'); }});

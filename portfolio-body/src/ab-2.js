// The seven projects. One sentence, one movement each. The surprise is at the Grand Finale
(function(){
  function part(n,id,sky,big,label,play,o){ o=o||{};
    Hood.part('ab',n,{name:id,html:function(){ return AB.say(big,o.small||'',AB.more(id,label))+AB.win(id,sky,o.b); },
      floor:AB.floor,from:'there',exit:'right',dir:20,x:function(k){ return at(k,o.x); },play:play,init:o.init,out:o.out}); }
  function at(k,f){ return AB.x(k,AB.wide()?.78+f*.2:f); }      // near the free side: the way in is short
  // a point in the picture below him, in front of his feet
  function low(k,g){ var b=k.box('.ab-win'); return [g.x-g.h*.25,b.t+b.h*.25]; }
  // mostly he already stands there. If his ground was in sight too early he comes in from the free side, a short way
  async function come(g,k,f,o){ var x=at(k,f); if(Guy.quiet){ g.place(x,g.y,20); return true; }
    if(Math.abs(g.x-x)>4&&!await g.walk(x,o||{speed:1.5})) return false;
    while(k.el.getBoundingClientRect().top+g.y>innerHeight*.995){ if(!await g.wait(90)) return false; }      // his work begins when he is seen
    return true; }
  part(20,'utilpulse','day','UtilPulse has held 99.95% uptime. At first it counted people’s time wrong.','How we fixed the clock',async function(g,k){
    if(!await come(g,k,.75)) return; var p=low(k,g); g.look(p[0],p[1]); g.play('crouch',{fade:.4}); if(k.n||Guy.quiet) return;
    if(!await g.wait(2800)) return;
    g.play('idle',{fade:.4}); if(!await g.wait(500)) return; g.look(null); g.face(-28,400); },{x:.75});

  part(21,'meetingiq','white','MeetingIQ writes each person their minutes. For a while, some went missing.','Four backups later',async function(g,k){
    if(!await come(g,k,.6)) return; if(Guy.quiet){ g.scrub('fix',.4); return; } if(k.n){ g.face(20,350); return; }
    if(!await g.wait(150)) return; if(!await g.play('fix',{back:true})) return;
    if(!await g.face(20,350)) return;
    await g.play('yes',{back:true,rate:1.1}); },{x:.6});

  part(22,'crm','gold','A client asked if Frappe could replace Salesforce. I rebuilt their screen to find out.','What they chose',async function(g,k){
    if(!await come(g,k,.8)) return; if(Guy.quiet){ g.scrub('yes',.45); return; } if(k.n){ g.face(20,350); return; }
    if(!await g.face(-50,300)) return; var p=low(k,g); g.look(p[0],p[1]); g.point(g.x-g.h*1.5,g.y+g.h*.3); if(!await g.wait(1200)) return;
    g.reach(null); g.look('you'); if(!await g.face(20,300)) return; await g.play('yes',{back:true,rate:1.1}); g.look(null); },{x:.8});

  part(23,'utildraw','dawn','UtilDraw turns a description into a flowchart. Big ones made it crawl.','Why it is quick again',async function(g,k){
    if(!await come(g,k,.65)) return; g.play('fold',{fade:.4}); if(k.n||Guy.quiet){ g.look('you'); return; }
    var p=low(k,g); g.look(p[0],p[1]); if(!await g.face(-30,350)) return; if(!await g.wait(2300)) return; g.look('you'); },{x:.65});

  part(24,'devhack','dusk','Three of us started a hackathon. We asked 500+ companies, and 60+ said yes.','The first DevHack',async function(g,k){
    if(!await come(g,k,.55)) return; if(Guy.quiet){ g.play('no'); return; } if(k.n){ g.face('you',350); return; }
    g.play('fold',{fade:.3}); if(!await g.face(-40,350)) return; if(!await g.wait(800)) return;      // no, and no again
    if(!await g.face('you',400)) return; g.play('idle',{fade:.3}); if(!await g.wait(250)) return;
    var a=g.at('Head'); g.reach({r:[a[0]-g.h*.14,a[1]-g.h*.4]},280); if(!await g.wait(1200)) return; g.reach(null); },{x:.55});

  // the surprise. phase: 0 reading, 1 he has turned back, 2 ready to dance, 3 dancing, 4 caught
  function high(g,k){ var y=k.el.getBoundingClientRect().top+g.y; return y<innerHeight*(AB.wide()?.33:.5)&&y>40; }
  function hold(k,v){ var q=k.el.__q; if(q) q.going=v||!k.here(); }      // if he already waits in the next part, this one stays on its way out: never two of him
       // while he dances the director does not call him to the next part
  async function dance(g,k){
    k.ph=3; hold(k,true); g.reach(null); g.look(null); g.stop();
    g.play('dance',{fade:.3}); g.face('you',350);
    if(!await g.wait(2000)||k.ph!==3) return;
    g.play('idle',{fade:.4}); hold(k,false); k.ph=5; }       // once is enough, until he is caught or comes back
  async function caught(g,k){      // he stops in the middle of the movement, exactly as he was
    var t=0; g.L.forEach(function(a){ if(a.c==='dance') t=a.t; }); k.ph=4; g.scrub(t?'dance':'idle',0); if(t) g.L[0].t=t; g.look('you');
    if(!await g.wait(900)) return; g.play('idle',{fade:.6}); if(!await g.wait(600)) return; g.look(null);
    if(!await AB.hide(g,800)) return; if(!await g.face(28,400)) return; k.ph=2; hold(k,false); }
  part(25,'sih','night','I joined as a substitute. We won the Grand Finale.','How that happened',async function(g,k){
    k.ph=0; if(!await come(g,k,.75)) return;
    if(Guy.quiet){ if(!await g.wait(500)) return; var a=g.at('Head'); g.reach({r:[a[0]+g.h*.015,a[1]+g.h*.2]},0); g.rw=1; return; }      // reduced motion: the hand is simply there
    if(k.n){ k.ph=2; return; }
    var b=k.box('.ab-say'); g.look(b.l+b.w*.4,b.t+b.h*.5); if(!await g.wait(500)) return; g.look(null);
    if(!await g.face('back',500)) return; if(!await g.wait(350)) return;
    if(!await g.face(150,250)) return; if(!await g.wait(350)) return;
    if(!await g.face(-150,400)) return; if(!await g.wait(350)) return;
    if(!await g.face('you',550)) return; k.ph=1; g.look('you'); if(!await g.wait(120)) return;
    if(!await AB.me(g,1200)) return; g.look(null);
    if(!await g.face(28,450)) return; k.ph=2;
  },{small:'Smart India Hackathon 2024. I led the AI work.',x:.75,
    out:function(k){ k.ph=0; k.wait=0; },
    init:function(el,k){ return {frame:function(g){ if(!g||Guy.quiet) return;
      if(k.ph===3||k.ph===4){ if(k.ph===3&&AB.dir<0) caught(g,k); return; }
      if((k.ph===1||k.ph===2)&&AB.dir>0&&high(g,k)&&!k.wait){ k.wait=1; k.later(120,function(g){ k.wait=0; if((k.ph===1||k.ph===2)&&AB.dir>0&&high(g,k)) dance(g,k); }); } }}; }});

  part(26,'rag','white','Ask a PDF a question. The answer shows where it came from.','See how it checks',async function(g,k){
    if(!await come(g,k,.6)) return; if(k.n&&!Guy.quiet){ g.face(25,350); return; }
    if(!Guy.quiet&&!await g.wait(200)) return; var b=k.box('.ab-say'); g.point(AB.wide()?b.l+b.w*.6:g.x-g.h*1.1,b.b); if(Guy.quiet){ g.rw=1; return; } if(!await g.wait(1500)) return;
    g.reach(null); g.look('you'); },{b:'-b',x:.6});
})();

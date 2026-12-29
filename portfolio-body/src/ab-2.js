// The seven projects. One sentence, one movement each. The surprise is at the Grand Finale
(function(){
  function part(n,id,sky,big,label,play,o){ o=o||{};
    Hood.part('ab',n,{name:id,html:function(){ return AB.say(big,o.small||'',AB.more(id,label))+AB.win(id,sky,o.b); },
      floor:AB.floor,from:'right',exit:'right',play:play,init:o.init,out:o.out}); }
  // a point in the picture below him, in front of his feet
  function low(k,g){ var b=k.box('.ab-win'); return [g.x-g.h*.25,b.t+b.h*.25]; }
  // coming back: he only walks in and takes his last pose
  async function come(g,k,f,o){ if(Guy.quiet){ g.place(AB.x(k,f),g.y,20); return true; } return g.walk(AB.x(k,f),o||{speed:1.2}); }

  part(20,'utilpulse','day','UtilPulse has held 99.95% uptime. At first it counted people’s time wrong.','How we fixed the clock',async function(g,k){
    if(!await come(g,k,.6)) return; var p=low(k,g); g.look(p[0],p[1]);
    if(k.n){ g.play('crouch',{fade:.4}); return; }
    if(!await AB.mood(g,'problem')) return; if(!await g.wait(2500)) return;
    g.play('idle',{fade:.4}); if(!await g.wait(500)) return; g.look(null); g.face(-28,400); });

  part(21,'meetingiq','white','MeetingIQ writes each person their minutes. For a while, some went missing.','Four backups later',async function(g,k){
    if(!await come(g,k,.35)) return; if(k.n||Guy.quiet){ g.face(20,350); return; }
    if(!await g.wait(700)) return; if(!await g.play('fix',{back:true})) return;
    if(!await g.wait(300)) return; if(!await g.face(20,350)) return;
    await g.play('yes',{back:true,rate:1.1}); });

  part(22,'crm','gold','A client asked if Frappe could replace Salesforce. I rebuilt their screen to find out.','What they chose',async function(g,k){
    if(!await come(g,k,.5)) return; if(k.n||Guy.quiet){ g.face(25,350); return; }
    if(!await g.face('you',350)) return; if(!await g.wait(500)) return;
    if(!await g.face(-60,450)) return; if(!await g.wait(700)) return;
    if(!await g.face(60,600)) return; if(!await g.wait(700)) return;
    if(!await g.face(25,400)) return; await g.play('yes',{back:true}); });

  part(23,'utildraw','dawn','UtilDraw turns a description into a flowchart. Big ones made it crawl.','Why it is quick again',async function(g,k){
    if(!await come(g,k,.65,{style:'stroll',speed:1.2})) return; if(!await g.face(k.n?20:-30,350)) return;
    g.play('fold',{fade:.4}); if(k.n||Guy.quiet){ g.look('you'); return; }
    var p=low(k,g); g.look(p[0],p[1]); if(!await g.wait(2500)) return; g.look('you'); });

  part(24,'devhack','dusk','Three of us started a hackathon. We asked 500+ companies, and 60+ said yes.','The first DevHack',async function(g,k){
    if(!await come(g,k,.4)) return; if(!await g.face('you',350)) return; if(k.n||Guy.quiet) return;
    if(!await g.wait(500)) return; g.play('no',{fade:.3}); if(!await g.wait(1600)) return;
    g.play('idle',{fade:.35}); if(!await g.wait(500)) return;
    var a=g.at('Head'); g.reach({r:[a[0]-g.h*.16,a[1]-g.h*.28]},300); if(!await g.wait(900)) return; g.reach(null); });

  // the surprise. phase: 0 reading, 1 he has turned back, 2 ready to dance, 3 dancing, 4 caught
  function high(g,k){ var y=k.el.getBoundingClientRect().top+g.y; return y<innerHeight*(AB.wide()?.33:.5)&&y>40; }
  function hold(k,v){ var q=k.el.__q; if(q) q.going=v; }      // while he dances the director does not call him to the next part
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
    k.ph=0; if(!await come(g,k,.55)) return; if(!await g.face(20,350)) return;
    if(Guy.quiet){ var a=g.at('Head'); g.reach({r:[a[0]+g.h*.015,a[1]+g.h*.2]},0); return; }
    if(k.n){ k.ph=2; return; }
    var b=k.box('.ab-say'); g.look(b.l+b.w*.4,b.t+b.h*.5); if(!await g.wait(1100)) return; g.look(null);
    if(!await g.face('back',800)) return; if(!await g.wait(700)) return;
    if(!await g.face(150,400)) return; if(!await g.wait(550)) return;
    if(!await g.face(-150,600)) return; if(!await g.wait(550)) return;
    if(!await g.face('you',900)) return; k.ph=1; g.look('you'); if(!await g.wait(350)) return;
    if(!await AB.me(g,1500)) return; if(!await AB.hide(g,900)) return; g.look(null);
    if(!await g.face(28,450)) return; k.ph=2;
  },{small:'Smart India Hackathon 2024. I led the AI work.',
    out:function(k){ k.ph=0; k.wait=0; },
    init:function(el,k){ return {frame:function(g){ if(!g||Guy.quiet) return;
      if(k.ph===3||k.ph===4){ if(k.ph===3&&AB.dir<0) caught(g,k); else if(k.el.getBoundingClientRect().top+g.y<30) hold(k,false); return; }
      if((k.ph===1||k.ph===2)&&AB.dir>0&&high(g,k)&&!k.wait){ k.wait=1; k.later(120,function(g){ k.wait=0; if((k.ph===1||k.ph===2)&&AB.dir>0&&high(g,k)) dance(g,k); }); } }}; }});

  part(26,'rag','white','Ask a PDF a question. The answer shows where it came from.','See how it checks',async function(g,k){
    if(!await come(g,k,.45)) return; if(!await g.face(25,350)) return; if(k.n||Guy.quiet) return;
    if(!await g.wait(700)) return; var b=k.box('.ab-say'); g.point(AB.wide()?b.l+b.w*.6:g.x-g.h*1.1,b.b); if(!await g.wait(1500)) return;
    g.reach(null); g.look('you'); },{b:'-b'});
})();

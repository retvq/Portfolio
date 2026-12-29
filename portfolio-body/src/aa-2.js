// The seven projects of "The calm one". Every window has its own weight, he answers with one small move.
(function(){
  function beside(o){ // the window stands on a line, he on the same line in the free third. side 1: he is right, -1: left
    var r=o.side>0;
    return {name:o.name,
      html:function(){ return '<div class="aa-out"><div class="aa-slot '+(r?'aa-wl':'aa-wr')+'">'+AA.win(o.id,o.sky,o.set)+'</div></div><div class="aa-line"></div><div class="aa-col aa-under"><h2 class="aa-h">'+o.h+'</h2><p class="aa-t">'+o.t+'</p>'+AA.more(o.id,o.b)+'</div>'; },
      floor:function(k){ return k.box('.aa-line').t; }, from:'there', dir:'you',
      x:o.x||function(k){ return spot(k,o.side); },
      init:function(el,k){ return hide(k,'.aa-win',function(){ if(o.side2) AA.side(k,'.aa-win',o.side2*k.W(),650); else drop(k,{}); }); }, play:o.play};
  }
  function spot(k,s){ if(k.W()<1000) return k.W()*(s>0?.84:.16); var b=k.box('.aa-out'); return s>0?b.l+560+130:b.r-560-130; }
  // hides the window until it lands. He is first: while he is in this part, on his way or at work, it waits for him. Without him it lands by itself after a second
  function hide(k,s,land){
    if(Guy.quiet) return {}; var e=k.one(s), t=0, tm; e.classList.add('aa-up');
    tm=setInterval(function(){ if(e.__down||!e.isConnected){ clearInterval(tm); return; }
      var b=(k.one('.aa-slot')||k.one('.aa-stage')||k.one('.aa-out')).getBoundingClientRect(), v=Math.min(b.bottom,innerHeight)-Math.max(b.top,0);
      if(v<b.height*.85){ t=0; return; } t+=150; if(t>=(k.here()&&k.g?5200:1050)){ clearInterval(tm); land(); } },150);
    return {kill:function(){ clearInterval(tm); }};
  }
  function come(g,k,dir){ return AA.come(g,k,dir,k.W()<1000?1.6:2.1); }
  function down(k){ return !Guy.quiet&&k.one('.aa-win').__down; }
  // his small move: one step aside, arms folded, then he looks at you
  async function step(g,k){ if(!await g.walk(k.startX+(k.W()<1000?12:18),{moon:1,speed:.9})) return; g.play('fold'); if(!await g.wait(450)) return; g.look('you'); }
  function on(g,k){ return k.here()&&k.g===g; }
  function up(g){ g.look(g.x,-120); }
  function drop(k,o){ if(!Guy.quiet&&!k.one('.aa-win').__down) k.later(500,function(){ AA.puff(k,k.one('.aa-slot')); }); o.dust=false; return AA.drop(k,'.aa-win',o); }      // the dust lies at the foot of its place
  function mid(k){ var b=k.box('.aa-line'), w=k.W(); return [w*.5,b.t-70]; }

  Hood.part('aa',20,beside({name:'utilpulse',id:'utilpulse',sky:'day',side:1,h:'UtilPulse',
    t:'Two of us built it from zero. It shows how a workday really goes, and about 100 people use it every day.',b:'How we counted the hours',
    play:async function(g,k){ if(!await come(g,k)) return;
      if(!down(k)){ up(g); if(!await g.wait(300)) return; await drop(k,{}); if(!on(g,k)) return; }
      if(!await g.wait(250)) return; g.look.apply(g,mid(k)); if(!await g.wait(350)) return; await step(g,k); }}));

  Hood.part('aa',22,beside({name:'meetingiq',id:'meetingiq',sky:'white',side:-1,h:'MeetingIQ',
    t:'It writes the minutes and sends each person their own tasks, about two minutes after an hour-long call. I built it by myself.',b:'Why it has four backups',
    play:async function(g,k){ if(!await come(g,k)) return;
      if(down(k)){ g.look.apply(g,mid(k)); if(!await g.wait(500)) return; }
      else { up(g); if(!await g.wait(300)) return; await drop(k,{}); if(!on(g,k)) return; } g.look('you');
      if(!await g.wait(300)) return; await g.play('yes',{back:true}); }}));

  Hood.part('aa',24,beside({name:'crm',id:'crm',side2:-1,sky:'gold',side:1,h:'Real estate CRM',
    t:'A client paid a lot for Salesforce. I rebuilt their sales screen in Frappe next to it. They picked Frappe.',b:'The side by side test',
    play:async function(g,k){ if(!await come(g,k,0)) return; g.look.apply(g,mid(k)); if(!await g.wait(350)) return;
      await AA.side(k,'.aa-win',-k.W(),650); if(!on(g,k)) return;
      await step(g,k); }}));

  Hood.part('aa',26,{name:'utildraw',
    html:function(){ return '<div class="aa-room"></div><div class="aa-line"></div><div class="aa-out">'+AA.win('utildraw','dawn')+'</div><div class="aa-col aa-under"><h2 class="aa-h">UtilDraw</h2><p class="aa-t">Say what you need and get three flowcharts to choose from. Each one tells you how sure it is.</p>'+AA.more('utildraw','What made it slow, and the fix')+'</div>'; },
    floor:function(k){ return k.box('.aa-line').t; }, from:'there', dir:'you', x:function(k){ return k.W()*.5; },
    init:function(el,k){ return hide(k,'.aa-win',function(){ AA.side(k,'.aa-win',k.W(),650); }); },
    play:async function(g,k){ if(!await come(g,k)) return;
      if(down(k)){ g.look(g.x+60,k.box('.aa-line').t+60); if(!await g.wait(900)) return; g.look('you'); g.play('fold'); return; }
      up(g); if(!await g.wait(250)) return;
      g.look(g.x+60,k.box('.aa-line').t+60); g.play('crouch'); if(!await g.wait(250)) return;
      await AA.side(k,'.aa-win',k.W(),650); if(!on(g,k)) return;
      if(!await g.wait(300)) return; g.play('idle'); if(!await g.wait(900)) return; g.look('you'); }});

  Hood.part('aa',28,beside({name:'devhack',id:'devhack',side2:1,sky:'dusk',side:-1,h:'DevHack',
    t:'Our college had no real hackathon, so three of us started one. In 2025, over 3,500 people signed up.',b:'Over 60 partners, one email at a time',
    x:function(k){ return k.W()<1000?k.W()*(k.W()<380?.24:.3):spot(k,-1)+70; },
    play:async function(g,k){ if(!await come(g,k)) return; var to=spot(k,-1);
      async function give(){ g.upper('fold'); var ok=await g.walk(to,{moon:1,speed:1.1}); if(on(g,k)){ if(ok) g.play('fold'); g.upper(null); } return ok; }
      if(down(k)){ g.look.apply(g,mid(k)); if(Math.abs(g.x-to)>3&&!await give()) return; g.play('fold'); if(!await g.wait(500)) return; g.look('you'); return; }
      g.play('fold'); if(!await g.wait(450)) return; g.look.apply(g,mid(k)); if(!await g.wait(200)) return;
      var w=give(); k.later(100,function(){ AA.side(k,'.aa-win',k.W(),650); });
      if(!await w) return; if(!await g.wait(500)) return; g.look('you'); }}));

  function sx(k){ return k.W()<1000?k.W()*.76:k.W()*.5+270; }
  function sy(k){ var b=k.box('.aa-stage'); return b.b-b.h*.14; }
  Hood.part('aa',30,{name:'sih',
    html:function(){ return AA.tall('sih','night')+'<div class="aa-col aa-under"><h2 class="aa-h">Smart India Hackathon</h2><p class="aa-t">I joined as a last-minute substitute and led the AI work. Over 500 proposals went in. We won the Grand Finale.</p>'+AA.more('sih','How we won')+'</div>'; },
    floor:sy, from:'there', dir:'you', x:sx,
    init:function(el,k){ var f=function(){ AA.pane(k,sx(k),sy(k)); }; f(); var h=hide(k,'.aa-stage .aa-win',function(){ AA.tip(k); }); h.size=f; return h; },
    play:async function(g,k){ if(!await come(g,k)) return;
      if(k.one('.aa-stage').classList.contains('down')){ g.look('you'); g.play('fold'); return; }
      if(!await g.wait(350)) return; g.look(k.W()*.6,-140); if(!await g.wait(450)) return;
      g.look('you'); if(!await g.wait(350)) return;
      await AA.tip(k); if(!on(g,k)) return;
      if(!await g.wait(900)) return; g.look(k.W()*.3,sy(k)-60); if(!await g.wait(700)) return;
      g.look('you'); if(!await g.wait(500)) return; g.play('fold'); }});

  Hood.part('aa',32,beside({name:'rag',id:'rag',sky:'white',set:'b',side:1,h:'Multi-modal RAG',
    t:'Ask a PDF a question. It reads the tables and figures too, and shows you where the answer came from.',b:'How it finds the answer',
    play:async function(g,k){ if(!await come(g,k)) return; var e=k.one('.aa-win');
      if(down(k)){ e.style.transform='none'; g.look.apply(g,mid(k)); g.face(-50); g.play('crouch'); if(!await g.wait(1100)) return; g.play('idle'); if(!await g.wait(350)) return; if(!await g.face('you')) return; g.look('you'); return; }
      up(g); if(!await g.wait(300)) return;
      await drop(k,{end:-3}); if(!on(g,k)){ e.style.transform='none'; return; }
      k.later(1700,function(){ e.style.transition='transform .5s ease'; e.style.transform='none'; });
      if(!await g.wait(400)) return; g.look.apply(g,mid(k)); g.face(-50); g.play('crouch'); if(!await g.wait(2100)) return;
      g.play('idle'); g.look(null); if(!await g.wait(350)) return; if(!await g.face('you')) return; g.look('you'); }}));
})();

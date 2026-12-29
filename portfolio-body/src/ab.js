// The modest one. He hears his own page read out: praise makes him shy, a problem makes him curious. What the parts share.
Hood.body('ab',{n:'The modest one',d:'He hears his own page read out, and it shows',h:132,H:172,early:.36,
  init:function(){ var y=scrollY; AB.dir=0; return {frame:function(){ var d=scrollY-y; if(d){ AB.dir=d>0?1:-1; y=scrollY; } }}; }});
window.AB={dir:0,                                        // 1: the page was last scrolled down, -1: up
  wide:function(){ return innerWidth>=1000; },
  say:function(big,small,extra){ return '<div class="ab-t"><h2 class="ab-say">'+big+'</h2>'+(small?'<p class="ab-p">'+small+'</p>':'')+(extra||'')+'</div>'; },
  more:function(id,t){ return '<button class="ab-go" data-story="'+id+'">'+t+'</button>'; },
  room:'<div class="ab-room" aria-hidden="true"></div>',
  win:function(id,sky,b){ return '<div class="ab-win">'+Site.sky(sky,1)+'<div class="ab-mon" data-cover="'+id+'-calm'+(b||'')+'"></div></div>'; },
  floor:function(k){ return k.one('.ab-win')?k.box('.ab-win').t:k.box('.ab-room').b; },
  // where he stands: f 0 to 1 across the ground that belongs to him (the window, or the empty paper)
  x:function(k,f){ var b=k.box(k.one('.ab-win')?'.ab-win':'.ab-room'), m=AB.wide()?90:60; return b.l+m+(b.w-2*m)*f; },
  // he is there before his ground comes into sight: wait until the reader can see him whole, then act
  seen:async function(g,k){ while(!Guy.quiet&&k.el.getBoundingClientRect().top+g.y>innerHeight*.995){ if(!await g.wait(90)) return false; } return true; },
  // both hands over his face for a moment, then down again
  hide:async function(g,ms){ var a=g.at('Head'), h=g.h; g.reach({l:[a[0]+h*.05,a[1]-h*.03],r:[a[0]-h*.05,a[1]-h*.03]},450); if(!await g.wait(ms||1100)) return false; g.reach(null); return g.wait(500); },
  // one hand on his own chest: me?
  me:async function(g,ms){ var a=g.at('Head'), h=g.h; g.reach({r:[a[0]+h*.015,a[1]+h*.2]},420); if(!await g.wait(ms||1200)) return false; g.reach(null); return g.wait(450); },
  // the rule of this version: what kind of sentence it is decides what he does. Ends standing still
  mood:async function(g,kind){
    if(!await g.wait(250)) return false;
    if(kind==='praise'){ if(!await g.face('you',350)) return false; if(!await AB.hide(g)) return false; return g.face(28,450); }
    if(kind==='problem'){ if(!await g.play('crouch',{fade:.35})) return false; }
    if(kind==='mean'){ if(!await g.face('you',350)) return false; g.play('fold',{fade:.35}); }
    return true; }
};

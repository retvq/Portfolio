// Body ac, "The bold shadow". The shadow makes the move, he looks at it, then he does it too.
// AC.part(n,p) is Hood.part for this body: play gets a third thing, s, the shadow. It follows him exactly until s.split().
window.AC=(function(){
  var HOUR={dawn:[-62,.62],day:[-40,.42],white:[-46,.46],gold:[-58,.6],dusk:[-64,.66],night:[-66,.74],low:[-70,.8]};
  function lay(s,h,ms){ var v=HOUR[h]||h; s.c.style.transition=ms?'transform '+ms+'ms ease-in-out':''; s.c.style.transform='skewX('+v[0]+'deg) scaleY('+v[1]+')'; return s; }
  function flat(k,o){
    var s=new Guy(k.el,{h:o.h,x:o.x,y:o.y,dir:o.dir,pose:o.pose,flat:[178,193,214],shadow:false,z:1}); s.ground=false; s.c.classList.add('ac-shade'); lay(s,o.hour||'day'); (k.ss=k.ss||[]).push(s); return s;
  }
  function clone(L){ return L.map(function(a){ return {c:a.c,t:a.t,k:a.k,f:a.f,r:a.r,loop:a.loop,end:a.end,gait:a.gait}; }); }
  // the shadow of him
  function shade(g,k,hour){
    var s=flat(k,{h:g.h,x:g.x,y:g.y,hour:hour}), own=s.step, mode='with', go=null, d=null; g.ground=false; g.dirty=true;
    function gy(){ return g.fl?g.fl.y0+g.fl.dy*g.fl.k:g.y; }      // in a jump the shadow stays on the floor
    function copy(){ s.L=clone(g.L); s.U=g.U?{c:g.U.c,t:g.U.t,w:g.U.w,g:g.U.g,r:0,f:1}:null; s.x=g.x; s.y=gy(); s.yaw=g.yaw; s.tn=g.tn?{k:g.tn.k,d:g.tn.d}:null; s.v=g.v; s.gs=g.gs; s.la=g.la; s.lb=g.lb; s.R=g.R; s.rw=g.rw; s.Rt=g.Rt; s.t=g.t; s.lk=null; edge(); }
    // while he is still outside the page there is no shadow without a man: it comes in with his feet
    var op=-1; function edge(){ var W=k.W(), a=Math.max(0,Math.min(1,(Math.min(g.x,W-g.x)+6)/40)); a=Math.round(a*50)/50; if(a!==op){ op=a; s.c.style.opacity=a; } }
    s.split=function(){ if(mode!=='own'){ if(mode==='with') copy(); mode='own'; s.tn=null; s.mv=null; s.v=Math.abs(s.v||0); s.Rt=0; s.base='idle'; } return s; };
    // he stops at his place, the shadow leaves him at x=at while he still walks and goes on to x=to. Order it BEFORE g.walk
    s.overrun=function(at,to,o){ return new Promise(function(r){ if(Guy.quiet) return r(true); go={at:at,to:to,o:o,r:r,s:at>=g.x?1:-1}; }); };
    // back into him: his clip and his place, softly. Walk the shadow to g.x first when it is more than a few px away
    s.join=function(ms){ if(mode==='with') return Promise.resolve(true); s.halt(); if(Guy.quiet){ mode='with'; s.dirty=true; return Promise.resolve(true); }
      var t=g.top(); s.L.push({c:t.c,t:t.t,k:0,f:1000/(ms||420),r:t.r,loop:t.loop,end:t.end}); d={x:s.x-g.x,y:s.y-gy(),a:s.yaw-g.yaw,k:0,ms:ms||420}; mode='join'; return new Promise(function(r){ d.r=r; }); };
    s.home=function(o){ return s.walk(g.x,o).then(function(v){ return v&&s.face(g.yaw).then(function(w){ return w&&s.join(); }); }); };
    s.step=function(dt){
      if(k.el.__q&&k.el.__q.going&&mode==='own') s.join(500);      // he is leaving the part: it goes with him
      if(mode==='with'){ copy(); if(go&&g.mv&&(g.x-go.at)*go.s>=0){ var q=go; go=null; s.split(); s.walk(q.to,q.o).then(q.r); } return true; }
      if(mode==='join'){ own.call(s,dt); d.k=Math.min(1,d.k+dt*1000/d.ms); var e=1-d.k*d.k*(3-2*d.k); s.x=g.x+d.x*e; s.y=gy()+d.y*e; s.yaw=g.yaw+d.a*e; if(d.k>=1){ mode='with'; copy(); d.r(true); } return true; }
      return own.call(s,dt);
    };
    s.hour=function(h,ms){ return lay(s,h,ms); }; return s;
  }
  function part(n,p){
    var play=p.play, out=p.out;
    p.play=function(g,k){ k.s=shade(g,k,p.hour||'day'); if(k.there&&!Guy.quiet&&k.s.c.animate) k.s.c.animate([{opacity:0},{opacity:1}],{duration:300}); if(play) return play(g,k,k.s); };
    p.out=function(k){ (k.ss||[]).forEach(function(s){ s.kill(); }); k.ss=[]; k.s=null; if(out) out(k); };
    Hood.part('ac',n,p);
  }
  // window with a painted sky and a monitor
  function win(id,sky,b){ return '<div class="ac-win">'+Site.sky(sky,1)+'<div class="ac-mon" data-cover="'+id+'-calm'+(b?'-b':'')+'"></div></div>'; }
  function open(id,words){ return '<button class="ac-open" data-story="'+id+'">'+(words||'Read the story')+'</button>'; }
  return {part:part,extra:flat,lay:lay,win:win,open:open,HOUR:HOUR};
})();
Hood.body('ac',{n:'The bold shadow',d:'He is careful. His shadow always dares first.',h:132,H:168,early:.37});

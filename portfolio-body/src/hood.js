// Joins the parts of a body and sends the one man from part to part (see HOODIE.md).
//   Hood.part('aa',10,{...})   one part of body aa, 10 is its place in the order
//   Hood.body('aa',{n:,d:,h:132,H:168})   makes BODIES.aa out of all its parts
window.Hood=(function(){
  var P={};
  function part(b,n,p){ p.n=n; (P[b]=P[b]||[]).push(p); }
  function body(b,o){
    BODIES[b]={n:o.n,d:o.d,
      html:function(){ return (o.before||'')+(P[b]||[]).sort(function(x,y){ return x.n-y.n; }).map(function(p){ return '<section class="'+b+'-part '+b+'-'+p.name+'" data-part="'+p.name+'"'+(p.id?' id="'+p.id+'"':'')+' style="position:relative">'+p.html()+'</section>'; }).join('')+(o.after||''); },
      init:function(root){ return mount(root,P[b]||[],o); }};
  }
  function mount(root,parts,o){
    var dead=false, now=null, list=[], ext=o.init?o.init(root)||{}:{};
    function size(){ return innerWidth<760?(o.h||132):(o.H||168); }
    parts.forEach(function(p){
      var el=root.querySelector('[data-part="'+p.name+'"]'), q={p:p,el:el,g:null,n:0,run:0}, k=q.k={el:el,n:0,g:null,
        W:function(){ return el.clientWidth; }, one:function(s){ return el.querySelector(s); }, all:function(s){ return [].slice.call(el.querySelectorAll(s)); },
        box:function(s){ var e=typeof s==='string'?el.querySelector(s):s, a=e.getBoundingClientRect(), b=el.getBoundingClientRect(); return {l:a.left-b.left,t:a.top-b.top,r:a.right-b.left,b:a.bottom-b.top,w:a.width,h:a.height}; },
        here:function(){ return now===q&&!!q.g; }, later:function(ms,f){ var r=q.run; return setTimeout(function(){ if(!dead&&r===q.run&&q.g) f(q.g,k); },Guy.quiet?0:ms); },
        seen:function(){ var r=el.getBoundingClientRect(); return (innerHeight-r.top)/(innerHeight+r.height); }};      // 0: the part comes in at the bottom, 1: it has gone at the top
      list.push(q); q.api=p.init?p.init(el,k)||{}:{};
    });
    function floor(q){ var f=q.p.floor; f=typeof f==='function'?f(q.k):f; return f==null?q.el.clientHeight*.7:f; }
    function sy(q){ return q.el.getBoundingClientRect().top+(q.g?q.g.y-(q.g.sat||0):floor(q)); }      // where his ground is on the screen
    function gone(q){ var y=sy(q); return !q.g||y<(innerWidth<760?58:74)||y-q.g.h*1.05>innerHeight||q.g.x<-q.g.h*.6||q.g.x>q.el.clientWidth+q.g.h*.6; }
    function off(q){ if(q.g){ q.run++; q.g.kill(); q.g=q.k.g=null; } if(q.p.out) q.p.out(q.k); }
    function leave(q){      // he walks out at the nearer side
      if(!q.g||q.going) return; if(gone(q)||Guy.quiet){ off(q); return; } q.going=true; q.run++; var g=q.g, W=q.el.clientWidth, m=g.h*.36, x=q.p.exit==='left'?-m:q.p.exit==='right'?W+m:g.x<W/2?-m:W+m;
      g.undrive(); g.reach(null); g.upper(null); g.look(null); var go=function(){ g.hurry=true; return g.walk(x,{speed:1.9,through:1}); }; (g.sat!=null&&g.sat!==undefined?g.stand().then(go):go()).then(function(){ q.going=false; off(q); check(); });
    }
    function begin(q){ q.hold=false; if(q.p.play) q.p.play(q.g,q.k); }      // what he does there starts when his feet come into sight
    function enter(q){
      now=q; var W=q.el.clientWidth, h=size(), f=q.p.from||'left', x=q.p.x; x=typeof x==='function'?x(q.k):x; if(x==null) x=W*.5; var y=floor(q), hid=q.el.getBoundingClientRect().top+y-h*.7>innerHeight||q.el.getBoundingClientRect().top+y<40, there=hid||Guy.quiet;      // nobody sees his place yet: he simply stands there, whatever side he would come from
      if(f==='there'&&!there) f=x<W/2?'left':'right';
      q.g=q.k.g=new Guy(q.el,{h:h,x:there?x:f==='left'?-h*.36:W+h*.36,y:y,dir:there?(q.p.dir==null?'you':q.p.dir):f==='left'?'right':'left',z:q.p.z==null?2:q.p.z}); q.run++; q.k.n=q.n++; q.k.there=there; q.k.startX=x;
      q.g.hurry=!there; q.hold=there&&!Guy.quiet; if(!q.hold) begin(q);
    }
    // which part has him: the one whose floor lies best on the screen. The one that has him keeps him as long as his ground is well in sight
    function check(){
      if(dead||!list.length) return; var H=innerHeight, best=null, bs=1e9;
      if(now&&now.g&&now.hold&&sy(now)<H*.985) begin(now);
      // e: from this height of his ground on he goes to the next part. Early enough to stand there before that part's ground comes into sight
      var h=size(), lo=H*Math.min(o.early||.3,.32), Y=list.map(function(q){ return q.el.getBoundingClientRect().top+floor(q); });
      function line(i){ return i+1<Y.length?Math.max(lo,Math.min(H*.36,H+h*.7+40-Y[i+1]+Y[i])):lo; }      // one line for coming and for going, or he would walk out and in for ever
      if(now&&now.g&&!now.going){ var y=sy(now); if(y>line(list.indexOf(now))&&y<H+h*1.05) return; }
      list.forEach(function(q,i){ var y=Y[i]; if(y>Math.max(line(i),H*.24)&&y<H*1.3){ var s=Math.abs(y-H*.66); if(s<bs){ bs=s; best=q; } } });
      if(now&&now.g) list.forEach(function(q){ if(q!==now&&q.going&&q.g&&!q.fade&&sy(now)-h<H){ q.fade=1; q.g.el.style.transition='opacity .14s'; q.g.el.style.opacity=0; setTimeout(function(){ q.fade=0; if(q.g&&q.going){ q.going=false; off(q); } },150); } });      // never two of him
      if(!best||best===now&&best.g) return;
      if(now&&now.g&&now!==best){ var was=now; if(gone(was)) off(was); else { leave(was); if(was.g&&!(best.el.getBoundingClientRect().top+floor(best)-h*.7>H)) return; } }
      if(!best.g) enter(best);
    }
    list.forEach(function(q){ q.el.__q=q; }); var tm=setInterval(check,260); setTimeout(check,30);
    return {frame:function(ms,s){ check(); if(ext.frame) ext.frame(ms,s); list.forEach(function(q){ if(q.api.frame) q.api.frame(q.g,q.k,ms); }); },
      size:function(){ list.forEach(function(q){ if(q.g){ q.going=false; off(q); } if(q.api.size) q.api.size(q.k); }); now=null; if(ext.size) ext.size(); check(); },
      kill:function(){ dead=true; clearInterval(tm); list.forEach(function(q){ off(q); if(q.api.kill) q.api.kill(); }); if(ext.kill) ext.kill(); },
      place:ext.place};
  }
  return {part:part,body:body};
})();

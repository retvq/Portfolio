// Body aa, "The calm one". Big pieces of the page land beside him and he answers each with one small move.
// The parts are in aa-1.js, aa-2.js and aa-3.js. window.AA is what they share.
Hood.body('aa',{n:'The calm one',d:'Big things land next to him. He takes one small step.',h:132,H:168,early:.3});
window.AA=(function(){
  function el(e,k){ return typeof e==='string'?k.one(e):e; }
  // the picture of a project: sky and monitor. more: extra html inside
  function win(id,sky,set,cls){ return '<div class="aa-win '+(cls||'')+'" data-story="'+id+'">'+Site.sky(sky,1)+'<div class="aa-mon" data-cover="'+id+'-calm'+(set?'-'+set:'')+'"></div></div>'; }
  // the same with an open pane, for AA.pane and AA.tip
  function tall(id,sky,set){ return '<div class="aa-stage"><div class="aa-win" data-story="'+id+'"><div class="aa-cut">'+Site.sky(sky,1)+'<div class="aa-mon" data-cover="'+id+'-calm'+(set?'-'+set:'')+'"></div></div><i class="aa-pane"></i></div></div>'; }
  function more(id,words){ return '<button class="aa-b" data-story="'+id+'">'+words+Site.ico.arr+'</button>'; }
  // hides what will fall. Call it in init. Without movement everything simply stands there
  function up(k,s){ if(!Guy.quiet) k.all(s).forEach(function(e){ if(!e.__down){ e.classList.add('aa-up'); hurry(k,e); } }); }
  // nobody waits for a picture: what has been in sight for a second and has not landed yet lands by itself, unless he stands there and is about to answer it
  var SIDE={crm:-1,utildraw:1,devhack:1};
  function hurry(k,e){
    if(!window.IntersectionObserver) return; var tm=0, io, p=k.el.getAttribute('data-part');
    function now(){ if(io) io.disconnect(); if(e.__down||!e.isConnected) return; if(k.one('.aa-stage')&&k.one('.aa-stage').contains(e)) tip(k); else if(SIDE[p]) side(k,e,SIDE[p]*k.W(),650); else drop(k,e,{}); }
    io=new IntersectionObserver(function(l){ var v=l[l.length-1].intersectionRatio>=.88; clearTimeout(tm); if(e.__down||!e.isConnected){ io.disconnect(); return; }
      if(v) tm=setTimeout(function(){ if(e.__down) return; if(k.here()&&k.g&&!k.g.mv) tm=setTimeout(now,1700); else now(); },750); },{threshold:[0,.88]});
    io.observe(e);
  }
  function run(e,frames,ms){
    e.__down=1; e.classList.remove('aa-up'); if(Guy.quiet) return Promise.resolve(true);
    var a=e.animate(frames,{duration:ms,fill:'both'}), t0=null; a.pause(); a.currentTime=0;      // the page's own clock moves it, so that it can be filmed
    return new Promise(function(r){ requestAnimationFrame(function go(){ var t=performance.now(); if(t0===null) t0=t; if(t-t0>=ms||!e.isConnected){ a.cancel(); r(e.isConnected); return; } a.currentTime=t-t0; requestAnimationFrame(go); }); });
  }
  // falls straight down onto its place, once: fast at the end, one tiny settle, dust. o: from (px above), ms, tilt (degrees while it falls), end (degrees it stays at)
  function drop(k,s,o){
    var e=el(s,k); o=o||{}; if(!e||e.__down) return Promise.resolve(true); var h=o.from||innerHeight*.75, ms=o.ms||620, t=o.tilt||0, z=o.end||0, f=ms*.78;
    if(z) e.style.transform='rotate('+z+'deg)';
    if(o.dust!==false&&!Guy.quiet) setTimeout(function(){ puff(k,e); },f);
    return run(e,[{transform:'translate3d(0,'+-h+'px,0) rotate('+t+'deg)',easing:'cubic-bezier(.55,.06,.9,.5)'},{transform:'translate3d(0,0,0) rotate('+z+'deg)',offset:.78,easing:'ease-out'},{transform:'translate3d(0,-5px,0) rotate('+z+'deg)',offset:.88,easing:'ease-in'},{transform:'translate3d(0,0,0) rotate('+z+'deg)'}],ms);
  }
  // comes in from a side, dx px away (negative: from the left)
  function side(k,s,dx,ms){ var e=el(s,k); if(!e||e.__down) return Promise.resolve(true); return run(e,[{transform:'translate3d('+dx+'px,0,0)',easing:'cubic-bezier(.3,0,.15,1)'},{transform:'none'}],ms||650); }
  // two small clouds of paper dust at the foot of e
  function puff(k,e){
    var b=k.box(e); [[b.l,-1],[b.r,1]].forEach(function(p){ var d=document.createElement('i'); d.className='aa-puff'; d.style.cssText='left:'+(p[0]-35)+'px;top:'+(b.b-7)+'px;width:70px'; k.el.appendChild(d);
      d.animate([{transform:'scale(.5)',opacity:.9},{transform:'translate('+p[1]*16+'px,-3px) scale(1.35,1.1)',opacity:0}],{duration:520,easing:'ease-out',fill:'forwards'}).onfinish=function(){ d.remove(); }; });
  }
  // cuts the open pane exactly round him: x = the point under his feet, y = his floor, both in the part. Call it in init and size, before he comes
  function pane(k,x,y,h){
    var w=k.one('.aa-stage .aa-win'), b=k.box(w), H=h||(innerWidth<760?132:168), pw=H*.72, ph=H*1.2, s=w.style;
    s.setProperty('--px',(x-b.l-pw/2)+'px'); s.setProperty('--py',(y-b.t-ph+H*.09)+'px'); s.setProperty('--pw',pw+'px'); s.setProperty('--ph',ph+'px');
  }
  // the house front: stands on its foot, seen from its edge, and tips over flat onto the page, over him. Resolves when it lies
  function tip(k,ms){
    var g=k.one('.aa-stage'), w=g.firstChild; if(w.__down) return Promise.resolve(true); ms=ms||690; w.style.transformOrigin='50% 100%';
    if(!Guy.quiet) setTimeout(function(){ puff(k,w); },ms*.84);
    return run(w,[{transform:'rotateX(-88deg)',easing:'cubic-bezier(.6,.02,.92,.55)'},{transform:'rotateX(0deg)',offset:.84,easing:'ease-out'},{transform:'rotateX(-1.6deg)',offset:.92,easing:'ease-in'},{transform:'rotateX(0deg)'}],ms).then(function(r){ g.classList.add('down'); return r; });
  }
  // first line of every play: he stands at his spot already, or walks in from the side and turns. Give the part from:'there' and x
  async function come(g,k,dir,speed){ if(Math.abs(g.x-k.startX)>3){ if(!await g.walk(k.startX,{speed:speed||1.6})) return false; if(!await g.face(dir==null?'you':dir,320)) return false; } return true; }
  return {come:come,win:win,tall:tall,more:more,up:up,drop:drop,side:side,puff:puff,pane:pane,tip:tip};
})();

// A clock of its own for film.py: nothing moves until __tick(ms) is called, then everything moves by exactly that much.
(function(){
  var now=1000, timers=[], frames=[], id=0, real=window.setTimeout.bind(window);
  performance.now=function(){ return now; };
  Date.now=function(){ return 1.7e12+now; };
  window.__real=real;
  window.setTimeout=function(f,ms){ var a=[].slice.call(arguments,2), i=++id; timers.push([now+(+ms||0),i,typeof f==='function'?function(){ f.apply(null,a); }:new Function(f)]); return i; };
  window.clearTimeout=function(i){ timers=timers.filter(function(x){ return x[1]!==i; }); };
  window.requestAnimationFrame=function(f){ var i=++id; frames.push([i,f]); return i; };
  window.cancelAnimationFrame=function(i){ frames=frames.filter(function(x){ return x[0]!==i; }); };
  window.__tick=function(dt){
    now+=dt;
    for(var n=0;n<200;n++){
      timers.sort(function(a,b){ return a[0]-b[0]||a[1]-b[1]; });
      if(!timers.length||timers[0][0]>now) break;
      var x=timers.shift(); try{ x[2](); }catch(e){ console.error('timer',e.message); }
    }
    var r=frames; frames=[];
    r.forEach(function(x){ try{ x[1](now); }catch(e){ console.error('frame',e.message); } });
    // CSS and script animations follow the same clock, from the moment they are first met
    document.getAnimations().forEach(function(a){
      if(a.__s===undefined){ a.__s=now; a.__o=a.currentTime||0; a.pause(); return; }
      var end=a.effect&&a.effect.getComputedTiming().endTime, t=a.__o+now-a.__s;
      if(isFinite(end)&&t>=end){ a.currentTime=end; a.finish(); } else a.currentTime=t;
    });
    return now;
  };
})();

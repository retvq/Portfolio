// The moving pictures inside the monitors. This file is the engine and the shared kit.
// The scenes themselves are in covers-1.js and covers-2.js.
//
// A scene is  Covers.D.<id> = {
//   T:   seconds in one loop
//   ttl: words in the monitor's title bar
//   smp: 1 when the numbers in it are made up ("sample data" is then shown in the bar)
//   at:  second to start from (0 if left out). Pick one where the window is already full.
//   fin: second shown when the visitor has asked for no motion (T-1.2 if left out)
//   fit: 1 when run() measures things. It is then called again whenever the monitor changes size.
//   html(): the picture        run(C): its movements        size, place, tick: only for scenes with a canvas
// }
window.Covers=(function(){
  var quiet=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  var phone=window.matchMedia?matchMedia('(max-width:700px)'):{matches:false};
  var EZ='cubic-bezier(.22,.8,.24,1)', IO='cubic-bezier(.6,0,.3,1)';

  // ---- small drawings
  var OK='<svg class="ic" viewBox="0 0 24 24"><path d="M5 12.500l4.600 4.600L19 7.500"/></svg>';
  var NO='<svg class="ic" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>';
  var CUR='<svg class="cur" viewBox="0 0 24 24"><path d="M5 3l14 8.200-6.300 1.600-3.200 5.900z" fill="#0B2E63" stroke="#fff" stroke-width="1.600" stroke-linejoin="round"/></svg>';
  // digits that can roll
  function od(s){
    return String(s).replace(/\d/g,function(n){
      return '<span class="od"><em>'+n+'</em><i data-n="'+n+'">0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</i></span>';
    });
  }
  // several texts in the same place, of which one shows at a time (see turns)
  function stack(a,cls){
    return '<span class="stk '+(cls||'')+'">'+a.map(function(h){ return '<span>'+h+'</span>'; }).join('')+'</span>';
  }
  function seg(a){ return a.map(function(s){ return '<i class="'+s[2]+'" style="left:'+s[0]+'%;width:'+s[1]+'%"></i>'; }).join(''); }
  function bars(n,s){
    var r=rnd(s), o='', i;
    for(i=0;i<n;i++) o+='<i style="height:'+Math.round(18+r()*74*Math.sin(Math.PI*(i+1)/(n+1))+6)+'%"></i>';
    return o;
  }
  function box(x,y,w,h,t,c){
    return '<g class="nd '+(c||'')+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.min(10,h/3)+'"/><text x="'+(x+w/2)+'" y="'+(y+h/2)+'" dy=".35em">'+t+'</text></g>';
  }

  // ---- small sums
  function rnd(s){ return function(){ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
  function sm(t){ t=t<0?0:t>1?1:t; return t*t*(3-2*t); }
  function out(t){ t=t<0?0:t>1?1:t; return 1-Math.pow(1-t,3); }

  // ---- movements. Seconds in, looping keyframes out. Move only transform and opacity (clip-path on small things).
  function all(C,sel){ return [].slice.call(typeof sel==='string'?C.el.querySelectorAll(sel):sel); }
  function put(C,e,k){ var a=e.animate(k,{duration:C.T*1000,iterations:Infinity}); a.pause(); C.an.push(a); }

  // K: goes through frames [second, properties, easing], holds, and winds back in the last moments
  function K(C,sel,f,st){
    if(!C.el.animate) return;
    all(C,sel).forEach(function(e,i){
      var s=(st||0)*i, T=C.T, g=typeof f==='function'?f(e,i):f, first=g[0][1], last=g[g.length-1][1], k=[Object.assign({offset:0},first)], j;
      for(j=0;j<g.length;j++){
        k[k.length-1].easing=j?(g[j][2]||EZ):'linear';
        k.push(Object.assign({offset:Math.min(.93,(g[j][0]+s)/T)},g[j][1]));
      }
      k[k.length-1].easing='linear';
      k.push(Object.assign({offset:(T-.8)/T,easing:IO},last));
      k.push(Object.assign({offset:1},first));
      put(C,e,k);
    });
  }
  // act: starts at base and makes moves [second, how long, properties, easing]. Between moves it holds.
  // Nothing winds back by itself: end on the base (or on something that looks the same) and the loop has no seam.
  function act(C,sel,base,moves,st){
    if(!C.el.animate) return;
    all(C,sel).forEach(function(e,i){
      var b=typeof base==='function'?base(e,i):base, m=typeof moves==='function'?moves(e,i):moves, T=C.T, now=b, k=[Object.assign({offset:0},b)];
      function at(s){ return Math.max(k[k.length-1].offset,Math.min(1,s/T)); }
      m.forEach(function(v){
        var t=v[0]+(st||0)*i;
        k[k.length-1].easing='linear';
        k.push(Object.assign({offset:at(t)},now,{easing:v[3]||EZ}));
        now=Object.assign({},now,v[2]);
        k.push(Object.assign({offset:at(t+v[1])},now));
      });
      k[k.length-1].easing='linear';
      k.push(Object.assign({offset:1},now));
      put(C,e,k);
    });
  }
  // turns: which text of a stack shows from which second. The last one in the list also opens the loop.
  function turns(C,sel,list,st){
    all(C,sel).forEach(function(p,n){
      var lastOne=list[list.length-1][1], s=(st||0)*n;
      [].forEach.call(p.children,function(e,i){
        var on=lastOne===i, m=[];
        list.forEach(function(l){
          if((l[1]===i)===on) return;
          on=!on;
          if(on) m.push([l[0]+s,0,{transform:'translateY(.5em)'}],[l[0]+s+.12,.42,{opacity:1,transform:'translateY(0)'}]);
          else m.push([l[0]+s,.22,{opacity:0,transform:'translateY(-.4em)'}]);
        });
        if(!m.length){ e.style.opacity=on?1:0; return; }
        act(C,[e],lastOne===i?{opacity:1,transform:'translateY(0)'}:{opacity:0,transform:'translateY(.5em)'},m);
      });
    });
  }
  // where something sits inside the scene, in pixels, untouched by any movement
  function spot(C,q,fx,fy){
    var e=typeof q==='string'?C.el.querySelector(q):q, x, y;
    if(!e) return [0,0];
    x=e.offsetWidth*(fx==null?.5:fx); y=e.offsetHeight*(fy==null?.5:fy);
    while(e&&e!==C.el){ x+=e.offsetLeft; y+=e.offsetTop; e=e.offsetParent; }
    return [Math.round(x),Math.round(y)];
  }
  // hand: the cursor walks through stops [second it arrives, [x,y], 1 if it clicks]. It goes home at the end.
  function hand(C,home,stops){
    var go=function(p,s){ return {transform:'translate('+p[0]+'px,'+p[1]+'px) scale('+(s||1)+')'}; }, m=[], tap=[], from=home;
    stops.concat([[C.T-.35,home]]).forEach(function(s){
      var d=Math.min(1,.5+Math.hypot(s[1][0]-from[0],s[1][1]-from[1])/520);
      m.push([s[0]-d,d,go(s[1]),IO]);
      if(s[2]){
        m.push([s[0]+.12,.1,go(s[1],.82),'ease-out'],[s[0]+.24,.22,go(s[1])]);
        tap.push([s[0]+.16,0,{transform:'translate('+s[1][0]+'px,'+s[1][1]+'px) scale(.3)',opacity:.55}],[s[0]+.16,.55,{transform:'translate('+s[1][0]+'px,'+s[1][1]+'px) scale(1)',opacity:0},'ease-out']);
      }
      from=s[1];
    });
    act(C,'.cur',go(home),m);
    act(C,'.tap',{transform:'translate('+home[0]+'px,'+home[1]+'px) scale(.3)',opacity:0},tap);
  }

  var ON=[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}];
  var FD=[{opacity:0},{opacity:1}];
  var SC=[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'none'}];
  function show(C,sel,t,d,st,p){ p=p||ON; K(C,sel,[[t,p[0]],[t+(d||.6),p[1]]],st); }
  function count(C,sel,t){
    K(C,sel+' .od',[[t-.1,{opacity:.28}],[t+.5,{opacity:1}]]);
    K(C,sel+' .od i',function(e){ return [[t,{transform:'translateY(0)'}],[t+1.1,{transform:'translateY(-'+(+e.getAttribute('data-n')*10)+'%)'}]]; },.06);
  }

  // ---- playing and resting. C.pos is the second a resting scene stands at.
  var D={}, live=[], raf=0, order=0;
  function clock(C){ return C.on?(C.pos+(performance.now()-C.from)/1000)%C.T:C.pos; }
  function set(C,t){
    C.pos=t; C.from=performance.now();
    C.an.forEach(function(a){ a.currentTime=t*1000; });
    if(C.d.tick) draw(C,t);
  }
  function play(C){
    if(C.on) return;
    C.on=true; C.from=performance.now();
    C.an.forEach(function(a){ a.currentTime=C.pos*1000; a.play(); });
    if(C.d.tick&&!raf) raf=requestAnimationFrame(loop);
  }
  function rest(C){
    if(!C.on) return;
    C.pos=clock(C); C.on=false;
    C.an.forEach(function(a){ a.pause(); });
  }
  // who may play: what is in sight, is not covered and has not been frozen. On a phone two at most, the two that came last.
  function sort(){
    if(quiet) return;
    var room=phone.matches?2:99;
    live.filter(function(C){ return C.want&&!C.held&&!C.still&&!C.froze; }).sort(function(a,b){ return b.came-a.came; }).forEach(function(C,i){ C.may=i<room; });
    live.forEach(function(C){ if(C.may) play(C); else rest(C); C.may=false; });
  }
  var io=window.IntersectionObserver?new IntersectionObserver(function(es){
    es.forEach(function(e){
      var C=e.target._C; if(!C||C.want===e.isIntersecting) return;
      C.want=e.isIntersecting; C.froze=false; if(C.want) C.came=++order;
    });
    sort();
  },{threshold:.18}):null;
  // A monitor is painted while it is still a screen away. Browsers may leave out what is off screen (content-visibility),
  // and WebKit then shows a white window first and the picture after it. So the picture is asked for early.
  var near=window.IntersectionObserver?new IntersectionObserver(function(es){
    es.forEach(function(e){ var C=e.target._C; if(C) C.scr.style.contentVisibility=e.isIntersecting?'visible':''; });
  },{rootMargin:'120% 0px'}):null;
  // a monitor that is covered by something else rests
  function hold(win,h){ var C=win&&win._C; if(!C||!!C.held===!!h) return; C.held=!!h; sort(); }
  // jump to a second. The scene goes on from there if it was playing.
  function at(win,t){ var C=win&&win._C; if(C) set(C,Math.max(0,Math.min(t,C.T-.01))); }
  // everything stops at one second, for screenshots
  function seek(t){ live.forEach(function(C){ rest(C); C.froze=true; set(C,Math.min(t,C.T-.01)); }); }

  // ---- scenes on a canvas: about 30 pictures a second, 20 on a machine that finds them heavy
  function loop(n){
    raf=0; var any=false;
    live.forEach(function(C){
      if(!C.on||!C.d.tick) return;
      any=true;
      if(C.last&&n-C.last<(C.cost>9?50:30)) return;
      C.last=n; var a=performance.now();
      draw(C,clock(C)); C.cost=(C.cost||4)*.8+(performance.now()-a)*.2;
    });
    if(any&&!raf) raf=requestAnimationFrame(loop);
  }
  function draw(C,t){
    var c=C.cv, w=C.fw||C.scr.clientWidth, h=C.fh||C.scr.clientHeight, d=Math.min(2,window.devicePixelRatio||1);
    if(!c||!w||!h) return;
    if(C.w!==w||C.h!==h){
      C.w=w; C.h=h; c.width=w*d; c.height=h*d;
      C.g=c.getContext('2d'); C.g.setTransform(d,0,0,d,0,0);
      C.d.size(C,w,h); if(C.d.place) C.d.place(C,w,h);
    }
    C.d.tick(C,C.g,t,w,h);
  }

  // ---- building
  // the monitor got another size: measure again, keep the second
  function fit(C,force){
    var w=C.scr.clientWidth, h=C.scr.clientHeight, t;
    if(!w||!h||(!force&&C.fw===w&&C.fh===h)) return;
    C.fw=w; C.fh=h;
    if(C.d.fit){
      t=clock(C); C.an.forEach(function(a){ a.cancel(); }); C.an=[]; C.d.run(C);
      set(C,t); if(C.on) C.an.forEach(function(a){ a.play(); });
    } else if(C.d.tick&&!C.on) draw(C,C.pos);
  }
  // the sky this monitor stands in gives it its light (see .win[data-lit] in covers.css)
  var LIGHT=/^(day|white|gold|dawn|dusk|night)$/;
  function light(host,id){
    var e=host, i, s, w;
    for(i=0;e&&i<6;i++,e=e.parentElement){ s=e.querySelector(':scope>.sky[data-sky]'); s=s&&s.getAttribute('data-sky'); if(LIGHT.test(s)) return s; }
    w=(window.WORK||[]).filter(function(x){ return x.id===id.replace(/-calm.*$/,''); })[0];
    return w?w.sky:'white';
  }
  // a monitor with its picture inside. On the host element: data-at="4" starts at second 4, data-still keeps it there.
  function mount(host,id){
    var d=D[id], el=document.createElement('div'), from=host.getAttribute('data-at'), t;
    el.className='win'; el.setAttribute('data-lit',light(host,id));
    el.innerHTML='<div class="bar"><s></s><s></s><s></s><b>'+d.ttl+'</b>'+(d.smp?'<small>sample data</small>':'')+'</div>'+
      '<div class="scr"><div class="cv c-'+id+'" aria-hidden="true">'+d.html()+'</div></div>';
    host.appendChild(el);
    var C={id:id,d:d,T:d.T,an:[],pos:0,came:0,el:el.querySelector('.cv'),scr:el.querySelector('.scr'),win:el,cv:el.querySelector('canvas'),still:host.hasAttribute('data-still')};
    el._C=C; C.fw=C.scr.clientWidth; C.fh=C.scr.clientHeight;
    d.run(C);
    t=from!=null&&from!==''?+from:quiet?(d.fin!=null?d.fin:C.T-1.2):(d.at||0);
    set(C,Math.max(0,Math.min(t,C.T-.01)));
    if(window.ResizeObserver){
      C.ro=new ResizeObserver(function(){ if(!C.fw) fit(C); else { clearTimeout(C.rt); C.rt=setTimeout(function(){ fit(C); },110); } });
      C.ro.observe(C.scr);
    }
    live.push(C);
    if(near) near.observe(el);
    if(io) io.observe(el); else { C.want=true; sort(); }
    return C;
  }
  function drop(root){
    live=live.filter(function(C){
      if(!root.contains(C.win)) return true;
      if(io) io.unobserve(C.win); if(near) near.unobserve(C.win); if(C.ro) C.ro.disconnect(); clearTimeout(C.rt);
      C.on=false; C.an.forEach(function(a){ a.cancel(); });
      return false;
    });
  }
  // the letters arrived: things may have moved a little
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ live.forEach(function(C){ if(C.d.fit) fit(C,true); }); });

  return {
    kit:{K:K,act:act,turns:turns,stack:stack,spot:spot,hand:hand,show:show,count:count,seg:seg,bars:bars,box:box,od:od,rnd:rnd,sm:sm,out:out,OK:OK,NO:NO,CUR:CUR,ON:ON,FD:FD,SC:SC,IO:IO,EZ:EZ},
    mount:mount, drop:drop, hold:hold, at:at, seek:seek,
    film:function(ms){ live.forEach(function(C){ if(C.on||C.froze){ rest(C); C.froze=true; set(C,(ms/1000)%C.T); } }); },
    live:function(){ return live; },
    D:D, OK:OK, NO:NO, K:K, rnd:rnd, sm:sm, out:out, quiet:quiet
  };
})();

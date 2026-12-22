  // ---------- the ways from header to page. p runs 0 to 1 while the header is pinned; after that everything scrolls at one speed
  var VR=(function(){
    var $=function(i){ return document.getElementById(i); }, view=$('view'), fi=$('fi'), say=$('say'), capt=$('capt'), W3=Array.prototype.slice.call(say.children), nav=hero.querySelector('.nav'), foldT=0;
    function S(a,b,x){ x=(x-a)/(b-a); x=x<0?0:x>1?1:x; return x*x*(3-2*x); }
    function L(a,b,k){ return a+(b-a)*k; }
    function wd(){ return hw<760; }
    // how the first words of the page arrive
    function words(a,b){ return function(p){ var n=W3.length, k=(b-a); for(var i=0;i<n;i++){ var e=S(a+k*0.72*i/n,a+k*(0.72*i/n+0.28),p); W3[i].style.opacity=(0.0+e).toFixed(3); W3[i].style.transform=e<1?'translateY('+(0.35*(1-e)).toFixed(3)+'em)':''; } var e2=S(b-0.07,b,p); fi.lastElementChild.style.opacity=e2.toFixed(3); }; }
    function stay(p){ for(var i=0;i<W3.length;i++){ W3[i].style.opacity=''; W3[i].style.transform=''; } fi.lastElementChild.style.opacity=''; }
    var list=[
      {id:'mist',fx:'mist',n:'Living mist',d:'Real drifting mist climbs out of the grass until it is the page',h:1.6,exit:[.05,.25],nav:.80,sI:function(p){ return -.10*S(0,1,p); },mv:function(p){ words(.70,1)(p); fi.style.transform=''; }},
      {id:'petals',fx:'petal',n:'Petals in the wind',d:'A breeze lifts the painting away as thousands of petals',h:1.7,exit:[.0,.14],nav:.55,mv:function(p){ words(.42,.90)(p); }},
      {id:'clouds',fx:'clouds',n:'Up through the clouds',d:'The camera looks up, flies through the clouds and comes out above them',h:1.8,exit:[.0,.16],nav:.62,sI:function(p){ return -1.55*S(0,.74,p); },
        mv:function(p){ words(.74,1)(p); fi.style.transform='translate3d(0,'+(-46*(1-S(.66,1,p))).toFixed(1)+'px,0)'; }},
      {id:'brush',fx:'brush',n:'Wide brush',d:'Broad strokes of sky white paint the page over the picture',h:1.5,exit:[.0,.18],nav:.68,uni:function(p){ return [[wd()?6:5]]; },mv:function(p){ words(.80,1)(p); }}
    ];
    var api={cur:list[0],list:list,busy:false};
    api.len=function(h){ return api.cur.len?api.cur.len(h):(api.cur.h||1.4)*h; };
    api.uni=function(p,t){ var a=api.cur.uni?api.cur.uni(p,t):[]; return [a[0]||[],a[1],a[2]]; };
    api.move=function(p,t){ var c=api.cur; view.classList.toggle('moving',p>0.0004); nav.classList.toggle('lit',p>(c.nav||.6)); hero.style.pointerEvents=p>.9?'none':''; var on=p>0.0004; if(on!==api.on){ api.on=on; fi.style.visibility=on?'':'hidden'; } c.mv(p,t); };
    api.place=function(){ view.classList.toggle('lay',!!api.cur.lay); fi.style.transform=''; capt.style.opacity=0; api.on=null; };
    // ---- the picker
    var raf=0, nameB=$('pkn'), sheet=$('sheet');
    function halt(){ if(raf){ cancelAnimationFrame(raf); raf=0; document.body.classList.remove('playing'); } }
    function play(){ halt(); hintOff=true; hint.classList.add('gone'); window.scrollTo(0,0); document.body.classList.add('playing'); var t1=0, T=extra>60?6400:5200, end=stageEnd+hh*.42, a=extra/end;
      function step(n){ if(!t1) t1=n; var k=Math.min(1,(n-t1-350)/T); if(k>0) window.scrollTo(0,end*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2)); if(k<1) raf=requestAnimationFrame(step); else halt(); } raf=requestAnimationFrame(step); }
    function label(){ var i=list.indexOf(api.cur); nameB.innerHTML='<b>'+(i+1)+' of '+list.length+'</b><span>'+api.cur.n+'</span>'; Array.prototype.forEach.call(sheet.querySelectorAll('button[data-i]'),function(b,j){ b.classList.toggle('on',j===i); }); }
    api.sel=function(i,go){ i=(i+list.length)%list.length; api.cur=list[i]; FX.ready()&&FX.warm(api.cur.fx); W3.forEach(function(w){ w.style.opacity=''; w.style.transform=''; }); window.scrollTo(0,0); layoutAll(); label(); try{ history.replaceState(null,'','#'+api.cur.id); }catch(e){} if(go) play(); };
    function step(d){ api.sel(list.indexOf(api.cur)+d,true); }
    $('pkl').onclick=function(){ step(-1); }; $('pkr').onclick=function(){ step(1); }; $('pkp').onclick=function(){ if(raf) halt(); else play(); };
    nameB.onclick=function(){ sheet.classList.toggle('open'); };
    sheet.innerHTML='<div class="sh"><p>Pick a transition</p>'+list.map(function(v,i){ return '<button data-i="'+i+'"><b>'+(i+1)+'</b><span><strong>'+v.n+'</strong><em>'+v.d+'</em></span></button>'; }).join('')+'</div>';
    sheet.onclick=function(e){ var b=e.target.closest('button[data-i]'); sheet.classList.remove('open'); if(b) api.sel(+b.getAttribute('data-i'),true); };
    ['touchstart','wheel','pointerdown'].forEach(function(n){ window.addEventListener(n,function(e){ if(raf&&!(e.target.closest&&e.target.closest('.pk'))) halt(); },{passive:true}); });
    $('seework').onclick=function(){ $('work').scrollIntoView({behavior:still?'auto':'smooth'}); };
    api.boot=function(){ var h=(location.hash||'').slice(1), i=0; list.forEach(function(v,j){ if(v.id===h) i=j; }); api.cur=list[i]; layoutAll(); label(); $('pk').classList.add('on');
      setTimeout(function(){ FX.ready()&&FX.warm(api.cur.fx); },2500); };
    window.__V={sel:function(id){ list.forEach(function(v,j){ if(v.id===id) api.sel(j); }); },ids:list.map(function(v){ return v.id; }),shot:function(p,t){ manual=true; window.scrollTo(0,extra+p*TL); TT=t; lastSy=-1; frame(performance.now()); return [extra,TL,hh]; }};
    return api;
  })();

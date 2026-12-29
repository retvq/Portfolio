// Puts one body and one footer under the header, keeps their clock, paints the skies,
// makes the menu's words work, and lets you switch between the versions.
//
// What the bodies use:
//   Site.sky(name, clouds, cls)   the markup of a painted sky (0 to 3 drifting clouds)
//   Site.wire(root)               brings a piece of page to life: skies, monitors, things that appear once. Safe to call again
//   Site.kick()                   "something moved, call my frame()"
//   Site.go('work'|'approach'|'contact'), Site.glide(y or function, ms)      an unhurried trip down the page
//   Site.clear(true or false)     takes the header's pale mist away behind the bar while a dark sky fills the screen, and puts it back
//   Site.ico.arr .x .up           three small line icons
window.BODIES=window.BODIES||{};
window.Site=(function(){
  function $(id){ return document.getElementById(id); }
  function all(root,sel){ return [].slice.call(root.querySelectorAll(sel)); }
  var html=document.documentElement, bd=$('bd'), ft=$('ft'), rest=$('rest');
  var quiet=Covers.quiet, IO=window.IntersectionObserver;
  var tall=window.matchMedia('(max-aspect-ratio:9/10)'), phone=window.matchMedia('(max-width:760px)');
  var S={b:null,f:null}, body=null, foot=null;

  function icon(d){ return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'; }
  var ICO={arr:icon('M5 12h14M13 6l6 6-6 6'),x:icon('M6 6l12 12M18 6L6 18'),up:icon('M7 17L17 7M9 7h8v8')};

  // ---------- the painted sky
  // n picture, y how far down, w how wide (% of the sky), t seconds to cross, s the second it starts at, at where it stands without motion (% of the sky), o how solid
  var CLOUD=[{n:2,y:15,w:46,t:130,s:50,at:14,o:.92},      // the near one: larger, lower, quicker
             {n:3,y:3,w:25,t:240,s:146,at:62,o:.72},      // the far one: small, high, slow
             {n:1,y:28,w:36,t:180,s:24,at:58,o:.86}],
  // a phone sees a narrow piece of the sky, so everything in it is nearer
      CLOUDP=[{n:2,y:9,w:92,t:120,s:46,at:12,o:.92},
              {n:3,y:3,w:46,t:200,s:112,at:52,o:.66}];
  function sky(name,clouds,cls){
    var l=(phone.matches?CLOUDP:CLOUD).slice(0,clouds==null?2:clouds), o='';
    l.forEach(function(c){
      o+='<u data-cl="cl'+c.n+'-'+name+'" style="--y:'+c.y+'%;--w:'+c.w+'%;--t:'+c.t+'s;--dl:-'+c.s+'s;--o:'+c.o+';--at:'+Math.round(c.at/c.w*100)+'%;--x:'+Math.round(10400/c.w)+'%"></u>';
    });
    return '<div class="sky off '+(cls||'')+'" data-sky="'+name+'"><i></i>'+o+'</div>';
  }
  // the picture is unpacked before it is hung, so that scrolling never waits for it
  function hang(el,src,t0){
    var im=new Image(), done=function(){
      el.style.backgroundImage='url('+src+')';
      if(!quiet&&el.animate&&performance.now()-t0>220&&!el.parentNode.classList.contains('off')) el.animate([{opacity:0},{opacity:1}],{duration:600,easing:'ease-out'});
    };
    im.src=src;
    if(im.decode) im.decode().then(done,done); else im.onload=im.onerror=done;
  }
  function source(e){ return 'sc/'+e.getAttribute('data-sky')+(tall.matches&&!e.hasAttribute('data-wide')?'-p':'-w')+'.webp'; }
  function paint(e){
    if(e._p) return; e._p=1;
    var t0=performance.now();
    hang(e.querySelector('i'),source(e),t0);
    all(e,'u[data-cl]').forEach(function(u){ hang(u,'sc/'+u.getAttribute('data-cl')+'.webp',t0); });
  }

  // ---------- what is near, what is in sight, what was seen
  function watch(margin,f){ return IO?new IO(function(l,me){ l.forEach(function(e){ f(e.target,e.isIntersecting,me); }); },{rootMargin:margin}):null; }
  var near=watch('140% 0px',function(e,is,me){ if(is){ paint(e); me.unobserve(e); } });          // load
  var view=document.querySelector('.view'), plain=function(){ rest.classList.toggle('plain',view.classList.contains('moving')); };
  if(view&&window.MutationObserver){ new MutationObserver(plain).observe(view,{attributes:true,attributeFilter:['class']}); plain(); }
  var seen=watch('35% 0px',function(e,is){ e.classList.toggle('off',!is); });                    // move, or rest
  // a monitor's picture is put away when it is far, and drawn again well before it comes into sight. Chrome and Firefox do that better themselves (see .win .scr in base.css)
  var skips=/Chrome\/|Chromium\/|Firefox\//.test(navigator.userAgent), far=skips?null:watch('80% 0px',function(e,is){ e.classList.toggle('far',!is); });
  html.classList.toggle('skips',skips);
  var once=watch('100000px 0px -7% 0px',function(e,is,me){ if(is){ e.classList.add('on'); me.unobserve(e); } });      // also what was jumped over
  function wire(root){
    all(root,'.sky').forEach(function(e){ if(near){ if(!e._p) near.observe(e); seen.observe(e); } else { paint(e); e.classList.remove('off'); } });
    all(root,'.rv,.rvw').forEach(function(e){ if(once) once.observe(e); else e.classList.add('on'); });
    all(root,'[data-cover]').forEach(function(e){
      if(e._cover&&Covers.live().indexOf(e._cover)>=0) return;
      e._cover=Covers.mount(e,e.getAttribute('data-cover')); if(far) far.observe(e._cover.win);
    });
  }
  function unwire(root){
    if(far) all(root,'.win').forEach(function(e){ far.unobserve(e); });
    Covers.drop(root);
    if(!near) return;
    all(root,'.sky').forEach(function(e){ near.unobserve(e); seen.unobserve(e); });
    all(root,'.rv,.rvw').forEach(function(e){ once.unobserve(e); });
  }
  // a button that opens a project's story, wherever it is
  document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-story]'); if(b) Story.open(b.getAttribute('data-story'),b); });

  // ---------- the clock. It runs after a scroll and for as long as a body or footer says it is still moving
  var raf=0, last=0, manual=false, prev=0, late=[], strikes=0;
  function kick(){ last=performance.now(); if(!raf&&!manual) raf=requestAnimationFrame(tick); }
  function tick(n){
    raf=0; var more=false, y=scrollY, top=rest.getBoundingClientRect().top;      // the only look at the layout here, before anything is written
    if(prev&&n-prev<400) keepUp(n-prev,top); prev=n;
    if(body&&body.frame&&body.frame(n)) more=true;
    if(foot&&foot.frame(n)&&!quiet) more=true;
    switcher.frame(y,top);
    if(more||n-last<320) raf=requestAnimationFrame(tick); else prev=0;
  }
  // A phone that stays under about 28 pictures a second, twice in a row, gets calmer skies.
  function keepUp(ms,top){
    if(html.classList.contains('lite')||navigator.webdriver||top>0||document.hidden) return;
    late.push(ms); if(late.length<60) return;
    late.sort(function(a,b){ return a-b; }); strikes=late[30]>36?strikes+1:0; late=[];
    if(strikes>1) html.classList.add('lite');
  }
  if(/[?&]lite\b/.test(location.search)||(navigator.connection&&navigator.connection.saveData)) html.classList.add('lite');

  // ---------- one body, one footer
  function setBody(id,jump){
    if(!BODIES[id]) id='a';
    if(body){ unwire(bd); if(body.kill) body.kill(); } clear(false);
    S.b=id; rest.classList.toggle('hoody',id.length>1); bd.className='bd body-'+id; bd.innerHTML=BODIES[id].html();
    body=BODIES[id].init?BODIES[id].init(bd)||{}:{};
    wire(bd); fonts(id==='c'); switcher.label(); kick();
    if(jump){                                                 // the first thing seen of it is what "See the work" shows
      cancelAnimationFrame(trip); window.scrollTo(0,stop(place('work')||rest));
      if(!quiet&&bd.animate) bd.animate([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'});
    }
  }
  // the header lays a pale mist behind its bar. Over a dark sky that fills the screen it looks like fog, so a body can ask for it to go: Site.clear(true)
  function clear(on){ html.classList.toggle('clear-top',!!on); }
  function end(){ return foot.glide(); }      // where the footer has arrived
  // The page stays where it was. Inside the footer that means: as far into the new one as into the old one.
  function setFoot(k,jump){
    var r=ft.getBoundingClientRect(), into=r.top<0&&r.height>innerHeight?Math.min(1,-r.top/(r.height-innerHeight)):null;
    if(foot) foot.kill();
    S.f=k; foot=Foot.mount(ft,k); switcher.label(); switcher.look();
    if(jump) glide(end,2600);
    else if(into!=null){ r=ft.getBoundingClientRect(); window.scrollTo(0,scrollY+r.top+into*(r.height-innerHeight)); }
    kick();
  }

  // ---------- trips. Any touch, key or turn of the wheel takes over
  var trip=0;
  function glide(to,ms){
    cancelAnimationFrame(trip);
    var aim=function(){ return Math.max(0,Math.min(html.scrollHeight-innerHeight,typeof to==='function'?to():to)); };
    var y0=scrollY, y1=aim(), t0=0, T=ms||1200, most=innerHeight*3.2;
    if(quiet){ window.scrollTo(0,y1); return; }
    function step(n){
      if(!t0) t0=n;
      var k=Math.min(1,(n-t0)/T), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
      if(k>.6) y1=aim();                                     // the page may have grown on the way
      window.scrollTo(0,y0+(y1-y0)*e);
      if(k<1) trip=requestAnimationFrame(step);
    }
    if(Math.abs(y1-y0)<=most){ trip=requestAnimationFrame(step); return; }
    // very far away: a short blink, then only the last three screens of the way
    var out=rest.animate?rest.animate([{opacity:1},{opacity:0}],{duration:150,easing:'ease-in',fill:'forwards'}):null;
    var leave=function(){
      y0=y1+(y0<y1?-most:most); window.scrollTo(0,y0); kick();
      if(out){ out.cancel(); rest.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'}); }
      trip=requestAnimationFrame(step);
    };
    if(out) out.onfinish=leave; else leave();
  }
  ['wheel','touchstart','keydown','pointerdown'].forEach(function(e){ window.addEventListener(e,function(){ cancelAnimationFrame(trip); },{passive:true,capture:true}); });

  // ---------- the menu's words and buttons. The place is looked up at the moment of the click, because the body can be another one by then
  function place(id){ return id==='contact'?ft.querySelector('#contact'):bd.querySelector('#'+id)||$(id); }
  // where the page stands for it: at its top, less what it wants to keep free above it. data-off="0" is a real zero, 90 is for those that say nothing
  function stop(e){ var off=parseFloat(e.getAttribute('data-off')); return e.getBoundingClientRect().top+scrollY-(isNaN(off)?90:off); }
  function go(id,keys){
    var e=place(id); if(!e) return false;
    glide(id==='contact'?end:function(){ return stop(e); },id==='contact'?1700:1300);
    if(keys){ if(!e.hasAttribute('tabindex')) e.setAttribute('tabindex','-1'); e.focus({preventScroll:true}); }      // the next Tab goes on from there
    return true;
  }
  var WORDS={Work:'work',Approach:'approach',Contact:'contact',Connect:'contact'}, MENU='.links span,.cta';
  function word(e){ var m=e.target.closest&&e.target.closest(MENU); return m?WORDS[m.textContent.trim()]:null; }
  document.addEventListener('click',function(e){
    var id=word(e), a=!id&&e.target.closest&&e.target.closest('a[href^="#"]');
    if(a&&place(a.getAttribute('href').slice(1))) id=a.getAttribute('href').slice(1);      // <a href="#contact"> in a body
    if(!id) return;
    e.preventDefault(); e.stopImmediatePropagation(); go(id,e.detail===0);
  },true);
  // the words in the header are plain text; for the keyboard and for screen readers they become links
  // (the bar shows a second, navy copy of the menu over the first, so the mark of the keyboard goes on both)
  var words=all(document,MENU).filter(function(m){ return !m.closest('[aria-hidden=true]'); }), twins=all(document,'[aria-hidden=true] .links span,[aria-hidden=true] .cta');
  words.forEach(function(m){
    var twin=m.closest('#top')&&twins.filter(function(t){ return t.closest('#top')&&t.textContent.trim()===m.textContent.trim(); })[0];
    m.tabIndex=0; m.setAttribute('role','link'); if(!twin) return;
    m.addEventListener('focus',function(){ if(m.matches(':focus-visible')) twin.classList.add('here'); });
    m.addEventListener('blur',function(){ twin.classList.remove('here'); });
  });
  document.addEventListener('keydown',function(e){ if((e.key==='Enter'||e.key===' ')&&word(e)){ e.preventDefault(); go(word(e),true); } });

  // ---------- the preview switcher: a small tag in the corner. It opens when you scroll up or touch it, and never lies on a link
  var switcher=(function(){
    var el=document.createElement('div'), full=false, timer=0, rested=0, y0=0, up=0, at='br', shown=false, news='';
    el.id='sw';
    el.innerHTML='<button class="sw-c" id="swc" aria-expanded="false"><b></b><span></span></button>'+
      '<div class="sw-f"><div class="sw-m" id="swm" role="dialog" aria-label="Choose a body and a footer"><h6>The guy in the hoodie</h6><div id="swh"></div><h6>With a little me</h6><div id="swp"></div><h6>Ten calmer ones</h6><div id="swb"></div><h6>The first five</h6><div id="swo"></div><h6>Footer</h6><div id="swf"></div></div>'+
      '<div class="sw-p"><button id="swl" aria-label="Previous body">'+icon('M15 5l-7 7 7 7')+'</button>'+
      '<button id="swn" aria-haspopup="dialog" aria-expanded="false"></button>'+
      '<button id="swr" aria-label="Next body">'+icon('M9 5l7 7-7 7')+'</button>'+
      '<span class="sw-k" role="group" aria-label="Footer"><button data-f="1" aria-label="Footer 1">1</button><button data-f="2" aria-label="Footer 2">2</button></span></div></div>';
    document.body.appendChild(el);
    // the second round (f and on) comes first, the first five follow for reference
    function fresh(){ return Object.keys(BODIES).filter(function(i){ return i.length<2&&i>'e'&&i<'p'; }).sort(); }
    function hood(){ return Object.keys(BODIES).filter(function(i){ return i.length>1; }).sort(); }
    function tag(i){ return i.length>1?String(i.charCodeAt(1)-96):i.toUpperCase(); }
    function little(){ return Object.keys(BODIES).filter(function(i){ return i.length<2&&i>'o'; }).sort(); }
    function olds(){ return Object.keys(BODIES).filter(function(i){ return i.length<2&&i<'f'; }).sort(); }
    function ids(){ return hood().concat(little(),fresh(),olds()); }
    function which(){ if(S.b.length>1) return 'New '+tag(S.b)+' of '+hood().length; var o=S.b<'f', p=S.b>'o', l=o?olds():p?little():fresh(); return (o?'First ':p?'Little ':'Calmer ')+(l.indexOf(S.b)+1)+' of '+l.length; }
    function name(){ return news?'<b>'+news+'</b><small>Tap to see it</small>':'<b>'+BODIES[S.b].n+'</b><small>'+which()+'<span>, footer '+S.f+'</span></small>'; }
    function label(){
      if(!S.b||!S.f) return;
      $('swn').innerHTML=name();
      $('swc').innerHTML='<b>'+tag(S.b)+(S.b.length>1?'':S.f)+'</b>';
      $('swc').setAttribute('aria-label','Compare versions. Now: '+BODIES[S.b].n+', footer '+S.f);
      var row=function(i){ return '<button data-b="'+i+'"'+(i===S.b?' aria-current="true"':'')+'><b>'+tag(i)+'</b><span>'+BODIES[i].n+'<i>'+BODIES[i].d+'</i></span></button>'; };
      $('swh').innerHTML=hood().map(row).join(''); $('swp').innerHTML=little().map(row).join(''); $('swb').innerHTML=fresh().map(row).join(''); $('swo').innerHTML=olds().map(row).join('');
      $('swf').innerHTML=[1,2].filter(function(k){ return Foot.list[k]; }).map(function(k){ return '<button data-f="'+k+'"'+(k===S.f?' aria-current="true"':'')+'><b>'+k+'</b><span>'+Foot.list[k].n+'</span></button>'; }).join('');
      all(el,'.sw-k button').forEach(function(b){ b.setAttribute('aria-pressed',b.dataset.f==S.f); });
      if(!/^#[a-z]{1,2}[12]$/.test(location.hash)||location.hash!=='#'+S.b+S.f) try{ history.replaceState(history.state,'','#'+S.b+S.f); }catch(e){}
    }
    function isOpen(){ return el.classList.contains('open'); }
    function menu(on){
      if(on===isOpen()) return;
      if(!on&&el.contains(document.activeElement)&&document.activeElement.closest('.sw-m')) $('swn').focus({preventScroll:true});
      el.classList.toggle('open',on); $('swn').setAttribute('aria-expanded',on);
      if(on){ unfold(0); var c=el.querySelector('.sw-m [aria-current]'); if(c) c.scrollIntoView({block:'nearest'}); } else later(2600);
    }
    function later(ms){ clearTimeout(timer); timer=setTimeout(function(){ if(isOpen()||el.matches(':hover')||(document.activeElement&&el.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))) later(1500); else fold(); },ms); }
    function fold(){ if(!full) return; clearTimeout(timer); full=false; news=''; el.classList.remove('full'); $('swc').setAttribute('aria-expanded','false'); label(); settle(); }
    function unfold(ms){ if(!full){ full=true; el.classList.add('full'); $('swc').setAttribute('aria-expanded','true'); settle(true); } if(ms) later(ms); else clearTimeout(timer); }

    // Where it can stand. The open bar is there because you asked for it, so it only makes way for the footer's links.
    // The small tag stays for long: it looks for a place that lies on no link and on no word, and stays there as long as that is true
    function overlap(r,b){ return r.width&&r.right>b[0]-6&&r.left<b[2]+6&&r.bottom>b[1]-6&&r.top<b[3]+6; }
    function onTop(e,r,b){
      var x=(Math.max(r.left,b[0])+Math.min(r.right,b[2]))/2, y=(Math.max(r.top,b[1])+Math.min(r.bottom,b[3]))/2;
      var t=document.elementsFromPoint(x,y).filter(function(o){ return !el.contains(o); })[0];
      return !t||e.contains(t)||t.contains(e);
    }
    function weight(list,b){
      return list.reduce(function(sum,l){
        if(!overlap(l[1],b)) return sum;
        var e=l[0], link=e.matches('a,button,input,[data-story]'), words=false;
        if(e.classList.contains('win')) return onTop(e,l[1],b)?sum+.5:sum;      // a monitor is worth seeing too
        if(!link){
          if(e.closest('.win')) return sum;
          [].forEach.call(e.childNodes,function(n){
            if(words||n.nodeType!==3||!n.nodeValue.trim()) return;
            var g=document.createRange(); g.selectNodeContents(n); words=[].some.call(g.getClientRects(),function(r){ return overlap(r,b); });
          });
          if(!words) return sum;
        }
        if(link&&(getComputedStyle(e).pointerEvents==='none'||e.checkVisibility&&!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))) return sum;      // not there yet
        return onTop(e,l[1],b)?sum+(link?10:1):sum;
      },0);
    }
    // a footer's links come in one after the other, so in the footer it looks again a little later. It never slips away from under the mouse
    function look(){ clearTimeout(look.t); clearTimeout(look.u); look.t=setTimeout(settle,1300,0); look.u=setTimeout(settle,3200,0); }
    function settle(now){
      if(!shown||!foot||(now!==true&&full&&el.matches(':hover')&&matchMedia('(hover:hover)').matches)) return;
      var w=innerWidth, h=innerHeight, m=w<760?10:18, box=el.querySelector(full?'.sw-p':'.sw-c'), bw=box.offsetWidth, bh=box.offsetHeight, bar=w<760?64:84;
      var low=h-m-(parseFloat(getComputedStyle(el).paddingBottom)||0)-bh, right=w-m-bw;
      var P={br:[right,low],bl:[m,low],mr:[right,(h-bh)/2],tr:[right,bar],tl:[m,bar]};
      var list=all(rest,full?'#ft a,#ft button':'a,button,input,[data-story],.win,h2,h3,h4,p,li,dt,dd,b,em,small,span').map(function(e){ return [e,e.getBoundingClientRect()]; })
        .filter(function(l){ return l[1].width&&l[1].bottom>0&&l[1].top<h; });
      function at_(k){ return weight(list,[P[k][0],P[k][1],P[k][0]+bw,P[k][1]+bh]); }
      var home=full||ft.getBoundingClientRect().top<h*.5, best=home?'br':at, least=at_(best);      // in the footer it goes home if it can
      if(least) (full?['tr']:['br','bl','mr','tr','tl']).forEach(function(k){ var n=k===best?least:at_(k); if(n<least&&(n===0||least>=10)){ best=k; least=n; } });
      at=best; el.setAttribute('data-at',at);
      el.style.setProperty('--x',Math.round(P[at][0]-right)+'px'); el.style.setProperty('--y',Math.round(P[at][1]-low)+'px');
    }
    function frame(y,top){
      var is=top<innerHeight*.35, d=y-y0; y0=y;
      if(is!==shown){ shown=is; el.classList.toggle('on',is); up=0; if(is) unfold(4200); else { menu(false); fold(); } }
      if(!shown) return;
      if(d>0){ up=0; if(d>2&&full&&!isOpen()&&!news&&rested<performance.now()-900) fold(); } else if(d<0&&d>-innerHeight){ up-=d; if(up>innerHeight*.45&&!isOpen()){ up=0; unfold(3200); } }
      if(d||is!==frame.is){ frame.is=is; clearTimeout(frame.t); frame.t=setTimeout(function(){ settle(); if(ft.getBoundingClientRect().top<innerHeight*.5) look(); },170); }      // once the page stands still
    }
    el.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b) return;
      var l=ids(), i=l.indexOf(S.b); rested=performance.now();
      if(b.id==='swc'){ unfold(5200); $('swn').focus({preventScroll:true}); }
      else if(b.id==='swn'){ if(news){ news=''; label(); later(2600); glide(end,2600); } else menu(!isOpen()); }
      else if(b.id==='swl'||b.id==='swr'){ news=''; menu(false); setBody(l[(i+(b.id==='swr'?1:l.length-1))%l.length],true); later(4200); }
      else if(b.dataset.b){ news=''; menu(false); setBody(b.dataset.b,true); later(4200); }
      else if(b.dataset.f){ choose(+b.dataset.f); }
    });
    // another footer: if it is out of sight, the tag says so and offers to go there
    function choose(k){
      var away=ft.getBoundingClientRect().top>innerHeight*.8;
      if(k!==S.f) setFoot(k);
      menu(false); news=away?'Footer '+k+', '+Foot.list[k].n:''; label(); unfold(away?6500:3200);
    }
    el.addEventListener('mouseleave',function(){ if(shown){ setTimeout(settle,120,0); } });
    document.addEventListener('pointerdown',function(e){ if(!el.contains(e.target)) menu(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&isOpen()) menu(false); });
    return {label:label,frame:frame,settle:settle,look:look};
  })();

  // ---------- letters and pictures for what comes next, once the page has nothing better to do
  function fonts(now){ if(document.fonts&&document.fonts.load) (now?function(f){ f(); }:idle)(function(){ ['400 18px Newsreader','italic 400 18px Newsreader','600 18px Newsreader'].slice(0,now?3:1).forEach(function(f){ document.fonts.load(f); }); }); }
  function idle(f){ var go=function(){ if(window.Curtain&&!Curtain.done){ setTimeout(go,700); return; } (window.requestIdleCallback||function(g){ setTimeout(g,900); })(f,{timeout:4000}); }; setTimeout(go,1200); }
  function ahead(){ all(bd,'.sky').slice(0,2).forEach(function(e){ if(!e._p){ var im=new Image(); im.fetchPriority='low'; im.src=source(e); } }); }

  // ---------- beginnings
  function read(){ return (location.hash.match(/^#([a-z]{1,2})([12])?$/)||[]).slice(1); }      // #b2: body b, footer 2
  window.addEventListener('scroll',function(){ kick(); if(!turning){ clearTimeout(kt); kt=setTimeout(mark,140); } },{passive:true});
  // Turning a phone or pulling a window wider keeps the place: whenever the page stands still it notes which block is in the
  // middle of the screen and how far into it you are. Only the width counts, a phone's address bar changes the height all the time
  var rz=0, wide=innerWidth, kt=0, turning=0, here=null;
  function mark(){
    if(turning) return;
    var own=body&&body.mark&&body.mark(); if(own){ here={own:own}; return; }      // a body of stuck pictures knows better where it is
    var m=innerHeight/2, best=null, near=null; if(rest.getBoundingClientRect().top>m){ here=null; return; }
    all(rest,'#bd section,#bd article,#bd li,#ft').forEach(function(e){
      if(e.closest('.win')) return;
      var r=e.getBoundingClientRect(), off=r.top>m?m-r.top:r.bottom<m?m-r.bottom:0; if(r.height<60||(off?best||(near&&Math.abs(off)>=Math.abs(near.d)):best&&r.height>=best.h)) return;
      if(/sticky|fixed|absolute/.test(getComputedStyle(e).position)) return;
      if(off){ near={e:e,k:off<0?0:1,d:off}; return; }                      // between two blocks: next to the nearer one
      best={e:e,h:r.height,k:(m-r.top)/r.height};
    });
    here=best||near;
  }
  function back(){
    if(here&&here.own){ if(body.back) body.back(here.own); return; }
    if(!here||!here.e.isConnected) return;
    var r=here.e.getBoundingClientRect(); if(r.height) window.scrollTo(0,scrollY+r.top+here.k*r.height+(here.d||0)-innerHeight/2);
  }
  window.addEventListener('resize',function(){
    var turned=innerWidth!==wide; if(turned){ clearTimeout(kt); clearTimeout(turning); turning=setTimeout(function(){ turning=0; mark(); },700); }
    clearTimeout(rz); rz=setTimeout(function(){
      var moved=innerWidth!==wide; wide=innerWidth;
      if(body&&body.size) body.size(); if(foot&&foot.size) foot.size(); if(moved) back(); switcher.settle(); kick();
    },120);
  });
  window.addEventListener('hashchange',function(){
    var h=read(), id=location.hash.slice(1);
    if(h[0]&&BODIES[h[0]]){ if(+h[1]&&+h[1]!==S.f) setFoot(+h[1]); if(h[0]!==S.b) setBody(h[0],true); }
    else if(id&&place(id)) go(id);
    switcher.label();
  });
  function start(){
    var h=read(), id=location.hash.slice(1), sw=$('seework'); if(sw) sw.onclick=function(){ go('work'); };
    setFoot(+h[1]||2); setBody((BODIES[h[0]]&&h[0])||(BODIES.aa?'aa':BODIES.p?'p':BODIES.f?'f':'d')); idle(ahead);
    // a link to #work, #approach or #contact from outside: the page opens as always and then goes there
    if(id==='work'||id==='approach'||id==='contact') (function up(){ if(window.Curtain&&!Curtain.done) setTimeout(up,150); else go(id); })();
  }
  return {start:start,sky:sky,ico:ICO,wire:wire,unwire:unwire,body:setBody,foot:setFoot,kick:kick,go:go,glide:glide,clear:clear,state:S,
    // for the tools: one still picture at second t, with the clock stopped
    step:function(t){ manual=true; if(raf){ cancelAnimationFrame(raf); raf=0; } if(body&&body.frame) body.frame(t*1000,t); if(foot) foot.frame(t*1000,t); switcher.frame(scrollY,rest.getBoundingClientRect().top); },
    foot_:function(){ return foot; }};
})();

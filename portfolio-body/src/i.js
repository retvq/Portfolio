// Body i, "One window": there is one monitor on the whole page and it never leaves. The page scrolls, the window
// stands still, and the projects pass through it.
//
// How it is built
//   .i-track   the long way down. Nothing is in it except the opening words, which scroll away as words do
//   .i-stage   one screen that stays (sticky): skies at the back, the window in the middle, one line under it
//   STOPS      what the window shows, one after the other, STEP screens apart
//
// The finger moves the picture through the window. When the page stands still the picture always comes to rest at the
// nearest stop, so there is no half finished state to stop at. Only the picture moves then, never the page.
(function(){
  var STEP=.62;                       // screens of scrolling from one stop to the next (also in i.css)
  // sky: the painting behind it. id: a project, l: its line (the name in <b>). A stop without a project has big words, h, and a small line, s
  var STOPS=[
    {sky:'white'},
    {sky:'day',id:'utilpulse',l:'<b>UtilPulse</b> can tell a person from a script that clicks.'},
    {sky:'white',id:'meetingiq',l:'<b>MeetingIQ</b> sends your tasks about two minutes after the call.'},
    {sky:'gold',id:'crm',l:'A client asked if Frappe could replace Salesforce. <b>It could.</b>'},
    {sky:'dawn',id:'utildraw',l:'Say what you need, and <b>UtilDraw</b> draws it three ways.'},
    {sky:'white',at:'near',h:'I build the scary part <em class="sc">first</em>',s:'If it holds, I say yes.'},
    {sky:'white',id:'rag',l:'My open source <b>RAG</b> reads the tables too, and shows where it looked.'},
    {sky:'dusk',id:'devhack',l:'Our college had no real hackathon, so three of us built <b>DevHack</b>.'},
    {sky:'night',id:'sih',l:'I was the substitute. We won <b>Smart India Hackathon 2024</b> anyway.',s:'My second national win, after Smart Agro Hackathon 2023.'},
    {sky:'night',at:'shut',h:'Some work needs <em class="sc">a stage</em>',s:'I spoke twice at Microsoft Season of AI and hosted three international IEEE conferences.'},
    {sky:'dawn',at:'shut',h:'Gone <em class="sc">to work</em>',s:'On-site at L&amp;T Finance, for Utilitarian Labs.'}
  ];
  var LAST=STOPS.length-1, NEAR=5, DARK=8, SHUT=9;      // where the window comes close, where the letters turn light, where it closes
  var FAR=.36;                        // the size of the window at the start
  var LIFT=.3;                        // how far above its sill it rests when it is closed (also in i.css)
  var BAND=.34;                       // the picture moves this much of a step before and after the middle between two stops
  var SKIES=['white','day','gold','dawn','dusk','night'];
  // what the bar of the window says while a project is in it
  function title(p,k){ var c=Covers.D[p.id+'-calm']; return '<span data-k="'+k+'"><b>'+c.ttl+'</b>'+(c.smp?'<small>sample data</small>':'')+'</span>'; }

  function html(){
    var dots='<s></s><s></s><s></s>';
    return '<section class="i-track" id="work" data-off="0">'+
      '<div class="i-stage">'+
        '<div class="i-skies">'+SKIES.map(function(n){ return '<div class="i-sky" data-n="'+n+'">'+Site.sky(n,0)+'</div>'; }).join('')+'</div>'+
        '<i class="i-mist i-top"></i><i class="i-mist i-end"></i>'+
        '<div class="i-room">'+
          '<div class="i-hold">'+
            '<div class="win i-win" data-lit="white"><div class="bar">'+dots+'<div class="i-names" aria-hidden="true">'+
              STOPS.map(function(p,k){ return p.id?title(p,k):''; }).join('')+'</div></div>'+
              '<div class="i-pane">'+STOPS.map(function(p,k){ return p.id?'<div class="i-pic" data-k="'+k+'" data-cover="'+p.id+'-calm"></div>':''; }).join('')+'</div></div>'+
            '<div class="i-shut" aria-hidden="true">'+dots+'<b>Back on Monday</b></div>'+
          '</div>'+
          '<div class="i-glass" aria-hidden="true"><div class="i-dots">'+dots+'</div></div>'+
          STOPS.map(function(p,k){
            var cls='i-say i-on-'+p.sky+(p.at==='near'?' i-near':p.at==='shut'?' i-low':'');
            if(p.id) return '<div class="'+cls+'" data-k="'+k+'"><button class="i-l" data-story="'+p.id+'">'+p.l+(p.s?'<span class="i-s">'+p.s+'</span>':'')+'</button></div>';
            return p.h?'<div class="'+cls+'" data-k="'+k+'"><h2 class="i-h">'+p.h+'</h2><p class="i-s">'+p.s+'</p></div>':'';
          }).join('')+
        '</div>'+
      '</div>'+
      '<div class="i-open"><h2 class="i-h">Just the one <em class="sc">window</em></h2><p class="i-s">Everything I’ve built passes through it. Tap for the story.</p></div>'+
      '<i class="i-at" id="approach" data-off="0"></i>'+
    '</section>';
  }

  function clamp(x){ return x<0?0:x>1?1:x; }
  function soft(x){ x=clamp(x); return x*x*(3-2*x); }

  function init(R){
    var quiet=Covers.quiet;
    function $(s){ return R.querySelector(s); }
    function all(s){ return [].slice.call(R.querySelectorAll(s)); }
    function at(l){ return l.map(function(e){ return {e:e,k:+e.getAttribute('data-k')}; }); }
    var track=$('.i-track'), room=$('.i-room'), hold=$('.i-hold'), win=$('.i-win'), shut=$('.i-shut'), label=$('.i-shut b'), glass=$('.i-glass'), dots=$('.i-dots'),
        top=$('.i-top'), end=$('.i-end'), painted=$('.i-skies'),
        pics=at(all('.i-pic')), names=at(all('.i-names>span')), says=at(all('.i-say')), skies={};
    all('.i-sky').forEach(function(e){ skies[e.getAttribute('data-n')]={e:e}; });

    // ---- sizes
    var W=0, H=0, sv=0, step=1, box={}, zoom=3, x1=0, y1=0;
    function size(){
      W=room.parentNode.clientWidth; H=room.parentNode.clientHeight; sv=room.clientHeight; step=sv*STEP;
      box={x:hold.offsetLeft,y:hold.offsetTop,w:hold.offsetWidth,h:hold.offsetHeight};
      // close up: the window's three dots stand under the top bar, and its glass reaches past every other edge
      var bar=W<760?60:78;
      zoom=Math.max(W/box.w*1.08,(H-bar+20)/box.h,2.2); x1=W>H?W*.02:-4; y1=bar+22-9*zoom;
      last={}; put();
    }

    // ---- where things are.  v: the stop the window is at, w: the same for the sky, which takes its time, p: the page
    var p=0, v=0, w=0, moved=0, y0=null, then=0, last={}, now=-1;
    function css(e,key,prop,val){ if(last[key]!==val){ last[key]=val; e.style[prop]=val; } }
    function fade(e,key,o){ css(e,key+'o','opacity',o.toFixed(3)); css(e,key+'v','visibility',o<.004?'hidden':'inherit'); }

    function put(){
      var u=Math.max(1,v), g=0, c=0, near=quiet?(v>=1?1:0):soft(Math.max(v,Math.min(p,1))/.94), k;
      // into the glass and out again: first the picture leaves, then the window comes closer
      if(v>NEAR-1&&v<=NEAR){ k=v-NEAR+1; u=NEAR-1+Math.min(1,k*1.9); g=soft((k-.42)/.58); }
      else if(v>NEAR&&v<NEAR+1){ k=v-NEAR; g=1-soft(k/.58); u=NEAR+Math.max(0,(k-.47)/.53); }
      else if(v>SHUT-1){ k=v-SHUT+1; u=SHUT-1+Math.min(1,k*1.9); c=soft((k-.42)/.58); }

      pics.forEach(function(s){
        var d=s.k-u, on=Math.abs(d)<.999;
        css(s.e,'p'+s.k+'v','visibility',on?'inherit':'hidden');
        if(on) css(s.e,'p'+s.k,'transform','translate3d(0,'+(d*100).toFixed(2)+'%,0)');
      });
      names.forEach(function(s){ fade(s.e,'n'+s.k,clamp(1-Math.abs(s.k-u)*2.4)); });
      says.forEach(function(s){
        var d=s.k-v, o=clamp(1.25-Math.abs(d)*3.2);
        if(s.k>=DARK-1) o=Math.min(o,clamp(2.3-Math.abs(s.k-w)*4));                       // from dusk on light and dark letters take turns: they wait for their sky
        css(s.e,'s'+s.k+'o','opacity',o.toFixed(3));
        if(o>0) css(s.e,'s'+s.k,'transform','translate3d(0,'+(quiet?0:d*34).toFixed(1)+'px,0)');
      });

      // the window: from far to its place, or towards you around the one point that stays where it is
      // (far away it is also a little lower, near the horizon)
      var s=FAR+(1-FAR)*near, t='translate3d(0,'+((1-near)*sv*.11-c*box.h*LIFT).toFixed(1)+'px,0) scale('+s.toFixed(4)+')';
      if(g>0){
        s=Math.pow(zoom,g);
        var fx=(x1-box.x*zoom)/(1-zoom), fy=(y1-box.y*zoom)/(1-zoom), dx=fx+(box.x-fx)*s-box.x+box.w*(s-1)/2, dy=fy+(box.y-fy)*s-box.y+box.h*(s-1)/2;
        t='translate3d('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px,0) scale('+s.toFixed(4)+')';
        css(dots,'dots','transform','translate3d('+(fx+(box.x-fx)*s).toFixed(1)+'px,'+(fy+(box.y-fy)*s).toFixed(1)+'px,0) scale('+s.toFixed(4)+')');      // the same three dots, sharp
      }
      css(hold,'hold','transform',t);
      css(hold,'holdv','visibility',g>.995?'hidden':'visible');
      fade(glass,'glass',soft((g-.8)/.2));

      // closing: the frame comes down and takes the window with it
      var full=34/box.h, h=1-c*(1-full);
      css(win,'win','transform',c?'scaleY('+h.toFixed(4)+')':'none');
      css(win,'wino','opacity',clamp((h*box.h-40)/26).toFixed(3));
      css(win,'winv','visibility',c>.995?'hidden':'inherit');
      css(shut,'shut','transform','translate3d(0,'+(box.h*(1-h)).toFixed(1)+'px,0)');
      css(shut,'shutv','visibility',c>0?'inherit':'hidden');
      fade(label,'label',soft((v-LAST+.6)/.5));

      // the sky: the one that is there, and the one that comes in over it
      var a=Math.min(LAST,Math.floor(w)), b=Math.min(LAST,a+1), f=soft(w-a), A=STOPS[a].sky, B=STOPS[b].sky, C=STOPS[Math.min(LAST,b+1)].sky, Z=STOPS[Math.max(0,a-1)].sky;
      Object.keys(skies).forEach(function(n){
        var on=n===A||n===B, o=n===A?1:n===B?f:0;
        css(skies[n].e,'k'+n+'d','display',on||n===C||n===Z?'block':'none');             // the neighbours load, the others rest
        css(skies[n].e,'k'+n+'z','zIndex',n===A?'0':on?'1':'-1');
        css(skies[n].e,'k'+n+'v','visibility',on&&g<.995?'visible':'hidden');
        css(skies[n].e,'k'+n+'o','opacity',o.toFixed(3));
      });
      css(painted,'par','transform','translate3d(0,'+(quiet?0:-w*1.1).toFixed(2)+'%,0)');
      css(top,'top','transform','translate3d(0,'+(-Math.min(p*step,H)).toFixed(0)+'px,0)');
      css(end,'end','opacity',soft(w-LAST+1).toFixed(3));

      // what can be pressed
      var n=Math.round(v); if(n!==now){
        now=n;
        says.forEach(function(s){ s.e.classList.toggle('i-now',s.k===n); });
        win.setAttribute('data-lit',STOPS[n].sky);
        hold.classList.toggle('i-tap',!!STOPS[n].id);
      }
    }

    // ---- the clock
    function frame(n){
      n=n||performance.now();
      var r=track.getBoundingClientRect(), dt=Math.min(64,n-then||16); then=n;
      if(r.bottom<-H||r.top>H*1.5) return false;
      p=Math.max(0,Math.min(LAST,-r.top/step));
      if(r.top!==y0){ y0=r.top; moved=n; }
      var still=n-moved>170, i=Math.min(LAST-1,Math.floor(p)), k=p-i, to=still||quiet?Math.round(p):i+soft((k-.5+BAND)/(2*BAND));
      if(quiet){ v=w=to; put(); return false; }
      v+=(to-v)*(1-Math.exp(-dt/(still?120:60)));
      w+=(v-w)*(1-Math.exp(-dt/250));
      if(Math.abs(to-v)<.001) v=to;
      if(Math.abs(v-w)<.002) w=v;
      put();
      return !still||v!==to||w!==v;
    }

    // with the Tab key a line that gets the focus is brought to its stop
    // (only then: a story that closes gives the focus back as well, and the page has to stay where it is)
    var tab=-1e9;
    function key(e){ tab=e.key==='Tab'?performance.now():-1e9; }
    document.addEventListener('keydown',key,true);
    function focus(e){
      var s=e.target.closest&&e.target.closest('.i-say'); if(!s||performance.now()-tab>150) return;
      var k=+s.getAttribute('data-k'); if(k===now) return;
      window.scrollTo(0,Math.round(track.getBoundingClientRect().top+scrollY+k*step));
    }
    R.addEventListener('focusin',focus);
    // a tap on the window is a tap on the line under it
    hold.addEventListener('click',function(){ var b=R.querySelector('.i-now .i-l'); if(b) b.click(); });
    size();
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ Site.kick(); });
    return {frame:frame,size:size,
      mark:function(){ var t=track.getBoundingClientRect().top; return t<=0&&-t/step<=LAST?{p:-t/step}:null; },
      back:function(m){ window.scrollTo(0,Math.round(track.getBoundingClientRect().top+scrollY+m.p*step)); },
      kill:function(){ R.removeEventListener('focusin',focus); document.removeEventListener('keydown',key,true); }};
  }

  BODIES.i={n:'One window',d:'It stands still. The work passes through it.',html:html,init:init};
})();

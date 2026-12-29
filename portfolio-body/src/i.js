// Body i, "One window": there is one monitor on the whole page. The page scrolls, the window stands still, and the
// projects pass through it.
//
// How it is built
//   .i-track   the long way down, with nothing in it
//   .i-stage   one screen that stays (sticky): skies at the back, the window in the middle, one line under it
//   STOPS      what the window shows, one after the other, STEP screens apart
//
// The finger moves the picture through the window. When the page stands still the picture always comes to rest at a
// stop, so there is no half finished state to stop at. Only the picture moves then, never the page.
(function(){
  var STEP=Covers.quiet?.9:.66;       // screens of scrolling from one stop to the next. Without motion: as far as the space bar goes, so each press brings one
  // id: a project, l: its line (the name in <b>). A stop without a project has big words, h, and a small line, s.
  // light: light letters, for the night
  var STOPS=[
    {at:'far',h:'Just the one <em class="sc">window</em>',s:'My work passes through it as you scroll.'},
    {id:'utildraw',l:'Say what you need, and <b>UtilDraw</b> draws it three ways.'},
    {id:'meetingiq',l:'<b>MeetingIQ</b> sends your tasks about two minutes after the call.'},
    {id:'crm',l:'Could Frappe replace Salesforce? The <b>CRM</b> I built says yes.'},
    {id:'utilpulse',l:'<b>UtilPulse</b> shows how a workday really went, breaks included.'},
    {at:'in',h:'I build the scary part <em class="sc">first</em>',s:'If it holds, I say yes.'},
    {id:'rag',l:'The answer is in there somewhere. My open source <b>RAG</b> points to it.'},
    {id:'devhack',l:'Our college had no real hackathon, so three of us built <b>DevHack</b>.'},
    {id:'sih',light:1,l:'I came in for a sick teammate. We&nbsp;won <b>Smart India Hackathon</b>.',s:'My other national win: Smart Agro, 2023.'},
    {at:'mid',light:1,h:'Some work needs <em class="sc">a stage</em>',s:'I spoke twice at Microsoft Season of AI and hosted three international IEEE conferences.'},
    {at:'low',h:'Not this one <em class="sc">yet</em>',s:'I’m helping to build it on-site at L&amp;T Finance, for Utilitarian Labs.'}
  ];
  // The skies: the painting and the stops it stands behind. The same clouds come back in another light: day turns into dusk and night
  // into morning without anything else changing (i.css puts them on one height). The first two are mirrored and so another place
  var SKIES=[['white',0],['day',1],['white',2],['gold',3],['dawn',4,5],['day',6],['dusk',7],['night',8,9],['b-dawn',10]];
  var SET='-calm-b';                  // which of the two sets of quiet pictures (covers-calm.js)
  var LAST=STOPS.length-1, NEAR=5, DARK=8, STAGE=9;     // where the window comes close, where the letters turn light, where the lights go down
  var FAR=.36;                        // the size of the window at the start
  var LIFT=.3;                        // how far above its sill it rests when it is closed (also in i.css)
  var SHUT=50;                        // how tall it is then: its bar and a slit of the pane
  var START=.24;                      // so much of a step, and the next picture comes
  var BAND=.2;                        // on a long way: a picture moves this much of a step before and after the middle between two stops
  var DRIFT=4;                        // the sky goes with the page, but slowly: per cent of its height in a step

  function html(){
    var dots='<s></s><s></s><s></s>';
    // the name of a project is in the line under the window, so the bar only says when the data in it is made up
    function sample(p,k){ return p.id&&Covers.D[p.id+SET].smp?'<small data-k="'+k+'">sample data</small>':''; }
    return '<section class="i-track" id="work" data-off="0" style="--step:'+STEP*100+';--steps:'+LAST+'">'+
      '<div class="i-stage">'+
        '<div class="i-skies">'+SKIES.map(function(s,k){ return '<div class="i-sky'+(k<2?' i-turn':'')+'" data-n="'+s[0]+'">'+Site.sky(s[0],0)+'</div>'; }).join('')+'</div>'+
        '<i class="i-mist i-top"></i><i class="i-mist i-end"></i>'+
        '<div class="i-room">'+
          '<div class="i-hold i-box">'+
            '<div class="win i-win"><div class="bar">'+dots+'<div class="i-note">'+STOPS.map(sample).join('')+'</div></div>'+
              '<div class="i-pane">'+STOPS.map(function(p,k){ return p.id?'<div class="i-pic" data-k="'+k+'" data-cover="'+p.id+SET+'"></div>':''; }).join('')+'</div></div>'+
          '</div>'+
          '<div class="i-big i-box" aria-hidden="true"><i></i><i></i><i><u></u></i><i></i><i>'+dots+'<b>Loan documents</b></i></div>'+
          STOPS.map(function(p,k){
            var small=p.s?'<span class="i-s">'+p.s+'</span>':'';
            return '<div class="i-say'+(p.at?' i-'+p.at:'')+(p.light?' i-light':'')+'" data-k="'+k+'">'+
              (p.id?'<button class="i-l" data-story="'+p.id+'">'+p.l+small+'</button>':'<h2 class="i-h">'+p.h+'</h2><p class="i-s">'+p.s+'</p>')+'</div>';
          }).join('')+
        '</div>'+
      '</div>'+
      '<i class="i-at" id="approach" data-off="0"></i>'+
    '</section>';
  }

  function clamp(x){ return x<0?0:x>1?1:x; }
  function soft(x){ x=clamp(x); return x*x*(3-2*x); }
  function mix(a,b,x){ return a+(b-a)*x; }

  function init(R){
    var quiet=Covers.quiet;
    function $(s){ return R.querySelector(s); }
    function all(s){ return [].slice.call(R.querySelectorAll(s)); }
    function at(l){ return l.map(function(e){ return {e:e,k:+e.getAttribute('data-k')}; }); }
    var track=$('.i-track'), room=$('.i-room'), hold=$('.i-hold'), win=$('.i-win'), big=$('.i-big'), part=big.children, blind=$('.i-big u'), label=$('.i-big b'),
        top=$('.i-top'), end=$('.i-end'),
        pics=at(all('.i-pic')), notes=at(all('.i-note>small')), says=at(all('.i-say')),
        skies=all('.i-sky').map(function(e,k){ var s=SKIES[k]; return {e:e,n:s[0],a:s[1],b:s[2]||s[1]}; });

    // ---- sizes
    var sv=0, step=1, box={}, close={}, deep=0;
    function size(){
      var W=room.clientWidth, bar=W<760?60:78;
      sv=room.clientHeight; step=sv*STEP;
      box={y:hold.offsetTop,w:hold.offsetWidth,h:hold.offsetHeight}; deep=blind.offsetHeight;
      // close up it is as large as it can be with some sky left on every side. On an upright screen it also grows taller
      var up=W<room.clientHeight, z=up?(W-2*Math.max(14,W*.036))/box.w:Math.min(1.42,(sv-bar)*.85/box.h,(W-160)/box.w);
      close={z:z,h:up?sv*.6:box.h*z,y:bar+(sv-bar)/2};
      last={}; put();
    }

    // ---- where things are.  p: the page, in stops (page: the same, but it may be before the first or after the last one).
    // v: the stop the window is at, w: the same for the sky, which takes its time
    var p=0, page=0, v=0, w=0, moved=0, y0=null, then=0, last={}, now=-1;
    // home: the stop where the window last came to rest, from: where the page stood then
    var home=0, from=0;
    function css(e,key,prop,val){ if(last[key]!==val){ last[key]=val; e.style[prop]=val; } }
    function fade(e,key,o){ css(e,key+'o','opacity',o.toFixed(3)); css(e,key+'v','visibility',o<.004?'hidden':'inherit'); }

    var misty=true;
    function mist(on){ if(on!==misty) Site.clear(!(misty=on)); }

    function put(){
      var u=Math.max(1,v), g=0, c=0, lit=1, near=quiet?(v>=1?1:0):soft(v/.94), k;
      // the picture leaves, then the empty window comes closer. And back again
      if(v>NEAR-1&&v<=NEAR){ k=v-NEAR+1; u=NEAR-1+Math.min(1,k*2); g=soft((k-.46)/.54); }
      else if(v>NEAR&&v<NEAR+1){ k=v-NEAR; g=1-soft(k/.54); u=NEAR+Math.max(0,k*2-1); }
      // the lights go down, and when they come back the window is empty and closes
      else if(v>STAGE-1&&v<=STAGE){ u=STAGE-1; lit=1-soft((v-u)/.7); }
      else if(v>STAGE){ k=v-STAGE; u=STAGE; lit=soft((k-.34)/.16); c=soft((k-.48)/.44); }

      pics.forEach(function(s){
        var d=s.k-u, on=Math.abs(d)<.996;
        css(s.e,'p'+s.k+'v','visibility',on?'inherit':'hidden');
        if(on) css(s.e,'p'+s.k,'transform','translate3d(0,'+(d*100).toFixed(2)+'%,0)');
      });
      notes.forEach(function(s){ fade(s.e,'n'+s.k,clamp(1-Math.abs(s.k-u)*2.4)); });
      says.forEach(function(s){
        var d=s.k-v, o=clamp(1.25-Math.abs(d)*3.2);
        if(s.k>=DARK-1) o=Math.min(o,clamp(2.3-Math.abs(s.k-w)*4));                       // from dusk on light and dark letters take turns: they wait for their sky
        css(s.e,'s'+s.k+'o','opacity',o.toFixed(3));
        if(!s.k) css(s.e,'s0d','display',o?'':'none');                                 // the greeting is gone once you are in. The other words stay for those who listen to the page
        if(o>0) css(s.e,'s'+s.k,'transform','translate3d(0,'+(quiet?0:d*34).toFixed(1)+'px,0)');
      });

      // the window: from far (and there a little lower, near the horizon) to its place
      var blank=g>0||v>STAGE;
      css(hold,'hold','transform','translate3d(0,'+((1-near)*sv*.11).toFixed(1)+'px,0) scale('+mix(FAR,1,near).toFixed(4)+')');
      css(hold,'holdv','visibility',blank||lit<.004?'hidden':'visible');
      css(hold,'holdo','opacity',lit.toFixed(3));

      // the same window with nothing in it. It is made of parts (shade, shade when it is closed, pane, lower edge, bar), so that it
      // can grow taller, or close down to a slit, without its corners being pulled
      css(big,'bigv','visibility',blank&&lit>.004?'visible':'hidden');
      if(blank){
        var z=mix(1,close.z,g), h=mix(mix(box.h,close.h,g)/z,SHUT,c), more=(h-box.h)/2, y=g*(close.y-box.y-box.h/2)+c*((box.h-SHUT)/2-box.h*LIFT);
        css(big,'big','transform','translate3d(0,'+y.toFixed(1)+'px,0) scale('+z.toFixed(4)+')');
        css(big,'bigo','opacity',lit.toFixed(3));
        css(part[0],'b0','transform','scaleY('+(h/box.h).toFixed(4)+')');
        css(part[0],'b0o','opacity',(1-c).toFixed(3));
        css(part[1],'b1','transform','translate3d(0,'+(-more).toFixed(1)+'px,0)');
        css(part[1],'b1o','opacity',c.toFixed(3));
        css(part[2],'b2','transform','translate3d(0,'+(-more).toFixed(1)+'px,0)');                // the pane is drawn up behind the bar like a blind
        css(blind,'blind','transform','translate3d(0,'+(h-35-deep).toFixed(1)+'px,0)');
        css(part[3],'b3','transform','translate3d(0,'+more.toFixed(1)+'px,0)');
        css(part[4],'b4','transform','translate3d(0,'+(-more).toFixed(1)+'px,0)');
        fade(label,'label',soft((v-LAST+.45)/.4));
      }

      // the sky: the one that is there, and the one that comes in over it. At the stage it is darker as well
      var a=Math.min(LAST,Math.floor(w)), next=soft(w-a), dim=1-.42*soft(1-Math.abs(w-STAGE)*1.4);
      skies.forEach(function(s,k){
        var here=a>=s.a&&a<=s.b, comes=!here&&a+1===s.a, d=quiet?0:Math.max(-1.6,Math.min(1.6,p-(s.a+s.b)/2));
        css(s.e,'k'+k+'d','display',a+2>=s.a&&a-1<=s.b?'block':'none');                    // the neighbours load, the others rest
        css(s.e,'k'+k+'v','visibility',here||comes&&next>0?'visible':'hidden');
        css(s.e,'k'+k+'o','opacity',(here?s.a===DARK?dim:1:comes?next:0).toFixed(3));
        if(here||comes) css(s.e,'k'+k,'transform','translate3d(0,'+(-d*DRIFT).toFixed(2)+'%,0)');
      });
      css(top,'top','opacity',Math.max(1-soft(w),clamp(1-p*7)).toFixed(3));
      // a quick page leaves before the last sky is there. The mist is there in time all the same, or the sky would end in a hard edge
      css(end,'end','opacity',Math.max(soft(w-LAST+1),clamp((page-LAST+.1)/.3)).toFixed(3));

      // the header's pale mist behind the bar belongs to the page above and below. Over a deep blue or the night it looks like fog
      mist(w<.5||w>LAST-.5);

      // what can be pressed
      var n=Math.round(v); if(n!==now){
        now=n;
        says.forEach(function(s){ s.e.classList.toggle('i-now',s.k===n); });
        win.setAttribute('data-lit',skies.filter(function(s){ return n>=s.a&&n<=s.b; })[0].n.replace('b-',''));
        hold.classList.toggle('i-tap',n===0||!!STOPS[n].id);
      }
    }

    // ---- where the window wants to be
    // The page seen from the stop that shows. When the window has come to rest the page may stand a little before or behind that
    // stop. Going on uses that up, turning round begins the next step at once. So a picture that has begun to come never falls back
    function seen(){
      if((home-from)*(p-from)>0) from=(home-from)*(home-p)>0?p:home;
      return p+(home-from)*clamp(1-Math.abs(p-from));
    }
    function rest(){
      var q=seen(), d=q-home, a=Math.abs(d);
      return quiet?Math.floor(p+.35):a<START?home:a<1.5?home+(d<0?-1:1):Math.round(q);
    }
    function follow(){
      var q=seen(), d=q-home, a=Math.abs(d), i=Math.min(LAST-1,Math.floor(q));
      return a<=1?home+(d<0?-1:1)*soft((a-.04)/.72):i+soft((q-i-.5+BAND)/(2*BAND));
    }

    // ---- the clock
    function frame(n){
      n=n||performance.now();
      var r=track.getBoundingClientRect(), dt=Math.min(64,n-then||16), to; then=n;
      if(r.bottom<-sv||r.top>sv*1.5){ mist(true); return false; }
      var old=p; page=-r.top/step; p=Math.max(0,Math.min(LAST,page));
      if(y0===null||Math.abs(p-old)>1.5){ home=v=w=Math.round(p); from=p; }                       // the beginning, or a jump that no finger makes: be there at once
      if(r.top!==y0){ y0=r.top; moved=n; }
      if(quiet){ home=v=w=rest(); from=p; put(); return false; }
      if(n-moved>170){ to=rest(); if(to!==home){ home=to; from=p; } } else to=follow();
      v+=(to-v)*(1-Math.exp(-dt/(n-moved>170?120:60)));
      w+=(v-w)*(1-Math.exp(-dt/250));
      if(Math.abs(to-v)<.004) v=to;                                                              // less than a pixel or two: arrived, or the edge of a dark picture stays in sight as a line
      if(Math.abs(v-w)<.002) w=v;
      put();
      return n-moved<=170||v!==to||w!==v;
    }
    function place(k){ return Math.round(track.getBoundingClientRect().top+scrollY+k*step); }

    // with the Tab key a line that gets the focus is brought to its stop
    // (only then: a story that closes gives the focus back as well, and the page has to stay where it is)
    var tab=-1e9;
    function key(e){ tab=e.key==='Tab'?performance.now():-1e9; }
    document.addEventListener('keydown',key,true);
    function focus(e){
      var l=e.target.closest&&e.target.closest('.i-say'); if(!l||performance.now()-tab>150) return;
      var k=+l.getAttribute('data-k'); if(k!==now) window.scrollTo(0,place(k));
    }
    R.addEventListener('focusin',focus);
    // a tap on the window is a tap on the line under it. While it is far away it comes closer
    hold.addEventListener('click',function(){
      if(now===0){ Site.glide(place(1),900); return; }
      var b=R.querySelector('.i-now .i-l'); if(b) b.click();
    });
    size();
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ Site.kick(); });
    return {frame:frame,size:size,
      mark:function(){ var t=-track.getBoundingClientRect().top/step; return t>=0&&t<=LAST?{p:t,k:rest()}:null; },
      back:function(m){ home=m.k; p=from=m.p; window.scrollTo(0,place(m.p)); },
      kill:function(){ mist(true); R.removeEventListener('focusin',focus); document.removeEventListener('keydown',key,true); }};
  }

  BODIES.i={n:'One window',d:'It stands still. The work passes through it.',html:html,init:init};
})();

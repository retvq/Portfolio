// Body m, "The tall sky".
// The whole body is one sky. It is clear and blue at the top, and the further down you go the later it gets: pale, gold, dusk, night.
// A few windows hang in it, some near and large, some far and small, each with one line of text that has the project's name in it.
// The line and its window are one button. It opens the story. One project has no window, only its line.
//
// Four things in this sky are painted: a cloud where it begins, a bank of clouds in the last light (m-dusk) and one in the morning, over the ground (m-dawn). m-stars is the night between the two.
// m-brush is one tile of strokes, light ones and dark ones, so that they show on the gold and on the night alike. m-dust only keeps the colours from showing bands.
//
// Nothing in this sky moves by the clock. The first cloud, the windows and the small plane move only while you scroll:
// near things a little quicker than the page, far things a little slower.
(function(){
  var V=window.innerHeight, runs=[], T=1000;

  // How tall each part is, in screens
  // From the top of one thing to the end of the next it is nearly a screen or more, so two of them never stand on one screen together
  var TALL={open:1.18,meetingiq:.9,utilpulse:.8,crm:1,approach:.94,utildraw:.8,sih:.93,devhack:.98,rag:.84,stage:.68,ground:1.02};
  var FROM={}, ALL=0;
  Object.keys(TALL).forEach(function(k){ FROM[k]=ALL; ALL+=TALL[k]; });

  // The light: in which part, how many screens below its top, which colour. A part that grows takes its light along.
  // The sky starts and ends in the colour of the page. White letters need the deep blue and the dusk, navy letters the pale and the gold
  var LIGHT=[
    ['open',0,'#EAF1F8'],['open',.07,'#DDEAF6'],['open',.2,'#5EA3D7'],['open',.36,'#1F74B9'],['open',.62,'#0F5CA3'],
    ['meetingiq',.35,'#1160A6'],['meetingiq',.7,'#1D72B8'],
    ['utilpulse',0,'#5FA6DA'],['utilpulse',.3,'#A4CFEC'],
    ['crm',.15,'#D3E7F4'],['crm',.68,'#EFF0E8'],
    ['approach',.12,'#FAE9BE'],['approach',.42,'#F3CE86'],['approach',.86,'#F8DBAA'],
    ['utildraw',.2,'#F5CDB9'],['utildraw',.5,'#E2AEC0'],
    ['sih',0,'#AC85BA'],['sih',.2,'#7462AD'],['sih',.5,'#554E9D'],
    ['devhack',.25,'#46459A'],['devhack',.9,'#2A3680'],['rag',.5,'#17255F'],['stage',.3,'#0F1B4B'],
    // the morning stands over the ground
    ['ground',.05,'#122559'],['ground',.35,'#1D437F'],['ground',.62,'#2A60A3'],['ground',.82,'#6CA3D6'],['ground',.95,'#DCE9F5'],['ground',1.02,'#EAF1F8']
  ].map(function(l){ return [FROM[l[0]]+l[1],l[2]]; });

  function rgb(h){ return [1,3,5].map(function(i){ return Math.pow(parseInt(h.substr(i,2),16)/255,2.2); }); }
  function hex(c){ return '#'+c.map(function(v){ return ('0'+Math.round(255*Math.pow(v,1/2.2)).toString(16)).slice(-2); }).join(''); }
  // the colour at t, on straight lines between the stops ...
  function at(t){
    var i=1; while(i<LIGHT.length-1&&LIGHT[i][0]<t) i++;
    var a=LIGHT[i-1], b=LIGHT[i], k=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0]))), p=rgb(a[1]), q=rgb(b[1]);
    return p.map(function(v,j){ return v+(q[j]-v)*k; });
  }
  // ... and with every corner rounded off, because the eye sees a corner in a gradient as a seam
  function soft(t){
    var o=[0,0,0], n=0, i, w;
    for(i=-6;i<=6;i++){ w=Math.exp(-i*i/9); n+=w; at(t+i*.022).forEach(function(v,j){ o[j]+=v*w; }); }
    return o.map(function(v){ return v/n; });
  }
  function sky(){
    var n=130, i, s=[];
    for(i=0;i<=n;i++) s.push(hex(soft(ALL*i/n)));
    return 'linear-gradient('+s.join(',')+')';
  }
  // From where to where the sky is no longer the pale of the page, in screens from the top. The header's mist has no place there
  function blue(){
    var a=0, b=ALL;
    function pale(t){ var c=soft(t); return .3*c[0]+.6*c[1]+.1*c[2]>.6; }
    while(a<b&&pale(a)) a+=.02;
    while(b>a&&pale(b)) b-=.02;
    return [a,b];
  }
  function part(id,cls,inside,attr){ return '<section class="m-s m-'+cls+'" style="--k:'+TALL[id]+'"'+(attr||'')+'>'+inside+'</section>'; }
  // z: how far it moves on its own while it crosses the screen, in pixels. Minus is near, plus is far
  function hang(id,z,say){
    return '<button class="m-go" data-story="'+id+'" data-y="'+z+'" aria-haspopup="dialog"><span class="m-win" data-cover="'+id+'-calm" aria-hidden="true"></span><span class="m-say">'+say+'</span></button>';
  }

  // the plane's trail: bumpy at first, then calm and a little up. Across and down in per cent of its box
  function rise(t){ t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); }
  function bump(x){ return 61-28*rise((x-34)/66)+rise(1-Math.abs(x-22)/19)*(17*Math.sin(x*.46+1.6)+2.5*Math.sin(x*.95)); }
  function trail(){
    var d='M', x; for(x=0;x<=100;x+=.25) d+=(x?'L':'')+x+' '+bump(x).toFixed(2);
    return '<div class="m-trail" aria-hidden="true"><div class="m-cut"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="'+d+'"/></svg></div>'+
      '<i class="m-plane"><svg viewBox="0 0 32 20"><path d="M2 8.600c4-.9 9-1.100 12-1.100L7.600 1h2.700l9.300 6.500h6.600c2.600 0 4.300 1 4.300 2.200s-1.700 2.100-4.300 2.100h-7l-7.600 6.700H9l4.700-6.700c-3 0-6-.2-8.300-.5L3.200 14H1.500l1.100-3.900z"/></svg></i></div>';
  }

  // ---------- what moves while you scroll. Browsers that know scroll timelines do it by themselves, for the others frame() turns the page
  function run(e,keys,from){
    if(!e.animate) return;
    var o={duration:T,fill:'both',easing:'linear'};
    if(window.ViewTimeline){ o={fill:'both',easing:'linear',timeline:new ViewTimeline({subject:from||e,axis:'block'})}; runs.push({a:e.animate(keys,o)}); return; }
    var a=e.animate(keys,o); a.pause(); runs.push({a:a,e:from||e});
  }
  function start(root){
    [].forEach.call(root.querySelectorAll('[data-y]'),function(e){ var z=+e.getAttribute('data-y'); run(e,[{transform:'translate3d(0,'+-z+'px,0)'},{transform:'translate3d(0,'+z+'px,0)'}],e.parentNode); });
    [].forEach.call(root.querySelectorAll('[data-x]'),function(e){ var z=+e.getAttribute('data-x'); run(e,[{transform:'translate3d('+-z+'%,0,0)'},{transform:'translate3d('+z+'%,0,0)'}]); });
    // the trail comes out from behind an edge that travels with the plane
    var box=root.querySelector('.m-trail'), cut=box.querySelector('.m-cut'), pl=box.querySelector('.m-plane'), A=.14, B=.86, way=[], nose=[], slope=box.offsetHeight/box.offsetWidth, i;
    function k(p){ return A+(B-A)*p; }
    function held(l){ return [{offset:0,transform:l[0].transform}].concat(l,{offset:1,transform:l[l.length-1].transform}); }      // still before it starts and after it has arrived
    for(i=0;i<=100;i++){
      way.push({offset:k(i/100),transform:'translate3d('+i+'%,'+bump(i).toFixed(2)+'%,0)'});
      // its nose follows the way, less steep than the way itself
      nose.push({offset:k(i/100),transform:'rotate('+(28*Math.atan((bump(i+.5)-bump(i-.5))*slope)).toFixed(1)+'deg)'});
    }
    function shift(a,b){ return held([{offset:A,transform:'translate3d('+a+'%,0,0)'},{offset:B,transform:'translate3d('+b+'%,0,0)'}]); }
    run(cut,shift(-100,0),box); run(cut.firstChild,shift(100,0),box); run(pl,held(way),box); run(pl.firstChild,held(nose),box);
  }

  BODIES.m={n:'The tall sky',d:'One sky from high blue down to night, with a few small windows in it.',
    html:function(){
      return '<div class="m-sky" aria-hidden="true" style="background:url(sc/m-dust.webp),url(sc/m-brush.webp) 0 0/var(--brush),'+sky()+'"></div>'+
        part('open','open m-dark','<img class="m-cl" src="sc/m-cloud.webp" width="880" height="916" alt="" loading="lazy" decoding="async" data-x="5"><h2 class="m-big">From up here<br>it all looks <em class="sc">easy</em></h2><p class="m-small">Open a window for the bumpy version.</p>',' id="work"')+
        part('meetingiq','near m-dark',hang('meetingiq',-26,'<b>MeetingIQ</b> turns a call into your task list.'))+
        part('utilpulse','far m-pulse',hang('utilpulse',26,'<b>UtilPulse</b> counted the workday wrong at first. Now about 100 people use it daily.'))+
        part('crm','near m-crm',hang('crm',-26,'A real estate client asked if Frappe could replace Salesforce. <b>This CRM</b> was my answer.'))+
        part('approach','app','<h2 class="m-big">The bumpy part <em class="sc">first</em></h2><p class="m-small">Before I promise anything, I test the one thing that could bring it down.</p>'+trail(),' id="approach"')+
        part('utildraw','mid m-ud',hang('utildraw',14,'Talk <b>UtilDraw</b> through a process and a flowchart comes out.'))+
        part('sih','near m-dark',hang('sih',-26,'Two national hackathon wins:<br><b>Smart India</b> in&nbsp;2024 and Smart&nbsp;Agro&nbsp;in&nbsp;2023.'))+
        part('devhack','far m-dev m-dark',hang('devhack',20,'One sponsor’s yes got us the next. Our hackathon, <b>DevHack</b>, collected 60+&nbsp;of&nbsp;them.'))+
        part('rag','rag m-dark','<button class="m-go m-say" data-story="rag" aria-haspopup="dialog"><span>Ask <b>Multi-modal RAG</b> about a PDF and it shows you where it looked.</span></button>')+
        part('stage','stage m-dark','<p class="m-say">I can also do this out loud.</p><p class="m-small">At Microsoft Season of AI, twice, and as the host of three international IEEE conferences.</p>')+
        part('ground','ground m-dark','<h2 class="m-big">Meanwhile,<br><em class="sc">on the ground</em></h2><p class="m-small">My desk is at L&amp;T&nbsp;Finance, for Utilitarian Labs. We’re building AI that helps check loan documents.</p>');
    },
    init:function(root){
      var work=root.querySelector('#work'), appr=root.querySelector('#approach'), quiet=Covers.quiet, deep=blue(), clear=false;
      function box(e){ return e.getBoundingClientRect(); }
      // "See the work" stops at the very top, where the sky opens. "Approach" stops where the headline and what belongs to it stand in the middle of the screen, clear of the top bar
      function size(){
        V=window.innerHeight; var bar=window.innerWidth<760?84:104, top=box(appr.querySelector('h2')).top, h=box(appr.querySelector('.m-trail')).bottom-top;
        work.setAttribute('data-off',0); appr.setAttribute('data-off',Math.round(Math.max(bar,(V-h)*.46)-(top-box(appr).top)));
      }
      function frame(){
        // the header's pale mist is away for as long as there is blue, gold or night behind the bar (its lower edge is about 100px down)
        var top=box(root).top, one=root.offsetHeight/ALL, on=(100-top)/one>deep[0]&&(30-top)/one<deep[1];
        if(on!==clear) Site.clear(clear=on);
        // only for browsers without scroll timelines
        runs.forEach(function(r){
          if(!r.e) return; var b=box(r.e); if(b.bottom<-80||b.top>V+80) return;
          r.a.currentTime=T*Math.max(0,Math.min(1,(V-b.top)/(V+b.height)));
        });
        return false;
      }
      runs=[]; if(!quiet) start(root); size();
      return {size:size,frame:frame,kill:function(){ Site.clear(false); runs.forEach(function(r){ r.a.cancel(); }); runs=[]; }};
    }};
})();

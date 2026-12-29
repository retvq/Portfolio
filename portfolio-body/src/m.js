// Body m, "The tall sky".
// The whole body is one sky. It is clear and blue at the top, and the further down you go the later it gets: pale, gold, dusk, night.
// A few windows hang in it, some near and large, some far and small, each with one line of text that has the project's name in it.
// The line and its window are one button. It opens the story.
//
// Nothing in this sky moves by the clock. The cloud, the windows and the small plane move only while you scroll:
// near things a little quicker than the page, far things a little slower.
(function(){
  var V=window.innerHeight, runs=[], T=1000;

  // How tall each part is, in screens
  var TALL={open:1.15,meetingiq:.95,utilpulse:.88,crm:.95,approach:1.1,utildraw:.8,sih:.92,devhack:.86,rag:.74,stage:.54,ground:.84};
  var FROM={}, ALL=0;
  Object.keys(TALL).forEach(function(k){ FROM[k]=ALL; ALL+=TALL[k]; });

  // The light: in which part, how many screens below its top, which colour. A part that grows takes its light along.
  // The sky starts and ends in the colour of the page. White letters need the deep blue and the dusk, navy letters the pale and the gold
  var LIGHT=[
    ['open',0,'#EAF1F8'],['open',.1,'#DDEAF6'],['open',.32,'#6BABDB'],['open',.52,'#1F74B9'],['open',.8,'#0F5CA3'],
    ['meetingiq',.35,'#1160A6'],['meetingiq',.76,'#1D72B8'],
    ['utilpulse',.05,'#5FA6DA'],['utilpulse',.38,'#A4CFEC'],
    ['crm',.15,'#D3E7F4'],['crm',.68,'#EFF0E8'],
    ['approach',.2,'#FAEBC4'],['approach',.6,'#F6D793'],['approach',1,'#F8DBAA'],
    ['utildraw',.2,'#F5CDB9'],['utildraw',.5,'#E2AEC0'],
    ['sih',0,'#AC85BA'],['sih',.2,'#7462AD'],['sih',.5,'#554E9D'],
    ['devhack',.2,'#3C4188'],['rag',.1,'#253373'],['rag',.55,'#17255F'],['stage',.25,'#0F1B4B'],
    // the last light stands over the ground
    ['ground',.05,'#122559'],['ground',.35,'#1D437F'],['ground',.6,'#2A60A3'],['ground',.7,'#8DBCE2'],['ground',.77,'#D3E4F3'],['ground',.84,'#EAF1F8']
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
  // three stars, in the darkest part: across in per cent, in which part, how many screens below its top
  var STARS=[[17,'rag',.14],[46,'rag',.54],[86,'stage',.42]];
  function stars(){
    return STARS.map(function(s){ return 'radial-gradient(circle,#FFFDF2 1.4px,rgba(255,246,214,.3) 2.3px,rgba(255,246,214,.09) 5.5px,rgba(255,246,214,0) 11px) '+s[0]+'% '+(100*(FROM[s[1]]+s[2])/ALL).toFixed(2)+'%/24px 24px no-repeat'; }).join(',');
  }

  function part(id,cls,inside,attr){ return '<section class="m-s m-'+cls+'" style="--k:'+TALL[id]+'"'+(attr||'')+'>'+inside+'</section>'; }
  // z: how far it moves on its own while it crosses the screen, in pixels. Minus is near, plus is far
  function hang(id,z,say){
    return '<button class="m-go" data-story="'+id+'" data-y="'+z+'" aria-haspopup="dialog"><span class="m-win" data-cover="'+id+'-calm" aria-hidden="true"></span><span class="m-say">'+say+'</span></button>';
  }

  // the plane's trail: bumpy at first, then calm. Across and down in per cent of its box
  function bump(x){ var a=Math.max(0,1-Math.abs(x-22)/19); a=a*a*(3-2*a); return 26+x*.4+a*(17*Math.sin(x*.52+.8)+4*Math.sin(x*1.2)); }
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
      return '<div class="m-sky" aria-hidden="true" style="background:'+stars()+',url(sc/m-dust.webp),url(sc/m-brush.webp) 0 0/var(--brush),'+sky()+'"></div>'+
        part('open','open m-dark','<img class="m-cl" src="sc/m-cloud.webp" width="1440" height="839" alt="" loading="lazy" decoding="async" data-x="5"><h2 class="m-big">From up here<br>it all looks <em class="sc">easy</em></h2><p class="m-small">Open a window for the bumpy version.</p>',' id="work"')+
        part('meetingiq','near m-dark',hang('meetingiq',-26,'<b>MeetingIQ</b> turns a call into your task list. If one way fails, it takes another.'))+
        part('utilpulse','far m-pulse',hang('utilpulse',26,'<b>UtilPulse</b> counted the workday wrong at first. Now about 100 people use it daily.'))+
        part('crm','near m-crm',hang('crm',-26,'A client asked if Frappe could replace Salesforce. <b>This CRM</b> was my answer.'))+
        part('approach','app','<h2 class="m-big">My approach:<br>the bumpy part <em class="sc">first</em></h2><p class="m-small">Before I promise anything, I test the one thing that could bring it down.</p>'+trail(),' id="approach"')+
        part('utildraw','mid m-ud',hang('utildraw',14,'Tell <b>UtilDraw</b> about a process. It draws three flowcharts and you keep one.'))+
        part('sih','near m-dark',hang('sih',-26,'Two national wins:<br><b>Smart&nbsp;India Hackathon</b> in&nbsp;2024 and Smart&nbsp;Agro&nbsp;in&nbsp;2023.'))+
        part('devhack','far m-dev m-dark',hang('devhack',20,'Three of us started <b>DevHack</b>, a 36-hour hackathon. 60+ companies said yes.'))+
        part('rag','far m-rag m-dark',hang('rag',30,'<b>Multi-modal RAG</b> answers questions about a PDF and shows where it looked.'))+
        part('stage','stage m-dark','<p class="m-say">Two talks at Microsoft Season of AI. Three international IEEE conferences hosted, for about 900 people.</p>')+
        part('ground','ground m-dark','<h2 class="m-big">Meanwhile,<br><em class="sc">on the ground</em></h2><p class="m-small">My desk is at L&amp;T&nbsp;Finance, for Utilitarian Labs. We’re building AI that helps check loan documents.</p>');
    },
    init:function(root){
      var work=root.querySelector('#work'), appr=root.querySelector('#approach'), quiet=Covers.quiet, deep=blue(), clear=false;
      function box(e){ return e.getBoundingClientRect(); }
      // the menu's words stop where the headline and what belongs to it stand in the middle of the screen, clear of the top bar
      function size(){
        V=window.innerHeight; var bar=window.innerWidth<760?84:104;
        [work,appr].forEach(function(e){
          var top=box(e.querySelector('h2')).top, h=box(e.querySelector('p')).bottom-top;
          e.setAttribute('data-off',Math.round(Math.max(bar,(V-h)*.46)-(top-box(e).top)));
        });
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

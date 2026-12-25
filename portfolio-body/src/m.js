// Body m, "The tall sky".
// The whole body is one sky. It is clear and blue at the top, and the further down you go the later it gets: pale, gold, dusk, night.
// A few windows hang in it, some near and large, some far and small, each with one line of text that has the project's name in it.
// The line and its window are one button. It opens the story.
//
// Nothing in this sky moves by the clock. The clouds, the windows and the small plane move only while you scroll:
// near things a little quicker than the page, far things a little slower.
(function(){
  var V=window.innerHeight, runs=[], T=1000;

  // How tall each part is, in screens. The colours below are placed on the same scale, so a part and its light belong together
  var TALL={open:1.2,utilpulse:.95,meetingiq:.8,crm:.95,approach:.85,utildraw:.75,sih:1,far:.8,stage:.65,ground:1};
  var ALL=Object.keys(TALL).reduce(function(s,k){ return s+TALL[k]; },0);

  // The light: at how many screens down, which colour. It starts and ends in the colour of the page.
  // White letters need the deep blue and the dusk, navy letters the pale and the gold. In between hangs a window, or nothing
  var LIGHT=[[0,'#EAF1F8'],[.1,'#DDEAF6'],[.34,'#6FAEDD'],[.56,'#1F74B9'],[.85,'#0F5CA3'],[1.5,'#1160A6'],[1.92,'#1D72B8'],[2.2,'#5FA6DA'],[2.52,'#A4CFEC'],
    [3.1,'#D3E7F4'],[3.65,'#EFF0E8'],[4.1,'#FAEDCB'],[4.6,'#FAE2B0'],[4.95,'#F7D3BC'],[5.23,'#E2AEC0'],[5.48,'#AC85BA'],[5.7,'#7462AD'],[6,'#554E9D'],[6.5,'#3C4188'],
    [7.1,'#253373'],[7.6,'#17255F'],[8.2,'#0F1B4B'],[8.45,'#13265F'],[8.6,'#2A5D9F'],[8.73,'#8DBCE2'],[8.83,'#D3E4F3'],[8.95,'#EAF1F8']];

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
  // a few small stars: across in per cent, down in screens, size
  var STARS=[[12,6.88,1.1],[84,7.02,.9],[40,7.27,1],[6,7.54,.9],[91,7.58,1.1],[30,7.89,.9],[78,7.84,1.1],[93,8.4,.9],[58,8.5,1]];
  function stars(){
    return STARS.map(function(s){ return 'radial-gradient(circle,rgba(255,250,236,.9) '+s[2]*.6+'px,rgba(255,250,236,0) '+s[2]*1.7+'px) '+s[0]+'% '+(100*s[1]/ALL).toFixed(2)+'%/6px 6px no-repeat'; }).join(',');
  }

  function part(id,cls,inside,attr){ return '<section class="m-s m-'+cls+'" style="--k:'+TALL[id]+'"'+(attr||'')+'>'+inside+'</section>'; }
  // z: how far it moves on its own while it crosses the screen, in pixels. Minus is near, plus is far
  function hang(id,z,say){
    return '<button class="m-go" data-story="'+id+'" data-y="'+z+'" aria-haspopup="dialog"><span class="m-win" data-cover="'+id+'-calm" aria-hidden="true"></span><span class="m-say">'+say+'</span></button>';
  }
  function cloud(name,cls,x){ return '<img class="m-cl '+cls+'" src="sc/'+name+'.webp" width="560" height="295" alt="" loading="lazy" decoding="async" data-x="'+x+'">'; }

  // the plane's trail: bumpy at first, then calm. Across and down in per cent of its box
  function bump(x){ var a=Math.max(0,1-Math.abs(x-22)/19); a=a*a*(3-2*a); return 26+x*.4+a*(17*Math.sin(x*.52+.8)+4*Math.sin(x*1.2)); }
  function trail(){
    var d='M', x; for(x=0;x<=100;x+=.5) d+=(x?'L':'')+x+' '+bump(x).toFixed(1);
    d='<path d="'+d+'"/>';
    return '<div class="m-trail" aria-hidden="true"><div class="m-cut"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+d+d+d+'</svg></div>'+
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
    var box=root.querySelector('.m-trail'), cut=box.querySelector('.m-cut'), pl=box.querySelector('.m-plane'), A=.14, B=.86, way=[], i, x;
    function k(p){ return A+(B-A)*p; }
    for(i=0;i<=50;i++){ x=i*2; way.push({offset:k(i/50),transform:'translate3d('+x+'%,'+bump(x).toFixed(1)+'%,0)'}); }
    way.unshift({offset:0,transform:way[0].transform}); way.push({offset:1,transform:way[51].transform});
    function shift(a,b){ return [{offset:0,transform:'translate3d('+a+'%,0,0)'},{offset:A,transform:'translate3d('+a+'%,0,0)'},{offset:B,transform:'translate3d('+b+'%,0,0)'},{offset:1,transform:'translate3d('+b+'%,0,0)'}]; }
    run(cut,shift(-100,0),box); run(cut.firstChild,shift(100,0),box); run(pl,way,box);
  }

  BODIES.m={n:'The tall sky',d:'One sky from high blue down to night, with a few small windows in it',
    html:function(){
      return '<div class="m-sky" aria-hidden="true" style="background:'+stars()+',url(sc/m-dust.webp),url(sc/m-brush.webp),'+sky()+'"></div>'+
        part('open','open',cloud('cl2-white','m-cl1',7)+'<h2 class="m-big">From up here<br>it all looks <em class="sc">easy</em></h2><p class="m-small">Open a window for the bumpy version.</p>',' id="work"')+
        part('utilpulse','near m-up',hang('utilpulse',-26,'<b>UtilPulse</b> shows where the workday went. About 100 people use it daily.'))+
        part('meetingiq','far m-miq',cloud('cl3-white','m-cl2',-9)+hang('meetingiq',30,'<b>MeetingIQ</b> sends everyone their own tasks, about two minutes after the call.'))+
        part('crm','near m-crm',hang('crm',-26,'A client asked if Frappe could replace Salesforce. <b>This CRM</b> was my answer.'))+
        part('approach','app','<h2 class="m-big">My approach:<br>the bumpy part <em class="sc">first</em></h2>'+trail()+'<p class="m-small">Before I promise anything, I test the one thing that could bring it down.</p>',' id="approach"')+
        part('utildraw','mid m-ud',hang('utildraw',14,'Tell <b>UtilDraw</b> what you need. It draws three and you keep one.'))+
        part('sih','near m-sih m-dark',cloud('cl1-dusk','m-cl3',8)+hang('sih',-26,'Two national wins: Smart Agro in 2023, then <b>Smart India Hackathon</b>, where I was the substitute.'))+
        part('far','pair m-dark',hang('devhack',24,'<b>DevHack</b>, where 60+ companies said yes')+hang('rag',44,'<b>Multi-modal RAG</b>, which shows its sources'))+
        part('stage','stage m-dark','<i class="m-five" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></i><p class="m-small">Two talks at Microsoft Season of AI. Three international IEEE conferences as organising host, for about 900 people.</p>')+
        part('ground','ground m-dark','<h2 class="m-big">Meanwhile,<br><em class="sc">on the ground</em></h2><p class="m-small">Loan documents, on-site at L&amp;T Finance for Utilitarian Labs. Too early to look easy.</p>');
    },
    init:function(root){
      var work=root.querySelector('#work'), appr=root.querySelector('#approach'), quiet=Covers.quiet;
      function box(e){ return e.getBoundingClientRect(); }
      // the menu's words stop where the headline and what belongs to it stand in the middle of the screen, clear of the top bar
      function size(){
        V=window.innerHeight; var bar=window.innerWidth<760?84:104;
        [work,appr].forEach(function(e){
          var top=box(e.querySelector('h2')).top, h=box(e.querySelector('p')).bottom-top;
          e.setAttribute('data-off',Math.round(Math.max(bar,(V-h)*.46)-(top-box(e).top)));
        });
      }
      // only for browsers without scroll timelines
      function frame(){
        runs.forEach(function(r){
          if(!r.e) return; var b=box(r.e); if(b.bottom<-80||b.top>V+80) return;
          r.a.currentTime=T*Math.max(0,Math.min(1,(V-b.top)/(V+b.height)));
        });
        return false;
      }
      runs=[]; if(!quiet) start(root); size();
      return {size:size,frame:frame,kill:function(){ runs.forEach(function(r){ r.a.cancel(); }); runs=[]; }};
    }};
})();

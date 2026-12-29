// Body o, "Up close".
// A project starts as one tiny detail of its own picture, so near that it is alone on the page. Scroll, and it shrinks a little under
// your hand, then the view pulls back in one go: the page around the detail was the inside of a monitor in a painted sky.
// Only the two ends of that way are pictures, so the page can never stop between them. Near, then far, then quiet. Everything in the pictures is SVG and CSS, so it stays sharp at any size.
(function(){
  var PAGE='#EAF1F8', NAVY='#0B2E63', BLUE='#1F7FC0', INK=['#A9D6F0','#4FA3D8','#0E4783'];
  var W=300, N=0;                              // the pictures are drawn on a sheet of 300 by 230. N counts them, for the names of their gradients

  function shade(id,x2,y2,stops){ return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+x2+'" y2="'+y2+'">'+tones(stops)+'</linearGradient>'; }
  function light(id,cx,cy,r,stops){ return '<radialGradient id="'+id+'" cx="'+cx+'" cy="'+cy+'" r="'+r+'">'+tones(stops)+'</radialGradient>'; }
  function tones(l){ return l.map(function(s){ return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]===undefined?'':' stop-opacity="'+s[2]+'"')+'/>'; }).join(''); }
  function chance(seed){ return function(){ seed=(seed*16807)%2147483647; return seed/2147483647; }; }
  function n(x){ return +x.toFixed(2); }

  // Paint: short strokes of a brush, sorted by colour. each(k) gives x, y, length, how far it hangs through, and the number of its colour
  function dabs(count,colours,width,each){
    var d=colours.map(function(){ return ''; }), i, s;
    for(i=0;i<count;i++){ s=each(i); d[s[4]]+='M'+n(s[0])+' '+n(s[1])+'q'+n(s[2]/2)+' '+n(s[3])+' '+n(s[2])+' 0'; }
    return '<g fill="none" stroke-width="'+width+'" stroke-linecap="round">'+d.map(function(p,i){ return '<path d="'+p+'" stroke="'+colours[i]+'"/>'; }).join('')+'</g>';
  }
  // a soft edge without a blur: the same shape a few times, each a little wider
  function soft(steps,f){ var o='', i; for(i=0;i<steps;i++) o+=f(i/(steps-1)); return o; }

  // ---------- the four pictures. eye: middle and width of the detail on that sheet. html: the detail, and everything around it (.o-rest)

  // A note at one seat of a long table. In the end there is one at every seat, and every one of them gets written
  function note(){
    N++; var r=chance(41), t=chance(5), x=210, y=147, seats='', others='', words='', top=[48,60,204,113];
    // handwriting that nobody can read: quick, slanted, one word after the other
    function scrawl(x,y,w){
      var d='', end=x+w, k, h, a, u, px, py;
      function to(dx,up){ var nx=u+dx+up*.32, ny=y-up; d+='Q'+n(px)+' '+n(py)+' '+n((px+nx)/2)+' '+n((py+ny)/2); px=nx; py=ny; u+=dx; }
      while(x<end-1.6){
        u=px=x; py=y; d+='M'+n(x)+' '+n(y);
        for(k=4+Math.floor(r()*5);k>0&&u<end;k--){ a=.3+r()*.22; h=r()>.82?2+r()*.4:.7+r()*.3; to(a,h); to(a*.8,r()>.9?-1:r()*.12); }
        to(.5,.3); x=u+.6+r()*.3;
      }
      return d;
    }
    function lie(x,y,turn,inside){ return '<g transform="translate('+x+' '+y+') rotate('+turn+')">'+inside+'</g>'; }
    // steps: how many shapes the shadow is made of. It falls to the lower right, also from a sheet that lies the other way round (over). Black, because a blue as thin as this is rounded to violet
    function sheet(steps,dark,inside,over){
      return soft(steps,function(k){ return '<path d="M-10-12h20v21l-4 4h-16z" transform="translate('+n((.2+k*.9)*(over?-1:1))+' '+n((.3+k*1.2)*(over?-1:1))+')" stroke="#000" stroke-width="'+n(k*1.5)+'" stroke-linejoin="round" opacity="'+(dark/steps).toFixed(4)+'"/>'; })+
        '<path d="M-10-12.5h20v21l-4 4h-16z" fill="url(#o-paper'+N+')"/>'+inside+'<path d="M10 8.5l-4 4c.4-1.5.3-2.9-.3-4.2 1.4.6 2.8.6 4.3.2z" fill="url(#o-fold'+N+')"/>';
    }
    // a broad nib: the same line three times, a hair apart
    function pen(d){ return '<g class="o-pen">'+[0,.07,.14].map(function(k){ return '<path d="'+d+'" transform="translate('+k+' '+n(-k*.7)+')"/>'; }).join('')+'</g>'; }
    [90,150,210].forEach(function(c,i){
      seats+='<rect x="'+(c-16)+'" y="51" width="32" height="20" rx="6"/><rect x="'+(c-16)+'" y="162" width="32" height="20" rx="6"/>';
      [[86,180],[147,0]].forEach(function(s,k){ if(i===2&&k) return; var turn=s[1]+[-4,3,5,2,-3][i*2+k];
        others+=lie(c,s[0],turn,sheet(7,.3,'',!k));
        words+=lie(c,s[0],turn,'<path class="o-written" style="--i:'+[2,0,3,1,4][i*2+k]+'" d="'+scrawl(-7,-5,8)+scrawl(-7,1,14)+scrawl(-7,6.5,9)+'"/>'); });
    });
    return {eye:[x,y,20],html:'<defs>'+shade('o-paper'+N,.5,1,[[0,'#FFFFFF'],[.6,'#FBFDFF'],[1,'#EDF4FA']])+shade('o-fold'+N,1,1,[[0,'#C9DAEA'],[.5,'#FFFFFF'],[1,'#E3EDF6']])+shade('o-table'+N,.35,1,[[0,'#8FB9DC'],[1,'#5F94C6']])+
      '<clipPath id="o-desk'+N+'"><rect x="'+top[0]+'" y="'+top[1]+'" width="'+top[2]+'" height="'+top[3]+'" rx="24"/></clipPath></defs>'+
      '<g class="o-rest"><g fill="#A9C6E1">'+seats+'</g><g clip-path="url(#o-desk'+N+')"><rect x="'+top[0]+'" y="'+top[1]+'" width="'+top[2]+'" height="'+top[3]+'" fill="url(#o-table'+N+')"/><g opacity=".4">'+
        dabs(170,['#B4D3EC','#7FAED6','#4C83B8'],1.3,function(){ var v=t(), k=v+t()*.7-.35; return [top[0]-6+t()*top[2],top[1]+v*top[3],8+t()*20,(t()-.5)*.8,k<.4?0:k<.7?1:2]; })+'</g></g>'+others+'<g class="o-round">'+words+'</g></g>'+
      lie(x,y,-4,sheet(24,.19,'<path d="M-7.4-5.6c3.3-.8 8.3-1.1 13-.8l.3 2.2c-4.2-.2-9.2.1-13 .9z" fill="#F2E77E" opacity=".85"/><text class="o-you" x="-6.6" y="-3.9">for you</text>'+pen(scrawl(-6.6,2.7,12.5)+scrawl(-6.6,6.9,9.5))))};
  }

  // One lit flat with nothing in it but a bulb, in a tower of flats that are taken
  function flat(){
    N++; var r=chance(7), PX=26, PY=28.5, w=17, h=20, X=115.5, Y=21, x=X+2*PX, y=Y+3*PY, mx=x+w/2, o='', s='', tower='M105.5 230V39h26V11h37v28h26v191z', i, a, c;
    // the taken ones stay dark, so that there is one light to look at
    for(i=0;i<24;i++){
      c=i%3; a=Math.floor(i/3); if((!a&&c!==1)||(a===3&&c===2)) continue;
      o+='<rect x="'+(X+c*PX)+'" y="'+(Y+a*PY)+'" width="'+w+'" height="'+h+'" rx=".8" fill="url(#o-pane'+N+')"/>';
    }
    // the wall is painted like the skies are, lighter near the lamp
    s=dabs(190,['#FFFDF0','#FCF2BE','#F2DC83','#E2C255'],.42,function(){
      var bx=x-1+r()*w, by=y+r()*h, d=Math.hypot(bx+1-mx,by-y-8)+r()*4-2;
      return [bx,by,1+r()*2.2,(r()-.5)*.3,d<4.5?0:d<8.5?1:d<11?2:3];
    });
    return {eye:[mx,y+h/2,w],html:
      '<defs>'+shade('o-eve'+N,0,1,[[0,PAGE],[.35,'#F1F2EE'],[1,'#FCEFC9']])+shade('o-wall'+N,.5,1,[[0,'#9DC0DF'],[1,'#6C9BC8']])+shade('o-pane'+N,.3,1,[[0,'#4A7DB3'],[1,'#6E9FCB']])+light('o-spill'+N,.5,.5,.5,[[0,'#FFF3B8',.95],[.4,'#FFEFA8',.5],[1,'#FFEFA8',0]])+'<clipPath id="o-tower'+N+'"><path d="'+tower+'"/></clipPath></defs>'+
      '<g class="o-rest" data-from=".12" data-over=".5"><rect width="300" height="230" fill="url(#o-eve'+N+')"/><g clip-path="url(#o-tower'+N+')"><path d="'+tower+'" fill="url(#o-wall'+N+')"/><g opacity=".4">'+
        dabs(230,['#BFD8EC','#86B0D6','#5587BA'],1.2,function(){ var u=r(), k=u+r()*.6-.3; return [103+u*90,10+r()*222,5+r()*11,(r()-.5)*.6,k<.35?0:k<.72?1:2]; })+'</g></g>'+o+
        '<circle class="o-spill" cx="'+mx+'" cy="'+(y+h/2)+'" r="27" fill="url(#o-spill'+N+')"/></g>'+
      '<defs>'+light('o-glow'+N,.5,.4,.75,[[0,'#FFFBE6'],[.42,'#F9ECA8'],[1,'#EACF70']])+shade('o-floor'+N,0,1,[[0,'#DDBF5A'],[1,'#EFDA86']])+light('o-pool'+N,.5,.5,.5,[[0,'#FFFBE2',.95],[.5,'#FFF7CF',.6],[1,'#FFF3BE',0]])+light('o-halo'+N,.5,.5,.5,[[0,'#FFFFFF',.95],[.35,'#FFFBE0',.55],[1,'#FFF6C4',0]])+
      '<clipPath id="o-room'+N+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath></defs>'+
      '<rect x="'+(x-1.9)+'" y="'+(y+h+1.3)+'" width="'+(w+3.8)+'" height="1.9" rx=".3" fill="#C3D6E9"/><rect x="'+(x-1.1)+'" y="'+(y-1.1)+'" width="'+(w+2.2)+'" height="'+(h+2.2)+'" rx=".4" fill="#FBFDFF"/><rect x="'+(x-1.9)+'" y="'+(y+h+.9)+'" width="'+(w+3.8)+'" height="1.3" rx=".3" fill="#FBFDFF"/>'+
      '<g clip-path="url(#o-room'+N+')"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#o-glow'+N+')"/><g opacity=".52">'+s+'</g>'+
      '<path d="M'+x+' '+(y+h)+'l3-4.6h'+(w-6)+'l3 4.6z" fill="url(#o-floor'+N+')"/><ellipse cx="'+mx+'" cy="'+(y+h-2)+'" rx="6" ry="2" fill="url(#o-pool'+N+')"/>'+
      '<path d="M'+x+' '+y+'h'+w+'v1l-'+(w-.9)+' .3v'+(h-1.3)+'h-.9z" fill="#A98A2E" opacity=".28"/>'+
      '<circle class="o-halo" cx="'+mx+'" cy="'+(y+8)+'" r="6" fill="url(#o-halo'+N+')"/>'+
      '<g class="o-bulb" style="transform-origin:'+mx+'px '+y+'px"><path d="M'+mx+' '+y+'v5.5" stroke="'+NAVY+'" stroke-width=".2"/><path d="M'+(mx-.5)+' '+(y+5.4)+'h1l.1 1.3h-1.2z" fill="'+NAVY+'"/><path d="M'+(mx-.55)+' '+(y+6.6)+'h1.1c.1.6.75.8.75 1.650a1.3 1.3 0 0 1-2.6 0c0-.85.65-1.050.75-1.650z" fill="#FFFFFF"/></g></g>'};
  }

  // A gap in somebody's working day, and what is in it
  function tea(){
    N++; var r=chance(19), body='M155.2 105.2c0 6.3 2.9 9.6 4.4 11 1.5.7 3.3.7 4.8 0 1.5-1.4 4.4-4.7 4.4-11z', rows=[[24,96,104,196,204,276],[24,70,82,276],[24,146,180,276],[24,218,226,276],[24,60,68,160,172,276]], o='', own='', pale, deep, x=162;
    // the brush runs along the bars. It is laid over all of them and cut out by their shapes
    function brushed(bars,colours,from,to,count){
      N++; return '<defs><clipPath id="o-bars'+N+'">'+bars+'</clipPath></defs>'+bars+'<g clip-path="url(#o-bars'+N+')" opacity=".5">'+dabs(count,colours,1.4,function(){ return [14+r()*266,from+r()*(to-from),6+r()*18,(r()-.5)*.7,Math.floor(r()*colours.length)]; })+'</g>';
    }
    rows.forEach(function(p,i){
      var y=27+i*39, s='';
      for(var k=0;k<p.length;k+=2) s+='<rect x="'+p[k]+'" y="'+y+'" width="'+(p[k+1]-p[k])+'" height="13" rx="4"/>';
      if(i===2) own=s; else o+=s;
    });
    pale=brushed(o,['#CFE2F1','#93BADB'],27,197,330); deep=brushed(own,['#56A6D9','#15609F'],105,118,70); N++;
    return {eye:[x,107,27],html:'<defs>'+shade('o-cup'+N,1,.25,[[0,'#6DB2DE'],[.28,'#2F8CCB'],[.7,'#1A6BAA'],[1,'#0F4C8A']])+shade('o-tea'+N,1,.4,[[0,'#F3E08E'],[1,'#CFAC4B']])+shade('o-dish'+N,1,.3,[[0,'#FFFFFF'],[1,'#BFD6EA']])+light('o-under'+N,.5,.5,.5,[[0,NAVY,.3],[.6,NAVY,.12],[1,NAVY,0]])+
      '<clipPath id="o-round'+N+'"><path d="'+body+'"/></clipPath></defs>'+
      '<g class="o-rest" data-from=".2" data-over=".5" fill="#B5D0E8">'+pale+'</g><g class="o-rest" fill="'+BLUE+'">'+deep+'</g>'+
      '<g class="o-day"><rect x="254" y="16" width="22.6" height="190" fill="'+PAGE+'"/><path class="o-rest" d="M254 16v190" stroke="'+NAVY+'" stroke-width="1.2"/></g>'+
      // the cup: its shadow, the dish, the handle, the body with the light on it, the tea, the steam
      '<g><ellipse cx="163" cy="118.3" rx="12.5" ry="2.7" fill="url(#o-under'+N+')"/><ellipse cx="'+x+'" cy="117" rx="9.8" ry="2" fill="#9DBEDC"/><ellipse cx="'+x+'" cy="116.6" rx="9.8" ry="2" fill="url(#o-dish'+N+')"/><ellipse cx="162.6" cy="116.7" rx="5.6" ry="1.2" fill="url(#o-under'+N+')"/>'+
      '<path d="M167.6 107.3c4.6-1.2 4.9 5.1-1.5 5.6" fill="none" stroke="#1A66A4" stroke-width="1.15" stroke-linecap="round"/><path d="M168 107.1c2.2-.4 3 .9 2.5 2.3" fill="none" stroke="#6DB2DE" stroke-width=".3" stroke-linecap="round" opacity=".7"/>'+
      '<path d="'+body+'" fill="url(#o-cup'+N+')"/><g clip-path="url(#o-round'+N+')" opacity=".42">'+dabs(90,INK,.36,function(){
        var a=(r()-.5)*2, v=r(); return [x-1+a*6.6*(1-v*.45),105.5+v*11,1.1+r()*1.6,(1-Math.abs(a))*.35,a+r()*.7-.35<-.35?0:a<.35?1:2];
      })+'</g>'+
      '<ellipse cx="'+x+'" cy="105.2" rx="6.8" ry="1.75" fill="#E6F1FA"/><ellipse cx="'+x+'" cy="105.4" rx="6.05" ry="1.35" fill="url(#o-tea'+N+')"/><path d="M157.6 105.2c1.7-.7 4-.9 6-.7" fill="none" stroke="#FFFBE6" stroke-width=".4" stroke-linecap="round" opacity=".8"/>'+
      '<g class="o-steam" fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity=".9">'+soft(9,function(k){ return '<path d="M160.4 102.6c-2-2 1.9-3.6.3-6.1s1.7-3.5.4-5.7M164 102.9c-1.3-1.5 1.3-2.5.2-4.4s1-2.3.3-3.7" stroke-width="'+n(.3+k*2.8)+'" opacity=".1"/>'; })+'</g></g>'};
  }

  // One name on five papers. One of them has a letter more
  function name(){
    N++; var r=chance(11), o='', ticks='', i;
    for(i=0;i<5;i++) if(i!==2){ o+='<text x="84" y="'+(50+i*38)+'">Vidya</text>'; ticks+='<path class="o-tick" style="--i:'+(i<2?i:i-1)+'" d="M200 '+(42+i*38)+'l5 5 10-11"/>'; }
    // the odd one is set in three pieces, so that its h can stand alone. First it becomes a name, then the others come and stand around it.
    // The h itself is a sheet of paint like the cup, cut out by a letter that letters() puts in the gap
    return {eye:null,html:'<defs>'+shade('o-blue'+N,.5,1,[[0,'#58A9DC'],[.45,BLUE],[1,'#125A98']])+'<clipPath id="o-h'+N+'"><text class="o-cut" x="118" y="126">h</text></clipPath></defs>'+
      '<g class="o-paint" clip-path="url(#o-h'+N+')"><rect x="110" y="98" width="40" height="34" fill="url(#o-blue'+N+')"/><g opacity=".5" transform="translate(110 98)">'+
        dabs(620,INK,.34,function(){ var u=r(), v=r(), k=u*.8+v*.6-.2+r()*.6-.3; return [u*40-1,v*34,.9+r()*1.5,(r()-.5)*.4,k<.3?0:k<.6?1:2]; })+'</g></g>'+
      '<g class="o-names"><g class="o-rest" data-from=".34">'+o+'<g class="o-round">'+ticks+'</g></g><text x="84" y="126" class="o-odd"><tspan class="o-rest" data-from=".19">Vid</tspan><tspan class="o-x">h</tspan><tspan class="o-rest" data-from=".19">ya</tspan></text></g>'};
  }

  // paint for a word of the page: the same strokes as a picture behind the letters
  function ink(){
    var r=chance(23);
    return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 160" preserveAspectRatio="none"><rect width="300" height="160" fill="'+BLUE+'"/><g opacity=".5">'+
      dabs(900,INK,1.9,function(){ var u=r(), v=r(), k=u*.4+v*.8-.1+r()*.7-.35; return [u*300-6,v*160,5+r()*9,(r()-.5)*2,k<.3?0:k<.62?1:2]; })+'</g></svg>')+'")';
  }

  // ---------- the pages of the piece
  var STAGES={
    meetingiq:{sky:'white',pic:note,near:'Somebody took notes.<br>Take a step back.',n:'MeetingIQ',p:'I built an AI that writes everyone in the meeting their own minutes.',story:'meetingiq'},
    utilpulse:{sky:'day',pic:tea,bar:'sample data',near:'It’s only tea',n:'UtilPulse',p:'About 100&nbsp;people use it every day to see how the workday goes.',story:'utilpulse'},
    crm:{sky:'gold',pic:flat,bar:'sample data',near:'One flat, <em class="sc">still free</em>',n:'Real estate CRM',p:'A client paid a lot for Salesforce. I&nbsp;showed them Frappe could do it.',story:'crm'},
    now:{sky:'dawn',pic:name,bar:'sample data',near:'One letter too many',n:'Right now',p:'I’m on-site at L&amp;T Finance for Utilitarian Labs, building AI that checks loan papers.'}
  };

  // end: 0 only the near words, 1 only the far ones, nothing for both
  function stage(k,end){
    var s=STAGES[k], d=s.pic();
    return '<div class="o-stage" data-k="'+k+'">'+
      '<div class="o-air">'+Site.sky(s.sky,0)+'</div>'+
      '<div class="o-cam"><i class="o-seat o-shade"></i><div class="o-seat o-win"'+(s.story?' data-tap':'')+'><i class="o-fill"></i><div class="o-bar"><s></s><s></s><s></s>'+(s.bar?'<small>'+s.bar+'</small>':'')+'</div>'+
        '<svg viewBox="0 0 300 230" aria-hidden="true">'+d.html+'</svg></div></div>'+
      '<i class="o-eye"></i>'+
      (end===1?'':'<p class="o-near">'+s.near+'</p>')+
      (end===0?'':'<div class="o-far"><h2>'+s.n+'</h2><p>'+s.p+'</p>'+(s.story?'<button class="o-more" data-story="'+s.story+'" aria-label="The story of '+s.n+'">The story '+Site.ico.arr+'</button>':'')+'</div>')+'</div>';
  }
  // without motion the two ends of the way are simply two pictures, one after the other
  function pull(k,id){
    return '<section class="o-p o-'+k+'"'+(id?' id="'+id+'" data-off="0"':'')+'>'+(Covers.quiet?stage(k,0)+stage(k,1):stage(k))+'</section>';
  }

  BODIES.o={
    n:'Up close',
    d:'One tiny detail at a time. Scroll, and the view pulls back.',

    // near, far, quiet, and again
    html:function(){
      function story(id,w){ return '<button data-story="'+id+'">'+w+'</button>'; }
      return pull('meetingiq','work')+
        '<section class="o-q"><div id="approach" data-off="300"><h2 class="o-come">I start with one <em class="sc">small thing</em></h2><p class="o-come">The part that could sink the project.<br>If it floats, I build the rest.</p></div></section>'+
        pull('utilpulse')+
        '<section class="o-q o-won"><h2><span class="o-come">I won a national hackathon.</span> <em class="sc o-come">Twice</em></h2><p class="o-come">'+story('sih','Smart India')+' in&nbsp;2024 and Smart Agro in&nbsp;2023. '+story('devhack','DevHack')+', I&nbsp;only co-founded.</p></section>'+
        pull('crm')+
        '<section class="o-q o-more-of"><h2 class="o-come">'+story('utildraw','UtilDraw')+' draws flowcharts.<br>'+story('rag','Multi<i>-</i>modal RAG')+' reads PDFs.</h2><p class="o-come">The talking I do myself: twice at Microsoft Season of&nbsp;AI, and hosting three international IEEE conferences.</p></section>'+
        pull('now');
    },

    init:function(root){
      var quiet=Covers.quiet, NS=[].slice, dead=false, come=NS.call(root.querySelectorAll('.o-come'));
      function q(e,s){ return e.querySelector(s); }
      var list=NS.call(root.querySelectorAll('.o-stage')).map(function(e){
        var twin=quiet&&e.previousElementSibling;
        return {e:e,sec:e.parentNode,win:q(e,'.o-win'),air:q(e,'.o-air'),shade:q(e,'.o-shade'),fill:q(e,'.o-fill'),rest:NS.call(e.querySelectorAll('.o-rest')),eye:q(e,'.o-eye'),near:q(e,'.o-near'),links:q(e,'.o-far'),d:STAGES[e.getAttribute('data-k')].pic().eye,fix:quiet?(twin?1:0):null,p:-1,m:null};      // m: how much of the way has run, 0 to 1
      });

      // where the h of the odd name stands is only known once the font is there
      function letters(s){
        var x=q(s.e,'.o-x'); if(!x) return;
        var w=x.getComputedTextLength(), at=x.getStartPositionOfChar(0).x; s.d=[at+w/2,126-10.5,w]; q(s.e,'.o-cut').setAttribute('x',at);
      }

      // Where the window stands in the end and where the detail begins are both laid out in CSS (.o-seat, .o-eye).
      // Between the two lies one zoom around one fixed point, so scrolling only has to set a scale
      function size(){
        list.forEach(function(s){
          letters(s);
          var w=s.win, k=w.clientWidth/W, bar=q(w,'.o-bar').offsetHeight, i=s.eye;
          var dx=s.d[0]*k, dy=bar+s.d[1]*k, cx=i.offsetLeft+i.offsetWidth/2-w.offsetLeft, cy=i.offsetTop+i.offsetHeight/2-w.offsetTop;
          s.big=i.offsetWidth/(s.d[2]*k); s.aside=dx-cx;
          w.style.transformOrigin=s.shade.style.transformOrigin=(dx*s.big-cx)/(s.big-1)+'px '+(dy*s.big-cy)/(s.big-1)+'px';
          s.tall=s.e.offsetHeight; s.way=s.sec.offsetHeight-s.tall; s.turn=s.way*.45; s.low=s.near?s.near.offsetTop+s.near.offsetHeight+24:0; s.p=-1;
        });
      }

      // The way from near to far, p from 0 to 1. The scroll moves it a little at both ends (up to NEAR, and from FAR on). Between them it
      // runs by itself, there and back, in PLAY milliseconds: half way the window is wider than the screen, and nobody should be left there
      var NEAR=.05, FAR=.82, PLAY=900, SHEET=.1;      // SHEET: from here the window is a closed sheet
      function clamp(x){ return x<0?0:x>1?1:x; }
      function draw(s,p){
        if(p===s.p) return; s.p=p;
        var left=(1-p)*(1-p), z=Math.pow(s.big,left), open=p>SHEET;    // quick at first, then it settles
        s.win.style.transform=s.shade.style.transform='scale('+z.toFixed(4)+')';
        if(s.near) s.near.style.transform='translateX('+(s.aside*Math.min(.25,(s.big-z)/(s.big-1))).toFixed(1)+'px)';   // the words stay under the detail
        s.fill.style.opacity=clamp((p-.01)/(SHEET-.02)).toFixed(3);  // near, the page itself and a little paint show through. Then the sheet closes
        s.rest.forEach(function(g){                                  // what stands around the detail comes in with the first bit of the way
          var mist=clamp((p-(g.getAttribute('data-from')||SHEET))/(g.getAttribute('data-over')||.2)); g.setAttribute(g.tagName==='tspan'?'fill-opacity':'opacity',mist.toFixed(3)); g.style.visibility=mist?'':'hidden';
        });
        s.air.style.opacity=open?clamp((p-SHEET)/.25).toFixed(3):'';
        s.shade.style.opacity=clamp((p-.5)/(FAR-.5)).toFixed(3);        // enlarged it is a grey slab, so it waits until the whole window is in sight
        s.e.classList.toggle('o-is-open',open); s.win.classList.toggle('win',p>.7);
      }
      var clear=false, then=0;                 // clear: is the header's mist away from behind the bar?
      function frame(now){
        var H=innerHeight, at=list.map(function(s){ return s.sec.getBoundingClientRect(); }),
            here=come.map(function(e){ return e.getBoundingClientRect().bottom<H*.9; }),
            step=then&&now>then?(now-then)/PLAY:.02, more=false;
        // words come when they have room below them, so the edge of the screen never cuts them
        come.forEach(function(e,i){ e.classList.toggle('o-here',quiet||here[i]); });
        list.forEach(function(s,i){
          var x=-at[i].top, live=at[i].top<H&&at[i].bottom>0;
          var far=s.fix===null?x>s.turn-(s.m>.5?50:0):s.fix===1;        // a little later on the way back, so that it cannot flicker
          s.e.classList.toggle('o-live',live);
          if(s.fix===null){
            if(s.m===null||!live) s.m=far?1:0;                          // nobody was looking
            else if(s.m!==(far?1:0)){ s.m=clamp(s.m+(far?step:-step)); more=more||s.m!==(far?1:0); }
            var a=NEAR*clamp(x/s.turn), b=FAR+(1-FAR)*clamp((x-s.turn)/(s.way-s.turn)*1.2);
            draw(s,a+(b-a)*s.m*s.m*(3-2*s.m));
          } else draw(s,s.fix);
          s.far=far;
          s.e.classList.toggle('o-is-near',!far&&(quiet||-x<Math.max(1,H-s.low)));
          s.e.classList.toggle('o-is-far',far&&(quiet||s.m>.7));
        });
        then=more?now:0;
        // while a sky fills the top of the screen the mist would lie on it like fog
        var open=list.some(function(s,i){ var end=at[i].bottom; return s.p>.3&&end>H*.5&&(!quiet||end<s.tall+20); });
        if(open!==clear) Site.clear(clear=open);
        return more;
      }

      // with the Tab key a link may be reached before its picture has pulled back: then the page goes there
      var tab=0;
      function key(e){ if(e.key==='Tab') tab=performance.now(); }
      function focus(e){
        if(performance.now()-tab>300) return;
        var b=e.target, s=list.filter(function(l){ return l.links&&l.links.contains(b); })[0];
        if(s&&s.fix===null&&!s.far) window.scrollTo(0,scrollY+s.sec.getBoundingClientRect().top+s.way*.96);
      }
      // a tap on a small monitor is a tap on the link under it
      function tap(e){ var w=e.target.closest('.o-win'), b=w&&q(w.closest('.o-stage'),'.o-more'); if(b) b.click(); }
      document.addEventListener('keydown',key); root.addEventListener('focusin',focus); root.addEventListener('click',tap);
      root.style.setProperty('--ink-paint',ink()); size(); frame();
      if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead){ size(); frame(); } });
      return {frame:frame,size:function(){ size(); frame(); },kill:function(){ dead=true; root.style.removeProperty('--ink-paint'); Site.clear(false); document.removeEventListener('keydown',key); root.removeEventListener('focusin',focus); root.removeEventListener('click',tap); }};
    }
  };
})();

// Body o, "Up close".
// A project starts as one tiny detail of its own picture, so near that it is alone on the page. While you scroll, the view pulls
// back (one zoom, tied to the scroll) until the page around the detail turns out to be the inside of a monitor in a painted sky.
// Near, then far, then quiet. Everything in the pictures is SVG and CSS, so it stays sharp at any size.
(function(){
  var PAGE='#EAF1F8', NAVY='#0B2E63', BLUE='#1F7FC0', SUN='#F2DE6A', SOFT='#BDD3E8', MID='#9DBEDD';
  var W=300, N=0;                              // the pictures are drawn on a sheet of 300 by 230. N counts them, for the names of their gradients

  // ---------- the four pictures. eye: middle and width of the detail on that sheet. html: the detail itself, then everything around it

  // One lit flat with nothing in it but a bulb, in a tower of flats that are taken
  function flat(){
    N++; var P=27, S=19, X=86.5, Y=22, o='', r, c, x=X+3*P, y=Y+3*P;
    for(r=0;r<8;r++) for(c=0;c<5;c++){
      if((r<2&&(c<1||c>3))||(r===3&&c===3)) continue;
      o+='<rect x="'+(X+c*P)+'" y="'+(Y+r*P)+'" width="'+S+'" height="'+S+'" rx="2.4" fill="'+((r*3+c*5+r*c)%4?SOFT:MID)+'"/>';
    }
    return {eye:[x+S/2,y+S/2,S],html:
      '<g class="o-rest">'+o+'<rect class="o-floor" x="'+(X-5)+'" y="'+(y-4)+'" width="'+(4*P+S+10)+'" height="'+(S+8)+'" rx="6" fill="none" stroke="'+BLUE+'" stroke-width="1.3"/></g>'+
      '<defs><radialGradient id="o-glow'+N+'" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".45" stop-color="#F9EDA6"/><stop offset="1" stop-color="'+SUN+'"/></radialGradient>'+
      '<clipPath id="o-room'+N+'"><rect x="'+x+'" y="'+y+'" width="'+S+'" height="'+S+'" rx="2.4"/></clipPath></defs>'+
      '<g clip-path="url(#o-room'+N+')"><rect x="'+x+'" y="'+y+'" width="'+S+'" height="'+S+'" fill="url(#o-glow'+N+')"/>'+
      '<path d="M'+x+' '+(y+S)+'l3.600-4.200h'+(S-7.2)+'l3.600 4.200z" fill="#E3C955" opacity=".55"/>'+
      '<g class="o-bulb" style="transform-origin:'+(x+S/2)+'px '+y+'px"><path d="M'+(x+S/2)+' '+y+'v5.700" stroke="'+NAVY+'" stroke-width=".22"/><rect x="'+(x+S/2-.55)+'" y="'+(y+5.5)+'" width="1.100" height="1.100" rx=".25" fill="'+NAVY+'"/><circle cx="'+(x+S/2)+'" cy="'+(y+7.7)+'" r="1.350" fill="#FFFFFF"/></g></g>'};
  }

  // A gap in somebody's working day, and what is in it
  function tea(){
    var rows=[[24,96,104,196,204,276],[24,70,82,276],[24,148,176,276],[24,218,226,276],[24,60,68,160,172,276]], o='', own='', cx=162, cy=117;
    rows.forEach(function(r,i){
      var y=27+i*39, s='';
      for(var k=0;k<r.length;k+=2) s+='<rect x="'+r[k]+'" y="'+y+'" width="'+(r[k+1]-r[k])+'" height="12" rx="3" fill="'+(i===2?BLUE:SOFT)+'"/>';
      if(i===2) own=s; else o+=s;
    });
    return {eye:[cx,cy-6,28],html:'<g class="o-rest">'+o+'</g>'+own+
      '<g class="o-day"><rect x="250" y="16" width="50" height="190" fill="'+PAGE+'"/><path class="o-rest" d="M250 16v190" stroke="'+NAVY+'" stroke-width="1.200"/></g>'+
      '<g class="o-cup"><path d="M157.500 112.200h8.200v2.900a4.100 3.900 0 0 1-8.200 0z" fill="'+NAVY+'"/><path d="M165.600 113.200h.7a1.350 1.350 0 0 1 0 2.700h-1" fill="none" stroke="'+NAVY+'" stroke-width=".65"/>'+
      '<path d="M155.600 120.700h12" stroke="'+NAVY+'" stroke-width=".7" stroke-linecap="round"/><path class="o-steam" d="M161.600 110.400c-1.500-1.500 1.500-2.700 0-4.300s1.300-2.500 0-3.900" fill="none" stroke="'+NAVY+'" stroke-width=".45" stroke-linecap="round" opacity=".5"/></g>'};
  }

  // The first company that said yes, among the 500 that were asked. 60 are lit in the end
  function yes(){
    N++; var P=10.6, R=3.5, A=2.5, X=22.8, Y=14.3, at=[11,8], x=X+at[0]*P, y=Y+at[1]*P, seed=11, asked='', all=[[0,0,at[1],at[0]]], lit='';
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    for(var r=0;r<20;r++) for(var c=0;c<25;c++){
      if(r===at[1]&&c===at[0]) continue;
      var d=Math.hypot(r-at[1],c-at[0]);
      asked+='M'+(X+c*P).toFixed(1)+' '+(Y+r*P).toFixed(1)+'h0'; all.push([d*(.25+rnd()),d,r,c]);
    }
    all.sort(function(a,b){ return a[0]-b[0]; }).slice(0,60).sort(function(a,b){ return a[1]-b[1]; }).forEach(function(a,i){
      lit+='<circle cx="'+(X+a[3]*P).toFixed(1)+'" cy="'+(Y+a[2]*P).toFixed(1)+'" r="'+R+'" style="--i:'+i+'"/>';
    });
    return {eye:[x,y,2*R],html:'<g class="o-rest"><path d="'+asked+'" stroke="'+SOFT+'" stroke-width="'+2*A+'" stroke-linecap="round" fill="none"/></g>'+
      '<defs><radialGradient id="o-sun'+N+'" cx=".42" cy=".36" r=".8"><stop offset="0" stop-color="#FBF2B4"/><stop offset=".55" stop-color="#F5E27C"/><stop offset="1" stop-color="#EBCF55"/></radialGradient></defs>'+
      '<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="url(#o-sun'+N+')"/><g class="o-yes" transform="translate('+x+' '+y+') scale(.025)"><text text-anchor="middle" y="28">yes</text></g><g class="o-lit" fill="#EFD54E">'+lit+'</g>'};
  }

  // One name on five papers, spelled in two ways
  function name(){
    var o='';
    for(var i=0;i<5;i++){ if(i!==2) o+='<text x="64" y="'+(50+i*38)+'">Lakshmi</text>'; o+='<path class="o-tick" style="--i:'+[0,1,4,2,3][i]+'" d="M212 '+(42+i*38)+'l5 5 10-11"/>'; }
    // the odd one is set in three pieces, so that its x can stand alone. First it becomes a name, then the others come and stand around it
    return {eye:null,html:'<g class="o-names"><g class="o-rest" data-from=".3">'+o+'</g><text x="64" y="126" class="o-odd"><tspan class="o-rest" data-from=".12">La</tspan><tspan class="o-x">x</tspan><tspan class="o-rest" data-from=".12">mi</tspan></text></g>'};
  }

  // ---------- the pages of the piece, in order
  var STAGES={
    crm:{sky:'gold',pic:flat,bar:'sample data',near:'One flat, <em class="sc">still free</em>',n:'Real estate CRM',p:'I rebuilt a client’s Salesforce screens in Frappe. They went with Frappe.',story:'crm'},
    utilpulse:{sky:'day',pic:tea,bar:'sample data',near:'Somebody went <em class="sc">for tea</em>',n:'UtilPulse',p:'The workday as it really goes, for about 100 people. Tea included.',story:'utilpulse'},
    devhack:{sky:'dusk',pic:yes,bar:'',near:'Somebody finally <em class="sc">said it</em>',n:'DevHack',p:'We asked 500+ companies to back our college hackathon. 60+ said yes.',story:'devhack'},
    now:{sky:'dawn',pic:name,bar:'sample data',near:'One letter is <em class="sc">off</em>',n:'Right now',p:'On-site at L&amp;T Finance for Utilitarian Labs, comparing loan papers field by field.'}
  };

  // end: 0 only the near words, 1 only the far ones, nothing for both
  function stage(k,end){
    var s=STAGES[k], d=s.pic();
    return '<div class="o-stage" data-k="'+k+'">'+
      '<div class="o-air">'+Site.sky(s.sky,0)+'</div>'+
      '<div class="o-cam"><i class="o-seat o-shade"></i><div class="o-seat o-win"'+(s.story?' data-tap':'')+'><div class="o-bar"><s></s><s></s><s></s>'+(s.bar?'<small>'+s.bar+'</small>':'')+'</div>'+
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

    html:function(){
      return pull('crm','work')+pull('utilpulse')+
        '<section class="o-q" id="approach" data-off="60"><h2>I start close, <em class="sc">too</em></h2><p>First the one small part that could sink it. Everything else comes after.</p></section>'+
        pull('devhack')+
        '<section class="o-q o-won"><h2>I’ve won two <em class="sc">national ones</em></h2><p><button data-story="sih">Smart India Hackathon 2024</button> and Smart Agro Hackathon 2023</p></section>'+
        pull('now')+
        '<section class="o-q o-rows"><ul>'+[['meetingiq','MeetingIQ','takes the minutes'],['utildraw','UtilDraw','draws the flowcharts'],['rag','Multi-modal RAG','reads tables']].map(function(l){ return '<li><button data-story="'+l[0]+'"><b>'+l[1]+'</b> '+l[2]+'</button></li>'; }).join('')+'</ul>'+
          '<h2>I do the <em class="sc">talking</em></h2><p>Twice at Microsoft Season of AI, and as host of three international IEEE conferences.</p></section>';
    },

    init:function(root){
      var quiet=Covers.quiet, NS=[].slice, dead=false;
      function q(e,s){ return e.querySelector(s); }
      var list=NS.call(root.querySelectorAll('.o-stage')).map(function(e){
        var twin=quiet&&e.previousElementSibling;
        return {e:e,sec:e.parentNode,win:q(e,'.o-win'),air:q(e,'.o-air'),shade:q(e,'.o-shade'),rest:NS.call(e.querySelectorAll('.o-rest')),eye:q(e,'.o-eye'),far:q(e,'.o-far'),d:STAGES[e.getAttribute('data-k')].pic().eye,fix:quiet?(twin?1:0):null,p:-1};
      });

      // where the x of the odd name stands is only known once the font is there
      function letters(s){
        var x=q(s.e,'.o-x'), w=x&&x.getComputedTextLength(); if(x) s.d=[64+x.previousSibling.getComputedTextLength()+w/2,126-6.6,w];
      }

      // Where the window stands in the end and where the detail begins are both laid out in CSS (.o-seat, .o-eye).
      // Between the two lies one zoom around one fixed point, so scrolling only has to set a scale
      function size(){
        list.forEach(function(s){
          letters(s);
          var w=s.win, k=w.clientWidth/W, bar=q(w,'.o-bar').offsetHeight, i=s.eye;
          var dx=s.d[0]*k, dy=bar+s.d[1]*k, cx=i.offsetLeft+i.offsetWidth/2-w.offsetLeft, cy=i.offsetTop+i.offsetHeight/2-w.offsetTop;
          s.big=i.offsetWidth/(s.d[2]*k);
          w.style.transformOrigin=s.shade.style.transformOrigin=(dx*s.big-cx)/(s.big-1)+'px '+(dy*s.big-cy)/(s.big-1)+'px';
          s.way=s.sec.offsetHeight-s.e.offsetHeight; s.p=-1;
        });
      }

      function clamp(x){ return x<0?0:x>1?1:x; }
      function draw(s,p){
        if(p===s.p) return; s.p=p;
        var left=(1-p)*(1-p), z=Math.pow(s.big,left);               // quick at first, then it settles
        s.win.style.transform=s.shade.style.transform='scale('+z.toFixed(4)+')';
        s.rest.forEach(function(g){                                  // what stands around the detail comes in with the first bit of the way
          var mist=clamp((p-(g.getAttribute('data-from')||.08))/.2); g.setAttribute(g.tagName==='tspan'?'fill-opacity':'opacity',mist.toFixed(3)); g.style.visibility=mist?'':'hidden';
        });
        s.air.style.visibility=p>.12?'visible':'hidden';             // until then the window covers everything
        s.shade.style.opacity=clamp((p-.45)/.3).toFixed(3);
        s.e.classList.toggle('o-is-near',p<.02);
        s.e.classList.toggle('o-is-far',p>.9); s.win.classList.toggle('win',p>.9);      // from here on it is a monitor like all the others
      }
      function frame(){
        var H=innerHeight, at=list.map(function(s){ return s.sec.getBoundingClientRect(); });
        list.forEach(function(s,i){
          s.e.classList.toggle('o-live',at[i].top<H&&at[i].bottom>0);
          draw(s,s.fix===null?clamp(-at[i].top/(s.way*.88)):s.fix);      // the last bit of the way it just stands there
        });
      }

      // with the Tab key a link may be reached before its picture has pulled back: then the page goes there
      var tab=0;
      function key(e){ if(e.key==='Tab') tab=performance.now(); }
      function focus(e){
        if(performance.now()-tab>300) return;
        var b=e.target, s=list.filter(function(l){ return l.far&&l.far.contains(b); })[0];
        if(s&&s.fix===null&&s.p<.9) window.scrollTo(0,scrollY+s.sec.getBoundingClientRect().top+s.way*.96);
      }
      // a tap on a small monitor is a tap on the link under it
      function tap(e){ var w=e.target.closest('.o-win'), b=w&&q(w.closest('.o-stage'),'.o-more'); if(b) b.click(); }
      document.addEventListener('keydown',key); root.addEventListener('focusin',focus); root.addEventListener('click',tap);
      size(); frame();
      if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead){ size(); frame(); } });
      return {frame:frame,size:function(){ size(); frame(); },kill:function(){ dead=true; document.removeEventListener('keydown',key); root.removeEventListener('focusin',focus); root.removeEventListener('click',tap); }};
    }
  };
})();

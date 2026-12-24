// Body b, "One Monday".
// The clock is the sun: one big clock hangs in the sky, runs while you scroll, crosses the page at noon and sets
// in the evening, and the light of the whole page comes from the time it shows.
// Then the week passes as four strips of 24 hours, the weekend happens at night, and it is Monday again.
(function(){
  var DAY=1440, C=COPY.b, P=C.projects;
  var DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','Monday'];

  // the community part of the weekend that has no window of its own
  var HOST='I was also the organising host of three international IEEE conferences, about 900 people in all.';

  // every project turns up at its own minute. All times are minutes since Monday 0:00
  var MONDAY=[['utilpulse',540,'day','l'],['meetingiq',690,'white','l'],['crm',855,'gold','r'],['utildraw',1005,'dusk','r'],['rag',1230,'b-late','l']];
  var NIGHTS=[['devhack',5*DAY+1320],['sih',6*DAY+185]];
  var AGAIN=7*DAY+420, LAST=7*DAY+539, DAWN=7*DAY+345, STRIPS=['tue','wed','thu','fri'];

  // the light. Between two entries with a different sky, one melts into the other. Clock and sky share this list, so they always agree
  var SKIES=['b-dawn','day','white','gold','dusk','b-late','night','b-deep'];
  var LIGHT=[[0,'b-dawn'],[430,'b-dawn'],[505,'day'],[560,'day'],[640,'white'],[720,'white'],[815,'gold'],[872,'gold'],[948,'dusk'],[1045,'dusk'],
    [1180,'b-late'],[1290,'b-late'],[1420,'night'],[5*DAY+1330,'night'],[6*DAY+130,'b-deep'],[DAWN+3,'b-deep'],[DAWN+17,'b-late'],[DAWN+20,'b-late'],[DAWN+46,'b-dawn'],[8*DAY,'b-dawn']];
  var DARK={day:1,dusk:1,'b-late':1,night:1,'b-deep':1};

  function sm(x){ x=x<0?0:x>1?1:x; return x*x*(3-2*x); }
  function lerp(a,b,x){ return a+(b-a)*x; }
  function two(n){ return (n<10?'0':'')+n; }

  // ---------------------------------------------------------------- words

  function head(h,tag,cls){ return '<'+tag+(cls?' class="'+cls+'"':'')+'><span>'+h[0]+'</span> <em class="sc">'+h[1]+'</em></'+tag+'>'; }

  // a time: words for a screen reader, digits that can run for everybody else
  function time(day,t,ap,cls){
    return '<span class="mo-n '+(cls||'')+'"><em aria-hidden="true">'+day+'</em><span class="mo-vh">'+(day?day+', ':'')+t+' '+ap+'</span><span class="mo-f" aria-hidden="true"></span></span>';
  }

  // my own evening skies use the same helper as the shared ones
  function sky(n){
    return n.indexOf('b-')===0 ? Site.sky('night',n==='b-dawn'?0:1,'mo-s').replace('data-sky="night"','data-sky="'+n+'"') : Site.sky(n,n==='night'?1:2,'mo-s');
  }

  function more(id){ return '<button class="mo-b" data-story="'+id+'" aria-label="'+C.more+': '+WORK.filter(function(w){ return w.id===id; })[0].n+'">'+C.more+Site.ico.arr+'</button>'; }

  function chapter(m){
    var p=P[m[0]];
    return '<section class="mo-h mo-'+m[3]+'" data-t="'+m[1]+'">'+
      '<div class="mo-tc"><div class="mo-t">'+time(p.day,p.t,p.ap)+head(p.h,'h3','rv')+'<p class="mo-p rv">'+p.p+'</p>'+more(m[0])+'</div></div>'+
      '<div class="mo-m rv" data-cover="'+m[0]+'"'+(m[0]==='crm'?' data-at="1.2"':'')+'></div></section>';
  }

  function strip(l,i){                              // one day, morning on the left, midnight on the right
    var k=l[0].split(/, /), id=STRIPS[i];
    return '<li class="mo-dy mo-'+id+'"><picture><source media="(max-aspect-ratio:9/10),(max-width:860px)" srcset="sc/b-'+id+'-p.webp"><img src="sc/b-'+id+'-w.webp" alt="" loading="lazy" decoding="async"></picture>'+
      '<i class="mo-lt"><b></b><s></s></i>'+
      '<div class="mo-dt"><h3 class="rv"><em class="sc">'+k[0]+',</em> <span>'+k.slice(1).join(', ')+'</span></h3><p class="mo-p rv">'+l[1]+'</p></div></li>';
  }

  function night(n){
    var p=P[n[0]];
    return '<section class="mo-g mo-g-'+n[0]+'"><div class="mo-m rv" data-cover="'+n[0]+'"></div>'+
      '<div class="mo-gt">'+time(p.day,p.t,p.ap)+head(p.h,'h3','rv')+'<div class="mo-gp rv"><p class="mo-p">'+p.p+'</p>'+more(n[0])+'</div></div></section>';
  }

  function html(){
    var o=C.open, w=C.week, a=C.again, e=C.end;
    return '<div class="mo-w"><div class="mo-tr"><div class="mo-bg">'+SKIES.map(sky).join('')+'<i class="mo-sun"></i><i class="mo-moon"></i></div></div><i class="mo-top"></i><div class="mo-c">'+

      '<div class="mo-day"><div class="mo-face" aria-hidden="true"><div class="mo-fc"><em>Monday</em><span class="mo-f"></span></div></div>'+
        '<section class="mo-i" id="work" data-off="1"><h2><span>'+o.h[0]+'</span>'+time('','6:55','am','mo-big')+'</h2><p class="mo-p">'+o.p+'</p></section>'+
        MONDAY.map(chapter).join('')+'</div>'+

      '<section class="mo-k" id="approach" data-off="70"><div class="mo-kh rv">'+head(w.h,'h2')+'<p class="mo-p">'+w.p+'</p></div>'+
        '<div class="mo-ax" aria-hidden="true"><span>6 am</span><span>noon</span><span>6 pm</span><span>midnight</span></div>'+
        '<ol>'+C.how.items.map(strip).join('')+'</ol></section>'+

      '<div class="mo-e"><section class="mo-kh mo-eh rv">'+head(C.hacks.h,'h2')+'<p class="mo-p">'+C.hacks.p+'</p></section>'+
        NIGHTS.map(night).join('')+
        '<p class="mo-talk rv">'+C.hacks.talk+' '+HOST+'</p></div>'+

      '<section class="mo-z"><div class="mo-zi"><h2><span>'+a.h[0]+'</span>'+time('',a.t,a.ap,'mo-big')+'<em class="sc">'+a.h[1]+'</em></h2><p class="mo-p">'+a.p+'</p></div>'+
        '<div class="mo-me rv">'+head(C.who.h,'h3')+'<p class="mo-p">'+C.who.p+'</p></div>'+
        '<div class="mo-last rv"><div class="win"><div class="bar"><s></s><s></s><s></s><b>Monday</b></div><div class="mo-cal">'+
          '<div class="mo-free"><p class="mo-hr"><span>8:00</span></p><p class="mo-hr"><span>8:30</span></p><p class="mo-hr"><span>9:00</span></p><div class="mo-nw"><i></i></div>'+
            head(e.h,'h2')+'<p class="mo-p">'+e.p+'</p><p class="mo-go"><a class="mo-b" href="mailto:'+ME.mail+'">'+e.mail+Site.ico.arr+'</a>'+
            ME.cv.map(function(c,i){ return '<a class="mo-cv" href="'+c[1]+'" target="_blank" rel="noopener">'+e.cv[i]+Site.ico.up+'</a>'; }).join('')+'</p>'+
            '<div class="mo-ag"><p>'+e.usual[0]+'</p><ul>'+e.usual[1].map(function(c){ return '<li>'+c[0]+'<small>'+c[1]+'</small></li>'; }).join('')+'</ul></div></div>'+
          '<div class="mo-nine">'+head(C.now.h,'h3')+'<p class="mo-p">'+C.now.p+'</p></div></div></div></div></section>'+

      '</div><i class="mo-end"></i>'+
      '<nav class="mo-ck" aria-label="Days of this page">'+DAYS.map(function(d,i){ return '<button data-d="'+i+'" aria-label="'+(i===7?'The next Monday':d)+'">'+d.charAt(0)+'</button>'; }).join('')+'<span aria-hidden="true"><b></b> <u><i></i></u></span></nav></div>';
  }

  // ---------------------------------------------------------------- a clock face whose digits run

  var EM={'':0,0:.52,1:.33,2:.47,3:.46,4:.50,5:.46,6:.49,7:.42,8:.49,9:.49,':':.22}, faces=[];   // digit widths in em, measured once the font is there
  function measure(){
    var g=document.createElement('canvas').getContext('2d'); g.font='400 200px "Instrument Serif"';
    '0123456789:'.split('').forEach(function(c){ var w=g.measureText(c).width/200; if(w) EM[c]=w; });
  }

  // an element with one short text in it that changes often: writes only when there is something new, and keeps the text node
  function words(e){
    var n=e.firstChild||e.appendChild(document.createTextNode('')), was=n.nodeValue;
    return function(s){ if(s!==was){ was=s; n.nodeValue=s; } };
  }

  // mid: stands around its own middle. own: every digit gets a layer of its own. Only the travelling clock needs that,
  // the others are one layer while they run (class mo-run) and none at all while they stand
  function Face(el,mid,own){
    el.innerHTML='<i><b></b><b></b></i><i><b></b><b></b></i><i class="mo-co"><b>:</b></i><i><b></b><b></b></i><i><b></b><b></b></i><u></u>';
    var q=[].slice.call(el.querySelectorAll('i')), ap=words(el.lastChild), last=[], self={el:el,w:0,t:null}, go=false;
    var dig=q.map(function(c){ return [].map.call(c.children,words); });
    function put(e,x,y){ e.style.transform=own?'translate3d('+x+','+y+',0)':'translate('+x+','+y+')'; }
    function cell(n,x,a,b,f){
      var A=q[n].firstChild, B=q[n].lastChild, l=last[n]||(last[n]=[]), k=x.toFixed(4), o=f.toFixed(3);
      if(l[0]!==k){ l[0]=k; put(q[n],k+'em','0'); }
      dig[n][0](a); if(B!==A) dig[n][1](b);
      if(l[1]===o||A===B) return; l[1]=o;
      put(A,'0',(-f*.24).toFixed(3)+'em'); A.style.opacity=(1-f).toFixed(3);
      put(B,'0',((1-f)*.24).toFixed(3)+'em'); B.style.opacity=o;
    }
    // running or standing
    self.go=function(on){ if(go!==on){ go=on; el.classList.toggle('mo-run',on); } };
    self.set=function(t,force){
      if(!force&&self.t===t) return; self.t=t; if(force) last=[];
      var m=((t%DAY)+DAY)%DAY, h=Math.floor(m/60), mi=m-h*60, one=Math.floor(mi%10), f=sm((mi%1-.55)/.45), ten=Math.floor(mi/10);
      var fT=one===9?f:0, fH=mi>=59?f:0, a=h%12||12, b=(h+1)%12||12;
      var v=[[a>9?'1':'',b>9?'1':'',fH],[String(a%10),String(b%10),fH],null,[String(ten),String((ten+1)%6),fT],[String(one),String((one+1)%10),f]], x=0, w=[0,0,0,0,0], i;
      for(i=0;i<5;i++) w[i]=v[i]?lerp(EM[v[i][0]],EM[v[i][1]],v[i][2]):EM[':'];
      self.w=w[0]+w[1]+w[2]+w[3]+w[4]; if(mid) x=-(self.w+.37)/2;
      for(i=0;i<5;i++){ if(v[i]) cell(i,x,v[i][0],v[i][1],v[i][2]); else cell(2,x,':','',0); x+=w[i]; }
      var end=((x+.06)/.32).toFixed(3); if(last.ap!==end){ last.ap=end; put(el.lastChild,end+'em','0'); } ap(h<12?'am':'pm');
    };
    faces.push(self); return self;
  }

  // ---------------------------------------------------------------- the page in motion

  function init(R){
    var $=function(s){ return R.querySelector(s); }, all=function(s){ return [].slice.call(R.querySelectorAll(s)); };
    var quiet=Covers.quiet, W=$('.mo-w'), day=$('.mo-day'), fc=$('.mo-fc'), sun=$('.mo-sun'), moon=$('.mo-moon'), ck=$('.mo-ck'), nowL=$('.mo-nw'), intro=$('.mo-i .mo-p');
    var skies=all('.mo-s'), chs=all('.mo-h'), txt=all('.mo-h .mo-t'), strips=all('.mo-dy'), nights=all('.mo-g'), last=$('.mo-z');
    var ckB=all('.mo-ck button'), ckD=words(ck.querySelector('b')), ckT=words(ck.querySelector('u i')), ckOn=false, brief=true, later=0, mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
    var sunT=strips.map(function(s){ return words(s.querySelector('.mo-lt s')); });
    faces=[]; measure();
    var big=Face(fc.querySelector('.mo-f'),false,true), lab=fc.querySelector('em');
    var own=all('.mo-n .mo-f').map(function(e){ return Face(e,!!e.closest('.mo-big')); });   // opening, five chapters, two nights, the last one
    var TO=[415].concat(MONDAY.map(function(m){ return m[1]; }),NIGHTS.map(function(n){ return n[1]; }),[AGAIN]);
    var FROM=[360,415,540,690,855,1005,5*DAY+1170,5*DAY+1320,DAWN];
    var G={}, cur=null, was=0, run=false, op=[], put={}, live=false, soft={}, fading=false, held=false, hang=false, bare=false, tabAt=-1e9;

    // The marker stands in the top bar, in the free room between the last word there and the button, so it never lies on the page.
    // A lot of room and a mouse: with the days to jump to. Less: the day in full, the day in short, only the time.
    // A phone on its side has the menu and little room: there the day stands over the time, on the smaller ones without am and pm.
    // Only when even that has no room, it hangs under the right end of the bar, and steps aside where it would rest on words.
    function park(){
      function box(s){ return [].map.call(document.querySelectorAll('#top '+s),function(e){ return e.getBoundingClientRect(); }).filter(function(r){ return r.width; })[0]; }
      var go=box('.cta'), menu=box('.links span:last-child'), name=box('.brand'); if(!go||!name) return;
      var from=menu?menu.right-12:name.right, room=go.left-from, two=menu&&room<130, tiny=!menu&&room<108, days=room>375&&mouse, cy=(go.top+go.bottom)/2;       // 12: the word's own margin
      hang=two&&room<48; bare=two&&!hang&&room<70;
      ck.className='mo-ck'+(ckOn?' on':'')+(hang?' mo-hang':two?' mo-two'+(bare?' mo-short':''):(menu?' mo-line':'')+(days?' mo-days':''))+(tiny?' mo-tiny':'');
      brief=two||room<205||days;
      ck.style.left=(hang?go.right:(from+go.left)/2+(menu||tiny?0:3)).toFixed(1)+'px'; ck.style.top=(hang?cy+36:cy).toFixed(1)+'px';
      put.d=put.aside=null;
    }
    // does the hanging marker lie on words or on a monitor? Asked once, when the page has come to rest
    function covers(){
      var c=ck.getBoundingClientRect(), g=document.createRange();
      function on(r){ return r.width>0&&r.left<c.right+6&&r.right>c.left-6&&r.top<c.bottom+4&&r.bottom>c.top-4; }
      return all('h2,h3,p,li,.mo-b,.mo-cv,.mo-n,.win').some(function(e){
        if(!on(e.getBoundingClientRect())) return false; if(e.className==='win') return true;
        var w=document.createTreeWalker(e,4), t;                                    // the letters themselves: a heading's box is as wide as the page
        while((t=w.nextNode())){ if(t.parentNode.className==='mo-vh') continue; g.selectNodeContents(t); if([].some.call(g.getClientRects(),on)) return true; }
        return false;
      });
    }

    // where everything is, in pixels from the top of this body. Read once, not while scrolling
    function size(){
      var vh=innerHeight, w=innerWidth, y0=W.getBoundingClientRect().top; live=!quiet&&w/vh>.9&&w>860&&vh>=560;      // on a low screen (a large phone on its side) the words would not fit under a clock that stays
      W.classList.toggle('live',live); W.classList.toggle('flow',!live);
      function top(e){ return e.getBoundingClientRect().top-y0; }
      function h(e){ return e.getBoundingClientRect().height; }
      faces.forEach(function(f){ f.set(f.t==null?540:f.t,true); });
      own.forEach(function(f,j){ f.set(TO[j]); }); big.set(415);
      var K=[], i, k; G={vh:vh,w:w,h:h(W),day:h(day),small:w<=860||w/vh<.9};
      $('#approach').setAttribute('data-off',G.small?70:-14);                       // the menu link lands with the whole first day in view
      G.own=own.map(function(f){ return top(f.el); });
      K.push([-.95*vh,360]);
      if(live){
        G.F0=parseFloat(getComputedStyle(fc).fontSize); G.Fs=parseFloat(getComputedStyle(chs[0].querySelector('.mo-n')).fontSize); G.seat=parseFloat(getComputedStyle(txt[0]).top);
        fc.style.setProperty('--k',(G.F0/G.Fs).toFixed(3));
        G.x0=(w-(own[0].w+.37)*G.F0)/2; G.y0=G.own[0]; G.gap=top(intro)-G.y0-h(own[0].el);           // the air between the first clock and its paragraph
        G.s=chs.map(function(c){ var m=c.querySelector('.mo-m'); return top(m)+h(m)/2-(78+vh)/2; });          // the monitor is in the middle of the screen
        G.x=txt.map(function(t){ return t.getBoundingClientRect().left; });
        G.rel=chs.map(function(c,k){ var e=c.querySelector('.mo-tc'); return top(e)+h(e)-h(txt[k])-G.seat; }); G.off=G.rel[4];   // from here on a text lets go of its place
        G.top4=top(chs[4].querySelector('.mo-tc'));                                                             // the moon comes up together with its words
        // where each hour's words are gone: always before they would slide up behind the clock
        G.out=G.s.map(function(q,k){ return k<4?Math.min(q+(k===3?.45:.56)*(G.s[k+1]-q),G.rel[k]+6):0; });
        G.free=G.s[1]+(78+vh)/2+h(chs[1].querySelector('.mo-m'))/2-G.seat+46;                               // the second monitor has left the clock's path
        K.push([0,415],[.10*vh,415]); G.run=[[.12*vh,G.s[0]-.10*vh]];
        for(i=0;i<5;i++){ var D=(i<4?G.s[i+1]-G.s[i]:.9*vh); K.push([G.s[i]-.10*vh,MONDAY[i][1]],[G.s[i]+.30*D,MONDAY[i][1]]); if(i<4) G.run.push([G.s[i]+.30*D,G.s[i+1]-.10*vh]); }
      } else {
        K.push([-.02*vh,415]);
        for(i=0;i<5;i++) K.push([Math.max(G.own[i+1]-.79*vh,.04*vh),FROM[i+1]],[G.own[i+1]-.42*vh,TO[i+1]]);
        K.push([G.own[5]+.1*vh,1230]);
      }
      // the week: a day passes while its strip passes the reading line
      var line=.56*vh, a=strips.map(function(s){ return [top(s)-line,h(s)]; });
      K.push([a[0][0]-.30*vh,DAY-1]);
      a.forEach(function(s,i){ K.push([s[0],(i+1)*DAY+360],[s[0]+s[1],(i+2)*DAY-1]); }); G.st=a;
      // two nights, and Monday
      nights.forEach(function(n,i){ var y=live?top(n):G.own[6+i]+.10*vh; K.push([y-.85*vh,FROM[6+i]],[y-(live?.30:.62)*vh,TO[6+i]]); });
      var z=top(last), end=G.h-vh; G.z=z; K.push([z-.80*vh,TO[7]],[z-.80*vh,DAWN],[z-.04*vh,AGAIN],[z+.45*vh,AGAIN],[Math.max(z+.5*vh,end+.35*vh),LAST]);
      G.sleep=[top(nights[1])+h(nights[1])-.62*vh,z-.80*vh];
      G.K=K; op=[]; put={}; if(ckOn) park();
    }

    function clock(y){                                                              // the time at this place on the page
      var K=G.K, i=0; while(i<K.length-1&&y>=K[i+1][0]) i++;
      if(y<K[0][0]) return K[0][1]; var a=K[i], b=K[i+1]; if(!b) return a[1];
      if(Math.floor(a[1]/DAY)!==Math.floor(b[1]/DAY)&&b[1]-a[1]>400) return a[1];    // nights asleep are skipped, not played
      var u=(y-a[0])/(b[0]-a[0]||1); return lerp(a[1],b[1],b[1]-a[1]>1000?u:sm(u));
    }
    function light(t){ var i=0; while(i<LIGHT.length-2&&t>=LIGHT[i+1][0]) i++; var a=LIGHT[i], b=LIGHT[i+1]; return [a[1],b[1],a[1]===b[1]?0:sm((t-a[0])/(b[0]-a[0]))]; }
    // the time in words. In the week, where a day passes in half a screen, it goes in steps of ten minutes: the marker and the sun say the same
    function say(T){ var d=Math.floor(T/DAY), m=Math.floor(((T%DAY)+DAY)%DAY+.22); if(d>0&&d<5) m-=m%10; var h=Math.floor(m/60); return (h%12||12)+':'+two(m%60)+(h<12?' am':' pm'); }
    function css(k,el,tr,o){ if(put[k]!==tr+o){ put[k]=tr+o; el.style.transform=tr; el.style.opacity=o; el.style.visibility=+o>.004?'visible':'hidden'; } }
    // something that comes and goes with the scrolling. Half a fade is for while the page moves: once it stands still,
    // the thing goes the rest of the way to `rest`, so it is there or it is not. Returns how much of it to show now
    function fade(k,v,rest){
      var s=soft[k]; if(put.rest) v=rest;
      if(s==null||quiet||held||Math.abs(v-s)<.012) s=v; else { s+=(v-s)*(1-Math.exp(-put.dt/(put.rest?110:26))); fading=true; }
      return soft[k]=s;
    }
    function at(x,y,s){ return 'translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)'+(s!=null?' scale('+s.toFixed(4)+')':''); }

    function frame(n,still){
      var r=W.getBoundingClientRect(), vh=G.vh, w=G.w, y=-r.top, i;
      var on=y>-vh*.4&&r.bottom>vh*.62; if(on!==ckOn){ ckOn=on; clearTimeout(later); if(on){ park(); later=setTimeout(function(){ park(); Site.kick(); },900); } ck.classList.toggle('on',on); }      // again when the bar has come to rest
      if(r.top>vh||r.bottom<0) return false;
      var t=clock(y); if(quiet){ t=TO.reduce(function(a,b){ return b<=t+2?b:a; },415); if(t<1440) G.st.forEach(function(s,j){ if(y>=s[0]) t=(j+1)*DAY+899; }); if(y>=G.z-.5*vh) t=AGAIN; }     // nothing runs: every place has its one time
      // once the page stands still the digits finish their turn: nobody should read a clock between two minutes
      if(put.y!==y){ put.y=y; put.n=n; } held=still!=null; put.rest=!held&&!quiet&&n-put.n>150; fading=false; put.dt=Math.min(120,Math.max(4,n-was||16));
      var part=t-Math.floor(t), half=!quiet&&still==null&&part>.55; if(half&&n-put.n>150) t=part<.775?Math.floor(t)+.55:Math.ceil(t);
      if(cur==null||still!=null||quiet||Math.floor(cur/DAY)!==Math.floor(t/DAY)) cur=t; else { cur+=(t-cur)*(1-Math.exp(-(run?Math.min(400,Math.max(4,n-was)):16)/62)); if(Math.abs(t-cur)<.05) cur=t; }   // same speed on slow and fast screens
      was=n; run=cur!==t;
      var T=cur, L=light(T), dark=!!DARK[L[2]>.5?L[1]:L[0]];

      // the sky
      skies.forEach(function(s,j){
        var nm=SKIES[j], o=nm===L[0]?1:nm===L[1]&&L[2]>.002?L[2]:0, z=nm===L[1]&&nm!==L[0]?2:1, k=o.toFixed(3)+z;
        if(op[j]===k) return; op[j]=k; s.style.opacity=o.toFixed(3); s.style.zIndex=z; s.style.visibility=o?'visible':'hidden'; s.classList.toggle('mo-z0',!o);
      });

      // the clock and the sun
      if(live&&y<G.day+vh*.1) face(y,T,dark,vh,w); else if(live){ css('f',fc,at(0,-900,1),'0'); }
      if(live&&y>=G.day-vh*.4){ css('s',sun,at(0,0),'0'); css('m',moon,at(w*.76,vh*.17),T<7*DAY?'0.85':'0'); }
      own.forEach(function(f,j){ if((!live||j>5||j===0)&&G.own[j]>y-vh*.6&&G.own[j]<y+vh*1.2) {
        var v=quiet?TO[j]:Math.max(FROM[j],Math.min(TO[j],T)); f.go(still==null&&f.t!==v); f.set(v);
        if(j===6||j===7){ var nm=DAYS[Math.floor(v/DAY)], e=f.el.parentNode.firstChild; if(e.textContent!==nm) e.textContent=nm; }   // it is still Saturday until midnight
      } else f.go(false); });

      // the week: the light crosses each strip as you read it. It goes by the same time as the marker. A phone has no strips, only the painting
      if(!G.small) G.st.forEach(function(s,j){
        if(y<s[0]-vh||y>s[0]+s[1]+vh) return;
        var m=quiet?899:Math.max(360,Math.min(1439,T-(j+1)*DAY)), u=(m-360)/1079, el=strips[j].querySelector('.mo-lt'), edge=u<.012||u>.996;
        var o=(edge?0:fade('w'+j,Math.min(1,Math.abs(u-.705)/.035),1)).toFixed(2); if(put['o'+j]!==o){ put['o'+j]=o; el.style.opacity=o; }      // the sun goes, the moon comes
        if(put['w'+j]===u) return; put['w'+j]=u;
        var up=u<.705, v=up?u/.66:(u-.74)/.5;
        el.style.transform=at((.02+u*.96)*(w-24),(up?.22-.11*Math.sin(Math.PI*Math.min(1,v)):.25-.13*sm(v))*s[1]);
        el.className='mo-lt'+(up?'':' ni');
        sunT[j](say((j+1)*DAY+m));
      });

      if(put.z!==dark){ put.z=dark; W.classList.toggle('nt',dark); }                    // cream words at night, navy words by day

      // the calendar at the end moves on with the clock
      if(y>G.h-vh*2.6&&!quiet) nowL.style.transform='translate3d(0,'+(Math.max(0,Math.min(1,(T-AGAIN-60)/59))*100).toFixed(2)+'%,0)';

      // the small marker
      var d=Math.min(7,Math.floor(T/DAY));
      if(put.d!==d){ put.d=d; ckD(brief?DAYS[d].slice(0,3):DAYS[d]); ckB.forEach(function(b,j){ b.classList.toggle('on',j===d); b.classList.toggle('was',j<d); }); }
      ckT(y>G.sleep[0]&&y<G.sleep[1]?'asleep':bare?say(T).slice(0,-3):say(T));
      if(hang&&(put.rest||quiet||held)!==put.aside){ put.aside=!put.aside; ck.classList.toggle('mo-aside',put.aside&&covers()); }
      return still==null&&(cur!==t||fading||!quiet&&!put.rest&&(live||half||hang||!G.small));
    }

    function face(y,T,dark,vh,w){
      big.set(T);
      var s=G.Fs/G.F0, so=1, X, Y=G.seat, S=s, o=1, i=0, e, a, b, sx, sy, night=0, name=1;
      if(y<G.run[0][1]){                                                            // rising, then on its way to its place on the left
        e=sm((y-G.run[0][0])/(G.run[0][1]-G.run[0][0])); X=lerp(G.x0,G.x[0],e); Y=lerp(G.y0,G.seat,e); S=lerp(1,s,e);
        sx=X+S*G.F0*2.2; sy=lerp(G.y0+G.F0*.4,G.seat-G.Fs*.05,e); o=1; so=sm(e*2.2-.5); name=sm(e*3-2);
      } else {
        while(i<4&&y>=G.run[i+1][1]) i++; var r=G.run[i+1];                         // i is the last hour it reached, r the journey to the next one
         e=r?sm((y-r[0])/(r[1]-r[0])):0; X=G.x[i]; b=i<4?i+1:4;
        if(i===1){                                                                  // noon: across the sky, once the monitor is out of the way
          var f0=Math.min(G.free-.09*vh,r[1]-.42*vh); e=sm((y-f0)/(r[1]-f0));
          X=lerp(G.x[1],G.x[2],e); Y=G.seat-Math.sin(Math.PI*e)*Math.min(vh*.10,G.seat-92);
        }
        if(i===3){                                                                  // it sets on the right behind the next monitor, and comes up on the left as the moon
          var u=r?Math.max(0,Math.min(1,(y-r[0])/(r[1]-r[0]))):0;
          // while you scroll it fades out and in. If you stop in between, it is one or the other, never half of it
          var up=put.rest?u>.15:u>=.42, to=put.rest?1:up?sm((u-.44)*4):1-sm(u*3.4-.5);
          if(held||put.up==null) put.up=up;
          if(put.up!==up){ to=0; if((put.fo||0)<.03) put.up=up; }
          if(held||put.fo==null||Math.abs(to-put.fo)<.012) put.fo=to; else put.fo+=(to-put.fo)*(1-Math.exp(-put.dt/(put.rest?110:26)));
          if(put.fo!==to||put.up!==up) fading=true;
          o=put.fo; if(put.up){ X=G.x[4]; Y=Math.max(G.seat,G.top4-y); night=1; } else Y=G.seat+vh*.62*sm((u-.07)*2.2);
        }
        if(i===4){ night=1; Y=G.seat-Math.max(0,y-G.off); }
        // the sun sits where it doesn't get in the way of the digits
        var O=[[2.2,-.05],[1.1,.36],[1.2,.10],[2.0,.0],[2.15,.05]]; a=O[i]; b=O[b];
        sx=X+G.Fs*lerp(a[0],b[0],e); sy=Y+G.Fs*lerp(a[1],b[1],e);
      }
      // The clock turns cream a little after the words do: the sky where it stands is still pale until about 8:02 in the morning,
      // and again over the last peach light of the evening, until about 6:28
      var navy=T<482||i===3&&put.up&&T<1108; if(put.navy!==navy){ put.navy=navy; fc.classList.toggle('mo-navy',navy); }
      name=fade('name',name,name>.22?1:0).toFixed(2); if(put.name!==name){ put.name=name; lab.style.opacity=name; }
      var io=1-sm((y/G.gap-.15)/.75); io=fade('intro',io,io>.22?1:0).toFixed(3); if(put.i!==io){ put.i=io; intro.style.opacity=io; }      // gone before the digits touch it
      css('f',fc,at(X,Y,S),o.toFixed(3)); css('s',sun,at(sx,sy),(night?0:o*so).toFixed(3)); css('m',moon,at(sx,sy),(night?o:0).toFixed(3));
      txt.forEach(function(t,k){                                                    // the words of an hour come and go with it
        var q=G.s[k], D1=k?q-G.s[k-1]:vh, D2=k<4?G.s[k+1]-q:0, v=Math.min(sm((y-(q-.40*D1))/(.26*D1)),D2?1-sm((y-(G.out[k]-.18*D2))/(.18*D2)):1), p=fade('t'+k,v,v>.22?1:0).toFixed(3);
        if(put['t'+k]!==p){ put['t'+k]=p; t.style.opacity=p; t.style.pointerEvents=(put.rest?v>.22:v>.4)?'':'none'; }
      });
    }

    ckB.forEach(function(b){ b.addEventListener('click',function(){                // a day in the marker takes you to that day
      var d=+b.getAttribute('data-d'), e=d===0?$('.mo-i'):d<5?strips[d-1]:d<7?nights[d-5]:last, o=d===0||d===7?0:d<5?innerHeight*.24:84;
      Site.glide(e.getBoundingClientRect().top+scrollY-o,1200);
    }); });

    // with the tab key: bring the hour of a button into view, its words may be faded out.
    // Only when that key brought the focus here. A closing story gives it back as well, and then the page has to stay where it is
    function key(e){ tabAt=e.key==='Tab'?performance.now():-1e9; }
    function tab(e){ var k=txt.indexOf(e.target.closest('.mo-t')); if(live&&k>=0&&performance.now()-tabAt<150) Site.glide(G.s[k]+W.getBoundingClientRect().top+scrollY,500); }
    window.addEventListener('keydown',key,true); R.addEventListener('focusin',tab);

    var ro=window.ResizeObserver&&new ResizeObserver(function(){ if(W.offsetHeight!==Math.round(G.h)){ size(); Site.kick(); } });
    size(); if(ro) ro.observe(W);
    if(document.fonts&&document.fonts.load) document.fonts.load('200px "Instrument Serif"').then(function(){ measure(); size(); Site.kick(); });
    return {size:function(){ size(); if(!live){ soft={}; intro.style.opacity=''; txt.forEach(function(t){ t.style.opacity=''; t.style.pointerEvents=''; }); } },frame:frame,kill:function(){ clearTimeout(later); window.removeEventListener('keydown',key,true); R.removeEventListener('focusin',tab); if(ro) ro.disconnect(); faces=[]; }};
  }

  BODIES.b={n:'One Monday',d:'The page is a working day, then its week. Scroll and the clock runs.',html:html,init:init};
})();

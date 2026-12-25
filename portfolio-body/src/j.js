// Body j, "Sideways".
// Everything I've built is one row of photographs that you push sideways, one at a time. After that the page is nearly over:
// one screen for how I work (a picture that hangs crooked until it is put straight) and one for the rest.
//
//   the row      native sideways scrolling with snap. This file only moves the sky inside each photograph a little slower
//                than its frame, fades the words of the neighbours, and carries the mark along the dots
//   to(i)        an unhurried trip to photograph i, for the arrows, the keys and a press on the edge of a neighbour
(function(){
  // id, its sky, where its window stands (.low, .side or .free in j.css), what it is in one breath, what the link says
  var SHOTS=[
    ['utilpulse','day','low','It knows where the workday went.','UtilPulse'],
    ['meetingiq','white','free','Writes the minutes, then emails you yours.','MeetingIQ'],
    ['crm','gold','side','Every flat in the tower, and its price.','CRM'],
    ['rag','white','low j-flip','Answers from the PDF, tables and all.','RAG'],
    ['utildraw','dawn','free','Describe a flowchart, choose from three.','UtilDraw'],
    ['devhack','dusk','side','No real hackathon at our college, so we built one.','DevHack'],
    ['sih','night','low','I came as the substitute.<br> We won.','Smart India']
  ];
  function shot(s){
    return '<article class="j-ph '+s[2]+'"><div class="j-fr">'+Site.sky(s[1],0)+'<div class="j-w" data-cover="'+s[0]+'-calm"></div></div>'+
      '<div class="j-cap"><h3>'+s[3]+'</h3><button class="j-go" data-story="'+s[0]+'">The '+s[4]+' story</button></div></article>';
  }

  BODIES.j={n:'Sideways',d:'the work is one screen, and you swipe it like photographs',
    html:function(){
      return '<section class="j-work" id="work" data-off="60">'+
          '<h2 class="j-h j-open rv">This bit goes <em class="sc">sideways.</em></h2>'+
          '<div class="j-row">'+
            '<div class="j-strip rv" role="group" aria-label="Seven projects, side by side">'+SHOTS.map(shot).join('')+'</div>'+
            '<div class="j-nav"><button class="j-prev">'+Site.ico.arr+'</button><span class="j-dots" aria-hidden="true">'+SHOTS.map(function(){ return '<i></i>'; }).join('')+'<b></b></span><button class="j-next">'+Site.ico.arr+'</button></div>'+
          '</div></section>'+
        '<section class="j-how" id="approach" data-off="60">'+
          '<h2 class="j-h rv">Software goes <em class="sc">sideways</em> too.</h2>'+
          '<div class="j-hang" aria-hidden="true"><div class="j-fr">'+Site.sky('day',0)+'<div class="j-lv win"><u><s></s><i></i></u></div></div></div>'+
          '<p class="j-m rv">I stay until it hangs straight.</p></section>'+
        '<section class="j-rest" aria-label="Everything else"><ul class="j-l rv">'+
          '<li>Won two national hackathons.</li><li>Spoke at Microsoft Season of AI.</li><li>Hosted three IEEE conferences.</li></ul>'+
          '<p class="j-back rv"><em class="sc">Back at work on Monday.</em><small>At L&amp;T Finance, on-site for Utilitarian Labs.</small></p></section>';
    },
    init:function(root){
      var quiet=Covers.quiet, strip=root.querySelector('.j-strip'), row=root.querySelector('.j-row'), hang=root.querySelector('.j-hang');
      function all(q){ return [].slice.call(root.querySelectorAll(q)); }
      var shots=all('.j-ph'), skies=all('.j-ph .sky'), caps=all('.j-cap'), mark=root.querySelector('.j-dots b'), prev=root.querySelector('.j-prev'), next=root.querySelector('.j-next');
      var last=shots.length-1, now=-1, aim=0, step=1, slack=0, dot=1, trip=0;

      // ---- the row
      function measure(){
        step=shots[1].offsetLeft-shots[0].offsetLeft; slack=-skies[0].offsetLeft*.85;
        var d=all('.j-dots i'); dot=d[1].offsetLeft-d[0].offsetLeft;
      }
      function draw(){
        var k=strip.scrollLeft/step, i, d;
        for(i=0;!quiet&&i<=last;i++){
          d=i-k; if(d<-1.3||d>1.3) continue;
          skies[i].style.transform='translate3d('+(-d*slack).toFixed(1)+'px,0,0)';
          caps[i].style.opacity=Math.max(0,1-Math.abs(d)*2.6).toFixed(2);
        }
        mark.style.transform='translate3d('+(Math.max(0,Math.min(last,k))*dot).toFixed(1)+'px,0,0)';
        settle(Math.max(0,Math.min(last,Math.round(k))));
      }
      // photograph i is the one you are looking at: only its words can be reached, and only its monitor plays
      function settle(i){
        if(i===now) return;
        var had=now>=0&&caps[now].contains(document.activeElement);
        now=i;
        caps.forEach(function(c,n){ c.inert=n!==i; });
        hold();
        prev.classList.toggle('j-no',i===0); next.classList.toggle('j-no',i===last);
        prev.setAttribute('aria-label','Previous project'+(i?', '+SHOTS[i-1][4]:'')); next.setAttribute('aria-label','Next project'+(i<last?', '+SHOTS[i+1][4]:''));
        if(had) caps[i].querySelector('button').focus({preventScroll:true});
      }
      function hold(){ shots.forEach(function(s,n){ Covers.hold(s.querySelector('.win'),n!==now); }); }
      function stop(){ if(trip){ cancelAnimationFrame(trip); trip=0; strip.style.scrollSnapType=''; } }
      function to(i){
        i=aim=Math.max(0,Math.min(last,i)); stop();
        var x0=strip.scrollLeft, x1=Math.min(i*step,strip.scrollWidth-strip.clientWidth), t0=0;
        if(quiet){ strip.scrollLeft=x1; return; }
        strip.style.scrollSnapType='none';
        trip=requestAnimationFrame(function go(n){
          if(!t0) t0=n;
          var k=Math.min(1,(n-t0)/950), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
          strip.scrollLeft=x0+(x1-x0)*e;
          if(k<1) trip=requestAnimationFrame(go); else stop();
        });
      }
      function by(d){ to((trip?aim:now)+d); }                                           // pressed twice in a hurry: two steps
      function press(e){
        if(e.target.closest('.j-prev')) return by(-1);
        if(e.target.closest('.j-next')) return by(1);
        var s=e.target.closest('.j-ph'), i=shots.indexOf(s);
        if(s&&i!==now){ e.stopPropagation(); to(i); }                                  // the edge of a neighbour brings the neighbour
        if(e.target.closest('.j-hang')) knock();
      }
      function keys(e){
        var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0, r;
        if(!d||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||Story.isOpen()||e.target.closest('input,textarea,select,#sw')) return;
        r=row.getBoundingClientRect(); if(r.top>innerHeight*.6||r.bottom<innerHeight*.4) return;
        e.preventDefault(); by(d);
      }

      // ---- the crooked picture: put straight once it is well in sight. Knock on it and it does it again
      var kt=0, eye=null;
      function straight(){ hang.classList.add('j-ok'); }
      function knock(){ if(quiet) return; clearTimeout(kt); hang.classList.remove('j-ok'); kt=setTimeout(straight,900); }
      if(quiet||!window.IntersectionObserver) straight();
      else { eye=new IntersectionObserver(function(l){ if(l[l.length-1].isIntersecting){ eye.disconnect(); kt=setTimeout(straight,500); } },{rootMargin:'-42% 0px -42%'}); eye.observe(hang); }

      measure(); draw();
      strip.addEventListener('scroll',draw,{passive:true});
      ['pointerdown','touchstart','wheel'].forEach(function(n){ strip.addEventListener(n,stop,{passive:true}); });
      root.addEventListener('click',press); document.addEventListener('keydown',keys);
      var first=requestAnimationFrame(hold);                                            // the monitors are hung just after this
      return {
        frame:function(){ return false; },
        size:function(){ var i=now; stop(); measure(); strip.scrollLeft=i*step; draw(); },
        kill:function(){ stop(); cancelAnimationFrame(first); clearTimeout(kt); if(eye) eye.disconnect(); root.removeEventListener('click',press); document.removeEventListener('keydown',keys); }
      };
    }
  };
})();

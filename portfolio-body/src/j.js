// Body j, "Sideways".
// Everything I've built is one row of photographs that you push sideways, one at a time. After that the page is nearly over:
// one screen for how I work and where (a picture that hangs crooked until it is put straight), and one screen for what I do
// on the side (a picture that hangs on the side of the page).
//
//   the row      native sideways scrolling with snap. This file only moves the sky inside each photograph a little slower
//                than its frame, fades the words of the neighbours, and carries the mark along the dots
//   to(i)        an unhurried trip to photograph i, for the arrows, the keys, a press on the edge of a neighbour,
//                and for a mouse or a trackpad that has pushed the row and let go
(function(){
  // id, its sky, where its window stands (.j-low, .j-cut or .j-free in j.css), what it is in one breath, what the link says
  var SHOTS=[
    ['utilpulse','day','j-low','Shows a company where the workday went.','UtilPulse'],
    ['meetingiq','white','j-free','Writes the minutes, then emails you yours.','MeetingIQ'],
    ['crm','gold','j-cut','Pick a floor of the tower, see every flat.','real estate CRM'],
    ['rag','deep','j-low','Answers from the PDF, tables and all.','multi-modal RAG'],
    ['utildraw','dawn','j-free','You describe it, it&nbsp;draws the flowchart.','UtilDraw'],
    ['devhack','dusk','j-cut','We asked 500 companies to back our hackathon.','DevHack'],
    ['sih','night','j-low','I came to the hackathon as the substitute. We won.','Smart India Hackathon']
  ];
  // A wide photograph has a painting of its own (site/sc/j-*-w.webp), with its clouds where the window is not.
  // An upright one has the shared painting, except where its neighbour would show the same cloud: no two in a row look alike.
  function own(name){ return Site.sky('j-'+name,0).replace('<div ','<div data-wide '); }
  function sky(name){ return !matchMedia('(max-aspect-ratio:9/10)').matches?own(name):Site.sky(/white|gold|deep/.test(name)?'j-'+name:name,0); }
  // a phone has no room for the longest name and all the words around it beside the dots, so there the name stands alone
  function link(n){ return n.length>16?'<span>The </span>'+n+'<span> story</span>':'The '+n+' story'; }
  function shot(s){
    return '<article class="j-ph '+s[2]+'"><div class="j-fr">'+sky(s[1])+'<div class="j-w" data-cover="'+s[0]+'-calm-b"></div></div>'+
      '<div class="j-cap"><h3>'+s[3]+'</h3><button class="j-go" data-story="'+s[0]+'">'+link(s[4])+'</button></div></article>';
  }

  BODIES.j={n:'Sideways',d:'The work is one screen, and you swipe it like photographs.',
    html:function(){
      return '<section class="j-work" id="work" data-off="60">'+
          '<h2 class="j-h j-open rv">This bit goes <em class="sc">sideways.</em></h2>'+
          '<div class="j-row">'+
            '<div class="j-strip rv" role="group" aria-label="Seven projects, side by side">'+SHOTS.map(shot).join('')+'</div>'+
            '<div class="j-nav"><button class="j-prev">'+Site.ico.arr+'</button><span class="j-dots" aria-hidden="true">'+SHOTS.map(function(){ return '<i></i>'; }).join('')+'<b></b></span><button class="j-next">'+Site.ico.arr+'</button></div>'+
          '</div></section>'+
        '<section class="j-how" id="approach">'+
          '<h2 class="j-h rv">Software goes <em class="sc">sideways</em> too.</h2>'+
          '<div class="j-hang" aria-hidden="true"><div class="j-fr">'+own('sun')+'<div class="j-lv win"><u><s></s><i></i></u></div></div></div>'+
          '<p class="j-m j-room rv">So I’d rather be in the&nbsp;room. <span>Right now that’s at L&amp;T&nbsp;Finance, <span>for Utilitarian&nbsp;Labs.</span></span></p></section>'+
        '<section class="j-side"><h2 class="j-h rv">A few things on the <em class="sc">side.</em></h2>'+
          '<div class="j-fr j-edge rv">'+own('late')+'<div class="j-nt win"><div class="bar"><s></s><s></s><s></s></div>'+
          '<ul><li>Won two national hackathons.</li><li>Spoke twice at Microsoft Season of&nbsp;AI.</li><li>Hosted three <span>international </span>IEEE conferences.</li></ul></div></div></section>';
    },
    init:function(root){
      var quiet=Covers.quiet, strip=root.querySelector('.j-strip'), row=root.querySelector('.j-row'), how=root.querySelector('.j-how'), hang=root.querySelector('.j-hang'), edge=root.querySelector('.j-edge');
      function all(q){ return [].slice.call(root.querySelectorAll(q)); }
      var shots=all('.j-ph'), skies=all('.j-ph .sky'), frames=all('.j-ph .j-fr'), caps=all('.j-cap'), links=all('.j-go'), mark=root.querySelector('.j-dots b'), prev=root.querySelector('.j-prev'), next=root.querySelector('.j-next');
      var last=shots.length-1, now=-1, aim=0, step=1, slack=0, dot=1, wide=0, trip=0;

      // ---- the row
      function measure(){
        wide=strip.clientWidth; step=shots[1].offsetLeft-shots[0].offsetLeft; slack=-skies[0].offsetLeft*.85;
        var d=all('.j-dots i'); dot=d[1].offsetLeft-d[0].offsetLeft;
        how.setAttribute('data-off',Math.max(90,Math.round((innerHeight+60-how.offsetHeight)/2)));      // the menu brings it to the middle of the screen
      }
      function draw(){
        if(strip.clientWidth!==wide) return;                                            // the window is being turned or pulled: size() puts the row back
        var k=strip.scrollLeft/step, i, d;
        for(i=0;i<=last;i++){
          d=i-k; if(now>=0&&(d<-1.3||d>1.3)) continue;                                  // the first time, all of them
          if(!quiet) skies[i].style.transform='translate3d('+(-d*slack).toFixed(1)+'px,0,0)';
          caps[i].style.opacity=Math.max(quiet?.25:0,1-Math.abs(d)*2.6).toFixed(2);              // without motion the neighbour's words stay, faint
        }
        mark.style.transform='translate3d('+(Math.max(0,Math.min(last,k))*dot).toFixed(1)+'px,0,0)';
        settle(Math.max(0,Math.min(last,Math.round(k))));
      }
      // photograph i is the one you are looking at: only its link can be pressed, and only its monitor plays
      function settle(i){
        if(i===now) return;
        var at=document.activeElement, had=now>=0&&links[now]===at;
        now=i;
        links.forEach(function(b,n){ b.inert=n!==i; });
        hold();
        prev.classList.toggle('j-no',i===0); next.classList.toggle('j-no',i===last);
        prev.setAttribute('aria-label','Previous project'+(i?', '+SHOTS[i-1][4]:'')); next.setAttribute('aria-label','Next project'+(i<last?', '+SHOTS[i+1][4]:''));
        if(had) at=links[i]; else at=at===next&&i===last?prev:at===prev&&!i?next:null;      // an arrow that goes away hands the keyboard to the other one
        if(at) at.focus({preventScroll:true});
      }
      function hold(){ shots.forEach(function(s,n){ Covers.hold(s.querySelector('.win'),n!==now); }); }
      function stop(){ if(trip){ cancelAnimationFrame(trip); trip=0; strip.style.scrollSnapType=''; } }
      function gentle(k){ return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; }
      function thrown(k){ return 1-Math.pow(1-k,4); }                                   // it was moving already, so it only comes to rest
      function to(i,ease){
        i=aim=Math.max(0,Math.min(last,i)); stop();
        var x0=strip.scrollLeft, x1=Math.min(i*step,strip.scrollWidth-strip.clientWidth), t0=0; ease=ease||gentle;
        if(quiet){ strip.style.scrollSnapType=''; strip.scrollLeft=x1; return; }
        strip.style.scrollSnapType='none';
        trip=requestAnimationFrame(function go(n){
          if(!t0) t0=n;
          var k=Math.min(1,(n-t0)/950);
          strip.scrollLeft=x0+(x1-x0)*ease(k);
          if(k<1) trip=requestAnimationFrame(go); else stop();
        });
      }
      function by(d){ to((trip?aim:now)+d); }                                           // pressed twice in a hurry: two steps
      function press(e){
        if(e.target.closest('.j-prev')) return by(-1);
        if(e.target.closest('.j-next')) return by(1);
        var s=e.target.closest('.j-ph'), i=shots.indexOf(s);
        if(s&&i!==now){ e.stopPropagation(); to(i); }                                  // the edge of a neighbour brings the neighbour
      }
      function keys(e){
        var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0, r;
        if(!d||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||Story.isOpen()||e.target.closest('input,textarea,select,#sw')) return;
        r=row.getBoundingClientRect(); if(r.top>innerHeight*.6||r.bottom<innerHeight*.4) return;
        e.preventDefault(); by(d);
      }

      // ---- a mouse can push the row too. A finger does it natively. A push is not a press: it never opens a story
      var pull=null, pushed=false;
      function grab(e){ pushed=false; if(e.pointerType==='mouse'&&e.button===0) pull={x:e.clientX,left:strip.scrollLeft,from:now,at:e.timeStamp,v:0,px:e.clientX}; }
      function drag(e){
        if(!pull) return;
        if(!(e.buttons&1)) return drop();                                               // let go outside the window
        if(!pushed){
          if(Math.abs(e.clientX-pull.x)<6) return;
          pushed=true; strip.style.scrollSnapType='none'; strip.classList.add('j-held');
        }
        var ms=Math.max(1,e.timeStamp-pull.at); pull.v=pull.v*.6+(e.clientX-pull.px)/ms*.4; pull.px=e.clientX; pull.at=e.timeStamp;
        strip.scrollLeft=pull.left-(e.clientX-pull.x);
      }
      function drop(e){
        if(!pull) return;
        var p=pull, far=p.px-p.x, idle=e?e.timeStamp-p.at>90:true, d=!idle&&Math.abs(p.v)>.35?(p.v<0?1:-1):Math.abs(far)>step*.22?(far<0?1:-1):0;
        pull=null; if(!pushed) return;
        strip.classList.remove('j-held'); to(p.from+d,thrown);
        setTimeout(function(){ pushed=false; },0);                                      // the click that follows has been and gone
      }
      function swallow(e){ if(pushed){ e.stopPropagation(); e.preventDefault(); } }

      // ---- so can a trackpad: one push, one photograph, however gentle. The row follows at once, and what a push still sends
      // after that (a trackpad rolls on for a second) is left alone, unless it grows again: then it is the next push
      var gone=0, sent=0, low=0, still=0;
      function wheel(e){
        var d=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?wide:1), a=Math.abs(d);
        if(e.ctrlKey||a<=Math.abs(e.deltaY)) return;                                     // up and down belongs to the page
        e.preventDefault(); clearTimeout(still); still=setTimeout(calm,150);
        if(sent){
          if(e.timeStamp-sent<300||a<low*2+12){ low=Math.min(low,a); return; }
          sent=gone=0;
        }
        gone+=d;
        if(Math.abs(gone)>40){ sent=e.timeStamp; low=a; to((trip?aim:now)+(gone>0?1:-1),thrown); }
        else if(!trip){ strip.style.scrollSnapType='none'; strip.scrollLeft+=d; }
      }
      function calm(){ if(!sent&&!trip) to(now,thrown); gone=sent=0; }

      // ---- the crooked picture: put straight once it is well in sight
      var kt=0, eye=null;
      function straight(){ hang.classList.add('j-ok'); }
      if(quiet||!window.IntersectionObserver) straight();
      else { eye=new IntersectionObserver(function(l){ if(l[l.length-1].isIntersecting){ eye.disconnect(); kt=setTimeout(straight,500); } },{rootMargin:'-42% 0px -42%'}); eye.observe(hang); }

      // ---- while a picture is behind the bar, the header's pale mist would lie on it like dust
      var bare=false;
      function behind(e,y){ var r=e.getBoundingClientRect(); return r.top<y&&r.bottom>70; }
      function frame(){
        var b=behind(frames[0],96)||behind(edge,64);                                    // the second one has its headline just above it
        if(b!==bare) Site.clear(bare=b);
        return false;
      }

      measure(); draw();
      strip.addEventListener('scroll',draw,{passive:true});
      ['pointerdown','touchstart'].forEach(function(n){ strip.addEventListener(n,stop,{passive:true}); });
      strip.addEventListener('wheel',wheel,{passive:false});
      strip.addEventListener('pointerdown',grab); strip.addEventListener('dragstart',function(e){ e.preventDefault(); });
      root.addEventListener('click',swallow,true); root.addEventListener('click',press); document.addEventListener('keydown',keys);
      window.addEventListener('pointermove',drag,{passive:true}); window.addEventListener('pointerup',drop);
      var first=requestAnimationFrame(hold);                                            // the monitors are hung just after this
      return {
        frame:frame,
        // the photograph you look at is still there, and whole, when the phone has been turned
        mark:function(){ var r=row.getBoundingClientRect(), m=innerHeight/2; return r.top<m&&r.bottom>m; },
        back:function(){ window.scrollTo(0,scrollY+row.getBoundingClientRect().top); },
        size:function(){ var i=now; stop(); measure(); strip.scrollLeft=i*step; draw(); },
        kill:function(){
          stop(); Site.clear(false); cancelAnimationFrame(first); clearTimeout(kt); clearTimeout(still); if(eye) eye.disconnect();
          root.removeEventListener('click',swallow,true); root.removeEventListener('click',press); document.removeEventListener('keydown',keys);
          window.removeEventListener('pointermove',drag); window.removeEventListener('pointerup',drop);
        }
      };
    }
  };
})();

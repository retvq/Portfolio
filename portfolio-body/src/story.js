// The whole story of one project: a sheet of paper that comes up over the page.
// At the top the project's own sky with its monitor playing, then three facts, the story, and the way into the next one.
//   Story.open(id, the button it came from)     Story.close()
// The phone's back button closes it too: opening it adds one step to the browser's history.
window.Story=(function(){
  var DARK={day:1,dusk:1,night:1};                                             // skies that need light letters
  // the turn in each story, told larger than the rest
  var TURN=/^(What broke|What worked|The moment|The result|When the model is gone)$/;
  var html=document.documentElement, box=null, page=null, from=null, held=[], isOpen=false, wait=0, eye=null;

  function find(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function title(w){ return w.n.replace(/\S+-\S+/g,'<span class="st-w1">$&</span>'); }      // no line break after a hyphen
  function facts(w){ return '<ul class="st-f">'+w.f.map(function(f){ return '<li><b>'+f[0]+'</b><span>'+f[1]+'</span></li>'; }).join('')+'</ul>'; }
  function part(p){
    return TURN.test(p[0])?
      '<section class="st-t'+(p[1].length>210?' long':'')+'"><h4><em class="sc">'+p[0]+'</em></h4><p>'+p[1]+'</p></section>':
      '<section><h4>'+p[0]+'</h4><p>'+p[1]+'</p></section>';
  }
  function sheet(w){
    var next=WORK[(WORK.indexOf(w)+1)%WORK.length];
    return '<div class="rest"><div class="st-w">'+
      '<header class="st-h '+(DARK[w.sky]?'dk':'lt')+' on-'+w.sky+'"><div class="st-s">'+Site.sky(w.sky,1)+'</div>'+
        '<div class="st-n"><p class="st-k">'+w.k+'</p><h3 id="st-title">'+title(w)+'</h3><p class="st-o">'+w.one+'</p></div>'+
        '<div class="st-m" data-cover="'+w.cover+'"></div></header>'+
      '<div class="st-b">'+facts(w)+w.p.map(part).join('')+
        (w.link?'<p class="st-l"><a href="'+w.link+'" target="_blank" rel="noopener">See it on GitHub'+Site.ico.up+'</a></p>':'')+'</div>'+
      '<button class="st-nx '+(DARK[next.sky]?'dk':'lt')+' on-'+next.sky+'" data-n="'+next.id+'">'+Site.sky(next.sky,1)+
        '<span class="st-nt"><small>Next story</small><b>'+title(next)+'</b><i>'+next.k+'</i></span>'+Site.ico.arr+'</button>'+
      '<p class="st-e"><button class="st-back">Back to the page</button></p>'+
    '</div></div>';
  }

  function build(){
    box=document.createElement('div'); box.className='s-box st-box'; box.hidden=true;
    box.innerHTML='<div class="st-ov"></div><div class="st-sh" role="dialog" aria-modal="true" aria-labelledby="st-title">'+
      '<div class="st-pg" tabindex="-1"></div><p class="st-top" aria-hidden="true"></p><button class="st-x" aria-label="Close the story">'+Site.ico.x+'</button></div>';
    document.body.appendChild(box); page=box.querySelector('.st-pg');
    box.addEventListener('click',function(e){
      if(e.target.closest('.st-x,.st-back,.st-ov')) close();
      var n=e.target.closest('.st-nx'); if(n) turn(find(n.getAttribute('data-n')));
    });
    // the page underneath must not move: nothing scrolls through the dark part around the sheet or through the button
    ['touchmove','wheel'].forEach(function(t){ box.addEventListener(t,function(e){ if(!page.contains(e.target)&&e.cancelable) e.preventDefault(); },{passive:false}); });
    document.addEventListener('keydown',keys);
    document.addEventListener('focusin',function(e){ if(isOpen&&!box.contains(e.target)) page.focus({preventScroll:true}); });
  }
  // Escape closes, Tab goes round inside the sheet
  function keys(e){
    if(!isOpen) return;
    if(e.key==='Escape'){ e.preventDefault(); close(); return; }
    if(e.key!=='Tab') return;
    var l=[].slice.call(box.querySelectorAll('button,a[href]')).filter(function(e){ return !e.closest('.win'); }), a=document.activeElement, i=l.indexOf(a);
    if(e.shiftKey?i<=0:i===l.length-1){ e.preventDefault(); l[e.shiftKey?l.length-1:0].focus(); }
  }

  function fill(w){
    Site.unwire(page); page.innerHTML=sheet(w); page.scrollTop=0; Site.wire(page);
    // on narrow sheets the lines run under the close button, so once the title is gone a strip of paper with the name comes in behind it
    box.querySelector('.st-top').textContent=w.n; box.classList.remove('rd');
    if(eye) eye.disconnect();
    if(window.IntersectionObserver){ eye=new IntersectionObserver(function(l){ box.classList.toggle('rd',!l[l.length-1].isIntersecting); },{root:page,rootMargin:'-84px 0px 0px 0px'}); eye.observe(page.querySelector('.st-m')); }
  }
  function turn(w){                                                            // to the next story
    var show=function(){ fill(w); page.focus({preventScroll:true}); if(!Covers.quiet&&page.animate) page.firstChild.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'}); };
    try{ history.replaceState({story:w.id},''); }catch(e){}
    if(Covers.quiet||!page.animate){ show(); return; }
    page.firstChild.animate([{opacity:1},{opacity:0}],{duration:170,easing:'ease-in',fill:'forwards'}).onfinish=show;
  }

  // what plays on the page rests while the sheet covers it
  function still(on){
    if(on) held=Covers.live().filter(function(C){ return !C.held&&!box.contains(C.win); }).map(function(C){ Covers.hold(C.win,true); return C.win; });
    else { held.forEach(function(w){ Covers.hold(w,false); }); held=[]; }
    html.classList.toggle('s-open',on); html.style.overflow=on?'hidden':'';
  }
  function open(id,button,back){
    var w=find(id); if(!w) return;
    if(!box) build();
    clearTimeout(wait);
    if(!isOpen) from=button||document.activeElement;
    fill(w); box.hidden=false; void box.offsetWidth; page.scrollTop=0;      // again, because a hidden sheet cannot be scrolled and comes back where the last story was left
    if(!isOpen){ isOpen=true; still(true); if(!back) try{ history.pushState({story:id},''); }catch(e){} }
    requestAnimationFrame(function(){ if(isOpen) box.classList.add('in'); });
    page.focus({preventScroll:true});
  }
  function shut(){
    if(!isOpen) return;
    isOpen=false; box.classList.remove('in'); still(false);
    wait=setTimeout(function(){ Site.unwire(page); page.innerHTML=''; box.hidden=true; },Covers.quiet?0:560);
    if(from&&from.isConnected&&from.focus) from.focus({preventScroll:true});
    from=null;
  }
  function close(){
    if(!isOpen) return;
    var step=history.state&&history.state.story, was=history.scrollRestoration;
    shut();
    if(step){ try{ history.scrollRestoration='manual'; history.back(); setTimeout(function(){ history.scrollRestoration=was; },400); }catch(e){} }
  }
  window.addEventListener('popstate',function(e){
    var id=e.state&&e.state.story;
    if(id) open(id,null,true); else shut();
  });
  return {open:open,close:close,isOpen:function(){ return isOpen; }};
})();

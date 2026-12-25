// Body f, "Break it gently": body d with room to breathe.
// One thin wire runs down the page and one light goes down it with the reader. On its way it passes four small
// models, each with one gesture: pull, rub, buy, switch off. A quiet sentence stands between one model and the next,
// so that two windows are never in sight together. What the visitor breaks for good is put back after a moment,
// because the light has to go on.
(function(){
  var quiet=Covers.quiet, TOUCH=matchMedia('(hover:none)').matches, MEND=4200;      // ms until it is put back

  // ---------------------------------------------------------------- the words
  var SAY={
    open:{start:'Start with the plug. Pull it.',off:'There goes the headline. It had no backup.',on:'I put it back. The rest is sturdier.'},
    // who takes over when the ones before are cut
    wires:{start:'Go on, cut one.',next:['','The second one took over.','The third one took over.','Down to the last one.'],idle:'It didn’t even notice.',dark:'All four? Fair enough.',mend:'I put one back.',back:'And we’re back.'},
    busy:{start:TOUCH?'Rub the glass.':'Wiggle your mouse in here.',no:'Nice try. This manager doesn’t count '+(TOUCH?'rubbing.':'wiggling.')},
    flat:{start:'Buy a blue one.',sold:'Sorry, that one’s sold.',free:'Free. Too easy.'},
    rag:{start:'Flip it.',off:'Shorter. Same answer.',on:'Chatty again.'},
    tape:['Not yet','Still no','No']
  };
  // the flats of three floors, s sold and a free
  var FLATS={14:'sas',13:'sss',12:'ssa'};

  // ---------------------------------------------------------------- small drawings
  // a plug in its socket, lying or standing. The class "f-out" on a parent pulls them apart
  function plug(up){
    return '<svg class="f-pl" viewBox="'+(up?'0 0 48 120':'0 0 120 48')+'" aria-hidden="true"><g'+(up?' transform="translate(48 0) rotate(90)"':'')+'>'+
      '<g class="f-pa"><path class="f-cord" d="M0 24H16"/><path class="f-pin" d="M44 17.500H62M44 30.500H62"/><path class="f-case" d="M25 11.500H42a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7H25a11 11 0 0 1-11-11v-3a11 11 0 0 1 11-11z"/></g>'+
      '<g class="f-pb"><path class="f-cord" d="M102 24H120"/><path class="f-case" d="M54 7H88a14 14 0 0 1 14 14v6a14 14 0 0 1-14 14H54a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z"/></g></g></svg>';
  }
  // points the wire goes through on its way into a section, by number. Where they lie is decided in f.css
  function via(){ return [].map.call(arguments,function(i){ return '<i class="f-v f-v'+i+'" data-w="via" aria-hidden="true"></i>'; }).join(''); }
  function head(a,b){ return a+' <em class="sc">'+b+'</em>'; }
  function story(id,line){ return '<button data-story="'+id+'">'+line+Site.ico.arr+'</button>'; }

  // one model: a headline, one line that opens the story, and a window in its sky. The wire swings through the air above it
  function model(k,id,h,line,sky,title,stage,note,foot){
    return '<section class="f-s f-'+k+'">'+via(1,2)+
      '<div class="f-t"><h3 class="f-h rv">'+h+'</h3><p class="f-p rv" style="--d:.1s">'+story(id,line)+'</p></div>'+
      '<div class="f-m">'+sky+'<div class="win f-win" data-w="win"><div class="bar"><s></s><s></s><s></s><b>'+title+'</b>'+(note?'<small>'+note+'</small>':'')+'</div>'+
      '<div class="scr"><div class="f-st">'+stage+'</div><div class="f-say"><p aria-live="polite">'+SAY[k].start+'</p>'+(foot||'')+'</div></div></div></div></section>';
  }

  // ---------------------------------------------------------------- the four stages
  function stWires(){
    return '<svg class="f-wi" aria-hidden="true">'+[0,1,2,3].map(function(){ return '<path/><path/>'; }).join('')+'</svg><u class="f-li"></u>'+
      [0,1,2,3].map(function(i){ return '<button class="f-pg" style="left:'+(12.5+25*i)+'%" aria-pressed="false" aria-label="Cut wire '+(i+1)+' of 4">'+plug(1)+'</button>'; }).join('');
  }
  function stBusy(){ return '<button class="f-gl"><canvas></canvas><b>0</b><span>seconds of work</span></button>'; }
  function stFlat(){
    return '<div class="f-fl">'+Object.keys(FLATS).reverse().map(function(f){
      return FLATS[f].split('').map(function(s,u){ return '<button class="'+(s==='s'?'f-gone':'f-free')+'" aria-label="Flat '+f+'0'+(u+1)+', '+(s==='s'?'sold':'free')+'"></button>'; }).join(''); }).join('')+'</div>';
  }
  function stRag(){ return '<div class="f-qa"><p>Which quarter brought the most leads?</p><b aria-live="polite"></b></div>'; }

  // ---------------------------------------------------------------- the page
  function html(){
    return '<div class="f-page"><svg class="f-w" aria-hidden="true"></svg><u class="f-dot"></u>'+

    '<section class="f-o" id="work" data-off="0"><h2 class="f-big"><span class="rv">Go on,</span> <em class="sc rv" style="--d:.1s">break it</em></h2>'+
      '<button class="f-one" data-w="plug" aria-pressed="false" aria-label="Pull the plug">'+plug()+'</button><p class="f-p" aria-live="polite">'+SAY.open.start+'</p></section>'+

    model('wires','meetingiq',head('Cut a wire.','Cut three.'),'MeetingIQ still takes notes',Site.sky('day',0),'MeetingIQ',stWires())+

    '<section class="f-q f-a" id="approach" data-off="0">'+via(1)+'<div class="f-t"><h2 class="f-h rv">Hardest part first.</h2>'+
      '<p class="f-p rv" style="--d:.1s">'+story('utildraw','UtilDraw’s flowcharts taught me')+'</p></div>'+via(3)+'</section>'+

    model('busy','utilpulse',head('Try to','look busy'),'UtilPulse only counts work',Site.sky('dusk',0),'UtilPulse',stBusy())+

    '<section class="f-q f-n">'+via(1)+'<div class="f-t"><h2 class="f-h rv">Please don’t break this one.</h2><p class="f-p rv" style="--d:.1s">I’m on-site at L&amp;T Finance for Utilitarian Labs. It’s early days.</p></div>'+
      '<button class="f-tp" data-w="tape">'+plug()+'<span>'+SAY.tape[0]+'</span></button>'+via(3)+'</section>'+

    model('flat','crm',head('Buy a flat','that’s been sold'),'The CRM I built won’t let you',Site.sky('gold',0),'Real estate CRM',stFlat(),'sample data')+

    '<section class="f-q f-l">'+via(1)+'<div class="f-t"><h2 class="f-h rv">These you can’t break.</h2>'+
      '<ul class="f-p rv" style="--d:.1s"><li>'+story('sih','My second national hackathon win')+'</li><li>'+story('devhack','DevHack, which I co-founded')+'</li>'+
      '<li>Two Microsoft talks, three&nbsp;IEEE conferences hosted</li></ul></div>'+via(3)+'</section>'+

    model('rag','rag',head('Take away','its AI'),'The document still answers',Site.sky('dawn',0)+Site.sky('night',0,'f-nt'),'Multi-modal RAG',stRag(),'sample data','<button class="f-sw" role="switch" aria-checked="true" aria-label="AI"><i></i></button>')+

    '<section class="f-e"><span class="f-hang" data-w="end">'+plug(1)+'</span><h2 class="f-h rv">'+head('What keeps breaking','at your place?')+'</h2><p class="f-p rv" style="--d:.1s">Everything up there still works. I checked.</p></section></div>';
  }

  // ---------------------------------------------------------------- everything that moves
  function init(R){
    function $(q,e){ return (e||R).querySelector(q); }
    function A(q,e){ return [].slice.call((e||R).querySelectorAll(q)); }
    var box=$('.f-page'), dead=false, timers=[], watching=[];
    var off=false, cut=[0,0,0,0];                 // what is broken right now: the plug under the headline is out, which wires are cut
    function later(f,ms){ var h=setTimeout(function(){ if(!dead) f(); },ms); timers.push(h); return h; }
    function dark(){ return cut.indexOf(0)<0; }
    // new words fade in where the old ones were
    function write(e,t){ if(e.textContent===t) return; e.textContent=t; if(!quiet&&e.animate) e.animate([{opacity:0},{opacity:1}],{duration:500,easing:'ease-out'}); }
    function say(k,t){ write($('.f-'+k+' .f-say p'),t); }
    function resize(e,f){ if(!window.ResizeObserver) return; var o=new ResizeObserver(f); o.observe(e); watching.push(o); }

    // ======================================================== the wire, and the light that goes down it with the reader
    var wire=(function(){
      var svg=$('.f-w'), dot=$('.f-dot'), runs=[], at=null, N=110;
      // the wire leaves p in the direction dp and reaches q in the direction dq
      function bend(p,dp,q,dq){
        var x=Math.abs(q[0]-p[0]), y=Math.abs(q[1]-p[1]), k=dp[0]||dq[0]?.72:.5, a=dp[0]?x*k:y*k, b=dq[0]?x*k:y*k;
        return ' C'+[p[0]+dp[0]*a,p[1]+dp[1]*a,q[0]-dq[0]*b,q[1]-dq[1]*b,q[0],q[1]].map(function(v){ return v.toFixed(1); }).join(' ');
      }
      function size(){
        var B=box.getBoundingClientRect(), D=[0,1], p, d, path, y0; runs=[];
        function start(q,dir,y){ p=q; d=dir; y0=y==null?q[1]:y; path='M'+q[0]+' '+q[1]; }
        function to(q,dir){ path+=bend(p,d,q,dir); p=q; d=dir; }
        function on(q){ path+=' L'+q[0]+' '+q[1]; p=q; }          // a straight piece, for a plug to slide back on
        function stop(more){ runs.push({d:path,way:path+(more?' v'+more:''),y0:y0,y1:p[1]+(more||0)}); }      // the light can go further than the wire that is seen
        A('[data-w]').forEach(function(e){
          var r=e.getBoundingClientRect(), l=r.left-B.left, t=r.top-B.top, c=l+r.width/2, m=t+r.height/2, k=e.dataset.w;
          if(k==='plug'){ start([-10,m+26],[1,0],m-260); to([l-24,m],[1,0]); on([l,m]); stop(); start([l+r.width,m],[1,0]); on([l+r.width+24,m]); }        // in from the left edge of the page, out on the right
          else if(k==='tape'){ var s=p[0]>c?1:-1; to([c+s*(r.width/2),m],[-s,0]); stop(); start([c-s*(r.width/2),m],[-s,0]); }      // from whichever side the wire comes
          else if(k==='win'){ var w=getComputedStyle(e); to([l+r.width*w.getPropertyValue('--w-in'),t+26],D); stop(); start([l+r.width*w.getPropertyValue('--w-out'),t+r.height-26],D); }      // it ends a little inside, so that the light is out of sight there
          else if(k==='end'){ to([c,t+2],D); stop(r.height*.68); }      // the light goes through the plug and waits below its pins
          else if(getComputedStyle(e).display!=='none') to([c,m],D);
        });
        // the shadow, the wire, and the wire once more in white where it crosses the two deep skies, above their windows
        var deep=A('.f-wires .f-m,.f-busy .f-m').map(function(e){ var r=e.getBoundingClientRect(), w=$('.f-win',e).getBoundingClientRect(); return '<rect x="'+(r.left-B.left)+'" y="'+(r.top-B.top)+'" width="'+r.width+'" height="'+(w.top-r.top+20)+'"/>'; }).join('');
        svg.innerHTML='<clipPath id="f-deep">'+deep+'</clipPath>'+runs.map(function(r){ return '<path class="f-sh" d="'+r.d+'"/><path class="f-co" d="'+r.d+'"/><path class="f-pale" clip-path="url(#f-deep)" d="'+r.d+'"/>'; }).join('');
        A('.f-co',svg).forEach(function(e,i){
          var r=runs[i], L, j, q; r.e=e; r.p=[]; if(quiet) return;
          e.setAttribute('d',r.way); L=e.getTotalLength(); for(j=0;j<=N;j++){ q=e.getPointAtLength(L*j/N); r.p.push([q.x,q.y]); } e.setAttribute('d',r.d);
        });
        power(); frame();
      }
      // the wire is dead after a plug that is out, and the light waits in front of it
      function power(){ var end=off?1:dark()?2:99; runs.forEach(function(r,i){ r.e.classList.toggle('f-dead',i>=end); }); wire.end=end<99&&runs[end]?runs[end-1].y1:1e9; box.classList.toggle('f-off',end<99); Site.kick(); }
      // the light keeps to one height of the screen, a little behind, and is out of sight inside the windows
      function frame(){
        if(quiet||!runs.length) return false;
        var y=Math.min(wire.end,innerHeight*.6-box.getBoundingClientRect().top), i, r, k, j, a, b;
        at=at===null||Math.abs(y-at)>innerHeight*1.5?y:at+(y-at)*.09;
        for(i=0;i<runs.length-1&&at>runs[i].y1;i++);
        r=runs[i]; k=Math.max(0,Math.min(1,(at-r.y0)/Math.max(1,r.y1-r.y0)))*N; j=Math.min(N-1,Math.floor(k)); a=r.p[j]; b=r.p[j+1]; k-=j;
        dot.style.transform='translate3d('+(a[0]+(b[0]-a[0])*k).toFixed(1)+'px,'+(a[1]+(b[1]-a[1])*k).toFixed(1)+'px,0)';
        return Math.abs(y-at)>.6;
      }
      return {size:size,power:power,frame:frame,end:1e9};
    })();

    // ======================================================== the plug under the headline
    (function(){
      var s=$('.f-o'), b=$('.f-one'), wait=0;
      function turn(){
        clearTimeout(wait); off=!off; if(off) wait=later(turn,MEND);
        s.classList.toggle('f-out',off); b.setAttribute('aria-pressed',off); b.setAttribute('aria-label',off?'Plug it back in':'Pull the plug'); write($('.f-p',s),off?SAY.open.off:SAY.open.on); wire.power();
      }
      b.onclick=turn;
    })();

    // ======================================================== 1. pull: four ways to write the minutes
    (function(){
      var st=$('.f-wires .f-st'), P=A('.f-wi path'), B=A('.f-pg'), li=$('.f-li'), run=null, wait=0, mend=0, seen=false, M=SAY.wires;
      function live(){ return cut.indexOf(0); }
      function lay(){
        var w=st.clientWidth, h=st.clientHeight, c=w/2, m=h/2; if(!w) return;
        B.forEach(function(b,i){ var x=w*(.125+.25*i), g=$('.f-pl',b).clientHeight/2-1, u=m-g, v=u-14;          // the last bit is straight, for the plug to slide back on
          P[2*i].setAttribute('d','M'+c+' 0C'+c+' '+v*.7+' '+x+' '+v*.3+' '+x+' '+v+'V'+u); P[2*i+1].setAttribute('d','M'+x+' '+(m+g)+'V'+(h-v)+'C'+x+' '+(h-v*.3)+' '+c+' '+(h-v*.7)+' '+c+' '+h); });
      }
      function show(){ var k=live(); B.forEach(function(b,i){ b.classList.toggle('f-out',!!cut[i]); b.classList.toggle('f-on',i===k); P[2*i].classList.toggle('f-on',i===k); P[2*i+1].classList.toggle('f-on',i===k); if(i===k) $('.f-wi').append(P[2*i],P[2*i+1]); }); }
      // the light falls through the first way that is still whole
      function fall(){
        clearTimeout(wait); if(quiet||!li.animate) return; if(run) run.cancel(); run=null;
        var k=live(); if(!seen||k<0) return;
        var f=[0,1].map(function(n){ var p=P[2*k+n], L=p.getTotalLength(), o=[], j, q; for(j=0;j<=14;j++){ q=p.getPointAtLength(L*j/14); o.push({transform:'translate('+q.x.toFixed(1)+'px,'+q.y.toFixed(1)+'px)',opacity:1}); } return o; });
        run=li.animate(f[0].concat(f[1]),{duration:3200,easing:'cubic-bezier(.4,.1,.6,.9)'}); run.onfinish=function(){ wait=later(fall,1100); };
      }
      function turn(i,self){
        var was=live(), n, b=B[i]; cut[i]=cut[i]?0:1; n=live(); show(); wire.power();
        b.setAttribute('aria-pressed',!!cut[i]); b.setAttribute('aria-label',b.getAttribute('aria-label').replace(cut[i]?'Cut':'Mend',cut[i]?'Mend':'Cut'));
        say('wires',was<0?(self?M.mend:M.back):n<0?M.dark:cut[i]&&n!==was?M.next[n]:M.idle);
        clearTimeout(mend); if(n<0) mend=later(function(){ turn(0,true); },MEND);
        if(n!==was){ if(run) run.cancel(); clearTimeout(wait); wait=later(fall,450); }
      }
      B.forEach(function(b,i){ b.onclick=function(){ turn(i); }; });
      if(window.IntersectionObserver){ var io=new IntersectionObserver(function(l){ seen=l[l.length-1].isIntersecting; fall(); },{threshold:.4}); io.observe(st); watching.push(io); }
      resize(st,lay); lay(); show();
    })();

    // ======================================================== 2. rub: looking busy
    (function(){
      var gl=$('.f-gl'), cv=$('canvas',gl), g=cv.getContext('2d'), tr=[], raf=0, way=0, k=Math.min(2,devicePixelRatio||1);
      function fit(){ cv.width=cv.clientWidth*k; cv.height=cv.clientHeight*k; g.setTransform(k,0,0,k,0,0); g.lineCap=g.lineJoin='round'; }
      function nope(){ say('busy',SAY.busy.no); }
      // the streak of a finger on glass, gone after a second
      function paint(t){
        raf=0; tr=tr.filter(function(p){ return t-p[2]<1200; }); g.clearRect(0,0,cv.clientWidth,cv.clientHeight);
        // each piece is paler and thinner the older it is, and never see-through, so that crossings leave no knots
        for(var i=1;i<tr.length;i++){
          if(tr[i][2]-tr[i-1][2]>140) continue; var a=1-(t-tr[i][2])/1200;
          g.strokeStyle='rgb('+[252-46*a,254-26*a,255-9*a].map(Math.round)+')'; g.lineWidth=30*a;
          g.beginPath(); g.moveTo(tr[i-1][0],tr[i-1][1]); g.lineTo(tr[i][0],tr[i][1]); g.stroke();
        }
        if(tr.length&&!dead) raf=requestAnimationFrame(paint);
      }
      // a mouse on its way past is not wiggling, so what counts is the way it makes without a pause
      gl.addEventListener('pointermove',function(e){
        var r=gl.getBoundingClientRect(), t=performance.now(), p=[e.clientX-r.left,e.clientY-r.top,t], l=tr[tr.length-1];
        way=l&&t-l[2]<140?way+Math.hypot(p[0]-l[0],p[1]-l[1]):0;
        tr.push(p); if(!quiet&&!raf) raf=requestAnimationFrame(paint); if(quiet&&tr.length>2) tr.shift();
        if(way>(e.pointerType==='mouse'?1100:320)) nope();
      });
      gl.onclick=nope;
      resize(cv,fit); fit();
    })();

    // ======================================================== 3. buy: the flat that's sold
    $('.f-fl').onclick=function(e){
      var b=e.target.closest('button'), sold=b&&b.classList.contains('f-gone'); if(!b) return;
      say('flat',sold?SAY.flat.sold:SAY.flat.free);
      if(sold&&!quiet&&b.animate) b.animate([0,-5,5,-3,3,0].map(function(x){ return {transform:'translateX('+x+'px)'}; }),{duration:460,easing:'ease-out'});
    };

    // ======================================================== 4. switch off: the document without its model
    (function(){
      var s=$('.f-rag'), sw=$('.f-sw'), a=$('.f-qa b'), on=true;
      a.textContent='Q3 did, with 78 leads.';
      sw.onclick=function(){ on=!on; sw.setAttribute('aria-checked',on); s.classList.toggle('f-lit',!on); write(a,on?'Q3 did, with 78 leads.':'Q3. 78.'); say('rag',on?SAY.rag.on:SAY.rag.off); };
    })();

    // the one that is taped down gives way a little, and no more
    (function(){ var b=$('.f-tp'), n=0; b.onclick=function(){ n++; write($('span',b),SAY.tape[Math.min(n,2)]); if(!quiet&&b.animate) b.animate([0,-2,2,-1,0].map(function(x){ return {transform:'rotate('+x+'deg)'}; }),{duration:420}); }; })();

    wire.size(); resize(box,wire.size); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead) wire.size(); });
    return {size:wire.size,frame:wire.frame,kill:function(){ dead=true; timers.forEach(clearTimeout); watching.forEach(function(o){ o.disconnect(); }); }};
  }

  BODIES.f={n:'Break it gently',d:'Body d with room to breathe. Four small models, one gesture each.',html:html,init:init};
})();

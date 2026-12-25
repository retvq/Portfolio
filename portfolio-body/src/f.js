// Body f, "Break it gently": body d with room to breathe.
// One thin wire runs down the page and one light goes down it with the reader. On its way it passes four small
// models, one on a screen, each with one gesture: pull, rub, buy, switch off. Everything else is a sentence.
(function(){
  var quiet=Covers.quiet, TOUCH=matchMedia('(hover:none)').matches;

  // ---------------------------------------------------------------- the words
  var SAY={
    open:{start:'Start with the plug. Pull it.',off:'There goes the headline. It had no backup.',on:'And it’s back. The rest is sturdier.'},
    // who takes over when the ones before are cut
    wires:{start:'Pull a plug.',next:['','Parakeet took over.','Deepgram took over.','Whisper took over. Last one.'],idle:'It didn’t even notice.',dark:'All four? Fair enough.',back:'And we’re back.'},
    busy:{start:TOUCH?'Rub the glass.':'Wiggle your mouse in here.',no:['Nice try. Still zero.','Still zero.','Your wrist is working hard.']},
    flat:{start:'Buy a blue one.',sold:['{n} is sold. It won’t let you.','Also sold.','You have a gift for these.'],free:'{n} is free. That one’s yours.'},
    rag:{start:'Flip it.',off:'Shorter. Same answer.',on:'Chatty again.'},
    tape:['Not yet','Still no','No'],
    end:{none:'You didn’t touch a thing. Good manners.',one:'You had one go. It all still works.',more:'You had {n} goes. It all still works.',
      main:'You left the headline off. I’ll get it.',dark:'You cut all four wires. That one did stop.'}
  };
  // the flats of four floors, s sold and a free
  var FLATS={14:'sas',13:'ssa',12:'sss',11:'ass'};

  // ---------------------------------------------------------------- small drawings
  // a plug in its socket, lying or standing. The class "f-out" on a parent pulls them apart
  function plug(up){
    return '<svg class="f-pl" viewBox="'+(up?'0 0 48 120':'0 0 120 48')+'" aria-hidden="true"><g'+(up?' transform="translate(48 0) rotate(90)"':'')+'>'+
      '<g class="f-pa"><path class="f-cord" d="M0 24H16"/><path class="f-pin" d="M44 17.500H62M44 30.500H62"/><path class="f-case" d="M25 11.500H42a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7H25a11 11 0 0 1-11-11v-3a11 11 0 0 1 11-11z"/></g>'+
      '<g class="f-pb"><path class="f-cord" d="M102 24H120"/><path class="f-case" d="M54 7H88a14 14 0 0 1 14 14v6a14 14 0 0 1-14 14H54a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z"/></g></g></svg>';
  }
  // n points the wire goes through on its way into a section. Where they lie is decided in f.css
  function via(n){ var o='', i; for(i=1;i<=n;i++) o+='<i class="f-v f-v'+i+'" data-w="via" aria-hidden="true"></i>'; return o; }
  function head(a,b){ return a+' <em class="sc">'+b+'</em>'; }

  // one model: a headline, one line that opens the story, and a window in its sky. The wire swings through the air above it
  function model(k,id,h,line,sky,title,stage,note,foot){
    return '<section class="f-s f-'+k+'">'+via(2)+
      '<div class="f-t"><h3 class="f-h rv">'+h+'</h3><p class="f-p rv" style="--d:.1s"><button data-story="'+id+'">'+line+Site.ico.arr+'</button></p></div>'+
      '<div class="f-m">'+sky+'<div class="win f-win" data-w="win"><div class="bar"><s></s><s></s><s></s><b>'+title+'</b>'+(note?'<small>'+note+'</small>':'')+'</div>'+
      '<div class="scr"><div class="f-st">'+stage+'</div><div class="f-say"><p aria-live="polite">'+SAY[k].start+'</p>'+(foot||'')+'</div></div></div></div></section>';
  }

  // ---------------------------------------------------------------- the four stages
  function stWires(){
    return '<svg class="f-wi" aria-hidden="true">'+[0,1,2,3].map(function(){ return '<path/><path/>'; }).join('')+'</svg><u class="f-li"></u>'+
      ['Teams','Parakeet','Deepgram','Whisper'].map(function(n,i){ return '<button class="f-pg" style="left:'+(12.5+25*i)+'%" aria-pressed="false" aria-label="Unplug '+n+'">'+plug(1)+'</button>'; }).join('');
  }
  function stBusy(){ return '<button class="f-gl"><canvas></canvas><b>0</b><span>seconds of work</span></button>'; }
  function stFlat(){
    return '<div class="f-fl">'+Object.keys(FLATS).reverse().map(function(f){
      return FLATS[f].split('').map(function(s,u){ var n=f+'0'+(u+1); return '<button class="'+(s==='s'?'f-gone':'f-free')+'" data-n="'+n+'" aria-label="Flat '+n+', '+(s==='s'?'sold':'free')+'"></button>'; }).join(''); }).join('')+'</div>';
  }
  function stRag(){ return '<div class="f-qa"><p>Which quarter brought the most leads?</p><b aria-live="polite"></b></div>'; }

  // ---------------------------------------------------------------- the page
  function html(){
    return '<div class="f-page"><svg class="f-w" aria-hidden="true"></svg><u class="f-dot"></u>'+

    '<section class="f-o" id="work" data-off="0"><h2 class="f-big"><span class="rv">Go on,</span> <em class="sc rv" style="--d:.1s">break it</em></h2>'+
      '<button class="f-one" data-w="plug" aria-pressed="false" aria-label="Pull the plug">'+plug()+'</button><p class="f-p" aria-live="polite">'+SAY.open.start+'</p></section>'+

    model('wires','meetingiq',head('Cut a wire.','Cut three.'),'MeetingIQ still takes notes',Site.sky('white',1),'MeetingIQ',stWires())+
    model('busy','utilpulse',head('Try to','look busy'),'UtilPulse only counts work',Site.sky('day',1),'UtilPulse',stBusy())+

    '<section class="f-a" id="approach" data-off="0">'+via(1)+'<div class="f-t"><h2 class="f-h rv">Hardest part first.</h2>'+
      '<p class="f-p rv" style="--d:.1s"><button data-story="utildraw">UtilDraw taught me that'+Site.ico.arr+'</button></p></div></section>'+

    model('flat','crm',head('Buy a flat','that’s been sold'),'The CRM I built won’t let you',Site.sky('gold',0),'Real estate CRM',stFlat(),'sample data')+
    model('rag','rag',head('Take away','its AI'),'The RAG answers anyway',Site.sky('dawn',0)+Site.sky('night',0,'f-nt'),'Multi-modal RAG',stRag(),'sample data','<button class="f-sw" role="switch" aria-checked="true" aria-label="AI"><i></i></button>')+

    '<section class="f-n">'+via(1)+'<div class="f-t"><h2 class="f-h rv">Please don’t break this one.</h2><p class="f-p rv" style="--d:.1s">I’m on-site at L&amp;T Finance for Utilitarian Labs. It’s early days.</p></div>'+
      '<button class="f-tp" data-w="tape">'+plug()+'<span>'+SAY.tape[0]+'</span></button>'+via(1).replace('f-v1','f-v3')+'</section>'+

    '<section class="f-l">'+via(2)+'<div class="f-t"><h2 class="f-h rv">These you can’t break.</h2>'+
      '<ul class="f-p rv" style="--d:.1s"><li><button data-story="sih">Smart India Hackathon, won'+Site.ico.arr+'</button></li><li>Smart Agro, the other national win</li><li><button data-story="devhack">DevHack, co-founded'+Site.ico.arr+'</button></li>'+
      '<li>Microsoft Season of AI, spoke twice</li><li>Three IEEE conferences, hosted</li></ul></div></section>'+

    '<section class="f-e"><span class="f-hang" data-w="end">'+plug(1)+'</span><h2 class="f-h rv">'+head('What keeps breaking','at your place?')+'</h2><p class="f-p"></p></section></div>';
  }

  // ---------------------------------------------------------------- everything that moves
  function init(R){
    function $(q,e){ return (e||R).querySelector(q); }
    function A(q,e){ return [].slice.call((e||R).querySelectorAll(q)); }
    var box=$('.f-page'), dead=false, timers=[], watching=[];
    var goes=0, off=false, cut=[0,0,0,0];                 // what the visitor did: goes in all, the headline is out, which wires are
    function later(f,ms){ var h=setTimeout(function(){ if(!dead) f(); },ms); timers.push(h); return h; }
    function dark(){ return cut[0]+cut[1]+cut[2]+cut[3]===4; }
    // new words fade in where the old ones were
    function write(e,t){ if(e.textContent===t) return; e.textContent=t; if(!quiet&&e.animate) e.animate([{opacity:0},{opacity:1}],{duration:500,easing:'ease-out'}); }
    function say(k,t){ write($('.f-'+k+' .f-say p'),t); }
    function resize(e,f){ if(!window.ResizeObserver) return; var o=new ResizeObserver(f); o.observe(e); watching.push(o); }
    // the last line of the page sums it up
    function tell(){ goes++; sum(); }
    function sum(){ $('.f-e .f-p').textContent=off?SAY.end.main:dark()?SAY.end.dark:!goes?SAY.end.none:goes===1?SAY.end.one:SAY.end.more.replace('{n}',goes); }

    // ======================================================== the wire, and the light that goes down it with the reader
    var wire=(function(){
      var svg=$('.f-w'), dot=$('.f-dot'), runs=[], at=null, N=90;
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
        function stop(){ runs.push({d:path,y0:y0,y1:p[1]}); }
        A('[data-w]').forEach(function(e,i){
          var r=e.getBoundingClientRect(), l=r.left-B.left, t=r.top-B.top, c=l+r.width/2, m=t+r.height/2, k=e.dataset.w;
          if(k==='plug'){ start([-10,m+26],[1,0],m-260); to([l-24,m],[1,0]); on([l,m]); stop(); start([l+r.width,m],[1,0]); on([l+r.width+24,m]); }        // in from the left edge of the page, out on the right
          else if(k==='tape'){ var s=p[0]>c?1:-1; to([c+s*(r.width/2),m],[-s,0]); stop(); start([c-s*(r.width/2),m],[-s,0]); }      // from whichever side the wire comes
          else if(k==='win'){ var w=getComputedStyle(e); to([l+r.width*w.getPropertyValue('--w-in'),t+26],D); stop(); start([l+r.width*w.getPropertyValue('--w-out'),t+r.height-26],D); }      // it ends a little inside, so that the light is out of sight there
          else if(k==='end'){ to([c,t+2],D); stop(); }
          else if(getComputedStyle(e).display!=='none') to([c,m],D);
        });
        svg.innerHTML=runs.map(function(r){ return '<path class="f-sh" d="'+r.d+'"/><path class="f-co" d="'+r.d+'"/>'; }).join('');
        A('.f-co',svg).forEach(function(e,i){ var r=runs[i], L=e.getTotalLength(), j, q; r.e=e; r.p=[]; if(quiet) return; for(j=0;j<=N;j++){ q=e.getPointAtLength(L*j/N); r.p.push([q.x,q.y]); } });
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
      var s=$('.f-o'), b=$('.f-one');
      b.onclick=function(){ off=!off; s.classList.toggle('f-out',off); b.setAttribute('aria-pressed',off); b.setAttribute('aria-label',off?'Plug it back in':'Pull the plug'); write($('.f-p',s),off?SAY.open.off:SAY.open.on); wire.power(); if(off) tell(); else sum(); };
    })();

    // ======================================================== 1. pull: four ways to write the minutes
    (function(){
      var st=$('.f-wires .f-st'), P=A('.f-wi path'), B=A('.f-pg'), li=$('.f-li'), run=null, wait=0, seen=false, M=SAY.wires;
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
      B.forEach(function(b,i){ b.onclick=function(){
        var was=live(), n; cut[i]=cut[i]?0:1; n=live(); show(); wire.power();
        b.setAttribute('aria-pressed',!!cut[i]); b.setAttribute('aria-label',b.getAttribute('aria-label').replace(cut[i]?'Unplug':'Plug in',cut[i]?'Plug in':'Unplug'));
        say('wires',!cut[i]?M.back:n<0?M.dark:n===was?M.idle:M.next[n]); if(cut[i]) tell(); else sum();
        if(n!==was){ if(run) run.cancel(); clearTimeout(wait); wait=later(fall,450); }
      }; });
      if(window.IntersectionObserver){ var io=new IntersectionObserver(function(l){ seen=l[l.length-1].isIntersecting; fall(); },{threshold:.4}); io.observe(st); watching.push(io); }
      resize(st,lay); lay(); show();
    })();

    // ======================================================== 2. rub: looking busy
    (function(){
      var gl=$('.f-gl'), cv=$('canvas',gl), g=cv.getContext('2d'), tr=[], raf=0, way=0, n=0, rubbed=0, k=Math.min(2,devicePixelRatio||1), M=SAY.busy;
      function fit(){ cv.width=cv.clientWidth*k; cv.height=cv.clientHeight*k; g.setTransform(k,0,0,k,0,0); g.lineCap=g.lineJoin='round'; }
      function nope(){ say('busy',M.no[Math.min(n++,2)]); tell(); }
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
      gl.addEventListener('pointermove',function(e){
        var r=gl.getBoundingClientRect(), t=performance.now(), p=[e.clientX-r.left,e.clientY-r.top,t], l=tr[tr.length-1];
        if(l&&t-l[2]<140) way+=Math.hypot(p[0]-l[0],p[1]-l[1]);
        tr.push(p); if(!quiet&&!raf) raf=requestAnimationFrame(paint); if(quiet&&tr.length>2) tr.shift();
        if(way>(n?1500:320)){ way=0; rubbed=t; nope(); }
      });
      gl.onclick=function(){ if(performance.now()-rubbed>900) nope(); };
      resize(cv,fit); fit();
    })();

    // ======================================================== 3. buy: the flat that's sold
    (function(){
      var n=0, M=SAY.flat;
      $('.f-fl').onclick=function(e){
        var b=e.target.closest('button'); if(!b) return; A('.f-fl button').forEach(function(x){ x.classList.toggle('f-on',x===b); });
        if(b.classList.contains('f-free')){ say('flat',M.free.replace('{n}',b.dataset.n)); return; }
        say('flat',M.sold[Math.min(n++,2)].replace('{n}',b.dataset.n)); tell();
        if(!quiet&&b.animate) b.animate([0,-5,5,-3,3,0].map(function(x){ return {transform:'translateX('+x+'px)'}; }),{duration:460,easing:'ease-out'});
      };
    })();

    // ======================================================== 4. switch off: the document without its model
    (function(){
      var s=$('.f-rag'), sw=$('.f-sw'), a=$('.f-qa b'), on=true;
      a.textContent='Q3 did, with 78 leads.';
      sw.onclick=function(){ on=!on; sw.setAttribute('aria-checked',on); s.classList.toggle('f-lit',!on); write(a,on?'Q3 did, with 78 leads.':'Q3. 78.'); say('rag',on?SAY.rag.on:SAY.rag.off); if(!on) tell(); };
    })();

    // the one that is taped down gives way a little, and no more
    (function(){ var b=$('.f-tp'), n=0; b.onclick=function(){ n++; write($('span',b),SAY.tape[Math.min(n,2)]); if(!quiet&&b.animate) b.animate([0,-2,2,-1,0].map(function(x){ return {transform:'rotate('+x+'deg)'}; }),{duration:420}); }; })();

    sum(); wire.size(); resize(box,wire.size); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead) wire.size(); });
    return {size:wire.size,frame:wire.frame,kill:function(){ dead=true; timers.forEach(clearTimeout); watching.forEach(function(o){ o.disconnect(); }); }};
  }

  BODIES.f={n:'Break it gently',d:'Body d with room to breathe. Four small models, one gesture each.',html:html,init:init};
})();

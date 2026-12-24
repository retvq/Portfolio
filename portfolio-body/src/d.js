// Body d, "Go on, break it".
// In a sentence: don't read about my work, try to break it.
// Five working models sit on their monitors in their own painted skies. One cable runs down the page
// and carries a pulse from one to the next. Everything the visitor does is counted, and handed back
// to them as a damage report near the end.
(function(){
  var OK=Covers.OK, NO=Covers.NO, quiet=Covers.quiet;

  // ---------------------------------------------------------------- the words
  // Most of them come from COPY.d in data.js. The few below belong to things only this page has:
  // the big plug on the first screen, the pile of flowchart blocks and the switch on the wall.
  var TOUCH=matchMedia('(hover:none)').matches;                                 // no mouse: other words for the same model
  var C=COPY.d, X={
    plug:{ start:'Start with this one. Pull it.', off:'There goes the headline. It had no backup.', on:'And it’s back. The next five put up more of a fight.',
      only:['You took out one headline, and then you put it back.','You took out the headline and left it off. The other five have backups.'] },
    draw:{ h:['Make it','too big'], ask:['Draw me','a sale','a first week','a refund'], p:'You say it once and it draws three. Pick your favourite, then keep piling on until it slows down.',
      pile:['A hundred more. Now drag a block.','Still smooth. Drag something.','Only the part on screen stays awake.','You’re enjoying this.','That’s a wall now, and every block still moves.'], end:'Fine, you win on size. You can still move every block.', stop:'Somebody has to read it, you know.', drag:'{n} blocks. You moved one, so it redrew one.', add:'Pile on 100 more' },
    pile:{ w:['block piled on','blocks piled on'], fate:'It only redraws the one you move.', line:['piled on {n} block','piled on {n} blocks'] },
    fact:{ meetingiq:'90+ meetings so far', utilpulse:'About 100 daily users', crm:'Client project', rag:'Open source', utildraw:'Solo build' },
    seen:[['key',['key pressed','keys pressed'],1],['move',TOUCH?['second of rubbing','seconds of rubbing']:['second of mouse','seconds of mouse'],0],['fake',['click by a script','clicks by a script'],0]],
    lane1:'No Teams? The laptop does it, and the audio stays there.',
    ragStart:'Ask it something. Then flip the switch.',
    tape:{ b:'Not yet', no:['It’s taped down. It’s early days.','Still taped.','You really don’t listen, do you?'] },
    spare:'The big cable is dead, by the way. This button has its own.'
  };
  var MODEL={ wires:'meetingiq', busy:'utilpulse', flat:'crm', rag:'rag', draw:'utildraw' };
  function fill(t,o){ return t.replace(/\{(\w+)\}/g,function(m,k){ return o[k]; }); }
  function num(n){ return n.toLocaleString('en-IN'); }
  function form(two,n){ return fill(two[n===1?0:1],{n:num(n)}); }
  // a heading: the plain part, then the script part
  function H(h,br){ return h[0]+(br?'<br>':' ')+'<em class="sc">'+h[1]+'</em>'; }
  function work(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }

  // ---------------------------------------------------------------- small drawings
  // the plug and its socket; class "out" on any parent pulls them apart
  function plug(){
    return '<svg class="br-pl" viewBox="0 0 120 48" aria-hidden="true">'+
      '<g class="pa"><path class="cb" d="M0 24H20"/><path class="pin" d="M44 17.500H64M44 30.500H64"/><path class="bd" d="M24 11H41a8 8 0 0 1 8 8v10a8 8 0 0 1-8 8H24a11 11 0 0 1-11-11v-4a11 11 0 0 1 11-11z"/><path class="br-hl" d="M24 16.500H39"/></g>'+
      '<g class="pb"><path class="cb" d="M100 24H120"/><path class="bd" d="M54 6H88a14 14 0 0 1 14 14v8a14 14 0 0 1-14 14H54a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z"/><path class="br-hl" d="M58 12H87"/></g></svg>';
  }
  var hand='<svg class="br-cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8.200-6.300 1.600-3.200 5.900z"/></svg>';

  // a monitor: title bar, the stage the model lives on, and one line where the model talks back
  function monitor(t,note,stage,cls){
    return '<div class="win br-win '+(cls||'')+'"><div class="bar"><s></s><s></s><s></s><b>'+t+'</b><small>'+note+'</small></div>'+
      '<div class="scr"><div class="br-st">'+stage+'</div><p class="br-say"><i></i><span aria-live="polite"></span></p></div></div>';
  }
  // one model's screen: the dare, what the thing is, and its monitor in its sky
  function model(k,kind,n,sky,win,extra){
    var id=MODEL[k], c=k==='draw'?X.draw:C.projects[id], p=work(id);
    return '<section class="br-s br-k'+kind+' q-'+k+'" data-toy="'+k+'">'+
      '<h3 class="br-h rv">'+H(c.h,kind!=='w')+'</h3>'+
      '<div class="br-t"><p class="br-p rv" style="--d:.08s"><b>'+p.n+'.</b> '+(TOUCH&&c.tp||c.p)+'</p>'+
      '<p class="br-f rv" style="--d:.14s"><span>'+X.fact[id]+'</span><button data-story="'+p.id+'">'+(c.more||C.more)+Site.ico.arr+'</button></p></div>'+
      '<div class="br-m">'+Site.sky(sky,n)+(extra||'')+win+'</div></section>';
  }

  // ---------------------------------------------------------------- the five stages
  function stWires(){
    return '<div class="br-wi-o"><svg class="br-wi-c" aria-hidden="true"></svg><div class="br-wi-a">'+C.projects.meetingiq.start+'</div><div class="br-wi-r">'+
      C.projects.meetingiq.lanes.map(function(n,i){
        return '<div class="br-wi-l" data-i="'+i+'"><span>'+n.replace(/(,.*)/,'<small>$1</small>')+'</span><button aria-pressed="false" aria-label="Unplug '+n+'">'+plug()+'</button></div>'; }).join('')+
      '</div><div class="br-wi-b"><b>0</b><span>'+C.projects.meetingiq.sent[1]+'</span><em></em></div><u class="br-wi-d"></u></div>';
  }
  function stBusy(){
    return '<div class="br-bu-o"><div class="br-bu-c"><p>'+C.projects.utilpulse.total+'</p><b>0</b><span>'+C.projects.utilpulse.sec[1]+'</span><ol class="br-bu-e" aria-hidden="true"></ol></div><ul class="br-bu-l">'+X.seen.map(function(r){ return '<li class="'+r[0]+'"><b>0</b><span>'+r[1][1]+'</span><u>'+(r[2]?OK:NO)+'</u></li>'; }).join('')+'</ul>'+
      '<div class="br-bu-k">'+['W','O','R','K'].map(function(k){ return '<button data-k="'+k+'">'+k+'</button>'; }).join('')+
      '<button class="br-bu-f" role="switch" aria-checked="false"><i></i><span>'+C.projects.utilpulse.fake+'</span></button></div></div>';
  }
  var FLOOR={16:'ssah',15:'sass',14:'saha',13:'assa',12:'ssas',11:'hsss',10:'sass',9:'sssa'}, STATE={s:'Sold',a:'Available',h:'Held'};
  function stFlat(){
    var o='',f,u;
    for(f=16;f>8;f--){ o+='<div class="br-fl-r"><b>'+f+'</b>'; for(u=0;u<4;u++) o+='<button class="'+FLOOR[f][u]+'" data-f="'+f+'" data-u="'+u+'" aria-label="Flat '+f+'0'+(u+1)+', '+STATE[FLOOR[f][u]].toLowerCase()+'"></button>'; o+='</div>'; }
    return '<div class="br-fl-o"><div class="br-fl-t">'+o+'<p class="br-fl-k"><span class="s">sold</span><span class="h">held</span><span class="a">free</span></p></div><div class="br-fl-p"></div></div>';
  }
  function stRag(){
    return '<div class="br-do-o"><div class="br-do-d"><p class="t"></p><p></p><p style="width:88%"></p>'+
      '<table><tr><td></td><td>Q1</td><td>Q2</td><td>Q3</td></tr><tr data-r="1"><td>Leads</td><td>41</td><td>52</td><td>78</td></tr><tr data-r="2"><td>Closed</td><td>9</td><td>12</td><td>21</td></tr></table>'+
      '<div class="br-do-c"><i style="height:52%"><b>Q1</b></i><i style="height:66%"><b>Q2</b></i><i style="height:98%"><b>Q3</b></i></div></div>'+
      '<div class="br-do-a"><div class="br-do-q">'+C.projects.rag.qa.map(function(q,i){ return '<button data-q="'+i+'">'+q[0]+'</button>'; }).join('')+'</div><div class="br-do-r"></div></div></div>';
  }
  function stDraw(){
    return '<div class="br-ch-o"><div class="br-ch-q"><span>'+X.draw.ask[0]+'</span>'+X.draw.ask.slice(1).map(function(p,i){ return '<button data-p="'+i+'">'+p+'</button>'; }).join('')+'</div>'+
      '<div class="br-ch-v"></div><div class="br-ch-b" hidden><svg class="br-ch-e" aria-hidden="true"></svg><div class="br-ch-n"></div><div class="br-ch-m"><canvas></canvas></div></div>'+
      '<div class="br-ch-c" hidden><button class="br-ch-add">'+X.draw.add+'</button><button class="br-ch-bk">'+C.projects.utildraw.back+'</button><p class="br-ch-s"></p></div></div>';
  }

  // the switch on the wall next to the document model
  function SWITCH(){ return '<div class="br-do-w"><button class="br-do-s" role="switch" aria-checked="true" aria-label="Language model"><i></i></button><p>'+C.projects.rag.sw+'</p></div>'; }

  // the loose part that sits inside each line of "what the breakages taught me"
  var BIT={
    key:'<button class="br-ho-k" data-bit="key" aria-label="Press a key">W</button>',
    pile:'<button class="br-ho-b" data-bit="pile" aria-label="Pile on more blocks"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></button>',
    plug:'<button class="br-ho-p" data-bit="plug" aria-label="Pull or push the first plug">'+plug()+'</button>',
    go:'<button class="br-ho-g" data-bit="go" aria-label="Send it"><svg viewBox="0 0 64 44" aria-hidden="true"><rect x="3" y="3" width="58" height="38" rx="7"/><path d="M5 8l27 18L59 8"/></svg></button>'
  };

  // ---------------------------------------------------------------- the page
  function html(){
    var P=C.projects;
    function done(id){ var p=work(id); return '<article class="br-ha-a br-ha-'+id+'" data-id="'+id+'"><div class="br-ha-c" data-cover="'+id+'"></div><div class="br-ha-w"><h3>'+H(P[id].h)+'</h3><p class="br-ha-t" aria-live="polite"><b>'+p.n+'.</b> '+P[id].p+'</p><p class="br-ha-b"><button class="br-ha-x">Try anyway</button><button data-story="'+id+'">'+C.more.replace('How it really broke','What really happened')+Site.ico.arr+'</button></p></div></article>'; }
    function how(i,at,bit,word){ var h=C.how.items[i], k=h[0].indexOf(at), a=h[0].slice(0,k), z=h[0].slice(k); if(word){ z='<span class="br-vh">'+word+'</span>'+z.slice(word.length); } if(z.charAt(0)!==' '&&!word) z=' '+z; return '<li><h3 class="rv">'+a+BIT[bit]+z+'</h3><p class="rv" style="--d:.08s">'+h[1]+'</p></li>'; }
    return '<div class="br"><div class="br-ws" aria-hidden="true"></div>'+

    '<section class="br-i" id="work" data-off="0"><h2><span class="rv">'+C.open.h[0]+'</span> <em class="sc rv" style="--d:.1s">'+C.open.h[1]+'</em></h2><p class="br-ip rv" style="--d:.16s">'+C.open.p+'</p>'+
      '<div class="br-ig"><button class="br-gp" aria-pressed="false" aria-label="Pull the plug">'+plug()+'</button></div><p class="br-is" aria-live="polite">'+X.plug.start+'</p></section>'+

    model('wires','r',2,'white',monitor(P.meetingiq.win,'working model',stWires()))+
    model('busy','w',2,'day',monitor(P.utilpulse.win,'working model',stBusy()),'<canvas class="br-bu-t"></canvas><p class="br-bu-h"></p>')+
    model('flat','l',2,'gold',monitor(P.crm.win,'sample data',stFlat()))+
    model('rag','w',1,'white',monitor(P.rag.win,'sample data',stRag()),Site.sky('night',0,'br-do-n')+SWITCH())+
    model('draw','r',2,'dawn',monitor(P.utildraw.win,'sample data',stDraw()))+

    '<section class="br-n"><div class="br-ha-h"><h2 class="br-h rv">'+H(C.fixed.h)+'</h2><p class="br-p rv" style="--d:.08s">'+C.fixed.p+'</p></div>'+
      '<div class="br-ha-p">'+Site.sky('dusk',1)+'<div class="br-ha-n">'+Site.sky('night',0)+'</div>'+done('devhack')+done('sih')+'</div>'+
      '<dl class="br-ha-o rv"><dt>'+C.hacks.h.join(' ')+'</dt>'+C.hacks.items.map(function(h){ return '<dd><b>'+h[0]+'.</b> '+h[1]+'</dd>'; }).join('')+'</dl></section>'+

    '<section class="br-l" id="approach" data-off="0"><h2 class="br-h rv">'+H(C.how.h)+'</h2><ol>'+how(0,'counts','key')+how(1,'one first','pile')+how(2,'plug','plug','plug')+how(3,'early','go')+'</ol></section>'+

    '<section class="br-o"><div class="br-wh-w"><h2 class="br-h rv">'+H(C.who.h,1)+'</h2><p class="rv" style="--d:.08s">'+C.who.p+'</p></div>'+
      '<div class="br-wh-n rv"><button class="br-wh-x" aria-label="'+X.tape.b+'">'+plug()+'<span>'+X.tape.b+'</span></button><h3>'+C.now.h.join(' ')+'</h3><p>'+C.now.p+'</p><p class="br-wh-s" aria-live="polite"></p></div></section>'+

    '<section class="br-d"><div class="br-re-v"><h2 class="br-h"></h2><p class="br-re-s"></p><p class="br-re-b"><button class="br-re-g">'+C.report.none.b+'</button><button class="br-re-z">'+C.report.reset+'</button></p></div>'+
      '<div class="br-m">'+Site.sky('day',2)+'<div class="win br-win"><div class="bar"><s></s><s></s><s></s><b>'+C.report.h.join(' ')+'</b><small>live</small></div><div class="scr"><ul class="br-re-t"></ul></div></div></div></section>'+

    '<section class="br-e"><h2 class="br-h rv">'+H(C.end.h,1)+'</h2><p class="br-ip rv" style="--d:.08s">'+C.end.p+'</p>'+
      '<div class="br-en-c"><p class="br-en-b"><a class="br-en-m" href="mailto:'+ME.mail+'">'+C.end.mail+Site.ico.arr+'</a><span class="br-en-p">'+plug()+'</span></p><p class="br-en-n"></p><p class="br-en-r">'+ME.cv.map(function(c,i){ return '<a href="'+c[1]+'" target="_blank" rel="noopener">'+C.end.cv[i]+Site.ico.up+'</a>'; }).join('')+'</p></div></section></div>';
  }

  // ---------------------------------------------------------------- everything that moves
  function init(R){
    function $(q,e){ return (e||R).querySelector(q); }
    function A(q,e){ return [].slice.call((e||R).querySelectorAll(q)); }
    var box=$('.br'), dead=false, timers=[], vis={}, kills=[], reset=[];
    // what this visitor has done so far
    var T={cut:0,move:0,fake:0,key:0,sold:0,off:0,pick:0,pile:0}, SAY=C.say;
    // how things stand right now: the headline plug, all four wires, the language model, the fake clicker
    var main=false, down=false, brain=true, clicking=false;
    // and what the numbers alone can't tell: the headline was out once, all four were out once, which wires were ever cut,
    // the mouse was really wiggled and not just passing, something was tried at all, everything was put back
    var pulled=false, blackout=false, everCut={}, wiggled=false, touched=false, undone=false;

    function later(f,ms){ var h=setTimeout(function(){ if(!dead) f(); },ms); timers.push(h); return h; }
    function pause(ms){ return new Promise(function(ok){ later(ok,ms); }); }
    function say(t,x){ var s=$('[data-toy='+t+'] .br-say span'); if(s.textContent===x) return; s.textContent=x; if(!quiet){ s.classList.remove('br-go'); void s.offsetWidth; s.classList.add('br-go'); } }
    function lamp(t,on){ $('[data-toy='+t+'] .br-say').classList.toggle('dead',!on); }
    function used(t){ $('[data-toy='+t+']').classList.add('used'); touched=true; report(); }

    var io=window.IntersectionObserver&&new IntersectionObserver(function(l){ l.forEach(function(e){ vis[e.target._v]=e.isIntersecting; if(e.target._f) e.target._f(e.isIntersecting); }); },{threshold:.12});
    function watch(e,name,f){ e._v=name; e._f=f; if(io) io.observe(e); else { vis[name]=true; if(f) f(true); } }

    // short yellow strokes that fly off when something is pulled out
    function spark(at,n){
      if(quiet||!at.animate) return;
      for(var i=0;i<(n||8);i++){ (function(){
        var s=document.createElement('u'), a=(i/(n||8))*360+Math.random()*30, r=26+Math.random()*34; s.className='br-sp'; at.appendChild(s);
        s.animate([{transform:'rotate('+a+'deg) translateX(8px) scaleX(.2)',opacity:1},{transform:'rotate('+a+'deg) translateX('+r+'px) scaleX(1)',opacity:1,offset:.45},{transform:'rotate('+a+'deg) translateX('+(r+16)+'px) scaleX(.1)',opacity:0}],{duration:420+Math.random()*200,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=function(){ s.remove(); };
      })(); }
    }

    // ======================================================== the cable down the page
    var cab=(function(){
      var host=$('.br-ws'), segs=[];
      function mk(){ var e=document.createElement('div'); e.className='br-w'; e.innerHTML='<svg><path class="c1"/><path class="c2"/><path class="c3"/></svg><i></i>'; host.appendChild(e); var s={e:e,svg:$('svg',e),p:A('path',e),dot:$('i',e),an:null,on:false}; watch(e,'',function(v){ s.on=v; play(s); }); segs.push(s); return s; }
      function play(s){ if(!s.an) return; if(s.on&&s.live&&!quiet) s.an.play(); else s.an.pause(); s.dot.style.visibility=s.live&&!quiet?'':'hidden'; }
      function set(s,d,x0,y0,x1,y1){
        s.e.style.left=x0+'px'; s.e.style.width=(x1-x0)+'px'; s.e.style.top=y0+'px'; s.e.style.height=(y1-y0)+'px'; s.p.forEach(function(p){ p.setAttribute('d',d); });
        if(s.an) s.an.cancel(); s.an=null; if(quiet||!s.dot.animate) return;
        var L=s.p[1].getTotalLength(), n=Math.max(10,Math.min(60,Math.round(L/26))), k=[], T=L/430, rest=1.6, i, q;
        for(i=0;i<=n;i++){ q=s.p[1].getPointAtLength(L*i/n); k.push({transform:'translate('+q.x.toFixed(1)+'px,'+q.y.toFixed(1)+'px)',opacity:i===0||i===n?0:1,offset:(i/n)*T/(T+rest)}); }
        k.push({transform:k[n].transform,opacity:0,offset:1}); s.an=s.dot.animate(k,{duration:(T+rest)*1000,iterations:Infinity,delay:segs.indexOf(s)*300}); s.an.pause(); play(s);
      }
      function size(){
        var B=box.getBoundingClientRect(), w=B.width, slim=getComputedStyle(box).getPropertyValue('--slim').trim()==='1', S=[], i;
        function at(q,fx,side){ var r=(typeof q==='string'?$(q):q).getBoundingClientRect(); return [r.left-B.left+r.width*fx,(side==='b'?r.bottom:side==='m'?r.top+r.height/2:r.top)-B.top]; }
        // 0: from the left edge into the big plug, and from its socket down into the first monitor
        var g=$('.br-gp'), a=at(g,.12,'m'), b=at(g,.88,'m'), M=A('.br-s .br-win');
        S.push(['M-12 '+(a[1]+26)+' C'+(a[0]*.35)+' '+(a[1]+34)+' '+(a[0]*.55)+' '+a[1]+' '+a[0]+' '+a[1]]);
        var IN=slim?[.84,.84,.84,.84,.84]:[.5,.36,.62,.52,.5], OUT=slim?[.84,.84,.84,.84,.84]:[.36,.4,.3,.6,.5];
        var c=at(M[0],IN[0],'t'), lane=w-15;
        if(slim) S.push(['M'+b[0]+' '+b[1]+' C'+(b[0]+40)+' '+b[1]+' '+lane+' '+(b[1]-6)+' '+lane+' '+(b[1]+60)+' L'+lane+' '+(c[1]-90)+drop([lane,c[1]-90],c)]);
        else S.push(['M'+b[0]+' '+b[1]+' C'+(b[0]+(c[0]-b[0])*.75)+' '+b[1]+' '+c[0]+' '+(b[1]+20)+' '+c[0]+' '+c[1]]);
        function drop(p,q){ var k=(q[1]-p[1])*.55; return ' C'+p[0].toFixed(1)+' '+(p[1]+k).toFixed(1)+' '+q[0].toFixed(1)+' '+(q[1]-k).toFixed(1)+' '+q[0].toFixed(1)+' '+q[1].toFixed(1); }
        function hop(p,q,mid){ // slim: swing out to the margin, run past the words, swing back in
          if(slim){ var o=[lane,p[1]+92], n=[lane,q[1]-92]; return ['M'+p[0]+' '+p[1]+drop(p,o)+' C'+(lane-5)+' '+(o[1]+(n[1]-o[1])*.33)+' '+(lane+5)+' '+(o[1]+(n[1]-o[1])*.66)+' '+n[0]+' '+n[1]+drop(n,q)]; }
          return ['M'+p[0].toFixed(1)+' '+p[1].toFixed(1)+(mid?drop(p,mid)+drop(mid,q):drop(p,q))]; }
        // 2 to 5: from each model to the next
        for(i=1;i<5;i++){ var p=at(M[i-1],OUT[i-1],'b'), q=at(M[i],IN[i],'t'), sec=M[i].closest('.br-s'), wide=!slim&&sec.classList.contains('br-kw');
          if(wide) q[0]=Math.max(q[0],$('.br-h em',sec).getBoundingClientRect().right-B.left+66);   // past the end of the heading
          S.push(hop(p,q,wide?[q[0],sec.getBoundingClientRect().top-B.top]:null)); }
        // 6: out of the last model and left hanging: nothing after it needs power
        var h=at('.br-n',slim?(w-34)/w:0,'t'), l=at(M[4],OUT[4],'b'); h[1]+=slim?74:96; if(!slim) h[0]=at('.br-ha-h .br-p',0,'t')[0]-40;   // just left of the words, never through them
        var out=[lane,l[1]+92]; S.push(['M'+l[0]+' '+l[1]+(slim?drop(l,out)+drop(out,h):drop(l,h))]); $('.br-hp').style.transform='translate('+h[0]+'px,'+h[1]+'px)';
        // 7: out of the damage report, round the words, and into the side of the button that writes to me
        var r=at('.br-d .br-win',slim?.84:.72,'b'), e=at('.br-en-p',1,'m'), hr=document.createRange(); hr.selectNodeContents($('.br-e h2')); var he=hr.getBoundingClientRect().right-B.left, ex=slim?lane:Math.min(w-40,Math.max(e[0]+190,he+60));
        S.push(['M'+r[0]+' '+r[1]+drop(r,[ex,e[1]-230])+' C'+ex+' '+(e[1]-80)+' '+(ex-(ex-e[0])*.1)+' '+e[1]+' '+e[0]+' '+e[1]]);
        // 8: from the switch on the wall to the monitor it feeds
        var x=at('.br-do-w',slim?.5:0,slim?'b':'m'), y=slim?[x[0],at('.q-rag .br-win',.5,'t')[1]]:at('.q-rag .br-win',1,'m'), sag=Math.min(42,(x[0]-y[0])*.3);
        S.push(slim?['M'+x[0]+' '+x[1]+' L'+y[0]+' '+y[1]]:['M'+x[0]+' '+x[1]+' C'+(x[0]-sag)+' '+(x[1]+50)+' '+(y[0]+sag)+' '+(y[1]+54)+' '+y[0]+' '+y[1]]);
        while(segs.length<S.length) mk();
        S.forEach(function(d,i){ var s=segs[i]; s.svg.setAttribute('viewBox','0 0 10 10'); s.svg.removeAttribute('viewBox'); s.p[1].setAttribute('d',d[0]); var bb=s.p[1].getBBox(), x0=Math.floor(bb.x-20), y0=Math.floor(bb.y-20); set(s,shift(d[0],x0,y0),x0,y0,bb.x+bb.width+20,bb.y+bb.height+20); });
        power();
      }
      // paths are worked out in page positions; every piece is drawn in a box just big enough for it
      function shift(d,x0,y0){ var n=0; return d.replace(/-?\d+(\.\d+)?/g,function(v){ n++; return (+v-(n%2?x0:y0)).toFixed(1); }); }
      function power(){ segs.forEach(function(s,i){ s.live=i===8?brain:i===0||(!main&&(i===1||!down)); s.e.classList.toggle('dark',!s.live); play(s); }); box.classList.toggle('nopower',main||down); }
      var hp=document.createElement('div'); hp.className='br-hp'; hp.innerHTML=plug(); host.appendChild(hp);
      return {size:size,power:power};
    })();

    // ======================================================== the plug on the first screen
    (function(){
      var b=$('.br-gp'), n=$('.br-is'), sec=$('.br-i');
      function flip(){ main=!main; pulled=true; b.setAttribute('aria-pressed',main?'true':'false'); b.setAttribute('aria-label',main?'Plug it back in':'Pull the plug'); sec.classList.toggle('out',main); sec.classList.add('used'); if(main) spark($('.br-ig'),12); n.textContent=main?X.plug.off:X.plug.on; cab.power(); report(); }
      b.onclick=flip; reset.push(function(){ if(main) flip(); });
    })();

    // ======================================================== 1. four ways to write the minutes
    var wires=(function(){
      var o=$('.br-wi-o'), svg=$('.br-wi-c'), d=$('.br-wi-d'), L=A('.br-wi-l'), out=$('.br-wi-b b'), wd=$('.br-wi-b span'), wt=$('.br-wi-b em'), cut=[0,0,0,0], P=[], sent=0, waiting=0, an=null;
      var M=SAY.meetingiq;
      L.forEach(function(l,i){ svg.insertAdjacentHTML('beforeend','<path class="l'+i+' a"/><path class="l'+i+' b"/>'); });
      function rel(e){ var a=e.getBoundingClientRect(), b=o.getBoundingClientRect(); return {l:a.left-b.left,t:a.top-b.top,w:a.width,h:a.height,r:a.right-b.left,m:a.top-b.top+a.height/2}; }
      function lay(){
        var a=rel($('.br-wi-a')), b=rel($('.br-wi-b')); if(!a.w) return;
        P=L.map(function(l,i){ var k=rel($('button',l)), y=k.m, x0=k.l+k.w*.14, x1=k.r-k.w*.14, c0=(x0-a.r)*.62, c1=(b.l-x1)*.62,
            left='M'+(a.r-4)+' '+a.m+' C'+(a.r+c0)+' '+a.m+' '+(x0-c0)+' '+y+' '+x0+' '+y, right='M'+x1+' '+y+' C'+(x1+c1)+' '+y+' '+(b.l-c1)+' '+b.m+' '+(b.l+4)+' '+b.m;
          var pa=$('.l'+i+'.a',svg), pb=$('.l'+i+'.b',svg); pa.setAttribute('d',left); pb.setAttribute('d',right);
          function walk(p,n){ var T=p.getTotalLength(), q=[], j, z; for(j=0;j<=n;j++){ z=p.getPointAtLength(T*j/n); q.push([z.x,z.y]); } return q; }
          return {a:walk(pa,12),b:walk(pb,14)}; });
      }
      function go(pts,ms,ease){ return new Promise(function(ok){ var f=pts.map(function(p){ return {transform:'translate('+p[0].toFixed(1)+'px,'+p[1].toFixed(1)+'px)'}; }); if(an) an.cancel(); an=d.animate(f,{duration:ms,easing:ease||'linear',fill:'forwards'}); later(ok,ms); }); }
      function lit(i){ A('path',svg).forEach(function(p){ p.classList.toggle('on',p.classList.contains('l'+i)); }); L.forEach(function(l,j){ l.classList.toggle('on',i===j); }); }
      function first(){ for(var i=0;i<4;i++) if(!cut[i]) return i; return -1; }
      function done(){ sent++; out.textContent=sent; wd.textContent=C.projects.meetingiq.sent[sent===1?0:1]; if(!quiet&&out.animate) out.animate([{transform:'scale(1.25)'},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,1.3,.4,1)'}); }
      async function trip(fast){
        d.classList.add('on');
        for(var i=0;i<4;i++){
          await go(P[i].a,fast?150:cut[i]?300:420,'cubic-bezier(.4,0,.6,1)');
          if(dead) return;
          if(cut[i]){ L[i].classList.add('no'); await go(P[i].a.slice().reverse(),fast?120:240,'cubic-bezier(.3,0,.5,1)'); L[i].classList.remove('no'); continue; }
          await go([P[i].a[12]].concat(P[i].b),fast?190:520,'cubic-bezier(.3,0,.5,1)'); d.classList.remove('on'); done(); return;
        }
        d.classList.remove('on'); waiting++; wt.textContent=waiting+' waiting';
      }
      async function loop(){
        while(!dead){
          if(!vis.wires||document.hidden||!P.length){ await pause(350); continue; }
          if(first()<0){ if(waiting<9){ waiting++; wt.textContent=waiting+' waiting'; } await pause(1500); continue; }
          if(waiting){ waiting--; wt.textContent=waiting?waiting+' waiting':''; await trip(true); await pause(60); } else { await trip(false); await pause(520); }
        }
      }
      function flip(i){
        var was=first(); cut[i]=cut[i]?0:1; var now=first(), l=L[i], b=$('button',l), n=cut[0]+cut[1]+cut[2]+cut[3], nm=$('span',l).textContent; l.classList.toggle('out',!!cut[i]); b.setAttribute('aria-pressed',cut[i]?'true':'false'); b.setAttribute('aria-label',(cut[i]?'Plug back in: ':'Unplug ')+nm);
        A('.l'+i+'.b',svg).forEach(function(p){ p.classList.toggle('off',!!cut[i]); }); if(cut[i]){ T.cut++; everCut[i]=1; spark(b,8); }
        down=n===4; blackout=blackout||down; lamp('wires',!down); o.classList.toggle('down',down); lit(first()); cab.power(); say('wires',!cut[i]?(n===3?M.back:M.plug):down?M.dark:now>was?(now===1?X.lane1:M.lane[now-1]):i===3&&n===1?M.lane[3]:M.cut[n-1]); if(quiet&&first()>=0) done(); used('wires');
      }
      L.forEach(function(l,i){ $('button',l).onclick=function(){ flip(i); }; });
      if(window.ResizeObserver){ var ro=new ResizeObserver(lay); ro.observe(o); kills.push(function(){ ro.disconnect(); }); }
      lay(); lit(0); reset.push(function(){ cut.forEach(function(c,i){ if(c) flip(i); }); say('wires',M.start); }); say('wires',M.start); if(!quiet&&d.animate) later(loop,500);
      return {flip:flip,cut:cut,lay:lay};
    })();

    // ======================================================== 2. looking busy
    var busy=(function(){
      var pad=$('.q-busy .br-m'), cv=$('.br-bu-t'), g=cv.getContext('2d'), out=$('.br-bu-c b'), unit=$('.br-bu-c span'), log=$('.br-bu-l'), hint=$('.br-bu-h'), sec=0, tr=[], raf=0, last=0, said=0, fake=null, F=$('.br-bu-f'), run=0, wigs=0;
      var M=SAY.utilpulse, moves=0, sm=0, stop=0; hint.textContent=TOUCH?'Rub the sky':'Wiggle in here';
      function word(k,n){ return X.seen.filter(function(r){ return r[0]===k; })[0][1][n===1?0:1]; }
      function tick(k,n,hit){ var l=$('.'+k,log); $('b',l).textContent=num(n); $('span',l).textContent=word(k,n); l.classList.add('on'); if(hit&&!quiet){ l.classList.remove('br-go'); void l.offsetWidth; l.classList.add('br-go'); } }
      // the feed next to the big number: the last four things that happened. The same thing twice in a row stays one line
      var feed=$('.br-bu-e'), G=M.log, lastk='';
      function note(k,t){
        if(k===lastk&&k!=='key'&&feed.firstChild){ feed.firstChild.lastChild.textContent=t; return; }
        if(!lastk) feed.innerHTML=''; lastk=k; feed.insertAdjacentHTML('afterbegin','<li class="'+k+'"><u>'+(k==='key'?OK:k==='idle'?'':NO)+'</u><span>'+t+'</span></li>'); while(feed.children.length>4) feed.lastChild.remove();
        var f=feed.firstChild; if(!quiet&&f.animate&&k!=='idle') f.animate([{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'}); }
      function calm(){ feed.innerHTML=''; note('idle',G.idle); lastk=''; }
      function fit(){ var k=Math.min(1.5,devicePixelRatio||1); cv.width=cv.clientWidth*k; cv.height=cv.clientHeight*k; g.setTransform(k,0,0,k,0,0); g.lineCap='round'; }
      function paint(n){ raf=0; tr=tr.filter(function(p){ return n-p[2]<1100; }); g.clearRect(0,0,cv.clientWidth,cv.clientHeight);
        for(var i=1;i<tr.length;i++){ if(tr[i][2]-tr[i-1][2]>140) continue; var a=1-(n-tr[i][2])/1100; g.strokeStyle='rgba(255,255,255,'+(.85*a).toFixed(3)+')'; g.lineWidth=2+15*a; g.beginPath(); g.moveTo(tr[i-1][0],tr[i-1][1]); g.lineTo(tr[i][0],tr[i][1]); g.stroke(); }
        if(tr.length) raf=requestAnimationFrame(paint); }
      pad.addEventListener('pointermove',function(e){
        var r=pad.getBoundingClientRect(), n=performance.now(); if(n-last>1200) wigs=0;   // a mouse on its way past is not wiggling
        if(Math.abs(cv.width/Math.min(1.5,devicePixelRatio||1)-cv.clientWidth)>2) fit();
        if(n-last<160){ T.move+=(n-last)/1000; wigs+=(n-last)/1000; if(Math.floor(T.move)>sm){ sm=Math.floor(T.move); tick('move',sm); note('move',G.move); } } last=n;
        if(!quiet){ tr.push([e.clientX-r.left,e.clientY-r.top,n]); if(!raf) raf=requestAnimationFrame(paint); }
        if(wigs>.7&&sm&&n-said>2600){ said=n; wigs=0; wiggled=true; say('busy',M.move[Math.min(moves++,2)]); hint.classList.add('gone'); used('busy'); }
      },{passive:true});
      function key(k){ sec++; T.key++; out.textContent=sec; out.classList.toggle('lots',sec>99); unit.textContent=C.projects.utilpulse.sec[sec===1?0:1]; if(!quiet&&out.animate) out.animate([{transform:'translateY(6px)',opacity:.4},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'}); tick('key',sec,1); note('key',fill(G.key,{k:k})); say('busy',M.key[sec===1?0:1]); used('busy'); clearTimeout(stop); stop=later(function(){ if(!fake) say('busy',M.idle); },5200); }
      A('[data-k]').forEach(function(b){ b.onclick=function(e){ if(e.isTrusted===false&&!window.__test) return; key(b.dataset.k); }; });
      function onkey(e){ if(!vis.busy||e.repeat||e.metaKey||e.ctrlKey||e.altKey||!/^[a-z0-9]$/i.test(e.key)||/input|textarea/i.test((e.target||{}).tagName)||$('.s-box.in',document)) return; key(e.key.toUpperCase()); }
      document.addEventListener('keydown',onkey); kills.push(function(){ document.removeEventListener('keydown',onkey); clearInterval(fake); cancelAnimationFrame(raf); });
      var ghost=document.createElement('div'); ghost.className='br-bu-g'; ghost.innerHTML=hand+'<i></i>'; pad.insertBefore(ghost,$('.br-win',pad));
      function click(){ if(dead||!vis.busy) return; run++; T.fake++; tick('fake',T.fake); note('fake',form(G.fake,run)); if(!quiet){ ghost.style.transform='translate('+(6+Math.random()*86)*pad.clientWidth/100+'px,'+(6+Math.random()*70)*pad.clientHeight/100+'px)'; ghost.classList.remove('br-go'); void ghost.offsetWidth; ghost.classList.add('br-go'); } if(run===48) say('busy',M.fakeLong); if(run%10===0) report(); }
      function flip(){
        if(fake){ clearInterval(fake); fake=null; clicking=false; F.setAttribute('aria-checked','false'); pad.classList.remove('faking'); say('busy',form(M.fakeOff,run)); run=0; used('busy'); return; }
        clicking=true; F.setAttribute('aria-checked','true'); pad.classList.add('faking'); say('busy',M.fakeOn); used('busy'); click(); fake=setInterval(click,240); }
      F.onclick=flip; reset.push(function(){ if(fake) flip(); sec=0; out.textContent=0; out.classList.remove('lots'); unit.textContent=C.projects.utilpulse.sec[1]; sm=moves=said=wigs=0; hint.classList.remove('gone'); X.seen.forEach(function(r){ tick(r[0],0); $('.'+r[0],log).classList.remove('on'); }); clearTimeout(stop); calm(); say('busy',M.start); });
      calm(); say('busy',M.start);
      return {key:key};
    })();

    // ======================================================== 3. the flat that's sold
    (function(){
      var t=$('.br-fl-t'), p=$('.br-fl-p'), M=SAY.crm, n=0;
      function inr(n){ var s=String(Math.round(n)), t=s.slice(-3), r=s.slice(0,-3); return (r?r.replace(/\B(?=(\d{2})+(?!\d))/g,',')+',':'')+t; }
      function pick(f,u,quietly){
        var s=FLOOR[f][u], no=f+'0'+(u+1), a=u%2?980:1420, b=a*7200, r=(f-8)*a*45, x=(b+r)*.05, o=285000, m=b+r+x+o, top=b*1.02;
        A('button',t).forEach(function(e){ e.classList.toggle('sel',+e.dataset.f===f&&+e.dataset.u===u); });
        p.className='br-fl-p '+s; p.innerHTML='<h4>'+no+'</h4><p class="br-fl-s"><span>'+(u%2?'2 BHK':'3 BHK')+'</span><b>'+STATE[s]+'</b></p>'+(s==='a'?
          '<ul>'+[['Base price',b],['Floor rise',r],['Taxes',x],['Other charges',o]].map(function(l){ return '<li><span>'+l[0]+'</span><em>'+inr(l[1])+'</em><i><s style="transform:scaleX('+Math.max(.02,l[1]/top).toFixed(3)+')"></s></i></li>'; }).join('')+'<li class="tt"><span>Total, INR</span><em>'+inr(m)+'</em></li></ul>':
          '<p class="br-fl-x">'+(s==='s'?'Sold':'Held')+'</p>');
        if(quietly) return; var bt=$('[data-f="'+f+'"][data-u="'+u+'"]',t); if(s!=='a'&&!quiet&&bt.animate) bt.animate([0,-5,5,-4,4,0].map(function(x){ return {transform:'translateX('+x+'px)'}; }),{duration:380});
        if(s==='s'){ T.sold++; say('flat',M.sold[Math.min(n++,2)]); } else say('flat',s==='h'?M.held:fill(M.free,{flat:no}));
        used('flat');
      }
      t.onclick=function(e){ var b=e.target.closest('button'); if(b) pick(+b.dataset.f,+b.dataset.u); };
      pick(14,1,true); say('flat',M.start); reset.push(function(){ n=0; pick(14,1,true); say('flat',M.start); });
    })();

    // ======================================================== 4. the document, with and without its model
    var rag=(function(){
      var q=0, a=$('.br-do-r'), sw=$('.br-do-s'), sec=$('.q-rag'), P=C.projects.rag, M=SAY.rag;
      function show(){
        a.innerHTML='<b>'+P.by[brain?0:1]+'</b><p>'+P.qa[q][brain?1:2]+'</p>'; if(!quiet){ a.classList.remove('br-go'); void a.offsetWidth; a.classList.add('br-go'); }
        A('.br-do-q button').forEach(function(b,i){ b.classList.toggle('on',i===q); b.setAttribute('aria-pressed',i===q?'true':'false'); });
        A('.br-do-d tr[data-r]').forEach(function(r){ r.classList.toggle('br-hl',P.qa[q][3].indexOf(r.dataset.r)>=0); }); $('.br-do-c').classList.toggle('br-hl',P.qa[q][3].indexOf('1')>=0); }
      function flip(){ brain=!brain; sw.setAttribute('aria-checked',brain?'true':'false'); sec.classList.toggle('lights',!brain); cab.power(); if(!brain) T.off++; show(); say('rag',brain?M.back:T.off>1?M.offAgain:M.off); used('rag'); }
      sw.onclick=flip;
      $('.br-do-q').onclick=function(e){ var b=e.target.closest('button'); if(!b) return; q=+b.dataset.q; show(); say('rag',brain?M.ask:M.askOff); used('rag'); };
      show(); say('rag',X.ragStart); reset.push(function(){ if(!brain) flip(); q=0; show(); say('rag',X.ragStart); });
      return {flip:flip};
    })();

    // ======================================================== 5. one flowchart, then far too much of it
    var draw=(function(){
      var NAME=[['New lead','Qualify','Approve?','Won'],['Laptop','Meet the team','First task','First commit'],['Request','Check date','Under 30?','Refund']], SURE=[[92,81,74],[88,83,69],[94,86,71]];
      // where the four blocks sit in each of the three versions, 0 to 100 across and down
      var LAY=[[[50,12],[50,37],[50,63],[50,88]],[[24,14],[24,48],[72,48],[72,84]],[[50,14],[18,50],[50,84],[82,50]]], LINK=[[[0,1],[1,2],[2,3]],[[0,1],[1,2],[2,3]],[[0,1],[0,2],[0,3]]];
      var WIDE=[[[13,38],[38,38],[64,38],[88,38]],[[14,26],[38,56],[62,26],[86,48]],[[50,18],[18,60],[48,72],[82,48]]], SLIM=[[[24,15],[74,15],[74,46],[25,46]],[[22,15],[33,46],[74,20],[78,48]],[[50,14],[19,52],[50,76],[80,46]]];
      var M=SAY.utildraw, Y=X.draw, seen=[], o=$('.br-ch-o'), v=$('.br-ch-v'), b=$('.br-ch-b'), c=$('.br-ch-c'), e=$('.br-ch-e'), nd=$('.br-ch-n'), st=$('.br-ch-s'), cv=$('.br-ch-m canvas'), cur=0, big=-1, N=[], extra=0, redrawn=0;
      // on a phone the cards are narrow and tall, so the small charts are drawn that way too
      var slender=false; function narrow(){ return o.clientWidth>0&&o.clientWidth<420; }
      function mini(k){ var L=LAY[k], o='', f=slender?2:1.3, rw=slender?42:34, rh=slender?27:20, fx=slender?function(x){ return 50+(x-50)*.9; }:function(x){ return x; }; LINK[k].forEach(function(l){ var a=L[l[0]], z=L[l[1]], x0=fx(a[0]), x1=fx(z[0]), y0=a[1]*f, y1=z[1]*f, m=(y0+y1)/2;
        o+='<path d="M'+x0+' '+y0+(k===2?' C'+x0+' '+m+' '+x1+' '+m+' '+x1+' '+y1:'L'+x1+' '+y1)+'"/>'; }); L.forEach(function(q,i){ o+='<rect class="k'+i+'" x="'+(fx(q[0])-rw/2)+'" y="'+(q[1]*f-rh/2)+'" width="'+rw+'" height="'+rh+'" rx="6"/>'; }); return '<svg viewBox="0 0 100 '+100*f+'" aria-hidden="true">'+o+'</svg>'; }
      function set(p){ cur=p; big=-1; slender=narrow(); b.hidden=c.hidden=true; v.hidden=false; o.classList.remove('big'); A('.br-ch-q button').forEach(function(x,i){ x.classList.toggle('on',i===p); x.setAttribute('aria-pressed',i===p?'true':'false'); }); v.innerHTML=[0,1,2].map(function(k){ return '<button data-v="'+k+'" style="--d:'+(k*.07)+'s" aria-label="Version '+(k+1)+', '+SURE[p][k]+'% sure">'+mini(k)+'<span><b>'+SURE[p][k]+'%</b> '+C.projects.utildraw.sure+'</span></button>'; }).join(''); }
      function edges(only){ LINK[big].forEach(function(l,i){ if(only!=null&&l[0]!==only&&l[1]!==only) return; var a=N[l[0]], z=N[l[1]], m; a={x:a.x,y:a.y}; m=(a.y+z.y)/2; e.children[i].setAttribute('d',Math.abs(z.x-a.x)>Math.abs(z.y-a.y)*1.2?'M'+a.x+' '+a.y+' C'+(a.x+z.x)/2+' '+a.y+' '+(a.x+z.x)/2+' '+z.y+' '+z.x+' '+z.y:'M'+a.x+' '+a.y+' C'+a.x+' '+m+' '+z.x+' '+m+' '+z.x+' '+z.y); }); }
      // ---- where things sit on the chart. The small map takes a corner once there is something to map, and never lies on a block
      var mp=$('.br-ch-m'), W=0, H=0, mw=0, mh=0, rim=12, corner=0;
      function show(n){ n.e.style.transform='translate('+n.x+'px,'+n.y+'px) translate(-50%,-50%)'; }
      function inside(x,half,all){ return Math.max(half+4,Math.min(all-half-4,x)); }
      // corners: 0 lower right, 1 lower left, 2 upper right, 3 upper left
      function clear(k,L,air){ var l=k%2?rim:W-mw-rim, t=k>1?rim:H-mh-rim; return L.every(function(q){ return q.x+q.hw+air<=l||q.x-q.hw-air>=l+mw||q.y+q.hh+air<=t||q.y-q.hh-air>=t+mh; }); }
      function seat(k){ corner=k; mp.style.transform=k?'translate('+(k%2?-(W-mw-2*rim):0)+'px,'+(k>1?-(H-mh-2*rim):0)+'px)':''; }
      // the room between the two blocks that are closest to each other
      function room(L){ var m=1e4; L.forEach(function(a,i){ L.slice(i+1).forEach(function(z){ m=Math.min(m,Math.max(Math.abs(a.x-z.x)-a.hw-z.hw,Math.abs(a.y-z.y)-a.hh-z.hh)); }); }); return m; }
      // the four blocks of this chart, spread over the whole board or, stretched to fit, over a w by h part of it
      function spread(P,w,h){ var B=N.map(function(n){ return {e:n.e,hw:n.hw,hh:n.hh}; });
        if(!w) return B.map(function(q,i){ q.x=inside(P[i][0]/100*W,q.hw,W); q.y=inside(P[i][1]/100*H,q.hh,H); return q; });
        function along(c,all,half){ var v=P.map(function(p){ return p[c]; }), a=Math.min.apply(0,v), z=Math.max.apply(0,v), pad=Math.max(4,Math.min(18,(all-2*half)*.12)); return function(x,own){ return z===a?all/2:pad+own+(x-a)/(z-a)*(all-2*own-2*pad); }; }
        var hw=Math.max.apply(0,B.map(function(q){ return q.hw; })), hh=B[0].hh, X_=along(0,w,hw), Y_=along(1,h,hh);
        return B.map(function(q,i){ q.x=X_(P[i][0],q.hw); q.y=Y_(P[i][1],q.hh); return q; }); }
      // the first arrangement in which map and blocks all have room: as drawn, left of the map, above the map, the map in another corner
      function plan(){
        var P=(W<420?SLIM:WIDE)[big], L=spread(P), try_, best=null, i, r; if(!b.classList.contains('full')||clear(0,L,6)) return [L,0];
        try_=[[spread(P,W-mw-rim,H),0],[spread(P,W,H-mh-rim),0],[L,1],[L,2],[L,3],[spread(SLIM[0],W,H-mh-rim),0]];
        for(i=0;i<try_.length;i++){ r=clear(try_[i][1],try_[i][0],2)?room(try_[i][0]):-1; if(r>=10) return try_[i]; if(!best||r>best[2]) best=[try_[i][0],try_[i][1],r]; }
        return best; }
      function place(){ if(big<0) return; W=b.clientWidth; H=b.clientHeight; if(!W) return; mw=mp.offsetWidth; mh=mp.offsetHeight; rim=W-mp.offsetLeft-mw;
        N=[0,1,2,3].map(function(i){ var q=nd.children[i]; return {e:q,hw:q.offsetWidth/2,hh:q.offsetHeight/2}; }); var to=plan(); N=to[0]; seat(to[1]); N.forEach(show); edges(); map(); }
      // one block goes where the visitor takes it. The map steps aside, and if there is no corner left the block stops in front of it
      function put(i,x,y){ var n=N[i], ox=n.x, oy=n.y, k=0; n.x=inside(x,n.hw,W); n.y=inside(y,n.hh,H);
        if(b.classList.contains('full')&&!clear(corner,N,0)){ while(k<4&&!clear(k,N,6)) k++; if(k<4) seat(k); else { n.x=ox; n.y=oy; } }
        show(n); edges(i); }
      function open_(k){ big=k; extra=0; redrawn=0; v.hidden=true; b.hidden=c.hidden=false; o.classList.add('big'); b.classList.remove('full'); seat(0); e.innerHTML=LINK[k].map(function(){ return '<path/>'; }).join(''); nd.innerHTML=NAME[cur].map(function(n,i){ return '<button class="k'+i+'" data-n="'+i+'">'+n+'</button>'; }).join('')+'<i></i><i></i><i></i><i></i>'; place(); stat(); if(!quiet&&b.animate) b.animate([{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}); }
      function stat(){ st.innerHTML='<b>'+(extra+4).toLocaleString('en-IN')+'</b> blocks, <b>4</b> on screen, <b>'+redrawn+'</b> redrawn'; }
      // the whole chart, very small: only what's on screen is awake
      function map(upto){ var w=cv.clientWidth, h=cv.clientHeight, k=Math.min(2,devicePixelRatio||1), g=cv.getContext('2d'), n=upto==null?extra:upto, i; if(!w) return; cv.width=w*k; cv.height=h*k; g.setTransform(k,0,0,k,0,0);
        var cols=Math.ceil(Math.sqrt(1008*w/h/1.7)), rows=Math.ceil(1008/cols), cw=w/cols, ch=h/rows, mx=Math.floor(cols/2)-1, my=Math.floor(rows/2)-1, seen=0, R=Covers.rnd(7);
        var cells=[]; for(i=0;i<cols*rows;i++) cells.push(i); cells.sort(function(a,z){ function d(q){ return Math.abs(q%cols-mx-.5)+Math.abs(Math.floor(q/cols)-my-.5)*1.4+(q*37%11)*.12; } return d(a)-d(z); });
        g.fillStyle='#BCD3E8'; for(i=4;i<Math.min(cells.length,n+4);i++) g.fillRect((cells[i]%cols)*cw+cw*.14,Math.floor(cells[i]/cols)*ch+ch*.22,cw*.72,ch*.52);
        g.fillStyle='#1F7FC0'; for(i=0;i<4;i++) g.fillRect((cells[i]%cols)*cw+cw*.08,Math.floor(cells[i]/cols)*ch+ch*.14,cw*.84,ch*.7);
        g.strokeStyle='#0B2E63'; g.lineWidth=1.5; g.strokeRect((mx-.6)*cw,(my-.6)*ch,cw*3.200,ch*3.200); }
      function pile(){ if(extra>=1000){ say('draw',Y.stop); return; } var from=extra, t0=0, first=!b.classList.contains('full'), was=N, to=null; extra+=100; T.pile+=100; b.classList.add('full'); stat();
        // the map comes in: if it would lie on a block, the chart moves over
        if(first&&!clear(0,N,6)){ to=plan(); seat(to[1]); to=to[0]; if(quiet){ N=to; N.forEach(show); edges(); } }
        if(quiet) map(); else requestAnimationFrame(function f(n){ if(dead||big<0) return; t0=t0||n; var k=Math.min(1,(n-t0)/420), s=1-Math.pow(1-k,3); map(Math.round(from+(extra-from)*k));
          if(to&&!hold&&N===was){ N.forEach(function(q,i){ if(q.x0==null){ q.x0=q.x; q.y0=q.y; } q.x=q.x0+(to[i].x-q.x0)*s; q.y=q.y0+(to[i].y-q.y0)*s; show(q); }); edges(); }
          if(k<1) requestAnimationFrame(f); });
        say('draw',extra>=1000?Y.end:Y.pile[Math.min(extra/100-1,4)]); used('draw'); }
      // the button that was pressed is gone after this: someone on a keyboard goes on with the first block, and back again with the chart they had
      v.onclick=function(x){ var q=x.target.closest('button'); if(!q) return; var k=+q.dataset.v; open_(k); if(!x.detail) nd.firstChild.focus({preventScroll:true}); T.pick++; var more=seen.indexOf(k)<0; if(more) seen.push(k); say('draw',more&&seen.length===3?M.all:fill(SURE[cur][k]>85?M.high:M.low,{n:SURE[cur][k]})); used('draw'); };
      $('.br-ch-q').onclick=function(x){ var q=x.target.closest('button'); if(!q) return; if(+q.dataset.p!==cur) seen=[]; set(+q.dataset.p); say('draw',M.prompt); used('draw'); };
      $('.br-ch-add').onclick=pile; $('.br-ch-bk').onclick=function(x){ var k=big; set(cur); say('draw',M.back); if(!x.detail) v.children[k].focus({preventScroll:true}); };
      var hold=null;
      nd.addEventListener('pointerdown',function(x){ var q=x.target.closest('button'); if(!q) return; var i=+q.dataset.n; hold={i:i,dx:N[i].x-x.clientX,dy:N[i].y-x.clientY,m:0}; q.setPointerCapture(x.pointerId); q.classList.add('up'); });
      nd.addEventListener('pointermove',function(x){ if(!hold) return; put(hold.i,x.clientX+hold.dx,x.clientY+hold.dy); if(!hold.m){ hold.m=1; redrawn=1; stat(); } });
      function drop(){ if(!hold) return; if(hold.m){ say('draw',fill(Y.drag,{n:num(extra+4)})); used('draw'); } N[hold.i].e.classList.remove('up'); hold=null; }
      nd.addEventListener('pointerup',drop); nd.addEventListener('pointercancel',drop);
      nd.addEventListener('keydown',function(x){ var q=x.target.closest('button'), m={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[x.key]; if(!q||!m) return; x.preventDefault(); var i=+q.dataset.n; put(i,N[i].x+m[0],N[i].y+m[1]); redrawn=1; stat(); });
      if(window.ResizeObserver){ var ro=new ResizeObserver(function(){ if(big<0&&narrow()!==slender) set(cur); place(); }); ro.observe(b); ro.observe(o); kills.push(function(){ ro.disconnect(); }); }
      set(0); say('draw',M.start); reset.push(function(){ set(0); seen=[]; say('draw',M.start); });
      return {pile:function(){ if(big<0) open_(0); pile(); }};
    })();

    // ======================================================== the two that already happened
    A('.br-ha-x').forEach(function(b){ var was=b.closest('article').querySelector('.br-ha-t').innerHTML; reset.push(function(){ b.disabled=false; b.textContent='Try anyway'; b.closest('article').querySelector('.br-ha-t').innerHTML=was; });
      b.onclick=function(){ var a=b.closest('article'), id=a.dataset.id, w=$('.win',a); $('.br-ha-t',a).innerHTML=was.replace(/ [^.]+\.$/,' '+SAY[id].touch);      // the facts stay, only the last sentence answers
        b.disabled=true; b.textContent='Told you'; touched=true; report(); if(!quiet&&w&&w.animate) w.animate([{transform:'none'},{transform:'rotate(-1.200deg)'},{transform:'rotate(.8deg)'},{transform:'none'}],{duration:420,easing:'ease-out'}); }; });

    // ======================================================== the one that isn't ready to be broken
    (function(){ var b=$('.br-wh-x'), t=$('.br-wh-s'), n=0; reset.push(function(){ n=0; t.textContent=''; }); b.onclick=function(){ t.textContent=X.tape.no[Math.min(n++,2)]; touched=true; report(); if(!quiet&&b.animate) $('.br-pl',b).animate([0,-6,6,-4,3,0].map(function(x){ return {transform:'translateX('+x+'px)'}; }),{duration:360}); }; })();

    // ======================================================== the loose parts inside "what the breakages taught me"
    reset.push(function(){ $('.br-ho-b').classList.remove('full'); });
    A('[data-bit]').forEach(function(b){ b.onclick=function(){ var k=b.dataset.bit;
      if(k==='key') busy.key('W'); if(k==='pile'){ draw.pile(); b.classList.add('full'); } if(k==='plug') wires.flip(0);
      if(!quiet&&b.animate){ if(k==='go') b.animate([{transform:'none',opacity:1},{transform:'translate(90px,-40px) rotate(8deg)',opacity:0,offset:.5},{transform:'translate(-40px,10px)',opacity:0,offset:.51},{transform:'none',opacity:1}],{duration:1100,easing:'cubic-bezier(.4,0,.3,1)'}); } }; });

    // ======================================================== the damage report
    // the numbers as the visitor saw them on the models
    function count(){
      return {main:pulled?1:0, cut:T.cut, move:wiggled?Math.floor(T.move):0, fake:T.fake, key:T.key, sold:T.sold, off:T.off, pile:T.pile, pick:T.pile?0:T.pick};
    }
    // what came of it, as things stand now
    function fate(k,r){
      if(k==='main'&&main||k==='off'&&!brain) return r.out;
      if(k==='fake'&&clicking) return r.on;
      if(k==='cut'&&blackout) return down?r.dark:r.back;
      return r.fate;
    }
    var written='';
    function report(){
      var G=C.report, N=count(), on=Object.keys(N).filter(function(k){ return N[k]; }), again=T.cut>Object.keys(everCut).length;
      var harm=on.filter(function(k){ return k!=='key'&&k!=='pick'; }), h, p, list;
      if(on.length){
        undone=false;
        // the window: one row for everything that was done
        list=on.map(function(k){ var r=k==='pile'?X.pile:G.rows[k];
          return '<li><b>'+num(N[k])+'</b><span>'+(k==='cut'&&again?r.again:r.w[N[k]===1?0:1])+'</span><em>'+fate(k,r)+'</em></li>'; }).join('')+(on.length<6?'<li class="last"><em>'+G.rest[harm.length?0:1]+'</em></li>':'');
        // and the same as a sentence
        var l=on.map(function(k){ return k==='cut'&&again?fill(G.line.again,{n:num(N.cut)}):form(k==='pile'?X.pile.line:G.line[k],N[k]); });
        p=on.length===1&&pulled?X.plug.only[main?1:0]:G.line.lead+(l.length>1?l.slice(0,-1).join(G.line.comma)+G.line.and+l[l.length-1]:l[0])+'.'+(down?' '+G.dark:harm.length?'':' '+G.none.honest);
        h=!harm.length?G.none.h:down||on.length>=5||T.cut>=8||main&&on.length>1?G.verdict.heavy:on.length>1||blackout?G.verdict.medium:G.verdict.light;
      } else {
        var z=undone?G.none.undone:touched?G.none.tried:G.none.still;
        h=G.none.h; p=z.p; list='<li class="zero"><b>0</b><span>'+G.none.zero+'</span><em>'+z.why+'</em></li>';
      }
      $('.br-ho-p').classList.toggle('out',!!wires.cut[0]); $('.br-en-n').textContent=down||main?X.spare:'';
      if(written===(written=p+list)) return;
      $('.br-re-v h2').innerHTML=H(h,1); $('.br-re-s').textContent=p; $('.br-re-t').innerHTML=list; $('.br-re-t').classList.toggle('few',on.length<4);
      $('.br-re-g').hidden=harm.length>0; $('.br-re-z').hidden=!on.length;
    }
    $('.br-re-g').onclick=function(){ Site.glide($('.q-wires').getBoundingClientRect().top+scrollY-70,900); };
    $('.br-re-z').onclick=function(){
      reset.forEach(function(f){ f(); }); Object.keys(T).forEach(function(k){ T[k]=0; });
      pulled=blackout=wiggled=touched=false; everCut={}; undone=true;
      A('.used').forEach(function(e){ e.classList.remove('used'); }); report();
      $('.br-re-g').focus({preventScroll:true});   // the button that was pressed is gone
    };

    // "here" lets the small nudges run only while their model is on screen. The mouse and the fake clicker count
    // without telling the report, so it catches up when a model leaves the screen
    A('.br-s').forEach(function(s){ watch(s,s.dataset.toy,function(v){ s.classList.toggle('here',v); if(!v) report(); }); });
    // the last plug goes into the button that writes to me as soon as it is seen
    var pg=$('.br-en-p'); watch(pg,'end',function(v){ if(v) pg.classList.add('in'); });
    report(); cab.size(); later(cab.size,900); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(!dead) cab.size(); });
    // the cable follows when the page or the window of the report changes its height
    var tall=[0,0], wait=0, slip=$('.br-d .br-win');
    if(window.ResizeObserver){
      var ro=new ResizeObserver(function(){
        var h=[box.offsetHeight,slip.offsetHeight]; if(Math.abs(h[0]-tall[0])<2&&Math.abs(h[1]-tall[1])<2) return;
        tall=h; clearTimeout(wait); wait=later(cab.size,60); });
      ro.observe(box); ro.observe(slip); kills.push(function(){ ro.disconnect(); });
    }
    return {size:cab.size,frame:function(){ return false; },kill:function(){ dead=true; timers.forEach(clearTimeout); kills.forEach(function(f){ f(); }); if(io) io.disconnect(); }};
  }

  BODIES.d={n:'Go on, break it',d:'Five working models. Cut the wires, fake the clicks, take the AI away.',html:html,init:init};
})();

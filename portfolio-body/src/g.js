// Body g, "Switch it off".
// One porcelain switch under a project. Turn it, or tap the window, and the whole page goes dark, only the window still glows. In it
// the thing breaks in its own way, gets itself back up, turns its own switch on again, and one short line says what caught it.
// Only what really gets back up has a switch. The CRM, the job and the hackathons do without. The last switch is for the whole page.
// The dark ends early when its window leaves the screen, or at a second tap anywhere.
(function(){

  // One screen each. what: said before anybody touches it.  then: what caught it, one line per press, round and round.
  // bar: the title of the window, one per state. Empty where a press does not change it.  smp: the numbers in it are made up
  // late: the sentence waits until the headline above it has gone.  wide: the painting runs over the edge of the page.  cover: the window is one of the quiet covers
  var LIST=[
    {id:'meetingiq',sky:'white',late:1,what:'Same meeting, different minutes for each person.',bar:['Teams transcript','The laptop, listening','Third in line','Last resort'],
     then:['The Teams transcript went. The laptop listened instead.','The laptop went too. The third of four has it.','Only the last one left. Still listening.','That was all four. I’ve put them back for you.'],
     // somebody is talking: nine bars that never stand quite still
     html:function(){ return '<div class="g-vo">'+[34,58,82,52,100,66,88,46,30].map(function(h,i){ return '<i><b style="height:'+h+'%;--t:'+(1.7+(i*37%11)/10)+'s;--d:-'+(i*53%17)/10+'s"></b></i>'; }).join('')+'</div>'; }},

    {id:'utilpulse',sky:'day',wide:1,cover:1,smp:1,what:'Knows work from a tea break.',bar:[''],
     then:['It’s up 99.95% of the time. That was the other 0.05.']},

    {id:'utildraw',sky:'dawn',smp:1,what:'Tell it the steps, out comes a flowchart.',bar:['First version','Second version','Third version'],
     then:['The first version fell apart. It always draws three.','So did the second. This is the third.','And that was the third. Back to the first.'],
     // the same four blocks every time, only their places change (g.css)
     html:function(){ return ['M15 50H85','M15 50L50 22L85 50L50 78Z','M15 19V40H38V60H62V81H85'].map(function(d,i){ return '<svg class="g-ln n'+i+'" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="'+d+'" vector-effect="non-scaling-stroke"/></svg>'; }).join('')+
       ['Lead','Call','Quote','Sale'].map(function(t,i){ return '<div class="g-bl b'+i+'"><i></i><span>'+t+'</span></div>'; }).join(''); }},

    {id:'rag',sky:'dusk',wide:1,smp:1,what:'Ask a PDF something. It reads the charts too.',bar:['The model','Plain rules'],
     then:['The model ran out of quota. Plain rules answered.','The model is back, manners and all.'],
     html:function(){ return '<div class="g-as"><p>Which quarter went best?</p><p class="g-an">'+words('The third one. 78 leads, and still climbing.')+'<u></u></p><p class="g-ru">Q3: 78</p></div>'; }},

    {id:'crm',sky:'gold',cover:1,smp:1,what:'One Salesforce screen, rebuilt in Frappe. The client switched.',bar:['']}
  ];

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  // short sentences each keep to their own line if two do not fit side by side
  function lines(t){ return t.split('. ').map(function(s,i,a){ return '<span>'+s+(i<a.length-1?'.':'')+'</span>'; }).join(' '); }
  function words(t){ return t.split(' ').map(function(w){ return '<span>'+w+'</span>'; }).join(' '); }

  // the switch: a round porcelain base with a small lamp in it, and a dial with a grip that turns
  function knob(label){ return '<button class="g-s rvw" aria-label="'+label+'"><i class="g-la"></i><span class="g-di"><i></i></span></button>'; }

  function screen(id){
    var p=LIST.filter(function(l){ return l.id===id; })[0], n=project(id).n;
    return '<section class="g-p'+(p.wide?' g-w':'')+'" data-g="'+id+'" data-n="0">'+
      '<div class="g-a rv"'+(p.cover?' data-cover="'+id+'-calm"':'')+'>'+Site.sky(p.sky,1)+(p.wide?'<i class="g-mi"></i>':'')+'<i class="g-ni"></i>'+
        (p.cover?'':'<div class="win" data-lit="'+p.sky+'"><div class="bar"><s></s><s></s><s></s><b>'+p.bar[0]+'</b>'+(p.smp?'<small>sample data</small>':'')+'</div>'+
          '<div class="scr"><div class="g-v" aria-hidden="true">'+p.html()+'</div></div></div>')+'</div>'+
      '<div class="g-c">'+(p.then?knob('Switch off '+n):'')+
        '<h3><button class="g-t" data-story="'+id+'">'+n+Site.ico.arr+'</button></h3>'+
        '<p class="g-l'+(p.late?' wait':'')+'" aria-live="off">'+lines(p.what)+'</p></div></section>';
  }

  BODIES.g={
    n:'Switch it off',
    d:'Turn a project off and watch it get back up.',

    html:function(){
      return '<section class="g-o" id="work" data-off="0"><h2 class="rv">Switch it off. <em class="sc">It gets back up.</em></h2></section>'+
        screen('meetingiq')+screen('utilpulse')+
        '<section class="g-e"><p class="g-big rv">We’re building the next one <span>on-site</span> at L&amp;T&nbsp;Finance, for Utilitarian&nbsp;Labs.</p><p class="g-l rv">Too early for a switch.</p></section>'+
        screen('utildraw')+screen('rag')+screen('crm')+
        '<section class="g-h rv">'+Site.sky('night',0)+'<h2>These <em class="sc">stay on</em></h2>'+
          '<ul><li><button class="g-t" data-story="sih">Smart India Hackathon'+Site.ico.arr+'</button></li><li>Smart Agro Hackathon</li><li><button class="g-t" data-story="devhack">DevHack'+Site.ico.arr+'</button></li></ul>'+
          '<p>Two national wins, and a hackathon three of us started.</p></section>'+
        '<section class="g-e"><p class="g-big rv">The microphone stayed on&nbsp;too.</p><p class="g-l rv">For two talks at Microsoft Season of&nbsp;AI, and three international IEEE conferences I&nbsp;hosted.</p></section>'+
        '<section class="g-z" id="approach" data-off="60"><h2 class="rv">I build things <em class="sc">with a way back</em></h2><div class="g-c rv">'+knob('Switch off the whole page')+'<p class="g-l" aria-live="polite">This one is for the whole page.</p></div></section>'+
        '<div class="g-dk" aria-hidden="true"></div><div class="g-su" aria-hidden="true"><i></i><p class="sc">Sunday night</p></div>';
    },

    init:function(R){
      var quiet=Covers.quiet, IO=window.IntersectionObserver, timers=[], run=null, turns=new Map();
      function q(r,s){ return r.querySelector(s); }
      function all(r,s){ return [].slice.call(r.querySelectorAll(s)); }
      function after(ms,f){ var t=setTimeout(function(){ timers.splice(timers.indexOf(t),1); f(); },ms); timers.push(t); return t; }
      function data(p){ return LIST.filter(function(l){ return l.id===p.dataset.g; })[0]; }
      function bar(){ return innerWidth<760?60:78; }                      // the height of the top bar

      // ---- which windows are in sight. The others rest, and their sentence is back to what the thing does
      var io=IO?new IO(function(l){ l.forEach(function(e){
        var p=e.target, line=q(p,'.g-l'); p.classList.toggle('see',e.isIntersecting);
        if(!e.isIntersecting&&line._told){ line._told=false; line.setAttribute('aria-live','off'); line.innerHTML=lines(data(p).what); }
      }); },{threshold:.12}):null;
      all(R,'.g-p').forEach(function(p){ if(io) io.observe(p); else p.classList.add('see'); });
      // the first screen is the headline, a window and its switch. The sentence joins when the headline makes room
      var low=IO&&!quiet?new IO(function(l){ l.forEach(function(e){ e.target.classList.toggle('wait',!e.isIntersecting&&!e.target._told); }); },{rootMargin:'100000px 0px -32% 0px',threshold:1}):null;
      all(R,'.wait').forEach(function(l){ if(low) low.observe(l); else l.classList.remove('wait'); });
      // the quiet covers come with the project's name in the title. Here it already stands below, so it goes
      after(0,function(){ all(R,'[data-cover]').forEach(function(a){
        var d=data(a.parentNode), b=q(a,'.bar'); if(!b) return;
        q(b,'b').textContent=d.bar[0]; if(d.smp&&!q(b,'small')) b.insertAdjacentHTML('beforeend','<small>sample data</small>');
      }); });
      // the night picture is fetched once the page is there, so the first press finds it
      var im=new Image(), src='sc/night-'+(matchMedia('(max-aspect-ratio:9/10)').matches?'p':'w')+'.webp';
      after(1200,function(){ im.onload=function(){ all(R,'.g-ni,.g-su i').forEach(function(e){ e.style.setProperty('--ni','url('+im.src+')'); }); }; im.src=src; });

      // one line makes room for the next
      function say(p,t){ p._told=true; p.setAttribute('aria-live','polite'); p.classList.remove('wait'); p.classList.add('gone'); after(quiet?0:60,function(){ p.innerHTML=lines(t); void p.offsetWidth; p.classList.remove('gone'); }); }

      // ---- the answer: word by word, and the caret goes with it
      var an=q(R,'.g-an'), w=all(an,'span'), car=q(an,'u'); w[w.length-1].appendChild(car);
      function write(upto,ms){
        w.forEach(function(e){ e.classList.add('no'); });
        w.slice(0,upto).forEach(function(e,i){ after(ms*(i+1),function(){ e.classList.remove('no'); e.appendChild(car); }); });
      }

      // what is special about a break. The rest is in g.css: .down is broken, data-n says which way it runs now
      var FAIL={
        utilpulse:function(p){ Covers.hold(q(p,'.win'),true); },
        rag:function(p){ if(p.dataset.n==='0') write(quiet?0:4,quiet?0:200); }
      }, HEAL={
        // the day went on meanwhile. If it stood in the tea break, it is over now: coming back to "away" would look like still broken
        utilpulse:function(p){ var w=q(p,'.win'), t=w._C?w._C.pos:0; if(t>3.4&&t<7.2) Covers.at(w,7.2); Covers.hold(w,false); },
        rag:function(p){ if(p.dataset.n==='0') write(w.length,quiet?0:170); }
      };

      // ---- a press is a row of steps, each at its second. end() does the rest of the row at once.
      // who: the switch or project it belongs to.  busy: until then a second tap counts as part of the first
      function play(who,busy,steps){
        var left=steps.slice(), ids=[], me={who:who,free:performance.now()+busy,end:function(){ R.classList.add('now'); ids.forEach(clearTimeout); while(left.length) left.shift()[1](); run=null; }};
        if(run) run.end();
        run=me; R.classList.remove('now');
        steps.forEach(function(s){ if(!s[0]){ left.shift(); s[1](); return; } ids.push(after(s[0],function(){ left.shift(); s[1](); if(!left.length&&run===me) run=null; })); });
      }
      function turn(s){ var a=(turns.get(s)||0)+90; turns.set(s,a); s.style.setProperty('--r',a+'deg'); s.classList.toggle('off',a%180>0); }

      // The show is in the window and the answer in the line, so both have to be in sight. Returns how long it takes to get there
      function bring(p){
        var win=q(p,'.win').getBoundingClientRect(), a=q(p,'.g-a').getBoundingClientRect(), s=q(p,'.g-s').getBoundingClientRect(), l=q(p,'.g-l').getBoundingClientRect();
        var short=Math.max(win.bottom,l.bottom)-innerHeight+12, whole=win.top>=bar()+6;
        if(whole&&short<=0) return 0;
        var top=Math.min(win.top-16,s.top), high=Math.max(a.bottom,l.bottom)-top;
        // if only a little is missing, only a little; otherwise to the middle of the screen
        Site.glide(scrollY+(whole&&short<30?short+10:top-bar()-Math.max(12,(innerHeight-bar()-high)/2)),700);
        return quiet?0:600;
      }
      // nobody sees the window any more: two thirds of it are off the screen
      function gone(p){ var r=q(p,'.win').getBoundingClientRect(), k=r.height*.35; return r.bottom<bar()+k||r.top>innerHeight-k; }
      function leave(){ if(run&&run.p&&performance.now()>run.free&&gone(run.p)) run.end(); }

      function press(p){
        var s=q(p,'.g-s'), d=data(p), line=q(p,'.g-l'), k=+p.dataset.k||0;
        function down(){ p.classList.add('down'); if(FAIL[d.id]) FAIL[d.id](p); }
        function heal(){ p.dataset.k=k+1; p.dataset.n=(k+1)%d.bar.length; p.classList.remove('down'); q(p,'.bar b').textContent=d.bar[p.dataset.n]; if(HEAL[d.id]) HEAL[d.id](p); }
        function tell(){ say(line,d.then[k%d.then.length]); }
        // without motion the page stays light, and the window alone goes from one still picture to the next
        if(quiet){ bring(p); play(p,500,[[0,function(){ turn(s); down(); }],[1300,function(){ turn(s); heal(); tell(); }]]); return; }
        var go=bring(p);
        play(p,go+700,[
          [0,function(){ turn(s); all(R,'.act').forEach(function(o){ o.classList.remove('act'); }); clearTimeout(p._t); p.classList.add('act'); R.classList.add('dark'); line.classList.add('hush'); }],
          [go+80,down],
          [go+720,leave],
          [go+2000,function(){ turn(s); heal(); }],
          // the window stays above the dark until the dark has gone
          [go+3000,function(){ R.classList.remove('dark'); line.classList.remove('hush'); tell(); p._t=after(gone(p)?0:R.classList.contains('now')?400:900,function(){ p.classList.remove('act'); }); }]]);
        run.p=p;
      }
      // the last switch: a Sunday night, and then it is Monday
      function whole(s){
        var line=q(R,'.g-z .g-l');
        if(quiet){ say(line,'Monday. Still here.'); return; }
        play(s,1200,[
          [0,function(){ turn(s); R.classList.add('sunday'); }],
          [1100,function(){ line.classList.add('gone'); }],
          [3000,function(){ turn(s); R.classList.remove('sunday'); }],
          [4300,function(){ say(line,'Monday. Still here.'); }]]);
      }
      // the header's pale mist looks like fog on the night of the hackathons, so it goes while that is behind the bar
      var night=q(R,'.g-h'), clear=false;
      function mist(){ var r=night.getBoundingClientRect(), on=r.top<104&&r.bottom>bar(); if(on!==clear) Site.clear(clear=on); }

      // The window answers too, not only the switch under it. Where there is no switch it opens the story.
      // While something is dark, any tap brings the light back
      function click(e){
        var s=e.target.closest('.g-s'), p=e.target.closest('.g-p'), a=e.target.closest('.g-a'), who=p&&q(p,'.g-s')?(s||a)&&p:s, was=run;
        if(was&&(who===was.who||!who)){ if(performance.now()>was.free||e.target.closest('.g-t')) was.end(); return; }
        if(who&&p) press(p); else if(who) whole(s); else if(a) q(p,'.g-t').click();
      }
      R.addEventListener('click',click);

      // "Approach" in the menu stops where the last switch stands whole on the screen, just before the footer's mist begins
      var z=q(R,'.g-z');
      function size(){ z.setAttribute('data-off',Math.max(60,innerHeight-z.offsetHeight)); }
      size();

      return {size:size,frame:function(){ leave(); mist(); },kill:function(){ run=null; Site.clear(false); timers.forEach(clearTimeout); timers=[]; if(io) io.disconnect(); if(low) low.disconnect(); im.onload=null; R.removeEventListener('click',click); }};
    }
  };
})();

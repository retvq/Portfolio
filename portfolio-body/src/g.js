// Body g, "Lights out".
// One porcelain switch under each project. Turn it and the whole page goes dark, only the window still glows. Inside it the thing
// breaks in its own way, gets itself back up another way, turns its own switch on again, and one short line says what caught it.
// The hackathons have no switch, they already happened. The present job has a blank plate. The last switch is for the whole page.
(function(){

  // One screen each. what: said before anybody touches it.  then: what caught it, one line per press, round and round
  var LIST=[
    {id:'meetingiq',sky:'white',what:'Sends everyone their own minutes.',bar:['Teams transcript','The laptop, listening','Third in line','Last resort'],
     then:['The Teams transcript went. The laptop listened instead.','The laptop went too. The third of four has it.','Down to the last one. Still listening.','That was all four. I’ve put them back for you.'],
     // somebody is talking: nine bars that never stand quite still
     html:function(){ return '<div class="g-vo">'+[34,58,82,52,100,66,88,46,30].map(function(h,i){ return '<i><b style="height:'+h+'%;--t:'+(1.7+(i*37%11)/10)+'s;--d:-'+(i*53%17)/10+'s"></b></i>'; }).join('')+'</div>'; }},

    {id:'utilpulse',sky:'day',smp:1,what:'Tells work from an open laptop.',bar:['Today'],
     then:['That was a script clicking. None of it counted.','Same script again. Still none of it.'],
     // the time worked so far, and the hand that earns it
     html:function(){ return '<div class="g-cl"><b><span>6:42</span></b><small>hours worked</small></div><div class="g-cu"><i class="g-ta"></i>'+
       '<svg viewBox="0 0 24 24"><path d="M5 3l14 8.200-6.300 1.600-3.200 5.900z" fill="#0B2E63" stroke="#fff" stroke-width="1.600" stroke-linejoin="round"/></svg></div>'; }},

    {id:'crm',sky:'gold',smp:1,what:'Every flat in the building, and what it costs.',bar:['In Salesforce','In Frappe'],stay:1,
     then:['That was Salesforce. Here’s the same building in Frappe.','Still Frappe. The client kept this one.'],
     // one building, drawn twice. Yellow windows are the flats still free
     html:function(){ return '<i class="g-bk"></i>'+house(0,4,7,[5,10,19,24])+house(1,3,5,[2,7,12]); }},

    {id:'utildraw',sky:'dawn',smp:1,what:'Say what you need, it draws the flowchart.',bar:['First version','Second version','Third version'],
     then:['It always draws three. This is the second.','And this is the third.','And round to the first again.'],
     // the same four blocks every time, only their places change (g.css)
     html:function(){ return ['M15 50H85','M15 50L50 22L85 50L50 78Z','M15 19V40H38V60H62V81H85'].map(function(d,i){ return '<svg class="g-ln n'+i+'" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="'+d+'" vector-effect="non-scaling-stroke"/></svg>'; }).join('')+
       ['Lead','Call','Quote','Sale'].map(function(t,i){ return '<div class="g-bl b'+i+'"><i></i><span>'+t+'</span></div>'; }).join(''); }},

    {id:'rag',sky:'dusk',smp:1,what:'Ask a PDF something. It reads the charts too.',bar:['The model','Plain rules'],
     then:['The model ran out of quota. Plain rules answered.','The model is back, manners and all.'],
     html:function(){ return '<div class="g-as"><p>Which quarter went best?</p><p class="g-an">'+words('The third one. 78 leads, and still climbing.')+'<u></u></p><p class="g-ru">Q3: 78</p></div>'; }}
  ];

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function words(t){ return t.split(' ').map(function(w){ return '<span>'+w+'</span>'; }).join(' '); }
  // a building of so many flats side by side and so many floors, lit: the flats with a light on
  function house(k,wide,high,lit){
    var o='', gap=k?5:3, W=k?66:72, w=(W-10-gap*(wide-1))/wide, H=150, h=(H-14-gap*1.4*(high-1))/high, i, n;
    for(i=0;i<wide*high;i++){
      n=lit.indexOf(i);
      o+='<rect class="'+(n<0?'':'on l'+n)+'" style="--f:'+(high-1-Math.floor(i/wide))+'" x="'+(5+(i%wide)*(w+gap))+'" y="'+(6+Math.floor(i/wide)*(h+gap*1.4))+'" width="'+w+'" height="'+h+'" rx="'+(k?2.4:1)+'"/>';
    }
    return '<svg class="g-ho k'+k+'" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMax meet"><path d="M0 '+H+'V'+(k?6:0)+'a'+(k?'6 6 0 0 1 6-6H'+(W-6)+'a6 6 0 0 1 6 6':'0 0 0 0 1 0 0H'+W)+'V'+H+'Z"/>'+o+'</svg>';
  }

  // the switch: a round porcelain base with a small lamp in it, and a dial with a grip that turns
  function knob(label){ return '<button class="g-s rvw" aria-label="'+label+'"><i class="g-la"></i><span class="g-di"><i></i></span></button>'; }

  function screen(p){
    var n=project(p.id).n;
    return '<section class="g-p" data-g="'+p.id+'" data-n="0">'+
      '<div class="g-a rv">'+Site.sky(p.sky,1)+'<i class="g-ni"></i>'+
        '<div class="win" data-lit="'+p.sky+'"><div class="bar"><s></s><s></s><s></s><b>'+p.bar[0]+'</b>'+(p.smp?'<small>sample data</small>':'')+'</div>'+
          '<div class="scr"><div class="g-v" aria-hidden="true">'+p.html()+'</div></div></div></div>'+
      '<div class="g-c">'+knob('Switch off '+n)+
        '<h3><button class="g-t" data-story="'+p.id+'">'+n+Site.ico.arr+'</button></h3>'+
        '<p class="g-l" aria-live="polite">'+p.what+'</p></div></section>';
  }

  BODIES.g={
    n:'Lights out',
    d:'One switch under each project. Turn it off and watch it get back up.',

    html:function(){
      return '<section class="g-o" id="work"><h2 class="rv">Switch it off. <em class="sc">It gets back up.</em></h2></section>'+
        LIST.map(screen).join('')+
        '<section class="g-h rv">'+Site.sky('night',0)+'<h2>These <em class="sc">stay on</em></h2>'+
          '<ul><li><button class="g-t" data-story="sih">Smart India Hackathon'+Site.ico.arr+'</button></li><li>Smart Agro Hackathon</li><li><button class="g-t" data-story="devhack">DevHack'+Site.ico.arr+'</button></li></ul>'+
          '<p>Two national wins, and a hackathon three of us started.</p></section>'+
        '<section class="g-e"><p class="rv">I also spoke at Microsoft Season of&nbsp;AI, twice, and hosted three international IEEE conferences.</p></section>'+
        '<section class="g-j"><i class="g-s g-pl rv"><i class="g-la"></i><span class="g-di"></span></i><h3 class="rv">Switch to follow</h3><p class="g-l rv">Right now I’m on-site at L&amp;T&nbsp;Finance for Utilitarian Labs. Loan documents. Early days.</p></section>'+
        '<section class="g-z" id="approach" data-off="60"><h2 class="rv">I build the <em class="sc">way back</em> first</h2><div class="g-c rv">'+knob('Switch off the whole page')+'<p class="g-l" aria-live="polite">This one is for the whole page.</p></div></section>'+
        '<div class="g-dk" aria-hidden="true"></div><div class="g-su" aria-hidden="true"><i></i><p class="sc">Sunday night</p></div>';
    },

    init:function(R){
      var quiet=Covers.quiet, timers=[], busy=false, turns=new Map();
      function q(r,s){ return r.querySelector(s); }
      function all(r,s){ return [].slice.call(r.querySelectorAll(s)); }
      function after(ms,f){ var t=setTimeout(function(){ timers.splice(timers.indexOf(t),1); f(); },ms); timers.push(t); return t; }

      // ---- which screens are in sight. The others rest
      var io=window.IntersectionObserver?new IntersectionObserver(function(l){ l.forEach(function(e){ e.target.classList.toggle('see',e.isIntersecting); }); },{threshold:.12}):null;
      var screens=all(R,'.g-p');
      screens.forEach(function(p){ if(io) io.observe(p); else p.classList.add('see'); });
      // the night picture is fetched once the first switch is near, so the first press finds it there
      var im=new Image(), src='sc/night-'+(matchMedia('(max-aspect-ratio:9/10)').matches?'p':'w')+'.webp';
      after(1200,function(){ im.onload=function(){ all(R,'.g-ni,.g-su i').forEach(function(e){ e.style.backgroundImage='url('+src+')'; }); }; im.src=src; });

      function turn(s){ var a=(turns.get(s)||0)+90; turns.set(s,a); s.style.setProperty('--r',a+'deg'); }
      // one line makes room for the next
      function say(p,t){ p.classList.add('gone'); after(quiet?0:60,function(){ p.textContent=t; void p.offsetWidth; p.classList.remove('gone'); }); }

      // ---- UtilPulse: the hand clicks now and then, and a minute later it is a minute later
      var cl=q(R,'[data-g=utilpulse]'), num=q(cl,'.g-cl b'), cu=q(cl,'.g-cu'), ta=q(cl,'.g-ta'), min=402, stop=0, fake=false, STOPS=[[66,70],[74,58],[60,76]];
      function hand(i){ cu.style.transform='translate('+STOPS[i][0]+'cqw,'+STOPS[i][1]+'cqh)'; }
      function tap(){ if(ta.animate) ta.animate([{transform:'scale(.2)',opacity:.5},{transform:'scale(1)',opacity:0}],{duration:fake?260:700,easing:'ease-out'}); }
      function minute(){
        var o=num.lastChild, n=document.createElement('span'); min++;
        n.textContent=Math.floor(min/60)+':'+('0'+min%60).slice(-2); num.appendChild(n);
        if(n.animate){ n.animate([{opacity:0,transform:'translateY(.16em)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'}); o.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}); }
        after(320,function(){ o.remove(); });
      }
      function work(){
        after(3600,work);
        if(fake||document.hidden||!cl.classList.contains('see')||document.documentElement.classList.contains('s-open')) return;
        stop=(stop+1)%STOPS.length; hand(stop); after(1500,function(){ if(!fake){ tap(); minute(); } });
      }
      hand(0); if(!quiet) work();

      // ---- the answer: word by word, and the caret goes with it
      var an=q(R,'.g-an'), w=all(an,'span'), car=q(an,'u'); w[w.length-1].appendChild(car);
      function write(upto,ms){
        w.forEach(function(e){ e.classList.add('no'); });
        w.slice(0,upto).forEach(function(e,i){ after(ms*(i+1),function(){ e.classList.remove('no'); e.appendChild(car); }); });
      }

      // what is special about each break. The rest is in g.css: .down is broken, data-n says which way it runs now
      var FAIL={
        utilpulse:function(){ fake=true; for(var i=0;i<12;i++) after(120+i*150,tap); },
        rag:function(p){ if(p.dataset.n==='0') write(4,200); }
      }, HEAL={
        utilpulse:function(){ fake=false; },
        rag:function(p){ if(p.dataset.n==='0') write(w.length,quiet?0:170); }
      };

      function press(p,s){
        if(busy) return; busy=true;
        var d=LIST.filter(function(l){ return l.id===p.dataset.g; })[0], k=+p.dataset.k||0, line=q(p,'.g-l');
        function heal(){
          p.dataset.k=k+1; p.dataset.n=d.stay?1:(k+1)%d.bar.length; p.classList.remove('down');
          q(p,'.bar b').textContent=d.bar[p.dataset.n]; if(HEAL[d.id]) HEAL[d.id](p);
        }
        function light(){ R.classList.remove('dark'); line.classList.remove('hush'); say(line,d.then[d.stay?Math.min(k,d.then.length-1):k%d.then.length]); }
        if(quiet){ heal(); light(); busy=false; return; }
        turn(s); p.classList.add('act','down'); R.classList.add('dark'); line.classList.add('hush'); if(FAIL[d.id]) FAIL[d.id](p);
        after(2000,function(){ turn(s); heal(); });
        after(3000,light);
        after(3900,function(){ p.classList.remove('act'); busy=false; });
      }
      // the last switch: a Sunday night, and then it is Monday
      function whole(s){
        if(busy) return; busy=true; var line=q(R,'.g-z .g-l');
        if(quiet){ say(line,'Monday. Still here.'); busy=false; return; }
        turn(s); R.classList.add('sunday');
        after(1100,function(){ line.classList.add('gone'); });
        after(3000,function(){ turn(s); R.classList.remove('sunday'); });
        after(3900,function(){ say(line,'Monday. Still here.'); busy=false; });
      }
      function click(e){ var s=e.target.closest('button.g-s'); if(!s) return; R.classList.add('knows'); var p=s.closest('.g-p'); if(p) press(p,s); else whole(s); }
      R.addEventListener('click',click);

      return {kill:function(){ timers.forEach(clearTimeout); timers=[]; if(io) io.disconnect(); im.onload=null; R.removeEventListener('click',click); }};
    }
  };
})();

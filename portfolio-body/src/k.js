// Body k, "Ask me".
// An interview. The visitor's questions are set in print, and the page answers them one at a time, by hand or with a window.
//
// One question fills a screen, and the next one waits small at its foot. Scroll, and it travels up and grows until it is the
// large one. Then the old answer steps back and the new one arrives, so there is never more than one answer on the page.
// Tap the waiting question, and the page makes the same trip by itself. The next one then waits in the same place again, so a
// thumb can stay where it is and tap its way through the whole talk. Nothing depends on the tap: it is all plain page.
//
// At the end the voices change places. I ask, and the visitor has the small line.
(function(){

  // A turn is a question with one answer:
  //   hand   written by hand, one entry per line (wide: the lines on a laptop)      say   one plain sentence      id   the project it is about
  //   sky    then the answer is a window in this sky  list  [project, name, the rest of the line], or a line without a story
  var TALK=[
    {q:'What did you build?',say:'UtilPulse, in a team of two. It shows an office where the day went.',id:'utilpulse',sky:'day'},
    {q:'Does anyone use it?',hand:['About a','hundred,','every day.'],wide:['About a hundred,','every day.']},
    {q:'What broke?',say:'MeetingIQ takes the minutes. It lost a few, so I gave it three backups.',id:'meetingiq',sky:'white'},
    {q:'Good with people?',hand:['About 900,','so far.'],wide:['About 900, so far.'],say:'I hosted three international IEEE conferences.'},
    {q:'Any happy clients?',say:'A real estate firm put my CRM next to Salesforce, and took mine.',id:'crm',sky:'gold'},
    {q:'Where are you now?',hand:['At L&amp;T','Finance.'],wide:['At L&amp;T Finance.'],say:'On-site for Utilitarian Labs, building a way to catch loan papers that disagree.'},
    {q:'Ever win anything?',say:'Two national hackathons, one as a last-minute substitute.',id:'sih',sky:'night'},
    {q:'What else?',list:[['utildraw','UtilDraw','which draws flowcharts'],['devhack','DevHack','a hackathon I co-founded'],['rag','Multi-modal RAG','which reads PDFs'],'Two talks at Microsoft Season of AI']},
    {q:'How do we start?',say:'I ask before I build. So, my turn.',hand:['What’s slow','where you','work?'],wide:['What’s slow','where you work?'],end:'Let me tell you'}
  ];
  var MORE='The long answer';

  function name(id){ return WORK.filter(function(w){ return w.id===id; })[0].n; }
  function lines(l,cls){ return '<p class="k-h '+cls+'">'+l.map(function(t,i){ return '<span class="k-l" style="--i:'+i+'"><span>'+t+'</span></span> '; }).join('')+'</p>'; }
  function hand(t){ return !t.hand?'':t.wide?lines(t.hand,'k-tall')+lines(t.wide,'k-wide'):lines(t.hand,''); }
  function turn(t,i){
    var last=i===TALK.length-1, say=t.say?'<p class="k-t">'+t.say+(t.id?' <button class="k-m" data-story="'+t.id+'" aria-label="'+MORE+', '+name(t.id)+'">'+MORE+'</button>':'')+'</p>':'';
    return '<section class="k-b '+(t.sky?'k-pic':t.list?'k-lst':'k-wrd')+' k-'+(i+1)+'"'+(i?last?' id="approach"':'':' id="work"')+'>'+
      '<h2><button class="k-q"><span>'+t.q+'</span>'+Site.ico.arr+'</button></h2>'+
      '<div class="k-a">'+(last?say+hand(t):hand(t)+say)+
        (t.sky?'<div class="k-s">'+Site.sky(t.sky,1)+'<div class="k-w" data-cover="'+t.id+'-calm"></div></div>':'')+
        (t.list?'<ul>'+t.list.map(function(l){ return '<li>'+(typeof l==='string'?'<p class="k-n">'+l+'</p>':'<button class="k-n" data-story="'+l[0]+'"><b>'+l[1]+'</b>, '+l[2]+'</button>')+'</li>'; }).join('')+'</ul>':'')+
      '</div>'+
      (t.end?'<button class="k-e">'+t.end+Site.ico.arr+'</button>':'')+
    '</section>';
  }

  BODIES.k={
    n:'Ask me',
    d:'An interview. You ask, I answer, one question to a screen.',
    html:function(){ return TALK.map(turn).join(''); },

    init:function(R){
      var quiet=Covers.quiet, dead=false;
      var T=[].map.call(R.querySelectorAll('.k-b'),function(b){ return {b:b,q:b.querySelector('.k-q'),line:b.querySelector('.k-s')?.66:.6,y:0,k:-1}; });
      var VH=0, TOP=0, WAIT=0, SMALL=.5;      // on the screen: its height, where a question stands, where the next one waits, and how small
      var now=-1;                             // the question that is being answered

      // where every question stands. Measured once, so that scrolling only has to do sums
      function measure(){
        var y=scrollY; function px(e,p){ return parseFloat(getComputedStyle(e)[p]); }
        VH=innerHeight; TOP=px(R,'paddingTop'); WAIT=TOP+px(T[0].b,'minHeight');
        SMALL=px(R.querySelector('.k-t'),'fontSize')/px(T[0].q,'fontSize');
        T.forEach(function(t){ t.y=t.b.getBoundingClientRect().top+y; t.b.setAttribute('data-off',TOP); });
      }

      // A question grows on its way from the foot of the screen (k is 0) to the middle (k is 1).
      // A little before that, when it passes its line, it is asked. Without motion it is simply small, and then large.
      function place(){
        var y=scrollY, last=-1;
        T.forEach(function(t,i){
          var at=t.y-y, asked=at<VH*t.line, k=quiet?+asked:Math.max(0,Math.min(1,(WAIT-at)/(WAIT-VH*.5))), e=k*k*(3-2*k);
          if(asked) last=i;
          if(k===t.k) return; t.k=k;
          t.q.style.transform=k===1?'':'scale('+(SMALL+(1-SMALL)*e).toFixed(4)+')';
          t.q.lastChild.style.opacity=Math.max(0,1-k*3).toFixed(2);
        });
        if(last!==now){ now=last; answer(); }
      }

      // on: the one answer to be seen. said: it was written before, so when somebody comes back it is simply there.
      // For somebody who wants no motion nothing goes away again.
      function answer(){
        T.forEach(function(t,i){
          var on=quiet?i<=now:i===now;
          t.b.classList.toggle('on',on); if(on) t.b.classList.add('said');
          t.q.tabIndex=i===now?-1:0;                   // it is being answered: nothing left to press
        });
      }

      function ask(t){ Site.glide(function(){ return t.b.getBoundingClientRect().top+scrollY-TOP; },1150); }
      T.forEach(function(t){
        t.q.addEventListener('click',function(){ ask(t); });
        var s=t.b.querySelector('.k-s'); if(s) s.addEventListener('click',function(){ t.b.querySelector('.k-m').click(); });
      });
      R.querySelector('.k-e').addEventListener('click',function(){ Site.go('contact'); });

      measure(); place();
      var ro=window.ResizeObserver?new ResizeObserver(function(){ if(!dead){ measure(); place(); } }):null; if(ro) ro.observe(R);
      return {
        frame:function(){ place(); return false; },
        size:function(){ measure(); place(); },
        kill:function(){ dead=true; if(ro) ro.disconnect(); }
      };
    }
  };
})();

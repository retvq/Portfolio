// Body k, "Ask me".
// An interview. The visitor's questions are set in print, and the page answers them one at a time, by hand or with a window.
//
// One question fills a screen, and the next one waits small at its foot. Scroll, and it travels up and grows until it is the
// large one, and then it is answered. Two sentences never stand on one screen: the old one makes room just before the next
// one comes. A window says nothing, so it comes a little before its sentence, and goes on its way up until most of it is
// under the bar. That way no screen between two questions is left half empty.
// Tap the waiting question, and the page makes the same trip by itself. The next one then waits in the same place again, so a
// thumb can stay where it is and tap its way through the whole talk. Nothing depends on the tap: it is all plain page.
//
// At the end the voices change places. I ask, and the visitor has the small line.
(function(){

  // A turn is a question with one answer:
  //   hand   written by hand, one entry per line (wide: the lines on a laptop)      say   one plain sentence      id   the project it is about
  //   sky    then the answer is a window in this sky  list  [project, name, the rest of the line]
  var TALK=[
    {q:'What did you build?',say:'UtilPulse, in a team of two. It shows an office where the day went.',id:'utilpulse',sky:'day'},
    {q:'Does anyone use it?',hand:['About a','hundred,','every day.'],wide:['About a hundred,','every day.']},
    {q:'Ever break anything?',say:'MeetingIQ takes the minutes. It lost a few, so I gave it three backups.',id:'meetingiq',sky:'white'},
    {q:'Good with people?',hand:['About 900,','so far.'],wide:['About 900, so far.'],say:'As a host of three IEEE conferences, plus&nbsp;two talks at Microsoft Season of&nbsp;AI.'},
    {q:'Any real clients?',say:'A real estate firm put my Frappe CRM next to Salesforce, and chose Frappe.',id:'crm',sky:'gold'},
    {q:'Where are you now?',hand:['At L&amp;T','Finance.'],wide:['At L&amp;T<i> Finance.</i>'],say:'On-site for Utilitarian Labs. Five of us, out to catch loan papers that disagree.'},
    {q:'Ever win anything?',say:'Two national hackathons: Smart&nbsp;Agro, then Smart&nbsp;India as a stand-in.',id:'sih',sky:'night'},
    {q:'What else?',list:[['utildraw','UtilDraw','which draws flowcharts'],['devhack','DevHack','a hackathon I co-founded'],['rag','Multi-modal RAG','which reads PDFs']]},
    {q:'How do we start?',say:'I ask before I build.',hand:['What’s slow','where you','work?'],wide:['What’s slow','where you work?'],end:'Let me tell you'}
  ];
  var MORE='The long answer';

  function name(id){ return WORK.filter(function(w){ return w.id===id; })[0].n; }
  function lines(l,cls){ return '<p class="k-h '+cls+'">'+l.map(function(t,i){ return '<span class="k-l" style="--i:'+i+'"><span>'+t+'</span></span> '; }).join('')+'</p>'; }
  function hand(t){ return !t.hand?'':t.wide?lines(t.hand,'k-tall')+lines(t.wide,'k-wide'):lines(t.hand,''); }
  function turn(t,i){
    var last=i===TALK.length-1, say=t.say?'<p class="k-t'+(t.sky?' k-o':'')+'">'+t.say+(t.id?' <button class="k-m" data-story="'+t.id+'" aria-label="'+MORE+', '+name(t.id)+'">'+MORE+'</button>':'')+'</p>':'';
    return '<section class="k-b '+(t.sky?'k-pic':t.list?'k-lst':'k-wrd')+(t.sky==='night'?' k-ngt':'')+' k-'+(i+1)+'"'+(i?last?' id="approach"':'':' id="work"')+'>'+
      '<h2><button class="k-q"><span>'+t.q+'</span>'+Site.ico.arr+'</button></h2>'+
      '<div class="k-a'+(t.sky?'':' k-o')+'">'+(last?say+hand(t):hand(t)+say)+
        (t.sky?'<div class="k-s k-o">'+Site.sky(t.sky,1)+'<div class="k-w" data-cover="'+t.id+'-calm"></div></div>':'')+
        (t.list?'<ul>'+t.list.map(function(l){ return '<li><button class="k-n" data-story="'+l[0]+'"><b>'+l[1]+'</b> '+l[2]+'</button></li>'; }).join('')+'</ul>':'')+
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
      var T=[].map.call(R.querySelectorAll('.k-b'),function(b){ return {b:b,q:b.querySelector('.k-q'),s:b.querySelector('.k-s'),pic:b.classList.contains('k-pic'),y:0,k:-1}; });
      var NIGHT=T.filter(function(t){ return t.b.classList.contains('k-ngt'); })[0], isDark=false;
      var VH=0, TOP=0, WAIT=0, SMALL=.5;      // on the screen: its height, where a question stands, where the next one waits, and how small
      var now=-1;                             // the question that is being answered

      // How far below the top of the body every question stands. Where the body itself is, is asked anew each time:
      // the header above it is still growing for some seconds after the page has opened.
      function measure(){
        var top=R.getBoundingClientRect().top, wide=innerWidth>innerHeight; function px(e,p){ return parseFloat(getComputedStyle(e)[p]); }
        VH=innerHeight; TOP=px(R,'paddingTop'); WAIT=TOP+px(T[0].b,'minHeight');
        SMALL=px(R.querySelector('.k-t'),'fontSize')/px(T[0].q,'fontSize');
        // How high up the screen a question has to be (1 is the lower edge) for its words and for its window to come ...
        T.forEach(function(t,i){
          t.y=t.b.getBoundingClientRect().top-top; t.b.setAttribute('data-off',TOP);
          t.come=!i?.66:T[i-1].pic?.62:t.pic?(wide?.58:.45):.5; t.see=t.pic?.7:t.come;
        });
        // ... and how high the next one, for them to leave again
        T.forEach(function(t,i){ var n=T[i+1]; t.hush=n?n.come:0; t.gone=!n?0:!t.pic?n.come:t===NIGHT&&wide?.3:.38; });
      }

      // A question grows on its way from the foot of the screen (k is 0) to the middle (k is 1).
      // Without motion it is simply small, and then large.
      function place(){
        var r=R.getBoundingClientRect(), last=-1, i, t, at, k, e, next;
        R.classList.toggle('k-up',r.top<0);              // only now is there something to fade under the bar, see k.css
        for(i=0;i<T.length;i++){
          t=T[i]; at=(t.y+r.top)/VH;
          next=quiet||!T[i+1]?1:(T[i+1].y+r.top)/VH;     // for somebody who wants no motion no answer goes away again
          if(at<t.come) last=i;
          t.b.classList.toggle('see',at<t.see&&next>=t.gone);
          show(t,at<t.come&&next>=t.hush);
          k=quiet?+(at<t.come):Math.max(0,Math.min(1,(WAIT/VH-at)/(WAIT/VH-.5))); if(k===t.k) continue;
          t.k=k; e=k*k*(3-2*k);
          t.q.style.transform=k===1?'':'scale('+(SMALL+(1-SMALL)*e).toFixed(4)+')';
          t.q.lastChild.style.opacity=Math.max(0,1-k*3).toFixed(2);
        }
        if(last!==now){ now=last; T.forEach(function(t,i){ t.q.tabIndex=i===now?-1:0; }); }      // it is being answered: nothing left to press
        R.classList.toggle('k-bye',r.bottom<VH*.6);      // here comes the footer, with a question and a button of its own
        r=NIGHT.s.getBoundingClientRect(); dark(r.top<150&&r.bottom>40&&NIGHT.b.classList.contains('see'));
      }
      // the header lays a pale mist behind its bar and a little below it, and the night would look foggy in it
      function dark(on){ if(on!==isDark) Site.clear(isDark=on); }

      // on: the answer is there. said: it was written before, so when somebody comes back it is simply there
      function show(t,on){ t.b.classList.toggle('on',on); if(on) t.b.classList.add('said'); }

      function ask(t){ Site.glide(function(){ return t.b.getBoundingClientRect().top+scrollY-TOP; },1150); }
      T.forEach(function(t){
        t.q.addEventListener('click',function(){ ask(t); });
        if(t.s) t.s.addEventListener('click',function(){ t.b.querySelector('.k-m').click(); });
      });
      R.querySelector('.k-e').addEventListener('click',function(){ Site.go('contact'); });

      measure(); place();
      // the body changes its own height, or something above it does
      var ro=window.ResizeObserver?new ResizeObserver(function(){ if(!dead){ measure(); place(); } }):null; if(ro){ ro.observe(R); ro.observe(document.body); }
      return {
        frame:function(){ place(); return false; },
        size:function(){ measure(); place(); },
        // a phone is turned: the same question stands in the same place again, and what is left of its answer too
        mark:function(){
          var r=R.getBoundingClientRect(), y=TOP-r.top, i=T.length-1; if(r.top>VH/2||r.bottom<VH/2) return null;
          while(i&&T[i].y>y+1) i--;
          return {i:i,k:(y-T[i].y)/T[i].b.offsetHeight};
        },
        back:function(m){ scrollTo(0,scrollY+R.getBoundingClientRect().top+T[m.i].y+m.k*T[m.i].b.offsetHeight-TOP); },
        kill:function(){ dead=true; if(ro) ro.disconnect(); dark(false); }
      };
    }
  };
})();

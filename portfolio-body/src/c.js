// Body c, "The Monday Paper": a morning broadsheet that somebody has already gone through with a pen.
// The projects are the news, the bugs are the corrections, and the yellow marks are all a busy reader needs.
BODIES.c=(function(){

  // ---- small helpers for the words -------------------------------------------------------------

  // [[words]] become a stroke of yellow marker. Each word carries its own piece, so the stroke
  // runs on across line breaks and only ever has to scale
  function marks(t){
    return t.replace(/\[\[(.+?)\]\]/g,function(_,s){
      var w=s.split(' '), step=Math.min(55,900/w.length);
      return '<mark class="pp-hi" data-pen>'+w.map(function(x,i){
        return '<i style="--i:'+Math.round(i*step)+'ms">'+x+'</i>';
      }).join(' ')+'</mark>';
    });
  }

  // {{wrong|right}} is struck out by hand and written in again
  function proof(t){
    return t.replace(/\{\{(.+?)\|(.+?)\}\}/g,function(_,a,b){
      return '<span class="pp-fix" data-pen><del>'+a+'</del> <ins class="sc">'+b+'</ins></span>';
    });
  }

  function p(t,c){ return '<p'+(c?' class="'+c+'"':'')+'>'+marks(t)+'</p>'; }

  // the paper's photograph: a painted sky with the project's monitor standing in it
  function photo(id,cap,cls,clouds){
    var w=WORK.filter(function(x){ return x.id===id; })[0];
    return '<figure class="pp-ph pp-ph-'+id+' '+(cls||'')+'">'+
        '<div class="pp-sky">'+Site.sky(w.sky,clouds==null?2:clouds)+'<div class="pp-mon" data-cover="'+id+'"></div></div>'+
        '<figcaption>'+cap+'</figcaption>'+
      '</figure>';
  }

  function more(id,t){ return '<button class="pp-more" data-story="'+id+'">'+(t||'The full story')+Site.ico.arr+'</button>'; }

  // the line at the top of a newspaper page: section, page number
  function folio(l,r){ return '<div class="pp-folio"><span>'+l+'</span>'+(r?'<span>'+r+'</span>':'')+'</div>'; }

  // ---- the pages ---------------------------------------------------------------------------------

  var INDEX=[['Corrections','2','.pp-slip'],['Property','3','.pp-prop'],['Technology','4','.pp-tech'],['Sport','5','.pp-sport'],['Home news','6','.pp-home'],['Interview','7','.pp-talk'],['Opinion','8','.pp-op'],['Classifieds','9','.pp-ads']];

  function front(){
    return '<div class="pp-in pp-front">'+
      '<header class="pp-mast" data-pen>'+
        '<p class="pp-ear"><b>Weather</b>Clear skies, as you will have noticed on the way down.</p>'+
        '<h2>The Monday Paper</h2>'+
        '<p class="pp-ear r"><b>Price</b>Four minutes of your morning.</p>'+
      '</header>'+
      '<div class="pp-date"><span>Bengaluru edition</span><span>In a hurry? '+marks('[[Read only the yellow.]]')+'</span><span>Everything in here happened</span></div>'+

      '<article class="pp-lead">'+
        '<h3>Built by two, running for a hundred</h3>'+
        photo('utilpulse','The team view in UtilPulse. Names and hours are samples.')+
        '<div class="pp-lt">'+
          p('UtilPulse shows how a workday actually goes. The first complaint was about the clock.','pp-deck')+
          p('Managers at Utilitarian Labs asked for a live screen on demand, screenshots at intervals they choose, and a feed of the apps and sites in use. Two of us built it from scratch.')+
          p('It is now in daily use by [[about 100 people, with 99.95% uptime]], and 15 managers get its report every day.')+
          more('utilpulse')+
          '<nav class="pp-inside" aria-label="Inside this paper"><h4>Inside</h4><ul>'+INDEX.map(function(x){
            return '<li><button data-to="'+x[2]+'"><span>'+x[0]+'</span><u></u><b>'+x[1]+'</b></button></li>';
          }).join('')+'</ul></nav>'+
        '</div>'+
      '</article>'+

      '<div class="pp-second">'+
        '<article class="pp-miq">'+
          '<h3>An hour of talking, two minutes of waiting</h3>'+
          photo('meetingiq','MeetingIQ trying the next way in. Sample names.')+
          '<div class="pp-tx">'+
            p('MeetingIQ writes [[personal minutes for everyone in the meeting]], each with their own tasks, and has them in the right inbox about two minutes after an hour-long call.')+
            p('If one way of transcribing fails it tries the next. There are four. So far: 90+ meetings, about 450 emails.')+
            more('meetingiq')+
          '</div>'+
        '</article>'+
        '<aside class="pp-brief"><h4>In brief</h4>'+
          p('<b>On site.</b> The author spends his weekdays at L&amp;T Finance, checking loan documents with a team of five and some AI.')+
          p('<b>On stage.</b> Two talks at Microsoft Season of AI.')+
          p('<b>On a roll.</b> [[Two national hackathon wins]]: Smart Agro in 2023, Smart India in 2024.')+
        '</aside>'+
      '</div>'+
    '</div>';
  }

  // the bugs, set larger than any paper would dare
  function corrections(){
    var C=[
      ['UtilPulse counted everybody’s hours {{right|wrong}}.','That was the first complaint. Idle now means a real person stopped, and a script faking clicks no longer counts as one.'],
      ['YouTube is {{never|sometimes}} work.','A video about Salesforce is. The most specific rule wins: app, then website, then keyword.'],
      ['The minutes {{always arrived|arrive now}}.','Some went missing. Each time, I found the cause and added a backup, so there are four ways to transcribe and two ways to send.'],
      ['UtilDraw was ready for big charts {{from day one|later}}.','They were slow, because I hadn’t planned for them. Now only the blocks being moved get redrawn.']
    ];
    return '<section class="pp-in pp-slipw"><div class="pp-slip" data-pen>'+
      '<header><h3>Corrections <em class="sc">and clarifications</em></h3><p>Most papers print these small.</p></header>'+
      '<ol>'+C.map(function(c){ return '<li><h4>'+proof(c[0])+'</h4><p>'+c[1]+'</p></li>'; }).join('')+'</ol>'+
    '</div></section>';
  }

  // two facing pages with a fold between them
  function spread(){
    return '<div class="pp-in pp-spread">'+
      '<article class="pp-prop">'+folio('Property','3')+
        '<h3>Client tries Frappe next to Salesforce, goes with Frappe</h3>'+
        photo('crm','Pick a floor, see every flat. Sample data.')+
        '<div class="pp-tx">'+
          p('A real estate company was paying heavy licence fees and asked if Frappe could do the same job. I sat with their team twice, then rebuilt their sales screen beside the original. [[They went with Frappe.]]')+
          more('crm')+
        '</div>'+
      '</article>'+
      '<article class="pp-tech">'+folio('Technology','4')+
        '<h3>Say a flowchart out loud, get three to choose from</h3>'+
        photo('utildraw','One sentence in, three versions out. Sample data.')+
        '<div class="pp-tx">'+
          p('UtilDraw takes text, a picture or a voice note and draws [[three versions, each with a confidence score]]. It learned from 4+ years of the team’s own charts, once somebody had cleaned them. Somebody was also the whole team.')+
          more('utildraw')+
        '</div>'+
      '</article>'+
    '</div>';
  }

  // the back page, printed on dark stock
  function sport(){
    var T=[['Proposals, nationwide','500+'],['Finalists for our problem','5'],['Hours of finale','36']];
    return '<section class="pp-sport"><div class="pp-in">'+folio('Sport','5')+
      '<h3>Late substitute helps win national final</h3>'+
      '<div class="pp-pitch">'+
        photo('sih','How 500 becomes one.')+
        '<div class="pp-st">'+
          p('A teammate fell ill, I was pulled in, and I [[led the AI work]] for the Smart India Hackathon 2024.','pp-deck')+
          '<table><caption>Final table</caption><tbody>'+T.map(function(r){ return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'; }).join('')+
            '<tr class="w" data-pen><td>Winner</td><td>1</td></tr></tbody></table>'+
          p('We read paper hospital registers in one scan and tracked 22 kinds of disease. My part found gaps in health policy and proposed 10 new ones.')+
          more('sih')+
        '</div>'+
      '</div>'+
    '</div></section>';
  }

  // one big picture with the story wrapped round both sides
  function home(){
    return '<article class="pp-in pp-home">'+folio('Home news','6')+
      '<h3>College without a hackathon starts one. 500 companies get a polite email</h3>'+
      '<div class="pp-wrap">'+
        '<div class="pp-tx l">'+p('Three of us built DevHack from zero, our college’s first 36-hour hackathon. No templates, no contacts, and no idea what a sponsor deck looked like.')+
          p('Every email was written for the one company it went to.')+'</div>'+
        photo('devhack','500 asked, 60 said yes.')+
        '<div class="pp-tx r">'+p('Each yes became the pitch for the next. [[60+ partners signed, about 50 closed by me.]]')+
          p('By 2025 it had 3,500+ registrations. Two of the three winners came from other colleges.')+more('devhack')+'</div>'+
      '</div>'+
    '</article>';
  }

  // the profile piece
  function talk(){
    var Q=[
      ['Where do you work?','At Utilitarian Labs, as an AI developer. These days [[on site at L&amp;T Finance]], in a team of five, on AI-assisted checks of loan documents.'],
      ['What did you do there first?','UtilDraw, on my own. Then UtilPulse and MeetingIQ from scratch, as one of two core developers.'],
      ['How do you start?','I sit with the people who’ll use the thing and find what’s slow or broken. Then I build the working version, end to end.'],
      ['And at weekends?','Hackathons, mostly. I’ve won two national ones and started one.']
    ];
    return '<section class="pp-in pp-talk">'+folio('Interview','7')+
      '<div class="pp-tg"><blockquote>I like starting where the problem is <em class="sc">messy</em></blockquote>'+
      '<dl>'+Q.map(function(q){ return '<div><dt>'+q[0]+'</dt><dd>'+marks(q[1])+'</dd></div>'; }).join('')+'</dl></div>'+
    '</section>';
  }

  // how I work: one column of opinion, with the four lessons marked in it
  function opinion(){
    return '<section class="pp-in pp-op" id="approach" data-off="96">'+folio('Opinion','8')+
      '<div class="pp-og"><header><h3>The hard way, <em class="sc">recommended</em></h3><p>By Ritvik Vasundh</p></header>'+
      '<div class="pp-essay">'+
        p('[[The requirement call is the first commit.]] I’d rather spend an hour with a client than a week building the wrong thing. [[Prove the hardest part before you promise anything.]] We said yes to UtilPulse only after one laptop had streamed its screen to another, with no cloud in between.')+
        p('[[Every backup exists because something once broke.]] That is how a meeting tool ends up with four ways to transcribe. And [[ship small, ship often]], so there is working software to argue about within days.')+
      '</div></div>'+
    '</section>';
  }

  function classifieds(){
    var A=[
      ['Speech pipelines','Four layers deep, one for each time it broke.'],
      ['Full-stack platforms','Desktop agent to dashboard. In daily use. Inspection welcome.'],
      ['Fallback-first design','For anyone who has ever said “it worked in the demo”.'],
      ['Client discovery','Will sit with your team for an hour and ask where it hurts.'],
      ['AI agents and tool calling','Well behaved. Use the tools they are given and no others.'],
      ['Lost','One set of meeting minutes. Last seen before the second backup.']
    ];
    return '<section class="pp-in pp-ads">'+folio('Classifieds','9')+
      '<div class="pp-ag">'+
        '<article class="pp-rag"><h3>Free to a good home</h3>'+
          photo('rag','It shows where it looked. Sample data.')+
          '<div class="pp-tx">'+
          p('One multi-modal RAG, open source. Reads the text, the tables and the figures in a PDF, and [[shows the passages it used]]. If the model runs out of quota, rules take over.')+
          '<div class="pp-two">'+more('rag')+'<a class="pp-more" href="https://github.com/retvq/Multi-Modal-RAG" target="_blank" rel="noopener">Collect it on GitHub'+Site.ico.up+'</a></div></div>'+
        '</article>'+
        '<div class="pp-small">'+A.map(function(a){ return '<p><b>'+a[0]+'.</b> '+a[1]+'</p>'; }).join('')+'</div>'+
      '</div>'+
    '</section>';
  }

  // the advert somebody has put a ring round
  function wanted(){
    return '<section class="pp-in pp-wantw"><div class="pp-want" data-pen><svg class="pp-ring" aria-hidden="true"><path/></svg>'+
      '<h3>Situation <em class="sc">wanted</em></h3>'+
      '<p>AI production engineer, Bengaluru. Starts where the problem is messy, stays until it runs. Full time or freelance.</p>'+
      '<a class="pp-mail" href="mailto:'+ME.mail+'">'+ME.mail+'</a>'+
      '<div class="pp-cv">'+ME.cv.map(function(c){ return '<a href="'+c[1]+'" target="_blank" rel="noopener">Resume, '+c[0]+Site.ico.up+'</a>'; }).join('')+
        '<a href="'+ME.li+'" target="_blank" rel="noopener">LinkedIn'+Site.ico.up+'</a><a href="'+ME.gh+'" target="_blank" rel="noopener">GitHub'+Site.ico.up+'</a></div>'+
    '</div>'+
    '<p class="pp-imp">Written, broken and corrected by Ritvik Vasundh. Next edition: Monday.</p></section>';
  }

  // ---- behaviour ---------------------------------------------------------------------------------

  function init(root){
    var pens=[].slice.call(root.querySelectorAll('[data-pen]')), io=null, ad=root.querySelector('.pp-want');

    // a pen mark is made when its line has come well into view, or has already gone past
    function on(e){ e.classList.add('on'); }
    if(window.IntersectionObserver){
      io=new IntersectionObserver(function(l){ l.forEach(function(e){
        if(e.isIntersecting||e.boundingClientRect.bottom<0){ on(e.target); io.unobserve(e.target); }
      }); },{rootMargin:'0px 0px -22% 0px'});
      pens.forEach(function(e){ io.observe(e); });
    } else pens.forEach(on);

    // the ring is drawn for the real size of the advert, a little past where it started
    function ring(){
      var s=ad.querySelector('svg'), w=s.clientWidth, h=s.clientHeight, r=function(x,y){ return (x*w).toFixed(1)+' '+(y*h).toFixed(1); };
      if(!w) return;
      s.setAttribute('viewBox','0 0 '+w+' '+h);
      var d='M'+r(.62,.035)+'C'+r(.30,-.02)+' '+r(.015,.10)+' '+r(.012,.46)+'C'+r(.01,.86)+' '+r(.24,.985)+' '+r(.52,.982)+'C'+r(.84,.978)+' '+r(.992,.84)+' '+r(.988,.50)+'C'+r(.985,.14)+' '+r(.74,.03)+' '+r(.40,.075), q=s.firstChild;
      q.setAttribute('d',d); q.setAttribute('pathLength','1');
    }
    ring();

    root.addEventListener('click',jump);
    function jump(e){
      var b=e.target.closest&&e.target.closest('[data-to]'); if(!b) return;
      var t=root.querySelector(b.getAttribute('data-to'));
      if(t) Site.glide(t.getBoundingClientRect().top+scrollY-(innerWidth<760?74:100),1100);
    }
    return {size:ring,kill:function(){ if(io) io.disconnect(); root.removeEventListener('click',jump); }};
  }

  return {n:'The Monday Paper',d:'A morning newspaper. The projects are the news, the bugs are the corrections.',
    html:function(){ return '<div class="pp" id="work" data-off="84">'+front()+corrections()+spread()+sport()+home()+talk()+opinion()+classifieds()+wanted()+'</div>'; },
    init:init};
})();

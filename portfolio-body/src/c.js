// Body c, "The Monday Paper": a morning broadsheet that somebody has already gone through with a pen.
// The projects are the news, the bugs are the corrections, and a reader in a hurry only needs the yellow.
// Printed words are set in type. Everything in script, blue or yellow was added by hand.
BODIES.c=(function(){

  // ---- the stories -----------------------------------------------------------------------------------
  // Headlines, decks and captions come from COPY.c. The running text is COPY.c's too, but it is kept here
  // because the pen works on it word by word:
  //   {yellow marker}    [only in the wide edition]    |only in the phone edition|

  var T={
    hurry:'In a hurry? {Read only the yellow}',
    utilpulse:[
      '[Managers at Utilitarian Labs wanted a live screen when they asked for one, and a record of the apps and sites in use. Two developers got one laptop to show its screen on another, and only then agreed to build it.]',
      'The platform now takes about 27,000 screenshots a day and {has held 99.95% uptime.}[ Fifteen managers get a daily report. Staff and managers were soon united on one point: the clock was wrong. See Corrections.]'],
    meetingiq:[
      'MeetingIQ sends each person at a meeting {their own minutes and their own tasks.}| 90+ meetings so far.|',
      '[The company had been paying for note-taking tools while good transcripts sat unread in Teams.]'],
    brief:[
      '<b>Conferences.</b> {Three international IEEE conferences, about 900 people in all,} had the same organising host. He also writes this paper.',
      '<b>Agriculture.</b> He won Smart Agro Hackathon 2023 as well, which makes {two national titles.}',
      '<b>Public speaking.</b> He has appeared at Microsoft Season of AI, twice.',
      '[<b>Paperwork.</b> A tool that drafts proposals and requirement documents from client conversations is about 60% his work.]'],
    crm:[
      'A real estate company[, which this paper has agreed not to name,] was paying heavily for Salesforce and asked whether Frappe would do.[ It got a trial, with both systems on the table.]',
      'The developer {met the sales team twice before building it.}[ The cost sheet reached pre-production, and a teammate has since taken the project on.]'],
    utildraw:[
      'UtilDraw accepts speech, typing or a picture. It works from {1,500+ of the team’s old charts,} which somebody had to clean up[ first]. [That somebody was also the entire development team. It was his first project at the company, where charts had been drawn by hand for 4+ years.]'],
    sih:[
      'He was called up when a teammate was taken ill, and {ended up in charge of the AI.}[ After two months of late nights in the college labs, the side was one of five picked for its problem.]',
      '[Their entry read paper hospital registers in one scan and proposed 10 new health policies. With judging still under way, one judge joked that they could relax.]'],
    devhackL:[
      'Three students set up DevHack[, their college’s first 36-hour hackathon. They had no templates, no contacts and no idea what a sponsor deck looked like. Every email was written for the one company it went to]. 60+ companies said yes, and {this paper’s author signed most of them.}'],
    devhackR:[
      '[Registrations went from 2,000+ in 2024 to 3,500+ a year later, when it became an official Major League Hacking partner.]',
      '[Two of its three winners came from other colleges, and so did nearly everybody they beat.]'],
    who:[
      'Ritvik Vasundh, a 2026 computer science graduate of Dayananda Sagar University, has an unusual first request. He wants to be {shown the version that doesn’t work.}',
      'He joined Utilitarian Labs as an intern in February 2026 and {was full-time by April.}[ Two products in this edition were built there from scratch: MeetingIQ by him alone, UtilPulse by him and one other core developer.]'],
    now:[
      'He currently works on-site at L&amp;T Finance, where the team is teaching software to check loan applications. His part {compares each field across about five documents} and attaches a confidence score. The work is at an early stage.'],
    opinion:[
      '{I would sooner lose an hour to a phone call than a week to the wrong screen.}[ The property story in this edition began with two conversations and no code at all.]',
      '{Never say yes in the room.} A judge once recommended a model to us during a national final.[ I could have agreed, to look clever, or argued, to look cleverer.] I said we’d check. It had been trained for something else.',
      'Show me a system with four ways to transcribe a meeting and I’ll show you {the mornings when the minutes didn’t come.}[ Each of the backups went in after some had already gone missing.]',
      '{Give people something small that runs}[, within days], and they’ll tell you what’s wrong with it. Nobody has ever found a bug in a slide deck, which ought to worry us.'],
    // the monitor on the sports page already has the 500+ proposals and the five finalists, so the table has the rest
    match:[['Substitutions','1'],['Training','2 months'],['Full time','36 hours'],['Result','Won']],
    rag:[
      'Multi-modal RAG. Answers questions about a PDF {from its text, its tables and its figures,} and shows its sources, unlike some.[ When the language model runs out of quota, a set of rules takes over the desk.]'],
    // the small ads, cut down for the phone, where the paper charges by the word
    ads:['Reads tables.','One careful owner.','Viewings welcome.','Survives the demo.','Asks where it hurts.','House-trained.','One set of meeting minutes.']
  };

  // ---- the pen ------------------------------------------------------------------------------------------

  // yellow marker. Each word carries its own piece of the stroke, so it runs on across line breaks
  // and only ever has to scale
  function marker(phrase){
    var w=phrase.split(' '), step=Math.min(55,900/w.length);
    return '<mark class="pp-hi" data-pen>'+w.map(function(x,i){
      return '<i style="--i:'+Math.round(i*step)+'ms">'+x+'</i>';
    }).join(' ')+'</mark>';
  }

  // the three marks explained above
  function ink(t){
    return t.replace(/\{([^}]+)\}/g,function(_,x){ return marker(x); })
      .replace(/\[([^\]]+)\]/g,'<span class="pp-w">$1</span>')
      .replace(/\|([^|]+)\|/g,'<span class="pp-s">$1</span>');
  }

  // one correction: the wrong words are struck out, the right ones written in after them.
  // The sentence it belongs to is set large, the rest of the note small.
  // Written word by word, so that a longer note can wrap like handwriting does; the full stop (u) stays with
  // the last word and is not there before it
  function fix(c){
    var end=c.post.indexOf('. ')+1||c.post.length, tail=c.post.slice(0,end).trim(), note=c.post.slice(end).trim();
    var stop=/^[.,]/.test(tail)?tail.charAt(0):'', w=c.right.split(' ');
    var ins=w.map(function(x,i){
      return '<span><i style="--i:'+(600+i*170)+'ms">'+x+'</i>'+(i===w.length-1&&stop?'<u style="--i:'+(950+i*170)+'ms">'+stop+'</u>':'')+'</span>';
    }).join(' ');
    return '<li data-pen><h4>'+c.pre+'<del>'+c.wrong+'</del> <ins>'+ins+'</ins> '+tail.slice(stop.length)+'</h4>'+
      (note?text([note]):'')+'</li>';
  }

  // ---- pieces of a page ----------------------------------------------------------------------------------

  function p(t,cls){ return '<p'+(cls?' class="'+cls+'"':'')+'>'+ink(t)+'</p> '; }
  // a whole paragraph in square brackets is left out of the phone edition altogether, gap and all
  function text(l){ return l.map(function(t){ return /^\[[^\]]*\]$/.test(t)?p(t.slice(1,-1),'pp-w'):p(t); }).join(''); }
  function title(h){ return h.join(' '); }
  function script(h){ return h[0]+' <em class="sc">'+h[1]+'</em>'; }
  function more(id){ return '<button class="pp-more" data-story="'+id+'">'+COPY.c.more+Site.ico.arr+'</button>'; }

  // the paper's photograph: a painted sky with the project's monitor standing in it
  function photo(id){
    var w=WORK.filter(function(x){ return x.id===id; })[0];
    return '<figure class="pp-ph"><div class="pp-sky">'+Site.sky(w.sky,2)+'<div class="pp-mon" data-cover="'+id+'"></div></div>'+
      '<figcaption>'+COPY.c.projects[id].cap+'</figcaption></figure>';
  }

  // a number set large at the foot of a column
  function fig(n,t){ return '<p class="pp-fig"><b>'+n+'</b><span>'+t+'</span></p>'; }

  // the line at the top of a newspaper page: the section and the page number the index points to
  function folio(sec,n){ return '<div class="pp-folio"><span>'+sec+'</span><span>'+n+'</span></div>'; }

  // ---- the pages -------------------------------------------------------------------------------------------

  var INDEX=[['Corrections',2,'.pp-slipw'],['Property',3,'.pp-prop'],['Technology',4,'.pp-tech'],['Sport',5,'.pp-sport'],
             ['Home news',6,'.pp-home'],['Profile',7,'.pp-who'],['Opinion',8,'.pp-op'],['Classifieds',9,'.pp-ads']];

  function front(C){
    var u=C.projects.utilpulse, m=C.projects.meetingiq, M=C.mast;
    return '<div class="pp-in pp-front">'+
      '<header class="pp-mast">'+
        '<p class="pp-ear"><b>'+M.left[0]+'</b>'+M.left[1]+'</p>'+
        '<h2>'+M.name+'</h2>'+
        '<p class="pp-ear r"><b>'+M.right[0]+'</b>'+M.right[1]+'</p>'+
      '</header>'+
      '<div class="pp-date"><span>'+M.strip[0]+'</span><span>'+C.open.p.replace(/\.$/,'')+'</span><span>'+ink(T.hurry)+'</span></div>'+

      '<article class="pp-lead">'+
        '<h3>'+title(u.h)+'</h3>'+
        photo('utilpulse')+
        '<div class="pp-lt">'+p(u.deck,'pp-deck')+text(T.utilpulse)+more('utilpulse')+
          '<nav class="pp-inside" aria-label="Inside this paper"><h4>Inside</h4><ul>'+INDEX.map(function(x){
            return '<li><button data-to="'+x[2]+'"><span>'+x[0]+'</span><u></u><b>'+x[1]+'</b></button></li>';
          }).join('')+'</ul></nav>'+
        '</div>'+
      '</article>'+

      '<div class="pp-second">'+
        '<article class="pp-miq">'+
          '<h3>'+title(m.h)+'</h3>'+photo('meetingiq')+
          '<div class="pp-tx">'+p(m.deck,'pp-deck pp-w')+text(T.meetingiq)+more('meetingiq')+fig('90+','meetings covered, and about 450 emails sent')+'</div>'+
        '</article>'+
        '<aside class="pp-brief"><h4>'+title(C.hacks.h)+'</h4>'+text(T.brief)+'</aside>'+
      '</div>'+
    '</div>';
  }

  // the bugs, on a loose slip of paper, set larger than any paper would dare
  function corrections(C){
    var c=C.corrections;
    // three of the deck's notes in shorter words, so that the handwriting stays short.
    // The deck's sixth, about the model a judge recommended, is told in the opinion column
    var SHORT={
      Overtime:{post:'. [Its clicks are no longer counted.]'},
      UtilPulse:{post:'. [Employees and managers both said so.] Idle now means a real person stopped.'},
      MeetingIQ:{post:' to transcribe a meeting. [The others were added as minutes failed to turn up.]'},
      YouTube:{right:'sometimes work',post:'. A video about Salesforce counts.[ The most specific rule wins.]'}
    };
    return '<section class="pp-in pp-slipw"><div class="pp-slip" data-pen><ol>'+
      '<li class="hd"><h3>'+script(c.h)+'</h3><p>'+c.p.replace(/ (All .*)/,' <span class="pp-w">$1</span>')+'</p></li>'+
      c.items.slice(0,5).map(function(x){ return fix(Object.assign({},x,SHORT[x.at])); }).join('')+
    '</ol></div></section>';
  }

  // two facing pages with a fold between them
  function spread(C){
    function page(id,cls,n,h){
      var x=C.projects[id];
      return '<article class="'+cls+'">'+folio(x.sec,n)+'<h3>'+(h||title(x.h))+'</h3>'+photo(id)+
        '<div class="pp-tx"><div class="pp-run">'+text(T[id])+'</div>'+more(id)+'</div></article>';
    }
    return '<div class="pp-in pp-spread">'+
      page('crm','pp-prop',3,ink('Client tries [Frappe next to Salesforce,]|both,| goes with Frappe'))+
      page('utildraw','pp-tech',4)+
    '</div>';
  }

  // the sports page, printed on dark stock
  function sport(C){
    var s=C.projects.sih, last=T.match.length-1;
    return '<section class="pp-sport"><div class="pp-in">'+folio(s.sec,5)+
      '<div class="pp-pitch">'+
        '<h3>'+title(s.h)+'</h3>'+
        photo('sih')+
        '<div class="pp-st">'+p(s.deck.replace(/(, Grand Finale.*)/,'[$1]'),'pp-deck')+text(T.sih)+more('sih')+
          '<div class="pp-facts pp-w"><h4>Match facts</h4><ul class="pp-table">'+T.match.map(function(r,i){
            return '<li'+(i===last?' class="w" data-pen':'')+'><span>'+r[0]+'</span><b>'+r[1]+'</b></li>';
          }).join('')+'</ul></div>'+
        '</div>'+
      '</div>'+
    '</div></section>';
  }

  // one big picture, with the story running down both sides of it
  function home(C){
    var d=C.projects.devhack;
    return '<article class="pp-in pp-home">'+folio(d.sec,6)+
      '<h3>'+title(d.h)+'</h3>'+p(d.deck,'pp-deck')+
      '<div class="pp-wrap">'+
        photo('devhack')+
        '<div class="pp-tx l">'+text(T.devhackL)+fig('50 lakh+','rupees in prizes and credits, over two editions')+'</div>'+
        '<div class="pp-tx r">'+text(T.devhackR)+more('devhack')+fig('95%','of teams, or close to it, came from outside the college')+'</div>'+
      '</div>'+
    '</article>';
  }

  // who he is, and what he does all day
  function who(C){
    var w=C.who, n=C.now;
    return '<section class="pp-in pp-who">'+folio(w.sec,7)+
      '<div class="pp-wg">'+
        '<header><h3>'+title(w.h).replace('the mess','<em class="sc">the mess</em>')+'</h3><p>'+w.by+'</p></header>'+
        '<div class="pp-tx">'+text(T.who)+'</div>'+
        '<div class="pp-tx now"><h4 class="pp-w">'+n.h.join('<br>')+'</h4>'+text(T.now)+'</div>'+
      '</div>'+
    '</section>';
  }

  // how I work: the opinion column, read with a marker in hand
  function opinion(C){
    var h=C.how;
    return '<section class="pp-in pp-op" id="approach" data-off="100">'+folio(h.sec,8)+
      '<header><h3>'+script(h.h)+'</h3><p>'+h.by+'</p></header>'+
      '<div class="pp-essay">'+text(T.opinion)+'</div>'+
    '</section>';
  }

  // the open-source project is a display advert, the skills are the small ads next to it
  function classifieds(C){
    var r=C.projects.rag, git=WORK.filter(function(x){ return x.id==='rag'; })[0].link;
    return '<section class="pp-in pp-ads">'+folio('Classifieds',9)+
      '<div class="pp-ag">'+
        '<article class="pp-rag"><h3>Free to a good home</h3>'+photo('rag')+
          '<div class="pp-tx">'+text(T.rag)+
            '<div class="pp-two">'+more('rag')+'<a class="pp-more" href="'+git+'" target="_blank" rel="noopener">'+r.link+Site.ico.up+'</a></div></div>'+
        '</article>'+
        '<div class="pp-small"><h3 class="pp-w">Small ads</h3>'+C.ads.items.map(function(a,i){
          return p('<b>'+a[0]+'.</b> ['+a[1]+']|'+T.ads[i]+'|');
        }).join('')+'</div>'+
      '</div>'+
    '</section>';
  }

  // the advert somebody has put a ring round
  function wanted(C){
    var e=C.end;
    return '<section class="pp-in pp-wantw"><div class="pp-want" data-pen><svg class="pp-ring" aria-hidden="true"><path/></svg>'+
      '<h3>'+script(e.h)+'</h3>'+
      '<p>'+ink(e.p.replace(/( References .*)/,'[$1]'))+'</p>'+
      '<a class="pp-mail" href="mailto:'+ME.mail+'"><small>'+e.mail+'</small>'+ME.mail+'</a>'+
      '<div class="pp-cv">'+ME.cv.map(function(c,i){ return '<a href="'+c[1]+'" target="_blank" rel="noopener">'+e.cv[i]+Site.ico.up+'</a>'; }).join('')+'</div>'+
    '</div>'+
    '<p class="pp-imp"><span class="pp-w">Written, broken and corrected by Ritvik Vasundh. </span>Next edition: Monday.</p></section>';
  }

  // ---- behaviour ---------------------------------------------------------------------------------------

  function init(root){
    var pens=[].slice.call(root.querySelectorAll('[data-pen]')), ad=root.querySelector('.pp-want'), io=null;

    // a pen mark is made once its line has come well into view, or has already gone past
    function on(e){ e.classList.add('on'); }
    if(window.IntersectionObserver && !matchMedia('(prefers-reduced-motion:reduce)').matches){
      io=new IntersectionObserver(function(l){ l.forEach(function(e){
        if(e.isIntersecting||e.boundingClientRect.bottom<0){ on(e.target); io.unobserve(e.target); }
      }); },{rootMargin:'0px 0px -20% 0px'});
      pens.forEach(function(e){ io.observe(e); });
    } else pens.forEach(on);

    // the ring is drawn for the real size of the advert, and runs a little past where it started
    function ring(){
      var s=ad.querySelector('svg'), w=s.clientWidth, h=s.clientHeight;
      if(!w) return;
      function at(x,y){ return (x*w).toFixed(1)+' '+(y*h).toFixed(1); }
      s.setAttribute('viewBox','0 0 '+w+' '+h);
      s.firstChild.setAttribute('pathLength','1');
      s.firstChild.setAttribute('d','M'+at(.62,.035)+
        'C'+at(.22,-.02)+' '+at(.012,.06)+' '+at(.010,.46)+
        'C'+at(.008,.93)+' '+at(.13,.988)+' '+at(.50,.985)+
        'C'+at(.90,.980)+' '+at(.994,.90)+' '+at(.990,.50)+
        'C'+at(.986,.10)+' '+at(.80,.025)+' '+at(.40,.070));
    }
    ring();

    // the index on the front page
    function jump(e){
      var b=e.target.closest&&e.target.closest('[data-to]'); if(!b) return;
      var t=root.querySelector(b.getAttribute('data-to'));
      if(t) Site.glide(t.getBoundingClientRect().top+scrollY-(innerWidth<760?74:100),1100);
    }
    root.addEventListener('click',jump);

    return {size:ring,kill:function(){ if(io) io.disconnect(); root.removeEventListener('click',jump); }};
  }

  return {n:'The Monday Paper',d:'A morning newspaper. The projects are the news, the bugs are the corrections.',
    html:function(){
      var C=COPY.c;
      return '<div class="pp" id="work" data-off="84">'+front(C)+corrections(C)+spread(C)+sport(C)+home(C)+who(C)+opinion(C)+classifieds(C)+wanted(C)+'</div>';
    },
    init:init};
})();

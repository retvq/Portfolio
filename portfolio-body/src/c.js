// Body c, "The Monday Paper": a morning broadsheet that somebody has already gone through with a pen.
// The projects are the news, the bugs are the corrections, and a reader in a hurry only needs the yellow.
// Printed words are set in type. Everything in script, blue or yellow was added by hand.
BODIES.c=(function(){

  // ---- the pen ------------------------------------------------------------------------------------

  // a stroke of yellow marker over one phrase of a text. Each word carries its own piece of the
  // stroke, so it runs on across line breaks and only ever has to scale
  function hi(t,phrase){
    var at=phrase?t.indexOf(phrase):-1; if(at<0) return t;
    if(/[.,]/.test(t.charAt(at+phrase.length))) phrase+=t.charAt(at+phrase.length);
    var w=phrase.split(' '), step=Math.min(55,900/w.length);
    return t.replace(phrase,'<mark class="pp-hi" data-pen>'+w.map(function(x,i){
      return '<i style="--i:'+Math.round(i*step)+'ms">'+x+'</i>';
    }).join(' ')+'</mark>');
  }

  // one correction: the wrong words are struck out, the right ones written in after them.
  // The sentence it belongs to is set large, the rest of the note small
  function fix(c){
    var cut=c.post.indexOf('. ')+1||c.post.length;
    // word by word, so that a longer note can wrap like handwriting does. The full stop stays with the last word
    var w=c.right.split(' '), tail=c.post.slice(0,cut).trim(), stop=/^[.,]/.test(tail)?tail.charAt(0):'';
    var ins=w.map(function(x,i){ return '<span'+(i===w.length-1&&stop?' class="z"':'')+'><i style="--i:'+(600+i*170)+'ms">'+x+'</i>'+(i===w.length-1?stop:'')+'</span>'; }).join(' ');
    return '<li data-pen><h4>'+c.pre+'<del>'+c.wrong+'</del> <ins>'+ins+'</ins> '+tail.slice(stop.length)+'</h4>'+
      (c.post.slice(cut)?'<p>'+c.post.slice(cut).trim()+'</p>':'')+'</li>';
  }

  // ---- pieces of a page ----------------------------------------------------------------------------

  function p(t,mark,c){ return '<p'+(c?' class="'+c+'"':'')+'>'+hi(t,mark)+'</p> '; }
  // a phone gets the short edition: whatever is wrapped in this is only printed on wider paper
  function wide(t){ return '<span class="pp-w">'+t+'</span>'; }
  function small(t){ return '<span class="pp-s">'+t+'</span>'; }
  // the first sentences of a text for everybody, the rest for the wide edition
  function cut(t,after){ var i=t.indexOf(after); return i<0?t:t.slice(0,i+after.length)+wide(t.slice(i+after.length)); }
  function title(h){ return h.join(' '); }
  function more(id){ return '<button class="pp-more" data-story="'+id+'">'+COPY.c.more+Site.ico.arr+'</button>'; }

  // the paper's photograph: a painted sky with the project's monitor standing in it
  function photo(id,cls){
    var w=WORK.filter(function(x){ return x.id===id; })[0];
    return '<figure class="pp-ph '+(cls||'')+'"><div class="pp-sky">'+Site.sky(w.sky,2)+'<div class="pp-mon" data-cover="'+id+'"></div></div>'+
      '<figcaption>'+COPY.c.projects[id].cap+'</figcaption></figure>';
  }

  // a number set large at the foot of a column
  function fig(n,t){ return '<p class="pp-fig"><b>'+n+'</b>'+t+'</p>'; }

  // the line at the top of a newspaper page: the section and the page number the index points to
  function folio(sec,n){ return '<div class="pp-folio"><span>'+sec+'</span><span>'+n+'</span></div>'; }

  // ---- the pages -------------------------------------------------------------------------------------

  var INDEX=[['Corrections',2,'.pp-slip'],['Property',3,'.pp-prop'],['Technology',4,'.pp-tech'],['Sport',5,'.pp-sport'],
             ['Home news',6,'.pp-home'],['Profile',7,'.pp-who'],['Opinion',8,'.pp-op'],['Classifieds',9,'.pp-ads']];

  function front(C){
    var u=C.projects.utilpulse, m=C.projects.meetingiq, M=C.mast;
    return '<div class="pp-in pp-front">'+
      '<header class="pp-mast">'+
        '<p class="pp-ear"><b>'+M.left[0]+'</b>'+M.left[1]+'</p>'+
        '<h2>'+M.name+'</h2>'+
        '<p class="pp-ear r"><b>'+M.right[0]+'</b>'+M.right[1]+'</p>'+
      '</header>'+
      '<div class="pp-date"><span>'+M.strip[0]+'</span><span>'+C.open.p.replace(/\.$/,'')+'</span><span>'+hi('In a hurry? Read only the yellow','Read only the yellow')+'</span></div>'+

      '<article class="pp-lead">'+
        '<h3>'+title(u.h)+'</h3>'+
        photo('utilpulse')+
        '<div class="pp-lt">'+p(u.deck,'','pp-deck')+p(u.p[0],'','pp-w')+p(cut(u.p[1],'uptime.'),'has held 99.95% uptime')+more('utilpulse')+
          '<nav class="pp-inside" aria-label="Inside this paper"><h4>Inside</h4><ul>'+INDEX.map(function(x){
            return '<li><button data-to="'+x[2]+'"><span>'+x[0]+'</span><u></u><b>'+x[1]+'</b></button></li>';
          }).join('')+'</ul></nav>'+
        '</div>'+
      '</article>'+

      '<div class="pp-second">'+
        '<article class="pp-miq">'+
          '<h3>'+title(m.h)+'</h3>'+photo('meetingiq')+
          '<div class="pp-tx">'+p(m.deck,'','pp-deck pp-w')+p('MeetingIQ sends each person at a meeting their own minutes and their own tasks. About 450 emails so far, none of them headed “as discussed”.','their own minutes and their own tasks')+more('meetingiq')+fig('90+','meetings covered so far')+'</div>'+
        '</article>'+
        '<aside class="pp-brief"><h4>'+title(C.hacks.h)+'</h4>'+
          p('<b>Loan papers.</b> The author is currently on-site at L&amp;T Finance. More on page 7.','currently on-site at L&amp;T Finance')+
          C.hacks.items.map(function(b,i){ return p('<b>'+b[0]+'</b> '+b[1],i?'':'two national titles'); }).join('')+
        '</aside>'+
      '</div>'+
    '</div>';
  }

  // the bugs, on a loose slip of paper, set larger than any paper would dare
  function corrections(C){
    // two notes in a shorter wording than the deck's, so that the written words stay few
    var c=C.corrections, SHORT={
      UtilPulse:{right:'wrong',post:'. '+wide('Employees and managers both wrote in to say so. ')+'Idle now means that a real person stopped.'},
      MeetingIQ:{post:' to transcribe a meeting. '+wide('The other three were added each time some minutes failed to turn up.')},
      YouTube:{right:'sometimes work',post:'. A video about Salesforce counts. '+wide('The most specific rule wins.')}
    }, items=c.items.slice(0,5).map(function(x){ return Object.assign({},x,SHORT[x.at]); });     // the sixth is told in the opinion column
    return '<section class="pp-in pp-slipw"><div class="pp-slip" data-pen><ol>'+
      '<li class="hd"><h3>'+c.h[0]+' <em class="sc">'+c.h[1]+'</em></h3><p>'+c.p.replace(' and has fixed it',wide(' and has fixed it'))+'</p></li>'+
      items.map(fix).join('')+
    '</ol></div></section>';
  }

  // two facing pages with a fold between them
  function spread(C){
    var a=C.projects.crm, b=C.projects.utildraw;
    var A=[a.p[0].replace(', which this paper has agreed not to name,',wide(', which this paper has agreed not to name,')),'The developer met the sales team twice before writing anything.'],
        B=[cut(b.p[0],'drawn by the team'),wide(b.p[1])];
    function page(id,x,txt,cls,n,mark){
      return '<article class="'+cls+'">'+folio(x.sec,n)+'<h3>'+title(x.h)+'</h3>'+photo(id)+
        '<div class="pp-tx">'+txt.map(function(t){ return p(t,mark); }).join('')+more(id)+'</div></article>';
    }
    return '<div class="pp-in pp-spread">'+
      page('crm',a,A,'pp-prop',3,'met the sales team twice before writing anything')+
      page('utildraw',b,B,'pp-tech',4,'works from 1,500+ charts drawn by the team')+
    '</div>';
  }

  // the sports page, printed on dark stock
  function sport(C){
    var s=C.projects.sih, t=s.table, last=t.rows.length-1;
    return '<section class="pp-sport"><div class="pp-in">'+folio(s.sec,5)+
      '<div class="pp-pitch">'+
        '<h3>'+title(s.h)+'</h3>'+
        photo('sih')+
        '<div class="pp-st">'+p(cut(s.deck,'Hackathon 2024'),'','pp-deck')+p(s.p[0].replace(/Two months.*/,wide('$&')),'was given the AI')+p(s.p[1],'','pp-w')+more('sih')+
          '<h4 class="pp-w">'+t.cap+'</h4><ul class="pp-table pp-w">'+t.rows.map(function(r,i){ return '<li'+(i===last?' class="w" data-pen':'')+'><span>'+r[0]+'</span><b>'+r[1]+'</b></li>'; }).join('')+'</ul>'+
        '</div>'+
      '</div>'+
    '</div></section>';
  }

  // one big picture, with the story running down both sides of it
  function home(C){
    var d=C.projects.devhack;
    return '<article class="pp-in pp-home">'+folio(d.sec,6)+
      '<h3>'+title(d.h)+'</h3>'+p(d.deck,'','pp-deck')+
      '<div class="pp-wrap">'+
        photo('devhack')+
        '<div class="pp-tx l">'+p(cut(d.p[0],'no contacts.'))+p('Major League Hacking came on board as a partner for the second edition.','','pp-w')+fig('2,000+','registrations in 2024')+'</div>'+
        '<div class="pp-tx r">'+p('60+ companies said yes, most of them to him. Prizes and credits passed INR 50 lakh.','60+ companies said yes, most of them to him')+p('About 95% of teams came from other colleges, as did two of the three winners.','','pp-w')+more('devhack')+fig('3,500+','the year after')+'</div>'+
      '</div>'+
    '</article>';
  }

  // who he is, and what he does all day
  function who(C){
    var w=C.who, n=C.now;
    return '<section class="pp-in pp-who">'+folio(w.sec,7)+
      '<div class="pp-wg">'+
        '<header><h3>'+title(w.h).replace('the mess','<em class="sc">the mess</em>')+'</h3><p>'+w.by+'</p></header>'+
        '<div class="pp-tx">'+p(w.p[0])+p(cut(w.p[1],'by April.'),'was full-time by April')+p('He holds two national hackathon titles and has spoken at Microsoft Season of AI, twice.','two national hackathon titles','pp-s')+'</div>'+
        '<div class="pp-tx now"><h4 class="pp-w">'+title(n.h)+'</h4>'+p(n.p,'compares every field across about five of them')+'</div>'+
      '</div>'+
    '</section>';
  }

  // how I work: one column of opinion, read with a marker in hand
  function opinion(C){
    var h=C.how, M=['I would sooner lose an hour to a phone call than a week to the wrong screen.','Never say yes in the room.','Every spare is a scar.','A small thing that runs will teach everybody more than a deck about a big one.'];
    // sentences that only the wide edition has room for
    var LONG=/(The property story in this edition began with two conversations and no code at all\.|The polite answer was yes and the proud answer was no\.)/;
    return '<section class="pp-in pp-op" id="approach" data-off="100">'+folio(h.sec,8)+
      '<div class="pp-og"><header><h3>'+h.h[0]+' <em class="sc">'+h.h[1]+'</em></h3><p>'+h.by+'</p></header>'+
      '<div class="pp-essay">'+h.items.map(function(x,i){ return p(((i===1||i===2?x[0]+'. ':'')+x[1]).replace(LONG,wide('$1')),M[i]); }).join('')+'</div></div>'+
    '</section>';
  }

  // the open-source project is a display advert, the skills are the small ads next to it
  function classifieds(C){
    var S=['Reads tables.','One careful owner.','Viewings welcome.','No demo voice.','Asks where it hurts.','House-trained.','One set of meeting minutes.'];     // the phone pays by the word
    var r=C.projects.rag, git=WORK.filter(function(x){ return x.id==='rag'; })[0].link;
    return '<section class="pp-in pp-ads">'+folio('Classifieds',9)+
      '<div class="pp-ag">'+
        '<article class="pp-rag"><h3>Free to a good home</h3>'+photo('rag')+
          '<div class="pp-tx">'+p('Multi-modal RAG. Answers questions about a PDF from its text, its tables and its figures, and shows its sources, unlike some.'+wide(' When the language model runs out of quota, a set of rules takes the desk.'),'from its text, its tables and its figures')+
            '<div class="pp-two">'+more('rag')+'<a class="pp-more" href="'+git+'" target="_blank" rel="noopener">'+r.link+Site.ico.up+'</a></div></div>'+
        '</article>'+
        '<div class="pp-small"><h3 class="pp-w">Small ads</h3>'+C.ads.items.map(function(a,i){ return '<p><b>'+a[0]+'.</b> '+wide(a[1])+small(S[i])+'</p> '; }).join('')+'</div>'+
      '</div>'+
    '</section>';
  }

  // the advert somebody has put a ring round
  function wanted(C){
    var e=C.end, cv=['Resume, forward deployed edition','Resume, AI engineer edition'];
    return '<section class="pp-in pp-wantw"><div class="pp-want" data-pen><svg class="pp-ring" aria-hidden="true"><path/></svg>'+
      '<h3>'+e.h[0]+' <em class="sc">'+e.h[1]+'</em></h3>'+
      '<p>'+e.p+'</p>'+
      '<a class="pp-mail" href="mailto:'+ME.mail+'"><small>'+e.mail+'</small>'+ME.mail+'</a>'+
      '<div class="pp-cv">'+ME.cv.map(function(c,i){ return '<a href="'+c[1]+'" target="_blank" rel="noopener">'+cv[i]+Site.ico.up+'</a>'; }).join('')+'</div>'+
    '</div>'+
    '<p class="pp-imp">Written, broken and corrected by Ritvik Vasundh. Next edition: Monday.</p></section>';
  }

  // ---- behaviour ---------------------------------------------------------------------------------------

  function init(root){
    var pens=[].slice.call(root.querySelectorAll('[data-pen]')), ad=root.querySelector('.pp-want'), io=null;

    // a pen mark is made once its line has come well into view, or has already gone past
    function on(e){ e.classList.add('on'); }
    if(window.IntersectionObserver){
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
        'C'+at(.30,-.02)+' '+at(.015,.10)+' '+at(.012,.46)+
        'C'+at(.01,.86)+' '+at(.24,.985)+' '+at(.52,.982)+
        'C'+at(.84,.978)+' '+at(.992,.84)+' '+at(.988,.50)+
        'C'+at(.985,.14)+' '+at(.74,.03)+' '+at(.40,.075));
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

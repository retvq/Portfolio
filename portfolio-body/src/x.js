// Body x, "In the letters".
// A few very big words, the names of the projects, each as wide as the phone. The little man lives in them as if they were buildings:
// he has tea in the bowl of the U, sits in the Q, is at home in the R, finishes the w, works through the night on the H,
// and stands behind the A with one finger on the line. In "Smart Ind a" a letter is missing. He comes running, late, and is the letter.
//
// Every place he touches is measured in the outlines of Instrument Serif itself: x and y in thousandths of the size of the letters,
// x from where the letter starts, y up from the line it stands on. The page only looks up where that letter is.
(function(){
  // the lines of a word as [letters, width of their ink, white before the first one], on a phone (p) and on a laptop (l)
  var WORDS=[
    {id:'utilpulse',n:'UtilPulse',p:[['Util',1206,22],['Pulse',1759,19]],l:[['UtilPulse',2994,22]],
      say:'It knows when about 100 people are working. And when I’m not.'},
    {id:'meetingiq',n:'MeetingIQ',p:[['Meeting',2697,14],['IQ',770,19]],l:[['MeetingIQ',3494,14]],
      say:'It hears the whole meeting and writes each person their own minutes.'},
    {f:'First I sit with the people who’ll use it. Then I build.',id:'approach'},
    {id:'crm',n:'Real estate CRM',p:[['Real estate',3518,19],['CRM',1604,40]],l:[['Real estate CRM',5357,19]],
      say:'I built it in Frappe, next door to their Salesforce. They chose it.'},
    {id:'utildraw',n:'UtilDraw',p:[['Util',1206,22],['Draw',1860,19]],l:[['UtilDraw',3130,22]],
      say:'You describe a flowchart. It draws three, and you pick one.'},
    {f:'Why the visitor card? I work on-site at L&amp;T Finance, for Utilitarian Labs.'},
    {id:'devhack',n:'DevHack',p:[['Dev',1267,19],['Hack',1704,19]],l:[['DevHack',2982,19]],
      say:'Our college had no 36-hour hackathon. Three of us stayed up and made one.'},
    {id:'sih',n:'Smart India Hackathon',p:[['Smart',2032,41],['India',1774,19],['Hackathon',3671,19]],l:[['Smart India',4009,41],['Hackathon',3671,19]],
      say:'Someone fell ill, so I filled in. We won.'},
    {f:'That was 2024. In 2023 I won another national one, Smart Agro Hackathon.'},
    {id:'rag',n:'RAG',p:[['RAG',1368,19]],l:[['RAG',2300,19]],
      say:'Ask a PDF a question. It answers with a finger on <span class="x-line">the line.</span>'},
    {f:'I’ve also spoken at Microsoft Season of AI, twice, and hosted three international IEEE conferences.',last:1}
  ];
  var wide=matchMedia('(min-width:761px) and (min-aspect-ratio:9/10)');

  // the outlines that are needed as a shape: the opening of the R, and the w
  var OPEN={R:'M227 371Q295 371 330 416.5Q365 462 365 538Q365 612 324.5 653.5Q284 695 213 695Q160 695 160 655V426Q160 371 227 371Z'};
  var W='M187 -9Q174 -9 169 11L48 443Q41 467 34.5 474.0Q28 481 14 484L-1 487Q-14 490 -14 500Q-14 510 0 510H162Q176 510 176 500Q176 489 163 487L147 485Q123 482 117.0 473.5Q111 465 117 443L196 152Q199 142 205.5 142.0Q212 142 215 152L283 411Q285 419 285.5 427.0Q286 435 283 444Q276 468 269.5 474.5Q263 481 249 484L234 487Q221 490 221 500Q221 510 235 510H397Q411 510 411 500Q411 489 398 487L382 485Q358 482 353.0 473.5Q348 465 352 443L416 154Q418 144 424.5 144.0Q431 144 434 154L510 425Q518 452 514.5 465.5Q511 479 486 483L465 487Q452 490 452 500Q452 510 466 510H591Q605 510 605 499Q605 489 593 485L584 482Q569 477 558.0 464.0Q547 451 538 419L424 11Q419 -9 405 -9Q393 -9 388 11L310 331Q307 342 300.5 342.5Q294 343 291 331L205 11Q200 -9 187 -9Z';

  function letters(id,t){                                                        // the i he will be, and the w he finishes, keep their place but not their ink
    if(id==='sih') return t.replace(/i(?=a)/,'<span class="x-gone">i</span>');
    if(id==='utildraw') return t.replace(/w$/,'<span class="x-gone">w</span>');
    return t;
  }
  function word(w){
    var rows=wide.matches?w.l:w.p;
    return '<section class="x-w x-'+w.id+'" data-w="'+w.id+'"'+(w.id==='utilpulse'?' id="work" data-off="0"':'')+'><h2 class="x-n"><button class="x-b" data-go="'+w.id+'" aria-label="'+w.n+', the whole story" aria-haspopup="dialog">'+
      rows.map(function(r){ return '<span class="x-l" style="--k:'+r[1]/1000+';--b:'+r[2]/1000+'">'+letters(w.id,r[0])+'<i></i></span>'; }).join(' ')+'</button></h2><div class="x-h" aria-hidden="true"></div>'+
      '<p class="x-t">'+w.say+'</p><button class="x-s" data-story="'+w.id+'" aria-label="The whole story of '+w.n+'">The whole story'+Site.ico.arr+'</button></section>';
  }
  function fact(w){ return '<p class="x-f"'+(w.id?' id="'+w.id+'"':'')+'>'+w.f+'</p>'; }
  function page(){ return '<div class="x-page">'+WORDS.map(function(w){ return w.f?fact(w):word(w); }).join('')+'<div class="x-end" data-w="end" aria-hidden="true"><i class="x-dot"></i><div class="x-h x-on"></div></div></div>'; }

  // ---------- where he lives: the letter (counted without the spaces) and how tall he is there, on a phone and on a laptop
  var HOME={utilpulse:[0,68,96],meetingiq:[8,78,96],crm:[11,84,96],utildraw:[7,78,110],devhack:[3,68,100],sih:[8,0,0],rag:[1,92,88]};
  var LETTER={on:'feet',lean:0,head:0,arm:[0,0],arm2:[0,0],leg:[0,0,0],leg2:[0,0,0]};      // straight up, arms close: an i

  BODIES.x={
    n:'In the letters',
    d:'A few very big words, and he lives in them.',
    html:page,
    init:function(R){
      var quiet=Covers.quiet, big=wide.matches, scenes=[], came={}, ready=false, dead=false;
      function all(e,s){ return [].slice.call(e.querySelectorAll(s)); }
      function here(){ return !dead&&window.Man&&Man.mount; }

      // ---------- one word and everything that happens in it
      function Scene(el){
        var S={id:el.getAttribute('data-w'),el:el,h:el.querySelector('.x-h'),timers:[],m:null,seen:false}, H=HOME[S.id];
        S.size=H?H[big?2:1]:big?96:72;
        S.later=function(f,ms){ var t=setTimeout(function(){ if(S.m) f(); },ms); S.timers.push(t); return t; };
        // where the letter starts, where it stands, and how large one thousandth of it is
        S.measure=function(){
          if(!H) return;
          var n=H[0], b=S.h.getBoundingClientRect(), g=document.createRange(), L=all(el,'.x-l');
          for(var l=0;l<L.length;l++){
            var w=document.createTreeWalker(L[l],4), t;
            while((t=w.nextNode())) for(var i=0;i<t.length;i++) if(t.data[i]!==' '&&n--===0){
              g.setStart(t,i); g.setEnd(t,i+1);
              S.x=g.getBoundingClientRect().left-b.left; S.y=L[l].lastChild.getBoundingClientRect().bottom-b.top; S.u=parseFloat(getComputedStyle(L[l]).fontSize)/1000;
              return;
            }
          }
        };
        S.at=function(ux,uy){ return [S.x+ux*S.u,S.y-uy*S.u]; };
        S.man=function(ux,uy,pose,o){ var p=S.at(ux,uy); return S.put(p[0],p[1],pose,o); };
        S.put=function(x,y,pose,o){
          o=o||{}; S.m=Man.mount(o.host||S.h,{x:x,y:y,size:o.size||S.size,dir:o.dir||1,pose:pose}); if(quiet) S.m.alive(false); return S.m;
        };
        S.on=function(){ if(S.m||!here()) return; S.measure(); PLAY[S.id].on(S,came[S.id]||quiet); };
        S.off=function(){
          S.timers.forEach(clearTimeout); S.timers=[]; S.seen=false; cancelAnimationFrame(S.raf||0);
          if(S.m){ S.m.kill(); S.m=null; } S.h.innerHTML=''; if(S.clear) S.clear();
        };
        S.enter=function(){ var first=!came[S.id]; came[S.id]=1; S.seen=true; if(!quiet&&PLAY[S.id].enter) PLAY[S.id].enter(S,first); };
        return S;
      }

      var PLAY={
        // tea, while the rest of the word is at work
        utilpulse:{
          on:function(S,been){ S.man(240,41,'sitfloor'); S.m.prop('tea'); },
          enter:function(S){
            (function sip(ms){ S.later(function(){ S.m.pose('sip',500); S.later(function(){ S.m.pose('sitfloor',600); sip(5200); },1500); },ms); })(500);
          },
          tap:function(S){ S.m.pose('sip',260); }
        },
        // he hears everything and hands out one sheet after another
        meetingiq:{
          on:function(S){ S.man(236,28,'sitfloor'); S.m.prop('paper'); },
          enter:function(S){ (function next(ms){ S.later(function(){ PLAY.meetingiq.hand(S); next(3400); },ms); })(600); },
          hand:function(S){
            var m=S.m, h=m.hand(), z=S.size;
            m.reach({near:[h[0]+z*.1,h[1]-z*.3]}); 
            S.later(function(){
              var p=m.hand(), e=document.createElement('i'); m.prop(null); e.className='x-sheet'; S.h.appendChild(e);
              var out=innerWidth-S.h.getBoundingClientRect().left-p[0]+40, k=function(x,y,r,o){ return {transform:'translate3d('+(p[0]+x)+'px,'+(p[1]+y)+'px,0) rotate('+r+'deg)',opacity:o}; };
              if(e.animate) e.animate([k(0,0,0,1),k(out*.3,-z*.55,14,1),k(out*.62,-z*.3,-10,1),k(out,-z*.75,12,1)],{duration:2300,easing:'cubic-bezier(.3,.1,.5,1)',fill:'forwards'}).onfinish=function(){ e.remove(); };
              m.reach(null);
            },320);
            S.later(function(){ m.prop('paper'); },1500);
          },
          tap:function(S){ PLAY.meetingiq.hand(S); }
        },
        // a light is on, and he is at home
        crm:{
          on:function(S,been){
            var a=S.at(160,695), r=document.createElement('div'), w=205*S.u, h=324*S.u;
            r.className='x-room'+(been?' x-lit':''); r.style.cssText='left:'+a[0]+'px;top:'+a[1]+'px;width:'+w+'px;height:'+h+'px';
            r.style.clipPath=r.style.webkitClipPath='path("'+shape(OPEN.R,S.u,-160,695)+'")'; r.innerHTML='<div></div>'; S.h.appendChild(r); S.room=r;
            S.put(w*.5,h+S.size*.42,'stand',{host:r.firstChild});
          },
          enter:function(S){ S.later(function(){ S.room.classList.add('x-lit'); },400); },
          tap:function(S){ S.m.pose('wave',260); }
        },
        utildraw:{
          on:function(S){ S.man(640,0,'stand',{dir:-1}); }
        },
        // through the night
        devhack:{
          on:function(S){ S.man(262,402,'type'); S.m.prop('laptop'); if(!quiet) S.m.play('typing',{loop:true}); }
        },
        // the one thing
        sih:{
          on:function(S,been){
            S.size=(big?710:710)*S.u; S.home=S.at(113,0);
            if(been) S.man(113,0,LETTER);
          },
          enter:function(S,first){ if(!S.m) PLAY.sih.come(S); }
        },
        rag:{
          on:function(S){ S.man(208,0,'stand'); }
        },
        end:{
          on:function(S){ var d=el(S,'.x-dot'), b=S.h.getBoundingClientRect(); d=d.getBoundingClientRect(); S.put(d.left-b.left+d.width/2,d.top-b.top,'sit'); if(!quiet) S.m.play('swing',{loop:true}); }
        }
      };
      function el(S,s){ return S.el.querySelector(s); }
      // an outline of the font, in px
      function shape(d,u,dx,top){ var i=0; return d.replace(/-?\d+(\.\d+)?/g,function(n){ return ((i++%2?top-n:+n+dx)*u).toFixed(2)+' '; }); }

      // the sentence of a word stands under the letter he lives in
      function lay(){
        scenes.forEach(function(S){
          var t=S.el.querySelector('.x-t'); if(!t||!big) return;
          S.measure(); t.style.maxWidth=''; var w=S.el.offsetWidth, x=Math.max(0,Math.min(S.x+20*S.u,w-t.offsetWidth)); S.el.style.setProperty('--at',Math.round(x)+'px');
        });
      }
      function frame(){
        if(!ready) return false;
        var vh=innerHeight;
        scenes.forEach(function(S){
          var r=S.el.getBoundingClientRect(), near=r.top<vh*1.5&&r.bottom>-vh*.5;
          if(near) S.on(); else if(S.m||S.seen) S.off();
          if(!near||S.seen) return;
          var y=r.top+(S.y==null?r.height*.5:S.y); if(y<vh*.93&&y>vh*.1) S.enter();
        });
        return false;
      }
      function click(e){
        var b=e.target.closest('[data-go]'); if(!b) return;
        var id=b.getAttribute('data-go'), S=scenes.filter(function(s){ return s.id===id; })[0];
        if(quiet||!S||!S.m){ Story.open(id,b); return; }
        if(PLAY[id].tap) PLAY[id].tap(S); else S.m.play('nod');
        clearTimeout(click.t); click.t=setTimeout(function(){ if(!dead) Story.open(id,b); },620);
      }
      function start(){ if(dead) return; scenes=all(R,'[data-w]').map(Scene); lay(); ready=true; Site.kick(); }
      function stop(){ scenes.forEach(function(S){ S.off(); }); scenes=[]; }
      R.addEventListener('click',click);
      (document.fonts&&document.fonts.load?document.fonts.load('400 100px "Instrument Serif"'):Promise.resolve()).then(start,start);

      return {frame:frame,
        size:function(){ stop(); if(big!==wide.matches){ big=wide.matches; R.innerHTML=page(); Site.wire(R); } start(); },
        kill:function(){ dead=true; stop(); clearTimeout(click.t); R.removeEventListener('click',click); }};
    }
  };
})();
